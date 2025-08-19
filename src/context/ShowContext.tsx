'use client';

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Show, Host, Round1Score, Round2Score, Contestant, User } from '@/types';
import { contestants } from '@/data/contestants';
import { initSocket, getSocket, disconnectSocket } from '@/lib/socket';

interface ShowState {
  currentShow: Show | null;
  currentHost: Host | null;
  currentUser: User | null;
  isHostMode: boolean;
  roomUsers: Array<{ id: string; name: string; role: string }>;
  isConnected: boolean;
  roomId: string | null;
}

type ShowAction =
  | { type: 'CREATE_HOST'; payload: Host }
  | { type: 'JOIN_AS_PARTICIPANT'; payload: { name: string; sessionId: string } }
  | { type: 'START_SHOW'; payload: { hostId: string; hostName: string } }
  | { type: 'START_ROUND1' }
  | { type: 'START_ROUND2' }
  | { type: 'ADD_ROUND1_SCORE'; payload: Round1Score }
  | { type: 'ADD_ROUND2_SCORE'; payload: Round2Score }
  | { type: 'UPDATE_TEMP_ROUND1_SCORE'; payload: { contestantId: string; score: Round1Score } }
  | { type: 'UPDATE_TEMP_ROUND2_SCORE'; payload: { contestantId: string; score: Round2Score } }
  | { type: 'SUBMIT_ALL_SCORES' }
  | { type: 'FINISH_SHOW' }
  | { type: 'RESET' }
  | { type: 'SET_ROOM_USERS'; payload: Array<{ id: string; name: string; role: string }> }
  | { type: 'USER_JOINED'; payload: { id: string; name: string; role: string } }
  | { type: 'USER_LEFT'; payload: string }
  | { type: 'SET_CONNECTION_STATUS'; payload: boolean }
  | { type: 'SET_ROOM_ID'; payload: string }
  | { type: 'RESTORE_STATE'; payload: ShowState };

const initialState: ShowState = {
  currentShow: null,
  currentHost: null,
  currentUser: null,
  isHostMode: false,
  roomUsers: [],
  isConnected: false,
  roomId: null,
};

// ฟังก์ชันสำหรับสร้าง session ID
const generateSessionId = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// ฟังก์ชันสำหรับโหลดข้อมูลจาก localStorage
const loadFromStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem('fashion-show-state');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};

// ฟังก์ชันสำหรับบันทึกข้อมูลลง localStorage
const saveToStorage = (state: ShowState) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('fashion-show-state', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// ฟังก์ชันสำหรับตรวจสอบและแก้ไขข้อมูลที่ไม่ถูกต้อง
const validateAndFixState = (state: any): ShowState => {
  // ถ้าไม่มี currentShow แต่มี currentHost ให้สร้าง show ใหม่
  if (!state.currentShow && state.currentHost) {
    return {
      ...state,
      currentShow: {
        id: Date.now().toString(),
        hostId: state.currentHost.id,
        hostName: state.currentHost.name,
        status: 'lobby',
        contestants: contestants,
        round1Scores: [],
        round2Scores: [],
        createdAt: new Date(),
        tempScores: {
          round1: {},
          round2: {},
        },
        participants: [],
      },
      isHostMode: true,
    };
  }

  // ถ้ามี currentShow แต่สถานะไม่ถูกต้อง
  if (state.currentShow) {
    // ตรวจสอบว่าสถานะถูกต้องหรือไม่
    const validStatuses = ['lobby', 'round1', 'round2', 'finished'];
    if (!validStatuses.includes(state.currentShow.status)) {
      state.currentShow.status = 'lobby';
    }

    // ตรวจสอบว่ามี contestants หรือไม่
    if (!state.currentShow.contestants || state.currentShow.contestants.length === 0) {
      state.currentShow.contestants = contestants;
    }

    // ตรวจสอบ tempScores
    if (!state.currentShow.tempScores) {
      state.currentShow.tempScores = {
        round1: {},
        round2: {},
      };
    }

    // ตรวจสอบ participants
    if (!state.currentShow.participants) {
      state.currentShow.participants = [];
    }
  }

  // ตรวจสอบ currentUser
  if (state.currentUser) {
    // ตรวจสอบว่ามี id และ name หรือไม่
    if (!state.currentUser.id || !state.currentUser.name) {
      console.warn('Invalid currentUser data found, clearing it:', state.currentUser);
      state.currentUser = null;
    }
    
    // ตรวจสอบ role
    if (state.currentUser.role !== 'host' && state.currentUser.role !== 'participant') {
      state.currentUser.role = 'participant';
    }
  }

  return state;
};

function showReducer(state: ShowState, action: ShowAction): ShowState {
  let newState: ShowState;

  switch (action.type) {
    case 'CREATE_HOST':
      newState = {
        ...state,
        currentHost: action.payload,
        currentUser: {
          id: action.payload.id,
          name: action.payload.name,
          role: 'host',
          sessionId: generateSessionId(),
        },
        isHostMode: true,
      };
      break;
    
    case 'JOIN_AS_PARTICIPANT':
      newState = {
        ...state,
        currentUser: {
          id: Date.now().toString(),
          name: action.payload.name,
          role: 'participant',
          sessionId: action.payload.sessionId,
        },
        isHostMode: false,
      };
      break;
    
    case 'START_SHOW':
      const newShow: Show = {
        id: Date.now().toString(),
        hostId: action.payload.hostId,
        hostName: action.payload.hostName,
        status: 'lobby',
        contestants: contestants,
        round1Scores: [],
        round2Scores: [],
        createdAt: new Date(),
        tempScores: {
          round1: {},
          round2: {},
        },
        participants: [],
      };
      newState = {
        ...state,
        currentShow: newShow,
      };
      break;
    
    case 'START_ROUND1':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            status: 'round1',
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'START_ROUND2':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            status: 'round2',
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'ADD_ROUND1_SCORE':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            round1Scores: [...state.currentShow.round1Scores, action.payload],
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'ADD_ROUND2_SCORE':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            round2Scores: [...state.currentShow.round2Scores, action.payload],
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'UPDATE_TEMP_ROUND1_SCORE':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            tempScores: {
              ...state.currentShow.tempScores,
              round1: {
                ...state.currentShow.tempScores.round1,
                [action.payload.contestantId]: action.payload.score,
              },
            },
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'UPDATE_TEMP_ROUND2_SCORE':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            tempScores: {
              ...state.currentShow.tempScores,
              round2: {
                ...state.currentShow.tempScores.round2,
                [action.payload.contestantId]: action.payload.score,
              },
            },
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'SUBMIT_ALL_SCORES':
      if (state.currentShow) {
        const allRound1Scores = Object.values(state.currentShow.tempScores.round1);
        const allRound2Scores = Object.values(state.currentShow.tempScores.round2);
        
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            round1Scores: allRound1Scores,
            round2Scores: allRound2Scores,
            tempScores: {
              round1: {},
              round2: {},
            },
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'FINISH_SHOW':
      if (state.currentShow) {
        newState = {
          ...state,
          currentShow: {
            ...state.currentShow,
            status: 'finished',
          },
        };
      } else {
        return state;
      }
      break;
    
    case 'RESET':
      // ลบข้อมูลจาก localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('fashion-show-state');
      }
      newState = initialState;
      break;
    
    case 'RESTORE_STATE':
      newState = action.payload;
      break;
    
    case 'SET_ROOM_USERS':
      newState = {
        ...state,
        roomUsers: action.payload,
      };
      break;
    
    case 'USER_JOINED':
      newState = {
        ...state,
        roomUsers: [...state.roomUsers, action.payload],
      };
      break;
    
    case 'USER_LEFT':
      newState = {
        ...state,
        roomUsers: state.roomUsers.filter(user => user.id !== action.payload),
      };
      break;
    
    case 'SET_CONNECTION_STATUS':
      newState = {
        ...state,
        isConnected: action.payload,
      };
      break;
    
    case 'SET_ROOM_ID':
      newState = {
        ...state,
        roomId: action.payload,
      };
      break;
    
    default:
      return state;
  }

  // บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
  saveToStorage(newState);
  return newState;
}

interface ShowContextType {
  state: ShowState;
  dispatch: React.Dispatch<ShowAction>;
}

const ShowContext = createContext<ShowContextType | undefined>(undefined);

export function ShowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(showReducer, initialState);

  // โหลดข้อมูลจาก localStorage เมื่อ component mount
  useEffect(() => {
    const savedState = loadFromStorage();
    if (savedState) {
      // ตรวจสอบและแก้ไขข้อมูลที่ไม่ถูกต้อง
      const fixedState = validateAndFixState(savedState);
      
      // ใช้ dispatch เพื่ออัปเดต state แทนการ mutate โดยตรง
      dispatch({ type: 'RESTORE_STATE', payload: fixedState });
      
      console.log('Loaded state from localStorage:', fixedState);
    }
  }, [dispatch]);

  // Socket connection management
  useEffect(() => {
    console.log('Socket effect triggered:', { 
      hasShow: !!state.currentShow, 
      hasUser: !!state.currentUser,
      userData: state.currentUser 
    });
    
    if (state.currentShow && state.currentUser) {
      const roomId = state.currentShow.id;
      const socket = initSocket(roomId);
      
      dispatch({ type: 'SET_ROOM_ID', payload: roomId });
      dispatch({ type: 'SET_CONNECTION_STATUS', payload: true });

      // Validate user data before joining room
      if (!state.currentUser.id || !state.currentUser.name) {
        console.error('Invalid user data:', state.currentUser);
        return;
      }

      // Join room with proper user data
      const userData = {
        id: state.currentUser.id,
        name: state.currentUser.name,
        role: state.currentUser.role || 'participant',
      };

      console.log('Joining room with user data:', { roomId, userData });
      socket.emit('join-room', roomId, userData);

      // Socket event listeners
      socket.on('user-joined', (user) => {
        dispatch({ type: 'USER_JOINED', payload: user });
      });

      socket.on('user-left', (userId) => {
        dispatch({ type: 'USER_LEFT', payload: userId });
      });

      socket.on('room-users', (users) => {
        dispatch({ type: 'SET_ROOM_USERS', payload: users });
      });

      socket.on('show-status-changed', (status) => {
        if (state.currentShow) {
          const updatedShow = { ...state.currentShow, status };
          // Update show status
        }
      });

      socket.on('score-updated', (scoreData) => {
        // Handle score updates from other users
      });

      socket.on('error', (error) => {
        console.error('Socket error:', error);
      });

      socket.on('disconnect', () => {
        dispatch({ type: 'SET_CONNECTION_STATUS', payload: false });
      });

      return () => {
        socket.emit('leave-room', roomId);
        disconnectSocket();
      };
    }
  }, [state.currentShow?.id, state.currentUser?.id, dispatch]);

  return (
    <ShowContext.Provider value={{ state, dispatch }}>
      {children}
    </ShowContext.Provider>
  );
}

export function useShow() {
  const context = useContext(ShowContext);
  if (context === undefined) {
    throw new Error('useShow must be used within a ShowProvider');
  }
  return context;
}

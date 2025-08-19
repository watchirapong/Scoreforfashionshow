'use client';

import { useState, useEffect, useRef } from 'react';
import { useShow } from '@/context/ShowContext';
import { getSocket } from '@/lib/socket';

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: Date;
}

export default function Chat() {
  const { state } = useShow();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socket = getSocket();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!socket) return;

    socket.on('chat-message', (message: ChatMessage) => {
      setMessages(prev => [...prev, message]);
    });

    socket.on('typing', (userId: string) => {
      if (userId !== state.currentUser?.id) {
        setIsTyping(true);
      }
    });

    socket.on('stop-typing', (userId: string) => {
      if (userId !== state.currentUser?.id) {
        setIsTyping(false);
      }
    });

    return () => {
      socket.off('chat-message');
      socket.off('typing');
      socket.off('stop-typing');
    };
  }, [socket, state.currentUser?.id]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !state.currentUser) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: state.currentUser.id,
      userName: state.currentUser.name,
      text: newMessage.trim(),
      timestamp: new Date(),
    };

    socket.emit('chat-message', message);
    setNewMessage('');
    socket.emit('stop-typing', state.currentUser.id);
  };

  const handleTyping = () => {
    if (!socket || !state.currentUser) return;
    socket.emit('typing', state.currentUser.id);
  };

  if (!state.currentShow || !state.currentUser) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white/10 backdrop-blur-lg rounded-lg shadow-lg border border-white/20 flex flex-col">
      {/* Chat Header */}
      <div className="p-3 border-b border-white/20">
        <h3 className="text-white font-semibold">💬 แชท</h3>
        <p className="text-xs text-pink-200">ห้อง: {state.roomId?.slice(-6)}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col ${
              message.userId === state.currentUser?.id ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                message.userId === state.currentUser?.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/20 text-white'
              }`}
            >
              <div className="text-xs opacity-75 mb-1">
                {message.userName} {message.userId === state.currentUser?.id ? '(คุณ)' : ''}
              </div>
              <div>{message.text}</div>
            </div>
            <div className="text-xs text-pink-200 mt-1">
              {message.timestamp.toLocaleTimeString('th-TH', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="text-xs text-pink-200 italic">
            กำลังพิมพ์...
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-white/20">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            onBlur={() => {
              if (socket && state.currentUser) {
                socket.emit('stop-typing', state.currentUser.id);
              }
            }}
            placeholder="พิมพ์ข้อความ..."
            className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            ส่ง
          </button>
        </div>
      </form>
    </div>
  );
}

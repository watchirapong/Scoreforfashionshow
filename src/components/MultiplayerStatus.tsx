'use client';

import { useShow } from '@/context/ShowContext';

export default function MultiplayerStatus() {
  const { state } = useShow();

  if (!state.currentShow || !state.currentUser) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 shadow-lg border border-white/20">
        {/* Connection Status */}
        <div className="flex items-center space-x-2 mb-3">
          <div className={`w-3 h-3 rounded-full ${state.isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span className="text-sm text-white">
            {state.isConnected ? 'เชื่อมต่อแล้ว' : 'ไม่เชื่อมต่อ'}
          </span>
        </div>

        {/* Room Info */}
        <div className="text-xs text-pink-200 mb-3">
          <div>ห้อง: {state.roomId?.slice(-6)}</div>
          <div>ผู้ใช้: {state.roomUsers.length} คน</div>
        </div>

        {/* Online Users */}
        <div className="space-y-1">
          <div className="text-xs text-white font-semibold">ผู้ใช้ในห้อง:</div>
          {state.roomUsers.map((user) => (
            <div key={user.id} className="flex items-center space-x-2 text-xs">
              <div className={`w-2 h-2 rounded-full ${
                user.role === 'host' ? 'bg-purple-400' : 'bg-blue-400'
              }`}></div>
              <span className="text-white">
                {user.name} {user.role === 'host' ? '(Host)' : '(ผู้เข้าร่วม)'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

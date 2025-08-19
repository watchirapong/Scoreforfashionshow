'use client';

import { useShow } from '@/context/ShowContext';
import { useState } from 'react';
import Link from 'next/link';

export default function HostPage() {
  const { state, dispatch } = useShow();
  const [hostName, setHostName] = useState('');

  const handleCreateHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (hostName.trim()) {
      const newHost = {
        id: Date.now().toString(),
        name: hostName.trim(),
        pin: '1234', // Default PIN
      };
      dispatch({ type: 'CREATE_HOST', payload: newHost });
      dispatch({ 
        type: 'START_SHOW', 
        payload: { hostId: newHost.id, hostName: newHost.name } 
      });
    }
  };

  const handleReset = () => {
    if (confirm('คุณแน่ใจหรือไม่ที่จะรีเซ็ตโชว์? การดำเนินการนี้จะลบข้อมูลทั้งหมดและไม่สามารถกู้คืนได้')) {
      dispatch({ type: 'RESET' });
      setHostName(''); // รีเซ็ตชื่อ host ด้วย
    }
  };

  const handleFixStatus = () => {
    if (confirm('คุณต้องการแก้ไขสถานะโชว์เป็น "Lobby" หรือไม่?')) {
      // สร้าง show ใหม่ด้วยสถานะ lobby
      if (state.currentHost) {
        dispatch({ 
          type: 'START_SHOW', 
          payload: { hostId: state.currentHost.id, hostName: state.currentHost.name } 
        });
      }
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Beauty Beyond Disaster
            </h1>
            <p className="text-pink-200">Host Management</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-200"
            >
              ← กลับไป Lobby
            </Link>
            {state.currentShow && (
              <Link
                href="/show"
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all duration-200"
              >
                🔄 Rejoin Show
              </Link>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          {!state.isHostMode ? (
            // Host Creation Form
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">👑</div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  สร้าง Host ใหม่
                </h3>
                <p className="text-pink-200">
                  เริ่มต้นการจัดการโชว์
                </p>
              </div>
              
              <form onSubmit={handleCreateHost} className="space-y-6">
                <div>
                  <label htmlFor="hostName" className="block text-white font-medium mb-2">
                    ชื่อ Host
                  </label>
                  <input
                    type="text"
                    id="hostName"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                    placeholder="กรอกชื่อ Host"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-6 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 text-xl"
                >
                  สร้าง Host และเริ่มโชว์
                </button>
              </form>
            </div>
          ) : (
            // Show Management
            <div className="text-center">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-white mb-2">
                  ยินดีต้อนรับ Host: {state.currentHost?.name}
                </h3>
                <p className="text-xl text-pink-200">
                  โชว์พร้อมเริ่มต้นแล้ว
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-4">ผู้เข้าแข่งขัน</h4>
                  <p className="text-3xl font-bold text-pink-300">
                    {state.currentShow?.contestants.length || 0} คน
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-4">สถานะ</h4>
                  <p className="text-3xl font-bold text-green-300">
                    {state.currentShow?.status === 'lobby' ? 'Lobby' :
                     state.currentShow?.status === 'round1' ? 'รอบที่ 1' :
                     state.currentShow?.status === 'round2' ? 'รอบที่ 2' :
                     'เสร็จสิ้น'}
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-4">คะแนนที่ลงแล้ว</h4>
                  <p className="text-3xl font-bold text-blue-300">
                    {state.currentShow ? 
                      state.currentShow.round1Scores.length + state.currentShow.round2Scores.length : 0
                    } ครั้ง
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {state.currentShow?.status === 'lobby' && (
                  <Link
                    href="/show"
                    className="inline-block bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 text-xl"
                  >
                    เริ่มโชว์
                  </Link>
                )}
                
                {state.currentShow?.status === 'finished' && (
                  <Link
                    href="/audience"
                    className="inline-block bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 text-xl"
                  >
                    ดูผลการแข่งขัน
                  </Link>
                )}
                
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={handleReset}
                    className="bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600 transition-all duration-200"
                  >
                    รีเซ็ตโชว์
                  </button>
                  
                  {state.currentShow?.status === 'finished' && state.currentShow.round1Scores.length === 0 && (
                    <button
                      onClick={handleFixStatus}
                      className="bg-yellow-500 text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-600 transition-all duration-200"
                    >
                      🔧 แก้ไขสถานะ
                    </button>
                  )}
                  
                  {state.currentShow?.status !== 'finished' && (
                    <Link
                      href="/show"
                      className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition-all duration-200"
                    >
                      ไปหน้าโชว์
                    </Link>
                  )}
                  
                  {state.currentShow?.status === 'finished' && (
                    <Link
                      href="/audience"
                      className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-all duration-200"
                    >
                      ดูผลการแข่งขัน
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-white/10 rounded-lg p-6">
          <h4 className="text-xl font-bold text-white mb-4">คำแนะนำสำหรับ Host</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-pink-200">
            <div>
              <h5 className="font-semibold text-white mb-2">การลงคะแนนรอบที่ 1:</h5>
              <ul className="space-y-1">
                <li>• ด้านบุคลิกภาพ (50 คะแนน)</li>
                <li>• การแต่งกาย (50 คะแนน)</li>
                <li>• รวม 100 คะแนน</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-2">การลงคะแนนรอบที่ 2:</h5>
              <ul className="space-y-1">
                <li>• การตอบคำถาม (60 คะแนน)</li>
                <li>• น้ำเสียงและความมั่นใจ</li>
                <li>• การยกตัวอย่าง</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useShow } from '@/context/ShowContext';
import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const { state, dispatch } = useShow();
  const [participantName, setParticipantName] = useState('');
  const [showJoinForm, setShowJoinForm] = useState(false);

  const handleJoinAsParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (participantName.trim()) {
      dispatch({ 
        type: 'JOIN_AS_PARTICIPANT', 
        payload: { 
          name: participantName.trim(),
          sessionId: Math.random().toString(36).substring(2, 15)
        } 
      });
      setShowJoinForm(false);
      setParticipantName('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4">
            Beauty Beyond Disaster
          </h1>
          <h2 className="text-3xl font-semibold text-pink-200 mb-2">
            Fashion Show Scoring System
          </h2>
          <p className="text-xl text-pink-100">
            ระบบลงคะแนนแฟชั่นโชว์
          </p>
        </div>

        {/* Main Content - Lobby */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-6">
              ยินดีต้อนรับสู่ Lobby
            </h3>
            <p className="text-xl text-pink-200 mb-8">
              กรุณาเลือกบทบาทของคุณ
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Host Button */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">👑</div>
                <h4 className="text-xl font-bold text-white mb-2">Host</h4>
                <p className="text-pink-100 mb-4">
                  สร้างห้องและจัดการโชว์
                </p>
                <Link
                  href="/host"
                  className="inline-block bg-white text-purple-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all duration-200"
                >
                  เข้าสู่หน้า Host
                </Link>
              </div>

              {/* Participant Button */}
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-6 hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl mb-4">👥</div>
                <h4 className="text-xl font-bold text-white mb-2">ผู้เข้าร่วม</h4>
                <p className="text-cyan-100 mb-4">
                  เข้าร่วมและลงคะแนน
                </p>
                {!showJoinForm ? (
                  <button
                    onClick={() => setShowJoinForm(true)}
                    className="inline-block bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all duration-200"
                  >
                    เข้าร่วม
                  </button>
                ) : (
                  <form onSubmit={handleJoinAsParticipant} className="space-y-3">
                    <input
                      type="text"
                      value={participantName}
                      onChange={(e) => setParticipantName(e.target.value)}
                      placeholder="กรอกชื่อของคุณ"
                      className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      required
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 bg-white text-blue-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-200"
                      >
                        เข้าร่วม
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowJoinForm(false)}
                        className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-all duration-200"
                      >
                        ยกเลิก
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Show Status */}
            {state.currentShow && (
              <div className="mt-8 p-4 bg-green-500/20 rounded-lg border border-green-400/30">
                <p className="text-green-200 font-semibold">
                  🎉 โชว์กำลังดำเนินการอยู่
                </p>
                <p className="text-green-100 text-sm mb-4">
                  Host: {state.currentHost?.name} | สถานะ: {
                    state.currentShow.status === 'lobby' ? 'Lobby' :
                    state.currentShow.status === 'round1' ? 'รอบที่ 1' :
                    state.currentShow.status === 'round2' ? 'รอบที่ 2' :
                    'เสร็จสิ้น'
                  }
                </p>
                
                {/* Rejoin Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/show"
                    className="bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-200 text-sm"
                  >
                    🔄 Rejoin Host Room
                  </Link>
                  <Link
                    href="/audience"
                    className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all duration-200 text-sm"
                  >
                    📺 Rejoin Participant Room
                  </Link>
                </div>
        </div>
            )}

            {/* Quick Access for Active Show */}
            {state.currentShow && (
              <div className="mt-6 p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                <p className="text-yellow-200 font-semibold mb-2">
                  ⚡ เข้าถึงด่วน
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Link
                    href="/show"
                    className="bg-yellow-500 text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-600 transition-all duration-200 text-sm"
                  >
                    🎯 เข้าโชว์
                  </Link>
                  <Link
                    href="/audience"
                    className="bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-600 transition-all duration-200 text-sm"
                  >
                    📊 ดูคะแนน
                  </Link>
                  {state.currentShow.status === 'finished' && (
                    <Link
                      href="/audience"
                      className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-all duration-200 text-sm"
                    >
                      🏆 ผลการแข่งขัน
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Current User Info */}
            {state.currentUser && (
              <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                <p className="text-blue-200 font-semibold">
                  👤 เข้าสู่ระบบแล้ว: {state.currentUser.name}
                </p>
                <p className="text-blue-100 text-sm">
                  บทบาท: {state.currentUser.role === 'host' ? 'Host' : 'ผู้เข้าร่วม'}
                </p>
                {state.isConnected && (
                  <div className="mt-2 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-green-200 text-sm">เชื่อมต่อแล้ว</span>
                    {state.roomUsers.length > 0 && (
                      <span className="text-blue-200 text-sm">
                        • ผู้ใช้ในห้อง: {state.roomUsers.length} คน
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-pink-200">
            © Wcpheal
          </p>
        </div>
      </div>
    </div>
  );
}

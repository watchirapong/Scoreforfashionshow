'use client';

import { useShow } from '@/context/ShowContext';
import Link from 'next/link';
import Dashboard from '@/components/Dashboard';
import Leaderboard from '@/components/Leaderboard';
import BulkScoring from '@/components/BulkScoring';
import { useState } from 'react';

export default function AudiencePage() {
  const { state, dispatch } = useShow();
  const [showBulkScoring, setShowBulkScoring] = useState(false);

  const handleBulkScoringComplete = () => {
    setShowBulkScoring(false);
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
            <p className="text-pink-200">ผู้เข้าร่วม</p>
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
          {!state.currentShow ? (
            // No show running
            <div className="text-center">
              <div className="text-6xl mb-6">🎭</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                ยังไม่มีโชว์ที่กำลังดำเนินการ
              </h2>
              <p className="text-pink-200 mb-6">
                กรุณารอให้ Host เริ่มโชว์ก่อน
              </p>
              <Link
                href="/"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200"
              >
                กลับไป Lobby
              </Link>
            </div>
          ) : state.currentShow.status === 'finished' ? (
            // Show finished - show leaderboard
            <div>
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-white mb-4">
                  🏆 ผลการแข่งขันสุดท้าย 🏆
                </h2>
                <p className="text-xl text-pink-200">
                  Beauty Beyond Disaster Fashion Show
                </p>
              </div>
              <Leaderboard 
                round1Scores={state.currentShow.round1Scores}
                round2Scores={state.currentShow.round2Scores}
              />
            </div>
          ) : showBulkScoring ? (
            // Bulk Scoring mode
            <BulkScoring 
              round={state.currentShow.status === 'round1' ? 'round1' : 'round2'}
              onComplete={handleBulkScoringComplete}
            />
          ) : (
            // View mode - show current status and scoring button
            <div>
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-white mb-4">📊 สถานะการแข่งขัน</h2>
                <p className="text-xl text-pink-200 mb-2">Host: {state.currentHost?.name}</p>
                <p className="text-lg text-pink-100">
                  สถานะ: {
                    state.currentShow.status === 'lobby' ? 'Lobby' :
                    state.currentShow.status === 'round1' ? 'รอบที่ 1 - การเดินแฟชั่น' :
                    state.currentShow.status === 'round2' ? 'รอบที่ 2 - การตอบคำถาม' :
                    'เสร็จสิ้น'
                  }
                </p>
                <p className="text-lg text-pink-100 mt-2">
                  ผู้เข้าแข่งขัน: {state.currentShow.contestants.length} คน
                </p>
              </div>

              {/* Show current user info */}
              {state.currentUser && (
                <div className="bg-blue-500/20 rounded-lg p-4 mb-6 border border-blue-400/30">
                  <p className="text-blue-200 font-semibold">
                    👤 เข้าสู่ระบบแล้ว: {state.currentUser.name}
                  </p>
                  <p className="text-blue-100 text-sm">
                    บทบาท: {state.currentUser.role === 'host' ? 'Host' : 'ผู้เข้าร่วม'}
                  </p>
                </div>
              )}

              {/* Scoring Button */}
              {(state.currentShow.status === 'round1' || state.currentShow.status === 'round2') && (
                <div className="text-center mb-8">
                  <button
                    onClick={() => setShowBulkScoring(true)}
                    className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 text-xl"
                  >
                    🎯 เริ่มลงคะแนน
                  </button>
                  <p className="text-pink-200 mt-2">
                    กรอกคะแนนทุกคนพร้อมกัน
                  </p>
                </div>
              )}

              {/* Show current scores if available */}
              {state.currentShow.round1Scores.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    📊 คะแนนปัจจุบัน
                  </h3>
                  <Dashboard
                    round1Scores={state.currentShow.round1Scores}
                    round2Scores={state.currentShow.round2Scores}
                  />
                </div>
              )}

              {/* Show contestants list */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-white mb-4 text-center">
                  👥 รายชื่อผู้เข้าแข่งขัน
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {state.currentShow.contestants.map((contestant) => (
                    <div key={contestant.id} className="bg-white/10 rounded-lg p-4 text-center">
                      <div className="text-2xl mb-2">👑</div>
                      <h4 className="text-lg font-bold text-white">
                        {contestant.number}. {contestant.name}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useShow } from '@/context/ShowContext';
import { useState } from 'react';
import Link from 'next/link';
import BulkScoring from '@/components/BulkScoring';
import Dashboard from '@/components/Dashboard';
import Leaderboard from '@/components/Leaderboard';

export default function ShowPage() {
  const { state, dispatch } = useShow();
  const [showBulkScoring, setShowBulkScoring] = useState(false);

  if (!state.currentShow) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">กรุณาเริ่มโชว์ก่อน</h1>
          <Link
            href="/host"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            ไปหน้า Host
          </Link>
        </div>
      </div>
    );
  }

  const handleStartRound1 = () => {
    dispatch({ type: 'START_ROUND1' });
    setShowBulkScoring(true);
  };

  const handleStartRound2 = () => {
    dispatch({ type: 'START_ROUND2' });
    setShowBulkScoring(true);
  };

  const handleFinishShow = () => {
    dispatch({ type: 'FINISH_SHOW' });
  };

  const handleBulkScoringComplete = () => {
    setShowBulkScoring(false);
  };

  const handleReset = () => {
    if (confirm('คุณแน่ใจหรือไม่ที่จะรีเซ็ตโชว์? การดำเนินการนี้จะลบข้อมูลทั้งหมดและไม่สามารถกู้คืนได้')) {
      dispatch({ type: 'RESET' });
    }
  };

  const renderContent = () => {
    switch (state.currentShow.status) {
      case 'lobby':
        return (
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-8">
              Beauty Beyond Disaster
            </h2>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Host: {state.currentHost?.name}
              </h3>
              <p className="text-xl text-pink-200 mb-6">
                ผู้เข้าแข่งขัน: {state.currentShow.contestants.length} คน
              </p>
              <button
                onClick={handleStartRound1}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 text-xl"
              >
                เริ่มรอบที่ 1 - การเดินแฟชั่น
              </button>
            </div>
          </div>
        );

      case 'round1':
        if (showBulkScoring) {
          return (
            <BulkScoring 
              round="round1" 
              onComplete={handleBulkScoringComplete}
            />
          );
        }
        return (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              รอบที่ 1 เสร็จสิ้นแล้ว
            </h3>
            <Dashboard round1Scores={state.currentShow.round1Scores} />
            <div className="mt-8">
              <button
                onClick={handleStartRound2}
                className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 text-xl"
              >
                เริ่มรอบที่ 2 - การตอบคำถาม
              </button>
            </div>
          </div>
        );

      case 'round2':
        if (showBulkScoring) {
          return (
            <BulkScoring 
              round="round2" 
              onComplete={handleBulkScoringComplete}
            />
          );
        }
        return (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              รอบที่ 2 เสร็จสิ้นแล้ว
            </h3>
            <Dashboard 
              round1Scores={state.currentShow.round1Scores}
              round2Scores={state.currentShow.round2Scores}
            />
            <div className="mt-8">
              <button
                onClick={handleFinishShow}
                className="bg-gradient-to-r from-red-500 to-orange-600 text-white font-bold py-4 px-8 rounded-lg hover:from-red-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 text-xl"
              >
                ดูผลการแข่งขัน
              </button>
            </div>
          </div>
        );

      case 'finished':
        return (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">
                ผลการแข่งขัน
              </h2>
              <p className="text-xl text-pink-200">
                Beauty Beyond Disaster Fashion Show
              </p>
            </div>
            <Leaderboard 
              round1Scores={state.currentShow.round1Scores}
              round2Scores={state.currentShow.round2Scores}
            />
            <div className="text-center mt-8">
              <Link
                href="/"
                className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-all duration-200"
              >
                กลับไปหน้าแรก
              </Link>
            </div>
          </div>
        );

      default:
        return null;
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
            <p className="text-pink-200">Host: {state.currentHost?.name}</p>
          </div>
          <div className="flex gap-2">
            <div className="text-right">
              <p className="text-white">
                สถานะ: {
                  state.currentShow.status === 'lobby' ? 'Lobby' :
                  state.currentShow.status === 'round1' ? 'รอบที่ 1' :
                  state.currentShow.status === 'round2' ? 'รอบที่ 2' :
                  'เสร็จสิ้น'
                }
              </p>
              <p className="text-pink-200">
                ผู้เข้าแข่งขัน: {state.currentShow.contestants.length} คน
              </p>
            </div>
            <div className="flex gap-2 ml-4">
              <Link
                href="/"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-200"
              >
                ← Lobby
              </Link>
              <Link
                href="/audience"
                className="bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-all duration-200"
              >
                📺 Audience
              </Link>
              <button
                onClick={handleReset}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all duration-200"
              >
                🔄 Reset
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

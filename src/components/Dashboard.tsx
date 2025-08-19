'use client';

import { Round1Score, Round2Score } from '@/types';

interface DashboardProps {
  round1Scores: Round1Score[];
  round2Scores?: Round2Score[];
}

export default function Dashboard({ round1Scores, round2Scores }: DashboardProps) {
  const sortedRound1Scores = [...round1Scores].sort((a, b) => b.totalScore - a.totalScore);
  const sortedRound2Scores = round2Scores ? [...round2Scores].sort((a, b) => b.totalScore - a.totalScore) : [];

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-yellow-500 text-black';
      case 2: return 'bg-gray-400 text-black';
      case 3: return 'bg-amber-600 text-white';
      default: return 'bg-white/10 text-white';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${rank}`;
    }
  };

  return (
    <div className="space-y-8">
      {/* Round 1 Results */}
      <div className="bg-white/10 rounded-lg p-6">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          ผลคะแนนรอบที่ 1 - การเดินแฟชั่น
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top 3 */}
          <div>
            <h4 className="text-lg font-semibold text-pink-200 mb-4">อันดับ Top 3</h4>
            <div className="space-y-3">
              {sortedRound1Scores.slice(0, 3).map((score, index) => (
                <div
                  key={score.contestantId}
                  className={`p-4 rounded-lg flex items-center justify-between ${getRankColor(index + 1)}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getRankIcon(index + 1)}</span>
                    <div>
                      <p className="font-bold">{score.contestantName}</p>
                      <p className="text-sm opacity-80">
                        บุคลิกภาพ: {score.personality.presentation + score.personality.outfitPresentation + score.personality.confidence}/50
                      </p>
                      <p className="text-sm opacity-80">
                        การแต่งกาย: {score.outfit.themeCoherence + score.outfit.beautyCreativity + score.outfit.designAccuracy}/50
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{score.totalScore}</p>
                    <p className="text-sm opacity-80">/100</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Scores */}
          <div>
            <h4 className="text-lg font-semibold text-pink-200 mb-4">คะแนนทั้งหมด</h4>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {sortedRound1Scores.map((score, index) => (
                <div
                  key={score.contestantId}
                  className="p-3 bg-white/5 rounded-lg flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-bold text-pink-200">#{index + 1}</span>
                    <span className="text-white">{score.contestantName}</span>
                  </div>
                  <span className="font-bold text-white">{score.totalScore}/100</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-pink-200">คะแนนสูงสุด</p>
            <p className="text-2xl font-bold text-white">
              {sortedRound1Scores.length > 0 ? sortedRound1Scores[0].totalScore : 0}
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-pink-200">คะแนนต่ำสุด</p>
            <p className="text-2xl font-bold text-white">
              {sortedRound1Scores.length > 0 ? sortedRound1Scores[sortedRound1Scores.length - 1].totalScore : 0}
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-pink-200">คะแนนเฉลี่ย</p>
            <p className="text-2xl font-bold text-white">
              {sortedRound1Scores.length > 0 
                ? Math.round(sortedRound1Scores.reduce((sum, score) => sum + score.totalScore, 0) / sortedRound1Scores.length)
                : 0
              }
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-pink-200">จำนวนผู้เข้าแข่งขัน</p>
            <p className="text-2xl font-bold text-white">{sortedRound1Scores.length}</p>
          </div>
        </div>
      </div>

      {/* Round 2 Results (if available) */}
      {round2Scores && round2Scores.length > 0 && (
        <div className="bg-white/10 rounded-lg p-6">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            ผลคะแนนรอบที่ 2 - การตอบคำถาม
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top 3 */}
            <div>
              <h4 className="text-lg font-semibold text-pink-200 mb-4">อันดับ Top 3</h4>
              <div className="space-y-3">
                {sortedRound2Scores.slice(0, 3).map((score, index) => (
                  <div
                    key={score.contestantId}
                    className={`p-4 rounded-lg flex items-center justify-between ${getRankColor(index + 1)}`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getRankIcon(index + 1)}</span>
                      <div>
                        <p className="font-bold">{score.contestantName}</p>
                        <p className="text-sm opacity-80">
                          น้ำเสียง: {score.voice.tone}/20
                        </p>
                        <p className="text-sm opacity-80">
                          การตอบคำถาม: {score.voice.answerQuality}/20
                        </p>
                        <p className="text-sm opacity-80">
                          การยกตัวอย่าง: {score.voice.examples}/20
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{score.totalScore}</p>
                      <p className="text-sm opacity-80">/60</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* All Scores */}
            <div>
              <h4 className="text-lg font-semibold text-pink-200 mb-4">คะแนนทั้งหมด</h4>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {sortedRound2Scores.map((score, index) => (
                  <div
                    key={score.contestantId}
                    className="p-3 bg-white/5 rounded-lg flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-pink-200">#{index + 1}</span>
                      <span className="text-white">{score.contestantName}</span>
                    </div>
                    <span className="font-bold text-white">{score.totalScore}/60</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <p className="text-sm text-pink-200">คะแนนสูงสุด</p>
              <p className="text-2xl font-bold text-white">
                {sortedRound2Scores.length > 0 ? sortedRound2Scores[0].totalScore : 0}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <p className="text-sm text-pink-200">คะแนนต่ำสุด</p>
              <p className="text-2xl font-bold text-white">
                {sortedRound2Scores.length > 0 ? sortedRound2Scores[sortedRound2Scores.length - 1].totalScore : 0}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <p className="text-sm text-pink-200">คะแนนเฉลี่ย</p>
              <p className="text-2xl font-bold text-white">
                {sortedRound2Scores.length > 0 
                  ? Math.round(sortedRound2Scores.reduce((sum, score) => sum + score.totalScore, 0) / sortedRound2Scores.length)
                  : 0
                }
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <p className="text-sm text-pink-200">จำนวนผู้เข้าแข่งขัน</p>
              <p className="text-2xl font-bold text-white">{sortedRound2Scores.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

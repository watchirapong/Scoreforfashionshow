'use client';

import { Round1Score, Round2Score, ContestantFinalScore } from '@/types';

interface LeaderboardProps {
  round1Scores: Round1Score[];
  round2Scores: Round2Score[];
}

export default function Leaderboard({ round1Scores, round2Scores }: LeaderboardProps) {
  // Combine scores from both rounds
  const finalScores: ContestantFinalScore[] = round1Scores.map(round1Score => {
    const round2Score = round2Scores.find(r2 => r2.contestantId === round1Score.contestantId);
    const totalScore = round1Score.totalScore + (round2Score?.totalScore || 0);
    
    return {
      contestantId: round1Score.contestantId,
      contestantName: round1Score.contestantName,
      round1Score,
      round2Score: round2Score || {
        contestantId: round1Score.contestantId,
        contestantName: round1Score.contestantName,
        voice: { tone: 0, answerQuality: 0, examples: 0 },
        totalScore: 0,
      },
      totalScore,
    };
  });

  // Sort by total score (descending)
  const sortedFinalScores = finalScores.sort((a, b) => b.totalScore - a.totalScore);

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black';
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500 text-black';
      case 3: return 'bg-gradient-to-r from-amber-500 to-amber-700 text-white';
      default: return 'bg-white/10 text-white';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '👑';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${rank}`;
    }
  };

  const getRankTitle = (rank: number) => {
    switch (rank) {
      case 1: return '🏆 ผู้ชนะเลิศ';
      case 2: return '🥈 รองชนะเลิศอันดับ 1';
      case 3: return '🥉 รองชนะเลิศอันดับ 2';
      default: return `อันดับที่ ${rank}`;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          🏆 ผลการแข่งขันสุดท้าย 🏆
        </h2>
        <p className="text-xl text-pink-200">
          Beauty Beyond Disaster Fashion Show
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {sortedFinalScores.slice(0, 3).map((score, index) => (
          <div
            key={score.contestantId}
            className={`p-6 rounded-2xl text-center transform transition-all duration-300 hover:scale-105 ${
              index === 0 ? 'order-2 md:order-1' : 
              index === 1 ? 'order-1 md:order-2' : 'order-3'
            }`}
          >
            <div className={`p-6 rounded-xl ${getRankColor(index + 1)}`}>
              <div className="text-6xl mb-4">{getRankIcon(index + 1)}</div>
              <h3 className="text-2xl font-bold mb-2">{getRankTitle(index + 1)}</h3>
              <p className="text-lg font-semibold mb-4">{score.contestantName}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>รอบที่ 1:</span>
                  <span className="font-bold">{score.round1Score.totalScore}/100</span>
                </div>
                <div className="flex justify-between">
                  <span>รอบที่ 2:</span>
                  <span className="font-bold">{score.round2Score.totalScore}/60</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>รวม:</span>
                  <span>{score.totalScore}/160</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Leaderboard */}
      <div className="bg-white/10 rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          ตารางอันดับทั้งหมด
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left p-4 text-pink-200 font-semibold">อันดับ</th>
                <th className="text-left p-4 text-pink-200 font-semibold">ชื่อผู้เข้าแข่งขัน</th>
                <th className="text-center p-4 text-pink-200 font-semibold">รอบที่ 1</th>
                <th className="text-center p-4 text-pink-200 font-semibold">รอบที่ 2</th>
                <th className="text-center p-4 text-pink-200 font-semibold">คะแนนรวม</th>
                <th className="text-center p-4 text-pink-200 font-semibold">เปอร์เซ็นต์</th>
              </tr>
            </thead>
            <tbody>
              {sortedFinalScores.map((score, index) => (
                <tr
                  key={score.contestantId}
                  className={`border-b border-white/10 hover:bg-white/5 transition-colors ${
                    index < 3 ? 'bg-white/5' : ''
                  }`}
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getRankIcon(index + 1)}</span>
                      <span className="font-bold text-white">#{index + 1}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-white">{score.contestantName}</p>
                  </td>
                  <td className="p-4 text-center">
                    <div className="space-y-1">
                      <p className="font-bold text-white">{score.round1Score.totalScore}/100</p>
                      <div className="text-xs text-pink-200">
                        <div>บุคลิกภาพ: {score.round1Score.personality.presentation + score.round1Score.personality.outfitPresentation + score.round1Score.personality.confidence}/50</div>
                        <div>การแต่งกาย: {score.round1Score.outfit.themeCoherence + score.round1Score.outfit.beautyCreativity + score.round1Score.outfit.designAccuracy}/50</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="space-y-1">
                      <p className="font-bold text-white">{score.round2Score.totalScore}/60</p>
                      <div className="text-xs text-pink-200">
                        <div>น้ำเสียง: {score.round2Score.voice.tone}/20</div>
                        <div>การตอบคำถาม: {score.round2Score.voice.answerQuality}/20</div>
                        <div>การยกตัวอย่าง: {score.round2Score.voice.examples}/20</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <p className="text-2xl font-bold text-white">{score.totalScore}/160</p>
                  </td>
                  <td className="p-4 text-center">
                    <p className="font-bold text-pink-300">
                      {Math.round((score.totalScore / 160) * 100)}%
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/10 rounded-lg p-6 text-center">
          <p className="text-sm text-pink-200">คะแนนสูงสุด</p>
          <p className="text-3xl font-bold text-white">
            {sortedFinalScores.length > 0 ? sortedFinalScores[0].totalScore : 0}
          </p>
          <p className="text-xs text-pink-200">/160</p>
        </div>
        <div className="bg-white/10 rounded-lg p-6 text-center">
          <p className="text-sm text-pink-200">คะแนนต่ำสุด</p>
          <p className="text-3xl font-bold text-white">
            {sortedFinalScores.length > 0 ? sortedFinalScores[sortedFinalScores.length - 1].totalScore : 0}
          </p>
          <p className="text-xs text-pink-200">/160</p>
        </div>
        <div className="bg-white/10 rounded-lg p-6 text-center">
          <p className="text-sm text-pink-200">คะแนนเฉลี่ย</p>
          <p className="text-3xl font-bold text-white">
            {sortedFinalScores.length > 0 
              ? Math.round(sortedFinalScores.reduce((sum, score) => sum + score.totalScore, 0) / sortedFinalScores.length)
              : 0
            }
          </p>
          <p className="text-xs text-pink-200">/160</p>
        </div>
        <div className="bg-white/10 rounded-lg p-6 text-center">
          <p className="text-sm text-pink-200">จำนวนผู้เข้าแข่งขัน</p>
          <p className="text-3xl font-bold text-white">{sortedFinalScores.length}</p>
          <p className="text-xs text-pink-200">คน</p>
        </div>
      </div>

      {/* Winner Announcement */}
      {sortedFinalScores.length > 0 && (
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-black mb-2">
            ยินดีด้วย!
          </h2>
          <p className="text-xl text-black font-semibold">
            {sortedFinalScores[0].contestantName}
          </p>
          <p className="text-lg text-black">
            ผู้ชนะเลิศ Beauty Beyond Disaster Fashion Show
          </p>
          <p className="text-2xl font-bold text-black mt-2">
            คะแนนรวม: {sortedFinalScores[0].totalScore}/160
          </p>
        </div>
      )}
    </div>
  );
}

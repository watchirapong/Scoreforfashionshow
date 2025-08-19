'use client';

import { useState } from 'react';
import { Contestant, Round1Score } from '@/types';

interface Round1ScoringProps {
  contestant: Contestant;
  onComplete: (score: Round1Score) => void;
}

export default function Round1Scoring({ contestant, onComplete }: Round1ScoringProps) {
  const [scores, setScores] = useState({
    personality: {
      presentation: 0, // ท่าทางลักษณะการนำเสนอ (20)
      outfitPresentation: 0, // การนำเสนอชุด (20)
      confidence: 0, // ความมั่นใจกล้าแสดงออก (10)
    },
    outfit: {
      themeCoherence: 0, // ความสอดคล้องกับธีม (20)
      beautyCreativity: 0, // สวยงาม/สร้างสรรค์/ประณีต (20)
      designAccuracy: 0, // ชุดตรงตามแบบร่างที่ออกแบบ (10)
    },
  });

  const updateScore = (category: 'personality' | 'outfit', field: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value,
      },
    }));
  };

  const calculateTotal = () => {
    const personalityTotal = scores.personality.presentation + scores.personality.outfitPresentation + scores.personality.confidence;
    const outfitTotal = scores.outfit.themeCoherence + scores.outfit.beautyCreativity + scores.outfit.designAccuracy;
    return personalityTotal + outfitTotal;
  };

  const handleSubmit = () => {
    const totalScore = calculateTotal();
    const round1Score: Round1Score = {
      contestantId: contestant.id,
      contestantName: contestant.name,
      personality: scores.personality,
      outfit: scores.outfit,
      totalScore,
    };
    onComplete(round1Score);
  };

  const isComplete = calculateTotal() === 100; // รวมคะแนนเต็ม 100

  return (
    <div className="max-w-4xl mx-auto">
      {/* Contestant Info */}
      <div className="text-center mb-8 p-6 bg-white/10 rounded-lg">
        <h3 className="text-3xl font-bold text-white mb-2">
          ผู้เข้าแข่งขันหมายเลข {contestant.number}
        </h3>
        <p className="text-2xl text-pink-200">
          {contestant.name}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 1. ด้านบุคลิกภาพ */}
        <div className="bg-white/10 rounded-lg p-6">
          <h4 className="text-2xl font-bold text-white mb-6 text-center">
            1. ด้านบุคลิกภาพ
          </h4>
          
          <div className="space-y-6">
            {/* 1.1 ท่าทางลักษณะการนำเสนอ */}
            <div>
              <label className="block text-white font-semibold mb-3">
                1.1 ท่าทางลักษณะการนำเสนอ (การเดิน, การยืน, การไหว้) - เต็ม 20
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={scores.personality.presentation}
                onChange={(e) => updateScore('personality', 'presentation', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.personality.presentation}</span>
                <span>20</span>
              </div>
            </div>

            {/* 1.2 การนำเสนอชุด */}
            <div>
              <label className="block text-white font-semibold mb-3">
                1.2 การนำเสนอชุด - เต็ม 20
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={scores.personality.outfitPresentation}
                onChange={(e) => updateScore('personality', 'outfitPresentation', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.personality.outfitPresentation}</span>
                <span>20</span>
              </div>
            </div>

            {/* 1.3 ความมั่นใจกล้าแสดงออก */}
            <div>
              <label className="block text-white font-semibold mb-3">
                1.3 ความมั่นใจกล้าแสดงออก - เต็ม 10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={scores.personality.confidence}
                onChange={(e) => updateScore('personality', 'confidence', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.personality.confidence}</span>
                <span>10</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white/10 rounded-lg">
            <p className="text-center text-white font-bold">
              คะแนนรวมด้านบุคลิกภาพ: {scores.personality.presentation + scores.personality.outfitPresentation + scores.personality.confidence}/50
            </p>
          </div>
        </div>

        {/* 2. การแต่งกาย */}
        <div className="bg-white/10 rounded-lg p-6">
          <h4 className="text-2xl font-bold text-white mb-6 text-center">
            2. การแต่งกาย
          </h4>
          
          <div className="space-y-6">
            {/* 2.1 ความสอดคล้องกับธีม */}
            <div>
              <label className="block text-white font-semibold mb-3">
                2.1 ความสอดคล้องกับธีม "Beauty Beyond Disaster" - เต็ม 20
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={scores.outfit.themeCoherence}
                onChange={(e) => updateScore('outfit', 'themeCoherence', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.outfit.themeCoherence}</span>
                <span>20</span>
              </div>
            </div>

            {/* 2.2 สวยงาม/สร้างสรรค์/ประณีต */}
            <div>
              <label className="block text-white font-semibold mb-3">
                2.2 สวยงาม/สร้างสรรค์/ประณีต - เต็ม 20
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={scores.outfit.beautyCreativity}
                onChange={(e) => updateScore('outfit', 'beautyCreativity', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.outfit.beautyCreativity}</span>
                <span>20</span>
              </div>
            </div>

            {/* 2.3 ชุดตรงตามแบบร่างที่ออกแบบ */}
            <div>
              <label className="block text-white font-semibold mb-3">
                2.3 ชุดตรงตามแบบร่างที่ออกแบบ - เต็ม 10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={scores.outfit.designAccuracy}
                onChange={(e) => updateScore('outfit', 'designAccuracy', parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-pink-200 mt-1">
                <span>0</span>
                <span className="font-bold">{scores.outfit.designAccuracy}</span>
                <span>10</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white/10 rounded-lg">
            <p className="text-center text-white font-bold">
              คะแนนรวมการแต่งกาย: {scores.outfit.themeCoherence + scores.outfit.beautyCreativity + scores.outfit.designAccuracy}/50
            </p>
          </div>
        </div>
      </div>

      {/* Total Score */}
      <div className="mt-8 p-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-center">
        <h3 className="text-3xl font-bold text-white mb-2">
          คะแนนรวม: {calculateTotal()}/100
        </h3>
        <p className="text-white">
          {isComplete ? '✅ คะแนนครบถ้วนแล้ว' : '⚠️ กรุณากรอกคะแนนให้ครบ'}
        </p>
      </div>

      {/* Submit Button */}
      <div className="mt-8 text-center">
        <button
          onClick={handleSubmit}
          disabled={!isComplete}
          className={`px-8 py-4 rounded-lg font-bold text-xl transition-all duration-200 transform ${
            isComplete
              ? 'bg-green-500 hover:bg-green-600 hover:scale-105 text-white'
              : 'bg-gray-500 text-gray-300 cursor-not-allowed'
          }`}
        >
          บันทึกคะแนน
        </button>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}

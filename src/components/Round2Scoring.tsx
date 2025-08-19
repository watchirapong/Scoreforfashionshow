'use client';

import { useState } from 'react';
import { Contestant, Round2Score } from '@/types';

interface Round2ScoringProps {
  contestant: Contestant;
  onComplete: (score: Round2Score) => void;
}

export default function Round2Scoring({ contestant, onComplete }: Round2ScoringProps) {
  const [scores, setScores] = useState({
    voice: {
      tone: 0, // น้ำเสียง จังหวะในการพูด (20)
      answerQuality: 0, // ตอบคำถามตรงประเด็น ความมั่นใจ (20)
      examples: 0, // มีการยกตัวอย่างประกอบอย่างชัดเจนและนำไปใช้ (20)
    },
  });

  const updateScore = (field: string, value: number) => {
    setScores(prev => ({
      ...prev,
      voice: {
        ...prev.voice,
        [field]: value,
      },
    }));
  };

  const calculateTotal = () => {
    return scores.voice.tone + scores.voice.answerQuality + scores.voice.examples;
  };

  const handleSubmit = () => {
    const totalScore = calculateTotal();
    const round2Score: Round2Score = {
      contestantId: contestant.id,
      contestantName: contestant.name,
      voice: scores.voice,
      totalScore,
    };
    onComplete(round2Score);
  };

  const isComplete = calculateTotal() === 60; // รวมคะแนนเต็ม 60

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
        <p className="text-lg text-pink-100 mt-2">
          รอบที่ 2 - การตอบคำถาม
        </p>
      </div>

      {/* Scoring Section */}
      <div className="bg-white/10 rounded-lg p-8">
        <h4 className="text-2xl font-bold text-white mb-8 text-center">
          การประเมินการตอบคำถาม
        </h4>
        
        <div className="space-y-8">
          {/* 1. น้ำเสียง จังหวะในการพูด */}
          <div>
            <label className="block text-white font-semibold mb-4 text-lg">
              1. น้ำเสียง จังหวะในการพูด - เต็ม 20
            </label>
            <div className="bg-white/5 rounded-lg p-4 mb-3">
              <p className="text-pink-200 text-sm mb-2">
                ประเมินจาก: น้ำเสียงที่ชัดเจน, จังหวะการพูดที่เหมาะสม, การใช้โทนเสียงที่ดึงดูด
              </p>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              value={scores.voice.tone}
              onChange={(e) => updateScore('tone', parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-pink-200 mt-2">
              <span>0 - ไม่ดี</span>
              <span className="font-bold text-lg">{scores.voice.tone}</span>
              <span>20 - ดีเยี่ยม</span>
            </div>
          </div>

          {/* 2. ตอบคำถามตรงประเด็น ความมั่นใจ */}
          <div>
            <label className="block text-white font-semibold mb-4 text-lg">
              2. ตอบคำถามตรงประเด็น ความมั่นใจ - เต็ม 20
            </label>
            <div className="bg-white/5 rounded-lg p-4 mb-3">
              <p className="text-pink-200 text-sm mb-2">
                ประเมินจาก: การตอบคำถามที่ตรงประเด็น, ความมั่นใจในการตอบ, การแสดงความคิดเห็นที่ชัดเจน
              </p>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              value={scores.voice.answerQuality}
              onChange={(e) => updateScore('answerQuality', parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-pink-200 mt-2">
              <span>0 - ไม่ตรงประเด็น</span>
              <span className="font-bold text-lg">{scores.voice.answerQuality}</span>
              <span>20 - ตรงประเด็นมาก</span>
            </div>
          </div>

          {/* 3. มีการยกตัวอย่างประกอบอย่างชัดเจนและนำไปใช้ */}
          <div>
            <label className="block text-white font-semibold mb-4 text-lg">
              3. มีการยกตัวอย่างประกอบอย่างชัดเจนและนำไปใช้ - เต็ม 20
            </label>
            <div className="bg-white/5 rounded-lg p-4 mb-3">
              <p className="text-pink-200 text-sm mb-2">
                ประเมินจาก: การยกตัวอย่างที่เหมาะสม, การเชื่อมโยงกับประสบการณ์, การนำไปประยุกต์ใช้
              </p>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              value={scores.voice.examples}
              onChange={(e) => updateScore('examples', parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-pink-200 mt-2">
              <span>0 - ไม่มีตัวอย่าง</span>
              <span className="font-bold text-lg">{scores.voice.examples}</span>
              <span>20 - ตัวอย่างชัดเจน</span>
            </div>
          </div>
        </div>

        {/* Score Summary */}
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-white text-sm">น้ำเสียง</p>
              <p className="text-2xl font-bold text-white">{scores.voice.tone}/20</p>
            </div>
            <div>
              <p className="text-white text-sm">การตอบคำถาม</p>
              <p className="text-2xl font-bold text-white">{scores.voice.answerQuality}/20</p>
            </div>
            <div>
              <p className="text-white text-sm">การยกตัวอย่าง</p>
              <p className="text-2xl font-bold text-white">{scores.voice.examples}/20</p>
            </div>
          </div>
        </div>
      </div>

      {/* Total Score */}
      <div className="mt-8 p-6 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg text-center">
        <h3 className="text-3xl font-bold text-white mb-2">
          คะแนนรวม: {calculateTotal()}/60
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
          background: #8b5cf6;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}

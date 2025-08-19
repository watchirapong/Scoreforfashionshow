'use client';

import { useState, useEffect } from 'react';
import { Contestant, Round1Score, Round2Score } from '@/types';
import { useShow } from '@/context/ShowContext';

interface BulkScoringProps {
  round: 'round1' | 'round2';
  onComplete: () => void;
}

export default function BulkScoring({ round, onComplete }: BulkScoringProps) {
  const { state, dispatch } = useShow();
  const [scores, setScores] = useState<{ [contestantId: string]: any }>({});

  // โหลดคะแนนที่เคยกรอกไว้
  useEffect(() => {
    if (state.currentShow) {
      const tempScores = round === 'round1' 
        ? state.currentShow.tempScores.round1 
        : state.currentShow.tempScores.round2;
      setScores(tempScores);
    }
  }, [state.currentShow, round]);

  const updateScore = (contestantId: string, field: string, value: any) => {
    setScores(prev => ({
      ...prev,
      [contestantId]: {
        ...prev[contestantId],
        [field]: value,
      },
    }));
  };

  const updatePersonalityScore = (contestantId: string, subField: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [contestantId]: {
        ...prev[contestantId],
        personality: {
          ...prev[contestantId]?.personality,
          [subField]: value,
        },
      },
    }));
  };

  const updateOutfitScore = (contestantId: string, subField: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [contestantId]: {
        ...prev[contestantId],
        outfit: {
          ...prev[contestantId]?.outfit,
          [subField]: value,
        },
      },
    }));
  };

  const updateVoiceScore = (contestantId: string, subField: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [contestantId]: {
        ...prev[contestantId],
        voice: {
          ...prev[contestantId]?.voice,
          [subField]: value,
        },
      },
    }));
  };

  const calculateTotal = (contestantId: string) => {
    const contestantScores = scores[contestantId];
    if (!contestantScores) return 0;

    if (round === 'round1') {
      const personality = (contestantScores.personality?.presentation || 0) +
                        (contestantScores.personality?.outfitPresentation || 0) +
                        (contestantScores.personality?.confidence || 0);
      const outfit = (contestantScores.outfit?.themeCoherence || 0) +
                    (contestantScores.outfit?.beautyCreativity || 0) +
                    (contestantScores.outfit?.designAccuracy || 0);
      return personality + outfit;
    } else {
      return (contestantScores.voice?.tone || 0) +
             (contestantScores.voice?.answerQuality || 0) +
             (contestantScores.voice?.examples || 0);
    }
  };

  const isComplete = (contestantId: string) => {
    const contestantScores = scores[contestantId];
    if (!contestantScores) return false;

    if (round === 'round1') {
      // ตรวจสอบว่ามีการกรอกคะแนนครบทุกช่อง
      const hasPersonality = contestantScores.personality?.presentation !== undefined &&
                           contestantScores.personality?.outfitPresentation !== undefined &&
                           contestantScores.personality?.confidence !== undefined;
      const hasOutfit = contestantScores.outfit?.themeCoherence !== undefined &&
                       contestantScores.outfit?.beautyCreativity !== undefined &&
                       contestantScores.outfit?.designAccuracy !== undefined;
      return hasPersonality && hasOutfit;
    } else {
      // ตรวจสอบว่ามีการกรอกคะแนนครบทุกช่อง
      const hasVoice = contestantScores.voice?.tone !== undefined &&
                      contestantScores.voice?.answerQuality !== undefined &&
                      contestantScores.voice?.examples !== undefined;
      return hasVoice;
    }
  };

  const isAllComplete = () => {
    return state.currentShow?.contestants.every(contestant => isComplete(contestant.id)) || false;
  };

  const handleSubmit = () => {
    if (!state.currentShow) return;

    state.currentShow.contestants.forEach(contestant => {
      const contestantScores = scores[contestant.id];
      if (contestantScores) {
        if (round === 'round1') {
          const round1Score: Round1Score = {
            contestantId: contestant.id,
            contestantName: contestant.name,
            personality: {
              presentation: contestantScores.personality?.presentation || 0,
              outfitPresentation: contestantScores.personality?.outfitPresentation || 0,
              confidence: contestantScores.personality?.confidence || 0,
            },
            outfit: {
              themeCoherence: contestantScores.outfit?.themeCoherence || 0,
              beautyCreativity: contestantScores.outfit?.beautyCreativity || 0,
              designAccuracy: contestantScores.outfit?.designAccuracy || 0,
            },
            totalScore: calculateTotal(contestant.id),
          };
          dispatch({ type: 'UPDATE_TEMP_ROUND1_SCORE', payload: { contestantId: contestant.id, score: round1Score } });
        } else {
          const round2Score: Round2Score = {
            contestantId: contestant.id,
            contestantName: contestant.name,
            voice: {
              tone: contestantScores.voice?.tone || 0,
              answerQuality: contestantScores.voice?.answerQuality || 0,
              examples: contestantScores.voice?.examples || 0,
            },
            totalScore: calculateTotal(contestant.id),
          };
          dispatch({ type: 'UPDATE_TEMP_ROUND2_SCORE', payload: { contestantId: contestant.id, score: round2Score } });
        }
      }
    });

    dispatch({ type: 'SUBMIT_ALL_SCORES' });
    onComplete();
  };

  const renderRound1Scoring = (contestant: Contestant) => {
    const contestantScores = scores[contestant.id] || {};
    
    return (
      <div key={contestant.id} className="bg-white/10 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-bold text-white">
            {contestant.number}. {contestant.name}
          </h4>
          <div className={`px-3 py-1 rounded-full text-sm font-bold ${
            isComplete(contestant.id) 
              ? 'bg-green-500 text-white' 
              : 'bg-yellow-500 text-black'
          }`}>
            {calculateTotal(contestant.id)}/100
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ด้านบุคลิกภาพ */}
          <div>
            <h5 className="text-lg font-semibold text-pink-200 mb-3">ด้านบุคลิกภาพ</h5>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2">
                  ท่าทางลักษณะการนำเสนอ (0-20)
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={contestantScores.personality?.presentation || 0}
                  onChange={(e) => updatePersonalityScore(contestant.id, 'presentation', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.personality?.presentation || 0}</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm mb-2">
                  การนำเสนอชุด (0-20)
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={contestantScores.personality?.outfitPresentation || 0}
                  onChange={(e) => updatePersonalityScore(contestant.id, 'outfitPresentation', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.personality?.outfitPresentation || 0}</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm mb-2">
                  ความมั่นใจกล้าแสดงออก (0-10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={contestantScores.personality?.confidence || 0}
                  onChange={(e) => updatePersonalityScore(contestant.id, 'confidence', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.personality?.confidence || 0}</span>
                  <span>10</span>
                </div>
              </div>
            </div>
          </div>

          {/* การแต่งกาย */}
          <div>
            <h5 className="text-lg font-semibold text-pink-200 mb-3">การแต่งกาย</h5>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2">
                  ความสอดคล้องกับธีม (0-20)
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={contestantScores.outfit?.themeCoherence || 0}
                  onChange={(e) => updateOutfitScore(contestant.id, 'themeCoherence', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.outfit?.themeCoherence || 0}</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm mb-2">
                  สวยงาม/สร้างสรรค์/ประณีต (0-20)
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={contestantScores.outfit?.beautyCreativity || 0}
                  onChange={(e) => updateOutfitScore(contestant.id, 'beautyCreativity', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.outfit?.beautyCreativity || 0}</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm mb-2">
                  ชุดตรงตามแบบร่าง (0-10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={contestantScores.outfit?.designAccuracy || 0}
                  onChange={(e) => updateOutfitScore(contestant.id, 'designAccuracy', parseInt(e.target.value))}
                  className="w-full slider"
                />
                <div className="flex justify-between text-xs text-pink-200">
                  <span>0</span>
                  <span className="font-bold">{contestantScores.outfit?.designAccuracy || 0}</span>
                  <span>10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRound2Scoring = (contestant: Contestant) => {
    const contestantScores = scores[contestant.id] || {};
    
    return (
      <div key={contestant.id} className="bg-white/10 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-bold text-white">
            {contestant.number}. {contestant.name}
          </h4>
          <div className={`px-3 py-1 rounded-full text-sm font-bold ${
            isComplete(contestant.id) 
              ? 'bg-green-500 text-white' 
              : 'bg-yellow-500 text-black'
          }`}>
            {calculateTotal(contestant.id)}/60
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-3">
              น้ำเสียง จังหวะในการพูด (0-20)
            </label>
            <input
              type="range"
              min="0"
              max="20"
              value={contestantScores.voice?.tone || 0}
              onChange={(e) => updateVoiceScore(contestant.id, 'tone', parseInt(e.target.value))}
              className="w-full slider"
            />
            <div className="flex justify-between text-sm text-pink-200">
              <span>0 - ไม่ดี</span>
              <span className="font-bold">{contestantScores.voice?.tone || 0}</span>
              <span>20 - ดีเยี่ยม</span>
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-3">
              ตอบคำถามตรงประเด็น ความมั่นใจ (0-20)
            </label>
            <input
              type="range"
              min="0"
              max="20"
              value={contestantScores.voice?.answerQuality || 0}
              onChange={(e) => updateVoiceScore(contestant.id, 'answerQuality', parseInt(e.target.value))}
              className="w-full slider"
            />
            <div className="flex justify-between text-sm text-pink-200">
              <span>0 - ไม่ตรงประเด็น</span>
              <span className="font-bold">{contestantScores.voice?.answerQuality || 0}</span>
              <span>20 - ตรงประเด็นมาก</span>
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-3">
              การยกตัวอย่างประกอบ (0-20)
            </label>
            <input
              type="range"
              min="0"
              max="20"
              value={contestantScores.voice?.examples || 0}
              onChange={(e) => updateVoiceScore(contestant.id, 'examples', parseInt(e.target.value))}
              className="w-full slider"
            />
            <div className="flex justify-between text-sm text-pink-200">
              <span>0 - ไม่มีตัวอย่าง</span>
              <span className="font-bold">{contestantScores.voice?.examples || 0}</span>
              <span>20 - ตัวอย่างชัดเจน</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">
          🎯 Bulk Scoring - {round === 'round1' ? 'รอบที่ 1' : 'รอบที่ 2'}
        </h2>
        <p className="text-xl text-pink-200">
          กรอกคะแนนทุกคนพร้อมกัน
        </p>
      </div>

      <div className="space-y-6">
        {state.currentShow?.contestants.map(contestant => 
          round === 'round1' 
            ? renderRound1Scoring(contestant)
            : renderRound2Scoring(contestant)
        )}
      </div>

      <div className="mt-8 text-center">
        <div className="mb-4">
          <p className="text-white text-lg">
            ความคืบหน้า: {state.currentShow?.contestants.filter(c => isComplete(c.id)).length || 0} / {state.currentShow?.contestants.length || 0} คน
          </p>
        </div>
        
        <button
          onClick={handleSubmit}
          disabled={!isAllComplete()}
          className={`px-8 py-4 rounded-lg font-bold text-xl transition-all duration-200 transform ${
            isAllComplete()
              ? 'bg-green-500 hover:bg-green-600 hover:scale-105 text-white'
              : 'bg-gray-500 text-gray-300 cursor-not-allowed'
          }`}
        >
          {isAllComplete() ? '✅ บันทึกคะแนนทั้งหมด' : '⚠️ กรุณากรอกคะแนนให้ครบทุกคน'}
        </button>
      </div>
    </div>
  );
}

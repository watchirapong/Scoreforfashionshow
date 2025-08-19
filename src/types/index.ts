export interface Contestant {
  id: string;
  name: string;
  number: number;
}

export interface Round1Score {
  contestantId: string;
  contestantName: string;
  personality: {
    presentation: number; // ท่าทางลักษณะการนำเสนอ (20)
    outfitPresentation: number; // การนำเสนอชุด (20)
    confidence: number; // ความมั่นใจกล้าแสดงออก (10)
  };
  outfit: {
    themeCoherence: number; // ความสอดคล้องกับธีม (20)
    beautyCreativity: number; // สวยงาม/สร้างสรรค์/ประณีต (20)
    designAccuracy: number; // ชุดตรงตามแบบร่างที่ออกแบบ (10)
  };
  totalScore: number;
}

export interface Round2Score {
  contestantId: string;
  contestantName: string;
  voice: {
    tone: number; // น้ำเสียง จังหวะในการพูด (20)
    answerQuality: number; // ตอบคำถามตรงประเด็น ความมั่นใจ (20)
    examples: number; // มีการยกตัวอย่างประกอบอย่างชัดเจนและนำไปใช้ (20)
  };
  totalScore: number;
}

export interface ContestantFinalScore {
  contestantId: string;
  contestantName: string;
  round1Score: Round1Score;
  round2Score: Round2Score;
  totalScore: number;
}

export interface Host {
  id: string;
  name: string;
  pin: string;
}

export interface User {
  id: string;
  name: string;
  role: 'host' | 'participant';
  sessionId: string;
}

export interface Show {
  id: string;
  hostId: string;
  hostName: string;
  status: 'lobby' | 'round1' | 'round2' | 'finished';
  contestants: Contestant[];
  round1Scores: Round1Score[];
  round2Scores: Round2Score[];
  createdAt: Date;
  // เพิ่มข้อมูลสำหรับเก็บคะแนนชั่วคราว
  tempScores: {
    round1: { [contestantId: string]: Round1Score };
    round2: { [contestantId: string]: Round2Score };
  };
  // เพิ่มข้อมูลผู้ใช้ที่เข้าร่วม
  participants: User[];
}

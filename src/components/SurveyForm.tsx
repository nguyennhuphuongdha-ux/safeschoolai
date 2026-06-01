import React, { useState } from 'react';
import { Shield, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SurveyResponse, RiskLevel } from '../types';

interface SurveyFormProps {
  onBack: () => void;
  onSubmit: (response: Omit<SurveyResponse, 'id' | 'date'>) => void;
}

export const SURVEY_QUESTIONS = [
  'Em có cảm thấy lo lắng hoặc sợ hãi khi đến trường không?',
  'Em có từng bị bạn bè trêu chọc hoặc chế giễu không?',
  'Em có cảm thấy bị cô lập hoặc không được tham gia các hoạt động cùng bạn bè không?',
  'Em có từng bị đe dọa hoặc làm tổn thương bởi bạn khác không?',
  'Em có từng bị xúc phạm hoặc nói xấu trên mạng xã hội không?',
  'Em có cảm thấy không có ai để chia sẻ khi gặp khó khăn ở trường không?',
  'Em có cảm thấy không an toàn trong lớp học hoặc trường học không?',
  'Em có muốn được giáo viên hoặc nhà trường hỗ trợ không?'
];

export const ANSWER_OPTIONS = [
  { label: 'Không bao giờ', score: 0, color: 'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border-gray-200 select-none' },
  { label: 'Hiếm khi', score: 1, color: 'hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border-gray-200 select-none' },
  { label: 'Thỉnh thoảng', score: 2, color: 'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 border-gray-200 select-none' },
  { label: 'Thường xuyên', score: 3, color: 'hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border-gray-200 select-none' }
];

export default function SurveyForm({ onBack, onSubmit }: SurveyFormProps) {
  const [studentId, setStudentId] = useState('');
  const [studentClass, setStudentClass] = useState('8A');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [formError, setFormError] = useState('');

  // Dropdown list of THCS classes to choose from
  const classes = ['6A', '6B', '7A', '7B', '8A', '8B', '8C', '9A', '9B'];

  const handleSelectAnswer = (qIndex: number, score: number) => {
    setAnswers(prev => ({
      ...prev,
      [qIndex]: score
    }));
    // Clear error for this question if it was selected
    if (Object.keys(answers).length + 1 === SURVEY_QUESTIONS.length) {
      setFormError('');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedId = studentId.trim();
    if (!trimmedId) {
      setFormError('Vui lòng nhập Mã học sinh để tiếp tục khảo sát.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Check if all 8 questions are answered
    const unansweredIndices: number[] = [];
    SURVEY_QUESTIONS.forEach((_, idx) => {
      if (answers[idx] === undefined) {
        unansweredIndices.push(idx + 1);
      }
    });

    if (unansweredIndices.length > 0) {
      setFormError(`Em chưa hoàn thành hết khảo sát. Vui lòng trả lời câu hỏi số: ${unansweredIndices.join(', ')}.`);
      // Scroll to first unanswered question or top
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }

    // Calculate risks
    const answerValues = SURVEY_QUESTIONS.map((_, idx) => answers[idx]);
    const totalScore = answerValues.reduce((sum, val) => sum + val, 0);
    
    // Scale: Điểm nguy cơ = (Tổng điểm thực tế × 20) ÷ 24 (làm tròn)
    const riskScore = Math.round((totalScore * 20) / 24);

    let riskLevel: RiskLevel = 'SAFE';
    if (riskScore >= 7 && riskScore <= 13) {
      riskLevel = 'CONCERN';
    } else if (riskScore >= 14) {
      riskLevel = 'HIGH_RISK';
    }

    onSubmit({
      studentId: trimmedId.toUpperCase(),
      studentClass,
      answers: answerValues,
      totalScore,
      riskScore,
      riskLevel
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-8" id="survey-form-container">
      {/* Header card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-2 group self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Quay lại Trang chủ
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
          <Shield className="w-4 h-4 text-blue-500" />
          <span>Thông tin cá nhân được bảo mật tuyệt đối</span>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-8">
        {/* Step 1: Student Details */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-xl font-bold text-gray-900 block">Bước 1: Thông tin học sinh</h2>
            <p className="text-sm text-gray-400 mt-1">Vui lòng cung cấp mã học sinh và lớp để giáo viên chủ nhiệm có thể nhận diện và hỗ trợ nhé.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="studentId" className="block text-sm font-semibold text-gray-700">
                Mã học sinh <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="studentId"
                placeholder="Ví dụ: HS-1234"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-900 bg-white shadow-sm font-medium transition-all"
              />
              <span className="text-[11px] text-gray-400 block">Ví dụ: HS-8419 hoặc số định danh học sinh của em.</span>
            </div>

            <div className="space-y-2">
              <label htmlFor="studentClass" className="block text-sm font-semibold text-gray-700">
                Lớp học <span className="text-rose-500">*</span>
              </label>
              <select
                id="studentClass"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-900 bg-white shadow-sm font-medium transition-all cursor-pointer"
              >
                {classes.map(cls => (
                  <option key={cls} value={cls}>Lớp {cls}</option>
                ))}
              </select>
              <span className="text-[11px] text-gray-400 block">Chọn chính xác lớp học hiện tại của em.</span>
            </div>
          </div>
        </div>

        {/* Step 2: 8 Survey questions */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Bước 2: Câu hỏi khảo sát</h2>
              <p className="text-xs text-gray-400 mt-0.5">Vui lòng chọn 1 câu trả lời phù hợp nhất theo cảm xúc thật của em dạo gần đây.</p>
            </div>
            <span className="text-sm font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              {Object.keys(answers).length}/8 đã trả lời
            </span>
          </div>

          {/* Form alert if error occurs */}
          {formError && (
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex gap-3 text-rose-700 text-sm animate-shake">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500 mt-0.5" />
              <div>
                <strong className="font-bold block">Hãy hoàn thành chính xác:</strong>
                <p className="mt-0.5 leading-relaxed">{formError}</p>
              </div>
            </div>
          )}

          {/* Question list */}
          <div className="space-y-6">
            {SURVEY_QUESTIONS.map((question, qIdx) => {
              const currentScore = answers[qIdx];
              return (
                <div
                  key={qIdx}
                  className={`bg-white rounded-3xl border p-6 md:p-8 shadow-sm transition-all relative overflow-hidden ${
                    currentScore !== undefined ? 'border-blue-100 shadow-blue-50/50' : 'border-gray-100'
                  }`}
                  id={`survey-question-${qIdx}`}
                >
                  {/* Selected subtle ribbon */}
                  {currentScore !== undefined && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-sky-400" />
                  )}

                  <div className="flex gap-4 items-start">
                    {/* Circle counter */}
                    <span className={`w-8 h-8 rounded-full font-bold text-sm flex items-center justify-center flex-shrink-0 ${
                      currentScore !== undefined 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {qIdx + 1}
                    </span>
                    <div className="space-y-5 flex-1">
                      <p className="text-base sm:text-lg font-bold text-gray-900 leading-normal pt-0.5">
                        {question}
                      </p>

                      {/* Answers option grid for mobile friendly 44px touch targets */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        {ANSWER_OPTIONS.map((opt) => {
                          const isSelected = currentScore === opt.score;
                          return (
                            <button
                              key={opt.score}
                              type="button"
                              onClick={() => handleSelectAnswer(qIdx, opt.score)}
                              className={`px-4 py-3.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center sm:justify-start gap-2.5 text-center sm:text-left ${
                                isSelected
                                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20 scale-[1.02]'
                                  : 'bg-gray-50 text-gray-600 ' + opt.color
                              }`}
                              style={{ minHeight: '48px' }} // Ensures target > 44px
                              id={`q-${qIdx}-opt-${opt.score}`}
                            >
                              {isSelected ? (
                                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-white" />
                              ) : (
                                <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />
                              )}
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 text-sm">Gửi báo cáo khảo sát đến hệ thống</h4>
            <p className="text-xs text-gray-400 mt-0.5">Hệ thống AI sẽ ngay lập tức tổng kết điểm số nguy cơ học đường của em.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto h-12">
            <button
              type="button"
              onClick={onBack}
              className="px-5 h-full border border-gray-200 text-gray-600 hover:text-gray-800 font-semibold rounded-2xl flex items-center justify-center gap-1.5 text-sm transition-all active:scale-95 flex-1 md:flex-none"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-8 h-full bg-orange-400 hover:bg-orange-500 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 text-sm transition-all flex-1 md:flex-none group"
              id="submit-survey-btn"
            >
              Gửi khảo sát ngay
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

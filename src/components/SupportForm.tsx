import React, { useState } from 'react';
import { Mail, Phone, ChevronRight, Send, ArrowLeft, Heart, ShieldAlert, CheckCircle2, User } from 'lucide-react';
import { SupportRequest } from '../types';

interface SupportFormProps {
  onBack: () => void;
  onSubmitSupportRequest: (request: Omit<SupportRequest, 'id' | 'date' | 'status'>) => void;
}

export const COUNSELORS = [
  {
    name: 'Cô Nguyễn Minh Phương',
    role: 'Trưởng ban Tư vấn Tâm lý học đường',
    email: 'minhphuong.couns@school.edu.vn',
    phone: '0912.345.678',
    avatar: '👩‍🏫',
    fields: 'Khủng hoảng học đường, bạo lực mạng, bất đồng bạn bè'
  },
  {
    name: 'Thầy Trần Hoàng Bách',
    role: 'Giáo viên tham vấn tâm lý & Hoạt động Đoàn hội',
    email: 'hoangbach.couns@school.edu.vn',
    phone: '0987.654.321',
    avatar: '👨‍🏫',
    fields: 'Áp lực học tập, định hướng cá nhân, bạo lực thể chất'
  }
];

export const GENERAL_HELP = {
  nationalHotline: '111',
  nationalName: 'Tổng đài Quốc gia Bảo vệ Trẻ em (Miễn phí 24/7)',
  schoolHotline: '0243.999.888',
  schoolRoom: 'Phòng 102 - Tầng 1 (Khu Hiệu bộ)'
};

export default function SupportForm({ onBack, onSubmitSupportRequest }: SupportFormProps) {
  const [studentId, setStudentId] = useState('');
  const [studentClass, setStudentClass] = useState('8A');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const classes = ['6A', '6B', '7A', '7B', '8A', '8B', '8C', '9A', '9B'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!studentId.trim()) {
      setFormError('Vui lòng nhập Mã học sinh của em.');
      return;
    }
    if (!message.trim()) {
      setFormError('Vui lòng viết đôi dòng mô tả tình huống em cần được hỗ trợ để thầy cô kịp thời nắm bắt.');
      return;
    }

    onSubmitSupportRequest({
      studentId: studentId.toUpperCase().trim(),
      studentClass,
      message: message.trim(),
      contactMethod: contactMethod.trim() || 'Thầy cô phản hồi qua điện thoại/Zalo hoặc gọi em lên phòng tư vấn kín'
    });

    setIsSuccess(true);
    setMessage('');
    setContactMethod('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormError('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-8" id="support-container">
      {/* Back Header nav */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-2 group self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Quay lại Trang chủ
        </button>
        <span className="text-xs text-orange-600 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-orange-500 fill-orange-500" />
          Hòm thư bảo mật tâm sự cùng Thầy Cô
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Quick Help Directory (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-950 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              Thầy cô phụ trách tư vấn
            </h3>

            <div className="space-y-4">
              {COUNSELORS.map((c, idx) => (
                <div key={idx} className="p-4 bg-gray-50 hover:bg-blue-50/20 border border-gray-100 rounded-2xl transition-all space-y-3">
                  <div className="flex gap-3">
                    <span className="text-3xl p-2 bg-white rounded-xl shadow-xs leading-none select-none">{c.avatar}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{c.name}</h4>
                      <p className="text-gray-500 text-[11px] leading-relaxed mt-0.5">{c.role}</p>
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-400 border-t border-gray-100 pt-2.5">
                    <span className="font-semibold text-gray-600 block">Lĩnh vực hỗ trợ:</span>
                    {c.fields}
                  </div>

                  <div className="text-[11px] font-mono text-gray-500 space-y-1 block pt-1.5">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span>{c.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span>{c.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* National Hotlines block */}
          <div className="bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-rose-800 tracking-wider uppercase flex items-center gap-1.5">
              <ShieldAlert className="w-4.5 h-4.5 text-rose-600 animate-pulse" />
              Liên hệ khẩn cấp 24/7
            </h3>

            <div className="bg-white p-4 rounded-2xl border border-rose-100/50 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-400 font-bold block">{GENERAL_HELP.nationalName}</span>
                <strong className="text-xl font-black text-rose-600 font-mono mt-0.5 block">Đường dây nóng {GENERAL_HELP.nationalHotline}</strong>
              </div>
              <a 
                href={`tel:${GENERAL_HELP.nationalHotline}`}
                className="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center hover:bg-rose-600 hover:scale-105 active:scale-95 shadow-lg shadow-rose-200 transition-all font-bold"
              >
                <Phone className="w-5 h-5 fill-white" />
              </a>
            </div>

            <div className="space-y-1.5 text-xs text-gray-600">
              <p>📍 <strong>Phòng Tham vấn trường:</strong> {GENERAL_HELP.schoolRoom}</p>
              <p>📞 <strong>SĐT văn phòng:</strong> {GENERAL_HELP.schoolHotline}</p>
              <p className="text-[10px] text-gray-400 italic">Mọi cuộc gọi hỗ trợ khẩn cấp đều được nhà trường và ban tư vấn miễn cước và cam kết giữ bí mật danh tính các học sinh cung cấp dữ liệu.</p>
            </div>
          </div>
        </div>

        {/* Right column: Form submission area (7 cols) */}
        <div className="lg:col-span-7">
          {isSuccess ? (
            <div className="bg-white border border-emerald-100 rounded-3xl p-8 md:p-10 shadow-sm text-center space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10 fill-emerald-50 text-emerald-500" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-gray-950">GỬI YÊU CẦU THÀNH CÔNG</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
                  Cảm ơn em đã dũng cảm chia sẻ với thầy cô. Yêu cầu hỗ trợ khẩn cấp của em đã được chuyển tiếp đến Ban tư vấn tâm lý trường THCS Safe School AI.
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs text-gray-500 text-left space-y-1 leading-normal max-w-lg mx-auto">
                <p>📌 <strong>Quy trình bảo mật tiếp theo:</strong></p>
                <p>1. Thầy cô tư vấn sẽ tiến hành bảo mật dữ liệu và chuẩn bị liên lạc kín.</p>
                <p>2. Giáo viên chủ nhiệm sẽ được liên lạc để cùng hợp tác bảo vệ vòng ngoài nếu cần thiết.</p>
                <p>3. Thầy cô sẽ bảo vệ lối đi, đảm bảo không gian lớp học an toàn cho em sớm nhất.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 font-bold text-sm transition-all flex-1"
                >
                  Gửi yêu cầu khác
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all flex-1"
                >
                  Quay về Trang chủ
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-xl font-bold text-gray-900 block flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-500" />
                  Tôi cần được hỗ trợ
                </h2>
                <p className="text-xs text-gray-400 mt-1">Gửi trực tiếp thông điệp trợ giúp đến hòm thư hỗ trợ của Thầy Cô. Thầy Cô sẽ tìm cách bảo vệ và lắng nghe em sớm nhất.</p>
              </div>

              {formError && (
                <div className="bg-rose-50 border border-rose-100 text-rose-700 p-4 rounded-xl text-xs font-semibold leading-relaxed flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0 animate-ping" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="supportId" className="block text-sm font-semibold text-gray-700">Mã học sinh của em</label>
                    <input
                      type="text"
                      id="supportId"
                      placeholder="Ví dụ: HS-8419"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 text-gray-900 bg-white shadow-sm font-medium transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="supportClass" className="block text-sm font-semibold text-gray-700">Lớp học hiện tại</label>
                    <select
                      id="supportClass"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 text-gray-900 bg-white shadow-sm font-medium transition-all cursor-pointer"
                    >
                      {classes.map(c => (
                        <option key={c} value={c}>Lớp {c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="supportMsg" className="block text-sm font-semibold text-gray-700">Nội dung em cần chia sẻ cùng Thầy Cô</label>
                  <textarea
                    id="supportMsg"
                    rows={4}
                    placeholder="Hãy viết về chuyện đang xảy ra khiến em lo sợ, bất an hoặc người bạn nào/sự việc nào đang quấy rầy em... Thầy Cô cam đoan tuyệt mật thông tin này để gỡ rối an tâm giúp em."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 text-gray-900 bg-white shadow-sm font-medium transition-all text-sm leading-relaxed"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contactMethod" className="block text-sm font-semibold text-gray-700">Cách thức Thầy Cô liên hệ lại với em tốt nhất (Nếu muốn)</label>
                  <input
                    type="text"
                    id="contactMethod"
                    placeholder="Ví dụ: Qua Zalo SĐT mẹ: 09xx / Gặp em trực tiếp tại thư viện / Nhắn tin email..."
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 text-gray-900 bg-white shadow-sm font-medium transition-all text-xs"
                  />
                  <span className="text-[10px] text-gray-400 block italic">Nếu để trống, thầy cô dự định liên lạc trực tiếp nhẹ nhàng tại trường ngoài giờ học không ồn ào.</span>
                </div>

                <div className="pt-2 border-t border-gray-100 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-orange-400 hover:bg-orange-500 active:scale-95 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 text-sm transition-all flex items-center justify-center gap-2 group"
                    id="btn-submit-support"
                  >
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    Bấm gửi khẩn cấp cho Thầy Cô
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

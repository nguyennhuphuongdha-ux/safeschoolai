import { Shield, Sparkles, Smile, ShieldAlert, Heart, ArrowRight, ArrowLeft, PhoneCall } from 'lucide-react';
import { SurveyResponse } from '../types';

interface SurveyResultProps {
  response: SurveyResponse;
  onGoHome: () => void;
  onGoSupport: () => void;
}

export default function SurveyResult({ response, onGoHome, onGoSupport }: SurveyResultProps) {
  const { studentId, studentClass, totalScore, riskScore, riskLevel } = response;

  // Configuration based on risk levels
  const getConfig = () => {
    switch (riskLevel) {
      case 'SAFE':
        return {
          title: 'AN TOÀN',
          emoji: '🟢',
          textColor: 'text-emerald-600',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-200',
          gradient: 'from-emerald-500 to-teal-500',
          shadow: 'shadow-emerald-200/50',
          desc: 'Em đang có một tinh thần tốt và sống trong một môi trường học tập an toàn, thân thiện!',
          recommendation: [
            'Tiếp tục duy trì tinh thần vui vẻ, cởi mở khi học tập và tương tác bè bạn.',
            'Chủ động phát huy hành động chia sẻ, giúp đỡ những thành viên khác chưa hòa đồng tốt trong tập thể.',
            'Nếu có bất kỳ thay đổi nào khiến em thấy lo lắng, đừng ngại quay lại thực hiện khảo sát hoặc tâm sự sớm cùng thầy cô.'
          ],
          icon: Smile
        };
      case 'CONCERN':
        return {
          title: 'CẦN QUAN TÂM',
          emoji: '🟡',
          textColor: 'text-amber-600',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-200',
          gradient: 'from-amber-400 to-orange-500',
          shadow: 'shadow-amber-200/50',
          desc: 'Em đang xuất hiện một số dấu hiệu cần phải lưu tâm hoặc cảm giác lo âu nhẹ mệt mỏi ở trường.',
          recommendation: [
            'Hãy chủ động tìm và trò chuyện cùng Thầy/Cô chủ nhiệm hoặc liên hệ thầy cô tổ tư vấn học đường của trường.',
            'Tâm sự chia sẻ trực tiếp với bố mẹ, bạn bè thân thiết để cùng gỡ rối tình huống khiến em khó chịu.',
            'Tránh cách ly bản thân, hãy tham gia hoạt động đoàn đội lành mạnh giúp nâng cao tinh thần năng động.'
          ],
          icon: Sparkles
        };
      case 'HIGH_RISK':
        return {
          title: 'NGUY CƠ CAO',
          emoji: '🔴',
          textColor: 'text-rose-600',
          bgColor: 'bg-rose-50',
          borderColor: 'border-rose-200',
          gradient: 'from-rose-500 to-red-600',
          shadow: 'shadow-rose-300/50',
          desc: 'Chú ý: Em đang gặp những khó khăn hay áp lực lớn đe dọa sự an tâm. Cần có sự can thiệp từ Thầy Cô chủ nhiệm và nhà trường để bảo vệ em một cách an toàn nhất.',
          recommendation: [
            'Em đang có một số dấu hiệu cần được quan tâm. Hãy trao đổi với giáo viên chủ nhiệm hoặc người em tin tưởng dũng cảm lên tiếng.',
            'Mọi người luôn bên cạnh sẵn sàng lắng nghe và bảo vệ em tốt nhất dẹp bỏ sợ hãi bạo lực.',
            'Bấm ngay nút "Tôi Cần Hỗ Trợ Khẩn Cấp" để gửi thông điệp yêu cầu giúp đỡ kín đáo đến Thầy Cô tâm lý trong 5 giây!'
          ],
          icon: ShieldAlert
        };
    }
  };

  const config = getConfig();
  const IconComponent = config.icon;

  // Percentage for the gauge meter (0 to 20 pts -> 0 to 100%)
  const gaugePercentage = (riskScore / 20) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-8" id="survey-result-container">
      {/* Result Indicator Header Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 overflow-hidden">
        <div className={`p-8 bg-gradient-to-r ${config.gradient} text-white text-center space-y-4`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            Khảo sát cho {studentId} &bull; Lớp {studentClass}
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold">KẾT QUẢ PHÂN TÍCH AI</h2>
          <p className="text-white/80 text-sm max-w-lg mx-auto">
            Hệ thống tính điểm tự động theo thang nguy cơ bạo lực học đường (Chuẩn an toàn giáo dục trung học).
          </p>
        </div>

        <div className="p-8 md:p-10 space-y-8">
          {/* Main Visual Core: Speedometer Meter */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="relative w-48 h-24 overflow-hidden flex items-end justify-center">
              {/* Arc background */}
              <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[14px] border-gray-100" />
              {/* Colored Indicator Overlay */}
              <div 
                className={`absolute top-0 left-0 w-48 h-48 rounded-full border-[14px] border-transparent transition-transform duration-1000 ease-out`}
                style={{
                  transform: `rotate(${45 + (1.8 * gaugePercentage)}deg)`,
                  borderBottomColor: riskLevel === 'SAFE' ? '#10b981' : riskLevel === 'CONCERN' ? '#f59e0b' : '#f43f5e',
                  borderRightColor: riskLevel === 'SAFE' ? '#10b981' : riskLevel === 'CONCERN' ? '#f59e0b' : '#f43f5e'
                }}
              />
              
              {/* Overlay Center details */}
              <div className="relative z-10 flex flex-col items-center pb-1">
                <span className="text-sm font-semibold text-gray-400">ĐIỂM NGUY CƠ</span>
                <span className="text-4xl font-black text-gray-900 tracking-tight">{riskScore} <span className="text-base text-gray-400 font-medium">/ 20</span></span>
              </div>
            </div>

            {/* Scale values bar for reference */}
            <div className="w-full max-w-md flex justify-between text-[11px] font-bold text-gray-400 px-2 pt-1 border-t border-gray-100">
              <span className="text-emerald-500">Mức An Toàn (0-6)</span>
              <span className="text-amber-500">Cần Quan Tâm (7-13)</span>
              <span className="text-rose-500">Mức Nguy Cơ Cao (14-20)</span>
            </div>

            {/* Risk Level Badge */}
            <div className={`mt-4 px-6 py-3 rounded-2xl border ${config.bgColor} ${config.borderColor} ${config.textColor} flex items-center gap-3 shadow-sm`}>
              <IconComponent className="w-6 h-6 animate-pulse" />
              <div className="text-left">
                <span className="text-xs uppercase font-extrabold tracking-wider block opacity-70">Phân loại học đường</span>
                <strong className="text-lg font-black tracking-wide">{config.emoji} {config.title}</strong>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* AI Guidance details */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                Đánh giá tình trạng học sinh
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {config.desc}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 space-y-4">
              <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                Khuyến nghị và Hướng giải quyết an toàn dành cho em:
              </h4>

              <ul className="space-y-3">
                {config.recommendation.map((rec, rIdx) => (
                  <li key={rIdx} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                    <span className="w-5 h-5 bg-white text-blue-600 font-bold rounded-md flex items-center justify-center flex-shrink-0 border border-gray-200 text-xs mt-0.5 shadow-sm">
                      {rIdx + 1}
                    </span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Dynamic Alert Banner simulating Screen 4 (Cảnh báo tự động) */}
        {riskLevel === 'HIGH_RISK' && (
          <div className="bg-rose-500 p-6 md:p-8 text-white border-t border-rose-600 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 text-white/5 pointer-events-none transform translate-y-6">
              <ShieldAlert size={140} />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 px-2.5 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider w-fit">
                Hệ Thống Tự Động Kích Hoạt Cảnh Báo
              </div>
              <h4 className="text-lg font-bold">⚠️ QUY TRÌNH BẢO VỆ CHỦ ĐỘNG KHẨN CẤP ĐÃ ĐƯỢC KÍCH HOẠT</h4>
              <p className="text-rose-100 text-sm leading-relaxed">
                Vì kết quả đạt mức <strong>NGUY CƠ CAO ({riskScore}/20 điểm)</strong>, Safe School AI đã ngay lập tức:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-rose-100 font-semibold list-disc list-inside">
                <li>Đánh dấu cờ đỏ (🔴 NGUY CƠ CAO) trong hệ thống</li>
                <li>Thêm mã học sinh {studentId} vào Danh sách Giáo viên theo dõi</li>
                <li>Gửi thông báo Email khẩn cấp tới Giáo viên chủ nhiệm</li>
                <li>Gửi thông báo tới Tổ tư vấn bảo vệ học đường</li>
              </ul>
              <div className="bg-black/10 border border-white/25 rounded-xl p-4.5 text-xs text-rose-100 block italic leading-normal">
                &ldquo;Có học sinh cần được quan tâm và hỗ trợ thêm. Vui lòng xem báo cáo chi tiết.&rdquo; - Nội dung cảnh báo vừa được chuyển tiếp thành công đến hòm thư giáo viên lớp {studentClass}.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action choices cards */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onGoHome}
          className="px-6 py-3.5 border border-gray-200 hover:bg-gray-50 active:scale-95 text-gray-700 font-bold rounded-2xl flex items-center justify-center gap-2 text-sm transition-all w-full sm:w-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Về lại Trang chủ
        </button>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {riskLevel !== 'SAFE' && (
            <button
              onClick={onGoSupport}
              className="px-6 py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-2xl shadow-lg shadow-rose-100 transition-all flex items-center justify-center gap-2 text-sm w-full sm:w-auto hover:scale-[1.02] active:scale-95 animate-pulse"
            >
              <PhoneCall className="w-4 h-4 fill-white" />
              Tôi cần hỗ trợ ngay!
            </button>
          )}
          <button
            onClick={onGoSupport}
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2 text-sm w-full sm:w-auto group"
          >
            Liên hệ ban hỗ trợ
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

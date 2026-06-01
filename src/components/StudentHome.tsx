import { Shield, FileText, Heart, HelpCircle, Phone, Landmark, ChevronRight, BookOpen } from 'lucide-react';

interface StudentHomeProps {
  onStartSurvey: () => void;
  onViewSupport: () => void;
  onContactCounselor: () => void;
  onViewResources: () => void;
  totalSurveysCount: number;
}

export default function StudentHome({
  onStartSurvey,
  onViewSupport,
  onContactCounselor,
  onViewResources,
  totalSurveysCount
}: StudentHomeProps) {
  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4" id="student-home">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 text-white rounded-3xl p-8 md:p-12 shadow-xl shadow-blue-100 border border-blue-400">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
          <Shield size={380} />
        </div>
        
        <div className="relative z-10 space-y-6 md:max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase border border-white/20">
            <Shield className="w-3.5 h-3.5 text-orange-200 fill-orange-200" />
            Không gian trường học an toàn
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            SAFE SCHOOL AI
          </h1>
          
          <p className="text-lg text-blue-50 font-medium leading-relaxed">
            &ldquo;Phát hiện sớm – Hỗ trợ kịp thời – Trường học an toàn&rdquo;
          </p>
          
          <p className="text-sm md:text-base text-blue-100 leading-relaxed">
            Ứng dụng hỗ trợ học sinh THCS tự đánh giá cảm giác an toàn tại trường học, giúp giáo viên nhận biết khó khăn sớm và kết nối hỗ trợ tâm lý bảo vệ các em ngay khi cần.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button
              id="btn-start-survey-hero"
              onClick={onStartSurvey}
              className="px-6 py-3.5 bg-orange-400 hover:bg-orange-500 active:scale-95 text-white font-semibold rounded-2xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 text-base group"
            >
              <FileText className="w-5 h-5 transition-transform group-hover:scale-110" />
              Khảo sát nhanh (1 phút)
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              id="btn-view-resources-hero"
              onClick={onViewResources}
              className="px-6 py-3.5 bg-white text-blue-600 hover:bg-blue-50 active:scale-95 font-semibold rounded-2xl transition-all flex items-center justify-center gap-2 text-base shadow-lg"
            >
              <BookOpen className="w-5 h-5 text-blue-600" />
              Tài nguyên &amp; Cẩm nang hỗ trợ
            </button>
          </div>
        </div>
      </div>

      {/* Info Stats/Bento Grid for Students (4 columns on large screens) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Interactive Feature 1 */}
        <div 
          onClick={onStartSurvey}
          className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          id="portal-survey-card"
        >
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              Tham gia khảo sát
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Trả lời 8 câu hỏi trắc nghiệm cực nhanh để AI ước tính mức độ an toàn của em tại lớp học và trường học.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
            Bắt đầu ngay <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Interactive Feature 2 (NEW Resources Card!) */}
        <div 
          onClick={onViewResources}
          className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-indigo-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          id="portal-resources-card"
        >
          <div>
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              Chuyên đề hỗ trợ
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Cẩm nang xử trí bạo lực học đường, giảm stress thi cử, video bài giảng, hình ảnh trực quan bổ ích.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform">
            Xem tài liệu học tập <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Interactive Feature 3 */}
        <div 
          onClick={onViewSupport}
          className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          id="portal-support-card"
        >
          <div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
              Địa chỉ giúp đỡ em
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Thông tin liên hệ các thầy cô tâm lý học đường, số hotline quốc gia và hòm thư bảo mật để bảo vệ học sinh.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform">
            Xem danh bạ <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Interactive Feature 4 */}
        <div 
          onClick={onContactCounselor}
          className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-orange-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          id="portal-counselor-card"
        >
          <div>
            <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-all">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
              Cần trợ giúp khẩn
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Bấm nút &ldquo;Tôi cần được hỗ trợ&rdquo; để gửi yêu cầu kín đáo, riêng tư đến trực tiếp thầy cô phụ trách bảo vệ học sinh.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-orange-500 font-semibold group-hover:translate-x-1 transition-transform">
            Gửi yêu cầu ngay <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Trust Sign & Quick Tip */}
      <div className="bg-orange-50/50 hover:bg-orange-50 border border-orange-100/80 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex gap-4 items-start sm:items-center">
          <div className="p-3 bg-white text-orange-500 rounded-xl shadow-sm flex-shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm sm:text-base">Chúng mình luôn ở đây để lắng nghe em!</h4>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
              Mọi câu trả lời khảo sát và thông tin chia sẻ đều được bảo mật tuyệt đối, chỉ hiển thị tới giáo viên và nhà trường để bảo vệ em tốt nhất.
            </p>
          </div>
        </div>
        <div className="text-xs bg-white text-gray-600 px-3 py-1.5 rounded-lg border border-gray-100 font-medium self-stretch sm:self-auto text-center">
          Đang có <strong className="text-blue-600">{totalSurveysCount}</strong> học sinh tham gia
        </div>
      </div>
      
      {/* Dynamic educational guidelines on prevention */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 space-y-6 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Landmark className="w-5.5 h-5.5 text-blue-600" />
          Làm thế nào để chung tay xây dựng trường học an toàn?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="flex gap-3 leading-relaxed">
            <span className="w-6 h-6 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
              1
            </span>
            <span className="text-gray-600">
              <strong className="text-gray-800 font-semibold block">Tôn trọng sự khác biệt</strong>
              Tuyệt đối không chế giễu ngoại hình, tính cách hay hoàn cảnh gia đình của bất cứ bạn nào.
            </span>
          </div>
          <div className="flex gap-3 leading-relaxed">
            <span className="w-6 h-6 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
              2
            </span>
            <span className="text-gray-600">
              <strong className="text-gray-800 font-semibold block">Mạnh dạn lên tiếng</strong>
              Khi thấy bạn bè bị bắt nạt trên lớp, khu hành lang hay mạng xã hội, hãy can ngăn hoặc báo ngay cho Thầy Cô.
            </span>
          </div>
          <div className="flex gap-3 leading-relaxed">
            <span className="w-6 h-6 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
              3
            </span>
            <span className="text-gray-600">
              <strong className="text-gray-800 font-semibold block">Kết nối tích cực</strong>
              Chủ động kéo các bạn có vẻ cô đơn, ít nói vào các trò chơi tập thể hoặc hoạt động của nhóm.
            </span>
          </div>
          <div className="flex gap-3 leading-relaxed">
            <span className="w-6 h-6 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
              4
            </span>
            <span className="text-gray-600">
              <strong className="text-gray-800 font-semibold block">Sử dụng Internet văn minh</strong>
              Không bình luận tiêu cực, không xúc phạm hay lan truyền tin giả về bạn bè trên các diễn đàn trực tuyến.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

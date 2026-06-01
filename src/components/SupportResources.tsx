import React, { useState } from 'react';
import { 
  BookOpen, Video, Image, Phone, Landmark, ChevronRight, 
  Search, ArrowLeft, Heart, Shield, Check, ExternalLink, 
  Play, Pause, Award, HelpCircle, Star, Sparkles, AlertTriangle,
  Brain, FileText, UserCheck, Eye, Clock, Bookmark, Share2
} from 'lucide-react';

interface ResourceItem {
  id: string;
  title: string;
  category: 'mental-health' | 'violence-prevention' | 'self-defense' | 'organizations';
  type: 'article' | 'video' | 'infographic' | 'link';
  summary: string;
  source: string;
  readTimeOrDuration: string;
  views: number;
  highlightColor: string;
  content?: string[]; // for articles paragraphs
  steps?: string[]; // for checklists
}

interface SupportResourcesProps {
  onBack: () => void;
  onGoToSupportForm: () => void;
}

export default function SupportResources({ onBack, onGoToSupportForm }: SupportResourcesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeType, setActiveType] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<ResourceItem | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(35);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['res-1', 'res-5']);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<Record<string, 'helpful' | 'unhelpful'>>({});

  // High-fidelity rich educational material compiled specifically for Junior High (THCS) students
  const resourcesData: ResourceItem[] = [
    {
      id: 'res-1',
      title: 'Vượt qua áp lực học tập và thi cử: Bí thuật giữ bình tĩnh',
      category: 'mental-health',
      type: 'article',
      summary: 'Làm thế học sinh lớp 8, lớp 9 giữ đầu óc thư thái trước núi bài tập? Học cách lập thời gian hoạt động thông minh và xoa dịu stress trong 3 phút.',
      source: 'Safe School AI & Viện Sức khỏe Tâm thần',
      readTimeOrDuration: '5 phút đọc',
      views: 742,
      highlightColor: 'from-blue-500 to-sky-500',
      content: [
        'Áp lực học tập (Academic stress) là trạng thái căng thẳng tâm lý xảy ra khi các em cảm thấy gánh nặng từ bài tập, điểm số và kỳ vọng của ba mẹ quá lớn so với khả năng tự cân bằng hiện tại. Đối với học sinh THCS, giai đoạn dậy thì kèm theo việc chuyển cấp khiến áp lực này dễ dẫn đến mệt mỏi, mất ngủ, hay cáu gắt.',
        'Thứ nhất, hãy sử dụng quy tắc 50-10: Cứ mỗi 50 phút học tập tập trung, em hãy đứng dậy vận động nhẹ hoặc uống một cốc nước ấm trong 10 phút. Tuyệt đối không chạm vào điện thoại trong 10 phút nghỉ ngơi này vì lướt mạng xã hội làm não bộ tiếp tục mệt mỏi hơn.',
        'Thứ hai, chia nhỏ mục tiêu của ngày học: Thay vì tự ép mình phải làm ngay 5 đề Toán khó, hãy ghi ra giấy nháp: "Từ 19h đến 19h30: giải quyết câu 1 và câu 2". Việc tích dấu hoàn thành từng việc nhỏ sẽ kích thích hormone dopamine giúp em hứng thú và bớt nản chí.',
        'Thứ ba, thực hành kỹ thuật "Thở hộp 4-4-4" khi cảm thấy tim đập nhanh hay hoảng sợ trước giờ phát đề: Hít vào bằng mũi trong 4 giây - Nín thở giữ hơi trong 4 giây - Thở ra nhẹ nhàng qua miệng trong 4 giây. Thực hiện liên tục 5 chu kỳ sẽ giúp nhịp tim ổn định trở lại.'
      ],
      steps: [
        'Thực hành quy tắc học 50 phút - nghỉ ngơi thư giãn hoàn toàn 10 phút.',
        'Viết ra giấy nháp 3 việc học quan trọng nhất hôm nay, giải quyết từng việc nhỏ một.',
        'Sử dụng kỹ thuật thở sâu 4-4-4 khi tim đập nhanh trước kiểm tra.',
        'Trao đổi với thầy cô hoặc đại sứ tâm lý của lớp khi thấy đầu óc quá tải liên tục.'
      ]
    },
    {
      id: 'res-2',
      title: 'Đã đến lúc nói KHÔNG với bạo lực mạng (Cyberbullying)',
      category: 'violence-prevention',
      type: 'article',
      summary: 'Bạo lực mạng là vũ khí vô hình gây tổn thương sâu sắc. Đọc cẩm nang 5 bước xử lý dứt khoát khi bị ai đó nhắn tin đe dọa hoặc tung tin đồn xấu về em.',
      source: 'Cục An toàn thông tin & Ban Bảo vệ Học sinh',
      readTimeOrDuration: '6 phút đọc',
      views: 1205,
      highlightColor: 'from-purple-500 to-indigo-500',
      content: [
        'Bạo lực mạng hay bắt nạt trực tuyến là hành vi lặp đi lặp lại nhằm mục đích làm người khác sợ hãi, giận dữ hoặc xấu hổ thông qua thiết bị di động, mạng xã hội (Facebook, TikTok, nhóm chat Messenger, Zalo). Ở độ tuổi THCS, nhiều trò đùa ác ý hoặc tin đồn vô căn cứ có thể lan truyền nhanh chóng khiến nạn nhân suy sụp.',
        'Quy tắc 1: Tuyệt đối không phản hồi hay cự cãi lại kẻ bắt nạt. Việc em nhắn tin tức giận chính là mục tiêu mà kẻ bắt nạt hướng tới để tiếp tục công kích. Hãy im lặng và giữ trạng thái tinh thần phòng vệ.',
        'Quy tắc 2: Chụp lại màn hình tất cả tin nhắn xúc phạm, bài đăng bôi nhọ cùng trang cá nhân của kẻ bắt nạt. Đây là bằng chứng pháp lý cực kỳ quan trọng để nhà trường hoặc công giáo phối hợp xử lý thiết thực nhất.',
        'Quy tắc 3: Sử dụng tính năng Chặn (Block) và Báo cáo (Report) bài viết vi phạm trên nền tảng mạng mạng xã hội ngay lập tức. Đừng ngần ngại hạn chế tối đa các nguồn rác thông tin tiêu cực dội vào tâm trí em.',
        'Quy tắc 4: Tìm kiếm sự hậu thuẫn. Hãy gửi các bằng chứng đã lưu cho Thầy Cô chủ nhiệm, ban tư vấn tâm lý trường thông qua Hòm thư hỗ trợ Safe School AI hoặc chia sẻ thẳng thắn với ba mẹ để được bảo vệ kịp thời.'
      ],
      steps: [
        'Không phản hồi, không cãi nhau hay cố trả thù kẻ bắt nạt trên nhóm chat.',
        'Chụp màn hình làm bằng chứng có thời gian rõ ràng.',
        'Chặn tài khoản của đối tượng quấy rầy và báo cáo bài viết bôi nhọ.',
        'Gửi ngay bằng chứng cho Thầy Cô hoặc ba mẹ để chặn đứng sự việc ngoại tuyến.'
      ]
    },
    {
      id: 'res-3',
      title: 'Cẩm nang thoát hiểm & tự bảo vệ khi bị tụ tập đe dọa',
      category: 'self-defense',
      type: 'article',
      summary: 'Bảo vệ bản thân khoa học không phải là đánh trả bằng nắm đấm, mà là sử dụng khoảng cách an toàn, ngôn ngữ cơ thể thông minh và thoát hiểm nhanh chóng.',
      source: 'Ban Thể chất & Kỹ năng sống thiếu niên',
      readTimeOrDuration: '4 phút đọc',
      views: 954,
      highlightColor: 'from-orange-500 to-red-500',
      content: [
        'Khi đối mặt với nhóm bạn hung hăng hoặc có dấu hiệu muốn tụ tập gây hấn ở cổng trường hay khu vệ sinh, điều quan trọng nhất không phải là tỏ ra thách thức, mà là ưu tiên tuyệt đối cho sự an toàn thể xác của bản thân.',
        'Đầu tiên, hãy điều chỉnh tư thế cơ thể giảm xung đột: Hãy lùi lại một bước, hai chân đứng mở rộng bằng vai để giữ thăng bằng vững vàng. Hai tay mở rộng đặt phía trước ngực như đang giải thích ôn hòa. Tư thế này vừa biểu thị sự không muốn đánh nhau, nhưng thực chất là màng chắn che chắn toàn bộ vùng mặt, cổ và cơ quan trọng yếu.',
        'Thứ hai, kiểm soát khoảng cách an toàn: Hãy luôn giữ khoảng cách tối thiểu từ 1.5 - 2 mét với đối phương. Khoảng cách này giúp em có đủ thời gian phản xạ lách người né tránh hoặc bỏ chạy nếu đối phương lao vào.',
        'Thứ ba, kỹ thuật giải vây bằng lời nói (De-escalation): Trả lời với giọng nói to, rõ ràng, dứt khoát nhưng không xúc phạm bạn: "Mình không có mâu thuẫn gì cả. Việc này chúng mình gặp thầy Bí thư Đoàn để giải quyết hiểu lầm nhé". Điều này kéo dài thời gian và định vị sự việc thuộc trách nhiệm của nhà trường.',
        'Thứ tư, khi bị bao vây, hãy tìm cách chạy hướng về phía văn phòng Ban Giám hiệu, cổng bảo vệ hoặc nơi có đông giáo viên qua lại. Đồng thời, hô thật lớn: "Cháy! Cháy!" hoặc kêu gọi mọi người giúp đỡ. Từ khóa lạ như "Cháy" sẽ gây chú ý cao hơn từ "Bứu giúp tôi" thông thường.'
      ],
      steps: [
        'Đứng thế vững vàng, đặt hai tay nâng lên trước ngực phòng thủ ôn hòa.',
        'Duy trì khoảng cách an toàn từ 1.5 mét trở lên.',
        'Nói chuyện dứt khoát, hướng cuộc mâu thuẫn cần giải quyết cùng thầy cô.',
        'Chạy nhanh tới khu vực trung tâm trường học (Bảo vệ, Phòng họp GD, Thư viện).'
      ]
    },
    {
      id: 'res-4',
      title: 'Thiết lập ranh giới cá nhân: Dũng cảm nói KHÔNG lành mạnh',
      category: 'self-defense',
      type: 'article',
      summary: 'Làm sao để từ chối khi bạn bè lôi kéo trốn học đi chơi, yêu cầu cho chép bài thi hoặc ép buộc làm những việc không thoải mái? Học cách thiết lập ranh giới cứng rắn.',
      source: 'Mạng lưới Đại sứ Học sinh An toàn',
      readTimeOrDuration: '5 phút đọc',
      views: 580,
      highlightColor: 'from-emerald-500 to-teal-500',
      content: [
        'Nhiều bạn học sinh THCS chấp nhận làm theo những yêu cầu vô lý của nhóm bạn vì sợ bị "tẩy chay", sợ bị coi là "nhút nhát" hoặc không hòa đồng. Tuy nhiên, tình bạn đích thực phải xây dựng trên sự tôn trọng lẫn nhau, chứ không phải sự ép buộc, phục tùng.',
        'Thiết lập ranh giới cá nhân (Personal Boundary) là việc em xác định rõ những gì người khác được làm và không được làm đối với cơ thể, thời gian và đồ đạc của em.',
        'Cách từ chối 3 bước tinh tế nhưng thép:',
        'Bước 1: Nói trực diện từ chối một cách dứt khoát nhưng bình tĩnh: "Không, mình không đồng ý làm việc này."',
        'Bước 2: Nêu ngắn gọn lý do của bản thân, không cần giải thích quanh co tránh bị bắt bẻ: "Vì điều này vi phạm nội quy trường và mình thấy không an toàn."',
        'Bước 3: Đưa ra giải pháp thay thế tích cực (nếu là bạn tốt): "Chiều nay chúng mình cùng tự học toán ở thư viện đi, tối nay mình không thể đi chơi điện tử muộn được rồi."'
      ],
      steps: [
        'Nhận diện cảm xúc: Nếu em thấy khó chịu, tức là ranh giới của em đang bị xâm phạm.',
        'Áp dụng quy tắc từ chối 3 bước thẳng thắn không quanh co viện cớ giả.',
        'Luôn giữ vững lập trường của mình, không bị lung lay bởi những câu khích bác.',
        'Rời khỏi nhóm quấy rối nếu họ không tôn trọng quyết định từ chối của em.'
      ]
    },
    {
      id: 'res-5',
      title: 'Hành trình một nạn nhân dũng cảm vượt qua bạo lực trường học',
      category: 'violence-prevention',
      type: 'video',
      summary: 'Video mô phỏng bài học thực tế về bạn Hải (lớp 7). Nhờ dũng cảm sử dụng nút báo cáo của Safe School, Hải đã được các Thầy cô tư vấn giải vây kịp thời.',
      source: 'VTV7 & Dự án Giáo dục An toàn trường học',
      readTimeOrDuration: '4:20 phút',
      views: 1890,
      highlightColor: 'from-rose-500 to-orange-500'
    },
    {
      id: 'res-6',
      title: '6 bước tự chăm sóc sức khỏe tinh thần mùa thi cử cho học sinh',
      category: 'mental-health',
      type: 'infographic',
      summary: 'Hình ảnh hướng dẫn trực quan 6 điểm mấu chốt để giữ bộ não luôn phấn chấn, đủ giấc, tự cổ vũ bản thân vượt qua giai đoạn điểm số căng thẳng nhất.',
      source: 'Safe School AI & Viện Vệ sinh Dịch tễ TW',
      readTimeOrDuration: 'Hình ảnh đồ họa',
      views: 1102,
      highlightColor: 'from-teal-500 to-emerald-500'
    },
    {
      id: 'res-7',
      title: 'Quy tắc 5 ngón tay: Xác định người tin cậy để tâm sự',
      category: 'self-defense',
      type: 'infographic',
      summary: 'Sơ đồ hình bàn tay giúp học sinh THCS nhận biết 5 nhóm đối tác giao tiếp từ người thân yêu đến người lạ, giúp phòng chống xâm hại và bắt nạt.',
      source: 'UNICEF Việt Nam biên soạn',
      readTimeOrDuration: 'Sơ đồ hình ảnh',
      views: 2405,
      highlightColor: 'from-sky-500 to-indigo-500'
    }
  ];

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleFeedback = (id: string, fb: 'helpful' | 'unhelpful') => {
    setFeedbackSubmitted(prev => ({ ...prev, [id]: fb }));
  };

  // Filter lists based on search & tags
  const filteredResources = resourcesData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesType = activeType === 'all' || item.type === activeType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'mental-health': return '🧠 Sức khỏe tâm thần';
      case 'violence-prevention': return '🛡️ Phòng chống bạo lực';
      case 'self-defense': return '🥋 Kỹ năng tự vệ';
      case 'organizations': return '🏫 Tổ chức uy tín';
      default: return 'Khác';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return <BookOpen className="w-4 h-4 text-blue-500" />;
      case 'video': return <Video className="w-4 h-4 text-rose-500" />;
      case 'infographic': return <Image className="w-4 h-4 text-emerald-500" />;
      default: return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'article': return 'Bài viết cẩm nang';
      case 'video': return 'Video mô phỏng';
      case 'infographic': return 'Infographic đồ họa';
      default: return 'Tài liệu liên kết';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 space-y-8" id="support-resources-viewport">
      
      {/* Top action header bar */}
      <div className="bg-white rounded-3xl border border-gray-150 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1 self-start md:self-auto">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-blue-600 font-bold flex items-center gap-2 group text-sm transition-colors"
            id="btn-back-home-resources"
          >
            <ArrowLeft className="w-4.5 h-4.5 transition-transform group-hover:-translate-x-1" />
            Quay lại Trang chủ
          </button>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="p-1 px-2 bg-blue-50 text-blue-700 text-[11px] font-black tracking-wider uppercase rounded-md border border-blue-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-orange-400 fill-orange-400" />
              Thư viện an toàn
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs text-gray-500 font-medium">Cập nhật bởi chuyên gia y tế học đường</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={onGoToSupportForm}
            className="flex-1 md:flex-none px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 hover:opacity-90 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4 fill-white" />
            Yêu cầu Thầy Cô trợ giúp khẩn
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Navigation Links & Search & Filters (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Headline block */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3.5xl font-black text-gray-900 tracking-tight leading-tight">
              Tài nguyên &amp; Cẩm nang Bảo vệ Bản thân 🎓
            </h1>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              Trang tổng hợp đầy đủ các bài giảng, cẩm nang xử trí thông minh và địa chỉ liên lạc với chuyên gia bảo vệ bạn học sinh trước bạo lực trường học và áp lực tâm lý.
            </p>
          </div>

          {/* Search and Filters panel */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            
            {/* Search inputs */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tựa đề, bài viết, từ khóa (stress, áp lực, bạo lực mạng, bắt nạt...)"
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 text-gray-900 rounded-2xl text-sm font-medium shadow-inner transition-all placeholder:text-gray-400"
                id="resource-search-input"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-3.5 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Xóa
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Theo Chủ đề:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { value: 'all', label: '🌐 Tất cả chủ đề' },
                  { value: 'mental-health', label: '🧠 Chăm sóc tâm lý' },
                  { value: 'violence-prevention', label: '🛡️ Phòng bạo lực' },
                  { value: 'self-defense', label: '🥋 Kỹ năng tự vệ' }
                ].map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => setActiveCategory(cat.value)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all ${
                      activeCategory === cat.value
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-100 ring-2 ring-blue-100'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-150 border border-gray-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter Tabs */}
            <div className="flex border-t border-gray-100 pt-3 flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {[
                  { value: 'all', label: 'Tất cả dạng' },
                  { value: 'article', label: '📄 Bài viết' },
                  { value: 'video', label: '🎬 Video HD' },
                  { value: 'infographic', label: '📊 Infographics' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => setActiveType(type.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeType === type.value
                        ? 'bg-gray-900 text-white'
                        : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
              
              <span className="text-[11px] text-gray-400 font-bold">
                Tìm thấy <strong>{filteredResources.length}</strong> kết quả phù hợp
              </span>
            </div>

          </div>

          {/* Cards Grid list view */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredResources.length > 0 ? (
              filteredResources.map((item) => {
                const isBookmarked = bookmarkedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="group bg-white rounded-3xl border border-gray-150 p-6 flex flex-col justify-between hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50/20 active:scale-[0.99] transition-all cursor-pointer relative overflow-hidden"
                    id={`resource-card-${item.id}`}
                  >
                    {/* Tiny gradient background accent */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.highlightColor}`} />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 border border-gray-150 rounded-xl text-[11px] font-bold text-gray-600">
                          {getTypeIcon(item.type)}
                          {getTypeLabel(item.type)}
                        </span>
                        
                        <button
                          onClick={(e) => toggleBookmark(item.id, e)}
                          className={`p-1.5 rounded-lg border text-xs transition-colors ${
                            isBookmarked 
                              ? 'bg-rose-50 text-rose-500 border-rose-100' 
                              : 'bg-white text-gray-400 border-gray-100 hover:text-gray-600'
                          }`}
                          title={isBookmarked ? "Bỏ lưu trữ" : "Lưu trữ để xem lại"}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base font-extrabold text-gray-950 group-hover:text-blue-600 transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-gray-500 text-xs line-clamp-3 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 mt-5 pt-3.5 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-gray-300" />
                          <strong>{item.views}</strong> học sinh xem
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-mono text-gray-500">
                          <Clock className="w-3.5 h-3.5 text-gray-300" />
                          {item.readTimeOrDuration}
                        </span>
                      </div>
                      
                      <span className="text-blue-600 font-bold group-hover:translate-x-1.5 transition-transform flex items-center gap-0.5">
                        Khám phá <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-2 bg-white text-center py-16 px-6 border border-gray-100 rounded-3xl space-y-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto text-gray-400 border border-gray-150">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-gray-900 text-base">Hệ thống chưa tìm thấy chủ đề này!</h4>
                  <p className="text-gray-400 text-xs max-w-sm mx-auto">Em hãy nhập từ khóa chính xác hơn hoặc thử tìm kiếm trong danh mục &ldquo;Tất cả chủ đề&rdquo; ở phía trên.</p>
                </div>
                <button
                  onClick={() => { setSearchTerm(''); setActiveCategory('all'); setActiveType('all'); }}
                  className="px-4 py-2 border border-blue-200 text-blue-600 hover:bg-blue-50 text-xs font-bold rounded-xl transition-all"
                >
                  Xóa tất cả bộ lọc tìm kiếm
                </button>
              </div>
            )}
          </div>

          {/* Beautiful interactive grid of Supportive organizations cards */}
          <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-gray-100 pb-4">
              <h3 className="text-lg font-black text-blue-950 flex items-center gap-2">
                <Landmark className="w-5.5 h-5.5 text-blue-600" />
                Địa chỉ &amp; Tổ chức Bảo vệ Đáng tin cậy ngoài trường học
              </h3>
              <p className="text-xs text-gray-400 mt-1 leading-normal">
                Đây là các tổng đài bảo trợ trẻ em và bệnh viện đầu ngành có chuyên viên thường trực để cứu bạt, phản ứng nhanh bạo lực học đường và cứu nguy tinh thần một cách chính thống tại Việt Nam.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Org 1 */}
              <div className="p-5 bg-gradient-to-b from-rose-50/50 to-rose-50/10 border border-rose-100 rounded-2xl space-y-3 relative group flex flex-col justify-between">
                <div>
                  <span className="w-8 h-8 rounded-lg bg-rose-500 text-white text-center flex items-center justify-center text-xs font-extrabold shadow-sm shadow-rose-200">111</span>
                  <h4 className="font-bold text-gray-900 text-sm mt-3">Tổng đài Quốc gia Bảo vệ Trẻ em 111</h4>
                  <p className="text-gray-500 text-[11px] leading-relaxed mt-1">Đường dây nóng hoạt động 24/7 hoàn toàn miễn phí cước gọi. Tiếp nhận tin báo khẩn cấp xâm hại trẻ em và can thiệp can hộ an ninh tức thì.</p>
                </div>
                <div className="pt-3 border-t border-rose-100/50 flex justify-between items-center mt-3">
                  <span className="text-[10px] text-rose-700 font-bold bg-white px-2 py-0.5 rounded-md border border-rose-150">Miễn phí 24/7</span>
                  <a href="tel:111" className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Gọi điện <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Org 2 */}
              <div className="p-5 bg-gradient-to-b from-blue-50/50 to-blue-50/10 border border-blue-100 rounded-2xl space-y-3 relative group flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">UN</div>
                  <h4 className="font-bold text-gray-900 text-sm mt-3">UNICEF Việt Nam (Quỹ Nhi Đồng LHQ)</h4>
                  <p className="text-gray-500 text-[11px] leading-relaxed mt-1">Nơi sở hữu hệ thống tài liệu đồ họa, trò chơi giáo dục và các chuyên đề sức khỏe tâm thần tốt nhất định hướng cho học sinh Việt Nam.</p>
                </div>
                <div className="pt-3 border-t border-blue-100/50 flex justify-between items-center mt-3">
                  <span className="text-[10px] text-blue-700 font-bold bg-white px-2 py-0.5 rounded-md border border-blue-150">Cẩm nang quốc tế</span>
                  <a href="https://www.unicef.org/vietnam/vi" target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Truy cập <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Org 3 */}
              <div className="p-5 bg-gradient-to-b from-teal-50/50 to-teal-50/10 border border-teal-100 rounded-2xl space-y-3 relative group flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">BM</div>
                  <h4 className="font-bold text-gray-900 text-sm mt-3">Viện Sức khỏe Tâm thần (Bạch Mai)</h4>
                  <p className="text-gray-500 text-[11px] leading-relaxed mt-1">Đơn vị chuyên sâu thăm khám và điều trị dự phòng gót lo âu, rối loạn cảm xúc cho thanh thiếu niên do bạo lực mạng và kỳ vọng thi cử.</p>
                </div>
                <div className="pt-3 border-t border-teal-100/50 flex justify-between items-center mt-3">
                  <span className="text-[10px] text-teal-700 font-bold bg-white px-2 py-0.5 rounded-md border border-teal-150">Hỗ trợ y khoa</span>
                  <a href="http://bachmai.gov.vn" target="_blank" rel="noreferrer" className="text-xs text-teal-600 hover:text-teal-700 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Website <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Saved Items List & Quick Action Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick interactive self-care guide check card */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl shadow-blue-900/10 border border-slate-800">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-orange-200">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Bảo vệ sức khoẻ tinh thần của em tức thì!
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Khi cảm thấy lồng ngực đè nén, đầu óc căng thẳng hay muốn tìm người nói chuyện, hãy thử làm nhanh chu trình tự hướng dẫn sau đây:
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="w-6 h-6 bg-orange-400 font-extrabold rounded-full flex items-center justify-center text-white flex-shrink-0">1</span>
                <div>
                  <strong className="block text-white mb-0.5">Uống một ngụm nước lớn</strong>
                  <p className="text-slate-300 leading-normal">Kích hoạt dây thần kinh phế vị giúp hạ hỏa và giảm nồng độ adrenaline trong cơ thể.</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="w-6 h-6 bg-orange-400 font-extrabold rounded-full flex items-center justify-center text-white flex-shrink-0">2</span>
                <div>
                  <strong className="block text-white mb-0.5">Tập viết ra trang giấy</strong>
                  <p className="text-slate-300 leading-normal">Viết hết những điều ấm ức bạo lực ra nháp, sau đó xé nó đi để xốc lại động lực tự kiểm soát.</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="w-6 h-6 bg-orange-400 font-extrabold rounded-full flex items-center justify-center text-white flex-shrink-0">3</span>
                <div>
                  <strong className="block text-white mb-0.5">Tâm sự bảo mật</strong>
                  <p className="text-slate-300 leading-normal">Bất cứ lúc nào, hãy bấm nút tư vấn để Thầy Cô cùng đồng hành giải nguy cho em an toàn hoàn hảo.</p>
                </div>
              </div>
            </div>

            <button
              onClick={onGoToSupportForm}
              className="w-full py-3.5 bg-orange-400 hover:bg-orange-500 font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
            >
              Tôi cần trò chuyện riêng với Thầy Cô
            </button>
          </div>

          {/* Bookmarks manager panel of saved guides */}
          <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Sổ tay cẩm nang em đã lưu ({bookmarkedIds.length})
            </h3>
            
            {bookmarkedIds.length > 0 ? (
              <div className="space-y-3.5">
                {resourcesData
                  .filter(item => bookmarkedIds.includes(item.id))
                  .map(item => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="p-3 bg-gray-50 hover:bg-blue-50/20 border border-gray-100 rounded-xl transition-all cursor-pointer flex gap-3 text-xs justify-between group"
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{item.title}</h4>
                        <div className="flex gap-2 text-[10px] text-gray-400 font-medium">
                          <span>{getTypeLabel(item.type)}</span>
                          <span>•</span>
                          <span>{item.readTimeOrDuration}</span>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => toggleBookmark(item.id, e)}
                        className="text-gray-300 hover:text-rose-500 flex-shrink-0 self-start"
                      >
                        ×
                      </button>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-400 text-xs italic leading-relaxed py-2">
                Chưa có cẩm nang nào được lưu. Bấm biểu tượng ngôi sao để lưu lại các cẩm nang quan trọng ở phía bên trái em nhé.
              </p>
            )}
          </div>

          {/* Quick self-defense tips for Juniors */}
          <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-4.5 h-4.5 text-blue-600" />
              Châm ngôn An toàn học đường
            </h3>
            <div className="bg-slate-50 p-4 rounded-2xl border border-gray-100 text-xs text-gray-650 italic leading-relaxed relative">
              <span className="text-3xl text-gray-200 font-serif absolute -top-2 left-2 pointer-events-none">&ldquo;</span>
              <p className="relative z-10 pt-2 font-medium">
                Sức mạnh lớn nhất của học sinh THCS trước bắt nạt là sự tự tin và dũng cảm kết nối. Khi em tìm kiếm đồng đội và thầy cô, bóng tối của kẻ bắt nạt sẽ phải tự động cúi đầu lùi xa.
              </p>
              <div className="text-right text-[10px] text-gray-450 font-bold mt-2 font-mono">— SAFE SCHOOL AI</div>
            </div>
          </div>

        </div>

      </div>

      {/* --- SELECTED ITEM DETAILED READ/VIEW POPUP DIALOG MODAL --- */}
      {selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn" id="resource-modal-portal">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col justify-between overflow-hidden shadow-2xl relative border border-gray-200 animate-scaleIn">
            
            {/* Header portion with category highlight */}
            <div className={`p-5 bg-gradient-to-r ${selectedItem.highlightColor} text-white flex items-center justify-between`}>
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-md text-white border border-white/10">
                  {getCategoryLabel(selectedItem.category)}
                </span>
                <span className="text-xs opacity-90 block pt-1">Nguồn: {selectedItem.source}</span>
              </div>
              <button
                onClick={() => { setSelectedItem(null); setIsVideoPlaying(false); }}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center font-bold text-lg select-none transition-colors border border-white/10"
              >
                ✕
              </button>
            </div>

            {/* Main content viewport */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              <div className="space-y-1.5 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
                  <span>{getTypeLabel(selectedItem.type)}</span>
                  <span>•</span>
                  <span>{selectedItem.views + 1} lượt xem</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-950 leading-tight">
                  {selectedItem.title}
                </h2>
              </div>

              {/* RENDER VIDEO SIMULATOR PLAYER */}
              {selectedItem.type === 'video' && (
                <div className="space-y-4">
                  <div className="aspect-video bg-indigo-950 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 border border-indigo-800 shadow-md">
                    
                    {/* Mock Video Stream view */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center">
                      {isVideoPlaying ? (
                        /* Simulated stream feed graphics */
                        <div className="w-full h-full bg-slate-900 flex flex-col justify-center items-center text-center p-6 space-y-2 relative">
                          <div className="w-12 h-12 rounded-full border-4 border-orange-400 border-t-transparent animate-spin" />
                          <p className="text-xs text-orange-200 font-bold select-none animate-pulse">ĐANG PHÁT VIDEO CHUYÊN ĐỀ HỌC ĐƯỜNG...</p>
                          
                          {/* Animated subtitles based on progress */}
                          <div className="absolute bottom-6 left-4 right-4 bg-black/80 backdrop-blur-xs p-3 rounded-xl border border-white/10 text-white text-xs leading-normal">
                            {videoProgress < 50 ? (
                              <p className="italic text-slate-100 font-medium">🗣️ "Giản lược việc trả đũa bằng bạo lực. Chúng ta nên thiết lập khoảng cách và gọi to mã an toàn để lôi cuốn chú ý..."</p>
                            ) : (
                              <p className="italic text-sky-200 font-medium">🗣️ "Sức mạnh tập thể và đại sứ bảo vệ của Safe School sẽ hỗ trợ che chắn con đường học tiếp cận cho các em..."</p>
                            )}
                          </div>
                        </div>
                      ) : (
                        /* Video Thumbnail screen cover */
                        <div className="absolute inset-0 bg-gradient-to-tl from-indigo-950 via-slate-900 to-indigo-900 flex flex-col justify-center items-center p-4">
                          <button
                            onClick={() => setIsVideoPlaying(true)}
                            className="w-16 h-16 bg-orange-400 hover:bg-orange-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all text-xl"
                          >
                            <Play className="w-8 h-8 fill-white ml-1 text-white" />
                          </button>
                          <span className="text-[11px] text-indigo-200 bg-indigo-900/50 px-2 py-0.5 rounded-full border border-indigo-800/80 mt-4 tracking-wider uppercase font-bold select-none animate-pulse">Bấm để phát video bài giảng</span>
                        </div>
                      )}
                    </div>

                    {/* Progress tracking overlay line */}
                    <div className="relative z-10 w-full mt-auto">
                      <div className="flex items-center justify-between text-[10px] text-slate-300 font-mono mb-1">
                        <span>{isVideoPlaying ? '01:32' : '00:00'}</span>
                        <span>{selectedItem.readTimeOrDuration}</span>
                      </div>
                      <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden cursor-pointer" onClick={() => setVideoProgress(p => p > 60 ? 20 : 75)}>
                        <div 
                          className="h-full bg-orange-400 rounded-full transition-all" 
                          style={{ width: `${isVideoPlaying ? videoProgress : 0}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Video player controller details */}
                  <div className="flex items-center justify-between bg-zinc-50 p-3 rounded-xl border border-zinc-150">
                    <button
                      onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                      className="px-4 py-1.5 bg-gray-900 hover:bg-black text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      {isVideoPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 fill-white" />
                          Tạm dừng bài giảng
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-white" />
                          Tiếp tục phát
                        </>
                      )}
                    </button>
                    <span className="text-[10px] text-gray-400 italic">Định dạng nén học đường thông minh</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-orange-400" />
                      Nội dung cốt lõi của bài học:
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed pl-1">
                      {selectedItem.summary} Video giúp minh họa trực giác thái độ phản vệ thông minh, giúp giải cứu tâm lý và giảm thiểu tổn thương tự ti khi bị cô lập tại lớp học.
                    </p>
                  </div>
                </div>
              )}

              {/* RENDER DETAILED ARTICLE TEXTS */}
              {selectedItem.type === 'article' && selectedItem.content && (
                <div className="space-y-4">
                  {selectedItem.content.map((para, idx) => (
                    <p key={idx} className="text-gray-700 text-sm leading-relaxed text-justify">
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {/* RENDER INFOGRAPHIC VIEWPORT GRAPHIC COVERS */}
              {selectedItem.type === 'infographic' && (
                <div className="space-y-4">
                  {/* High fidelity designed layout block representing the actual visual diagram */}
                  <div className="bg-slate-50 border border-emerald-100 rounded-2xl p-6 space-y-6 relative overflow-hidden">
                    <div className="absolute right-0 top-0 opacity-10 pointer-events-none -translate-y-4 translate-x-4">
                      <Image className="w-48 h-48 text-emerald-600" />
                    </div>

                    <div className="text-center space-y-1.5">
                      <span className="text-[10px] text-emerald-700 font-extrabold tracking-wider uppercase bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">Sơ đồ giáo dục chính khóa</span>
                      <h4 className="font-extrabold text-gray-900 text-sm">Visual Infographic: Tải trọng &amp; Thiết lập an toàn</h4>
                    </div>

                    {selectedItem.id === 'res-7' ? (
                      /* Render actual interactive "Quy tắc 5 ngón tay" visualization diagram built beautifully with Tailwind CSS */
                      <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-bold">
                          <div className="bg-orange-100 border border-orange-200 p-2 rounded-xl space-y-1 text-orange-950">
                            <span className="text-xl">👍</span>
                            <h5 className="font-extrabold">Cái Út</h5>
                            <p className="font-light text-[9px] text-orange-850">Ruột thịt: Bố mẹ, anh chị em ruột</p>
                          </div>
                          <div className="bg-amber-100 border border-amber-200 p-2 rounded-xl space-y-1 text-amber-950">
                            <span className="text-xl">☝️</span>
                            <h5 className="font-extrabold">Cái Trỏ</h5>
                            <p className="font-light text-[9px] text-amber-850">Thầy cô, bạn bè thân, họ hàng</p>
                          </div>
                          <div className="bg-blue-100 border border-blue-200 p-2 rounded-xl space-y-1 text-blue-950">
                            <span className="text-xl">🖕</span>
                            <h5 className="font-extrabold">Cái Giữa</h5>
                            <p className="font-light text-[9px] text-blue-850">Người quen: Bạn cùng khối</p>
                          </div>
                          <div className="bg-teal-100 border border-teal-200 p-2 rounded-xl space-y-1 text-teal-950">
                            <span className="text-xl">💍</span>
                            <h5 className="font-extrabold">Cái Áp</h5>
                            <p className="font-light text-[9px] text-teal-850">Người mới gặp qua trò chuyện</p>
                          </div>
                          <div className="bg-rose-100 border border-rose-200 p-2 rounded-xl space-y-1 text-rose-950">
                            <span className="text-xl">🤙</span>
                            <h5 className="font-extrabold">Cái Cái</h5>
                            <p className="font-light text-[9px] text-rose-850">Người lạ hoàn toàn bên ngoài</p>
                          </div>
                        </div>
                        <div className="p-3 bg-white border border-gray-150 rounded-xl text-[11px] text-gray-500 leading-normal text-center">
                          📌 <strong>Chú thích quy tắc:</strong> Ngón út được ôm hôn thân mật, ngón trỏ được nắm tay trò chuyện, ngón giữa chỉ bắt tay chào hỏi xã giao, ngón áp út chỉ vẫy tay khoảng cách, ngón cái tuyệt đối không tiếp cận dưới 2 mét nếu không có ba mẹ đi cùng.
                        </div>
                      </div>
                    ) : (
                      /* Render 6-Step Mental Health Self-Care diagrams */
                      <div className="space-y-3 pt-2">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-center text-[10px] font-bold">
                          <div className="bg-sky-50 border border-sky-100 p-3 rounded-xl">
                            <span className="text-lg">😴</span>
                            <h5 className="font-extrabold mt-1">1. Ngủ đủ 8h</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Giúp vỏ não sắp xếp lại thông tin đã ôn tập.</p>
                          </div>
                          <div className="bg-orange-50 border border-orange-100 p-3 rounded-xl">
                            <span className="text-lg">🧘‍♀️</span>
                            <h5 className="font-extrabold mt-1">2. Thở Chánh Niệm</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Hít thở sâu 3 phút khi tự ôn tập căng thẳng.</p>
                          </div>
                          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                            <span className="text-lg">🍏</span>
                            <h5 className="font-extrabold mt-1">3. Dinh dưỡng xanh</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Hạn chế nước có ga và đồ ngot nhiều phẩm màu.</p>
                          </div>
                          <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl">
                            <span className="text-lg">🗒️</span>
                            <h5 className="font-extrabold mt-1">4. Ghi chép nhanh</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Chuyển áp lực từ đầu óc sang danh sách chữ viết.</p>
                          </div>
                          <div className="bg-purple-50 border border-purple-100 p-3 rounded-xl">
                            <span className="text-lg">👭</span>
                            <h5 className="font-extrabold mt-1">5. Trò chuyện mở</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Trò chuyện giải tỏa cùng nhóm bạn đồng đẳng.</p>
                          </div>
                          <div className="bg-pink-50 border border-pink-100 p-3 rounded-xl">
                            <span className="text-lg">❤️</span>
                            <h5 className="font-extrabold mt-1">6. Tự khích lệ</h5>
                            <p className="text-[9px] text-gray-400 font-normal">Em đang nỗ lực hết mình và điểm số không nói lên tất cả.</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Action checklist portion if exists */}
              {selectedItem.steps && (
                <div className="bg-slate-50 rounded-2xl p-5 border border-gray-150 space-y-3">
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
                    <UserCheck className="w-4.5 h-4.5 text-blue-600" />
                    Danh sách hành động khuyến nghị cho em:
                  </h4>
                  <div className="space-y-2.5 text-xs text-gray-650">
                    {selectedItem.steps.map((st, sidx) => (
                      <div key={sidx} className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 flex-shrink-0 text-[10px] font-bold mt-0.5">
                          ✓
                        </span>
                        <p className="leading-relaxed font-medium">{st}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedbacks helper evaluation questions */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-gray-400 font-medium">Bản quyền biên soạn bởi Safe School AI &bull; Lưu trữ an toàn</span>
                
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-semibold">Tài liệu này hữu ích với em chứ?</span>
                  
                  {feedbackSubmitted[selectedItem.id] ? (
                    <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 animate-fadeIn">
                      ✓ Đã ghi nhận ý kiến của em!
                    </span>
                  ) : (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleFeedback(selectedItem.id, 'helpful')}
                        className="px-2.5 py-1 text-xs border border-green-200 text-green-700 hover:bg-green-50 rounded-md font-bold transition-transform active:scale-95"
                      >
                        👍 Có ích
                      </button>
                      <button
                        onClick={() => handleFeedback(selectedItem.id, 'unhelpful')}
                        className="px-2.5 py-1 text-xs border border-gray-200 text-gray-500 hover:bg-gray-150 rounded-md font-bold transition-transform active:scale-95"
                      >
                        👎 Cần cải thiện
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom prompt action buttons */}
            <div className="bg-slate-50 border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => { setSelectedItem(null); setIsVideoPlaying(false); }}
                className="w-full sm:w-auto px-5 py-2.5 border border-gray-200 text-gray-600 hover:bg-gray-100 text-xs font-bold rounded-xl transition-colors order-2 sm:order-1"
              >
                Đóng lại
              </button>
              
              <button
                onClick={() => {
                  setSelectedItem(null);
                  setIsVideoPlaying(false);
                  onGoToSupportForm();
                }}
                className="flex-1 px-5 py-2.5 bg-orange-400 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 order-1 sm:order-2"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                Em muốn gửi hỗ trợ tư vấn dựa trên bài viết này
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

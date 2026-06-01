import { useState } from 'react';
import { 
  ShieldAlert, Users, CheckCircle, HelpCircle, Mail, Clock, RefreshCw, 
  Search, BookOpen, ChevronRight, Activity, Filter, Trash2, Heart, CheckCircle2 
} from 'lucide-react';
import { SurveyResponse, SupportRequest, TeacherAlert } from '../types';
import { SURVEY_QUESTIONS } from './SurveyForm';

interface TeacherDashboardProps {
  surveys: SurveyResponse[];
  alerts: TeacherAlert[];
  supportRequests: SupportRequest[];
  onUpdateAlertStatus: (alertId: string, status: 'MONITORING' | 'RESOLVED', notes?: string) => void;
  onUpdateSupportStatus: (requestId: string, status: 'PENDING' | 'RECEIVED' | 'RESOLVED') => void;
  onClearData: () => void;
}

export default function TeacherDashboard({
  surveys,
  alerts,
  supportRequests,
  onUpdateAlertStatus,
  onUpdateSupportStatus,
  onClearData
}: TeacherDashboardProps) {
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState('ALL');
  const [activeTab, setActiveTab] = useState<'STATS' | 'ALERTS' | 'SUPPORT_REQS' | 'LOGS'>('STATS');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Status edit state for Alerts
  const [editingAlertId, setEditingAlertId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  // Status edit state for Support requests
  const [editingSupportId, setEditingSupportId] = useState<string | null>(null);

  // Available classes in system
  const classesList = ['ALL', '6A', '6B', '7A', '7B', '8A', '8B', '8C', '9A', '9B'];

  // 1. Calculate general overview statistics
  const totalCount = surveys.length;
  const safeCount = surveys.filter(s => s.riskLevel === 'SAFE').length;
  const concernCount = surveys.filter(s => s.riskLevel === 'CONCERN').length;
  const highRiskCount = surveys.filter(s => s.riskLevel === 'HIGH_RISK').length;

  const safePercentage = totalCount ? Math.round((safeCount / totalCount) * 100) : 0;
  const concernPercentage = totalCount ? Math.round((concernCount / totalCount) * 100) : 0;
  const highRiskPercentage = totalCount ? Math.round((highRiskCount / totalCount) * 100) : 0;

  // 2. Class-specific metrics
  const classStats = classesList.filter(c => c !== 'ALL').map(cls => {
    const classSurveys = surveys.filter(s => s.studentClass === cls);
    const count = classSurveys.length;
    const highRisks = classSurveys.filter(s => s.riskLevel === 'HIGH_RISK').length;
    const concerns = classSurveys.filter(s => s.riskLevel === 'CONCERN').length;
    const avgScore = count 
      ? Math.round(classSurveys.reduce((sum, s) => sum + s.riskScore, 0) / count)
      : 0;

    return {
      className: cls,
      count,
      highRisks,
      concerns,
      avgScore
    };
  }).filter(c => c.count > 0); // Only show classes with data

  // 3. Question breakdown (Average score per question of active survey responses)
  const questionAverages = SURVEY_QUESTIONS.map((q, qIdx) => {
    const totalQScore = surveys.reduce((sum, s) => sum + (s.answers[qIdx] || 0), 0);
    const avg = totalCount ? Number((totalQScore / totalCount).toFixed(2)) : 0;
    return {
      label: `Câu ${qIdx + 1}`,
      fullText: q,
      avgScore: avg,
      percentage: Math.round((avg / 3) * 100)
    };
  });

  // 4. Filtering survey logs list
  const filteredSurveys = surveys.filter(s => {
    const matchesClass = selectedClassFilter === 'ALL' || s.studentClass === selectedClassFilter;
    const matchesRisk = selectedRiskFilter === 'ALL' || s.riskLevel === selectedRiskFilter;
    const matchesSearch = s.studentId.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.studentClass.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesRisk && matchesSearch;
  });

  return (
    <div className="space-y-8" id="teacher-dashboard">
      {/* Top action header for Admin/Teacher console */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-blue-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-600 animate-pulse" />
            HỆ THỐNG GIÁM SÁT HỌC ĐƯỜNG REAL-TIME
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            Dành cho Ban Giám Hiệu, Thầy Cô tư vấn tâm lý học đường trường THCS &bull; Safe School AI
          </p>
        </div>

        <div className="flex gap-4 flex-wrap w-full md:w-auto">
          <div className="text-xs font-semibold px-4 py-2.5 bg-rose-50 border border-rose-100/50 text-rose-700 rounded-xl flex items-center gap-2 shadow-xs">
            <ShieldAlert className="w-4 h-4 text-rose-500 animate-bounce" />
            <span>Đang phát hiện: <strong>{alerts.filter(a => a.status === 'MONITORING').length} trường hợp nguy cấp</strong></span>
          </div>

          <button
            onClick={onClearData}
            id="btn-reset-surveys"
            className="px-4 py-2.5 text-xs text-gray-500 hover:text-rose-600 font-bold border border-gray-100 hover:border-gray-200 rounded-xl flex items-center gap-1.5 transition-all bg-white"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa dữ liệu dùng thử
          </button>
        </div>
      </div>

      {/* Primary Dashboard Overview Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Surveys Counter */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-5">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Tổng lượt khảo sát</span>
            <span className="text-3xl font-black text-gray-900 mt-1 block">{totalCount} <span className="text-xs text-gray-400 font-medium">học sinh</span></span>
          </div>
        </div>

        {/* Safe Category Counter */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-5">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
            <CheckCircle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Trạng thái An Toàn 🟢</span>
            <span className="text-3xl font-black text-emerald-600 mt-1 block">{safeCount} <span className="text-xs text-gray-400 font-medium font-mono">({safePercentage}%)</span></span>
          </div>
        </div>

        {/* Concern Category Counter */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-5">
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
            <HelpCircle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Cần Quan Tâm 🟡</span>
            <span className="text-3xl font-black text-amber-500 mt-1 block">{concernCount} <span className="text-xs text-gray-400 font-medium font-mono">({concernPercentage}%)</span></span>
          </div>
        </div>

        {/* High Risk Category Counter */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-5">
          <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Nguy Cơ Cao 🔴</span>
            <span className="text-3xl font-black text-rose-500 mt-1 block">{highRiskCount} <span className="text-xs text-gray-400 font-medium font-mono">({highRiskPercentage}%)</span></span>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('STATS')}
          className={`px-6 py-3.5 font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'STATS' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          id="tab-stats"
        >
          <Activity className="w-4.5 h-4.5" />
          Biểu đồ & Phân tích lớp học
        </button>
        <button
          onClick={() => setActiveTab('ALERTS')}
          className={`px-6 py-3.5 font-bold text-sm border-b-2 transition-all flex items-center gap-2 relative ${
            activeTab === 'ALERTS' 
              ? 'border-rose-500 text-rose-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          id="tab-alerts"
        >
          <ShieldAlert className="w-4.5 h-4.5" />
          Màn hình Cảnh báo tự động
          {alerts.filter(a => a.status === 'MONITORING').length > 0 && (
            <span className="absolute -top-0.5 right-1.5 w-5 h-5 bg-rose-500 text-white font-black text-[10px] rounded-full flex items-center justify-center animate-pulse">
              {alerts.filter(a => a.status === 'MONITORING').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('SUPPORT_REQS')}
          className={`px-6 py-3.5 font-bold text-sm border-b-2 transition-all flex items-center gap-2 relative ${
            activeTab === 'SUPPORT_REQS' 
              ? 'border-orange-500 text-orange-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          id="tab-support-requests"
        >
          <Heart className="w-4.5 h-4.5" />
          Yêu cầu hỗ trợ học sinh
          {supportRequests.filter(r => r.status === 'PENDING').length > 0 && (
            <span className="absolute -top-0.5 right-1.5 w-5 h-5 bg-orange-500 text-white font-black text-[10px] rounded-full flex items-center justify-center animate-pulse">
              {supportRequests.filter(r => r.status === 'PENDING').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('LOGS')}
          className={`px-6 py-3.5 font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'LOGS' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          id="tab-logs"
        >
          <BookOpen className="w-4.5 h-4.5" />
          Nhật ký dữ liệu khảo sát
        </button>
      </div>

      {/* Tab 1: Biểu đồ & Thống kê */}
      {activeTab === 'STATS' && (
        <div className="space-y-8 animate-fadeIn" id="stats-tab-content">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* SVG Pie Chart / Circle breakdown (5 columns) */}
            <div className="lg:col-span-5 bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 block">Tỷ lệ Phân Loại Nguy Cơ Toàn Trường</h3>
                <p className="text-xs text-gray-400">Biểu diễn dưới dạng cấu hình tỷ lệ phần trăm theo điểm số.</p>
              </div>

              {totalCount === 0 ? (
                <div className="py-20 text-center text-gray-400 text-sm">Chưa có dữ liệu khảo sát để vẽ biểu đồ.</div>
              ) : (
                <div className="space-y-8">
                  {/* Custom CSS/SVG beautiful donut chart */}
                  <div className="flex justify-center py-4">
                    <div className="relative w-48 h-48 flex items-center justify-center">
                      {/* SVG circle rendering percent slices */}
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Safe Circle (Emerald) */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke="#e2e8f0"
                          strokeWidth="11"
                        />
                        {/* Safe slice overlay */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke="#10b981"
                          strokeWidth="11"
                          strokeDasharray={`${2.51 * safePercentage} 251`}
                          strokeDashoffset="0"
                          className="transition-all duration-700 ease-out"
                        />
                        {/* Concern circular segment */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke="#f59e0b"
                          strokeWidth="11"
                          strokeDasharray={`${2.51 * concernPercentage} 251`}
                          strokeDashoffset={`-${2.51 * safePercentage}`}
                          className="transition-all duration-700 ease-out"
                        />
                        {/* High risk circular segment */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke="#f43f5e"
                          strokeWidth="11"
                          strokeDasharray={`${2.51 * highRiskPercentage} 251`}
                          strokeDashoffset={`-${2.51 * (safePercentage + concernPercentage)}`}
                          className="transition-all duration-700 ease-out"
                        />
                      </svg>
                      {/* Inner details label */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-full m-8 shadow-inner">
                        <span className="text-xs font-bold text-gray-400">TỔNG LƯỢT</span>
                        <span className="text-3xl font-black text-gray-900 leading-tight">{totalCount}</span>
                      </div>
                    </div>
                  </div>

                  {/* Slices legend list */}
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between p-3 bg-emerald-50/40 border border-emerald-100/50 rounded-2xl">
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 block" />
                        <span className="text-xs font-bold text-gray-700">An Toàn 🟢</span>
                      </div>
                      <span className="text-sm font-black text-emerald-600 font-mono">{safeCount} hs ({safePercentage}%)</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-amber-50/40 border border-amber-100/50 rounded-2xl">
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-amber-500 block" />
                        <span className="text-xs font-bold text-gray-700">Cần Quan Tâm 🟡</span>
                      </div>
                      <span className="text-sm font-black text-amber-500 font-mono">{concernCount} hs ({concernPercentage}%)</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-rose-50/40 border border-rose-100/50 rounded-2xl">
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-rose-500 block" />
                        <span className="text-xs font-bold text-gray-700">Nguy Cơ Cao 🔴</span>
                      </div>
                      <span className="text-sm font-black text-rose-500 font-mono">{highRiskCount} hs ({highRiskPercentage}%)</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* SVG Column Chart & Class Metrics (7 columns) */}
            <div className="lg:col-span-7 bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 block">Thống Kê Khảo Sát Theo Lớp THCS</h3>
                <p className="text-xs text-gray-400">Xem phân phối lượt khảo sát và số ca cần hỗ trợ theo từng lớp học.</p>
              </div>

              {classStats.length === 0 ? (
                <div className="py-20 text-center text-gray-400 text-sm">Chưa có đủ số liệu các lớp để hiển thị.</div>
              ) : (
                <div className="space-y-6">
                  {/* Custom layout of vertical columns representing survey count split by colors */}
                  <div className="h-56 flex items-end gap-5 border-b border-l border-gray-100 p-4 relative pt-6">
                    {/* Y-axis markers */}
                    <div className="absolute left-1 top-2 text-[10px] text-gray-400 text-right w-fit">Số HS</div>
                    
                    {classStats.map((cs) => {
                      // Heights calculations
                      const totalClassS = cs.count;
                      const hrPct = totalClassS ? (cs.highRisks / totalClassS) * 100 : 0;
                      const conPct = totalClassS ? (cs.concerns / totalClassS) * 100 : 0;
                      const safePct = 100 - hrPct - conPct;

                      // Make column height proportional to largest class count (max of 10 for display)
                      const barHeightScale = Math.min(100, (totalClassS / 8) * 100);

                      return (
                        <div key={cs.className} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group relative cursor-pointer">
                          {/* Hover Tooltip tooltip */}
                          <div className="absolute pointer-events-none opacity-0 group-hover:opacity-100 -top-12 bg-gray-900 text-white rounded-xl py-2 px-3 text-xs font-bold leading-normal shadow-md z-30 transition-all text-center min-w-[124px]">
                            <p className="border-b border-white/10 pb-1 mb-1 text-[11px] text-blue-300">Lớp {cs.className}</p>
                            <p className="text-[10px]">🟢 An toàn: {totalClassS - cs.highRisks - cs.concerns}</p>
                            <p className="text-[10px]">🟡 Quan tâm: {cs.concerns}</p>
                            <p className="text-[10px] text-rose-300">🔴 Nguy cơ cao: {cs.highRisks}</p>
                            <div className="absolute bottom-[-4px] left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                          </div>

                          {/* Stacked bar visual */}
                          <div 
                            className="w-10 rounded-t-md overflow-hidden flex flex-col-reverse shadow-xs transition-all hover:scale-105"
                            style={{ height: `${barHeightScale}%` }}
                          >
                            <div className="bg-emerald-500" style={{ height: `${safePct}%` }} />
                            <div className="bg-amber-400" style={{ height: `${conPct}%` }} />
                            <div className="bg-rose-500" style={{ height: `${hrPct}%` }} />
                          </div>

                          {/* X-axis title label */}
                          <strong className="text-xs font-extrabold text-gray-700">{cs.className}</strong>
                        </div>
                      );
                    })}
                  </div>

                  {/* Class stats detailed values list layout table */}
                  <div className="border border-gray-100 rounded-2xl overflow-hidden text-xs">
                    <div className="grid grid-cols-5 bg-gray-50 p-3 font-bold text-gray-500 border-b border-gray-100">
                      <div>Lớp</div>
                      <div className="text-center">Số khảo sát</div>
                      <div className="text-center">🟡 Quan tâm</div>
                      <div className="text-center">🔴 Nguy cơ cao</div>
                      <div className="text-center">Điểm khảo sát TB</div>
                    </div>
                    <div className="divide-y divide-gray-150">
                      {classStats.map((cs) => (
                        <div key={cs.className} className="grid grid-cols-5 p-3 items-center hover:bg-gray-50/50 transition-colors">
                          <strong className="font-extrabold text-gray-800">Lớp {cs.className}</strong>
                          <div className="text-center font-bold text-gray-900">{cs.count}</div>
                          <div className="text-center font-semibold text-amber-600">{cs.concerns}</div>
                          <div className="text-center font-extrabold text-rose-600">
                            {cs.highRisks > 0 ? (
                              <span className="px-2 py-0.5 bg-rose-50 rounded-full border border-rose-100 inline-block text-[10px]">
                                {cs.highRisks} ca
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </div>
                          <div className="text-center font-mono font-medium text-gray-500">{cs.avgScore} / 20</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Question Level analysis: early indicators block */}
          <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 block">Chỉ Số Bất An Theo Từng Khía Cạnh Khảo Sát</h3>
              <p className="text-xs text-gray-400">Xem khía cạnh câu hỏi nào học sinh trong trường đang phản hồi lo âu nhất để có chuyên đề điều chỉnh tâm lý phù hợp.</p>
            </div>

            {totalCount === 0 ? (
              <div className="py-10 text-center text-gray-400 text-sm">Chưa có dữ liệu để thể hiện biểu đồ câu hỏi.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {questionAverages.map((q, idx) => {
                  const percentBg = q.avgScore > 1.5 
                    ? 'bg-rose-500' 
                    : q.avgScore > 0.8 
                    ? 'bg-amber-400' 
                    : 'bg-emerald-500';

                  return (
                    <div key={idx} className="p-4 bg-gray-50 border border-gray-100 rounded-2xl flex flex-col justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-gray-500 uppercase tracking-widest">{q.label}</span>
                          <span className="font-bold text-gray-900 font-mono">Điểm TB: {q.avgScore} / 3.0</span>
                        </div>
                        <p className="text-xs font-bold text-gray-800 leading-normal line-clamp-2">{q.fullText}</p>
                      </div>

                      {/* Percentage visual level map bar */}
                      <div className="space-y-1">
                        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                          <div className={`h-full ${percentBg} rounded-full`} style={{ width: `${q.percentage}%` }} />
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-400 italic">
                          <span>Ít bận tâm</span>
                          <span>Bận tâm lớn</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Màn hình Cảnh báo tự động (Màn hình 4) */}
      {activeTab === 'ALERTS' && (
        <div className="space-y-6 animate-fadeIn" id="alerts-tab-content">
          {/* Simulation Header */}
          <div className="bg-gradient-to-br from-rose-50 to-red-50 border border-rose-200 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-200">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-rose-950 uppercase tracking-tight">Quy trình thông báo và Cảnh báo tự động học đường</h3>
                <p className="text-xs text-rose-800 leading-relaxed">
                  Khi học sinh khảo sát đạt từ <strong>14 điểm nguy cơ trở lên</strong>, hệ thống tự động kích hoạt trạng thái báo động đỏ khẩn cấp, gắn cờ theo dõi, gửi thông báo báo cáo trực tiếp đến giáo viên chủ nhiệm &apos;Email gửi tự động&apos; &amp; phân loại giáo án tham vấn.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Real-time critical dashboard alerts table (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="text-base font-bold text-gray-900">Danh Sách Học Sinh Có Nguy Cơ Cao Đang Theo Dõi</h3>

              {alerts.length === 0 ? (
                <div className="py-20 text-center text-gray-400 text-sm">Hiện tại không phát hiện ca học sinh ở mức độ nguy cơ cao 🔴. Chúc mừng nhà trường!</div>
              ) : (
                <div className="space-y-4">
                  {alerts.map((al) => {
                    const isEditing = editingAlertId === al.id;

                    return (
                      <div 
                        key={al.id} 
                        className={`p-5 rounded-2xl border transition-all space-y-4 ${
                          al.status === 'MONITORING' 
                            ? 'bg-rose-50/20 border-rose-100 shadow-sm' 
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-150">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-black text-sm shadow-xs">
                              🔴
                            </span>
                            <div>
                              <strong className="text-sm font-bold text-gray-900 block">{al.studentId} &bull; Lớp {al.studentClass}</strong>
                              <span className="text-[10px] text-gray-400 font-mono">{new Date(al.date).toLocaleString('vi-VN')}</span>
                            </div>
                          </div>

                          <div className="flex gap-2 items-center flex-wrap">
                            <span className="px-3 py-1 bg-rose-100 font-bold border border-rose-200 text-[10px] text-rose-700 rounded-full uppercase tracking-wider">
                              Nguy cơ: {al.riskScore}/20
                            </span>
                            
                            <span className={`px-3 py-1 font-extrabold text-[10px] rounded-full uppercase tracking-wider ${
                              al.status === 'MONITORING' 
                                ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                                : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            }`}>
                              {al.status === 'MONITORING' ? 'Đang theo dõi' : 'Đã can thiệp an toàn'}
                            </span>
                          </div>
                        </div>

                        {/* Alert email notification status */}
                        <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                          <Mail className="w-4 h-4 text-emerald-500" />
                          <span>Hệ thống đã gửi email và thông báo cho GVCN lớp {al.studentClass} &amp; Ban tham vấn học đường lúc {new Date(al.date).toLocaleTimeString('vi-VN')}</span>
                        </div>

                        {/* Teacher notes */}
                        <div className="bg-white p-3.5 rounded-xl border border-gray-100/85 text-xs text-gray-600">
                          <strong className="text-gray-800 font-bold block mb-1">Ghi chú phòng ngừa &amp; hành động tư vấn:</strong>
                          {al.notes ? (
                            <p className="italic leading-relaxed">{al.notes}</p>
                          ) : (
                            <p className="text-gray-400 italic">Chưa có ghi chú hành động của Thầy Cô.</p>
                          )}
                        </div>

                        {/* Action editor */}
                        {isEditing ? (
                          <div className="space-y-3.5 pt-2 animate-fadeIn bg-white p-4 rounded-xl border border-gray-150">
                            <label className="block text-xs font-bold text-gray-700">Cập nhật kế hoạch tư vấn/hành động tâm lý mới của Thầy Cô:</label>
                            <textarea
                              rows={2}
                              value={tempNotes}
                              onChange={(e) => setTempNotes(e.target.value)}
                              placeholder="Ví dụ: Đã gặp học sinh trao đổi riêng, em đã có tâm lý ổn định hơn. Sẽ tiếp tục rà soát phòng học."
                              className="w-full p-2.5 border border-gray-200 text-xs rounded-lg focus:outline-blue-500 bg-white text-gray-900"
                            />
                            <div className="flex gap-2 justify-end">
                              <button
                                onClick={() => setEditingAlertId(null)}
                                className="px-3 py-1.5 border border-gray-200 text-[11px] rounded-lg font-bold text-gray-500 hover:text-gray-700"
                              >
                                Hủy bỏ
                              </button>
                              <button
                                onClick={() => {
                                  onUpdateAlertStatus(al.id, al.status, tempNotes);
                                  setEditingAlertId(null);
                                }}
                                className="px-3.5 py-1.5 bg-blue-600 text-white font-bold text-[11px] rounded-lg shadow-sm"
                              >
                                Lưu ghi chú
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2.5 justify-end pt-1">
                            <button
                              onClick={() => {
                                setEditingAlertId(al.id);
                                setTempNotes(al.notes || '');
                              }}
                              className="px-3.5 py-2 border border-gray-200 hover:border-gray-300 text-xs text-gray-600 rounded-xl font-bold font-sans transition-all active:scale-95 text-center"
                            >
                              Chỉnh sửa ghi chú tư vấn
                            </button>

                            {al.status === 'MONITORING' ? (
                              <button
                                onClick={() => onUpdateAlertStatus(al.id, 'RESOLVED', al.notes || 'Học sinh đã an toàn, giải quyết áp lực học đường xong.')}
                                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-100 transition-all active:scale-95 text-center flex items-center justify-center gap-1.5"
                              >
                                <CheckCircle className="w-3.5 h-3.5 text-white" />
                                Xác nhận học sinh đã an toàn
                              </button>
                            ) : (
                              <button
                                onClick={() => onUpdateAlertStatus(al.id, 'MONITORING', al.notes)}
                                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl shadow-md shadow-amber-100 transition-all active:scale-95 text-center"
                              >
                                Đưa về trạng thái theo dõi
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Email send simulation sandbox preview (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Trình Giả Lập Email Cảnh Báo</span>
                </div>

                <div className="space-y-4 text-xs font-sans">
                  {alerts.length === 0 ? (
                    <div className="py-10 text-center text-slate-500 italic">Không có email cảnh báo nguy cơ cao nào được gửi đi gần đây.</div>
                  ) : (
                    <div className="space-y-3.5">
                      <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50 space-y-1 text-slate-300">
                        <p>📥 <span className="font-semibold text-white">Người nhận:</span> gvcn_thcs_safeschool@gmail.com</p>
                        <p>📫 <span className="font-semibold text-white">Chủ đề:</span> [CẢNH BÁO KHẨN] Khảo sát Phát hiện Học sinh có Nguy Cơ Học Đường</p>
                        <p>🕒 <span className="font-semibold text-white">Ngày gửi:</span> {new Date(alerts[0].date).toLocaleString('vi-VN')}</p>
                      </div>

                      <div className="p-4 bg-slate-950 rounded-xl space-y-3 leading-relaxed border border-slate-800 text-slate-300 select-all">
                        <p className="font-bold text-white text-sm">Kính gửi Thầy/Cô Giáo viên chủ nhiệm,</p>
                        <p>Hệ thống hỗ trợ học sinh <strong>Safe School AI</strong> phát hiện khẩn cấp học sinh có kết quả khảo sát nguy cơ học đường như sau:</p>
                        <div className="p-2.5 bg-rose-950/40 border border-rose-900/40 text-rose-300 rounded-lg font-bold">
                          <p>&bull; Mã học sinh: {alerts[0].studentId}</p>
                          <p>&bull; Lớp: {alerts[0].studentClass}</p>
                          <p>&bull; Điểm nguy cơ: {alerts[0].riskScore}/20 (Mức NGUY CƠ CAO 🔴)</p>
                        </div>
                        <p className="text-white font-semibold">Nội dung cảnh báo:</p>
                        <p className="italic bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
                          &ldquo;Có học sinh cần được quan tâm và hỗ trợ thêm. Vui lòng xem báo cáo chi tiết và tư vấn sớm cho học sinh để tránh những sự việc đáng tiếc.&rdquo;
                        </p>
                        <p>Kính đề nghị Thầy/Cô sớm liên lạc nhẹ nhàng với học sinh nhằm tìm hiểu khó khăn của em học sinh trên lớp, đồng thời phối hợp Ban tư vấn tâm lý trường.</p>
                        <p className="mt-4 pt-2 border-t border-slate-800 text-slate-500 text-[10px] text-right">Email tự động từ Safe School AI System</p>
                      </div>
                      
                      <button 
                        onClick={() => alert("Hệ thống đã kiểm tra cấu hình SMTP và lập lại gửi Email an toàn cho Giáo viên thành công!")}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white hover:text-orange-400 rounded-xl transition-all font-bold flex items-center justify-center gap-2 border border-slate-750 text-xs"
                      >
                        <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                        Gửi thử nghiệm lại cảnh báo SMTP
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Informative advice on automatic rules */}
              <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm text-xs text-gray-500 space-y-3">
                <strong className="text-gray-800 font-bold block">💡 Giải pháp quy trình an toàn 4 bước khi có cảnh báo đỏ:</strong>
                <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                  <li><strong>Ghi nhận thông tin:</strong> Ban tư vấn lập hồ sơ bí mật theo mã ID.</li>
                  <li><strong>Xác minh kín:</strong> Gặp gỡ GVCN lớp để theo sát biểu hiện hành vi của em.</li>
                  <li><strong>Can thiệp mềm:</strong> Mời các học sinh có liên quan hòa giải dưới góc độ giáo dục hành vi.</li>
                  <li><strong>Khép hồ sơ:</strong> Khi học sinh đã lấy lại tâm lý thăng bằng và không có tình trạng bắt nạt xảy ra tiếp theo.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Yêu cầu hỗ trợ học sinh (Student requests) */}
      {activeTab === 'SUPPORT_REQS' && (
        <div className="space-y-6 animate-fadeIn" id="support-reqs-tab-content">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-950">Hòm Thư Yêu Cầu Giúp Đỡ Tâm Sự Từ Học Sinh</h3>
                <p className="text-xs text-gray-400">Các yêu cầu gửi trực tiếp từ học sinh bấm nút &quot;Tôi cần hỗ trợ&quot; dũng cảm chia sẻ.</p>
              </div>
              <span className="text-xs bg-orange-50 border border-orange-100 text-orange-600 px-3 py-1 font-bold rounded-full">
                Tổng cộng: {supportRequests.length} yêu cầu trợ giúp
              </span>
            </div>

            {supportRequests.length === 0 ? (
              <div className="py-20 text-center text-gray-400 text-sm">Chưa có học sinh gửi yêu cầu hỗ trợ tâm tư trực tiếp.</div>
            ) : (
              <div className="space-y-4">
                {supportRequests.map((req) => {
                  const isEditingSupport = editingSupportId === req.id;

                  return (
                    <div 
                      key={req.id} 
                      className={`p-6 rounded-2xl border transition-all space-y-4 ${
                        req.status === 'PENDING' 
                          ? 'bg-orange-50/10 border-orange-100/90 shadow-sm shadow-orange-50/50' 
                          : req.status === 'RECEIVED'
                          ? 'bg-blue-50/10 border-blue-100'
                          : 'bg-gray-50 border-gray-200 opacity-80'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-150">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl p-2 bg-white border border-gray-150 rounded-xl leading-none">
                            {req.status === 'PENDING' ? '🚨' : req.status === 'RECEIVED' ? '💬' : '✅'}
                          </span>
                          <div>
                            <strong className="text-sm font-bold text-gray-900 block">{req.studentId} &bull; Lớp {req.studentClass}</strong>
                            <span className="text-[10px] text-gray-400 font-mono">{new Date(req.date).toLocaleString('vi-VN')}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 text-[10px] font-black rounded-lg border uppercase tracking-wider ${
                            req.status === 'PENDING' 
                              ? 'bg-rose-100 text-rose-700 border-rose-200 animate-pulse' 
                              : req.status === 'RECEIVED'
                              ? 'bg-blue-100 text-blue-700 border-blue-200'
                              : 'bg-emerald-100 text-emerald-700 border-emerald-200'
                          }`}>
                            {req.status === 'PENDING' ? 'Mới nhận khẩn' : req.status === 'RECEIVED' ? 'Đã tiếp nhận' : 'Đã hỗ trợ xong'}
                          </span>
                        </div>
                      </div>

                      {/* Msg text */}
                      <div className="space-y-1.5 text-xs">
                        <span className="font-bold text-gray-700 block">Lời nhắn gửi của học sinh:</span>
                        <p className="bg-white border border-gray-100 p-4 rounded-xl leading-relaxed font-medium text-gray-800 text-sm shadow-inner italic">
                          &ldquo; {req.message} &rdquo;
                        </p>
                      </div>

                      {/* Contact pref */}
                      <div className="text-xs text-gray-500 font-medium">
                        📍 <strong>Yêu cầu liên hệ an toàn:</strong> {req.contactMethod}
                      </div>

                      {/* Control bar */}
                      <div className="flex gap-2 justify-end pt-1">
                        {req.status === 'PENDING' && (
                          <button
                            onClick={() => onUpdateSupportStatus(req.id, 'RECEIVED')}
                            className="px-4 py-2 border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl active:scale-95 transition-all text-center"
                          >
                            Xác nhận tiếp nhận xử lý kín
                          </button>
                        )}
                        {req.status !== 'RESOLVED' ? (
                          <button
                            onClick={() => onUpdateSupportStatus(req.id, 'RESOLVED')}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl active:scale-95 shadow-md shadow-emerald-100 transition-all text-center flex items-center justify-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                            Đánh dấu đã hoàn thành tư vấn
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateSupportStatus(req.id, 'PENDING')}
                            className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-500 text-xs font-bold rounded-xl active:scale-95 transition-all text-center"
                          >
                            Hoàn tác về Chờ xử lý
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Logs / Data Grid view */}
      {activeTab === 'LOGS' && (
        <div className="space-y-6 animate-fadeIn" id="logs-tab-content">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-950">Nhật Ký Khảo Sát Tự Động (Google Sheets Simulation)</h3>
                <p className="text-xs text-gray-400">Xem toàn bộ bảng lưu vết học tập, tính toán điểm nguy cơ.</p>
              </div>

              {/* Filters control block */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-1.5 bg-gray-50 p-1.5 rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-400 pl-1">Lớp:</span>
                  <select
                    value={selectedClassFilter}
                    onChange={(e) => setSelectedClassFilter(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1 font-medium text-gray-700 text-xs cursor-pointer focus:outline-none"
                  >
                    {classesList.map(c => (
                      <option key={c} value={c}>{c === 'ALL' ? 'Tất cả lớp' : `Lớp ${c}`}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5 bg-gray-50 p-1.5 rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-400 pl-1">Nguy cơ:</span>
                  <select
                    value={selectedRiskFilter}
                    onChange={(e) => setSelectedRiskFilter(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1 font-medium text-gray-700 text-xs cursor-pointer focus:outline-none"
                  >
                    <option value="ALL">Tất cả mức</option>
                    <option value="SAFE">🟢 An toàn</option>
                    <option value="CONCERN">🟡 Cần quan tâm</option>
                    <option value="HIGH_RISK">🔴 Nguy cơ cao</option>
                  </select>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Tìm mã học sinh..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-gray-800 placeholder-gray-400 focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Simulated Data Sheets list */}
            {filteredSurveys.length === 0 ? (
              <div className="py-20 text-center text-gray-400 text-sm">Không tìm thấy bản khảo sát nào khớp với bộ lọc trên.</div>
            ) : (
              <div className="overflow-x-auto border border-gray-150 rounded-2xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-150 font-bold text-gray-600 block sm:table-row">
                      <th className="p-4 block sm:table-cell">Mã học sinh</th>
                      <th className="p-4 block sm:table-cell">Lớp</th>
                      <th className="p-4 block sm:table-cell">Ngày giờ nộp</th>
                      <th className="p-4 block sm:table-cell text-center">Tổng điểm thực tế</th>
                      <th className="p-4 block sm:table-cell text-center">Điểm AI quy đổi</th>
                      <th className="p-4 block sm:table-cell text-center">Phân loại</th>
                      <th className="p-4 block sm:table-cell text-right">Chi tiết câu trả lời</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredSurveys.map((sv) => (
                      <tr key={sv.id} className="hover:bg-gray-50/40 transition-colors block sm:table-row py-3 sm:py-0 border-b border-gray-100 sm:border-none">
                        <td className="p-4 font-extrabold text-gray-900 block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2">Mã HS:</span>
                          {sv.studentId}
                        </td>
                        <td className="p-4 font-bold text-gray-700 block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2">Lớp:</span>
                          {sv.studentClass}
                        </td>
                        <td className="p-4 text-gray-400 font-mono block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2">Ngày:</span>
                          {new Date(sv.date).toLocaleString('vi-VN')}
                        </td>
                        <td className="p-4 text-center font-bold text-gray-700 block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2 text-left">Điểm tuyệt đối:</span>
                          {sv.totalScore} / 24 <span className="text-[10px] text-gray-400 font-normal">pts</span>
                        </td>
                        <td className="p-4 text-center block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2 text-left">Điểm quy đổi:</span>
                          <strong className="text-sm font-black text-gray-950 font-mono">{sv.riskScore}</strong> / 20
                        </td>
                        <td className="p-4 text-center block sm:table-cell">
                          <span className="sm:hidden font-bold text-gray-400 mr-2 text-left">Phân loại:</span>
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${
                            sv.riskLevel === 'SAFE' 
                              ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                              : sv.riskLevel === 'CONCERN'
                              ? 'bg-amber-50 border-amber-100 text-amber-600'
                              : 'bg-rose-50 border-rose-100 text-rose-600'
                          }`}>
                            {sv.riskLevel === 'SAFE' ? 'An toàn' : sv.riskLevel === 'CONCERN' ? 'Quan tâm' : 'Nguy cơ cao'}
                          </span>
                        </td>
                        <td className="p-4 text-right block sm:table-cell">
                          {/* Semicolon separated visual matrix */}
                          <div className="flex gap-1 justify-end flex-wrap">
                            {sv.answers.map((score, qIdx) => (
                              <span 
                                key={qIdx} 
                                title={`C${qIdx+1}: ${score} điểm`}
                                className={`w-5 h-5 rounded-md flex items-center justify-center font-mono font-bold text-[10px] cursor-help border ${
                                  score === 0 
                                    ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                                    : score === 1
                                    ? 'bg-blue-50 border-blue-100 text-blue-600'
                                    : score === 2
                                    ? 'bg-amber-50 border-amber-100 text-amber-600'
                                    : 'bg-rose-50 border-rose-100 text-rose-600'
                                }`}
                              >
                                {score}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            <div className="flex justify-between items-center bg-gray-50 rounded-2xl p-4.5 text-xs text-gray-500">
              <p>💡 Đang hiển thị <strong>{filteredSurveys.length}</strong> trong tổng số <strong>{totalCount}</strong> bản ghi khảo sát học sinh.</p>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> An toàn
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Cần quan tâm
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Nguy cơ cao
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

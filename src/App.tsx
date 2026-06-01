import { useState, useEffect } from 'react';
import { 
  Shield, Users, PhoneCall, FileText, CheckCircle, 
  HelpCircle, Sparkles, BookOpen, Heart, Landmark 
} from 'lucide-react';
import { SurveyResponse, SupportRequest, TeacherAlert } from './types';
import { INITIAL_SURVEYS, INITIAL_SUPPORT_REQUESTS, INITIAL_ALERTS } from './data/seedData';
import StudentHome from './components/StudentHome';
import SurveyForm from './components/SurveyForm';
import SurveyResult from './components/SurveyResult';
import SupportForm from './components/SupportForm';
import SupportResources from './components/SupportResources';
import TeacherDashboard from './components/TeacherDashboard';

export default function App() {
  // Try loading from localStorage, otherwise use seed data
  const [surveys, setSurveys] = useState<SurveyResponse[]>(() => {
    const saved = localStorage.getItem('safeschool_surveys');
    return saved ? JSON.parse(saved) : INITIAL_SURVEYS;
  });

  const [alerts, setAlerts] = useState<TeacherAlert[]>(() => {
    const saved = localStorage.getItem('safeschool_alerts');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>(() => {
    const saved = localStorage.getItem('safeschool_requests');
    return saved ? JSON.parse(saved) : INITIAL_SUPPORT_REQUESTS;
  });

  // Current system role: 'STUDENT' or 'TEACHER'
  const [currentRole, setCurrentRole] = useState<'STUDENT' | 'TEACHER'>('STUDENT');
  
  // Student view screen: 'HOME' | 'SURVEY_FORM' | 'SURVEY_RESULT' | 'SUPPORT_FORM' | 'RESOURCES'
  const [studentScreen, setStudentScreen] = useState<'HOME' | 'SURVEY_FORM' | 'SURVEY_RESULT' | 'SUPPORT_FORM' | 'RESOURCES'>('HOME');
  
  // Holds the result of the newly submitted survey for displaying
  const [latestSurveyResponse, setLatestSurveyResponse] = useState<SurveyResponse | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('safeschool_surveys', JSON.stringify(surveys));
  }, [surveys]);

  useEffect(() => {
    localStorage.setItem('safeschool_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('safeschool_requests', JSON.stringify(supportRequests));
  }, [supportRequests]);

  // Handle student survey submit
  const handleSurveySubmit = (newResponseData: Omit<SurveyResponse, 'id' | 'date'>) => {
    const newResponse: SurveyResponse = {
      ...newResponseData,
      id: `s-${Date.now()}`,
      date: new Date().toISOString()
    };

    // Update survey list
    setSurveys(prev => [newResponse, ...prev]);
    setLatestSurveyResponse(newResponse);

    // Screen 4: Automatic alerts trigger (when score is >= 14, i.e., High Risk)
    if (newResponse.riskLevel === 'HIGH_RISK') {
      const newAlert: TeacherAlert = {
        id: `alt-${Date.now()}`,
        studentId: newResponse.studentId,
        studentClass: newResponse.studentClass,
        riskScore: newResponse.riskScore,
        date: newResponse.date,
        emailSent: true,
        status: 'MONITORING',
        notes: `Hệ thống tự động phát hiện ca Nguy Cơ Cao (${newResponse.riskScore}/20). Đã gửi Email SMTP khẩn cấp cho GVCN lớp ${newResponse.studentClass}.`
      };
      setAlerts(prev => [newAlert, ...prev]);
    }

    // Advance to results page
    setStudentScreen('SURVEY_RESULT');
  };

  // Handle support requests dispatch
  const handleSupportRequestSubmit = (newReqData: Omit<SupportRequest, 'id' | 'date' | 'status'>) => {
    const newRequest: SupportRequest = {
      ...newReqData,
      id: `req-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'PENDING'
    };
    setSupportRequests(prev => [newRequest, ...prev]);
  };

  // Update Alert status from Teacher console
  const handleUpdateAlertStatus = (alertId: string, status: 'MONITORING' | 'RESOLVED', notes?: string) => {
    setAlerts(prev => prev.map(al => {
      if (al.id === alertId) {
        return { ...al, status, notes };
      }
      return al;
    }));
  };

  // Update Support Request status from Teacher / Admin
  const handleUpdateSupportStatus = (requestId: string, status: 'PENDING' | 'RECEIVED' | 'RESOLVED') => {
    setSupportRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, status };
      }
      return req;
    }));
  };

  // Reset demo state
  const handleClearData = () => {
    if (window.confirm("Thầy Cô có chắc chắn muốn xóa dữ liệu dùng thử để nhập mới từ đầu không?")) {
      setSurveys(INITIAL_SURVEYS);
      setAlerts(INITIAL_ALERTS);
      setSupportRequests(INITIAL_SUPPORT_REQUESTS);
      setLatestSurveyResponse(null);
      setStudentScreen('HOME');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans flex flex-col justify-between" id="app-root-container">
      {/* Dynamic Global Top Header */}
      <header className="bg-white border-b border-gray-150 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => {
              setStudentScreen('HOME');
              setCurrentRole('STUDENT');
            }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-200 group-hover:scale-105 transition-all">
              <Shield className="w-5.5 h-5.5 fill-blue-100/10 text-white" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black tracking-wider text-blue-900 block font-sans">SAFE SCHOOL AI</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block sm:inline-block leading-none">Phòng ngừa bạo lực học đường</span>
            </div>
          </div>

          {/* Student quick navigation tabs */}
          {currentRole === 'STUDENT' && (
            <div className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-bold">
              <button 
                onClick={() => setStudentScreen('HOME')}
                className={`py-1.5 transition-all relative ${
                  studentScreen === 'HOME' 
                    ? 'text-blue-600 font-extrabold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Trang chủ
              </button>
              <button 
                onClick={() => setStudentScreen('SURVEY_FORM')}
                className={`py-1.5 transition-all relative ${
                  studentScreen === 'SURVEY_FORM' 
                    ? 'text-blue-600 font-extrabold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Khảo sát an toàn
              </button>
              <button 
                onClick={() => setStudentScreen('RESOURCES')}
                className={`py-1.5 transition-all relative flex items-center gap-1 ${
                  studentScreen === 'RESOURCES' 
                    ? 'text-indigo-600 font-extrabold' 
                    : 'text-gray-500 hover:text-indigo-900'
                }`}
              >
                Tài nguyên Hỗ trợ
                {studentScreen !== 'RESOURCES' && <span className="w-1.5 h-1.5 rounded-full bg-orange-500 block animate-pulse" />}
              </button>
              <button 
                onClick={() => setStudentScreen('SUPPORT_FORM')}
                className={`py-1.5 transition-all relative ${
                  studentScreen === 'SUPPORT_FORM' 
                    ? 'text-blue-600 font-extrabold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Trợ giúp khẩn
              </button>
            </div>
          )}

          {/* Quick instructions indicator for testing */}
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 border border-sky-100 rounded-xl text-teal-850 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse block" />
            <span>Thử nộp Khảo Sát để xem báo cáo nhảy số Realtime!</span>
          </div>

          {/* Role selector (User Switcher) */}
          <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
            <button
              onClick={() => {
                setCurrentRole('STUDENT');
                setStudentScreen('HOME');
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                currentRole === 'STUDENT'
                  ? 'bg-white text-blue-700 shadow-md ring-1 ring-black/5'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              id="switch-role-student"
            >
              🎓 Học sinh
            </button>
            <button
              onClick={() => setCurrentRole('TEACHER')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                currentRole === 'TEACHER'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              id="switch-role-teacher"
            >
              👩‍🏫 Giáo viên
              {alerts.filter(a => a.status === 'MONITORING').length > 0 && (
                <span className="w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full inline-block animate-ping" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body viewports */}
      <main className="flex-1 py-8 md:py-12 bg-slate-50/50">
        {currentRole === 'STUDENT' ? (
          /* --- Student Persona Portals --- */
          <div>
            {studentScreen === 'HOME' && (
              <StudentHome
                onStartSurvey={() => setStudentScreen('SURVEY_FORM')}
                onViewSupport={() => setStudentScreen('SUPPORT_FORM')}
                onContactCounselor={() => setStudentScreen('SUPPORT_FORM')}
                onViewResources={() => setStudentScreen('RESOURCES')}
                totalSurveysCount={surveys.length}
              />
            )}

            {studentScreen === 'SURVEY_FORM' && (
              <SurveyForm
                onBack={() => setStudentScreen('HOME')}
                onSubmit={handleSurveySubmit}
              />
            )}

            {studentScreen === 'SURVEY_RESULT' && latestSurveyResponse && (
              <SurveyResult
                response={latestSurveyResponse}
                onGoHome={() => setStudentScreen('HOME')}
                onGoSupport={() => setStudentScreen('SUPPORT_FORM')}
              />
            )}

            {studentScreen === 'SUPPORT_FORM' && (
              <SupportForm
                onBack={() => setStudentScreen('HOME')}
                onSubmitSupportRequest={handleSupportRequestSubmit}
              />
            )}

            {studentScreen === 'RESOURCES' && (
              <SupportResources
                onBack={() => setStudentScreen('HOME')}
                onGoToSupportForm={() => setStudentScreen('SUPPORT_FORM')}
              />
            )}
          </div>
        ) : (
          /* --- Teacher / School Admin dashboard console --- */
          <div className="max-w-7xl mx-auto px-4">
            <TeacherDashboard
              surveys={surveys}
              alerts={alerts}
              supportRequests={supportRequests}
              onUpdateAlertStatus={handleUpdateAlertStatus}
              onUpdateSupportStatus={handleUpdateSupportStatus}
              onClearData={handleClearData}
            />
          </div>
        )}
      </main>

      {/* Modern, supportive school footer */}
      <footer className="bg-white border-t border-gray-150 py-8 text-center text-xs text-gray-400 space-y-3 px-4">
        <p className="font-extrabold text-gray-500 uppercase tracking-widest text-[10px]">
          🏫 Trường THCS Safe School AI – Không Gian Học Đường Thân Thiện &amp; An Toàn
        </p>
        <p className="max-w-2xl mx-auto leading-relaxed text-[11px]">
          Địa chỉ: Số 10 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội &bull; Hotline Liên hệ tư vấn: <strong>0243.999.888</strong> &bull; Email tư vấn: <strong>hotro@safeschool.edu.vn</strong>
        </p>
        <p className="text-[10px] text-gray-400">
          Phát triển bởi Safe School Giáo Dục Học Đường &copy; {new Date().getFullYear()}. Bản quyền bảo lưu.
        </p>
      </footer>
    </div>
  );
}

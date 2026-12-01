import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import PublicNavbar from './components/PublicNavbar';
import Footer from './components/Footer';
import DashboardLayout from './components/DashboardLayout';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/public/Home';
import About from './pages/public/About';
import HowItWorks from './pages/public/HowItWorks';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';
import StaticContentPage from './pages/public/StaticContentPage';
import Prevention from './pages/public/Prevention';
import Guidelines from './pages/public/Guidelines';
import Privacy from './pages/public/Privacy';
import Terms from './pages/public/Terms';
import Cookies from './pages/public/Cookies';

// Lazy load Citizen pages
const CitizenDashboard = lazy(() => import('./pages/citizen/Dashboard'));
const ReportComplaint = lazy(() => import('./pages/citizen/ReportComplaint'));
const MyComplaints = lazy(() => import('./pages/citizen/MyComplaints'));
const ComplaintDetails = lazy(() => import('./pages/citizen/ComplaintDetails'));
const AIRiskMap = lazy(() => import('./pages/citizen/AIRiskMap'));
const ImageDetector = lazy(() => import('./pages/citizen/ImageDetector'));
const ChatbotPage = lazy(() => import('./pages/citizen/Chatbot'));
const Leaderboard = lazy(() => import('./pages/citizen/Leaderboard'));

// Lazy load Officer pages
const OfficerDashboard = lazy(() => import('./pages/officer/Dashboard'));
const AssignedComplaints = lazy(() => import('./pages/officer/AssignedComplaints'));
const InspectionForm = lazy(() => import('./pages/officer/InspectionForm'));
const PriorityList = lazy(() => import('./pages/officer/PriorityList'));
const RiskMapPage = lazy(() => import('./pages/officer/RiskMapPage'));
const InspectionHistory = lazy(() => import('./pages/officer/InspectionHistory'));
const RouteOptimizer = lazy(() => import('./pages/officer/RouteOptimizer'));
const AINotifications = lazy(() => import('./pages/officer/AINotifications'));
const OfficerManageEmployees = lazy(() => import('./pages/officer/ManageEmployees'));

// Lazy load Admin pages
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const ManageCitizens = lazy(() => import('./pages/admin/ManageCitizens'));
const ManageOfficers = lazy(() => import('./pages/admin/ManageOfficers'));
const ManageWards = lazy(() => import('./pages/admin/ManageWards'));
const ComplaintManagement = lazy(() => import('./pages/admin/ComplaintManagement'));
const HotspotManagement = lazy(() => import('./pages/admin/HotspotManagement'));
const Analytics = lazy(() => import('./pages/admin/Analytics'));
const AIAnalytics = lazy(() => import('./pages/admin/AIAnalytics'));
const AIReportSummary = lazy(() => import('./pages/admin/AIReportSummary'));
const HotspotPredictor = lazy(() => import('./pages/admin/HotspotPredictor'));
const ManageManagers = lazy(() => import('./pages/admin/ManageManagers'));

const GlobalNotifications = lazy(() => import('./pages/common/GlobalNotifications'));
const Settings = lazy(() => import('./pages/common/Settings'));
const Profile = lazy(() => import('./pages/common/Profile'));

// Lazy load Manager pages
const ManagerDashboard = lazy(() => import('./pages/manager/Dashboard'));
const ManagerComplaints = lazy(() => import('./pages/manager/Complaints'));
const ManagerManageOfficers = lazy(() => import('./pages/manager/ManageOfficers'));
const ManagerAISummary = lazy(() => import('./pages/manager/AISummary'));

// Lazy load Employee pages
const EmployeeDashboard = lazy(() => import('./pages/employee/Dashboard'));
const EmployeeComplaints = lazy(() => import('./pages/employee/AssignedComplaints'));
const EmployeeResolutionForm = lazy(() => import('./pages/employee/ResolutionForm'));

function PublicLayout({ children }) {
  return (
    <>
      <PublicNavbar />
      <div className="animate__animated animate__fadeIn" style={{ animationDuration: '0.4s' }}>
        {children}
      </div>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={3000} />
      <Suspense fallback={<div className="d-flex justify-content-center align-items-center vh-100"><div className="spinner-border text-primary"></div></div>}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/how-it-works" element={<PublicLayout><HowItWorks /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
          <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
          <Route path="/forgot-password" element={<PublicLayout><ForgotPassword /></PublicLayout>} />
          <Route path="/reset-password" element={<PublicLayout><ResetPassword /></PublicLayout>} />
          <Route path="/reset-password/:token" element={<PublicLayout><ResetPassword /></PublicLayout>} />
          
          {/* Footer Info Pages */}
          <Route path="/prevention" element={<PublicLayout><Prevention /></PublicLayout>} />
          <Route path="/guidelines" element={<PublicLayout><Guidelines /></PublicLayout>} />
          <Route path="/privacy" element={<PublicLayout><Privacy /></PublicLayout>} />
          <Route path="/terms" element={<PublicLayout><Terms /></PublicLayout>} />
          <Route path="/cookies" element={<PublicLayout><Cookies /></PublicLayout>} />

          {/* Citizen */}
          <Route path="/citizen" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><CitizenDashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/report" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><ReportComplaint /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/complaints" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><MyComplaints /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/complaints/:id" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><ComplaintDetails /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/notifications" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><GlobalNotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/profile" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><Profile /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/settings" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><Settings /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/ai-risk-map" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><AIRiskMap /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/image-detector" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><ImageDetector /></DashboardLayout></ProtectedRoute>} />
          <Route path="/citizen/chatbot" element={<ProtectedRoute allowedRoles={['citizen']}><DashboardLayout role="citizen"><ChatbotPage /></DashboardLayout></ProtectedRoute>} />

          {/* Officer */}
          <Route path="/officer" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><OfficerDashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/assigned" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><AssignedComplaints /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/inspect/:id" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><InspectionForm /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/priority" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><PriorityList /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/map" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><RiskMapPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/inspections" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><InspectionHistory /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/notifications" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><GlobalNotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/profile" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><Profile /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/settings" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><Settings /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/route-optimizer" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><RouteOptimizer /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/ai-notifications" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><AINotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/officer/employees" element={<ProtectedRoute allowedRoles={['officer']}><DashboardLayout role="officer"><OfficerManageEmployees /></DashboardLayout></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><AdminDashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/citizens" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><ManageCitizens /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/managers" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><ManageManagers /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/wards" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><ManageWards /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><ComplaintManagement /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/hotspots" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><HotspotManagement /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><Analytics /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ai-analytics" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><AIAnalytics /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/regional-ai-reports" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><AIReportSummary /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ai-summary" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><AIReportSummary /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ai-hotspots" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><HotspotPredictor /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/notifications" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><GlobalNotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><Settings /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/profile" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><Profile /></DashboardLayout></ProtectedRoute>} />

          {/* Manager */}
          <Route path="/manager" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><ManagerDashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/complaints" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><ManagerComplaints /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/officers" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><ManagerManageOfficers /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/ai-summary" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><ManagerAISummary /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/notifications" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><GlobalNotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/profile" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><Profile /></DashboardLayout></ProtectedRoute>} />
          <Route path="/manager/settings" element={<ProtectedRoute allowedRoles={['manager']}><DashboardLayout role="manager"><Settings /></DashboardLayout></ProtectedRoute>} />

          {/* Employee */}
          <Route path="/employee" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><EmployeeDashboard /></DashboardLayout></ProtectedRoute>} />
          <Route path="/employee/assigned" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><EmployeeComplaints /></DashboardLayout></ProtectedRoute>} />
          <Route path="/employee/resolve/:id" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><EmployeeResolutionForm /></DashboardLayout></ProtectedRoute>} />
          <Route path="/employee/notifications" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><GlobalNotifications /></DashboardLayout></ProtectedRoute>} />
          <Route path="/employee/profile" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><Profile /></DashboardLayout></ProtectedRoute>} />
          <Route path="/employee/settings" element={<ProtectedRoute allowedRoles={['employee']}><DashboardLayout role="employee"><Settings /></DashboardLayout></ProtectedRoute>} />

          <Route path="*" element={<PublicLayout><Home /></PublicLayout>} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'

import Splash from './pages/Splash'
import Login from './pages/Login'
import Register from './pages/Register'
import RegisterSuccess from './pages/RegisterSuccess'
import RiskQuestionnaire from './pages/RiskQuestionnaire'
import RiskResult from './pages/RiskResult'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import AddAsset from './pages/AddAsset'
import AddTransaction from './pages/AddTransaction'
import SourceOfFunds from './pages/SourceOfFunds'
import CashFlow from './pages/CashFlow'
import Recommendations from './pages/Recommendations'
import RecommendationDetail from './pages/RecommendationDetail'
import Goals from './pages/Goals'
import Report from './pages/Report'
import Simulation from './pages/Simulation'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Help from './pages/Help'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-success" element={<RegisterSuccess />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/risk-questionnaire" element={<RiskQuestionnaire />} />
          <Route path="/risk-result" element={<RiskResult />} />
          <Route path="/home" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/add-asset" element={<AddAsset />} />
          <Route path="/add-transaction" element={<AddTransaction />} />
          <Route path="/source-of-funds" element={<SourceOfFunds />} />
          <Route path="/cash-flow" element={<CashFlow />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/recommendations/:id" element={<RecommendationDetail />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/report" element={<Report />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/help" element={<Help />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

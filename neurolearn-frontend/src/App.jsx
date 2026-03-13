import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import LessonLab from './pages/LessonLab'
import StudyBuddy from './pages/StudyBuddy'
import FocusMode from './pages/FocusMode'
import DyslexiaTools from './pages/DyslexiaTools'
import Analytics from './pages/Analytics'
import CognitiveProfileDemo from './components/CognitiveProfileDemo'
import LoginPage from './pages/LoginPage'

export default function App() {
  return (
    <div className="noise">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/lesson-lab" element={<LessonLab />} />
        <Route path="/dashboard/study-buddy" element={<StudyBuddy />} />
        <Route path="/dashboard/focus-mode" element={<FocusMode />} />
        <Route path="/dashboard/dyslexia-tools" element={<DyslexiaTools />} />
        <Route path="/dashboard/analytics" element={<Analytics />} />
        <Route path="/profile-demo" element={<CognitiveProfileDemo standalone />} />
      </Routes>
    </div>
  )
}

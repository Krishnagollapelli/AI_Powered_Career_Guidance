'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Brain, Calendar, FileText, Target, Map, Sparkles } from 'lucide-react'
import RoadmapVisualizer from '../../components/RoadmapVisualizer'

export default function RoadmapPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedDomain, setSelectedDomain] = useState('')
  const [currentUser, setCurrentUser] = useState(null)
  const [userAnalysis, setUserAnalysis] = useState(null)
  const [resumeAnalysis, setResumeAnalysis] = useState(null)
  const [skillGapData, setSkillGapData] = useState(null)
  const [onboardingData, setOnboardingData] = useState(null)
  const [performanceData, setPerformanceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Get domain from URL query param
    const domainParam = searchParams.get('domain')
    
    // 2. Load storage data
    const storedUser = localStorage.getItem('currentUser')
    const storedOnboarding = localStorage.getItem('onboardingData')
    const storedSkillGap = localStorage.getItem('skillGapAnalysis')
    const storedResume = localStorage.getItem('resumeAnalysis')
    const storedAssessment = localStorage.getItem('assessmentResults')
    const storedPerformance = localStorage.getItem('performanceData')

    if (storedUser) setCurrentUser(JSON.parse(storedUser))
    if (storedOnboarding) setOnboardingData(JSON.parse(storedOnboarding))
    if (storedSkillGap) setSkillGapData(JSON.parse(storedSkillGap))
    if (storedResume) setResumeAnalysis(JSON.parse(storedResume))
    if (storedAssessment) setUserAnalysis(JSON.parse(storedAssessment))
    if (storedPerformance) setPerformanceData(JSON.parse(storedPerformance))

    // 3. Determine active domain
    let activeDomain = domainParam || ''
    if (!activeDomain) {
      // Fallback hierarchy matching the dashboard
      const assessment = storedAssessment ? JSON.parse(storedAssessment) : null
      const onboarding = storedOnboarding ? JSON.parse(storedOnboarding) : null
      const resume = storedResume ? JSON.parse(storedResume) : null
      const skillGap = storedSkillGap ? JSON.parse(storedSkillGap) : null

      if (assessment?.domain || assessment?.analysis?.domain) {
        activeDomain = assessment.domain || assessment.analysis.domain
      } else if (onboarding?.domain) {
        activeDomain = onboarding.domain
      } else if (resume?.domain || resume?.analysis?.domain) {
        activeDomain = resume.domain || resume.analysis.domain
      } else if (skillGap?.domain || skillGap?.analysis?.domain) {
        activeDomain = skillGap.domain || skillGap.analysis.domain
      }
    }

    setSelectedDomain(activeDomain || 'engineering')
    setLoading(false)
  }, [searchParams])

  const getDomainDisplayName = (domain) => {
    const domainMapping = {
      'engineering': 'Software Engineering',
      'software engineering': 'Software Engineering',
      'medicine': 'Healthcare & Medicine',
      'commerce': 'Business & Commerce',
      'arts': 'Creative Arts & Design',
      'science': 'Science & Research'
    }
    return domainMapping[domain?.toLowerCase()] || domain || 'Career Development'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Brain className="animate-spin text-blue-600 mx-auto mb-4" size={48} />
          <p className="text-gray-600 font-medium">Loading your personalized roadmap...</p>
        </div>
      </div>
    )
  }

  const displayName = getDomainDisplayName(selectedDomain)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back navigation */}
        <button
          onClick={() => router.push('/dashboard')}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 shadow-sm">
                <Sparkles size={16} className="text-blue-600 animate-pulse" />
                AI-Powered Career Navigator
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{displayName}</span> Roadmap
              </h1>
              <p className="text-gray-600 text-lg max-w-2xl">
                A customized step-by-step career path optimized for your learning style and professional goals. Click any phase to view details, milestones, and learning resources.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 md:self-start">
              {userAnalysis?.analysis?.mindsetType && (
                <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3.5 py-1.5 rounded-xl text-sm font-semibold border border-blue-100 shadow-sm">
                  <Brain size={16} />
                  {userAnalysis.analysis.mindsetType} Mindset
                </div>
              )}
              {resumeAnalysis?.analysis?.experienceLevel && (
                <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3.5 py-1.5 rounded-xl text-sm font-semibold border border-green-100 shadow-sm">
                  <FileText size={16} />
                  {resumeAnalysis.analysis.experienceLevel} Level
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Roadmap Visualizer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100"
        >
          <RoadmapVisualizer
            domain={selectedDomain}
            userAnalysis={userAnalysis}
            resumeAnalysis={resumeAnalysis}
            skillGapData={skillGapData}
            currentPhase={performanceData?.learningPath?.currentPhase || 1}
          />
        </motion.div>
      </div>
    </div>
  )
}

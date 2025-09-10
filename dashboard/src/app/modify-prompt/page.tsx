"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Edit, Save, X } from "lucide-react"
import { useRouter } from 'next/navigation'

export default function ModifyPromptPage() {
  const router = useRouter()
  const [prompts, setPrompts] = React.useState<{
    analysisPrompt: string;
    analysisTextPrompt: string;
  } | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [editingAnalysis, setEditingAnalysis] = React.useState(false)
  const [editingSummary, setEditingSummary] = React.useState(false)
  const [editedAnalysisPrompt, setEditedAnalysisPrompt] = React.useState("")
  const [editedSummaryPrompt, setEditedSummaryPrompt] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  // Load mock prompts for demonstration
  const loadMockPrompts = React.useCallback(() => {
    setLoading(true)
    
    // Simulate loading delay
    setTimeout(() => {
      const mockAnalysisPrompt = `You are an expert TikTok content analyst. Analyze the provided TikTok video and provide comprehensive insights.

Focus Areas:

1. CONTENT QUALITY
   - Visual appeal and production value
   - Audio quality and music selection
   - Editing techniques and pacing
   - Overall professional presentation

2. ENGAGEMENT FACTORS
   - Hook effectiveness (first 3 seconds)
   - Storytelling and narrative flow
   - Call-to-action implementation
   - Community interaction potential

3. TREND ANALYSIS
   - Use of trending sounds and hashtags
   - Participation in viral challenges
   - Adaptation of popular formats
   - Timing relevance

4. BRAND CONSISTENCY
   - Visual identity maintenance
   - Voice and personality consistency
   - Content theme alignment
   - Target audience appeal

5. PERFORMANCE METRICS
   - Predicted engagement rates
   - Viral potential assessment
   - Audience retention factors
   - Share-ability quotient

6. OPTIMIZATION RECOMMENDATIONS
   - Specific improvement suggestions
   - Content strategy adjustments
   - Hashtag and caption optimization
   - Best posting time recommendations

Provide actionable, specific feedback that helps creators improve their content strategy and maximize engagement.`

      setPrompts({
        analysisPrompt: mockAnalysisPrompt,
        analysisTextPrompt: ''
      })
      setError(null)
      setLoading(false)
    }, 500)
  }, [])

  // Load mock prompts on component mount
  React.useEffect(() => {
    loadMockPrompts()
  }, [loadMockPrompts])

  // Mock save function for demonstration
  const savePrompt = async (field: 'analysis_prompt', value: string) => {
    try {
      setSaving(true)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update local state
      setPrompts(prev => prev ? {
        ...prev,
        [field === 'analysis_prompt' ? 'analysisPrompt' : 'analysisTextPrompt']: value
      } : null)

      // Reset editing state
      if (field === 'analysis_prompt') {
        setEditingAnalysis(false)
      } else {
        setEditingSummary(false)
      }

      alert('Prompt saved successfully! (Demo mode - changes not persisted)')
    } catch (err) {
      console.error('Error saving prompt:', err)
      alert(`Error saving prompt: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setSaving(false)
    }
  }

  const handleEditAnalysis = () => {
    setEditedAnalysisPrompt(prompts?.analysisPrompt || '')
    setEditingAnalysis(true)
  }

  const handleEditSummary = () => {
    setEditedSummaryPrompt(prompts?.analysisTextPrompt || '')
    setEditingSummary(true)
  }

  const handleCancelEdit = (type: 'analysis' | 'summary') => {
    if (type === 'analysis') {
      setEditingAnalysis(false)
      setEditedAnalysisPrompt('')
    } else {
      setEditingSummary(false)
      setEditedSummaryPrompt('')
    }
  }

  const handleGoBack = () => {
    router.push('/')
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={handleGoBack}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Modify Prompt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Explanation Text */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800 leading-relaxed">
                The individual tiktok analysis prompt is used to analyse every tiktok video. Creator-specific prompts can be customized on individual creator pages.
              </p>
              <p className="text-xs text-blue-600 mt-2 font-medium">
                (Changes occur after next cron run)
              </p>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Loading prompts...</p>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center py-8">
                <p className="text-red-500">{error}</p>
                <Button 
                  onClick={loadMockPrompts} 
                  variant="outline" 
                  className="mt-4"
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Prompts Display */}
            {prompts && !loading && !error && (
              <div className="space-y-8">
                {/* Individual TikTok Analysis Prompt */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Individual TikTok Analysis
                    </h2>
                    {!editingAnalysis && (
                      <Button
                        onClick={handleEditAnalysis}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Edit className="h-4 w-4" />
                        Edit
                      </Button>
                    )}
                  </div>
                  
                  {editingAnalysis ? (
                    <div className="space-y-3">
                      <Textarea
                        value={editedAnalysisPrompt}
                        onChange={(e) => setEditedAnalysisPrompt(e.target.value)}
                        className="min-h-[200px] font-mono text-sm"
                        placeholder="Enter the individual TikTok analysis prompt..."
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => savePrompt('analysis_prompt', editedAnalysisPrompt)}
                          disabled={saving}
                          className="gap-2"
                        >
                          <Save className="h-4 w-4" />
                          {saving ? 'Saving...' : 'Save Changes'}
                        </Button>
                        <Button
                          onClick={() => handleCancelEdit('analysis')}
                          variant="outline"
                          className="gap-2"
                        >
                          <X className="h-4 w-4" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gray-50 border rounded-lg p-4">
                      <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono leading-relaxed">
                        {prompts.analysisPrompt || 'No prompt available'}
                      </pre>
                    </div>
                  )}
                </div>

              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

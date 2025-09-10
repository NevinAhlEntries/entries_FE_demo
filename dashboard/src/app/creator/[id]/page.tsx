"use client"

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Edit, Save, X } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

interface CreatorData {
  creator: string
  total_views: number
  MTD_views: number
  MTD_likes: number
  analysis_text: string
  app_visible_rate: number
  demo_clear_rate: number
  go_deeper_rate: number
  enthusiasm_rate: number
  mtd_payout: number
  total_payout: number
  notes: string
}

interface BarChartData {
  category: string
  value: number
}

// Mock creators data for demonstration
const mockCreatorsData = [
  {
    creator: 'sarah_creates',
    total_views: 1250000,
    MTD_views: 85000,
    MTD_likes: 12500,
    analysis_text: `CONTENT PERFORMANCE ANALYSIS

Overall Performance: Exceptional
Sarah's content demonstrates outstanding engagement rates with consistent viral potential. Her authentic storytelling approach resonates strongly with her target demographic.

Key Strengths:
• Hook effectiveness: 92% retention in first 3 seconds
• Visual consistency: Brand-aligned aesthetic across all content
• Engagement quality: High comment-to-view ratio indicating active community
• Trend adaptation: Successfully incorporates trending sounds while maintaining authenticity

Areas for Growth:
• Post timing: Consider peak audience hours for maximum reach
• Cross-platform promotion: Leverage other social media for content amplification
• Collaboration opportunities: Partner content shows 40% higher engagement

Recommendations:
1. Continue current content strategy with minor timing adjustments
2. Explore educational content series for audience retention
3. Implement user-generated content campaigns for community building`,
    app_visible_rate: 87.5,
    demo_clear_rate: 92.3,
    go_deeper_rate: 78.9,
    enthusiasm_rate: 85.6,
    mtd_payout: 2850,
    total_payout: 15400,
    notes: 'Top performer this month. Excellent engagement rates and consistent content quality. Consider for premium brand partnerships.'
  },
  {
    creator: 'tech_mike',
    total_views: 980000,
    MTD_views: 67000,
    MTD_likes: 9800,
    analysis_text: `TECHNICAL CONTENT ANALYSIS

Performance Summary: Strong
Mike's tech-focused content shows solid performance with room for improvement in broader audience appeal.

Content Strengths:
• Technical accuracy: 98% factual content with expert-level insights
• Educational value: High information density per video
• Production quality: Professional setup and clear audio
• Niche authority: Established credibility in tech community

Growth Opportunities:
• Accessibility: Simplify complex topics for broader appeal
• Trending integration: More timely content around tech news
• Visual engagement: Increase use of graphics and demonstrations
• Community interaction: More Q&A and response videos

Metrics Analysis:
- Average watch time: 68% (above platform average)
- Share rate: 12% (excellent for educational content)
- Comment sentiment: 89% positive

Next Steps:
1. Create beginner-friendly content series
2. Increase posting frequency during tech events
3. Develop signature visual style for brand recognition`,
    app_visible_rate: 75.2,
    demo_clear_rate: 88.1,
    go_deeper_rate: 82.4,
    enthusiasm_rate: 71.3,
    mtd_payout: 2200,
    total_payout: 12100,
    notes: 'Solid technical content creator. Strong in niche but needs broader appeal for scaling.'
  },
  {
    creator: 'lifestyle_emma',
    total_views: 750000,
    MTD_views: 52000,
    MTD_likes: 7500,
    analysis_text: `LIFESTYLE CONTENT EVALUATION

Performance Overview: Good with Growth Potential
Emma's lifestyle content shows consistent engagement but needs strategic pivots for viral growth.

Content Analysis:
• Aesthetic appeal: High-quality visuals with cohesive branding
• Relatability factor: Strong connection with target demographic
• Content variety: Good mix of daily life, tips, and inspiration
• Authenticity: Genuine personality shines through content

Improvement Areas:
• Hook optimization: First 3 seconds need more compelling openings
• Trend participation: Limited engagement with viral challenges
• Call-to-action usage: Underutilizing audience engagement prompts
• Content timing: Posting schedule not aligned with peak activity

Audience Insights:
- Primary demographic: Women 18-34
- Peak engagement: Evening hours (6-9 PM)
- Most popular content: Morning routine and self-care tips
- Least engaging: Product reviews and sponsored content

Recommendations:
1. Develop signature morning routine series
2. Participate in trending lifestyle challenges
3. Create interactive content (polls, Q&As)
4. Optimize posting schedule for target audience`,
    app_visible_rate: 68.7,
    demo_clear_rate: 74.5,
    go_deeper_rate: 69.2,
    enthusiasm_rate: 76.8,
    mtd_payout: 1750,
    total_payout: 9200,
    notes: 'Good lifestyle content but needs more viral elements. Focus on trending topics and better hooks.'
  },
  {
    creator: 'fitness_alex',
    total_views: 650000,
    MTD_views: 45000,
    MTD_likes: 6200,
    analysis_text: `FITNESS CONTENT PERFORMANCE REVIEW

Overall Assessment: Steady Growth Trajectory
Alex's fitness content maintains consistent quality with strong educational value.

Strength Areas:
• Exercise demonstrations: Clear, safe, and effective instruction
• Motivational content: Inspiring transformation stories
• Community building: Active engagement with followers
• Consistency: Regular posting schedule maintained

Development Opportunities:
• Content diversity: Expand beyond basic workouts
• Trending audio: Incorporate popular sounds and music
• Before/after showcases: More transformation content
• Collaboration potential: Partner with other fitness creators

Engagement Metrics:
- Save rate: 18% (excellent for fitness content)
- Share rate: 8% (room for improvement)
- Comment engagement: 15% response rate
- Video completion: 72% average

Content Performance by Type:
1. Workout tutorials: Highest engagement
2. Motivation posts: Strong emotional response
3. Nutrition tips: Moderate performance
4. Equipment reviews: Lower engagement

Strategic Recommendations:
1. Create workout challenge series
2. Feature client transformations regularly
3. Develop quick fitness tips format
4. Increase use of trending fitness sounds`,
    app_visible_rate: 72.3,
    demo_clear_rate: 79.6,
    go_deeper_rate: 71.8,
    enthusiasm_rate: 74.2,
    mtd_payout: 1520,
    total_payout: 7800,
    notes: 'Solid fitness creator with good educational content. Needs more viral elements and trend participation.'
  },
  {
    creator: 'food_blogger',
    total_views: 580000,
    MTD_views: 38000,
    MTD_likes: 5400,
    analysis_text: `FOOD CONTENT ANALYSIS

Performance Status: Moderate Success
Food content shows good recipe engagement but lacks viral potential.

Content Highlights:
• Recipe clarity: Easy-to-follow cooking instructions
• Visual appeal: Appetizing food photography
• Ingredient accessibility: Uses common, affordable ingredients
• Cultural diversity: Good variety in cuisine types

Improvement Focus Areas:
• Speed optimization: Faster-paced recipe videos needed
• Trending participation: Limited engagement with food trends
• Storytelling: Add personal narratives to recipes
• Interactive elements: More taste tests and reactions

Audience Behavior:
- Peak viewing: Dinner time hours (5-7 PM)
- Most saved content: Quick meal recipes
- Highest engagement: Comfort food content
- Seasonal trends: Holiday recipes perform best

Content Performance Breakdown:
• Quick recipes (under 60 seconds): 85% completion rate
• Traditional cooking videos: 45% completion rate
• Food reviews: 62% completion rate
• Ingredient spotlights: 38% completion rate

Growth Strategy:
1. Focus on trending recipe challenges
2. Create signature quick meal series
3. Add more personality and storytelling
4. Collaborate with other food creators`,
    app_visible_rate: 64.1,
    demo_clear_rate: 71.2,
    go_deeper_rate: 66.7,
    enthusiasm_rate: 69.4,
    mtd_payout: 1280,
    total_payout: 6900,
    notes: 'Good recipe content but needs faster pacing and more trend participation for growth.'
  },
  {
    creator: 'travel_jake',
    total_views: 420000,
    MTD_views: 28000,
    MTD_likes: 4100,
    analysis_text: `TRAVEL CONTENT EVALUATION

Current Status: Niche Success with Growth Potential
Travel content resonates well with adventure-seeking audience but limited by posting frequency.

Content Strengths:
• Destination showcases: Stunning visual content
• Budget travel tips: Valuable practical information
• Cultural insights: Authentic local experiences shared
• Adventure documentation: Engaging storytelling

Growth Limitations:
• Posting consistency: Irregular upload schedule
• Seasonal dependency: Content tied to travel seasons
• Equipment constraints: Some technical quality issues
• Limited trending: Minimal use of viral travel trends

Audience Demographics:
- Age range: 22-35 years old
- Interest: Adventure and budget travel
- Engagement peak: Weekend evenings
- Geographic spread: Global audience

Content Type Performance:
1. Destination reveals: Highest viral potential
2. Travel hacks: Most saved content
3. Cultural experiences: Strong engagement
4. Travel vlogs: Moderate performance

Recommendations:
1. Establish consistent posting schedule
2. Create travel planning content series
3. Partner with tourism boards for content
4. Develop signature travel tip format`,
    app_visible_rate: 59.8,
    demo_clear_rate: 68.3,
    go_deeper_rate: 63.5,
    enthusiasm_rate: 71.9,
    mtd_payout: 950,
    total_payout: 5200,
    notes: 'Great travel content but inconsistent posting. Needs more regular content and trend participation.'
  },
  {
    creator: 'art_creative',
    total_views: 350000,
    MTD_views: 22000,
    MTD_likes: 3200,
    analysis_text: `CREATIVE ART CONTENT ANALYSIS

Performance Review: Niche Excellence
Art content shows strong engagement within creative community but limited mainstream appeal.

Creative Strengths:
• Artistic skill: High-quality artwork and techniques
• Process documentation: Satisfying creation timelapses
• Educational value: Clear technique explanations
• Unique style: Distinctive artistic voice

Expansion Opportunities:
• Broader appeal: Make art more accessible to general audience
• Trending formats: Adapt popular video styles to art content
• Interactive content: More art challenges and tutorials
• Community engagement: Feature follower artwork

Audience Analysis:
- Core demographic: Art enthusiasts and creators
- Engagement type: High-quality comments and saves
- Peak activity: Evening creative hours
- Content preference: Process videos over finished pieces

Performance by Content Type:
• Time-lapse creation: 78% completion rate
• Art tutorials: 65% completion rate
• Finished artwork showcases: 42% completion rate
• Art supply reviews: 35% completion rate

Growth Strategies:
1. Create beginner-friendly art challenges
2. Participate in art trends and challenges
3. Develop quick art tip series
4. Feature community artwork regularly`,
    app_visible_rate: 56.4,
    demo_clear_rate: 64.7,
    go_deeper_rate: 61.2,
    enthusiasm_rate: 68.3,
    mtd_payout: 720,
    total_payout: 4100,
    notes: 'Excellent artistic content but very niche. Needs broader appeal strategies for growth.'
  },
  {
    creator: 'music_beats',
    total_views: 280000,
    MTD_views: 18000,
    MTD_likes: 2800,
    analysis_text: `MUSIC CONTENT PERFORMANCE ANALYSIS

Current Assessment: Creative Potential with Technical Challenges
Music content shows artistic merit but faces platform algorithm challenges.

Musical Strengths:
• Original compositions: Unique sound and style
• Production quality: Professional audio mixing
• Creative process: Behind-the-scenes content
• Genre versatility: Multiple music styles explored

Platform Challenges:
• Copyright concerns: Limited use of popular sounds
• Discovery issues: Music content harder to find organically
• Engagement patterns: Different from typical TikTok content
• Trend adaptation: Difficulty incorporating viral elements

Audience Insights:
- Music enthusiasts and creators
- Higher engagement on original compositions
- Strong international audience
- Peak listening: Late evening hours

Content Strategy Analysis:
1. Original beats: Best performing content
2. Music tutorials: Educational value appreciated
3. Collaboration covers: Moderate success
4. Music production tips: Niche but valuable

Optimization Recommendations:
1. Create more original trending sounds
2. Collaborate with popular creators for music
3. Develop music challenge series
4. Focus on beat-making tutorials for creators`,
    app_visible_rate: 52.7,
    demo_clear_rate: 59.1,
    go_deeper_rate: 57.8,
    enthusiasm_rate: 64.5,
    mtd_payout: 580,
    total_payout: 3400,
    notes: 'Good music content but faces platform discovery challenges. Focus on creating viral sounds and collaborations.'
  }
]

// Default data structure for bar chart
const getPerformanceData = (creatorIndex: number): BarChartData[] => {
  const performanceDataSets = [
    [{ category: "Shadowban", value: 5 }, { category: "Hook Failure", value: 8 }, { category: "Content Issue", value: 3 }, { category: "Engagement", value: 15 }, { category: "Gold", value: 69 }],
    [{ category: "Shadowban", value: 12 }, { category: "Hook Failure", value: 15 }, { category: "Content Issue", value: 8 }, { category: "Engagement", value: 25 }, { category: "Gold", value: 40 }],
    [{ category: "Shadowban", value: 18 }, { category: "Hook Failure", value: 22 }, { category: "Content Issue", value: 12 }, { category: "Engagement", value: 28 }, { category: "Gold", value: 20 }],
    [{ category: "Shadowban", value: 10 }, { category: "Hook Failure", value: 18 }, { category: "Content Issue", value: 15 }, { category: "Engagement", value: 32 }, { category: "Gold", value: 25 }],
    [{ category: "Shadowban", value: 15 }, { category: "Hook Failure", value: 25 }, { category: "Content Issue", value: 20 }, { category: "Engagement", value: 22 }, { category: "Gold", value: 18 }],
    [{ category: "Shadowban", value: 22 }, { category: "Hook Failure", value: 28 }, { category: "Content Issue", value: 18 }, { category: "Engagement", value: 20 }, { category: "Gold", value: 12 }],
    [{ category: "Shadowban", value: 25 }, { category: "Hook Failure", value: 30 }, { category: "Content Issue", value: 25 }, { category: "Engagement", value: 15 }, { category: "Gold", value: 5 }],
    [{ category: "Shadowban", value: 30 }, { category: "Hook Failure", value: 35 }, { category: "Content Issue", value: 20 }, { category: "Engagement", value: 12 }, { category: "Gold", value: 3 }]
  ]
  return performanceDataSets[creatorIndex] || performanceDataSets[0]
}

const chartConfig = {
  value: {
    label: "Score",
    color: "hsl(221 83% 53%)", // Better blue color (more vibrant)
  },
} satisfies ChartConfig

// Generate TikTok profile URL dynamically
const getTikTokProfileUrl = (username: string): string => {
  return `https://www.tiktok.com/@${username}`
}

// Component to format AI analysis text with better readability
const FormattedAnalysis = ({ text }: { text: string }) => {
  // Split text into paragraphs and format
  const formatText = (rawText: string) => {
    const paragraphs = rawText.split('\n').filter(p => p.trim().length > 0)
    
    return paragraphs.map((paragraph, index) => {
      const trimmed = paragraph.trim()
      
      // Check if it's a header (starts with capital letters and ends with colon or is short)
      if (trimmed.match(/^[A-Z][^.!?]*:$/) || (trimmed.length < 50 && trimmed.match(/^[A-Z][A-Z\s]+$/))) {
        return (
          <h3 key={index} className="text-lg font-semibold text-blue-800 mt-6 mb-3 first:mt-0">
            {trimmed.replace(':', '')}
          </h3>
        )
      }
      
      // Check if it's a bullet point or numbered list
      if (trimmed.match(/^[-•*]\s/) || trimmed.match(/^\d+\.\s/)) {
        return (
          <div key={index} className="flex items-start gap-3 mb-2">
            <span className="text-blue-600 mt-1">•</span>
            <span className="text-gray-700 leading-relaxed">{trimmed.replace(/^[-•*]\s|^\d+\.\s/, '')}</span>
          </div>
        )
      }
      
      // Check if it contains metrics or numbers (highlight them)
      const highlightMetrics = (text: string) => {
        return text.replace(/(\d+(?:,\d{3})*(?:\.\d+)?%?|\$\d+(?:,\d{3})*(?:\.\d{2})?)/g, 
          '<span class="font-semibold text-blue-700 bg-blue-50 px-1 rounded">$1</span>')
      }
      
      // Regular paragraph
      return (
        <p 
          key={index} 
          className="text-gray-700 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: highlightMetrics(trimmed) }}
        />
      )
    })
  }

  return (
    <div className="space-y-2">
      {formatText(text)}
    </div>
  )
}

export default function CreatorDetail() {
  const params = useParams()
  const router = useRouter()
  const creatorId = params.id as string
  const [creatorData, setCreatorData] = useState<CreatorData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingNotes, setEditingNotes] = useState(false)
  const [editedNotes, setEditedNotes] = useState("")
  const [savingNotes, setSavingNotes] = useState(false)
  
  // Custom prompt section state
  const [customPrompt, setCustomPrompt] = useState("")
  const [editingPrompt, setEditingPrompt] = useState(false)
  const [editedPrompt, setEditedPrompt] = useState("")
  const [savingPrompt, setSavingPrompt] = useState(false)
  
  // Bar chart data state
  const [performanceData, setPerformanceData] = useState<BarChartData[]>([
    { category: "Shadowban", value: 0 },
    { category: "Hook Failure", value: 0 },
    { category: "Content Issue", value: 0 },
    { category: "Engagement", value: 0 },
    { category: "Gold", value: 0 },
  ])

  useEffect(() => {
    const loadMockCreatorData = () => {
      setLoading(true)
      
      // Simulate loading delay
      setTimeout(() => {
        try {
          // Get the creator by index (creatorId - 1 since it's 1-based)
          const creatorIndex = parseInt(creatorId) - 1
          const creator = mockCreatorsData[creatorIndex]
          
          if (creator) {
            const creatorWithData = {
              ...creator,
              mtd_payout: creator.mtd_payout,
              total_payout: creator.total_payout,
              notes: creator.notes
            };
            
            // Set mock custom prompt
            const mockPrompt = `You are analyzing TikTok content for ${creator.creator}. Focus on:

1. Content Quality Assessment
   - Visual appeal and production value
   - Audio quality and music selection
   - Editing techniques and pacing

2. Engagement Analysis
   - Hook effectiveness in first 3 seconds
   - Call-to-action implementation
   - Community interaction quality

3. Trend Participation
   - Use of trending sounds and hashtags
   - Participation in viral challenges
   - Adaptation of popular formats

4. Brand Consistency
   - Visual identity maintenance
   - Voice and personality consistency
   - Content theme alignment

5. Growth Opportunities
   - Identify content gaps
   - Suggest collaboration opportunities
   - Recommend optimization strategies

Provide specific, actionable feedback for ${creator.creator}'s content strategy.`;
            
            setCustomPrompt(mockPrompt);
            setEditedPrompt(mockPrompt);
            
            // Set the bar chart data based on creator index
            setPerformanceData(getPerformanceData(creatorIndex));
            
            setCreatorData(creatorWithData)
          } else {
            setError('Creator not found')
          }
        } catch (err) {
          console.error('Error loading creator data:', err)
          setError('Failed to load creator data')
        } finally {
          setLoading(false)
        }
      }, 500) // Simulate loading delay
    }

    loadMockCreatorData()
  }, [creatorId])

  // Mock save notes function for demo
  const saveNotes = async () => {
    if (!creatorData) return

    try {
      setSavingNotes(true)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update local state
      setCreatorData(prev => prev ? { ...prev, notes: editedNotes } : null)
      setEditingNotes(false)
      alert('Notes saved successfully! (Demo mode - changes not persisted)')

    } catch (err) {
      console.error('Error saving notes:', err)
      alert(`Error saving notes: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setSavingNotes(false)
    }
  }

  const handleEditNotes = () => {
    setEditedNotes(creatorData?.notes || '')
    setEditingNotes(true)
  }

  const handleCancelEdit = () => {
    setEditingNotes(false)
    setEditedNotes('')
  }

  // Custom prompt section handlers
  const handleEditPrompt = () => {
    setEditedPrompt(customPrompt)
    setEditingPrompt(true)
  }

  const savePrompt = async () => {
    if (!creatorData) return
    
    setSavingPrompt(true)
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update local state
      setCustomPrompt(editedPrompt)
      setEditingPrompt(false)
      alert('Custom prompt saved successfully! (Demo mode - changes not persisted)')

    } catch (err) {
      console.error('Error saving prompt:', err)
      alert(`Error saving prompt: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setSavingPrompt(false)
    }
  }

  const handleCancelPromptEdit = () => {
    setEditingPrompt(false)
    setEditedPrompt(customPrompt)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  if (error || !creatorData) {
    return (
      <div className="min-h-screen bg-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center text-red-600">{error || 'Creator not found'}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>

        {/* Creator Username Header */}
        <h1 className="text-4xl font-bold text-black mb-8 text-center">
          {creatorData.creator}
        </h1>
        
        {/* Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1: Profile Links */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-900">
                Profile Links
              </CardTitle>
              <CardDescription>
                Social media profiles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {loading ? (
                  <div className="text-sm text-gray-600">Loading...</div>
                ) : (
                  <>
                    {creatorData.creator ? (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.99z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">TikTok</div>
                          <a 
                            href={getTikTokProfileUrl(creatorData.creator)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            @{creatorData.creator}
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-600">No social profiles available</div>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Total Views */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-900">
                Total Views
              </CardTitle>
              <CardDescription>
                All-time total views
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {creatorData.total_views?.toLocaleString() || '0'}
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Total Payout */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-900">
                Total Payout
              </CardTitle>
              <CardDescription>
                Total earnings to date
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                ${creatorData.total_payout?.toLocaleString() || '0'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Horizontal Dividing Line */}
        <div className="border-t border-blue-200 my-12"></div>

        {/* Three Large Cards */}
        <div className="space-y-6">
          {/* Large Card 1 - Expanded for full analysis */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-blue-900">
                Qualitative Metrics
              </CardTitle>
              <CardDescription>
                AI-powered analysis and insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="text-gray-500">Loading analysis...</div>
                  </div>
                ) : creatorData.analysis_text ? (
                  <FormattedAnalysis text={creatorData.analysis_text} />
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-lg mb-2">📊</div>
                    <div>No analysis available</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics Bar Chart */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-blue-900">
                Performance Metrics
              </CardTitle>
              <CardDescription>
                Content performance analysis breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <BarChart
                  accessibilityLayer
                  data={performanceData}
                  margin={{
                    top: 20,
                    left: 12,
                    right: 12,
                  }}
                >
                  <defs>
                    <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(221 83% 53%)" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="hsl(221 83% 53%)" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    vertical={false} 
                    stroke="hsl(210 40% 95%)"
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="category"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "hsl(215 25% 27%)" }}
                    tickFormatter={(value) => value}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 11, fill: "hsl(215 25% 27%)" }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <ChartTooltip
                    cursor={{ fill: "hsl(210 40% 98%)" }}
                    content={<ChartTooltipContent 
                      hideLabel 
                      className="bg-white/95 backdrop-blur-sm border border-blue-200 shadow-lg"
                    />}
                  />
                  <Bar 
                    dataKey="value" 
                    fill="url(#colorBlue)" 
                    radius={[6, 6, 0, 0]}
                    stroke="hsl(221 83% 53%)"
                    strokeWidth={0.5}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Large Card 2 - Content Analysis with Data Table */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-blue-900">
                Content Analysis
              </CardTitle>
              <CardDescription>
                Performance metrics breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-gray-600">Loading metrics...</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">App Visible Rate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Demo Clear Rate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Go Deeper Rate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Enthusiasm Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-4 text-gray-600">
                          {creatorData.app_visible_rate ? `${creatorData.app_visible_rate.toFixed(1)}%` : 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {creatorData.demo_clear_rate ? `${creatorData.demo_clear_rate.toFixed(1)}%` : 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {creatorData.go_deeper_rate ? `${creatorData.go_deeper_rate.toFixed(1)}%` : 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {creatorData.enthusiasm_rate ? `${creatorData.enthusiasm_rate.toFixed(1)}%` : 'N/A'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Large Card 3 - Notes */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold text-blue-900">
                    Notes
                  </CardTitle>
                  <CardDescription>
                    Custom notes and observations
                  </CardDescription>
                </div>
                {!editingNotes && (
                  <Button
                    onClick={handleEditNotes}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {editingNotes ? (
                <div className="space-y-4">
                  <Textarea
                    value={editedNotes}
                    onChange={(e) => setEditedNotes(e.target.value)}
                    className="min-h-[150px] text-sm"
                    placeholder="Enter your notes about this creator..."
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={saveNotes}
                      disabled={savingNotes}
                      className="gap-2"
                    >
                      <Save className="h-4 w-4" />
                      {savingNotes ? 'Saving...' : 'Save Notes'}
                    </Button>
                    <Button
                      onClick={handleCancelEdit}
                      variant="outline"
                      className="gap-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600 text-sm leading-relaxed min-h-[100px] whitespace-pre-wrap">
                  {loading ? 'Loading notes...' : (creatorData.notes || 'No notes available. Click Edit to add notes.')}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Large Card 4 - Custom Prompt Section */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold text-blue-900">
                    Custom Prompt
                  </CardTitle>
                  <CardDescription>
                    Creator-specific AI analysis prompt
                  </CardDescription>
                </div>
                {!editingPrompt && (
                  <Button
                    onClick={handleEditPrompt}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {editingPrompt ? (
                <div className="space-y-4">
                  <Textarea
                    value={editedPrompt}
                    onChange={(e) => setEditedPrompt(e.target.value)}
                    className="min-h-[200px] text-sm font-mono"
                    placeholder="Enter the custom AI prompt for this creator..."
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={savePrompt}
                      disabled={savingPrompt}
                      className="gap-2"
                    >
                      <Save className="h-4 w-4" />
                      {savingPrompt ? 'Saving...' : 'Save Prompt'}
                    </Button>
                    <Button
                      onClick={handleCancelPromptEdit}
                      variant="outline"
                      className="gap-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600 text-sm leading-relaxed min-h-[100px] whitespace-pre-wrap font-mono bg-gray-50 p-4 rounded-md">
                  {customPrompt || 'No custom prompt set. Click Edit to create a custom prompt for this creator.'}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

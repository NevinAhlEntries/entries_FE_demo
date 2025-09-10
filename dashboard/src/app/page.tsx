"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { useRouter } from 'next/navigation'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartConfig = {
  total_views: {
    label: "Views",
    color: "#3b82f6",
  },
  cumulative_signups: {
    label: "Sign-ups",
    color: "#10b981",
  },
} satisfies ChartConfig

interface CombinedChartDataItem {
  date: string;
  total_views: number;
  cumulative_signups: number;
}

interface CreatorData {
  username: string;
  views: number;
  mtdViews: number;
  mtdLikes: number;
  mtdPayout: number;
  totalPayout: number;
}

function DashboardContent() {
  const [chartData, setChartData] = React.useState<CombinedChartDataItem[]>([])
  const [totalPayout, setTotalPayout] = React.useState<number>(0)
  const [creatorCount, setCreatorCount] = React.useState<number>(0)
  const [totalViews, setTotalViews] = React.useState<number>(0)
  const [creatorsData, setCreatorsData] = React.useState<CreatorData[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  // Mock data for demonstration
  const loadMockData = React.useCallback(() => {
    setLoading(true)
    
    // Simulate loading time
    setTimeout(() => {
      // Mock chart data
      const mockChartData: CombinedChartDataItem[] = [
        { date: '2025-01-01', total_views: 125000, cumulative_signups: 1200 },
        { date: '2025-01-02', total_views: 132000, cumulative_signups: 1350 },
        { date: '2025-01-03', total_views: 145000, cumulative_signups: 1450 },
        { date: '2025-01-04', total_views: 158000, cumulative_signups: 1580 },
        { date: '2025-01-05', total_views: 172000, cumulative_signups: 1720 },
        { date: '2025-01-06', total_views: 185000, cumulative_signups: 1850 },
        { date: '2025-01-07', total_views: 198000, cumulative_signups: 1980 },
        { date: '2025-01-08', total_views: 215000, cumulative_signups: 2150 },
        { date: '2025-01-09', total_views: 228000, cumulative_signups: 2280 },
        { date: '2025-01-10', total_views: 245000, cumulative_signups: 2450 }
      ]

      // Mock creators data
      const mockCreatorsData: CreatorData[] = [
        {
          username: 'sarah_creates',
          views: 1250000,
          mtdViews: 85000,
          mtdLikes: 12500,
          mtdPayout: 2850,
          totalPayout: 15400
        },
        {
          username: 'tech_mike',
          views: 980000,
          mtdViews: 67000,
          mtdLikes: 9800,
          mtdPayout: 2200,
          totalPayout: 12100
        },
        {
          username: 'lifestyle_emma',
          views: 750000,
          mtdViews: 52000,
          mtdLikes: 7500,
          mtdPayout: 1750,
          totalPayout: 9200
        },
        {
          username: 'fitness_alex',
          views: 650000,
          mtdViews: 45000,
          mtdLikes: 6200,
          mtdPayout: 1520,
          totalPayout: 7800
        },
        {
          username: 'food_blogger',
          views: 580000,
          mtdViews: 38000,
          mtdLikes: 5400,
          mtdPayout: 1280,
          totalPayout: 6900
        },
        {
          username: 'travel_jake',
          views: 420000,
          mtdViews: 28000,
          mtdLikes: 4100,
          mtdPayout: 950,
          totalPayout: 5200
        },
        {
          username: 'art_creative',
          views: 350000,
          mtdViews: 22000,
          mtdLikes: 3200,
          mtdPayout: 720,
          totalPayout: 4100
        },
        {
          username: 'music_beats',
          views: 280000,
          mtdViews: 18000,
          mtdLikes: 2800,
          mtdPayout: 580,
          totalPayout: 3400
        }
      ]

      // Calculate totals
      const mockTotalPayout = mockCreatorsData.reduce((sum, creator) => sum + creator.totalPayout, 0)
      const mockTotalViews = mockCreatorsData.reduce((sum, creator) => sum + creator.views, 0)
      const mockCreatorCount = mockCreatorsData.length

      setChartData(mockChartData)
      setTotalPayout(mockTotalPayout)
      setCreatorCount(mockCreatorCount)
      setTotalViews(mockTotalViews)
      setCreatorsData(mockCreatorsData)
      setError(null)
      setLoading(false)
    }, 800) // Simulate loading delay
  }, [])

  // Load mock data on component mount
  React.useEffect(() => {
    loadMockData()
  }, [loadMockData])

  const total = React.useMemo(() => {
    if (chartData.length === 0) return 0
    return chartData[chartData.length - 1]?.total_views || 0
  }, [chartData])

  const totalSignups = React.useMemo(() => {
    if (chartData.length === 0) return 0
    return chartData[chartData.length - 1]?.cumulative_signups || 0
  }, [chartData])

  if (loading) {
    return (
      <Card className="py-4 sm:py-0">
        <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
            <CardTitle>Live Analytics</CardTitle>
            <CardDescription>Loading real-time data...</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-2 sm:p-6">
          <div className="flex items-center justify-center h-[250px]">
            <div className="text-muted-foreground">Loading chart data...</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="py-4 sm:py-0">
        <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
            <CardTitle>Live Analytics</CardTitle>
            <CardDescription>Error loading data</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-2 sm:p-6">
          <div className="flex items-center justify-center h-[250px]">
            <div className="text-red-500">{error}</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div>
      <Card className="py-4 sm:py-0">
        <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
            <CardTitle>Live Analytics</CardTitle>
            <CardDescription>
              Views (updates every 12 hours) vs Sign-ups (updates every 12 hours)
            </CardDescription>
          </div>
          <div className="flex">
            <div className="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left sm:border-t-0 sm:px-8 sm:py-6 bg-muted/50">
              <span className="text-muted-foreground text-xs">
                Views / Sign-ups
              </span>
              <span className="text-lg leading-none font-bold sm:text-3xl">
                {total.toLocaleString()} / {totalSignups.toLocaleString()}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-2 sm:p-6">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[250px] w-full"
          >
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 50,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }}
              />
              <YAxis 
                yAxisId="left"
                orientation="left"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#3b82f6" }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#10b981" }}
                tickFormatter={(value) => value.toLocaleString()}
                domain={['dataMin', 'dataMax']}
                allowDecimals={false}
                ticks={(() => {
                  if (chartData.length === 0) return [];
                  const maxSignups = Math.max(...chartData.map(d => d.cumulative_signups));
                  const minSignups = Math.min(...chartData.map(d => d.cumulative_signups));
                  const range = maxSignups - minSignups;
                  const interval = Math.max(100, Math.ceil(range / 5 / 100) * 100);
                  const ticks = [];
                  for (let i = Math.floor(minSignups / interval) * interval; i <= maxSignups + interval; i += interval) {
                    if (i >= minSignups - interval && i <= maxSignups + interval) {
                      ticks.push(i);
                    }
                  }
                  return ticks;
                })()}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    className="w-[200px]"
                    labelFormatter={(value) => {
                      return new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    }}
                  />
                }
              />
              <Line
                yAxisId="left"
                dataKey="total_views"
                type="monotone"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                name="Views"
              />
              <Line
                yAxisId="right"
                dataKey="cumulative_signups"
                type="monotone"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                name="Sign-ups"
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <MetricBoxes totalPayout={totalPayout} creatorCount={creatorCount} totalViews={totalViews} loading={loading} />
      
      {/* Thin blue line separator */}
      <div className="w-full h-px bg-blue-500 mt-8 mb-6"></div>
      
      {/* Additional 7 creator cards in responsive grid */}
      <AdditionalMetrics creatorsData={creatorsData} loading={loading} />
    </div>
  )
}

function AdditionalMetrics({ creatorsData, loading }: { creatorsData: CreatorData[], loading: boolean }) {
  const router = useRouter();

  const handleCreatorClick = (creatorIndex: number) => {
    // Navigate to creator detail page (blank for now)
    router.push(`/creator/${creatorIndex + 1}`);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {creatorsData.map((creator, index) => {
        return (
          <Card 
            key={index} 
            className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => handleCreatorClick(index)}
          >
            <CardContent className="p-6">
              <div className="flex gap-4">
                {/* Profile Picture */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                    <div className="text-gray-400 text-sm">IMG</div>
                  </div>
                </div>
                
                {/* Creator Info and Metrics */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base text-gray-900 truncate mb-2">
                    {loading ? 'Loading...' : creator.username}
                  </h3>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      MTD views: <span className="font-medium">
                        {loading ? '-' : (creator?.mtdViews?.toLocaleString() || '0')}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      MTD payout: <span className="font-medium">
                        {loading ? '-' : `$${creator?.mtdPayout?.toLocaleString() || '0'}`}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      MTD likes: <span className="font-medium">
                        {loading ? '-' : (creator?.mtdLikes?.toLocaleString() || '0')}
                      </span>
                    </div>
                  </div>
                </div>
        </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  )
}

function MetricBoxes({ totalPayout, creatorCount, totalViews, loading }: { totalPayout: number, creatorCount: number, totalViews: number, loading: boolean }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Views
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? '-' : totalViews.toLocaleString()}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Payout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? '-' : `${totalPayout.toLocaleString()}`}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Number of Creators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? '-' : creatorCount.toLocaleString()}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function Page() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="w-full">
        <DashboardContent />
      </div>
    </div>
  )
}
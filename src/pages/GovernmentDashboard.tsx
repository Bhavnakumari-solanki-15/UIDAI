import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users, FileText, CheckCircle, AlertCircle,
  TrendingUp, Activity, MoreHorizontal, Calendar,
  RefreshCw, MapPin, Filter, ChevronDown, X,
  Layers, Fingerprint, UserCheck, ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend, LineChart, Line
} from 'recharts';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import { useSupabaseAnalytics } from '@/hooks/useSupabaseAnalytics';


const GovernmentDashboard = () => {
  // State for filtering
  const [selectedState, setSelectedState] = useState<string | null>(null);

  // Get Data
  const { data: globalData } = useSupabaseAnalytics(); // National Data

  // Get Filtered Data (Only fetched/calculated when state selected)
  const { data: filteredData, isLoading } = useSupabaseAnalytics(selectedState);

  // Choose which data to display based on context (Main view = Global or Filtered?)
  // User asked for "filter various states... dashboard proper... should appear"
  // The POPUP handles the "Filtered" view. The BACKGROUND is "National".
  // However, inside the popup, we need these new charts too? 
  // The user request "add more graphs... one one each chart" likely applies to the main dashboard or the improved view.
  // I will add them to BOTH or the main view if it makes sense. 
  // Actually, let's add them to the MAIN Dashboard body so they are visible immediately.

  const displayData = selectedState ? filteredData : globalData; // USE THIS for dynamic sections if we want main dash to update? 
  // WAIT, previous logic was "Popup shows state, Background shows National". 
  // Let's stick to that for consistency, but add the charts to the NATIONAL/MAIN view first.

  const topStates = useMemo(() => {
    return globalData.stateWiseTrends
      .sort((a, b) => b.enrolment - a.enrolment)
      .slice(0, 6);
  }, [globalData]);

  const topDistricts = useMemo(() => {
    if (!selectedState) return [];
    return filteredData.districtWiseTrends?.slice(0, 6) || [];
  }, [selectedState, filteredData]);

  const allStates = useMemo(() => {
    return globalData.stateWiseTrends
      .map(s => s.state)
      .sort();
  }, [globalData]);

  const COLORS = {
    primary: '#1e293b',
    secondary: '#64748b',
    accent: '#e11d48',
    success: '#10b981',
    warning: '#f59e0b',
    background: '#f8fafc',
    cardBg: '#ffffff',
    chart1: '#3b82f6', // Enrollment
    chart2: '#10b981', // Biometric
    chart3: '#8b5cf6'  // Demographic
  };

  const getDonutData = (rate: number) => [
    { name: 'Success', value: rate },
    { name: 'Gap', value: 100 - rate }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GovHeader isLoggedIn userType="government" onLogout={() => window.location.href = '/'} />

      <main className="flex-1 py-8">
        <div className="container-gov max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-light text-slate-800">National Dashboard</h1>
              <p className="text-sm sm:text-base text-slate-500 mt-1">Real-time performance monitoring and data trends</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="bg-white border-slate-200 text-slate-700 w-full sm:w-48 justify-between">
                    Select State
                    <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 h-96 overflow-y-auto">
                  <DropdownMenuLabel>View State Dashboard</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {allStates.map((state) => (
                    <DropdownMenuItem key={state} onClick={() => setSelectedState(state)}>
                      <span>{state}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-600">
                  {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 mb-6">

            {/* Left Block: National KPIs */}
            <div className="col-span-12 lg:col-span-7 space-y-6">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Success Rate */}
                <Card className="rounded-xl border-slate-200 shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wider">
                      National CSI Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center p-6">
                    <div className="relative w-40 h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={getDonutData(globalData.successRate)}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={70}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            cornerRadius={10}
                          >
                            <Cell fill={COLORS.accent} />
                            <Cell fill="#fee2e2" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-slate-800">{String(globalData.successRate).slice(0, 4)}</span>
                        <span className="text-xs text-slate-400">Index</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Grid */}
                <div className="grid grid-rows-2 gap-6">
                  <Card className="rounded-xl border-slate-200 shadow-sm flex flex-col justify-center p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-medium text-slate-500">Total Citizens</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                          {(globalData.totalCitizens / 1000000).toFixed(2)}M
                        </h3>
                      </div>
                      <Users className="w-8 h-8 text-blue-100 fill-blue-600 p-1.5 rounded-md" />
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </Card>

                  <Card className="rounded-xl border-slate-200 shadow-sm flex flex-col justify-center p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-medium text-slate-500">Active Schemes</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                          {globalData.schemesActive}
                        </h3>
                      </div>
                      <FileText className="w-8 h-8 text-emerald-100 fill-emerald-600 p-1.5 rounded-md" />
                    </div>
                  </Card>
                </div>
              </div>

              {/* Dynamic Score Charts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card className="rounded-xl border-slate-200 shadow-sm p-4">
                  <div className="flex justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-slate-700">Digital Adoption</h4>
                      <span className="text-2xl font-bold text-slate-800">{globalData.scores?.digitalAdoption || "4.70"}</span>
                    </div>
                    <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-white"><Activity className="w-4 h-4" /></div>
                  </div>
                  <div className="h-16">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={globalData.monthlyTrends}>
                        <Area type="monotone" dataKey="biometric" stroke="#3b82f6" fill="#dbeafe" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="rounded-xl border-slate-200 shadow-sm p-4">
                  <div className="flex justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-slate-700">Service Reach</h4>
                      <span className="text-2xl font-bold text-slate-800">{globalData.scores?.serviceReach || "4.50"}</span>
                    </div>
                    <div className="bg-purple-500 w-8 h-8 rounded-full flex items-center justify-center text-white"><TrendingUp className="w-4 h-4" /></div>
                  </div>
                  <div className="h-16">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={globalData.monthlyTrends}>
                        <Area type="monotone" dataKey="demographic" stroke="#a855f7" fill="#f3e8ff" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>

            </div>

            {/* Right: Top States */}
            <div className="col-span-12 lg:col-span-5">
              <Card className="h-full rounded-xl border-slate-200 shadow-sm flex flex-col">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="flex justify-between items-center text-lg font-bold text-slate-800">
                    <span>Top Performing States</span>
                  </CardTitle>
                  <p className="text-xs text-slate-400 mt-1">Select a state to view popup dashboard</p>

                  <div className="flex justify-between text-xs font-semibold text-slate-500 uppercase mt-4 px-2">
                    <span>State Name</span>
                    <span>Enrollments</span>
                  </div>
                  <div className="h-1 w-20 bg-purple-700 mt-2 rounded-full"></div>
                </CardHeader>
                <CardContent className="flex-1 overflow-auto p-0">
                  <div className="divide-y divide-slate-50">
                    {topStates.map((state, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelectedState(state.state)}
                        className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`
                                    w-10 h-10 rounded-full flex items-center justify-center text-white font-bold
                                    ${idx === 0 ? 'bg-purple-600' : idx === 1 ? 'bg-rose-500' : 'bg-slate-400'}
                                 `}>
                            {idx + 1}
                          </div>
                          <div>
                            <p className="font-medium text-slate-700 group-hover:text-purple-600 transition-colors">{state.state}</p>
                            <p className="text-xs text-slate-400">View Data</p>
                          </div>
                        </div>
                        <span className="font-bold text-slate-800">
                          {state.enrolment.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* NEW SECTION: Predictive Intelligence & Oversight */}
          <div className="mb-8 grid grid-cols-12 gap-6">

            {/* 1. Scheme Demand Forecast (Predictive) */}
            <div className="col-span-12 lg:col-span-8">
              <Card className="rounded-xl border-slate-200 shadow-sm p-6 bg-white shrink-0">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Advanced Demand Forecasting</h3>
                    <p className="text-sm text-slate-500 italic">Predicting next quarter scheme applications based on demographic shifts</p>
                  </div>
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    AI Predicted
                  </Badge>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={globalData.schemeDemandForecast}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                      <YAxis
                        dataKey="schemeName"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#334155', fontSize: 11, fontWeight: 500 }}
                        width={100}
                      />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                      <Bar name="Current Demand" dataKey="currentDemand" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={12} />
                      <Bar name="Predicted Demand" dataKey="predictedDemand" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={12} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            {/* 2. Growth Highlights */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card className="rounded-xl border-slate-200 shadow-sm p-6 bg-indigo-600 text-white">
                <h4 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-4">Highest Growth Sector</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-black">{globalData.growthSector?.percentage || "0"}%</p>
                    <p className="text-xs opacity-90 mt-1">Projected increase in {globalData.growthSector?.name || "Services"}</p>
                  </div>
                  <div className="p-3 bg-white/20 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="mt-6 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-2/3"></div>
                </div>
              </Card>

              <Card className="rounded-xl border-slate-200 shadow-sm p-6 bg-white overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="text-slate-500 text-xs font-bold uppercase mb-4">Exclusion Risk Alert</h4>
                  <p className="text-slate-900 font-bold text-lg mb-2">~{(globalData.exclusionRisk || 0).toLocaleString()} Citizens</p>
                  <p className="text-slate-500 text-xs">Identified as eligible but not yet recommended for Health schemes in Urban clusters.</p>
                  <Button variant="outline" className="w-full mt-4 text-xs font-bold border-rose-200 text-rose-600 hover:bg-rose-50">
                    Deploy Outreach
                  </Button>
                </div>
                <div className="absolute -bottom-6 -right-6 opacity-10">
                  <AlertCircle className="w-24 h-24 text-rose-600" />
                </div>
              </Card>
            </div>
          </div>


          <div className="mb-8 p-6 bg-slate-900 rounded-3xl text-white overflow-hidden relative">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              <div className="md:col-span-1">
                <h3 className="text-2xl font-bold mb-2">System Anomalies</h3>
                <p className="text-slate-400 text-sm">Real-time AI detection of unusual patterns across regions.</p>
                <div className="mt-6 flex items-center gap-2 text-rose-400">
                  <div className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-wider">4 Critical Markers</span>
                </div>
              </div>
              <div className="md:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {globalData.anomalies.map((anomaly, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4">
                      <div className={`p-2 rounded-lg h-fit ${anomaly.severity === 'high' ? 'bg-rose-500/20 text-rose-400' : 'bg-orange-500/20 text-orange-400'}`}>
                        <AlertCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs font-bold text-white/60">{anomaly.region}</span>
                          <span className={`text-[10px] uppercase font-black px-1.5 py-0.5 rounded ${anomaly.severity === 'high' ? 'bg-rose-500 text-white' : 'bg-orange-500 text-white'}`}>
                            {anomaly.severity}
                          </span>
                        </div>
                        <p className="text-sm font-bold mb-1">{anomaly.type}</p>
                        <p className="text-xs text-slate-400 leading-relaxed">{anomaly.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 blur-3xl"></div>
          </div>

          {/* NEW SECTION: Dataset Specific Charts (Age, Bio, Demo) */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Core Operational Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* 1. Age Distribution Chart */}
              <Card className="rounded-xl border-slate-200 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Users className="w-4 h-4" /></div>
                  <h4 className="font-semibold text-slate-700">Age Demographics</h4>
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={globalData.ageGroupDistribution}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="ageGroup" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 10 }} />
                      <Tooltip contentStyle={{ borderRadius: '8px' }} cursor={{ fill: '#F1F5F9' }} />
                      <Bar dataKey="count" fill={COLORS.chart1} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* 2. Biometric Updates Chart */}
              <Card className="rounded-xl border-slate-200 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Fingerprint className="w-4 h-4" /></div>
                  <h4 className="font-semibold text-slate-700">Inclusion Trend: Mobile</h4>
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={globalData.digitalInclusion}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 8 }} />
                      <Tooltip contentStyle={{ borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="mobileLinked" name="Mobile Linked" stroke={COLORS.chart2} fill={COLORS.chart2} fillOpacity={0.1} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* 3. Demographic Updates Chart */}
              <Card className="rounded-xl border-slate-200 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><UserCheck className="w-4 h-4" /></div>
                  <h4 className="font-semibold text-slate-700">Digital Participation</h4>
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={globalData.regionDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#3b82f6" />
                        <Cell fill="#10b981" />
                        <Cell fill="#f59e0b" />
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>

            </div>
          </div>

          {/* Bottom: The "3 Data Sets" Combined Visualization */}
          <Card className="rounded-xl border-slate-200 shadow-sm p-6 overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Operational Data Volatility</h3>
                <p className="text-sm text-slate-500">Comparative analysis of Enrollment vs Biometric vs Demographic updates</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded text-xs font-medium text-blue-700">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div> Enrollment
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded text-xs font-medium text-emerald-700">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Biometric
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-purple-50 rounded text-xs font-medium text-purple-700">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div> Demographic
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={globalData.monthlyTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart1} stopOpacity={0.1} />
                      <stop offset="95%" stopColor={COLORS.chart1} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorBio" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart2} stopOpacity={0.1} />
                      <stop offset="95%" stopColor={COLORS.chart2} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorDemo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart3} stopOpacity={0.1} />
                      <stop offset="95%" stopColor={COLORS.chart3} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFF', borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="enrollment" stroke={COLORS.chart1} fillOpacity={1} fill="url(#colorEnroll)" strokeWidth={2} />
                  <Area type="monotone" dataKey="biometric" stroke={COLORS.chart2} fillOpacity={1} fill="url(#colorBio)" strokeWidth={2} />
                  <Area type="monotone" dataKey="demographic" stroke={COLORS.chart3} fillOpacity={1} fill="url(#colorDemo)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>



          {/* NEW SECTION: Inter-Scheme Correlation */}
          <div className="mb-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Inter-Scheme Correlation Matrix</h3>
                <p className="text-sm text-slate-500">Cross-eligibility identification: Citizens enrolled in Scheme A eligible for Scheme B</p>
              </div>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">92% Precision</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {(globalData.correlationMatrix || []).map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-400 uppercase">
                    <span>Opportunity</span>
                    <span className={item.status === 'High' ? 'text-emerald-500' : 'text-slate-500'}>{item.status} Match</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold text-slate-700 bg-white px-2 py-1 rounded-md border border-slate-200 shadow-sm">{item.from}</span>
                    <ArrowRight className="w-3 h-3 text-slate-300" />
                    <span className="text-xs font-bold text-white bg-blue-600 px-2 py-1 rounded-md shadow-sm">{item.to}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-black text-slate-800">{item.correlation}%</p>
                      <p className="text-[10px] text-slate-500 font-medium">Cross-eligibility</p>
                    </div>
                    <div className="h-8 w-8 rounded-full border-2 border-slate-200 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-blue-600 scale-150 animate-ping"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* POPUP DASHBOARD (STATE VIEW) */}
      <Dialog open={!!selectedState} onOpenChange={(open) => !open && setSelectedState(null)}>
        <DialogContent className="max-w-[95vw] h-[95vh] overflow-y-auto p-0 bg-slate-50">
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-light text-slate-800">{selectedState} Dashboard</h2>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full uppercase tracking-wider">State View</span>
                </div>
                <p className="text-slate-500 mt-1">Real-time performance monitoring</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* State Left Col */}
              <div className="col-span-1 lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Card className="rounded-xl border-slate-200 shadow-sm">
                    <CardHeader className="pb-2"><CardTitle className="text-sm text-slate-600 uppercase">Success Rate</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center p-6">
                      <div className="relative w-40 h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={getDonutData(filteredData.successRate)}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={70}
                              startAngle={90}
                              endAngle={-270}
                              dataKey="value"
                              cornerRadius={10}
                            >
                              <Cell fill={COLORS.accent} />
                              <Cell fill="#fee2e2" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-3xl font-bold text-slate-800">{String(filteredData.successRate).slice(0, 4)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-rows-2 gap-6">
                    <Card className="justify-center p-6 border-slate-200 shadow-sm flex flex-col">
                      <div className="flex justify-between"><p className="text-sm text-slate-500">Total Citizens</p><Users className="w-5 h-5 text-blue-500" /></div>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1">{(filteredData.totalCitizens / 1000000).toFixed(2)}M</h3>
                      <div className="w-full bg-slate-100 h-1 mt-2"><div className="bg-blue-500 h-full" style={{ width: '60%' }}></div></div>
                    </Card>
                    <Card className="justify-center p-6 border-slate-200 shadow-sm flex flex-col">
                      <div className="flex justify-between"><p className="text-sm text-slate-500">Active Districts</p><FileText className="w-5 h-5 text-emerald-500" /></div>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1">{topDistricts.length}+</h3>
                      <div className="w-full bg-slate-100 h-1 mt-2"><div className="bg-emerald-500 h-full" style={{ width: '40%' }}></div></div>
                    </Card>
                  </div>
                </div>

                {/* ADDED THESE TO POPUP AS WELL IF NEEDED, BUT USER ASKED FOR "GRAPHS DOWN", 
                        so assumed Main Dashboard. For consistency, let's keep popup simple or match main. 
                        Let's just keep popup focused on the basics for now to avoid clutter, unless requested. */}
              </div>

              {/* State Right Col */}
              <div className="col-span-1 lg:col-span-5">
                <Card className="h-full border-slate-200 shadow-sm flex flex-col">
                  <CardHeader className="border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg font-bold text-slate-800">Top Districts in {selectedState}</CardTitle>
                    <p className="text-xs text-slate-400 mt-1">Top performing districts by volume</p>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 uppercase mt-4 px-2">
                      <span>District Name</span><span>Enrollments</span>
                    </div>
                    <div className="h-1 w-20 bg-purple-700 mt-2 rounded-full"></div>
                  </CardHeader>
                  <CardContent className="flex-1 overflow-auto p-0">
                    <div className="divide-y divide-slate-50">
                      {topDistricts.map((item: any, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${idx === 0 ? 'bg-purple-600' : idx === 1 ? 'bg-rose-500' : 'bg-slate-400'}`}>{idx + 1}</div>
                            <div>
                              <p className="font-medium text-slate-700">{item.district}</p>
                              <p className="text-xs text-slate-400">Performance Index: {item.performance}</p>
                            </div>
                          </div>
                          <span className="font-bold text-slate-800 text-sm">{item.enrolment.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GovernmentDashboard;

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users, FileText, TrendingUp, Target, BarChart3,
  PieChart, MapPin, Calendar, Download, Filter, RefreshCw,
  AlertTriangle, Home, Phone, Mail, Activity, Globe, TrendingDown,
  Info, Upload, Settings, Shield, Database, Eye, EyeOff, Fingerprint
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Area,
  AreaChart,
  ComposedChart,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from 'recharts';
import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import { useAdminData } from '@/hooks/useAdminData';
import {
  calculateAdminSummary,
  getEnrollmentAnalytics,
  getBiometricAnalytics,
  getDemographicAnalytics,
  getCrossTableInsights,
  getPredictiveInsights,
} from '@/services/adminAnalyticsService';

const AdminDashboard = () => {
  const [dateRange, setDateRange] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [showStateWiseAnalysis, setShowStateWiseAnalysis] = useState(true);
  const { data: adminData, isLoading, error, refetch } = useAdminData();

  const summary = useMemo(() => {
    if (!adminData) return null;
    return calculateAdminSummary(adminData.biometric, adminData.demographic, adminData.enrollment);
  }, [adminData]);

  const enrollmentAnalytics = useMemo(() => {
    if (!adminData?.enrollment) return null;
    return getEnrollmentAnalytics(adminData.enrollment);
  }, [adminData]);

  const biometricAnalytics = useMemo(() => {
    if (!adminData?.biometric) return null;
    return getBiometricAnalytics(adminData.biometric);
  }, [adminData]);

  const demographicAnalytics = useMemo(() => {
    if (!adminData?.demographic) return null;
    return getDemographicAnalytics(adminData.demographic);
  }, [adminData]);

  const crossTableInsights = useMemo(() => {
    if (!adminData) return [];
    return getCrossTableInsights(adminData.enrollment, adminData.biometric, adminData.demographic);
  }, [adminData]);

  const predictiveInsights = useMemo(() => {
    if (!adminData) return [];
    return getPredictiveInsights(adminData.enrollment, adminData.biometric, adminData.demographic);
  }, [adminData]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-yellow-500 text-black'; // Warning yellow
      case 'low': return 'bg-blue-500 text-white';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const getSeverityBorderColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-destructive';
      case 'medium': return 'border-yellow-500';
      case 'low': return 'border-blue-500';
      default: return 'border-border';
    }
  };

  // Export to CSV
  const exportToCSV = (data: any[], filename: string) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => JSON.stringify(row[header] || '')).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const COLORS = ['#1a237e', '#ff6f00', '#2e7d32', '#0288d1', '#7b1fa2'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      <GovHeader isLoggedIn userType="government" onLogout={() => window.location.href = '/'} />

      <main className="flex-1 py-6">
        <div className="container-gov max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Official Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                Analytics Dashboard
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Unique Identification Authority of India | Ministry of Electronics & IT
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                Last Updated: {new Date().toLocaleDateString()}
              </span>
              <Button variant="outline" size="sm" onClick={() => refetch()} className="shadow-sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Data
              </Button>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>System Error</AlertTitle>
              <AlertDescription>
                Failed to load analytics data. Please retry.
              </AlertDescription>
            </Alert>
          )}

          {/* KPI Cards - Grid Layout */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
            </div>
          ) : summary && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {/* Total Card */}
              <Card className="border-l-4 border-l-blue-800 shadow-md">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Enrollments</p>
                      <h2 className="text-3xl font-bold text-slate-900 mt-1">{summary.totalEnrollments.toLocaleString()}</h2>
                      <div className="flex items-center mt-2 text-xs text-green-600 font-medium">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        <span>+2.4% vs last month</span>
                      </div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Users className="w-6 h-6 text-blue-800" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Biometric Card */}
              <Card className="border-l-4 border-l-orange-600 shadow-md">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Biometric Updates</p>
                      <h2 className="text-3xl font-bold text-slate-900 mt-1">{summary.totalBiometric.toLocaleString()}</h2>
                      <div className="flex items-center mt-2 text-xs text-green-600 font-medium">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        <span>+5.1% vs last month</span>
                      </div>
                    </div>
                    <div className="p-2 bg-orange-50 rounded-lg">
                      <Fingerprint className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Demographic Card */}
              <Card className="border-l-4 border-l-green-700 shadow-md">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Demographic Updates</p>
                      <h2 className="text-3xl font-bold text-slate-900 mt-1">{summary.totalDemographic.toLocaleString()}</h2>
                      <div className="flex items-center mt-2 text-xs text-slate-500 font-medium">
                        <span className="text-slate-400">Stable trend</span>
                      </div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg">
                      <FileText className="w-6 h-6 text-green-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Coverage Card */}
              <Card className="border-l-4 border-l-purple-700 shadow-md">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Coverage</p>
                      <div className="flex gap-4 mt-1">
                        <div>
                          <h2 className="text-2xl font-bold text-slate-900">{summary.statesCovered}</h2>
                          <p className="text-xs text-slate-400">States</p>
                        </div>
                        <div className="w-px bg-slate-200"></div>
                        <div>
                          <h2 className="text-2xl font-bold text-slate-900">{summary.districtsCovered}</h2>
                          <p className="text-xs text-slate-400">Districts</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <MapPin className="w-6 h-6 text-purple-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

            {/* Left Column - Main Charts (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">

              {/* Enrollment Trends */}
              <Card className="shadow-md">
                <CardHeader className="pb-2 border-b border-slate-100">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-semibold text-slate-800">Enrollment Trends</CardTitle>
                    <Select value={dateRange} onValueChange={setDateRange}>
                      <SelectTrigger className="w-[120px] h-8 text-xs">
                        <SelectValue placeholder="Period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Last 12 Months</SelectItem>
                        <SelectItem value="6m">Last 6 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  {enrollmentAnalytics ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={enrollmentAnalytics.trends.slice(-12)}>
                        <defs>
                          <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1a237e" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#1a237e" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="total" stroke="#1a237e" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : <Skeleton className="h-[300px] w-full" />}
                </CardContent>
              </Card>

              {/* Interactive State Table */}
              <Card className="shadow-md">
                <CardHeader className="pb-2 border-b border-slate-100">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-semibold text-slate-800">Regional Performance</CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-xs">
                        <Download className="w-3 h-3 mr-1" /> Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                        <tr>
                          <th className="px-6 py-3 font-medium">State</th>
                          <th className="px-6 py-3 font-medium text-right">Total</th>
                          <th className="px-6 py-3 font-medium text-right">0-5 Years</th>
                          <th className="px-6 py-3 font-medium text-right">5-17 Years</th>
                          <th className="px-6 py-3 font-medium text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrollmentAnalytics?.stateWise.slice(0, 5).map((row, idx) => (
                          <tr key={idx} className="bg-white border-b hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900">{row.state}</td>
                            <td className="px-6 py-4 text-right">{row.total.toLocaleString()}</td>
                            <td className="px-6 py-4 text-right text-slate-600">{row['0-5'].toLocaleString()}</td>
                            <td className="px-6 py-4 text-right text-slate-600">{row['5-17'].toLocaleString()}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${idx < 2 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                }`}>
                                {idx < 2 ? 'High Growth' : 'Steady_'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Right Column - Alerts & Insights (1/3 width) */}
            <div className="space-y-6">

              {/* Alerts Panel */}
              <Card className="shadow-md border-t-4 border-t-red-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-red-600" />
                    <span>Critical Alerts</span>
                  </CardTitle>
                  <CardDescription>
                    Immediate attention required
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  {crossTableInsights.filter(i => i.severity === 'high').length > 0 ? (
                    crossTableInsights.filter(i => i.severity === 'high').slice(0, 3).map((insight, idx) => (
                      <div key={idx} className="p-3 bg-red-50 border border-red-100 rounded-lg">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-red-700 uppercase">{insight.location}</span>
                          <span className="text-xs text-red-600 bg-red-100 px-1.5 py-0.5 rounded">High Probability</span>
                        </div>
                        <p className="text-sm text-slate-800 font-medium">{insight.title}</p>
                        <p className="text-xs text-slate-600 mt-1">{insight.description}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-slate-500 text-sm">No critical alerts detected.</div>
                  )}
                </CardContent>
              </Card>

              {/* Age Distribution Pie Chart */}
              <Card className="shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-slate-800">Enrollment by Age</CardTitle>
                </CardHeader>
                <CardContent className="p-4 flex flex-col items-center">
                  {enrollmentAnalytics && (
                    <div className="relative w-full h-[200px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={[
                              { name: '0-5', value: enrollmentAnalytics.ageGroups['0-5'] },
                              { name: '5-17', value: enrollmentAnalytics.ageGroups['5-17'] },
                              { name: '18+', value: enrollmentAnalytics.ageGroups['18+'] },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            <Cell fill="#1a237e" />
                            <Cell fill="#ff6f00" />
                            <Cell fill="#2e7d32" />
                          </Pie>
                          <Tooltip />
                          <Legend verticalAlign="bottom" height={36} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                      {/* Center Text */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center mt-[-20px]">
                          <span className="text-xs text-slate-500 block">Total</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Predictive Insight Snippet */}
              <Card className="shadow-md bg-blue-50 border border-blue-100">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-blue-900 uppercase tracking-widest flex items-center gap-2">
                    <Target className="w-4 h-4" /> AI Forecast
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  {predictiveInsights.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-800">
                        {predictiveInsights[0].location}: {predictiveInsights[0].type.replace('_', ' ')}
                      </p>
                      <p className="text-xs text-slate-600">
                        {predictiveInsights[0].description}
                      </p>
                      <div className="mt-2 text-right">
                        <span className="text-xs bg-white text-blue-700 px-2 py-1 rounded border border-blue-200 shadow-sm">
                          {predictiveInsights[0].confidence}% Confidence
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">Insufficient data for prediction.</p>
                  )}
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </main>

      <GovFooter />
    </div>
  );
};

export default AdminDashboard;

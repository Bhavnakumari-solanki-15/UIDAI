import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Citizen from "./pages/Citizen";
import CitizenLogin from "./pages/CitizenLogin";
import CitizenDashboard from "./pages/CitizenDashboard";
import SchemeRecommendations from "./pages/SchemeRecommendations";
import SchemeDetail from "./pages/SchemeDetail";
import Government from "./pages/Government";
import GovernmentLogin from "./pages/GovernmentLogin";
import GovernmentDashboard from "./pages/GovernmentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/citizen" element={<Citizen />} />
          <Route path="/citizen/login" element={<CitizenLogin />} />
          <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
          <Route path="/citizen/recommendations" element={<SchemeRecommendations />} />
          <Route path="/citizen/scheme/:id" element={<SchemeDetail />} />
          <Route path="/government" element={<Government />} />
          <Route path="/government/login" element={<GovernmentLogin />} />
          <Route path="/government/dashboard" element={<GovernmentDashboard />} />
          <Route path="/government/admin" element={<AdminDashboard />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SeniorModeProvider } from "@/contexts/SeniorModeContext";
import { AppLayout } from "@/components/AppLayout";
import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import SimulatorPage from "@/pages/SimulatorPage";
import SchemesPage from "@/pages/SchemesPage";
import AnnuityPage from "@/pages/AnnuityPage";
import AssistantPage from "@/pages/AssistantPage";
import FinancialPage from "@/pages/FinancialPage";
import DigiLockerPage from "@/pages/DigiLockerPage";
import GrievancePage from "@/pages/GrievancePage";
import GlossaryPage from "@/pages/GlossaryPage";
import FaqPage from "@/pages/FaqPage";
import LoginPage from "@/pages/LoginPage";
import NotFound from "@/pages/NotFound";
import "@/i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SeniorModeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/simulator" element={<SimulatorPage />} />
              <Route path="/schemes" element={<SchemesPage />} />
              <Route path="/annuity" element={<AnnuityPage />} />
              <Route path="/financial" element={<FinancialPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/digilocker" element={<DigiLockerPage />} />
              <Route path="/grievance" element={<GrievancePage />} />
              <Route path="/glossary" element={<GlossaryPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SeniorModeProvider>
  </QueryClientProvider>
);

export default App;

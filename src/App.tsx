import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Lenders from "./pages/Lenders";
import LenderProducts from "./pages/LenderProducts";
import Agents from "./pages/Agents";
import AgentDetail from "./pages/AgentDetail";
import AgentMappings from "./pages/AgentMappings";
import Customers from "./pages/Customers";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";
import Roles from "./pages/Roles";
import Applications from "./pages/Applications";
import ApplicationDetail from "./pages/ApplicationDetail";
import Workflows from "./pages/Workflows";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/lenders" replace />} />
          <Route path="/lenders" element={<Lenders />} />
          <Route path="/lender-products" element={<LenderProducts />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/agents/:id" element={<AgentDetail />} />
          <Route path="/agent-mappings" element={<AgentMappings />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/workflows" element={<Workflows />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

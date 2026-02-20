import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import States from "./pages/States";
import StatePage from "./pages/StatePage";
import Collaborate from "./pages/Collaborate";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Placeholder admin page until full admin dashboard is built
const AdminPlaceholder = () => (
  <div className="min-h-screen bg-background flex items-center justify-center text-foreground">
    <div className="text-center">
      <h1 className="text-2xl font-display font-bold mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground">Coming soon — suggestions moderation, gallery uploads & posts.</p>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/states" element={<States />} />
            <Route path="/states/:slug" element={<StatePage />} />
            <Route path="/collaborate" element={<Collaborate />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/admin" element={<AdminPlaceholder />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;


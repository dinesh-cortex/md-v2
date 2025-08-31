import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SkillTraining from "./pages/SkillTraining";
import Checklist from "./pages/Checklist";
import ChecklistOutline from "./pages/ChecklistOutline";
import ChecklistEditor from "./pages/ChecklistEditor";
import Practice from "./pages/Practice";
import OSCE from "./pages/OSCE";
import CognitiveCourse from "./pages/CognitiveCourse";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/skill-training" element={<SkillTraining />} />
            <Route path="/skill-training/checklist" element={<Checklist />} />
            <Route path="/skill-training/checklist/outline" element={<ChecklistOutline />} />
            <Route path="/skill-training/checklist/editor" element={<ChecklistEditor />} />
            <Route path="/skill-training/practice" element={<Practice />} />
            <Route path="/skill-training/osce" element={<OSCE />} />
            <Route path="/cognitive-course" element={<CognitiveCourse />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

// Only render if we're in the browser and have a root element
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}

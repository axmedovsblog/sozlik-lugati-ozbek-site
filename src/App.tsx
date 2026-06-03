import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RouteSeo from "@/components/RouteSeo";
import SiteAccessGate from "@/components/SiteAccessGate";
import ScrollToHash from "@/components/ScrollToHash";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import Index from "./pages/Index";
import Dictionary from "./pages/Dictionary";
import Statistics from "./pages/Statistics";
import Preface from "./pages/Preface";
import Abbreviations from "./pages/Abbreviations";
import PdfLibrary from "./pages/PdfLibrary";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <SiteAccessGate />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToHash />
          <RouteSeo />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="page-shell flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/dictionary" element={<Dictionary />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/preface" element={<Preface />} />
                <Route path="/abbreviations" element={<Abbreviations />} />
                <Route path="/pdf-lugatlar" element={<PdfLibrary />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

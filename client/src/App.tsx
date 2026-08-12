import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import MetalFencePage from "@/pages/MetalFencePage";
import MetalRoofPage from "@/pages/MetalRoofPage";
import PergolaPage from "@/pages/PergolaPage";
import GuttersPage from "@/pages/GuttersPage";
import AluminumPage from "@/pages/AluminumPage";
import ContactPage from "@/pages/ContactPage";
import PowderCoatingPage from "@/pages/PowderCoatingPage";
import ServiceDetails from "@/pages/ServiceDetails";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/metal-fence" component={MetalFencePage} />
      <Route path="/metal-roof" component={MetalRoofPage} />
      <Route path="/pergola" component={PergolaPage} />
      <Route path="/gutters" component={GuttersPage} />
      <Route path="/aluminum" component={AluminumPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/service/powder-coating" component={PowderCoatingPage} />
      <Route path="/service/:id" component={ServiceDetails} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

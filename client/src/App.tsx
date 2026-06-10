import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ProductDetails from "@/pages/ProductDetails";
import CategoryDetails from "@/pages/CategoryDetails";
import ServiceDetails from "@/pages/ServiceDetails";
import { QuoteProvider } from "@/context/QuoteContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/category/:id" component={CategoryDetails} />
      <Route path="/product/:id" component={ProductDetails} />
      <Route path="/service/:id" component={ServiceDetails} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <QuoteProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QuoteProvider>
    </QueryClientProvider>
  );
}

export default App;

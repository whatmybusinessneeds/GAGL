import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "./pages/home";
import About from "./pages/about";
import WhatWeDo from "./pages/what-we-do";
import Sustainability from "./pages/sustainability";
import Newsroom from "./pages/newsroom";
import ArticleDetail from "./pages/article-detail";
import Investors from "./pages/investors";
import Careers from "./pages/careers";
import Contact from "./pages/contact";
import Team from "./pages/team";
import AnnualReports from "./pages/annual-reports";
import Projects from "./pages/projects";
import ProjectDetail from "./pages/project-detail";
import AdminDashboard from "./pages/admin/index";
import PortalLogin from "./pages/portal-login";
import Portal from "./pages/portal";
import Privacy from "./pages/privacy";
import Terms from "./pages/terms";
import SitemapPage from "./pages/sitemap";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/what-we-do" component={WhatWeDo} />
      <Route path="/sustainability" component={Sustainability} />
      <Route path="/newsroom" component={Newsroom} />
      <Route path="/newsroom/:slug" component={ArticleDetail} />
      <Route path="/investors" component={Investors} />
      <Route path="/careers" component={Careers} />
      <Route path="/contact" component={Contact} />
      <Route path="/team" component={Team} />
      <Route path="/annual-reports" component={AnnualReports} />
      <Route path="/projects" component={Projects} />
      <Route path="/projects/:slug" component={ProjectDetail} />
      <Route path="/portal/login" component={PortalLogin} />
      <Route path="/portal" component={Portal} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/sitemap" component={SitemapPage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

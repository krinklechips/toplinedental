import { lazy, Suspense, type ReactNode } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import Home from "./pages/Home";
import ProductsLandingPage from "./pages/ProductsLandingPage";
import CategoryPage from "./pages/CategoryPage";
import Process from "./pages/Process";
import Company from "./pages/Company";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Governance from "./pages/Governance";
import SiteMapPage from "./pages/SiteMap";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const LayoutStudio = lazy(() => import("./pages/LayoutStudio"));
const InteractiveDrafts = lazy(() => import("./pages/InteractiveDrafts"));

function PlanningPage({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p className="section" role="status">Loading planning workspace...</p>}>
      {children}
    </Suspense>
  );
}

export default function App() {
  return (
    <Routes>
        <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<ProductsLandingPage />} />
        <Route path="products/:categorySlug" element={<CategoryPage />} />
        <Route path="materials" element={<Navigate to="/products/materials-consumables" replace />} />
        <Route
          path="materials/:categoryId"
          element={<Navigate to="/products/materials-consumables" replace />}
        />
        <Route path="process" element={<Process />} />
        <Route path="layout-studio" element={<PlanningPage><LayoutStudio /></PlanningPage>} />
        <Route path="layout" element={<PlanningPage><LayoutStudio /></PlanningPage>} />
        <Route path="drafts" element={<PlanningPage><InteractiveDrafts /></PlanningPage>} />
        <Route path="company" element={<Company />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="governance" element={<Governance />} />
        <Route path="sitemap" element={<SiteMapPage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

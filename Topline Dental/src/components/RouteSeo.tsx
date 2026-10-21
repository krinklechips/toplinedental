import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getProductCategoryBySlug } from "../data/productCatalog";
import { SITE_ORIGIN, usePageSeo } from "../hooks/usePageSeo";

const pageMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Dental Equipment & Supplies Malaysia",
    description: "Plan your clinic with Topline Dental Concept Malaysia. Explore dental chairs, imaging, sterilization systems and consumables, with quotation and planning support."
  },
  "/products": {
    title: "Products & Solutions",
    description: "Browse dental chairs, imaging, sterilization, water filtration, handpieces, clinical materials and orthodontic consumables from Topline Dental Concept Malaysia."
  },
  "/process": {
    title: "Clinic Planning & Support",
    description: "Explore Topline's approach to clinic consultation, equipment selection, installation, training and aftercare support in Malaysia."
  },
  "/company": {
    title: "Our Company",
    description: "Learn about Topline Dental Concept Sdn Bhd, our equipment and supply focus, company registration and approach to supporting dental practices."
  },
  "/contact": {
    title: "Contact & Request a Quote",
    description: "Contact Topline Dental Concept in Puchong, Malaysia for equipment quotes, clinic planning, replacement projects and consumables enquiries."
  },
  "/layout-studio": {
    title: "Clinic Layout Studio",
    description: "Draft a dental clinic layout with room zones and equipment placement, then export your plan for a consultation with Topline Dental Concept."
  },
  "/drafts": {
    title: "Interactive Planning Drafts",
    description: "Explore dental clinic planning concepts and interactive workflow drafts from Topline Dental Concept."
  },
  "/privacy": { title: "Privacy Policy", description: "Read how Topline Dental Concept handles information submitted through website enquiries and planning tools." },
  "/terms": { title: "Terms of Use", description: "Read the terms for using the Topline Dental Concept website, product information and clinic planning tools." },
  "/governance": { title: "Governance", description: "Explore Topline Dental Concept's company governance and procurement documentation guidance." },
  "/sitemap": { title: "Site Map", description: "Find Topline Dental Concept's product categories, clinic planning tools, company information and contact details." }
};

export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const canonicalPath = path === "/layout" ? "/layout-studio" : path;
  const categoryMatch = /^\/products\/([^/]+)$/.exec(path);
  const category = categoryMatch ? getProductCategoryBySlug(categoryMatch[1]) : undefined;
  const metadata = category
    ? { title: category.title, description: category.intro }
    : pageMetadata[canonicalPath];

  usePageSeo({
    title: (metadata?.title ?? "Page Not Found") + " | Topline Dental Concept Malaysia",
    description: (metadata?.description ?? "This page could not be found. Browse our product categories or contact the Topline Dental Concept team.").slice(0, 160),
    path: canonicalPath,
    robots: metadata ? "index, follow" : "noindex, follow"
  });

  useEffect(() => {
    if (!metadata || canonicalPath === "/") return;
    const crumbs = [{ name: "Home", item: SITE_ORIGIN + "/" }];
    if (category) crumbs.push({ name: "Products & Solutions", item: SITE_ORIGIN + "/products" });
    crumbs.push({ name: metadata.title, item: SITE_ORIGIN + canonicalPath });
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.breadcrumbs = "true";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem", position: index + 1, ...crumb
      }))
    });
    document.head.append(script);
    return () => script.remove();
  }, [canonicalPath, category, metadata]);

  return null;
}

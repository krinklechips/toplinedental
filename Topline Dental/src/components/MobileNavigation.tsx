import { useRef } from "react";
import { NavLink } from "react-router-dom";
import { productCategorySidebarLinks } from "../data/productCatalog";

export default function MobileNavigation() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  return (
    <details className="mobile-navigation" ref={menuRef} onKeyDown={(event) => {
      if (event.key === "Escape" && menuRef.current) {
        menuRef.current.open = false;
        menuRef.current.querySelector("summary")?.focus();
      }
    }}>
      <summary>Menu <span aria-hidden="true">+</span></summary>
      <nav aria-label="Mobile navigation" className="mobile-navigation-panel">
        <NavLink to="/products" end>All products &amp; solutions</NavLink>
        <div className="mobile-navigation-categories">
          {productCategorySidebarLinks.map((category) => (
            <NavLink key={category.slug} to={"/products/" + category.slug}>
              {category.title}
            </NavLink>
          ))}
        </div>
        <NavLink to="/process">Our process</NavLink>
        <NavLink to="/company">Company</NavLink>
        <NavLink to="/layout-studio">Layout Studio</NavLink>
        <NavLink to="/contact">Contact &amp; enquiries</NavLink>
      </nav>
    </details>
  );
}

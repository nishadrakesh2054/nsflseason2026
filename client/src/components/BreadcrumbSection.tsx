import React, { memo } from "react";
import { Link } from "react-router-dom";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  title: string;
  breadcrumb?: string;
  breadcrumbs?: BreadcrumbItem[];
  highlightColor?: string;
  backgroundImage?: string;
};

const BreadcrumbSection: React.FC<Props> = memo(
  ({ title, breadcrumb, breadcrumbs, highlightColor = "text-pink-500", backgroundImage = "/leftg.png" }) => {
    // Build breadcrumb items array
    const items: BreadcrumbItem[] = breadcrumbs || [{ label: breadcrumb || "" }];

    return (
      <div
        className="relative py-24 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url('${backgroundImage}')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {title}
          </h1>
          <nav className="text-white flex justify-center items-center space-x-2">
            <Link to="/" className="hover:text-pink-300 transition-colors">
              Home
            </Link>
            {items.map((item, index) => (
              <React.Fragment key={index}>
                <span>/</span>
                {item.href ? (
                  <Link to={item.href} className="hover:text-pink-300 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={index === items.length - 1 ? highlightColor : ""}>
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    );
  }
);

BreadcrumbSection.displayName = "BreadcrumbSection";

export default BreadcrumbSection;

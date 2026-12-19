export function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`rounded-2xl border border-soil-200 bg-white shadow-sm ${
        hover ? "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return (
    <div className={`border-b border-soil-100 px-5 py-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
  return (
    <div className={`border-t border-soil-100 bg-soil-50/50 px-5 py-3.5 ${className}`}>
      {children}
    </div>
  );
}

import type { Service } from "@/modules/leads";

/**
 * Plain anchor to the contact form. The form listens for clicks on
 * `[data-service]` and preselects that service (works without JS too: it just scrolls).
 */
export function ServiceLink({
  service,
  className,
  children,
}: {
  service: Service;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href="#contacto" data-service={service} className={className}>
      {children}
    </a>
  );
}

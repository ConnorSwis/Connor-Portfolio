import type { AnchorHTMLAttributes } from "react";
import { routeHref } from "../hooks/useRoute";

type RouteLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
};

export function RouteLink({ to, children, ...props }: RouteLinkProps) {
  return (
    <a {...props} href={routeHref(to)}>
      {children}
    </a>
  );
}

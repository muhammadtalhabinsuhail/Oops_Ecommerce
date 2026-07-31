import { Route, Redirect } from "wouter";

interface ProtectedRouteProps {
  path: string;
  component: React.ComponentType;
}

export function ProtectedRoute({
  path,
  component: Component,
}: ProtectedRouteProps) {
  const cookie = document.cookie
    .split("; ")
    .find((c) => c.startsWith("shopzone_user="));

  if (!cookie) {
    return <Redirect to="/admin/login" />;
  }

  try {
    const user = JSON.parse(
      decodeURIComponent(cookie.split("=")[1])
    );

    if (user.adminRole !== "super_admin") {
      return <Redirect to="/admin/login" />;
    }

    return (
      <Route path={path}>
        <Component />
      </Route>
    );
  } catch {
    return <Redirect to="/admin/login" />;
  }
}
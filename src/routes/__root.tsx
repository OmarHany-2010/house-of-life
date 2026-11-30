import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

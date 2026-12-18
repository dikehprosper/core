import { Outlet } from "react-router-dom";
import DashboardShell from "../../components/layout/DashboardShell";
import ProtectedRoute from "../../components/wrappers/guards/ProtectedRoute";

export default function Protected() {
  return (
    <ProtectedRoute>
      <DashboardShell>
        <Outlet />
      </DashboardShell>
    </ProtectedRoute>
  );
}

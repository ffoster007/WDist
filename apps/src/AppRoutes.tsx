import { Navigate, Route, Routes } from "react-router";

import { AppLayout } from "./layouts/AppLayout";

import Explorer  from "./components/pages/home/page";
import ManagePros from "./components/pages/managepros/page";


export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={<Navigate to="/explorer" replace />}
        />

        <Route path="explorer" element={<Explorer />} />
        <Route path="workspace" element={<ManagePros />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/explorer" replace />}
      />
    </Routes>
  );
}
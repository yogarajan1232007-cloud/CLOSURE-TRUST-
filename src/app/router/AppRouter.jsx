import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";

import Dashboard from "@/pages/Dashboard/Dashboard";
import Leaderboard from "@/pages/Leaderboard/Leaderboard";
import CitizenVerify from "@/pages/CitizenVerify/CitizenVerify";
import ComplaintDetails from "@/pages/ComplaintDetails/ComplaintDetails";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="/leaderboard"
            element={<Leaderboard />}
          />

          <Route
            path="/citizen-verify"
            element={<CitizenVerify />}
          />

          <Route
            path="/complaint/:id"
            element={<ComplaintDetails />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
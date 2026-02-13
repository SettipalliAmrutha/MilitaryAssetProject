import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Purchases from "./pages/Purchases";
import Transfers from "./pages/Transfers";
import Assignments from "./pages/Assignments";
import AuditLogs from "./pages/AuditLogs";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute allowed={["ADMIN","BASE_COMMANDER","LOGISTICS_OFFICER"]}><Dashboard /></ProtectedRoute>
        }/>

        <Route path="/purchases" element={
          <ProtectedRoute allowed={["ADMIN","BASE_COMMANDER","LOGISTICS_OFFICER"]}><Purchases /></ProtectedRoute>
        }/>

        <Route path="/transfers" element={
          <ProtectedRoute allowed={["ADMIN","BASE_COMMANDER","LOGISTICS_OFFICER"]}><Transfers /></ProtectedRoute>
        }/>

        <Route path="/assignments" element={
          <ProtectedRoute allowed={["ADMIN","BASE_COMMANDER"]}><Assignments /></ProtectedRoute>
        }/>

        <Route path="/audit" element={
          <ProtectedRoute allowed={["ADMIN"]}><AuditLogs /></ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
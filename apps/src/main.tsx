import React from "react";
import ReactDOM from "react-dom/client";
import "@blueprintjs/core/lib/css/blueprint.css";
import "@blueprintjs/icons/lib/css/blueprint-icons.css"; // ถ้าติดตั้ง icons ด้วย
import { FocusStyleManager } from "@blueprintjs/core"; // ซ่อนกรอบสีน้ำเงินเมื่อคลิกเมาส์ แต่ยังแสดงเมื่อกดปุ่ม Tab
import App from "./App";


FocusStyleManager.onlyShowFocusOnTabs();
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
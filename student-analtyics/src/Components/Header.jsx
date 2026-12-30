
import React from "react";
import { GraduationCap } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <GraduationCap size={38} />
        <div>
          <h1>University Analytics</h1>
          <p>Student Performance Dashboard</p>
        </div>
      </div>
      <span className="header-label">Academic Analytics</span>
    </header>
  );
}

export default Header;

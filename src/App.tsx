/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Sidebar from "./components/Sidebar.tsx";
import ChatInterface from "./components/ChatInterface.tsx";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState("Python");

  return (
    <>
      <div className="flex h-screen bg-slate-950 font-sans text-slate-200 overflow-hidden">
        {/* Sidebar - Python, Java, HTML */}
        <Sidebar 
          currentLanguage={currentLanguage} 
          onSetLanguage={setCurrentLanguage} 
        />

        {/* Main Content - Chat with the AI Tutor */}
        <main className="flex-1 flex flex-col h-full bg-slate-950 relative">
          <ChatInterface 
            key={currentLanguage}
            language={currentLanguage} 
          />
        </main>
      </div>
      <Analytics />
    </>
  );
}

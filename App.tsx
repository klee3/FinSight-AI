import { Chat } from "@google/genai";
import { Loader2, Sparkles, Upload } from 'lucide-react';
import React, { useCallback, useState } from 'react';
import { ChatBot } from './components/ChatBot';
import { Dashboard } from './components/Dashboard';
import { analyzeReport, createChatSession } from './services/geminiService';
import { AppState, ReportAnalysis } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [analysisData, setAnalysisData] = useState<ReportAnalysis | null>(null);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 60 * 1024 * 1024) {
      setErrorMsg("File size exceeds 60MB limit. Please upload a smaller optimized PDF.");
      return;
    }

    setFileName(file.name);
    setAppState(AppState.ANALYZING);
    setErrorMsg(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64String = (e.target?.result as string).split(',')[1];
      const mimeType = file.type;

      try {
        // 1. Analyze the report to get structured JSON
        const data = await analyzeReport(base64String, mimeType);
        setAnalysisData(data);

        // 2. Initialize chat session with the document
        const session = createChatSession(base64String, mimeType);
        setChatSession(session);

        setAppState(AppState.DASHBOARD);
      } catch (err) {
        console.error(err);
        setErrorMsg("Failed to analyze the report. Please ensure it's a valid Annual Report PDF and try again.");
        setAppState(AppState.ERROR);
      }
    };
    reader.onerror = () => {
      setErrorMsg("Error reading file.");
      setAppState(AppState.ERROR);
    };
    reader.readAsDataURL(file);
  }, []);

  const resetApp = () => {
    setAppState(AppState.UPLOAD);
    setAnalysisData(null);
    setChatSession(null);
    setErrorMsg(null);
    setFileName('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={resetApp}>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                FinSight AI
              </span>
            </div>
            {appState === AppState.DASHBOARD && (
              <button onClick={resetApp} className="self-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
                Upload New Report
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {appState === AppState.UPLOAD && (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Turn Complicated Reports into <br />
                <span className="text-blue-600">Simple Insights</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Upload any company's Annual Report (PDF). Our AI will analyze the financials,
                explain them in plain English, and create beautiful charts for you.
              </p>
            </div>

            <div className="w-full max-w-md">
              <label
                htmlFor="file-upload"
                className="group relative flex flex-col items-center justify-center w-full h-64 rounded-3xl border-2 border-dashed border-slate-300 bg-white hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer shadow-sm hover:shadow-md"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8" />
                  </div>
                  <p className="mb-2 text-lg font-medium text-slate-700">Click to upload report</p>
                  <p className="text-sm text-slate-500">PDF (Max 60MB)</p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept="application/pdf"
                  onChange={handleFileUpload}
                />
              </label>
            </div>

            {/* Demo Pills */}
            <div className="mt-12 flex gap-4 text-sm text-slate-500">
              <span className="px-3 py-1 bg-slate-100 rounded-full">⚡ Powered by Gemini 3.0 Pro</span>
              <span className="px-3 py-1 bg-slate-100 rounded-full">🔒 Secure Processing</span>
            </div>
          </div>
        )}

        {appState === AppState.ANALYZING && (
          <div className="flex-1 flex flex-col items-center justify-center p-4 bg-white/50">
            <div className="flex flex-col items-center max-w-sm text-center">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-blue-200 rounded-full animate-ping opacity-75"></div>
                <div className="relative bg-white p-4 rounded-full shadow-lg border border-slate-100">
                  <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing {fileName}...</h2>
              <p className="text-slate-500 mb-8">
                Reading hundreds of pages, extracting financial tables, and simplifying complex jargon. This might take a minute.
              </p>

              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-blue-600 h-2 rounded-full animate-progress-indeterminate w-1/3"></div>
              </div>
            </div>
          </div>
        )}

        {appState === AppState.ERROR && (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="bg-red-50 text-red-700 p-6 rounded-xl max-w-md text-center border border-red-100">
              <h3 className="text-lg font-bold mb-2">Analysis Failed</h3>
              <p className="mb-6">{errorMsg || "Something went wrong."}</p>
              <button
                onClick={resetApp}
                className="px-6 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50 font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {appState === AppState.DASHBOARD && analysisData && (
          <>
            <Dashboard data={analysisData} />
            <ChatBot chatSession={chatSession} companyName={analysisData.companyName} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} FinSight AI. Not financial advice.</p>
      </footer>

      {/* Add custom keyframe for indeterminate progress */}
      <style>{`
        @keyframes progress-indeterminate {
          0% { transform: translateX(-100%); width: 20%; }
          50% { width: 50%; }
          100% { transform: translateX(300%); width: 20%; }
        }
        .animate-progress-indeterminate {
          animation: progress-indeterminate 2s infinite linear;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
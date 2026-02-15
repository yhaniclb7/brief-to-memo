import React, { useState } from 'react';

export default function Home() {
  const [brief, setBrief] = useState('');
  const [memo, setMemo] = useState('');
  const [loading, setLoading] = useState(false);

  const generateMemo = async () => {
    setLoading(true);
    // In a real app, this would call an API route that uses Gemini/OpenAI
    // For this MVP demonstration, we simulate the output format
    setTimeout(() => {
      const mockMemo = `# Investment Memo: ${brief.split('\n')[0] || 'New Opportunity'}
      
## Executive Summary
Strategic opportunity within the American Dynamism sector.

## Thesis
[Derived from brief: ${brief.substring(0, 50)}...]

## Market & Competition
Analysis of the current landscape.

## Risks & Mitigants
Detailed breakdown of potential headwinds.

## Recommendation
Proceed to deeper diligence.`;
      setMemo(mockMemo);
      setLoading(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
        <div className="bg-slate-900 p-6 text-white">
          <h1 className="text-2xl font-bold tracking-tight">BriefToMemo</h1>
          <p className="text-slate-400">American Dynamism Investment Memo Generator</p>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Input Brief</h2>
            <textarea 
              className="w-full h-96 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all resize-none text-slate-800"
              placeholder="Paste raw research, meeting notes, or a company brief here..."
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
            />
            <button 
              onClick={generateMemo}
              disabled={loading || !brief}
              className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Generate Memo'}
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Draft Memo</h2>
            <div className="w-full h-96 p-4 border border-slate-200 rounded-lg bg-slate-50 overflow-y-auto prose prose-slate max-w-none text-slate-800">
              {memo ? (
                <pre className="whitespace-pre-wrap font-sans">{memo}</pre>
              ) : (
                <p className="text-slate-400 italic">Memo will appear here after generation...</p>
              )}
            </div>
            {memo && (
              <button 
                className="w-full border-2 border-slate-900 text-slate-900 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                onClick={() => navigator.clipboard.writeText(memo)}
              >
                Copy to Clipboard
              </button>
            )}
          </div>
        </div>
      </div>
      <footer className="mt-8 text-center text-slate-400 text-sm">
        Built by Software Factory for Yhanic Braithwaite
      </footer>
    </main>
  );
}

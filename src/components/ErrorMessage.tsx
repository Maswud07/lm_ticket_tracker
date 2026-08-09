import React from 'react';
import { AlertCircle, RefreshCw, HelpCircle, ExternalLink, Copy, Check } from 'lucide-react';
import { API_URL } from '../config';
import { motion } from 'motion/react';

interface ErrorMessageProps {
  error: string;
  onRetry: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ error, onRetry }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(API_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/95 backdrop-blur-md rounded-3xl border border-rose-200 shadow-xl p-6 sm:p-8 max-w-2xl mx-auto my-8 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-500" />

      <div className="flex items-start gap-4">
        <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-4 flex-1">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Google Apps Script Access Required</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Unable to read records from your Google Sheet script web app.
            </p>
          </div>

          {/* Message Box */}
          <div className="p-3.5 bg-rose-50/80 border border-rose-200/80 rounded-xl text-xs font-mono text-rose-900 break-words leading-normal">
            <strong>Error:</strong> {error}
          </div>

          {/* Apps Script Settings Instructions */}
          <div className="p-4 bg-amber-50/90 border border-amber-200/90 rounded-2xl text-xs text-amber-900 space-y-2">
            <p className="font-bold flex items-center gap-1.5 text-amber-900">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
              How to enable public access in Google Apps Script:
            </p>
            <ol className="list-decimal list-inside space-y-1 text-amber-800 font-medium leading-relaxed pl-1">
              <li>In your Google Sheet script editor, click <strong>Deploy &gt; Manage deployments</strong>.</li>
              <li>Click the pencil icon to <strong>Edit</strong> the Web App deployment.</li>
              <li>Set <strong>"Execute as"</strong> to <strong>"Me"</strong>.</li>
              <li>Set <strong>"Who has access"</strong> to <strong>"Anyone"</strong>.</li>
              <li>Click <strong>Deploy</strong> and copy the web app URL.</li>
            </ol>
          </div>

          {/* Configured Endpoint */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500 font-semibold">
              <span>Script Endpoint:</span>
              <button
                onClick={handleCopyUrl}
                className="text-[#079b66] hover:text-[#058054] flex items-center gap-1 text-[11px] font-bold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied Link' : 'Copy Web App URL'}
              </button>
            </div>
            <p className="font-mono text-slate-800 break-all">{API_URL}</p>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={onRetry}
              className="px-4 py-2.5 bg-[#079b66] hover:bg-[#058054] text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Fetching Tickets</span>
            </motion.button>

            <a
              href={API_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Script URL in New Tab</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


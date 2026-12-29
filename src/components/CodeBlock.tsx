import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  filename?: string;
  caption?: string;
  language?: string;
}

export function CodeBlock({
  code,
  filename,
  caption,
  language,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-950 text-slate-100">
      <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400 truncate">
          {filename && (
            <span className="font-mono text-slate-200 font-medium truncate">
              {filename}
            </span>
          )}
          {filename && language && <span aria-hidden="true">·</span>}
          {language && <span className="font-mono">{language}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>コピー完了</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>コピー</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-[13px] leading-relaxed font-mono overflow-x-auto code-scroll text-slate-100">
        <code>{code}</code>
      </pre>
      {caption && (
        <div className="px-4 py-2 bg-slate-900/70 border-t border-slate-800 text-xs text-slate-400">
          {caption}
        </div>
      )}
    </div>
  );
}

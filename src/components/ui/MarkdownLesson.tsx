import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Check, Copy, Info, Lightbulb } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  value: string;
}

function CodeBlock({ language, value }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-5 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A] shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1E293B]/90 border-b border-white/10 text-[11px] font-mono text-slate-300">
        <span className="uppercase tracking-wider font-semibold text-[#5EEAD4]">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#5EEAD4]" />
              <span className="text-[#5EEAD4]">Nusxalandi</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Nusxa</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto text-[13px] leading-relaxed">
        <SyntaxHighlighter
          language={language || 'text'}
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: '1rem 1.25rem',
            background: '#0F172A',
            fontSize: '0.84rem',
            lineHeight: '1.65',
          }}
          wrapLongLines={false}
        >
          {value}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

interface MarkdownLessonProps {
  content: string;
  className?: string;
}

export function MarkdownLesson({ content, className = '' }: MarkdownLessonProps) {
  return (
    <div className={`boedu-prose ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: 'ignore', throwOnError: false, trust: false }]]}
        components={{
          h1: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B4D] mt-7 mb-3 pb-2 border-b border-[#E2E8F0] tracking-tight">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="text-lg sm:text-xl font-bold text-[#172B4D] mt-7 mb-2.5 tracking-tight">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="text-base font-semibold text-[#172B4D] mt-5 mb-2">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.78] my-3.5">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[#172B4D]">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[#1E293B]">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="my-3.5 space-y-2 pl-5 list-disc marker:text-[#0D9488] text-[15px] sm:text-[16px] text-[#334155] leading-[1.72]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-3.5 space-y-2 pl-5 list-decimal marker:text-[#0F766E] marker:font-semibold text-[15px] sm:text-[16px] text-[#334155] leading-[1.72]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          blockquote: ({ children }) => {
            return (
              <blockquote className="my-5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] border-l-4 border-l-[#0D9488] px-4 sm:px-5 py-3.5 text-[#134E4A] not-italic">
                <div className="flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                  <div className="min-w-0 flex-1 [&>p]:my-1 [&>p]:text-[#134E4A] [&>p]:text-[14.5px] [&>p]:leading-relaxed">
                    {children}
                  </div>
                </div>
              </blockquote>
            );
          },
          hr: () => <hr className="my-7 border-t border-[#E2E8F0]" />,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F766E] font-medium underline underline-offset-2 hover:text-[#172B4D] transition-colors"
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="my-5 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
              <table className="w-full text-left border-collapse text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#172B4D]">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="py-2.5 px-4 font-semibold text-xs uppercase tracking-wide whitespace-nowrap">
              {children}
            </th>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
              {children}
            </tbody>
          ),
          td: ({ children }) => (
            <td className="py-2.5 px-4 align-top leading-relaxed">
              {children}
            </td>
          ),
          pre: ({ children }) => <>{children}</>,
          code: ({ className: codeClass, children }) => {
            const match = /language-([\w-]+)/.exec(codeClass || '');
            const text = String(children).replace(/\n$/, '');
            const isBlock = Boolean(match) || text.includes('\n');
            if (isBlock) {
              return <CodeBlock language={match?.[1] || 'text'} value={text} />;
            }
            return (
              <code className="px-1.5 py-0.5 mx-0.5 rounded-md bg-[#EDF2F7] border border-[#E2E8F0] font-mono text-[0.87em] font-medium text-[#0F172A]">
                {children}
              </code>
            );
          },
          input: ({ type, checked }) => {
            if (type === 'checkbox') {
              return (
                <input
                  type="checkbox"
                  checked={Boolean(checked)}
                  readOnly
                  className="mr-2 accent-[#0D9488] align-middle"
                />
              );
            }
            return null;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function LessonCallout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex items-start gap-3">
      <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-[#172B4D] mb-1">{title}</p>
        <div className="text-sm text-[#526071] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

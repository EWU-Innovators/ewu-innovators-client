import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/utils/cn";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({
  content,
  className,
}: MarkdownRendererProps) {
  return (
    <div
      className={cn(
        "space-y-4 text-sm leading-relaxed text-[#c6d6e8] sm:text-base",
        "[&_h1]:mt-6 [&_h1]:font-d [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-tx",
        "[&_h2]:mt-5 [&_h2]:font-d [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-tx",
        "[&_h3]:mt-4 [&_h3]:font-d [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-tx",
        "[&_p]:leading-relaxed",
        "[&_a]:text-cy [&_a]:underline [&_a]:underline-offset-2",
        "[&_strong]:font-semibold [&_strong]:text-tx",
        "[&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5",
        "[&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
        "[&_blockquote]:border-l-2 [&_blockquote]:border-cy/60 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-mut",
        "[&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mo [&_code]:text-[0.85em] [&_code]:text-cy",
        "[&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-[#040a12] [&_pre]:p-4",
        "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-xs [&_pre_code]:text-tx",
        "[&_hr]:my-6 [&_hr]:border-white/10",
        "[&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-xs",
        "[&_th]:border [&_th]:border-white/10 [&_th]:bg-white/5 [&_th]:px-3 [&_th]:py-2 [&_th]:font-semibold [&_th]:text-tx",
        "[&_td]:border [&_td]:border-white/10 [&_td]:px-3 [&_td]:py-2",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-6 font-d text-2xl font-bold text-tx sm:text-3xl">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-5 font-d text-xl font-bold text-tx sm:text-2xl">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-4 font-d text-lg font-bold text-tx">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="leading-relaxed">{children}</p>,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-cy underline underline-offset-2 hover:opacity-80"
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="list-disc space-y-1.5 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1.5 pl-5">{children}</ol>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-cy/60 pl-4 italic text-mut">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-6 border-white/10" />,
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-white/10 bg-white/5 px-3 py-2 font-semibold text-tx">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-white/10 px-3 py-2">{children}</td>
          ),
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#040a12] p-4 font-mo text-xs leading-relaxed text-tx shadow-inner sm:text-sm">
              {children}
            </pre>
          ),
          code: ({ className: codeClassName, children, ...props }) => {
            const isBlock = Boolean(codeClassName);
            if (isBlock) {
              return (
                <code className="font-mo text-cy/90" {...props}>
                  {children}
                </code>
              );
            }
            return (
              <code
                className="rounded-md border border-white/10 bg-white/8 px-1.5 py-0.5 font-mo text-[0.85em] text-cy"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

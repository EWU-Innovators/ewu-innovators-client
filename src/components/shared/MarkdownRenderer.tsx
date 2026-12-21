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
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}

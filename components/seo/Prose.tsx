// Renders trusted Markdown HTML (from lib/blog.ts) with readable article typography.
// Server component. Styles use arbitrary descendant selectors so globals.css stays untouched.
export function Prose({ html, className = "" }: { html: string; className?: string }) {
  return (
    <div
      className={
        "mx-auto max-w-[68ch] text-[1.0625rem] leading-[1.75] text-brand-ink " +
        "[&>*:first-child]:mt-0 " +
        "[&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:text-brand-deep sm:[&_h2]:text-4xl " +
        "[&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:leading-tight [&_h3]:text-brand-deep " +
        "[&_p]:my-4 " +
        "[&_strong]:font-semibold " +
        "[&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:decoration-sun [&_a]:decoration-2 [&_a]:underline-offset-4 hover:[&_a]:text-brand-deep " +
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul_li]:marker:text-brand " +
        "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol_li]:marker:font-semibold [&_ol_li]:marker:text-brand " +
        "[&_blockquote]:my-6 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-sun [&_blockquote]:bg-brand-soft [&_blockquote]:px-5 [&_blockquote]:py-3 " +
        "[&_hr]:my-10 [&_hr]:border-brand-line " +
        "[&_img]:my-6 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-(--radius-card) " +
        "[&_table]:my-6 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-base " +
        "[&_th]:border-b-2 [&_th]:border-brand-line [&_th]:bg-brand-soft [&_th]:px-4 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-semibold " +
        "[&_td]:border-b [&_td]:border-brand-line [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top " +
        "[&_code]:rounded [&_code]:bg-brand-soft [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em] " +
        className
      }
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

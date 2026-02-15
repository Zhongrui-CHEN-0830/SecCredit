import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: (props) => (
    <h1 className="text-3xl font-bold mt-10 mb-4" style={{ color: "var(--text)" }} {...props} />
  ),
  h2: (props) => (
    <h2 className="text-2xl font-bold mt-8 mb-3" style={{ color: "var(--text)" }} {...props} />
  ),
  h3: (props) => (
    <h3 className="text-xl font-semibold mt-6 mb-2" style={{ color: "var(--text)" }} {...props} />
  ),
  p: (props) => (
    <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }} {...props} />
  ),
  ul: (props) => (
    <ul className="list-disc list-inside mb-4 space-y-1" style={{ color: "var(--text-muted)" }} {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal list-inside mb-4 space-y-1" style={{ color: "var(--text-muted)" }} {...props} />
  ),
  code: (props) => (
    <code
      className="font-mono text-sm px-1.5 py-0.5 rounded"
      style={{ background: "var(--glass-bg)", color: "var(--accent)" }}
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="font-mono text-sm p-4 rounded-xl mb-4 overflow-x-auto"
      style={{ background: "var(--bg-card)", border: "1px solid var(--surface-border)" }}
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="pl-4 mb-4 italic"
      style={{ borderLeft: "3px solid var(--accent)", color: "var(--text-muted)" }}
      {...props}
    />
  ),
  a: (props) => (
    <a className="underline underline-offset-2" style={{ color: "var(--accent)" }} {...props} />
  ),
};

export default components;

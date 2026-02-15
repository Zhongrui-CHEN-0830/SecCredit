export default function Footer() {
  return (
    <footer className="py-8 px-6 text-center" style={{ borderTop: "1px solid var(--surface-border)" }}>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        © {new Date().getFullYear()} SecureCredit. Built with Next.js + Tailwind CSS.
      </p>
    </footer>
  );
}

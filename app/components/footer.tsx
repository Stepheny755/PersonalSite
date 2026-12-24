const links = [
  { href: "/docs/resume.pdf", label: "Resume" },
  { href: "/docs/CV.pdf", label: "CV" },
  { href: "https://github.com/Stepheny755", label: "GitHub" },
  { href: "https://www.linkedin.com/in/stepheny755/", label: "LinkedIn" },
  { href: "https://www.researchgate.net/profile/Stephen_Yang8", label: "ResearchGate" },
  { href: "https://scholar.google.ca/citations?user=_0xralQAAAAJ", label: "Google Scholar" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>&copy; {new Date().getFullYear()} Stephen Yang</span>
      <nav aria-label="Elsewhere">
        {links.map(({ href, label }) => <a key={href} href={href} className="!no-underline">{label}</a>)}
      </nav>
    </footer>
  );
}

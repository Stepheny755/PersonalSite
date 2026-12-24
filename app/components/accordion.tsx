import type { ReactNode } from "react";

type AccordionProps = {
  title: string;
  children: ReactNode;
};

export default function Accordion({ title, children }: AccordionProps) {
  return (
    <details className="notes-group" open>
      <summary>{title}</summary>
      {children}
    </details>
  );
}

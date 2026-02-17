"use client";

import { useEffect, useMemo, useState } from "react";

export default function RoleType({
  roles = ["Project Management", "Data Science", "Software Engineering"],
}: {
  roles?: string[];
}) {
  const items = useMemo(() => roles, [roles]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [slashOn, setSlashOn] = useState(true);

  // Blinking slash
  useEffect(() => {
    const t = setInterval(() => setSlashOn((s) => !s), 450);
    return () => clearInterval(t);
  }, []);

  // Type / delete loop
  useEffect(() => {
    const full = items[roleIndex];

    const speed = deleting ? 35 : 55; // tweak feel here
    const pauseAtEnd = 900;
    const pauseAtEmpty = 250;

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) {
          setTimeout(() => setDeleting(true), pauseAtEnd);
        }
      } else {
        const next = full.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (next.length === 0) {
          setDeleting(false);
          setTimeout(() => {
            setRoleIndex((i) => (i + 1) % items.length);
          }, pauseAtEmpty);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, items]);

  return (
    <div className="mt-4 text-lg text-white/70">
      <span className="text-white">{text}</span>
      <span className="ml-1 text-white/60">{slashOn ? "/" : " "}</span>
    </div>
  );
}

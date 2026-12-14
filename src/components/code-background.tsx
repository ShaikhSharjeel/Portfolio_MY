/**
 * Decorative, fixed full-page background of faint scrolling code.
 * Server component, pure CSS animation (see .code-col in globals.css), hidden from assistive tech.
 */

const COLUMNS: string[][] = [
  [
    'import { useState } from "react";',
    'import { motion } from "framer-motion";',
    "",
    "export default function ProductCard({ product }) {",
    "  const [liked, setLiked] = useState(false);",
    "",
    "  async function addToCart() {",
    '    const res = await fetch("/api/cart", {',
    '      method: "POST",',
    "      body: JSON.stringify({ id: product.id }),",
    "    });",
    "    if (!res.ok) throw new Error(res.statusText);",
    "  }",
    "",
    "  return (",
    "    <motion.article whileHover={{ y: -4 }}>",
    "      <h3>{product.title}</h3>",
    "      <button onClick={addToCart}>Add</button>",
    "    </motion.article>",
    "  );",
    "}",
    "",
    "// TODO: wire up wishlist",
  ],
  [
    'const express = require("express");',
    'const jwt = require("jsonwebtoken");',
    "const router = express.Router();",
    "",
    'router.post("/login", async (req, res) => {',
    "  const { email, password } = req.body;",
    "  const user = await User.findOne({ email });",
    '  if (!user) return res.status(401).json({ error: "Invalid" });',
    "",
    "  const token = jwt.sign(",
    "    { id: user._id, role: user.role },",
    "    process.env.JWT_SECRET,",
    '    { expiresIn: "7d" }',
    "  );",
    "  res.json({ token });",
    "});",
    "",
    "module.exports = router;",
    "",
    "SELECT id, name, price",
    "FROM products",
    "WHERE stock > 0",
    "ORDER BY created_at DESC;",
  ],
  [
    "type Project = {",
    "  slug: string;",
    "  title: string;",
    "  tech: string[];",
    "};",
    "",
    "export async function getProjects() {",
    "  const rows = await db.collection(\"projects\").find().toArray();",
    "  return rows.map(toProject);",
    "}",
    "",
    "const [theme, setTheme] = useState<\"light\" | \"dark\">(\"dark\");",
    "",
    "useEffect(() => {",
    "  document.documentElement.dataset.theme = theme;",
    "}, [theme]);",
    "",
    "class Booking {",
    "  isAvailable(start, end) {",
    "    return !this.overlaps(start, end);",
    "  }",
    "}",
    "",
    "git commit -m \"feat: add portfolio\"",
  ],
];

const TOKEN =
  /(\b(?:const|let|import|from|export|default|return|async|await|function|class|if|else|type|new|throw|SELECT|FROM|WHERE|ORDER|BY|DESC)\b|"[^"]*"|'[^']*'|\/\/.*)/g;

function tokenClass(t: string) {
  if (t.startsWith("//")) return "text-muted";
  if (t.startsWith('"') || t.startsWith("'")) return "text-emerald-500";
  return "text-accent2";
}

function CodeLine({ text }: { text: string }) {
  if (text === "") return <div>&nbsp;</div>;
  const parts = text.split(TOKEN);
  return (
    <div>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className={tokenClass(p)}>
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </div>
  );
}

export function CodeBackground() {
  const visibility = ["", "hidden md:block", "hidden xl:block"];
  const duration = ["110s", "140s", "125s"];
  return (
    <div aria-hidden="true" className="code-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      <div className="mx-auto flex h-full max-w-[1500px] justify-between gap-8 px-4 sm:px-8">
        {COLUMNS.map((lines, c) => (
          <div key={c} className={`${visibility[c]} w-[min(92vw,34rem)] overflow-hidden whitespace-pre`}>
            {/* Two identical copies so translating by -50% loops seamlessly */}
            <div className="code-col font-mono text-[12px] leading-6 sm:text-[13px]" style={{ animationDuration: duration[c] }}>
              {[0, 1].map((copy) => (
                <div key={copy}>
                  {[...lines, ...lines].map((line, i) => (
                    <CodeLine key={i} text={line} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

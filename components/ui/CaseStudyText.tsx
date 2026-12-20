import { Fragment } from "react";

/** A whole value that is one HTML comment, e.g. an [OMAR] marker. */
const COMMENT = /^<!--(?:(?!-->)[\s\S])*-->$/;

export function isMarker(value: string): boolean {
  return COMMENT.test(value.trim());
}

/**
 * Keeps an HTML comment (an [OMAR] marker) in the page source without
 * showing it. Anything that is not exactly one comment is not injected.
 */
export function HiddenComment({ value }: { value: string }) {
  const v = value.trim();
  if (!COMMENT.test(v)) return null;
  return <span hidden dangerouslySetInnerHTML={{ __html: v }} />;
}

/** Text or marker for a meta value. */
export function MetaValue({ value }: { value: string }) {
  if (isMarker(value)) return <HiddenComment value={value} />;
  return <>{value}</>;
}

/**
 * Renders a case-study section body:
 * - lines starting "1. ", "2. " ... become a numbered list
 * - lines starting "- " become a bulleted list
 * - other lines become paragraphs
 * - a line that is an HTML comment stays a hidden comment
 * With boldLead, each item or paragraph starts with its first sentence in bold
 * (used for "Decisions and trade-offs").
 */
/** First sentence in bold, the rest as normal text. */
function LeadSentence({ text }: { text: string }) {
  const m = text.match(/^(.+?[.!?])(\s+)([\s\S]*)$/);
  if (!m) return <strong>{text}</strong>;
  return (
    <>
      <strong>{m[1]}</strong>
      {m[2]}
      {m[3]}
    </>
  );
}

export function CaseStudyBody({ body, boldLead = false }: { body: string; boldLead?: boolean }) {
  const Item = ({ text }: { text: string }) => (boldLead ? <LeadSentence text={text} /> : <>{text}</>);
  const lines = body.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  type Block =
    | { kind: "p"; text: string }
    | { kind: "c"; text: string }
    | { kind: "ol" | "ul"; items: string[] };
  const blocks: Block[] = [];
  for (const line of lines) {
    if (isMarker(line)) { blocks.push({ kind: "c", text: line }); continue; }
    const ol = line.match(/^\d+[.)]\s+(.*)$/);
    const ul = line.match(/^[-•*]\s+(.*)$/);
    const kind = ol ? "ol" : ul ? "ul" : null;
    if (kind) {
      const text = (ol || ul)![1];
      const last = blocks[blocks.length - 1];
      if (last && last.kind === kind) last.items.push(text);
      else blocks.push({ kind, items: [text] });
    } else {
      blocks.push({ kind: "p", text: line });
    }
  }
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {b.kind === "p" && <p><Item text={b.text} /></p>}
          {b.kind === "c" && <HiddenComment value={b.text} />}
          {b.kind === "ol" && <ol>{b.items.map((t, j) => <li key={j}><Item text={t} /></li>)}</ol>}
          {b.kind === "ul" && <ul>{b.items.map((t, j) => <li key={j}><Item text={t} /></li>)}</ul>}
        </Fragment>
      ))}
    </>
  );
}

/** Text card in a gallery, e.g. a sample wallet pass. Lines are one per line. */
export function PassCard({ lines, caption }: { lines: string; caption: string }) {
  const rows = lines.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return (
    <figure className="pass-card-wrap">
      <div className="pass-card" role="img" aria-label={[...rows, caption].filter(Boolean).join(", ")}>
        {rows.map((r, i) => (
          <div key={i} className={`pass-card-line pass-card-line-${i + 1}`}>{r}</div>
        ))}
      </div>
      {caption && <figcaption className="pass-card-caption">{caption}</figcaption>}
    </figure>
  );
}

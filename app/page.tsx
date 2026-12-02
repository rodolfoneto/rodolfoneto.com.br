import type { ReactNode } from "react";

/* ---------------------------------------------------------------------------
 * A static, editor-style home page. Every button and file is clickable
 * (hover/focus states) but intentionally does nothing.
 * ------------------------------------------------------------------------- */

type Node =
  | { kind: "folder"; name: string; muted?: boolean }
  | { kind: "file"; name: string; icon: FileIconKind; muted?: boolean };

type FileIconKind = "git" | "md" | "js" | "ts" | "json" | "info" | "tsconfig";

const tree: Node[] = [
  { kind: "folder", name: ".next", muted: true },
  { kind: "folder", name: "app" },
  { kind: "folder", name: "node_modules", muted: true },
  { kind: "folder", name: "public" },
  { kind: "file", name: ".gitignore", icon: "git" },
  { kind: "file", name: "AGENTS.md", icon: "md" },
  { kind: "file", name: "CLAUDE.md", icon: "md" },
  { kind: "file", name: "eslint.config.mjs", icon: "js" },
  { kind: "file", name: "next-env.d.ts", icon: "ts", muted: true },
  { kind: "file", name: "next.config.ts", icon: "ts" },
  { kind: "file", name: "package-lock.json", icon: "json" },
  { kind: "file", name: "package.json", icon: "json" },
  { kind: "file", name: "postcss.config.mjs", icon: "js" },
  { kind: "file", name: "README.md", icon: "info" },
  { kind: "file", name: "tsconfig.json", icon: "tsconfig" },
];

/* ----------------------------- Icons ------------------------------------- */

function Svg({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const icons = {
  files: (
    <Svg size={24}>
      <path d="M14 3H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7z" />
      <path d="M14 3v4h4" />
      <path d="M9 21h8a3 3 0 0 0 3-3V9" />
    </Svg>
  ),
  search: (
    <Svg size={24}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </Svg>
  ),
  branch: (
    <Svg size={24}>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="8" r="2" />
      <path d="M6 7v10" />
      <path d="M18 10c0 4-6 3-12 7" />
    </Svg>
  ),
  nodes: (
    <Svg size={24}>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    </Svg>
  ),
  run: (
    <Svg size={24}>
      <path d="M7 4v16l13-8z" />
      <circle cx="7" cy="17" r="3" />
    </Svg>
  ),
  blocks: (
    <Svg size={24}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="2.5" width="7" height="7" rx="1" transform="rotate(12 17.5 6)" />
    </Svg>
  ),
  remote: (
    <Svg size={24}>
      <rect x="3" y="4" width="16" height="11" rx="1.5" />
      <path d="M8 19h6" />
      <circle cx="18" cy="17" r="3.5" />
      <path d="m16.5 17 1 1 2-2" />
    </Svg>
  ),
  flask: (
    <Svg size={24}>
      <path d="M9 3h6" />
      <path d="M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
      <path d="M7.5 15h9" />
    </Svg>
  ),
  spark: (
    <Svg size={24}>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </Svg>
  ),
  box: (
    <Svg size={24}>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5 12 12l9-4.5M12 12v9" />
    </Svg>
  ),
  gear: (
    <Svg size={24}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </Svg>
  ),
  newFile: (
    <Svg size={16}>
      <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9z" />
      <path d="M13 3v6h6M12 12v6M9 15h6" />
    </Svg>
  ),
  newFolder: (
    <Svg size={16}>
      <path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M12 11v6M9 14h6" />
    </Svg>
  ),
  refresh: (
    <Svg size={16}>
      <path d="M20 12a8 8 0 1 1-2.3-5.7" />
      <path d="M20 4v5h-5" />
    </Svg>
  ),
  collapse: (
    <Svg size={16}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 12h8" />
    </Svg>
  ),
  chevron: (
    <Svg size={14}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  ),
  close: (
    <Svg size={14}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  ),
  split: (
    <Svg size={16}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M12 4v16" />
    </Svg>
  ),
  lock: (
    <Svg size={16}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Svg>
  ),
  more: (
    <Svg size={16}>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </Svg>
  ),
  layers: (
    <Svg size={16}>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </Svg>
  ),
  bookmark: (
    <Svg size={16}>
      <path d="M6 3h12v18l-6-4-6 4z" />
    </Svg>
  ),
  clock: (
    <Svg size={16}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  ),
  plusBubble: (
    <Svg size={16}>
      <path d="M21 12a9 9 0 1 1-3.5-7.1L21 4v4.5" />
      <path d="M12 8v8M8 12h8" />
    </Svg>
  ),
  image: (
    <Svg size={14}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 16-5-5-9 9" />
    </Svg>
  ),
  mic: (
    <Svg size={16}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </Svg>
  ),
  plus: (
    <Svg size={16}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  ),
  slash: (
    <Svg size={16}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m14 8-4 8" />
    </Svg>
  ),
  bolt: (
    <Svg size={14}>
      <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
    </Svg>
  ),
  arrowUp: (
    <Svg size={16}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Svg>
  ),
};

function FileIcon({ kind }: { kind: FileIconKind }) {
  const map: Record<FileIconKind, { label: string; cls: string }> = {
    git: { label: "◆", cls: "fi-git" },
    md: { label: "↓", cls: "fi-md" },
    js: { label: "JS", cls: "fi-js" },
    ts: { label: "TS", cls: "fi-ts" },
    json: { label: "{}", cls: "fi-json" },
    info: { label: "i", cls: "fi-info" },
    tsconfig: { label: "ts", cls: "fi-tsconfig" },
  };
  const { label, cls } = map[kind];
  return (
    <span className={`file-icon ${cls}`} aria-hidden>
      {label}
    </span>
  );
}

function IconButton({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" className={`icon-btn ${className}`} aria-label={label} title={label}>
      {children}
    </button>
  );
}

/* ----------------------------- Page -------------------------------------- */

export default function Home() {
  return (
    <div className="ide">
      {/* Activity bar */}
      <nav className="activity" aria-label="Activity bar">
        <div className="activity-top">
          <IconButton label="Explorer" className="act active">{icons.files}</IconButton>
          <IconButton label="Search" className="act">{icons.search}</IconButton>
          <IconButton label="Source control" className="act">{icons.branch}</IconButton>
          <IconButton label="Outline" className="act">{icons.nodes}</IconButton>
          <IconButton label="Run" className="act">{icons.run}</IconButton>
          <IconButton label="Extensions" className="act">{icons.blocks}</IconButton>
          <IconButton label="Remote" className="act">{icons.remote}</IconButton>
          <IconButton label="Testing" className="act">{icons.flask}</IconButton>
          <IconButton label="Assistant" className="act">{icons.spark}</IconButton>
          <IconButton label="Containers" className="act">{icons.box}</IconButton>
        </div>
        <div className="activity-bottom">
          <button type="button" className="avatar" aria-label="Account" title="Account">
            <span className="avatar-face" />
          </button>
          <IconButton label="Settings" className="act">{icons.gear}</IconButton>
        </div>
      </nav>

      {/* Explorer */}
      <aside className="explorer" aria-label="Explorer">
        <header className="explorer-head">
          <span className="explorer-title">rodolfoneto.com.br</span>
          <span className="explorer-actions">
            <IconButton label="New file">{icons.newFile}</IconButton>
            <IconButton label="New folder">{icons.newFolder}</IconButton>
            <IconButton label="Refresh">{icons.refresh}</IconButton>
            <IconButton label="Collapse all">{icons.collapse}</IconButton>
          </span>
        </header>
        <ul className="tree">
          {tree.map((n) => (
            <li key={n.name}>
              <button type="button" className={`tree-item ${n.muted ? "muted" : ""}`}>
                {n.kind === "folder" ? (
                  <span className="chev">{icons.chevron}</span>
                ) : (
                  <FileIcon kind={n.icon} />
                )}
                <span className="tree-name">{n.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Editor area */}
      <main className="editor">
        <div className="tabbar">
          <button type="button" className="tab active">
            <span className="tab-mark">{icons.spark}</span>
            <span>Quiet harbor notes</span>
            <span className="tab-close">{icons.close}</span>
          </button>
          <span className="tabbar-spacer" />
          <span className="tabbar-actions">
            <IconButton label="Spark" className="accent">{icons.spark}</IconButton>
            <IconButton label="Split editor">{icons.split}</IconButton>
            <IconButton label="Lock">{icons.lock}</IconButton>
            <IconButton label="More">{icons.more}</IconButton>
          </span>
        </div>

        <div className="doc-head">
          <span className="doc-title">Quiet harbor notes</span>
          <span className="doc-actions">
            <span className="diff">
              <span className="add">+365</span> <span className="del">−91</span>
            </span>
            <IconButton label="Layers">{icons.layers}</IconButton>
            <IconButton label="Bookmark">{icons.bookmark}</IconButton>
            <IconButton label="History">{icons.clock}</IconButton>
            <IconButton label="New thread">{icons.plusBubble}</IconButton>
          </span>
        </div>

        <div className="thread">
          <div className="bubble">
            <button type="button" className="chip">
              {icons.image}
              <span>harbor-map.jpeg</span>
              <span className="chip-dim">400×116</span>
            </button>
            <p>Pin the lantern sketch near the window so the morning light can find it.</p>
          </div>

          <time className="stamp">9:12 AM</time>
          <div className="bubble">
            <p>Gather every loose letter into the cedar drawer and label the old ones.</p>
          </div>

          <ol className="steps">
            <li className="step ok">
              <div className="step-title">
                <b>Shell</b> Count the letters waiting by the door
              </div>
              <div className="io">
                <div className="io-row">
                  <span className="io-k">IN</span>
                  <code>ledger count --drawer cedar &amp;&amp; ledger origin -v</code>
                </div>
                <div className="io-row out">
                  <span className="io-k">OUT</span>
                  <pre>{` M letters/autumn.txt
 M letters/harbor.txt
 M letters/orchard.txt
?? sketches/lantern.jpg`}</pre>
                </div>
              </div>
            </li>

            <li className="step ok">
              <div className="step-title">
                <b>Shell</b> Seal the drawer and carry it to the lighthouse
              </div>
              <div className="io">
                <div className="io-row">
                  <span className="io-k">IN</span>
                  <code>
                    ledger seal letters/autumn.txt letters/harbor.txt sketches/lantern.jpg
                    &amp;&amp; ledger carry lighthouse
                  </code>
                </div>
                <div className="io-row out">
                  <span className="io-k">OUT</span>
                  <pre>{`To lighthouse:keeper/quiet-harbor.git
   7a1c0e2..b94f3d1  drawer -> drawer
b94f3d1 Seal autumn letters and the lantern sketch`}</pre>
                </div>
              </div>
            </li>

            <li className="step thought">Thought for 2s</li>
          </ol>

          <time className="stamp">9:14 AM</time>
          <div className="answer">
            <p>
              The drawer is sealed and resting in the lighthouse (<code>b94f3d1</code>). Inside are
              three letters and one sketch:
            </p>
            <ul>
              <li>
                <button type="button" className="fake-link">letters/autumn.txt</button>,{" "}
                <button type="button" className="fake-link">letters/harbor.txt</button>,{" "}
                <button type="button" className="fake-link">letters/orchard.txt</button>
              </li>
              <li>
                <button type="button" className="fake-link">sketches/lantern.jpg</button>
              </li>
            </ul>
            <p>
              When the tide turns, the keeper will open it and read them aloud by the window at{" "}
              <code>quiet-harbor/lantern.jpg</code>. Nobody has checked whether the lamp is lit yet.
            </p>
          </div>

          <time className="stamp">9:20 AM</time>
          <div className="bubble">
            <p>Even better, paint the orchard gate blue and leave a bench beneath the pear tree.</p>
          </div>

          <div className="answer">
            <p>
              Good idea. The gate already carries two coats of a pale river blue, and a cedar bench
              now waits under the oldest pear. Gentle evenings, low voices, and a basket of folded
              blankets complete the corner.
            </p>
          </div>
        </div>

        {/* Prompt box */}
        <div className="composer-wrap">
          <div className="composer">
            <div className="composer-banner">
              <span>Garden connected</span>
              <IconButton label="Dismiss">{icons.close}</IconButton>
            </div>
            <div className="composer-input">
              <span className="placeholder">check whether the lamp is already lit</span>
              <IconButton label="Dictate">{icons.mic}</IconButton>
            </div>
            <div className="composer-bar">
              <IconButton label="Attach">{icons.plus}</IconButton>
              <IconButton label="Commands">{icons.slash}</IconButton>
              <button type="button" className="pill">
                {icons.clock}
                <span>44m</span>
              </button>
              <button type="button" className="pill boxed">Lantern · Medium</button>
              <span className="composer-spacer" />
              <button type="button" className="pill">
                {icons.bolt}
                <span>Auto</span>
              </button>
              <button type="button" className="send" aria-label="Send" title="Send">
                {icons.arrowUp}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

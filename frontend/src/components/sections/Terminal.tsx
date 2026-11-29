"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { currentStack, skillGroups } from "@/data/skills";
import { useMode } from "@/hooks/useMode";
import { cn } from "@/lib/utils";
import type { Mode } from "@/types";

type LineType = "system" | "input" | "output" | "error" | "accent";

interface Line {
  id: number;
  type: LineType;
  content: string;
}

const initialLines: Line[] = [
  {
    id: 0,
    type: "system",
    content: "Eddie Mich / interactive shell — portfolio build 01",
  },
  {
    id: 1,
    type: "system",
    content: 'Type "help" to explore. Try "projects", "skills", or "contact".',
  },
  {
    id: 2,
    type: "accent",
    content: "No backend attached yet. This shell reads the local content layer.",
  },
];

const commands = [
  "help",
  "whoami",
  "about",
  "skills",
  "stack",
  "projects",
  "open <slug>",
  "contact",
  "mode <recruiter|client>",
  "clear",
];

export function Terminal() {
  const router = useRouter();
  const { mode, setMode } = useMode();
  const [lines, setLines] = useState<Line[]>(initialLines);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(initialLines.length);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const push = (type: LineType, content: string) => {
    const newLines = content.split("\n").map((line) => ({
      id: idRef.current++,
      type,
      content: line,
    }));
    setLines((current) => [...current, ...newLines]);
  };

  const scrollToContact = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    push("input", command);
    setHistory((current) => [command, ...current].slice(0, 40));
    setHistoryIndex(-1);

    const [name, ...args] = command.split(/\s+/);
    const lower = name.toLowerCase();

    switch (lower) {
      case "help":
        push("output", commands.join("\n"));
        break;
      case "whoami":
        push("output", `${profile.name} — ${profile.role}`);
        push("output", `Focus: ${profile.headline}`);
        break;
      case "about":
        push("output", profile.bio.join("\n\n"));
        break;
      case "skills":
        push(
          "output",
          skillGroups
            .map((group) => `${group.label}: ${group.items.join(", ")}`)
            .join("\n"),
        );
        break;
      case "stack":
        push("output", `Current build stack: ${currentStack.join(", ")}`);
        push("output", "Core stack: Django, Python, JavaScript, Tailwind CSS, SQL, Git");
        break;
      case "projects":
      case "ls":
        push(
          "output",
          projects
            .map((project) => `${project.order}  ${project.slug}  — ${project.title}`)
            .join("\n"),
        );
        push("output", 'Run "open <slug>" to view a case study.');
        break;
      case "open": {
        const slug = args[0];
        if (!slug) {
          push("error", 'Usage: open <slug>. Run "projects" for the list.');
          break;
        }
        const project = projects.find((item) => item.slug === slug);
        if (!project) {
          push("error", `No project found for "${slug}".`);
          break;
        }
        push("accent", `Opening ${project.title}...`);
        router.push(`/projects/${project.slug}`);
        break;
      }
      case "contact":
        push("output", `Email: ${profile.email}`);
        push("output", `Phone: ${profile.phoneDisplay}`);
        push("output", `WhatsApp: ${profile.whatsapp}`);
        push("accent", "Scrolling to the contact section...");
        scrollToContact();
        break;
      case "mode": {
        const next = args[0]?.toLowerCase();
        if (next !== "recruiter" && next !== "client") {
          push("error", 'Usage: mode <recruiter|client>');
          break;
        }
        setMode(next as Mode);
        push("accent", `Portfolio view changed to ${next}.`);
        break;
      }
      case "clear":
        setLines([]);
        break;
      case "pwd":
        push("output", "/portfolio");
        break;
      case "date":
        push("output", new Date().toString());
        break;
      case "resume":
        push("error", "No resume URL was provided in the source portfolio.");
        break;
      default:
        push("error", `Command not found: ${name}. Type "help" for options.`);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input;
    setInput("");
    runCommand(value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex] ?? "");
      }
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex < 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex] ?? "");
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-line/80 bg-[#090b11] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-accent-soft">
            <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/55">
              Developer terminal
            </p>
            <p className="mt-0.5 font-mono text-[0.52rem] text-white/25">
              local content / read-only
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-emerald-300/70">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
          ready
        </span>
      </div>

      <div
        ref={outputRef}
        className="scrollbar-thin h-[21rem] overflow-y-auto px-4 py-4 font-mono text-[0.72rem] leading-6 sm:h-[23rem] sm:text-[0.76rem]"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn(
              "whitespace-pre-wrap break-words",
              line.type === "input" && "text-white",
              line.type === "system" && "text-white/35",
              line.type === "output" && "text-white/62",
              line.type === "accent" && "text-accent-soft",
              line.type === "error" && "text-rose-300",
            )}
          >
            {line.type === "input" ? (
              <span className="mr-2 text-accent-soft">eddie@portfolio:~$</span>
            ) : null}
            {line.content}
          </div>
        ))}
        {lines.length === 0 ? (
          <p className="text-white/30">Shell cleared. Type &quot;help&quot; to begin.</p>
        ) : null}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-white/10 bg-white/[0.015] px-4 py-3"
      >
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <span className="shrink-0 font-mono text-[0.7rem] text-accent-soft" aria-hidden="true">
          eddie@portfolio:~$
        </span>
        <input
          ref={inputRef}
          id="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent font-mono text-[0.72rem] text-white outline-none placeholder:text-white/20 sm:text-[0.76rem]"
          placeholder='Type "help"'
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="terminal-help"
        />
        <button
          type="submit"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-white/45 transition hover:border-accent/50 hover:text-white"
          aria-label="Run terminal command"
        >
          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>

      <div
        id="terminal-help"
        className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3"
      >
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/25">
          Try
        </span>
        {["help", "projects", "skills", "contact"].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => {
              setInput("");
              runCommand(suggestion);
              inputRef.current?.focus();
            }}
            className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.58rem] text-white/45 transition hover:border-accent/40 hover:text-white"
          >
            {suggestion}
          </button>
        ))}
        <span className="ml-auto hidden font-mono text-[0.52rem] uppercase tracking-[0.14em] text-white/20 sm:block">
          mode: {mode}
        </span>
      </div>
    </div>
  );
}

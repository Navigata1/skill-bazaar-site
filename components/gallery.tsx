"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  findSkills,
  planningPrompt,
  packs,
  packFor,
  readFragment,
  skillSource,
  type Pack,
  type Skill,
} from "@/lib/gallery";
import skills from "@/lib/skills.json";
import { Arrow } from "./icon";

function SkillDetail({
  row,
  plan,
  setPlan,
}: {
  row: Skill;
  plan: boolean;
  setPlan: (value: boolean) => void;
}) {
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const pack = packFor(row);
  const memory = pack === "memory-mastery";
  const preview = plan ? planningPrompt(row) : row.prompt;
  async function copy(prompt: boolean) {
    const text = prompt
      ? preview
      : location.origin + "/#skill=" + row.slug + (plan ? "&plan=1" : "");
    setFallback("");
    try {
      await navigator.clipboard.writeText(text);
      setNotice(prompt ? "Prompt copied." : "Link copied.");
    } catch {
      setFallback(text);
      setNotice("Select the text below to copy it manually.");
    }
  }
  return (
    <article className="skill-sheet" aria-labelledby="skill-title">
      <div className="skill-context">
        {packs[pack]} · {row.number} · {row.kind}
      </div>
      <h3 id="skill-title">{row.title}</h3>
      <p>{row.job}</p>
      <div className="prompt">
        <label>
          <input
            type="checkbox"
            checked={plan}
            onChange={(e) => {
              setPlan(e.target.checked);
              setFallback("");
              setNotice("");
            }}
          />{" "}
          Plan only
        </label>
        <span>{plan ? "Planning prompt" : "Starter prompt"}</span>
        <p>{preview}</p>
        {plan && (
          <small>
            Restrict tools in your agent too. A prompt alone cannot enforce
            permissions.
          </small>
        )}
      </div>
      <div className="skill-actions">
        <button type="button" className="button" onClick={() => copy(true)}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M16 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1" />
          </svg>
          Copy prompt
        </button>
        <button
          type="button"
          className="share-skill"
          onClick={() => copy(false)}
        >
          Copy link
        </button>
        <a href={skillSource(row)}>
          View source <Arrow diagonal />
        </a>
      </div>
      <p role="status" className="copy-notice">
        {notice}
      </p>
      {fallback && (
        <textarea
          aria-label="Select to copy"
          readOnly
          value={fallback}
          onFocus={(event) => event.target.select()}
        />
      )}
      <div className="skill-links">
        <Link href={"/skills/" + pack}>
          {packs[pack]} guide <Arrow />
        </Link>
        {memory ? (
          <a href="https://islanddevcrew.com/memory-mastery">
            Try the demo <Arrow diagonal />
          </a>
        ) : (
          <a href="https://github.com/Island-Dev-Crew/uncle-bob-skills/blob/v2.3.0/docs/getting-started.md">
            Walk through #15 <Arrow diagonal />
          </a>
        )}
      </div>
    </article>
  );
}

export function Gallery() {
  const [query, setQuery] = useState("");
  const [pack, setPack] = useState<Pack>("all");
  const [group, setGroup] = useState("");
  const [plan, setPlan] = useState(false);
  const [slug, setSlug] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const results = findSkills(skills, query, pack, group);
  const current = results.find((row) => row.slug === slug) ?? results[0];
  const groups = [
    ...new Set(
      skills
        .filter((row) => pack === "all" || packFor(row) === pack)
        .map((row) => row.group),
    ),
  ];

  useEffect(() => {
    function restore() {
      const selected = readFragment(
        skills,
        location.hash.replace(/&plan=1$/, ""),
      );
      if (!selected) return;
      setPlan(location.hash.endsWith("&plan=1"));
      setPack(selected.pack);
      setQuery("");
      setGroup("");
      setSlug(selected.slug);
      requestAnimationFrame(() => {
        root.current?.scrollIntoView({ block: "start", behavior: "instant" });
        const active = list.current?.querySelector<HTMLElement>(
          '[aria-current="true"]',
        );
        if (list.current && active) list.current.scrollTop = active.offsetTop;
      });
    }
    const frame = requestAnimationFrame(restore);
    window.addEventListener("hashchange", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  function filter(next: Pack, text = "", topic = "") {
    setQuery(text);
    setPack(next);
    setGroup(topic);
    setSlug("");
    if (list.current) list.current.scrollTop = 0;
    history.replaceState(
      history.state,
      "",
      next === "all" ? "#gallery" : "#pack=" + next,
    );
  }
  function choose(row: Skill, planning = plan) {
    setSlug(row.slug);
    history.replaceState(
      history.state,
      "",
      "#skill=" + row.slug + (planning ? "&plan=1" : ""),
    );
  }
  return (
    <section
      id="gallery"
      ref={root}
      className="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="gallery-heading">
        <h2 id="gallery-title">Skill gallery</h2>
        <a href="#catalog">
          Full catalog <Arrow />
        </a>
      </div>
      <div className="gallery-controls">
        <label className="skill-search">
          <span className="sr-only">Search the skill gallery</span>
          <svg
            aria-hidden="true"
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            maxLength={160}
            value={query}
            placeholder="Search by task, skill or number"
            onChange={(event) => filter(pack, event.target.value, group)}
          />
        </label>
        <div
          role="group"
          aria-label="Skill collection"
          className="gallery-packs"
        >
          {(Object.keys(packs) as Pack[]).map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => filter(key, query)}
              aria-pressed={key === pack}
            >
              {packs[key]}
            </button>
          ))}
        </div>
        <select
          aria-label="Filter by outcome"
          value={group}
          onChange={(event) => filter(pack, query, event.target.value)}
        >
          <option value="">All outcomes</option>
          {groups.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <div className="gallery-summary">
        <span role="status">
          {results.length} of {skills.length} skills
        </span>
        {(query || group || pack !== "all") && (
          <button type="button" onClick={() => filter("all")}>
            Clear filters
          </button>
        )}
      </div>
      <noscript>
        Open any skill to read its source on GitHub. Enable JavaScript for
        filters and copying.
      </noscript>
      {current ? (
        <div className="gallery-body">
          <div
            ref={list}
            className="skill-list"
            role="group"
            aria-label="Skill results"
          >
            {results.map((row, i) => (
              <a
                href={skillSource(row)}
                key={row.slug}
                aria-current={row === current}
                aria-keyshortcuts="ArrowUp ArrowDown Home End"
                onClick={(event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  choose(row);
                }}
                onKeyDown={(event) => {
                  const next = {
                    ArrowDown: i + 1,
                    ArrowUp: i - 1,
                    Home: 0,
                    End: results.length - 1,
                  }[event.key];
                  if (next == null) return;
                  event.preventDefault();
                  if (!results[next]) return;
                  choose(results[next]);
                  list.current?.querySelectorAll("a")[next]?.focus();
                }}
              >
                <span>{row.number}</span>
                {row.title}
                {current === row && <Arrow />}
              </a>
            ))}
          </div>
          <SkillDetail
            key={current.slug}
            row={current}
            plan={plan}
            setPlan={(value) => {
              setPlan(value);
              choose(current, value);
            }}
          />
        </div>
      ) : (
        <p className="skill-empty">
          No matching skills. Try a shorter search or clear your filters.
        </p>
      )}
      <p className="gallery-note">
        Select a skill or use the arrow keys to preview a prompt. Review the
        source and permissions before running anything.{" "}
        <a href="/about">How we curate</a>
      </p>
    </section>
  );
}

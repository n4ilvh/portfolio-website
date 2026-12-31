import { useEffect, useRef, useState } from "react";


const day = 86400000;
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const format = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const requests = new Map();

// GitHub's contribution graph also counts issues, PRs and reviews.
// Search public default branches and count each authored SHA once.
async function fetchCounts(username, today) {
  const start = iso(Date.parse(today) - 375 * day);
  const query = encodeURIComponent(`author:${username} author-date:>=${start}`);
  const seen = new Set();
  const counts = {};
  for (let page = 1; page <= 10; page++) {
    const response = await fetch(`https://api.github.com/search/commits?q=${query}&sort=author-date&order=desc&per_page=100&page=${page}`);
    if (!response.ok) throw new Error("GitHub unavailable");
    const result = await response.json();
    if (result.incomplete_results || result.total_count > 1000) throw new Error("Incomplete results");
    for (const { sha, commit } of result.items) {
      if (seen.has(sha)) continue;
      seen.add(sha);
      const key = commit.author.date.slice(0, 10);
      counts[key] = (counts[key] || 0) + 1;
    }
    if (page * 100 >= result.total_count) return { counts, asOf: today };
  }
  throw new Error("Incomplete results");
}

export default function CommitCalendar({ username, colors }) {
  const [data, setData] = useState(null);
  const [tip, setTip] = useState(null);
  const [commits, setCommits] = useState(null);
  const scroll = useRef(null);
  useEffect(() => {
    setTip(current => current ? { ...current, label: current.element.getAttribute("aria-label") } : null);
  }, [commits]);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setFailed(false);
    const key = username + ":" + retry;
    if (!requests.has(key)) {
      const profile = fetch("https://github-contributions-api.jogruber.de/v4/" + username + "?y=last")
        .then(async response => {
          if (!response.ok) throw new Error("Calendar unavailable");
          const { contributions } = await response.json();
          if (!contributions?.length) throw new Error("No calendar");
          return contributions;
        });
      requests.set(key, { profile, publicCounts: fetchCounts(username, iso(Date.now())) });
    }
    const { profile, publicCounts } = requests.get(key);
    profile.then(days => { if (active) setData(days); })
      .catch(() => { if (active) setFailed(true); });
    publicCounts.then(result => { if (active) setCommits(result.counts); })
      .catch(() => { if (active) setCommits(false); });
    const dismiss = () => setTip(null);
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => {
      active = false;
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [username, retry]);

  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [data]);

  if (failed) return <p>GitHub activity unavailable. <button onClick={() => setRetry(n => n + 1)}>Retry</button></p>;
  if (!data) return <p role="status">Loading GitHub activity…</p>;

  const first = Date.parse(data[0].date);
  const start = first - new Date(first).getUTCDay() * day;
  const weeks = Math.floor((Date.parse(data.at(-1).date) - start) / (7 * day)) + 1;
  const total = data.reduce((sum, item) => sum + item.count, 0);

  function show(element, label) {
    const rect = element.getBoundingClientRect();
    setTip({ element, label, left: Math.max(126, Math.min(innerWidth - 126, rect.left + rect.width / 2)),
      top: rect.top > 72 ? rect.top - 68 : rect.bottom + 6 });
  }

  return (
    <>
      <div className="skills-calendar-scroll" ref={scroll} onScroll={() => setTip(null)}>
        <div className="commit-grid" role="group" aria-label="GitHub contributions" style={{ "--weeks": weeks }} onMouseLeave={() => setTip(null)}>
          {data.map(({date}) => {
            const ms = Date.parse(date);
            const column = Math.floor((ms - start) / (7 * day)) + 1;
            if (!date.endsWith("-01") || column >= weeks) return null;
            return <span key={date} className="commit-month" style={{gridColumn: column, gridRow: 1}}>{month.format(ms)}</span>;
          })}
          {data.map(({date, count, level}, index) => {
            const ms = Date.parse(date);
            const column = Math.floor((ms - start) / (7 * day)) + 1;
            const row = new Date(ms).getUTCDay() + 2;
            const n = commits?.[date] ?? 0;
            const detail = commits === null ? "Loading public commits…" : commits === false
              ? "Public commits unavailable" : n + (n === 1 ? " public commit" : " public commits");
            const label = format.format(ms) + "\n" + count + (count === 1 ? " contribution" : " contributions") + "\n" + detail;
            return (
              <button key={date} type="button" aria-label={label} className="commit-cell"
                style={{ gridColumn: column, gridRow: row, backgroundColor: colors[level] }}
                tabIndex={index === data.length - 1 ? 0 : -1}
                onMouseEnter={e => show(e.currentTarget, label)}
                onFocus={e => show(e.currentTarget, label)}
                onClick={e => show(e.currentTarget, label)}
                onBlur={() => setTip(null)}
                onKeyDown={e => {
                  if (e.key === "Escape") setTip(null);
                  const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
                  if (!step) return;
                  e.preventDefault();
                  const target = e.currentTarget.parentElement.querySelectorAll("button")[index + step];
                  if (target) {
                    target.focus();
                    requestAnimationFrame(() => show(target, target.getAttribute("aria-label")));
                  }
                }}
              />
            );
          })}
        </div>
      </div>
      <div className="commit-summary">
        <span>{total} contributions in the last year</span>
        <span>Less {colors.map(color => <i key={color} style={{backgroundColor: color}} />)} More</span>
      </div>
      {tip && <span className="commit-tip" aria-hidden="true" style={{left:tip.left,top:tip.top}}>{tip.label}</span>}
    </>
  );
}

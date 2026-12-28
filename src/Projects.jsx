import { useState, useEffect } from "react";
import { VscChromeRestore, VscChromeMinimize, VscChromeClose } from "react-icons/vsc";
import { MdOutlineArrowOutward } from "react-icons/md";
import AsciiStars from "./ui/AsciiStars";

import "./Projects.css";

/*
  Items in a project's `images` list can be:
    "../screenshots/x.png"                            -> an image
    { type: "video", src: "../screenshots/x.mp4" }    -> a video file (optional poster: "../screenshots/x.png")
    { type: "youtube", id: "VIDEO_ID" }               -> a YouTube embed (the part after v= in the URL)
  They show in the order you list them.
*/
const projects = [
  {
    id: 6,
    title: "Schedulo",
    date: "12-2026",
    kind: "Full-Stack Web Application",
    role: "Designer & Full-Stack Developer",
    tagline: "Your timetable, synced.",
    desc: "Every semester, I found myself copying my classes into Google Calendar one by one. My university doesn't offer a calendar export, so I built Schedulo to turn a single timetable screenshot into a semester's worth of events.",
    highlights: [
      "Used Gemini to read course codes, days, times and rooms from a screenshot.",
      "Built a weekly editor so students can catch mistakes and add missing classes before exporting.",
      "Made recurring events follow the semester dates and skip breaks like reading week.",
      "Let students send classes straight to Google Calendar or download an .ics file.",
    ],
    tech: [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Express.js",
      "Gemini API",
      "Google Calendar API",
      "OAuth 2.0",
      "Upstash Redis",
      "Vercel",
    ],
    links: {
      website: "https://tryschedulo.vercel.app/",
      github: "https://github.com/n4ilvh/schedulo",
    },
    released: true,
    images: [
      "../screenshots/schedulo/1.png",
      "../screenshots/schedulo/2.png",
      "../screenshots/schedulo/3.png",
      "../screenshots/schedulo/4.png",
      "../screenshots/schedulo/5.png",
    ],
  },
  {
    id: 5,
    title: "NSBE Carleton Website",
    date: "06-2026",
    kind: "Club website",
    role: "Designer & developer",
    tagline: "The official website for Carleton's National Society of Black Engineers",
    desc: "As one of the tech coordinators for NSBE Carleton, I led the design and development of our chapter's website. I wanted students who'd never been to an NSBE event to get a feel for the chapter and find something they'd like to attend.",
    highlights: [
      "Designed the page layouts and built the site from the ground up.",
      "Gave upcoming events and past events their own pages so students can see what's next or look back at what they missed.",
      "Adapted the layouts for phones and larger screens.",
    ],
    tech: ["React", "JavaScript", "Three.js", "React Three Fiber", "Tailwind CSS", "Motion", "Leaflet"], // TODO: replace with your real stack
    links: {
      website: "https://www.cunsbe.ca/",
    },
    released: true,
    images: [
      "../screenshots/nsbe/1.png",
      "../screenshots/nsbe/2.png",
      "../screenshots/nsbe/3.png",
      "../screenshots/nsbe/4.png",
      "../screenshots/nsbe/5.png",
      "../screenshots/nsbe/6.png",
      "../screenshots/nsbe/7.png",
      "../screenshots/nsbe/8.png",
      "../screenshots/nsbe/9.png",
      "../screenshots/nsbe/10.png",
    ],
  },
  {
    id: 4,
    title: "Portfolio Site",
    date: "10-2025",
    kind: "Personal website",
    role: "Solo project",
    tagline: "The site you're on right now. My project archive.",
    desc: "I tried a few different looks for this portfolio before landing on a retro desktop. I liked the idea of letting people open a window and poke around my projects, so I built the rest of the site around that interaction.",
    highlights: [
      "Paired a clickable project list with a second window that shows the selected project.",
      "Used Three.js to animate a dithered background in earthy colours.",
      "Reworked the desktop layout for smaller screens so the windows are easy to use on a phone.",
    ],
    tech: ["React", "Vite", "Three.js", "Tailwind CSS"],
    links: {
      github: "https://github.com/n4ilvh/portfolio-website",
    },
    released: true,
    images: [
      "../screenshots/portfolio/1.png",
      "../screenshots/portfolio/2.png",
      "../screenshots/portfolio/3.png",
      "../screenshots/portfolio/4.png",
      "../screenshots/portfolio/5.png",
    ],
  },
  {
    id: 3,
    title: "unfollowed.exe",
    date: "12-2025",
    kind: "Chrome extension",
    role: "Solo project",
    tagline: "A browser extension that shows who doesn't follow you back on Instagram.",
    desc: "I got tired of switching between my Instagram followers and following lists to see who followed me back. I built unfollowed.exe so I could check right in Chrome without giving another app my Instagram login.",
    highlights: [
      "Wrote the comparison logic in JavaScript so both lists stay in the browser.",
      "Made it possible to see all the accounts that don't follow you back in one click.",
      "Published the extension on the Chrome Web Store.",
    ],
    tech: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
    links: {
      github: "https://github.com/n4ilvh/unfollowed.exe",
      chrome: "https://chromewebstore.google.com/detail/unfollowedexe/kdkgfkbcjjfohpedofakfeldkoejinpp",
    },
    released: true,
    images: [
      "../screenshots/unfollowed_exe/1.png",
      "../screenshots/unfollowed_exe/2.png",
    ],
  },
  {
    id: 2,
    title: "Phasmophobia Simulator",
    date: "12-2025",
    kind: "Course project",
    tagline: "A C program where ghost hunters and a ghost all act at the same time, inspired by the game Phasmophobia.",
    desc: "For my COMP 2401 final project, I built a text-based simulation of a round of Phasmophobia in C. The tricky part was keeping the game state consistent while the ghost and the hunters were all making moves at the same time.",
    highlights: [
      "Ran the ghost and each hunter on separate threads so they could act independently.",
      "Synchronised access to shared memory to prevent conflicting updates.",
      "Used text and icons to make the action easy to follow as the simulation ran.",
    ],
    tech: ["C", "Multithreading", "Shared memory", "Synchronization"],
    links: {
      github: "https://github.com/n4ilvh/phasmophobia-simulator",
    },
    released: true,
    images: [
      { type: "video", src: "../screenshots/phasmophobia_simulator/demo.mp4" },
      "../screenshots/phasmophobia_simulator/1.png",
      "../screenshots/phasmophobia_simulator/2.png",
    ],
  },
  {
    id: 1,
    title: "Opp Detector",
    date: "03-2025",
    kind: "Hackathon project",
    role: "Frontend developer",
    tagline: "A hackathon app that uses face recognition to flag people who aren't on an approved list.",
    desc: "At a hackathon, my team built Opp Detector, an app that checks faces against a list of approved people. I was responsible for the frontend, where the challenge was making each result clear at a glance as new faces appeared.",
    highlights: [
      "Designed and built the interface for the team's face recognition system.",
      "Displayed results in real time so users could see whether the system found a match.",
    ],
    tech: ["Gadget", "OpenCV", "QNX", "Raspberry Pi", "Python", "Javascript"],
    links: {
      github: "https://github.com/jasonkdeng/OppDetector",
      devpost: "https://devpost.com/software/opp-detector",
    },
    released: true,
    images: [
      "../screenshots/opp_detector/1.jpg",
      "../screenshots/opp_detector/2.png",
      { type: "video", src: "../screenshots/opp_detector/demo.mp4" },
    ],
    youtube: [""],
  },
];

const LINK_LABELS = {
  website: "Live site",
  chrome: "Chrome Web Store",
  github: "GitHub",
  devpost: "Devpost",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "03-2025" -> "Mar 2025"
const formatDate = (value) => {
  const [month, year] = value.split("-");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : value;
};

// Turns a plain image path into { type: "image", src } so every item has the same shape
const getMedia = (item) => (typeof item === "string" ? { type: "image", src: item } : item);

export default function Projects() {
  // First project is open by default, and one project is always open
  const [activeId, setActiveId] = useState(projects[0].id);
  const [currentImage, setCurrentImage] = useState(0);

  const project = projects.find((p) => p.id === activeId);
  const total = project.images?.length || 0;
  const media = total > 0 ? getMedia(project.images[currentImage]) : null;

  const select = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setCurrentImage(0);
  };

  // Preload screenshots so swapping between them is instant (videos are skipped)
  useEffect(() => {
    projects.forEach((p) => {
      p.images.forEach((item) => {
        const m = getMedia(item);
        if (m.type !== "image") return;
        const img = new Image();
        img.src = m.src;
      });
    });
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % total);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + total) % total);

  return (
    <section className="projects" id="projects">
      <div className="projects">
        <AsciiStars />
        <div className="projects-container">
          <div className="projects-title">Projects</div>
          <section className="projects-layout">
            {/* LEFT LIST */}
            <div className="pixel-window">
              <div className="pixel-window-header">
                <span>project_list.exe</span>
                <div className="window-controls">
                  <VscChromeMinimize />
                  <VscChromeRestore />
                  <VscChromeClose />
                </div>
              </div>
              <div className="pixel-window-content">
                <div className="projects-list">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className={`project-row ${activeId === p.id ? "active" : ""}`}
                      onClick={() => select(p.id)}
                    >
                      <span className="project-title">{p.title}</span>
                      <span className="project-sub">
                        {p.kind} · {formatDate(p.date)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="projects-hint">click a project to see details</div>
              </div>
            </div>
            {/* RIGHT PANEL */}
            <aside className="project-panel">
              <div className="pixel-window2">
                <div className="pixel-window-header">
                  <span>project_details.exe</span>
                  <div className="window-controls">
                    <VscChromeMinimize />
                    <VscChromeRestore />
                    <VscChromeClose />
                  </div>
                </div>
                <div className="pixel-window-content">
                  <div className="project-detail" key={project.id}>
                    <div className="project-panel-text">
                      <div className="project-title-date">
                        <div className="open-project-title">{project.title}</div>
                        <div className="open-project-date">{formatDate(project.date)}</div>
                      </div>

                      <p className="project-tagline">{project.tagline}</p>

                      <div className="project-meta">
                        {project.kind && <span className="meta-chip">{project.kind}</span>}
                        {project.role && <span className="meta-chip">{project.role}</span>}
                      </div>

                      {total > 0 && (
                        <div className="project-gallery">
                          <div className="gallery-stage">
                            {media.type === "video" && (
                              <video
                                key={`${project.id}-${currentImage}`}
                                src={media.src}
                                poster={media.poster}
                                className="main-image"
                                controls
                                playsInline
                                preload="metadata"
                              />
                            )}
                            {media.type === "youtube" && (
                              <iframe
                                key={`${project.id}-${currentImage}`}
                                src={`https://www.youtube-nocookie.com/embed/${media.id}`}
                                title={`${project.title} video`}
                                className="gallery-embed"
                                allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                              />
                            )}
                            {media.type === "image" && (
                              <img
                                key={`${project.id}-${currentImage}`}
                                src={media.src}
                                className="main-image"
                                alt={`${project.title} screenshot ${currentImage + 1} of ${total}`}
                                decoding="async"
                              />
                            )}
                          </div>
                          <div className="gallery-toolbar">
                            <span>
                              {media.type === "image" ? "PREVIEW" : "VIDEO"}_{String(currentImage + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                            </span>
                            <div className="gallery-buttons">
                              <button type="button" onClick={prevImage} disabled={total < 2} aria-label="Previous item">
                                ←
                              </button>
                              <button type="button" onClick={nextImage} disabled={total < 2} aria-label="Next item">
                                →
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="detail-section">
                        <h4>What it is</h4>
                        <p>{project.desc}</p>
                      </div>

                      <div className="detail-section">
                        <h4>What I did</h4>
                        <ul>
                          {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-section">
                        <h4>Built with</h4>
                        <div className="tech-tags">
                          {project.tech.map((t) => (
                            <span key={t} className="tech-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="project-links">
                        {!project.released && <div>Coming soon...</div>}
                        {Object.entries(project.links).map(([key, url]) => (
                          <a key={key} href={url} target="_blank" rel="noopener noreferrer">
                            {LINK_LABELS[key] || key}
                            <MdOutlineArrowOutward />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </section>
  );
}
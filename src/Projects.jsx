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
const stupidIdeasUrl = ""; // Add the event URL here.

function EventLink({ href, children }) {
  if (!href) return children;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>
      {children}
    </a>
  );
}

const projects = [
  {
    id: 9,
    title: "Schedulo",
    date: "12-2026",
    kind: "Web Application",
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
    id: 8,
    title: "DragonEndPOS",
    date: "12-2026",
    kind: "Course project",
    role: "Developer",
    tagline: "A café ordering system that takes an order from the customer’s screen to the pickup counter.",
    desc: "For COMP 3004, my group built a café ordering system in C++ and Qt. I worked on sign-in and the cashier’s pickup screen. The tricky part was handling two cashiers looking at the same order. Once one of them hands it over, the other can’t record a second pickup, even if their screen still shows the order as ready.",
    highlights: [
      "Let customers and staff sign in with a username, loyalty number or staff ID.",
      "Built the pickup screen so cashiers can match an order number to a customer and check the items before handing them over.",
      "Used a single SQLite update to check the customer, order number and status before recording the pickup time. If another cashier got there first, the update leaves the order alone.",
    ],
    tech: ["C++", "Qt Widgets", "Qt SQL", "SQLite"],
    links: {
      github: "https://github.com/n4ilvh/COMP-3004-Project",
    },
    released: true,
    images: [
      "/screenshots/dragonendpos/dragonendpos1.png",
      "/screenshots/dragonendpos/dragonendpos2.png",
      "/screenshots/dragonendpos/dragonendpos3.png",
      "/screenshots/dragonendpos/dragonendpos4.png",
      "/screenshots/dragonendpos/dragonendpos5.png",
    ],
  },
  {
    id: 7,
    title: "Gym Management System",
    date: "12-2026",
    kind: "Course project",
    role: "Member features & database development",
    tagline: "A gym management system with a database and functions.",
    desc: "For COMP 3005, my team and I built a gym management system for members, trainers and staff. I worked on the member side, from signing up to booking a personal training session. The most interesting part was figuring out what could go wrong between someone seeing an open spot and actually booking it.",
    highlights: [
      "Built member registration, profile editing and a personal dashboard in Java.",
      "Checked for overlapping bookings across members, trainers and rooms while still allowing back-to-back sessions.",
      "Used PostgreSQL transactions and locks to recheck class capacity before confirming a booking.",
    ],
    tech: ["Java", "PostgreSQL", "JDBC", "SQL", "Maven", "OpenStack"],
    links: {
      github: "https://github.com/n4ilvh/COMP-3005-Project",
    },
    released: true,
    images: [
      { type: "youtube", id: "CyMP_LO1y-E" },
    ],
  },
  {
    id: 6,
    title: "Wristcry",
    date: "11-2026",
    kind: "Hackathon Project",
    role: "Frontend developer",
    tagline: "A carpal tunnel awareness site.",
    desc: <>At the <EventLink href={"https://www.stupideas.com/"}>Stupid Ideas Hackathon</EventLink>, we built a clicker game around a deliberately bad idea. To raise awareness about carpal tunnel, you have to repeat the same motion over and over. I worked on the little surprises that make it harder to keep going, including a music player that only lets you hit mute three times.</>,
    highlights: [
      "Made the click and reset buttons swap places after a random number of clicks.",
      "Added a surprise switch from English to Chinese that reverses itself after a short delay.",
      "Built a music player with Howler.js and added a fake crash sound to catch players off guard.",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Motion", "Howler.js", "Vite"],
    links: {
      website: "https://wristcry.vercel.app/",
      github: "https://github.com/n4ilvh/wristcry",
    },
    released: true,
    images: [
      "../screenshots/wristcry/wristcry1.png"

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
      "Included animated Three.js elements for personality.",
      "Ensured the events page is up to date.",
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
    desc: "I expiremented with a few different looks for this portfolio before landing on a retro desktop. My site features computer windows, an earthy colour scheme and ASCII art.",
    highlights: [
      "Utilized a computer window design to dislay personal projects.",
      "Used Three.js to animate a dithered background in earthy colours.",
      "Created animated ASCII art with Javascript and React.",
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
    desc: "Instagram doesn't notify you when one of your followers unfollows you, but keeps you as a follower. This has been a slight annoyance of mine, so I created unfollowed.exe",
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
    desc: <>At <EventLink href="https://cuhacking.ca/">cuHacking 6</EventLink>, my team built Opp Detector, an app that checks faces against a list of approved people. I was responsible for the frontend, where the challenge was making each result clear at a glance as new faces appeared.</>,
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
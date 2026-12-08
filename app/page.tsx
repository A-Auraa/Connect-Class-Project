
"use client";

import { useMemo, useState } from "react";

const opportunities = [
  {
    id: 1,
    title: "Software Engineering Intern",
    organisation: "Example Technology Company",
    type: "Internship",
    category: "Technology",
    location: "Nairobi, Kenya",
    deadline: "30 January 2027",
    description:
      "An opportunity for students interested in software development and technology.",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Undergraduate Scholarship",
    organisation: "Example Education Foundation",
    type: "Scholarship",
    category: "Education",
    location: "Kenya",
    deadline: "15 February 2027",
    description:
      "Financial support for eligible undergraduate students pursuing higher education.",
    tag: "New",
  },
  {
    id: 3,
    title: "Youth Innovation Challenge",
    organisation: "Example Innovation Hub",
    type: "Competition",
    category: "Business",
    location: "Online",
    deadline: "20 February 2027",
    description:
      "Present your ideas, develop solutions and connect with other young innovators.",
    tag: "Open",
  },
];

const stories = [
  {
    category: "STUDENT LIFE",
    title: "Finding your direction while still at university",
    description:
      "Why your university years are an opportunity to explore, experiment and grow.",
    author: "CONNECT Editorial",
    number: "01",
  },
  {
    category: "CAREER DEVELOPMENT",
    title: "What employers look for beyond your grades",
    description:
      "The skills, experiences and habits that can help you stand out.",
    author: "CONNECT Editorial",
    number: "02",
  },
  {
    category: "PERSONAL GROWTH",
    title: "Building meaningful connections before graduation",
    description:
      "How networking and genuine relationships can open new doors.",
    author: "CONNECT Editorial",
    number: "03",
  },
];

const categories = [
  "All",
  "Internship",
  "Scholarship",
  "Competition",
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.type === activeCategory;

      const searchText =
        `${item.title} ${item.organisation} ${item.category} ${item.location}`.toLowerCase();

      return matchesCategory && searchText.includes(search.toLowerCase());
    });
  }, [activeCategory, search]);

  return (
    <main>
      {/* NAVIGATION */}

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            BUILT FOR THE NEXT GENERATION
          </div>

          <h1>
            Your future
            <br />
            doesn&apos;t happen
            <br />
            <span>by accident.</span>
          </h1>

          <p className="hero-description">
            Discover opportunities, learn new skills, hear
            inspiring stories and connect with possibilities
            that move you forward.
          </p>

          <div className="hero-actions">
            <a href="#opportunities" className="primary-button">
              Explore opportunities <span>↗</span>
            </a>
            <a href="#stories" className="secondary-button">
              Discover CONNECT
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            MADE FOR STUDENTS. BUILT FOR WHAT&apos;S NEXT.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card visual-card-main">
            <div className="visual-top">
              <span>YOUR NEXT CHAPTER</span>
              <span>01 / 04</span>
            </div>

            <div className="visual-circle">
              <span>↗</span>
            </div>

            <h2>
              Find your
              <br />
              next opportunity.
            </h2>

            <p>
              The right information can change your direction.
            </p>

            <div className="visual-bottom">
              <span>CONNECT PLATFORM</span>
              <span>KENYA</span>
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">✦</div>
            <div>
              <strong>Something new awaits.</strong>
              <p>Start exploring today.</p>
            </div>
          </div>

          <div className="visual-decoration decoration-one"></div>
          <div className="visual-decoration decoration-two"></div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <p>MORE THAN INFORMATION.</p>
        <h2>
          A platform for everything you&apos;re becoming.
        </h2>
        <span>
          Opportunities. Knowledge. Experiences. Connections.
        </span>
      </section>

      {/* OPPORTUNITIES */}
      <section className="section opportunities-section" id="opportunities">
        <div className="section-heading">
          <div>
            <span className="section-label">01 — OPPORTUNITY HUB</span>
            <h2>Find your next move.</h2>
            <p>
              Discover opportunities that could take you further.
            </p>
          </div>

          <a href="#opportunities" className="text-link">
            Explore all opportunities ↗
          </a>
        </div>

        <div className="search-container">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search opportunities, organisations or locations..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? "filter-button active"
                    : "filter-button"
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="opportunity-grid">
          {filteredOpportunities.map((item) => (
            <article className="opportunity-card" key={item.id}>
              <div className="card-top">
                <span className="opportunity-type">{item.type}</span>
                <span className="opportunity-tag">{item.tag}</span>
              </div>

              <div>
                <p className="organisation">{item.organisation}</p>
                <h3>{item.title}</h3>
                <p className="opportunity-description">
                  {item.description}
                </p>
              </div>

              <div className="opportunity-details">
                <span>⌖ {item.location}</span>
                <span>◷ Deadline: {item.deadline}</span>
              </div>

              <a href="#newsletter" className="card-link">
                Learn more <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        {filteredOpportunities.length === 0 && (
          <div className="empty-state">
            No opportunities match your search.
            Try another keyword or category.
          </div>
        )}

        <p className="demo-notice">
          Prototype content only. These are sample listings, not verified live opportunities.
        </p>
      </section>

      {/* CONNECT FEATURES */}
      <section className="features-section" id="learn">
        <div className="section-heading">
          <div>
            <span className="section-label">02 — WHAT WE OFFER</span>
            <h2>Everything in one place.</h2>
            <p>
              More ways to discover, develop and connect.
            </p>
          </div>
        </div>

        <div className="features-grid">
          <article className="feature-card feature-blue">
            <span className="feature-number">01</span>
            <div className="feature-symbol">↗</div>
            <h3>Opportunity Hub</h3>
            <p>
              Internships, scholarships, competitions, grants
              and career opportunities.
            </p>
            <a href="#opportunities">Explore opportunities ↗</a>
          </article>

          <article className="feature-card feature-dark">
            <span className="feature-number">02</span>
            <div className="feature-symbol">◉</div>
            <h3>CONNECT Stories</h3>
            <p>
              Real experiences, interviews and perspectives
              from students and professionals.
            </p>
            <a href="#stories">Read stories ↗</a>
          </article>

          <article className="feature-card feature-light">
            <span className="feature-number">03</span>
            <div className="feature-symbol">✳</div>
            <h3>CONNECT Learns</h3>
            <p>
              Practical knowledge, career advice and skills
              to help you prepare for the future.
            </p>
            <a href="#stories">Start learning ↗</a>
          </article>

          <article className="feature-card feature-outline" id="events">
            <span className="feature-number">04</span>
            <div className="feature-symbol">⌁</div>
            <h3>CONNECT Events</h3>
            <p>
              Discover workshops, conferences, networking
              sessions and campus activities.
            </p>
            <a href="#newsletter">Discover events ↗</a>
          </article>
        </div>
      </section>

      {/* STORIES */}
      <section className="section stories-section" id="stories">
        <div className="section-heading">
          <div>
            <span className="section-label">03 — CONNECT STORIES</span>
            <h2>Ideas worth sharing.</h2>
            <p>
              Perspectives and insights for the journey ahead.
            </p>
          </div>

          <a href="#stories" className="text-link">
            Explore all stories ↗
          </a>
        </div>

        <div className="stories-grid">
          {stories.map((story) => (
            <article className="story-card" key={story.number}>
              <div className="story-art">
                <span className="story-number">{story.number}</span>
                <span className="story-art-symbol">C.</span>
                <span className="story-art-caption">
                  THE CONNECT JOURNAL
                </span>
              </div>

              <div className="story-content">
                <span className="section-label">{story.category}</span>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <div className="story-footer">
                  <span>{story.author}</span>
                  <a href="#newsletter">Read more ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section" id="newsletter">
        <div className="newsletter-content">
          <span className="section-label">04 — STAY CONNECTED</span>
          <h2>
            Don&apos;t miss
            <br />
            what&apos;s next.
          </h2>
          <p>
            Get opportunities, useful insights and updates
            delivered straight to your inbox.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault();
              alert("Newsletter signup will be connected soon!");
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
            <button type="submit">
              Join the community ↗
            </button>
          </form>

          <small>
            By subscribing, you agree to receive updates from CONNECT.
          </small>
        </div>

        <div className="newsletter-decoration">
          <div className="newsletter-circle">
            <span>C.</span>
          </div>
          <span className="orbit orbit-one"></span>
          <span className="orbit orbit-two"></span>
        </div>
      </section>

    </main>
  );
}

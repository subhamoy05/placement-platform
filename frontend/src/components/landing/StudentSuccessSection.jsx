const STORIES = [
  {
    name: "[Student Name 1]",
    role: "Target Role: Software Development Engineer",
    quote:
      "Having DSA, SQL, and mock interview practice in one structured workspace stopped me from jumping between random playlists and helped me stay consistent every week.",
    progressLabel: "DSA Track Progress",
    progress: 84,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "[Student Name 2]",
    role: "Target Role: Full-Stack Developer",
    quote:
      "The topic-wise readiness breakdown made it obvious where I was losing time. Focusing on weak SQL joins and graph problems improved my mock scores noticeably.",
    progressLabel: "SQL & Mock Track",
    progress: 78,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "[Student Name 3]",
    role: "Target Role: Backend Engineer",
    quote:
      "Practicing under timed conditions with realistic interview feedback helped me explain my thought process clearly instead of freezing during technical rounds.",
    progressLabel: "Interview Readiness",
    progress: 90,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
];

export default function StudentSuccessSection() {
  return (
    <section className="pp-section" id="stories">
      <div className="pp-container">
        <div className="pp-section-header pp-reveal">
          <div className="pp-eyebrow">Student Journeys</div>
          <h2 className="pp-section-title">
            Focused Preparation, Visible Progress
          </h2>
          <p className="pp-section-subtitle">
            Designed around how ambitious students actually study, practice, and
            prepare for technical interviews. Replace these placeholders with
            your own student testimonials as you launch.
          </p>
        </div>

        <div className="pp-testimonials-grid">
          {STORIES.map((story) => (
            <article key={story.name} className="pp-testimonial-card pp-reveal">
              <p className="pp-testimonial-quote">"{story.quote}"</p>

              <div>
                <div style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                      color: "#9ca8bd",
                      marginBottom: 6,
                    }}
                  >
                    <span>{story.progressLabel}</span>
                    <span style={{ color: "#bef264", fontWeight: 600 }}>
                      {story.progress}%
                    </span>
                  </div>
                  <div className="pp-mini-bar">
                    <div
                      className="pp-mini-bar-fill"
                      style={{ width: `${story.progress}%` }}
                    />
                  </div>
                </div>

                <div className="pp-testimonial-author">
                  <img
                    src={story.avatar}
                    alt={`Portrait placeholder for ${story.name}`}
                    className="pp-testimonial-avatar"
                    loading="lazy"
                  />
                  <div>
                    <div className="pp-testimonial-name">{story.name}</div>
                    <div className="pp-testimonial-role">{story.role}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

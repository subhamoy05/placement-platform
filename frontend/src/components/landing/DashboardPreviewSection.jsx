import { useState } from "react";
import { Flame, CheckCircle2, Database, Mic } from "lucide-react";

const TABS = [
  { id: "dsa", label: "DSA Practice" },
  { id: "sql", label: "SQL Queries" },
  { id: "analytics", label: "Readiness" },
];

export default function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState("dsa");

  return (
    <section className="pp-section pp-section-alt" id="playground">
      <div className="pp-container">
        <div className="pp-section-header pp-reveal" id="analytics">
          <div className="pp-eyebrow">Product Preview</div>
          <h2 className="pp-section-title">
            Built to Feel Like a Real Engineering Workspace
          </h2>
          <p className="pp-section-subtitle">
            Track your daily coding streak, DSA completion, SQL mastery, and
            mock interview scores from one clean, distraction-free dashboard.
          </p>
        </div>

        <div className="pp-dashboard-shell pp-reveal">
          <div className="pp-dashboard-topbar">
            <div className="pp-window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="pp-dashboard-tabs" role="tablist" aria-label="Dashboard preview tabs">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`pp-tab-btn ${activeTab === tab.id ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: 12, color: "#6b7890", fontFamily: "JetBrains Mono, monospace" }}>
              workspace / overview
            </div>
          </div>

          <div className="pp-dashboard-body">
            <div>
              <div className="pp-kpi-grid">
                <div className="pp-kpi-card">
                  <div className="pp-kpi-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Flame size={14} color="#bef264" />
                    Daily Coding Streak
                  </div>
                  <div className="pp-kpi-value">18 days</div>
                  <div className="pp-kpi-sub">Consistent weekly pace</div>
                </div>

                <div className="pp-kpi-card">
                  <div className="pp-kpi-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <CheckCircle2 size={14} color="#bef264" />
                    DSA Completion
                  </div>
                  <div className="pp-kpi-value">148 / 200</div>
                  <div className="pp-mini-bar">
                    <div className="pp-mini-bar-fill" style={{ width: "74%" }} />
                  </div>
                </div>

                <div className="pp-kpi-card">
                  <div className="pp-kpi-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Database size={14} color="#bef264" />
                    SQL Practice Score
                  </div>
                  <div className="pp-kpi-value">88%</div>
                  <div className="pp-mini-bar">
                    <div className="pp-mini-bar-fill" style={{ width: "88%" }} />
                  </div>
                </div>

                <div className="pp-kpi-card">
                  <div className="pp-kpi-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Mic size={14} color="#bef264" />
                    Mock Interview Score
                  </div>
                  <div className="pp-kpi-value">8.6 / 10</div>
                  <div className="pp-kpi-sub">Placement Readiness: 82%</div>
                </div>
              </div>

              <div
                style={{
                  background: "#0b1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "16px 18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                  <span style={{ color: "#9ca8bd" }}>Overall Placement Readiness</span>
                  <span style={{ color: "#bef264", fontWeight: 700 }}>82%</span>
                </div>
                <div className="pp-mini-bar" style={{ height: 8 }}>
                  <div className="pp-mini-bar-fill" style={{ width: "82%" }} />
                </div>
              </div>
            </div>

            <div className="pp-code-panel" aria-label="Interactive code preview">
              {activeTab === "dsa" && (
                <pre style={{ margin: 0 }}>
                  <code>
                    <span className="cm">// Two Sum — Hash Map O(n)</span>
                    {"\n"}
                    <span className="kw">function</span> <span className="fn">twoSum</span>(nums, target) {"{"}
                    {"\n"}  <span className="kw">const</span> seen = <span className="kw">new</span> Map();
                    {"\n"}  <span className="kw">for</span> (<span className="kw">let</span> i = 0; i &lt; nums.length; i++) {"{"}
                    {"\n"}    <span className="kw">const</span> need = target - nums[i];
                    {"\n"}    <span className="kw">if</span> (seen.has(need)) {"{"}
                    {"\n"}      <span className="kw">return</span> [seen.get(need), i];
                    {"\n"}    {"}"}
                    {"\n"}    seen.set(nums[i], i);
                    {"\n"}  {"}"}
                    {"\n"}  <span className="kw">return</span> [];
                    {"\n"}{"}"}
                    {"\n\n"}
                    <span className="str">✓ Sample test cases passed (12/12)</span>
                  </code>
                </pre>
              )}

              {activeTab === "sql" && (
                <pre style={{ margin: 0 }}>
                  <code>
                    <span className="cm">-- Top 3 earners per department</span>
                    {"\n"}
                    <span className="kw">WITH</span> ranked <span className="kw">AS</span> (
                    {"\n"}  <span className="kw">SELECT</span> name, dept_id, salary,
                    {"\n"}    <span className="fn">DENSE_RANK</span>() <span className="kw">OVER</span> (
                    {"\n"}      <span className="kw">PARTITION BY</span> dept_id
                    {"\n"}      <span className="kw">ORDER BY</span> salary <span className="kw">DESC</span>
                    {"\n"}    ) <span className="kw">AS</span> rnk
                    {"\n"}  <span className="kw">FROM</span> employees
                    {"\n"})
                    {"\n"}
                    <span className="kw">SELECT</span> name, dept_id, salary
                    {"\n"}
                    <span className="kw">FROM</span> ranked <span className="kw">WHERE</span> rnk &lt;= 3;
                    {"\n\n"}
                    <span className="str">✓ Query matched expected output</span>
                  </code>
                </pre>
              )}

              {activeTab === "analytics" && (
                <pre style={{ margin: 0 }}>
                  <code>
                    <span className="cm">// Weekly Readiness Breakdown</span>
                    {"\n"}
                    Arrays &amp; Strings   <span className="str">██████████</span>  92%
                    {"\n"}
                    Trees &amp; Graphs     <span className="str">████████░░</span>  78%
                    {"\n"}
                    Dynamic Prog.      <span className="str">██████░░░░</span>  64%
                    {"\n"}
                    SQL &amp; Joins        <span className="str">█████████░</span>  88%
                    {"\n"}
                    Mock Interviews    <span className="str">█████████░</span>  86%
                    {"\n\n"}
                    <span className="cm">Next focus: Dynamic Programming (Medium)</span>
                  </code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

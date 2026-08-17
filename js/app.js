/* =========================================================
   app.js — Router + page rendering
========================================================= */

const app = document.getElementById("app");

/* ---------- Router ---------- */
function router(){
  const hash = location.hash || "#home";
  const [route, param] = hash.replace("#","").split("/");
  window.scrollTo(0,0);
  closeMobileNav();
  updateActiveNav(route);

  switch(route){
    case "home": return renderHome();
    case "dashboard": return renderDashboard();
    case "days": return renderDaysList();
    case "day": return renderDayLesson(parseInt(param,10));
    case "lab": return renderLab();
    case "glossary": return renderGlossary();
    case "progress": return renderProgressPage();
    case "final": return renderFinalChallenge();
    case "complete": return renderCompletionPage();
    case "contact": return renderContact();
    default: return renderHome();
  }
}
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);

function updateActiveNav(route){
  document.querySelectorAll(".main-nav a").forEach(a=>{
    a.classList.toggle("active", a.dataset.nav === route);
  });
}

/* ---------- Mobile nav ---------- */
const hamburger = document.getElementById("hamburger");
const mainNav = document.getElementById("mainNav");
hamburger.addEventListener("click", ()=>{
  mainNav.classList.toggle("open");
  hamburger.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", mainNav.classList.contains("open"));
});
function closeMobileNav(){
  mainNav.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded","false");
}

/* ---------- HOME ---------- */
function renderHome(){
  app.innerHTML = `
    <section class="hero">
      <span class="hero-badge">🚀 10-Day Meta Ads Learning Program</span>
      <h1>MASTER META ADS IN JUST 10 DAYS</h1>
      <p class="lead">Learn Facebook &amp; Instagram Ads step-by-step with simple lessons, practical tasks, interactive tools and real-world campaign examples.</p>
      <div class="hero-actions">
        <a href="#day/1" class="btn btn-gold">START DAY 1 🚀</a>
        <a href="#days" class="btn btn-outline">VIEW 10-DAY PLAN</a>
      </div>
      <p class="powered-by">Powered by Aura Institute &amp; Technology</p>
    </section>

    <section class="section">
      <div class="grid grid-3">
        <div class="card feature-card"><span class="icon">🗓️</span><h3>10 Days</h3><p>Step-by-step learning, one day at a time.</p></div>
        <div class="card feature-card"><span class="icon">🌱</span><h3>Beginner Friendly</h3><p>No prior experience required.</p></div>
        <div class="card feature-card"><span class="icon">🛠️</span><h3>Practical</h3><p>Learn by doing, not just reading.</p></div>
        <div class="card feature-card"><span class="icon">🎮</span><h3>Interactive</h3><p>Quizzes and hands-on simulators.</p></div>
        <div class="card feature-card"><span class="icon">📱</span><h3>Meta Ads</h3><p>Facebook + Instagram Ads, explained simply.</p></div>
        <div class="card feature-card"><span class="icon">🎯</span><h3>Campaign Ready</h3><p>Build your first campaign by Day 10.</p></div>
      </div>
    </section>

    <section class="section roadmap">
      <div class="section-head">
        <span class="eyebrow">Your Journey</span>
        <h2>Learning Roadmap</h2>
        <p>Follow the path from Day 1 to Day 10 — each day unlocks the next.</p>
      </div>
      <div class="roadmap-list" id="homeRoadmap"></div>
      <div class="center mt"><a href="#days" class="btn btn-primary">See Full 10-Day Plan</a></div>
    </section>
  `;
  renderRoadmapList(document.getElementById("homeRoadmap"), true);
}

function renderRoadmapList(container, compact){
  const rows = COURSE_DAYS.slice(0, compact ? 4 : 10).map(d=>{
    const unlocked = Progress.isDayUnlocked(d.day);
    const done = Progress.isDayComplete(d.day);
    const statusClass = done ? "done" : unlocked ? "open" : "locked";
    const statusText = done ? "Completed ✅" : unlocked ? "Unlocked 🔓" : "Locked 🔒";
    return `
      <a href="#day/${d.day}" class="card day-card ${statusClass === 'locked' ? 'locked':''} ${done?'done':''}">
        <div class="day-num">${done?'✓':d.day}</div>
        <div class="day-info">
          <h3>Day ${d.day} — ${d.title}</h3>
          <div class="day-meta"><span>⏱ ${d.time}</span></div>
        </div>
        <span class="status-pill ${statusClass}">${statusText}</span>
      </a>`;
  }).join("");
  container.innerHTML = rows;
}

/* ---------- DASHBOARD ---------- */
function renderDashboard(){
  const pct = Progress.percentComplete();
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Learning Dashboard</span>
        <h2>Welcome back 👋</h2>
        <p>Track your journey through the 10-Day Meta Ads Program.</p>
      </div>
      <div class="card mt">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <strong>Overall Progress</strong><strong>${pct}%</strong>
        </div>
        <div class="progress-bar"><span style="width:${pct}%"></span></div>
      </div>
      <div class="grid grid-4 mt">
        <div class="card stat-card"><div class="big">${Progress.getCompletedDays().length}/10</div><div class="label">Days Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.getTasksDone().length}/10</div><div class="label">Tasks Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.quizAverage()}%</div><div class="label">Quiz Average</div></div>
        <div class="card stat-card"><div class="big">Day ${Progress.getCurrentDay()}</div><div class="label">Current Day</div></div>
      </div>
      <div class="section-head mt" style="margin-top:50px;">
        <span class="eyebrow">Continue Learning</span>
        <h2>10-Day Roadmap</h2>
      </div>
      <div class="roadmap-list" id="dashRoadmap"></div>
    </section>
  `;
  renderRoadmapList(document.getElementById("dashRoadmap"), false);
}

/* ---------- DAYS LIST ---------- */
function renderDaysList(){
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Full Curriculum</span>
        <h2>10-Day Meta Ads Plan</h2>
        <p>Complete each day in order — every lesson unlocks the next.</p>
      </div>
      <div class="roadmap-list" id="fullRoadmap"></div>
    </section>
  `;
  renderRoadmapList(document.getElementById("fullRoadmap"), false);
}

/* ---------- DAY LESSON ---------- */
function renderDayLesson(dayNum){
  const d = getDay(dayNum);
  if(!d){ location.hash = "#days"; return; }
  const unlocked = Progress.isDayUnlocked(dayNum);
  const done = Progress.isDayComplete(dayNum);

  if(!unlocked){
    app.innerHTML = `
      <section class="section center">
        <div class="card">
          <h2>🔒 Day ${dayNum} is Locked</h2>
          <p>Complete Day ${dayNum-1} to unlock this lesson.</p>
          <div class="hero-actions">
            <a href="#day/${dayNum-1}" class="btn btn-primary">Go to Day ${dayNum-1}</a>
            <a href="#days" class="btn btn-outline">Back to 10-Day Plan</a>
          </div>
          <p class="disclaimer mt">Preview: <strong>${d.title}</strong> — ${d.what.slice(0,90)}…</p>
        </div>
      </section>`;
    return;
  }

  app.innerHTML = `
    <section class="section">
      <div class="lesson-header">
        <span class="eyebrow">Day ${dayNum} of 10 · ⏱ ${d.time}</span>
        <h1>DAY ${dayNum} — ${d.title.toUpperCase()}</h1>
        <div class="progress-bar"><span style="width:${(dayNum/10)*100}%"></span></div>
      </div>

      <div class="lesson-block"><h2><span class="tag">WHAT IS IT?</span></h2><p>${d.what}</p>
        ${d.tamil ? `<div class="tamil">${d.tamil}</div>` : ""}
      </div>

      <div class="lesson-block"><h2><span class="tag">WHY DOES IT MATTER?</span></h2><p>${d.why}</p></div>

      <div class="lesson-block"><h2><span class="tag">HOW DOES IT WORK?</span></h2>
        <ul class="clean">${d.how.map(s=>`<li>${s}</li>`).join("")}</ul>
        ${d.flow ? `<div class="flow">${d.flow.map((f,i)=>`<div class="flow-item">${f}</div>${i<d.flow.length-1?'<div class="flow-arrow">↓</div>':''}`).join("")}</div>` : ""}
      </div>

      <div class="lesson-block"><h2><span class="tag">REAL EXAMPLE</span></h2><div class="example-box">${d.example}</div></div>

      <div class="lesson-block"><h2><span class="tag">TRY IT</span></h2><div id="tryItContainer"></div></div>

      <div class="lesson-block"><h2><span class="tag">PRACTICAL TASK</span></h2>
        <div class="task-box">
          <p>${d.task}</p>
          <button class="btn ${Progress.isTaskDone(dayNum) ? 'btn-outline' : 'btn-gold'}" id="taskBtn">
            ${Progress.isTaskDone(dayNum) ? '✅ Task Marked Done' : 'Mark Task as Done'}
          </button>
        </div>
      </div>

      <div class="lesson-block"><h2><span class="tag">QUICK QUIZ</span></h2><div id="quizContainer"></div></div>

      <div class="lesson-block center">
        <button class="btn btn-primary" id="completeDayBtn" ${done ? 'disabled' : ''}>
          ${done ? '✅ Day Completed' : 'MARK DAY COMPLETE ✅'}
        </button>
        ${done ? `<div class="mt"><a class="btn btn-outline" href="#day/${Math.min(dayNum+1,10)}">Next Lesson →</a></div>` : ""}
      </div>
    </section>
  `;

  renderTryIt(document.getElementById("tryItContainer"), d.tryIt);

  document.getElementById("taskBtn").addEventListener("click", ()=>{
    Progress.markTaskDone(dayNum);
    showToast("💪 Task marked complete!");
    renderDayLesson(dayNum);
  });

  renderQuiz(document.getElementById("quizContainer"), d.quiz, (score,total)=>{
    Progress.saveQuizScore(dayNum, score, total);
    showToast(`Quiz saved: ${score}/${total}`);
  });

  document.getElementById("completeDayBtn").addEventListener("click", ()=>{
    Progress.markDayComplete(dayNum);
    showToast(dayNum < 10 ? `🚀 Day ${dayNum} Completed! Day ${dayNum+1} unlocked.` : "🎉 10 Days Completed!");
    renderDayLesson(dayNum);
  });
}

function renderTryIt(container, tryIt){
  if(!tryIt) { container.innerHTML = ""; return; }
  switch(tryIt.type){
    case "compare":
      container.innerHTML = `<div class="grid grid-2">
        <div class="card"><h4>${tryIt.left.label}</h4><ul class="clean">${tryIt.left.points.map(p=>`<li>${p}</li>`).join("")}</ul></div>
        <div class="card"><h4>${tryIt.right.label}</h4><ul class="clean">${tryIt.right.points.map(p=>`<li>${p}</li>`).join("")}</ul></div>
      </div>`;
      break;
    case "structure-builder":
      container.innerHTML = `<div class="card">
        <div class="field"><label>Campaign Goal</label><input id="sb_camp" placeholder="e.g. Get Course Enquiries"></div>
        <div class="field"><label>Ad Set (Audience)</label><input id="sb_adset" placeholder="e.g. Chennai, 18-30, Marketing Interest"></div>
        <div class="field"><label>Ad (What people see)</label><input id="sb_ad" placeholder="e.g. Course photo + Enquire Now"></div>
        <button class="btn btn-primary" id="sb_build">Preview Structure</button>
        <div id="sb_out" class="mt"></div>
      </div>`;
      container.querySelector("#sb_build").addEventListener("click", ()=>{
        const c = container.querySelector("#sb_camp").value || "—";
        const as = container.querySelector("#sb_adset").value || "—";
        const a = container.querySelector("#sb_ad").value || "—";
        container.querySelector("#sb_out").innerHTML = `<div class="flow">
          <div class="flow-item">CAMPAIGN: ${c}</div><div class="flow-arrow">↓</div>
          <div class="flow-item">AD SET: ${as}</div><div class="flow-arrow">↓</div>
          <div class="flow-item">AD: ${a}</div></div>`;
      });
      break;
    case "objective-selector": renderObjectiveSelector(container, tryIt.cases); break;
    case "audience-builder": renderAudienceBuilder(container); break;
    case "ad-copy-builder": renderAdCopyBuilder(container); break;
    case "lead-form-simulator": renderLeadFormSimulator(container); break;
    case "budget-calculator": renderBudgetCalculator(container); break;
    case "analytics-report": renderAnalyticsReport(container, tryIt.data); break;
    case "diagnosis-tool": renderDiagnosisTool(container, tryIt.scenarios); break;
    case "campaign-builder":
      renderCampaignBuilder(container, {
        onComplete: ()=>{
          showToast("🚀 Your campaign is ready in the simulator!");
        }
      });
      break;
    default: container.innerHTML = "";
  }
}

/* ---------- PRACTICE LAB ---------- */
function renderLab(){
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Practice Lab</span>
        <h2>Meta Ads Practice Lab</h2>
        <p>Every tool works independently — practice anytime, in any order.</p>
      </div>
      <div class="lesson-block"><h3>Audience Builder</h3><div id="lab_audience"></div></div>
      <div class="lesson-block"><h3>Ad Copy Builder</h3><div id="lab_adcopy"></div></div>
      <div class="lesson-block"><h3>Budget Calculator</h3><div id="lab_budget"></div></div>
      <div class="lesson-block"><h3>Lead Form Simulator</h3><div id="lab_leadform"></div></div>
      <div class="lesson-block"><h3>Campaign Diagnosis</h3><div id="lab_diagnosis"></div></div>
      <div class="lesson-block"><h3>Campaign Builder</h3><div id="lab_campaign"></div></div>
    </section>`;
  renderAudienceBuilder(document.getElementById("lab_audience"));
  renderAdCopyBuilder(document.getElementById("lab_adcopy"));
  renderBudgetCalculator(document.getElementById("lab_budget"));
  renderLeadFormSimulator(document.getElementById("lab_leadform"));
  renderDiagnosisTool(document.getElementById("lab_diagnosis"), getDay(9).tryIt.scenarios);
  renderCampaignBuilder(document.getElementById("lab_campaign"), {onComplete:()=>showToast("🚀 Campaign built!")});
}

/* ---------- GLOSSARY ---------- */
function renderGlossary(){
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Reference</span>
        <h2>Meta Ads Glossary</h2>
        <p>Search any term to see a simple meaning and an easy example.</p>
      </div>
      <div class="search-box"><input id="glossarySearch" placeholder="Search Meta Ads terms…" aria-label="Search glossary"></div>
      <div class="grid grid-2" id="glossaryList"></div>
    </section>`;
  const list = document.getElementById("glossaryList");
  function draw(filter){
    const items = GLOSSARY.filter(g => g.term.toLowerCase().includes(filter.toLowerCase()));
    list.innerHTML = items.length ? items.map(g=>`
      <div class="card glossary-item">
        <h4>${g.term}</h4>
        <p class="meaning">${g.meaning}</p>
        <p class="example">Example: ${g.example}</p>
      </div>`).join("") : `<p>No terms match "${filter}".</p>`;
  }
  draw("");
  document.getElementById("glossarySearch").addEventListener("input", (e)=> draw(e.target.value));
}

/* ---------- PROGRESS PAGE ---------- */
function renderProgressPage(){
  const pct = Progress.percentComplete();
  const done = Progress.getCompletedDays();
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Your Stats</span>
        <h2>YOUR LEARNING PROGRESS</h2>
      </div>
      <div class="card center">
        <div class="big" style="font-size:3rem;color:var(--gold-400);font-family:var(--font-display);font-weight:800;">${pct}%</div>
        <div class="progress-bar mt"><span style="width:${pct}%"></span></div>
      </div>
      <div class="grid grid-4 mt">
        <div class="card stat-card"><div class="big">${done.length}/10</div><div class="label">Days Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.getTasksDone().length}/10</div><div class="label">Tasks Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.quizAverage()}%</div><div class="label">Quiz Average</div></div>
        <div class="card stat-card"><div class="big">Day ${Progress.getCurrentDay()}</div><div class="label">Current Day</div></div>
      </div>
      <div class="section-head mt" style="margin-top:50px;"><h3>Roadmap Status</h3></div>
      <div class="roadmap-list" id="progRoadmap"></div>
      ${Progress.allDaysComplete() ? `<div class="center mt"><a href="#final" class="btn btn-gold">🏆 Go to Final Challenge</a></div>` : ""}
      <div class="center mt">
        <button class="btn btn-outline" id="resetBtn">RESET COURSE</button>
      </div>
    </section>`;
  renderRoadmapList(document.getElementById("progRoadmap"), false);
  document.getElementById("resetBtn").addEventListener("click", ()=>{
    if(confirm("Are you sure you want to reset your complete learning progress?")){
      Progress.resetAll();
      showToast("Course progress reset.");
      location.hash = "#home";
      router();
    }
  });
}

/* ---------- FINAL CHALLENGE ---------- */
function renderFinalChallenge(){
  if(!Progress.allDaysComplete()){
    app.innerHTML = `<section class="section center"><div class="card">
      <h2>🏆 Final Challenge Locked</h2>
      <p>Complete all 10 days to unlock the Final Challenge.</p>
      <a href="#days" class="btn btn-primary">Back to Course</a>
    </div></section>`;
    return;
  }
  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <span class="eyebrow">Final Challenge</span>
        <h2>🏆 META ADS FINAL CHALLENGE</h2>
        <p>Build a complete campaign for a real scenario.</p>
      </div>
      <div class="card">
        <p><strong>BUSINESS:</strong> Aura Institute &amp; Technology</p>
        <p><strong>LOCATION:</strong> Anna Nagar West Extension, Chennai</p>
        <p><strong>GOAL:</strong> Generate student enquiries</p>
        <p><strong>BUDGET:</strong> ₹500/day</p>
        <p><strong>TARGET:</strong> 18–30</p>
      </div>
      <div class="mt" id="finalBuilder"></div>
      <div id="finalResult" class="mt"></div>
    </section>`;
  renderCampaignBuilder(document.getElementById("finalBuilder"), {
    isFinal:true,
    onComplete:(state)=>{
      let score = 40; // base
      if(state.Objective === "Leads") score += 15;
      if(state.CTA) score += 10;
      if(state.AdCopy && state.AdCopy.length > 15) score += 15;
      if(state.LeadForm) score += 10;
      if(state.budget) score += 10;
      score = Math.min(score, 100);
      Progress.saveFinalScore(score);
      const label = score >= 85 ? "EXCELLENT" : score >= 65 ? "GOOD" : "NEEDS MORE PRACTICE";
      document.getElementById("finalResult").innerHTML = `
        <div class="card center">
          <h3>Your Score</h3>
          <div class="big" style="font-size:2.4rem;color:var(--gold-400);font-family:var(--font-display);font-weight:800;">${score} / 100</div>
          <p><strong>${label}</strong></p>
          <a href="#complete" class="btn btn-primary">View Completion Page 🎉</a>
        </div>`;
      showToast("🏆 Final Challenge scored!");
    }
  });
}

/* ---------- COMPLETION PAGE ---------- */
function renderCompletionPage(){
  const finalScore = Progress.getFinalScore();
  app.innerHTML = `
    <section class="section center">
      <span class="eyebrow">🎉 Congratulations!</span>
      <h1>YOU COMPLETED THE 10-DAY META ADS LEARNING PROGRAM</h1>
      <div class="grid grid-4 mt">
        <div class="card stat-card"><div class="big">${Progress.getCompletedDays().length}/10 ✅</div><div class="label">Days Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.getTasksDone().length}/10 ✅</div><div class="label">Tasks Completed</div></div>
        <div class="card stat-card"><div class="big">${Progress.quizAverage()}%</div><div class="label">Quiz Score</div></div>
        <div class="card stat-card"><div class="big">${finalScore !== null ? finalScore+'/100' : '—'}</div><div class="label">Final Challenge</div></div>
      </div>

      <div class="certificate mt">
        <img src="assets/logo.jpg" alt="Aura Institute & Technology logo">
        <p class="eyebrow">Certificate of Completion</p>
        <h2>10-Day Meta Ads Learning Program</h2>
        <p>This certifies that the learner has successfully completed the 10-Day Meta Ads Learning Program by Aura Institute &amp; Technology.</p>
        <p><strong>Aura Institute &amp; Technology</strong><br>Your Career, Our Mission<br>Anna Nagar West Extension, Chennai<br>7339044193</p>
        <p class="disclaimer">This is only a frontend completion certificate, not an externally verifiable certification.</p>
      </div>

      <div class="hero-actions mt">
        <a href="#progress" class="btn btn-outline">VIEW PROGRESS</a>
        <button class="btn btn-primary" id="restartCourseBtn">RESTART COURSE</button>
      </div>
    </section>`;
  document.getElementById("restartCourseBtn").addEventListener("click", ()=>{
    if(confirm("Are you sure you want to reset your complete learning progress?")){
      Progress.resetAll();
      location.hash = "#home";
      router();
      showToast("Course restarted. Good luck! 🚀");
    }
  });
}

/* ---------- CONTACT (footer covers most; simple page for #contact) ---------- */
function renderContact(){
  app.innerHTML = `
    <section class="section center">
      <span class="eyebrow">Contact</span>
      <h2>AURA INSTITUTE &amp; TECHNOLOGY</h2>
      <p>Your Career, Our Mission</p>
      <p>📍 Anna Nagar West Extension, Chennai</p>
      <p>📞 7339044193</p>
      <a class="btn btn-gold" href="tel:7339044193">Call Now</a>
    </section>`;
}

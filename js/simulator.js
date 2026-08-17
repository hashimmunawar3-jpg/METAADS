/* =========================================================
   simulator.js — Interactive Practice Lab tools
   Each render function takes a container element and builds
   a fully working vanilla-JS mini tool inside it.
========================================================= */

/* ---------- Objective Selector ---------- */
function renderObjectiveSelector(container, cases){
  const objectives = ["Awareness","Traffic","Engagement","Leads","App Promotion","Sales"];
  let i = 0, score = 0;
  function draw(){
    if(i >= cases.length){
      container.innerHTML = `<div class="card center"><h3>Result: ${score}/${cases.length}</h3>
        <button class="btn btn-outline mt" id="restartObj">Try Again</button></div>`;
      container.querySelector("#restartObj").addEventListener("click", ()=>{ i=0; score=0; draw(); });
      return;
    }
    const c = cases[i];
    container.innerHTML = `
      <div class="card">
        <p class="eyebrow">Scenario ${i+1} of ${cases.length}</p>
        <h3>"${c.text}"</h3>
        <div class="quiz-options" id="objOptions">
          ${objectives.map(o=>`<button class="quiz-option" data-o="${o}">${o}</button>`).join("")}
        </div>
        <div class="quiz-feedback" id="objFeedback"></div>
      </div>`;
    container.querySelectorAll("#objOptions button").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const chosen = btn.dataset.o;
        const correct = chosen === c.answer;
        if(correct) score++;
        const fb = container.querySelector("#objFeedback");
        fb.textContent = correct ? `✅ Correct — ${c.answer} is right!` : `❌ Not quite. Correct answer: ${c.answer}`;
        fb.className = "quiz-feedback " + (correct ? "ok" : "bad");
        container.querySelectorAll("#objOptions button").forEach(b=>b.disabled=true);
        const nextBtn = document.createElement("button");
        nextBtn.className = "btn btn-primary mt";
        nextBtn.textContent = i+1 < cases.length ? "Next Scenario" : "See Result";
        nextBtn.addEventListener("click", ()=>{ i++; draw(); });
        container.querySelector(".card").appendChild(nextBtn);
      });
    });
  }
  draw();
}

/* ---------- Audience Builder ---------- */
function renderAudienceBuilder(container){
  container.innerHTML = `
    <div class="card">
      <div class="grid grid-2">
        <div class="field"><label>Location</label><input id="ab_loc" placeholder="e.g. Chennai"></div>
        <div class="field"><label>Age Range</label>
          <select id="ab_age"><option>18-24</option><option>18-30</option><option>25-40</option><option>30-50</option><option>50+</option></select>
        </div>
        <div class="field"><label>Gender</label>
          <select id="ab_gender"><option>All</option><option>Male</option><option>Female</option></select>
        </div>
        <div class="field"><label>Interest</label><input id="ab_interest" placeholder="e.g. Digital Marketing"></div>
        <div class="field"><label>Occupation / Education</label><input id="ab_occ" placeholder="e.g. Students"></div>
        <div class="field"><label>Audience Type</label>
          <select id="ab_type"><option>Broad</option><option>Custom</option><option>Lookalike</option><option>Retargeting</option></select>
        </div>
      </div>
      <button class="btn btn-primary" id="ab_build">Build Audience</button>
      <div id="ab_result" class="mt"></div>
    </div>`;
  container.querySelector("#ab_build").addEventListener("click", ()=>{
    const loc = container.querySelector("#ab_loc").value || "Chennai";
    const age = container.querySelector("#ab_age").value;
    const gender = container.querySelector("#ab_gender").value;
    const interest = container.querySelector("#ab_interest").value || "Digital Marketing";
    const occ = container.querySelector("#ab_occ").value || "Students";
    const type = container.querySelector("#ab_type").value;
    container.querySelector("#ab_result").innerHTML = `
      <div class="example-box">
        <p class="eyebrow mb0">Your Audience</p>
        <strong>${loc} | ${age} | ${gender} | ${occ} | ${interest} Interest | ${type} Audience</strong>
      </div>`;
  });
}

/* ---------- Ad Copy Builder ---------- */
function renderAdCopyBuilder(container){
  container.innerHTML = `
    <div class="card grid grid-2" style="align-items:start;">
      <div>
        <div class="field"><label>Hook</label><input id="ac_hook" placeholder="Struggling to get students?"></div>
        <div class="field"><label>Problem</label><input id="ac_problem" placeholder="Low enquiries every month"></div>
        <div class="field"><label>Solution</label><input id="ac_solution" placeholder="Learn Meta Ads in 10 days"></div>
        <div class="field"><label>Offer</label><input id="ac_offer" placeholder="Free demo class this week"></div>
        <div class="field"><label>CTA</label><input id="ac_cta" placeholder="Book Your Seat"></div>
      </div>
      <div>
        <p class="eyebrow">Live Ad Preview</p>
        <div class="example-box" id="ac_preview">Fill the fields to see your ad preview…</div>
      </div>
    </div>`;
  const ids = ["ac_hook","ac_problem","ac_solution","ac_offer","ac_cta"];
  function update(){
    const [hook,problem,solution,offer,cta] = ids.map(id=>container.querySelector("#"+id).value);
    container.querySelector("#ac_preview").innerHTML = `
      <p><strong>${hook || "Your hook here…"}</strong></p>
      <p>${problem ? "😖 "+problem : ""}</p>
      <p>${solution ? "✅ "+solution : ""}</p>
      <p>${offer ? "🎁 "+offer : ""}</p>
      <p style="margin-top:10px;"><span class="badge">${cta || "CTA"}</span></p>`;
  }
  ids.forEach(id=> container.querySelector("#"+id).addEventListener("input", update));
}

/* ---------- Lead Form Simulator ---------- */
function renderLeadFormSimulator(container){
  container.innerHTML = `
    <div class="card grid grid-2" style="align-items:start;">
      <div>
        <div class="field"><label>Business Name</label><input id="lf_biz" placeholder="Aura Institute & Technology"></div>
        <div class="field"><label>Course / Product</label><input id="lf_course" placeholder="Meta Ads 10-Day Program"></div>
        <button class="btn btn-primary" id="lf_build">Generate Form Preview</button>
      </div>
      <div id="lf_preview"></div>
    </div>`;
  container.querySelector("#lf_build").addEventListener("click", ()=>{
    const biz = container.querySelector("#lf_biz").value || "Your Business";
    const course = container.querySelector("#lf_course").value || "Your Course";
    container.querySelector("#lf_preview").innerHTML = `
      <div class="example-box">
        <p class="eyebrow mb0">${biz} — Instant Form</p>
        <p><strong>Interested in ${course}?</strong></p>
        <div class="field"><label>Name</label><input disabled placeholder="Full name"></div>
        <div class="field"><label>Phone</label><input disabled placeholder="10-digit number"></div>
        <div class="field"><label>Email</label><input disabled placeholder="you@email.com"></div>
        <div class="field"><label>Course / Product</label><input disabled value="${course}"></div>
        <div class="field"><label>Location</label><input disabled placeholder="City"></div>
        <button class="btn btn-gold btn-block" disabled>Submit</button>
        <p style="font-size:.78rem;color:var(--grey-500);margin-top:10px;">Thank You Screen: "Thanks! Our team will contact you within 24 hours."</p>
      </div>`;
  });
}

/* ---------- Budget Calculator ---------- */
function renderBudgetCalculator(container){
  container.innerHTML = `
    <div class="card">
      <div class="grid grid-3">
        <div class="field"><label>Daily Budget (₹)</label><input type="number" id="bc_budget" placeholder="200"></div>
        <div class="field"><label>Spend (₹)</label><input type="number" id="bc_spend" placeholder="200"></div>
        <div class="field"><label>Impressions</label><input type="number" id="bc_impr" placeholder="5000"></div>
        <div class="field"><label>Clicks</label><input type="number" id="bc_clicks" placeholder="150"></div>
        <div class="field"><label>Leads</label><input type="number" id="bc_leads" placeholder="5"></div>
      </div>
      <button class="btn btn-primary" id="bc_calc">Calculate</button>
      <div class="grid grid-4 mt" id="bc_result"></div>
    </div>`;
  container.querySelector("#bc_calc").addEventListener("click", ()=>{
    const spend = parseFloat(container.querySelector("#bc_spend").value) || 0;
    const impr = parseFloat(container.querySelector("#bc_impr").value) || 0;
    const clicks = parseFloat(container.querySelector("#bc_clicks").value) || 0;
    const leads = parseFloat(container.querySelector("#bc_leads").value) || 0;
    const cpl = leads ? (spend/leads).toFixed(2) : "—";
    const cpc = clicks ? (spend/clicks).toFixed(2) : "—";
    const ctr = impr ? ((clicks/impr)*100).toFixed(2)+"%" : "—";
    const cpm = impr ? ((spend/impr)*1000).toFixed(2) : "—";
    container.querySelector("#bc_result").innerHTML = `
      <div class="card metric-card"><div class="val">₹${cpl}</div><div class="lbl">CPL</div></div>
      <div class="card metric-card"><div class="val">₹${cpc}</div><div class="lbl">CPC</div></div>
      <div class="card metric-card"><div class="val">${ctr}</div><div class="lbl">CTR</div></div>
      <div class="card metric-card"><div class="val">₹${cpm}</div><div class="lbl">CPM</div></div>`;
  });
}

/* ---------- Analytics Report ---------- */
function renderAnalyticsReport(container, data){
  const frequency = (data.impressions/data.reach).toFixed(2);
  const ctr = ((data.clicks/data.impressions)*100).toFixed(2);
  const cpl = (data.spend/data.leads).toFixed(2);
  container.innerHTML = `
    <p class="disclaimer">SAMPLE CAMPAIGN DATA</p>
    <div class="grid grid-4">
      <div class="card metric-card"><div class="val">₹${data.spend}</div><div class="lbl">Spend</div></div>
      <div class="card metric-card"><div class="val">${data.impressions.toLocaleString()}</div><div class="lbl">Impressions</div></div>
      <div class="card metric-card"><div class="val">${data.reach.toLocaleString()}</div><div class="lbl">Reach</div></div>
      <div class="card metric-card"><div class="val">${data.clicks}</div><div class="lbl">Clicks</div></div>
      <div class="card metric-card"><div class="val">${data.leads}</div><div class="lbl">Leads</div></div>
      <div class="card metric-card"><div class="val">${frequency}</div><div class="lbl">Frequency</div></div>
      <div class="card metric-card"><div class="val">${ctr}%</div><div class="lbl">CTR</div></div>
      <div class="card metric-card"><div class="val">₹${cpl}</div><div class="lbl">CPL</div></div>
    </div>`;
}

/* ---------- Campaign Diagnosis Tool ---------- */
function renderDiagnosisTool(container, scenarios){
  container.innerHTML = scenarios.map((s,idx)=>`
    <div class="card mt">
      <p class="eyebrow mb0">PROBLEM</p>
      <h3>${s.problem}</h3>
      <p><strong>Possible Causes:</strong></p>
      <ul class="clean">${s.causes.map(c=>`<li>${c}</li>`).join("")}</ul>
      <button class="btn btn-outline btn-sm" id="dx_show_${idx}">Show Solutions</button>
      <div class="hidden mt" id="dx_sol_${idx}">
        <p><strong>Possible Solutions:</strong></p>
        <ul class="clean">${s.fixes.map(f=>`<li>${f}</li>`).join("")}</ul>
      </div>
    </div>`).join("");
  scenarios.forEach((s,idx)=>{
    container.querySelector(`#dx_show_${idx}`).addEventListener("click", ()=>{
      container.querySelector(`#dx_sol_${idx}`).classList.toggle("hidden");
    });
  });
}

/* ---------- Campaign Builder Simulator (also used for Final Challenge) ---------- */
function renderCampaignBuilder(container, opts){
  opts = opts || {};
  const isFinal = !!opts.isFinal;
  const steps = ["Goal","Objective","Audience","Budget","Creative","Ad Copy","CTA","Lead Form","Review"];
  const state = {};
  let step = 0;

  function tabsHTML(){
    return `<div class="step-tabs">${steps.map((s,i)=>`<span class="step-tab ${i===step?'active':''} ${state[s]?'complete':''}">${i+1}. ${s}</span>`).join("")}</div>`;
  }

  function draw(){
    const s = steps[step];
    let body = "";
    if(s === "Goal"){
      body = `<div class="field"><label>Business Goal</label><textarea id="f_goal" placeholder="Generate student enquiries for the Meta Ads course">${state.Goal||""}</textarea></div>`;
    } else if(s === "Objective"){
      const opts_ = ["Awareness","Traffic","Engagement","Leads","App Promotion","Sales"];
      body = `<div class="quiz-options">${opts_.map(o=>`<button class="quiz-option ${state.Objective===o?'correct':''}" data-o="${o}">${o}</button>`).join("")}</div>`;
    } else if(s === "Audience"){
      body = `<div class="grid grid-2">
        <div class="field"><label>Location</label><input id="f_loc" value="${state.loc||'Anna Nagar West Extension, Chennai'}"></div>
        <div class="field"><label>Age Range</label><input id="f_age" value="${state.age||'18-30'}"></div>
      </div>`;
    } else if(s === "Budget"){
      body = `<div class="field"><label>Daily Budget (₹)</label><input type="number" id="f_budget" value="${state.budget||'500'}"></div>`;
    } else if(s === "Creative"){
      body = `<div class="field"><label>Describe your ad image/video</label><textarea id="f_creative" placeholder="Photo of students learning + course branding">${state.Creative||""}</textarea></div>`;
    } else if(s === "Ad Copy"){
      body = `<div class="field"><label>Hook + Offer</label><textarea id="f_copy" placeholder="Learn Meta Ads in 10 Days — Free Demo Class This Week!">${state.AdCopy||""}</textarea></div>`;
    } else if(s === "CTA"){
      const ctas = ["Learn More","Sign Up","Enquire Now","Book Now","Contact Us"];
      body = `<div class="quiz-options">${ctas.map(c=>`<button class="quiz-option ${state.CTA===c?'correct':''}" data-cta="${c}">${c}</button>`).join("")}</div>`;
    } else if(s === "Lead Form"){
      body = `<div class="field"><label>Lead Form Fields</label><input id="f_leadform" value="${state.LeadForm||'Name, Phone, Email, Course Interest'}"></div>`;
    } else if(s === "Review"){
      body = `<div class="example-box">
        <p><strong>Goal:</strong> ${state.Goal||"—"}</p>
        <p><strong>Objective:</strong> ${state.Objective||"—"}</p>
        <p><strong>Audience:</strong> ${state.loc||"—"} | ${state.age||"—"}</p>
        <p><strong>Budget:</strong> ₹${state.budget||"—"}/day</p>
        <p><strong>Creative:</strong> ${state.Creative||"—"}</p>
        <p><strong>Ad Copy:</strong> ${state.AdCopy||"—"}</p>
        <p><strong>CTA:</strong> ${state.CTA||"—"}</p>
        <p><strong>Lead Form:</strong> ${state.LeadForm||"—"}</p>
      </div>
      <p class="disclaimer">This is only a learning simulation and is not connected to Meta Ads Manager.</p>`;
    }

    container.innerHTML = `
      ${tabsHTML()}
      <div class="card">${body}</div>
      <div class="hero-actions mt">
        ${step>0 ? '<button class="btn btn-outline" id="cb_back">Back</button>' : ""}
        <button class="btn btn-primary" id="cb_next">${step === steps.length-1 ? (isFinal ? "Calculate Score" : "Finish Campaign 🚀") : "Next"}</button>
      </div>
    `;

    if(s === "Objective"){
      container.querySelectorAll("[data-o]").forEach(b=>b.addEventListener("click", ()=>{ state.Objective=b.dataset.o; draw(); }));
    }
    if(s === "CTA"){
      container.querySelectorAll("[data-cta]").forEach(b=>b.addEventListener("click", ()=>{ state.CTA=b.dataset.cta; draw(); }));
    }
    const backBtn = container.querySelector("#cb_back");
    if(backBtn) backBtn.addEventListener("click", ()=>{ collect(); step--; draw(); });
    container.querySelector("#cb_next").addEventListener("click", ()=>{
      collect();
      if(step === steps.length-1){
        if(isFinal && opts.onComplete) opts.onComplete(state);
        else if(opts.onComplete) opts.onComplete(state);
        return;
      }
      step++;
      draw();
    });
  }

  function collect(){
    const s = steps[step];
    if(s==="Goal") state.Goal = container.querySelector("#f_goal")?.value || state.Goal;
    if(s==="Audience"){ state.loc = container.querySelector("#f_loc")?.value; state.age = container.querySelector("#f_age")?.value; }
    if(s==="Budget") state.budget = container.querySelector("#f_budget")?.value;
    if(s==="Creative") state.Creative = container.querySelector("#f_creative")?.value;
    if(s==="Ad Copy") state.AdCopy = container.querySelector("#f_copy")?.value;
    if(s==="Lead Form") state.LeadForm = container.querySelector("#f_leadform")?.value;
  }

  draw();
}

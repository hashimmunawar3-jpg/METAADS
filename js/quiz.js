/* =========================================================
   quiz.js — Reusable 5-question quiz engine
========================================================= */

function renderQuiz(container, questions, onFinish){
  let idx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion(){
    answered = false;
    const q = questions[idx];
    container.innerHTML = `
      <div class="quiz-progress">
        <span>Question ${idx+1} of ${questions.length}</span>
        <span>Score: ${score}</span>
      </div>
      <div class="card">
        <h3>${q.q}</h3>
        <div class="quiz-options">
          ${q.options.map((opt,i)=>`<button class="quiz-option" data-i="${i}">${opt}</button>`).join("")}
        </div>
        <div class="quiz-feedback" id="quizFeedback"></div>
        <button class="btn btn-primary mt hidden" id="quizNextBtn">Next</button>
      </div>
    `;
    container.querySelectorAll(".quiz-option").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(answered) return;
        answered = true;
        const chosen = parseInt(btn.dataset.i,10);
        const correct = q.a;
        container.querySelectorAll(".quiz-option").forEach(b=>{
          const bi = parseInt(b.dataset.i,10);
          if(bi === correct) b.classList.add("correct");
          else if(bi === chosen) b.classList.add("incorrect");
          b.disabled = true;
        });
        const fb = container.querySelector("#quizFeedback");
        if(chosen === correct){
          score++;
          fb.textContent = "✅ Correct!";
          fb.className = "quiz-feedback ok";
        } else {
          fb.textContent = "❌ Incorrect. The correct answer is highlighted.";
          fb.className = "quiz-feedback bad";
        }
        container.querySelector("#quizNextBtn").classList.remove("hidden");
      });
    });
    container.querySelector("#quizNextBtn").addEventListener("click", ()=>{
      idx++;
      if(idx < questions.length){
        renderQuestion();
      } else {
        renderResult();
      }
    });
  }

  function renderResult(){
    const pct = Math.round((score/questions.length)*100);
    container.innerHTML = `
      <div class="card center">
        <h3>Quiz Complete</h3>
        <p style="font-size:1.6rem;font-weight:800;color:var(--gold-400);margin:6px 0;">Your Score: ${score} / ${questions.length}</p>
        <p>${pct}%</p>
        <div class="hero-actions">
          <button class="btn btn-outline" id="retakeBtn">Retake Quiz</button>
          <button class="btn btn-primary" id="continueBtn">Continue</button>
        </div>
      </div>
    `;
    container.querySelector("#retakeBtn").addEventListener("click", ()=>{
      idx = 0; score = 0; renderQuestion();
    });
    container.querySelector("#continueBtn").addEventListener("click", ()=>{
      onFinish(score, questions.length);
    });
  }

  renderQuestion();
}

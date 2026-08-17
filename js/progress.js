/* =========================================================
   progress.js — localStorage-backed progress tracking
========================================================= */

const STORAGE_KEYS = {
  completedDays: "metaAdsCompletedDays",
  quizScores: "metaAdsQuizScores",
  tasksDone: "metaAdsTasks",
  finalScore: "metaAdsFinalScore",
  currentDay: "metaAdsCurrentDay"
};

const Progress = {
  getCompletedDays(){
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.completedDays) || "[]");
  },
  isDayComplete(day){
    return this.getCompletedDays().includes(day);
  },
  markDayComplete(day){
    const days = this.getCompletedDays();
    if(!days.includes(day)){
      days.push(day);
      localStorage.setItem(STORAGE_KEYS.completedDays, JSON.stringify(days));
    }
    const cur = this.getCurrentDay();
    if(day >= cur && day < 10) localStorage.setItem(STORAGE_KEYS.currentDay, String(day+1));
  },
  isDayUnlocked(day){
    if(day === 1) return true;
    return this.isDayComplete(day - 1);
  },
  getCurrentDay(){
    return parseInt(localStorage.getItem(STORAGE_KEYS.currentDay) || "1", 10);
  },
  getQuizScores(){
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.quizScores) || "{}");
  },
  saveQuizScore(day, score, total){
    const scores = this.getQuizScores();
    scores[day] = {score, total};
    localStorage.setItem(STORAGE_KEYS.quizScores, JSON.stringify(scores));
  },
  getTasksDone(){
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.tasksDone) || "[]");
  },
  markTaskDone(day){
    const tasks = this.getTasksDone();
    if(!tasks.includes(day)){
      tasks.push(day);
      localStorage.setItem(STORAGE_KEYS.tasksDone, JSON.stringify(tasks));
    }
  },
  isTaskDone(day){
    return this.getTasksDone().includes(day);
  },
  getFinalScore(){
    const raw = localStorage.getItem(STORAGE_KEYS.finalScore);
    return raw ? JSON.parse(raw) : null;
  },
  saveFinalScore(score){
    localStorage.setItem(STORAGE_KEYS.finalScore, JSON.stringify(score));
  },
  quizAverage(){
    const scores = this.getQuizScores();
    const vals = Object.values(scores);
    if(vals.length === 0) return 0;
    const pct = vals.reduce((sum,s)=> sum + (s.score/s.total)*100, 0) / vals.length;
    return Math.round(pct);
  },
  percentComplete(){
    return Math.round((this.getCompletedDays().length / 10) * 100);
  },
  allDaysComplete(){
    return this.getCompletedDays().length >= 10;
  },
  resetAll(){
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  }
};

function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=> toast.classList.remove("show"), 2600);
}

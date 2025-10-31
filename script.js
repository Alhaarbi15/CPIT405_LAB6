function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days*24*60*60*1000);
  document.cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value) +
                    ";expires=" + d.toUTCString() + ";path=/";
}
function getCookie(name) {
  const key = encodeURIComponent(name) + "=";
  const parts = document.cookie.split(";").map(c => c.trim());
  for (const c of parts) if (c.indexOf(key) === 0) return decodeURIComponent(c.substring(key.length));
  return "";
}
function delCookie(name){ document.cookie = encodeURIComponent(name)+"=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/"; }

const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCountEl = document.getElementById("likeCount");
const dislikeCountEl = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitCommentBtn = document.getElementById("submitComment");
const resetBtn = document.getElementById("resetAll");
const commentsList = document.getElementById("commentsList");
const statusMsg = document.getElementById("statusMsg");


let likeCount = 0;
let dislikeCount = 0;
let comments = [];          
let userVoted = "";         
let commentSubmitted = "";  


function loadFromCookies(){
  likeCount = parseInt(getCookie("likeCount") || "0", 10);
  dislikeCount = parseInt(getCookie("dislikeCount") || "0", 10);
  userVoted = getCookie("userVoted") || "";
  commentSubmitted = getCookie("commentSubmitted") || "";
  try { comments = JSON.parse(getCookie("comments") || "[]"); } catch { comments = []; }
  updateUI();
}

function saveCounts(){
  setCookie("likeCount", String(likeCount), 30);
  setCookie("dislikeCount", String(dislikeCount), 30);
}
function saveVote(v){
  userVoted = v;
  setCookie("userVoted", v, 30);
}
function saveComments(){
  setCookie("comments", JSON.stringify(comments), 30);
}
function markCommentSubmitted(){
  commentSubmitted = "yes";
  setCookie("commentSubmitted", "yes", 30);
}

function renderComments(){
  commentsList.textContent = "";
  comments.forEach(txt => {
    const li = document.createElement("li");
    li.textContent = txt;
    commentsList.appendChild(li);
  });
}
function updateUI(){
  likeCountEl.textContent = likeCount;
  dislikeCountEl.textContent = dislikeCount;
  likeBtn.disabled = userVoted !== "";
  dislikeBtn.disabled = userVoted !== "";
  submitCommentBtn.disabled = (commentSubmitted === "yes");
  statusMsg.textContent = (commentSubmitted === "yes") ? "You already submitted a comment." : "";
  renderComments();
}

likeBtn.addEventListener("click", () => {
  if (userVoted) return;              
  likeCount += 1;
  saveCounts();
  saveVote("like");
  updateUI();
});

dislikeBtn.addEventListener("click", () => {
  if (userVoted) return;
  dislikeCount += 1;
  saveCounts();
  saveVote("dislike");
  updateUI();
});

submitCommentBtn.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text || commentSubmitted === "yes") return;   
  comments.push(text);
  saveComments();
  markCommentSubmitted();
  commentInput.value = "";
  updateUI();
});

resetBtn.addEventListener("click", () => {
  ["likeCount","dislikeCount","userVoted","comments","commentSubmitted"].forEach(delCookie);
  likeCount = 0; dislikeCount = 0; comments = []; userVoted = ""; commentSubmitted = "";
  updateUI();
  statusMsg.textContent = "State reset. You can vote and comment again.";
});


loadFromCookies();

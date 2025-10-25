/* ================== Demo Tracks (royalty-free sample URLs) ================== */
const tracks = [
  { id: 1, title: "Midnight Skyline", artist: "Luna Waves", cover: "https://picsum.photos/seed/skyline/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", tag: "Synthwave" },
  { id: 2, title: "Aurora Bloom", artist: "Neon Garden", cover: "https://picsum.photos/seed/aurora/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", tag: "Chillhop" },
  { id: 3, title: "City Lights", artist: "Waveform", cover: "https://picsum.photos/seed/city/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", tag: "Electronica" },
  { id: 4, title: "Dream Sequence", artist: "Soft Static", cover: "https://picsum.photos/seed/dream/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", tag: "Ambient" },
  { id: 5, title: "Hyperdrive", artist: "Kinetic", cover: "https://picsum.photos/seed/hyper/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", tag: "EDM" },
  { id: 6, title: "Pixel Heart", artist: "8Bit Love", cover: "https://picsum.photos/seed/pixel/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", tag: "Indie" },
  { id: 7, title: "Velvet Dawn", artist: "Calypso", cover: "https://picsum.photos/seed/velvet/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", tag: "Lofi" },
  { id: 8, title: "Chromatic Rush", artist: "Prismatics", cover: "https://picsum.photos/seed/chroma/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", tag: "Future Bass" },
  { id: 9, title: "Amber Sun", artist: "Dayglow", cover: "https://picsum.photos/seed/amber/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", tag: "Indie Pop" },
  { id: 10, title: "Cinnamon Wind", artist: "Masala Beats", cover: "https://picsum.photos/seed/cinna/300/300", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", tag: "Chill" },
];

/* ================== Elements ================== */
// Player
const audio = document.getElementById("audio");
const nowArt = document.getElementById("nowArt");
const nowTitle = document.getElementById("nowTitle");
const nowArtist = document.getElementById("nowArtist");
const likeNow = document.getElementById("likeNow");
const btnPlay = document.getElementById("btnPlay");
const btnNext = document.getElementById("btnNext");
const btnPrev = document.getElementById("btnPrev");
const btnShuffle = document.getElementById("btnShuffle");
const btnRepeat = document.getElementById("btnRepeat");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const curTime = document.getElementById("curTime");
const durTime = document.getElementById("durTime");
const volume = document.getElementById("volume");

// Topbar
const searchInput = document.getElementById("search");
const shuffleAllBtn = document.getElementById("shuffleAll");
const userToggle = document.getElementById("userToggle");
const userDropdown = document.getElementById("userDropdown");
const userNameEl = document.getElementById("userName");
const userAvatar = document.getElementById("userAvatar");
const btnLogout = document.getElementById("btnLogout");

// Pages
const pages = {
  home: document.getElementById("page-home"),
  browse: document.getElementById("page-browse"),
  library: document.getElementById("page-library"),
  liked: document.getElementById("page-liked"),
  playlist: document.getElementById("page-playlist"),
};
const trackListEl = document.getElementById("trackList");
const likedListEl = document.getElementById("likedList");
const playlistGridEl = document.getElementById("playlistGrid");
const playlistTracksEl = document.getElementById("playlistTracks");
const plTitleEl = document.getElementById("plTitle");
const plEmptyEl = document.getElementById("plEmpty");

// Library/playlist buttons
const btnCreatePlaylist = document.getElementById("btnCreatePlaylist");
const btnRenamePl = document.getElementById("btnRenamePl");
const btnDeletePl = document.getElementById("btnDeletePl");

// Theme modal
const themeToggle = document.getElementById("themeToggle");
const openThemeFromPlayer = document.getElementById("openThemeFromPlayer");
const openThemeFromGate = document.getElementById("openThemeFromGate");
const modalTheme = document.getElementById("modalTheme");
const closeTheme = document.getElementById("closeTheme");

// Playlist modals
const modalPlaylist = document.getElementById("modalPlaylist");
const plModalTitle = document.getElementById("plModalTitle");
const closePl = document.getElementById("closePl");
const playlistNameInput = document.getElementById("playlistName");
const savePlaylistBtn = document.getElementById("savePlaylist");
const plMsg = document.getElementById("plMsg");

const modalAddTo = document.getElementById("modalAddTo");
const closeAddTo = document.getElementById("closeAddTo");
const addToList = document.getElementById("addToList");
const quickPlName = document.getElementById("quickPlName");
const quickPlCreate = document.getElementById("quickPlCreate");
const addToMsg = document.getElementById("addToMsg");

// Gate elements
const gate = document.getElementById("gate");
const gateMsg = document.getElementById("gateMsg");
const authTabs = document.querySelectorAll(".auth-tab");
const formSignIn = document.getElementById("formSignIn");
const formSignUp = document.getElementById("formSignUp");
const loginId = document.getElementById("loginId");
const loginPassword = document.getElementById("loginPassword");
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPhone = document.getElementById("signupPhone");
const signupPassword = document.getElementById("signupPassword");
const signupConfirm = document.getElementById("signupConfirm");

// Misc
const playFeaturedBtn = document.getElementById("playFeatured");

/* ================== State & Storage ================== */
let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = "off"; // off | one
let filteredTracks = [...tracks];
let currentPlaylistId = null;
let addToTrackId = null;

const THEMES = ["theme-saffron","theme-gulmohar","theme-peach"];

const USERS_KEY = "sg_users";
const SESSION_KEY = "sg_session";
const THEME_KEY = "sg_theme";

let liked = new Set();

function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
function setUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function getSession(){ return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
function setSession(obj){ obj ? localStorage.setItem(SESSION_KEY, JSON.stringify(obj)) : localStorage.removeItem(SESSION_KEY); }

function userKey(){
  const u = getSession();
  return u?.email || u?.phone || "guest";
}
function likesKey(){ return `sg_liked_${userKey()}`; }
function playlistsKey(){ return `sg_playlists_${userKey()}`; }

function loadLikes(){ liked = new Set(JSON.parse(localStorage.getItem(likesKey()) || "[]")); }
function saveLikes(){ localStorage.setItem(likesKey(), JSON.stringify([...liked])); }

function loadPlaylists(){ return JSON.parse(localStorage.getItem(playlistsKey()) || "[]"); }
function savePlaylists(list){ localStorage.setItem(playlistsKey(), JSON.stringify(list)); }

function hash(str=""){ let h=0; for(let i=0;i<str.length;i++){h=(h<<5)-h+str.charCodeAt(i); h|=0;} return "h"+Math.abs(h).toString(16); }
function normalizePhone(s=""){ return s.replace(/[^0-9]/g,""); }
function validEmail(s){ return /\S+@\S+\.\S+/.test(s); }
function validPhoneDigits(d){ return d.length>=10 && d.length<=14; }
function showMsg(el,msg,isErr=false){ if(!el)return; el.textContent=msg; el.style.color=isErr?"#ff6b6b":"#7CFFCB"; }
const fmt = s => { if (isNaN(s)) return "0:00"; const m=Math.floor(s/60), sec=Math.floor(s%60).toString().padStart(2,"0"); return `${m}:${sec}`; };

/* ================== Theme ================== */
function applyTheme(theme){
  document.body.classList.remove(...THEMES);
  document.body.classList.add(theme);
  localStorage.setItem(THEME_KEY, theme);
}
function restoreTheme(){
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(THEMES.includes(saved) ? saved : "theme-saffron");
}
function openThemeModal(){ modalTheme.classList.remove("hidden"); }
function closeThemeModal(){ modalTheme.classList.add("hidden"); }

/* ================== Router ================== */
function setActiveNav(route){
  document.querySelectorAll(".nav-item").forEach(a=>{
    a.classList.toggle("active", a.getAttribute("href")===route);
  });
}
function showPage(name){
  Object.values(pages).forEach(p=>p.classList.add("hidden"));
  if(pages[name]) pages[name].classList.remove("hidden");
}
function navigate(){
  const hash = location.hash || "#/home";
  const [_, route, id] = hash.split("/");
  setActiveNav(`#/`+route);

  switch(route){
    case "home": showPage("home"); break;
    case "browse": showPage("browse"); break;
    case "library": renderLibrary(); showPage("library"); break;
    case "liked": renderLiked(); showPage("liked"); break;
    case "playlist":
      if(id){ openPlaylistView(id); showPage("playlist"); }
      else { location.hash="#/library"; }
      break;
    default: location.hash = "#/home";
  }
}

/* ================== Auth Gate ================== */
authTabs.forEach(tab=>{
  tab.addEventListener("click", ()=>{
    authTabs.forEach(t=>t.classList.remove("active"));
    tab.classList.add("active");
    const which = tab.dataset.tab;
    document.querySelectorAll(".auth-form").forEach(f=>f.classList.remove("active"));
    document.getElementById(which==="signin"?"formSignIn":"formSignUp").classList.add("active");
    showMsg(gateMsg,"");
  });
});

formSignUp.addEventListener("submit", e=>{
  e.preventDefault();
  const name = signupName.value.trim();
  const email = signupEmail.value.trim().toLowerCase();
  const phone = normalizePhone(signupPhone.value.trim());
  const pass = signupPassword.value;
  const confirm = signupConfirm.value;

  if(!email && !phone) return showMsg(gateMsg,"Provide at least Email or Phone.", true);
  if(email && !validEmail(email)) return showMsg(gateMsg,"Invalid email format.", true);
  if(phone && !validPhoneDigits(phone)) return showMsg(gateMsg,"Invalid phone number.", true);
  if(pass.length<6) return showMsg(gateMsg,"Password must be at least 6 characters.", true);
  if(pass!==confirm) return showMsg(gateMsg,"Passwords do not match.", true);

  const users = getUsers();
  if(email && users.some(u=>u.email===email)) return showMsg(gateMsg,"Email already registered.", true);
  if(phone && users.some(u=>u.phone===phone)) return showMsg(gateMsg,"Phone already registered.", true);

  const user = { id: Date.now(), name, email: email||"", phone: phone||"", pass: hash(pass) };
  users.push(user); setUsers(users);
  setSession({ name: user.name, email: user.email, phone: user.phone });
  showMsg(gateMsg,"Account created! Signing you in...");
  updateAuthUI();
});

formSignIn.addEventListener("submit", e=>{
  e.preventDefault();
  const id = loginId.value.trim();
  const pass = loginPassword.value;
  if(!id) return showMsg(gateMsg,"Enter email or phone.", true);

  const users = getUsers();
  let found=null;
  if(id.includes("@")){
    const email = id.toLowerCase();
    if(!validEmail(email)) return showMsg(gateMsg,"Invalid email format.", true);
    found = users.find(u=>u.email===email && u.pass===hash(pass));
  } else {
    const phone = normalizePhone(id);
    if(!validPhoneDigits(phone)) return showMsg(gateMsg,"Invalid phone number.", true);
    found = users.find(u=>u.phone===phone && u.pass===hash(pass));
  }
  if(!found) return showMsg(gateMsg,"Invalid credentials.", true);

  setSession({ name: found.name, email: found.email, phone: found.phone });
  showMsg(gateMsg,"Welcome back!");
  updateAuthUI();
});

btnLogout.addEventListener("click", ()=>{ setSession(null); showGate(); });

function showApp(){
  document.querySelector(".app").classList.remove("hidden");
  document.querySelector(".player").classList.remove("hidden");
  gate.classList.add("hidden");
}
function showGate(){
  document.querySelector(".app").classList.add("hidden");
  document.querySelector(".player").classList.add("hidden");
  gate.classList.remove("hidden");
  pause();
}
function updateAuthUI(){
  const session = getSession();
  if(session){
    userNameEl.textContent = session.name || "User";
    const seedSource = session.email || session.phone || "sg";
    const seed = parseInt(hash(seedSource).replace(/[^\d]/g,"").slice(-2) || "7", 10);
    userAvatar.src = `https://i.pravatar.cc/100?img=${(seed % 70) + 1}`;

    loadLikes();
    renderTracks(filteredTracks);
    navigate();
    showApp();
  } else {
    loadLikes();
    renderTracks(filteredTracks);
    showGate();
  }
}

/* ================== Tracks Rendering ================== */
function trackRowHTML(t, options={}){
  const likeIcon = liked.has(t.id) ? 'ri-heart-3-fill' : 'ri-heart-3-line';
  const addBtn = `<button class="icon-btn t-add small" title="Add to playlist"><i class="ri-play-list-add-line"></i></button>`;
  const likeBtn = `<button class="icon-btn t-like small" title="Like"><i class="${likeIcon}"></i></button>`;
  const playBtn = `<button class="t-play" title="Play" aria-label="Play ${t.title}"><i class="ri-play-fill"></i></button>`;
  const removeBtn = options.showRemove ? `<button class="icon-btn t-remove small" title="Remove"><i class="ri-close-line"></i></button>` : "";
  return `
    <li class="track" data-id="${t.id}">
      <div class="t-art"><img src="${t.cover}" alt="${t.title} cover"></div>
      <div class="t-title">${t.title}</div>
      <div class="t-artist">${t.artist}</div>
      <div><span class="badge">${t.tag}</span></div>
      <div class="t-actions">
        ${playBtn}
        ${addBtn}
        ${likeBtn}
      </div>
      ${removeBtn || '<button class="icon-btn t-more small" title="More"><i class="ri-more-2-fill"></i></button>'}
    </li>
  `;
}

function renderTracks(list = filteredTracks){
  trackListEl.innerHTML = list.map(t => trackRowHTML(t)).join("");
}

function renderLiked(){
  const likedList = tracks.filter(t => liked.has(t.id));
  likedListEl.innerHTML = likedList.length ? likedList.map(t => trackRowHTML(t)).join("") : `<p class="muted">No liked songs yet.</p>`;
}

function renderLibrary(){
  const pls = loadPlaylists();
  if(!pls.length){
    playlistGridEl.innerHTML = `
      <div class="card pl-card">
        <div class="cover neon-border"><img src="https://picsum.photos/seed/create/400/400" alt=""></div>
        <h3>Create your first playlist</h3>
        <p class="muted small">Add songs you love. Click “Create Playlist”.</p>
      </div>
    `;
    return;
  }
  playlistGridEl.innerHTML = pls.map(pl => `
    <div class="card pl-card" data-pl="${pl.id}">
      <div class="cover neon-border"><img src="https://picsum.photos/seed/pl${pl.id}/400/400" alt=""></div>
      <div class="meta">
        <div>
          <h3>${pl.name}</h3>
          <p class="muted small">${pl.tracks.length} tracks</p>
        </div>
        <button class="icon-btn pl-open" title="Open"><i class="ri-arrow-right-up-line"></i></button>
      </div>
    </div>
  `).join("");
}

function openPlaylistView(id){
  const pls = loadPlaylists();
  const pl = pls.find(p => String(p.id) === String(id));
  currentPlaylistId = pl?.id || null;
  if(!pl){ location.hash="#/library"; return; }
  plTitleEl.textContent = pl.name;
  const list = pl.tracks.map(tid => tracks.find(t=>t.id===tid)).filter(Boolean);
  playlistTracksEl.innerHTML = list.length ? list.map(t => trackRowHTML(t, {showRemove:true})).join("") : "";
  plEmptyEl.style.display = list.length ? "none" : "block";
}

/* ================== Playlists Ops ================== */
let playlistModalMode = "create"; // or "rename"

btnCreatePlaylist.addEventListener("click", ()=>{
  playlistModalMode = "create";
  plModalTitle.textContent = "Create Playlist";
  playlistNameInput.value = "";
  plMsg.textContent = "";
  modalPlaylist.classList.remove("hidden");
});
btnRenamePl.addEventListener("click", ()=>{
  if(!currentPlaylistId) return;
  playlistModalMode = "rename";
  const pls = loadPlaylists();
  const pl = pls.find(p=>p.id===currentPlaylistId);
  plModalTitle.textContent = "Rename Playlist";
  playlistNameInput.value = pl?.name || "";
  plMsg.textContent = "";
  modalPlaylist.classList.remove("hidden");
});
btnDeletePl.addEventListener("click", ()=>{
  if(!currentPlaylistId) return;
  const pls = loadPlaylists().filter(p=>p.id!==currentPlaylistId);
  savePlaylists(pls);
  currentPlaylistId = null;
  renderLibrary();
  location.hash="#/library";
});

closePl.addEventListener("click", ()=> modalPlaylist.classList.add("hidden"));
modalPlaylist.addEventListener("click", e=>{ if(e.target===modalPlaylist) modalPlaylist.classList.add("hidden"); });

savePlaylistBtn.addEventListener("click", ()=>{
  const name = playlistNameInput.value.trim();
  if(name.length<2) return showMsg(plMsg,"Enter at least 2 characters.", true);
  if(playlistModalMode==="create"){
    const pls = loadPlaylists();
    const id = Date.now();
    pls.push({ id, name, tracks: [] });
    savePlaylists(pls);
    modalPlaylist.classList.add("hidden");
    renderLibrary();
  } else {
    const pls = loadPlaylists();
    const i = pls.findIndex(p=>p.id===currentPlaylistId);
    if(i!==-1){ pls[i].name = name; savePlaylists(pls); plTitleEl.textContent = name; }
    modalPlaylist.classList.add("hidden");
    renderLibrary();
  }
});

/* Add to playlist */
function openAddToPlaylist(trackId){
  addToTrackId = trackId;
  const pls = loadPlaylists();
  addToList.innerHTML = pls.length ? pls.map(pl => `
    <div class="item" data-pl="${pl.id}">
      <span>${pl.name} <span class="muted small">• ${pl.tracks.length} tracks</span></span>
      <button class="btn-ghost add-here">Add</button>
    </div>
  `).join("") : `<p class="muted small">No playlists yet. Create one below.</p>`;
  addToMsg.textContent = "";
  quickPlName.value = "";
  modalAddTo.classList.remove("hidden");
}
closeAddTo.addEventListener("click", ()=> modalAddTo.classList.add("hidden"));
modalAddTo.addEventListener("click", e=>{ if(e.target===modalAddTo) modalAddTo.classList.add("hidden"); });

addToList.addEventListener("click", e=>{
  const row = e.target.closest(".item");
  if(!row || !e.target.closest(".add-here")) return;
  const pid = Number(row.dataset.pl);
  addTrackToPlaylist(pid, addToTrackId);
});

quickPlCreate.addEventListener("click", ()=>{
  const name = quickPlName.value.trim();
  if(name.length<2) return showMsg(addToMsg,"Name too short.", true);
  const pls = loadPlaylists();
  const id = Date.now();
  pls.push({ id, name, tracks: [] });
  savePlaylists(pls);
  addTrackToPlaylist(id, addToTrackId);
});

function addTrackToPlaylist(playlistId, trackId){
  const pls = loadPlaylists();
  const pl = pls.find(p=>p.id===playlistId);
  if(!pl) return;
  if(!pl.tracks.includes(trackId)) pl.tracks.push(trackId);
  savePlaylists(pls);
  showMsg(addToMsg,"Added!");
  if(currentPlaylistId===playlistId) openPlaylistView(playlistId);
  renderLibrary();
  setTimeout(()=> modalAddTo.classList.add("hidden"), 500);
}

function removeTrackFromPlaylist(playlistId, trackId){
  const pls = loadPlaylists();
  const pl = pls.find(p=>p.id===playlistId);
  if(!pl) return;
  pl.tracks = pl.tracks.filter(id=>id!==trackId);
  savePlaylists(pls);
  openPlaylistView(playlistId);
  renderLibrary();
}

/* ================== Player ================== */
function setPlayingUI(playing){
  const player = document.querySelector(".player");
  player.classList.toggle("playing", playing);
  btnPlay.innerHTML = playing ? '<i class="ri-pause-fill"></i>' : '<i class="ri-play-fill"></i>';
}
function loadTrack(index){
  const t = filteredTracks[index];
  if(!t) return;
  currentIndex = index;
  audio.src = t.src;
  nowArt.src = t.cover;
  nowTitle.textContent = t.title;
  nowArtist.textContent = t.artist;

  likeNow.innerHTML = liked.has(t.id) ? '<i class="ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>';

  document.querySelectorAll(".track").forEach(r=>r.classList.remove("active"));
  const activeRow = document.querySelector(`.track[data-id="${t.id}"]`);
  if(activeRow) activeRow.classList.add("active");

  audio.currentTime = 0;
  progressFill.style.width = "0%";
  curTime.textContent = "0:00";
  durTime.textContent = "0:00";
}
async function play(){ try{ await audio.play(); isPlaying=true; setPlayingUI(true);}catch(e){ console.warn("Playback blocked until user interacts.", e); } }
function pause(){ audio.pause(); isPlaying=false; setPlayingUI(false); }
function playIndex(idx){ loadTrack(idx); play(); }
function playById(id){
  const idx = filteredTracks.findIndex(t=>t.id===id);
  if(idx!==-1) playIndex(idx);
}
function nextTrack(){
  if(repeatMode==="one"){ audio.currentTime=0; play(); return; }
  if(isShuffle){
    let next = Math.floor(Math.random()*filteredTracks.length);
    if(next===currentIndex && filteredTracks.length>1) next = (next+1)%filteredTracks.length;
    playIndex(next);
  } else { playIndex((currentIndex+1)%filteredTracks.length); }
}
function prevTrack(){
  if(audio.currentTime>5){ audio.currentTime=0; return; }
  playIndex((currentIndex-1+filteredTracks.length)%filteredTracks.length);
}

/* ================== Events ================== */
// Nav dropdown
userToggle.addEventListener("click", ()=> userDropdown.classList.toggle("open"));
document.addEventListener("click", (e)=>{ if(!e.target.closest(".user-menu")) userDropdown.classList.remove("open"); });

// Search
searchInput.addEventListener("input", ()=>{
  const q = searchInput.value.trim().toLowerCase();
  filteredTracks = !q ? [...tracks] : tracks.filter(t => (t.title+" "+t.artist+" "+t.tag).toLowerCase().includes(q));
  renderTracks(filteredTracks);
});

// Tracklist actions (home)
trackListEl.addEventListener("click", e=>{
  const row = e.target.closest(".track"); if(!row) return;
  const id = Number(row.dataset.id);
  if(e.target.closest(".t-play")) playById(id);
  if(e.target.closest(".t-like")){
    if(liked.has(id)) liked.delete(id); else liked.add(id);
    saveLikes();
    renderTracks(filteredTracks);
    // sync player heart
    const cur = filteredTracks[currentIndex];
    if(cur && cur.id===id){ likeNow.innerHTML = liked.has(id) ? '<i class="ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'; }
  }
  if(e.target.closest(".t-add")) openAddToPlaylist(id);
});

// Liked list actions
likedListEl.addEventListener("click", e=>{
  const row = e.target.closest(".track"); if(!row) return;
  const id = Number(row.dataset.id);
  if(e.target.closest(".t-play")) playById(id);
  if(e.target.closest(".t-like")){
    if(liked.has(id)) liked.delete(id); else liked.add(id);
    saveLikes(); renderLiked();
  }
  if(e.target.closest(".t-add")) openAddToPlaylist(id);
});

// Playlist tracks actions
playlistTracksEl.addEventListener("click", e=>{
  const row = e.target.closest(".track"); if(!row) return;
  const id = Number(row.dataset.id);
  if(e.target.closest(".t-play")) playById(id);
  if(e.target.closest(".t-like")){
    if(liked.has(id)) liked.delete(id); else liked.add(id);
    saveLikes(); openPlaylistView(currentPlaylistId);
  }
  if(e.target.closest(".t-add")) openAddToPlaylist(id);
  if(e.target.closest(".t-remove")) removeTrackFromPlaylist(currentPlaylistId, id);
});

// Library open playlist
playlistGridEl.addEventListener("click", e=>{
  const card = e.target.closest(".pl-card");
  if(!card) return;
  const id = card.dataset.pl;
  location.hash = `#/playlist/${id}`;
});

// Shuffle/featured
playFeaturedBtn.addEventListener("click", ()=> playIndex(0));
shuffleAllBtn.addEventListener("click", ()=>{
  isShuffle = true;
  btnShuffle.classList.add("active");
  btnShuffle.innerHTML = '<i class="ri-shuffle-fill"></i>';
  nextTrack();
});

// Player controls
btnPlay.addEventListener("click", ()=> (isPlaying ? pause() : play()));
btnNext.addEventListener("click", nextTrack);
btnPrev.addEventListener("click", prevTrack);
btnShuffle.addEventListener("click", ()=>{
  isShuffle = !isShuffle;
  btnShuffle.classList.toggle("active", isShuffle);
  btnShuffle.innerHTML = isShuffle ? '<i class="ri-shuffle-fill"></i>' : '<i class="ri-shuffle-line"></i>';
});
btnRepeat.addEventListener("click", ()=>{
  repeatMode = repeatMode==="off" ? "one" : "off";
  btnRepeat.classList.toggle("active", repeatMode==="one");
  btnRepeat.innerHTML = repeatMode==="one" ? '<i class="ri-repeat-one-line"></i>' : '<i class="ri-repeat-2-line"></i>';
});
likeNow.addEventListener("click", ()=>{
  const id = filteredTracks[currentIndex]?.id; if(!id) return;
  if(liked.has(id)) liked.delete(id); else liked.add(id);
  saveLikes();
  likeNow.innerHTML = liked.has(id) ? '<i class="ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>';
});

// Progress
audio.addEventListener("timeupdate", ()=>{
  const { currentTime, duration } = audio;
  curTime.textContent = fmt(currentTime);
  durTime.textContent = isFinite(duration) ? fmt(duration) : "0:00";
  const p = duration ? (currentTime / duration)*100 : 0;
  progressFill.style.width = `${p}%`;
});
progress.addEventListener("click", (e)=>{
  const rect = progress.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  if(audio.duration) audio.currentTime = ratio * audio.duration;
});
volume.addEventListener("input", ()=>{ audio.volume = volume.value; });
audio.addEventListener("ended", nextTrack);
audio.addEventListener("play", ()=>{ document.querySelector(".player").classList.add("playing"); setPlayingUI(true); });
audio.addEventListener("pause", ()=>{ document.querySelector(".player").classList.remove("playing"); setPlayingUI(false); });

// Theme modal
[themeToggle, openThemeFromPlayer, openThemeFromGate].forEach(btn => btn?.addEventListener("click", openThemeModal));
closeTheme.addEventListener("click", closeThemeModal);
modalTheme.addEventListener("click", e=>{ if(e.target===modalTheme) closeThemeModal(); });
modalTheme.addEventListener("click", e=>{
  const btn = e.target.closest(".swatch"); if(!btn) return;
  const theme = btn.dataset.theme;
  if(THEMES.includes(theme)){ applyTheme(theme); closeThemeModal(); }
});

// Keyboard
document.addEventListener("keydown", (e)=>{
  if(e.key==="Escape"){
    if(!modalTheme.classList.contains("hidden")) closeThemeModal();
    if(!modalPlaylist.classList.contains("hidden")) modalPlaylist.classList.add("hidden");
    if(!modalAddTo.classList.contains("hidden")) modalAddTo.classList.add("hidden");
  }
});

// Router
window.addEventListener("hashchange", navigate);

// Init
function init(){
  restoreTheme();
  renderTracks(tracks);
  loadLikes();
  loadTrack(0);
  audio.volume = volume.value;
  updateAuthUI();
  if(!location.hash) location.hash="#/home";
  navigate();
}
init();
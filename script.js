const matches=[
{id:1,league:"Eliteserien Norwegia",time:"00:00",status:"live",home:"Rosenborg",away:"Fredrikstad",odds:{home:1.72,draw:3.65,away:4.30}},
{id:2,league:"Eliteserien Norwegia",time:"01:15",status:"today",home:"Bodø/Glimt",away:"Molde",odds:{home:1.88,draw:3.55,away:3.90}},
{id:3,league:"Allsvenskan Swedia",time:"00:00",status:"live",home:"BK Häcken",away:"AIK Fotboll",odds:{home:1.90,draw:3.72,away:3.50}},
{id:4,league:"Allsvenskan Swedia",time:"02:00",status:"today",home:"Malmö FF",away:"Hammarby",odds:{home:1.64,draw:3.95,away:4.80}},
{id:5,league:"Liga Super Denmark",time:"00:30",status:"today",home:"Randers FC",away:"Silkeborg",odds:{home:2.05,draw:3.40,away:3.36}},
{id:6,league:"Liga Super Denmark",time:"03:00",status:"today",home:"FC Copenhagen",away:"Brøndby IF",odds:{home:1.78,draw:3.75,away:4.10}},
{id:7,league:"ASEAN Championship 2026",time:"20:30",status:"today",home:"Indonesia",away:"Kamboja",odds:{home:1.58,draw:4.20,away:5.10}},
{id:8,league:"ASEAN Championship 2026",time:"18:00",status:"today",home:"Singapore",away:"Timor Leste",odds:{home:2.10,draw:3.55,away:3.20}}
];

const $=id=>document.getElementById(id);
const matchContainer=$("matchContainer"),searchInput=$("searchInput"),leagueSelect=$("leagueSelect"),matchTotal=$("matchTotal"),ticketItems=$("ticketItems"),stakeInput=$("stakeInput"),totalOddsEl=$("totalOdds"),potentialReturnEl=$("potentialReturn"),balanceAfterEl=$("balanceAfter"),topBalance=$("topBalance"),historyList=$("historyList"),toast=$("toast");

let activeFilter="all";
let selections=JSON.parse(localStorage.getItem("sportsSelectionsV2")||"[]");
let savedTickets=JSON.parse(localStorage.getItem("sportsSavedTicketsV2")||"[]");
let balance=Number(localStorage.getItem("sportsVirtualBalanceV2")||1000000);

const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const totalOdds=()=>selections.length?selections.reduce((a,b)=>a*b.odd,1):0;
const stake=()=>Math.max(0,Number(stakeInput.value)||0);

function saveState(){
 localStorage.setItem("sportsSelectionsV2",JSON.stringify(selections));
 localStorage.setItem("sportsSavedTicketsV2",JSON.stringify(savedTickets));
 localStorage.setItem("sportsVirtualBalanceV2",String(balance));
}

function setupLeagues(){
 [...new Set(matches.map(m=>m.league))].forEach(league=>{
  const o=document.createElement("option");o.value=league;o.textContent=league;leagueSelect.appendChild(o);
 });
}

function filteredMatches(){
 const q=searchInput.value.trim().toLowerCase(),lg=leagueSelect.value;
 return matches.filter(m=>(activeFilter==="all"||m.status===activeFilter)&&(lg==="all"||m.league===lg)&&(!q||m.home.toLowerCase().includes(q)||m.away.toLowerCase().includes(q)||m.league.toLowerCase().includes(q)));
}

function renderMatches(){
 const list=filteredMatches();matchTotal.textContent=list.length;
 if(!list.length){matchContainer.innerHTML='<div class="history-card">Pertandingan tidak ditemukan.</div>';return}
 const grouped=list.reduce((r,m)=>((r[m.league]??=[]).push(m),r),{});
 matchContainer.innerHTML=Object.entries(grouped).map(([league,items])=>`
 <article class="league-card"><div class="league-header"><h2>${league}</h2><span>${items.length} pertandingan</span></div>
 ${items.map(renderRow).join("")}</article>`).join("");
 document.querySelectorAll(".odds-btn").forEach(b=>b.onclick=()=>addSelection(+b.dataset.matchId,b.dataset.pick,+b.dataset.odd));
}

function renderRow(m){
 return `<div class="match-row">
 <div class="match-time">${m.time}${m.status==="live"?'<span class="live-badge">LANGSUNG</span>':""}</div>
 <div class="teams"><strong>${m.home}</strong><span>${m.away}</span></div>
 ${oddBtn(m,"home","1")}${oddBtn(m,"draw","X")}${oddBtn(m,"away","2")}
 </div>`;
}

function oddBtn(m,pick,label){
 const selected=selections.some(x=>x.matchId===m.id&&x.pick===pick);
 return `<button class="odds-btn ${selected?"selected":""}" data-match-id="${m.id}" data-pick="${pick}" data-odd="${m.odds[pick]}"><span>${label}</span><strong>${m.odds[pick].toFixed(2)}</strong></button>`;
}

function addSelection(matchId,pick,odd){
 const m=matches.find(x=>x.id===matchId); if(!m)return;
 selections=selections.filter(x=>x.matchId!==matchId);
 selections.push({matchId,pick,odd,league:m.league,home:m.home,away:m.away,selectedTeam:pick==="home"?m.home:pick==="away"?m.away:"Seri"});
 saveState();renderTicket();renderMatches();showToast("Pilihan ditambahkan.");
}

function renderTicket(){
 saveState();
 if(!selections.length)ticketItems.innerHTML='<p class="empty-ticket">Belum ada pilihan pertandingan.</p>';
 else ticketItems.innerHTML=selections.map(x=>`<div class="ticket-item"><strong>${x.home} vs ${x.away}</strong><span>${x.selectedTeam} • Odds ${x.odd.toFixed(2)}</span></div>`).join("");
 const odds=totalOdds(),amount=stake();
 totalOddsEl.textContent=odds.toFixed(2);
 potentialReturnEl.textContent=rupiah(amount*odds);
 balanceAfterEl.textContent=rupiah(balance-amount);
 topBalance.textContent=rupiah(balance);
 balanceAfterEl.style.color=amount>balance?"#d9534f":"";
}

function renderHistory(){
 if(!savedTickets.length){historyList.innerHTML='<p class="empty-ticket">Belum ada tiket tersimpan.</p>';return}
 historyList.innerHTML=savedTickets.map(t=>`<div class="history-item">
 <div class="history-item-top"><strong>Tiket #${String(t.id).slice(-6)}</strong><small>${t.createdAt}</small></div>
 <div class="history-grid">
 <div><span>Pilihan</span><strong>${t.selections.length}</strong></div>
 <div><span>Nominal</span><strong>${rupiah(t.stake)}</strong></div>
 <div><span>Total odds</span><strong>${t.totalOdds.toFixed(2)}</strong></div>
 <div><span>Potensi kembali</span><strong>${rupiah(t.potentialReturn)}</strong></div>
 </div></div>`).join("");
}

function showToast(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(showToast.t);showToast.t=setTimeout(()=>toast.classList.remove("show"),2300)}

document.querySelectorAll(".tab").forEach(tab=>tab.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));tab.classList.add("active");activeFilter=tab.dataset.filter;renderMatches()});
document.querySelectorAll(".quick-stakes button").forEach(b=>b.onclick=()=>{stakeInput.value=b.dataset.stake;renderTicket()});
searchInput.oninput=renderMatches;leagueSelect.onchange=renderMatches;stakeInput.oninput=renderTicket;

$("clearTicket").onclick=()=>{selections=[];saveState();renderTicket();renderMatches();showToast("Pilihan dihapus.")};

$("demoSubmit").onclick=()=>{
 const amount=stake(),odds=totalOdds();
 if(!selections.length){showToast("Pilih odds terlebih dahulu.");return}
 if(amount<1000){showToast("Nominal minimal Rp1.000.");return}
 if(amount>balance){showToast("Saldo anda tidak cukup.");return}
 balance-=amount;
 savedTickets.unshift({id:Date.now(),createdAt:new Date().toLocaleString("id-ID"),stake:amount,totalOdds:odds,potentialReturn:amount*odds,selections:[...selections]});
 selections=[];saveState();renderTicket();renderMatches();renderHistory();showToast("Taruhan Berhasil.");
};

$("resetBalance").onclick=()=>{balance=5000000;saveState();renderTicket();showToast("Deposit Anda Berhasil.")};
$("clearHistory").onclick=()=>{savedTickets=[];saveState();renderHistory();showToast("Riwayat dihapus.")};

setupLeagues();renderMatches();renderTicket();renderHistory();

/* ============================================================
   UniComply — Full Application Logic
   ============================================================ */

// ─── DATA ────────────────────────────────────────────────────
const COMPLAINTS = [
  { id:'CMP-1001', customer:'Sarah Jenkins', initials:'SJ', color:'#3B82F6', subject:'Order not delivered after 5 days', channel:'Email', channelIcon:'fa-envelope', category:'Delivery Delay', sentiment:'negative', status:'urgent', sla:'Breached', slaHours:24, elapsed:28, assignee:'Aryan K.', thread:[
      {role:'customer',author:'Sarah Jenkins',time:'10:30 AM',text:"My order #89932 was supposed to arrive 5 days ago. I have called twice. This is completely unacceptable!"},
      {role:'system',author:'AI Engine',time:'10:31 AM',text:'Auto-categorized as "Delivery Delay" | Sentiment: Negative | Priority: Urgent | Assigned to: Aryan K.'},
    ], aiContext:'Customer frustrated. 3rd contact on same issue. Suggest: apologize, provide tracking update, offer 10% discount voucher.', csatScore:null },

  { id:'CMP-1002', customer:'Michael Scott', initials:'MS', color:'#9333EA', subject:'Screen cracked on arrival — replacement needed', channel:'Twitter', channelIcon:'fa-twitter', category:'Product Defect', sentiment:'negative', status:'urgent', sla:'Due in 1h', slaHours:12, elapsed:11, assignee:'Priya S.', thread:[
      {role:'customer',author:'Michael Scott',time:'08:15 AM',text:'@UniBrand the screen on my device arrived cracked. Need instant replacement. #badservice'},
      {role:'system',author:'AI Engine',time:'08:16 AM',text:'Social media complaint detected. Sentiment: Highly Negative. Priority escalated to Urgent.'},
    ], aiContext:'Public visibility risk. Respond publicly, then DM for order details. Initiate replacement process.', csatScore:null },

  { id:'CMP-1003', customer:'Linda Belcher', initials:'LB', color:'#EA580C', subject:'Double charged for premium subscription', channel:'Phone', channelIcon:'fa-phone', category:'Billing Error', sentiment:'neutral', status:'pending', sla:'Due in 4h', slaHours:8, elapsed:4, assignee:'Aryan K.', thread:[
      {role:'customer',author:'Linda Belcher',time:'Yesterday 4:00 PM',text:'I was charged $14.99 twice for my subscription this month. Transaction IDs: TXN-883 and TXN-884.'},
      {role:'system',author:'AI Engine',time:'Yesterday 4:01 PM',text:'Duplicate transaction confirmed in billing system. Refund of $14.99 recommended.'},
    ], aiContext:'Valid duplicate charge. One-click refund available. Estimated time: instant.', csatScore:null },

  { id:'CMP-1004', customer:'Bob Mendez', initials:'BM', color:'#16A34A', subject:'Cannot login — account locked', channel:'Live Chat', channelIcon:'fa-comments', category:'Login Issue', sentiment:'neutral', status:'resolved', sla:'Met', slaHours:4, elapsed:2, assignee:'Riya M.', thread:[
      {role:'customer',author:'Bob Mendez',time:'Yesterday 2:00 PM',text:"I can't log in. It says my account is locked."},
      {role:'agent',author:'Riya M.',time:'Yesterday 2:05 PM',text:'Hi Bob! I have sent a password reset link to your registered email. You should have access in 2 minutes!'},
      {role:'customer',author:'Bob Mendez',time:'Yesterday 2:08 PM',text:'Got it, working now! Thank you so much.'},
    ], aiContext:'Resolved. Account was locked after 5 failed attempts. Reset sent.', csatScore:5 },

  { id:'CMP-1005', customer:'Diana Prince', initials:'DP', color:'#DC2626', subject:'Refund not processed after 10 days', channel:'Web Form', channelIcon:'fa-globe', category:'Refund Request', sentiment:'negative', status:'pending', sla:'Due in 2h', slaHours:6, elapsed:4.5, assignee:'Priya S.', thread:[
      {role:'customer',author:'Diana Prince',time:'2 days ago',text:'I returned the product 10 days ago and still no refund. My return ID is RET-5521.'},
      {role:'system',author:'AI Engine',time:'2 days ago',text:'Return RET-5521 confirmed as received. Refund pipeline delay detected. Escalation recommended.'},
    ], aiContext:'Return confirmed by warehouse. Finance delay identified. Escalate to Finance team immediately.', csatScore:null },

  { id:'CMP-1006', customer:'James Carter', initials:'JC', color:'#9333EA', subject:'App crashes on checkout page', channel:'Email', channelIcon:'fa-envelope', category:'Technical Bug', sentiment:'neutral', status:'pending', sla:'Due in 6h', slaHours:12, elapsed:6, assignee:'Aryan K.', thread:[
      {role:'customer',author:'James Carter',time:'This morning',text:'Every time I try to checkout the app crashes. I have tried reinstalling. Using iPhone 15, iOS 17.'},
      {role:'system',author:'AI Engine',time:'This morning',text:'Bug pattern matched: Checkout crash on iOS 17. 3 similar reports this week. Engineering team notified.'},
    ], aiContext:'Known bug on iOS 17. Engineering fix in progress. ETA: 24 hrs. Offer workaround via web browser.', csatScore:null },
];

const AGENTS = [
  { name:'Aryan Kumar', initials:'AK', color:'#3B82F6', role:'Sr. Support Agent', badge:'star', resolved:42, avgTime:'1.8h', csat:4.9, open:5, escalations:1 },
  { name:'Priya Sharma', initials:'PS', color:'#9333EA', role:'Support Agent', badge:'good', resolved:31, avgTime:'2.4h', csat:4.6, open:7, escalations:2 },
  { name:'Riya Mehta', initials:'RM', color:'#16A34A', role:'Support Agent', badge:'good', resolved:28, avgTime:'2.1h', csat:4.7, open:4, escalations:0 },
  { name:'Dev Patel', initials:'DP', color:'#EA580C', role:'Jr. Support Agent', badge:'avg', resolved:18, avgTime:'3.2h', csat:4.2, open:9, escalations:3 },
  { name:'Kavya R.', initials:'KR', color:'#DC2626', role:'Support Agent', badge:'good', resolved:24, avgTime:'2.6h', csat:4.5, open:6, escalations:1 },
  { name:'Sam Liu', initials:'SL', color:'#0891B2', role:'Sr. Support Agent', badge:'star', resolved:38, avgTime:'1.5h', csat:4.8, open:3, escalations:0 },
];

const NOTIFICATIONS = [
  { type:'urgent', icon:'fa-triangle-exclamation', iconBg:'#FEF2F2', iconColor:'#DC2626', title:'SLA Breached: CMP-1001', sub:'Sarah Jenkins — Delivery Delay', time:'2 min ago' },
  { type:'pending', icon:'fa-clock', iconBg:'#FFF7ED', iconColor:'#EA580C', title:'Reminder: CMP-1005 due in 2h', sub:'Refund not processed — Diana Prince', time:'1 hr ago' },
  { type:'ai', icon:'fa-wand-magic-sparkles', iconBg:'#F5F3FF', iconColor:'#9333EA', title:'AI Insight: Delivery surge +15%', sub:'Recommend proactive customer email', time:'3 hrs ago' },
  { type:'blue', icon:'fa-inbox', iconBg:'#EFF6FF', iconColor:'#3B82F6', title:'New Complaint: CMP-1006', sub:'James Carter — App Crash on iOS 17', time:'4 hrs ago' },
];

const AI_PULSE_MSGS = [
  { icon:'fa-robot', text:'CMP-1002 auto-escalated: 4-star sentiment drop on Twitter.' },
  { icon:'fa-bolt', text:'Duplicate detected: CMP-1003 & CMP-1008 share same issue.' },
  { icon:'fa-lightbulb', text:'Root cause: 63% of billing errors traced to March invoice cycle.' },
  { icon:'fa-arrow-trend-up', text:'Delivery complaints up 15% in 24h. Engineering alerted.' },
];

const ROOT_CAUSES = [
  { text:'Delivery Delay (40%): Warehouse sorting system downtime on March 22–23.' },
  { text:'Billing Error (25%): Auto-renewal triggered before cancellation window closed.' },
  { text:'Tech Bug (20%): iOS 17 checkout crash — fix in beta v4.2.1.' },
];

const TRENDS = [
  { label:'Delivery Delay', pct:72, color:'#EF4444' },
  { label:'Product Defect', pct:45, color:'#9333EA' },
  { label:'Billing Error', pct:58, color:'#EA580C' },
  { label:'Login Issues', pct:30, color:'#3B82F6' },
  { label:'Refund Request', pct:50, color:'#16A34A' },
];

const NEXT_ACTIONS = [
  { icon:'fa-triangle-exclamation', color:'#DC2626', text:'Resolve SLA-breached ticket CMP-1001 immediately.' },
  { icon:'fa-reply', color:'#3B82F6', text:'AI draft ready for CMP-1006 — Review & Send.' },
  { icon:'fa-object-group', color:'#9333EA', text:'Merge 2 duplicate billing complaints to reduce workload.' },
  { icon:'fa-arrow-trend-up', color:'#EA580C', text:'Send proactive delivery delay email to 47 affected customers.' },
];

const DUPLICATES = [
  { ids:['CMP-1003','CMP-1007'], reason:'Same customer email & billing transaction ID.' },
  { ids:['CMP-1001','CMP-1009'], reason:'Same order number referenced in both tickets.' },
];

const WEEK_DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const RES_RATES = [65,70,58,80,90,75,88];

// ─── CURRENT STATE ────────────────────────────────────────────
let complaints = JSON.parse(JSON.stringify(COMPLAINTS));
let currentFilter = 'all';
let currentDetailId = null;

// ─── HELPERS ─────────────────────────────────────────────────
function $(id){ return document.getElementById(id); }
function statusBadge(s){
  const map = { urgent:'badge-urgent', pending:'badge-pending', resolved:'badge-resolved' };
  return `<span class="badge ${map[s]||'badge-blue'}">${s.charAt(0).toUpperCase()+s.slice(1)}</span>`;
}
function sentimentTag(s){
  const map = { negative:'sent-negative 😤', neutral:'sent-neutral 😐', positive:'sent-positive 😊' };
  const cls = s==='negative'?'sent-negative':s==='positive'?'sent-positive':'sent-neutral';
  return `<span class="sentiment-tag ${cls}">${map[s]||s}</span>`;
}
function slaClass(s){ return s==='Breached'?'sla-breach':s.includes('1h')||s.includes('2h')?'sla-warn':'sla-ok'; }
function channelIcon(icon){ return `<i class="fa-solid ${icon}" style="margin-right:5px;color:var(--txt-muted)"></i>`; }
function avatarDiv(initials, color, size=34){
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};color:white;font-weight:700;font-size:${size*0.32}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${initials}</div>`;
}

// ─── TOAST ───────────────────────────────────────────────────
function showToast(msg, type='', icon='fa-circle-check'){
  const tc = $('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type?'toast-'+type:''}`;
  t.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
  tc.appendChild(t);
  setTimeout(()=>{ t.classList.add('toast-exit'); setTimeout(()=>t.remove(),350); }, 3500);
}

// ─── VIEW SWITCHER ────────────────────────────────────────────
function switchView(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active-view'));
  document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
  const v = $(id); if(!v) return;
  v.classList.add('active-view');
  const nl = document.querySelector(`[data-view="${id}"]`);
  if(nl) nl.classList.add('active');
  // close panels
  $('notifPanel')?.classList.remove('open');
  $('searchResults')?.classList.remove('open');
}

document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const t = link.getAttribute('data-view');
    if(t) switchView(t);
  });
});

// ─── SIDEBAR TOGGLE ──────────────────────────────────────────
function toggleSidebar(){
  document.querySelector('.sidebar').classList.toggle('open');
}

// ─── NOTIFICATIONS ────────────────────────────────────────────
function toggleNotifPanel(){
  $('notifPanel').classList.toggle('open');
  $('searchResults').classList.remove('open');
}
function clearAllNotifications(){
  $('notifList').innerHTML = '<div style="padding:20px;text-align:center;color:var(--txt-muted);font-size:0.85rem;">No notifications</div>';
  $('notifDot').style.display='none';
  showToast('All notifications cleared','success');
}
function renderNotifications(){
  const l = $('notifList'); if(!l) return;
  l.innerHTML = NOTIFICATIONS.map(n=>`
    <div class="notif-item">
      <div class="notif-item-icon" style="background:${n.iconBg};color:${n.iconColor}"><i class="fa-solid ${n.icon}"></i></div>
      <div class="notif-item-content"><strong>${n.title}</strong><small>${n.sub}</small></div>
      <div class="notif-item-time">${n.time}</div>
    </div>`).join('');
}

// ─── SEARCH ──────────────────────────────────────────────────
function handleSearch(q){
  const sr = $('searchResults');
  if(!q.trim()){ sr.classList.remove('open'); return; }
  const results = complaints.filter(c=>
    c.id.toLowerCase().includes(q.toLowerCase())||
    c.customer.toLowerCase().includes(q.toLowerCase())||
    c.subject.toLowerCase().includes(q.toLowerCase())||
    c.category.toLowerCase().includes(q.toLowerCase())
  );
  if(!results.length){ sr.classList.remove('open'); return; }
  sr.innerHTML = results.slice(0,5).map(c=>`
    <div class="search-result-item" onclick="openDetail('${c.id}')">
      <span class="search-result-id">${c.id}</span>
      <span class="search-result-text">${c.customer} — ${c.subject}</span>
      ${statusBadge(c.status)}
    </div>`).join('');
  sr.classList.add('open');
}
document.addEventListener('click', e=>{
  if(!e.target.closest('.topbar-search')) $('searchResults')?.classList.remove('open');
  if(!e.target.closest('.notif-btn') && !e.target.closest('.notif-panel')) $('notifPanel')?.classList.remove('open');
});

// ─── KPI GRID ────────────────────────────────────────────────
function renderKPIs(){
  const total = complaints.length;
  const pending = complaints.filter(c=>c.status==='pending').length;
  const urgent = complaints.filter(c=>c.status==='urgent').length;
  const resolved = complaints.filter(c=>c.status==='resolved').length;
  const kpis = [
    { label:'Total Complaints', value:total, icon:'fa-inbox', bg:'#EFF6FF', color:'#3B82F6', change:'↑ 8 today', dir:'up' },
    { label:'Pending Cases', value:pending, icon:'fa-clock-rotate-left', bg:'#FFF7ED', color:'#EA580C', change:'↓ 3 from yesterday', dir:'down' },
    { label:'Urgent / SLA Risk', value:urgent, icon:'fa-triangle-exclamation', bg:'#FEF2F2', color:'#DC2626', change:'↑ 2 escalated', dir:'up' },
    { label:'Resolved Today', value:resolved, icon:'fa-check-circle', bg:'#DCFCE7', color:'#16A34A', change:'↑ 12% vs last week', dir:'up' },
  ];
  $('kpiGrid').innerHTML = kpis.map(k=>`
    <div class="kpi-card" onclick="switchView('view-inbox')">
      <div class="kpi-icon" style="background:${k.bg};color:${k.color}"><i class="fa-solid ${k.icon}"></i></div>
      <div>
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value" style="color:${k.color}">${k.value}</div>
        <div class="kpi-change ${k.dir==='up'&&k.label.includes('Resolved')||k.dir==='down'?'kpi-up':'kpi-down'}">${k.change}</div>
      </div>
    </div>`).join('');
  $('inboxBadge').textContent = pending + urgent;
}

// ─── AI PULSE ────────────────────────────────────────────────
function renderAIPulse(){
  $('aiPulseList').innerHTML = AI_PULSE_MSGS.map(m=>`
    <div class="pulse-item"><i class="fa-solid ${m.icon}"></i><span>${m.text}</span></div>`).join('');
}

// ─── ATTENTION LIST ──────────────────────────────────────────
function renderAttentionList(){
  const list = complaints.filter(c=>c.status!=='resolved').slice(0,4);
  $('attentionList').innerHTML = list.map(c=>`
    <div class="attention-item">
      ${avatarDiv(c.initials, c.color)}
      <div class="attention-info">
        <div class="attention-name">${c.customer} <span style="font-family:monospace;font-size:0.75rem;color:var(--txt-muted)">${c.id}</span></div>
        <div class="attention-cat">${c.category}</div>
      </div>
      ${statusBadge(c.status)}
      <span class="attention-sla sla-${c.sla==='Breached'?'breach':'warn'}" style="font-size:0.75rem;">${c.sla}</span>
      <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.78rem;" onclick="openDetail('${c.id}')">View</button>
    </div>`).join('');
}

// ─── CHANNEL BREAKDOWN ───────────────────────────────────────
function renderChannelBreakdown(){
  const channels = [
    { label:'Email', pct:38, color:'#3B82F6' },
    { label:'Live Chat', pct:27, color:'#9333EA' },
    { label:'Twitter/Social', pct:18, color:'#EA580C' },
    { label:'Phone', pct:10, color:'#16A34A' },
    { label:'Web Form', pct:7, color:'#DC2626' },
  ];
  $('channelBreakdown').innerHTML = channels.map(c=>`
    <div class="channel-bar-item">
      <div class="channel-bar-label"><span>${channelIcon('fa-circle-dot')}${c.label}</span><strong>${c.pct}%</strong></div>
      <div class="channel-bar-track"><div class="channel-bar-fill" style="width:0;background:${c.color}" data-w="${c.pct}%"></div></div>
    </div>`).join('');
  setTimeout(()=>{
    document.querySelectorAll('.channel-bar-fill').forEach(el=>{ el.style.width=el.dataset.w; });
  }, 300);
}

// ─── INBOX TABLE ─────────────────────────────────────────────
function renderInbox(filter='all'){
  currentFilter = filter;
  const data = filter==='all' ? complaints : complaints.filter(c=>c.status===filter);
  $('inboxTbody').innerHTML = data.map(c=>`
    <tr>
      <td><input type="checkbox" class="row-check"></td>
      <td>
        <div class="ticket-id">${c.id}</div>
        <div class="ticket-subject">${c.subject}</div>
      </td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          ${avatarDiv(c.initials,c.color,30)}
          <div><div style="font-weight:600;font-size:0.85rem;">${c.customer}</div></div>
        </div>
      </td>
      <td>${channelIcon(c.channelIcon)}${c.channel}</td>
      <td><span class="badge badge-ai"><i class="fa-solid fa-wand-magic-sparkles" style="font-size:0.65rem"></i> ${c.category}</span></td>
      <td>${sentimentTag(c.sentiment)}</td>
      <td>${statusBadge(c.status)}</td>
      <td><span class="${'sla-tag '+slaClass(c.sla)}">${c.sla}</span></td>
      <td><span style="font-size:0.83rem;">${c.assignee}</span></td>
      <td>
        <div class="row-actions">
          <button class="row-action-btn" onclick="openDetail('${c.id}')"><i class="fa-solid fa-eye"></i> View</button>
          ${c.status!=='resolved'?`<button class="row-action-btn" style="color:var(--green);border-color:var(--green-mid)" onclick="quickResolve('${c.id}')"><i class="fa-solid fa-check"></i></button>`:''}
        </div>
      </td>
    </tr>`).join('');
}

function toggleAllChecks(el){
  document.querySelectorAll('.row-check').forEach(c=>{ c.checked=el.checked; });
}

// Filter chips
document.querySelectorAll('.filter-chip').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-chip').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderInbox(btn.dataset.filter);
  });
});

// ─── OPEN DETAIL ─────────────────────────────────────────────
function openDetail(id){
  const c = complaints.find(x=>x.id===id);
  if(!c) return;
  currentDetailId = id;
  const navDetail = $('nav-detail');
  navDetail.style.display='flex';

  const slaFillColor = c.sla==='Breached'?'#DC2626':c.sla.includes('1h')||c.sla.includes('2h')?'#EA580C':'#16A34A';
  const slaFillPct = Math.min((c.elapsed/c.slaHours)*100, 100);

  const threadHTML = c.thread.map(msg=>{
    const isAgent = msg.role==='agent';
    const isSys = msg.role==='system';
    const bg = isAgent?c.color:isSys?'#9333EA':'#CBD5E1';
    const avatarTxt = isAgent?'AK':isSys?'🤖':c.initials;
    return `
      <div class="timeline-msg">
        <div class="tl-avatar" style="background:${bg};color:white;font-size:${isSys?'1rem':'0.8rem'}">${avatarTxt}</div>
        <div class="tl-bubble">
          <div class="tl-meta">
            <span class="tl-author">${msg.author}</span>
            <span class="tl-time">${msg.time}</span>
            ${isSys?'<span class="badge badge-ai" style="font-size:0.65rem">AI</span>':''}
          </div>
          <div class="tl-body ${isAgent?'agent-body':isSys?'system-body':''}">${msg.text}</div>
        </div>
      </div>`;
  }).join('');

  const templates = getTemplates(c.category);

  $('detailContainer').innerHTML = `
    <div class="detail-layout">
      <div class="detail-main">
        <div class="panel ticket-header-panel">
          <div class="ticket-header-top">
            <div class="ticket-title-area">
              <h2>${c.subject}</h2>
              <div class="ticket-meta-chips">
                <span class="badge badge-blue" style="font-family:monospace">${c.id}</span>
                ${statusBadge(c.status)}
                <span class="badge badge-ai"><i class="fa-solid fa-wand-magic-sparkles" style="font-size:0.65rem"></i> ${c.category}</span>
                ${sentimentTag(c.sentiment)}
                <span class="${'sla-tag sla-tag '+slaClass(c.sla)}" style="font-weight:700">${c.sla}</span>
              </div>
              <div class="sla-timer-bar" style="margin-top:10px;">
                <div style="font-size:0.75rem;color:var(--txt-muted);margin-bottom:4px;">SLA Progress — ${c.elapsed}h / ${c.slaHours}h</div>
                <div class="sla-track"><div class="sla-fill" style="width:${slaFillPct}%;background:${slaFillColor}" data-w="${slaFillPct}%"></div></div>
              </div>
            </div>
            <div class="ticket-actions">
              ${c.status!=='resolved'?`<button class="btn btn-green" onclick="quickResolve('${c.id}')"><i class="fa-solid fa-check"></i> Resolve</button>`:''}
              <button class="btn btn-ghost" onclick="showToast('Ticket assigned to team!','success','fa-user-check')"><i class="fa-solid fa-user-plus"></i> Assign</button>
              <button class="btn btn-red" onclick="showToast('Escalated to manager!','error','fa-arrow-up')"><i class="fa-solid fa-arrow-up"></i> Escalate</button>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Communication Thread</h3><span style="font-size:0.78rem;color:var(--txt-muted)">${c.thread.length} messages</span></div>
          <div class="timeline">${threadHTML}</div>
        </div>

        <div class="panel reply-editor">
          <h4><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--purple)"></i> AI Reply Assistant</h4>
          <div class="reply-templates">
            ${templates.map(t=>`<div class="reply-template-chip" onclick="injectTemplate(\`${t.text}\`)">${t.label}</div>`).join('')}
          </div>
          <textarea class="reply-textarea" id="replyBox" placeholder="Write your reply here, or click an AI template above..."></textarea>
          <div class="reply-actions">
            <span style="font-size:0.78rem;color:var(--txt-muted)">Reply via: <strong>${c.channel}</strong></span>
            <button class="btn btn-primary" onclick="sendReply('${c.id}')"><i class="fa-solid fa-paper-plane"></i> Send Reply</button>
          </div>
        </div>
      </div>

      <div class="detail-aside">
        <div class="panel" style="background:linear-gradient(to bottom,white,var(--purple-light));border-color:var(--purple-mid);">
          <div class="panel-head"><h3><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--purple)"></i> AI Context</h3></div>
          <p style="font-size:0.84rem;color:var(--txt-base);line-height:1.7">${c.aiContext}</p>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;">
            <button class="btn btn-ai" style="padding:6px 12px;font-size:0.78px;width:auto;" onclick="showToast('AI action applied!','ai','fa-wand-magic-sparkles')"><i class="fa-solid fa-bolt"></i> Apply Suggestion</button>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Ticket Info</h3></div>
          <div class="info-grid">
            ${[['Customer',c.customer],['Channel',c.channel],['Assigned To',c.assignee],['Category',c.category],['Open Since',c.thread[0]?.time||'—'],['SLA',c.sla]].map(([k,v])=>`<div class="info-row-pair"><span class="info-key">${k}</span><span class="info-val">${v}</span></div>`).join('')}
          </div>
        </div>

        ${c.csatScore ? `
        <div class="panel">
          <div class="panel-head"><h3>CSAT Score</h3></div>
          <div class="csat-stars">${[1,2,3,4,5].map(i=>`<span class="csat-star">${i<=c.csatScore?'★':'☆'}</span>`).join('')}</div>
          <p style="font-size:0.8rem;color:var(--txt-muted);margin-top:8px">${c.csatScore}/5 — Customer satisfaction</p>
        </div>` : `
        <div class="panel">
          <div class="panel-head"><h3>Request Feedback</h3></div>
          <button class="btn btn-ghost" style="width:100%;justify-content:center;" onclick="showToast('CSAT survey sent!','success','fa-star')"><i class="fa-solid fa-star"></i> Send CSAT Survey</button>
        </div>`}
      </div>
    </div>`;

  switchView('view-detail');
  // Animate SLA bar
  setTimeout(()=>{ document.querySelectorAll('.sla-fill[data-w]').forEach(el=>el.style.width=el.dataset.w); }, 100);
}
window.openDetail = openDetail;

function getTemplates(cat){
  const map = {
    'Delivery Delay':[
      { label:'Apologize + Track', text:'Hi there, I sincerely apologize for the delay with your order. I have escalated this to our logistics team and you will receive a tracking update within 2 hours. As a goodwill gesture, please accept a 10% discount on your next order using code: SORRY10.' },
      { label:'Compensation Offer', text:'We are truly sorry for this experience. Please allow us to make it right — we are shipping a replacement via express delivery at no extra cost.' },
    ],
    'Billing Error':[
      { label:'Confirm & Refund', text:'I have confirmed the duplicate charge on your account. A full refund of $14.99 has been initiated and will reflect within 3-5 business days. You will receive a confirmation email shortly.' },
      { label:'Request Details', text:'Thank you for reaching out. Could you please share your transaction ID so we can investigate this immediately?' },
    ],
    'Product Defect':[
      { label:'Replacement', text:'I am so sorry your product arrived damaged. I have initiated an immediate replacement and it will be shipped within 24 hours via express delivery.' },
    ],
    'Login Issue':[
      { label:'Reset Link Sent', text:'Hi, I have sent a password reset link to your registered email address. Please check your inbox (and spam folder). You should have access within 2 minutes!' },
    ],
    'Refund Request':[
      { label:'Refund Initiated', text:'Your refund request has been approved and processed. You should see the amount reflected in your account within 5-7 business days.' },
    ],
  };
  return map[cat] || [{ label:'Standard Apology', text:'Thank you for reaching out. I sincerely apologize for the inconvenience. Our team is working on resolving your issue immediately and will update you within 24 hours.' }];
}

function injectTemplate(text){
  $('replyBox').value = text;
  $('replyBox').focus();
}
window.injectTemplate = injectTemplate;

function sendReply(id){
  const box = $('replyBox');
  if(!box.value.trim()){ showToast('Please type a reply first.','warning','fa-pencil'); return; }
  showToast('Reply sent successfully!','success','fa-paper-plane');
  const c = complaints.find(x=>x.id===id);
  if(c){ c.thread.push({ role:'agent', author:'Aryan K.', time:'Just now', text: box.value }); }
  box.value='';
}
window.sendReply = sendReply;

function quickResolve(id){
  const c = complaints.find(x=>x.id===id);
  if(!c) return;
  c.status='resolved'; c.sla='Met';
  showToast(`${id} marked as resolved!`,'success','fa-check-circle');
  renderKPIs(); renderAttentionList(); renderInbox(currentFilter);
  if(currentDetailId===id) openDetail(id);
}
window.quickResolve = quickResolve;

// ─── ANALYTICS ───────────────────────────────────────────────
function renderAnalyticsKPI(){
  const kpis = [
    { label:'Avg Resolution Time', value:'2.1h', note:'↓ 0.4h vs last week' },
    { label:'SLA Compliance', value:'84%', note:'↑ 6% improvement' },
    { label:'CSAT Score', value:'4.7/5', note:'Based on 142 reviews' },
    { label:'First Contact Resolution', value:'68%', note:'↑ 4% this month' },
  ];
  $('analyticsKpi').innerHTML = kpis.map(k=>`
    <div class="analytics-kpi">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value" style="font-size:1.8rem">${k.value}</div>
      <div style="font-size:0.75rem;color:var(--green);margin-top:4px">${k.note}</div>
    </div>`).join('');
}

function renderResolutionChart(){
  $('resolutionChart').innerHTML = `<div class="bar-chart-container">${WEEK_DAYS.map((d,i)=>`
    <div class="bar-col">
      <div class="bar-fill-wrap" style="height:120px;">
        <div class="bar-fill" style="height:0;background:linear-gradient(to top,#3B82F6,#93C5FD);border-radius:6px;" data-h="${RES_RATES[i]}%"></div>
      </div>
      <div class="bar-day">${d}</div>
    </div>`).join('')}</div>`;
  setTimeout(()=>{
    document.querySelectorAll('.bar-fill[data-h]').forEach(el=>{ el.style.height=el.dataset.h; });
  }, 300);
}

function renderCategoryDonut(){
  const cats = [
    { label:'Delivery', pct:40, color:'#EF4444' },
    { label:'Product Defect', pct:25, color:'#9333EA' },
    { label:'Billing', pct:20, color:'#EA580C' },
    { label:'Technical', pct:10, color:'#3B82F6' },
    { label:'Other', pct:5, color:'#16A34A' },
  ];
  $('categoryDonut').innerHTML = `<div class="donut-legend">${cats.map(c=>`
    <div class="donut-legend-item">
      <div class="donut-dot" style="background:${c.color}"></div>
      <span class="donut-legend-label">${c.label}</span>
      <span class="donut-legend-pct" style="color:${c.color}">${c.pct}%</span>
      <div style="flex:2;height:8px;background:var(--bg);border-radius:99px;overflow:hidden;">
        <div style="height:100%;background:${c.color};border-radius:99px;width:${c.pct*2.5}%"></div>
      </div>
    </div>`).join('')}</div>`;
}

function renderSLACompliance(){
  const rows=[{l:'Urgent',pct:72,c:'#DC2626'},{l:'High',pct:88,c:'#EA580C'},{l:'Medium',pct:94,c:'#3B82F6'},{l:'Low',pct:98,c:'#16A34A'}];
  $('slaCompliance').innerHTML = rows.map(r=>`
    <div class="sla-row">
      <div class="sla-row-label">${r.l}</div>
      <div class="sla-row-track"><div class="sla-row-fill" style="width:${r.pct}%;background:${r.c}"></div></div>
      <div class="sla-row-pct" style="color:${r.c}">${r.pct}%</div>
    </div>`).join('');
}

function renderChannelInflow(){
  const rows=[{l:'Email',v:512,c:'#3B82F6'},{l:'Live Chat',v:347,c:'#9333EA'},{l:'Twitter',v:218,c:'#EA580C'},{l:'Phone',v:130,c:'#16A34A'},{l:'Web Form',v:89,c:'#DC2626'}];
  const max=512;
  $('channelInflow').innerHTML = rows.map(r=>`
    <div class="sla-row">
      <div class="sla-row-label">${r.l}</div>
      <div class="sla-row-track"><div class="sla-row-fill" style="width:${(r.v/max)*100}%;background:${r.c}"></div></div>
      <div class="sla-row-pct" style="color:${r.c}">${r.v}</div>
    </div>`).join('');
}

// ─── AGENTS ──────────────────────────────────────────────────
function renderAgentPerf(){
  const badges={star:'ag-badge-star ⭐ Top Performer',good:'ag-badge-good ✅ Good',avg:'ag-badge-avg 📊 Average'};
  $('agentPerfGrid').innerHTML = AGENTS.map(a=>`
    <div class="agent-card">
      <div class="agent-card-header">
        <div class="ag-avatar" style="background:${a.color}">${a.initials}</div>
        <div>
          <div class="ag-name">${a.name}</div>
          <div class="ag-role">${a.role}</div>
          <span class="ag-badge ${badges[a.badge].split(' ')[0]}">${badges[a.badge].split(' ').slice(1).join(' ')}</span>
        </div>
      </div>
      ${[['Resolved Tickets',a.resolved],['Avg Resolution',a.avgTime],['Open Tickets',a.open],['Escalations',a.escalations]].map(([k,v])=>`
        <div class="ag-stat-row"><span class="ag-stat-label">${k}</span><span class="ag-stat-val" style="color:${k==='Escalations'&&v>2?'var(--red)':'inherit'}">${v}</span></div>`).join('')}
      <div style="margin-top:12px;">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;"><span>CSAT</span><strong>${a.csat}/5</strong></div>
        <div class="csat-mini-bar"><div class="csat-mini-fill" style="width:${(a.csat/5)*100}%"></div></div>
      </div>
    </div>`).join('');
}

// ─── SETTINGS ────────────────────────────────────────────────
function renderSettings(){
  const channels = ['Email','Live Chat','Twitter','Facebook','Web Form'];
  $('channelToggles').innerHTML = channels.map((c,i)=>`
    <div class="toggle-row">
      <span class="toggle-label">${c}</span>
      <div class="toggle-switch ${i<4?'on':''}" onclick="this.classList.toggle('on')"></div>
    </div>`).join('');

  const rules=[['Urgent','4 hours'],['High','8 hours'],['Medium','24 hours'],['Low','72 hours']];
  $('slaRulesList').innerHTML = rules.map(([p,h])=>`
    <div class="sla-rule-row">
      <span class="toggle-label">${p}</span>
      <div style="display:flex;align-items:center;gap:6px;">
        <input type="text" class="sla-hours-input" value="${h.split(' ')[0]}">
        <span style="font-size:0.8rem;color:var(--txt-muted)">hours</span>
      </div>
    </div>`).join('');

  const aiOpts=['Auto Categorization','Auto Sentiment Scan','AI Reply Suggestions','Auto Escalation','Duplicate Detection'];
  $('aiToggles').innerHTML = aiOpts.map(o=>`
    <div class="toggle-row"><span class="toggle-label">${o}</span><div class="toggle-switch on" onclick="this.classList.toggle('on')"></div></div>`).join('');

  const notifOpts=['SLA Breach Alerts','New Complaint Alert','Escalation Notify','Daily Summary Email'];
  $('notifToggles').innerHTML = notifOpts.map(o=>`
    <div class="toggle-row"><span class="toggle-label">${o}</span><div class="toggle-switch on" onclick="this.classList.toggle('on')"></div></div>`).join('');
}

// ─── AI COPILOT ──────────────────────────────────────────────
function runSentimentAnalysis(){
  const text = $('sentimentInput').value.trim();
  if(!text){ showToast('Please paste a message to analyze.','warning','fa-pencil'); return; }
  const neg = /angry|frustrated|terrible|worst|unacceptable|awful|disgusted|demand/i.test(text);
  const pos = /thank|great|love|amazing|happy|excellent|satisfied/i.test(text);
  const sentiment = neg?'😤 Highly Negative — Urgent':pos?'😊 Positive':'😐 Neutral';
  const priority = neg?'🔴 High Priority':'🟡 Medium Priority';
  $('sentimentResult').innerHTML = `<strong>Sentiment:</strong> ${sentiment}<br><strong>Priority:</strong> ${priority}<br><strong>Suggested action:</strong> ${neg?'Escalate and reply within 1 hour.':'Standard response within SLA.'}`;
  $('sentimentResult').style.display='block';
}
window.runSentimentAnalysis = runSentimentAnalysis;

function generateAIReply(){
  const ctx = $('replyContext').value;
  const replies = {
    delivery:"Dear Customer, I sincerely apologize for the delay with your order. I've escalated this to our logistics team and you'll receive a delivery update within 2 hours. As compensation, please enjoy 10% off your next order (Code: SORRY10).",
    billing:"Hi there! I've confirmed a billing error on your account. A full refund has been initiated and will reflect within 3-5 business days. Please accept our apologies for this inconvenience.",
    product:"I'm very sorry your product arrived damaged. I've immediately arranged a replacement shipped via express delivery at no cost to you. Expect it within 48 hours.",
    login:"Hi! I've sent a password reset link to your registered email. You should have access within 2 minutes. If you still face issues, please reply here and I'll assist further.",
    refund:"Your refund request has been approved! The amount will be credited to your original payment method within 5-7 business days.",
    generic:"Thank you for reaching out to us. I sincerely apologize for any inconvenience caused. Our team is actively looking into your issue and we will provide you with a full update within 24 hours.",
  };
  $('replyResult').innerHTML = `<i class="fa-solid fa-quote-left" style="opacity:.4;font-size:0.7rem"></i> ${replies[ctx]||replies.generic}`;
  $('replyResult').style.display='block';
  showToast('AI reply generated!','ai','fa-wand-magic-sparkles');
}
window.generateAIReply = generateAIReply;

function renderRootCauses(){
  $('rootCauseList').innerHTML = ROOT_CAUSES.map(r=>`
    <div class="root-cause-item"><i class="fa-solid fa-triangle-exclamation"></i><span>${r.text}</span></div>`).join('');
}

function renderTrendBars(){
  $('trendBars').innerHTML = TRENDS.map(t=>`
    <div class="trend-row">
      <div class="trend-label-row"><span>${t.label}</span><span>${t.pct}%</span></div>
      <div class="trend-track"><div class="trend-fill" style="width:0;background:${t.color}" data-w="${t.pct}%">${t.pct}%</div></div>
    </div>`).join('');
  setTimeout(()=>{ document.querySelectorAll('.trend-fill[data-w]').forEach(el=>el.style.width=el.dataset.w); }, 300);
}

function renderDuplicates(){
  $('duplicateList').innerHTML = DUPLICATES.map(d=>`
    <div class="dup-pair">
      <strong>${d.ids.join(' + ')}</strong>
      <div>${d.reason}</div>
    </div>`).join('');
}

function mergeDuplicates(){
  $('duplicateBanner').style.display='none';
  showToast('Duplicate tickets merged successfully!','success','fa-object-group');
}
window.mergeDuplicates = mergeDuplicates;

function renderNextActions(){
  $('nextActionList').innerHTML = NEXT_ACTIONS.map(a=>`
    <div class="next-action-item">
      <i class="fa-solid ${a.icon}" style="color:${a.color}"></i>
      <span>${a.text}</span>
    </div>`).join('');
}

// ─── SIMULATE NEW COMPLAINT ──────────────────────────────────
function simulateNewComplaint(){
  const newC = {
    id:`CMP-10${10+complaints.length}`, customer:'Ryan Adams', initials:'RA', color:'#0891B2',
    subject:'Product never arrived — 7 days overdue', channel:'Email', channelIcon:'fa-envelope',
    category:'Delivery Delay', sentiment:'negative', status:'urgent', sla:'Due in 30min',
    slaHours:1, elapsed:0.5, assignee:'Unassigned',
    thread:[{ role:'customer', author:'Ryan Adams', time:'Just now', text:'I ordered 7 days ago and my product has STILL not arrived. This is the worst service I have ever experienced!' }],
    aiContext:'High urgency. First contact on overdue order. Suggest: Immediate response with tracking details and compensation.',
    csatScore:null,
  };
  complaints.unshift(newC);
  renderKPIs(); renderAttentionList(); renderInbox(currentFilter);
  $('duplicateBanner').style.display='flex';
  showToast('New complaint received and AI categorized!','ai','fa-inbox');
  NOTIFICATIONS.unshift({ type:'urgent', icon:'fa-inbox', iconBg:'#FEF2F2', iconColor:'#DC2626', title:`New Urgent: ${newC.id}`, sub:`${newC.customer} — ${newC.subject}`, time:'Just now' });
  renderNotifications();
}
window.simulateNewComplaint = simulateNewComplaint;

// ─── INIT APP ────────────────────────────────────────────────
function initApp(){
  renderKPIs();
  renderAIPulse();
  renderAttentionList();
  renderChannelBreakdown();
  renderInbox('all');
  renderNotifications();
  renderAnalyticsKPI();
  renderResolutionChart();
  renderCategoryDonut();
  renderSLACompliance();
  renderChannelInflow();
  renderAgentPerf();
  renderSettings();
  renderRootCauses();
  renderTrendBars();
  renderDuplicates();
  renderNextActions();
  // animate channel bars on dashboard
  setTimeout(()=>{ document.querySelectorAll('.channel-bar-fill[data-w]').forEach(el=>el.style.width=el.dataset.w); }, 400);
}

// ─── BOOT ────────────────────────────────────────────────────
window.addEventListener('load', ()=>{
  setTimeout(()=>{
    const ls = $('loadingScreen');
    ls.classList.add('fade-out');
    setTimeout(()=>{ ls.style.display='none'; $('appShell').classList.add('visible'); initApp(); }, 500);
  }, 2400);

  // Auto-animate bar charts when analytics view opens
  document.querySelectorAll('.nav-link').forEach(l=>{
    l.addEventListener('click', ()=>{
      if(l.dataset.view==='view-analytics'){
        setTimeout(()=>{ document.querySelectorAll('.bar-fill[data-h]').forEach(el=>el.style.height=el.dataset.h); }, 400);
      }
    });
  });
});

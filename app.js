// One state object, one render(). Every click changes state, then redraws.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const RESEND_WAIT = 30;

const freshState = (mode) => ({
  mode,               // "today" or "new"
  page: "access",     // "settings" or "access"
  emails: [{ address: STUDENT.schoolEmail, primary: true, confirmed: true }],
  adding: false,
  draft: STUDENT.personalEmail,
  code: "",
  entering: null,     // address whose code box is open
  menu: null,         // address whose three-dot menu is open
  busy: false,
  error: "",
  success: null,
  resendAt: 0,
  messages: [],
  inboxOpen: false,
  looped: false,
});
let state = freshState("new");
let run = 0; // goes up on reset, so a slow reply from an old run is ignored

function set(changes, focusId) {
  Object.assign(state, changes);
  render();
  if (focusId && $(focusId)) $(focusId).focus();
}

function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("toast").classList.remove("show"), 2800);
}

/* ---------- Drawing ---------- */
function settingsPage() {
  return `<h1>Settings</h1><div class="cards">${SETTINGS.map(([title, text, paths]) => `
    <button type="button" class="card" data-action="${title === "Account access" ? "access" : "outside"}">
      ${icon(paths)}<span><b>${title}</b><small>${text}</small></span>${icon('<path d="m9 5 7 7-7 7"/>')}
    </button>`).join("")}</div>`;
}

function row(e) {
  const a = esc(e.address);
  const status = e.confirmed
    ? `<span class="state"><span class="dot ok"></span>Confirmed</span>`
    : `<span class="state"><span class="dot"></span><span>${state.mode === "new" ? "Check email for code" : "Check email to confirm"}</span></span>`;
  const enter = !e.confirmed && state.mode === "new" && state.entering !== e.address
    ? `<button type="button" class="link" data-action="enter" data-email="${a}">Enter code</button>` : "";
  const items = e.confirmed
    ? [["primary", "Set as primary email"], ["delete", "Delete"]]
    : [["resend", state.mode === "new" ? "Send a new code" : "Resend confirmation email"], ["delete", "Delete"]];
  const menu = e.primary ? "" : `
    <button type="button" class="dots" data-action="menu" data-email="${a}" aria-label="Options for ${a}" aria-expanded="${state.menu === e.address}">${icon('<path d="M12 5.5v.01M12 12v.01M12 18.5v.01"/>')}</button>
    ${state.menu === e.address ? `<div class="menu">${items.map(([act, label]) =>
      `<button type="button" data-action="${act}" data-email="${a}">${label}</button>`).join("")}</div>` : ""}`;
  return `<div class="row"><div class="addr"><span>${a}</span>${e.primary ? '<span class="tag">Primary</span>' : ""}</div>
    <div class="status">${status}${enter}</div><div class="opts">${menu}</div></div>`;
}

function errorLine() {
  return state.error ? `<p class="error" id="err" role="alert">${esc(state.error)}</p>` : "";
}

function codePanel() {
  const left = Math.ceil((state.resendAt - Date.now()) / 1000);
  return `<form class="panel" data-form="code" novalidate>
    <h3>Enter the code we sent</h3>
    <p>It went to <b>${esc(state.entering)}</b>. You can read it on any device and type it here. You won’t need to log in again.</p>
    <label for="code">6-digit code</label>
    <input id="code" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc(state.code)}" ${state.error ? 'aria-invalid="true" aria-describedby="err"' : ""} ${state.busy ? "disabled" : ""}>
    ${errorLine()}
    <div class="actions">
      <button class="primary" ${state.busy ? "disabled" : ""}>${state.busy ? "Checking…" : "Confirm email"}</button>
      <button type="button" class="ghost" data-action="later">Do this later</button>
    </div>
    <p class="fine">Code expires in 10 minutes.
      <button type="button" class="link" id="resend" data-action="resend" data-email="${esc(state.entering)}" ${left > 0 || state.busy ? "disabled" : ""}>${left > 0 ? `Send a new code in ${left}s` : "Send a new code"}</button></p>
  </form>`;
}

function addPanel() {
  return `<form class="panel" data-form="add" novalidate>
    <label for="email">Personal email</label>
    <input id="email" type="email" autocomplete="off" value="${esc(state.draft)}" ${state.error ? 'aria-invalid="true" aria-describedby="err"' : ""} ${state.busy ? "disabled" : ""}>
    ${errorLine()}
    <div class="actions">
      <button class="primary" ${state.busy ? "disabled" : ""}>${state.busy ? "Sending…" : state.mode === "new" ? "Send code" : "Add"}</button>
      <button type="button" class="ghost" data-action="cancel">Cancel</button>
    </div></form>`;
}

function accessPage() {
  let below = "";
  if (state.entering) below = codePanel();
  else if (state.adding) below = addPanel();
  else {
    const done = state.success && state.emails.find((e) => e.address === state.success);
    if (done) below = `<div class="panel good" role="status" tabindex="-1" id="success">
      <h3>Your email is confirmed</h3>
      <p>You can log in with <b>${esc(done.address)}</b>, even after your school login ends.</p>
      ${done.primary ? "<p>It’s also your primary email, so messages will go there.</p>"
        : `<div class="actions"><button type="button" class="primary" data-action="primary" data-email="${esc(done.address)}">Set as primary email</button>
           <button type="button" class="ghost" data-action="dismiss">Not now</button></div>`}</div>`;
    below += '<button type="button" class="primary add" data-action="add">Add email</button>';
  }
  return `<button type="button" class="back" data-action="settings">${icon('<path d="m15 5-7 7 7 7"/>')}Settings</button>
    <h1>Account access</h1>
    <section><h2>Emails</h2>
      <p class="lead">You can log in with any backup email you add here. If you’re a student, adding another email lets you keep access to Handshake after you graduate.</p>
      <div class="table"><div class="row head"><div>Emails</div><div>Status</div><div></div></div>${state.emails.map(row).join("")}</div>
      ${below}
    </section>
    <section><h2>Phone number</h2>
      <button type="button" class="ghost" data-action="outside">Add phone number</button></section>
    <section><h2>Reset password</h2>
      ${/* Drawn boxes, not real inputs, so nobody can type a password into a prototype. */
        ["Current password", "New password", "Confirm new password"].map((label) => `
        <div class="fakelabel">${label}</div><div class="fakefield">${icon(SETTINGS[2][2])}</div>
        ${label === "New password" ? '<small>8+ characters and a combo of letters, numbers, and special characters.</small>' : ""}`).join("")}
      <button type="button" class="ghost off" disabled>Save new password</button></section>`;
}

function message(m, newest) {
  const body = m.code
    ? `<p>Type this code on the page where you added your email:</p><p class="bigcode">${m.code}</p>
       <p class="fine">Expires in 10 minutes. Didn’t ask for this? You can ignore it.</p>
       ${newest ? `<button type="button" class="link" data-action="expire" data-email="${esc(m.to)}">Demo: make this code expire</button>` : ""}`
    : `<p>Confirm this email to start using it with Handshake.</p>
       <button type="button" class="primary small" data-action="loop">Confirm</button>`;
  return `<article class="mail"><b>${m.code ? "Your confirmation code" : "Confirm Your Email"}</b><small>To ${esc(m.to)}</small>${body}</article>`;
}

function inbox() {
  const n = state.messages.length;
  const loop = state.looped ? `<div class="loop" role="status"><b>What happened to me</b><ol>
      <li>The link sent me to my school’s login.</li><li>I logged in.</li><li>I ended up back in Handshake with the email still not confirmed.</li></ol>
      <button type="button" class="primary small" data-action="mode" data-mode="new">Try my version</button></div>` : "";
  return `<button type="button" class="inboxhead" data-action="inbox" aria-expanded="${state.inboxOpen}">
      <span><b>Demo inbox</b><small>Stands in for the student’s personal email</small></span>${n ? `<i>${n}</i>` : ""}</button>
    <div class="inboxbody">${loop}${n ? state.messages.map((m, i) => message(m, i === 0)).join("")
      : '<p class="empty">No messages yet. Add an email in Settings and it will show up here.</p>'}
    <button type="button" class="link" data-action="reset">Start over</button></div>`;
}

function render() {
  const active = document.activeElement && document.activeElement.id;
  document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
  $("main").innerHTML = state.page === "settings" ? settingsPage() : accessPage();
  $("inbox").innerHTML = inbox();
  $("inbox").classList.toggle("open", state.inboxOpen);
  if (active && $(active)) $(active).focus();
}

/* ---------- Actions ---------- */
function deliver(to, code) {
  const mail = { to, code: state.mode === "new" ? code : null };
  return { messages: [mail, ...state.messages], looped: false };
}

async function addEmail() {
  const email = state.draft.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return set({ error: "Enter an email like name@mail.example." }, "email");
  const started = run;
  set({ busy: true, error: "" });
  try {
    const code = await fakeApi.addEmail(email, state.emails.map((e) => e.address));
    if (started !== run) return;
    set({
      busy: false, adding: false, code: "", success: null,
      emails: [...state.emails, { address: email, primary: false, confirmed: false }],
      entering: state.mode === "new" ? email : null,
      resendAt: Date.now() + RESEND_WAIT * 1000,
      ...deliver(email, code),
    }, "code");
    if (state.mode === "today") toast("Confirmation email sent");
  } catch (e) { if (started === run) set({ busy: false, error: e.message }, "email"); }
}

async function verifyCode() {
  if (!/^\d{6}$/.test(state.code)) return set({ error: "Enter all 6 digits." }, "code");
  const started = run, email = state.entering;
  set({ busy: true, error: "" });
  try {
    await fakeApi.verify(email, state.code);
    if (started !== run) return;
    set({
      busy: false, entering: null, code: "", success: email, inboxOpen: false,
      emails: state.emails.map((e) => (e.address === email ? { ...e, confirmed: true } : e)),
    }, "success");
  } catch (e) { if (started === run) set({ busy: false, error: e.message }, "code"); }
}

async function resend(email) {
  if (Date.now() < state.resendAt) {
    set({ menu: null });
    return toast(`Wait ${Math.ceil((state.resendAt - Date.now()) / 1000)} seconds to send another`);
  }
  const started = run;
  set({ busy: true, menu: null, error: "" });
  const code = await fakeApi.resend(email);
  if (started !== run) return;
  set({ busy: false, code: "", adding: false, entering: state.mode === "new" ? email : null,
    resendAt: Date.now() + RESEND_WAIT * 1000, ...deliver(email, code) }, "code");
  toast(state.mode === "new" ? "New code sent" : "Confirmation email sent");
}

function restart(mode) { run += 1; fakeApi.reset(); state = freshState(mode); render(); window.scrollTo(0, 0); }

const actions = {
  mode: (d) => restart(d.mode),
  reset: () => restart(state.mode),
  settings: () => set({ page: "settings", menu: null }),
  access: () => set({ page: "access" }),
  outside: () => toast("Not part of this prototype"),
  add: () => set({ adding: true, error: "", success: null, draft: state.emails.length > 1 ? "" : STUDENT.personalEmail }, "email"),
  cancel: () => set({ adding: false, error: "" }),
  enter: (d) => set({ entering: d.email, adding: false, code: "", error: "" }, "code"),
  later: () => set({ entering: null, code: "", error: "" }),
  menu: (d) => set({ menu: state.menu === d.email ? null : d.email }),
  resend: (d) => resend(d.email),
  dismiss: () => set({ success: null }),
  primary: (d) => {
    set({ menu: null, emails: state.emails.map((e) => ({ ...e, primary: e.address === d.email })).sort((a, b) => b.primary - a.primary) });
    toast("Primary email updated");
  },
  delete: (d) => set({ menu: null, error: "", entering: state.entering === d.email ? null : state.entering,
    success: state.success === d.email ? null : state.success, emails: state.emails.filter((e) => e.address !== d.email) }),
  inbox: () => set({ inboxOpen: !state.inboxOpen }),
  expire: (d) => { fakeApi.expire(d.email); toast("Code expired. Try entering it."); },
  loop: () => set({ looped: true }),
};

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) { if (!state.busy || ["mode", "reset", "inbox"].includes(button.dataset.action)) actions[button.dataset.action](button.dataset); }
  else if (state.menu) set({ menu: null });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.menu) set({ menu: null }); });
document.addEventListener("input", (event) => {
  if (event.target.id === "email") state.draft = event.target.value;
  if (event.target.id === "code") state.code = event.target.value = event.target.value.replace(/\D/g, "");
});
document.addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.busy) return;
  event.target.dataset.form === "add" ? addEmail() : verifyCode();
});

// Update only the countdown text, so typing is never interrupted.
setInterval(() => {
  const b = $("resend");
  if (!b || state.busy) return;
  const left = Math.ceil((state.resendAt - Date.now()) / 1000);
  b.disabled = left > 0;
  b.textContent = left > 0 ? `Send a new code in ${left}s` : "Send a new code";
}, 500);

$("nav").innerHTML = `<div class="word">Handshake</div>` + NAV.map((group) =>
  `<div class="group">${group.map((item) => `<button type="button" class="${item.phone ? "" : "wide"}" data-action="outside" aria-label="${item.label}">${icon(item.icon)}<span>${item.label}</span>${item.tag ? `<em>${item.tag}</em>` : ""}</button>`).join("")}</div>`).join("");
$("avatar").textContent = STUDENT.initials;
render();

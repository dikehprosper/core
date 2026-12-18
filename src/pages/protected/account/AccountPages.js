import React, {useEffect, useRef, useState} from "react";
import {useSelector} from "react-redux";
import {
  CheckCircle2,
  Circle,
  Laptop,
  Smartphone,
  LogIn,
  ShieldCheck,
  User,
  KeyRound,
} from "lucide-react";
import {useTheme} from "../../../context/ThemeContext";
import "../protected/dashboard/dashboard.css";

const Page = ({title, sub, children}) => (
  <div className='dash'>
    <div className='dash-in'>
      <div className='ph rise' style={{"--i": 0}}>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      {children}
    </div>
  </div>
);
const Field = ({label, ...p}) => (
  <label className='field'>
    <span>{label}</span>
    <input className='inp' {...p} />
  </label>
);
const Switch = ({on, set, label}) => (
  <button
    role='switch'
    aria-checked={on}
    aria-label={label}
    className='switch'
    onClick={() => set(!on)}
  />
);
const Row = ({t, d, children}) => (
  <div className='row'>
    <div>
      <b>{t}</b>
      <p>{d}</p>
    </div>
    {children}
  </div>
);
const useUser = () => {
  const {userData: u} = useSelector((s) => s.client);
  return {
    first: u?.firstName || u?.first_name || "",
    last: u?.lastName || u?.last_name || "",
    email: u?.email || "",
  };
};

export function Profile() {
  const u = useUser();
  const [f, setF] = useState({first: u.first, last: u.last, phone: ""});
  const [saved, setSaved] = useState(false);
  const set = (k) => (e) => {
    setF({...f, [k]: e.target.value});
    setSaved(false);
  };
  const done = [!!f.first, !!f.last, !!u.email, !!f.phone];
  const pct = Math.round((done.filter(Boolean).length / done.length) * 100);
  const init = ((f.first || u.email || "U")[0] || "U").toUpperCase();
  return (
    <Page title='Profile' sub='Manage your personal details'>
      <div className='split'>
        <section className='card rise' style={{"--i": 1}}>
          <div className='who'>
            <div className='avatar'>{init}</div>
            <div>
              <b>{[f.first, f.last].join(" ").trim() || "Your name"}</b>
              <p>{u.email || "you@example.com"}</p>
            </div>
          </div>
          <div className='cols'>
            <Field label='First name' value={f.first} onChange={set("first")} />
            <Field label='Last name' value={f.last} onChange={set("last")} />
          </div>
          <Field label='Email' value={u.email} disabled readOnly />
          <Field
            label='Phone number'
            placeholder='+234'
            value={f.phone}
            onChange={set("phone")}
          />
          <button className='btn btn-pri' onClick={() => setSaved(true)}>
            Save changes
          </button>
          {saved && (
            <span className='saved'>
              <CheckCircle2 size={16} />
              Saved
            </span>
          )}
        </section>
        <section className='card rise' style={{"--i": 2}}>
          <h2 className='sec-title'>
            Profile strength <span>{pct}%</span>
          </h2>
          <div className='meter' style={{margin: "0 0 12px"}}>
            <i style={{background: "var(--accent)", flex: pct / 100 + 0.001}} />
            <i style={{flex: 1 - pct / 100 + 0.001}} />
          </div>
          <ul className='check'>
            {["First name", "Last name", "Email verified", "Phone number"].map(
              (l, i) => (
                <li key={l} className={done[i] ? "ok" : ""}>
                  {done[i] ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  {l}
                </li>
              ),
            )}
          </ul>
        </section>
      </div>
    </Page>
  );
}

export function Security() {
  const [pw, setPw] = useState("");
  const [two, setTwo] = useState(false);
  const score = [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) =>
    r.test(pw),
  ).length;
  const col = ["var(--line)", "#ef4444", "#f59e0b", "#3b82f6", "#16a34a"][
    score
  ];
  const sessions = [
    {i: Laptop, n: "This device", d: "Lagos, NG \u00b7 Active now", cur: true},
    {i: Smartphone, n: "iPhone", d: "Lagos, NG \u00b7 2 days ago"},
  ];
  return (
    <Page title='Security' sub='Keep your account safe'>
      <div className='split'>
        <section className='card rise' style={{"--i": 1}}>
          <h2 className='sec-title'>Change password</h2>
          <Field label='Current password' type='password' />
          <Field
            label='New password'
            type='password'
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
          <div className='meter'>
            {[1, 2, 3, 4].map((n) => (
              <i key={n} style={{background: n <= score ? col : undefined}} />
            ))}
          </div>
          <button
            className='btn btn-pri'
            disabled={score < 3}
            style={{opacity: score < 3 ? 0.5 : 1}}
          >
            Update password
          </button>
        </section>
        <section className='card rise' style={{"--i": 2}}>
          <h2 className='sec-title'>Protection</h2>
          <Row t='Two-factor authentication' d='Extra code when signing in'>
            <Switch on={two} set={setTwo} label='Two-factor' />
          </Row>
          <Row t='Sign-in alerts' d='Email me about new devices'>
            <Switch on set={() => {}} label='Alerts' />
          </Row>
        </section>
      </div>
      <section className='card rise' style={{"--i": 3, marginTop: 16}}>
        <h2 className='sec-title'>Active sessions</h2>
        {sessions.map((s) => (
          <Row
            key={s.n}
            t={
              <>
                <s.i size={15} style={{verticalAlign: -2, marginRight: 8}} />
                {s.n}
                {s.cur && <span className='badge'>Current</span>}
              </>
            }
            d={s.d}
          >
            {!s.cur && <button className='btn btn-out'>Sign out</button>}
          </Row>
        ))}
      </section>
    </Page>
  );
}

export function Settings() {
  const {theme, setThemeMode} = useTheme() || {};
  const modes = ["light", "dark", "system"];
  const [n, setN] = useState({email: true, product: false, tips: true});
  return (
    <Page title='Settings' sub='Make the workspace yours'>
      <div className='split'>
        <section className='card rise' style={{"--i": 1}}>
          <h2 className='sec-title'>Appearance</h2>
          <div className='seg'>
            <i
              style={{
                transform: `translateX(${Math.max(0, modes.indexOf(theme)) * 100}%)`,
              }}
            />
            {modes.map((m) => (
              <button
                key={m}
                onClick={() => setThemeMode?.(m)}
                style={{textTransform: "capitalize"}}
              >
                {m}
              </button>
            ))}
          </div>
          <h2 className='sec-title' style={{marginTop: 26}}>
            Notifications
          </h2>
          {[
            ["email", "Email updates", "Account and security messages"],
            ["product", "Product news", "New features and releases"],
            ["tips", "Tips", "Short guides to get more done"],
          ].map(([k, t, d]) => (
            <Row key={k} t={t} d={d}>
              <Switch on={n[k]} set={(v) => setN({...n, [k]: v})} label={t} />
            </Row>
          ))}
        </section>
        <section className='card danger rise' style={{"--i": 2}}>
          <h2 className='sec-title'>Danger zone</h2>
          <p style={{color: "var(--mute)", fontSize: 14}}>
            Deleting your account removes your data permanently. This can't be
            undone.
          </p>
          <button className='btn btn-red'>Delete account</button>
        </section>
      </div>
    </Page>
  );
}

const events = [
  {t: "Signed in", d: "Today, 09:12", k: "Sign-ins", i: LogIn},
  {t: "Password changed", d: "Yesterday", k: "Security", i: KeyRound},
  {t: "Profile updated", d: "2 days ago", k: "Profile", i: User},
  {t: "Two-factor enabled", d: "Last week", k: "Security", i: ShieldCheck},
  {t: "Signed in", d: "Last week", k: "Sign-ins", i: LogIn},
];
export function ActivityPage() {
  const tabs = ["All", "Sign-ins", "Security", "Profile"];
  const [tab, setTab] = useState("All");
  const [busy, setBusy] = useState(false);
  const bar = useRef({});
  const [pos, setPos] = useState({l: 0, w: 0});
  useEffect(() => {
    const b = bar.current[tab];
    if (b) setPos({l: b.offsetLeft, w: b.offsetWidth});
    setBusy(true);
    const t = setTimeout(() => setBusy(false), 450);
    return () => clearTimeout(t);
  }, [tab]);
  const list = events.filter((e) => tab === "All" || e.k === tab);
  return (
    <Page title='Activity' sub='Everything that happened on your account'>
      <div className='tabs rise' style={{"--i": 1}} role='tablist'>
        {tabs.map((t) => (
          <button
            key={t}
            ref={(el) => (bar.current[t] = el)}
            role='tab'
            aria-selected={t === tab}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
        <i style={{left: pos.l, width: pos.w}} />
      </div>
      <section className='card' style={{marginTop: 16}}>
        {busy ? (
          [0, 1, 2].map((i) => (
            <div
              key={i}
              className='sk'
              style={{height: 48, margin: "10px 0"}}
            />
          ))
        ) : (
          <ul className='act'>
            {list.map((e, i) => (
              <li key={i} className='rise' style={{"--i": i}}>
                <span className='dot'>
                  <e.i size={16} />
                </span>
                <div>
                  <b>{e.t}</b>
                  <p>{e.d}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Page>
  );
}

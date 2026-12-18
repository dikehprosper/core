import React, {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {
  ShieldCheck,
  User,
  Settings,
  LifeBuoy,
  Activity,
  Clock,
  Sparkles,
  ArrowUpRight,
  LogIn,
  BadgeCheck,
} from "lucide-react";
import "./dashboard.css";

/** Counts up to `to` once mounted (subtle, respects reduced motion via CSS-less JS check). */
const useCountUp = (to, ms = 900) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return setV(to);
    let raf, t0;
    const step = (t) => {
      t0 = t0 ?? t;
      const p = Math.min((t - t0) / ms, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return v;
};
const Num = ({to, suffix = ""}) => (
  <>
    {useCountUp(to)}
    {suffix}
  </>
);
const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

const ProgressRing = ({pct}) => {
  const C = 2 * Math.PI * 26;
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className='ring'>
      <svg width='60' height='60' viewBox='0 0 60 60'>
        <circle className='bg' cx='30' cy='30' r='26' />
        <circle
          className='fg'
          cx='30'
          cy='30'
          r='26'
          strokeDasharray={C}
          strokeDashoffset={on ? C * (1 - pct / 100) : C}
        />
      </svg>
      <span>{pct}%</span>
    </div>
  );
};

// Placeholder data: swap for real queries (e.g. userApi hooks) when the backend is ready.
const activity = [
  {icon: LogIn, t: "Signed in", d: "Just now \u00b7 This device"},
  {icon: BadgeCheck, t: "Email verified", d: "Today"},
  {icon: User, t: "Profile created", d: "Yesterday"},
];
const actions = [
  {icon: User, l: "Profile"},
  {icon: Settings, l: "Settings"},
  {icon: ShieldCheck, l: "Security"},
  {icon: LifeBuoy, l: "Help"},
];

export default function Dashboard() {
  const {userData} = useSelector((s) => s.client);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);
  const name =
    userData?.firstName ||
    userData?.first_name ||
    userData?.name?.split(" ")[0] ||
    userData?.email?.split("@")[0] ||
    "there";
  if (loading) return <Skeleton />;
  const stats = [
    {icon: ShieldCheck, l: "Account status", v: <>Active</>},
    {icon: Activity, l: "Active sessions", v: <Num to={1} />},
    {icon: Clock, l: "Days with us", v: <Num to={1} />},
  ];
  return (
    <div className='dash'>
      <div className='dash-in'>
        <section className='hero rise' style={{"--i": 0}}>
          <span className='live'>
            <i />
            All systems normal
          </span>
          <h1>
            {greeting()}, {name}{" "}
            <Sparkles size={24} style={{verticalAlign: "-3px"}} />
          </h1>
          <p>Welcome to your workspace</p>
          <div className='hero-actions'>
            <button className='btn btn-light'>
              Complete profile <ArrowUpRight size={16} />
            </button>
            <button className='btn btn-ghost'>Account settings</button>
          </div>
        </section>

        <div className='grid g4'>
          {stats.map((s, i) => (
            <div key={s.l} className='card stat rise' style={{"--i": i + 1}}>
              <div>
                <small>{s.l}</small>
                <b>{s.v}</b>
              </div>
              <span className='ico'>
                <s.icon size={20} />
              </span>
            </div>
          ))}
          <div className='card stat rise' style={{"--i": 4}}>
            <div>
              <small>Profile completion</small>
              <b>
                <Num to={60} suffix='%' />
              </b>
            </div>
            <ProgressRing pct={60} />
          </div>
        </div>

        <div className='grid g2'>
          <section className='card rise' style={{"--i": 5}}>
            <h2 className='sec-title'>
              Recent activity <a href='#all'>View all</a>
            </h2>
            <ul className='act'>
              {activity.map((a) => (
                <li key={a.t}>
                  <span className='dot'>
                    <a.icon size={16} />
                  </span>
                  <div>
                    <b>{a.t}</b>
                    <p>{a.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className='card rise' style={{"--i": 6}}>
            <h2 className='sec-title'>Quick actions</h2>
            <div className='qa'>
              {actions.map((a) => (
                <button key={a.l}>
                  <a.icon size={20} />
                  {a.l}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const Skeleton = () => (
  <div className='dash' aria-busy='true'>
    <div className='dash-in'>
      <div className='sk' style={{height: 170, borderRadius: 20}} />
      <div className='grid g4'>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className='sk' style={{height: 92}} />
        ))}
      </div>
      <div className='grid g2'>
        <div className='sk' style={{height: 240}} />
        <div className='sk' style={{height: 240}} />
      </div>
    </div>
  </div>
);

import { useEffect, useRef, useState } from "react";
import { KeyRound, LogIn, ShieldCheck, User } from "lucide-react";
import { AccountPage } from "./AccountPage";

const events = [
  { title: "Signed in", date: "Today, 09:12", category: "Sign-ins", icon: LogIn },
  { title: "Password changed", date: "Yesterday", category: "Security", icon: KeyRound },
  { title: "Profile updated", date: "2 days ago", category: "Profile", icon: User },
  { title: "Two-factor enabled", date: "Last week", category: "Security", icon: ShieldCheck },
  { title: "Signed in", date: "Last week", category: "Sign-ins", icon: LogIn },
];

export default function ActivityPage() {
  const tabs = ["All", "Sign-ins", "Security", "Profile"];
  const [tab, setTab] = useState("All");
  const [busy, setBusy] = useState(false);
  const tabRefs = useRef({});
  const [position, setPosition] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const activeTab = tabRefs.current[tab];
    if (activeTab) {
      setPosition({ left: activeTab.offsetLeft, width: activeTab.offsetWidth });
    }
    setBusy(true);
    const timeout = setTimeout(() => setBusy(false), 450);
    return () => clearTimeout(timeout);
  }, [tab]);

  const filteredEvents = events.filter(
    (event) => tab === "All" || event.category === tab,
  );

  return (
    <AccountPage
      title="Activity"
      sub="Everything that happened on your account"
    >
      <div className="tabs rise" style={{ "--i": 1 }} role="tablist">
        {tabs.map((label) => (
          <button
            key={label}
            ref={(element) => {
              tabRefs.current[label] = element;
            }}
            role="tab"
            aria-selected={label === tab}
            onClick={() => setTab(label)}
          >
            {label}
          </button>
        ))}
        <i style={{ left: position.left, width: position.width }} />
      </div>
      <section className="card" style={{ marginTop: 16 }}>
        {busy ? (
          [0, 1, 2].map((index) => (
            <div
              key={index}
              className="sk"
              style={{ height: 48, margin: "10px 0" }}
            />
          ))
        ) : (
          <ul className="act">
            {filteredEvents.map((event, index) => (
              <li key={`${event.title}-${event.date}`} className="rise" style={{ "--i": index }}>
                <span className="dot">
                  <event.icon size={16} />
                </span>
                <div>
                  <b>{event.title}</b>
                  <p>{event.date}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AccountPage>
  );
}

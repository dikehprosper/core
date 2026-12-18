import { useState } from "react";
import { Laptop, Smartphone } from "lucide-react";
import { AccountPage, Field, Row, Switch } from "./AccountPage";

export default function Security() {
  const [password, setPassword] = useState("");
  const [twoFactor, setTwoFactor] = useState(false);
  const score = [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((rule) =>
    rule.test(password),
  ).length;
  const color = ["var(--line)", "#ef4444", "#f59e0b", "#3b82f6", "#16a34a"][
    score
  ];
  const sessions = [
    { icon: Laptop, name: "This device", description: "Lagos, NG · Active now", current: true },
    { icon: Smartphone, name: "iPhone", description: "Lagos, NG · 2 days ago" },
  ];

  return (
    <AccountPage title="Security" sub="Keep your account safe">
      <div className="split">
        <section className="card rise" style={{ "--i": 1 }}>
          <h2 className="sec-title">Change password</h2>
          <Field label="Current password" type="password" />
          <Field
            label="New password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <div className="meter">
            {[1, 2, 3, 4].map((level) => (
              <i
                key={level}
                style={{ background: level <= score ? color : undefined }}
              />
            ))}
          </div>
          <button
            className="btn btn-pri"
            disabled={score < 3}
            style={{ opacity: score < 3 ? 0.5 : 1 }}
          >
            Update password
          </button>
        </section>
        <section className="card rise" style={{ "--i": 2 }}>
          <h2 className="sec-title">Protection</h2>
          <Row t="Two-factor authentication" d="Extra code when signing in">
            <Switch
              on={twoFactor}
              set={setTwoFactor}
              label="Two-factor"
            />
          </Row>
          <Row t="Sign-in alerts" d="Email me about new devices">
            <Switch on set={() => {}} label="Alerts" />
          </Row>
        </section>
      </div>
      <section className="card rise" style={{ "--i": 3, marginTop: 16 }}>
        <h2 className="sec-title">Active sessions</h2>
        {sessions.map((session) => (
          <Row
            key={session.name}
            t={
              <>
                <session.icon
                  size={15}
                  style={{ verticalAlign: -2, marginRight: 8 }}
                />
                {session.name}
                {session.current && <span className="badge">Current</span>}
              </>
            }
            d={session.description}
          >
            {!session.current && <button className="btn btn-out">Sign out</button>}
          </Row>
        ))}
      </section>
    </AccountPage>
  );
}

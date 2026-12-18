import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { AccountPage, Field, useUser } from "./AccountPage";

export default function Profile() {
  const user = useUser();
  const [form, setForm] = useState({
    first: user.first,
    last: user.last,
    phone: "",
  });
  const [saved, setSaved] = useState(false);
  const update = (key) => (event) => {
    setForm({ ...form, [key]: event.target.value });
    setSaved(false);
  };
  const completed = [!!form.first, !!form.last, !!user.email, !!form.phone];
  const percentage = Math.round(
    (completed.filter(Boolean).length / completed.length) * 100,
  );
  const initial = ((form.first || user.email || "U")[0] || "U").toUpperCase();

  return (
    <AccountPage title="Profile" sub="Manage your personal details">
      <div className="split">
        <section className="card rise" style={{ "--i": 1 }}>
          <div className="who">
            <div className="avatar">{initial}</div>
            <div>
              <b>{[form.first, form.last].join(" ").trim() || "Your name"}</b>
              <p>{user.email || "you@example.com"}</p>
            </div>
          </div>
          <div className="cols">
            <Field label="First name" value={form.first} onChange={update("first")} />
            <Field label="Last name" value={form.last} onChange={update("last")} />
          </div>
          <Field label="Email" value={user.email} disabled readOnly />
          <Field
            label="Phone number"
            placeholder="+234"
            value={form.phone}
            onChange={update("phone")}
          />
          <button className="btn btn-pri" onClick={() => setSaved(true)}>
            Save changes
          </button>
          {saved && (
            <span className="saved">
              <CheckCircle2 size={16} />
              Saved
            </span>
          )}
        </section>
        <section className="card rise" style={{ "--i": 2 }}>
          <h2 className="sec-title">
            Profile strength <span>{percentage}%</span>
          </h2>
          <div className="meter" style={{ margin: "0 0 12px" }}>
            <i
              style={{
                background: "var(--accent)",
                flex: percentage / 100 + 0.001,
              }}
            />
            <i style={{ flex: 1 - percentage / 100 + 0.001 }} />
          </div>
          <ul className="check">
            {["First name", "Last name", "Email verified", "Phone number"].map(
              (label, index) => (
                <li key={label} className={completed[index] ? "ok" : ""}>
                  {completed[index] ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <Circle size={18} />
                  )}
                  {label}
                </li>
              ),
            )}
          </ul>
        </section>
      </div>
    </AccountPage>
  );
}

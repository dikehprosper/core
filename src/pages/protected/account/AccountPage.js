import { useSelector } from "react-redux";
import "../dashboard/dashboard.css";
import "./account.css";

export function AccountPage({ title, sub, children }) {
  return (
    <div className="dash">
      <div className="dash-in">
        <div className="ph rise" style={{ "--i": 0 }}>
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input className="inp" {...props} />
    </label>
  );
}

export function Switch({ on, set, label }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      className="switch"
      onClick={() => set(!on)}
    />
  );
}

export function Row({ t, d, children }) {
  return (
    <div className="row">
      <div>
        <b>{t}</b>
        <p>{d}</p>
      </div>
      {children}
    </div>
  );
}

export function useUser() {
  const { userData } = useSelector((state) => state.client);
  return {
    first: userData?.firstName || userData?.first_name || "",
    last: userData?.lastName || userData?.last_name || "",
    email: userData?.email || "",
  };
}

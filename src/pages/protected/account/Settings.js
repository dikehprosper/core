import { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { AccountPage, Row, Switch } from "./AccountPage";

export default function Settings() {
  const { theme, setThemeMode } = useTheme() || {};
  const modes = ["light", "dark", "system"];
  const [notifications, setNotifications] = useState({
    email: true,
    product: false,
    tips: true,
  });

  return (
    <AccountPage title="Settings" sub="Make the workspace yours">
      <div className="split">
        <section className="card rise" style={{ "--i": 1 }}>
          <h2 className="sec-title">Appearance</h2>
          <div className="seg">
            <i
              style={{
                transform: `translateX(${Math.max(0, modes.indexOf(theme)) * 100}%)`,
              }}
            />
            {modes.map((mode) => (
              <button
                key={mode}
                onClick={() => setThemeMode?.(mode)}
                style={{ textTransform: "capitalize" }}
              >
                {mode}
              </button>
            ))}
          </div>
          <h2 className="sec-title" style={{ marginTop: 26 }}>
            Notifications
          </h2>
          {[
            ["email", "Email updates", "Account and security messages"],
            ["product", "Product news", "New features and releases"],
            ["tips", "Tips", "Short guides to get more done"],
          ].map(([key, title, description]) => (
            <Row key={key} t={title} d={description}>
              <Switch
                on={notifications[key]}
                set={(value) =>
                  setNotifications({ ...notifications, [key]: value })
                }
                label={title}
              />
            </Row>
          ))}
        </section>
        <section className="card danger rise" style={{ "--i": 2 }}>
          <h2 className="sec-title">Danger zone</h2>
          <p style={{ color: "var(--mute)", fontSize: 14 }}>
            Deleting your account removes your data permanently. This can't be
            undone.
          </p>
          <button className="btn btn-red">Delete account</button>
        </section>
      </div>
    </AccountPage>
  );
}

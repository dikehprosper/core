import {useEffect, useState} from "react";
import {useDispatch} from "react-redux";
import {updateClientData} from "../redux/features/client";
// DEV ONLY: with REACT_APP_PREVIEW=true you are "logged in" as a demo user (no backend needed).
export const PREVIEW = process.env.REACT_APP_PREVIEW === "true";
const DEMO = {firstName: "Ada", lastName: "Obi", email: "ada@example.com"};
export default function PreviewGate({children}) {
  const dispatch = useDispatch();
  const [ready, setReady] = useState(!PREVIEW);
  useEffect(() => {
    if (!PREVIEW) return;
    localStorage.setItem("Tkn", "preview");
    dispatch(updateClientData({userData: DEMO, isAuthChecked: true}));
    setReady(true);
  }, [dispatch]);
  return ready ? children : null;
}

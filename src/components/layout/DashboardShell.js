import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { googleLogout } from "@react-oauth/google";
import { clearClientData } from "../../redux/features/client";
import { userApi } from "../../redux/services/queries";
import "./shell.css";

export default function DashboardShell() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signOut = () => {
    localStorage.removeItem("Tkn");
    dispatch(clearClientData());
    dispatch(userApi.util.resetApiState());
    googleLogout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="logged-in-screen">
      <p role="status">You are logged in.</p>
      <button type="button" onClick={signOut}>
        Sign out
      </button>
    </main>
  );
}

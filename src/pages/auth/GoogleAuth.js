import { useGoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { useAuthWithGoogleMutation } from "../../redux/services/auth";
import { establishAuthSession } from "../../redux/services/authSession";

export default function useGoogleAuth(onSuccessRedirect, setError) {
    const dispatch = useDispatch();
    const [doAuthWithGoogle, { isLoading }] = useAuthWithGoogleMutation();
    const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID?.trim();
    const isConfigured = Boolean(clientId && clientId !== "YOUR_GOOGLE_CLIENT_ID_HERE");

    const googleLogin = useGoogleLogin({
        flow: 'auth-code', 
        onSuccess: async (codeResponse) => {
            try {
                const result = await doAuthWithGoogle({
                    googleAuthcode: codeResponse.code
                }).unwrap();

                await establishAuthSession(result?.accessToken, dispatch);
                onSuccessRedirect();
            } catch (error) {
                console.error("Google login error:", error);
                setError?.(error?.data?.message || "Google login failed. Please try again.");
            }
        },

        onError: (error) => {
            console.error("Google OAuth error:", error);
            setError?.("Google login failed. Please try again.");
        },
    });

    const startGoogleLogin = (...args) => {
        if (!isConfigured) {
            setError?.("Google sign-in isn't configured yet. Please contact the site administrator.");
            return;
        }

        googleLogin(...args);
    };

    return { googleLogin: startGoogleLogin, isLoading };
}


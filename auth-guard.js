import { supabase } from "./supabase-client.js";

async function protectPage() {
    try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            console.error("Session error:", error.message);
            window.location.replace("./login.html");
            return;
        }

        if (!data.session) {
            window.location.replace("./login.html");
            return;
        }

        console.log("User authenticated:", data.session.user.email);

    } catch (error) {
        console.error("Authentication failed:", error);
        window.location.replace("./login.html");
    }
}

protectPage();
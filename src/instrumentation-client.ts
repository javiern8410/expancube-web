import { initBotId } from "botid/client/core";

// Vercel BotID: an invisible challenge for the contact form. The form is a
// Server Action, which posts to the page it lives on (the home page).
initBotId({
  protect: [{ path: "/", method: "POST" }],
});

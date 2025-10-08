import config from "@/config"
import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, multiSessionClient, passkeyClient } from "better-auth/client/plugins"
import { toast } from "sonner";
import { auth } from "./auth";

export const authClient = createAuthClient({
    baseURL: config.BASE_URL,
    plugins: [
        passkeyClient(),
        multiSessionClient(),
        inferAdditionalFields<typeof auth>()
    ],
    fetchOptions: {
        onError(e) {
            if (e.error.status === 429) {
                toast.error("Too many requests. Please try again later.");
            }
        },
    },
})
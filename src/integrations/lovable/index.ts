
import { supabase } from "../supabase/client";


type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

export const lovable = {
  auth: {
    signInWithOAuth: async (provider: "google" | "apple" | "azure", opts?: SignInOptions) => {
      const result = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: opts?.redirect_uri,
          queryParams: opts?.extraParams,
        },
      });

      if (result.error) {
        return { error: result.error };
      }

      // For OAuth, typically redirect to the URL
      if (result.data?.url) {
        window.location.href = result.data.url;
        return { redirected: true };
      }

      return { error: new Error("No URL returned for OAuth") };
    },
  },
};

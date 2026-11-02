# Private family Local Qwen bridge

This bridge is staged but **not active**. It keeps Ollama on Boda's laptop and
shares only a small Guide endpoint through Tailscale Serve. It never uses
Tailscale Funnel, never opens Ollama itself to the internet, and listens only
on `127.0.0.1`.

## Activation checklist

1. Create a private `.env.local-qwen` file from `local-qwen-bridge.env.example`.
   Add Boda and any family email addresses explicitly approved for Local Qwen.
2. Start the local bridge with Node while Ollama is running.
3. After reviewing the bridge locally, configure **Tailscale Serve** (not Funnel)
   to proxy the bridge. Tailscale Serve provides the authenticated
   `Tailscale-User-Login` header checked by the bridge.
4. Add the private Serve URL to the hosted SvobodeX runtime configuration and
   test one family device at a time.
5. Keep Terra as a separate online choice and verify the AI-off fallback.

Do not run activation commands or set the hosted runtime URL until Boda has
explicitly approved the network activation and family email allowlist.

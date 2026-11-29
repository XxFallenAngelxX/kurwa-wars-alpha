# Living VIP dialogue

The static build uses an event-driven, localized dialogue director. It observes critical streaks, evasion, signature abilities, HP pressure, phase changes and rematches. Per-profile VIP records retain attempts, wins, losses and last outcome; the in-battle history is bounded. No external request on GitHub Pages.

## Optional real LLM (local development)
The existing `npm run dev` server binds to loopback. Set server-side environment variables before starting it:

- KW_LLM_URL: full chat-completions URL of your chosen OpenAI-compatible provider (local or hosted)
- KW_LLM_MODEL: model identifier supported by that provider
- KW_LLM_KEY: optional provider key, server-side only
- KW_LLM_HOURLY_LIMIT: optional cap, default 20 requests/hour, max 60

On each VIP encounter the local browser prefetches conditional dialogue lines asynchronously. The combat never waits. No API key, profile name, save contents, account data, chat log or free text is sent. Missing configuration, timeout, provider failures and invalid JSON fall back to local dialogues. Do not expose the development server publicly; a public deployment requires an authenticated rate-limited backend and explicit configuration. GitHub Pages cannot execute this endpoint. The original dialogue is newly written, not canonical quotations.

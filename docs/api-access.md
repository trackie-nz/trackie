# Connecting other tools (API access)

Trackie works with tools built on the official
[Actual Budget API](https://actualbudget.org/docs/api/) (`@actual-app/api`) -
for example [actual-mcp](https://github.com/s-stefanov/actual-mcp), which lets
an AI assistant read and analyse your budget. This page explains how to connect
such a tool to your Trackie account, and what to know before you do.

These tools normally sign in with a server URL and a password. Trackie has no
passwords - you sign in with a one-time email code - so instead you create an
**API key** for your budget and give the tool that. API keys are a standard
Actual Budget feature; Trackie adds nothing of its own here.

## Create a key

1. Sign in at [app.trackie.nz](https://app.trackie.nz) and open your budget.
2. Go to **Settings > General > Security > API keys** and select **Add key**.
3. Give the key a name (for example the tool it is for) and select
   **Create key**.
4. Copy the key straight away. It is shown once and cannot be recovered - if
   you lose it, revoke it and create another.

Leave **Allow bank sync using shared connections** off unless the tool needs
to trigger a bank sync itself. With it on, the tool can pull new transactions
through your own Akahu connection.

## Configure your tool

Pass the key as the tool's **session token**, not as a password:

```
ACTUAL_SERVER_URL=https://app.trackie.nz
ACTUAL_SESSION_TOKEN=<your API key>
```

`ACTUAL_SESSION_TOKEN` is the setting actual-mcp and the official `actual` CLI
use. A tool written directly against `@actual-app/api` passes the key as
`sessionToken` to `api.init()`. A tool that only accepts a password cannot use
an API key.

Some tools also ask for:

- **Sync ID** - your budget's identifier. In the app, open Settings, choose
  "Show advanced settings", and copy the Sync ID.
- **Encryption password** - only if you have turned on end-to-end encryption
  for your budget. The tool needs it to decrypt your data (for actual-mcp this
  is `ACTUAL_BUDGET_ENCRYPTION_PASSWORD`). Trackie never has this password and
  cannot supply or recover it.

## Keep your key safe

- **Treat it like a password.** Never share it with anyone - including anyone
  claiming to be Trackie support. Nobody legitimate will ever ask for it.
- Only put it into tools you run yourself and trust. A tool holding your key
  can read and change everything in that budget.
- A key is limited to the budget it was created for. It can download and sync
  that budget, and nothing else: it cannot delete the budget, change your
  account, create further keys, or set or remove your bank connection.
- A key only ever reaches **your own** budget - it cannot see anyone else's.
- Keys do not expire. Revoke one at any time from the same **API keys** list;
  it stops working immediately.
- The server stores only a hash of each key, never the key itself.

## If you used the old token page

Earlier versions of Trackie had a page at `/account/api-token` that showed a
token to use as `ACTUAL_PASSWORD`. That page and its login shortcut have been
removed now that Actual Budget has API keys built in. A tool configured that
way stops signing in: create an API key as above and switch the tool to
`ACTUAL_SESSION_TOKEN`.

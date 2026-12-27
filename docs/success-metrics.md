# Success metrics

## What this service measures

The add-on measures two things first: how many people use it, and how many syncs run.
The events come from `utilities/tracker.js`. A person is a `distinct_id`.
Metrics describe the whole system. Errors are in their own table.

### Metrics

| Metric | Event | Property |
|---|---|---|
| Active users: people with a sync run | `sync: start` | unique `distinct_id` |
| Users at the keyboard | `open`, `test: start`, `sync: create start`, `sync now: start` | unique `distinct_id` |
| Syncs: scheduled, first and Sync Now runs | `sync: start` | count |
| New scheduled syncs | `sync: create end` | count |
| Runs that finished | `sync: end` | count |
| Runs with nothing new to send (Sheet → Mixpanel) | `sync: skipped` | count |
| Success rate | `sync: end`, `sync: error` | `sync: end` / (`sync: end` + errors without `401`) |
| Direction of a sync | `sync: start`, `sync: end`, `sync: error` | `view` |

### Errors

| Error | Event | Property |
|---|---|---|
| Sync errors | `sync: error` | `error` does not start with `401` |
| Sign-in errors, and the people with them | `sync: error` | `error` starts with `401`; unique `distinct_id` |

### Limits of these numbers

- **Scheduled Sheet → Mixpanel runs can hide failures.** A refused request does not throw.
  The run sends `sync: end`, even when Mixpanel rejects the credentials or some rows.
  The success rate and sign-in errors therefore describe mainly Mixpanel → Sheet syncs.
- **Sign-in errors are separate.** The success rate leaves them out, so they cannot hide a new fault.
  An hourly Mixpanel → Sheet sync repeats the error until its owner fixes or deletes it.
- **`401` is not always a bad password.** The Mixpanel → Sheet setup check reports every failure as `401`.
- **Some first-run failures send no `sync: error`.** The run has a `sync: start` and no result.
- **The `run` button is not a sync.** It sends `test:` events, so syncs and active users leave it out.
- **Active users includes broken syncs.** A trigger sends `sync: start` even when the run then fails.
- **`GCP User Id` is a temporary key.** It changes over time, so count people by `distinct_id`.

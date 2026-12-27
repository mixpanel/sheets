# Success metrics

## What this service measures

The add-on measures two things first: how many people use it, and how many syncs run.
The events come from `utilities/tracker.js`. The person is `distinct_id`.

| Metric | Event | Property |
|---|---|---|
| Active users: people with a sync run | `sync: start` | unique `distinct_id` |
| Users at the keyboard | `open`, `test: start`, `sync: create start`, `sync now: start` | unique `distinct_id` |
| Syncs: scheduled, first and manual runs | `sync: start` | count |
| New scheduled syncs | `sync: create end` | count |
| Runs that finished | `sync: end` | count |
| Runs with nothing to send (Sheet → Mixpanel) | `sync: skipped` | count |
| Sync errors | `sync: error` | `error` does not start with `401` |
| Sign-in errors, and the people with them | `sync: error` | `error` starts with `401`; unique `distinct_id` |
| Success rate | `sync: end`, `sync: error` | finished / (finished + sync errors) |
| Direction of a sync | all `sync:` events | `view` |

How to read them:

- **Sign-in errors are separate.** A `401` means Mixpanel refused the saved credentials.
  The hourly sync repeats the error until its owner fixes or deletes the sync.
  The success rate leaves these errors out, so they cannot hide a new fault.
- **Active users includes broken syncs.** A trigger sends `sync: start` even when the run then fails.
- **A finished run can have rejected rows.** The scheduled `sync: end` event carries no row counts.
- **`GCP User Id` is a temporary key.** It changes over time, so count people by `distinct_id`.

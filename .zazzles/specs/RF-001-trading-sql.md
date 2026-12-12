# RF-001 Trading SQL parameters and driver upgrade

Proposed for owner review. Keep mysql2 3.9.3 exposure open. The native
advisory IDs are 1096970, 1097180, 1097488, 1098617, 1153173 and 1158532.

## Decision

The trading service passes a readonly array of unknown values to the
prepared statement interface in `apps/trading/src/database/sql-client.ts`.
Both the minimum clearing 3.23.1 and the stable 3.26.6 driver rejected
this at compile time with TS2769. Other compatible changes can proceed.
The owner reviews the proposed input domain and upgrade revision on
the tested draft. Keep the PR in draft through independent agent review,
fixes and passing re-review. Only the owner can mark it ready.

## Proposed contract

Settlement and high price queries bind symbol strings. The fees query
passes an empty list. Limit bindings to strings and SQL null. Preserve
decimals as strings. Introduce an explicit SQL parameter
type at the service boundary that covers the values the application
actually uses. Validate any unknown inputs before passing them to the
driver. Preserve placeholder binding, decimal precision, nullability,
ordering, transaction handling, pool shutdown and public error behavior.
Do not interpolate SQL or cast unknown arrays to silence errors. Keep the
existing version if a required value lacks a safe representation. Compare
the two tested releases with this same caller change and prefer the one
with supported behavior and the smaller verified risk.

## Acceptance and rollback

Add a failing type and behavior control first. Test valid parameters,
rejected input, empty results, precision boundaries and teardown against
a fresh local MySQL engine with synthetic trades. Require unchanged unit
identities, integration, end-to-end and API results, clean installs in both
scopes, checked peers, and a re-audit of the exact branch and parent.
Do not change other services or the lab API. Review the new lock and
caller changes as one unit. Roll back the application image, parameter
adapter, manifest and lock together if an assertion regresses. Retain
open findings until independent verification succeeds.

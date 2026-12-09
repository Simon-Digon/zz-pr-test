# zz-pr-test

A throwaway project for testing the PR flow. Plain Node, no dependencies.

Test with `npm test` before calling work done. Work happens on main locally.

## Shipping

Each finished request ships: at its end, use the ship-change skill. It reviews the change and ships it, through a PR that merges itself once CI passes, or straight to main where the repo has no PR gate. At the start of a session, run its sync step. Questions, plans and a failing build don't ship. If I say "hold", keep changes local until I say ship.

---
name: starty-learn
description: Keep the Starty film system learning - turn every user note, correction, approval or rejection into a dated decision with its reason, locally and (when generic) for the whole team via the plugin's shared LEARNINGS.md. Use after every piece of user feedback on a Starty film, storyboard or template, and when wrapping up a film.
---

# Learn (after every note, in the same turn)

1. **Split the note.** Ask: would I make this mistake again on a different film?
   - **No** (this film's copy, data, order): fix it in the film only; log locally if it explains a choice.
   - **Yes** (generic): it is a rule for every film.
2. **Write it** as `decision | why (date, film)`, concrete enough to apply without context (values, sizes, file paths):
   - Local: `$P/bin/learn "<decision>" "<why, quoting the user>" "<film>"` → `./LEARNINGS.md`.
   - Team (generic, and the user agrees it should be shared): `$P/bin/learn --team "<section>" "<decision>" "<why>" "<film>"` → the plugin's `LEARNINGS.md` in the source checkout (`STARTY_MOTION_SRC`), version bumped. Sections: Standards, Brand signature, Integrations, Motion and pacing, Pipeline, Making new films, Features, Templates.
3. If a rule replaces an older one, edit the older row instead of adding a contradiction.
4. Apply it in the current film right away and say in the reply which notes became which kind of learning.
5. Team sharing: commit and push the source checkout; teammates get it with `claude plugin marketplace update starty && claude plugin update starty-motion@starty`. Local rows worth sharing can be promoted later the same way.

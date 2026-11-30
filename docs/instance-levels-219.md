# Update 219

Following mounts defer to human NPCs and interactive fountains, faced chests, beds and resources. Chest direction checks remain intact. Home travel controls and fountain-heal button remain hidden DOM hooks for existing world messaging; actual world interactions are preserved.

Wild encounter level = visible Wildnis number (internal main ordinal minus one, at least 1) plus hidden prestige offset, with rolls -1,0,0,0,+1, floored at 1. Party levels no longer change the target. Normal prestige carries the highest unlocked area target into visible instance 1; Wildnis 1 shares the starting town level; subsequent Wildnis numbers add one. Legendary resets the target to 1 and retains the previously agreed collection and gold rules. Existing progress217 starting levels remain valid; legacy prestige records without a saved baseline use the previous prestige*8 offset.

Targeted tests: 21 passed including old chest-facing, actual prestige confirmation/reload, rewards and new repeated-run level checks. Additional update218 checks: 6 passed. Browser and phone presentation not manually verified. See reports/release-219.json for final test totals and publication state.

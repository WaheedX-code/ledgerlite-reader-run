# LedgerLite pipeline tuning log

Tuning means adjusting a check that fires on the wrong thing, or misses the right thing, until its answers match reality. What separates tuning from cheating is whether the change is written down, scoped narrowly, and given an end condition. Each entry records the change, the reason, the scope, and the condition that ends it.

## Entry 1: Add dependency-audit, watch the threshold fail, then replace it with named exceptions

Change: [the dependency-audit job you added, the blocking command you set first, and the named-exceptions gate that replaced it]

What you observed: [the one zod advisory your run reported, the summary line and exit code from the failing run, and what the lowered-threshold experiment showed]

Advisory check before tuning: [the advisory your audit reported, its package and installed version, and why it does or does not block tuning]

Reason: [why a lowered whole threshold was rejected, and why named exceptions with a reason, revert condition and expiry are the narrower shape]

Scope: [the workflow job, gate script and exceptions file your change touched]

End condition: [the Step 12 zod upgrade removing the sole exception, and what must happen when a new unreviewed high or critical advisory appears]

## Entry 2: Reproduce the false positive, then keep the rule at WARNING on purpose

Change: [whether you changed the rule severity, and the disposition you chose]

What you observed: [the finding your run produced, the file and handler it named, and the guard already present in that handler]

Reason: [why pattern matching flagged guarded code, and why the rule stays at WARNING rather than being deleted or promoted to ERROR]

Scope: [the rule and rules file this entry covers]

End condition: [the condition under which this disposition is revisited]

## Entry 3: Break a copy of the rules file three ways, and count the rules

Change: [confirm the attempts were made on a throwaway copy, never on the rules file the pipeline runs]

Attempt A: [the invalid pattern you tried, what validate or CI reported, and the rule count you saw]

Attempt B: [the metavariable shape you tried, and the exact error validate reported]

Attempt C: [the shape you kept, the validate result, and the rule count in the scan output]

Scope: [the throwaway copy only, and what was kept out of the branch]

End condition: [the standing practice after any rules change: validate locally and count the rules in the output before pushing]

## Entry 4: Recognise the real compound guard

Change: [the pattern-not-inside entry you added, copied exactly as it sits in your rules file]

What you observed: [the guard shape in the real handler, what the first attempted entry did, and why it did not suppress the finding]

Proof: [your validate result, the finding count on the real handler, and the seeded unguarded write result before you removed the seed]

Trade-off: [what else the function-scoped entry excludes, and why the rule stays at WARNING]

Scope: [the rule and rules file this entry covers]

End condition: [what must be re-run if the guard shape changes]


# Bridge update resilience — research checkpoint (2026-12-08)

Status: research decision, not a release or a deployment instruction. The owner authorized independent work on both repositories and does not require keeping the existing external repairer. No interruption of the owner's Vivaldi session is permitted. No automatic restart, security exclusions, or restoration of quarantined files.

## Evidence and limits

- Owner's reported Windows Vivaldi version: 8.3.4191.52. Linux package supplied by owner: 8.3.4191.52-1 amd64. Linux is evidence for shared browser behavior, not Windows security, filesystem, or updater behavior.
- Lab read-only Native Messaging probe previously recorded two successful echo responses. Normal extension context did not expose the examined private workspace API or workspace fields. Persistent GUI installation of the probe was not established; onStartup and chrome_update remain unvalidated in Vivaldi.
- On 2026-12-08 the original independent diagnostic suite was rerun: 16/16 passed. Selective HTML planning suite rerun: 24/24 passed. These are synthetic tests, not a live repair or concurrent writer test. Installed lab window.html SHA256 remained e1e8d71ea5d4c23b253a7e69a31acecc6807e3c153342c59886bb504c7619da1.
- The owner reported a Windows Defender behavioral quarantine involving WScript earlier. A successful hash check or a successful repair task exit is not security certification or proof of future repair. Treat security blocks independently; do not override them.
- Vivaldi's official update guide says automatic updates install on the next restart: https://help.vivaldi.com/desktop/install-update/update-vivaldi/
- Chrome Native Messaging requires a separately registered local host and an explicit extension permission: https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging
- Chrome runtime startup/installation events are documented here: https://developer.chrome.com/docs/extensions/reference/api/runtime . Documentation does not establish execution before Vivaldi's own UI loads.

## Decision

NO-GO for replacing the existing maintenance mechanism with extension-triggered automatic bridge installation at this time. Native Messaging is viable for read-only diagnosis but does not by itself solve initial setup, OS permissions, timing before UI load, compatibility, or shared-file concurrency. An extension's startup check may happen too late to affect an already loaded UI. Do not treat a missing response as a missing file; do not treat a correct disk hash as a loaded bridge.

Preferred direction: independent extension health checks using existing communication contracts, clear degraded state, and explicit authorized recovery when necessary. Reassess automatic maintenance only if a supported mechanism can ensure availability before UI load, honor OS/security controls, and preserve other extensions. A component that simply repeats unattended writes to browser internals is not an improvement over the existing mechanism. A shared manager is not required.

No product code, manifests, permissions, bridge protocol, releases, or local installation were changed by this checkpoint. No Vivaldi resources or third-party code are included here.

## Acceptance gates for future changes

1. Keep separate source, identity, protocol, and ownership of each bridge.
2. Diagnose on demand or supported lifecycle events without collecting URLs, history, or personal data.
3. Preserve native browser updates and security mechanisms. Never automatically restore quarantined files.
4. Demonstrate compatibility with the target browser version and no cross-extension effects before deployment.
5. No forced restart; if a supported recovery needs a fresh UI process, defer validation until a natural restart.
6. For a write-capable component, independently verify permissions, concurrency, and security in Windows. No deployment based only on synthetic Linux tests.
7. No migration or removal of the existing working task until the chosen alternative satisfies the required recovery behavior; retention is not a permanent project requirement.

## ONW-specific boundary
Original project; no public license selected. Do not import GPL code from the fork. Preserve protocol 3, existing workspace identity/focus verification, and the 0.1.5 functional baseline. Scope is maintenance only; New Workspace remains deferred. Existing BRIDGE_UNAVAILABLE/TIMEOUT/RESPONSE_INVALID results are useful communication observations but not proof of disk state. D-033/D-034/D-039 remain applicable to any future delivery; no deployment during the current session.

## Research closure: supported mechanisms (2026-12-08)

Vivaldi documents custom CSS modifications (https://vivaldi.com/blog/tips/tip-9/), standard extensions (https://help.vivaldi.com/desktop/appearance-customization/extensions/), and manual Workspace actions (https://help.vivaldi.com/desktop/tabs/workspaces/). No supported persistent custom JavaScript loader or public Workspace extension API was identified in the reviewed documentation. This is a bounded research conclusion, not proof of universal absence. Native Messaging is not a pre-UI update hook. Automatic update recovery without an auxiliary maintenance mechanism remains unproven; do not implement unattended rewriting of browser internals or attempts to override Defender. Stop further speculative iterations until a supported API/loader or material new evidence becomes available. No restart requested. The current task is not a required permanent dependency, but there is no validated replacement now.

ONW research branch contains an original read-only presentation classifier (`extension/bridge-diagnostics.js`), a Node test file and a small popup integration. Commits ba39443311b4120b4a0f58bf700457b4dde81254, 0cabedfee2bfe8b5b17481c148ed3865da6d10ae, e877538fbe46404bf85941b8cac3ee0e9b9b0062. Thirteen direct checks executed in the agent JS isolate; full Node suite, CI and actual popup runtime not verified. The change is not a deployment or automatic repair; original main and protocol untouched.

## Final verification and conclusion (2026-12-08)

The two synthetic laboratory suites were rerun in this session: Node 22.16.0 diagnosis 16/16; Python unittest selective planning 24/24. Original lab window.html hash still matched the value recorded above. These tests do not demonstrate concurrent real writes or automatic post-update repair. No further live update or Windows runtime validation was performed. Direct Git clone from the execution container was blocked by DNS; repository comparison and CI evidence were retrieved via the GitHub connector.

GitHub Actions run 48107068817, job 147621586144, push commit 9d57ea82e0f7adc43ac51b6d28514663714d379f: verified job logs report npm run check success, npm test 59 passed / 0 failed / 0 skipped, npm run build success. This is CI, not real Vivaldi QA. Comparison with main prior to this final documentation commit showed only the research document, new diagnostic classifier, popup presentation change and its tests; no bridge/manifest/protocol changes. Recommend keeping this small optional diagnostic improvement in the research branch, not releasing or deploying it as a repair.

FINAL RESULT: original goal NOT achieved. No demonstrated way for either ordinary extension to restore and activate its privileged UI bridge automatically after every Vivaldi update without a separate maintenance mechanism. A native host is not proof of repair, pre-UI execution, security approval, or immediate activation. Research closed as a no-go for that migration; no claim of impossibility in all future Vivaldi versions. Do not present the diagnostic prototype as an automatic repair solution. Keep working installations unchanged; no user restart, command, or installation requested. No releases, merges, or upstream changes. Reopen only for material new evidence or a supported interface.

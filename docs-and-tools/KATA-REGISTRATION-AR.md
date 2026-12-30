# Kata registration of the Arabic components - 2026-12-30

The Arabic components have no unit of their own: they are drafts inside the Hebrew unit `methodica-math-func-algebric-03`.
(`KATA-REGISTRATION.md` is the Hebrew unit's record.)

| Step | Result |
|---|---|
| Preflight | unit exists, the 7 Arabic components absent |
| Dry run | 34 to create, 1 link, no write to the Hebrew unit |
| Live send (Ron's approval, 30.12.2026) | created=34 (7 components, 27 items), updated=1 (03 `recommendedAfterFail` -> 02), failed=0 |
| Read back | 7 components, 27 items, 40 questions equal `metadata/` (534 fields); all `draft` |
| Hebrew unit | components and fields unchanged; only `componentCount` 7 -> 14 |
| Arabic unit title | title-only PATCH: `متغيّر تابع ومتغيّر مستقل`; nothing else changed |

- Not published, and no Arab sectors: the Ministry adds them after it approves the Arabic.
- A later send from the Hebrew repo can delete the Arabic title and the Arab sectors. Copy both from Kata before one.
- Read from Kata with the Hebrew key only; a `methodica-ar-...` key returns 404.

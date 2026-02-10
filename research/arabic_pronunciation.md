# Arabic Pronunciation Research

## Problem
Arabic uses numeric chat alphabet conventions in the `roman` field (7, 9, 9', 6, 3) which are optimized for typing but spoken as numbers by speech engines ("seven", "nine", "three" instead of Arabic phonemes).

## Solution
Added `pronunciation` column with pronounceable romanizations while keeping the numeric versions for typing compatibility.

## Mapping

| Character | Numeric Roman | Pronunciation | Rationale |
|-----------|---------------|---------------|-----------|
| ح | 7 | ha | Represents the voiceless pharyngeal fricative /ħ/ |
| ص | 9 | sa | Represents the pharyngealized /sˤ/ (emphatic s) |
| ض | 9' | da | Represents the pharyngealized /dˤ/ (emphatic d) |
| ط | 6 | ta | Represents the pharyngealized /tˤ/ (emphatic t) |
| ظ | dth | dtha | Extended "dth" for clarity |
| ع | 3 | a | Represents the pharyngeal approximant /ʕ/ |

## Other Characters
All other Arabic characters already have pronounceable romanizations and don't need pronunciation overrides:
- ا (aa), ب (b), ت (t), ث (th), ج (j), خ (kh), د (d), ذ (dh)
- ر (r), ز (z), س (s), ش (sh), غ (gh), ف (f), ق (q)
- ك (k), ل (l), م (m), ن (n), ه (h), و (w), ي (y)

## Testing Required
- Verify Arabic speech engine pronounces each correctly
- Confirm numeric typing still works (7, 9, 9', 6, 3)
- Check that pronunciation field takes precedence over roman field

## References
- Arabic chat alphabet (Arabizi): https://en.wikipedia.org/wiki/Arabic_chat_alphabet
- Arabic phonology: https://en.wikipedia.org/wiki/Arabic_phonology

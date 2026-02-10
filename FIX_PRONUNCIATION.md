# Fix Pronunciation Issues (FIX_PRONUNCIATION.md)

## Overview

This document tracks critical fixes needed for the pronunciation feature, particularly for Arabic and other languages where romanization is optimized for typing rather than pronunciation.

## Critical Issues Identified

### 1. Arabic Pronunciation Failure
**Problem:** Arabic pronunciation sounds completely wrong because the `roman` field uses numeric chat alphabet conventions (7, 9, 9', 6, 3) which are spoken as numbers by the speech engine instead of Arabic phonemes.

**Root Cause:** The `pronounce()` function in `src/lib/pronunciation.js` (line 109) speaks the `roman` field, which was designed for typing convenience, not pronunciation accuracy.

**Impact:** Users hear "seven", "nine", "three" instead of proper Arabic sounds.

### 2. Missing Bopomofo Language Mapping
**Problem:** Bopomofo is not in the `langMap` in `pronunciation.js`, so it falls back to English voice instead of Chinese.

### 3. Inconsistent IPA Notation
**Problem:** Arabic IPA uses non-standard combining diacritics (ṣ, ḍ, ṭ) instead of standard IPA modifiers (sˤ, dˤ, tˤ).

### 4. Architectural Limitation
**Problem:** The system assumes `roman` field is always pronounceable, which works for phonetic romanizations (Russian, Japanese) but fails for typing-optimized romanizations (Arabic chat alphabet).

## Fix Strategy

### Option A: Add Pronunciation Field (Recommended)
Add optional `pronunciation` column to CSV schema. When present, use it for speech; otherwise fall back to `roman`.

**Pros:**
- Preserves existing romanization systems
- Allows typing-optimized romanizations to coexist with pronunciation-optimized versions
- Backwards compatible (optional field)
- Clean separation of concerns

**Cons:**
- Adds complexity to CSV schema
- Requires updating all languages (eventually)

### Option B: Speak Native Characters
Make `pronounce()` speak the actual character (e.g., "ح") instead of romanization when using native voices.

**Pros:**
- Most accurate pronunciation
- No CSV changes needed
- Works immediately for all languages

**Cons:**
- May not work well for all speech engines
- Loses romanization-based pronunciation benefits
- Harder to debug what's being spoken

### Option C: Fix Arabic Romanization
Replace Arabic `roman` field with pronounceable romanizations, keep numeric versions only for typing hints.

**Pros:**
- Simple, no architecture changes
- Fixes immediate problem

**Cons:**
- Breaks existing typing system (major breaking change)
- Users expect to type "7" for ح
- Goes against documented romanization strategy

**Decision:** Proceed with **Option A** (add pronunciation field) as it's the most flexible and backwards-compatible solution.

---

## Implementation Checklist

### Phase 1: Architecture Changes

- [x] Update CSV schema documentation to support optional `pronunciation` field
  - [x] Add to ADDING_LANGUAGES.md documentation
  - [x] Add to AGENTS.md CSV schema reference
  - [x] Specify field should contain pronounceable text in target language script or phonetic romanization
  
- [x] Update `src/lib/util.js` CSV parsing to handle `pronunciation` field
  - [x] Ensure field is optional (backwards compatible) - PapaParse header:true automatically passes all columns
  - [x] Pass through to character objects - Already works, no changes needed
  
- [x] Modify `src/lib/pronunciation.js` to use pronunciation field when available
  - [x] Update `pronounce()` function signature/logic - Already implemented at line 112
  - [x] Add JSDoc comments explaining pronunciation field priority - Already documented at line 92
  - [x] Add error handling for empty/invalid pronunciation values - Already implemented at lines 114-117

### Phase 2: Fix Arabic

- [x] Research proper Arabic romanization for pronunciation
  - [x] Consult Arabic phonology sources - See research/arabic_pronunciation.md
  - [x] Identify pronounceable alternatives for each numeric romanization
  - [x] Document mapping: 7→ha, 9→sa, 9'→da, 6→ta, 3→a, dth→dtha
  - Research documented in: research/arabic_pronunciation.md
  
- [x] Add `pronunciation` column to `static/langs/arabic.csv`
  - [x] Keep existing `roman` field unchanged (preserves typing system)
  - [x] Add pronounceable romanizations in new `pronunciation` field
  - [ ] Test each romanization with Arabic speech engine
  
- [ ] Update Arabic IPA to use standard notation
  - [ ] Replace ṣ with sˤ (pharyngealized s)
  - [ ] Replace ḍ with dˤ (pharyngealized d)
  - [ ] Replace ṭ with tˤ (pharyngealized t)
  - [ ] Replace ẓ with ðˤ (pharyngealized dh)
  - [ ] Verify all IPA symbols match Wikipedia Arabic phonology

### Phase 3: Fix Bopomofo

- [ ] Add Bopomofo to language mapping in `src/lib/pronunciation.js`
  ```javascript
  const langMap = {
      // ... existing mappings
      'bopomofo': 'zh',
  };
  ```
  
- [ ] Test Bopomofo pronunciation with Chinese voice
  - [ ] Verify all characters pronounce correctly
  - [ ] Check if native characters or romanization sounds better

### Phase 4: Component Updates

- [ ] Update `src/lib/Info.svelte` to pass pronunciation field
  - [ ] Modify `handlePronounce()` to use `info?.pronunciation || info?.roman`
  - [ ] Add visual indicator when using pronunciation vs romanization (optional)
  
- [ ] Update `src/lib/Quiz.svelte` to pass pronunciation field
  - [ ] Modify `handlePronounce()` to use `state.zi?.pronunciation || state.zi?.roman`
  - [ ] Ensure quiz input still uses `roman` field for answer checking

### Phase 5: Consider Other Languages

- [ ] Review all languages for romanization vs pronunciation conflicts
  - [ ] Russian: ✓ (romanization is phonetic)
  - [ ] Greek: ✓ (romanization is phonetic)
  - [ ] Armenian: ✓ (romanization is phonetic)
  - [ ] Georgian: ✓ (romanization is phonetic)
  - [ ] Korean: ? (needs testing - romanization may not match Korean speech)
  - [ ] Thai: ? (needs testing - romanization is English approximation)
  - [ ] Japanese: ✓ (romanization is phonetic)
  - [ ] Bopomofo: ? (romanization is Pinyin, but characters might sound better)
  
- [ ] Test each language with native voice
  - [ ] Document which languages benefit from pronunciation field
  - [ ] Note any languages where native character pronunciation is superior

### Phase 6: Enhanced Architecture (Optional Future Work)

- [ ] Consider supporting multiple pronunciation strategies per language
  - [ ] Allow language-specific configuration in pronunciation.js
  - [ ] Support: 'use-romanization', 'use-character', 'use-pronunciation-field'
  
- [ ] Add pronunciation quality indicators to UI
  - [ ] Show icon/badge indicating pronunciation source (romanization vs native)
  - [ ] Add tooltip explaining what will be spoken
  
- [ ] Implement pronunciation fallback chain
  - [ ] Try pronunciation field first
  - [ ] Fall back to native character with native voice
  - [ ] Fall back to romanization as last resort
  - [ ] Log which strategy was used for debugging

### Phase 7: Testing & Validation

- [ ] Test Arabic pronunciation with fixes
  - [ ] Verify all 28 letters pronounce correctly
  - [ ] Confirm numeric romanizations still work for typing
  - [ ] Check that pronunciation field is used over roman field
  
- [ ] Test Bopomofo with Chinese voice
  - [ ] Verify language mapping works
  - [ ] Compare romanization vs character pronunciation quality
  
- [ ] Regression testing for other languages
  - [ ] Ensure Russian still works correctly
  - [ ] Ensure Japanese still works correctly
  - [ ] Ensure Greek still works correctly
  - [ ] Verify no breaking changes to existing functionality
  
- [ ] Cross-browser testing
  - [ ] Chrome: Test Arabic and Bopomofo voices
  - [ ] Firefox: Test Arabic and Bopomofo voices
  - [ ] Safari: Test Arabic and Bopomofo voices
  - [ ] Edge: Test Arabic and Bopomofo voices
  
- [ ] Test edge cases
  - [ ] Empty pronunciation field (should fall back to roman)
  - [ ] Missing pronunciation field (should fall back to roman)
  - [ ] Characters with no romanization (e.g., Russian hard sign)
  - [ ] Rapid clicking while pronunciation is playing

### Phase 8: Documentation

- [ ] Update ADDING_LANGUAGES.md
  - [ ] Document `pronunciation` field in CSV schema section
  - [ ] Explain when to use pronunciation vs romanization
  - [ ] Add examples for typing-optimized vs pronunciation-optimized romanizations
  - [ ] Add guidelines: "If romanization uses numbers or symbols, add pronunciation field"
  
- [ ] Update AGENTS.md
  - [ ] Add `pronunciation` to CSV schema documentation
  - [ ] Document field priority: pronunciation > roman > char
  
- [ ] Update ADDING_PHONETICS.md
  - [ ] Add note about pronunciation field in implementation guide
  - [ ] Document Arabic-specific issues and solutions
  - [ ] Add pronunciation field to Phase 2 checklist
  
- [ ] Update README.md
  - [ ] Clarify that pronunciation uses optimized pronunciation field when available
  - [ ] Note that typing still uses roman field
  
- [ ] Create PRONUNCIATION_STRATEGY.md (optional)
  - [ ] Document design decisions
  - [ ] Explain why Option A was chosen
  - [ ] Provide guidance for future language additions

### Phase 9: Cleanup

- [ ] Remove debug logging (if any added during testing)
- [ ] Run `pnpm check` to verify TypeScript types
- [ ] Run `pnpm lint` to verify code style
- [ ] Verify no console errors in browser
- [ ] Check that all files follow existing code conventions

---

## Detailed Issue Breakdown

### Arabic Romanization Problems

| Character | Current Roman | Current IPA | Problem | Proposed Pronunciation |
|-----------|---------------|-------------|---------|------------------------|
| ا | aa | aː | OK (sounds like "aa") | aa |
| ح | 7 | ħ | Speaks "seven" | ha |
| ص | 9 | ṣ | Speaks "nine" | sa |
| ض | 9' | ḍ | Speaks "nine prime" | da |
| ط | 6 | ṭ | Speaks "six" | ta |
| ظ | dth | ẓ | OK (sounds like "dth") | dtha |
| ع | 3 | ʕ | Speaks "three" | a |

**Research needed:** Verify these proposed pronunciations with Arabic phonology sources.

### IPA Standardization for Arabic

Current IPA uses Unicode combining diacritics which may not be standard:
- ṣ, ḍ, ṭ, ẓ (Unicode combining dot below)

Standard IPA uses superscript modifiers:
- sˤ, dˤ, tˤ, ðˤ (pharyngealization marker U+02E4)

**Decision needed:** Which notation is more widely accepted? Consult:
- Wikipedia: Arabic phonology (https://en.wikipedia.org/wiki/Arabic_phonology)
- IPA Handbook
- Linguistic literature on Arabic phonetics

---

## Success Criteria

When this fix is complete:

1. ✅ Arabic pronunciation sounds correct using native Arabic voice
2. ✅ Arabic typing still works with numeric romanizations (7, 9, 3, etc.)
3. ✅ Bopomofo uses Chinese voice instead of English
4. ✅ All existing languages still work correctly (no regressions)
5. ✅ Architecture supports future languages with typing-optimized romanizations
6. ✅ Documentation clearly explains when to use pronunciation field
7. ✅ No console errors or warnings during normal operation
8. ✅ Code passes TypeScript checking and linting

---

## Priority

**HIGH PRIORITY** - This is a critical bug that makes the pronunciation feature unusable for Arabic learners.

**Estimated Effort:** 4-6 hours
- Phase 1-2: 2 hours (architecture + Arabic fix)
- Phase 3-4: 1 hour (Bopomofo + component updates)
- Phase 5-6: 1 hour (testing other languages)
- Phase 7-9: 2 hours (validation + documentation)

---

## Notes

- The pronunciation feature was added in commits after 1597a5a
- The issue was not caught during initial testing because:
  1. Arabic was tested last (or not thoroughly tested)
  2. Romanization field was assumed to be phonetic across all languages
  3. No validation that speech output matched expected sounds
- This highlights the need for per-language pronunciation testing in the validation phase

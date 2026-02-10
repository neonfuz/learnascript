# Adding Phonetic Pronunciation to LearnAScript

This guide provides a comprehensive checklist for implementing IPA (International Phonetic Alphabet) pronunciation support across all languages in LearnAScript, with audio playback using mespeak.

## Overview

This implementation will:
- Add IPA pronunciation data to all language CSV files
- Integrate mespeak text-to-speech library for pronunciation playback
- Add pronunciation buttons to both the Info panel (character chart) and Quiz component
- Gracefully fallback when IPA data is unavailable or pronunciation fails

## Implementation Checklist

### Phase 1: Research & Preparation

- [ ] Research mespeak capabilities and IPA symbol support
- [ ] Test mespeak with sample IPA strings to verify pronunciation quality
- [ ] Document mespeak limitations for non-English phonemes
- [ ] Research standard IPA sources for each script:
  - [ ] Russian Cyrillic IPA transcriptions
  - [ ] Greek IPA transcriptions
  - [ ] Armenian IPA transcriptions
  - [ ] Georgian IPA transcriptions
  - [ ] Korean Hangul IPA transcriptions
  - [ ] Thai IPA transcriptions
- [ ] Verify existing IPA data accuracy:
  - [ ] Japanese Hiragana IPA values
  - [ ] Japanese Katakana IPA values
  - [ ] Bopomofo IPA values
  - [ ] Arabic IPA values

### Phase 2: CSV Schema Updates

- [ ] Add `ipa` column to `static/langs/russian.csv`
  - [ ] Research standard Russian phoneme IPA symbols
  - [ ] Populate IPA values for all Russian characters
  - [ ] Verify uppercase and lowercase share same IPA
- [ ] Add `ipa` column to `static/langs/greek.csv`
  - [ ] Research Modern Greek IPA transcriptions
  - [ ] Populate IPA values for all Greek characters
  - [ ] Verify uppercase and lowercase share same IPA
- [ ] Add `ipa` column to `static/langs/armenian.csv`
  - [ ] Research Armenian IPA transcriptions
  - [ ] Populate IPA values for all Armenian characters
  - [ ] Verify uppercase and lowercase share same IPA (if applicable)
- [ ] Add `ipa` column to `static/langs/georgian.csv`
  - [ ] Research Georgian IPA transcriptions
  - [ ] Populate IPA values for all Georgian characters
- [ ] Add `ipa` column to `static/langs/hangul.csv`
  - [ ] Research Korean Hangul IPA transcriptions
  - [ ] Populate IPA values for all Hangul jamo (consonants/vowels)
- [ ] Add `ipa` column to `static/langs/thai.csv`
  - [ ] Research Thai IPA transcriptions
  - [ ] Populate IPA values for all Thai characters
- [ ] Update ADDING_LANGUAGES.md to require `ipa` column for all new languages
- [ ] Update AGENTS.md CSV schema documentation to include IPA field

### Phase 3: Package Installation

- [ ] Install mespeak package: `pnpm add mespeak`
- [ ] Verify mespeak installation works correctly
- [ ] Test mespeak basic functionality with English text
- [ ] Test mespeak with IPA symbols to identify supported/unsupported phonemes
- [ ] Document any mespeak IPA limitations discovered

### Phase 4: Pronunciation Service Module

- [ ] Create `src/lib/pronunciation.js` utility module
- [ ] Implement `initializeMespeak()` function to load mespeak
- [ ] Implement `pronounce(ipaString)` function with error handling
- [ ] Add graceful fallback for unsupported IPA symbols
- [ ] Add error logging for debugging pronunciation issues
- [ ] Test pronunciation service with various IPA strings
- [ ] Add TypeScript type definitions if needed (create `.d.ts` file)

### Phase 5: UI Component Updates - Info Panel

- [ ] Update `src/lib/Info.svelte` to display IPA value
- [ ] Add speaker icon/button to Info panel for pronunciation
- [ ] Import pronunciation service in Info.svelte
- [ ] Implement click handler for pronunciation button
- [ ] Add visual feedback when pronunciation is playing (e.g., icon animation)
- [ ] Add graceful fallback UI when IPA is missing
- [ ] Style pronunciation button to match existing design
- [ ] Test pronunciation on hover interaction across all languages

### Phase 6: UI Component Updates - Quiz

- [ ] Update `src/lib/Quiz.svelte` to show IPA value
- [ ] Add speaker icon/button next to quiz question character
- [ ] Import pronunciation service in Quiz.svelte
- [ ] Implement click handler for pronunciation in quiz
- [ ] Add visual feedback when pronunciation is playing
- [ ] Add graceful fallback when IPA is missing
- [ ] Style pronunciation button to match quiz design
- [ ] Test pronunciation doesn't interfere with quiz input flow

### Phase 7: Testing & Validation

- [ ] Validate all CSV files have `ipa` column:
  ```bash
  for f in static/langs/*.csv; do head -1 "$f" | grep -q "ipa" || echo "Missing IPA: $f"; done
  ```
- [ ] Test pronunciation for Russian characters
- [ ] Test pronunciation for Greek characters
- [ ] Test pronunciation for Armenian characters
- [ ] Test pronunciation for Georgian characters
- [ ] Test pronunciation for Hangul characters
- [ ] Test pronunciation for Thai characters
- [ ] Test pronunciation for Japanese Hiragana
- [ ] Test pronunciation for Japanese Katakana
- [ ] Test pronunciation for Bopomofo
- [ ] Test pronunciation for Arabic
- [ ] Verify graceful fallback when IPA is empty/missing
- [ ] Verify pronunciation works in both Info panel and Quiz
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Verify no console errors during pronunciation playback
- [ ] Test rapid clicking of pronunciation button (debouncing)

### Phase 8: Documentation & Cleanup

- [ ] Update README.md with pronunciation feature description
- [ ] Document IPA sources used in this file (add appendix)
- [ ] Add pronunciation usage instructions to UI (tooltip or help text)
- [ ] Remove any debug logging from pronunciation service
- [ ] Ensure code follows existing style conventions
- [ ] Run `pnpm check` to verify TypeScript types
- [ ] Run `pnpm lint` to verify code style
- [ ] Commit changes with descriptive message

### Phase 9: Future Enhancements (Optional)

- [ ] Research alternative TTS libraries if mespeak IPA support is limited
- [ ] Consider Web Speech API as alternative/fallback
- [ ] Add pronunciation speed control
- [ ] Add option to auto-play pronunciation on quiz question load
- [ ] Implement pronunciation practice mode (speak & compare)
- [ ] Add visual waveform/animation during pronunciation
- [ ] Consider adding audio recordings by native speakers for accuracy

## Technical Requirements

### CSV Schema with IPA

**For scripts WITHOUT case variants:**
```csv
char,roman,ipa
あ,a,a
い,i,i
う,u,ɯ
```

**For scripts WITH uppercase/lowercase:**
```csv
char,char2,Scholarly,roman,ipa
А,а,a,a,a
Б,б,b,b,b
В,в,v,v,v
```

### IPA Field Guidelines

- Use standard IPA symbols from the International Phonetic Alphabet
- For diacritics, use combining characters (e.g., `aː` for long a, `pʰ` for aspirated p)
- When a character represents multiple sounds, use the most common/default pronunciation
- Leave field empty for characters without clear pronunciation (punctuation, etc.)
- Uppercase and lowercase variants should typically share the same IPA value
- Consult authoritative sources (Wikipedia, linguistic texts, native speaker guides)

### Pronunciation Service API

```javascript
// src/lib/pronunciation.js
export async function initializeMespeak() {
    // Load mespeak library and voice data
}

export function pronounce(ipaString, options = {}) {
    // Play pronunciation of IPA string
    // Returns: Promise that resolves when playback completes
    // Throws: Error if pronunciation fails
}

export function isAvailable() {
    // Check if pronunciation is available
    // Returns: boolean
}
```

### Component Integration Pattern

```svelte
<script>
import { pronounce } from '$lib/pronunciation';

async function handlePronounce() {
    if (!info?.ipa) return;
    try {
        await pronounce(info.ipa);
    } catch (err) {
        console.warn('Pronunciation failed:', err);
    }
}
</script>

<button on:click={handlePronounce} disabled={!info?.ipa}>
    🔊
</button>
```

## Common IPA Symbols by Language Family

### Cyrillic (Russian)
- Standard vowels: a, e, i, o, u, ɨ, ɛ
- Palatalized consonants: Use ʲ (e.g., `nʲ` for ня)
- Soft/hard signs: ʲ for soft sign, no IPA for hard sign

### Greek (Modern)
- Vowels: a, e, i, o, u
- Special consonants: θ (theta), ð (delta), x (chi), ɣ (gamma)

### Japanese
- Vowels: a, i, ɯ, e, o
- Special: ɴ (ん), tɕ (ち), dʑ (じ)
- Long vowels: Use ː (e.g., `aː`)

### Arabic
- Emphatic consonants: ˤ (e.g., `sˤ` for ص)
- Pharyngeal: ħ, ʕ
- Glottal: ʔ

### Bopomofo/Chinese
- Retroflex: ʂ, ʐ, tʂ, tʂʰ
- Palatals: tɕ, tɕʰ, ɕ
- High vowels: i, u, y

## Validation Commands

**Check for missing IPA column:**
```bash
for f in static/langs/*.csv; do 
    head -1 "$f" | grep -q "ipa" || echo "Missing IPA column: $f"
done
```

**Check for empty IPA values:**
```bash
for f in static/langs/*.csv; do
    echo "=== $f ==="
    awk -F',' 'NR>1 && $NF == "" {print "Line " NR ": " $0}' "$f"
done
```

**Count characters with IPA:**
```bash
for f in static/langs/*.csv; do
    total=$(tail -n +2 "$f" | wc -l)
    with_ipa=$(tail -n +2 "$f" | awk -F',' '$NF != "" {count++} END {print count}')
    echo "$f: $with_ipa/$total characters have IPA"
done
```

## Resources

### IPA Reference Materials
- Wikipedia IPA pages for each language
- International Phonetic Association: https://www.internationalphoneticassociation.org/
- IPA Chart with audio: https://www.ipachart.com/

### mespeak Documentation
- GitHub: https://github.com/kripken/speak.js
- Demo: http://www.masswerk.at/mespeak/

### Language-Specific IPA Resources
- **Russian**: Russian phonology Wikipedia page
- **Greek**: Modern Greek phonology Wikipedia page
- **Armenian**: Armenian phonology Wikipedia page
- **Georgian**: Georgian phonology Wikipedia page
- **Korean**: Korean phonology Wikipedia page
- **Thai**: Thai phonology Wikipedia page
- **Japanese**: Japanese phonology Wikipedia page
- **Arabic**: Arabic phonology Wikipedia page

## Notes

- Mespeak uses the eSpeak engine, which is primarily designed for English TTS
- IPA pronunciation may not be perfectly accurate for all phonemes
- Consider this a learning aid, not a replacement for hearing native speakers
- Future versions may incorporate native speaker audio recordings
- Graceful fallback ensures the app works even when pronunciation is unavailable
- The `ipa` field is optional in the CSV but recommended for all characters

## Success Criteria

When this implementation is complete:
- ✅ All CSV files have an `ipa` column
- ✅ All characters have appropriate IPA transcriptions
- ✅ Pronunciation buttons appear in Info panel and Quiz
- ✅ Clicking pronunciation button plays audio via mespeak
- ✅ UI gracefully handles missing IPA data
- ✅ No errors in console during normal usage
- ✅ Documentation is updated
- ✅ Code passes linting and type checking

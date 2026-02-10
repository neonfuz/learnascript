# Adding New Languages to LearnAScript

This guide provides comprehensive instructions for adding new writing scripts to LearnAScript, based on lessons learned from implementing Bopomofo, Japanese, and Russian scripts.

## Overview
Adding a new script requires careful consideration of its traditional organization and ensuring all romanizations are typable on a standard keyboard. Each script has cultural/pedagogical conventions for how characters are arranged and taught.

## Step-by-Step Process

### 1. Research the Script
Before creating files, research:
- **Traditional organization**: How is this script typically taught or organized? (e.g., alphabetical order, phonetic grouping, stroke order)
- **Standard romanization system**: What's the most widely-used romanization? (e.g., Pinyin for Chinese, Hepburn for Japanese)
- **Layout requirements**: Does it need a grid layout, linear list, or custom grouping?

### 2. Create CSV Data File
Create `/static/langs/{langname}.csv` with appropriate schema:

**For scripts WITHOUT case variants (Japanese, Bopomofo, etc.):**
```csv
char,roman,ipa,pronunciation
あ,a,a,
い,i,i,
```

**For scripts WITH uppercase/lowercase (Russian, Greek, etc.):**
```csv
char,char2,Scholarly,roman,ipa,pronunciation
А,а,a,a,a,
Б,б,b,b,b,
```

**Field definitions:**
- `char`: Uppercase character (displayed in first row)
- `char2`: Lowercase character (displayed in second row)
- `Scholarly`: Academic romanization (optional, for display only)
- `roman`: Transliteration used for answer checking (must be typable!)
- `ipa`: IPA (International Phonetic Alphabet) transcription for pronunciation display (required)
- `pronunciation` (optional): Pronounceable text for speech synthesis. Use when `roman` contains typing-optimized values (e.g., Arabic chat alphabet: 7, 9, 3) that speech engines can't pronounce correctly. Should contain phonetic romanization or native script characters that produce correct pronunciation.

#### CRITICAL Romanization Requirements

- ✅ Use ONLY standard keyboard characters (a-z, 0-9, no special chars)
- ✅ Use the most standard/official romanization system
- ✅ All romanizations must be typable without special keyboards
- ❌ NEVER use: ê, ü, ñ, ø, or any accented characters
- ✅ Use alternatives: ie, v, n, o (respectively)
- The `roman` field is used for answer checking (case-insensitive)
- ⚠️ **CRITICAL**: Use transliterations (sound-based), NOT letter names!
- ⚠️ **CRITICAL**: Each romanization MUST be unique - no duplicates allowed!

**Common Mistake - Letter Names vs. Transliterations:**
- ❌ WRONG: Greek Α = "alpha", Β = "beta" (these are letter NAMES)
- ✅ CORRECT: Greek Α = "a", Β = "v" (these are TRANSLITERATIONS)
- ❌ WRONG: Cyrillic Б = "be", Г = "ge" (letter names)
- ✅ CORRECT: Cyrillic Б = "b", Г = "g" (transliterations)
- The user should type the SOUND, not the name of the letter!

**Examples:**
- Bopomofo ㄝ: Use `ie` not `ê` 
- Bopomofo ㄩ: Use `v` not `yu` (to avoid conflicts with ㄨ)
- Greek Θ (theta): Use `th` not `theta`
- Arabic ح (haa): Use `7` not `h` (to avoid conflict with ه)
- Arabic ص (sad): Use `9` not `s` (to avoid conflict with س)
- Test every romanization by typing it yourself!

#### IPA Field Requirements

The `ipa` column is **required** for all new languages and provides phonetic pronunciation data:

- Use standard IPA symbols from the International Phonetic Alphabet
- For diacritics, use combining characters (e.g., `aː` for long a, `pʰ` for aspirated p)
- When a character represents multiple sounds, use the most common/default pronunciation
- Uppercase and lowercase variants typically share the same IPA value
- Consult authoritative sources (Wikipedia phonology pages, linguistic texts)
- IPA is displayed in the Info panel and Quiz for pronunciation reference

**Common IPA symbols by script:**
- **Cyrillic**: `ʲ` for palatalization (e.g., `nʲ`), vowels: a, e, i, o, u, ɨ
- **Greek**: `θ` (theta), `ð` (delta), `x` (chi), `ɣ` (gamma)
- **Japanese**: `ɯ` (u), `ɴ` (nn), `tɕ` (chi), `dʑ` (ji), `ː` for long vowels
- **Arabic**: `ˤ` for emphatic consonants, `ħ`, `ʕ` for pharyngeals

### 3. Choose or Create Layout Component

#### Option A: Reuse Existing Layout (When Appropriate)

Existing layouts can be reused when the script follows the same structural pattern:

**Euro.svelte** - For European bicameral (uppercase/lowercase) alphabets
- Expects CSV schema: `char, char2, Scholarly, roman`
- Displays two rows: uppercase on top (from `char`), lowercase below (from `char2`)
- Both rows wrap horizontally with flexbox layout
- ✅ Good for: Greek, Russian, other Cyrillic variants, Latin-based European alphabets
- ❌ Not for: Scripts without cases, scripts with special organization
- **Note**: The `Scholarly` field can contain Latin equivalents or scholarly romanization but is not used for answer checking

**JP.svelte** - For scripts organized in fixed grids with null placeholders
- Hardcoded 5×11 gojūon grid layout
- Maps characters by `roman` field to specific positions
- ✅ Good for: Both Hiragana and Katakana (same structure)
- ❌ Not for: Scripts with different grid dimensions or organization

#### Option B: Create Custom Layout (Recommended for Most Non-European Scripts)

Most non-European scripts need custom layouts that respect their traditional organization. Create `src/lib/Chart/{ScriptName}.svelte`:

```svelte
<script>
 export let chars;
 export let info;
 function enter(c) {
     return e => {
         if (!e.isPrimary) return;
         info = c;
     }
 }
 function leave(e) {
     if (!e.isPrimary) return;
     info = undefined;
 }
 // Organize characters according to traditional/pedagogical arrangement
 // Example: group by phonetic categories, map romanizations to characters
 $: consonants = [
     ["b", "p", "m", "f"],
     ["d", "t", "n", "l"],
 ].map(row => row.map(target => chars.find(({roman}) => roman === target)));
</script>

<div class="container">
    {#each consonants as row}
        <div class="row">
            {#each row as c}
                <span on:pointerenter={enter(c)} on:pointerleave={leave}>
                    {c ? c.char : ''}
                </span>
            {/each}
        </div>
    {/each}
</div>

<style>
 /* Match JP.svelte minimal styling: */
 .container {
     width: 100%;
     max-width: 300px;
     user-select: none;
 }
 .row {
     display: flex;
 }
 span {
     padding: .2em;
     text-align: center;
 }
</style>
```

#### Layout Design Principles
- Research how native speakers learn/organize the script
- Group by phonetic features, stroke count, or traditional ordering
- Use sectioned layouts with headers for complex scripts (see `Bopomofo.svelte`)
- Keep styling minimal and consistent with `JP.svelte`

#### Real Examples
- **Bopomofo**: Custom layout grouped by phonetic categories (initials/medials/finals) - using Euro.svelte would be wrong
- **Japanese**: Custom 5-column grid following gojūon order - reused for both Hiragana/Katakana
- **Russian**: Euro.svelte works because it's a standard European bicameral alphabet

### 4. Register the Language

**Add to homepage** (`src/routes/+page.svelte`):
```javascript
const languages = [
    { name: 'Script Name (Language)', id: 'scriptid' },
    // or mark as WIP:
    { name: 'Script Name (Language)', id: 'scriptid', wip: true },
];
```

**Update Chart dispatcher** (`src/lib/Chart/Chart.svelte`):
```javascript
import YourLayout from './YourLayout.svelte'; // If custom

const pathMap = new Map([
    ['scriptid', YourLayout], // or Euro, or JP
    // ...existing entries...
])
```

### 5. Validation and Testing

#### Pre-Implementation Validation

Before creating layout components, validate your CSV file:

**Check for duplicate romanizations:**
```bash
# In the project root, run:
cut -d',' -f2 static/langs/yourscript.csv | sort | uniq -d
```
If this outputs anything besides the header line, you have duplicate romanizations that must be fixed!

**Check for missing characters:**
```bash
# View the CSV to ensure all char fields are filled:
cat static/langs/yourscript.csv
```
Look for lines where the character column is empty (e.g., `,roman,ipa` with nothing before first comma).

**Verify typeability:**
Manually type each romanization in the `roman` column to ensure it requires only standard keyboard keys.

#### Testing Checklist

- [ ] Every character displays correctly in the chart
- [ ] Hover shows character info panel
- [ ] All romanizations are typable on standard keyboard
- [ ] **No duplicate romanizations** (verified with validation command above)
- [ ] **No missing characters** in the CSV char column
- [ ] Quiz accepts answers (case-insensitive matching works)
- [ ] Layout reflects traditional/standard organization for that script
- [ ] Styling is consistent with other scripts (minimal padding, 300px max-width)
- [ ] No `undefined` values appearing in the UI

## Important Notes

### When Updating Shared Layouts
If you modify `Euro.svelte` or `JP.svelte`, you MUST:
1. Identify all consumers in `Chart.svelte` pathMap
2. Test ALL languages using that layout
3. Ensure no breaking changes
4. Consider if changes should be script-specific (→ create custom layout instead)

### Common Pitfalls
- ❌ Using letter NAMES instead of transliterations (e.g., "alpha" vs "a")
- ❌ **Duplicate romanizations** - multiple characters with same `roman` value (causes `chars.find()` to always return first match)
- ❌ **Missing characters** in CSV - empty `char` field breaks the layout
- ❌ Using Euro.svelte for non-European scripts (like Bopomofo or Arabic)
- ❌ Forgetting to test romanization typeability
- ❌ Ignoring traditional script organization
- ❌ Using special characters in romanization (ê, ü, etc.)
- ❌ Making breaking changes to shared layout components
- ❌ Not validating CSV before creating layout components

### Best Practices
- ✅ Research the script's traditional organization first
- ✅ Use the most widely-accepted romanization system
- ✅ **Validate CSV for duplicates and missing data BEFORE creating layout**
- ✅ Ensure every `roman` value is unique across all characters
- ✅ Create custom layouts for unique scripts
- ✅ Test every romanization by typing it yourself
- ✅ Match the minimal styling of existing components (`.2em` padding, `300px` max-width)
- ✅ When in doubt about romanization conflicts, consult Wikipedia's romanization page for that script

## Quick Reference: Existing Layouts

| Layout | Used By | CSV Schema | When to Use |
|--------|---------|------------|-------------|
| `Euro.svelte` | Russian, Greek, Armenian | `char,char2,Scholarly,roman` | European bicameral alphabets |
| `JP.svelte` | Hiragana, Katakana | `char,roman,ipa` | 5×11 gojūon-style grids |
| `Bopomofo.svelte` | Bopomofo | `char,roman,ipa` | Bopomofo only (custom phonetic grouping) |
| `Arabic.svelte` | Arabic | `char,roman,ipa` | Arabic only (RTL abjad layout) |
| `Georgian.svelte` | Georgian | `char,roman,ipa` | Georgian only (custom layout) |
| `Hangul.svelte` | Hangul | `char,roman,ipa` | Korean Hangul (custom layout) |
| `Thai.svelte` | Thai | `char,roman,ipa` | Thai only (custom layout) |

## Appendix: Common Romanization Systems by Script

When implementing a new script, consult these standard romanization systems:

- **Arabic**: ALA-LC, DIN 31635, or Arabic chat alphabet (for ASCII-only)
- **Chinese (Mandarin)**: Pinyin (official), Wade-Giles (legacy)
- **Chinese (Taiwanese)**: Bopomofo → Pinyin equivalents, or Tongyong Pinyin
- **Greek**: ISO 843, ALA-LC
- **Hebrew**: ISO 259, ALA-LC
- **Japanese**: Hepburn (most common), Kunrei-shiki (official)
- **Korean**: Revised Romanization (official), McCune-Reischauer (legacy)
- **Russian/Cyrillic**: ISO 9, BGN/PCGN, ALA-LC
- **Thai**: Royal Thai General System (official)

Always verify romanizations are typable with standard ASCII before implementation!

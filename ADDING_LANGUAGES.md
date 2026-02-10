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
char,roman,ipa
あ,a,a
い,i,i
```

**For scripts WITH uppercase/lowercase (Russian, Greek, etc.):**
```csv
char,char2,Scholarly,roman
А,а,a,a
Б,б,b,b
```

**Field definitions:**
- `char`: Uppercase character (displayed in first row)
- `char2`: Lowercase character (displayed in second row)
- `Scholarly`: Academic romanization (optional, for display only)
- `roman`: Transliteration used for answer checking (must be typable!)

#### CRITICAL Romanization Requirements

- ✅ Use ONLY standard keyboard characters (a-z, no special chars)
- ✅ Use the most standard/official romanization system
- ✅ All romanizations must be typable without special keyboards
- ❌ NEVER use: ê, ü, ñ, ø, or any accented characters
- ✅ Use alternatives: ie, v, n, o (respectively)
- The `roman` field is used for answer checking (case-insensitive)
- ⚠️ **CRITICAL**: Use transliterations (sound-based), NOT letter names!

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
- Test every romanization by typing it yourself!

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

### 5. Testing Checklist

- [ ] Every character displays correctly in the chart
- [ ] Hover shows character info panel
- [ ] All romanizations are typable on standard keyboard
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
- ❌ Using Euro.svelte for non-European scripts (like Bopomofo)
- ❌ Forgetting to test romanization typeability
- ❌ Ignoring traditional script organization
- ❌ Using special characters in romanization (ê, ü, etc.)
- ❌ Making breaking changes to shared layout components

### Best Practices
- ✅ Research the script's traditional organization first
- ✅ Use the most widely-accepted romanization system
- ✅ Create custom layouts for unique scripts
- ✅ Test every romanization by typing it yourself
- ✅ Match the minimal styling of existing components (`.2em` padding, `300px` max-width)

## Quick Reference: Existing Layouts

| Layout | Used By | CSV Schema | When to Use |
|--------|---------|------------|-------------|
| `Euro.svelte` | Russian | `char,char2,Scholarly,roman` | European bicameral alphabets |
| `JP.svelte` | Hiragana, Katakana | `char,roman,ipa` | 5×11 gojūon-style grids |
| `Bopomofo.svelte` | Bopomofo | `char,roman,ipa` | Bopomofo only (custom phonetic grouping) |

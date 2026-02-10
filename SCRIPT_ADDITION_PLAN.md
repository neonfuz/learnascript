
# Script Addition Plan for LearnAScript

## Overview
This document outlines the plan for adding new writing scripts to LearnAScript, ordered by implementation difficulty. Each script has been evaluated based on technical feasibility, including romanization complexity, layout requirements, and integration effort.

***CRITICAL*** Do not ask what to do. Always do the first task off the list, edit this file to check it as complete, and then stop
***CRITICAL*** Do not ask what to do. Always do the first task off the list, edit this file to it as complete, and then stop. 

## General Process for Adding Any Script

Follow these 5 steps for each new script:

1. **Research traditional organization & romanization system**
   - How is the script typically taught or organized?
   - What's the most widely-used, standard romanization?
   - Are there any special layout requirements?

2. **Create CSV data file in `/static/langs/`**
   - For scripts WITHOUT case: `char,roman,ipa`
   - For scripts WITH case: `char,char2,Scholarly,roman`
   - ⚠️ **CRITICAL**: All romanizations must be typable with standard keyboard (a-z only, no ê/ü/ñ/ø)

3. **Create or choose layout component in `src/lib/Chart/`**
   - Reuse `Euro.svelte` for European bicameral alphabets
   - Reuse `JP.svelte` for 5×11 grid layouts (rare)
   - Create custom layout for most non-European scripts

4. **Register the language**
   - Add to language list in `src/routes/+page.svelte`
   - Import and map layout in `src/lib/Chart/Chart.svelte`

5. **Test thoroughly**
   - All characters display correctly
   - All romanizations are typable on standard keyboard
   - Quiz accepts answers correctly
   - Layout reflects traditional organization

See [ADDING_LANGUAGES.md](ADDING_LANGUAGES.md) for comprehensive implementation details.

---

## Scripts to Add (Ordered by Difficulty)

### ✅ Current Status
- [x] Russian (Cyrillic)
- [x] Japanese (Hiragana)
- [x] Japanese (Katakana)
- [x] Bopomofo (Chinese)
- [x] Greek (Greek)
- [x] Korean Hangul (Basic Jamo)
- [x] Georgian (Mkhedruli)

### 📝 Planned Additions

#### 1. Greek Alphabet - **EASIEST** (2-3 hours) ✅ COMPLETED
- [x] **Implementation steps:**
  - Reuse `Euro.svelte` layout (same as Russian)
  - Create `greek.csv` with schema: `char,char2,Scholarly,roman`
  - Use standard romanization: `alpha, beta, gamma, delta, epsilon, zeta, eta, theta, iota, kappa, lambda, mu, nu, xi, omicron, pi, rho, sigma, tau, upsilon, phi, chi, psi, omega`
  - Register in `+page.svelte` and `Chart.svelte`
- **Speakers:** 13 million
- **Why easy:** Bicameral European alphabet, can reuse existing Euro.svelte layout
- **Romanization:** All typable (alpha, beta, gamma, etc.)

#### 2. Korean Hangul (Basic Jamo) - **EASY** (4-6 hours) ✅ COMPLETED
- [x] **Implementation steps:**
  - Create `hangul.csv` with 24 consonants + 21 vowels
  - Use Revised Romanization of Korean
  - Consonants: `g, n, d, r, m, b, s, ng, j, ch, k, t, p, h` (+ doubled versions)
  - Vowels: `a, e, i, o, u, eo, ae, ya, yeo, yo, yu, yae, ui, wa, wae, wo, we, wi, eu, ui`
  - Create custom `Hangul.svelte` layout grouping consonants and vowels separately
  - Register in both files
- **Speakers:** 81 million
- **Why easy:** Straightforward romanization, clear structure, featural alphabet
- **Romanization:** All typable with standard keyboard
- **Note:** Starting with basic jamo (letters), not syllable blocks

#### 3. Georgian (Mkhedruli) - **MODERATE** (6-8 hours) ✅ COMPLETED
- [x] **Implementation steps:**
  - Create `georgian.csv` with 33 letters
  - Use standard Georgian romanization (National system)
  - Schema: `char,roman,ipa` (unicameral - no uppercase/lowercase)
  - Create custom `Georgian.svelte` showing traditional alphabetical order
  - Register in both files
- **Speakers:** 4 million
- **Why moderate:** Unique script requiring custom layout, but straightforward structure
- **Romanization:** Standard system is fully typable

#### 4. Armenian Alphabet - **MODERATE** (6-8 hours)
- [x] **Implementation steps:**
  - Create `armenian.csv` with 38 letters (uppercase + lowercase)
  - Can reuse `Euro.svelte` layout (has case variants)
  - Schema: `char,char2,Scholarly,roman`
  - Use standard Armenian romanization
  - Register in both files
- **Speakers:** 7 million
- **Why moderate:** Similar to Greek, can reuse Euro.svelte
- **Romanization:** Standard romanization is typable

#### 5. Thai Script - **MODERATE** (8-10 hours) ✅ COMPLETED
- [x] **Implementation steps:**
  - Create `thai.csv` with 44 consonants + vowels
  - Use RTGS (Royal Thai General System) romanization
  - Schema: `char,roman,ipa`
  - Create custom `Thai.svelte` layout grouped by consonant classes:
    - Middle class (9 consonants)
    - High class (11 consonants)
    - Low class (24 consonants)
    - Vowels section
  - Ensure all romanizations are typable without tone marks
  - Register in both files
- **Speakers:** 60 million
- **Why moderate:** Complex traditional groupings, many characters
- **Romanization:** RTGS is mostly typable (avoid tone marks)

#### 6. Arabic Alphabet (Basic) - **MODERATE-HARD** (10-12 hours) ✅ COMPLETED
- [x] **Implementation steps:**
  - Create `arabic.csv` with 28 basic letters
  - Use standard Arabic romanization (simplified, no diacritics)
  - Schema: `char,roman,ipa`
  - Create custom `Arabic.svelte` layout:
    - Show isolated or final forms (simpler than all 4 forms)
    - Display in traditional alphabetical order (abjad or hijaʾi)
    - Consider RTL display (may need CSS `direction: rtl`)
  - Test thoroughly for RTL rendering issues
  - Register in both files
- **Speakers:** 300+ million (across dialects)
- **Why moderate-hard:** RTL considerations, context-dependent letter forms
- **Romanization:** Standard system without special characters (b, t, th, j, h, kh, d, dh, r, z, s, sh, s, d, t, z, ', gh, f, q, k, l, m, n, h, w, y)
- **Note:** Start with basic alphabet before considering diacritics/vowel marks

#### 7. Hebrew Alphabet - **MODERATE-HARD** (10-12 hours)
- [ ] **Implementation steps:**
  - Create `hebrew.csv` with 22 letters + 5 final forms
  - Use standard Hebrew romanization (without special characters)
  - Schema: `char,roman,ipa`
  - Create custom `Hebrew.svelte` layout:
    - Show traditional alphabetical order
    - Handle RTL display (CSS `direction: rtl`)
    - Display final forms appropriately
  - Decide: include vowel points (nikkud) or just consonants?
  - Test RTL rendering thoroughly
  - Register in both files
- **Speakers:** 9 million (native)
- **Why moderate-hard:** RTL display, final forms, vowel point decision
- **Romanization:** Standard system is typable (aleph, bet, gimel, dalet, etc.)

#### 8. Devanagari (Hindi) - **HARD** (15-20 hours)
- [ ] **Implementation steps:**
  - Create `devanagari.csv` with ~50 basic characters
  - Use IAST or ISO romanization (MUST be typable - no ṭ/ḍ/ṅ/ś/ṣ)
  - Alternative: Use simplified romanization (t/d/n/s instead of special chars)
  - Schema: `char,roman,ipa`
  - Create custom `Devanagari.svelte` layout:
    - Group vowels (independent forms)
    - Group consonants (by place of articulation)
    - Consider showing basic consonant forms only (abugida complexity)
  - Handle abugida system complexity (consonant-vowel combinations)
  - May need multiple quiz modes (letters vs. combinations)
  - Register in both files
- **Speakers:** 600+ million
- **Why hard:** Abugida system, many characters, complex romanization
- **Romanization:** Must find/create fully typable system (major challenge)
- **Note:** High impact but significant implementation effort

---

## Priority Recommendations

### Quick Wins (Start Here)
1. **Greek** - Fastest to implement, reuses existing infrastructure
2. **Hangul** - High learning value, clean implementation

### Medium Effort
3. **Georgian** or **Armenian** - Good cultural diversity additions
4. **Thai** - Significant user base, moderate complexity

### Advanced Projects
5. **Arabic** or **Hebrew** - RTL rendering adds complexity
6. **Devanagari** - Highest impact but most complex

---

## Technical Constraints Reminder

### ⚠️ Critical Requirements
- **All romanizations must be typable with a-z only** (no accented characters)
- Layouts must reflect traditional/pedagogical organization
- Test every romanization by actually typing it
- Maintain consistency with existing minimal styling (`.2em` padding, `300px` max-width)

### When in Doubt
- Refer to [ADDING_LANGUAGES.md](ADDING_LANGUAGES.md) for detailed guidance
- Look at existing implementations (Russian, Hiragana, Katakana, Bopomofo)
- Create custom layouts rather than forcing scripts into Euro/JP layouts

---

## Progress Tracking

Mark items as you complete them:
- [ ] = Not started
- [WIP] = Work in progress
- [x] = Completed

Last updated: 2026-02-09

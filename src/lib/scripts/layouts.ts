import type { Layout } from '#lib/scripts/types.js';

/** Chart arrangements for the scripts that don't use the default one (see `Script.layout`). */
export const layouts = {
	hebrew: [
		{ title: 'Letters', rows: [[...'אבגדהוזחטיכלמנסעפצקרשת']] },
		{ title: 'Final Forms', rows: [[...'ךםןףץ']] },
		{ title: 'Dotted Forms', rows: [['בּ', 'כּ', 'פּ', 'שׁ', 'שׂ']] }
	],
	hindi: [
		{
			title: 'Vowels',
			rows: [
				['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ'],
				['ए', 'ऐ', 'ओ', 'औ']
			]
		},
		{
			title: 'Vowel Signs (Matras)',
			rows: [
				['ा', 'ि', 'ी', 'ु', 'ू', 'ृ'],
				['े', 'ै', 'ो', 'ौ']
			]
		},
		{ title: 'Other Signs', rows: [['ं', 'ँ', 'ः']] },
		{
			title: 'Consonants',
			rows: [
				['क', 'ख', 'ग', 'घ', 'ङ'],
				['च', 'छ', 'ज', 'झ', 'ञ'],
				['ट', 'ठ', 'ड', 'ढ', 'ण'],
				['त', 'थ', 'द', 'ध', 'न'],
				['प', 'फ', 'ब', 'भ', 'म'],
				['य', 'र', 'ल', 'व'],
				['श', 'ष', 'स', 'ह']
			]
		},
		{ title: 'Consonants with Nukta', rows: [['क़', 'ख़', 'ग़', 'ज़', 'ड़', 'ढ़', 'फ़']] },
		{ title: 'Common Conjuncts', rows: [['क्ष', 'त्र', 'ज्ञ', 'श्र']] }
	],
	hiragana: [
		{
			grid: true,
			rows: [
				['あ', 'か', 'さ', 'た', 'な', 'は', 'ま', 'や', 'ら', 'わ', 'ん'],
				['い', 'き', 'し', 'ち', 'に', 'ひ', 'み', null, 'り', null, null],
				['う', 'く', 'す', 'つ', 'ぬ', 'ふ', 'む', 'ゆ', 'る', null, null],
				['え', 'け', 'せ', 'て', 'ね', 'へ', 'め', null, 'れ', null, null],
				['お', 'こ', 'そ', 'と', 'の', 'ほ', 'も', 'よ', 'ろ', 'を', null]
			]
		}
	],
	katakana: [
		{
			grid: true,
			rows: [
				['ア', 'カ', 'サ', 'タ', 'ナ', 'ハ', 'マ', 'ヤ', 'ラ', 'ワ', 'ン'],
				['イ', 'キ', 'シ', 'チ', 'ニ', 'ヒ', 'ミ', null, 'リ', null, null],
				['ウ', 'ク', 'ス', 'ツ', 'ヌ', 'フ', 'ム', 'ユ', 'ル', null, null],
				['エ', 'ケ', 'セ', 'テ', 'ネ', 'ヘ', 'メ', null, 'レ', null, null],
				['オ', 'コ', 'ソ', 'ト', 'ノ', 'ホ', 'モ', 'ヨ', 'ロ', 'ヲ', null]
			]
		}
	],
	bopomofo: [
		{
			title: 'Initials (聲母)',
			rows: [
				['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ'],
				['ㄉ', 'ㄊ', 'ㄋ', 'ㄌ'],
				['ㄍ', 'ㄎ', 'ㄏ'],
				['ㄐ', 'ㄑ', 'ㄒ'],
				['ㄓ', 'ㄔ', 'ㄕ', 'ㄖ'],
				['ㄗ', 'ㄘ', 'ㄙ']
			]
		},
		{ title: 'Medials (介音)', rows: [['ㄧ', 'ㄨ', 'ㄩ']] },
		{
			title: 'Finals (韻母)',
			rows: [
				['ㄚ', 'ㄛ', 'ㄜ', 'ㄝ'],
				['ㄞ', 'ㄟ', 'ㄠ', 'ㄡ'],
				['ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ']
			]
		}
	],
	hangul: [
		{
			title: 'Basic Consonants (자음)',
			rows: [
				['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
				['ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
				['ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']
			]
		},
		{ title: 'Double Consonants (쌍자음)', rows: [['ㄲ', 'ㄸ', 'ㅃ', 'ㅆ', 'ㅉ']] },
		{
			title: 'Basic Vowels (모음)',
			rows: [
				['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'],
				['ㅐ', 'ㅔ']
			]
		},
		{
			title: 'Y-Vowels (야/여/요/유)',
			rows: [
				['ㅑ', 'ㅕ', 'ㅛ', 'ㅠ'],
				['ㅒ', 'ㅖ']
			]
		},
		{
			title: 'W-Vowels & Diphthongs (와/워)',
			rows: [
				['ㅘ', 'ㅙ', 'ㅚ'],
				['ㅝ', 'ㅞ', 'ㅟ', 'ㅢ']
			]
		}
	],
	georgian: [
		{
			rows: [
				['ა', 'ბ', 'გ', 'დ', 'ე', 'ვ', 'ზ', 'თ', 'ი'],
				['კ', 'ლ', 'მ', 'ნ', 'ო', 'პ', 'ჟ', 'რ', 'ს'],
				['ტ', 'უ', 'ფ', 'ქ', 'ღ', 'ყ', 'შ', 'ჩ', 'ც'],
				['ძ', 'წ', 'ჭ', 'ხ', 'ჯ', 'ჰ']
			]
		}
	],
	thai: [
		// Consonants by tone class, each in alphabetical order. ฃ and ฅ are obsolete.
		{ title: 'Middle Class (อักษรกลาง)', rows: [['ก', 'จ', 'ฎ', 'ฏ', 'ด', 'ต', 'บ', 'ป', 'อ']] },
		{
			title: 'High Class (อักษรสูง)',
			rows: [['ข', 'ฃ', 'ฉ', 'ฐ', 'ถ', 'ผ', 'ฝ', 'ศ', 'ษ', 'ส', 'ห']]
		},
		{
			title: 'Low Class (อักษรต่ำ)',
			rows: [
				['ค', 'ฅ', 'ฆ', 'ง', 'ช', 'ซ', 'ฌ', 'ญ'],
				['ฑ', 'ฒ', 'ณ', 'ท', 'ธ', 'น', 'พ', 'ฟ'],
				['ภ', 'ม', 'ย', 'ร', 'ล', 'ว', 'ฬ', 'ฮ']
			]
		},
		{
			// Each short vowel comes just before its long partner (ะ ั then า, ิ then ี, ...).
			title: 'Vowels (สระ)',
			rows: [
				['ะ', 'ั', 'า', 'ำ'],
				['ิ', 'ี', 'ึ', 'ื', 'ุ', 'ู'],
				['เ', 'แ', 'โ', 'ใ', 'ไ']
			]
		}
	],
	arabic: [
		{
			// Traditional hijāʾī order, grouped by letter shape. Shown right to left.
			rows: [
				['ا', 'ب', 'ت', 'ث'],
				['ج', 'ح', 'خ'],
				['د', 'ذ', 'ر', 'ز'],
				['س', 'ش', 'ص', 'ض'],
				['ط', 'ظ', 'ع', 'غ'],
				['ف', 'ق', 'ك'],
				['ل', 'م', 'ن', 'ه'],
				['و', 'ي']
			]
		}
	]
} satisfies Record<string, Layout>;

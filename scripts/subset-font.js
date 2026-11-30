/**
  `npm run subset`
    devで新しい記事確認用

    `node scripts/subset-font.js A B`
      A : {fonts-src/anotherFont.ttf}       : 元のフォントは.ttf
      B : {public/fonts/exportName.woff2}   : 出力するのは.woff2
      新しいフォントを試したい時に使う

      SipsprsでPythonのワンライナーでやっていたフォントのサブセット化をAstroのBuild毎に行わせるためのNode.js
**/

import fs         from 'node:fs';         // globが使える。Syncが最後に付いたものはawait不要
import path       from 'node:path';       // パスをjoinしたり、絶対パスにresolve、dirnameやbasename(ファイル名)だけを取り出すためのモジュール
import subsetFont from 'subset-font';

const root        = path.resolve(import.meta.dirname, '..');
const sourceDir   = path.join(root, 'fonts-src');             // root/fonts-src
const outputDir   = path.join(root, 'public', 'fonts');       // root/public/fonts

const extensions  = ['md', 'mdx', 'astro'];
const files       = fs.globSync(`src/**/*.{${extensions.join(',')}}`, { cwd: root });     // root/src/**/*.{extensions}
const readText    = (file) => fs.readFileSync(path.join(root, file), 'utf8');             // eg: 'ここはどこ'
const uniqueChars = new Set(files.map(readText).join(''));                                // eg: {'こ', 'は', 'ど'}

const fonts       = [
  // 元のフォント                                           サブセット化したフォント
  [path.join(sourceDir, 'ZenOldMincho-Regular.ttf'),        path.join(outputDir, 'ZenOldMincho-Subset.woff2')],
];

// https://www.unicode.org/Public/18.0.0/charts/
// 数値の先頭を0xにすると16進数の宣言になる
const U0000 = [0x0000, 0x007f]; // Basic Latin                    https://www.unicode.org/Public/18.0.0/charts/PDF/U0000.pdf
const U0080 = [0x0080, 0x00ff]; // Latin-1 Supplement             https://www.unicode.org/Public/18.0.0/charts/PDF/U0080.pdf
const U2000 = [0x2000, 0x206f]; // General Punctuation            https://www.unicode.org/Public/18.0.0/charts/PDF/U2000.pdf
const U3000 = [0x3000, 0x303f]; // CJK Symbols and Punctuation    https://www.unicode.org/Public/18.0.0/charts/PDF/U3000.pdf
const U3040 = [0x3040, 0x309f]; // Hiragana                       https://www.unicode.org/Public/18.0.0/charts/PDF/U3040.pdf
const U30A0 = [0x30a0, 0x30ff]; // Katakana                       https://www.unicode.org/Public/18.0.0/charts/PDF/U30A0.pdf
const UFF00 = [0xff00, 0xffef]; // Halfwidth and Fullwidth Forms  https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf

const latin = [U0000, U0080, U2000];
const japan = [U3000, U3040, U30A0, UFF00];

const necessary       = [...latin, ...japan];
const necessaryChars  = []; // 下のfor文で定義
for (const [start, end] of necessary) {
  for (let cp = start; cp <= end; cp++) necessaryChars.push(String.fromCodePoint(cp));
}

const sufficientChars = [...new Set([...uniqueChars, ...necessaryChars])].join('');     // サブセット化する文字の一覧

async function makeSubset(sourceFont, outputFont) {
  const subset  = await subsetFont(fs.readFileSync(sourceFont), sufficientChars, { targetFormat: 'woff2' });
  const nKB     = (subset.length / 1024).toFixed(1);
  fs.mkdirSync(path.dirname(outputFont), { recursive: true });  // recursive = true => 既にフォルダがあれば新たに作らない
  fs.writeFileSync(outputFont, subset);
  console.log(`サブセット化 : ${path.basename(outputFont)} | (${nKB}KB)`);
}

async function main() {
  const [sourceFont, outputFont] = process.argv.slice(2);       // コマンドライン引数(A/B)

  if (sourceFont && outputFont) {
    await makeSubset(sourceFont, outputFont);
    return;
  }

  for (const [sourceFont, outputFont] of fonts) {
    await makeSubset(sourceFont, outputFont);
  }
}

await main();

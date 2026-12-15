---
title: 'ミュージアムサイトの左端'
bigTitle: 'Visit'
emphasis: 'visit.'
headline: 'Plan your {emphasis}'
excerpt: 'ブログって形式ばって書いちゃうと大変なのを久々に思い出しました。'
author: 'nilferum'
date: 2026-12-16
cover: '/images/museum-globe-escalator.webp'
featured: true
pageNumber: 'NO. 05'
tags: ['Design', 'UI', 'Diary']
---

ブログって形式ばって書いちゃうと大変なのを久々に思い出しました。<br>
DockerがどうだのWSLがどうだの、書きたいことは色々あったんですが、きちんとまとまった文章にしようとするとなかなか大変です。なので今回は、そのハードルを自分で下げる意味も込めて、ラフに書いていこうと思います。

---

## ミュージアム

色々あって、いわゆるミュージアム(美術館、博物館、科学館など)のWebサイトを見て回る機会があったんですが、そこで面白い発見がありました。グローバルメニューの左端、つまり最初に目に入る位置に何が置かれているか、という話です。

![THE METのheader](/images/met-header.webp)
例1 : メトロポリタン美術館

![The British Museumのheader](/images/british-museum-visit-menu.webp)
例2 : 大英博物館

![MoMAのheader](/images/moma-header.webp)
![MoMAのVisitメニュー](/images/moma-visit-menu.webp)
例3 : MoMA

## 統計部分

いくつか見ているうちに興味が湧いてきたので、ちょっとした統計を取ってみました。

数えたのは、「Visit」(あるいは所在地、アクセスなど)と呼べる項目が、グローバルメニューの左端にあるサイトの数です。<br>
対象は国内と海外それぞれ12件ずつ、合わせて24件。個人的な知識と偏見で選びました。

左端に置かれていたものの内訳はこうです。

- Visit系 : 13件(国内6/12、海外7/12)
- チケット予約ページ : 3件
- 展示･催し物系 : 4件
- その他 : 4件

面白いことに、Visit系はほぼ50%。国内でも海外でもほぼ半分です(アムステルダムのRijksmuseumだけは判定に悩みましたが)。<br>
残りの11件も、3・4・4と綺麗に分かれました。

次に、CTAについて。<br>
明確なCTAがあるサイトは国内4件、海外8件の計12件と、こちらは奇妙な分かれ方をしています。そしてこの12件のうち9件で、CTAに入っているのはチケットでした。

なお、今回の24件には入館無料のミュージアムが5件含まれています。

## 結論

と、文章で統計データを並べてもわかりづらいので、このへんで切り上げて結論を書きます。

- チケットページを目立たせているサイトは、有料ミュージアム19件(24件から無料の5件を除いた数)のうち12件。メニュー左端に置いている3件と、CTAにしている9件の合計です。
- アクセスを目立たせているサイトも約半数(左端がVisit系だった13件)。

統計を取るついでに、もうひとつ気になったことがあります。アクセスのページと料金のページを分けているかどうかです。<br>
別ページに分けているサイトが24件中14件、同一ページにまとめているサイトが24件中10件でした。国内外の内訳はこうなります。

- 同一ページの10件 : 海外70%(7件)、国内30%(3件)
- 別ページの14件 : 海外約35%(5件)、国内約65%(9件)

海外はまとめる側、国内は分ける側に寄っていて、傾向がちょうど逆になっているのも興味深いところでした。

見てるだけで満足しちゃって、言語化へのモチベーションはそこまで高くないのですが、数えてみるとなかなか面白い結果でした。

## 使ったサンプル

海外<br>
[MoMA](https://www.moma.org/) / [British Museum](https://www.britishmuseum.org/) / [The Met](https://www.metmuseum.org/) / [Musée du Louvre](https://www.louvre.fr/en) / [Rijksmuseum](https://www.rijksmuseum.nl/en) / [Museo del Prado](https://www.museodelprado.es/en) / [Tate Modern](https://www.tate.org.uk/) / [Science Museum](https://www.sciencemuseum.org.uk/) / [Natural History Museum](https://www.nhm.ac.uk/) / [NASM](https://airandspace.si.edu/) / [Deutsches Museum](https://www.deutsches-museum.de/en) / [Exploratorium](https://www.exploratorium.edu/)

国内<br>
[東博](https://www.tnm.jp/) / [京博](https://www.kyohaku.go.jp/) / [国立西洋美術館](https://www.nmwa.go.jp/) / [国立新美術館](https://www.nact.jp/) / [森美術館](https://www.mori.art.museum/) / [MOT](https://www.mot-art-museum.jp/) / [金沢21世紀美術館](https://www.kanazawa21.jp/) / [民博](https://www.minpaku.ac.jp/) / [科博](https://www.kahaku.go.jp/) / [未来館](https://www.miraikan.jst.go.jp/) / [名古屋市科学館](https://www.ncsm.city.nagoya.jp/) / [大阪市立科学館](https://www.sci-museum.jp/)

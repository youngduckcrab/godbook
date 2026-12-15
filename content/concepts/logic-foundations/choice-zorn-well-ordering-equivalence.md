---
title: 선택 공리, 초른 보조정리, 정렬 정리
title_en: The Axiom of Choice, Zorn's Lemma, and the Well-Ordering Theorem
aliases: [선택 공리와 초른 보조정리의 동치, 초른 보조정리와 선택 공리, 엄격한 상계가 없는 사슬, equivalence of the axiom of choice and Zorn's lemma, unbounded chain lemma]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: undergrad
summary: "선택 공리, 모든 집합을 정렬할 수 있다는 문장, 모든 두 집합의 크기를 비교할 수 있다는 문장, 모든 전사가 오른쪽 역을 갖는다는 문장, 초른 보조정리의 전역 꼴, 모든 부분순서집합에 엄격한 상계가 없는 사슬이 있다는 문장이 서로 같다는 것을 증명한다. 이 사이트는 이 문장들 가운데 어느 것도 받아들이지 않는다."
requires: [set, power-set, function, comparing-cardinalities, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, chain-bounding-lemma, well-ordered-set, choice-function, section-of-a-surjection, choice-and-well-ordering-equivalence, extension-order-on-partial-functions, zorn-lemma, zorn-lemma-gives-choice-function]
proof: full
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "1. Introduction, p.1; 3. Chain Bounding and applications, Lemma 6 (Unbounded Chain), Corollary 7 (Zorn), Corollary 8 과 그 앞 문장, p.3"
    checked: original
    note: "(1)의 (바)는 출처의 Lemma 6 (Unbounded Chain) 의 결론 'For every poset P there exists a chain C ⊆ P with no strict upper bound' 이다. 출처는 Lemma 6 을 선택 공리를 가정해 증명하고, 'Since Zorn’s Lemma implies AC, we immediately have' 로 Corollary 8 'The Unbounded Chain Lemma is equivalent to AC over Zermelo-Fraenkel set theory.' 을 적는다. 초른 보조정리에서 선택 공리가 나온다는 것은 출처에 증명이 없고, 이 항목은 그것을 zorn-lemma-gives-choice-function 의 (2)와 (4)로 증명했다. (가)에서 (바), (바)에서 (마)로 가는 길은 출처의 Lemma 6 과 Corollary 7 의 증명과 같다."
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, AC4, sep-ac.txt:142–146; 3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:459–463, 538–540, 555–563; 4. Mathematical Applications of the Axiom of Choice, sep-ac.txt:573–581"
    checked: original
    note: "출처는 초른 보조정리와 선택 공리가 집합론적으로 같지만 앞의 것을 뒤의 것에서 끌어내기가 거꾸로보다 훨씬 어렵다고 적는다(sep-ac.txt:538–540). 출처의 연표는 1933년 함부르크에서 처음 적힌 초른 보조정리를 슈발레와 아르틴이 곧 받아들였고, 초른 보조정리가 선택 공리를 준다는 것, 곧 둘이 (집합론의 나머지 공리 위에서) 같다는 것을 처음 알아챈 사람이 아르틴인 것으로 보인다고 적는다(555–563). 출처는 정렬 정리가 체르멜로의 1904년 증명 뒤 곧 선택 공리와 같다는 것이 알려졌다고 적는다(577–581). (1)의 (라)는 출처의 'AC4: Any surjective function has a right inverse.'(142–146)이다. 출처는 초른 보조정리를 'Every nonempty inductive partially ordered set has a maximal element.' 로 진술한다(459–463). 확인 질문 '(마)의 가정을 \"$P$의 공집합이 아닌 모든 사슬이 $P$ 안에 상계를 가지면\"으로 바꾸면 그 문장은 선택 공리와 같은가?'는 출처처럼 P 가 공집합이 아니라는 것을 따로 두지 않을 때 공집합인 사슬이 그 구실을 한다는 것을 다룬다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 꼴 진술과 ZL ⇒ AC 증명 확인, SEP·Incatasciato 위치 대조."
added: 2026-12-15
---

:::statement
이 사이트는 아래 (1)과 (2)에 나오는 문장들 가운데 어느 것도 받아들이지 않는다. 이 항목이 증명하는 것은 그 문장들이 함께 성립하거나 함께 성립하지 않는다는 것뿐이다.

선택함수와 선택 공리는 [[choice-function|선택함수]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]], 오른쪽 역은 [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 것이다. 부분순서집합은 [[partial-order|부분순서와 전순서]], 상계, 엄격한 상계, 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, $\operatorname{Ch}(P)$는 [[chain-bounding-lemma|사슬 유계 보조정리]], 부분 선택함수의 부분순서집합 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$는 [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 것이다.

1. (전역 꼴) 다음 여섯 문장은 서로 같다. 곧 어느 하나를 받아들이면 나머지를 모두 증명할 수 있다.
   - (가) 선택 공리: 모든 집합에 선택함수가 있다.
   - (나) 모든 집합을 정렬할 수 있다.
   - (다) 모든 집합 $A$, $B$에 대하여 $|A| \le |B|$이거나 $|B| \le |A|$이다.
   - (라) 모든 집합 $A$, $B$와 모든 전사 $g : B \to A$에 대하여 $g$는 오른쪽 역을 갖는다.
   - (마) (**초른 보조정리**의 전역 꼴) 모든 부분순서집합 $(P, \preceq)$에 대하여, $P$의 모든 사슬이 $P$ 안에 상계를 가지면 $P$는 극대 원소를 갖는다.
   - (바) 모든 부분순서집합 $(P, \preceq)$에 엄격한 상계를 갖지 않는 사슬이 있다. 곧 $C$의 엄격한 상계인 $P$의 원소가 없는 $C \in \operatorname{Ch}(P)$가 있다.
2. (부분 선택함수의 부분순서집합에서만) (가)는 다음 문장과 같다.
   - (사) 모든 집합 $X$에 대하여 $(\operatorname{Sel}(\mathscr{P}(X) - \{\emptyset\}), \subseteq)$는 극대 원소를 갖는다.

   곧 (마)를 이 꼴의 부분순서집합에서만 받아들여도 (가)가 나온다.
:::

:::english
This site accepts none of the sentences appearing in (1) and (2) below. What this entry proves is only that they hold together or fail together.

Choice functions and the axiom of choice, well-orderability, the notation $|A| \le |B|$, right inverses, partially ordered sets, upper bounds, strict upper bounds, maximal elements, chains, $\operatorname{Ch}(P)$, and the partially ordered set $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ of partial choice functions are as defined earlier.

1. (Global forms) The following six sentences are equivalent; that is, if any one of them is accepted, all the others can be proved.
   - (a) The axiom of choice: every set has a choice function.
   - (b) Every set can be well-ordered.
   - (c) For all sets $A$ and $B$, $|A| \le |B|$ or $|B| \le |A|$.
   - (d) For all sets $A$, $B$ and every surjection $g : B \to A$, $g$ has a right inverse.
   - (e) (Global form of **Zorn's lemma**) For every partially ordered set $(P, \preceq)$, if every chain of $P$ has an upper bound in $P$, then $P$ has a maximal element.
   - (f) Every partially ordered set $(P, \preceq)$ has a chain with no strict upper bound; that is, there is $C \in \operatorname{Ch}(P)$ such that no element of $P$ is a strict upper bound of $C$.
2. (Only on posets of partial choice functions) (a) is equivalent to the following sentence.
   - (g) For every set $X$, $(\operatorname{Sel}(\mathscr{P}(X) - \{\emptyset\}), \subseteq)$ has a maximal element.

   That is, accepting (e) only for partially ordered sets of this form already yields (a).
:::

## 직관

여섯 문장은 하나의 고리로 이어집니다. 선택함수가 있으면 [[chain-bounding-lemma|사슬 유계 보조정리]]로 엄격한 상계가 없는 사슬을 찾을 수 있고, 그런 사슬의 상계는 극대 원소이며, 부분 선택함수들의 극대 원소는 선택함수입니다. 곧 (가)에서 (바), (바)에서 (마), (마)에서 (가)로 한 바퀴 돌아옵니다. (나), (다), (라)는 5단원에서 이미 (가)와 같다는 것을 보였습니다.

고리의 세 걸음 가운데 선택함수가 쓰이는 곳은 (가)에서 (바)로 가는 걸음뿐입니다. 다른 두 걸음은 [[zorn-lemma|초른 보조정리]]의 (1)과 [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 (4)로, 어느 집합의 선택함수도 가정하지 않고 증명됩니다.

이 사이트가 이 문장들을 받아들이지 않으므로, 이 항목은 "모든 부분순서집합에 극대 원소가 있다"를 쓸 수 있게 해 주지 않습니다. 이 사이트에서 초른 보조정리를 쓰려면 [[zorn-lemma|초른 보조정리]]의 (2)–(4)처럼 필요한 선택함수가 있어야 합니다. 그 부분순서집합을 정렬할 수 있으면 그런 선택함수가 있습니다.

## 증명

:::idea
(가) ⇒ (바) ⇒ (마) ⇒ (가)의 고리를 만들고, (나), (다), (라)는 5단원의 동치에 맡깁니다.
:::

:::hint
(마)에서 (가)로 갈 때는 집합 $X$마다 부분순서집합 하나를 만들어 (마)를 그 하나에만 씁니다.
:::

:::proof
**1의 증명.** (가)에서 (바): (가)를 받아들이고 $(P, \preceq)$를 부분순서집합이라 하자. (가)에 의해 집합 $P$에 선택함수 $c$가 있다. $c$는 $\mathscr{P}(P) - \{\emptyset\}$에서 $P$로의 함수로서 공집합이 아닌 모든 $A \subseteq P$에서 $c(A) \in A$이므로, [[chain-bounding-lemma|사슬 유계 보조정리]]의 (3)에 의해 $(P, \preceq)$에는 엄격한 상계를 갖지 않는 사슬이 있다. 곧 (바)가 성립한다.

(바)에서 (마): (바)를 받아들이고 $(P, \preceq)$를 모든 사슬이 $P$ 안에 상계를 갖는 부분순서집합이라 하자. (바)에 의해 $C$의 엄격한 상계인 $P$의 원소가 없는 $C \in \operatorname{Ch}(P)$가 있다. 곧 [[zorn-lemma|초른 보조정리]]의 기호로 $\operatorname{SU}(C) = \emptyset$이다. 초른 보조정리의 (1)에 의해 $P$는 극대 원소를 갖는다. 곧 (마)가 성립한다.

(마)에서 (가): (마)를 받아들이고 $X$를 집합이라 하자. $\mathcal{A} = \mathscr{P}(X) - \{\emptyset\}$은 $\emptyset$을 원소로 갖지 않는 $X$의 집합족이다. [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 (2)에 의해 부분순서집합 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 모든 사슬은 $\operatorname{Sel}(\mathcal{A})$ 안에 상계를 가지므로, (마)에 의해 이 부분순서집합은 극대 원소를 갖는다. 같은 항목의 (4)에 의해 $X$에 선택함수가 있다. 곧 (가)가 성립한다.

(가), (나), (다), (라)가 서로 같다는 것은 [[choice-and-well-ordering-equivalence|선택 공리와 정렬 정리의 동치]]의 (4)이다. 위의 고리에 의해 (가), (바), (마)도 서로 같으므로 여섯 문장은 모두 서로 같다.

**2의 증명.** (가)를 받아들이면 모든 집합 $X$에 선택함수가 있으므로 [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 (4)의 마지막 문장에 의해 $(\operatorname{Sel}(\mathscr{P}(X) - \{\emptyset\}), \subseteq)$는 극대 원소를 갖는다. 곧 (사)가 성립한다. 거꾸로 (사)를 받아들이면 모든 집합 $X$에서 같은 문장에 의해 $X$에 선택함수가 있다. 곧 (가)가 성립한다. 마지막 문장은 (마)에서 (가)로 가는 1의 증명이 (마)를 이 꼴의 부분순서집합에만 썼다는 것을 다시 적은 것이다.
:::

## 예시와 반례

:::counterexample[엄격한 상계 대신 상계를 쓴 문장]
(바)의 "엄격한 상계"를 "상계"로 바꾼 문장, 곧 "모든 부분순서집합에 상계를 갖지 않는 사슬이 있다"는 선택 공리와 같은 문장이 아니라 거짓인 문장입니다. 원소가 하나인 $P = \{a\}$에 순서 $\{(a, a)\}$를 주면 사슬은 $\emptyset$과 $\{a\}$뿐이고([[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (i)), $a$는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (7)에 의해 $\emptyset$의 상계이며 $a \preceq a$이므로 $\{a\}$의 상계이기도 합니다. 곧 이 $P$의 모든 사슬이 상계를 갖습니다. 한편 $a \prec a$가 아니므로 $a$는 $\{a\}$의 엄격한 상계가 아니고, 사슬 $\{a\}$는 (바)대로 엄격한 상계를 갖지 않습니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 선택 공리 항목은 초른 보조정리와 선택 공리가 집합론적으로 같지만 앞의 것을 뒤의 것에서 끌어내기가 거꾸로보다 훨씬 어렵다고 적습니다(3절). 같은 항목의 연표는 초른 보조정리가 선택 공리를 준다는 것을 처음 알아챈 사람이 아르틴인 것으로 보인다고 적고, 정렬 정리는 체르멜로가 1904년에 선택 공리로 증명한 뒤 곧 선택 공리와 같다는 것이 알려졌다고 적습니다(4절).

Incatasciato 와 Sanchez Terraf 는 엄격한 상계가 없는 사슬이 있다는 문장(Unbounded Chain Lemma)이 체르멜로–프렝켈 집합론 위에서 선택 공리와 같다고 적습니다(3절). 이 항목의 (1)의 (바)가 그 문장입니다.

## 확인 질문

:::check[(마)의 가정을 "$P$의 공집합이 아닌 모든 사슬이 $P$ 안에 상계를 가지면"으로 바꾸면 그 문장은 선택 공리와 같은가?]
같지 않습니다. 바꾼 문장은 거짓입니다. $P = \emptyset$이면 공집합이 아닌 사슬이 없으므로 가정이 저절로 성립하지만, $P$에 원소가 없으므로 극대 원소가 없습니다. [[zorn-lemma|초른 보조정리]]의 (5)대로, 원래 가정은 공집합인 사슬을 통해 $P \ne \emptyset$을 품고 있습니다.
:::

:::check[유한집합 $P$ 위의 부분순서에서 (마)의 결론을 얻는 데 (가)가 필요한가?]
필요하지 않습니다. 유한집합에는 [[choice-function|선택함수]]의 (4)에 의해 선택함수가 있으므로, [[zorn-lemma|초른 보조정리]]의 (4)에 의해 모든 사슬이 $P$ 안에 상계를 가지면 $P$는 극대 원소를 갖습니다. (가)와 같은 문장이 되는 것은 (마)처럼 모든 부분순서집합에 대해 한꺼번에 말할 때입니다.
:::

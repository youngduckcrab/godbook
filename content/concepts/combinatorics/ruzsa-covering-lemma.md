---
title: 루자의 덮기 보조정리
title_en: Ruzsa's Covering Lemma
aliases: [루자 덮기 보조정리, Ruzsa covering lemma, covering lemma of Ruzsa]
kind: lemma
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: A 와 S 의 덧셈집합의 크기가 S 의 크기의 K 배를 넘지 않으면, A 의 원소를 K 개 이하로 골라 S 에서 S 를 뺀 집합을 그만큼 옮긴 것들로 A 를 덮을 수 있다. 평행이동한 S 들이 서로 만나지 않도록 가장 많은 원소를 고르는 방법으로 증명한다.
requires: [group, finite-set, sumset, subset-of-finite-set, well-ordering-principle, image-of-finite-set, double-counting, adding-or-removing-an-element, subgroup]
proof: full
sources:
  - ref: sanders-structure-of-set-addition
    loc: "4. Ruzsa's covering lemma, Lemma 4.1, p. 10"
    checked: original
    note: "(1)의 진술과 증명이다. 출처는 S 가 공집합이 아니라는 것을 적지 않고, 더 넣을 수 없는 T(maximal S-separated)를 잡는다. 이 항목은 원소의 개수가 가장 큰 T 를 잡는다. 그런 T 는 더 넣을 수 없는 T 이다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/RuzsaCovering.lean:30–54 (ruzsa_covering_mul)"
    checked: original
    note: "덧셈 표기로 읽으면 (1)의 (i)과 (ii)의 형식 증명이고, S 가 공집합이 아니라는 가정이 진술에 있다."
  - ref: petridis-plunnecke-estimates
    loc: "4 The Non-Abelian Setting: Tao's Theorem, Lemma 4.1, p. 8"
    checked: original
    note: "아벨군이 아닐 수도 있는 군에서 (1)의 (i)과 (ii)에 해당하는 진술을 증명 없이 인용한다. 출처의 A, B, S 가 차례로 이 항목의 S, A, T 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $S$가 $G$의 [[finite-set|유한]] 부분집합이며 $S \ne \emptyset$이라 하자. $A$는 공집합이어도 된다. 덧셈집합과 평행이동 $t + S$는 [[sumset|덧셈집합]]의 것이고 $K$는 실수이다.

1. (루자의 덮기 보조정리) $|A + S| \le K|S|$이면 다음을 모두 만족하는 $T \subseteq A$가 있다.
   - (i) $|T| \le K$이다.
   - (ii) $A \subseteq T + S + (-S)$이다.
   - (iii) $t, t' \in T$이고 $t \ne t'$이면 $(t + S) \cap (t' + S) = \emptyset$이다. 따라서 $|T + S| = |T|\,|S|$이다.
2. (빼기의 꼴) $|A + (-S)| \le K|S|$이면 $|T| \le K$이고 $A \subseteq T + S + (-S)$인 $T \subseteq A$가 있다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $S$ be finite subsets of $G$ with $S \ne \emptyset$; $A$ may be empty. Sumsets and translates $t + S$ are as in the entry on sumsets, and $K$ is a real number.

1. (Ruzsa's covering lemma) If $|A + S| \le K|S|$, then there is $T \subseteq A$ satisfying all of the following.
   - (i) $|T| \le K$.
   - (ii) $A \subseteq T + S + (-S)$.
   - (iii) If $t, t' \in T$ and $t \ne t'$, then $(t + S) \cap (t' + S) = \emptyset$. Hence $|T + S| = |T|\,|S|$.
2. (Form with a difference) If $|A + (-S)| \le K|S|$, then there is $T \subseteq A$ with $|T| \le K$ and $A \subseteq T + S + (-S)$.
:::

## 직관

벽 $A + S$에 모양이 $S$인 타일을 서로 겹치지 않게 붙입니다. 타일을 붙이는 자리는 $A$의 점으로만 정할 수 있습니다. 타일 한 장이 $|S|$만큼 차지하고 벽의 넓이가 $K|S|$ 이하이므로 타일은 많아야 $K$장입니다.

더 붙일 수 없을 만큼 붙였다면, $A$의 어느 점 $a$에 새 타일을 대어 보아도 이미 붙인 타일 하나와 겹칩니다. 겹치는 점을 두 가지로 적으면 $a + s = t + s'$이고, $a = t + (s' - s)$가 됩니다. 그래서 $a$는 타일 자리 $t$에서 $S + (-S)$의 원소만큼만 떨어져 있습니다.

결론에 $S$가 아니라 $S + (-S)$가 나오는 까닭이 이것입니다. $S$만으로는 덮이지 않을 수 있습니다(아래의 반례). 대신 덮는 데 쓰는 조각의 개수가 $K$ 이하로 아주 적습니다. 크기에 대한 정보 $|A + S| \le K|S|$가 포함 관계라는 구조에 대한 정보로 바뀌는 것이 이 보조정리의 쓸모입니다.

## 증명

:::idea
평행이동 $t + S$들이 서로 만나지 않는 $T \subseteq A$ 가운데 원소가 가장 많은 것을 잡습니다.
:::

:::hint
$T + S$는 $A + S$에 들어 있습니다. $|T + S|$를 $|T|$와 $|S|$로 나타내 보세요.
:::

:::hint
$a \in A$가 $T$에 없으면 $T \cup \{a\}$는 원소가 더 많으므로 조건을 만족할 수 없습니다.
:::

:::proof
**(1)** $G$의 부분집합 $T$가 (iii)의 첫 문장의 조건을 만족할 때 이 증명에서 $T$가 떨어져 있다고 하자. $A$의 부분집합 가운데 떨어져 있는 것의 원소의 개수 전체의 집합을 $N$이라 하자. $\emptyset$은 떨어져 있으므로 $0 \in N$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $N$의 원소는 $|A|$ 이하이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $N$은 최대 원소를 갖는다. 원소의 개수가 그 최대 원소인, 떨어져 있는 $T \subseteq A$를 하나 잡는다.

(iii) 첫 문장은 $T$를 잡은 조건이다. $T \times S$의 원소 $(t, s)$를 $t + s$로 보내는 함수의 상은 $T + S$이다. 이 함수는 단사이다. $t + s = t' + s'$이면 이 원소가 $t + S$와 $t' + S$에 모두 속하므로 $t = t'$이고, 따라서 $s = s'$이기 때문이다. [[image-of-finite-set|유한집합의 상]]의 (2)와 [[double-counting|두 가지로 세기]]의 (4)에 의해 $|T + S| = |T|\,|S|$이다.

(i) $T \subseteq A$이므로 $T + S \subseteq A + S$이고(덧셈집합의 (2)의 (i)), (iii)에 의해
$$
|T|\,|S| = |T + S| \le |A + S| \le K|S|
$$
이다. $S \ne \emptyset$이므로 양변을 $|S| > 0$으로 나누면 $|T| \le K$이다.

(ii) $a \in A$라 하자. $a \in T$이면 $s \in S$를 하나 잡아 $a = a + s + (-s) \in T + S + (-S)$이다. $a \notin T$이면 $T \cup \{a\}$는 $A$의 부분집합이고 원소가 $|T| + 1$개이므로([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)) 떨어져 있지 않다. $T$는 떨어져 있으므로 $(a + S) \cap (t + S) \ne \emptyset$인 $t \in T$가 있다. $a + s = t + s'$인 $s, s' \in S$가 있고, $a = t + s' + (-s) \in T + S + (-S)$이다.

**(2)** $-S$는 공집합이 아닌 유한집합이고 $|-S| = |S|$이므로(덧셈집합의 (3)의 (iii)), (1)을 $A$와 $-S$에 쓸 수 있다. $|T| \le K$이고 $A \subseteq T + (-S) + (-(-S))$인 $T \subseteq A$가 있고, 오른쪽은 $T + S + (-S)$이다(덧셈집합의 (1)의 (i), (iii)).
:::

## 예시와 반례

:::example[구간을 짧은 구간으로 덮기]
$\mathbb{Z}$에서 $A = \{0, 1, \dots, 9\}$, $S = \{0, 1, 2\}$라 합시다. $A + S = \{0, 1, \dots, 11\}$은 원소가 $12$개이므로 $K = 4$입니다. $T = \{0, 3, 6, 9\}$이면 $t + S$는 $\{0, 1, 2\}$, $\{3, 4, 5\}$, $\{6, 7, 8\}$, $\{9, 10, 11\}$로 서로 만나지 않고 $|T| = 4$입니다. $S + (-S) = \{-2, -1, 0, 1, 2\}$이므로 $T + S + (-S) = \{-2, -1, \dots, 11\}$은 $A$를 포함합니다.
:::

:::example[S가 부분군일 때]
$S = H$가 유한한 [[subgroup|부분군]]이면 $S + (-S) = H$입니다(덧셈집합의 (8)의 (i)). 이때 $|A + H| \le K|H|$이면 $A$는 $H$의 잉여류 $K$개 이하의 합집합에 포함됩니다.
:::

:::counterexample[차를 빼면 덮이지 않는 예]
(1)의 (ii)에서 $T + S + (-S)$를 $T + S$로 바꾸면, (i)과 함께 성립하는 $T \subseteq A$가 없을 수 있습니다. $\mathbb{Z}$에서 $A = \{0, 2\}$, $S = \{0, 1, 3\}$이면 $A + S = \{0, 1, 2, 3, 5\}$이므로 $K = \frac{5}{3}$로 둘 수 있고, $|T| \le K$이면 $T$의 원소는 많아야 하나입니다. $T = \emptyset$이면 $T + S = \emptyset$이고, $0 + S = \{0, 1, 3\}$에는 $2$가 없고 $2 + S = \{2, 3, 5\}$에는 $0$이 없습니다. 한편 $S + (-S) = \{-3, -2, \dots, 3\}$이므로 $T = \{0\}$으로 (ii)가 성립합니다.
:::

## 확인 질문

:::check[$K < 1$이고 (1)의 가정이 성립하면 $A$는 어떤 집합인가요?]
공집합입니다. (i)에 의해 $|T| \le K < 1$이므로 $T = \emptyset$이고, (ii)에 의해 $A \subseteq \emptyset$입니다. $A$가 공집합이 아니면 $|A + S| \ge |S|$이므로 $K \ge 1$일 수밖에 없는 것과 맞습니다.
:::

:::check[$|A + A| \le K|A|$이고 $A \ne \emptyset$이면 보조정리는 $A$에 대해 무엇을 말하나요?]
$S = A$로 두면 $|T| \le K$, $A \subseteq T + A + (-A)$인 $T \subseteq A$를 얻습니다. 그런데 이것은 $T = \{a\}$($a \in A$) 하나로도 언제나 성립하므로($a' = a + a' - a$) 새로운 정보가 아닙니다. 이 보조정리는 $A$보다 큰 집합을 $A + (-A)$로 덮을 때 힘을 냅니다.
:::

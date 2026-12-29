---
title: 페트리디스 보조정리
title_en: Petridis's Lemma
aliases: [페트리디스의 보조정리, 플뤼네케–페트리디스 부등식, Plünnecke–Petridis inequality]
kind: lemma
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: B 를 더했을 때 늘어나는 비율이 자기의 부분집합들 가운데 가장 작은 집합 X 에는, 어떤 유한집합 C 를 더 더해도 그 비율이 그대로 위쪽 어림이 된다는 것을 C 의 크기에 대한 귀납법으로 증명한다. 아무 유한집합에나 그런 부분집합 X 가 있다는 것도 보인다.
requires: [group, finite-set, sumset, mathematical-induction, adding-or-removing-an-element, disjoint-union-count, subset-of-finite-set, double-counting, image-of-finite-set, maximum-of-finite-set, sumsets-of-integers, integers-modulo-n]
proof: full
sources:
  - ref: petridis-plunnecke-estimates
    loc: "2 Growth of Triple Products, Proposition 2.1, p. 5–6; Theorem 1.5, p. 3 (증명은 p. 6–7)"
    checked: original
    note: "Proposition 2.1 이 (1)이다. 출처는 아벨군이 아닐 수도 있는 군에서 |CXB| 를 어림하고, 이 항목은 아벨군에서만 적는다. 출처는 부분집합 Z 가 공집합이 아니라는 조건을 따로 적지 않는다. 출처의 증명은 C 의 원소를 늘어놓고 원소마다 새로 생기는 부분을 재는 귀납법이고, 이 항목은 원소를 하나 보태는 같은 귀납법을 분수 없이 적었다. Theorem 1.5 는 (2)의 X 를 하나 잡으면 모든 C 에 쓸 수 있다는 것이고, (2)의 (iii)은 이 정리의 아벨군 꼴을 상수 없이 적은 것이다."
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Lemma 3.2, p. 8–9"
    checked: original
    note: "같은 보조정리를 아벨군에서 상수 K 를 써서 적고, X + C 를 서로소인 조각으로 나누어 증명한다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/PluenneckeRuzsa.lean:118–150 (pluennecke_petridis_inequality_mul)"
    checked: original
    note: "덧셈 표기로 읽으면 (1)의 형식 증명이다. 가정과 결론을 이 항목처럼 원소의 개수의 곱으로 적고, C 에 원소를 하나씩 보태는 귀납법을 쓴다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:408–503 (Plu_2_2)"
    checked: original
    note: "(2)의 (iii)에 해당하는 진술을 상수 K 를 써서 적은 형식 증명이다. 주어진 집합의 공집합이 아닌 부분집합 가운데 비율이 가장 작은 것을 잡고, C 에 원소를 하나씩 보태는 귀납법으로 (1)의 부등식을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $B$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 공집합이어도 된다. 덧셈집합은 [[sumset|덧셈집합]]의 것이다.

$G$의 공집합이 아닌 유한 부분집합 $X$가 **$B$에 대하여 최소 비율을 갖는다**는 것은 정확히 $X$의 공집합이 아닌 모든 부분집합 $Z$에서
$$
|X + B|\,|Z| \le |Z + B|\,|X|
$$
일 때이다. 양변을 $|X|\,|Z|$로 나누면 이것은 $\dfrac{|X + B|}{|X|} \le \dfrac{|Z + B|}{|Z|}$라는 것이다. 다음이 성립한다.

1. (페트리디스 보조정리) $X$가 $B$에 대하여 최소 비율을 가지면, $G$의 모든 유한 부분집합 $C$에서
   $$
   \begin{aligned}
   &|X + B + C|\,|X| \\
   &\quad \le |X + B|\,|X + C|
   \end{aligned}
   $$
   이다.
2. (최소 비율을 갖는 부분집합) $A$가 $G$의 공집합이 아닌 유한 부분집합이면, 다음을 모두 만족하는 공집합이 아닌 $X \subseteq A$가 있다.
   - (i) $X$는 $B$에 대하여 최소 비율을 갖는다.
   - (ii) $|X + B|\,|A| \le |A + B|\,|X|$이다.
   - (iii) $G$의 모든 유한 부분집합 $C$에서 $|X + B + C|\,|A| \le |A + B|\,|X + C|$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $B$ be a finite subset of $G$, possibly empty. Sumsets are as in the entry on sumsets.

A nonempty finite subset $X$ of $G$ **has minimal ratio with respect to $B$** exactly when
$$
|X + B|\,|Z| \le |Z + B|\,|X|
$$
for every nonempty subset $Z$ of $X$. Dividing both sides by $|X|\,|Z|$, this says $\dfrac{|X + B|}{|X|} \le \dfrac{|Z + B|}{|Z|}$. The following hold.

1. (Petridis's lemma) If $X$ has minimal ratio with respect to $B$, then for every finite subset $C$ of $G$
   $$
   \begin{aligned}
   &|X + B + C|\,|X| \\
   &\quad \le |X + B|\,|X + C|.
   \end{aligned}
   $$
2. (Subsets of minimal ratio) If $A$ is a nonempty finite subset of $G$, then there is a nonempty $X \subseteq A$ satisfying all of the following.
   - (i) $X$ has minimal ratio with respect to $B$.
   - (ii) $|X + B|\,|A| \le |A + B|\,|X|$.
   - (iii) $|X + B + C|\,|A| \le |A + B|\,|X + C|$ for every finite subset $C$ of $G$.
:::

## 직관

땅 $X$에 울타리 두께 $B$를 두르면 넓이가 몇 배가 되는지를 비율 $|X + B| / |X|$라고 생각합니다. 최소 비율을 갖는다는 것은 $X$의 일부만 떼어 울타리를 두르면 효율이 같거나 더 나빠진다는 뜻입니다.

이제 땅을 $C$만큼 넓혀 $X + C$로 만들고 울타리를 두릅니다. $X + C$는 $X$를 옮긴 것들을 겹쳐 놓은 것입니다. 옮긴 것을 하나 더 얹을 때 땅은 겹치는 부분 $Z$를 뺀 만큼 늘고, 울타리를 두른 땅은 적어도 $Z$에 울타리를 두른 만큼 겹칩니다. $Z$의 비율은 $X$의 비율보다 작지 않으므로 겹치는 쪽에서 손해를 보지 않고, 늘어난 부분의 비율은 $X$의 비율을 넘지 않습니다.

이 보조정리의 힘은 $C$에 아무 조건이 없다는 데 있습니다. $C$ 자리에 $B$를 거듭 넣으면 덧셈집합이 한 겹 늘 때마다 크기가 많아야 같은 비율만큼 커집니다.

## 증명

:::idea
$C$에 원소 $c$를 하나 보탤 때 $X + C$와 $X + B + C$가 각각 얼마나 느는지 견줍니다. 겹치는 부분에서 $X$의 부분집합 $Z$가 나오고, 거기에 최소 비율의 조건을 씁니다.
:::

:::hint
$Z = \{x \in X : c + x \in X + C\}$로 두세요. $|X + (C \cup \{c\})|$를 $|X + C|$, $|X|$, $|Z|$로 나타낼 수 있습니다.
:::

:::hint
$c + Z + B$는 $X + B + C$와 $c + X + B$에 모두 들어 있습니다. $Z$가 공집합인 경우는 따로 보세요.
:::

:::proof
덧셈집합의 (4)에 의해 나오는 집합은 모두 유한집합이다.

**(1)** $0$ 이상인 정수 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 원소가 $n$개인 모든 $C$에서 부등식이 성립한다는 것을 보인다. $n = 0$이면 $C = \emptyset$이고 $X + B + C = X + C = \emptyset$이므로 양쪽이 $0$이다.

$n$에서 성립한다고 하고 $C'$이 원소가 $n + 1$개인 집합이라 하자. $c \in C'$을 하나 잡고 $C = C' - \{c\}$로 두면 $C$는 원소가 $n$개이다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)).
$$
Z = \{x \in X : c + x \in X + C\}
$$
라 하자. $c + Z = (c + X) \cap (X + C)$이다. $C' = C \cup \{c\}$이므로 덧셈집합의 (2)의 (ii)에 의해 $X + C' = (X + C) \cup (c + X)$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)과 덧셈집합의 (3)의 (iii)에 의해
$$
|X + C'| = |X + C| + |X| - |Z|
$$
이다. 이 등식을 (가)라 하자.

같은 까닭으로 $X + B + C' = (X + B + C) \cup (c + X + B)$이다. $Z \subseteq X$이므로 $c + Z + B \subseteq c + X + B$이고, $c + Z \subseteq X + C$이므로 $c + Z + B \subseteq X + B + C$이다(덧셈집합의 (2)의 (i)). 곧 $c + Z + B$는 두 집합의 교집합에 포함되고 원소가 $|Z + B|$개이다. 따라서 서로소인 합집합의 원소의 개수의 (3)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해
$$
\begin{aligned}
|X + B + C'| \le{} &|X + B + C| \\
&+ |X + B| - |Z + B|
\end{aligned}
$$
이다. 이 부등식을 (나)라 하자.

또 $|X + B|\,|Z| \le |Z + B|\,|X|$이다. $Z \ne \emptyset$이면 $X$가 최소 비율을 갖는다는 가정이고, $Z = \emptyset$이면 양쪽이 $0$이다. (나)의 양변에 $|X|$를 곱하고 귀납 가정과 이 부등식, (가)를 차례로 쓰면
$$
\begin{aligned}
&|X + B + C'|\,|X| \\
&\quad \le |X + B|\,|X + C| \\
&\qquad + |X + B|\,|X| - |Z + B|\,|X| \\
&\quad \le |X + B|\,\bigl(|X + C| + |X| - |Z|\bigr) \\
&\quad = |X + B|\,|X + C'|
\end{aligned}
$$
이다.

**(2)** 공집합이 아닌 $Z \subseteq A$마다 $r(Z) = |Z + B| / |Z|$라 하고, 이 수 전체의 집합을 $E$라 하자. $r(A) \in E$이므로 $E$는 공집합이 아니다. $1 \le |Z| \le |A|$이고 $0 \le |Z + B| \le |A + B|$이므로, $E$는 $0 \le i \le |A + B|$, $1 \le j \le |A|$인 정수의 쌍 $(i, j)$ 전체의 집합에서 $(i, j)$를 $i / j$로 보내는 함수의 상에 포함된다. 그런 쌍은 유한 개이므로([[double-counting|두 가지로 세기]]의 (4)) $E$는 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1), 유한집합의 부분집합의 (1)). [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $E$는 최솟값을 갖고, $r(X)$가 그 최솟값인 공집합이 아닌 $X \subseteq A$가 있다.

(i) $X$의 공집합이 아닌 부분집합 $Z$는 $A$의 공집합이 아닌 부분집합이므로 $r(X) \le r(Z)$이다. 양변에 $|X|\,|Z|$를 곱한다. (ii) $r(X) \le r(A)$의 양변에 $|X|\,|A|$를 곱한다. (iii) (i)과 (1), (ii)에 의해
$$
\begin{aligned}
&|X + B + C|\,|X|\,|A| \\
&\quad \le |X + B|\,|A|\,|X + C| \\
&\quad \le |A + B|\,|X|\,|X + C|
\end{aligned}
$$
이다. 양변을 $|X| > 0$으로 나눈다.
:::

## 예시와 반례

:::example[최소 비율을 갖는 집합 찾기]
$\mathbb{Z}$에서 $A = \{0, 1, 2, 10\}$, $B = \{0, 1\}$이라 합시다. $A + B = \{0, 1, 2, 3, 10, 11\}$이므로 $A$의 비율은 $\frac{6}{4} = \frac{3}{2}$입니다. $X = \{0, 1, 2\}$의 비율은 $\frac{4}{3}$입니다. 원소가 $k$개인 $Z \subseteq A$에서는 $|Z + B| \ge k + 1$이고([[sumsets-of-integers|정수의 덧셈집합]]의 (1)), $k = 4$일 때의 비율은 $\frac{3}{2}$, $k \le 3$이면 비율이 $1 + \frac{1}{k} \ge \frac{4}{3}$입니다. 따라서 $X$가 (2)의 집합입니다.

$C = \{0, 10\}$이면 $X + C = \{0, 1, 2, 10, 11, 12\}$이고 $X + B + C = \{0, 1, 2, 3, 10, 11, 12, 13\}$입니다. (1)의 왼쪽은 $8 \cdot 3 = 24$, 오른쪽은 $4 \cdot 6 = 24$로 등호입니다.
:::

:::counterexample[최소 비율을 갖지 않는 집합]
(1)에서 최소 비율이라는 조건은 뺄 수 없습니다. [[integers-modulo-n|법 14의 정수]] $\mathbb{Z}_{14}$에서 짝수의 동치류 $7$개로 된 부분군을 $H$라 하고 $A = H \cup \{[1]\}$, $B = \{[0], [2], [6]\}$이라 합시다. $A + B = H \cup \{[1], [3], [7]\}$은 원소가 $10$개입니다. $C = B$이면 $B + B = \{[0], [2], [4], [6], [8], [12]\}$이므로 $A + B + B = H \cup \{[1], [3], [5], [7], [9], [13]\}$은 원소가 $13$개입니다. $X = A$로 두면 (1)의 왼쪽은 $13 \cdot 8 = 104$이고 오른쪽은 $10 \cdot 10 = 100$입니다. $A$의 비율은 $\frac{10}{8}$이지만 부분집합 $H$의 비율은 $1$이므로 $A$는 최소 비율을 갖지 않습니다.
:::

## 확인 질문

:::check[원소가 하나인 집합 $X$는 언제 $B$에 대하여 최소 비율을 갖나요?]
언제나 갖습니다. $X$의 공집합이 아닌 부분집합은 $X$뿐이므로 조건은 $|X + B|\,|X| \le |X + B|\,|X|$입니다. 이때 (1)은 $|B + C| \le |B|\,|C|$라는 말이 됩니다.
:::

:::check[유한한 부분군 $H$는 $B \subseteq H$인 공집합이 아닌 $B$에 대하여 최소 비율을 갖나요?]
갖습니다. $H + B = H$이므로(덧셈집합의 (4)에 의해 $|H + B| \ge |H|$이고 $H + B \subseteq H$입니다) $H$의 비율은 $1$입니다. 공집합이 아닌 $Z$에서는 $|Z + B| \ge |Z|$이므로 비율이 $1$보다 작을 수 없습니다.
:::

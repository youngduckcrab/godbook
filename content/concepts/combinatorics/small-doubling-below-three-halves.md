---
title: 배증이 2분의 3보다 작은 집합
title_en: Sets with Doubling Less Than Three Halves
aliases: [작은 배증과 부분군, 배증 3/2 정리, doubling less than 3/2, very small doubling]
kind: theorem
field: combinatorics
msc: ["11P70", "11B13", "20K01"]
level: undergrad
summary: 아벨군의 유한집합 A 를 자기 자신과 더한 집합의 크기가 A 의 크기의 2분의 3배보다 작으면, A 의 원소들의 차 전체가 유한 부분군이고 A 는 그 잉여류 하나에 들어 있다. 거꾸로 부분군의 잉여류를 3분의 2 넘게 채우는 집합은 언제나 이 조건을 만족한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, double-counting, number-groups, group, subgroup, subgroup-criteria, left-coset, order-of-an-element, order-of-cyclic-subgroup, sumset, stabilizer-of-a-set]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/VerySmallDoubling.lean, 87–94행(big_intersection), 153–198행(invMulSubgroup), 319–338행(doubling_lt_three_halves)"
    checked: original
    note: "아벨군이 아닐 수도 있는 군에서 같은 결론을 형식화한 것이다. 거기서는 곱셈 표기로 A 의 역원과 A 의 곱이 부분군이고 A 가 그 왼쪽 잉여류와 오른쪽 잉여류에 들어 있다고 적는다. 이 항목은 아벨군으로 좁히고 덧셈 표기로 썼다. 두 평행이동의 겹침을 2|A| − |A + A| 로 어림하고, A 의 절반보다 큰 두 부분집합이 만난다는 것으로 닫혀 있음을 보이며, 짝을 세어 부분군의 크기를 2|A| 아래로 누르는 줄기는 같다. (3)의 ℤ 의 집합 {0, 1} 은 156행과 323행의 주석에 있는 예와 같다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 1–2; Proposition 1.1, p. 2"
    checked: original
    note: "Proposition 1.1 은 |A + A| ≤ K|A| 이고 K 가 1.5 보다 작으면 크기가 K|A| 이하인 부분군이 있고 A 가 그 잉여류에 든다는 것으로, (1)의 결론에 해당하며 증명 없이 인용한다. 그 앞에서는 잉여류 W 의 부분집합 A 가 |W| ≤ K|A| 이면 배증이 K 라는 것을 A + A ⊂ W + W 로 보이고, 명제 뒤에서는 그렇게 만든 집합의 배증이 모두 1.5 보다 작다고 적는다. (2)의 부등식이 이것이고, (2)의 두 등식은 이 항목에서 더 적은 것이다. 2쪽은 x + H 의 위수가 4 일 때 H 와 x + H 의 합집합의 배증이 꼭 1.5 라는 예도 들며, 반례 '유한군에서 배증이 꼭 2분의 3인 집합'은 거기서 H 가 자명한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$가 $G$의 공집합이 아닌 유한 부분집합이라 하자. $G$는 무한군이어도 된다. 덧셈집합, $-A$, 평행이동은 [[sumset|덧셈집합]]의 것이고 $\operatorname{Stab}$은 [[stabilizer-of-a-set|집합의 안정자]]의 것이다. $A + (-A)$는 $a - a'$($a, a' \in A$) 꼴의 원소 전체의 집합이다. 다음이 성립한다.

1. $|A + A| < \dfrac{3}{2}|A|$이고 $H = A + (-A)$라 하자.
   - (i) $H$는 $G$의 유한 [[subgroup|부분군]]이고, 모든 $a \in A$에서 $A \subseteq a + H$이다.
   - (ii) 모든 $a \in A$에서 $A + A = (a + a) + H$이다. 따라서 $\operatorname{Stab}(A + A) = H$이고 $|H| = |A + A| < \dfrac{3}{2}|A|$이다.
   - (iii) $K$가 $G$의 부분군이고 $A \subseteq x + K$인 $x \in G$가 있으면 $H \subseteq K$이다.
2. (역) $K$가 $G$의 유한 부분군이고 $x \in G$이며 $A \subseteq x + K$, $|A| > \dfrac{2}{3}|K|$이면, $A + A = (x + x) + K$, $A + (-A) = K$이고 $|A + A| < \dfrac{3}{2}|A|$이다.
3. (2분의 3은 바꿀 수 없다) $G = \mathbb{Z}$, $A = \{0, 1\}$이면 $|A + A| = \dfrac{3}{2}|A|$이다. 그러나 $A + (-A)$는 부분군이 아니고, $\mathbb{Z}$의 어떤 유한 부분군의 잉여류도 $A$를 담지 못한다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$ be a nonempty finite subset of $G$. The group $G$ may be infinite. Sumsets, $-A$ and translates are as in the entry on sumsets, and $\operatorname{Stab}$ is the stabilizer of a set. $A + (-A)$ is the set of all elements of the form $a - a'$ with $a, a' \in A$. The following hold.

1. Let $|A + A| < \dfrac{3}{2}|A|$ and $H = A + (-A)$.
   - (i) $H$ is a finite subgroup of $G$, and $A \subseteq a + H$ for every $a \in A$.
   - (ii) $A + A = (a + a) + H$ for every $a \in A$. Hence $\operatorname{Stab}(A + A) = H$ and $|H| = |A + A| < \dfrac{3}{2}|A|$.
   - (iii) If $K$ is a subgroup of $G$ and $A \subseteq x + K$ for some $x \in G$, then $H \subseteq K$.
2. (Converse) If $K$ is a finite subgroup of $G$, $x \in G$, $A \subseteq x + K$ and $|A| > \dfrac{2}{3}|K|$, then $A + A = (x + x) + K$, $A + (-A) = K$ and $|A + A| < \dfrac{3}{2}|A|$.
3. (Three halves cannot be replaced) If $G = \mathbb{Z}$ and $A = \{0, 1\}$, then $|A + A| = \dfrac{3}{2}|A|$. However, $A + (-A)$ is not a subgroup, and no coset of a finite subgroup of $\mathbb{Z}$ contains $A$.
:::

## 직관

$|A + A|$를 $|A|$로 나눈 수를 $A$의 배증이라 합니다. 배증은 $1$ 이상이고, 꼭 $1$인 집합은 부분군의 잉여류뿐입니다. 그러면 배증이 $1$보다 조금 큰 집합은 어떨까요? 잉여류를 조금 덜어 낸 집합이 그 예입니다. 이 정리는 배증이 $\frac{3}{2}$보다 작으면 그런 집합밖에 없다고 말합니다.

까닭은 겹침에 있습니다. $a, a' \in A$이면 $a + A$와 $a' + A$는 둘 다 $A + A$ 안에 있습니다. $A + A$가 작으면 두 평행이동은 크게 겹칠 수밖에 없고, 배증이 $\frac{3}{2}$보다 작으면 겹치는 부분이 $A$의 절반보다 큽니다. 다시 말해 차 $x = a - a'$만큼 옮겨도 $A$ 안에 남는 원소가 절반을 넘습니다. 그런 차가 둘 있으면, 절반을 넘는 두 부분은 만나므로 둘을 이어 붙인 것도 $A$의 두 원소의 차가 됩니다. 차 전체가 덧셈과 뺄셈에 닫히는 것입니다.

## 증명

:::idea
$x \in G$마다 $x + y \in A$인 $y \in A$를 모아 $S_x$라 합니다. $x \in A + (-A)$이면 $S_x$가 $A$의 절반보다 크다는 것 하나로 부분군이라는 것과 크기의 어림이 모두 나옵니다.
:::

:::hint
$x = a - a'$이면 $S_x$의 크기는 $a + A$와 $a' + A$의 교집합의 크기와 같습니다.
:::

:::hint
$x, x' \in H$이고 $y \in S_x \cap S_{x'}$이면 $x - x'$은 $A$의 어떤 두 원소의 차인가요?
:::

:::hint
$H$의 크기는 $x + y \in A$인 순서쌍 $(x, y) \in H \times A$를 두 가지로 세어 어림하세요.
:::

:::proof
**(1)** $x \in G$에 대하여 $S_x = \{y \in A : x + y \in A\}$라 하자.

*겹침.* $x \in H$이고 $x = a - a'$($a, a' \in A$)이라 하자. $y \in A$에 대하여 $x + y \in A$인 것은 정확히 $a + y \in a' + A$일 때이다. 따라서 $S_x$를 $a$만큼 옮긴 집합은 $(a + A) \cap (a' + A)$이고 두 집합의 크기는 같다. $a + A$와 $a' + A$는 $A + A$의 부분집합이고 원소가 $|A|$개씩이므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해
$$
\begin{aligned}
|S_x| &= 2|A| - |(a + A) \cup (a' + A)| \\
&\ge 2|A| - |A + A| \\
&> \tfrac{1}{2}|A|
\end{aligned}
$$
이다.

*(i)* $A$가 공집합이 아니므로 $H$는 공집합이 아니고, 유한집합이다. $x, x' \in H$라 하자. $S_x$와 $S_{x'}$은 $A$의 부분집합이고 크기의 합이 $|A|$보다 크므로 서로소일 수 없다. $y \in S_x \cap S_{x'}$을 잡으면 $x + y$와 $x' + y$는 $A$의 원소이고
$$
x - x' = (x + y) - (x' + y) \in H
$$
이다. [[subgroup-criteria|부분군 판정법]]의 (3)에 의해 $H$는 $G$의 부분군이다. $a, a' \in A$이면 $a' = a + (a' - a) \in a + H$이므로 $A \subseteq a + H$이다.

*(ii)* 먼저 $|H| < 2|A|$임을 보인다. $R = \{(x, y) \in H \times A : x + y \in A\}$라 하자. $y \in A$를 고정하면 $(x, y) \in R$인 $x$는 $z - y$($z \in A$)들이고 이것들은 모두 $H$에 속하므로 꼭 $|A|$개이다. $x \in H$를 고정하면 $(x, y) \in R$인 $y$는 $S_x$의 원소이다. [[double-counting|두 가지로 세기]]의 (3)에 의해
$$
|A|^2 = |R| = \sum_{x \in H} |S_x| > \tfrac{1}{2}|H||A|
$$
이고, $|H| < 2|A|$이다.

$a \in A$라 하자. $A$는 $H$의 잉여류 $a + H$의 부분집합이고 $|A| + |A| > |H|$이므로 [[sumset|덧셈집합]]의 (7)의 (i)에 의해 $A + A = (a + a) + H$이다. 따라서 $|A + A| = |H|$이고, [[stabilizer-of-a-set|집합의 안정자]]의 (2)의 (iii)에 의해 $\operatorname{Stab}(A + A) = H$이다.

*(iii)* $a, a' \in A$이면 $a = x + k$, $a' = x + k'$인 $k, k' \in K$가 있고 $a - a' = k - k' \in K$이다.

**(2)** $2|A| > \frac{4}{3}|K| > |K|$이다. $A \subseteq x + K$이고 $-A \subseteq (-x) + K$이며 $|-A| = |A|$이므로, 덧셈집합의 (7)의 (i)에 의해 $A + A = (x + x) + K$이고 $A + (-A) = (x + (-x)) + K = K$이다. $|A + A| = |K| < \frac{3}{2}|A|$이다.

**(3)** $A + A = \{0, 1, 2\}$이고 $3 = \frac{3}{2} \cdot 2$이다. $A + (-A) = \{-1, 0, 1\}$에는 $1$이 있지만 $1 + 1 = 2$가 없으므로 부분군이 아니다. $\mathbb{Z}$에서 $0$이 아닌 정수의 위수는 무한하므로([[order-of-an-element|원소의 위수]]의 (7)) $0$이 아닌 정수를 품는 부분군은 유한집합이 아니다([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (3)). 따라서 $\mathbb{Z}$의 유한 부분군은 $\{0\}$뿐이고, 그 잉여류는 원소가 하나이므로 $A$를 담지 못한다.
:::

## 예시와 반례

:::example[잉여류에서 하나를 뺀 집합]
$\mathbb{Z}_{12}$에서 $K = \{[0], [3], [6], [9]\}$이고 $A = \{[1], [4], [7]\}$이면 $A$는 $[1] + K$에서 $[10]$을 뺀 것입니다. $A + A = \{[2], [5], [8], [11]\} = [2] + K$이고 $4 < \frac{3}{2} \cdot 3$입니다. 차를 모으면 $A + (-A) = \{[0], [3], [6], [9]\} = K$로 부분군이 다시 나타납니다.
:::

:::example[무한군에서]
$\mathbb{Z}$의 유한 부분군은 $\{0\}$뿐이므로, (1)에 의해 $\mathbb{Z}$에서 $|A + A| < \frac{3}{2}|A|$인 공집합이 아닌 유한집합 $A$는 원소가 하나뿐입니다. 이것은 정수에서 $|A + A| \ge 2|A| - 1$이라는 것과 맞습니다. $2|A| - 1 < \frac{3}{2}|A|$이면 $|A| < 2$이기 때문입니다.
:::

:::counterexample[유한군에서 배증이 꼭 2분의 3인 집합]
$\mathbb{Z}_4$에서 $A = \{[0], [1]\}$이면 $A + A = \{[0], [1], [2]\}$이고 $|A + A| = \frac{3}{2}|A|$입니다. $A + (-A) = \{[0], [1], [3]\}$은 원소가 $3$개여서 원소가 $4$개인 군의 부분군이 아닙니다. (1)의 부등호를 $\le$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$|A| = 5$이고 $|A + A| = 7$이면 $A$는 어떤 집합인가요?]
$7 < \frac{3}{2} \cdot 5$이므로 (1)에 의해 $A$는 원소가 $7$개인 부분군 $H$의 잉여류에서 두 원소를 뺀 집합입니다. 특히 원소가 $7$개인 부분군이 없는 군에는 그런 $A$가 없습니다.
:::

:::check[증명에서 배증이 $\frac{3}{2}$보다 작다는 것은 어디에 쓰였나요?]
$|S_x| > \frac{1}{2}|A|$를 얻을 때입니다. 이것이 있어야 $S_x$와 $S_{x'}$이 반드시 만나고, $|H| < 2|A|$도 나옵니다. $\mathbb{Z}$의 $\{0, 1\}$에서는 $S_1 = \{0\}$, $S_{-1} = \{1\}$이 꼭 절반씩이어서 만나지 않습니다.
:::

---
title: 모든 평행이동에 모든 색이 나오는 정수의 색칠
title_en: Colorings of the Integers Meeting Every Translate in All Colors
aliases: [평행이동마다 모든 색이 나오는 색칠, 정수의 다색 색칠, polychromatic coloring of the integers, colorings meeting all translates, translates of a finite set]
kind: theorem
field: combinatorics
msc: ["05D40", "05D10", "11B75"]
level: undergrad
summary: S 가 원소가 m 개인 정수의 집합이고 e·(m(m − 1) + 1)·k·(1 − 1/k)^m ≤ 1 이면, 정수 전체를 k 개의 색으로 칠해 S 의 모든 평행이동에 k 개의 색이 다 나오게 할 수 있다. 유한한 범위의 색칠은 로바스 국소 보조정리로, 정수 전체의 색칠은 유한 색칠의 콤팩트성으로 얻는다. m 이 81k⁴ 이상이면, 또 k = 2 이고 m 이 9 이상이면 조건이 성립한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, subset-of-finite-set, image-of-finite-set, number-of-elements-is-unique, operations-on-countable-sets, power-of-a-real-number, order-properties-of-reals, number-of-functions, double-counting, uniform-distribution, properties-of-probability, laws-of-exponential-function, real-power, compactness-for-finite-colorings, independence-from-a-family-of-events, symmetric-lovasz-local-lemma, two-coloring-of-set-systems]
proof: full
sources:
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "6.3절 Property B: A More General Bound, Theorem 6.3, p. 11, 증명, p. 12"
    checked: original
    note: "출처의 정리는 유한한 초그래프의 두 색칠에 관한 것이다. (1)에서 k = 2 인 경우는 변이 Z 에 든 평행이동 x + S 인 초그래프에 그 정리를 쓴 것과 같은 논법이다. 이 항목은 색을 k 개로 늘려 '빠진 색이 있다' 는 사건을 쓰고, 만나는 평행이동의 개수를 S 의 두 원소의 차로 센다."
  - ref: dinasso-luperi-baglini-rado-theorem
    loc: "4.2 The principle of compactness, Theorem 4.6, p. 7–8"
    checked: original
    note: "유한 부분집합의 색칠에서 전체의 색칠로 넘어가는 원리를 한 색인 유한집합의 꼴로 진술한다. (2)의 증명은 같은 원리를 금지된 무늬의 꼴로, 가산집합인 정수 전체에서 쓴다. 출처의 증명은 선택 공리를 쓴다고 밝히고, 이 항목이 인용하는 유한 색칠의 콤팩트성은 재귀로 증명되어 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. $0$ 이상인 정수를 지수로 하는 거듭제곱은 [[power-of-a-real-number]]의 것이다.

$S$가 $\mathbb{Z}$의 유한 부분집합이고 $m = |S| \ge 1$이라 하자. $x \in \mathbb{Z}$일 때 $x + S = \{x + s : s \in S\}$를 $S$의 **평행이동**(translate)이라 한다. $k$는 자연수이고, $Z \subseteq \mathbb{Z}$이며 $c : Z \to \{1, \dots, k\}$라 하자. $x + S \subseteq Z$일 때 $x + S$에 **모든 색이 나온다**는 것은 정확히, 모든 $j \in \{1, \dots, k\}$에 대하여 $c(y) = j$인 $y \in x + S$가 있다는 것이다.

다음이 성립한다. (1)과 (2)에서는

- (가) $\;e\,\bigl(m(m - 1) + 1\bigr)\,k\,\bigl(1 - \tfrac{1}{k}\bigr)^m \le 1$

이라고 가정한다.

1. (유한한 범위) $Z$가 $\mathbb{Z}$의 유한 부분집합이면, $x + S \subseteq Z$인 모든 $x \in \mathbb{Z}$에서 $x + S$에 모든 색이 나오는 $c : Z \to \{1, \dots, k\}$가 있다.
2. (정수 전체) 모든 $x \in \mathbb{Z}$에서 $x + S$에 모든 색이 나오는 $c : \mathbb{Z} \to \{1, \dots, k\}$가 있다.
3. (크기만으로 충분한 조건) $m \ge 81k^4$이면 (가)가 성립한다. $k = 2$이면 $m \ge 9$일 때 (가)가 성립한다.

(가)는 $S$의 원소의 개수에만 관한 조건이고, $S$의 원소가 어떻게 놓여 있는지는 묻지 않는다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on them, and the number $e$ is as in the entry on real powers of positive numbers. Powers with nonnegative integer exponents are as in the entry on powers of a real number.

Let $S$ be a finite subset of $\mathbb{Z}$ with $m = |S| \ge 1$. For $x \in \mathbb{Z}$ the set $x + S = \{x + s : s \in S\}$ is called a **translate** of $S$. Let $k$ be a natural number, $Z \subseteq \mathbb{Z}$ and $c : Z \to \{1, \dots, k\}$. When $x + S \subseteq Z$, we say that **all colors occur** in $x + S$ if for every $j \in \{1, \dots, k\}$ there is $y \in x + S$ with $c(y) = j$.

The following hold. In (1) and (2) we assume

- (a) $\;e\,\bigl(m(m - 1) + 1\bigr)\,k\,\bigl(1 - \tfrac{1}{k}\bigr)^m \le 1$.

1. (Finite range) If $Z$ is a finite subset of $\mathbb{Z}$, then there is $c : Z \to \{1, \dots, k\}$ such that all colors occur in $x + S$ for every $x \in \mathbb{Z}$ with $x + S \subseteq Z$.
2. (All integers) There is $c : \mathbb{Z} \to \{1, \dots, k\}$ such that all colors occur in $x + S$ for every $x \in \mathbb{Z}$.
3. (Sufficient conditions on the size) If $m \ge 81k^4$, then (a) holds. If $k = 2$, then (a) holds for $m \ge 9$.

Condition (a) concerns only the number of elements of $S$; it does not ask how the elements of $S$ are placed.
:::

## 직관

정수 직선 위에 $S$ 모양의 틀을 놓고 이리저리 밀어 봅니다. 어디에 놓아도 틀 안에 $k$개의 색이 모두 보이게 정수를 칠하려고 합니다. $S$가 이어진 정수 $k$개이면 색을 차례로 되풀이해 칠하면 됩니다. $S$의 원소가 들쭉날쭉 멀리 흩어져 있으면 어떤 규칙이 통할지 짐작하기 어렵습니다.

무작위로 칠하면 틀 하나에서 어떤 색이 빠질 확률은 많아야 $k(1 - 1/k)^m$이고, $m$이 커지면 빠르게 작아집니다. 틀이 놓이는 자리는 끝없이 많지만, 한 자리와 겹치는 다른 자리는 많아야 $m(m - 1)$개입니다. 겹치려면 옮긴 거리가 $S$의 두 원소의 차여야 하기 때문입니다. $S$가 아무리 넓게 흩어져 있어도 차의 개수는 늘지 않습니다. 이것이 [[symmetric-lovasz-local-lemma|국소 보조정리]]가 $S$의 모양을 묻지 않고 통하는 까닭입니다.

국소 보조정리는 유한 개의 사건에 관한 정리이므로 먼저 유한한 범위만 칠합니다. 범위마다 얻은 색칠은 서로 다를 수 있고, 그냥 이어 붙일 수 없습니다. [[compactness-for-finite-colorings|유한 색칠의 콤팩트성]]이 이 틈을 메웁니다.

## 증명

:::idea
유한집합 $Z$에서는 $Z$에 든 평행이동마다 "빠진 색이 있다"는 사건을 두고 국소 보조정리의 색칠 꼴을 쓴다. 정수 전체에서는 색이 빠진 평행이동을 금지된 무늬로 두고 콤팩트성을 쓴다.
:::

:::hint
$x + S$와 $y + S$가 만나면 $y - x$는 $S$의 두 원소의 차입니다. $y \ne x$이면 그 두 원소는 서로 다릅니다.
:::

:::hint
(2)에서 금지할 무늬는 $x + S$에서 $\{1, \dots, k\}$로의 함수 가운데 전사가 아닌 것입니다.
:::

:::proof
**(1)의 증명.** $x + S \subseteq Z$인 $x \in \mathbb{Z}$ 전체의 집합을 $X$라 하자. $S$의 원소 $s_0$을 하나 잡으면 $x \in X$를 $x + s_0$으로 보내는 함수는 $X$에서 $Z$로의 단사이므로 $X$는 유한집합이다. $C = \{1, \dots, k\}$, $K_x = x + S$로 두고 $C^Z$ 위의 균등 확률공간의 확률을 $P$라 하자. $|K_x| = m$이다.

$x \in X$와 $j \in C$에 대하여, 모든 $y \in K_x$에서 $h(y) \ne j$인 $h \in C^Z$ 전체의 집합을 $B_{x,j}$라 하자. $h$를 [[adding-or-removing-an-element|제한]]의 순서쌍 $(h|_{K_x}, h|_{Z - K_x})$로 보내는 함수는 $B_{x,j}$에서 $(C - \{j\})^{K_x} \times C^{Z - K_x}$로의 전단사이다. [[number-of-functions|함수의 개수]]의 (3)과 [[double-counting|두 가지로 세기]]의 (4), [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
\begin{aligned}
P(B_{x,j}) &= \frac{(k - 1)^m\,k^{|Z| - m}}{k^{|Z|}} \\
&= \Bigl(1 - \frac{1}{k}\Bigr)^m
\end{aligned}
$$
이다. $k = 1$이면 $m \ge 1$이므로 이 값은 $0$이다. $A_x = \bigcup_{j=1}^{k} B_{x,j}$는 $K_x$에서 나오지 않는 색이 있다는 사건이고, $p = k\bigl(1 - \frac{1}{k}\bigr)^m$으로 두면 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 $P(A_x) \le p$이다. $A_x$는 $K_x$ 위의 값으로 정해진다([[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]).

$x \in X$를 고정하자. $y \in X - \{x\}$이고 $K_x \cap K_y \ne \emptyset$이면 $x + s = y + s'$인 $s, s' \in S$가 있고, $y \ne x$이므로 $s \ne s'$이며 $y = x + (s - s')$이다. 따라서 그런 $y$는 모두 서로 다른 두 원소의 순서쌍 $(s, s') \in S \times S$ 하나로부터 정해지고, 그런 순서쌍은 $m^2 - m = m(m - 1)$개이므로 그런 $y$는 많아야 $m(m - 1)$개이다([[image-of-finite-set|유한집합의 상]]). $d = m(m - 1)$로 두면 (가)는 $e\,p\,(d + 1) \le 1$이다.

[[symmetric-lovasz-local-lemma|대칭 꼴]]의 (4)를 $V = Z$, $I = X$로 쓰면 어느 $A_x$에도 들지 않는 $c : Z \to C$가 있다. $x \in X$이면 $c \notin A_x$이므로 $x + S$에 모든 색이 나온다.

**(2)의 증명.** [[operations-on-countable-sets|가산집합의 연산]]의 (6)에 의해 $\mathbb{Z}$는 가산집합이다. 순서쌍 $(F, g)$ 가운데, 어떤 $x \in \mathbb{Z}$에서 $F = x + S$이고 $g$가 $F$에서 $\{1, \dots, k\}$로의 전사가 아닌 함수인 것 전체의 집합을 $\mathcal{T}$라 하자. $\mathcal{T}$는 $\mathscr{P}(\mathbb{Z}) \times \mathscr{P}(\mathbb{Z} \times \{1, \dots, k\})$의 부분집합으로 정해지고, $x + S$는 유한집합이므로 $\mathcal{T}$의 원소는 모두 [[compactness-for-finite-colorings|유한 색칠의 콤팩트성]]의 무늬이다.

$Z \subseteq \mathbb{Z}$이고 $c : Z \to \{1, \dots, k\}$라 하자. $c$가 $\mathcal{T}$를 피하는 것은 정확히, $x + S \subseteq Z$인 모든 $x \in \mathbb{Z}$에서 $c|_{x + S}$가 전사일 때, 곧 $x + S$에 모든 색이 나올 때이다. (1)에 의해 $\mathbb{Z}$의 모든 유한 부분집합 $Z$에 $\mathcal{T}$를 피하는 색칠이 있다. 유한 색칠의 콤팩트성의 (1)에 의해 $\mathcal{T}$를 피하는 $c : \mathbb{Z} \to \{1, \dots, k\}$가 있고, 이것이 구하는 색칠이다.

**(3)의 증명.** $m \ge 81k^4$이라 하자. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le 1 - \frac{1}{k} \le \exp\bigl(-\frac{1}{k}\bigr)$이므로 그 항목의 (3)과 (2)에 의해
$$
\Bigl(1 - \frac{1}{k}\Bigr)^m \le \exp\Bigl(\frac{m}{k}\Bigr)^{-1}
$$
이다. 또 같은 (4)와 (3)에 의해
$$
\begin{aligned}
\exp\Bigl(\frac{m}{k}\Bigr) &= \exp\Bigl(\frac{m}{3k}\Bigr)^3 \\
&\ge \Bigl(\frac{m}{3k}\Bigr)^3 = \frac{m^3}{27k^3}
\end{aligned}
$$
이다. $m \ge 1$이므로 $m(m - 1) + 1 \le m^2$이고, 양수의 실수 거듭제곱의 (8)에 의해 $e < 3$이므로 (가)의 왼쪽은
$$
3 \cdot m^2 \cdot k \cdot \frac{27k^3}{m^3} = \frac{81k^4}{m} \le 1
$$
보다 크지 않다.

$k = 2$이고 $m \ge 9$이면 (가)는 $e\,\bigl(m(m - 1) + 1\bigr) \le 2^{m - 1}$과 같고, 이것은 [[two-coloring-of-set-systems|부분집합들의 두 색칠]]의 (3)의 첫째 문장이다.
:::

## 예시와 반례

:::example[두 색과 원소가 아홉인 집합]
$S = \{0, 1, 5, 17, 100, 101, 350, 999, 2000\}$은 원소가 $9$개입니다. (3)과 (2)에 의해, 정수 전체를 두 색으로 칠해 $S$의 모든 평행이동에 두 색이 다 나오게 할 수 있습니다. $S$를 원소가 아홉인 다른 집합으로 바꾸면 색칠은 달라질 수 있지만, 그런 색칠이 있다는 것은 그대로입니다. $m = 9$, $k = 2$에서 (가)의 왼쪽은 약 $0.775$이고, $m = 8$에서는 약 $1.21$이라 (가)가 성립하지 않습니다.
:::

:::example[색의 개수마다 필요한 원소의 개수]
(가)가 성립하는 가장 작은 $m$을 계산하면 다음과 같습니다.

| $k$ | $m$ |
|---|---|
| 1 | 1 |
| 2 | 9 |
| 3 | 20 |
| 4 | 33 |
| 5 | 46 |
| 6 | 61 |
| 7 | 76 |

(3)의 $81k^4$은 $k = 2$에서 $1296$, $k = 3$에서 $6561$이므로 이 표보다 훨씬 큽니다. (3)은 어느 $k$에서도 충분히 큰 $m$이 있다는 것을 계산 없이 보이려고 넉넉하게 잡은 값입니다.
:::

:::counterexample[원소가 셋인 집합과 세 색]
$S = \{0, 1, 3\}$이고 $k = 3$이면 (2)의 결론이 거짓입니다. 그런 $c$가 있다고 합시다. 모든 $x$에서 $x$, $x + 1$, $x + 3$의 색은 서로 다릅니다. 따라서 차가 $1$, $2$, $3$인 두 정수는 색이 다릅니다. 그러면 $0$, $1$, $2$, $3$의 색이 서로 달라야 하는데 색은 셋뿐입니다.

$S = \{0, 1, 2\}$이면 세 색을 차례로 되풀이해 칠하면 되므로, 같은 $m = k = 3$에서도 답은 $S$의 모양에 따라 다릅니다. (가)가 성립하면 이런 차이가 없어집니다.
:::

## 확인 질문

:::check[(1)에서 X 를 자연수의 집합으로 바꾸거나 S 를 자연수만으로 잡아야 하는가?]
그럴 필요가 없습니다. 번호 $x$는 음수여도 되고 $S$에 음수가 있어도 됩니다. 증명이 쓰는 것은 $x + s_0$이 $x$를 정한다는 것과, 만나는 두 평행이동의 번호의 차가 $S$의 서로 다른 두 원소의 차라는 것뿐입니다.
:::

:::check[S 의 원소가 하나이면 (가)는 언제 성립하는가?]
$m = 1$이면 (가)는 $e(k - 1) \le 1$이고, 이것은 $k = 1$일 때만 성립합니다. 원소가 하나인 집합에 두 색 이상이 나올 수 없으므로 $k \ge 2$에서는 결론도 거짓입니다. $k = 1$이면 색이 하나뿐이고 $S \ne \emptyset$이므로 결론은 분명합니다.
:::

---
title: 다항식 방법의 예
title_en: Examples of the Polynomial Method
aliases: [셰발리–워닝 정리의 예, 에르되시–하일브론 정리의 등호, 다항식으로 증명하는 에르되시–긴즈부르크–지브 정리, polynomial method examples]
kind: proposition
field: combinatorics
msc: ["11B13", "11D79", "05E40"]
level: undergrad
summary: 셰발리–워닝 정리가 말하는 영점의 개수를 작은 체에서 직접 세고, 변수가 둘인 이차식에서 차수의 조건을 늦출 수 없음을 본다. 소수의 경우의 에르되시–긴즈부르크–지브 정리를 다항식 두 개로 증명하고, 에르되시–하일브론 정리의 어림이 더 나아질 수 없음을 등차수열로 보인다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, number-of-functions, counting-by-fibres, divisibility, prime-number, integers-modulo-n, ring, ring-examples, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, order-of-a-finite-field, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, erdos-ginzburg-ziv-theorem, erdos-heilbronn-theorem, chevalley-warning-theorem]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/ErdosGinzburgZiv.lean:55, ZMod.erdos_ginzburg_ziv_prime; f₁ 과 f₂, ErdosGinzburgZiv.lean:34–40"
    checked: original
    note: "(3)의 증명의 출처이다. 다항식 f₁, f₂ 와, 공통 영점에서 0 이 아닌 좌표의 자리를 모으는 것이 같다. 출처는 (3)을 법 p 의 정수의 열로 먼저 적고 정수의 열로 옮긴다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Theorem D.51, p. 197"
    checked: original
    note: "(4)의 (ii)는 이 정리의 h = 2 인 경우가 말하는 최솟값을 이루는 집합을 적은 것이다. 정리의 진술은 최솟값만 적는다."
  - ref: freed-combinatorial-nullstellensatz
    loc: "Theorem 4, p. 3"
    checked: original
    note: "차수의 합이 변수의 수 이하일 때 공통 영점의 개수를 법 p 로 적는 정리이다. 출처는 다항식들의 곱이 x_1⋯x_n 의 0 아닌 배수를 최고차항으로 가지면 개수가 법 p 로 1 이나 −1 이고, 그렇지 않으면 0 이라고 적는다. (2)의 x² + y² 은 차수가 2 이고 변수가 둘이며 xy 항이 없는데 영점의 개수는 1 이므로, 출처의 이 판정은 (2)와 맞지 않는다. 이 항목은 이 정리를 쓰지 않고 아홉 점을 직접 세어 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]이고 소수 $p$에 대하여 체이다. 제한된 덧셈집합 $A \dotplus B$는 [[erdos-heilbronn-theorem|에르되시–하일브론 정리]]의 것이고, 공통 영점은 [[chevalley-warning-theorem|셰발리–워닝 정리]]의 것이다. 유한집합의 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (세 제곱의 합) $x^2 + y^2 + z^2 = 0$인 $(x, y, z) \in \mathbb{Z}_3^3$은 정확히 $9$개이고, $(x, y, z) \in \mathbb{Z}_5^3$은 정확히 $25$개이다.
2. (두 제곱의 합) $x^2 + y^2 = 0$인 $(x, y) \in \mathbb{Z}_3^2$은 $([0], [0])$ 하나뿐이다.
3. (소수의 경우의 에르되시–긴즈부르크–지브) $p$가 소수이고 $a_1, \dots, a_{2p-1}$이 정수이면
   $$
   p \mid \sum_{i \in I} a_i
   $$
   이고 $|I| = p$인 $I \subseteq \{1, \dots, 2p - 1\}$이 있다.
4. (에르되시–하일브론 정리의 등호) $p$가 소수이고 $r$, $s$가 $1 \le r \le s \le p$인 정수이며
   $$
   \begin{aligned}
   A &= \{[0], [1], \dots, [r - 1]\}, \\
   B &= \{[0], [1], \dots, [s - 1]\}
   \end{aligned}
   $$
   이라 하자.
   - (i) $r < s$이고 $r + s - 2 \le p$이면 $A \dotplus B = \{[1], \dots, [r + s - 2]\}$이고 $|A \dotplus B| = r + s - 2$이다.
   - (ii) $r = s \ge 2$이고 $2r - 3 \le p$이면 $A \dotplus A = \{[1], \dots, [2r - 3]\}$이고 $|A \dotplus A| = 2r - 3$이다.
:::

:::english
$\mathbb{Z}_p$ is the ring of integers modulo $p$, which is a field for a prime number $p$. The restricted sumset $A \dotplus B$ is that of the Erdős–Heilbronn theorem, and common zeros are those of the Chevalley–Warning theorem. Numbers of elements are those of finite sets.

1. (Sums of three squares) There are exactly $9$ triples $(x, y, z) \in \mathbb{Z}_3^3$ with $x^2 + y^2 + z^2 = 0$, and exactly $25$ such triples $(x, y, z) \in \mathbb{Z}_5^3$.
2. (Sums of two squares) The only $(x, y) \in \mathbb{Z}_3^2$ with $x^2 + y^2 = 0$ is $([0], [0])$.
3. (Erdős–Ginzburg–Ziv for a prime) If $p$ is a prime number and $a_1, \dots, a_{2p-1}$ are integers, then there is $I \subseteq \{1, \dots, 2p - 1\}$ with $|I| = p$ and
   $$
   p \mid \sum_{i \in I} a_i.
   $$
4. (Equality in the Erdős–Heilbronn theorem) Let $p$ be a prime number, let $r$, $s$ be integers with $1 \le r \le s \le p$, and let
   $$
   \begin{aligned}
   A &= \{[0], [1], \dots, [r - 1]\}, \\
   B &= \{[0], [1], \dots, [s - 1]\}.
   \end{aligned}
   $$
   - (i) If $r < s$ and $r + s - 2 \le p$, then $A \dotplus B = \{[1], \dots, [r + s - 2]\}$ and $|A \dotplus B| = r + s - 2$.
   - (ii) If $r = s \ge 2$ and $2r - 3 \le p$, then $A \dotplus A = \{[1], \dots, [2r - 3]\}$ and $|A \dotplus A| = 2r - 3$.
:::

## 직관

앞의 정리들은 "적어도 이만큼 있다" 또는 "개수가 $p$의 배수이다"라고만 말합니다. 새 자를 샀을 때 길이를 아는 물건부터 재 보듯이, 답을 손으로 셀 수 있는 작은 경우에 정리를 대어 보면 정리가 무엇을 말하고 무엇을 말하지 않는지가 보입니다.

(1)과 (2)는 [[chevalley-warning-theorem|셰발리–워닝 정리]]를 재 봅니다. 변수가 셋이고 차수가 $2$이면 영점의 개수가 $3$과 $5$의 배수로 나오고, 변수를 둘로 줄이면 $1$개가 되어 배수가 아니게 됩니다. (4)는 [[erdos-heilbronn-theorem|에르되시–하일브론 정리]]의 (1)과 (2)의 오른쪽 수를 하나도 키울 수 없다는 것을 보입니다.

(3)은 방향이 다릅니다. 1단원의 [[erdos-ginzburg-ziv-theorem|에르되시–긴즈부르크–지브 정리]]에서 소수인 경우를 다항식으로 다시 증명합니다. 정수 $2p - 1$개에서 합이 $p$의 배수인 $p$개를 고르는 문제에는 다항식이 나오지 않습니다. 고르는 일을 변수로 옮기는 것이 요령입니다. $i$번째 수를 고르면 $x_i \ne 0$, 고르지 않으면 $x_i = 0$으로 적습니다. $\mathbb{Z}_p$에서 $x_i^{p-1}$은 $x_i \ne 0$이면 $1$, 아니면 $0$이므로 "고른 개수"와 "고른 수의 합"이 모두 다항식이 됩니다.

## 증명

:::idea
(1), (2), (4)는 직접 센다. (3)은 고른 자리의 개수와 고른 수의 합을 나타내는 $p - 1$차 다항식 두 개를 만들어 셰발리–워닝 정리를 쓴다. 차수의 합 $2p - 2$가 변수의 수 $2p - 1$보다 작다.
:::

:::hint
$\mathbb{Z}_5$에서 제곱은 $[0]$, $[1]$, $[4]$뿐입니다. $z$를 먼저 정하고 $x^2 + y^2 = -z^2$인 $(x, y)$를 세어 봅니다.
:::

:::hint
(3)에서 $f_1 = \sum X_i^{p-1}$과 $f_2 = \sum [a_i] X_i^{p-1}$의 원점이 아닌 공통 영점을 잡으면, $x_i \ne 0$인 $i$의 개수는 $1$ 이상 $2p - 1$ 이하인 $p$의 배수입니다.
:::

:::proof
소수 $p$에 대하여 $\mathbb{Z}_p$는 원소가 $p$개인 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)), $u \in \mathbb{Z}_p$가 $[0]$이 아니면 $u^{p-1} = [1]$이다([[order-of-a-finite-field|유한체의 원소 개수]]의 (6)).

**1의 증명.** *$\mathbb{Z}_3$의 경우.* $[1]^2 = [2]^2 = [1]$이므로 $x^2 + y^2 + z^2 = [w]$이다. 여기서 $w$는 세 좌표 가운데 $[0]$이 아닌 것의 개수이다. $0 \le w \le 3$이므로 합이 $[0]$인 것은 정확히 $w = 0$이거나 $w = 3$일 때이다. 앞의 것은 $1$개, 뒤의 것은 $2^3 = 8$개이므로 모두 $9$개이다.

*$\mathbb{Z}_5$의 경우.* $[0]^2 = [0]$, $[1]^2 = [4]^2 = [1]$, $[2]^2 = [3]^2 = [4]$이다. 곧 제곱이 $[0]$인 원소는 $1$개, $[1]$인 원소는 $2$개, $[4]$인 원소는 $2$개이다. $z$를 정하고 $x^2 + y^2 = -z^2$인 $(x, y)$를 센다.

- $z = [0]$이면 $x^2 + y^2 = [0]$이다. $(x^2, y^2)$은 $([0], [0])$, $([1], [4])$, $([4], [1])$ 가운데 하나이므로 $(x, y)$는 $1 + 4 + 4 = 9$개이다.
- $z^2 = [1]$이면 $x^2 + y^2 = [4]$이다. $(x^2, y^2)$은 $([0], [4])$, $([4], [0])$ 가운데 하나이므로 $(x, y)$는 $2 + 2 = 4$개이다.
- $z^2 = [4]$이면 $x^2 + y^2 = [1]$이다. $(x^2, y^2)$은 $([0], [1])$, $([1], [0])$ 가운데 하나이므로 $(x, y)$는 $4$개이다.

둘째 경우와 셋째 경우의 $z$는 두 개씩이므로 모두 $9 + 2 \cdot 4 + 2 \cdot 4 = 25$개이다.

**2의 증명.** $x^2 + y^2 = [w]$이고 $w$는 두 좌표 가운데 $[0]$이 아닌 것의 개수이다. $0 \le w \le 2$이므로 합이 $[0]$인 것은 $w = 0$일 때뿐이다.

**3의 증명.** $n = 2p - 1$이라 하고 $\mathbb{Z}_p[X_1, \dots, X_n]$에서
$$
\begin{aligned}
f_1 &= X_1^{p-1} + \cdots + X_n^{p-1}, \\
f_2 &= [a_1] X_1^{p-1} + \cdots + [a_n] X_n^{p-1}
\end{aligned}
$$
로 두자.

모든 $i$에서 $p \mid a_i$이면 $I = \{1, \dots, p\}$로 두면 된다($p \le 2p - 1$이다). 그렇지 않으면 $f_1$과 $f_2$는 모두 $0$이 아니고, $p - 1 \ge 1$이므로 전체 차수가 $p - 1$이며 상수항이 $0$이다. 차수의 합은 $2p - 2 < n$이므로 셰발리–워닝 정리의 (2)에 의해 모든 항이 $0$인 열이 아닌 공통 영점 $x \in \mathbb{Z}_p^n$이 있다. $I = \{i : x_i \ne [0]\}$으로 두면 $1 \le |I| \le 2p - 1$이다. $i \in I$이면 $x_i^{p-1} = [1]$이고 $i \notin I$이면 $x_i^{p-1} = [0]$이므로
$$
\begin{aligned}
[0] &= f_1(x) = \bigl[\,|I|\,\bigr], \\
[0] &= f_2(x) = \Bigl[ \sum_{i \in I} a_i \Bigr]
\end{aligned}
$$
이다. 첫 식에 의해 $|I|$는 $p$의 배수이고 $1$ 이상 $2p - 1$ 이하이므로 $|I| = p$이다. 둘째 식에 의해 $p \mid \sum_{i \in I} a_i$이다.

**4의 증명.** $0 \le i \le r - 1$이고 $0 \le j \le s - 1$인 정수 $i$, $j$에 대하여, $r, s \le p$이므로 $[i] \ne [j]$인 것은 정확히 $i \ne j$일 때이다. 따라서 $A \dotplus B$는 그런 $i \ne j$에 대한 $[i + j]$ 전체의 집합이다. $i \ne j$이면 둘 가운데 하나는 $1$ 이상이므로 $i + j \ge 1$이다.

*(i)* $i + j \le (r - 1) + (s - 1) = r + s - 2$이므로 $A \dotplus B \subseteq \{[1], \dots, [r + s - 2]\}$이다. 거꾸로 $1 \le v \le r + s - 2$라 하자. $v \le s - 1$이면 $(i, j) = (0, v)$로 두고, $v \ge s$이면 $(i, j) = (v - s + 1, s - 1)$로 둔다. 뒤의 경우에 $1 \le i \le r - 1 < s - 1 = j$이다. 두 경우 모두 $i \ne j$이고 $i + j = v$이다. $r + s - 2 \le p$이므로 $[1], \dots, [r + s - 2]$는 서로 다르고, 원소의 개수는 $r + s - 2$이다.

*(ii)* $r = s$이고 $i \ne j$이면 둘 가운데 하나는 $r - 2$ 이하이므로 $i + j \le 2r - 3$이다. 거꾸로 $1 \le v \le 2r - 3$이라 하자. $v \le r - 1$이면 $(i, j) = (0, v)$로 두고, $v \ge r$이면 $(i, j) = (v - r + 1, r - 1)$로 둔다. 뒤의 경우에 $1 \le i \le r - 2 < j$이다. 두 경우 모두 $i \ne j$이고 $i + j = v$이다. $2r - 3 \le p$이므로 $[1], \dots, [2r - 3]$은 서로 다르다.
:::

## 예시와 반례

:::example[법 3 의 다섯 정수에서 셋 고르기]
$p = 3$이고 다섯 정수가 $1, 1, 2, 2, 5$이면 (3)은 합이 $3$의 배수인 세 자리가 있다고 말합니다. 뒤의 세 자리의 합 $2 + 2 + 5 = 9$가 그런 것입니다. 증명의 공통 영점으로는 $x = ([0], [0], [1], [1], [1])$이 이 자리를 가리킵니다. $f_1(x) = [3] = [0]$이고 $f_2(x) = [2 + 2 + 5] = [0]$입니다.
:::

:::counterexample[수가 하나 모자랄 때]
(3)의 $2p - 1$을 $2p - 2$로 줄이면 거짓이 됩니다. $0$을 $p - 1$개, $1$을 $p - 1$개 놓으면 어느 $p$개를 골라도 합은 $1$ 이상 $p - 1$ 이하입니다. $0$만으로도, $1$만으로도 $p$개를 채울 수 없기 때문입니다. 이때 두 다항식의 차수의 합 $2p - 2$는 변수의 수와 같습니다.
:::

:::counterexample[크기가 같을 때의 등호]
$r = s = 2$이면 (4)의 (i)의 식 $\{[1], \dots, [r + s - 2]\}$은 $\{[1], [2]\}$이지만 $A \dotplus A = \{[1]\}$입니다. $[2] = [1] + [1]$은 같은 원소를 두 번 쓴 것이므로 들어가지 않습니다. (i)에서 $r < s$라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$x^2 + y^2 = 0$의 해가 $\mathbb{Z}_5^2$에는 몇 개인가? 셰발리–워닝 정리로 이 수가 $5$의 배수라고 말할 수 있는가?]
(1)의 증명에서 센 대로 $9$개이고, $5$의 배수가 아닙니다. 차수 $2$가 변수의 수 $2$보다 작지 않으므로 정리의 가정이 성립하지 않습니다.
:::

:::check[(3)의 증명에서 $|I| = p$라고 할 수 있는 까닭은 무엇인가?]
$f_1(x) = [0]$에서 $|I|$가 $p$의 배수라는 것이 나오고, $x$가 원점이 아니므로 $|I| \ge 1$이며, 변수가 $2p - 1$개이므로 $|I| < 2p$입니다. $1$ 이상 $2p - 1$ 이하인 $p$의 배수는 $p$뿐입니다.
:::

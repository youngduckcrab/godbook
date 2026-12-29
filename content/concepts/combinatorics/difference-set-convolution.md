---
title: 차이집합과 합성곱
title_en: Difference Sets and Convolution
aliases: [차이집합의 합성곱 등식, 지시함수의 p중 합성곱, convolution identity for difference sets, difference sets and convolution]
kind: lemma
field: combinatorics
msc: ["05B10", "11B30"]
level: undergrad
summary: 차이집합이라는 조건을 지시함수의 합성곱에 관한 등식 하나로 적는다. 또 지시함수를 소수 p번 합성곱한 것의 값이 그 집합을 p배 한 집합의 지시함수의 값과 p를 법으로 합동임을, 원소의 열의 자리를 돌려 가며 세어 증명한다.
proof: full
requires: [set, subset, function, finite-set, number-of-elements-is-unique, injective-surjective-bijective, cartesian-product, even-and-odd, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem, congruence-modulo-n, fermats-little-theorem, greatest-common-divisor, bezout-identity, prime-power-divisors, integers-modulo-n, number-of-functions, indicator-function, complex-field, group, number-groups, power-in-a-group, laws-of-exponents, order-divides-group-order, group-action, stabilizer-and-fixed-points, p-group, fixed-points-of-p-group-action, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, sumset, parseval-and-convolution-on-finite-abelian-group, difference-set]
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "20.1절, Proposition 20.1, p.211"
    checked: original
    note: "(2)가 이 명제이다. 출처는 합성곱의 등식을 λ · 1 + (k − λ)δ/v^{1/2} 로 적고 δ 는 0 에서 값이 v^{1/2} 이다. 이 항목의 e_0 은 0 에서 값이 1 이므로 같은 등식이다."
  - ref: kolsch-abelian-difference-sets
    loc: "1절, Theorem 1, p.2"
    checked: original
    note: "소수 승수 정리의 진술이다. 출처는 증명을 적지 않는다. (3)과 (4)는 이 사이트에서 그 정리를 증명할 때 쓰려고 이 항목에서 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $v = |G|$라 하자. $\mathbb{C}^G$와 한 점의 함수 $e_a$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], [[parseval-and-convolution-on-finite-abelian-group|합성곱]] $f \ast h$는
$$
(f \ast h)(x) = \sum_{y \in G} f(y)\,h(x - y)
$$
이다. 실숫값 함수도 $\mathbb{C}^G$의 원소로 본다. $\chi_G$는 모든 값이 $1$인 함수이다. $A + a$, $-A$, $mA$, 차의 개수 $c_D(g)$, 차이집합은 [[difference-set|차이집합]]의 것이고, $\equiv$는 [[congruence-modulo-n|합동]]이다.

**뒤집은 함수.** $f \in \mathbb{C}^G$일 때 $x$에서의 값이 $f(-x)$인 함수를 이 항목과 이것을 인용하는 항목에서 $f^{-}$로 쓴다.

**거듭 합성곱.** $f \in \mathbb{C}^G$와 자연수 $j$에 대하여 $f^{\ast 1} = f$, $f^{\ast (j+1)} = f^{\ast j} \ast f$로 정한다.

다음이 성립한다.

1. (계산) $f, h \in \mathbb{C}^G$, $a \in G$, $A \subseteq G$라 하자.
   - (i) $f \ast \chi_G = \bigl(\sum_{x \in G} f(x)\bigr)\chi_G$이다.
   - (ii) 모든 $x \in G$에서 $(e_a \ast f)(x) = f(x - a)$이고, 특히 $e_a \ast \chi_A = \chi_{A + a}$이다.
   - (iii) $(f \ast h)^{-} = f^{-} \ast h^{-}$이고 $(\chi_A)^{-} = \chi_{-A}$이다.
   - (iv) $f$와 $h$의 값이 모두 정수이면 $f \ast h$의 값도 모두 정수이다.
2. (차이집합의 등식) $D \subseteq G$이면 모든 $g \in G$에서 $(\chi_D \ast \chi_{-D})(g) = c_D(g)$이다. $k = |D|$이고 $1 < k < v - 1$이며 $\lambda$가 정수라 하자. $D$가 $(v, k, \lambda)$ 차이집합인 것은 정확히 $n = k - \lambda$에 대하여
   $$
   \chi_D \ast \chi_{-D} = n e_0 + \lambda \chi_G
   $$
   일 때이다.
3. (합이 정해진 열의 개수) $D \subseteq G$이고 $j$가 자연수이면, $\chi_D^{\ast j}(g)$는 $s_1 + \cdots + s_j = g$인 $D$의 원소의 길이 $j$인 열 $s_1, \dots, s_j$의 개수이다. 또 $\sum_{g \in G} \chi_D^{\ast j}(g) = |D|^j$이다.
4. (**소수 번 합성곱**) $D \subseteq G$이고 $p$가 [[prime-number|소수]]이면 모든 $g \in G$에서 $\chi_D^{\ast p}(g)$와 $|\{d \in D : p \cdot d = g\}|$는 $p$를 법으로 합동이다. $p \nmid v$이면 모든 $g \in G$에서 $\chi_D^{\ast p}(g) \equiv \chi_{pD}(g) \pmod p$이다.
:::

:::english
Let $G$ be a finite abelian group written additively and put $v = |G|$. The convolution is $(f \ast h)(x) = \sum_{y \in G} f(y)\,h(x - y)$. Real-valued functions are also regarded as elements of $\mathbb{C}^G$. The function $\chi_G$ has all values equal to $1$.

**Reflected function.** For $f \in \mathbb{C}^G$, the function whose value at $x$ is $f(-x)$ is written $f^{-}$ in this entry and in the entries citing it.

**Iterated convolution.** For $f \in \mathbb{C}^G$ and a natural number $j$ we put $f^{\ast 1} = f$ and $f^{\ast (j+1)} = f^{\ast j} \ast f$.

The following hold.

1. (Computation) Let $f, h \in \mathbb{C}^G$, $a \in G$ and $A \subseteq G$.
   - (i) $f \ast \chi_G = \bigl(\sum_{x \in G} f(x)\bigr)\chi_G$.
   - (ii) $(e_a \ast f)(x) = f(x - a)$ for all $x \in G$, and in particular $e_a \ast \chi_A = \chi_{A + a}$.
   - (iii) $(f \ast h)^{-} = f^{-} \ast h^{-}$ and $(\chi_A)^{-} = \chi_{-A}$.
   - (iv) If all values of $f$ and $h$ are integers, then so are all values of $f \ast h$.
2. (The identity for difference sets) If $D \subseteq G$, then $(\chi_D \ast \chi_{-D})(g) = c_D(g)$ for all $g \in G$. Let $k = |D|$, $1 < k < v - 1$ and let $\lambda$ be an integer. Then $D$ is a $(v, k, \lambda)$ difference set if and only if $\chi_D \ast \chi_{-D} = n e_0 + \lambda \chi_G$ with $n = k - \lambda$.
3. (Counting sequences with a given sum) If $D \subseteq G$ and $j$ is a natural number, then $\chi_D^{\ast j}(g)$ is the number of sequences $s_1, \dots, s_j$ of length $j$ of elements of $D$ with $s_1 + \cdots + s_j = g$. Moreover $\sum_{g \in G} \chi_D^{\ast j}(g) = |D|^j$.
4. (**Convolving a prime number of times**) If $D \subseteq G$ and $p$ is a prime, then $\chi_D^{\ast p}(g) \equiv |\{d \in D : p \cdot d = g\}| \pmod p$ for all $g \in G$. If $p \nmid v$, then $\chi_D^{\ast p}(g) \equiv \chi_{pD}(g) \pmod p$ for all $g \in G$.
:::

## 직관

원탁에 $p$명이 둘러앉아 저마다 카드를 한 장씩 들고 있습니다. 카드에는 $D$의 원소가 하나씩 적혀 있고, 모두의 합은 $g$입니다. 모두가 한 자리씩 옆으로 옮겨 앉아도 합은 그대로입니다. $p$가 소수이면, 옮겨 앉아서 생기는 배치는 모두 다르거나($p$가지) 모두 같습니다($1$가지). 모두 같은 것은 모든 카드가 같을 때뿐입니다. 그래서 배치의 수를 $p$로 나눈 나머지는 같은 카드만 든 배치의 수로 정해집니다. 이것이 (4)입니다.

그런 배치에서 카드가 모두 $d$이면 합은 $p \cdot d$입니다. $p$가 $v$를 나누지 않으면 $p$배를 하는 것은 원소를 다시 늘어놓는 일이므로, $p \cdot d = g$인 $d \in D$는 많아야 하나이고 $g \in pD$일 때만 있습니다.

(2)는 차이집합의 조건을 함수의 등식으로 바꾼 것입니다. $0$이 아닌 원소마다 따로 조건을 적는 대신 등식 하나를 적으므로, 양쪽에 다른 함수를 합성곱해 계산을 이어 갈 수 있습니다. $\chi_G$는 무엇과 합성곱해도 자신의 상수배가 되어 다루기 쉽습니다.

## 증명

:::idea
(2)는 지시함수의 합성곱이 순서쌍을 센다는 것이다. (4)는 $\mathbb{Z}_p$가 길이 $p$인 열의 자리를 돌리는 작용에서 고정점의 개수를 세는 것이다.
:::

:::hint
열 $s_1, \dots, s_p$의 번호를 $\mathbb{Z}_p$의 원소로 바꾸어 함수 $s : \mathbb{Z}_p \to D$로 보세요. 번호를 $a$만큼 옮긴 함수는 무엇입니까?
:::

:::hint
$p$-군이 유한집합에 작용할 때, 집합의 원소의 개수와 고정점의 개수는 $p$를 법으로 합동입니다.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. "합의 ($i$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($i$)이고, "합성곱의 ($i$)"는 [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 ($i$)이다.

**(1)의 증명.** (i) $(f \ast \chi_G)(x) = \sum_{y \in G} f(y)$이다. (ii) $e_a(y) \ne 0$인 $y$는 $a$뿐이므로 합의 (4)의 (iv)에 의해 $(e_a \ast f)(x) = f(x - a)$이다. $x - a \in A$인 것은 정확히 $x \in A + a$일 때이다. (iii) 합의 (3)으로 $y$를 $-y$로 바꾸면
$$
\begin{aligned}
&(f \ast h)(-x) \\
&\quad = \sum_{y \in G} f(y)\,h(-x - y) \\
&\quad = \sum_{y \in G} f(-y)\,h(-(x - y))
\end{aligned}
$$
이고 이것은 $(f^{-} \ast h^{-})(x)$이다. $-x \in A$인 것은 정확히 $x \in -A$일 때이다. (iv) 합의 (5)의 (ii)를 덧셈군 $\mathbb{C}$의 부분군 $\mathbb{Z}$에 쓴다.

**(2)의 증명.** 첫 등식은 합성곱의 (4)와 $c_D$의 정의이다. $n e_0 + \lambda \chi_G$의 값은 $0$에서 $n + \lambda = k$이고 다른 점에서 $\lambda$이다. 차이집합의 (1)에 의해 $c_D(0) = k$이므로, 등식이 성립하는 것은 정확히 $0$이 아닌 모든 $g$에서 $c_D(g) = \lambda$일 때이다. $1 < k < v - 1$이므로 이것은 $D$가 $(v, k, \lambda)$ 차이집합이라는 말이다.

**(3)의 증명.** $j$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $j = 1$이면 $\chi_D(g)$는 $s_1 = g$인 $s_1 \in D$의 개수이다. $j$에서 성립한다고 하자. 합성곱은 교환법칙을 만족하므로(합성곱의 (3))
$$
\begin{aligned}
\chi_D^{\ast (j+1)}(g) &= \sum_{y \in G} \chi_D(y)\,\chi_D^{\ast j}(g - y) \\
&= \sum_{d \in D} \chi_D^{\ast j}(g - d)
\end{aligned}
$$
이다. $d$에서의 항은 $s_{j+1} = d$이고 합이 $g$인 길이 $j + 1$인 열의 개수이고, 이것을 모든 $d \in D$에 대하여 더하면 합이 $g$인 열 전체의 개수이다. 마지막 식은 합성곱의 (3)의 값의 합에 관한 등식을 $j - 1$번 쓴 것이다.

**(4)의 증명.** $g \in G$를 고정하고, $\sum_{i \in \mathbb{Z}_p} s(i) = g$인 [[function|함수]] $s : \mathbb{Z}_p \to D$ 전체의 집합을 $X$라 하자. [[number-of-functions|함수의 개수]]의 (3)에 의해 $X$는 유한집합이다. $\{1, \dots, p\}$의 원소 $i$에 $[i] \in \mathbb{Z}_p$를 대응시키는 전단사로 번호를 바꾸면 합의 (3)과 이 항목의 (3)에 의해 $|X| = \chi_D^{\ast p}(g)$이다.

$a \in \mathbb{Z}_p$와 $s \in X$에 대하여 $a \cdot s$를 $(a \cdot s)(i) = s(i + a)$인 함수라 하자. 합의 (3)에 의해 $a \cdot s \in X$이다. $0 \cdot s = s$이고
$$
\begin{aligned}
(a \cdot (b \cdot s))(i) &= (b \cdot s)(i + a) \\
&= s(i + a + b)
\end{aligned}
$$
이므로 $a \cdot (b \cdot s) = (a + b) \cdot s$이다. 따라서 군 $(\mathbb{Z}_p, +)$가 $X$에 [[group-action|작용]]한다. $|\mathbb{Z}_p| = p$이므로 이 군은 [[p-group|p-군]]이고, [[fixed-points-of-p-group-action|p-군의 작용의 고정점]]의 (1)에 의해 $|X|$는 [[stabilizer-and-fixed-points|고정점]]의 개수와 $p$를 법으로 합동이다.

$s$가 고정점인 것은 정확히 모든 $a, i \in \mathbb{Z}_p$에서 $s(i + a) = s(i)$일 때, 곧 $s$가 상수일 때이다. 값이 모두 $d \in D$인 함수의 값의 합은 합의 (4)의 (iii)에 의해 $p \cdot d$이므로, 그 함수가 $X$에 속하는 것은 정확히 $p \cdot d = g$일 때이다. 따라서 고정점은 $|\{d \in D : p \cdot d = g\}|$개이고 첫 합동식을 얻는다.

$p \nmid v$라 하자. $p$는 소수이므로 $\gcd(p, v) = 1$이고, [[bezout-identity|베주 항등식]]에 의해 $\alpha p + \beta v = 1$인 정수 $\alpha$, $\beta$가 있다. $p \cdot d = p \cdot d'$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $v \cdot (d - d') = 0$이므로 [[laws-of-exponents|지수법칙]]의 (6)에 의해 $d - d' = (\alpha p + \beta v) \cdot (d - d') = 0$이다. 따라서 $p \cdot d = g$인 $d \in D$는 많아야 하나이고, 있는 것은 정확히 $g \in pD$일 때이다. 곧 그 개수는 $\chi_{pD}(g)$이다.
:::

## 예시와 반례

:::example[ℤ₇에서 두 번 합성곱하기]
$G = \mathbb{Z}_7$, $D = \{1, 2, 4\}$, $p = 2$라 합시다. $D$의 두 원소의 합을 순서를 구별해 셉니다.

$$
\begin{array}{c|ccccccc}
g & 0 & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline
\chi_D^{\ast 2}(g) & 0 & 1 & 1 & 2 & 1 & 2 & 2 \\
\chi_{2D}(g) & 0 & 1 & 1 & 0 & 1 & 0 & 0
\end{array}
$$

$3 = 1 + 2 = 2 + 1$처럼 서로 다른 두 원소의 합은 순서를 바꾼 것과 짝지어지므로 짝수 번 나옵니다. 홀수가 되는 것은 $1 + 1$, $2 + 2$, $4 + 4$ 때문이고, 그 값이 $2D = \{2, 4, 1\}$입니다. 표의 두 줄은 $2$로 나눈 나머지가 같습니다.
:::

:::example[차이집합의 등식을 점마다 읽기]
같은 $D$는 $(7, 3, 1)$ 차이집합이고 $n = 2$입니다. (2)의 등식은 $\chi_D \ast \chi_{-D} = 2e_0 + \chi_G$이고, 값은 $0$에서 $3$, 나머지 여섯 점에서 $1$입니다. 값을 모두 더하면 $3 + 6 = 9 = |D|^2$입니다.
:::

:::counterexample[$p \mid v$이면]
$G = \mathbb{Z}_2^2$, $D = \{(0, 0), (1, 0)\}$, $p = 2$라 합시다. 모든 $x$에서 $2 \cdot x = 0$이므로 $2D = \{0\}$이고 $\chi_{2D}(0) = 1$입니다. 그러나 $0 = 0 + 0 = (1, 0) + (1, 0)$이므로 $\chi_D^{\ast 2}(0) = 2$이고, 이것은 $1$과 $2$를 법으로 합동이 아닙니다. (4)의 첫 합동식은 $|\{d \in D : 2 \cdot d = 0\}| = 2$로 그대로 성립합니다.
:::

:::counterexample[$p$가 소수가 아니면]
$\mathbb{Z}_7$에서 $D = \{1, 2, 4\}$이고 $j = 4$라 합시다. $1 + 1 + 2 + 2 = 6$이고 $4 + 4 + 4 + 1 = 13$이므로 합이 $6$인 길이 $4$인 열은 $1, 1, 2, 2$를 늘어놓은 것 $6$개와 $4, 4, 4, 1$을 늘어놓은 것 $4$개입니다. 이 밖에는 없습니다. $4D = \{4, 1, 2\}$이므로 $\chi_{4D}(6) = 0$인데 $\chi_D^{\ast 4}(6) = 10$은 $4$의 배수가 아닙니다. 네 자리를 두 칸 돌리면 제자리로 오는 $1, 2, 1, 2$ 같은 열이 있기 때문입니다.
:::

## 확인 질문

:::check[$D$가 $(v, k, \lambda)$ 차이집합일 때 $\chi_D \ast \chi_{-D} \ast \chi_D$를 $\chi_D$와 $\chi_G$로 적으면 무엇입니까?]
(2)와 합성곱의 (3), 이 항목의 (1)의 (i)에 의해 $(n e_0 + \lambda \chi_G) \ast \chi_D = n\chi_D + \lambda k \chi_G$입니다.
:::

:::check[$D$가 $G$ 전체이면 (4)의 합동식은 무엇을 말합니까?]
$\chi_G^{\ast p}(g)$는 합이 $g$인 길이 $p$인 열의 개수이고, 앞의 $p - 1$개를 마음대로 고르면 마지막 하나가 정해지므로 $v^{p-1}$입니다. $p \nmid v$이면 $pG = G$이므로 $v^{p-1} \equiv 1 \pmod p$라는 말입니다. 이것은 $v$에 관한 [[fermats-little-theorem|페르마의 소정리]]의 1입니다.
:::

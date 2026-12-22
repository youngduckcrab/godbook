---
title: 유한체의 제곱인 원소
title_en: Squares in a Finite Field
aliases: [유한체의 제곱 원소, 제곱 판정값, 유한체의 오일러 판정법, squares in a finite field, quadratic character of a finite field]
kind: proposition
field: field-theory
msc: ["11T30", "12E20"]
level: undergrad
proof: full
summary: 표수가 2가 아닌 유한체의 원소가 제곱인지를 1, −1, 0 으로 나타내는 제곱 판정값 s_F 를 정하고, 0 이 아닌 원소의 절반이 제곱이라는 것, 거듭제곱으로 하는 판정과 곱셈성, y² = c 의 해의 개수와 판정값의 합을 보인다. 원소가 p 개인 체에서는 르장드르 기호와 같다.
requires: [prime-number, divisibility, even-and-odd, division-theorem, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, set-operations, number-groups, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, order-divides-group-order, sum-over-a-finite-set-in-an-abelian-group, integers-modulo-n, group-of-units-modulo-n, ring, ring-basic-properties, ring-examples, integral-domain, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, finite-products-in-a-commutative-ring, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, finite-field-examples, quadratic-residue, legendre-symbol]
sources:
  - ref: stein-elementary-number-theory
    loc: "4.1절 Statement of the Quadratic Reciprocity Law, 법 5 의 제곱의 예 (p.70), Lemma 4.1.4 와 그 증명, Remark 4.1.5 (p.71), Theorem 4.1.7 (p.72); 4.2절 Euler's Criterion, Proposition 4.2.1 (p.73)과 그 증명 (p.74), Corollary 4.2.3 (p.74); 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Lemma 4.4.9 의 증명 (p.84); 6.4.3 소절 The Elliptic Curve Discrete Logarithm Problem, E(Z/7Z) 의 예 뒤의 문단 (p.139)"
    checked: original
    note: "출처는 원소가 p 개인 체 Z/pZ 에서만 다룬다. 이 항목은 표수가 2 가 아닌 유한체로 넓혔고, 원시근 대신 유한체의 곱셈군의 생성원을 쓴다. 제곱인 원소가 생성원의 짝수 제곱이라는 것과 곱셈성은 Lemma 4.1.4 의 증명, (2)는 Proposition 4.2.1 과 Corollary 4.2.3 의 확장이다. 출처의 Proposition 4.2.1 의 증명은 두 준동형의 핵을 비교하고, 이 항목은 생성원의 m제곱이 −1 임을 쓴다. Lemma 4.4.9 의 증명은 (Z/pZ)^* 의 절반이 1, 절반이 −1 로 간다는 것에서 g₀ = 0 을 얻으며, 이것은 (5)의 Z/pZ 경우와 같은 셈이다. 6.4.3 소절은 x 마다 x³ + ax + b 가 제곱인지를 세어 타원곡선의 점의 개수를 구하는 방법을 적으며, (4)를 쓰는 자리이다. 반례 '원소가 25개인 체에서 제곱이 되는 2' 가 쓰는, 법 5 의 0 이 아닌 제곱이 1 과 4 뿐이라는 것은 p.70 의 예에 있다. 확인 질문 '$-1$이 $F$에서 제곱인 원소인 것은 $q$를 $4$로 나눈 나머지가 얼마일 때인가?' 의 Z/pZ 경우는 Theorem 4.1.7 에 함께 적힌, −1 의 르장드르 기호가 (−1)^((p−1)/2) 이라는 식이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 $\operatorname{char} F \ne 2$라 하자. $q = |F|$로 쓴다. 가역원의 군 $F^{\times} = F - \{0\}$은 [[field|가역원과 체]]의 것이고, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $c \in F$가 **제곱인 원소**(square)인 것은 정확히 $c = y^2$인 $y \in F$가 있을 때이다.

**제곱 판정값.** $c \in F$에 대하여 정수 $s_F(c)$를 다음과 같이 정하고 $c$의 **제곱 판정값**이라 한다. $c = 0$이면 $s_F(c) = 0$, $c$가 $0$이 아닌 제곱인 원소이면 $s_F(c) = 1$, $c$가 제곱인 원소가 아니면 $s_F(c) = -1$이다. $0 = 0^2$은 제곱인 원소이므로 모든 $c$는 세 경우 가운데 정확히 하나에 해당한다. $s_F(c)$는 $F$의 원소가 아니라 정수이고, $s_F(c) \cdot 1$은 $F$에서의 정수배이다.

1. (개수) $q$는 홀수이고, $q = 2m + 1$인 자연수 $m$이 하나 있다. $0$이 아닌 제곱인 원소는 $m$개이고, 제곱이 아닌 원소도 $m$개이다. 거꾸로 원소의 개수가 홀수인 유한체의 표수는 $2$가 아니다.
2. (거듭제곱으로 판정하기) 모든 $c \in F$에서 $c^m = s_F(c) \cdot 1$이다. 여기서 $m$은 (1)의 것이다. $0$, $1$, $-1$은 $F$의 서로 다른 원소이므로 $c^m$은 $s_F(c)$를 정한다.
3. (곱셈성) 모든 $c, d \in F$에서 $s_F(cd) = s_F(c)\,s_F(d)$이다. 따라서 $d \ne 0$이면 $s_F(cd^2) = s_F(c)$이다.
4. (제곱근의 개수) $c \in F$에 대하여 $\{y \in F : y^2 = c\}$는 원소가 $1 + s_F(c)$개인 유한집합이다.
5. (합) 덧셈군 $(\mathbb{Z}, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]에 대하여 $\sum_{c \in F} s_F(c) = 0$이다.
6. (르장드르 기호) $p$가 홀수인 소수이고 $F = \mathbb{Z}_p$이면, 모든 정수 $k$에서 $s_F([k]) = \left(\frac{k}{p}\right)$이다. 오른쪽은 [[legendre-symbol|르장드르 기호]]이다.
7. ($q$제곱) 모든 $c \in F$에서 $c^q = c$이다.
:::

:::english
Let $F$ be a finite field with $\operatorname{char} F \ne 2$, and write $q = |F|$. The group of units $F^{\times} = F - \{0\}$ is that of the entry on units and fields, and powers are those of finite products in a commutative ring. An element $c \in F$ is a **square** if and only if $c = y^2$ for some $y \in F$.

**The value $s_F(c)$.** For $c \in F$ define an integer $s_F(c)$ as follows: $s_F(c) = 0$ if $c = 0$; $s_F(c) = 1$ if $c$ is a nonzero square; $s_F(c) = -1$ if $c$ is not a square. Since $0 = 0^2$ is a square, every $c$ falls into exactly one of the three cases. Note that $s_F(c)$ is an integer, not an element of $F$; $s_F(c) \cdot 1$ is an integer multiple in $F$.

1. (Counting) $q$ is odd, and there is exactly one natural number $m$ with $q = 2m + 1$. There are $m$ nonzero squares and $m$ nonsquares. Conversely, a finite field with an odd number of elements does not have characteristic $2$.
2. (Test by a power) $c^m = s_F(c) \cdot 1$ for all $c \in F$, where $m$ is that of (1). Since $0$, $1$, $-1$ are distinct elements of $F$, $c^m$ determines $s_F(c)$.
3. (Multiplicativity) $s_F(cd) = s_F(c)\,s_F(d)$ for all $c, d \in F$. Hence $s_F(cd^2) = s_F(c)$ if $d \ne 0$.
4. (Number of square roots) For $c \in F$ the set $\{y \in F : y^2 = c\}$ is a finite set with $1 + s_F(c)$ elements.
5. (Sum) For the sum over a finite set in the additive group $(\mathbb{Z}, +)$, $\sum_{c \in F} s_F(c) = 0$.
6. (Legendre symbol) If $p$ is an odd prime and $F = \mathbb{Z}_p$, then $s_F([k]) = \left(\frac{k}{p}\right)$ for all integers $k$, where the right-hand side is the Legendre symbol.
7. (The $q$th power) $c^q = c$ for all $c \in F$.
:::

## 직관

$y$와 $-y$는 제곱이 같습니다. 표수가 $2$가 아니면 $y \ne 0$일 때 $y$와 $-y$는 서로 다르므로, 제곱하는 함수는 $0$이 아닌 원소를 둘씩 하나로 겹칩니다. 그래서 $0$이 아닌 원소의 꼭 절반이 제곱이고, 나머지 절반은 제곱근이 없습니다. 제곱 판정값 $s_F(c)$는 이것을 수로 적은 것으로, $1$을 더하면 제곱근의 개수 $2$, $0$, $1$이 됩니다((4)).

곱셈성은 생성원으로 보면 잘 보입니다. 유한체의 $0$이 아닌 원소는 모두 한 원소 $g$의 거듭제곱 $g^k$이고, 제곱인 것은 $k$가 짝수인 것입니다. 지수를 더할 때 짝수와 홀수가 섞이는 규칙이 $1$과 $-1$을 곱하는 규칙과 같습니다. 또 $g$를 절반쯤, 곧 $m$번 곱하면 $-1$에 닿으므로, $m$제곱을 해 보면 짝수인지 홀수인지가 $1$이나 $-1$로 드러납니다. 이것이 (2)입니다.

원소가 $p$개인 체에서는 새로운 것이 없습니다. (6)에 의해 $s_F$는 르장드르 기호입니다. 다만 유한체에는 원소가 $9$개나 $25$개인 것도 있고, 거기서는 정수의 합동만으로 제곱을 판정할 수 없습니다. 반례에서 봅니다.

## 증명

:::idea
$F^{\times}$는 위수가 $2m$인 원소 $g$로 생성되는 순환군이다. 제곱인 원소를 $g$의 짝수 제곱으로 적으면 개수, 거듭제곱 판정, 곱셈성이 모두 지수의 홀짝에서 나온다.
:::

:::hint
$g^m$을 제곱하면 $1$이다. 체에서 제곱이 $1$인 원소는 무엇뿐이며, $g^m$은 그 가운데 어느 것인가?
:::

:::proof
**준비.** $\operatorname{char} F \ne 2$이고 $\operatorname{char} F$는 소수이므로([[order-of-a-finite-field|유한체의 원소 개수]]의 (1)) $\operatorname{char} F \nmid 2$이다. [[characteristic-of-a-ring|환의 표수]]의 (3)에 의해 $y \in F$이고 $y \ne 0$이면 $2 \cdot y \ne 0$, 곧 $y \ne -y$이다. 특히 $1 \ne -1$이고, $1 \ne 0$, $-1 \ne 0$이므로 $0$, $1$, $-1$은 서로 다르다. $F^{\times}$의 원소의 거듭제곱은 환 $F$에서 구한 것과 군 $F^{\times}$에서 구한 것이 같으므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)) 구별하지 않는다. 체는 [[integral-domain|정역]]이므로 $x, y \in F$에 대하여 $x^2 = y^2$, 곧 $(x - y)(x + y) = 0$인 것은 정확히 $x = y$이거나 $x = -y$일 때이다. 이것을 "제곱이 같은 두 원소"라 부른다.

$(-1)^2 = 1$이고 $-1 \ne 1$이므로 군 $F^{\times}$에서 $-1$의 위수는 $2$이다. $|F^{\times}| = q - 1$이므로(유한체의 원소 개수의 (6)) [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $q - 1 = 2m$인 정수 $m$이 있다. $1 \in F^{\times}$이므로 $q - 1 \ge 1$이고 따라서 $m \ge 1$이다. $m$은 $q$로 정해진다. 이것으로 (1)의 첫 문장이 증명되었다.

[[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $F^{\times} = \langle g \rangle$이고 $\operatorname{ord}(g) = 2m$인 $g$가 있다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $F^{\times}$의 원소는 정확히 $0 \le k \le 2m - 1$인 정수 $k$에 대한 $g^k$이고, 이들은 서로 다르다.

*지수의 홀짝.* 정수 $k$에 대하여 $g^k$가 제곱인 원소인 것은 정확히 $k$가 짝수일 때이다. $k = 2j$이면 $g^k = (g^j)^2$이다. 거꾸로 $g^k = y^2$이면 $y \ne 0$이므로 $y = g^j$인 정수 $j$가 있고 $g^k = g^{2j}$이다. [[order-of-an-element|원소의 위수]]의 (3)에 의해 $2m \mid k - 2j$이므로 $k - 2j$는 짝수이고 $k$도 짝수이다.

**1의 증명.** $A$를 $0$이 아닌 제곱인 원소 전체, $B$를 제곱이 아닌 원소 전체의 집합이라 하자. $0$은 제곱인 원소이므로 $B = F^{\times} - A$이다. $i \in \{1, \dots, m\}$에 $g^{2(i-1)}$을 대응시키는 함수 $\{1, \dots, m\} \to A$를 생각한다. 지수의 홀짝에 의해 값은 $A$에 속한다. $0 \le 2(i - 1) \le 2m - 2$이므로 이 함수는 단사이다. $A$의 원소는 $0 \le k \le 2m - 1$이고 짝수인 $k$에 대한 $g^k$이고, $k = 2j$로 쓰면 $0 \le j \le m - 1$이므로 $i = j + 1$에서의 값이다. 따라서 이 함수는 전단사이고 $|A| = m$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|B| = 2m - m = m$이다.

거꾸로 $F'$이 표수가 $2$인 유한체이면 유한체의 원소 개수의 (3)에 의해 $|F'| = 2^n$이고 $n \ge 1$이므로 $|F'|$은 짝수이다. 짝수이면서 홀수인 정수는 없으므로, 원소의 개수가 홀수이면 표수는 $2$가 아니다.

**2의 증명.** $m \ge 1$이므로 $0^m = 0 = s_F(0) \cdot 1$이다. $u = g^m$이라 하면 $u^2 = g^{2m} = 1 = 1^2$이므로 제곱이 같은 두 원소에 의해 $u = 1$이거나 $u = -1$이다. $1 \le m < 2m = \operatorname{ord}(g)$이므로 $u \ne 1$이고, 따라서 $g^m = -1$이다. $c \in F^{\times}$이면 $c = g^k$인 $k \ge 0$이 있고 $c^m = g^{km} = (g^m)^k = (-1)^k$이다([[laws-of-exponents|지수법칙]]의 (2)). $k$가 짝수이면 이것은 $1$이고, 지수의 홀짝에 의해 $s_F(c) = 1$이다. $k$가 홀수이면 $(-1)^k = -1$이고 $s_F(c) = -1$이다. 어느 경우에도 $c^m = s_F(c) \cdot 1$이다. 마지막 문장은 준비에서 보았다.

**3의 증명.** (2)와 지수법칙에 의해
$$
\begin{aligned}
s_F(cd) \cdot 1 &= (cd)^m = c^m d^m \\
&= (s_F(c) \cdot 1)(s_F(d) \cdot 1) \\
&= (s_F(c)\,s_F(d)) \cdot 1
\end{aligned}
$$
이다(마지막은 [[ring-basic-properties|환의 기본 성질]]의 (6)). $s_F(cd)$와 $s_F(c)\,s_F(d)$는 모두 $-1$, $0$, $1$ 가운데 하나이고, 이 세 정수의 정수배 $-1$, $0$, $1$은 $F$에서 서로 다르므로 두 정수는 같다. $d \ne 0$이면 $s_F(d^2) = 1$이므로 둘째 문장이 나온다.

**4의 증명.** $c = 0$이면 정역에서 $y^2 = 0$인 것은 정확히 $y = 0$일 때이므로 원소는 $1 = 1 + s_F(0)$개이다. $c \ne 0$이고 $c = y_0^2$이면, $y_0 \ne 0$이고 제곱이 같은 두 원소에 의해 집합은 $\{y_0, -y_0\}$이다. 준비에 의해 $y_0 \ne -y_0$이므로 원소는 $2 = 1 + s_F(c)$개이다. $c$가 제곱인 원소가 아니면 집합은 공집합이고 $0 = 1 + s_F(c)$이다.

**5의 증명.** $F$는 서로소인 세 집합 $\{0\}$, $A$, $B$의 합집합이다. 유한집합 위의 합의 (7)로 나누고 (4)의 (iii)으로 각 조각의 합을 구하면
$$
\begin{aligned}
\sum_{c \in F} s_F(c) &= 0 + m \cdot 1 + m \cdot (-1) \\
&= 0
\end{aligned}
$$
이다.

**6의 증명.** $\mathbb{Z}_p$는 원소가 $p$개인 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)) 표수는 $p \ne 2$이다. $[k] = [0]$인 것은 정확히 $p \mid k$일 때이고 이때 양쪽이 모두 $0$이다. $p \nmid k$라 하자. [[quadratic-residue|이차잉여]]의 (3)에 의해 $k$가 법 $p$의 이차잉여인 것은 정확히 $[k] = Q^2$인 $Q \in U(p)$가 있을 때이다. $U(p) = \mathbb{Z}_p - \{[0]\}$이고([[group-of-units-modulo-n|법 n의 단원군]]의 (6)) $[k] \ne [0]$이면 $[k] = y^2$인 $y \in \mathbb{Z}_p$는 $[0]$이 아니므로, 이것은 정확히 $[k]$가 제곱인 원소일 때이다. 따라서 이차잉여이면 양쪽이 $1$이고, 이차비잉여이면 양쪽이 $-1$이다.

**7의 증명.** 유한체의 원소 개수의 (6)이다.
:::

## 예시와 반례

:::example[원소가 7개인 체의 제곱]
$F = \mathbb{Z}_7$에서는 $m = 3$입니다. $[1]^2 = [1]$, $[2]^2 = [4]$, $[3]^2 = [2]$이므로 $0$이 아닌 제곱은 $[1], [2], [4]$ 셋이고, $[3], [5], [6]$은 제곱이 아닙니다. (2)로 확인하면 $[2]^3 = [8] = [1]$이고 $[3]^3 = [27] = [-1]$입니다. (3)에 의해 제곱이 아닌 두 원소의 곱은 제곱이어야 하는데, $[3][5] = [15] = [1]$이 그렇습니다.
:::

:::counterexample[원소가 25개인 체에서 제곱이 되는 2]
(6)은 $F = \mathbb{Z}_p$일 때의 이야기입니다. $\mathbb{Z}_5$에서 $[2]$는 제곱이 아닙니다($0$이 아닌 제곱은 $[1]$, $[4]$뿐입니다). 그런데 [[finite-field-examples|유한체의 예]]의 (2)에 있는, 원소가 $25$개이고 표수가 $5$인 체 $M$에는 $\beta^2 = 2 \cdot 1$인 원소 $\beta$가 있으므로 $s_M(2 \cdot 1) = 1$입니다. (2)로 보아도 $m = 12$이고 $2^{12} = (2^4)^3 = 16^3$이며 $16 \cdot 1 = 1$이므로 $(2 \cdot 1)^{12} = 1$입니다. 같은 정수 $2$에서 온 원소라도 체가 커지면 제곱 판정값이 바뀔 수 있습니다.
:::

## 확인 질문

:::check[$-1$이 $F$에서 제곱인 원소인 것은 $q$를 $4$로 나눈 나머지가 얼마일 때인가?]
(2)에 의해 $s_F(-1) \cdot 1 = (-1)^m$이므로 $-1$이 제곱인 것은 정확히 $m$이 짝수일 때입니다. $q = 2m + 1$이므로 $m = 2j$이면 $q = 4j + 1$이고, $m = 2j + 1$이면 $q = 4j + 3$입니다. 따라서 나머지가 $1$일 때 제곱이고 $3$일 때 제곱이 아닙니다. 원소가 $9$개인 체에서는 $-1$이 제곱이지만 $\mathbb{Z}_3$에서는 아닙니다.
:::

:::check[$u, v \in F$이고 $v \ne 0$일 때 $\sum_{c \in F} s_F(vc + u)$를 구하라. $v = 0$이면 어떻게 되는가?]
$v \ne 0$이면 $c$에 $vc + u$를 대응시키는 함수 $F \to F$는 전단사입니다($d$로 가는 원소는 $v^{-1}(d - u)$ 하나입니다). 유한집합 위의 합의 (3)에 의해 이 합은 (5)의 합과 같고 $0$입니다. $v = 0$이면 모든 항이 $s_F(u)$이므로 합은 $q\,s_F(u)$입니다. $u = 0$이면 $0$이지만 $u \ne 0$이면 $q$이거나 $-q$입니다.
:::

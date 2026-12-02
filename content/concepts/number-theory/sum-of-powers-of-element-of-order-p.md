---
title: 위수가 p인 원소의 거듭제곱의 합
title_en: Sum of Powers of an Element of Order p
aliases: [단위근의 거듭제곱의 합, 원시 p제곱근의 합, sum of powers of a root of unity]
kind: lemma
field: number-theory
msc: ["11A15", "12E20"]
level: undergrad
summary: 체의 곱셈군에서 위수가 소수 p 인 원소 ζ 와 정수 a 에 대하여, ζ 의 an 제곱을 n = 0 부터 p − 1 까지 더한 합은 p 가 a 를 나누면 p·1, 나누지 않으면 0 이고, n = 1 부터 더한 합은 각각 (p − 1)·1 과 −1 이라는 것을 등비합의 공식으로 보인다.
requires: [prime-number, divisibility, well-ordering-principle, prime-power-divisors, power-in-a-group, order-of-an-element, quadratic-residue, integers-modulo-n, ring, ring-basic-properties, integral-domain, field, finite-integral-domain-is-a-field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, field-with-element-of-prime-order]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Definition 4.4.1 뒤 문단 (p.81), Lemma 4.4.7 (p.83), Lemma 4.4.8 (p.84). 4.2절 Example 4.2.4 (pp.74–75). 4.6절 Exercise 4.4 (p.90)
    checked: original
    note: "출처 Lemma 4.4.7(p.83)은 복소수 ζ = e^(2πi/p) 와 정수 a 에 대하여 Σ_{n=0}^{p−1} ζ^(an) 이 a ≡ 0 (mod p) 이면 p, 아니면 0 이라고 진술하고, 항이 모두 1 인 경우와 xᵖ − 1 = (x − 1)(x^(p−1) + ⋯ + x + 1) 에 x = ζ^a 를 넣어 ζ^a − 1 로 나누는 경우로 증명한다. 이 항목의 (1)은 같은 진술을 위수가 p 인 원소를 갖는 임의의 체에서 한 것이고, 합 p 는 정수배 p·1 로, 나눗셈은 정역의 소거로 바꿨다. Lemma 4.4.8(p.84)은 a = x − y 로 둔 꼴이다. (2)는 (1)에서 첫 항을 뗀 꼴이다. 예시 '법 11에서 위수가 5인 원소의 거듭제곱의 합'이 쓰는 3⁵ ≡ 1 (mod 11) 과 반례 '다섯제곱이 1이 아닌 원소의 거듭제곱 다섯 개'의 2⁵ ≡ −1 (mod 11) 은 출처 Example 4.2.4(pp.74–75)가 법 11 에서 a⁵ 를 늘어놓을 때 적은 값이다. 확인 질문 '$\\operatorname{ord}(\\zeta) = 3$일 때 $\\zeta^2$을 $1$과 $\\zeta$로 나타내라.'는 출처 연습문제 4.4(p.90)의 힌트가 다루는 위수 3 인 원소와 같은 대상이고, 출처 Definition 4.4.1 뒤 문단(p.81)이 원시 세제곱근의 예로 드는 ζ = (√−3 − 1)/2 와도 같은 대상(위수 3 인 원소)이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(이차 상호법칙 증명 통독: 프로베니우스 계산, 오일러 판정법을 법 q 에, 소거와 ±1 의 합동). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$F$가 [[field|체]]이고 $p$가 [[prime-number|소수]]이며 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$인 원소라 하자. $F^{\times}$, 정수 지수의 거듭제곱 $\zeta^k$, $\operatorname{ord}(\zeta)$는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 진술 첫머리의 것이고, 합의 기호 $\sum$는 덧셈군 $(F, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. $p \cdot 1$, $(p - 1) \cdot 1$은 [[ring|환]]의 정수배이고, $-1$은 $F$의 원소 $1$의 덧셈의 역원이다. 정수 $a$에 대하여, 아래 합의 $n$번째 항 $\zeta^{an}$은 정수 $an$을 지수로 하는 거듭제곱이다.

1. (n = 0부터의 합)
   $$
   \sum_{n=0}^{p-1} \zeta^{an} =
   \begin{cases}
   p \cdot 1 & (p \mid a), \\
   0 & (p \nmid a).
   \end{cases}
   $$
2. (n = 1부터의 합)
   $$
   \sum_{n=1}^{p-1} \zeta^{an} =
   \begin{cases}
   (p - 1) \cdot 1 & (p \mid a), \\
   -1 & (p \nmid a).
   \end{cases}
   $$
:::

:::english
Let $F$ be a field, $p$ a prime, and $\zeta \in F^{\times}$ an element with $\operatorname{ord}(\zeta) = p$. The group $F^{\times}$, the power $\zeta^k$ with integer exponent, and $\operatorname{ord}(\zeta)$ are as at the beginning of the statement of the entry on a finite field with an element of prime order, and the summation symbol $\sum$ is the finite sum of the entry on finite sums in a ring, in the additive group $(F, +)$. $p \cdot 1$ and $(p - 1) \cdot 1$ are integer multiples as in the entry on rings, and $-1$ is the additive inverse of the element $1$ of $F$. For an integer $a$, the $n$th term $\zeta^{an}$ of the sums below is the power with the integer exponent $an$.

1. (Sum from $n = 0$)
   $$
   \sum_{n=0}^{p-1} \zeta^{an} =
   \begin{cases}
   p \cdot 1 & (p \mid a), \\
   0 & (p \nmid a).
   \end{cases}
   $$
2. (Sum from $n = 1$)
   $$
   \sum_{n=1}^{p-1} \zeta^{an} =
   \begin{cases}
   (p - 1) \cdot 1 & (p \mid a), \\
   -1 & (p \nmid a).
   \end{cases}
   $$
:::

## 직관

$p \mid a$이면 $\zeta^{an}$이 모두 $1$이므로 합은 $1$을 $p$번 더한 $p \cdot 1$입니다. $p \nmid a$이면 $x = \zeta^a$는 $1$이 아니지만 $x^p = 1$이고, 등비합의 공식 $(x - 1)(1 + x + \cdots + x^{p-1}) = x^p - 1 = 0$에서 $x - 1 \ne 0$을 소거하면 합이 $0$입니다. 복소수에서는 정$p$각형의 꼭짓점을 더하면 무게중심인 원점이 된다는 그림으로 볼 수 있습니다. 이 항목은 그 그림 대신 등비합의 공식만 쓰므로 어느 체에서나 성립합니다.

$p \nmid a$라는 가정은 $x \ne 1$을 얻는 데 쓰이고, $\operatorname{ord}(\zeta) = p$라는 가정은 $p \mid a$일 때 항이 모두 $1$이라는 것과, $p \nmid a$일 때 $x \ne 1$과 $x^p = 1$에 쓰입니다. $\zeta^p \ne 1$인 원소로 같은 합을 만들면 $0$이 되지 않을 수 있습니다(반례). (2)는 (1)에서 $n = 0$의 항 $\zeta^0 = 1$을 뗀 것입니다.

## 증명

:::idea
$p \mid a$이면 항이 모두 $1$이다. $p \nmid a$이면 $x = \zeta^a \ne 1$에 등비합의 공식을 쓰고, $x^p = (\zeta^p)^a = 1$이므로 합을 $S$라 하면 $(x - 1)S = 0$이고 정역의 소거로 $S = 0$이다. (2)는 첫 항을 뗀다.
:::

:::hint
[[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에서 $b = 1$로 둔 꼴을 $x = \zeta^a$에 써 보세요.
:::

:::hint
$x^p$를 $\zeta$의 거듭제곱으로 적으면 지수는 $ap$입니다. [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)이 무엇을 말해 주나요?
:::

:::proof
아래에서 "원소 항목의 (2)의 (ii)", "원소 항목의 (2)의 (iii)"은 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (ii), (iii)이고, "유한 합의 ($k$)"는 [[finite-sums-in-a-ring|환의 유한 합]]의 ($k$)이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p \ge 2$이고, [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $p - 1 \ge 1$이다. 따라서 두 합의 시작 번호와 끝 번호는 유한 합의 기호의 조건을 만족한다($0 - 1 \le p - 1$, $1 - 1 \le p - 1$).

**(1)** $p \mid a$이면 $a = pc$인 정수 $c$가 있고, $0 \le n \le p - 1$인 정수 $n$마다 $an = p(cn)$이므로 $p \mid an$이다. 원소 항목의 (2)의 (iii)에 의해 $\zeta^{an} = 1$이다. 유한 합의 (3)과 (6)의 (iv)에 의해
$$
\begin{aligned}
\sum_{n=0}^{p-1} \zeta^{an} &= \sum_{n=0}^{p-1} 1 \\
&= \bigl((p - 1) - 0 + 1\bigr) \cdot 1 \\
&= p \cdot 1
\end{aligned}
$$
이다.

$p \nmid a$라 하자. $x = \zeta^a$로 두자. $x = 1$이면 원소 항목의 (2)의 (iii)에 의해 $\zeta^a = \zeta^0$이므로 $a \equiv 0 \pmod p$, 곧 $p \mid a - 0 = a$가 되어 가정에 어긋난다. 따라서 $x \ne 1$이다. $0$ 이상인 정수 $n$마다 원소 항목의 (2)의 (ii)에 의해 $\zeta^{an} = (\zeta^a)^n$이고, $n \ge 0$이므로 이것은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)에 의해 체 $F$에서의 $n$제곱 $x^n$과 같다. 또 원소 항목의 (2)의 (ii)와 (iii), [[power-in-a-group|군의 거듭제곱]]의 (3)에 의해
$$
x^p = \zeta^{ap} = (\zeta^p)^a = 1^a = 1
$$
이다. 가환환의 유한 곱과 거듭제곱의 (11)의 (i)에서 $b = 1$로 둔 꼴을 $q = p$에 쓰면, $S = \sum_{n=0}^{p-1} \zeta^{an}$이라 할 때 유한 합의 (3)에 의해
$$
(x - 1) S = x^p - 1 = 1 - 1 = 0
$$
이다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $(x - 1)0 = 0$이므로 $(x - 1)S = (x - 1)0$이다. $x \ne 1$이므로 $x - 1 \ne 0$이고, [[field|가역원과 체]]의 (3)에 의해 $F$는 정역이므로 [[integral-domain|영인자와 정역]]의 (1)에 의해 $S = 0$이다.

**(2)** $0 \le p - 1$이므로 유한 합의 (2)의 둘째 문장에 의해
$$
\sum_{n=0}^{p-1} \zeta^{an} = \zeta^{a \cdot 0} + \sum_{n=1}^{p-1} \zeta^{an}
$$
이고, $a \cdot 0 = 0$이므로 원소 항목의 (2)의 (iii)에 의해 첫 항은 $1$이다. 양변에서 $1$을 빼면, $T = \sum_{n=1}^{p-1} \zeta^{an}$에 대하여 $T = \sum_{n=0}^{p-1} \zeta^{an} - 1$이다. $p \mid a$이면 (1)과 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (3)에 의해 $T = p \cdot 1 - 1 \cdot 1 = (p - 1) \cdot 1$이다(정수배의 정의에 의해 $1 \cdot 1 = 1$). $p \nmid a$이면 (1)에 의해 $T = 0 - 1 = -1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 11에서 위수가 5인 원소의 거듭제곱의 합]
($11$과 $5$가 소수라는 것은 [[quadratic-residue|이차잉여]]의 (8)로 $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$과 $5 = 2 \cdot 2 + 1$, $3^2 > 5$에서 나옵니다.) [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_{11}$은 체이고, $\zeta = [3]$은 $[3]^5 = [243] = [1]$, $[3] \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 위수가 $5$입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $\zeta^0, \dots, \zeta^4$는 차례로 $[1], [3], [9], [27] = [5], [81] = [4]$이고, [[integers-modulo-n|법 n의 정수]]의 (2)에 의해
$$
\begin{aligned}
\sum_{n=0}^{4} \zeta^{n} &= [1 + 3 + 9 + 5 + 4] \\
&= [22] = [0]
\end{aligned}
$$
입니다. (1)의 $a = 1$인 경우입니다. $a = 2$이면 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)으로 지수를 $5$로 나눈 나머지로 바꾸어 $\zeta^{0}, \zeta^{2}, \zeta^{4}, \zeta^{6} = \zeta^{1}, \zeta^{8} = \zeta^{3}$이므로 합은 $[1 + 9 + 4 + 3 + 5] = [22] = [0]$입니다. 같은 다섯 원소가 순서만 바뀌었습니다. $n = 1$부터 더하면 $[3 + 9 + 5 + 4] = [21] = [10] = -[1]$이고, 이것이 (2)의 $-1$입니다.
:::

:::counterexample[다섯제곱이 1이 아닌 원소의 거듭제곱 다섯 개]
$\mathbb{Z}_{11}$에서 $x = [2]$를 보면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $x^0, \dots, x^5$는 차례로 $[1], [2], [4], [8], [16] = [5], [32] = [10]$입니다. $x^5 = [10] \ne [1]$이므로 $x$의 위수는 $5$가 아닙니다. 이때 [[integers-modulo-n|법 n의 정수]]의 (2)에 의해
$$
\begin{aligned}
\sum_{n=0}^{4} x^{n} &= [1 + 2 + 4 + 8 + 5] \\
&= [20] = [9]
\end{aligned}
$$
이고, 이것은 $[0]$도 $5 \cdot [1] = [5]$도 아닙니다. $x \ne [1]$이어도 $x^5 = [1]$이 성립하지 않으면 증명에서 $x^p - 1 = 0$을 얻는 단계가 깨집니다.
:::

## 확인 질문

:::check[$\operatorname{ord}(\zeta) = 7$일 때 $\sum_{n=0}^{6} \zeta^{3n}$과 $\sum_{n=1}^{6} \zeta^{14n}$을 구하라.]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) $7 \nmid 3$이므로 (1)에 의해 첫째 합은 $0$입니다. $7 \mid 14$이므로 (2)에 의해 둘째 합은 $(7 - 1) \cdot 1 = 6 \cdot 1$입니다.
:::

:::check[$\operatorname{ord}(\zeta) = 3$일 때 $\zeta^2$을 $1$과 $\zeta$로 나타내라.]
($2^2 > 3$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $3$은 소수입니다.) (1)을 $p = 3$, $a = 1$에 쓰면 $3 \nmid 1$이므로 $1 + \zeta + \zeta^2 = 0$이고, 양변에 $-1 - \zeta$를 더하면 $\zeta^2 = -1 - \zeta$입니다. 여기서 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)과 (2)에 의해 $\sum_{n=0}^{2} \zeta^n = (\zeta^0 + \zeta^1) + \zeta^2$이고, [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)과 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $\zeta^0 = 1$, $\zeta^1 = \zeta$입니다.
:::

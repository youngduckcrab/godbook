---
title: 루셰 정리로 본 대수학의 기본정리
title_en: The Fundamental Theorem of Algebra via Rouché's Theorem
aliases: [대수학의 기본정리의 루셰 증명, fundamental theorem of algebra by Rouché's theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "표현이 p(z) = a_0 + a_1 z + ⋯ + a_d z^d 이고 d ≥ 1, a_d ≠ 0 인 복소 다항함수 p 와, A = |a_0| + ⋯ + |a_{d−1}| 일 때 1 ≤ R 이고 A < |a_d|R 인 실수 R 을 잡으면, 원 |z| = R 위에서 |p(z) − a_d z^d| < |a_d z^d| 이다. 루셰 정리로 열린 공 B(0, R) 에 있는 p 의 영점을 중복도로 세면 d 개이고, p 의 영점은 모두 B(0, R) 에 있다. 특히 p 는 근을 갖는다."
requires: [rouche-theorem, number-of-zeros-in-a-disk, fundamental-theorem-of-algebra, complex-polynomial-function, complex-derivative-rules, zeros-of-holomorphic-functions, complex-finite-sum, linearity-and-order-of-finite-sums, series-indexed-from-zero, complex-triangle-inequality, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, order-properties-of-reals, complex-number, complex-field, complex-plane-as-metric-space]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.2 소절 Rouché's theorem, Example 5.4.4, Example 5.4.5, Exercise 5.4.10 (p.141); 1.3절 The Riemann sphere, Exercise 1.3.9 (p.20); 3.3.4 소절, Theorem 3.3.11 (p.81)"
    checked: original
    note: "출처 Exercise 5.4.10(p.141)은 모닉 다항식 P(z) = zⁿ + a_{n−1}z^{n−1} + ⋯ + a_0 과 M > max{1, Σ_{j=0}^{n−1}|a_j|} 에 대해 P 가 원판 Δ_M(0) 에 중복도로 센 영점을 n 개 갖고 그 밖에는 영점이 없음을 대수학의 기본정리를 쓰지 않고 보이라고 한다. 이 항목의 (2)와 (3)은 그것을 최고차계수가 a_d 인 경우로 한 것이다(a_d = 1 이면 조건 1 ≤ R, A < R 은 R > max{1, A} 에서 경계 R = 1 을 허락한 것이다). 반례 '반지름이 1보다 작은 원'은 그 조건에서 1 을 빼면 결론이 깨지는 예이다. 출처 Example 5.4.5(p.141)의 뒷부분은 z⁴ + 12z³ + 24z² + 4z + 6 을 |z| = 46 + ε 의 원에서 최고차항 z⁴ 과 비교해(나머지는 46|z|³ 이하) 네 영점이 모두 원판 Δ_{46+ε}(0) 에 있다고 적는다. 46 은 최고차항이 아닌 계수의 절댓값의 합이고, 이 항목의 (1)–(3)을 이 다항함수에 쓰는 것과 같은 발상이다. Example 5.4.4(p.141)의 둘째 단계도 zⁿ + 1 을 반지름 1 + ε 의 원에서 zⁿ 과 비교해 n 개를 센다. 출처 Exercise 1.3.9(p.20)는 d ≥ 1, a_d ≠ 0 인 다항식이 z → ∞ 에서 ∞ 로 간다는 것을 보이게 하고, 그 힌트는 a_d = 1 일 때 |z| 가 크면 |P(z)| ≥ (1/2)|z|^d 임을 얻게 한다. 나머지 항이 최고차항에 견주어 작다는 (1)의 어림과 같은 발상이다. 출처는 대수학의 기본정리를 Theorem 3.3.11(p.81)로 진술하고 리우빌 정리로 증명한다."
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:443–464; Argument Principle and Rouché's Theorem 절, Example roucheexample, source/sec_argprinc.ptx:212–248; Taking Cauchy's Formulas to the Limit 절, Proposition polynomialestimate, source/sec_cauchytothelimit.ptx:19–55"
    checked: original
    note: "출처 9장의 연습문제(443–464줄)는 루셰 정리로 대수학의 기본정리의 다른 증명을 하라고 하고, 힌트는 p 를 최고차항 f(z) = a_n zⁿ 과 나머지 g 로 나누어 루셰 정리의 조건이 성립할 만큼 큰 원을 고르되 먼저 Proposition polynomialestimate 를 g 에 쓰라고 한다(힌트의 식은 상수항을 1 로 적는다). 이 항목의 증명은 그 길을 따르되, 나머지의 어림을 Proposition polynomialestimate 대신 삼각부등식으로 직접 한다. 출처 Example roucheexample(212–248줄)은 z⁵ + z⁴ + z³ + z² + z + 1 의 근이 모두 절댓값 2 미만이라는 것을 원 위의 같은 비교로 보이고, 대수학의 기본정리로 근이 다섯 개라고 덧붙인다. 이 항목의 (3)은 그 개수와 자리를 루셰 정리 하나로 함께 얻는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$N(f; a, r)$와 $M(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이고, 루셰 정리의 고전판은 [[rouche-theorem|루셰 정리]]의 (2)이다. 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 복소 다항함수와 그 표현은 [[complex-polynomial-function|복소 다항함수]], $0$부터의 복소수의 합은 [[complex-finite-sum|복소수의 유한 합]], $0$부터의 실수의 합은 [[series-indexed-from-zero|0부터 번호가 붙은 급수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이고, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다.

$p$가 복소 다항함수이고 그 표현이 $p(z) = \sum_{k=0}^{d} a_k z^k$이며 $d \ge 1$, $a_d \ne 0$이라 하자. 실수
$$
A = \sum_{k=0}^{d-1} |a_k|
$$
를 두고, $R$을 $1 \le R$이고 $A < |a_d|\,R$인 실수라 하자. 예를 들어 $R = 1 + A|a_d|^{-1}$이 그런 실수이다.

1. (**원 위의 비교**) $|z| = R$인 모든 복소수 $z$에서
   $$
   |p(z) - a_d z^d| \le A R^{d-1} < |a_d z^d|
   $$
   이다. 특히 $p(z) \ne 0$이다.
2. (**개수**) $N(p; 0, R) = d$이다.
3. (**근의 자리**) $p$의 근은 모두 $B(0, R)$에 있고, 근마다 영점의 분류의 (나)가 성립한다. $p$의 근 $z$와 $1 \le j \le m(z)$인 자연수 $j$의 순서쌍 $(z, j)$ 전체의 집합은 $M(p; 0, R)$와 같고 원소를 $d$개 갖는다. 여기서 $m(z)$는 근 $z$의 중복도이다. 특히 $p$는 근을 갖는다.
:::

:::english
$N(f; a, r)$ and $M(f; a, r)$ are those of the entry on the number of zeros in a disk, and the classical form of Rouché's theorem is (2) of the entry on Rouché's theorem. Zeros and their multiplicities are those of the entry on zeros of holomorphic functions. Complex polynomial functions and their representations are those of the entry on complex polynomial functions, sums of complex numbers from zero are those of the entry on finite sums of complex numbers, and sums of real numbers from zero are those of the entry on series indexed from zero. Complex numbers, the operations of the field $\mathbb{C}$, the modulus and powers are those of their entries, and open balls $B(a, r)$ are those of the entry on the metric of the complex plane.

Let $p$ be a complex polynomial function with representation $p(z) = \sum_{k=0}^{d} a_k z^k$, where $d \ge 1$ and $a_d \ne 0$. Put
$$
A = \sum_{k=0}^{d-1} |a_k|,
$$
and let $R$ be a real number with $1 \le R$ and $A < |a_d|\,R$. For example, $R = 1 + A|a_d|^{-1}$ is such a number.

1. (**Comparison on the circle**) For every complex number $z$ with $|z| = R$,
   $$
   |p(z) - a_d z^d| \le A R^{d-1} < |a_d z^d|.
   $$
   In particular, $p(z) \ne 0$.
2. (**The count**) $N(p; 0, R) = d$.
3. (**Location of the roots**) All roots of $p$ lie in $B(0, R)$, and alternative (나) of the classification of zeros holds at every root. The set of all pairs $(z, j)$ of a root $z$ of $p$ and a natural number $j$ with $1 \le j \le m(z)$ equals $M(p; 0, R)$ and has $d$ elements, where $m(z)$ is the multiplicity of the root $z$. In particular, $p$ has a root.
:::

## 직관

차수가 $d$인 다항함수는 $|z|$가 크면 최고차항 $a_d z^d$가 나머지 항들을 모두 합한 것보다 절댓값이 큽니다. 나머지 항은 많아야 $|z|^{d-1}$ 정도로 자라고 최고차항은 $|z|^d$로 자라기 때문입니다. 그래서 반지름이 큰 원 위에서는 루셰 정리의 고전판을 $f(z) = a_d z^d$, $g = p - f$로 쓸 수 있고, 원 안의 $p$의 영점의 개수가 $a_d z^d$의 영점의 개수와 같아집니다. $a_d z^d$의 영점은 $0$ 하나이고 중복도가 $d$이므로 그 개수는 $d$입니다.

$d \ge 1$이므로 이 개수는 $1$ 이상이고, 그래서 $p$에 근이 있습니다. [[fundamental-theorem-of-algebra|대수학의 기본정리]]는 $|p|$의 최솟값과 달랑베르 보조정리로 같은 결론을 얻었습니다. 여기서는 근이 있다는 것에 더해, 근의 중복도를 모두 더하면 정확히 $d$이고 근이 모두 어느 원 안에 있다는 것까지 한꺼번에 나옵니다.

조건 $1 \le R$은 $k < d$일 때 $R^k \le R^{d-1}$이 되게 하려고 둡니다. 반지름이 $1$보다 작으면 낮은 차수의 항이 오히려 큰 쪽이 될 수 있습니다(아래 반례).

## 증명

:::idea
원 $|z| = R$ 위에서 나머지 $S(z) = p(z) - a_d z^d$를 삼각부등식으로 $A R^{d-1}$ 이하로 누르고, $A < |a_d| R$을 $R^{d-1}$배 해서 $|a_d z^d|$보다 작음을 봅니다. 루셰 정리의 고전판과 원판 안의 영점의 개수의 (4)로 개수 $d$를 얻습니다. 더 큰 원에서도 같은 조건이 성립하므로 바깥에는 근이 없습니다.
:::

:::hint
$|z| = R \ge 1$이고 $0 \le k \le d - 1$이면 $R^k \le R^{d-1}$입니다.
:::

:::proof
아래에서 $S(z) = \sum_{k=0}^{d-1} a_k z^k$로 둡니다($S$는 이 증명 안의 이름이다). [[complex-polynomial-function|복소 다항함수]]의 (2)에 의해 모든 $z$에서 $p(z) = S(z) + a_d z^d$입니다.

**1의 증명.** 항 $|a_k|$가 모두 $0$ 이상이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (1)) [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (6)에 의해 $0 \le A$입니다. $|z| = R$이라 합시다. [[complex-finite-sum|복소수의 유한 합]]의 (7)과 (8), 절댓값의 (3), [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해
$$
|S(z)| \le \sum_{k=0}^{d-1} |a_k|\,|z|^k = \sum_{k=0}^{d-1} |a_k|\,R^k
$$
입니다. $0 \le k \le d - 1$이면 $n = d - 1 - k \ge 0$이고 $1 \le R$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)와 (2)의 (iv)에 의해 $1 = 1^n \le R^n$입니다. (6)의 (i)에 의해 $0 \le R^k$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)과 거듭제곱의 (2)의 (i)에 의해 $R^k \le R^k R^n = R^{d-1}$이고, 같은 (4)의 (iii)에 의해 $|a_k| R^k \le |a_k| R^{d-1}$입니다. 항별 비교와 상수배(선형성과 순서의 (3)과 (1))에 의해 $|S(z)| \le A R^{d-1}$입니다. 이 합들은 [[series-indexed-from-zero|0부터 번호가 붙은 급수]]의 $0$부터의 합이고, 그 정의대로 $1$부터의 합으로 옮겨 위의 성질들을 씁니다.

다음으로 $1 \le R$이므로 $0 < R$이고 거듭제곱의 (6)의 (i)에 의해 $0 < R^{d-1}$입니다. $A < |a_d| R$에 순서의 (4)의 (i)로 $R^{d-1}$을 곱하면 $A R^{d-1} < |a_d| R^{d-1} R = |a_d| R^d$이고(거듭제곱의 (1)), 절댓값의 (3)과 복소수의 거듭제곱의 (4)에 의해 $|a_d| R^d = |a_d z^d|$입니다. $p(z) - a_d z^d = S(z)$이므로 (1)의 부등식이 성립합니다. $a_d \ne 0$이고 $R > 0$이므로 $0 < |a_d z^d|$이고, 만약 $p(z) = 0$이면 절댓값의 (2)($|-u| = |u|$)에 의해 $|p(z) - a_d z^d| = |a_d z^d|$가 되어 엄격한 부등식과 어긋납니다. 따라서 $p(z) \ne 0$입니다.

**2의 증명.** $F(z) = a_d z^d$, $H(z) = S(z)$로 두면($F$, $H$는 이 증명 안의 이름이다) $p = F + H$입니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 $F$와 $H$는 정함수입니다($H$는 끝 번호가 $d - 1 \ge 0$인 복소 다항함수이다). (1)에 의해 $|z| = R$인 모든 $z$에서 $|H(z)| < |F(z)|$이므로, [[rouche-theorem|루셰 정리]]의 (2)를 $G = \mathbb{C}$, $a = 0$, $r = R$로 쓰면 $N(p; 0, R) = N(F; 0, R)$입니다. $F(z) = a_d (z - 0)^d$이고 $|0 - 0| < R$이므로 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (4)의 (i)에 의해 $N(F; 0, R) = d$입니다.

**3의 증명.** $z$가 $p$의 근이라 합시다. $|z| \ge R$이라 하면 $R' = |z|$는 $1 \le R \le R'$이고, 순서의 (4)의 (iii)에 의해 $|a_d| R \le |a_d| R'$이므로 $A < |a_d| R'$입니다. 곧 $R'$도 $R$에 대한 조건을 만족하고, (1)을 $R'$에 쓰면 $p(z) \ne 0$이 되어 어긋납니다. 따라서 $|z| < R$, 곧 $z \in B(0, R)$입니다. (2)에서 루셰 정리가 $N(p; 0, R)$가 정해진다고 하므로 $C(0, R)$의 영점마다 (나)가 성립하고, 모든 근이 $B(0, R)$에 있으므로 모든 근에서 (나)가 성립합니다. 같은 까닭으로 근 $z$와 $1 \le j \le m(z)$인 $j$의 순서쌍 전체의 집합은 $M(p; 0, R)$와 같고, (2)에 의해 원소를 $d$개 갖습니다. $d \ge 1$이므로 원판 안의 영점의 개수의 (2)의 (i)에 의해 $B(0, R)$에 $p$의 근이 있습니다.
:::

## 예시와 반례

:::example[근을 아는 삼차함수]
$p(z) = z^3 - 3z + 2$로 두면 $d = 3$, $a_3 = 1$이고 $A = |2| + |-3| + |0| = 5$입니다. $R = 6$은 $1 \le 6$이고 $5 < 6$이므로 조건을 만족하고, (2)에 의해 $N(p; 0, 6) = 3$입니다.

실제로 모든 $z$에서 $p(z) = (z - 1)^2 (z + 2)$입니다(전개하면 $(z^2 - 2z + 1)(z + 2) = z^3 - 3z + 2$). $g(z) = z + 2$는 정함수이고 $g(1) = 3 \ne 0$이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)에 의해 근 $1$의 중복도는 $2$이고, 같은 방법으로 $(z - 1)^2$의 $-2$에서의 값이 $9 \ne 0$이므로 근 $-2$의 중복도는 $1$입니다. 근은 이 둘뿐이므로 중복도의 합 $2 + 1 = 3$이 (2)와 맞습니다. 근의 절댓값은 많아야 $2$이므로, 반지름 $6$은 (3)이 말하는 자리보다 훨씬 넉넉한 원입니다.
:::

:::counterexample[반지름이 1보다 작은 원]
조건 $1 \le R$을 빼면 결론이 깨질 수 있습니다. $p(z) = z^2 - 1/2$로 두면 $d = 2$, $a_2 = 1$, $A = 1/2$이고 $R = 3/5$는 $A < |a_2| R$을 만족하지만 $R < 1$입니다. $|z| \le 3/5$이면 $|z^2| \le 9/25 < 1/2$이므로 $p(z) \ne 0$이고, $B(0, 3/5)$에는 $p$의 근이 없어 $N(p; 0, 3/5) = 0 \ne 2$입니다. 원 $|z| = 3/5$ 위에서 나머지 $-1/2$의 절댓값 $1/2$는 $|z^2| = 9/25$보다 커서 (1)의 비교가 성립하지 않습니다.
:::

## 확인 질문

:::check[$p(z) = 2z^3 + z - 1$에서 $R = 2$는 조건을 만족하는가?]
만족합니다. $d = 3$, $a_3 = 2$이고 $A = |-1| + |1| + |0| = 2$이며, $1 \le 2$이고 $A = 2 < 4 = |a_3| \cdot 2$입니다. 따라서 (2)와 (3)에 의해 $p$의 근은 모두 $B(0, 2)$에 있고 중복도로 세면 $3$개입니다. $R = 1$은 $A = 2 < 2 = |a_3| \cdot 1$이 성립하지 않아 이 항목으로는 쓸 수 없습니다.
:::

:::check[(3)에서 근이 모두 $B(0, R)$에 있다는 것은 어디서 오는가?]
(2)만으로는 $B(0, R)$ 바깥의 근에 대해 아무것도 알 수 없습니다. $|z| \ge R$인 근이 있다면 반지름 $R' = |z|$도 $1 \le R'$이고 $A < |a_d| R'$을 만족하므로, (1)을 그 원에 쓰면 원 $|z| = R'$ 위에서 $p$가 $0$이 아니어서 어긋납니다. 곧 조건이 $R$보다 큰 반지름에서도 그대로 성립한다는 것이 바깥에 근이 없다는 것을 줍니다.
:::

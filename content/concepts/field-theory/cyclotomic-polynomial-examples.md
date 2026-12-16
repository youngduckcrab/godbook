---
title: 원분다항식의 예
title_en: Examples of Cyclotomic Polynomials
aliases: [작은 n 의 원분다항식, Φ₄, Φ₆, Φ₈, Φ₉, Φ₁₀, Φ₁₂, X¹² − 1 의 분해, examples of cyclotomic polynomials, cyclotomic polynomials for small n]
kind: proposition
field: field-theory
msc: ["12E10", "11R18"]
level: undergrad
summary: 작은 n 에서 원분다항식을 구한다. Φ₄ = X² + 1, Φ₆ = X² − X + 1, Φ₈ = X⁴ + 1, Φ₉ = X⁶ + X³ + 1, Φ₁₀ = X⁴ − X³ + X² − X + 1, Φ₁₂ = X⁴ − X² + 1 이고 모두 유리수 위에서 기약이며, X¹² − 1 은 여섯 개의 원분다항식으로 기약 분해된다. 1 + X + ⋯ + X^{n−1} 이 Φₙ 과 같은 것은 정확히 n 이 소수일 때이다.
requires: [prime-number, divisibility, divisor-pairs, order-of-an-element, field, integral-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, roots-of-unity, splitting-fields-in-complex-numbers, product-over-a-finite-set-in-a-commutative-ring, cyclotomic-polynomial, power-minus-one-is-separable-mod-p, cyclotomic-polynomial-is-irreducible, factorization-of-x-to-the-n-minus-one, gauss-lemma]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "17.5절 Exercises, 연습문제 20 (p.221); 23.1절 Field Automorphisms, Example 23.11 (p.296); 4.2절, Example 4.26 (p.53); 22.4절 Exercises, 연습문제 7 과 부록 B 의 그 힌트 (p.289, p.334)"
    checked: original
    note: "연습문제 17.5.20(p.221)은 모든 n 에서 Φ_n(x) = (x^n − 1)/(x − 1) = x^{n−1} + x^{n−2} + ⋯ + x + 1 을 'the cyclotomic polynomial' 이라 부르고 Φ_p 의 기약성을 묻는다. 이 항목의 (3)은 그 식이 원분다항식과 같은 것이 정확히 n 이 소수일 때라는 것이고, 반례 'n = 4 에서는 1 + X + X² + X³ 이 원분다항식이 아니다' 는 그 식을 n = 4 에 쓴 것이다. Example 23.11(p.296)은 x⁴ + x³ + x² + x + 1 의 근이 ω^i (i = 1, …, 4, ω = cos(2π/5) + i sin(2π/5))이고 [Q(ω) : Q] = 4 라고 하는데, 이 다항식은 (1)의 Φ₁₀ 계산에 쓰는 Φ₅ 이다. Example 4.26(p.53)은 원시 8제곱근을 ω = √2/2 + (√2/2)i 와 ω³, ω⁵, ω⁷ 로 나열하는데, 이 넷이 (1)의 Φ₈ = X⁴ + 1 의 근이다. 연습문제 22.4.7(p.289)의 힌트(p.334)는 Z₂ 에서 x⁵ − 1 = (x + 1)(x⁴ + x³ + x² + x + 1), x⁹ − 1 = (x + 1)(x² + x + 1)(x⁶ + x³ + 1) 이라 적는데, 이 인수들은 Φ₁, Φ₅ 와 Φ₁, Φ₃, (1)의 Φ₉ 의 계수를 법 2 로 줄인 것이다."
  - ref: leinster-galois-theory
    loc: "3.3절 Irreducible polynomials, Example 3.3.16 (p.47)"
    checked: original
    note: "Example 3.3.16(p.47)은 소수 p 에서 Φ_p(t) = (t^p − 1)/(t − 1) = 1 + t + ⋯ + t^{p−1} 이라 두고 기약임을 보인다. 이 항목의 (3)에서 n 이 소수인 쪽과 같은 등식이다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2020 절의 Section III: Fields and Galois Theory 소절, Problem 8 의 풀이, source/main.ptx:26618–26624"
    checked: original
    note: "출처의 풀이는 ζ = e^{πi/5} 를 'a primitive 10th root of unity' 라 하고 'This is the root a cyclotomic polynomial of degree 9 which is irreducible in Q[x]' 라고 적은 뒤 [K : Q] = 40 이라 한다(K = F(ζ), [F : Q] = 5). ζ 는 원시 10제곱근이므로 그 최소다항식은 이 항목의 (1)의 Φ₁₀ 이고 차수는 φ(10) = 4 이다. 출처는 [K : Q] 를 40 이라 하지만, [F : Q] = 5 와 [Q(ζ) : Q] = 4 가 서로소이므로 [K : Q] 는 5 · 4 = 20 이다. 둘째 확인 질문이 같은 대상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
[[cyclotomic-polynomial|원분다항식]] $\Phi_n$, 체 $\iota(\mathbb{Q})$는 그 항목과 [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 것이고, 정수 계수의 다항식을 $\mathbb{C}[X]$의 원소로 볼 때는 각 계수 $k$를 $\iota(k)$로 옮긴 것으로 읽는다. 기약 분해는 [[factorization-of-x-to-the-n-minus-one|Xⁿ − 1 의 기약 분해]]의 (1)의 뜻이다. 합 $\sum_{k=0}^{n-1} X^k$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

1. (작은 $n$) $\mathbb{C}[X]$에서
   $$
   \begin{aligned}
   \Phi_4 &= X^2 + 1, \\
   \Phi_6 &= X^2 - X + 1, \\
   \Phi_8 &= X^4 + 1, \\
   \Phi_9 &= X^6 + X^3 + 1, \\
   \Phi_{10} &= X^4 - X^3 + X^2 - X + 1, \\
   \Phi_{12} &= X^4 - X^2 + 1
   \end{aligned}
   $$
   이다. 이 여섯은 모두 $\iota(\mathbb{Q})$ 위에서 기약이고, $\Phi_n$에 대응하는 정수 계수 다항식은 같은 계수를 가진 $\mathbb{Z}[X]$의 원소이다.
2. ($X^{12} - 1$) $\iota(\mathbb{Q})[X]$에서 $X^{12} - 1$의 모닉 기약 분해는
   $$
   \begin{aligned}
   X^{12} - 1 &= \Phi_1 \Phi_2 \Phi_3 \\
   &\quad \cdot \Phi_4 \Phi_6 \Phi_{12} \\
   &= (X - 1)(X + 1) \\
   &\quad \cdot (X^2 + X + 1) \\
   &\quad \cdot (X^2 + 1) \\
   &\quad \cdot (X^2 - X + 1) \\
   &\quad \cdot (X^4 - X^2 + 1)
   \end{aligned}
   $$
   이다.
3. (소수일 때만) 자연수 $n$에 대하여 $\mathbb{C}[X]$에서 $\sum_{k=0}^{n-1} X^k = \Phi_n$인 것은 정확히 $n$이 [[prime-number|소수]]일 때이다.
:::

:::english
The cyclotomic polynomial $\Phi_n$ and the field $\iota(\mathbb{Q})$ are those of their entries; a polynomial with integer coefficients is read as an element of $\mathbb{C}[X]$ by transporting each coefficient $k$ to $\iota(k)$. Irreducible factorization is in the sense of item (1) of the irreducible factorization of $X^n - 1$, and the sum $\sum_{k=0}^{n-1} X^k$ is a finite sum in a ring.

1. (Small $n$) In $\mathbb{C}[X]$, $\Phi_4 = X^2 + 1$, $\Phi_6 = X^2 - X + 1$, $\Phi_8 = X^4 + 1$, $\Phi_9 = X^6 + X^3 + 1$, $\Phi_{10} = X^4 - X^3 + X^2 - X + 1$ and $\Phi_{12} = X^4 - X^2 + 1$. All six are irreducible over $\iota(\mathbb{Q})$, and the integer polynomial corresponding to $\Phi_n$ is the element of $\mathbb{Z}[X]$ with the same coefficients.
2. ($X^{12} - 1$) The monic irreducible factorization of $X^{12} - 1$ in $\iota(\mathbb{Q})[X]$ is $X^{12} - 1 = \Phi_1 \Phi_2 \Phi_3 \Phi_4 \Phi_6 \Phi_{12} = (X - 1)(X + 1)(X^2 + X + 1)(X^2 + 1)(X^2 - X + 1)(X^4 - X^2 + 1)$.
3. (Only for primes) For a natural number $n$, $\sum_{k=0}^{n-1} X^k = \Phi_n$ in $\mathbb{C}[X]$ if and only if $n$ is prime.
:::

## 직관

원분다항식을 근의 곱으로 직접 전개하는 것은 번거롭습니다. 대신 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$에서 $n$보다 작은 약수의 $\Phi_d$를 이미 알고 있으면, $X^n - 1$을 그 곱으로 나눈 몫이 $\Phi_n$입니다. 작은 약수부터 차례로 구하면 됩니다.

$1 + X + \cdots + X^{n-1} = (X^n - 1)/(X - 1)$은 $1$이 아닌 모든 $n$제곱근을 근으로 가지므로, 원시근만 근으로 갖는 $\Phi_n$과 같으려면 $1$이 아닌 $n$제곱근이 모두 원시근이어야 합니다. $n \ge 2$이면 그런 일은 $n$이 소수일 때만 일어납니다. $n = 1$이면 $1 + X + \cdots + X^{n-1}$은 상수 $1$이라 근이 없고, $\Phi_1 = X - 1$은 $1$을 근으로 가지므로 둘은 다릅니다.

## 증명

:::proof
$\mathbb{C}$는 체이므로 정역이고([[field|가역원과 체]]의 (3)), [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{C}[X]$는 정역이다. 그래서 $\mathbb{C}[X]$에서 $u \ne 0$이고 $u a = u b$이면 $u(a - b) = 0$에서 $a = b$이다(소거).

**1의 증명.** 자연수 $n$과 $D = \operatorname{Div}(n) - \{n\}$에 대하여 $P_n = \prod_{d \in D} \Phi_d$라 하자. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (iii)과 원분다항식의 (4)의 (ii)에 의해 $X^n - 1 = P_n \Phi_n$이다. 원분다항식의 (2)에 의해 $P_n$은 모닉 다항식들의 곱이므로, 다항식의 차수의 (5)를 항마다 쓰면 모닉이고 영이 아니다. 따라서 $X^n - 1 = P_n q$인 $q \in \mathbb{C}[X]$가 있으면 소거에 의해 $q = \Phi_n$이다. 곱 $P_n$은 곱의 (1)의 (i)과 (2)의 (i)에 의해 $D$의 원소를 아무 순서로 늘어놓고 곱해 구한다. 원분다항식의 (5)에 의해 $\Phi_1 = X - 1$, $\Phi_2 = X + 1$, $\Phi_3 = X^2 + X + 1$, $\Phi_5 = X^4 + X^3 + X^2 + X + 1$이다.

- $n = 4$: $D = \{1, 2\}$, $P_4 = (X - 1)(X + 1) = X^2 - 1$이고 $(X^2 - 1)(X^2 + 1) = X^4 - 1$이다.
- $n = 6$: $D = \{1, 2, 3\}$, $P_6 = (X^2 - 1)(X^2 + X + 1) = X^4 + X^3 - X - 1$이고
  $$
  \begin{aligned}
  &(X^4 + X^3 - X - 1) \\
  &\quad \cdot (X^2 - X + 1) \\
  &\quad = X^6 - 1
  \end{aligned}
  $$
  이다.
- $n = 8$: $D = \{1, 2, 4\}$, $P_8 = (X^2 - 1)(X^2 + 1) = X^4 - 1$이고 $(X^4 - 1)(X^4 + 1) = X^8 - 1$이다.
- $n = 9$: $D = \{1, 3\}$, $P_9 = (X - 1)(X^2 + X + 1) = X^3 - 1$이고 $(X^3 - 1)(X^6 + X^3 + 1) = X^9 - 1$이다.
- $n = 10$: $D = \{1, 2, 5\}$, $P_{10} = (X^2 - 1)(X^4 + X^3 + X^2 + X + 1) = X^6 + X^5 - X - 1$이고
  $$
  \begin{aligned}
  &(X^6 + X^5 - X - 1) \\
  &\quad \cdot (X^4 - X^3 + X^2 - X + 1) \\
  &\quad = X^{10} - 1
  \end{aligned}
  $$
  이다.
- $n = 12$: $D = \{1, 2, 3, 4, 6\}$, 위의 $n = 6$에 의해 $\Phi_1\Phi_2\Phi_3\Phi_6 = X^6 - 1$이므로 $P_{12} = (X^6 - 1)(X^2 + 1) = X^8 + X^6 - X^2 - 1$이고
  $$
  \begin{aligned}
  &(X^8 + X^6 - X^2 - 1) \\
  &\quad \cdot (X^4 - X^2 + 1) \\
  &\quad = X^{12} - 1
  \end{aligned}
  $$
  이다.

각 경우 소거에 의해 $\Phi_n$은 적힌 다항식이다. [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (1)에 의해 이들은 $\iota(\mathbb{Q})$ 위에서 기약이다. 적힌 다항식을 계수가 같은 $\mathbb{Z}[X]$의 원소 $g$로 보면 복소수 안의 분해체의 (2)의 (i)에 의해 $g^{\iota} = \Phi_n$이고 $g$는 모닉이므로, 원분다항식의 기약성의 (2)의 유일성에 의해 $g$가 $\Phi_n$에 대응하는 정수 계수 다항식이다.

**2의 증명.** [[divisor-pairs|약수의 쌍]]의 (1)의 (i)에 의해 $\operatorname{Div}(12) \subseteq \{1, \dots, 12\}$이고, $1$부터 $12$까지 $12$를 나누는 것을 고르면 $\operatorname{Div}(12) = \{1, 2, 3, 4, 6, 12\}$이다. Xⁿ − 1 의 기약 분해의 (1)에 의해 $X^{12} - 1$은 이 여섯 $\Phi_d$의 곱이고 이것이 모닉 기약 분해이다. 각 인수는 원분다항식의 (5)와 위의 1이다.

**3의 증명.** $S = \sum_{k=0}^{n-1} X^k$라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (11)의 (i)에 의해 $\mathbb{C}[X]$에서 $(X - 1) S = X^n - 1$이다.

$n$이 소수이면 원분다항식의 (5)에 의해 $S = \Phi_n$이다.

$n = 1$이면 $S = X^0 = 1$이고 $\Phi_1 = X - 1$이다. 이 둘은 차수가 $0$과 $1$이므로 다르다.

$n \ge 2$이고 소수가 아니면, 소수의 정의에 의해 $n$의 양의 약수 $d$로서 $d \ne 1$이고 $d \ne n$인 것이 있다. $\zeta = \omega_d$라 하자. [[roots-of-unity|1 의 n제곱근]]의 (2)와 [[order-of-an-element|원소의 위수]]의 (9)에 의해 군 $\mathbb{C}^{\times}$에서 $\operatorname{ord}(\zeta) = d$이다. $d \mid n$이므로 원소의 위수의 (2)에 의해 $\zeta^n = 1$이고, $d \ne 1$이므로 원소의 위수의 (1)에 의해 $\zeta \ne 1$이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $(\zeta - 1)S(\zeta) = \zeta^n - 1 = 0$이고, $\mathbb{C}$는 정역이며 $\zeta - 1 \ne 0$이므로 $S(\zeta) = 0$이다. 한편 $\operatorname{ord}(\zeta) = d \ne n$이므로 원분다항식의 (1)에 의해 $\zeta$는 원시 $n$제곱근이 아니고, 원분다항식의 (3)에 의해 $\Phi_n(\zeta) \ne 0$이다. 따라서 $S \ne \Phi_n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[여섯 인수의 차수]
(2)의 여섯 인수의 차수는 $1, 1, 2, 2, 2, 4$이고 합이 $12$입니다. 이것은 원분다항식의 (2)에 의해 $\varphi(1) + \varphi(2) + \varphi(3) + \varphi(4) + \varphi(6) + \varphi(12) = 12$와 같은 셈입니다.
:::

:::counterexample[n = 4 에서는 1 + X + X² + X³ 이 원분다항식이 아니다]
$1 + X + X^2 + X^3 = (X + 1)(X^2 + 1) = \Phi_2 \Phi_4$입니다. 이것은 $\iota(\mathbb{Q})$ 위에서 기약이 아니므로 $\Phi_4$일 수 없고, (3)의 $n = 4$ 경우입니다. 근 $-1$은 $1$의 $4$제곱근이지만 위수가 $2$라서 원시 $4$제곱근이 아닙니다.
:::

:::counterexample[법 2, 3, 5 에서는 X⁴ + 1 이 인수분해된다]
$\Phi_8 = X^4 + 1$은 $\iota(\mathbb{Q})$ 위에서 기약이지만, 계수를 법 $p$로 줄인 $\mathbb{Z}_p[X]$에서는 $p = 2, 3, 5$일 때 모두 인수분해됩니다.

- $p = 2$: [[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수를 갖지 않는다]]의 (2)를 두 번 쓰면 $(X + 1)^2 = X^2 + 1$, $(X^2 + 1)^2 = X^4 + 1$이므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (iii)에 의해 $X^4 + 1 = (X + 1)^4$입니다.
- $p = 3$: $(X^2 + X + 2)(X^2 + 2X + 2) = X^4 + 3X^3 + 6X^2 + 6X + 4$이고 법 $3$에서 이것은 $X^4 + 1$입니다.
- $p = 5$: $(X^2 + 2)(X^2 + 3) = X^4 + 5X^2 + 6$이고 법 $5$에서 이것은 $X^4 + 1$입니다.

그래서 [[gauss-lemma|가우스 보조정리]]의 (4)(법 $p$에서 기약이면 $\mathbb{Q}$ 위에서 기약)는 이 세 소수로는 $X^4 + 1$의 기약성을 주지 못합니다. 또 $p = 2$에서만 인수가 거듭되는데, 세 소수 가운데 $8$을 나누는 것은 $2$뿐이고 $p \nmid 8$이면 법 $p$에서 $X^8 - 1$(따라서 그 인수 $X^4 + 1$)이 제곱 인수를 갖지 않는다는 것이 같은 항목의 (3)입니다.
:::

## 확인 질문

:::check[$\Phi_{15}$의 차수는?]
원분다항식의 (2)에 의해 $\varphi(15)$입니다. $1$부터 $15$까지 $15$와 서로소인 수는 $1, 2, 4, 7, 8, 11, 13, 14$의 여덟 개이므로 차수는 $8$입니다.
:::

:::check[원시 $10$제곱근 $\omega_{10}$을 $\iota(\mathbb{Q})$에 붙인 체의 차수는?]
원분다항식의 기약성의 (3)에 의해 $\varphi(10) = 4$이고, $\omega_{10}$의 최소다항식은 (1)의 $\Phi_{10} = X^4 - X^3 + X^2 - X + 1$입니다.
:::

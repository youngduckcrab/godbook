---
title: Xⁿ − 1 의 기약 분해
title_en: Irreducible Factorization of Xⁿ − 1
aliases: [Xⁿ − 1 의 인수분해, x^n - 1 의 기약 인수, 원분다항식의 곱, factorization of x^n - 1 over Q, product of cyclotomic polynomials]
kind: theorem
field: field-theory
msc: ["12E10", "11R18"]
level: undergrad
summary: 유리수를 옮긴 체 ι(ℚ) 위에서 Xⁿ − 1 은 n 의 양의 약수 d 에 걸친 원분다항식 Φ_d 의 곱이고, 이것이 Xⁿ − 1 의 모닉 기약 분해이다. Φ_d 들은 서로 다르고, Xⁿ − 1 을 나누는 모닉 기약 다항식은 정확히 이 Φ_d 들이다. 정수 계수로 옮겨도 Xⁿ − 1 은 대응하는 정수 계수 다항식들의 곱이다.
requires: [divisor-pairs, finite-set, injective-surjective-bijective, order-of-an-element, field, subfield, rational-numbers-field, polynomial-ring, evaluation-homomorphism, division-algorithm-for-polynomials, irreducible-polynomial, unique-factorization-of-polynomials, roots-of-unity, splitting-fields-in-complex-numbers, product-over-a-finite-set-in-a-commutative-ring, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible]
proof: full
sources:
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/RingTheory/Polynomial/Cyclotomic/Basic.lean 의 prod_cyclotomic_eq_X_pow_sub_one (Basic.lean:338–347), cyclotomic.dvd_X_pow_sub_one (349–354); Mathlib/RingTheory/Polynomial/Cyclotomic/Roots.lean 의 cyclotomic_injective (Roots.lean:134–153)"
    checked: original
    note: "prod_cyclotomic_eq_X_pow_sub_one(338–347)은 아무 가환환 R 위에서 '∏ i ∈ Nat.divisors n, cyclotomic i R = X ^ n - 1' 을 진술하고, 먼저 ℤ 위의 등식을 정수를 ℂ 로 보내는 단사 사상의 계수 사상이 단사라는 것(map_injective, Int.cast_injective)으로 ℂ 위의 등식에서 끌어낸다. 이 항목의 (2)는 같은 길로, 유리수 계수의 다항식을 ι 로 옮기는 동형사상의 단사성으로 ℂ 쪽 등식을 정수 계수 쪽으로 되돌린다. cyclotomic_injective(134–153)는 표수 0 인 환에서 n 과 m 이 다르면 원분다항식이 다르다는 것이고, ℂ 에서 exp(2πi/n) 이 두 원분다항식의 근이 되면 그 위수가 n 이자 m 이라는 것으로 보인다. 이 항목의 (1)에서 Φ_d 들이 서로 다르다는 것을 ω_d 의 위수로 보이는 것과 같은 논법이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
[[cyclotomic-polynomial|원분다항식]] $\Phi_d$와 $n$의 양의 약수 전체의 유한집합 $\operatorname{Div}(n)$([[divisor-pairs|약수의 쌍]]의 것)을 쓴다. 함수 $\iota$, 체 $\iota(\mathbb{Q})$, 옮긴 다항식 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (1), (2)의 것이고, 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (1)에 의해 모든 자연수 $d$에서 $\Phi_d \in \iota(\mathbb{Q})[X]$이다. 아래에서 $n$은 자연수이다.

1. ($\iota(\mathbb{Q})$ 위의 분해) $\iota(\mathbb{Q})[X]$에서
   $$
   X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d
   $$
   이다. 각 $\Phi_d$는 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식이고, $d, d' \in \operatorname{Div}(n)$이며 $d \ne d'$이면 $\Phi_d \ne \Phi_{d'}$이다. 또 모닉 기약 다항식 $h \in \iota(\mathbb{Q})[X]$에 대하여, $\iota(\mathbb{Q})[X]$에서 $h \mid X^n - 1$인 것은 정확히 $h = \Phi_d$인 $d \in \operatorname{Div}(n)$이 있을 때이다.
2. (정수 계수) $d \in \operatorname{Div}(n)$마다 $g_d \in \mathbb{Z}[X]$를 $\Phi_d$에 대응하는 정수 계수 다항식(원분다항식의 기약성의 (2))이라 하면, $\mathbb{Z}[X]$에서
   $$
   X^n - 1 = \prod_{d \in \operatorname{Div}(n)} g_d
   $$
   이다.
:::

:::english
We use the cyclotomic polynomial $\Phi_d$ and the finite set $\operatorname{Div}(n)$ of positive divisors of $n$. The map $\iota$, the field $\iota(\mathbb{Q})$ and the transported polynomial $g^{\iota}$ are those of items (1), (2) of the entry on splitting fields in the complex numbers, and $\prod$ is the product over a finite set in a commutative ring. By item (1) of the irreducibility of cyclotomic polynomials, $\Phi_d \in \iota(\mathbb{Q})[X]$ for every natural number $d$. Below, $n$ is a natural number.

1. (Factorization over $\iota(\mathbb{Q})$) In $\iota(\mathbb{Q})[X]$,
   $$
   X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d.
   $$
   Each $\Phi_d$ is a monic irreducible polynomial over $\iota(\mathbb{Q})$, and if $d, d' \in \operatorname{Div}(n)$ with $d \ne d'$, then $\Phi_d \ne \Phi_{d'}$. Moreover, a monic irreducible $h \in \iota(\mathbb{Q})[X]$ divides $X^n - 1$ in $\iota(\mathbb{Q})[X]$ if and only if $h = \Phi_d$ for some $d \in \operatorname{Div}(n)$.
2. (Integer coefficients) For each $d \in \operatorname{Div}(n)$ let $g_d \in \mathbb{Z}[X]$ be the integer polynomial corresponding to $\Phi_d$ (item (2) of the irreducibility of cyclotomic polynomials). Then in $\mathbb{Z}[X]$,
   $$
   X^n - 1 = \prod_{d \in \operatorname{Div}(n)} g_d.
   $$
:::

## 직관

[[cyclotomic-polynomial|원분다항식]]의 (4)는 $1$의 $n$제곱근을 위수에 따라 나누어 $\mathbb{C}[X]$에서 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$를 얻었습니다. 그때는 각 인수가 복소수 계수의 다항식일 뿐이었습니다. [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]으로 각 $\Phi_d$가 유리수 계수이고 그 위에서 더 쪼개지지 않는다는 것을 알게 되었으므로, 같은 등식이 곧 $X^n - 1$의 유리수 위의 기약 분해입니다. 기약 분해는 하나뿐이므로, $X^n - 1$을 나누는 모닉 기약 다항식은 이 $\Phi_d$들 말고는 없습니다.

인수들이 서로 다르다는 것은 근을 보면 압니다. $\Phi_d$의 근은 위수가 정확히 $d$인 복소수이므로, $d$가 다르면 근의 집합이 겹치지 않습니다.

## 증명

:::idea
원분다항식의 (4)의 등식을 $\iota(\mathbb{Q})[X]$로 옮기고, 기약성 정리로 인수가 모닉 기약임을 본다. 서로 다름은 $\omega_d$의 위수로, 나누는 모닉 기약 다항식의 분류는 유일 인수분해로, 정수판은 옮기는 동형사상의 단사성으로 얻는다.
:::

:::proof
$Q = \iota(\mathbb{Q})$로 쓴다. 복소수 안의 분해체의 (1)의 (ii)에 의해 $Q$는 $\mathbb{C}$의 부분체이고, [[subfield|부분체]]의 (3)의 (iv)와 [[polynomial-ring|다항식환]]의 (7)의 (ii)에 의해 $Q[X]$는 $1$을 포함하는 $\mathbb{C}[X]$의 부분환이며 그 연산은 $\mathbb{C}[X]$의 것과 같다. $Q[X]$의 원소 $X^n - 1$은 $\mathbb{C}[X]$의 $X^n - 1$과 같다.

**1의 증명.** *곱.* 원분다항식의 (4)의 (ii)에 의해 $\mathbb{C}[X]$에서 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$이다. 모든 $d$에서 $\Phi_d \in Q[X]$이므로, [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (ii)를 $R = \mathbb{C}[X]$, $R_0 = Q[X]$에 쓰면 이 곱은 $Q[X]$에서 계산한 곱과 같다. 따라서 $Q[X]$에서 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$이다.

*모닉 기약.* 원분다항식의 (2)에 의해 $\Phi_d$는 모닉이고, 원분다항식의 기약성의 (1)에 의해 $Q$ 위에서 기약이다.

*서로 다름.* $d, d' \in \operatorname{Div}(n)$이고 $\Phi_d = \Phi_{d'}$이라 하자. [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\mu_d = \langle \omega_d \rangle$이므로 $\omega_d$는 원시 $d$제곱근이고, 원분다항식의 (3)에 의해 $\omega_d$는 $\Phi_d = \Phi_{d'}$의 근이다. 다시 원분다항식의 (3)에 의해 $\omega_d$는 원시 $d'$제곱근이고, 원분다항식의 (1)에 의해 군 $\mathbb{C}^{\times}$에서 $\operatorname{ord}(\omega_d) = d'$이다. 1 의 n제곱근의 (2)와 [[order-of-an-element|원소의 위수]]의 (9)에 의해 $\operatorname{ord}(\omega_d) = d$이므로 $d = d'$이다.

*나누는 모닉 기약 다항식.* $d \in \operatorname{Div}(n)$이면 원분다항식의 (4)의 (ii)에 의해 $\mathbb{C}[X]$에서 $\Phi_d \mid X^n - 1$이고, 둘 다 $Q[X]$의 원소이며 $\Phi_d \ne 0$이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (6)을 $E = \mathbb{C}$, $K = Q$에 쓰면 $Q[X]$에서 $\Phi_d \mid X^n - 1$이다.

거꾸로 $h \in Q[X]$가 모닉 기약이고 $Q[X]$에서 $h \mid X^n - 1$이라 하자. $s = |\operatorname{Div}(n)|$이라 하고 전단사 $e : \{1, \dots, s\} \to \operatorname{Div}(n)$을 하나 잡는다([[finite-set|유한집합]]의 정의). 곱의 (3)과 (2)의 (i)에 의해
$$
\begin{aligned}
X^n - 1 &= \prod_{y \in \{1, \dots, s\}} \Phi_{e(y)} \\
&= \Phi_{e(1)} \cdots \Phi_{e(s)}
\end{aligned}
$$
이다. 곧 $X^n - 1 = 1 \cdot h_1 \cdots h_s$이고 $h_t = \Phi_{e(t)}$는 모닉 기약 다항식이다. $Q$는 체이므로 [[unique-factorization-of-polynomials|다항식의 유일 인수분해]]의 (3)에 의해 $h = h_t = \Phi_{e(t)}$인 $t$가 있고, $e(t) \in \operatorname{Div}(n)$이다.

**2의 증명.** 복소수 안의 분해체의 (2)의 (ii)에 의해 $g \in \mathbb{Q}[X]$에 $g^{\iota}$를 대응시키는 함수 $\psi : \mathbb{Q}[X] \to Q[X]$는 환 동형사상이다. [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $\psi$는 $X$를 $X$로, $1$을 $\iota(1) = 1$로 보내므로 $\psi(X^n - 1) = X^n - 1$이다.

[[rational-numbers-field|유리수체]]의 (1)과 (4), 다항식환의 (7)의 (ii)에 의해 $\mathbb{Z}[X]$는 $1$을 포함하는 $\mathbb{Q}[X]$의 부분환이고 연산이 같다. 따라서 곱의 (5)의 (ii)에 의해 $P = \prod_{d \in \operatorname{Div}(n)} g_d$는 $\mathbb{Z}[X]$에서 계산하든 $\mathbb{Q}[X]$에서 계산하든 같다. 곱의 (5)의 (i)을 $\psi$에 쓰면
$$
\begin{aligned}
\psi(P) &= \prod_{d \in \operatorname{Div}(n)} g_d^{\iota} \\
&= \prod_{d \in \operatorname{Div}(n)} \Phi_d = X^n - 1
\end{aligned}
$$
이고(마지막 등식은 (1)), 이것은 $\psi(X^n - 1)$과 같다. $\psi$는 단사이므로 $\mathbb{Q}[X]$에서 $P = X^n - 1$이고, 따라서 $\mathbb{Z}[X]$에서 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} g_d$이다. $\blacksquare$
:::

## 예시와 반례

:::example[X⁶ − 1 의 기약 분해]
$\operatorname{Div}(6) = \{1, 2, 3, 6\}$이므로 (1)에 의해
$$
\begin{aligned}
X^6 - 1 &= \Phi_1 \Phi_2 \Phi_3 \Phi_6 \\
&= (X - 1)(X + 1) \\
&\quad \cdot (X^2 + X + 1) \\
&\quad \cdot (X^2 - X + 1)
\end{aligned}
$$
이고, 이것이 $\iota(\mathbb{Q})$ 위의 모닉 기약 분해입니다. $\Phi_1$, $\Phi_2$, $\Phi_3$은 원분다항식의 (5)의 것이고, $\Phi_6$은 앞 세 인수의 곱 $(X^3 - 1)(X + 1) = X^4 + X^3 - X - 1$로 $X^6 - 1$을 나눈 몫 $X^2 - X + 1$입니다. 차수의 합 $1 + 1 + 2 + 2 = 6$은 $\varphi(1) + \varphi(2) + \varphi(3) + \varphi(6)$과 같습니다. (1)의 분류에 의해, 예를 들어 $X^2 + 1$은 모닉 기약이지만(실근이 없는 이차식) 위의 네 인수 어느 것과도 같지 않으므로 $X^6 - 1$을 나누지 않습니다.
:::

:::counterexample[법 p 에서는 인수가 겹칠 수 있다]
(2)의 등식은 계수를 법 $p$로 줄여도 성립하지만(곱을 [[evaluation-homomorphism|대입 준동형]]의 (3)의 계수 사상으로 옮긴다), 줄인 인수들이 서로 다르고 기약이라는 (1)의 나머지 부분은 따라오지 않습니다. $n = 2$, $p = 2$이면 $X^2 - 1 = (X - 1)(X + 1)$을 법 $2$로 줄인 두 인수 $X - 1$과 $X + 1$은 $\mathbb{Z}_2[X]$에서 같은 다항식 $X + 1$이고, $X^2 - 1 = (X + 1)^2$입니다.
:::

## 확인 질문

:::check[$X^4 - 1$을 나누는 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식을 모두 적으면?]
$\operatorname{Div}(4) = \{1, 2, 4\}$이므로 (1)에 의해 정확히 $\Phi_1 = X - 1$, $\Phi_2 = X + 1$, $\Phi_4 = X^2 + 1$의 세 개입니다. $\Phi_4$는 $X^4 - 1 = (X^2 - 1)(X^2 + 1)$에서 $X^2 - 1 = \Phi_1\Phi_2$를 소거해 얻습니다.
:::

:::check[$X^p - 1$($p$는 소수)의 $\iota(\mathbb{Q})$ 위의 모닉 기약 인수는 몇 개인가?]
$\operatorname{Div}(p) = \{1, p\}$이므로 (1)에 의해 $\Phi_1 = X - 1$과 $\Phi_p = \sum_{k=0}^{p-1} X^k$의 두 개입니다.
:::

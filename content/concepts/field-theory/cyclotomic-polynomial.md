---
title: 원분다항식
title_en: Cyclotomic Polynomial
aliases: [n번째 원분다항식, 원분 다항식, cyclotomic polynomial, nth cyclotomic polynomial]
kind: definition
field: field-theory
msc: ["12E10", "11R18"]
level: undergrad
summary: 자연수 n 에 대하여 원시 n제곱근 z 전체에 걸친 일차식 X − z 의 곱을 n번째 원분다항식 Φ_n ∈ ℂ[X] 라 한다. 복소수가 원시 d제곱근인 것은 정확히 곱셈군 ℂ^× 에서 위수가 d 일 때이고, Φ_n 은 차수 φ(n) 인 모닉 다항식이며 그 근은 정확히 원시 n제곱근이다. ℂ[X] 에서 Xⁿ − 1 은 n 의 양의 약수 d 에 걸친 Φ_d 의 곱이고, Φ_1 = X − 1, Φ_2 = X + 1, 소수 p 에서 Φ_p = 1 + X + ⋯ + X^{p−1} 이다.
requires: [prime-number, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, image-of-finite-set, group, subgroup, power-in-a-group, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, euler-phi-function, divisor-pairs, ring, finite-sums-in-a-ring, field, integral-domain, subfield, complex-number, complex-field, power-of-a-complex-number, roots-of-unity, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomials-and-polynomial-functions, splitting-fields-in-complex-numbers, product-over-a-finite-set-in-a-commutative-ring]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "3.3절 Irreducible polynomials, Example 3.3.16 (p.47), Digression 3.3.17 (p.48); 4.2절, Examples 4.2.11 (iii) (p.57); 10.2절, Example 10.2.4 (p.148)"
    checked: original
    note: "Digression 3.3.17(p.48)은 n ≥ 1 에서 Φ_n(t) = ∏_ζ (t − ζ)('the product runs over all primitive nth roots of unity ζ')로 정의하고, 이 정의가 소수일 때의 식 (3.10)을 그대로 넓힌 것이 아니라고 적는다. 출처는 그 자리에서 'primitive' 를 'n is the smallest number satisfying ζⁿ = 1' 이라는 뜻으로 쓰는데, 이것은 (1)의 '위수가 n' 과 같다. 출처는 같은 문단에서 'it's a different usage from primitive polynomial' 이라 적고, Example 10.2.4(p.148)에서 법 p 의 원시근을 'another usage of the word primitive' 라 적는다. 직관 절은 '원시'가 붙은 네 말을 나누는데, 그 가운데 원시 n제곱근, 법 n 의 원시근, 원시 다항식의 구별이 이 두 문장이 가리키는 것과 같다. 출처는 Φ_n 의 차수가 φ(n) 이라는 것((2))을 증명 없이 적는다. Example 3.3.16(p.47)은 소수 p 에서 Φ_p(t) = 1 + t + ⋯ + t^{p−1} = (t^p − 1)/(t − 1) 로 정의하는데, (5)는 이 항목의 정의에서 그 식이 나온다는 것이다. Examples 4.2.11 (iii)(p.57)은 소수 p 와 ω = e^{2πi/p} 에서 t^p − 1 = (t − 1)m(t), m(t) = t^{p−1} + ⋯ + t + 1 로 인수분해하고 m(ω) = 0 이라 하는데, (5)의 X^p − 1 = (X − 1)Φ_p 와 같은 인수분해이다."
  - ref: judson-abstract-algebra
    loc: "17.5절 Exercises, 연습문제 20 (p.221); 4.2절 Multiplicative Group of Complex Numbers, Theorem 4.25 뒤의 정의 (p.52); 4.5절 Exercises, 연습문제 20 (p.57)"
    checked: original
    note: "연습문제 17.20(p.221)은 'The cyclotomic polynomial Φ_n(x) = (xⁿ − 1)/(x − 1) = xⁿ⁻¹ + xⁿ⁻² + ⋯ + x + 1' 이라 적고 소수 p 에서 Φ_p 의 기약성을 묻는다. 이 식은 n 이 합성수이면 이 항목의 Φ_n 과 다르다. n = 4 에서는 차수부터 다르다(반례 'X⁴ − 1 을 X − 1 로 나눈 몫은 Φ₄ 가 아니다'). 소수 p 에서는 (5)에 의해 이 항목의 Φ_p 와 같다. 4.2절(p.52)은 'A generator for the group of the nth roots of unity is called a primitive nth root of unity' 라고 정의하는데, 이 항목이 쓰는 원시 n제곱근(μ_n 의 생성원)과 같은 정의이다. 4.5절 연습문제 20(p.57)은 1 의 6제곱근을 나열하고 그 군의 생성원과 원시 6제곱근을 묻는데, 예시 'n = 6 의 원분다항식을 나눗셈으로 구하기' 의 Φ₆ 의 근과 확인 질문 '$\\omega_6^2$은 $\\Phi_3$의 근인가, $\\Phi_6$의 근인가?' 가 같은 대상을 다룬다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/RingTheory/Polynomial/Cyclotomic/Basic.lean 의 cyclotomic' (Basic.lean:65–66), cyclotomic'.monic (89), natDegree_cyclotomic' (99), roots_of_cyclotomic (114), X_pow_sub_one_eq_prod (120), prod_cyclotomic'_eq_X_pow_sub_one (151), prod_cyclotomic_eq_X_pow_sub_one (339), cyclotomic_prime (368), cyclotomic_two (380), cyclotomic_three (383)"
    checked: original
    note: "형식 증명 라이브러리는 정역 R 에서 cyclotomic' n R = ∏ μ ∈ primitiveRoots n R, (X − C μ) 로 정의하는데(Basic.lean:65–66), R = ℂ 이면 이 항목의 정의와 같다. (2)의 모닉과 차수는 cyclotomic'.monic(89)과 natDegree_cyclotomic'(99), (3)의 근은 roots_of_cyclotomic(114), (4)의 첫째 등식은 X_pow_sub_one_eq_prod(120), 둘째 등식은 prod_cyclotomic'_eq_X_pow_sub_one(151)과 prod_cyclotomic_eq_X_pow_sub_one(339), (5)는 cyclotomic_prime(368)과 cyclotomic_two(380)에 해당한다. cyclotomic_three(383)의 cyclotomic 3 R = X ^ 2 + X + 1 은 예시 'n = 6 의 원분다항식을 나눗셈으로 구하기' 가 쓰는 Φ₃ 이다. 이 항목은 형식 증명을 옮기지 않고 진술만 대조했다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
복소수와 체 $\mathbb{C}$, 곱셈군 $\mathbb{C}^{\times}$는 [[complex-number|복소수]]와 [[complex-field|복소수체]]의 것이고, 거듭제곱 $z^k$는 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다. $1$의 $n$제곱근 전체의 집합 $\mu_n$, $\omega_n$, 원시 $n$제곱근은 [[roots-of-unity|1 의 n제곱근]]의 것이다. 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이고, 생성원은 [[cyclic-subgroup|순환 부분군]]의 것이다. $\varphi(n)$은 [[euler-phi-function|오일러 피 함수]]의 것이고, $n$의 양의 약수 전체의 집합 $\operatorname{Div}(n) = \{d \in \mathbb{N} : d \mid n\}$은 [[divisor-pairs|약수의 쌍]]의 것이다. 다항식환 $\mathbb{C}[X]$, 부정원 $X$, 상수 다항식과 읽는 약속, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 유한집합 위의 곱 $\prod_{z \in A}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, 열의 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이고, 합의 기호 $\sum_{k=0}^{q}$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

**원분다항식.** $n$을 자연수라 하자. 원시 $n$제곱근 전체의 집합을 $\mu_n^{\mathrm{prim}}$으로 쓴다. 1 의 n제곱근의 (4)에 의해 이것은 유한집합이다. $\mathbb{C}[X]$의 원소
$$
\Phi_n = \prod_{z \in \mu_n^{\mathrm{prim}}} (X - z)
$$
를 $n$번째 **원분다항식**(cyclotomic polynomial)이라 한다.

다음이 성립한다. 아래에서 $n$, $d$는 자연수이다.

1. (원시근과 위수) 복소수 $z$가 원시 $d$제곱근인 것은 정확히 $z \ne 0$이고 군 $\mathbb{C}^{\times}$에서 $\operatorname{ord}(z) = d$일 때이다. $\mu_d^{\mathrm{prim}} = \{\omega_d^k : k \in \mathbb{Z},\ 1 \le k \le d,\ \gcd(k, d) = 1\}$이고, 이 집합은 원소를 $\varphi(d)$개 갖는다.
2. (차수) $\Phi_n$은 차수가 $\varphi(n)$인 모닉 다항식이다.
3. (근) $\Phi_n$의 $\mathbb{C}$ 안의 근 전체의 집합은 $\mu_n^{\mathrm{prim}}$이다. 곧 복소수 $z$가 $\Phi_n$의 근인 것은 정확히 $z$가 원시 $n$제곱근일 때이다.
4. ($X^n - 1$의 분해)
   - (i) $z \in \mu_n$이면 $z \ne 0$이고 $\operatorname{ord}(z) \in \operatorname{Div}(n)$이며, $z \in \mu_{\operatorname{ord}(z)}^{\mathrm{prim}}$이다. $d \in \operatorname{Div}(n)$이면 $\mu_d^{\mathrm{prim}} = \{z \in \mu_n : \operatorname{ord}(z) = d\} \subseteq \mu_n$이다. 따라서 $\mu_n$의 각 원소는 $d \in \operatorname{Div}(n)$인 $\mu_d^{\mathrm{prim}}$ 가운데 정확히 하나에 속한다.
   - (ii) $\mathbb{C}[X]$에서
     $$
     \begin{aligned}
     X^n - 1 &= \prod_{z \in \mu_n} (X - z) \\
     &= \prod_{d \in \operatorname{Div}(n)} \Phi_d
     \end{aligned}
     $$
     이다. 특히 $d \in \operatorname{Div}(n)$이면 $\mathbb{C}[X]$에서 $\Phi_d \mid X^n - 1$이다.
5. (작은 경우) $\Phi_1 = X - 1$이다. $p$가 소수이면 $\Phi_p = \sum_{k=0}^{p-1} X^k$이고 $(X - 1)\,\Phi_p = X^p - 1$이다. 특히 $\Phi_2 = X + 1$이다.
:::

:::english
Complex numbers, the field $\mathbb{C}$, and the multiplicative group $\mathbb{C}^{\times}$ are those of the entries on complex numbers and the complex field, and powers $z^k$ are those of the entry on powers of a complex number. The set $\mu_n$ of nth roots of unity, $\omega_n$, and primitive nth roots of unity are those of the entry on roots of unity. The order $\operatorname{ord}$ of an element is that of its entry, and generators are as in the entry on cyclic subgroups. $\varphi(n)$ is Euler's function, and the set $\operatorname{Div}(n) = \{d \in \mathbb{N} : d \mid n\}$ of positive divisors of $n$ is that of the entry on divisor pairs. The polynomial ring $\mathbb{C}[X]$, the indeterminate $X$, constants and the reading convention, and divisibility are as in the entry on polynomial rings; degree and monic polynomials as in the entry on degrees; roots as in the entry on evaluation homomorphisms. The product $\prod_{z \in A}$ over a finite set is that of the entry on products over a finite set in a commutative ring, products of sequences are those of the entry on finite products in a commutative ring, and the summation symbol $\sum_{k=0}^{q}$ is that of the entry on finite sums in a ring.

**Cyclotomic polynomials.** Let $n$ be a natural number. Write $\mu_n^{\mathrm{prim}}$ for the set of all primitive nth roots of unity; by item (4) of the entry on roots of unity it is a finite set. The element
$$
\Phi_n = \prod_{z \in \mu_n^{\mathrm{prim}}} (X - z)
$$
of $\mathbb{C}[X]$ is called the nth **cyclotomic polynomial**.

The following hold. Below, $n$ and $d$ are natural numbers.

1. (Primitive roots and order) A complex number $z$ is a primitive $d$th root of unity if and only if $z \ne 0$ and $\operatorname{ord}(z) = d$ in the group $\mathbb{C}^{\times}$. We have $\mu_d^{\mathrm{prim}} = \{\omega_d^k : k \in \mathbb{Z},\ 1 \le k \le d,\ \gcd(k, d) = 1\}$, and this set has $\varphi(d)$ elements.
2. (Degree) $\Phi_n$ is a monic polynomial of degree $\varphi(n)$.
3. (Roots) The set of roots of $\Phi_n$ in $\mathbb{C}$ is $\mu_n^{\mathrm{prim}}$; that is, a complex number $z$ is a root of $\Phi_n$ if and only if $z$ is a primitive nth root of unity.
4. (Factorization of $X^n - 1$)
   - (i) If $z \in \mu_n$, then $z \ne 0$, $\operatorname{ord}(z) \in \operatorname{Div}(n)$, and $z \in \mu_{\operatorname{ord}(z)}^{\mathrm{prim}}$. If $d \in \operatorname{Div}(n)$, then $\mu_d^{\mathrm{prim}} = \{z \in \mu_n : \operatorname{ord}(z) = d\} \subseteq \mu_n$. Hence each element of $\mu_n$ belongs to exactly one of the sets $\mu_d^{\mathrm{prim}}$ with $d \in \operatorname{Div}(n)$.
   - (ii) In $\mathbb{C}[X]$,
     $$
     \begin{aligned}
     X^n - 1 &= \prod_{z \in \mu_n} (X - z) \\
     &= \prod_{d \in \operatorname{Div}(n)} \Phi_d.
     \end{aligned}
     $$
     In particular, if $d \in \operatorname{Div}(n)$, then $\Phi_d \mid X^n - 1$ in $\mathbb{C}[X]$.
5. (Small cases) $\Phi_1 = X - 1$. If $p$ is a prime, then $\Phi_p = \sum_{k=0}^{p-1} X^k$ and $(X - 1)\,\Phi_p = X^p - 1$. In particular $\Phi_2 = X + 1$.
:::

## 직관

$1$의 $n$제곱근은 복소평면의 단위원 위에 같은 간격으로 놓인 $n$개의 점입니다. 그 가운데 몇 번을 거듭해야 처음으로 $1$로 돌아오는지가 그 점의 위수이고, 위수가 정확히 $n$인 점, 곧 $\mu_n$ 전체를 거듭제곱으로 다 지나는 점이 원시 $n$제곱근입니다((1)). 원분다항식 $\Phi_n$은 이 점들만을 근으로 갖는 모닉 다항식입니다.

$X^n - 1$의 근은 $\mu_n$ 전체이고, $\mu_n$의 점은 위수에 따라 무리를 이룹니다. 위수는 늘 $n$의 약수이고, 위수가 $d$인 점들은 정확히 원시 $d$제곱근입니다((4)의 (i)). 그래서 $X^n - 1$의 일차식들을 위수별로 묶어 곱하면 $\Phi_d$들의 곱이 됩니다((4)의 (ii)). 예컨대 $n = 4$이면 $1$(위수 $1$), $-1$(위수 $2$), $i$와 $-i$(위수 $4$)로 나뉘어 $X^4 - 1 = \Phi_1 \Phi_2 \Phi_4$입니다.

**"원시"라는 말의 여러 뜻.** 이 사이트에서 "원시"가 붙은 말은 서로 관계가 없는 여러 개념을 가리킵니다.

- **원시 $n$제곱근**: $\mu_n$의 생성원인 복소수([[roots-of-unity|1 의 n제곱근]]). 이 항목의 원분다항식은 이것에 걸친 곱입니다.
- **법 $n$의 원시근**: $\gcd(g, n) = 1$이고 법 $n$에서의 위수가 $\varphi(n)$인 정수 $g$([[primitive-root-modulo-n|법 n의 원시근]]). 복소수가 아니라 정수입니다.
- **원시 다항식**: 정역 위의 영이 아닌 다항식으로서 어떤 소원도 모든 계수를 나누지 않는 것([[primitive-polynomial|원시 다항식]]). 근과는 관계가 없습니다.
- **복소 원시함수**: 도함수가 주어진 함수인 정칙함수([[primitive-and-path-integral|복소 원시함수와 경로 적분]]).

## 성질의 증명

:::proof
아래에서 [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{C}[X]$도 정역이다. 환 $\mathbb{C}$에서의 거듭제곱은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (iv)에 의해 복소수의 거듭제곱과 같고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 $z \ne 0$이면 군 $\mathbb{C}^{\times}$에서의 거듭제곱과도 같다. 그래서 $z^k$를 어느 뜻으로 읽어도 된다.

**1의 증명.** 1 의 n제곱근의 (2)에 의해 $\mu_d$는 $\mathbb{C}^{\times}$의 부분군이고, 그 (1)에 의해 원소가 $d$개인 유한군이다.

$z$가 원시 $d$제곱근, 곧 군 $\mu_d$의 생성원이라 하자. $z \in \mu_d \subseteq \mathbb{C}^{\times}$이므로 $z \ne 0$이다. [[order-of-cyclic-subgroup|순환 부분군의 원소의 개수]]의 (4)에 의해 군 $\mu_d$에서 $\operatorname{ord}(z) = |\mu_d| = d$이고, [[order-of-an-element|원소의 위수]]의 (9)에 의해 군 $\mathbb{C}^{\times}$에서도 $\operatorname{ord}(z) = d$이다.

거꾸로 $z \ne 0$이고 $\mathbb{C}^{\times}$에서 $\operatorname{ord}(z) = d$라 하자. 위수의 정의에 의해 $z^d = 1$이므로 $z \in \mu_d$이다. 원소의 위수의 (9)에 의해 군 $\mu_d$에서도 $\operatorname{ord}(z) = d = |\mu_d|$이고, 순환 부분군의 원소의 개수의 (4)에 의해 $z$는 $\mu_d$의 생성원, 곧 원시 $d$제곱근이다.

$\mu_d^{\mathrm{prim}}$의 꼴과 원소의 개수는 1 의 n제곱근의 (4)이다.

**2의 증명.** [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (10)의 (i)을 $R = \mathbb{C}$, $A = \mu_n^{\mathrm{prim}}$, 항등함수 $c$에 쓰면 $\Phi_n$은 차수가 $|\mu_n^{\mathrm{prim}}|$인 모닉 다항식이고, (1)에 의해 $|\mu_n^{\mathrm{prim}}| = \varphi(n)$이다.

**3의 증명.** $\mathbb{C}$는 정역이므로 유한집합 위의 곱의 (10)의 (iii)을 (2의 증명)과 같은 $R$, $A$, $c$에 쓰면 $\Phi_n$의 근 전체의 집합은 $c(\mu_n^{\mathrm{prim}}) = \mu_n^{\mathrm{prim}}$이다.

**4의 증명.** (i) $z \in \mu_n$이라 하자. 1 의 n제곱근의 (2)에 의해 $z \in \mathbb{C}^{\times}$이므로 $z \ne 0$이다. $\mu_n$은 유한군이므로 원소의 위수의 (6)에 의해 군 $\mu_n$에서 $z$의 위수는 유한하고, 그 (9)에 의해 $\mathbb{C}^{\times}$에서도 유한하며 같은 값이다. $d = \operatorname{ord}(z)$로 두면 $z^n = 1$이므로 원소의 위수의 (2)에 의해 $d \mid n$이고, $d$는 자연수이므로 $d \in \operatorname{Div}(n)$이다. (1)에 의해 $z \in \mu_d^{\mathrm{prim}}$이다.

$d \in \operatorname{Div}(n)$이라 하자. $z \in \mu_d^{\mathrm{prim}}$이면 (1)에 의해 $z \ne 0$이고 $\operatorname{ord}(z) = d$이며, $d \mid n$이므로 원소의 위수의 (2)에 의해 $z^n = 1$, 곧 $z \in \mu_n$이다. 거꾸로 $z \in \mu_n$이고 $\operatorname{ord}(z) = d$이면 앞 문단에서 $z \ne 0$이므로 (1)에 의해 $z \in \mu_d^{\mathrm{prim}}$이다. 그래서 $\mu_d^{\mathrm{prim}} = \{z \in \mu_n : \operatorname{ord}(z) = d\}$이다. $z \in \mu_n$이 $\mu_d^{\mathrm{prim}}$과 $\mu_{d'}^{\mathrm{prim}}$에 함께 속하면 $d = \operatorname{ord}(z) = d'$이다.

(ii) 첫째 등식. [[subfield|부분체]]의 (4)에 의해 $\mathbb{C}$는 $\mathbb{C}$의 부분체이다. 다항식의 차수의 (2)에 의해 $X^n$은 차수 $n$인 모닉 다항식이고, 상수 다항식 $1$은 차수가 $0$이므로 그 (3)에 의해 $f = X^n - 1$은 영다항식이 아니고 차수가 $n \ge 1$이며 최고차계수가 $1$이다. [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (3)의 (i)을 $F = \mathbb{C}$, 이 $f$에 쓰면, 복소수의 길이 $n$인 열 $c_1, \dots, c_n$이 있어 $f = (X - c_1) \cdots (X - c_n)$이고 $f$의 $\mathbb{C}$ 안의 근 전체의 집합이 $\{c_1, \dots, c_n\}$이다. [[evaluation-homomorphism|대입 준동형]]의 (1)과 (2)에 의해 $f(z) = z^n - 1$이므로 이 집합은 $\mu_n$이다. 함수 $c : \{1, \dots, n\} \to \mathbb{C}$($k$에서의 값 $c_k$)의 상이 $\mu_n$이고 1 의 n제곱근의 (1)에 의해 $|\mu_n| = n = |\{1, \dots, n\}|$이므로, [[image-of-finite-set|유한집합의 상]]의 2에 의해 공역을 $\mu_n$으로 둔 $c : \{1, \dots, n\} \to \mu_n$은 전단사, 곧 $\mu_n$의 나열이다. 이 나열에 대한 $z$에서의 값이 $X - z$인 함수의 곱이 $(X - c_1) \cdots (X - c_n)$이므로 $\prod_{z \in \mu_n}(X - z) = f$이다.

둘째 등식. [[divisor-pairs|약수의 쌍]]의 (1)의 (i)에 의해 $\operatorname{Div}(n)$은 유한집합이다. (i)에 의해 $z \in \mu_n$에서의 값이 $\operatorname{ord}(z)$인 함수 $p : \mu_n \to \operatorname{Div}(n)$이 있고, $d \in \operatorname{Div}(n)$에서 조각 $\{z \in \mu_n : p(z) = d\}$는 $\mu_d^{\mathrm{prim}}$이다. 유한집합 위의 곱의 (7)에 의해
$$
\begin{aligned}
\prod_{z \in \mu_n} (X - z) &= \prod_{d \in \operatorname{Div}(n)} \prod_{z \in \mu_d^{\mathrm{prim}}} (X - z) \\
&= \prod_{d \in \operatorname{Div}(n)} \Phi_d
\end{aligned}
$$
이다. 마지막 문장은 유한집합 위의 곱의 (9)를 $A = \operatorname{Div}(n)$, $t = d$에 쓴 것이다.

**5의 증명.** 1 의 n제곱근의 (5)에 의해 $\mu_1 = \{1\}$이고, (1)에서 $\varphi(1) = 1$이므로([[euler-phi-function|오일러 피 함수]]의 3) $\mu_1^{\mathrm{prim}}$은 원소가 하나인 $\mu_1$의 부분집합, 곧 [[subset-of-finite-set]]의 2에 의해 $\{1\}$이다. 유한집합 위의 곱의 (1)의 (iii)에 의해 $\Phi_1 = X - 1$이다.

$p$가 소수이면 약수의 쌍의 (1)의 (ii)에 의해 $\operatorname{Div}(p) = \{1, p\}$이고 $1 \ne p$이다. (4)의 (ii)와 유한집합 위의 곱의 (6)의 (i), (1)의 (iii)에 의해 $X^p - 1 = \Phi_1 \Phi_p = (X - 1)\,\Phi_p$이다. 한편 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (11)의 (i)을 환 $\mathbb{C}[X]$와 $x = X$, $q = p$에 쓰면 $(X - 1) \sum_{k=0}^{p-1} X^k = X^p - 1$이다. 두 식에서 $(X - 1)\,\Phi_p = (X - 1) \sum_{k=0}^{p-1} X^k$이고, $X - 1 \ne 0$이며 $\mathbb{C}[X]$는 정역이므로 [[integral-domain|영인자와 정역]]의 (1)에 의해 $\Phi_p = \sum_{k=0}^{p-1} X^k$이다. $p = 2$이면 이 합은 $1 + X = X + 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 4 의 원분다항식]
1 의 n제곱근의 (5)에 의해 $\mu_4 = \{1, i, -1, -i\}$입니다. $1$의 위수는 $1$이고, $(-1)^2 = 1$이므로 $-1$의 위수는 $2$이며, $i^2 = -1 \ne 1$이고 $i^4 = 1$이므로 $i$의 위수는 $4$, 같은 셈으로 $-i$의 위수도 $4$입니다. (1)에 의해 $\mu_4^{\mathrm{prim}} = \{i, -i\}$이고
$$
\Phi_4 = (X - i)(X + i) = X^2 + 1
$$
입니다($i \cdot i = -1$, [[complex-field|복소수체]]의 (5)). 차수는 $\varphi(4) = 2$로 (2)와 맞고, (4)의 (ii)는 $X^4 - 1 = (X - 1)(X + 1)(X^2 + 1) = \Phi_1 \Phi_2 \Phi_4$입니다.
:::

:::example[n = 6 의 원분다항식을 나눗셈으로 구하기]
$\operatorname{Div}(6) = \{1, 2, 3, 6\}$이므로 (4)의 (ii)에 의해 $X^6 - 1 = \Phi_1 \Phi_2 \Phi_3 \Phi_6$이고, (5)에 의해 $\Phi_1 = X - 1$, $\Phi_2 = X + 1$, $\Phi_3 = X^2 + X + 1$입니다. 한편 곱을 전개하면
$$
\begin{aligned}
(X - 1)(X^2 + X + 1) &= X^3 - 1, \\
(X + 1)(X^2 - X + 1) &= X^3 + 1
\end{aligned}
$$
이므로 $\Phi_1 \Phi_2 \Phi_3 (X^2 - X + 1) = (X^3 - 1)(X^3 + 1) = X^6 - 1$입니다. $\mathbb{C}[X]$는 정역이고 $\Phi_1 \Phi_2 \Phi_3 \ne 0$이므로 소거하면 $\Phi_6 = X^2 - X + 1$입니다. 원시 $6$제곱근을 직접 계산하지 않고 원분다항식을 얻었습니다.
:::

:::counterexample[X⁴ − 1 을 X − 1 로 나눈 몫은 Φ₄ 가 아니다]
소수 $p$에서는 (5)에 의해 $\Phi_p = \sum_{k=0}^{p-1} X^k$이고, 이것은 $X^p - 1$을 $X - 1$로 나눈 몫입니다. 이것을 모든 $n$으로 넓혀 "$\Phi_n$은 $X^n - 1$을 $X - 1$로 나눈 몫"이라 하면 틀립니다. $n = 4$에서 $X^4 - 1 = (X - 1)(X^3 + X^2 + X + 1)$이고 몫은
$$
\begin{aligned}
&X^3 + X^2 + X + 1 \\
&\quad = (X + 1)(X^2 + 1) \\
&\quad = \Phi_2 \Phi_4
\end{aligned}
$$
입니다. 이 몫의 차수는 $3$이지만 $\Phi_4$의 차수는 $\varphi(4) = 2$입니다. 몫에는 원시 $4$제곱근이 아닌 $-1$도 근으로 들어 있습니다. $n$이 소수이면 위수가 $1$인 점 하나만 빼면 나머지가 모두 원시근이지만, $n = 4$에서는 위수가 $2$인 점 $-1$이 남습니다.
:::

## 역사와 맥락

$1$의 $n$제곱근은 단위원을 $n$등분하는 점이고, "원분"(cyclotomic)이라는 이름도 원을 나눈다는 뜻입니다. 원분다항식의 계수가 정수이고 유리수 위에서 기약이라는 것은 이 항목의 정의에서 바로 보이지 않으며, 별도의 증명이 필요합니다.

## 확인 질문

:::check[$\Phi_{12}$의 차수는 무엇인가?]
(2)에 의해 $\varphi(12)$입니다. $1 \le k \le 12$이고 $\gcd(k, 12) = 1$인 $k$는 $1, 5, 7, 11$이므로 $\varphi(12) = 4$입니다.
:::

:::check[$\omega_6^2$은 $\Phi_3$의 근인가, $\Phi_6$의 근인가?]
1 의 n제곱근의 (2)에 의해 $\omega_6^2 = \exp(2\pi i \cdot 2/6)$이고, $2\pi \cdot 2/6 = 2\pi/3$이므로 이것은 $\exp(2\pi i/3) = \omega_3$입니다. 그 (2)에 의해 $\operatorname{ord}(\omega_3) = 3$이므로, (1)에 의해 $\omega_6^2$은 원시 $3$제곱근이고 원시 $6$제곱근이 아닙니다. (3)에 의해 $\Phi_3$의 근이고 $\Phi_6$의 근이 아닙니다. $\omega_6^2 \in \mu_6$이지만 위수가 $3$이므로 $X^6 - 1$의 분해에서 $\Phi_3$ 쪽에 들어갑니다.
:::

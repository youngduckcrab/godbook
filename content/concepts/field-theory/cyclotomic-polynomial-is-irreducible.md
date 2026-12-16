---
title: 원분다항식의 기약성
title_en: Irreducibility of Cyclotomic Polynomials
aliases: [원분다항식은 기약이다, 원분다항식의 정수 계수, 1 의 n제곱근의 최소다항식, irreducibility of the cyclotomic polynomial, cyclotomic polynomials are irreducible over Q]
kind: theorem
field: field-theory
msc: ["12E10", "11R18"]
level: undergrad
summary: 모든 자연수 n 에서 원분다항식 Φₙ 은 유리수를 옮긴 체 ι(ℚ) 위의 다항식이고 그 위에서 기약이며, 모든 원시 n제곱근의 ι(ℚ) 위의 최소다항식이다. Φₙ 의 계수는 정수를 옮긴 것이고, 대응하는 정수 계수 모닉 다항식은 ℚ 위에서 기약이다. 따라서 원시 n제곱근을 붙인 체는 모두 ι(ℚ)(ωₙ) 이고 그 차수는 φ(n) 이다. 증명은 ωₙ 의 최소다항식을 법 p 로 줄여, p 가 n 을 나누지 않는 소수이면 최소다항식의 근의 p제곱도 근이라는 것을 보인다.
requires: [prime-number, divisibility, finite-product, prime-factorization-exists, greatest-common-divisor, common-divisor-divides-gcd, group, subgroup, power-in-a-group, cyclic-subgroup, order-of-an-element, ring, ring-examples, integers-modulo-n, field, integral-domain, subfield, rational-numbers-field, finite-products-in-a-commutative-ring, rearranging-finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, factorization-into-irreducible-polynomials, gauss-lemma, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, complex-number, complex-field, power-of-a-complex-number, roots-of-unity, euler-phi-function, image-of-finite-set, splitting-fields-in-complex-numbers, product-over-a-finite-set-in-a-commutative-ring, cyclotomic-polynomial, power-minus-one-is-separable-mod-p, finite-integral-domain-is-a-field, eisenstein-criterion]
proof: full
sources:
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/RingTheory/RootsOfUnity/Minpoly.lean 의 minpoly_eq_pow (Minpoly.lean:112–162), minpoly_eq_pow_coprime (165–184), pow_isRoot_minpoly (187–191), is_roots_of_minpoly (194–204), totient_le_degree_minpoly (207–218); Mathlib/RingTheory/Polynomial/Cyclotomic/Roots.lean 의 cyclotomic_eq_minpoly (Roots.lean:173), cyclotomic_eq_minpoly_rat (180), cyclotomic.irreducible (186), cyclotomic.irreducible_rat (192); Mathlib/RingTheory/Polynomial/Cyclotomic/Basic.lean 의 int_coeff_of_cyclotomic' (Basic.lean:180–212), unique_int_coeff_of_cycl (216–220)"
    checked: original
    note: "증명의 길은 이 형식 증명을 따른다. minpoly_eq_pow(112–162)는 원시 n제곱근 μ 와 p ∤ n 인 소수 p 에서 μ 와 μ^p 의 ℤ 위의 최소다항식이 같다는 것이고, 다르다고 가정하면 두 최소다항식 P, Q 의 곱이 X^n − 1 을 나누며, 법 p 로 줄이면 P 가 Q 를 나누므로(minpoly_dvd_mod_p) 줄인 P 의 제곱이 X^n − 1 을 나누어, 법 p 에서 X^n − 1 이 제곱 인수를 갖지 않는다는 것과 어긋난다고 한다. 이 항목 증명의 2단계('근의 p제곱')는 같은 모순을 쓰되, 최소다항식 h 와 X^n − 1 = hk 의 다른 인수 k 를 두고 h 가 k(X^p) 를 나눈다는 데서 시작해, 법 p 로 줄인 h 의 기약 인수 하나가 줄인 h 와 줄인 k 를 함께 나눈다는 것으로 모순을 얻는다. minpoly_eq_pow_coprime(165–184)은 서로소인 지수를 소수의 곱으로 나누어 귀납하는데, 이 항목도 같은 귀납을 산술의 기본정리의 존재 부분으로 한다. is_roots_of_minpoly(194)와 totient_le_degree_minpoly(207)는 원시근이 모두 최소다항식의 근이라서 그 차수가 φ(n) 이상이라는 것이고, cyclotomic_eq_minpoly(173)는 차수 비교로 원분다항식이 최소다항식임을 얻는다. 이 항목은 차수 비교 대신 최소다항식의 근이 모두 위수 n 이라는 것을 보여 근의 집합이 같음을 쓴다. 그 라이브러리는 최소다항식을 ℤ 위에서 잡지만 이 항목은 ι(ℚ) 위에서 잡고 정수 계수는 가우스 보조정리로 얻는다. 정수 계수 다항식이 있고 하나뿐이라는 (2)는 int_coeff_of_cyclotomic'(180)과 unique_int_coeff_of_cycl(216)의 진술에 해당하고, 그 라이브러리는 이것을 기약성과 따로, n 에 대한 강한 귀납으로 X^n − 1 을 n 보다 작은 약수의 원분다항식의 곱(정수 계수의 모닉 다항식에서 온다)으로 나눈 몫으로 증명하고(int_coeff_of_cyclotomic', 180–212), 유일성은 정수를 옮기는 사상의 계수 사상이 단사라는 것으로 얻는다(216–220)."
  - ref: leinster-galois-theory
    loc: "3.3절 Irreducible polynomials, Example 3.3.16 (p.47), Digression 3.3.17 (p.48); 5.1절, Examples 5.1.6 (ii) (p.69)"
    checked: original
    note: "Example 3.3.16(p.47)은 소수 p 에서 Φ_p(t) = 1 + t + ⋯ + t^{p−1} 이 ℚ 위에서 기약임을 Φ_p(t + 1) 에 아이젠슈타인 판정법을 써서 보인다. Digression 3.3.17(p.48)은 일반 n 에서 Φ_n 의 계수가 정수라는 것('they are integers (Workshop 4, question 14)')과 'It's also true that the polynomial Φn is irreducible for all n, not just primes' 를 적고 'We won't get into all of this' 라고 한다. 이 항목의 (1), (2)가 그 두 문장의 내용이다. Examples 5.1.6 (ii)(p.69)는 소수 p 에서 e^{2πi/p} 의 최소다항식이 1 + t + ⋯ + t^{p−1} 이므로 [Q(e^{2πi/p}) : Q] = p − 1 이라고 하는데, 이 항목의 (1)과 (3)을 n = p 에 쓴 것과 같다."
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Example 23.11 (p.296); 23.5절 Exercises, 연습문제 20 (p.309); 17.5절 Exercises, 연습문제 20 (p.221); 21.5절 Exercises, 연습문제 1(d) (p.275)"
    checked: original
    note: "연습문제 23.5.20(p.309)은 'We know that the cyclotomic polynomial Φp(x) = (x^p − 1)/(x − 1) = x^{p−1} + x^{p−2} + ⋯ + x + 1 is irreducible over Q for every prime p' 라고 소수 p 의 경우를 알려진 사실로 쓰고, 그 근 ω 를 붙인 체의 갈루아 군을 묻는다. 이 항목의 (1)과 (3)을 n = p 에 쓴 것이 그 사실과 [ℚ(ω) : ℚ] = p − 1 이다. Example 23.11(p.296)은 x⁴ + x³ + x² + x + 1 이 기약이라는 것을 연습문제 17.5.20 에 맡기고, 근이 ω^i (i = 1, …, 4, ω = cos(2π/5) + i sin(2π/5))이며 [Q(ω) : Q] = 4 라고 한다. 이 항목의 (1)과 (3)을 n = 5 에 쓴 것과 같다. 연습문제 17.5.20(p.221)은 소수 p 에서 Φ_p 가 Q 위에서 기약임을 보이라고 하며, (2)를 n = p 에 쓴 것과 같은 물음이다. 연습문제 21.5.1(d)(p.275)는 θ = 2π/n 에서 cos θ + i sin θ 의 Q 위의 최소다항식을 구하라고 하는데, 이 항목의 (1)에 의해 그 답은 원분다항식 Φ_n 이다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Irredicuble Polynomials 절의 Eisenstein's Criterion 소절: 제목 없는 Proposition(prop-cyclotomic-polynomial-irreducible), source/main.ptx:18866–18896"
    checked: original
    note: "출처는 소수 p 에서 f(x) = x^{p−1} + ⋯ + x + 1 ∈ Z[x] 가 Q[x] 에서 기약임을 h(x) 를 h(y + 1) 로 보내는 환 동형사상과 아이젠슈타인 판정법으로 증명한다. 이 항목의 (2)를 n = p 에 쓴 것과 같은 진술이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
[[cyclotomic-polynomial|원분다항식]] $\Phi_n$, 원시 $n$제곱근 전체의 집합 $\mu_n^{\mathrm{prim}}$은 그 항목의 것이고, $\mu_n$, $\omega_n$은 [[roots-of-unity|1 의 n제곱근]]의 것이며, $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다. 함수 $\iota : \mathbb{R} \to \mathbb{C}$와 $\mathbb{C}$의 부분체 $\iota(\mathbb{Q})$, 유리수 계수의 다항식 $g$를 옮긴 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (1), (2)의 것이고, [[rational-numbers-field|유리수체]]의 (4)에 의해 $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이다. 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이고, 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이며, 원소를 붙인 체 $F(\alpha)$와 차수 $[F(\alpha) : F]$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 아래에서 $n$은 자연수이다.

1. (기약성) $\Phi_n \in \iota(\mathbb{Q})[X]$이고, $\Phi_n$은 $\iota(\mathbb{Q})$ 위에서 기약이다. 모든 $\zeta \in \mu_n^{\mathrm{prim}}$은 $\iota(\mathbb{Q})$ 위에서 대수적이고, 그 최소다항식은 $\Phi_n$이다. 특히 $\Phi_n$은 $\omega_n$의 $\iota(\mathbb{Q})$ 위의 최소다항식이다.
2. (정수 계수) $g^{\iota} = \Phi_n$인 모닉 다항식 $g \in \mathbb{Z}[X]$가 정확히 하나 있다. 곧 모든 $0$ 이상인 정수 $k$에서 $\operatorname{coef}_k(\Phi_n) = \iota(\operatorname{coef}_k(g))$이다. 이 $g$를 **$\Phi_n$에 대응하는 정수 계수 다항식**이라 한다. $g$는 $\mathbb{Q}$ 위에서 기약이고, $\mathbb{Z}[X]$에서 $g \mid X^n - 1$이다.
3. (차수와 붙인 체) 모든 $\zeta \in \mu_n^{\mathrm{prim}}$에서 $\iota(\mathbb{Q})(\zeta) = \iota(\mathbb{Q})(\omega_n)$이고 $[\iota(\mathbb{Q})(\zeta) : \iota(\mathbb{Q})] = \varphi(n)$이다. 또 $\mu_n \subseteq \iota(\mathbb{Q})(\omega_n)$이다.
:::

:::english
The cyclotomic polynomial $\Phi_n$ and the set $\mu_n^{\mathrm{prim}}$ of primitive $n$th roots of unity are those of the entry on cyclotomic polynomials; $\mu_n$, $\omega_n$ are those of the entry on roots of unity, and $\varphi$ is Euler's phi function. The map $\iota : \mathbb{R} \to \mathbb{C}$, the subfield $\iota(\mathbb{Q})$ of $\mathbb{C}$, and the transported polynomial $g^{\iota}$ of a rational polynomial $g$ are those of items (1), (2) of the entry on splitting fields in the complex numbers, and $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$ by item (4) of the entry on the field of rational numbers. Irreducibility, minimal polynomials, the adjoined field $F(\alpha)$ and the degree $[F(\alpha) : F]$ are as in their entries. Below, $n$ is a natural number.

1. (Irreducibility) $\Phi_n \in \iota(\mathbb{Q})[X]$, and $\Phi_n$ is irreducible over $\iota(\mathbb{Q})$. Every $\zeta \in \mu_n^{\mathrm{prim}}$ is algebraic over $\iota(\mathbb{Q})$ with minimal polynomial $\Phi_n$. In particular, $\Phi_n$ is the minimal polynomial of $\omega_n$ over $\iota(\mathbb{Q})$.
2. (Integer coefficients) There is exactly one monic $g \in \mathbb{Z}[X]$ with $g^{\iota} = \Phi_n$; that is, $\operatorname{coef}_k(\Phi_n) = \iota(\operatorname{coef}_k(g))$ for every integer $k \ge 0$. This $g$ is called **the integer polynomial corresponding to $\Phi_n$**. It is irreducible over $\mathbb{Q}$, and $g \mid X^n - 1$ in $\mathbb{Z}[X]$.
3. (Degree and adjoined field) For every $\zeta \in \mu_n^{\mathrm{prim}}$, $\iota(\mathbb{Q})(\zeta) = \iota(\mathbb{Q})(\omega_n)$ and $[\iota(\mathbb{Q})(\zeta) : \iota(\mathbb{Q})] = \varphi(n)$. Moreover $\mu_n \subseteq \iota(\mathbb{Q})(\omega_n)$.
:::

## 직관

$\Phi_n$은 원시 $n$제곱근을 근으로 하는 일차식들의 곱으로 정의했으므로, 정의만 보아서는 계수가 유리수인지조차 알 수 없습니다. 이 정리는 계수가 정수이고, 더 나아가 유리수 범위에서 더 쪼갤 수 없다고 말합니다. 그래서 원시 $n$제곱근들은 유리수 위에서 서로 구별할 수 없는 "켤레"이고, 그 하나를 붙인 체의 차수는 $\Phi_n$의 차수 $\varphi(n)$입니다.

증명은 반대 방향에서 출발합니다. $\omega_n$의 최소다항식 $h$는 $X^n - 1$을 나누는 모닉 기약 다항식이고, 그 근은 $1$의 $n$제곱근 가운데 일부입니다. 보여야 할 것은 그 "일부"가 원시 $n$제곱근 전체라는 것입니다. 원시 $n$제곱근은 모두 $\omega_n^a$($\gcd(a, n) = 1$) 꼴이고 $a$는 $n$을 나누지 않는 소수들의 곱이므로, 열쇠는 다음 한 단계입니다.

> $\zeta$가 $h$의 근이고 $p$가 $n$을 나누지 않는 소수이면 $\zeta^p$도 $h$의 근이다.

$\zeta^p$가 $h$의 근이 아니라면 $X^n - 1 = hk$의 다른 인수 $k$의 근이고, 그래서 $h$는 $k(X^p)$를 나눕니다. 계수를 법 $p$로 줄이면 $k(X^p)$는 $k^p$가 되므로([[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1]]의 (2)), 줄인 $h$의 기약 인수 $q$는 줄인 $k$도 나눕니다. 그러면 $q^2$이 줄인 $hk$, 곧 $X^n - 1$을 나누는데, $p \nmid n$이면 그런 일은 없습니다(같은 항목의 (3)). 법 $p$로 줄이려면 $h$의 계수가 정수여야 하고, 그것은 가우스 보조정리가 줍니다.

마지막으로 $h$의 근이 원시근만이라는 반대쪽은 위수로 봅니다. $h$의 근 $z$의 위수가 $d$이면 $h$는 $X^d - 1$을 나누므로 $\omega_n^d = 1$이 되어 $d = n$입니다. 그래서 $h$의 근의 집합은 정확히 $\mu_n^{\mathrm{prim}}$이고 $h = \Phi_n$입니다.

## 증명

:::idea
$\omega_n$의 $\iota(\mathbb{Q})$ 위의 최소다항식 $h$를 잡고, 가우스 보조정리로 $h$와 $X^n - 1 = hk$의 인수 $k$가 정수 계수임을 본다. 법 $p$로 줄이는 논법으로 $h$의 근의 $p$제곱($p \nmid n$)도 근임을 보이고, $n$과 서로소인 지수를 소수의 곱으로 나누어 원시근이 모두 $h$의 근임을 얻는다. 위수의 논법으로 $h$의 근은 원시근뿐이므로 $h = \Phi_n$이다.
:::

:::hint
$\zeta^p$가 $h$의 근이 아니라고 하고, $h$가 $k(X^p)$를 나눈다는 것을 법 $p$로 줄여 [[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수를 갖지 않는다]]의 (2), (3)과 견주어 보라.
:::

:::proof
**준비.** $\omega = \omega_n$, $Q = \iota(\mathbb{Q})$로 쓴다. 복소수 안의 분해체의 (1)의 (ii)에 의해 $Q$는 $\mathbb{C}$의 부분체이고, [[subfield|부분체]]의 (3)의 (iv)에 의해 $Q[X] \subseteq \mathbb{C}[X]$이다. $Q[X]$의 원소의 $z \in \mathbb{C}$에서의 값은 그것을 $\mathbb{C}[X]$의 원소로 보고 대입한 값이다. [[field|가역원과 체]]의 (3)에 의해 $\mathbb{C}$는 정역이다. 복소수 $z \ne 0$의 $0$ 이상인 정수 $k$제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 환 $\mathbb{C}$에서의 것과 군 $\mathbb{C}^{\times}$에서의 것이 같으므로 $z^k$를 어느 뜻으로 읽어도 되고, 지수법칙은 그 항목의 (3)의 (i)을 쓴다. 원소의 위수 $\operatorname{ord}$는 군 $\mathbb{C}^{\times}$에서의 것이고, [[order-of-an-element|원소의 위수]]의 (9)에 의해 부분군 $\mu_n$에서 따져도 같다.

[[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (2)의 (ii)에 의해 $g$에 $g^{\iota}$를 대응시키는 함수 $\mathbb{Q}[X] \to Q[X]$는 환 동형사상이고, 모닉, 차수, 나누어떨어짐, 기약을 보존하고 되돌린다. 이 함수는 [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $X$를 $X$로, 상수 $1$을 $\iota(1) = 1$로 보내므로 $X^n - 1$을 $X^n - 1$로 보낸다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (9)).

**1단계: 최소다항식과 정수 계수.** $\omega^n = 1$이므로 $\omega$는 $X^n - 1 \in Q[X]$의 근이고, $X^n - 1 \ne 0$이므로 $Q$ 위에서 대수적이다. $h$를 $\omega$의 $Q$ 위의 최소다항식이라 하자. 대수적 원소와 최소다항식의 (3)의 (i)에 의해 $h$는 모닉이고 $Q$ 위에서 기약이며 $\deg h \ge 1$이고, 그 (4)에 의해 $Q[X]$에서 $X^n - 1 = hk$인 $k \in Q[X]$가 있다. 위의 동형사상으로 $h_0^{\iota} = h$, $k_0^{\iota} = k$인 $h_0, k_0 \in \mathbb{Q}[X]$를 잡으면, $(h_0 k_0)^{\iota} = hk = X^n - 1 = (X^n - 1)^{\iota}$이므로 $\mathbb{Q}[X]$에서 $X^n - 1 = h_0 k_0$이고, $h_0$은 모닉이며 $\deg h_0 = \deg h$이다. $\mathbb{Q}$는 체이므로 정역이고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $X^n - 1$의 최고차계수 $1$은 $h_0$과 $k_0$의 최고차계수의 곱이므로 $k_0$도 모닉이다.

$X^n - 1 \in \mathbb{Z}[X]$이고 $h_0, k_0 \ne 0$이므로 [[gauss-lemma|가우스 보조정리]]의 (1)에 의해 $u h_0 \in \mathbb{Z}[X]$이고 $u^{-1} k_0 \in \mathbb{Z}[X]$인 $0$이 아닌 유리수 $u$가 있다. [[polynomial-ring|다항식환]]의 (3)의 (iii)에 의해 $u h_0$의 $\deg h_0$차 계수는 $u \cdot 1 = u$이고, $u^{-1} k_0$의 $\deg k_0$차 계수는 $u^{-1}$이다. 이 둘은 $\mathbb{Z}[X]$의 원소의 계수이므로(유리수체의 (4)) $u$와 $u^{-1}$은 정수이다. $u \cdot u^{-1} = 1$이므로 $u$는 환 $\mathbb{Z}$의 가역원이고, 가역원과 체의 (2)의 (i)에 의해 $u = 1$이거나 $u = -1$이다. 어느 경우든 $h_0 = u(u h_0)$, $k_0 = u(u^{-1} k_0)$은 $\mathbb{Z}[X]$에 속한다(유리수체의 (4)). 따라서 $h_0$, $k_0$은 정수 계수의 모닉 다항식이고 $\mathbb{Z}[X]$에서 $X^n - 1 = h_0 k_0$이다.

**2단계: 근의 $p$제곱.** $\zeta \in \mathbb{C}$가 $h$의 근이고 $p$가 $p \nmid n$인 소수이면 $\zeta^p$도 $h$의 근임을 보인다.

대입 준동형의 (2)에 의해 $\zeta^n - 1 = h(\zeta)k(\zeta) = 0$이므로 $\zeta^n = 1$이고, 복소수의 거듭제곱의 (3)의 (i)에 의해 $(\zeta^p)^n = \zeta^{pn} = (\zeta^n)^p = 1^p = 1$이다. 그래서 $0 = (\zeta^p)^n - 1 = h(\zeta^p)\,k(\zeta^p)$이다. $h(\zeta^p) \ne 0$이라고 하자. $\mathbb{C}$는 정역이므로 $k(\zeta^p) = 0$이다.

$m = k_0(X^p) \in \mathbb{Z}[X]$로 둔다. [[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수를 갖지 않는다]]의 (1)의 (i)에 의해 $m$은 $k_0$의 계수와 $X^{pj}$들로 쓴 합이므로, 유리수체의 (4)에 의해 $m$을 $\mathbb{Z}[X]$, $\mathbb{Q}[X]$, $\mathbb{R}[X]$ 어디서 계산해도 같다. 같은 항목의 (1)의 (iv)를 $1$을 $1$로 보내는 환 준동형 $\iota : \mathbb{R} \to \mathbb{C}$와 $k_0 \in \mathbb{R}[X]$에 쓰면 $m^{\iota} = k_0^{\iota}(X^p) = k(X^p)$이고, 그 (1)의 (iii)에 의해 $m^{\iota}(\zeta) = k(\zeta^p) = 0$이다. 복소수 안의 분해체의 (2)의 (i)에 의해 $m^{\iota} \in Q[X]$이다.

$h$는 $Q$ 위의 모닉 기약 다항식이고 $\zeta$는 그 근이므로, 대수적 원소와 최소다항식의 (5)에 의해 $h$는 $\zeta$의 $Q$ 위의 최소다항식이고, 그 (4)에 의해 $Q[X]$에서 $h \mid m^{\iota}$이다. 위의 동형사상으로 $\mathbb{Q}[X]$에서 $h_0 \mid m$이다. $h_0 \in \mathbb{Z}[X]$는 모닉이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (5)를 $R = \mathbb{Q}$, $R_0 = \mathbb{Z}$에 쓰면 $\mathbb{Z}[X]$에서 $h_0 \mid m$이다.

이제 계수를 법 $p$로 줄인다. $\rho : \mathbb{Z} \to \mathbb{Z}_p$를 대입 준동형의 (10)의 환 준동형이라 하고 $\bar h = h_0^{\rho}$, $\bar k = k_0^{\rho}$로 둔다. 대입 준동형의 (3)에 의해 $\rho$의 계수 사상은 $1$을 $1$로 보내는 환 준동형 $\mathbb{Z}[X] \to \mathbb{Z}_p[X]$이고 $X$를 $X$로 보내므로, $\mathbb{Z}_p[X]$에서 $X^n - 1 = \bar h \bar k$이고, 그 (3)의 (iii)에 의해 $\bar h \mid m^{\rho}$이다. 법 $p$에서 $X^n - 1$의 (1)의 (iv)와 (2)에 의해 $m^{\rho} = \bar k(X^p) = \bar k^p$이다. 대입 준동형의 (3)의 (i)에 의해 $\bar h$는 $h_0$과 차수가 같은 모닉 다항식이므로 $\deg \bar h \ge 1$이다.

[[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_p$는 체이므로, [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (1)에 의해 $q \mid \bar h$인 모닉 기약 다항식 $q \in \mathbb{Z}_p[X]$가 있다. 다항식환의 (6)의 (ii)에 의해 $q \mid \bar k^p$이다. $\bar k^p$는 모든 항이 $\bar k$인 길이 $p$인 열의 곱이므로 [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (5)에 의해 $q \mid \bar k$이다. $\bar h = q a$, $\bar k = q b$로 쓰면 $X^n - 1 = q^2 (ab)$이므로 $\mathbb{Z}_p[X]$에서 $q^2 \mid X^n - 1$이다. $q$는 영다항식이 아니고 $\deg q \ge 1$이며 $p \nmid n$이므로, 이것은 법 $p$에서 $X^n - 1$의 (3)에 모순이다. 따라서 $h(\zeta^p) = 0$이다.

**3단계: $n$과 서로소인 지수.** $a$가 자연수이고 $\gcd(a, n) = 1$이면 $h(\omega^a) = 0$임을 보인다. $a = 1$이면 $h(\omega) = 0$이다(대수적 원소와 최소다항식의 (3)의 (i)). $a \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 소수 $p_1, \dots, p_\ell$($\ell \ge 1$)이 있어 $a = p_1 \cdots p_\ell$이다. 각 $p_j$는 $a$를 나눈다: 가환환의 유한 곱의 (10)의 (i)에 의해 이 곱은 환 $\mathbb{Z}$에서의 열의 곱이고, [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (3)에 의해 각 항은 그 곱을 나눈다. $p_j \mid n$이면 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1에 의해 $p_j \mid \gcd(a, n) = 1$이 되어, [[prime-number|소수]]의 정의 뒤 문장에 의해 $1 \le p_j \le 1$, 곧 $p_j = 1$이다. $1$은 소수가 아니므로 모순이다. 따라서 모든 $j$에서 $p_j \nmid n$이다.

$0 \le j \le \ell$에서 $b_j = p_1 \cdots p_j$($b_0 = 1$)로 두고, $j$에 대한 귀납으로 $h(\omega^{b_j}) = 0$을 보인다. $j = 0$이면 $\omega^{1} = \omega$이다. $j < \ell$에서 성립하면, [[finite-product|유한 곱]]의 정의에 의해 $b_{j+1} = b_j p_{j+1}$이고 복소수의 거듭제곱의 (3)의 (i)에 의해 $\omega^{b_{j+1}} = (\omega^{b_j})^{p_{j+1}}$이므로, 2단계를 $\zeta = \omega^{b_j}$, $p = p_{j+1}$에 쓰면 $h(\omega^{b_{j+1}}) = 0$이다. $b_\ell = a$이므로 $h(\omega^a) = 0$이다.

**4단계: $h$의 근은 정확히 원시 $n$제곱근이다.** $R_h = \{z \in \mathbb{C} : h(z) = 0\}$이라 하자. $\zeta \in \mu_n^{\mathrm{prim}}$이면 1 의 n제곱근의 (4)에 의해 $\zeta = \omega^a$이고 $1 \le a \le n$, $\gcd(a, n) = 1$인 정수 $a$가 있으므로 3단계에 의해 $\zeta \in R_h$이다.

거꾸로 $z \in R_h$이라 하자. 2단계의 첫 문장처럼 $z^n = 1$이므로 $z \in \mu_n$이고 $z \ne 0$이다. $\mu_n$은 유한군이므로(1 의 n제곱근의 (1), (2)) 원소의 위수의 (6)에 의해 $d = \operatorname{ord}(z)$는 자연수이고, $z^n = 1$이므로 그 (2)에 의해 $d \mid n$이다. $z^d = 1$이므로 $z$는 $X^d - 1 \in Q[X]$의 근이다. 대수적 원소와 최소다항식의 (5)에 의해 $h$는 $z$의 $Q$ 위의 최소다항식이고, 그 (4)에 의해 $X^d - 1 = h s$인 $s \in Q[X]$가 있다. $\omega$에서의 값을 보면 $\omega^d - 1 = h(\omega)s(\omega) = 0$이고, 1 의 n제곱근의 (2)에 의해 $\operatorname{ord}(\omega) = n$이므로 원소의 위수의 (2)에 의해 $n \mid d$이다. 소수의 정의 뒤 문장에 의해 자연수의 양의 약수는 그 수 이하이므로 $d \le n$이고 $n \le d$, 곧 $d = n$이다. 원분다항식의 (1)에 의해 $z \in \mu_n^{\mathrm{prim}}$이다. 따라서 $R_h = \mu_n^{\mathrm{prim}}$이다.

**5단계: $h = \Phi_n$.** $d_0 = \deg h$라 하자. 복소수 안의 분해체의 (3)의 (i)을 $F = Q$와 모닉 $h$에 쓰면 복소수의 열 $c_1, \dots, c_{d_0}$이 있어 $\mathbb{C}[X]$에서 $h = (X - c_1) \cdots (X - c_{d_0})$이고 $R_h = \{c_1, \dots, c_{d_0}\}$이며, $h$가 $Q$ 위에서 기약이므로 그 (3)의 (iv)에 의해 $|R_h| = d_0$이다. $k$에서의 값이 $c_k$인 함수 $\{1, \dots, d_0\} \to R_h$는 전사이고 정의역과 공역의 원소의 개수가 같으므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 전단사, 곧 $R_h$의 나열이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 정의에 의해 $h = \prod_{z \in R_h}(X - z) = \prod_{z \in \mu_n^{\mathrm{prim}}}(X - z) = \Phi_n$이다.

**1의 증명.** 5단계에 의해 $\Phi_n = h \in Q[X]$이고, $h$는 $Q$ 위에서 기약이다. $\zeta \in \mu_n^{\mathrm{prim}}$이면 원분다항식의 (3)에 의해 $\zeta$는 $\Phi_n$의 근이므로, 대수적 원소와 최소다항식의 (5)에 의해 $\zeta$는 $Q$ 위에서 대수적이고 그 최소다항식은 $\Phi_n$이다. 1 의 n제곱근의 (2)에 의해 $\mu_n = \langle \omega \rangle$이므로 $\omega \in \mu_n^{\mathrm{prim}}$이다.

**2의 증명.** 1단계의 $h_0$은 정수 계수의 모닉 다항식이고 $h_0^{\iota} = h = \Phi_n$이며, $\mathbb{Z}[X]$에서 $X^n - 1 = h_0 k_0$이다. 계수의 식은 복소수 안의 분해체의 (2)의 (i)이다. $g, g' \in \mathbb{Z}[X]$가 $g^{\iota} = g'^{\iota} = \Phi_n$이면, 둘을 $\mathbb{Q}[X]$의 원소로 보아 위의 동형사상이 단사이므로 $g = g'$이다. $h_0^{\iota} = \Phi_n$이 $Q$ 위에서 기약이므로 복소수 안의 분해체의 (2)의 (ii)에 의해 $h_0$은 $\mathbb{Q}$ 위에서 기약이다.

**3의 증명.** $\zeta \in \mu_n^{\mathrm{prim}}$이라 하고 $K = Q(\zeta)$로 쓰자. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K$는 $\mathbb{C}$의 부분체이고 $\zeta \in K$이며, $\zeta \ne 0$이다. 부분체의 (3)의 (ii)에 의해 $K^{\times} = K - \{0\}$은 $\mathbb{C}^{\times}$의 부분군이고 $\zeta \in K^{\times}$이므로, [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\mathbb{C}^{\times}$에서의 $\langle \zeta \rangle$는 $K^{\times}$에 포함된다. $\zeta$는 $\mu_n$의 생성원이고 [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 $\mu_n$에서의 거듭제곱은 $\mathbb{C}^{\times}$에서의 것과 같으므로 $\mu_n = \langle \zeta \rangle \subseteq K$이다. 이것을 $\zeta = \omega$에 쓰면 $\mu_n \subseteq Q(\omega)$이다.

특히 $\omega \in Q(\zeta)$이고, 같은 논법을 $\omega$에 쓰면 $\zeta \in Q(\omega)$이다. 단순 대수적 확대의 (1)의 가장 작다는 성질에 의해 $Q(\omega) \subseteq Q(\zeta)$이고 $Q(\zeta) \subseteq Q(\omega)$이므로 $Q(\zeta) = Q(\omega)$이다. 단순 대수적 확대의 (3)의 (iii)에 의해 $[Q(\zeta) : Q]$는 $\zeta$의 최소다항식 $\Phi_n$의 차수이고, 원분다항식의 (2)에 의해 그것은 $\varphi(n)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 8 에서 붙인 체의 차수]
$\Phi_8 = X^4 + 1$입니다($X^8 - 1 = (X^4 - 1)(X^4 + 1)$과 원분다항식의 (4)의 (ii)에서 $X^4 - 1 = \Phi_1 \Phi_2 \Phi_4$를 소거해 얻습니다). (1)에 의해 $X^4 + 1$은 $\iota(\mathbb{Q})$ 위에서 기약이고 $\omega_8$의 최소다항식이며, (3)에 의해 $[\iota(\mathbb{Q})(\omega_8) : \iota(\mathbb{Q})] = \varphi(8) = 4$입니다. 원시 $8$제곱근 $\omega_8, \omega_8^3, \omega_8^5, \omega_8^7$ 가운데 어느 것을 붙여도 같은 체입니다. 그 체는 $\mu_8$을 포함하므로 $\omega_8^2 = i$도 들어 있습니다.
:::

:::counterexample[근의 p제곱이 근이라는 것은 p 가 n 을 나누면 성립하지 않는다]
2단계의 가정 $p \nmid n$은 빠질 수 없습니다. $n = 4$, $p = 2$이면 $\Phi_4 = X^2 + 1$의 근 $i$에서 $i^2 = -1$이고, $(-1)^2 + 1 = 2 \ne 0$이므로 $i^2$은 $\Phi_4$의 근이 아닙니다. 실제로 $-1$의 위수는 $2$라서 원시 $4$제곱근이 아닙니다. 증명에서 이 경우가 막히는 곳은 법 $2$로 줄인 $X^4 - 1 = (X + 1)^4$가 제곱 인수를 갖는다는 것입니다.
:::

## 역사와 맥락

소수 $p$에서 $\Phi_p$의 기약성은 $\Phi_p(X + 1)$에 아이젠슈타인 판정법을 쓰는 짧은 증명이 잘 알려져 있습니다([[eisenstein-criterion|아이젠슈타인 판정법]]). 일반 $n$에서는 이 항목의 증명처럼 최소다항식을 법 $p$로 줄여 근의 $p$제곱을 따라가는 논법이 흔히 쓰입니다. 형식 증명 라이브러리 mathlib 도 같은 논법으로 원분다항식의 기약성을 증명합니다. (3)은 원시 $n$제곱근을 붙인 체(원분체)의 차수가 $\varphi(n)$이라는 것이고, 원분체의 갈루아 군과 정다각형의 작도 가능성을 따지는 데 쓰입니다.

## 확인 질문

:::check[$\Phi_6 = X^2 - X + 1$에 대응하는 정수 계수 다항식은 무엇이고, 그것은 $\mathbb{Q}$ 위에서 기약인가?]
계수 $1, -1, 1$은 정수이므로 정수 계수 다항식 $X^2 - X + 1 \in \mathbb{Z}[X]$를 $\iota$로 옮기면 $\Phi_6$입니다. (2)에 의해 그런 모닉 정수 계수 다항식은 이것 하나이고, $\mathbb{Q}$ 위에서 기약입니다. 차수가 $2$이므로 유리근이 없다는 것으로도 확인할 수 있습니다(판별식 $1 - 4 = -3 < 0$이라 실근도 없습니다).
:::

:::check[$\omega_{12}$를 붙인 체 $\iota(\mathbb{Q})(\omega_{12})$의 $\iota(\mathbb{Q})$ 위의 차수는?]
(3)에 의해 $\varphi(12)$이고, $1 \le k \le 12$에서 $\gcd(k, 12) = 1$인 $k$는 $1, 5, 7, 11$이므로 차수는 $4$입니다.
:::

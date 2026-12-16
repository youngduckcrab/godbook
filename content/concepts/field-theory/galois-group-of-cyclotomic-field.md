---
title: 원분체의 갈루아 군
title_en: Galois Group of a Cyclotomic Field
aliases: [원분체의 갈루아 군은 단원군과 동형이다, Gal(ℚ(ζₙ)/ℚ) ≅ (ℤ/nℤ)ˣ, Galois group of the nth cyclotomic field, Galois group of x^n - 1 over Q]
kind: theorem
field: field-theory
msc: ["11R18", "12F10"]
level: undergrad
summary: "n번째 원분체 E = ι(ℚ)(ωₙ) 의 ι(ℚ) 위의 자기동형군 G 는 법 n 의 단원군 U(n) 과 동형이다. 동형사상은 σ(ωₙ) = ωₙᵃ 인 σ 에 [a] 를 대응시키는 것이고, gcd(a, n) = 1 인 정수 a 마다 ωₙ 을 ωₙᵃ 으로 보내는 자기동형 σₐ 가 정확히 하나 있으며 σₐσ_b = σ_{ab} 이다. G 는 위수 φ(n) 인 아벨군이고 Xⁿ − 1 과 원분다항식 Φₙ 의 갈루아 군이며, 원시 n제곱근 둘마다 하나를 다른 하나로 보내는 원소가 정확히 하나 있다. 갈루아 이론의 기본정리로 중간체는 U(n) 의 부분군과 일대일로 대응하고, 켤레는 σ_{n−1} 이며 그 고정체는 ι(ℚ)(ωₙ + ωₙ⁻¹) 이다."
requires: [divisibility, prime-number, finite-extension-is-algebraic, greatest-common-divisor, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, group, subgroup, power-in-a-group, order-of-an-element, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, lagrange-theorem, ring, field, subfield, extension-field, tower-law, polynomial-ring, degree-of-a-polynomial, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, splitting-field, separable-polynomial, automorphism-group-of-extension, fixed-field, order-of-galois-group, fundamental-theorem-of-galois-theory, complex-number, complex-field, complex-conjugate, power-of-a-complex-number, unit-circle-parametrization, roots-of-unity, splitting-fields-in-complex-numbers, galois-groups-of-roots-of-unity-and-radicals, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible, cyclotomic-field, automorphisms-of-cyclotomic-field-into-units]
proof: full
sources:
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/NumberTheory/Cyclotomic/Gal.lean 의 autEquivPow (Gal.lean:75–110), autEquivPow_apply_of_pow_eq_one (120–123), galCyclotomicEquivUnitsZMod (165–171), galXPowEquivUnitsZMod (173–179)"
    checked: original
    note: "autEquivPow(75–110)는 n번째 원분다항식이 밑체 K 위에서 기약이면 원분 확대의 갈루아 군 Gal(L/K) 이 (ZMod n)ˣ 와 곱셈에 대해 동형(≃*)이라는 것이고, 그 설명은 자기동형 f 를 'f μ = μ ^ k for any root of unity μ' 인 k 로 보낸다고 한다. 이 항목의 (1)과 (2)의 (i)이 이것을 K = ℚ 에 쓴 것이다. 역함수는 두 원시근의 최소다항식이 같으므로 한 원시근을 다른 원시근으로 보내는 동형(equivOfMinpoly)이 있다는 것으로 만든다. 이 항목은 역함수를 만들지 않고 |G| = φ(n) = |U(n)| 과 단사로 전사를 얻는다. autEquivPow_apply_of_pow_eq_one(120–123)은 xⁿ = 1 인 모든 x 에서 f x = x^k 라는 것으로, 이 항목의 (2)의 (i)의 σₐ(z) = zᵃ 와 같은 진술이다. galCyclotomicEquivUnitsZMod(165–171)와 galXPowEquivUnitsZMod(173–179)는 같은 동형을 원분다항식과 Xⁿ − 1 의 갈루아 군으로 옮긴 것이고, 이 항목의 (1)의 마지막 문장에 해당한다."
  - ref: leinster-galois-theory
    loc: "7.1절, Example 7.1.13 (pp.102–103), Example 7.1.16 (p.105); 9.1절, Lemma 9.1.6 (p.131); 6.3절, Exercise 6.3.4 (p.92), Examples 6.3.6 (iii) (p.93); 1.2절, Example 1.2.7 (pp.10–11); 1.1절, Example 1.1.8 (p.8)"
    checked: original
    note: "Example 7.1.13(pp.102–103)은 소수 p 와 f(t) = 1 + t + ⋯ + t^{p−1} 에서, f 가 기약이므로 Corollary 7.1.11 에 의해 i ∈ {1, …, p − 1} 마다 φ(ω) = ωⁱ 인 φ ∈ Gal_Q(f) 가 있고, SF_Q(f) = Q(ω) 이므로 그런 φᵢ 는 정확히 하나이며 Gal_Q(f) = {φ₁, …, φ_{p−1}} 이라고 한다. 또 Gal_Q(f) 가 위수 p − 1 인 순환군 C_{p−1} 과 동형이라는 것은 Workshop 4 의 13번 문제로 미룬다. 이 항목의 (2)는 같은 진술을 일반 n 에서 한 것이고, 출처가 기약성에서 곧바로 원소를 얻는 것과 달리 이 항목은 원소의 개수로 얻는다. Example 7.1.16(p.105)은 ω = e^{2πi/3} 에서 Gal(Q(ω) : Q) ≅ C₂ 를 Example 7.1.13 으로 얻으며, (1)을 n = 3 에 쓴 것과 같다. Example 1.1.8(p.8)은 소수 p 와 ω = e^{2πi/p} 에서 ω, ω², …, ω^{p−1} 이 모두 서로 켤레라고 하고, (3)을 n = p 에 쓴 것과 같은 내용이다. 예시 'n = 5 의 갈루아 군은 σ₂ 가 생성하는 순환군이다' 는 Example 1.2.7(pp.10–11)이 f(t) = t⁴ + t³ + t² + t + 1 의 근 ω, ω², ω³, ω⁴ 의 치환으로 Gal(f) 가 1 을 2 로, 2 를 4 로, 3 을 1 로, 4 를 3 으로 보내는 치환이 생성하는 C₄ 라고 하는 것과 같은 대상이고, 그 치환이 ω 를 ω² 으로 보내는 σ₂ 이다. Lemma 9.1.6(p.131)의 Gal_Q(tⁿ − 1) 이 아벨군이라는 것은 이 항목의 (1)에도 들어 있다. (5)의 켤레는 Examples 6.3.6 (iii)(p.93)이 복소 켤레를 분해체로 제한한 자기동형 κ 이고, Exercise 6.3.4(p.92)의 Gal(Q(e^{2πi/3}) : Q) = {id, κ} 는 (1)과 (5)를 n = 3 에 쓴 것과 같다."
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Example 23.11 (p.296); 23.5절 Exercises, 연습문제 20 (p.309); 부록 B, 23.5.20 의 힌트 (p.335); 3.2절 Definitions and Examples, Figure 3.12 (p.35); 3.5절 Exercises, 연습문제 6 (p.41); 4.5절 Exercises, 연습문제 1(b) (p.55); 6.3절 Fermat’s and Euler’s Theorems 의 첫 문단 (p.77); 9.1절, Example 9.4 (p.115); 9.4절 Exercises, 연습문제 3 (p.121), 연습문제 32 (p.123)"
    checked: original
    note: "Example 23.11(p.296)은 ω = cos(2π/5) + i sin(2π/5) 에서 Q(ω) 의 자기동형 σᵢ(ω) = ωⁱ(i = 1, …, 4)를 들고 'G(Q(ω)/Q) ≅ Z4 since ω is a generator' 라고 한다. 출처가 생성원이라 적는 ω 는 자기동형이 아니라 체의 원소이고, 이 군을 생성하는 원소의 하나는 σ₂ 이다(σ₂(ω) = ω² 이고 이 항목의 (2)의 (ii)에 의해 σ₂ 의 거듭제곱은 σ₂, σ₄, σ₈ = σ₃, σ₁₆ = σ₁ 이다). 이 항목의 (1)을 n = 5 에 쓰면 G ≅ U(5) 이다. 연습문제 23.5.20(p.309)은 Φ_p 의 근 ω 에서 (a) ω, ω², …, ω^{p−1} 이 Φ_p 의 서로 다른 근임을 보이고 (b) G(Q(ω)/Q) 가 위수 p − 1 인 아벨군임을 보이며 (c) 그 고정체가 Q 임을 보이라고 한다. (b)는 이 항목의 (1)을 n = p 에 쓴 것이고, (c)는 (4)에서 부분군 U(p) 전체에 대응하는 중간체가 ι(ℚ) 라는 것과 같다. 부록 B 의 힌트(p.335)는 (b)에서 'Show that ϕ2 generates G(Q(ω)/Q)' 라고 적는다(p = 7 이면 2³ ≡ 1 (mod 7) 이므로 φ₂ 의 위수는 3 이고 위수 6 인 군을 생성하지 않는다). 예시 'n = 5 의 갈루아 군은 σ₂ 가 생성하는 순환군이다' 는 그것을 p = 5 에 쓴 것과 같다. 같은 예시가 쓰는 U(5) 가 위수 4 인 순환군이라는 것은 9.4절 연습문제 32(p.123)의 'Prove U(5) ≅ Z4' 와 같다. 예시 'n = 8 의 갈루아 군은 순환군이 아니다' 의 U(8) 이 순환군이 아니라는 것은 4.5절 연습문제 1(b)(p.55, 'U(8) is cyclic' 의 참거짓)와 9.4절 연습문제 3(p.121, 'U(8) ≅ Z4' 의 참거짓)이 묻는 것이고, U(8) 의 곱셈표는 Figure 3.12(p.35)에 있다. 첫째 확인 질문의 U(12) = {1, 5, 7, 11} 은 Example 9.4(p.115)가 U(8) ≅ U(12) 를 보이며 적는 집합이고, 6.3절 첫 문단(p.77)은 |U(12)| = ϕ(12) = 4 를 예로 들며, 3.5절 연습문제 6(p.41)은 U(12) 의 곱셈표를 만들라고 한다. 그 곱셈표에서 [5]² = [7]² = [11]² = [1] 이 보이며, 이것이 같은 확인 질문의 답에 쓰는 계산이다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, January 2014 절의 Section II: Field Theory 소절, Problem 6, source/main.ptx:31034–31066"
    checked: original
    note: "문제는 원시 25제곱근 ω 에서 [Q(ω) : Q] 와 Gal(Q(ω)/Q) 의 생성원을 구하고 Q(ω) 의 부분체 격자를 그리라고 한다. 이 항목의 (1)을 n = 25 에 쓰면 차수는 φ(25) = 20 이고 갈루아 군은 U(25) 와 동형이며, (4)가 부분체를 U(25) 의 부분군으로 센다. 풀이는 ω 가 x²⁴ + x²³ + ⋯ + x + 1 의 근이라는 것과 가우스 보조정리의 동치를 적은 데서 끝난다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson·Macdonald 의 오류 대조, η 의 최소다항식과 n = 8 의 부분군 다시 셈, n ≤ 2 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$n$번째 원분체와 "$E$로 제한한 켤레"는 [[cyclotomic-field|원분체]]의 것이고, $\theta_n$은 [[automorphisms-of-cyclotomic-field-into-units|1 의 n제곱근을 붙인 체의 자기동형과 단원군]]의 것이다. $\mu_n$, $\omega_n$은 [[roots-of-unity|1 의 n제곱근]], $\mu_n^{\mathrm{prim}}$과 $\Phi_n$은 [[cyclotomic-polynomial|원분다항식]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이다. $\mathbb{Z}_n$, $[a]$, $U(n)$은 [[integers-modulo-n|법 n의 정수]]와 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. $\operatorname{Aut}(E/F)$, 그 곱(합성), $i_E$와 다항식의 갈루아 군은 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이고, 고정체 $E^H$는 [[fixed-field|고정체]], 중간체는 [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 것이며, 갈루아 이론의 기본정리의 설정은 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 것이다. 동형 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

아래에서 $n$은 자연수이고, $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$($n$번째 원분체), $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$이며, $\theta_n : G \to U(n)$은 1 의 n제곱근을 붙인 체의 자기동형과 단원군의 (1)을 $F = \iota(\mathbb{Q})$에 쓴 것이다.

1. (단원군과의 동형) $\theta_n : G \to U(n)$은 군의 동형사상이다. 따라서 $G \cong U(n)$이고, $G$는 위수 $\varphi(n) = [E : \iota(\mathbb{Q})]$인 아벨군이다. $G$는 $E$를 분해체로 하는 $X^n - 1$의 $\iota(\mathbb{Q})$ 위의 갈루아 군이자, $E$를 분해체로 하는 $\Phi_n$의 $\iota(\mathbb{Q})$ 위의 갈루아 군이다.
2. (원소 $\sigma_a$) $a$가 $\gcd(a, n) = 1$인 정수이면 $\sigma(\omega) = \omega^a$인 $\sigma \in G$가 정확히 하나 있다. 이것을 $\sigma_a$로 쓴다.
   - (i) $\theta_n(\sigma_a) = [a]$이고, 모든 $z \in \mu_n$에서 $\sigma_a(z) = z^a$이다.
   - (ii) $\gcd(a, n) = \gcd(b, n) = 1$인 정수 $a$, $b$에 대하여, $\sigma_a = \sigma_b$인 것은 정확히 $[a] = [b]$일 때이다. 또 $\sigma_a \sigma_b = \sigma_{ab}$이고 $\sigma_1 = i_E$이다.
   - (iii) $G = \{\sigma_a : a \in \mathbb{Z},\ 1 \le a \le n,\ \gcd(a, n) = 1\}$이고, 여기 적은 $\varphi(n)$개의 $\sigma_a$는 서로 다르다.
3. (원시근 사이를 옮기기) $\zeta, \zeta' \in \mu_n^{\mathrm{prim}}$이면 $\sigma(\zeta) = \zeta'$인 $\sigma \in G$가 정확히 하나 있다.
4. (기본정리의 설정과 부분군의 대응) $E$, $F = \iota(\mathbb{Q})$와 $f = X^n - 1$, 그리고 $E$, $F = \iota(\mathbb{Q})$와 $f = \Phi_n$은 각각 갈루아 이론의 기본정리의 설정을 만족한다. 따라서 $K$가 중간체(곧 $\iota(\mathbb{Q}) \subseteq K$인 $E$의 부분체)이면 $\theta_n(\operatorname{Aut}(E/K))$는 $U(n)$의 부분군이고 다음이 성립한다.
   - (i) 각 중간체 $K$에 $\theta_n(\operatorname{Aut}(E/K))$를 대응시키는 함수는 중간체 전체의 집합에서 $U(n)$의 부분군 전체의 집합으로 가는 전단사이다. 그 역함수는 $U(n)$의 부분군 $S$에, $[a] \in S$인 모든 정수 $a$에서 $\sigma_a(z) = z$인 $z \in E$ 전체의 집합을 대응시킨다. 여기서 $[a] \in U(n)$이므로 $\gcd(a, n) = 1$이다.
   - (ii) 중간체 $K$, $L$에 대하여 $K \subseteq L$인 것은 정확히 $\theta_n(\operatorname{Aut}(E/L)) \subseteq \theta_n(\operatorname{Aut}(E/K))$일 때이다.
   - (iii) 중간체 $K$에 대하여 $[K : \iota(\mathbb{Q})] \cdot |\theta_n(\operatorname{Aut}(E/K))| = \varphi(n)$이다.
5. (켤레와 실수 부분) $E$로 제한한 켤레는 $\sigma_{n-1}$이다.
   - (i) $n \le 2$이면 $\sigma_{n-1} = i_E$이다.
   - (ii) $n \ge 3$이면 $\sigma_{n-1} \ne i_E$이고, $\{i_E, \sigma_{n-1}\}$은 $G$의 부분군이다. 그 고정체 $\{z \in E : \overline{z} = z\}$는 중간체이고, $[E : \{z \in E : \overline{z} = z\}] = 2$, $2\,[\{z \in E : \overline{z} = z\} : \iota(\mathbb{Q})] = \varphi(n)$이며, $\{z \in E : \overline{z} = z\} = \iota(\mathbb{Q})(\omega + \omega^{-1})$이다. 특히 $\varphi(n)$은 짝수이다.
:::

:::english
The $n$th cyclotomic field and the "conjugation restricted to $E$" are as in the entry on cyclotomic fields, and $\theta_n$ is as in the entry on automorphisms of fields generated by $n$th roots of unity. Below, $n$ is a natural number, $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$, and $\theta_n : G \to U(n)$ is the map of item (1) of that entry for $F = \iota(\mathbb{Q})$.

1. (Isomorphism with the units) $\theta_n : G \to U(n)$ is a group isomorphism. Hence $G \cong U(n)$, and $G$ is an abelian group of order $\varphi(n) = [E : \iota(\mathbb{Q})]$. $G$ is the Galois group over $\iota(\mathbb{Q})$ of $X^n - 1$, and also of $\Phi_n$, with splitting field $E$.
2. (The elements $\sigma_a$) For each integer $a$ with $\gcd(a, n) = 1$ there is exactly one $\sigma \in G$ with $\sigma(\omega) = \omega^a$; it is denoted $\sigma_a$.
   - (i) $\theta_n(\sigma_a) = [a]$, and $\sigma_a(z) = z^a$ for every $z \in \mu_n$.
   - (ii) For integers $a$, $b$ coprime to $n$, $\sigma_a = \sigma_b$ exactly when $[a] = [b]$. Moreover $\sigma_a\sigma_b = \sigma_{ab}$ and $\sigma_1 = i_E$.
   - (iii) $G = \{\sigma_a : 1 \le a \le n,\ \gcd(a, n) = 1\}$, and these $\varphi(n)$ elements are distinct.
3. (Moving between primitive roots) For $\zeta, \zeta' \in \mu_n^{\mathrm{prim}}$ there is exactly one $\sigma \in G$ with $\sigma(\zeta) = \zeta'$.
4. (Setting of the fundamental theorem and the correspondence of subgroups) $E$ with $F = \iota(\mathbb{Q})$ and $f = X^n - 1$, and also with $f = \Phi_n$, satisfies the setting of the fundamental theorem of Galois theory. Hence for each intermediate field $K$, $\theta_n(\operatorname{Aut}(E/K))$ is a subgroup of $U(n)$, and:
   - (i) the map sending $K$ to $\theta_n(\operatorname{Aut}(E/K))$ is a bijection from the set of intermediate fields onto the set of subgroups of $U(n)$, whose inverse sends a subgroup $S$ to $\{z \in E : \sigma_a(z) = z \text{ for all integers } a \text{ with } [a] \in S\}$;
   - (ii) $K \subseteq L$ exactly when $\theta_n(\operatorname{Aut}(E/L)) \subseteq \theta_n(\operatorname{Aut}(E/K))$;
   - (iii) $[K : \iota(\mathbb{Q})] \cdot |\theta_n(\operatorname{Aut}(E/K))| = \varphi(n)$.
5. (Conjugation and the real part) The conjugation restricted to $E$ equals $\sigma_{n-1}$.
   - (i) If $n \le 2$, then $\sigma_{n-1} = i_E$.
   - (ii) If $n \ge 3$, then $\sigma_{n-1} \ne i_E$ and $\{i_E, \sigma_{n-1}\}$ is a subgroup of $G$. Its fixed field $\{z \in E : \overline{z} = z\}$ is an intermediate field with $[E : \{z \in E : \overline{z} = z\}] = 2$ and $2\,[\{z \in E : \overline{z} = z\} : \iota(\mathbb{Q})] = \varphi(n)$, and it equals $\iota(\mathbb{Q})(\omega + \omega^{-1})$. In particular $\varphi(n)$ is even.
:::

## 직관

[[automorphisms-of-cyclotomic-field-into-units|앞 항목]]에서 자기동형마다 동치류 $[a] \in U(n)$을 대응시키는 단사 준동형 $\theta_n$을 만들었습니다. 남은 질문은 "$\gcd(a, n) = 1$인 모든 $a$에 대해 $\omega$를 $\omega^a$로 보내는 자기동형이 실제로 있는가"입니다. 밑체가 클 때는 없을 수도 있었습니다.

밑체가 $\iota(\mathbb{Q})$이면 답은 "있다"이고, 까닭은 셈입니다. 갈루아 군의 위수는 분해체의 차수와 같고, 원분다항식의 기약성 덕분에 그 차수는 $\varphi(n)$입니다. $U(n)$도 원소가 $\varphi(n)$개이므로, 단사인 $\theta_n$은 원소 수가 같은 두 유한집합 사이의 함수라서 전사입니다. 그래서 $G$와 $U(n)$은 같은 군이고, 원분체의 중간체는 $U(n)$의 부분군으로 모두 셀 수 있습니다.

켤레는 $\omega$를 $\omega^{-1} = \omega^{n-1}$로 보내므로 $\sigma_{n-1}$, 곧 $U(n)$의 $[-1]$입니다. 그 고정체는 원분체 안의 실수 전체입니다. $n \ge 3$이면 켤레가 항등함수가 아니라서 $\{i_E, \sigma_{n-1}\}$의 원소가 $2$개이므로 고정체의 차수는 원분체의 절반이고, $n \le 2$이면 원분체 자신이 $\iota(\mathbb{Q})$입니다.

## 증명

:::idea
$|G| = [E : \iota(\mathbb{Q})] = \varphi(n) = |U(n)|$이고 $\theta_n$이 단사이므로 상은 $U(n)$과 원소 수가 같은 부분집합, 곧 $U(n)$ 자신이다. 나머지는 이 동형을 원소 $\sigma_a$의 말로 옮기고, 갈루아 이론의 기본정리를 $\theta_n$으로 $U(n)$에 옮긴 것이다. 켤레의 고정체는 지표 $2$인 부분군의 고정체이고, $\omega$가 $\omega + \omega^{-1}$ 위의 이차식의 근이라는 것과 탑 법칙으로 $\iota(\mathbb{Q})(\omega + \omega^{-1})$과 같음을 본다.
:::

:::hint
$\theta_n(G) \subseteq U(n)$이고 두 집합의 원소의 개수가 같으면 무엇이 따르는가?
:::

:::proof
**쓰는 사실.** $Q = \iota(\mathbb{Q})$로 쓴다. [[cyclotomic-field|원분체]]의 (1)의 (i), (ii)에 의해 $E$는 $Q$ 위에서 $X^n - 1$의 분해체이자 $\Phi_n$의 분해체이고, 두 다항식의 $Q$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다. $X^n - 1$은 차수 $n \ge 1$이고 $\Phi_n$은 차수 $\varphi(n) \ge 1$이다(원분체의 (1)의 (ii)). 원분체의 (2)에 의해 $[E : Q] = \varphi(n)$이다. 1 의 n제곱근을 붙인 체의 자기동형과 단원군을 $F = Q$에 쓴 것을 "앞 항목"이라 부른다. 앞 항목의 쓰는 사실처럼, 정수 $j$, $k$에서 $\omega^j = \omega^k$인 것은 정확히 $[j] = [k]$일 때이다.

**(1).** 앞 항목의 (3)에 의해 $\varphi(n) = [E : Q] = |\theta_n(G)|$이고, 법 $n$의 단원군의 (5)에 의해 $|U(n)| = \varphi(n)$이다. $\theta_n(G) \subseteq U(n)$이고 두 유한집합의 원소의 개수가 같으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\theta_n(G) = U(n)$, 곧 $\theta_n$은 전사이다. 앞 항목의 (2)에 의해 $\theta_n$은 단사인 군 준동형이므로 전단사인 준동형, 곧 [[group-isomorphism|군의 동형]]의 뜻의 동형사상이다. 법 $n$의 단원군의 (2)에 의해 $U(n)$은 아벨군이므로 군의 동형의 (3)의 (i)에 의해 $G$도 아벨군이고, 위수는 $|G| = |U(n)| = \varphi(n)$이다(같은 (3)의 (iii)). 마지막 문장은 쓰는 사실과 [[automorphism-group-of-extension|확대의 자기동형군]]의 다항식의 갈루아 군의 정의이다.

**(2).** $\gcd(a, n) = 1$이면 법 $n$의 단원군의 (1)에 의해 $[a] \in U(n)$이므로, (1)에 의해 $\theta_n(\sigma) = [a]$인 $\sigma \in G$가 있고 앞 항목의 (1)의 (ii)에 의해 $\sigma(\omega) = \omega^a$이다. $\sigma, \tau \in G$가 $\sigma(\omega) = \omega^a = \tau(\omega)$이면 앞 항목의 (1)의 (ii)에 의해 $\theta_n(\sigma) = [a] = \theta_n(\tau)$이고, 앞 항목의 (2)에 의해 $\sigma = \tau$이다.

(i) $\sigma_a(\omega) = \omega^a$이므로 $\theta_n(\sigma_a) = [a]$이고, 앞 항목의 (4)에 의해 모든 $z \in \mu_n$에서 $\sigma_a(z) = z^a$이다.

(ii) (i)과 앞 항목의 (2)에 의해 $\sigma_a = \sigma_b$인 것은 정확히 $[a] = \theta_n(\sigma_a) = \theta_n(\sigma_b) = [b]$일 때이다. $\gcd(a, n) = \gcd(b, n) = 1$이면 법 $n$의 단원군의 (2)에 의해 $[ab] = [a][b] \in U(n)$이므로 $\gcd(ab, n) = 1$이고 $\sigma_{ab}$가 있다. 앞 항목의 (2)에 의해 $\theta_n(\sigma_a\sigma_b) = [a][b] = [ab] = \theta_n(\sigma_{ab})$이고, $\theta_n$이 단사이므로 $\sigma_a\sigma_b = \sigma_{ab}$이다. $i_E(\omega) = \omega^1$이므로 $\sigma_1 = i_E$이다.

(iii) $\sigma \in G$이면 (1)에 의해 $\theta_n(\sigma) \in U(n)$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\theta_n(\sigma) = [r]$인 정수 $r$($0 \le r \le n - 1$)이 있다. $n \ge 2$이면 $r = 0$일 수 없다($\gcd(0, n) = n \ne 1$). 그래서 $a = r$로 두거나($r \ge 1$), $n = 1$이면 $a = 1$로 두면 $1 \le a \le n$, $[a] = \theta_n(\sigma)$, $\gcd(a, n) = 1$이고(법 $n$의 단원군의 (1)), (ii)와 (i)에 의해 $\sigma = \sigma_a$이다. 거꾸로 적은 $\sigma_a$는 $G$의 원소이다. $1 \le a < b \le n$이면 $0 < b - a < n$이므로 $n \nmid b - a$이고 $[a] \ne [b]$이므로, (ii)에 의해 $\sigma_a \ne \sigma_b$이다. 오일러 피 함수의 정의에 의해 이런 $a$는 $\varphi(n)$개이다.

**(3).** 원분다항식의 (1)에 의해 $\zeta = \omega^k$, $\zeta' = \omega^l$이고 $\gcd(k, n) = \gcd(l, n) = 1$인 정수 $k$, $l$이 있다. 법 $n$의 단원군의 (1)에 의해 $[k], [l] \in U(n)$이고, $U(n)$은 군이므로 $[a] = [l][k]^{-1}$인 $[a] \in U(n)$, 곧 $\gcd(a, n) = 1$인 정수 $a$가 있다. 그러면 $[ka] = [k][a] = [l]$이므로, (2)의 (i)에 의해
$$
\sigma_a(\zeta) = \zeta^a = \omega^{ka} = \omega^l = \zeta'
$$
이다. 유일성: $\sigma, \tau \in G$가 $\sigma(\zeta) = \tau(\zeta) = \zeta'$이고 $\theta_n(\sigma) = [c]$이면, 앞 항목의 (4)의 앞 문장에 의해 $\tau(\zeta) = \sigma(\zeta) = \zeta^c$이고, 그 뒤 문장에 의해 $\theta_n(\tau) = [c] = \theta_n(\sigma)$이다. 앞 항목의 (2)에 의해 $\sigma = \tau$이다.

**(4).** 쓰는 사실에 의해 두 경우 모두 갈루아 이론의 기본정리의 설정이 성립한다. 그 설정의 $\mathcal{G}$를 $G$의 부분군 전체의 집합이라 하자. $H \in \mathcal{G}$이면 군의 동형의 (3)의 (iv)에 의해 $\theta_n(H)$는 $U(n)$의 부분군이고, (1)의 역함수 $\theta_n^{-1}$도 동형사상이므로(군의 동형의 (1)) $U(n)$의 부분군 $S$에서 $\theta_n^{-1}(S) \in \mathcal{G}$이다. $\theta_n$이 전단사이므로 각 $H \in \mathcal{G}$에 $\theta_n(H)$를 대응시키는 함수는 $\mathcal{G}$에서 $U(n)$의 부분군 전체의 집합으로 가는 전단사이고, 그 역함수는 각 부분군 $S$에 $\theta_n^{-1}(S)$를 대응시키며, 두 함수 모두 포함을 지키고 되돌린다.

(i) 기본정리의 (1)에 의해 각 중간체 $K$에 $\operatorname{Aut}(E/K)$를 대응시키는 함수는 중간체 전체의 집합에서 $\mathcal{G}$로 가는 전단사이고, 그 역함수는 각 $H \in \mathcal{G}$에 $E^H$를 대응시킨다. 이것을 위의 전단사와 합성하면 각 중간체 $K$에 $\theta_n(\operatorname{Aut}(E/K))$를 대응시키는 함수가 전단사이고, 그 역함수는 각 부분군 $S$에 $E^{\theta_n^{-1}(S)}$를 대응시킨다. [[fixed-field|고정체]]의 정의에 의해 $E^{\theta_n^{-1}(S)}$는 $\sigma \in \theta_n^{-1}(S)$인 모든 $\sigma$에서 $\sigma(z) = z$인 $z \in E$ 전체이다. $\sigma \in \theta_n^{-1}(S)$인 것은 $\theta_n(\sigma) \in S$인 것이고, (2)에 의해 그것은 정확히 $[a] \in S$인 정수 $a$로 $\sigma = \sigma_a$일 때이므로, 이 집합은 진술에 적은 집합이다.

(ii) 기본정리의 (2)와 위의 전단사가 포함을 지키고 되돌린다는 것을 합친 것이다.

(iii) 기본정리의 (3)에 의해 $|\operatorname{Aut}(E/K)| = [E : K]$이고, 군의 동형의 (3)의 (iv), (iii)에 의해 $|\theta_n(\operatorname{Aut}(E/K))| = |\operatorname{Aut}(E/K)|$이다. [[tower-law|탑 법칙]]의 (3)의 (i)에 의해 $[E : Q] = [E : K][K : Q]$이므로 $\varphi(n) = |\theta_n(\operatorname{Aut}(E/K))| \cdot [K : Q]$이다.

**(5).** 원분체의 (3)의 (i)에 의해 $E$로 제한한 켤레 $c$는 $G$의 원소이고 $c(\omega) = \omega^{n-1}$이다. $\omega^{n-1}$은 $\mu_n$의 원소이고 $\gcd(n - 1, n) = 1$이므로($n - 1$과 $n$의 공약수는 $n - (n - 1) = 1$을 나눈다) (2)에 의해 $c = \sigma_{n-1}$이다.

(i) 원분체의 (3)의 (ii)이다.

(ii) $n \ge 3$이라 하자. 원분체의 (3)의 (iii)에 의해 $c \ne i_E$이다. [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{\overline{z}} = z$이므로 $cc = i_E$이고, 따라서 $H = \{i_E, c\}$는 곱과 역원에 닫혀 있어 $G$의 부분군이며 원소가 $2$개이다. 기본정리의 (1)에 의해 $E^H$는 중간체이고, 고정체의 정의와 $i_E(z) = z$에 의해 $E^H = \{z \in E : \overline{z} = z\}$이다. 기본정리의 (3)에 의해 $[E : E^H] = |H| = 2$이고, 탑 법칙의 (3)의 (i)에 의해 $\varphi(n) = [E : Q] = 2\,[E^H : Q]$이다. 그래서 $\varphi(n)$은 짝수이다.

남은 것은 $E^H = L$이다. 여기서 $s = \omega + \omega^{-1}$, $L = Q(s)$로 둔다. 원분체의 (3)의 (i)에 의해 $\overline{\omega} = \omega^{-1}$이므로 $s = \omega + \overline{\omega}$이고, 켤레복소수의 (1), (2)에 의해 $\overline{s} = \overline{\omega} + \omega = s$이다. $s \in E$이므로 $s \in E^H$이다. $E$는 $Q$의 유한 확대이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $s$는 $Q$ 위에서 대수적이고, $E^H$는 $Q$와 $s$를 포함하는 $\mathbb{C}$의 부분체이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $L \subseteq E^H$이다.

$\omega \cdot \omega^{-1} = 1$이므로 $\omega^2 - s\omega + 1 = \omega^2 - \omega^2 - 1 + 1 = 0$, 곧 $\omega$는 $X^2 - sX + 1 \in L[X]$의 근이다. $\omega \in E$도 $Q$ 위에서, 따라서 $L$ 위에서 대수적이고(같은 (3), [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (7)), 그 (4)에 의해 $\omega$의 $L$ 위의 최소다항식은 차수 $2$인 이 다항식을 나누므로 차수가 $2$ 이하이고, 단순 대수적 확대의 (3)의 (iii)에 의해 $[L(\omega) : L] \le 2$이다. $L(\omega)$는 $Q$와 $\omega$를 포함하는 $E$의 부분체이므로 $E \subseteq L(\omega)$이고, $L \subseteq E$와 $\omega \in E$이므로 $L(\omega) \subseteq E$이다(단순 대수적 확대의 (1)). 따라서 $[E : L] \le 2$이다. 탑 법칙의 (3)의 (i)을 $L \subseteq E^H \subseteq E$에 쓰면 $[E : L] = [E : E^H][E^H : L] = 2\,[E^H : L]$이고 $[E^H : L] \ge 1$이므로 $[E : L] = 2$, $[E^H : L] = 1$이다. [[extension-field|확대체]]의 (2)의 (ii)에 의해 $E^H = L$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 5 의 갈루아 군은 σ₂ 가 생성하는 순환군이다]
$U(5) = \{[1], [2], [3], [4]\}$이므로 (2)의 (iii)에 의해 $G = \{\sigma_1, \sigma_2, \sigma_3, \sigma_4\}$입니다. (2)의 (ii)에 의해 $\sigma_2\sigma_2 = \sigma_4$, $\sigma_2\sigma_4 = \sigma_8 = \sigma_3$, $\sigma_2\sigma_3 = \sigma_6 = \sigma_1$이므로 $\sigma_2$의 거듭제곱이 $G$의 네 원소를 모두 지나고, $G$는 $\sigma_2$가 생성하는 위수 $4$인 순환군입니다. 켤레는 (5)에 의해 $\sigma_4$이고, 그 고정체 $\iota(\mathbb{Q})(\omega_5 + \omega_5^{4})$의 차수는 $\varphi(5)/2 = 2$입니다.
:::

:::example[n = 8 의 갈루아 군은 순환군이 아니다]
$U(8) = \{[1], [3], [5], [7]\}$이고 $3^2 = 9$, $5^2 = 25$, $7^2 = 49$는 모두 법 $8$로 $1$과 합동이므로 $U(8)$의 모든 원소의 제곱은 $[1]$입니다. 그래서 위수가 $4$인 원소가 없고 $U(8)$은 순환군이 아닙니다. (1)에 의해 $8$번째 원분체의 갈루아 군 $G$는 $U(8)$과 동형이므로 군의 동형의 (3)의 (ii)에 의해 $G$도 순환군이 아니고, $\sigma_3, \sigma_5, \sigma_7$은 모두 위수 $2$입니다.
:::

:::counterexample[밑체를 ι(ℚ)(ω₄) 로 키운 n = 8]
(1)의 전사는 원분체의 차수 $\varphi(n)$에서 왔고, 그것은 $\Phi_n$이 $\iota(\mathbb{Q})$ 위에서 기약이라는 데서 왔습니다. 밑체를 $F = \iota(\mathbb{Q})(\omega_4)$로 바꾸고 $n = 8$로 두면, 원분체의 (4)의 (i)에 의해 $\omega_8^2 = \omega_4 \in F$입니다. $\omega_8$은 $X^2 - \omega_4 \in F[X]$의 근이므로 $[F(\omega_8) : F] \le 2$이고, 1 의 n제곱근을 붙인 체의 자기동형과 단원군의 (3)에 의해 $\theta_8$의 상은 원소가 $2$개 이하입니다. 원소가 $4$개인 $U(8)$로의 $\theta_8$은 전사가 아닙니다. 실제로 $F$ 위의 자기동형은 $\omega_4 = \omega_8^2$을 고정해야 하므로 $\sigma(\omega_8) = \omega_8^a$이면 $\omega_8^{2a} = \omega_8^2$, 곧 $[a]$가 $[1]$이나 $[5]$입니다.
:::

## 역사와 맥락

원분체의 갈루아 군이 $U(n)$이라는 것은 가우스가 정다각형의 작도를 연구하며 실질적으로 쓴 사실이고, 갈루아 이론이 정리된 뒤 그 첫 번째 예가 되었습니다. $G$가 아벨군이므로 모든 부분군이 정규부분군이고, 갈루아 이론의 기본정리의 (4)에 의해 원분체의 모든 중간체 $K$는 $G$의 모든 원소 $\sigma$에서 $\sigma(K) = K$를 만족합니다. 크로네커–베버 정리는 거꾸로 $\mathbb{Q}$ 위의 유한 아벨 확대가 모두 어떤 원분체 안에 들어 있다고 말합니다. 이 강의는 그 정리를 다루지 않습니다.

## 확인 질문

:::check[$n = 12$이면 $G$의 원소는 몇 개이고, 각 원소의 위수는 무엇인가?]
$U(12) = \{[1], [5], [7], [11]\}$이므로 $G = \{\sigma_1, \sigma_5, \sigma_7, \sigma_{11}\}$이고 원소는 $4$개입니다. $5^2 = 25$, $7^2 = 49$, $11^2 = 121$은 모두 법 $12$로 $1$과 합동이므로 (2)의 (ii)에 의해 $\sigma_5, \sigma_7, \sigma_{11}$은 위수 $2$이고 $\sigma_1 = i_E$는 위수 $1$입니다.
:::

:::check[$n = 7$이면 $U(7)$의 부분군 $\{[1], [6]\}$에 대응하는 중간체는 무엇이고, 그 차수는?]
$[6] = [7 - 1]$이므로 (5)에 의해 $\sigma_6$은 켤레이고, (4)의 (i)에 의해 대응하는 중간체는 켤레의 고정체 $\iota(\mathbb{Q})(\omega_7 + \omega_7^{-1})$입니다. (4)의 (iii)에 의해 그 차수는 $\varphi(7)/2 = 3$입니다.
:::

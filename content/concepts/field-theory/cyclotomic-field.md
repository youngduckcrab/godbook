---
title: 원분체
title_en: Cyclotomic Field
aliases: [n번째 원분체, 원분 확대, cyclotomic field, nth cyclotomic field]
kind: definition
field: field-theory
msc: ["11R18", "12F05"]
level: undergrad
summary: "자연수 n 에 대하여 유리수를 옮긴 체 ι(ℚ) 에 ωₙ = exp(2πi/n) 을 붙인 ℂ 의 부분체 ι(ℚ)(ωₙ) 을 n번째 원분체라 한다. 이것은 ι(ℚ) 위에서 Xⁿ − 1 의 분해체이자 원분다항식 Φₙ 의 분해체이고, 원시 n제곱근 가운데 어느 것을 붙여도 같은 체이며, 차수는 φ(n) 이다. 켤레를 취해도 닫혀 있고, 켤레가 항등함수인 것은 n ≤ 2 일 때뿐이다. n 을 나누는 d 의 원분체는 n번째 원분체에 들어 있고, n 이 홀수이면 2n번째 원분체는 n번째 원분체와 같다."
requires: [divisibility, prime-number, euler-phi-function, integers-modulo-n, group, subgroup, power-in-a-group, cyclic-subgroup, order-of-an-element, ring, field, subfield, extension-field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, splitting-field, separable-polynomial, automorphism-group-of-extension, complex-number, complex-field, complex-conjugate, power-of-a-complex-number, unit-circle-parametrization, roots-of-unity, splitting-fields-in-complex-numbers, galois-groups-of-roots-of-unity-and-radicals, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23.3절 Applications, Solvability by Radicals 소절의 원시 n제곱근의 정의와 Example 23.27 (p.303); 23.5절 Exercises, 연습문제 5(a) (p.308)와 부록 B 의 그 힌트 (p.334)"
    checked: original
    note: "출처 p.303 은 xⁿ − 1 의 근을 1 의 n제곱근이라 하고, 그것이 순환군을 이루며 그 생성원을 원시 n제곱근(primitive nth root of unity)이라 부른다. Example 23.27(p.303)은 xⁿ − 1 의 근이 1, ω, ω², …, ω^{n−1}(ω = cos(2π/n) + i sin(2π/n))이고 'The splitting field of xn − 1 over Q is Q(ω)' 라고 한다. 이 항목의 (1)의 (i)이 이 문장이다. 출처는 이 체를 Xⁿ − 1 의 분해체로만 부른다. 연습문제 23.5.5(a)(p.308)는 x⁴ − 1 의 분해체에서 원시원을 찾으라고 하고 부록 B 의 힌트(p.334)는 '(a) Q(i)' 라 적는데, 예시 'n = 4 의 원분체는 i 를 붙인 체' 와 같은 대상이다."
  - ref: leinster-galois-theory
    loc: "9.1절, Lemma 9.1.6 의 증명 첫 문장 (p.131); 4.2절, Examples 4.2.3 (i) (p.54); 5.1절, Examples 5.1.6 (ii) (p.69); 6.3절, Examples 6.3.3 (i), Exercise 6.3.4 (p.92), Examples 6.3.6 (iii) (p.93); 7.1절, Example 7.1.16 (p.105); 1.1절, Example 1.1.7 (p.8)"
    checked: original
    note: "Lemma 9.1.6 의 증명(p.131)은 ω = e^{2πi/n} 으로 두고 'The complex roots of tⁿ − 1 are 1, ω, . . . , ω^{n−1}, so SF_Q(tⁿ − 1) = Q(ω)' 라고 쓴다. 이 항목의 (1)의 (i)과 같다. Examples 4.2.3 (i)(p.54)은 n ≥ 1 에서 e^{2πi/n} 이 tⁿ − 1 의 근이므로 ℚ 위에서 대수적이라고 하며, 이 항목이 원분체를 정의하기 전에 쓰는 사실과 같다. Examples 5.1.6 (ii)(p.69)는 소수 p 에서 [Q(e^{2πi/p}) : Q] = p − 1 이라고 하며, 이 항목의 (2)를 n = p 에 쓴 것이다. Examples 6.3.6 (iii)(p.93)은 f ∈ Q[t] 의 분해체를 ℂ 의 부분체로 보면 복소 켤레가 그 위의 자기동형 κ 로 제한되고, f 의 근이 모두 실수이면 κ = id, 그렇지 않으면 κ 는 위수 2 인 원소라고 한다. 이 항목의 (3)은 그것을 f = Xⁿ − 1 에 쓴 것이다. (3)의 (i)의 z̄ = z^{−1} 은 Example 1.1.7(p.8)이 원시 5제곱근에서 'ω⁴ = 1/ω = ω̄' 라고 쓰는 것과 같다. 예시 'n = 3 과 n = 6 의 원분체' 의 켤레는 Exercise 6.3.4(p.92)가 Gal(Q(e^{2πi/3}) : Q) = {id, κ} 를 보이라는 것과 같은 대상이고, 그 힌트가 가리키는 Examples 6.3.3 (i)(p.92)은 Gal(ℂ : ℝ) = {id, κ} 이다. 같은 예의 Φ₃ = X² + X + 1 은 Example 7.1.16(p.105)이 ω = e^{2πi/3} 에서 'Q(ω) is the splitting field of t² + t + 1 over Q' 라고 쓰는 것과 같다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2020 절의 Section III: Fields and Galois Theory 소절, Problem 8 의 풀이, source/main.ptx:26618–26624"
    checked: original
    note: "풀이는 ζ = e^{πi/5} 를 원시 10제곱근이라 하고 'This is the root a cyclotomic polynomial of degree 9 which is irreducible in Q[x]' 라고 쓴다. 이 항목의 (2)와 (4)의 (ii)에 의해 원시 10제곱근을 붙인 체의 ℚ 위의 차수는 φ(10) = φ(5) = 4 이고, 그 최소다항식인 원분다항식의 차수도 9 가 아니라 4 이다. 같은 문단은 F = Q(⁵√2) 에 대하여 K = F(ζ) 의 차수를 '[K:Q]=40' 이라 쓰는데, [F : Q] = 5 와 [Q(ζ) : Q] = 4 가 서로소이므로 [K : Q] 는 5 · 4 = 20 이다. 확인 질문 '$10$번째 원분체의 $\\iota(\\mathbb{Q})$ 위의 차수는?' 이 같은 차수 φ(10) 을 묻는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson·Macdonald 의 오류 대조, η 의 최소다항식과 n = 8 의 부분군 다시 셈, n ≤ 2 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$1$의 $n$제곱근 전체의 집합 $\mu_n$과 $\omega_n$은 [[roots-of-unity|1 의 n제곱근]]의 것이고, 원시 $n$제곱근 전체의 집합 $\mu_n^{\mathrm{prim}}$과 원분다항식 $\Phi_n$은 [[cyclotomic-polynomial|원분다항식]]의 것이며, $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다. 함수 $\iota : \mathbb{R} \to \mathbb{C}$와 $\mathbb{C}$의 부분체 $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이고, $f \in F[X]$의 근을 모두 붙인 체 $F(R)$과 "$F(R)$로 제한한 켤레"는 그 항목의 (3)의 (ii)와 (4)의 (i)의 것이다. 원소를 붙인 체 $F(\alpha)$와 차수 $[F(\alpha) : F]$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이고, 분해체는 [[splitting-field|분해체]], 모닉 기약 인수와 "근이 서로 다르다"는 [[separable-polynomial|근이 서로 다른 다항식]], $\operatorname{Aut}(E/F)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 실수인 복소수는 [[complex-field|복소수체]]의 것이다.

**원분체.** $n$이 자연수라 하자. [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (1)에 의해 $\omega_n$은 $\iota(\mathbb{Q})$ 위에서 대수적이므로 $\mathbb{C}$의 부분체 $\iota(\mathbb{Q})(\omega_n)$이 있다. 이 체를 **$n$번째 원분체**(nth cyclotomic field)라 한다. 이 이름에 새 기호를 두지 않는다. 아래에서 $E = \iota(\mathbb{Q})(\omega_n)$으로 쓰고, $\iota(\mathbb{Q})(\mu_n)$과 $\iota(\mathbb{Q})(\mu_n^{\mathrm{prim}})$은 ℂ 안의 분해체의 (3)의 (ii)의 $F(R)$을 $F = \iota(\mathbb{Q})$와 $f = X^n - 1$, $f = \Phi_n$에 쓴 것이다.

1. (분해체)
   - (i) $E$는 $\iota(\mathbb{Q})$ 위에서 $X^n - 1$의 분해체이고, $E = \iota(\mathbb{Q})(\mu_n)$이다. $X^n - 1$의 $\iota(\mathbb{Q})$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다.
   - (ii) $\Phi_n \in \iota(\mathbb{Q})[X]$이고 $\deg \Phi_n = \varphi(n) \ge 1$이다. $E$는 $\iota(\mathbb{Q})$ 위에서 $\Phi_n$의 분해체이고, $E = \iota(\mathbb{Q})(\mu_n^{\mathrm{prim}})$이다. $\Phi_n$의 $\iota(\mathbb{Q})$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다.
   - (iii) 모든 $\zeta \in \mu_n^{\mathrm{prim}}$에서 $\iota(\mathbb{Q})(\zeta) = E$이다. 곧 원시 $n$제곱근 가운데 어느 것을 붙여도 $n$번째 원분체이다.
2. (차수와 기저) $E$는 $\iota(\mathbb{Q})$의 유한 확대이고 $[E : \iota(\mathbb{Q})] = \varphi(n)$이며, 길이 $\varphi(n)$인 열 $1, \omega_n, \dots, \omega_n^{\varphi(n) - 1}$은 $E$의 $\iota(\mathbb{Q})$ 위의 기저이다.
3. (켤레)
   - (i) $z \in E$이면 $\overline{z} \in E$이다. $z \in E$에서의 값이 $\overline{z}$인 함수 $E \to E$, 곧 $F = \iota(\mathbb{Q})$, $f = X^n - 1$의 $F(R) = E$로 제한한 켤레를 **$E$로 제한한 켤레**라 하면, 이것은 $\operatorname{Aut}(E/\iota(\mathbb{Q}))$의 원소이다. 모든 $z \in \mu_n$에서 $\overline{z} = z^{-1} = z^{n-1}$이다.
   - (ii) $n \le 2$이면 $\omega_n \in \{1, -1\}$이고, $E = \iota(\mathbb{Q})$이며, $\varphi(n) = 1$이고, $E$로 제한한 켤레는 항등함수이다.
   - (iii) $n \ge 3$이면 $\omega_n$은 실수인 복소수가 아니고, $E$로 제한한 켤레는 항등함수가 아니며, $E \ne \iota(\mathbb{Q})$이고 $\varphi(n) \ge 2$이다.
4. (약수와 홀수의 두 배)
   - (i) $d$, $n'$이 자연수이고 $n = dn'$이면 $\omega_d = \omega_n^{n'}$이고, $\mu_d \subseteq \mu_n$이며, $\iota(\mathbb{Q})(\omega_d) \subseteq \iota(\mathbb{Q})(\omega_n)$이다.
   - (ii) $m$이 $0$ 이상인 정수이고 $n = 2m + 1$이면 $\omega_{2n} = -\omega_n^{m+1}$이고, $\iota(\mathbb{Q})(\omega_{2n}) = \iota(\mathbb{Q})(\omega_n)$이며, $\varphi(2n) = \varphi(n)$이다.
:::

:::english
The set $\mu_n$ of $n$th roots of unity and $\omega_n$ are those of the entry on roots of unity; the set $\mu_n^{\mathrm{prim}}$ of primitive $n$th roots of unity and the cyclotomic polynomial $\Phi_n$ are those of the entry on cyclotomic polynomials, and $\varphi$ is Euler's phi function. The map $\iota : \mathbb{R} \to \mathbb{C}$ and the subfield $\iota(\mathbb{Q})$ are those of item (1) of the entry on splitting fields inside $\mathbb{C}$; the field $F(R)$ obtained by adjoining all roots of $f \in F[X]$ and the "conjugation restricted to $F(R)$" are those of items (3)(ii) and (4)(i) there.

**Cyclotomic field.** Let $n$ be a natural number. By item (1) of the entry on irreducibility of cyclotomic polynomials, $\omega_n$ is algebraic over $\iota(\mathbb{Q})$, so the subfield $\iota(\mathbb{Q})(\omega_n)$ of $\mathbb{C}$ exists. It is called **the $n$th cyclotomic field**; no new symbol is introduced. Below, $E = \iota(\mathbb{Q})(\omega_n)$, and $\iota(\mathbb{Q})(\mu_n)$, $\iota(\mathbb{Q})(\mu_n^{\mathrm{prim}})$ are $F(R)$ for $F = \iota(\mathbb{Q})$ and $f = X^n - 1$, $f = \Phi_n$.

1. (Splitting field)
   - (i) $E$ is a splitting field of $X^n - 1$ over $\iota(\mathbb{Q})$, and $E = \iota(\mathbb{Q})(\mu_n)$. Each monic irreducible factor of $X^n - 1$ over $\iota(\mathbb{Q})$ has distinct roots in $E$.
   - (ii) $\Phi_n \in \iota(\mathbb{Q})[X]$ and $\deg \Phi_n = \varphi(n) \ge 1$. $E$ is a splitting field of $\Phi_n$ over $\iota(\mathbb{Q})$, and $E = \iota(\mathbb{Q})(\mu_n^{\mathrm{prim}})$. Each monic irreducible factor of $\Phi_n$ over $\iota(\mathbb{Q})$ has distinct roots in $E$.
   - (iii) For every $\zeta \in \mu_n^{\mathrm{prim}}$, $\iota(\mathbb{Q})(\zeta) = E$.
2. (Degree and basis) $E$ is a finite extension of $\iota(\mathbb{Q})$ with $[E : \iota(\mathbb{Q})] = \varphi(n)$, and $1, \omega_n, \dots, \omega_n^{\varphi(n) - 1}$ is a basis of $E$ over $\iota(\mathbb{Q})$.
3. (Conjugation)
   - (i) If $z \in E$ then $\overline{z} \in E$. The map $E \to E$ sending $z$ to $\overline{z}$, that is, the conjugation restricted to $F(R) = E$ for $F = \iota(\mathbb{Q})$, $f = X^n - 1$, is called **the conjugation restricted to $E$**; it belongs to $\operatorname{Aut}(E/\iota(\mathbb{Q}))$. For every $z \in \mu_n$, $\overline{z} = z^{-1} = z^{n-1}$.
   - (ii) If $n \le 2$, then $\omega_n \in \{1, -1\}$, $E = \iota(\mathbb{Q})$, $\varphi(n) = 1$, and the conjugation restricted to $E$ is the identity.
   - (iii) If $n \ge 3$, then $\omega_n$ is not a real complex number, the conjugation restricted to $E$ is not the identity, $E \ne \iota(\mathbb{Q})$, and $\varphi(n) \ge 2$.
4. (Divisors and twice an odd number)
   - (i) If $d$, $n'$ are natural numbers with $n = dn'$, then $\omega_d = \omega_n^{n'}$, $\mu_d \subseteq \mu_n$, and $\iota(\mathbb{Q})(\omega_d) \subseteq \iota(\mathbb{Q})(\omega_n)$.
   - (ii) If $m \ge 0$ is an integer and $n = 2m + 1$, then $\omega_{2n} = -\omega_n^{m+1}$, $\iota(\mathbb{Q})(\omega_{2n}) = \iota(\mathbb{Q})(\omega_n)$, and $\varphi(2n) = \varphi(n)$.
:::

## 직관

$1$의 $n$제곱근은 복소평면의 단위원을 $n$등분하는 점들이고, 모두 $\omega_n$의 거듭제곱입니다. 그래서 $\omega_n$ 하나만 유리수에 붙이면 $1$의 $n$제곱근이 모두 들어오고, 이 체가 $X^n - 1$의 분해체입니다. "원을 나눈다"는 뜻의 원분(圓分)이라는 이름이 여기서 왔습니다.

앞 단원에서 $\Phi_n$이 유리수 위에서 기약이고 원시 $n$제곱근들의 공통 최소다항식이라는 것을 보았습니다. 그래서 원시 $n$제곱근은 유리수 위에서 서로 구별되지 않습니다. 어느 것을 붙여도 같은 체가 되고((1)의 (iii)), 그 차수는 $\Phi_n$의 차수 $\varphi(n)$입니다((2)).

켤레는 단위원 위의 점을 실수축에 대해 뒤집으므로 $1$의 $n$제곱근을 그 역수로 보냅니다. $n \ge 3$이면 단위원을 $n$등분한 점 가운데 실수가 아닌 것이 있으므로 켤레가 이 체 위에서 실제로 움직입니다. $n = 1, 2$이면 $1$의 $n$제곱근이 $\pm 1$뿐이라 원분체가 유리수 자신입니다.

마지막으로, 홀수 $n$에서는 $-1$이 이미 유리수이므로 $\omega_n$에 $-1$을 곱해 $\omega_{2n}$을 얻을 수 있습니다. 그래서 $2n$번째 원분체는 새것이 아니고, 원분체를 따질 때는 $n$이 홀수이거나 $4$의 배수인 경우만 보면 됩니다.

## 성질의 증명

:::idea
분해체임은 앞 강의의 $1$의 $n$제곱근을 붙인 체와 ℂ 안의 분해체에서 바로 온다. 차수와 원시근의 무관함은 원분다항식의 기약성이 준다. 켤레는 $\mathbb{C}$ 안의 분해체의 켤레 항목을 쓰고, $n \ge 3$에서 $\overline{\omega_n} = \omega_n^{n-1} \ne \omega_n$임을 $n \nmid n - 2$로 본다. (4)의 (ii)는 $\omega_{2n}^n = -1$을 위수로 보이는 계산이다.
:::

:::hint
(4)의 (ii)는 $\omega_{2n}^2 = \omega_n$과 $\omega_{2n}^n \in \mu_2$를 먼저 보고, $n + 2(m + 1) = 2n + 1$을 쓰라.
:::

:::proof
**쓰는 사실.** $Q = \iota(\mathbb{Q})$로 쓴다. ℂ 안의 분해체의 (1)의 (ii)에 의해 $Q$는 $\mathbb{C}$의 부분체이고 그 원소는 모두 실수인 복소수이다. 복소수 $z \ne 0$의 정수 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 환 $\mathbb{C}$에서의 것($0$ 이상인 지수)과 군 $\mathbb{C}^{\times}$에서의 것이 같고, 지수법칙은 그 항목의 (3)을 쓴다. $1$의 $n$제곱근의 (2)에 의해 $\mu_n$은 $\mathbb{C}^{\times}$의 부분군이고 $\mu_n = \langle \omega_n \rangle$이며, 모든 정수 $k$에서 $\omega_n^k = \exp(2\pi i k / n)$이다. 원시 $n$제곱근은 $\mu_n$의 생성원이므로 $\omega_n \in \mu_n^{\mathrm{prim}}$이다.

**(1)의 (i).** [[galois-groups-of-roots-of-unity-and-radicals|1 의 거듭제곱근을 붙인 체의 갈루아 군]]의 (1)의 (i)을 $F = Q$에 쓰면, $Q(\omega_n)$은 $Q$ 위에서 $X^n - 1$의 분해체이고 $Q(\omega_n) = Q(\mu_n)$이며, $X^n - 1$의 $Q$ 위의 모닉 기약 인수마다 $Q(\omega_n)$에서 근이 서로 다르다.

**(1)의 (ii).** 원분다항식의 기약성의 (1)에 의해 $\Phi_n \in Q[X]$이고, 원분다항식의 (2)에 의해 $\Phi_n$은 차수 $\varphi(n)$인 모닉 다항식이며, 오일러 피 함수의 (2)에 의해 $\varphi(n) \ge 1$이다. 원분다항식의 (3)에 의해 $\Phi_n$의 $\mathbb{C}$ 안의 근 전체의 집합은 $\mu_n^{\mathrm{prim}}$이므로 ℂ 안의 분해체의 (3)을 $F = Q$, $f = \Phi_n$, $R = \mu_n^{\mathrm{prim}}$에 쓸 수 있다. 그 (3)의 (iii), (iv)에 의해 $Q(\mu_n^{\mathrm{prim}})$은 $Q$ 위에서 $\Phi_n$의 분해체이고 $\Phi_n$의 모닉 기약 인수마다 거기서 근이 서로 다르다. 남은 것은 $Q(\mu_n^{\mathrm{prim}}) = E$이다. $Q(\mu_n^{\mathrm{prim}})$은 $Q$와 $\omega_n \in \mu_n^{\mathrm{prim}}$을 포함하는 $\mathbb{C}$의 부분체이므로 단순 대수적 확대의 (1)에 의해 $E \subseteq Q(\mu_n^{\mathrm{prim}})$이다. 거꾸로 원분다항식의 기약성의 (3)에 의해 $\mu_n^{\mathrm{prim}} \subseteq \mu_n \subseteq E$이므로, ℂ 안의 분해체의 (3)의 (ii)의 가장 작다는 성질에 의해 $Q(\mu_n^{\mathrm{prim}}) \subseteq E$이다.

**(1)의 (iii)과 (2).** (1)의 (iii)은 원분다항식의 기약성의 (3)이다. 그 (1)에 의해 $\omega_n$의 $Q$ 위의 최소다항식은 $\Phi_n$이고 그 차수는 $\varphi(n)$이므로, 단순 대수적 확대의 (3)의 (iii)에 의해 (2)가 성립한다.

**(3)의 (i).** $Q$의 원소는 모두 실수인 복소수이므로 ℂ 안의 분해체의 (4)의 (i)을 $F = Q$, $f = X^n - 1$에 쓸 수 있다. 위의 (1)의 (i)에 의해 그 $F(R)$은 $Q(\mu_n) = E$이다. 그래서 $z \in E$이면 $\overline{z} \in E$이고, $E$로 제한한 켤레는 $Q$의 모든 원소를 고정하는 환 동형사상 $E \to E$, 곧 $\operatorname{Aut}(E/Q)$의 원소이다. $z \in \mu_n$이면 $1$의 $n$제곱근의 (2)에 의해 $z \in \mathbb{T}$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{z} = z^{-1}$이다. 또 $z \cdot z^{n-1} = z^n = 1$이므로 $z^{-1} = z^{n-1}$이다.

**(3)의 (ii).** $1$의 $n$제곱근의 (5)에 의해 $\mu_1 = \{1\}$, $\mu_2 = \{1, -1\}$이므로 $n \le 2$이면 $\omega_n \in \mu_n \subseteq \{1, -1\}$이다. $1 = \iota(1)$과 $-1 = \iota(-1)$은 $Q$의 원소이므로 단순 대수적 확대의 (4)에 의해 $E = Q$이고, (2)에 의해 $\varphi(n) = [E : Q] = 1$이다. $E$의 원소는 모두 실수인 복소수이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $E$로 제한한 켤레는 항등함수이다.

**(3)의 (iii).** $n \ge 3$이라 하자. (i)에 의해 $\overline{\omega_n} = \omega_n^{n-1}$이다. $1$의 $n$제곱근의 (1), (2)에 의해 $\omega_n^{n-1} = \omega_n^1$인 것은 정확히 $n \mid (n - 1) - 1 = n - 2$일 때이다. $n - 2$는 자연수이고 $n - 2 < n$이므로, [[prime-number|소수]]의 정의 뒤 문장(자연수의 양의 약수는 그 수 이하이다)에 의해 $n \nmid n - 2$이다. 따라서 $\overline{\omega_n} \ne \omega_n$이고, 켤레복소수의 (4)에 의해 $\omega_n$은 실수인 복소수가 아니다. 그래서 $E$로 제한한 켤레는 $\omega_n \in E$를 움직이므로 항등함수가 아니다. $Q$의 원소는 모두 실수인 복소수이므로 $\omega_n \notin Q$이고, 단순 대수적 확대의 (4)에 의해 $E \ne Q$이며 $[E : Q] \ne 1$이다. (2)에 의해 $\varphi(n) \ne 1$이고, 오일러 피 함수의 (2)에 의해 $\varphi(n) \ge 2$이다.

**(4)의 (i).** $n = dn'$이면 실수로서 $2\pi n' / n = 2\pi / d$이므로 $\omega_n^{n'} = \exp(2\pi i n'/n) = \exp(2\pi i / d) = \omega_d$이다. $\omega_d \in \mu_n$이고 $\mu_n$은 $\mathbb{C}^{\times}$의 부분군이므로 [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\mu_d = \langle \omega_d \rangle \subseteq \mu_n$이다. 원분다항식의 기약성의 (3)에 의해 $\omega_d \in \mu_n \subseteq E$이므로, 단순 대수적 확대의 (1)에 의해 $Q(\omega_d) \subseteq E$이다.

**(4)의 (ii).** $n = 2m + 1$이라 하고 $w = \omega_{2n}$으로 쓴다. (i)을 $2n = n \cdot 2$에 쓰면 $\omega_n = w^2$이다. $(w^n)^2 = w^{2n} = 1$이므로 $w^n \in \mu_2 = \{1, -1\}$이다. $1$의 $n$제곱근의 (2)에 의해 $\operatorname{ord}(w) = 2n$이고, $0 < n < 2n$이므로 $2n \nmid n$이며, [[order-of-an-element|원소의 위수]]의 (2)에 의해 $w^n \ne 1$이다. 따라서 $w^n = -1$이다. $n + 2(m + 1) = 4m + 3 = 2n + 1$이므로
$$
\begin{aligned}
-\omega_n^{m+1} &= w^n \, (w^2)^{m+1} = w^{n + 2(m+1)} \\
&= w^{2n} w = w
\end{aligned}
$$
이다. $-1 \in Q$이고 $\omega_n^{m+1} \in E$이므로 $w \in E$이고, 단순 대수적 확대의 (1)에 의해 $Q(w) \subseteq E$이다. 거꾸로 (i)을 $2n = n \cdot 2$에 쓰면 $E = Q(\omega_n) \subseteq Q(w)$이다. 따라서 $Q(\omega_{2n}) = Q(\omega_n)$이고, (2)를 $n$과 $2n$에 쓰면 $\varphi(2n) = [Q(\omega_{2n}) : Q] = [Q(\omega_n) : Q] = \varphi(n)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 3 과 n = 6 의 원분체]
원분다항식의 (5)에 의해 $\Phi_3 = X^2 + X + 1$이므로 $3$번째 원분체 $E = \iota(\mathbb{Q})(\omega_3)$의 차수는 $\varphi(3) = 2$이고 $1, \omega_3$이 기저입니다((2)). $\omega_3^2 + \omega_3 + 1 = 0$이므로 $\omega_3^2 = -1 - \omega_3$이고, (3)의 (i)에 의해 $E$로 제한한 켤레는 $\omega_3$을 $\omega_3^{2} = -1 - \omega_3$으로 보냅니다. $n = 3 = 2 \cdot 1 + 1$에 (4)의 (ii)를 쓰면 $\omega_6 = -\omega_3^2 = 1 + \omega_3$이므로 $6$번째 원분체도 같은 체이고 $\varphi(6) = \varphi(3) = 2$입니다.
:::

:::example[n = 4 의 원분체는 i 를 붙인 체]
$1$의 $n$제곱근의 (5)에 의해 $\mu_4 = \{1, i, -1, -i\}$입니다. $1^1 = 1$, $(-1)^2 = 1$이므로 $1$과 $-1$의 위수는 $4$가 아니고, 원분다항식의 (1)에 의해 원시 $4$제곱근은 $i$와 $-i$뿐입니다. $\omega_4$는 원시 $4$제곱근이므로 $i$이거나 $-i$이고, (1)의 (iii)에 의해 $\iota(\mathbb{Q})(\omega_4) = \iota(\mathbb{Q})(i)$입니다. 차수는 $\varphi(4) = 2$입니다.
:::

:::counterexample[n = 2 이면 ι(ℚ)(ω₄) 와 ι(ℚ)(ω₂) 는 다르다]
(4)의 (ii)의 가정 "$n$이 홀수"는 빠질 수 없습니다. $n = 2$이면 $2n = 4$이고, (3)의 (ii)에 의해 $\iota(\mathbb{Q})(\omega_2) = \iota(\mathbb{Q})$이지만 (3)의 (iii)에 의해 $\iota(\mathbb{Q})(\omega_4) \ne \iota(\mathbb{Q})$입니다. 실제로 $\varphi(4) = 2 \ne 1 = \varphi(2)$입니다. 증명에서 막히는 곳은 $\omega_4 = -\omega_2^{m+1}$을 만들 정수 $m$이 없다는 것입니다.
:::

## 역사와 맥락

가우스는 1801년의 『산술 연구』에서 $1$의 $n$제곱근을 붙인 체를 깊이 연구해 정다각형의 작도 가능성을 판정했습니다. 원분체는 그 뒤 쿠머가 페르마의 마지막 정리를 연구하며 정수환의 인수분해를 따지는 무대가 되었고, 오늘날 대수적 정수론의 기본 예입니다. 다음 항목들에서 원분체의 갈루아 군이 법 $n$의 단원군 $U(n)$과 동형임을 봅니다.

## 확인 질문

:::check[$10$번째 원분체의 $\iota(\mathbb{Q})$ 위의 차수는?]
$10 = 2 \cdot 5$이고 $5 = 2 \cdot 2 + 1$은 홀수이므로 (4)의 (ii)에 의해 $10$번째 원분체는 $5$번째 원분체와 같고, 차수는 $\varphi(5) = 4$입니다.
:::

:::check[$n$번째 원분체가 $\iota(\mathbb{Q})$ 자신인 $n$은?]
(3)의 (ii)와 (iii)에 의해 정확히 $n = 1$과 $n = 2$일 때입니다.
:::

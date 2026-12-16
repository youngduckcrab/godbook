---
title: 1 의 n제곱근을 붙인 체의 자기동형과 단원군
title_en: Automorphisms of Cyclotomic Extensions and the Units Modulo n
aliases: [원분체의 자기동형, 원분 확대의 자기동형, automorphisms of a cyclotomic extension, Galois group of a cyclotomic extension embeds in the units mod n]
kind: theorem
field: field-theory
msc: ["12F10", "11R18"]
level: undergrad
summary: "ℂ 의 부분체 F 에 ωₙ 을 붙인 체 F(ωₙ) 의 F 위의 자기동형 σ 는 원시 n제곱근을 원시 n제곱근으로 보내므로 σ(ωₙ) = ωₙᵃ 이고 gcd(a, n) = 1 이며, 그 동치류 [a] 는 σ 만으로 정해진다. σ 에 [a] 를 대응시키는 함수는 Aut(F(ωₙ)/F) 에서 법 n 의 단원군 U(n) 으로 가는 단사인 군 준동형이다. 따라서 Aut(F(ωₙ)/F) 는 U(n) 의 부분군과 동형이고 차수 [F(ωₙ) : F] 는 φ(n) 을 나눈다. σ 는 모든 1 의 n제곱근 z 를 같은 지수의 거듭제곱 zᵃ 으로 보낸다."
requires: [divisibility, prime-number, greatest-common-divisor, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, group, subgroup, power-in-a-group, cyclic-subgroup, order-of-an-element, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, lagrange-theorem, ring, field, subfield, extension-field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, splitting-field, automorphism-group-of-extension, complex-number, complex-field, complex-conjugate, power-of-a-complex-number, unit-circle-parametrization, roots-of-unity, splitting-fields-in-complex-numbers, galois-groups-of-roots-of-unity-and-radicals, cyclotomic-polynomial]
proof: full
sources:
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/NumberTheory/Cyclotomic/Gal.lean 의 파일 머리 설명 (Gal.lean:14–31), autToPow_injective (Gal.lean:56–64)"
    checked: original
    note: "파일 머리 설명(Gal.lean:14–31)은 K(ζₙ) 의 갈루아 군과 (ZMod n)ˣ 의 관계를 'it is always a subgroup, and if the nth cyclotomic polynomial is irreducible, they are isomorphic' 라고 요약한다. 이 항목의 (2), (3)이 앞 절반이다. autToPow_injective(56–64)는 원분 확대 위에서 autToPow 가 단사라는 진술이고, 증명은 두 자기동형이 거듭제곱 기저(power basis)의 생성원에서 같은 값을 가지면 같다는 것으로 한다. 이 항목의 (2)의 단사도 두 자기동형이 F 와 ωₙ 에서 같으면 같다는 것으로 얻는다. 그 라이브러리의 autToPow 의 정의는 받은 파일들 밖(RootsOfUnity 의 다른 파일)에 있다."
  - ref: leinster-galois-theory
    loc: "9.1절, Lemma 9.1.6 과 증명 (pp.131–132), Exercise 9.1.7 (p.132); 6.3절, Examples 6.3.3 (i) (p.92)"
    checked: original
    note: "Lemma 9.1.6(p.131)은 모든 n ≥ 1 에서 Gal_Q(tⁿ − 1) 이 아벨군이라고 진술한다. 증명(pp.131–132)은 φ 가 tⁿ − 1 의 근을 치환하므로 φ(ω) = ωⁱ 인 i ∈ ℤ 가 있다고 하고, 두 자기동형의 합성이 ω 를 어느 순서로든 ω^{ij} 로 보내며 SF_Q(tⁿ − 1) = Q(ω) 이므로 두 합성이 같다고 한다. Exercise 9.1.7(p.132)은 마지막 문장이 어떻게 따르는지 묻는다. 이 항목의 (2)는 같은 계산 ω^{ij} 를 지수의 동치류의 곱으로 읽은 것이고, 밑체가 ℚ 가 아닌 ℂ 의 부분체 F 일 때도 진술한다. 반례 'n = 4 에서 i 를 −1 로 보내는 자기동형은 없다' 의 논법(σ(i)² = σ(−1) = −1)은 Examples 6.3.3 (i)(p.92)이 Gal(ℂ : ℝ) 의 원소 θ 에서 (θ(i))² = θ(i²) = θ(−1) = −1 이므로 θ(i) = ±i 라고 하는 계산과 같다."
  - ref: macdonald-modern-algebra
    loc: "Galois Theory 장, The Fundamental Theorem of Galois Theory 절의 The Fundamental Theorem: Statement and Uses 소절: Example 'Cyclotomic Extensions Revisited'(exe-cyclotomic-extensions-revisited), source/main.ptx:21648–21653"
    checked: original
    note: "출처는 char(F) 가 n 을 나누지 않는 체 F 와 그 대수적 폐포 안의 원시 n제곱근 ζ 에서 'F(ζ)/F is a finite Galois extension, and Gal(F(ζ)/F) is a cyclic group that is isomorphic to a subgroup of (Z/n,+)' 라고 증명 없이 적는다. 이 진술에는 오류가 있다. 갈루아 군은 곱셈군 U(n) 의 부분군과 동형이고(이 항목의 (3)), 덧셈군 (ℤ/n, +) 의 부분군과 동형인 것은 아니며, 순환군이 아닐 수도 있다(F = ℚ, n = 8 이면 갈루아 군이 U(8) 과 동형이고 U(8) 은 순환군이 아니다). 또 'ζ\\ov{F}' 는 'ζ ∈ \\ov{F}' 에서 ∈ 가 빠진 것이다. 출처는 F 를 아무 체로 두고 대수적 폐포를 쓰며, 이 항목은 F 를 ℂ 의 부분체로만 둔다."
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Example 23.11 (p.296); 23.5절 Exercises, 연습문제 20 (p.309)"
    checked: original
    note: "Example 23.11(p.296)은 ω = cos(2π/5) + i sin(2π/5) 에서 Q(ω) 의 자기동형이 σ_i(ω) = ω^i(i = 1, …, 4)로 정해진다고 한다. 이 항목의 (1)을 n = 5, F = ℚ 에 쓴 것과 같은 대상이다. 연습문제 23.5.20(p.309)의 (a)는 Φ_p 의 근 ω 에서 ω, ω², …, ω^{p−1} 이 Φ_p 의 서로 다른 근임을 보이라고 하고, (b)는 G(Q(ω)/Q) 가 위수 p − 1 인 아벨군임을 보이라고 한다. 이 항목의 (2), (3)은 (b)의 '아벨군'을 U(p) 의 부분군과 동형이라는 꼴로 일반 n 에서 진술한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson·Macdonald 의 오류 대조, η 의 최소다항식과 n = 8 의 부분군 다시 셈, n ≤ 2 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$1$의 $n$제곱근 전체의 집합 $\mu_n$과 $\omega_n$은 [[roots-of-unity|1 의 n제곱근]]의 것이고, 원시 $n$제곱근 전체의 집합 $\mu_n^{\mathrm{prim}}$은 [[cyclotomic-polynomial|원분다항식]]의 것이다. 법 $n$의 정수 $\mathbb{Z}_n$과 동치류 $[a]$는 [[integers-modulo-n|법 n의 정수]], 법 $n$의 단원군 $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다. 자기동형, $\operatorname{Aut}(E/F)$와 그 곱(합성), 항등함수 $i_E$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이고, $F(\alpha)$와 차수는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 군 준동형, 단사, 상, 동형 $\cong$은 [[group-homomorphism|군 준동형]], [[homomorphism-kernel-and-image|준동형의 핵과 상]], [[group-isomorphism|군의 동형]]의 것이다.

**설정.** $F$가 $\mathbb{C}$의 부분체이고 $n$이 자연수이며, $\omega = \omega_n$, $E = F(\omega)$라 하자. [[galois-groups-of-roots-of-unity-and-radicals|1 의 거듭제곱근을 붙인 체의 갈루아 군]]의 (1)의 (i)에 의해 $\omega$는 $F$ 위에서 대수적이고 $E = F(\mu_n)$이며, $\operatorname{Aut}(E/F)$는 유한군이고 $|\operatorname{Aut}(E/F)| = [E : F]$이다.

1. (원시근은 원시근으로)
   - (i) $\mu_n \subseteq E$이다. $\sigma \in \operatorname{Aut}(E/F)$이면 $\sigma(\mu_n) = \mu_n$이고 $\sigma(\mu_n^{\mathrm{prim}}) = \mu_n^{\mathrm{prim}}$이다.
   - (ii) $\sigma \in \operatorname{Aut}(E/F)$이면 $\sigma(\omega) = \omega^a$인 정수 $a$가 있고, 그런 정수 $a$는 모두 $\gcd(a, n) = 1$을 만족한다. 정수 $a$가 $\sigma(\omega) = \omega^a$를 만족하면, 정수 $b$에 대하여 $\sigma(\omega) = \omega^b$인 것은 정확히 $[a] = [b]$일 때이다.

   그래서 $\sigma(\omega) = \omega^a$인 정수 $a$의 동치류 $[a]$는 $U(n)$의 원소이고 $\sigma$만으로 정해진다. 이것을 $\theta_n(\sigma)$로 쓴다. 곧 정수 $a$에 대하여 $\theta_n(\sigma) = [a]$인 것은 정확히 $\sigma(\omega_n) = \omega_n^a$일 때이다. 밑체 $F$가 달라도 같은 기호 $\theta_n$을 쓴다.
2. (단사인 준동형) $\theta_n : \operatorname{Aut}(E/F) \to U(n)$은 단사인 군 준동형이다. 곧 $\sigma, \tau \in \operatorname{Aut}(E/F)$이면 $\theta_n(\sigma\tau) = \theta_n(\sigma)\,\theta_n(\tau)$이고, $\theta_n(\sigma) = \theta_n(\tau)$이면 $\sigma = \tau$이다. 또 $\theta_n(i_E) = [1]$이다.
3. (상과 차수) $\theta_n(\operatorname{Aut}(E/F))$는 $U(n)$의 부분군이고 $\operatorname{Aut}(E/F) \cong \theta_n(\operatorname{Aut}(E/F))$이다. 따라서
   $$
   \begin{aligned}
   [E : F] &= |\operatorname{Aut}(E/F)| \\
   &= |\theta_n(\operatorname{Aut}(E/F))|
   \end{aligned}
   $$
   이고, 이 수는 $\varphi(n)$을 나눈다. 특히 $[E : F] \le \varphi(n)$이다.
4. (모든 $1$의 $n$제곱근 위에서) $\sigma \in \operatorname{Aut}(E/F)$이고 $a$가 $\theta_n(\sigma) = [a]$인 정수이면, 모든 $z \in \mu_n$에서 $\sigma(z) = z^a$이다. 또 $\zeta \in \mu_n^{\mathrm{prim}}$이고 $b$가 정수이면, $\sigma(\zeta) = \zeta^b$인 것은 정확히 $\theta_n(\sigma) = [b]$일 때이다.
5. (작은 $n$) $n \le 2$이면 $E = F$이고 $\operatorname{Aut}(E/F) = \{i_E\}$이며 $U(n) = \{[1]\}$이다.
:::

:::english
$\mu_n$, $\omega_n$ are as in the entry on roots of unity, $\mu_n^{\mathrm{prim}}$ as in the entry on cyclotomic polynomials, $\mathbb{Z}_n$, $[a]$ and $U(n)$ as in the entries on integers modulo $n$ and the group of units modulo $n$, and $\varphi$ is Euler's phi function.

**Setting.** Let $F$ be a subfield of $\mathbb{C}$, $n$ a natural number, $\omega = \omega_n$ and $E = F(\omega)$. By item (1)(i) of the entry on Galois groups of roots of unity and radicals, $\omega$ is algebraic over $F$, $E = F(\mu_n)$, and $\operatorname{Aut}(E/F)$ is a finite group of order $[E : F]$.

1. (Primitive roots go to primitive roots)
   - (i) $\mu_n \subseteq E$. If $\sigma \in \operatorname{Aut}(E/F)$, then $\sigma(\mu_n) = \mu_n$ and $\sigma(\mu_n^{\mathrm{prim}}) = \mu_n^{\mathrm{prim}}$.
   - (ii) If $\sigma \in \operatorname{Aut}(E/F)$, there is an integer $a$ with $\sigma(\omega) = \omega^a$, and every such $a$ satisfies $\gcd(a, n) = 1$. If $\sigma(\omega) = \omega^a$, then for an integer $b$ we have $\sigma(\omega) = \omega^b$ exactly when $[a] = [b]$.

   Hence the class $[a] \in U(n)$ of any integer $a$ with $\sigma(\omega) = \omega^a$ depends only on $\sigma$; it is denoted $\theta_n(\sigma)$. That is, $\theta_n(\sigma) = [a]$ exactly when $\sigma(\omega_n) = \omega_n^a$. The same symbol $\theta_n$ is used for every base field $F$.
2. (Injective homomorphism) $\theta_n : \operatorname{Aut}(E/F) \to U(n)$ is an injective group homomorphism: $\theta_n(\sigma\tau) = \theta_n(\sigma)\theta_n(\tau)$, and $\theta_n(\sigma) = \theta_n(\tau)$ implies $\sigma = \tau$. Also $\theta_n(i_E) = [1]$.
3. (Image and degree) $\theta_n(\operatorname{Aut}(E/F))$ is a subgroup of $U(n)$ and $\operatorname{Aut}(E/F) \cong \theta_n(\operatorname{Aut}(E/F))$. Hence $[E : F] = |\operatorname{Aut}(E/F)| = |\theta_n(\operatorname{Aut}(E/F))|$, and this number divides $\varphi(n)$; in particular $[E : F] \le \varphi(n)$.
4. (On all $n$th roots of unity) If $\theta_n(\sigma) = [a]$, then $\sigma(z) = z^a$ for every $z \in \mu_n$. If $\zeta \in \mu_n^{\mathrm{prim}}$ and $b$ is an integer, then $\sigma(\zeta) = \zeta^b$ exactly when $\theta_n(\sigma) = [b]$.
5. (Small $n$) If $n \le 2$, then $E = F$, $\operatorname{Aut}(E/F) = \{i_E\}$ and $U(n) = \{[1]\}$.
:::

## 직관

$F$ 위의 자기동형 $\sigma$는 $F$를 고정하고 덧셈과 곱셈을 지키므로, $z^n = 1$인 $z$를 $\sigma(z)^n = 1$인 수로 보냅니다. 곧 $1$의 $n$제곱근을 $1$의 $n$제곱근으로 보내고, 단사이므로 위수도 지킵니다. 그래서 $\omega$는 다른 원시 $n$제곱근 $\omega^a$($\gcd(a, n) = 1$)로 갈 수밖에 없고, $E = F(\omega)$이므로 $\sigma$는 이 지수 $a$ 하나로 정해집니다.

지수 $a$는 $n$의 배수만큼 바꾸어도 같은 $\omega^a$를 주므로, 정해지는 것은 수 $a$가 아니라 동치류 $[a] \in U(n)$입니다. 자기동형을 합성하면 지수가 곱해집니다: $\sigma(\omega) = \omega^a$, $\tau(\omega) = \omega^b$이면 $\sigma\tau(\omega) = \sigma(\omega^b) = \omega^{ab}$입니다. 그래서 $\sigma$에 $[a]$를 대응시키는 함수는 군 준동형이고, 자기동형이 지수로 정해지므로 단사입니다.

이 정리는 $F$ 위의 기약성을 쓰지 않습니다. 그 대가로 $\theta_n$이 전사인지는 말하지 못합니다. 밑체 $F$가 크면 $\omega$를 보낼 수 있는 곳이 줄어들어 상이 $U(n)$보다 작아질 수 있습니다. 밑체가 $\iota(\mathbb{Q})$이면 원분다항식의 기약성 덕분에 전사가 됩니다.

## 증명

:::idea
자기동형은 $1$을 $1$로 보내고 거듭제곱을 지키므로 $\mu_n$을 $\mu_n$으로, 위수를 지키며 보낸다. 그래서 $\sigma(\omega)$는 원시근 $\omega^a$이고 $\gcd(a, n) = 1$이다. 합성하면 지수가 곱해지므로 준동형이고, 앞 강의의 "$\sigma(\omega)$가 같으면 $\sigma$가 같다"로 단사이다. 차수는 라그랑주 정리로 $|U(n)| = \varphi(n)$을 나눈다.
:::

:::hint
$\sigma(\zeta)^k = 1$인 것과 $\zeta^k = 1$인 것이 같다는 것을 $\sigma$의 단사성으로 보이면, 위수가 같다는 것이 나온다.
:::

:::proof
**쓰는 사실.** $E$는 $\mathbb{C}$의 부분체이고 그 연산은 $\mathbb{C}$의 연산을 제한한 것이므로, $E$의 원소의 $0$ 이상인 정수 거듭제곱은 $\mathbb{C}$에서 계산한 것과 같다. 복소수 $z \ne 0$의 정수 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 환 $\mathbb{C}$에서의 것($0$ 이상인 지수)과 군 $\mathbb{C}^{\times}$에서의 것이 같고, 지수법칙은 그 항목의 (3)을 쓴다. 원소의 위수 $\operatorname{ord}$는 군 $\mathbb{C}^{\times}$에서의 것이다. $\sigma \in \operatorname{Aut}(E/F)$는 환 동형사상 $E \to E$이므로 확대의 자기동형군의 (2)에 의해 $\sigma(1) = 1$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)에 의해 $0$ 이상인 정수 $k$와 $z \in E$에서 $\sigma(z^k) = \sigma(z)^k$이다. $1$의 $n$제곱근의 (1), (2)에 의해 정수 $j$, $k$에서 $\omega^j = \omega^k$인 것은 정확히 $n \mid k - j$일 때이고, [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]과 [[congruence-modulo-n|법 n 합동]]의 정의에 의해 그것은 정확히 $[j] = [k]$일 때이다.

**(1)의 (i).** 설정에 의해 $\mu_n \subseteq F(\mu_n) = E$이다. $z \in \mu_n$이면 $\sigma(z)^n = \sigma(z^n) = \sigma(1) = 1$이므로 $\sigma(z) \in \mu_n$이다. 확대의 자기동형군의 (1)에 의해 $\sigma^{-1} \in \operatorname{Aut}(E/F)$이므로 같은 논법으로 $\sigma^{-1}(z) \in \mu_n$이고 $z = \sigma(\sigma^{-1}(z)) \in \sigma(\mu_n)$이다. 따라서 $\sigma(\mu_n) = \mu_n$이다.

$\zeta \in \mu_n$이고 $k$가 자연수이면, $\sigma(\zeta)^k = 1$인 것은 $\sigma(\zeta^k) = \sigma(1)$인 것이고, $\sigma$가 단사이므로 정확히 $\zeta^k = 1$일 때이다. [[order-of-an-element|원소의 위수]]의 정의에 의해 위수는 그 거듭제곱이 $1$이 되는 가장 작은 자연수이므로 $\operatorname{ord}(\sigma(\zeta)) = \operatorname{ord}(\zeta)$이다. 원분다항식의 (1)에 의해 원시 $n$제곱근은 정확히 위수가 $n$인 $0$이 아닌 복소수이므로, $\zeta \in \mu_n^{\mathrm{prim}}$이면 $\sigma(\zeta) \in \mu_n^{\mathrm{prim}}$이다. $\sigma^{-1}$에 같은 논법을 쓰면 $\sigma(\mu_n^{\mathrm{prim}}) = \mu_n^{\mathrm{prim}}$이다.

**(1)의 (ii).** 1 의 거듭제곱근을 붙인 체의 갈루아 군의 (1)의 (ii)에 의해 $\sigma(\omega) = \omega^a$인 정수 $a$가 있다. $a$가 그런 정수라 하자. $1$의 $n$제곱근의 (2)에 의해 $\mu_n = \langle \omega \rangle$이므로 $\omega$는 원시 $n$제곱근이고, (i)에 의해 $\omega^a = \sigma(\omega)$도 원시 $n$제곱근이다. $1$의 $n$제곱근의 (4)에 의해 $\gcd(a, n) = 1$이다. 정수 $b$에 대하여 $\sigma(\omega) = \omega^b$인 것은 $\omega^a = \omega^b$인 것이고, 쓰는 사실에 의해 정확히 $[a] = [b]$일 때이다. [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $[a] \in U(n)$이다.

**(2).** $\sigma, \tau \in \operatorname{Aut}(E/F)$라 하자. 1 의 거듭제곱근을 붙인 체의 갈루아 군의 (1)의 (ii)에 의해 $\sigma(\omega) = \omega^a$, $\tau(\omega) = \omega^b$인 정수 $a$, $b$를 $0 \le b \le n - 1$이 되게 잡을 수 있다. 확대의 자기동형군의 (1)에 의해 곱 $\sigma\tau$는 합성이므로
$$
\begin{aligned}
\sigma\tau(\omega) &= \sigma(\omega^b) = \sigma(\omega)^b \\
&= (\omega^a)^b = \omega^{ab}
\end{aligned}
$$
이다. 따라서 $\theta_n(\sigma\tau) = [ab] = [a][b] = \theta_n(\sigma)\,\theta_n(\tau)$이다. 여기서 $[a][b] = [ab]$는 $\mathbb{Z}_n$의 곱셈이고, 법 $n$의 단원군의 (2)에 의해 그것이 $U(n)$의 연산이다. $\theta_n(\sigma) = \theta_n(\tau) = [a]$이면 (1)의 (ii)에 의해 $\sigma(\omega) = \omega^a = \tau(\omega)$이고, 1 의 거듭제곱근을 붙인 체의 갈루아 군의 (1)의 (ii)의 마지막 문장에 의해 $\sigma = \tau$이다. $i_E(\omega) = \omega = \omega^1$이므로 $\theta_n(i_E) = [1]$이다.

**(3).** (2)와 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 $\theta_n(\operatorname{Aut}(E/F))$는 $U(n)$의 부분군이고, [[group-isomorphism|군의 동형]]의 (4)에 의해 단사인 준동형 $\theta_n$은 $\operatorname{Aut}(E/F)$에서 그 상으로의 동형사상이다. 군의 동형의 (3)의 (iii)에 의해 두 군의 원소의 개수가 같고, 설정에 의해 $|\operatorname{Aut}(E/F)| = [E : F]$이다. 법 $n$의 단원군의 (5)에 의해 $U(n)$은 원소가 $\varphi(n)$개인 유한군이므로, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 부분군 $\theta_n(\operatorname{Aut}(E/F))$의 원소의 개수는 $\varphi(n)$을 나눈다. 오일러 피 함수의 (2)에 의해 $\varphi(n)$은 자연수이므로, 그 양의 약수인 $[E : F]$는 $\varphi(n)$ 이하이다.

**(4).** $z \in \mu_n$이면 1 의 거듭제곱근을 붙인 체의 갈루아 군의 (1)의 (i)에 의해 $z = \omega^k$인 정수 $k$($0 \le k \le n - 1$)가 있다. 정수 $c$를 $0 \le c \le n - 1$이고 $[c] = [a]$가 되게 잡으면($\mathbb{Z}_n$의 원소는 법 $n$의 정수의 (1)에 의해 이런 꼴로 쓰인다) (1)의 (ii)에 의해 $\sigma(\omega) = \omega^c$이고, 쓰는 사실에 의해
$$
\begin{aligned}
\sigma(z) &= \sigma(\omega^k) = \sigma(\omega)^k \\
&= \omega^{ck} = (\omega^k)^c = z^c
\end{aligned}
$$
이다. $z^n = 1$이므로 원소의 위수의 (2)에 의해 $\operatorname{ord}(z) \mid n$이고, $n \mid a - c$이므로 $\operatorname{ord}(z) \mid a - c$이며, 같은 (2)에 의해 $z^{a - c} = 1$, 곧 $z^a = z^c$이다. 따라서 $\sigma(z) = z^a$이다.

$\zeta \in \mu_n^{\mathrm{prim}}$이고 $b$가 정수라 하자. 방금 보인 것에 의해 $\sigma(\zeta) = \zeta^a$이므로, $\sigma(\zeta) = \zeta^b$인 것은 $\zeta^a = \zeta^b$인 것이다. 원분다항식의 (1)에 의해 $\operatorname{ord}(\zeta) = n$이므로, 원소의 위수의 (2)에 의해 그것은 정확히 $n \mid b - a$일 때, 곧 $[a] = [b]$일 때이다.

**(5).** $n \le 2$이면 $1$의 $n$제곱근의 (5)에 의해 $\omega \in \mu_n \subseteq \{1, -1\} \subseteq F$이므로(부분체는 $1$과 $-1$을 포함한다) 단순 대수적 확대의 (4)에 의해 $E = F$이고, 확대의 자기동형군의 (1)의 (ii)에 의해 $\operatorname{Aut}(F/F) = \{i_F\}$이다. 법 $n$의 단원군의 (5)와 오일러 피 함수의 (3), (4)에 의해 $|U(n)| = \varphi(n) = 1$이고, $[1] = \theta_n(i_E) \in U(n)$이므로 $U(n) = \{[1]\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[밑체 ι(ℝ) 위에서 n ≥ 3 일 때의 상]
$F = \iota(\mathbb{R})$이고 $n \ge 3$이라 하고 $E = \iota(\mathbb{R})(\omega_n)$으로 둡니다. $\iota(\mathbb{R})$의 원소는 모두 실수인 복소수이므로, ℂ 안의 분해체의 (4)의 (i)을 $F = \iota(\mathbb{R})$, $f = X^n - 1$에 쓰면 $E = \iota(\mathbb{R})(\mu_n)$으로 제한한 켤레 $c$가 $\operatorname{Aut}(E/\iota(\mathbb{R}))$에 속합니다. $\omega_n \in \mathbb{T}$이므로 원 𝕋 의 매개화의 (1)에 의해 $c(\omega_n) = \overline{\omega_n} = \omega_n^{-1} = \omega_n^{n-1}$이고, $\theta_n(c) = [n - 1]$입니다.

한편 $s = \omega_n + \overline{\omega_n}$은 켤레복소수의 (3)에 의해 실수인 복소수이므로 $s \in \iota(\mathbb{R})$이고, $\overline{\omega_n} = \omega_n^{-1}$이므로 $\omega_n \overline{\omega_n} = 1$입니다. 그래서 $\omega_n$은 차수 $2$인 $X^2 - sX + 1 \in \iota(\mathbb{R})[X]$의 근이고, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (4)에 의해 $\omega_n$의 최소다항식이 이것을 나누므로 그 차수는 $2$ 이하이며, 단순 대수적 확대의 (3)의 (iii)에 의해 $[E : \iota(\mathbb{R})] \le 2$입니다. (3)에 의해 $\theta_n$의 상은 원소가 $2$개 이하인 부분군이고 $[1] = \theta_n(i_E)$와 $[n - 1]$을 포함합니다. $n \ge 3$이면 $n \nmid n - 2$이므로 $[n - 1] \ne [1]$이고, 상은 $\{[1], [n - 1]\}$입니다. 예를 들어 $n = 5$이면 $U(5)$는 원소가 $4$개이므로 $\theta_5$는 전사가 아닙니다.
:::

:::counterexample[n = 4 에서 i 를 −1 로 보내는 자기동형은 없다]
(1)의 (ii)에 의해 $\sigma(\omega) = \omega^a$이면 $\gcd(a, n) = 1$이어야 합니다. $F = \iota(\mathbb{Q})$, $n = 4$이면 $\omega_4 = i$이고, $a = 2$이면 $\gcd(2, 4) = 2$입니다. 실제로 $\sigma(i) = i^2 = -1$인 자기동형 $\sigma$가 있다면 $\sigma(i)^2 = \sigma(i^2) = \sigma(-1) = -1$이어야 하는데 $(-1)^2 = 1$이므로 그런 $\sigma$는 없습니다. 자기동형은 위수가 $4$인 $i$를 위수가 $2$인 $-1$로 보낼 수 없습니다.
:::

## 역사와 맥락

자기동형이 $1$의 거듭제곱근을 거듭제곱으로 보낸다는 관찰은 갈루아 이론의 가장 오래된 예 가운데 하나이고, 가우스가 원분체를 다룬 방식과 이어져 있습니다. 형식 증명 라이브러리 mathlib 은 같은 함수를 autToPow 라는 이름으로 두고 원분 확대 위에서 단사임을 증명하며, 원분다항식이 기약이면 동형이 된다는 것을 따로 증명합니다. 밑체가 $\mathbb{Q}$일 때의 동형은 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]이 다룹니다.

## 확인 질문

:::check[$n = 6$이면 $\theta_6$이 가질 수 있는 값은 무엇인가?]
$1 \le a \le 6$에서 $\gcd(a, 6) = 1$인 $a$는 $1$과 $5$이므로 $U(6) = \{[1], [5]\}$이고, $\theta_6$의 값은 이 둘 가운데 하나입니다. $[5]$이면 그 자기동형은 $\omega_6$을 $\omega_6^5 = \omega_6^{-1}$로 보냅니다.
:::

:::check[$F$가 $\omega_n$을 이미 포함하면 $\theta_n$의 상은 무엇인가?]
$\omega_n \in F$이면 단순 대수적 확대의 (4)에 의해 $E = F$이고 $\operatorname{Aut}(E/F) = \{i_E\}$이므로, (2)에 의해 상은 $\{[1]\}$입니다.
:::

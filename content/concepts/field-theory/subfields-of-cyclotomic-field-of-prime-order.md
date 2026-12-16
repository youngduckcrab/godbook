---
title: 소수 p 의 원분체의 중간체
title_en: Intermediate Fields of the pth Cyclotomic Field
aliases: [p번째 원분체의 중간체, 소수 번째 원분체의 부분체, 원분체의 부분체 격자, intermediate fields of Q(ζ_p), subfields of the pth cyclotomic field]
kind: theorem
field: field-theory
msc: ["11R18", "12F10"]
level: undergrad
summary: "p 가 소수이면 p번째 원분체 E = ι(ℚ)(ωₚ) 의 ι(ℚ) 위의 자기동형군은 위수 p − 1 인 순환군이고, 법 p 의 원시근 g 에서 ωₚ 를 ωₚᵍ 으로 보내는 자기동형이 생성원이다. p − 1 의 양의 약수 e 마다 차수가 e 인 중간체 Kₑ 가 정확히 하나 있고 중간체는 이것뿐이며, 두 약수 e, e′ 에서 Kₑ 가 Kₑ′ 에 포함되는 것은 정확히 e 가 e′ 을 나눌 때이다. p = 2m + 1 이면 Kₘ 은 E 안의 실수 전체 ι(ℚ)(ωₚ + ωₚ⁻¹) 이고, p − 1 이 2 의 거듭제곱이면 단계마다 차수가 2 인 중간체의 사슬이 ι(ℚ) 에서 E 까지 있다."
requires: [divisibility, prime-number, integer-cancellation, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, order-modulo-n, primitive-root-modulo-n, primitive-root-modulo-prime, finite-set, number-of-elements-is-unique, group, subgroup, power-in-a-group, cyclic-subgroup, subgroups-of-finite-cyclic-group, group-homomorphism, group-isomorphism, ring, field, subfield, extension-field, tower-law, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, automorphism-group-of-extension, fixed-field, order-of-galois-group, fundamental-theorem-of-galois-theory, complex-number, complex-field, complex-conjugate, roots-of-unity, splitting-fields-in-complex-numbers, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible, cyclotomic-field, automorphisms-of-cyclotomic-field-into-units, galois-group-of-cyclotomic-field]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "7.1절, Example 7.1.13 (pp.102–103); 10.3절, Proposition 10.3.6 (p.150); 10.2절, Example 10.2.4 (p.148); 5.3절 끝의 정다각형 문단 (p.82)"
    checked: original
    note: "Example 7.1.13 의 끝(p.103)은 소수 p 와 f(t) = 1 + t + ⋯ + t^{p−1} 에서 'In fact, GalQ(f) ≅ C_{p−1} (Workshop 4, question 13)' 이라고 적는다. 이 항목의 (1)이 이 사실이고, 이 항목은 그것을 원분체의 갈루아 군과 U(p) 의 동형, U(p) 의 원시근에서 얻는다. Proposition 10.3.6(p.150)은 유한체 F_{pⁿ} 이 n 의 약수 m 마다 원소가 p^m 개인 부분체를 정확히 하나 갖고 그 밖의 부분체는 없다는 것을, 갈루아 군이 순환군 C_n 이라는 것과 순환군의 부분군이 약수마다 하나라는 것과 기본정리로 보인다. 이 항목의 (2)와 (3)은 같은 논법을 순환군 G 에 쓴 것이다. Example 10.2.4(p.148)는 'you can check that 3 is a primitive root mod 7, but 2 is not, since 2³ ≡ 1 (mod 7)' 이라 적는데, 예시 'p = 7 의 중간체 넷' 이 σ₃ 을 생성원으로 잡는 근거와 같은 계산이다. 5.3절 끝의 정다각형 문단(p.82)은 정다각형의 작도 가능성이 페르마 소수와 관계됨을 적고 정p각형이 작도 가능하면 p − 1 이 2 의 거듭제곱이라는 방향만 보이며 증명을 하지 않는다고('We will not do the proof, but it involves cyclotomic polynomials') 적는다. 역사 절이 말하는 가우스의 방향(p − 1 이 2 의 거듭제곱이면 작도할 수 있다)과 (6)의 사슬이 그 생략된 쪽에 해당한다."
  - ref: judson-abstract-algebra
    loc: "23.5절 Exercises, 연습문제 20 (p.309); 22.4절 Exercises, 연습문제 3 (p.289); 22.1절, Example 22.8 (p.280); 18장 Historical Note (p.234)"
    checked: original
    note: "연습문제 23.5.20 은 Φ_p 의 근 ω 에서 G(Q(ω)/Q) 가 위수 p − 1 인 아벨군임을 보이라고 하고 (c)에서 그 고정체가 Q 임을 보이라고 한다. (c)는 이 항목의 (5)의 K_1 = ι(ℚ) 를 부분군 G 쪽에서 본 것이다. 연습문제 22.4.3 은 GF(p³⁰) 의 부분체 격자를 묻는데, 답은 30 의 약수의 격자이고 이 항목의 (2)–(4)가 p번째 원분체에서 p − 1 의 약수의 격자를 얻는 것과 같은 꼴이다. Example 22.8(p.280)은 GF(p²⁴) 의 부분체 격자를 Figure 22.9 로 그리는데 같은 꼴의 격자이다. 18장의 Historical Note(p.234)는 가우스가 20 세 전에 정17각형을 자와 컴퍼스로 작도했고 'This was the first new construction of a regular n-sided polygon since the time of the ancient Greeks' 라고 적는데, 역사 절의 '정$17$각형이 그 첫 새 예' 와 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson·Macdonald 의 오류 대조, η 의 최소다항식과 n = 8 의 부분군 다시 셈, n ≤ 2 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$n$번째 원분체는 [[cyclotomic-field|원분체]]의 것이고, $\sigma_a$와 $\theta_n$은 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]과 [[automorphisms-of-cyclotomic-field-into-units|1 의 n제곱근을 붙인 체의 자기동형과 단원군]]의 것이다. $\omega_p$는 [[roots-of-unity|1 의 n제곱근]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이다. $[a]$, $U(p)$, 원시근은 [[integers-modulo-n|법 n의 정수]], [[group-of-units-modulo-n|법 n의 단원군]], [[primitive-root-modulo-n|법 n의 원시근]]의 것이고, 생성원과 순환군은 [[cyclic-subgroup|순환 부분군]], $\mathrm{Div}$는 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 것이다. $\operatorname{Aut}(E/F)$, 고정체, 중간체는 [[automorphism-group-of-extension|확대의 자기동형군]], [[fixed-field|고정체]], [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 것이다.

아래에서 $p$는 [[prime-number|소수]]이고, $\omega = \omega_p$, $E = \iota(\mathbb{Q})(\omega)$($p$번째 원분체), $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$이다. 중간체는 $\iota(\mathbb{Q}) \subseteq K$인 $E$의 부분체 $K$이다.

1. (순환군) $[E : \iota(\mathbb{Q})] = p - 1$이고 $G$는 위수 $p - 1$인 순환군이다. 정수 $a$가 $\gcd(a, p) = 1$을 만족할 때, $\sigma_a$가 $G$의 생성원인 것은 정확히 $a$가 법 $p$의 원시근일 때이다.
2. (차수마다 하나) $e \in \mathrm{Div}(p - 1)$이면 $[K : \iota(\mathbb{Q})] = e$인 중간체 $K$가 정확히 하나 있다. 이것을 $K_e$로 쓴다. $p - 1 = e \cdot d$인 자연수 $d$를 잡으면 다음이 성립한다.
   - (i) $\theta_p(\operatorname{Aut}(E/K_e)) = \{[a] \in U(p) : [a]^d = [1]\}$이고, 이 부분군은 원소가 $d$개이다.
   - (ii) $K_e$는 $1 \le a \le p - 1$이고 $a^d \equiv 1 \pmod p$인 모든 정수 $a$에서 $\sigma_a(z) = z$인 $z \in E$ 전체의 집합이다.
3. (중간체는 이것뿐) $K$가 중간체이면 $[K : \iota(\mathbb{Q})] \in \mathrm{Div}(p - 1)$이고 $K = K_{[K : \iota(\mathbb{Q})]}$이다. 각 $e \in \mathrm{Div}(p - 1)$에 $K_e$를 대응시키는 함수는 $\mathrm{Div}(p - 1)$에서 중간체 전체의 집합으로 가는 전단사이다. 따라서 중간체 전체의 집합은 유한집합이고 원소의 개수는 $|\mathrm{Div}(p - 1)|$이다.
4. (포함과 나누어떨어짐) $e, e' \in \mathrm{Div}(p - 1)$이면 $K_e \subseteq K_{e'}$인 것은 정확히 $e \mid e'$일 때이다. 이때 $e' = e \cdot c$인 정수 $c$에 대하여 $K_{e'}$은 $K_e$의 유한 확대이고 $[K_{e'} : K_e] = c$이다.
5. (양 끝과 실수 부분) $K_1 = \iota(\mathbb{Q})$이고 $K_{p-1} = E$이다. $p = 2m + 1$인 정수 $m$이 있으면(곧 $p \ne 2$이면) $m \in \mathrm{Div}(p - 1)$이고
   $$
   \begin{aligned}
   K_m &= \{z \in E : \overline{z} = z\} \\
   &= \iota(\mathbb{Q})(\omega + \omega^{-1})
   \end{aligned}
   $$
   이다.
6. (차수 $2$의 사슬) $p - 1 = 2^k$인 $0$ 이상의 정수 $k$가 있으면, $0 \le j \le k$인 모든 정수 $j$에서 $2^j \in \mathrm{Div}(p - 1)$이고
   $$
   \begin{aligned}
   \iota(\mathbb{Q}) &= K_{1} \subseteq K_{2} \subseteq K_{4} \\
   &\subseteq \cdots \subseteq K_{2^k} = E
   \end{aligned}
   $$
   이며, $0 \le j \le k - 1$인 모든 정수 $j$에서 $[K_{2^{j+1}} : K_{2^j}] = 2$이다.
:::

:::english
Let $p$ be a prime, $\omega = \omega_p$, $E = \iota(\mathbb{Q})(\omega)$ the $p$th cyclotomic field, and $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$. An intermediate field is a subfield $K$ of $E$ with $\iota(\mathbb{Q}) \subseteq K$.

1. (Cyclic) $[E : \iota(\mathbb{Q})] = p - 1$ and $G$ is cyclic of order $p - 1$. For an integer $a$ with $\gcd(a, p) = 1$, $\sigma_a$ generates $G$ if and only if $a$ is a primitive root modulo $p$.
2. (One for each degree) For each $e \in \mathrm{Div}(p - 1)$ there is exactly one intermediate field $K$ with $[K : \iota(\mathbb{Q})] = e$; call it $K_e$. With $p - 1 = e \cdot d$: (i) $\theta_p(\operatorname{Aut}(E/K_e)) = \{[a] \in U(p) : [a]^d = [1]\}$, a subgroup with $d$ elements; (ii) $K_e$ is the set of $z \in E$ with $\sigma_a(z) = z$ for every integer $a$ with $1 \le a \le p - 1$ and $a^d \equiv 1 \pmod p$.
3. (No others) Every intermediate field $K$ has $[K : \iota(\mathbb{Q})] \in \mathrm{Div}(p - 1)$ and equals $K_{[K : \iota(\mathbb{Q})]}$. The map sending $e$ to $K_e$ is a bijection from $\mathrm{Div}(p - 1)$ onto the set of intermediate fields, so there are exactly $|\mathrm{Div}(p - 1)|$ of them.
4. (Inclusion and divisibility) $K_e \subseteq K_{e'}$ if and only if $e \mid e'$, and then $[K_{e'} : K_e] = c$ where $e' = e \cdot c$.
5. (Ends and the real part) $K_1 = \iota(\mathbb{Q})$ and $K_{p-1} = E$. If $p = 2m + 1$, then $m \in \mathrm{Div}(p - 1)$ and $K_m = \{z \in E : \overline{z} = z\} = \iota(\mathbb{Q})(\omega + \omega^{-1})$.
6. (Chain of degree $2$) If $p - 1 = 2^k$, then $\iota(\mathbb{Q}) = K_1 \subseteq K_2 \subseteq K_4 \subseteq \cdots \subseteq K_{2^k} = E$ with $[K_{2^{j+1}} : K_{2^j}] = 2$ for $0 \le j \le k - 1$.
:::

## 직관

[[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]에 의해 $G$는 $U(p)$와 같은 군이고, 중간체는 $U(p)$의 부분군과 일대일로 대응합니다. $p$가 소수이면 $U(p)$는 원시근 하나가 생성하는 순환군이라는 것이 정수론에서 이미 증명되어 있습니다. 유한 순환군의 부분군은 위수의 약수마다 정확히 하나이고, 포함은 위수의 나누어떨어짐과 같습니다. 이 그림을 그대로 중간체 쪽으로 옮기면, 위수 $d$인 부분군에 차수 $e = (p - 1)$을 $d$로 나눈 몫인 중간체가 대응하므로, 중간체는 $p - 1$의 약수마다 하나이고 포함 관계는 차수의 나누어떨어짐입니다. 부분군이 작을수록 고정체는 크다는 기본정리의 뒤집힘 때문에, 위수의 나눔 $d' \mid d$가 차수의 나눔 $e \mid e'$로 바뀝니다.

$p = 2$이면 $p - 1 = 1$이라 중간체는 $K_1 = E = \iota(\mathbb{Q})$ 하나뿐이고, (5)와 (6)의 사슬도 길이가 $0$인 것이 됩니다. $p = 3$이면 $K_1 = K_m = \iota(\mathbb{Q})$이고 $K_2 = E$입니다.

## 증명

:::idea
기본정리를 $U(p)$의 말로 옮긴 원분체의 갈루아 군의 (4)에, 순환군 $U(p)$의 부분군의 분류를 넣는다. 차수와 부분군의 원소 수의 곱이 $p - 1$이라는 등식이 "차수 $e$ ↔ 위수 $d$"를 잇는다.
:::

:::hint
위수가 정해진 부분군은 하나뿐이고 기본정리의 대응은 전단사이므로, 차수가 정해진 중간체도 하나뿐이다.
:::

:::proof
원분체의 갈루아 군에서처럼 $Q = \iota(\mathbb{Q})$로 줄여 쓰고, 중간체 $K$에 대하여 $S_K = \theta_p(\operatorname{Aut}(E/K))$로 둔다. 원분체의 갈루아 군의 (4)에 의해 $S_K$는 $U(p)$의 부분군이고, 각 중간체 $K$에 $S_K$를 대응시키는 함수는 중간체 전체의 집합에서 $U(p)$의 부분군 전체의 집합으로 가는 전단사이며(그 (4)의 (i)), $[K : Q] \cdot |S_K| = \varphi(p)$이다(그 (4)의 (iii)). [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(p) = p - 1$이다.

**(1).** 원분체의 (2)와 오일러 피 함수의 (4)에 의해 $[E : Q] = \varphi(p) = p - 1$이다. [[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 법 $p$의 원시근 $g$가 있고, [[primitive-root-modulo-n|법 n의 원시근]]의 (1)에 의해 $\gcd(g, p) = 1$이고 $U(p) = \langle [g] \rangle$이다. 원분체의 갈루아 군의 (1)에 의해 $\theta_p : G \to U(p)$는 동형사상이고 그 (2)의 (i)에 의해 $\theta_p(\sigma_a) = [a]$이다. [[group-isomorphism|군의 동형]]의 (3)의 (ii)에 의해 $\sigma_a$가 $G$의 생성원인 것은 정확히 $[a]$가 $U(p)$의 생성원일 때이고, $\gcd(a, p) = 1$이므로 법 n의 원시근의 (1)에 의해 그것은 정확히 $a$가 법 $p$의 원시근일 때이다. 특히 $\sigma_g$가 생성원이므로 $G$는 순환군이고, 원분체의 갈루아 군의 (1)에 의해 위수는 $p - 1$이다.

이제 $U(p)$는 생성원이 $[g]$이고 원소가 $p - 1$개인 유한 순환군이므로([[group-of-units-modulo-n|법 n의 단원군]]의 (5)), [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]을 $U(p)$에 쓸 수 있다. 그 (2)와 (4)에 의해 $d \in \mathrm{Div}(p - 1)$이면 원소가 $d$개인 $U(p)$의 부분군은 정확히 하나이고, 그것은 $H_d = \{x \in U(p) : x^d = [1]\}$이다.

**(2).** $e \in \mathrm{Div}(p - 1)$이라 하자. $p - 1 = e \cdot d$인 정수 $d$는 [[integer-cancellation|소거 법칙]]에 의해 하나뿐이고, $p - 1 \ge 1$과 $e \ge 1$에서 $d \ge 1$이므로 $d \in \mathrm{Div}(p - 1)$이다. 기본정리의 대응이 전사이므로 $S_K = H_d$인 중간체 $K$가 있다. 그러면 $[K : Q] \cdot d = p - 1 = e \cdot d$이고 $d \ne 0$이므로 소거 법칙에 의해 $[K : Q] = e$이다. 거꾸로 $K'$이 $[K' : Q] = e$인 중간체이면 $e \cdot |S_{K'}| = p - 1 = e \cdot d$이므로 $|S_{K'}| = d$이고, 원소가 $d$개인 부분군은 $H_d$뿐이므로 $S_{K'} = H_d = S_K$이다. 대응이 단사이므로 $K' = K$이다. 따라서 차수가 $e$인 중간체는 정확히 하나이고, $K_e = K$이다.

(i) 위에서 $S_{K_e} = H_d$이고 $H_d$는 원소가 $d$개이다. [[power-in-a-group|군의 거듭제곱]]의 (8)에 의해 $U(p)$에서 $[a]^d = [a^d]$이므로 $H_d = \{[a] \in U(p) : [a]^d = [1]\}$은 진술의 집합이다.

(ii) 원분체의 갈루아 군의 (4)의 (i)에 의해 $K_e$는 $[a] \in H_d$인 모든 정수 $a$에서 $\sigma_a(z) = z$인 $z \in E$ 전체이다. 정수 $a$가 $[a] \in U(p)$이면 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[a] = [r]$인 정수 $r$($0 \le r \le p - 1$)이 있고, [[group-of-units-modulo-n|법 n의 단원군]]의 (6)에 의해 $[r] \ne [0]$이므로 $1 \le r \le p - 1$이며, 원분체의 갈루아 군의 (2)의 (ii)에 의해 $\sigma_a = \sigma_r$이다. 또 $1 \le r \le p - 1$인 정수 $r$에서 $[r] \in U(p)$이고, $[r]^d = [r^d]$와 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $[r] \in H_d$인 것은 정확히 $r^d \equiv 1 \pmod p$일 때이다. 따라서 "$[a] \in H_d$인 모든 정수 $a$"를 "$1 \le r \le p - 1$이고 $r^d \equiv 1 \pmod p$인 모든 정수 $r$"로 바꾸어도 같은 집합이다.

**(3).** $K$가 중간체이고 $e = [K : Q]$라 하자. [[extension-field|확대체]]의 (2)의 (iii)에 의해 $K$는 $Q$의 유한 확대이고, 그 (2)의 (i)에 의해 $e \ge 1$이다. $e \cdot |S_K| = p - 1$이므로 $e \mid p - 1$이고, 곧 $e \in \mathrm{Div}(p - 1)$이다. (2)의 유일성에 의해 $K = K_e$이다. 그래서 $e$에 $K_e$를 대응시키는 함수는 전사이고, $e \ne e'$이면 $[K_e : Q] = e \ne e' = [K_{e'} : Q]$이므로 $K_e \ne K_{e'}$, 곧 단사이다. 유한 순환군의 부분군의 (5)에 의해 $\mathrm{Div}(p - 1)$은 유한집합이므로 중간체 전체의 집합도 유한집합이고 원소의 개수가 $|\mathrm{Div}(p - 1)|$이다([[number-of-elements-is-unique|원소의 개수]]).

**(4).** $p - 1 = e \cdot d = e' \cdot d'$인 자연수 $d$, $d'$을 잡으면 (2)의 (i)에 의해 $S_{K_e} = H_d$, $S_{K_{e'}} = H_{d'}$이다. 원분체의 갈루아 군의 (4)의 (ii)에 의해 $K_e \subseteq K_{e'}$인 것은 정확히 $H_{d'} \subseteq H_d$일 때이고, 유한 순환군의 부분군의 (3)에 의해 그것은 정확히 $d' \mid d$일 때이다. $e' = e \cdot c$인 정수 $c$가 있으면 $e \cdot d = e \cdot c \cdot d'$이므로 소거 법칙에 의해 $d = c \cdot d'$, 곧 $d' \mid d$이다. 거꾸로 $d = c \cdot d'$이면 $e \cdot c \cdot d' = e' \cdot d'$이므로 $e' = e \cdot c$, 곧 $e \mid e'$이다. 따라서 $K_e \subseteq K_{e'}$인 것은 정확히 $e \mid e'$일 때이다.

이때 $E$가 $Q$의 유한 확대이므로 $K_{e'}$도 $Q$의 유한 확대이고(확대체의 (2)의 (iii)), $K_e$는 $Q \subseteq K_e \subseteq K_{e'}$인 체이다. [[tower-law|탑 법칙]]의 (3)의 (i)을 $K_{e'}$, $K_e$, $Q$에 쓰면 $K_{e'}$은 $K_e$의 유한 확대이고 $e' = [K_{e'} : K_e] \cdot e$이다. $e' = e \cdot c$이고 $e \ne 0$이므로 소거 법칙에 의해 $[K_{e'} : K_e] = c$이다.

**(5).** $Q$는 중간체이고 확대체의 (2)의 (ii)에 의해 $[Q : Q] = 1$이므로 (2)의 유일성에 의해 $K_1 = Q$이다. $E$는 중간체이고 $[E : Q] = p - 1$이므로 $K_{p-1} = E$이다.

$p = 2m + 1$이라 하자. $p \ge 2$이므로 $m \ge 1$이고, $p - 1 = m \cdot 2$이므로 $m \in \mathrm{Div}(p - 1)$이다. 또 $m \ge 1$이므로 $p = 2m + 1 \ge 3$이다. 원분체의 갈루아 군의 (5)의 (ii)에 의해 $L = \{z \in E : \overline{z} = z\}$는 중간체이고 $2\,[L : Q] = \varphi(p) = 2m$이며 $L = Q(\omega + \omega^{-1})$이다. 소거 법칙에 의해 $[L : Q] = m$이므로 (2)의 유일성에 의해 $L = K_m$이다.

**(6).** $0 \le j \le k$이면 $2^k = 2^j \cdot 2^{k-j}$이므로 $2^j \in \mathrm{Div}(p - 1)$이다. $0 \le j \le k - 1$이면 $2^{j+1} = 2^j \cdot 2$이므로 (4)에 의해 $K_{2^j} \subseteq K_{2^{j+1}}$이고 $[K_{2^{j+1}} : K_{2^j}] = 2$이다. 양 끝은 (5)에 의해 $K_{2^0} = K_1 = Q$이고 $K_{2^k} = K_{p-1} = E$이다.
:::

## 예시와 반례

:::example[p = 7 의 중간체 넷]
$7 - 1 = 6$이고 $\mathrm{Div}(6) = \{1, 2, 3, 6\}$이므로 (3)에 의해 $7$번째 원분체의 중간체는 $K_1 = \iota(\mathbb{Q})$, $K_2$, $K_3$, $K_6 = E$의 넷입니다. $3$의 거듭제곱을 법 $7$로 줄이면 $3, 2, 6, 4, 5, 1$이므로 $3$은 법 $7$의 원시근이고, (1)에 의해 $\sigma_3$이 $G$를 생성합니다. (4)에 의해 $K_2$와 $K_3$은 서로를 포함하지 않습니다($2 \nmid 3$, $3 \nmid 2$). (5)에 의해 $K_3$은 $7$번째 원분체 안의 실수 전체입니다. $K_2$는 (2)의 (ii)에서 $d = 3$으로 둔 것이고, $a^3 \equiv 1 \pmod 7$인 $1 \le a \le 6$은 $a = 1, 2, 4$이므로 $K_2$는 $\sigma_2$와 $\sigma_4$가 고정하는 원소 전체입니다.
:::

:::example[p = 17 의 차수 2 사슬]
$17 - 1 = 16 = 2^4$이므로 (6)에 의해 $\iota(\mathbb{Q}) = K_1 \subseteq K_2 \subseteq K_4 \subseteq K_8 \subseteq K_{16} = E$이고 단계마다 차수가 $2$입니다. $3$의 거듭제곱을 법 $17$로 줄이면 $3^{16}$에서 처음으로 $1$이 되므로 $3$은 법 $17$의 원시근이고 $\sigma_3$이 $G$를 생성합니다. (3)에 의해 중간체는 이 다섯뿐입니다.
:::

:::counterexample[p = 13 의 중간체는 한 줄로 늘어서지 않는다]
$p = 5$와 $p = 7$에서 차수 $p - 1$은 $4$와 $6$이지만 중간체의 개수는 $|\mathrm{Div}(4)| = 3$과 $|\mathrm{Div}(6)| = 4$입니다. $p = 13$이면 $p - 1 = 12$이고 $\mathrm{Div}(12) = \{1, 2, 3, 4, 6, 12\}$이므로 중간체는 여섯 개이며, 그 가운데 $K_4$와 $K_6$은 서로를 포함하지 않습니다($4 \nmid 6$, $6 \nmid 4$). 그래서 $p - 1$이 $2$의 거듭제곱이 아니면 중간체가 (6)처럼 한 줄로 늘어서지 않습니다.
:::

## 역사와 맥락

가우스는 1801년의 *산술 연구*에서 $p$번째 원분체의 이런 중간체들을 "주기"라 부르는 합으로 만들어, $p - 1$이 $2$의 거듭제곱인 소수 $p$에서 정$p$각형을 자와 컴퍼스로 작도할 수 있음을 보였습니다. 정$17$각형이 그 첫 새 예입니다. (6)의 사슬이 그 증명의 뼈대입니다.

## 확인 질문

:::check[$p = 11$이면 중간체는 몇 개이고, $K_5$는 무엇인가?]
$\mathrm{Div}(10) = \{1, 2, 5, 10\}$이므로 (3)에 의해 중간체는 $4$개입니다. $11 = 2 \cdot 5 + 1$이므로 (5)에서 $m = 5$이고, $K_5 = \iota(\mathbb{Q})(\omega_{11} + \omega_{11}^{-1})$는 $11$번째 원분체 안의 실수 전체입니다.
:::

:::check[$p = 13$에서 $K_3$을 (2)의 (ii)의 꼴로 쓰려면 어떤 $a$들을 보아야 하는가?]
$12 = 3 \cdot 4$이므로 $d = 4$이고, $1 \le a \le 12$이며 $a^4 \equiv 1 \pmod{13}$인 $a$는 $1, 5, 8, 12$입니다. 따라서 $K_3$은 $\sigma_1$, $\sigma_5$, $\sigma_8$, $\sigma_{12}$가 모두 고정하는 원소 전체이고, (2)의 (i)에 의해 $\theta_{13}(\operatorname{Aut}(E/K_3)) = \{[1], [5], [8], [12]\}$는 원소가 $4$개입니다.
:::

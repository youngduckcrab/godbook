---
title: 원분체의 예
title_en: Examples of Cyclotomic Fields
aliases: [5번째 원분체, 7번째 원분체, 8번째 원분체, cos(2π/5), 원분체의 중간체의 예, examples of cyclotomic fields, intermediate fields of Q(ζ₈)]
kind: proposition
field: field-theory
msc: ["11R18", "12F10"]
level: undergrad
summary: "작은 n 에서 n번째 원분체의 중간체를 모두 구한다. n = 5 이면 중간체는 ι(ℚ), ι(ℚ)(√5), 원분체 자신의 셋이고 cos(2π/5) = (−1 + √5)/4 이다. n = 8 이면 ω₈ = (√2/2)(1 + i) 이고 중간체는 ι(ℚ)(i), ι(ℚ)(√2), ι(ℚ)(√2 i) 를 포함한 다섯이다. n = 7 이면 ω₇ + ω₇⁻¹ 의 최소다항식은 X³ + X² − 2X − 1 이고, ω₇ + ω₇² + ω₇⁴ 를 붙인 차수 2 의 중간체는 ι(ℚ)(√7 i) 이다."
requires: [prime-number, divisibility, congruence-modulo-n, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, order-modulo-n, primitive-root-modulo-n, finite-set, number-of-elements-is-unique, subset-of-finite-set, group, subgroup, cyclic-subgroup, subgroups-of-finite-cyclic-group, group-homomorphism, group-isomorphism, lagrange-theorem, ring, field, subfield, extension-field, tower-law, polynomial-ring, degree-of-a-polynomial, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, simple-algebraic-extension, automorphism-group-of-extension, fixed-field, order-of-galois-group, fundamental-theorem-of-galois-theory, square-root-exists, complex-number, complex-field, complex-conjugate, cosine-and-sine, definition-of-pi, trigonometric-values-and-pi-estimates, roots-of-unity, splitting-fields-in-complex-numbers, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible, cyclotomic-field, automorphisms-of-cyclotomic-field-into-units, galois-group-of-cyclotomic-field, subfields-of-cyclotomic-field-of-prime-order]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Example 23.11 (p.296); 21.5절 Exercises, 연습문제 3(b) (p.276); 23.5절 Exercises, 연습문제 4(g) (p.308)와 부록 B 의 그 힌트 (p.334); 4.5절 Exercises, 연습문제 3(l) (p.56); 4.2절, Example 4.26 (p.53)"
    checked: original
    note: "Example 23.11(p.296)은 ω = cos(2π/5) + i sin(2π/5) 에서 Q(ω) 의 자기동형 σᵢ(ω) = ωⁱ 을 들고 G(Q(ω)/Q) ≅ Z4 라고 한다. (1)의 (i)이 같은 군의 생성원을 σ₂ 로 정한다. 연습문제 21.5.3(b)(p.276)은 Q 위에서 x⁴ + 1 의 분해체를 구하라고 하고, 그 답이 (2)의 체 E = ι(ℚ)(ω₈) 이다. 연습문제 23.5.4(g)(p.308)은 x⁸ − 1 의 갈루아 군을 구하라고 하는데, 그 분해체도 (2)의 E 이고 갈루아 군은 원분체의 갈루아 군의 (1)에 의해 U(8) 과 동형이다. 부록 B 의 힌트(p.334)는 23.5.4 의 (g)에 'see Example 23.11' 이라고 적는다. 연습문제 4.5.3(l)(p.56)은 C* 에서 (1 + i)/√2 가 생성하는 부분군을 나열하라고 하는데, (2)의 (i)에 의해 (1 + i)/√2 = ω₈ 이므로 그 부분군은 μ₈ 이다. Example 4.26(p.53)은 원시 8제곱근을 ω = √2/2 + (√2/2)i, ω³, ω⁵, ω⁷ 로 나열하는데, 첫째가 (2)의 (i)의 ω₈ 이다."
  - ref: leinster-galois-theory
    loc: "1.1절, Example 1.1.7 (p.8), Example 1.1.12 (p.9); 5.3절 Ruler and compass constructions 의 끝, Digression 5.3.14 다음의 정다각형 문단 (p.82)"
    checked: original
    note: "Example 1.1.7(p.8)은 ω = e^{2πi/5} 에서 ω⁴ = 1/ω = ω̄ 라고 적는다. (1)의 증명이 ω + ω⁴ 를 ω + ω̄ 로 바꾸는 단계와 같다. Example 1.1.12(p.9)는 (ω, ω², ω³, ω⁴) 와 (ω², ω⁴, ω, ω³) 이 켤레라고 하고 증명을 뒤로 미루는데, 이 순서쌍은 (1)의 σ₂ 로 네 근을 옮긴 것이다. 5.3절 끝의 정다각형 문단(p.82)은 정p각형이 작도 가능하면 deg_Q(e^{2πi/p}) = p − 1 이 2 의 거듭제곱이라고 적는다. (1)의 cos(2π/5) 는 p = 5 일 때 그 문단의 꼭짓점 e^{2πi/5} 의 실수부이다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, May 2022 절의 Section III: Fields and Galois Theory 소절, Problem 7 의 풀이, source/main.ptx:24449–24450"
    checked: original
    note: "풀이는 원시 5제곱근 ζ = e^{2πi/5} 가 g(x) = x⁴ + x³ + x² + x + 1 의 근이라 하고 g 를 'the fourth cyclotomic polynomial' 이라 부른다. g 는 4번째가 아니라 5번째 원분다항식 Φ₅ 이다(4번째 원분다항식은 X² + 1 이다). 같은 문단의 [F : Q] = 4 는 (1)의 원분체의 차수 φ(5) = 4 와 같다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson·Macdonald 의 오류 대조, η 의 최소다항식과 n = 8 의 부분군 다시 셈, n ≤ 2 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$n$번째 원분체는 [[cyclotomic-field|원분체]], $\sigma_a$와 기본정리의 대응은 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]], $K_e$는 [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2)의 것이다. $\omega_n$은 [[roots-of-unity|1 의 n제곱근]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이고, $\cos$, $\pi$, 제곱근 $\sqrt{a}$는 [[cosine-and-sine|코사인과 사인]], [[definition-of-pi|원주율]], [[square-root-exists|제곱근의 존재]]의 것이다. 중간체는 $\iota(\mathbb{Q}) \subseteq K$인 원분체의 부분체 $K$이다.

1. ($n = 5$) $\omega = \omega_5$이고 $E = \iota(\mathbb{Q})(\omega)$라 하자.
   - (i) $2$는 법 $5$의 원시근이고, $\sigma_2$는 $\operatorname{Aut}(E/\iota(\mathbb{Q}))$의 생성원이다.
   - (ii) $\eta = \omega + \omega^4$이면 $\eta = \iota(2\cos(2\pi/5))$이고 $\eta^2 + \eta - 1 = 0$이며, $\cos(2\pi/5) = (-1 + \sqrt{5})/4$이다.
   - (iii) 중간체는 $\iota(\mathbb{Q})$, $\iota(\mathbb{Q})(\iota(\sqrt{5}))$, $E$의 셋이고, $K_2 = \iota(\mathbb{Q})(\eta) = \iota(\mathbb{Q})(\iota(\sqrt{5}))$이다.
2. ($n = 8$) $\omega = \omega_8$이고 $E = \iota(\mathbb{Q})(\omega)$라 하자.
   - (i) $\omega = \iota(\sqrt{2}/2)(1 + i)$이고, $\omega^2 = i$, $\omega + \omega^{-1} = \iota(\sqrt{2})$, $\omega + \omega^3 = \iota(\sqrt{2})\,i$이다.
   - (ii) $U(8)$의 부분군은 $\{[1]\}$, $\{[1], [3]\}$, $\{[1], [5]\}$, $\{[1], [7]\}$, $U(8)$의 다섯이다.
   - (iii) 중간체는 $\iota(\mathbb{Q})$, $\iota(\mathbb{Q})(i)$, $\iota(\mathbb{Q})(\iota(\sqrt{2}))$, $\iota(\mathbb{Q})(\iota(\sqrt{2})\,i)$, $E$의 다섯이다. 가운데 셋은 $\iota(\mathbb{Q})$ 위의 차수가 $2$이고, 차례로 $\{\sigma_1, \sigma_5\}$, $\{\sigma_1, \sigma_7\}$, $\{\sigma_1, \sigma_3\}$의 고정체이다.
3. ($n = 7$) $\omega = \omega_7$이고 $E = \iota(\mathbb{Q})(\omega)$라 하자.
   - (i) $\eta = \omega + \omega^{-1}$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 $X^3 + X^2 - 2X - 1$이고, $K_3 = \iota(\mathbb{Q})(\eta)$이다.
   - (ii) $\gamma = \omega + \omega^2 + \omega^4$이면 $\gamma^2 + \gamma + 2 = 0$이고 $\gamma \notin \iota(\mathbb{Q})$이며 $K_2 = \iota(\mathbb{Q})(\gamma)$이다. 또 $\delta = 2\gamma + 1$이면 $\delta^2 = -7$이고 $\delta$는 $\iota(\sqrt{7})\,i$나 $-\iota(\sqrt{7})\,i$이며, $K_2 = \iota(\mathbb{Q})(\iota(\sqrt{7})\,i)$이다.
:::

:::english
1. ($n = 5$) With $\omega = \omega_5$ and $E = \iota(\mathbb{Q})(\omega)$: (i) $2$ is a primitive root modulo $5$ and $\sigma_2$ generates $\operatorname{Aut}(E/\iota(\mathbb{Q}))$; (ii) $\eta = \omega + \omega^4$ equals $\iota(2\cos(2\pi/5))$, satisfies $\eta^2 + \eta - 1 = 0$, and $\cos(2\pi/5) = (-1 + \sqrt{5})/4$; (iii) the intermediate fields are $\iota(\mathbb{Q})$, $\iota(\mathbb{Q})(\iota(\sqrt{5}))$ and $E$, and $K_2 = \iota(\mathbb{Q})(\eta) = \iota(\mathbb{Q})(\iota(\sqrt{5}))$.
2. ($n = 8$) With $\omega = \omega_8$: (i) $\omega = \iota(\sqrt{2}/2)(1 + i)$, $\omega^2 = i$, $\omega + \omega^{-1} = \iota(\sqrt{2})$, $\omega + \omega^3 = \iota(\sqrt{2})\,i$; (ii) the subgroups of $U(8)$ are $\{[1]\}$, $\{[1], [3]\}$, $\{[1], [5]\}$, $\{[1], [7]\}$ and $U(8)$; (iii) the intermediate fields are $\iota(\mathbb{Q})$, $\iota(\mathbb{Q})(i)$, $\iota(\mathbb{Q})(\iota(\sqrt{2}))$, $\iota(\mathbb{Q})(\iota(\sqrt{2})\,i)$ and $E$; the middle three have degree $2$ and are the fixed fields of $\{\sigma_1, \sigma_5\}$, $\{\sigma_1, \sigma_7\}$, $\{\sigma_1, \sigma_3\}$ respectively.
3. ($n = 7$) With $\omega = \omega_7$: (i) the minimal polynomial of $\eta = \omega + \omega^{-1}$ over $\iota(\mathbb{Q})$ is $X^3 + X^2 - 2X - 1$, and $K_3 = \iota(\mathbb{Q})(\eta)$; (ii) $\gamma = \omega + \omega^2 + \omega^4$ satisfies $\gamma^2 + \gamma + 2 = 0$, $\gamma \notin \iota(\mathbb{Q})$ and $K_2 = \iota(\mathbb{Q})(\gamma)$; moreover $\delta = 2\gamma + 1$ satisfies $\delta^2 = -7$, $\delta = \pm\iota(\sqrt{7})\,i$, and $K_2 = \iota(\mathbb{Q})(\iota(\sqrt{7})\,i)$.
:::

## 직관

원분체의 중간체를 구하는 일은 두 단계입니다. 먼저 $U(n)$의 부분군을 모두 적고, 원분체의 갈루아 군의 대응으로 중간체의 개수와 차수를 읽습니다. 다음으로 각 부분군이 고정하는 원소를 하나 찾습니다. 흔히 쓰는 방법은 "부분군의 원소들로 $\omega$를 옮긴 것을 모두 더한다"입니다. $n = 7$의 $\gamma = \omega + \omega^2 + \omega^4$은 $\{\sigma_1, \sigma_2, \sigma_4\}$로 $\omega$를 옮긴 세 값의 합이고, $n = 5$의 $\eta = \omega + \omega^4$는 $\{\sigma_1, \sigma_4\}$로 옮긴 두 값의 합입니다. 이런 합을 가우스는 주기(period)라 불렀습니다. 그 원소가 $\iota(\mathbb{Q})$에 들어 있지 않으면, 차수가 소수인 중간체에서는 그 원소 하나가 중간체 전체를 만듭니다. 합이 $\iota(\mathbb{Q})$에 들어 버릴 때도 있습니다. $n = 8$에서 $\{\sigma_1, \sigma_5\}$로 옮긴 합은 $\omega + \omega^5 = \omega - \omega = 0$이라서, (2)에서는 대신 $\omega^2 = i$를 썼습니다.

$n = 8$은 $U(8)$이 순환군이 아니라는 점에서 소수 $p$의 경우와 다릅니다. 원소가 $2$개인 부분군이 셋이라서 차수가 $2$인 중간체도 셋이고, [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2)처럼 "차수마다 하나"가 되지 않습니다.

## 증명

:::idea
부분군을 적고 기본정리의 대응으로 개수와 차수를 정한 뒤, 차수가 $2$나 $3$인 중간체에서는 그 안에 있고 $\iota(\mathbb{Q})$ 밖에 있는 원소 하나를 찾는다. 차수가 소수이면 그 원소를 붙인 체가 곧 중간체이다.
:::

:::proof
$Q = \iota(\mathbb{Q})$로 줄여 쓴다. 증명 내내 다음 사실을 쓴다.

**(L)** $K$가 $n$번째 원분체 $E$의 중간체이고 $[K : Q]$가 소수이며, $\beta \in K$이고 $\beta \notin Q$이면 $K = Q(\beta)$이다. 실제로 원분체의 (2)에 의해 $E$는 $Q$의 유한 확대이므로 [[extension-field|확대체]]의 (2)의 (iii)에 의해 $K$도 $Q$의 유한 확대이고, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $\beta$는 $Q$ 위에서 대수적이다. [[tower-law|탑 법칙]]의 (6)을 $K$와 $Q$에 쓰면 $K = Q(\beta)$이다.

또 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $Q$의 원소는 모두 실수인 복소수이므로, 허수부가 $0$이 아닌 복소수는 $Q$에 들지 않는다.

**(1).** $\varphi(5) = 4$이다. $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 3$, $2^4 = 16 \equiv 1 \pmod 5$이므로 $x^m \equiv 1 \pmod 5$인 가장 작은 자연수 $m$은 $4$이고, [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_5(2) = 4 = \varphi(5)$이다. $\gcd(2, 5) = 1$이므로 $2$는 법 $5$의 원시근이고, 소수 p 의 원분체의 중간체의 (1)에 의해 $\sigma_2$는 생성원이다. 이것이 (i)이다.

(ii) [[roots-of-unity|1 의 n제곱근]]의 정의에 의해 $\omega = \exp(i\,\iota(2\pi/5))$이고, [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\operatorname{Re}\omega = \cos(2\pi/5)$이다. 원분체의 (3)의 (i)에 의해 $\omega^4 = \overline{\omega}$이므로 [[complex-conjugate|켤레복소수]]의 (3)에 의해 $\eta = \omega + \overline{\omega} = 2\operatorname{Re}\omega = \iota(2\cos(2\pi/5))$이다. $\omega^5 = 1$이므로
$$
\begin{aligned}
\eta^2 + \eta - 1 &= (\omega^2 + 2 + \omega^3) \\
&\quad + (\omega + \omega^4) - 1 \\
&= 1 + \omega + \omega^2 + \omega^3 + \omega^4
\end{aligned}
$$
이고, 1 의 n제곱근의 (2)와 (6)에 의해 이 합은 $0$이다. $x = 2\cos(2\pi/5)$로 두면 $\iota$가 단사인 환 준동형이므로 $x^2 + x - 1 = 0$이고, $(2x + 1)^2 = 4(x^2 + x) + 1 = 5$이다. [[definition-of-pi|원주율]]의 (1)에 의해 $0 < \pi/2$이므로 $0 \le 2\pi/5 < \pi/2$이고, 원주율의 (2)의 (ii)에 의해 $\cos(2\pi/5) > 0$이다. 그래서 $2x + 1 > 0$이고, [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $2x + 1 = \sqrt{5}$이다. 따라서 $\cos(2\pi/5) = x/2 = (-1 + \sqrt{5})/4$이다.

(iii) 소수 p 의 원분체의 중간체의 (3)에 의해 중간체는 $\mathrm{Div}(4) = \{1, 2, 4\}$에 대응하는 $K_1 = Q$, $K_2$, $K_4 = E$의 셋이다(그 (5)). $5 = 2 \cdot 2 + 1$이므로 그 (5)에서 $m = 2$이고 $K_2 = Q(\omega + \omega^{-1}) = Q(\eta)$이다($\omega^{-1} = \omega^4$). (ii)에 의해 $\iota(\sqrt{5}) = \iota(2x + 1) = 2\eta + 1 \in Q(\eta)$이고 $\eta = (\iota(\sqrt{5}) - 1)/2$이다. $\iota(\sqrt{5}) \in E$는 $Q$ 위에서 대수적이므로(유한 확대와 대수적 확대의 (3)) [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $Q(\iota(\sqrt{5})) \subseteq Q(\eta)$이고, 같은 (1)에 의해 $Q(\eta) \subseteq Q(\iota(\sqrt{5}))$이다.

**(2).** (i) $2\pi/8 = \pi/4$이므로 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (1)에 의해 $\omega = \exp(i\pi/4) = \iota(\sqrt{2}/2)(1 + i)$이다. 원분체의 (4)의 (i)을 $8 = 4 \cdot 2$에 쓰면 $\omega^2 = \omega_4$이고, $2\pi/4 = \pi/2$이므로 원주율의 (3)의 (ii)에 의해 $\omega_4 = \exp(i\pi/2) = i$이다. 원분체의 (3)의 (i)과 켤레복소수의 (1)에 의해 $\omega^{-1} = \overline{\omega} = \iota(\sqrt{2}/2)(1 - i)$이므로 $\omega + \omega^{-1} = \iota(\sqrt{2})$이다. $\omega^3 = \omega^2\omega = i\,\iota(\sqrt{2}/2)(1 + i) = \iota(\sqrt{2}/2)(-1 + i)$이므로 $\omega + \omega^3 = \iota(\sqrt{2}/2) \cdot 2i = \iota(\sqrt{2})\,i$이다.

(ii) [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $U(8) = \{[1], [3], [5], [7]\}$이고 그 (5)에 의해 원소가 $4$개이다. $3^2 = 9$, $5^2 = 25$, $7^2 = 49$는 법 $8$로 $1$과 합동이므로 모든 $x \in U(8)$에서 $x^2 = [1]$이다. $H$가 $U(8)$의 부분군이면 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H|$는 $4$를 나누므로 $1$, $2$, $4$ 가운데 하나이다. $|H| = 1$이면 $H = \{[1]\}$이고, $|H| = 4$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $H = U(8)$이다. $|H| = 2$이면 $H = \{[1], x\}$인 $x \ne [1]$이 있으므로 $H$는 $\{[1], [3]\}$, $\{[1], [5]\}$, $\{[1], [7]\}$ 가운데 하나이다. 거꾸로 $x \ne [1]$이면 $\{[1], x\}$는 항등원을 포함하고 $x \cdot x = [1]$, $x^{-1} = x$이므로 곱과 역원에 닫혀 있어 부분군이다. 따라서 부분군은 진술의 다섯이다.

(iii) $E$는 원분체의 갈루아 군의 (4)의 설정에 있으므로, 그 (4)의 (i)에 의해 중간체는 $U(8)$의 부분군과 일대일로 대응하여 다섯이다. 부분군 $S$에 대응하는 중간체 $K$는 $[a] \in S$인 모든 $\sigma_a$가 고정하는 원소 전체이고, 그 (4)의 (iii)과 $\varphi(8) = 4$에 의해 $[K : Q] \cdot |S| = 4$이다. $S = U(8)$이면 $[K : Q] = 1$이므로 확대체의 (2)의 (ii)에 의해 $K = Q$이고, $S = \{[1]\}$이면 $K$는 $\sigma_1 = i_E$가 고정하는 원소 전체인 $E$이다. 원소가 $2$개인 $S$에서는 $[K : Q] = 2$이다.

- $S = \{[1], [7]\}$이면 원분체의 갈루아 군의 (5)에 의해 $\sigma_7$은 켤레이고, 그 (5)의 (ii)에 의해 $K = Q(\omega + \omega^{-1}) = Q(\iota(\sqrt{2}))$이다.
- $S = \{[1], [5]\}$이면, $\sigma_5$는 환 준동형이고 $\sigma_5(\omega) = \omega^5$이므로 $\sigma_5(i) = \sigma_5(\omega^2) = \omega^{10} = \omega^2 = i$이다. 그래서 $i \in K$이고, $\operatorname{Im} i = 1 \ne 0$이므로 $i \notin Q$이다. (L)에 의해 $K = Q(i)$이다.
- $S = \{[1], [3]\}$이면 $\beta = \omega + \omega^3$에서 $\sigma_3(\beta) = \omega^3 + \omega^9 = \omega^3 + \omega = \beta$이므로 $\beta \in K$이다. (i)에 의해 $\beta = \iota(\sqrt{2})\,i$이고 그 허수부 $\sqrt{2}$는 $0$이 아니므로 $\beta \notin Q$이다. (L)에 의해 $K = Q(\beta) = Q(\iota(\sqrt{2})\,i)$이다.

**(3).** (i) $\omega^7 = 1$이므로 $\eta = \omega + \omega^6$이고
$$
\begin{aligned}
\eta^2 &= \omega^2 + 2 + \omega^5, \\
\eta^3 &= \omega^3 + 3\omega + 3\omega^6 + \omega^4
\end{aligned}
$$
이다. 따라서 $\eta^3 + \eta^2 - 2\eta - 1 = 1 + \omega + \omega^2 + \cdots + \omega^6$이고, 1 의 n제곱근의 (2)와 (6)에 의해 이것은 $0$이다. $7 = 2 \cdot 3 + 1$이므로 소수 p 의 원분체의 중간체의 (5)에서 $m = 3$이고 $K_3 = Q(\eta)$, $[K_3 : Q] = 3$이다. 단순 대수적 확대의 (3)의 (iii)에 의해 $\eta$의 $Q$ 위의 차수는 $3$이다. $X^3 + X^2 - 2X - 1$은 $\eta$를 근으로 갖는 $Q$ 위의 모닉 다항식이고 차수가 $3$이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (iii)에 의해 $\eta$의 최소다항식이다.

(ii) $\gamma' = \omega^3 + \omega^5 + \omega^6$으로 두면 1 의 n제곱근의 (6)에 의해 $1 + \gamma + \gamma' = 0$, 곧 $\gamma' = -1 - \gamma$이다. $\omega^8 = \omega$이므로
$$
\begin{aligned}
\gamma^2 &= (\omega^2 + \omega^4 + \omega^8) \\
&\quad + 2(\omega^3 + \omega^5 + \omega^6) \\
&= \gamma + 2\gamma' = -\gamma - 2
\end{aligned}
$$
이고, 곧 $\gamma^2 + \gamma + 2 = 0$이다. $\gamma = \iota(q)$인 유리수 $q$가 있다면 $\iota$가 단사인 환 준동형이므로 $q^2 + q + 2 = 0$이어야 하지만, $q^2 + q + 2 = (q + 1/2)^2 + 7/4 > 0$이다. 따라서 $\gamma \notin Q$이다.

$a^3 \equiv 1 \pmod 7$인 $1 \le a \le 6$은 $a = 1, 2, 4$이다($2^3 = 8$, $4^3 = 64$는 법 $7$로 $1$과 합동이고, $3^3 = 27$, $5^3 = 125$, $6^3 = 216$은 각각 $6$, $6$, $6$과 합동이다). $6 = 2 \cdot 3$이므로 소수 p 의 원분체의 중간체의 (2)의 (ii)에서 $e = 2$, $d = 3$으로 두면 $K_2$는 $\sigma_1$, $\sigma_2$, $\sigma_4$가 모두 고정하는 원소 전체이다. $\sigma_2(\gamma) = \omega^2 + \omega^4 + \omega^8 = \gamma$이고, 원분체의 갈루아 군의 (2)의 (ii)에 의해 $\sigma_4 = \sigma_2\sigma_2$이므로 $\sigma_4(\gamma) = \gamma$이다. 그래서 $\gamma \in K_2$이고, $[K_2 : Q] = 2$이므로 (L)에 의해 $K_2 = Q(\gamma)$이다.

$\delta = 2\gamma + 1$이면 $\delta^2 = 4(\gamma^2 + \gamma) + 1 = -8 + 1 = -7$이다. $\rho = \iota(\sqrt{7})\,i$로 두면 $\rho^2 = \iota(7) \cdot (-1) = -7$이므로 $(\delta - \rho)(\delta + \rho) = \delta^2 - \rho^2 = 0$이고, $\mathbb{C}$가 체이므로 $\delta = \rho$이거나 $\delta = -\rho$이다. $\delta = 2\gamma + 1 \in Q(\gamma)$이고 $\gamma = (\delta - 1)/2$이므로 단순 대수적 확대의 (1)에 의해 $Q(\gamma) = Q(\delta)$이며, $\rho = \pm\delta$이므로 같은 방법으로 $Q(\delta) = Q(\rho)$이다. 따라서 $K_2 = Q(\iota(\sqrt{7})\,i)$이다.
:::

## 예시와 반례

:::counterexample[n = 8 에는 차수 2 인 중간체가 셋 있다]
[[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (2)는 $p$번째 원분체에서 차수가 정해지면 중간체가 하나로 정해진다는 것입니다. $8$은 소수가 아니고, (2)의 (iii)에 의해 $8$번째 원분체에는 차수가 $2$인 중간체가 $\iota(\mathbb{Q})(i)$, $\iota(\mathbb{Q})(\iota(\sqrt{2}))$, $\iota(\mathbb{Q})(\iota(\sqrt{2})\,i)$의 셋입니다. 그 까닭은 $U(8)$이 순환군이 아니어서 원소가 $2$개인 부분군이 셋이라는 데 있습니다.
:::

:::example[n = 5 에서 η 의 켤레]
(1)의 $\eta$의 $\iota(\mathbb{Q})$ 위의 최소다항식은 $X^2 + X - 1$입니다. $K_2 = \iota(\mathbb{Q})(\eta)$이고 $[K_2 : \iota(\mathbb{Q})] = 2$이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $\eta$의 차수는 $2$이고, 모닉이며 차수가 $2$인 $X^2 + X - 1$이 그 최소다항식입니다. $\sigma_2(\eta) = \omega^2 + \omega^8 = \omega^2 + \omega^3$이고 $\eta + \sigma_2(\eta) = -1$이므로 $\sigma_2(\eta) = -1 - \eta = \iota((-1 - \sqrt{5})/2)$는 그 다항식의 다른 근입니다. 생성원 $\sigma_2$는 $K_2$를 고정하지 않고 $\sqrt{5}$의 부호를 바꿉니다.
:::

## 역사와 맥락

(1)의 $\cos(2\pi/5) = (-1 + \sqrt{5})/4$는 정오각형을 자와 컴퍼스로 그리는 고전적인 방법의 근거이고, (3)의 (i)은 정칠각형의 꼭짓점 좌표 $\cos(2\pi/7)$의 두 배가 기약 삼차식 $X^3 + X^2 - 2X - 1$의 근이라는 것입니다($\eta = \omega_7 + \overline{\omega_7}$이 그 수를 $\iota$로 옮긴 것입니다). $\omega + \omega^2 + \omega^4$ 같은 합을 써서 원분체의 중간체를 하나씩 쌓아 가는 방법은 가우스가 1801년 *산술 연구*에서 정$17$각형을 다룰 때 쓴 것입니다.

## 확인 질문

:::check[$n = 8$에서 $\iota(\mathbb{Q})(i)$에 대응하는 $U(8)$의 부분군은?]
(2)의 (iii)에 의해 $\iota(\mathbb{Q})(i)$는 $\{\sigma_1, \sigma_5\}$의 고정체이므로 대응하는 부분군은 $\{[1], [5]\}$입니다. 실제로 $\sigma_3(i) = \omega^6 = -i$이고 $\sigma_7(i) = \overline{i} = -i$이므로 $\sigma_3$과 $\sigma_7$은 $i$를 고정하지 않습니다.
:::

:::check[$12$번째 원분체의 중간체는 몇 개인가?]
$U(12) = \{[1], [5], [7], [11]\}$이고 $5^2$, $7^2$, $11^2$는 법 $12$로 $1$과 합동이므로, (2)의 (ii)와 같은 논법으로 $U(12)$의 부분군은 $\{[1]\}$, 원소가 $2$개인 셋, $U(12)$의 다섯입니다. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 (4)의 (i)에 의해 중간체도 다섯 개입니다.
:::

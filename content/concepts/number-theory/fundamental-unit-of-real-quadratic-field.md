---
title: 실이차체의 기본 가역원
title_en: The Fundamental Unit of a Real Quadratic Field
aliases: [기본 가역원, ε_d, 실이차 수체의 가역원군, fundamental unit, unit group of a real quadratic field]
kind: theorem
field: number-theory
msc: ["11R11", "11R27", "11D09"]
level: undergrad
summary: d > 1 이면 𝒪_d 의 가역원 가운데 실수로서 1 보다 큰 것 중 가장 작은 ε_d 가 하나 있고, 𝒪_d 의 가역원은 정확히 ±ε_dⁿ (n ∈ ℤ) 이다. 1 보다 큰 가역원 (a + b√d)/2 의 크기는 a 의 크기와 같은 순서이므로, ε_d 는 a² − db² = ±4 를 만족하는 가장 작은 자연수 a 로 찾는다. d ≡ 2, 3 (mod 4) 이면 ε_d 는 음의 펠 방정식에 해가 없을 때 펠 방정식의 기본해, 해가 있을 때 그 가장 작은 양의 해와 같은 수이다.
requires: [squarefree-integer-for-quadratic-fields, prime-number, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, archimedean-property, well-ordering-principle, complex-field, field, finite-products-in-a-commutative-ring, quadratic-field-in-reals, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, subrings-z-sqrt-d-in-ring-of-integers, real-quadratic-integers, pell-equation, existence-of-pell-solutions, fundamental-solution-of-pell, negative-pell-equation, units-of-quadratic-integer-ring]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Unit groups of quadratic extensions 절, th_quad_rings_units source/s_quad_ring_units.ptx:61–83, d_fund_unit :84–91, lem_quad_ring_units :95–167, (1)⇒(2) 의 증명 :171–176, cor_quad_ring_units :178–217"
    checked: original
    note: "th_quad_rings_units 는 양의 제곱 인수가 없는 d 에서 O_K^* ∩ (1, ∞) 에 가장 작은 원소 ε_d 가 있고 O_K^* = {±ε_dⁿ : n ∈ Z} 라고 진술한다. 이 항목의 (4), (5)와 같은 진술이다. d_fund_unit 은 O_K^* = {±εⁿ} 인 ε 을 모두 'a fundamental unit' 이라 부르고, 이 항목의 기본 가역원은 그 가운데 1 보다 큰 하나이다. lem_quad_ring_units 는 u ≠ ±1 인 가역원 u 에 대하여 u, −u, u⁻¹, −u⁻¹ 이 네 구간 (−∞, −1), (−1, 0), (0, 1), (1, ∞) 에 하나씩 들고, u > 1 인 것은 정확히 두 좌표가 양수일 때라고 한다. 이 항목의 (2)와 같은 내용이다. (1)⇒(2) 의 증명(171–176행)은 1 보다 큰 가역원을 얻는 데서 끝나고, 가장 작은 원소가 있다는 것과 O_K^* = {±ε_dⁿ} 은 보이지 않는다. 앞 문단(178행)은 1 보다 큰 가역원의 크기를 둘째 좌표 q₂ 로 비교할 수 있다고 적는데, 바로 뒤 cor_quad_ring_units 는 첫째 좌표 q₁ 로 비교한다고 진술한다. 이 항목의 (3)과 같은 진술이다. 따름정리의 증명(192–216행)은 정리의 O_K^* = {±εⁿ} 을 써서 εⁿ 의 첫째 좌표가 커진다는 것을 보이고, r₁ > 1 인 경우와 r₁ = 1/2 인 경우를 다룬다. r₁ = 1 인 경우(예컨대 1 + √2)는 따로 적지 않는데, r₁ ≥ 1 이면 r₁ > 1 인 경우의 부등식이 그대로 성립한다. 192행의 'O_K ∩ (1, ∞)' 는 앞뒤에 비추어 O_K^* ∩ (1, ∞) 이다. 이 항목은 (3)을 (5)보다 먼저 두 원소의 몫으로 증명한다."
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Units 절 alg-NT/pell.tex:101; Finding fundamental units 절 :132–179, Theorem [Fundamental units of Pell's equations] :165–179; Pell's equation 절, Example [x² − 5y² = ±1] :192–224; 문제 prob:unit_cubed :244–250"
    checked: original
    note: "101행은 디리클레 가역원 정리의 u₁, …, u_s 의 선택을 fundamental units 라 부른다. 132–145행의 표는 d = 2, 3, 5, 6, 7, 10, 11 의 기본 가역원을 들고, 그 가운데 d = 6 의 5 + 2√6 은 예 'd = 6 의 기본 가역원 5 + 2√6' 과 같은 수이다. Theorem [Fundamental units of Pell's equations] 는 d ≡ 2, 3 (mod 4) 이면 x² − dy² = ±1 의 가장 작은 정수 해가, d ≡ 1 (mod 4) 이면 a² − db² = ±4 의 가장 작은 정수 해의 (a + b√d)/2 가 fundamental unit 이라고 진술하고 증명은 하지 않는다. 이 항목의 (4)가 a 로 진술한 것과 같은 내용이다. 178행은 '가장 작다'를 |y| 로 정해도 된다고 적는데, d = 5 에서 (1 + √5)/2 와 (3 + √5)/2 는 둘 다 y = 1/2 이다(반례 'd = 5 에서 √d 의 계수로 비교하기'). 정리는 d 를 'a squarefree integer' 라고만 적고 d > 1 을 적지 않는다. 192–224행의 예는 d = 5 에서 u = (1 + √5)/2 를 fundamental unit 으로 들고 −2 ≤ n ≤ 6 의 uⁿ 과 그 노름의 표를 적는다. 그 표의 n = 1, 2 인 두 줄이 반례 'd = 5 에서 √d 의 계수로 비교하기' 의 u₁ 과 u₁² = u₂ 이다. 244–250행의 문제는 양의 제곱 인수가 없는 d 의 fundamental unit u 가 ℤ[√d] 에 들거나, 아니면 uⁿ ∈ ℤ[√d] 인 것이 정확히 3 | n 일 때임을 보이라고 한다. 이 항목의 (6)은 d ≡ 2, 3 (mod 4) 이면 앞의 경우라는 것이다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.1절 Pell's Equation, pp.93–94, Exercise 8.2.1, p.94"
    checked: original
    note: "8.2.1절은 펠 방정식의 해가 정수환의 가역원군의 지표가 유한한 부분군을 이루고, 디리클레 가역원 정리에 의해 x, y 가 둘 다 음수는 아닌 해가 무한 순환군을 이룬다고 적는다. Sage 로 Q(√5) 의 가역원군이 C2 × Z 이고 생성원이 (√5 − 1)/2 임을 보인다. 이 생성원은 1 보다 작고, 이 항목의 기본 가역원 (1 + √5)/2 의 역원이다. 이어서 세제곱들의 부분군이 x, y 가 정수인 가역원을 준다고 적고, Exercise 8.2.1 은 ℚ(√5) 의 가역원 x + y√5 가운데 x, y 가 정수인 것이 부분군 S 를 이루고 S = U³ 임을 보이게 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 켤레 $\sigma_d$, 노름 $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 복소수의 실수부 $\operatorname{Re}$와 $\iota$는 [[complex-field|복소수체]]의 것이다. 가역원의 정수 지수 거듭제곱 $u^n$($n \in \mathbb{Z}$)은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)의 것이고, 실수의 거듭제곱 $r^n$($n \ge 0$)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 제곱수가 아닌 자연수 $d$에 대한 $\mathbb{Z}[\sqrt{d}]$와 노름 $N_d$는 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이고, 펠 방정식과 음의 펠 방정식, 그 양의 해는 [[pell-equation|펠 방정식]]의 것, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다.

**설정.** $d$는 $1$보다 큰 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). [[quadratic-field|이차 수체]]의 (3)에 의해 $\iota(\mathbb{Q})(\sqrt{d})$의 원소는 모두 실수인 복소수이고, 그 크기는 실수부 $\operatorname{Re}$로 비교한다.

다음이 성립한다.

1. (실수부) 모든 $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$에 대하여 $\alpha = \iota(\operatorname{Re}\alpha)$이고 $\operatorname{Re}(\alpha + \beta) = \operatorname{Re}\alpha + \operatorname{Re}\beta$, $\operatorname{Re}(\alpha\beta) = \operatorname{Re}\alpha \cdot \operatorname{Re}\beta$, $\operatorname{Re} 1 = 1$이다. $\operatorname{Re}\alpha = \operatorname{Re}\beta$인 것은 정확히 $\alpha = \beta$일 때이다. 유리수 $x$, $y$로 $\alpha = x + y\sqrt{d}$이면 $\operatorname{Re}\alpha$는 실수 $x + y\sqrt{d}$이고 $\operatorname{Re}\sigma_d(\alpha)$는 실수 $x - y\sqrt{d}$이며
   $$
   \operatorname{Re}\alpha \cdot \operatorname{Re}\sigma_d(\alpha) = \operatorname{Nm}_d(\alpha)
   $$
   이다. $u \in \mathcal{O}_d^{\times}$이면 $\operatorname{Re} u \ne 0$, $\operatorname{Re}(u^{-1}) = (\operatorname{Re} u)^{-1}$이고, $0$ 이상인 모든 정수 $n$에서 $\operatorname{Re}(u^n) = (\operatorname{Re} u)^n$이다.
2. ($1$보다 큰 가역원) $u \in \mathcal{O}_d^{\times}$라 하고, [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (3)의 (iii)대로 $u = \frac{a + b\sqrt{d}}{2}$($a$, $b$는 정수)라 쓰자.
   - (i) $\operatorname{Re} u > 1$인 것은 정확히 $a \ge 1$이고 $b \ge 1$일 때이다. 이때 $-1 < \operatorname{Re}\sigma_d(u) < 1$이다.
   - (ii) $u \ne 1$이고 $u \ne -1$이면, 네 가역원 $u$, $-u$, $\sigma_d(u)$, $-\sigma_d(u)$ 가운데 실수부가 $1$보다 큰 것은 정확히 하나이다.
3. (크기의 비교) $u_1 = \frac{a_1 + b_1\sqrt{d}}{2}$, $u_2 = \frac{a_2 + b_2\sqrt{d}}{2}$($a_1, b_1, a_2, b_2$는 정수)가 $\mathcal{O}_d$의 가역원이고 $\operatorname{Re} u_1 > 1$, $\operatorname{Re} u_2 > 1$이라 하자. $\operatorname{Re} u_1 < \operatorname{Re} u_2$인 것은 정확히 $a_1 < a_2$일 때이고, $u_1 = u_2$인 것은 정확히 $a_1 = a_2$일 때이다.
4. (기본 가역원) 실수부가 $1$보다 큰 $\mathcal{O}_d$의 가역원 가운데 실수부가 가장 작은 것 $\varepsilon$이 정확히 하나 있다. 곧 $\varepsilon \in \mathcal{O}_d^{\times}$, $\operatorname{Re}\varepsilon > 1$이고, 실수부가 $1$보다 큰 모든 $u \in \mathcal{O}_d^{\times}$에서 $\operatorname{Re}\varepsilon \le \operatorname{Re} u$인 $\varepsilon$이 하나뿐이다. $\varepsilon = \frac{a_0 + b_0\sqrt{d}}{2}$이면 $a_0$은 $a^2 - db^2$이 $4$이거나 $-4$인 자연수 $b$가 있는 자연수 $a$ 가운데 가장 작은 것이고, $b_0$은 $a_0^2 - db_0^2$이 $4$이거나 $-4$인 하나뿐인 자연수이다.
5. (가역원 전체) $\varepsilon$이 (4)의 것이면
   $$
   \begin{aligned}
   \mathcal{O}_d^{\times} &= \{\varepsilon^n : n \in \mathbb{Z}\} \\
   &\quad \cup \{-\varepsilon^n : n \in \mathbb{Z}\}
   \end{aligned}
   $$
   이고, 각 $u \in \mathcal{O}_d^{\times}$마다 $u = \varepsilon^n$이거나 $u = -\varepsilon^n$인 정수 $n$과 부호가 정확히 하나씩 있다. 실수부가 $1$보다 큰 $\mathcal{O}_d$의 가역원은 정확히 $\varepsilon^n$($n$은 자연수)이다.
6. (펠 방정식과 같은 수) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$라 하자. [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (4)의 (i)에 의해 $d$는 제곱수가 아닌 자연수이다. (4)의 $\varepsilon$에 대하여 $\varepsilon = \iota(x_0 + y_0\sqrt{d})$인 자연수 $x_0$, $y_0$이 있고 다음이 성립한다.
   - (i) 음의 펠 방정식 $x^2 - dy^2 = -1$에 해가 없으면 $(x_0, y_0)$은 펠 방정식 $x^2 - dy^2 = 1$의 기본해이고 $\operatorname{Nm}_d(\varepsilon) = 1$이다.
   - (ii) 음의 펠 방정식에 해가 있으면 $(x_0, y_0)$은 음의 펠 방정식의 양의 해 가운데 [[negative-pell-equation|음의 펠 방정식]]의 (2)의 (i)의 가장 작은 것 $(p_{L-1}, q_{L-1})$이고 $\operatorname{Nm}_d(\varepsilon) = -1$이며, $\varepsilon^2 = \iota(x_1 + y_1\sqrt{d})$이다. 여기서 $(x_1, y_1)$은 펠 방정식의 기본해이다.
   - (iii) $\operatorname{Nm}_d(\varepsilon) = -1$인 것은 정확히 음의 펠 방정식에 해가 있을 때이고, 또 정확히 $\sqrt{d}$의 연분수 전개의 가장 작은 주기 $L$이 홀수일 때이다.

**기본 가역원.** (4)의 $\varepsilon$을 $\mathcal{O}_d$의 **기본 가역원**(fundamental unit)이라 하고 $\varepsilon_d$로 쓴다.
:::

:::english
Let $d > 1$ be squarefree; all elements of $\iota(\mathbb{Q})(\sqrt{d})$ are real complex numbers, compared through $\operatorname{Re}$.

1. $\operatorname{Re}$ is an injective ring homomorphism on the field, $\operatorname{Re}\alpha \cdot \operatorname{Re}\sigma_d(\alpha) = \operatorname{Nm}_d(\alpha)$, and it respects powers and inverses of units.
2. A unit $u = \frac{a + b\sqrt{d}}{2}$ has $\operatorname{Re} u > 1$ iff $a, b \ge 1$; if $u \ne \pm 1$, exactly one of $\pm u$, $\pm\sigma_d(u)$ exceeds $1$.
3. Units exceeding $1$ are ordered as their first coordinates $a$.
4. There is a unique unit $\varepsilon_d > 1$ smallest among units $> 1$, the **fundamental unit**; it is $\frac{a_0 + b_0\sqrt{d}}{2}$ with $a_0$ the least natural number for which $a^2 - db^2 = \pm 4$ has a natural solution $b$.
5. $\mathcal{O}_d^{\times} = \{\pm\varepsilon_d^n : n \in \mathbb{Z}\}$ with unique sign and exponent, and the units $> 1$ are $\varepsilon_d^n$, $n \ge 1$.
6. For $d \equiv 2, 3 \pmod 4$, $\varepsilon_d$ is the fundamental solution of Pell's equation if $x^2 - dy^2 = -1$ is unsolvable, and the least positive solution of $x^2 - dy^2 = -1$ otherwise; $\operatorname{Nm}_d(\varepsilon_d) = -1$ iff the period of $\sqrt{d}$ is odd.
:::

## 직관

$d > 1$이면 이차 수체는 실수 안에 들어 있어서 가역원을 크기로 줄 세울 수 있습니다. 가역원 $u$와 그 켤레의 곱은 $\pm 1$이므로 $u$가 $1$보다 크면 켤레는 $-1$과 $1$ 사이에 있고, 이것이 $u$의 두 좌표가 모두 양수라는 것과 같습니다. 그래서 $1$보다 큰 가역원은 좌표가 양수인 정수 해 $a^2 - db^2 = \pm 4$와 맞물리고, 해의 $a$가 작을수록 가역원도 작습니다. 정수의 가장 작은 원소를 잡듯 가장 작은 $a$를 잡으면 가장 작은 가역원 $\varepsilon_d$가 나옵니다.

이제 $1$보다 큰 가역원 $u$가 있으면 $\varepsilon_d$의 거듭제곱 사이 $\varepsilon_d^M \le u < \varepsilon_d^{M+1}$에 놓이고, $u\varepsilon_d^{-M}$은 $1$ 이상이고 $\varepsilon_d$보다 작은 가역원이 되어 $1$일 수밖에 없습니다. 그래서 $u$는 $\varepsilon_d$의 거듭제곱이고, 나머지 가역원은 부호와 역수로 얻어집니다. 정수 $x$, $y$에 대한 펠 방정식의 이야기는 $d \equiv 2, 3 \pmod 4$에서 이것과 같은 이야기입니다.

## 증명

:::idea
(1)은 $\iota$가 단사 환 준동형이라는 것이다. (2)는 $\operatorname{Re} u \cdot \operatorname{Re}\sigma_d(u) = \pm 1$에서 나온다. (3)은 $w = u_2u_1^{-1}$이 $1$보다 큰 가역원이 되는 것에서 첫째 좌표의 차를 계산한다. (4)는 펠 방정식의 해로 집합이 비어 있지 않음을 보이고 가장 작은 $a$를 잡는다. (5)는 거듭제곱이 한없이 커진다는 것과 가장 큰 지수 $M$이다. (6)은 (4)와 정수론 3 의 펠 방정식의 정리들을 맞춘다.
:::

:::proof
**(1)** [[quadratic-field|이차 수체]]의 (3)에 의해 $\alpha$는 실수인 복소수이므로 [[complex-field|복소수체]]의 (2)의 (iii)에 의해 $\alpha = \iota(\operatorname{Re}\alpha)$이다. 복소수체의 (2)에 의해 $\iota$는 단사 환 준동형이고 (2)의 (ii)에 의해 $\operatorname{Re}\iota(x) = x$이므로
$$
\begin{aligned}
\alpha\beta &= \iota(\operatorname{Re}\alpha)\,\iota(\operatorname{Re}\beta) \\
&= \iota(\operatorname{Re}\alpha \cdot \operatorname{Re}\beta)
\end{aligned}
$$
에서 $\operatorname{Re}(\alpha\beta) = \operatorname{Re}\alpha \cdot \operatorname{Re}\beta$이고, 합도 같다. $\operatorname{Re} 1 = \operatorname{Re}\iota(1) = 1$이다. $\operatorname{Re}\alpha = \operatorname{Re}\beta$이면 $\alpha = \iota(\operatorname{Re}\alpha) = \iota(\operatorname{Re}\beta) = \beta$이다.

$\alpha = x + y\sqrt{d}$이면 이차 수체의 (3)에 의해 $\alpha$는 실수 $x + y\sqrt{d}$를 $\iota$로 옮긴 것이므로 $\operatorname{Re}\alpha = x + y\sqrt{d}$이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의에 의해 $\sigma_d(\alpha) = x - y\sqrt{d}$이므로 같은 이유로 $\operatorname{Re}\sigma_d(\alpha) = x - y\sqrt{d}$이고, 두 실수의 곱은 $x^2 - dy^2$이며 이것은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_d(\alpha)$이다.

$u \in \mathcal{O}_d^{\times}$이면 $\operatorname{Re} u \cdot \operatorname{Re}(u^{-1}) = \operatorname{Re} 1 = 1$이므로 $\operatorname{Re} u \ne 0$이고 $\operatorname{Re}(u^{-1}) = (\operatorname{Re} u)^{-1}$이다. $\operatorname{Re}(u^0) = \operatorname{Re} 1 = 1 = (\operatorname{Re} u)^0$이고, $\operatorname{Re}(u^n) = (\operatorname{Re} u)^n$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (2)와 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Re}(u^{n+1}) &= \operatorname{Re}(u^n u) \\
&= (\operatorname{Re} u)^n \operatorname{Re} u = (\operatorname{Re} u)^{n+1}
\end{aligned}
$$
이다. 귀납법으로 $0$ 이상인 모든 $n$에서 성립한다.

**(2)** $s = \operatorname{Re} u$, $s' = \operatorname{Re}\sigma_d(u)$라 하자. (1)에 의해 $s = \frac{a + b\sqrt{d}}{2}$, $s' = \frac{a - b\sqrt{d}}{2}$이고, 정수환의 가역원의 (1)에 의해 $ss' = \operatorname{Nm}_d(u)$는 $1$이거나 $-1$이다. 따라서 [[absolute-value|절댓값]]의 (4)에 의해 $|s|\,|s'| = 1$이고, $s \ne 0$, $s' \ne 0$이며 절댓값의 (9)에 의해 $|s'| = |s|^{-1}$이다. 또 $d > 1$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{d} > \sqrt{1} = 1$이다.

(i) $s > 1$이라 하자. [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 $|s'| = s^{-1} < 1$이므로 절댓값의 (7)에 의해 $-1 < s' < 1$이다. 그러면 $a = s + s' > 1 + (-1) = 0$이므로 $a \ge 1$이고([[order-properties-of-reals|실수의 순서의 성질]]의 (10)과 [[prime-number|소수]]의 (Z1)), $b\sqrt{d} = s - s' > 1 - 1 = 0$이고 $\sqrt{d} > 0$이므로 $b > 0$, 곧 $b \ge 1$이다. 거꾸로 $a \ge 1$이고 $b \ge 1$이면 $s = \frac{a + b\sqrt{d}}{2} \ge \frac{1 + \sqrt{d}}{2} > \frac{1 + 1}{2} = 1$이다. 이때 앞에서처럼 $-1 < s' < 1$이다.

(ii) $u \ne \pm 1$이면 (1)에 의해 $s \ne \operatorname{Re}(\pm 1) = \pm 1$이므로 $|s| \ne 1$이다. 네 가역원 $u$, $-u$, $\sigma_d(u)$, $-\sigma_d(u)$([[units-of-quadratic-integer-ring|정수환의 가역원]]의 (2))의 실수부는 $s$, $-s$, $s'$, $-s'$이다. $|s| > 1$이면 $|s'| < 1$이므로 $s'$와 $-s'$는 $1$보다 작고, $s$와 $-s$ 가운데 정확히 하나가 $1$보다 크다(절댓값의 (1)). $|s| < 1$이면 $|s'| = |s|^{-1} > 1$이므로 같은 이유로 $s'$와 $-s'$ 가운데 정확히 하나만 $1$보다 크다.

**(3)** 먼저 $\operatorname{Re} u_1 < \operatorname{Re} u_2$이면 $a_1 < a_2$임을 보인다. $w = u_2u_1^{-1}$은 가역원이고 (1)에 의해 $\operatorname{Re} w = \operatorname{Re} u_2\,(\operatorname{Re} u_1)^{-1} > 1$이다. 정수환의 가역원의 (3)의 (iii)대로 $w = \frac{a + b\sqrt{d}}{2}$라 쓰면 (2)의 (i)에 의해 $a \ge 1$, $b \ge 1$이고, (2)의 (i)을 $u_1$에 쓰면 $a_1 \ge 1$, $b_1 \ge 1$이다. $u_2 = wu_1$을 전개하면
$$
u_2 = \frac{(aa_1 + dbb_1) + (ab_1 + ba_1)\sqrt{d}}{4}
$$
이고, [[quadratic-field|이차 수체]]의 (2)에 의해 유리수 좌표는 하나로 정해지므로 $2a_2 = aa_1 + dbb_1$이다. 따라서
$$
2a_2 - 2a_1 = a_1(a - 2) + dbb_1
$$
이다.

- $a \ge 2$이면 $a_1(a - 2) \ge 0$이고 $dbb_1 \ge 2 > 0$이므로 $a_2 > a_1$이다.
- $a = 1$이면 $w$가 가역원이므로 $1 - db^2$은 $4$이거나 $-4$이고, $db^2 > 0$이므로 $db^2 = 5$이다. $d \ge 2$이고 $b \ge 1$이므로 $b^2 \le \frac{5}{2}$, 곧 $b = 1$이고 $d = 5$이다. 그러면 $2a_2 - 2a_1 = 5b_1 - a_1$이다. $a_1^2 = 5b_1^2 \pm 4 \le 5b_1^2 + 4 < 25b_1^2$이고($b_1 \ge 1$이므로 $20b_1^2 > 4$), $a_1$과 $5b_1$이 양수이므로 실수의 순서의 성질의 (7)의 (iii)에 의해 $a_1 < 5b_1$이다. 따라서 $a_2 > a_1$이다.

$u_1$과 $u_2$의 자리를 바꾸면 $\operatorname{Re} u_2 < \operatorname{Re} u_1$이면 $a_2 < a_1$이다. $u_1 = u_2$이면 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (iii)과 이차 수체의 (2)의 좌표의 유일성에 의해 $a_1 = a_2$이다. 실수의 삼분법으로 세 경우 $\operatorname{Re} u_1 < \operatorname{Re} u_2$, $\operatorname{Re} u_1 = \operatorname{Re} u_2$(곧 (1)에 의해 $u_1 = u_2$), $\operatorname{Re} u_1 > \operatorname{Re} u_2$가 각각 $a_1 < a_2$, $a_1 = a_2$, $a_1 > a_2$를 주므로, 거꾸로도 성립한다.

**(4)** $A$를 $a^2 - db^2$이 $4$이거나 $-4$인 자연수 $b$가 있는 자연수 $a$ 전체의 집합이라 하자. [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (4)의 (i)에 의해 $d$는 제곱수가 아닌 자연수이므로 [[existence-of-pell-solutions|펠 방정식의 해의 존재]]의 (3)에 의해 펠 방정식의 양의 해 $(x, y)$가 있고, $(2x)^2 - d(2y)^2 = 4$이므로 $2x \in A$이다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $A$의 가장 작은 원소 $a_0$이 있다. $a_0^2 - db_0^2 = \pm 4$인 자연수 $b_0$을 하나 잡고 $\varepsilon = \frac{a_0 + b_0\sqrt{d}}{2}$라 하면, 정수환의 가역원의 (3)의 (iii)에 의해 $\varepsilon \in \mathcal{O}_d^{\times}$이고 (2)의 (i)에 의해 $\operatorname{Re}\varepsilon > 1$이다.

$u \in \mathcal{O}_d^{\times}$이고 $\operatorname{Re} u > 1$이면 $u = \frac{a + b\sqrt{d}}{2}$에서 (2)의 (i)에 의해 $a$, $b$는 자연수이고, 정수환의 가역원의 (3)의 (iii)에 의해 $a^2 - db^2 = \pm 4$이므로 $a \in A$, 곧 $a_0 \le a$이다. (3)에 의해 $\operatorname{Re}\varepsilon \le \operatorname{Re} u$이다.

그런 $\varepsilon$이 둘이면 서로의 실수부 이하이므로 실수부가 같고, (1)에 의해 같은 원소이다. 마지막으로 $a_0^2 - db^2 = \pm 4$인 자연수 $b$로 만든 $\frac{a_0 + b\sqrt{d}}{2}$도 실수부가 $1$보다 큰 가역원이고 첫째 좌표가 $a_0$이므로 (3)에 의해 $\varepsilon$과 같고, 좌표의 유일성에 의해 $b = b_0$이다. 또 $\varepsilon$의 첫째 좌표는 위의 $a_0$이다.

**(5)** $r = \operatorname{Re}\varepsilon > 1$이라 하자. (1)에 의해 $0$ 이상인 $n$에서 $\operatorname{Re}(\varepsilon^n) = r^n$이다.

먼저 $r^{n+1} = r^n r > r^n$이고 $r^n \ge 1 + n(r - 1)$이다. 앞의 것은 $r^n > 0$과 $r > 1$에서, 뒤의 것은 귀납법으로 나온다. $n = 0$이면 등호이고, $r^n \ge 1 + n(r - 1)$이면
$$
\begin{aligned}
r^{n+1} = r^n r &\ge \bigl(1 + n(r - 1)\bigr)r \\
&\ge r + n(r - 1) \\
&= 1 + (n + 1)(r - 1)
\end{aligned}
$$
이다(둘째 부등호는 $n(r - 1) \ge 0$과 $r \ge 1$에서). 따라서 $0 \le m < n$이면 $r^m < r^n$이다.

**$1$보다 큰 가역원.** $u \in \mathcal{O}_d^{\times}$이고 $s = \operatorname{Re} u > 1$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $s < N(r - 1)$인 자연수 $N$이 있고 $s < 1 + N(r - 1) \le r^N$이다. 집합 $\{n \in \mathbb{Z} : n \ge 0,\ r^n \le s\}$는 $0$을 포함하고($r^0 = 1 < s$), $n \ge N$이면 $r^n \ge r^N > s$이므로 $N$ 이하인 원소만 가진다. 정렬 원리의 (4)에 의해 가장 큰 원소 $M$이 있고 $r^M \le s < r^{M+1}$이다. $w = u\varepsilon^{-M}$은 가역원이고, $\varepsilon^{-M} = (\varepsilon^{-1})^M$의 실수부는 (1)에 의해 $(r^{-1})^M = (r^M)^{-1}$이므로([[power-of-a-real-number|실수의 거듭제곱]]의 (3)) $\operatorname{Re} w = s\,(r^M)^{-1}$이다. 따라서 $1 \le \operatorname{Re} w < r$이다. $\operatorname{Re} w > 1$이면 (4)에 의해 $r \le \operatorname{Re} w$이어서 어긋나므로 $\operatorname{Re} w = 1 = \operatorname{Re} 1$이고, (1)에 의해 $w = 1$, 곧 $u = \varepsilon^M$이다. $M = 0$이면 $u = 1$이 되어 $s > 1$에 어긋나므로 $M$은 자연수이다. 거꾸로 자연수 $n$에서 $\operatorname{Re}(\varepsilon^n) = r^n > r^0 = 1$이다.

**모든 가역원.** $\varepsilon^n$과 $-\varepsilon^n$은 가역원군([[units-of-quadratic-integer-ring|정수환의 가역원]]의 (2))의 원소이다. 거꾸로 $u \in \mathcal{O}_d^{\times}$라 하자. $u = \pm 1$이면 $u = \pm\varepsilon^0$이다. 아니면 (2)의 (ii)에 의해 $u$, $-u$, $\sigma_d(u)$, $-\sigma_d(u)$ 가운데 하나 $v$의 실수부가 $1$보다 크고, 앞 문단에 의해 $v = \varepsilon^n$($n$은 자연수)이다. 정수환의 가역원의 (1)에 의해 $u^{-1} = \iota(e)\sigma_d(u)$($e = \operatorname{Nm}_d(u) = \pm 1$)이므로 $\sigma_d(u) = \iota(e)u^{-1}$이다. 따라서 $u$는 $v$, $-v$, $\pm v^{-1}$ 가운데 하나이고, 그 각각은 $\pm\varepsilon^n$ 또는 $\pm\varepsilon^{-n}$이다.

**하나뿐이다.** $c\varepsilon^n = c'\varepsilon^m$($c, c' \in \{1, -1\}$, $n, m \in \mathbb{Z}$)이라 하자. 가환환의 유한 곱과 거듭제곱의 (8)의 지수법칙으로 $\varepsilon^{n-m} = c'c^{-1} \in \{1, -1\}$이다. $n \ne m$이면 $k = |n - m|$에 대하여 $\varepsilon^k$나 $\varepsilon^{-k} = (\varepsilon^k)^{-1}$이 $\pm 1$이므로 $\varepsilon^k$도 $\pm 1$이고, 그 실수부는 $\pm 1 \le 1$인데 앞 문단에 의해 $r^k > 1$이어서 어긋난다. 따라서 $n = m$이고, $\varepsilon^n \ne 0$이므로 $c = c'$이다.

**(6)** 정수환의 가역원의 (3)의 (iii)과 (4)에 의해 $\varepsilon = \frac{a_0 + b_0\sqrt{d}}{2}$이고 $a_0$, $b_0$은 자연수이다. $d \equiv 2, 3 \pmod 4$이므로 이차 수체의 정수환의 꼴의 (1)의 (i)에 의해 $x_0 = \frac{a_0}{2}$, $y_0 = \frac{b_0}{2}$는 정수이고 양수이므로 자연수이다. $x_0 + y_0\sqrt{d}$는 $\mathbb{Z}[\sqrt{d}]$의 원소이고 이차 수체의 (3)에 의해 $\varepsilon = \iota(x_0 + y_0\sqrt{d})$이다. 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_d(\varepsilon) = x_0^2 - dy_0^2 = \pm 1$이다.

펠 방정식이나 음의 펠 방정식의 양의 해 $(x, y)$에 대하여 $u = \iota(x + y\sqrt{d})$는 정수환의 가역원의 (3)의 (i)에 의해 가역원이고, (1)에 의해 $\operatorname{Re} u = x + y\sqrt{d} > 1$이다([[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (4)의 (i)). 따라서 (4)에 의해 $x_0 + y_0\sqrt{d} = \operatorname{Re}\varepsilon \le x + y\sqrt{d}$이다.

(ii) 음의 펠 방정식에 해가 있다고 하자. [[negative-pell-equation|음의 펠 방정식]]의 (1)에 의해 $L$은 홀수이고, 그 (2)의 (i)에 의해 $\eta = p_{L-1} + q_{L-1}\sqrt{d}$는 음의 펠 방정식의 양의 해 $(p_{L-1}, q_{L-1})$에서 온다. $\iota(\eta)$는 실수부가 $1$보다 큰 가역원이므로 (5)에 의해 $\iota(\eta) = \varepsilon^n$인 자연수 $n$이 있고, [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (2)의 (iv)에 의해 $-1 = \operatorname{Nm}_d(\iota(\eta)) = \operatorname{Nm}_d(\varepsilon)^n$이다. $\operatorname{Nm}_d(\varepsilon) = 1$이면 우변이 $1$이므로 $\operatorname{Nm}_d(\varepsilon) = -1$이다. 그러면 $(x_0, y_0)$은 음의 펠 방정식의 양의 해이고, 음의 펠 방정식의 (2)의 (i)에 의해 $\eta \le x_0 + y_0\sqrt{d}$이며, 앞 문단의 부등식에 의해 $x_0 + y_0\sqrt{d} \le \eta$이다. 두 실수가 같으므로 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (1)의 (iii)에 의해 $(x_0, y_0) = (p_{L-1}, q_{L-1})$이다. 끝으로 음의 펠 방정식의 (2)의 (ii)에 의해 $\eta^2 = x_1 + y_1\sqrt{d}$이므로 $\varepsilon^2 = \iota(\eta)^2 = \iota(\eta^2) = \iota(x_1 + y_1\sqrt{d})$이다.

(i) 음의 펠 방정식에 해가 없으면 $\operatorname{Nm}_d(\varepsilon) = x_0^2 - dy_0^2 \ne -1$이므로 $\operatorname{Nm}_d(\varepsilon) = 1$이고 $(x_0, y_0)$은 펠 방정식의 양의 해이다. 앞 문단의 부등식에 의해 펠 방정식의 모든 양의 해 $(x, y)$에서 $x_0 + y_0\sqrt{d} \le x + y\sqrt{d}$이므로, [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 (2)에 의해 $(x_0, y_0)$은 기본해이다.

(iii) (i)과 (ii)에 의해 $\operatorname{Nm}_d(\varepsilon) = -1$인 것은 정확히 음의 펠 방정식에 해가 있을 때이고, 음의 펠 방정식의 (1)에 의해 그것은 정확히 $L$이 홀수일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 6 의 기본 가역원 5 + 2√6]
(4)에 따라 $a^2 - 6b^2 = \pm 4$인 자연수 $b$가 있는 가장 작은 자연수 $a$를 찾습니다. $a = 1, \dots, 9$에서 $6b^2 = a^2 \mp 4$의 우변은 차례로 $-3$ 또는 $5$, $0$ 또는 $8$, $5$ 또는 $13$, $12$ 또는 $20$, $21$ 또는 $29$, $32$ 또는 $40$, $45$ 또는 $53$, $60$ 또는 $68$, $77$ 또는 $85$이고, 이 가운데 $6$의 배수인 $12$, $60$을 $6$으로 나눈 $2$, $10$은 제곱수가 아니며 $0$은 자연수 $b$를 주지 않습니다. $a = 10$이면 $100 - 4 = 96 = 6 \cdot 16$이므로 $b = 4$입니다. 따라서
$$
\varepsilon_6 = \frac{10 + 4\sqrt{6}}{2} = 5 + 2\sqrt{6}
$$
이고 $\operatorname{Nm}_6(\varepsilon_6) = 25 - 24 = 1$입니다. $6 \equiv 2 \pmod 4$이므로 (6)의 (iii)에 의해 음의 펠 방정식 $x^2 - 6y^2 = -1$에는 해가 없고, (6)의 (i)에 의해 $(5, 2)$는 펠 방정식 $x^2 - 6y^2 = 1$의 기본해입니다.
:::

:::example[d = 13 의 기본 가역원 (3 + √13)/2]
$a = 1$이면 $13b^2 = -3$ 또는 $5$, $a = 2$이면 $13b^2 = 0$ 또는 $8$이어서 자연수 $b$가 없고, $a = 3$이면 $9 - 13 = -4$이므로 $b = 1$입니다. 따라서 $\varepsilon_{13} = \frac{3 + \sqrt{13}}{2}$이고 노름은 $\frac{9 - 13}{4} = -1$입니다. $13 \equiv 1 \pmod 4$이어서 (6)은 쓰이지 않지만, (5)에 의해 $\mathcal{O}_{13}$의 가역원은 $\pm\bigl(\frac{3 + \sqrt{13}}{2}\bigr)^n$뿐입니다. 예컨대 $\varepsilon_{13}^2 = \frac{11 + 3\sqrt{13}}{2}$이고 그 노름은 $\frac{121 - 117}{4} = 1$입니다.
:::

:::counterexample[d = 5 에서 √d 의 계수로 비교하기]
$d \equiv 2, 3 \pmod 4$이면 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (5)에 의해 $1$보다 큰 가역원의 크기는 $\sqrt{d}$의 계수로도 비교됩니다. $d \equiv 1 \pmod 4$에서는 그렇지 않습니다. $d = 5$에서 $u_1 = \frac{1 + \sqrt{5}}{2}$와 $u_2 = \frac{3 + \sqrt{5}}{2}$는 노름이 $\frac{1 - 5}{4} = -1$, $\frac{9 - 5}{4} = 1$인 가역원이고 실수부가 $1$보다 큽니다. 둘의 $\sqrt{5}$의 계수는 모두 $\frac{1}{2}$이지만 $u_1 \ne u_2$이고 $\operatorname{Re} u_1 < \operatorname{Re} u_2$입니다. (3)이 말하듯 첫째 좌표 $a_1 = 1 < 3 = a_2$가 크기를 정합니다. 실제로 $u_1^2 = \frac{6 + 2\sqrt{5}}{4} = u_2$입니다.
:::

## 확인 질문

:::check[$d = 34$에서 $\operatorname{Nm}_{34}(\varepsilon_{34})$는 무엇인가?]
$1$입니다. $34 \equiv 2 \pmod 4$이므로 (6)의 (iii)을 쓸 수 있고, [[negative-pell-equation|음의 펠 방정식]]의 (4)에 의해 $d = 34$이면 $L = 4$로 짝수이고 $x^2 - 34y^2 = -1$에는 해가 없습니다. 그래서 $\operatorname{Nm}_{34}(\varepsilon_{34}) = 1$이고, (6)의 (i)에 의해 $\varepsilon_{34}$는 펠 방정식 $x^2 - 34y^2 = 1$의 기본해에서 옵니다.
:::

:::check[$1$보다 큰 가역원 가운데 노름이 $1$인 것만 모으면 가장 작은 것은 무엇인가?]
$\operatorname{Nm}_d(\varepsilon_d) = 1$이면 $\varepsilon_d$이고, $\operatorname{Nm}_d(\varepsilon_d) = -1$이면 $\varepsilon_d^2$입니다. (5)에 의해 $1$보다 큰 가역원은 $\varepsilon_d^n$($n \ge 1$)이고, [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (2)의 (iv)에 의해 그 노름은 $\operatorname{Nm}_d(\varepsilon_d)^n$입니다. 노름이 $-1$이면 이것이 $1$인 것은 $n$이 짝수일 때이고, 그 가운데 실수부가 가장 작은 것은 $n = 2$입니다.
:::

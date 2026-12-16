---
title: 반정수 좌표의 가역원과 펠 방정식
title_en: Units with Half-Integer Coordinates and Pell's Equation
aliases: [반정수 좌표의 가역원, 가역원의 세제곱, 기본 가역원과 펠 방정식의 기본해, units with half-integer coordinates, cube of a unit, fundamental unit and Pell's equation]
kind: theorem
field: number-theory
msc: ["11R11", "11R27", "11D09"]
level: undergrad
summary: d ≡ 1 (mod 4) 이면 𝒪_d 의 원소 (a + b√d)/2 는 a, b 가 둘 다 짝수일 때 ι(ℤ)[√d] 에 들고, 아니면 둘 다 홀수이다. d ≡ 1 (mod 8) 이면 모든 가역원이 ι(ℤ)[√d] 에 들고, 어느 경우든 가역원의 세제곱은 ι(ℤ)[√d] 에 든다. d > 1 이면 ε_d 와 ε_d³ 가운데 ι(ℤ)[√d] 에 드는 첫째 것이 그 환의 1 보다 큰 가장 작은 가역원이고, 정수론 3 의 펠 방정식의 기본해와 음의 펠 방정식의 가장 작은 양의 해를 준다. ε_d 자신이 펠 방정식의 기본해에서 오는 것은 정확히 ε_d ∈ ι(ℤ)[√d] 이고 노름이 1 일 때이다.
requires: [squarefree-integer-for-quadratic-fields, even-and-odd, congruence-modulo-n, power-of-a-real-number, complex-field, field, finite-products-in-a-commutative-ring, quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, subrings-z-sqrt-d-in-ring-of-integers, units-of-quadratic-integer-ring, fundamental-unit-of-real-quadratic-field, real-quadratic-integers, pell-equation, fundamental-solution-of-pell, negative-pell-equation, pell-equation-examples]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Finding fundamental units 절, Theorem [Fundamental units of Pell's equations] alg-NT/pell.tex:165–179; Pell's equation 절 :181–224; 연습문제 prob:unit_cubed :244–250"
    checked: original
    note: "Theorem [Fundamental units of Pell's equations] (b)는 d ≡ 1 (mod 4) 이면 기본 가역원이 x² − dy² = ±1 의 가장 작은 반정수 해에서 온다고 진술하고 증명은 하지 않는다. 181–189행은 d ≡ 1 (mod 4) 이면 정수환이 ℤ[½(1 + √d)] 이어서 기본 가역원이 펠 방정식의 해가 아닐 수 있다고 적고(d = 5 의 (½, ½)), 정수 해는 결국 모두 거듭제곱으로 나온다고 적는다. 이 항목의 (5)의 (iv)가 그 범위를 정확히 진술한 것이다. 예 'x² − 5y² = ±1'(192–224행)은 u = ½ + ½√5 의 거듭제곱 uⁿ(n = −2, …, 6)의 표를 들고, 첫 정수 해가 u³ = 2 + √5 이고 노름 +1 인 첫 해가 u⁶ = 9 + 4√5 이며 세 번째 거듭제곱마다 정수 해가 나온다고 적는다. 이 항목의 (3), (5)의 (ii)를 d = 5 에 쓴 것과 같은 내용이다. 연습문제 prob:unit_cubed 는 양의 제곱 인수가 없는 d 와 기본 가역원 u 에 대하여 u ∈ ℤ[√d] 이거나 uⁿ ∈ ℤ[√d] 인 것이 정확히 3 | n 일 때임을 보이라고 한다. 이 항목의 (3)이 모든 가역원에 대해 그 앞부분(u³ ∈ ℤ[√d], u ∉ ℤ[√d] 이면 u² ∉ ℤ[√d])을 진술하고, (4)의 (ii)와 (iii)이 기본 가역원 ε_d 에 대해 같은 것을 진술한다. 예시 'd = 29 의 기본 가역원과 그 세제곱'은 예 'x² − 5y² = ±1' 과 같은 발상을 d = 29 에 쓴 것이다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.1절 Pell's Equation, p.93–94; Exercise 8.2.1, p.94"
    checked: original
    note: "8.2.1절은 Q(√5) 의 가역원군의 생성원 u = √5/2 − 1/2 를 Sage 로 구하고 'The subgroup of cubes gives us the units with integer x, y (not both negative)' 라고 적은 뒤 u, …, u⁶ 을 늘어놓는다. Exercise 8.2.1 은 Q(√5) 의 정수환의 가역원 가운데 x, y 가 정수인 것 S 가 부분군임을 보이고(요점은 역원의 좌표가 정수라는 것이라고 적는다), 세제곱 전체의 부분군 U³ 과 S 가 같음을 보이라고 한다. 이 항목의 (4)의 (i)은 S 가 부분군이라는 것을 모든 d > 1 에서 진술하고, (3)은 U³ ⊆ S 를 d ≡ 1 (mod 4) 인 모든 d 에서 진술한다."
  - ref: greicius-elementary-number-theory
    loc: "Math 336-2 장, Unit groups of quadratic extensions 절, th_quad_ring_units_imaginary 뒤의 remark, source/s_quad_ring_units.ptx:35–44"
    checked: original
    note: "remark 는 정수환의 원소를 어느 경우든 α = m/2 + (n/2)√d(m, n 은 정수)로 쓸 수 있고, d ≡ 2, 3 (mod 4) 이면 m, n 이 짝수여야 하며 d ≡ 1 (mod 4) 이면 m ≡ n (mod 2) 여야 한다고 적는다. 이 항목의 (1)의 앞부분과 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 기본 가역원과 그 거듭제곱의 값을 다시 계산했다"
updated: 2026-12-16
---

:::statement
이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, $\iota(\mathbb{Z})$, 켤레 $\sigma_d$, 노름 $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\iota(\mathbb{Z})[\sqrt{d}]$는 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 것, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 환 $R$의 가역원 전체 $R^{\times}$는 [[field|가역원과 체]]의 것이고, 기본 가역원 $\varepsilon_d$는 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 것이다. 복소수의 실수부 $\operatorname{Re}$와 $\iota$는 [[complex-field|복소수체]]의 것이고, 가역원의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]], 합동은 [[congruence-modulo-n|합동]]의 것이다. 제곱수가 아닌 자연수 $d$에 대한 $\mathbb{Z}[\sqrt{d}]$는 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이고, 펠 방정식과 음의 펠 방정식, 그 양의 해는 [[pell-equation|펠 방정식]]의 것, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것, $\sqrt{d}$의 연분수 전개의 가장 작은 주기 $L$과 $p_{L-1}$, $q_{L-1}$은 [[negative-pell-equation|음의 펠 방정식]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). (1)–(3)은 $d \equiv 1 \pmod 4$일 때, (4)와 (5)는 $d > 1$일 때의 진술이다.

다음이 성립한다.

1. (반정수 좌표) $d \equiv 1 \pmod 4$이고 $\alpha \in \mathcal{O}_d$라 하자. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (iii)대로 $\alpha = \frac{a + b\sqrt{d}}{2}$($a$, $b$는 정수)라 쓰면 $a$와 $b$는 둘 다 짝수이거나 둘 다 홀수이다. $\alpha \in \iota(\mathbb{Z})[\sqrt{d}]$인 것은 정확히 $a$와 $b$가 둘 다 짝수일 때이다. 따라서 $\alpha \notin \iota(\mathbb{Z})[\sqrt{d}]$이면 $a$와 $b$는 둘 다 홀수이고, 이때 $\alpha$가 가역원이면 $a^2 - db^2$은 $4$이거나 $-4$이다.
2. ($d \equiv 1 \pmod 8$) $d \equiv 1 \pmod 8$이면 $\mathcal{O}_d^{\times} \subseteq \iota(\mathbb{Z})[\sqrt{d}]$이다. 따라서 $d \equiv 1 \pmod 4$이고 $\iota(\mathbb{Z})[\sqrt{d}]$에 들지 않는 가역원이 있으면 $d \equiv 5 \pmod 8$이다.
3. (세제곱) $d \equiv 1 \pmod 4$이고 $u \in \mathcal{O}_d^{\times}$라 하자. 그러면 $u^3 \in \iota(\mathbb{Z})[\sqrt{d}]$이다. $u \notin \iota(\mathbb{Z})[\sqrt{d}]$이면 $u^2 \notin \iota(\mathbb{Z})[\sqrt{d}]$이다. 또 $u = \frac{a + b\sqrt{d}}{2}$($a$, $b$는 정수)이고 $e = \operatorname{Nm}_d(u)$이면
   $$
   \begin{aligned}
   u^2 &= \frac{(a^2 - 2e) + ab\sqrt{d}}{2}, \\
   u^3 &= \frac{a(a^2 - 3e) + b(a^2 - e)\sqrt{d}}{2}
   \end{aligned}
   $$
   이다.
4. ($\iota(\mathbb{Z})[\sqrt{d}]$의 가역원) $d > 1$이라 하자.
   - (i) 환 $\iota(\mathbb{Z})[\sqrt{d}]$의 가역원 전체는 $\mathcal{O}_d^{\times} \cap \iota(\mathbb{Z})[\sqrt{d}]$이고, 이것은 $\mathcal{O}_d^{\times}$의 부분군이다. 또 $\beta \in \mathbb{Z}[\sqrt{d}]$에 대하여 $\iota(\beta) \in \mathcal{O}_d^{\times}$인 것은 정확히 $\beta$가 $\mathbb{Z}[\sqrt{d}]$의 가역원일 때이고, $\mathcal{O}_d^{\times} \cap \iota(\mathbb{Z})[\sqrt{d}] = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{d}]^{\times}\}$이다.
   - (ii) $\varepsilon_d \in \iota(\mathbb{Z})[\sqrt{d}]$이면 $t = 1$, 아니면 $t = 3$이라 하자. 그러면 $\varepsilon_d^t \in \iota(\mathbb{Z})[\sqrt{d}]$이고 $\operatorname{Re}\varepsilon_d^t > 1$이며, 실수부가 $1$보다 큰 $\iota(\mathbb{Z})[\sqrt{d}]$의 모든 가역원 $u$에서 $\operatorname{Re}\varepsilon_d^t \le \operatorname{Re} u$이다.
   - (iii) $d \equiv 2$, $d \equiv 3 \pmod 4$이거나 $d \equiv 1 \pmod 8$이면 $t = 1$이다. $t = 3$이면 $d \equiv 5 \pmod 8$이고 $\varepsilon_d^2 \notin \iota(\mathbb{Z})[\sqrt{d}]$이다.
   - (iv) $\varepsilon_d^t = \iota(x_0 + y_0\sqrt{d})$인 자연수 $x_0$, $y_0$이 정확히 하나씩 있고, $\operatorname{Nm}_d(\varepsilon_d^t) = \operatorname{Nm}_d(\varepsilon_d) = x_0^2 - dy_0^2$이다.
5. (펠 방정식과의 관계) $d > 1$이고 $t$, $x_0$, $y_0$이 (4)의 것이라 하자.
   - (i) 음의 펠 방정식 $x^2 - dy^2 = -1$에 해가 없으면 $\operatorname{Nm}_d(\varepsilon_d) = 1$이고 $(x_0, y_0)$은 펠 방정식 $x^2 - dy^2 = 1$의 기본해이다.
   - (ii) 음의 펠 방정식에 해가 있으면 $\operatorname{Nm}_d(\varepsilon_d) = -1$이고 $(x_0, y_0) = (p_{L-1}, q_{L-1})$은 음의 펠 방정식의 양의 해 가운데 가장 작은 것이다. 또 펠 방정식의 기본해 $(x_1, y_1)$에 대하여 $\varepsilon_d^{2t} = \iota(x_1 + y_1\sqrt{d})$이다.
   - (iii) $\operatorname{Nm}_d(\varepsilon_d) = -1$인 것은 정확히 음의 펠 방정식에 해가 있을 때이고, 또 정확히 $L$이 홀수일 때이다.
   - (iv) (같은 수가 되는 범위) 펠 방정식의 기본해 $(x_1, y_1)$에 대하여 $\varepsilon_d = \iota(x_1 + y_1\sqrt{d})$인 것은 정확히 $t = 1$이고 $\operatorname{Nm}_d(\varepsilon_d) = 1$일 때이다. 음의 펠 방정식에 해가 있을 때 $\varepsilon_d = \iota(p_{L-1} + q_{L-1}\sqrt{d})$인 것은 정확히 $t = 1$일 때이다. $t = 3$이면 $\varepsilon_d$는 어느 방정식의 해에서도 오지 않고, $\operatorname{Nm}_d(\varepsilon_d)$가 $1$이면 $\varepsilon_d^3$이, $-1$이면 $\varepsilon_d^6$이 펠 방정식의 기본해에서 온다.

$d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $t = 1$이므로 (5)의 (i), (ii)는 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (6)의 (i), (ii)와 같은 진술이다.
:::

:::english
Let $d \ne 1$ be squarefree.

1. If $d \equiv 1 \pmod 4$ and $\alpha = \frac{a + b\sqrt{d}}{2} \in \mathcal{O}_d$ with $a, b \in \mathbb{Z}$, then $a \equiv b \pmod 2$, and $\alpha \in \iota(\mathbb{Z})[\sqrt{d}]$ iff $a$ and $b$ are even; a unit outside $\iota(\mathbb{Z})[\sqrt{d}]$ has odd $a$, $b$ with $a^2 - db^2 = \pm 4$.
2. If $d \equiv 1 \pmod 8$, every unit of $\mathcal{O}_d$ lies in $\iota(\mathbb{Z})[\sqrt{d}]$.
3. If $d \equiv 1 \pmod 4$, the cube of every unit lies in $\iota(\mathbb{Z})[\sqrt{d}]$, and the square of a unit outside it stays outside; explicit formulas for $u^2$ and $u^3$ are given.
4. Let $d > 1$. The units of the ring $\iota(\mathbb{Z})[\sqrt{d}]$ are $\mathcal{O}_d^{\times} \cap \iota(\mathbb{Z})[\sqrt{d}]$, the images of the units of $\mathbb{Z}[\sqrt{d}]$. With $t = 1$ if $\varepsilon_d \in \iota(\mathbb{Z})[\sqrt{d}]$ and $t = 3$ otherwise, $\varepsilon_d^t$ is the least unit of $\iota(\mathbb{Z})[\sqrt{d}]$ exceeding $1$; $t = 1$ unless $d \equiv 5 \pmod 8$; and $\varepsilon_d^t = \iota(x_0 + y_0\sqrt{d})$ with natural $x_0$, $y_0$.
5. If $x^2 - dy^2 = -1$ has no solution, $(x_0, y_0)$ is the fundamental solution of Pell's equation; otherwise it is the least positive solution of $x^2 - dy^2 = -1$, and $\varepsilon_d^{2t}$ comes from the fundamental solution. $\operatorname{Nm}_d(\varepsilon_d) = -1$ iff the period $L$ of $\sqrt{d}$ is odd. The fundamental unit itself comes from the fundamental solution exactly when $t = 1$ and its norm is $1$.
:::

## 직관

$d \equiv 1 \pmod 4$이면 정수환에는 $\frac{1 + \sqrt{d}}{2}$처럼 좌표가 반정수인 원소가 들어옵니다. 좌표를 두 배 한 $a$, $b$는 홀짝이 같으므로, 원소는 "둘 다 짝수"인 $\iota(\mathbb{Z})[\sqrt{d}]$ 쪽과 "둘 다 홀수"인 쪽으로 나뉩니다. 펠 방정식의 해 $(x, y)$는 정수이므로 앞쪽에만 대응합니다.

홀수의 제곱은 $8$로 나눈 나머지가 $1$입니다. 그래서 $d \equiv 1 \pmod 8$이면 $a$, $b$가 홀수일 때 $a^2 - db^2$이 $8$의 배수가 되어 $\pm 4$일 수 없고, 반정수 좌표의 가역원이 아예 없습니다. $d \equiv 5 \pmod 8$이면 있을 수 있지만, 세제곱하면 좌표가 다시 정수가 됩니다. 계산해 보면 $u^3$의 좌표에 $a^2 - 3e$와 $a^2 - e$가 곱해지는데, $a$가 홀수이고 노름 $e$가 $\pm 1$이므로 둘 다 짝수입니다. $u^2$의 좌표 $a^2 - 2e$와 $ab$는 홀수로 남습니다.

그래서 $\iota(\mathbb{Z})[\sqrt{d}]$의 $1$보다 큰 가장 작은 가역원은 $\varepsilon_d$이거나 $\varepsilon_d^3$이고, 정수론 3 이 펠 방정식의 해로 찾은 가장 작은 가역원은 이것입니다. 기본 가역원 $\varepsilon_d$와 펠 방정식의 기본해가 같은 수가 되려면 $\varepsilon_d$가 정수 좌표를 가지고($t = 1$) 노름이 $1$이어야 합니다.

## 증명

:::idea
(1)은 정수환의 좌표 판정과 좌표의 유일성이다. (2)는 홀수의 제곱이 $8$로 나누어 $1$이 남는다는 것이다. (3)은 $db^2 = a^2 - 4e$를 넣어 전개한다. (4)는 기본 가역원 항목의 (5)로 $\iota(\mathbb{Z})[\sqrt{d}]$의 $1$보다 큰 가역원을 $\varepsilon_d^n$으로 쓰고 $n = 1, 2$를 (3)으로 지운다. (5)는 펠 방정식과 음의 펠 방정식의 양의 해가 $\iota(\mathbb{Z})[\sqrt{d}]$의 $1$보다 큰 가역원을 준다는 것과 (4)의 최소성을 맞춘다.
:::

:::proof
**(1)** $\alpha = x + y\sqrt{d}$($x$, $y$는 유리수)로 쓰고 $a = 2x$, $b = 2y$라 하자. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (ii)에 의해 $a - b$는 짝수이고 $a - b = 2c$인 정수 $c$가 있다. $a$가 짝수이면 $a = 2s$에서 $b = 2(s - c)$로 짝수이고, $a$가 홀수이면 $a = 2s + 1$에서 $b = 2(s - c) + 1$로 홀수이다. [[even-and-odd|짝수와 홀수]]가 받아들이는 사실에 의해 $a$는 짝수이거나 홀수이고 둘 다는 아니므로, $a$와 $b$는 둘 다 짝수이거나 둘 다 홀수이다.

$a$와 $b$가 둘 다 짝수이면 $x = \frac{a}{2}$, $y = \frac{b}{2}$는 정수이고 $\iota(\mathbb{Z})[\sqrt{d}]$의 정의에 의해 $\alpha \in \iota(\mathbb{Z})[\sqrt{d}]$이다. 거꾸로 $\alpha = m + n\sqrt{d}$($m$, $n$은 정수)이면 [[quadratic-field|이차 수체]]의 (2)의 좌표의 유일성에 의해 $x = m$, $y = n$이므로 $a = 2m$, $b = 2n$은 짝수이다. 따라서 $\alpha \notin \iota(\mathbb{Z})[\sqrt{d}]$이면 $a$, $b$가 둘 다 짝수는 아니므로 둘 다 홀수이다. 마지막 문장은 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (3)의 (iii)이다.

**(2)** 먼저 홀수 $a$에 대하여 $a^2 - 1$이 $8$의 배수임을 보인다. $a = 2s + 1$이면 $a^2 - 1 = 4s(s + 1)$이다. $s$가 짝수 $2v$이면 $4s(s + 1) = 8v(s + 1)$이고, $s$가 홀수 $2v + 1$이면 $s + 1 = 2(v + 1)$이므로 $4s(s + 1) = 8s(v + 1)$이다.

$d \equiv 1 \pmod 8$이라 하자. [[congruence-modulo-n|합동]]의 정의에 의해 $d = 8c + 1$인 정수 $c$가 있고, $8 = 4 \cdot 2$이므로 $d \equiv 1 \pmod 4$이다. $u \in \mathcal{O}_d^{\times}$가 $\iota(\mathbb{Z})[\sqrt{d}]$에 들지 않는다고 하자. (1)에 의해 $u = \frac{a + b\sqrt{d}}{2}$에서 $a$, $b$는 홀수이고 $a^2 - db^2 = \pm 4$이다. 앞 문단에 의해 $a^2 = 8m + 1$, $b^2 = 8n + 1$인 정수 $m$, $n$이 있으므로
$$
\begin{aligned}
a^2 - db^2 &= (8m + 1) \\
&\quad - (8c + 1)(8n + 1) \\
&= 8(m - 8cn - c - n)
\end{aligned}
$$
이다. 이것이 $\pm 4$이면 $w = m - 8cn - c - n$에 대하여 $2w = 1$이거나 $2w = -1 = 2 \cdot (-1) + 1$이 되어, 정수 $1$ 또는 $-1$이 짝수이면서 홀수이다. 짝수와 홀수가 받아들이는 사실에 어긋나므로 그런 $u$는 없다.

둘째 문장: $d \equiv 1 \pmod 4$이면 $d - 1 = 4c'$이고, $c'$이 짝수이면 $d \equiv 1 \pmod 8$이어서 앞 문단에 의해 모든 가역원이 $\iota(\mathbb{Z})[\sqrt{d}]$에 든다. 따라서 그렇지 않은 가역원이 있으면 $c' = 2v + 1$이고 $d = 8v + 5$, 곧 $d \equiv 5 \pmod 8$이다.

**(3)** $u = \frac{a + b\sqrt{d}}{2}$($a$, $b$는 정수)이고 $e = \operatorname{Nm}_d(u)$라 하자. 정수환의 가역원의 (1)에 의해 $e$는 $1$이거나 $-1$이고, [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $e = \frac{a^2 - db^2}{4}$, 곧 $db^2 = a^2 - 4e$이다. $\sqrt{d}^2 = d$를 써서 전개하면
$$
\begin{aligned}
u^2 &= \frac{a^2 + db^2 + 2ab\sqrt{d}}{4} \\
&= \frac{2a^2 - 4e + 2ab\sqrt{d}}{4} \\
&= \frac{(a^2 - 2e) + ab\sqrt{d}}{2}
\end{aligned}
$$
이고
$$
\begin{aligned}
u^3 &= u^2 u \\
&= \frac{a(a^2 - 2e) + dab^2}{4} \\
&\quad + \frac{b(a^2 - 2e) + a^2 b}{4}\sqrt{d} \\
&= \frac{2a^3 - 6ae}{4} + \frac{(2a^2 - 2e)b}{4}\sqrt{d} \\
&= \frac{a(a^2 - 3e) + b(a^2 - e)\sqrt{d}}{2}
\end{aligned}
$$
이다(넷째 줄로 넘어갈 때 $dab^2 = a(a^2 - 4e)$를 쓴다).

$u \in \iota(\mathbb{Z})[\sqrt{d}]$이면 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (1)에 의해 이 집합은 부분환이므로 $u^3 \in \iota(\mathbb{Z})[\sqrt{d}]$이다. $u \notin \iota(\mathbb{Z})[\sqrt{d}]$이면 (1)에 의해 $a$, $b$는 홀수이다. $a = 2s + 1$이면 $a^2 = 2(2s^2 + 2s) + 1$은 홀수이고, $e$는 $1 = 2 \cdot 0 + 1$이거나 $-1 = 2 \cdot (-1) + 1$이어서 홀수이다. 두 홀수 $2g + 1$, $2h + 1$의 차 $2(g - h)$는 짝수이므로 $a^2 - e$는 짝수이고, $a^2 - 3e = (a^2 - e) - 2e$도 짝수이다. 따라서 $u^3$의 두 좌표 $\frac{a(a^2 - 3e)}{2}$, $\frac{b(a^2 - e)}{2}$는 정수이고 $u^3 \in \iota(\mathbb{Z})[\sqrt{d}]$이다. 한편 $a^2 - 2e = (a^2 - e) - e$는 짝수와 홀수의 차이므로 홀수이고($2g - (2h + 1) = 2(g - h - 1) + 1$), 홀수끼리의 곱 $ab = (2s + 1)(2h' + 1) = 2(2sh' + s + h') + 1$도 홀수이다. $u^2 \in \mathcal{O}_d$를 $\frac{(a^2 - 2e) + ab\sqrt{d}}{2}$로 쓴 두 정수가 홀수이므로 (1)에 의해 $u^2 \notin \iota(\mathbb{Z})[\sqrt{d}]$이다.

**(4)** 이 문단에서 $H = \iota(\mathbb{Z})[\sqrt{d}]$로 쓴다.

(i) $u \in H^{\times}$이면 $uv = 1$인 $v \in H$가 있고, √d 가 생성하는 부분환과 정수환의 (1)에 의해 $H \subseteq \mathcal{O}_d$이므로 $u \in \mathcal{O}_d^{\times}$이다. 거꾸로 $u \in \mathcal{O}_d^{\times} \cap H$이면 정수환의 가역원의 (1)에 의해 $u^{-1} = \iota(e)\sigma_d(u)$($e = \operatorname{Nm}_d(u) = \pm 1$)이고, √d 가 생성하는 부분환과 정수환의 (1)에 의해 $\sigma_d(u) \in H$, $\iota(e) = e + 0\sqrt{d} \in H$이며 $H$는 곱에 닫혀 있으므로 $u^{-1} \in H$, 곧 $u \in H^{\times}$이다. [[field|가역원과 체]]의 (1)에 의해 $H^{\times}$는 곱셈으로 군이고 $\mathcal{O}_d^{\times}$와 같은 곱을 쓰므로 $\mathcal{O}_d^{\times}$의 부분군이다.

$\beta \in \mathbb{Z}[\sqrt{d}]$이면 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (6)의 (i)에 의해 $\operatorname{Nm}_d(\iota(\beta)) = N_d(\beta)$이다. 정수환의 가역원의 (1)과 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (3)에 의해, $\iota(\beta) \in \mathcal{O}_d^{\times}$인 것과 $\beta \in \mathbb{Z}[\sqrt{d}]^{\times}$인 것은 둘 다 정확히 이 노름이 $\pm 1$일 때이다. √d 가 생성하는 부분환과 정수환의 (4)의 (i)에 의해 $H = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{d}]\}$이므로 마지막 등식이 나온다.

(ii) $r = \operatorname{Re}\varepsilon_d$라 하자. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]](아래에서 "기본 가역원 항목")의 (4)에 의해 $r > 1$이다. $t = 1$이면 $\varepsilon_d^t = \varepsilon_d \in H$이다. $t = 3$이면 $\varepsilon_d \notin H$이고, √d 가 생성하는 부분환과 정수환의 (2)에 의해 $d \equiv 2, 3 \pmod 4$이면 $H = \mathcal{O}_d$이므로 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (3)에 의해 $d \equiv 1 \pmod 4$이다. 그러면 (3)에 의해 $\varepsilon_d^3 \in H$이다. 기본 가역원 항목의 (5)에 의해 자연수 $n$에서 $\varepsilon_d^n$은 실수부가 $1$보다 큰 가역원이므로 $\operatorname{Re}\varepsilon_d^t > 1$이다.

$u$가 실수부가 $1$보다 큰 $H$의 가역원이면 (i)에 의해 $u \in \mathcal{O}_d^{\times}$이고, 기본 가역원 항목의 (5)에 의해 $u = \varepsilon_d^n$인 자연수 $n$이 있다. $t = 1$이면 기본 가역원 항목의 (4)에 의해 $r \le \operatorname{Re} u$이다. $t = 3$이면 $\varepsilon_d \notin H$이고 (3)에 의해 $\varepsilon_d^2 \notin H$이므로 $n \ne 1$, $n \ne 2$, 곧 $n \ge 3$이다. 기본 가역원 항목의 (1)에 의해 $\operatorname{Re} u = r^n$, $\operatorname{Re}\varepsilon_d^3 = r^3$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i)과 (6)의 (iv)에 의해 $r^n = r^3 r^{n-3} \ge r^3$이다($r^{n-3} \ge 1$이고 $r^3 > 0$).

(iii) $d \equiv 2, 3 \pmod 4$이면 $H = \mathcal{O}_d$이므로 $\varepsilon_d \in H$이다. $d \equiv 1 \pmod 8$이면 (2)에 의해 $\varepsilon_d \in H$이다. $t = 3$이면 (ii)의 증명에서 본 대로 $d \equiv 1 \pmod 4$이고 $\varepsilon_d \notin H$이므로, (2)의 둘째 문장에 의해 $d \equiv 5 \pmod 8$이고 (3)에 의해 $\varepsilon_d^2 \notin H$이다.

(iv) (ii)에 의해 $\varepsilon_d^t \in H$이므로 √d 가 생성하는 부분환과 정수환의 (1)에 의해 $\varepsilon_d^t = x_0 + y_0\sqrt{d}$인 정수 $x_0$, $y_0$이 정확히 하나씩 있고, 이차 수체의 (3)에 의해 $\varepsilon_d^t = \iota(x_0 + y_0\sqrt{d})$이다. 기본 가역원 항목의 (2)의 (i)을 $\varepsilon_d^t = \frac{2x_0 + 2y_0\sqrt{d}}{2}$에 쓰면 $2x_0 \ge 1$, $2y_0 \ge 1$이므로 $x_0$, $y_0$은 자연수이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (iv)에 의해 $\operatorname{Nm}_d(\varepsilon_d^t) = \operatorname{Nm}_d(\varepsilon_d)^t$이고, $\operatorname{Nm}_d(\varepsilon_d) = \pm 1$이며 $t$는 $1$이거나 $3$이므로 이것은 $\operatorname{Nm}_d(\varepsilon_d)$이다. 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_d(\varepsilon_d^t) = x_0^2 - dy_0^2$이다.

**(5)** √d 가 생성하는 부분환과 정수환의 (4)의 (i)에 의해 $d$는 제곱수가 아닌 자연수이다.

**양의 해가 주는 가역원.** $(x, y)$가 펠 방정식이나 음의 펠 방정식의 양의 해라 하자. $\beta = x + y\sqrt{d}$는 $N_d(\beta) = \pm 1$이므로 √d 를 붙인 정수환과 노름의 (3)에 의해 $\mathbb{Z}[\sqrt{d}]$의 가역원이고, (4)의 (i)에 의해 $v = \iota(\beta)$는 $H$의 가역원이다. √d 를 붙인 정수환과 노름의 (4)의 (i)에 의해 $\beta > 1$이고 [[complex-field|복소수체]]의 (2)의 (ii)에 의해 $\operatorname{Re} v = \beta > 1$이다. 따라서 (4)의 (ii)에 의해
$$
x_0 + y_0\sqrt{d} = \operatorname{Re}\varepsilon_d^t \le x + y\sqrt{d}
$$
이다(왼쪽 등식도 복소수체의 (2)의 (ii)).

(ii) 음의 펠 방정식에 해가 있다고 하자. [[negative-pell-equation|음의 펠 방정식]]의 (1)에 의해 $L$은 홀수이고, (2)의 (i)에 의해 $\eta = p_{L-1} + q_{L-1}\sqrt{d}$는 음의 펠 방정식의 가장 작은 양의 해 $(p_{L-1}, q_{L-1})$에서 온다. 앞 문단에 의해 $\iota(\eta)$는 실수부가 $1$보다 큰 가역원이므로 기본 가역원 항목의 (5)에 의해 $\iota(\eta) = \varepsilon_d^n$인 자연수 $n$이 있고, 노름과 대각합의 (2)의 (iv)와 (6)의 (i)에 의해 $-1 = N_d(\eta) = \operatorname{Nm}_d(\varepsilon_d)^n$이다. $\operatorname{Nm}_d(\varepsilon_d) = 1$이면 우변이 $1$이므로 $\operatorname{Nm}_d(\varepsilon_d) = -1$이다. (4)의 (iv)에 의해 $x_0^2 - dy_0^2 = -1$이므로 $(x_0, y_0)$은 음의 펠 방정식의 양의 해이고, 음의 펠 방정식의 (2)의 (i)에 의해 $\eta \le x_0 + y_0\sqrt{d}$이며 앞 문단에 의해 $x_0 + y_0\sqrt{d} \le \eta$이다. 두 실수가 같으므로 √d 를 붙인 정수환과 노름의 (1)의 (iii)에 의해 $(x_0, y_0) = (p_{L-1}, q_{L-1})$이고 $\varepsilon_d^t = \iota(\eta)$이다. 음의 펠 방정식의 (2)의 (ii)에 의해 $\eta^2 = x_1 + y_1\sqrt{d}$이므로, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 지수법칙과 $\iota$가 곱을 지킨다는 것([[complex-field|복소수체]]의 (2))으로
$$
\varepsilon_d^{2t} = (\varepsilon_d^t)^2 = \iota(\eta)^2 = \iota(x_1 + y_1\sqrt{d})
$$
이다.

(i) 음의 펠 방정식에 해가 없다고 하자. (4)의 (iv)와 (i)에 의해 $x_0^2 - dy_0^2 = \operatorname{Nm}_d(\varepsilon_d)$는 $1$이거나 $-1$이고, $-1$이면 $(x_0, y_0)$이 음의 펠 방정식의 해가 되므로 $1$이다. 그러면 $(x_0, y_0)$은 펠 방정식의 양의 해이고, 앞의 부등식에 의해 펠 방정식의 모든 양의 해 $(x, y)$에서 $x_0 + y_0\sqrt{d} \le x + y\sqrt{d}$이다. [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 (2)에 의해 $x_0 \le x$이므로 $(x_0, y_0)$은 기본해이다.

(iii) (i)과 (ii)에 의해 $\operatorname{Nm}_d(\varepsilon_d) = -1$인 것은 정확히 음의 펠 방정식에 해가 있을 때이고, 음의 펠 방정식의 (1)에 의해 그것은 정확히 $L$이 홀수일 때이다.

(iv) $t = 1$이고 $\operatorname{Nm}_d(\varepsilon_d) = 1$이면 (iii)에 의해 음의 펠 방정식에 해가 없고, (i)에 의해 $(x_0, y_0) = (x_1, y_1)$이므로 $\varepsilon_d = \iota(x_1 + y_1\sqrt{d})$이다. 거꾸로 $\varepsilon_d = \iota(x_1 + y_1\sqrt{d})$이면 $\varepsilon_d \in H$이므로 $t = 1$이고, 노름과 대각합의 (6)의 (i)에 의해 $\operatorname{Nm}_d(\varepsilon_d) = x_1^2 - dy_1^2 = 1$이다.

음의 펠 방정식에 해가 있으면 (ii)에 의해 $\varepsilon_d^t = \iota(p_{L-1} + q_{L-1}\sqrt{d})$이다. $t = 1$이면 이것이 $\varepsilon_d$이다. 거꾸로 $\varepsilon_d = \iota(p_{L-1} + q_{L-1}\sqrt{d})$이면 $\varepsilon_d \in H$이므로 $t = 1$이다.

$t = 3$이라 하자. 정수 $x$, $y$로 $\varepsilon_d = \iota(x + y\sqrt{d})$이면 $\varepsilon_d \in H$이어서 $t = 1$이 되므로, $\varepsilon_d$는 어느 방정식의 해에서도 오지 않는다. $\operatorname{Nm}_d(\varepsilon_d) = 1$이면 (iii)에 의해 음의 펠 방정식에 해가 없고 (i)에 의해 $\varepsilon_d^3 = \iota(x_1 + y_1\sqrt{d})$이다. $\operatorname{Nm}_d(\varepsilon_d) = -1$이면 (iii)에 의해 해가 있고 (ii)에 의해 $\varepsilon_d^6 = \iota(x_1 + y_1\sqrt{d})$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 29 의 기본 가역원과 그 세제곱]
$a^2 - 29b^2 = \pm 4$인 자연수 $a$, $b$를 찾습니다. $b = 1$이면 $a^2 = 29 \pm 4$, 곧 $25$나 $33$이어야 하므로 $a = 5$입니다. $b \ge 2$이면 $a^2 \ge 29 \cdot 4 - 4 = 112 > 25$이므로 $a > 5$입니다. 기본 가역원 항목의 (4)에 의해 $a_0 = 5$이고
$$
\begin{aligned}
\varepsilon_{29} &= \frac{5 + \sqrt{29}}{2}, \\
\operatorname{Nm}_{29}(\varepsilon_{29}) &= \frac{25 - 29}{4} = -1
\end{aligned}
$$
입니다. $a = 5$, $b = 1$이 홀수이므로 (1)에 의해 $\varepsilon_{29} \notin \iota(\mathbb{Z})[\sqrt{29}]$이고 $t = 3$입니다($29 = 8 \cdot 3 + 5$이므로 (2)와 어긋나지 않습니다). (3)의 식에 $a = 5$, $b = 1$, $e = -1$을 넣으면
$$
\begin{aligned}
\varepsilon_{29}^2 &= \frac{27 + 5\sqrt{29}}{2}, \\
\varepsilon_{29}^3 &= \frac{5 \cdot 28 + 26\sqrt{29}}{2} \\
&= 70 + 13\sqrt{29}
\end{aligned}
$$
입니다. (5)의 (ii)에 의해 $(70, 13)$은 $x^2 - 29y^2 = -1$의 가장 작은 양의 해이고, 펠 방정식의 기본해는 $\varepsilon_{29}^6 = \iota(9801 + 1820\sqrt{29})$에서 옵니다. 둘 다 [[pell-equation-examples|펠 방정식의 예]]의 (2)가 연분수로 구한 것과 같습니다.
:::

:::counterexample[d = 17 에서 (1 + √17)/2 의 세제곱]
(3)에는 $u$가 가역원이라는 가정이 필요합니다. $d = 17$에서 $\alpha = \frac{1 + \sqrt{17}}{2}$은 $\mathcal{O}_{17}$의 원소이지만 노름이 $\frac{1 - 17}{4} = -4$여서 가역원이 아닙니다. 전개하면
$$
\begin{aligned}
\alpha^2 &= \frac{18 + 2\sqrt{17}}{4} = \frac{9 + \sqrt{17}}{2}, \\
\alpha^3 &= \frac{26 + 10\sqrt{17}}{4} = \frac{13 + 5\sqrt{17}}{2}
\end{aligned}
$$
이고, $13$과 $5$가 홀수이므로 (1)에 의해 $\alpha^3 \notin \iota(\mathbb{Z})[\sqrt{17}]$입니다. (3)의 증명에서 $a^2 - 3e$와 $a^2 - e$가 짝수인 것은 $e$가 홀수이기 때문인데, 여기서 $a^2 - db^2 = 4e$로 정한 $e$는 $-4$로 짝수입니다. $17 \equiv 1 \pmod 8$이므로 (2)에 의해 $\mathcal{O}_{17}$의 가역원은 모두 $\iota(\mathbb{Z})[\sqrt{17}]$에 들지만, 가역원이 아닌 원소는 $\alpha$처럼 들지 않을 수 있습니다.
:::

## 확인 질문

:::check[$d = 41$에서 $\varepsilon_{41}$은 $\iota(\mathbb{Z})[\sqrt{41}]$에 드는가?]
듭니다. $41 = 8 \cdot 5 + 1$이므로 $41 \equiv 1 \pmod 8$이고, (2)에 의해 $\mathcal{O}_{41}$의 모든 가역원이 $\iota(\mathbb{Z})[\sqrt{41}]$에 듭니다. 따라서 $t = 1$이고, (5)에 의해 $\varepsilon_{41}$은 음의 펠 방정식 $x^2 - 41y^2 = -1$에 해가 없으면 펠 방정식의 기본해에서, 해가 있으면 그 가장 작은 양의 해에서 옵니다.
:::

:::check[$\varepsilon_d \notin \iota(\mathbb{Z})[\sqrt{d}]$이고 $\operatorname{Nm}_d(\varepsilon_d) = -1$이면 펠 방정식의 기본해는 $\varepsilon_d$의 몇 제곱에서 오는가?]
여섯 제곱입니다. $\varepsilon_d \notin \iota(\mathbb{Z})[\sqrt{d}]$이므로 $t = 3$이고, (5)의 (iii)에 의해 음의 펠 방정식에 해가 있으므로 (5)의 (ii)에 의해 $\varepsilon_d^{2t} = \varepsilon_d^6$이 펠 방정식의 기본해에서 옵니다. $\varepsilon_d^3$은 음의 펠 방정식의 가장 작은 양의 해에서 옵니다. 예시 'd = 29 의 기본 가역원과 그 세제곱'이 이 경우입니다.
:::

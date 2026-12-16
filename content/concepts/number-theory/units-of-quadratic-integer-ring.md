---
title: 정수환의 가역원
title_en: Units of the Ring of Integers of a Quadratic Field
aliases: [이차 수체의 가역원, 가역원과 노름, 허이차 수체의 가역원, unit group of a quadratic field, units of O_K]
kind: theorem
field: number-theory
msc: ["11R11", "11R27"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 원소가 가역원인 것은 정확히 노름이 1 이거나 −1 일 때이고, 이때 역원은 노름과 켤레의 곱이다. 가역원은 곱셈으로 아벨군 𝒪_d^× 를 이룬다. 좌표로 쓰면 가역원은 a² − db² = ±4 인 정수 a, b 로 (a + b√d)/2 꼴인 원소이다. 허이차 수체에서는 가역원이 d = −1 이면 넷, d = −3 이면 여섯, 그 밖에는 ±1 둘뿐이고, d > 0 이고 d 를 4 로 나눈 나머지가 2, 3 이면 가역원은 정수론 3 의 ℤ[√d] 의 가역원을 옮긴 것이다.
requires: [field, absolute-value, order-properties-of-reals, finite-products-in-a-commutative-ring, complex-field, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integrality-by-norm-and-trace, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, subrings-z-sqrt-d-in-ring-of-integers, norm-of-gaussian-integer, gaussian-integers, real-quadratic-integers, quadratic-field-in-reals]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, Definition 8.1.1, p.87; Proposition 8.1.4 와 Remark 8.1.5, p.88; 8.2.2절 Examples with Various Signatures, p.94"
    checked: original
    note: "Definition 8.1.1 은 수체 K 의 가역원군 U_K 를 O_K 에서 역원을 갖는 원소 전체의 군으로 정의한다. Proposition 8.1.4 는 a ∈ O_K 가 가역원인 것은 정확히 Norm_{K/ℚ}(a) = ±1 일 때라고 진술하고, 역방향을 a⁻¹ = ±Norm(a)/a 가 a 의 켤레들의 곱이라는 것으로 증명한다. 이 항목의 (1)은 그 진술을 이차 수체에서 쓴 것이고, 역원이 ι(Nm_d(α))σ_d(α) 라는 꼴로 증명했다. Remark 8.1.5 는 O_K 를 K 로 바꾸면 이 판정이 거짓이라는 것을 노름이 ±1 이지만 O_K 에 들지 않는 원소로 보인다. 반례 '노름이 1 인 (3 + 4i)/5' 는 같은 발상이다. 8.2.2절은 Sage 로 ℚ(i) 의 가역원군이 위수 4 인 순환군이고 생성원이 −a(a 는 i)라고 출력한다. 이 항목의 (4)의 (ii)와 같은 군이다."
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Units 절 alg-NT/pell.tex:6–10, Example [Examples of units in a number field] :18–40, Dirichlet's unit theorem 절의 Example [Examples of μ(O_K)] :60–76, Example [Some unit groups] :104–127; The ring of integers 장의 문제 prob:OK_unit_norm, alg-NT/norm-trace.tex:468–475"
    checked: original
    note: "norm-trace.tex 468–475행의 문제는 α 가 O_K 의 가역원인 것이 정확히 노름이 ±1 일 때라는 것을 보이라고 하고, 힌트는 노름의 곱셈성과 켤레의 곱을 쓰라고 한다. pell.tex 6–10행은 이 판정을 인용하고 가역원 전체를 O_K^× 로 쓴다. 18–40행의 예는 ℤ[√3] 에서 2 + √3 의 노름이 1 이라 가역원이고 그 역원이 2 − √3 이라는 것, 가역원의 거듭제곱도 가역원이라는 것을 적는다. 60–76행의 예는 ℚ(i) 의 1 의 거듭제곱근이 ±1, ±i 이고 ℚ(√−3) 의 것이 ±1, (±1 ± √−3)/2 의 여섯이라고 적는다. 104–127행의 예는 디리클레 가역원 정리로 ℚ(i) 의 가역원이 ±1, ±i 뿐이라고 하고, a + bi 가 가역원인 것이 a² + b² = 1 일 때라는 것과 같다고 적는다. 이 항목의 (4)는 d < 0 의 가역원을 디리클레 정리 없이 (3)의 (iii)의 a² + |d|b² = 4 를 풀어 구한다. 예시 'd = 15 의 가역원 4 + √15' 는 18–40행의 2 + √3 과 같은 발상이다."
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, d_quad_ring_units source/s_ring_integers.ptx:437–447, prop_quad_ring_units :448–469; Unit groups of quadratic extensions, th_quad_ring_units_imaginary source/s_quad_ring_units.ptx:5–34, 그 뒤 remark :35–44"
    checked: original
    note: "prop_quad_ring_units 는 O_K 의 원소가 가역원인 것이 정확히 N_K(α) = ±1 일 때라고 진술하고, 증명은 노름의 곱셈성과 ±ᾱ 가 역원이라는 것으로 한다. 진술(452행)은 'An element α ∈ O_K if and only if N_K(α) = ±1' 이고 454행은 'O_K = {α ∈ O_K | N_K(α) = ±1}' 이어서 'is a unit' 과 O_K^* 의 * 가 빠져 있으며, 증명(458–468행)은 가역원의 판정을 보인다. 이 항목의 (1)과 같은 길이다. th_quad_ring_units_imaginary 는 d = −1 이면 O_K^* = {1, −1, i, −i}, d = −2 이거나 d ≤ −5 이면 O_K^* = {1, −1} 이라고 진술하고, d = −3 의 줄(18–21행)은 ω = 1/2 + (√3/2)i 로 'O_K = {1, ω, …, ω⁵}' 라고 적는데 왼쪽은 O_K^* 여야 한다. 이 정리의 proof 환경(30–33행)은 비어 있다. 이 항목의 (4)가 그 진술이고 증명을 쓴 것이다. 이 항목의 (4)의 (iii)의 (1 + √−3)/2 는 출처의 ω 와 같은 수이다. 뒤의 remark(35–44행)는 O_K 의 모든 원소를 정수 m, n 으로 m/2 + (n/2)√d 로 쓸 수 있다고 적는다. 이 항목의 (3)의 (iii)이 그 꼴의 판정이다."
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Example 18.10 (p.229); 18.4절 Exercises, 연습문제 1 (p.235), 연습문제 11(b) (p.236)"
    checked: original
    note: "Example 18.10 과 연습문제 1 은 ℤ[√3 i] = {a + b√3 i : a, b ∈ ℤ} 의 가역원이 ±1 뿐이라는 것을 쓴다. 이 환은 이 강의의 ι(ℤ)[√−3] 이고 𝒪_{−3} 의 진부분환이다. 이 항목의 (4)의 (iii)에 의해 𝒪_{−3} 의 가역원은 여섯이다. 연습문제 11(b)는 ℤ[√2] 의 가역원을 모두 구하게 한다. 이 항목의 (5)의 d = 2 인 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이다. 가역원, 역원, $R^{\times}$는 [[field|가역원과 체]]의 것이고, 가역원의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 가우스 정수 $\mathbb{Z}[i]$는 [[gaussian-integers|가우스 정수]]의 것이고, 제곱수가 아닌 자연수 $d$에 대한 $\mathbb{Z}[\sqrt{d}]$와 노름 $N_d$는 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). $d \equiv 1 \pmod 4$이면 $k = \frac{d - 1}{4}$로 둔다.

**가역원군.** [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 단위원 $1$을 갖는 가환환이다. 이 환의 가역원을 **$\mathcal{O}_d$의 가역원**이라 하고, 그 전체의 집합을 $\mathcal{O}_d^{\times}$로 쓴다. 이 강의는 이것을 "단원"이라 부르지 않는다.

다음이 성립한다. 아래에서 $\alpha \in \mathcal{O}_d$이다.

1. (노름으로 판정) $\alpha \in \mathcal{O}_d^{\times}$인 것은 정확히 $\operatorname{Nm}_d(\alpha) = 1$이거나 $\operatorname{Nm}_d(\alpha) = -1$일 때이다. 이때 $\mathcal{O}_d$에서의 $\alpha$의 역원은 체 $\mathbb{C}$에서의 역원 $\alpha^{-1}$과 같고
   $$
   \alpha^{-1} = \iota\bigl(\operatorname{Nm}_d(\alpha)\bigr)\,\sigma_d(\alpha)
   $$
   이다.
2. (가역원군) $\mathcal{O}_d^{\times}$는 곱셈으로 아벨군이고, $1$과 $-1$을 포함한다. $u \in \mathcal{O}_d^{\times}$이면 $-u$, $\sigma_d(u)$, $u^{-1}$도 $\mathcal{O}_d^{\times}$에 속하고 $\operatorname{Nm}_d(u^{-1}) = \operatorname{Nm}_d(u)$이다.
3. (좌표로 쓴 판정)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면, 정수 $m$, $n$에 대하여 $m + n\sqrt{d} \in \mathcal{O}_d^{\times}$인 것은 정확히 $m^2 - dn^2$이 $1$이거나 $-1$일 때이다.
   - (ii) $d \equiv 1 \pmod 4$이면, 정수 $m$, $n$에 대하여 $m + n \cdot \frac{1 + \sqrt{d}}{2} \in \mathcal{O}_d^{\times}$인 것은 정확히 $m^2 + mn - kn^2$이 $1$이거나 $-1$일 때이다.
   - (iii) (어느 경우든) $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)이면 $a = 2x$와 $b = 2y$는 정수이고, $\alpha \in \mathcal{O}_d^{\times}$인 것은 정확히 $a^2 - db^2$이 $4$이거나 $-4$일 때이다. 거꾸로 정수 $a$, $b$가 $a^2 - db^2 = 4$이거나 $a^2 - db^2 = -4$를 만족하면 $\frac{a}{2} + \frac{b}{2}\sqrt{d}$는 $\mathcal{O}_d$에 속하고 가역원이다.
4. (허이차 수체) $d < 0$이라 하자.
   - (i) $\mathcal{O}_d$의 모든 가역원의 노름은 $1$이다.
   - (ii) $d = -1$이면 $\mathcal{O}_{-1}^{\times} = \{1, -1, i, -i\}$이고, 이것은 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (4)의 $\mathbb{Z}[i]^{\times}$와 같은 집합이다.
   - (iii) $d = -3$이면 $\mathcal{O}_{-3}^{\times}$는 서로 다른 여섯 원소
     $$
     \begin{aligned}
     &1, \quad -1, \\
     &\tfrac{1 + \sqrt{-3}}{2}, \quad \tfrac{-1 + \sqrt{-3}}{2}, \\
     &\tfrac{-1 - \sqrt{-3}}{2}, \quad \tfrac{1 - \sqrt{-3}}{2}
     \end{aligned}
     $$
     로 이루어진다. 이 여섯은 차례로 $\bigl(\frac{1 + \sqrt{-3}}{2}\bigr)^j$($j = 0, 3, 1, 2, 4, 5$)이고, $\bigl(\frac{1 + \sqrt{-3}}{2}\bigr)^3 = -1$, $\bigl(\frac{1 + \sqrt{-3}}{2}\bigr)^6 = 1$이다.
   - (iv) $d \ne -1$이고 $d \ne -3$이면, 곧 $d = -2$이거나 $d \le -5$이면 $\mathcal{O}_d^{\times} = \{1, -1\}$이다.
5. (실이차 수체와 정수론 3) $d > 0$이고 $d \equiv 2$이거나 $d \equiv 3 \pmod 4$라 하자. $\beta \in \mathbb{Z}[\sqrt{d}]$에 대하여 $\iota(\beta) \in \mathcal{O}_d^{\times}$인 것은 정확히 $\beta$가 $\mathbb{Z}[\sqrt{d}]$의 가역원일 때이다. 또 $\mathcal{O}_d^{\times} = \{\iota(\beta) : \beta \text{는 } \mathbb{Z}[\sqrt{d}] \text{의 가역원}\}$이다.
:::

:::english
Let $d \ne 1$ be a squarefree integer and $\alpha \in \mathcal{O}_d$. Write $\mathcal{O}_d^{\times}$ for the group of units of the ring $\mathcal{O}_d$.

1. $\alpha$ is a unit if and only if $\operatorname{Nm}_d(\alpha) = \pm 1$; then its inverse is $\operatorname{Nm}_d(\alpha)\,\sigma_d(\alpha)$, the same as its inverse in $\mathbb{C}$.
2. $\mathcal{O}_d^{\times}$ is an abelian group containing $\pm 1$ and closed under $u \mapsto -u$, conjugation and inversion; $\operatorname{Nm}_d(u^{-1}) = \operatorname{Nm}_d(u)$.
3. In coordinates: $m + n\sqrt{d}$ ($d \equiv 2, 3 \bmod 4$) is a unit iff $m^2 - dn^2 = \pm 1$; $m + n\frac{1 + \sqrt{d}}{2}$ ($d \equiv 1 \bmod 4$) is a unit iff $m^2 + mn - kn^2 = \pm 1$. In all cases, with $a = 2x$, $b = 2y$ integers, $\alpha = x + y\sqrt{d}$ is a unit iff $a^2 - db^2 = \pm 4$, and every such pair of integers gives a unit.
4. For $d < 0$ every unit has norm $1$; the units are $\pm 1, \pm i$ for $d = -1$; the six numbers $\pm 1$, $\frac{\pm 1 \pm \sqrt{-3}}{2}$, the powers of $\frac{1 + \sqrt{-3}}{2}$, for $d = -3$; and only $\pm 1$ otherwise.
5. For $d > 0$ with $d \equiv 2, 3 \pmod 4$, the units are exactly the images under $\iota$ of the units of $\mathbb{Z}[\sqrt{d}]$.
:::

## 직관

정수 $\mathbb{Z}$에서 가역원은 $1$과 $-1$뿐이고, 이것은 "절댓값이 $1$인 정수"입니다. 정수환에서는 노름이 그 절댓값 노릇을 합니다. 노름은 곱을 곱으로 보내고 정수환의 원소에서 정수이므로, $\alpha\beta = 1$이면 두 노름의 곱이 $1$이어서 노름은 $\pm 1$일 수밖에 없습니다. 거꾸로 노름이 $\pm 1$이면 $\alpha\,\sigma_d(\alpha) = \pm 1$이므로 $\pm\sigma_d(\alpha)$가 역원이고, 이것은 켤레이므로 다시 정수환에 듭니다.

그러면 가역원을 찾는 일은 $a^2 - db^2 = \pm 4$의 정수해를 찾는 일이 됩니다. $d < 0$이면 왼쪽이 $a^2 + |d|b^2$이어서 $b \ne 0$일 때 이미 $|d|$ 이상이므로, $|d|$가 $4$보다 크면 $b = 0$일 수밖에 없고 가역원은 $\pm 1$뿐입니다. $|d| \le 4$인 $d = -1, -2, -3$만 따로 따지면 되고, 그 가운데 $d = -2$에서는 해가 더 생기지 않습니다. $d > 0$이면 $a^2 - db^2$이 음수일 수도 있어서 해가 무한히 많을 수 있고, 이것이 정수론 3 의 펠 방정식과 이어집니다.

## 증명

:::idea
(1)은 노름의 곱셈성과 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$로 한다. (3)은 (1)을 좌표로 옮긴 것이다. (4)는 (3)의 (iii)의 $a^2 + |d|b^2 = 4$를 $b = 0$인 경우와 아닌 경우로 나눠 푼다.
:::

:::hint
$\mathcal{O}_d$는 $\mathbb{C}$의 부분환이므로 $\mathcal{O}_d$에서 $uv = 1$이면 $\mathbb{C}$에서도 $uv = 1$이다. 따라서 $\mathcal{O}_d$에서의 역원은 $\mathbb{C}$에서의 역원과 같다.
:::

:::proof
**쓰는 사실.** 정수 $c$에 대하여 $c^2 = |c|\,|c|$이고([[absolute-value|절댓값]]의 (5)), $|c|$는 $c$이거나 $-c$이므로 $0$ 이상인 정수이다. 따라서 $|c| = 0$이면 $c^2 = 0$, $|c| = 1$이면 $c^2 = 1$, $|c| \ge 2$이면 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)에 의해 $c^2 \ge 2 \cdot 2 = 4$이다. 같은 성질의 (10)에 의해 정수의 부등식을 실수의 부등식으로 읽는다. 특히 $c^2 = 2$이거나 $c^2 = 3$인 정수 $c$는 없고, $c \ne 0$이면 $c^2 \ge 1$이며, $c^2 = 4$이면 $c = 2$이거나 $c = -2$이다.

**(1)** $\alpha \in \mathcal{O}_d^{\times}$라 하자. $\alpha\beta = 1$인 $\beta \in \mathcal{O}_d$가 있다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta) = \operatorname{Nm}_d(1) = 1$이고, [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (4)에 의해 두 노름은 정수이다. 따라서 $\operatorname{Nm}_d(\alpha)$는 환 $\mathbb{Z}$의 가역원이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $1$이거나 $-1$이다.

거꾸로 $e = \operatorname{Nm}_d(\alpha)$가 $1$이거나 $-1$이라 하자. 노름과 대각합의 (2)의 (ii)에 의해 $\alpha \ne 0$이고, 같은 항목의 (2)의 (iii)에 의해 $\mathbb{C}$에서 $\alpha^{-1} = \iota(e)^{-1}\sigma_d(\alpha) = \iota(e)\,\sigma_d(\alpha)$이다($e^{-1} = e$이고 [[complex-field|복소수체]]의 (2)의 (i)). 정수환의 (3)에 의해 $\sigma_d(\alpha) \in \mathcal{O}_d$이고, 정수환의 (1)에 의해 $\iota(e)\,\sigma_d(\alpha) \in \mathcal{O}_d$이다. 따라서 $\gamma = \iota(e)\,\sigma_d(\alpha)$는 $\mathcal{O}_d$의 원소이고 $\alpha\gamma = \gamma\alpha = 1$이므로 $\alpha \in \mathcal{O}_d^{\times}$이다. 가역원과 체의 정의에서 역원은 하나뿐이므로 $\mathcal{O}_d$에서의 역원은 이 $\gamma$이고, 이것은 $\mathbb{C}$에서의 $\alpha^{-1}$이다.

**(2)** 정수환의 (1)에 의해 $\mathcal{O}_d$는 단위원을 갖는 가환환이므로, 가역원과 체의 (1)에 의해 $\mathcal{O}_d^{\times}$는 곱셈으로 아벨군이다. $u \in \mathcal{O}_d^{\times}$라 하자. 노름과 대각합의 (2)의 (i)에서 $q = -1$로 두면 $\operatorname{Nm}_d(-u) = (-1)^2\operatorname{Nm}_d(u) = \operatorname{Nm}_d(u)$이고, 같은 곳에서 $\operatorname{Nm}_d(\sigma_d(u)) = \operatorname{Nm}_d(u)$이다. $-u = \iota(-1)u$와 $\sigma_d(u)$는 정수환의 (1), (3)에 의해 $\mathcal{O}_d$에 속하고 노름이 $\pm 1$이므로 (1)에 의해 가역원이다. $u = 1$이면 노름이 $1$이므로 $1$과 $-1$도 가역원이다. $u^{-1}$은 군 $\mathcal{O}_d^{\times}$의 원소이고, 노름과 대각합의 (2)의 (iii)에 의해 $\operatorname{Nm}_d(u^{-1}) = \operatorname{Nm}_d(u)^{-1} = \operatorname{Nm}_d(u)$이다.

**(3)** (i), (ii)는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (i), (ii)가 주는 노름의 식을 (1)에 넣은 것이다. 정수 $m$, $n$에 대하여 $m + n\sqrt{d}$($d \equiv 2, 3$)와 $m + n \cdot \frac{1 + \sqrt{d}}{2}$($d \equiv 1$)는 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)에 의해 $\mathcal{O}_d$의 원소이고 그 좌표벡터는 $(m, n)$이다.

(iii) $\alpha = x + y\sqrt{d} \in \mathcal{O}_d$이면 정수환의 꼴의 (1)의 (iii)에 의해 $a = 2x$와 $b = 2y$는 정수이다. 노름과 대각합의 (1)에 의해
$$
\operatorname{Nm}_d(\alpha) = x^2 - dy^2 = \frac{a^2 - db^2}{4}
$$
이므로, $\operatorname{Nm}_d(\alpha) = \pm 1$인 것은 정확히 $a^2 - db^2 = \pm 4$일 때이고, (1)에 의해 이것은 정확히 $\alpha \in \mathcal{O}_d^{\times}$일 때이다. 거꾸로 정수 $a$, $b$가 $a^2 - db^2 = \pm 4$를 만족하고 $\beta = \frac{a}{2} + \frac{b}{2}\sqrt{d}$라 하자. 노름과 대각합의 (1)에 의해 $\operatorname{Tr}_d(\beta) = a$이고 $\operatorname{Nm}_d(\beta) = \frac{a^2 - db^2}{4} = \pm 1$이다. 둘 다 정수이므로 [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (1)에 의해 $\beta \in \mathcal{O}_d$이고, (1)에 의해 $\beta \in \mathcal{O}_d^{\times}$이다.

**(4)** $d < 0$이므로 노름과 대각합의 (5)에 의해 모든 $\alpha \in \mathcal{O}_d$에서 $\operatorname{Nm}_d(\alpha) \ge 0$이다. 따라서 가역원의 노름은 $-1$이 아니고 $1$이다. 이것이 (i)이다.

$e = -d$로 두면 $e$는 자연수이다. (3)의 (iii)과 (i)에 의해, $\mathcal{O}_d$의 가역원은 정확히 $\frac{a}{2} + \frac{b}{2}\sqrt{d}$ 꼴이고 정수 $a$, $b$가
$$
a^2 + e b^2 = 4
$$
를 만족하는 원소이다. [[quadratic-field|이차 수체]]의 (2)에 의해 원소마다 이런 $(a, b)$는 하나뿐이므로, 가역원을 모두 구하는 것은 이 방정식의 정수해 $(a, b)$를 모두 구하는 것과 같다.

$b = 0$인 해는 $a^2 = 4$, 곧 $a = 2$이거나 $a = -2$인 것이고, 이것은 가역원 $1$, $-1$이다.

$b \ne 0$인 해가 있다고 하자. $b^2 \ge 1$이므로 $e \le e b^2 = 4 - a^2 \le 4$이다. $d$는 제곱 인수가 없는 정수이므로 $d \ne -4$이고([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 정의에서 $2^2 \mid -4$), 따라서 $d$는 $-1$, $-2$, $-3$ 가운데 하나이다. 경우마다 따진다.

- $d = -1$: $a^2 + b^2 = 4$이고 $b \ne 0$이므로 $b^2 \le 4$, 곧 $|b|$는 $1$이거나 $2$이다. $|b| = 1$이면 $a^2 = 3$이 되어 정수해가 없다. $|b| = 2$이면 $a = 0$이다. 해는 $(0, 2)$, $(0, -2)$이고, $\sqrt{-1} = i$([[quadratic-field|이차 수체]]의 (5))이므로 가역원 $i$, $-i$이다.
- $d = -2$: $a^2 + 2b^2 = 4$이고 $b \ne 0$이므로 $2b^2 \le 4$, 곧 $|b| = 1$이고 $a^2 = 2$가 되어 정수해가 없다.
- $d = -3$: $a^2 + 3b^2 = 4$이고 $b \ne 0$이므로 $3b^2 \le 4$, 곧 $|b| = 1$이고 $a^2 = 1$이다. 해는 $(\pm 1, \pm 1)$의 넷(부호는 따로)이고, 가역원 $\frac{\pm 1 \pm \sqrt{-3}}{2}$이다.

$d$가 $-1$, $-2$, $-3$이 아니면 $b \ne 0$인 해가 없으므로 가역원은 $1$, $-1$뿐이다. 이것으로 (iv)와, (ii), (iii)의 집합이 맞다는 것을 보였다. (ii)의 마지막 문장은 가우스 정수의 노름의 (4)가 $\mathbb{Z}[i]^{\times} = \{1, -1, i, -i\}$라고 진술하는 것과 같다. (iii)의 여섯 원소는 좌표 $(a, b)$가 서로 다르므로 서로 다르다.

(iii)의 거듭제곱을 확인한다. $\rho = \frac{1 + \sqrt{-3}}{2}$로 두면(이 증명에서만 쓰는 이름이다) $d = -3 \equiv 1 \pmod 4$이고 $k = -1$이므로, 정수환의 꼴의 (3)에 의해 $\rho^2 = \rho + \iota(-1) = \rho - 1 = \frac{-1 + \sqrt{-3}}{2}$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $\rho^3 = \rho^2\rho = (\rho - 1)\rho = \rho^2 - \rho = -1$이고, 같은 항목의 (6)의 (ii)에 의해 $\rho^4 = \rho^3\rho = -\rho = \frac{-1 - \sqrt{-3}}{2}$, $\rho^5 = \rho^3\rho^2 = -\rho^2 = \frac{1 - \sqrt{-3}}{2}$, $\rho^6 = \rho^3\rho^3 = 1$이다. $\rho^0 = 1$이다.

**(5)** $d > 0$이고 $d \equiv 2, 3 \pmod 4$이므로 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (4)의 (i)에 의해 $d$는 제곱수가 아닌 자연수이고 $\mathcal{O}_d = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{d}]\}$이다. $\beta \in \mathbb{Z}[\sqrt{d}]$이면 노름과 대각합의 (6)의 (i)에 의해 $\operatorname{Nm}_d(\iota(\beta)) = N_d(\beta)$이다. 따라서 (1)과 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (3)에 의해 $\iota(\beta) \in \mathcal{O}_d^{\times}$인 것은 정확히 $N_d(\beta) = \pm 1$일 때, 곧 $\beta$가 $\mathbb{Z}[\sqrt{d}]$의 가역원일 때이다. $\mathcal{O}_d$의 모든 원소가 $\iota(\beta)$ 꼴이므로 마지막 등식도 따른다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 15 의 가역원 4 + √15]
$d = 15 \equiv 3 \pmod 4$이므로 (3)의 (i)로 판정합니다. $4^2 - 15 \cdot 1^2 = 1$이므로 $4 + \sqrt{15} \in \mathcal{O}_{15}^{\times}$이고, (1)에 의해 그 역원은 $\iota(1)\,\sigma_{15}(4 + \sqrt{15}) = 4 - \sqrt{15}$입니다. 실제로 $(4 + \sqrt{15})(4 - \sqrt{15}) = 16 - 15 = 1$입니다. (2)에 의해 $-4 - \sqrt{15}$, $-4 + \sqrt{15}$도 가역원입니다.
:::

:::example[d = 21 의 가역원 (5 + √21)/2]
$d = 21 \equiv 1 \pmod 4$입니다. $a = 5$, $b = 1$이면 $a^2 - 21b^2 = 25 - 21 = 4$이므로 (3)의 (iii)에 의해 $\frac{5}{2} + \frac{1}{2}\sqrt{21}$은 $\mathcal{O}_{21}$의 가역원이고 노름은 $1$입니다. $k = 5$이고 좌표벡터는 $(2, 1)$이어서 (3)의 (ii)의 식으로도 $2^2 + 2 \cdot 1 - 5 \cdot 1^2 = 1$입니다. 좌표 $x$, $y$가 정수가 아닌 가역원이 있습니다.
:::

:::counterexample[노름이 1 인 (3 + 4i)/5]
$d = -1$, $\gamma = \frac{3}{5} + \frac{4}{5}i$라 하면 $\operatorname{Nm}_{-1}(\gamma) = \frac{9}{25} + \frac{16}{25} = 1$입니다. 그러나 $\operatorname{Tr}_{-1}(\gamma) = \frac{6}{5}$이 정수가 아니므로 $\gamma \notin \mathcal{O}_{-1}$이고, $\gamma$는 $\mathcal{O}_{-1}$의 가역원이 아닙니다. (1)은 $\alpha$가 처음부터 $\mathcal{O}_d$에 들 때의 판정이며, 이차 수체의 원소 전체에서는 노름만으로 판정할 수 없습니다. 체 $\iota(\mathbb{Q})(\sqrt{-1})$에서는 $0$이 아닌 모든 원소가 가역원입니다.
:::

## 확인 질문

:::check[$d = -7$에서 $\frac{1 + \sqrt{-7}}{2}$는 가역원인가?]
아닙니다. $\frac{1 + \sqrt{-7}}{2}$의 노름은 $\frac{1 + 7}{4} = 2$이어서 $\pm 1$이 아닙니다. (4)의 (iv)에 의해 $\mathcal{O}_{-7}^{\times} = \{1, -1\}$입니다.
:::

:::check[정수 $n$을 옮긴 $\iota(n)$이 $\mathcal{O}_d$의 가역원인 것은 언제인가?]
$n = 1$이거나 $n = -1$일 때뿐입니다. $\operatorname{Nm}_d(\iota(n)) = n^2$이므로 (1)에 의해 $n^2 = \pm 1$이어야 하고, 이것은 $n = \pm 1$일 때입니다. $d$에 상관없이 그렇습니다.
:::

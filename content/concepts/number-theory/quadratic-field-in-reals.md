---
title: 실수 속의 ℚ(√d)
title_en: The Field ℚ(√d) inside the Reals
aliases: ["ℚ(√d)", "Q(sqrt d)", 실이차체, real quadratic field, 이차체의 켤레, 이차체의 노름, quadratic conjugate, quadratic norm, "N_d"]
kind: definition
field: number-theory
msc: ["11R11", "12F05"]
level: undergrad
summary: 제곱수가 아닌 자연수 d 에 대하여 ℚ(√d) 는 유리수 x, y 로 x + y√d 꼴인 실수 전체이고 이 꼴은 하나뿐이다. α = x + y√d 의 켤레를 α′ = x − y√d, 노름을 N_d(α) = αα′ = x² − dy² 로 정한다. 켤레는 합과 곱과 역수를 지키고 유리수를 고정하며, 노름은 곱셈적이고 0 에서만 0 이다. ℚ(√d) 의 무리수 α 는 정수 계수 이차식의 근이고, 유리수 계수의 이차식이 α 를 근으로 가지면 그 실근은 정확히 α 와 α′ 이다. 그래서 켤레와 노름은 α 를 품는 ℚ(√d) 를 어느 것으로 잡아도 같다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, square-root-exists, rational-and-irrational-numbers, gaussian-integers, ring-homomorphism, field, subfield, rational-numbers-field, polynomial-ring, simple-algebraic-extension, field-extension-examples, irrationality-of-square-root-of-nonsquare]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Quadratic extensions of ℚ 소절, 정의 'Quadratic extension of ℚ' source/s_ring_integers.ptx:8–22, prop_quad_ext_equality (2) :35–78, d_quad_conjugate_norm :79–90, 그 뒤의 warning :92–106, prop_quad_norm :107–165, th_quad_ext_field :166–210"
    checked: original
    note: "출처는 d 를 0, 1 이 아니고 제곱인수가 없는 정수로 두고, ℚ(√d) 를 q₁ + q₂√d (q₁, q₂ ∈ ℚ) 꼴인 복소수 전체로 정의하며(8–22행) d ≥ 0 일 때 real 이라 부른다. 이 항목은 d 를 제곱수가 아닌 자연수로 두고(제곱인수가 있어도 된다) ℚ(√d) 를 체의 확대의 예 항목의 (1)의 부분체로 쓴다. 표현의 유일성은 출처 prop_quad_ext_equality 의 (2)(35–78행)이고 이 항목의 (1)이다. 켤레와 노름의 정의(79–90행)는 이 항목의 (2), (3)의 정의와 같은데, 출처는 켤레를 윗줄로, 노름을 N_K 로 쓴다. 출처 85행은 N_K(α) = αᾱ = q₁² − q₂²√d 라 적는데, αᾱ 를 계산하면 q₁² − q₂²d 이고 출처의 뒤 증명(155행의 q₁² − q₂²d = 0)도 이 값을 쓴다. 그 뒤의 warning(92–106행)은 켤레를 복소 켤레와, 노름을 가우스 노름과 헷갈리지 말라고 하며 3 + 2√2 의 켤레가 3 − 2√2 이고 N_K(2 + 3√2) = −14 로 음수가 될 수 있다는 것을 보인다. 예시 'ℚ(√7) 에서 켤레, 노름, 역수' 의 N_7(β) = −3 이 같은 결론을 다른 수로 보인 것이다. prop_quad_norm(107–165행)은 켤레가 합과 곱을 지키고 노름이 곱셈적이라는 것(증명은 독자에게 남긴다), α ∈ ℚ ⇔ ᾱ = α, N_K(α) = 0 ⇔ α = 0 을 진술하며, 이 항목의 (2)(i)(ii)와 (3)(i)(ii)이다. th_quad_ext_field(166–210행)는 K 가 ℂ 의 부분환이고 체라는 것과 역원의 식 α⁻¹ = ᾱ/N_K(α) 를 진술하며, 이 항목의 (3)(iii)이다. 그 식의 가운데 꼴(181행)은 q₁/(q₁² − q₂²d) − q₂/(q₁² − q₂²d) 로 둘째 항에 √d 가 빠져 있고, 증명의 계산(201행)은 α · α/N_K(α) 로 적혀 있어 α · ᾱ/N_K(α) 여야 한다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 二次无理数 소절, continued-fraction.md:1341–1349; 같은 문서의 二次无理数的连分数 증명 안, continued-fraction.md:1420"
    checked: original
    note: "출처는 (실)이차 무리수를 정수 계수 이차방정식의 무리수 근이라 하고, 그것을 유리수 a, b 와 제곱인수가 없는 자연수 D 로 a + b√D 꼴로 쓸 수 있으며 그 켤레가 a − b√D 라고 적는다(1343–1349행). 이 항목의 (4)(ii)가 그 한 방향(ℚ(√d) 의 무리수는 정수 계수 이차식의 근)이고, 켤레는 (2)의 정의와 같다. 1420행은 'a + b√D 꼴로 쓰는 방법은 하나뿐'이라는 것을 써서 계수를 비교하며, 이것은 (1)의 유일성이다."
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 (p.111)
    checked: original
    note: "출처는 quadratic irrational 을 무리수이고 유리수 계수 이차다항식의 근인 실수로 정의한다. 이 항목의 (4)(i)(ii)에 의해 ℚ(√d) 의 원소 가운데 유리수가 아닌 것은 모두 그런 수이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. 유리수, 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고 [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체 $\mathbb{R}$의 부분체이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이고, 거듭제곱 $\alpha^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 부분체는 [[subfield|부분체]]의 뜻이고, 환 동형사상은 [[ring-homomorphism|환 준동형]]의 뜻이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이다.

**설정.** $d$가 제곱수가 아닌 자연수라 하자. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (2)에 의해 $X^2 - d$는 $\mathbb{Q}$ 위에서 기약이므로, [[field-extension-examples|체의 확대의 예]]의 (1)을 $a = d$에 쓸 수 있다. $\mathbb{Q}(\sqrt{d})$는 그 항목의 체, 곧 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에서 $E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{d}$로 둔 $\mathbb{R}$의 부분체 $\mathbb{Q}(\sqrt{d})$이다.

**정의.** 아래 (1)에 의해 각 $\alpha \in \mathbb{Q}(\sqrt{d})$마다 $\alpha = x + y\sqrt{d}$인 유리수 $x$, $y$가 정확히 하나씩 있다. 이 $x$, $y$로 $\alpha$의 **켤레**(conjugate)를 $\alpha' = x - y\sqrt{d}$로, $\alpha$의 **노름**(norm)을 $N_d(\alpha) = \alpha\alpha'$으로 정한다. 노름 $N_d$는 늘 인수와 함께 쓴다.

다음이 성립한다.

1. (원소의 꼴) $\mathbb{Q}(\sqrt{d}) = \{x + y\sqrt{d} : x, y \in \mathbb{Q}\}$이고, 이것은 $\mathbb{Q}$와 $\sqrt{d}$를 포함하는 $\mathbb{R}$의 부분체 가운데 가장 작은 것이다. 각 $\alpha \in \mathbb{Q}(\sqrt{d})$마다 $\alpha = x + y\sqrt{d}$인 유리수 $x$, $y$는 정확히 하나씩 있다. $\alpha \in \mathbb{Q}$인 것은 정확히 $y = 0$일 때이다. 또 유리수 $x$, $y$, $u$, $v$에 대하여
   $$
   \begin{aligned}
   &(x + y\sqrt{d}) + (u + v\sqrt{d}) \\
   &\quad = (x + u) + (y + v)\sqrt{d}, \\
   &(x + y\sqrt{d})(u + v\sqrt{d}) \\
   &\quad = (xu + dyv) + (xv + yu)\sqrt{d}
   \end{aligned}
   $$
   이다.
2. (켤레) $\alpha, \beta \in \mathbb{Q}(\sqrt{d})$이고 $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)라 하자.
   - (i) $\alpha' \in \mathbb{Q}(\sqrt{d})$이고 $(\alpha + \beta)' = \alpha' + \beta'$, $(\alpha\beta)' = \alpha'\beta'$, $(-\alpha)' = -\alpha'$, $(\alpha')' = \alpha$이다. 유리수 $q$에 대하여 $q' = q$이고, $(\sqrt{d})' = -\sqrt{d}$이다. 따라서 $\mathbb{Q}(\sqrt{d})$의 원소 $\alpha$에 $\alpha'$을 대응시키는 함수 $\mathbb{Q}(\sqrt{d}) \to \mathbb{Q}(\sqrt{d})$는 환 동형사상이고, 그 역함수는 자기 자신이며, $\mathbb{Q}$의 모든 원소를 고정한다.
   - (ii) $\alpha + \alpha' = 2x$이고 $\alpha - \alpha' = 2y\sqrt{d}$이다. $\alpha' = \alpha$인 것은 정확히 $\alpha \in \mathbb{Q}$일 때이다.
   - (iii) $\alpha \ne 0$이면 $\alpha' \ne 0$이고 $(\alpha^{-1})' = (\alpha')^{-1}$이다. $\beta \ne 0$이면 $\left(\dfrac{\alpha}{\beta}\right)' = \dfrac{\alpha'}{\beta'}$이다.
   - (iv) $0$ 이상인 모든 정수 $n$에 대하여 $\alpha^n \in \mathbb{Q}(\sqrt{d})$이고 $(\alpha^n)' = (\alpha')^n$이다.
3. (노름) $\alpha, \beta \in \mathbb{Q}(\sqrt{d})$이고 $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)라 하자.
   - (i) $N_d(\alpha) = x^2 - dy^2$이고 $N_d(\alpha) \in \mathbb{Q}$이다. $N_d(\alpha\beta) = N_d(\alpha)N_d(\beta)$, $N_d(\alpha') = N_d(\alpha)$, $N_d(-\alpha) = N_d(\alpha)$이고, 유리수 $q$에 대하여 $N_d(q) = q^2$이다. $0$ 이상인 모든 정수 $n$에 대하여 $N_d(\alpha^n) = N_d(\alpha)^n$이다.
   - (ii) $N_d(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다.
   - (iii) $\alpha \ne 0$이면 $\alpha^{-1} = N_d(\alpha)^{-1}\alpha'$이다.
4. (이차식의 근) $\alpha \in \mathbb{Q}(\sqrt{d})$이고 $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)라 하자.
   - (i) $\alpha$가 무리수인 것은 정확히 $y \ne 0$일 때이고, 이때 $\alpha' \ne \alpha$이다.
   - (ii) 모든 실수 $t$에 대하여 $t^2 - 2xt + N_d(\alpha) = (t - \alpha)(t - \alpha')$이다. 또 $k(X^2 - 2xX + N_d(\alpha)) \in \mathbb{Z}[X]$인 자연수 $k$가 있다. 따라서 $\alpha$와 $\alpha'$은 계수가 유리수인 모닉 이차식 $X^2 - 2xX + N_d(\alpha)$의 근이고, 최고차계수가 $0$이 아닌 정수 계수 이차식의 근이다.
   - (iii) $\alpha$가 무리수이고, 유리수 $a$, $b$, $c$가 $a \ne 0$이며 $a\alpha^2 + b\alpha + c = 0$을 만족한다고 하자. 그러면 $b = -a(\alpha + \alpha')$, $c = a\alpha\alpha'$이고, 모든 실수 $t$에 대하여 $at^2 + bt + c = a(t - \alpha)(t - \alpha')$이다. 따라서 $at^2 + bt + c = 0$인 실수 $t$는 정확히 $\alpha$와 $\alpha'$ 둘이다.
5. (켤레는 $d$에 따르지 않는다) $e$도 제곱수가 아닌 자연수이고 $\alpha \in \mathbb{Q}(\sqrt{d}) \cap \mathbb{Q}(\sqrt{e})$라 하자. $\mathbb{Q}(\sqrt{d})$의 원소로 본 $\alpha$의 켤레와 $\mathbb{Q}(\sqrt{e})$의 원소로 본 $\alpha$의 켤레는 같고, 따라서 $N_d(\alpha) = N_e(\alpha)$이다.
6. (제곱인수) 자연수 $k$에 대하여 $k^2 d$는 제곱수가 아니고, $\sqrt{k^2 d} = k\sqrt{d}$이며 $\mathbb{Q}(\sqrt{k^2 d}) = \mathbb{Q}(\sqrt{d})$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers. Rational and irrational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers, and $\mathbb{Q}$ is a subfield of the field $\mathbb{R}$ by (1) of the entry on the field of rational numbers. The square root $\sqrt{a}$ is as in the entry on the existence of square roots, and the power $\alpha^n$ ($n$ an integer with $n \ge 0$) is the power of a real number. Subfields and ring isomorphisms are in the sense of the entries on subfields and ring homomorphisms. Perfect squares are as in the entry on irrationality of square roots of non-squares.

**Setting.** Let $d$ be a natural number that is not a perfect square. By (2) of the entry on irrationality of square roots, $X^2 - d$ is irreducible over $\mathbb{Q}$, so (1) of the entry on examples of field extensions applies with $a = d$. $\mathbb{Q}(\sqrt{d})$ is the field of that entry, that is, the subfield $\mathbb{Q}(\sqrt{d})$ of $\mathbb{R}$ from (1) of the entry on simple algebraic extensions with $E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{d}$.

**Definition.** By (1) below, for each $\alpha \in \mathbb{Q}(\sqrt{d})$ there is exactly one pair of rational numbers $x$, $y$ with $\alpha = x + y\sqrt{d}$. With these $x$, $y$, the **conjugate** of $\alpha$ is $\alpha' = x - y\sqrt{d}$ and the **norm** of $\alpha$ is $N_d(\alpha) = \alpha\alpha'$. The norm $N_d$ is always written with its argument.

The following hold.

1. (Form of the elements) $\mathbb{Q}(\sqrt{d}) = \{x + y\sqrt{d} : x, y \in \mathbb{Q}\}$, and it is the smallest subfield of $\mathbb{R}$ containing $\mathbb{Q}$ and $\sqrt{d}$. For each $\alpha \in \mathbb{Q}(\sqrt{d})$ there is exactly one pair of rational numbers $x$, $y$ with $\alpha = x + y\sqrt{d}$. Moreover $\alpha \in \mathbb{Q}$ exactly when $y = 0$. For rational numbers $x$, $y$, $u$, $v$ we have
   $$
   \begin{aligned}
   &(x + y\sqrt{d}) + (u + v\sqrt{d}) \\
   &\quad = (x + u) + (y + v)\sqrt{d}, \\
   &(x + y\sqrt{d})(u + v\sqrt{d}) \\
   &\quad = (xu + dyv) + (xv + yu)\sqrt{d}.
   \end{aligned}
   $$
2. (Conjugate) Let $\alpha, \beta \in \mathbb{Q}(\sqrt{d})$ and $\alpha = x + y\sqrt{d}$ ($x, y \in \mathbb{Q}$).
   - (i) $\alpha' \in \mathbb{Q}(\sqrt{d})$, and $(\alpha + \beta)' = \alpha' + \beta'$, $(\alpha\beta)' = \alpha'\beta'$, $(-\alpha)' = -\alpha'$, $(\alpha')' = \alpha$. For a rational number $q$, $q' = q$, and $(\sqrt{d})' = -\sqrt{d}$. Hence the function $\mathbb{Q}(\sqrt{d}) \to \mathbb{Q}(\sqrt{d})$ sending $\alpha$ to $\alpha'$ is a ring isomorphism, it is its own inverse, and it fixes every element of $\mathbb{Q}$.
   - (ii) $\alpha + \alpha' = 2x$ and $\alpha - \alpha' = 2y\sqrt{d}$. Moreover $\alpha' = \alpha$ exactly when $\alpha \in \mathbb{Q}$.
   - (iii) If $\alpha \ne 0$, then $\alpha' \ne 0$ and $(\alpha^{-1})' = (\alpha')^{-1}$. If $\beta \ne 0$, then $(\alpha/\beta)' = \alpha'/\beta'$.
   - (iv) For every integer $n \ge 0$, $\alpha^n \in \mathbb{Q}(\sqrt{d})$ and $(\alpha^n)' = (\alpha')^n$.
3. (Norm) Let $\alpha, \beta \in \mathbb{Q}(\sqrt{d})$ and $\alpha = x + y\sqrt{d}$ ($x, y \in \mathbb{Q}$).
   - (i) $N_d(\alpha) = x^2 - dy^2$ and $N_d(\alpha) \in \mathbb{Q}$. Moreover $N_d(\alpha\beta) = N_d(\alpha)N_d(\beta)$, $N_d(\alpha') = N_d(\alpha)$, $N_d(-\alpha) = N_d(\alpha)$, and $N_d(q) = q^2$ for a rational number $q$. For every integer $n \ge 0$, $N_d(\alpha^n) = N_d(\alpha)^n$.
   - (ii) $N_d(\alpha) = 0$ exactly when $\alpha = 0$.
   - (iii) If $\alpha \ne 0$, then $\alpha^{-1} = N_d(\alpha)^{-1}\alpha'$.
4. (Roots of quadratics) Let $\alpha \in \mathbb{Q}(\sqrt{d})$ and $\alpha = x + y\sqrt{d}$ ($x, y \in \mathbb{Q}$).
   - (i) $\alpha$ is irrational exactly when $y \ne 0$, and then $\alpha' \ne \alpha$.
   - (ii) For every real number $t$, $t^2 - 2xt + N_d(\alpha) = (t - \alpha)(t - \alpha')$. There is a natural number $k$ with $k(X^2 - 2xX + N_d(\alpha)) \in \mathbb{Z}[X]$. Hence $\alpha$ and $\alpha'$ are roots of the monic quadratic $X^2 - 2xX + N_d(\alpha)$ with rational coefficients, and of a quadratic with integer coefficients and nonzero leading coefficient.
   - (iii) Suppose $\alpha$ is irrational and rational numbers $a$, $b$, $c$ with $a \ne 0$ satisfy $a\alpha^2 + b\alpha + c = 0$. Then $b = -a(\alpha + \alpha')$, $c = a\alpha\alpha'$, and $at^2 + bt + c = a(t - \alpha)(t - \alpha')$ for every real number $t$. Hence the real numbers $t$ with $at^2 + bt + c = 0$ are exactly $\alpha$ and $\alpha'$.
5. (The conjugate does not depend on $d$) Let $e$ also be a natural number that is not a perfect square, and let $\alpha \in \mathbb{Q}(\sqrt{d}) \cap \mathbb{Q}(\sqrt{e})$. The conjugate of $\alpha$ as an element of $\mathbb{Q}(\sqrt{d})$ equals its conjugate as an element of $\mathbb{Q}(\sqrt{e})$; hence $N_d(\alpha) = N_e(\alpha)$.
6. (Square factors) For a natural number $k$, $k^2 d$ is not a perfect square, $\sqrt{k^2 d} = k\sqrt{d}$, and $\mathbb{Q}(\sqrt{k^2 d}) = \mathbb{Q}(\sqrt{d})$.
:::

## 직관

$\mathbb{Q}(\sqrt{d})$는 유리수에 무리수 $\sqrt{d}$ 하나를 붙여 사칙연산을 마음껏 한 결과입니다. $\sqrt{d}\sqrt{d} = d$가 유리수이므로 아무리 곱해도 $\sqrt{d}$의 거듭제곱이 쌓이지 않고, 모든 수가 "유리수 부분 $x$"와 "$\sqrt{d}$의 계수 $y$" 두 칸으로 정리됩니다. 두 칸의 값이 하나로 정해진다는 것이 (1)의 유일성이고, 이것은 $\sqrt{d}$가 무리수라는 데서 옵니다.

켤레는 $\sqrt{d}$를 $-\sqrt{d}$로 바꾸는 것입니다. $\sqrt{d}$와 $-\sqrt{d}$는 둘 다 제곱하면 $d$가 되므로, 유리수와 $\sqrt{d}$로 쓴 계산식에서 $\sqrt{d}$를 모두 $-\sqrt{d}$로 바꿔도 등식은 그대로 맞습니다. 이것이 (2)(i)의 "켤레는 합과 곱을 지킨다"이고, (4)(iii)에서 "$\alpha$가 이차식의 근이면 $\alpha'$도 같은 이차식의 근"이 되는 까닭입니다. 이차식의 근은 많아야 둘이므로, $\alpha$가 무리수이면 $\alpha$의 켤레는 "$\alpha$가 근인 유리수 계수 이차식의 다른 근"으로 정해지고, 그래서 (5)처럼 $\alpha$를 어느 $\mathbb{Q}(\sqrt{d})$의 원소로 보든 켤레가 같습니다.

노름 $N_d(\alpha) = x^2 - dy^2$는 가우스 정수의 노름과 닮았지만 다릅니다. [[gaussian-integers|가우스 정수]]는 $\mathbb{Z} \subseteq \mathbb{C}$가 아니어서 정수를 $\iota$로 옮겨 복소수로 다루고 노름 $N(\alpha) = a^2 + b^2$은 $0$ 이상이지만, 여기서는 $\mathbb{Q} \subseteq \mathbb{R}$이므로 $\mathbb{Q}(\sqrt{d})$를 $\mathbb{R}$ 안에서 바로 정의하고, 노름은 음수일 수도 있습니다. 두 노름은 기호도 $N(\alpha)$와 $N_d(\alpha)$로 구별합니다. 켤레 $\alpha'$도 복소 켤레와 다릅니다. $\alpha$는 실수이므로 $\iota$로 복소수로 옮겨 복소 켤레를 취하면 $\iota(\alpha)$ 그대로이지만, $\alpha'$은 $y \ne 0$이면 $\alpha$와 다른 실수입니다.

## 증명

:::idea
(1)은 체의 확대의 예의 (1)을 옮겨 적는 것이고, 켤레가 잘 정의되는 것은 그 유일성 때문이다. (2)와 (3)은 (1)의 곱셈 공식에서 $\sqrt{d}$의 계수의 부호를 바꿔 비교하는 계산이다. (4)(iii)은 주어진 이차식에 켤레를 취해 $\alpha'$도 근임을 얻고, 두 식을 빼서 $\alpha - \alpha' \ne 0$으로 나눈다.
:::

:::hint
(3)(ii)에서 $\alpha' = 0$이면 $\alpha = (\alpha')' = 0' = 0$이다. 유일성의 논법($q_1^2 = q_2^2 d$에서 $d$의 소인수)을 쓰지 않아도 된다.
:::

:::hint
(5)는 (4)(ii)의 이차식 $X^2 - 2xX + N_d(\alpha)$에 (4)(iii)을 $\mathbb{Q}(\sqrt{e})$ 쪽에서 쓴다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$는 체이므로, 아래의 식 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)–(K12)로 한다. 실수의 순서의 성질의 번호는 "순서 (5)의 (iii)"처럼 앞에 "순서"를 붙여 짚는다. $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 유리수끼리의 합, 차, 곱, $0$이 아닌 유리수의 역수는 유리수이다. $\sqrt{d}\sqrt{d} = d$이다([[square-root-exists|제곱근의 존재]]의 (1)). [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{d}$는 무리수이고, 같은 항목의 (3)에 의해 $d \ge 2$이고 $1 < \sqrt{d}$이므로 $\sqrt{d} \ne 0$이다.

**(1)** [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 $\mathbb{Q}(\sqrt{d})$의 모든 원소는 유리수 $x$, $y$로 $x + y\sqrt{d}$로 쓰이고 그 $x$, $y$는 정확히 하나로 정해진다. 거꾸로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $\mathbb{Q}(\sqrt{d})$는 $\mathbb{Q}$와 $\sqrt{d}$를 포함하는 $\mathbb{R}$의 부분체이므로, 유리수 $x$, $y$에 대하여 $x + y\sqrt{d} \in \mathbb{Q}(\sqrt{d})$이다([[subfield|부분체]]는 덧셈과 곱셈에 닫혀 있다). 따라서 두 집합은 같다. "가장 작다"는 단순 대수적 확대의 (1)이다.

$y = 0$이면 $\alpha = x \in \mathbb{Q}$이다. 거꾸로 $\alpha \in \mathbb{Q}$이면 $\alpha = \alpha + 0 \cdot \sqrt{d}$이고 $\alpha$, $0$은 유리수이므로, 유일성에 의해 $y = 0$이다.

합의 공식은 (K1), (K2), (K3)이고, 곱의 공식은 분배법칙으로 전개한 $xu + xv\sqrt{d} + yu\sqrt{d} + yv\sqrt{d}\sqrt{d}$에 $\sqrt{d}\sqrt{d} = d$를 쓴 것이다. 오른쪽의 $x + u$, $y + v$, $xu + dyv$, $xv + yu$는 유리수이다.

**켤레가 잘 정의되는 까닭.** (1)에 의해 $\alpha$마다 $x$, $y$가 하나로 정해지므로 $\alpha' = x - y\sqrt{d}$는 $\alpha$로 하나로 정해진다.

**(2)** $\alpha = x + y\sqrt{d}$, $\beta = u + v\sqrt{d}$($x, y, u, v \in \mathbb{Q}$)라 하자.

(i) $\alpha' = x + (-y)\sqrt{d}$이고 $x$, $-y$는 유리수이므로 $\alpha' \in \mathbb{Q}(\sqrt{d})$이고, 이 표현에 유일성을 쓰면 $\alpha'$의 두 유리수는 $x$, $-y$이다. 따라서 $(\alpha')' = x - (-y)\sqrt{d} = x + y\sqrt{d} = \alpha$이다. (1)의 합의 공식에 의해 $\alpha + \beta = (x + u) + (y + v)\sqrt{d}$이므로
$$
\begin{aligned}
(\alpha + \beta)' &= (x + u) - (y + v)\sqrt{d} \\
&= \alpha' + \beta'
\end{aligned}
$$
이다. 곱의 공식에 의해 $\alpha\beta = (xu + dyv) + (xv + yu)\sqrt{d}$이고, 같은 공식을 $\alpha' = x + (-y)\sqrt{d}$, $\beta' = u + (-v)\sqrt{d}$에 쓰면
$$
\begin{aligned}
\alpha'\beta' &= (xu + d(-y)(-v)) \\
&\quad + (x(-v) + (-y)u)\sqrt{d} \\
&= (xu + dyv) - (xv + yu)\sqrt{d}
\end{aligned}
$$
이므로 $(\alpha\beta)' = \alpha'\beta'$이다. $-\alpha = (-x) + (-y)\sqrt{d}$이므로 $(-\alpha)' = -x + y\sqrt{d} = -\alpha'$이다. 유리수 $q = q + 0 \cdot \sqrt{d}$에 대하여 $q' = q - 0 \cdot \sqrt{d} = q$이고, $\sqrt{d} = 0 + 1 \cdot \sqrt{d}$에 대하여 $(\sqrt{d})' = 0 - 1 \cdot \sqrt{d} = -\sqrt{d}$이다.

켤레를 대응시키는 함수를 $\sigma$라 하자. 위의 두 등식에 의해 $\sigma$는 환 준동형이다. $(\alpha')' = \alpha$이므로 $\sigma \circ \sigma$는 항등함수이고, 따라서 $\sigma$는 전단사이며 역함수는 $\sigma$ 자신이다. 곧 $\sigma$는 환 동형사상이다. $q' = q$이므로 $\sigma$는 $\mathbb{Q}$의 원소를 고정한다.

(ii) $\alpha + \alpha' = (x + y\sqrt{d}) + (x - y\sqrt{d}) = 2x$이고 $\alpha - \alpha' = 2y\sqrt{d}$이다. $\alpha \in \mathbb{Q}$이면 (i)에 의해 $\alpha' = \alpha$이다. 거꾸로 $\alpha' = \alpha$이면 $2y\sqrt{d} = 0$이고, $2 \ne 0$, $\sqrt{d} \ne 0$이므로 (K10)에 의해 $y = 0$이며, (1)에 의해 $\alpha \in \mathbb{Q}$이다.

(iii) $\alpha \ne 0$이라 하자. $\alpha' = 0$이면 (i)에 의해 $\alpha = (\alpha')' = 0' = 0$이 되어 어긋나므로 $\alpha' \ne 0$이다. [[subfield|부분체]]의 (1)에 의해 $\mathbb{R}$에서의 역수 $\alpha^{-1}$은 $\mathbb{Q}(\sqrt{d})$에 속하고, (i)에 의해 $\alpha'(\alpha^{-1})' = (\alpha\alpha^{-1})' = 1' = 1$이다. (K8)의 (iii)(역수의 유일성)에 의해 $(\alpha^{-1})' = (\alpha')^{-1}$이다. $\beta \ne 0$이면 $\alpha/\beta = \alpha\beta^{-1}$이므로 $(\alpha/\beta)' = \alpha'(\beta^{-1})' = \alpha'(\beta')^{-1} = \alpha'/\beta'$이다.

(iv) $n$에 대한 귀납으로 보인다. $n = 0$이면 $\alpha^0 = 1 \in \mathbb{Q}$이고 $(\alpha^0)' = 1' = 1 = (\alpha')^0$이다. $\alpha^n \in \mathbb{Q}(\sqrt{d})$이고 $(\alpha^n)' = (\alpha')^n$이라 하면, [[power-of-a-real-number|실수의 거듭제곱]]의 정의에 의해 $\alpha^{n+1} = \alpha^n \alpha$는 $\mathbb{Q}(\sqrt{d})$의 두 원소의 곱이므로 $\mathbb{Q}(\sqrt{d})$의 원소이고, (i)에 의해 $(\alpha^{n+1})' = (\alpha^n)'\alpha' = (\alpha')^n\alpha' = (\alpha')^{n+1}$이다.

**(3)** (i) $N_d(\alpha) = (x + y\sqrt{d})(x - y\sqrt{d}) = xx - yy\sqrt{d}\sqrt{d} = x^2 - dy^2$이고, 이것은 유리수이다. (2)(i)에 의해
$$
\begin{aligned}
N_d(\alpha\beta) &= \alpha\beta(\alpha\beta)' = \alpha\alpha'\beta\beta' \\
&= N_d(\alpha)N_d(\beta)
\end{aligned}
$$
이고, $N_d(\alpha') = \alpha'(\alpha')' = \alpha'\alpha = N_d(\alpha)$, $N_d(-\alpha) = (-\alpha)(-\alpha') = \alpha\alpha' = N_d(\alpha)$((K12)의 (iii))이다. 유리수 $q$에 대하여 $N_d(q) = qq' = qq = q^2$이다. $N_d(\alpha^n) = N_d(\alpha)^n$은 $n$에 대한 귀납으로 보인다. $n = 0$이면 양변이 $N_d(1) = 1$이고, $n$에서 성립하면 곱셈성에 의해 $N_d(\alpha^{n+1}) = N_d(\alpha^n)N_d(\alpha) = N_d(\alpha)^n N_d(\alpha) = N_d(\alpha)^{n+1}$이다.

(ii) $\alpha = 0$이면 $N_d(\alpha) = 0 \cdot 0' = 0$이다((K9)). $\alpha \ne 0$이면 (2)(iii)에 의해 $\alpha' \ne 0$이고, (K12)의 (vi)에 의해 $N_d(\alpha) = \alpha\alpha' \ne 0$이다.

(iii) $\alpha \ne 0$이면 (ii)에 의해 $N_d(\alpha) \ne 0$이고, $\alpha \cdot N_d(\alpha)^{-1}\alpha' = N_d(\alpha)^{-1}N_d(\alpha) = 1$이다. (K8)의 (iii)에 의해 $\alpha^{-1} = N_d(\alpha)^{-1}\alpha'$이다.

**(4)** (i) $\alpha$는 실수이므로, $\alpha$가 무리수인 것은 정확히 $\alpha \notin \mathbb{Q}$일 때이고, (1)에 의해 이것은 정확히 $y \ne 0$일 때이다. 이때 (2)(ii)에 의해 $\alpha' \ne \alpha$이다.

(ii) 실수 $t$에 대하여 전개하면
$$
\begin{aligned}
(t - \alpha)(t - \alpha') &= tt - (\alpha + \alpha')t \\
&\quad + \alpha\alpha'
\end{aligned}
$$
이고, (2)(ii)와 노름의 정의에 의해 이것은 $t^2 - 2xt + N_d(\alpha)$이다. $-2x$와 $N_d(\alpha)$는 유리수이므로 $X^2 - 2xX + N_d(\alpha) \in \mathbb{Q}[X]$이고, [[rational-numbers-field|유리수체]]의 (3)에 의해 $k(X^2 - 2xX + N_d(\alpha)) \in \mathbb{Z}[X]$인 자연수 $k$가 있다. 그 최고차계수는 $k \ne 0$이다. 위 등식에 $t = \alpha$, $t = \alpha'$을 넣으면 오른쪽이 $0$이므로, $\alpha$와 $\alpha'$은 $t^2 - 2xt + N_d(\alpha) = 0$을 만족하고 그 $k$배도 $0$이다.

(iii) $a\alpha^2 + b\alpha + c = 0$의 양변에 켤레를 취하자. $a$, $b$, $c$는 유리수이므로 (2)(i)과 (iv)에 의해 $a(\alpha')^2 + b\alpha' + c = 0' = 0$이다. 두 식을 빼면
$$
a(\alpha^2 - (\alpha')^2) + b(\alpha - \alpha') = 0
$$
이고, $\alpha^2 - (\alpha')^2 = (\alpha - \alpha')(\alpha + \alpha')$이므로 $(\alpha - \alpha')\bigl(a(\alpha + \alpha') + b\bigr) = 0$이다. (i)에 의해 $\alpha - \alpha' \ne 0$이므로 (K10)에 의해 $b = -a(\alpha + \alpha')$이다. 이것을 처음 식에 넣으면
$$
\begin{aligned}
c &= -a\alpha^2 - b\alpha \\
&= -a\alpha^2 + a(\alpha + \alpha')\alpha \\
&= a\alpha\alpha'
\end{aligned}
$$
이다. 따라서 실수 $t$에 대하여
$$
\begin{aligned}
&at^2 + bt + c \\
&\quad = a\bigl(t^2 - (\alpha + \alpha')t + \alpha\alpha'\bigr) \\
&\quad = a(t - \alpha)(t - \alpha')
\end{aligned}
$$
이다. $a \ne 0$이므로 (K10)과 (K12)의 (vi)에 의해 이 값이 $0$인 것은 정확히 $t - \alpha = 0$이거나 $t - \alpha' = 0$일 때, 곧 $t = \alpha$이거나 $t = \alpha'$일 때이다((K12)의 (v)). (i)에 의해 $\alpha \ne \alpha'$이므로 그런 실수는 정확히 둘이다.

**(5)** $\alpha$의 $\mathbb{Q}(\sqrt{d})$에서의 켤레를 $\alpha'_d$, $\mathbb{Q}(\sqrt{e})$에서의 켤레를 $\alpha'_e$라 쓰자(이 기호는 이 증명 안에서만 쓴다). $\alpha \in \mathbb{Q}$이면 (2)(i)에 의해 $\alpha'_d = \alpha = \alpha'_e$이다. $\alpha \notin \mathbb{Q}$라 하자. $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)로 쓰면 (4)(ii)에 의해 $\alpha$는 $\alpha^2 - 2x\alpha + N_d(\alpha) = 0$을 만족하고, 계수 $1$, $-2x$, $N_d(\alpha)$는 유리수이며 $1 \ne 0$이다. $\alpha$는 $\mathbb{Q}(\sqrt{e})$의 무리수이므로 (4)(iii)을 $\mathbb{Q}(\sqrt{e})$에 쓰면 $t^2 - 2xt + N_d(\alpha) = 0$인 실수 $t$는 정확히 $\alpha$와 $\alpha'_e$이고 $\alpha'_e \ne \alpha$이다. 한편 (4)(ii)에 의해 $\alpha'_d$도 이 등식을 만족하고, (4)(i)에 의해 $\alpha'_d \ne \alpha$이다. 따라서 $\alpha'_d = \alpha'_e$이고, $N_d(\alpha) = \alpha\alpha'_d = \alpha\alpha'_e = N_e(\alpha)$이다.

**(6)** $k$를 자연수라 하자. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{k^2 d} = \sqrt{kk}\sqrt{d} = k\sqrt{d}$이다($0 \le k$이므로 $\sqrt{kk} = k$). $k^2 d$가 제곱수라면 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{k^2 d} = k\sqrt{d}$는 정수 $j$이고, $\sqrt{d} = j/k$는 유리수가 되어 $\sqrt{d}$가 무리수라는 것에 어긋난다. 따라서 $k^2 d$는 제곱수가 아니고 $\mathbb{Q}(\sqrt{k^2 d})$가 정의된다. (1)을 $k^2 d$와 $d$에 쓰면, 유리수 $x$, $y$에 대하여 $x + y\sqrt{k^2 d} = x + (yk)\sqrt{d}$이고 $x + y\sqrt{d} = x + (y/k)\sqrt{k^2 d}$이며 $yk$, $y/k$는 유리수이므로 두 집합은 같다. $\blacksquare$
:::

## 예시와 반례

:::example[ℚ(√7) 에서 켤레, 노름, 역수]
$d = 7$이라 하고 $\alpha = 3 + \sqrt{7}$, $\beta = \dfrac{1}{3} + \dfrac{2}{3}\sqrt{7}$이라 하겠습니다. $\alpha' = 3 - \sqrt{7}$이고 (3)(i)에 의해
$$
\begin{aligned}
N_7(\alpha) &= 3^2 - 7 \cdot 1^2 = 2, \\
N_7(\beta) &= \frac{1}{9} - 7 \cdot \frac{4}{9} = -3
\end{aligned}
$$
입니다. 노름은 이렇게 음수일 수도 있습니다. (3)(iii)에 의해 $\alpha^{-1} = \dfrac{1}{2}(3 - \sqrt{7})$이고, 실제로 $(3 + \sqrt{7})(3 - \sqrt{7}) = 9 - 7 = 2$입니다.

곱의 공식으로 $\alpha\beta = \dfrac{17}{3} + \dfrac{7}{3}\sqrt{7}$이고, $N_7(\alpha\beta) = \dfrac{289}{9} - 7 \cdot \dfrac{49}{9} = \dfrac{289 - 343}{9} = -6$입니다. 이것은 (3)(i)대로 $N_7(\alpha)N_7(\beta) = 2 \cdot (-3)$과 같습니다.

(4)(ii)에 의해 $\alpha$와 $\alpha'$은 $X^2 - 6X + 2$의 근입니다. $\alpha^2 = 16 + 6\sqrt{7}$이므로 $\alpha^2 - 6\alpha + 2 = 16 + 6\sqrt{7} - 18 - 6\sqrt{7} + 2 = 0$입니다.
:::

:::example[ℚ(√28) 은 ℚ(√7) 이다]
(6)을 $d = 7$, $k = 2$에 쓰면 $28 = 2^2 \cdot 7$은 제곱수가 아니고 $\sqrt{28} = 2\sqrt{7}$이며 $\mathbb{Q}(\sqrt{28}) = \mathbb{Q}(\sqrt{7})$입니다. $\gamma = 1 + \sqrt{28}$은 $\mathbb{Q}(\sqrt{28})$의 원소로는 $1 + 1 \cdot \sqrt{28}$이어서 켤레가 $1 - \sqrt{28}$이고, $\mathbb{Q}(\sqrt{7})$의 원소로는 $1 + 2\sqrt{7}$이어서 켤레가 $1 - 2\sqrt{7}$입니다. 두 켤레는 같은 수이고, 이것이 (5)입니다. 노름도 $N_{28}(\gamma) = 1 - 28 = -27$, $N_7(\gamma) = 1 - 7 \cdot 4 = -27$로 같습니다.
:::

:::counterexample[켤레는 순서를 지키지 않는다]
켤레는 합과 곱을 지키지만 크기의 순서는 지키지 않습니다. $0 < \sqrt{7}$이지만 $(\sqrt{7})' = -\sqrt{7} < 0 = 0'$입니다. 또 $8 + 3\sqrt{7}$은 $15$보다 크지만($3\sqrt{7} > 7$은 $63 > 49$에서 나옵니다) 그 켤레 $8 - 3\sqrt{7} = \dfrac{1}{8 + 3\sqrt{7}}$은 $0$과 $1$ 사이에 있습니다. 여기서 둘째 등식은 $N_7(8 + 3\sqrt{7}) = 64 - 63 = 1$과 (3)(iii)에서 나옵니다.
:::

:::counterexample[제곱수 d = 4 에서는 켤레가 정해지지 않는다]
이 항목은 $d$가 제곱수가 아니라고 둡니다. $d = 4$이면 $\sqrt{4} = 2$가 유리수여서 $x + y\sqrt{4}$ 꼴이 하나로 정해지지 않습니다. 예를 들어 $2 = 2 + 0 \cdot \sqrt{4} = 0 + 1 \cdot \sqrt{4}$이고, 같은 공식 $x - y\sqrt{4}$로 "켤레"를 구하면 앞의 꼴에서는 $2$, 뒤의 꼴에서는 $-2$가 나옵니다. 켤레가 잘 정의되려면 (1)의 유일성, 곧 $\sqrt{d}$가 무리수라는 것이 필요합니다.
:::

## 확인 질문

:::check[$\gamma = 1 + 2\sqrt{7}$의 역수를 $x + y\sqrt{7}$ 꼴로 쓰면?]
$N_7(\gamma) = 1 - 7 \cdot 4 = -27$이므로 (3)(iii)에 의해
$$
\gamma^{-1} = \frac{1 - 2\sqrt{7}}{-27} = -\frac{1}{27} + \frac{2}{27}\sqrt{7}
$$
입니다. 확인하면 $(1 + 2\sqrt{7})(-1 + 2\sqrt{7}) = -1 + 28 = 27$이므로 $\gamma \cdot \dfrac{-1 + 2\sqrt{7}}{27} = 1$입니다.
:::

:::check[$\alpha' = -\alpha$인 $\alpha \in \mathbb{Q}(\sqrt{d})$는 어떤 수인가?]
$\alpha = x + y\sqrt{d}$라 하면 (2)(ii)에 의해 $\alpha + \alpha' = 2x$이므로, $\alpha' = -\alpha$인 것은 정확히 $2x = 0$, 곧 $x = 0$일 때입니다. 따라서 그런 수는 유리수 $y$에 대한 $y\sqrt{d}$ 꼴의 수 전체이고, $y = 0$인 $\alpha = 0$도 들어갑니다.
:::

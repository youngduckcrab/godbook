---
title: 이차 수체의 켤레
title_en: Conjugation on a Quadratic Field
aliases: [켤레 사상, 갈루아 켤레, Galois conjugate, nontrivial automorphism of a quadratic field, "σ_d"]
kind: proposition
field: number-theory
msc: ["11R11", "12F10"]
level: undergrad
summary: 이차 수체 ι(ℚ)(√d) 의 원소 x + y√d 를 x − y√d 로 보내는 함수 σ_d 는 체의 자기동형이고, 두 번 하면 항등함수이며, 고정하는 원소는 정확히 ι(ℚ) 의 원소이다. ι(ℚ) 를 고정하는 환 준동형 ι(ℚ)(√d) → ℂ 은 포함 함수와 σ_d 둘뿐이고, 유리수 계수 다항식의 값과 근을 σ_d 가 옮긴다. d < 0 이면 σ_d 는 켤레복소수이고, d > 0 이면 실수 속 ℚ(√d) 의 켤레를 옮긴 것이다.
requires: [real-number-arithmetic, rational-numbers-field, complex-field, complex-conjugate, ring-homomorphism, field, subfield, polynomial-ring, evaluation-homomorphism, automorphism-group-of-extension, splitting-fields-in-complex-numbers, quadratic-field-in-reals, squarefree-integer-for-quadratic-fields, quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, definition alg-NT/norm-trace.tex:10–14, Example [Norm of a+b√2] :74–82; Minkowski bound and class groups 장, The discriminant of a number field 절, alg-NT/classgrp.tex:101–108, Example [Discriminant of ℚ(i)] :207–211; Algebraic integers 장, Motivation from high school algebra 절, alg-NT/numfield.tex:56–79"
    checked: original
    note: "출처는 대수적 수의 (갈루아) 켤레를 그 최소다항식의 근으로 정의하고(norm-trace.tex:10–14), b ≠ 0 일 때 a + b√2 의 켤레가 a ± b√2 라고 적는다(74–82행). classgrp.tex:101–107 은 ℚ(√2) 를 ℂ 에 넣는 두 매장이 항등함수와 a + b√2 를 a − b√2 로 보내는 켤레라고 적는다. 이 항목의 σ_d 는 그 둘째 매장을 d 에 대하여 정의한 것이고, (2)의 '고정하는 준동형은 둘뿐' 이 출처의 이 문장에 해당한다. 출처는 그것이 체의 자기동형이라는 것을 증명하지 않고, 이 항목의 (1)은 이 사이트가 곱의 식으로 직접 증명했다. numfield.tex:56–79 는 α 를 근으로 갖는 유리수 계수 다항식 A 를 α 의 최소다항식이 나누므로 최소다항식의 다른 근도 A 의 근이라고 적고, 2 + √2 가 A(x) = x³ − 3x² − 2x + 2 의 근이면 2 − √2 도 근이라는 예를 든다. 이 항목의 (3)과 같은 사실을 최소다항식으로 보인 것이다. classgrp.tex:108 은 ℚ(√2) 의 두 매장의 상이 모두 실수라고 적고, 207–211행은 ℚ(i) 를 ℂ 에 넣는 두 매장이 항등함수와 켤레복소수라고 적는다. 이 항목의 (4)의 (ii)와 (4)의 (i)의 d = −1 인 경우와 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "2.4절 Norms and Traces, Example 2.4.1, p.33; 9.1절, Definition 9.1.1 (Galois) 와 그 뒤 문단, p.99"
    checked: original
    note: "Example 2.4.1 은 √2 의 최소다항식이 x² − 2 이고 갈루아 켤레가 √2 와 −√2 라고 적는다. 9.1절은 Aut(K/L) 를 L 을 고정하는 K 의 자기동형 전체로 두고, 이차 확대 K/L 은 L(√a) 꼴이어서 √a 를 −√a 로 보내는 자기동형이 있으므로 갈루아라고 적는다. 이 항목의 (2)의 (ii) Aut(ι(ℚ)(√d)/ι(ℚ)) = {항등함수, σ_d} 가 그 진술을 이차 수체에서 쓴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘(허이차라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
복소수의 표기, $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. 환 준동형과 환 동형사상은 [[ring-homomorphism|환 준동형]], 체는 [[field|가역원과 체]], 부분체는 [[subfield|부분체]]의 것이다. 다항식환과 $F[X] \subseteq E[X]$는 [[polynomial-ring|다항식환]]과 부분체의 (3)의 (iv)의 것이고, 대입한 값 $g(\alpha)$와 계수를 옮긴 다항식은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 자기동형과 $\operatorname{Aut}(E/F)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. $\iota(\mathbb{Q})$와 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)의 것이고, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

**정의.** 이차 수체의 (2)에 의해 각 $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$마다 $\alpha = x + y\sqrt{d}$인 유리수 $x$, $y$가 정확히 하나씩 있다. 이 $x$, $y$로
$$
\sigma_d(\alpha) = x - y\sqrt{d}
$$
로 정한다. $\sigma_d(\alpha)$를 $\alpha$의 **켤레**(conjugate)라 하고, 함수 $\sigma_d : \iota(\mathbb{Q})(\sqrt{d}) \to \iota(\mathbb{Q})(\sqrt{d})$를 이차 수체의 **켤레 사상**이라 한다. $\sigma_d$는 늘 아래첨자 $d$와 함께 쓰며, 원분체의 자기동형 $\sigma_a$와는 다른 기호이다.

다음이 성립한다. 아래에서 $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$이다.

1. (체의 자기동형)
   - (i) $\sigma_d(\alpha + \beta) = \sigma_d(\alpha) + \sigma_d(\beta)$, $\sigma_d(\alpha\beta) = \sigma_d(\alpha)\sigma_d(\beta)$, $\sigma_d(1) = 1$이다. 모든 $\alpha$에서 $\sigma_d(\sigma_d(\alpha)) = \alpha$이다. 따라서 $\sigma_d$는 전단사인 환 동형사상, 곧 체 $\iota(\mathbb{Q})(\sqrt{d})$의 자기동형이다.
   - (ii) $\sigma_d(-\alpha) = -\sigma_d(\alpha)$, $\sigma_d(\alpha - \beta) = \sigma_d(\alpha) - \sigma_d(\beta)$이다. $\alpha \ne 0$이면 $\sigma_d(\alpha) \ne 0$이고 $\sigma_d(\alpha^{-1}) = \sigma_d(\alpha)^{-1}$이다.
   - (iii) $\sigma_d(\sqrt{d}) = -\sqrt{d}$이고, 모든 $c \in \iota(\mathbb{Q})$에서 $\sigma_d(c) = c$이다.
   - (iv) (고정되는 원소) $\sigma_d(\alpha) = \alpha$인 것은 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다. 곧 $\{\alpha \in \iota(\mathbb{Q})(\sqrt{d}) : \sigma_d(\alpha) = \alpha\} = \iota(\mathbb{Q})$이다. 또 $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)에 대하여 $\sigma_d(\alpha) = -\alpha$인 것은 정확히 $x = 0$일 때이다.
2. ($\iota(\mathbb{Q})$를 고정하는 준동형)
   - (i) $\tau : \iota(\mathbb{Q})(\sqrt{d}) \to \mathbb{C}$가 환 준동형이고 모든 $c \in \iota(\mathbb{Q})$에서 $\tau(c) = c$이면, $\tau(\sqrt{d})$는 $\sqrt{d}$이거나 $-\sqrt{d}$이다. 앞의 경우 모든 $\alpha$에서 $\tau(\alpha) = \alpha$이고, 뒤의 경우 모든 $\alpha$에서 $\tau(\alpha) = \sigma_d(\alpha)$이다.
   - (ii) $\operatorname{Aut}(\iota(\mathbb{Q})(\sqrt{d}) / \iota(\mathbb{Q}))$는 항등함수와 $\sigma_d$의 두 원소로 이루어지고, $\sigma_d$는 항등함수가 아니다.
3. (다항식의 값) $g \in \iota(\mathbb{Q})[X]$라 하자. 부분체의 (3)의 (iv)에 의해 $g$를 $\iota(\mathbb{Q})(\sqrt{d})[X]$와 $\mathbb{C}[X]$의 원소로 볼 수 있고, $g(\alpha)$는 어느 쪽에서 계산해도 같다. 그러면 $g(\alpha) \in \iota(\mathbb{Q})(\sqrt{d})$이고
   $$
   \sigma_d\bigl(g(\alpha)\bigr) = g\bigl(\sigma_d(\alpha)\bigr)
   $$
   이다. 따라서 $g(\alpha) = 0$인 것은 정확히 $g(\sigma_d(\alpha)) = 0$일 때이다. 특히 $h \in \mathbb{Q}[X]$이면 $g = h^{\iota}$에 이것을 쓸 수 있고, [[rational-numbers-field|유리수체]]의 (4)에 의해 $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이므로 정수 계수 다항식 $h$에도 쓸 수 있다.
4. (켤레복소수와의 관계)
   - (i) $d < 0$이면 모든 $\alpha$에서 $\sigma_d(\alpha) = \overline{\alpha}$이다.
   - (ii) $d > 0$이면 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 켤레 $\beta'$에 대하여 모든 $\beta \in \mathbb{Q}(\sqrt{d})$에서 $\sigma_d(\iota(\beta)) = \iota(\beta')$이다. 이때 모든 $\alpha$에서 $\overline{\alpha} = \alpha$이므로, $\sigma_d(\sqrt{d}) \ne \overline{\sqrt{d}}$이다.
:::

:::english
Complex notation, $\iota$, and the convention for writing real numbers in place of complex numbers are as in the entry on the complex field; the complex conjugate $\overline{z}$ is as in its entry. Ring homomorphisms and isomorphisms, fields, subfields, polynomial rings with $F[X] \subseteq E[X]$, evaluation $g(\alpha)$ and polynomials with transported coefficients, automorphisms and $\operatorname{Aut}(E/F)$, $\iota(\mathbb{Q})$ and $g^{\iota}$, $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, and the convention for writing rational numbers in place of complex numbers are as in the respective entries.

**Setting.** $d$ is a squarefree integer other than $1$.

**Definition.** By (2) of the entry on quadratic fields, each $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$ is $\alpha = x + y\sqrt{d}$ for exactly one pair of rational numbers $x$, $y$. With these $x$, $y$, set
$$
\sigma_d(\alpha) = x - y\sqrt{d}.
$$
$\sigma_d(\alpha)$ is called the **conjugate** of $\alpha$, and the map $\sigma_d : \iota(\mathbb{Q})(\sqrt{d}) \to \iota(\mathbb{Q})(\sqrt{d})$ is called the **conjugation** of the quadratic field. $\sigma_d$ is always written with the subscript $d$; it is a different symbol from the automorphism $\sigma_a$ of a cyclotomic field.

The following hold, where $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$.

1. (Field automorphism)
   - (i) $\sigma_d(\alpha + \beta) = \sigma_d(\alpha) + \sigma_d(\beta)$, $\sigma_d(\alpha\beta) = \sigma_d(\alpha)\sigma_d(\beta)$, and $\sigma_d(1) = 1$. For all $\alpha$, $\sigma_d(\sigma_d(\alpha)) = \alpha$. Hence $\sigma_d$ is a bijective ring isomorphism, that is, an automorphism of the field $\iota(\mathbb{Q})(\sqrt{d})$.
   - (ii) $\sigma_d(-\alpha) = -\sigma_d(\alpha)$ and $\sigma_d(\alpha - \beta) = \sigma_d(\alpha) - \sigma_d(\beta)$. If $\alpha \ne 0$, then $\sigma_d(\alpha) \ne 0$ and $\sigma_d(\alpha^{-1}) = \sigma_d(\alpha)^{-1}$.
   - (iii) $\sigma_d(\sqrt{d}) = -\sqrt{d}$, and $\sigma_d(c) = c$ for all $c \in \iota(\mathbb{Q})$.
   - (iv) (Fixed elements) $\sigma_d(\alpha) = \alpha$ exactly when $\alpha \in \iota(\mathbb{Q})$; that is, $\{\alpha \in \iota(\mathbb{Q})(\sqrt{d}) : \sigma_d(\alpha) = \alpha\} = \iota(\mathbb{Q})$. Moreover, for $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$, $\sigma_d(\alpha) = -\alpha$ exactly when $x = 0$.
2. (Homomorphisms fixing $\iota(\mathbb{Q})$)
   - (i) If $\tau : \iota(\mathbb{Q})(\sqrt{d}) \to \mathbb{C}$ is a ring homomorphism with $\tau(c) = c$ for all $c \in \iota(\mathbb{Q})$, then $\tau(\sqrt{d})$ is $\sqrt{d}$ or $-\sqrt{d}$. In the first case $\tau(\alpha) = \alpha$ for all $\alpha$, and in the second case $\tau(\alpha) = \sigma_d(\alpha)$ for all $\alpha$.
   - (ii) $\operatorname{Aut}(\iota(\mathbb{Q})(\sqrt{d}) / \iota(\mathbb{Q}))$ consists of the two elements identity and $\sigma_d$, and $\sigma_d$ is not the identity.
3. (Values of polynomials) Let $g \in \iota(\mathbb{Q})[X]$. By (3)(iv) of the entry on subfields, $g$ may be regarded as an element of $\iota(\mathbb{Q})(\sqrt{d})[X]$ and of $\mathbb{C}[X]$, and $g(\alpha)$ is the same in either. Then $g(\alpha) \in \iota(\mathbb{Q})(\sqrt{d})$ and
   $$
   \sigma_d\bigl(g(\alpha)\bigr) = g\bigl(\sigma_d(\alpha)\bigr).
   $$
   Hence $g(\alpha) = 0$ exactly when $g(\sigma_d(\alpha)) = 0$. In particular this applies to $g = h^{\iota}$ for $h \in \mathbb{Q}[X]$, and, since $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$ by (4) of the entry on the rational field, also to polynomials $h$ with integer coefficients.
4. (Relation to complex conjugation)
   - (i) If $d < 0$, then $\sigma_d(\alpha) = \overline{\alpha}$ for all $\alpha$.
   - (ii) If $d > 0$, then, with the conjugate $\beta'$ of the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals, $\sigma_d(\iota(\beta)) = \iota(\beta')$ for all $\beta \in \mathbb{Q}(\sqrt{d})$. In this case $\overline{\alpha} = \alpha$ for all $\alpha$, so $\sigma_d(\sqrt{d}) \ne \overline{\sqrt{d}}$.
:::

## 직관

거울에 비친 모습처럼, 켤레는 좌표 $(x, y)$의 둘째 좌표만 뒤집습니다. 비유가 맞아떨어지는 곳은 "두 번 비추면 제자리"인 (1)의 $\sigma_d \circ \sigma_d$가 항등함수라는 것과, 거울 위의 점(둘째 좌표가 $0$인 유리수)만 움직이지 않는다는 (1)의 (iv)입니다.

켤레가 곱을 지키는 까닭은 곱셈 식 $(xu + dyv) + (xv + yu)\sqrt{d}$에서 $\sqrt{d}$의 계수 $xv + yu$는 $y$, $v$에 대하여 한 번씩만 나오고, 유리수 부분 $dyv$는 $y$, $v$를 둘 다 포함하기 때문입니다. $y$와 $v$의 부호를 함께 바꾸면 앞의 것만 부호가 바뀝니다.

(2)는 $\sqrt{d}$가 갈 수 있는 곳이 $X^2 - d$의 두 근뿐이라는 것에서 나옵니다. $d < 0$이면 그 두 근이 서로 켤레복소수여서 $\sigma_d$가 켤레복소수와 같지만, $d > 0$이면 두 근이 모두 실수여서 켤레복소수는 아무것도 바꾸지 않고 $\sigma_d$만 $\sqrt{d}$와 $-\sqrt{d}$를 바꿉니다.

## 증명

:::idea
$\sqrt{d}$의 제곱이 $d$라는 것 하나로 곱셈 식이 정해지므로, $\sqrt{d}$를 $-\sqrt{d}$로 바꿔도 곱셈 식이 그대로 맞는다. 고정하는 준동형은 $\sqrt{d}$의 상으로 정해지고, 그 상은 $X^2 - d$의 근이다.
:::

:::hint
$\sigma_d(\alpha)\sigma_d(\beta) = (x + (-y)\sqrt{d})(u + (-v)\sqrt{d})$에 이차 수체의 (2)의 곱셈 식을 써 본다.
:::

:::hint
(3)은 대입 준동형의 (5)에서 $\varphi = \sigma_d$로 두고, $g$의 계수가 $\sigma_d$로 고정된다는 것을 쓴다.
:::

:::proof
**쓰는 사실.** $E = \iota(\mathbb{Q})(\sqrt{d})$로 쓰자(이 증명 안에서만 쓰는 이름). [[quadratic-field|이차 수체]]의 (2)에 의해 $E$의 원소는 유리수 $x$, $y$로 $x + y\sqrt{d}$로 정확히 한 가지로 쓰이고, 거기의 덧셈과 곱셈의 식이 성립하며, $\alpha \in \iota(\mathbb{Q})$인 것은 정확히 $y = 0$일 때이다. 이차 수체의 (1)의 (i)에 의해 $(\sqrt{d})^2 = d$이고 $-\sqrt{d} \ne \sqrt{d}$이다. 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다. $\alpha = x + y\sqrt{d}$, $\beta = u + v\sqrt{d}$($x, y, u, v \in \mathbb{Q}$)로 둔다. $\sigma_d(\alpha) = x + (-y)\sqrt{d}$이다.

**(1)** (i) 덧셈의 식에 의해 $\alpha + \beta = (x + u) + (y + v)\sqrt{d}$이므로
$$
\begin{aligned}
\sigma_d(\alpha + \beta) &= (x + u) + (-y - v)\sqrt{d} \\
&= \sigma_d(\alpha) + \sigma_d(\beta)
\end{aligned}
$$
이다. 곱셈의 식에 의해 $\alpha\beta = (xu + dyv) + (xv + yu)\sqrt{d}$이므로 $\sigma_d(\alpha\beta) = (xu + dyv) + (-(xv + yu))\sqrt{d}$이다. 한편 곱셈의 식을 $x$, $-y$, $u$, $-v$에 쓰면
$$
\begin{aligned}
\sigma_d(\alpha)\sigma_d(\beta) &= (xu + d(-y)(-v)) \\
&\quad + (x(-v) + (-y)u)\sqrt{d} \\
&= (xu + dyv) \\
&\quad + (-(xv + yu))\sqrt{d}
\end{aligned}
$$
이므로 둘은 같다. $1 = 1 + 0\sqrt{d}$이므로 $\sigma_d(1) = 1 + (-0)\sqrt{d} = 1$이다. $\sigma_d(\alpha) = x + (-y)\sqrt{d}$이므로 $\sigma_d(\sigma_d(\alpha)) = x + (-(-y))\sqrt{d} = \alpha$이다. 따라서 $\sigma_d$는 환 준동형이고, 자기 자신이 역함수이므로 전단사이다. 그러므로 $\sigma_d$는 환 동형사상 $E \to E$, 곧 $E$의 자기동형이다([[automorphism-group-of-extension|확대의 자기동형군]]의 정의).

(ii) 처음 두 등식은 [[ring-homomorphism|환 준동형]]의 (1)이다. $\alpha \ne 0$이면 $E$는 체이므로 $\alpha^{-1} \in E$가 있고, $\sigma_d(\alpha)\sigma_d(\alpha^{-1}) = \sigma_d(\alpha\alpha^{-1}) = \sigma_d(1) = 1$이다. 따라서 $\sigma_d(\alpha) \ne 0$이고([[field|가역원과 체]]의 정의에서 $1 \ne 0$) $\sigma_d(\alpha^{-1}) = \sigma_d(\alpha)^{-1}$이다.

(iii) $\sqrt{d} = 0 + 1\sqrt{d}$이므로 $\sigma_d(\sqrt{d}) = 0 + (-1)\sqrt{d} = -\sqrt{d}$이다. $c \in \iota(\mathbb{Q})$이면 $c = q + 0\sqrt{d}$($q \in \mathbb{Q}$)이므로 $\sigma_d(c) = q + (-0)\sqrt{d} = c$이다.

(iv) $\sigma_d(\alpha) = \alpha$는 $x + (-y)\sqrt{d} = x + y\sqrt{d}$이고, 꼴이 하나뿐이므로 이것은 정확히 $-y = y$, 곧 $y = 0$일 때이며, 이것은 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다. 이차 수체의 (2)에 의해 $-\alpha = (-x) + (-y)\sqrt{d}$이므로, $\sigma_d(\alpha) = -\alpha$는 $x + (-y)\sqrt{d} = (-x) + (-y)\sqrt{d}$이고, 꼴이 하나뿐이므로 이것은 정확히 $x = -x$, 곧 $x = 0$일 때이다.

**(2)** (i) $\tau$는 환 준동형이므로 $\tau(\sqrt{d})^2 = \tau((\sqrt{d})^2) = \tau(\iota(d)) = \iota(d)$이다($\iota(d) \in \iota(\mathbb{Q})$). 이차 수체의 (1)의 (i)에 의해 $\tau(\sqrt{d})$는 $\sqrt{d}$이거나 $-\sqrt{d}$이다. $\alpha = x + y\sqrt{d}$에 대하여 $\tau(\alpha) = \tau(\iota(x)) + \tau(\iota(y))\tau(\sqrt{d}) = x + y\,\tau(\sqrt{d})$이다. $\tau(\sqrt{d}) = \sqrt{d}$이면 이것은 $\alpha$이고, $\tau(\sqrt{d}) = -\sqrt{d}$이면 이것은 $x - y\sqrt{d} = \sigma_d(\alpha)$이다.

(ii) (1)에 의해 $\sigma_d$는 $E$의 자기동형이고 (iii)에 의해 $\iota(\mathbb{Q})$의 원소를 고정하므로 $\sigma_d \in \operatorname{Aut}(E/\iota(\mathbb{Q}))$이다. 항등함수도 그 원소이다. $\sigma_d(\sqrt{d}) = -\sqrt{d} \ne \sqrt{d}$이므로 $\sigma_d$는 항등함수가 아니다. 거꾸로 $\sigma \in \operatorname{Aut}(E/\iota(\mathbb{Q}))$이면, [[subfield|부분체]]의 (3)의 (iii)의 포함 함수 $E \to \mathbb{C}$와의 합성은 $\iota(\mathbb{Q})$의 원소를 고정하는 환 준동형 $E \to \mathbb{C}$이고 모든 점에서 값이 $\sigma$와 같다. (i)에 의해 $\sigma$는 항등함수이거나 $\sigma_d$이다.

**(3)** $\iota(\mathbb{Q})$는 $E$의 부분체이므로([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)와 부분체의 (5)의 (i)), 부분체의 (3)의 (iv)에 의해 $\iota(\mathbb{Q})[X] \subseteq E[X] \subseteq \mathbb{C}[X]$이다. [[evaluation-homomorphism|대입 준동형]]의 (8)에 의해 $\alpha \in E$에서의 값 $g(\alpha)$는 $g$를 $E[X]$의 원소로 보고 계산한 것과 $\mathbb{C}[X]$의 원소로 보고 계산한 것이 같고, 앞의 것은 $E$의 원소이다. $g = \sum_{k=0}^{N} a_k X^k$($a_k \in \iota(\mathbb{Q})$)이면 대입 준동형의 (3)에 의해 $g^{\sigma_d} = \sum_{k=0}^{N} \sigma_d(a_k)X^k = g$이다((1)의 (iii)). 대입 준동형의 (5)를 $R = S = E$, $\varphi = \sigma_d$, $f = g$, $r = \alpha$에 쓰면
$$
\sigma_d\bigl(g(\alpha)\bigr) = g^{\sigma_d}\bigl(\sigma_d(\alpha)\bigr) = g\bigl(\sigma_d(\alpha)\bigr)
$$
이다. $g(\alpha) = 0$이면 $g(\sigma_d(\alpha)) = \sigma_d(0) = 0$이다. 거꾸로 $g(\sigma_d(\alpha)) = 0$이면 같은 등식을 $\sigma_d(\alpha)$에 쓰고 (1)의 (i)의 $\sigma_d(\sigma_d(\alpha)) = \alpha$를 쓰면 $g(\alpha) = \sigma_d(g(\sigma_d(\alpha))) = \sigma_d(0) = 0$이다. $h \in \mathbb{Q}[X]$이면 ℂ 안의 분해체의 (2)의 (i)에 의해 $h^{\iota} \in \iota(\mathbb{Q})[X]$이다.

**(4)** (i) $d < 0$이라 하자. 이차 수체의 (1)의 (ii)에 의해 $\overline{\sqrt{d}} = -\sqrt{d}$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 유리수 $x$, $y$에서 $\overline{\iota(x)} = \iota(x)$, $\overline{\iota(y)} = \iota(y)$이다. 켤레복소수의 (2)에 의해
$$
\begin{aligned}
\overline{x + y\sqrt{d}} &= \overline{\iota(x)} + \overline{\iota(y)}\,\overline{\sqrt{d}} \\
&= x - y\sqrt{d} = \sigma_d(\alpha)
\end{aligned}
$$
이다.

(ii) $d > 0$이라 하자. [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)에 의해 $\beta \in \mathbb{Q}(\sqrt{d})$는 유리수 $x$, $y$로 실수 $x + y\sqrt{d}$이고, 그 켤레는 $\beta' = x - y\sqrt{d}$이다. 이차 수체의 (3)에 의해 $\iota(\beta)$는 복소수 $x + y\sqrt{d}$이고 $\iota(\beta')$는 복소수 $x - y\sqrt{d}$이므로 $\sigma_d(\iota(\beta)) = \iota(\beta')$이다. 이차 수체의 (3)에 의해 $E$의 원소는 모두 실수인 복소수이므로 켤레복소수의 (4)에 의해 $\overline{\alpha} = \alpha$이다. 특히 $\overline{\sqrt{d}} = \sqrt{d} \ne -\sqrt{d} = \sigma_d(\sqrt{d})$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −2 에서 켤레는 곱을 지킨다]
$\alpha = 1 + \sqrt{-2}$이면 $\sigma_{-2}(\alpha) = 1 - \sqrt{-2}$입니다. 곱셈 식으로 $\alpha^2 = -1 + 2\sqrt{-2}$이고
$$
\begin{aligned}
\sigma_{-2}(\alpha)^2 &= (1 + (-2)) + (-1 - 1)\sqrt{-2} \\
&= -1 - 2\sqrt{-2} = \sigma_{-2}(\alpha^2)
\end{aligned}
$$
입니다. (4)의 (i)대로 이것은 $\alpha^2$의 켤레복소수와도 같습니다.
:::

:::example[d = 3 에서 켤레는 켤레복소수가 아니다]
$\alpha = 2 + \sqrt{3}$은 실수인 복소수이므로 $\overline{\alpha} = \alpha$이지만, $\sigma_3(\alpha) = 2 - \sqrt{3} \ne \alpha$입니다. 두 수는 모두 $X^2 - 4X + 1$의 근이고, 실수로서 $2 - \sqrt{3}$은 대략 $0.27$, $2 + \sqrt{3}$은 대략 $3.73$입니다.
:::

:::counterexample[덧셈과 유리수를 지켜도 곱을 지키지 않는 함수]
$x + y\sqrt{d}$를 $x + 2y\sqrt{d}$로 보내는 함수 $\rho : \iota(\mathbb{Q})(\sqrt{d}) \to \iota(\mathbb{Q})(\sqrt{d})$는 덧셈을 지키고 $\iota(\mathbb{Q})$의 원소를 고정하지만, 환 준동형이 아닙니다. $\rho(\sqrt{d})^2 = (2\sqrt{d})^2 = 4d$인데 $\rho((\sqrt{d})^2) = \rho(d) = d$이고, $d \ne 0$이므로 $4d \ne d$입니다. 그래서 (2)는 "$\iota(\mathbb{Q})$를 고정하는 함수"가 아니라 "$\iota(\mathbb{Q})$를 고정하는 환 준동형"이 둘뿐이라는 진술입니다.
:::

## 확인 질문

:::check[$\sigma_{-1}(i)$는?]
이차 수체의 (5)에 의해 $i = \sqrt{-1} = 0 + 1\sqrt{-1}$이므로 $\sigma_{-1}(i) = -i$입니다. (4)의 (i)대로 이것은 $\overline{i}$입니다.
:::

:::check[$\alpha = \sqrt{5}$이면 $\sigma_5(\alpha^2)$와 $\sigma_5(\alpha)^2$는?]
$\alpha^2 = 5 \in \iota(\mathbb{Q})$이므로 $\sigma_5(\alpha^2) = 5$이고, $\sigma_5(\alpha)^2 = (-\sqrt{5})^2 = 5$입니다. 두 값이 같은 것은 (1)의 (i)의 곱셈성대로입니다.
:::

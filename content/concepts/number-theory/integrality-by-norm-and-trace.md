---
title: 노름과 대각합에 의한 정수환의 판정
title_en: Integrality Criterion by Norm and Trace
aliases: [노름과 대각합에 의한 판정, integrality criterion in a quadratic field, 정수환의 판정]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 원소 α 가 정수환 𝒪_d 에 드는 것은 정확히 노름 Nm_d(α) 와 대각합 Tr_d(α) 가 모두 정수일 때이고, α = x + y√d 로 쓰면 정확히 2x 와 x² − dy² 이 정수일 때이며, 또 정확히 α 의 ι(ℚ) 위의 최소다항식의 계수가 모두 정수를 옮긴 것일 때이다. 이때 α 는 정수 계수 모닉 이차식 X² − Tr_d(α)X + Nm_d(α) 의 근이다.
requires: [rational-numbers-field, complex-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, splitting-fields-in-complex-numbers, algebraic-integer, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, minimal-polynomial-in-quadratic-field, ring-of-integers-of-quadratic-field]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.3.1절 Minimal Polynomials, Lemma 2.3.9, p.27; 2.3.2절, Example 2.3.15, p.30"
    checked: original
    note: "Lemma 2.3.9 는 대수적 수가 대수적 정수인 것은 정확히 그 최소다항식의 계수가 정수일 때라고 진술하고 증명한다. 이 항목의 (3)은 그것을 이차 수체에서 진술한 것이고, 증명은 최소다항식이 X − α 이거나 X² − Tr X + Nm 이라는 것과 (1)로 했다. Example 2.3.15 는 ℚ(√5) 에서 a + b√5 가 정수환에 드는 것이 곱셈 행렬의 특성다항식 x² − 2ax + a² − 5b² 의 계수가 정수일 때, 곧 2a ∈ ℤ 이고 a² − 5b² ∈ ℤ 일 때라고 적는다. 이 항목의 (2)는 그것을 d 에 대하여 쓴 것이다. 그 예는 이 판정의 근거를 'By Proposition 2.3.4' 라고 적는데, Proposition 2.3.4(p.26)는 ℤ[α] 가 유한생성일 조건이고, 최소다항식의 계수로 하는 판정은 Lemma 2.3.9 이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, exercise [Annoying but straightforward] alg-NT/norm-trace.tex:261–272, Example [Ring of integers of K = ℚ(√3)] :274–286; Norms and traces 절, Proposition [Norms and traces are rational integers] :96–102"
    checked: original
    note: "274–286행의 예는 ℚ(√3) 의 a + b√3 이 정수환에 드는 것은 그 최소다항식의 계수가 정수일 때이고, b ≠ 0 이면 최소다항식이 x² − 2a·x + (a² − 3b²) 이므로 2a, a² − 3b² ∈ ℤ 일 때라고 적는다. 이 항목의 (2)와 (3)은 그 논법을 모든 d 에서 진술한 것이다. 출처의 정수환은 최소다항식의 계수로 정의한 대수적 정수로 되어 있어(numfield.tex 105–116행) 그 예에서 판정이 곧 정의이지만, 이 사이트의 대수적 정수는 정수 계수 모닉 다항식의 근으로 정의되어 있어 (3)을 증명했다. 96–102행의 명제는 정수환의 원소의 노름과 대각합이 정수라고 진술하고 증명은 비에트 공식을 써 보라는 질문으로 남긴다. 이 항목의 (1)의 ⇒ 방향은 그 명제의 이차 수체의 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\iota_{\mathbb{Q}}$와 $g \in \mathbb{Q}[X]$의 $g^{\iota}$, $f \in \mathbb{Z}[X]$의 $f^{\iota}$, 대수적 정수, $\sqrt{d}$와 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 머리말과 정의의 것이다. 다항식환과 계수 $\operatorname{coef}_k$는 [[polynomial-ring|다항식환]], 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]], 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 최소다항식은 늘 $\iota(\mathbb{Q})$ 위의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]), $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)는 $\iota(\mathbb{Q})(\sqrt{d})$의 원소이다.

1. (노름과 대각합으로) $\alpha \in \mathcal{O}_d$인 것은 정확히 $\operatorname{Tr}_d(\alpha)$와 $\operatorname{Nm}_d(\alpha)$가 모두 정수일 때이다. 이때
   $$
   h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)
   $$
   는 정수 계수 모닉 다항식이고 $h^{\iota}(\alpha) = 0$이다.
2. (좌표로) $\alpha \in \mathcal{O}_d$인 것은 정확히 $2x$와 $x^2 - dy^2$이 모두 정수일 때이다.
3. (최소다항식으로) $\alpha \in \mathcal{O}_d$인 것은 정확히 $\alpha$의 최소다항식의 계수가 모두 $\iota(\mathbb{Z})$에 속할 때이다. 곧 $y = 0$이면 $\alpha \in \iota(\mathbb{Z})$일 때이고, $y \ne 0$이면 최소다항식 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 두 계수가 정수를 옮긴 것일 때이다.
:::

:::english
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\iota_{\mathbb{Q}}$ and $g^{\iota}$ for $g \in \mathbb{Q}[X]$, $f^{\iota}$ for $f \in \mathbb{Z}[X]$, algebraic integers, $\sqrt{d}$ and the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Polynomial rings and coefficients $\operatorname{coef}_k$, monic polynomials, values and roots, and minimal polynomials are as in the respective entries; minimal polynomials are always taken over $\iota(\mathbb{Q})$.

**Setting.** $d$ is a squarefree integer other than $1$, and $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$ is an element of $\iota(\mathbb{Q})(\sqrt{d})$.

1. (By norm and trace) $\alpha \in \mathcal{O}_d$ exactly when $\operatorname{Tr}_d(\alpha)$ and $\operatorname{Nm}_d(\alpha)$ are both integers. In this case
   $$
   h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)
   $$
   is a monic polynomial with integer coefficients and $h^{\iota}(\alpha) = 0$.
2. (By coordinates) $\alpha \in \mathcal{O}_d$ exactly when $2x$ and $x^2 - dy^2$ are both integers.
3. (By the minimal polynomial) $\alpha \in \mathcal{O}_d$ exactly when all coefficients of the minimal polynomial of $\alpha$ lie in $\iota(\mathbb{Z})$. That is, if $y = 0$, exactly when $\alpha \in \iota(\mathbb{Z})$, and if $y \ne 0$, exactly when the two coefficients of the minimal polynomial $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$ are images of integers.
:::

## 직관

정수환에 드는지를 정의대로 따지려면 $\alpha$를 근으로 갖는 정수 계수 모닉 다항식을 하나 찾거나, 그런 것이 없음을 보여야 합니다. 없음을 보이기는 어렵습니다. 이차 수체에서는 후보가 하나로 좁혀집니다. $\alpha$와 그 켤레를 두 근으로 갖는 이차식 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 계수만 보면 됩니다. 계수가 정수이면 그 이차식이 바로 증거이고, 정수가 아니면 정수환의 항목의 (4)가 $\alpha$를 내칩니다.

$y = 0$이어도 판정은 그대로 맞습니다. 그때 노름은 $x^2$, 대각합은 $2x$이고, 둘이 정수이면 $2x$와 $x^2$이 정수이므로 $x$가 정수입니다($(2x)^2 = 4x^2$에서 $2x$가 짝수여야 하기 때문입니다). 다만 이때의 최소다항식은 일차식 $X - \alpha$이므로 (3)은 두 경우를 나누어 말합니다.

## 증명

:::idea
⇒는 정수환의 항목의 (4)이다. ⇐는 노름과 대각합의 항목의 (4)가 주는 이차식이 정수 계수 모닉이 되는 것을 쓴다. (3)은 최소다항식이 일차식인 경우와 이차식인 경우로 나눈다.
:::

:::hint
$g = X^2 - tX + n$($t$, $n$은 정수)을 $\mathbb{Z}[X]$의 원소로 볼 때의 $g^{\iota}$와 $\mathbb{Q}[X]$의 원소로 볼 때의 $g^{\iota}$는 계수가 모두 같다.
:::

:::proof
**(1)** $\alpha \in \mathcal{O}_d$이면 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (4)에 의해 $\operatorname{Tr}_d(\alpha)$와 $\operatorname{Nm}_d(\alpha)$는 정수이다.

거꾸로 $t = \operatorname{Tr}_d(\alpha)$와 $n = \operatorname{Nm}_d(\alpha)$가 정수라 하자. 그러면 $h = X^2 - tX + n$은 $\mathbb{Z}[X]$의 원소이고, 최고차계수가 $1$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 뜻에서 모닉이다. [[rational-numbers-field|유리수체]]의 (4)에 의해 $h$를 $\mathbb{Q}[X]$의 원소로도 볼 수 있다. [[algebraic-integer|대수적 정수]]의 정수를 옮기는 문단의 $h^{\iota}$와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 $h^{\iota}$는 모두 $h$를 $\mathbb{R}[X]$의 원소로 보고 $\iota$로 옮긴 것이므로 같은 다항식이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (4)에 의해 $h^{\iota}(\alpha) = 0$이다. 따라서 $\alpha$는 대수적 정수이고 $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$이므로 $\alpha \in \mathcal{O}_d$이다. 마지막 문장도 이 문단에서 보였다.

**(2)** 노름과 대각합의 (1)에 의해 $\operatorname{Tr}_d(\alpha) = 2x$이고 $\operatorname{Nm}_d(\alpha) = x^2 - dy^2$이다. (1)에 넣으면 된다.

**(3)** [[quadratic-field|이차 수체]]의 (2)에 의해 $\alpha \in \iota(\mathbb{Q})$인 것은 정확히 $y = 0$일 때이다.

$y = 0$이라 하자. [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 (1)에 의해 최소다항식은 $X - \alpha$이고, 그 계수는 $\operatorname{coef}_0 = -\alpha$, $\operatorname{coef}_1 = 1$, 나머지는 $0$이다. $0 = \iota(0)$과 $1 = \iota(1)$은 $\iota(\mathbb{Z})$에 속하므로, 계수가 모두 $\iota(\mathbb{Z})$에 속하는 것은 정확히 $-\alpha \in \iota(\mathbb{Z})$일 때, 곧 $\alpha \in \iota(\mathbb{Z})$일 때이다. 이차 수체의 정수환의 (2)에 의해 $\alpha \in \iota(\mathbb{Q})$에 대하여 이것은 정확히 $\alpha \in \mathcal{O}_d$일 때이다.

$y \ne 0$이라 하자. 이차 수체 원소의 최소다항식의 (2)의 (i)에 의해 최소다항식은
$$
X^2 - \iota\bigl(\operatorname{Tr}_d(\alpha)\bigr)X + \iota\bigl(\operatorname{Nm}_d(\alpha)\bigr)
$$
이고, 그 계수는 $\iota(\operatorname{Nm}_d(\alpha))$, $-\iota(\operatorname{Tr}_d(\alpha)) = \iota(-\operatorname{Tr}_d(\alpha))$, $1$이며 나머지는 $0$이다. ℂ 안의 분해체의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 단사이므로, 유리수 $q$에 대하여 $\iota(q) \in \iota(\mathbb{Z})$인 것은 정확히 $q$가 정수일 때이다. 따라서 계수가 모두 $\iota(\mathbb{Z})$에 속하는 것은 정확히 $\operatorname{Tr}_d(\alpha)$와 $\operatorname{Nm}_d(\alpha)$가 정수일 때이고, (1)에 의해 이것은 정확히 $\alpha \in \mathcal{O}_d$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −11 에서 반정수 좌표의 원소]
$d = -11$, $\alpha = \frac{3}{2} + \frac{1}{2}\sqrt{-11}$이면 $\operatorname{Tr}_{-11}(\alpha) = 3$이고
$$
\operatorname{Nm}_{-11}(\alpha) = \frac{9}{4} + \frac{11}{4} = 5
$$
입니다. 둘 다 정수이므로 (1)에 의해 $\alpha \in \mathcal{O}_{-11}$이고, $\alpha$는 $X^2 - 3X + 5$의 근입니다. 좌표 $x$, $y$가 정수가 아니어도 정수환에 들 수 있습니다.
:::

:::counterexample[대각합만 정수인 원소]
$d = -2$, $\beta = 1 + \frac{1}{2}\sqrt{-2}$이면 $\operatorname{Tr}_{-2}(\beta) = 2$는 정수이지만 $\operatorname{Nm}_{-2}(\beta) = 1 + \frac{2}{4} = \frac{3}{2}$은 정수가 아닙니다. 따라서 $\beta \notin \mathcal{O}_{-2}$입니다. (1)의 두 조건 가운데 하나만으로는 판정할 수 없습니다.
:::

:::counterexample[노름만 정수인 원소]
$d = -2$, $\delta = \frac{1}{3} + \frac{2}{3}\sqrt{-2}$이면
$$
\operatorname{Nm}_{-2}(\delta) = \frac{1}{9} + \frac{8}{9} = 1
$$
이지만 $\operatorname{Tr}_{-2}(\delta) = \frac{2}{3}$이 정수가 아니므로 $\delta \notin \mathcal{O}_{-2}$입니다. 노름이 $1$이어도 정수환에 들지 않을 수 있습니다.
:::

## 확인 질문

:::check[$d = 3$에서 $\frac{1}{2} + \frac{1}{2}\sqrt{3}$은 $\mathcal{O}_3$에 드는가?]
들지 않습니다. 대각합은 $1$이지만 노름은 $\frac{1}{4} - \frac{3}{4} = -\frac{1}{2}$이어서 정수가 아닙니다.
:::

:::check[$\alpha \in \mathcal{O}_d$이고 유리수가 아니면 $\alpha$의 최소다항식은 정수 계수 다항식을 옮긴 것인가?]
그렇습니다. (3)에 의해 최소다항식 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 계수가 정수를 옮긴 것이므로, 그것은 (1)의 $h \in \mathbb{Z}[X]$를 옮긴 $h^{\iota}$입니다.
:::

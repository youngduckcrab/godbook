---
title: 이차 수체 원소의 최소다항식
title_en: Minimal Polynomials in a Quadratic Field
aliases: [이차 수체의 최소다항식, minimal polynomial of a quadratic element, "X² − Tr X + Nm"]
kind: proposition
field: number-theory
msc: ["11R11", "12F05"]
level: undergrad
summary: 이차 수체 ι(ℚ)(√d) 의 원소 α = x + y√d 는 y = 0 이면 ι(ℚ) 의 원소라 최소다항식이 X − α 이고, y ≠ 0 이면 ι(ℚ) 위의 최소다항식이 X² − Tr_d(α)X + Nm_d(α) 를 옮긴 이차식이며 그 두 근은 α 와 켤레 σ_d(α) 이다. 이때 α 는 체 전체를 생성하고, 유리수 계수 다항식이 α 를 근으로 가지는 것은 정확히 X² − Tr_d(α)X + Nm_d(α) 로 나누어떨어질 때이다.
requires: [rational-numbers-field, complex-field, field, subfield, polynomial-ring, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, splitting-fields-in-complex-numbers, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, definition alg-NT/norm-trace.tex:10–14, Example [Norm of a+b√2] :74–82; The ring of integers 절, Example [Ring of integers of K = ℚ(√3)] :274–286; Algebraic integers 장, Motivation from high school algebra 절, Example [Examples of minimal polynomials] alg-NT/numfield.tex:46–53, 그 뒤 문단 :56–79"
    checked: original
    note: "출처는 대수적 수 α 의 켤레를 그 최소다항식의 근으로 정의하고(10–14행), b ≠ 0 이면 a + b√2 와 ℚ(√2) 가 같은 차수 2 를 가지며 켤레가 a ± b√2 라고 적는다(74–82행). 274–286행의 예는 ℚ(√3) 의 원소 a + b√3 의 최소다항식이 b = 0 이면 x − a, b ≠ 0 이면 (x − a)² − 3b² = x² − 2a·x + (a² − 3b²) 이라고 적는다. 이 항목의 (1), (2)는 이 두 경우를 d 에 대하여 진술하고 증명한 것이다. 출처는 그 최소다항식이 왜 그 이차식인지를 적지 않는다. numfield.tex:46–53 의 예는 √2 와 i = √−1 의 최소다항식을 x² − 2, x² + 1 로 적고, 56–68행은 α 를 근으로 갖는 다항식 A 를 최소다항식이 나눈다는 것을 나눗셈으로 보이며, 76–79행은 2 + √2 의 최소다항식이 x² − 4x + 2 라고 적고(까닭은 '(why?)' 로 남긴다) 2 + √2 가 A 의 근이면 2 − √2 도 근이라고 적는다. 이 항목의 (2)의 (i), (ii)와 (3)과 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절, Example 2.3.15, p.30; 2.4절, Example 2.4.1, p.33"
    checked: original
    note: "Example 2.3.15 는 황금비 (1 + √5)/2 가 x² − x − 1 을 만족한다고 적고, a + b√5 의 곱셈 행렬의 특성다항식이 (x − a)² − 5b² = x² − 2ax + a² − 5b² 라고 적는다. Example 2.4.1 은 √2 의 최소다항식이 x² − 2 이고 갈루아 켤레가 √2, −√2 라고 적는다. 이 항목의 (2)는 이것들을 이차 수체의 모든 원소에 대하여 진술한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘(허이차라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
체는 [[field|가역원과 체]], 부분체는 [[subfield|부분체]], 다항식환과 나누어떨어짐은 [[polynomial-ring|다항식환]], 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]], 대수적·최소다항식·원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\alpha)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. $\iota(\mathbb{Q})$와 $g \in \mathbb{Q}[X]$의 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)의 것이고, $\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]], $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]], $\operatorname{Nm}_d$와 $\operatorname{Tr}_d$는 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 것이다. 최소다항식은 늘 $\iota(\mathbb{Q})$ 위의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]), $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)는 $\iota(\mathbb{Q})(\sqrt{d})$의 원소이다. 노름과 대각합의 (4)의 유리수 계수 다항식
$$
h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha) \in \mathbb{Q}[X]
$$
를 쓴다($h$는 이 항목 안의 이름이다). 노름과 대각합의 (4)에 의해 $\mathbb{C}[X]$에서 $h^{\iota} = (X - \alpha)(X - \sigma_d(\alpha))$이다.

1. (유리수인 원소) $y = 0$이면 $\alpha \in \iota(\mathbb{Q})$이고, $\alpha$의 최소다항식은 $X - \alpha$이며 차수는 $1$이고, $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})$이다. 이때 $\sigma_d(\alpha) = \alpha$이고 $h = (X - x)^2$이다.
2. (유리수가 아닌 원소) $y \ne 0$이라 하자.
   - (i) $\alpha$의 최소다항식은 $h^{\iota} = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$이고 $\alpha$의 차수는 $2$이다. $h$는 $\mathbb{Q}$ 위에서 기약이다.
   - (ii) $h^{\iota}$의 $\mathbb{C}$ 안의 근은 정확히 $\alpha$와 $\sigma_d(\alpha)$이고, $\sigma_d(\alpha) \ne \alpha$이다.
   - (iii) $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})(\sqrt{d})$이다.
3. (유리수 계수 다항식) $g \in \mathbb{Q}[X]$라 하자. 언제나 $g^{\iota}(\alpha) = 0$이면 $g^{\iota}(\sigma_d(\alpha)) = 0$이다. $y \ne 0$이면, $g^{\iota}(\alpha) = 0$인 것은 정확히 $\mathbb{Q}[X]$에서 $h \mid g$일 때이다.
4. (차수) $\iota(\mathbb{Q})(\sqrt{d})$의 모든 원소는 $\iota(\mathbb{Q})$ 위에서 대수적이고 그 차수는 $1$이거나 $2$이다. 차수가 $2$인 것은 정확히 그 원소가 $\iota(\mathbb{Q})$에 속하지 않을 때이다.
:::

:::english
Fields, subfields, polynomial rings and divisibility, evaluation and roots, algebraic elements, minimal polynomials and degrees, $F(\alpha)$, $\iota(\mathbb{Q})$ and $g^{\iota}$ for $g \in \mathbb{Q}[X]$, $\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$ with the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$ and $\operatorname{Tr}_d$ are as in the respective entries. Minimal polynomials are always taken over $\iota(\mathbb{Q})$.

**Setting.** $d$ is a squarefree integer other than $1$, and $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$ is an element of $\iota(\mathbb{Q})(\sqrt{d})$. We use the polynomial with rational coefficients
$$
h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha) \in \mathbb{Q}[X]
$$
from (4) of the entry on norm and trace ($h$ is a name used only in this entry). By that (4), $h^{\iota} = (X - \alpha)(X - \sigma_d(\alpha))$ in $\mathbb{C}[X]$.

1. (Rational elements) If $y = 0$, then $\alpha \in \iota(\mathbb{Q})$, the minimal polynomial of $\alpha$ is $X - \alpha$, its degree is $1$, and $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})$. In this case $\sigma_d(\alpha) = \alpha$ and $h = (X - x)^2$.
2. (Non-rational elements) Let $y \ne 0$.
   - (i) The minimal polynomial of $\alpha$ is $h^{\iota} = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$, and $\alpha$ has degree $2$. The polynomial $h$ is irreducible over $\mathbb{Q}$.
   - (ii) The roots of $h^{\iota}$ in $\mathbb{C}$ are exactly $\alpha$ and $\sigma_d(\alpha)$, and $\sigma_d(\alpha) \ne \alpha$.
   - (iii) $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})(\sqrt{d})$.
3. (Polynomials with rational coefficients) Let $g \in \mathbb{Q}[X]$. In every case, $g^{\iota}(\alpha) = 0$ implies $g^{\iota}(\sigma_d(\alpha)) = 0$. If $y \ne 0$, then $g^{\iota}(\alpha) = 0$ exactly when $h \mid g$ in $\mathbb{Q}[X]$.
4. (Degree) Every element of $\iota(\mathbb{Q})(\sqrt{d})$ is algebraic over $\iota(\mathbb{Q})$ of degree $1$ or $2$, and its degree is $2$ exactly when it does not lie in $\iota(\mathbb{Q})$.
:::

## 직관

$\alpha$와 그 켤레는 유리수 계수 이차식 $h$의 두 근입니다. 쌍둥이를 함께 부르는 이름처럼, $\alpha$를 근으로 갖는 유리수 계수 다항식은 언제나 켤레도 함께 근으로 가집니다((3)). 비유가 맞아떨어지는 곳은 "따로 떼어 낼 수 없다"는 것, 곧 $y \ne 0$이면 $h$가 기약이라는 것입니다.

$y = 0$이면 두 근이 겹쳐서 $h = (X - x)^2$이 되고, 최소다항식은 그보다 작은 $X - \alpha$입니다. 그래서 "최소다항식은 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$"는 $\alpha$가 유리수가 아닐 때만 맞습니다. 이차 수체의 정수환을 정할 때 이 두 경우를 나누어 봅니다.

## 증명

:::idea
$h^{\iota}$는 $\alpha$를 근으로 갖는 모닉 이차식이다. $\alpha$가 $\iota(\mathbb{Q})$에 없으면 최소다항식의 차수가 $1$일 수 없으므로 $2$이고, 같은 차수의 모닉이므로 $h^{\iota}$ 자신이다.
:::

:::hint
최소다항식의 차수는 $\alpha$를 근으로 갖는 영이 아닌 다항식의 차수 이하이고, 차수 $1$인 것은 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다.
:::

:::proof
**쓰는 사실.** $F = \iota(\mathbb{Q})$, $E = \iota(\mathbb{Q})(\sqrt{d})$로 쓰자(이 증명 안에서만 쓰는 이름). [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)에 의해 $F$는 $\mathbb{C}$의 부분체이고, (2)의 (i), (ii)에 의해 $h^{\iota} \in F[X]$이며 $h^{\iota}$는 차수 $2$인 모닉이다. 같은 (2)의 (ii)에 의해 $\mathbb{Q}[X]$에서 $h \mid g$인 것은 정확히 $F[X]$에서 $h^{\iota} \mid g^{\iota}$일 때이고, $h$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $h^{\iota}$가 $F$ 위에서 기약일 때이다. 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]에서 $E$를 $\mathbb{C}$로, $F$를 $\iota(\mathbb{Q})$로 둔 것이다. [[quadratic-field|이차 수체]]의 (2)에 의해 $\alpha \in F$인 것은 정확히 $y = 0$일 때이다.

**(1)** $y = 0$이면 $\alpha = \iota(x) \in F$이다. 대수적 원소와 최소다항식의 (6)에 의해 $\alpha$의 최소다항식은 $X - \alpha$이고 차수는 $1$이며, [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 $F(\alpha) = F$이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (iv)에 의해 $\sigma_d(\alpha) = \alpha$이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Tr}_d(\alpha) = 2x$, $\operatorname{Nm}_d(\alpha) = x^2 - d \cdot 0^2 = x^2$이므로 $h = X^2 - 2xX + x^2 = (X - x)^2$이다.

**(2)** $y \ne 0$이라 하자. 그러면 $\alpha \notin F$이다.

(i) 노름과 대각합의 (4)에 의해 $h^{\iota}(\alpha) = 0$이고, $h^{\iota}$는 영이 아닌 $F[X]$의 원소이므로 $\alpha$는 $F$ 위에서 대수적이다. 그 최소다항식을 $m$이라 하자. 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $\deg m \le \deg h^{\iota} = 2$이고, (3)의 (i)에 의해 $\deg m \ge 1$이며, (6)에 의해 $\alpha \notin F$이므로 $\deg m \ne 1$이다. 따라서 $\deg m = 2$이다. $h^{\iota}$는 $\alpha$를 근으로 갖고 차수가 $\deg m$인 모닉 다항식이므로 (3)의 (iii)에 의해 $h^{\iota} = m$이다. 같은 항목의 (3)의 (i)에 의해 $m$은 $F$ 위에서 기약이므로 $h$는 $\mathbb{Q}$ 위에서 기약이다.

(ii) $h^{\iota} = (X - \alpha)(X - \sigma_d(\alpha))$이므로 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 복소수 $z$에서 $h^{\iota}(z) = (z - \alpha)(z - \sigma_d(\alpha))$이다. [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이므로, 이것이 $0$인 것은 정확히 $z = \alpha$이거나 $z = \sigma_d(\alpha)$일 때이다. $\alpha \notin F$이므로 켤레의 (1)의 (iv)에 의해 $\sigma_d(\alpha) \ne \alpha$이다.

(iii) $\alpha \in E$이고 $F \subseteq E$이므로 단순 대수적 확대의 (1)에 의해 $F(\alpha) \subseteq E$이다. 거꾸로 $\iota(y) \ne 0$이므로 [[subfield|부분체]]의 (1)에 의해 $\sqrt{d} = (\alpha - \iota(x))\,\iota(y)^{-1} \in F(\alpha)$이다. $F(\alpha)$는 $F$와 $\sqrt{d}$를 포함하는 $\mathbb{C}$의 부분체이므로 단순 대수적 확대의 (1)에 의해 $E \subseteq F(\alpha)$이다.

**(3)** ℂ 안의 분해체의 (2)의 (i)에 의해 $g^{\iota} \in F[X]$이므로, 켤레의 (3)에 의해 $g^{\iota}(\alpha) = 0$이면 $g^{\iota}(\sigma_d(\alpha)) = 0$이다. $y \ne 0$이면 (2)의 (i)에 의해 $h^{\iota}$가 최소다항식이므로, 대수적 원소와 최소다항식의 (4)에 의해 $g^{\iota}(\alpha) = 0$인 것은 정확히 $F[X]$에서 $h^{\iota} \mid g^{\iota}$일 때이고, 이것은 정확히 $\mathbb{Q}[X]$에서 $h \mid g$일 때이다.

**(4)** 이차 수체의 (2)에 의해 $E$의 원소는 $x + y\sqrt{d}$ 꼴이다. (1)과 (2)의 (i)에 의해 그것은 $F$ 위에서 대수적이고, 차수는 $y = 0$일 때 $1$, $y \ne 0$일 때 $2$이며, $y \ne 0$인 것은 정확히 그 원소가 $F$에 속하지 않을 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 와 d = −2 의 원소]
$d = 2$, $\alpha = 3 - 2\sqrt{2}$이면 $\operatorname{Tr}_2(\alpha) = 6$, $\operatorname{Nm}_2(\alpha) = 9 - 8 = 1$이므로 최소다항식은 $X^2 - 6X + 1$이고, 다른 근은 $3 + 2\sqrt{2}$입니다.

$d = -2$, $\beta = \frac{1}{3} + \frac{1}{3}\sqrt{-2}$이면 $\operatorname{Tr}_{-2}(\beta) = \frac{2}{3}$, $\operatorname{Nm}_{-2}(\beta) = \frac{1}{9} + \frac{2}{9} = \frac{1}{3}$이므로 최소다항식은 $X^2 - \frac{2}{3}X + \frac{1}{3}$입니다. 이처럼 최소다항식의 계수가 정수가 아닌 원소도 있습니다.
:::

:::counterexample[유리수인 원소에서는 이차식이 최소다항식이 아니다]
$\alpha = \iota(3)$이면 $\operatorname{Tr}_d(\alpha) = 6$, $\operatorname{Nm}_d(\alpha) = 9$이고 $h = X^2 - 6X + 9 = (X - 3)^2$이지만, 최소다항식은 $X - \iota(3)$입니다. (2)의 $y \ne 0$이라는 가정을 빼면 (2)의 (i)이 깨집니다.
:::

:::counterexample[계수가 유리수가 아니면 켤레가 근이 아니다]
(3)은 계수가 유리수인 다항식에 대한 것입니다. $g = X - \sqrt{2} \in \mathbb{C}[X]$는 $\sqrt{2}$를 근으로 갖지만 $g(\sigma_2(\sqrt{2})) = -\sqrt{2} - \sqrt{2} = -2\sqrt{2} \ne 0$입니다. $g$의 계수 $-\sqrt{2}$가 $\iota(\mathbb{Q})$에 없어서 $\sigma_d$로 고정되지 않기 때문입니다.
:::

## 확인 질문

:::check[$1 + \sqrt{d}$의 최소다항식은?]
$\operatorname{Tr}_d(1 + \sqrt{d}) = 2$, $\operatorname{Nm}_d(1 + \sqrt{d}) = 1 - d$이므로 $X^2 - 2X + (1 - d)$입니다. $y = 1 \ne 0$이므로 (2)의 (i)을 쓸 수 있습니다.
:::

:::check[$\iota(\mathbb{Q})\bigl(\tfrac{1}{2} + \tfrac{1}{2}\sqrt{-3}\bigr)$는 어떤 체인가?]
$y = \frac{1}{2} \ne 0$이므로 (2)의 (iii)에 의해 $\iota(\mathbb{Q})(\sqrt{-3})$입니다.
:::

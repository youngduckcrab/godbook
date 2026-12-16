---
title: 이차 수체의 판별식
title_en: Discriminant of a Quadratic Field
aliases: [판별식, discriminant of a quadratic field, "Δ_d", 체의 판별식]
kind: definition
field: number-theory
msc: ["11R11", "11R29"]
level: undergrad
summary: 이차 수체 ι(ℚ)(√d) 의 판별식 Δ_d 를 d 를 4 로 나눈 나머지가 1 이면 d, 2 나 3 이면 4d 로 정한다. Δ_d 는 4 로 나눈 나머지가 0 이나 1 이고 부호가 d 와 같으며, Δ_d 로 d 가 정해진다. 정수환의 둘째 기저 원소 √d 나 (1 + √d)/2 와 그 켤레의 차를 제곱한 것, 기저의 곱의 대각합으로 만든 행렬의 행렬식, 그 원소의 최소다항식의 판별식이 모두 Δ_d 이다.
requires: [division-theorem, congruence-modulo-n, rational-numbers-field, complex-field, matrix-over-a-ring, determinant-over-a-commutative-ring, splitting-fields-in-complex-numbers, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, definition alg-NT/classgrp.tex:185–196, 기저에 상관없다는 문장 :197–198, Example [Discriminant of K = ℚ(√2)] :199–206, Example [Discriminant of ℚ(i)] :207–228, Example [Discriminant of ℚ(√5)] :229–247, exercise :248–258, 다항식의 판별식과의 비교 :260–271; More properties of the discriminant 장, 문제 [Trace representation of Δ_K] alg-NT/discriminant.tex:28–48, 문제 [Root representation of Δ_K] :51–64"
    checked: original
    note: "출처는 수체 K 의 판별식 Δ_K 를 O_K 의 ℤ-기저 α_1, …, α_n 과 매장 σ_1, …, σ_n 으로 만든 행렬 (σ_j(α_i)) 의 행렬식의 제곱으로 정의하고, 기저에 상관없다는 것은 증명하지 않는다고 적는다(185–198행). ℚ(√2), ℚ(i), ℚ(√5) 에서 각각 8, −4, 5 를 계산하고(199–247행), 제곱 인수가 없는 d ≠ 1 에 대하여 Δ_K 가 d ≡ 1 (mod 4) 이면 d, d ≡ 2, 3 (mod 4) 이면 4d 임을 보이라는 연습문제를 둔다(248–258행). 260–271행은 그 값이 x² − x − (d − 1)/4 와 x² − d 의 다항식 판별식과 같다고 적는다. 이 항목은 출처의 연습문제의 답을 정의로 삼았고, (3)이 출처의 행렬식의 제곱(이차 수체에서는 기저 1, β 에 대하여 (σ_d(β) − β)²)이 그 값임을, (5)가 260–271행의 비교를 진술한다. 이 항목은 기저에 상관없다는 것을 진술하지 않는다. discriminant.tex:28–48 의 문제는 Δ_K 가 대각합의 행렬 (Tr(α_iα_j)) 의 행렬식이라는 것을, 51–64행의 문제는 O_K = ℤ[θ] 이면 Δ_K 가 θ 의 최소다항식의 판별식이라는 것을 보이라고 한다. 이 항목의 (4)와 (5)와 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, Definition 6.2.2, p.72; Remark 6.2.3, p.72; Example 6.2.5, pp.72–73; Example 6.2.8, p.74; 20장 Exercises, 연습문제 30, p.205"
    checked: original
    note: "Definition 6.2.2 는 K 의 ℚ-기저 a_1, …, a_n 의 판별식을 det(Tr(a_i a_j)) 로 정의하고, 수체의 판별식을 O_K 의 ℤ-기저의 판별식으로 둔다. 이 항목의 (4)는 정수환의 기저 1, √d 또는 1, (1 + √d)/2 에 대한 그 행렬식이 Δ_d 임을 진술한다. Remark 6.2.3 은 모닉 다항식의 판별식을 근의 차의 곱으로 정의하면 Disc(f) = Disc(ℤ[α]) 라고 적는다. Example 6.2.8 은 ℚ(√5) 에서 기저 1, (1 + √5)/2 의 행렬이 2, 1 / 1, 3 이고 판별식이 5, ℤ[√5] 의 기저 1, √5 의 행렬이 2, 0 / 0, 10 이고 판별식이 20 = [O_K : O]²·5 라고 계산한다. 반례 '기저를 1 과 √d 로 잡으면 4d 가 나온다' 는 그 계산을 d ≡ 1 (mod 4) 의 모든 d 에서 한 것이다. Example 6.2.5 는 x² − 5 로 정한 체의 판별식을 Sage 는 5 로, Magma 는 정의 다항식의 판별식 20 으로 낸다고 적는다. 같은 반례가 말하는 5 와 20 의 차이이다. 연습문제 30(p.205)은 ℚ(√5) 의 정수환 안에 판별식이 20 인 order 가 있는지 묻는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이다. 합동 $a \equiv b \pmod 4$는 [[congruence-modulo-n|합동]]의 것이다. 정수 성분의 $2 \times 2$ 행렬과 $M_{2 \times 2}(\mathbb{Z})$는 [[matrix-over-a-ring|가환환 위의 행렬]], 그 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). 그 항목의 (3)에 의해 $d \equiv 1$, $d \equiv 2$, $d \equiv 3 \pmod 4$ 가운데 정확히 하나가 성립한다.

**정의.** 정수
$$
\Delta_d =
\begin{cases}
d & d \equiv 1 \pmod 4 \text{일 때}, \\
4d & d \equiv 2, 3 \pmod 4 \text{일 때}
\end{cases}
$$
를 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$의 **판별식**(discriminant)이라 한다. $\Delta_d$는 늘 아래첨자 $d$와 함께 쓰며, 이차 무리수의 판별식 $\Delta$와 $2 \times 2$ 행렬의 판별식 $\operatorname{disc}$와는 다른 기호이다.

다음이 성립한다.

1. (부호와 합동) $\Delta_d \ne 0$이고, $\Delta_d > 0$인 것은 정확히 $d > 0$일 때이다. $d \equiv 1 \pmod 4$이면 $\Delta_d \equiv 1 \pmod 4$이고, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\Delta_d \equiv 0 \pmod 4$이다. 따라서 언제나 $\Delta_d \equiv 0$이거나 $\Delta_d \equiv 1 \pmod 4$이다.
2. ($\Delta_d$로 $d$가 정해진다) $d$와 $e$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\Delta_d = \Delta_e$이면 $d = e$이다.
3. (켤레와의 차)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\bigl(\sqrt{d} - \sigma_d(\sqrt{d})\bigr)^2 = \iota(\Delta_d)$이다.
   - (ii) $d \equiv 1 \pmod 4$이면
     $$
     \begin{aligned}
     &\Bigl(\tfrac{1 + \sqrt{d}}{2} - \sigma_d\bigl(\tfrac{1 + \sqrt{d}}{2}\bigr)\Bigr)^2 \\
     &\quad = \iota(\Delta_d)
     \end{aligned}
     $$
     이다.
4. (대각합의 행렬)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면, $\operatorname{Tr}_d(1 \cdot 1) = 2$, $\operatorname{Tr}_d(1 \cdot \sqrt{d}) = 0$, $\operatorname{Tr}_d(\sqrt{d}\sqrt{d}) = 2d$이고
     $$
     \det \begin{pmatrix} 2 & 0 \\ 0 & 2d \end{pmatrix} = \Delta_d
     $$
     이다.
   - (ii) $d \equiv 1 \pmod 4$이면 $\frac{d + 1}{2}$은 정수이고, $\operatorname{Tr}_d(1 \cdot 1) = 2$, $\operatorname{Tr}_d\bigl(1 \cdot \frac{1 + \sqrt{d}}{2}\bigr) = 1$, $\operatorname{Tr}_d\bigl((\frac{1 + \sqrt{d}}{2})^2\bigr) = \frac{d + 1}{2}$이며
     $$
     \det \begin{pmatrix} 2 & 1 \\ 1 & \frac{d + 1}{2} \end{pmatrix} = \Delta_d
     $$
     이다.
5. (최소다항식의 판별식)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\operatorname{Tr}_d(\sqrt{d})^2 - 4\operatorname{Nm}_d(\sqrt{d}) = \Delta_d$이다.
   - (ii) $d \equiv 1 \pmod 4$이면 $\operatorname{Tr}_d\bigl(\frac{1 + \sqrt{d}}{2}\bigr)^2 - 4\operatorname{Nm}_d\bigl(\frac{1 + \sqrt{d}}{2}\bigr) = \Delta_d$이다.
:::

:::english
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ with the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Congruence modulo $4$, $2 \times 2$ integer matrices, $M_{2 \times 2}(\mathbb{Z})$ and their determinant $\det$ are as in the respective entries.

**Setting.** $d$ is a squarefree integer other than $1$. Exactly one of $d \equiv 1$, $d \equiv 2$, $d \equiv 3 \pmod 4$ holds.

**Definition.** The integer
$$
\Delta_d =
\begin{cases}
d & \text{if } d \equiv 1 \pmod 4, \\
4d & \text{if } d \equiv 2, 3 \pmod 4
\end{cases}
$$
is called the **discriminant** of the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$. We always write $\Delta_d$ with the subscript $d$; it is a different symbol from the discriminant $\Delta$ of a quadratic irrational and from $\operatorname{disc}$ of a $2 \times 2$ matrix.

The following hold.

1. (Sign and congruence) $\Delta_d \ne 0$, and $\Delta_d > 0$ exactly when $d > 0$. If $d \equiv 1 \pmod 4$, then $\Delta_d \equiv 1 \pmod 4$, and if $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $\Delta_d \equiv 0 \pmod 4$. Hence always $\Delta_d \equiv 0$ or $\Delta_d \equiv 1 \pmod 4$.
2. ($\Delta_d$ determines $d$) If $d$ and $e$ are squarefree integers other than $1$ with $\Delta_d = \Delta_e$, then $d = e$.
3. (Difference with the conjugate)
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $\bigl(\sqrt{d} - \sigma_d(\sqrt{d})\bigr)^2 = \iota(\Delta_d)$.
   - (ii) If $d \equiv 1 \pmod 4$, then
     $$
     \begin{aligned}
     &\Bigl(\tfrac{1 + \sqrt{d}}{2} - \sigma_d\bigl(\tfrac{1 + \sqrt{d}}{2}\bigr)\Bigr)^2 \\
     &\quad = \iota(\Delta_d).
     \end{aligned}
     $$
4. (The trace matrix)
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $\operatorname{Tr}_d(1 \cdot 1) = 2$, $\operatorname{Tr}_d(1 \cdot \sqrt{d}) = 0$, $\operatorname{Tr}_d(\sqrt{d}\sqrt{d}) = 2d$ and
     $$
     \det \begin{pmatrix} 2 & 0 \\ 0 & 2d \end{pmatrix} = \Delta_d.
     $$
   - (ii) If $d \equiv 1 \pmod 4$, then $\frac{d + 1}{2}$ is an integer, $\operatorname{Tr}_d(1 \cdot 1) = 2$, $\operatorname{Tr}_d\bigl(1 \cdot \frac{1 + \sqrt{d}}{2}\bigr) = 1$, $\operatorname{Tr}_d\bigl((\frac{1 + \sqrt{d}}{2})^2\bigr) = \frac{d + 1}{2}$ and
     $$
     \det \begin{pmatrix} 2 & 1 \\ 1 & \frac{d + 1}{2} \end{pmatrix} = \Delta_d.
     $$
5. (Discriminant of the minimal polynomial)
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $\operatorname{Tr}_d(\sqrt{d})^2 - 4\operatorname{Nm}_d(\sqrt{d}) = \Delta_d$.
   - (ii) If $d \equiv 1 \pmod 4$, then $\operatorname{Tr}_d\bigl(\frac{1 + \sqrt{d}}{2}\bigr)^2 - 4\operatorname{Nm}_d\bigl(\frac{1 + \sqrt{d}}{2}\bigr) = \Delta_d$.
:::

## 직관

판별식은 정수환의 둘째 기저 원소가 그 켤레와 얼마나 떨어져 있는지를 재는 수입니다. 정수환의 꼴의 항목에서 본 둘째 기저 원소, 곧 $d \equiv 2, 3 \pmod 4$이면 $\sqrt{d}$, $d \equiv 1 \pmod 4$이면 $\frac{1 + \sqrt{d}}{2}$를 켤레와 빼면 각각 $2\sqrt{d}$와 $\sqrt{d}$가 나오고, 그 제곱이 $4d$와 $d$입니다((3)). $d \equiv 1 \pmod 4$일 때는 정수환이 반정수 좌표까지 품어서 둘째 기저 원소를 $\sqrt{d}$의 절반짜리로 잡을 수 있고, 그만큼 판별식이 $4$배 작습니다.

같은 수가 세 가지 다른 계산에서 나옵니다. 켤레와의 차의 제곱((3)), 기저의 곱의 대각합으로 만든 행렬의 행렬식((4)), 둘째 기저 원소의 최소다항식 $X^2 - tX + n$의 판별식 $t^2 - 4n$((5))입니다. 대수적 정수론의 책들은 이 셋 가운데 하나를 정의로 삼는데, 이 항목은 값 자체를 정의로 두고 셋이 그 값과 같음을 진술합니다.

## 증명

:::idea
모두 정수환의 꼴의 항목의 (3)과 노름과 대각합의 식 $\operatorname{Nm}_d(x + y\sqrt{d}) = x^2 - dy^2$, $\operatorname{Tr}_d(x + y\sqrt{d}) = 2x$로 계산한다. (2)는 $4$로 나눈 나머지로 두 경우를 가른다.
:::

:::hint
$\sqrt{d} - \sigma_d(\sqrt{d}) = 2\sqrt{d}$이고, $\frac{1 + \sqrt{d}}{2} - \sigma_d(\frac{1 + \sqrt{d}}{2}) = \sqrt{d}$이다.
:::

:::proof
**쓰는 사실.** $d \equiv 1 \pmod 4$이면 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (ii)에 의해 $k = \frac{d - 1}{4}$은 정수이고 $d = 4k + 1$이다. [[quadratic-field|이차 수체]]의 (1)의 (i)에 의해 $(\sqrt{d})^2 = d$이고, [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (iii)에 의해 $\sigma_d(\sqrt{d}) = -\sqrt{d}$이다.

**(1)** $d \ne 0$이므로 $\Delta_d$는 $d$이거나 $4d$로서 $0$이 아니고 부호가 $d$와 같다. $d \equiv 1 \pmod 4$이면 $\Delta_d = d \equiv 1 \pmod 4$이다. 그 밖의 경우 $\Delta_d - 0 = 4d$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $\Delta_d \equiv 0 \pmod 4$이다.

**(2)** $\Delta_d = \Delta_e$라 하자. $\Delta_d \equiv 1 \pmod 4$이면서 $\Delta_d \equiv 0 \pmod 4$일 수는 없다($4 \mid 1$이 되기 때문이다). (1)에 의해, $\Delta_d \equiv 1 \pmod 4$이면 $d \equiv 1$이고 $e \equiv 1 \pmod 4$이어서 $d = \Delta_d = \Delta_e = e$이다. $\Delta_d \equiv 0 \pmod 4$이면 $d$, $e$ 모두 $4$로 나눈 나머지가 $1$이 아니어서 $4d = 4e$이므로 $d = e$이다.

**(3)** (i) $\sqrt{d} - \sigma_d(\sqrt{d}) = 2\sqrt{d}$이므로 그 제곱은 $4(\sqrt{d})^2 = \iota(4d) = \iota(\Delta_d)$이다. 여기서 $4$와 $d$는 [[complex-field|복소수체]]의 약속에 의해 $\iota(4)$, $\iota(d)$이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota(4)\iota(d) = \iota(4d)$이다.

(ii) 켤레의 정의에 의해 $\sigma_d(\frac{1}{2} + \frac{1}{2}\sqrt{d}) = \frac{1}{2} - \frac{1}{2}\sqrt{d}$이므로 차는 $\sqrt{d}$이고, 그 제곱은 $\iota(d) = \iota(\Delta_d)$이다.

**(4)** [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Tr}_d(1) = 2$, $\operatorname{Tr}_d(\sqrt{d}) = 0$이고, $\sqrt{d}\sqrt{d} = d = d + 0\sqrt{d}$이므로 $\operatorname{Tr}_d(\sqrt{d}\sqrt{d}) = 2d$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 (i)의 행렬식은 $2 \cdot 2d - 0 \cdot 0 = 4d$이다.

(ii) 정수환의 꼴의 (3)에 의해 $\operatorname{Tr}_d(\frac{1 + \sqrt{d}}{2}) = 1$이고 $(\frac{1 + \sqrt{d}}{2})^2 = \frac{1 + \sqrt{d}}{2} + \iota(k)$이므로, 노름과 대각합의 (3)에 의해
$$
\operatorname{Tr}_d\Bigl(\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr)^2\Bigr) = 1 + 2k = \frac{d + 1}{2}
$$
이고 이것은 정수이다. 행렬식은 $2 \cdot \frac{d + 1}{2} - 1 \cdot 1 = d$이다.

**(5)** (i) $\operatorname{Tr}_d(\sqrt{d}) = 0$, $\operatorname{Nm}_d(\sqrt{d}) = 0 - d \cdot 1 = -d$이므로 값은 $0 + 4d = \Delta_d$이다. (ii) 정수환의 꼴의 (3)에 의해 대각합은 $1$, 노름은 $-k$이므로 값은 $1 + 4k = d = \Delta_d$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −3 과 d = 3 의 판별식]
$-3 = 4 \cdot (-1) + 1$이므로 $\Delta_{-3} = -3$이고, $3 \equiv 3 \pmod 4$이므로 $\Delta_3 = 12$입니다. $d = 3$에서 (3)의 (i)을 직접 계산하면 $(\sqrt{3} - (-\sqrt{3}))^2 = (2\sqrt{3})^2 = 12$이고, $d = -3$에서 (5)의 (ii)는 $\frac{1 + \sqrt{-3}}{2}$의 대각합 $1$과 노름 $\frac{1}{4} + \frac{3}{4} = 1$로 $1 - 4 = -3$입니다. 부호만 다른 두 $d$의 판별식이 크기도 다를 수 있습니다.
:::

:::counterexample[기저를 1 과 √d 로 잡으면 4d 가 나온다]
$d \equiv 1 \pmod 4$일 때 (4)의 행렬을 정수환의 기저 대신 $1$, $\sqrt{d}$로 만들면
$$
\det \begin{pmatrix} 2 & 0 \\ 0 & 2d \end{pmatrix} = 4d = 4\Delta_d
$$
입니다. 예컨대 $d = 5$이면 $20$이 나와 $\Delta_5 = 5$와 다릅니다. $1$, $\sqrt{d}$는 $d \equiv 1 \pmod 4$일 때 $\mathcal{O}_d$의 원소이지만 $\mathcal{O}_d$의 모든 원소를 정수 계수로 만들지 못하므로($\frac{1 + \sqrt{d}}{2}$를 만들지 못합니다), (4)는 정수환의 꼴의 항목의 두 원소로 계산해야 합니다.
:::

## 확인 질문

:::check[$\Delta_d = 8$인 $d$는?]
$8 \equiv 0 \pmod 4$이므로 $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이고 $4d = 8$, 곧 $d = 2$입니다. (2)에 의해 이런 $d$는 하나뿐입니다.
:::

:::check[$\Delta_d = 5$이면 $\mathcal{O}_d$는?]
$5 \equiv 1 \pmod 4$이므로 $d = 5$이고, 정수환의 꼴의 (2)의 (ii)에 의해 $\mathcal{O}_5$는 $m + n \cdot \frac{1 + \sqrt{5}}{2}$($m, n$은 정수) 전체입니다.
:::

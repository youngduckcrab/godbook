---
title: 이차 수체의 예
title_en: Examples of Quadratic Fields
aliases: [이차 수체의 계산 예, ℚ(i), ℚ(√−3), ℚ(√5), 황금비의 최소다항식, examples of quadratic number fields]
kind: proposition
field: number-theory
msc: ["11R11"]
level: undergrad
summary: d = −1, −3, 5, −2, 6, −7 의 이차 수체에서 원소 하나씩의 노름, 대각합, 최소다항식, 켤레, 역원과 거듭제곱을 계산한다. ω₃ = −1/2 + (1/2)√−3 은 노름 1, 대각합 −1, 최소다항식 X² + X + 1 이고 ω₃² 이 그 켤레이며, (1 + √5)/2 는 노름 −1 이고 최소다항식 X² − X − 1 이다.
requires: [division-theorem, real-number-arithmetic, rational-numbers-field, complex-field, complex-conjugate, roots-of-unity, constructible-point-examples, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, minimal-polynomial-in-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, Example [Ring of integers of K = ℚ(√5)] alg-NT/norm-trace.tex:287–297, Example [Rationalizing the denominator] :310–316; Norms and traces 절 :38–58; Algebraic integers 장, Number fields 절, alg-NT/numfield.tex:198–205; Minkowski bound and class groups 장, The signature of a number field 절, classgrp.tex:365; Unique factorization (finally!) 장, Unique factorization works 절, dedekind.tex:306–314; Minkowski bound and class groups 장, Optional: Proof that O_K is a free ℤ-module 절, Third proof 소절의 example, classgrp.tex:1087–1088"
    checked: original
    note: "(3)의 최소다항식은 norm-trace.tex:287–297 의 예가 '(1+√5)/2 is the root of x² − x − 1 = 0' 이라고 적는 것과 같다. (4)의 역수 계산은 norm-trace.tex:310–316 의 예가 '1/(4+√3) = (4−√3)/13' 으로 분모를 유리화하는 것, numfield.tex:198–205 가 '1/(3−√2) = (1/7)(3+√2)' 라고 적는 것과 같은 계산을 d = −2 에서 한 것이다. (1)의 노름은 norm-trace.tex:38–58 이 '2+i' 의 노름을 (2+i)(2−i) = 5 로, a + bi 의 노름을 a² + b² 으로 적는 것과 같은 계산이다. (2)의 ω₃ 은 classgrp.tex:365 가 쓰는 'ω = −1/2 + (√3/2)i' 와 같은 수이다. dedekind.tex:306–314 는 ℤ[√−3] 을 다루며 x² − x + 1 이 근 (1+√−3)/2 를 갖는다고 적는다. classgrp.tex:1087–1088 의 예는 1 + 3i 를 격자의 기저 원소로 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절, Example 2.3.15, p.30; 20장 Exercises, 연습문제 4 (a), p.201"
    checked: original
    note: "(3)은 Example 2.3.15(p.30)가 황금비 (1 + √5)/2 가 x² − x − 1 을 만족한다고 적는 것과 같은 내용이다. 20장 연습문제 4 (a)(p.201)는 (1 + √5)/2 가 대수적 정수인지 묻는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘("허이차"라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
$\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]], $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]], $\operatorname{Nm}_d$와 $\operatorname{Tr}_d$는 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]], 최소다항식은 [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 것이고, 최소다항식은 늘 $\iota(\mathbb{Q})$ 위의 것이다. 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\omega_3$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 아래의 $-1$, $-3$, $5$, $-2$, $6$, $-7$은 모두 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). $\alpha$는 번호마다 그 번호 안에서만 쓰는 이름이다.

1. ($d = -1$) $\sqrt{-1} = i$이고, $\alpha = 1 + 3i$에 대하여 $\operatorname{Nm}_{-1}(\alpha) = 10$, $\operatorname{Tr}_{-1}(\alpha) = 2$이다. $\alpha$의 최소다항식은 $X^2 - 2X + 10$이고, $\sigma_{-1}(\alpha) = \overline{\alpha} = 1 - 3i$이며, $\alpha^{-1} = \frac{1}{10} - \frac{3}{10}i$이다.
2. ($d = -3$) $\alpha = -\frac{1}{2} + \frac{1}{2}\sqrt{-3}$이라 하자. $\alpha = \omega_3$이고, $\operatorname{Nm}_{-3}(\alpha) = 1$, $\operatorname{Tr}_{-3}(\alpha) = -1$이며, $\alpha$의 최소다항식은 $X^2 + X + 1$이다. 또
   $$
   \begin{aligned}
   \alpha^2 &= \sigma_{-3}(\alpha) = \overline{\alpha} = \alpha^{-1} \\
   &= -\tfrac{1}{2} - \tfrac{1}{2}\sqrt{-3}
   \end{aligned}
   $$
   이고 $\alpha^3 = 1$이며, $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})(\sqrt{-3})$이다.
3. ($d = 5$) $\alpha = \frac{1}{2} + \frac{1}{2}\sqrt{5}$라 하자. $\operatorname{Nm}_5(\alpha) = -1$, $\operatorname{Tr}_5(\alpha) = 1$이고 $\alpha$의 최소다항식은 $X^2 - X - 1$이다. $\sigma_5(\alpha) = 1 - \alpha$이고 $\alpha^{-1} = \alpha - 1 = -\frac{1}{2} + \frac{1}{2}\sqrt{5}$이다.
4. ($d = -2$) $\alpha = 3 + 2\sqrt{-2}$이면 $\operatorname{Nm}_{-2}(\alpha) = 17$이고 $\alpha^{-1} = \frac{3}{17} - \frac{2}{17}\sqrt{-2}$이다.
5. ($d = 6$) $\alpha = 2 + \sqrt{6}$이면 $\operatorname{Nm}_6(\alpha) = -2$, $\operatorname{Tr}_6(\alpha) = 4$이고, $\alpha^2 = 10 + 4\sqrt{6}$, $\operatorname{Nm}_6(\alpha^2) = 4$이다.
6. ($d = -7$) $\alpha = \frac{1}{2} + \frac{1}{2}\sqrt{-7}$이면 $\operatorname{Nm}_{-7}(\alpha) = 2$, $\operatorname{Tr}_{-7}(\alpha) = 1$이고, $\alpha$의 최소다항식은 $X^2 - X + 2$이며, $\alpha^2 = -\frac{3}{2} + \frac{1}{2}\sqrt{-7}$이다.
:::

:::english
$\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$ and the convention for rational numbers are as in "Quadratic Number Fields"; $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$ and minimal polynomials are as in the respective entries, and minimal polynomials are always taken over $\iota(\mathbb{Q})$. The complex conjugate $\overline{z}$ and $\omega_3$ are as in "Complex Conjugate" and "Roots of Unity". The integers $-1$, $-3$, $5$, $-2$, $6$, $-7$ are squarefree integers other than $1$. In each item, $\alpha$ is a name used only in that item.

1. ($d = -1$) $\sqrt{-1} = i$, and for $\alpha = 1 + 3i$ we have $\operatorname{Nm}_{-1}(\alpha) = 10$ and $\operatorname{Tr}_{-1}(\alpha) = 2$. The minimal polynomial of $\alpha$ is $X^2 - 2X + 10$, $\sigma_{-1}(\alpha) = \overline{\alpha} = 1 - 3i$, and $\alpha^{-1} = \frac{1}{10} - \frac{3}{10}i$.
2. ($d = -3$) Let $\alpha = -\frac{1}{2} + \frac{1}{2}\sqrt{-3}$. Then $\alpha = \omega_3$, $\operatorname{Nm}_{-3}(\alpha) = 1$, $\operatorname{Tr}_{-3}(\alpha) = -1$, and the minimal polynomial of $\alpha$ is $X^2 + X + 1$. Moreover
   $$
   \begin{aligned}
   \alpha^2 &= \sigma_{-3}(\alpha) = \overline{\alpha} = \alpha^{-1} \\
   &= -\tfrac{1}{2} - \tfrac{1}{2}\sqrt{-3},
   \end{aligned}
   $$
   $\alpha^3 = 1$, and $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})(\sqrt{-3})$.
3. ($d = 5$) Let $\alpha = \frac{1}{2} + \frac{1}{2}\sqrt{5}$. Then $\operatorname{Nm}_5(\alpha) = -1$, $\operatorname{Tr}_5(\alpha) = 1$, and the minimal polynomial of $\alpha$ is $X^2 - X - 1$. Also $\sigma_5(\alpha) = 1 - \alpha$ and $\alpha^{-1} = \alpha - 1 = -\frac{1}{2} + \frac{1}{2}\sqrt{5}$.
4. ($d = -2$) For $\alpha = 3 + 2\sqrt{-2}$, $\operatorname{Nm}_{-2}(\alpha) = 17$ and $\alpha^{-1} = \frac{3}{17} - \frac{2}{17}\sqrt{-2}$.
5. ($d = 6$) For $\alpha = 2 + \sqrt{6}$, $\operatorname{Nm}_6(\alpha) = -2$, $\operatorname{Tr}_6(\alpha) = 4$, $\alpha^2 = 10 + 4\sqrt{6}$ and $\operatorname{Nm}_6(\alpha^2) = 4$.
6. ($d = -7$) For $\alpha = \frac{1}{2} + \frac{1}{2}\sqrt{-7}$, $\operatorname{Nm}_{-7}(\alpha) = 2$, $\operatorname{Tr}_{-7}(\alpha) = 1$, the minimal polynomial of $\alpha$ is $X^2 - X + 2$, and $\alpha^2 = -\frac{3}{2} + \frac{1}{2}\sqrt{-7}$.
:::

## 직관

이 단원의 정의는 모두 $x + y\sqrt{d}$의 두 유리수 $x$, $y$만으로 계산됩니다. 노름은 $x^2 - dy^2$, 대각합은 $2x$, 켤레는 $y$의 부호를 바꾼 것이고, 최소다항식은 그 둘로 만든 $X^2 - \operatorname{Tr}X + \operatorname{Nm}$입니다. 요리법 카드 한 장으로 여러 요리를 만드는 것처럼, 같은 공식을 $d$의 부호와 $4$로 나눈 나머지가 서로 다른 여섯 경우에 넣어 봅니다. 비유가 맞아떨어지는 곳은 "재료($x$, $y$, $d$)만 바꾸고 절차는 같다"는 데입니다.

$d < 0$이면 노름이 늘 $0$ 이상이고 켤레가 켤레복소수와 같지만((1), (2), (4), (6)), $d > 0$이면 노름이 음수일 수 있습니다((3), (5)). (2), (3), (6)처럼 $x$, $y$가 정수가 아닌데도 최소다항식의 계수가 정수인 원소가 있습니다.

## 증명

:::idea
각 원소를 $x + y\sqrt{d}$로 읽어 노름과 대각합의 (1)의 공식 $x^2 - dy^2$, $2x$에 넣고, 최소다항식은 $y \ne 0$이므로 $X^2 - \operatorname{Tr}X + \operatorname{Nm}$이다. 역원은 켤레를 노름으로 나눈 것이다.
:::

:::hint
$\alpha^2$은 노름과 대각합의 (4)의 $\alpha^2 = \operatorname{Tr}_d(\alpha)\,\alpha - \operatorname{Nm}_d(\alpha)$로 곱셈 없이 얻는다.
:::

:::proof
**쓰는 사실.** 여섯 정수 $d$는 모두 $d \ne 0$, $d \ne 1$이고 $|d| \le 7 < 9$이므로, $p \ge 3$인 소수 $p$에서는 $p^2 \ge 9 > |d|$라 $p^2 \nmid d$이고, $4$는 $-1$, $-3$, $5$, $-2$, $6$, $-7$의 어느 것도 나누지 않는다. 따라서 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (i)에 의해 모두 제곱 인수가 없는 정수이다. $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)에 대하여 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_d(\alpha) = x^2 - dy^2$, $\operatorname{Tr}_d(\alpha) = 2x$이고, $\sigma_d(\alpha) = x - y\sqrt{d}$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의이다. 아래 여섯 원소는 모두 $y \ne 0$이므로 [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 (2)의 (i)에 의해 최소다항식은 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$이다. $\alpha \ne 0$이면 노름과 대각합의 (2)의 (iii)에 의해 $\alpha^{-1} = \operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha)$이고, (4)에 의해 $\alpha^2 = \operatorname{Tr}_d(\alpha)\,\alpha - \operatorname{Nm}_d(\alpha)$이다.

**(1)** [[quadratic-field|이차 수체]]의 (5)에 의해 $\sqrt{-1} = i$이다. $x = 1$, $y = 3$이므로 $\operatorname{Nm}_{-1}(\alpha) = 1 - (-1) \cdot 9 = 10$, $\operatorname{Tr}_{-1}(\alpha) = 2$이고 최소다항식은 $X^2 - 2X + 10$이다. $\sigma_{-1}(\alpha) = 1 - 3i$이고, $d < 0$이므로 켤레의 (4)의 (i)에 의해 이것은 $\overline{\alpha}$이다. $\alpha^{-1} = \frac{1}{10}(1 - 3i) = \frac{1}{10} - \frac{3}{10}i$이다.

**(2)** 이차 수체의 $\sqrt{d}$의 정의에 의해 $\sqrt{-3} = \iota(\sqrt{3})\,i$이므로 $\alpha = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$이고, [[constructible-point-examples|작도할 수 있는 점의 예]]의 (1)에 의해 이것은 $\omega_3$이다. $x = -\frac{1}{2}$, $y = \frac{1}{2}$이므로
$$
\begin{aligned}
\operatorname{Nm}_{-3}(\alpha) &= \tfrac{1}{4} - (-3) \cdot \tfrac{1}{4} = 1, \\
\operatorname{Tr}_{-3}(\alpha) &= -1
\end{aligned}
$$
이고 최소다항식은 $X^2 + X + 1$이다. $\alpha^2 = (-1)\alpha - 1 = \frac{1}{2} - 1 - \frac{1}{2}\sqrt{-3} = -\frac{1}{2} - \frac{1}{2}\sqrt{-3}$이고, 이것은 $\sigma_{-3}(\alpha)$이며 켤레의 (4)의 (i)에 의해 $\overline{\alpha}$이다. 노름이 $1$이므로 $\alpha^{-1} = \sigma_{-3}(\alpha)$이다. 노름의 정의에 의해 $\alpha\,\sigma_{-3}(\alpha) = \iota(\operatorname{Nm}_{-3}(\alpha)) = 1$이므로 $\alpha^3 = \alpha \cdot \alpha^2 = \alpha\,\sigma_{-3}(\alpha) = 1$이다. 최소다항식의 (2)의 (iii)에 의해 $\iota(\mathbb{Q})(\alpha) = \iota(\mathbb{Q})(\sqrt{-3})$이다.

**(3)** $x = y = \frac{1}{2}$이므로 $\operatorname{Nm}_5(\alpha) = \frac{1}{4} - \frac{5}{4} = -1$, $\operatorname{Tr}_5(\alpha) = 1$이고 최소다항식은 $X^2 - X - 1$이다. $\sigma_5(\alpha) = \frac{1}{2} - \frac{1}{2}\sqrt{5} = 1 - \alpha$이고, $\alpha^{-1} = (-1)^{-1}(1 - \alpha) = \alpha - 1 = -\frac{1}{2} + \frac{1}{2}\sqrt{5}$이다.

**(4)** $x = 3$, $y = 2$이므로 $\operatorname{Nm}_{-2}(\alpha) = 9 - (-2) \cdot 4 = 17$이고, $\alpha^{-1} = \frac{1}{17}(3 - 2\sqrt{-2}) = \frac{3}{17} - \frac{2}{17}\sqrt{-2}$이다.

**(5)** $x = 2$, $y = 1$이므로 $\operatorname{Nm}_6(\alpha) = 4 - 6 = -2$, $\operatorname{Tr}_6(\alpha) = 4$이다. $\alpha^2 = 4\alpha - (-2) = 8 + 4\sqrt{6} + 2 = 10 + 4\sqrt{6}$이고, 노름과 대각합의 (2)의 (iv)에 의해 $\operatorname{Nm}_6(\alpha^2) = (-2)^2 = 4$이다(직접 계산해도 $10^2 - 6 \cdot 4^2 = 4$이다).

**(6)** $x = y = \frac{1}{2}$이므로 $\operatorname{Nm}_{-7}(\alpha) = \frac{1}{4} + \frac{7}{4} = 2$, $\operatorname{Tr}_{-7}(\alpha) = 1$이고 최소다항식은 $X^2 - X + 2$이다. $\alpha^2 = \alpha - 2 = -\frac{3}{2} + \frac{1}{2}\sqrt{-7}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[여섯 d 를 4 로 나눈 나머지]
[[division-theorem|나눗셈 정리]]로 나누면 $-1 = 4 \cdot (-1) + 3$, $-3 = 4 \cdot (-1) + 1$, $5 = 4 \cdot 1 + 1$, $-2 = 4 \cdot (-1) + 2$, $6 = 4 \cdot 1 + 2$, $-7 = 4 \cdot (-2) + 1$입니다. 나머지가 $1$인 것은 $-3$, $5$, $-7$이고, 바로 이 셋에서 (2), (3), (6)의 원소가 $x = \pm\frac{1}{2}$, $y = \frac{1}{2}$이면서 최소다항식의 계수가 정수입니다. 나머지가 $2$, $3$인 $-2$, $6$, $-1$에서는 이 예들이 $x$, $y$가 정수인 원소를 썼습니다.
:::

:::counterexample[노름이 1 인 원소 3/5 + (4/5)i]
$d = -1$에서 $\beta = \frac{3}{5} + \frac{4}{5}i$는 $\operatorname{Nm}_{-1}(\beta) = \frac{9}{25} + \frac{16}{25} = 1$이지만 최소다항식은 $X^2 - \frac{6}{5}X + 1$이어서 계수가 정수가 아닙니다. (2)의 $\omega_3$처럼 노름이 $1$이어도 최소다항식의 계수가 모두 정수인 것은 아닙니다. 노름이 $1$이므로 $\beta^{-1} = \sigma_{-1}(\beta) = \frac{3}{5} - \frac{4}{5}i$입니다.
:::

## 확인 질문

:::check[(3)의 α 에 대하여 Nm₅(α²) 와 α² 은?]
노름과 대각합의 (2)의 (iv)에 의해 $\operatorname{Nm}_5(\alpha^2) = (-1)^2 = 1$입니다. $\alpha^2 = \alpha + 1 = \frac{3}{2} + \frac{1}{2}\sqrt{5}$이고, 실제로 $\frac{9}{4} - 5 \cdot \frac{1}{4} = 1$입니다.
:::

:::check[(5)의 α = 2 + √6 의 역원은?]
$\alpha^{-1} = (-2)^{-1}(2 - \sqrt{6}) = -1 + \frac{1}{2}\sqrt{6}$입니다. 곱하면 $(2 + \sqrt{6})(-1 + \frac{1}{2}\sqrt{6}) = -2 + 3 + (1 - 1)\sqrt{6} = 1$입니다.
:::

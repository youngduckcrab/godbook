---
title: 서로 다른 d 의 이차 수체
title_en: Quadratic Fields for Different d Are Different
aliases: [이차 수체는 d 로 정해진다, 차수 2인 ℂ 의 부분체, 이차 수체의 분류, quadratic fields are determined by d, every quadratic subfield of ℂ is a quadratic field]
kind: proposition
field: number-theory
msc: ["11R11", "12F05"]
level: undergrad
summary: 1 이 아닌 제곱 인수가 없는 정수 d, e 에 대하여 √e 가 ι(ℚ)(√d) 에 드는 것도, 두 이차 수체 ι(ℚ)(√d) 와 ι(ℚ)(√e) 가 같은 것도 정확히 d = e 일 때이고, d ≠ e 이면 두 체의 교집합은 ι(ℚ) 이다. 또 ι(ℚ) 에 들지 않고 제곱이 유리수인 복소수 β 는 ±q√d 꼴이고, ι(ℚ) 위의 차수가 2 인 ℂ 의 부분체는 모두 정확히 하나의 d 에 대한 이차 수체이다.
requires: [rational-numbers-field, complex-field, field, subfield, extension-field, tower-law, polynomial-ring, simple-algebraic-extension, splitting-fields-in-complex-numbers, degree-two-extension, squarefree-integer-for-quadratic-fields, quadratic-field, minimal-polynomial-in-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, alg-NT/classgrp.tex:250; The ring of integers 장, The ring of integers 절의 연습 [Annoying but straightforward], alg-NT/norm-trace.tex:261–273"
    checked: original
    note: "classgrp.tex:250 은 'if K = ℚ(√d) for d ≠ 1 squarefree' 라고 써서 이차 수체를 1 이 아닌 제곱 인수가 없는 d 로 매긴다. norm-trace.tex:261–273 의 연습도 'd a squarefree positive integer' 를 가정한다. 이 항목의 (1)은 이 매김에서 서로 다른 d 가 서로 다른 체를 준다는 것이고, (2)의 (ii)는 차수가 2 인 ℂ 의 부분체가 모두 이 꼴이라는 것이다. 'distinct', 'isomorphic', 'quadratic extension', 'degree two', 'squarefree' 로 이 원본의 alg-NT 장 여섯 파일과 그 문제를 찾아보았고, 두 진술은 명제로 적혀 있지 않았다."
  - ref: stein-algebraic-number-theory
    loc: "7.2절, p.83; 9.1절, Definition 9.1.1 뒤의 문단, p.99; 9.2.1절 Quadratic Extensions, p.102; 20장 Exercises, 연습문제 15, p.203, 연습문제 37 의 힌트, p.207"
    checked: original
    note: "7.2절(p.83)은 실이차 수체를 'K = ℚ(√d), with d positive and square free' 라고 적고, 9.2.1절(p.102)은 'Suppose K/ℚ is a quadratic field' 로 시작해 ℚ(√5) 를 예로 든다. 9.1절의 Definition 9.1.1 뒤 문단(p.99)은 'any quadratic extension K/L is Galois over L, since it is of the form L(√a), for some a ∈ L' 이라고 증명 없이 적는다. 이 항목의 (2)의 (ii)는 L = ι(ℚ) 인 경우에 이것을 증명하고, a 를 1 이 아닌 제곱 인수가 없는 정수로 고를 수 있으며 그 정수가 하나뿐임을 더한 것이다. 20장 연습문제 37 의 힌트(p.207)는 d 가 ℚ*/(ℚ*)² 를 돌 때의 ℚ(√d) 들을 붙인 확대를 쓰며 'The index-two open subgroups of X correspond to the quadratic extensions of Q' 라고 적는다. 20장 연습문제 15(p.203)는 ℚ(√11) 과 ℚ(√−6) 의 정수환을 구하게 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘("허이차"라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
체는 [[field|가역원과 체]], 부분체와 그 교집합은 [[subfield|부분체]], 유한 확대와 차수 $[E : F]$는 [[extension-field|확대체]], $F(\beta)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 것이고, $\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]]의 것이다. 아래에서 $d$, $e$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

1. (서로 다른 $d$는 서로 다른 체)
   - (i) $\sqrt{e} \in \iota(\mathbb{Q})(\sqrt{d})$인 것은 정확히 $d = e$일 때이다.
   - (ii) 다음 셋은 서로 같다: $\iota(\mathbb{Q})(\sqrt{e}) \subseteq \iota(\mathbb{Q})(\sqrt{d})$이다, $\iota(\mathbb{Q})(\sqrt{e}) = \iota(\mathbb{Q})(\sqrt{d})$이다, $d = e$이다.
   - (iii) $d \ne e$이면 $\iota(\mathbb{Q})(\sqrt{d}) \cap \iota(\mathbb{Q})(\sqrt{e}) = \iota(\mathbb{Q})$이다.
2. (차수가 $2$인 체는 모두 이차 수체)
   - (i) 복소수 $\beta$가 $\beta^2 \in \iota(\mathbb{Q})$이고 $\beta \notin \iota(\mathbb{Q})$라 하자. $\beta^2 = \iota(r)$인 유리수 $r$을 제곱 인수가 없는 정수의 (6)으로 $r = dq^2$($d$는 제곱 인수가 없는 정수, $q$는 양의 유리수)이라 쓰면 $d \ne 1$이고, $\beta = q\sqrt{d}$이거나 $\beta = -q\sqrt{d}$이며, $\iota(\mathbb{Q})(\beta) = \iota(\mathbb{Q})(\sqrt{d})$이다.
   - (ii) $E$가 $\mathbb{C}$의 부분체이고 $\iota(\mathbb{Q}) \subseteq E$이며, $E$가 $\iota(\mathbb{Q})$의 유한 확대이고 $[E : \iota(\mathbb{Q})] = 2$라 하자. 그러면 $E = \iota(\mathbb{Q})(\sqrt{d})$인 $1$이 아닌 제곱 인수가 없는 정수 $d$가 정확히 하나 있다.
:::

:::english
Fields, subfields and their intersections, finite extensions and the degree $[E : F]$, and $F(\beta)$ are as in the respective entries. $\iota(\mathbb{Q})$ is as in (1) of "Splitting Fields inside ℂ", and $\sqrt{d}$, $\iota(\mathbb{Q})(\sqrt{d})$ and the convention for rational numbers are as in "Quadratic Number Fields". Below, $d$ and $e$ are squarefree integers other than $1$.

1. (Different $d$ give different fields)
   - (i) $\sqrt{e} \in \iota(\mathbb{Q})(\sqrt{d})$ if and only if $d = e$.
   - (ii) The following are equivalent: $\iota(\mathbb{Q})(\sqrt{e}) \subseteq \iota(\mathbb{Q})(\sqrt{d})$; $\iota(\mathbb{Q})(\sqrt{e}) = \iota(\mathbb{Q})(\sqrt{d})$; $d = e$.
   - (iii) If $d \ne e$, then $\iota(\mathbb{Q})(\sqrt{d}) \cap \iota(\mathbb{Q})(\sqrt{e}) = \iota(\mathbb{Q})$.
2. (Every field of degree two is a quadratic field)
   - (i) Let $\beta$ be a complex number with $\beta^2 \in \iota(\mathbb{Q})$ and $\beta \notin \iota(\mathbb{Q})$. Write the rational number $r$ with $\beta^2 = \iota(r)$ as $r = dq^2$ with $d$ a squarefree integer and $q$ a positive rational number, by (6) of "Squarefree Integers". Then $d \ne 1$, $\beta = q\sqrt{d}$ or $\beta = -q\sqrt{d}$, and $\iota(\mathbb{Q})(\beta) = \iota(\mathbb{Q})(\sqrt{d})$.
   - (ii) Let $E$ be a subfield of $\mathbb{C}$ with $\iota(\mathbb{Q}) \subseteq E$, such that $E$ is a finite extension of $\iota(\mathbb{Q})$ with $[E : \iota(\mathbb{Q})] = 2$. Then there is exactly one squarefree integer $d \ne 1$ with $E = \iota(\mathbb{Q})(\sqrt{d})$.
:::

## 직관

$\sqrt{d}$를 붙인 체는 "유리수와 $\sqrt{d}$의 유리수배를 더한 것"만 모아 둔 체입니다. 서로 다른 열쇠가 서로 다른 문만 여는 것처럼, 이 체 안에 다른 $\sqrt{e}$가 들어 있으려면 $\sqrt{e}$가 $\sqrt{d}$의 유리수배여야 하고, 그러면 $e = dq^2$이 되어 제곱 인수가 없는 정수의 (5)에 의해 $e = d$입니다. 비유가 맞아떨어지는 곳은 $d$를 제곱 인수가 없는 정수로 한정했다는 데입니다. $-4 = (-1) \cdot 2^2$처럼 제곱 인수가 있는 수를 허락하면 열쇠 $2i$와 $i$가 같은 문을 엽니다(아래 반례).

(2)는 거꾸로 차수가 $2$인 체가 모두 이런 꼴이라는 것입니다. 그런 체에는 $\iota(\mathbb{Q})$에 들지 않으면서 제곱이 유리수인 원소 $\beta$가 있고([[degree-two-extension|차수가 2인 확대]]의 (1)), 그 제곱을 $dq^2$으로 쓰면 $\beta$는 $\sqrt{d}$의 유리수배입니다. 그래서 이차 수체를 $d$로 매기는 것은 빠짐도 겹침도 없습니다.

## 증명

:::idea
$\sqrt{e} = x + y\sqrt{d}$를 제곱해 $\sqrt{d}$의 계수를 비교하면 $x = 0$이거나 $y = 0$이다. $y = 0$이면 $\sqrt{e}$가 유리수가 되어 어긋나고, $x = 0$이면 $e = dy^2$이 되어 $e = d$이다.
:::

:::hint
(1)의 (iii)은 차수 $2$가 소수라는 것으로, 교집합이 $\iota(\mathbb{Q})$이거나 체 전체임을 먼저 본다.
:::

:::hint
(2)의 (i)에서 $\beta$와 $q\sqrt{d}$는 제곱이 같으므로 $(\beta - q\sqrt{d})(\beta + q\sqrt{d}) = 0$이다.
:::

:::proof
**쓰는 사실.** $F = \iota(\mathbb{Q})$로 쓰고, $E_d = \iota(\mathbb{Q})(\sqrt{d})$, $E_e = \iota(\mathbb{Q})(\sqrt{e})$로 쓰자(이 증명 안에서만 쓰는 이름). [[quadratic-field|이차 수체]]의 (2)에 의해 $E_d$의 원소는 $x + y\sqrt{d}$($x, y \in \mathbb{Q}$)로 정확히 한 가지로 쓰이고, 그것이 $F$에 속하는 것은 정확히 $y = 0$일 때이며, $E_d$는 $\sqrt{d}$를 포함하는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이고 $[E_d : F] = 2$이다. 이차 수체의 (1)의 (ii)에 의해 $\sqrt{d} \notin F$이고 $\sqrt{e} \notin F$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)에 의해 $\iota$는 $\mathbb{Q}$에서 $F$로 가는 환 동형사상이다.

**(1)** (i) $d = e$이면 $\sqrt{e} = \sqrt{d} \in E_d$이다. 거꾸로 $\sqrt{e} \in E_d$라 하고 $\sqrt{e} = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)로 쓰자. 이차 수체의 (1)의 (i)과 (2)의 곱셈 공식에 의해
$$
\iota(e) = (\sqrt{e})^2 = (x^2 + dy^2) + 2xy\sqrt{d}
$$
이다. 왼쪽은 $e + 0 \cdot \sqrt{d}$이므로 표현이 하나뿐이라는 것에 의해 $2xy = 0$이고 $e = x^2 + dy^2$이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체이므로 $x = 0$이거나 $y = 0$이다. $y = 0$이면 $\sqrt{e} = \iota(x) \in F$가 되어 $\sqrt{e} \notin F$와 어긋난다. 따라서 $y \ne 0$, $x = 0$이고 $e = dy^2$이다. [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (5)에 의해 $d = e$이다.

(ii) $E_e \subseteq E_d$이면 $\sqrt{e} \in E_e \subseteq E_d$이므로 (i)에 의해 $d = e$이다. $d = e$이면 $E_e = E_d$이고, $E_e = E_d$이면 $E_e \subseteq E_d$이다.

(iii) $d \ne e$라 하고 $K = E_d \cap E_e$로 두자. [[subfield|부분체]]의 (5)의 (ii)에 의해 $K$는 $\mathbb{C}$의 부분체이고, $K \subseteq E_d$이므로 (5)의 (i)에 의해 체 $E_d$의 부분체이다. $F \subseteq E_d$이고 $F \subseteq E_e$이므로 $F \subseteq K$이고, 같은 이유로 $F$는 체 $K$의 부분체이다. $E_d$는 $F$의 유한 확대이고 $[E_d : F] = 2$는 소수이므로 [[tower-law|차수의 곱셈 공식]]의 (6)에 의해 $K = F$이거나 $K = E_d$이다. $K = E_d$이면 $E_d \subseteq E_e$이고, (ii)에서 $d$와 $e$의 자리를 바꾼 것에 의해 $d = e$가 되어 어긋난다. 따라서 $K = F$이다.

**(2)** (i) $0 = \iota(0) \in F$이므로 $\beta \ne 0$이고, 체 $\mathbb{C}$에서 $\iota(r) = \beta^2 \ne 0$이므로 $r \ne 0$이다. 제곱 인수가 없는 정수의 (6)에 의해 $r = dq^2$인 제곱 인수가 없는 정수 $d$와 양의 유리수 $q$가 있다. $d = 1$이면 $\beta^2 = \iota(q^2) = \iota(q)^2$이므로
$$
(\beta - \iota(q))(\beta + \iota(q)) = \beta^2 - \iota(q)^2 = 0
$$
이고, [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이므로 $\beta = \iota(q)$이거나 $\beta = -\iota(q) = \iota(-q)$이다. 어느 쪽이든 $\beta \in F$가 되어 가정과 어긋나므로 $d \ne 1$이다. 따라서 $\sqrt{d}$가 정의되고, 이차 수체의 (1)의 (i)에 의해 $(q\sqrt{d})^2 = \iota(q^2)\iota(d) = \iota(dq^2) = \iota(r) = \beta^2$이다. 위와 같이
$$
\begin{aligned}
(\beta - q\sqrt{d})(\beta + q\sqrt{d}) &= \beta^2 - (q\sqrt{d})^2 \\
&= 0
\end{aligned}
$$
이므로 $\beta = q\sqrt{d}$이거나 $\beta = -q\sqrt{d}$이다. 어느 쪽이든 $\beta = 0 + y\sqrt{d}$이고 $y = \pm q \ne 0$이므로 $\beta \in E_d$이고, [[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]의 (2)의 (iii)에 의해 $F(\beta) = E_d$이다.

(ii) [[degree-two-extension|차수가 2인 확대]]의 (1)을 $K = F$, $L = E$에 쓰면 $\beta \in E$, $\beta \notin F$, $\beta^2 \in F$이고 $E = F(\beta)$인 복소수 $\beta$가 있다. (i)에 의해 $F(\beta) = E_d$인 $1$이 아닌 제곱 인수가 없는 정수 $d$가 있으므로 $E = E_d$이다. $E = E_e$인 $1$이 아닌 제곱 인수가 없는 정수 $e$가 또 있으면 $E_e = E_d$이므로 (1)의 (ii)에 의해 $e = d$이다. $\blacksquare$
:::

## 예시와 반례

:::example[제곱이 유리수인 수가 붙이는 체]
$\beta = \iota(\sqrt{12})$이면 $\beta^2 = \iota(12)$이고 $12 = 3 \cdot 2^2$이므로 (2)의 (i)에 의해 $\beta = 2\sqrt{3}$이고 $\iota(\mathbb{Q})(\beta) = \iota(\mathbb{Q})(\sqrt{3})$입니다.

$\gamma = \iota\bigl(\sqrt{2/3}\bigr)$이면 $\gamma^2 = \iota(2/3)$이고 $\frac{2}{3} = 6 \cdot \bigl(\frac{1}{3}\bigr)^2$이므로 $\gamma = \frac{1}{3}\sqrt{6}$이고 $\iota(\mathbb{Q})(\gamma) = \iota(\mathbb{Q})(\sqrt{6})$입니다. 분모가 있는 유리수도 $dq^2$으로 쓰면 붙이는 체가 정해집니다.
:::

:::example[√2 와 √−2 를 붙인 두 체]
$2 \ne -2$이므로 (1)의 (iii)에 의해 $\iota(\mathbb{Q})(\sqrt{2}) \cap \iota(\mathbb{Q})(\sqrt{-2}) = \iota(\mathbb{Q})$입니다. 두 체는 $\iota(\mathbb{Q})$ 밖에서 겹치는 원소가 없습니다. 그런데 $\sqrt{2}\sqrt{-2} = \iota(\sqrt{2})\iota(\sqrt{2})i = 2i$이므로, 두 체의 원소를 곱하면 어느 쪽에도 없는 $2i$가 나옵니다. $i = \sqrt{-1}$이고 $-1 \ne 2$, $-1 \ne -2$이므로 (1)의 (i)에 의해 $i$는 두 체 어디에도 없고, $2i$가 어느 한 체에 들면 $i = \frac{1}{2} \cdot 2i$도 그 체에 들기 때문입니다.
:::

:::counterexample[제곱 인수가 있는 −4 와 −1 은 같은 체를 준다]
(1)은 $d$, $e$가 제곱 인수가 없을 때의 것입니다. $\beta = 2i$는 $\beta^2 = \iota(-4)$이고 $-4 = (-1) \cdot 2^2$이므로 (2)의 (i)에 의해 $\iota(\mathbb{Q})(2i) = \iota(\mathbb{Q})(\sqrt{-1})$입니다. 곧 제곱이 $-4$인 수를 붙인 체와 제곱이 $-1$인 수를 붙인 체는 같습니다. "제곱 인수가 없는"을 빼면 서로 다른 수가 같은 체를 주므로 (1)의 (ii)가 깨집니다.
:::

:::counterexample[제곱이 유리수가 아닌 원소]
(2)의 (i)은 $\beta^2 \in \iota(\mathbb{Q})$를 가정합니다. $\beta = 1 + \sqrt{2}$는 $\iota(\mathbb{Q})$에 없고 $\iota(\mathbb{Q})(\beta) = \iota(\mathbb{Q})(\sqrt{2})$이지만 $\beta^2 = 3 + 2\sqrt{2}$는 $\iota(\mathbb{Q})$에 없고, $\beta$는 $\sqrt{2}$의 유리수배가 아닙니다. 그래도 (2)의 (ii)에 의해 이 체를 주는 $d$는 $2$ 하나뿐입니다.
:::

## 확인 질문

:::check[$\sqrt{6}$은 $\iota(\mathbb{Q})(\sqrt{2})$에 드는가?]
들지 않습니다. $6$과 $2$는 $1$이 아닌 제곱 인수가 없는 정수이고 $6 \ne 2$이므로 (1)의 (i)에 의해 $\sqrt{6} \notin \iota(\mathbb{Q})(\sqrt{2})$입니다.
:::

:::check[$\iota(\sqrt{18})i$를 붙인 체는 어떤 이차 수체인가?]
$(\iota(\sqrt{18})i)^2 = \iota(-18)$이고 $-18 = (-2) \cdot 3^2$이므로 (2)의 (i)에 의해 $\iota(\mathbb{Q})(\sqrt{-2})$입니다. 실제로 $\iota(\sqrt{18})i = 3\iota(\sqrt{2})i = 3\sqrt{-2}$입니다.
:::

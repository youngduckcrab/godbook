---
title: 이차 수체
title_en: Quadratic Number Field
aliases: [이차체, quadratic field, quadratic number field, 실이차 수체, 허이차 수체, real quadratic field, imaginary quadratic field, "ι(ℚ)(√d)", "√d", 음수의 제곱근]
kind: definition
field: number-theory
msc: ["11R11", "12F05"]
level: undergrad
summary: 1 이 아닌 제곱 인수가 없는 정수 d 에 대하여, d > 0 이면 √d 를 실수의 제곱근을 복소수로 옮긴 것, d < 0 이면 √(−d) 에 i 를 곱한 복소수로 정한다. ι(ℚ) 에 √d 를 붙인 ℂ 의 부분체 ι(ℚ)(√d) 를 이차 수체라 한다. 그 원소는 유리수 x, y 로 x + y√d 꼴로 정확히 한 가지로 쓰이고, ι(ℚ) 위의 차수는 2 이며 √d 의 최소다항식은 X² − d 이다. d > 0 이면 실수 속의 ℚ(√d) 를 복소수로 옮긴 것이고, d < 0 이면 실수인 원소는 유리수뿐이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, rational-and-irrational-numbers, rational-numbers-field, irrationality-of-square-root-of-nonsquare, complex-number, complex-field, complex-conjugate, ring-homomorphism, field, subfield, extension-field, polynomial-ring, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, splitting-fields-in-complex-numbers, degree-two-extension, quadratic-field-in-reals, squarefree-integer-for-quadratic-fields]
proof: full
sources:
  - ref: chen-napkin
    loc: "Algebraic integers 장, Number fields 절, alg-NT/numfield.tex:180–222 (definition 187–191, Example [Prototypical example] 192–197, Example [Adjoining an algebraic number] 212–217); Minkowski bound and class groups 장, The discriminant of a number field 절, alg-NT/classgrp.tex:250; The class group 절, Example [Ideal classes in ℚ(√−5)], classgrp.tex:39–45; Algebraic integers 장, Algebraic numbers and algebraic integers 절, numfield.tex:50, 129"
    checked: original
    note: "출처는 수체를 ℚ 를 부분체로 품고 ℚ 위에서 유한차원인 체로 정의하고(187–191행), 대표 예 ℚ(√2) = {a + b√2 : a, b ∈ ℚ} 의 차수가 2 이고 기저가 1, √2 라고 적으며(192–197행), ℚ(α) 의 기저가 1, α, …, α^{m−1} 이라는 예를 든다(212–217행). 이 항목의 (2)는 이 두 예를 d 에 대하여 진술한 것이다. classgrp.tex:250 은 'K = ℚ(√d) for d ≠ 1 squarefree' 로 이차체를 적고, classgrp.tex:40 은 ℚ(√−5) 를 'an imaginary quadratic field' 라 부른다. 이 장들은 ℚ ⊆ ℂ 로 보고 √−3, √−5 같은 기호를 쓰며, d < 0 일 때 √d 가 어느 복소수인지는 d = −1 에서 'i = √−1' 로 적는 것(numfield.tex:50, 129)밖에는 정하지 않는다. 이 항목은 ℚ 를 ι 로 옮긴 ι(ℚ) 위에서 체를 만들고, d < 0 일 때 √d 를 ι(√(−d))·i 로 정했다. (3)의 실수 속 ℚ(√d) 와의 일치, (4)의 실수인 원소에 관한 진술은 이 사이트가 증명했다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Definition 2.3.12, p.30; Example 2.3.15, p.30; 7.2절 Class Number 1, p.83; 9.2.1절 Quadratic Extensions, p.102"
    checked: original
    note: "Definition 2.3.12 는 수체를 ℚ 를 품고 [K : ℚ] 가 유한인 체로 정의한다. Example 2.3.15 는 ℚ(√5) 를 'quadratic number field' 라 부르고, 7.2절은 d 가 'positive and square free' 일 때 K = ℚ(√d) 를 'real quadratic fields' 라 부르며, 9.2.1절은 'Suppose K/ℚ is a quadratic field' 로 시작한다. 7.2절(p.83)의 같은 대목은 이어서 d 가 음수일 때를 'quadratic imaginary fields' 라 부른다. 이 항목의 이름 '허이차 수체' 는 이 이름을 옮긴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘(허이차라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]], 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]], $0$ 이상인 실수 $a$의 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]와 [[rational-numbers-field|유리수체]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]]의 것이고, 체 $\mathbb{C}$, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수인 복소수, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이며, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. $\iota(\mathbb{Q})$와 환 동형사상 $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$, $g \in \mathbb{Q}[X]$의 계수를 옮긴 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)의 것이다. 부분체는 [[subfield|부분체]], 확대체와 차수 $[E : F]$는 [[extension-field|확대체]], 대수적과 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\alpha)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 제곱 인수가 없는 정수는 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 것이다.

**읽는 약속.** 복소수체의 (3)의 약속대로, 유리수 $x$를 복소수 자리에 쓰면 $\iota(x)$를 뜻한다. 예컨대 유리수 $x$, $y$와 복소수 $z$에 대하여 $x + yz$는 $\iota(x) + \iota(y)z$이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다.

**$\sqrt{d}$.** 복소수 $\sqrt{d}$를 다음과 같이 정한다.

- $d > 0$이면 $\sqrt{d}$는 실수 $\sqrt{d}$를 옮긴 복소수 $\iota(\sqrt{d})$이다. 이것은 복소수체의 (3)의 약속과 같다.
- $d < 0$이면 $-d$는 자연수이고 $\sqrt{d} = \iota(\sqrt{-d})\, i$이다. 복소수체의 (4)에 의해 이것은 복소수 $(0, \sqrt{-d})$이다.

$0$ 이상이 아닌 수의 제곱근 기호 $\sqrt{d}$는 이렇게 $1$이 아닌 제곱 인수가 없는 음의 정수 $d$에서만 쓴다.

**정의.** 아래 (1)의 (iii)에 의해 $\sqrt{d}$는 $\iota(\mathbb{Q})$ 위에서 대수적이다. 단순 대수적 확대의 (1)에서 $E = \mathbb{C}$, $F = \iota(\mathbb{Q})$, $\alpha = \sqrt{d}$로 둔 $\mathbb{C}$의 부분체
$$
\iota(\mathbb{Q})(\sqrt{d})
$$
를 $d$의 **이차 수체**(quadratic number field)라 한다. $d > 0$이면 **실이차 수체**(real quadratic field), $d < 0$이면 **허이차 수체**(imaginary quadratic field)라 한다.

다음이 성립한다.

1. ($\sqrt{d}$)
   - (i) $(\sqrt{d})^2 = d$이고 $-\sqrt{d} \ne \sqrt{d}$이다. 복소수 $z$에 대하여 $z^2 = d$인 것은 정확히 $z = \sqrt{d}$이거나 $z = -\sqrt{d}$일 때이다.
   - (ii) $\sqrt{d} \notin \iota(\mathbb{Q})$이다. $d < 0$이면 $\operatorname{Re} \sqrt{d} = 0$, $\operatorname{Im} \sqrt{d} = \sqrt{-d} > 0$이고, $\sqrt{d}$는 실수인 복소수가 아니며 $\overline{\sqrt{d}} = -\sqrt{d}$이다.
   - (iii) $X^2 - d \in \mathbb{Q}[X]$에 대하여 $(X^2 - d)^{\iota} = X^2 - \iota(d)$는 $\iota(\mathbb{Q})$ 위에서 기약이고 $\sqrt{d}$의 $\iota(\mathbb{Q})$ 위의 최소다항식이다. 따라서 $\sqrt{d}$는 $\iota(\mathbb{Q})$ 위에서 대수적이고 그 차수는 $2$이다.
2. (원소의 꼴)
   $$
   \begin{aligned}
   &\iota(\mathbb{Q})(\sqrt{d}) \\
   &\quad = \{x + y\sqrt{d} : x, y \in \mathbb{Q}\}
   \end{aligned}
   $$
   이고, 각 $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$마다 $\alpha = x + y\sqrt{d}$인 유리수 $x$, $y$는 정확히 하나씩 있다. $\alpha \in \iota(\mathbb{Q})$인 것은 정확히 $y = 0$일 때이다. $\iota(\mathbb{Q})(\sqrt{d})$는 $\sqrt{d}$를 포함하는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이고, $\iota(\mathbb{Q})$의 유한 확대로서 $[\iota(\mathbb{Q})(\sqrt{d}) : \iota(\mathbb{Q})] = 2$이며, $1$, $\sqrt{d}$는 그 $\iota(\mathbb{Q})$ 위의 기저이다. 유리수 $x$, $y$, $u$, $v$에 대하여
   $$
   \begin{aligned}
   &(x + y\sqrt{d}) + (u + v\sqrt{d}) \\
   &\quad = (x + u) + (y + v)\sqrt{d}, \\
   &(x + y\sqrt{d})(u + v\sqrt{d}) \\
   &\quad = (xu + dyv) + (xv + yu)\sqrt{d}
   \end{aligned}
   $$
   이고, $-(x + y\sqrt{d}) = (-x) + (-y)\sqrt{d}$이다.
3. (실이차 수체) $d > 0$이라 하자. 그러면 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 체 $\mathbb{Q}(\sqrt{d})$가 정의되고
   $$
   \iota(\mathbb{Q})(\sqrt{d}) = \iota\bigl(\mathbb{Q}(\sqrt{d})\bigr)
   $$
   이다. $\beta \in \mathbb{Q}(\sqrt{d})$에서의 값이 $\iota(\beta)$인 함수 $\mathbb{Q}(\sqrt{d}) \to \iota(\mathbb{Q})(\sqrt{d})$는 환 동형사상이고, 유리수 $x$, $y$에 대하여 실수 $x + y\sqrt{d}$를 복소수 $x + y\sqrt{d}$로 보낸다. 특히 $\iota(\mathbb{Q})(\sqrt{d})$의 원소는 모두 실수인 복소수이다.
4. (허이차 수체) $d < 0$이라 하자. 유리수 $x$, $y$에 대하여 $x + y\sqrt{d}$는 복소수 $(x, y\sqrt{-d})$이다. 곧 $\operatorname{Re}(x + y\sqrt{d}) = x$이고 $\operatorname{Im}(x + y\sqrt{d}) = y\sqrt{-d}$이다. 따라서 $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$가 실수인 복소수인 것은 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다.
5. ($d = -1$) $\sqrt{-1} = i$이고, $\iota(\mathbb{Q})(\sqrt{-1}) = \{x + yi : x, y \in \mathbb{Q}\}$이다.
:::

:::english
Real arithmetic, order, and the square root $\sqrt{a}$ of a real number $a \ge 0$, rational numbers and $\mathbb{Q}$, complex numbers with $\operatorname{Re}$, $\operatorname{Im}$, $i$, the field $\mathbb{C}$, the map $\iota : \mathbb{R} \to \mathbb{C}$, real complex numbers and the convention for writing real numbers in place of complex numbers, the complex conjugate $\overline{z}$, $\iota(\mathbb{Q})$ with the ring isomorphism $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$ and $g^{\iota}$ for $g \in \mathbb{Q}[X]$, subfields, extension fields and degrees $[E : F]$, algebraic elements and minimal polynomials, $F(\alpha)$, and squarefree integers are as in the respective entries.

**Reading convention.** Following (3) of the entry on the complex field, a rational number $x$ written in place of a complex number means $\iota(x)$. For example, for rational $x$, $y$ and a complex number $z$, $x + yz$ means $\iota(x) + \iota(y)z$.

**Setting.** $d$ is a squarefree integer other than $1$.

**$\sqrt{d}$.** The complex number $\sqrt{d}$ is defined as follows.

- If $d > 0$, then $\sqrt{d}$ is the complex number $\iota(\sqrt{d})$ obtained from the real number $\sqrt{d}$. This agrees with the convention in (3) of the entry on the complex field.
- If $d < 0$, then $-d$ is a natural number and $\sqrt{d} = \iota(\sqrt{-d})\, i$. By (4) of the entry on the complex field this is the complex number $(0, \sqrt{-d})$.

The square-root symbol $\sqrt{d}$ for a number that is not $\ge 0$ is used only in this way, for negative squarefree integers $d \ne 1$.

**Definition.** By (1)(iii) below, $\sqrt{d}$ is algebraic over $\iota(\mathbb{Q})$. The subfield
$$
\iota(\mathbb{Q})(\sqrt{d})
$$
of $\mathbb{C}$ given by (1) of the entry on simple algebraic extensions with $E = \mathbb{C}$, $F = \iota(\mathbb{Q})$, $\alpha = \sqrt{d}$ is called the **quadratic number field** of $d$. It is called a **real quadratic field** if $d > 0$ and an **imaginary quadratic field** if $d < 0$.

The following hold.

1. ($\sqrt{d}$)
   - (i) $(\sqrt{d})^2 = d$ and $-\sqrt{d} \ne \sqrt{d}$. For a complex number $z$, $z^2 = d$ exactly when $z = \sqrt{d}$ or $z = -\sqrt{d}$.
   - (ii) $\sqrt{d} \notin \iota(\mathbb{Q})$. If $d < 0$, then $\operatorname{Re} \sqrt{d} = 0$ and $\operatorname{Im} \sqrt{d} = \sqrt{-d} > 0$; $\sqrt{d}$ is not a real complex number, and $\overline{\sqrt{d}} = -\sqrt{d}$.
   - (iii) For $X^2 - d \in \mathbb{Q}[X]$, the polynomial $(X^2 - d)^{\iota} = X^2 - \iota(d)$ is irreducible over $\iota(\mathbb{Q})$ and is the minimal polynomial of $\sqrt{d}$ over $\iota(\mathbb{Q})$. Hence $\sqrt{d}$ is algebraic over $\iota(\mathbb{Q})$ of degree $2$.
2. (Form of elements)
   $$
   \begin{aligned}
   &\iota(\mathbb{Q})(\sqrt{d}) \\
   &\quad = \{x + y\sqrt{d} : x, y \in \mathbb{Q}\},
   \end{aligned}
   $$
   and for each $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$ there is exactly one pair of rational numbers $x$, $y$ with $\alpha = x + y\sqrt{d}$. Moreover $\alpha \in \iota(\mathbb{Q})$ exactly when $y = 0$. The field $\iota(\mathbb{Q})(\sqrt{d})$ is the smallest subfield of $\mathbb{C}$ containing $\sqrt{d}$; it is a finite extension of $\iota(\mathbb{Q})$ with $[\iota(\mathbb{Q})(\sqrt{d}) : \iota(\mathbb{Q})] = 2$, and $1$, $\sqrt{d}$ is a basis over $\iota(\mathbb{Q})$. For rational $x$, $y$, $u$, $v$,
   $$
   \begin{aligned}
   &(x + y\sqrt{d}) + (u + v\sqrt{d}) \\
   &\quad = (x + u) + (y + v)\sqrt{d}, \\
   &(x + y\sqrt{d})(u + v\sqrt{d}) \\
   &\quad = (xu + dyv) + (xv + yu)\sqrt{d},
   \end{aligned}
   $$
   and $-(x + y\sqrt{d}) = (-x) + (-y)\sqrt{d}$.
3. (Real quadratic fields) Let $d > 0$. Then the field $\mathbb{Q}(\sqrt{d})$ of the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals is defined, and
   $$
   \iota(\mathbb{Q})(\sqrt{d}) = \iota\bigl(\mathbb{Q}(\sqrt{d})\bigr).
   $$
   The map $\mathbb{Q}(\sqrt{d}) \to \iota(\mathbb{Q})(\sqrt{d})$ with value $\iota(\beta)$ at $\beta$ is a ring isomorphism, and for rational $x$, $y$ it sends the real number $x + y\sqrt{d}$ to the complex number $x + y\sqrt{d}$. In particular every element of $\iota(\mathbb{Q})(\sqrt{d})$ is a real complex number.
4. (Imaginary quadratic fields) Let $d < 0$. For rational $x$, $y$, the number $x + y\sqrt{d}$ is the complex number $(x, y\sqrt{-d})$; that is, $\operatorname{Re}(x + y\sqrt{d}) = x$ and $\operatorname{Im}(x + y\sqrt{d}) = y\sqrt{-d}$. Hence $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$ is a real complex number exactly when $\alpha \in \iota(\mathbb{Q})$.
5. ($d = -1$) $\sqrt{-1} = i$, and $\iota(\mathbb{Q})(\sqrt{-1}) = \{x + yi : x, y \in \mathbb{Q}\}$.
:::

## 직관

이차 수체는 유리수에 $d$의 제곱근 하나를 더해 만든 가장 작은 체입니다. 자에 눈금 $1$ 하나만 있던 것을 $1$과 $\sqrt{d}$ 두 눈금으로 늘린 것처럼, 모든 원소가 $x + y\sqrt{d}$로 두 좌표를 갖습니다. 비유가 정확히 맞아떨어지는 곳은 (2)의 "기저 $1$, $\sqrt{d}$"와 "꼴이 하나뿐이다"입니다.

$d$가 음수이면 실수 안에서는 제곱근이 없으므로 복소수에서 고릅니다. 제곱하여 $d$가 되는 복소수는 $\pm\sqrt{-d}\,i$ 둘이고, 허수부가 양수인 쪽을 $\sqrt{d}$라 부르기로 정했습니다. 어느 쪽을 골라도 체 $\iota(\mathbb{Q})(\sqrt{d})$는 같습니다($-\sqrt{d}$도 이 체에 있으므로).

유리수를 실수로, 실수를 $\iota$로 복소수로 옮기는 것은 앞 강의들의 약속입니다. $d > 0$이면 (3)에 의해 정수론 3에서 다룬 실수 속의 $\mathbb{Q}(\sqrt{d})$를 그대로 복소수로 옮긴 것이어서, 그 강의의 결과를 $\iota$를 거쳐 쓸 수 있습니다.

## 증명

:::idea
$\sqrt{d}$의 제곱이 $\iota(d) \in \iota(\mathbb{Q})$이고 $\sqrt{d} \notin \iota(\mathbb{Q})$임을 보이면, 차수가 $2$인 확대의 항목과 단순 대수적 확대의 항목이 나머지를 모두 준다.
:::

:::hint
$\sqrt{d} \notin \iota(\mathbb{Q})$는 $d > 0$이면 $\sqrt{d}$가 무리수라는 것에서, $d < 0$이면 허수부에서 나온다.
:::

:::hint
$d > 0$일 때 (3)은 단순 대수적 확대의 (5)를 단사인 환 준동형 $\iota : \mathbb{R} \to \mathbb{C}$에 쓰면 된다.
:::

:::proof
**쓰는 사실.** [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}$는 체이고, (2)에 의해 $\iota$는 단사인 환 준동형이며 $\operatorname{Re}\iota(x) = x$, $\operatorname{Im}\iota(x) = 0$, $\operatorname{Re}(\iota(x)z) = x\operatorname{Re} z$, $\operatorname{Im}(\iota(x)z) = x\operatorname{Im} z$이다. [[complex-number|복소수]]의 덧셈의 정의에 의해 실수부와 허수부는 덧셈을 지킨다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)에 의해 $\iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이고 $\mathbb{C}$의 모든 부분체에 포함되며, $\iota_{\mathbb{Q}}$는 환 동형사상이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Z} \subseteq \mathbb{Q}$이므로 $\iota(d) \in \iota(\mathbb{Q})$이다.

**(1)** (i) $d > 0$이면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 실수로서 $\sqrt{d}\sqrt{d} = d$이므로 $(\sqrt{d})^2 = \iota(\sqrt{d})\iota(\sqrt{d}) = \iota(\sqrt{d}\sqrt{d}) = \iota(d)$이다. $d < 0$이면 같은 이유로 $\sqrt{-d}\sqrt{-d} = -d$이고, $\mathbb{C}$가 가환이며 복소수체의 (5)에 의해 $ii = -1$이므로
$$
\begin{aligned}
(\sqrt{d})^2 &= \iota(\sqrt{-d})^2\, ii \\
&= \iota(-d)\cdot(-1) = \iota(d)
\end{aligned}
$$
이다. 나머지는 (ii)에서 $\sqrt{d} \notin \iota(\mathbb{Q})$를 보인 뒤 [[degree-two-extension|차수가 2인 확대]]를 $K = \iota(\mathbb{Q})$, $\beta = \sqrt{d}$에 써서 얻는다. $\beta^2 = \iota(d) \in K$이고 $\beta \notin K$이므로, 그 항목의 (2)의 (ii)에 의해 $\beta \ne -\beta$이고, (3)에 의해 $X^2 - \beta^2 = X^2 - \iota(d)$의 $\mathbb{C}$ 안의 근 전체의 집합은 $\{\beta, -\beta\}$이다. 복소수 $z$가 이 다항식의 근인 것은 정확히 $z^2 - \iota(d) = 0$, 곧 $z^2 = d$일 때이다([[evaluation-homomorphism|대입 준동형]]의 (1)).

(ii) $d > 0$이라 하자. [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (2)에 의해 $d$는 제곱수가 아닌 자연수이므로 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 실수 $\sqrt{d}$는 무리수이다. 어떤 유리수 $q$에 대하여 $\iota(\sqrt{d}) = \iota(q)$라면 $\iota$가 단사이므로 $\sqrt{d} = q$가 유리수가 되어 모순이다. 따라서 $\sqrt{d} \notin \iota(\mathbb{Q})$이다.

$d < 0$이라 하자. 복소수체의 (4)에 의해 $\sqrt{d} = 0 + \sqrt{-d}\, i$는 복소수 $(0, \sqrt{-d})$이므로 $\operatorname{Re}\sqrt{d} = 0$, $\operatorname{Im}\sqrt{d} = \sqrt{-d}$이다. $-d$는 자연수이므로 $0 < -d$이고 제곱근의 존재의 (1)에 의해 $0 < \sqrt{-d}$이다. 유리수 $q$에 대하여 $\operatorname{Im}\iota(q) = 0 \ne \operatorname{Im}\sqrt{d}$이므로 $\sqrt{d} \notin \iota(\mathbb{Q})$이고, 허수부가 $0$이 아니므로 $\sqrt{d}$는 실수인 복소수가 아니다. [[complex-conjugate|켤레복소수]]의 정의에 의해 $\overline{\sqrt{d}} = (0, -\sqrt{-d})$이고, 복소수체의 (1)에 의해 이것은 $-(0, \sqrt{-d}) = -\sqrt{d}$이다.

(iii) [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (i)에 의해 $(X^2 - d)^{\iota}$의 계수는 $X^2 - d$의 계수를 $\iota$로 옮긴 것이므로 $(X^2 - d)^{\iota} = X^2 - \iota(d) = X^2 - \beta^2$이다. 차수가 2인 확대의 (2)의 (ii)에 의해 이것은 $K$ 위에서 기약이고 $\beta$의 $K$ 위의 최소다항식이며, $[K(\beta) : K] = 2$이다. 따라서 $\beta$는 $K$ 위에서 대수적이고 그 차수는 최소다항식의 차수 $2$이다.

**(2)** [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (ii)를 최소다항식의 차수가 $2$인 경우에 쓰면, $\iota(\mathbb{Q})(\sqrt{d})$의 모든 원소는 $a_0 + a_1\sqrt{d}$($a_0, a_1 \in \iota(\mathbb{Q})$)로 쓰이고 $a_0$, $a_1$은 정확히 하나로 정해진다. $\iota_{\mathbb{Q}}$가 전단사이므로 $a_0 = \iota(x)$, $a_1 = \iota(y)$인 유리수 $x$, $y$가 하나씩 있고, 거꾸로 유리수 $x$, $y$는 $a_0$, $a_1$을 정한다. 따라서 원소마다 $x + y\sqrt{d}$로 쓰는 유리수 $x$, $y$는 정확히 하나씩이다. 거꾸로 유리수 $x$, $y$에 대하여 $\iota(x)$, $\iota(y)$, $\sqrt{d}$가 부분체 $\iota(\mathbb{Q})(\sqrt{d})$에 있으므로 [[subfield|부분체]]의 (1)에 의해 $x + y\sqrt{d}$도 그 안에 있다. 그래서 두 집합은 같다.

$y = 0$이면 $\alpha = \iota(x) \in \iota(\mathbb{Q})$이다. 거꾸로 $\alpha = \iota(q)$($q \in \mathbb{Q}$)이면 $\alpha = q + 0\sqrt{d}$이고, 꼴이 하나뿐이므로 $y = 0$이다.

단순 대수적 확대의 (1)에 의해 $\iota(\mathbb{Q})(\sqrt{d})$는 $\iota(\mathbb{Q})$와 $\sqrt{d}$를 포함하는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이다. $\mathbb{C}$의 모든 부분체는 $\iota(\mathbb{Q})$를 포함하므로, 이것은 $\sqrt{d}$를 포함하는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이다. 같은 항목의 (3)의 (iii)에 의해 $1$, $\sqrt{d}$는 $\iota(\mathbb{Q})$ 위의 기저이고 $[\iota(\mathbb{Q})(\sqrt{d}) : \iota(\mathbb{Q})] = 2$이다.

덧셈의 식은 $\mathbb{C}$의 계산 법칙과 $\iota(x) + \iota(u) = \iota(x + u)$, $\iota(y)\sqrt{d} + \iota(v)\sqrt{d} = \iota(y + v)\sqrt{d}$에서 나온다. 곱셈은 (1)의 (i)의 $(\sqrt{d})^2 = \iota(d)$로
$$
\begin{aligned}
&(\iota(x) + \iota(y)\sqrt{d})(\iota(u) + \iota(v)\sqrt{d}) \\
&= \iota(xu) + \iota(xv)\sqrt{d} \\
&\quad + \iota(yu)\sqrt{d} + \iota(yv)\iota(d) \\
&= \iota(xu + dyv) + \iota(xv + yu)\sqrt{d}
\end{aligned}
$$
이다. 덧셈의 식에서 $(x + y\sqrt{d}) + ((-x) + (-y)\sqrt{d}) = 0 + 0\sqrt{d} = 0$이므로 $-(x + y\sqrt{d}) = (-x) + (-y)\sqrt{d}$이다.

**(3)** $d > 0$이면 제곱 인수가 없는 정수의 (2)에 의해 $d$는 제곱수가 아닌 자연수이므로 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 설정이 성립하고, 그 체 $\mathbb{Q}(\sqrt{d})$는 단순 대수적 확대의 (1)에서 $E = \mathbb{R}$, $F = \mathbb{Q}$, $\alpha = \sqrt{d}$로 둔 체이다. 단순 대수적 확대의 (5)를 단사인 환 준동형 $\tau = \iota : \mathbb{R} \to \mathbb{C}$에 쓰면
$$
\iota\bigl(\mathbb{Q}(\sqrt{d})\bigr) = \iota(\mathbb{Q})\bigl(\iota(\sqrt{d})\bigr) = \iota(\mathbb{Q})(\sqrt{d})
$$
이다. $\iota$를 체 $\mathbb{Q}(\sqrt{d})$로 제한한 함수는 $1$을 $1$로 보내는 단사인 환 준동형이므로 [[extension-field|확대체]]의 (3)의 (iii)에 의해 공역을 그 상 $\iota(\mathbb{Q}(\sqrt{d})) = \iota(\mathbb{Q})(\sqrt{d})$로 둔 함수는 환 동형사상이다. 유리수 $x$, $y$에 대하여 $\iota(x + y\sqrt{d}) = \iota(x) + \iota(y)\iota(\sqrt{d})$이고, 이것은 복소수 $x + y\sqrt{d}$이다. 원소가 모두 $\iota(\mathbb{R})$에 있으므로 실수인 복소수이다.

**(4)** 유리수 $x$, $y$에 대하여 복소수체의 (2)의 (ii)와 (1)의 (ii)에서 구한 $\sqrt{d} = (0, \sqrt{-d})$에 의해 $\operatorname{Re}(\iota(y)\sqrt{d}) = y \cdot 0 = 0$, $\operatorname{Im}(\iota(y)\sqrt{d}) = y\sqrt{-d}$이고, 실수부와 허수부가 덧셈을 지키므로 $\operatorname{Re}(x + y\sqrt{d}) = x$, $\operatorname{Im}(x + y\sqrt{d}) = 0 + y\sqrt{-d} = y\sqrt{-d}$이다. $\alpha = x + y\sqrt{d}$가 실수인 복소수인 것은 정확히 $y\sqrt{-d} = 0$일 때이고, $\sqrt{-d} \ne 0$이므로 정확히 $y = 0$일 때이며, (2)에 의해 정확히 $\alpha \in \iota(\mathbb{Q})$일 때이다.

**(5)** $d = -1$은 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (iii)에 의해 $1$이 아닌 제곱 인수가 없는 정수이다. $1 \cdot 1 = 1$이고 $0 \le 1$이므로 제곱근의 존재의 (1)의 유일성에 의해 $\sqrt{1} = 1$이고, $\sqrt{-1} = \iota(1)i = i$이다. (2)에 의해 $\iota(\mathbb{Q})(\sqrt{-1}) = \{x + yi : x, y \in \mathbb{Q}\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −2 에서의 계산]
$\sqrt{-2} = \iota(\sqrt{2})\,i$이고 $(\sqrt{-2})^2 = -2$입니다. (2)의 곱셈 식으로
$$
\begin{aligned}
(1 + \sqrt{-2})^2 &= (1 + (-2)) \\
&\quad + (1 + 1)\sqrt{-2} \\
&= -1 + 2\sqrt{-2}
\end{aligned}
$$
이고, (4)에 의해 이 수는 복소수 $(-1, 2\sqrt{2})$입니다.
:::

:::example[d = 2 는 실수 속의 체를 옮긴 것]
$d = 2$이면 (3)에 의해 $\iota(\mathbb{Q})(\sqrt{2})$는 실수의 체 $\mathbb{Q}(\sqrt{2})$를 $\iota$로 옮긴 것입니다. 실수로서 $(3 + \sqrt{2})(3 - \sqrt{2}) = 7$이므로 복소수로서도 $(3 + \sqrt{2})(3 - \sqrt{2}) = 7$입니다.
:::

:::counterexample[두 음수에서는 √a√b = √(ab) 가 깨진다]
$0$ 이상인 실수에서는 $\sqrt{a}\sqrt{b} = \sqrt{ab}$이지만([[square-root-exists|제곱근의 존재]]의 (2)), 이 항목의 $\sqrt{d}$에서는 두 수가 모두 음수일 때 성립하지 않을 수 있습니다. $d = -2$, $e = -3$이면
$$
\sqrt{-2}\,\sqrt{-3} = \iota(\sqrt{2})\iota(\sqrt{3})\, ii = -\iota(\sqrt{6})
$$
이고, $(-2)(-3) = 6$의 $\sqrt{6} = \iota(\sqrt{6})$과 부호가 다릅니다. 그래서 $\sqrt{d}$를 계산할 때는 정의 $\sqrt{d} = \iota(\sqrt{-d})\, i$로 되돌아갑니다.
:::

:::counterexample[제곱 인수가 있는 −4 에는 이 정의를 쓰지 않는다]
$-4$는 $2^2$으로 나누어떨어지므로 이 항목의 $d$가 아니고, $\sqrt{-4}$라는 기호도 정하지 않았습니다. 제곱하여 $-4$가 되는 복소수 $2i$를 $\iota(\mathbb{Q})$에 붙이면 $2i = 2\sqrt{-1}$이므로 $\iota(\mathbb{Q})(2i) = \iota(\mathbb{Q})(\sqrt{-1})$이 되어, $d = -1$의 체와 같습니다. $d$를 제곱 인수가 없는 정수로 제한하면 이런 겹침이 없어진다는 것을 이 단원의 뒤 항목에서 증명합니다.
:::

## 확인 질문

:::check[$(\sqrt{-3})^3$을 $x + y\sqrt{-3}$ 꼴로 쓰면?]
$(\sqrt{-3})^2 = -3$이므로 $(\sqrt{-3})^3 = -3\sqrt{-3} = 0 + (-3)\sqrt{-3}$입니다. 곧 $x = 0$, $y = -3$입니다.
:::

:::check[$2 - 3\sqrt{-7}$의 실수부와 허수부는?]
(4)에 의해 실수부는 $2$, 허수부는 $-3\sqrt{7}$입니다. $\sqrt{-7}$의 허수부가 $\sqrt{7}$이기 때문입니다.
:::

---
title: 작도할 수 있는 수의 예
title_en: Examples of Constructible Numbers
aliases: [복이차방정식의 근의 작도, 작도할 수 있는 수의 계산]
kind: proposition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "ι(√2/(√3 − 1)) = ι((√6 + √2)/2), 1 + √3 i 의 두 제곱근 ±(√6 + √2 i)/2, 계수가 작도할 수 있는 점인 복이차방정식의 근은 작도할 수 있는 점이다. z⁴ − 2z² − 1 = 0 의 네 근을 예로 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, field, complex-number, complex-field, simple-algebraic-extension, degree-two-extension, quadratic-tower, constructible-point, constructible-point-examples, constructible-coordinates, constructible-numbers-form-a-field, square-roots-of-constructible-points, constructible-iff-in-a-quadratic-tower]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.37, Lemma 21.39 (p.271); 21.5절 Exercises, 연습문제 2(a) (p.275); 23.5절 Exercises, 연습문제 4, 5 (p.308)"
    checked: original
    note: "출처 Theorem 21.37(p.271)은 작도할 수 있는 수가 사칙연산에 닫혀 있다는 것, Lemma 21.39(p.271)는 제곱근에 닫혀 있다는 것이다. 이 항목의 (1)–(3)은 그 둘을 이 사이트의 '작도할 수 있는 점은 체를 이룬다' 와 '작도할 수 있는 점의 제곱근' 으로 써서 구체적인 수에 적용한 것이다. (1)의 √6 = √2·√3 은 연습문제 2(a)(p.275)의 체 Q(√3, √6) 와 같은 수를 쓴다. (3)의 복이차식 z⁴ − 2z² − 1 은 23.5절 연습문제 4(d), 4(i), 5(b), 5(c)(p.308)의 x⁴ − x² − 6, x⁴ − 3x² − 10, x⁴ − 8x² + 15, x⁴ − 2x² − 15 와 같은 꼴(x² 에 대한 이차식)이고, 출처는 그 다항식들의 갈루아 군과 원시원을 묻는다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Example 5.3.2 (p.78)"
    checked: original
    note: "출처 Example 5.3.2(p.78)는 √(√2 + √3) 을 품는 ℚ 의 'iterated quadratic extension' 을 근호를 차례로 붙여 만든다. 이 항목의 (2)에서 (√6 + √2 i)/2 를 품는 이차 탑을 근호 ι(√2), ι(√3), i 로 만드는 것과 (3)의 ι(√(1 + √2)) 처럼 제곱근 안에 제곱근이 든 수를 다루는 것은 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이며, 제곱근 $\sqrt{x}$는 $0 \le x$인 실수에만 쓰는 [[square-root-exists|제곱근의 존재]]의 것이다. 이차 탑은 [[quadratic-tower|이차 탑]]의 것이다.

1. (실수의 식) $\sqrt{3} - 1 \ne 0$이고
   $$
   \frac{\sqrt{2}}{\sqrt{3} - 1} = \frac{\sqrt{6} + \sqrt{2}}{2}
   $$
   이며, $\iota\bigl(\tfrac{\sqrt{6} + \sqrt{2}}{2}\bigr) \in \operatorname{Con}$이다.
2. (복소수의 제곱근) $w = \tfrac{\sqrt{6}}{2} + \tfrac{\sqrt{2}}{2}\, i$로 두면 $w^2 = 1 + \sqrt{3}\, i$이고, $u^2 = 1 + \sqrt{3}\, i$인 복소수 $u$는 정확히 $w$와 $-w$이며, 둘 다 $\operatorname{Con}$의 원소이다. $w$는 근호가 $\iota(\sqrt{2})$, $\iota(\sqrt{3})$, $i$인 $\iota(\mathbb{Q})$의 길이 $3$인 이차 탑의 꼭대기에 든다.
3. (복이차방정식) $a, b, c \in \operatorname{Con}$이고 $a \ne 0$이며 복소수 $z$가 $az^4 + bz^2 + c = 0$을 만족하면 $z \in \operatorname{Con}$이다. 예컨대 $z^4 - 2z^2 - 1 = 0$인 복소수 $z$는 정확히
   $$
   \begin{gathered}
   \pm\iota\bigl(\sqrt{1 + \sqrt{2}}\bigr), \\
   \pm\iota\bigl(\sqrt{\sqrt{2} - 1}\bigr)\, i
   \end{gathered}
   $$
   의 네 수이고, 이것들은 모두 $\operatorname{Con}$의 원소이다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", the map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field", and the square root $\sqrt{x}$, used only for real $x \ge 0$, is as in "Existence of Square Roots". Quadratic towers are as in "Quadratic Towers".

1. (A real expression) $\sqrt{3} - 1 \ne 0$,
   $$
   \frac{\sqrt{2}}{\sqrt{3} - 1} = \frac{\sqrt{6} + \sqrt{2}}{2},
   $$
   and $\iota\bigl(\tfrac{\sqrt{6} + \sqrt{2}}{2}\bigr) \in \operatorname{Con}$.
2. (Square roots of a complex number) Let $w = \tfrac{\sqrt{6}}{2} + \tfrac{\sqrt{2}}{2}\, i$. Then $w^2 = 1 + \sqrt{3}\, i$, the complex numbers $u$ with $u^2 = 1 + \sqrt{3}\, i$ are exactly $w$ and $-w$, and both belong to $\operatorname{Con}$. The number $w$ lies in the top of a quadratic tower of $\iota(\mathbb{Q})$ of length $3$ with radicals $\iota(\sqrt{2})$, $\iota(\sqrt{3})$, $i$.
3. (Biquadratic equations) If $a, b, c \in \operatorname{Con}$, $a \ne 0$, and a complex number $z$ satisfies $az^4 + bz^2 + c = 0$, then $z \in \operatorname{Con}$. For example, the complex numbers $z$ with $z^4 - 2z^2 - 1 = 0$ are exactly the four numbers
   $$
   \begin{gathered}
   \pm\iota\bigl(\sqrt{1 + \sqrt{2}}\bigr), \\
   \pm\iota\bigl(\sqrt{\sqrt{2} - 1}\bigr)\, i,
   \end{gathered}
   $$
   and they all belong to $\operatorname{Con}$.
:::

## 직관

이 단원의 정리들은 작도할 수 있는 점이 사칙연산과 제곱근에 닫혀 있다고 말합니다. 그러면 어떤 수가 작도할 수 있는지는 그 수를 유리수에서 사칙연산과 제곱근으로 쓸 수 있는지로 판단할 수 있고, 작도 열을 실제로 늘어놓을 필요가 없습니다. 이 항목은 그 판단을 세 가지 꼴의 수에 해 봅니다.

(1)은 분모에 근호가 있는 실수, (2)는 복소수의 제곱근, (3)은 $z^2$에 대한 이차방정식으로 바꿀 수 있는 사차방정식입니다. (3)에서는 근의 공식을 두 번 쓰고, 그때마다 제곱근 하나가 들어갑니다.

## 증명

:::idea
(1)은 분모의 유리화와 체의 연산이다. (2)는 직접 제곱해 보고 제곱근 항목의 (2)를 쓴다. (3)은 $u = z^2$으로 두어 이차방정식의 근 항목을 두 번 쓴다.
:::

:::proof
"체의 (n)"은 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (n), "제곱근의 (n)"은 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (n)이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로, $\sqrt{a}\sqrt{b} = \sqrt{ab}$와 $\sqrt{a}\sqrt{a} = a$는 [[square-root-exists|제곱근의 존재]]의 (1), (2)로 한다.

**1.** $1 < 3$이므로 제곱근의 존재의 (2)에 의해 $1 = \sqrt{1} < \sqrt{3}$이고, 따라서 $\sqrt{3} - 1 \ne 0$이다. $(\sqrt{3} - 1)(\sqrt{3} + 1) = 3 - 1 = 2$이므로
$$
\begin{aligned}
\frac{\sqrt{2}}{\sqrt{3} - 1} &= \frac{\sqrt{2}(\sqrt{3} + 1)}{2} \\
&= \frac{\sqrt{6} + \sqrt{2}}{2}
\end{aligned}
$$
이다. [[constructible-point-examples|작도할 수 있는 점의 예]]의 (2), (3)에 의해 $\iota(\sqrt{3})$, $\iota(\sqrt{2})$는 $\operatorname{Con}$의 원소이고, 체의 (2)에 의해 $\iota(1) \in \operatorname{Con}$이다. 체의 (4)에 의해 $\{x \in \mathbb{R} : \iota(x) \in \operatorname{Con}\}$은 체 $\mathbb{R}$의 부분체이므로, $\sqrt{2}$, $\sqrt{3}$, $1$을 품는 이 부분체는 $\sqrt{2}/(\sqrt{3} - 1)$도 품는다. 곧 $\iota\bigl(\tfrac{\sqrt{6} + \sqrt{2}}{2}\bigr) \in \operatorname{Con}$이다.

**2.** [[complex-field|복소수체]]의 (4)와 복소수의 곱셈([[complex-number|복소수]])에 의해 $w^2$의 실수부는 $\tfrac{6}{4} - \tfrac{2}{4} = 1$이고 허수부는 $2 \cdot \tfrac{\sqrt{6}\sqrt{2}}{4} = \tfrac{\sqrt{12}}{2} = \tfrac{2\sqrt{3}}{2} = \sqrt{3}$이다($\sqrt{12} = \sqrt{4}\sqrt{3} = 2\sqrt{3}$). 따라서 $w^2 = 1 + \sqrt{3}\, i$이다. $u^2 = w^2$이면 체 $\mathbb{C}$에서 $(u - w)(u + w) = u^2 - w^2 = 0$이다. $u \ne w$이면 $u - w$의 역원을 곱해 $u + w = 0$이므로, $u = w$이거나 $u = -w$이다([[field|가역원과 체]]). 거꾸로 $(-w)^2 = w^2$이다.

체의 (1), (2), (3)에 의해 $1 + \iota(\sqrt{3})\, i \in \operatorname{Con}$이고, 제곱근의 (2)에 의해 $w$와 $-w$는 $\operatorname{Con}$의 원소이다.

탑은 다음과 같다. $F = \iota(\mathbb{Q})$로 두자. $\iota(\sqrt{2})^2 = \iota(2)$, $\iota(\sqrt{3})^2 = \iota(3)$, $i^2 = -1$은 모두 $F$의 원소이다. [[degree-two-extension|차수가 2인 확대]]의 (2)와 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F_1 = F(\iota(\sqrt{2}))$, $F_2 = F_1(\iota(\sqrt{3}))$, $F_3 = F_2(i)$가 차례로 정해지고 $F \subseteq F_1 \subseteq F_2$이므로, 이 열은 $F$의 길이 $3$인 이차 탑이다([[quadratic-tower|이차 탑]]의 정의). 꼭대기 $F_3$은 체이고 $\iota(\sqrt{2})$, $\iota(\sqrt{3})$, $i$, $\iota(\tfrac{1}{2})$를 품으므로
$$
w = \iota(\tfrac{1}{2})\bigl(\iota(\sqrt{2})\,\iota(\sqrt{3}) + \iota(\sqrt{2})\, i\bigr)
$$
를 품는다.

**3.** $u = z^2$으로 두면 $au^2 + bu + c = 0$이다. [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (3)에 의해 $u \in \operatorname{Con}$이고, $z^2 = u$이므로 제곱근의 (2)에 의해 $z \in \operatorname{Con}$이다.

예에서는 $a = 1$, $b = -2$, $c = -1$이다. $u = z^2$은 $u^2 - 2u - 1 = 0$을 만족하므로, [[degree-two-extension|차수가 2인 확대]]의 (4)에 의해 $\delta = 2u - 2$로 두면 $\delta^2 = 4 + 4 = 8$이다. $\iota(2\sqrt{2})^2 = 8$이므로 (2)와 같은 논법으로 $\delta = \pm\iota(2\sqrt{2})$이고, $u = (\delta + 2)/2 = 1 \pm \sqrt{2}$이다.

- $u = 1 + \sqrt{2}$이면 $0 < 1 + \sqrt{2}$이므로 $s = \sqrt{1 + \sqrt{2}}$가 정해지고 $\iota(s)^2 = u$이다. (2)와 같은 논법으로 $z = \pm\iota(s)$이다.
- $u = 1 - \sqrt{2}$이면 $1 < 2$이므로 $1 < \sqrt{2}$이고 $0 < \sqrt{2} - 1$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (i)). $t = \sqrt{\sqrt{2} - 1}$로 두면 $(\iota(t)\, i)^2 = \iota(t^2)\, i^2 = -(\sqrt{2} - 1) = u$이고, 같은 논법으로 $z = \pm\iota(t)\, i$이다.

거꾸로 네 수는 각각 $z^2 = 1 + \sqrt{2}$이거나 $z^2 = 1 - \sqrt{2}$이고, 그때 $z^4 - 2z^2 - 1 = (z^2)^2 - 2z^2 - 1 = 0$이다($(1 \pm \sqrt{2})^2 = 3 \pm 2\sqrt{2}$). 계수 $1$, $-2$, $-1$은 체의 (2)에 의해 $\operatorname{Con}$의 원소이므로, 앞 문단에 의해 네 수는 모두 $\operatorname{Con}$의 원소이다.
:::

## 확인 질문

:::check[(1)의 수 $\tfrac{\sqrt{6} + \sqrt{2}}{2}$의 제곱은 무엇인가?]
$\bigl(\tfrac{\sqrt{6} + \sqrt{2}}{2}\bigr)^2 = \tfrac{6 + 2\sqrt{12} + 2}{4} = \tfrac{8 + 4\sqrt{3}}{4} = 2 + \sqrt{3}$입니다. 이 수는 $0$보다 크므로 $\tfrac{\sqrt{6} + \sqrt{2}}{2} = \sqrt{2 + \sqrt{3}}$이고, $\iota(\sqrt{2 + \sqrt{3}}) \in \operatorname{Con}$은 $\iota(2 + \sqrt{3}) \in \operatorname{Con}$에 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)을 써서도 얻습니다.
:::

:::check[(2)의 $w$에서 $|w|$와 $w^4$는 무엇인가?]
$|w|^2 = \tfrac{6}{4} + \tfrac{2}{4} = 2$이므로 $|w| = \sqrt{2}$입니다. $w^4 = (1 + \sqrt{3}\, i)^2 = 1 - 3 + 2\sqrt{3}\, i = -2 + 2\sqrt{3}\, i$입니다. 둘 다 $\operatorname{Con}$의 원소입니다.
:::

:::check[(3)에서 $a = 0$이면 무엇이 달라지는가?]
$a = 0$이면 방정식은 $bz^2 + c = 0$입니다. $b \ne 0$이면 $z^2 = -c/b \in \operatorname{Con}$이므로 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (2)로 여전히 $z \in \operatorname{Con}$입니다. $b = 0$이고 $c \ne 0$이면 근이 없습니다. $b = c = 0$이면 모든 복소수가 방정식을 만족하므로 결론이 성립하지 않습니다. 예컨대 $w^3 = 2$인 $w$는 $\operatorname{Con}$의 원소가 아닙니다([[constructible-iff-in-a-quadratic-tower|작도 가능성과 이차 탑]]의 반례). 그래서 (3)은 $a \ne 0$을 가정합니다.
:::

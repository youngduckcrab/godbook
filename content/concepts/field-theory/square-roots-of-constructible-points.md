---
title: 작도할 수 있는 점의 제곱근
title_en: Square Roots of Constructible Points
aliases: [제곱근의 작도, 작도할 수 있는 수의 제곱근, construction of square roots]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "0 이상인 실수 x 에서 ι(x) 가 작도할 수 있는 점이면 ι(√x) 도 그렇고, 작도할 수 있는 점의 복소수 제곱근은 모두 작도할 수 있는 점이다. 따라서 계수가 작도할 수 있는 점인 이차방정식의 근도 작도할 수 있는 점이다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, subfield, complex-number, complex-field, modulus-of-complex-number, degree-two-extension, square-root-of-a-complex-number-formula, lines-and-circles-through-points, constructible-point, basic-constructions, conjugation-closed-subfield, constructible-coordinates, constructible-numbers-form-a-field]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Lemma 21.39 와 그 증명 (p.271), Figure 21.40 (p.272)"
    checked: original
    note: "출처 Lemma 21.39(p.271)는 'If α is a constructible number, then √α is a constructible number' 이고 α 가 0 이상이라는 가정을 적지 않는다. 출처의 작도할 수 있는 수는 길이 |α| 로 정의한 실수이므로 −1 도 그런 수인데(p.271), −1 의 제곱근은 실수가 아니다. 이 항목의 (1)은 0 이상인 실수에서만 진술하고, 음수를 포함한 복소수의 제곱근은 (2)가 다룬다. 출처의 증명은 Figure 21.40(p.272)의 삼각형 ABD, BCD, ABC 가 닮았다는 것에서 '1/x = x/α, or x² = α' 를 읽는 한 줄이다. 그림은 AC 를 지름으로 하는 반원과, 그 위의 점 B 를 그리고, A, D, C 는 한 직선 위에 AD = 1, DC = α 로 놓이며 BD = x 는 D 에서 AC 에 수직이다. 이 항목의 (1)의 증명은 같은 배치를 −1, 0, ι(x) 와 허수축으로 놓고, 지름이 −1 과 ι(x) 를 잇는 선분인 원과 허수축의 교점을 원의 방정식으로 직접 계산한다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 (p.82)"
    checked: original
    note: "출처 Digression 5.3.14(p.82)는 Stewart 의 책을 들어, 0 과 1 에서 작도할 수 있는 ℂ 의 점 전체가 'the smallest subfield of C closed under taking square roots' 라고 증명 없이 적는다. 이 항목의 (2)가 그 가운데 '제곱근에 닫혀 있다' 는 부분이고, 가장 작다는 부분은 '작도 가능성과 이차 탑' 의 (3)이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 제곱근 $\sqrt{x}$는 $0 \le x$인 실수에만 쓰는 [[square-root-exists|제곱근의 존재]]의 것이다. 부분체는 [[subfield|부분체]]의 것이고, 켤레에 닫혀 있다는 것은 [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 것이다.

1. (실수의 제곱근) $x$가 실수이고 $0 \le x$이며 $\iota(x) \in \operatorname{Con}$이면 $\iota(\sqrt{x}) \in \operatorname{Con}$이다.
2. (복소수의 제곱근) $z \in \operatorname{Con}$이고 복소수 $w$가 $w^2 = z$를 만족하면 $w \in \operatorname{Con}$이다. 따라서 $\operatorname{Con}$은 켤레에 닫힌 $\mathbb{C}$의 부분체이고, "$x \in \operatorname{Con}$이고 $w^2 = x$인 모든 복소수 $w$가 $\operatorname{Con}$에 든다"를 만족한다.
3. (이차방정식) $a, b, c \in \operatorname{Con}$이고 $a \ne 0$이며 복소수 $z$가 $az^2 + bz + c = 0$을 만족하면 $z \in \operatorname{Con}$이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". The map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field", and the square root $\sqrt{x}$, used only for real $x \ge 0$, is as in "Existence of Square Roots". Subfields are as in "Subfields", and being closed under conjugation is as in "Conjugation-Closed Subfields".

1. (Square roots of reals) If $x$ is a real number with $0 \le x$ and $\iota(x) \in \operatorname{Con}$, then $\iota(\sqrt{x}) \in \operatorname{Con}$.
2. (Square roots of complex numbers) If $z \in \operatorname{Con}$ and a complex number $w$ satisfies $w^2 = z$, then $w \in \operatorname{Con}$. Hence $\operatorname{Con}$ is a subfield of $\mathbb{C}$ closed under conjugation that satisfies "every complex number $w$ with $x \in \operatorname{Con}$ and $w^2 = x$ belongs to $\operatorname{Con}$".
3. (Quadratic equations) If $a, b, c \in \operatorname{Con}$, $a \ne 0$, and a complex number $z$ satisfies $az^2 + bz + c = 0$, then $z \in \operatorname{Con}$.
:::

## 직관

길이 $x$의 제곱근을 그리는 고전적인 방법은 반원입니다. 길이 $1$과 길이 $x$인 두 선분을 한 직선 위에 이어 놓고, 전체를 지름으로 하는 원을 그린 뒤, 두 선분이 만나는 점에서 수직선을 세우면 그 수직선이 원과 만나는 높이가 $\sqrt{x}$입니다. 이 항목은 그 그림을 $-1$, $0$, $\iota(x)$에 놓고, 높이가 $\sqrt{x}$라는 것을 원의 방정식으로 직접 계산합니다.

복소수의 제곱근은 [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]으로 실수의 제곱근과 사칙연산, $i$로 쓰입니다. 그 공식에 들어가는 것은 실수부, 허수부, 절댓값과 $0$ 이상인 실수의 제곱근이므로, (1)과 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]를 합치면 $\operatorname{Con}$이 모든 제곱근에 닫혀 있다는 것이 나옵니다.

(3)은 이차방정식의 근의 공식입니다. 근은 판별식의 제곱근 하나와 사칙연산으로 쓰이므로, 계수가 작도할 수 있는 점이면 근도 작도할 수 있는 점입니다.

## 증명

:::idea
(1)은 중심이 $\iota((x - 1)/2)$이고 $\iota(x)$를 지나는 원과 허수축이 $\iota(\sqrt{x})\, i$에서 만난다는 것을 계산한다. (2)는 제곱근 공식의 판정에 $K = \operatorname{Con}$을 넣는다. (3)은 판별식으로 근을 쓴 식에 (2)를 쓴다.
:::

:::hint
$x \ge 0$이면 $(x - 1)/2 \ne x$이므로 원을 그을 수 있다. $\iota(\sqrt{x})\, i$에서 중심까지의 거리의 제곱을 계산해 반지름의 제곱 $((x + 1)/2)^2$과 비교한다.
:::

:::hint
(2)의 판정은 [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (3)이다. 그 가정이 $\operatorname{Con}$에서 모두 성립하는지 본다.
:::

:::proof
직선과 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, 그 (4)에 의해 직선과 원은 서로 다르다. "기본 작도의 (n)"은 [[basic-constructions|기본 작도]]의 (n), "체의 (n)"은 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (n)이다.

**1.** $x$가 실수이고 $0 \le x$이며 $\iota(x) \in \operatorname{Con}$이라 하자. $s = \sqrt{x}$로 두면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 \le s$이고 $s^2 = x$이다.

$-1 \in \operatorname{Con}$이므로(기본 작도의 (1)) 기본 작도의 (2)에 의해 $h = (\iota(x) + (-1))/2 = \iota\bigl(\tfrac{x - 1}{2}\bigr)$은 $\operatorname{Con}$의 원소이다([[complex-field|복소수체]]의 (2)). $\iota(x) - h = \iota\bigl(\tfrac{x + 1}{2}\bigr)$이다. $0 \le x$이고 $0 < 1$이므로 $0 < x + 1$이고, 따라서 $0 < \tfrac{x + 1}{2}$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (2)의 (iv), (8)). 따라서 $\iota(x) \ne h$이고, $\mathcal{O}$를 중심이 $h$이고 $\iota(x)$를 지나는 원이라 할 수 있다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해
$$
|\iota(x) - h|^2 = \Bigl(\tfrac{x + 1}{2}\Bigr)^2
$$
이다. 기본 작도의 (5)에 의해 $i \in \operatorname{Con}$이고 $0 \ne i$이므로, $\ell$을 $0$, $i$를 지나는 직선이라 하자.

$v = \iota(s)\, i$로 두자. $v = 0 + \iota(s)(i - 0)$이므로 $v$는 $\ell$ 위에 있다. $v - h$의 실수부는 $-\tfrac{x - 1}{2}$, 허수부는 $s$이므로([[complex-field|복소수체]]의 (1), (2)의 (ii), (4)) 절댓값의 (1)에 의해
$$
\begin{aligned}
|v - h|^2 &= \tfrac{(x - 1)^2}{4} + s^2 \\
&= \tfrac{x^2 - 2x + 1 + 4x}{4} = \Bigl(\tfrac{x + 1}{2}\Bigr)^2
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]). 따라서 $|v - h|^2 = |\iota(x) - h|^2$이고, 두 절댓값은 절댓값의 (1)에 의해 $0$ 이상이므로 실수의 순서의 성질의 (7)의 (iv)에 의해 $|v - h| = |\iota(x) - h|$이다. 곧 $v$는 $\mathcal{O}$ 위에 있다.

$\ell$과 $\mathcal{O}$는 $\{0, i, h, \iota(x)\}$로 그은 직선과 원이고 서로 다르므로, $v$는 $\{0, i, h, \iota(x)\}$에서 바로 작도할 수 있는 점이다. 네 점이 모두 $\operatorname{Con}$의 원소이므로 [[constructible-point|작도할 수 있는 점]]의 (4)의 (iii)에 의해 $v = \iota(s)\, i \in \operatorname{Con}$이다. [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (3)에 의해 $\iota(s) = \iota(\sqrt{x}) \in \operatorname{Con}$이다.

**2.** $K = \operatorname{Con}$으로 두고 [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (3)의 가정을 확인한다. 체의 (1)에 의해 $K$는 $\mathbb{C}$의 부분체이고, 체의 (3)에 의해 $i \in K$이며 $z \in K$이면 $\overline{z} \in K$이다. 곧 제곱근 공식의 (2)의 가정이 성립한다. 또 (1)에 의해 $0 \le x$이고 $\iota(x) \in K$인 모든 실수 $x$에서 $\iota(\sqrt{x}) \in K$이다. 따라서 제곱근 공식의 (3)에 의해 모든 $z \in K$에서 $u^2 = z$인 모든 복소수 $u$가 $K$에 든다. 특히 $z \in \operatorname{Con}$이고 $w^2 = z$이면 $w \in \operatorname{Con}$이다. 나머지 문장은 체의 (1), (3)과 방금 보인 것을 합친 것이다.

**3.** 체의 (1)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이므로, [[degree-two-extension|차수가 2인 확대]]의 (4)를 $K = \operatorname{Con}$에 쓸 수 있다. $\delta = 2az + b$로 두면 $\delta^2 = b^2 - 4ac$이고 $z = (\delta - b)/(2a)$이다. 체의 (1)과 (2)에 의해 $b^2 - 4ac \in \operatorname{Con}$이므로 (2)에 의해 $\delta \in \operatorname{Con}$이다. $a \ne 0$이고 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(2) \ne 0$이므로, 체 $\mathbb{C}$에서 $2a \ne 0$이고([[complex-field|복소수체]]의 (1)), 체의 (1)과 (2)에 의해 $z = (\delta - b)(2a)^{-1} \in \operatorname{Con}$이다.
:::

## 예시와 반례

:::example[$1 + i$의 제곱근]
$z = 1 + i$는 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1), (3)에 의해 $\operatorname{Con}$의 원소이고, $|z| = \sqrt{2}$입니다. [[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]의 (1)을 $a = b = 1$, $s = 1$로 쓰면
$$
w = \sqrt{\tfrac{\sqrt{2} + 1}{2}} + \sqrt{\tfrac{\sqrt{2} - 1}{2}}\, i
$$
이고 $w^2 = z$입니다. 실제로 실수부는 $\tfrac{\sqrt{2} + 1}{2} - \tfrac{\sqrt{2} - 1}{2} = 1$이고, 허수부는 $2\sqrt{\tfrac{(\sqrt{2} + 1)(\sqrt{2} - 1)}{4}} = 2\sqrt{\tfrac{1}{4}} = 1$입니다. (2)에 의해 $w$와 $-w$는 $\operatorname{Con}$의 원소입니다. 증명을 따라가면, $\iota(\sqrt{2})$에서 (1)을 두 번 써서 $\iota\bigl(\sqrt{(\sqrt{2} + 1)/2}\bigr)$과 $\iota\bigl(\sqrt{(\sqrt{2} - 1)/2}\bigr)$을 얻고, 체 연산으로 $w$를 얻습니다.
:::

:::counterexample[실수 $-1$의 제곱근]
$\iota(-1) = -1$은 $\operatorname{Con}$의 원소이지만 (1)은 이 경우를 말하지 않습니다. 실수 $t$의 제곱은 $0$ 이상이고 $-1 < 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (3)의 (ii)) $t^2 = -1$인 실수 $t$는 없고, 실수의 제곱근으로는 $\sqrt{-1}$이 정의되지 않습니다. $w^2 = -1$인 복소수는 [[complex-field|복소수체]]의 (5)에 의해 $i$와 $-i$이고, 이것들은 실수인 복소수가 아닙니다. (2)는 이 둘이 $\operatorname{Con}$의 원소라고 말합니다. 실수의 제곱근만 다루는 (1)에 $0 \le x$라는 가정이 필요한 까닭이 이것입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $x = 0$이면 원 $\mathcal{O}$와 직선 $\ell$은 몇 점에서 만나는가?]
한 점 $0$에서만 만납니다. 이때 $h = -\tfrac{1}{2}$이고 반지름은 $\tfrac{1}{2}$입니다. $\ell$의 점은 실수 $t$에 대하여 $\iota(t)\, i$이고, 그것이 $\mathcal{O}$ 위에 있으면 $\tfrac{1}{4} + t^2 = \tfrac{1}{4}$이므로 $t^2 = 0$, 곧 $t = 0$입니다. 증명의 $v = \iota(\sqrt{0})\, i = 0$이 그 점이고, 두 선이 한 점에서만 만나도 그 점은 바로 작도할 수 있는 점이므로 증명은 그대로 성립합니다.
:::

:::check[$z^2 + z + (1 + i) = 0$의 두 근을 (3)의 증명의 식으로 구하면 무엇인가?]
$a = 1$, $b = 1$, $c = 1 + i$이므로 $\delta^2 = 1 - 4(1 + i) = -3 - 4i$입니다. $(1 - 2i)^2 = 1 - 4i + 4i^2 = -3 - 4i$이므로 $\delta = 1 - 2i$ 또는 $\delta = -(1 - 2i)$입니다. $z = (\delta - 1)/2$에 넣으면 $z = -i$ 또는 $z = -1 + i$입니다. 실제로 $(-i)^2 + (-i) + 1 + i = -1 + 1 = 0$이고, $(-1 + i)^2 + (-1 + i) + 1 + i = -2i - 1 + i + 1 + i = 0$입니다. 두 근 모두 $\operatorname{Con}$의 원소입니다.
:::

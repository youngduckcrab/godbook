---
title: 복소수의 제곱근 공식
title_en: Formula for Square Roots of Complex Numbers
aliases: [복소수의 제곱근을 실수의 제곱근으로, 제곱근에 닫힌 부분체의 판정, 켤레에 닫힌 부분체와 실수의 제곱근, square root of a complex number in terms of real square roots, square roots in subfields of C]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "모든 복소수 z = a + bi 에 대하여 w = √((|z| + a)/2) + s√((|z| − a)/2)·i(b ≥ 0 이면 s = 1, b < 0 이면 s = −1)이면 w² = z 이고 z 의 제곱근은 정확히 w, −w 이다. 따라서 i 를 원소로 갖고 켤레에 닫힌 ℂ 의 부분체 K 가 0 이상인 실수의 제곱근에 닫혀 있으면 K 는 모든 원소의 제곱근을 품는다."
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, ring, field, subfield, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-arithmetic-examples, rational-and-irrational-numbers, splitting-fields-in-complex-numbers, simple-algebraic-extension]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Lemma 21.39 와 그 증명 (p.271), Theorem 21.37 의 증명 (p.271)"
    checked: original
    note: "출처 Lemma 21.39(p.271)는 'If α is a constructible number, then √α is a constructible number' 이고, 증명은 실수 α 에 대한 닮은 삼각형의 비례식 한 줄이다. 21.3절은 평면을 ℝ² 로, 작도할 수 있는 수를 실수로 다루며 복소수의 제곱근은 다루지 않는다. 이 항목의 (3)은 실수의 제곱근에 닫혀 있다는 것과 사칙연산, 켤레로부터 복소수의 제곱근에 닫혀 있다는 것을 얻는 단계이다. 출처 Theorem 21.37 의 증명(p.271)은 실수 α, β 의 곱과 몫을 닮은 삼각형으로 작도한다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 (p.82)"
    checked: original
    note: "출처 Digression 5.3.14(p.82)는 Stewart 의 방법을 소개하며 평면을 ℂ 로 보면 0 과 1 에서 작도할 수 있는 점 전체가 ℂ 의 부분체이고 'the smallest subfield of C closed under taking square roots' 라고 진술만 한다. 이 항목의 (3)은 그런 부분체에서 '복소수의 제곱근에 닫혀 있다' 를 '0 이상인 실수의 제곱근에 닫혀 있다' 로 바꾸어 확인하는 판정이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]], 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 제곱근 $\sqrt{x}$는 $0 \le x$인 실수에만 쓰는 [[square-root-exists|제곱근의 존재]]의 것이다. 부분체는 [[subfield|부분체]]의 것이다.

1. (공식) $z$가 복소수이고 $a = \operatorname{Re} z$, $b = \operatorname{Im} z$라 하자. 그러면 $0 \le |z| + a$이고 $0 \le |z| - a$이다. $0 \le b$이면 $s = 1$, $b < 0$이면 $s = -1$로 두고
   $$
   w = \sqrt{\tfrac{|z| + a}{2}} + s \sqrt{\tfrac{|z| - a}{2}}\, i
   $$
   라 하면 $w^2 = z$이고, $u^2 = z$인 복소수 $u$는 정확히 $w$와 $-w$이다. $z \ne 0$이면 $w \ne -w$이고, $z = 0$이면 $w = 0$이다.
2. (켤레에 닫힌 부분체) $K$가 $\mathbb{C}$의 부분체이고 $i \in K$이며, $z \in K$이면 $\overline{z} \in K$라 하자. 그러면 모든 $z \in K$에서 $\iota(\operatorname{Re} z)$, $\iota(\operatorname{Im} z)$, $\iota(|z|^2)$는 $K$의 원소이다.
3. (제곱근에 닫혀 있다는 것의 판정) $K$가 (2)의 가정을 만족하고, 또 $0 \le x$이고 $\iota(x) \in K$인 모든 실수 $x$에서 $\iota(\sqrt{x}) \in K$라 하자. 그러면 모든 $z \in K$에서 $\iota(|z|) \in K$이고 (1)의 $w$는 $K$의 원소이며, $u^2 = z$인 모든 복소수 $u$가 $K$에 든다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in "Complex Numbers"; the operations of $\mathbb{C}$, the map $\iota$ and the convention of writing real numbers in complex positions are as in "The Field of Complex Numbers"; $\overline{z}$ is as in "Complex Conjugate" and $|z|$ as in "Modulus of a Complex Number". The square root $\sqrt{x}$ is the one of "Existence of Square Roots", used only for real $x \ge 0$. Subfields are as in "Subfield".

1. (Formula) Let $z$ be a complex number, $a = \operatorname{Re} z$ and $b = \operatorname{Im} z$. Then $0 \le |z| + a$ and $0 \le |z| - a$. Put $s = 1$ if $0 \le b$ and $s = -1$ if $b < 0$, and
   $$
   w = \sqrt{\tfrac{|z| + a}{2}} + s \sqrt{\tfrac{|z| - a}{2}}\, i.
   $$
   Then $w^2 = z$, and the complex numbers $u$ with $u^2 = z$ are exactly $w$ and $-w$. If $z \ne 0$ then $w \ne -w$, and if $z = 0$ then $w = 0$.
2. (Subfields closed under conjugation) Let $K$ be a subfield of $\mathbb{C}$ with $i \in K$ such that $z \in K$ implies $\overline{z} \in K$. Then for every $z \in K$, the numbers $\iota(\operatorname{Re} z)$, $\iota(\operatorname{Im} z)$ and $\iota(|z|^2)$ belong to $K$.
3. (A test for closure under square roots) Let $K$ satisfy the hypotheses of (2), and suppose moreover that $\iota(\sqrt{x}) \in K$ for every real $x \ge 0$ with $\iota(x) \in K$. Then for every $z \in K$, $\iota(|z|) \in K$, the number $w$ of (1) lies in $K$, and every complex number $u$ with $u^2 = z$ lies in $K$.
:::

## 직관

복소수의 제곱근을 구하는 데에는 실수의 제곱근과 사칙연산만 있으면 됩니다. $w = x + yi$를 제곱하면 실수부가 $x^2 - y^2$, 허수부가 $2xy$이므로, $x^2 - y^2 = a$와 $x^2 + y^2 = |z|$를 풀면 $x^2 = (|z| + a)/2$, $y^2 = (|z| - a)/2$입니다. 남은 것은 $2xy = b$가 되도록 $y$의 부호를 $b$의 부호에 맞추는 일이고, 그것이 $s$입니다((1)). 이 공식은 [[complex-arithmetic-examples|복소수의 계산 예]]의 (3)에서 $0$이 아닌 복소수에 대해 이미 보였고, 이 항목은 $z = 0$까지 한꺼번에 진술합니다.

(3)은 이 공식을 부분체에 쓴 것입니다. $\mathbb{C}$의 부분체 $K$가 켤레에 닫혀 있고 $i$를 품으면 $K$의 원소의 실수부와 허수부도 $K$에 들어 있습니다((2)). 그러면 $K$가 "$K$에 드는 $0$ 이상인 실수의 제곱근"만 품고 있어도 공식의 모든 재료가 $K$ 안에 있으므로, $K$는 모든 원소의 제곱근을 품습니다. 그래서 $i$를 품고 켤레에 닫힌 부분체가 제곱근에 닫혀 있는지 따질 때는 $0$ 이상인 실수의 제곱근만 보면 됩니다. $i$를 품는다는 가정이 없으면 그렇지 않을 수 있습니다. $\iota(\mathbb{R})$는 켤레에 닫혀 있고 그 원소 가운데 $0$ 이상인 실수의 제곱근을 모두 품지만, $-1$의 제곱근 $\pm i$를 품지 않습니다.

## 증명

:::idea
(1)은 $z \ne 0$이면 복소수의 계산 예의 (3)의 (ii)이고, $z = 0$이면 공식이 $0$을 준다. (2)는 실수부와 허수부를 $z$와 $\overline{z}$로 나타낸 식이다. (3)은 $|z| = \sqrt{|z|^2}$에서 시작해 공식의 재료를 하나씩 $K$ 안에서 만든다.
:::

:::hint
(3)에서 $|z|$는 $0$ 이상이고 $|z| \cdot |z| = |z|^2$이므로, [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $|z| = \sqrt{|z|^2}$입니다.
:::

:::proof
**1.** $z \ne 0$이면 [[complex-arithmetic-examples|복소수의 계산 예]]의 (3)의 (ii)를 그 항목의 $w$를 $z$로, $z_0$을 $w$로 바꿔 쓴 것이 정확히 (1)이다($a$, $b$, $s$는 같다).

$z = 0$이라 하자. $a = b = 0$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|z| = 0$이므로 $|z| + a = |z| - a = 0$이고, $0 \le b$이므로 $s = 1$이다. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{0}$은 $tt = 0$인 $0$ 이상의 실수 $t$로서 하나뿐인데 $t = 0$이 그런 수이므로 $\sqrt{0} = 0$이다. 따라서 $w = 0 + 0i = 0$이고 $w^2 = 0 = z$이다. 복소수의 계산 예의 (3)의 (i)에 의해 $u^2 = 0$인 복소수 $u$는 $0$뿐이고, $w = -w = 0$이므로 그것은 정확히 $w$와 $-w$이다.

**2.** $z \in K$이면 가정에 의해 $\overline{z} \in K$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(2) \in K$이고 $\iota(2) \ne 0$이며, $i \in K$이고 $i \ne 0$이다. [[complex-conjugate|켤레복소수]]의 (3)에 의해 $z + \overline{z} = \iota(2)\,\iota(\operatorname{Re} z)$이고 $z - \overline{z} = \iota(2)\,\iota(\operatorname{Im} z)\, i$이므로
$$
\begin{aligned}
\iota(\operatorname{Re} z) &= (z + \overline{z})\,\iota(2)^{-1}, \\
\iota(\operatorname{Im} z) &= (z - \overline{z})\,\bigl(\iota(2)\, i\bigr)^{-1}
\end{aligned}
$$
이다. 오른쪽은 $K$의 원소들의 합, 차, 곱, 역원이므로 [[subfield|부분체]]의 (1)에 의해 $K$의 원소이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\iota(|z|^2) = z\overline{z} \in K$이다.

**3.** $z \in K$라 하고 $a = \operatorname{Re} z$, $b = \operatorname{Im} z$라 하자. (2)에 의해 $\iota(a)$, $\iota(b)$, $\iota(|z|^2) \in K$이다.

$|z|^2$은 $0$ 이상인 실수이므로 가정에 의해 $\iota(\sqrt{|z|^2}) \in K$이다. 복소수의 절댓값의 (1)에 의해 $0 \le |z|$이고 $|z| \cdot |z| = |z|^2$이므로, 제곱근의 존재의 (1)(유일성)에 의해 $\sqrt{|z|^2} = |z|$이다. 따라서 $\iota(|z|) \in K$이다.

(1)에 의해 $p = (|z| + a)/2$와 $q = (|z| - a)/2$는 $0$ 이상인 실수이다. [[complex-field|복소수체]]의 (2)의 (i)에 의해
$$
\begin{aligned}
\iota(p) &= \bigl(\iota(|z|) + \iota(a)\bigr)\,\iota(2)^{-1}, \\
\iota(q) &= \bigl(\iota(|z|) - \iota(a)\bigr)\,\iota(2)^{-1}
\end{aligned}
$$
이므로 $\iota(p)$, $\iota(q) \in K$이고, 가정에 의해 $\iota(\sqrt{p})$, $\iota(\sqrt{q}) \in K$이다. $\iota(s)$는 $1$이거나 $-1$이므로 $K$의 원소이다. 복소수체의 (3)의 약속대로 읽으면
$$
w = \iota(\sqrt{p}) + \iota(s)\,\iota(\sqrt{q})\, i
$$
이고, 이것은 $K$의 원소들의 합과 곱이므로 $w \in K$이다. 따라서 $-w \in K$이고, (1)에 의해 $u^2 = z$인 복소수 $u$는 $w$이거나 $-w$이므로 $K$에 든다.
:::

## 예시와 반례

:::example[$-3 + 4i$의 제곱근]
$z = -3 + 4i$이면 $a = -3$, $b = 4$이고 $|z| = \sqrt{9 + 16} = 5$입니다. $b \ge 0$이므로 $s = 1$이고
$$
w = \sqrt{\tfrac{5 - 3}{2}} + \sqrt{\tfrac{5 + 3}{2}}\, i = 1 + 2i
$$
입니다. 실제로 $(1 + 2i)^2 = 1 + 4i + 4i^2 = -3 + 4i$이고, (1)에 의해 $z$의 제곱근은 $1 + 2i$와 $-1 - 2i$뿐입니다.
:::

:::counterexample[$\iota(\mathbb{Q})(i)$는 제곱근에 닫혀 있지 않다]
$K = \iota(\mathbb{Q})(i)$는 $i$를 원소로 갖고 켤레에 닫혀 있습니다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (ii)에 의해 $K$의 원소는 $c_0, c_1 \in \iota(\mathbb{Q})$로 $c_0 + c_1 i$의 꼴이고, 그 켤레 $c_0 - c_1 i$도 $K$에 들기 때문입니다. 그러나 (3)의 둘째 가정은 성립하지 않습니다. $\iota(2) \in K$이지만, $\iota(\sqrt{2}) = c_0 + c_1 i$라면 허수부에서 $c_1 = 0$이고 $\sqrt{2}$가 유리수가 되어 [[square-root-exists|제곱근의 존재]]의 (3)에 어긋나므로 $\iota(\sqrt{2}) \notin K$입니다. 실제로 $z = i \in K$에 (1)을 쓰면 $w = \sqrt{1/2} + \sqrt{1/2}\, i$입니다. $w \in K$라면 (2)에 의해 $\iota(\sqrt{1/2}) = \iota(\operatorname{Re} w) \in K$이고, $t = 2\sqrt{1/2}$는 $0$ 이상이며 $tt = 4 \cdot \tfrac{1}{2} = 2$이므로 제곱근의 존재의 (1)에 의해 $t = \sqrt{2}$, 곧 $\iota(\sqrt{2}) = \iota(2)\,\iota(\sqrt{1/2}) \in K$가 되어 어긋납니다. 따라서 $w \notin K$입니다. 켤레와 $i$만으로는 제곱근에 닫히지 않고, 실수의 제곱근이 필요합니다.
:::

## 확인 질문

:::check[$z = -4$에 (1)을 쓰면 $w$는 무엇인가?]
$a = -4$, $b = 0$, $|z| = 4$이고 $s = 1$이므로 $w = \sqrt{0} + \sqrt{4}\, i = 2i$입니다. $(2i)^2 = -4$이고, 제곱근은 $2i$와 $-2i$입니다.
:::

:::check[(2)에서 $i \in K$라는 가정은 어디에 쓰이는가?]
$\iota(\operatorname{Im} z)$를 $(z - \overline{z})$를 $\iota(2)\, i$로 나누어 얻을 때 쓰입니다. 실수부 $\iota(\operatorname{Re} z) = (z + \overline{z})/\iota(2)$와 $\iota(|z|^2) = z\overline{z}$는 켤레에 닫혀 있다는 것만으로 $K$에 듭니다.
:::

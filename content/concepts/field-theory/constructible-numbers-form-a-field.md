---
title: 작도할 수 있는 점은 체를 이룬다
title_en: The Constructible Points Form a Field
aliases: [작도할 수 있는 수의 체, 작도 가능한 수의 체, field of constructible numbers]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "작도할 수 있는 점 전체 Con 은 ℂ 의 부분체이고 켤레에 닫혀 있으며 ι(ℚ) 를 포함한다. 실수 x 가운데 ι(x) 가 작도할 수 있는 점인 것 전체는 ℝ 의 부분체이다. 곱과 역수는 교점의 좌표를 직접 풀어 작도한다."
requires: [real-number-arithmetic, square-root-exists, field, subfield, complex-number, complex-field, splitting-fields-in-complex-numbers, lines-and-circles-through-points, constructible-point, conjugation-closed-subfield, basic-constructions, constructible-point-examples, constructible-coordinates]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.37 과 그 증명, Figure 21.38 (p.271); 21.5절 Exercises, 연습문제 1(c), 2(a) (p.275), 19 (p.276)"
    checked: original
    note: "출처 Theorem 21.37(p.271)은 작도할 수 있는 실수 전체가 ℝ 의 부분체라고 진술한다. 이 항목의 (4)가 그것이다. 출처의 증명은 α, β 가 양수이고 α > β 인 경우만 다루고, 'It is quite obvious how to construct α + β and α − β' 라고만 적으며, 곱 αβ 는 β > 1 일 때 닮은 삼각형의 그림 Figure 21.38 의 비례식 α/1 = x/β 로 얻고 'A similar construction can be made if β < 1' 이라고 적는다. 몫 α/β 는 'We will leave it as an exercise' 라고 적고 그것이 연습문제 19(p.276) 'Prove that if α and β are constructible numbers such that β ≠ 0, then so is α/β' 이다. 이 항목은 닮은 삼각형을 쓰지 않고, 증명 첫머리의 곱과 역수의 작도에서 평행한 직선이 실수축과 만나는 점의 좌표를 직접 풀며, 부호와 크기로 경우를 나누지 않는다. 증명 첫머리의 곱의 작도는 Figure 21.38 과 같은 발상(한 직선에 평행한 직선을 그어 비례로 곱을 얻는다)이다. 합과 차는 '기본 작도' 의 (3)이다. 확인 질문 '$\\iota(\\sqrt{2}) + \\iota(\\sqrt{3})\\, i$의 역수는 $\\operatorname{Con}$의 원소인가? 그 실수부는 무엇인가?' 의 수는 연습문제 21.5.1(c)(p.275)의 √3 + √2 i 와 실수부·허수부가 바뀐 꼴이고(출처는 최소다항식을 묻는다), 예 '실수의 곱 $\\iota(\\sqrt{2})\\,\\iota(\\sqrt{3})$' 의 √6 = √2·√3 은 연습문제 21.5.2(a)(p.275)의 체 Q(√3, √6) 와 같은 수를 쓴다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 (p.82)"
    checked: original
    note: "출처 Digression 5.3.14(p.82)는 Stewart 의 책을 들어, 평면을 ℂ 로 보면 0 과 1 에서 작도할 수 있는 점 전체가 ℂ 의 부분체라고 증명 없이 적는다. 이 항목의 (1)이 그 진술이다. 출처는 Stewart 가 그것을 Q_py, 'the ‘Pythagorean closure’ of Q' 라 부른다고 적고, 이 사이트는 기호 Con 을 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 부분체는 [[subfield|부분체]], 켤레에 닫혀 있다는 것은 [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 것이다. 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 체 $\mathbb{R}$는 [[field|가역원과 체]]의 (4)의 것이다.

1. (부분체) $\operatorname{Con}$은 $\mathbb{C}$의 부분체이다. 곧 $a, b \in \operatorname{Con}$이면 $a - b$와 $ab$가 $\operatorname{Con}$의 원소이고, $a \ne 0$이면 $a^{-1}$이 $\operatorname{Con}$의 원소이며, $1 \in \operatorname{Con}$이다.
2. (유리수) $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$이다.
3. (켤레) $\operatorname{Con}$은 켤레에 닫혀 있다. 또 $i \in \operatorname{Con}$이다.
4. (작도할 수 있는 실수) $\iota(x) \in \operatorname{Con}$인 실수 $x$ 전체의 집합은 체 $\mathbb{R}$의 부분체이다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". Subfields are as in "Subfields", and being closed under conjugation is as in "Conjugation-Closed Subfields". The map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field", and the field $\mathbb{R}$ is that of (4) in "Units and Fields".

1. (Subfield) $\operatorname{Con}$ is a subfield of $\mathbb{C}$. That is, if $a, b \in \operatorname{Con}$, then $a - b$ and $ab$ belong to $\operatorname{Con}$, and if $a \ne 0$, then $a^{-1}$ belongs to $\operatorname{Con}$; also $1 \in \operatorname{Con}$.
2. (Rationals) $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$.
3. (Conjugation) $\operatorname{Con}$ is closed under complex conjugation. Also $i \in \operatorname{Con}$.
4. (Constructible reals) The set of real numbers $x$ with $\iota(x) \in \operatorname{Con}$ is a subfield of the field $\mathbb{R}$.
:::

## 직관

합과 차는 평행사변형으로 얻었으니, 남은 것은 곱과 나눗셈입니다. 자와 컴퍼스로 곱을 얻는 고전적인 방법은 평행선입니다. 한 직선과 그것에 평행한 직선이 두 직선을 같은 비율로 자르므로, 길이 $1$과 길이 $y$의 비를 다른 자리로 옮기면 길이 $x$가 길이 $xy$가 됩니다.

이 항목은 그 평행선의 교점을 좌표로 직접 풉니다. 실수 $x$, $y$에 대하여 $y\, i$를 지나고 방향이 $x - i$인 직선은 $y\, i + s(x - i) = sx + (y - s)\, i$ 꼴의 점들이므로, 실수축과 만나는 것은 $s = y$일 때이고 그 점이 $xy$입니다. 역수도 같은 식으로 $i$를 지나고 방향이 $1 - y\, i$인 직선이 실수축과 만나는 점 $1/y$로 얻습니다.

복소수의 곱과 역수는 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (1)로 실수부와 허수부의 계산에 돌립니다. $(a + bi)(c + di) = (ac - bd) + (ad + bc)\, i$이므로 좌표의 곱과 합만 있으면 됩니다.

## 증명

:::idea
먼저 실수 $x$, $y$에 대하여 $\iota(x), \iota(y) \in \operatorname{Con}$이면 $\iota(xy)$와 ($y \ne 0$일 때) $\iota(y^{-1})$이 작도할 수 있는 점 넷으로 그은 두 직선의 교점임을 보인다. 그다음 복소수의 곱과 역수를 실수부와 허수부의 곱, 합, 역수로 쓰고 좌표의 판정으로 돌아온다.
:::

:::hint
$\iota(xy)$는 $0$, $1$을 지나는 직선과, $\iota(y)\, i$와 $\iota(y)\, i + \iota(x) - i$를 지나는 직선의 교점이다.
:::

:::hint
복소수 $z \ne 0$의 역수는 [[complex-field|복소수체]]의 (1)에 의해 실수부와 허수부를 $N = (\operatorname{Re} z)^2 + (\operatorname{Im} z)^2$로 나눈 꼴이다.
:::

:::proof
직선은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이다. "기본 작도의 (n)"은 [[basic-constructions|기본 작도]]의 (n), "좌표의 (n)"은 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (n)이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 실수 $x$, $y$에서 $\iota(x + y) = \iota(x) + \iota(y)$, $\iota(xy) = \iota(x)\iota(y)$, $\iota(x - y) = \iota(x) - \iota(y)$이고, $y \ne 0$이면 $\iota(y^{-1}) = \iota(y)^{-1}$이다. 또 복소수체의 (2)의 (iii)에 의해 실수인 복소수는 $\iota(t)$ 꼴이고, $\operatorname{Im} i = 1 \ne 0$이므로 $i$는 실수인 복소수가 아니다. $\ell$을 $0$, $1$을 지나는 직선이라 하자. $\ell$의 점은 정확히 $\iota(t) = 0 + \iota(t)(1 - 0)$ 꼴의 복소수, 곧 실수인 복소수이다.

**실수의 곱.** $x$, $y$가 실수이고 $\iota(x), \iota(y) \in \operatorname{Con}$이라 하자. 좌표의 (3)에 의해 $p = \iota(y)\, i \in \operatorname{Con}$이고, 기본 작도의 (5)에 의해 $i \in \operatorname{Con}$이며, 기본 작도의 (3)을 두 번 쓰면 $q = p + (\iota(x) - i) \in \operatorname{Con}$이다. $q - p = \iota(x) - i$의 허수부는 $-1$이므로 $p \ne q$이다. $\ell_1$을 $p$, $q$를 지나는 직선이라 하면
$$
\begin{aligned}
p + \iota(y)(q - p) &= \iota(y)\, i + \iota(y)\iota(x) \\
&\quad - \iota(y)\, i \\
&= \iota(xy)
\end{aligned}
$$
이므로 $\iota(xy)$는 $\ell_1$ 위에 있고, 실수인 복소수이므로 $\ell$ 위에도 있다. $p$와 $q$의 허수부는 각각 $y$와 $y - 1$이고 둘 다 $0$일 수는 없으므로, $p$와 $q$ 가운데 하나는 실수인 복소수가 아니어서 $\ell$ 위에 있지 않다. 따라서 $\ell_1 \ne \ell$이고, $\iota(xy)$는 $\{0, 1, p, q\}$에서 바로 작도할 수 있는 점이다. [[constructible-point|작도할 수 있는 점]]의 (4)의 (iii)에 의해 $\iota(xy) \in \operatorname{Con}$이다.

**실수의 역수.** $y$가 실수이고 $y \ne 0$이며 $\iota(y) \in \operatorname{Con}$이라 하자. 좌표의 (3)에 의해 $\iota(y)\, i \in \operatorname{Con}$이고, 기본 작도의 (3)을 두 번 쓰면 $u = i + (1 - \iota(y)\, i) \in \operatorname{Con}$이다. $u - i = 1 - \iota(y)\, i$의 실수부는 $1$이므로 $u \ne i$이다. $\ell_2$를 $i$, $u$를 지나는 직선이라 하면
$$
\begin{aligned}
i + \iota(y^{-1})(u - i) &= i + \iota(y^{-1}) \\
&\quad - \iota(y^{-1}y)\, i \\
&= i + \iota(y^{-1}) - i \\
&= \iota(y^{-1})
\end{aligned}
$$
이므로 $\iota(y^{-1})$은 $\ell_2$ 위에 있고, 실수인 복소수이므로 $\ell$ 위에도 있다. $i$는 $\ell_2$ 위에 있고 $\ell$ 위에 있지 않으므로 $\ell_2 \ne \ell$이다. 따라서 $\iota(y^{-1})$은 $\{0, 1, i, u\}$에서 바로 작도할 수 있는 점이고, 작도할 수 있는 점의 (4)의 (iii)에 의해 $\iota(y^{-1}) \in \operatorname{Con}$이다.

**1.** [[subfield|부분체]]의 (1)의 판정을 쓴다. $1 \in \operatorname{Con}$은 작도할 수 있는 점의 (4)의 (i)이고, $a, b \in \operatorname{Con}$이면 $a - b \in \operatorname{Con}$은 기본 작도의 (3)이다.

곱을 보인다. $a, b \in \operatorname{Con}$이라 하고 $a_1 = \operatorname{Re} a$, $a_2 = \operatorname{Im} a$, $b_1 = \operatorname{Re} b$, $b_2 = \operatorname{Im} b$로 두자. 좌표의 (1)에 의해 $\iota(a_1)$, $\iota(a_2)$, $\iota(b_1)$, $\iota(b_2)$는 $\operatorname{Con}$의 원소이다. [[complex-number|복소수]]의 곱셈의 정의에 의해 $\operatorname{Re}(ab) = a_1 b_1 - a_2 b_2$이고 $\operatorname{Im}(ab) = a_1 b_2 + a_2 b_1$이다. 실수의 곱에 의해 $\iota(a_1 b_1)$, $\iota(a_2 b_2)$, $\iota(a_1 b_2)$, $\iota(a_2 b_1)$은 $\operatorname{Con}$의 원소이고, 기본 작도의 (3)에 의해
$$
\begin{aligned}
\iota(\operatorname{Re}(ab)) &= \iota(a_1 b_1) - \iota(a_2 b_2), \\
\iota(\operatorname{Im}(ab)) &= \iota(a_1 b_2) + \iota(a_2 b_1)
\end{aligned}
$$
은 $\operatorname{Con}$의 원소이다. 좌표의 (1)에 의해 $ab \in \operatorname{Con}$이다.

역수를 보인다. $a \in \operatorname{Con}$이고 $a \ne 0$이라 하고 $a_1$, $a_2$를 위와 같이 두자. 복소수체의 (1)에 의해 실수 $N = a_1^2 + a_2^2$은 $0$이 아니고 $\operatorname{Re}(a^{-1}) = a_1 N^{-1}$, $\operatorname{Im}(a^{-1}) = -a_2 N^{-1}$이다. 실수의 곱에 의해 $\iota(a_1^2)$, $\iota(a_2^2)$은 $\operatorname{Con}$의 원소이고, 기본 작도의 (3)에 의해 $\iota(N) = \iota(a_1^2) + \iota(a_2^2) \in \operatorname{Con}$이다. 실수의 역수에 의해 $\iota(N^{-1}) \in \operatorname{Con}$이고, 실수의 곱에 의해 $\iota(a_1 N^{-1}) \in \operatorname{Con}$, $\iota(a_2 N^{-1}) \in \operatorname{Con}$이다. 좌표의 (3)에 의해 $\iota(-a_2 N^{-1}) \in \operatorname{Con}$이다. 좌표의 (1)에 의해 $a^{-1} \in \operatorname{Con}$이다.

판정의 세 조건이 모두 성립하므로 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이다.

**2.** (1)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이므로, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(\mathbb{Q}) \subseteq \operatorname{Con}$이다.

**3.** $\operatorname{Con}$은 (1)에 의해 $\mathbb{C}$의 부분체이고, 기본 작도의 (4)에 의해 모든 $z \in \operatorname{Con}$에서 $\overline{z} \in \operatorname{Con}$이다. [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 정의에 의해 $\operatorname{Con}$은 켤레에 닫혀 있다. $i \in \operatorname{Con}$은 기본 작도의 (5)이다.

**4.** $\iota(x) \in \operatorname{Con}$인 실수 $x$ 전체의 집합을 $P$라 하고, 부분체의 (1)의 판정을 체 $\mathbb{R}$와 그 부분집합 $P$에 쓴다. $\iota(1) = 1 \in \operatorname{Con}$이므로 $1 \in P$이다. $x, y \in P$이면 $\iota(x - y) = \iota(x) - \iota(y)$와 $\iota(xy) = \iota(x)\iota(y)$는 (1)에 의해 $\operatorname{Con}$의 원소이므로 $x - y \in P$이고 $xy \in P$이다. $x \in P$이고 $x \ne 0$이면 $\iota(x^{-1}) = \iota(x)^{-1}$은 (1)에 의해 $\operatorname{Con}$의 원소이므로 $x^{-1} \in P$이다. 여기서 $x^{-1}$은 [[real-number-arithmetic|실수의 계산 법칙]]의 역수이고, [[field|가역원과 체]]의 (4)에 의해 이것이 체 $\mathbb{R}$에서의 역원이다. 따라서 $P$는 $\mathbb{R}$의 부분체이다.
:::

## 예시

:::example[$\tfrac{3}{5} + \tfrac{4}{5}\, i$의 역수와 거듭제곱]
$z = \tfrac{3}{5} + \tfrac{4}{5}\, i$라 합시다. (2)에 의해 $\iota(3/5)$, $\iota(4/5)$는 $\operatorname{Con}$의 원소이고 (3)에 의해 $i \in \operatorname{Con}$이므로, (1)에 의해 $z \in \operatorname{Con}$입니다. $(\operatorname{Re} z)^2 + (\operatorname{Im} z)^2 = \tfrac{9}{25} + \tfrac{16}{25} = 1$이므로 [[complex-field|복소수체]]의 (1)에 의해 $z^{-1} = \tfrac{3}{5} - \tfrac{4}{5}\, i = \overline{z}$이고, 이것도 $\operatorname{Con}$의 원소입니다. 또
$$
z^2 = \tfrac{9 - 16}{25} + \tfrac{2 \cdot 12}{25}\, i = -\tfrac{7}{25} + \tfrac{24}{25}\, i
$$
도 (1)에 의해 $\operatorname{Con}$의 원소입니다.
:::

:::example[실수의 곱 $\iota(\sqrt{2})\,\iota(\sqrt{3})$]
[[constructible-point-examples|작도할 수 있는 점의 예]]의 (2)와 (3)에 의해 $\iota(\sqrt{2})$와 $\iota(\sqrt{3})$은 $\operatorname{Con}$의 원소입니다. (4)에 의해 $\sqrt{2}\sqrt{3}$을 $\iota$로 옮긴 점도 $\operatorname{Con}$의 원소이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2}\sqrt{3} = \sqrt{6}$이므로 $\iota(\sqrt{6}) \in \operatorname{Con}$입니다. 증명의 작도로 보면 $\iota(\sqrt{6})$은 $0$, $1$을 지나는 직선과, $\sqrt{3}\, i$와 $\sqrt{3}\, i + \sqrt{2} - i$를 지나는 직선의 교점입니다.
:::

## 확인 질문

:::check[증명의 실수의 곱에서 $x = 0$이면 직선 $\ell_1$은 무엇이고 교점은 어디인가?]
$q = p - i$이므로 $\ell_1$은 $\iota(y)\, i$와 $\iota(y - 1)\, i$를 지나는 직선, 곧 허수축입니다. 허수축과 실수축의 교점은 $0 = \iota(0 \cdot y)$이고, 이것은 증명의 결론과 맞습니다. $x = 0$이어도 $q - p = -i \ne 0$이므로 직선 $\ell_1$은 그을 수 있고 따로 다룰 경우가 생기지 않습니다.
:::

:::check[$\iota(\sqrt{2}) + \iota(\sqrt{3})\, i$의 역수는 $\operatorname{Con}$의 원소인가? 그 실수부는 무엇인가?]
그렇습니다. [[constructible-point-examples|작도할 수 있는 점의 예]]의 (2), (3)과 (3)의 $i \in \operatorname{Con}$, (1)에 의해 $w = \iota(\sqrt{2}) + \iota(\sqrt{3})\, i \in \operatorname{Con}$이고 $w \ne 0$이므로 (1)에 의해 $w^{-1} \in \operatorname{Con}$입니다. $N = 2 + 3 = 5$이므로 [[complex-field|복소수체]]의 (1)에 의해 $w^{-1}$의 실수부는 $\sqrt{2}/5$, 허수부는 $-\sqrt{3}/5$입니다.
:::

---
title: 두 점으로 정하는 직선과 원
title_en: Lines and Circles Through Two Points
aliases: [직선, 원, 두 점을 지나는 직선, 중심이 a 이고 b 를 지나는 원, 직선과 원의 방정식, line through two points, circle with given centre through a point]
kind: definition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "서로 다른 복소수 a, b 에 대하여 a, b 를 지나는 직선은 a + t(b − a)(t 는 실수) 꼴의 복소수 전체이고, 중심이 a 이고 b 를 지나는 원은 a 까지의 거리가 |b − a| 인 복소수 전체이다. 둘 다 z 와 z̄ 의 방정식으로 쓸 수 있고, 직선은 원이 아니며, 두 원이 같으면 중심과 반지름이 같다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, ring, field, subfield, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, unit-circle-parametrization]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 직선과 원을 긋는 두 규칙 (p.77), 직선과 원의 방정식에 관한 문단 (p.78), Proposition 5.3.9 의 증명 (p.80)"
    checked: original
    note: "출처(p.77)는 평면의 부분집합 Σ 의 서로 다른 두 점 A, B 로 'the (infinite) line through A and B' 와 'the circle with centre A passing through B' 를 그을 수 있다고 적고, 두 도형을 집합으로 정의하지는 않는다. 출처는 평면을 ℝ² 로 두고 좌표를 쓰며(p.78, 'equations of lines and circles are linear or quadratic'), Proposition 5.3.9 의 증명(p.80)에서 직선을 ax + by + c = 0, 원을 x² + y² + dx + ey + f = 0 으로 쓴다. 이 항목은 평면을 ℂ 로 두고, 두 도형을 복소수의 집합으로 정의하며, 방정식을 실수 좌표 대신 z 와 z̄ 로 쓴다(1)(2)."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Lemma 21.41 과 그 증명 (p.272)"
    checked: original
    note: "출처 Lemma 21.41(p.272)은 ℝ 의 부분체 F 에 대하여 좌표가 F 에 든 두 점을 지나는 직선은 계수가 F 에 든 방정식 ax + by + c = 0 을 갖고, 중심의 좌표가 F 에 들고 'a radius that is also in F' 인 원은 계수가 F 에 든 방정식 x² + y² + dx + ey + f = 0 을 갖는다고 진술한다. 출처의 증명이 원에서 쓰는 것은 (x − x₁)² + (y − y₁)² − r² = 0 의 r² 뿐이다. 이 항목의 (3)은 반지름 |b − a| 자신이 아니라 a, b, ā, b̄ 가 부분체에 들면 계수가 그 부분체에 든다고 진술한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. 부분체는 [[subfield|부분체]]의 것이다.

**직선과 원.** $a$, $b$가 서로 다른 복소수라 하자.

- $z = a + \iota(t)(b - a)$인 실수 $t$가 있는 복소수 $z$ 전체의 집합을 **$a$, $b$를 지나는 직선**(the line through $a$ and $b$)이라 한다.
- $|z - a| = |b - a|$인 복소수 $z$ 전체의 집합을 **중심이 $a$이고 $b$를 지나는 원**(the circle with centre $a$ passing through $b$)이라 하고, $a$를 그 **중심**, 양의 실수 $|b - a|$를 그 **반지름**이라 한다.

$\mathbb{C}$의 부분집합이 **직선**인 것은 정확히 어떤 서로 다른 복소수 $a$, $b$에 대하여 $a$, $b$를 지나는 직선일 때이고, **원**인 것은 정확히 어떤 서로 다른 복소수 $a$, $b$에 대하여 중심이 $a$이고 $b$를 지나는 원일 때이다. 직선과 원이 같다, 서로 다르다는 것은 집합으로서 같다, 다르다는 뜻이다. 직선과 원에는 기호를 두지 않는다. 벡터 미적분 강의의 "원 곡선"이 정의하는 원은 $\mathbb{R}^2$의 부분집합이고, 이 항목의 원은 $\mathbb{C}$의 부분집합이다.

다음이 성립한다. (1)–(3)에서 $a$, $b$는 서로 다른 복소수이고 $z$는 복소수이다.

1. (직선의 방정식) $p = \overline{b} - \overline{a}$, $r = pa - \overline{p}\,\overline{a}$로 두면 $p \ne 0$이고 $\overline{p} = b - a$이다. $z$가 $a$, $b$를 지나는 직선 위에 있는 것은 정확히
   $$
   (z - a)(\overline{b} - \overline{a}) = (\overline{z} - \overline{a})(b - a)
   $$
   일 때이고, 정확히 $pz - \overline{p}\,\overline{z} = r$일 때이다. 이때 $z = a + \iota(t)(b - a)$인 실수 $t$는 하나뿐이다. $a$와 $b$는 이 직선 위에 있다($t = 0$, $t = 1$).
2. (원의 방정식) $e = a\overline{a} - (b - a)(\overline{b} - \overline{a})$로 두자. $z$가 중심이 $a$이고 $b$를 지나는 원 위에 있는 것은 정확히
   $$
   (z - a)(\overline{z} - \overline{a}) = (b - a)(\overline{b} - \overline{a})
   $$
   일 때이고, 정확히 $z\overline{z} - \overline{a} z - a \overline{z} + e = 0$일 때이다. $b$는 이 원 위에 있고, 중심 $a$는 이 원 위에 있지 않다.
3. (계수가 드는 부분체) $K$가 $\mathbb{C}$의 부분체이고 $a$, $b$, $\overline{a}$, $\overline{b}$가 모두 $K$의 원소이면, (1)의 $p$, $\overline{p}$, $r$와 (2)의 $\overline{a}$, $a$, $e$는 모두 $K$의 원소이다.
4. (직선은 원이 아니다) 직선과 원은 같지 않다. 더 자세히, $a$, $b$가 서로 다른 복소수이고 $c$, $d$가 서로 다른 복소수이면, 세 복소수 $a$, $b$, $a + \iota(1/2)(b - a)$는 모두 $a$, $b$를 지나는 직선 위에 있지만, 셋이 모두 중심이 $c$이고 $d$를 지나는 원 위에 있지는 않다.
5. (같은 원) $a \ne b$이고 $c \ne d$인 복소수 $a$, $b$, $c$, $d$에 대하여, 중심이 $a$이고 $b$를 지나는 원과 중심이 $c$이고 $d$를 지나는 원이 같은 것은 정확히 $a = c$이고 $|b - a| = |d - c|$일 때이다. 따라서 원의 중심과 반지름은 그 원(집합)으로 정해진다.
6. (원 $\mathbb{T}$) $\mathbb{T}$는 중심이 $0$이고 $1$을 지나는 원이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in "Complex Numbers"; the operations of the field $\mathbb{C}$, the map $\iota$, real complex numbers and the convention of writing real numbers in complex positions are as in "The Field of Complex Numbers". The conjugate $\overline{z}$ is as in "Complex Conjugate", the modulus $|z|$ as in "Modulus of a Complex Number", and the circle $\mathbb{T}$ as in "Parametrizing the Circle 𝕋". Subfields are as in "Subfield".

**Lines and circles.** Let $a$ and $b$ be distinct complex numbers.

- The set of all complex numbers $z$ for which there is a real number $t$ with $z = a + \iota(t)(b - a)$ is called the **line through $a$ and $b$**.
- The set of all complex numbers $z$ with $|z - a| = |b - a|$ is called the **circle with centre $a$ passing through $b$**; $a$ is its **centre** and the positive real number $|b - a|$ is its **radius**.

A subset of $\mathbb{C}$ is a **line** exactly when it is the line through $a$ and $b$ for some distinct complex numbers $a$, $b$, and a **circle** exactly when it is the circle with centre $a$ passing through $b$ for some distinct complex numbers $a$, $b$. Lines and circles are equal or different when they are equal or different as sets. No symbols are introduced for lines and circles. The circles defined in "The Circle Curve" of the vector calculus course are subsets of $\mathbb{R}^2$, whereas the circles of this entry are subsets of $\mathbb{C}$.

The following hold. In (1)–(3), $a$ and $b$ are distinct complex numbers and $z$ is a complex number.

1. (Equation of a line) Put $p = \overline{b} - \overline{a}$ and $r = pa - \overline{p}\,\overline{a}$. Then $p \ne 0$ and $\overline{p} = b - a$. The number $z$ lies on the line through $a$ and $b$ exactly when
   $$
   (z - a)(\overline{b} - \overline{a}) = (\overline{z} - \overline{a})(b - a),
   $$
   and exactly when $pz - \overline{p}\,\overline{z} = r$. In that case there is only one real number $t$ with $z = a + \iota(t)(b - a)$. The points $a$ and $b$ lie on this line ($t = 0$ and $t = 1$).
2. (Equation of a circle) Put $e = a\overline{a} - (b - a)(\overline{b} - \overline{a})$. The number $z$ lies on the circle with centre $a$ passing through $b$ exactly when
   $$
   (z - a)(\overline{z} - \overline{a}) = (b - a)(\overline{b} - \overline{a}),
   $$
   and exactly when $z\overline{z} - \overline{a} z - a \overline{z} + e = 0$. The point $b$ lies on this circle and the centre $a$ does not.
3. (A subfield containing the coefficients) If $K$ is a subfield of $\mathbb{C}$ and $a$, $b$, $\overline{a}$, $\overline{b}$ all belong to $K$, then $p$, $\overline{p}$, $r$ of (1) and $\overline{a}$, $a$, $e$ of (2) all belong to $K$.
4. (A line is not a circle) No line is equal to a circle. More precisely, if $a$, $b$ are distinct complex numbers and $c$, $d$ are distinct complex numbers, then the three complex numbers $a$, $b$, $a + \iota(1/2)(b - a)$ all lie on the line through $a$ and $b$, but they do not all lie on the circle with centre $c$ passing through $d$.
5. (Equal circles) For complex numbers $a$, $b$, $c$, $d$ with $a \ne b$ and $c \ne d$, the circle with centre $a$ passing through $b$ equals the circle with centre $c$ passing through $d$ exactly when $a = c$ and $|b - a| = |d - c|$. Hence the centre and the radius of a circle are determined by the circle as a set.
6. (The circle $\mathbb{T}$) $\mathbb{T}$ is the circle with centre $0$ passing through $1$.
:::

## 직관

평면을 복소평면 $\mathbb{C}$로 두면, 눈금 없는 곧은 자는 이미 찍힌 두 점 $a$, $b$를 지나는 직선을 긋고, 컴퍼스는 바늘을 $a$에 꽂고 연필을 $b$에 대어 원을 긋습니다. 끈의 한쪽 끝을 $a$에 핀으로 고정하고 다른 끝을 $b$까지 당겨 한 바퀴 돌리는 것을 떠올리면 됩니다. 끈의 길이가 반지름 $|b - a|$이고, 고정한 핀이 중심입니다. 이 정의도 반지름을 수로 주지 않고, 중심과 지나는 점의 두 점으로 원을 정합니다.

직선 위의 점은 $a$에서 출발해 $b - a$ 방향으로 실수 $t$만큼 간 점 $a + \iota(t)(b - a)$입니다. 이것을 켤레로 바꿔 쓰면 "$(z - a)/(b - a)$가 실수"라는 조건이 되고, 그것이 (1)의 방정식입니다. 원의 조건 $|z - a| = |b - a|$는 양변을 제곱해 켤레로 쓰면 (2)의 방정식이 됩니다. 두 방정식 모두 계수가 $a$, $b$, $\overline{a}$, $\overline{b}$의 더하기, 빼기, 곱하기로만 만들어지므로 (3)이 나옵니다. 반지름 $|b - a|$ 자신은 계수에 나오지 않고, 그 제곱 $(b - a)(\overline{b} - \overline{a})$만 나옵니다.

(4)와 (5)는 "서로 다른 두 도형"이라는 말을 쓰기 위한 것입니다. 직선과 원은 언제나 서로 다른 도형이고, 두 원은 중심이 다르거나 반지름이 다르면 서로 다릅니다. 반면 서로 다른 두 쌍의 점이 같은 직선을 정할 수 있으므로(아래 반례), 직선을 정한 점의 쌍은 직선만 보고는 알 수 없습니다.

## 증명

:::idea
(1)은 "$(z - a)/(b - a)$의 켤레가 자기 자신"이라는 것을 분모를 없앤 꼴이고, (2)는 두 절댓값이 같다는 것을 제곱해 켤레로 쓴 것이다. (4)는 원 위의 세 점이 한 직선 위에 같은 간격으로 놓이면 양 끝 점이 같아야 한다는 계산이고, (5)는 한 원의 중심을 지나는 지름의 두 끝점까지의 거리를 다른 중심에서 재는 것이다.
:::

:::hint
(4)에서 $u = a - c$, $v = b - c$로 두고, 세 점이 모두 원 위에 있다고 하여 $(u + v)(\overline{u} + \overline{v})$와 $(u - v)(\overline{u} - \overline{v})$를 전개해 보세요.
:::

:::hint
(5)에서 중심이 다르다고 하면, 한 원의 중심 $a$에서 다른 중심 $c$ 쪽으로의 길이 $1$인 방향 $u$를 잡아 $a \pm \iota(\rho) u$의 두 점을 보세요. 둘 다 첫째 원 위에 있지만 $c$까지의 거리는 $|\rho - \delta|$와 $\rho + \delta$입니다.
:::

:::proof
아래에서 쓰는 켤레와 절댓값의 성질은 [[complex-conjugate|켤레복소수]]의 (1), (2), (4), (5)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (1), (2), (5)이다. 특히 모든 복소수 $w$에서 $w\overline{w} = \iota(|w|^2)$이고, $\overline{z - a} = \overline{z} - \overline{a}$이다. 실수끼리의 계산이 복소수 자리에 오는 것은 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**1.** 켤레복소수의 (2)에 의해 $p = \overline{b - a}$이고, $b - a \ne 0$이므로 $p \ne 0$이며, 켤레복소수의 (1)에 의해 $\overline{p} = b - a$이다.

$z$가 직선 위에 있다고 하자. 실수 $t$가 있어 $z - a = \iota(t)(b - a)$이다. 켤레복소수의 (2), (4)에 의해 $\overline{z} - \overline{a} = \iota(t)\,(\overline{b} - \overline{a})$이다. 따라서 두 쪽이 모두 $\iota(t)(b - a)(\overline{b} - \overline{a})$와 같으므로 방정식이 성립한다.

거꾸로 방정식이 성립한다고 하자. $w = (z - a)/(b - a)$로 두자. 방정식의 두 쪽을 $0$이 아닌 $(b - a)(\overline{b} - \overline{a})$로 나누면 $w = (\overline{z} - \overline{a})/(\overline{b} - \overline{a})$이고, 켤레복소수의 (2)에 의해 오른쪽은 $\overline{w}$이다. $\overline{w} = w$이므로 켤레복소수의 (4)에 의해 $w$는 실수인 복소수이고, 복소수체의 (2)의 (iii)에 의해 $t = \operatorname{Re} w$로 두면 $w = \iota(t)$이다. 따라서 $z = a + \iota(t)(b - a)$이고 $z$는 직선 위에 있다.

$t$는 하나뿐이다. $a + \iota(t)(b - a) = a + \iota(s)(b - a)$이면 $\iota(t - s)(b - a) = 0$이고 $b - a \ne 0$이므로 $\iota(t - s) = 0$이며, $\iota$가 단사이므로(복소수체의 (2)) $t = s$이다. $\iota(0) = 0$, $\iota(1) = 1$이므로 $t = 0$에서 $a$, $t = 1$에서 $b$가 나온다.

마지막으로 전개하면
$$
\begin{aligned}
&(z - a)p - (\overline{z} - \overline{a})\overline{p} \\
&\quad = pz - \overline{p}\,\overline{z} - (pa - \overline{p}\,\overline{a})
\end{aligned}
$$
이므로, 방정식은 $pz - \overline{p}\,\overline{z} = r$와 같다.

**2.** 복소수의 절댓값의 (1)에 의해 $|z - a|$와 $|b - a|$는 $0$ 이상인 실수이다. $0$ 이상인 실수 $x$, $y$에 대하여 $x = y$인 것은 정확히 $x^2 = y^2$일 때이다. $x^2 = y^2$이면 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $x = \sqrt{xx} = \sqrt{yy} = y$이기 때문이다. 또 $\iota$가 단사이므로 $x^2 = y^2$인 것은 정확히 $\iota(x^2) = \iota(y^2)$일 때이다. 따라서 $|z - a| = |b - a|$인 것은 정확히 $\iota(|z - a|^2) = \iota(|b - a|^2)$일 때이고, 위의 $w\overline{w} = \iota(|w|^2)$에 의해 이것은 원의 첫째 방정식이다. 전개하면
$$
(z - a)(\overline{z} - \overline{a}) = z\overline{z} - \overline{a} z - a\overline{z} + a\overline{a}
$$
이므로 첫째 방정식은 $z\overline{z} - \overline{a} z - a\overline{z} + e = 0$과 같다.

$z = b$이면 $|z - a| = |b - a|$이므로 $b$는 원 위에 있다. $|a - a| = |0| = 0$이고, $b - a \ne 0$이므로 복소수의 절댓값의 (1)에 의해 $0 < |b - a|$이다. 따라서 $a$는 원 위에 있지 않고, 반지름 $|b - a|$는 양의 실수이다.

**3.** [[subfield|부분체]]의 (1)에 의해 $K$의 원소의 차와 곱은 $K$에 든다. $p = \overline{b} - \overline{a}$, $\overline{p} = b - a$, $r = pa - \overline{p}\,\overline{a}$, $e = a\overline{a} - (b - a)(\overline{b} - \overline{a})$는 모두 $a$, $b$, $\overline{a}$, $\overline{b}$의 차와 곱이므로 $K$에 든다.

**4.** $m = a + \iota(1/2)(b - a)$로 두면 $a$, $b$, $m$은 (1)에서 $t = 0$, $1$, $1/2$로 둔 점이므로 직선 위에 있다. 셋이 모두 중심이 $c$이고 $d$를 지나는 원 위에 있다고 하여 모순을 끌어낸다. $R = (d - c)(\overline{d} - \overline{c})$, $u = a - c$, $v = b - c$로 두자. (2)에 의해
$$
u\overline{u} = R, \qquad v\overline{v} = R
$$
이다. 또 $m - c = u + \iota(1/2)(v - u) = \iota(1/2)(u + v)$이고, 켤레복소수의 (2), (4)에 의해 $\overline{m - c} = \iota(1/2)(\overline{u} + \overline{v})$이므로, $m$이 원 위에 있다는 것은 (2)에 의해 $\iota(1/4)(u + v)(\overline{u} + \overline{v}) = R$, 곧
$$
u\overline{u} + u\overline{v} + v\overline{u} + v\overline{v} = 4R
$$
이다. 앞의 두 등식을 쓰면 $u\overline{v} + v\overline{u} = 2R$이다. 그러면
$$
\begin{aligned}
(u - v)(\overline{u} - \overline{v}) &= u\overline{u} + v\overline{v} \\
&\quad - (u\overline{v} + v\overline{u}) \\
&= 2R - 2R = 0
\end{aligned}
$$
이다. $\overline{u - v} = \overline{u} - \overline{v}$이므로 켤레복소수의 (5)에 의해 $u - v = 0$, 곧 $a - b = 0$이다. 이것은 $a \ne b$에 어긋난다. 따라서 직선 위의 세 점 $a$, $b$, $m$이 모두 그 원 위에 있지는 않고, 그 직선과 그 원은 같은 집합이 아니다. $a$, $b$와 $c$, $d$는 아무것이나 잡았으므로 어떤 직선도 어떤 원과 같지 않다.

**5.** $a = c$이고 $|b - a| = |d - c|$이면 두 원은 정의에서 같은 조건 $|z - a| = |b - a|$로 정해지므로 같다.

거꾸로 두 원이 같다고 하자. 먼저 $a = c$임을 귀류법으로 보인다. $a \ne c$라 하고 $\rho = |b - a|$, $\delta = |c - a|$로 두면 복소수의 절댓값의 (1)에 의해 $0 < \rho$, $0 < \delta$이다. $u = \iota(\delta^{-1})(c - a)$로 두면 복소수의 절댓값의 (5)와 [[absolute-value|절댓값]]의 (1)에 의해 $|u| = \delta^{-1}\delta = 1$이고($0 < \delta^{-1}$은 [[order-properties-of-reals]]의 (6)의 (i)), $c - a = \iota(\delta) u$이다. 두 복소수 $z_{+} = a + \iota(\rho)u$와 $z_{-} = a - \iota(\rho)u$에서
$$
|z_{\pm} - a| = |\pm\iota(\rho) u| = \rho \cdot 1 = \rho
$$
이므로 둘 다 첫째 원 위에 있고, 따라서 둘째 원 위에 있다. 곧 $|z_{+} - c| = |z_{-} - c| = |d - c|$이다. 그런데
$$
\begin{aligned}
z_{+} - c &= \iota(\rho - \delta)\, u, \\
z_{-} - c &= -\iota(\rho + \delta)\, u
\end{aligned}
$$
이므로 복소수의 절댓값의 (5)와 절댓값의 (1), (3)에 의해 $|z_{+} - c| = |\rho - \delta|$이고 $|z_{-} - c| = \rho + \delta$이다($0 < \rho + \delta$). 따라서 $|\rho - \delta| = \rho + \delta$이고, 절댓값의 (5)에 의해 제곱하면 $(\rho - \delta)^2 = (\rho + \delta)^2$, 곧 $4\rho\delta = 0$이다([[real-number-arithmetic]]). 그런데 [[real-order-axioms]]의 (W4)에 의해 $0 < \rho\delta$이고, [[order-properties-of-reals]]의 (5)의 (i)에 의해 $0 < 2 \cdot 2 = 4$이므로 다시 (W4)에 의해 $0 < 4\rho\delta$이다. [[order-properties-of-reals]]의 (1)의 (i)에 의해 이것은 $4\rho\delta = 0$에 어긋난다. 따라서 $a = c$이다.

이제 $b$는 첫째 원 위에 있으므로((2)) 둘째 원 위에 있고, $|b - c| = |d - c|$이다. $c = a$이므로 $|b - a| = |d - c|$이다.

**6.** [[unit-circle-parametrization|원 𝕋 의 매개화]]의 정의에 의해 $\mathbb{T}$는 $|z| = 1$인 복소수 $z$ 전체이다. $|z - 0| = |z|$이고 $|1 - 0| = |1| = 1$이므로(복소수의 절댓값의 (5)) 이것은 중심이 $0$이고 $1$을 지나는 원이다.
:::

## 예시와 반례

:::example[$0$, $1$을 지나는 직선과 중심이 $1$이고 $i$를 지나는 원]
$a = 0$, $b = 1$이면 (1)의 $p = \overline{1} - \overline{0} = 1$, $r = 1 \cdot 0 - 1 \cdot 0 = 0$이므로, $0$, $1$을 지나는 직선은 $z - \overline{z} = 0$인 복소수 $z$ 전체, 곧 [[complex-conjugate|켤레복소수]]의 (4)에 의해 실수인 복소수 전체 $\iota(\mathbb{R})$입니다. 정의에서 바로 보아도 이 직선은 $\iota(t)$ 꼴의 수 전체입니다.

$a = 1$, $b = i$이면 $(b - a)(\overline{b} - \overline{a}) = (i - 1)(-i - 1) = 2$이므로 (2)의 $e = 1 - 2 = -1$이고, 원의 방정식은
$$
z\overline{z} - z - \overline{z} - 1 = 0
$$
입니다. $z = -i$를 넣으면 $1 - (-i) - i - 1 = 0$이므로 $-i$는 이 원 위에 있습니다. $z = 1 + \iota(\sqrt{2})$를 넣으면 $z\overline{z} = 3 + 2\sqrt{2}$, $z + \overline{z} = 2 + 2\sqrt{2}$이므로 왼쪽은 $0$이고, $1 + \iota(\sqrt{2})$도 이 원 위에 있습니다. $z = 0$을 넣으면 왼쪽이 $-1$이므로 $0$은 이 원 위에 있지 않습니다.
:::

:::counterexample[서로 다른 두 쌍이 정하는 같은 직선]
$2$, $-1$을 지나는 직선의 점은 $2 + \iota(t)(-3) = \iota(2 - 3t)$입니다. 실수 $s$가 주어지면 $t = (2 - s)/3$으로 두어 $\iota(s)$가 나오므로, 이 직선도 $\iota(\mathbb{R})$이고 $0$, $1$을 지나는 직선과 같습니다. 그래서 직선이 같다고 해서 그것을 정한 두 점의 쌍이 같은 것은 아닙니다. 원도 지나는 점은 하나로 정해지지 않습니다. 중심이 $0$이고 $1$을 지나는 원과 중심이 $0$이고 $i$를 지나는 원은 $|1| = |i| = 1$이므로 (5)에 의해 같은 원 $\mathbb{T}$입니다. (5)가 말하는 것은 중심과 반지름이 하나로 정해진다는 것뿐입니다.
:::

## 확인 질문

:::check[$a \ne b$일 때 중심이 $a$이고 $b$를 지나는 원과 중심이 $b$이고 $a$를 지나는 원은 같은가?]
같지 않습니다. 두 원의 반지름은 $|b - a| = |a - b|$로 같지만 중심 $a$와 $b$가 다르므로 (5)에 의해 서로 다른 원입니다. 직접 보아도 $b$는 첫째 원 위에 있지만 둘째 원의 중심이므로 (2)에 의해 둘째 원 위에 있지 않습니다.
:::

:::check[$a \ne b$일 때 $a$, $b$를 지나는 직선과 $b$, $a$를 지나는 직선은 같은가?]
같습니다. 실수 $t$에 대하여 $a + \iota(t)(b - a) = b + \iota(1 - t)(a - b)$이고, $t$가 실수 전체를 지나면 $1 - t$도 실수 전체를 지납니다. 그래서 두 집합은 같습니다.
:::

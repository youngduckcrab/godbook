---
title: 내적 꼴과 행렬식 꼴
title_en: The Dot and Cross Forms of Two Complex Numbers
aliases: [내적 꼴, 행렬식 꼴, dot(z w), crs(z w), 켤레를 곱한 수의 실수부와 허수부, dot form, cross form, planar cross product]
kind: definition
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "두 복소수 z, w 에 대하여 z̄w 의 실수부를 dot(z, w), 허수부를 crs(z, w)라 한다. 좌표로 쓰면 x₁x₂ + y₁y₂ 와 x₁y₂ − y₁x₂ 이다. crs 가 0 인 것은 한 벡터가 다른 벡터의 실수배라는 뜻이고 dot 이 0 인 것은 90도 돌린 벡터의 실수배라는 뜻이어서, 평면기하의 방향과 길이에 관한 물음이 두 실수의 계산으로 바뀐다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, complex-conjugate, modulus-of-complex-number]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, C Conjugation and absolute value, p.147"
    checked: original
    note: "출처는 평면의 점을 복소수로 적고, 켤레로 실수부와 허수부를 나타내는 식과 몫의 식 w/z = (1/(x² + y²))·w·z̄ 를 적는다. 분자 w·z̄ 의 실수부와 허수부가 이 항목의 dot(z, w)와 crs(z, w)이고, 몫의 식은 (8)이다. 이 대목에서 출처는 두 실수에 따로 이름을 붙이지 않는다."
  - ref: petrunin-euclidean-plane
    loc: "16 Spherical insights, F The Pythagorean theorem, p.137"
    checked: original
    note: "출처는 공간의 두 위치벡터의 scalar product 를 성분의 곱의 합으로 정의한다. (1)의 dot 의 식은 그것의 평면판이다."
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, B The Pythagorean theorem, 6.6 Theorem, p.46, 6.8 Exercise, p.47; 힌트 1.3(b), p.178"
    checked: original
    note: "6.6 은 피타고라스 정리이고 6.8 은 그 역을 묻는 연습문제이다. 확인 질문 '$0$이 아닌 두 복소수 $z$, $w$에 대하여 $|z + w|^2 = |z|^2 + |w|^2$인 것은 언제인가?'가 두 방향을 벡터로 적은 것이다. 힌트 1.3(b)는 평면의 삼각부등식을 0 ⩽ (x₁·y₂ − x₂·y₁)² 으로 돌린다. (3)에서 |dot(z, w)| ≤ |z||w| 를 얻는 것과 같은 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수와 $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]], 체 $\mathbb{C}$의 계산은 [[complex-field|복소수체]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 복소수가 올 자리에 실수 $x$를 쓰면 실수부가 $x$이고 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)). 그래서 실수 $t$와 복소수 $z$의 곱 $tz$는 실수부와 허수부에 각각 $t$를 곱한 수이고, 이것을 $z$의 **실수배**라 한다. 부등호는 실수 사이에만 쓴다.

**두 실수.** 복소수 $z$, $w$에 대하여
$$
\begin{aligned}
\operatorname{dot}(z, w) &= \operatorname{Re}(\overline{z}w), \\
\operatorname{crs}(z, w) &= \operatorname{Im}(\overline{z}w)
\end{aligned}
$$
로 두고, 앞의 실수를 $z$와 $w$의 **내적 꼴**(dot form), 뒤의 실수를 $z$와 $w$의 **행렬식 꼴**(cross form)이라 한다.

다음이 성립한다. $z$, $w$, $v$, $u$는 복소수이고 $s$, $t$는 실수이다.

1. (좌표로 쓴 식) $z = x_1 + y_1i$, $w = x_2 + y_2i$이고 $x_1$, $y_1$, $x_2$, $y_2$가 실수이면
   $$
   \begin{aligned}
   \operatorname{dot}(z, w) &= x_1x_2 + y_1y_2, \\
   \operatorname{crs}(z, w) &= x_1y_2 - y_1x_2
   \end{aligned}
   $$
   이다. 또 $\overline{z}w = \operatorname{dot}(z, w) + \operatorname{crs}(z, w)\,i$이다.
2. (펼치기와 자리 바꾸기)
   - (i) $\operatorname{dot}(sz + tw, v) = s\operatorname{dot}(z, v) + t\operatorname{dot}(w, v)$이고 $\operatorname{crs}(sz + tw, v) = s\operatorname{crs}(z, v) + t\operatorname{crs}(w, v)$이다. 둘째 자리에서도 같은 꼴의 식이 성립한다.
   - (ii) $\operatorname{dot}(w, z) = \operatorname{dot}(z, w)$이고 $\operatorname{crs}(w, z) = -\operatorname{crs}(z, w)$이다.
   - (iii) $\operatorname{dot}(z, z) = |z|^2$이고 $\operatorname{crs}(z, z) = 0$이다.
3. (크기) $\operatorname{dot}(z, w)^2 + \operatorname{crs}(z, w)^2 = |z|^2|w|^2$이다. 따라서 $|\operatorname{dot}(z, w)| \le |z||w|$이고 $|\operatorname{crs}(z, w)| \le |z||w|$이다.
4. (곱, 켤레, $i$를 곱하기)
   - (i) $\operatorname{dot}(uz, uw) = |u|^2\operatorname{dot}(z, w)$이고 $\operatorname{crs}(uz, uw) = |u|^2\operatorname{crs}(z, w)$이다.
   - (ii) $\operatorname{dot}(\overline{z}, \overline{w}) = \operatorname{dot}(z, w)$이고 $\operatorname{crs}(\overline{z}, \overline{w}) = -\operatorname{crs}(z, w)$이다.
   - (iii) $\operatorname{dot}(iz, w) = \operatorname{crs}(z, w)$이고 $\operatorname{crs}(iz, w) = -\operatorname{dot}(z, w)$이다.
5. ($0$이 되는 경우) $z \ne 0$이면
   $$
   w = \frac{\operatorname{dot}(z, w)}{|z|^2}\,z + \frac{\operatorname{crs}(z, w)}{|z|^2}\,iz
   $$
   이다. 따라서 $z \ne 0$일 때 다음이 성립한다.
   - (i) $\operatorname{crs}(z, w) = 0$인 것은 정확히 $w = tz$인 실수 $t$가 있을 때이다. 이때 $t$는 $\operatorname{dot}(z, w)/|z|^2$ 하나뿐이고, $t$와 $\operatorname{dot}(z, w)$는 함께 양수이거나 함께 $0$이거나 함께 음수이다.
   - (ii) $\operatorname{dot}(z, w) = 0$인 것은 정확히 $w = t \cdot iz$인 실수 $t$가 있을 때이다. 이때 $t$는 $\operatorname{crs}(z, w)/|z|^2$ 하나뿐이다.
   - (iii) $\operatorname{dot}(z, w) = 0$이고 $\operatorname{crs}(z, w) = 0$이면 $w = 0$이다.
6. (합과 차의 길이)
   $$
   \begin{aligned}
   |z + w|^2 &= |z|^2 + |w|^2 \\
   &\qquad + 2\operatorname{dot}(z, w), \\
   |z - w|^2 &= |z|^2 + |w|^2 \\
   &\qquad - 2\operatorname{dot}(z, w)
   \end{aligned}
   $$
   이다.
7. (두 벡터로 나타내기) $\operatorname{crs}(z, w) \ne 0$이면, 모든 복소수 $v$에 대하여 $v = sz + tw$인 실수 $s$, $t$의 쌍이 정확히 하나 있고
   $$
   s = \frac{\operatorname{crs}(v, w)}{\operatorname{crs}(z, w)}, \qquad t = \frac{\operatorname{crs}(z, v)}{\operatorname{crs}(z, w)}
   $$
   이다.
8. (몫) $z \ne 0$이면
   $$
   \begin{aligned}
   \operatorname{Re}\frac{w}{z} &= \frac{\operatorname{dot}(z, w)}{|z|^2}, \\
   \operatorname{Im}\frac{w}{z} &= \frac{\operatorname{crs}(z, w)}{|z|^2}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in "Complex Numbers", computation in the field $\mathbb{C}$ as in "The Field of Complex Numbers", the conjugate $\overline{z}$ as in "Complex Conjugate", and the modulus $|z|$ as in "Modulus of a Complex Number". A real number $x$ written where a complex number is expected is read as the complex number with real part $x$ and imaginary part $0$ (item (3) of "The Field of Complex Numbers"). Thus the product $tz$ of a real number $t$ and a complex number $z$ is obtained by multiplying the real and imaginary parts by $t$; it is called a **real multiple** of $z$. Inequalities are written only between real numbers.

**Two real numbers.** For complex numbers $z$, $w$ put
$$
\begin{aligned}
\operatorname{dot}(z, w) &= \operatorname{Re}(\overline{z}w), \\
\operatorname{crs}(z, w) &= \operatorname{Im}(\overline{z}w).
\end{aligned}
$$
The first is called the **dot form** and the second the **cross form** of $z$ and $w$.

The following hold, where $z$, $w$, $v$, $u$ are complex numbers and $s$, $t$ are real numbers.

1. (In coordinates) If $z = x_1 + y_1i$ and $w = x_2 + y_2i$ with $x_1$, $y_1$, $x_2$, $y_2$ real, then
   $$
   \begin{aligned}
   \operatorname{dot}(z, w) &= x_1x_2 + y_1y_2, \\
   \operatorname{crs}(z, w) &= x_1y_2 - y_1x_2.
   \end{aligned}
   $$
   Moreover $\overline{z}w = \operatorname{dot}(z, w) + \operatorname{crs}(z, w)\,i$.
2. (Expanding and exchanging)
   - (i) $\operatorname{dot}(sz + tw, v) = s\operatorname{dot}(z, v) + t\operatorname{dot}(w, v)$ and $\operatorname{crs}(sz + tw, v) = s\operatorname{crs}(z, v) + t\operatorname{crs}(w, v)$. Formulas of the same shape hold in the second place.
   - (ii) $\operatorname{dot}(w, z) = \operatorname{dot}(z, w)$ and $\operatorname{crs}(w, z) = -\operatorname{crs}(z, w)$.
   - (iii) $\operatorname{dot}(z, z) = |z|^2$ and $\operatorname{crs}(z, z) = 0$.
3. (Size) $\operatorname{dot}(z, w)^2 + \operatorname{crs}(z, w)^2 = |z|^2|w|^2$. Hence $|\operatorname{dot}(z, w)| \le |z||w|$ and $|\operatorname{crs}(z, w)| \le |z||w|$.
4. (Products, conjugates, multiplication by $i$)
   - (i) $\operatorname{dot}(uz, uw) = |u|^2\operatorname{dot}(z, w)$ and $\operatorname{crs}(uz, uw) = |u|^2\operatorname{crs}(z, w)$.
   - (ii) $\operatorname{dot}(\overline{z}, \overline{w}) = \operatorname{dot}(z, w)$ and $\operatorname{crs}(\overline{z}, \overline{w}) = -\operatorname{crs}(z, w)$.
   - (iii) $\operatorname{dot}(iz, w) = \operatorname{crs}(z, w)$ and $\operatorname{crs}(iz, w) = -\operatorname{dot}(z, w)$.
5. (When they vanish) If $z \ne 0$, then
   $$
   w = \frac{\operatorname{dot}(z, w)}{|z|^2}\,z + \frac{\operatorname{crs}(z, w)}{|z|^2}\,iz.
   $$
   Hence the following hold for $z \ne 0$.
   - (i) $\operatorname{crs}(z, w) = 0$ exactly when $w = tz$ for some real number $t$. Then $t$ is the single number $\operatorname{dot}(z, w)/|z|^2$, and $t$ and $\operatorname{dot}(z, w)$ are both positive, both $0$ or both negative.
   - (ii) $\operatorname{dot}(z, w) = 0$ exactly when $w = t \cdot iz$ for some real number $t$. Then $t$ is the single number $\operatorname{crs}(z, w)/|z|^2$.
   - (iii) If $\operatorname{dot}(z, w) = 0$ and $\operatorname{crs}(z, w) = 0$, then $w = 0$.
6. (Lengths of sums and differences)
   $$
   \begin{aligned}
   |z + w|^2 &= |z|^2 + |w|^2 \\
   &\qquad + 2\operatorname{dot}(z, w), \\
   |z - w|^2 &= |z|^2 + |w|^2 \\
   &\qquad - 2\operatorname{dot}(z, w).
   \end{aligned}
   $$
7. (Writing a vector in terms of two) If $\operatorname{crs}(z, w) \ne 0$, then for every complex number $v$ there is exactly one pair of real numbers $s$, $t$ with $v = sz + tw$, namely
   $$
   s = \frac{\operatorname{crs}(v, w)}{\operatorname{crs}(z, w)}, \qquad t = \frac{\operatorname{crs}(z, v)}{\operatorname{crs}(z, w)}.
   $$
8. (Quotients) If $z \ne 0$, then
   $$
   \begin{aligned}
   \operatorname{Re}\frac{w}{z} &= \frac{\operatorname{dot}(z, w)}{|z|^2}, \\
   \operatorname{Im}\frac{w}{z} &= \frac{\operatorname{crs}(z, w)}{|z|^2}.
   \end{aligned}
   $$
:::

## 직관

복소수 $x + yi$를 좌표가 $(x, y)$인 점으로 보면 $\mathbb{C}$는 우리가 아는 좌표평면입니다. 같은 수를 원점에서 그 점까지 가는 화살표, 곧 벡터로 볼 수도 있습니다. 이 항목은 두 화살표 $z$, $w$에서 실수 둘을 뽑아냅니다.

$\operatorname{dot}(z, w)$는 $w$가 $z$의 방향으로 얼마나 나아가는지를, $\operatorname{crs}(z, w)$는 $z$를 왼쪽으로 90도 돌린 방향으로 얼마나 나아가는지를 잽니다. (5)의 식이 바로 이 말입니다. $z$ 방향의 몫이 $\operatorname{dot}(z, w)/|z|^2$이고, $z$를 90도 돌린 $iz$ 방향의 몫이 $\operatorname{crs}(z, w)/|z|^2$입니다.

그래서 $0$이 아닌 두 화살표 $z$, $w$에서 $\operatorname{crs}(z, w) = 0$이면 $w$는 $z$와 같은 직선 방향이고, $\operatorname{dot}(z, w) = 0$이면 $w$는 $z$와 직각인 방향입니다. $\operatorname{crs}(z, w)$의 부호는 $w$가 $z$의 왼쪽을 가리키면 양수, 오른쪽을 가리키면 음수입니다. 앞으로 "한 직선 위에 있다", "수직이다", "같은 쪽에 있다"는 말은 모두 이 두 실수가 $0$인지, 양수인지, 음수인지로 바꾸어 증명합니다. 그러면 그림을 보고 판단할 일이 없어집니다.

$\overline{z}w$에서 왜 켤레를 취할까요. $w$를 $z$로 나눈 몫은 $\overline{z}w$를 양수 $|z|^2$으로 나눈 것입니다. 곧 $\overline{z}w$는 $z$를 기준으로 삼아 본 $w$이고, $\operatorname{dot}$과 $\operatorname{crs}$는 그 가로 성분과 세로 성분입니다.

## 증명

:::idea
$\overline{z}w$라는 복소수 하나의 실수부와 허수부를 함께 다룬다. 켤레의 계산 법칙으로 $\overline{z}w$에 관한 등식을 하나 얻으면, 실수부와 허수부를 견주어 등식 둘을 얻는다.
:::

:::hint[(5)의 첫 식]
$z\overline{z} = |z|^2$이므로 $|z|^2w = z \cdot \overline{z}w$이다. $\overline{z}w$를 실수부와 허수부로 나누어 써 보라.
:::

:::hint[(7)]
$v = sz + tw$라면 $\operatorname{crs}(v, w)$와 $\operatorname{crs}(z, v)$가 얼마인지 (2)로 셈한다. 거꾸로 $s$, $t$를 그 값으로 정한 뒤에는 $v - sz - tw$가 $0$인지 확인하면 된다.
:::

:::proof
**1의 증명.** 켤레의 정의에 의해 $\overline{z} = x_1 - y_1i$이다. [[complex-number|복소수]]의 (2)에 의해 $\overline{z}w$의 실수부는 $x_1x_2 - (-y_1)y_2 = x_1x_2 + y_1y_2$이고 허수부는 $x_1y_2 + (-y_1)x_2 = x_1y_2 - y_1x_2$이다. 모든 복소수는 실수부에 허수부의 $i$배를 더한 것이므로([[complex-field|복소수체]]의 (4)) 마지막 등식이 나온다.

**2의 증명.** (i) 실수의 켤레는 자기 자신이므로 [[complex-conjugate|켤레복소수]]의 (2)와 (4)에 의해
$$
\overline{sz + tw}\,v = s\,\overline{z}v + t\,\overline{w}v
$$
이다. 합의 실수부는 실수부의 합이고, 실수 $s$를 곱한 수의 실수부는 실수부에 $s$를 곱한 것이다([[complex-field|복소수체]]의 (2)의 (ii)). 허수부도 그렇다. 둘째 자리에서는 $\overline{v}(sz + tw) = s\,\overline{v}z + t\,\overline{v}w$를 쓴다.

(ii) $\overline{w}z$는 $\overline{z}w$의 켤레이다. 켤레를 취하면 실수부는 그대로이고 허수부는 부호가 바뀐다.

(iii) $\overline{z}z = |z|^2$은 실수이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2)).

**3의 증명.** (1)에 의해 왼쪽은 복소수 $\overline{z}w$의 절댓값의 제곱이고, $|\overline{z}w| = |\overline{z}||w| = |z||w|$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (1)–(3)). 실수부와 허수부의 절댓값은 그 복소수의 절댓값을 넘지 않는다(같은 항목의 (6)).

**4의 증명.** (i) $\overline{uz}\,uw = \overline{u}u\,\overline{z}w = |u|^2\,\overline{z}w$이다.

(ii) $\overline{z}$의 켤레는 $z$이므로 구하는 두 수는 $z\overline{w}$의 실수부와 허수부이고, $z\overline{w}$는 $\overline{z}w$의 켤레이다.

(iii) $\overline{iz} = -i\,\overline{z}$이므로 $p = \operatorname{dot}(z, w)$, $q = \operatorname{crs}(z, w)$라 하면
$$
\overline{iz}\,w = -i(p + qi) = q - pi
$$
이다. 실수부는 $q$이고 허수부는 $-p$이다.

**5의 증명.** $p$, $q$를 위와 같이 두면
$$
\begin{aligned}
|z|^2w &= z\,\overline{z}w = z(p + qi) \\
&= pz + q\,iz
\end{aligned}
$$
이고, $z \ne 0$이므로 $|z|^2 > 0$으로 나눌 수 있다.

(i) $q = 0$이면 첫 식에서 $w = tz$이고 $t = p/|z|^2$이다. 거꾸로 $w = tz$이면 (2)에 의해 $\operatorname{crs}(z, tz) = t\operatorname{crs}(z, z) = 0$이고 $p = \operatorname{dot}(z, tz) = t|z|^2$이다. 뒤의 등식에서 $t$는 하나로 정해지고, $|z|^2 > 0$이므로 $t$와 $p$의 부호는 같다.

(ii) $p = 0$이면 첫 식에서 $w = t \cdot iz$이고 $t = q/|z|^2$이다. 거꾸로 $w = t \cdot iz$이면 (4)의 (iii)과 (2)에 의해 $\operatorname{dot}(z, iz) = \operatorname{dot}(iz, z) = \operatorname{crs}(z, z) = 0$이므로 $p = 0$이다. 또 $\operatorname{crs}(z, iz) = -\operatorname{crs}(iz, z) = \operatorname{dot}(z, z) = |z|^2$이므로 $q = t|z|^2$이고, $t$는 하나로 정해진다.

(iii) 첫 식에 $p = q = 0$을 넣는다.

**6의 증명.** (2)의 (iii)에 의해 $|z + w|^2 = \operatorname{dot}(z + w, z + w)$이다. (2)의 (i)로 펼치고 (ii)로 $\operatorname{dot}(w, z)$를 $\operatorname{dot}(z, w)$로 바꾸면 첫 식이 나온다. $w$ 대신 $-w$를 넣으면 둘째 식이 나온다.

**7의 증명.** $D = \operatorname{crs}(z, w) \ne 0$이라 하자. $v = sz + tw$이면 (2)에 의해
$$
\begin{aligned}
\operatorname{crs}(v, w) &= s\operatorname{crs}(z, w) + t\operatorname{crs}(w, w) \\
&= sD, \\
\operatorname{crs}(z, v) &= s\operatorname{crs}(z, z) + t\operatorname{crs}(z, w) \\
&= tD
\end{aligned}
$$
이다. 따라서 $s$와 $t$는 진술의 값일 수밖에 없다.

거꾸로 $s$, $t$를 진술의 값으로 정하고 $e = v - sz - tw$로 두자. 같은 계산으로
$$
\begin{aligned}
\operatorname{crs}(z, e) &= \operatorname{crs}(z, v) - tD = 0, \\
\operatorname{crs}(e, w) &= \operatorname{crs}(v, w) - sD = 0
\end{aligned}
$$
이다. $D \ne 0$이므로 $z \ne 0$이고, (5)의 (i)에 의해 $e = kz$인 실수 $k$가 있다. 그러면 $0 = \operatorname{crs}(kz, w) = kD$이므로 $k = 0$이고 $e = 0$이다.

**8의 증명.** $z \ne 0$이면 $z^{-1} = \overline{z}/|z|^2$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (4)) $w/z = \overline{z}w/|z|^2$이다. 양수 $|z|^2$으로 나누는 것은 실수를 곱하는 것이므로 실수부와 허수부를 각각 나누면 된다.
:::

## 예시와 반례

:::example[14 와 5 + 12i]
$z = 14$, $w = 5 + 12i$이면 (1)에 의해
$$
\begin{aligned}
\operatorname{dot}(z, w) &= 14 \cdot 5 + 0 \cdot 12 = 70, \\
\operatorname{crs}(z, w) &= 14 \cdot 12 - 0 \cdot 5 = 168
\end{aligned}
$$
입니다. $|z| = 14$, $|w| = 13$이고 $70^2 + 168^2 = 4900 + 28224 = 33124 = 182^2 = (14 \cdot 13)^2$이므로 (3)이 맞습니다. (6)으로 차의 길이를 셈하면 $|z - w|^2 = 196 - 140 + 169 = 225$이고, 두 점 $14$와 $5 + 12i$ 사이의 거리는 $15$입니다.
:::

:::example[직각인 방향과 나란한 방향]
$z = 3 + 4i$이면 $iz = -4 + 3i$입니다. $\operatorname{dot}(z, iz) = 3 \cdot (-4) + 4 \cdot 3 = 0$이고 $\operatorname{crs}(z, iz) = 3 \cdot 3 - 4 \cdot (-4) = 25 = |z|^2$입니다. 한편 $w = -6 - 8i$이면 $\operatorname{crs}(z, w) = 3 \cdot (-8) - 4 \cdot (-6) = 0$이고 $\operatorname{dot}(z, w) = -18 - 32 = -50$입니다. (5)의 (i)이 말하는 대로 $w = tz$이고 $t = -50/25 = -2$입니다. 부호가 음수라서 $w$는 $z$와 반대쪽을 가리킵니다.
:::

:::example[두 벡터로 나타내기]
$z = 14$, $w = 5 + 12i$로 $v = 12 + 12i$를 나타내 봅시다. $\operatorname{crs}(z, w) = 168$, $\operatorname{crs}(v, w) = 12 \cdot 12 - 12 \cdot 5 = 84$, $\operatorname{crs}(z, v) = 14 \cdot 12 = 168$이므로 (7)에 의해 $s = \tfrac{1}{2}$, $t = 1$입니다. 실제로 $\tfrac{1}{2} \cdot 14 + (5 + 12i) = 12 + 12i$입니다.
:::

:::counterexample[z = 0 일 때의 (5)]
$z = 0$이면 모든 $w$에서 $\operatorname{crs}(0, w) = 0$이지만, $w = 1$은 $0$의 실수배가 아닙니다. (5)의 가정 $z \ne 0$은 뺄 수 없습니다. 같은 까닭으로 $\operatorname{crs}(z, w) = 0$이라는 것만으로는 $w$가 $z$의 실수배라고 할 수 없고, 먼저 $z \ne 0$을 확인해야 합니다.
:::

## 확인 질문

:::check[$\operatorname{crs}(z, w) > 0$이면 $\operatorname{crs}(w, z)$, $\operatorname{crs}(-z, w)$, $\operatorname{crs}(-z, -w)$의 부호는 무엇인가?]
(2)에 의해 차례로 음수, 음수, 양수입니다. 두 벡터를 모두 반대로 돌리면 부호가 되돌아옵니다.
:::

:::check[$0$이 아닌 두 복소수 $z$, $w$에 대하여 $|z + w|^2 = |z|^2 + |w|^2$인 것은 언제인가?]
(6)에 의해 $\operatorname{dot}(z, w) = 0$일 때이고, (5)의 (ii)에 의해 그것은 $w$가 $iz$의 실수배일 때입니다. 두 벡터가 직각일 때만 피타고라스 정리의 식이 성립한다는 말입니다.
:::

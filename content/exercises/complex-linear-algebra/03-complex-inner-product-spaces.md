---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 2절 Orthogonality. Orthogonal and orthonormal bases, 연습문제 2.4 (p.129)"
added: 2026-11-30
---

:::exercise[ℂ² 위에서 표준내적이 아닌 복소 내적]
$\mathbb{C}^2$ 위의 함수 $g : \mathbb{C}^2 \times \mathbb{C}^2 \to \mathbb{C}$를

$$
\begin{aligned}
g(z, w) = {}&2 z_1 \overline{w_1} + i z_1 \overline{w_2} \\
&- i z_2 \overline{w_1} + z_2 \overline{w_2}
\end{aligned}
$$

로 정하고, $S : \mathbb{C}^2 \to \mathbb{C}^2$를 $S(z_1, z_2) = (z_1,\ iz_1 + z_2)$로 정하자.

1. $S$가 단사인 $\mathbb{C}$-선형사상이고 모든 $z$, $w$에서 $g(z, w) = \langle Sz, Sw \rangle$임을 보여라(오른쪽은 표준내적). 이것으로 $g$가 $\mathbb{C}^2$ 위의 복소 내적임을 보여라.
2. $g(e_1, e_1)$, $g(e_2, e_2)$, $g(e_1, e_2)$, $g(e_2, e_1)$을 구하라.
3. $g$로 잰 노름으로 $(1, i)$와 $(1, -i)$의 노름을 구하고, 표준내적으로 잰 노름과 견주어라.
:::

:::solution
복소 내적과 그 조건은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 것이다. 켤레의 계산은 [[complex-conjugate]]의 (1), (2)로 하고, $\overline{i} = -i$, $(-i)i = 1$이다([[complex-field]]의 (5)).

**(1)** $S = T_C$, $C = \begin{pmatrix} 1 & 0 \\ i & 1 \end{pmatrix}$이므로 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $S$는 $\mathbb{C}$-선형사상이다. $Sz = 0$이면 첫째 값에서 $z_1 = 0$이고, 둘째 값에서 $iz_1 + z_2 = z_2 = 0$이므로 $z = 0$이다. 따라서 $\operatorname{Ker} S = \{0\}$이고 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $S$는 단사이다.

표준내적의 정의와 $\overline{iw_1 + w_2} = -i\overline{w_1} + \overline{w_2}$에 의해

$$
\begin{aligned}
&\langle Sz, Sw \rangle \\
&\quad = z_1 \overline{w_1} + (iz_1 + z_2)(-i\overline{w_1} + \overline{w_2}) \\
&\quad = z_1 \overline{w_1} + z_1 \overline{w_1} + iz_1 \overline{w_2} \\
&\qquad - iz_2 \overline{w_1} + z_2 \overline{w_2} \\
&\quad = g(z, w)
\end{aligned}
$$

이다(셋째 줄의 두 번째 $z_1 \overline{w_1}$은 $i(-i) z_1 \overline{w_1}$이다). [[complex-inner-product-examples|복소 내적의 예]]의 (2)를 $U = V = \mathbb{C}^2$(표준내적)와 이 $S$에 쓰면, $(z, w)$에서의 값이 $\langle Sz, Sw \rangle = g(z, w)$인 함수, 곧 $g$는 $\mathbb{C}^2$ 위의 복소 내적이다.

**(2)** 정의에 $e_1 = (1, 0)$, $e_2 = (0, 1)$을 넣으면

$$
\begin{aligned}
g(e_1, e_1) &= 2, & g(e_2, e_2) &= 1, \\
g(e_1, e_2) &= i, & g(e_2, e_1) &= -i
\end{aligned}
$$

이다. $g(e_2, e_1) = \overline{g(e_1, e_2)}$로 복소 내적의 조건 (i)과 맞는다.

**(3)** $v = (1, i)$이면 $Sv = (1,\ i + i) = (1, 2i)$이고, $u = (1, -i)$이면 $Su = (1,\ i - i) = (1, 0)$이다. (1)과 표준내적의 (1)에 의해 $g(v, v) = \langle Sv, Sv \rangle = |1|^2 + |2i|^2 = 5$이고 $g(u, u) = |1|^2 = 1$이다. 노름의 정의에 의해 $g$로 잰 노름은 $v$가 $\sqrt{5}$, $u$가 $1$이다. 한편 노름의 (8)에 의해 표준내적으로 잰 노름은 둘 다 $\sqrt{|1|^2 + |i|^2} = \sqrt{2}$이다. 같은 벡터라도 내적을 바꾸면 노름이 달라질 수 있고($e_2$처럼 같은 벡터도 있다. (2)에서 $g(e_2, e_2) = 1$), 표준내적에서 노름이 같은 두 벡터가 $g$에서는 노름이 다를 수 있다.
:::

:::exercise[모든 복소수배에서 같아지는 두 노름]
$V$가 복소 내적공간이고 $x, y \in V$라 하자.

1. $\langle x, y \rangle = 0$인 것은 정확히 모든 복소수 $\alpha$에서 $\lVert x + \alpha y \rVert = \lVert x - \alpha y \rVert$일 때임을 보여라.
2. 표준내적을 준 $\mathbb{C}^2$에서 $x = (1, 0)$, $y = (i, 0)$이면 모든 실수 $c$에서 $\lVert x + cy \rVert = \lVert x - cy \rVert$이지만 $\langle x, y \rangle \ne 0$임을 보이고, $\alpha = i$에서 (1)의 두 노름을 구하라.
:::

:::solution
복소 내적의 계산은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 읽는 약속은 복소 내적공간의 것이다.

**(1)** 노름의 (5)의 첫 두 등식을 $x$와 $\alpha y$에 쓰고 빼면

$$
\begin{aligned}
&\lVert x + \alpha y \rVert^2 - \lVert x - \alpha y \rVert^2 \\
&\quad = 4 \operatorname{Re} \langle x, \alpha y \rangle = 4 \operatorname{Re}\bigl(\overline{\alpha} \langle x, y \rangle\bigr)
\end{aligned}
$$

이다. 마지막 등식은 복소 내적공간의 (1)의 $\langle y, \alpha x \rangle = \overline{\alpha}\langle y, x \rangle$이다. 노름의 (2)에 의해 $\lVert u \rVert = \lVert w \rVert$인 것은 정확히 $\langle u, u \rangle = \langle w, w \rangle$일 때, 곧 $\lVert u \rVert^2 = \lVert w \rVert^2$일 때이다. 따라서 모든 $\alpha$에서 두 노름이 같은 것은 정확히 모든 $\alpha$에서 $\operatorname{Re}(\overline{\alpha}\langle x, y \rangle) = 0$일 때이다.

$\langle x, y \rangle = 0$이면 모든 $\alpha$에서 $\overline{\alpha} \cdot 0 = 0$이므로 그 실수부는 $0$이다. 거꾸로 모든 $\alpha$에서 실수부가 $0$이라 하고 $\alpha = \langle x, y \rangle$로 두면, 절댓값의 (2)에 의해 $\overline{\alpha}\alpha = \iota(|\alpha|^2)$이므로 $|\alpha|^2 = \operatorname{Re}(\overline{\alpha}\alpha) = 0$이고, 절댓값의 (1)에 의해 $|\alpha| = 0$, 곧 $\langle x, y \rangle = 0$이다.

**(2)** 표준내적의 정의에 의해 $\langle x, y \rangle = 1 \cdot \overline{i} + 0 = -i \ne 0$이다. 실수 $c$에서 $\overline{c}\langle x, y \rangle = c(-i) = (-c)i$이고 그 실수부는 $0$이므로([[complex-field]]의 (4)), (1)의 계산에 의해 $\lVert x + cy \rVert = \lVert x - cy \rVert$이다. $\alpha = i$이면 $x + iy = (1 + i \cdot i, 0) = (0, 0)$이고 $x - iy = (1 - i \cdot i, 0) = (2, 0)$이므로, 노름의 (1)과 (8)에 의해 $\lVert x + iy \rVert = 0$이고 $\lVert x - iy \rVert = 2$이다. 실수 $c$에서는 (1)의 계산에 의해 $\lVert x + cy \rVert^2 - \lVert x - cy \rVert^2 = 4c \operatorname{Re}\langle x, y \rangle$이어서 허수부가 나타나지 않고, $\alpha = i$에서는 $4\operatorname{Re}(\overline{i}\langle x, y \rangle) = 4\operatorname{Im}\langle x, y \rangle$가 나타난다.
:::

:::exercise[노름이 같은 두 벡터의 합과 차의 내적]
$V$가 복소 내적공간이고 $x, y \in V$가 $\lVert x \rVert = \lVert y \rVert$를 만족한다고 하자.

1. $\langle x + y, x - y \rangle = -2\bigl(\operatorname{Im} \langle x, y \rangle\bigr) i$임을 보여라. 따라서 $\langle x + y, x - y \rangle = 0$인 것은 정확히 $\langle x, y \rangle$가 실수인 복소수일 때이다.
2. 표준내적을 준 $\mathbb{C}^2$에서 $x = (1, 1)$, $y = (1, i)$로 (1)을 확인하라.
:::

:::solution
복소 내적의 계산은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 것이다.

**(1)** 복소 내적공간의 (1)과 (2)에 의해

$$
\begin{aligned}
&\langle x + y, x - y \rangle \\
&\quad = \langle x, x \rangle - \langle x, y \rangle \\
&\qquad + \langle y, x \rangle - \langle y, y \rangle
\end{aligned}
$$

이다. 노름의 (2)에 의해 $\lVert x \rVert = \lVert y \rVert$이면 $\langle x, x \rangle = \langle y, y \rangle$이므로, 오른쪽은 $\langle y, x \rangle - \langle x, y \rangle = -(\langle x, y \rangle - \langle y, x \rangle)$이다. 복소 내적공간의 (4)에 의해 $\langle x, y \rangle - \langle y, x \rangle = 2(\operatorname{Im} \langle x, y \rangle) i$이므로 구하는 등식이 나온다. [[complex-field]]의 (4)에 의해 $-2(\operatorname{Im}\langle x, y \rangle)i = 0$인 것은 정확히 $\operatorname{Im}\langle x, y \rangle = 0$일 때, 곧 $\langle x, y \rangle$가 실수인 복소수일 때이다.

**(2)** [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 $\langle x, x \rangle = 1 + 1 = 2$, $\langle y, y \rangle = |1|^2 + |i|^2 = 2$이므로 노름의 (2)에 의해 $\lVert x \rVert = \lVert y \rVert$이다. $\langle x, y \rangle = 1 \cdot \overline{1} + 1 \cdot \overline{i} = 1 - i$이므로 (1)의 오른쪽은 $-2(-1)i = 2i$이다. 직접 계산하면 $x + y = (2, 1 + i)$, $x - y = (0, 1 - i)$이고

$$
\begin{aligned}
&\langle x + y, x - y \rangle \\
&\quad = 2 \cdot \overline{0} + (1 + i)\overline{(1 - i)} \\
&\quad = (1 + i)(1 + i) = 2i
\end{aligned}
$$

로 같다. $\langle x, y \rangle$가 실수인 복소수가 아니므로 이 내적은 $0$이 아니다.
:::

:::exercise[단위벡터에서 일차식의 절댓값의 최댓값]
표준내적을 준 $\mathbb{C}^3$을 생각하자.

1. $\lVert z \rVert = 1$인 모든 $z \in \mathbb{C}^3$에서 $|z_1 + 2i z_2 - 2 z_3| \le 3$임을 보여라.
2. $\lVert z \rVert = 1$이고 $|z_1 + 2i z_2 - 2 z_3| = 3$인 $z$를 모두 구하라.
3. $\lVert z \rVert = 1$이고 $z_1 + 2i z_2 - 2 z_3 = 3$인 $z$를 구하라.
:::

:::solution
표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 코시–슈바르츠 부등식은 [[complex-cauchy-schwarz-inequality|코시–슈바르츠 부등식]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. $w = (1, -2i, -2)$로 두자.

**쓰는 사실.** 표준내적의 정의와 [[complex-conjugate]]의 (1)에 의해

$$
\begin{aligned}
\langle z, w \rangle &= z_1 \cdot \overline{1} + z_2 \overline{(-2i)} + z_3 \overline{(-2)} \\
&= z_1 + 2i z_2 - 2 z_3
\end{aligned}
$$

이고, 노름의 (8)에 의해 $\lVert w \rVert = \sqrt{|1|^2 + |-2i|^2 + |-2|^2} = \sqrt{9} = 3$이다($|-2i| = |-2|\,|i| = 2$, 절댓값의 (3), (5)).

**(1)** 코시–슈바르츠 부등식의 (2)에 의해 $|\langle z, w \rangle| \le \lVert z \rVert \lVert w \rVert = 1 \cdot 3 = 3$이다.

**(2)** 코시–슈바르츠 부등식의 (3)에 의해 $|\langle z, w \rangle| = \lVert z \rVert \lVert w \rVert$인 것은 정확히 $z = \alpha w$인 복소수 $\alpha$가 있거나 $w = \beta z$인 복소수 $\beta$가 있을 때이다. $w = \beta z$이면 $w \ne 0$이므로 $\beta \ne 0$이고 $z = \beta^{-1} w$이다. 그래서 등호는 정확히 $z = \alpha w$인 $\alpha$가 있을 때이다. 이때 노름의 (3)에 의해 $1 = \lVert z \rVert = |\alpha| \lVert w \rVert = 3|\alpha|$이므로 $|\alpha| = 3^{-1}$이다. 거꾸로 $|\alpha| = 3^{-1}$이고 $z = \alpha w$이면 $\lVert z \rVert = 1$이고 위의 판정에 의해 등호가 성립한다. 따라서 구하는 $z$는 $|\alpha| = 3^{-1}$인 복소수 $\alpha$에 대한 $\alpha(1, -2i, -2)$ 전체이다.

**(3)** 그런 $z$에서는 $|z_1 + 2iz_2 - 2z_3| = |3| = 3$이므로 $z$는 (2)의 것이어야 하고, $z = \alpha w$, $|\alpha| = 3^{-1}$이다. [[complex-inner-product-space|복소 내적공간]]의 (1)과 노름의 (2)에 의해 $\langle \alpha w, w \rangle = \alpha \langle w, w \rangle = 9\alpha$이므로, 값이 $3$인 것은 정확히 $\alpha = 3^{-1}$일 때이고 이 $\alpha$는 $|\alpha| = 3^{-1}$을 만족한다. 따라서 $z = (\tfrac{1}{3}, -\tfrac{2}{3}i, -\tfrac{2}{3})$ 하나뿐이다. 검산하면 $\tfrac{1}{3} + 2i(-\tfrac{2}{3}i) - 2(-\tfrac{2}{3}) = \tfrac{1}{3} + \tfrac{4}{3} + \tfrac{4}{3} = 3$이다.
:::

:::exercise[자기 자신과의 내적이 모두 실수인 선형사상]
$V$가 복소 내적공간이고 $T : V \to V$가 $\mathbb{C}$-선형사상이라 하자.

1. 모든 $x, y \in V$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$이면 모든 $x$에서 $\langle Tx, x \rangle$가 실수인 복소수임을 보여라.
2. 거꾸로 모든 $x$에서 $\langle Tx, x \rangle$가 실수인 복소수이면 모든 $x, y$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$임을 보여라.
3. 표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 2 & 1 - i \\ 1 + i & -1 \end{pmatrix}$이면 모든 $x$에서 $\langle Ax, x \rangle$가 실수인 복소수임을 보이고, 이것으로 모든 $x$, $y$에서 $\langle Ax, y \rangle = \langle x, Ay \rangle$임을 보여라.
:::

:::solution
복소 내적의 계산은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 극화 항등식은 [[complex-polarization-identity|선형사상의 복소 극화 항등식]]의 것이다. [[complex-conjugate]]의 (4)에 의해 복소수 $z$가 실수인 복소수인 것은 정확히 $\overline{z} = z$일 때이다.

**(1)** 복소 내적의 조건 (i)과 가정에 의해 $\overline{\langle Tx, x \rangle} = \langle x, Tx \rangle = \langle Tx, x \rangle$이므로 $\langle Tx, x \rangle$는 실수인 복소수이다.

**(2)** $u \in V$에서 $q(u) = \langle Tu, u \rangle$로 쓰면 가정에 의해 모든 $q(u)$는 실수인 복소수이다.

*배수.* 복소수 $c$에서 $T$의 선형성과 복소 내적공간의 (1)에 의해 $q(cu) = \langle cTu, cu \rangle = c\overline{c}\, q(u)$이다. $c = -1, i, -i$이면 $c\overline{c} = 1$이므로 $q(cu) = q(u)$이다. $y - x = (-1)(x - y)$, $y + ix = i(x - iy)$, $y - ix = (-i)(x + iy)$이므로

$$
\begin{aligned}
q(y - x) &= q(x - y), \\
q(y + ix) &= q(x - iy), \\
q(y - ix) &= q(x + iy)
\end{aligned}
$$

이다. 또 $q(y + x) = q(x + y)$이다.

*극화.* 극화 항등식의 (1)을 $(y, x)$에 쓰고 위의 등식을 넣으면

$$
\begin{aligned}
&4\langle Ty, x \rangle \\
&\quad = q(x + y) - q(x - y) \\
&\qquad + i\, q(x - iy) - i\, q(x + iy)
\end{aligned}
$$

이다. 양변의 켤레를 취하면 $q$의 값이 모두 실수인 복소수이고 $\overline{i} = -i$이므로

$$
\begin{aligned}
&4\overline{\langle Ty, x \rangle} \\
&\quad = q(x + y) - q(x - y) \\
&\qquad - i\, q(x - iy) + i\, q(x + iy)
\end{aligned}
$$

이다. 오른쪽은 극화 항등식의 (1)을 $(x, y)$에 쓴 $4\langle Tx, y \rangle$이다. 한편 복소 내적의 조건 (i)에 의해 $\overline{\langle Ty, x \rangle} = \langle x, Ty \rangle$이다. 따라서 $4\langle x, Ty \rangle = 4\langle Tx, y \rangle$이고, $4 \ne 0$이므로 $\langle Tx, y \rangle = \langle x, Ty \rangle$이다.

**(3)** $Ax = (2x_1 + (1 - i)x_2,\ (1 + i)x_1 - x_2)$이므로 표준내적의 정의와 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해

$$
\begin{aligned}
&\langle Ax, x \rangle \\
&\quad = 2|x_1|^2 - |x_2|^2 \\
&\qquad + (1 - i)x_2\overline{x_1} + (1 + i)x_1\overline{x_2}
\end{aligned}
$$

이다. $p = (1 + i)x_1\overline{x_2}$로 두면 켤레의 (1), (2)에 의해 $\overline{p} = (1 - i)\overline{x_1}x_2$이므로 마지막 두 항의 합은 $\overline{p} + p = 2\operatorname{Re} p$이다(켤레의 (3)). 따라서 $\langle Ax, x \rangle$는 실수 $2|x_1|^2 - |x_2|^2 + 2\operatorname{Re} p$를 옮긴 실수인 복소수이다. $T_A$는 $\mathbb{C}$-선형사상이므로([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)) (2)에 의해 모든 $x$, $y$에서 $\langle Ax, y \rangle = \langle x, Ay \rangle$이다.
:::

:::exercise[켤레대칭이지만 코시–슈바르츠 부등식이 깨지는 함수]
$\mathbb{C}^2$ 위의 함수 $h : \mathbb{C}^2 \times \mathbb{C}^2 \to \mathbb{C}$를 $h(z, w) = z_1\overline{w_2} + z_2\overline{w_1}$로 정하자.

1. $h$가 복소 내적의 조건 (i), (ii)를 만족하고, 모든 $z$에서 $h(z, z)$가 실수인 복소수임을 보여라.
2. $h$가 조건 (iii)과 (iv)를 둘 다 만족하지 않음을 보여라.
3. $x = e_1$, $y = e_2$에서 $|h(x, y)|^2 \le \operatorname{Re} h(x, x) \cdot \operatorname{Re} h(y, y)$가 성립하지 않음을 보여라.
:::

:::solution
복소 내적의 조건 (i)–(iv)는 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이고, 켤레의 계산은 [[complex-conjugate]]의 (1), (2)로 한다.

**(1)** 조건 (i): $\overline{h(w, z)} = \overline{w_1\overline{z_2} + w_2\overline{z_1}} = \overline{w_1}z_2 + \overline{w_2}z_1 = h(z, w)$이다. 조건 (ii): 복소수 $\alpha$, $\beta$와 $z, z', w \in \mathbb{C}^2$에서

$$
\begin{aligned}
&h(\alpha z + \beta z', w) \\
&\quad = (\alpha z_1 + \beta z'_1)\overline{w_2} \\
&\qquad + (\alpha z_2 + \beta z'_2)\overline{w_1} \\
&\quad = \alpha h(z, w) + \beta h(z', w)
\end{aligned}
$$

이다. 또 $h(z, z) = z_1\overline{z_2} + z_2\overline{z_1}$에서 $p = z_1\overline{z_2}$로 두면 $\overline{p} = \overline{z_1}z_2$이므로 $h(z, z) = p + \overline{p} = 2\operatorname{Re} p$이고(켤레의 (3)), 이것은 실수인 복소수이다.

**(2)** $z = (1, -1)$이면 $h(z, z) = 1 \cdot \overline{(-1)} + (-1) \cdot \overline{1} = -2$이다. $\iota(r) = -2 = \iota(-2)$인 실수 $r$은 $\iota$가 단사이므로([[complex-field]]의 (2)) $-2$뿐이고 $-2 < 0$이므로 조건 (iii)이 성립하지 않는다. $z = (1, i)$이면 $h(z, z) = 1 \cdot \overline{i} + i \cdot \overline{1} = -i + i = 0$인데 $z \ne 0$이므로 조건 (iv)도 성립하지 않는다.

**(3)** $h(e_1, e_2) = 1 \cdot \overline{1} + 0 \cdot \overline{0} = 1$이고 $h(e_1, e_1) = 1 \cdot \overline{0} + 0 \cdot \overline{1} = 0$, $h(e_2, e_2) = 0$이다. 그래서 왼쪽은 $|1|^2 = 1$, 오른쪽은 $0 \cdot 0 = 0$이고 $1 \le 0$은 거짓이다. 조건 (i), (ii)와 "$h(z, z)$가 실수"만으로는 [[complex-cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 같은 꼴의 부등식이 나오지 않는다.
:::

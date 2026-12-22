---
written_by: Claude
status: reviewed
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Theorem 4.1.33, p.69 (postol.txt:3487–3495)"
    note: "고정점이 없는 사상 h 에서 h(x) 와 −x 를 잇는 선분을 노름으로 나누어 h 가 대척 사상과 호모토픽함을 보인다. 문제 '값이 만나지 않는 두 사상'의 1 이 항등함수 자리에 아무 연속함수 g 를 두고 하는 같은 논법이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Theorem 4.1.35, p.69 (postol.txt:3502–3513)"
    note: "짝수 차원의 구면에는 어디서도 0 이 아닌 접벡터장이 없다는 정리이다. 증명은 접벡터장을 노름으로 나눈 사상 h 의 사상도가 1 이라는 것을 쓴다. 문제 '반대칭행렬이 주는 접벡터장'은 이 진술과 논법을 행렬이 주는 접벡터장에 쓴다."
added: 2026-12-22
---

:::exercise[네 좌표를 옮기고 부호를 바꾸는 사상]
$x \in \mathbb{S}^3$에서 $f(x) = (-x_3, x_1, -x_4, x_2)$로 정한 함수 $f : \mathbb{S}^3 \to \mathbb{S}^3$을 생각하자.
1. $f$의 사상도를 구하라.
2. $f \circ f$, $f \circ f \circ f$, $f \circ f \circ f \circ f$의 사상도를 구하고, $f \circ f \circ f \circ f$가 항등함수임을 확인하라.
3. 고정점이 없는 구면의 자기 사상의 진술로 $f(x) = x$인 $x$와 $f(y) = -y$인 $y$가 모두 있음을 보이고, 그런 점을 모두 구하라.
:::

:::solution
**1.** $f(e_1) = e_2$, $f(e_2) = e_4$, $f(e_3) = -e_1$, $f(e_4) = -e_3$이다. 곧 $f(x) = Ax$이고 $A$의 $i$번째 열은 $\delta_ie_{\tau(i)}$이다. 여기서 $\tau$는 $1$을 $2$로, $2$를 $4$로, $4$를 $3$으로, $3$을 $1$로 보내는 순환치환이고 $(\delta_1, \delta_2, \delta_3, \delta_4) = (1, 1, -1, -1)$이다. 길이 $4$인 순환치환은 호환 셋의 곱이므로 $\operatorname{sgn}(\tau) = -1$이다. [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (1)에 의해 $f$의 사상도는 $-1 \cdot 1 \cdot 1 \cdot (-1) \cdot (-1) = -1$이다.

**2.** [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (4)에 의해 차례로 $(-1)^2 = 1$, $(-1)^3 = -1$, $(-1)^4 = 1$이다. 계산하면
$$
\begin{aligned}
f(f(x)) &= f(-x_3, x_1, -x_4, x_2) \\
&= (x_4, -x_3, -x_2, x_1)
\end{aligned}
$$
이고, 이것을 두 번 하면 $(x_1, x_2, x_3, x_4)$이므로 넷을 합성한 것은 항등함수이다.

**3.** $n = 3$이면 $(-1)^{n+1} = 1$이다. $f$의 사상도 $-1$은 $1$이 아니므로 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (1)에 의해 $f(x) = x$인 $x$가 있고, (2)에 의해 $f(y) = -y$인 $y$가 있다.

$f(x) = x$는 $x_1 = -x_3$, $x_2 = x_1$, $x_3 = -x_4$, $x_4 = x_2$이다. 곧 $x = (a, a, -a, a)$이고 노름이 $1$이므로 $4a^2 = 1$이다. 답은 $x = \pm\tfrac{1}{2}(1, 1, -1, 1)$이다. $f(y) = -y$는 $y_1 = y_3$, $y_2 = -y_1$, $y_3 = y_4$, $y_4 = -y_2$이므로 $y = (b, -b, b, b)$이고, 답은 $y = \pm\tfrac{1}{2}(1, -1, 1, 1)$이다.
:::

:::exercise[거듭 합성한 사상과 전사가 아닌 합성]
$n \ge 1$은 정수이고 $f, g : \mathbb{S}^n \to \mathbb{S}^n$은 연속함수이다.
1. $k \ge 1$이 정수이고 $f$를 $k$번 합성한 함수가 항등함수와 호모토픽하면 $f$의 사상도는 $1$이거나 $-1$임을 보여라. $k$가 홀수이면 $1$임을 보여라.
2. 모든 짝수 $k \ge 2$에서 1의 가정을 만족하면서 사상도가 $-1$인 $f$가 있음을 보여라.
3. $f \circ g$가 전사가 아니면, $f$와 $g$ 가운데 적어도 하나는 고정점을 가짐을 보여라.
:::

:::solution
**1.** $f$의 사상도를 $d$라 하자. [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (4)에 의해 $k$번 합성한 함수의 사상도는 $d^k$이고, (2)와 (3)에 의해 이것은 $1$이다. $d$는 정수이고 $k \ge 1$이므로 $d$는 $1$의 약수, 곧 $\pm 1$이다. $k$가 홀수이면 $(-1)^k = -1 \ne 1$이므로 $d = 1$이다.

**2.** 첫째 좌표의 부호만 바꾸는 함수를 $f$라 하면 $f \circ f$는 항등함수이고, $k$가 짝수이면 $k$번 합성한 것도 항등함수이다. [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (2)에 의해 $f$의 사상도는 $-1$이다.

**3.** $f$, $g$의 사상도를 $d$, $d'$이라 하자. 구면 사이 사상의 사상도의 (3)과 (4)에 의해 $dd' = 0$이므로 $d = 0$이거나 $d' = 0$이다. 사상도가 $0$인 쪽은 사상도가 $1$도 $-1$도 아니므로 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (4)에 의해 고정점을 갖는다.
:::

:::exercise[행렬이 주는 구면의 사상과 고윳값의 부호]
$n \ge 1$은 정수이다. 가역인 $(n + 1) \times (n + 1)$ 행렬 $A$에 대하여 $x \in \mathbb{S}^n$에서의 값이 $\lVert Ax \rVert^{-1}Ax$인 함수를 $h_A : \mathbb{S}^n \to \mathbb{S}^n$으로 쓰자.
1. $A$, $B$가 가역이면 $h_B \circ h_A = h_{BA}$임을 보여라. 다음 두 행렬에서 $h_A$, $h_B$, $h_{BA}$의 사상도를 구하라.
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & -1 \end{pmatrix}, \\
   B &= \begin{pmatrix} 2 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 3 & 1 \end{pmatrix}
   \end{aligned}
   $$
2. $n$이 짝수라 하자. $\det A > 0$이면 $A$는 양수인 고윳값을 갖고, $\det A < 0$이면 음수인 고윳값을 가짐을 사상도로 보여라.
3. $n$이 홀수이면 2의 앞부분은 거짓임을 $n = 1$에서 보여라. $n$이 홀수이고 $\det A < 0$이면 $A$의 고윳값에 대하여 무엇을 말할 수 있는가?
:::

:::solution
**1.** $BA$는 가역이다. $x \in \mathbb{S}^n$이고 $r = \lVert Ax \rVert$이면 $r > 0$이고 $h_A(x) = r^{-1}Ax$이므로
$$
\begin{aligned}
&h_B(h_A(x)) \\
&\quad = \lVert r^{-1}BAx \rVert^{-1}\,r^{-1}BAx \\
&\quad = \lVert BAx \rVert^{-1}BAx = h_{BA}(x)
\end{aligned}
$$
이다. 첫째 행으로 전개하면
$$
\begin{aligned}
\det A &= 1 \cdot (-1) - 2 \cdot (-3) = 5, \\
\det B &= 2 \cdot (-1) + 1 \cdot 1 = -1
\end{aligned}
$$
이고 $\det(BA) = \det B \det A = -5$이다. [[degree-examples|사상도의 계산]]의 (1)에 의해 $h_A$, $h_B$, $h_{BA}$의 사상도는 $1$, $-1$, $-1$이다. 이것은 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (4)와 맞는다.

**2.** $n$이 짝수이면 $(-1)^{n+1} = -1$이다. $\det A > 0$이면 $h_A$의 사상도는 $1$이고 $-1$이 아니므로 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (1)에 의해 $h_A(x) = x$인 $x \in \mathbb{S}^n$이 있다. 이때 $Ax = \lVert Ax \rVert x$이고 $\lVert Ax \rVert > 0$이므로 $\lVert Ax \rVert$는 $A$의 양수인 고윳값이다. $\det A < 0$이면 $h_A$의 사상도는 $-1$이고 $1$이 아니므로 그 항목의 (2)에 의해 $h_A(x) = -x$인 $x$가 있고, $-\lVert Ax \rVert$가 $A$의 음수인 고윳값이다.

**3.** 다음 행렬의 행렬식은 $1$이다.
$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
$Ax = \lambda x$이면 $-x_2 = \lambda x_1$, $x_1 = \lambda x_2$이므로 $(1 + \lambda^2)x_2 = 0$이고, $x_2 = 0$, $x_1 = 0$이다. 그러므로 $A$에는 실수인 고윳값이 없다.

$n$이 홀수이면 $(-1)^{n+1} = 1$이다. $\det A < 0$이면 $h_A$의 사상도 $-1$은 $1$이 아니므로 고정점이 없는 구면의 자기 사상의 (1)과 (2)에 의해 $h_A(x) = x$인 $x$와 $h_A(y) = -y$인 $y$가 모두 있다. 곧 $A$는 양수인 고윳값과 음수인 고윳값을 모두 갖는다.
:::

:::exercise[값이 만나지 않는 두 사상]
$n \ge 1$은 정수이고 $f, g : \mathbb{S}^n \to \mathbb{S}^n$은 연속함수이며, 사상도가 각각 $d$, $d'$이다.
1. $f(x) = g(x)$인 $x \in \mathbb{S}^n$이 없으면 $d = (-1)^{n+1}d'$임을 보여라.
2. $f(x) = -g(x)$인 $x \in \mathbb{S}^n$이 없으면 $d = d'$임을 보여라.
3. $|d| \ne |d'|$이면 $f(x) = g(x)$인 $x$와 $f(y) = -g(y)$인 $y$가 모두 있음을 보여라. $\mathbb{S}^1$에서 $f(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$, $g(x) = (x_1, -x_2)$일 때 그런 $x$와 $y$를 하나씩 찾아라.
:::

:::solution
**1.** $\mathbb{S}^n$의 대척 사상을 $a$라 하자. 가정에 의해 모든 $x$에서 $(a \circ g)(x) = -g(x) \ne -f(x)$이다. $\mathbb{S}^n$은 거리공간이므로 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)을 두 함수 $f$와 $a \circ g$에 쓰면 $f$는 $a \circ g$와 호모토픽하다. [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (3)과 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (2), (4)에 의해 $d = (-1)^{n+1}d'$이다.

**2.** 가정은 모든 $x$에서 $g(x) \ne -f(x)$라는 것이므로 ℝⁿ⁺¹ 의 단위구면의 (3)에 의해 $f$는 $g$와 호모토픽하고, 구면 사이 사상의 사상도의 (2)에 의해 $d = d'$이다.

**3.** $|d| \ne |d'|$이면 $d \ne d'$이고 $d \ne (-1)^{n+1}d'$이므로 1과 2의 대우에 의해 두 점이 모두 있다.

예에서 $f$의 사상도는 [[degree-examples|사상도의 계산]]의 (2)에 의해 $2$이고, $g$의 사상도는 좌표의 부호와 자리를 바꾸는 사상의 사상도의 (2)에 의해 $-1$이다. $x = (1, 0)$이면 $f(x) = (1, 0) = g(x)$이다. $y = (-1, 0)$이면 $f(y) = (1, 0)$이고 $g(y) = (-1, 0)$이므로 $f(y) = -g(y)$이다.
:::

:::exercise[마주 보는 점에서 값이 같은 사상]
$n \ge 1$은 정수이고 $f : \mathbb{S}^n \to \mathbb{S}^n$은 연속함수이며 사상도가 $d$이다.
1. $n$이 짝수이고 모든 $x$에서 $f(-x) = f(x)$이면 $d = 0$임을 보여라.
2. $n$이 짝수이고 $d \ne 0$이면 $f(-x) = -f(x)$인 $x \in \mathbb{S}^n$이 있음을 보여라.
3. $n = 1$에서 1이 거짓임을 보여라. $n = 1$에서 2의 결론이 성립하지 않는 $f$로서 $d \ne 0$인 것도 하나 들어라.
:::

:::solution
**1.** 대척 사상을 $a$라 하면 가정은 $f \circ a = f$이다. $n$이 짝수이면 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (3)에 의해 $a$의 사상도는 $-1$이므로 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (4)에 의해 $-d = d$이고, $d = 0$이다.

**2.** 그런 $x$가 없다고 하자. 모든 $x$에서 $(f \circ a)(x) = f(-x) \ne -f(x)$이므로 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)에 의해 $f$는 $f \circ a$와 호모토픽하다. 구면 사이 사상의 사상도의 (2)와 (4)에 의해 $d = -d$이고 $d = 0$이다. 이것은 가정에 어긋난다.

**3.** $\mathbb{S}^1$에서 $f(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$로 두자. $x$를 $-x$로 바꾸어도 값이 같으므로 1의 가정 가운데 "$n$이 짝수"만 빠졌는데, [[degree-examples|사상도의 계산]]의 (2)에 의해 $f$의 사상도는 $2$이다. 또 모든 $x$에서 $f(-x) = f(x)$이고 $f(x) \ne 0$이므로 $f(-x) = -f(x)$인 $x$는 없다. 따라서 이 $f$는 2의 결론이 성립하지 않으면서 $d \ne 0$인 예이기도 하다.
:::

:::exercise[반대칭행렬이 주는 접벡터장]
$m \ge 1$은 정수이고 $A$는 $m \times m$ 반대칭행렬이다. 곧 $A^T = -A$이다([[skew-symmetric-linear-system|반대칭 계수의 선형계]]).
1. 모든 $x \in \mathbb{R}^m$에서 $\langle Ax, x \rangle = 0$임을 보여라.
2. $m$이 홀수이면 $A$는 가역이 아님을 구면 위의 접벡터장에 관한 정리로 보여라.
3. $A$가 가역이면 $\det A > 0$임을 사상도로 보여라. 다음 행렬에서 확인하고, 이 행렬이 $\mathbb{S}^3$ 위에 주는 접벡터장이 어디서도 $0$이 아님을 말하라.
   $$
   A = \begin{pmatrix} 0 & 1 & 2 & 0 \\ -1 & 0 & 0 & 3 \\ -2 & 0 & 0 & 1 \\ 0 & -3 & -1 & 0 \end{pmatrix}
   $$
:::

:::solution
**1.** [[adjoint-map|수반사상]]의 (4)와 수반사상의 정의에 의해 $\langle Ax, x \rangle = \langle x, A^Tx \rangle$이다. 오른쪽은 $\langle x, -Ax \rangle = -\langle Ax, x \rangle$이므로 $2\langle Ax, x \rangle = 0$이다.

**2.** $m = 1$이면 $A = (a)$이고 $a = -a$이므로 $a = 0$이어서 $A$는 가역이 아니다. $m \ge 3$이 홀수이면 $n = m - 1$은 $2$ 이상인 짝수이다. $x \in \mathbb{S}^n$에서의 값이 $Ax$인 함수는 연속이고 1에 의해 $\mathbb{S}^n$ 위의 접벡터장이다. [[tangent-vector-fields-on-spheres|구면 위의 접벡터장]]의 (4)에 의해 $Ax = 0$인 $x \in \mathbb{S}^n$이 있고, $x \ne 0$이므로 $A$는 가역이 아니다.

**3.** $A$가 가역이면 2에 의해 $m$은 짝수이고, $n = m - 1 \ge 1$이다. $f(x) = \lVert Ax \rVert^{-1}Ax$로 정한 $f : \mathbb{S}^n \to \mathbb{S}^n$은 [[degree-examples|사상도의 계산]]의 (1)에 의해 연속이고, 그 사상도는 $\det A$의 부호를 붙인 $1$이다. 1에 의해 $\langle f(x), x \rangle = 0$이다. $f(x) = -x$이면 $\langle f(x), x \rangle = -1$이므로 그런 $x$는 없다. [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (2)에 의해 $f$의 사상도는 $1$이고, 따라서 $\det A > 0$이다.

주어진 행렬은 $A^T = -A$이다. $Ax = 0$이면 $x_2 + 2x_3 = 0$, $3x_2 + x_3 = 0$에서 $x_2 = x_3 = 0$이고, $-x_1 + 3x_4 = 0$, $-2x_1 + x_4 = 0$에서 $x_1 = x_4 = 0$이다. 그러므로 $A$는 가역이고, $x$에 $Ax$를 대응시키는 접벡터장은 $\mathbb{S}^3$의 어디서도 $0$이 아니다. 첫째 행으로 전개하면
$$
\begin{aligned}
\det A &= -1 \cdot \begin{vmatrix} -1 & 0 & 3 \\ -2 & 0 & 1 \\ 0 & -1 & 0 \end{vmatrix} \\
&\quad + 2 \cdot \begin{vmatrix} -1 & 0 & 3 \\ -2 & 0 & 1 \\ 0 & -3 & 0 \end{vmatrix} \\
&= -1 \cdot 5 + 2 \cdot 15 = 25
\end{aligned}
$$
로 양수이다.
:::

:::exercise[두 번 합성하면 대척 사상이 되는 사상]
$n \ge 1$은 정수이고, $\mathbb{S}^n$의 대척 사상을 $a$라 하자.
1. $n$이 짝수이면, $f \circ f$가 $a$와 호모토픽한 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$은 없음을 보여라.
2. $n$이 홀수이면 $f \circ f = a$인 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$이 있음을 보여라.
3. $n$이 무엇이든, $f \circ f$가 한 좌표의 부호만 바꾸는 함수와 호모토픽한 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$은 없음을 보여라.
:::

:::solution
**1.** $f$의 사상도를 $d$라 하자. [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (2)와 (4), [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (3)에 의해 $d^2 = (-1)^{n+1} = -1$이어야 하는데, 정수의 제곱은 음수가 아니다.

**2.** 좌표의 부호와 자리를 바꾸는 사상의 사상도의 (5)의 $v$를 $f$로 두자. $n = 2k - 1$이고 $1 \le j \le k$이면
$$
\begin{aligned}
v(v(x))_{2j-1} &= -v(x)_{2j} = -x_{2j-1}, \\
v(v(x))_{2j} &= v(x)_{2j-1} = -x_{2j}
\end{aligned}
$$
이므로 모든 $x$에서 $v(v(x)) = -x$이다. 곧 $f \circ f = a$이다.

**3.** 한 좌표의 부호만 바꾸는 함수의 사상도는 좌표의 부호와 자리를 바꾸는 사상의 사상도의 (2)에 의해 $n$과 관계없이 $-1$이다. 1과 같이 $d^2 = -1$이 되어 모순이다.
:::

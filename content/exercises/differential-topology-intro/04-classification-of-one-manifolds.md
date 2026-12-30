---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[구면을 평면으로 자른 원과 그 조각]
$$
\begin{aligned}
M = \{x \in \mathbb{R}^3 : {} &\lVert x \rVert = 5, \\
&x_1 + 2x_2 + 2x_3 = 9\}
\end{aligned}
$$
이고 $c = (1, 2, 2)$, $u = \tfrac{1}{3}(2, 1, -2)$, $w = \tfrac{1}{3}(2, -2, 1)$이라 하자.

1. $M = \{c + 4(\cos\theta)u + 4(\sin\theta)w : \theta \in \mathbb{R}\}$임을 보이고, $M$이 콤팩트 연결 $1$차원 다양체임을 보여라.
2. $\gamma(0) = c + 4u$, $\gamma'(0) = w$인 $M$ 안의 단위 속력 곡선 $\gamma : \mathbb{R} \to M$을 적고, [[closed-one-manifold-is-a-circle|경계가 없는 콤팩트 연결 1차원 다양체]]의 (1)의 $L$을 구하라.
3. $K = \{x \in M : 2x_1 - 2x_2 + x_3 \ge 6\}$이 경계가 있는 콤팩트 연결 $1$차원 다양체임을 보이고, [[one-manifold-with-boundary-is-an-interval|경계가 있는 콤팩트 연결 1차원 다양체]]의 (1)의 $\ell$, 경계점 둘, 각 경계점의 바깥쪽 단위벡터를 구하라.
:::

:::solution
$\tfrac{1}{3}c$, $u$, $w$는 $\mathbb{R}^3$의 정규직교 기저이고 $\lVert c \rVert = 3$이다.

1. $x = \alpha c + \beta u + \delta w$로 쓰면 $x_1 + 2x_2 + 2x_3 = \langle x, c \rangle = 9\alpha$이고 $\lVert x \rVert^2 = 9\alpha^2 + \beta^2 + \delta^2$이다. 두 조건은 $\alpha = 1$, $\beta^2 + \delta^2 = 16$이 되므로 $M$은 말한 꼴이고, $\mathbb{R}$의 연속 상이므로 연결이다. $M$은 닫혀 있고 유계이므로 콤팩트이다. $f(x) = (\lVert x \rVert^2, \langle x, c \rangle)$으로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^2$에서 $M = f^{-1}((25, 9))$이고, $x \in M$에서 $Df(x)v = (2\langle x, v \rangle, \langle c, v \rangle)$이다. $\lVert x \rVert = 5 \ne 3$이고 $\alpha = 1$이므로 $x$는 $c$의 실수배가 아니다. 따라서 $Df(x)$는 전사이고 [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $M$은 $1$차원 다양체이다.

2. $\gamma(t) = c + 4\cos(\tfrac{t}{4})u + 4\sin(\tfrac{t}{4})w$이면
   $$
   \gamma'(t) = -\sin(\tfrac{t}{4})u + \cos(\tfrac{t}{4})w
   $$
   이므로 노름이 $1$이고 $\gamma'(0) = w$이다. $\gamma(s) = \gamma(t)$인 것은 정확히 $\tfrac{1}{4}(s - t)$가 $2\pi$의 정수배일 때이므로 $L = 8\pi$이다. 반지름이 $4$인 원의 둘레이다.

3. $g(x) = 2x_1 - 2x_2 + x_3 - 6 = 3\langle x, w \rangle - 6$이라 하면 $g(\gamma(t)) = 12\sin(\tfrac{t}{4}) - 6$이다. $0 \le t \le 8\pi$에서 $g(\gamma(t)) \ge 0$인 것은 $\sin(\tfrac{t}{4}) \ge \tfrac{1}{2}$, 곧 $\tfrac{2\pi}{3} \le t \le \tfrac{10\pi}{3}$일 때이다. 두 끝에서 $g \circ \gamma$의 미분계수 $3\cos(\tfrac{t}{4})$는 $\tfrac{3\sqrt{3}}{2}$과 $-\tfrac{3\sqrt{3}}{2}$이고 $0$이 아니므로 $0$은 $g|_M$의 정칙값이다. [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의해 $K$는 경계가 있는 $1$차원 다양체이고, $M$에서 닫혀 있으므로 콤팩트이며, 닫힌구간의 연속 상이므로 연결이다. $\delta(t) = \gamma(t + \tfrac{2\pi}{3})$는 $K$를 끝에서 끝까지 한 번 지나는 단위 속력 곡선이므로
   $$
   \ell = \tfrac{10\pi}{3} - \tfrac{2\pi}{3} = \tfrac{8\pi}{3}
   $$
   이다. 경계점은 $\varepsilon = 1$, $-1$에서
   $$
   \begin{aligned}
   p_\varepsilon &= c + 2\sqrt{3}\,\varepsilon u + 2w \\
   &= \tfrac{1}{3}\bigl(7 + 4\sqrt{3}\,\varepsilon,\ 2 + 2\sqrt{3}\,\varepsilon, \\
   &\qquad 8 - 4\sqrt{3}\,\varepsilon\bigr)
   \end{aligned}
   $$
   이다. $\gamma$는 $p_1$에서 들어가 $p_{-1}$로 나오므로 바깥쪽 단위벡터는 $p_1$에서 $-\gamma'(\tfrac{2\pi}{3}) = \tfrac{1}{2}u - \tfrac{\sqrt{3}}{2}w$, $p_{-1}$에서 $\gamma'(\tfrac{10\pi}{3}) = -\tfrac{1}{2}u - \tfrac{\sqrt{3}}{2}w$이다.
:::

:::exercise[구면 위의 $x_3^2 + x_1$]
$f : \mathbb{S}^2 \to \mathbb{R}$를 $f(x) = x_3^2 + x_1$로 정하고, 실수 $c$에 대하여 $F_c = f^{-1}(c)$라 하자.

1. $f$의 임계점이 $e_1$, $-e_1$, $(\tfrac{1}{2}, 0, \tfrac{\sqrt{3}}{2})$, $(\tfrac{1}{2}, 0, -\tfrac{\sqrt{3}}{2})$임을 보이고 임계값을 구하라.
2. $x \in F_c$인 것은 정확히 다음 두 식이 성립할 때임을 보여라.
   $$
   \begin{aligned}
   (x_1 - \tfrac{1}{2})^2 + x_2^2 &= \tfrac{5}{4} - c, \\
   x_3^2 &= c - x_1
   \end{aligned}
   $$
3. $1 < c < \tfrac{5}{4}$이면 $F_c$의 연결 성분은 둘, $-1 < c < 1$이면 하나이고 모두 $\mathbb{S}^1$과 매끄럽게 미분동형임을 보여라.
4. $F_1$은 $0$ 이상인 어떤 정수 $d$에 대해서도 $d$차원 다양체가 아님을 보여라.
:::

:::solution
1. $d_xf(v) = v_1 + 2x_3v_3$이고 이것이 $T_x\mathbb{S}^2 = \{v : \langle x, v \rangle = 0\}$에서 $0$인 것은 정확히 $(1, 0, 2x_3)$이 $x$의 실수배일 때이다. $(1, 0, 2x_3) = \lambda x$이면 $\lambda x_1 = 1$이므로 $\lambda \ne 0$이고 $x_2 = 0$이다. $x_3 = 0$이면 $x = \pm e_1$이다. $x_3 \ne 0$이면 $\lambda = 2$, $x_1 = \tfrac{1}{2}$, $x_3^2 = \tfrac{3}{4}$이다. 이 네 점은 모두 조건을 만족하고, 값은 $f(e_1) = 1$, $f(-e_1) = -1$, 나머지 둘에서 $\tfrac{3}{4} + \tfrac{1}{2} = \tfrac{5}{4}$이다. 임계값은 $-1$, $1$, $\tfrac{5}{4}$이다.

2. $\lVert x \rVert = 1$과 $x_3^2 + x_1 = c$는 $x_3^2 = c - x_1$과 $x_1^2 + x_2^2 + c - x_1 = 1$과 같고, 뒤의 식을 완전제곱으로 고치면 첫째 식이다.

3. 두 경우 모두 $c$는 정칙값이므로 [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)과 (3)에 의해 $F_c$는 콤팩트 $1$차원 다양체이다. $r = \sqrt{\tfrac{5}{4} - c} > 0$이라 하면 2에 의해 $F_c$는
   $$
   (\tfrac{1}{2} + r\cos\theta,\ r\sin\theta,\ \pm\sqrt{h(\theta)})
   $$
   꼴의 점 전체이다. 여기서 $h(\theta) = c - \tfrac{1}{2} - r\cos\theta$이고 $\theta$는 $h(\theta) \ge 0$인 실수이다. 또
   $$
   (c - \tfrac{1}{2})^2 - r^2 = c^2 - 1
   $$
   이다.

   $1 < c < \tfrac{5}{4}$이면 $c - \tfrac{1}{2} > r$이므로 $h$는 늘 양수이다. $x_3 > 0$인 부분과 $x_3 < 0$인 부분은 각각 $\mathbb{R}$의 연속 상이므로 연결이고, $x_3 = 0$인 점이 없으므로 둘 다 $F_c$에서 열려 있고 공집합이 아니다. 따라서 이 둘이 연결 성분이다.

   $-1 < c < 1$이면 $|c - \tfrac{1}{2}| < r$이므로 $\cos\alpha = (c - \tfrac{1}{2})/r$인 $\alpha \in (0, \pi)$가 있다. $0 \le \theta \le 2\pi$에서 $h(\theta) \ge 0$인 것은 $\alpha \le \theta \le 2\pi - \alpha$일 때이다. $F_c$는 이 닫힌구간의 두 연속 상($x_3 \ge 0$인 쪽과 $x_3 \le 0$인 쪽)의 합집합이고, 두 상은 $\theta = \alpha$인 점($x_3 = 0$)에서 만난다. [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 $F_c$는 연결이다.

   각 연결 성분은 [[components-of-a-manifold|다양체의 연결 성분]]의 (2)와 (3)에 의해 콤팩트 연결 $1$차원 다양체이므로 [[closed-one-manifold-is-a-circle|경계가 없는 콤팩트 연결 1차원 다양체]]의 (3)에 의해 $\mathbb{S}^1$과 매끄럽게 미분동형이다.

4. 모든 실수 $t$에서 $\gamma(t) = (\cos^2 t,\ \cos t\sin t,\ \sin t)$는 $\lVert \gamma(t) \rVert = 1$이고 $f(\gamma(t)) = 1$이므로 $F_1$의 점이다. $\gamma(0) = \gamma(\pi) = e_1$이고
   $$
   \begin{aligned}
   \gamma'(0) &= (0, 1, 1), \\
   \gamma'(\pi) &= (0, 1, -1)
   \end{aligned}
   $$
   이다. $F_1$이 $d$차원 다양체이면 일차독립인 두 벡터가 $T_{e_1}F_1$에 들므로 $d \ge 2$이다. 한편 $F_1 - \{e_1\}$의 점은 모두 $f$의 정칙점이고 예를 들어 $e_3$이 그런 점이므로, 정칙값의 역상의 (4)에 의해 $F_1 - \{e_1\}$은 공집합이 아닌 $1$차원 다양체이다. 이것은 $F_1$에서 열린집합이므로 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (4)에 의해 $d = 1$이다. 모순이다.
:::

:::exercise[한 점과 접벡터를 고정하는 직교행렬]
$M \subseteq \mathbb{R}^N$은 경계가 있는 연결 $1$차원 다양체이고(경계는 공집합이어도 된다), $A$는 $N \times N$ 직교행렬이며 $\{Ax : x \in M\} = M$이라 하자.

1. $p \in M$이고 $v \in T_pM$이 단위벡터이며 $Ap = p$, $Av = v$이면 모든 $x \in M$에서 $Ax = x$임을 보여라.
2. $M$이 콤팩트이고 $\operatorname{bdry} M \ne \emptyset$이면 모든 $x \in M$에서 $A^2x = x$임을 보여라.
3. $M$이 연결이라는 가정을 빼면 1의 결론이 성립하지 않을 수 있고, $\operatorname{bdry} M \ne \emptyset$이라는 가정을 빼면 2의 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
$A$가 직교행렬이므로 $\lVert Ax \rVert = \lVert x \rVert$이고, $\gamma$가 $M$ 안의 단위 속력 곡선이면 $t$에서의 값이 $A\gamma(t)$인 곡선도 $M$ 안의 단위 속력 곡선이며 $t$에서의 미분계수는 $A\gamma'(t)$이다.

1. $\gamma : J \to M$을 [[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 (7)의 $(p, v)$의 단위 속력 최대 곡선이라 하자. $t$에서의 값이 $A\gamma(t)$인 곡선 $J \to M$은 $0$에서의 값이 $Ap = p$이고 미분계수가 $Av = v$이다. 같은 항목의 (4)의 (i)에 의해 모든 $t \in J$에서 $A\gamma(t) = \gamma(t)$이다. (7)의 (ii)에 의해 $\gamma(J)$는 $p$를 포함하는 $M$의 연결 성분이고, $M$이 연결이므로 $\gamma(J) = M$이다.

2. $x$에서의 값이 $Ax$인 함수 $h : M \to M$은 매끄러운 미분동형이다(역함수의 값은 $A^Tx$이다). [[manifold-with-boundary|경계가 있는 다양체]]의 (7)에 의해 $h(\operatorname{bdry} M) = \operatorname{bdry} M$이고, [[one-manifold-with-boundary-is-an-interval|경계가 있는 콤팩트 연결 1차원 다양체]]의 (1)에 의해 $\operatorname{bdry} M$은 두 점 $p$, $q$로 이루어진다. $Ap = p$이면 $A^2p = p$이고, $Ap = q$이면 $h$가 단사이므로 $Aq = p$이고 역시 $A^2p = p$이다.

   $B = A^2$은 직교행렬이고 $\{Bx : x \in M\} = M$이다. $v$를 $p$에서의 안쪽 단위벡터라 하자. $T_pM$은 $1$차원이므로 그 단위벡터는 $v$와 $-v$뿐이고 $-v$는 바깥쪽이다. $x$에서의 값이 $Bx$인 $M$의 미분동형은 $p$를 $p$로 보내므로 경계가 있는 다양체의 (7)에 의해 $Bv$는 $p$에서 안쪽인 단위벡터이고, 따라서 $Bv = v$이다. 1을 $B$에 쓰면 모든 $x \in M$에서 $A^2x = x$이다.

3. $M = \{x \in \mathbb{R}^2 : x_2 \in \{-1, 0, 1\}\}$은 나란한 세 직선이고 연결이 아닌 $1$차원 다양체이다. $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$은 $M$을 $M$으로 옮기고 $p = 0$과 $v = e_1$을 고정하지만 $(0, 1)$을 $(0, -1)$로 보낸다. 2에 대해서는 $M = \mathbb{S}^1$과 $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$을 잡는다. $A^2 = -I_2$이므로 $A^2x = x$인 $x \in \mathbb{S}^1$은 없다.
:::

:::exercise[왼쪽 벽과 오른쪽 벽 사이의 곡선들]
$q$는 자연수이고 $M \subseteq \mathbb{R}^{1+q}$는 경계가 있는 콤팩트 $1$차원 다양체이며, 모든 $x \in M$에서 $0 \le x_1 \le 1$이고
$$
\operatorname{bdry} M = \{x \in M : x_1 \in \{0, 1\}\}
$$
이라 하자. $x_1 = 0$인 $M$의 점의 개수를 $a$, $x_1 = 1$인 $M$의 점의 개수를 $b$라 한다.

1. $a$와 $b$가 둘 다 짝수이거나 둘 다 홀수임을 보여라.
2. $a$가 홀수이면, $x_1 = 0$인 점과 $x_1 = 1$인 점을 모두 갖는 $M$의 연결 성분이 있음을 보여라.
3. $a$와 $b$가 짝수이고 $0$이 아니면 그런 연결 성분이 없을 수 있음을 $q = 1$에서 보여라.
4. $\operatorname{bdry} M$에 관한 가정을 빼면 1이 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. [[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (2)에 의해 $\operatorname{bdry} M$은 유한집합이고 원소의 개수 $a + b$는 짝수이다.

2. 그런 연결 성분이 없다고 하자. $x_1 = 0$인 점 $p$의 짝 $p^*$는 $p$와 같은 연결 성분에 드는 경계점이므로 $p^*$에서도 첫째 좌표가 $0$이다. 1차원 다양체의 경계점은 짝수 개의 (3)에 의해 $p^* \ne p$이고 $(p^*)^* = p$이므로, $x_1 = 0$인 점들은 둘씩 짝지어지고 $a$는 짝수이다. $a$가 홀수라는 데 어긋난다.

3. 두 벽에 붙은 반원 둘의 합집합
   $$
   \begin{aligned}
   M = {} &\{x : \lVert x \rVert = \tfrac{1}{4},\ x_1 \ge 0\} \\
   &\cup \{x : \lVert x - e_1 \rVert = \tfrac{1}{4}, \\
   &\qquad x_1 \le 1\} \subseteq \mathbb{R}^2
   \end{aligned}
   $$
   을 잡는다. 각각은 원에 [[manifold-with-boundary|경계가 있는 다양체]]의 (8)을 쓴 것이고, 만나지 않는 두 콤팩트 집합이므로 $M$은 가정을 만족한다. $a = b = 2$이지만 두 반원이 연결 성분이고, 어느 것도 두 벽에 모두 닿지 않는다.

4. $M = \{(t, 0) : 0 \le t \le \tfrac{1}{2}\}$을 잡는다. $\operatorname{bdry} M = \{(0, 0), (\tfrac{1}{2}, 0)\}$이고 $a = 1$, $b = 0$이다. 벽에 닿지 않고 끝나는 점이 있어 짝이 맞지 않는다.
:::

:::exercise[계수가 변하는 삼차방정식의 근이 그리는 곡선]
실수 $c$에 대하여
$$
\begin{aligned}
&M_c = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1, \\
&\quad x_2^3 - 3(2x_1 - 1)x_2 = c\}
\end{aligned}
$$
라 하자. $x_1 = 0$에서는 방정식이 $x_2^3 + 3x_2 = c$이고 $x_1 = 1$에서는 $x_2^3 - 3x_2 = c$이다.

1. $0 < c < 2$이면 $M_c$가 $[0, 1]$과 매끄럽게 미분동형인 두 집합의 서로 만나지 않는 합집합임을 보여라. ($x_1$을 $x_2$의 함수로 풀어라.)
2. $0 < c < 2$일 때 $M_c$의 경계점은 $x_1 = 0$과 $x_1 = 1$에 각각 몇 개이고, 어떻게 짝지어지는가?
3. $M_0$와 $M_2$는 경계가 있는 $1$차원 다양체가 아님을 보여라.
:::

:::solution
$c \ne 0$이면 $M_c$에 $x_2 = 0$인 점이 없고, 방정식은 $x_1 = \varphi(x_2)$와 같다. 여기서 $y \ne 0$에 대하여
$$
\varphi(y) = \tfrac{1}{2} + \tfrac{1}{6}\Bigl(y^2 - \frac{c}{y}\Bigr)
$$
이다. $0 \le \varphi(y) \le 1$인 것은 $-3 \le y^2 - c/y \le 3$인 것과 같다.

1. $\alpha(y) = y^3 + 3y$, $\beta(y) = y^3 - 3y$라 하자. $\alpha$는 순증가이고, $\beta$는 $y \le -1$과 $y \ge 1$에서 순증가, $-1 \le y \le 1$에서 순감소이며 $\beta(-1) = 2$, $\beta(1) = -2$이다.

   $y > 0$이면 조건은 $\beta(y) \le c \le \alpha(y)$이다. $\alpha(y_1) = c$인 $y_1 > 0$이 하나 있고 $c \le \alpha(y)$인 것은 $y \ge y_1$일 때이다. $0 < y \le 1$에서 $\beta(y) < 0$이므로 $\beta(y_2) = c$인 $y_2 > 0$은 하나이고 $\beta(y) \le c$인 것은 $y \le y_2$일 때이다. $\beta(y_1) < \alpha(y_1) = c$이므로 $y_1 < y_2$이다.

   $y < 0$이면 $y^2 - c/y > 0$이므로 조건은 $y^2 - c/y \le 3$, 곧 $\beta(y) \ge c$이다. $0 < c < 2$이므로 $\beta(y_3) = \beta(y_4) = c$이고 $y_3 < -1 < y_4 < 0$인 $y_3$, $y_4$가 하나씩 있고, 조건은 $y_3 \le y \le y_4$이다.

   따라서 $M_c$는
   $$
   \begin{aligned}
   C_1 &= \{(\varphi(y), y) : y_1 \le y \le y_2\}, \\
   C_2 &= \{(\varphi(y), y) : y_3 \le y \le y_4\}
   \end{aligned}
   $$
   의 합집합이다. $C_1$에서는 $x_2 > 0$, $C_2$에서는 $x_2 < 0$이므로 둘은 만나지 않는다. $\varphi$는 $y \ne 0$에서 매끄럽고 $y$에서의 값이 $(\varphi(y), y)$인 함수의 역함수는 둘째 좌표를 읽는 것이므로, $C_1$과 $C_2$는 닫힌구간과, 따라서 $[0, 1]$과 매끄럽게 미분동형이다.

2. [[one-manifold-with-boundary-is-an-interval|경계가 있는 콤팩트 연결 1차원 다양체]]의 (2)에 의해 $C_1$과 $C_2$의 경계점은 구간의 끝에 해당하는 점이다. $\alpha(y) = c$이면 $\varphi(y) = 0$이고 $\beta(y) = c$이면 $\varphi(y) = 1$이므로, 경계점은 $x_1 = 0$에 $(0, y_1)$ 한 개, $x_1 = 1$에 $(1, y_2)$, $(1, y_3)$, $(1, y_4)$ 세 개이다. $(0, y_1)$의 짝은 $(1, y_2)$이고 $(1, y_3)$의 짝은 $(1, y_4)$이다. $x_1$이 커지는 동안 근이 하나이다가 셋이 되고, 새로 생긴 두 근이 한 호의 두 끝이다.

3. ($c = 0$) $M_0$은 선분 $\{(t, 0) : 0 \le t \le 1\}$과 포물선 조각 $\{(\tfrac{1}{2} + \tfrac{1}{6}y^2, y) : |y| \le \sqrt{3}\}$의 합집합이고, 둘은 $p = (\tfrac{1}{2}, 0)$에서만 만난다. $M_0$이 경계가 있는 $1$차원 다양체라 하자. $p$를 지나는 두 곡선의 속도 $e_1$과 $e_2$가 모두 $T_pM_0$에 드는데, [[manifold-with-boundary|경계가 있는 다양체]]의 (4)에 의해 $T_pM_0$은 $1$차원이다. 모순이다.

   ($c = 2$) 1에서 본 $y > 0$인 경우는 $c = 2$에서도 그대로이고, $y < 0$에서 $\beta(y) \ge 2$인 $y$는 $-1$ 하나이다. 따라서 $M_2$는 호 하나와 점 $(1, -1)$의 합집합이고, 이 점은 $M_2$의 다른 점들과 떨어져 있다. $M_2$가 경계가 있는 $1$차원 다양체이면 $(1, -1)$에서 출발하는 $M_2$ 안의 매끄러운 곡선은 처음 얼마 동안 상수이므로 그 점의 접공간은 $\{0\}$인데, 이것은 $1$차원이 아니다. 모순이다.
:::

:::exercise[가역행렬과 유계인 연속함수로 된 연립방정식]
$n$은 자연수이고 $A$는 $n \times n$ 가역행렬이며 $f : \mathbb{R}^n \to \mathbb{R}^n$은 연속이라 하자. 모든 $x \in \mathbb{R}^n$에서 $\lVert f(x) \rVert \le K$인 실수 $K$가 있다고 하자.

1. $Ax = f(x)$인 $x \in \mathbb{R}^n$이 있음을 보여라.
2. 다음 연립방정식의 실수해 $(x_1, x_2)$가 있음을 보이고, 모든 해가 $\lVert x \rVert \le \sqrt{14}$를 만족함을 보여라.
   $$
   \begin{aligned}
   2x_1 + x_2 &= \cos(x_1x_2), \\
   x_1 + x_2 &= \sin(x_1 - x_2)
   \end{aligned}
   $$
3. $A$가 가역이라는 가정을 빼거나 $f$가 유계라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 각각 보여라.
:::

:::solution
1. $A^{-1}$의 열을 $b_1, \dots, b_n$이라 하고 $s = \lVert b_1 \rVert + \cdots + \lVert b_n \rVert$로 두자. $y \in \mathbb{R}^n$이면
   $$
   \begin{aligned}
   \lVert A^{-1}y \rVert &= \lVert y_1b_1 + \cdots + y_nb_n \rVert \\
   &\le s\lVert y \rVert
   \end{aligned}
   $$
   이다. $r = sK + 1$이라 하면 $K \ge 0$이므로 $r > 0$이고, $x \in C(0, 1)$에서
   $$
   h(x) = r^{-1}A^{-1}f(rx)
   $$
   로 정한 $h$는 연속이며 $\lVert h(x) \rVert \le r^{-1}sK < 1$이다. 곧 $h : C(0, 1) \to C(0, 1)$이다. [[no-smooth-retraction-onto-the-boundary|경계로의 매끄러운 수축사상은 없다]]의 (3)에 의해 $h(x) = x$인 $x \in C(0, 1)$이 있다. $z = rx$로 두면 $z = A^{-1}f(z)$, 곧 $Az = f(z)$이다.

2. $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$은 행렬식이 $1$이므로 가역이고, 오른쪽을 늘어놓은 $f(x)$는 연속이며 $\lVert f(x) \rVert \le \sqrt{2}$이다. 1에 의해 해가 있다. $A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$이므로 해 $x$는 $y = f(x)$에 대하여 $x = (y_1 - y_2,\ -y_1 + 2y_2)$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $x_1^2 \le 2\lVert y \rVert^2$, $x_2^2 \le 5\lVert y \rVert^2$이므로 $\lVert x \rVert^2 \le 7\lVert y \rVert^2 \le 14$이다.

3. $A$가 영행렬이고 $f$가 모든 값이 $e_1$인 상수함수이면 $f$는 유계이지만 $Ax = f(x)$인 $x$는 없다. $A = I_n$이고 $f(x) = x + e_1$이면 $A$는 가역이지만 $f$는 유계가 아니고, $x = x + e_1$인 $x$는 없다.
:::

:::exercise[둘레를 조금만 옮기는 사상의 상]
$n$은 자연수이고 $0 \le \delta < 1$이다. $g : C(0, 1) \to \mathbb{R}^n$은 연속이고 $\lVert x \rVert = 1$인 모든 $x$에서 $\lVert g(x) - x \rVert \le \delta$라 하자. $C(0, r)$는 $\mathbb{R}^n$의 닫힌 공이고 $C(0, 0) = \{0\}$으로 읽는다.

1. $C(0, 1 - \delta) \subseteq g(C(0, 1))$임을 보여라. (값 $y$를 갖지 않는다고 하고 $-\lVert g(x) - y \rVert^{-1}(g(x) - y)$를 생각하라.)
2. 모든 $\delta$에서 $1 - \delta$를 더 큰 수로 바꿀 수 없음을 보여라.
3. $\lVert x \rVert = 1$에서 $g(x) = x$이어도 $g(C(0, 1))$이 $C(0, 1)$보다 클 수 있음을 $g(x) = (2 - \lVert x \rVert^2)x$로 보여라.
4. $\lVert x \rVert = 1$에서의 가정을 "$\lVert g(x) \rVert = 1$"로 바꾸면 $g(C(0, 1))$이 $0$을 원소로 갖지 않을 수 있음을 보여라.
:::

:::solution
1. $\lVert y \rVert \le 1 - \delta$이고 $y \notin g(C(0, 1))$이라 하자. $V(x) = g(x) - y$는 $C(0, 1)$에서 $0$이 되지 않는 연속함수이므로 $h(x) = -\lVert V(x) \rVert^{-1}V(x)$는 연속함수 $h : C(0, 1) \to C(0, 1)$이고 모든 값의 노름이 $1$이다. [[no-smooth-retraction-onto-the-boundary|경계로의 매끄러운 수축사상은 없다]]의 (3)에 의해 $h(x) = x$인 $x$가 있고, $\lVert x \rVert = \lVert h(x) \rVert = 1$이다. $V(x) = -\lVert V(x) \rVert x$이므로 $\langle V(x), x \rangle = -\lVert V(x) \rVert < 0$이다. 그런데 $\lVert x \rVert = 1$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
   $$
   \begin{aligned}
   &\langle V(x), x \rangle \\
   &\quad = \langle x, x \rangle + \langle g(x) - x, x \rangle \\
   &\qquad - \langle y, x \rangle \\
   &\quad \ge 1 - \delta - (1 - \delta) = 0
   \end{aligned}
   $$
   이다. 모순이다.

2. $g(x) = (1 - \delta)x$이면 $\lVert x \rVert = 1$에서 $\lVert g(x) - x \rVert = \delta$이고 $g(C(0, 1)) = C(0, 1 - \delta)$이다. $r > 1 - \delta$이면 $C(0, r)$는 이 상에 포함되지 않는다.

3. $\lVert x \rVert = 1$이면 $g(x) = x$이다. $\lVert x \rVert = \sqrt{2/3}$이면
   $$
   \lVert g(x) \rVert = \tfrac{4}{3}\sqrt{\tfrac{2}{3}} = \sqrt{\tfrac{32}{27}} > 1
   $$
   이므로 $g(x) \notin C(0, 1)$이다. 1은 상이 $C(0, 1)$을 포함한다는 것만 말한다.

4. 모든 값이 $e_1$인 상수함수 $g$는 $\lVert x \rVert = 1$에서 $\lVert g(x) \rVert = 1$이지만 상은 $\{e_1\}$이다. 이때 $x = -e_1$에서 $\lVert g(x) - x \rVert = 2$이다.
:::

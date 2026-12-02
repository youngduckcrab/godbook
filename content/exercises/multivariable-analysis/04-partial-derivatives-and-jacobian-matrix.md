---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, 연습문제 5.3.19 의 (b), trench_real_analysis.tex:23907–23921 — 문제 '방향의 미분계수가 가장 큰 방향'과 같은 발상(방향의 미분계수가 가장 큰 단위벡터를 찾기)"
added: 2026-12-02
---

:::exercise[|x₁| + x₂ 의 편도함수]
$g(x) = |x_1| + x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. 모든 점 $p$에서 $\partial_2 g(p)$가 있고 $1$임을 보여라.
2. $\partial_1 g(p)$가 있는 것은 정확히 $p_1 \ne 0$일 때이고, 그때 $\partial_1 g(p)$는 $p_1 > 0$이면 $1$, $p_1 < 0$이면 $-1$임을 보여라.
3. $g$가 미분가능한 점은 정확히 $p_1 \ne 0$인 점임을 보여라.
:::

:::solution
방향으로 미분가능, 편도함수와 함수 $\alpha_r$은 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, "편도함수 (n)"은 그 항목의 번호이다. 실함수의 미분은 [[derivative|미분계수와 도함수]]의 것이다. $\mathbb{R}^2$ 자신이 정의역이므로 모든 양수 $r$와 $-r < t < r$인 모든 $t$에서 $p + tv \in \mathbb{R}^2$이다.

**1.** $v = e_2$이면 $\alpha_r(t) = |p_1| + (p_2 + t) = t + (|p_1| + p_2)$이고, 미분계수와 도함수의 (1)에 의해 $\alpha_r$은 $0$에서 미분가능하며 $\alpha_r'(0) = 1$이다. 따라서 $\partial_2 g(p) = 1$이다.

**2.** $v = e_1$이면 $\alpha_r(t) = |p_1 + t| + p_2$이다.

$p_1 > 0$이면 $r = p_1$로 잡는다. $-r < t < r$이면 $0 < p_1 + t$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $\alpha_r(t) = t + (p_1 + p_2)$이고, 미분계수와 도함수의 (1)에 의해 $\alpha_r'(0) = 1$이다. 편미분의 정의에 의해 $\partial_1 g(p) = 1$이다. $p_1 < 0$이면 $r = -p_1$로 잡으면 $-r < t < r$에서 $p_1 + t < 0$이고 절댓값의 (1)에 의해 $\alpha_r(t) = (-1)t + (p_2 - p_1)$이므로 $\partial_1 g(p) = -1$이다.

$p_1 = 0$이라 하자. 양수 $r$마다 $\alpha_r(t) = |t| + p_2$이다. $\alpha_r$이 $0$에서 미분가능하다면, 값이 $p_2$인 상수함수는 미분계수와 도함수의 (1)에 의해 미분가능하므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (3)에 의해 그 차, 곧 $t$에서의 값이 $|t|$인 $(-r, r)$ 위의 함수가 $0$에서 미분가능해야 한다. 그런데 $-\tfrac{r}{2}$와 $\tfrac{r}{2}$가 $(-r, r)$에 들므로 미분계수와 도함수의 (3)에 의해 이 함수는 $0$에서 미분가능하지 않다. 어느 $r$에서도 $\alpha_r$이 $0$에서 미분가능하지 않으므로 $\partial_1 g(p)$는 없다.

**3.** $V_+ = \{x \in \mathbb{R}^2 : 0 < x_1\}$은 열린집합이다. $x \in V_+$이고 $y \in B(x, x_1)$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|y_1 - x_1| \le \lVert y - x \rVert < x_1$이고, 절댓값의 (8)에 의해 $0 = x_1 - x_1 < y_1$이므로 $B(x, x_1) \subseteq V_+$이기 때문이다. 같은 까닭으로 $V_- = \{x \in \mathbb{R}^2 : x_1 < 0\}$도 열린집합이다($x \in V_-$이면 $B(x, -x_1) \subseteq V_-$).

$k_\pm(x) = \pm x_1 + x_2$로 정한 함수를 보면, $k_\pm e_1$은 $x$를 $\langle (\pm 1, 1), x \rangle e_1$로 보내므로 [[total-derivative|전미분]]의 (5)의 (i)에 의해 선형사상이고, 전미분의 (3)에 의해 모든 점에서 미분가능하다. $p_1 > 0$이면 $p \in V_+$이고 $V_+$ 위에서 절댓값의 (1)에 의해 $ge_1 = k_+e_1$이므로, 전미분의 (4)의 (ii)에 의해 $ge_1$은 $p$에서 미분가능하고, 실숫값 함수의 미분가능의 정의에 의해 $g$는 $p$에서 미분가능하다. $p_1 < 0$이면 $V_-$와 $k_-$로 같다.

$p_1 = 0$이면 2에 의해 $\partial_1 g(p)$가 없으므로, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $g$는 $p$에서 미분가능하지 않다.
:::

:::exercise[제곱 사상의 야코비 행렬과 연산자 노름]
$f(x) = (x_1x_1 - x_2x_2,\ 2x_1x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 생각한다.

1. $f$가 연속미분가능함을 보이고 야코비 행렬 $[Df(p)]$를 구하라.
2. 모든 $p, h \in \mathbb{R}^2$에서 $\lVert Df(p)h \rVert = 2\lVert p \rVert\,\lVert h \rVert$임을 보이고, $\lVert Df(p) \rVert_{\mathrm{op}} = 2\lVert p \rVert$임을 보여라.
3. $Df(p)$가 가역인 것은 정확히 $p \ne 0_{\mathbb{R}^2}$일 때임을 보여라.
:::

:::solution
편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다.

**1.** $\pi_j(x) = x_j$로 정한 좌표 함수에 대하여 $f_1 = \pi_1\pi_1 + (-1)\pi_2\pi_2$, $f_2 = 2\pi_1\pi_2$이다. 편도함수와 방향 미분계수의 (6)의 (ii)에 의해 $\partial_j\pi_k$는 $j = k$일 때 $1$, 아닐 때 $0$이므로, 그 항목의 (5)의 합, 상수배, 곱의 규칙에 의해 모든 점 $x$에서
$$
\begin{aligned}
\partial_1 f_1(x) &= 2x_1, & \partial_2 f_1(x) &= -2x_2, \\
\partial_1 f_2(x) &= 2x_2, & \partial_2 f_2(x) &= 2x_1
\end{aligned}
$$
이다. 이 네 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 (나)에 의해 $f$는 연속미분가능하고, 특히 모든 점에서 미분가능하다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[Df(p)]$의 행은 $(2p_1, -2p_2)$와 $(2p_2, 2p_1)$이다.

**2.** [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)과 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Df(p)h = (2p_1h_1 - 2p_2h_2,\ 2p_2h_1 + 2p_1h_2)$이다. [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)–(K3)으로 전개하면 두 교차항 $-2p_1p_2h_1h_2$와 $2p_1p_2h_1h_2$가 지워져
$$
\begin{aligned}
&(p_1h_1 - p_2h_2)^2 + (p_2h_1 + p_1h_2)^2 \\
&\quad = (p_1^2 + p_2^2)(h_1^2 + h_2^2)
\end{aligned}
$$
이므로, [[standard-inner-product|표준내적]]의 (1)과 노름 (2)에 의해 $\langle Df(p)h, Df(p)h \rangle = 4\lVert p \rVert^2\lVert h \rVert^2$이다. $0 \le 2\lVert p \rVert\,\lVert h \rVert$이고 그 제곱이 오른쪽이므로 노름 (2)에 의해 $\lVert Df(p)h \rVert = 2\lVert p \rVert\,\lVert h \rVert$이다.

[[operator-norm|선형사상의 연산자 노름]]의 (2)의 둘째 문장에 의해 $\lVert Df(p) \rVert_{\mathrm{op}} \le 2\lVert p \rVert$이고, $\lVert e_1 \rVert = 1$이므로 그 항목의 (5)의 (i)에 의해 $2\lVert p \rVert = \lVert Df(p)e_1 \rVert \le \lVert Df(p) \rVert_{\mathrm{op}}$이다. 따라서 $\lVert Df(p) \rVert_{\mathrm{op}} = 2\lVert p \rVert$이다.

**3.** $p \ne 0_{\mathbb{R}^2}$이고 $h \ne 0_{\mathbb{R}^2}$이면 노름 (1)에 의해 $\lVert p \rVert$, $\lVert h \rVert$가 양수이므로 2에 의해 $\lVert Df(p)h \rVert > 0$이고, 노름 (1)에 의해 $Df(p)h \ne 0_{\mathbb{R}^2}$이다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)의 (다)에 의해 $Df(p)$는 가역이다. $p = 0_{\mathbb{R}^2}$이면 2에 의해 $\lVert Df(p)e_1 \rVert = 0$이므로 $Df(p)e_1 = 0_{\mathbb{R}^2}$이고, 같은 판정에 의해 $Df(p)$는 가역이 아니다.
:::

:::exercise[노름의 제곱을 넣은 함수]
$\phi : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한 함수]]이고, $g(x) = \phi(\lVert x \rVert^2)$로 $g : \mathbb{R}^n \to \mathbb{R}$를 정한다.

1. $g$가 연속미분가능하고, 모든 $x \in \mathbb{R}^n$과 $j$에서 $\partial_j g(x) = 2x_j\,\phi'(\lVert x \rVert^2)$임을 보여라.
2. $\phi(t) = tt$일 때 $\partial_j g(x)$를 구하라.
:::

:::solution
연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 실숫값 함수의 미분가능과 그 벡터는 [[total-derivative|전미분]]의 것이다. $e_1$은 $\mathbb{R}^1$의 표준기저이다.

**1. 안쪽 함수.** $q(x) = \lVert x \rVert^2$로 정한 $q : \mathbb{R}^n \to \mathbb{R}$는 [[total-derivative-examples|전미분의 예]]의 (1)에 의해 모든 점 $x$에서 미분가능하고 그 벡터는 $2x$이며, $D(qe_1)(x)h = 2\langle x, h \rangle e_1$이다. [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $\partial_j q(x) = 2x_j$이고, 이 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이다. 연속미분가능한 사상의 (1)에 의해 $q$는 연속미분가능하고, 실숫값 함수의 연속미분가능의 정의에 의해 $qe_1 : \mathbb{R}^n \to \mathbb{R}^1$도 그렇다.

**1. 바깥 함수.** [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (iii), (i)에 의해 $\mathbb{R}$은 열린집합인 구간이고 옮긴 집합은 $U_{\mathbb{R}} = \mathbb{R}^1$이다. $\phi$를 옮긴 함수 $\hat{\phi} : \mathbb{R}^1 \to \mathbb{R}$는 $\hat{\phi}(y) = \phi(y_1)$이고, 연속미분가능한 사상의 (4)의 (ii)에 의해 연속미분가능하다. 또 1변수 미분과 전미분의 일치의 (3)에 의해 $\hat{\phi}$는 $te_1$에서 미분가능하고 그 벡터는 $\phi'(t)e_1$이다.

**1. 합성.** $(q(x)e_1)_1 = q(x)$이므로 $g(x) = \phi(q(x)) = \hat{\phi}(q(x)e_1)$, 곧 $g = \hat{\phi} \circ (qe_1)$이다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (6)을 $V = \mathbb{R}^1$, $\psi = \hat{\phi}$에 쓰면 $g$는 연속미분가능하다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $x$에서의 $g$의 벡터 $b$는 모든 $h$에서
$$
\begin{aligned}
\langle b, h \rangle &= \bigl\langle \phi'(q(x))e_1,\ 2\langle x, h \rangle e_1 \bigr\rangle \\
&= 2\phi'(q(x))\langle x, h \rangle
\end{aligned}
$$
를 만족한다([[standard-inner-product|표준내적]]의 (6)). 오른쪽은 $\langle 2\phi'(q(x))x, h \rangle$이므로 [[inner-product-space|내적과 내적공간]]의 (6)에 의해 $b = 2\phi'(q(x))\,x$이고, 야코비 행렬의 (4)에 의해 $\partial_j g(x) = b_j = 2x_j\,\phi'(\lVert x \rVert^2)$이다.

**2.** [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[derivative|미분계수와 도함수]]의 (1)에 의해 $\phi'(t) = 2t$이고, $\phi$는 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 연속미분가능하다. 1에 의해 $\partial_j g(x) = 2x_j \cdot 2\lVert x \rVert^2 = 4x_j\lVert x \rVert^2$이다. 이때 $g(x) = \lVert x \rVert^4$이다.
:::

:::exercise[방향의 미분계수가 가장 큰 방향]
$U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}$는 $p \in U$에서 미분가능하며, $p$에서의 그 벡터 $a$는 $0_{\mathbb{R}^n}$이 아니다.

1. 모든 단위벡터 $v$에서 $g$의 $p$에서의 $v$ 방향의 미분계수 $L_v$는 $-\lVert a \rVert \le L_v \le \lVert a \rVert$를 만족함을 보여라.
2. 단위벡터 $v$에서 $L_v = \lVert a \rVert$인 것은 정확히 $v = \lVert a \rVert^{-1}a$일 때이고, $L_v = -\lVert a \rVert$인 것은 정확히 $v = -\lVert a \rVert^{-1}a$일 때임을 보여라.
3. $g(x) = x_1x_2x_3$으로 정한 $g : \mathbb{R}^3 \to \mathbb{R}$와 $p = (2, 1, 1)$에서, 방향의 미분계수가 가장 큰 단위벡터와 그 값을 구하라.
:::

:::solution
방향의 미분계수와 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다.

**1.** [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $g$는 $p$에서 모든 방향으로 미분가능하고 $L_v = \langle a, v \rangle$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $-\lVert a \rVert\,\lVert v \rVert \le \langle a, v \rangle \le \lVert a \rVert\,\lVert v \rVert$이고 $\lVert v \rVert = 1$이다.

**2.** 노름 (1)에 의해 $0 < \lVert a \rVert$이고, 노름 (4)에 의해 $u = \lVert a \rVert^{-1}a$는 단위벡터이다. $v = u$이면 $L_v = \lVert a \rVert^{-1}\langle a, a \rangle = \lVert a \rVert^{-1}\lVert a \rVert^2 = \lVert a \rVert$이다(노름 (2)). 거꾸로 단위벡터 $v$에서 $\langle a, v \rangle = \lVert a \rVert$이면 $\langle u, v \rangle = 1$이고, 노름 (5)에 의해
$$
\begin{aligned}
\lVert v - u \rVert^2 &= \lVert v \rVert^2 - 2\langle v, u \rangle + \lVert u \rVert^2 \\
&= 1 - 2 + 1 = 0
\end{aligned}
$$
이므로 노름 (1)에 의해 $v = u$이다. $L_v = -\lVert a \rVert$인 경우는 단위벡터 $-v$에 앞의 것을 쓰면 된다. $\langle a, -v \rangle = -\langle a, v \rangle$([[inner-product-space|내적과 내적공간]]의 (2))이므로 $L_v = -\lVert a \rVert$인 것은 정확히 $L_{-v} = \lVert a \rVert$, 곧 $-v = u$일 때이다.

**3.** 편도함수와 방향 미분계수의 (5)의 곱의 규칙과 (6)에 의해 모든 점에서 $\partial_1 g(x) = x_2x_3$, $\partial_2 g(x) = x_1x_3$, $\partial_3 g(x) = x_1x_2$이고, 이 함수들은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $g$는 연속미분가능하고, 특히 $p$에서 미분가능하다. 야코비 행렬의 (4)에 의해 $p = (2, 1, 1)$에서 $a = (1, 2, 2)$이고 $\lVert a \rVert = \sqrt{1 + 4 + 4} = 3$이다. 2에 의해 방향의 미분계수가 가장 큰 단위벡터는 $(\tfrac{1}{3}, \tfrac{2}{3}, \tfrac{2}{3})$ 하나이고, 그 값은 $3$이다.
:::

:::exercise[x₁³ − 3x₁ + x₂² 의 극값]
$g(x) = x_1x_1x_1 - 3x_1 + x_2x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $\partial_1 g(x) = \partial_2 g(x) = 0$인 점 $x$가 정확히 $(1, 0)$과 $(-1, 0)$임을 보여라.
2. $g$가 $(1, 0)$에서 극소임을 보이고, 그 값 $-2$가 $g(\mathbb{R}^2)$의 최솟값은 아님을 보여라.
3. $g$가 $(-1, 0)$에서 극대도 극소도 아님을 보여라. 따라서 $g$가 극값을 갖는 점은 $(1, 0)$ 하나뿐이다.
:::

:::solution
편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 극대와 극소는 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 것이다. "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**1.** 편도함수와 방향 미분계수의 (5), (6)에 의해 모든 점에서
$$
\begin{aligned}
\partial_1 g(x) &= 3x_1x_1 - 3, \\
\partial_2 g(x) &= 2x_2
\end{aligned}
$$
이다. 둘 다 $0$이면 (K10)에 의해 $x_2 = 0$이고, $x_1x_1 = 1$이므로 $(x_1 - 1)(x_1 + 1) = 0$에서 (K10)에 의해 $x_1 = 1$이거나 $x_1 = -1$이다. 거꾸로 두 점에서 두 값은 $0$이다.

**2.** $u = x_1 - 1$, $w = x_2$로 두고 (K1)–(K3)으로 전개하면
$$
g(x) - (-2) = uu(3 + u) + ww
$$
이다. $\delta = 3$으로 두고 $\lVert x - (1, 0) \rVert < 3$이라 하자. [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|u| < 3$이므로 [[absolute-value|절댓값]]의 (7)에 의해 $-3 < u$이고 $0 < 3 + u$이다. 순서 (5)의 (iii), (4)의 (iii), (2)의 (iii)에 의해 오른쪽은 $0$ 이상이므로 $g(1, 0) = -2 \le g(x)$이다. 극소의 정의에 의해 $g$는 $(1, 0)$에서 극소이다. 그러나 $g(-3, 0) = -27 + 9 = -18 < -2$이므로 $-2$는 $g(\mathbb{R}^2)$의 최솟값이 아니다.

**3.** 양수 $\delta$를 잡고 $t = \tfrac{1}{2}\min\{\delta, 1\}$로 두면 $0 < t < \delta$이고 $t < 1$이다. 점 $(-1, t)$와 $(-1 + t, 0)$은 $(-1, 0)$에서 거리가 $t$이다. (K1)–(K3)으로 계산하면
$$
\begin{aligned}
g(-1, t) &= 2 + tt, \\
g(-1 + t, 0) &= 2 - tt(3 - t)
\end{aligned}
$$
이고 $g(-1, 0) = 2$이다. 순서 (5)의 (i)에 의해 $0 < tt$이므로 $g(-1, t) > 2$이고, $0 < 3 - t$이므로 순서 (4)의 (i)에 의해 $0 \cdot (3 - t) < tt(3 - t)$, 곧 $0 < tt(3 - t)$이어서 $g(-1 + t, 0) < 2$이다. $\delta$는 아무 양수였으므로 앞의 점이 극대를, 뒤의 점이 극소를 막는다.

1과 극값과 편도함수의 (2)에 의해, 모든 점에서 두 편도함수가 있으므로 $g$가 극값을 갖는 점은 $(1, 0)$이나 $(-1, 0)$이어야 한다. 2, 3에 의해 그런 점은 $(1, 0)$ 하나뿐이다.
:::

:::exercise[닫힌 원판 위의 최댓값과 편도함수]
$h(x) = x_1 + x_2$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$와 닫힌 공 $K = C(0_{\mathbb{R}^2}, 1)$을 생각한다.

1. $h$를 $K$로 제한한 함수가 최댓값을 가지며, 그 값이 $\sqrt{2}$이고 점 $c_0 = (\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}})$에서 얻어짐을 보여라.
2. 모든 점에서 $\partial_1 h = \partial_2 h = 1$임을 보여라. 따라서 $c_0$은 $h$를 $K$로 제한한 함수의 최댓값을 주는 점이지만, 그 점에서 $h$의 편도함수는 $0$이 아니다.
3. $h$를 $K$로 제한한 함수가 최댓값을 갖는 점 $c$는 모두 $\lVert c \rVert = 1$을 만족함을 보여라.

[[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)는 열린집합 위의 함수에 대한 진술이므로, 열린집합이 아닌 $K$ 위의 최댓값에는 쓸 수 없다.
:::

:::solution
편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를, $K$에는 부분공간 거리를 준다. [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $K = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$이다.

**1.** [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K$는 콤팩트이고, $0_{\mathbb{R}^2} \in K$이므로 공집합이 아니다. 두 좌표 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $1$-립시츠이므로, [[lipschitz-map|립시츠 사상]]의 (5), (3)에 의해 그 $K$로의 제한은 연속이고, ℝᵐ 값 함수의 연속의 (2)에 의해 그 합 $h|_K$도 연속이다. 하이네–보렐 정리의 (4)에 의해 $h|_K$는 최댓값을 갖는다.

$x \in K$이면 [[standard-inner-product|표준내적]]의 정의와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $h(x) = \langle (1, 1), x \rangle \le \lVert (1, 1) \rVert\,\lVert x \rVert \le \sqrt{2}$이다(노름 (8)에 의해 $\lVert (1, 1) \rVert = \sqrt{2}$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)). 한편 $\langle c_0, c_0 \rangle = \tfrac{1}{2} + \tfrac{1}{2} = 1$이므로 노름 (2)에 의해 $\lVert c_0 \rVert = 1$이고 $c_0 \in K$이며, $h(c_0) = \tfrac{2}{\sqrt{2}} = \sqrt{2}$이다. 따라서 최댓값은 $\sqrt{2}$이고 $c_0$에서 얻어진다.

**2.** 편도함수와 방향 미분계수의 (5)의 합의 규칙과 (6)의 (ii)에 의해 모든 점 $x$에서 $\partial_1 h(x) = 1 + 0 = 1$, $\partial_2 h(x) = 0 + 1 = 1$이다.

**3.** $c$가 최댓값을 주는 점이고 $\lVert c \rVert < 1$이라 하자. $U = B(0_{\mathbb{R}^2}, 1)$은 [[topology-examples|위상의 예]]의 (4)에 의해 열린집합이고, $c \in U$이며 [[open-ball]]의 (1)에 의해 $U \subseteq K$이다. 모든 $x \in U$에서 $h(x) \le h(c)$이므로 $h(c)$는 $h|_U$의 상 $h(U)$의 최댓값이고, 극값과 편도함수의 (1)에 의해 $h|_U$는 $c$에서 극대이다. 그러면 극값과 편도함수의 (2)에 의해, $\partial_1(h|_U)(c)$가 있으면 그 값은 $0$이어야 한다. 그런데 편도함수와 방향 미분계수의 (1)의 (iii)과 2에 의해 $\partial_1(h|_U)(c) = \partial_1 h(c) = 1$이 있다. 이 모순에 의해 $\lVert c \rVert < 1$이 아니고, $c \in K$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (iii), (ii)에 의해 $\lVert c \rVert = 1$이다.
:::

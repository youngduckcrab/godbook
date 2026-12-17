---
title: 주기 곡선의 할선 사상
title_en: The Secant Map of a Periodic Curve
aliases: [할선 사상, 현의 방향, secant map, chord map]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "연속미분가능한 단순 주기 정칙 평면 곡선에서 한 주기 안의 두 시각을 잇는 현의 방향을 단위벡터로 적고, 두 시각이 같으면 단위 접벡터를, 한 주기만큼 떨어진 구석에서는 그 반대 벡터를 두면 삼각형 위의 연속함수가 된다. 회전 지수 정리의 증명은 이 함수를 정사각형 위로 옮겨 원으로 보낸 뒤 들어 올린다."
requires: [function, cartesian-product, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, euclidean-metric-on-rn, metric-space-examples, continuity-in-metric-spaces, continuous-map, product-topology, metric-subspace-topology, max-metric-and-product-topology, unit-circle-parametrization, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, circle-curve, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, plane-and-complex-plane, rotation-index, examples-of-rotation-index]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Proposition 6.5 와 그 증명, p.58–59, plane-curves.tex:229–318; Exercise 6.6, p.59, plane-curves.tex:320–335; 풀이 p.191, sol-new.tex:859–877; 참고문헌 [43], p.211"
    checked: original
    note: "출처 Proposition 6.5 는 단순 닫힌 매끄러운 평면 곡선의 전부호곡률이 ±2π 라고 진술하고, 바로 뒤에서 '더 개념적인 증명은 하인츠 호프가 했다'며 참고문헌 [43] H. Hopf, 'Über die Drehung der Tangenten und Sehnen ebener Kurven'(Compositio Math.)과 [44, p. 42](Lecture Notes in Mathematics 1000)를 인용한다. 출처 자신의 증명은 곡선에 내접하는 닫힌 꺾은선 p₁ … pₙ 을 잡고, 꼭짓점에서의 접벡터 vᵢ = γ′(tᵢ) 와 변의 벡터 wᵢ = pᵢ₊₁ − pᵢ 가 이루는 부호 있는 각 αᵢ, βᵢ 를 chord lemma(4.2)로 어림한 뒤 다각형의 내각의 합(A.13)으로 마친다. 현의 방향과 그 끝점의 접벡터를 비교한다는 점이 이 항목의 (3), (4)와 닮았다. 이 항목의 삼각형 Δ_a 위의 사상 S_a 와 그 연속성의 증명은 이 사이트가 썼다. 반례 '8자 곡선에서는 현의 길이가 0 이 된다'의 8자 곡선은 출처 Exercise 6.6 (a)의 풀이(p.191)의 그림과 같은 모양이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 회전 지수 정리 증명을 통독하고 역사 문장의 출처 주장을 바로잡았다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 그 원소 $(x_1, x_2)$, 사상 $\varpi : \mathbb{R}^2 \to \mathbb{C}$와 원 $\mathbb{T}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이며, $L$-주기 곡선과 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다. 곱집합 $\mathbb{R} \times \mathbb{R}$ 위의 최대 거리 $d_{\max}$와 부분공간 거리는 [[metric-space-examples]]의 (5), (3)의 것이고, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 함수 $\lambda_a$는 [[rotation-index|회전 지수]]의 (3)의 것이다.

아래에서 $L$은 양의 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 단순 $L$-주기 정칙 곡선이며, $a$는 실수이다.

**삼각형.** 곱집합 $\mathbb{R} \times \mathbb{R}$의 부분집합
$$
\begin{aligned}
\Delta_a = \{&(s, t) \in \mathbb{R} \times \mathbb{R} : \\
&a \le s \le t \le a + L\}
\end{aligned}
$$
을 생각한다. $\Delta_a$의 점 $(s, s)$를 **대각선** 위의 점, 점 $(a, a + L)$을 $\Delta_a$의 **구석점**이라 한다. 구석점은 대각선 위에 있지 않다.

**할선 사상.** $\Delta_a$의 점 $(s, t)$에서의 값을 다음과 같이 정한 함수 $S_a : \Delta_a \to \mathbb{R}^2$를 주기 $L$과 시작점 $a$에 대한 $\gamma$의 **할선 사상**(secant map)이라 한다. $s < t$이고 $(s, t) \ne (a, a + L)$이면 $S_a(s, t) = \lVert \gamma(t) - \gamma(s) \rVert^{-1}\bigl(\gamma(t) - \gamma(s)\bigr)$이고, 대각선 위에서는 $S_a(s, s) = \mathbf{t}_\gamma(s)$이며, 구석점에서는 $S_a(a, a + L) = -\mathbf{t}_\gamma(a)$이다. 세 경우는 겹치지 않고, 첫 경우의 분모가 $0$이 아니라는 것은 아래 (1)의 (i)이다.

**정사각형으로 옮긴 사상.** $(u, w) \in [0, 1] \times [0, 1]$에서의 값이
$$
\Phi_a(u, w) = (a + uwL,\ a + wL)
$$
인 함수 $\Phi_a : [0, 1] \times [0, 1] \to \mathbb{R} \times \mathbb{R}$를 정한다. 아래 (5)의 (i)에 의해 그 값은 모두 $\Delta_a$에 들고, (5)의 (ii)에 의해 $(u, w)$에서의 값이 $G_a(u, w) = \varpi\bigl(S_a(\Phi_a(u, w))\bigr)$인 함수 $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$가 있다.

글자 $\Delta_a$, $S_a$, $\Phi_a$, $G_a$는 $\gamma$, $L$, $a$에 따라 정해지는 이름이고, 다른 항목은 "주기 곡선의 할선 사상의 $G_a$"처럼 가리킨다.

다음이 성립한다.

1. (잘 정의된다)
   - (i) $(s, t) \in \Delta_a$이고 $s < t$이며 $(s, t) \ne (a, a + L)$이면 $\gamma(s) \ne \gamma(t)$이다.
   - (ii) $\gamma(a + L) = \gamma(a)$이고 $\mathbf{t}_\gamma(a + L) = \mathbf{t}_\gamma(a)$이다.
   - (iii) $\Delta_a$의 모든 점 $(s, t)$에서 $\lVert S_a(s, t) \rVert = 1$이다.
2. (단위벡터로 만든 두 벡터의 차) $x$, $y$가 $0_{\mathbb{R}^2}$가 아닌 $\mathbb{R}^2$의 원소이면
   $$
   \begin{aligned}
   &\bigl\lVert \lVert x \rVert^{-1} x - \lVert y \rVert^{-1} y \bigr\rVert \\
   &\quad \le 2\,\lVert y \rVert^{-1} \lVert x - y \rVert
   \end{aligned}
   $$
   이다.
3. (현의 어림) $s_0$이 실수이고 $\eta$가 양수이면 양수 $\delta$가 있어, $s \le t$이고 $|s - s_0| < \delta$, $|t - s_0| < \delta$인 모든 실수 $s$, $t$에서
   $$
   \begin{aligned}
   &\bigl\lVert \gamma(t) - \gamma(s) - (t - s)\gamma'(s_0) \bigr\rVert \\
   &\quad \le \eta\,(t - s)
   \end{aligned}
   $$
   이다.
4. (연속) $(s_0, t_0) \in \Delta_a$이고 $\varepsilon$이 양수이면 양수 $\delta$가 있어, $|s - s_0| < \delta$이고 $|t - t_0| < \delta$인 $\Delta_a$의 모든 점 $(s, t)$에서
   $$
   \bigl\lVert S_a(s, t) - S_a(s_0, t_0) \bigr\rVert < \varepsilon
   $$
   이다. 곧 $\Delta_a$에 $d_{\max}$의 부분공간 거리를 주면 $S_a$는 거리공간 사이의 연속함수이다.
5. (정사각형 위의 사상)
   - (i) $u, w \in [0, 1]$이면 $a \le a + uwL \le a + wL \le a + L$이다. 곧 $\Phi_a(u, w) \in \Delta_a$이다.
   - (ii) $G_a(u, w) \in \mathbb{T}$이고, $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$는 연속이다.
   - (iii) (네 변의 값) 모든 $u, w \in [0, 1]$에서
     $$
     \begin{aligned}
     &G_a(u, 0) \\
     &\quad = \varpi\bigl(\mathbf{t}_\gamma(a)\bigr), \\
     &G_a(1, w) \\
     &\quad = \varpi\bigl(\mathbf{t}_\gamma(a + wL)\bigr) \\
     &\quad = \lambda_a(w), \\
     &G_a(0, w) \\
     &\quad = \varpi\bigl(S_a(a, a + wL)\bigr), \\
     &G_a(u, 1) \\
     &\quad = \varpi\bigl(S_a(a + uL, a + L)\bigr)
     \end{aligned}
     $$
     이다. 특히 $G_a(0, 0) = G_a(1, 0) = G_a(1, 1) = \varpi(\mathbf{t}_\gamma(a))$이고 $G_a(0, 1) = -\varpi(\mathbf{t}_\gamma(a))$이다.
:::

:::english
$\mathbb{R}^2$, its elements $(x_1, x_2)$, the map $\varpi : \mathbb{R}^2 \to \mathbb{C}$ and the circle $\mathbb{T}$ are as in "ℝ² and ℂ, Rotation by a Right Angle"; $\mathbb{R}^2$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the Euclidean metric. Curves and their derivatives are as in "Curves and the Mean Value Inequality", regular curves and unit tangent vectors $\mathbf{t}_\gamma$ as in "Regular Curves and the Unit Tangent Vector", and $L$-periodic and simple $L$-periodic curves as in "Periodic Curves". The max metric $d_{\max}$ on $\mathbb{R} \times \mathbb{R}$ and subspace metrics are those of (5) and (3) of "Examples of Metric Spaces", and $[0, 1] \times [0, 1]$ carries the product topology. The function $\lambda_a$ is that of (3) of "Rotation Index".

Below, $L$ is a positive real number, $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a continuously differentiable simple $L$-periodic regular curve, and $a$ is a real number.

**Triangle.** Consider the subset $\Delta_a = \{(s, t) \in \mathbb{R} \times \mathbb{R} : a \le s \le t \le a + L\}$. Points $(s, s)$ of $\Delta_a$ are said to lie on the **diagonal**, and $(a, a + L)$ is the **corner** of $\Delta_a$. The corner is not on the diagonal.

**Secant map.** The **secant map** of $\gamma$ for the period $L$ and the starting point $a$ is the function $S_a : \Delta_a \to \mathbb{R}^2$ given by $S_a(s, t) = \lVert \gamma(t) - \gamma(s) \rVert^{-1}(\gamma(t) - \gamma(s))$ if $s < t$ and $(s, t) \ne (a, a + L)$, by $S_a(s, s) = \mathbf{t}_\gamma(s)$ on the diagonal, and by $S_a(a, a + L) = -\mathbf{t}_\gamma(a)$ at the corner. The three cases do not overlap, and the denominator in the first case is nonzero by (1)(i) below.

**The map moved to the square.** Let $\Phi_a : [0, 1] \times [0, 1] \to \mathbb{R} \times \mathbb{R}$ be given by $\Phi_a(u, w) = (a + uwL, a + wL)$. By (5)(i) its values lie in $\Delta_a$, and by (5)(ii) there is a function $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$ with $G_a(u, w) = \varpi(S_a(\Phi_a(u, w)))$.

The letters $\Delta_a$, $S_a$, $\Phi_a$, $G_a$ are names depending on $\gamma$, $L$, $a$; other entries refer to them as "the $G_a$ of the secant map of a periodic curve".

The following hold.

1. (Well defined)
   - (i) If $(s, t) \in \Delta_a$, $s < t$ and $(s, t) \ne (a, a + L)$, then $\gamma(s) \ne \gamma(t)$.
   - (ii) $\gamma(a + L) = \gamma(a)$ and $\mathbf{t}_\gamma(a + L) = \mathbf{t}_\gamma(a)$.
   - (iii) $\lVert S_a(s, t) \rVert = 1$ at every point $(s, t)$ of $\Delta_a$.
2. (Difference of normalized vectors) If $x$, $y$ are nonzero elements of $\mathbb{R}^2$, then $\lVert \lVert x \rVert^{-1} x - \lVert y \rVert^{-1} y \rVert \le 2 \lVert y \rVert^{-1} \lVert x - y \rVert$.
3. (Chord estimate) If $s_0$ is real and $\eta > 0$, there is $\delta > 0$ such that $\lVert \gamma(t) - \gamma(s) - (t - s)\gamma'(s_0) \rVert \le \eta (t - s)$ for all real $s \le t$ with $|s - s_0| < \delta$ and $|t - s_0| < \delta$.
4. (Continuity) If $(s_0, t_0) \in \Delta_a$ and $\varepsilon > 0$, there is $\delta > 0$ such that $\lVert S_a(s, t) - S_a(s_0, t_0) \rVert < \varepsilon$ for all $(s, t) \in \Delta_a$ with $|s - s_0| < \delta$ and $|t - t_0| < \delta$. That is, $S_a$ is continuous when $\Delta_a$ carries the subspace metric of $d_{\max}$.
5. (The map on the square)
   - (i) If $u, w \in [0, 1]$ then $a \le a + uwL \le a + wL \le a + L$, i.e. $\Phi_a(u, w) \in \Delta_a$.
   - (ii) $G_a(u, w) \in \mathbb{T}$, and $G_a : [0, 1] \times [0, 1] \to \mathbb{T}$ is continuous.
   - (iii) (Values on the four sides) For all $u, w \in [0, 1]$: $G_a(u, 0) = \varpi(\mathbf{t}_\gamma(a))$, $G_a(1, w) = \varpi(\mathbf{t}_\gamma(a + wL)) = \lambda_a(w)$, $G_a(0, w) = \varpi(S_a(a, a + wL))$, $G_a(u, 1) = \varpi(S_a(a + uL, a + L))$. In particular $G_a(0, 0) = G_a(1, 0) = G_a(1, 1) = \varpi(\mathbf{t}_\gamma(a))$ and $G_a(0, 1) = -\varpi(\mathbf{t}_\gamma(a))$.
:::

## 직관

곡선 위의 두 점 $\gamma(s)$와 $\gamma(t)$를 잇는 선분을 현이라 한다. 할선 사상은 한 주기 안의 두 시각 $s \le t$마다 그 현이 가리키는 방향을 단위벡터로 적는다. 두 시각을 한 점으로 모으면 현은 접선에 가까워지므로 대각선 위에는 단위 접벡터를 둔다((4)의 대각선 경우).

구석점 $(a, a + L)$은 조금 다르다. $s$가 $a$보다 조금 크고 $t$가 $a + L$보다 조금 작으면, $\gamma(s)$는 $\gamma(a)$를 막 지난 점이고 $\gamma(t) = \gamma(t - L)$은 $\gamma(a)$에 막 닿기 전의 점이다. 현은 앞선 점에서 뒤진 점으로 가므로 접벡터의 반대쪽을 가리킨다. 그래서 구석점에는 $-\mathbf{t}_\gamma(a)$를 둔다.

곡선이 단순이 아니면 한 주기 안의 서로 다른 두 시각이 같은 점을 지나므로 현의 길이가 $0$이 되어 방향이 정해지지 않는다. 단순성은 이 한 곳에서만 쓰인다((1)의 (i)). 대각선과 구석점 근처에서는 현이 그 점의 속도 벡터나 그 반대 벡터의 양수배에 가깝다는 것을 미분으로 보이고((3)), 그것으로 현의 방향이 접벡터나 그 반대 벡터에 가깝다는 것을 얻는다.

$\Phi_a$는 정사각형 $[0, 1] \times [0, 1]$을 삼각형 $\Delta_a$로 보낸다. 아래 변 전체가 점 $(a, a)$로 눌리고, 오른쪽 변은 대각선으로, 왼쪽 변은 $s = a$인 변으로, 위 변은 $t = a + L$인 변으로 간다. 이렇게 옮기는 까닭은 [[homotopy-lifting|호모토피 들어올림]]이 정사각형 위의 사상을 들어 올리기 때문이다.

## 증명

:::idea
분모가 $0$이 아닌 점에서는 현의 방향이 끝점의 연속함수이다. 대각선과 구석점 근처에서는 평균값 부등식으로 현 $\gamma(t) - \gamma(s)$가 $(t - s)\gamma'(s_0)$에 가깝다는 것을 보이고, 단위벡터로 만드는 일이 차를 많아야 두 배로만 키운다는 (2)를 쓴다. 구석점에서는 $t$ 대신 $t - L$을 넣어 대각선 경우로 돌린다.
:::

:::hint
(1)의 (i): $t < a + L$이면 창 $[a, a + L)$에서의 단사, $t = a + L$이면 $\gamma(a + L) = \gamma(a)$.
:::

:::hint
(2): $\lVert x \rVert^{-1}x$와 $\lVert y \rVert^{-1}y$ 사이에 $\lVert y \rVert^{-1}x$를 끼운다.
:::

:::hint
(3): $\beta(u) = \gamma(u) - u\gamma'(s_0)$에 평균값 부등식.
:::

:::hint
(4): 세 경우(분모가 $0$이 아닌 점, 대각선, 구석점)로 나눈다.
:::

:::hint
(5): $|uw - u_0w_0| \le |u - u_0| + |w - w_0|$.
:::

:::proof
"주기 (n)", "정칙 (n)", "곡선 (n)", "평면 (n)", "노름 (n)", "삼각 (n)"은 차례로 [[periodic-curve|주기 곡선]], [[regular-curve|정칙 곡선과 단위 접벡터]], [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], [[norm-in-inner-product-space|노름]], [[triangle-inequality-for-norm|노름의 삼각부등식]]의 번호이다. $\mathbb{R}$에는 보통 거리를 주고, "$s_0$에서 연속"은 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)로 쓴다.

**(1).** (i) $t < a + L$이면 $a \le s < t < a + L$이므로 주기 (6)의 (ii)에 의해 $\gamma(s) \ne \gamma(t)$이다. $t = a + L$이면 $(s, t)$가 구석점이 아니므로 $s \ne a$이고, $a < s < t = a + L$이다. 주기 (1)의 (ii)에 의해 $\gamma(a + L) = \gamma(a)$이고, $a \le a < s < a + L$이므로 주기 (6)의 (ii)에 의해 $\gamma(a) \ne \gamma(s)$이다. 곧 $\gamma(t) \ne \gamma(s)$이다.

(ii) 첫 등식은 주기 (1)의 (ii)이고, 둘째 등식은 주기 (2)에 의해 $\mathbf{t}_\gamma$가 $L$-주기 곡선이기 때문이다.

(iii) 첫 경우에는 (i)에 의해 $\gamma(t) - \gamma(s) \ne 0_{\mathbb{R}^2}$이므로 노름 (4)에 의해 $S_a(s, t)$는 단위벡터이다. 대각선 위에서는 정칙 (1)의 (i)에 의해 $\lVert \mathbf{t}_\gamma(s) \rVert = 1$이고, 구석점에서는 노름 (3)에 의해 $\lVert -\mathbf{t}_\gamma(a) \rVert = \lVert \mathbf{t}_\gamma(a) \rVert = 1$이다.

**(2).** 노름 (1)에 의해 $\lVert x \rVert$, $\lVert y \rVert$는 양수이다. 삼각 (3)을 세 벡터 $\lVert x \rVert^{-1}x$, $\lVert y \rVert^{-1}x$, $\lVert y \rVert^{-1}y$에 쓰면
$$
\begin{aligned}
&\bigl\lVert \lVert x \rVert^{-1}x - \lVert y \rVert^{-1}y \bigr\rVert \\
&\quad \le \bigl|\lVert x \rVert^{-1} - \lVert y \rVert^{-1}\bigr|\,\lVert x \rVert \\
&\qquad + \lVert y \rVert^{-1}\lVert x - y \rVert
\end{aligned}
$$
이다(노름 (3)). 오른쪽 첫 항은 $\lVert y \rVert^{-1}\bigl|\lVert y \rVert - \lVert x \rVert\bigr|$이고, 삼각 (4)에 의해 $\lVert y \rVert^{-1}\lVert x - y \rVert$ 이하이다. 두 항을 더하면 (2)이다.

**(3).** 곡선 (5)에 의해 $\gamma' : \mathbb{R} \to \mathbb{R}^2$는 연속이므로 양수 $\delta$가 있어 $|u - s_0| < \delta$인 모든 실수 $u$에서 $\lVert \gamma'(u) - \gamma'(s_0) \rVert < \eta$이다. $s \le t$이고 $|s - s_0| < \delta$, $|t - s_0| < \delta$라 하자. $s = t$이면 두 변이 모두 $0$이다. $s < t$이면 곡선 $\beta : [s, t] \to \mathbb{R}^2$를 $\beta(u) = \gamma(u) - u\gamma'(s_0)$으로 정한다. 곡선 (1)의 (다)는 각 점의 근방에서의 부등식이므로 $\gamma$를 $[s, t]$로 제한한 곡선도 모든 $u \in [s, t]$에서 미분가능하고 미분계수는 $\gamma'(u)$이다. 곡선 (4)에 의해 $u$에서의 값이 $u\bigl(-\gamma'(s_0)\bigr)$인 곡선의 도함수는 늘 $-\gamma'(s_0)$이므로, 곡선 (3)에 의해 $\beta$는 $[s, t]$에서 미분가능하고 $\beta'(u) = \gamma'(u) - \gamma'(s_0)$이며, 곡선 (2)에 의해 $\beta$는 연속이다. $s < u < t$이면 $s_0 - \delta < u < s_0 + \delta$이므로 $\lVert \beta'(u) \rVert < \eta$이다. 곡선 (6)을 $M = \eta$로 쓰면
$$
\begin{aligned}
&\bigl\lVert \gamma(t) - \gamma(s) - (t - s)\gamma'(s_0) \bigr\rVert \\
&\quad = \lVert \beta(t) - \beta(s) \rVert \le \eta\,(t - s)
\end{aligned}
$$
이다.

**(4).** 세 경우로 나눈다.

*분모가 $0$이 아닌 점.* $s_0 < t_0$이고 $(s_0, t_0) \ne (a, a + L)$이라 하자. $y = \gamma(t_0) - \gamma(s_0)$, $D = \lVert y \rVert$로 두면 (1)의 (i)과 노름 (1)에 의해 $0 < D$이다. $r = \min\{D/4,\ \varepsilon D/8\}$로 두자. 곡선 (2)에 의해 $\gamma$는 연속이므로 양수 $\delta$가 있어 $|s - s_0| < \delta$이면 $\lVert \gamma(s) - \gamma(s_0) \rVert < r$이고, $|t - t_0| < \delta$이면 $\lVert \gamma(t) - \gamma(t_0) \rVert < r$이다. 이런 $\Delta_a$의 점 $(s, t)$에서 $x = \gamma(t) - \gamma(s)$로 두면 삼각 (1)과 노름 (3)에 의해
$$
\begin{aligned}
\lVert x - y \rVert &\le \lVert \gamma(t) - \gamma(t_0) \rVert \\
&\quad + \lVert \gamma(s) - \gamma(s_0) \rVert < 2r
\end{aligned}
$$
이고 $2r \le D/2$이다. 삼각 (4)에 의해 $\lVert x \rVert \ge D - \lVert x - y \rVert > D/2 > 0$이므로 $x \ne 0_{\mathbb{R}^2}$이다. $s = t$이면 $x = 0_{\mathbb{R}^2}$이고, $(s, t)$가 구석점이면 (1)의 (ii)에 의해 $x = 0_{\mathbb{R}^2}$이므로, $(s, t)$는 $s < t$이고 구석점이 아니다. 따라서 $S_a(s, t) = \lVert x \rVert^{-1}x$, $S_a(s_0, t_0) = \lVert y \rVert^{-1}y$이고, (2)에 의해
$$
\begin{aligned}
&\lVert S_a(s, t) - S_a(s_0, t_0) \rVert \\
&\quad \le 2D^{-1}\lVert x - y \rVert < 4r/D \le \varepsilon/2
\end{aligned}
$$
이다.

*대각선 위의 점.* $s_0 = t_0$이라 하자. $v_0 = \lVert \gamma'(s_0) \rVert$로 두면 정칙 (1)의 (i)에 의해 $0 < v_0$이고 $\gamma'(s_0) = v_0\,\mathbf{t}_\gamma(s_0)$이다. $\eta = \varepsilon v_0 / 4$로 두고 $\delta_1$을 이 $s_0$, $\eta$에 대한 (3)의 $\delta$라 하자. 정칙 (2)의 (i)과 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (i)에 의해 $\mathbf{t}_\gamma$는 연속이므로 양수 $\delta_2$가 있어 $|s - s_0| < \delta_2$이면 $\lVert \mathbf{t}_\gamma(s) - \mathbf{t}_\gamma(s_0) \rVert < \varepsilon$이다. $\delta = \min\{\delta_1, \delta_2, L/2\}$로 두고, $(s, t) \in \Delta_a$가 $|s - s_0| < \delta$, $|t - s_0| < \delta$를 만족한다고 하자. $s = t$이면 $\lVert S_a(s, s) - S_a(s_0, s_0) \rVert = \lVert \mathbf{t}_\gamma(s) - \mathbf{t}_\gamma(s_0) \rVert < \varepsilon$이다. $s < t$이면 $t - s < 2\delta \le L$이므로 $(s, t)$는 구석점이 아니고(구석점에서는 $t - s = L$이다), $x = \gamma(t) - \gamma(s)$에 대하여 $S_a(s, t) = \lVert x \rVert^{-1}x$이며 (1)의 (i)에 의해 $x \ne 0_{\mathbb{R}^2}$이다. $y = (t - s)\gamma'(s_0)$로 두면 $\lVert y \rVert = (t - s)v_0 > 0$이고 $\lVert y \rVert^{-1}y = \mathbf{t}_\gamma(s_0)$이며, (3)에 의해 $\lVert x - y \rVert \le \eta(t - s)$이다. (2)에 의해
$$
\begin{aligned}
&\lVert S_a(s, t) - \mathbf{t}_\gamma(s_0) \rVert \\
&\quad \le \frac{2\eta(t - s)}{(t - s)v_0} = \frac{\varepsilon}{2}
\end{aligned}
$$
이다.

*구석점.* $(s_0, t_0) = (a, a + L)$이라 하자. $v_0 = \lVert \gamma'(a) \rVert > 0$, $\eta = \varepsilon v_0 / 4$로 두고, $\delta_1$을 $a$와 $\eta$에 대한 (3)의 $\delta$라 하자. $\delta = \min\{\delta_1, L/2\}$로 두고, $(s, t) \in \Delta_a$가 $|s - a| < \delta$, $|t - (a + L)| < \delta$를 만족한다고 하자. $(s, t)$가 구석점이면 차는 $0$이다. 아니라면 $t - s > (a + L - \delta) - (a + \delta) = L - 2\delta \ge 0$이므로 $s < t$이고, $x = \gamma(t) - \gamma(s)$에 대하여 $S_a(s, t) = \lVert x \rVert^{-1}x$이며 (1)의 (i)에 의해 $x \ne 0_{\mathbb{R}^2}$이다. $t' = t - L$로 두면 주기 (1)의 (ii)에 의해 $\gamma(t') = \gamma(t)$이고, $t \le a + L$이므로 $t' \le a \le s$이며, $|t' - a| = |t - (a + L)| < \delta_1$이다. $t' = s$이면 $s = a$이고 $t = a + L$이어서 $(s, t)$가 구석점이므로 $t' < s$이다. (3)을 $t' \le s$에 쓰면
$$
\begin{aligned}
&\bigl\lVert \gamma(s) - \gamma(t') - (s - t')\gamma'(a) \bigr\rVert \\
&\quad \le \eta\,(s - t')
\end{aligned}
$$
이다. $y = -(s - t')\gamma'(a)$로 두면 $x - y = -\bigl(\gamma(s) - \gamma(t') - (s - t')\gamma'(a)\bigr)$이므로 노름 (3)에 의해 $\lVert x - y \rVert \le \eta(s - t')$이다. 또 $\lVert y \rVert = (s - t')v_0 > 0$이고 $\lVert y \rVert^{-1}y = -\mathbf{t}_\gamma(a)$이다. (2)에 의해
$$
\begin{aligned}
&\lVert S_a(s, t) - (-\mathbf{t}_\gamma(a)) \rVert \\
&\quad \le \frac{2\eta(s - t')}{(s - t')v_0} = \frac{\varepsilon}{2}
\end{aligned}
$$
이다.

세 경우 모두 차가 $\varepsilon$보다 작다. 마지막 문장: $\Delta_a$의 두 점 $(s, t)$, $(s_0, t_0)$에 대하여 $d_{\max}$의 값이 $\delta$보다 작은 것은 정확히 $|s - s_0| < \delta$이고 $|t - t_0| < \delta$일 때이므로([[metric-space-examples]]의 (5), (3)), 방금 보인 것은 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)의 조건이다.

**(5).** (i) $0 \le u \le 1$이고 $0 \le w$이므로 $0 \le uw \le w$이고, $w \le 1$이다. 양수 $L$을 곱하고 $a$를 더하면 된다.

(ii) (1)의 (iii)에 의해 $S_a \circ \Phi_a$의 값은 단위벡터이므로 평면 (3)의 (i)에 의해 $G_a(u, w) \in \mathbb{T}$이다. 함수 $f = S_a \circ \Phi_a : [0, 1] \times [0, 1] \to \mathbb{R}^2$가 연속임을 보이면 평면 (3)의 (iii)에 의해 $G_a = \varpi \circ f$가 $\mathbb{T}$로의 함수로서 연속이다. $[0, 1]$에 보통 거리의 부분공간 거리를 주면 그 거리위상은 [[metric-subspace-topology]]의 (2)에 의해 $[0, 1]$의 부분공간 위상이다. 그러므로 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 $[0, 1] \times [0, 1]$의 곱위상은 그 두 거리의 최대 거리 $d'$의 거리위상과 같다. 여기서 $d'((u, w), (u_0, w_0)) = \max\{|u - u_0|, |w - w_0|\}$이다. 따라서 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)로 판정한다. $(u_0, w_0) \in [0, 1] \times [0, 1]$이고 $\varepsilon$이 양수라 하자. $\delta$를 점 $\Phi_a(u_0, w_0)$와 $\varepsilon$에 대한 (4)의 $\delta$라 하고 $\delta' = \delta/(2L)$로 둔다. $d'((u, w), (u_0, w_0)) < \delta'$, 곧 $|u - u_0| < \delta'$이고 $|w - w_0| < \delta'$이라 하자. $uw - u_0w_0 = u(w - w_0) + w_0(u - u_0)$이고 $|u| \le 1$, $|w_0| \le 1$이므로
$$
\begin{aligned}
&|(a + uwL) - (a + u_0w_0L)| \\
&\quad \le L\bigl(|w - w_0| + |u - u_0|\bigr) \\
&\quad < 2L\delta' = \delta
\end{aligned}
$$
이고, $|(a + wL) - (a + w_0L)| = L|w - w_0| < L\delta' < \delta$이다. (i)에 의해 두 점 $\Phi_a(u, w)$, $\Phi_a(u_0, w_0)$는 $\Delta_a$에 있으므로 (4)에 의해 $\lVert f(u, w) - f(u_0, w_0) \rVert < \varepsilon$이다.

(iii) $\Phi_a(u, 0) = (a, a)$, $\Phi_a(1, w) = (a + wL, a + wL)$, $\Phi_a(0, w) = (a, a + wL)$, $\Phi_a(u, 1) = (a + uL, a + L)$이다. 앞의 둘은 대각선 위의 점이므로 $S_a$의 값은 $\mathbf{t}_\gamma(a)$와 $\mathbf{t}_\gamma(a + wL)$이고, [[rotation-index|회전 지수]]의 (3)의 정의에 의해 $\varpi(\mathbf{t}_\gamma(a + wL)) = \lambda_a(w)$이다. 뒤의 둘은 $G_a$의 정의 그대로이다. 특히 $\Phi_a(0, 0) = \Phi_a(1, 0) = (a, a)$이고 $\Phi_a(1, 1) = (a + L, a + L)$이므로 (1)의 (ii)에 의해 세 값은 $\varpi(\mathbf{t}_\gamma(a))$이다. $\Phi_a(0, 1) = (a, a + L)$은 구석점이므로 $G_a(0, 1) = \varpi(-\mathbf{t}_\gamma(a))$이고, 평면 (1), (2)에 의해 $\varpi(-x) = \varpi(0_{\mathbb{R}^2}) - \varpi(x) = -\varpi(x)$이다.
:::

## 예시와 반례

:::example[단위원의 할선은 가운데 시각의 접벡터이다]
$\gamma = \tilde{c}_{p,1}$, $p = (0, 0)$, $L = 2\pi$, $a = 0$으로 두자([[circle-curve|원 곡선]]). [[periodic-curve|주기 곡선]]의 (7)에 의해 $\gamma$는 연속미분가능한 단순 $2\pi$-주기 정칙 곡선이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (ii)에 의해 $\mathbf{t}_\gamma(c) = (-\sin c, \cos c)$이다.

$(s, t) \in \Delta_0$이고 $s < t$이며 구석점이 아니라고 하자. $c = (s + t)/2$, $q = (t - s)/2$로 두면 $t = c + q$, $s = c - q$이고, 구석점만 $t - s = 2\pi$이므로 $0 < q < \pi$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (2)를 빼면
$$
\begin{aligned}
\cos t - \cos s &= -2\sin c \sin q, \\
\sin t - \sin s &= 2\cos c \sin q
\end{aligned}
$$
이므로 $\gamma(t) - \gamma(s) = (2\sin q)(-\sin c, \cos c)$이다. 여기서 $0 < \sin q$이다. $q \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)의 (i)이고, $\pi/2 < q < \pi$이면 $q' = \pi - q \in (0, \pi/2)$에 대하여 덧셈정리의 (2)와 $\cos\pi = -1$, $\sin\pi = 0$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))에 의해 $\sin q = \sin\pi\cos q' - \cos\pi\sin q' = \sin q' > 0$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(-\sin c, \cos c)$는 단위벡터이므로 $\lVert \gamma(t) - \gamma(s) \rVert = 2\sin q$이고
$$
\begin{aligned}
S_0(s, t) &= (-\sin c, \cos c) \\
&= \mathbf{t}_\gamma\Bigl(\frac{s + t}{2}\Bigr)
\end{aligned}
$$
이다. 대각선 위에서도 $S_0(s, s) = \mathbf{t}_\gamma(s)$이고, 구석점에서도 $S_0(0, 2\pi) = -\mathbf{t}_\gamma(0) = (0, -1) = (-\sin\pi, \cos\pi) = \mathbf{t}_\gamma(\pi)$이다. 곧 단위원에서는 $\Delta_0$ 전체에서 $S_0(s, t) = \mathbf{t}_\gamma((s + t)/2)$이고, 연속이라는 것이 눈에 보인다.
:::

:::counterexample[8자 곡선에서는 현의 길이가 0 이 된다]
$\gamma(t) = (\sin 2t, \sin t)$는 [[examples-of-rotation-index|회전 지수의 예]]의 (5)에 의해 연속미분가능한 $2\pi$-주기 정칙 곡선이고, $\gamma(0) = \gamma(\pi) = (0, 0)$이다. $a = 0$이면 $(0, \pi)$는 $\Delta_0$의 점이고 $0 < \pi$이며 구석점 $(0, 2\pi)$가 아닌데 $\gamma(\pi) - \gamma(0) = (0, 0)$이므로, 할선 사상의 첫 경우의 식이 뜻을 갖지 않는다. 이 항목이 단순성을 가정하는 까닭이 이것이다.
:::

## 역사와 맥락

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 단순 닫힌 평면 곡선의 전부호곡률이 $\pm 2\pi$라는 명제를 내접 다각형으로 증명하고, 더 개념적인 증명으로 호프(H. Hopf)의 1935년 논문 「평면 곡선의 접선과 현의 회전에 관하여」(Über die Drehung der Tangenten und Sehnen ebener Kurven)를 인용한다. 이 항목의 할선 사상은 한 주기 안의 두 시각을 잇는 현의 방향을 적은 것이고, 회전 지수 정리의 증명이 이것을 쓴다.

## 확인 질문

:::check[구석점에 $\mathbf{t}_\gamma(a)$를 두면 (4)는 어떻게 되는가?]
'단위원의 할선은 가운데 시각의 접벡터이다'에서 $0 < h < \pi$이면 점 $(h, 2\pi - h)$는 $\Delta_0$에 있고 가운데 시각이 $\pi$이므로 $S_0(h, 2\pi - h) = \mathbf{t}_\gamma(\pi) = (0, -1)$이다. 이 값은 $\mathbf{t}_\gamma(0) = (0, 1)$과 거리가 $2$이다. $h$는 얼마든지 작게 잡을 수 있으므로, 구석점에 $\mathbf{t}_\gamma(0)$을 두면 $\varepsilon = 1$에 맞는 (4)의 $\delta$가 없다. 구석점의 값은 $-\mathbf{t}_\gamma(a)$여야 한다.
:::

:::check[단위원에서 $S_0(0, \pi)$는 무엇인가?]
$\gamma(\pi) - \gamma(0) = (-1, 0) - (1, 0) = (-2, 0)$이므로 $S_0(0, \pi) = (-1, 0)$이다. 가운데 시각 $\pi/2$의 접벡터 $\mathbf{t}_\gamma(\pi/2) = (-1, 0)$과 같다.
:::

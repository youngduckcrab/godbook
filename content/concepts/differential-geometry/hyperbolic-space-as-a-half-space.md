---
title: 상반공간 모형의 쌍곡공간
title_en: "Hyperbolic Space as a Half-Space"
aliases: ["쌍곡공간", "상반공간 모형", "쌍곡공간의 측지선", "상반공간의 거리", "hyperbolic space", "upper half-space model", "geodesics of hyperbolic space", "distance in the upper half-space"]
kind: theorem
field: differential-geometry
msc: ["53C35", "51M10"]
level: undergrad
summary: "상반공간에 높이로 나눈 길이를 주면 모든 점이 서로 같은 모양인 완비 공간이 된다. 이 공간의 측지선이 세로 반직선과 바닥에 수직인 반원뿐임을 세로 평면으로 옮겨 증명하고, 두 점의 거리를 좌표의 식으로 구한다. 단면곡률은 일정하게 음수이고, 계량에 상수를 곱하면 어떤 음수든 그 값이 된다."
requires: [isometry-of-riemannian-manifolds, hopf-rinow-theorem, riemannian-distance, riemannian-geodesic, sectional-curvature, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, riemannian-metric-examples, orthogonal-matrix, simply-connected-space, hyperbolic-distance, totally-geodesic-submanifold, riemannian-geodesic-examples, contractible-space, path-connected-space, complete-riemannian-manifolds, curvature-examples, plane-and-complex-plane]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.1.8 The half-space model, Proposition 2.1.22, p.53, Proposition 2.1.23, pp.54–55; 2.1.9 Geodesics in the conformal models, Proposition 2.1.24, p.55; 2.1.10 Isometries of the conformal models, Proposition 2.1.27, p.56"
    checked: original
    note: "출처는 상반공간을 원판 모형의 반전으로 얻고, 측지선이 세로 반직선과 바닥에 직교하는 반원이라는 것을 쌍곡면 모형의 부분공간에서 옮겨 온다. 이 항목은 상반공간의 계량에서 바로 출발해 세로 평면으로 (3)을 증명한다. (1)의 상수배와 반전의 계산은 출처의 Proposition 2.1.27 과 같다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Proposition 2.1.12, pp.48–49, Corollary 2.1.13, Proposition 2.1.15, p.49; 2.4.1 Area and curvature, Corollary 2.4.2, pp.68–69"
    checked: original
    note: "출처는 쌍곡면 모형에서 측지선이 ℝ 전체에서 정의된다는 것으로 완비를 얻고, 거리의 쌍곡코사인을 로런츠 내적으로 적으며, 단면곡률 −1 을 원판의 넓이로 계산한다. 이 항목은 완비를 동차성에서 얻고, 거리를 측지선의 식에 두 시각을 넣어 계산하며, 곡률은 앞 단원의 계산을 인용한다."
  - ref: bishop-riemannian-geometry
    loc: "4.6 Induced semi-Riemannian metrics, Example 4.7, p.27; 4.7 Infinitesimal isometries–Killing fields 앞의 Remark 4.9, p.28"
    checked: original
    note: "출처는 쌍곡공간을 로런츠 내적을 준 공간의 이차초곡면의 한 조각으로 정하고, 등거리사상이 틀을 아무 틀로나 옮긴다는 것에서 음의 상수곡률이라고 말한다. 측지선이 원점을 지나는 평면과의 교선이라는 것은 교선을 고정하는 등거리사상으로 증명한다. 이 항목은 같은 공간을 상반공간으로 놓고 (3)과 (4)를 증명한다."
  - ref: chua-riemannian-geometry
    loc: "Completeness and the Hopf–Rinow theorem 소절의 예 (원고 1341–1347행)"
    checked: original
    note: "출처는 상반평면에 유클리드 계량을 주면 측지선이 끝없이 뻗지 못한다고 적는다. 반례 '같은 집합도 계량이 다르면 완비가 아닐 수 있습니다'는 이것을 모든 차원에서 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
[[isometry-of-riemannian-manifolds|리만 등거리사상]], [[hopf-rinow-theorem|완비]], [[riemannian-distance|리만 거리]] $d_g$, [[riemannian-geodesic|측지선과 그 속력]], [[sectional-curvature|상수곡률]]의 말을 쓴다. $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이고, $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 표준내적과 그 노름이다. $n$은 자연수이고 상반공간 $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$에 [[riemannian-metric-examples|계량]]
$$
g_x(v, w) = x_n^{-2}\langle v, w \rangle
$$
를 준다. $u \in \mathbb{R}^n$의 $n$번째 성분 $u_n$이 $0$이면 $u$를 **수평 벡터**라 한다.

**쌍곡공간.** $n \ge 2$일 때 $(\mathsf{U}^n, g)$를 $n$차원 **쌍곡공간**(hyperbolic space)이라 하고, 이렇게 나타낸 것을 쌍곡공간의 **상반공간 모형**이라 한다.

다음이 성립한다.

1. (등거리사상) 다음은 $\mathsf{U}^n$에서 $\mathsf{U}^n$으로 가는 리만 등거리사상이다.
   - (i) $\lambda > 0$이 실수이고 $b$가 수평 벡터일 때, $x$에서의 값이 $\lambda x + b$인 사상
   - (ii) $Q$가 $Qe_n = e_n$인 $n \times n$ [[orthogonal-matrix|직교행렬]]일 때, $x$에서의 값이 $Qx$인 사상
   - (iii) $x$에서의 값이 $S(x) = \lVert x \rVert^{-2}x$인 사상 $S$. 이때 $S \circ S$는 항등사상이다.
2. (동차, 완비, 단일연결) 모든 $x, y \in \mathsf{U}^n$에 대하여 $F(x) = y$인 리만 등거리사상 $F : \mathsf{U}^n \to \mathsf{U}^n$이 있다. $(\mathsf{U}^n, g)$는 완비이고, $\mathsf{U}^n$은 [[simply-connected-space|단일연결]]이다.
3. (측지선) 속력이 $1$인 측지선 $\gamma : \mathbb{R} \to \mathsf{U}^n$은 정확히 다음 두 꼴의 곡선이다.
   - (i) (세로 반직선) $a$는 수평 벡터, $b > 0$은 실수, $\sigma$는 $1$이거나 $-1$이고
     $$
     \gamma(t) = a + b\exp(\sigma t)e_n
     $$
   - (ii) (반원) $a$는 수평 벡터, $u$는 $\lVert u \rVert = 1$인 수평 벡터, $\rho > 0$과 $s$는 실수이고
     $$
     \begin{aligned}
     \gamma(t) &= a + \rho\tanh(t - s)\,u \\
     &\quad + \frac{\rho}{\cosh(t - s)}\,e_n
     \end{aligned}
     $$

   (ii)의 상은 평면 $\{a + y_1u + y_2e_n : y_1, y_2 \in \mathbb{R}\}$ 안에서 가운데가 $a$이고 반지름이 $\rho$인 원의 $y_2 > 0$인 쪽 반이다. $p \in \mathsf{U}^n$과 $v \in \mathbb{R}^n$이 $|v|_g = 1$을 만족하면, $p$에서 속도 $v$로 출발한 최대 측지선은 $\mathbb{R}$에서 정의된다. 그것은 $v$가 $e_n$의 실수배이면 (i)의 꼴이고, 아니면 (ii)의 꼴이다.
4. (곡률) $(\mathsf{U}^n, g)$는 상수곡률 $-1$을 갖는다.
5. (거리) 모든 $x, y \in \mathsf{U}^n$에서
   $$
   \cosh d_g(x, y) = 1 + \frac{\lVert x - y \rVert^2}{2x_ny_n}
   $$
   이다. $\gamma$가 (3)의 곡선이면 모든 실수 $t, t'$에서 $d_g(\gamma(t), \gamma(t')) = |t - t'|$이다. $n = 2$이면 $d_g(x, y) = d_{\mathfrak{H}}(\varpi(x), \varpi(y))$이다. 여기서 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]이고 $\varpi(x) = x_1 + x_2i$이다.
6. (계량의 수배) $\kappa > 0$이 실수이면 $\mathsf{U}^n$ 위의 계량 $\kappa^{-1}g$, 곧 $x$에서의 값이 $(\kappa x_n^2)^{-1}\langle v, w \rangle$인 계량은 완비이고 상수곡률 $-\kappa$를 가지며, 그 거리는 $\kappa^{-1/2}d_g$이고 그 측지선은 $g$의 측지선과 같다.
:::

:::english
Let $n$ be a positive integer and give $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$ the metric $g_x(v, w) = x_n^{-2}\langle v, w \rangle$. A vector $u \in \mathbb{R}^n$ is called horizontal if $u_n = 0$.

**Hyperbolic space.** For $n \ge 2$, $(\mathsf{U}^n, g)$ is called $n$-dimensional hyperbolic space, and this description is its upper half-space model.

1. (Isometries) The following are Riemannian isometries $\mathsf{U}^n \to \mathsf{U}^n$.
   - (i) The map with value $\lambda x + b$ at $x$, for real $\lambda > 0$ and horizontal $b$.
   - (ii) The map with value $Qx$ at $x$, for an orthogonal matrix $Q$ with $Qe_n = e_n$.
   - (iii) The map $S$ with $S(x) = \lVert x \rVert^{-2}x$. Here $S \circ S$ is the identity.
2. (Homogeneous, complete, simply connected) For all $x, y \in \mathsf{U}^n$ there is a Riemannian isometry $F : \mathsf{U}^n \to \mathsf{U}^n$ with $F(x) = y$. $(\mathsf{U}^n, g)$ is complete, and $\mathsf{U}^n$ is simply connected.
3. (Geodesics) The geodesics $\gamma : \mathbb{R} \to \mathsf{U}^n$ of speed $1$ are exactly the curves of the following two forms.
   - (i) (Vertical half-lines) $\gamma(t) = a + b\exp(\sigma t)e_n$ with $a$ horizontal, $b > 0$ real and $\sigma \in \{1, -1\}$.
   - (ii) (Half circles) $\gamma(t) = a + \rho\tanh(t - s)\,u + \rho\cosh(t - s)^{-1}e_n$ with $a$ horizontal, $u$ horizontal with $\lVert u \rVert = 1$, and real $\rho > 0$ and $s$.

   The image of (ii) is the half circle with centre $a$ and radius $\rho$ in the plane through $a$ in the directions $u$ and $e_n$. If $p \in \mathsf{U}^n$ and $v \in \mathbb{R}^n$ satisfy $|v|_g = 1$, the maximal geodesic starting at $p$ with velocity $v$ is defined on $\mathbb{R}$; it has the form (i) if $v$ is a multiple of $e_n$ and the form (ii) otherwise.
4. (Curvature) $(\mathsf{U}^n, g)$ has constant curvature $-1$.
5. (Distance) For all $x, y \in \mathsf{U}^n$, $\cosh d_g(x, y) = 1 + \lVert x - y \rVert^2/(2x_ny_n)$. If $\gamma$ is a curve as in (3), then $d_g(\gamma(t), \gamma(t')) = |t - t'|$ for all real $t, t'$. If $n = 2$, then $d_g(x, y) = d_{\mathfrak{H}}(\varpi(x), \varpi(y))$, where $d_{\mathfrak{H}}$ is the hyperbolic distance of the upper half-plane and $\varpi(x) = x_1 + x_2i$.
6. (Scaling) For real $\kappa > 0$ the metric $\kappa^{-1}g$ on $\mathsf{U}^n$ is complete and has constant curvature $-\kappa$; its distance is $\kappa^{-1/2}d_g$ and its geodesics are those of $g$.
:::

## 직관

$x_n$을 바닥에서 잰 높이라고 생각합시다. 높이가 $h$인 곳에서는 같은 화살표의 길이를 $1/h$배로 잽니다. 바닥 가까이에서는 조금만 움직여도 길고, 높은 곳에서는 멀리 가도 짧습니다. 그래서 같은 높이의 두 점 사이를 갈 때 옆으로 곧장 가는 것보다 위로 올라갔다가 내려오는 것이 이득입니다. 얼마나 올라가야 할지를 정확히 맞춘 길이 반원입니다.

그림 전체를 $\lambda$배로 늘이면 화살표도 $\lambda$배, 높이도 $\lambda$배가 되어 잰 길이는 그대로입니다. 늘이기와 옆으로 옮기기를 합치면 어느 점이든 다른 어느 점으로 보낼 수 있습니다. 바닥에 가까운 점도 높은 점도 이 기하 안에서는 구별되지 않습니다. 모든 점에서 똑같이 멀리 갈 수 있으므로 공간에 끝이 없습니다. 눈에 보이는 바닥은 무한히 먼 곳입니다.

차원이 높아도 새로 풀 방정식은 없습니다. 한 점에서 출발하는 방향 하나는 그 점을 지나는 세로 평면 하나에 담깁니다. 그 평면은 상반평면과 똑같은 모양으로 전측지이므로, 상반평면에서 이미 찾은 측지선을 그대로 옮기면 됩니다.

## 증명

:::idea
등거리사상은 높이와 노름이 얼마나 변하는지만 비교한다. 완비는 모든 점이 같은 모양이라는 데서 나온다. 측지선은 세로 평면으로 옮겨 상반평면의 것을 가져온다. 거리는, 완비이면 가장 짧은 측지선이 있으므로, 측지선의 식에 두 시각을 넣어 읽는다.
:::

:::hint
$S$의 미분의 노름은 $v$를 $x$ 방향과 그에 직교하는 방향으로 나누지 않아도, 제곱을 펼치면 두 항이 지워진다.
:::

:::hint
$v - v_ne_n$이 $0$이 아니면 그 방향의 단위벡터와 $e_n$이 생성하는 평면을 생각한다. $0$이면 세로 반직선 하나로 충분하다.
:::

:::hint
반원 위의 두 점에서는 $(\tanh t)^2 + (\cosh t)^{-2} = 1$을 쓰고, 마지막에 쌍곡코사인의 덧셈 공식을 쓴다.
:::

:::proof
"등거리 (n)"은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], "측지선 (n)"은 [[riemannian-geodesic|리만 측지선]], "전측지 (n)"은 [[totally-geodesic-submanifold|전측지 부분다양체]], "예 (n)"은 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 번호이다. $\mathsf{U}^n$은 $\mathbb{R}^n$의 열린집합이므로 모든 점에서의 접공간은 $\mathbb{R}^n$이고 $|v|_g = \lVert v \rVert/x_n$이다.

**(1).** 세 사상을 $F$로 쓴다. 각각 값이 $\mathsf{U}^n$에 드는 매끄러운 전단사이고 역함수도 매끄럽다는 것과, $x \in \mathsf{U}^n$, $v \in \mathbb{R}^n$에서 $\lVert d_xF(v) \rVert/F(x)_n = \lVert v \rVert/x_n$임을 보이면 된다(등거리 (1)의 (i)).

(i) $F(x)_n = \lambda x_n > 0$이고, 역함수는 $x$에서의 값이 $\lambda^{-1}x - \lambda^{-1}b$인 같은 꼴의 사상이다. $d_xF(v) = \lambda v$이므로 $\lVert \lambda v \rVert/(\lambda x_n) = \lVert v \rVert/x_n$이다.

(ii) $Q$는 내적을 보존하므로 $F(x)_n = \langle Qx, e_n \rangle = \langle Qx, Qe_n \rangle = x_n$이다. 역함수는 $Q^T$로 주어지고 $Q^Te_n = Q^TQe_n = e_n$이므로 같은 꼴이다. $\lVert d_xF(v) \rVert = \lVert Qv \rVert = \lVert v \rVert$이다.

(iii) $x \in \mathsf{U}^n$이면 $x \ne 0$이므로 $S$는 매끄럽고 $S(x)_n = \lVert x \rVert^{-2}x_n > 0$이다. $\lVert S(x) \rVert = \lVert x \rVert^{-1}$이므로 $S(S(x)) = \lVert x \rVert^2\lVert x \rVert^{-2}x = x$이고, $S$의 역함수는 $S$이다. $t$에서의 값이 $\lVert x + tv \rVert^{-2}$인 함수의 $t = 0$에서의 미분계수는 $-2\langle x, v \rangle\lVert x \rVert^{-4}$이므로
$$
\begin{aligned}
&d_xS(v) \\
&\quad = \frac{1}{\lVert x \rVert^2}\Bigl(v - \frac{2\langle x, v \rangle}{\lVert x \rVert^2}x\Bigr)
\end{aligned}
$$
이다. 괄호 안의 벡터의 노름의 제곱은
$$
\begin{aligned}
&\lVert v \rVert^2 - \frac{4\langle x, v \rangle^2}{\lVert x \rVert^2} + \frac{4\langle x, v \rangle^2}{\lVert x \rVert^2} \\
&\quad = \lVert v \rVert^2
\end{aligned}
$$
이다. 따라서 $\lVert d_xS(v) \rVert/S(x)_n = \lVert x \rVert^{-2}\lVert v \rVert/(\lVert x \rVert^{-2}x_n) = \lVert v \rVert/x_n$이다.

**(2).** $x, y \in \mathsf{U}^n$에 대하여 $\lambda = y_n/x_n > 0$, $b = y - \lambda x$라 하면 $b_n = y_n - \lambda x_n = 0$이다. (1)의 (i)의 사상은 $x$를 $\lambda x + b = y$로 보낸다.

$\mathsf{U}^n$은 $e_n$을 원소로 갖고, $x \in \mathsf{U}^n$, $t \in [0, 1]$이면 $(1 - t)x + te_n$의 $n$번째 성분은 $(1 - t)x_n + t > 0$이다. $(x, t)$에서의 값이 이 점인 함수는 연속이므로 $\mathsf{U}^n$의 항등함수에서 상수함수로의 호모토피이다. 따라서 $\mathsf{U}^n$은 [[contractible-space|축약가능]]하고, 그 항목의 (2)에 의해 경로연결이고 단일연결이다. 경로연결이므로 연결이다([[path-connected-space|경로연결 공간]]의 (3)). $\mathsf{U}^n$은 공집합이 아니고 연결이며 모든 점을 모든 점으로 보내는 리만 등거리사상이 있으므로 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (3)의 (ii)에 의해 완비이다.

**(3).** 먼저 두 꼴의 곡선이 속력이 $1$인 측지선임을 보인다.

(i)의 곡선. 예 (3)의 (i)에 의해 $(0, b\exp(\sigma t))$는 $\mathsf{U}^2$의 측지선이고 속력은 $1$이다. 전측지 (4)의 (iii)을 $\mathsf{U}^2$ 안에서 $E = \operatorname{span}(e_2)$, 기저 $e_2$와 점 $0$에 쓰면, $L = \{(0, h) : h > 0\}$은 $\mathsf{U}^2$에서 전측지이고 $ye_1 \in \mathsf{U}^1$을 $(0, y)$로 보내는 사상 $\mathsf{U}^1 \to L$은 리만 등거리사상이다. 전측지 (1)의 마지막 문장에 의해 위의 곡선은 $L$의 측지선이고, 측지선 (6)에 의해 $b\exp(\sigma t)e_1$은 $\mathsf{U}^1$의 측지선이다. 이제 같은 (4)의 (iii)을 $\mathsf{U}^n$ 안에서 $E = \operatorname{span}(e_n)$, 기저 $e_n$과 점 $a$에 쓴다. $ye_1$을 $a + ye_n$으로 보내는 사상은 $\mathsf{U}^1$에서 $\mathsf{U}^n$의 전측지 부분다양체로 가는 리만 등거리사상이므로, $a + b\exp(\sigma t)e_n$은 그 부분다양체의 측지선이고 따라서 $\mathsf{U}^n$의 측지선이다. 등거리사상은 속력을 바꾸지 않으므로 속력은 $1$이다.

(ii)의 곡선. $0$이 아닌 수평 벡터가 있으므로 $n \ge 2$이다. $u$, $e_n$은 $E = \operatorname{span}(u, e_n)$의 정규직교 기저이다. 전측지 (4)의 (iii)에 의해
$$
G(y) = a + y_1u + y_2e_n
$$
으로 정한 $G$는 $\mathsf{U}^2$에서 $\mathsf{U}^n$의 전측지 부분다양체 $M_E = \{a + x : x \in E\} \cap \mathsf{U}^n$으로 가는 리만 등거리사상이다. 예 (3)의 (ii)에서 $c = 0$으로 둔 측지선의 시각을 $s$만큼 옮기면(측지선 (5)) $\beta(t) = (\rho\tanh(t - s), \rho/\cosh(t - s))$는 $\mathsf{U}^2$의 속력이 $1$인 측지선이다. 측지선 (6)과 전측지 (1)에 의해 $G \circ \beta$는 $\mathsf{U}^n$의 측지선이고, 이것이 (ii)의 곡선이다. 속력은 $1$이다. $\beta$의 상은 예 (3)의 (ii)에 의해 원점이 가운데이고 반지름이 $\rho$인 반원이며, $G$는 $\mathbb{R}^2$의 거리를 보존하므로 상에 대한 말이 성립한다.

이제 $p \in \mathsf{U}^n$, $|v|_g = 1$이라 하고 $a = p - p_ne_n$, $v' = v - v_ne_n$이라 하자. 둘 다 수평 벡터이다. $\lVert v \rVert = p_n$이다.

$v' = 0$인 경우, 곧 $v$가 $e_n$의 실수배인 경우에는 $|v_n| = p_n$이므로 $v_n = \sigma p_n$인 $\sigma \in \{1, -1\}$이 있다. $b = p_n$으로 둔 (i)의 곡선은 $0$에서의 값이 $p$이고 속도가 $\sigma p_ne_n = v$이며 $\mathbb{R}$에서 정의된다. 측지선 (4)에 의해 이것이 최대 측지선이다.

$v' \ne 0$인 경우에는 $u = \lVert v' \rVert^{-1}v'$로 두고 이 $a$, $u$로 만든 위의 $G$를 쓴다. $G(0, p_n) = p$이고, $G$의 $(0, p_n)$에서의 미분은 $(\lVert v' \rVert, v_n)$을 $\lVert v' \rVert u + v_ne_n = v$로 보낸다. $G$가 계량을 보존하므로 $\mathsf{U}^2$에서 $(0, p_n)$을 속도 $(\lVert v' \rVert, v_n)$으로 출발한 최대 측지선 $\beta$의 속력은 $1$이다. 첫째 성분이 $0$이 아니므로 예 (3)의 (iii)에 의해 $\beta$는 $\mathbb{R}$에서 정의되고, 실수 $c$, $\rho > 0$, $s'$과 $0$이 아닌 실수 $\alpha$가 있어
$$
\begin{aligned}
&\beta(t) = \Bigl(c + \rho\tanh(\alpha t + s'), \\
&\qquad \frac{\rho}{\cosh(\alpha t + s')}\Bigr)
\end{aligned}
$$
이다. 이 곡선의 속력은 $|\alpha|$이므로(측지선 (5)) $\alpha$는 $1$이거나 $-1$이다. $s = -\alpha s'$으로 두면 $\alpha t + s' = \alpha(t - s)$이고, $\tanh$는 홀함수, $\cosh$는 짝함수이므로
$$
\begin{aligned}
G(\beta(t)) &= (a + cu) \\
&\quad + \rho\tanh(t - s)\,(\alpha u) \\
&\quad + \frac{\rho}{\cosh(t - s)}\,e_n
\end{aligned}
$$
이다. $a + cu$는 수평 벡터이고 $\alpha u$는 길이가 $1$인 수평 벡터이므로 이것은 (ii)의 꼴이다. 앞에서 보인 대로 $\mathsf{U}^n$의 측지선이고, $0$에서의 값은 $p$, 속도는 $v$이므로 측지선 (4)에 의해 $p$에서 속도 $v$로 출발한 최대 측지선이다.

속력이 $1$인 측지선 $\gamma : \mathbb{R} \to \mathsf{U}^n$은 측지선 (4)에 의해 $\gamma(0)$에서 속도 $\gamma'(0)$으로 출발한 최대 측지선이므로 (i)이나 (ii)의 꼴이다.

**(4).** [[curvature-examples|곡률의 계산]]의 (3)의 (i)이다.

**(5).** 먼저 (3)의 곡선 $\gamma$와 실수 $t, t'$에 대하여
$$
\begin{aligned}
&1 + \frac{\lVert \gamma(t) - \gamma(t') \rVert^2}{2\gamma(t)_n\gamma(t')_n} \\
&\quad = \cosh(t - t')
\end{aligned}
$$
임을 보인다. (i)의 곡선이면 $z = \exp(\sigma t)$, $z' = \exp(\sigma t')$으로 둘 때 왼쪽의 분수는
$$
\frac{(z - z')^2}{2zz'} = \frac{1}{2}\Bigl(\frac{z}{z'} + \frac{z'}{z}\Bigr) - 1
$$
이다. $z/z' = \exp(\sigma(t - t'))$이므로 이것은 $\cosh(\sigma(t - t')) - 1 = \cosh(t - t') - 1$이다. (ii)의 곡선이면 $T = t - s$, $T' = t' - s$라 하자. $(\tanh T)^2 + (\cosh T)^{-2} = 1$이므로 ([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)) $u$와 $e_n$이 정규직교인 것에서
$$
\begin{aligned}
&\rho^{-2}\lVert \gamma(t) - \gamma(t') \rVert^2 \\
&\ = (\tanh T - \tanh T')^2 \\
&\quad + \Bigl(\frac{1}{\cosh T} - \frac{1}{\cosh T'}\Bigr)^2 \\
&\ = 2 - 2\tanh T\tanh T' \\
&\quad - \frac{2}{\cosh T\cosh T'}
\end{aligned}
$$
이다. $2\gamma(t)_n\gamma(t')_n = 2\rho^2/(\cosh T\cosh T')$으로 나누면 분수는 $\cosh T\cosh T' - \sinh T\sinh T' - 1$이고, 덧셈 공식(같은 항목의 (5)와 (1))에 의해 $\cosh(T - T') - 1 = \cosh(t - t') - 1$이다.

$x, y \in \mathsf{U}^n$이라 하자. $x = y$이면 거리의 식의 양쪽은 $1$이다. $x \ne y$이면 $d = d_g(x, y) > 0$이고, (2)와 [[hopf-rinow-theorem|호프–리노 정리]]의 (3)에 의해 $x$에서 $y$로 가고 길이가 $d$인 측지선 $\delta : [0, 1] \to \mathsf{U}^n$이 있다. 그 속력은 측지선 (2)의 (i)에 의해 $d$이다. $[0, d]$에서 $t$에서의 값이 $\delta(t/d)$인 곡선은 속력이 $1$인 측지선이고, 측지선 (4)와 위의 (3)에 의해 (3)의 어떤 곡선 $\gamma$를 $[0, d]$로 제한한 것이다. $\gamma(0) = x$, $\gamma(d) = y$이므로 방금 보인 식에 $t = 0$, $t' = d$를 넣으면 거리의 식이 나온다.

$\gamma$가 (3)의 곡선이면 두 식을 견주어 $\cosh d_g(\gamma(t), \gamma(t')) = \cosh(t - t')$이고, $d_g \ge 0$이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $d_g(\gamma(t), \gamma(t')) = |t - t'|$이다.

$n = 2$이면 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1)과 (3)에 의해 $\operatorname{Im}\varpi(x) = x_2$이고 $|\varpi(x) - \varpi(y)| = \lVert x - y \rVert$이다. 따라서 $\cosh d_g(x, y)$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)의 식에 의해 $\cosh d_{\mathfrak{H}}(\varpi(x), \varpi(y))$와 같고, 두 거리가 $0$ 이상이므로 서로 같다.

**(6).** $c = \kappa^{-1}$이라 하자. 상수곡률은 [[sectional-curvature|단면곡률]]의 (4)의 (ii)에 의해 $-1/c = -\kappa$이고, 거리는 [[riemannian-distance|리만 거리와 그 위상]]의 (5)의 (iii)에 의해 $\sqrt{c}\,d_g$이며, 측지선은 측지선 (6)에 의해 같다. 리만 등거리사상 $F : (\mathsf{U}^n, g) \to (\mathsf{U}^n, g)$는 양쪽 계량에 $c$를 곱해도 계량을 보존하므로 $cg$에 대해서도 리만 등거리사상이다. 따라서 (2)와 완비인 계량의 판정과 예의 (3)의 (ii)에 의해 $cg$는 완비이다.
:::

## 예시와 반례

:::example[같은 높이의 두 점 사이에서 옆길은 가장 짧지 않습니다]
$n \ge 2$이고 $x = e_n$, $y = e_1 + e_n$이라 합시다. 높이 $1$을 지키며 옆으로 가는 선분의 길이는 $1$입니다. 거리의 식은 $\cosh d_g(x, y) = 1 + \frac{1}{2} = \frac{3}{2}$이므로 $d_g(x, y) = \operatorname{arcosh}\frac{3}{2} = 0.962\ldots$로 더 짧습니다.

가장 짧은 길은 가운데가 $\frac{1}{2}e_1$인 반원의 호입니다. 반지름은 $\sqrt{1/4 + 1} = \sqrt{5}/2$이므로 가장 높은 곳의 높이는 $1.118\ldots$입니다. 조금만 올라가도 이득이 납니다.
:::

:::example[공간에서 거리와 측지선을 함께 봅니다]
$n = 3$이고 $u = (3/5, 4/5, 0)$이라 합시다. 두 점 $x = -3u + 4e_3 = (-9/5, -12/5, 4)$와 $y = 3u + 4e_3 = (9/5, 12/5, 4)$는 원점이 가운데이고 반지름이 $5$인 반원 위에 있습니다. 거리의 식에서
$$
\cosh d_g(x, y) = 1 + \frac{36}{2 \cdot 16} = \frac{17}{8}
$$
입니다.

측지선으로 확인해 봅시다. $a = 0$, $\rho = 5$, $s = 0$인 반원에서 $5\tanh t = 3$인 시각은 $t = \ln 2$입니다. $x$는 시각 $-\ln 2$에, $y$는 시각 $\ln 2$에 지나므로 거리는 $2\ln 2$입니다. 실제로 $\cosh(2\ln 2) = \frac{1}{2}(4 + \frac{1}{4}) = \frac{17}{8}$입니다.
:::

:::example[평면에서는 원에 대한 반전입니다]
$n = 2$이고 $z = \varpi(x)$라 하면 $\varpi(S(x)) = z/|z|^2 = 1/\overline{z}$입니다. 이것은 가운데가 $0$이고 반지름이 $1$인 원에 대한 반전을 상반평면에 제한한 것입니다. $S$는 노름이 $1$인 점을 모두 고정하고, 세로 반직선 $\{e_1 + he_2 : h > 0\}$을 $0$과 $e_1$을 지름의 두 끝으로 하는 반원으로 옮깁니다. $S(e_1 + he_2) = (1 + h^2)^{-1}(e_1 + he_2)$이고 이 점에서 $\frac{1}{2}e_1$까지의 거리가 $\frac{1}{2}$이기 때문입니다. 두 꼴의 측지선은 겉모습만 다르고 등거리사상으로 서로 옮겨집니다.
:::

:::counterexample[위로 옮기기는 등거리사상이 아닙니다]
$x$에서의 값이 $x + e_n$인 사상은 상반공간을 그 안으로 보내지만 $|v|_g$를 $x_n/(x_n + 1)$배로 줄입니다. (1)의 (i)에서 $b$가 수평 벡터라는 가정은 뺄 수 없습니다. (ii)의 $Qe_n = e_n$도 그렇습니다. $Q = -I_n$은 직교행렬이지만 $\mathsf{U}^n$의 점을 모두 밖으로 보냅니다.
:::

:::counterexample[같은 집합도 계량이 다르면 완비가 아닐 수 있습니다]
$\mathsf{U}^n$에 유도 계량, 곧 $\langle v, w \rangle$를 그대로 주면 완비가 아닙니다. $e_n$에서 속도 $-e_n$으로 출발한 측지선은 $(1 - t)e_n$이고 $t < 1$까지만 정의됩니다. 높이로 나눈 계량에서는 같은 반직선을 따라 바닥으로 내려가는 데 시간이 끝없이 걸립니다. 높이 $b\exp(-t)$는 어느 시각에도 $0$이 되지 않습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (3), (4), (5)는 무엇을 말하나요?]
수평 벡터가 $0$뿐이므로 (1)의 (i)은 상수배만 남고 (3)의 (ii)는 없습니다. 속력이 $1$인 측지선은 $b\exp(\pm t)e_1$뿐입니다. 거리의 식에서 $x = re_1$, $y = qe_1$을 넣으면 $\cosh d_g(x, y) = \frac{1}{2}(r/q + q/r)$이므로 $d_g(x, y) = |\ln r - \ln q|$입니다. 로그를 씌우면 보통의 직선과 똑같은 공간입니다. 접공간에 평면이 없으므로 곡률이 $-1$이라는 말은 약속에 따라 성립할 뿐이고, $0$이라고 해도 참입니다. 쌍곡공간이라는 이름을 $n \ge 2$에서만 쓰는 까닭입니다.
:::

:::check[단면곡률이 $-4$인 쌍곡공간에서 (3)의 곡선은 속력이 얼마이고 두 점 사이의 거리는 어떻게 되나요?]
(6)에서 $\kappa = 4$입니다. 계량이 $\frac{1}{4}g$이므로 길이는 모두 반으로 줄어듭니다. (3)의 곡선은 그대로 측지선이지만 속력은 $\frac{1}{2}$이고, 거리 $d$는 $\cosh(2d) = 1 + \lVert x - y \rVert^2/(2x_ny_n)$을 만족합니다. 곡률의 크기가 클수록 같은 두 점 사이가 더 가깝습니다.
:::

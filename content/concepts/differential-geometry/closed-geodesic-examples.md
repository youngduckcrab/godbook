---
title: 닫힌 측지선의 예
title_en: Examples of Closed Geodesics
aliases: [평평한 토러스의 닫힌 측지선, 나팔 모양의 완비 계량, 닫힌 측지선이 없는 완비 다양체, closed geodesics on the flat torus, complete surface without closed geodesics]
kind: proposition
field: differential-geometry
msc: ["53C22", "53C20"]
level: undergrad
summary: 평평한 토러스에서는 두 방향으로 감은 횟수가 자유 호모토피류를 정하고, 류마다 가장 짧은 고리가 평행한 닫힌 측지선들로 주어진다. 한쪽으로 가늘어지는 나팔은 완비이지만 닫힌 측지선이 하나도 없다. 구면의 큰 원은 닫힌 측지선이지만 한 점으로 오므라든다.
requires: [shortest-loop-in-a-homotopy-class, homotopy-of-nearby-loops, hopf-rinow-theorem, isometry-of-riemannian-manifolds, covering-map, riemannian-metric-examples, riemannian-geodesic-examples, rn-identifications-and-concatenation, smooth-manifold-in-rn, connected-space, local-isometry-is-a-covering, length-in-a-riemannian-metric, continuous-image-of-connected, complete-riemannian-manifolds, path-lifting, homotopy-lifting, exponential-covering-of-circle, riemannian-distance, riemannian-geodesic, sphere-is-simply-connected, simply-connected-space]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "7.2 Loops and Closed Geodesics, p.49"
    checked: original
    note: "출처는 완비이지만 콤팩트가 아니면 길이를 줄이는 고리의 열이 무한히 먼 곳으로 달아날 수 있어서 자유 호모토피류에서는 같은 방법이 통하지 않을 수 있다고 설명한다. (2)의 (iii)은 이 일이 실제로 일어나는 예이다."
  - ref: martelli-geometric-topology
    loc: "4.1.3 Cusps, pp.111–112; Proposition 4.1.13, p.114"
    checked: original
    note: "(2)의 나팔은 출처가 첨점(cusp)이라 부르는 쌍곡 곡면이다. 출처는 상반공간을 평행이동의 군으로 나눈 몫으로 정하고, Remark 4.1.6에서 (2)와 같은 꼴의 계량으로 적으며(지수의 부호가 반대이다) Example 4.1.8에서 높이마다 원의 길이를 적는다. 닫힌 측지선이 없다는 것은 Proposition 4.1.13의 포물형 원소에 관한 부분에서 나온다. 이 항목은 몫을 쓰지 않고 ℝ³ 안의 원기둥에 계량을 주며, (ii)를 상반평면의 측지선의 식으로 증명한다."
  - ref: chua-riemannian-geometry
    loc: "Further properties of geodesics 소절의 토러스 예 (원고 1286–1290행)"
    checked: original
    note: "출처는 몫 ℝⁿ/ℤⁿ으로 정한 토러스에서 측지선이 직선에서 오고 두 점을 잇는 측지선이 무한히 많다는 것을 예로 든다. (1)은 같은 토러스를 ℝ⁴ 안의 다양체로 놓고 닫힌 측지선을 다룬다."
  - ref: martelli-geometric-topology
    loc: "3.4.8 Flat tori, p.95; 7.1.1 The Teichmüller space of the torus, Remark 7.1.4, p.192"
    checked: original
    note: "출처는 평면을 격자로 나눈 평평한 토러스에서 기본군의 자명하지 않은 원소마다 닫힌 측지선이 평행이동을 빼고 하나 있고, 그것이 단순한 것은 원소가 primitive일 때라고 증명 없이 적는다. (1)의 (iii)은 정사각형 격자의 경우를 길이와 함께 증명한 것이다. 평행이동한 것들은 반례 '가장 짧은 고리는 여럿일 수 있다'에, 단순하지 않은 것은 감는 쌍이 (2, 0)인 확인 질문에 나온다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
닫힌 측지선과 가장 짧은 고리는 [[shortest-loop-in-a-homotopy-class|호모토피류 안의 가장 짧은 고리]], 고리와 자유 호모토픽은 [[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 국소 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 피복 사상과 들어올림은 [[covering-map|피복 사상]]의 것이다. 유도 계량, 계량 $g \oplus \phi^2h$는 [[riemannian-metric-examples|리만 계량의 예]], 상반평면 $\mathsf{U}^2$와 그 계량은 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]], 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. $\mathbb{Z}^2 = \{z \in \mathbb{R}^2 : z_1, z_2 \in \mathbb{Z}\}$이고 $\lVert \cdot \rVert$는 표준 노름이다.

1. (평평한 토러스) $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에 유도 계량을 주고 $P : \mathbb{R}^2 \to T$를
   $$
   \begin{aligned}
   &P(x) = (\cos x_1, \sin x_1, \\
   &\quad \cos x_2, \sin x_2)
   \end{aligned}
   $$
   로 정하자. $\mathbb{R}^2$에도 유도 계량을 준다.
   - (i) $T$는 콤팩트이고 [[connected-space|연결]]인 $2$차원 다양체이며, $P$는 국소 등거리사상이고 피복 사상이다. $P(x) = P(y)$인 것은 정확히 $y - x = 2\pi z$인 $z \in \mathbb{Z}^2$이 있을 때이다.
   - (ii) $\alpha$가 $T$의 고리이고 $\tilde{\alpha}$가 $P$를 통한 $\alpha$의 들어올림이면 $\tilde{\alpha}(1) - \tilde{\alpha}(0) = 2\pi z$인 $z \in \mathbb{Z}^2$이 있고, $z$는 들어올림에 따르지 않는다. 이 $z$를 $\alpha$의 **감는 쌍**이라 한다. $T$의 두 고리가 자유 호모토픽인 것은 정확히 감는 쌍이 같을 때이다.
   - (iii) $z \in \mathbb{Z}^2$이고 감는 쌍이 $z$인 고리 전체의 집합을 $\mathcal{F}_z$라 하자. $\mathcal{F}_z$의 가장 짧은 고리의 길이는 $2\pi\lVert z \rVert$이다. $z \ne 0$이면 $\mathcal{F}_z$에 드는 닫힌 측지선 $[0, 1] \to T$는 정확히 $x \in \mathbb{R}^2$에 대하여 $s$에서의 값이 $P(x + 2\pi sz)$인 곡선들이고, 모두 $\mathcal{F}_z$의 가장 짧은 고리이다. $\mathcal{F}_0$의 가장 짧은 고리는 상수 곡선이고 $\mathcal{F}_0$에 드는 닫힌 측지선은 없다.
2. (나팔) $L = \mathbb{R}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^3$의 점 $te_1 \frown q$와 그 점에서의 접벡터 $v \frown w$에서
   $$
   |v \frown w|_k^2 = \lVert v \rVert^2 + \exp(2t)\lVert w \rVert^2
   $$
   인 리만 계량 $k$를 주자.
   - (i) $L$은 연결이고 콤팩트가 아니며 $(L, k)$는 완비이다. $P(x) = (-\ln x_2, \cos x_1, \sin x_1)$로 정한 $P : \mathsf{U}^2 \to L$은 국소 등거리사상이고 피복 사상이다.
   - (ii) $(L, k)$에는 닫힌 측지선이 없다.
   - (iii) 실수 $t$에 대하여 $\rho_t(s) = (t, \cos 2\pi s, \sin 2\pi s)$인 고리 $\rho_t$의 길이는 $2\pi\exp(t)$이다. $\rho_0$과 자유 호모토픽인 고리 전체의 집합을 $\mathcal{F}$라 하면 모든 $\rho_t$가 $\mathcal{F}$에 들고, $\mathcal{F}$에 드는 조각마다 연속미분가능한 곡선의 길이는 모두 양수이며, $\mathcal{F}$에는 가장 짧은 고리가 없다.
   - (iv) $q = \rho_t(0)$이라 하자. 기본군의 원소 $[\rho_t] \in \pi_1(L, q)$에는 가장 짧은 고리이고 측지선인 것이 있다. 그것은 닫힌 측지선이 아니다.
3. (구면) $n \ge 2$가 자연수이고 $r > 0$이며 $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$에 유도 계량을 주자. $p \in \mathbb{S}^n(r)$이고 $\langle p, v \rangle = 0$, $\lVert v \rVert = 1$인 $v \in \mathbb{R}^{n+1}$에 대하여
   $$
   \gamma(t) = \cos\frac{t}{r}\,p + r\sin\frac{t}{r}\,v
   $$
   로 정한 $\gamma : [0, 2\pi r] \to \mathbb{S}^n(r)$는 길이가 $2\pi r$인 닫힌 측지선이다. 그러나 $s$에서의 값이 $\gamma(2\pi rs)$인 고리는 상수 연속 경로와 자유 호모토픽이다.
:::

:::english
Let $\mathbb{Z}^2 = \{z \in \mathbb{R}^2 : z_1, z_2 \in \mathbb{Z}\}$ and let $\lVert \cdot \rVert$ be the standard norm.

1. (The flat torus) Give $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$ the induced metric and define $P : \mathbb{R}^2 \to T$ by
   $$
   \begin{aligned}
   &P(x) = (\cos x_1, \sin x_1, \\
   &\quad \cos x_2, \sin x_2),
   \end{aligned}
   $$
   where $\mathbb{R}^2$ also has the induced metric.
   - (i) $T$ is a compact connected manifold of dimension $2$, and $P$ is a local isometry and a covering map. We have $P(x) = P(y)$ if and only if $y - x = 2\pi z$ for some $z \in \mathbb{Z}^2$.
   - (ii) If $\alpha$ is a loop in $T$ and $\tilde{\alpha}$ is a lift of $\alpha$ through $P$, then $\tilde{\alpha}(1) - \tilde{\alpha}(0) = 2\pi z$ for some $z \in \mathbb{Z}^2$, and $z$ does not depend on the lift. We call $z$ the **winding pair** of $\alpha$. Two loops in $T$ are freely homotopic if and only if they have the same winding pair.
   - (iii) Let $z \in \mathbb{Z}^2$ and let $\mathcal{F}_z$ be the set of all loops with winding pair $z$. The shortest loops of $\mathcal{F}_z$ have length $2\pi\lVert z \rVert$. If $z \ne 0$, the closed geodesics $[0, 1] \to T$ in $\mathcal{F}_z$ are exactly the curves whose value at $s$ is $P(x + 2\pi sz)$ with $x \in \mathbb{R}^2$, and all of them are shortest loops of $\mathcal{F}_z$. The shortest loops of $\mathcal{F}_0$ are the constant curves, and $\mathcal{F}_0$ contains no closed geodesic.
2. (A trumpet) On $L = \mathbb{R}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^3$ take the Riemannian metric $k$ with
   $$
   |v \frown w|_k^2 = \lVert v \rVert^2 + \exp(2t)\lVert w \rVert^2
   $$
   for a tangent vector $v \frown w$ at the point $te_1 \frown q$.
   - (i) $L$ is connected and not compact, and $(L, k)$ is complete. Let $\mathsf{U}^2 = \{x \in \mathbb{R}^2 : x_2 > 0\}$ have the metric with $|v| = \lVert v \rVert/x_2$ at $x$. The map $P : \mathsf{U}^2 \to L$ given by $P(x) = (-\ln x_2, \cos x_1, \sin x_1)$ is a local isometry and a covering map.
   - (ii) $(L, k)$ has no closed geodesic.
   - (iii) For real $t$, the loop $\rho_t(s) = (t, \cos 2\pi s, \sin 2\pi s)$ has length $2\pi\exp(t)$. Let $\mathcal{F}$ be the set of all loops freely homotopic to $\rho_0$. Every $\rho_t$ is in $\mathcal{F}$, every piecewise continuously differentiable curve in $\mathcal{F}$ has positive length, and $\mathcal{F}$ has no shortest loop.
   - (iv) Let $q = \rho_t(0)$. The element $[\rho_t] \in \pi_1(L, q)$ of the fundamental group has a shortest loop that is a geodesic. It is not a closed geodesic.
3. (Spheres) Let $n \ge 2$ be a natural number, let $r > 0$, and give $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$ the induced metric. For $p \in \mathbb{S}^n(r)$ and $v \in \mathbb{R}^{n+1}$ with $\langle p, v \rangle = 0$ and $\lVert v \rVert = 1$, the curve $\gamma : [0, 2\pi r] \to \mathbb{S}^n(r)$ given by
   $$
   \gamma(t) = \cos\frac{t}{r}\,p + r\sin\frac{t}{r}\,v
   $$
   is a closed geodesic of length $2\pi r$. However, the loop whose value at $s$ is $\gamma(2\pi rs)$ is freely homotopic to a constant path.
:::

## 직관

세 곡면에 고무줄을 감아 봅시다.

평평한 토러스는 네모난 종이의 마주 보는 변끼리 붙인 것입니다. 종이를 벽지처럼 평면에 끝없이 이어 붙여 놓으면 토러스의 길은 평면의 길이 되고, 고리는 한 점에서 그 점의 다른 복사본으로 가는 길이 됩니다. 두 복사본 사이의 가장 짧은 길은 선분입니다. 그래서 어느 복사본으로 가는지가 고무줄을 감은 방식을 정하고, 팽팽해진 고무줄은 곧은 선입니다. 선을 옆으로 밀어도 길이가 같으므로 가장 짧은 자리는 하나가 아닙니다.

나팔은 한쪽으로 갈수록 가늘어집니다. 감긴 고무줄은 가는 쪽으로 밀수록 짧아지지만 길이가 $0$이 되지는 않고, 멈추는 자리도 없습니다. 나팔을 펼치면 상반평면이 되는데, 상반평면의 측지선은 올라갔다 내려오는 반원이거나 한쪽으로만 가는 반직선이라서 같은 높이로 같은 방향으로 돌아오는 일이 없습니다.

구면의 큰 원은 팽팽합니다. 그러나 살짝 옆으로 밀면 미끄러져 한 점으로 오므라듭니다. 닫힌 측지선이라고 해서 류 안에서 가장 짧은 것은 아닙니다.

## 증명

:::idea
토러스와 나팔은 측지선을 다 아는 공간 $\mathbb{R}^2$와 $\mathsf{U}^2$에서 오는 국소 등거리 피복을 갖는다. 고리와 측지선을 들어올려 위에서 계산한다.
:::

:::hint
고리를 들어올리면 길이는 그대로이고, 두 끝점은 피복 사상으로 같은 점에 간다.
:::

:::hint
(2)의 (ii)에서는 들어올린 측지선의 둘째 좌표만 본다. 두 끝에서 높이가 같고 높이의 미분계수도 같아야 한다.
:::

:::proof
"피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]], "고리 (n)"은 가까운 고리는 호모토픽하다, "길이 (n)"은 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], "예 (n)"은 측지선과 지수 사상의 예의 번호이다. 곡선이라고만 하면 조각마다 연속미분가능한 것을 뜻한다.

**들어올림의 길이.** $F : M \to M'$이 국소 등거리사상이고 피복 사상이며, $\alpha : [0, 1] \to M'$이 곡선이고 $\tilde{\alpha}$가 $\alpha$의 들어올림이라 하자. $\tilde{\alpha}$는 곡선이고 길이가 $\alpha$와 같다. 모든 $t_0 \in [0, 1]$에 대하여 $\tilde{\alpha}(t_0)$을 품는 열린집합 $M_0$가 있어 $F$는 $M_0$에서 열린집합 $F(M_0)$로 가는 미분동형이므로(리만 등거리사상과 끌어온 계량의 (1)의 (ii)), $t_0$ 근방에서 $\tilde{\alpha}$는 $\alpha$에 $F|_{M_0}$의 매끄러운 역을 합성한 것이다. 따라서 $\alpha$가 연속미분가능한 닫힌구간마다 $\tilde{\alpha}$도 그렇다. 길이는 길이 (4)의 (ii)에 의해 같다.

**(1)의 (i).** $\mathbb{S}^1$은 콤팩트인 $1$차원 다양체이므로(예 (2)) $T$는 $2$차원 다양체이고(ℝᴺ 안의 매끄러운 다양체의 (3)) 콤팩트이다(ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (vii)). $\mathbb{S}^1$의 점은 $(\cos\theta, \sin\theta)$ 꼴이므로 $T = P(\mathbb{R}^2)$이고, $T$는 연결인 $\mathbb{R}^2$의 연속인 상으로서 연결이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). $v \in \mathbb{R}^2$이면
$$
\begin{aligned}
&DP(x)v = (-v_1\sin x_1,\ v_1\cos x_1, \\
&\quad -v_2\sin x_2,\ v_2\cos x_2)
\end{aligned}
$$
이므로 $\lVert DP(x)v \rVert = \lVert v \rVert$이다. 두 다양체의 차원이 같으므로 $P$는 국소 등거리사상이다(리만 등거리사상과 끌어온 계량의 (1)의 (i)). $\mathbb{R}^2$의 유도 계량은 완비이므로([[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (2)) 피복 (1)의 (iii)에 의해 $P$는 피복 사상이다. 두 각의 코사인과 사인이 각각 같은 것은 정확히 두 각의 차가 $2\pi$의 정수배일 때이므로 마지막 문장이 나온다.

**(1)의 (ii).** $P(\tilde{\alpha}(0)) = \alpha(0) = \alpha(1) = P(\tilde{\alpha}(1))$이므로 (i)에 의해 $z$가 있다. $\hat{\alpha}$도 $\alpha$의 들어올림이면 $\hat{\alpha}(0) = \tilde{\alpha}(0) + 2\pi y$인 $y \in \mathbb{Z}^2$이 있다. $s$에서의 값이 $\tilde{\alpha}(s) + 2\pi y$인 연속 경로도 $\alpha$의 들어올림이고 $0$에서의 값이 $\hat{\alpha}(0)$이므로 [[path-lifting|경로 들어올림]]의 (1)에 의해 $\hat{\alpha}$와 같다. 따라서 $\hat{\alpha}(1) - \hat{\alpha}(0) = 2\pi z$이다.

$H$가 $\alpha$에서 $\beta$로의 자유 호모토피라 하자. [[homotopy-lifting|호모토피 들어올림]]의 (1)에 의해 $P \circ \tilde{H} = H$인 연속함수 $\tilde{H} : [0, 1] \times [0, 1] \to \mathbb{R}^2$가 있다. $H(0, t) = H(1, t)$이므로 (i)에 의해 $\bigl(\tilde{H}(1, t) - \tilde{H}(0, t)\bigr)/(2\pi)$의 두 성분은 모두 정수이고 $t$에 연속이다. $[0, 1]$이 연결이므로 두 성분은 상수이다([[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (i)). $t = 0$에서의 값은 $\alpha$의 감는 쌍이고 $t = 1$에서의 값은 $\beta$의 감는 쌍이므로 둘은 같다.

거꾸로 $\alpha$와 $\beta$의 감는 쌍이 모두 $z$라 하고 들어올림 $\tilde{\alpha}$, $\tilde{\beta}$를 잡자. $H(s, t) = P\bigl((1 - t)\tilde{\alpha}(s) + t\tilde{\beta}(s)\bigr)$는 연속이고 $H(s, 0) = \alpha(s)$, $H(s, 1) = \beta(s)$이다. 괄호 안의 점의 $s = 1$에서의 값에서 $s = 0$에서의 값을 뺀 것은 $(1 - t)2\pi z + t2\pi z = 2\pi z$이므로 $H(0, t) = H(1, t)$이다. 따라서 $H$는 자유 호모토피이다.

**(1)의 (iii).** $\alpha \in \mathcal{F}_z$가 곡선이고 $\tilde{\alpha}$가 그 들어올림이면, 들어올림의 길이와 [[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (i), (5)의 (iv)에 의해
$$
\begin{aligned}
&\ell(\alpha) = \ell(\tilde{\alpha}) \\
&\quad \ge \lVert \tilde{\alpha}(1) - \tilde{\alpha}(0) \rVert \\
&\quad = 2\pi\lVert z \rVert
\end{aligned}
$$
이다. $x \in \mathbb{R}^2$에 대하여 $\alpha_x(s) = P(x + 2\pi sz)$라 하면, $s$에서의 값이 $x + 2\pi sz$인 직선은 $\alpha_x$의 들어올림이고 길이가 $2\pi\lVert z \rVert$이므로 $\alpha_x$는 감는 쌍이 $z$인 가장 짧은 고리이다. 직선은 $\mathbb{R}^2$의 측지선이므로(예 (1)) $\alpha_x$는 측지선이다([[riemannian-geodesic|리만 측지선]]의 (6)). $P(y + 2\pi z) = P(y)$가 모든 $y$에서 성립하므로 $DP(x + 2\pi z) = DP(x)$이고, $\alpha_x'(1) = \alpha_x'(0)$이다. $z \ne 0$이면 속력 $2\pi\lVert z \rVert$가 양수이므로 $\alpha_x$는 닫힌 측지선이다.

거꾸로 $\alpha : [0, 1] \to T$가 $\mathcal{F}_z$에 드는 측지선이라 하자. 피복 (1)의 (ii)에 의해 측지선인 들어올림 $\tilde{\alpha}$가 있고, 예 (1)에 의해 $\tilde{\alpha}(s) = x + sv$이다. $v = \tilde{\alpha}(1) - \tilde{\alpha}(0) = 2\pi z$이므로 $\alpha = \alpha_x$이다. $z = 0$이면 $\alpha$는 상수 곡선이므로 닫힌 측지선이 아니다. $z = 0$일 때 가장 짧은 고리는 길이가 $0$인 곡선, 곧 상수 곡선이다(길이 (3)).

**(2)의 (i).** $k$는 $\mathbb{R}^1$과 $\mathbb{S}^1$의 유도 계량 $g$, $h$와 $\phi(te_1) = \exp(t)$로 만든 $g \oplus \phi^2h$이다(리만 계량의 예의 (4)). $(t, 1, 0)$의 첫째 좌표는 유계가 아니므로 $L$은 콤팩트가 아니다. $P(\mathsf{U}^2) = L$이고 $\mathsf{U}^2$는 연결이므로 $L$은 연결이다. $x \in \mathsf{U}^2$, $v \in \mathbb{R}^2$이면
$$
\begin{aligned}
&DP(x)v = \Bigl(-\frac{v_2}{x_2},\ -v_1\sin x_1, \\
&\quad v_1\cos x_1\Bigr)
\end{aligned}
$$
이고 $P(x)$의 첫째 좌표는 $t = -\ln x_2$이므로 $\exp(2t) = x_2^{-2}$이다. 따라서
$$
\begin{aligned}
|DP(x)v|_k^2 &= \frac{v_2^2}{x_2^2} + \frac{v_1^2}{x_2^2} \\
&= \frac{\lVert v \rVert^2}{x_2^2}
\end{aligned}
$$
이고, 이것은 $\mathsf{U}^2$의 계량으로 잰 $v$의 노름의 제곱이다. 두 다양체의 차원이 $2$로 같으므로 $P$는 국소 등거리사상이다. 예 (3)의 (iii)에 의해 $\mathsf{U}^2$의 모든 최대 측지선은 $\mathbb{R}$에서 정의되므로 호프–리노 정리의 (2)에 의해 $\mathsf{U}^2$는 완비이다. 피복 (1)에 의해 $(L, k)$는 완비이고 $P$는 피복 사상이다.

**(2)의 (ii).** $\gamma : [a, b] \to L$이 닫힌 측지선이라 하고, 피복 (1)의 (ii)로 얻은 측지선인 들어올림 $\tilde{\gamma} : [a, b] \to \mathsf{U}^2$의 둘째 성분을 $y$라 하자. $\gamma$의 첫째 성분은 $-\ln y$이고 그 도함수는 $-y'/y$이다. $\gamma(a) = \gamma(b)$이고 $\gamma'(a) = \gamma'(b)$이므로 $y(a) = y(b)$이고 $y'(a) = y'(b)$이다.

예 (3)의 (iii)에 의해 $\tilde{\gamma}$는 두 꼴 가운데 하나이다. 첫째 꼴이면 $y(t) = y_0\exp(\sigma t)$, $y_0 > 0$이고 첫째 성분은 상수이다. $y(a) = y(b)$이므로 $\sigma = 0$이고 $\tilde{\gamma}$는 상수 곡선이다. 그러면 $\gamma$도 상수 곡선이 되어 어긋난다. 둘째 꼴이면 $R > 0$, $\mu \ne 0$, $c$가 있어 $y(t) = R/\cosh(\mu t + c)$이다. $u_a = \mu a + c$, $u_b = \mu b + c$라 하면 $u_a \ne u_b$이고 $\cosh u_a = \cosh u_b$이므로 $u_b = -u_a \ne 0$이다. 그런데
$$
y'(t) = -\frac{\mu R\sinh(\mu t + c)}{\cosh^2(\mu t + c)}
$$
이므로 $y'(b) = -y'(a) \ne 0$이다. 이것은 $y'(a) = y'(b)$에 어긋난다.

**(2)의 (iii).** $\rho_t'(s) = 2\pi(0, -\sin 2\pi s, \cos 2\pi s)$의 노름은 $2\pi\exp(t)$로 일정하므로 길이는 $2\pi\exp(t)$이다. $H(s, \tau) = \rho_{\tau t}(s)$는 $\rho_0$에서 $\rho_t$로의 자유 호모토피이므로 $\rho_t \in \mathcal{F}$이다. 길이가 $0$인 곡선이 $\mathcal{F}$에 든다고 하자. 그것은 상수 곡선이므로(길이 (3)) 고리 (2)의 (iv)에 의해 $\rho_0$은 $\rho_0(0)$의 상수 연속 경로와 경로 호모토픽이다. 그러면 호모토피 들어올림의 (3)의 (iii)에 의해 $(0, 1) \in \mathsf{U}^2$에서 시작하는 두 들어올림의 끝점이 같다. 그러나 $\rho_0$의 들어올림은 $s$에서의 값이 $(2\pi s, 1)$인 경로로 끝점이 $(2\pi, 1)$이고, 상수 연속 경로의 들어올림의 끝점은 $(0, 1)$이다. 어긋나므로 $\mathcal{F}$에 드는 곡선의 길이는 모두 양수이다.

$\sigma$가 $\mathcal{F}$의 가장 짧은 고리이고 길이가 $\ell$이면 $\ell > 0$이다. $2\pi\exp(t) < \ell$인 실수 $t$를 잡으면 $\rho_t \in \mathcal{F}$의 길이가 $\ell$보다 작으므로 어긋난다.

**(2)의 (iv).** $(L, k)$는 완비이므로 호모토피류 안의 가장 짧은 고리의 (2)에 의해 $[\rho_t]$에 가장 짧은 고리이고 측지선인 것이 있다. (ii)에 의해 그것은 닫힌 측지선이 아니다.

**(3).** 예 (2)의 (i)에서 $\omega = 1/r$로 두면 $\gamma$는 $p$에서 속도 $v$로 출발한 최대 측지선의 제한이다. 속력은 $1$이므로 길이는 $2\pi r$이고, $\gamma(2\pi r) = p = \gamma(0)$이며 $\gamma'(t) = -\tfrac{1}{r}\sin\tfrac{t}{r}\,p + \cos\tfrac{t}{r}\,v$에서 $\gamma'(2\pi r) = v = \gamma'(0)$이다. 따라서 닫힌 측지선이다. $x$를 $x/r$로 보내는 사상은 $\mathbb{S}^n(r)$에서 단위구면으로 가는 위상동형사상이므로 $\mathbb{S}^n(r)$은 단일연결이다([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4), [[simply-connected-space|단일연결 공간]]의 (3)). 고리 (2)의 (v)에 의해 모든 고리는 상수 연속 경로와 자유 호모토픽이다.
:::

## 예시와 반례

:::example[감는 쌍이 (3, 4)인 고리]
첫째 원을 세 바퀴, 둘째 원을 네 바퀴 도는 고리를 아무리 줄여도 길이는 $2\pi\sqrt{3^2 + 4^2} = 10\pi$보다 작아지지 않습니다. 첫째 원을 세 바퀴 돈 다음 둘째 원을 네 바퀴 도는 고리는 감는 쌍이 같지만 길이가 $6\pi + 8\pi = 14\pi$입니다.
:::

:::counterexample[가장 짧은 고리는 여럿일 수 있다]
평평한 토러스에서 감는 쌍이 $(1, 0)$인 가장 짧은 고리 $P(2\pi s, x_2)$는 $x_2$마다 다른 곳을 지납니다. 모두 길이가 $2\pi$입니다. [[shortest-loop-in-a-homotopy-class|호모토피류 안의 가장 짧은 고리]]의 (3)은 있다고만 말합니다.
:::

:::counterexample[콤팩트를 완비로 바꿀 수 없다]
같은 정리의 (3)은 $M$이 콤팩트라고 가정합니다. 나팔은 완비이지만 $\mathcal{F}$에 가장 짧은 고리가 없으므로, 이 가정을 완비로 바꾸면 거짓이 됩니다. 밑점을 고정한 (2)는 완비이기만 하면 성립하고, 나팔에서도 그렇습니다.
:::

## 확인 질문

:::check[평평한 토러스에서 감는 쌍이 $(2, 0)$인 가장 짧은 고리는 자기 자신과 만나는가?]
그렇습니다. $s$에서의 값이 $P(x + 4\pi se_1)$인 고리는 같은 원을 두 바퀴 돌므로 $s = 0$과 $s = \tfrac{1}{2}$에서 같은 점을 지납니다. 길이는 $4\pi$입니다.
:::

:::check[나팔의 계량에서 $\exp(2t)$를 $1$로 바꾸면 닫힌 측지선이 생기는가?]
생깁니다. 그러면 원기둥의 유도 계량이 되고, 높이가 일정한 원 $\rho_t$를 일정한 속력으로 도는 곡선이 닫힌 측지선입니다(측지선과 지수 사상의 예의 (4)에서 축의 차례를 바꾼 것입니다). 모든 $\rho_t$의 길이가 $2\pi$로 같습니다.
:::

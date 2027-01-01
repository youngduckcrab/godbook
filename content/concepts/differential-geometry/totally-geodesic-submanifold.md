---
title: 전측지 부분다양체
title_en: "Totally Geodesic Submanifolds"
aliases: ["전측지적 부분다양체", "완전측지 부분다양체", "totally geodesic submanifold", "fixed points of an isometry are totally geodesic"]
kind: theorem
field: differential-geometry
msc: ["53B25", "53C22"]
level: undergrad
summary: "작은 다양체의 측지선이 모두 큰 다양체의 측지선이라는 것, 제2 기본 형식이 0이라는 것, 큰 다양체의 측지선이 접하는 방향으로 출발하면 잠시 작은 다양체를 떠나지 않는다는 것이 서로 같음을 증명한다. 이때 곡률은 큰 다양체의 것과 같다. 등거리사상이 고정하는 다양체가 이런 성질을 갖는 조건을 보이고 부분공간, 큰 구면, 상반공간의 세로 평면에 쓴다."
requires: [smooth-manifold-in-rn, riemannian-metric, riemannian-metric-examples, second-fundamental-form-of-a-submanifold, riemannian-geodesic, riemann-curvature-tensor, sectional-curvature, isometry-of-riemannian-manifolds, subspace, orthonormal-basis, derivative-of-a-map-between-manifolds, properties-of-orthogonal-projection, orthonormal-basis-exists, riemannian-geodesic-examples, orthogonal-complement, smooth-manifold-examples]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "1.2.13 Totally geodesic submanifolds, p.23; 2.1.3 Subspaces, 2.1.4 Reflections, pp.47–48; 2.1.8 The half-space model, Proposition 2.1.22, p.53; Proposition 12.4.1, pp.383–384"
    checked: original
    note: "출처는 (1)의 (나)로 정의하고, 접벡터마다 큰 다양체의 측지선이 잠시 머문다는 (다)와 같다는 것을 증명 없이 적는다. 이 항목은 제2 기본 형식이 0인 것으로 정의하고 셋이 같음을 증명한다. 2.1.3과 2.1.4는 구면과 쌍곡공간의 부분공간과 그것을 고정하는 반사를 다루며, (4)의 (ii)의 큰 구면과 사상이 여기에 든다. Proposition 2.1.22는 상반공간의 부분공간이 바닥에 직교하는 평면과 구면이라고 적고, (4)의 (iii)은 그 가운데 평면이다. Proposition 12.4.1의 증명은 등거리인 반사가 고정하는 곡면이 전측지라는 것을 쓴다. (3)은 그 논법에 필요한 조건을 적어 증명한 것이다."
  - ref: bishop-riemannian-geometry
    loc: "Remark 4.9 (Geodesics of quadric hypersurface), p.28"
    checked: original
    note: "출처는 이차초곡면과 원점을 지나는 평면의 교선을 고정하고 거기에 수직인 접벡터의 부호를 바꾸는 등거리사상이 있으므로 교선이 측지선이라고 증명한다. (3)은 이것을 높은 차원의 다양체로 옮긴 것이다."
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절의 구면의 예 (원고 603–611행)"
    checked: original
    note: "출처는 두 좌표를 고정하고 나머지의 부호를 바꾸는 등거리사상과 측지선의 유일성으로 구면의 측지선이 큰 원이라는 것을 보인다. (4)의 (ii)의 사상은 두 좌표 대신 부분공간을 고정한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$, $n$은 자연수이고 $m$차원 [[smooth-manifold-in-rn|다양체]] $M$과 $n$차원 다양체 $\bar{M}$이 $M \subseteq \bar{M} \subseteq \mathbb{R}^N$을 만족한다. $\bar{g}$는 $\bar{M}$ 위의 [[riemannian-metric|리만 계량]], $g = \bar{g}|_M$은 $M$으로 [[riemannian-metric-examples|제한한 계량]], $\mathbf{B}$는 $\bar{M}$ 안의 $M$의 [[second-fundamental-form-of-a-submanifold|제2 기본 형식]]이다. 측지선과 최대 측지선, 그 구간은 [[riemannian-geodesic|리만 측지선]]의 것이고, $p \in \bar{M}$, $v \in T_p\bar{M}$에서 $\bar{g}$의 최대 측지선을 $\bar{\gamma}_{p,v} : \bar{I}_{p,v} \to \bar{M}$으로 쓴다. 리만 곡률 $R$, $\bar{R}$와 단면곡률 $K_g$, $K_{\bar{g}}$는 [[riemann-curvature-tensor|리만 곡률]]과 [[sectional-curvature|단면곡률]]의 것이다.

**전측지.** 모든 $p \in M$에서 $\mathbf{B}_p = 0$이면 $M$을 $(\bar{M}, \bar{g})$의 **전측지 부분다양체**(totally geodesic submanifold)라 하고, $M$이 $\bar{M}$에서 전측지라고도 한다.

다음이 성립한다.

1. (측지선으로) 다음 셋은 서로 같다.
   - (가) $M$은 $\bar{M}$에서 전측지이다.
   - (나) $(M, g)$의 모든 측지선은 $(\bar{M}, \bar{g})$의 측지선이다.
   - (다) 모든 $p \in M$과 $v \in T_pM$에 대하여 양수 $\varepsilon$이 있어, $|t| < \varepsilon$인 모든 $t$에서 $t \in \bar{I}_{p,v}$이고 $\bar{\gamma}_{p,v}(t) \in M$이다.

   이때 점이 둘 이상인 구간 $I$에서 정의된 매끄러운 $\gamma : I \to M$이 $g$의 측지선인 것은 정확히 $\bar{g}$의 측지선일 때이다.
2. (곡률) $M$이 $\bar{M}$에서 전측지이면 모든 $p \in M$과 $v, w, z \in T_pM$에서 $R(v, w)z = \bar{R}(v, w)z$이고, $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) = K_{\bar{g}}(\sigma)$이다. 특히 $\kappa$가 실수이고 $K_{\bar{g}} = \kappa$이면 $K_g = \kappa$이다.
3. (등거리사상이 고정하는 다양체) $F : \bar{M} \to \bar{M}$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이고 모든 $p \in M$에서 $F(p) = p$라 하자. 여기에 더해 모든 $p \in M$에서, $d_pF(v) = v$인 $v \in T_p\bar{M}$이 모두 $T_pM$에 든다고 하자. 그러면 $M$은 $\bar{M}$에서 전측지이다.
4. (예) 아래에서 부분공간의 차원은 말한 대로이고, 등거리라는 것은 제한한 계량에 대한 것이다.
   - (i) $E \subseteq \mathbb{R}^N$이 $m$차원 [[subspace|부분공간]], $a \in \mathbb{R}^N$이고 $M$이 $\{a + x : x \in E\}$에서 열린집합이면, $M$은 유도 계량을 준 $\mathbb{R}^N$에서 전측지이다.
   - (ii) (큰 구면) $n$은 자연수, $r > 0$은 실수이고 $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$에 유도 계량을 준다. $1 \le k \le n$이고 $E \subseteq \mathbb{R}^{n+1}$이 $k + 1$차원 부분공간이면, $\mathbb{S}^n(r) \cap E$는 $k$차원 다양체이고 $\mathbb{S}^n(r)$에서 전측지이며 $\mathbb{S}^k(r)$와 등거리이다.
   - (iii) (상반공간의 세로 평면) 상반공간 $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$에 $\bar{g}_x = x_n^{-2}\langle \cdot, \cdot \rangle$을 준다. $E \subseteq \mathbb{R}^n$이 $e_n$을 원소로 갖는 $m$차원 부분공간이고 $a \in \mathbb{R}^n$이면
     $$
     M = \{a + x : x \in E\} \cap \mathsf{U}^n
     $$
     은 $m$차원 다양체이고 $\mathsf{U}^n$에서 전측지이며 $\mathsf{U}^m$과 등거리이다. 더 자세히, $b_1, \dots, b_m$이 표준내적에 대한 $E$의 [[orthonormal-basis|정규직교 기저]]이고 $b_m = e_n$이며 $a' = a - a_ne_n$이면, $y$에서의 값이 $a' + \sum_{j=1}^{m} y_jb_j$인 사상 $\mathsf{U}^m \to M$은 리만 등거리사상이다.
:::

:::english
Let $M \subseteq \bar{M} \subseteq \mathbb{R}^N$ be manifolds of positive dimensions $m$ and $n$, $\bar{g}$ a Riemannian metric on $\bar{M}$, $g = \bar{g}|_M$, and $\mathbf{B}$ the second fundamental form of $M$ in $\bar{M}$. For $p \in \bar{M}$ and $v \in T_p\bar{M}$ write $\bar{\gamma}_{p,v} : \bar{I}_{p,v} \to \bar{M}$ for the maximal geodesic of $\bar{g}$. Let $R$, $\bar{R}$ and $K_g$, $K_{\bar{g}}$ be the Riemann and sectional curvatures.

**Totally geodesic.** $M$ is a **totally geodesic submanifold** of $(\bar{M}, \bar{g})$ if $\mathbf{B}_p = 0$ for all $p \in M$.

1. (By geodesics) The following are equivalent.
   - (a) $M$ is totally geodesic in $\bar{M}$.
   - (b) Every geodesic of $(M, g)$ is a geodesic of $(\bar{M}, \bar{g})$.
   - (c) For all $p \in M$ and $v \in T_pM$ there is $\varepsilon > 0$ such that $t \in \bar{I}_{p,v}$ and $\bar{\gamma}_{p,v}(t) \in M$ whenever $|t| < \varepsilon$.

   In this case a smooth $\gamma : I \to M$ on an interval $I$ with at least two points is a geodesic of $g$ if and only if it is a geodesic of $\bar{g}$.
2. (Curvature) If $M$ is totally geodesic in $\bar{M}$, then $R(v, w)z = \bar{R}(v, w)z$ for all $p \in M$ and $v, w, z \in T_pM$, and $K_g(\sigma) = K_{\bar{g}}(\sigma)$ for every plane $\sigma$ of $T_pM$. In particular $K_{\bar{g}} = \kappa$ implies $K_g = \kappa$ for a real number $\kappa$.
3. (Manifolds fixed by an isometry) Let $F : \bar{M} \to \bar{M}$ be a local isometry with $F(p) = p$ for all $p \in M$. Suppose moreover that, for all $p \in M$, every $v \in T_p\bar{M}$ with $d_pF(v) = v$ lies in $T_pM$. Then $M$ is totally geodesic in $\bar{M}$.
4. (Examples) Isometries refer to the restricted metrics.
   - (i) If $E \subseteq \mathbb{R}^N$ is an $m$-dimensional subspace, $a \in \mathbb{R}^N$ and $M$ is open in $\{a + x : x \in E\}$, then $M$ is totally geodesic in $\mathbb{R}^N$ with the induced metric.
   - (ii) (Great spheres) Let $n$ be a positive integer, $r > 0$, and give $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$ the induced metric. If $1 \le k \le n$ and $E \subseteq \mathbb{R}^{n+1}$ is a $(k+1)$-dimensional subspace, then $\mathbb{S}^n(r) \cap E$ is a $k$-manifold, totally geodesic in $\mathbb{S}^n(r)$ and isometric to $\mathbb{S}^k(r)$.
   - (iii) (Vertical planes of the half-space) Give $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$ the metric $\bar{g}_x = x_n^{-2}\langle \cdot, \cdot \rangle$. If $E \subseteq \mathbb{R}^n$ is an $m$-dimensional subspace containing $e_n$ and $a \in \mathbb{R}^n$, then $M = \{a + x : x \in E\} \cap \mathsf{U}^n$ is an $m$-manifold, totally geodesic in $\mathsf{U}^n$ and isometric to $\mathsf{U}^m$. More precisely, if $b_1, \dots, b_m$ is an orthonormal basis of $E$ for the standard inner product with $b_m = e_n$, and $a' = a - a_ne_n$, then the map $\mathsf{U}^m \to M$ with value $a' + \sum_{j=1}^{m} y_jb_j$ at $y$ is a Riemannian isometry.
:::

## 직관

평면은 공간 안에서 곧게 놓여 있습니다. 평면 위를 곧게 걷는 사람은 공간에서 보아도 곧게 걷습니다. 휘어진 다양체 안에서 이런 평면의 구실을 하는 것이 전측지 부분다양체입니다. 안에서 곧은 길이 밖에서도 곧고, 밖에서 곧은 길이 접하는 방향으로 출발하면 얼마 동안 밖으로 나가지 않습니다.

이런 부분다양체를 찾는 쉬운 방법은 거울입니다. 반사가 큰 다양체의 등거리사상이고 거울에 놓인 점만 움직이지 않는다면, 거울은 전측지입니다. 거울에서 거울 방향으로 출발한 측지선이 한쪽으로 휜다면 반사한 측지선은 반대쪽으로 휩니다. 그런데 둘은 출발점과 출발 속도가 같으므로 같은 측지선이어야 합니다.

전측지이면 안에서 잰 곡률과 밖에서 잰 곡률이 같습니다. 그래서 큰 다양체의 어떤 평면의 단면곡률을 알고 싶을 때, 그 평면에 접하는 전측지 곡면이 있으면 그 곡면의 곡률만 구하면 됩니다.

## 증명

:::idea
측지선의 방정식 $\bar{\nabla}_t\gamma' = \nabla_t\gamma' + \mathbf{B}(\gamma', \gamma')$을 접벡터와 법벡터로 나눈다. 등거리사상은 제2 기본 형식을 보존하므로, 고정하는 점에서 $\mathbf{B}$의 값은 고정되는 벡터이면서 법벡터이다.
:::

:::hint
(다)에서 $t = 0$을 보면 $\mathbf{B}(v, v) = 0$을 얻는다. $\mathbf{B}$는 대칭이므로 이것으로 충분하다.
:::

:::hint
(4)의 (ii)와 (iii)에서는 $E$의 벡터를 그대로 두고 $E$와 직교하는 벡터의 부호를 바꾸는 선형사상을 쓴다.
:::

:::proof
"형식 (n)"은 [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]], "측지선 (n)"은 [[riemannian-geodesic|리만 측지선]]의 번호이다.

**(1).** $\gamma : I \to M$이 매끄러우면 형식 (2)에 의해
$$
\bar{\nabla}_t\gamma' = \nabla_t\gamma' + \mathbf{B}(\gamma', \gamma')
$$
이고 첫째 항은 접벡터, 둘째 항은 법벡터이다.

(가)이면 둘째 항이 $0$이므로 $\gamma$가 $g$의 측지선인 것과 $\bar{g}$의 측지선인 것이 같다. 마지막 문장과 (나)가 나온다.

(나)이면 $p \in M$, $v \in T_pM$에서 $g$의 최대 측지선 $\gamma_{p,v} : I_{p,v} \to M$은 $\bar{g}$의 측지선이므로, 측지선 (4)의 (ii)에 의해 모든 $t \in I_{p,v}$에서 $t \in \bar{I}_{p,v}$이고 $\bar{\gamma}_{p,v}(t) = \gamma_{p,v}(t) \in M$이다. $I_{p,v}$는 $0$을 원소로 갖는 열린집합이므로 (다)의 $\varepsilon$이 있다.

(다)라 하자. $p \in M$, $v \in T_pM$이고 $\gamma$를 $\bar{\gamma}_{p,v}$를 $(-\varepsilon, \varepsilon)$으로 제한한 것이라 하면, $\gamma$는 $M$으로 가는 매끄러운 곡선이고 $\bar{\nabla}_t\gamma' = 0$이다. 접벡터와 법벡터의 합이 $0$이면 둘 다 $0$이므로 $\mathbf{B}(\gamma', \gamma') = 0$이고, $t = 0$에서 $\mathbf{B}(v, v) = 0$이다. $v, w \in T_pM$이면 $\mathbf{B}$가 쌍선형이고 대칭이므로
$$
\begin{aligned}
&2\mathbf{B}(v, w) = \mathbf{B}(v + w, v + w) \\
&\quad - \mathbf{B}(v, v) - \mathbf{B}(w, w) = 0
\end{aligned}
$$
이다. 곧 (가)이다.

**(2).** $\psi(u) = p$인 $M$의 국소 매개화 $\psi$를 잡는다. $\mathbf{B} = 0$이므로 형식 (2)에 의해 $\psi$를 따른 $M$의 모든 벡터장 $V$에서 $\bar{\nabla}_iV = \nabla_iV$이고, 이것은 다시 $\psi$를 따른 $M$의 벡터장이다. 따라서 $\bar{\nabla}_i\bar{\nabla}_jV = \nabla_i\nabla_jV$이고, 리만 곡률의 (3)의 (ii)에 의해
$$
\bar{R}(\partial_i\psi, \partial_j\psi)V = R(\partial_i\psi, \partial_j\psi)V
$$
이다. $V = \partial_k\psi$로 두고 $u$에서의 값을 보면, 세 자리에 대하여 선형이므로 모든 $v$, $w$, $z$에서 $\bar{R}(v, w)z = R(v, w)z$이다. $g$는 $\bar{g}$를 제한한 것이므로 단면곡률도 같다. 마지막 말은 $m = 1$이면 단면곡률의 약속에 의해 성립한다.

**(3).** $p \in M$, $v, w \in T_pM$이라 하자. $F$는 $M$의 모든 점을 고정하므로 $F|_M$은 포함사상이고 $d_pF(v) = v$, $d_pF(w) = w$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (2)). 형식 (4)의 (ii)를 $\bar{M}' = \bar{M}$, $M' = M$으로 쓰면
$$
\begin{aligned}
&d_pF\bigl(\mathbf{B}(v, w)\bigr) \\
&\quad = \mathbf{B}\bigl(d_pF(v), d_pF(w)\bigr) = \mathbf{B}(v, w)
\end{aligned}
$$
이다. 가정에 의해 $\mathbf{B}(v, w) \in T_pM$이다. 이것은 법벡터이기도 하므로 자기 자신과 직교하고, 따라서 $0$이다.

**(4).** 표준내적에 대한 $E$로의 직교사영을 $P$라 하고 $S(x) = 2P(x) - x$라 하자. [[properties-of-orthogonal-projection|직교사영의 성질과 행렬]]의 (1)과 (2)에 의해 $P \circ P = P$이고 $\langle P(x), y \rangle = \langle x, P(y) \rangle = \langle P(x), P(y) \rangle$이므로, $S \circ S$는 항등사상이고
$$
\begin{aligned}
&\langle S(x), S(y) \rangle = 4\langle P(x), P(y) \rangle \\
&\quad - 2\langle P(x), y \rangle - 2\langle x, P(y) \rangle \\
&\quad + \langle x, y \rangle = \langle x, y \rangle
\end{aligned}
$$
이다. $S(x) = x$인 것은 정확히 $P(x) = x$, 곧 $x \in E$일 때이다.

(i) $E$의 기저 $b_1, \dots, b_m$을 잡으면 $\psi(u) = a + \sum_j u_jb_j$는 $M$의 점을 모두 상에 갖는 국소 매개화를 준다($u$는 $\psi(u) \in M$인 것만 잡는다). $\partial_i\partial_j\psi = 0$이므로 형식 (5)의 (i)에 의해 $\mathbf{B} = 0$이다.

(ii) $E$의 정규직교 기저 $b_1, \dots, b_{k+1}$을 $\mathbb{R}^{n+1}$의 정규직교 기저 $b_1, \dots, b_{n+1}$로 늘리고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]) $T(y) = \sum_j y_jb_j$라 하자. $T : \mathbb{R}^{n+1} \to \mathbb{R}^{n+1}$은 내적을 보존하는 선형사상이고, 역함수의 $j$번째 성분이 $\langle x, b_j \rangle$이므로 매끄러운 미분동형이다. $T$는 $y_{k+2} = \cdots = y_{n+1} = 0$이고 $\lVert y \rVert = r$인 점의 집합을 $L = \mathbb{S}^n(r) \cap E$로 보낸다. $\mathbb{S}^k(r)$는 $k$차원 다양체이고([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)) 앞의 집합은 그 점들에 $n - k$개의 $0$을 이어 붙인 것이므로 $k$차원 다양체이며, $L$도 그렇다([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3), (4)). $y \in \mathbb{S}^k(r)$에서의 값이 $\sum_{j=1}^{k+1} y_jb_j$인 사상 $\mathbb{S}^k(r) \to L$은 역함수도 매끄러운 전단사이고, 미분이 같은 식의 선형사상이어서 내적을 보존한다. 따라서 리만 등거리사상이다.

$S$는 내적을 보존하고 $S \circ S$가 항등사상이므로 $x$에서의 값이 $S(x)$인 사상 $F : \mathbb{S}^n(r) \to \mathbb{S}^n(r)$은 리만 등거리사상이고, $L$의 모든 점을 고정한다. $p \in L$이고 $v \in T_p\mathbb{S}^n(r)$가 $d_pF(v) = S(v) = v$를 만족하면 $v \in E$이고 $\langle p, v \rangle = 0$이다. $p$는 $E$의 $0$이 아닌 원소이므로 $\{v \in E : \langle p, v \rangle = 0\}$의 차원은 $k$이다([[orthogonal-complement|직교 여공간]]의 (4)). $T_pL$은 $E$의 벡터로 이루어지고($L \subseteq E$이므로 $L$ 안의 곡선의 속도는 $E$에 든다) $T_p\mathbb{S}^n(r)$에 포함되며 차원이 $k$이므로 이 부분공간과 같다. 따라서 $v \in T_pL$이고 (3)을 쓸 수 있다.

(iii) $\{a + x : x \in E\}$는 $m$차원 다양체이고 접공간이 $E$이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (4)). $M$은 그 안에서 열린집합이므로 $m$차원 다양체이고 $T_pM = E$이다. $F(x) = a + S(x - a)$라 하자. $S(e_n) = e_n$이고 $S$는 내적을 보존하므로
$$
\begin{aligned}
&\langle F(x), e_n \rangle = a_n + \langle S(x - a), S(e_n) \rangle \\
&\quad = a_n + \langle x - a, e_n \rangle = x_n
\end{aligned}
$$
이다. 따라서 $F$는 $\mathsf{U}^n$을 $\mathsf{U}^n$으로 보내고 $F \circ F$는 항등사상이다. $d_xF = S$이므로 $F(x)_n^{-2}\langle S(v), S(w) \rangle = x_n^{-2}\langle v, w \rangle$이고, $F$는 $\mathsf{U}^n$의 리만 등거리사상이다. $F$는 $M$의 모든 점을 고정하고, $S(v) = v$인 $v$는 $E = T_pM$의 원소이다. (3)을 쓴다.

$G(y) = a' + \sum_j y_jb_j$라 하자. $a - a' = a_ne_n \in E$이므로 $\{a + x : x \in E\} = \{a' + x : x \in E\}$이다. $a'$의 $n$번째 성분은 $0$이고 $j < m$이면 $\langle b_j, e_n \rangle = 0$이므로 $G(y)$의 $n$번째 성분은 $y_m$이다. 따라서 $G$는 $\mathsf{U}^m$에서 $M$으로 가는 전단사이고, 역함수의 $j$번째 성분은 $\langle x - a', b_j \rangle$이므로 매끄러운 미분동형이다. $d_yG(h) = \sum_j h_jb_j$이므로 $G(y)_n^{-2}\lVert d_yG(h) \rVert^2 = y_m^{-2}\lVert h \rVert^2$이고, $G$는 계량을 보존한다(리만 등거리사상과 끌어온 계량의 (1)의 (i)).
:::

## 예시와 반례

:::example[원기둥 위의 나선]
원기둥 $\bar{M} = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$에 유도 계량을 주고 $M$을 $\gamma(t) = (\cos t, \sin t, t)$의 상이라 합시다. $\gamma'' = (-\cos t, -\sin t, 0)$은 원기둥의 접평면과 직교하므로 $\bar{\nabla}_t\gamma' = 0$입니다. $\gamma$는 $M$의 국소 매개화이고 $\mathbf{B}(\gamma', \gamma')$는 $\bar{\nabla}_t\gamma'$의 법성분이므로 $0$입니다. $M$은 원기둥에서 전측지입니다. $\mathbb{R}^3$에서는 $\gamma'' \ne 0$이므로 전측지가 아닙니다.
:::

:::example[상반공간의 세로 벽]
$n \ge 2$일 때 $\mathsf{U}^n$에서 $\{x \in \mathsf{U}^n : x_1 = 0\}$은 (4)의 (iii)에서 $a = 0$, $E = \{x \in \mathbb{R}^n : x_1 = 0\}$으로 둔 것입니다. $E$의 차원은 $n - 1$이고 $e_n \in E$입니다. 따라서 전측지이고 $\mathsf{U}^{n-1}$과 등거리입니다. $n = 2$이면 이것은 세로 반직선입니다.
:::

:::counterexample[등거리사상이 집합으로 보존하는 것으로는 모자란다]
$\mathbb{R}^3$의 단위구면 $M$은 원점을 중심으로 한 모든 회전에 의해 자기 자신으로 옮겨지지만, $\mathbf{B} \ne 0$이므로 $\mathbb{R}^3$에서 전측지가 아닙니다. (3)은 $M$의 점을 하나하나 고정할 것을 요구합니다.
:::

:::counterexample[고정하는 접벡터의 조건을 뺄 수 없다]
항등사상은 모든 다양체의 모든 점을 고정합니다. 그러나 $\mathbb{R}^2$ 안의 단위원은 전측지가 아닙니다. 항등사상의 미분은 법벡터도 고정하므로 (3)의 둘째 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[$M$이 $L$에서 전측지이고 $L$이 $\bar{M}$에서 전측지이면 $M$은 $\bar{M}$에서 전측지인가?]
그렇습니다. $M$의 측지선은 $L$의 측지선이고, $L$의 측지선은 $\bar{M}$의 측지선입니다. (1)의 (나)를 세 번 쓰면 됩니다.
:::

:::check[$M$이 전측지이면 $M$의 두 점 사이의 거리는 $M$에서 재나 $\bar{M}$에서 재나 같은가?]
아닙니다. 첫 예의 나선에서 $\gamma(0)$과 $\gamma(2\pi)$는 나선을 따라 재면 길이가 $2\sqrt{2}\pi$인 길로 이어지지만, 원기둥에서는 길이가 $2\pi$인 세로 선분으로 이어집니다. 전측지는 짧은 시간의 측지선에 대한 조건입니다.
:::

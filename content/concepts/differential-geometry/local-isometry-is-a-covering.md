---
title: 완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다
title_en: A Local Isometry from a Complete Manifold Is a Covering Map
aliases: [국소 등거리사상과 피복 사상, 리만 피복 사상, 측지선의 들어올림, Riemannian covering map, lifting geodesics, local isometry and covering]
kind: theorem
field: differential-geometry
msc: ["53C22", "53C20", "57M10"]
level: undergrad
summary: 완비이고 연결인 리만 다양체에서 차원이 같은 연결인 리만 다양체로 가는 국소 등거리사상은 전사이고 피복 사상이며, 도착하는 쪽도 완비이다. 도착하는 쪽이 단일연결이면 리만 등거리사상이다. 완비인 다양체는 더 큰 연결인 다양체의 열린 부분이 될 수 없다.
requires: [isometry-of-riemannian-manifolds, hopf-rinow-theorem, shortest-curves-in-a-normal-ball, riemannian-distance, riemannian-geodesic, riemannian-metric-examples, covering-map, simply-connected-space, connected-space, smooth-manifold-in-rn, riemannian-metric, interval, local-isometry-and-exponential-map, exponential-map-of-a-riemannian-manifold, length-in-a-riemannian-metric, number-of-sheets, path-lifting, uniqueness-of-lifts, riemannian-geodesic-examples, sphere-is-simply-connected]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "1.2.12 Local isometries, Proposition 1.2.19, pp.22–23"
    checked: original
    note: "(1)의 (iii)과 (3)은 출처의 명제와 같고, 정규 공의 역상이 섬유의 점을 가운데에 둔 공들의 합집합이라는 증명도 같다. 출처는 그 공들이 서로소라는 것과 국소 등거리사상이 전사라는 것을 따로 증명하지 않는다. 이 항목은 둘을 측지선의 들어올림이 하나뿐이라는 것과 호프–리노 정리로 증명한다. 출처는 공의 반지름으로 도착하는 다양체의 그 점에서의 단사 반지름을 쓰고, 이 항목은 그 점에서의 정규 반지름이면 무엇이든 쓴다."
  - ref: chua-riemannian-geometry
    loc: "Hadamard–Cartan theorem 소소절의 명제와 따름정리 (원고 2017–2056행)"
    checked: original
    note: "출처는 벡터를 줄이지 않는 전사인 국소 미분동형이 완비 다양체에서 나가면 피복 사상이라는 더 넓은 명제를, 곡선의 들어올림이 끝까지 이어진다는 것으로 증명하고 국소 등거리사상을 그 따름정리로 적는다. 이 항목은 국소 등거리사상만 다루고 측지선만 들어올린다. 출처는 상이 완비이므로 닫혀 있다는 것으로 전사임을 보이고, 이 항목은 도착하는 쪽의 두 점을 잇는 측지선을 들어올려 보인다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
국소 등거리사상과 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 완비인 리만 다양체는 [[hopf-rinow-theorem|호프–리노 정리]], 정규 반지름은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 공 $B_g(p, r)$는 [[riemannian-distance|리만 거리와 그 위상]], 측지선은 [[riemannian-geodesic|리만 측지선]], 제한한 계량은 [[riemannian-metric-examples|리만 계량의 예]]의 것이다. 피복 사상과 판의 족은 [[covering-map|피복 사상]], 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. $N$, $N'$, $m$은 자연수이고, $M \subseteq \mathbb{R}^N$과 $M' \subseteq \mathbb{R}^{N'}$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$와 $g'$은 차례로 그 위의 [[riemannian-metric|리만 계량]]이며, $F : M \to M'$은 국소 등거리사상이다. $q \in M'$에 대하여 $F(p) = q$인 $p \in M$ 전체의 집합을 $q$ 위의 섬유라 한다.

다음이 성립한다.

1. (완비 다양체에서 나가면) $(M, g)$가 완비라 하자.
   - (i) $(M', g')$도 완비이고 $F$는 전사이다.
   - (ii) (측지선의 들어올림) $I$가 [[interval|구간]]이고 $\alpha : I \to M'$이 측지선이며, $t_0 \in I$, $p \in M$이고 $F(p) = \alpha(t_0)$이라 하자. $F \circ \tilde{\alpha} = \alpha$이고 $\tilde{\alpha}(t_0) = p$인 측지선 $\tilde{\alpha} : I \to M$이 정확히 하나 있다.
   - (iii) (판의 족) $q \in M'$이고 $\varepsilon$이 $q$에서의 정규 반지름이라 하자. $q$ 위의 섬유의 모든 점 $p$에서 $\varepsilon$은 $p$에서의 정규 반지름이고, $F$는 $B_g(p, \varepsilon)$에서 $B_{g'}(q, \varepsilon)$으로 가는 리만 등거리사상이다. $q$ 위의 섬유의 서로 다른 두 점을 가운데에 둔 반지름이 $\varepsilon$인 공은 서로소이고, 집합족
     $$
     \begin{aligned}
     &\{B_g(p, \varepsilon) : \\
     &\quad p \in M,\ F(p) = q\}
     \end{aligned}
     $$
     은 $B_{g'}(q, \varepsilon)$ 위의 판의 족이다. 따라서 $F$는 피복 사상이다.
2. (단일연결인 쪽으로) $(M, g)$가 완비이고 $M'$이 단일연결이면 $F$는 리만 등거리사상이다.
3. (피복 사상이면 함께 완비) $F$가 피복 사상이면, $(M, g)$가 완비인 것은 정확히 $(M', g')$이 완비일 때이다.
4. (더 넓힐 수 없다) $W \subseteq M'$이 공집합이 아니고 연결인 $M'$의 열린집합이며 $W \ne M'$이면, $W$에 제한한 계량 $g'|_W$는 완비가 아니다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $M' \subseteq \mathbb{R}^{N'}$ be nonempty connected smooth manifolds of the same dimension $m \ge 1$ with Riemannian metrics $g$ and $g'$, and let $F : M \to M'$ be a local isometry. For $q \in M'$, the set of all $p \in M$ with $F(p) = q$ is called the fiber over $q$.

The following hold.

1. (Out of a complete manifold) Suppose $(M, g)$ is complete.
   - (i) $(M', g')$ is also complete, and $F$ is surjective.
   - (ii) (Lifting geodesics) Let $I$ be an interval, $\alpha : I \to M'$ a geodesic, $t_0 \in I$, and $p \in M$ with $F(p) = \alpha(t_0)$. Then there is exactly one geodesic $\tilde{\alpha} : I \to M$ with $F \circ \tilde{\alpha} = \alpha$ and $\tilde{\alpha}(t_0) = p$.
   - (iii) (The family of sheets) Let $q \in M'$ and let $\varepsilon$ be a normal radius at $q$. At every point $p$ of the fiber over $q$, the number $\varepsilon$ is a normal radius, and $F$ is a Riemannian isometry from $B_g(p, \varepsilon)$ onto $B_{g'}(q, \varepsilon)$. The balls of radius $\varepsilon$ centered at two distinct points of the fiber over $q$ are disjoint, and the family
     $$
     \begin{aligned}
     &\{B_g(p, \varepsilon) : \\
     &\quad p \in M,\ F(p) = q\}
     \end{aligned}
     $$
     is a family of sheets over $B_{g'}(q, \varepsilon)$. Hence $F$ is a covering map.
2. (Into a simply connected manifold) If $(M, g)$ is complete and $M'$ is simply connected, then $F$ is a Riemannian isometry.
3. (A covering is complete exactly when its base is) If $F$ is a covering map, then $(M, g)$ is complete if and only if $(M', g')$ is complete.
4. (No proper extension) If $W \subseteq M'$ is a nonempty connected open subset of $M'$ with $W \ne M'$, then the restricted metric $g'|_W$ is not complete.
:::

## 직관

국소 등거리사상은 자리를 조금씩 떼어 보면 모양을 그대로 옮기는 사상입니다. 종이를 원기둥에 감는 일이 그렇습니다. 종이가 끝없이 넓으면 원기둥을 빈틈없이 덮고, 원기둥의 작은 동네마다 그 동네와 똑같은 조각이 종이 위에 여러 벌 있습니다. 이것이 피복 사상입니다.

종이가 끝없이 넓지 않으면 사정이 다릅니다. 종이를 아무 모양으로나 오려 감으면 덮이지 않는 곳이 생기기도 하고, 어떤 곳에는 조각의 일부만 놓이기도 합니다. 오려 낸 가장자리가 말썽을 일으키는 것입니다. 완비라는 가정은 가장자리가 없다는 말입니다.

증명은 길을 들어올리는 일로 이루어집니다. 원기둥 위의 측지선을 종이 위에서 똑같이 그려 봅니다. 종이 위의 출발점과 방향이 정해지면 그려지는 선은 하나뿐이고, 완비이므로 중간에 종이가 모자라는 일이 없습니다. 그래서 원기둥의 작은 공 안의 점을 가운데로 데려오는 측지선을 종이로 들어올리면, 종이 위의 어느 공에 속한 점인지가 정확히 하나로 정해집니다.

## 증명

:::idea
국소 등거리사상은 한 점에서 접공간의 동형이므로, 도착하는 쪽의 측지선은 모두 위의 측지선의 상이다. 정규 공의 점을 가운데와 잇는 측지선을 들어올려 (iii)의 공들이 역상을 겹치지 않게 덮는다는 것을 보인다.
:::

:::hint
$F$가 전사임을 보이려면 $F(p)$에서 임의의 점으로 가는 측지선을 호프–리노 정리로 얻고, 그것이 위의 측지선의 상임을 본다.
:::

:::hint
두 공 $B_g(p_1, \varepsilon)$과 $B_g(p_2, \varepsilon)$이 점 $x$를 함께 품으면, $x$에서 거꾸로 $p_1$과 $p_2$로 가는 두 측지선은 아래에서 같은 측지선이 된다.
:::

:::proof
"등거리 (n)"은 리만 등거리사상과 끌어온 계량, "호프 (n)"은 호프–리노 정리, "강직 (n)"은 [[local-isometry-and-exponential-map|국소 등거리사상은 한 점의 미분으로 정해진다]], "지수 (n)"은 [[exponential-map-of-a-riemannian-manifold|지수 사상]], "측지선 (n)"은 리만 측지선, "정규 (n)"은 정규 공 안의 가장 짧은 곡선, "거리 (n)"은 리만 거리와 그 위상의 번호이다. 프라임을 붙인 $\gamma'_{q,w}$, $I'_{q,w}$, $\exp'_q$, $\mathscr{E}'_q$는 $(M', g')$의 것이다.

등거리 (1)의 (i)에 의해 $p \in M$마다 $d_pF : T_pM \to T_{F(p)}M'$은 노름을 보존한다. 따라서 단사이고, 두 공간의 차원이 같으므로 동형사상이다.

**(1)의 (i).** $M$의 점 $p$를 하나 잡고 $q_0 = F(p)$라 하자. $v' \in T_{q_0}M'$이면 $d_pF(v) = v'$인 $v \in T_pM$이 있다. 호프 (2)에 의해 $I_{p,v} = \mathbb{R}$이고, 강직 (1)에 의해 $I_{p,v} \subseteq I'_{q_0,v'}$이므로 $I'_{q_0,v'} = \mathbb{R}$이다. 그러므로 $\mathscr{E}'_{q_0} = T_{q_0}M'$이고 호프 (2)의 (b)에 의해 $(M', g')$은 완비이다. $y \in M'$이면 호프 (1)의 (i)에 의해 $\exp'_{q_0}(v') = y$인 $v'$이 있고, $d_pF(v) = v'$인 $v$를 잡으면 강직 (1)에 의해 $F(\exp_p(v)) = \exp'_{q_0}(v') = y$이다. 따라서 $F$는 전사이다.

**(1)의 (ii).** $d_pF(v) = \alpha'(t_0)$인 $v \in T_pM$이 정확히 하나 있다. 호프 (2)에 의해 $I_{p,v} = \mathbb{R}$이므로 $t \in I$에서 $\tilde{\alpha}(t) = \gamma_{p,v}(t - t_0)$으로 정할 수 있고, 이것은 측지선이며 $\tilde{\alpha}(t_0) = p$이다(측지선 (5), (2)의 (ii)). 강직 (1)과 측지선 (4)의 (ii)에 의해
$$
\begin{aligned}
F(\tilde{\alpha}(t)) &= \gamma'_{\alpha(t_0),\alpha'(t_0)}(t - t_0) \\
&= \alpha(t)
\end{aligned}
$$
이다. $\beta : I \to M$도 $F \circ \beta = \alpha$이고 $\beta(t_0) = p$인 측지선이면 $d_pF(\beta'(t_0)) = \alpha'(t_0)$이므로 $\beta'(t_0) = v$이고, 측지선 (4)의 (ii)에 의해 모든 $t \in I$에서 $\beta(t) = \gamma_{p,v}(t - t_0) = \tilde{\alpha}(t)$이다.

**(1)의 (iii).** $F(p) = q$라 하자. 호프 (2)에 의해 $\mathscr{E}_p = T_pM$이므로 강직 (3)을 쓸 수 있다. 그러므로 $\varepsilon$은 $p$에서의 정규 반지름이고 $F$는 $B_g(p, \varepsilon)$에서 $B_{g'}(q, \varepsilon)$으로 가는 리만 등거리사상이다.

*서로소이다.* $F(p_1) = F(p_2) = q$이고 $x \in B_g(p_1, \varepsilon) \cap B_g(p_2, \varepsilon)$이라 하자. 정규 (3)의 (i)에 의해 $i = 1, 2$에서 $|v_i|_g < \varepsilon$이고 $\exp_{p_i}(v_i) = x$인 $v_i \in T_{p_i}M$이 있다. $[0, 1]$에서 $\alpha_i(t) = \exp_{p_i}(tv_i)$라 하면 $\alpha_i$는 측지선이고 $\alpha_i(1) = x$이다. $w_i = d_{p_i}F(v_i)$라 하면 $|w_i|_{g'} = |v_i|_g < \varepsilon$이고, 강직 (1)에 의해 $F(\alpha_i(t)) = \exp'_q(tw_i)$이다. 특히 $\exp'_q(w_1) = F(x) = \exp'_q(w_2)$이다. $\varepsilon$이 $q$에서의 정규 반지름이므로 $w_1 = w_2$이고, 따라서 $F \circ \alpha_1 = F \circ \alpha_2$이다. $\alpha_1$과 $\alpha_2$는 이 측지선의 들어올림이고 $1$에서의 값이 $x$로 같으므로 (ii)에 의해 $\alpha_1 = \alpha_2$이다. 그러므로 $p_1 = \alpha_1(0) = \alpha_2(0) = p_2$이다.

*판의 족이다.* $U = B_{g'}(q, \varepsilon)$이라 하자. $U$와 모든 $B_g(p, \varepsilon)$은 거리 (3)의 (i)에 의해 열린집합이다. 피복 사상의 정의의 (a)는 이것이고, (b)는 앞 문단에서 나온다. 두 공이 서로 다른 집합이면 가운데 점이 서로 다르기 때문이다. 리만 등거리사상은 위상동형사상이므로 (d)도 성립한다. (c)를 보이자. $F(p) = q$이면 $F(B_g(p, \varepsilon)) = U$이므로 이 공들의 합집합은 $F^{-1}(U)$에 포함된다. 거꾸로 $x \in F^{-1}(U)$라 하자. $|w|_{g'} < \varepsilon$이고 $\exp'_q(w) = F(x)$인 $w \in T_qM'$을 잡고 $[0, 1]$에서 $\alpha(t) = \exp'_q(tw)$라 하자. (ii)를 $t_0 = 1$과 점 $x$에 쓰면 $F \circ \tilde{\alpha} = \alpha$이고 $\tilde{\alpha}(1) = x$인 측지선 $\tilde{\alpha}$가 있다. $p = \tilde{\alpha}(0)$이라 하면 $F(p) = \alpha(0) = q$이다. $F$가 계량을 보존하므로 $\tilde{\alpha}$의 길이는 $\alpha$의 길이 $|w|_{g'}$과 같고([[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 (4)의 (ii)), $d_g(p, x) \le |w|_{g'} < \varepsilon$이다. 곧 $x \in B_g(p, \varepsilon)$이다.

$F$는 연속이고 (i)에 의해 전사이다. 모든 $q \in M'$에는 정규 반지름 $\varepsilon$이 있고(정규 (1)), $B_{g'}(q, \varepsilon)$은 $q$를 품는 고르게 덮인 열린집합이다. 따라서 $F$는 피복 사상이다.

**(2).** (1)에 의해 $F$는 피복 사상이다. $M$은 거리 (1)에 의해 경로연결이다. $M'$이 단일연결이므로 [[number-of-sheets|피복 사상의 장수]]의 (3)의 (iii)에 의해 $F$는 위상동형사상이고, 특히 전단사이다. 등거리 (4)에 의해 리만 등거리사상이다.

**(3).** $(M, g)$가 완비이면 (1)의 (i)에 의해 $(M', g')$도 완비이다. 거꾸로 $F$가 피복 사상이고 $(M', g')$이 완비라 하자. $p \in M$, $v \in T_pM$이고 $v' = d_pF(v)$라 하자. 호프 (2)에 의해 $I'_{F(p),v'} = \mathbb{R}$이다. $I_{p,v}$가 위로 유계라 가정하고 $b = \sup I_{p,v}$라 하자. $I_{p,v}$는 $0$을 품는 열린 구간이므로 $b > 0$이고 $I_{p,v}$의 $0$ 이상인 원소는 정확히 $0 \le t < b$인 $t$이다.

$s \in [0, 1]$에서의 값이 $\gamma'_{F(p),v'}(sb)$인 $M'$의 연속 경로를 $\alpha$라 하고, $p$에서 시작하는 $\alpha$의 들어올림을 $\omega : [0, 1] \to M$이라 하자([[path-lifting|경로 들어올림]]의 (1)). $0 \le s < 1$에서 $F(\gamma_{p,v}(sb)) = \gamma'_{F(p),v'}(sb) = \alpha(s)$이므로(강직 (1)), $s$를 $\gamma_{p,v}(sb)$로 보내는 함수와 $\omega$의 제한은 둘 다 $\alpha|_{[0, 1)}$의 들어올림이고 $0$에서의 값이 $p$로 같다. $[0, 1)$은 연결이므로 [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 두 함수는 같다. 그러므로 $0 \le t < b$인 모든 $t$에서 $\gamma_{p,v}(t)$는 콤팩트 집합 $\omega([0, 1])$에 든다. 이것은 지수 (6)에 어긋난다. 따라서 $I_{p,v}$는 위로 유계가 아니다. 같은 것을 $-v$에 쓰면 측지선 (5)의 (i)에 의해 아래로도 유계가 아니므로 $I_{p,v} = \mathbb{R}$이다. 호프 (2)에 의해 $(M, g)$는 완비이다.

**(4).** $W$는 $M'$의 열린집합이므로 $m$차원 다양체이고, 포함사상 $W \to M'$은 국소 등거리사상이다(등거리 (3)의 (ii)). $g'|_W$가 완비이면 (1)의 (i)에 의해 포함사상은 전사이므로 $W = M'$이다. 이것은 가정에 어긋난다.
:::

## 예시와 반례

:::example[직선을 원에 감기]
$\mathbb{R}^1$과 $\mathbb{S}^1$에 유도 계량을 주면 $F(te_1) = (\cos t, \sin t)$는 국소 등거리사상입니다. $\mathbb{R}^1$은 완비이므로 $F$는 피복 사상입니다. $\pi$는 $\mathbb{S}^1$의 모든 점에서의 정규 반지름이고([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)), 점 $(1, 0)$ 위의 섬유는 $\{2\pi ke_1 : k \in \mathbb{Z}\}$입니다. (1)의 (iii)의 공은 길이가 $2\pi$이고 서로 겹치지 않는 열린 선분들입니다.
:::

:::example[감는 수가 k인 원의 사상]
원 위의 점을 각이 $k$배인 점으로 보내는 사상($k \ge 2$인 자연수)은 유도 계량에서는 속도를 $k$배로 늘이므로 국소 등거리사상이 아닙니다. 출발하는 쪽에 반지름이 $k$인 원 $\mathbb{S}^1(k)$를 쓰고 $F(k\cos t, k\sin t) = (\cos kt, \sin kt)$로 정하면 국소 등거리사상이 되고, 점 하나 위의 섬유는 $k$개의 점입니다.
:::

:::counterexample[완비가 아니면 피복 사상이 아닐 수 있다]
위의 첫 예에서 $F$를 $M = \{te_1 : 0 < t < 3\pi\}$로 제한해 봅시다. $F$는 여전히 국소 등거리사상이고 전사이지만 피복 사상이 아닙니다. 피복 사상이라면 $\mathbb{S}^1$이 경로연결이므로 모든 섬유의 크기가 같아야 합니다(피복 사상의 장수의 (1)). 그런데 $(1, 0)$ 위의 섬유는 $2\pi e_1$ 하나이고 $(0, 1)$ 위의 섬유는 $\tfrac{1}{2}\pi e_1$과 $\tfrac{5}{2}\pi e_1$ 둘입니다.
:::

:::counterexample[도착하는 쪽만 완비여서는 모자란다]
열린 공 $B(0, 1) \subseteq \mathbb{R}^2$에서 $\mathbb{R}^2$로 가는 포함사상은 국소 등거리사상이고 $\mathbb{R}^2$는 완비이며 단일연결입니다. 그러나 전사가 아니므로 피복 사상이 아닙니다. (1)과 (2)에서 완비이어야 하는 것은 출발하는 쪽입니다.
:::

## 확인 질문

:::check[$\mathbb{S}^2$의 유도 계량에서 $\mathbb{S}^2$로 가는 국소 등거리사상은 모두 전단사인가?]
그렇습니다. $\mathbb{S}^2$는 콤팩트이므로 완비이고 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)) (2)에 의해 리만 등거리사상입니다.
:::

:::check[완비인 $(M, g)$에서 차원이 같고 완비가 아닌 연결인 다양체로 가는 국소 등거리사상이 있는가?]
$M$이 공집합이 아니고 연결이면 없습니다. (1)의 (i)에 의해 도착하는 쪽도 완비이기 때문입니다. 예컨대 $\mathbb{R}^2$에서 $\mathbb{R}^2 - \{0\}$으로 가는 국소 등거리사상은 유도 계량에서 없습니다.
:::

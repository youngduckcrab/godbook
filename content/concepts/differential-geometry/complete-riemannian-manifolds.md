---
title: 완비인 계량의 판정과 예
title_en: Criteria for Completeness of a Riemannian Metric
aliases: [완비 리만 다양체의 예, 콤팩트 리만 다양체는 완비이다, 완비가 아닌 계량, complete Riemannian metrics, homogeneous manifolds are complete]
kind: theorem
field: differential-geometry
msc: ["53C20", "53C22"]
level: undergrad
summary: 콤팩트 다양체, 유클리드 공간의 닫힌 다양체, 어느 점에서나 같은 길이만큼은 뻗을 수 있는 다양체, 완비인 두 다양체의 곱은 완비이다. 완비인 계량보다 큰 계량도 완비이다. 점을 하나 빼고도 연결이면 남은 다양체는 완비가 아니다.
requires: [hopf-rinow-theorem, riemannian-distance, exponential-map-of-a-riemannian-manifold, shortest-curves-in-a-normal-ball, isometry-of-riemannian-manifolds, riemannian-metric-examples, smooth-manifold-in-rn, connected-space, riemannian-metric, compact-space, riemannian-geodesic, cauchy-subsequence-and-limit, compact-metric-space-is-complete, convergence-and-completeness-of-rn, local-isometry-and-exponential-map, product-of-connected-spaces, rn-identifications-and-concatenation, continuous-image-of-connected, path-connected-space]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "1.2.4 Completeness, pp.17–18; 2.1.10 Isometries of the conformal models, Proposition 2.1.27, p.56; 4.1.3 Cusps, Remark 4.1.9, p.112"
    checked: original
    note: "출처는 콤팩트이면 완비라는 것과, 점을 하나 빼면 완비가 아니라는 것을 증명 없이 적는다. 점을 뺀 나머지가 연결이라는 조건은 따로 적지 않는데, 이 사이트의 리만 거리는 연결일 때에만 정하므로 (6)은 그 조건을 둔다. 출처는 ℝⁿ과 같은 콤팩트가 아닌 다양체가 완비인 계량과 완비가 아닌 계량을 모두 가질 수 있다는 것도 적으며, 반례 '길이를 줄이면 완비가 깨질 수 있다'가 그런 예이다. 예시 '여러 방법으로 본 상반공간'의 사상은 Proposition 2.1.27에 있다. Remark 4.1.9는 첨점과 점을 뺀 쌍곡평면이 미분동형이지만 하나만 완비라고 적으며, 반례 '미분동형이어도 완비는 다를 수 있다'와 같은 종류의 예이다."
  - ref: chua-riemannian-geometry
    loc: "Completeness and the Hopf–Rinow theorem 소절 (원고 1337–1347행)"
    checked: original
    note: "출처는 상반평면에 유클리드 계량을 주면 측지선이 끝없이 뻗지 못하지만, 미분동형인 평면에서는 뻗는다는 예를 든다. 이 항목의 첫 반례는 미분동형인 두 다양체의 완비가 다를 수 있다는 같은 내용을 원기둥과 점을 뺀 평면으로 보인다."
  - ref: chua-riemannian-geometry
    loc: "The Cheeger–Gromoll splitting theorem 절 (원고 3556–3562행, 3582행)"
    checked: original
    note: "출처는 등거리사상으로 어느 점이든 어느 점으로나 옮길 수 있는 다양체(homogeneous)의 계량이 완비라고 증명 없이 적는다. (3)의 (ii)가 그 증명이다. 앞의 줄은 예시 '회전포물면'과 같은 포물면을 들고, 모든 시각에서 가장 짧은 측지선이 거기에 없다는 것을 말한다."
  - ref: bishop-riemannian-geometry
    loc: "8 장 첫머리의 거리공간의 완비화에 관한 설명, p.51"
    checked: original
    note: "출처는 유클리드 평면에서 점을 하나 빼면 완비가 아니게 된다는 것을 완비화의 예를 만드는 첫걸음으로 쓴다. 첫 반례의 점을 뺀 평면과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
완비인 리만 다양체와 완비인 계량은 [[hopf-rinow-theorem|호프–리노 정리]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], 지수 사상의 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 정규 반지름은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 것이다. 유도 계량, 제한한 계량, 곱 계량 $g \oplus h$는 [[riemannian-metric-examples|리만 계량의 예]], 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. $N$, $N'$, $m$, $\ell$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 매끄러운 다양체, $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고, $\lVert \cdot \rVert$는 표준 노름이다.

다음이 성립한다.

1. (콤팩트) $M$이 [[compact-space|콤팩트]]이면 $M$ 위의 모든 리만 계량은 완비이다.
2. (유클리드 공간의 닫힌집합) $M$이 $\mathbb{R}^N$의 닫힌집합이고, $c > 0$이 있어 모든 $p \in M$과 $v \in T_pM$에서 $|v|_g \ge c\lVert v \rVert$이면 $(M, g)$는 완비이다. 특히 $\mathbb{R}^N$의 닫힌집합인 $M$에 유도 계량을 준 것은 완비이다.
3. (고르게 뻗을 수 있으면) $\varepsilon > 0$이 있어 모든 $p \in M$과 $|v|_g < \varepsilon$인 모든 $v \in T_pM$에서 $v \in \mathscr{E}_p$이면 $(M, g)$는 완비이다. 특히 다음 경우에 완비이다.
   - (i) 모든 점에서의 정규 반지름인 양수 $\varepsilon$이 있을 때
   - (ii) 모든 $p, q \in M$에 대하여 $F(p) = q$인 리만 등거리사상 $F : M \to M$이 있을 때
4. (곱) $L \subseteq \mathbb{R}^{N'}$도 공집합이 아니고 연결인 $\ell$차원 매끄러운 다양체이고 $h$가 그 위의 리만 계량이라 하자. $M \frown L$은 연결이고, $(M \frown L, g \oplus h)$가 완비인 것은 정확히 $(M, g)$와 $(L, h)$가 모두 완비일 때이다.
5. (더 큰 계량) $h$도 $M$ 위의 리만 계량이고 $(M, h)$가 완비이며, $c > 0$이 있어 모든 $p \in M$과 $v \in T_pM$에서 $|v|_g \ge c|v|_h$이면 $(M, g)$는 완비이다.
6. (점을 하나 빼면) $x \in M$이고 $M_0 = M - \{x\}$라 하자.
   - (i) $M_0$가 공집합이 아니고 연결이면, 제한한 계량 $g|_{M_0}$는 완비가 아니다.
   - (ii) $m \ge 2$이면 $M_0$는 공집합이 아니고 연결이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, let $\mathscr{E}_p$ be the domain of the exponential map at $p$, and let $\lVert \cdot \rVert$ be the standard norm.

The following hold.

1. (Compact manifolds) If $M$ is compact, then every Riemannian metric on $M$ is complete.
2. (Closed subsets of Euclidean space) If $M$ is closed in $\mathbb{R}^N$ and there is $c > 0$ with $|v|_g \ge c\lVert v \rVert$ for all $p \in M$ and $v \in T_pM$, then $(M, g)$ is complete. In particular, if $M$ is closed in $\mathbb{R}^N$, then $M$ with the induced metric is complete.
3. (Uniform extendibility) If there is $\varepsilon > 0$ such that $v \in \mathscr{E}_p$ for all $p \in M$ and all $v \in T_pM$ with $|v|_g < \varepsilon$, then $(M, g)$ is complete. In particular, it is complete in each of the following cases.
   - (i) There is a positive number $\varepsilon$ that is a normal radius at every point.
   - (ii) For all $p, q \in M$ there is a Riemannian isometry $F : M \to M$ with $F(p) = q$.
4. (Products) Let $L \subseteq \mathbb{R}^{N'}$ also be a nonempty connected smooth manifold of dimension $\ell \ge 1$ with a Riemannian metric $h$. Then $M \frown L$ is connected, and $(M \frown L, g \oplus h)$ is complete if and only if both $(M, g)$ and $(L, h)$ are complete.
5. (Larger metrics) Let $h$ also be a Riemannian metric on $M$ with $(M, h)$ complete. If there is $c > 0$ with $|v|_g \ge c|v|_h$ for all $p \in M$ and $v \in T_pM$, then $(M, g)$ is complete.
6. (Removing one point) Let $x \in M$ and $M_0 = M - \{x\}$.
   - (i) If $M_0$ is nonempty and connected, then the restricted metric $g|_{M_0}$ is not complete.
   - (ii) If $m \ge 2$, then $M_0$ is nonempty and connected.
:::

## 직관

완비인지를 정의대로 따지려면 모든 코시 수열을 살펴야 합니다. 이 항목은 그러지 않고도 완비임을 알아보는 방법을 모읍니다.

(3)은 연료 이야기로 읽을 수 있습니다. 어느 곳에 서 있든 적어도 $\varepsilon$만큼은 더 갈 수 있다고 합시다. 그러면 갈 수 있는 데까지 거의 다 간 곳에서도 $\varepsilon$만큼 더 갈 수 있으니, 애초에 끝이 있다는 말이 틀린 것입니다. 모든 점이 똑같이 생긴 다양체에서는 한 점에서 갈 수 있는 만큼을 모든 점에서 갈 수 있으므로 늘 완비입니다.

(5)는 길이를 늘이는 일은 완비를 깨지 않는다고 말합니다. 어떤 점이 유한한 거리 안에서 빠져 있는 것이 완비가 아닌 까닭인데, 길이를 늘이면 빠진 곳이 멀어지기만 하기 때문입니다. 거꾸로 길이를 줄이면 아득히 먼 곳이 유한한 거리 안으로 들어올 수 있습니다.

점을 하나 빼면 바로 그 점이 유한한 거리에 있는 빠진 곳이 됩니다. 다만 (6)에는 조건이 있습니다. 직선에서 점을 빼면 두 조각으로 나뉘어 한 조각에서 다른 조각까지의 거리를 말할 수 없습니다.

## 증명

:::idea
(1), (2), (5)는 거리를 이미 완비인 거리와 견준다. (3)은 유한한 시각에 끝나는 측지선의 끝 가까이에서 다시 출발한다. (6)은 뺀 점으로 가는 측지선 위의 수열이 코시 수열이지만 수렴하지 않는다는 것을 본다.
:::

:::hint
(2)에서 $d_g$로 코시인 수열은 $\mathbb{R}^N$에서도 코시 수열이다. 극한이 $M$에 드는 것은 어느 가정 때문인가?
:::

:::hint
(6)의 (ii)에서는 $M_0$를 두 열린집합으로 나누었다고 하고, $x$ 둘레의 구멍 뚫린 정규 공이 어느 쪽에 드는지 본다.
:::

:::proof
"호프 (n)"은 호프–리노 정리, "거리 (n)"은 리만 거리와 그 위상, "지수 (n)"은 지수 사상, "측지선 (n)"은 [[riemannian-geodesic|리만 측지선]], "정규 (n)"은 정규 공 안의 가장 짧은 곡선, "코시 (n)"은 [[cauchy-subsequence-and-limit|코시 수열의 부분수열과 극한]]의 번호이다. 거리 (3)의 (i)에 의해 $d_g$의 거리위상은 $\mathbb{R}^N$에서 온 부분공간위상과 같다. 따라서 $M$의 점의 수열이 $M$의 점으로 수렴하는 것은 $d_g$로 말해도 $\mathbb{R}^N$에서 말해도 같다.

**(1).** 거리 (3)의 (i)에 의해 $(M, d_g)$는 콤팩트 거리공간이므로 [[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (1)에 의해 완비이다.

**(2).** $h$를 $M$의 유도 계량이라 하자. $|v|_h = \lVert v \rVert \le c^{-1}|v|_g$이므로 거리 (5)의 (iii)과 (iv)에 의해 모든 $p, q \in M$에서
$$
\begin{aligned}
\lVert p - q \rVert &\le d_h(p, q) \\
&\le c^{-1}d_g(p, q)
\end{aligned}
$$
이다. $(x_n)$이 $d_g$로 코시 수열이면 $\mathbb{R}^N$에서도 코시 수열이므로 어떤 $x \in \mathbb{R}^N$으로 수렴하고([[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)), $M$이 닫힌집합이므로 $x \in M$이다. 그러므로 $(x_n)$은 $d_g$로 $x$에 수렴한다. 유도 계량은 $c = 1$인 경우이다.

**(3).** $p \in M$, $v \in T_pM$이라 하자. 호프 (2)의 (c)를 보이면 된다. $v = 0$이면 $\gamma_{p,v}$는 상수 곡선이고 $I_{p,v} = \mathbb{R}$이다. $v \ne 0$이라 하고 $\sigma = |v|_g$라 하자. $I_{p,v}$가 위로 유계라 가정하고 $b = \sup I_{p,v}$라 하자. $b - s < \varepsilon/(2\sigma)$인 $s \in I_{p,v}$를 잡고 $q = \gamma_{p,v}(s)$, $w = \gamma_{p,v}'(s)$라 하자. $|w|_g = \sigma$이므로(측지선 (2)의 (i)) $\tau = \varepsilon/(2\sigma)$로 쓰면 $|\tau w|_g = \varepsilon/2 < \varepsilon$이고, 가정에 의해 $\tau w \in \mathscr{E}_q$이다. 지수 (2)에 의해 $\tau \in I_{q,w}$이고, 측지선 (5)의 (ii)에 의해 $s + \tau \in I_{p,v}$이다. 그런데 $s + \tau > b$이므로 어긋난다. 따라서 $I_{p,v}$는 위로 유계가 아니다. $-v$에 같은 것을 쓰면 측지선 (5)의 (i)에 의해 $I_{p,v}$는 아래로도 유계가 아니므로 $\mathbb{R}$이다.

(i) 정규 반지름의 정의에 의해 가정이 성립한다.

(ii) $p_0 \in M$을 하나 잡고 $\varepsilon$을 $p_0$에서의 정규 반지름이라 하자(정규 (1)). $q \in M$이고 $w \in T_qM$, $|w|_g < \varepsilon$이라 하자. $F(p_0) = q$인 리만 등거리사상 $F$를 잡는다. $d_{p_0}F$는 노름을 보존하고 차원이 같은 공간 사이의 선형사상이므로 동형사상이다. 따라서 $d_{p_0}F(v) = w$인 $v \in T_{p_0}M$이 있고 $|v|_g = |w|_g < \varepsilon$이므로 $v \in \mathscr{E}_{p_0}$이다. [[local-isometry-and-exponential-map|국소 등거리사상은 한 점의 미분으로 정해진다]]의 (1)에 의해 $w \in \mathscr{E}_q$이다.

**(4).** $M \frown L$은 연결인 $M \times L$([[product-of-connected-spaces|두 연결공간의 곱]]의 (1))의 연속인 상이므로 연결이다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (v), [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). $k = g \oplus h$라 하자. 첫째 사영 $P(p \frown q) = p$는 선형사상의 제한이므로 매끄럽고, 그 미분은 $v \frown w$를 $v$로 보낸다. $|v|_g^2 \le |v|_g^2 + |w|_h^2 = |v \frown w|_k^2$이므로 거리 (5)의 (i)에 의해 $d_g(p, p') \le d_k(p \frown q, p' \frown q')$이다. 둘째 사영에서도 같은 까닭으로 $d_h(q, q') \le d_k(p \frown q, p' \frown q')$이다.

$(M, g)$와 $(L, h)$가 완비이고 $n$번째 항이 $p_n \frown q_n$인 수열이 $d_k$로 코시 수열이라 하자. 위의 두 부등식에 의해 $(p_n)$과 $(q_n)$은 각각 $d_g$와 $d_h$로 코시 수열이므로(코시 (4)의 (i)) $p \in M$과 $q \in L$로 수렴한다. $\mathbb{R}^{N+N'}$에서 $p_n \frown q_n$은 $p \frown q$로 수렴하므로, $d_k$로도 그렇다.

거꾸로 $(M \frown L, k)$가 완비라 하고 $q_0 \in L$을 하나 잡자. $p$를 $p \frown q_0$으로 보내는 사상 $M \to M \frown L$의 미분은 $v$를 $v \frown 0$으로 보내고 $|v \frown 0|_k = |v|_g$이므로, 거리 (5)의 (i)에 의해 $d_k(p \frown q_0, p' \frown q_0) \le d_g(p, p')$이다. $(p_n)$이 $d_g$로 코시 수열이면 $n$번째 항이 $p_n \frown q_0$인 수열은 $d_k$로 코시 수열이므로 어떤 $p \frown q \in M \frown L$로 수렴하고, $(p_n)$은 $p \in M$으로 수렴한다. 따라서 $(M, g)$는 완비이다. $p_0 \in M$을 잡아 $q$를 $p_0 \frown q$로 보내는 사상을 쓰면 $(L, h)$도 완비이다.

**(5).** 거리 (5)의 (iii)에 의해 $d_h \le c^{-1}d_g$이다. $(x_n)$이 $d_g$로 코시 수열이면 $d_h$로도 코시 수열이므로(코시 (4)의 (i)) $d_h$로 어떤 $x \in M$에 수렴한다. 두 거리의 위상은 모두 $M$의 부분공간위상이므로 $d_g$로도 $x$에 수렴한다.

**(6)의 (i).** $M_0$는 $M$에서 열린집합이므로 $m$차원 다양체이다(ℝᴺ 안의 매끄러운 다양체의 (2)). $g_0 = g|_{M_0}$로 쓰자. $\varepsilon$을 $x$에서의 정규 반지름이라 하고 $|u|_g = 1$인 $u \in T_xM$을 잡아 $0 \le t < \varepsilon$에서 $\gamma(t) = \exp_x(tu)$라 하자. $\exp_x$는 반지름이 $\varepsilon$인 공에서 단사이므로 $0 < t < \varepsilon$이면 $\gamma(t) \ne \gamma(0) = x$, 곧 $\gamma(t) \in M_0$이다. $0 < s < t < \varepsilon$이면 $\gamma|_{[s, t]}$는 $M_0$ 안의 길이가 $t - s$인 곡선이므로 $d_{g_0}(\gamma(s), \gamma(t)) \le t - s$이다. 따라서 $n$번째 항이 $y_n = \gamma(\varepsilon/(n + 1))$인 수열은 $d_{g_0}$으로 코시 수열이다.

이 수열이 $d_{g_0}$으로 $y \in M_0$에 수렴한다면 $\mathbb{R}^N$에서도 $y$로 수렴한다. 그런데 $\gamma$가 연속이므로 $\mathbb{R}^N$에서 $x$로 수렴한다. 극한은 하나뿐이므로 $y = x$가 되어 $y \in M_0$에 어긋난다. 그러므로 $g_0$은 완비가 아니다.

**(6)의 (ii).** $\varepsilon$을 $x$에서의 정규 반지름이라 하고 $V_0 = \{v \in T_xM : 0 < |v|_g < \varepsilon\}$, $B_0 = \exp_x(V_0)$이라 하자. 정규 (3)의 (i)과 $\exp_x$가 공에서 단사인 것에 의해 $B_0 = B_g(x, \varepsilon) - \{x\}$이다.

$V_0$의 두 점 $v$, $w$는 $V_0$ 안의 연속 경로로 이어진다. $v$에서 $w$로 가는 선분이 $0$을 지나지 않으면 그 선분은 $V_0$에 든다. 지난다면 $w$는 $v$의 음수배이다. $m \ge 2$이므로 $v$의 실수배가 아닌 $u \in V_0$이 있고, $v$에서 $u$로, $u$에서 $w$로 가는 두 선분은 $0$을 지나지 않으며 $V_0$에 든다. 따라서 $V_0$은 경로연결이고 연결이다([[path-connected-space|경로연결 공간]]의 (3)). $V_0 \ne \emptyset$이므로 그 연속인 상 $B_0$은 공집합이 아니고 연결이며, $M_0 \ne \emptyset$이다.

$M_0$가 연결이 아니라 하면 $M_0$에서 열린 $U, W$가 있어 $U \ne \emptyset$, $W \ne \emptyset$, $U \cap W = \emptyset$, $U \cup W = M_0$이다. $M_0$가 $M$에서 열려 있으므로 $U$와 $W$는 $M$에서 열린집합이다. $B_0$은 연결이므로 둘 가운데 하나에 포함되고([[connected-space|연결공간]]의 (4)의 (ii)), 이름을 바꾸어 $B_0 \subseteq U$라 해도 된다. 그러면 $U \cup \{x\} = U \cup B_g(x, \varepsilon)$은 $M$에서 열린집합이고 $W$와 서로소이며, 둘의 합집합은 $M$이다. 이것은 $M$이 연결이라는 것에 어긋난다.
:::

## 예시와 반례

:::example[여러 방법으로 본 상반공간]
$\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$에 $|v|_g = \lVert v \rVert/x_n$인 계량을 줍시다. $\lambda > 0$이고 $b_n = 0$인 $b \in \mathbb{R}^n$을 잡으면 $F(x) = \lambda x + b$는 $\mathsf{U}^n$에서 자신으로 가는 미분동형이고, $|d_xF(v)|_g = \lambda\lVert v \rVert/(\lambda x_n) = |v|_g$이므로 리만 등거리사상입니다. $x$를 $y$로 보내려면 $\lambda = y_n/x_n$, $b = y - \lambda x$로 두면 됩니다. 따라서 (3)의 (ii)에 의해 완비입니다.

$\mathsf{U}^n$은 $\mathbb{R}^n$의 닫힌집합이 아니므로 (2)는 쓸 수 없습니다.
:::

:::example[회전포물면]
$\{x \in \mathbb{R}^3 : x_3 = x_1^2 + x_2^2\}$은 $\mathbb{R}^3$의 닫힌집합이므로 (2)에 의해 유도 계량은 완비입니다. 측지선의 방정식을 풀지 않고도 모든 측지선이 끝없이 뻗는다는 것을 압니다.
:::

:::counterexample[미분동형이어도 완비는 다를 수 있다]
점을 뺀 평면 $\mathbb{R}^2 - \{0\}$의 유도 계량은 (6)에 의해 완비가 아닙니다. 그런데 $(t, q)$를 $\exp(t)q$로 보내는 사상은 원기둥 $\mathbb{R}^1 \frown \mathbb{S}^1$에서 $\mathbb{R}^2 - \{0\}$으로 가는 미분동형을 주고, 원기둥의 유도 계량은 (2)에 의해 완비입니다. 완비는 다양체의 성질이 아니라 계량의 성질입니다.
:::

:::counterexample[차원이 1이면 점을 빼고 연결이 아닐 수 있다]
$\mathbb{R}^1$에서 $0$을 빼면 두 조각으로 나뉩니다. (6)의 (ii)는 차원이 $2$ 이상일 때의 말입니다. 그러나 원 $\mathbb{S}^1$에서는 점을 하나 빼도 연결이므로 (6)의 (i)을 쓸 수 있고, 남은 것은 완비가 아닙니다.
:::

:::counterexample[길이를 줄이면 완비가 깨질 수 있다]
$\mathbb{R}^1$에 $|v|_g = \exp(-t^2)\lVert v \rVert$($v \in T_{te_1}\mathbb{R}^1$)인 계량을 줍시다. $0$에서 $te_1$까지의 길이는 $\int_0^t \exp(-s^2)\,ds$이고 $t \ge 1$에서 $\exp(-t^2) \le \exp(-t)$이므로 $t$가 커져도 어떤 수를 넘지 않습니다. $n$번째 항이 $ne_1$인 수열은 코시 수열이지만 수렴하지 않습니다.
:::

## 확인 질문

:::check[$M = \{te_1 : 0 < t < 1\}$에 어떤 계량을 주면 완비가 되는가?]
$M$은 $\mathbb{R}^1$과 미분동형입니다. 미분동형 $F : M \to \mathbb{R}^1$로 유도 계량을 끌어오면 $F$는 리만 등거리사상이 되고, $\mathbb{R}^1$이 완비이므로 $M$도 완비입니다([[hopf-rinow-theorem|호프–리노 정리]]의 (4)). 예컨대 $F(te_1) = \ln\bigl(t/(1 - t)\bigr)e_1$을 쓸 수 있습니다.
:::

:::check[완비인 계량 $h$가 있을 때 $f : M \to \mathbb{R}$가 매끄럽고 모든 점에서 $f(p) \ge 1$이면 $fh$는 완비인가?]
그렇습니다. $|v|_{fh} = \sqrt{f(p)}\,|v|_h \ge |v|_h$이므로 (5)에서 $c = 1$로 둡니다. $f$가 위로 유계일 필요는 없습니다.
:::

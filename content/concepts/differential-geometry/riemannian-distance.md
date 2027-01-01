---
title: 리만 거리와 그 위상
title_en: "Riemannian Distance and Its Topology"
aliases: ["리만 거리", "내재 거리", "곡선의 길이로 정한 거리", "Riemannian distance", "intrinsic metric", "intrinsic distance"]
kind: theorem
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "연결인 리만 다양체에서 두 점을 잇는 곡선의 길이의 하한은 거리이고, 그 거리위상은 다양체의 위상과 같다. 거리가 연속이라는 것, 가장 짧은 곡선의 조각도 가장 짧다는 것, 미분의 크기로 사상이 거리를 늘이는 배수를 어림하는 것, 한 점에서 떨어진 점으로 가는 곡선이 거리 구면을 만난다는 것을 함께 증명한다."
requires: [connected-space, smooth-manifold-in-rn, riemannian-metric, subspace-topology, length-in-a-riemannian-metric, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, metric-space, upper-bound-and-supremum, open-ball, isometry-of-riemannian-manifolds, riemannian-metric-examples, heine-borel-in-rn, length-of-a-curve, closed-subset-of-compact, extreme-value-theorem-for-compact-spaces, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, intermediate-value-theorem-for-connected-spaces]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "1.3 Distance, Theorem 1.15, p.7; Lemma 1.16, p.8"
    checked: original
    note: "Theorem 1.15 가 곡선의 길이의 하한이 거리이고 위상이 다양체의 위상과 같다는 정리(출처는 리만 계량보다 일반적인 핀슬러 계량에서 말한다)이고, Lemma 1.16 이 좌표로 본 길이와 견주는 부등식이다. 출처는 이 둘에서 정리가 나오는 까닭을 짧게 적고, 유클리드 공간의 경우는 따로 증명해야 한다고 밝힌다. (2)와 (3)은 같은 길을 따라 곡선이 좌표 공의 경계에 처음 닿는 시각을 써서 자세히 적었다. 출처는 연결이 아닌 다양체에서 거리의 값으로 ∞ 를 허락하지만 이 항목은 연결인 경우만 다룬다."
  - ref: chua-riemannian-geometry
    loc: "Further properties of geodesics 소절 (원고 1172–1184행, 1226–1228행)"
    checked: original
    note: "1177–1183행이 거리의 정의이고 1226–1228행이 거리이며 위상이 같다는 따름정리이다. 출처는 이것을 지수 사상과 측지선에 관한 1185–1192행의 정리의 따름정리로 두고, 이 항목의 증명은 지수 사상을 쓰지 않는다."
  - ref: martelli-geometric-topology
    loc: "1.2.2 Distance and geodesics, Definition 1.2.4, p.16"
    checked: original
    note: "출처는 거리를 정하고 그 위상이 처음의 위상과 맞는다고 적으며 증명은 하지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수이고 $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $M$에는 [[subspace-topology|부분공간위상]]을 준다. $M$ 안의 조각마다 연속미분가능한 곡선과 그 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 것이고, 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. 거리의 조건은 [[metric-space|거리공간]], 하한은 [[upper-bound-and-supremum]], $M \frown M$은 ℝᴺ 안의 매끄러운 다양체의 (3)의 것이다. 열린 공 $B(x, r)$와 닫힌 공 $C(x, r)$는 표준 노름의 [[open-ball|열린 공과 닫힌 공]]이다.

**리만 거리.** $p, q \in M$에 대하여
$$
\begin{aligned}
&d_g(p, q) = \inf\{\ell_g(\gamma) : \\
&\quad \gamma \text{는 } p \text{에서 } q \text{로 가는 } M \text{ 안의} \\
&\quad \text{조각마다 연속미분가능한 곡선}\}
\end{aligned}
$$
로 정하고 $p$와 $q$ 사이의 **리만 거리**(Riemannian distance)라 한다. 아래 (1)에 의해 오른쪽의 집합은 공집합이 아니고 $0$ 이상인 실수로 이루어지므로 하한이 있다. $p \in M$, $r > 0$에 대하여 $B_g(p, r) = \{q \in M : d_g(p, q) < r\}$로 쓴다. 이 정의는 $M$이 공집합이 아니고 연결일 때에만 쓴다.

다음이 성립한다.

1. (이을 수 있다) $p, q \in M$이면 $p$에서 $q$로 가는 $M$ 안의 조각마다 연속미분가능한 곡선이 있다.
2. (거리이다) $d_g$는 $M$ 위의 거리이다.
3. (위상이 같다)
   - (i) $W \subseteq M$이 $M$에서 열린집합인 것은 정확히 $W$가 거리공간 $(M, d_g)$의 열린집합일 때이다. 따라서 $M$의 점의 수열의 수렴, $M$의 부분집합의 콤팩트, $M$에서 정한 함수의 연속은 두 위상에서 같다.
   - (ii) (좌표와 견주기) $\psi : B(0, 1) \to \mathbb{R}^N$이 $B(0, 1) \subseteq \mathbb{R}^m$에서 정한 $M$의 국소 매개화이고 $p = \psi(0)$이며, $0 < \rho < 1$이고 $0 < c \le c'$이며 $\lVert u \rVert \le \rho$인 모든 $u$와 모든 $h \in \mathbb{R}^m$에서 $c\lVert h \rVert \le |D\psi(u)h|_g \le c'\lVert h \rVert$라 하자. $\lVert u \rVert < \rho$, $\lVert w \rVert < \rho$이면 $c\lVert u \rVert \le d_g(p, \psi(u))$이고 $d_g(\psi(w), \psi(u)) \le c'\lVert u - w \rVert$이다. $q \in M$이고 $q \notin \psi(B(0, \rho))$이면 $d_g(p, q) \ge c\rho$이다. 특히 $B_g(p, c\rho) \subseteq \psi(B(0, \rho))$이다. 모든 $0 < \rho < 1$에 이런 $c$, $c'$이 있다.
4. (연속과 가장 짧은 곡선)
   - (i) $\gamma : [a, b] \to M$이 조각마다 연속미분가능하고 $a \le s < t \le b$이면 $d_g(\gamma(s), \gamma(t)) \le \ell_g(\gamma|_{[s, t]})$이다.
   - (ii) (i)에서 $\ell_g(\gamma) = d_g(\gamma(a), \gamma(b))$이면 $a \le s < t \le b$인 모든 $s$, $t$에서 $\ell_g(\gamma|_{[s, t]}) = d_g(\gamma(s), \gamma(t))$이다.
   - (iii) $p \frown q$에서의 값이 $d_g(p, q)$인 함수 $M \frown M \to \mathbb{R}$는 연속이다.
5. (사상과 거리) $M' \subseteq \mathbb{R}^{N'}$도 공집합이 아니고 연결이며 차원이 자연수인 다양체이고 $g'$이 그 위의 리만 계량이라 하자.
   - (i) $F : M \to M'$이 매끄럽고 $\Lambda \ge 0$이며 모든 $p \in M$과 $v \in T_pM$에서 $|d_pF(v)|_{g'} \le \Lambda|v|_g$이면, 모든 $p, q \in M$에서 $d_{g'}(F(p), F(q)) \le \Lambda\,d_g(p, q)$이다.
   - (ii) $F$가 [[isometry-of-riemannian-manifolds|계량을 보존]]하면 $d_{g'}(F(p), F(q)) \le d_g(p, q)$이고, $F$가 리만 등거리사상이면 등호가 성립한다.
   - (iii) $c > 0$이 실수이면 $d_{cg} = \sqrt{c}\,d_g$이다. $h$도 $M$ 위의 리만 계량이고 $\Lambda \ge 0$이며 모든 $p \in M$, $v \in T_pM$에서 $|v|_h \le \Lambda|v|_g$이면 $d_h \le \Lambda d_g$이다.
   - (iv) $M \subseteq M'$이고 $N = N'$이며 $g$가 $g'$을 $M$으로 [[riemannian-metric-examples|제한한 계량]]이면 모든 $p, q \in M$에서 $d_{g'}(p, q) \le d_g(p, q)$이다. $g$가 유도 계량이면 $\lVert p - q \rVert \le d_g(p, q)$이다.
6. (거리 구면을 지난다) $p, q \in M$이고 $0 < \delta \le d_g(p, q)$이며 $\Sigma = \{x \in M : d_g(p, x) = \delta\}$라 하자.
   - (i) $p$에서 $q$로 가는 $M$ 안의 모든 연속인 곡선은 $\Sigma$의 점을 지난다. 특히 $\Sigma \ne \emptyset$이다.
   - (ii) 실수 $\mu$가 모든 $x \in \Sigma$에서 $\mu \le d_g(x, q)$를 만족하면 $\delta + \mu \le d_g(p, q)$이다. $x_0 \in \Sigma$이고 모든 $x \in \Sigma$에서 $d_g(x_0, q) \le d_g(x, q)$이면 $d_g(p, q) = \delta + d_g(x_0, q)$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of positive dimension $m$, with the subspace topology, and let $g$ be a Riemannian metric on $M$.

**Riemannian distance.** For $p, q \in M$ let $d_g(p, q)$ be the infimum of $\ell_g(\gamma)$ over all piecewise continuously differentiable curves $\gamma$ in $M$ from $p$ to $q$; this is the **Riemannian distance** between $p$ and $q$. By (1) the set of these lengths is nonempty, and it consists of nonnegative reals, so the infimum exists. For $p \in M$, $r > 0$ write $B_g(p, r) = \{q \in M : d_g(p, q) < r\}$. The definition is used only for nonempty connected $M$.

1. (Points can be joined) For $p, q \in M$ there is a piecewise continuously differentiable curve in $M$ from $p$ to $q$.
2. (It is a metric) $d_g$ is a metric on $M$ in the sense of metric spaces.
3. (The topology is the same)
   - (i) $W \subseteq M$ is open in $M$ if and only if it is open in the metric space $(M, d_g)$. Hence convergence of sequences of points of $M$, compactness of subsets of $M$ and continuity of functions defined on $M$ are the same for both topologies.
   - (ii) (Comparison with coordinates) Let $\psi : B(0, 1) \to \mathbb{R}^N$ be a local parametrization of $M$ defined on $B(0, 1) \subseteq \mathbb{R}^m$, $p = \psi(0)$, $0 < \rho < 1$, $0 < c \le c'$, and suppose $c\lVert h \rVert \le |D\psi(u)h|_g \le c'\lVert h \rVert$ whenever $\lVert u \rVert \le \rho$ and $h \in \mathbb{R}^m$. If $\lVert u \rVert < \rho$ and $\lVert w \rVert < \rho$, then $c\lVert u \rVert \le d_g(p, \psi(u))$ and $d_g(\psi(w), \psi(u)) \le c'\lVert u - w \rVert$. If $q \in M$ and $q \notin \psi(B(0, \rho))$, then $d_g(p, q) \ge c\rho$. In particular $B_g(p, c\rho) \subseteq \psi(B(0, \rho))$. For every $0 < \rho < 1$ such $c$, $c'$ exist.
4. (Continuity and shortest curves)
   - (i) If $\gamma : [a, b] \to M$ is piecewise continuously differentiable and $a \le s < t \le b$, then $d_g(\gamma(s), \gamma(t)) \le \ell_g(\gamma|_{[s, t]})$.
   - (ii) If moreover $\ell_g(\gamma) = d_g(\gamma(a), \gamma(b))$, then $\ell_g(\gamma|_{[s, t]}) = d_g(\gamma(s), \gamma(t))$ for all $a \le s < t \le b$.
   - (iii) The function $M \frown M \to \mathbb{R}$ with value $d_g(p, q)$ at $p \frown q$ is continuous.
5. (Maps and distance) Let $M' \subseteq \mathbb{R}^{N'}$ also be a nonempty connected manifold of positive dimension, with a Riemannian metric $g'$.
   - (i) If $F : M \to M'$ is smooth, $\Lambda \ge 0$ and $|d_pF(v)|_{g'} \le \Lambda|v|_g$ for all $p \in M$, $v \in T_pM$, then $d_{g'}(F(p), F(q)) \le \Lambda\,d_g(p, q)$ for all $p, q \in M$.
   - (ii) If $F$ preserves the metric, $d_{g'}(F(p), F(q)) \le d_g(p, q)$, with equality if $F$ is a Riemannian isometry.
   - (iii) For real $c > 0$, $d_{cg} = \sqrt{c}\,d_g$. If $h$ is also a Riemannian metric on $M$, $\Lambda \ge 0$ and $|v|_h \le \Lambda|v|_g$ for all $p \in M$, $v \in T_pM$, then $d_h \le \Lambda d_g$.
   - (iv) If $M \subseteq M'$, $N = N'$ and $g$ is the restriction of $g'$ to $M$, then $d_{g'}(p, q) \le d_g(p, q)$ for all $p, q \in M$. If $g$ is the induced metric, $\lVert p - q \rVert \le d_g(p, q)$.
6. (Crossing a distance sphere) Let $p, q \in M$, $0 < \delta \le d_g(p, q)$ and $\Sigma = \{x \in M : d_g(p, x) = \delta\}$.
   - (i) Every continuous curve in $M$ from $p$ to $q$ passes through a point of $\Sigma$. In particular $\Sigma \ne \emptyset$.
   - (ii) If a real number $\mu$ satisfies $\mu \le d_g(x, q)$ for all $x \in \Sigma$, then $\delta + \mu \le d_g(p, q)$. If $x_0 \in \Sigma$ and $d_g(x_0, q) \le d_g(x, q)$ for all $x \in \Sigma$, then $d_g(p, q) = \delta + d_g(x_0, q)$.
:::

## 직관

산을 사이에 둔 두 마을의 거리를 물으면, 지도 위에 자를 대고 잰 거리가 아니라 실제로 걸어야 하는 길의 길이로 답하는 것이 쓸모 있습니다. 리만 거리는 다양체를 벗어나지 않고 걸을 수 있는 모든 길의 길이를 재어 그 하한을 택한 것입니다. 가장 짧은 길이 실제로 있는지는 묻지 않습니다. 없을 수도 있으므로 최솟값이 아니라 하한입니다.

대칭과 삼각부등식은 길을 거꾸로 걷고 이어 걷는 것에서 나옵니다. 주의할 것은 서로 다른 두 점의 거리가 $0$이 아니라는 것입니다. 길이가 얼마든지 짧아지는 길들이 있을 수 없다는 뜻인데, 까닭은 이렇습니다. $p$ 둘레에 좌표로 작은 공을 그려 놓으면 공 안의 자는 표준 자와 일정한 배수 안에서만 다릅니다. 공 밖으로 나가려면 반지름만큼은 가야 하므로 그 배수만큼의 길이가 듭니다. 같은 비교가 두 거리로 본 가까움이 같다는 것도 말해 줍니다.

(6)은 여행을 둘로 나누는 말입니다. $p$에서 거리 $\delta$인 점들을 지나지 않고는 더 멀리 갈 수 없으므로, 전체 거리는 거기까지의 $\delta$와 거기서부터 남은 거리의 합으로 계산됩니다.

## 증명

:::idea
곡선을 국소 매개화의 좌표로 옮기고, 좌표 공의 경계에 처음 닿는 시각까지의 길이를 표준 길이와 견준다. 나머지는 곡선을 잇고 뒤집고 자르는 것에 하한을 취하는 것이다.
:::

:::hint
$p$에서 나가는 곡선이 $\psi(B(0, \rho))$를 벗어난다고 하자. 벗어나 있는 시각의 집합에는 가장 작은 원소가 있는가? 그때의 점은 어디에 있는가?
:::

:::proof
아래에서 "길이 (n)"은 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 번호이고, "곡선"은 $M$ 안의 조각마다 연속미분가능한 곡선이다. 길이 (2)의 (iv)에 의해 일차 다시 매기기로 정의역을 옮겨도 길이가 같으므로, 곡선 둘을 이을 때에는 정의역이 이어지도록 옮긴 뒤 길이 (2)의 (ii)를 쓴다.

**(1).** $p \in M$을 고정하고 $p$에서 곡선으로 갈 수 있는 점 전체의 집합을 $A$라 하자. 상수 곡선이 있으므로 $p \in A$이다. $q \in M$이라 하고, 국소 매개화, 그래프, 방정식의 (6)에 의해 $\psi(0) = q$인 국소 매개화 $\psi : B(0, 1) \to \mathbb{R}^N$을 잡자. $u \in B(0, 1)$이면 $t \in [0, 1]$에서의 값이 $\psi(tu)$인 곡선은 $q$에서 $\psi(u)$로 간다. $q \in A$이면 이 곡선을 이어 $\psi(B(0, 1)) \subseteq A$를 얻는다. $q \notin A$이면 $\psi(B(0, 1)) \cap A = \emptyset$이다. $\psi(u) \in A$이면 위의 곡선을 뒤집어 이어 $q \in A$가 되기 때문이다. $\psi(B(0, 1))$은 $q$를 품고 $M$에서 열려 있으므로 $A$와 $M - A$는 모두 $M$에서 열린집합이다. $M$은 연결이고 $A \ne \emptyset$이므로 [[connected-space|연결공간]]의 (1)에 의해 $A = M$이다.

**(3)의 (ii).** 마지막 문장의 $c$, $c'$은 $\{u : \lVert u \rVert \le \rho\}$가 $B(0, 1)$에 포함되는 콤팩트 집합이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[riemannian-metric|리만 계량]]의 (4)의 (ii)에서 나온다.

$\lVert u \rVert, \lVert w \rVert < \rho$이면 $t$에서의 값이 $\psi((1 - t)w + tu)$인 $[0, 1]$ 위의 곡선은 $\psi(w)$에서 $\psi(u)$로 가고, $\lVert (1 - t)w + tu \rVert < \rho$이므로 속도의 노름은 $|D\psi((1 - t)w + tu)(u - w)|_g \le c'\lVert u - w \rVert$이다. 따라서 $d_g(\psi(w), \psi(u)) \le c'\lVert u - w \rVert$이다.

거리를 아래쪽에서 누르는 부등식을 얻기 위해 먼저 다음을 보인다. $\gamma : [a, b] \to M$이 $\gamma(a) = p$인 곡선이라 하자.

- (가) $\gamma$의 상이 $\psi(B(0, \rho))$에 포함되지 않으면 $\ell_g(\gamma) \ge c\rho$이다.
- (나) $\gamma$의 상이 $\psi(B(0, \rho))$에 포함되고 $\gamma(b) = \psi(u)$이면 $\ell_g(\gamma) \ge c\lVert u \rVert$이다.

(나)를 보이자. $x = \psi^{-1} \circ \gamma$는 길이 (1)의 (iii)에 의해 조각마다 연속미분가능하고 $x(a) = 0$, $x(b) = u$이며, 유한 개의 점을 빼고 $|\gamma'(t)|_g = |D\psi(x(t))x'(t)|_g \ge c\lVert x'(t) \rVert$이다. 적분하면 $\ell_g(\gamma) \ge c\,\ell(x) \ge c\lVert u \rVert$이다([[length-of-a-curve|곡선의 길이]]의 (6)의 (iv)와 (7)).

(가)를 보이자. $\psi(B(0, \rho))$는 $M$에서 열린집합이므로 $T = \{t \in [a, b] : \gamma(t) \notin \psi(B(0, \rho))\}$는 $[a, b]$에서 닫혀 있고, 가정에 의해 공집합이 아니다. 따라서 $T$에는 가장 작은 원소 $\tau$가 있다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1), [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). $\gamma(a) = \psi(0)$이므로 $a < \tau$이다. $a \le t < \tau$이면 $\gamma(t) \in \psi(C(0, \rho))$이고, $\psi(C(0, \rho))$는 콤팩트 집합의 연속 상이므로 $M$에서 닫혀 있다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)). $\gamma$가 연속이므로 $\gamma(\tau) \in \psi(C(0, \rho))$이고, $\gamma(\tau) = \psi(u)$인 $u$는 $\lVert u \rVert \le \rho$이면서 $\lVert u \rVert < \rho$가 아니므로 $\lVert u \rVert = \rho$이다. $\gamma|_{[a, \tau]}$의 상은 $\psi(C(0, \rho))$에 포함되므로, $\lVert x(t) \rVert \le \rho$인 $x = \psi^{-1} \circ \gamma|_{[a, \tau]}$에 (나)의 계산을 그대로 쓰면 $\ell_g(\gamma) \ge \ell_g(\gamma|_{[a, \tau]}) \ge c\rho$이다.

$q \notin \psi(B(0, \rho))$이면 $p$에서 $q$로 가는 모든 곡선에 (가)를 쓸 수 있으므로 $d_g(p, q) \ge c\rho$이다. $q = \psi(u)$이고 $\lVert u \rVert < \rho$이면 $p$에서 $q$로 가는 곡선의 길이는 (가)나 (나)에 의해 $c\rho$ 이상이거나 $c\lVert u \rVert$ 이상이고, $\rho > \lVert u \rVert$이므로 $d_g(p, q) \ge c\lVert u \rVert$이다.

**(2).** $0 \le d_g(p, q)$이고 상수 곡선의 길이가 $0$이므로 $d_g(p, p) = 0$이다. 곡선을 뒤집으면 길이가 같으므로(길이 (2)의 (iii)) $d_g(p, q) = d_g(q, p)$이다. $p$에서 $q$로 가는 곡선 $\gamma$와 $q$에서 $r$로 가는 곡선 $\delta$를 이으면 $d_g(p, r) \le \ell_g(\gamma) + \ell_g(\delta)$이고, $\gamma$와 $\delta$에 대하여 차례로 하한을 취하면 $d_g(p, r) \le d_g(p, q) + d_g(q, r)$이다.

$p \ne q$라 하자. $\psi(0) = p$인 국소 매개화 $\psi : B(0, 1) \to \mathbb{R}^N$과 $\rho = 1/2$에 (3)의 (ii)를 쓴다. $q \notin \psi(B(0, \rho))$이면 $d_g(p, q) \ge c\rho > 0$이고, $q = \psi(u)$, $\lVert u \rVert < \rho$이면 $u \ne 0$이므로 $d_g(p, q) \ge c\lVert u \rVert > 0$이다.

**(3)의 (i).** $W$가 $(M, d_g)$의 열린집합이고 $p \in W$라 하자. $B_g(p, r) \subseteq W$인 $r > 0$이 있다. $\psi(0) = p$인 $\psi$와 $\rho = 1/2$에 대한 $c'$을 잡고 $\eta = \min\{\rho, r/c'\}$으로 두면, $\lVert u \rVert < \eta$일 때 $d_g(p, \psi(u)) \le c'\lVert u \rVert < r$이므로 $\psi(B(0, \eta)) \subseteq W$이다. $\psi(B(0, \eta))$는 $p$를 품고 $M$에서 열려 있으므로 $W$는 $M$에서 열린집합이다.

거꾸로 $W = O \cap M$이고 $O$가 $\mathbb{R}^N$의 열린집합이며 $p \in W$라 하자. 국소 매개화, 그래프, 방정식의 (6)에 의해 $\psi(0) = p$이고 $\psi(B(0, 1)) \subseteq O$인 국소 매개화 $\psi$가 있다. $\rho = 1/2$로 두면 (ii)에 의해 $B_g(p, c\rho) \subseteq \psi(B(0, \rho)) \subseteq W$이다. 따라서 $W$는 $(M, d_g)$의 열린집합이다. 수렴과 콤팩트와 연속은 열린집합만으로 정해지므로 둘째 문장이 성립한다.

**(4).** (i) $\gamma|_{[s, t]}$는 $\gamma(s)$에서 $\gamma(t)$로 가는 곡선이다.

(ii) $s$, $t$로 자른 조각의 길이를 차례로 $\ell_1$, $\ell_2$, $\ell_3$이라 하자($s = a$이면 $\ell_1 = 0$, $t = b$이면 $\ell_3 = 0$으로 둔다). (i)과 삼각부등식에 의해
$$
\begin{aligned}
&\ell_1 + \ell_2 + \ell_3 = d_g(\gamma(a), \gamma(b)) \\
&\quad \le \ell_1 + d_g(\gamma(s), \gamma(t)) + \ell_3
\end{aligned}
$$
이므로 $\ell_2 \le d_g(\gamma(s), \gamma(t))$이고, (i)에 의해 둘은 같다.

(iii) 거리공간의 (4)에 의해 $|d_g(p, q) - d_g(p_0, q_0)| \le d_g(p, p_0) + d_g(q, q_0)$이다. $\varepsilon > 0$이면 (3)에 의해 $B_g(p_0, \varepsilon/2)$와 $B_g(q_0, \varepsilon/2)$는 $M$에서 열린집합이므로, $p_0 \frown q_0$에 가까운 $p \frown q \in M \frown M$에서 오른쪽은 $\varepsilon$보다 작다.

**(5).** (i) $\gamma$가 $p$에서 $q$로 가는 $M$ 안의 곡선이면 $F \circ \gamma$는 $F(p)$에서 $F(q)$로 가는 $M'$ 안의 곡선이고 길이는 $\Lambda\ell_g(\gamma)$ 이하이다(길이 (4)의 (i)). $\gamma$에 대하여 하한을 취한다.

(ii) 앞부분은 $\Lambda = 1$인 경우이다. $F$가 리만 등거리사상이면 $F^{-1}$도 그러므로([[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (3)의 (i)) 반대쪽 부등식도 성립한다.

(iii) 첫 문장은 모든 곡선의 길이가 $\sqrt{c}$배가 된다는 것(길이 (4)의 (iii))에서, 둘째 문장은 항등사상 $(M, g) \to (M, h)$에 (i)을 쓰면 나온다.

(iv) 포함사상 $M \to M'$은 계량을 보존하므로(같은 항목의 (3)의 (ii)) (ii)에서 나온다. $g$가 유도 계량이면 $p$에서 $q$로 가는 곡선의 길이는 표준 길이이고(길이 (1)의 (ii)), 그것은 $\lVert p - q \rVert$ 이상이다(곡선의 길이의 (6)의 (iv)와 (7)).

**(6).** (i) $\gamma : [a, b] \to M$이 $p$에서 $q$로 가는 연속인 곡선이면 $t$에서의 값이 $d_g(p, \gamma(t))$인 함수는 (4)의 (iii)에 의해 연속이고, $a$에서 $0$, $b$에서 $\delta$ 이상이다. $b$에서의 값이 $\delta$이면 $q \in \Sigma$이고, $\delta$보다 크면 [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]의 (3)에 의해 값이 $\delta$인 $t$가 있다. (1)에 의해 그런 곡선이 있으므로 $\Sigma \ne \emptyset$이다.

(ii) $\gamma$가 $p$에서 $q$로 가는 곡선이면 (i)에 의해 $\gamma(t) \in \Sigma$인 $t$가 있고 $t > a$이다. (4)의 (i)에 의해 $\ell_g(\gamma|_{[a, t]}) \ge \delta$이고, $t < b$이면 $\ell_g(\gamma|_{[t, b]}) \ge d_g(\gamma(t), q) \ge \mu$이다. $t = b$이면 $q \in \Sigma$이므로 $\mu \le d_g(q, q) = 0$이다. 어느 경우에나 $\ell_g(\gamma) \ge \delta + \mu$이다. 하한을 취하면 첫 문장이 나온다. $x_0$이 둘째 문장의 점이면 $\mu = d_g(x_0, q)$로 두어 $\delta + d_g(x_0, q) \le d_g(p, q)$를 얻고, 반대쪽은 삼각부등식이다.
:::

## 예시와 반례

:::example[구면에서는 공간의 거리보다 멀다]
$\mathbb{S}^2$에 유도 계량을 주고 $q = -p$라 합시다. $\lVert p - q \rVert = 2$이지만 구면 안의 곡선은 구의 안쪽을 지나갈 수 없습니다. $\langle \gamma(t), p \rangle$가 $1$에서 $-1$로 가므로, 사잇값 정리에 의해 곡선 $\gamma$는 원점을 지나고 $p$와 수직인 평면을 지나야 합니다. 그 평면 위의 구면의 점 $x$에서 $\lVert p - x \rVert = \lVert x - q \rVert = \sqrt{2}$이므로 $d_g(p, q) \ge 2\sqrt{2} > 2$입니다. 두 점을 잇는 큰 원의 반의 길이가 $\pi$이므로 $d_g(p, q) \le \pi$입니다.
:::

:::example[배율이 $1$ 이상인 계량]
$\mathbb{R}^2$에서 $\lambda$가 매끄럽고 모든 점에서 $\lambda(p) \ge 1$이라 하고 $g_p(v, w) = \lambda(p)\langle v, w \rangle$라 합시다. $\lVert v \rVert \le |v|_g$이므로 (5)의 (iii)에 의해 유도 계량의 거리는 $d_g$ 이하이고, (5)의 (iv)에 의해 $\lVert p - q \rVert \le d_g(p, q)$입니다.
:::

:::counterexample[연결이 아니면 정해지지 않는다]
$M = \{te_1 : t \ne 0\} \subseteq \mathbb{R}^1$에서 $-e_1$과 $e_1$을 잇는 $M$ 안의 곡선은 없습니다. 사잇값 정리에 의해 그런 곡선은 $0$을 지나야 하기 때문입니다. 길이의 집합이 공집합이므로 하한으로 거리를 정할 수 없습니다. 두 연결 부분 $\{te_1 : t > 0\}$과 $\{te_1 : t < 0\}$에서는 각각 거리가 정해집니다.
:::

:::counterexample[내적이 아닌 것을 쓰면 거리가 아닐 수 있다]
$\mathbb{R}^2$에서 리만 계량 대신 $g_p(v, w) = v_1w_1$을 쓰면 대칭이고 쌍선형이며 $g_p(v, v) \ge 0$이지만 $g_p(e_2, e_2) = 0$입니다. 같은 식으로 길이를 정하면 세로로 움직이는 곡선의 길이는 모두 $0$이므로, $(0, 0)$과 $(0, 1)$ 사이의 하한은 $0$입니다. 서로 다른 점의 거리가 양수라는 조건이 성립하지 않습니다.
:::

## 확인 질문

:::check[$d_g(p, q)$가 양수이고 $p$에서 $q$로 가는 길이 $d_g(p, q)$인 곡선 $\gamma$가 있으면, 그 위의 점 $x$에서 $d_g(p, x) + d_g(x, q) = d_g(p, q)$인가?]
그렇습니다. $x = \gamma(t)$이고 $t$가 정의역의 끝점이 아니면 (4)의 (ii)에 의해 두 조각의 길이가 각각 $d_g(p, x)$와 $d_g(x, q)$이고 그 합은 $\ell_g(\gamma) = d_g(p, q)$입니다. $t$가 끝점이면 $x$는 $p$나 $q$이므로 등식은 분명합니다.
:::

:::check[$M$이 콤팩트이면 거리 $d_g(p, q)$의 값에 최댓값이 있는가?]
있습니다. $M \frown M$은 콤팩트이고 (4)의 (iii)에 의해 $d_g$는 그 위에서 연속이므로 최댓값을 갖습니다. $M$이 콤팩트가 아니면 없을 수 있습니다. 유도 계량을 준 $\mathbb{R}^1$에서는 (5)의 (iv)에 의해 $d_g(0, te_1) \ge |t|$이므로 거리가 한없이 커집니다.
:::

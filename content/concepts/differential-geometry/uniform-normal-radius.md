---
title: 콤팩트 집합 위의 고른 정규 반지름
title_en: A Uniform Normal Radius on a Compact Set
aliases: [고른 정규 반지름, 가장 짧은 곡선은 측지선이다, 최단 측지선, uniform normal radius, shortest curves are geodesics, minimal geodesic]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 콤팩트 집합의 모든 점에서 한꺼번에 쓸 수 있는 정규 반지름이 있고, 그 안의 두 점을 잇는 가장 짧은 측지선은 두 점에 따라 매끄럽게 변한다. 이것으로 가장 짧은 곡선은 다시 매기면 측지선이고 꺾이지 않는다는 것과, 측지선이 짧은 구간에서는 가장 짧다는 것을 증명한다.
requires: [shortest-curves-in-a-normal-ball, exponential-map-of-a-riemannian-manifold, riemannian-geodesic, tangent-bundle-of-a-manifold, length-in-a-riemannian-metric, riemannian-distance, connected-space, smooth-manifold-in-rn, riemannian-metric, compact-space, interval, local-parametrization-of-a-manifold, smooth-map-on-a-subset, derivative-of-a-map-between-manifolds, riemannian-geodesic-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Further properties of geodesics 소절 (원고 1230–1264행)"
    checked: original
    note: "출처는 길이가 거리와 같고 속력이 일정한 곡선이 측지선이라는 것과, 측지선이 짧은 구간에서 가장 짧다는 것을 증명한다. 앞의 증명에서 출처는 점마다의 반지름을 상미분방정식의 정리로 연속이게 고를 수 있다고 짧게 말하고 넘어가는데, 이 항목은 (1)로 곡선의 상 전체에서 쓸 수 있는 반지름을 먼저 얻는다."
  - ref: martelli-geometric-topology
    loc: "1.2.6 Injectivity radius, Proposition 1.2.12, p.19"
    checked: original
    note: "출처는 단사 반지름이 점에 따라 연속으로 변한다는 것을 다른 책에서 인용해, 콤팩트인 리만 다양체의 단사 반지름이 양수라는 것을 얻는다. 이 항목은 연속이라는 것을 쓰지 않고 유한 개의 열린집합으로 덮어 공통된 반지름을 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
정규 반지름과 $\exp_p^{-1}$은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 지수 사상과 그 정의역 $\mathscr{E}$, 사상 $\operatorname{Exp}(p \frown v) = p \frown \exp_p(v)$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 측지선과 최대 측지선은 [[riemannian-geodesic|리만 측지선]], 접벡터의 집합 $TM$은 [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]의 것이다. 조각마다 연속미분가능한 곡선, 길이 $\ell_g$, 길이 함수 $s_{g,\gamma}$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고, $C \subseteq M$은 [[compact-space|콤팩트 집합]]이다.

**고른 정규 반지름.** $\varepsilon > 0$이고 $O$가 $M$에서 열린집합일 때
$$
\begin{aligned}
&D(O, \varepsilon) = \{p \frown v \in TM : \\
&\quad p \in O,\ |v|_g < \varepsilon\}
\end{aligned}
$$
으로 쓴다. $C \subseteq O$인 열린집합 $O \subseteq M$이 있어 $D(O, \varepsilon) \subseteq \mathscr{E}$이고, $\operatorname{Exp}(D(O, \varepsilon))$이 $M \frown M$에서 열린집합이며, $\operatorname{Exp}$가 $D(O, \varepsilon)$에서 그 상으로 가는 매끄러운 미분동형이면, $\varepsilon$을 $C$의 **고른 정규 반지름**이라 하고 $O$를 $\varepsilon$에 맞는 열린집합이라 한다.

**가장 짧은 곡선.** 조각마다 연속미분가능한 곡선 $\gamma : [a, b] \to M$이 $\ell_g(\gamma) = d_g(\gamma(a), \gamma(b))$를 만족하면 $\gamma$를 **가장 짧은 곡선**이라 한다. 측지선이면 **가장 짧은 측지선**이라 한다.

다음이 성립한다.

1. (있다) $C$의 고른 정규 반지름이 있다. $\varepsilon$이 $C$의 고른 정규 반지름이고 $0 < \delta < \varepsilon$이면 $\delta$도 그렇다. $\varepsilon$이 $C$의 고른 정규 반지름이고 $O$가 $\varepsilon$에 맞는 열린집합이면 다음이 성립한다.
   - (i) 모든 $p \in O$에서 $\varepsilon$은 $p$에서의 정규 반지름이다.
   - (ii) $\operatorname{Exp}(D(O, \varepsilon)) = \{p \frown q : p \in O,\ q \in M,\ d_g(p, q) < \varepsilon\}$이고, $p \frown q$를 $\exp_p^{-1}(q)$로 보내는 사상은 이 집합에서 매끄럽다.
2. (가까운 두 점을 잇는 측지선) $\varepsilon$과 $O$가 (1)의 것이고 $p \in O$, $q \in M$, $d_g(p, q) < \varepsilon$이라 하자. $p$에서 $q$로 가고 길이가 $\varepsilon$보다 작은 측지선 $[0, 1] \to M$은 정확히 하나이고, $t$에서의 값은 $\exp_p(t\exp_p^{-1}(q))$이며, 이것은 가장 짧은 측지선이다. $0 \le t \le 1$이고 $p$, $q$가 위와 같은 점 $te_1 \frown p \frown q$ 전체의 집합에서, 이 점을 $\exp_p(t\exp_p^{-1}(q))$로 보내는 사상은 매끄럽다.
3. (가장 짧은 곡선은 측지선이다) $\gamma : [a, b] \to M$이 가장 짧은 곡선이고 $\ell = \ell_g(\gamma) > 0$이라 하자. 속력이 $1$인 측지선 $\sigma : [0, \ell] \to M$이 정확히 하나 있어 $\gamma = \sigma \circ s_{g,\gamma}$이고, $\sigma$는 가장 짧은 측지선이다. 유한 개의 점을 빼고 $|\gamma'(t)|_g$가 일정하면 $\gamma$ 자신이 측지선이다. $\ell = 0$이면 $\gamma$는 상수 곡선이다.
4. (측지선은 짧은 구간에서 가장 짧다) $I$가 [[interval|구간]]이고 $\gamma : I \to M$이 측지선이라 하자.
   - (i) $\varepsilon$이 $C$의 고른 정규 반지름이고 $s_0 < s_1$이 $I$의 원소이며 $\gamma(s_0) \in C$이고 $\ell_g(\gamma|_{[s_0, s_1]}) < \varepsilon$이면 $\gamma|_{[s_0, s_1]}$은 가장 짧은 측지선이다.
   - (ii) 모든 $t_0 \in I$에 대하여 $t_0$을 품고 $I$에서 열린 구간 $I_0 \subseteq I$가 있어, $s_0 < s_1$인 모든 $s_0, s_1 \in I_0$에서 $\gamma|_{[s_0, s_1]}$은 가장 짧은 측지선이다.
5. (가장 짧은 곡선은 꺾이지 않는다) $a < b < c$이고 $\alpha : [a, b] \to M$과 $\beta : [b, c] \to M$이 속력이 같은 양수인 측지선이며 $\alpha(b) = \beta(b)$라 하자. 둘을 이은 곡선 $[a, c] \to M$이 가장 짧은 곡선이면, 이은 곡선은 측지선이고 $\alpha'(b) = \beta'(b)$이며, $p = \alpha(a)$, $v = \alpha'(a)$라 하면 모든 $t \in [b, c]$에서 $\beta(t) = \gamma_{p,v}(t - a)$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, and let $C \subseteq M$ be compact.

For $\varepsilon > 0$ and $O$ open in $M$ let $D(O, \varepsilon) = \{p \frown v \in TM : p \in O,\ |v|_g < \varepsilon\}$. If there is an open $O \subseteq M$ with $C \subseteq O$ such that $D(O, \varepsilon) \subseteq \mathscr{E}$, $\operatorname{Exp}(D(O, \varepsilon))$ is open in $M \frown M$, and $\operatorname{Exp}$ is a smooth diffeomorphism from $D(O, \varepsilon)$ onto its image, then $\varepsilon$ is a **uniform normal radius** of $C$ and $O$ is an open set fitting $\varepsilon$.

A piecewise continuously differentiable curve $\gamma : [a, b] \to M$ with $\ell_g(\gamma) = d_g(\gamma(a), \gamma(b))$ is called a **shortest curve**. If it is a geodesic, it is a **shortest geodesic**.

1. (Existence) $C$ has a uniform normal radius. If $\varepsilon$ is a uniform normal radius of $C$ and $0 < \delta < \varepsilon$, then so is $\delta$. If $\varepsilon$ is a uniform normal radius of $C$ and $O$ is an open set fitting $\varepsilon$, the following hold.
   - (i) $\varepsilon$ is a normal radius at every $p \in O$.
   - (ii) $\operatorname{Exp}(D(O, \varepsilon)) = \{p \frown q : p \in O,\ q \in M,\ d_g(p, q) < \varepsilon\}$, and the map sending $p \frown q$ to $\exp_p^{-1}(q)$ is smooth on this set.
2. (Geodesics joining nearby points) Let $\varepsilon$ and $O$ be as in (1), $p \in O$, $q \in M$ and $d_g(p, q) < \varepsilon$. There is exactly one geodesic $[0, 1] \to M$ from $p$ to $q$ of length less than $\varepsilon$; its value at $t$ is $\exp_p(t\exp_p^{-1}(q))$, and it is a shortest geodesic. On the set of all points $te_1 \frown p \frown q$ with $0 \le t \le 1$ and $p$, $q$ as above, the map sending this point to $\exp_p(t\exp_p^{-1}(q))$ is smooth.
3. (Shortest curves are geodesics) Let $\gamma : [a, b] \to M$ be a shortest curve with $\ell = \ell_g(\gamma) > 0$. There is exactly one geodesic $\sigma : [0, \ell] \to M$ of speed $1$ with $\gamma = \sigma \circ s_{g,\gamma}$, and $\sigma$ is a shortest geodesic. If $|\gamma'(t)|_g$ is constant except at finitely many points, then $\gamma$ itself is a geodesic. If $\ell = 0$, then $\gamma$ is constant.
4. (Geodesics are shortest on short intervals) Let $I$ be an interval and $\gamma : I \to M$ a geodesic.
   - (i) If $\varepsilon$ is a uniform normal radius of $C$, $s_0 < s_1$ are in $I$, $\gamma(s_0) \in C$ and $\ell_g(\gamma|_{[s_0, s_1]}) < \varepsilon$, then $\gamma|_{[s_0, s_1]}$ is a shortest geodesic.
   - (ii) For every $t_0 \in I$ there is an interval $I_0 \subseteq I$, open in $I$ and containing $t_0$, such that $\gamma|_{[s_0, s_1]}$ is a shortest geodesic for all $s_0 < s_1$ in $I_0$.
5. (Shortest curves have no corners) Let $a < b < c$, and let $\alpha : [a, b] \to M$ and $\beta : [b, c] \to M$ be geodesics of the same positive speed with $\alpha(b) = \beta(b)$. If the curve $[a, c] \to M$ obtained by joining them is a shortest curve, then it is a geodesic, $\alpha'(b) = \beta'(b)$, and with $p = \alpha(a)$ and $v = \alpha'(a)$ we have $\beta(t) = \gamma_{p,v}(t - a)$ for all $t \in [b, c]$.
:::

## 직관

정규 공의 정리는 점 하나를 가운데에 놓고 하는 이야기입니다. 점마다 쓸 수 있는 반지름은 다를 수 있고, 점을 옮겨 가다 보면 반지름이 한없이 작아질 수도 있습니다. 긴 길을 여러 토막으로 나누어 살필 때에는 이것이 곤란합니다. 어느 토막에서나 통하는 반지름이 있어야 토막의 길이를 미리 정할 수 있습니다.

콤팩트 집합에서는 그런 반지름이 있습니다. 점마다 그 둘레에서 함께 통하는 반지름이 있고, 이런 동네 유한 개로 콤팩트 집합을 덮을 수 있으니, 그 가운데 가장 작은 반지름을 쓰면 됩니다.

이제 가장 짧은 길을 하나 잡고 짧은 토막으로 자릅니다. 토막마다 정규 공 안에서 가장 짧은 길이므로 측지선입니다. 토막이 만나는 곳에서는 어떨까요? 그곳이 가운데에 오도록 이웃한 두 토막을 한꺼번에 보아도 여전히 정규 공 안의 가장 짧은 길이므로 역시 측지선입니다. 그래서 어디에서도 꺾이지 않습니다. 모퉁이가 있는 길은 모퉁이를 살짝 질러 갈 수 있으니 가장 짧을 수 없다는, 우리가 걸을 때 늘 쓰는 생각이 이것입니다.

## 증명

:::idea
점 하나의 근방에서는 점과 벡터를 함께 움직인 사상 $\operatorname{Exp}$가 미분동형이다. 이런 근방을 유한 개 모아 가장 작은 반지름을 쓰면 (1)이 나온다. (3)은 곡선을 같은 길이의 토막으로 나누고, 이웃한 두 토막마다 정규 공의 정리를 써서 얻은 측지선들을 겹치는 곳에서 이어 붙인다.
:::

:::hint
(1)에서 $\operatorname{Exp}$의 값은 출발점 $p$를 기억하고 있다. 그래서 단사라는 것은 $p$마다 따로 확인하면 된다.
:::

:::hint
(3)에서 토막 하나씩이 아니라 이웃한 두 토막씩 보면 이은 점이 안쪽에 온다.
:::

:::proof
"지수 (n)"은 지수 사상, "정규 (n)"은 정규 공 안의 가장 짧은 곡선, "측지선 (n)"은 리만 측지선, "길이 (n)"은 계량으로 잰 곡선의 길이, "거리 (n)"은 리만 거리와 그 위상의 번호이다.

**(1).** 먼저 $D(O, \delta)$가 $TM$에서 열린집합임을 본다. $p \frown v$를 $|v|_g$로 보내는 함수는 $TM$에서 연속이다(리만 계량의 (3)의 (iii)을 사영 $TM \to M$과 $p \frown v$를 $v$로 보내는 사상에 쓴다). 사영도 연속이므로 $D(O, \delta)$는 열린집합이다.

$M$의 열린집합 $O$ 가운데, $D(O, \delta) \subseteq \mathscr{E}$이고 $\operatorname{Exp}(D(O, \delta))$가 $M \frown M$에서 열린집합이며 $\operatorname{Exp}$가 $D(O, \delta)$에서 그 상으로 가는 매끄러운 미분동형인 양수 $\delta$가 있는 것 전체의 집합족을 $\mathcal{O}$라 하자. 이런 $\delta$를 $O$의 반지름이라 부르면, 반지름보다 작은 양수도 반지름이다. $D(O, \delta')$은 $D(O, \delta)$의 열린 부분집합이고 미분동형은 열린집합을 열린집합으로 보내기 때문이다.

모든 $p \in M$이 $\mathcal{O}$의 어떤 원소에 든다는 것을 보이자. 지수 (4)의 $\mathscr{W}$는 $p \frown 0$을 품는 열린집합이므로 양수 $\eta$가 있어, $x \frown w \in TM$이고 $\lVert x - p \rVert < \eta$, $\lVert w \rVert < \eta$이면 $x \frown w \in \mathscr{W}$이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)에 의해 $\psi(0) = p$인 국소 매개화 $\psi : B(0, 1) \to \mathbb{R}^N$이 있다. 중심이 $0$이고 반지름이 $1/2$인 닫힌 공의 상 $C_0$은 콤팩트이므로 리만 계량의 (4)의 (i)에 의해 $c > 0$이 있어 모든 $x \in C_0$과 $w \in T_xM$에서 $c\lVert w \rVert \le |w|_g$이다. $O$를 $\psi(B(0, 1/2))$의 점 가운데 $\lVert x - p \rVert < \eta$인 것 전체의 집합이라 하면 $O$는 $p$를 품는 $M$의 열린집합이고 $D(O, c\eta) \subseteq \mathscr{W}$이다. $\operatorname{Exp}$는 $\mathscr{W}$에서 열린 상으로 가는 미분동형이므로 $c\eta$는 $O$의 반지름이다.

$C$는 콤팩트이므로 열린 덮개와 콤팩트 공간의 (3)과 (4)에 의해 유한 개의 $O_1, \dots, O_k \in \mathcal{O}$가 $C$를 덮는다. 이 유한 개의 집합마다 반지름 $\delta_i$를 잡고 $\varepsilon = \min\{\delta_1, \dots, \delta_k\}$, $O = O_1 \cup \cdots \cup O_k$라 하자. $C = \emptyset$이면 $O = \emptyset$, $\varepsilon = 1$로 둔다. $D(O, \varepsilon)$은 $D(O_i, \varepsilon)$들의 합집합이므로 $\mathscr{E}$에 포함되고 그 상은 열린집합이다. $\operatorname{Exp}(p \frown v) = \operatorname{Exp}(p' \frown v')$이면 $p = p'$이고, $p \in O_i$인 $i$에서 두 점은 모두 $D(O_i, \varepsilon)$에 들므로 $v = v'$이다. 곧 $\operatorname{Exp}$는 $D(O, \varepsilon)$에서 단사이다. 그 역은 열린집합 $\operatorname{Exp}(D(O_i, \varepsilon))$마다 매끄러우므로 매끄럽다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)). 따라서 $\varepsilon$은 $C$의 고른 정규 반지름이다. $\delta < \varepsilon$인 경우는 반지름에 대해 본 것과 같다.

(i) $p \in O$이고 $V = \{v \in T_pM : |v|_g < \varepsilon\}$라 하자. $V \subseteq \mathscr{E}_p$이고 $\exp_p$는 $V$에서 단사이다. $v \in V$, $w \in T_pM$이고 $d_v\exp_p(w) = 0$이면, $t$에서의 값이 $p \frown (v + tw)$인 곡선의 $\operatorname{Exp}$에 의한 상의 $0$에서의 속도가 $0 \frown d_v\exp_p(w) = 0$이므로 $d_{p \frown v}\operatorname{Exp}(0 \frown w) = 0$이고, 미분동형의 미분은 단사이므로 $w = 0$이다. 따라서 $d_v\exp_p$는 차원이 $m$인 두 공간 사이의 동형사상이고, [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)에 의해 $\exp_p$는 $v$ 근방에서 열린 상으로 가는 미분동형이다. 그러므로 $\exp_p(V)$는 열린집합이고 $V$에서의 역은 매끄럽다.

(ii) (i)과 정규 (3)의 (i)에서 앞의 등식이 나온다. $p \frown q$를 $\exp_p^{-1}(q)$로 보내는 사상은 $\operatorname{Exp}$의 역의 뒤쪽 $N$개의 성분이다.

**(2).** (1)의 (i)과 (ii)에 의해 $v = \exp_p^{-1}(q)$가 정해지고, 정규 (2)의 (iii)에서 유일성과 식이, (i)에서 가장 짧다는 것이 나온다. $te_1 \frown p \frown q$를 $p \frown t\exp_p^{-1}(q)$로 보내는 사상은 (1)의 (ii)에 의해 매끄럽고, 그 값은 $D(O, \varepsilon) \subseteq \mathscr{E}$에 든다. 이것에 매끄러운 $\exp$를 합성한다.

**(3).** $\ell = 0$인 경우는 길이 (3)이다. $\ell > 0$이라 하고 $s = s_{g,\gamma} : [a, b] \to [0, \ell]$로 쓰자. $s$는 연속이고 단조증가이며 $s(a) = 0$, $s(b) = \ell$이므로 전사이다. 따라서 $\gamma = \sigma \circ s$인 $\sigma$는 많아야 하나이다.

$\gamma([a, b])$는 콤팩트이므로 (1)에 의해 고른 정규 반지름 $\varepsilon$을 갖는다. $2\ell/n < \varepsilon$인 자연수 $n \ge 2$를 잡고, 길이 (7)의 점 $a = t_0 < t_1 < \cdots < t_n = b$를 잡는다. $\ell_i = i\ell/n$이라 하면 $s(t_i) = \ell_i$이다. $1 \le i \le n - 1$이라 하자. $\gamma_i = \gamma|_{[t_{i-1}, t_{i+1}]}$의 길이는 $2\ell/n$이고, 거리 (4)의 (ii)에 의해 $\gamma_i$는 가장 짧은 곡선이다. $p = \gamma(t_{i-1})$라 하면 $d_g(p, \gamma(t_{i+1})) = 2\ell/n < \varepsilon$이고 $\varepsilon$은 $p$에서의 정규 반지름이므로, $|v|_g = 2\ell/n$이고 $\exp_p(v) = \gamma(t_{i+1})$인 $v$가 있다. 정규 (2)의 (ii)에 의해 단조증가하는 $\rho$가 있어 $[t_{i-1}, t_{i+1}]$에서 $\gamma(t) = \exp_p(\rho(t)v)$이다. $|\gamma'|_g = \rho'|v|_g$가 유한 개의 점을 빼고 성립하므로 적분하면
$$
s(t) - \ell_{i-1} = \rho(t)|v|_g
$$
이다. $w = v/|v|_g$라 하고 $[\ell_{i-1}, \ell_{i+1}]$에서
$$
\sigma_i(x) = \exp_p\bigl((x - \ell_{i-1})w\bigr)
$$
라 하면, $\sigma_i$는 속력이 $1$인 측지선이고 $[t_{i-1}, t_{i+1}]$에서 $\gamma(t) = \sigma_i(s(t))$이다.

$1 \le i \le n - 2$이고 $\ell_i \le x \le \ell_{i+1}$이면 $s(t) = x$인 $t \in [t_i, t_{i+1}]$가 있고 $\sigma_i(x) = \gamma(t) = \sigma_{i+1}(x)$이다. 그러므로 $[\ell_{i-1}, \ell_{i+1}]$에서 $\sigma_i$인 $\sigma : [0, \ell] \to M$이 잘 정해지고 $\gamma = \sigma \circ s$이다. $n \ge 2$이므로 $[0, \ell]$의 모든 점은 $[0, \ell]$에서 열린 구간으로서 어떤 $[\ell_{i-1}, \ell_{i+1}]$에 포함되는 것에 든다. 측지선 (2)의 (ii)에 의해 $\sigma$는 측지선이고 속력은 $1$이다. 그 길이는 $\ell = d_g(\gamma(a), \gamma(b)) = d_g(\sigma(0), \sigma(\ell))$이므로 가장 짧은 측지선이다.

유한 개의 점을 빼고 $|\gamma'|_g$가 일정하면 그 값은 $\ell/(b - a)$이고 $s(t) = \ell(t - a)/(b - a)$이다. 측지선 (5)에 의해 $\gamma = \sigma \circ s$는 측지선이다.

**(4).** (i) $p = \gamma(s_0)$, $v = (s_1 - s_0)\gamma'(s_0)$이라 하자. 측지선 (4)와 (5)에 의해 $0 \le t \le 1$에서 $\gamma(s_0 + t(s_1 - s_0)) = \exp_p(tv)$이고, $|v|_g$는 $\gamma|_{[s_0, s_1]}$의 길이이므로 $\varepsilon$보다 작다. 정규 (2)의 (i)에 의해 $d_g(p, \gamma(s_1)) = |v|_g$이다.

(ii) 한 점 집합 $\{\gamma(t_0)\}$의 고른 정규 반지름 $\varepsilon$과 그것에 맞는 열린집합 $O$를 잡는다. $\gamma$가 연속이고 속력이 일정하므로, $t_0$을 품고 $I$에서 열린 구간 $I_0$을 $\gamma(I_0) \subseteq O$이고 $I_0$의 어느 두 점 사이의 $\gamma$의 길이도 $\varepsilon$보다 작도록 잡을 수 있다. $s_0 < s_1$이 $I_0$의 원소이면 $\gamma(s_0) \in O$이고 $\varepsilon$은 $\gamma(s_0)$에서의 정규 반지름이므로 (i)의 논법이 그대로 성립한다.

**(5).** 이은 곡선은 조각마다 연속미분가능하고 $b$를 빼면 속력이 일정한 양수이므로 (3)에 의해 측지선이다. 특히 $b$에서 미분가능하므로 $\alpha'(b) = \beta'(b)$이다. 측지선 (4)의 (ii)를 이은 곡선과 $t_1 = a$에 쓰면 마지막 식이 나온다.
:::

## 예시와 반례

:::example[구면에서는 한 반지름이 모든 점에 통한다]
$\mathbb{S}^n(r)$의 유도 계량에서 $\pi r$은 모든 점에서의 정규 반지름입니다([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)). $C = \mathbb{S}^n(r)$로 두고 (1)을 쓰면 어떤 고른 정규 반지름이 있다는 것만 알 수 있고, 그 크기는 따로 계산해야 합니다.
:::

:::example[가장 짧은 측지선은 여럿일 수 있다]
단위구면 $\mathbb{S}^2$에서 북극에서 남극으로 가는 경선은 모두 길이가 $\pi$인 측지선입니다. 북극에서 $\pi$가 정규 반지름이므로 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (3)에 의해 남극까지의 거리는 $\pi$ 이상이고, 따라서 경선은 모두 가장 짧은 측지선입니다. 두 점의 거리가 정규 반지름보다 작지 않으므로 (2)와 어긋나지 않습니다.
:::

:::counterexample[콤팩트가 아니면 고른 정규 반지름이 없을 수 있다]
$M = \{te_1 : t > 0\} \subseteq \mathbb{R}^1$에 유도 계량을 주면 $te_1$에서의 정규 반지름은 $t$ 이하입니다. 왼쪽으로 $t$만큼 가면 $M$을 벗어나기 때문입니다. 그러므로 모든 점에서 통하는 양수는 없습니다.
:::

:::counterexample[측지선이라고 늘 가장 짧은 것은 아니다]
단위구면의 적도를 $[0, \tfrac{3}{2}\pi]$ 동안 속력 $1$로 도는 측지선의 길이는 $\tfrac{3}{2}\pi$이지만, 양 끝점은 반대쪽으로 $\tfrac{1}{2}\pi$만 가면 이어집니다. (4)는 짧은 구간에서만 가장 짧다고 말합니다.
:::

## 확인 질문

:::check[평면에서 직각으로 꺾인 길은 (5)로 보아 가장 짧을 수 있는가?]
없습니다. 두 선분을 같은 속력으로 매기면 이은 점에서 속도가 다르므로, (5)에 의해 이은 곡선은 가장 짧은 곡선이 아닙니다. 두 변의 길이가 $1$이면 꺾인 길은 $2$이고 곧은 선분은 $\sqrt{2}$입니다.
:::

:::check[(3)에서 $\gamma$의 속력이 변하면 $\gamma$는 측지선이 아닌가?]
그렇습니다. 측지선의 속력은 일정하므로 이런 $\gamma$는 측지선이 아닙니다. 그래도 (3)은 $\gamma$가 측지선 $\sigma$의 길을 되돌아가지 않고 따라간다는 것을 말해 줍니다.
:::

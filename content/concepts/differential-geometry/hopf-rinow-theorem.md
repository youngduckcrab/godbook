---
title: 호프–리노 정리
title_en: The Hopf–Rinow Theorem
aliases: [호프 리노 정리, 완비 리만 다양체, 측지적 완비, Hopf-Rinow theorem, complete Riemannian manifold, geodesically complete]
kind: theorem
field: differential-geometry
msc: ["53C22", "53C20"]
level: undergrad
summary: 연결인 리만 다양체에서 거리로 완비인 것, 한 점에서 모든 측지선이 끝없이 뻗는 것, 모든 점에서 그런 것, 닫히고 유계인 집합이 모두 콤팩트인 것은 서로 같다. 이때 어느 두 점이든 가장 짧은 측지선으로 이어진다.
requires: [riemannian-distance, exponential-map-of-a-riemannian-manifold, riemannian-geodesic, uniform-normal-radius, complete-metric-space, compact-metric-closed-and-bounded, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, isometry-of-riemannian-manifolds, shortest-curves-in-a-normal-ball, extreme-value-theorem-for-compact-spaces, continuous-image-of-compact, closed-subset-of-compact, cauchy-sequence-in-metric-space, compact-metric-space-is-complete, rn-identifications-and-concatenation, riemannian-geodesic-examples, riemannian-distance-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Completeness and the Hopf–Rinow theorem 소절 (원고 1334–1446행)"
    checked: original
    note: "(1)의 증명은 출처와 같다. 거리 구면에서 도착점에 가장 가까운 점을 잡고, 그쪽으로 뻗는 측지선 위에서 거리가 정확히 줄어드는 시각의 최댓값을 살핀다. 출처는 이은 곡선 위의 새 점이 처음 측지선 위의 어떤 시각의 점이라고만 적는데, 이 항목은 그 시각까지 정한다. (2)에서 완비이면 측지선이 끝없이 뻗는다는 부분은 다르다. 출처는 극한점에서 속도의 극한 방향으로 측지선을 이어 붙이고, 이 항목은 유한한 시각에 끝나는 측지선이 콤팩트 집합을 벗어난다는 것을 쓴다. 출처는 측지선이 모든 시각에서 정의되는 것을 측지적 완비라 부르고, 이 항목은 이 이름을 따로 두지 않는다."
  - ref: bishop-riemannian-geometry
    loc: "8 장 첫머리의 거리공간의 완비화에 관한 설명, p.51; Proposition 8.2, Theorem 8.3, p.52; Theorem 8.4, pp.52–53"
    checked: original
    note: "출처는 국소 콤팩트이고 거리가 곡선의 길이로 정해지는 거리공간에서 같은 정리를 아르첼라–아스콜리 정리로 증명한다. 이 항목은 리만 다양체만 다루고 그 정리를 쓰지 않는다. 한 점에서 뻗는 측지선만 살펴도 된다는 조건 (b)는 출처가 드람의 개선이라고 소개하는 꼴이다. p.51은 평면에서 점을 하나 빼면 완비가 아니게 된다고 적으며, 반례 '점을 뺀 평면'과 같은 대상이다."
  - ref: martelli-geometric-topology
    loc: "1.2.4 Completeness, Theorem 1.2.8, p.18; 2.1.5 Lines, Corollary 2.1.13, p.49"
    checked: original
    note: "Theorem 1.2.8은 증명 없이 적혀 있다. 세 조건과, 완비이면 두 점이 가장 짧은 측지선으로 이어진다는 결론을 적는다. 한 점에서만 살피는 조건 (b)는 적지 않는다. Corollary 2.1.13은 구면, 유클리드 공간, 쌍곡공간의 측지선이 모든 시각에서 정의된다는 것에서 완비를 얻는다. 예시 '유클리드 공간과 구면', '상반평면은 완비이다'와 같은 방법이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
거리 $d_g$와 공 $B_g(p, r)$는 [[riemannian-distance|리만 거리와 그 위상]], 지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$, $\mathscr{E}$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 최대 측지선 $\gamma_{p,v}$와 그 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 가장 짧은 측지선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 것이다. 완비와 유계는 [[complete-metric-space|완비 거리공간]]과 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]], 콤팩트 집합은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다.

**완비.** 거리공간 $(M, d_g)$가 완비이면 리만 다양체 $(M, g)$가 **완비**(complete)라 하고, $g$를 **완비인 계량**이라 한다.

다음이 성립한다.

1. (한 점에서 모든 점으로) $p \in M$이고 $\mathscr{E}_p = T_pM$이라 하자.
   - (i) 모든 $q \in M$에 대하여 $|v|_g = d_g(p, q)$이고 $\exp_p(v) = q$인 $v \in T_pM$이 있다. 이때 $t$에서의 값이 $\exp_p(tv)$인 곡선 $[0, 1] \to M$은 $p$에서 $q$로 가는 가장 짧은 측지선이다.
   - (ii) $r \ge 0$이면 $\{q \in M : d_g(p, q) \le r\} = \exp_p(\{v \in T_pM : |v|_g \le r\})$이고, 이것은 콤팩트 집합이다.
2. (호프–리노 정리) 다음 네 조건은 서로 동치이다.
   - (a) $(M, g)$는 완비이다.
   - (b) $\mathscr{E}_p = T_pM$인 $p \in M$이 있다.
   - (c) 모든 $p \in M$에서 $\mathscr{E}_p = T_pM$이다. 곧 모든 $p \in M$과 $v \in T_pM$에서 $I_{p,v} = \mathbb{R}$이다.
   - (d) $M$의 부분집합이 $M$에서 닫힌집합이고 $d_g$로 유계이면 콤팩트 집합이다.
3. (두 점을 잇는 가장 짧은 측지선) $(M, g)$가 완비이면, 모든 $p, q \in M$에 대하여 $p$에서 $q$로 가는 가장 짧은 측지선 $[0, 1] \to M$이 있다.
4. (등거리이면 함께 완비) $(M', g')$도 공집합이 아니고 연결이며 차원이 자연수인 리만 다양체이고 [[isometry-of-riemannian-manifolds|리만 등거리사상]] $M \to M'$이 있으면, $(M, g)$가 완비인 것은 정확히 $(M', g')$이 완비일 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, let $d_g$ be the Riemannian distance, let $\exp_p$ be the exponential map at $p$ with domain $\mathscr{E}_p$, let $\mathscr{E}$ be the domain of $\exp$, and let $\gamma_{p,v}$ be the maximal geodesic starting at $p$ with velocity $v$, defined on $I_{p,v}$.

**Completeness.** The Riemannian manifold $(M, g)$ is **complete**, and $g$ is a **complete metric**, if the metric space $(M, d_g)$ is complete.

The following hold.

1. (From one point to every point) Let $p \in M$ and suppose $\mathscr{E}_p = T_pM$.
   - (i) For every $q \in M$ there is $v \in T_pM$ with $|v|_g = d_g(p, q)$ and $\exp_p(v) = q$. Then the curve $[0, 1] \to M$ whose value at $t$ is $\exp_p(tv)$ is a shortest geodesic from $p$ to $q$.
   - (ii) If $r \ge 0$, then $\{q \in M : d_g(p, q) \le r\} = \exp_p(\{v \in T_pM : |v|_g \le r\})$, and this set is compact.
2. (The Hopf–Rinow theorem) The following four conditions are equivalent.
   - (a) $(M, g)$ is complete.
   - (b) There is $p \in M$ with $\mathscr{E}_p = T_pM$.
   - (c) $\mathscr{E}_p = T_pM$ for all $p \in M$; that is, $I_{p,v} = \mathbb{R}$ for all $p \in M$ and $v \in T_pM$.
   - (d) Every subset of $M$ that is closed in $M$ and bounded with respect to $d_g$ is compact.
3. (Shortest geodesics between two points) If $(M, g)$ is complete, then for all $p, q \in M$ there is a shortest geodesic $[0, 1] \to M$ from $p$ to $q$.
4. (Isometric manifolds are complete together) Let $(M', g')$ also be a nonempty connected Riemannian manifold of positive dimension. If there is a Riemannian isometry $M \to M'$, then $(M, g)$ is complete if and only if $(M', g')$ is complete.
:::

## 직관

구멍이 뚫린 얼음판을 생각해 봅시다. 구멍 쪽으로 미끄러지면 유한한 시각에 길이 끊깁니다. 또 구멍을 사이에 둔 두 곳을 곧게 이을 수도 없습니다. 완비라는 것은 이런 빠진 곳이 없다는 뜻입니다.

빠진 곳이 없다는 것을 말하는 방법은 여럿입니다. 점점 촘촘히 모이는 점들이 늘 어딘가에 닿는다고 할 수도 있고, 어느 쪽으로 출발해도 끝없이 갈 수 있다고 할 수도 있습니다. 앞의 것은 거리의 말이고 뒤의 것은 측지선의 말입니다. 호프–리노 정리는 둘이 같다고 말합니다. 더구나 한 점에서만 모든 방향으로 끝없이 갈 수 있으면 나머지 점에서도 그렇습니다.

가장 짧은 길은 어떻게 찾을까요? 출발점 둘레에 작은 구면을 그리고, 그 위에서 도착점에 가장 가까운 점을 찾습니다. 그쪽으로 출발해 곧장 갑니다. 이 길이 가는 만큼 정확히 도착점에 가까워진다면 낭비가 없는 길입니다. 어느 순간 그러지 못하게 된다면, 그 자리에서 다시 작은 구면을 그려 낭비 없는 방향을 찾습니다. 그런데 낭비 없이 이은 길은 가장 짧은 길이므로 꺾일 수 없습니다. 결국 새 방향은 가던 방향이고, 멈출 까닭이 없었던 것입니다.

## 증명

:::idea
(1)은 거리 구면 위의 최솟점이 정하는 측지선을 따라가며 남은 거리가 정확히 $r - t$인 시각의 최댓값이 $r$임을 보인다. (2)는 (c), (b), (d), (a), (c)의 차례로 돈다.
:::

:::hint
$p$를 가운데에 둔 작은 거리 구면에서 $d_g(\cdot, q)$가 가장 작은 점을 잡으면, $p$에서 $q$까지의 거리는 두 토막의 거리의 합이다.
:::

:::hint
남은 거리가 더 줄지 않는 시각 $t_0 < r$이 있다면 그 점에서 같은 일을 되풀이한다. 이은 곡선이 가장 짧은 곡선임을 보이면 꺾이지 않는다.
:::

:::hint
(a)에서 (c)로 갈 때, 유한한 시각 $b$에 끝나는 측지선은 $b$로 다가가며 한 점에 모인다. 그 점의 콤팩트인 닫힌 공을 생각한다.
:::

:::proof
"지수 (n)"은 지수 사상, "측지선 (n)"은 리만 측지선, "거리 (n)"은 리만 거리와 그 위상, "고른 (n)"은 콤팩트 집합 위의 고른 정규 반지름, "정규 (n)"은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 번호이다. 거리 (3)의 (i)에 의해 $M$의 위상과 $d_g$의 거리위상은 같으므로, 열린집합, 닫힌집합, 콤팩트, 수렴을 말할 때 둘을 구별하지 않는다.

**낭비 없는 첫걸음.** 먼저 다음을 보인다. $y, q \in M$이고 $s = d_g(y, q) > 0$이며 $\varepsilon$이 $y$에서의 정규 반지름이고 $0 < \delta < \min\{\varepsilon, s\}$이면, $|w|_g = 1$인 $w \in T_yM$이 있어 $x = \exp_y(\delta w)$에서
$$
d_g(x, q) = s - \delta
$$
이다. 정규 (3)의 (ii)에 의해 $\Sigma = \{x \in M : d_g(y, x) = \delta\}$는 공집합이 아닌 콤팩트 집합이다. $x$를 $d_g(x, q)$로 보내는 함수는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $\Sigma$의 어떤 점 $x$에서 최솟값을 갖는다. 거리 (6)의 (ii)에 의해 $s = \delta + d_g(x, q)$이다. 다시 정규 (3)의 (ii)에 의해 $|v|_g = \delta$이고 $\exp_y(v) = x$인 $v$가 있으므로 $w = \delta^{-1}v$로 둔다.

**(1)의 (i).** $r = d_g(p, q)$라 하자. $r = 0$이면 $q = p$이고 $v = 0$으로 둔다. 이때 $\exp_p(tv) = p$인 곡선은 상수 곡선이고 길이가 $0$인 측지선이다(측지선 (2)).

$r > 0$이라 하자. $p$에서의 정규 반지름(정규 (1))보다도 $r$보다도 작은 양수 $\delta$를 잡고 첫걸음을 $y = p$에 쓰면, $|u|_g = 1$이고 $d_g(\exp_p(\delta u), q) = r - \delta$인 $u \in T_pM$이 있다. $\mathscr{E}_p = T_pM$이므로 지수 (2)에 의해 $I_{p,u} = \mathbb{R}$이고 모든 실수 $t$에서 $\gamma_{p,u}(t) = \exp_p(tu)$이다. $\gamma = \gamma_{p,u}$로 쓰자. $\gamma$의 속력은 $1$이다(측지선 (2)의 (i)).
$$
\begin{aligned}
&A = \{t \in [0, r] : \\
&\quad d_g(\gamma(t), q) = r - t\}
\end{aligned}
$$
라 하자. $\delta \in A$이고, $\gamma$와 $d_g$가 연속이므로 $A$는 $[0, r]$의 닫힌 부분집합이다. 따라서 $A$는 콤팩트이고 최댓값 $t_0$을 갖는다. $0 < \delta \le t_0 \le r$이다.

$t_0 < r$이라 가정하자. $y = \gamma(t_0)$이라 하면 $d_g(y, q) = r - t_0 > 0$이다. $y$에서의 정규 반지름보다도 $r - t_0$보다도 작은 양수 $\delta'$을 잡고 첫걸음을 쓰면, $|w|_g = 1$인 $w \in T_yM$이 있어 $x = \exp_y(\delta'w)$에서 $d_g(x, q) = r - t_0 - \delta'$이다. $[t_0, t_0 + \delta']$에서 $\beta(t) = \exp_y((t - t_0)w)$라 하면 $\beta$는 $y$에서 $x$로 가는 속력이 $1$인 측지선이다(지수 (2)와 측지선 (5)). $\gamma|_{[0, t_0]}$과 $\beta$를 이은 곡선은 $p$에서 $x$로 가고 길이가 $t_0 + \delta'$이다. 한편 삼각부등식에서
$$
\begin{aligned}
d_g(p, x) &\ge d_g(p, q) - d_g(x, q) \\
&= t_0 + \delta'
\end{aligned}
$$
이므로 이은 곡선은 가장 짧은 곡선이다. 고른 (5)에 의해 $[t_0, t_0 + \delta']$에서 $\beta(t) = \gamma(t)$이다. 따라서 $\gamma(t_0 + \delta') = x$이고 $d_g(\gamma(t_0 + \delta'), q) = r - (t_0 + \delta')$이며 $t_0 + \delta' < r$이므로, $t_0 + \delta' \in A$이다. 이것은 $t_0$이 최댓값이라는 것에 어긋난다.

그러므로 $t_0 = r$이고 $d_g(\gamma(r), q) = 0$, 곧 $\gamma(r) = q$이다. $v = ru$라 하면 $|v|_g = r$이고 $\exp_p(v) = q$이다. $t$에서의 값이 $\exp_p(tv)$인 $[0, 1] \to M$은 지수 (2)에 의해 측지선 $\gamma_{p,v}$의 제한이고 길이는 $|v|_g = d_g(p, q)$이므로 가장 짧은 측지선이다.

**(1)의 (ii).** $d_g(p, q) \le r$이면 (i)의 $v$가 있으므로 $q$는 오른쪽 집합에 든다. $|v|_g \le r$이면 $t$에서의 값이 $\exp_p(tv)$인 $[0, 1] \to M$의 길이가 $|v|_g$이므로 $d_g(p, \exp_p(v)) \le r$이다. 따라서 두 집합은 같다. 오른쪽 집합은 $\{p \frown v : v \in T_pM,\ |v|_g \le r\}$의 $\exp$에 의한 상이다. 이 집합은 지수 (5)에 의해 콤팩트이고 $\exp$는 연속이므로, 상도 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)).

**(2).** (c)의 두 문장이 같은 뜻임을 먼저 본다. 모든 $v \in T_pM$에서 $I_{p,v} = \mathbb{R}$이면 $1 \in I_{p,v}$이므로 $\mathscr{E}_p = T_pM$이다. 거꾸로 $\mathscr{E}_p = T_pM$이면 모든 실수 $t$에서 $tv \in \mathscr{E}_p$이므로 지수 (2)에 의해 $I_{p,v} = \mathbb{R}$이다.

(c)이면 (b)이다. $M \ne \emptyset$이기 때문이다.

(b)이면 (d)이다. $p$가 (b)의 점이고 $C \subseteq M$이 닫혀 있고 유계라 하자. 거리공간의 유계와 콤팩트의 (1)의 (ii)에 의해 $C \subseteq B_g(p, r)$인 $r > 0$이 있다. $C$는 콤팩트 집합 $\{q \in M : d_g(p, q) \le r\}$((1)의 (ii))의 부분집합인 닫힌집합이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)).

(d)이면 (a)이다. $(x_n)$이 $(M, d_g)$의 코시 수열이라 하자. [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (4)에 의해 유계이므로 $p \in M$과 $r > 0$이 있어 모든 항이 $D = \{q \in M : d_g(p, q) \le r\}$에 든다. $D$는 닫혀 있고 유계이므로 (d)에 의해 콤팩트이다. 따라서 $D$는 완비이고([[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (2)), $(x_n)$은 $D$의 점으로 수렴한다.

(a)이면 (c)이다. $p \in M$, $v \in T_pM$이라 하자. $v = 0$이면 $\gamma_{p,v}$는 상수 곡선이고 $I_{p,v} = \mathbb{R}$이다. $v \ne 0$이라 하고 $\sigma = |v|_g > 0$이라 하자. $I_{p,v}$가 위로 유계라 가정하고 $b = \sup I_{p,v}$라 하자. $I_{p,v}$는 $0$을 품는 열린 구간이므로 $b > 0$이고, $0 \le t < b$인 $t$는 모두 $I_{p,v}$에 들며 $b$ 이상인 수는 들지 않는다. 거리 (4)의 (i)과 측지선 (2)의 (i)에 의해 $0 \le s < t < b$이면
$$
d_g(\gamma_{p,v}(s), \gamma_{p,v}(t)) \le \sigma(t - s)
$$
이다. $s_n = b - b/(2n)$으로 두면 $n$번째 항이 $\gamma_{p,v}(s_n)$인 수열은 코시 수열이고, (a)에 의해 어떤 $x \in M$으로 수렴한다. $0 \le t < b$이면 모든 $n$에서 $d_g(\gamma_{p,v}(t), \gamma_{p,v}(s_n)) \le \sigma|s_n - t|$이므로, $n$을 키우면
$$
d_g(\gamma_{p,v}(t), x) \le \sigma(b - t)
$$
이다. $\varepsilon$을 $x$에서의 정규 반지름이라 하면 정규 (3)의 (ii)에 의해 $C = \{y \in M : d_g(x, y) \le \varepsilon/2\}$는 콤팩트이다. $t \in I_{p,v}$가 $t \ge 0$이고 $\sigma(b - t) \le \varepsilon/2$이면 $\gamma_{p,v}(t) \in C$이다. 그런데 지수 (6)에 의해 $t_1 \in I_{p,v}$가 있어 $t_1 < t$인 모든 $t \in I_{p,v}$에서 $\gamma_{p,v}(t) \notin C$이다. $b$에 충분히 가까운 $t$에서 두 말이 어긋난다. 따라서 $I_{p,v}$는 위로 유계가 아니다. 이것을 $-v$에 쓰면 $I_{p,-v}$도 위로 유계가 아니고, 측지선 (5)의 (i)에 의해 $I_{p,-v} = \{t \in \mathbb{R} : -t \in I_{p,v}\}$이므로 $I_{p,v}$는 아래로도 유계가 아니다. 구간 $I_{p,v}$는 $\mathbb{R}$이다.

**(3).** (2)에 의해 $\mathscr{E}_p = T_pM$이므로 (1)의 (i)을 쓴다.

**(4).** $F : M \to M'$이 리만 등거리사상이면 거리 (5)의 (ii)에 의해 $d_{g'}(F(p), F(q)) = d_g(p, q)$이고 $F$는 전단사이다. 거리를 보존하는 전단사는 완비를 보존한다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (1)의 (v)).
:::

## 예시와 반례

:::example[유클리드 공간과 구면]
$\mathbb{R}^n$의 유도 계량에서 $\exp_p(v) = p + v$는 모든 $v$에서 정의됩니다([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (1)). 따라서 완비이고, (d)는 유클리드 공간의 닫히고 유계인 집합이 콤팩트라는 사실이 됩니다. 구면 $\mathbb{S}^n(r)$에서도 측지선은 모든 시각에서 정의되므로(같은 항목의 (2)의 (i)) 완비입니다. 서로 마주 보는 두 점 $p$, $-p$를 잇는 가장 짧은 측지선은 여럿입니다. (3)은 있다고만 말하고 하나뿐이라고 말하지 않습니다.
:::

:::example[상반평면은 완비이다]
$\mathsf{U}^2$에 $|v|_g = \lVert v \rVert/x_2$인 계량을 주면 모든 측지선이 $\mathbb{R}$에서 정의됩니다(측지선과 지수 사상의 예의 (3)의 (iii)). 그러므로 (c)에 의해 완비입니다. 눈에는 가장자리가 보이지만, 가장자리로 가는 길은 끝이 없을 만큼 깁니다.
:::

:::counterexample[점을 뺀 평면]
$\mathbb{R}^2 - \{0\}$의 유도 계량은 완비가 아닙니다. $p$에서 $0$ 쪽으로 가는 측지선이 유한한 시각에 끝나기 때문입니다(측지선과 지수 사상의 예의 (5)). (3)의 결론도 깨집니다. $(1, 0)$과 $(-1, 0)$ 사이의 거리는 $2$이지만 길이가 $2$인 곡선은 없습니다([[riemannian-distance-examples|리만 거리의 예]]의 (2)).
:::

:::counterexample[완비가 아니어도 가장 짧은 측지선은 있을 수 있다]
$\mathbb{R}^2$의 열린 공 $B(0, 1)$에 유도 계량을 주면 두 점을 잇는 선분이 가장 짧은 측지선입니다(리만 거리의 예의 (1)). 그러나 $0$에서 출발한 속력 $1$의 측지선은 시각 $1$에 끝나므로 완비가 아닙니다. (3)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$M = \{te_1 : t > 0\} \subseteq \mathbb{R}^1$에 유도 계량을 줄 때, 닫혀 있고 유계이지만 콤팩트가 아닌 부분집합은 무엇인가?]
$\{te_1 : 0 < t \le 1\}$이 그렇습니다. $M$에서 닫혀 있고 거리로 유계이지만, $e_1/n$의 수열은 이 집합의 점으로 수렴하는 부분수열을 갖지 않습니다. 정리의 (d)가 깨지므로 이 계량은 완비가 아닙니다.
:::

:::check[조건 (b)를 확인할 때 좋은 점을 하나 고를 수 있다면, 회전해도 변하지 않는 $\mathbb{R}^2$의 계량에서는 어떤 점이 좋은가?]
원점이 좋습니다. 원점에서 뻗는 측지선은 회전으로 서로 옮겨지므로, 한 방향의 측지선이 $\mathbb{R}$ 전체에서 정의되면 모든 방향에서 그렇습니다. 다른 점의 측지선은 살피지 않아도 됩니다.
:::

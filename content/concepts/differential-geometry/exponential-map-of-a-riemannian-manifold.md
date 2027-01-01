---
title: 지수 사상
title_en: The Exponential Map of a Riemannian Manifold
aliases: [리만 다양체의 지수 사상, 리만 지수 사상, exponential map, Riemannian exponential map]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 한 점의 접벡터 v 를 처음 속도로 삼아 시각 1까지 측지선을 따라간 점을 v 의 지수 사상이라 한다. 지수 사상은 접벡터의 집합의 열린 부분집합에서 정의되고 매끄럽다. 원점에서의 미분이 항등사상이어서 원점 근방에서 미분동형이고, 점까지 함께 움직인 사상도 그렇다는 것을 증명한다.
requires: [riemannian-geodesic, riemannian-metric, tangent-bundle-of-a-manifold, smooth-manifold-in-rn, smooth-map-on-a-subset, derivative-of-a-map-between-manifolds, compact-space, riemannian-metric-examples, flow-on-a-manifold, tangent-space-of-a-manifold, tangent-vector-field-on-a-manifold, heine-borel-in-rn]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절 (원고 630–665행)"
    checked: original
    note: "출처는 점 하나를 고정한 지수 사상을 정의하고, 원점 근방에서 정의되고 매끄럽다는 것을 상미분방정식의 정리로 말한 뒤, 원점에서의 미분이 항등사상이라는 것과 작은 공에서 미분동형이라는 것을 증명한다. (3)의 증명이 이것과 같다. 정의역 전체가 열려 있다는 (1)은 접벡터의 집합 위의 흐름으로 증명한다."
  - ref: bishop-riemannian-geometry
    loc: "3.28 The Exponential Map of a Connection, Proposition 3.25, p.22; 3.29 Normal Coordinates, p.22"
    checked: original
    note: "출처는 정의역이 원점에 대하여 별 모양인 열린집합이고 지수 사상이 매끄럽다는 것을 증명 없이 적는다. 3.29절은 원점에서의 접사상을 항등사상으로 볼 수 있다는 것과 역함수 정리로 (3)에 해당하는 말을 한다."
  - ref: martelli-geometric-topology
    loc: "1.2.5 Exponential map, Definition 1.2.9, Theorem 1.2.10, p.18"
    checked: original
    note: "출처는 완비인 경우에 지수 사상을 정의하고, 완비가 아니면 원점을 품는 별 모양의 열린 근방에서 정의된다고 적는다. 원점에서의 미분이 항등사상이라는 것은 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
측지선, 최대 측지선 $\gamma_{p,v}$와 그 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 노름 $|v|_g$는 [[riemannian-metric|리만 계량]]의 것이고, 접벡터의 집합 $TM$은 [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]], 곱 $M \frown M$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]], 콤팩트 집합은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $g$는 $M$ 위의 리만 계량이다.

**지수 사상.**
$$
\begin{aligned}
&\mathscr{E} = \{p \frown v \in TM : \\
&\quad 1 \in I_{p,v}\}
\end{aligned}
$$
라 하고, $p \frown v \in \mathscr{E}$에서 $\exp(p \frown v) = \gamma_{p,v}(1)$로 정한 $\exp : \mathscr{E} \to M$을 $(M, g)$의 **지수 사상**(exponential map)이라 한다. $p \in M$마다
$$
\begin{aligned}
&\mathscr{E}_p = \{v \in T_pM : p \frown v \in \mathscr{E}\}, \\
&\exp_p(v) = \exp(p \frown v)
\end{aligned}
$$
로 $\exp_p : \mathscr{E}_p \to M$을 정하고 $p$에서의 지수 사상이라 한다. 또 $\operatorname{Exp}(p \frown v) = p \frown \exp_p(v)$로 $\operatorname{Exp} : \mathscr{E} \to M \frown M$을 정한다. $T_pM$은 [[riemannian-metric-examples|리만 계량의 예]]의 (7)에 의해 $m$차원 다양체이고 모든 점에서의 접공간이 $T_pM$이다.

다음이 성립한다. 아래에서 $p \in M$이고 $v \in T_pM$이다.

1. (정의역과 매끄러움) $\mathscr{E}$는 $TM$에서 열린집합이고 $\exp$와 $\operatorname{Exp}$는 매끄럽다. 모든 $p \in M$에서 $p \frown 0 \in \mathscr{E}$이고 $\exp_p(0) = p$이다.
2. (한 점에서) 실수 $t$에 대하여 $tv \in \mathscr{E}_p$인 것은 정확히 $t \in I_{p,v}$일 때이고, 이때 $\exp_p(tv) = \gamma_{p,v}(t)$이다. $\mathscr{E}_p$는 $T_pM$에서 열린집합이고 $0 \in \mathscr{E}_p$이며, $v \in \mathscr{E}_p$이고 $0 \le t \le 1$이면 $tv \in \mathscr{E}_p$이다. $\exp_p$는 매끄럽고 모든 $t \in I_{p,v}$에서 $d_{tv}\exp_p(v) = \gamma_{p,v}'(t)$이다.
3. (원점에서의 미분) $d_0\exp_p : T_pM \to T_pM$은 항등사상이다. 따라서 $0$을 품고 $T_pM$에서 열린집합인 $V \subseteq \mathscr{E}_p$가 있어, $\exp_p(V)$는 $M$에서 열린집합이고 $\exp_p$는 $V$에서 $\exp_p(V)$로 가는 매끄러운 미분동형이다.
4. (점과 함께 움직이기) $T_{p \frown 0}(TM) = \{v \frown w : v, w \in T_pM\}$이고
   $$
   \begin{aligned}
   &d_{p \frown 0}\operatorname{Exp}(v \frown w) \\
   &\quad = v \frown (v + w)
   \end{aligned}
   $$
   이다. $p \frown 0$을 품고 $TM$에서 열린집합인 $\mathscr{W} \subseteq \mathscr{E}$가 있어, $\operatorname{Exp}(\mathscr{W})$는 $M \frown M$에서 열린집합이고 $\operatorname{Exp}$는 $\mathscr{W}$에서 $\operatorname{Exp}(\mathscr{W})$로 가는 매끄러운 미분동형이다.
5. (콤팩트 집합 위의 접벡터) $C \subseteq M$이 콤팩트 집합이고 $r \ge 0$이 실수이면
   $$
   \begin{aligned}
   &\{p \frown v \in TM : \\
   &\quad p \in C,\ |v|_g \le r\}, \\
   &\{p \frown v \in TM : \\
   &\quad p \in C,\ |v|_g = r\}
   \end{aligned}
   $$
   은 콤팩트 집합이다.
6. (유한한 시각에 끝나는 측지선) $C \subseteq M$이 콤팩트 집합이라 하자. $I_{p,v}$가 위로 유계이면 $t_1 \in I_{p,v}$가 있어 $t_1 < t$인 모든 $t \in I_{p,v}$에서 $\gamma_{p,v}(t) \notin C$이다. $I_{p,v}$가 아래로 유계이면 $t_1 \in I_{p,v}$가 있어 $t < t_1$인 모든 $t \in I_{p,v}$에서 $\gamma_{p,v}(t) \notin C$이다. 특히 $M$이 콤팩트이면 모든 $I_{p,v}$가 $\mathbb{R}$이고 $\mathscr{E} = TM$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$.

Let $\mathscr{E} = \{p \frown v \in TM : 1 \in I_{p,v}\}$. The map $\exp : \mathscr{E} \to M$, $\exp(p \frown v) = \gamma_{p,v}(1)$, is the **exponential map** of $(M, g)$. For $p \in M$ let $\mathscr{E}_p = \{v \in T_pM : p \frown v \in \mathscr{E}\}$, and let $\exp_p : \mathscr{E}_p \to M$, $\exp_p(v) = \exp(p \frown v)$, be the exponential map at $p$. Define $\operatorname{Exp} : \mathscr{E} \to M \frown M$ by $\operatorname{Exp}(p \frown v) = p \frown \exp_p(v)$. The space $T_pM$ is a manifold of dimension $m$ whose tangent space at every point is $T_pM$.

Let $p \in M$ and $v \in T_pM$.

1. (Domain and smoothness) $\mathscr{E}$ is open in $TM$, and $\exp$ and $\operatorname{Exp}$ are smooth. For all $p \in M$ we have $p \frown 0 \in \mathscr{E}$ and $\exp_p(0) = p$.
2. (At one point) For real $t$, $tv \in \mathscr{E}_p$ if and only if $t \in I_{p,v}$, and then $\exp_p(tv) = \gamma_{p,v}(t)$. $\mathscr{E}_p$ is open in $T_pM$, contains $0$, and contains $tv$ whenever $v \in \mathscr{E}_p$ and $0 \le t \le 1$. $\exp_p$ is smooth, and $d_{tv}\exp_p(v) = \gamma_{p,v}'(t)$ for all $t \in I_{p,v}$.
3. (Derivative at the origin) $d_0\exp_p : T_pM \to T_pM$ is the identity. Hence there is an open $V \subseteq \mathscr{E}_p$ in $T_pM$ containing $0$ such that $\exp_p(V)$ is open in $M$ and $\exp_p : V \to \exp_p(V)$ is a smooth diffeomorphism.
4. (Moving the base point) $T_{p \frown 0}(TM) = \{v \frown w : v, w \in T_pM\}$ and $d_{p \frown 0}\operatorname{Exp}(v \frown w) = v \frown (v + w)$. There is an open $\mathscr{W} \subseteq \mathscr{E}$ in $TM$ containing $p \frown 0$ such that $\operatorname{Exp}(\mathscr{W})$ is open in $M \frown M$ and $\operatorname{Exp} : \mathscr{W} \to \operatorname{Exp}(\mathscr{W})$ is a smooth diffeomorphism.
5. (Tangent vectors over a compact set) If $C \subseteq M$ is compact and $r \ge 0$ is real, then $\{p \frown v \in TM : p \in C,\ |v|_g \le r\}$ and $\{p \frown v \in TM : p \in C,\ |v|_g = r\}$ are compact.
6. (Geodesics ending in finite time) Let $C \subseteq M$ be compact. If $I_{p,v}$ is bounded above, there is $t_1 \in I_{p,v}$ with $\gamma_{p,v}(t) \notin C$ for all $t \in I_{p,v}$ with $t_1 < t$. If $I_{p,v}$ is bounded below, there is $t_1 \in I_{p,v}$ with $\gamma_{p,v}(t) \notin C$ for all $t \in I_{p,v}$ with $t < t_1$. In particular, if $M$ is compact, then all $I_{p,v}$ are $\mathbb{R}$ and $\mathscr{E} = TM$.
:::

## 직관

여러분이 서 있는 점 $p$에 평평한 지도를 한 장 펼쳐 놓았다고 합시다. 지도의 가운데가 지금 있는 곳입니다. 지도에서 화살표 $v$를 하나 고르고, 그 방향으로 그 빠르기로 출발해 측지선을 따라 한 시간 동안 갑니다. 도착한 곳이 $\exp_p(v)$입니다. 지도 위의 곧은 반직선은 실제 땅의 측지선이 됩니다((2)).

가운데 가까이에서는 지도가 실제 땅과 거의 같습니다. 아주 조금만 가면 $p$에서 출발해 $v$만큼 움직인 것과 구별하기 어렵기 때문입니다. (3)은 이것을 미분의 말로 적은 것입니다. 그래서 가운데 가까이에서는 땅의 점마다 지도의 점이 하나씩 대응합니다. 멀리 가면 사정이 다릅니다. 지구에서는 북극에서 어느 쪽으로 출발해도 반 바퀴를 돌면 모두 남극에 닿으므로, 지도의 수많은 점이 땅의 한 점이 됩니다.

지도를 펼치는 곳 $p$도 조금씩 움직일 수 있습니다. 출발점과 도착점을 함께 적은 사상 $\operatorname{Exp}$를 생각하는 까닭이 이것입니다. (4)는 $p$에 가까운 두 점을 아무렇게나 잡아도 한 점에서 다른 점으로 가는 짧은 화살표가 하나 정해지고, 그 화살표가 두 점에 따라 매끄럽게 변한다는 뜻입니다.

측지선이 유한한 시각에 끝난다면 그 전에 어떤 콤팩트 집합이든 벗어나야 합니다. 속력이 일정하므로 측지선이 콤팩트 집합 안에 있는 동안은 위치와 속도도 콤팩트 집합 안에 있고, 그러면 더 갈 수 있습니다((6)).

## 증명

:::idea
$\exp$는 측지선 벡터장의 시각 $1$의 사상에 사영을 합성한 것이므로 정의역과 매끄러움은 흐름의 정리에서 나온다. 미분은 곡선 둘을 넣어 계산한다. 미분이 동형사상이면 역함수 정리를 쓴다. (6)은 (5)의 콤팩트 집합에 흐름의 정리를 쓴다.
:::

:::hint
$tv$에서 출발한 측지선을 $v$에서 출발한 측지선으로 적어 보라.
:::

:::hint
(4)에서는 점만 움직이는 곡선과 벡터만 움직이는 곡선을 따로 생각한다.
:::

:::proof
"측지선 (n)"은 리만 측지선, "접벡터 (n)"은 접벡터의 집합은 다양체이다, "흐름 (n)"은 [[flow-on-a-manifold|접벡터장의 적분곡선과 흐름]], "미분 (n)"은 다양체 사이의 사상의 미분의 번호이다. $\mathscr{S}$는 $g$의 측지선 벡터장이다.

**(1).** 측지선 (4)에 의해 $p \frown v$에서 출발한 $\mathscr{S}$의 최대 적분곡선은 $I_{p,v}$에서 정의되고 그 값에 사영 $\pi$를 쓰면 $\gamma_{p,v}(t)$이다. 따라서 $\mathscr{E}$는 흐름 (6)에서 $t = 1$로 둔 집합이고 $TM$에서 열린집합이며, $\exp$는 시각 $1$의 사상과 $\pi$의 합성이므로 매끄럽다(접벡터 (2)). $\operatorname{Exp} = \pi \frown \exp$도 매끄럽다. $I_{p,0} = \mathbb{R}$이고 $\gamma_{p,0}$의 값은 늘 $p$이다(측지선 (5)의 (i)).

**(2).** 측지선 (5)의 (i)에 의해 $1 \in I_{p,tv}$인 것은 정확히 $t \in I_{p,v}$일 때이고 $\gamma_{p,tv}(1) = \gamma_{p,v}(t)$이다. $v$를 $p \frown v$로 보내는 사상 $T_pM \to TM$은 매끄러우므로 $\mathscr{E}_p$는 $T_pM$에서 열린집합이고 $\exp_p$는 매끄럽다. $v \in \mathscr{E}_p$이면 구간 $I_{p,v}$가 $0$과 $1$을 품으므로 $[0, 1]$을 포함하고, $0 \le t \le 1$이면 $tv \in \mathscr{E}_p$이다. $\mathscr{E}_p$의 점에서의 접공간은 $T_pM$이고([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)), $\exp_p(tv) = \gamma_{p,v}(t)$를 $t$로 미분하면 마지막 식이다.

**(3).** (2)의 마지막 식에서 $t = 0$으로 두면 $d_0\exp_p(v) = \gamma_{p,v}'(0) = v$이다. 나머지는 역함수 정리(미분 (5))이다.

**(4).** $p$를 지나는 $M$ 안의 매끄러운 곡선 $\beta$가 $\beta'(0) = v$라 하자. $t$에서의 값이 $\beta(t) \frown 0$인 $TM$ 안의 곡선의 $0$에서의 속도는 $v \frown 0$이다. $w \in T_pM$이면 $t$에서의 값이 $p \frown tw$인 곡선의 $0$에서의 속도는 $0 \frown w$이다. 접공간은 부분공간이므로 $T_{p \frown 0}(TM)$은 모든 $v \frown w = v \frown 0 + 0 \frown w$를 원소로 갖는다. 이런 벡터 전체는 차원이 $2m$인 부분공간이고 $\dim TM = 2m$이므로(접벡터 (1)) 둘은 같다.

첫째 곡선은 $\operatorname{Exp}$에 의해 $\beta(t) \frown \beta(t)$로, 둘째 곡선은 $|t|$가 작을 때 $p \frown \exp_p(tw)$로 간다. $0$에서 미분하면 각각 $v \frown v$와 $0 \frown w$이다((3)). 더하면 진술의 식이다. $v \frown (v + w) = 0$이면 $v = w = 0$이므로 이 미분은 단사이고, $M \frown M$의 $p \frown p$에서의 접공간의 차원도 $2m$이므로 동형사상이다. 미분 (5)를 쓰면 된다.

**(5).** 첫째 집합을 $D$라 하자. 리만 계량의 (4)의 (i)에 의해 $c > 0$이 있어 모든 $p \in C$와 $v \in T_pM$에서 $c\lVert v \rVert \le |v|_g$이다. 그러므로 $p \frown v \in D$이면 $\lVert v \rVert \le r/c$이고, $C$가 유계이므로 $D$는 $\mathbb{R}^{2N}$에서 유계이다. $e_1, \dots, e_N$이 $\mathbb{R}^N$의 표준기저이고 $x \in C$, $y \in \mathbb{R}^N$이면
$$
\operatorname{proj}_{T_xM}y = \sum_{j=1}^{N} y_j\operatorname{proj}_{T_xM}e_j
$$
이고, 오른쪽의 벡터들은 $x$에 대하여 매끄럽다([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)). 따라서 이것은 $C \frown \mathbb{R}^N$에서 $x \frown y$의 연속함수이다. 리만 계량의 (3)의 (i)의 행렬 $\hat{G}$를 쓰면 $\langle \hat{G}(x)y, y \rangle$도 그렇다. $D$는 $C \frown \mathbb{R}^N$의 점 $x \frown y$ 가운데 $\operatorname{proj}_{T_xM}y = y$이고 $\langle \hat{G}(x)y, y \rangle \le r^2$인 것 전체이므로 $C \frown \mathbb{R}^N$에서 닫힌집합이다. $C$는 $\mathbb{R}^N$에서 닫힌집합이므로 $C \frown \mathbb{R}^N$과 $D$는 $\mathbb{R}^{2N}$에서 닫힌집합이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $D$는 콤팩트 집합이다. 부등식을 등식 $\langle \hat{G}(x)y, y \rangle = r^2$으로 바꾸면 둘째 집합도 같은 논법으로 콤팩트 집합이다.

**(6).** $|v|_g = r$라 하고 (5)의 첫째 집합을 $D$라 하자. 측지선의 속력은 일정하므로(측지선 (2)의 (i)) $t \in I_{p,v}$에서 $|\gamma_{p,v}'(t)|_g = r$이다. 따라서 $\gamma_{p,v}(t) \in C$인 것은 정확히 $\gamma_{p,v}(t) \frown \gamma_{p,v}'(t) \in D$일 때이다. $p \frown v$에서 출발한 $\mathscr{S}$의 최대 적분곡선과 콤팩트 집합 $D$에 흐름 (7)을 쓰면 앞의 두 주장을 얻는다. $M$이 콤팩트이면 $C = M$으로 둔다. $I_{p,v}$가 위로 유계이면 열린집합인 구간 $I_{p,v}$에는 최댓값이 없으므로 $t_1$보다 큰 $t \in I_{p,v}$가 있고, $\gamma_{p,v}(t) \notin M$이 되어 모순이다. 아래쪽도 같다. 그러므로 $I_{p,v} = \mathbb{R}$이다.
:::

## 예시와 반례

:::example[유클리드 공간]
$\mathbb{R}^n$에 유도 계량을 주면 측지선은 $p + tv$이므로 $\exp_p(v) = p + v$이고 $\operatorname{Exp}(p \frown v) = p \frown (p + v)$입니다. 이 경우 $\operatorname{Exp}$는 $\mathbb{R}^{2n}$ 전체에서 가역인 선형사상이고, 그 역은 $p \frown q$를 $p \frown (q - p)$로 보냅니다. 일반적인 다양체에서 (4)의 역사상은 "$q - p$"의 구실을 하는 접벡터를 줍니다.
:::

:::example[양수의 곱셈]
$M = \{x \in \mathbb{R}^1 : x_1 > 0\}$에 $g_x(v, w) = x_1^{-2}v_1w_1$을 줍시다. $b > 0$이고 $a$가 실수일 때 $\gamma(t) = b\exp(at/b)\,e_1$의 속력은 $|a|/b$로 일정합니다. $g_{11} = x_1^{-2}$이므로 하나뿐인 크리스토펠 기호는 $-1/x_1$입니다. 그래서 측지선의 방정식은 $c_1'' = (c_1')^2/c_1$이고, $\gamma$는 이것을 만족합니다. 따라서 $\exp_{be_1}(ae_1) = b\exp(a/b)\,e_1$입니다. $b = 1$이면 실수의 지수함수가 나옵니다. 정의역은 접공간 $\mathbb{R}^1$ 전체입니다.
:::

:::counterexample[정의역이 접공간 전체가 아닐 수 있다]
열린구간 $M = \{te_1 : 0 < t < 1\} \subseteq \mathbb{R}^1$에 유도 계량을 주면 $p = \tfrac{1}{2}e_1$에서 $\mathscr{E}_p = \{ae_1 : |a| < \tfrac{1}{2}\}$입니다. 더 빠르게 출발하면 시각 $1$이 되기 전에 $M$을 벗어납니다.
:::

:::counterexample[모든 점에서 정의되어도 단사가 아닐 수 있다]
단위원 $\mathbb{S}^1$에 유도 계량을 주면 $p = (1, 0)$에서 $\exp_p((0, a)) = (\cos a, \sin a)$입니다. 정의역은 $T_pM$ 전체이고 미분은 어디에서나 단사이지만, $a$와 $a + 2\pi$의 값이 같습니다. (3)의 $V$를 $T_pM$ 전체로 잡을 수는 없습니다.
:::

## 확인 질문

:::check[$\exp_p(v) = \exp_p(w)$이면 $\gamma_{p,v}$와 $\gamma_{p,w}$는 같은 측지선인가?]
그렇지 않습니다. 두 측지선이 시각 $1$에 같은 점에 있다는 뜻일 뿐입니다. 위의 단위원에서 $v = (0, \pi)$, $w = (0, -\pi)$이면 둘 다 $(-1, 0)$에 닿지만 서로 반대쪽으로 돕니다.
:::

:::check[$M$이 콤팩트가 아니면 끝나는 측지선이 반드시 있는가?]
아닙니다. $\mathbb{R}^n$은 콤팩트가 아니지만 모든 $I_{p,v}$가 $\mathbb{R}$입니다. (6)의 마지막 주장은 한쪽 방향만 말합니다.
:::

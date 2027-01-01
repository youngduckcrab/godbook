---
title: 지수 사상의 미분과 야코비 장
title_en: The Derivative of the Exponential Map and Jacobi Fields
aliases: [지수 사상의 미분, 지수 사상의 임계점, derivative of the exponential map, critical points of the exponential map]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 지수 사상의 미분은 출발점에서 0이 되는 야코비 장의 값이다. 따라서 지수 사상의 미분이 단사가 아닌 것은 정확히 측지선의 양 끝에서 0이 되는 0이 아닌 야코비 장이 있을 때이다. 국소 등거리사상은 야코비 장을 야코비 장으로 옮긴다.
requires: [riemannian-geodesic, exponential-map-of-a-riemannian-manifold, jacobi-field, isometry-of-riemannian-manifolds, smooth-manifold-in-rn, riemannian-metric, kernel-and-range, isomorphism, covariant-derivative-along-a-map, injective-iff-surjective-equal-dimension, riemann-curvature-tensor, riemannian-geodesic-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Jacobi fields 소절의 따름정리 (원고 1042–1080행); Conjugate points 소소절의 명제와 구면의 예 (원고 1742–1778행, 1785–1825행)"
    checked: original
    note: "(1)이 따름정리이고 증명의 측지선의 족도 같다. (2)의 한 방향은 켤레점이 지수 사상의 특이값이라는 명제의 증명에 있다. 이 항목은 지수 사상이 접공간 전체에서 정의된다고 가정하지 않고 정의역을 밝혀 적으며, (2)를 두 벡터공간 사이의 동형사상으로 적는다. 예시 '구면의 남극'의 야코비 장은 출처의 구면의 예와 같다."
  - ref: bishop-riemannian-geometry
    loc: "7. Conjugate Points, p.44"
    checked: original
    note: "켤레점을 야코비 장으로 정의한 뒤, 지수 사상의 미분이 0으로 보내는 벡터에서 양 끝에서 0인 야코비 장을 만드는 설명이 있다. (2)의 다른 방향이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
최대 측지선 $\gamma_{p,v}$와 그 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 야코비 장과 벡터공간 $\mathcal{J}(\gamma)$는 [[jacobi-field|야코비 장]], 국소 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $p \in M$, $v \in T_pM$이고 $\gamma = \gamma_{p,v}$이다. $v = 0$이어도 된다. $t \in I_{p,v}$이면 $tv \in \mathscr{E}_p$이고, 미분 $d_{tv}\exp_p$는 $T_pM$에서 $T_{\gamma(t)}M$으로 가는 선형사상이다.

다음이 성립한다.

1. (출발점에서 $0$인 야코비 장) $w \in T_pM$이면 $t \in I_{p,v}$에서의 값이
   $$
   J(t) = d_{tv}\exp_p(tw)
   $$
   인 벡터장은 $J(0) = 0$이고 $\nabla_tJ(0) = w$인 $\gamma$를 따른 야코비 장이다. 거꾸로 $J(0) = 0$인 모든 $J \in \mathcal{J}(\gamma)$는 $w = \nabla_tJ(0)$으로 이렇게 쓰인다. $t \ne 0$이면 $d_{tv}\exp_p(w) = t^{-1}J(t)$이다.
2. (핵) $t_1 \in I_{p,v}$이고 $t_1 \ne 0$이라 하자. $w$를 (1)의 $J$로 보내는 함수는 $d_{t_1v}\exp_p$의 [[kernel-and-range|핵]]에서
   $$
   \begin{aligned}
   &\{J \in \mathcal{J}(\gamma) : \\
   &\quad J(0) = 0,\ J(t_1) = 0\}
   \end{aligned}
   $$
   으로 가는 [[isomorphism|동형사상]]이다. 따라서 다음 셋은 서로 같다.
   - (가) $d_{t_1v}\exp_p$는 단사가 아니다.
   - (나) $d_{t_1v}\exp_p$는 동형사상이 아니다.
   - (다) $J(0) = 0$이고 $J(t_1) = 0$이며 $0$이 아닌 $J \in \mathcal{J}(\gamma)$가 있다.
3. (국소 등거리사상) $(M', g')$도 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 국소 등거리사상이라 하자. $I$가 점이 둘 이상인 구간이고 $\sigma : I \to M$이 측지선이면, $J \in \mathcal{J}(\sigma)$를 $t$에서의 값이 $d_{\sigma(t)}F(J(t))$인 $dF\,J$로 보내는 함수는 $\mathcal{J}(\sigma)$에서 $\mathcal{J}(F \circ \sigma)$로 가는 동형사상이다. 모든 $t \in I$에서 $|dF\,J(t)|_{g'} = |J(t)|_g$이고, $\nabla'$이 $g'$의 레비치비타 접속이면 $\nabla'_t(dF\,J) = dF(\nabla_tJ)$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$. Let $p \in M$, $v \in T_pM$ and $\gamma = \gamma_{p,v}$; the case $v = 0$ is allowed. For $t \in I_{p,v}$ we have $tv \in \mathscr{E}_p$, and $d_{tv}\exp_p$ is a linear map from $T_pM$ to $T_{\gamma(t)}M$.

1. (Jacobi fields vanishing at the starting point) For $w \in T_pM$ the field $J(t) = d_{tv}\exp_p(tw)$, $t \in I_{p,v}$, is the Jacobi field along $\gamma$ with $J(0) = 0$ and $\nabla_tJ(0) = w$. Conversely, every $J \in \mathcal{J}(\gamma)$ with $J(0) = 0$ is of this form with $w = \nabla_tJ(0)$. If $t \ne 0$, then $d_{tv}\exp_p(w) = t^{-1}J(t)$.
2. (The kernel) Let $t_1 \in I_{p,v}$ and $t_1 \ne 0$. Sending $w$ to the field $J$ of (1) is an isomorphism from the kernel of $d_{t_1v}\exp_p$ onto $\{J \in \mathcal{J}(\gamma) : J(0) = 0, J(t_1) = 0\}$. Hence the following three are equivalent.
   - (a) $d_{t_1v}\exp_p$ is not injective.
   - (b) $d_{t_1v}\exp_p$ is not an isomorphism.
   - (c) There is a nonzero $J \in \mathcal{J}(\gamma)$ with $J(0) = 0$ and $J(t_1) = 0$.
3. (Local isometries) Let $(M', g')$ also be a Riemannian manifold of dimension $m$ and $F : M \to M'$ a local isometry. If $I$ is an interval with more than one point and $\sigma : I \to M$ is a geodesic, then sending $J \in \mathcal{J}(\sigma)$ to the field $dF\,J$ with value $d_{\sigma(t)}F(J(t))$ at $t$ is an isomorphism from $\mathcal{J}(\sigma)$ onto $\mathcal{J}(F \circ \sigma)$. For all $t \in I$ we have $|dF\,J(t)|_{g'} = |J(t)|_g$, and if $\nabla'$ is the Levi-Civita connection of $g'$, then $\nabla'_t(dF\,J) = dF(\nabla_tJ)$.
:::

## 직관

지수 사상은 접공간이라는 평평한 지도를 실제 땅에 옮기는 일입니다. 지도의 가운데에서 $v$ 방향으로 뻗는 반직선을 조금 돌리면 이웃한 반직선이 됩니다. 지도에서 두 반직선의 간격은 거리 $t$에 비례해 $tw$로 벌어집니다. 실제 땅에서는 두 측지선의 간격이 야코비 장 $J(t)$입니다. 지수 사상의 미분은 지도의 간격을 땅의 간격으로 바꾸는 규칙이므로 $tw$를 $J(t)$로 보냅니다. (1)은 이 말을 그대로 적은 것입니다.

그래서 지도가 접히는 자리를 야코비 장으로 찾을 수 있습니다. 이웃한 두 측지선의 간격이 일차 어림에서 다시 $0$이 되면, 지도의 서로 다른 두 벡터가 땅에서는 같은 벡터로 눌립니다. 이때 지수 사상의 미분은 단사가 아니게 됩니다((2)). 구면의 남극이 그런 곳입니다. 북극에서 그린 지도에서 반지름이 $\pi$인 원은 모두 남극 한 점으로 눌립니다.

## 증명

:::idea
$f(t, s) = \exp_p(t(v + sw))$는 측지선의 족이고, $s$로 미분하면 연쇄법칙으로 $d_{tv}\exp_p(tw)$가 나온다. 나머지는 야코비 장이 처음 값으로 정해진다는 것이다.
:::

:::hint
$f(0, s)$와 $\partial_tf(0, s)$는 무엇인가? 둘 다 $p$에서의 벡터로 볼 수 있다.
:::

:::proof
"공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], "지수 (n)"은 지수 사상의 번호이다.

**(1).** $(t, s)$를 $t(v + sw)$로 보내는 사상은 연속이고 $\mathscr{E}_p$는 $T_pM$에서 열린집합이므로(지수 (2))
$$
\begin{aligned}
&Q = \{(t, s) \in \mathbb{R}^2 : \\
&\quad t(v + sw) \in \mathscr{E}_p\}
\end{aligned}
$$
는 열린집합이고, $f(t, s) = \exp_p(t(v + sw))$로 정한 $f : Q \to M$은 매끄럽다. 지수 (2)에 의해 $(t, s) \in Q$인 것은 정확히 $t \in I_{p,v+sw}$일 때이고 $f(t, s) = \gamma_{p,v+sw}(t)$이다. 따라서 $Q$에서 $\nabla_t\partial_tf = 0$이고, $t \in I_{p,v}$이면 $(t, 0) \in Q$이며 $f(t, 0) = \gamma(t)$이다. 야코비 장의 (4)에 의해 $J(t) = \partial_sf(t, 0)$은 야코비 장이고, 연쇄법칙에 의해 $J(t) = d_{tv}\exp_p(tw)$이다.

$J(0) = d_0\exp_p(0) = 0$이다. 모든 실수 $s$에서 $f(0, s) = p$이고 $\partial_tf(0, s) = v + sw$이다. 공변미분 (4)와 (5)에 의해 $\nabla_tJ(0) = (\nabla_s\partial_tf)(0, 0)$은 상수 곡선 $p$를 따른 벡터장 $v + sw$의 $s = 0$에서의 공변미분이고, 야코비 장의 (2)의 (iv)에 의해 $w$이다.

거꾸로 $J \in \mathcal{J}(\gamma)$이고 $J(0) = 0$이면 $w = \nabla_tJ(0)$으로 만든 야코비 장이 $0$에서 $J$와 값과 공변미분이 같으므로 $J$와 같다(야코비 장의 (1)의 (i)). 마지막 식은 미분의 선형성이다.

**(2).** (1)에 의해 $w$를 $J$로 보내는 함수는 $T_pM$에서 $\{J \in \mathcal{J}(\gamma) : J(0) = 0\}$으로 가는 전단사이고, $J(t) = d_{tv}\exp_p(tw)$가 $w$에 대하여 선형이므로 선형이다. $J(t_1) = t_1d_{t_1v}\exp_p(w)$이고 $t_1 \ne 0$이므로 $J(t_1) = 0$인 것은 정확히 $w$가 $d_{t_1v}\exp_p$의 핵에 들 때이다. 따라서 (가)와 (다)가 같다. $T_pM$과 $T_{\gamma(t_1)}M$의 차원은 모두 $m$이므로 (가)와 (나)도 같다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]).

**(3).** $F \circ \sigma$는 측지선이다(리만 측지선의 (6)). 공변미분 (6)에 의해 $\nabla'_t(dF\,J) = dF(\nabla_tJ)$이고, 한 번 더 쓰면 $\nabla'_t\nabla'_t(dF\,J) = dF(\nabla_t\nabla_tJ)$이다. $R'$이 $g'$의 리만 곡률이면 $(F \circ \sigma)' = dF(\sigma')$이고 [[riemann-curvature-tensor|리만 곡률]]의 (4)의 (iii)에 의해
$$
\begin{aligned}
&R'(dF\,J, (F \circ \sigma)')(F \circ \sigma)' \\
&\quad = dF\bigl(R(J, \sigma')\sigma'\bigr)
\end{aligned}
$$
이므로 $dF\,J$는 야코비 장이다. 크기가 같은 것은 $F$가 계량을 보존하기 때문이다. 따라서 $J$를 $dF\,J$로 보내는 선형사상은 단사이고, 두 공간의 차원이 모두 $2m$이므로(야코비 장의 (1)의 (ii)) 동형사상이다.
:::

## 예시와 반례

:::example[평평한 공간]
$\mathbb{R}^n$의 유도 계량에서 $\exp_p(v) = p + v$이므로 $d_{tv}\exp_p$는 항등사상이고 (1)의 야코비 장은 $J(t) = tw$입니다. 이것은 $t \ne 0$에서 $0$이 되지 않으므로($w \ne 0$일 때) 지수 사상의 미분은 모든 점에서 동형사상입니다.
:::

:::example[구면의 남극]
단위구면 $\mathbb{S}^2$에서 $p = e_3$, $v = e_1$, $w = e_2$라 합시다. $\gamma(t) = (\sin t, 0, \cos t)$이고 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 식을 미분하면 $d_{tv}\exp_p(w) = t^{-1}\sin t\,e_2$($t \ne 0$)입니다. 따라서 $J(t) = \sin t\,e_2$입니다. $J(\pi) = 0$이므로 (2)에 의해 $d_{\pi e_1}\exp_p$는 단사가 아니고, 핵은 $e_2$가 생성하는 직선입니다.
:::

:::example[정의역이 전체가 아닐 때]
$\mathbb{R}^2 - \{0\}$의 유도 계량에서 $p = e_1$, $v = -e_1$이면 $I_{p,v} = \{t \in \mathbb{R} : t < 1\}$입니다(측지선과 지수 사상의 예의 (5)). 야코비 장 $J(t) = tw$도 $t < 1$에서만 정해집니다. 가정에서 $t \in I_{p,v}$라고 적은 것은 이런 경우에도 정리를 쓰기 위해서입니다.
:::

:::counterexample[출발점이 아닌 시각에는 공변미분을 그대로 읽을 수 없다]
(1)에서 $w$는 시각 $0$의 공변미분입니다. 구면의 예에서 $J(t) = \sin t\,e_2$의 시각 $\pi/2$의 공변미분은 $\cos(\pi/2)\,e_2 = 0$이고 $w = e_2$가 아닙니다.
:::

## 확인 질문

:::check[$t_1 = 0$이면 (2)는 왜 성립하지 않는가?]
$d_0\exp_p$는 항등사상이므로(지수 사상의 (3)) 핵은 $\{0\}$입니다. 그러나 $J(0) = 0$인 야코비 장의 공간은 (1)에 의해 $m$차원이고 $m \ge 1$입니다. 증명에서는 $J(t_1) = t_1d_{t_1v}\exp_p(w)$를 $t_1$로 나누는 데 $t_1 \ne 0$을 썼습니다.
:::

:::check[$v = 0$이면 (1)의 야코비 장은 무엇인가?]
$\gamma$는 상수 곡선 $p$이고 $I_{p,0} = \mathbb{R}$입니다. $d_0\exp_p$가 항등사상이므로 $J(t) = tw$입니다. 야코비 장의 (2)의 (iv)에서 $x = 0$, $y = w$로 둔 것과 같습니다.
:::

---
title: 측지선을 따른 켤레점
title_en: Conjugate Points along a Geodesic
aliases: [리만 기하의 켤레점, 켤레 시각, 켤레점의 겹수, conjugate point along a geodesic, conjugate points in Riemannian geometry, multiplicity of a conjugate point]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 측지선의 두 시각에서 모두 0이 되는 0이 아닌 야코비 장이 있으면 두 시각은 서로 켤레이다. 켤레 시각은 지수 사상의 미분이 단사가 아닌 곳이고 유한한 시간 안에는 유한 개뿐이다. 단면곡률이 0 이하이면 켤레 시각이 없고, 양의 상수이면 일정한 간격으로 나타난다.
requires: [jacobi-field, riemannian-geodesic, sectional-curvature, smooth-manifold-in-rn, riemannian-metric, interval, conjugate-point, exponential-map-of-a-riemannian-manifold, isomorphism, covariant-derivative-along-a-map, orthogonal-complement, jacobi-fields-and-exponential-map, extension-to-a-basis, parallel-transport, determinant-and-invertibility, matrix-valued-functions, heine-borel-on-reals, derivative-and-monotonicity, jacobi-fields-in-constant-curvature]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Conjugate points 소소절의 정의, 명제, 구면의 예 (원고 1733–1825행); Hadamard–Cartan theorem 소소절의 보조정리 (원고 2063–2080행)"
    checked: original
    note: "정의와 (1)의 (ii)의 직교, (2)의 한 방향이 있다. (4)는 카르탕–아다마르 정리의 증명에 쓰는 보조정리이고, 출처는 야코비 장의 크기의 제곱이 볼록하다는 것으로 얻는다. 출처의 구면의 예는 북극의 켤레점을 (0, 1, 0)으로 적었지만 그 예의 야코비 장이 0이 되는 점은 (0, 0, −1)이다."
  - ref: bishop-riemannian-geometry
    loc: "7. Conjugate Points, p.44; 7.1 Second Variation, Lemma 7.5, p.47; 9.1 Hadamard manifolds, Theorem 9.1, pp.54–55"
    checked: original
    note: "정의와 대칭, 지수 사상의 특이값과 같다는 설명이 p.44에 있다. 출처는 켤레점을 q ≠ p 인 점으로 말하고, 이 항목은 측지선이 같은 점을 다시 지날 수 있으므로 시각으로 말한다. (3)의 증명은 Lemma 7.5의 등식을 쓴다. Theorem 9.1은 (4)의 첫 문장이고, 야코비 장의 크기의 제곱을 두 번 미분하여 증명한다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "4. Applications, Proposition 4.4, pp.18–19"
    checked: original
    note: "(4)의 첫 문장과 같은 결론을 완비인 다양체에서 거리 구면의 모양 작용소의 가장 작은 고유값에 관한 미분부등식으로 증명한다. 가장 짧은 측지선이 아닌 경우는 다른 문헌에 맡긴다. 이 항목은 완비를 가정하지 않고 야코비 장으로 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
야코비 장과 벡터공간 $\mathcal{J}(\gamma)$는 [[jacobi-field|야코비 장]], 측지선은 [[riemannian-geodesic|리만 측지선]], 단면곡률 $K_g$는 [[sectional-curvature|단면곡률]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $I$는 점이 둘 이상인 [[interval|구간]]이고 $\gamma : I \to M$은 측지선이다.

**켤레 시각과 켤레점.** $t_0, t_1 \in I$이고 $t_0 \ne t_1$일 때
$$
\begin{aligned}
&\mathcal{J}_{t_0, t_1}(\gamma) = \{J \in \mathcal{J}(\gamma) : \\
&\quad J(t_0) = 0,\ J(t_1) = 0\}
\end{aligned}
$$
으로 쓴다. 이것은 $\mathcal{J}(\gamma)$의 부분공간이다. $\mathcal{J}_{t_0, t_1}(\gamma) \ne \{0\}$이면 $t_1$을 $\gamma$를 따른 $t_0$의 **켤레 시각**(conjugate time)이라 하고, 점 $\gamma(t_1)$을 $\gamma$를 따른 $\gamma(t_0)$의 **켤레점**(conjugate point)이라 한다. $\mathcal{J}_{t_0, t_1}(\gamma)$의 차원을 그 **겹수**(multiplicity)라 한다. 켤레 시각이 아니면 이 차원은 $0$이다. 변분법의 [[conjugate-point|켤레점]]은 함수의 그래프를 따른 것이고, 이 항목의 것은 늘 "측지선을 따른 켤레점"이라 부른다.

다음이 성립한다. 아래에서 $t_0, t_1 \in I$, $t_0 \ne t_1$이다.

1. (기본 성질)
   - (i) $t_1$이 $t_0$의 켤레 시각인 것은 정확히 $t_0$이 $t_1$의 켤레 시각일 때이고, 두 겹수는 같다. $I' \subseteq I$가 $t_0$과 $t_1$을 품는 구간이면 $\gamma|_{I'}$에서 보아도 켤레 시각인지와 겹수는 같다. $\alpha \ne 0$, $\beta$가 실수이면 $s$에서의 값이 $\gamma(\alpha s + \beta)$인 측지선에서는 $\alpha s_i + \beta = t_i$인 $s_0$, $s_1$에 대하여 같은 말이 성립한다.
   - (ii) $J \in \mathcal{J}_{t_0, t_1}(\gamma)$이면 모든 시각에서 $J$와 $\nabla_tJ$는 $\gamma'$과 직교한다. 겹수는 $m - 1$ 이하이다. $m = 1$이거나 $\gamma$가 상수 곡선이면 켤레 시각이 없다.
2. (지수 사상과의 관계) $p \in M$, $v \in T_pM$이고 $t_1 \in I_{p,v}$, $t_1 \ne 0$이라 하자. [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 미분 $d_{t_1v}\exp_p$의 핵의 차원은 $\gamma_{p,v}$를 따른 $0$의 켤레 시각으로서의 $t_1$의 겹수이다. 따라서 $t_1$이 $0$의 켤레 시각이 아닌 것은 정확히 $d_{t_1v}\exp_p$가 [[isomorphism|동형사상]]일 때이다.
3. (유한 개) $a < b$이고 $[a, b] \subseteq I$이면 $[a, b]$에 드는 $t_0$의 켤레 시각은 유한 개이다. 또 양수 $r$가 있어 $0 < |t - t_0| < r$인 $t \in I$는 $t_0$의 켤레 시각이 아니다.
4. (단면곡률이 $0$ 이하일 때) $K_g \le 0$이면 켤레 시각이 없다. 더 일반적으로, 모든 $t \in I$와 모든 $x \in T_{\gamma(t)}M$에서 $g(R(x, \gamma'(t))\gamma'(t), x) \le 0$이면 $\gamma$를 따른 켤레 시각이 없다.
5. (상수곡률) $K_g = k > 0$이고 $m \ge 2$이며 $\gamma$의 속력이 $1$이라 하자. $t_1$이 $t_0$의 켤레 시각인 것은 정확히 $0$이 아닌 정수 $j$가 있어 $t_1 = t_0 + j\pi/\sqrt{k}$일 때이고, 그 겹수는 $m - 1$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, let $I$ be an interval with more than one point and $\gamma : I \to M$ a geodesic.

**Conjugate times and conjugate points.** For $t_0, t_1 \in I$ with $t_0 \ne t_1$ let $\mathcal{J}_{t_0, t_1}(\gamma)$ be the subspace of all $J \in \mathcal{J}(\gamma)$ with $J(t_0) = 0$ and $J(t_1) = 0$. If it is not $\{0\}$, then $t_1$ is called a **conjugate time** of $t_0$ along $\gamma$, and the point $\gamma(t_1)$ a **conjugate point** of $\gamma(t_0)$ along $\gamma$. The dimension of $\mathcal{J}_{t_0, t_1}(\gamma)$ is its **multiplicity**; it is $0$ if $t_1$ is not a conjugate time. The conjugate points of the calculus of variations are taken along the graph of a function; those of this entry are always called conjugate points along a geodesic.

Let $t_0, t_1 \in I$ and $t_0 \ne t_1$.

1. (Basic properties)
   - (i) $t_1$ is a conjugate time of $t_0$ if and only if $t_0$ is a conjugate time of $t_1$, and the multiplicities agree. If $I' \subseteq I$ is an interval containing $t_0$ and $t_1$, being conjugate and the multiplicity are the same for $\gamma|_{I'}$. If $\alpha \ne 0$ and $\beta$ are real, the same holds for the geodesic $\gamma(\alpha s + \beta)$ and the times $s_0$, $s_1$ with $\alpha s_i + \beta = t_i$.
   - (ii) If $J \in \mathcal{J}_{t_0, t_1}(\gamma)$, then $J$ and $\nabla_tJ$ are orthogonal to $\gamma'$ at all times. The multiplicity is at most $m - 1$. If $m = 1$ or $\gamma$ is constant, there are no conjugate times.
2. (Relation to the exponential map) Let $p \in M$, $v \in T_pM$, $t_1 \in I_{p,v}$ and $t_1 \ne 0$. The dimension of the kernel of $d_{t_1v}\exp_p$ is the multiplicity of $t_1$ as a conjugate time of $0$ along $\gamma_{p,v}$. Hence $t_1$ is not a conjugate time of $0$ if and only if $d_{t_1v}\exp_p$ is an isomorphism.
3. (Finiteness) If $a < b$ and $[a, b] \subseteq I$, then $[a, b]$ contains only finitely many conjugate times of $t_0$. Moreover, there is $r > 0$ such that no $t \in I$ with $0 < |t - t_0| < r$ is a conjugate time of $t_0$.
4. (Nonpositive sectional curvature) If $K_g \le 0$, there are no conjugate times. More generally, if $g(R(x, \gamma'(t))\gamma'(t), x) \le 0$ for all $t \in I$ and all $x \in T_{\gamma(t)}M$, then there are no conjugate times along $\gamma$.
5. (Constant curvature) Let $K_g = k > 0$, $m \ge 2$, and let $\gamma$ have speed $1$. Then $t_1$ is a conjugate time of $t_0$ if and only if $t_1 = t_0 + j\pi/\sqrt{k}$ for some nonzero integer $j$, and its multiplicity is $m - 1$.
:::

## 직관

북극에서 여러 사람이 서로 다른 방향으로 똑바로 걸어갑니다. 모두 남극에서 다시 만납니다. 남극은 이 길들을 따라 북극의 켤레점입니다. 한 점에서 퍼져 나간 측지선들이 어떤 곳에서 다시 모이면 그곳이 켤레점이라고 생각하면 됩니다. 볼록렌즈를 지난 빛이 초점에 모이는 것과 비슷합니다.

정확히 말하면 이웃한 측지선이 정말로 만날 필요는 없습니다. 간격이 일차 어림에서 $0$이면 됩니다. 간격을 재는 야코비 장이 두 시각에서 $0$이라는 조건이 그것입니다.

곡률의 부호가 여기서 드러납니다. 곡률이 $0$ 이하이면 이웃한 측지선은 서로 끌어당기지 않으므로 한 점에서 벌어지기 시작한 간격이 다시 줄지 않고, 켤레점이 없습니다((4)). 곡률이 양의 상수이면 간격이 사인 함수로 변하므로 일정한 시간마다 켤레점이 나타납니다((5)).

점 대신 시각으로 정의한 까닭은 측지선이 같은 점을 여러 번 지날 수 있기 때문입니다. 구면의 큰 원은 한 바퀴를 돌면 출발점으로 돌아오고, 그 시각은 출발 시각의 켤레 시각입니다.

## 증명

:::idea
(1)과 (2)는 야코비 장이 처음 값으로 정해진다는 것에서 나온다. (3)은 한 시각 $c$에서 $0$이 되는 야코비 장을 $t - c$로 나누어도 연속이라는 것과, 나눈 값들과 나머지 야코비 장의 값들이 $c$에서 기저를 이룬다는 것을 쓴다. (4)는 $|J|_g^2$의 이계도함수의 부호를 본다.
:::

:::hint
(3)에서 $J_1$과 $J_2$가 모두 $t_0$에서 $0$이고 $J_1(c) = 0$이면 $\nabla_tJ_1(c)$와 $J_2(c)$는 어떤 관계인가?
:::

:::hint
(4)에서 $h = |J|_g^2$이라 하면 $h(t_0) = h(t_1) = 0$이고 $h'(t_0) = 0$이다. $h''$의 부호는?
:::

:::proof
"야코비 (n)"은 야코비 장의 번호이다.

**(1).** (i) 정의는 $t_0$과 $t_1$에 대하여 대칭이다. 구간을 줄이는 것은 야코비 (1)의 (iii)이다. $h(s) = \alpha s + \beta$라 하자. $J$가 $\gamma$를 따른 야코비 장이면 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 (5)에 의해 $J \circ h$를 두 번 공변미분한 것은 $\alpha^2(\nabla_t\nabla_tJ) \circ h$이고 $(\gamma \circ h)' = \alpha\gamma' \circ h$이므로 $J \circ h$는 $\gamma \circ h$를 따른 야코비 장이다. $h^{-1}$도 일차식이므로 거꾸로도 그렇다.

(ii) $J$는 서로 다른 두 시각에서 $0$이므로 야코비 (2)의 (ii)에 의해 $J$와 $\nabla_tJ$는 늘 $\gamma'$과 직교한다. $\gamma$가 상수 곡선이면 야코비 (2)의 (iv)에 의해 $J(t) = x + ty$이고, 두 시각에서 $0$이면 $x = y = 0$이다. $\gamma$가 상수 곡선이 아니면 $\gamma'(t_0) \ne 0$이므로 $\gamma'(t_0)$와 직교하는 벡터의 공간은 $m - 1$차원이다([[orthogonal-complement|직교 여공간]]의 (4)). $J$를 $\nabla_tJ(t_0)$로 보내는 선형사상은 $J(t_0) = 0$이므로 야코비 (1)의 (i)에 의해 단사이고 이 공간에 값을 가진다. 따라서 겹수는 $m - 1$ 이하이다. $m = 1$이면 $0$이다.

**(2).** [[jacobi-fields-and-exponential-map|지수 사상의 미분과 야코비 장]]의 (2)이다.

**(3).** $\mathcal{J}_0 = \{J \in \mathcal{J}(\gamma) : J(t_0) = 0\}$이라 하자. 야코비 (1)의 (i)에 의해 $J$를 $\nabla_tJ(t_0)$로 보내는 것은 동형사상이므로 $\dim\mathcal{J}_0 = m$이다. $c \in I$를 아무 점이라 하자. $c = t_0$이어도 된다. 먼저 다음을 보인다.

(가) 양수 $r$가 있어, $0 < |t - c| < r$인 모든 $t \in I$에서 $J(t) = 0$인 $J \in \mathcal{J}_0$는 $0$뿐이다.

$\{J \in \mathcal{J}_0 : J(c) = 0\}$의 기저를 $J_1, \dots, J_k$라 하고 이것을 $\mathcal{J}_0$의 기저 $J_1, \dots, J_m$으로 늘린다([[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)). $k = 0$이나 $k = m$이어도 된다. $T_{\gamma(c)}M$의 벡터
$$
\begin{aligned}
&\nabla_tJ_1(c), \dots, \nabla_tJ_k(c), \\
&J_{k+1}(c), \dots, J_m(c)
\end{aligned}
$$
를 생각한다. $a_1, \dots, a_k$가 실수이고 $\sum_{i \le k}a_i\nabla_tJ_i(c) = 0$이면, $\sum_{i \le k}a_iJ_i$는 $c$에서 값과 공변미분이 $0$이므로 $0$이고 모든 $a_i = 0$이다. $\sum_{j > k}a_jJ_j(c) = 0$이면 $\sum_{j > k}a_jJ_j$는 $J_1, \dots, J_k$가 생성하는 공간에 들므로 모든 $a_j = 0$이다. $i \le k < j$이면 $J_i(t_0) = J_j(t_0) = 0$이므로 야코비 (3)에 의해
$$
\begin{aligned}
&g(\nabla_tJ_i(c), J_j(c)) \\
&\quad = g(J_i(c), \nabla_tJ_j(c)) = 0
\end{aligned}
$$
이다. 두 묶음은 각각 일차독립이고 서로 직교하므로 모두 합쳐 일차독립이다.

$E_1, \dots, E_m$을 $\gamma$를 따른 평행한 정규직교 틀이라 하고([[parallel-transport|평행 운반]]의 (3)), $t \in I$에서 $m \times m$ 행렬 $X(t)$를 다음과 같이 정한다. $j \le k$이면 $j$번째 열은 $t \ne c$일 때 $(t - c)^{-1}J_j(t)$의, $t = c$일 때 $\nabla_tJ_j(c)$의 이 틀에 대한 성분이다. $j > k$이면 $j$번째 열은 $J_j(t)$의 성분이다. $j \le k$일 때 $J_j = \sum_iy_iE_i$라 하면 $y_i(c) = 0$이고 $\nabla_tJ_j(c) = \sum_iy_i'(c)E_i(c)$이므로 $(t - c)^{-1}y_i(t)$는 $y_i'(c)$로 수렴한다. 따라서 $X$는 $c$에서 연속이다. 위에서 보인 일차독립에 의해 $\det X(c) \ne 0$이고([[determinant-and-invertibility|행렬식과 가역성]]의 (3)), $\det X$는 $c$에서 연속이므로([[matrix-valued-functions|행렬값 함수]]의 (5)의 (i)) 양수 $r$가 있어 $|t - c| < r$인 $t \in I$에서 $\det X(t) \ne 0$이다. $0 < |t - c| < r$이면 $J_1(t), \dots, J_m(t)$가 일차독립이므로 $J(t) = 0$인 $J \in \mathcal{J}_0$는 $0$뿐이다. (가)가 증명되었다.

$c = t_0$인 경우가 (3)의 둘째 문장이다. $S$를 $[a, b]$에 드는 $t_0$의 켤레 시각의 집합이라 하자. $\mathbb{R}$의 열린집합 $U$ 가운데 $U \cap S$의 점이 하나 이하인 것 전체는 (가)에 의해 $[a, b]$를 덮는다. $[a, b]$는 콤팩트이므로([[heine-borel-on-reals|실수의 하이네–보렐 정리]]) 그 가운데 유한 개가 $[a, b]$를 덮고, $S$는 유한집합이다.

**(4).** $K_g \le 0$이면 단면곡률의 (1)의 (iii)에 의해 뒤의 가정이 성립한다. $J \in \mathcal{J}_{t_0, t_1}(\gamma)$라 하고 (1)에 의해 $t_0 < t_1$이라 하자. $h = |J|_g^2$이면 공변미분의 (3)에 의해 $h' = 2g(\nabla_tJ, J)$이고
$$
\begin{aligned}
h'' &= 2|\nabla_tJ|_g^2 \\
&\quad - 2g(R(J, \gamma')\gamma', J) \ge 0
\end{aligned}
$$
이다. $h'(t_0) = 0$이므로 $[t_0, t_1]$에서 $h' \ge 0$이고 $h$는 단조증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). $h(t_0) = h(t_1) = 0$이므로 $[t_0, t_1]$에서 $h = 0$이고 $J = 0$이다. 야코비 (1)의 (iii)에 의해 $I$에서 $J = 0$이다.

**(5).** $J(t_0) = 0$인 야코비 장은 [[jacobi-fields-in-constant-curvature|상수곡률에서의 야코비 장]]의 (2)에 의해, 실수 $\eta$와 $\gamma'(t_0)$와 직교하는 $y$로
$$
\begin{aligned}
&J(t) = \eta(t - t_0)\gamma'(t) \\
&\quad + \operatorname{sn}_k(t - t_0)\,\Pi^\gamma_{t_0, t}(y)
\end{aligned}
$$
로 쓰인다. 두 항은 서로 직교한다. $t_1 \ne t_0$에서 $J(t_1) = 0$인 것은 정확히 $\eta = 0$이고, $\operatorname{sn}_k(t_1 - t_0) = 0$이거나 $y = 0$일 때이다. 따라서 $0$이 아닌 $J$가 있는 것은 정확히 $\operatorname{sn}_k(t_1 - t_0) = 0$일 때이고, 같은 항목의 (1)에서 $t_1$이 나온다. 그때 $\mathcal{J}_{t_0, t_1}(\gamma)$는 $y$가 움직이는 $m - 1$차원 공간과 동형이다.
:::

## 예시와 반례

:::example[구면]
단위구면 $\mathbb{S}^n$($n \ge 2$)은 상수곡률 $1$을 가집니다. 구면의 점 $p$에서 단위 속력으로 출발한 측지선의 켤레 시각은 $\pi, 2\pi, 3\pi, \dots$와 그 음수입니다. 시각 $\pi$의 켤레점은 $-p$이고 시각 $2\pi$의 켤레점은 $p$ 자신입니다. $n = 2$이면 겹수는 $1$입니다.
:::

:::example[곱에서는 겹수가 $m - 1$보다 작을 수 있다]
$\mathbb{S}^2 \frown \mathbb{R}^1$은 $3$차원입니다. $\mathbb{S}^2$의 큰 원을 단위 속력으로 도는 측지선을 따라 출발점에서 $0$이고 속도와 직교하는 야코비 장은, 구면 방향의 평행한 단위벡터장 $E$와 $\mathbb{R}^1$ 방향의 평행한 단위벡터장 $Z$로 $\beta\sin t\,E + \delta t\,Z$입니다. 이것이 $t = \pi$에서 $0$이려면 $\delta = 0$이어야 하므로 켤레 시각 $\pi$의 겹수는 $1$이고, $m - 1 = 2$보다 작습니다.
:::

:::counterexample[다시 만나도 켤레가 아닐 수 있다]
원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$에서 원을 따라 도는 측지선 $(\cos t, \sin t, 0)$은 시각 $2\pi$에 출발점으로 돌아옵니다. 또 반대 방향으로 도는 측지선과 시각 $\pi$에 만납니다. 그러나 단면곡률이 $0$이므로 (4)에 의해 켤레 시각은 없습니다. 켤레점은 이웃한 측지선이 모이는 곳이지, 멀리 떨어진 두 측지선이 만나는 곳이 아닙니다.
:::

:::counterexample[양의 곡률만으로는 켤레 시각이 나타나지 않을 수 있다]
(5)에서 구간 $I$가 충분히 길어야 켤레 시각이 있습니다. 단위구면에서 북극 둘레의 반지름이 $1$인 열린 공만 떼어 낸 다양체도 상수곡률 $1$을 가지지만, 그 안의 단위 속력 측지선이 머무는 시간은 $2$ 이하이므로 켤레 시각 $t_0 \pm \pi$에 닿지 못합니다.
:::

## 확인 질문

:::check[$J \in \mathcal{J}_{t_0, t_1}(\gamma)$가 $0$이 아니면 $\nabla_tJ(t_1)$은 $0$일 수 있는가?]
없습니다. $J(t_1) = 0$이고 $\nabla_tJ(t_1) = 0$이면 야코비 장의 (1)의 (i)에 의해 $J = 0$입니다. 켤레 시각에서 야코비 장은 $0$을 지나가지만 그 순간의 빠르기는 $0$이 아닙니다.
:::

:::check[곡면에서 켤레 시각의 겹수는 얼마일 수 있는가?]
$m = 2$이므로 (1)의 (ii)에 의해 겹수는 $1$ 이하이고, 켤레 시각이면 정확히 $1$입니다. 속도와 직교하는 방향이 하나뿐이어서, $0$이 되는 야코비 장도 실수배를 빼면 하나뿐입니다.
:::

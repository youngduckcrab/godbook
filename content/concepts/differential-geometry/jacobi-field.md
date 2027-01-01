---
title: 야코비 장
title_en: Jacobi Fields
aliases: [야코비 벡터장, 리만 기하의 야코비 방정식, 측지선의 변분장, Jacobi field, Jacobi equation along a geodesic, geodesic deviation]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 측지선을 따른 벡터장 가운데 곡률이 들어간 이계 선형 방정식을 만족하는 것을 야코비 장이라 한다. 처음 값과 처음 공변미분이 야코비 장 하나를 정하고, 야코비 장은 정확히 측지선을 측지선들로 조금 움직일 때 생기는 벡터장이다. 곡면에서는 가우스 곡률이 계수인 함수 하나의 방정식이 된다.
requires: [riemannian-geodesic, covariant-derivative-along-a-map, riemann-curvature-tensor, smooth-manifold-in-rn, riemannian-metric, levi-civita-connection, interval, vector-space, dimension, sectional-curvature, curvature-tensor-symmetries, exponential-map-of-a-riemannian-manifold, parallel-transport, linear-system-existence-and-uniqueness, solution-space-of-linear-system, heine-borel-in-rn, lebesgue-number-lemma, curvature-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Jacobi fields 소절 (원고 810–948행, 984–1040행); Conjugate points 소소절의 명제와 구면의 예 (원고 1742–1778행, 1785–1825행)"
    checked: original
    note: "방정식과 (1), (2)의 주된 부분, (4), (5)가 있고, 증명도 평행한 정규직교 틀과 평행한 벡터장으로 만든 측지선의 족을 쓴다. 출처의 곡률은 이 사이트의 것과 부호가 반대여서 방정식의 둘째 항에서 야코비 장과 속도의 자리가 바뀌어 있지만 같은 방정식이다. 출처는 족의 편도함수를 벡터장으로 늘려 계산하고, 이 항목은 사상을 따른 공변미분으로 계산한다. 예시 '구면의 경선'의 족과 야코비 장은 출처의 구면의 예와 같다."
  - ref: bishop-riemannian-geometry
    loc: "5.3 Length and Energy, Definition 5.7, Proposition 5.8, p.33, Theorem 5.13, Example 5.14, Example 5.17, p.34; 7.1 Second Variation, Lemma 7.5, p.47"
    checked: original
    note: "출처는 야코비 장을 측지선들로 움직일 때의 변분장으로 정의하고 방정식을 정리로 둔다. 이 항목은 방정식으로 정의하고 두 뜻이 같다는 것을 (4)와 (5)로 둔다. (3)은 Lemma 7.5, (6)은 Example 5.17의 내용이다. 예시 '평평한 공간'은 Example 5.14와 같다. 출처의 곡률도 이 사이트의 것과 부호가 반대이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
측지선은 [[riemannian-geodesic|리만 측지선]], 곡선을 따른 벡터장의 집합 $\mathfrak{X}(\gamma)$와 공변미분 $\nabla_t$는 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], $R$는 [[riemann-curvature-tensor|리만 곡률]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고 공변미분은 그 [[levi-civita-connection|레비치비타 접속]]의 것이다. $I$는 점이 둘 이상인 [[interval|구간]]이고 $\gamma : I \to M$은 측지선이다. 상수 곡선도 측지선이다.

**야코비 장.** $J \in \mathfrak{X}(\gamma)$가 모든 $t \in I$에서
$$
\nabla_t\nabla_tJ + R(J, \gamma')\gamma' = 0
$$
이면 $J$를 $\gamma$를 따른 **야코비 장**(Jacobi field)이라 하고, 이 방정식을 **야코비 방정식**이라 한다. $\gamma$를 따른 야코비 장 전체의 집합을 $\mathcal{J}(\gamma)$로 쓴다.

다음이 성립한다. 아래에서 $J, J_1, J_2 \in \mathcal{J}(\gamma)$이다.

1. (처음 값)
   - (i) $t_0 \in I$이고 $x, y \in T_{\gamma(t_0)}M$이면, $J(t_0) = x$이고 $\nabla_tJ(t_0) = y$인 야코비 장 $J$가 정확히 하나 있다.
   - (ii) $\mathcal{J}(\gamma)$는 시각마다의 합과 실수배로 [[vector-space|벡터공간]]이고 그 [[dimension|차원]]은 $2m$이다.
   - (iii) $I' \subseteq I$가 점이 둘 이상인 구간이면, $J$를 $I'$으로 제한한 것은 $\gamma|_{I'}$을 따른 야코비 장이고, $\gamma|_{I'}$을 따른 모든 야코비 장은 정확히 하나의 $J \in \mathcal{J}(\gamma)$를 제한한 것이다.
2. (속도 방향의 성분)
   - (i) $\alpha$, $\beta$가 실수이면 $t$에서의 값이 $(\alpha + \beta t)\gamma'(t)$인 벡터장은 야코비 장이다. $m = 1$이고 $\gamma$가 상수 곡선이 아니면 모든 야코비 장이 이 꼴이다.
   - (ii) 실수 $\alpha$, $\beta$가 있어 모든 $t \in I$에서 $g(J, \gamma')(t) = \alpha + \beta t$이고 $g(\nabla_tJ, \gamma')(t) = \beta$이다. 따라서 어느 한 시각 $t_0$에서 $J(t_0)$와 $\nabla_tJ(t_0)$가 모두 $\gamma'(t_0)$와 직교하거나, 서로 다른 두 시각에서 $J$가 $\gamma'$과 직교하면, 모든 시각에서 $J$와 $\nabla_tJ$는 $\gamma'$과 직교한다.
   - (iii) $\gamma$의 속력이 $c > 0$이고 $J^\top = c^{-2}g(J, \gamma')\gamma'$이라 하면 $J^\top$과 $J - J^\top$은 모두 야코비 장이고, $J - J^\top$은 모든 시각에서 $\gamma'$과 직교한다.
   - (iv) $\gamma$가 값이 $p$인 상수 곡선이면 $\mathfrak{X}(\gamma)$의 원소 $V$는 $T_pM$에 값을 갖는 매끄러운 사상이고 $\nabla_tV = V'$이다. 이때 야코비 장은 정확히 $x, y \in T_pM$에 대하여 $t$에서의 값이 $x + ty$인 것이다.
3. (두 야코비 장) $g(\nabla_tJ_1, J_2) - g(J_1, \nabla_tJ_2)$는 상수함수이다. 어느 한 시각에서 $J_1$과 $J_2$가 모두 $0$이면 모든 시각에서 $g(\nabla_tJ_1, J_2) = g(J_1, \nabla_tJ_2)$이다.
4. (측지선의 족이 주는 야코비 장) $Q \subseteq \mathbb{R}^2$가 열린집합이고 $f : Q \to M$이 매끄러우며, 그 변수를 $(t, s)$로 쓰자. 모든 $t \in I$에서 $(t, 0) \in Q$이고 $f(t, 0) = \gamma(t)$이며, $Q$에서 $\nabla_t\partial_tf = 0$이라 하자. 그러면 $t$에서의 값이 $\partial_sf(t, 0)$인 벡터장은 $\gamma$를 따른 야코비 장이다. $Q$에서 $\nabla_t\partial_tf = 0$이라는 것은 $s$를 고정한 곡선 $f(\cdot, s)$가 모두 측지선이라는 뜻이다.
5. (모든 야코비 장은 족에서 나온다) $I = [a, b]$이고 $a < b$라 하자. 그러면 모든 $J \in \mathcal{J}(\gamma)$에 대하여 양수 $\delta$와, $[a, b] \times (-\delta, \delta)$를 포함하는 열린집합 $Q$와, (4)의 조건을 만족하는 $f : Q \to M$이 있어 모든 $t \in [a, b]$에서 $\partial_sf(t, 0) = J(t)$이다. $J(a) = 0$이면 모든 $(a, s) \in Q$에서 $f(a, s) = \gamma(a)$인 $f$가 있다.
6. (곡면) $m = 2$이고 $\gamma$의 속력이 $1$이라 하자. $\gamma$를 따라 평행하고 모든 시각에서 $|E|_g = 1$, $g(E, \gamma') = 0$인 $E \in \mathfrak{X}(\gamma)$가 있다. 매끄러운 $y : I \to \mathbb{R}$에 대하여, $yE$가 야코비 장인 것은 정확히 모든 $t \in I$에서
   $$
   y''(t) + K_g(\gamma(t))\,y(t) = 0
   $$
   일 때이다. 여기서 $K_g$는 [[sectional-curvature|단면곡률]]이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, its Levi-Civita connection and its curvature $R$. Let $I$ be an interval with more than one point and $\gamma : I \to M$ a geodesic. Constant curves are geodesics.

**Jacobi fields.** A field $J \in \mathfrak{X}(\gamma)$ with $\nabla_t\nabla_tJ + R(J, \gamma')\gamma' = 0$ on $I$ is called a **Jacobi field** along $\gamma$, and this equation is the **Jacobi equation**. The set of Jacobi fields along $\gamma$ is denoted by $\mathcal{J}(\gamma)$.

Let $J, J_1, J_2 \in \mathcal{J}(\gamma)$.

1. (Initial values)
   - (i) For $t_0 \in I$ and $x, y \in T_{\gamma(t_0)}M$ there is exactly one Jacobi field $J$ with $J(t_0) = x$ and $\nabla_tJ(t_0) = y$.
   - (ii) $\mathcal{J}(\gamma)$ is a vector space under pointwise operations and has dimension $2m$.
   - (iii) If $I' \subseteq I$ is an interval with more than one point, the restriction of $J$ to $I'$ is a Jacobi field along $\gamma|_{I'}$, and every Jacobi field along $\gamma|_{I'}$ is the restriction of exactly one $J \in \mathcal{J}(\gamma)$.
2. (The component along the velocity)
   - (i) For real $\alpha$, $\beta$ the field $(\alpha + \beta t)\gamma'(t)$ is a Jacobi field. If $m = 1$ and $\gamma$ is not constant, every Jacobi field has this form.
   - (ii) There are real $\alpha$, $\beta$ with $g(J, \gamma')(t) = \alpha + \beta t$ and $g(\nabla_tJ, \gamma')(t) = \beta$ for all $t \in I$. Hence if $J(t_0)$ and $\nabla_tJ(t_0)$ are both orthogonal to $\gamma'(t_0)$ at one time $t_0$, or if $J$ is orthogonal to $\gamma'$ at two different times, then $J$ and $\nabla_tJ$ are orthogonal to $\gamma'$ at all times.
   - (iii) If $\gamma$ has speed $c > 0$ and $J^\top = c^{-2}g(J, \gamma')\gamma'$, then $J^\top$ and $J - J^\top$ are Jacobi fields, and $J - J^\top$ is orthogonal to $\gamma'$ at all times.
   - (iv) If $\gamma$ is constant with value $p$, the elements $V$ of $\mathfrak{X}(\gamma)$ are the smooth maps into $T_pM$, and $\nabla_tV = V'$. In this case the Jacobi fields are exactly the fields $x + ty$ with $x, y \in T_pM$.
3. (Two Jacobi fields) $g(\nabla_tJ_1, J_2) - g(J_1, \nabla_tJ_2)$ is constant. If $J_1$ and $J_2$ both vanish at some time, then $g(\nabla_tJ_1, J_2) = g(J_1, \nabla_tJ_2)$ at all times.
4. (A family of geodesics gives a Jacobi field) Let $Q \subseteq \mathbb{R}^2$ be open and $f : Q \to M$ smooth, with variables $(t, s)$. Suppose $(t, 0) \in Q$ and $f(t, 0) = \gamma(t)$ for all $t \in I$, and $\nabla_t\partial_tf = 0$ on $Q$. Then $\partial_sf(t, 0)$ is a Jacobi field along $\gamma$. The condition $\nabla_t\partial_tf = 0$ on $Q$ means that all curves $f(\cdot, s)$ are geodesics.
5. (Every Jacobi field comes from a family) Let $I = [a, b]$ with $a < b$. Then for every $J \in \mathcal{J}(\gamma)$ there are $\delta > 0$, an open set $Q$ containing $[a, b] \times (-\delta, \delta)$, and $f : Q \to M$ satisfying the conditions of (4), with $\partial_sf(t, 0) = J(t)$ for all $t \in [a, b]$. If $J(a) = 0$, then $f$ can be chosen with $f(a, s) = \gamma(a)$ for all $(a, s) \in Q$.
6. (Surfaces) Let $m = 2$ and let $\gamma$ have speed $1$. There is a parallel $E \in \mathfrak{X}(\gamma)$ with $|E|_g = 1$ and $g(E, \gamma') = 0$ at all times. For a smooth $y : I \to \mathbb{R}$, the field $yE$ is a Jacobi field if and only if $y''(t) + K_g(\gamma(t))y(t) = 0$ for all $t \in I$. Here $K_g$ is the sectional curvature.
:::

## 직관

두 사람이 나란히 서서 거의 같은 방향으로 곧게 걸어갑니다. 평평한 땅에서는 둘 사이의 간격이 일정한 비율로 늘거나 줄어듭니다. 지구 위에서는 다릅니다. 적도의 두 곳에서 나란히 북쪽으로 떠난 두 사람은 아무도 방향을 틀지 않았는데도 점점 가까워져 북극에서 만납니다. 말안장처럼 생긴 땅에서는 간격이 점점 더 빨리 벌어집니다.

이 간격을 재는 벡터장이 야코비 장입니다. 이웃한 측지선까지 가는 아주 짧은 벡터를 매 시각 적어 놓은 것이라고 생각하면 됩니다. 야코비 방정식은 간격의 가속도가 곡률과 간격의 곱에 음의 부호를 붙인 것이라고 말합니다. 곡면에서는 $y'' = -K_gy$입니다((6)). 곡률이 양수이면 용수철처럼 끌어당기고, 음수이면 밀어냅니다.

이 방정식은 선형입니다. 측지선의 방정식은 대개 선형이 아니어서 풀기 어렵지만, 측지선 하나를 알 때 그 이웃을 일차 어림으로 알아보는 일은 선형 연립 방정식을 푸는 일입니다. 그래서 처음 간격과 간격이 처음에 변하는 빠르기가 전체를 정합니다((1)). 속도 방향의 성분은 같은 길을 조금 앞서거나 빠르게 걷는 것이어서 땅의 모양을 알려 주지 않습니다((2)).

## 증명

:::idea
평행한 정규직교 틀로 쓰면 야코비 방정식은 계수가 매끄러운 이계 선형 연립 방정식이다. 측지선의 족에서는 미분의 순서를 바꿀 때 곡률이 나온다. 거꾸로 $J$가 주어지면 시작점을 $J(a)$ 방향으로, 시작 속도를 $\nabla_tJ(a)$ 방향으로 움직인 측지선들을 지수 사상으로 만들고 유일성으로 비교한다.
:::

:::hint
(3)은 미분해 보라. 곡률이 든 두 항은 짝의 대칭으로 같다.
:::

:::hint
(4)에서는 $\nabla_t\nabla_t\partial_sf = \nabla_t\nabla_s\partial_tf$에서 시작하라.
:::

:::hint
(5)에서 $s$번째 측지선의 시작점이 $\alpha(s)$이면 시작 속도는 $T_{\alpha(s)}M$의 원소여야 한다. 시작 속도를 $\alpha$를 따른 평행한 벡터장으로 만들어 보라.
:::

:::proof
"공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], "대칭 (n)"은 [[curvature-tensor-symmetries|곡률의 대칭]], "지수 (n)"은 [[exponential-map-of-a-riemannian-manifold|지수 사상]], "측지선 (n)"은 리만 측지선의 번호이다.

**(1).** $E_1, \dots, E_m$을 $\gamma$를 따른 평행한 정규직교 틀이라 하자([[parallel-transport|평행 운반]]의 (3)). $J \in \mathfrak{X}(\gamma)$는 매끄러운 $y_i = g(J, E_i)$로 $J = \sum_iy_iE_i$로 쓰이고 $\nabla_t\nabla_tJ = \sum_iy_i''E_i$이다. $r_{ij} = g(R(E_j, \gamma')\gamma', E_i)$는 매끄러운 함수이고(리만 곡률의 (3)의 (i), 리만 계량의 (3)의 (iii)) $R(J, \gamma')\gamma' = \sum_i\sum_jr_{ij}y_jE_i$이다. 따라서 $J$가 야코비 장인 것은 정확히 모든 $i$에서
$$
y_i'' + \sum_{j=1}^{m} r_{ij}y_j = 0
$$
일 때이다. $z_i = y_i'$으로 두면 이것은 $(y, z)$에 대한 $2m$차원 동차 선형 연립 방정식 $y_i' = z_i$, $z_i' = -\sum_jr_{ij}y_j$이다. 처음 값마다 $I$ 위의 해가 정확히 하나 있다([[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)의 (i)). 해가 $k$번 연속미분가능하면 오른쪽이 그러하므로 해는 $k + 1$번 연속미분가능하고, 따라서 매끄럽다. $y_i(t_0)$와 $z_i(t_0)$는 $J(t_0)$와 $\nabla_tJ(t_0)$의 성분이므로 (i)이 나온다.

공변미분 (1)의 (가)와 $R$의 선형성에 의해 야코비 장의 합과 실수배는 야코비 장이다. $J$를 $(y, z)$로 보내는 함수는 $\mathcal{J}(\gamma)$에서 이 연립 방정식의 해 공간으로 가는 선형 전단사이고, 해 공간의 차원은 $2m$이다([[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 (3)). 이것이 (ii)이다. (iii)의 앞부분은 분명하다. $\gamma|_{I'}$을 따른 야코비 장이 주어지면 $t_0 \in I'$에서의 값과 공변미분으로 (i)의 $J \in \mathcal{J}(\gamma)$를 정한다. (i)의 유일성을 $I'$에 쓰면 그 제한이 주어진 것과 같고, $I$에 쓰면 그런 $J$는 하나뿐이다.

**(2).** (i) $\nabla_t\gamma' = 0$이므로 $\nabla_t((\alpha + \beta t)\gamma') = \beta\gamma'$이고 한 번 더 미분하면 $0$이다. 대칭 (1)에 의해 $R(\gamma', \gamma')\gamma' = 0$이다. $m = 1$이고 $\gamma$가 상수 곡선이 아니라 하자. $t_0 \in I$이면 $\gamma'(t_0) \ne 0$이므로(측지선 (2)의 (i)) $J(t_0) = x\gamma'(t_0)$, $\nabla_tJ(t_0) = \beta\gamma'(t_0)$인 실수 $x$, $\beta$가 있다. $\alpha = x - \beta t_0$로 두면 $(\alpha + \beta t)\gamma'$은 $t_0$에서 $J$와 값과 공변미분이 같으므로 (1)에 의해 $J$와 같다.

(ii) $h = g(J, \gamma')$이라 하자. 공변미분 (3)과 $\nabla_t\gamma' = 0$에 의해 $h' = g(\nabla_tJ, \gamma')$이고
$$
\begin{aligned}
h'' &= g(\nabla_t\nabla_tJ, \gamma') \\
&= -g(R(J, \gamma')\gamma', \gamma') = 0
\end{aligned}
$$
이다. 마지막 등식은 대칭 (2)이다. 따라서 $h'$은 상수 $\beta$이고 $h(t) = \alpha + \beta t$이다. $h(t_0) = 0$이고 $\beta = 0$이거나, $h$가 서로 다른 두 시각에서 $0$이면 $\alpha = \beta = 0$이다.

(iii) (ii)에 의해 $J^\top = c^{-2}(\alpha + \beta t)\gamma'$이고 이것은 (i)에 의해 야코비 장이다. 차도 야코비 장이고, $g(J - J^\top, \gamma') = g(J, \gamma') - g(J, \gamma') = 0$이다.

(iv) $V$의 값은 모두 $T_pM$에 든다. $\psi$가 $p$ 둘레의 국소 매개화이고 $\psi(u) = p$이면 $V = \sum_k\nu_k\,\partial_k\psi(u)$이고, $\gamma$가 상수이므로 공변미분 (2)의 식에서 $\nabla_tV = \sum_k\nu_k'\,\partial_k\psi(u) = V'$이다. $\gamma' = 0$이므로 야코비 방정식은 $J'' = 0$이고, 그 해는 $x + ty$이다.

**(3).** 도함수는 공변미분 (3)에 의해
$$
\begin{aligned}
&g(\nabla_t\nabla_tJ_1, J_2) - g(J_1, \nabla_t\nabla_tJ_2) \\
&= -g(R(J_1, \gamma')\gamma', J_2) \\
&\quad + g(R(J_2, \gamma')\gamma', J_1)
\end{aligned}
$$
이다. 대칭 (4), (1), (2)를 차례로 쓰면
$$
\begin{aligned}
&g(R(J_1, \gamma')\gamma', J_2) \\
&= g(R(\gamma', J_2)J_1, \gamma') \\
&= -g(R(J_2, \gamma')J_1, \gamma') \\
&= g(R(J_2, \gamma')\gamma', J_1)
\end{aligned}
$$
이므로 도함수는 $0$이다. 한 시각에서 $J_1 = J_2 = 0$이면 상수는 $0$이다.

**(4).** $Q$에서 공변미분 (4)와 리만 곡률의 (3)의 (ii)에 의해
$$
\begin{aligned}
\nabla_t\nabla_t\partial_sf &= \nabla_t\nabla_s\partial_tf \\
&= \nabla_s\nabla_t\partial_tf \\
&\quad + R(\partial_tf, \partial_sf)\partial_tf \\
&= -R(\partial_sf, \partial_tf)\partial_tf
\end{aligned}
$$
이다. $t$를 $(t, 0)$으로 보내는 사상에 공변미분 (5)를 쓰면 $J(t) = \partial_sf(t, 0)$의 공변미분은 $(\nabla_t\partial_sf)(t, 0)$이고, 한 번 더 쓰면 두 번 미분한 것도 그렇다. $\partial_tf(t, 0) = \gamma'(t)$이므로 $J$는 야코비 방정식을 만족한다.

**(5).** $p = \gamma(a)$, $v = J(a)$라 하고 $\alpha = \gamma_{p,v} : I_{p,v} \to M$을 최대 측지선이라 하자. $X$, $Y$를 $\alpha$를 따라 평행하고 $X(0) = \gamma'(a)$, $Y(0) = \nabla_tJ(a)$인 벡터장이라 하고 $W(s) = X(s) + sY(s)$로 둔다. $(t, s)$를 $\alpha(s) \frown (t - a)W(s)$로 보내는 사상 $\mathbb{R} \times I_{p,v} \to TM$은 연속이고, 지수 (1)에 의해 $\mathscr{E}$는 $TM$에서 열린집합이므로
$$
\begin{aligned}
&Q = \{(t, s) : s \in I_{p,v}, \\
&\quad \alpha(s) \frown (t - a)W(s) \in \mathscr{E}\}
\end{aligned}
$$
는 $\mathbb{R}^2$의 열린집합이다. $f(t, s) = \exp(\alpha(s) \frown (t - a)W(s))$로 정한 $f : Q \to M$은 매끄럽다. 지수 (2)에 의해 $s$를 고정하면 $f(t, s) = \gamma_{\alpha(s),W(s)}(t - a)$이므로 이것은 측지선이고 $Q$에서 $\nabla_t\partial_tf = 0$이다. $W(0) = \gamma'(a)$이므로 $t \in [a, b]$이면 측지선 (4)의 (ii)에 의해 $(t, 0) \in Q$이고 $f(t, 0) = \gamma(t)$이다.

(4)에 의해 $\hat{J}(t) = \partial_sf(t, 0)$은 야코비 장이다. $f(a, s) = \alpha(s)$이므로 $\hat{J}(a) = \alpha'(0) = J(a)$이다. $\partial_tf(a, s) = W(s)$이므로 공변미분 (4)와 (5)에 의해
$$
\begin{aligned}
\nabla_t\hat{J}(a) &= \nabla_s\partial_tf(a, 0) \\
&= \nabla_sW(0) \\
&= Y(0) = \nabla_tJ(a)
\end{aligned}
$$
이다. (1)에 의해 $\hat{J} = J$이다. $[a, b] \times \{0\}$은 $Q$에 포함되는 콤팩트 집합이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 양수 $\delta$가 있어 그 집합의 모든 점에서 반지름이 $\delta$인 열린 공이 $Q$에 포함된다. 따라서 $[a, b] \times (-\delta, \delta) \subseteq Q$이다. $J(a) = 0$이면 $\alpha$는 상수 곡선이므로 $f(a, s) = \gamma(a)$이다.

**(6).** 한 시각 $t_0$에서 $\gamma'(t_0)$와 직교하는 단위벡터를 잡아 평행하게 늘린 것을 $E$라 하자. $\gamma'$도 평행하므로 평행 운반의 (2)에 의해 $|E|_g$와 $g(E, \gamma')$은 일정하다. $\nabla_t\nabla_t(yE) = y''E$이고, 단면곡률의 (5)의 (i)에 의해 $\gamma(t)$에서
$$
\begin{aligned}
&R(E, \gamma')\gamma' \\
&= K_g\bigl(g(\gamma', \gamma')E - g(E, \gamma')\gamma'\bigr) \\
&= K_gE
\end{aligned}
$$
이다. 따라서 $yE$가 야코비 장인 것은 정확히 $(y'' + K_gy)E = 0$일 때이고, $E$는 $0$이 아니다.
:::

## 예시와 반례

:::example[평평한 공간]
$\mathbb{R}^n$의 유도 계량에서는 $R = 0$이고 직선 $\gamma(t) = p + tv$를 따른 공변미분은 보통의 도함수입니다. 야코비 장은 $J(t) = x + ty$입니다. 직선의 족 $f(t, s) = p + sx + t(v + sy)$를 $s$로 미분하면 정확히 이것이 나옵니다. 두 직선의 간격은 일정한 비율로 변합니다.
:::

:::example[구면의 경선]
단위구면 $\mathbb{S}^2$에서 $f(t, s) = (\sin t\cos s, \sin t\sin s, \cos t)$라 합시다. $s$를 고정하면 북극에서 출발하는 큰 원이고 측지선입니다. $J(t) = \partial_sf(t, 0) = (0, \sin t, 0)$입니다. $E = e_2$는 $\gamma(t) = (\sin t, 0, \cos t)$를 따라 평행한 단위벡터장이고 $J = (\sin t)E$입니다. 단위구면의 가우스 곡률은 $1$이고([[curvature-examples|곡률의 계산]]의 (5)) $y = \sin t$는 $y'' + y = 0$을 만족합니다. 이웃한 경선은 적도까지 벌어지다가 다시 가까워져 남극에서 만납니다.
:::

:::example[원기둥]
원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$의 유도 계량에서는 $R = 0$입니다(곡률의 계산의 (5)). 원을 도는 측지선 $\gamma(t) = (\cos t, \sin t, 0)$을 따라 $E = e_3$은 평행하고, $(\alpha + \beta t)e_3$은 야코비 장입니다. 겉으로는 휘어 보이지만 이웃한 측지선의 간격은 평면에서와 똑같이 변합니다.
:::

:::counterexample[측지선이 아닌 곡선들의 족]
(4)에서 모든 $f(\cdot, s)$가 측지선이라는 조건을 빼면 안 됩니다. $\mathbb{R}^2$에서 $f(t, s) = (t, st^2)$이라 하면 $f(\cdot, 0)$은 직선이지만 $s \ne 0$인 곡선은 포물선입니다. $\partial_sf(t, 0) = (0, t^2)$이고 이것을 두 번 미분하면 $(0, 2)$이므로 야코비 장이 아닙니다.
:::

:::counterexample[상수 곡선을 따른 야코비 장]
(2)의 (i)의 뒷부분에서 $\gamma$가 상수 곡선이 아니라는 조건은 필요합니다. $\mathbb{R}^1$에서 $\gamma$가 상수 곡선이면 $(\alpha + \beta t)\gamma' = 0$뿐이지만, (iv)에 의해 $x + ty$가 모두 야코비 장입니다. 한 점에 서 있는 사람의 이웃에는 천천히 걷기 시작한 사람이 있습니다.
:::

## 확인 질문

:::check[$J$와 $\nabla_tJ$가 한 시각에 모두 $0$이면 $J$는 어떤 야코비 장인가?]
$J = 0$입니다. 값이 모두 $0$인 벡터장도 야코비 장이고 그 시각에서 값과 공변미분이 같으므로 (1)의 (i)의 유일성에 의해 둘은 같습니다. 따라서 $0$이 아닌 야코비 장이 어느 시각에 $0$이면 그 시각의 공변미분은 $0$이 아닙니다.
:::

:::check[$m = 3$이고 $\gamma$가 상수 곡선이 아닐 때, 모든 시각에서 $\gamma'$과 직교하는 야코비 장의 공간은 몇 차원인가?]
$4$차원입니다. (2)의 (ii)에 의해 이런 $J$는 정확히 한 시각 $t_0$에서 $J(t_0)$와 $\nabla_tJ(t_0)$가 모두 $\gamma'(t_0)$와 직교하는 것입니다. $\gamma'(t_0) \ne 0$이므로 두 벡터는 각각 $2$차원 공간에서 자유롭게 고를 수 있고, (1)에 의해 그 짝이 $J$ 하나를 정합니다.
:::

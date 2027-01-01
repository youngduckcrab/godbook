---
title: 에너지의 둘째 변분
title_en: Second Variation of Energy
aliases: [둘째 변분 공식, 지표 형식, 싱의 공식, second variation formula, index form, Synge's formula]
kind: theorem
field: differential-geometry
msc: ["53C22", "58E10"]
level: undergrad
summary: 측지선을 조금씩 움직일 때 에너지의 이계 미분계수는 변분장의 공변미분의 크기와 곡률로 만든 이차식에 양 끝의 항을 더한 것이다. 끝점을 고정하거나 끝점이 측지선을 따라 움직이거나 닫힌 측지선을 닫힌 곡선으로 움직이면 끝의 항이 사라진다. 가장 짧은 측지선에서는 이 이차식이 음수가 되지 않는다.
requires: [first-variation-of-energy, covariant-derivative-along-a-map, riemann-curvature-tensor, jacobi-field, uniform-normal-radius, smooth-manifold-in-rn, riemannian-metric, riemannian-geodesic, connected-space, parallel-transport, curvature-tensor-symmetries, leibniz-integral-rule, energy-of-a-curve, second-derivative-test, sectional-curvature]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Variations of arc length and energy 소절의 둘째 변분 공식 (원고 1563–1642행); Synge's theorem 소소절의 증명 (원고 1697–1723행); Bonnet–Myers diameter theorem 소소절의 증명 (원고 1970–1984행)"
    checked: original
    note: "에너지와 길이의 둘째 변분 공식이 있다. 이 항목은 에너지의 것만 싣는다. 출처의 식은 네 자리 곡률로 적혀 있고 부호의 약속을 바꾸면 (2)의 식과 같다. 출처는 매끄러운 변분을 다루고, 이 항목은 조각마다 매끄러운 변분에서도 가운데 나누는 점의 항이 지워진다는 것을 보인다. 싱의 정리의 증명은 닫힌 측지선을 따라 평행한 벡터장에서 끝의 항이 없는 식을 쓰며, (3)의 (iii)과 (6)이 이 경우이다. 보네–마이어스 정리의 증명에 나오는 sin(πt/L)와 평행한 벡터장의 곱은 예시 '구면의 호에서 부호가 바뀌는 길이'의 벡터장과 같은 꼴이다."
  - ref: bishop-riemannian-geometry
    loc: "7.1 Second Variation, pp.45–47; Theorem 7.9, p.50; Theorem 9.3, p.55"
    checked: original
    note: "끝점을 고정한 변분의 공식, 지표 형식, 야코비 장이 지표 형식을 0으로 만든다는 말이 있다. 출처의 에너지에는 1/2이 없어 앞에 2가 붙는다. 꺾인 점이 있는 변분장에 대해서는 출처가 그 점에서 변분장의 변분 방향 공변미분이 0이라는 조건을 두고, 그 점이 그리는 곡선이 측지선이면 충분하다고 적는다. (2)는 그 조건 없이 성립한다. Theorem 7.9의 증명은 닫힌 측지선을 따라 평행한 벡터장을, Theorem 9.3의 증명은 평행한 벡터장의 사인함수 배를 지표 형식에 넣으며, 둘 다 (6)의 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
조각마다 매끄러운 변분 $f$, 나누는 점, 변분장, 에너지 함수 $E_f$, 지수 변분은 [[first-variation-of-energy|에너지의 첫째 변분]], 공변미분과 조각마다 매끄러운 벡터장은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], $R$는 [[riemann-curvature-tensor|리만 곡률]], 야코비 장은 [[jacobi-field|야코비 장]], 가장 짧은 측지선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $a < b$는 실수이고 $\gamma : [a, b] \to M$은 [[riemannian-geodesic|측지선]]이다.

**지표 형식.** $V$, $W$가 $\gamma$를 따른 조각마다 매끄러운 벡터장이면
$$
\begin{aligned}
&\mathcal{I}_\gamma(V, W) = \int_a^b \bigl(g(\nabla_tV, \nabla_tW) \\
&\quad - g(R(V, \gamma')\gamma', W)\bigr)\,dt
\end{aligned}
$$
로 정하고 $\mathcal{I}_\gamma$를 $\gamma$의 **지표 형식**(index form)이라 한다. 적분할 함수는 조각마다 연속이다.

다음이 성립한다. $V$, $W$, $V_1$, $V_2$는 $\gamma$를 따른 조각마다 매끄러운 벡터장이다.

1. (대칭 쌍선형) $\mathcal{I}_\gamma(V, W) = \mathcal{I}_\gamma(W, V)$이고, 실수 $\alpha$, $\beta$에서 $\mathcal{I}_\gamma(\alpha V_1 + \beta V_2, W) = \alpha\,\mathcal{I}_\gamma(V_1, W) + \beta\,\mathcal{I}_\gamma(V_2, W)$이다.
2. (둘째 변분 공식) $f$가 변분장이 $V$인 $\gamma$의 조각마다 매끄러운 변분이고 $A(t) = \nabla_s\partial_sf(t, 0)$이면
   $$
   \begin{aligned}
   &E_f''(0) = \mathcal{I}_\gamma(V, V) \\
   &\quad + g(A(b), \gamma'(b)) \\
   &\quad - g(A(a), \gamma'(a))
   \end{aligned}
   $$
   이다. 가운데 나누는 점의 항은 없다.
3. (끝의 항이 없는 경우) 다음 가운데 어느 하나가 성립하면 $E_f''(0) = \mathcal{I}_\gamma(V, V)$이다.
   - (i) $f$가 끝점을 고정한다. 이때 $E_f'(0) = 0$이다.
   - (ii) 두 곡선 $f(a, \cdot)$과 $f(b, \cdot)$이 측지선이다. 지수 변분은 이 조건을 만족한다. 이때 $E_f'(0) = g(V, \gamma')(b) - g(V, \gamma')(a)$이다.
   - (iii) $\gamma(a) = \gamma(b)$, $\gamma'(a) = \gamma'(b)$이고 모든 $s$에서 $f(a, s) = f(b, s)$이다. 이때 $E_f'(0) = 0$이다.
4. (가장 짧은 측지선) $M$이 [[connected-space|연결]]이고 $\gamma$가 가장 짧은 측지선이면, $V(a) = 0$이고 $V(b) = 0$인 모든 조각마다 매끄러운 $V$에서 $\mathcal{I}_\gamma(V, V) \ge 0$이다.
5. (부분적분) $a = t_0 < \cdots < t_r = b$이고 $V$가 $[t_{i-1}, t_i]$마다 매끄러우면
   $$
   \begin{aligned}
   &\mathcal{I}_\gamma(V, W) \\
   &= g(\nabla_tV, W)(b) \\
   &\quad - g(\nabla_tV, W)(a) \\
   &\quad + \sum_{i=1}^{r-1} g\bigl(\nabla_tV(t_i-) \\
   &\qquad\quad - \nabla_tV(t_i+), W(t_i)\bigr) \\
   &\quad - \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g\bigl(\nabla_t\nabla_tV \\
   &\qquad\quad + R(V, \gamma')\gamma', W\bigr)\,dt
   \end{aligned}
   $$
   이다. 여기서 $\nabla_tV(t_i-)$는 왼쪽 조각에서, $\nabla_tV(t_i+)$는 오른쪽 조각에서 구한 값이다. $J$가 $\gamma$를 따른 야코비 장이면 $\mathcal{I}_\gamma(J, W) = g(\nabla_tJ, W)(b) - g(\nabla_tJ, W)(a)$이다.
6. (평행한 벡터장의 배) $P$가 $\gamma$를 따라 [[parallel-transport|평행한]] 벡터장이고 $\varphi : [a, b] \to \mathbb{R}$가 연속이며 유한 개의 작은 닫힌구간으로 나누어 각각에서 매끄러우면
   $$
   \begin{aligned}
   &\mathcal{I}_\gamma(\varphi P, \varphi P) \\
   &= \int_a^b \bigl(\varphi'(t)^2|P|_g^2 \\
   &\quad - \varphi(t)^2g(R(P, \gamma')\gamma', P)\bigr)\,dt
   \end{aligned}
   $$
   이다. $|P|_g$는 상수이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$. Let $a < b$ be real and let $\gamma : [a, b] \to M$ be a geodesic.

**The index form.** For piecewise smooth fields $V$, $W$ along $\gamma$ let $\mathcal{I}_\gamma(V, W) = \int_a^b (g(\nabla_tV, \nabla_tW) - g(R(V, \gamma')\gamma', W))\,dt$. We call $\mathcal{I}_\gamma$ the **index form** of $\gamma$. The integrand is piecewise continuous.

Let $V$, $W$, $V_1$, $V_2$ be piecewise smooth fields along $\gamma$.

1. (Symmetric and bilinear) $\mathcal{I}_\gamma(V, W) = \mathcal{I}_\gamma(W, V)$, and $\mathcal{I}_\gamma(\alpha V_1 + \beta V_2, W) = \alpha\mathcal{I}_\gamma(V_1, W) + \beta\mathcal{I}_\gamma(V_2, W)$ for real $\alpha$, $\beta$.
2. (Second variation formula) If $f$ is a piecewise smooth variation of $\gamma$ with variation field $V$ and $A(t) = \nabla_s\partial_sf(t, 0)$, then $E_f''(0) = \mathcal{I}_\gamma(V, V) + g(A(b), \gamma'(b)) - g(A(a), \gamma'(a))$. There are no terms at the interior dividing points.
3. (When the end terms vanish) If one of the following holds, then $E_f''(0) = \mathcal{I}_\gamma(V, V)$.
   - (i) $f$ fixes the endpoints. In this case $E_f'(0) = 0$.
   - (ii) The two curves $f(a, \cdot)$ and $f(b, \cdot)$ are geodesics. Exponential variations satisfy this condition. In this case $E_f'(0) = g(V, \gamma')(b) - g(V, \gamma')(a)$.
   - (iii) $\gamma(a) = \gamma(b)$, $\gamma'(a) = \gamma'(b)$, and $f(a, s) = f(b, s)$ for all $s$. In this case $E_f'(0) = 0$.
4. (Shortest geodesics) If $M$ is connected and $\gamma$ is a shortest geodesic, then $\mathcal{I}_\gamma(V, V) \ge 0$ for all piecewise smooth $V$ with $V(a) = 0$ and $V(b) = 0$.
5. (Integration by parts) If $a = t_0 < \cdots < t_r = b$ and $V$ is smooth on each $[t_{i-1}, t_i]$, then $\mathcal{I}_\gamma(V, W) = g(\nabla_tV, W)(b) - g(\nabla_tV, W)(a) + \sum_{i=1}^{r-1} g(\nabla_tV(t_i-) - \nabla_tV(t_i+), W(t_i)) - \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(\nabla_t\nabla_tV + R(V, \gamma')\gamma', W)\,dt$. Here $\nabla_tV(t_i-)$ is the value computed on the left piece and $\nabla_tV(t_i+)$ the value computed on the right piece. If $J$ is a Jacobi field along $\gamma$, then $\mathcal{I}_\gamma(J, W) = g(\nabla_tJ, W)(b) - g(\nabla_tJ, W)(a)$.
6. (Multiples of a parallel field) Let $P$ be a parallel field along $\gamma$ and let $\varphi : [a, b] \to \mathbb{R}$ be continuous and smooth on each of finitely many closed subintervals into which $[a, b]$ is divided. Then $\mathcal{I}_\gamma(\varphi P, \varphi P) = \int_a^b (\varphi'(t)^2|P|_g^2 - \varphi(t)^2g(R(P, \gamma')\gamma', P))\,dt$. The function $|P|_g$ is constant.
:::

## 직관

측지선에서는 에너지의 처음 변화율이 $0$입니다. 그러나 이것만으로는 골짜기의 바닥에 있는지 고개 위에 있는지 모릅니다. 함수 하나를 다룰 때처럼 두 번 미분해 보아야 합니다. 결과가 음수인 방향이 하나라도 있으면 그쪽으로 밀어 더 짧은 길을 찾을 수 있습니다.

지표 형식에는 서로 다투는 두 항이 있습니다. 첫째 항 $|\nabla_tV|_g^2$은 고무줄을 구불구불하게 만드는 데 드는 값이고 늘 $0$ 이상입니다. 둘째 항 $-g(R(V, \gamma')\gamma', V)$에는 곡률이 들어 있습니다. 곡률이 양수이고 $V$가 속도와 나란하지 않으면 이 항이 음수입니다. 구면의 적도를 통째로 북쪽으로 조금 밀면 원이 작아집니다. 곡률이 양수인 곳에서는 나란히 옆으로 비켜난 길이 짧아지는 것입니다. 곡률이 $0$ 이하이면 두 항이 모두 $0$ 이상입니다.

밀어 보는 길이가 길수록 천천히 밀 수 있어서 첫째 항이 작아집니다. 그래서 차원이 $2$ 이상이고 곡률이 어디에서나 어떤 양의 상수 이상인 공간에서는, 충분히 긴 측지선에서 둘째 항이 이겨 가장 짧은 길이 되지 못합니다. 곡률에서 공간의 크기를 알아내는 정리들이 이 다툼을 씁니다.

## 증명

:::idea
$E_f'(s)$의 식을 한 번 더 미분하고 $\nabla_s$와 $\nabla_t$의 순서를 바꾼다. 바꿀 때 곡률이 나오고, 남는 $\nabla_t\nabla_s\partial_sf$의 항은 $\gamma$가 측지선이어서 $t$로 미분한 꼴이 된다.
:::

:::hint
$\nabla_s\partial_sf(t_i, 0)$은 왼쪽 조각에서 구해도 오른쪽 조각에서 구해도 같다. $\gamma'$도 $t_i$에서 연속이다.
:::

:::hint
(4)에서는 $V$가 주는 지수 변분의 에너지가 $s = 0$에서 가장 작다는 것을 먼저 보이라.
:::

:::proof
"공변미분 (n)"은 사상을 따른 공변미분, "대칭 (n)"은 [[curvature-tensor-symmetries|곡률의 대칭]], "첫째 변분 (n)"은 에너지의 첫째 변분의 번호이다.

**(1).** 대칭 (4), (1), (2)를 차례로 쓰면
$$
\begin{aligned}
&g(R(V, \gamma')\gamma', W) \\
&= g(R(\gamma', W)V, \gamma') \\
&= -g(R(W, \gamma')V, \gamma') \\
&= g(R(W, \gamma')\gamma', V)
\end{aligned}
$$
이다. 나머지는 공변미분과 적분의 선형성이다.

**(2).** $f$의 나누는 점을 $t_0, \dots, t_r$이라 하자. 첫째 변분 (2)에서처럼 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $E_f'(s)$의 식에서 적분 안을 $s$로 미분할 수 있다. 공변미분 (3), (4)와 리만 곡률의 (3)의 (ii)에 의해 조각마다
$$
\begin{aligned}
&\partial_s\,g(\nabla_t\partial_sf, \partial_tf) \\
&= g(\nabla_s\nabla_t\partial_sf, \partial_tf) \\
&\quad + g(\nabla_t\partial_sf, \nabla_s\partial_tf) \\
&= g(\nabla_t\nabla_s\partial_sf, \partial_tf) \\
&\quad + g(R(\partial_sf, \partial_tf)\partial_sf, \partial_tf) \\
&\quad + |\nabla_t\partial_sf|_g^2
\end{aligned}
$$
이다. $s = 0$으로 둔다. 대칭 (2)에 의해 가운데 항은 $-g(R(V, \gamma')\gamma', V)$이다. $\nabla_t\gamma' = 0$이므로 첫 항은 $g(\nabla_tA, \gamma') = g(A, \gamma')'$이다. 따라서
$$
\begin{aligned}
&E_f''(0) = \mathcal{I}_\gamma(V, V) \\
&\quad + \sum_{i=1}^{r}\int_{t_{i-1}}^{t_i} g(A, \gamma')'\,dt
\end{aligned}
$$
이다. 첫째 변분 (1)에 의해 $t_i$에서 $A$의 값은 왼쪽 조각과 오른쪽 조각에서 같고, $\gamma'$은 연속이다. 따라서 $g(A, \gamma')$은 $[a, b]$에서 연속이고 합은 $g(A, \gamma')(b) - g(A, \gamma')(a)$이다.

**(3).** $\gamma$가 측지선이므로 첫째 변분 (2)에서 $E_f'(0) = g(V, \gamma')(b) - g(V, \gamma')(a)$이다. $A(a)$는 곡선 $f(a, \cdot)$의 속도의 $0$에서의 공변미분이고 $A(b)$도 같다(첫째 변분 (1)). (i) 두 곡선은 상수 곡선이므로 $V(a) = A(a) = 0$이고 $V(b) = A(b) = 0$이다. (ii) 측지선의 정의에 의해 $A(a) = 0$이고 $A(b) = 0$이다. 지수 변분이 조건을 만족하는 것은 첫째 변분 (3)이다. (iii) 두 곡선이 같으므로 $V(a) = V(b)$, $A(a) = A(b)$이고 $\gamma'(a) = \gamma'(b)$이므로 양 끝의 항이 서로 지워진다.

**(4).** $V$가 주는 지수 변분을 $f$라 하자. $V(a) = 0$이고 $V(b) = 0$이므로 $f$는 끝점을 고정한다. $\gamma$의 속력은 일정하므로 [[energy-of-a-curve|곡선의 에너지와 길이]]의 (4)에 의해 모든 $s$에서 $E_f(0) \le E_f(s)$이다. (3)의 (i)에 의해 $E_f'(0) = 0$이고 $E_f''(0) = \mathcal{I}_\gamma(V, V)$이다. 이것이 음수라면 [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $0$에 가까운 $s \ne 0$에서 $E_f(s) < E_f(0)$이 되어 모순이다.

**(5).** 점을 더 넣어 $W$도 $[t_{i-1}, t_i]$마다 매끄럽다고 하자. 더 넣은 점에서는 $\nabla_tV(t_i-) = \nabla_tV(t_i+)$이므로 합은 바뀌지 않는다. 조각마다
$$
\begin{aligned}
&g(\nabla_tV, \nabla_tW) \\
&= g(\nabla_tV, W)' - g(\nabla_t\nabla_tV, W)
\end{aligned}
$$
이다. 적분하고 $W(t_i)$를 포함한 항을 모으면 첫 식이다. $J$는 $[a, b]$에서 매끄럽고 야코비 방정식을 만족하므로 가운데의 합과 적분이 $0$이다.

**(6).** 조각마다 $\nabla_t(\varphi P) = \varphi'P$이고 $R$는 첫째 자리에서, $g$는 둘째 자리에서 선형이다. $|P|_g$가 상수인 것은 평행 운반의 (2)이다.
:::

## 예시와 반례

:::example[적도를 북쪽으로 밀기]
단위구면 $\mathbb{S}^2$의 적도 $\gamma(t) = (\cos t, \sin t, 0)$($0 \le t \le 2\pi$)에서 $P = e_3$은 평행합니다. $P$가 주는 지수 변분은 $f(t, s) = (\cos s\cos t, \cos s\sin t, \sin s)$, 곧 위도원들입니다. $E_f(s) = \pi\cos^2s$이므로 $E_f''(0) = -2\pi$입니다. 단면곡률이 $1$이므로 (6)에서 $\varphi = 1$로 두면 $\mathcal{I}_\gamma(P, P) = -2\pi$이고, (3)의 (iii)과 맞습니다.
:::

:::example[구면의 호에서 부호가 바뀌는 길이]
단위구면의 적도를 길이 $L$만큼 가는 호 $[0, L]$에서 $V = \sin(\pi t/L)e_3$이라 합시다. (6)에 의해
$$
\begin{aligned}
\mathcal{I}_\gamma(V, V) &= \frac{\pi^2}{L^2} \cdot \frac{L}{2} - \frac{L}{2} \\
&= \frac{\pi^2 - L^2}{2L}
\end{aligned}
$$
입니다. $L < \pi$이면 양수, $L = \pi$이면 $0$, $L > \pi$이면 음수입니다. 반 바퀴를 넘는 호는 (4)에 의해 가장 짧은 측지선이 아닙니다.
:::

:::example[곡률이 $0$ 이하일 때]
$K_g \le 0$이면 [[sectional-curvature|단면곡률]]의 (1)의 (iii)에 의해 $g(R(V, \gamma')\gamma', V) \le 0$이므로 모든 $V$에서 $\mathcal{I}_\gamma(V, V) \ge 0$입니다. 평면에서는 $\mathcal{I}_\gamma(V, V) = \int_a^b \lVert V' \rVert^2\,dt$입니다.
:::

:::counterexample[끝의 항을 빼면 안 되는 경우]
$\mathbb{R}^2$에서 $\gamma(t) = (t, 0)$($0 \le t \le 1$)과 $f(t, s) = (t + ts^2, 0)$을 생각합시다. 변분장은 $0$이므로 $\mathcal{I}_\gamma(V, V) = 0$입니다. 그러나 $E_f(s) = \frac{1}{2}(1 + s^2)^2$이므로 $E_f''(0) = 2$입니다. $A(t) = (2t, 0)$이고 (2)의 끝의 항 $g(A(1), \gamma'(1)) = 2$가 이 차이입니다.
:::

:::counterexample[지표 형식이 $0$ 이상이어도 가장 짧지 않을 수 있다]
(4)의 거꾸로는 성립하지 않습니다. 원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$에서는 $R = 0$이므로 모든 측지선에서 지표 형식이 $0$ 이상입니다. 그러나 원을 따라 $3\pi/2$만큼 도는 측지선은 반대쪽으로 $\pi/2$만큼 도는 곡선보다 깁니다. 둘째 변분은 이웃한 곡선만 비교하기 때문에 멀리 떨어진 짧은 길을 알지 못합니다.
:::

## 확인 질문

:::check[$E_f''(0)$은 변분장 $V$만으로 정해지는가?]
일반적으로는 아닙니다. (2)에는 $A = \nabla_s\partial_sf(\cdot, 0)$의 양 끝 값이 들어 있습니다. 그러나 (3)의 세 경우에는 $\mathcal{I}_\gamma(V, V)$와 같으므로 $V$만으로 정해집니다. 구간의 안쪽에서 $A$가 무엇인지는 어느 경우에도 상관없습니다.
:::

:::check[$J$가 야코비 장이고 $J(a) = 0$, $J(b) = 0$이면 $\mathcal{I}_\gamma(J, J)$는 얼마인가?]
$0$입니다. (5)에서 $W = J$로 두면 $g(\nabla_tJ, J)$가 양 끝에서 $0$입니다. 구면의 호의 예에서 $L = \pi$인 경우가 그렇습니다. $\sin t\,e_3$은 야코비 장입니다.
:::

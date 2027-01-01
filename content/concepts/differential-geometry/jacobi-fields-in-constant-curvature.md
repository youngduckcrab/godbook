---
title: 상수곡률에서의 야코비 장
title_en: Jacobi Fields in Constant Curvature
aliases: [상수곡률 공간의 지수 사상, 상수곡률의 극좌표, Jacobi fields in spaces of constant curvature, metric in normal coordinates of constant curvature]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 단면곡률이 일정하면 야코비 장을 사인, 일차식, 쌍곡사인으로 모두 쓸 수 있다. 따라서 지수 사상의 미분이 벡터의 내적을 어떻게 바꾸는지가 곡률과 거리만으로 정해진다.
requires: [jacobi-field, parallel-transport, sectional-curvature, exponential-map-of-a-riemannian-manifold, riemannian-geodesic, smooth-manifold-in-rn, riemannian-metric, derivatives-of-cosine-and-sine, hyperbolic-cosine-and-sine, periodicity-of-trigonometric-functions, intermediate-value-theorem, jacobi-fields-and-exponential-map, injective-iff-surjective-equal-dimension, curvature-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Jacobi fields 소절의 상수곡률의 예 (원고 950–981행)"
    checked: original
    note: "속력이 1이고 속도와 직교하며 출발점에서 0인 야코비 장의 세 식이 있다. 출처는 차원이 3 이상인 경우로 적었지만 계산은 차원을 쓰지 않으며, 이 항목은 모든 차원에서 적는다. 처음 값이 0이 아닌 경우와 속력이 1이 아닌 경우도 함께 적는다. (3)은 이 식을 지수 사상의 미분으로 옮긴 것이다."
  - ref: bishop-riemannian-geometry
    loc: "5.3 Length and Energy, Example 5.14, Example 5.15, Example 5.16, p.34"
    checked: original
    note: "유클리드 공간, 반지름이 1인 구면, 쌍곡기하에서 야코비 방정식이 성분마다 어떤 방정식이 되는지 적혀 있다. 이 항목은 그 방정식들을 하나의 함수로 푼다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "3. The distance function from a point, pp.14–16; 4. Applications, Proposition 4.1, pp.16–17"
    checked: original
    note: "(1)의 함수를 같은 기호로 정하고, 단면곡률이 k로 일정하면 계량이 극좌표에서 dr²와, 단위구면의 계량에 그 함수의 제곱을 곱한 것의 합이 된다는 것을 거리함수의 헤세 형식으로 증명한다. (3)은 같은 내용을 지수 사상의 미분으로 적고 야코비 장으로 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
야코비 장은 [[jacobi-field|야코비 장]], 평행 운반 $\Pi^\gamma_{t_0, t}$는 [[parallel-transport|평행 운반]], 상수곡률은 [[sectional-curvature|단면곡률]], 지수 사상 $\exp_p$와 구간 $I_{p,u}$, 최대 측지선 $\gamma_{p,u}$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]]과 [[riemannian-geodesic|리만 측지선]]의 것이다.

**함수 $\operatorname{sn}_k$.** 실수 $k$와 $t$에 대하여
$$
\begin{aligned}
&\operatorname{sn}_k(t) \\
&= \begin{cases}
\dfrac{\sin(\sqrt{k}\,t)}{\sqrt{k}} & (k > 0) \\[2mm]
t & (k = 0) \\[1mm]
\dfrac{\sinh(\sqrt{-k}\,t)}{\sqrt{-k}} & (k < 0)
\end{cases}
\end{aligned}
$$
로 정한다. 도함수 $\operatorname{sn}_k'(t)$는 차례로 $\cos(\sqrt{k}\,t)$, $1$, $\cosh(\sqrt{-k}\,t)$이다.

$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고, $(M, g)$가 상수곡률 $k$를 갖는다고 하자. $m = 1$이면 이 가정은 모든 $k$에서 성립한다. 다음이 성립한다.

1. (함수의 성질) $\operatorname{sn}_k$는 매끄럽고 $\operatorname{sn}_k(0) = 0$, $\operatorname{sn}_k'(0) = 1$, $\operatorname{sn}_k'' = -k\operatorname{sn}_k$이다. $k \le 0$이면 모든 $t > 0$에서 $\operatorname{sn}_k(t) > 0$이다. $k > 0$이면 $0 < t < \pi/\sqrt{k}$에서 $\operatorname{sn}_k(t) > 0$이고, $\operatorname{sn}_k(t) = 0$인 것은 정확히 $t = j\pi/\sqrt{k}$인 정수 $j$가 있을 때이다.
2. (야코비 장) $I$가 점이 둘 이상인 구간이고 $\gamma : I \to M$이 속력이 $c \ge 0$인 측지선이며 $t_0 \in I$라 하자. $\xi$, $\eta$가 실수이고 $x, y \in T_{\gamma(t_0)}M$이 $\gamma'(t_0)$와 직교하면, $J(t_0) = \xi\gamma'(t_0) + x$이고 $\nabla_tJ(t_0) = \eta\gamma'(t_0) + y$인 야코비 장은 $\kappa = kc^2$, $\tau = t - t_0$로 쓸 때
   $$
   \begin{aligned}
   &J(t) = (\xi + \eta\tau)\gamma'(t) \\
   &\quad + \operatorname{sn}_\kappa'(\tau)\,\Pi^\gamma_{t_0, t}(x) \\
   &\quad + \operatorname{sn}_\kappa(\tau)\,\Pi^\gamma_{t_0, t}(y)
   \end{aligned}
   $$
   이다.
3. (지수 사상의 미분) $p \in M$, $u \in T_pM$, $|u|_g = 1$이고 $t \in I_{p,u}$, $t > 0$이라 하자. $w = \lambda u + x$이고 $\lambda$는 실수, $x \in T_pM$은 $u$와 직교하면, $\gamma = \gamma_{p,u}$로 쓸 때
   $$
   \begin{aligned}
   &d_{tu}\exp_p(w) = \lambda\gamma'(t) \\
   &\quad + \frac{\operatorname{sn}_k(t)}{t}\,\Pi^\gamma_{0, t}(x)
   \end{aligned}
   $$
   이다. 따라서 $w' = \lambda'u + x'$도 이런 꼴이면 $q = \gamma(t)$에서
   $$
   \begin{aligned}
   &g_q\bigl(d_{tu}\exp_p(w), \\
   &\qquad d_{tu}\exp_p(w')\bigr) \\
   &= \lambda\lambda' + \frac{\operatorname{sn}_k(t)^2}{t^2}\,g_p(x, x')
   \end{aligned}
   $$
   이다. 특히 $w$가 $u$와 직교하면 $|d_{tu}\exp_p(w)|_g = t^{-1}|\operatorname{sn}_k(t)|\,|w|_g$이다.
4. (미분이 동형사상인 곳) (3)에서 $m = 1$이거나 $k \le 0$이면 $d_{tu}\exp_p$는 동형사상이다. $m \ge 2$이고 $k > 0$이면 $d_{tu}\exp_p$가 동형사상이 아닌 것은 정확히 $t = j\pi/\sqrt{k}$인 자연수 $j$가 있을 때이고, 그때 핵은 $u$와 직교하는 벡터 전체이다.
:::

:::english
**The function $\operatorname{sn}_k$.** For real $k$ and $t$ let $\operatorname{sn}_k(t)$ be $\sin(\sqrt{k}t)/\sqrt{k}$ if $k > 0$, $t$ if $k = 0$, and $\sinh(\sqrt{-k}t)/\sqrt{-k}$ if $k < 0$. Its derivative $\operatorname{sn}_k'(t)$ is $\cos(\sqrt{k}t)$, $1$, $\cosh(\sqrt{-k}t)$ respectively.

Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$ of constant curvature $k$. If $m = 1$, this assumption holds for every $k$.

1. (Properties of the function) $\operatorname{sn}_k$ is smooth, $\operatorname{sn}_k(0) = 0$, $\operatorname{sn}_k'(0) = 1$ and $\operatorname{sn}_k'' = -k\operatorname{sn}_k$. If $k \le 0$, then $\operatorname{sn}_k(t) > 0$ for all $t > 0$. If $k > 0$, then $\operatorname{sn}_k(t) > 0$ for $0 < t < \pi/\sqrt{k}$, and $\operatorname{sn}_k(t) = 0$ if and only if $t = j\pi/\sqrt{k}$ for some integer $j$.
2. (Jacobi fields) Let $I$ be an interval with more than one point, $\gamma : I \to M$ a geodesic of speed $c \ge 0$ and $t_0 \in I$. Let $\xi$, $\eta$ be real and let $x, y \in T_{\gamma(t_0)}M$ be orthogonal to $\gamma'(t_0)$. With $\kappa = kc^2$ and $\tau = t - t_0$, the Jacobi field with $J(t_0) = \xi\gamma'(t_0) + x$ and $\nabla_tJ(t_0) = \eta\gamma'(t_0) + y$ is $J(t) = (\xi + \eta\tau)\gamma'(t) + \operatorname{sn}_\kappa'(\tau)\Pi^\gamma_{t_0, t}(x) + \operatorname{sn}_\kappa(\tau)\Pi^\gamma_{t_0, t}(y)$.
3. (The derivative of the exponential map) Let $p \in M$, $u \in T_pM$, $|u|_g = 1$, $t \in I_{p,u}$ and $t > 0$. If $w = \lambda u + x$ with $\lambda$ real and $x \in T_pM$ orthogonal to $u$, then with $\gamma = \gamma_{p,u}$ we have $d_{tu}\exp_p(w) = \lambda\gamma'(t) + t^{-1}\operatorname{sn}_k(t)\Pi^\gamma_{0, t}(x)$. Hence if $w' = \lambda'u + x'$ is also of this form, then at $q = \gamma(t)$ we have $g_q(d_{tu}\exp_p(w), d_{tu}\exp_p(w')) = \lambda\lambda' + t^{-2}\operatorname{sn}_k(t)^2g_p(x, x')$. In particular $|d_{tu}\exp_p(w)|_g = t^{-1}|\operatorname{sn}_k(t)||w|_g$ if $w$ is orthogonal to $u$.
4. (Where the derivative is an isomorphism) In (3), if $m = 1$ or $k \le 0$, then $d_{tu}\exp_p$ is an isomorphism. If $m \ge 2$ and $k > 0$, then $d_{tu}\exp_p$ fails to be an isomorphism if and only if $t = j\pi/\sqrt{k}$ for some natural number $j$, and then its kernel consists of all vectors orthogonal to $u$.
:::

## 직관

한 점에서 사방으로 길이 $t$만큼 걸어간 사람들이 둥글게 서 있다고 합시다. 평평한 땅에서는 이웃과의 간격이 $t$에 비례합니다. 구면에서는 $\sin t$에 비례해서, 처음에는 벌어지다가 적도를 지나면 다시 좁아지고 반대편에서 모두 만납니다. 쌍곡평면에서는 $\sinh t$에 비례해서 아주 빠르게 벌어집니다. 세 경우를 한 기호 $\operatorname{sn}_k$로 적은 것이 이 항목입니다.

왜 이렇게 간단할까요? 곡률이 어디에서나 모든 방향으로 같으면 야코비 방정식 $J'' = -kJ$가 어느 측지선에서나 똑같은 식이 됩니다. 방향이 서로 섞이지도 않습니다. 그래서 평행하게 옮긴 벡터에 함수 하나를 곱하면 풀이가 됩니다.

(3)은 접공간의 지도에서 실제 내적을 읽는 법입니다. 가운데에서 멀어지는 방향은 그대로 재고, 옆 방향은 $\operatorname{sn}_k(t)/t$를 곱해 잽니다. 이 규칙에는 점 $p$도 다양체의 이름도 나오지 않습니다. 곡률과 차원이 같은 두 공간은 가까운 곳에서는 지도를 구별할 수 없습니다.

## 증명

:::idea
상수곡률이면 속도와 직교하는 $J$에 대하여 $R(J, \gamma')\gamma' = kc^2J$이다. 평행한 벡터장에 $\operatorname{sn}_\kappa$나 $\operatorname{sn}_\kappa'$을 곱한 것을 방정식에 넣어 보고 유일성을 쓴다. (3)은 지수 사상의 미분을 야코비 장으로 읽는 것이다.
:::

:::hint
$\operatorname{sn}_\kappa'$도 $y'' = -\kappa y$를 만족하고, $0$에서의 값은 $1$, 도함수는 $0$이다.
:::

:::proof
**(1).** 매끄럽다는 것과 도함수의 식은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2)와 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에서 나온다. $k > 0$이면 $\operatorname{sn}_k''(t) = -\sqrt{k}\sin(\sqrt{k}\,t) = -k\operatorname{sn}_k(t)$이고, $k < 0$이면 $\operatorname{sn}_k''(t) = \sqrt{-k}\sinh(\sqrt{-k}\,t) = -k\operatorname{sn}_k(t)$이다. $k \le 0$일 때의 부호는 쌍곡코사인과 쌍곡사인의 (3)의 (ii)이다. $k > 0$일 때의 영점은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)이다. $\operatorname{sn}_k$는 $0 < t < \pi/\sqrt{k}$에서 $0$이 되지 않고, $\operatorname{sn}_k'(0) = 1$이므로 작은 $t > 0$에서 양수이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 이 구간 전체에서 양수이다.

**(2).** 오른쪽을 $J$라 하고 $X(t) = \Pi^\gamma_{t_0, t}(x)$, $Y(t) = \Pi^\gamma_{t_0, t}(y)$라 하자. $X$, $Y$, $\gamma'$은 평행하므로 $X$와 $Y$는 모든 시각에서 $\gamma'$과 직교한다(평행 운반의 (2)). 단면곡률의 (3)에 의해
$$
\begin{aligned}
&R(X, \gamma')\gamma' \\
&= k\bigl(g(\gamma', \gamma')X - g(X, \gamma')\gamma'\bigr) \\
&= \kappa X
\end{aligned}
$$
이고 $Y$도 같다. $(\xi + \eta\tau)\gamma'$은 야코비 장이다(야코비 장의 (2)의 (i)). $X$와 $Y$가 평행하므로
$$
\begin{aligned}
&\nabla_t\nabla_t\bigl(\operatorname{sn}_\kappa(\tau)Y\bigr) \\
&= \operatorname{sn}_\kappa''(\tau)Y = -\kappa\operatorname{sn}_\kappa(\tau)Y \\
&= -R\bigl(\operatorname{sn}_\kappa(\tau)Y, \gamma'\bigr)\gamma'
\end{aligned}
$$
이고, $(\operatorname{sn}_\kappa')'' = (\operatorname{sn}_\kappa'')' = -\kappa\operatorname{sn}_\kappa'$이므로 $\operatorname{sn}_\kappa'(\tau)X$도 같다. 따라서 $J$는 야코비 장이다. $\operatorname{sn}_\kappa(0) = 0$, $\operatorname{sn}_\kappa'(0) = 1$, $\operatorname{sn}_\kappa''(0) = 0$이므로 $J(t_0) = \xi\gamma'(t_0) + x$이고 $\nabla_tJ(t_0) = \eta\gamma'(t_0) + y$이다. 이런 야코비 장은 하나뿐이다(야코비 장의 (1)의 (i)).

**(3).** [[jacobi-fields-and-exponential-map|지수 사상의 미분과 야코비 장]]의 (1)에 의해 $d_{tu}\exp_p(w) = t^{-1}J(t)$이고, $J$는 $J(0) = 0$, $\nabla_tJ(0) = w = \lambda\gamma'(0) + x$인 야코비 장이다. (2)에서 $t_0 = 0$, $c = 1$, $\xi = 0$, $\eta = \lambda$로 두고 거기의 $x$를 $0$, $y$를 지금의 $x$로 두면 $J(t) = \lambda t\gamma'(t) + \operatorname{sn}_k(t)\Pi^\gamma_{0, t}(x)$이다. $\gamma'(t)$는 단위벡터이고 $\Pi^\gamma_{0, t}(x)$, $\Pi^\gamma_{0, t}(x')$과 직교하며 평행 운반은 내적을 지키므로 내적의 식이 나온다.

**(4).** $T_pM$의 벡터는 모두 $w = \lambda u + x$로 쓰이고 $x$는 $u$와 직교한다. (3)에 의해
$$
\begin{aligned}
&|d_{tu}\exp_p(w)|_g^2 \\
&\quad = \lambda^2 + \frac{\operatorname{sn}_k(t)^2}{t^2}|x|_g^2
\end{aligned}
$$
이다. $m = 1$이면 $x = 0$이므로 이것이 $0$이면 $w = 0$이다. $\operatorname{sn}_k(t) \ne 0$이면 이것이 $0$일 때 $\lambda = 0$이고 $x = 0$이므로 역시 $w = 0$이다. $m \ge 2$이고 $\operatorname{sn}_k(t) = 0$이면 핵은 $\lambda = 0$인 벡터 전체이고 이것은 $\{0\}$이 아니다. 두 공간의 차원이 같으므로 단사이면 동형사상이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). 나머지는 (1)에서 나온다.
:::

## 예시와 반례

:::example[반지름이 다른 구면]
반지름이 $\rho$인 구면은 상수곡률 $\rho^{-2}$을 가지므로([[curvature-examples|곡률의 계산]]의 (5)) $\operatorname{sn}_k(t) = \rho\sin(t/\rho)$입니다. 북극에서 거리 $t$인 점들이 이루는 위도원의 반지름이 바로 $\rho\sin(t/\rho)$입니다. $t = \pi\rho$이면 남극이고 $\operatorname{sn}_k$는 $0$입니다.
:::

:::example[쌍곡평면]
상반평면은 상수곡률 $-1$을 가집니다(곡률의 계산의 (3)). 단위 속력 측지선 $\gamma(t) = (0, \exp(t))$를 따라 $E(t) = \exp(t)e_1$은 평행한 단위벡터장이고, $\sinh t\,E(t)$는 $0$에서 $0$인 야코비 장입니다. 이웃한 측지선의 간격이 $\sinh t$로 벌어지므로 평면의 $t$보다 훨씬 빠릅니다. $t = 5$이면 $\sinh t$는 약 $74.2$입니다.
:::

:::counterexample[반 바퀴를 넘으면 절댓값이 필요하다]
$k = 1$이고 $t = 3\pi/2$이면 $\operatorname{sn}_1(t) = -1$입니다. (3)의 마지막 식에서 절댓값을 빼면 길이가 음수가 됩니다. 구면에서 남극을 지나면 이웃한 측지선이 반대쪽으로 벌어지므로 $d_{tu}\exp_p(w)$의 방향이 평행하게 옮긴 $w$의 방향과 반대가 됩니다.
:::

:::counterexample[곡률이 일정하지 않으면 한 함수로 쓸 수 없다]
$\mathbb{S}^2 \frown \mathbb{R}^1$에서 $\mathbb{S}^2$의 큰 원을 단위 속력으로 도는 측지선을 생각합시다. 속도와 구면의 접벡터가 이루는 평면의 단면곡률은 $1$이고, 속도와 $\mathbb{R}^1$의 방향이 이루는 평면의 단면곡률은 $0$입니다(곡률의 계산의 (4)의 (ii)). 출발점에서 $0$이고 처음 공변미분이 단위벡터인 야코비 장의 크기는 앞의 방향에서는 $|\sin t|$, 뒤의 방향에서는 $|t|$입니다. 같은 측지선에서도 방향에 따라 간격이 다르게 변합니다.
:::

## 확인 질문

:::check[$t$가 $0$에 가까워지면 (3)의 식은 어떻게 되는가?]
$\operatorname{sn}_k(0) = 0$, $\operatorname{sn}_k'(0) = 1$이므로 $\operatorname{sn}_k(t)/t$는 $1$로 수렴합니다. $d_{tu}\exp_p$는 내적을 거의 그대로 지키고, 이것은 $d_0\exp_p$가 항등사상이라는 지수 사상의 (3)과 맞습니다. 식을 $t = 0$에 그대로 넣을 수는 없어서 $t > 0$이라고 적었습니다.
:::

:::check[속력이 $2$이고 $k = 1$인 측지선에서 출발점에서 $0$이고 속도와 직교하는 $0$이 아닌 야코비 장은 언제 처음 다시 $0$이 되는가?]
$\kappa = kc^2 = 4$이므로 $\operatorname{sn}_4(t) = \frac{1}{2}\sin 2t$이고 처음 다시 $0$이 되는 시각은 $\pi/2$입니다. 그때까지 간 길이는 $2 \cdot \pi/2 = \pi$이고, 단위 속력일 때와 같습니다.
:::

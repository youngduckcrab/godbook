---
title: 켤레점을 지난 측지선은 가장 짧지 않다
title_en: Geodesics Do Not Minimize beyond Conjugate Points
aliases: [켤레점 너머의 측지선, geodesics do not minimize past conjugate points, Jacobi's theorem on conjugate points]
kind: theorem
field: differential-geometry
msc: ["53C22", "58E10"]
level: undergrad
summary: 측지선이 출발점의 켤레점을 지나 더 나아가면, 그 측지선에 얼마든지 가까우면서 끝점이 같고 더 짧은 곡선이 있다. 따라서 가장 짧은 측지선의 안쪽에는 출발점의 켤레점이 없다.
requires: [conjugate-points-along-a-geodesic, second-variation-of-energy, covariant-derivative-along-a-map, length-in-a-riemannian-metric, riemannian-distance, uniform-normal-radius, connected-space, smooth-manifold-in-rn, riemannian-metric, riemannian-geodesic, jacobi-field, parallel-transport, first-variation-of-energy, second-derivative-test, energy-of-a-curve]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Conjugate points 소소절의 마지막 정리와 그 앞의 설명 (원고 1826–1909행)"
    checked: original
    note: "진술과 증명의 뼈대가 같다. 켤레 시각까지는 야코비 장이고 그 뒤는 0인 벡터장에 꺾인 점의 안쪽을 향하는 벡터장을 조금 더한다. 출처는 길이의 둘째 변분을 쓰고, 이 항목은 에너지의 둘째 변분을 쓴 뒤 길이와 에너지의 부등식으로 옮긴다. 가까운 곡선이라는 것을 거리로 잰 (2)의 꼴은 지수 변분의 식에서 얻는다. 정리 앞의 설명은 켤레점을 지난 구면의 측지선을 옆으로 조금 밀면 짧아진다고 적으며, 예시 '구면의 큰 원'과 같은 내용이다."
  - ref: bishop-riemannian-geometry
    loc: "7. Conjugate Points, 7.1 Second Variation, Theorem 7.3, p.46, Theorem 7.4, pp.47–48"
    checked: original
    note: "(3)의 첫 문장이 있다. 출처는 먼저 야코비 장으로 만든 꺾인 곡선의 모서리를 잘라 길이를 줄이는 양을 어림하고, pp.47–48에서 다시 증명한다. 뒤의 증명은 켤레점까지는 야코비 장이고 그 뒤는 0인 벡터장을, 켤레점 둘레에서 다른 야코비 장으로 바꾸어 지표 형식을 음수로 만든다. 음수인 까닭은 Theorem 7.4의 기본 부등식이다. 이 항목은 어림과 기본 부등식을 쓰지 않고 꺾인 점의 안쪽을 향하는 벡터장을 더해 (1)을 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
켤레 시각은 [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]], 지표 형식 $\mathcal{I}_\gamma$는 [[second-variation-of-energy|에너지의 둘째 변분]], 조각마다 매끄러운 곡선과 벡터장은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], 가장 짧은 측지선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $a < c < b$는 실수이고 $\gamma : [a, b] \to M$은 [[riemannian-geodesic|측지선]]이며, $c$는 $\gamma$를 따른 $a$의 켤레 시각이다.

다음이 성립한다.

1. (지표 형식이 음수인 방향) $\gamma$를 따른 조각마다 매끄러운 벡터장 $X$가 있어 $X(a) = 0$, $X(b) = 0$이고 $\mathcal{I}_\gamma(X, X) < 0$이다.
2. (가까운 더 짧은 곡선) 모든 양수 $\eta$에 대하여 조각마다 매끄러운 곡선 $\sigma : [a, b] \to M$이 있어 $\sigma(a) = \gamma(a)$, $\sigma(b) = \gamma(b)$이고, $\ell_g(\sigma) < \ell_g(\gamma)$이며, 모든 $t \in [a, b]$에서 $d_g(\sigma(t), \gamma(t)) < \eta$이다.
3. (가장 짧은 측지선) $\ell_g(\gamma) > d_g(\gamma(a), \gamma(b))$이다. 곧 $[a, b]$에서 정한 가장 짧은 측지선을 따른 $a$의 켤레 시각은 있더라도 $b$뿐이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$. Let $a < c < b$ be real, let $\gamma : [a, b] \to M$ be a geodesic, and let $c$ be a conjugate time of $a$ along $\gamma$.

1. (A direction in which the index form is negative) There is a piecewise smooth field $X$ along $\gamma$ with $X(a) = 0$, $X(b) = 0$ and $\mathcal{I}_\gamma(X, X) < 0$.
2. (Shorter curves nearby) For every $\eta > 0$ there is a piecewise smooth curve $\sigma : [a, b] \to M$ with $\sigma(a) = \gamma(a)$, $\sigma(b) = \gamma(b)$, $\ell_g(\sigma) < \ell_g(\gamma)$, and $d_g(\sigma(t), \gamma(t)) < \eta$ for all $t \in [a, b]$.
3. (Shortest geodesics) $\ell_g(\gamma) > d_g(\gamma(a), \gamma(b))$. In other words, along a shortest geodesic defined on $[a, b]$ the only possible conjugate time of $a$ is $b$.
:::

## 직관

북극에서 출발해 남극을 지나 조금 더 간다고 합시다. 북극에서 남극까지 가는 길은 어느 경선으로 가도 길이가 같습니다. 그러니 처음에는 이웃한 경선으로 남극까지 간 다음 원래 길로 갈아타도 전체 길이는 그대로입니다. 그런데 갈아타는 곳에서 길이 꺾입니다. 꺾인 길은 모서리를 잘라 더 짧게 만들 수 있습니다. 따라서 원래 길은 가장 짧지 않습니다.

일반적인 측지선에서는 이웃한 측지선이 켤레점에서 정확히 만나지는 않고, 일차 어림에서만 만납니다. 그래서 길이가 같다는 말도 어림일 뿐이고, 모서리를 잘라 아끼는 길이가 그 오차보다 큰지 따져야 합니다. 둘째 변분이 이 비교를 정확하게 해 줍니다. 켤레점까지는 야코비 장이고 그 뒤에서는 $0$인 벡터장 $V$의 지표 형식은 정확히 $0$입니다. 여기에 모서리의 안쪽을 향하는 벡터장을 아주 조금 더하면 값이 음수가 됩니다.

변분법의 [[jacobi-necessary-condition|야코비 필요조건]]도 같은 생각입니다. 거기서는 함수의 그래프를 움직이고, 여기서는 측지선을 움직입니다.

## 증명

:::idea
$c$까지는 야코비 장 $J$, 그 뒤는 $0$인 벡터장 $V$를 잡으면 $\mathcal{I}_\gamma(V, V) = 0$이다. $V$는 $c$에서 꺾이므로, $c$에서 $-\nabla_tJ(c)$ 방향인 $W$를 조금 더하면 일차항이 음수가 되어 지표 형식이 음수가 된다.
:::

:::hint
$\mathcal{I}_\gamma(V + \varepsilon W, V + \varepsilon W)$를 $\varepsilon$의 이차식으로 쓰라.
:::

:::hint
에너지가 줄면 길이가 준다. $\gamma$의 속력은 일정하지만 움직인 곡선의 속력은 일정하지 않아도 된다.
:::

:::proof
"둘째 변분 (n)"은 에너지의 둘째 변분의 번호이다.

**(1).** $J$를 $J(a) = 0$, $J(c) = 0$이고 $0$이 아닌 $\gamma$를 따른 야코비 장이라 하자. $z = \nabla_tJ(c)$라 하면 $z \ne 0$이다. $z = 0$이면 $J(c) = 0$이므로 [[jacobi-field|야코비 장]]의 (1)의 (i)에 의해 $J = 0$이 되기 때문이다. $[a, c]$에서 $V = J$, $[c, b]$에서 $V = 0$으로 정하면 $V$는 조각마다 매끄러운 벡터장이고 $V(a) = V(c) = V(b) = 0$이다. $P$를 $\gamma$를 따라 평행하고 $P(c) = -z$인 벡터장이라 하고([[parallel-transport|평행 운반]]의 (1))
$$
W(t) = \frac{(t - a)(b - t)}{(c - a)(b - c)}\,P(t)
$$
로 둔다. $W$는 매끄럽고 $W(a) = W(b) = 0$, $W(c) = -z$이다.

$Z$가 $Z(a) = Z(b) = 0$인 조각마다 매끄러운 벡터장이면, 둘째 변분 (5)를 점 $a < c < b$에 쓴다. 두 조각에서 $\nabla_t\nabla_tV + R(V, \gamma')\gamma' = 0$이고 $\nabla_tV(c-) = z$, $\nabla_tV(c+) = 0$이므로
$$
\mathcal{I}_\gamma(V, Z) = g(z, Z(c))
$$
이다. $Z = V$이면 $0$이고 $Z = W$이면 $-|z|_g^2$이다. 둘째 변분 (1)에 의해 실수 $\varepsilon$에서
$$
\begin{aligned}
&\mathcal{I}_\gamma(V + \varepsilon W, V + \varepsilon W) \\
&\quad = -2\varepsilon|z|_g^2 + \varepsilon^2\,\mathcal{I}_\gamma(W, W)
\end{aligned}
$$
이다. $\varepsilon > 0$이고 $\varepsilon|\mathcal{I}_\gamma(W, W)| < 2|z|_g^2$이면 이 값은 음수이다. 그런 $\varepsilon$ 하나로 $X = V + \varepsilon W$라 한다.

**(2).** $X$가 주는 지수 변분을 $f : [a, b] \times (-\delta, \delta) \to M$이라 하자([[first-variation-of-energy|에너지의 첫째 변분]]의 (3)). $X(a) = X(b) = 0$이므로 $f$는 끝점을 고정하고, 둘째 변분 (3)의 (i)에 의해 $E_f'(0) = 0$이며 $E_f''(0) = \mathcal{I}_\gamma(X, X) < 0$이다. [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $0 < \delta' \le \delta$인 $\delta'$이 있어 $0 < s < \delta'$이면 $E_f(s) < E_f(0)$이다. [[energy-of-a-curve|곡선의 에너지와 길이]]의 (2)를 $f_s$와, 속력이 일정한 $\gamma$에 쓰면
$$
\begin{aligned}
\ell_g(f_s)^2 &\le 2(b - a)E_f(s) \\
&< 2(b - a)E_f(0) = \ell_g(\gamma)^2
\end{aligned}
$$
이다. $|X|_g$는 $[a, b]$에서 연속이므로 모든 $t$에서 $|X(t)|_g \le B$인 실수 $B > 0$이 있다. $f(t, \cdot)$은 $\gamma(t)$에서 속도 $X(t)$로 출발한 측지선이므로 $[0, s]$에서의 길이는 $s|X(t)|_g$이고, 리만 거리와 그 위상의 (4)의 (i)에 의해
$$
d_g(f(t, s), \gamma(t)) \le s|X(t)|_g \le sB
$$
이다. $0 < s < \delta'$이고 $sB < \eta$인 $s$를 잡아 $\sigma = f_s$라 한다.

**(3).** (2)의 $\sigma$에 대하여 $d_g(\gamma(a), \gamma(b)) \le \ell_g(\sigma) < \ell_g(\gamma)$이다. 따라서 $\gamma$가 가장 짧은 측지선이면 $a < c < b$인 켤레 시각 $c$가 없다.
:::

## 예시와 반례

:::example[구면의 큰 원]
단위구면 $\mathbb{S}^2$의 큰 원을 단위 속력으로 가면 출발 시각의 켤레 시각은 $\pi$입니다. 따라서 길이가 $\pi$보다 큰 호는 가장 짧지 않고, 바로 옆에 더 짧은 곡선이 있습니다. 반대쪽으로 도는 호가 더 짧다는 것은 쉽게 보이지만 그것은 멀리 떨어진 곡선입니다. (2)는 얼마든지 가까운 곳에도 더 짧은 곡선이 있다고 말합니다.
:::

:::example[켤레점이 끝점일 때]
단위구면에서 북극부터 남극까지 가는 반원은 길이가 $\pi$이고 가장 짧은 측지선입니다. 남극까지의 거리가 $\pi$이기 때문입니다. 이때 켤레 시각은 끝의 시각입니다. 그래서 정리에서 $c < b$라고 적었습니다. 켤레점에 닿기만 한 측지선은 가장 짧을 수도 있습니다.
:::

:::counterexample[켤레점이 없다고 가장 짧은 것은 아니다]
(3)의 거꾸로는 성립하지 않습니다. 원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$에는 켤레 시각이 없지만, 원을 따라 $3\pi/2$만큼 도는 측지선은 반대쪽으로 도는 길이 $\pi/2$인 곡선보다 깁니다.
:::

:::counterexample[곡선을 가까이 두지 않으면 켤레점의 뜻을 잃는다]
(2)의 결론에서 가깝다는 말을 빼면 켤레 시각이 없어도 더 짧은 곡선이 있을 수 있습니다. 바로 위의 원기둥의 측지선이 그렇습니다. 그러나 그 측지선에서 모든 시각에 거리가 $1$보다 작게 떨어진 곡선은 원기둥을 펼친 평면에서 같은 두 점을 잇는 곡선이 되므로 더 짧을 수 없습니다.
:::

## 확인 질문

:::check[증명에서 $V$만으로는 왜 충분하지 않은가?]
$\mathcal{I}_\gamma(V, V) = 0$이므로 $V$가 주는 지수 변분에서는 $E_f'(0) = 0$이고 $E_f''(0) = 0$입니다. 이계도함수 판정법을 쓸 수 없어 에너지가 줄어드는지 알 수 없습니다. 꺾인 점을 안쪽으로 미는 $W$를 더해야 둘째 미분계수가 음수가 됩니다.
:::

:::check[$m = 1$이면 정리는 무엇을 말하는가?]
아무것도 말하지 않습니다. 차원이 $1$이면 켤레 시각이 없으므로(측지선을 따른 켤레점의 (1)의 (ii)) 가정을 만족하는 $c$가 없습니다. 원을 한 바퀴 넘게 도는 측지선은 가장 짧지 않지만, 그 까닭은 켤레점이 아니라 원이 닫혀 있다는 것입니다.
:::

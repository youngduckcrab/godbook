---
title: 보네–마이어스 정리
title_en: The Bonnet–Myers Theorem
aliases: [보네-마이어스 정리, 마이어스 정리, 보네 정리, Bonnet-Myers theorem, Myers' theorem, Bonnet's theorem, diameter bound from Ricci curvature]
kind: theorem
field: differential-geometry
msc: ["53C20", "53C22"]
level: undergrad
summary: 완비인 리만 다양체의 리치 곡률이 반지름이 r 인 구면의 값 이상이면 어떤 두 점 사이의 거리도 πr 를 넘지 않고, 따라서 다양체는 콤팩트이다. 길이가 πr 보다 큰 측지선은 리치 곡률이 그만큼 크면 끝점을 둔 채 더 줄일 수 있다는 것이 이유이다.
requires: [ricci-and-scalar-curvature, sectional-curvature, riemannian-geodesic, first-variation-of-energy, length-in-a-riemannian-metric, riemannian-distance, hopf-rinow-theorem, uniform-normal-radius, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, orthonormal-basis-exists, parallel-transport, second-variation-of-energy, derivatives-of-cosine-and-sine, cosine-and-sine, periodicity-of-trigonometric-functions, fundamental-theorem-of-calculus-first-form, second-derivative-test, energy-of-a-curve, curvature-of-spheres-and-hypersurfaces, riemannian-geodesic-examples, path-connected-space, complete-riemannian-manifolds, curvature-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Bonnet–Myers diameter theorem 소소절의 구면의 예 (원고 1922–1935행), 마지막 정리와 증명 (원고 1951–2013행)"
    checked: original
    note: "(2)의 진술과 사인을 곱한 평행한 벡터장을 모두 더하는 증명이 같다. 출처는 길이의 둘째 변분을 쓰고 가장 짧은 측지선에서 그 값이 0 이상이라는 것에서 L ≤ πr 를 얻는다. 이 항목은 가장 짧다는 가정 없이 더 짧은 곡선이 있다는 (1)을 먼저 에너지의 둘째 변분으로 증명하고 거기에서 (2)를 얻는다. 출처의 증명 끝의 식에 나오는 (n−1)π²/L 은 (n−1)π²/L² 이어야 한다. 출처의 정리에는 기본군이 유한하다는 결론도 들어 있다. 구면의 예는 반지름이 r인 구면에서 두 점 사이의 거리의 최댓값이 πr라고 증명 없이 적으며, (4)와 같은 내용이다."
  - ref: bishop-riemannian-geometry
    loc: "9.1 Hadamard manifolds, Theorem 9.3, pp.55–56"
    checked: original
    note: "r 대신 c = r⁻² 으로 적었다. 출처는 같은 벡터장으로 길이 πr 안에 켤레점이 있다는 것을 보인다. 이 항목은 켤레점을 쓰지 않는다. 출처는 차원이 2인 경우가 보네의 정리라고 적는다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "The Bonnet–Myers theorem and Synge's lemma 절, Theorem 4.2, p.17, Lemma 4.3, p.18"
    checked: original
    note: "(2)와 (4)의 내용이 있다. 출처의 증명은 거리 함수의 등위면의 평균곡률에 대한 부등식을 쓰며, 이 항목의 증명과 다르다. Lemma 4.3은 단면곡률이 양수 k 이상일 때의 같은 결론이고, (3)을 (2)에 쓴 것과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
리치 곡률 $\operatorname{Ric}$은 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]], 단면곡률에 대한 조건 $K_g \ge \kappa$는 [[sectional-curvature|단면곡률]], 측지선은 [[riemannian-geodesic|리만 측지선]], 끝점을 고정하는 변분과 $f_s$는 [[first-variation-of-energy|에너지의 첫째 변분]], 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 가장 짧은 측지선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$은 자연수, $m \ge 2$는 정수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고 $r > 0$은 실수이다.

다음이 성립한다.

1. (긴 측지선은 더 줄일 수 있다) $L > \pi r$이고 $\gamma : [0, L] \to M$이 속력이 $1$인 측지선이며, 모든 $t \in [0, L]$에서
   $$
   \operatorname{Ric}(\gamma'(t), \gamma'(t)) \ge \frac{m - 1}{r^2}
   $$
   이라 하자. 그러면 $\delta > 0$과 끝점을 고정하는 $\gamma$의 매끄러운 변분 $f : [0, L] \times (-\delta, \delta) \to M$이 있어, $0 < |s| < \delta$이면 $\ell_g(f_s) < \ell_g(\gamma)$이고, 모든 $(t, s)$에서 $d_g(f(t, s), \gamma(t)) \le |s|$이다. 특히 $\gamma$는 가장 짧은 측지선이 아니다.
2. (지름과 콤팩트) $(M, g)$가 완비이고, 모든 $q \in M$과 $|v|_g = 1$인 모든 $v \in T_qM$에서
   $$
   \operatorname{Ric}_q(v, v) \ge \frac{m - 1}{r^2}
   $$
   이라 하자. 그러면 모든 $p, q \in M$에서 $d_g(p, q) \le \pi r$이고 $M$은 콤팩트이다.
3. (단면곡률로) $K_g \ge r^{-2}$이면 (2)의 리치 곡률에 대한 가정이 성립한다.
4. (구면에서는 등호이다) $\mathbb{S}^m(r) = \{x \in \mathbb{R}^{m+1} : \lVert x \rVert = r\}$에 유도 계량을 준 것은 (2)의 가정을 만족하고, 모든 $p \in \mathbb{S}^m(r)$에서 $d_g(p, -p) = \pi r$이다. 따라서 (2)의 $\pi r$를 더 작은 수로 바꿀 수 없다.
:::

:::english
Let $m \ge 2$, let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m$ with a Riemannian metric $g$, and let $r > 0$.

1. (Long geodesics can be shortened) Let $L > \pi r$, let $\gamma : [0, L] \to M$ be a geodesic of speed $1$, and suppose $\operatorname{Ric}(\gamma'(t), \gamma'(t)) \ge (m - 1)r^{-2}$ for all $t$. Then there are $\delta > 0$ and a smooth variation $f : [0, L] \times (-\delta, \delta) \to M$ of $\gamma$ fixing the endpoints such that $\ell_g(f_s) < \ell_g(\gamma)$ whenever $0 < |s| < \delta$, and $d_g(f(t, s), \gamma(t)) \le |s|$ for all $(t, s)$. In particular $\gamma$ is not a shortest geodesic.
2. (Diameter and compactness) Suppose $(M, g)$ is complete and $\operatorname{Ric}_q(v, v) \ge (m - 1)r^{-2}$ for all $q \in M$ and all $v \in T_qM$ with $|v|_g = 1$. Then $d_g(p, q) \le \pi r$ for all $p, q \in M$, and $M$ is compact.
3. (In terms of sectional curvature) If $K_g \ge r^{-2}$, the hypothesis on the Ricci curvature in (2) holds.
4. (Equality on the sphere) The sphere $\mathbb{S}^m(r)$ with its induced metric satisfies the hypotheses of (2), and $d_g(p, -p) = \pi r$ for every point $p$. Hence $\pi r$ in (2) cannot be replaced by a smaller number.
:::

## 직관

지구에서 북극을 떠나 곧게 남쪽으로 간다고 합시다. 남극까지는 그 길이 가장 짧습니다. 남극을 지나서도 계속 가면 이제는 반대쪽으로 돌아가는 편이 빠릅니다. 구면에서는 길이가 $\pi r$를 넘는 곧은 길이 가장 짧은 길일 수 없습니다.

양의 곡률은 길을 모읍니다. 이 정리는 구면만큼 곡률이 크면 구면에서처럼 $\pi r$ 안에서 길이 낭비를 시작한다고 말합니다. 그런데 완비인 다양체에서는 어느 두 점도 가장 짧은 측지선으로 이어집니다. 그 길이가 $\pi r$를 넘을 수 없으니 모든 점이 서로 $\pi r$ 안에 있습니다. 완비이면서 끝없이 뻗은 공간은 이런 곡률을 가질 수 없습니다.

증명에서 길을 옆으로 미는 정도는 $\sin(\pi t/L)$입니다. 양 끝에서는 밀지 않고 가운데를 가장 많이 밉니다. 밀어서 늘어나는 몫은 $L$이 클수록 작고, 곡률 덕분에 줄어드는 몫은 $L$이 클수록 큽니다. 두 몫이 꼭 같아지는 길이가 $\pi r$입니다.

가정은 단면곡률이 아니라 리치 곡률에 대한 것입니다. 어느 한 방향으로 밀 때 이득이 있다고 장담할 수는 없지만, 측지선에 수직인 $m - 1$개의 방향을 모두 더하면 이득이 있습니다. 그러므로 그 가운데 적어도 한 방향은 이득을 줍니다.

## 증명

:::idea
측지선을 따라 평행한 정규직교 틀에 $\sin(\pi t/L)$를 곱한 $m - 1$개의 벡터장을 만든다. 이들의 둘째 변분을 더하면 단면곡률의 합이 리치 곡률이 되고, $L > \pi r$이면 합이 음수이다.
:::

:::hint
$E$가 평행하고 길이가 $1$이며 $\gamma'$과 직교할 때 $\varphi E$의 지표 형식은 $\int(\varphi'^2 - \varphi^2K)\,dt$이다. $\varphi(t) = \sin(\pi t/L)$를 넣어 본다.
:::

:::hint
유한 개의 수의 합이 음수이면 그 가운데 음수가 있다. 그 방향으로 만든 지수 변분을 쓴다.
:::

:::hint
(2)는 호프–리노 정리가 주는 가장 짧은 측지선에 (1)을 쓰면 된다. 콤팩트라는 것도 호프–리노 정리에서 나온다.
:::

:::proof
"둘째 변분 (n)"은 [[second-variation-of-energy|에너지의 둘째 변분]], "호프–리노 (n)"은 호프–리노 정리, "거리 (n)"은 리만 거리와 그 위상의 번호이다.

**(1).** $\gamma'(0)$은 길이가 $1$이므로 이것을 첫째 항으로 하는 $T_{\gamma(0)}M$의 정규직교 기저가 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)). 이 기저를 시각 $0$에서의 값으로 갖는 평행한 벡터장을 $E_1, \dots, E_m$이라 하면 모든 $t$에서 $E_1(t), \dots, E_m(t)$는 $T_{\gamma(t)}M$의 정규직교 기저이다([[parallel-transport|평행 운반]]의 (3)의 (i)). $\gamma$가 측지선이므로 $\gamma'$은 평행하고, 평행 운반의 (1)에 의해 $E_1 = \gamma'$이다. $2 \le i \le m$인 $i$마다
$$
V_i(t) = \sin\frac{\pi t}{L}\,E_i(t)
$$
로 둔다. $\sin 0 = \sin \pi = 0$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $V_i(0) = 0$, $V_i(L) = 0$이다. 단면곡률의 (1)의 (ii)에 의해 $g(R(E_i, \gamma')\gamma', E_i) = K_g(E_i, \gamma')$이다. 둘째 변분 (6)과 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
&\mathcal{I}_\gamma(V_i, V_i) \\
&\quad = \int_0^L \Bigl(\frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} \\
&\qquad - \sin^2\frac{\pi t}{L}\,K_g(E_i, \gamma')\Bigr)dt
\end{aligned}
$$
이다. $E_1 = \gamma'$이므로 리치 곡률과 스칼라 곡률의 (3)의 (i)에 의해 $2 \le i \le m$에 걸친 $K_g(E_i, \gamma')$의 합은 $\operatorname{Ric}(\gamma', \gamma')$이다. 따라서
$$
\begin{aligned}
&\sum_{i=2}^{m} \mathcal{I}_\gamma(V_i, V_i) \\
&\quad = \int_0^L \Bigl(\frac{(m - 1)\pi^2}{L^2}\cos^2\frac{\pi t}{L} \\
&\qquad - \sin^2\frac{\pi t}{L}\operatorname{Ric}(\gamma', \gamma')\Bigr)dt \\
&\quad \le (m - 1)\Bigl(\frac{\pi^2}{L^2}\int_0^L \cos^2\frac{\pi t}{L}\,dt \\
&\qquad - \frac{1}{r^2}\int_0^L \sin^2\frac{\pi t}{L}\,dt\Bigr)
\end{aligned}
$$
이다. $t$에서의 값이 $\frac{L}{\pi}\sin\frac{\pi t}{L}\cos\frac{\pi t}{L}$인 함수의 도함수는 $\cos^2\frac{\pi t}{L} - \sin^2\frac{\pi t}{L}$이고 이 함수는 $0$과 $L$에서 $0$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 마지막 두 적분의 값은 같다. 두 값의 합은 $L$이므로([[cosine-and-sine|코사인과 사인]]의 (4)) 각각 $L/2$이다. 그러므로 마지막 식은
$$
\frac{(m - 1)L}{2}\Bigl(\frac{\pi^2}{L^2} - \frac{1}{r^2}\Bigr)
$$
이고, $L > \pi r$이고 $m \ge 2$이므로 음수이다. 따라서 $\mathcal{I}_\gamma(V_i, V_i) < 0$인 $i$가 있다. 그 가운데 가장 작은 것을 골라 $V = V_i$라 한다.

$V$가 주는 지수 변분을 $f : [0, L] \times (-\delta_0, \delta_0) \to M$이라 하자. 에너지의 첫째 변분의 (3)에 의해 $f$는 매끄러운 변분이고 끝점을 고정한다. 둘째 변분 (3)의 (i)에 의해 $E_f'(0) = 0$이고 $E_f''(0) = \mathcal{I}_\gamma(V, V) < 0$이다. [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $0 < \delta \le \delta_0$인 $\delta$가 있어 $0 < |s| < \delta$이면 $E_f(s) < E_f(0)$이다. 이때 [[energy-of-a-curve|곡선의 에너지와 길이]]의 (2)를 $f_s$와, 속력이 일정한 $\gamma$에 쓰면
$$
\begin{aligned}
\ell_g(f_s)^2 &\le 2L\,E_f(s) \\
&< 2L\,E_f(0) = \ell_g(\gamma)^2
\end{aligned}
$$
이다. $f$를 $[0, L] \times (-\delta, \delta)$로 제한한 것이 구하는 변분이다. $f(t, \cdot)$은 $\gamma(t)$에서 속도 $V(t)$로 출발한 측지선이고 $|V(t)|_g \le 1$이므로, 거리 (4)의 (i)에 의해 $d_g(f(t, s), \gamma(t)) \le |s||V(t)|_g \le |s|$이다. $0 < s < \delta$인 $s$를 잡으면 $f_s$는 $\gamma$와 끝점이 같고 더 짧으므로 $\gamma$는 가장 짧은 측지선이 아니다.

**(2).** $p, q \in M$이고 $L = d_g(p, q)$라 하자. $L > \pi r$라고 가정하자. 호프–리노 (3)에 의해 $p$에서 $q$로 가는 가장 짧은 측지선 $[0, 1] \to M$이 있고 그 속력은 $L$이다. 이것을 $\sigma$라 하면 $t$에서의 값이 $\sigma(t/L)$인 $\gamma : [0, L] \to M$은 속력이 $1$인 측지선이고(리만 측지선의 (5)) 길이는 $L = d_g(p, q)$이다. 곧 $\gamma$는 가장 짧은 측지선이다. 모든 $t$에서 $|\gamma'(t)|_g = 1$이므로 (1)의 가정이 성립하고, (1)은 $\gamma$가 가장 짧은 측지선이 아니라고 말한다. 이것은 모순이다. 따라서 $d_g(p, q) \le \pi r$이다.

$M$은 $M$에서 닫힌집합이고, 방금 보인 것에 의해 $d_g$로 유계이다. 호프–리노 (2)의 (d)에 의해 $M$은 콤팩트이다.

**(3).** 리치 곡률과 스칼라 곡률의 (3)의 (iii)을 $\kappa = r^{-2}$으로 쓰면 된다.

**(4).** $\mathbb{S}^m(r)$는 콤팩트이다([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)). 같은 항목의 (2)의 (ii)에 의해 한 점에서 모든 점으로 가는 측지선이 있으므로 연결이다([[path-connected-space|경로연결 공간]]의 (2)와 (3)). 따라서 유도 계량은 완비이다([[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (1)). [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)에 의해 이것은 상수곡률 $r^{-2}$을 가지므로 (3)에 의해 (2)의 가정이 성립한다.

$p \in \mathbb{S}^m(r)$라 하자. 호프–리노 (1)의 (i)에 의해 $\exp_p(v) = -p$이고 $\lVert v \rVert = d_g(p, -p)$인 $v$가 있다. 측지선과 지수 사상의 예의 (2)의 (ii)에 의해 $\lVert v \rVert < \pi r$이면 $\exp_p(v) \ne -p$이므로 $d_g(p, -p) \ge \pi r$이다. (2)에 의해 $d_g(p, -p) \le \pi r$이므로 등호가 성립한다.
:::

## 예시와 반례

:::example[적도를 사분의 삼 바퀴 돌기]
$\mathbb{S}^2$의 적도를 따라 길이 $L = \tfrac{3\pi}{2}$만큼 가는 측지선에서 (1)의 계산을 해 봅시다. $r = 1$, $m = 2$이고 수직인 평행 벡터장은 $E_2 = e_3$ 하나입니다.
$$
\mathcal{I}_\gamma(V_2, V_2) = \frac{L}{2}\Bigl(\frac{\pi^2}{L^2} - 1\Bigr)
$$
의 값은 $\tfrac{3\pi}{4}\bigl(\tfrac{4}{9} - 1\bigr) = -\tfrac{5\pi}{12}$입니다. 가운데를 북쪽으로 불룩하게 밀면 길이가 줄어든다는 뜻입니다. 실제로 두 끝점 사이의 거리는 반대쪽으로 간 $\tfrac{\pi}{2}$입니다.
:::

:::example[두 구면의 곱]
$M = \mathbb{S}^2 \frown \mathbb{S}^2 \subseteq \mathbb{R}^6$에 곱 계량을 줍시다. 서로 다른 구면에 걸친 평면의 단면곡률은 $0$이므로([[curvature-examples|곡률의 계산]]의 (4)의 (ii)) (3)은 쓸 수 없습니다. 그러나 구면 하나의 리치 곡률은 그 계량과 같고, 곱의 리치 곡률은 두 몫의 합이므로(곡률의 계산의 (4)의 (iii)) 길이가 $1$인 모든 $v$에서 $\operatorname{Ric}(v, v) = 1$입니다. $m = 4$이므로 $\tfrac{3}{r^2} = 1$, 곧 $r = \sqrt{3}$으로 (2)를 쓸 수 있고, 두 점 사이의 거리는 $\sqrt{3}\,\pi$ 이하입니다. 실제 거리는 더 작습니다. 두 성분의 가장 짧은 측지선을 나란히 놓은 곡선의 길이가 $\sqrt{2}\,\pi$ 이하이기 때문입니다.
:::

:::counterexample[곡률이 0인 공간]
유클리드 공간 $\mathbb{R}^m$은 완비이고 리치 곡률이 $0$입니다. 어떤 $r > 0$에서도 (2)의 부등식이 성립하지 않고, 두 점 사이의 거리는 얼마든지 큽니다.
:::

:::counterexample[차원이 1이면 가정이 아무 말도 하지 않는다]
$m = 1$로 두면 $(m - 1)r^{-2} = 0$이고 리치 곡률도 늘 $0$이므로(리치 곡률과 스칼라 곡률의 (5)의 (i)) 부등식은 모든 $r$에서 성립합니다. 그러나 $\mathbb{R}^1$은 완비이고 콤팩트가 아닙니다. 직선에는 길을 옆으로 밀 방향이 없습니다.
:::

:::counterexample[완비를 빼면]
$\mathbb{S}^2$에서 한 점을 뺀 $M$은 연결이고 상수곡률 $1$을 가지므로 $r = 1$에서 (2)의 부등식을 만족합니다. 그러나 콤팩트가 아닙니다. 완비인 계량의 판정과 예의 (6)의 (i)에 의해 이 계량은 완비가 아닙니다.
:::

## 확인 질문

:::check[(1)은 완비를 가정하지 않는다. 증명의 어디에서 완비가 필요해지는가?]
(2)에서 두 점을 잇는 가장 짧은 측지선을 얻을 때입니다. (1)은 이미 주어진 측지선 하나의 둘레에서 일어나는 일이므로 그 측지선을 따라가며 리치 곡률만 알면 됩니다. 콤팩트라는 결론도 닫히고 유계인 집합이 콤팩트라는 호프–리노 정리에서 나오므로 완비가 필요합니다.
:::

:::check[완비이고 연결인 곡면의 가우스 곡률이 어디에서나 4 이상이면 두 점 사이의 거리는 얼마 이하인가?]
$r^{-2} = 4$, 곧 $r = \tfrac{1}{2}$로 (3)과 (2)를 쓰면 $\tfrac{\pi}{2}$ 이하입니다. 반지름이 $\tfrac{1}{2}$인 구면의 마주 보는 두 점에서 이 값이 됩니다.
:::

---
title: 싱의 정리
title_en: Synge's Theorem
aliases: [싱 정리, 싱의 단일연결 정리, Synge's theorem, Synge theorem on simple connectedness]
kind: theorem
field: differential-geometry
msc: ["53C20", "53C22"]
level: undergrad
summary: 콤팩트이고 연결이며 방향을 줄 수 있는 짝수 차원 다양체에 단면곡률이 양수인 리만 계량이 있으면 그 다양체는 단일연결이다. 차원이 짝수이면 닫힌 측지선을 따라 평행하게 한 바퀴 돌아와도 제자리인 수직 방향이 있고, 그 방향으로 밀면 측지선이 짧아진다는 것이 이유이다.
requires: [shortest-loop-in-a-homotopy-class, sectional-curvature, parallel-transport, first-variation-of-energy, length-in-a-riemannian-metric, riemannian-distance, oriented-manifold, simply-connected-space, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, second-variation-of-energy, homotopy-of-nearby-loops, orthogonal-complement, orthogonal-map, orientation-of-a-vector-space, determinant-and-trace-of-linear-map, determinant-with-leading-columns, adjoint-map, determinant-of-transpose, injective-iff-surjective-equal-dimension, orthonormal-basis-exists, second-derivative-test, energy-of-a-curve, uniform-normal-radius, path-connected-space, curvature-of-spheres-and-hypersurfaces, closed-geodesic-examples, curvature-examples, fundamental-group-of-circle]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Synge's theorem 소소절 (원고 1647–1724행)"
    checked: original
    note: "진술과 증명의 뼈대가 같다. 출처는 수직 공간 위의 한 바퀴 평행 운반이 고윳값 1을 갖는다는 것을 연습으로 남기고 길이의 둘째 변분을 쓴다. 이 항목은 그 고윳값을 행렬식의 계산으로 증명하고 에너지의 둘째 변분을 쓴다. 출처는 가장 짧은 고리가 있다는 보조정리도 이 자리에서 증명한다. 평평한 토러스로 곡률이 0이면 안 된다는 것을 보이는 것은 반례 '곡률이 0인 평면을 허용하면'과 같다."
  - ref: bishop-riemannian-geometry
    loc: "7.2 Loops and Closed Geodesics, Theorem 7.9, p.50"
    checked: original
    note: "같은 증명의 개요가 있다. 평행 운반의 행렬식이 1이라는 것은 이유를 묻는 물음표와 함께 적혀 있다. 방향을 줄 수 없는 경우와 홀수 차원의 경우는 같은 쪽의 연습문제 7.10, 7.11에 있고, 이 항목은 싣지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
닫힌 측지선은 [[shortest-loop-in-a-homotopy-class|호모토피류 안의 가장 짧은 고리]], 단면곡률 $K_g$와 평면은 [[sectional-curvature|단면곡률]], 평행한 벡터장은 [[parallel-transport|평행 운반]], 지수 변분과 $f_s$는 [[first-variation-of-energy|에너지의 첫째 변분]], 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], "방향을 줄 수 있다"는 [[oriented-manifold|방향이 있는 다양체]], 단일연결은 [[simply-connected-space|단일연결 공간]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$은 자연수, $m \ge 2$는 짝수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]이며 방향을 줄 수 있는 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]]이고, $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. 모든 점의 모든 평면 $\sigma$에서 $K_g(\sigma) > 0$이라 하자.

다음이 성립한다.

1. (닫힌 측지선은 더 줄일 수 있다) $\gamma : [a, b] \to M$이 닫힌 측지선이라 하자. $\gamma$를 따라 평행한 벡터장 $V$가 있어 모든 $t$에서 $|V(t)|_g = 1$, $g(V(t), \gamma'(t)) = 0$이고 $V(a) = V(b)$이다. 그런 $V$가 주는 지수 변분을 $f$라 하면 $\delta > 0$이 있어, $0 < |s| < \delta$인 모든 $s$와 모든 $t \in [a, b]$에서
   $$
   \begin{gathered}
   f_s(a) = f_s(b), \\
   \ell_g(f_s) < \ell_g(\gamma), \\
   d_g(f(t, s), \gamma(t)) \le |s|
   \end{gathered}
   $$
   이다.
2. (싱의 정리) $M$이 콤팩트이면 $M$은 단일연결이다.
:::

:::english
Let $m \ge 2$ be even, let $M \subseteq \mathbb{R}^N$ be a nonempty, connected, orientable smooth manifold of dimension $m$, and let $g$ be a Riemannian metric on $M$ such that $K_g(\sigma) > 0$ for every plane $\sigma$ at every point.

1. (Closed geodesics can be shortened) Let $\gamma : [a, b] \to M$ be a closed geodesic. There is a parallel field $V$ along $\gamma$ with $|V(t)|_g = 1$ and $g(V(t), \gamma'(t)) = 0$ for all $t$, and $V(a) = V(b)$. If $f$ is the exponential variation given by such a $V$, there is $\delta > 0$ such that for all $s$ with $0 < |s| < \delta$ and all $t \in [a, b]$ we have $f_s(a) = f_s(b)$, $\ell_g(f_s) < \ell_g(\gamma)$ and $d_g(f(t, s), \gamma(t)) \le |s|$.
2. (Synge's theorem) If $M$ is compact, then $M$ is simply connected.
:::

## 직관

공 모양의 행성에 적도를 따라 고무줄을 둘렀다고 합시다. 고무줄은 곧은 길 위에 있지만 그 자리에 머물지 못합니다. 북쪽으로 조금만 밀면 더 짧은 위도원이 되고, 계속 미끄러져 북극에서 한 점으로 줄어듭니다.

싱의 정리는 이것이 공만의 일이 아니라고 말합니다. 콤팩트이고 곡률이 양수인 공간에 줄일 수 없게 감긴 고무줄이 있다면 가장 짧아진 자리에서 닫힌 측지선이 됩니다. 이 고무줄을 옆으로 밀 방향을 한 점에서 정하고 그 방향을 평행하게 끌고 한 바퀴 돕니다. 돌아왔을 때 처음 방향과 맞으면 고무줄 전체를 그 방향으로 나란히 밀 수 있습니다. 미는 방향이 평행하므로 둘째 변분에 늘어나는 몫이 없고, 양의 곡률이 길이를 줄입니다. 가장 짧다고 했으니 모순입니다.

문제는 한 바퀴 돌아온 방향이 처음과 맞느냐입니다. 차원이 $2$이면 옆 방향은 왼쪽과 오른쪽뿐이고, 방향을 줄 수 있는 공간에서는 왼쪽이 오른쪽으로 바뀌지 않습니다. 차원이 더 크면 옆 방향의 공간이 돌아갈 수 있지만, 그 공간의 차원 $m - 1$이 홀수이면 방향을 지키는 회전에는 늘 움직이지 않는 축이 있습니다. 짝수 차원과 방향이라는 두 가정이 쓰이는 곳은 여기입니다.

## 증명

:::idea
닫힌 측지선을 따라 한 바퀴 평행 운반하면 속도에 수직인 홀수 차원 공간의 직교사상이 되고 그 행렬식은 양수이다. 그런 사상은 고정되는 단위벡터를 갖는다. 그 벡터가 주는 평행한 벡터장에서는 둘째 변분에 곡률의 항만 남아 음수이다.
:::

:::hint
평행 운반은 내적과 방향을 지키고 속도를 속도로 보낸다. 이 사실들을 속도에 수직인 공간으로 제한한 사상의 행렬식으로 옮긴다.
:::

:::hint
$S$가 홀수 차원 공간의 직교사상이면 $S - i = -S \circ (S - i)^*$이다. 양쪽의 행렬식을 비교한다.
:::

:::hint
단일연결이 아니면 한 점으로 줄일 수 없는 고리가 있다. 콤팩트이면 그와 자유 호모토픽인 고리 가운데 가장 짧은 닫힌 측지선이 있다.
:::

:::proof
"둘째 변분 (n)"은 [[second-variation-of-energy|에너지의 둘째 변분]], "고리 (n)"은 [[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]]의 번호이다.

**(1).** *한 바퀴의 평행 운반.* $p = \gamma(a) = \gamma(b)$, $u = \gamma'(a) = \gamma'(b)$라 하고, $\gamma$를 따른 $a$에서 $b$까지의 평행 운반을 $\Pi : T_pM \to T_pM$이라 하자. $\gamma$는 상수 곡선이 아닌 측지선이므로 $u \ne 0$이고 $\gamma'$은 평행하다. 따라서 $\Pi u = \gamma'(b) = u$이다. 평행 운반의 (2)에 의해 $\Pi$는 내적 $g_p$를 지키는 동형사상이다. $M$의 방향을 하나 정하면 평행 운반의 (6)에 의해 $\Pi$는 $T_pM$의 방향을 지키므로, [[orientation-of-a-vector-space|벡터공간의 방향]]의 (5)의 (iii)에 의해 $\det \Pi > 0$이다.

*수직인 공간으로 제한하기.* $W = \{w \in T_pM : g(w, u) = 0\}$이라 하자. [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\dim W = m - 1$이고 이것은 홀수이다. $w \in W$이면
$$
\begin{aligned}
&g(\Pi w, u) = g(\Pi w, \Pi u) \\
&\quad = g(w, u) = 0
\end{aligned}
$$
이므로 $\Pi$는 $W$를 $W$로 보낸다. 이 제한을 $S : W \to W$라 하면 $S$는 [[orthogonal-map|직교사상]]이다. $W$의 기저 $w_2, \dots, w_m$을 잡으면 $u, w_2, \dots, w_m$은 $T_pM$의 기저이고(직교 여공간의 (3)), $\Pi u = u$이므로 이 기저에 관한 $\Pi$의 행렬의 첫째 열은 $e_1$이고, 첫째 행과 첫째 열을 지운 행렬은 $\Pi(W) \subseteq W$이므로 기저 $w_2, \dots, w_m$에 관한 $S$의 행렬이다. 따라서 [[determinant-with-leading-columns|처음 몇 열이 단위벡터의 배수인 행렬의 행렬식]]의 (1)에 의해 $\det S = \det \Pi > 0$이다([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 정의).

*고정되는 벡터.* $i$를 $W$의 항등사상이라 하자. 직교사상의 (6)에 의해 $S \circ S^* = i$이므로
$$
\begin{aligned}
&-S \circ (S - i)^* \\
&\quad = -S \circ (S^* - i) = S - i
\end{aligned}
$$
이다. 여기서 $(S - i)^* = S^* - i$는 [[adjoint-map|수반사상]]의 (3)의 (i)과 (iv)이다. $W$에는 정규직교 기저가 있고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)) 그 기저에 관한 수반사상의 행렬은 전치행렬이므로(수반사상의 (5)) $\det (S - i)^* = \det(S - i)$이다([[determinant-of-transpose|전치행렬의 행렬식]]의 (1)). $m - 1$이 홀수이므로 선형사상의 행렬식과 대각합의 (3)과 (5)에 의해
$$
\begin{aligned}
&\det(S - i) \\
&\quad = (-1)^{m-1}\det S \cdot \det(S - i) \\
&\quad = -\det S \cdot \det(S - i)
\end{aligned}
$$
이다. 곧 $(1 + \det S)\det(S - i) = 0$이고 $1 + \det S > 0$이므로 $\det(S - i) = 0$이다. 선형사상의 행렬식과 대각합의 (4)에 의해 $S - i$는 동형사상이 아니고, [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 단사도 아니다. 그러므로 $Sw = w$이고 $|w|_g = 1$인 $w \in W$가 있다.

$V(a) = w$이고 $\gamma$를 따라 평행한 벡터장을 $V$라 하자(평행 운반의 (1)). $V(b) = \Pi w = w = V(a)$이고, 평행 운반의 (2)에 의해 $|V|_g = 1$, $g(V, \gamma') = g(w, u) = 0$이다.

*길이가 준다.* $V$를 (1)의 조건을 만족하는 아무 벡터장이라 하고, 그것이 주는 지수 변분을 $f : [a, b] \times (-\delta_0, \delta_0) \to M$이라 하자. $V(a) = V(b)$이므로 에너지의 첫째 변분의 (3)에 의해 모든 $s$에서 $f(a, s) = f(b, s)$이다. $\gamma'(a) = \gamma'(b)$이므로 둘째 변분 (3)의 (iii)에 의해 $E_f'(0) = 0$, $E_f''(0) = \mathcal{I}_\gamma(V, V)$이다. $V$는 평행하므로 둘째 변분 (6)에서 $\varphi = 1$로 두면
$$
\begin{aligned}
&E_f''(0) \\
&\quad = -\int_a^b g(R(V, \gamma')\gamma', V)\,dt \\
&\quad = -\int_a^b K_g(V, \gamma')|\gamma'|_g^2\,dt
\end{aligned}
$$
이다. 둘째 등호는 $|V|_g = 1$이고 $g(V, \gamma') = 0$인 것을 단면곡률의 정의에 넣은 것이다. $V$와 $\gamma'$은 모든 시각에 $0$이 아니고 직교하므로 일차독립이고, $K_g(V, \gamma') > 0$이다. 적분할 함수는 연속이고 모든 점에서 양수이므로 $E_f''(0) < 0$이다.

[[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $0 < \delta \le \delta_0$인 $\delta$가 있어 $0 < |s| < \delta$이면 $E_f(s) < E_f(0)$이다. 이때 [[energy-of-a-curve|곡선의 에너지와 길이]]의 (2)에 의해
$$
\begin{aligned}
\ell_g(f_s)^2 &\le 2(b - a)E_f(s) \\
&< 2(b - a)E_f(0) = \ell_g(\gamma)^2
\end{aligned}
$$
이다. 마지막 등호는 측지선 $\gamma$의 속력이 일정하기 때문이다. $f(t, \cdot)$은 $\gamma(t)$에서 속력 $|V(t)|_g = 1$로 출발한 측지선이므로 리만 거리와 그 위상의 (4)의 (i)에 의해 $d_g(f(t, s), \gamma(t)) \le |s|$이다.

**(2).** $M$이 콤팩트이고 단일연결이 아니라고 가정하자. 리만 거리와 그 위상의 (1)에 의해 $M$은 [[path-connected-space|경로연결]]이다. 고리 (2)의 (v)에 의해 어떤 상수 연속 경로와도 자유 호모토픽이 아닌 $M$의 고리 $\alpha$가 있다. $\alpha$와 자유 호모토픽인 고리 전체의 집합을 $\mathcal{F}$라 하자. 호모토피류 안의 가장 짧은 고리의 (3)의 (ii)에 의해 $\mathcal{F}$의 가장 짧은 고리이고 닫힌 측지선인 $\gamma : [0, 1] \to M$이 있다.

$\gamma$에 (1)을 써서 $f$와 $\delta$를 얻는다. $\varepsilon$을 콤팩트 집합 $M$의 고른 정규 반지름이라 하고([[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 (1)) $0 < s < \delta$, $s < \varepsilon$인 $s$를 잡는다. $f_s(0) = f_s(1)$이므로 $f_s$는 고리이고, 모든 $t \in [0, 1]$에서 $d_g(\gamma(t), f_s(t)) \le s < \varepsilon$이므로 고리 (1)에 의해 $\gamma$와 자유 호모토픽이다. 고리 (2)의 (i)에 의해 $f_s \in \mathcal{F}$이다. 그런데 $f_s$는 조각마다 연속미분가능하고 $\ell_g(f_s) < \ell_g(\gamma)$이다. 이것은 $\gamma$가 $\mathcal{F}$의 가장 짧은 고리라는 것에 어긋난다. 따라서 $M$은 단일연결이다.
:::

## 예시와 반례

:::example[구면의 적도]
$\mathbb{S}^2$의 적도 $\gamma(t) = (\cos t, \sin t, 0)$, $0 \le t \le 2\pi$에서 수직인 평행 벡터장은 $V = e_3$입니다. 지수 변분은
$$
f(t, s) = \cos s\,\gamma(t) + \sin s\,e_3
$$
이고 $f_s$는 길이가 $2\pi\cos s$인 위도원입니다. $0 < |s| < \tfrac{\pi}{2}$이면 적도보다 짧습니다. 둘째 변분은 $E_f''(0) = -\int_0^{2\pi} 1\,dt = -2\pi$이고, $E_f(s) = \pi\cos^2 s$를 두 번 미분한 값과 같습니다.
:::

:::counterexample[차원이 홀수이면]
원 $\mathbb{S}^1$은 콤팩트이고 연결이며 방향을 줄 수 있습니다. 평면이 없으므로 곡률에 대한 가정은 따질 것이 없습니다. 그러나 단일연결이 아닙니다([[fundamental-group-of-circle|원의 기본군]]의 (6)). 속도에 수직인 공간이 $\{0\}$이어서 밀 방향이 없습니다.
:::

:::counterexample[곡률이 0인 평면을 허용하면]
평평한 토러스 $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$은 콤팩트이고 연결이며([[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (i)) 방향을 줄 수 있는 $2$차원 다양체이고 $K_g = 0$입니다([[curvature-examples|곡률의 계산]]의 (5)의 (iii)). 감는 쌍이 $(1, 0)$인 고리는 상수 연속 경로와 자유 호모토픽이 아니므로 단일연결이 아닙니다. 이런 고리 가운데 닫힌 측지선을 수직으로 나란히 밀면 길이가 $2\pi$인 닫힌 측지선이 다시 나올 뿐 짧아지지 않습니다.
:::

:::counterexample[콤팩트를 빼면]
$\mathbb{S}^2$에서 $e_3$과 $-e_3$을 뺀 $M$은 연결이고 방향을 줄 수 있으며 상수곡률 $1$을 갖습니다([[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)). 점 $x$를 $(x_1, x_2)$의 방향의 단위벡터로 보내는 연속 사상 $M \to \mathbb{S}^1$은 적도를 한 바퀴 도는 고리를 원을 한 바퀴 도는 고리로 보내므로, $M$은 단일연결이 아닙니다. (1)은 여기에서도 성립하여 적도를 위도원으로 줄일 수 있습니다. 위도원은 얼마든지 짧아지지만 줄어들어 닿을 점이 $M$에 없습니다.
:::

## 확인 질문

:::check[방향을 줄 수 있다는 가정이 없으면 (1)의 증명은 어디에서 멈추는가?]
$\det \Pi > 0$이라는 곳입니다. $m = 2$이면 $W$는 $1$차원이고 $S$는 $1$배이거나 $-1$배입니다. 한 바퀴 돌아와 왼쪽과 오른쪽이 바뀌면 $S$는 $-1$배이고, 고정되는 벡터는 $0$뿐이므로 $V(a) = V(b)$인 단위벡터장을 만들 수 없습니다.
:::

:::check[m = 3 이고 방향을 줄 수 있을 때 S 가 고정하는 벡터가 0뿐일 수 있는가?]
선형대수만으로는 그럴 수 있습니다. $W$는 $2$차원이고, $2$차원의 회전은 각이 $2\pi$의 정수배가 아니면 $0$만 고정합니다. 증명에서 $m - 1$이 홀수라는 것은 $(-1)^{m-1} = -1$이라는 곳에 쓰였고, $m - 1$이 짝수이면 얻는 등식이 $(1 - \det S)\det(S - i) = 0$이어서 $\det S = 1$일 때 아무것도 말해 주지 않습니다.
:::

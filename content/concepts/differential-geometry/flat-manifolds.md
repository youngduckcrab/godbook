---
title: 평탄한 다양체의 예
title_en: Examples of Flat Manifolds
aliases: [평평한 토러스와 원기둥과 원뿔, 완비 평탄 다양체, 회전 원환면의 계량, flat torus, flat cone]
kind: proposition
field: differential-geometry
msc: ["53C20", "53A05", "53C42"]
level: undergrad
summary: 완비이고 평탄한 연결 리만 다양체는 유클리드 공간이 길이를 지키며 덮는 다양체이다. 4차원 공간 안의 평평한 토러스와 원기둥이 그렇고, 꼭짓점을 뺀 원뿔은 평탄하지만 완비가 아니다. 3차원 공간 안의 콤팩트 곡면은 유도 계량으로는 평탄하지 않지만, 회전 원환면에 다른 계량을 주면 평탄하게 할 수 있다.
requires: [local-isometry-of-constant-curvature, hopf-rinow-theorem, isometry-of-riemannian-manifolds, covering-map, simply-connected-space, riemannian-metric-examples, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, exponential-map-of-a-riemannian-manifold, riemannian-geodesic-examples, local-isometry-is-a-covering, riemann-curvature-tensor, closed-geodesic-examples, curvature-examples, complete-riemannian-manifolds, curvature-of-spheres-and-hypersurfaces, sectional-curvature, riemannian-distance, path-connected-space, continuous-image-of-path-connected, local-parametrization-of-a-manifold, smooth-map-on-a-subset, continuous-image-of-compact, orthonormal-basis-exists, heine-borel-in-rn]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Curvature 소절, 평탄한 계량의 정의와 토러스의 예 (원고 4049–4074행)"
    checked: original
    note: "ℝ²를 정수 격자로 나눈 평평한 토러스가 국소적으로 ℝ²와 등거리이지만 위상동형은 아니라는 예가 있다. 이 항목은 몫 대신 ℝ⁴ 안의 토러스를 쓰고, 두 공간이 다르다는 것을 단일연결로 가른다."
  - ref: martelli-geometric-topology
    loc: "3.1.1 Hyperbolic, flat, and elliptic manifolds, pp.73–74; 3.4.8 Flat tori, pp.95–96; 3.5.5 Cone manifolds, pp.100–101"
    checked: original
    note: "평탄한 다양체를 ℝⁿ의 열린집합과 등거리인 열린집합으로 덮이는 연결 다양체로 정의하고, 완비이고 단일연결이면 ℝⁿ과 등거리라고 적는다. (1)은 지수 사상으로 증명한다. 평평한 토러스는 ℝⁿ을 정수만큼의 평행이동으로 나눈 것으로 나오고, 원기둥은 평면을 평행이동 하나가 만드는 군으로 나눈 것으로 나온다. 3.5.5는 꼭짓점 둘레의 각이 2π가 아닌 점을 허용한 평탄한 다양체를 정하며, 예시 '부채꼴을 말아 만든 원뿔'의 꼭짓점이 그런 점이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
평탄은 [[local-isometry-of-constant-curvature|상수곡률 계량의 국소 꼴]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 국소 등거리사상과 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 피복 사상은 [[covering-map|피복 사상]], 단일연결은 [[simply-connected-space|단일연결 공간]], 유도 계량은 [[riemannian-metric-examples|리만 계량의 예]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]], 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. $N$, $m$은 자연수이고 $\mathbb{R}^m$에는 유도 계량을 준다.

다음이 성립한다.

1. (완비이고 평탄하면) $M \subseteq \mathbb{R}^N$이 공집합이 아니고 [[connected-space|연결]]인 $m$차원 다양체이고 $g$가 그 위의 [[riemannian-metric|리만 계량]]이라 하자. $(M, g)$가 완비이고 평탄한 것은 정확히 국소 등거리사상이면서 피복 사상인 $P : \mathbb{R}^m \to M$이 있을 때이다. 이때 $M$이 단일연결이면 $P$는 리만 등거리사상이다.
2. (토러스와 원기둥) $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$과 $Z = \mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$에 유도 계량을 준 것은 연결이고 완비이며 평탄하다. $T$는 콤팩트이고 $Z$는 콤팩트가 아니며, 둘 다 단일연결이 아니다. 따라서 어느 것도 $\mathbb{R}^2$와 등거리가 아니다.
3. (꼭짓점을 뺀 원뿔) $c > 0$이 실수이고
   $$
   \begin{aligned}
   &C = \{x \in \mathbb{R}^3 : x_3 > 0, \\
   &\quad x_3 = c\sqrt{x_1^2 + x_2^2}\}
   \end{aligned}
   $$
   에 유도 계량을 주자. $C$는 연결인 $2$차원 다양체이고 평탄하지만 완비가 아니다.
4. (콤팩트 초곡면) $n \ge 2$이고 $M \subseteq \mathbb{R}^{n+1}$이 공집합이 아닌 콤팩트 $n$차원 다양체이면, $M$에 유도 계량을 준 것은 평탄하지 않다.
5. (회전 원환면)
   $$
   \begin{aligned}
   &\mathcal{T} = \bigl\{x \in \mathbb{R}^3 : \\
   &\quad \bigl(\sqrt{x_1^2 + x_2^2} - 2\bigr)^2 + x_3^2 = 1\bigr\}
   \end{aligned}
   $$
   은 콤팩트 $2$차원 다양체이고 $T$와 미분동형이다. 유도 계량을 준 $\mathcal{T}$는 평탄하지 않지만, $\mathcal{T}$ 위에는 평탄한 리만 계량도 있다.
:::

:::english
Let $N$ and $m$ be natural numbers and give $\mathbb{R}^m$ the induced metric.

1. (Complete and flat) Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m$ with a Riemannian metric $g$. Then $(M, g)$ is complete and flat if and only if there is a map $P : \mathbb{R}^m \to M$ that is a local isometry and a covering map. If moreover $M$ is simply connected, then $P$ is a Riemannian isometry.
2. (Torus and cylinder) $T = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$ and $Z = \mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$ with the induced metrics are connected, complete and flat. $T$ is compact, $Z$ is not, and neither is simply connected. Hence neither is isometric to $\mathbb{R}^2$.
3. (Cone without its vertex) For $c > 0$, the set $C = \{x \in \mathbb{R}^3 : x_3 > 0,\ x_3 = c\sqrt{x_1^2 + x_2^2}\}$ with the induced metric is a connected flat $2$-manifold that is not complete.
4. (Compact hypersurfaces) If $n \ge 2$ and $M \subseteq \mathbb{R}^{n+1}$ is a nonempty compact $n$-manifold, then $M$ with the induced metric is not flat.
5. (Torus of revolution) $\mathcal{T} = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$ is a compact $2$-manifold diffeomorphic to $T$. With the induced metric it is not flat, but there is also a flat Riemannian metric on $\mathcal{T}$.
:::

## 직관

종이 한 장을 구기거나 늘이지 않고 말면 원기둥이 되고, 부채꼴로 잘라 말면 원뿔이 됩니다. 종이 위에서 잰 길이는 그대로이므로 둘 다 평탄합니다. 그러나 원뿔에는 꼭짓점이라는 문제가 있습니다. 꼭짓점을 향해 곧게 가면 유한한 거리 안에 길이 끝납니다. 꼭짓점은 매끄러운 점이 아니어서 다양체에 넣을 수 없습니다.

원기둥의 두 끝을 마저 이으면 토러스가 될까요? $3$차원 공간에서 이렇게 하면 바깥쪽은 늘어나고 안쪽은 줄어듭니다. 도넛의 바깥쪽은 공처럼 볼록하고 안쪽은 안장처럼 휘었습니다. 차원을 하나 더 쓰면 늘이지 않고 이을 수 있습니다. 두 원을 서로 다른 평면에 놓은 $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$이 그것입니다.

같은 토러스라도 계량에 따라 곡률이 다릅니다. 모양(위상)이 정하는 것과 계량이 정하는 것은 따로입니다. 콤팩트 곡면이 $3$차원 공간 안에 매끄럽게 놓여 있으면 원점에서 가장 먼 점에서는 반드시 공처럼 볼록하므로, 공간에서 물려받은 계량은 평탄할 수 없습니다.

## 증명

:::idea
(1)은 유클리드 공간의 원점에서의 지수 사상이 항등사상이라는 것을 상수곡률의 국소 꼴에 넣은 것이다. 나머지는 이미 계산한 곡률과 완비의 판정을 모은다. (5)의 평탄한 계량은 토러스의 계량을 미분동형으로 옮겨 얻는다.
:::

:::hint
(1)에서 $P(x) = \exp_p(\iota(x))$로 두고, $\iota : \mathbb{R}^m \to T_pM$은 내적을 지키게 잡는다.
:::

:::hint
원뿔은 함수 $h(x) = c\sqrt{x_1^2 + x_2^2}$의 그래프이다. $h_{11}h_{22} - h_{12}^2$을 계산한다.
:::

:::hint
원뿔 위에서 꼭짓점으로 다가가는 수열은 리만 거리로 코시 수열이다.
:::

:::proof
"완비 (n)"은 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]], "피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]], "초곡면 (n)"은 [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 번호이다.

**(1).** $(M, g)$가 완비이고 평탄하다고 하자. $p \in M$을 잡는다. 호프–리노 정리의 (2)의 (c)에 의해 $\exp_p$는 $T_pM$ 전체에서 정해지고, [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (2)에 의해 매끄럽다. $T_pM$의 $g_p$에 대한 정규직교 기저 $b_1, \dots, b_m$을 잡고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)) $\iota(x) = x_1b_1 + \cdots + x_mb_m$이라 하면 $\iota : \mathbb{R}^m \to T_pM$은 내적을 지키는 선형 동형사상이다. $P(x) = \exp_p(\iota(x))$로 정한 $P : \mathbb{R}^m \to M$은 매끄럽고, $x, w \in \mathbb{R}^m$에서 $d_xP(w) = d_{\iota(x)}\exp_p(\iota(w))$이다.

평탄한 것은 상수곡률 $0$을 갖는 것과 같다([[sectional-curvature|단면곡률]]의 (3)). $\mathbb{R}^m$도 그렇고, $\mathbb{R}^m$의 점 $0$에서의 지수 사상은 항등사상이므로([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (1)) 그 미분도 항등사상이다. 따라서 상수곡률 계량의 국소 꼴의 (1)을 $\mathbb{R}^m$의 점 $0$과 $M$의 점 $p$에 쓰면 모든 $x$, $w$에서 $|d_xP(w)|_g = \lVert w \rVert$이다. 차원이 같으므로 $P$는 국소 등거리사상이다(리만 등거리사상과 끌어온 계량의 (1)의 (i)). $\mathbb{R}^m$은 연결이고 완비이므로(상수곡률 계량의 국소 꼴의 (3)) 피복 (1)의 (iii)에 의해 $P$는 피복 사상이다.

거꾸로 $P : \mathbb{R}^m \to M$이 국소 등거리사상이면서 피복 사상이라 하자. $\mathbb{R}^m$이 완비이므로 피복 (1)의 (i)에 의해 $(M, g)$는 완비이고 $P$는 전사이다. $\mathbb{R}^m$의 리만 곡률은 $0$이고 $d_xP$는 $\mathbb{R}^m$에서 $T_{P(x)}M$으로 가는 동형사상이므로, [[riemann-curvature-tensor|리만 곡률]]의 (4)의 (iii)에 의해 $M$의 리만 곡률은 $P(x)$에서 $0$이다. $P$가 전사이므로 $(M, g)$는 평탄하다.

$M$이 단일연결이면 피복 (2)에 의해 $P$는 리만 등거리사상이다.

**(2).** [[curvature-examples|곡률의 계산]]의 (5)의 (iii)에 의해 $T$와 $Z$에서 $R = 0$이다. $T$는 [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (i)에 의해 콤팩트이고 연결이므로 완비 (1)에 의해 완비이다. $Z = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$은 $\mathbb{R}^3$의 닫힌집합이고 유계가 아니다. $Z$는 $\mathbb{R}^2$의 연속 상이므로($x$를 $(\cos x_1, \sin x_1, x_2)$로 보내는 사상) 경로연결이고([[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)) 따라서 연결이다([[path-connected-space|경로연결 공간]]의 (3)). 완비 (2)에 의해 $Z$는 완비이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트가 아니다.

$\mathbb{R}^2$는 완비이므로, 피복 (2)에 의해 $\mathbb{R}^2$에서 단일연결인 다양체로 가는 국소 등거리사상은 리만 등거리사상이고 특히 단사이다. 닫힌 측지선의 예의 (1)의 $P : \mathbb{R}^2 \to T$는 국소 등거리사상이지만 $P(0, 0) = P(2\pi, 0)$이므로 단사가 아니다. 따라서 $T$는 단일연결이 아니다. $P_Z(x) = (\cos x_1, \sin x_1, x_2)$로 정한 $P_Z : \mathbb{R}^2 \to Z$는
$$
\begin{aligned}
&d_xP_Z(w) \\
&= (-w_1\sin x_1,\ w_1\cos x_1,\ w_2)
\end{aligned}
$$
이므로 $\lVert d_xP_Z(w) \rVert = \lVert w \rVert$를 만족해 국소 등거리사상이고, $P_Z(0, 0) = P_Z(2\pi, 0)$이다. 따라서 $Z$도 단일연결이 아니다. $\mathbb{R}^2$는 단일연결이고(상수곡률 계량의 국소 꼴의 (3)) 리만 등거리사상은 위상동형사상이므로, 단일연결 공간의 (3)에 의해 $T$와 $Z$는 $\mathbb{R}^2$와 등거리가 아니다.

**(3).** $O = \mathbb{R}^2 - \{0\}$이라 하고 $h(x) = c\rho$, $\rho = \sqrt{x_1^2 + x_2^2}$으로 두자. $h$는 $O$에서 매끄럽고 $C$는 $h$의 그래프이다. 초곡면 (3)에 의해 $x$를 $x \frown h(x)$로 보내는 $\psi$는 상이 $C$인 국소 매개화이고, 따라서 $C$는 $2$차원 다양체이다([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)). $O$는 연결이고(완비 (6)의 (ii)) $\psi : O \to C$는 위상동형사상이므로 $C$는 연결이다. $h$의 이계 편도함수는
$$
\begin{gathered}
h_{11} = \frac{c\,x_2^2}{\rho^3}, \qquad h_{22} = \frac{c\,x_1^2}{\rho^3}, \\
h_{12} = -\frac{c\,x_1x_2}{\rho^3}
\end{gathered}
$$
이므로 $h_{11}h_{22} - h_{12}^2 = 0$이다. 초곡면 (3)의 (ii)에 의해 $C$의 모든 점에서 접평면의 단면곡률은 $0$이고, 단면곡률의 (3)에 의해 $C$는 평탄하다.

$C$의 유도 계량을 $g$라 하고 $p \in C$를 잡자. $0 < s \le 1$이면 $sp \in C$이다. 자연수 $j \le k$에 대하여 $\tfrac{1}{j}p$와 $\tfrac{1}{k}p$를 잇는 선분은 $C$에 들고 길이가 $(\tfrac{1}{j} - \tfrac{1}{k})\lVert p \rVert$이므로 $d_g(\tfrac{1}{j}p, \tfrac{1}{k}p)$는 이 값 이하이다. 따라서 수열 $(\tfrac{1}{j}p)$는 $(C, d_g)$의 코시 수열이다. 이것이 $(C, d_g)$에서 $q \in C$로 수렴한다면 [[riemannian-distance|리만 거리와 그 위상]]의 (3)의 (i)에 의해 $\mathbb{R}^3$에서도 $q$로 수렴한다. 그러나 $\mathbb{R}^3$에서 이 수열의 극한은 $0$이고 $0 \notin C$이다. 따라서 $(C, g)$는 완비가 아니다.

**(4).** 초곡면 (5)에 의해 $M$의 어떤 점 $p$에서는 $T_pM$의 모든 평면의 단면곡률이 $\lVert p \rVert^{-2} > 0$ 이상이다. $n \ge 2$이므로 $T_pM$에는 평면이 있다. 단면곡률의 (3)에 의해 $R_p \ne 0$이다.

**(5).** $\rho(x) = \sqrt{x_1^2 + x_2^2}$으로 쓴다. $x \in \mathcal{T}$이면 $|\rho(x) - 2| \le 1$이므로 $1 \le \rho(x) \le 3$이고 $|x_3| \le 1$이다. $T = \{y \in \mathbb{R}^4 : y_1^2 + y_2^2 = 1,\ y_3^2 + y_4^2 = 1\}$의 점 $y$와 $\mathcal{T}$의 점 $x$에서
$$
\begin{aligned}
\Phi(y) &= \bigl((2 + y_3)y_1, \\
&\qquad (2 + y_3)y_2,\ y_4\bigr), \\
\Theta(x) &= \Bigl(\frac{x_1}{\rho(x)},\ \frac{x_2}{\rho(x)}, \\
&\qquad \rho(x) - 2,\ x_3\Bigr)
\end{aligned}
$$
로 정하자. $y \in T$이면 $y_3 \ge -1$이므로 $\rho(\Phi(y)) = 2 + y_3 > 0$이고 $(\rho(\Phi(y)) - 2)^2 + y_4^2 = y_3^2 + y_4^2 = 1$이다. 곧 $\Phi(y) \in \mathcal{T}$이다. $x \in \mathcal{T}$이면 $\Theta(x) \in T$이다. 식에 넣으면 $\Theta(\Phi(y)) = y$이고 $\Phi(\Theta(x)) = x$이다. $\Phi$는 다항식으로 주어지고 $\Theta$는 열린집합 $\{x \in \mathbb{R}^3 : \rho(x) > 0\}$에서 매끄러우므로, $\Phi : T \to \mathcal{T}$는 [[smooth-map-on-a-subset|매끄러운 미분동형]]이다.

$\mathcal{T}$가 $2$차원 다양체라는 것을 보이자. 열린집합 $\{x \in \mathbb{R}^3 : \rho(x) > 0\}$에서 $f(x) = (\rho(x) - 2)^2 + x_3^2 - 1$은 매끄럽고 $\mathcal{T}$는 그 안에서 $f$의 값이 $0$인 점 전체이다. $f$의 편도함수는
$$
\frac{2(\rho - 2)x_1}{\rho}, \quad \frac{2(\rho - 2)x_2}{\rho}, \quad 2x_3
$$
이고, 앞의 두 수의 제곱의 합은 $4(\rho - 2)^2$이다. 세 수가 모두 $0$이면 $\rho = 2$이고 $x_3 = 0$이므로 $f(x) = -1$이다. 따라서 $\mathcal{T}$의 점에서 $Df(x)$는 전사이고, 국소 매개화, 그래프, 방정식의 (1)의 (ii)에 의해 $\mathcal{T}$는 $2$차원 다양체이다. $T$가 콤팩트이므로 $\mathcal{T} = \Phi(T)$는 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)).

(4)에 의해 유도 계량을 준 $\mathcal{T}$는 평탄하지 않다. $T$의 유도 계량을 $g_T$라 하고 $\mathcal{T}$에 $\Theta$로 끌어온 계량 $\Theta^*g_T$를 주면, 리만 등거리사상과 끌어온 계량의 (2)의 (iii)에 의해 $\Theta : (\mathcal{T}, \Theta^*g_T) \to (T, g_T)$는 리만 등거리사상이다. $\mathcal{T}$는 공집합이 아니므로 그 항목의 (1)의 (iii)에 의해 $\Theta$는 국소 등거리사상이고, $x \in \mathcal{T}$에서 $d_x\Theta$는 단사이다. (2)에 의해 $T$는 평탄하므로 리만 곡률의 (4)의 (iii)에 의해 $\Theta^*g_T$도 평탄하다.
:::

## 예시와 반례

:::example[부채꼴을 말아 만든 원뿔]
$c = \sqrt{3}$이면 원뿔 위의 점에서 꼭짓점까지의 거리는 $\sqrt{1 + c^2}\,\rho = 2\rho$입니다. 꼭짓점에서 거리가 $2\rho$인 점들은 둘레가 $2\pi\rho$인 원을 이룹니다. 평면에서 반지름이 $2\rho$인 원의 둘레는 $4\pi\rho$이므로 이 원뿔은 반원판을 말아 만든 것입니다. 꼭짓점 둘레의 각이 $2\pi$가 아니라 $\pi$이고, 그래서 꼭짓점을 매끄럽게 메울 수 없습니다.
:::

:::example[회전 원환면의 두 점]
$\mathcal{T}$의 원점에서 가장 먼 점은 $(3, 0, 0)$과 그것을 $x_3$축 둘레로 돌린 점들입니다. (4)의 증명에 의해 그곳의 가우스 곡률은 $\tfrac{1}{9}$ 이상입니다. 실제 값은 두 주곡률의 크기 $1$과 $\tfrac{1}{3}$을 곱한 $\tfrac{1}{3}$입니다. 안쪽의 점 $(1, 0, 0)$에서는 두 방향으로 반대로 휘어 곡률이 $-1$입니다.
:::

:::counterexample[완비를 빼면]
열린 원판 $\{x \in \mathbb{R}^2 : \lVert x \rVert < 1\}$의 유도 계량은 평탄하고 원판은 단일연결입니다. 그러나 $\mathbb{R}^2$와 등거리가 아닙니다. 원판의 두 점은 거리가 $2$보다 작지만 평면의 두 점은 얼마든지 멀 수 있습니다. (1)에서 완비를 뺄 수 없습니다.
:::

:::counterexample[차원이 1이면]
(4)에서 $n = 1$이면 결론이 거짓입니다. 원 $\mathbb{S}^1 \subseteq \mathbb{R}^2$은 콤팩트이지만, $1$차원에서는 늘 $R = 0$이므로(리만 곡률의 (5)의 (i)) 평탄합니다. 평면 위에서 굽은 것은 밖에서 본 모양이고, 곡선 위의 길이만으로는 드러나지 않습니다.
:::

## 확인 질문

:::check[평평한 토러스 T 를 ℝ³ 안으로 옮겨, 유도 계량이 T 의 계량과 같아지게 하는 매끄러운 미분동형 T → M ⊆ ℝ³ 이 있는가?]
없습니다. 그런 $M$은 $\mathbb{R}^3$ 안의 콤팩트 $2$차원 다양체이고 유도 계량이 평탄할 텐데, 이것은 (4)에 어긋납니다.
:::

:::check[원뿔 C 를 피복하는 국소 등거리사상 ℝ² → C 가 있는가?]
없습니다. 있다면 (1)에 의해 $C$가 완비여야 합니다. 평면의 조각과는 어디에서나 맞지만, 평면 전체를 원뿔에 감으려 하면 꼭짓점에서 막힙니다.
:::

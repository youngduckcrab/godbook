---
title: 카르탕–아다마르 정리
title_en: The Cartan–Hadamard Theorem
aliases: [카르탕-아다마르 정리, 아다마르–카르탕 정리, 아다마르 정리, Cartan-Hadamard theorem, Hadamard-Cartan theorem, Hadamard's theorem on nonpositive curvature]
kind: theorem
field: differential-geometry
msc: ["53C20", "53C22", "57R19"]
level: undergrad
summary: 완비이고 단면곡률이 0 이하인 연결 리만 다양체에서는 어느 점에서나 지수 사상이 접공간에서 다양체로 가는 피복 사상이다. 여기에 더해 단일연결이면 지수 사상은 미분동형이고, 어느 두 점도 정확히 하나의 측지선으로 이어진다.
requires: [exponential-map-of-a-riemannian-manifold, conjugate-points-along-a-geodesic, riemannian-geodesic, hopf-rinow-theorem, sectional-curvature, isometry-of-riemannian-manifolds, immersions-and-embeddings, covering-map, simply-connected-space, smooth-map-on-a-subset, uniform-normal-radius, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, riemannian-metric-examples, path-connected-space, local-isometry-is-a-covering, complete-riemannian-manifolds, heine-borel-in-rn, sphere-is-simply-connected, riemannian-geodesic-examples, curvature-examples, orthonormal-basis-exists]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Hadamard–Cartan theorem 소소절 (원고 2017–2085행)"
    checked: original
    note: "K ≤ 0인 완비 다양체에서 지수 사상이 피복 사상이라는 것과 단일연결이면 ℝⁿ과 미분동형이라는 것이 있다. 켤레점이 없다는 것에서 계량을 끌어오고, 원점에서 나가는 직선이 측지선이므로 끌어온 계량이 완비라는 증명의 흐름이 같다. 완비 다양체에서 나가는 국소 등거리사상이 피복 사상이라는 사실로 끝맺는 것도 같다. 출처는 그것을 같은 소소절의 따름정리로 두고, 이 항목은 앞 항목의 정리를 쓴다."
  - ref: bishop-riemannian-geometry
    loc: "9.1 Hadamard manifolds, Theorem 9.2, p.55"
    checked: original
    note: "한 점 p가 켤레점을 갖지 않는다는 가정만으로 지수 사상이 피복 사상이라고 적는다. (1)은 이 꼴을 따랐다. 출처에는 K ≤ 0일 때 끝점을 고정한 호모토피류마다 측지선이 정확히 하나라는 말도 있고, 이 항목은 단일연결인 경우만 싣는다. 출처는 끌어온 계량이 거리를 늘리는 정도의 하한으로 곡선을 들어 올린다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "Riemannian manifolds with nonpositive sectional curvature 절의 첫 문단, p.18"
    checked: original
    note: "보편 피복 공간이 ℝⁿ과 미분동형이라는 꼴로 적혀 있다."
  - ref: martelli-geometric-topology
    loc: "1.7.3 Aspherical cell-complexes, Theorem 1.7.9, p.39"
    checked: original
    note: "K ≤ 0인 완비 다양체의 보편 피복 공간이 ℝⁿ과 미분동형이라는 꼴로 적고, 지수 사상의 미분이 어디에서나 가역이고 지수 사상이 피복 사상이라는 증명의 개요를 붙인다. (2)와 (3)의 내용이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
지수 사상 $\exp_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 켤레 시각은 [[conjugate-points-along-a-geodesic|측지선을 따른 켤레점]], 최대 측지선 $\gamma_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 단면곡률에 대한 조건 $K_g \le 0$은 [[sectional-curvature|단면곡률]], 국소 등거리사상과 끌어온 계량 $F^*g$는 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 잠김은 [[immersions-and-embeddings|잠김과 매장]], 피복 사상은 [[covering-map|피복 사상]], 단일연결은 [[simply-connected-space|단일연결 공간]], 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 가장 짧은 측지선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $T_pM$은 [[riemannian-metric-examples|리만 계량의 예]]의 (7)에 의해 $m$차원 다양체이다.

$(M, g)$가 완비이고 $p \in M$일 때, $0$이 아닌 모든 $v \in T_pM$에서 $\gamma_{p,v} : \mathbb{R} \to M$을 따른 $0$의 켤레 시각이 없으면 **$p$에서 나가는 측지선에 켤레점이 없다**고 한다.

다음이 성립한다. (1)–(3)에서 $(M, g)$는 완비이다.

1. (켤레점이 없으면 피복 사상이다) $p \in M$이고 $p$에서 나가는 측지선에 켤레점이 없다고 하자. 그러면 $\exp_p : T_pM \to M$은 잠김이고, 끌어온 계량 $\tilde{g} = \exp_p^*g$는 $T_pM$ 위의 완비인 리만 계량이며, $\exp_p : (T_pM, \tilde{g}) \to (M, g)$는 국소 등거리사상이고 피복 사상이다.
2. (카르탕–아다마르 정리) $K_g \le 0$이면 모든 $p \in M$에서 (1)의 가정이 성립한다. 따라서 모든 $p \in M$에서 $\exp_p : T_pM \to M$은 피복 사상이다.
3. (단일연결인 경우) $M$이 단일연결이라 하자.
   - (i) $p \in M$에서 나가는 측지선에 켤레점이 없으면 $\exp_p : T_pM \to M$은 매끄러운 미분동형이고, $M$은 $\mathbb{R}^m$과 미분동형이다. 또 모든 $q \in M$에 대하여 $p$에서 $q$로 가는 측지선 $[0, 1] \to M$이 정확히 하나 있고, 그것은 가장 짧은 측지선이다.
   - (ii) $K_g \le 0$이면 (i)의 결론이 모든 $p \in M$에서 성립한다. 곧 $M$의 어느 두 점도 정확히 하나의 측지선 $[0, 1] \to M$으로 이어지고, 그것은 가장 짧다.
4. (콤팩트이고 단일연결이면) $M$이 콤팩트이고 단일연결이면 $M$ 위의 어떤 리만 계량 $h$도 $K_h \le 0$을 만족하지 않는다. 특히 $n \ge 2$이면 $\mathbb{S}^n$에는 단면곡률이 $0$ 이하인 리만 계량이 없다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$. When $(M, g)$ is complete and $p \in M$, we say that the geodesics leaving $p$ have no conjugate points if for every nonzero $v \in T_pM$ there is no conjugate time of $0$ along $\gamma_{p,v} : \mathbb{R} \to M$. In (1)–(3), $(M, g)$ is complete.

1. (No conjugate points give a covering map) Suppose the geodesics leaving $p \in M$ have no conjugate points. Then $\exp_p : T_pM \to M$ is an immersion, the pullback metric $\tilde{g} = \exp_p^*g$ is a complete Riemannian metric on $T_pM$, and $\exp_p : (T_pM, \tilde{g}) \to (M, g)$ is a local isometry and a covering map.
2. (Cartan–Hadamard theorem) If $K_g \le 0$, the hypothesis of (1) holds at every $p \in M$. Hence $\exp_p : T_pM \to M$ is a covering map for every $p \in M$.
3. (The simply connected case) Let $M$ be simply connected.
   - (i) If the geodesics leaving $p \in M$ have no conjugate points, then $\exp_p : T_pM \to M$ is a diffeomorphism, and $M$ is diffeomorphic to $\mathbb{R}^m$. Moreover for every $q \in M$ there is exactly one geodesic $[0, 1] \to M$ from $p$ to $q$, and it is a shortest geodesic.
   - (ii) If $K_g \le 0$, the conclusion of (i) holds at every $p \in M$. That is, any two points of $M$ are joined by exactly one geodesic $[0, 1] \to M$, and it is shortest.
4. (Compact and simply connected) If $M$ is compact and simply connected, then no Riemannian metric $h$ on $M$ satisfies $K_h \le 0$. In particular, for $n \ge 2$ the sphere $\mathbb{S}^n$ has no Riemannian metric with sectional curvature at most $0$.
:::

## 직관

한 점에 서서 모든 방향으로 곧은 길을 쏘아 봅시다. 접공간은 이 길들의 지도입니다. 지도의 원점에서 $v$만큼 간 곳이 실제로는 $\exp_p(v)$입니다. 구면에서는 길들이 반대편 점에서 다시 모이므로 지도의 원 하나가 점 하나로 접힙니다.

곡률이 $0$ 이하이면 같은 점에서 나간 이웃한 두 길의 간격은, 야코비 장으로 재면 다시 $0$이 되지 않습니다. 그러면 지도는 어디에서도 접히지 않고, 작은 조각마다 지도와 실제가 일대일로 맞습니다. 그래도 지도 전체가 일대일인 것은 아닙니다. 원기둥에서는 둘레를 한 바퀴 돌아오는 길이 있어서, 지도의 여러 점이 같은 곳을 가리킵니다. 평평한 종이를 원기둥에 끝없이 감은 모습입니다. 이것이 피복 사상입니다.

지도가 여러 겹이면 겹과 겹 사이를 잇는 길이 공간에서는 한 점으로 줄일 수 없는 고리가 됩니다. 단일연결이면 그런 고리가 없으므로 지도는 한 겹이고, 공간 전체가 유클리드 공간과 같은 모양입니다. 곡률의 부호라는 국소적인 조건이 공간 전체의 모양을 정합니다.

## 증명

:::idea
켤레점이 없으면 지수 사상의 미분이 모든 곳에서 동형사상이므로 계량을 접공간으로 끌어올 수 있다. 끌어온 계량에서 원점을 지나는 직선은 측지선이고 끝없이 나아가므로 이 계량은 완비이다. 완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다.
:::

:::hint
$v \ne 0$일 때 $d_v\exp_p$가 동형사상인지는 시각 $1$이 $0$의 켤레 시각인지로 정해진다. $v = 0$은 따로 본다.
:::

:::hint
국소 등거리사상은 측지선을 측지선으로 옮기고, 거꾸로 옮긴 곡선이 측지선이면 원래 곡선도 측지선이다. 직선 $t \to tw$에 이것을 쓴다.
:::

:::hint
완비인지 확인하려면 한 점에서 나가는 측지선만 보면 된다. 접공간에서는 원점이 그 점이다.
:::

:::proof
"호프–리노 (n)"은 호프–리노 정리, "지수 사상 (n)"은 지수 사상, "등거리 (n)"은 리만 등거리사상과 끌어온 계량, "피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]]의 번호이다. 완비이면 호프–리노 (2)의 (c)에 의해 모든 $p \in M$에서 $\exp_p$는 $T_pM$ 전체에서 정해지고, 지수 사상 (2)에 의해 매끄럽다.

**(1).** *잠김이다.* $v \in T_pM$이라 하자. 리만 계량의 예의 (7)에 의해 $T_pM$의 점 $v$에서의 접공간은 $T_pM$이므로 $d_v\exp_p$는 $T_pM$에서 $T_{\exp_p(v)}M$으로 가는 선형사상이고, 두 공간의 차원은 모두 $m$이다. $v = 0$이면 지수 사상 (3)에 의해 $d_0\exp_p$는 항등사상이다. $v \ne 0$이면 시각 $1$은 $\gamma_{p,v}$를 따른 $0$의 켤레 시각이 아니므로, 측지선을 따른 켤레점의 (2)를 $t_1 = 1$에 쓰면 $d_v\exp_p$는 동형사상이다. 어느 경우에나 단사이므로 $\exp_p$는 잠김이다.

*국소 등거리사상이다.* 등거리 (2)에 의해 $\tilde{g} = \exp_p^*g$는 $T_pM$ 위의 리만 계량이고, 그 (i)에 의해 $\exp_p : (T_pM, \tilde{g}) \to (M, g)$는 계량을 보존한다. 두 다양체의 차원이 같으므로 국소 등거리사상이다.

*완비이다.* $w \in T_pM$이라 하고 $c : \mathbb{R} \to T_pM$을 $c(t) = tw$로 정하자. $c$는 매끄럽고 지수 사상 (2)에 의해 $\exp_p \circ c = \gamma_{p,w}$는 $(M, g)$의 측지선이다. 리만 측지선의 (6)에 의해 $c$는 $(T_pM, \tilde{g})$의 측지선이다. $c(0) = 0$이고 $c'(0) = w$이므로, $(T_pM, \tilde{g})$에서 점 $0$을 처음 속도 $w$로 떠나는 최대 측지선은 $\mathbb{R}$ 전체에서 정해진다(리만 측지선의 (4)의 (ii)). $w$는 점 $0$에서의 접공간 $T_pM$의 아무 벡터이므로, $0$에서의 지수 사상은 이 접공간 전체에서 정해진다. $T_pM$은 공집합이 아니고, 어느 두 점을 잇는 선분도 품으므로 연결이다([[path-connected-space|경로연결 공간]]의 (3)). 따라서 호프–리노 (2)의 (b)에 의해 $(T_pM, \tilde{g})$는 완비이다.

*피복 사상이다.* $T_pM$과 $M$은 공집합이 아니고 연결인 $m$차원 다양체이고 $(T_pM, \tilde{g})$는 완비이므로, 피복 (1)의 (iii)에 의해 $\exp_p$는 피복 사상이다.

**(2).** $K_g \le 0$이면 측지선을 따른 켤레점의 (4)에 의해 어떤 측지선을 따라서도 켤레 시각이 없다. 따라서 모든 $p$에서 (1)의 가정이 성립하고, (1)에 의해 $\exp_p$는 피복 사상이다.

**(3).** (i) (1)에 의해 $\exp_p : (T_pM, \tilde{g}) \to (M, g)$는 완비인 다양체에서 나가는 국소 등거리사상이고 $M$은 단일연결이다. 피복 (2)에 의해 이것은 리만 등거리사상이고, 특히 매끄러운 미분동형이다. 표준내적에 대한 $T_pM$의 정규직교 기저 $b_1, \dots, b_m$을 잡으면([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)) $x \in \mathbb{R}^m$을 $x_1b_1 + \cdots + x_mb_m$으로 보내는 사상은 $\mathbb{R}^m$에서 $T_pM$으로 가는 매끄러운 전단사이고, 역함수는 $v$를 $(\langle v, b_1 \rangle, \dots, \langle v, b_m \rangle)$으로 보내므로 매끄럽다. 둘을 합성하면 $\mathbb{R}^m$에서 $M$으로 가는 매끄러운 미분동형을 얻는다.

$q \in M$이라 하자. $p$에서 시작하는 측지선 $\sigma : [0, 1] \to M$은 $v = \sigma'(0)$에 대하여 $\sigma(t) = \exp_p(tv)$이고(리만 측지선의 (4)의 (ii)와 지수 사상 (2)), 거꾸로 모든 $v \in T_pM$은 이런 측지선을 준다. $\sigma(1) = q$인 것은 정확히 $\exp_p(v) = q$일 때이고, $\exp_p$는 전단사이므로 그런 $v$는 정확히 하나이다. 따라서 $p$에서 $q$로 가는 측지선 $[0, 1] \to M$은 정확히 하나이다. 호프–리노 (3)에 의해 $p$에서 $q$로 가는 가장 짧은 측지선 $[0, 1] \to M$이 있으므로, 이 하나가 그것이다.

(ii) (2)에 의해 모든 $p \in M$에서 (i)의 가정이 성립한다.

**(4).** $M$이 콤팩트이고 단일연결이며 $h$가 $K_h \le 0$인 $M$ 위의 리만 계량이라고 가정하자. [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (1)에 의해 $(M, h)$는 완비이다. (3)을 $h$에 쓰면 $M$은 $\mathbb{R}^m$과 미분동형이고, 특히 위상동형이다. 그러면 $\mathbb{R}^m$은 콤팩트이다(열린 덮개와 콤팩트 공간의 (7)의 (ii)). $m \ge 1$이므로 이것은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 어긋난다. $n \ge 2$이면 $\mathbb{S}^n$은 콤팩트이고([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)) 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)) 이 결론이 적용된다.
:::

## 예시와 반례

:::example[유클리드 공간]
$\mathbb{R}^m$의 유도 계량은 곡률이 $0$이고 완비이며 $\exp_p(v) = p + v$입니다(측지선과 지수 사상의 예의 (1)). 지수 사상은 평행이동이고, 두 점을 잇는 측지선은 선분 하나입니다. (3)은 이 그림이 곡률이 음수인 공간에서도 그대로라고 말합니다.
:::

:::example[상반평면]
상반평면 $\mathsf{U}^2$의 계량은 상수곡률 $-1$을 갖고([[curvature-examples|곡률의 계산]]의 (3)의 (i)), 모든 측지선이 $\mathbb{R}$ 전체로 늘어나므로 완비입니다(측지선과 지수 사상의 예의 (3)의 (iii)). 또 어느 두 점을 잇는 선분도 품으므로 단일연결입니다. 따라서 두 점을 잇는 측지선은 정확히 하나이고 가장 짧습니다. 서로 다른 두 점의 첫째 좌표가 같으면 수직선의 토막이고, 다르면 두 점을 지나며 중심이 경계 위에 있는 반원의 호입니다.
:::

:::example[원기둥]
$\mathbb{S}^1 \frown \mathbb{R}^1$의 유도 계량은 완비이고 $R = 0$이므로(곡률의 계산의 (5)의 (iii)) (2)에 의해 지수 사상은 피복 사상입니다. 점 $p = (1, 0, 0)$에서 접벡터 $v = (0, a, b)$의 지수 사상의 값은 $(\cos a, \sin a, b)$입니다. $a$를 $2\pi$의 정수배만큼 바꾸어도 값이 같으므로 단사가 아닙니다. $p$에서 $(1, 0, 1)$로 가는 측지선 $[0, 1] \to \mathbb{S}^1 \frown \mathbb{R}^1$은 정수마다 하나씩, 무한히 많습니다. 단일연결이 아니면 (3)의 결론이 깨질 수 있습니다.
:::

:::counterexample[곡률이 양수이면]
$\mathbb{S}^2$는 완비이고 단일연결이지만 상수곡률 $1$을 갖습니다. $\lVert v \rVert = \pi$인 모든 $v$에서 $\exp_p(v) = -p$이므로, 지수 사상은 반지름이 $\pi$인 원 전체를 한 점으로 보냅니다. 그곳에서는 잠김이 아니고, $p$에서 $-p$로 가는 가장 짧은 측지선은 무한히 많습니다.
:::

:::counterexample[완비를 빼면 잇는 측지선이 없을 수 있다]
평면에서 반직선을 뺀 $M = \mathbb{R}^2 - \{(x, 0) : x \ge 0\}$에 유도 계량을 줍시다. 곡률은 $0$이고, 점 $(-1, 0)$에서 $M$의 모든 점으로 가는 선분이 $M$에 포함되므로 단일연결입니다. 그러나 $(1, 1)$과 $(1, -1)$을 잇는 측지선은 없습니다. $M$의 측지선은 직선의 토막이고(측지선과 지수 사상의 예의 (1)), 두 점을 잇는 선분은 빠진 점 $(1, 0)$을 지나기 때문입니다. 호프–리노 (3)에 의해 이 계량은 완비가 아닙니다.
:::

## 확인 질문

:::check[(1)의 증명에서 끌어온 계량이 완비라는 것을 T_pM 의 모든 점이 아니라 원점에서만 확인했다. 왜 충분한가?]
호프–리노 정리의 (2)에서 (b)는 지수 사상이 접공간 전체에서 정해지는 점이 하나만 있으면 완비라고 말하기 때문입니다. 다른 점에서 나가는 $\tilde{g}$의 측지선은 직선이 아닐 수도 있어서 식으로 쓰기 어렵지만, 볼 필요가 없습니다.
:::

:::check[m = 1 일 때 (4)는 무엇을 말하는가?]
$1$차원에는 평면이 없으므로 $K_h \le 0$은 늘 성립하는 것으로 봅니다. 그러므로 (4)는 콤팩트이고 단일연결인 $1$차원 다양체가 공집합 말고는 없다는 말이 됩니다. 원 $\mathbb{S}^1$은 콤팩트이지만 단일연결이 아닙니다.
:::

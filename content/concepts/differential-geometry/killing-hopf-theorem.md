---
title: 완비 상수곡률 다양체
title_en: The Killing–Hopf Theorem
aliases: [킬링–호프 정리, 킬링-호프 정리, 공간꼴의 분류, 상수곡률 다양체의 분류, Killing-Hopf theorem, space form, classification of space forms]
kind: theorem
field: differential-geometry
msc: ["53C20", "53C24", "57R19"]
level: undergrad
summary: 차원이 2 이상이고 완비이며 곡률이 상수인 연결 리만 다양체는 구면이나 유클리드 공간이나 쌍곡공간이 길이를 지키며 덮는다. 여기에 더해 단일연결이면 그 셋 가운데 하나와 등거리이다. 곡률이 양수이면 콤팩트이고 기본군이 유한하다.
requires: [local-isometry-of-constant-curvature, sectional-curvature, hopf-rinow-theorem, isometry-of-riemannian-manifolds, covering-map, simply-connected-space, number-of-sheets, fundamental-group, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, isomorphism, exponential-map-of-a-riemannian-manifold, cartan-hadamard-theorem, local-isometry-is-a-covering, local-isometry-and-exponential-map, riemannian-geodesic-examples, complete-riemannian-manifolds, continuous-image-of-compact, bonnet-myers-theorem, fundamental-group-and-positive-ricci-curvature, continuous-image-of-path-connected, synge-theorem, closed-geodesic-examples, projections-of-rank-one, sphere-is-simply-connected]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2장의 첫 문단, p.45; 3.1.1 Hyperbolic, flat, and elliptic manifolds, Theorem 3.1.2, pp.73–74; 3.1.2 Complete hyperbolic manifolds, Proposition 3.1.3, Remark 3.1.5, pp.74–75"
    checked: original
    note: "차원이 2 이상이면 곡률이 1, 0, −1인 완비 단일연결 다양체가 하나씩뿐이라는 진술이 p.45에 있다. Theorem 3.1.2는 완비 단일연결 쌍곡다양체가 쌍곡공간과 등거리라는 것을, 작은 등거리사상을 경로를 따라 이어 붙여 증명하고 평탄한 경우와 양의 경우에도 같은 증명이 통한다고 적는다. Proposition 3.1.3과 Remark 3.1.5는 단일연결이 아닌 완비 다양체를 모형 공간을 등거리사상의 군으로 나눈 몫으로 적으며, (1)의 피복에 해당한다. 이 항목은 반대쪽으로, 모형 공간에서 다양체로 가는 사상을 지수 사상으로 만든다."
  - ref: martelli-geometric-topology
    loc: "3.4.9 Real projective spaces의 첫 문단과 Proposition 3.4.15, p.96"
    checked: original
    note: "곡률이 1인 완비 다양체가 콤팩트이고 기본군이 유한하다는 것을, 콤팩트 다양체 사이의 피복의 장수가 유한하다는 것에서 얻는다. 이 항목은 유한하다는 것을 리치 곡률에 대한 정리에서 얻고 장수와 견준다. Proposition 3.4.15는 짝수 차원에서 그런 다양체가 구면과 사영공간뿐이라는 것을 직교행렬의 고윳값으로 증명한다. 예시 '짝수 차원이고 방향을 줄 수 있으면'은 방향을 줄 수 있는 경우를 싱의 정리로 얻는다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "4절, Riemannian manifolds with constant sectional curvature의 첫 문단, p.16"
    checked: original
    note: "상수곡률인 완비 다양체는 모형 공간의 몫이라는 분류 정리를 증명 없이 언급한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
상수곡률은 [[sectional-curvature|단면곡률]], 모형 공간 $\mathfrak{M}^m_k$는 [[local-isometry-of-constant-curvature|상수곡률 계량의 국소 꼴]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 국소 등거리사상과 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 피복 사상은 [[covering-map|피복 사상]], 그 장수는 [[number-of-sheets|피복 사상의 장수]], 단일연결은 [[simply-connected-space|단일연결 공간]], 기본군은 [[fundamental-group|기본군]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $N$은 자연수, $m \ge 2$는 정수, $k$는 실수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고, $(M, g)$는 완비이며 상수곡률 $k$를 갖는다.

다음이 성립한다.

1. (모형 공간이 덮는다) $o \in \mathfrak{M}^m_k$, $p \in M$이고 $\iota : T_o\mathfrak{M}^m_k \to T_pM$이 두 계량의 내적을 지키는 선형 [[isomorphism|동형사상]]이라 하자. $F(o) = p$이고 $d_oF = \iota$인 국소 등거리사상 $F : \mathfrak{M}^m_k \to M$이 정확히 하나 있고, $F$는 피복 사상이다.
2. (킬링–호프 정리) $M$이 단일연결이면 (1)의 $F$는 리만 등거리사상이다. 따라서 차원이 $m$이고 완비이며 단일연결이고 같은 상수곡률 $k$를 갖는 공집합이 아닌 두 리만 다양체는 등거리이다.
3. (양의 곡률) $k > 0$이면 $M$은 콤팩트이고 모든 $p \in M$에서 $\pi_1(M, p)$는 유한군이다. 그 원소의 개수는 (1)의 $F$의 장수이다.
:::

:::english
Let $m \ge 2$, let $k$ be real, and let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m$ with a complete Riemannian metric $g$ of constant curvature $k$. Let $\mathfrak{M}^m_k$ be the model space of curvature $k$.

1. (The model space covers) Let $o \in \mathfrak{M}^m_k$, $p \in M$, and let $\iota : T_o\mathfrak{M}^m_k \to T_pM$ be a linear isomorphism preserving the inner products. There is exactly one local isometry $F : \mathfrak{M}^m_k \to M$ with $F(o) = p$ and $d_oF = \iota$, and $F$ is a covering map.
2. (Killing–Hopf theorem) If $M$ is simply connected, the $F$ of (1) is a Riemannian isometry. Hence any two nonempty complete simply connected Riemannian manifolds of dimension $m$ with the same constant curvature $k$ are isometric.
3. (Positive curvature) If $k > 0$, then $M$ is compact and $\pi_1(M, p)$ is finite for every $p \in M$. Its order is the number of sheets of the $F$ of (1).
:::

## 직관

곡률이 상수인 공간의 작은 조각은 모두 같은 모양입니다. 같은 모양의 타일을 가장자리가 맞게 계속 이어 붙이면 전체는 무엇이 될까요? 곡률이 $0$인 타일이라면 평면이 될 수도 있고, 한 방향으로 되돌아와 붙으면 원기둥이 될 수도 있습니다. 이 정리는 되돌아와 붙는 일만 빼면 가능성이 하나뿐이라고 말합니다.

방법은 한 점에서 펼치는 것입니다. 모형 공간의 점 $o$와 다양체의 점 $p$에 서서 방향을 맞추어 놓고, 모형에서 어느 방향으로 얼마만큼 가면 다양체에서도 같은 방향으로 같은 거리를 갑니다. 다양체가 완비이므로 길이 중간에 끊기지 않습니다. 곡률이 같으므로 이 대응은 길이를 지킵니다. 곡률이 $0$ 이하이면 모형의 모든 점은 $o$에서 곧은 길 하나로 이르므로 이것으로 끝입니다.

곡률이 양수이면 모형은 구면이고 문제가 하나 생깁니다. $o$의 반대편 점에는 모든 방향의 길이 한꺼번에 이릅니다. 어느 길을 따라 대응을 정해야 할까요? 다른 점 $o'$에 서서 한 번 더 펼치면 됩니다. $o$에서 펼친 것과 $o'$에서 펼친 것은 겹치는 곳에서 같고, 둘을 합치면 구면 전체가 덮입니다. 차원이 $2$ 이상이어서 구면에서 두 점을 빼도 이어져 있다는 것이 여기에 쓰입니다.

## 증명

:::idea
지수 사상 두 개 사이에 $\iota$를 끼운 사상은 정의되는 곳에서 국소 등거리사상이다. $k \le 0$이면 모형의 지수 사상이 미분동형이므로 이것으로 충분하다. $k > 0$이면 두 점에서 만든 사상을 붙인다. 완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다.
:::

:::hint
$k \le 0$일 때 모형 공간은 완비이고 단일연결이며 단면곡률이 $0$ 이하이다. 어느 정리를 쓸 수 있는가?
:::

:::hint
구면에서 $\exp_o$는 반지름이 $\pi/\sqrt{k}$인 열린 공에서 $-o$를 뺀 구면으로 가는 미분동형이다. $-o$의 둘레에서는 $o$도 $-o$도 아닌 점 $o'$에서 나가는 측지선을 쓴다.
:::

:::hint
연결인 다양체에서 나가는 두 국소 등거리사상은 한 점에서 값과 미분이 같으면 같다.
:::

:::proof
$\mathfrak{M} = \mathfrak{M}^m_k$로 쓰고 $\mathfrak{M}$의 지수 사상을 $\exp^0$, $M$의 지수 사상을 $\exp$로 쓴다. "국소 꼴 (n)"은 상수곡률 계량의 국소 꼴, "등거리 (n)"은 리만 등거리사상과 끌어온 계량, "피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]], "유일성"은 [[local-isometry-and-exponential-map|국소 등거리사상은 한 점의 미분으로 정해진다]]의 (2)를 가리킨다. 국소 꼴 (3)에 의해 $\mathfrak{M}$은 연결이고 완비이며 상수곡률 $k$를 갖고, $m \ge 2$이므로 단일연결이다. $(M, g)$가 완비이므로 호프–리노 정리의 (2)의 (c)에 의해 모든 $q \in M$에서 $\exp_q$는 $T_qM$ 전체에서 정해지고, [[exponential-map-of-a-riemannian-manifold|지수 사상]]의 (2)에 의해 매끄럽다. $\mathfrak{M}$에서도 그렇다.

**펼친 사상.** $a \in \mathfrak{M}$, $q \in M$이고 $\theta : T_a\mathfrak{M} \to T_qM$이 내적을 지키는 선형 동형사상이라 하자. $V$가 $0$을 품는 $T_a\mathfrak{M}$의 열린집합이고 $W = \exp^0_a(V)$가 $\mathfrak{M}$의 열린집합이며 $\exp^0_a : V \to W$가 매끄러운 미분동형이면, $v \in V$에서
$$
G(\exp^0_a(v)) = \exp_q(\theta(v))
$$
로 정한 $G : W \to M$은 국소 등거리사상이고 $G(a) = q$, $d_aG = \theta$이다.

이것을 보이자. $G = \exp_q \circ \theta \circ (\exp^0_a|_V)^{-1}$은 매끄럽다. $v \in V$이고 $x = \exp^0_a(v)$라 하자. $G \circ \exp^0_a = \exp_q \circ \theta$를 $v$에서 미분하면 모든 $w \in T_a\mathfrak{M}$에서
$$
d_xG(d_v\exp^0_a(w)) = d_{\theta(v)}\exp_q(\theta(w))
$$
이다. 국소 꼴 (1)에 의해 오른쪽 벡터의 길이는 $d_v\exp^0_a(w)$의 길이와 같다. $d_v\exp^0_a$는 $T_a\mathfrak{M}$에서 $T_x\mathfrak{M}$으로 가는 동형사상이므로 $d_xG$는 $T_x\mathfrak{M}$의 모든 벡터의 길이를 지킨다. 등거리 (1)의 (i)에 의해 $G$는 계량을 보존하고, 차원이 같으므로 국소 등거리사상이다. $v = 0$으로 두면 $G(a) = q$이고, 지수 사상의 (3)에 의해 $d_aG(w) = \theta(w)$이다.

**(1).** *하나뿐이다.* $\mathfrak{M}$이 연결이므로 유일성에서 나온다.

*$k \le 0$일 때 있다.* $\mathfrak{M}$은 공집합이 아니고 연결이며 완비이고 단일연결이며 단면곡률이 $0$ 이하이다. [[cartan-hadamard-theorem|카르탕–아다마르 정리]]의 (3)의 (ii)에 의해 $\exp^0_o : T_o\mathfrak{M} \to \mathfrak{M}$은 매끄러운 미분동형이다. 펼친 사상을 $a = o$, $q = p$, $\theta = \iota$, $V = T_o\mathfrak{M}$으로 만들면 이것이 찾는 $F : \mathfrak{M} \to M$이다.

*$k > 0$일 때 있다.* $r = 1/\sqrt{k}$로 두면 $\mathfrak{M} = \{x \in \mathbb{R}^{m+1} : \lVert x \rVert = r\}$이다. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (ii)에 의해 모든 $a \in \mathfrak{M}$에서 $\exp^0_a$는 $\{v \in T_a\mathfrak{M} : \lVert v \rVert < \pi r\}$에서 $\mathfrak{M} - \{-a\}$로 가는 매끄러운 미분동형이다. 먼저 $a = o$, $q = p$, $\theta = \iota$로 펼친 사상
$$
F_1 : \mathfrak{M} - \{-o\} \to M
$$
을 만든다. $o$와 직교하고 길이가 $r$인 벡터를 $o'$이라 하면 $o' \in \mathfrak{M}$이고 $o' \ne o$, $o' \ne -o$이다. $p' = F_1(o')$, $\iota' = d_{o'}F_1$로 두자. $F_1$이 국소 등거리사상이므로 $\iota' : T_{o'}\mathfrak{M} \to T_{p'}M$은 내적을 지키는 선형사상이고, 두 공간의 차원이 같으므로 동형사상이다. $a = o'$, $q = p'$, $\theta = \iota'$으로 펼친 사상을
$$
F_2 : \mathfrak{M} - \{-o'\} \to M
$$
이라 하자. $F_2(o') = p' = F_1(o')$이고 $d_{o'}F_2 = \iota' = d_{o'}F_1$이다.

$Q = \mathfrak{M} - \{-o, -o'\}$은 $\mathfrak{M}$의 열린집합이고 $o'$을 품는다. $\mathfrak{M}$은 연결인 $m$차원 다양체이고 $m \ge 2$이므로 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (6)의 (ii)에 의해 $\mathfrak{M} - \{-o\}$는 연결이고 공집합이 아니다. 이것도 $m$차원 다양체이므로 같은 사실을 한 번 더 쓰면 $Q$는 연결이다. 등거리 (3)의 (ii)에 의해 $F_1$과 $F_2$를 $Q$로 제한한 것은 국소 등거리사상이고 $o'$에서 값과 미분이 같다. 유일성에 의해 $Q$에서 $F_1 = F_2$이다.

$-o \ne -o'$이므로 $\mathfrak{M}$은 두 열린집합 $\mathfrak{M} - \{-o\}$와 $\mathfrak{M} - \{-o'\}$의 합집합이고, 둘의 교집합은 $Q$이다. 따라서 앞의 집합에서 $F_1$, 뒤의 집합에서 $F_2$와 같은 함수 $F : \mathfrak{M} \to M$이 정해진다. 매끄럽다는 것과 계량을 보존한다는 것은 점마다 그 점의 둘레에서 확인하면 되므로 $F$는 국소 등거리사상이다. $o \ne -o$이므로 $o$의 둘레에서 $F = F_1$이고, $F(o) = p$, $d_oF = \iota$이다.

*피복 사상이다.* $\mathfrak{M}$은 완비이고 $\mathfrak{M}$과 $M$은 공집합이 아니고 연결인 $m$차원 다양체이므로 피복 (1)의 (iii)에 의해 $F$는 피복 사상이다.

**(2).** $\mathfrak{M}$은 완비이고 $M$은 단일연결이므로 피복 (2)에 의해 $F$는 리만 등거리사상이다. $(M', g')$도 둘째 문장의 조건을 만족하면, $o$와 $M$의 점, $o$와 $M'$의 점을 잡고 내적을 지키는 선형 동형사상을 잡아(국소 꼴 (2)의 마지막 문장) 리만 등거리사상 $F : \mathfrak{M} \to M$과 $F' : \mathfrak{M} \to M'$을 얻는다. 등거리 (3)의 (i)에 의해 $F' \circ F^{-1} : M \to M'$은 리만 등거리사상이다.

**(3).** $\mathfrak{M}$은 구면이고 콤팩트이다(측지선과 지수 사상의 예의 (2)). 피복 (1)의 (i)에 의해 $F$는 전사이므로 $M = F(\mathfrak{M})$은 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). $r = 1/\sqrt{k}$이면 $K_g = r^{-2}$이므로 [[bonnet-myers-theorem|보네–마이어스 정리]]의 (3)에 의해 그 항목의 (2)의 리치 곡률에 대한 가정이 성립한다. 이것은 [[fundamental-group-and-positive-ricci-curvature|리치 곡률이 양으로 눌리면 기본군은 유한하다]]의 (2)의 가정과 같으므로, 그 항목의 (3)에 의해 모든 $p \in M$에서 $\pi_1(M, p)$는 유한군이다.

$\mathfrak{M}$은 단일연결이므로 경로연결이고, 그 연속 상인 $M$도 경로연결이다([[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)). $p \in M$이라 하자. $F$는 전사이므로 $F(y) = p$인 $y \in \mathfrak{M}$이 있다. 피복 사상의 장수의 (2)의 (ii)를 $y$에 쓰면, $\pi_1(M, p)$가 유한군이므로 $F$의 장수는 유한하고 $\pi_1(M, p)$의 원소의 개수와 같다.
:::

## 예시와 반례

:::example[나팔 모양의 곡면]
[[closed-geodesic-examples|닫힌 측지선의 예]]의 (2)의 $L = \mathbb{R}^1 \frown \mathbb{S}^1$은 완비이고 상반평면 $\mathsf{U}^2$이 국소 등거리사상 $P$로 덮으므로 상수곡률 $-1$을 갖습니다. $P$는 (1)의 $F$ 가운데 하나입니다. 점 $o$와 $p = P(o)$, $\iota = d_oP$를 잡은 경우입니다. 단일연결이 아니므로 $L$은 $\mathsf{U}^2$과 등거리가 아닙니다.
:::

:::example[구면과 그 몫]
[[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]]의 $(\mathcal{P}^m, h)$, $m \ge 2$는 완비이고 상수곡률 $1$을 갖습니다. $\mathbb{S}^m$이 두 겹으로 덮고 기본군의 원소는 둘입니다. (3)의 두 수가 같은 것을 볼 수 있습니다.
:::

:::example[짝수 차원이고 방향을 줄 수 있으면]
$m$이 짝수이고 $k > 0$이며 $M$에 방향을 줄 수 있다고 합시다. (3)에 의해 $M$은 콤팩트이므로 [[synge-theorem|싱의 정리]]의 (2)에 의해 단일연결이고, (2)에 의해 $M$은 반지름이 $1/\sqrt{k}$인 구면과 등거리입니다. 곡률이 양의 상수인 연결이고 완비인 곡면 가운데 방향을 줄 수 있는 것은, 등거리인 것을 같게 보면 구면뿐입니다.
:::

:::counterexample[차원이 1이면]
$1$차원에서는 모든 $k$에서 상수곡률 $k$를 갖는 것으로 봅니다. $\mathbb{R}^1$은 완비이고 단일연결이며 $k = 1$의 가정도 만족하지만, $k = 1$인 모형 공간인 원 $\mathbb{S}^1$과 등거리가 아닙니다. 원은 콤팩트이고 직선은 아닙니다. 증명에서는 원에서 두 점을 빼면 연결이 아니게 되는 곳에서 막힙니다.
:::

:::counterexample[완비를 빼면]
$\mathbb{S}^2$에서 한 점을 뺀 $M$은 단일연결이고([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (2)) 상수곡률 $1$을 갖지만, 콤팩트가 아니므로 $\mathbb{S}^2$과 등거리가 아닙니다. 완비인 계량의 판정과 예의 (6)의 (i)에 의해 $M$은 완비가 아닙니다.
:::

## 확인 질문

:::check[k ≤ 0 일 때 (1)의 F 는 M 의 지수 사상과 어떤 관계인가?]
$F = \exp_p \circ \iota \circ (\exp^0_o)^{-1}$입니다. $\iota$와 $\exp^0_o$는 미분동형이므로 $F$가 피복 사상이라는 것과 $\exp_p$가 피복 사상이라는 것은 같은 말입니다. 카르탕–아다마르 정리의 피복에 모형 공간의 이름을 붙인 것입니다.
:::

:::check[곡률이 상수 1 이고 완비인 연결 2차원 다양체의 기본군의 원소가 둘이면, 그 다양체에 방향을 줄 수 있는가?]
줄 수 없습니다. 방향을 줄 수 있다면 (3)에 의해 콤팩트이므로 싱의 정리에 의해 단일연결이고, 그러면 기본군의 원소는 하나입니다.
:::

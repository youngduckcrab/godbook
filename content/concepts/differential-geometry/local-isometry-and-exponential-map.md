---
title: 국소 등거리사상은 한 점의 미분으로 정해진다
title_en: A Local Isometry Is Determined by Its Derivative at One Point
aliases: [국소 등거리사상과 지수 사상, 등거리사상의 강직성, 구면의 등거리사상, rigidity of isometries, isometries of the sphere, isometries commute with the exponential map]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 국소 등거리사상은 지수 사상과 자리를 바꾼다. 그래서 연결인 다양체 위의 국소 등거리사상은 한 점에서의 값과 미분으로 모두 정해지고, 정규 공을 같은 반지름의 정규 공으로 옮긴다. 이것으로 구면의 등거리사상이 직교행렬뿐이라는 것을 증명한다.
requires: [isometry-of-riemannian-manifolds, riemannian-geodesic, exponential-map-of-a-riemannian-manifold, shortest-curves-in-a-normal-ball, riemannian-distance, derivative-of-a-map-between-manifolds, orthogonal-matrix, riemannian-geodesic-examples, smooth-manifold-in-rn, riemannian-metric, connected-space, isometry-of-inner-product-space, tangent-vector-field-on-a-manifold, tangent-bundle-of-a-manifold, path-connected-space]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "Theorem 1.2.18, p.22; 1.2.12 Local isometries, p.22; Proposition 2.1.5, p.47"
    checked: original
    note: "출처는 두 등거리사상이 한 점에서 값과 미분이 같으면 같다는 것을, 그런 점의 집합이 열려 있고 닫혀 있다는 것으로 증명하고 국소 등거리사상에도 같은 증명이 통한다고 적는다. (2)의 증명이 이것과 같다. 출처는 두 다양체가 모두 연결이라고 가정한다. (4)는 Proposition 2.1.5와 같은 내용이다. 출처는 반지름이 1인 구면과 유클리드 공간의 등거리사상을 적고, 증명은 쌍곡공간의 경우와 비슷하다고만 적는다. 값과 미분이 같은 직교행렬을 만들어 (2)를 쓰는 방법은 그 쌍곡공간의 증명과 같다."
  - ref: bishop-riemannian-geometry
    loc: "4.5 Isometries, p.25–26, Theorem 4.2, p.26; Example 4.4, p.26"
    checked: original
    note: "출처는 등거리사상이 지수 사상과 자리를 바꾼다는 식과, 연결인 경우에 한 점에서의 값과 접사상으로 정해진다는 정리를 적는다. 정리의 증명은 적지 않는다. Example 4.4 는 평행이동과 직교변환의 합성이 준유클리드 공간의 등거리사상 전체라고 적고, 지표가 0 인 경우가 (4)의 (ii)와 같은 내용이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
국소 등거리사상과 리만 등거리사상은 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 측지선과 최대 측지선 $\gamma_{p,v}$의 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 정규 반지름은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 공 $B_g(p, r)$는 [[riemannian-distance|리만 거리와 그 위상]]의 것이다. 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]], 직교행렬은 [[orthogonal-matrix|직교행렬]], 구면 $\mathbb{S}^n(r)$는 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 것이다. $N$, $N'$, $m$은 자연수, $M \subseteq \mathbb{R}^N$과 $M' \subseteq \mathbb{R}^{N'}$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$와 $g'$은 그 위의 [[riemannian-metric|리만 계량]]이다. $M'$의 최대 측지선의 구간과 지수 사상과 그 정의역은 $I'_{p,v}$, $\exp'_p$, $\mathscr{E}'_p$로 쓴다.

다음이 성립한다. (1)과 (3)에서 $F : M \to M'$은 국소 등거리사상이고 $p \in M$이다.

1. (지수 사상과 자리를 바꾼다) $v \in T_pM$이고 $v' = d_pF(v)$라 하자. $I_{p,v} \subseteq I'_{F(p),v'}$이고 모든 $t \in I_{p,v}$에서 $F(\gamma_{p,v}(t))$는 $F(p)$에서 속도 $v'$으로 출발한 최대 측지선의 $t$에서의 값이다. 따라서 $v \in \mathscr{E}_p$이면 $v' \in \mathscr{E}'_{F(p)}$이고
   $$
   F(\exp_p(v)) = \exp'_{F(p)}(d_pF(v))
   $$
   이다. $F$가 리만 등거리사상이면 $I_{p,v} = I'_{F(p),v'}$이고 $d_pF(\mathscr{E}_p) = \mathscr{E}'_{F(p)}$이다.
2. (한 점에서 정해진다) $M$이 [[connected-space|연결]]이고 $F_1, F_2 : M \to M'$이 국소 등거리사상이며, 어떤 $p \in M$에서 $F_1(p) = F_2(p)$이고 $d_pF_1 = d_pF_2$라 하자. 그러면 $F_1 = F_2$이다.
3. (정규 공을 정규 공으로) $\varepsilon$이 $F(p)$에서의 정규 반지름이고, $|v|_g < \varepsilon$인 모든 $v \in T_pM$이 $\mathscr{E}_p$에 든다고 하자. 그러면 $\varepsilon$은 $p$에서의 정규 반지름이고, $F$는 중심이 $p$이고 반지름이 $\varepsilon$인 정규 공에서 중심이 $F(p)$이고 반지름이 $\varepsilon$인 정규 공으로 가는 리만 등거리사상이다. 두 공에는 제한한 계량을 준다. $M$과 $M'$이 연결이면 이 두 정규 공은 $B_g(p, \varepsilon)$과 $B_{g'}(F(p), \varepsilon)$이다.
4. (구면과 유클리드 공간) $n$이 자연수라 하자.
   - (i) $r > 0$이고 $\mathbb{S}^n(r)$에 유도 계량을 주자. $F : \mathbb{S}^n(r) \to \mathbb{S}^n(r)$가 국소 등거리사상인 것은 정확히 모든 $x \in \mathbb{S}^n(r)$에서 $F(x) = Ax$인 $(n + 1) \times (n + 1)$ 직교행렬 $A$가 있을 때이다. 이런 $A$는 하나뿐이고, 이때 $F$는 리만 등거리사상이다.
   - (ii) $\mathbb{R}^n$에 유도 계량을 주자. $F : \mathbb{R}^n \to \mathbb{R}^n$이 국소 등거리사상인 것은 정확히 $F$가 [[isometry-of-inner-product-space|내적공간의 등거리 사상]]일 때, 곧 $n \times n$ 직교행렬 $A$와 $a \in \mathbb{R}^n$이 있어 모든 $x$에서 $F(x) = Ax + a$일 때이다. 이때 $F$는 리만 등거리사상이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $M' \subseteq \mathbb{R}^{N'}$ be smooth manifolds of the same dimension $m \ge 1$ with Riemannian metrics $g$ and $g'$. Primes denote the intervals of maximal geodesics, the exponential maps and their domains for $M'$.

In (1) and (3), $F : M \to M'$ is a local isometry and $p \in M$.

1. (Commuting with exponential maps) Let $v \in T_pM$ and $v' = d_pF(v)$. Then $I_{p,v} \subseteq I'_{F(p),v'}$, and for $t \in I_{p,v}$ the point $F(\gamma_{p,v}(t))$ is the value at $t$ of the maximal geodesic starting at $F(p)$ with velocity $v'$. Hence if $v \in \mathscr{E}_p$, then $v' \in \mathscr{E}'_{F(p)}$ and $F(\exp_p(v)) = \exp'_{F(p)}(d_pF(v))$. If $F$ is a Riemannian isometry, then $I_{p,v} = I'_{F(p),v'}$ and $d_pF(\mathscr{E}_p) = \mathscr{E}'_{F(p)}$.
2. (Determined at one point) Let $M$ be connected and let $F_1, F_2 : M \to M'$ be local isometries with $F_1(p) = F_2(p)$ and $d_pF_1 = d_pF_2$ for some $p \in M$. Then $F_1 = F_2$.
3. (Normal balls to normal balls) Let $\varepsilon$ be a normal radius at $F(p)$, and suppose that every $v \in T_pM$ with $|v|_g < \varepsilon$ is in $\mathscr{E}_p$. Then $\varepsilon$ is a normal radius at $p$, and $F$ is a Riemannian isometry from the normal ball with centre $p$ and radius $\varepsilon$ onto the normal ball with centre $F(p)$ and radius $\varepsilon$, both with the restricted metrics. If $M$ and $M'$ are connected, these normal balls are $B_g(p, \varepsilon)$ and $B_{g'}(F(p), \varepsilon)$.
4. (Spheres and Euclidean spaces) Let $n$ be a positive integer.
   - (i) Let $r > 0$ and give $\mathbb{S}^n(r)$ the induced metric. A map $F : \mathbb{S}^n(r) \to \mathbb{S}^n(r)$ is a local isometry if and only if there is an orthogonal $(n + 1) \times (n + 1)$ matrix $A$ with $F(x) = Ax$ for all $x \in \mathbb{S}^n(r)$. Such an $A$ is unique, and then $F$ is a Riemannian isometry.
   - (ii) Give $\mathbb{R}^n$ the induced metric. A map $F : \mathbb{R}^n \to \mathbb{R}^n$ is a local isometry if and only if it is an isometry of the inner product space, that is, if and only if there are an orthogonal $n \times n$ matrix $A$ and $a \in \mathbb{R}^n$ with $F(x) = Ax + a$ for all $x$. Then $F$ is a Riemannian isometry.
:::

## 직관

종이 한 장을 늘이거나 줄이지 않고 책상 위에 붙인다고 합시다. 종이의 한 점을 책상의 한 점에 대고, 그 점에서의 방향까지 맞추면 더 움직일 여지가 없습니다. 나머지 점이 놓일 자리는 모두 정해집니다. (2)는 이것이 휘어진 공간에서도 참이라고 말합니다.

까닭은 측지선입니다. 길이를 재는 자를 지키는 사상은 똑바로 가는 길을 똑바로 가는 길로 옮깁니다. 출발점과 출발 방향이 어디로 가는지 알면 그 길 전체가 어디로 가는지 압니다. 한 점에서 사방으로 길을 보내면 그 둘레의 모든 점에 닿으므로 둘레가 모두 정해집니다. 그 둘레의 점에서 다시 시작해 같은 일을 되풀이하면 이어져 있는 곳은 모두 정해집니다.

이 사실은 등거리사상을 모두 찾는 데에 쓰입니다. 구면에서 한 점과 그 점의 접벡터들을 옮기는 방법은 모두 직교행렬로 이룰 수 있습니다. 그러면 그 밖의 등거리사상은 있을 수 없습니다. 같은 것이 벌써 직교행렬로 만들어져 있기 때문입니다.

## 증명

:::idea
국소 등거리사상은 측지선을 측지선으로 옮기므로 최대 측지선의 유일성에서 (1)이 나온다. (2)는 값과 미분이 모두 같은 점의 집합이 열려 있고 닫혀 있다는 것을 보인다. 열려 있다는 것은 정규 공에서 (1)을 쓴 것이다. (3)도 (1)의 식을 정규 공에서 읽은 것이고, (4)는 값과 미분이 같은 직교행렬을 만들어 (2)를 쓴다.
:::

:::hint
$F_1(p) = F_2(p)$이고 $d_pF_1 = d_pF_2$이면 $p$의 정규 공에서 $F_1$과 $F_2$는 어떻게 되는가?
:::

:::hint
구면에서 $p$를 $F(p)$로 보내고 $T_p$에서 $d_pF$인 선형사상은 벡터의 길이를 지키는가?
:::

:::proof
"측지선 (n)"은 리만 측지선, "지수 (n)"은 지수 사상, "정규 (n)"은 정규 공 안의 가장 짧은 곡선, "등거리 (n)"은 리만 등거리사상과 끌어온 계량, "미분 (n)"은 다양체 사이의 사상의 미분의 번호이다.

**(1).** 측지선 (6)에 의해 $F \circ \gamma_{p,v}$는 $I_{p,v}$ 위의 측지선이고 $0$에서의 값과 속도는 $F(p)$와 $v'$이다. 측지선 (4)의 (ii)에서 앞부분이 나오고, $t = 1$로 두면 지수 사상의 식이다. $F$가 리만 등거리사상이면 $F^{-1}$도 그렇고(등거리 (3)의 (i)) $d_{F(p)}(F^{-1})(v') = v$이므로(미분 (4)), $F^{-1}$에 앞부분을 쓰면 거꾸로의 포함관계를 얻는다.

**(2).** $S$를 $F_1(x) = F_2(x)$이고 $d_xF_1 = d_xF_2$인 $x \in M$ 전체의 집합이라 하자. $p \in S$이다. $e_1, \dots, e_N$이 $\mathbb{R}^N$의 표준기저이고 $X_j(x) = \operatorname{proj}_{T_xM}e_j$라 하면 $X_j$는 매끄러운 접벡터장이고([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)), $X_1(x), \dots, X_N(x)$는 $T_xM$을 생성한다. 따라서 $x \in S$인 것은 정확히 $F_1(x) = F_2(x)$이고 모든 $j$에서 $d_xF_1(X_j(x)) = d_xF_2(X_j(x))$일 때이다. $x$를 $d_xF_i(X_j(x))$로 보내는 사상은 $x$를 $x \frown X_j(x)$로 보내는 사상에 미분을 모은 사상 $TF_i$를 합성한 것의 뒤쪽 성분이므로 연속이다([[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]의 (3)과 (4)). 그러므로 $S$는 $M$에서 닫힌집합이다.

$x \in S$라 하고 정규 (1)에 의해 $x$에서의 정규 반지름 $\varepsilon$을 잡자. $|v|_g < \varepsilon$이면 (1)에 의해
$$
\begin{aligned}
F_1(\exp_x(v)) &= \exp'_{F_1(x)}(d_xF_1(v)) \\
&= \exp'_{F_2(x)}(d_xF_2(v)) \\
&= F_2(\exp_x(v))
\end{aligned}
$$
이다. 곧 $x$를 품는 열린집합인 정규 공에서 $F_1 = F_2$이고, 거기서는 미분도 같다. 따라서 정규 공은 $S$에 포함되고 $S$는 열린집합이다. $M$은 연결이고 $S \ne \emptyset$이므로 연결공간의 (1)에 의해 $S = M$이다.

**(3).** $V = \{v \in T_pM : |v|_g < \varepsilon\}$, $V' = \{v' \in T_{F(p)}M' : |v'|_{g'} < \varepsilon\}$라 하자. $d_pF$는 노름을 지키고 두 접공간의 차원이 같으므로 선형동형사상이고, $V$에서 $V'$으로 가는 매끄러운 미분동형이다. $U' = \exp'_{F(p)}(V')$은 정규 공이고, $\Phi = \exp'_{F(p)} \circ d_pF$는 $V$에서 $U'$으로 가는 매끄러운 미분동형이다. 가정과 (1)에 의해 $V \subseteq \mathscr{E}_p$이고 $V$에서
$$
F \circ \exp_p = \Phi
$$
이다. $\Phi$가 단사이므로 $\exp_p$는 $V$에서 단사이고, $v \in V$에서 $d_v\Phi$가 단사이므로 $d_v\exp_p$도 단사이다. 차원이 같으므로 이것은 동형사상이고, 미분 (5)에 의해 $U = \exp_p(V)$는 $M$에서 열린집합이다. $V$에서의 $\exp_p$의 역은 $\Phi^{-1} \circ F|_U$이므로 매끄럽다. 따라서 $\varepsilon$은 $p$에서의 정규 반지름이다. $F|_U$는 미분동형 $\exp_p$의 역과 $\Phi$의 합성이므로 $U$에서 $U'$으로 가는 미분동형이고 계량을 보존한다. 마지막 주장은 정규 (3)의 (i)이다.

**(4).** (i) $A$가 직교행렬이라 하자. $\lVert Ax \rVert = \lVert x \rVert$이므로 $F(x) = Ax$는 $\mathbb{S}^n(r)$를 자신으로 보내고, $A^{-1}$도 직교행렬이므로 미분동형이다. $d_xF(v) = Av$이고 $A$는 표준내적을 지키므로(직교행렬의 (2)) $F$는 리만 등거리사상이고, 따라서 국소 등거리사상이다(등거리 (1)의 (iii)).

거꾸로 $F$가 국소 등거리사상이라 하자. $p \in \mathbb{S}^n(r)$를 하나 잡고 $p' = F(p)$라 하자. $\mathbb{R}^{n+1}$의 모든 벡터는 $\lambda p + v$($\lambda$는 실수, $v \in T_p\mathbb{S}^n(r)$)로 정확히 한 가지로 적힌다. 접공간이 $p$와 직교하는 벡터 전체이기 때문이다. $L(\lambda p + v) = \lambda p' + d_pF(v)$로 선형사상 $L$을 정하면 $d_pF(v)$는 $p'$과 직교하므로
$$
\begin{aligned}
\lVert L(\lambda p + v) \rVert^2 &= \lambda^2r^2 + \lVert v \rVert^2 \\
&= \lVert \lambda p + v \rVert^2
\end{aligned}
$$
이다. 직교행렬의 (2)에 의해 $L$의 행렬 $A$는 직교행렬이다. $F_A(x) = Ax$로 정한 $F_A : \mathbb{S}^n(r) \to \mathbb{S}^n(r)$는 국소 등거리사상이고 $F_A(p) = p' = F(p)$, $d_pF_A = d_pF$이다. 측지선과 지수 사상의 예의 (2)에 의해 구면의 모든 점은 $\exp_p(v)$ 꼴이고, $[0, 1]$에서 $t$에서의 값이 $\exp_p(tv)$인 곡선이 $p$와 그 점을 이으므로 구면은 [[path-connected-space|경로연결]]이고 연결이다(경로연결 공간의 (2)와 (3)). (2)에 의해 $F = F_A$이다. $0$이 아닌 모든 벡터는 구면의 점의 실수배이므로 $A$는 $F$로 정해진다.

(ii) $F(x) = Ax + a$이면 (i)과 같이 $F$는 리만 등거리사상이고 국소 등거리사상이다. 거꾸로 $F$가 국소 등거리사상이면 $d_0F : \mathbb{R}^n \to \mathbb{R}^n$은 내적을 지키는 선형사상이므로 그 행렬 $A$는 직교행렬이다. $a = F(0)$으로 두면 $x$에서의 값이 $Ax + a$인 사상과 $F$는 $0$에서 값과 미분이 같고, $\mathbb{R}^n$은 연결이므로 (2)에 의해 같다. 이런 사상이 내적공간의 등거리 사상과 같다는 것은 내적공간의 등거리 사상의 (3)과 직교행렬의 (2)이다.
:::

## 예시와 반례

:::example[평면을 원기둥에 말기]
$F : \mathbb{R}^2 \to \mathbb{S}^1 \frown \mathbb{R}^1$, $F(x) = (\cos x_1, \sin x_1, x_2)$는 국소 등거리사상입니다. $d_xF(v) = (-v_1\sin x_1, v_1\cos x_1, v_2)$의 길이가 $\lVert v \rVert$이기 때문입니다. (1)에 의해 평면의 직선은 원기둥의 측지선으로 옮겨집니다. 기울어진 직선은 나선이 되고, 가로 직선은 둘레를 도는 원이 됩니다. 둘레를 도는 각이 $\pi$보다 작은 접벡터끼리는 도착하는 점이 겹치지 않으므로 $\pi$는 원기둥의 모든 점에서의 정규 반지름이고, (3)에 의해 평면의 반지름이 $\pi$인 원판은 모두 원기둥의 정규 공으로 등거리로 옮겨집니다.
:::

:::example[한 점을 고정하는 구면의 등거리사상]
$\mathbb{S}^2$의 등거리사상 $F$가 북극 $e_3$을 고정하면 $F(x) = Ax$의 $A$는 $Ae_3 = e_3$인 직교행렬입니다. 그래서 $F$는 북극과 남극을 지나는 축을 중심으로 한 회전이거나, 그 축을 포함하는 평면에 대한 반사입니다. 어느 쪽인지는 북극에서의 미분이 접평면을 돌리는지 뒤집는지로 정해집니다.
:::

:::counterexample[연결이 아니면 한 점으로 정해지지 않는다]
$M = M' = \{x \in \mathbb{R}^1 : x_1 \ne 0\}$에 유도 계량을 줍시다. 항등사상 $F_1$과, $x_1 > 0$이면 $F_2(x) = x$, $x_1 < 0$이면 $F_2(x) = -x$인 $F_2$는 모두 국소 등거리사상이고 $e_1$에서 값과 미분이 같지만 서로 다릅니다.
:::

:::counterexample[$F(p)$에서의 정규 반지름이 $p$에서는 아닐 수 있다]
$M = \{te_1 : 0 < t < 1\}$, $M' = \mathbb{R}^1$이고 $F$가 포함사상이라 합시다. 모든 양수는 $F(p)$에서의 정규 반지름이지만, $2$는 $M$의 어느 점에서도 정규 반지름이 아닙니다. (3)에서 $|v|_g < \varepsilon$인 $v$가 모두 $\mathscr{E}_p$에 든다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[국소 등거리사상 $F$에서 $I_{p,v}$와 $I'_{F(p),d_pF(v)}$가 다를 수 있는가?]
예. 유계인 열린구간을 $\mathbb{R}^1$에 포함시키는 사상에서 $v \ne 0$이면 앞의 것은 유계이고 뒤의 것은 $\mathbb{R}$입니다. (1)은 포함관계만 말하고, 리만 등거리사상일 때에만 같다고 말합니다.
:::

:::check[구면에서 자신으로 가는 국소 등거리사상 가운데 단사가 아닌 것이 있는가?]
없습니다. (4)의 (i)에 의해 모두 직교행렬로 주어지고 직교행렬은 가역입니다.
:::

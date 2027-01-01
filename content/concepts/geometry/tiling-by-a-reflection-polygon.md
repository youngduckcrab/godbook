---
title: 반사 다각형의 타일 깔기
title_en: Tilings by Reflection Polygons
aliases: [타일 깔기, 쌍곡 타일 깔기, 반사에 대한 푸앵카레 다각형 정리, 반사군의 타일, hyperbolic tiling, tessellation by reflections, Poincaré polygon theorem for reflections]
kind: theorem
field: geometry
msc: ["52C20", "51F15", "20H10"]
level: undergrad
summary: "거울 반평면 열의 닫힌 방을 반사군의 원소로 옮긴 것들이 상반평면을 빈틈없이 덮고, 내부끼리 겹치지 않으며, 콤팩트 집합마다 유한 개만 만난다는 것을 증명한다. 반사군은 이산적으로 작용하고 닫힌 방은 그 군의 디리클레 영역이다. 두 타일은 만나지 않거나, 한 꼭짓점이나 한 변을 함께 갖거나, 같다. 각이 π/k 인 꼭짓점에는 타일이 정확히 2k 개 모인다."
requires: [set-operations, mathematical-induction, finite-set, group, subgroup-generated-by-a-subset, group-action, orbit-of-an-action, stabilizer-and-fixed-points, word-length-and-half-planes, interior-and-closure, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, sides-of-a-hyperbolic-line, isometries-of-the-half-plane, hyperbolic-reflection, perpendicular-to-a-hyperbolic-line, hyperbolically-convex-set, hyperbolic-polygon, discrete-group-of-hyperbolic-isometries, dirichlet-domain, areas-of-tiles-of-a-discrete-group, reflection-polygon, reflection-group-presentation]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.3.1 Triangles, p.83, Figure 3.7, p.84; 3.4.1 Fundamental and Dirichlet domains, Definition 3.4.1, p.90; 3.4.5 Triangle groups, Proposition 3.4.6, p.92; 3.4.6 Coxeter polyhedra, Theorem 3.4.7, p.93–94"
    checked: original
    note: "출처는 옮긴 것들이 서로 다르고 공간의 tessellation 을 이루는 다면체를 'fundamental domain' 이라 부르고, 유한한 콕세터 다면체를 면마다 되풀이해 비추면 그런 tessellation 이 생기며 반사로 생성된 군이 이산이라는 것을 보인다. (1), (2), (6)이 2차원에서의 그 내용이다. 출처의 증명은 다면체의 사본을 붙인 공간이 완비인 쌍곡다양체이고 쌍곡공간의 피복이라는 것을 쓴다. 이 항목은 겹치지 않는다는 것을 먼저 얻고, 열린 방의 점에서의 디리클레 영역이 닫힌 방과 같다는 것으로 덮는다는 것을 얻는다. 'fundamental domain' 에 해당하는 이름은 두지 않는다. Figure 3.7 의 첫 그림 (2, 3, 7)이 예시 '각이 π/2, π/3, π/7 인 삼각형'의 타일 깔기이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.1 Tessellations, p.18; 4.2 Coxeter polyhedron, Theorem 27, p.18–19"
    checked: original
    note: "출처는 이상 꼭짓점을 허락하는 콕세터 다면체를 옮긴 것들이 tessellation 을 이룬다는 정리와 증명의 줄거리를 적는다. (1)–(5)를 닫힌 방이 콤팩트라고 가정하지 않고 진술한 것이 2차원에서 이에 해당한다."
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, p.3–4; Proposition 2.1, p.4"
    checked: original
    note: "출처는 각이 π/n₁, π/n₂, π/n₃ 인 쌍곡 삼각형의 상들이 타일 깔기를 이룬다는 것을 푸앵카레의 정리로 인용하고, 주기가 n 인 꼭짓점의 둘레에 타일이 정확히 2n 개 있다는 것과 이웃한 타일의 방향이 다르다는 것을 적는다. 또 방향을 보존하는 원소가 꼭짓점이 아닌 점을 고정하면 항등원이라는 것을 보인다. (4)와 (5)는 방향을 뒤집는 원소까지 넣은 군에 대한 진술이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
거울 반평면 열과 $A_i$, $L_i$, 만나는 쌍과 $m_{i,j}$, 열린 방, 닫힌 방, 반사 다각형은 [[reflection-polygon|거울 반평면 열과 반사 다각형]], 반사군은 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], 쌍곡 볼록 다각형의 꼭짓점과 변은 [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 것이다. "이산적으로 작용한다"와 안정자 $\Gamma_x$는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]], 디리클레 영역 $\operatorname{Vor}_\Gamma(c)$는 [[dirichlet-domain|디리클레 영역]], $\Gamma$-조각은 [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]], 궤도는 [[orbit-of-an-action|궤도]]의 것이다.

$k$가 자연수이고 $A_1, \dots, A_k$가 거울 반평면 열이며, $C$가 그 열린 방, $\mathcal{P}$가 닫힌 방, $s_i = \operatorname{Ref}_{L_i}$이고 $\Gamma$가 반사군이라 하자. $\mathcal{P}$가 콤팩트라고 가정하지 않는다.

**타일.** $\gamma \in \Gamma$에 대하여 $\gamma\mathcal{P}$를 이 거울 반평면 열의 **타일**(tile)이라 한다. $\mathcal{P}$ 자신도 타일이다. 아래 (2)에 의해 $\mathcal{P}$는 $\Gamma$-조각이고, 타일은 그 $\Gamma$-조각을 $\Gamma$의 원소로 옮긴 집합이다. 반사 다각형 $\mathcal{Q}$의 타일은 거울 반평면 열과 반사 다각형의 (4)의 열의 타일, 곧 $\mathcal{Q}$를 그 반사군의 원소로 옮긴 것이다.

다음이 성립한다.

1. (**이산성**) $\Gamma$는 $\mathfrak{H}$에 이산적으로 작용한다. $c \in C$이면 $\Gamma_c = \{1\}$이다.
2. (**덮는다**) 모든 $c \in C$에서 $\mathcal{P} = \operatorname{Vor}_\Gamma(c)$이다. 따라서 다음이 성립한다.
   - (i) $\mathfrak{H}$의 모든 점은 어떤 타일에 든다.
   - (ii) $\gamma \ne \gamma'$이면 $\gamma\mathcal{P}$의 내부 $\gamma C$는 $\gamma'\mathcal{P}$와 만나지 않는다.
   - (iii) $\mathfrak{H}$의 콤팩트 부분집합 $K$마다 $\{\gamma \in \Gamma : \gamma\mathcal{P} \cap K \ne \emptyset\}$은 유한집합이다.
   - (iv) $\mathcal{P}$는 $\Gamma$-조각이다.
3. (**궤도마다 한 점**) $x \in \mathcal{P}$, $\gamma \in \Gamma$이고 $\gamma(x) \in \mathcal{P}$이면 $\gamma(x) = x$이다. 따라서 $\Gamma$의 모든 궤도는 $\mathcal{P}$와 정확히 한 점에서 만난다.
4. (**안정자와 한 점에 모이는 타일**) $x \in \mathcal{P}$이면
   $$
   \Gamma_x = \langle \{s_i : x \in L_i\} \rangle
   $$
   이고, $\gamma \in \Gamma$에 대하여 $x \in \gamma\mathcal{P}$인 것은 정확히 $\gamma \in \Gamma_x$일 때이다. $x \in L_i$인 $i$의 개수에 따라 다음이 성립한다.
   - 없으면, 곧 $x \in C$이면 $\Gamma_x = \{1\}$이다.
   - 하나이면 $\Gamma_x = \{1, s_i\}$이다.
   - $i$, $j$ 둘이면 $\Gamma_x$의 원소는 $2m_{i,j}$개이다.

   셋 이상인 경우는 없다. $x$를 원소로 갖는 타일의 개수는 $\Gamma_x$의 원소의 개수와 같다.
5. (**두 타일이 만나는 모양**) $\gamma$, $\gamma' \in \Gamma$이고 $g = \gamma^{-1}\gamma'$이라 하자. $\gamma\mathcal{P} = \gamma'\mathcal{P}$인 것은 $\gamma = \gamma'$일 때뿐이다. $\gamma \ne \gamma'$이면 다음 셋 가운데 정확히 하나가 성립한다.
   - $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \emptyset$이다.
   - $i$와 $j$가 만나는 쌍이고 $\{x\} = L_i \cap L_j$, $x \in \mathcal{P}$이며 $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \{\gamma(x)\}$이다. 이때 $\gamma'(x) = \gamma(x)$이다.
   - $g = s_i$인 $i$가 있고 $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \gamma(\mathcal{P} \cap L_i)$이다. 이때 $\mathcal{P} \cap L_i$의 모든 점 $y$에서 $\gamma'(y) = \gamma(y)$이다.
6. (**반사 다각형의 타일 깔기**) $\mathcal{P}$가 $P_1, \dots, P_m$을 꼭짓점으로 하고 $P_i$의 각이 $\pi/k_i$인 반사 다각형이고, $A_1, \dots, A_m$이 그 거울 반평면 열이라 하자. 타일은 모두 쌍곡 볼록 다각형이다.
   - (i) 서로 다른 두 타일은 만나지 않거나, 둘의 공통인 꼭짓점 하나에서만 만나거나, 둘의 공통인 변 하나에서 만난다.
   - (ii) 점 $\gamma(P_i)$를 원소로 갖는 타일은 정확히 $2k_i$개이고, 이 점은 그 타일들 모두의 꼭짓점이다. 타일의 변의 양 끝이 아닌 점을 원소로 갖는 타일은 정확히 둘이고, 그 변은 두 타일의 공통인 변이다.
   - (iii) $\Gamma$는 무한군이다. 따라서 타일은 무한히 많다.
:::

:::english
Lists of mirror half-planes with $A_i$, $L_i$, meeting pairs and $m_{i,j}$, open and closed chambers and reflection polygons are those of the entry on mirror half-planes and reflection polygons; reflection groups are those of the entry on the presentation of a reflection group; the vertices and edges of a convex hyperbolic polygon are those of its entry. The phrase "acts discretely" and the stabilizer $\Gamma_x$, the Dirichlet domain $\operatorname{Vor}_\Gamma(c)$, $\Gamma$-tiles, and orbits are those of their entries.

Let $k$ be a natural number and $A_1, \dots, A_k$ a list of mirror half-planes, let $C$ be its open chamber and $\mathcal{P}$ its closed chamber, let $s_i = \operatorname{Ref}_{L_i}$, and let $\Gamma$ be the reflection group. We do not assume that $\mathcal{P}$ is compact.

**Tiles.** For $\gamma \in \Gamma$, the set $\gamma\mathcal{P}$ is called a **tile** of this list of mirror half-planes. The set $\mathcal{P}$ itself is a tile. By (2) below, $\mathcal{P}$ is a $\Gamma$-tile, and the tiles are the images of this $\Gamma$-tile under the elements of $\Gamma$. The tiles of a reflection polygon $\mathcal{Q}$ are the tiles of the list in (4) of the entry on mirror half-planes and reflection polygons, that is, the images of $\mathcal{Q}$ under the elements of its reflection group.

The following hold.

1. (**Discreteness**) $\Gamma$ acts discretely on $\mathfrak{H}$. If $c \in C$, then $\Gamma_c = \{1\}$.
2. (**Covering**) $\mathcal{P} = \operatorname{Vor}_\Gamma(c)$ for every $c \in C$. Hence the following hold.
   - (i) Every point of $\mathfrak{H}$ lies in some tile.
   - (ii) If $\gamma \ne \gamma'$, the interior $\gamma C$ of $\gamma\mathcal{P}$ does not meet $\gamma'\mathcal{P}$.
   - (iii) For every compact subset $K$ of $\mathfrak{H}$ the set $\{\gamma \in \Gamma : \gamma\mathcal{P} \cap K \ne \emptyset\}$ is finite.
   - (iv) $\mathcal{P}$ is a $\Gamma$-tile.
3. (**One point in each orbit**) If $x \in \mathcal{P}$, $\gamma \in \Gamma$ and $\gamma(x) \in \mathcal{P}$, then $\gamma(x) = x$. Hence every orbit of $\Gamma$ meets $\mathcal{P}$ in exactly one point.
4. (**Stabilizers and the tiles at a point**) If $x \in \mathcal{P}$, then
   $$
   \Gamma_x = \langle \{s_i : x \in L_i\} \rangle,
   $$
   and for $\gamma \in \Gamma$ we have $x \in \gamma\mathcal{P}$ if and only if $\gamma \in \Gamma_x$. According to the number of $i$ with $x \in L_i$, the following hold.
   - If there is none, that is, if $x \in C$, then $\Gamma_x = \{1\}$.
   - If there is one, then $\Gamma_x = \{1, s_i\}$.
   - If there are two, $i$ and $j$, then $\Gamma_x$ has $2m_{i,j}$ elements.

   Three or more do not occur. The number of tiles containing $x$ equals the number of elements of $\Gamma_x$.
5. (**How two tiles meet**) Let $\gamma$, $\gamma' \in \Gamma$ and $g = \gamma^{-1}\gamma'$. We have $\gamma\mathcal{P} = \gamma'\mathcal{P}$ only if $\gamma = \gamma'$. If $\gamma \ne \gamma'$, exactly one of the following three holds.
   - $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \emptyset$.
   - There are a meeting pair $i$, $j$ and a point $x \in \mathcal{P}$ with $\{x\} = L_i \cap L_j$ and $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \{\gamma(x)\}$. In this case $\gamma'(x) = \gamma(x)$.
   - There is $i$ with $g = s_i$, and $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \gamma(\mathcal{P} \cap L_i)$. In this case $\gamma'(y) = \gamma(y)$ for every point $y$ of $\mathcal{P} \cap L_i$.
6. (**The tiling by a reflection polygon**) Let $\mathcal{P}$ be a reflection polygon with vertices $P_1, \dots, P_m$ and angle $\pi/k_i$ at $P_i$, and let $A_1, \dots, A_m$ be its list of mirror half-planes. All tiles are convex hyperbolic polygons.
   - (i) Two distinct tiles do not meet, or meet only in one common vertex, or meet in one common edge.
   - (ii) Exactly $2k_i$ tiles contain the point $\gamma(P_i)$, and this point is a vertex of all of them. A point of an edge of a tile that is not an endpoint of the edge lies in exactly two tiles, and that edge is a common edge of the two tiles.
   - (iii) $\Gamma$ is infinite. Hence there are infinitely many tiles.
:::

## 직관

앞에서 방의 사본들이 겹치지 않는다는 것을 보았습니다. 남은 물음은 빈 곳이 있는가입니다. 사본들이 멀리 갈수록 작아져 보이므로, 되풀이해도 끝내 닿지 못하는 곳이 있을지 모른다고 걱정할 수 있습니다.

답은 거리로 읽는 데서 나옵니다. 방 안에 점 $c$를 하나 찍고, 모든 사본에서 같은 자리의 점 $\gamma(c)$를 봅니다. 사본끼리 겹치지 않으므로 이 점들은 서로 일정한 간격 이상 떨어져 있습니다. 그러면 $\mathfrak{H}$의 점마다 가장 가까운 $\gamma(c)$가 있습니다. $c$가 가장 가까운 점들의 집합이 디리클레 영역이고, $c$와 거울상 $s_i(c)$까지의 거리를 견주는 직선이 바로 거울 $L_i$입니다. 그래서 디리클레 영역은 닫힌 방에 포함됩니다. 디리클레 영역을 옮긴 것이 이미 $\mathfrak{H}$를 덮으니, 그것을 포함하는 닫힌 방을 옮긴 것도 덮습니다. 닫힌 방의 사본들은 내부가 겹치지 않으므로 두 집합은 같을 수밖에 없습니다.

(3)은 반사군에 특별한 말입니다. 다른 이산군의 디리클레 영역에서는 경계의 서로 다른 두 점이 군의 원소로 옮겨질 수 있습니다. 반사군에서는 경계의 점이 저마다 홀로 자기 궤도를 대표합니다. 거울에 비추면 거울 위의 점은 움직이지 않기 때문입니다.

:::figure{name="tiling-by-a-reflection-polygon" alt="원판 모형을 채운 쌍곡 삼각형 타일. 가운데의 주황 삼각형은 각이 π/2, π/3, π/7이고, 그 꼭짓점에는 타일이 4개, 6개, 14개 모인다. 변을 함께 갖는 두 타일은 서로 다른 색이다."}
주황 삼각형이 반사 다각형 $\mathcal{P}$이고 나머지는 그 타일입니다. 꼭짓점 $P_i$의 각 $\pi/k_i$를 바꾸면 그 점에 모이는 타일이 $2k_i$개로 바뀝니다. 파랑은 $\mathcal{P}$에서 변을 홀수 번 건너야 닿는 타일입니다. 상반평면이 아니라 [[disc-model-of-hyperbolic-distance|원판 모형]]에 옮겨 그렸고, 가장자리의 작은 타일은 생략했습니다.
:::

## 증명

:::idea
겹치지 않는다는 것에서 궤도의 간격을 얻어 이산성을 보인다. 열린 방의 점 $c$에서의 디리클레 영역이 닫힌 방에 포함된다는 것은 $L_i$가 $c$와 $s_i(c)$의 쌍곡 수직이등분선이라는 데서 나온다. 거꾸로 닫힌 방이 디리클레 영역에 포함된다는 것은 디리클레 영역이 덮는다는 것과 열린 방이 다른 타일과 만나지 않는다는 것에서 나온다. (3)은 낱말의 길이에 대한 귀납이다.
:::

:::hint
$c \in C$를 중심으로 하고 $C$에 포함되는 열린 쌍곡 원판의 반지름을 $\delta$라 하자. $d_{\mathfrak{H}}(c, \gamma(c))$는 얼마 이상인가?
:::

:::hint
(3)에서 $\gamma$의 첫 글자를 $s_i$라 하면 $\gamma\mathcal{P}$는 $A_i$의 바깥에 든다. $\gamma(x)$가 $\mathcal{P}$에도 들면 어디에 있어야 하는가?
:::

:::proof
$\overline{A_i} = A_i \cup L_i$로 쓰고 $d_{\mathfrak{H}}$를 $d$로 줄인다. "반사군 (2)"는 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], "방 (2)"는 [[reflection-polygon|거울 반평면 열과 반사 다각형]], "디리클레 (5)"는 [[dirichlet-domain|디리클레 영역]]의 번호이다. 쌍곡 등거리사상은 위상동형사상이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (6)) 방 (1)에 의해 $\gamma\mathcal{P}$는 닫힌집합이고 내부가 $\gamma C$이며 $\gamma C$의 폐포이다.

**1의 증명.** $c \in C$라 하자. 반사군 (2)에 의해 $\Gamma_c = \{1\}$이다. $C$는 열린집합이므로, 중심이 $c$이고 반지름이 $\delta$인 열린 쌍곡 원판이 $C$에 포함되는 실수 $\delta > 0$이 있다. $\gamma \ne \gamma'$이면 $\gamma^{-1}\gamma' \ne 1$이고, 반사군 (2)에 의해 $\gamma^{-1}\gamma'(c)$는 $C$에 들지 않으므로
$$
d(\gamma(c), \gamma'(c)) = d(c, \gamma^{-1}\gamma'(c)) \ge \delta
$$
이다. [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (3)에 의해 $\Gamma$는 이산적으로 작용한다.

**2의 증명.** $c \in C$이고 $D = \operatorname{Vor}_\Gamma(c)$라 하자. (1)에 의해 $D$가 정해진다.

*$D \subseteq \mathcal{P}$.* $c \notin L_i$이므로 $s_i(c) \ne c$이고, $L_i$는 $c$와 $s_i(c)$의 쌍곡 수직이등분선이다([[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (5)). 디리클레 영역의 진술에서 $H_{s_i} = \{z : d(z, c) \le d(z, s_i(c))\}$는 경계 직선이 $L_i$인 닫힌 쌍곡 반평면이고 $c$를 원소로 갖는다. $c \in A_i$이므로 $H_{s_i} = \overline{A_i}$이다. $D$는 모든 $i$에서 $H_{s_i}$에 포함되므로 $D \subseteq \mathcal{P}$이다.

*$\mathcal{P} \subseteq D$.* $z \in C$라 하자. 디리클레 (5)에 의해 $z \in \gamma D$인 $\gamma \in \Gamma$가 있고, $\gamma D \subseteq \gamma\mathcal{P}$이다. $z \in C \cap \gamma\mathcal{P}$이므로 반사군 (2)에 의해 $\gamma = 1$이고 $z \in D$이다. 따라서 $C \subseteq D$이다. $D$는 닫힌집합이므로(디리클레 (1)) $C$의 폐포 $\mathcal{P}$도 $D$에 포함된다.

(i)은 디리클레 (5), (ii)는 반사군 (2), (iii)은 디리클레 (7), (iv)는 [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (1)의 (i)이다.

**3의 증명.** 다음을 $n = \operatorname{wl}(\gamma)$에 대한 귀납으로 보이자. $x \in \mathcal{P}$이고 $\gamma(x) \in \mathcal{P}$이면 $\gamma(x) = x$이고 $\gamma \in \langle \{s_i : x \in L_i\} \rangle$이다.

$n = 0$이면 $\gamma = 1$이다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. 반사군 (1)에 의해 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 (4)를 쓸 수 있다. $\gamma = s_i\gamma_1$, $\operatorname{wl}(\gamma_1) = n - 1$이고 $\gamma C \subseteq s_iA_i$인 $i$와 $\gamma_1$이 있다. $s_iA_i = \mathfrak{H} - \overline{A_i}$이고([[perpendicular-to-a-hyperbolic-line|쌍곡 직선에 그은 수선]]의 (3)) 닫힌집합 $\mathfrak{H} - A_i$에 포함되므로, $\gamma C$의 폐포 $\gamma\mathcal{P}$도 $\mathfrak{H} - A_i$에 포함된다. 따라서
$$
\gamma(x) \in \overline{A_i} \cap (\mathfrak{H} - A_i) = L_i
$$
이고, $\gamma_1(x) = s_i(\gamma(x)) = \gamma(x) \in \mathcal{P}$이다. 귀납 가정에 의해 $\gamma_1(x) = x$이고 $\gamma_1 \in \langle \{s_j : x \in L_j\} \rangle$이다. 그러면 $\gamma(x) = x$이고 $x \in L_i$이므로 $\gamma = s_i\gamma_1$도 이 부분군에 든다.

(2)의 (i)에 의해 모든 $z \in \mathfrak{H}$에 대하여 $\gamma^{-1}(z) \in \mathcal{P}$인 $\gamma$가 있으므로 모든 궤도는 $\mathcal{P}$와 만난다. 한 궤도의 두 점이 $\mathcal{P}$에 들면 방금 보인 것에 의해 두 점은 같다.

**4의 증명.** $x \in L_i$이면 $s_i(x) = x$이므로 오른쪽 부분군은 $\Gamma_x$에 포함된다. $\gamma \in \Gamma_x$이면 $\gamma(x) = x \in \mathcal{P}$이므로 (3)의 증명에 의해 $\gamma$는 오른쪽 부분군에 든다. $x \in \gamma\mathcal{P}$인 것은 $\gamma^{-1}(x) \in \mathcal{P}$인 것이고, (3)에 의해 이것은 $\gamma^{-1}(x) = x$, 곧 $\gamma \in \Gamma_x$인 것과 같다.

방 (3)에 의해 $x \in L_i$인 $i$는 많아야 둘이다. $x \in \mathcal{P}$이므로 없다는 것은 $x \in C$라는 것이다(방 (1)). 하나이면 $s_i^2 = 1$이므로 $\Gamma_x = \{1, s_i\}$이다. 둘이면 $L_i$와 $L_j$가 만나므로 만나는 쌍이고, 반사군 (5)에 의해 원소는 $2m_{i,j}$개이다. $\gamma \ne \gamma'$이면 $\gamma\mathcal{P} \ne \gamma'\mathcal{P}$이므로(바로 아래 (5)의 첫 부분) 타일의 개수는 $\Gamma_x$의 원소의 개수이다.

**5의 증명.** $\gamma\mathcal{P} = \gamma'\mathcal{P}$이면 $\gamma C \subseteq \gamma'\mathcal{P}$이고 $C \ne \emptyset$이므로 반사군 (2)에 의해 $\gamma = \gamma'$이다. 이제 $\gamma \ne \gamma'$이라 하면 $g \ne 1$이고 $\gamma\mathcal{P} \cap \gamma'\mathcal{P} = \gamma(\mathcal{P} \cap g\mathcal{P})$이다. (4)에 의해
$$
\mathcal{P} \cap g\mathcal{P} = \{x \in \mathcal{P} : g \in \Gamma_x\}
$$
이고, 이 집합의 모든 점 $x$에서 $g(x) = x$이므로 $\gamma'(x) = \gamma(g(x)) = \gamma(x)$이다.

$g = s_i$인 $i$가 있으면, $s_i(x) = x$인 것은 $x \in L_i$인 것이므로 $\mathcal{P} \cap g\mathcal{P} = \mathcal{P} \cap L_i$이다. 셋째 경우이고, 방 (2)에 의해 이 집합은 무한집합이므로 첫째와 둘째 경우가 아니다.

$g$가 어떤 $s_i$와도 같지 않다고 하자. $x \in \mathcal{P} \cap g\mathcal{P}$이면 $\Gamma_x$는 $1$도 $s_i$도 아닌 $g$를 원소로 가지므로 (4)에 의해 $x$는 만나는 쌍의 두 직선이 만나는 점이다. 그런 점은 유한 개이므로 $\mathcal{P} \cap g\mathcal{P}$는 유한집합이다. 또 이것은 쌍곡 볼록집합 둘의 교집합이므로 쌍곡 볼록이다([[hyperbolically-convex-set|쌍곡 볼록집합]]의 (3)). 서로 다른 두 점을 가지면 둘을 잇는 쌍곡 선분을 포함해야 하는데 쌍곡 선분은 무한집합이므로([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)) 어긋난다. 따라서 공집합이거나 한 점이다. 첫째나 둘째 경우이고, $g$가 $s_i$가 아니므로 셋째 경우가 아니다.

**6의 증명.** 쌍곡 볼록 다각형을 쌍곡 등거리사상으로 옮긴 것은 옮긴 꼭짓점을 꼭짓점으로 하는 쌍곡 볼록 다각형이다([[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (8)). $\mathcal{P} \cap L_i = [P_i, P_{i+1}]_{\mathfrak{H}}$이고(그 항목의 (3)의 (i)), 방 (4)에 의해 만나는 쌍은 $i - 1$, $i$의 꼴이며 만나는 점은 $P_i$이고 $m_{i-1,i} = k_i$이다.

(i) (5)의 둘째 경우에 $x$는 어떤 꼭짓점 $P_i$이고 $\gamma(P_i) = \gamma'(P_i)$는 두 타일 모두의 꼭짓점이다. 셋째 경우에 $\gamma$와 $\gamma'$은 변 $[P_i, P_{i+1}]_{\mathfrak{H}}$의 모든 점에서 값이 같으므로 교집합은 두 타일 모두의 변이다.

(ii) $\gamma(x)$를 원소로 갖는 타일은 $x$를 원소로 갖는 타일을 $\gamma$로 옮긴 것이므로 개수가 같다. $x = P_i$이면 $x$를 지나는 경계 직선이 $L_{i-1}$과 $L_i$이므로 (4)에 의해 $2k_i$개이다. $\gamma(P_i) \in \gamma'\mathcal{P}$이면 $\gamma^{-1}\gamma' \in \Gamma_{P_i}$이므로 $\gamma(P_i) = \gamma'(P_i)$이고, 이것은 $\gamma'\mathcal{P}$의 꼭짓점이다. $x$가 $[P_i, P_{i+1}]_{\mathfrak{H}}$의 양 끝이 아닌 점이면, $j \ne i$일 때 $x \notin L_j$이다. $\mathcal{P} \cap L_i \cap L_j$의 점은 만나는 쌍의 만나는 점이고, 그것은 $P_i$나 $P_{i+1}$뿐이기 때문이다. 따라서 (4)에 의해 타일은 $\mathcal{P}$와 $s_i\mathcal{P}$ 둘이고, (i)에 의해 둘은 이 변을 함께 갖는다.

(iii) $\Gamma$가 유한군이면 (2)의 (i)에 의해 $\mathfrak{H}$는 유한 개의 콤팩트 집합 $\gamma\mathcal{P}$의 합집합이므로 $d$로 유계이다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)). 그런데 쌍곡 직선에는 서로의 거리가 얼마든지 큰 두 점이 있으므로 $\mathfrak{H}$는 유계가 아니다. (5)에 의해 서로 다른 원소는 서로 다른 타일을 준다.
:::

## 예시와 반례

:::example[거울 하나와 떨어진 거울 둘]
$k = 1$이면 $\Gamma = \{1, s_1\}$이고 타일은 $L_1$이 나누는 닫힌 쌍곡 반평면 둘입니다. 둘은 $L_1$ 전체에서 만납니다.

$A_1 = \{\operatorname{Re} z > 0\}$, $A_2 = \{\operatorname{Re} z < \tfrac{1}{2}\}$이면 타일은 정수 $n$마다 $\tfrac{n}{2} \le \operatorname{Re} z \le \tfrac{n + 1}{2}$인 띠입니다. 이웃한 두 띠는 쌍곡 직선 하나에서 만나고, 나머지는 만나지 않습니다. 이 거울 반평면 열에는 만나는 쌍이 없으므로 (5)의 둘째 경우는 일어나지 않습니다.
:::

:::example[각이 π/2, π/3, π/7 인 삼각형]
$\tfrac{1}{2} + \tfrac{1}{3} + \tfrac{1}{7} = \tfrac{41}{42} < 1$이므로 각이 $\tfrac{\pi}{2}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{7}$인 쌍곡 삼각형이 있고, 그 영역은 반사 다각형입니다. (6)에 의해 이 삼각형의 사본들이 상반평면을 채우고, 꼭짓점마다 사본이 $4$개, $6$개, $14$개 모입니다. 각이 $\tfrac{\pi}{7}$인 한 꼭짓점에 모인 $14$개의 합집합은 그 점을 가운데에 둔 정칠각형 모양입니다.
:::

:::counterexample[궤도마다 한 점이라는 것은 반사군에서만 말한 것이다]
$g(z) = z + 1$이 생성하는 군 $\Gamma_0$은 이산적으로 작용하고, $\operatorname{Vor}_{\Gamma_0}(i) = \{z : -\tfrac{1}{2} \le \operatorname{Re} z \le \tfrac{1}{2}\}$입니다. 이 띠의 두 점 $-\tfrac{1}{2} + i$와 $\tfrac{1}{2} + i$는 $g$로 옮겨지므로 한 궤도에 듭니다. (3)의 결론이 성립하지 않습니다. $\Gamma_0$의 원소는 모두 $h_A$ 꼴이고 어떤 거울 반평면 열의 반사군도 아닙니다.
:::

## 확인 질문

:::check[타일과 $\Gamma$-조각은 어떻게 다른가?]
$\Gamma$-조각은 아무 이산군에 대하여, 옮기면 $\mathfrak{H}$를 덮고 겹치는 부분의 넓이가 $0$인 닫힌집합 하나를 부르는 말입니다. 타일은 거울 반평면 열이 있을 때 닫힌 방 $\mathcal{P}$를 반사군의 원소로 옮긴 집합입니다. $\mathcal{P}$는 $\Gamma$-조각이고, $\gamma\mathcal{P}$도 그렇습니다. $\gamma\mathcal{P}$는 옮긴 열 $\gamma(A_1), \dots, \gamma(A_k)$의 닫힌 방이고, 이 열의 반사군은 $\gamma\Gamma\gamma^{-1} = \Gamma$이기 때문입니다. 거꾸로 $\Gamma$-조각이라고 타일인 것은 아닙니다. 예컨대 $k = 1$이고 $L_1$이 허수축일 때, $\operatorname{Re} z \ge 0$이고 $|z| \ge 1$인 점과 $\operatorname{Re} z \le 0$이고 $|z| \le 1$인 점을 모은 집합도 $\Gamma$-조각이지만 타일이 아닙니다.
:::

:::check[타일 $\gamma\mathcal{P}$와 $s_i\gamma\mathcal{P}$는 변을 함께 갖는가?]
언제나 그렇지는 않습니다. (5)에서 변을 함께 갖는 것은 $\gamma^{-1}\gamma'$이 어떤 $s_j$일 때이므로, $\gamma\mathcal{P}$와 변을 함께 갖는 타일은 $\gamma s_j\mathcal{P}$입니다. $s_i\gamma\mathcal{P}$는 $\gamma\mathcal{P}$를 거울 $L_i$에 비춘 것이고, $\gamma\mathcal{P}$가 $L_i$와 만나지 않으면 둘은 $L_i$의 서로 다른 쪽에 있어 만나지 않습니다. 생성원을 오른쪽에 곱하면 이웃한 타일로 가고, 왼쪽에 곱하면 거울상이 됩니다.
:::

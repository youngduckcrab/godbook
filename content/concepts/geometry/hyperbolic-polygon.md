---
title: 쌍곡 볼록 다각형
title_en: Convex Hyperbolic Polygons
aliases: [볼록한 꼭짓점 열, 쌍곡 삼각형의 영역, 쌍곡 다각형, convex hyperbolic polygon, hyperbolic polygon, region of a hyperbolic triangle, fan triangulation]
kind: theorem
field: geometry
msc: ["51M10", "52A55", "52A10"]
level: undergrad
summary: "이웃한 두 점을 잇는 직선마다 나머지 점이 모두 한쪽에 있는 점의 열로 쌍곡 볼록 다각형을 정의하고, 닫힌 반평면의 교집합과 꼭짓점의 볼록 껍질이 같은 집합임을 증명한다. 내부와 변, 꼭짓점을 반평면으로 읽고, 다각형을 대각선으로 자르거나 한 꼭짓점에서 부채꼴로 삼각형 여럿으로 나눈다. 다각형은 등거리사상으로 옮겨도 다각형이고, 꼭짓점 가까이에서는 두 반평면의 교집합과 같다."
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, number-of-elements-is-unique, heine-borel-on-reals, complex-number, complex-conjugate, modulus-of-complex-number, cayley-transform, standard-inner-product, convex-set, supporting-hyperplane-theorem, open-ball, homeomorphism, continuous-map, compact-space, interior-and-closure, hyperbolic-isometry, isometries-of-the-half-plane, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, sides-of-a-hyperbolic-line, klein-model, hyperbolically-convex-set]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.2.1 Polyhedra, Definition 3.2.1, Exercise 3.2.4, p.78"
    checked: original
    note: "출처는 국소 유한한 닫힌 반공간들의 교집합 가운데 내부가 공집합이 아닌 것을 polyhedron 이라 하고, 그것을 품는 반공간의 경계와의 교집합을 face 라 한다. 이 항목의 다각형은 평면에서 꼭짓점이 유한 개이고 이상점이 없는 경우를 꼭짓점의 열에서 시작해 정의한 것이다. Exercise 3.2.4 는 초평면에 들지 않는 유한 개의 점의 볼록 껍질이 콤팩트한 다면체이고 콤팩트한 다면체는 유한 개인 꼭짓점의 볼록 껍질이라는 연습문제이며, (1)과 (4)가 평면에서 그 내용의 일부이다."
  - ref: martelli-geometric-topology
    loc: "3.2.3 Polygons, Proposition 3.2.9, p.80"
    checked: original
    note: "출처는 다각형의 넓이를 셈하면서 'Every polygon decomposes into triangles' 라고 쓰고 나누는 방법은 적지 않는다. (7)이 그렇게 나누는 방법 하나이다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.4 Polyhedra, p.3–4; 1.6 Exercises, Exercise 1, Exercise 2, p.4–5"
    checked: original
    note: "출처는 polyhedron 을 유한 개의 닫힌 반공간의 교집합 가운데 부피가 유한하고 0 이 아닌 것으로 정의하고, 이상적인 꼭짓점도 허락한다. Exercise 1 은 가장 작은 반공간의 모임이 하나뿐이고 그 경계가 facet 을 하나씩 품는다는 것, Exercise 2 는 볼록 껍질과의 관계이다. (3)의 (i)과 (4)의 (iii)이 평면에서 닮은 내용이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, A Solid triangles, 20.1 Exercise, p.165–166, 20.3 Exercise, p.166; G Triangles, 20.19 Exercise, p.173; 20.19 의 풀이, p.195"
    checked: original
    note: "출처의 유클리드 평면에 관한 장이다. 순서 있는 세 점인 삼각형과, 세 변의 직선에서 나머지 꼭짓점과 같은 쪽에 있는 점과 변의 점을 모은 solid triangle 을 구별하고, 뒤의 것이 볼록하다는 것을 연습문제로 둔다. (5)의 영역이 𝔥 에서 이것에 해당한다. 20.19 의 풀이는 볼록 다각형을 한 꼭짓점에서 그은 대각선으로 잘라 solid triangle 로 나눈다고 적으며, (7)이 𝔥 에서 같은 나눔이다. 20.3 은 solid triangle 의 점이 꼭짓점인 것과 그 점에서만 solid triangle 과 만나는 직선이 있는 것이 같은 말임을 보이라는 연습문제로, 집합만으로 꼭짓점을 알아낸다는 점에서 (4)와 통한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분 $[z, w]_{\mathfrak{H}}$는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 직선의 두 쪽과 열린·닫힌 쌍곡 반평면은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 쌍곡 볼록과 쌍곡 볼록 껍질은 [[hyperbolically-convex-set|쌍곡 볼록집합]], 쌍곡 삼각형은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 쌍곡 등거리사상은 [[hyperbolic-isometry|쌍곡 등거리사상]], 열린 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 것이다. 내부와 폐포는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다.

**첨자의 약속.** $m$이 $3$ 이상인 정수이고 $P_1, \dots, P_m$이 점의 열일 때, 첨자는 법 $m$으로 읽는다. 곧 정수 $k$에 대하여 $P_k$는 $k$와 법 $m$으로 합동이고 $1$ 이상 $m$ 이하인 $j$의 $P_j$이다. 그래서 $P_{m+1} = P_1$이고 $P_0 = P_m$이다. 첨자가 붙은 다른 기호도 같다. 두 첨자 $i$, $j$가 **이웃한다**는 것은 $j$가 법 $m$으로 $i + 1$이나 $i - 1$과 합동이라는 뜻이다.

**볼록한 꼭짓점 열.** $\mathfrak{H}$의 서로 다른 점의 열 $P_1, \dots, P_m$($m \ge 3$)에 대하여 $P_i$와 $P_{i+1}$을 지나는 쌍곡 직선을 $L_i$라 하자. 이 열이 **볼록한 꼭짓점 열**(convex vertex sequence)인 것은 정확히, 모든 $i$에서 $P_i$, $P_{i+1}$이 아닌 나머지 $m - 2$개의 점이 모두 $L_i$의 같은 열린 쪽에 들 때이다. 그 열린 쌍곡 반평면을 $A_i$, $A_i$와 $L_i$의 합집합인 닫힌 쌍곡 반평면을 $\overline{A_i}$, $L_i$의 다른 열린 쪽을 $A_i^{-}$로 쓴다.

**쌍곡 볼록 다각형.** $P_1, \dots, P_m$이 볼록한 꼭짓점 열일 때
$$
\mathcal{P} = \overline{A_1} \cap \overline{A_2} \cap \dots \cap \overline{A_m}
$$
을 이 열을 꼭짓점으로 하는 **쌍곡 볼록 다각형**(convex hyperbolic polygon)이라 한다. 점 $P_i$를 그 **꼭짓점**, 쌍곡 선분 $[P_i, P_{i+1}]_{\mathfrak{H}}$를 그 **변**이라 한다. $i \ne j$이고 $i$와 $j$가 이웃하지 않으면 $[P_i, P_j]_{\mathfrak{H}}$를 **대각선**이라 한다. $m = 3$이면 서로 다른 두 첨자는 언제나 이웃하므로 대각선은 없다.

다음이 성립한다. 아래에서 $P_1, \dots, P_m$은 볼록한 꼭짓점 열이고 $\mathcal{P}$는 그 다각형이다.

1. (**볼록 껍질**) $\mathcal{P}$는 $\{P_1, \dots, P_m\}$의 쌍곡 볼록 껍질이고, 콤팩트이며 쌍곡 볼록이다.
2. (**내부와 경계**) $\mathcal{P}$의 내부는 $A_1 \cap \dots \cap A_m$이고 공집합이 아니다. $\mathcal{P}$는 그 내부의 폐포이다. $\mathcal{P}$의 점 가운데 내부에 들지 않는 것 전체는 변 $m$개의 합집합이다.
3. (**변과 대각선**)
   - (i) 모든 $i$에서 $\mathcal{P} \cap L_i = [P_i, P_{i+1}]_{\mathfrak{H}}$이다.
   - (ii) $i \ne j$이면 $L_i \ne L_j$이다. $[P_i, P_{i+1}]_{\mathfrak{H}} \cap [P_{i+1}, P_{i+2}]_{\mathfrak{H}} = \{P_{i+1}\}$이고, $i \ne j$이고 $i$와 $j$가 이웃하지 않으면 두 변 $[P_i, P_{i+1}]_{\mathfrak{H}}$와 $[P_j, P_{j+1}]_{\mathfrak{H}}$는 만나지 않는다.
   - (iii) 대각선의 양 끝이 아닌 점은 모두 $\mathcal{P}$의 내부에 든다.
   - (iv) 서로 다른 세 꼭짓점을 모두 원소로 갖는 쌍곡 직선은 없다. $i \ne j$이고 $L$이 $P_i$와 $P_j$를 지나는 쌍곡 직선이면 $\mathcal{P} \cap L = [P_i, P_j]_{\mathfrak{H}}$이다.
4. (**집합이 정하는 것**)
   - (i) $x \in \mathcal{P}$가 꼭짓점인 것은 정확히, $x \in [z, w]_{\mathfrak{H}}$이고 $x \ne z$, $x \ne w$인 $z$, $w \in \mathcal{P}$가 없을 때이다.
   - (ii) $P_2, \dots, P_m, P_1$과 $P_m, P_{m-1}, \dots, P_1$도 볼록한 꼭짓점 열이고, 그 다각형은 $\mathcal{P}$이다.
   - (iii) $Q_1, \dots, Q_l$이 볼록한 꼭짓점 열이고 그 다각형이 $\mathcal{P}$이면 $l = m$이고, 정수 $k$가 있어 모든 $t$에서 $Q_t = P_{k+t}$이거나, 모든 $t$에서 $Q_t = P_{k-t}$이다. 따라서 꼭짓점과 변, 한 꼭짓점과 변으로 이어진 두 꼭짓점은 집합 $\mathcal{P}$만으로 정해진다.
5. (**쌍곡 삼각형의 영역**) $\mathfrak{H}$의 서로 다른 세 점 $P$, $Q$, $R$가 볼록한 꼭짓점 열인 것은 정확히 $PQR$가 쌍곡 삼각형일 때이다. 이때 이 열을 꼭짓점으로 하는 다각형을 쌍곡 삼각형 $PQR$의 **영역**(region)이라 한다. 세 점의 순서를 바꾸어도 영역은 같고, 영역은 $S \in [Q, R]_{\mathfrak{H}}$마다 둔 $[P, S]_{\mathfrak{H}}$의 합집합이다.
6. (**대각선으로 자르기**) $m \ge 4$이고 $2 < j < m$이라 하자. $P_1$과 $P_j$를 지나는 쌍곡 직선을 $D$라 하면 다음이 성립한다.
   - (i) $P_2, \dots, P_{j-1}$은 모두 $D$의 한 열린 쪽에, $P_{j+1}, \dots, P_m$은 모두 다른 열린 쪽에 든다.
   - (ii) $P_1, P_2, \dots, P_j$와 $P_1, P_j, P_{j+1}, \dots, P_m$은 볼록한 꼭짓점 열이다.
   - (iii) 두 열의 다각형을 차례로 $\mathcal{P}'$, $\mathcal{P}''$이라 하면, 이 둘은 $\mathcal{P}$와 $D$의 두 닫힌 쌍곡 반평면의 교집합이고
     $$
     \begin{aligned}
     \mathcal{P}' \cup \mathcal{P}'' &= \mathcal{P}, \\
     \mathcal{P}' \cap \mathcal{P}'' &= [P_1, P_j]_{\mathfrak{H}}
     \end{aligned}
     $$
     이다.

   (4)의 (ii)에 의해 대각선은 모두 첨자를 돌려 $[P_1, P_j]_{\mathfrak{H}}$의 꼴로 쓸 수 있다.
7. (**부채꼴로 나누기**) $2 \le k \le m - 1$이면 $P_1P_kP_{k+1}$은 쌍곡 삼각형이다. 그 영역을 $\mathcal{T}_k$라 하면
   $$
   \mathcal{P} = \mathcal{T}_2 \cup \mathcal{T}_3 \cup \dots \cup \mathcal{T}_{m-1}
   $$
   이다. $2 \le k < l \le m - 1$일 때 $\mathcal{T}_k \cap \mathcal{T}_l$은 $l = k + 1$이면 $[P_1, P_l]_{\mathfrak{H}}$이고, $l > k + 1$이면 $\{P_1\}$이다.
8. (**등거리사상으로 옮기기**) $f : \mathfrak{H} \to \mathfrak{H}$가 쌍곡 등거리사상이면 $f(P_1), \dots, f(P_m)$은 볼록한 꼭짓점 열이고 그 다각형은 $f(\mathcal{P})$이다. 이 열의 $i$번째 직선은 $f(L_i)$이고, $i$번째 열린 쪽은 $f(A_i)$이다.
9. (**가까이에서 본 모양**) $x \in \mathcal{P}$이면 $x$를 중심으로 하는 열린 쌍곡 원판 $V$가 있어 다음이 성립한다.
   - $x$가 내부의 점이면 $V \subseteq \mathcal{P}$이다.
   - $x$가 변 $[P_i, P_{i+1}]_{\mathfrak{H}}$의 양 끝이 아닌 점이면 $V \cap \mathcal{P} = V \cap \overline{A_i}$이다.
   - $x = P_i$이면 $V \cap \mathcal{P} = V \cap \overline{A_{i-1}} \cap \overline{A_i}$이다.
:::

:::english
Hyperbolic lines, segments $[z, w]_{\mathfrak{H}}$, the sides of a hyperbolic line with open and closed hyperbolic half-planes, hyperbolically convex sets and hyperbolic convex hulls, hyperbolic triangles, hyperbolic isometries, and open hyperbolic discs are those of their entries. Interior and closure are taken in $\mathfrak{H}$.

**Convention on indices.** Let $m \ge 3$ be an integer and $P_1, \dots, P_m$ a sequence of points. Indices are read modulo $m$: for an integer $k$, $P_k$ is $P_j$ for the $j$ with $1 \le j \le m$ congruent to $k$ modulo $m$. Thus $P_{m+1} = P_1$ and $P_0 = P_m$. The same applies to other indexed symbols. Two indices $i$, $j$ are **adjacent** if $j$ is congruent to $i + 1$ or $i - 1$ modulo $m$.

**Convex vertex sequences.** For a sequence of distinct points $P_1, \dots, P_m$ of $\mathfrak{H}$ ($m \ge 3$), let $L_i$ be the hyperbolic line through $P_i$ and $P_{i+1}$. The sequence is a **convex vertex sequence** if for every $i$ the remaining $m - 2$ points, other than $P_i$ and $P_{i+1}$, all lie on the same open side of $L_i$. We write $A_i$ for that open hyperbolic half-plane, $\overline{A_i}$ for the closed hyperbolic half-plane $A_i \cup L_i$, and $A_i^{-}$ for the other open side of $L_i$.

**Convex hyperbolic polygons.** If $P_1, \dots, P_m$ is a convex vertex sequence, then
$$
\mathcal{P} = \overline{A_1} \cap \overline{A_2} \cap \dots \cap \overline{A_m}
$$
is the **convex hyperbolic polygon** with this vertex sequence. The points $P_i$ are its **vertices** and the segments $[P_i, P_{i+1}]_{\mathfrak{H}}$ its **sides**. If $i \ne j$ and $i$, $j$ are not adjacent, $[P_i, P_j]_{\mathfrak{H}}$ is a **diagonal**. If $m = 3$, two distinct indices are always adjacent, so there are no diagonals.

The following hold. Below, $P_1, \dots, P_m$ is a convex vertex sequence and $\mathcal{P}$ is its polygon.

1. (**Convex hull**) $\mathcal{P}$ is the hyperbolic convex hull of $\{P_1, \dots, P_m\}$; it is compact and hyperbolically convex.
2. (**Interior and boundary**) The interior of $\mathcal{P}$ is $A_1 \cap \dots \cap A_m$, and it is nonempty. $\mathcal{P}$ is the closure of its interior. The set of points of $\mathcal{P}$ not in the interior is the union of the $m$ sides.
3. (**Sides and diagonals**)
   - (i) For every $i$, $\mathcal{P} \cap L_i = [P_i, P_{i+1}]_{\mathfrak{H}}$.
   - (ii) If $i \ne j$, then $L_i \ne L_j$. We have $[P_i, P_{i+1}]_{\mathfrak{H}} \cap [P_{i+1}, P_{i+2}]_{\mathfrak{H}} = \{P_{i+1}\}$, and if $i \ne j$ and $i$, $j$ are not adjacent, the sides $[P_i, P_{i+1}]_{\mathfrak{H}}$ and $[P_j, P_{j+1}]_{\mathfrak{H}}$ do not meet.
   - (iii) Every point of a diagonal other than its endpoints lies in the interior of $\mathcal{P}$.
   - (iv) No hyperbolic line contains three distinct vertices. If $i \ne j$ and $L$ is the hyperbolic line through $P_i$ and $P_j$, then $\mathcal{P} \cap L = [P_i, P_j]_{\mathfrak{H}}$.
4. (**What the set determines**)
   - (i) A point $x \in \mathcal{P}$ is a vertex if and only if there are no $z$, $w \in \mathcal{P}$ with $x \in [z, w]_{\mathfrak{H}}$, $x \ne z$, and $x \ne w$.
   - (ii) $P_2, \dots, P_m, P_1$ and $P_m, P_{m-1}, \dots, P_1$ are also convex vertex sequences, with polygon $\mathcal{P}$.
   - (iii) If $Q_1, \dots, Q_l$ is a convex vertex sequence with polygon $\mathcal{P}$, then $l = m$ and there is an integer $k$ such that $Q_t = P_{k+t}$ for all $t$, or $Q_t = P_{k-t}$ for all $t$. Hence the vertices, the sides, and the two vertices joined to a given vertex by sides are determined by the set $\mathcal{P}$ alone.
5. (**The region of a hyperbolic triangle**) Three distinct points $P$, $Q$, $R$ of $\mathfrak{H}$ form a convex vertex sequence if and only if $PQR$ is a hyperbolic triangle. The polygon with this vertex sequence is then called the **region** of the hyperbolic triangle $PQR$. Reordering the three points does not change the region, and the region is the union of the segments $[P, S]_{\mathfrak{H}}$ over $S \in [Q, R]_{\mathfrak{H}}$.
6. (**Cutting along a diagonal**) Let $m \ge 4$ and $2 < j < m$, and let $D$ be the hyperbolic line through $P_1$ and $P_j$. Then the following hold.
   - (i) $P_2, \dots, P_{j-1}$ all lie on one open side of $D$, and $P_{j+1}, \dots, P_m$ all lie on the other.
   - (ii) $P_1, P_2, \dots, P_j$ and $P_1, P_j, P_{j+1}, \dots, P_m$ are convex vertex sequences.
   - (iii) If $\mathcal{P}'$ and $\mathcal{P}''$ are the polygons of the two sequences in this order, they are the intersections of $\mathcal{P}$ with the two closed hyperbolic half-planes of $D$, and
     $$
     \begin{aligned}
     \mathcal{P}' \cup \mathcal{P}'' &= \mathcal{P}, \\
     \mathcal{P}' \cap \mathcal{P}'' &= [P_1, P_j]_{\mathfrak{H}}.
     \end{aligned}
     $$

   By (4)(ii), every diagonal can be written in the form $[P_1, P_j]_{\mathfrak{H}}$ after rotating the indices.
7. (**Fan decomposition**) If $2 \le k \le m - 1$, then $P_1P_kP_{k+1}$ is a hyperbolic triangle. Writing $\mathcal{T}_k$ for its region, we have
   $$
   \mathcal{P} = \mathcal{T}_2 \cup \mathcal{T}_3 \cup \dots \cup \mathcal{T}_{m-1}.
   $$
   For $2 \le k < l \le m - 1$, the intersection $\mathcal{T}_k \cap \mathcal{T}_l$ is $[P_1, P_l]_{\mathfrak{H}}$ if $l = k + 1$, and $\{P_1\}$ if $l > k + 1$.
8. (**Transfer by isometries**) If $f : \mathfrak{H} \to \mathfrak{H}$ is a hyperbolic isometry, then $f(P_1), \dots, f(P_m)$ is a convex vertex sequence with polygon $f(\mathcal{P})$. The $i$-th line of this sequence is $f(L_i)$, and its $i$-th open side is $f(A_i)$.
9. (**Local shape**) For every $x \in \mathcal{P}$ there is an open hyperbolic disc $V$ centred at $x$ such that the following hold.
   - If $x$ is an interior point, then $V \subseteq \mathcal{P}$.
   - If $x$ is a point of the side $[P_i, P_{i+1}]_{\mathfrak{H}}$ other than its endpoints, then $V \cap \mathcal{P} = V \cap \overline{A_i}$.
   - If $x = P_i$, then $V \cap \mathcal{P} = V \cap \overline{A_{i-1}} \cap \overline{A_i}$.
:::

## 직관

다각형을 "변으로 둘러싸인 부분"이라고 말하려면 무엇이 안쪽인지를 먼저 정해야 합니다. 여기서는 그림 대신 쪽을 씁니다. 이웃한 두 점을 잇는 직선을 하나씩 긋고, 직선마다 나머지 점들이 있는 쪽만 남깁니다. 끝까지 남은 부분이 다각형입니다. 나머지 점들이 한 직선의 양쪽에 흩어져 있으면 어느 쪽을 남길지 정할 수 없고, 그런 열은 볼록한 꼭짓점 열이 아닙니다.

같은 집합을 안에서부터 만들 수도 있습니다. 꼭짓점들을 담는 가장 작은 쌍곡 볼록집합을 잡는 것입니다. (1)은 바깥에서 깎아 낸 것과 안에서 채운 것이 같다는 말입니다. 만일 깎아 낸 쪽이 더 크다면 안에서 채운 집합의 가장자리에 변이 아닌 곳이 있어야 하는데, 그 자리에 직선을 대 보면 꼭짓점 둘이 그 직선에 놓이고 두 점은 이웃할 수밖에 없습니다.

대각선으로 자르면 꼭짓점이 더 적은 다각형 둘이 됩니다. 이것을 되풀이하면 다각형 전체가 한 꼭짓점에서 펼친 부채꼴 모양의 삼각형들로 나뉩니다. 각의 합처럼 삼각형에서 아는 것을 다각형으로 옮길 때 이 나눔을 씁니다.

쌍곡 삼각형은 순서 있는 세 점이지 평면의 부분이 아니었습니다. (5)는 세 점이 둘러싸는 부분에 "영역"이라는 이름을 따로 붙입니다.

## 증명

:::idea
꼭짓점 $P_a$에서 보면, 이웃하지 않은 $P_b$를 향한 직선은 $P_{a-1}$과 $P_{a+1}$을 갈라놓는다. 이것은 방향의 허수부의 부호 셋으로 나온다. (1)에서 볼록 껍질 밖에 다각형의 점이 있으면 껍질의 경계에 어느 변의 직선에도 들지 않는 점이 생기고, 그 점의 받침 직선이 이 성질과 어긋난다. 변과 대각선에 관한 것은 "쌍곡 선분의 양 끝이 닫힌 반평면에 들고 한 끝이 열린 반평면에 들면 그 끝이 아닌 점도 열린 반평면에 든다"를 되풀이해 얻는다.
:::

:::hint
$f$가 쌍곡 직선 $L$의 한 쪽을 $\{f > 0\}$으로 나타내는 함수이고 $z$, $w \in L$일 때, $\{f > 0\}$과 $[z, w]_{\mathfrak{H}}$의 합집합은 쌍곡 볼록인가?
:::

:::hint
다각형의 내부의 점 $c$에서 볼록 껍질 밖의 다각형의 점 $x$로 가는 쌍곡 선분을 생각하자. 이 선분이 볼록 껍질을 떠나는 점은 어느 직선 $L_i$에 드는가?
:::

:::hint
$2 < j < m$일 때 $P_2$와 $P_m$은 $P_1$과 $P_j$를 지나는 쌍곡 직선의 다른 쪽에 있다. $P_2$에서 $P_{j-1}$까지 변을 따라가는 동안 이 직선을 건널 수 있는가?
:::

:::proof
"두 쪽 (3)"은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "선분 (2)"는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "볼록 (4)"는 [[hyperbolically-convex-set|쌍곡 볼록집합]], "클라인 (2)"는 [[klein-model|클라인 모형]]의 번호이다. 두 쪽 (1)에 의해 $i$마다 $L_i$의 정규화된 계수 가운데 그 함수가 $A_i$에서 양수인 것이 하나 있다. 그 함수를 $g_i$로 쓴다. 그러면
$$
\begin{aligned}
A_i &= \{g_i > 0\}, \\
L_i &= \{g_i = 0\}, \\
\overline{A_i} &= \{g_i \ge 0\}
\end{aligned}
$$
이고, $g_i$는 연속이다. 꼭짓점에서는 $g_i(P_i) = g_i(P_{i+1}) = 0$이고 나머지 꼭짓점에서 $g_i > 0$이다. $m \ge 3$이므로 $\{P_i, P_{i+1}\}$은 $i$가 다르면 다른 집합이다($i \not\equiv j$이고 두 집합이 같으면 $i \equiv j + 1$이고 $i + 1 \equiv j$이어서 $m$이 $2$를 나눈다). 두 쪽 (3)의 (i)을 아래에서 다음 꼴로 되풀이해 쓴다.

**(가)** 쌍곡 선분의 두 끝에서 $g_i \ge 0$이면 선분 전체에서 $g_i \ge 0$이다. 또 적어도 한 끝에서 $g_i > 0$이면 두 끝이 아닌 모든 점에서 $g_i > 0$이다.

**(나)** $f$가 정규화된 계수의 함수이고 $z$, $w$가 $\{f = 0\}$의 점이면 $\{f > 0\} \cup [z, w]_{\mathfrak{H}}$는 쌍곡 볼록이다. 두 점이 모두 $[z, w]_{\mathfrak{H}}$에 들면 선분 (2)의 (i)에 의해 그 사이의 쌍곡 선분도 그 안에 들고, 적어도 하나가 $\{f > 0\}$에 들면 두 쪽 (3)의 (i)에 의해 그 사이의 쌍곡 선분의 점은 $\{f > 0\}$에 들거나 $\{f = 0\}$에 드는 끝점이다.

**(다)** $m \ge 4$이고 $a \ne b$이며 $a$와 $b$가 이웃하지 않으면, $P_{a-1}$과 $P_{a+1}$은 $P_a$와 $P_b$를 지나는 쌍곡 직선의 서로 다른 열린 쪽에 든다. 이를 보이자. $P = P_a$로 두고
$$
\begin{aligned}
u &= \operatorname{Cay}_P(P_{a+1}), \\
v &= \operatorname{Cay}_P(P_{a-1}), \\
w &= \operatorname{Cay}_P(P_b)
\end{aligned}
$$
라 하자. 셋은 $0$이 아닌 복소수이다. $[s, t] = \operatorname{Im}(\overline{s}t)$로 쓰면 $[t, s] = -[s, t]$이다. $Q \ne P$이고 $q = \operatorname{Cay}_P(Q)$이면, $P$에서 $Q$를 향한 쌍곡 반직선의 방향은 $q/|q|$이다([[hyperbolic-angle|쌍곡 각]]의 (1)). 두 쪽 (4)에 의해 $P$와 $Q$를 지나는 쌍곡 직선의 두 쪽은 $[q, \operatorname{Cay}_P(z)]$의 부호로 갈린다.

$P_{a-1}$과 $P_b$는 둘 다 $A_a$에 들므로 $[u, v]$와 $[u, w]$는 $0$이 아니고 부호가 같다. $P_{a+1}$과 $P_b$는 둘 다 $A_{a-1}$에 들고 $L_{a-1}$은 $P_a$와 $P_{a-1}$을 지나므로, $[v, u]$와 $[v, w]$는 $0$이 아니고 부호가 같다. $[u, v]$의 부호를 $\varepsilon \in \{1, -1\}$이라 하면 $[u, w]$의 부호는 $\varepsilon$, $[v, w]$의 부호는 $-\varepsilon$이다. 따라서 $[w, u]$의 부호는 $-\varepsilon$이고 $[w, v]$의 부호는 $\varepsilon$이다. 곧 $P_{a+1}$과 $P_{a-1}$은 $P_a$와 $P_b$를 지나는 직선의 다른 쪽에 든다.

**1의 증명.** $H$를 $\{P_1, \dots, P_m\}$의 쌍곡 볼록 껍질이라 하자. 모든 꼭짓점은 $\mathcal{P}$에 들고, $\mathcal{P}$는 쌍곡 반평면의 교집합이므로 쌍곡 볼록이다(볼록 (3)의 (i)). 따라서 $H \subseteq \mathcal{P}$이다. $H$는 볼록 (4)의 (iii)에 의해 콤팩트이다.

*모든 $g_i$가 양수인 $H$의 점.* $M$을 $P_1$과 $P_2$의 쌍곡 중점, $c$를 $M$과 $P_3$의 쌍곡 중점이라 하자. $H$는 쌍곡 볼록이므로 $M$, $c \in H$이다. $g_1(M) = 0$이고 $g_1(P_3) > 0$이므로 $M \ne P_3$이고 (가)에 의해 $g_1(c) > 0$이다. $i \not\equiv 1$이면 $\{P_i, P_{i+1}\} \ne \{P_1, P_2\}$이므로 $g_i(P_1)$과 $g_i(P_2)$ 가운데 적어도 하나는 양수이고, (가)에 의해 $g_i(M) > 0$이며, 다시 (가)에 의해 $g_i(c) > 0$이다.

*$y \in H$이고 모든 $i$에서 $g_i(y) > 0$이면 $y$는 $H$의 내부에 든다.* 그렇지 않다고 하자. $B = B(0_{\mathbb{R}^2}, 1)$로 쓰면 $\operatorname{Kl} : \mathfrak{H} \to B$는 위상동형사상이고 $B$는 $\mathbb{R}^2$의 열린집합이므로, $\operatorname{Kl}(y)$는 $\mathbb{R}^2$의 볼록집합 $\operatorname{Kl}(H)$의 내부에 들지 않는다. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해 $0$이 아닌 $a \in \mathbb{R}^2$이 있어 모든 $x \in \operatorname{Kl}(H)$에서 $\langle a, \operatorname{Kl}(y) \rangle - \langle a, x \rangle \ge 0$이다. 유클리드 직선 $\{x : \langle a, x \rangle = \langle a, \operatorname{Kl}(y) \rangle\}$은 $B$의 점 $\operatorname{Kl}(y)$를 지나므로, 클라인 (2)의 (ii)와 (iii)에 의해 $y$를 지나는 쌍곡 직선 $\ell$과 그 정규화된 계수의 함수 $f$가 있어 $H \subseteq \{f \ge 0\}$이고 $f(y) = 0$이다.

$\ell$에 드는 꼭짓점이 없으면 모든 꼭짓점이 쌍곡 볼록집합 $\{f > 0\}$에 들어 $H \subseteq \{f > 0\}$이고, $f(y) = 0$과 어긋난다. $\ell$의 거리 매개에서 $\ell$에 드는 꼭짓점 가운데 매개변수가 가장 작은 것과 가장 큰 것을 $P_a$, $P_b$라 하자. 모든 꼭짓점이 $\{f > 0\} \cup [P_a, P_b]_{\mathfrak{H}}$에 들므로 (나)에 의해 $H$도 여기에 포함되고, $f(y) = 0$이므로 $y \in [P_a, P_b]_{\mathfrak{H}}$이다. 이제 세 경우가 있다. $a = b$이면 $y = P_a$이고 $g_a(y) = 0$이다. $a$와 $b$가 이웃하면 $y$는 $L_a$나 $L_b$에 들어 $g_a(y) = 0$이거나 $g_b(y) = 0$이다. 둘 다 $y$의 가정과 어긋난다. 남은 경우에는 $m \ge 4$이고 (다)에 의해 $P_{a-1}$과 $P_{a+1}$ 가운데 하나에서 $f < 0$이어서 $H \subseteq \{f \ge 0\}$과 어긋난다.

*$\mathcal{P} \subseteq H$.* $x \in \mathcal{P}$이고 $x \notin H$라 하자. $c \in H$이므로 $c \ne x$이다. $c$와 $x$를 지나는 쌍곡 직선의 거리 매개 $\sigma$를 $\sigma(0) = c$, $\sigma(\delta) = x$, $\delta = d_{\mathfrak{H}}(c, x) > 0$이 되게 잡는다(선분 (1)). $\{t \in [0, \delta] : \sigma(t) \in H\}$는 $0$을 원소로 갖고, $\mathbb{R}$의 유계인 닫힌집합이다($H$는 콤팩트이므로 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)에 의해 닫힌집합이고, $\sigma$는 거리를 보존하므로 연속이다). 따라서 최댓값이 있다([[heine-borel-on-reals|실수의 하이네–보렐 정리]]의 (1), (2)). 그것을 $t_0$이라 하고 $y = \sigma(t_0)$으로 둔다. $x \notin H$이므로 $t_0 < \delta$이고 $y \ne x$이다. 모든 $i$에서 $g_i(c) > 0$, $g_i(x) \ge 0$이므로 (가)에 의해 $g_i(y) > 0$이다. 따라서 $y$는 $H$의 내부에 들고, $t_0$보다 조금 큰 $t$에서도 $\sigma(t) \in H$이다. 이것은 $t_0$이 최댓값이라는 것과 어긋난다. 그러므로 $\mathcal{P} = H$이다.

**2의 증명.** $A_1 \cap \dots \cap A_m$은 유한 개의 열린집합의 교집합이므로 열린집합이고 $\mathcal{P}$에 포함되므로, $\mathcal{P}$의 내부에 포함된다. 거꾸로 $\mathcal{P}$의 내부는 $\overline{A_i}$의 내부에 포함되고 그것은 $A_i$이다(두 쪽 (2)). 위의 $c$가 이 집합의 원소이다. $\mathcal{P}$는 닫힌집합의 교집합이므로 닫힌집합이고, 볼록 (5)의 (iii)에 의해 그 내부의 폐포이다. $\mathcal{P}$의 점이 내부에 들지 않는 것은 어떤 $i$에서 $g_i = 0$인 것과 같으므로, 그런 점 전체는 $\mathcal{P} \cap L_i$들의 합집합이다. 아래의 (3)의 (i)에 의해 이것은 변의 합집합이다.

**3의 증명.** (i) $P_i$, $P_{i+1} \in \mathcal{P} \cap L_i$이고 두 집합이 쌍곡 볼록이므로 $[P_i, P_{i+1}]_{\mathfrak{H}} \subseteq \mathcal{P} \cap L_i$이다. 거꾸로 $\{g_i > 0\} \cup [P_i, P_{i+1}]_{\mathfrak{H}}$는 (나)에 의해 쌍곡 볼록이고 모든 꼭짓점을 원소로 가지므로 (1)에 의해 $\mathcal{P}$를 포함한다. 이 집합의 점 가운데 $g_i = 0$인 것은 $[P_i, P_{i+1}]_{\mathfrak{H}}$의 점뿐이다.

(ii) $i \not\equiv j$라 하자. $L_i$에 드는 꼭짓점은 정확히 $P_i$, $P_{i+1}$이고 $\{P_i, P_{i+1}\} \ne \{P_j, P_{j+1}\}$이므로 $L_i \ne L_j$이다. $x$가 두 변에 모두 든다고 하자. $g_j(P_i)$와 $g_j(P_{i+1})$ 가운데 적어도 하나는 양수이고 $g_j(x) = 0$이므로, (가)에 의해 $x$는 $P_i$이거나 $P_{i+1}$이고, $L_j$에 드는 꼭짓점이므로 $P_j$이거나 $P_{j+1}$이다. $i$와 $j$가 이웃하지 않으면 $\{P_i, P_{i+1}\}$과 $\{P_j, P_{j+1}\}$은 서로소이므로 그런 $x$가 없다. $j = i + 1$이면 $P_i \ne P_{i+2}$이므로($m \ge 3$) 공통 원소는 $P_{i+1}$뿐이고, 이 점은 실제로 두 변에 든다.

(iii) $[P_i, P_j]_{\mathfrak{H}}$가 대각선이면 어떤 $k$에서도 $P_i$와 $P_j$가 함께 $L_k$에 들지 않는다. 따라서 모든 $k$에서 $g_k(P_i)$, $g_k(P_j)$ 가운데 적어도 하나는 양수이고, (가)에 의해 두 끝이 아닌 점에서 $g_k > 0$이다. (2)를 쓴다.

(iv)는 (4)의 (i) 뒤에 보인다.

**4의 증명.** (i) $x = P_i$이고 $z$, $w \in \mathcal{P}$, $x \in [z, w]_{\mathfrak{H}}$이며 $x \ne z$, $x \ne w$라 하자. $k = i$와 $k = i - 1$에서 $g_k(x) = 0$이므로 (가)에 의해 $g_k(z) = g_k(w) = 0$이다. 따라서 $z$, $w \in L_{i-1} \cap L_i$이다. $L_{i-1} \ne L_i$이고 서로 다른 두 쌍곡 직선은 많아야 한 점에서 만나므로([[hyperbolic-line|쌍곡 직선]]의 (4)) $z = w = x$이고, 이것은 어긋난다. 거꾸로 $x \in \mathcal{P}$가 꼭짓점이 아니라 하자. $x$가 내부에 들지 않으면 (2)에 의해 $x$는 어떤 변의 두 끝이 아닌 점이다. $x$가 내부에 들면 $x$를 중심으로 하고 $\mathcal{P}$에 포함되는 열린 쌍곡 원판이 있다. $x$를 지나는 쌍곡 직선의 거리 매개 $\sigma$를 $\sigma(0) = x$로 잡으면, 작은 $s > 0$에서 $z = \sigma(-s)$와 $w = \sigma(s)$가 구하는 두 점이다.

(3)의 (iv)를 보인다. 서로 다른 세 꼭짓점이 한 쌍곡 직선에 들면 그 가운데 하나가 나머지 둘을 끝점으로 하는 쌍곡 선분에 들고(선분 (2)의 (iv)), 이것은 (i)과 어긋난다. $L$이 $P_i$와 $P_j$를 지난다고 하자. $\mathcal{P} \cap L$이 $[P_i, P_j]_{\mathfrak{H}}$를 포함하는 것은 볼록성에서 나온다. $x \in \mathcal{P} \cap L$이 이 쌍곡 선분에 들지 않으면 선분 (2)의 (iv)에 의해 $P_i \in [x, P_j]_{\mathfrak{H}}$이거나 $P_j \in [x, P_i]_{\mathfrak{H}}$이고, $x$는 $P_i$도 $P_j$도 아니므로 (i)과 어긋난다.

(ii) 두 열에서 이웃한 점을 잇는 직선은 $L_1, \dots, L_m$을 차례만 바꾼 것이고, 나머지 점들이 드는 쪽도 그대로이다.

(iii) (i)에 의해 $\{Q_1, \dots, Q_l\} = \{P_1, \dots, P_m\}$이고 두 열의 점은 저마다 서로 다르므로 $l = m$이다. 서로 다른 두 꼭짓점 $P_i$, $P_j$에 대하여, (2)와 (3)의 (iii)에 의해 $i$와 $j$가 이웃하는 것은 정확히 $[P_i, P_j]_{\mathfrak{H}}$가 $\mathcal{P}$의 내부와 만나지 않을 때이다. 이 조건은 $Q$의 열에서도 같으므로, $Q_s = P_i$, $Q_t = P_j$이면 $s$와 $t$가 이웃하는 것은 $i$와 $j$가 이웃하는 것과 같다. $Q_1 = P_i$라 하자. $Q_2$는 $P_{i+1}$이거나 $P_{i-1}$이다. $Q_2 = P_{i+1}$인 경우에, $Q_t = P_{i+t-1}$, $Q_{t+1} = P_{i+t}$이면 $Q_{t+2}$는 $Q_{t+1}$과 이웃하고 $Q_t$와 다르므로 $P_{i+t+1}$이다. 귀납법에 의해 모든 $t$에서 $Q_t = P_{(i-1)+t}$이다. $Q_2 = P_{i-1}$이면 같은 논법으로 $Q_t = P_{(i+1)-t}$이다. 변은 이웃한 두 꼭짓점을 잇는 쌍곡 선분이므로 마지막 문장이 따라 나온다.

**5의 증명.** $m = 3$이면 $i$마다 나머지 점은 하나뿐이므로, 볼록한 꼭짓점 열이라는 조건은 그 점이 $L_i$에 들지 않는다는 것이다. 이것은 세 점을 모두 원소로 갖는 쌍곡 직선이 없다는 것과 같다. 순서를 바꾸어도 꼭짓점의 집합이 같으므로 (1)에 의해 영역이 같다. $[Q, R]_{\mathfrak{H}}$는 $\{Q, R\}$의 쌍곡 볼록 껍질이므로 볼록 (4)의 (ii)에 의해 $\{Q, R, P\}$의 쌍곡 볼록 껍질은 $S \in [Q, R]_{\mathfrak{H}}$마다 둔 $[S, P]_{\mathfrak{H}}$의 합집합이다.

**6의 증명.** (i) (3)의 (iv)에 의해 $D$에 드는 꼭짓점은 $P_1$과 $P_j$뿐이고 $\mathcal{P} \cap D = [P_1, P_j]_{\mathfrak{H}}$이다. $2 \le k$이고 $k + 1 \le j - 1$이라 하자. $P_k$와 $P_{k+1}$이 $D$의 다른 쪽에 있으면 두 쪽 (3)의 (ii)에 의해 변 $[P_k, P_{k+1}]_{\mathfrak{H}}$가 $D$와 한 점 $x$에서 만난다. $x \in \mathcal{P} \cap D = [P_1, P_j]_{\mathfrak{H}}$이고, $x$는 변의 점이므로 내부에 들지 않는다. (3)의 (iii)에 의해 $x$는 $P_1$이거나 $P_j$이다. 그런데 $L_k$에 드는 꼭짓점은 $P_k$, $P_{k+1}$뿐이고 $k$, $k + 1$은 $1$도 $j$도 아니므로 어긋난다. 따라서 $P_2, \dots, P_{j-1}$은 모두 $D$의 한쪽에 든다. $j + 1 \le k$이고 $k + 1 \le m$일 때도 같은 논법이 통하므로 $P_{j+1}, \dots, P_m$도 모두 한쪽에 든다. $2 < j < m$이므로 $1$과 $j$는 이웃하지 않고, (다)에 의해 $P_2$와 $P_m$은 $D$의 다른 쪽에 든다.

(ii) $P_1, \dots, P_j$에서 이웃한 점을 잇는 직선은 $L_1, \dots, L_{j-1}$과 $D$이다. $1 \le i \le j - 1$이면 이 열의 나머지 점은 $A_i$에 들고, $D$에 대해서는 나머지 점 $P_2, \dots, P_{j-1}$이 (i)에 의해 한쪽에 든다. $P_1, P_j, \dots, P_m$에서는 그 직선이 $D$, $L_j, \dots, L_m$이고 마찬가지이다. 점의 개수는 $j \ge 3$과 $m - j + 2 \ge 3$이다.

(iii) $P_2, \dots, P_{j-1}$이 드는 $D$의 닫힌 쌍곡 반평면을 $\overline{E}$, 다른 닫힌 쌍곡 반평면을 $\overline{E'}$이라 하자. $\mathcal{P}'$은 $\{P_1, \dots, P_j\}$의 쌍곡 볼록 껍질이므로 (1)에 의해 $\mathcal{P} \cap \overline{E}$에 포함된다. 거꾸로 $\mathcal{P} \cap \overline{E}$의 점은 $\overline{A_1}, \dots, \overline{A_{j-1}}$과 $\overline{E}$에 모두 들므로, (ii)에서 정한 $\mathcal{P}'$의 원소이다. 따라서 $\mathcal{P}' = \mathcal{P} \cap \overline{E}$이고, 마찬가지로 $\mathcal{P}'' = \mathcal{P} \cap \overline{E'}$이다. $\overline{E} \cup \overline{E'} = \mathfrak{H}$이고 $\overline{E} \cap \overline{E'} = D$이므로, 합집합은 $\mathcal{P}$이고 교집합은 $\mathcal{P} \cap D = [P_1, P_j]_{\mathfrak{H}}$이다.

**7의 증명.** $P_1$, $P_k$, $P_{k+1}$은 서로 다른 세 꼭짓점이므로 (3)의 (iv)에 의해 쌍곡 삼각형이다. 합집합은 $m$에 대한 귀납법으로 보인다. $m = 3$이면 $\mathcal{P} = \mathcal{T}_2$이다. $m \ge 4$이면 (6)을 $j = m - 1$에 쓴다. $\mathcal{P}$는 볼록한 꼭짓점 열 $P_1, \dots, P_{m-1}$의 다각형과 $\mathcal{T}_{m-1}$의 합집합이고, 앞의 것은 귀납 가정에 의해 $\mathcal{T}_2 \cup \dots \cup \mathcal{T}_{m-2}$이다.

$2 \le k < l \le m - 1$이라 하자. $2 < l < m$이므로 (6)을 $j = l$에 쓸 수 있다. $k + 1 \le l$이므로 (1)에 의해 $\mathcal{T}_k \subseteq \mathcal{P}'$이고, $\mathcal{T}_l \subseteq \mathcal{P}''$이다. 따라서 $\mathcal{T}_k \cap \mathcal{T}_l \subseteq [P_1, P_l]_{\mathfrak{H}}$이다. $l = k + 1$이면 $P_1$과 $P_l$이 두 삼각형의 꼭짓점이므로 등식이 성립한다. $l > k + 1$이면 $2 < k + 1 < m$이므로 (6)을 $j = k + 1$에 쓴다. 여기서는 $\mathcal{T}_k \subseteq \mathcal{P}'$이고 $[P_1, P_l]_{\mathfrak{H}} \subseteq \mathcal{P}''$이므로, 교집합은
$$
[P_1, P_{k+1}]_{\mathfrak{H}} \cap [P_1, P_l]_{\mathfrak{H}}
$$
에 포함된다. $P_1$, $P_{k+1}$, $P_l$은 한 쌍곡 직선에 들지 않으므로 이것은 서로 다른 두 쌍곡 직선의 교집합에 포함되고, $\{P_1\}$이다.

**8의 증명.** 쌍곡 등거리사상은 전단사이고([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1)) 쌍곡 직선을 쌍곡 직선으로 보내므로(선분 (6)) $f(P_i)$, $f(P_{i+1})$을 지나는 쌍곡 직선은 $f(L_i)$이다. 두 쪽 (6)의 (i)에 의해 $f$는 $L_i$의 같은 쪽을 $f(L_i)$의 같은 쪽으로 보내고 그 역함수도 그렇다. 따라서 $f(A_i)$는 $f(L_i)$의 한 열린 쪽이고, 나머지 점의 상이 모두 여기에 든다. $f$는 전단사이므로 $f(\mathcal{P})$는 $f(\overline{A_i})$들의 교집합이다.

**9의 증명.** $J = \{j : g_j(x) > 0\}$으로 두자. $j \in J$마다 $\{g_j > 0\}$은 $x$를 원소로 갖는 열린집합이므로, 이 유한 개의 열린집합의 교집합에 포함되는 열린 쌍곡 원판 $V$가 $x$를 중심으로 하나 있다. $V$에서 $\mathcal{P}$는 $j \notin J$인 $\overline{A_j}$들의 교집합과 같다. $x$가 내부에 들면 $J$는 모든 첨자를 원소로 갖는다. $x = P_i$이면 $J$에 들지 않는 첨자는 $i - 1$과 $i$이다. $x$가 변 $[P_i, P_{i+1}]_{\mathfrak{H}}$의 두 끝이 아닌 점이면 (3)의 (i)과 (ii)에 의해 $x$는 다른 $L_j$에 들지 않으므로 $J$에 들지 않는 첨자는 $i$뿐이다.
:::

## 예시와 반례

:::example[각이 모두 같은 사각형]
$\tfrac{\sqrt{3}}{3}i$, $\tfrac{1}{2}(1 + \sqrt{3}\,i)$, $\sqrt{3}\,i$, $\tfrac{1}{2}(-1 + \sqrt{3}\,i)$의 $\operatorname{Kl}$에 의한 상은 차례로 $(0, -\tfrac{1}{2})$, $(\tfrac{1}{2}, 0)$, $(0, \tfrac{1}{2})$, $(-\tfrac{1}{2}, 0)$입니다. 이웃한 두 점을 지나는 유클리드 직선은 $x_1 - x_2 = \tfrac{1}{2}$, $x_1 + x_2 = \tfrac{1}{2}$, $-x_1 + x_2 = \tfrac{1}{2}$, $-x_1 - x_2 = \tfrac{1}{2}$이고, 나머지 두 점에서 왼쪽 변의 값은 모두 $-\tfrac{1}{2}$입니다. 그래서 네 점은 볼록한 꼭짓점 열이고, 다각형의 상은 $|x_1| + |x_2| \le \tfrac{1}{2}$인 점의 집합입니다. 대각선 둘은 $i$에서 만납니다.
:::

:::counterexample[차례를 바꾼 네 점]
위의 네 점을 $\tfrac{\sqrt{3}}{3}i$, $\sqrt{3}\,i$, $\tfrac{1}{2}(1 + \sqrt{3}\,i)$, $\tfrac{1}{2}(-1 + \sqrt{3}\,i)$의 차례로 늘어놓으면 볼록한 꼭짓점 열이 아닙니다. 처음 두 점을 지나는 직선은 허수축이고, 나머지 두 점은 실수부의 부호가 달라 허수축의 다른 쪽에 있습니다. 볼록한 꼭짓점 열이라는 말은 점의 집합이 아니라 차례가 있는 열에 관한 말입니다.
:::

:::counterexample[유클리드의 눈으로는 볼록 사각형인 네 점]
$-1 + i$, $\tfrac{1}{2}i$, $1 + i$, $\tfrac{6}{5}i$는 $\mathbb{R}^2$에서 보면 볼록 사각형의 꼭짓점입니다. 쌍곡 직선으로는 사정이 다릅니다. $\pm 1 + i$를 지나는 쌍곡 직선은 $|z|^2 = 2$이고 허수축과 $\sqrt{2}\,i$에서 만납니다. $\tfrac{1}{2} < \tfrac{6}{5} < \sqrt{2}$이므로 $\tfrac{6}{5}i$는 $[\tfrac{1}{2}i, \sqrt{2}\,i]_{\mathfrak{H}}$의 점이고, (5)에 의해 나머지 세 점이 이루는 쌍곡 삼각형의 영역에 듭니다. $\tfrac{6}{5}i$는 이 영역의 꼭짓점이 아니므로 네 점의 쌍곡 볼록 껍질의 꼭짓점도 아니고, 네 점은 어떤 차례로도 볼록한 꼭짓점 열이 아닙니다.
:::

## 확인 질문

:::check[볼록한 꼭짓점 열에서 점 하나를 빼면 어떻게 되는가?]
$m \ge 4$이면 남은 $m - 1$개의 점은 본래 차례로 볼록한 꼭짓점 열입니다. 첨자를 돌려 빼는 점이 $P_m$이 되게 하고 (6)의 (ii)를 $j = m - 1$에 쓰면 됩니다. $m = 3$이면 두 점만 남으므로 볼록한 꼭짓점 열이 아닙니다.
:::

:::check[꼭짓점이 $m$개인 쌍곡 볼록 다각형의 대각선은 모두 몇 개인가?]
서로 다른 두 꼭짓점의 쌍은 $\tfrac{1}{2}m(m - 1)$개이고, 그 가운데 이웃한 것이 $m$개입니다. 나머지 $\tfrac{1}{2}m(m - 3)$개가 대각선입니다. $m = 3$이면 $0$, $m = 4$이면 $2$, $m = 5$이면 $5$입니다.
:::

:::check[닫힌 쌍곡 반평면 유한 개의 교집합이고 내부가 공집합이 아니면 쌍곡 볼록 다각형인가?]
그렇지 않을 수 있습니다. 닫힌 쌍곡 반평면 하나는 콤팩트가 아니므로 (1)에 의해 쌍곡 볼록 다각형이 아닙니다. 두 닫힌 쌍곡 반평면 $\operatorname{Re} z \ge 0$과 $|z| \ge 1$의 교집합도 $ti$($t \ge 1$)를 모두 원소로 가지므로 콤팩트가 아닙니다.
:::

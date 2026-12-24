---
title: 거울 반평면 열과 반사 다각형
title_en: Mirror Half-Planes and Reflection Polygons
aliases: [반사 다각형, 콕세터 다각형, 쌍곡 콕세터 다각형, 거울 반평면, reflection polygon, Coxeter polygon, mirror half-planes]
kind: theorem
field: geometry
msc: ["51M10", "51F15", "20F55"]
level: undergrad
summary: "각이 모두 π 를 2 이상의 정수로 나눈 값인 쌍곡 볼록 다각형을 반사 다각형으로 정의한다. 콤팩트가 아닌 도형도 함께 다루려고, 둘씩 각 π/m 으로 만나거나 바깥이 서로소인 열린 반평면의 유한 열을 먼저 정의한다. 그런 반평면의 교집합에서는 한 점을 지나는 경계 직선이 많아야 둘이라는 것과, 반사 다각형의 각이 만족하는 부등식을 증명한다."
requires: [set-operations, order-properties-of-reals, finite-set, cosine-and-sine, definition-of-pi, inverse-cosine, unit-circle-parametrization, interior-and-closure, closed-set, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-circles-and-topology, isometries-of-the-half-plane, hyperbolic-reflection, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-triangle-from-sides-or-angles, sides-of-a-hyperbolic-line, hyperbolically-convex-set, perpendicular-to-a-hyperbolic-line, hyperbolic-polygon, angles-of-a-hyperbolic-polygon, area-of-hyperbolic-polygons, cayley-transform, two-hyperbolic-reflections]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.4.6 Coxeter polyhedra, p.93; 3.3.1 Triangles, Exercise 3.3.2, p.83, Exercise 3.3.3, p.84; 3.2.3 Polygons, Proposition 3.2.9, p.80"
    checked: original
    note: "출처는 여차원 2 인 면의 이면각이 모두 π 를 나누는 다면체를 'Coxeter polyhedron' 이라 부르고 이상 꼭짓점이 있는 것도 넣는다. 2차원에서 꼭짓점이 모두 상반평면의 점인 것이 이 항목의 반사 다각형이다. 이상 꼭짓점이 있거나 콤팩트가 아닌 것은 이 항목에서 거울 반평면 열로 다룬다. 이웃하지 않은 두 변의 직선에서 바깥이 서로소라는 것은 (4)가 증명한다. Exercise 3.3.2 는 π/2 이하의 세 각의 합이 π 보다 작으면 그 각을 갖는 쌍곡 삼각형이 있다는 연습문제이고 (6)의 존재가 이에 해당한다. Exercise 3.3.3 은 각이 0 인 이상 꼭짓점을 허락한 것이며, 예시 '콤팩트가 아닌 닫힌 방'이 각 π/2, π/3, 0 의 삼각형이다. (5)의 넓이는 Proposition 3.2.9 를 각이 π/kᵢ 인 다각형에 쓴 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.2 Coxeter polyhedron, p.18; 3.1 Polygons, Proposition 22, Exercise 23, p.15"
    checked: original
    note: "출처도 이면각이 π 를 나누는 다면체로 콕세터 다면체를 정의한다. 만나는 두 면마다 정수 하나를 두고 만나지 않는 두 면에는 두지 않는 것이 이 항목의 '만나는 쌍'과 '떨어진 쌍'에 해당한다. Proposition 22 는 0 이상 π/2 이하의 세 각마다 삼각형이 등거리사상을 빼고 하나라는 것을 그람 행렬의 부호로 증명한다. (6)은 세 각이 양수이고 삼각형이 쌍곡인 경우이다. Exercise 23 은 각의 합의 부등식을 만족하는 π/2 이하의 각들을 차례로 갖는 쌍곡 다각형이 있다는 연습문제이고, 예시 '각이 모두 직각인 오각형'이 그 경우이다."
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, p.3"
    checked: original
    note: "출처는 각이 π/n₁, π/n₂, π/n₃ 인 삼각형이 쌍곡 삼각형이려면 n₁, n₂, n₃ 의 역수의 합이 1 보다 작아야 한다는 것을 적는다. (6)은 그 역과, 그런 삼각형이 옮긴 것을 빼고 하나라는 것까지 진술한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 열린·닫힌 쌍곡 반평면과 경계 직선은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 쌍곡 볼록은 [[hyperbolically-convex-set|쌍곡 볼록집합]], 수선의 발은 [[perpendicular-to-a-hyperbolic-line|쌍곡 직선에 그은 수선]]의 것이다. 쌍곡 볼록 다각형과 그 $L_i$, $A_i$, 첨자의 약속, 쌍곡 삼각형의 영역은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], 다각형의 각은 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 것이다. 열린 쌍곡 반평면의 바깥과 두 반평면이 이루는 각은 [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 것이다. 내부와 폐포는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다.

**거울 반평면 열.** $k$가 자연수이고 $A_1, \dots, A_k$가 열린 쌍곡 반평면의 열이며 $L_i$가 $A_i$의 경계 직선이라 하자. 이 열이 **거울 반평면 열**이라는 것은, $A_1 \cap \dots \cap A_k \ne \emptyset$이고 $i \ne j$인 모든 $i$, $j \in \{1, \dots, k\}$에서 다음 둘 가운데 하나가 성립한다는 뜻이다.

- (**만나는 쌍**) $L_i$와 $L_j$는 서로 다르고 한 점에서 만나며, $A_i$와 $A_j$가 이루는 각이 $\pi/m_{i,j}$인 $2$ 이상의 정수 $m_{i,j}$가 있다.
- (**떨어진 쌍**) $A_i$의 바깥과 $A_j$의 바깥이 서로소이다.

떨어진 쌍에서는 $L_i$와 $L_j$가 만나지 않으므로 둘이 함께 성립하지 않고, $m_{i,j}$는 만나는 쌍에서 하나로 정해진다. $m_{i,j} = m_{j,i}$이다. $k = 1$이면 모든 열린 쌍곡 반평면이 거울 반평면 열 하나를 이룬다. 거울 반평면 열에 대하여
$$
\begin{aligned}
C &= A_1 \cap \dots \cap A_k, \\
\mathcal{P} &= (A_1 \cup L_1) \cap \dots \cap (A_k \cup L_k)
\end{aligned}
$$
를 차례로 그 **열린 방**(open chamber), **닫힌 방**(closed chamber)이라 한다. $\mathcal{P}$는 콤팩트가 아니어도 된다.

**반사 다각형.** 모든 각이 저마다 어떤 $2$ 이상의 정수 $k_i$에 대한 $\pi/k_i$인 쌍곡 볼록 다각형을 **반사 다각형**(reflection polygon)이라 한다. 책에서는 콕세터 다각형이라 부른다.

다음이 성립한다. (1)–(3)과 (7)에서 $A_1, \dots, A_k$는 거울 반평면 열이고 $L_i$, $m_{i,j}$, $C$, $\mathcal{P}$는 위와 같다.

1. (**열린 방과 닫힌 방**) $\mathcal{P}$는 $\mathfrak{H}$에서 닫힌집합이고 쌍곡 볼록이다. $C$는 $\mathcal{P}$의 내부이고 $\mathcal{P}$는 $C$의 폐포이다. $\mathcal{P}$의 점 $x$가 $C$에 들지 않는 것은 정확히 $x \in L_i$인 $i$가 있을 때이다.
2. (**수선의 발**) $c \in C$이고 $q$가 $c$에서 $L_i$에 그은 수선의 발이면, $j \ne i$인 모든 $j$에서 $q \in A_j$이다. 따라서 $\mathcal{P} \cap L_i$에는 $i$가 아닌 어떤 $j$의 $L_j$에도 들지 않는 점이 무한히 많다.
3. (**한 점에는 많아야 둘**) $\mathfrak{H}$의 점 $x$마다 $x \in L_i$인 $i$는 많아야 둘이다.
4. (**반사 다각형의 반평면**) $\mathcal{Q}$가 $P_1, \dots, P_m$을 꼭짓점으로 하는 반사 다각형이고 $P_i$의 각이 $\pi/k_i$이면, 쌍곡 볼록 다각형의 $A_1, \dots, A_m$은 거울 반평면 열이고 그 닫힌 방은 $\mathcal{Q}$, 열린 방은 $\mathcal{Q}$의 내부이다. 모든 $i$에서 $i - 1$과 $i$는 만나는 쌍이고, 두 직선이 만나는 점은 $P_i$이며 $m_{i-1,i} = k_i$이다. $i \ne j$이고 $i$와 $j$가 이웃하지 않으면 떨어진 쌍이다.
5. (**각의 부등식과 넓이**) (4)에서
   $$
   \frac{1}{k_1} + \dots + \frac{1}{k_m} < m - 2
   $$
   이고 $\mathcal{Q}$의 쌍곡 넓이는
   $$
   \Bigl(m - 2 - \frac{1}{k_1} - \dots - \frac{1}{k_m}\Bigr)\pi
   $$
   이다. $m = 3$이면 부등식은 $\tfrac{1}{k_1} + \tfrac{1}{k_2} + \tfrac{1}{k_3} < 1$이다. $m = 4$이면 부등식은 $k_i$가 모두 $2$이지는 않다는 것과 같다. $m \ge 5$이면 $2$ 이상의 정수 $k_1, \dots, k_m$은 모두 이 부등식을 만족한다.
6. (**반사 삼각형**) $p$, $q$, $r$가 $2$ 이상의 정수라 하자. 꼭짓점의 각이 차례로 $\pi/p$, $\pi/q$, $\pi/r$인 쌍곡 삼각형이 있는 것은 정확히
   $$
   \frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1
   $$
   일 때이다. 그런 쌍곡 삼각형의 영역은 반사 다각형이다. $P_1P_2P_3$과 $P_1'P_2'P_3'$이 그런 두 쌍곡 삼각형이면 $f(P_i) = P_i'$($i = 1, 2, 3$)인 쌍곡 등거리사상 $f$가 정확히 하나 있고, $f$는 앞의 영역을 뒤의 영역으로 보낸다.
7. (**옮기기**) $f \in \operatorname{Isom}(\mathfrak{H})$이면 $f(A_1), \dots, f(A_k)$는 거울 반평면 열이다. 경계 직선은 $f(L_i)$, 열린 방은 $f(C)$, 닫힌 방은 $f(\mathcal{P})$이고, 만나는 쌍과 떨어진 쌍, $m_{i,j}$는 그대로이며, $\operatorname{Ref}_{f(L_i)} = f \circ \operatorname{Ref}_{L_i} \circ f^{-1}$이다.

(5)는 $m \ge 4$일 때 부등식을 만족하는 $k_1, \dots, k_m$마다 반사 다각형이 있다고 말하지 않는다.
:::

:::english
Hyperbolic lines, the hyperbolic reflection $\operatorname{Ref}_L$, open and closed hyperbolic half-planes with their boundary lines, hyperbolic convexity, and the foot of a perpendicular are those of their entries. Convex hyperbolic polygons with their $L_i$, $A_i$ and index convention, the region of a hyperbolic triangle, and the angles of a polygon are those of the entries on convex hyperbolic polygons and their angles. The outside of an open hyperbolic half-plane and the angle formed by two half-planes are those of the entry on the group generated by two hyperbolic reflections. Interior and closure are taken in $\mathfrak{H}$.

**Lists of mirror half-planes.** Let $k$ be a natural number, let $A_1, \dots, A_k$ be a list of open hyperbolic half-planes, and let $L_i$ be the boundary line of $A_i$. The list is a **list of mirror half-planes** if $A_1 \cap \dots \cap A_k \ne \emptyset$ and, for all $i \ne j$ in $\{1, \dots, k\}$, one of the following two holds.

- (**Meeting pair**) $L_i$ and $L_j$ are distinct and meet at a point, and there is an integer $m_{i,j} \ge 2$ such that the angle formed by $A_i$ and $A_j$ is $\pi/m_{i,j}$.
- (**Separated pair**) The outside of $A_i$ and the outside of $A_j$ are disjoint.

For a separated pair $L_i$ and $L_j$ do not meet, so the two do not hold together, and $m_{i,j}$ is uniquely determined for a meeting pair. We have $m_{i,j} = m_{j,i}$. If $k = 1$, every open hyperbolic half-plane by itself is a list of mirror half-planes. For a list of mirror half-planes, the sets
$$
\begin{aligned}
C &= A_1 \cap \dots \cap A_k, \\
\mathcal{P} &= (A_1 \cup L_1) \cap \dots \cap (A_k \cup L_k)
\end{aligned}
$$
are called its **open chamber** and its **closed chamber**, respectively. The set $\mathcal{P}$ need not be compact.

**Reflection polygons.** A convex hyperbolic polygon each of whose angles is $\pi/k_i$ for some integer $k_i \ge 2$ is called a **reflection polygon**. Books call it a Coxeter polygon.

The following hold. In (1)–(3) and (7), $A_1, \dots, A_k$ is a list of mirror half-planes, and $L_i$, $m_{i,j}$, $C$, $\mathcal{P}$ are as above.

1. (**The open and the closed chamber**) $\mathcal{P}$ is closed in $\mathfrak{H}$ and hyperbolically convex. $C$ is the interior of $\mathcal{P}$, and $\mathcal{P}$ is the closure of $C$. A point $x$ of $\mathcal{P}$ fails to lie in $C$ if and only if $x \in L_i$ for some $i$.
2. (**Feet of perpendiculars**) If $c \in C$ and $q$ is the foot of the perpendicular from $c$ to $L_i$, then $q \in A_j$ for every $j \ne i$. Hence $\mathcal{P} \cap L_i$ contains infinitely many points that lie on no $L_j$ with $j \ne i$.
3. (**At most two at a point**) For each point $x$ of $\mathfrak{H}$ there are at most two $i$ with $x \in L_i$.
4. (**The half-planes of a reflection polygon**) If $\mathcal{Q}$ is a reflection polygon with vertices $P_1, \dots, P_m$ and the angle at $P_i$ is $\pi/k_i$, then the half-planes $A_1, \dots, A_m$ of the convex hyperbolic polygon form a list of mirror half-planes whose closed chamber is $\mathcal{Q}$ and whose open chamber is the interior of $\mathcal{Q}$. For every $i$, $i - 1$ and $i$ are a meeting pair, the two lines meet at $P_i$, and $m_{i-1,i} = k_i$. If $i \ne j$ and $i$ and $j$ are not adjacent, they are a separated pair.
5. (**The inequality for the angles, and the area**) In (4) we have
   $$
   \frac{1}{k_1} + \dots + \frac{1}{k_m} < m - 2,
   $$
   and the hyperbolic area of $\mathcal{Q}$ is
   $$
   \Bigl(m - 2 - \frac{1}{k_1} - \dots - \frac{1}{k_m}\Bigr)\pi.
   $$
   If $m = 3$, the inequality is $\tfrac{1}{k_1} + \tfrac{1}{k_2} + \tfrac{1}{k_3} < 1$. If $m = 4$, the inequality is equivalent to the $k_i$ not all being $2$. If $m \ge 5$, all integers $k_1, \dots, k_m \ge 2$ satisfy this inequality.
6. (**Reflection triangles**) Let $p$, $q$, $r$ be integers with $p, q, r \ge 2$. There is a hyperbolic triangle whose angles at its vertices are $\pi/p$, $\pi/q$, $\pi/r$ in this order if and only if
   $$
   \frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1.
   $$
   The region of such a hyperbolic triangle is a reflection polygon. If $P_1P_2P_3$ and $P_1'P_2'P_3'$ are two such hyperbolic triangles, there is exactly one hyperbolic isometry $f$ with $f(P_i) = P_i'$ ($i = 1, 2, 3$), and $f$ takes the former region to the latter.
7. (**Moving**) If $f \in \operatorname{Isom}(\mathfrak{H})$, then $f(A_1), \dots, f(A_k)$ is a list of mirror half-planes. Its boundary lines are $f(L_i)$, its open chamber is $f(C)$ and its closed chamber is $f(\mathcal{P})$; the meeting pairs, the separated pairs and the $m_{i,j}$ are unchanged, and $\operatorname{Ref}_{f(L_i)} = f \circ \operatorname{Ref}_{L_i} \circ f^{-1}$.

For $m \ge 4$, (5) does not say that there is a reflection polygon for every $k_1, \dots, k_m$ satisfying the inequality.
:::

## 직관

벽이 모두 거울인 방을 생각합시다. 벽 두 장이 모서리에서 각 $\pi/m$으로 만나면, 모서리 둘레의 거울상이 방의 사본 $2m$개로 꼭 맞게 닫힙니다. 각이 그런 꼴이 아니면 거울상끼리 겹칩니다. 그래서 모든 모서리에서 각이 $\pi$를 정수로 나눈 값인 방만 다룹니다. 다각형 모양의 방에서는 각이 모두 $\pi/2$를 넘지 않으므로, 이웃하지 않은 벽들은 저 멀리까지 늘여도 만나지 않습니다.

$\mathcal{P}$가 다각형이 아니어도 뒤의 논법은 그대로 통합니다. 필요한 것은 벽 두 장마다의 자리 관계뿐이기 때문입니다. 벽이 한 장이거나, 방이 위로 끝없이 뻗어 있어도 됩니다. 그래서 정의를 반평면의 열에 대하여 적었습니다.

(3)은 모서리 하나에 벽이 세 장 모이지 않는다는 말입니다. 방 안의 한 점에서 벽마다 수선을 내리면 발이 모두 방의 벽 위에 떨어집니다. 벽 세 장이 한 점에 모인다면 가운데 벽은 많아야 그 점에서만 방에 닿고, 그 벽에 내린 수선의 발은 방의 벽 위에 떨어질 수 없습니다.

유클리드 평면에서 직사각형은 각이 모두 $\pi/2$이지만, 쌍곡에서는 그런 사각형이 없습니다. 대신 각이 모두 $\pi/2$인 오각형이 있습니다. (5)의 부등식이 이 차이를 말합니다.

## 증명

:::idea
(2)가 중심이다. 두 직선이 $\pi/2$ 이하의 각으로 만나면 방 안의 점에서 본 각이 예각이므로, 수선의 발이 만나는 점에서 방 쪽으로 난 반직선에 떨어진다. (3)은 한 점에 세 직선이 모였을 때 방의 점과 그 점을 잇는 직선의 두 쪽에 세 발을 나누어 넣어 모순을 얻는다.
:::

:::hint
(3)에서 $x \in L_1 \cap L_2 \cap L_3$이고 $c \in C$라 하자. $x$에서 $c$를 향한 방향을 기준으로 세 발의 방향을 재면 두 개는 같은 쪽에 있다.
:::

:::proof
$\overline{A_i} = A_i \cup L_i$로 쓴다. 이것은 $A_i$의 폐포이고 $A_i$는 $\overline{A_i}$의 내부이다([[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (2)). "두 반사 (2)"는 [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 번호이다. 이루는 각의 정의는 두 반평면에 대하여 대칭이므로 $m_{i,j} = m_{j,i}$이다.

**1의 증명.** $\mathcal{P}$는 닫힌집합의 교집합이므로 닫힌집합이고([[closed-set]]의 (2)), 닫힌 쌍곡 반평면의 교집합이므로 쌍곡 볼록이다([[hyperbolically-convex-set|쌍곡 볼록집합]]의 (3)의 (i)). $C$는 유한 개의 열린집합의 교집합이므로 $\mathcal{P}$에 포함되는 열린집합이다. $\mathcal{P}$의 내부는 모든 $i$에서 $\overline{A_i}$의 내부 $A_i$에 포함되므로 $C$에 포함된다. 따라서 $C$는 $\mathcal{P}$의 내부이다. $C \ne \emptyset$이므로 쌍곡 볼록집합의 (5)의 (iii)에 의해 $\mathcal{P}$는 $C$의 폐포이다. 마지막 문장은 $A_i = \overline{A_i} - L_i$에서 나온다.

**2의 증명.** $j \ne i$라 하자. 떨어진 쌍이면 $L_i$는 $A_i$의 바깥에 포함되고, 이것은 $A_j$의 바깥과 서로소이므로 $L_i \subseteq A_j$이다. 따라서 $q \in A_j$이다.

만나는 쌍이라 하고 만나는 점을 $P$, 이루는 각을 $\alpha = \pi/m_{i,j}$라 하자. $\alpha \le \pi/2$이다. $R = L_i \cap \overline{A_j}$는 $P$에서 시작하는 쌍곡 반직선이고, $c \in A_i \cap A_j$이므로 두 반사 (2)를 순서대로 $A_i$, $A_j$에 쓰면 $R$의 방향 $\zeta$와 $0 < \theta < \alpha$인 $\theta$에 대하여 $\operatorname{aim}_P(c)$는 $\zeta\exp(i\theta)$이거나 $\zeta\exp(-i\theta)$이다(괄호 안의 $i$는 허수단위이다). [[hyperbolic-angle|쌍곡 각]]의 정의에 의해 $R$의 $P$가 아닌 점 $S$를 잡으면 $\angle_P(c, S) = \arccos(\cos\theta) = \theta < \pi/2$이다. $c \notin L_i$이므로 [[perpendicular-to-a-hyperbolic-line|쌍곡 직선에 그은 수선]]의 (6)에 의해 $q \ne P$이고 $q \in R \subseteq \overline{A_j}$이다. $L_i \cap L_j = \{P\}$이므로 $q \notin L_j$이고, $q \in A_j$이다.

$j \ne i$인 $A_j$의 교집합($k = 1$이면 $\mathfrak{H}$)을 $O$라 하면 $O$는 $q$를 원소로 갖는 열린집합이다. 거리가 $q$에서 충분히 가까운 점은 모두 $O$에 들고, $L_i$에는 $q$에서의 쌍곡 거리가 주어진 양의 실수인 점이 있으므로([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (4)) $L_i \cap O$는 무한집합이다. $L_i \cap O \subseteq \mathcal{P} \cap L_i$이고, $L_i \cap O$의 점은 $j \ne i$인 $L_j$에 들지 않는다.

**3의 증명.** 서로 다른 세 첨자의 경계 직선이 $x$를 지난다고 하고, 번호를 바꾸어 그것을 $L_1$, $L_2$, $L_3$이라 하자. $c \in C$를 하나 잡고 $c$에서 $L_j$에 그은 수선의 발을 $q_j$라 하자($j = 1, 2, 3$). $c$는 어느 $L_j$에도 들지 않으므로 $c \ne x$이다. $l \ne j$이면 (2)에 의해 $q_j \in A_l$이고 $x \in L_l$이므로 $q_j \ne x$이다. 쌍곡 직선에 그은 수선의 (6)에서 $Q = x$, $R = q_j$로 두면 $\angle_x(c, q_j) < \pi/2$이다. $c \notin L_j$이므로 이 각은 $0$이 아니다.

$\zeta = \operatorname{aim}_x(c)$라 하자. $-\pi/2 < \theta_j < \pi/2$이고 $\theta_j \ne 0$인 실수 $\theta_j$가 있어 $\operatorname{aim}_x(q_j) = \zeta\exp(i\theta_j)$이다(괄호 안의 $i$는 허수단위이다). $\theta_1$, $\theta_2$, $\theta_3$ 가운데 둘은 부호가 같다. 번호를 바꾸어 $\theta_1$과 $\theta_2$의 부호가 같고 $|\theta_1| \le |\theta_2|$라 해도 된다. 쌍곡 직선의 두 쪽의 (4)에 의해 $L_1$의 두 쪽은 $\operatorname{Im}(\overline{\operatorname{aim}_x(q_1)}\operatorname{Cay}_x(z))$의 부호로 나뉜다. $z = c$에서 그 부호는 $\sin(-\theta_1)$의 부호이고, $z = q_2$에서는 $\sin(\theta_2 - \theta_1)$의 부호이다. $0 \le |\theta_2 - \theta_1| < \pi/2$이고 $\theta_2 - \theta_1$은 $0$이거나 $\theta_1$과 부호가 같으므로, $q_2$는 $L_1$의 점이거나 $c$와 다른 쪽에 있다. 그런데 $c \in A_1$이고 (2)에 의해 $q_2 \in A_1$이다. 모순이다.

**4의 증명.** $\mathcal{Q}$가 닫힌 쌍곡 반평면 $\overline{A_1}, \dots, \overline{A_m}$의 교집합이라는 것은 정의이고, $A_1 \cap \dots \cap A_m$이 $\mathcal{Q}$의 내부이고 공집합이 아니라는 것은 [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (2)이다. $L_{i-1}$은 $P_{i-1}$과 $P_i$를, $L_i$는 $P_i$와 $P_{i+1}$을 지나고 $L_{i-1} \ne L_i$이므로(그 항목의 (3)의 (ii)) 두 직선은 $P_i$에서만 만난다. $P_{i-1} \in \mathcal{Q} \subseteq \overline{A_i}$이므로 쌍곡 반직선 $L_{i-1} \cap \overline{A_i}$는 $P_i$에서 $P_{i-1}$을 향한 것이고, 마찬가지로 $L_i \cap \overline{A_{i-1}}$은 $P_i$에서 $P_{i+1}$을 향한 것이다. 따라서 $A_{i-1}$과 $A_i$가 이루는 각은 $\angle_{P_i}(P_{i-1}, P_{i+1}) = \pi/k_i$이다. $i$와 $j$가 이웃하지 않으면 모든 각이 $\pi/2$ 이하이므로 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (5)의 (ii)에 의해 $A_i$의 바깥과 $A_j$의 바깥은 서로소이다. 서로 다른 두 첨자는 이웃하거나 이웃하지 않으므로 거울 반평면 열이다.

**5의 증명.** 부등식은 쌍곡 볼록 다각형의 각의 (4)의 (i)을 $\pi$로 나눈 것이고, 넓이는 [[area-of-hyperbolic-polygons|쌍곡 다각형의 넓이]]의 (4)의 (iii)이다. $k_i \ge 2$이므로 왼쪽은 $m/2$ 이하이고, 등호는 모든 $k_i$가 $2$일 때뿐이다. $m = 4$이면 $m/2 = m - 2$이므로 부등식은 $k_i$가 모두 $2$이지는 않다는 것과 같다. $m \ge 5$이면 $m/2 < m - 2$이므로 부등식은 언제나 성립한다.

**6의 증명.** 첫 문장은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (3)이다. 쌍곡 삼각형의 세 꼭짓점은 볼록한 꼭짓점 열이고 그 영역의 각은 삼각형의 세 각이므로(쌍곡 볼록 다각형의 (5), 쌍곡 볼록 다각형의 각의 (1)) 영역은 반사 다각형이다. 두 삼각형의 세 각이 차례로 같으면 앞의 항목의 (1)에 의해 두 삼각형은 합동이고 $f$는 하나이다. 쌍곡 볼록 다각형의 (8)에 의해 $f$는 영역을 영역으로 보낸다.

**7의 증명.** $f$는 $L_i$의 쪽을 $f(L_i)$의 쪽으로 보내므로(쌍곡 직선의 두 쪽의 (6)의 (i)) $f(A_i)$는 경계 직선이 $f(L_i)$인 열린 쌍곡 반평면이고, $f$는 전단사이므로 교집합과 바깥을 교집합과 바깥으로 보낸다. $L_i \cap \overline{A_j}$의 상은 $f(L_i) \cap f(\overline{A_j})$이고, $f$는 쌍곡 각을 보존하므로(쌍곡 각의 (3). [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1), (2)에 의해 모든 쌍곡 등거리사상은 그 항목의 $f$의 꼴이다) 이루는 각이 그대로이다. 마지막 등식은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (3)이다.
:::

## 예시와 반례

:::example[콤팩트가 아닌 닫힌 방]
$A_1 = \{\operatorname{Re} z > 0\}$, $A_2 = \{\operatorname{Re} z < \tfrac{1}{2}\}$, $A_3 = \{|z| > 1\}$이라 합시다. $L_1$과 $L_3$은 $i$에서 각 $\pi/2$로, $L_2$와 $L_3$은 $\exp(\pi i/3)$에서 각 $\pi/3$으로 만나고, $A_1$과 $A_2$의 바깥은 서로소입니다. 따라서 $m_{1,3} = 2$, $m_{2,3} = 3$이고 $1$과 $2$는 떨어진 쌍입니다. 점 $\tfrac{1}{4} + 2i$가 열린 방에 들므로 거울 반평면 열입니다. 닫힌 방은 위로 끝없이 뻗어 있어 콤팩트가 아닙니다.
:::

:::example[각이 모두 직각인 오각형]
(5)에서 $m = 5$이고 $k_i$가 모두 $2$이면 넓이는 $(3 - \tfrac{5}{2})\pi = \tfrac{\pi}{2}$입니다. 쌍곡 다각형의 넓이의 (5)의 (i)에 의해 각이 모두 $\pi/2$이고 변의 길이가 모두 같은 쌍곡 볼록 오각형이 있고, 이것은 반사 다각형입니다. 다섯 변의 직선 가운데 이웃한 다섯 쌍은 직각으로 만나고 나머지 다섯 쌍은 만나지 않습니다.
:::

:::counterexample[세 직선이 한 점에서 만날 때]
$L_1$, $L_2$, $L_3$이 $P$를 지나고, $P$에서 본 방향의 각 $\theta$로 적어 $A_1$이 $0 < \theta < \pi$, $A_2$가 $-\tfrac{\pi}{2} < \theta < \tfrac{\pi}{2}$, $A_3$이 $-\tfrac{\pi}{4} < \theta < \tfrac{3\pi}{4}$인 점의 집합이라 합시다. $A_1$과 $A_2$가 이루는 각은 $\pi/2$이고 교집합은 $0 < \theta < \tfrac{\pi}{2}$입니다. $A_1$과 $A_3$이 이루는 각은 $\tfrac{3\pi}{4}$이므로 이 열은 거울 반평면 열이 아닙니다. 교집합은 공집합이 아니고 $A_3$은 교집합을 바꾸지 않습니다. (3)은 거울 반평면 열에는 이런 군더더기 직선이 끼어들 수 없다는 말이기도 합니다.
:::

## 확인 질문

:::check[(2)에서 각이 $\pi/2$ 이하라는 것은 어디에 쓰이는가?]
$\angle_P(c, S) < \pi/2$를 얻는 데 쓰입니다. $A_i$와 $A_j$가 이루는 각이 $\tfrac{2\pi}{3}$이면 $c$를 $R$와의 각이 $\tfrac{\pi}{2}$보다 큰 자리에 잡을 수 있고, 그때 수선의 발은 $P$에서 $R$의 반대쪽으로 난 반직선에 떨어져 $A_j$에 들지 않습니다.
:::

:::check[$k_1 = 2$, $k_2 = 3$인 반사 삼각형에서 가능한 $k_3$은 무엇인가?]
(5)의 부등식은 $\tfrac{1}{k_3} < 1 - \tfrac{1}{2} - \tfrac{1}{3} = \tfrac{1}{6}$이므로 $k_3 \ge 7$입니다. (6)에 의해 $7$ 이상의 정수는 모두 가능합니다. 넓이는 $(\tfrac{1}{6} - \tfrac{1}{k_3})\pi$이고, $k_3 = 7$일 때 $\tfrac{\pi}{42}$입니다.
:::

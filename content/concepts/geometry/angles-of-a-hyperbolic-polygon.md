---
title: 쌍곡 볼록 다각형의 각
title_en: Angles of a Convex Hyperbolic Polygon
aliases: [다각형의 각의 결손, 각이 π/2 이하인 쌍곡 다각형, interior angles of a hyperbolic polygon, angular defect of a polygon, non-obtuse hyperbolic polygon]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 볼록 다각형의 꼭짓점의 각을 정의하고, 꼭짓점이 m개이면 각의 합이 언제나 (m − 2)π 보다 작음을 증명한다. 꼭짓점에서 본 다각형은 두 변의 방향 사이에 들고, 대각선은 각을 나누며, 각의 결손은 자른 조각의 결손의 합이다. 모든 각이 π/2 이하이면 이웃하지 않은 두 변의 직선은 만나지 않고, 두 직선의 다각형 바깥쪽 반평면은 서로소이다."
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, complex-number, complex-conjugate, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, unit-circle-parametrization, cayley-transform, connected-space, interior-and-closure, isometries-of-the-half-plane, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-right-triangle, angle-sum-of-a-hyperbolic-triangle, sides-of-a-hyperbolic-line, klein-model, hyperbolically-convex-set, hyperbolic-polygon]
proof: full
sources:
  - ref: martelli-coxeter-polyhedra
    loc: "2.1 Definition, Theorem 12, p.10–11; Figure 4, p.10"
    checked: original
    note: "Theorem 12 는 이면각이 모두 π/2 이하인 다면체에서 두 facet 이 만나는 것과 그것을 품는 초평면이 만나는 것이 같다는 정리이다. 출처는 차원과 facet 의 개수에 대한 귀납으로 증명하고, 평면에서는 같은 변에 이웃한 두 변의 직선이 그 변 너머에서 만나면 각의 합이 π 보다 큰 삼각형이 생긴다는 논법을 쓴다. (5)의 (i)이 평면에서 이 정리의 내용이고, 이 항목은 이웃하지 않은 아무 두 변에 곧바로 삼각형 하나를 만든다. 출처의 다면체는 이상적인 꼭짓점도 허락한다. 증명 뒤의 문단은 만나지 않는 두 면의 폐포가 이상점에서 만날 수 있고 그래도 만나지 않는 것으로 본다고 적는다."
  - ref: martelli-geometric-topology
    loc: "3.2.3 Polygons, Proposition 3.2.9, p.80; 그 뒤의 문단, p.81"
    checked: original
    note: "출처는 다각형의 넓이가 (n − 2)π 에서 각의 합을 뺀 것이라고 진술하고, 삼각형으로 나누어 증명한다. 그 뒤의 문단은 각의 합이 변의 개수가 같은 유클리드 다각형의 것보다 작고 그 차가 넓이라고 적는다. (4)의 (i)이 앞 반의 내용이다. 이 항목은 넓이를 쓰지 않고 삼각형의 각의 결손을 더한다."
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, C The defect, 11.12 Classroom exercise, p.87; 12 Hyperbolic plane, D Axioms, 12.21 Exercise, p.101; 13 Geometry of the h-plane, A The angle of parallelism, 13.1 Exercise, p.103; D Hyperbolic triangles, 13.10 Theorem, p.107–108"
    checked: original
    note: "13.10 은 비퇴화 쌍곡 삼각형의 결손이 양수라는 정리, 11.12 는 삼각형을 한 꼭짓점에서 나누면 결손이 더해진다는 문제이고, (4)의 (i)과 (ii)가 다각형에서 같은 말이다. 13.1 은 세 각이 직각인 사각형의 나머지 각을 평행각과 견주는 문제로, 그런 사각형의 넷째 각은 (4)의 (iii)에 의해 직각보다 작다. 12.21 의 (c)는 차례로 수직인 네 직선 가운데 처음과 마지막이 만나지 않는 그림을 그리라는 문제이다. 각이 모두 직각인 오각형의 이어진 네 변의 직선이 (5)의 (i)에 의해 그런 네 직선이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
볼록한 꼭짓점 열, 첨자의 약속과 이웃한 첨자, $L_i$, $A_i$, $\overline{A_i}$, $A_i^{-}$, 쌍곡 볼록 다각형과 그 꼭짓점·변·대각선은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], 쌍곡 각 $\angle_P(Q, R)$와 방향 $\operatorname{aim}_P$는 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형과 그 각은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 삼각형의 각의 결손은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 것이다. $P_1, \dots, P_m$($m \ge 3$)은 볼록한 꼭짓점 열이고 $\mathcal{P}$는 이 열을 꼭짓점으로 하는 쌍곡 볼록 다각형이다. 첨자는 법 $m$으로 읽는다.

**다각형의 각.** 각 $i$에 대하여
$$
\alpha_i = \angle_{P_i}(P_{i-1}, P_{i+1})
$$
을 $\mathcal{P}$의 꼭짓점 $P_i$의 **각**이라 하고, 실수
$$
(m - 2)\pi - (\alpha_1 + \alpha_2 + \dots + \alpha_m)
$$
을 $\mathcal{P}$의 **각의 결손**이라 한다.

다음이 성립한다.

1. (**집합이 정하는 각**) $0 < \alpha_i < \pi$이다. 꼭짓점의 각과 각의 결손은 집합 $\mathcal{P}$만으로 정해지고, 볼록한 꼭짓점 열을 어떻게 잡아도 같다. $m = 3$이면 $\alpha_1$, $\alpha_2$, $\alpha_3$은 쌍곡 삼각형 $P_1P_2P_3$의 세 각이고, 두 가지 각의 결손은 같다. $f$가 쌍곡 등거리사상이면 $f(\mathcal{P})$의 꼭짓점 $f(P_i)$의 각은 $\alpha_i$이다.
2. (**꼭짓점에서 본 모양**) $\zeta = \operatorname{aim}_{P_i}(P_{i+1})$이라 하자. $1$과 $-1$ 가운데 정확히 하나의 $\varepsilon$에 대하여
   $$
   \begin{aligned}
   &\operatorname{aim}_{P_i}(P_{i-1}) \\
   &\quad = \zeta(\cos\alpha_i + i\varepsilon\sin\alpha_i)
   \end{aligned}
   $$
   이다(괄호 안의 $i$는 허수단위이다). 이 $\varepsilon$에 대하여, $P_i$와 다른 $z \in \mathfrak{H}$가 $\overline{A_{i-1}} \cap \overline{A_i}$에 드는 것은 정확히, $0 \le \theta \le \alpha_i$이고
   $$
   \begin{aligned}
   &\operatorname{aim}_{P_i}(z) \\
   &\quad = \zeta(\cos\theta + i\varepsilon\sin\theta)
   \end{aligned}
   $$
   인 실수 $\theta$가 있을 때이다. 이때 $\theta = \angle_{P_i}(z, P_{i+1})$이고 $\alpha_i - \theta = \angle_{P_i}(P_{i-1}, z)$이다.
3. (**각을 나누기**)
   - (i) $z$가 $P_i$와 다르고 $\overline{A_{i-1}} \cap \overline{A_i}$에 들면
     $$
     \begin{aligned}
     &\angle_{P_i}(P_{i-1}, z) \\
     &\quad + \angle_{P_i}(z, P_{i+1}) = \alpha_i
     \end{aligned}
     $$
     이다. 특히 $\mathcal{P}$의 $P_i$가 아닌 모든 점 $z$에서 그렇고, 두 각은 저마다 $\alpha_i$ 이하이다.
   - (ii) $m \ge 4$이고 $2 < j < m$이면
     $$
     \begin{aligned}
     &\angle_{P_1}(P_m, P_j) \\
     &\quad + \angle_{P_1}(P_j, P_2) = \alpha_1, \\
     &\angle_{P_j}(P_{j-1}, P_1) \\
     &\quad + \angle_{P_j}(P_1, P_{j+1}) = \alpha_j
     \end{aligned}
     $$
     이다.
   - (iii) $2 \le k \le m - 1$인 $k$마다 둔 $\angle_{P_1}(P_k, P_{k+1})$을 모두 더하면 $\alpha_1$이다.
4. (**각의 합과 결손**)
   - (i) $\alpha_1 + \dots + \alpha_m < (m - 2)\pi$이다. 곧 각의 결손은 양수이다.
   - (ii) $\mathcal{P}$를 대각선 $[P_1, P_j]_{\mathfrak{H}}$로 자른 두 다각형([[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (6))의 각의 결손을 더하면 $\mathcal{P}$의 각의 결손이다. $2 \le k \le m - 1$마다 둔 쌍곡 삼각형 $P_1P_kP_{k+1}$의 각의 결손을 모두 더해도 $\mathcal{P}$의 각의 결손이다.
   - (iii) $\alpha_i < \dfrac{(m - 2)\pi}{m}$인 $i$가 있다. 특히 $m = 4$이면 네 각이 모두 $\pi/2$ 이상일 수 없다.
5. (**각이 모두 $\pi/2$ 이하일 때**) 모든 $i$에서 $\alpha_i \le \pi/2$라 하자. $i \ne j$이고 $i$와 $j$가 이웃하지 않으면 다음이 성립한다.
   - (i) $L_i$와 $L_j$는 만나지 않는다.
   - (ii) $L_i \cup A_i^{-} \subseteq A_j$이고 $L_j \cup A_j^{-} \subseteq A_i$이다. 특히 다각형의 바깥쪽에 있는 두 닫힌 쌍곡 반평면 $L_i \cup A_i^{-}$과 $L_j \cup A_j^{-}$은 서로소이다.

   $m = 3$이면 이런 $i$, $j$는 없다. $L_i$와 $L_j$가 이상점을 함께 갖는지에 대해서는 말하지 않는다.
:::

:::english
Convex vertex sequences, the convention on indices and adjacent indices, $L_i$, $A_i$, $\overline{A_i}$, $A_i^{-}$, and convex hyperbolic polygons with their vertices, sides, and diagonals are those of the entry on convex hyperbolic polygons. The hyperbolic angle $\angle_P(Q, R)$ and the direction $\operatorname{aim}_P$, hyperbolic triangles and their angles, and the angular defect of a triangle are those of their entries. $P_1, \dots, P_m$ ($m \ge 3$) is a convex vertex sequence and $\mathcal{P}$ is the convex hyperbolic polygon with this vertex sequence. Indices are read modulo $m$.

**Angles of a polygon.** For each $i$,
$$
\alpha_i = \angle_{P_i}(P_{i-1}, P_{i+1})
$$
is the **angle** of $\mathcal{P}$ at the vertex $P_i$, and the real number
$$
(m - 2)\pi - (\alpha_1 + \alpha_2 + \dots + \alpha_m)
$$
is the **angular defect** of $\mathcal{P}$.

The following hold.

1. (**Angles determined by the set**) We have $0 < \alpha_i < \pi$. The angles at the vertices and the angular defect are determined by the set $\mathcal{P}$ alone and are the same for every choice of convex vertex sequence. If $m = 3$, then $\alpha_1$, $\alpha_2$, $\alpha_3$ are the three angles of the hyperbolic triangle $P_1P_2P_3$, and the two notions of angular defect agree. If $f$ is a hyperbolic isometry, the angle of $f(\mathcal{P})$ at $f(P_i)$ is $\alpha_i$.
2. (**The view from a vertex**) Let $\zeta = \operatorname{aim}_{P_i}(P_{i+1})$. For exactly one $\varepsilon$ among $1$ and $-1$,
   $$
   \begin{aligned}
   &\operatorname{aim}_{P_i}(P_{i-1}) \\
   &\quad = \zeta(\cos\alpha_i + i\varepsilon\sin\alpha_i)
   \end{aligned}
   $$
   (the $i$ inside the parentheses is the imaginary unit). With this $\varepsilon$, a point $z \in \mathfrak{H}$ other than $P_i$ lies in $\overline{A_{i-1}} \cap \overline{A_i}$ if and only if there is a real $\theta$ with $0 \le \theta \le \alpha_i$ and
   $$
   \begin{aligned}
   &\operatorname{aim}_{P_i}(z) \\
   &\quad = \zeta(\cos\theta + i\varepsilon\sin\theta).
   \end{aligned}
   $$
   In that case $\theta = \angle_{P_i}(z, P_{i+1})$ and $\alpha_i - \theta = \angle_{P_i}(P_{i-1}, z)$.
3. (**Dividing an angle**)
   - (i) If $z$ is different from $P_i$ and lies in $\overline{A_{i-1}} \cap \overline{A_i}$, then
     $$
     \begin{aligned}
     &\angle_{P_i}(P_{i-1}, z) \\
     &\quad + \angle_{P_i}(z, P_{i+1}) = \alpha_i.
     \end{aligned}
     $$
     In particular this holds for every point $z$ of $\mathcal{P}$ other than $P_i$, and each of the two angles is at most $\alpha_i$.
   - (ii) If $m \ge 4$ and $2 < j < m$, then
     $$
     \begin{aligned}
     &\angle_{P_1}(P_m, P_j) \\
     &\quad + \angle_{P_1}(P_j, P_2) = \alpha_1, \\
     &\angle_{P_j}(P_{j-1}, P_1) \\
     &\quad + \angle_{P_j}(P_1, P_{j+1}) = \alpha_j.
     \end{aligned}
     $$
   - (iii) The sum of $\angle_{P_1}(P_k, P_{k+1})$ over $2 \le k \le m - 1$ is $\alpha_1$.
4. (**Angle sum and defect**)
   - (i) $\alpha_1 + \dots + \alpha_m < (m - 2)\pi$. That is, the angular defect is positive.
   - (ii) The angular defects of the two polygons obtained by cutting $\mathcal{P}$ along the diagonal $[P_1, P_j]_{\mathfrak{H}}$ (part (6) of the entry on convex hyperbolic polygons) add up to the angular defect of $\mathcal{P}$. The angular defects of the hyperbolic triangles $P_1P_kP_{k+1}$ for $2 \le k \le m - 1$ also add up to the angular defect of $\mathcal{P}$.
   - (iii) There is an $i$ with $\alpha_i < \dfrac{(m - 2)\pi}{m}$. In particular, if $m = 4$, the four angles cannot all be at least $\pi/2$.
5. (**When all angles are at most $\pi/2$**) Suppose $\alpha_i \le \pi/2$ for every $i$. If $i \ne j$ and $i$, $j$ are not adjacent, then the following hold.
   - (i) $L_i$ and $L_j$ do not meet.
   - (ii) $L_i \cup A_i^{-} \subseteq A_j$ and $L_j \cup A_j^{-} \subseteq A_i$. In particular the two closed hyperbolic half-planes $L_i \cup A_i^{-}$ and $L_j \cup A_j^{-}$ outside the polygon are disjoint.

   If $m = 3$, there are no such $i$, $j$. Nothing is said about whether $L_i$ and $L_j$ share an ideal point.
:::

## 직관

다각형의 한 꼭짓점에 서서 안쪽을 보면, 두 변의 방향 사이에 다각형 전체가 들어옵니다. 다각형 안의 다른 점을 바라보는 방향은 두 변의 방향 사이에 있으므로 각을 둘로 나눕니다. (2)와 (3)이 이것을 식으로 적은 것입니다. 대각선을 그으면 양 끝의 각이 나뉘고, 나뉜 각은 두 조각의 각이 됩니다.

삼각형에서는 각의 합이 $\pi$에 못 미쳤습니다. 다각형을 삼각형 $m - 2$개로 나누면 못 미치는 양도 그대로 더해집니다. 그래서 유클리드 평면에서 각의 합이 $(m - 2)\pi$이던 자리에 부등식이 들어옵니다.

(5)는 다각형을 넓게 펼쳐 보는 이야기입니다. 유클리드 평면에서도 직사각형은 네 각이 $\pi/2$이고 마주 보는 두 변의 직선이 만나지 않습니다. 만일 이웃하지 않은 두 변을 연장한 직선이 만난다면, 만나는 점과 두 변의 가까운 끝점이 삼각형을 이룹니다. 그 삼각형에서 두 끝점의 각은 다각형의 각을 $\pi$에서 뺀 것보다 작지 않습니다. 다각형의 각이 모두 $\pi/2$ 이하이면 삼각형에 $\pi/2$ 이상인 각이 둘 생기고, 이런 쌍곡 삼각형은 없습니다.

## 증명

:::idea
꼭짓점을 중심으로 방향을 $\zeta(\cos\theta + i\varepsilon\sin\theta)$로 적으면 두 반평면의 조건이 $\theta$의 부등식 둘로 바뀐다. 여기서 각을 나누는 등식이 나오고, 대각선으로 자르며 귀납하면 각의 결손이 더해진다. (5)는 두 직선이 만나는 점과 두 변의 끝점이 이루는 쌍곡 삼각형에 $\pi/2$ 이상인 각이 둘이라는 모순에서 나온다.
:::

:::hint
$0 \le \theta \le \pi$이고 $0 < \alpha < \pi$일 때 $\sin(\theta - \alpha) \le 0$인 것은 정확히 언제인가?
:::

:::hint
$L_i$와 $L_j$가 $X$에서 만난다고 하자. $X$는 다각형의 점일 수 있는가? 아니라면 $X$는 $L_i$에서 변의 두 끝점과 어떤 차례로 놓이는가?
:::

:::hint
만나지 않는 두 직선에서 $L_j$는 연결이고 $L_i$와 만나지 않는다. $L_j$는 $L_i$의 어느 쪽에 드는가?
:::

:::proof
"다각형 (3)"은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], "두 쪽 (4)"는 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "각 (7)"은 [[hyperbolic-angle|쌍곡 각]]의 번호이다.

**1의 증명.** 다각형 (3)의 (iv)에 의해 $P_{i-1}$, $P_i$, $P_{i+1}$을 모두 원소로 갖는 쌍곡 직선은 없으므로 각 (2)의 (iii)에 의해 $0 < \alpha_i < \pi$이다. 다각형 (4)의 (iii)에 의해 꼭짓점의 개수와, 꼭짓점마다 변으로 이어진 두 꼭짓점은 $\mathcal{P}$만으로 정해진다. 각은 두 점의 차례를 바꾸어도 같으므로 각도 그렇다. $m = 3$이면 $P_0 = P_3$, $P_4 = P_1$이므로 정의가 그대로 쌍곡 삼각형의 각이고 $(m - 2)\pi = \pi$이다. $f$가 쌍곡 등거리사상이면 다각형 (8)에 의해 $f(P_1), \dots, f(P_m)$은 $f(\mathcal{P})$의 볼록한 꼭짓점 열이고, [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (2)에 의해 각이 같다.

**2의 증명.** $\alpha = \alpha_i$, $\eta = \operatorname{aim}_{P_i}(P_{i-1})$로 쓴다. $\zeta$와 $\eta$는 절댓값이 $1$이고, 각의 정의에 의해 $\operatorname{Re}(\overline{\zeta}\eta) = \cos\alpha$이다. $|\overline{\zeta}\eta| = 1$이므로 $\operatorname{Im}(\overline{\zeta}\eta)$는 $\sin\alpha$이거나 $-\sin\alpha$이고, $0 < \alpha < \pi$에서 $\sin\alpha > 0$이므로 둘 가운데 하나만 맞다. 이것으로 $\varepsilon$이 정해진다.

$z \ne P_i$라 하고 $\xi = \operatorname{aim}_{P_i}(z)$라 하자. $\operatorname{Cay}_{P_i}(z)$는 $\xi$의 양수 배이다. $L_i$는 $P_i$에서 시작하고 방향이 $\zeta$인 쌍곡 반직선을 포함하므로, 두 쪽 (4)에 의해 $L_i$의 두 쪽은 $\operatorname{Im}(\overline{\zeta}\xi)$의 부호로 갈린다. $P_{i-1} \in A_i$이고 $\operatorname{Im}(\overline{\zeta}\eta) = \varepsilon\sin\alpha$이므로
$$
z \in \overline{A_i}
$$
인 것은 정확히 $\varepsilon\operatorname{Im}(\overline{\zeta}\xi) \ge 0$일 때이다. $\theta = \arccos\operatorname{Re}(\overline{\zeta}\xi)$로 두면 $0 \le \theta \le \pi$이고 $\operatorname{Im}(\overline{\zeta}\xi)$는 $\sin\theta$이거나 $-\sin\theta$이므로, 이 조건은 $\overline{\zeta}\xi = \cos\theta + i\varepsilon\sin\theta$라는 것과 같다.

$L_{i-1}$은 $P_i$에서 시작하고 방향이 $\eta$인 쌍곡 반직선을 포함한다. $P_{i+1} \in A_{i-1}$이고 $\operatorname{Im}(\overline{\eta}\zeta) = -\varepsilon\sin\alpha$이므로, $z \in \overline{A_{i-1}}$인 것은 정확히 $\varepsilon\operatorname{Im}(\overline{\eta}\xi) \le 0$일 때이다. $z \in \overline{A_i}$이면 덧셈정리에 의해
$$
\begin{aligned}
\overline{\eta}\xi &= \overline{(\overline{\zeta}\eta)}\,(\overline{\zeta}\xi) \\
&= (\cos\alpha - i\varepsilon\sin\alpha) \\
&\qquad \cdot (\cos\theta + i\varepsilon\sin\theta) \\
&= \cos(\theta - \alpha) + i\varepsilon\sin(\theta - \alpha)
\end{aligned}
$$
이다. 따라서 이때 $z \in \overline{A_{i-1}}$인 것은 $\sin(\theta - \alpha) \le 0$인 것과 같다. $-\pi < -\alpha \le \theta - \alpha \le \pi - \alpha < \pi$이므로 이것은 $\theta \le \alpha$와 같다.

거꾸로 $0 \le \theta \le \alpha$이고 $\xi = \zeta(\cos\theta + i\varepsilon\sin\theta)$이면 $\theta = \arccos\operatorname{Re}(\overline{\zeta}\xi)$이고 위의 두 조건이 성립한다. 이때 각의 정의에 의해 $\theta = \angle_{P_i}(z, P_{i+1})$이고, $\operatorname{Re}(\overline{\eta}\xi) = \cos(\alpha - \theta)$, $0 \le \alpha - \theta \le \pi$이므로 $\angle_{P_i}(P_{i-1}, z) = \alpha - \theta$이다.

**3의 증명.** (i) (2)의 마지막 두 등식을 더한다. $\mathcal{P} \subseteq \overline{A_{i-1}} \cap \overline{A_i}$이고 각은 $0$ 이상이다. (ii) $P_j$는 $\mathcal{P}$의 $P_1$이 아닌 점이고 $P_1$은 $\mathcal{P}$의 $P_j$가 아닌 점이므로 (i)을 쓴다. (iii) $m$에 대한 귀납법으로 보인다. $m = 3$이면 $\angle_{P_1}(P_2, P_3) = \alpha_1$이다. $m \ge 4$이면 다각형 (6)의 (ii)에 의해 $P_1, \dots, P_{m-1}$은 볼록한 꼭짓점 열이다. 귀납 가정에 의해 $2 \le k \le m - 2$인 $k$에 대한 합은 이 열의 $P_1$의 각 $\angle_{P_1}(P_{m-1}, P_2)$이다. 여기에 $\angle_{P_1}(P_{m-1}, P_m)$을 더하면 (ii)의 $j = m - 1$인 경우에 의해 $\alpha_1$이다.

**4의 증명.** (ii)의 첫 문장을 먼저 보인다. $m \ge 4$이고 $2 < j < m$이라 하자. 두 조각의 볼록한 꼭짓점 열은 $P_1, \dots, P_j$와 $P_1, P_j, \dots, P_m$이다. $P_1$과 $P_j$가 아닌 꼭짓점은 한 열에만 들고, 그 열에서 이웃한 두 점이 $\mathcal{P}$에서와 같으므로 각도 같다. $P_1$에서 두 열의 각은 $\angle_{P_1}(P_j, P_2)$와 $\angle_{P_1}(P_m, P_j)$이고, $P_j$에서는 $\angle_{P_j}(P_{j-1}, P_1)$과 $\angle_{P_j}(P_1, P_{j+1})$이다. (3)의 (ii)에 의해 두 열의 각을 모두 더하면 $\alpha_1 + \dots + \alpha_m$이다. 두 열의 점의 개수는 $j$와 $m - j + 2$이고
$$
\begin{aligned}
&(j - 2)\pi + (m - j)\pi \\
&\quad = (m - 2)\pi
\end{aligned}
$$
이므로 각의 결손도 더해진다.

둘째 문장은 $m$에 대한 귀납법으로 보인다. $m = 3$이면 (1)이다. $m \ge 4$이면 $j = m - 1$로 자른 두 조각에서 앞의 것에 귀납 가정을 쓴다. 뒤의 것은 $P_1, P_{m-1}, P_m$의 다각형이다.

(i) 쌍곡 삼각형의 각의 결손은 양수이고([[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (1)) $m - 2 \ge 1$이므로, (ii)의 둘째 문장에 의해 $\mathcal{P}$의 각의 결손은 양수이다. (iii) 모든 각이 $(m - 2)\pi/m$ 이상이면 합이 $(m - 2)\pi$ 이상이어서 (i)과 어긋난다. $m = 4$이면 이 값은 $\pi/2$이다.

**5의 증명.** (i) $X \in L_i \cap L_j$라 하자. $X \in \mathcal{P}$이면 다각형 (3)의 (i)에 의해 $X$는 두 변 $[P_i, P_{i+1}]_{\mathfrak{H}}$와 $[P_j, P_{j+1}]_{\mathfrak{H}}$에 모두 들고, 이것은 다각형 (3)의 (ii)와 어긋난다. 따라서 $X \notin \mathcal{P}$이고, $X$는 두 변 어느 것에도 들지 않는다. $X$, $P_i$, $P_{i+1}$은 $L_i$의 서로 다른 세 점이므로 그 가운데 하나가 나머지 둘을 끝점으로 하는 쌍곡 선분에 들고([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (2)의 (iv)), 그 점은 $X$가 아니다. 그 점을 $P$, $P_i$와 $P_{i+1}$ 가운데 다른 하나를 $P^{*}$이라 하면 $P \in [X, P^{*}]_{\mathfrak{H}}$이다. 마찬가지로 $P_j$와 $P_{j+1}$을 $Q$와 $Q^{*}$으로 이름 붙여 $Q \in [X, Q^{*}]_{\mathfrak{H}}$이게 한다. 두 변이 만나지 않으므로 $P \ne Q$이다.

$XPQ$는 쌍곡 삼각형이다. 그렇지 않으면 세 점을 지나는 쌍곡 직선은 서로 다른 두 점 $X$, $P$를 지나므로 $L_i$이고, $Q$가 $L_i$에 든다. $L_i$에 드는 꼭짓점은 $P_i$와 $P_{i+1}$뿐이므로 $Q$가 두 변에 모두 들어 어긋난다.

이제 $P$의 각을 어림한다. $P \in [X, P^{*}]_{\mathfrak{H}}$이고 $P$는 양 끝이 아니므로 각 (7)에 의해
$$
\begin{aligned}
&\angle_P(X, Q) + \angle_P(Q, P^{*}) = \pi
\end{aligned}
$$
이다. $P^{*}$은 $\mathcal{P}$에서 $P$와 변으로 이어진 꼭짓점이고 $Q$는 $\mathcal{P}$의 $P$가 아닌 점이므로, (3)의 (i)에 의해 $\angle_P(Q, P^{*})$은 $\mathcal{P}$의 꼭짓점 $P$의 각 이하이고, 따라서 $\pi/2$ 이하이다. 그러므로 $\angle_P(X, Q) \ge \pi/2$이다. $P$와 $Q$의 구실을 바꾸면 $\angle_Q(X, P) \ge \pi/2$이다. 쌍곡 삼각형 $XPQ$의 각 가운데 둘이 $\pi/2$ 이상이므로 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (5)와 어긋난다.

(ii) $L_j$는 연결이고([[hyperbolically-convex-set|쌍곡 볼록집합]]의 (1), (2)) (i)에 의해 $L_i$와 만나지 않으므로 $L_i$의 한 열린 쪽에 포함된다(두 쪽 (2)). $P_j \in L_j$이고, $i$와 $j$가 이웃하지 않고 다르므로 $P_j$는 $P_i$도 $P_{i+1}$도 아니어서 $P_j \in A_i$이다. 따라서 $L_j \subseteq A_i$이다. $i$와 $j$를 바꾸어 $L_i \subseteq A_j$를 얻는다.

$A_i^{-}$은 연결이고 $A_i$와 서로소이므로 $L_j$와 만나지 않는다. 따라서 $A_i^{-}$은 $L_j$의 한 열린 쪽에 포함된다. $P_i \in L_i \subseteq A_j$이고 $P_i$는 $A_i^{-}$의 폐포의 점이므로(두 쪽 (2)) 열린집합 $A_j$는 $A_i^{-}$과 만난다. 그러므로 $A_i^{-} \subseteq A_j$이다. 이것으로 $L_i \cup A_i^{-} \subseteq A_j$이고, $i$와 $j$를 바꾼 것도 성립한다. $A_j$는 $L_j \cup A_j^{-}$과 서로소이므로 마지막 말이 나온다.
:::

## 예시와 반례

:::example[네 각이 모두 같은 사각형의 각]
$P_1 = \tfrac{\sqrt{3}}{3}i$, $P_2 = \tfrac{1}{2}(1 + \sqrt{3}\,i)$, $P_3 = \sqrt{3}\,i$, $P_4 = \tfrac{1}{2}(-1 + \sqrt{3}\,i)$는 볼록한 꼭짓점 열이고, 네 각의 코사인은 모두 $\tfrac{1}{7}$입니다. 그래서 각은 모두 $\pi/2$보다 작고, 합은 $2\pi$보다 작습니다. $\operatorname{Kl}$로 옮기면 $L_1$과 $L_3$은 유클리드 직선 $x_1 - x_2 = \tfrac{1}{2}$과 $x_1 - x_2 = -\tfrac{1}{2}$의 단위 원판 안의 부분이 되어, (5)가 말하는 대로 만나지 않습니다.
:::

:::counterexample[$\pi/2$보다 큰 각이 있고 이웃하지 않은 두 변의 직선이 만나는 사각형]
$\tfrac{1}{2}(-1 + \sqrt{3}\,i)$, $\tfrac{1}{2}(1 + \sqrt{3}\,i)$, $\tfrac{1}{3}(1 + \sqrt{14}\,i)$, $\tfrac{1}{3}(-1 + \sqrt{14}\,i)$의 $\operatorname{Kl}$에 의한 상은 차례로 $(-\tfrac{1}{2}, 0)$, $(\tfrac{1}{2}, 0)$, $(\tfrac{1}{4}, \tfrac{1}{4})$, $(-\tfrac{1}{4}, \tfrac{1}{4})$이고, 이 열은 볼록한 꼭짓점 열입니다. $L_2$와 $L_4$의 상은 $x_1 + x_2 = \tfrac{1}{2}$과 $-x_1 + x_2 = \tfrac{1}{2}$ 위에 있어 $(0, \tfrac{1}{2})$에서 만납니다. 곧 두 직선은 $\sqrt{3}\,i$에서 만납니다. 셋째와 넷째 꼭짓점의 각의 코사인은 $-\sqrt{\tfrac{7}{15}}$이므로 이 두 각은 $\pi/2$보다 큽니다. (5)에서 각에 관한 가정을 뺄 수 없습니다.
:::

:::example[$\pi/2$보다 큰 각이 있어도 직선이 만나지 않는 사각형]
$\tfrac{1}{2}(-1 + \sqrt{3}\,i)$, $\tfrac{1}{2}(1 + \sqrt{3}\,i)$, $\tfrac{1}{6}(3 + \sqrt{51}\,i)$, $\tfrac{1}{6}(-3 + \sqrt{51}\,i)$는 볼록한 꼭짓점 열입니다. $L_2$와 $L_4$는 $\operatorname{Re} z = \tfrac{1}{2}$과 $\operatorname{Re} z = -\tfrac{1}{2}$이므로 만나지 않고, 이상점 $[1 : 0]$을 함께 갖습니다. 셋째와 넷째 꼭짓점의 각의 코사인은 $-\sqrt{\tfrac{3}{20}}$이어서 두 각은 $\pi/2$보다 큽니다. (5)의 가정은 두 직선이 만나지 않기 위한 충분조건이지 필요조건이 아닙니다.
:::

## 확인 질문

:::check[다섯 각이 모두 $\pi/2$ 이하인 쌍곡 볼록 다각형에서 어느 두 변의 직선이 만나는가?]
이웃한 두 변의 직선만 만납니다. $L_i$와 $L_{i+1}$은 $P_{i+1}$에서 만나고, 서로 다른 두 쌍곡 직선은 많아야 한 점에서 만나므로 만나는 점은 이것뿐입니다. 이웃하지 않은 두 변의 직선은 (5)에 의해 만나지 않습니다. 다섯 쌍은 만나고 다섯 쌍은 만나지 않습니다.
:::

:::check[쌍곡 볼록 다각형의 각 가운데 $\pi/2$ 이하인 것이 하나도 없을 수 있는가?]
있습니다. 다만 $m \ge 5$여야 합니다. (4)의 (iii)에 의해 어떤 각은 $(m - 2)\pi/m$보다 작은데, $m = 3$이면 이 값이 $\pi/3$이고 $m = 4$이면 $\pi/2$이므로 $\pi/2$보다 작은 각이 반드시 있습니다. $m \ge 5$이면 이 값은 $\pi/2$보다 큽니다. 예를 들어 $\operatorname{Kl}$에 의한 상이 중심이 $0_{\mathbb{R}^2}$인 유클리드 정오각형의 꼭짓점인 다섯 점을 잡고, $i$에서 꼭짓점까지의 쌍곡 거리를 $b$라 합시다. $i$와 이웃한 두 꼭짓점은 길이가 같은 두 변과 끼인 각 $2\pi/5$를 갖는 쌍곡 삼각형을 이룹니다. 그 나머지 두 각의 크기를 $\beta$라 하면 (3)의 (i)에 의해 다각형의 각은 $2\beta$이고, [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (6)에 의해
$$
\frac{\sin\beta}{\cos\beta} = \frac{1}{\cosh b} \cdot \frac{\cos(\pi/5)}{\sin(\pi/5)}
$$
입니다. $\pi/5 < \pi/4$이므로 둘째 분수는 $1$보다 크고, $b$가 작아 $\cosh b$가 이 분수보다 작으면 $2\beta > \pi/2$입니다.
:::

:::check[다각형을 대각선으로 자르면 조각의 각의 결손은 본래의 것보다 작은가?]
그렇습니다. (4)의 (ii)에 의해 두 조각의 각의 결손을 더하면 본래의 것이고, (4)의 (i)에 의해 둘 다 양수입니다.
:::

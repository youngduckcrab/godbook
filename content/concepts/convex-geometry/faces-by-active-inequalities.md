---
title: 등호로 정하는 면
title_en: Faces by Active Inequalities
aliases: [부등식의 등호와 면, 면의 교집합, 면의 면, 점을 품는 가장 작은 면, active inequalities and faces, intersection of faces, face of a face, smallest face containing a point]
kind: theorem
field: convex-geometry
msc: ["52B05", "90C05"]
level: undergrad
summary: "다포체를 유한 개의 일차부등식으로 적으면, 공집합이 아닌 면은 정확히 부등식 가운데 몇 개를 등식으로 바꾸어 얻는 공집합이 아닌 집합이다. 여기에서 두 면의 교집합이 면이라는 것, 면의 면이 면이라는 것, 점마다 그 점을 품는 가장 작은 면이 있다는 것, 꼭짓점이 극점과 같다는 것, 면의 방향공간이 나온다."
requires: [finite-set, maximum-of-finite-set, finite-preimages-lemma, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, order-properties-of-reals, linear-combination-and-span, dimension-of-subspace, matrix, transpose, inner-product-space, standard-inner-product, orthogonal-complement, componentwise-order-on-rn, convex-set, convex-hull-of-a-set, extreme-point, direction-space-of-a-convex-set, polyhedron, affine-farkas-lemma, extreme-points-of-a-polyhedron, polytope, face-of-a-polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces' 의 목록, p.83"
    checked: original
    note: "출처는 면이 그것을 품는 facet 들의 교집합이라는 것, 면의 면이 면이라는 것, 두 면의 교집합이 면이라는 것을 증명 없이 적는다. 뒤의 둘이 (4)와 (3)의 (i)이다. 이 항목은 다포체를 정하는 아무 부등식의 모임에서 시작하므로 facet 을 쓰지 않고, 필요 없는 부등식이나 영벡터인 행이 섞여 있어도 성립한다. 증명은 출처의 것이 아니고, 파르카스 보조정리로 최댓값의 부등식을 주어진 부등식들의 합으로 적는다."
  - ref: gallier-convex-sets
    loc: "4.1 절 Proposition 4.6, p.49–50"
    checked: original
    note: "출처의 (1)은 내부가 공집합이 아닌 다면체에서 경계의 점을 품는 면들의 교집합과 그 점에서의 받침 초평면들의 교집합을 견주고 0차원 면이 vertex 라는 것을 적으며, (2)는 vertex 가 극점과 같다는 것이다. 이 항목의 (5)가 유계인 경우의 (2)에 해당한다. 출처와 면의 정의가 다르고 증명도 다르다."
  - ref: hol-light-polyhedra-and-pick
    loc: "EULER_POLYHEDRAL_CONE 의 증명, 100/polyhedron.ml:1005–1027"
    checked: original
    note: "형식 증명은 다면체인 뿔의 면 f 를 주어진 반공간들의 교집합과, f 를 품는 초평면들의 교집합의 교집합으로 적으며, 이것을 라이브러리의 정리 FACE_OF_POLYHEDRON_EXPLICIT 에서 얻는다. (2)에서 J 로 I(F)를 잡은 것과 같은 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m$, $n$은 자연수이고 $A$는 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이며 $r_j \in \mathbb{R}^n$은 $A$의 $j$번째 행이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. [[polyhedron|다면체]]
$$
\begin{aligned}
P = \{x \in \mathbb{R}^n :\ &\text{모든 } j \in \{1, \dots, m\} \\
&\text{에서 } \langle r_j, x \rangle \le b_j\}
\end{aligned}
$$
가 [[polytope|다포체]]라 하자. 다포체의 (1)의 (i)에 의해 $\mathbb{R}^n$의 모든 다포체는 이렇게 적을 수 있다. $r_j = 0$인 $j$가 있어도 되고, 빼도 $P$가 달라지지 않는 부등식이 있어도 된다. 면과 $\operatorname{Fc}_P$, 면의 차원은 [[face-of-a-polytope|다포체의 면]]의 것이고, $\operatorname{Dir}$은 [[direction-space-of-a-convex-set|방향공간]]이다.

**등호로 정한 집합.** $J \subseteq \{1, \dots, m\}$에 대하여
$$
\begin{aligned}
P_J = \{x \in P :\ &\text{모든 } j \in J\text{에서} \\
&\langle r_j, x \rangle = b_j\}
\end{aligned}
$$
로 둔다. $P_\emptyset = P$이다. 공집합이 아닌 $X \subseteq P$에 대하여
$$
\begin{aligned}
I(X) = \{&j \in \{1, \dots, m\} : \\
&\text{모든 } x \in X\text{에서 } \langle r_j, x \rangle = b_j\}
\end{aligned}
$$
로 둔다. $x \in P$이면 $I(\{x\})$는 [[extreme-points-of-a-polyhedron|다면체의 극점]]의 $I(x)$이고, 그대로 $I(x)$로 쓴다. $P_J$와 $I(X)$는 $P$만이 아니라 $A$, $b$로 정해진다.

다음이 성립한다.

1. (등호로 정한 집합은 면이다) $J \subseteq \{1, \dots, m\}$이고 $P_J \ne \emptyset$이면 $P_J = \operatorname{Fc}_P\bigl(\sum_{j \in J} r_j\bigr)$이다. 따라서 모든 $J$에서 $P_J$는 $P$의 면이다.
2. (면은 등호로 정해진다) $F$가 $P$의 공집합이 아닌 면이면 $F = P_J$인 $J \subseteq \{1, \dots, m\}$이 있다. $I(F)$는 그런 $J$ 가운데 가장 큰 것이다. 곧 $F = P_{I(F)}$이고, $F = P_J$이면 $J \subseteq I(F)$이다.
3. (교집합과 가장 작은 면)
   - (i) $P$의 두 면의 교집합은 $P$의 면이다.
   - (ii) $X \subseteq P$가 공집합이 아니면 $P_{I(X)}$는 $X$를 품는 $P$의 면이고, $X$를 품는 $P$의 모든 면에 포함된다. 특히 $x \in P$를 품는 가장 작은 면은 $P_{I(x)}$이다.
4. (면의 면) $F$가 $P$의 공집합이 아닌 면이라 하자. 다포체 $F$의 면은 정확히 $F$에 포함되는 $P$의 면이다. $G$, $H$가 $P$의 면이고 $G \subseteq H$, $G \ne H$이면 $\dim G < \dim H$이다.
5. (꼭짓점은 극점이다) $v \in P$에 대하여 $\{v\}$가 $P$의 면인 것은 정확히 $v \in \operatorname{ext} P$일 때이다. 따라서 $P$의 꼭짓점인 점 전체의 집합은 $\operatorname{ext} P$이다.
6. (면의 방향공간) $F$가 $P$의 공집합이 아닌 면이면, $I(F)$에 들지 않는 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle < b_j$인 $x \in F$가 있다. 또
   $$
   \begin{aligned}
   &\operatorname{Dir} F = \{d \in \mathbb{R}^n : \\
   &\quad \text{모든 } j \in I(F)\text{에서 } \langle r_j, d \rangle = 0\}
   \end{aligned}
   $$
   이다. 따라서 $E$가 $j \in I(F)$인 $r_j$들이 생성하는 $\mathbb{R}^n$의 부분공간이면 $\dim F = n - \dim E$이다. $I(F) = \emptyset$이면 $E = \{0\}$이다.
:::

:::english
$m$, $n$ are natural numbers, $A$ is an $m \times n$ matrix, $b \in \mathbb{R}^m$, and $r_j \in \mathbb{R}^n$ is the $j$-th row of $A$. $\langle \cdot, \cdot \rangle$ is the standard inner product. Suppose the polyhedron
$$
\begin{aligned}
P = \{x \in \mathbb{R}^n :\ &\langle r_j, x \rangle \le b_j \\
&\text{for all } j \in \{1, \dots, m\}\}
\end{aligned}
$$
is a polytope. By (1)(i) of the entry on polytopes every polytope in $\mathbb{R}^n$ can be written in this way. Some $r_j$ may be $0$, and there may be inequalities whose removal does not change $P$. Faces, $\operatorname{Fc}_P$ and the dimension of a face are as in the entry on faces of a polytope, and $\operatorname{Dir}$ is the direction space.

**Sets given by equalities.** For $J \subseteq \{1, \dots, m\}$ let $P_J$ be the set of $x \in P$ with $\langle r_j, x \rangle = b_j$ for all $j \in J$. Then $P_\emptyset = P$. For a nonempty $X \subseteq P$ let $I(X)$ be the set of $j \in \{1, \dots, m\}$ with $\langle r_j, x \rangle = b_j$ for all $x \in X$. For $x \in P$, $I(\{x\})$ is the set $I(x)$ of the entry on extreme points of a polyhedron, and is again written $I(x)$. $P_J$ and $I(X)$ are determined by $A$, $b$ and not by $P$ alone.

The following hold.

1. (Sets given by equalities are faces) If $J \subseteq \{1, \dots, m\}$ and $P_J \ne \emptyset$, then $P_J = \operatorname{Fc}_P\bigl(\sum_{j \in J} r_j\bigr)$. Hence $P_J$ is a face of $P$ for every $J$.
2. (Faces are given by equalities) If $F$ is a nonempty face of $P$, there is $J \subseteq \{1, \dots, m\}$ with $F = P_J$. $I(F)$ is the largest such $J$: $F = P_{I(F)}$, and if $F = P_J$ then $J \subseteq I(F)$.
3. (Intersections and smallest faces)
   - (i) The intersection of two faces of $P$ is a face of $P$.
   - (ii) If $X \subseteq P$ is nonempty, then $P_{I(X)}$ is a face of $P$ containing $X$, and it is contained in every face of $P$ containing $X$. In particular the smallest face containing $x \in P$ is $P_{I(x)}$.
4. (Faces of faces) Let $F$ be a nonempty face of $P$. The faces of the polytope $F$ are exactly the faces of $P$ contained in $F$. If $G$, $H$ are faces of $P$ with $G \subseteq H$ and $G \ne H$, then $\dim G < \dim H$.
5. (Vertices are extreme points) For $v \in P$, $\{v\}$ is a face of $P$ exactly when $v \in \operatorname{ext} P$. Hence the set of all points that are vertices of $P$ is $\operatorname{ext} P$.
6. (Direction space of a face) If $F$ is a nonempty face of $P$, there is $x \in F$ with $\langle r_j, x \rangle < b_j$ for all $j \in \{1, \dots, m\}$ not in $I(F)$. Moreover $\operatorname{Dir} F$ is the set of $d \in \mathbb{R}^n$ with $\langle r_j, d \rangle = 0$ for all $j \in I(F)$. Hence, if $E$ is the subspace of $\mathbb{R}^n$ spanned by the $r_j$ with $j \in I(F)$, then $\dim F = n - \dim E$. If $I(F) = \emptyset$, then $E = \{0\}$.
:::

## 직관

방의 벽들을 부등식이라고 생각합니다. 벽 $j$의 안쪽이 $\langle r_j, x \rangle \le b_j$이고, 벽에 몸을 붙인 것이 등호입니다. 벽 몇 개를 골라 그 벽들에 모두 붙어 있는 자리만 모으면 $P_J$입니다. 벽 하나에 붙으면 넓은 면, 두 벽이 만나는 곳은 모서리, 구석은 꼭짓점이라는 익숙한 그림을 이 정리가 모든 차원에서 뒷받침합니다. 다만 벽을 고르는 방법과 면은 일대일이 아닙니다. 서로 만나지 않는 벽들을 고르면 $P_J$는 공집합이고, 한 구석을 스치기만 하는 벽이 있으면 벽 하나로 꼭짓점이 나오기도 합니다.

면의 정의는 "어떤 방향으로 가장 먼 점들"이었습니다. 이 정의로는 두 면의 교집합이 다시 면인지, 면 $F$만 보고 찾은 $F$의 면이 $P$의 면이기도 한지가 바로 보이지 않습니다. 등호의 목록으로 바꾸면 교집합은 목록을 합치는 일이고, 면의 면은 목록을 늘리는 일입니다.

(2)의 요점은 파르카스 보조정리입니다. $P$ 위에서 $\langle c, x \rangle \le \beta$가 성립하면 이 부등식은 주어진 부등식들에 $0$ 이상인 수를 곱해 더한 것에서 나옵니다. 그런데 $F$의 점에서는 $\langle c, x \rangle = \beta$이므로, 더하는 데 실제로 쓰인 부등식은 $F$에서 모두 등호여야 합니다. 그 부등식들의 번호가 $J$입니다.

## 증명

:::idea
항이 모두 $0$ 이상인 합이 $0$이면 항이 모두 $0$이다. (1)과 (2)는 이 사실을 $b_j - \langle r_j, x \rangle$들의 합에 쓴다. (3)–(5)는 (1)과 (2)로 면을 등호의 목록으로 바꾸어 읽은 것이다. (6)에서는 $F$ 위에서 늘 등호인 부등식을 뺀 나머지를 모두 여유 있게 만족하는 점을 평균으로 만들고, 그 점에서 조금 움직인다.
:::

:::hint
(1)에서는 $P$의 점 $x$에서 $\sum_{j \in J} b_j - \bigl\langle \sum_{j \in J} r_j, x \bigr\rangle$를 항별로 적어 봅니다.
:::

:::hint
(2)에서는 $F = \operatorname{Fc}_P(c)$의 최댓값을 $\beta$라 하고 $y \ge 0$, $A^Ty = c$, $\langle b, y \rangle \le \beta$인 $y$를 잡은 뒤 $J = \{j : y_j > 0\}$으로 둡니다.
:::

:::hint
(4)에서는 $F = P_J$를, $P$의 부등식에 $\langle -r_j, x \rangle \le -b_j$($j \in J$)를 더한 부등식들로 적고 (2)를 $F$에 씁니다.
:::

:::proof
$x \in P$이고 $j \in \{1, \dots, m\}$이면 $\gamma_j(x) = b_j - \langle r_j, x \rangle$로 둔다. $\gamma_j(x) \ge 0$이고, $x \in P_J$인 것은 정확히 모든 $j \in J$에서 $\gamma_j(x) = 0$일 때이다. 항이 모두 $0$ 이상인 실수의 유한 합이 $0$이면 항이 모두 $0$이라는 것을 (가)라 하자. 항 하나가 전체 합보다 크지 않으므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)) (가)가 성립한다.

**(1)의 증명.** $a = \sum_{j \in J} r_j$, $\beta = \sum_{j \in J} b_j$로 두자. $x \in P$이면 $\beta - \langle a, x \rangle = \sum_{j \in J} \gamma_j(x) \ge 0$이고, (가)에 의해 $\langle a, x \rangle = \beta$인 것은 정확히 $x \in P_J$일 때이다. $P_J \ne \emptyset$이므로 $\beta$는 $P$ 위의 $\langle a, x \rangle$의 최댓값이고 $\operatorname{Fc}_P(a) = P_J$이다. $J = \emptyset$이면 $a = 0$, $\beta = 0$이고 두 쪽이 모두 $P$이다. $P_J = \emptyset$이면 $P_J$는 정의에 의해 면이다.

**(2)의 증명.** $F = \operatorname{Fc}_P(c)$라 하고 $\beta$를 $P$ 위의 $\langle c, x \rangle$의 최댓값이라 하자. $P \ne \emptyset$이고 모든 $x \in P$에서 $\langle c, x \rangle \le \beta$이므로 [[affine-farkas-lemma|일차부등식계에서 따라 나오는 부등식]]의 (1)에 의해 $y \ge 0$, $A^Ty = c$, $\langle b, y \rangle \le \beta$인 $y \in \mathbb{R}^m$이 있다. $x \in P$이면 표준내적의 (3)과 (4)에 의해 $\langle c, x \rangle = \langle y, Ax \rangle$는 $y_j\langle r_j, x \rangle$들의 합이므로
$$
\begin{aligned}
\beta - \langle c, x \rangle &\ge \langle b, y \rangle - \langle c, x \rangle \\
&= \sum_{j \in \{1, \dots, m\}} y_j\gamma_j(x) \ge 0
\end{aligned}
$$
이다. $J = \{j : y_j > 0\}$으로 두자.

$x \in F$이면 왼쪽 끝이 $0$이므로 가운데 합도 $0$이고 $\langle b, y \rangle = \beta$이다. (가)에 의해 모든 $j$에서 $y_j\gamma_j(x) = 0$이므로 $x \in P_J$이다. $F \ne \emptyset$이므로 $\langle b, y \rangle = \beta$가 성립한다. 거꾸로 $x \in P_J$이면 $y_j \gamma_j(x)$는 모두 $0$이므로 $\langle c, x \rangle = \langle b, y \rangle = \beta$이고 $x \in F$이다. 따라서 $F = P_J$이다.

$F = P_J$이면 $j \in J$의 부등식은 $F$에서 모두 등호이므로 $J \subseteq I(F)$이다. 그러면 $P_{I(F)} \subseteq P_J = F$이고, $I(F)$의 정의에 의해 $F \subseteq P_{I(F)}$이므로 $F = P_{I(F)}$이다.

**(3)의 증명.** (i) 두 면 가운데 하나가 $\emptyset$이면 교집합은 $\emptyset$이다. 아니면 (2)에 의해 두 면은 $P_J$, $P_K$이고 $P_J \cap P_K = P_{J \cup K}$이므로 (1)에 의해 면이다.

(ii) $I(X)$의 정의에 의해 $X \subseteq P_{I(X)}$이고 (1)에 의해 $P_{I(X)}$는 면이다. $X$를 품는 면은 공집합이 아니므로 (2)에 의해 $P_J$ 꼴이고, $X \subseteq P_J$이면 $J \subseteq I(X)$이므로 $P_{I(X)} \subseteq P_J$이다.

**(4)의 증명.** (2)에 의해 $F = P_J$라 하자. $x \in F$인 것은 정확히 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$이고 모든 $j \in J$에서 $\langle -r_j, x \rangle \le -b_j$일 때이다. $r_1, \dots, r_m$ 아래에 $j \in J$의 $-r_j$를 놓은 행렬을 쓰면, 이것은 $F$를 이 항목의 꼴로 적은 것이고 $F$는 다포체의 면의 (1)의 (ii)에 의해 다포체이다.

$G$가 $F$의 공집합이 아닌 면이면 이 부등식들에 (2)를 써서, $G$는 $F$의 점 가운데 이 부등식 몇 개가 등호인 점 전체이다. 그 가운데 $r_1, \dots, r_m$에서 온 것의 번호의 집합을 $K$라 하자. $-r_j$($j \in J$)에서 온 부등식은 $F$의 모든 점에서 등호이므로 $G = P_J \cap P_K = P_{J \cup K}$이고, (1)에 의해 $P$의 면이다. $G = \emptyset$이면 분명하다.

거꾸로 $G \subseteq F$인 $P$의 공집합이 아닌 면 $G = \operatorname{Fc}_P(c)$를 생각하자. $\beta$를 $P$ 위의 $\langle c, x \rangle$의 최댓값이라 하면 $G \subseteq F \subseteq P$이고 $G \ne \emptyset$이므로 $\beta$는 $F$ 위의 최댓값이기도 하다. 따라서 $\operatorname{Fc}_F(c) = \{x \in F : \langle c, x \rangle = \beta\} = F \cap G = G$이고 $G$는 $F$의 면이다. $\emptyset$은 $F$의 면이다.

$G$, $H$가 $P$의 면이고 $G \subseteq H$, $G \ne H$라 하자. $H \ne \emptyset$이고, 앞의 결과에 의해 $G$는 다포체 $H$의 면이다. $G = \emptyset$이면 $\dim G = -1 < \dim H$이고, 아니면 $G$는 $H$의 진면이므로 다포체의 면의 (3)에 의해 $\dim G < \dim H$이다.

**(5)의 증명.** $\{v\}$가 면이면 [[extreme-point|극점]]의 (2)와 다포체의 면의 (1)의 (ii)에 의해 $\{v\} = \operatorname{ext}\{v\} = \{v\} \cap \operatorname{ext} P$이므로 $v \in \operatorname{ext} P$이다. 거꾸로 $v \in \operatorname{ext} P$라 하자. $x \in P_{I(v)}$이면 모든 $j \in I(v)$에서 $\langle r_j, x - v \rangle = b_j - b_j = 0$이므로 다면체의 극점의 (2)의 (나)에 의해 $x = v$이다. $v \in P_{I(v)}$이므로 $P_{I(v)} = \{v\}$이고, (1)에 의해 $\{v\}$는 면이다. 차원이 $0$인 면은 한 점 집합이므로 둘째 문장이 따른다.

**(6)의 증명.** $N = \{1, \dots, m\} - I(F)$라 하자. $N = \emptyset$이면 $F$의 아무 점 $\hat{x}$를 잡는다. $N \ne \emptyset$이면 $j \in N$마다 $\gamma_j(x) > 0$인 $x \in F$가 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 모든 $j \in N$에서 $\gamma_j(\xi(j)) > 0$인 함수 $\xi : N \to F$가 있다. $\hat{x} = \sum_{i \in N} |N|^{-1}\xi(i)$로 두면 $F$가 볼록이므로 볼록 껍질의 (3)의 (iii)에 의해 $\hat{x} \in F$이다. $j \in N$이면 $\gamma_j(\hat{x}) = \sum_{i \in N} |N|^{-1}\gamma_j(\xi(i))$이고, 항이 모두 $0$ 이상이며 $i = j$인 항이 양수이므로 $\gamma_j(\hat{x}) > 0$이다. 두 경우 모두 $\hat{x}$가 첫 문장의 점이다.

$x, y \in F$이고 $j \in I(F)$이면 $\langle r_j, x - y \rangle = 0$이므로 $\operatorname{Dir} F$는 오른쪽 집합에 포함된다. 거꾸로 모든 $j \in I(F)$에서 $\langle r_j, d \rangle = 0$이라 하자. 모든 $j \in N$에서 $\varepsilon\lvert \langle r_j, d \rangle \rvert \le \gamma_j(\hat{x})$인 실수 $\varepsilon > 0$이 있다. $N = \emptyset$이면 $\varepsilon = 1$로, 아니면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5에 의해 양수인
$$
\varepsilon = \min\Bigl\{ \frac{\gamma_j(\hat{x})}{1 + \lvert \langle r_j, d \rangle \rvert} : j \in N \Bigr\}
$$
으로 두면 된다. 그러면 모든 $j \in N$에서 $\langle r_j, \hat{x} + \varepsilon d \rangle \le b_j$이고 모든 $j \in I(F)$에서 $\langle r_j, \hat{x} + \varepsilon d \rangle = b_j$이므로 $\hat{x} + \varepsilon d \in P_{I(F)} = F$이다. 따라서 $d = \varepsilon^{-1}\bigl((\hat{x} + \varepsilon d) - \hat{x}\bigr) \in \operatorname{Dir} F$이다.

[[orthogonal-complement|직교 여공간]]의 (1)에 의해 오른쪽 집합은 $E^\perp$이고, 같은 항목의 (4)에 의해 $\dim F = \dim E^\perp = n - \dim E$이다.
:::

## 예시와 반례

:::example[부등식 네 개로 정한 사각형]
$P \subseteq \mathbb{R}^2$를 (1번) $-x_1 \le 0$, (2번) $-x_2 \le 0$, (3번) $x_2 \le 2$, (4번) $2x_1 + x_2 \le 6$으로 정합시다. $P$는 유계이고 공집합이 아니므로 다포체입니다. $P_{\{3, 4\}} = \{(2, 2)\}$, $P_{\{1, 2\}} = \{(0, 0)\}$이고, $P_{\{4\}}$는 $(3, 0)$과 $(2, 2)$를 잇는 모서리입니다. $P_{\{1, 4\}}$는 $x_1 = 0$, $x_2 = 6$이어야 하는데 3번을 어기므로 공집합입니다.

$x = (1, 0)$에서는 2번만 등호이므로 $I(x) = \{2\}$이고, (3)의 (ii)에 의해 $x$를 품는 가장 작은 면은 $P_{\{2\}}$, 곧 $(0, 0)$과 $(3, 0)$을 잇는 모서리입니다. (6)으로 차원을 세면 $r_2 = (0, -1)$이 생성하는 공간의 차원이 $1$이므로 $2 - 1 = 1$입니다.
:::

:::example[같은 꼭짓점을 정하는 여러 목록]
앞의 $P$에 (5번) $x_1 + x_2 \le 4$를 더합시다. $P$의 네 극점 $(0, 0)$, $(3, 0)$, $(2, 2)$, $(0, 2)$에서 $x_1 + x_2$의 값은 $0$, $3$, $4$, $2$이므로 5번을 더해도 $P$는 그대로이고, 5번이 등호인 점은 $(2, 2)$뿐입니다. 따라서 $P_{\{5\}} = P_{\{3, 4\}} = P_{\{3, 5\}} = \{(2, 2)\}$이고 $I((2, 2)) = \{3, 4, 5\}$가 그런 목록 가운데 가장 큰 것입니다. 부등식 하나를 등식으로 바꾸어 얻은 면이 반드시 패싯인 것은 아닙니다.
:::

:::counterexample[다포체가 아닌 볼록집합에서 면의 면]
$K$를 원판 $C((0, 0), 1)$과 두 점 $(2, 1)$, $(2, -1)$의 합집합의 볼록 껍질이라 하고, 다포체의 면과 같은 식으로 $\operatorname{Fc}_K(a)$를 정합시다. $K$의 점은 모두 $x_2 \le 1$이고, $x_2 = 1$인 점 전체는 $p = (0, 1)$과 $(2, 1)$을 잇는 선분 $F$입니다. 곧 $F = \operatorname{Fc}_K((0, 1))$이고 $\{p\} = \operatorname{Fc}_F((-1, 0))$입니다.

그러나 $\{p\} = \operatorname{Fc}_K(a)$인 $a$는 없습니다. $\langle a, x \rangle$가 $K$에서 $p$를 최대점으로 갖는다고 합시다. $(2, 1)$과 비교하면 $2a_1 \le 0$입니다. $0 < t \le 1$일 때 원판의 점 $q_t = \bigl(\tfrac{-2t}{1 + t^2}, \tfrac{1 - t^2}{1 + t^2}\bigr)$과 비교하면 $-2ta_1 - 2t^2a_2 \le 0$, 곧 $-a_1 \le ta_2$입니다. 이것이 모든 $0 < t \le 1$에서 성립하므로 $-a_1 \le 0$입니다. 따라서 $a_1 = 0$이고, 이때 $(2, 1)$에서의 값이 $p$에서의 값과 같으므로 $(2, 1) \in \operatorname{Fc}_K(a)$입니다. 다포체에서 성립하는 (4)가 이 $K$에서는 성립하지 않습니다.
:::

:::counterexample[모든 점에서 등호인 부등식]
$P = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ x_2 = 0\}$을 $-x_1 \le 0$, $x_1 \le 1$, $x_2 \le 0$, $-x_2 \le 0$으로 적으면 $I(P) = \{3, 4\}$이고 $P_{\{3\}} = P$입니다. $J \ne \emptyset$이어도 $P_J$가 진면이 아닐 수 있습니다. (6)에 의해 $\dim P = 2 - \dim \operatorname{span}((0, 1), (0, -1)) = 1$입니다.
:::

## 확인 질문

:::check[면을 늘려 가는 사슬]
$P$가 $d$차원 다포체이고 $F_0, F_1, \dots, F_k$가 $P$의 면이며, $1 \le i \le k$인 모든 $i$에서 $F_{i-1} \subseteq F_i$이고 $F_{i-1} \ne F_i$입니다. $k$는 얼마 이하입니까?

---

$d + 1$ 이하입니다. (4)에 의해 $\dim F_0 < \dim F_1 < \cdots < \dim F_k$이고, 이 수들은 $-1$ 이상 $d$ 이하인 정수입니다. 그런 정수는 $d + 2$개뿐이므로 $k + 1 \le d + 2$입니다.
:::

:::check[두 꼭짓점을 품는 가장 작은 면]
예시 '부등식 네 개로 정한 사각형'의 $P$에서 $(0, 0)$과 $(2, 2)$를 모두 품는 가장 작은 면은 무엇입니까?

---

$P$입니다. $I((0, 0)) = \{1, 2\}$이고 $I((2, 2)) = \{3, 4\}$이므로 $X = \{(0, 0), (2, 2)\}$에 대하여 $I(X) = \emptyset$이고, (3)의 (ii)에 의해 가장 작은 면은 $P_\emptyset = P$입니다.
:::

---
title: 다포체의 면
title_en: Face of a Polytope
aliases: [진면, 다포체의 꼭짓점, 다포체의 모서리, 패싯, proper face, facet, vertex of a polytope, edge of a polytope]
kind: definition
field: convex-geometry
msc: ["52B05", "52A20"]
level: undergrad
summary: "다포체에서 한 벡터와의 내적이 가장 큰 점들의 집합과 공집합을 면이라 한다. 면은 그 안에 든 극점들의 볼록 껍질이어서 유한 개이고, 공집합도 전체도 아닌 면은 전체보다 차원이 작다. 단사인 아핀 사상은 면을 면으로 옮기며, 3차원 볼록다면체의 노출면은 이 뜻의 진면과 같다."
requires: [subset-of-finite-set, power-set, image-and-preimage, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, linear-map, inner-product-space, standard-inner-product, orthogonal-complement, adjoint-map, kernel-and-range-of-adjoint, convex-set, convex-hull-of-a-set, half-space, extreme-point, direction-space-of-a-convex-set, maximum-at-an-extreme-point, faces-of-a-convex-polyhedron, polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces', p.83"
    checked: original
    note: "출처는 벡터 a 와의 내적이 가장 큰 점들의 집합을 face 라 하고 공집합도 face 로 치며, 공집합과 전체가 아닌 것을 proper face 라 한다. 차원이 0, 1, d − 1 인 것이 vertex, edge, facet 이다. 이 항목의 정의가 이것과 같다. 출처는 다포체가 vertex 들의 볼록 껍질이라는 것과 면의 vertex 가 그 면에 든 다포체의 vertex 라는 것을 증명 없이 적으며, (1)의 (ii)가 그 내용을 극점으로 적은 것이다. 공집합의 차원을 −1 로 두는 약속은 출처가 면 순서격자의 랭크를 dim F + 1 로 적는 것과 맞는다."
  - ref: gallier-convex-sets
    loc: "4.1 절 Definition 4.2 와 그 아래 문단, p.49; 4.2 절 Theorem 4.7, p.50"
    checked: original
    note: "출처는 내부가 공집합이 아닌 다면체에서 패싯을 먼저 정하고 (k + 1)차원 면의 패싯을 k차원 면이라 하는 되풀이로 면을 정한다. 이 항목은 선형함수의 최댓값으로 정하므로 정의가 다르다. 출처의 진면은 차원이 n − 1 이하인 k-face 이다. 면이 차원마다 유한 개라는 것은 Theorem 4.7 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$를 준다. [[polytope|다포체]]와 아핀 사상은 다포체 항목의 것이고, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합, $\dim P$는 볼록집합의 [[direction-space-of-a-convex-set|차원]]이다. $P \subseteq \mathbb{R}^n$이 다포체라 하자.

**면.** $a \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\operatorname{Fc}_P(a) = \{x \in P :\ &\text{모든 } y \in P\text{에서} \\
&\langle a, y \rangle \le \langle a, x \rangle\}
\end{aligned}
$$
로 둔다. $P$의 부분집합이 $P$의 **면**(face)인 것은 정확히 그것이 $\emptyset$이거나 어떤 $a \in \mathbb{R}^n$에 대하여 $\operatorname{Fc}_P(a)$일 때이다. $\operatorname{Fc}_P(0) = P$이므로 $P$는 $P$의 면이다. $\emptyset$도 $P$도 아닌 면을 $P$의 **진면**(proper face)이라 한다.

**면의 차원과 이름.** 아래 (1)에 의해 공집합이 아닌 면은 다포체이므로 차원이 있다. 면 $\emptyset$의 차원은 $-1$로 약속하고 $\dim \emptyset = -1$로 쓴다. 이 약속은 다포체의 면을 말할 때만 쓴다. 차원이 $0$인 면을 $P$의 **꼭짓점**(vertex), 차원이 $1$인 면을 **모서리**(edge), 차원이 $\dim P - 1$인 면을 **패싯**(facet)이라 한다. 차원이 $0$인 면은 한 점 집합 $\{v\}$이고, 이때 점 $v$도 $P$의 꼭짓점이라 한다.

다음이 성립한다.

1. (면의 모양)
   - (i) $a \in \mathbb{R}^n$이면 $P$ 위에서 $\langle a, x \rangle$는 최댓값 $\beta$를 갖고 $\operatorname{Fc}_P(a) = \{x \in P : \langle a, x \rangle = \beta\} \ne \emptyset$이다.
   - (ii) $F$가 $P$의 면이면 $\operatorname{ext} F = F \cap \operatorname{ext} P$이고 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이다. $F \ne \emptyset$이면 $F$는 다포체이다.
2. (유한 개) $P$의 면은 유한 개이고 그 개수는 $2^{|\operatorname{ext} P|}$ 이하이다. $F$, $G$가 $P$의 면이면, $F \subseteq G$인 것은 정확히 $F \cap \operatorname{ext} P \subseteq G \cap \operatorname{ext} P$일 때이다.
3. (진면의 차원) $F$가 $P$의 진면이면 $0 \le \dim F < \dim P$이다. 따라서 차원이 $\dim P$인 $P$의 면은 $P$뿐이다.
4. (아핀 사상으로 옮기기) $T : \mathbb{R}^n \to \mathbb{R}^m$이 $T(x) = Lx + b$인 단사인 아핀 사상이라 하자. 모든 $c \in \mathbb{R}^m$에서 $\operatorname{Fc}_{T(P)}(c) = T(\operatorname{Fc}_P(L^*c))$이다. 여기서 $L^*$는 $L$의 [[adjoint-map|수반사상]]이다. $F$를 $T(F)$로 보내는 함수는 $P$의 면 전체의 집합에서 $T(P)$의 면 전체의 집합으로의 전단사이다. $F$, $G$가 $P$의 면이면 $\dim T(F) = \dim F$이고, $F \subseteq G$인 것은 정확히 $T(F) \subseteq T(G)$일 때이다.
5. (3차원 볼록다면체) $P \subseteq \mathbb{R}^3$이 어떤 평면에도 포함되지 않는다고 하자. 이것은 $P$가 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]] 항목의 볼록다면체라는 것과 같은 말이다. 그 항목의 노출면은 정확히 이 항목의 $P$의 진면이다. 그 항목의 꼭짓점, 모서리, 면은 차례로 이 항목의 꼭짓점, 모서리, 패싯이다.
:::

:::english
$n$, $m$ are natural numbers and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$. Polytopes and affine maps are those of the entry on polytopes, $\operatorname{conv}$ is the convex hull, $\operatorname{ext} P$ the set of all extreme points and $\dim P$ the dimension of a convex set. Let $P \subseteq \mathbb{R}^n$ be a polytope.

**Faces.** For $a \in \mathbb{R}^n$ let $\operatorname{Fc}_P(a)$ be the set of $x \in P$ such that $\langle a, y \rangle \le \langle a, x \rangle$ for all $y \in P$. A subset of $P$ is a **face** of $P$ exactly when it is $\emptyset$ or equals $\operatorname{Fc}_P(a)$ for some $a \in \mathbb{R}^n$. Since $\operatorname{Fc}_P(0) = P$, $P$ is a face of $P$. A face that is neither $\emptyset$ nor $P$ is called a **proper face** of $P$.

**Dimension and names of faces.** By (1) below a nonempty face is a polytope, so it has a dimension. The dimension of the face $\emptyset$ is $-1$ by convention, written $\dim \emptyset = -1$; this convention is used only when speaking of faces of a polytope. A face of dimension $0$ is a **vertex** of $P$, a face of dimension $1$ an **edge**, and a face of dimension $\dim P - 1$ a **facet**. A face of dimension $0$ is a one-point set $\{v\}$, and then the point $v$ is also called a vertex of $P$.

The following hold.

1. (Shape of faces)
   - (i) For $a \in \mathbb{R}^n$, $\langle a, x \rangle$ has a maximum $\beta$ on $P$, and $\operatorname{Fc}_P(a) = \{x \in P : \langle a, x \rangle = \beta\} \ne \emptyset$.
   - (ii) If $F$ is a face of $P$, then $\operatorname{ext} F = F \cap \operatorname{ext} P$ and $F = \operatorname{conv}(F \cap \operatorname{ext} P)$. If $F \ne \emptyset$, then $F$ is a polytope.
2. (Finiteness) $P$ has finitely many faces, at most $2^{|\operatorname{ext} P|}$ of them. If $F$, $G$ are faces of $P$, then $F \subseteq G$ exactly when $F \cap \operatorname{ext} P \subseteq G \cap \operatorname{ext} P$.
3. (Dimension of proper faces) If $F$ is a proper face of $P$, then $0 \le \dim F < \dim P$. Hence $P$ is the only face of $P$ of dimension $\dim P$.
4. (Images under affine maps) Let $T : \mathbb{R}^n \to \mathbb{R}^m$, $T(x) = Lx + b$, be an injective affine map. For all $c \in \mathbb{R}^m$, $\operatorname{Fc}_{T(P)}(c) = T(\operatorname{Fc}_P(L^*c))$, where $L^*$ is the adjoint of $L$. The function sending $F$ to $T(F)$ is a bijection from the set of all faces of $P$ to the set of all faces of $T(P)$. If $F$, $G$ are faces of $P$, then $\dim T(F) = \dim F$, and $F \subseteq G$ exactly when $T(F) \subseteq T(G)$.
5. (Convex polyhedra in dimension $3$) Suppose $P \subseteq \mathbb{R}^3$ is not contained in any plane. This is the same as saying that $P$ is a convex polyhedron in the sense of the entry on vertices, edges and faces of a convex polyhedron. The exposed faces of that entry are exactly the proper faces of $P$ in the present sense. The vertices, edges and faces of that entry are, respectively, the vertices, edges and facets of the present entry.
:::

## 직관

책상 위에 다포체 모양의 물건을 떨어뜨려 가만히 서게 합니다. 책상에 닿은 부분은 꼭짓점 하나이거나, 모서리이거나, 넓은 면입니다. 아래쪽을 가리키는 벡터를 $a$라 하면 책상에 닿은 점들은 $\langle a, x \rangle$가 가장 큰 점들이고, 그것이 $\operatorname{Fc}_P(a)$입니다. 물건을 돌려 놓는 것이 $a$를 바꾸는 것에 해당합니다.

방향은 무한히 많지만 닿은 부분으로 나오는 집합은 유한 개입니다. 닿은 부분은 거기에 든 극점들로 정해지고((1)), 극점은 유한 개이기 때문입니다. 그래서 다포체의 모양은 "어느 극점들이 함께 한 면을 이루는가"라는 유한한 목록으로 적힙니다. 이 목록이 단사인 아핀 사상으로 옮겨도 변하지 않는다는 것이 (4)입니다.

공집합과 $P$ 자신을 면에 넣는 것은 뒤의 셈과 순서를 고르게 하려는 약속입니다. 서로 다른 두 꼭짓점의 교집합은 공집합이므로, 공집합이 면이어야 "두 면의 교집합은 면"이라고 예외 없이 말할 수 있습니다. 차원이 낮은 경우에는 이름이 겹칩니다. 점 하나로 된 다포체 $\{p\}$의 면은 $\emptyset$과 $\{p\}$ 둘이고, $\{p\}$는 꼭짓점, $\emptyset$은 차원이 $-1 = \dim P - 1$이므로 패싯입니다. 선분에서는 꼭짓점과 패싯이 같은 것이고, 선분 자신이 모서리입니다.

## 증명

:::idea
면을 최댓값을 갖는 점들의 집합으로 정했으므로 극점에서의 최댓값에 관한 정리가 (1)을 준다. (3)에서는 $a$를 $P$의 방향공간의 성분과 그에 수직인 성분으로 나눈다. 수직인 성분은 $P$ 위에서 일정한 값만 보태므로 면을 바꾸지 않는다.
:::

:::hint
$F$가 진면이면 $\langle a, x \rangle$는 $P$ 위에서 상수가 아닙니다. 이때 $a$의 $\operatorname{Dir} P$ 쪽 성분은 영벡터일 수 없습니다.
:::

:::hint
(4)에서는 $\langle c, Lx + b \rangle = \langle L^*c, x \rangle + \langle c, b \rangle$입니다. $L$이 단사이면 $L^*$는 전사입니다.
:::

:::proof
**(1)의 증명.** (i) 다포체의 (1)에 의해 $P$는 공집합이 아닌 콤팩트 볼록집합이므로, [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (3)의 (i)에 의해 $\langle a, x \rangle$는 $P$의 어떤 점에서 최댓값 $\beta$를 갖는다. $\operatorname{Fc}_P(a)$는 정의에 의해 값이 $\beta$인 점 전체이다.

(ii) $F = \emptyset$이면 $\operatorname{ext} \emptyset = \emptyset$이고 $\operatorname{conv} \emptyset = \emptyset$이다(극점의 (2), 볼록 껍질의 (1)의 (ii)). $F = \operatorname{Fc}_P(a)$이면 $F = \{x \in P : \langle a, x \rangle = \beta\}$이므로 극점의 (4)의 (ii)에 의해 $\operatorname{ext} F = F \cap \operatorname{ext} P$이고, 극점에서의 최댓값의 (3)의 (ii)에 의해 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이다. 다포체의 (1)의 (ii)에 의해 $\operatorname{ext} P$는 유한집합이므로 그 부분집합 $F \cap \operatorname{ext} P$도 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고, $F \ne \emptyset$이면 공집합이 아니다. 따라서 $F$는 다포체이다.

**(2)의 증명.** $F \cap \operatorname{ext} P \subseteq G \cap \operatorname{ext} P$이면 (1)의 (ii)와 볼록 껍질의 (2)의 (v)에 의해 $F \subseteq G$이다. 거꾸로의 방향은 분명하다. 따라서 $F$를 $F \cap \operatorname{ext} P$로 보내는 함수는 면 전체의 집합에서 $\operatorname{ext} P$의 [[power-set|멱집합]]으로의 단사이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 (3)에 의해 이 멱집합의 원소는 $2^{|\operatorname{ext} P|}$개이므로 면은 유한 개이고 그 개수는 $2^{|\operatorname{ext} P|}$ 이하이다.

**(3)의 증명.** $F = \operatorname{Fc}_P(a)$가 진면이라 하자. [[orthogonal-complement|직교 여공간]]의 (3)에 의해 $a = a' + a''$이고 $a' \in \operatorname{Dir} P$, $a'' \in (\operatorname{Dir} P)^\perp$인 $a'$, $a''$이 있다. $x, y \in P$이면 방향공간과 차원의 (1)에 의해 $x - y \in \operatorname{Dir} P$이므로
$$
\langle a, x - y \rangle = \langle a', x - y \rangle
$$
이다. $a' = 0$이면 $\langle a, x \rangle$가 $P$ 위에서 상수이고 $F = P$가 되어 진면이라는 데 어긋난다. 따라서 $a' \ne 0$이다. $x, y \in F$이면 $\langle a, x \rangle = \langle a, y \rangle$이므로 $\langle a', x \rangle = \langle a', y \rangle$이다. $F$는 공집합이 아닌 볼록집합이므로 방향공간과 차원의 (4)에 의해 $\dim F < \dim P$이다. 차원은 $0$ 이상이다. 차원이 $\dim P$인 면은 $\emptyset$이 아니고 진면도 아니므로 $P$이다.

**(4)의 증명.** $x \in P$이면 $\langle c, T(x) \rangle = \langle L^*c, x \rangle + \langle c, b \rangle$이다. 상수 $\langle c, b \rangle$를 더해도 최댓값을 갖는 점은 같으므로 $T(x) \in \operatorname{Fc}_{T(P)}(c)$인 것은 정확히 $x \in \operatorname{Fc}_P(L^*c)$일 때이다. 이것이 첫 식이다. 따라서 $T(P)$의 면은 모두 $P$의 면을 $T$로 옮긴 것이다($\emptyset = T(\emptyset)$). 거꾸로 $L$이 단사이므로 [[kernel-and-range-of-adjoint|상과 핵의 직교 관계]]의 (6)에 의해 $L^*$는 전사이고, 모든 $a \in \mathbb{R}^n$은 $a = L^*c$ 꼴이다. 그러므로 $P$의 면을 $T$로 옮긴 것은 $T(P)$의 면이다.

$T$가 단사이므로 $P$의 부분집합 $F$, $G$에 대하여 $F \subseteq G$인 것은 정확히 $T(F) \subseteq T(G)$일 때이고, 특히 $T(F) = T(G)$이면 $F = G$이다. 따라서 주어진 함수는 전단사이다. $F \ne \emptyset$이면 $F$는 다포체이므로 다포체의 (4)의 (ii)에 의해 $\dim T(F) = \dim F$이고, $F = \emptyset$이면 두 차원이 모두 $-1$이다.

**(5)의 증명.** 다포체의 (1)의 (i)에 의해 $P$는 공집합이 아닌 유계인 다면체이고, 공집합은 평면에 포함되므로 첫 두 문장이 성립한다. $a \ne 0$일 때 두 항목의 $\operatorname{Fc}_P(a)$는 같은 식으로 정한 같은 집합이다. $F$가 진면이면 $F = \operatorname{Fc}_P(a)$이고 $F \ne P$이므로 $a \ne 0$이다. 곧 $F$는 노출면이다. 거꾸로 $a \ne 0$이면 (1)의 (i)에 의해 $\operatorname{Fc}_P(a) \ne \emptyset$이고, $\operatorname{Fc}_P(a) = P$이면 $P$가 평면 $H(a, \beta)$에 포함되어 가정에 어긋난다. 따라서 노출면은 진면이다. [[direction-space-of-a-convex-set|방향공간과 차원]]의 (3)에 의해 $\dim P = 3$이고, 그 항목의 꼭짓점, 모서리, 면은 차원이 $0$, $1$, $2$인 노출면이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[삼각형의 면]
$P = \operatorname{conv}\{(0, 0), (4, 0), (0, 2)\}$라 합시다. $\operatorname{Fc}_P(a)$는 세 점에서의 $\langle a, x \rangle$의 값 $0$, $4a_1$, $2a_2$를 비교하면 정해집니다. $a = (1, 0)$이면 값이 $0$, $4$, $0$이므로 꼭짓점 $(4, 0)$이고, $a = (1, 2)$이면 $0$, $4$, $4$이므로 $(4, 0)$과 $(0, 2)$를 잇는 모서리입니다. $a = (0, 1)$과 $(-1, -1)$은 나머지 두 꼭짓점을, $a = (0, -1)$과 $(-1, 0)$은 나머지 두 모서리를 줍니다. $\emptyset$과 $P$를 더하면 면이 여덟 개이고, (2)의 한계 $2^3 = 8$에 이르렀으므로 이것이 전부입니다. 꼭짓점이 셋, 모서리가 셋이고, 모서리는 여기에서 패싯이기도 합니다.
:::

:::example[영벡터가 아닌 벡터가 전체를 주는 경우]
$P = \operatorname{conv}\{(0, 0, 0), (1, 1, 1)\} \subseteq \mathbb{R}^3$이고 $a = (1, -1, 0)$이면 $P$의 모든 점에서 $\langle a, x \rangle = 0$이므로 $\operatorname{Fc}_P(a) = P$입니다. $P$가 평면 $x_1 = x_2$에 포함되기 때문입니다. (5)의 가정이 없으면 $a \ne 0$인 것만으로 진면이 나온다고 할 수 없습니다.
:::

:::counterexample[극점들의 볼록 껍질이지만 면이 아닌 집합]
$P = \operatorname{conv}\{(0, 0), (3, 0), (2, 2), (0, 2)\}$는 극점이 넷입니다. 두 극점 $(0, 0)$과 $(2, 2)$를 잇는 선분 $D$는 $P$의 면이 아닙니다. $q = \bigl(\tfrac{6}{5}, \tfrac{6}{5}\bigr)$은 $D$의 점이고 $q = \tfrac{2}{5}(3, 0) + \tfrac{3}{5}(0, 2)$입니다. $D = \operatorname{Fc}_P(a)$라 하면 $\langle a, x \rangle$는 $q$에서 최댓값 $\beta$를 갖습니다. $(3, 0)$과 $(0, 2)$에서의 값은 $\beta$ 이하이고 그 가중 평균이 $\beta$이므로 두 값이 모두 $\beta$입니다. 그러면 $(3, 0) \in D$가 되어 모순입니다.
:::

:::counterexample[유계가 아닌 집합]
$K = \{x \in \mathbb{R}^2 : x_1 \ge 0\}$은 다면체이지만 다포체가 아닙니다. $a = (1, 0)$이면 $\langle a, x \rangle = x_1$은 $K$에서 최댓값을 갖지 않으므로, 면의 정의와 같은 식으로 정한 점들의 집합은 공집합입니다. (1)의 (i)은 이 $K$에 대해서는 성립하지 않습니다.
:::

## 확인 질문

:::check[반대 방향의 두 면]
$P$가 다포체이고 $a \in \mathbb{R}^n$이며 $\operatorname{Fc}_P(a)$와 $\operatorname{Fc}_P(-a)$에 함께 드는 점이 있습니다. $\operatorname{Fc}_P(a)$는 무엇입니까?

---

$P$입니다. 함께 드는 점에서 $\langle a, x \rangle$는 최댓값이고 $-\langle a, x \rangle$도 최댓값입니다. 곧 그 점에서의 값이 $P$ 위의 최댓값이면서 최솟값이므로 $\langle a, x \rangle$는 $P$ 위에서 상수입니다.
:::

:::check[극점이 다섯일 때 면의 개수]
극점이 다섯인 $2$차원 다포체 $P$가 있습니다. $P$의 면은 $2^5 = 32$개일 수 있습니까?

---

없습니다. 면이 $32$개이면 (2)의 단사가 전단사이므로 $\operatorname{ext} P$의 모든 부분집합이 어떤 면에 든 극점 전체의 집합입니다. 특히 극점 넷으로 된 부분집합 $A$에 대하여 $F \cap \operatorname{ext} P = A$인 면 $F$가 있습니다. $F$는 진면이므로 (3)에 의해 $\dim F \le 1$이고, [[polytope|다포체]]의 (2)에 의해 $F$의 극점은 둘 이하입니다. (1)의 (ii)에 의해 $\operatorname{ext} F = A$이므로 모순입니다.
:::

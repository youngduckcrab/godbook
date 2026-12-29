---
title: 볼록다면체의 꼭짓점, 모서리, 면
title_en: Vertices, Edges and Faces of a Convex Polyhedron
aliases: [볼록다면체의 면, 노출면, 바깥 단위법선, 꼭짓점과 모서리와 면, exposed face, vertex, edge, facet, outer unit normal]
kind: definition
field: geometry
msc: ["52B10", "52A15"]
level: undergrad
summary: "공간의 볼록다면체에서 한 방향으로 가장 먼 점들의 집합을 노출면이라 하고, 차원에 따라 꼭짓점, 모서리, 면으로 나눈다. 모서리마다 면이 둘, 면의 꼭짓점마다 그 면의 모서리가 둘이라는 것과, 꼭짓점마다 모서리와 면이 같은 개수로 셋 이상 모인다는 것을 증명한다."
requires: [standard-inner-product, euclidean-metric-on-rn, polyhedron, compact-metric-closed-and-bounded, half-space, convex-hull-of-a-set, extreme-point, direction-space-of-a-convex-set, finite-isometry-group-fixes-a-point, euclidean-group, symmetry-group-of-a-figure, bounded-polyhedron-is-a-convex-hull, maximum-at-an-extreme-point, convex-hull-of-compact-set, strict-separation-theorem, orthogonal-matrix]
proof: full
sources:
  - ref: martelli-coxeter-polyhedra
    loc: "1 Polyhedra, 1.4 Polyhedra, p.3–4; 1.6 Exercises, Exercise 2, 3, p.5"
    checked: original
    note: "출처는 유한 개의 반공간의 교집합이고 부피가 유한하며 0 이 아닌 것을 polyhedron 이라 하고, 그것을 품는 반공간의 경계와의 교집합을 face, 차원이 0, 1, n−2, n−1 인 face 를 차례로 vertex, edge, ridge, facet 이라 한다. 한 초평면에 들지 않는 유한 개의 점의 볼록 껍질이 polyhedron 이라는 것과, 유클리드 공간의 polyhedron 이 그 vertex 전체의 볼록 껍질이라는 것이 연습문제 2 이다. 뒤의 것은 (1)과 (2)에 해당한다. 연습문제 3 은 공집합과 전체를 더한 face 들이 포함 관계로 격자를 이룬다는 것이고, (4)의 (i)과 이어진다. 여기서는 3차원 유클리드 공간에서 차원이 2 인 것을 면이라 하고, 노출면을 벡터가 최대인 점들로 적는다. 차원마다의 모양, 모서리와 면의 개수, 중심에 관한 진술의 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. [[polyhedron|다면체]]는 유한 개의 일차부등식의 해집합이고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]], 평면 $H(a, \beta)$($a \ne 0$)는 $\mathbb{R}^3$의 [[half-space|초평면]]이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext}$는 [[extreme-point|극점]] 전체의 집합, $\operatorname{Dir} F$와 $\dim F$는 볼록집합의 [[direction-space-of-a-convex-set|방향공간과 차원]]이다. $\operatorname{mean}$은 [[finite-isometry-group-fixes-a-point|유한집합의 평균]], $\operatorname{E}(3)$과 $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 것이다. $r > 0$이면 $rK = \{rx : x \in K\}$이다.

**볼록다면체.** $\mathbb{R}^3$의 유계인 다면체 가운데 어떤 평면에도 포함되지 않는 것을 이 강의에서는 **볼록다면체**(convex polyhedron)라 한다. [[bounded-polyhedron-is-a-convex-hull|유계인 다면체는 볼록 껍질이다]]의 (3)에 의해 이것은, 어떤 평면에도 포함되지 않는 유한집합 $X \subseteq \mathbb{R}^3$의 볼록 껍질 $\operatorname{conv} X$와 같은 말이다.

**노출면.** $K$가 볼록다면체이고 $a \in \mathbb{R}^3$, $a \ne 0$일 때
$$
\begin{aligned}
\operatorname{Fc}_K(a) = \{x \in K :\ &\text{모든 } y \in K\text{에서} \\
&\langle a, y \rangle \le \langle a, x \rangle\}
\end{aligned}
$$
로 둔다. 이런 꼴의 집합을 $K$의 **노출면**(exposed face)이라 한다. 아래 (1)에 의해 노출면의 차원은 $0$, $1$, $2$ 가운데 하나이다. 차원이 $0$인 노출면을 이루는 점을 $K$의 **꼭짓점**(vertex), 차원이 $1$인 노출면을 $K$의 **모서리**(edge), 차원이 $2$인 노출면을 $K$의 **면**(face)이라 한다.

다음이 성립한다. $K$는 볼록다면체이고 $V = \operatorname{ext} K$이다.

1. (**노출면의 모양**) $V$는 유한집합이고 $K = \operatorname{conv} V$이며 $V$는 어떤 평면에도 포함되지 않는다. 노출면 $F$는 공집합이 아닌 볼록집합이고 $\operatorname{ext} F = V \cap F$, $F = \operatorname{conv}(V \cap F)$, $\dim F \le 2$이다. 노출면은 유한 개이다.
2. (**꼭짓점**) $K$의 꼭짓점 전체의 집합은 $V$이다.
3. (**모서리**) 모서리 $E$에는 꼭짓점이 정확히 둘 있고, 그 둘을 $v$, $w$라 하면 $E = \operatorname{conv}\{v, w\}$이다.
4. (**교집합과 법선**)
   - (i) 두 노출면의 교집합은 공집합이거나 노출면이다. 서로 다른 두 모서리의 교집합은 공집합이거나 한 꼭짓점이고, 서로 다른 두 면의 교집합은 공집합이거나 한 꼭짓점이거나 한 모서리이다.
   - (ii) 면 $F$마다 $F = \operatorname{Fc}_K(n)$인 단위벡터 $n$이 정확히 하나 있다. 이것을 $F$의 **바깥 단위법선**(outer unit normal)이라 한다. $\operatorname{Dir} F = \{x : \langle n, x \rangle = 0\}$이고, $F$는 $F$를 품는 평면과 $K$의 교집합이다.
5. (**모서리를 품는 면**) 모서리 $E$를 품는 면은 정확히 둘이다. 그 둘의 교집합은 $E$이다.
6. (**면 안에서 꼭짓점을 품는 모서리**) $F$가 면이고 $v$가 $F$에 드는 꼭짓점이면, $v \in E \subseteq F$인 모서리 $E$는 정확히 둘이다.
7. (**개수**) 면 $F$에 드는 꼭짓점의 개수와 $F$에 포함되는 모서리의 개수는 같고 $3$ 이상이다. 꼭짓점 $v$를 품는 모서리의 개수와 $v$를 품는 면의 개수는 같고 $3$ 이상이다.
8. (**옮기기**) $g \in \operatorname{E}(3)$이고 $r > 0$이면 $g(K)$와 $rK$는 볼록다면체이고, $a \ne 0$에서
   $$
   \begin{aligned}
   g(\operatorname{Fc}_K(a)) &= \operatorname{Fc}_{g(K)}(\operatorname{lin}(g)a), \\
   r\operatorname{Fc}_K(a) &= \operatorname{Fc}_{rK}(a)
   \end{aligned}
   $$
   이다. 따라서 $g$와 $r$배는 꼭짓점, 모서리, 면을 각각 꼭짓점, 모서리, 면으로 일대일로 옮기고 포함 관계를 지킨다. $\operatorname{Fig}(K) = \operatorname{Fig}(V)$는 유한군이다.
9. (**중심**) $o = \operatorname{mean}(V)$를 $K$의 **중심**이라 한다. $\operatorname{Fig}(K)$의 모든 원소는 $o$를 고정한다. 모든 $a \ne 0$과 $x \in \operatorname{Fc}_K(a)$에서 $\langle a, o \rangle < \langle a, x \rangle$이다. 따라서 $o$는 어떤 면을 품는 평면에도 들지 않는다. 면 $F$에 대하여 $c_F = \operatorname{mean}(V \cap F)$로 두면 $c_F \in F$이고, $E \subseteq F$인 모서리 $E$의 두 꼭짓점을 지나는 직선은 $c_F$를 지나지 않는다. $g \in \operatorname{E}(3)$이면 $g(c_F)$는 $g(K)$의 면 $g(F)$의 $c_{g(F)}$이다.
10. (**모서리의 판정**) $v$가 꼭짓점이고 $w_1, \dots, w_k$가 $v$와 다른 $K$의 꼭짓점이라 하자. 모든 $y \in V$에서
    $$
    y - v = \sum_{i=1}^{k} t_i(w_i - v)
    $$
    이고 $t_1, \dots, t_k \ge 0$인 실수가 있으면, $v$를 품는 모서리는 모두 $\operatorname{conv}\{v, w_i\}$ 꼴이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product and the Euclidean distance. A polyhedron is the solution set of finitely many linear inequalities, bounded means bounded in the metric space, and a plane $H(a, \beta)$ ($a \ne 0$) is a hyperplane of $\mathbb{R}^3$. $\operatorname{conv}$ is the convex hull, $\operatorname{ext}$ the set of extreme points, and $\operatorname{Dir} F$ and $\dim F$ are the direction space and the dimension of a convex set. $\operatorname{mean}$ is the mean of a finite set, $\operatorname{E}(3)$ and $\operatorname{lin}$ come from the Euclidean group, and $\operatorname{Fig}$ is the symmetry group of a figure. For $r > 0$ put $rK = \{rx : x \in K\}$.

**Convex polyhedra.** In this course a bounded polyhedron in $\mathbb{R}^3$ that is not contained in any plane is called a **convex polyhedron**. Equivalently, by (3) of the item on bounded polyhedra and convex hulls, it is the convex hull $\operatorname{conv} X$ of a finite set $X \subseteq \mathbb{R}^3$ not contained in any plane.

**Exposed faces.** For a convex polyhedron $K$ and $a \in \mathbb{R}^3$, $a \ne 0$, let $\operatorname{Fc}_K(a)$ be the set of $x \in K$ such that $\langle a, y \rangle \le \langle a, x \rangle$ for all $y \in K$. A set of this form is called an **exposed face** of $K$. By (1) below the dimension of an exposed face is $0$, $1$ or $2$. The point forming an exposed face of dimension $0$ is a **vertex** of $K$, an exposed face of dimension $1$ is an **edge** of $K$, and an exposed face of dimension $2$ is a **face** of $K$.

The following hold. $K$ is a convex polyhedron and $V = \operatorname{ext} K$.

1. (**Shape of exposed faces**) $V$ is finite, $K = \operatorname{conv} V$, and $V$ is not contained in any plane. An exposed face $F$ is a nonempty convex set with $\operatorname{ext} F = V \cap F$, $F = \operatorname{conv}(V \cap F)$ and $\dim F \le 2$. There are finitely many exposed faces.
2. (**Vertices**) The set of all vertices of $K$ is $V$.
3. (**Edges**) An edge $E$ contains exactly two vertices, and if these are $v$, $w$ then $E = \operatorname{conv}\{v, w\}$.
4. (**Intersections and normals**)
   - (i) The intersection of two exposed faces is empty or an exposed face. The intersection of two distinct edges is empty or a vertex, and the intersection of two distinct faces is empty, a vertex, or an edge.
   - (ii) For each face $F$ there is exactly one unit vector $n$ with $F = \operatorname{Fc}_K(n)$. It is called the **outer unit normal** of $F$. We have $\operatorname{Dir} F = \{x : \langle n, x \rangle = 0\}$, and $F$ is the intersection of $K$ with the plane containing $F$.
5. (**Faces containing an edge**) Exactly two faces contain a given edge $E$. Their intersection is $E$.
6. (**Edges at a vertex inside a face**) If $F$ is a face and $v$ is a vertex in $F$, there are exactly two edges $E$ with $v \in E \subseteq F$.
7. (**Counts**) The number of vertices in a face $F$ equals the number of edges contained in $F$ and is at least $3$. The number of edges containing a vertex $v$ equals the number of faces containing $v$ and is at least $3$.
8. (**Moving**) If $g \in \operatorname{E}(3)$ and $r > 0$, then $g(K)$ and $rK$ are convex polyhedra, and for $a \ne 0$ we have $g(\operatorname{Fc}_K(a)) = \operatorname{Fc}_{g(K)}(\operatorname{lin}(g)a)$ and $r\operatorname{Fc}_K(a) = \operatorname{Fc}_{rK}(a)$. Hence $g$ and scaling by $r$ carry vertices, edges and faces bijectively to vertices, edges and faces and preserve inclusion. $\operatorname{Fig}(K) = \operatorname{Fig}(V)$ is a finite group.
9. (**Centre**) The point $o = \operatorname{mean}(V)$ is called the **centre** of $K$. Every element of $\operatorname{Fig}(K)$ fixes $o$. For all $a \ne 0$ and $x \in \operatorname{Fc}_K(a)$ we have $\langle a, o \rangle < \langle a, x \rangle$. Hence $o$ lies on no plane containing a face. For a face $F$ put $c_F = \operatorname{mean}(V \cap F)$; then $c_F \in F$, and for an edge $E \subseteq F$ the line through the two vertices of $E$ does not pass through $c_F$. If $g \in \operatorname{E}(3)$, then $g(c_F)$ is $c_{g(F)}$ for the face $g(F)$ of $g(K)$.
10. (**A criterion for edges**) Let $v$ be a vertex and let $w_1, \dots, w_k$ be vertices of $K$ different from $v$. If for every $y \in V$ there are real numbers $t_1, \dots, t_k \ge 0$ with $y - v = \sum_{i=1}^{k} t_i(w_i - v)$, then every edge containing $v$ is of the form $\operatorname{conv}\{v, w_i\}$.
:::

## 직관

볼록한 돌을 책상 위에 놓으면 바닥에 닿는 부분은 한 점이거나 한 선분이거나 평평한 조각입니다. 돌을 어느 쪽으로 세우는지를 정하는 것이 벡터 $a$이고, 닿는 부분이 노출면입니다. 꼭짓점, 모서리, 면을 따로 정의하지 않고 이 한 가지 말로 정의하면, 셋에 관한 사실을 모두 일차식의 최댓값으로 다룰 수 있습니다.

그림을 보면 "모서리에는 면이 양쪽에 하나씩 붙어 있다"는 말이 당연해 보입니다. 그러나 이것은 증명할 일입니다. 모서리 $E$의 방향으로 눈을 대고 보면 $E$는 한 점으로 보이고, 돌 전체는 그 점을 꼭짓점으로 하는 평면도형으로 보입니다. 그 점에 자를 대고 돌리면 한쪽으로 돌릴 때 한 번, 반대쪽으로 돌릴 때 한 번 도형에 걸립니다. 걸리는 두 자리가 두 면입니다. 증명은 이 자를 부등식으로 옮긴 것입니다. 다른 꼭짓점이 유한 개이므로 언제 걸리는지는 유한 개의 비의 최댓값과 최솟값으로 정해집니다.

(6)은 같은 일을 면 안에서 합니다. 평면 위의 다각형에서 꼭짓점마다 변이 둘이라는 말입니다. 이 둘을 합치면 꼭짓점에 모이는 모서리와 면의 개수가 같다는 것이 짝을 세는 것만으로 나옵니다.

## 증명

:::idea
모서리나 꼭짓점을 품으면서 최댓값을 유지하는 벡터 $c$를 두 좌표 $c = xa + yb$로 적는다. 다른 꼭짓점마다 부등식이 하나씩 생기고, 노출면이 커지는 것은 그 가운데 하나가 등식일 때이다. 그런 $c$의 방향은 정확히 둘이다.
:::

:::hint[(5)]
$E = \operatorname{Fc}_K(a)$이고 $b$가 $a$와 $E$의 방향에 모두 수직이라 하자. $E$에 들지 않는 꼭짓점 $s$마다 $h(s) > 0$과 $k(s)$를 적당히 정해 "$E \subseteq \operatorname{Fc}_K(xa + yb)$"를 $y\,k(s) \le x\,h(s)$로 바꾸어 보라.
:::

:::hint[(7)]
꼭짓점 $v$와 $v \in E \subseteq F$인 짝 $(E, F)$를 두 가지로 세어라. 개수가 $2$이면 두 면이 두 모서리를 함께 갖게 된다.
:::

:::proof
$a \ne 0$일 때 $K$에서 $\langle a, x \rangle$의 값이 모두 같을 수는 없다. 그러면 $K$가 평면에 포함되기 때문이다. 이것을 (가)라 하자.

**1의 증명.** 유계인 다면체는 볼록 껍질이다의 (1)에 의해 $V$는 유한집합이고 $K = \operatorname{conv} V$이다. $V$가 평면에 포함되면 평면은 볼록이므로 $K$도 그 평면에 포함되어 모순이다. $F = \operatorname{Fc}_K(a)$라 하자. [[maximum-at-an-extreme-point|선형함수의 최댓값과 극점]]의 (2)에 의해 $\langle a, x \rangle$는 $K$에서 최댓값 $\beta$를 가지므로 $F \ne \emptyset$이고, 같은 항목의 (3)의 (ii)에 의해 $F = \operatorname{conv}(V \cap F)$이다. 볼록집합의 극점의 (4)에 의해 $F$는 볼록이고 $\operatorname{ext} F = V \cap F$이다. $F$는 평면 $H(a, \beta)$에 포함되므로 볼록집합의 방향공간과 차원의 (3)에 의해 $\dim F \le 2$이다. $F$는 $V$의 부분집합 $V \cap F$로 정해지므로 노출면은 유한 개이다.

**2의 증명.** $v$가 꼭짓점이면 $\{v\}$는 노출면이고 (1)에 의해 $\{v\} = \operatorname{ext}\{v\} = V \cap \{v\}$이므로 $v \in V$이다. 거꾸로 $v \in V$라 하자. $V$는 평면에 포함되지 않으므로 $D = \operatorname{conv}(V - \{v\})$는 공집합이 아니다. $v \in D$이면 $v$는 $V - \{v\}$의 점들의 볼록 결합이고, 극점의 (3)에 의해 그 점들 가운데 $v$가 있어야 하므로 모순이다. 따라서 $v \notin D$이다. $D$는 [[convex-hull-of-compact-set|콤팩트 집합의 볼록 껍질]]의 (1)에 의해 콤팩트이고 $\{v\}$는 닫힌집합이므로, [[strict-separation-theorem|볼록집합의 엄격한 분리]]의 (1)에 의해 모든 $x \in D$에서 $\langle a, x \rangle < \langle a, v \rangle$인 $a \ne 0$이 있다. 그러면 $V \cap \operatorname{Fc}_K(a) = \{v\}$이고 (1)에 의해 $\operatorname{Fc}_K(a) = \{v\}$이다.

**3의 증명.** $\dim E = 1$이므로 $p \in E$와 $\operatorname{Dir} E$의 단위벡터 $d$를 잡으면 $E = \{p + sd : s \in J\}$인 볼록집합 $J \subseteq \mathbb{R}$가 있다. $E$는 유한집합의 볼록 껍질이므로 $J$에는 최댓값 $s_2$와 최솟값 $s_1$이 있고, $E$는 한 점이 아니므로 $s_1 < s_2$이다. 극점의 (6)과 (8)에 의해 $\operatorname{ext} E = \{p + s_1d,\ p + s_2d\}$이다. (1)과 (2)에 의해 이 둘이 $E$에 드는 꼭짓점 전부이고 $E$는 그 볼록 껍질이다.

**4의 증명.** (i) $F = \operatorname{Fc}_K(a)$, $F' = \operatorname{Fc}_K(a')$이고 $x_0 \in F \cap F'$이라 하자. $a' = -a$이면 모든 $y \in K$에서 $\langle a, y \rangle \le \langle a, x_0 \rangle$이고 $\langle a, y \rangle \ge \langle a, x_0 \rangle$이므로 (가)에 어긋난다. 따라서 $a + a' \ne 0$이다. 모든 $y \in K$에서 $\langle a + a', y \rangle \le \langle a + a', x_0 \rangle$이고, 등호는 정확히 $y$가 두 함수를 모두 최대로 할 때 성립하므로 $F \cap F' = \operatorname{Fc}_K(a + a')$이다.

$P$, $Q$가 노출면이고 $P \cap Q \ne \emptyset$이면 $P \cap Q$는 노출면이므로 꼭짓점, 모서리, 면 가운데 하나이다. $P$와 $Q$가 서로 다른 모서리라 하자. (3)에 의해 모서리는 그 두 꼭짓점으로 정해지므로 $P \cap Q$에 드는 꼭짓점은 많아야 하나이고, (1)과 (3)에 의해 $P \cap Q$는 한 꼭짓점이다. $P$와 $Q$가 서로 다른 면인 경우는 (ii) 뒤에 보인다.

(ii) $F = \operatorname{Fc}_K(a)$가 면이면 $a$를 $\lVert a \rVert^{-1}a$로 바꾸어도 $F$는 그대로이므로 $a$가 단위벡터라 해도 된다. $F$에서 $\langle a, x \rangle$가 일정하므로 $\operatorname{Dir} F \subseteq \{x : \langle a, x \rangle = 0\}$이고, 두 공간의 차원이 $2$이므로 같다. $F = \operatorname{Fc}_K(a')$인 단위벡터 $a'$도 $\operatorname{Dir} F$와 수직이므로 $a' = a$이거나 $a' = -a$이다. $a' = -a$이면 (i)의 첫머리와 같이 모순이다. 따라서 $n = a$는 하나뿐이다. $F$를 품는 평면의 법선은 $\operatorname{Dir} F$와 수직이므로 그 평면은 $H(n, \beta)$, $\beta = \max_{x \in K}\langle n, x \rangle$이고 $K \cap H(n, \beta) = F$이다.

이제 $P$와 $Q$가 만나는 두 면이고 $P \cap Q$가 면이라 하자. $\operatorname{Dir}(P \cap Q)$는 $\operatorname{Dir} P$와 $\operatorname{Dir} Q$에 포함되고([[direction-space-of-a-convex-set|방향공간과 차원]]의 (2)) 차원이 $2$이므로 셋은 같다. $P$, $Q$의 바깥 단위법선은 같거나 서로의 $-1$배이고, 뒤의 것은 $P \cap Q \ne \emptyset$이라 (i)의 첫머리와 같이 불가능하다. 따라서 $P = Q$이다. 곧 서로 다른 두 면의 교집합은 면이 아니다.

**5의 증명.** $E = \operatorname{Fc}_K(a)$라 하고 $p \in E$를 잡자. $W = \{x : x \perp \operatorname{Dir} E\}$는 $2$차원이고 $a \in W$이다. $a$와 수직인 $b \in W$, $b \ne 0$을 잡으면 $a$, $b$는 $W$의 기저이다. $S = V - E$라 하자. $V$는 직선에 포함되지 않으므로 $S \ne \emptyset$이다. $s \in S$에 대하여
$$
\begin{aligned}
h(s) &= -\langle a, s - p \rangle, \\
k(s) &= \langle b, s - p \rangle
\end{aligned}
$$
라 하면 $h(s) > 0$이다. $c = xa + yb$가 $0$이 아닌 $W$의 벡터라 하자. $\langle c, \cdot \rangle$는 $E$에서 일정하므로, $E \subseteq \operatorname{Fc}_K(c)$인 것은 정확히 모든 $s \in S$에서 $\langle c, s - p \rangle \le 0$일 때, 곧
$$
y\,k(s) \le x\,h(s) \qquad (s \in S)
$$
일 때이다. 이때 $\operatorname{Fc}_K(c)$가 면인 것은 정확히 어떤 $s \in S$에서 등호가 성립할 때이다. 등호가 성립하는 $s$가 없으면 $V \cap \operatorname{Fc}_K(c) = V \cap E$이고 $\operatorname{Fc}_K(c) = E$이다. 등호가 성립하는 $s$가 있으면 $\operatorname{Fc}_K(c)$에 꼭짓점이 셋 이상 있으므로 (3)에 의해 면이다.

$m = \max_{s \in S} k(s)/h(s)$, $m' = \min_{s \in S} k(s)/h(s)$라 하자. $y = 0$이면 $x \ne 0$이므로 등호는 성립하지 않는다. $y > 0$이면 부등식은 $x \ge ym$이고, 등호가 성립하는 $s$가 있는 것은 정확히 $x = ym$일 때이다. $y < 0$이면 부등식은 $x \ge ym'$이고, 등호가 성립하는 $s$가 있는 것은 정확히 $x = ym'$일 때이다. 따라서 조건에 맞는 $c$는 정확히 $c_{+} = ma + b$의 양의 배수와 $c_{-} = -m'a - b$의 양의 배수이다. $b$의 계수의 부호가 다르므로 $c_{+}$와 $c_{-}$는 서로의 양의 배수가 아니다.

$E$를 품는 면 $F$의 바깥 단위법선은 $\operatorname{Dir} F \supseteq \operatorname{Dir} E$와 수직이므로 $W$에 든다. 그러므로 $E$를 품는 면의 바깥 단위법선은 정확히 $c_{+}$와 $c_{-}$ 방향의 단위벡터 둘이고, (4)의 (ii)에 의해 면은 정확히 둘이다. 두 면의 교집합은 (4)의 (i)에 의해 $E$를 품는 모서리나 꼭짓점이므로 $E$이다.

**6의 증명.** $n$을 $F$의 바깥 단위법선이라 하고 $W = \operatorname{Dir} F$라 하자. $c \in W$, $c \ne 0$에 대하여
$$
\begin{aligned}
F_c = \{x \in F :\ &\text{모든 } y \in F\text{에서} \\
&\langle c, y \rangle \le \langle c, x \rangle\}
\end{aligned}
$$
로 둔다. 먼저 $K$의 노출면 $E$가 $E \subseteq F$이고 $E \ne F$인 것은 정확히 어떤 $c \in W$, $c \ne 0$에서 $E = F_c$일 때임을 보인다.

$c \in W$, $c \ne 0$이라 하자. $\alpha = \max_{x \in K}\langle n, x \rangle$, $\beta = \max_{x \in F}\langle c, x \rangle$, $M = \max_{x \in K}\langle c, x \rangle$라 하고, $\delta$를 $v \in V - F$에서의 $\alpha - \langle n, v \rangle$의 최솟값이라 하면 $\delta > 0$이다. $V$는 평면에 포함되지 않으므로 $V - F \ne \emptyset$이다. $\varepsilon(M - \beta) < \delta$인 $\varepsilon > 0$을 잡자. $v \in V - F$이면
$$
\begin{aligned}
\langle n + \varepsilon c, v \rangle &\le \alpha - \delta + \varepsilon M \\
&< \alpha + \varepsilon\beta
\end{aligned}
$$
이고, $v \in V \cap F$이면 $\langle n + \varepsilon c, v \rangle = \alpha + \varepsilon\langle c, v \rangle \le \alpha + \varepsilon\beta$이며 등호는 정확히 $v \in F_c$일 때 성립한다. $n + \varepsilon c \ne 0$이므로 $V \cap \operatorname{Fc}_K(n + \varepsilon c) = V \cap F_c$이다. 극점의 (4)와 선형함수의 최댓값과 극점의 (3)을 $F$에 쓰면 $F_c = \operatorname{conv}(F_c \cap \operatorname{ext} F) = \operatorname{conv}(V \cap F_c)$이므로 $\operatorname{Fc}_K(n + \varepsilon c) = F_c$이다. $\langle c, \cdot \rangle$는 $F_c$에서 일정하고 $c \in \operatorname{Dir} F$이므로 방향공간과 차원의 (4)에 의해 $\dim F_c \le 1$이고 $F_c \ne F$이다.

거꾸로 $E = \operatorname{Fc}_K(a) \subseteq F$이고 $E \ne F$라 하자. $c = a - \langle a, n \rangle n \in W$이다. $F$에서 $\langle a, x \rangle$와 $\langle c, x \rangle$의 차는 일정하고 $E \subseteq F$이므로 $E$는 $F$에서 $\langle c, x \rangle$가 최대인 점들의 집합이다. $c = 0$이면 $E = F$가 되어 모순이므로 $c \ne 0$이고 $E = F_c$이다.

이제 $v \in V \cap F$라 하자. $\{v\}$는 노출면이고 $F$와 다르므로 $\{v\} = F_{a}$인 $a \in W$, $a \ne 0$이 있다. $a$와 수직인 $b \in W$, $b \ne 0$을 잡고 $S = V \cap F - \{v\}$라 하자. $F$는 한 점이 아니므로 $S \ne \emptyset$이다. $s \in S$에서 $h(s) = -\langle a, s - v \rangle > 0$, $k(s) = \langle b, s - v \rangle$로 두고 (5)의 증명의 계산을 그대로 하면, $c \in W$, $c \ne 0$ 가운데 $v \in F_c$이고 $F_c \ne \{v\}$인 것은 정확히 $c_{+} = ma + b$의 양의 배수와 $c_{-} = -m'a - b$의 양의 배수이다. $\dim F_c \le 1$이므로 $v \in E \subseteq F$인 모서리는 정확히 $F_{c_{+}}$와 $F_{c_{-}}$이다.

이 둘이 같은 모서리 $E$라 하자. $\operatorname{Dir} E$는 $c_{+}$, $c_{-}$와 모두 수직이고 $W$ 안에서 $1$차원이므로 $c_{-} = \lambda c_{+}$인 실수 $\lambda$가 있고, $b$의 계수를 비교하면 $\lambda = -1$이다. 그러면 $c = c_{+}$에 대하여 $F_c = F_{-c}$이고 $\langle c, x \rangle$는 $F$에서 일정하다. $c$는 $\operatorname{Dir} F = W$와 수직이면서 $W$에 들므로 $c = 0$이 되어 모순이다. 따라서 정확히 둘이다.

**7의 증명.** 면 $F$를 하나 잡고 $v \in E \subseteq F$인 꼭짓점과 모서리의 짝 $(v, E)$를 센다. 모서리마다 꼭짓점이 둘이고(3) 꼭짓점마다 모서리가 둘이므로(6) $F$의 꼭짓점과 모서리의 개수는 같다. $F$는 $V \cap F$의 볼록 껍질이고 차원이 $2$이므로 $|V \cap F| \ge 3$이다.

꼭짓점 $v$를 하나 잡고 $v \in E \subseteq F$인 모서리와 면의 짝 $(E, F)$를 센다. $v$를 품는 모서리마다 면이 둘이고(5) $v$를 품는 면마다 모서리가 둘이므로(6) 두 개수는 같다. 이 수를 $q$라 하자.

먼저 $q \ge 1$이다. $\{v\} = \operatorname{Fc}_K(a)$라 하고 $a$와 수직인 $b \ne 0$을 아무것이나 잡자. $s \in V - \{v\}$에서 $h(s) = -\langle a, s - v \rangle > 0$, $k(s) = \langle b, s - v \rangle$라 하고 $m = \max k(s)/h(s)$, $c = ma + b$로 두면 $c \ne 0$이고 $\langle c, s - v \rangle = k(s) - m\,h(s) \le 0$이며 어떤 $s$에서 등호가 성립한다. 따라서 $\operatorname{Fc}_K(c)$는 $v$와 다른 꼭짓점 하나를 함께 품는 모서리나 면이다. 면이면 (6)에 의해 $v$를 품는 모서리도 있다.

$v$를 품는 모서리가 있으면 그것을 품는 면이 있고(5), 그 면에는 $v$를 품는 모서리가 둘 있으므로 $q \ge 2$이다. $q = 2$라 하고 $v$를 품는 모서리를 $E_1$, $E_2$, 면을 $F_1$, $F_2$라 하자. (6)에 의해 $E_1$과 $E_2$는 $F_1$에도 $F_2$에도 포함된다. 그러면 $E_1 \cup E_2 \subseteq F_1 \cap F_2$인데 $F_1 \cap F_2$는 꼭짓점이나 모서리이므로 $E_1 = E_2$가 되어 모순이다. 따라서 $q \ge 3$이다.

**8의 증명.** $g = (A, b)$라 하자. $g(K) = \operatorname{conv} g(V)$이고([[convex-hull-of-a-set|볼록 껍질]]의 (4)) $g$는 평면을 평면으로 보내므로 $g(K)$는 볼록다면체이다. $A$는 [[orthogonal-matrix|직교행렬]]이므로 $\langle Aa, Ax + b \rangle = \langle a, x \rangle + \langle Aa, b \rangle$이고, 따라서 $x$가 $K$에서 $\langle a, \cdot \rangle$를 최대로 하는 것은 정확히 $g(x)$가 $g(K)$에서 $\langle Aa, \cdot \rangle$를 최대로 할 때이다. $\operatorname{Dir} g(F) = \{Ax : x \in \operatorname{Dir} F\}$이므로 차원은 그대로이다. $rK = \operatorname{conv}(rV)$이고 $\langle a, rx \rangle = r\langle a, x \rangle$이므로 $r$배도 그렇다. $g^{-1}$과 $r^{-1}$배가 거꾸로 옮기므로 일대일이다. $K$는 볼록이고 $K = \operatorname{conv} V$이므로 도형의 대칭변환군의 (5)에 의해 $\operatorname{Fig}(K) = \operatorname{Fig}(V)$이고, 같은 항목의 (3)에 의해 유한군이다.

**9의 증명.** 도형의 대칭변환군의 (4)에 의해 $\operatorname{Fig}(V)$의 원소는 $o$를 고정한다. $x \in \operatorname{Fc}_K(a)$이면 모든 $v \in V$에서 $\langle a, v \rangle \le \langle a, x \rangle$이고, (가)와 (1)에 의해 부등호가 엄격한 $v$가 있다. 평균을 내면 $\langle a, o \rangle < \langle a, x \rangle$이다. 면 $F$를 품는 평면은 $H(n, \beta)$이고 $\langle n, o \rangle < \beta$이므로 $o$는 그 평면에 들지 않는다.

$c_F$는 $V \cap F$의 볼록 결합이므로 $F$에 든다. $E \subseteq F$가 모서리이면 (6)의 증명에서처럼 $E = F_c$인 $c \in \operatorname{Dir} F$, $c \ne 0$이 있다. $\langle c, \cdot \rangle$의 $F$에서의 최댓값을 $\beta$라 하면 $E$를 품는 직선 위에서 $\langle c, x \rangle = \beta$이다. $V \cap F$의 점은 $3$개 이상이고 그 가운데 $E$에 드는 것은 둘이므로 $\langle c, v \rangle < \beta$인 $v \in V \cap F$가 있고, 평균을 내면 $\langle c, c_F \rangle < \beta$이다. 따라서 그 직선은 $c_F$를 지나지 않는다. 마지막 말은 (8)과, 강체 운동이 평균을 평균으로 보낸다는 유한한 강체 운동의 군은 한 점을 고정한다의 (2)이다.

**10의 증명.** $E = \operatorname{Fc}_K(a)$가 $v$를 품는 모서리이고 $y$가 $E$의 다른 꼭짓점이라 하자. $y - v = \sum_{i=1}^{k} t_i(w_i - v)$이고 $t_i \ge 0$이라 하자. $\langle a, y - v \rangle = 0$이고 모든 $i$에서 $\langle a, w_i - v \rangle \le 0$이므로 $t_i > 0$인 $i$에서는 $\langle a, w_i - v \rangle = 0$이다. $y \ne v$이므로 그런 $i$가 있고, 이때 $w_i \in E$이다. $w_i$는 $v$와 다른 $E$의 꼭짓점이므로 (3)에 의해 $w_i = y$이고 $E = \operatorname{conv}\{v, w_i\}$이다.
:::

## 예시와 반례

:::example[정육면체]
$K = \{x : -1 \le x_i \le 1\ (i = 1, 2, 3)\}$이라 합시다. $\langle a, x \rangle = a_1x_1 + a_2x_2 + a_3x_3$이 가장 커지려면 $a_i > 0$인 자리에서 $x_i = 1$, $a_i < 0$인 자리에서 $x_i = -1$이어야 하고, $a_i = 0$인 자리는 아무 값이나 됩니다. 그래서 $a$의 성분 가운데 $0$이 없으면 꼭짓점, 하나이면 모서리, 둘이면 면입니다. 부호를 세면 꼭짓점은 $8$개, 모서리는 $3 \cdot 4 = 12$개, 면은 $3 \cdot 2 = 6$개입니다. 모서리 $\{(1, 1, t) : -1 \le t \le 1\}$을 품는 면은 $x_1 = 1$인 것과 $x_2 = 1$인 것, 둘입니다.
:::

:::example[정사각뿔]
$(\pm1, \pm1, 0)$과 $(0, 0, 1)$의 볼록 껍질에서는 꼭대기에 모서리 넷과 면 넷이 모이고, 밑면의 꼭짓점에는 모서리 셋과 면 셋이 모입니다. (7)은 꼭짓점 하나마다 두 개수가 같다는 말이고, 꼭짓점이 바뀌면 그 수는 달라질 수 있습니다.
:::

:::counterexample[면의 가운데를 지나는 선분]
정육면체의 면 $x_3 = 1$의 대각선 $\operatorname{conv}\{(1, 1, 1), (-1, -1, 1)\}$은 두 꼭짓점을 잇지만 모서리가 아닙니다. 이 선분 위에서 최대가 되는 일차식은 가운데 점 $(0, 0, 1)$에서도 최대이므로 $a_1 = a_2 = 0$이고, 그러면 면 전체에서 최대입니다.
:::

:::counterexample[평면도형]
한 평면에 든 정사각형은 유계인 다면체이지만 여기서 말하는 볼록다면체가 아닙니다. $a$를 그 평면의 법선으로 잡으면 $\langle a, x \rangle$가 도형 전체에서 일정하고, $a$로도 $-a$로도 정사각형 전체가 최대인 점들의 집합입니다. 면의 바깥 단위법선이 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[볼록다면체의 꼭짓점, 모서리, 면의 개수가 $n_0$, $n_1$, $n_2$이면 $2n_1 \ge 3n_0$이고 $2n_1 \ge 3n_2$인 까닭은 무엇인가?]
$v \in E$인 짝은 모서리마다 둘이므로 $2n_1$개이고, 꼭짓점마다 셋 이상이므로 $3n_0$개 이상입니다. $E \subseteq F$인 짝도 모서리마다 둘이므로 $2n_1$개이고, 면마다 셋 이상이므로 $3n_2$개 이상입니다.
:::

:::check[(5)의 증명에서 $m = m'$이면 어떤 일이 생기는가?]
$c_{-} = -c_{+}$이 되고, $E$에 들지 않는 꼭짓점이 모두 $E$와 함께 한 평면에 놓입니다. $K$가 평면에 포함되므로 볼록다면체에서는 이런 일이 없습니다. 증명에서 이 경우를 따로 지우지 않아도 되는 것은, $c_{+}$와 $c_{-}$가 서로의 양의 배수가 아니라는 것만 썼기 때문입니다.
:::

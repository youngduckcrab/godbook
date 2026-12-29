---
title: 면 순서격자의 예
title_en: Examples of Face Lattices
aliases: [단체의 면 순서격자, 정육면체와 교차다포체의 극쌍대, 정다면체의 극쌍대, 4차원 순환 다포체의 면의 수, face lattice of a simplex, polar of the cube, polar of a regular polyhedron]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B10"]
level: undergrad
summary: "단체의 면 순서격자는 꼭짓점의 집합의 부분집합 전체이고, 중심이 원점인 정육면체와 교차다포체는 서로 극쌍대이다. 중심이 원점인 정다면체의 극쌍대는 면의 중심으로 만든 쌍대 다면체를 몇 배 한 것이다. 4차원 순환 다포체는 꼭짓점이 여섯 개 이상이면 단체가 아닌데도 어느 두 꼭짓점이나 모서리로 이어진다."
requires: [partial-order, number-of-subsets-of-given-size, double-counting, maximum-of-finite-set, standard-inner-product, euclidean-group, orthogonal-complement, geometric-simplex, polytope, face-of-a-polytope, faces-by-active-inequalities, facets-of-a-polytope, polytope-face-examples, faces-of-a-convex-polyhedron, regular-polyhedron, regular-polyhedra-examples, five-regular-polyhedra, face-lattice-of-a-polytope, polar-of-a-polytope, simple-and-simplicial-polytopes, cyclic-polytope, gale-evenness-condition]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절 Example 5.1.2, p.82, 'Polar polytopes', p.83"
    checked: original
    note: "출처는 정육면체와 교차다포체를 부등식과 꼭짓점으로 나란히 적고, 둘의 닮은 점이 극쌍대의 한 예라고 적는다. (2)의 앞부분이 그 내용이다."
  - ref: gallier-convex-sets
    loc: "4.1 절, Proposition 4.4 의 Remark 다음 문장, p.47; 7.4 절 Proposition 7.10 과 그 아래 문단, p.131–132"
    checked: original
    note: "p.47 은 단체의 극쌍대가 단체이고 n-cube 의 극쌍대가 n-cross polytope 라는 것의 확인을 독자에게 맡긴다. 뒤의 것이 (2)이고, 앞의 것이 확인 질문 '단체의 극쌍대'의 내용이다. 출처는 차원이 4 이상인 순환 다포체에서 어느 두 꼭짓점도 이웃한다는 것을 적으며, 이것이 (4)의 모서리에 대한 내용이다. 이 항목은 4차원의 패싯의 수를 게일의 짝수 조건으로 센다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 4 의 첫머리, p.47; 4.1 절, p.49"
    checked: original
    note: "p.49 는 4차원 순환 다포체의 면의 수를 n 의 식으로 증명 없이 적으며, (4)의 네 식과 같다. p.47 은 n = 5, 7, 9 인 경우의 수를 적고, 예시 '꼭짓점이 일곱 개와 여덟 개인 4차원 순환 다포체'의 n = 5, 7 인 경우와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $d$는 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]]을 준다. [[polytope|다포체]], 면과 패싯([[face-of-a-polytope|다포체의 면]]), 면 순서격자 $\mathscr{F}(P)$와 "조합적으로 같다"([[face-lattice-of-a-polytope|면 순서격자]]), [[polar-of-a-polytope|극쌍대]] $P^{\triangle}$, [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]], [[geometric-simplex|기하적 단체]]는 각 항목의 것이다. $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이다.

1. (단체) $P \subseteq \mathbb{R}^n$이 다포체라 하자.
   - (i) $P$가 기하적 단체이면 $F$를 $F \cap \operatorname{ext} P$로 보내는 함수는 $\mathscr{F}(P)$에서, 포함 관계로 순서를 준 $\operatorname{ext} P$의 부분집합 전체의 집합으로의 순서동형사상이다.
   - (ii) $P'$이 기하적 단체일 때, $P$와 $P'$이 조합적으로 같은 것은 정확히 $P$가 $\dim P = \dim P'$인 기하적 단체일 때이다.
2. (정육면체와 교차다포체) 모든 $i$에서 $-1 \le x_i \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합을 $K_d$라 하고, $O_d = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$를 [[polytope-face-examples|교차다포체]]라 하자. $K_d$와 $O_d$는 원점을 내부에 품은 $d$차원 다포체이고
   $$
   K_d^{\triangle} = O_d, \qquad O_d^{\triangle} = K_d
   $$
   이다. $K_d$는 단순 다포체이고 $O_d$는 단체 다포체이다. $d \ge 3$이면 $K_d$와 $O_d$는 조합적으로 같지 않다.
3. (정다면체) $K \subseteq \mathbb{R}^3$이 중심이 $0$인 [[regular-polyhedron|정다면체]]이고, 면 $F$마다 $c_F$는 $F$에 드는 꼭짓점들의 평균([[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]), $K^{\ast} = \operatorname{conv}\{c_F : F\text{는 } K\text{의 면}\}$은 $K$의 [[regular-polyhedra-examples|쌍대 다면체]]라 하자. 그러면 $0 \in \operatorname{Int} K$이고, $\lVert c_F \rVert$는 $F$와 상관없는 양수이다. 이 수를 $\rho$라 하면
   $$
   K^{\triangle} = \{\rho^{-2}y : y \in K^{\ast}\}
   $$
   이다.
4. ($4$차원 순환 다포체) $T \subseteq \mathbb{R}$가 유한집합이고 $|T| = n \ge 5$라 하자. [[cyclic-polytope|순환 다포체]] $C_4(T)$의 $k$차원 면의 수를 $f_k$라 하면
   $$
   \begin{aligned}
   f_0 &= n, & f_1 &= \tfrac{n(n - 1)}{2}, \\
   f_2 &= n(n - 3), & f_3 &= \tfrac{n(n - 3)}{2}
   \end{aligned}
   $$
   이다. 어느 두 꼭짓점의 볼록 껍질도 $C_4(T)$의 모서리이다. $n \ge 6$이면 $C_4(T)$는 기하적 단체가 아니다.
:::

:::english
$n$ and $d$ are natural numbers, and $\mathbb{R}^n$, $\mathbb{R}^d$ carry the standard inner product. Polytopes, faces and facets, the face lattice $\mathscr{F}(P)$ and "combinatorially isomorphic", the polar $P^{\triangle}$, simple and simplicial polytopes, and geometric simplices are those of the respective entries. $\operatorname{ext} P$ is the set of all vertices of $P$.

1. (Simplices) Let $P \subseteq \mathbb{R}^n$ be a polytope.
   - (i) If $P$ is a geometric simplex, the function sending $F$ to $F \cap \operatorname{ext} P$ is an order isomorphism from $\mathscr{F}(P)$ to the set of all subsets of $\operatorname{ext} P$ ordered by inclusion.
   - (ii) If $P'$ is a geometric simplex, then $P$ and $P'$ are combinatorially isomorphic if and only if $P$ is a geometric simplex with $\dim P = \dim P'$.
2. (Cubes and cross-polytopes) Let $K_d$ be the set of all $x \in \mathbb{R}^d$ with $-1 \le x_i \le 1$ for all $i$, and let $O_d = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$ be the cross-polytope. $K_d$ and $O_d$ are $d$-dimensional polytopes with the origin in the interior, and
   $$
   K_d^{\triangle} = O_d, \qquad O_d^{\triangle} = K_d.
   $$
   $K_d$ is a simple polytope and $O_d$ is a simplicial polytope. If $d \ge 3$, then $K_d$ and $O_d$ are not combinatorially isomorphic.
3. (Regular polyhedra) Let $K \subseteq \mathbb{R}^3$ be a regular polyhedron with center $0$. For each face $F$ let $c_F$ be the mean of the vertices in $F$, and let $K^{\ast} = \operatorname{conv}\{c_F : F \text{ is a face of } K\}$ be the dual polyhedron of $K$. Then $0 \in \operatorname{Int} K$, and $\lVert c_F \rVert$ is a positive number not depending on $F$. If this number is $\rho$, then
   $$
   K^{\triangle} = \{\rho^{-2}y : y \in K^{\ast}\}.
   $$
4. (Cyclic polytopes of dimension $4$) Let $T \subseteq \mathbb{R}$ be a finite set with $|T| = n \ge 5$. If $f_k$ is the number of $k$-dimensional faces of the cyclic polytope $C_4(T)$, then
   $$
   \begin{aligned}
   f_0 &= n, & f_1 &= \tfrac{n(n - 1)}{2}, \\
   f_2 &= n(n - 3), & f_3 &= \tfrac{n(n - 3)}{2}.
   \end{aligned}
   $$
   The convex hull of any two vertices is an edge of $C_4(T)$. If $n \ge 6$, then $C_4(T)$ is not a geometric simplex.
:::

## 직관

네 예는 면 순서격자가 무엇을 기억하고 무엇을 잊는지 보여 줍니다. 단체는 가장 빽빽한 경우입니다. 꼭짓점을 어떻게 고르든 면이 되므로, 면 순서격자는 친구 몇 명 가운데 모임에 부를 사람을 고르는 방법 전체와 같은 모양입니다.

정육면체의 부등식 $\pm x_i \le 1$에 나오는 벡터는 $\pm e_i$이고, 이것은 정팔면체의 꼭짓점입니다. 거꾸로 정팔면체의 부등식에 나오는 벡터는 정육면체의 꼭짓점 $(\pm1, \pm1, \pm1)$입니다. 극쌍대는 이렇게 부등식과 꼭짓점의 자리를 바꿉니다.

정다면체에서는 면의 가운데에 점을 찍어 새 정다면체를 만들 수 있었습니다. 극쌍대는 면의 가운데 대신 면의 부등식을 점으로 바꿉니다. 정의는 다르지만, 정다면체에서는 면의 부등식의 벡터가 원점에서 면의 가운데로 가는 방향이고 길이도 모두 같아서 두 도형의 차이는 크기뿐입니다. 치우친 다면체에서는 이런 일이 보장되지 않습니다.

마지막 예는 $3$차원의 경험이 $4$차원에서 통하지 않는다는 것을 말합니다. 꼭짓점이 백 개여도 어느 둘이나 모서리로 이어지는 $4$차원 다포체가 있습니다.

## 증명

:::idea
(2)와 (3)은 극쌍대의 꼭짓점이 패싯의 부등식이라는 것을 쓴다. (3)에서는 정다면체의 대칭변환이 $c_F$가 $F$에 수직임을 보장한다. (4)에서는 게일의 짝수 조건을 만족하는 네 원소의 집합을, 남은 원소 사이의 칸에 든 개수의 열로 바꾸어 센다.
:::

:::hint
(3)에서 $F$의 두 꼭짓점 $v$, $w$에 대하여 $g(v) = w$, $g(F) = F$인 대칭변환 $g$가 있습니다. $g$는 $0$과 $c_F$를 어디로 옮깁니까?
:::

:::hint
(4)에서 $T - S$의 원소를 작은 것부터 늘어놓으면 $S$의 원소 넷은 그 사이와 양 끝의 칸에 나뉘어 듭니다. 어느 칸의 수가 짝수여야 합니까?
:::

:::proof
**(1)의 증명.** (i) $P = \operatorname{conv} A$이고 $A$가 기하적으로 독립이라 하자. [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 $B$를 $\operatorname{conv} B$로 보내는 함수는 $A$의 부분집합 전체에서 $\mathscr{F}(P)$로의 전단사이고 두 방향으로 포함 관계를 지킨다. $0$차원 면은 $a \in A$에 대한 $\{a\}$이므로 $\operatorname{ext} P = A$이다. $a \in A$가 $\operatorname{conv} B$에 드는 것은 $\operatorname{conv}\{a\} \subseteq \operatorname{conv} B$, 곧 $a \in B$와 같은 말이므로 $\operatorname{conv} B \cap A = B$이다. 따라서 (i)의 함수는 이 전단사의 역함수이고 순서동형사상이다.

(ii) $P$와 $P'$이 조합적으로 같으면 면 순서격자의 (4)의 (i)에 의해 차원과 꼭짓점의 수가 같다. 다포체의 (3)의 (ii)에 의해 $|\operatorname{ext} P| = |\operatorname{ext} P'| = \dim P' + 1 = \dim P + 1$이고, 다시 같은 진술에 의해 $P$는 기하적 단체이다. 거꾸로 $P$와 $P'$이 차원이 같은 기하적 단체이면 $\operatorname{ext} P$와 $\operatorname{ext} P'$의 원소의 수가 같다. 그 사이의 전단사는 [[partial-order|포함 관계로 순서를 준]] 부분집합 전체 사이의 순서동형사상을 주므로, (i)에 의해 $\mathscr{F}(P)$와 $\mathscr{F}(P')$은 순서동형이다.

**(2)의 증명.** $x$에서의 값이 $2x - (1, \dots, 1)$인 단사인 아핀 사상은 $[0, 1]^d$를 $K_d$로 옮긴다. 단체, 정육면체, 교차다포체의 면의 (2)와 다포체의 (4)의 (ii)에 의해 $K_d$는 $d$차원 다포체이고, 꼭짓점은 모든 성분이 $1$이나 $-1$인 점 전체이다. $\lVert x \rVert < 1$이면 모든 $i$에서 $|x_i| < 1$이므로 $0 \in \operatorname{Int} K_d$이다.

극쌍대의 (1)에 의해 $K_d^{\triangle}$는 모든 $\varepsilon_1, \dots, \varepsilon_d \in \{1, -1\}$에서 $\varepsilon_1y_1 + \cdots + \varepsilon_dy_d \le 1$인 $y$ 전체의 집합이다. $y$를 정하면 왼쪽의 최댓값은 $|y_1| + \cdots + |y_d|$이므로, 이 집합은 $|y_1| + \cdots + |y_d| \le 1$인 $y$ 전체의 집합이고 단체, 정육면체, 교차다포체의 면의 (3)에 의해 $O_d$이다. 극쌍대의 (1)에 의해 $O_d$는 원점을 내부에 품은 다포체이고, (2)에 의해 $O_d^{\triangle} = K_d^{\triangle\triangle} = K_d$이다. 차원도 $d$이다.

단체, 정육면체, 교차다포체의 면의 (3)에 의해 $O_d$의 진면은 모두 기하적 단체이므로 $O_d$는 단체 다포체이다. 단순 다포체와 단체 다포체의 (5)의 (i)에 의해 $K_d = O_d^{\triangle}$는 단순 다포체이다. $d \ge 3$이면 꼭짓점이 $K_d$는 $2^d$개, $O_d$는 $2d$개이고 $2^d > 2d$이므로, 면 순서격자의 (4)의 (i)에 의해 둘은 조합적으로 같지 않다.

**(3)의 증명.** 다포체의 면의 (5)에 의해 $K$는 $3$차원 다포체이고 $K$의 면은 패싯과 같다. $V = \operatorname{ext} K$라 하자. 아래에서 (4), (6), (7), (9)로 적는 것은 볼록다면체의 꼭짓점, 모서리, 면의 번호이다. (9)에 의해 $K$의 대칭변환 $g$는 $0$을 고정하고, [[euclidean-group|유클리드 군]]의 원소여서 거리를 지키므로, 모든 $x$에서 $\lVert g(x) \rVert = \lVert x \rVert$이고 $g(c_F) = c_{g(F)}$이다. (6)과 (7)에 의해 면 $F$와 $v \in V \cap F$마다 $v \in E \subseteq F$인 모서리 $E$가 있고 $V \cap F$는 공집합이 아니다. $K$가 정다면체이므로 다음 둘이 성립한다.

- $F$, $F'$이 면이면 $g(F) = F'$인 대칭변환 $g$가 있다. 따라서 $\lVert c_F \rVert = \lVert c_{F'} \rVert$이다.
- $F$가 면이고 $v, w \in V \cap F$이면 $g(v) = w$, $g(F) = F$인 대칭변환 $g$가 있다. $g(c_F) = c_F$이므로 $\lVert v \rVert = \lVert w \rVert$이고 $\lVert v - c_F \rVert = \lVert w - c_F \rVert$이다.

첫째에 의해 $\rho = \lVert c_F \rVert$는 $F$와 상관없다. (9)에 의해 $0$은 $F$를 품는 평면에 들지 않고 $c_F \in F$이므로 $c_F \ne 0$, 곧 $\rho > 0$이다.

면 $F$를 정하자. $v \in V \cap F$이면
$$
2\langle v, c_F \rangle = \lVert v \rVert^2 + \lVert c_F \rVert^2 - \lVert v - c_F \rVert^2
$$
이고 오른쪽은 $v \in V \cap F$와 상관없다. $F = \operatorname{conv}(V \cap F)$이므로 $\langle x, c_F \rangle$는 $F$ 위에서 일정하고, $c_F \in F$에서의 값은 $\rho^2$이다. 따라서 $c_F$는 $\operatorname{Dir} F$에 직교한다. (4)의 (ii)의 바깥 단위법선 $\nu$에 대하여 $\operatorname{Dir} F = \{x : \langle \nu, x \rangle = 0\}$이므로 [[orthogonal-complement|직교여공간]]을 두 번 취하면 돌아온다는 것에서 $c_F = \lambda\nu$인 실수 $\lambda$가 있다. $F = \operatorname{Fc}_K(\nu)$이고 $K$의 중심이 $0$이므로 (9)에 의해 $0 = \langle \nu, 0 \rangle < \langle \nu, c_F \rangle = \lambda$이다. 따라서 $F = \operatorname{Fc}_K(c_F)$이고, $K$ 위에서 $\langle c_F, x \rangle$의 최댓값은 $\rho^2$이다. 곧 $a_F = \rho^{-2}c_F$로 두면 모든 $x \in K$에서 $\langle a_F, x \rangle \le 1$이고 모든 $x \in F$에서 등호이다.

$K$의 패싯마다 패싯의 (1)의 (i)의 부등식 $\langle a_i, x \rangle \le \beta_i$를 잡으면 (9)에 의해 $0 = \langle a_i, 0 \rangle < \beta_i$이다. [[facets-of-a-polytope|패싯]]의 (1)의 (ii)에 의해 $0 \in \operatorname{Int} K$이다. 이제 극쌍대의 (4)의 (ii)와 (i)에 의해 $\operatorname{ext} K^{\triangle} = \{\rho^{-2}c_F : F\text{는 } K\text{의 면}\}$이고, $K^{\triangle}$는 이 집합의 볼록 껍질이다. 다포체의 (4)의 (i)을 $\rho^{-2}$배하는 선형사상에 쓰면 이것은 $\{\rho^{-2}y : y \in K^{\ast}\}$이다.

**(4)의 증명.** $P = C_4(T)$라 하자. $\dim P = 4$이고 순환 다포체의 (3)에 의해 $P$는 꼭짓점이 $n$개인 단체 다포체이다. 순환 다포체의 (4)를 $k = 2$에 쓰면 어느 두 꼭짓점의 볼록 껍질도 모서리이고 $f_1 = C(n, 2) = \tfrac{n(n - 1)}{2}$이다. $n \ge 6$이면 꼭짓점이 $\dim P + 1 = 5$개보다 많으므로 $P$는 기하적 단체가 아니다.

*패싯의 수.* [[gale-evenness-condition|게일의 짝수 조건]]의 (2)에 의해 $f_3$은 이 조건을 만족하고 $|S| = 4$인 $S \subseteq T$의 수이다. $T$의 원소를 [[maximum-of-finite-set|작은 것부터]] $t_1 < \cdots < t_n$이라 하고 $r = n - 4 \ge 1$이라 하자. $|S| = 4$일 때 $T - S$의 원소를 $u_1 < \cdots < u_r$라 하고, $u_1$보다 작은 $S$의 원소의 수를 $g_0$, $1 \le i \le r - 1$이면 $u_i$와 $u_{i+1}$ 사이에 있는 $S$의 원소의 수를 $g_i$, $u_r$보다 큰 $S$의 원소의 수를 $g_r$라 하자. $g_0 + g_1 + \cdots + g_r = 4$이고, $u_i$는 $T$에서 $g_0 + \cdots + g_{i-1} + i$번째 원소이다. 따라서 $S$는 열 $(g_0, \dots, g_r)$로 정해지고, 합이 $4$인 $0$ 이상의 정수의 열은 모두 이렇게 나온다.

$i < j$이면 $u_i$와 $u_j$ 사이에 있는 $S$의 원소의 수는 $g_i + \cdots + g_{j-1}$이다. 따라서 게일의 짝수 조건은 $1 \le i \le r - 1$인 모든 $i$에서 $g_i$가 짝수라는 것과 같다. 이때 $g_0 + g_r$도 짝수이므로 다음 두 경우로 나뉜다.

- $g_0$과 $g_r$가 모두 짝수인 경우. $g_i = 2h_i$로 쓰면 $(h_0, \dots, h_r)$는 합이 $2$인 $0$ 이상의 정수 $r + 1$개의 열이다. 한 자리가 $2$인 것이 $r + 1$개, 두 자리가 $1$인 것이 $C(r + 1, 2) = \tfrac{(r + 1)r}{2}$개이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)).
- $g_0$과 $g_r$가 모두 홀수인 경우. $g_0 = 2h_0 + 1$, $g_r = 2h_r + 1$, 나머지는 $g_i = 2h_i$로 쓰면 $(h_0, \dots, h_r)$는 합이 $1$인 $0$ 이상의 정수의 열이고 $r + 1$개이다.

모두 더하면
$$
\begin{aligned}
f_3 &= 2(r + 1) + \frac{(r + 1)r}{2} \\
&= \frac{(r + 1)(r + 4)}{2} = \frac{n(n - 3)}{2}
\end{aligned}
$$
이다.

*$2$차원 면의 수.* $D$가 $2$차원 면, $G$가 패싯이고 $D \subseteq G$인 순서쌍 $(D, G)$를 센다. $\dim D = \dim P - 2$이므로 패싯의 (4)의 (i)에 의해 $D$마다 $G$가 정확히 $2$개이다. $G$는 $3$차원 기하적 단체이고, [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 $G$에 포함되는 $P$의 면은 $G$의 면이므로, 단체, 정육면체, 교차다포체의 면의 (1)에 의해 $G$마다 $D$가 $C(4, 3) = 4$개이다. [[double-counting|두 가지로 세기]]의 (5)에 의해 $2f_2 = 4f_3$이고 $f_2 = 2f_3 = n(n - 3)$이다.
:::

## 예시와 반례

:::example[정사면체의 극쌍대]
$K = \operatorname{conv}\{v_1, v_2, v_3, v_4\}$이고 $v_1 = (1, 1, 1)$, $v_2 = (1, -1, -1)$, $v_3 = (-1, 1, -1)$, $v_4 = (-1, -1, 1)$이라 합시다. 이것은 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 (2)의 정사면체로 중심이 $0$입니다. $v_1$을 뺀 세 꼭짓점의 평균은 $-\tfrac{1}{3}v_1$이고, 다른 면에서도 같으므로 $K^{\ast} = -\tfrac{1}{3}K$입니다. $\rho^2 = \tfrac{1}{9} \cdot 3 = \tfrac{1}{3}$이므로 (3)에 의해 $K^{\triangle} = 3K^{\ast} = -K$입니다. $K^{\ast}$와 $K^{\triangle}$는 닮았지만 같은 집합이 아닙니다.
:::

:::example[꼭짓점이 일곱 개와 여덟 개인 4차원 순환 다포체]
(4)에 $n = 7$을 넣으면 꼭짓점, 모서리, $2$차원 면, 패싯의 수가 $7$, $21$, $28$, $14$입니다. $n = 8$이면 $8$, $28$, $40$, $20$입니다. $n = 5$이면 $5$, $10$, $10$, $5$로 $4$차원 단체의 수와 같습니다.
:::

:::counterexample[치우친 삼각형에서 면의 평균과 극쌍대]
(3)과 같은 관계가 아무 다포체에서나 성립하지는 않습니다. 평면에서 같은 일을 해 봅시다. $P = \operatorname{conv}\{(-1, -1), (2, -1), (-1, 1)\}$은 세 부등식 $x_1 \ge -1$, $x_2 \ge -1$, $2x_1 + 3x_2 \le 1$로 정해지고 원점을 내부에 품습니다. 세 모서리의 부등식을 오른쪽이 $1$인 꼴로 적으면 [[polar-of-a-polytope|극쌍대]]의 꼭짓점은 $(-1, 0)$, $(0, -1)$, $(2, 3)$입니다. 모서리마다 두 꼭짓점의 평균은 차례로 $(-1, 0)$, $\bigl(\tfrac{1}{2}, -1\bigr)$, $\bigl(\tfrac{1}{2}, 0\bigr)$입니다. $(2, 3)$은 세 평균 가운데 어느 것의 몇 배도 아니므로, 평균으로 만든 삼각형을 원점을 중심으로 몇 배 해도 극쌍대가 되지 않습니다.
:::

:::counterexample[패싯의 쌍이 모두 만나지는 않는 순환 다포체]
어느 두 꼭짓점이나 모서리로 이어진다고 해서 어느 두 패싯이나 $2$차원 면에서 만나는 것은 아닙니다. $n = 7$이면 패싯이 $14$개여서 패싯의 쌍은 $91$개인데 $2$차원 면은 $28$개뿐입니다. $2$차원 면마다 그것을 품는 패싯이 꼭 둘이므로, $2$차원 면을 함께 갖는 패싯의 쌍은 $28$개를 넘지 못합니다.
:::

## 확인 질문

:::check[4차원 정육면체의 모서리와 극쌍대]
$K_4$의 모서리는 $32$개입니다. $O_4$의 무엇이 $32$개라는 것을 알 수 있습니까?

---

$2$차원 면입니다. (2)에 의해 $O_4 = K_4^{\triangle}$이고, [[polar-of-a-polytope|극쌍대]]의 (3)에 의해 $K_4$의 $1$차원 면은 $O_4$의 $4 - 1 - 1 = 2$차원 면과 하나씩 짝이 됩니다.
:::

:::check[단체의 극쌍대]
$P \subseteq \mathbb{R}^n$이 원점을 내부에 품은 $n$차원 기하적 단체이면 $P^{\triangle}$와 $P$는 조합적으로 같습니까?

---

같습니다. [[polar-of-a-polytope|극쌍대]]의 (4)의 (i)에 의해 $P^{\triangle}$의 꼭짓점의 수는 $P$의 패싯의 수이고, (5)의 (ii)에 의해 그것은 $n + 1$입니다. $\dim P^{\triangle} = n$이므로 [[polytope|다포체]]의 (3)의 (ii)에 의해 $P^{\triangle}$도 $n$차원 기하적 단체이고, (1)의 (ii)에 의해 둘은 조합적으로 같습니다.
:::

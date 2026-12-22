---
title: 다면체의 극점
title_en: Extreme Points of a Polyhedron
aliases: [다면체의 꼭짓점, 등호가 되는 번호, 활성 제약, 행 번호 집합의 일차독립, vertices of a polyhedron, active constraints, extreme points of polyhedra]
kind: theorem
field: convex-geometry
msc: ["52B05", "90C05"]
level: undergrad
summary: 다면체 {x | Ax ≤ b} 의 점이 극점인 것은 정확히 그 점에서 등호가 되는 행들이 ℝⁿ 을 생성할 때이고, 극점은 언제나 일차독립인 n 개의 행이 정하는 연립방정식의 하나뿐인 해이다. 따라서 극점은 C(m, n) 개 이하이며, 공집합이 아닌 다면체에 극점이 있는 것은 정확히 A 의 계수가 n 일 때이다. x ≥ 0 이라는 조건을 함께 둔 다면체는 공집합이 아니면 언제나 극점을 갖는다.
requires: [finite-set, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, image-of-finite-set, well-ordering-principle, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, vector-space-over-a-field, real-number-arithmetic, order-properties-of-reals, absolute-value, maximum-of-finite-set, linear-independence, independent-and-spanning-bounds, dimension, basis, matrix, matrix-vector-product, transpose, invertible-matrix, one-sided-inverse-of-square-matrix, rank-of-a-matrix, row-rank-equals-column-rank, determinant-and-invertibility, cramers-rule, standard-inner-product, inner-product-space, componentwise-order-on-rn, rn-identifications-and-concatenation, convex-set, polyhedron, extreme-point]
proof: full
sources:
  - ref: forsgren-wright-lp-optimality
    loc: "4. Vertices and their properties, Definition 4.1 과 그 아래 문단들, p.5; 증명 방법은 Lemma 4.4 의 증명, pp.6–7"
    checked: original
    note: "출처는 조건을 등식 A_E x = b_E 와 부등식 A_I x ≥ b_I 를 함께 둔 꼴로 적고, 가능한 점에서 등식의 행과 등호가 되는 부등식의 행으로 만든 행렬의 계수가 n 일 때 그 점을 vertex 라고 정의한다. vertex 가 극점과 같은 말이라는 것은 다른 책을 인용해 적는다. 이 항목은 극점의 정의에서 출발해 그 조건을 (2)로 증명한다. A 의 계수가 n 보다 작으면 vertex 가 없다는 것((5)의 한 방향), vertex 가 정칙인 부분행렬의 연립방정식의 하나뿐인 해라는 것((3)), 개수가 m 개에서 n 개를 고르는 방법의 수 이하라는 것((4)), 등식 꼴의 문제는 가능하면 vertex 를 갖는다는 것((6)의 (iii))도 p.5 에 있다. (5)의 증명처럼 등호가 되는 행을 하나씩 늘려 가는 방법은 Lemma 4.4 의 증명의 절차와 같은 발상이고, 이 항목은 되풀이하는 대신 등호가 되는 번호가 가장 많은 점을 잡는다. 예시 '평면에서 부등식 하나로 정한 다면체'는 p.5 에서 변수가 둘이고 부등식이 x₁ + x₂ ≥ 1 하나여서 vertex 가 없는 문제와 같은 발상이고, 예시 '부등식 네 개로 정한 삼각형'의 점 (3, 0) 처럼 등호가 되는 부등식이 n 개보다 많은 극점을 출처는 degenerate vertex 라 부른다(p.5)."
  - ref: gallier-convex-sets
    loc: "4.1 Polyhedra, H-Polytopes and V-Polytopes, Definition 4.2 와 Proposition 4.6, pp.49–50; 4.2 The Equivalence of H-Polytopes and V-Polytopes, Theorem 4.7, p.50"
    checked: original
    note: "Proposition 4.6 은 내부가 공집합이 아닌 다면체에서 받침 초평면으로 정의한 꼭짓점(Definition 2.3, p.16)이 0차원 면과 같고((1)), 극점과도 같다((2))는 명제이다. 이 항목은 면과 받침 초평면을 쓰지 않고, 내부에 관한 가정도 두지 않는다. Theorem 4.7 은 유계인 다면체의 극점이 유한 개라는 것을 면이 유한 개라는 것에서 얻고, 이 항목의 (4)는 유계가 아닌 다면체에서도 성립한다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "3.1. Bases and Basic Points, p.5"
    checked: original
    note: "출처는 일차독립인 n 개의 행이 정하는 점 가운데 다면체에 드는 것이 정확히 꼭짓점(0차원 면)이라는 것을 증명 없이 적는다. (3)이 이에 해당한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이라 하자. $r_j \in \mathbb{R}^n$은 $A$의 $j$번째 행이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.
$$
P = \{x \in \mathbb{R}^n : Ax \le b\}
$$
는 [[polyhedron|다면체]]이고, 극점과 극점 전체의 집합 $\operatorname{ext} P$는 [[extreme-point|볼록집합의 극점]]의 것이다. [[polyhedron|다면체]]의 (2)의 (i)에 의해 $x \in P$인 것은 정확히 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$일 때이다.

**등호가 되는 번호.** $x \in P$일 때
$$
\begin{aligned}
I(x) = \{&j \in \{1, \dots, m\} : \\
&\langle r_j, x \rangle = b_j\}
\end{aligned}
$$
를 $x$에서 **등호가 되는 번호 집합**이라 한다. 이 집합은 $P$가 아니라 $A$, $b$와 $x$로 정해진다.

**행 번호 집합의 일차독립.** $S \subseteq \{1, \dots, m\}$이라 하자. **$S$의 행들이 일차독립**인 것은 정확히, $\sum_{i \in S} u(i)\,r_i = 0$인 함수 $u : S \to \mathbb{R}$가 모든 값이 $0$인 함수뿐일 때이다. 합은 덧셈군 $(\mathbb{R}^n, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다. $S = \emptyset$의 행들은 일차독립이다.

$S$가 원소를 $n$개 갖고 $h : \{1, \dots, n\} \to S$가 전단사이면, $i$번째 행이 $r_{h(i)}$인 $n \times n$ 행렬을 $A_h$로, $i$번째 값이 $b_{h(i)}$인 $\mathbb{R}^n$의 원소를 $b_h$로 쓴다. 다음이 성립한다.

1. (행들의 일차독립) $S \subseteq \{1, \dots, m\}$이라 하자.
   - (i) $k = |S|$이고 $h : \{1, \dots, k\} \to S$가 전단사이면, $S$의 행들이 일차독립인 것은 정확히 길이 $k$인 벡터의 열 $r_{h(1)}, \dots, r_{h(k)}$가 [[linear-independence|일차독립]]일 때이다. 따라서 $S$의 행들이 일차독립이면 $|S| \le n$이다.
   - (ii) $|S| = n$이고 $h : \{1, \dots, n\} \to S$가 전단사이면 다음 넷은 서로 같은 말이다.
     - (가) $S$의 행들이 일차독립이다.
     - (나) $A_h$는 [[invertible-matrix|가역]]이다.
     - (다) $\det A_h \ne 0$이다.
     - (라) $d \in \mathbb{R}^n$이고 모든 $i \in S$에서 $\langle r_i, d \rangle = 0$이면 $d = 0$이다.
   - (iii) $|S| = n$이고 $S$의 행들이 일차독립이면, 모든 함수 $\beta : S \to \mathbb{R}$에 대하여 모든 $i \in S$에서 $\langle r_i, x \rangle = \beta(i)$인 $x \in \mathbb{R}^n$이 정확히 하나 있고, 모든 $c \in \mathbb{R}^n$에 대하여 $c = \sum_{i \in S} u(i)\,r_i$인 함수 $u : S \to \mathbb{R}$가 정확히 하나 있다.
   - (iv) $J \subseteq \{1, \dots, m\}$이라 하자. "$d \in \mathbb{R}^n$이고 모든 $j \in J$에서 $\langle r_j, d \rangle = 0$이면 $d = 0$이다"가 성립하는 것은 정확히, $|S| = n$이고 행들이 일차독립인 $S \subseteq J$가 있을 때이다. $J = \{1, \dots, m\}$이면 이것은 정확히 $\operatorname{rank} A = n$일 때이다([[rank-of-a-matrix|행렬의 계수]]).
2. (극점의 판정) $x \in P$에 대하여 다음 셋은 서로 같은 말이다.
   - (가) $x$는 $P$의 극점이다.
   - (나) $d \in \mathbb{R}^n$이고 모든 $j \in I(x)$에서 $\langle r_j, d \rangle = 0$이면 $d = 0$이다.
   - (다) $|S| = n$이고 행들이 일차독립인 $S \subseteq I(x)$가 있다.
3. (극점은 일차독립인 $n$개의 행이 정한다) $S \subseteq \{1, \dots, m\}$이 $|S| = n$이고 행들이 일차독립이라 하자. 모든 $i \in S$에서 $\langle r_i, x \rangle = b_i$인 $x \in \mathbb{R}^n$이 정확히 하나 있다. 이 $x$가 $P$에 들면 $x$는 $P$의 극점이다. $P$의 극점은 모두 이런 $S$에서 이렇게 얻어진다. $h : \{1, \dots, n\} \to S$가 전단사이면 이 $x$는 $A_hx = b_h$의 하나뿐인 해이고, 모든 $k \in \{1, \dots, n\}$에서
   $$
   x_k = (\det A_h)^{-1} \det (A_h)_k(b_h)
   $$
   이다. 여기서 $(A_h)_k(b_h)$는 [[cramers-rule|크라메르 공식]]의 것으로, $A_h$의 $k$번째 열을 $b_h$로 바꾼 행렬이다.
4. (극점의 개수) $\operatorname{ext} P$는 유한집합이고 $|\operatorname{ext} P| \le C(m, n)$이다. 특히 $m < n$이면 $\operatorname{ext} P = \emptyset$이다.
5. (극점이 있을 조건) $P \ne \emptyset$이면, $P$에 극점이 있는 것은 정확히 $\operatorname{rank} A = n$일 때이다.
6. ($x \ge 0$이라는 조건이 있는 다면체) $Q = \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}$이라 하자.
   - (i) $Q$는 [[polyhedron|위아래로 쌓은 행렬]] $\begin{pmatrix} A \\ -I_n \end{pmatrix}$과 우변 $b \frown 0$으로 적은 다면체이고, 이 행렬의 계수는 $n$이다. 따라서 (2)–(5)를 이 행렬과 우변에 쓸 수 있고, $Q \ne \emptyset$이면 $Q$에 극점이 있다.
   - (ii) $x \in Q$가 $Q$의 극점인 것은 정확히 다음이 성립할 때이다. $d \in \mathbb{R}^n$이고, $\langle r_j, x \rangle = b_j$인 모든 $j$에서 $\langle r_j, d \rangle = 0$이며, $x_k = 0$인 모든 $k$에서 $d_k = 0$이면, $d = 0$이다.
   - (iii) $\{x \in \mathbb{R}^n : Ax = b,\ x \ge 0\}$도 공집합이 아니면 극점을 갖는다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix and $b \in \mathbb{R}^m$. Let $r_j \in \mathbb{R}^n$ be the $j$-th row of $A$; $\langle \cdot, \cdot \rangle$ is the standard inner product and $\le$ between vectors is the componentwise order. The set
$$
P = \{x \in \mathbb{R}^n : Ax \le b\}
$$
is a polyhedron, and extreme points and the set $\operatorname{ext} P$ of all extreme points are those of convex sets. We have $x \in P$ exactly when $\langle r_j, x \rangle \le b_j$ for every $j \in \{1, \dots, m\}$.

**Active indices.** For $x \in P$, the set
$$
\begin{aligned}
I(x) = \{&j \in \{1, \dots, m\} : \\
&\langle r_j, x \rangle = b_j\}
\end{aligned}
$$
is called the **set of active indices** at $x$. It is determined by $A$, $b$ and $x$, not by $P$.

**Independence of a set of rows.** Let $S \subseteq \{1, \dots, m\}$. The **rows of $S$ are linearly independent** exactly when the only function $u : S \to \mathbb{R}$ with $\sum_{i \in S} u(i)\,r_i = 0$ is the function all of whose values are $0$. The sum is a sum over a finite set in the additive group $(\mathbb{R}^n, +)$. The rows of $S = \emptyset$ are linearly independent.

If $S$ has $n$ elements and $h : \{1, \dots, n\} \to S$ is a bijection, we write $A_h$ for the $n \times n$ matrix whose $i$-th row is $r_{h(i)}$ and $b_h$ for the element of $\mathbb{R}^n$ whose $i$-th value is $b_{h(i)}$. The following hold.

1. (Independence of rows) Let $S \subseteq \{1, \dots, m\}$.
   - (i) If $k = |S|$ and $h : \{1, \dots, k\} \to S$ is a bijection, then the rows of $S$ are linearly independent exactly when the sequence $r_{h(1)}, \dots, r_{h(k)}$ of length $k$ is linearly independent. Hence $|S| \le n$ if the rows of $S$ are linearly independent.
   - (ii) If $|S| = n$ and $h : \{1, \dots, n\} \to S$ is a bijection, the following four statements are equivalent.
     - (가) The rows of $S$ are linearly independent.
     - (나) $A_h$ is invertible.
     - (다) $\det A_h \ne 0$.
     - (라) If $d \in \mathbb{R}^n$ and $\langle r_i, d \rangle = 0$ for every $i \in S$, then $d = 0$.
   - (iii) If $|S| = n$ and the rows of $S$ are linearly independent, then for every function $\beta : S \to \mathbb{R}$ there is exactly one $x \in \mathbb{R}^n$ with $\langle r_i, x \rangle = \beta(i)$ for every $i \in S$, and for every $c \in \mathbb{R}^n$ there is exactly one function $u : S \to \mathbb{R}$ with $c = \sum_{i \in S} u(i)\,r_i$.
   - (iv) Let $J \subseteq \{1, \dots, m\}$. The statement "if $d \in \mathbb{R}^n$ and $\langle r_j, d \rangle = 0$ for every $j \in J$, then $d = 0$" holds exactly when there is $S \subseteq J$ with $|S| = n$ whose rows are linearly independent. For $J = \{1, \dots, m\}$ this holds exactly when $\operatorname{rank} A = n$.
2. (Criterion for extreme points) For $x \in P$ the following three statements are equivalent.
   - (가) $x$ is an extreme point of $P$.
   - (나) If $d \in \mathbb{R}^n$ and $\langle r_j, d \rangle = 0$ for every $j \in I(x)$, then $d = 0$.
   - (다) There is $S \subseteq I(x)$ with $|S| = n$ whose rows are linearly independent.
3. (An extreme point is determined by $n$ independent rows) Let $S \subseteq \{1, \dots, m\}$ with $|S| = n$ have linearly independent rows. There is exactly one $x \in \mathbb{R}^n$ with $\langle r_i, x \rangle = b_i$ for every $i \in S$. If this $x$ belongs to $P$, then $x$ is an extreme point of $P$. Every extreme point of $P$ is obtained in this way from some such $S$. If $h : \{1, \dots, n\} \to S$ is a bijection, this $x$ is the only solution of $A_hx = b_h$, and for every $k \in \{1, \dots, n\}$
   $$
   x_k = (\det A_h)^{-1} \det (A_h)_k(b_h).
   $$
   Here $(A_h)_k(b_h)$ is the matrix of Cramer's rule, obtained from $A_h$ by replacing its $k$-th column by $b_h$.
4. (Number of extreme points) $\operatorname{ext} P$ is a finite set and $|\operatorname{ext} P| \le C(m, n)$. In particular $\operatorname{ext} P = \emptyset$ if $m < n$.
5. (Existence) If $P \ne \emptyset$, then $P$ has an extreme point exactly when $\operatorname{rank} A = n$.
6. (Polyhedra with the condition $x \ge 0$) Let $Q = \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}$.
   - (i) $Q$ is the polyhedron given by the stacked matrix $\begin{pmatrix} A \\ -I_n \end{pmatrix}$ and the right-hand side $b \frown 0$, and this matrix has rank $n$. Hence (2)–(5) apply to this matrix and right-hand side, and $Q$ has an extreme point if $Q \ne \emptyset$.
   - (ii) A point $x \in Q$ is an extreme point of $Q$ exactly when the following holds. If $d \in \mathbb{R}^n$, $\langle r_j, d \rangle = 0$ for every $j$ with $\langle r_j, x \rangle = b_j$, and $d_k = 0$ for every $k$ with $x_k = 0$, then $d = 0$.
   - (iii) The set $\{x \in \mathbb{R}^n : Ax = b,\ x \ge 0\}$ also has an extreme point if it is nonempty.
:::

## 직관

방 안의 공을 생각해 봅시다. 벽 하나에 닿은 공은 벽을 따라 앞뒤로 구를 수 있고, 두 벽이 만나는 모서리에 닿은 공은 모서리를 따라서만 앞뒤로 움직일 수 있습니다. 두 벽과 바닥이 만나는 구석에 이르면 앞뒤로 움직일 수 있는 직선 방향이 하나도 남지 않습니다. 벽은 부등식 $\langle r_j, x \rangle \le b_j$이고, 벽에 닿았다는 것은 등호가 된다는 것이며, 구석이 극점입니다.

(2)가 이 그림을 그대로 적은 것입니다. $x$에서 등호가 되는 행과 모두 직교하는 방향 $d \ne 0$이 있으면, 그 방향으로는 닿은 벽에서 떨어지지도 벽을 뚫지도 않습니다. 닿지 않은 벽까지는 여유가 있으므로 $x$에서 $d$와 $-d$ 두 쪽으로 조금씩 갈 수 있고, $x$는 극점이 아닙니다. 그런 방향이 없으려면 등호가 되는 행들 가운데 일차독립인 것이 $n$개 있어야 합니다.

(5)의 증명도 같은 그림입니다. $P$의 점에서 출발해, 닿은 벽을 따라 움직이다 새 벽에 닿는 일을 되풀이하면 닿은 벽이 늘어납니다. 계수가 $n$이라는 가정은 언젠가는 새 벽에 닿는다는 것을 보장합니다. 계수가 $n$보다 작으면 모든 벽과 나란한 직선 방향이 있어, 그 방향으로는 끝없이 앞뒤로 갈 수 있습니다.

## 증명

:::idea
$x$에서 등호가 되는 모든 행과 직교하는 $d \ne 0$이 있으면 $x$의 양쪽으로 조금 움직일 수 있다. 극점의 존재는 등호가 되는 번호가 가장 많은 점을 잡고, 그 점이 극점이 아니면 등호를 더 늘릴 수 있음을 보여 얻는다.
:::

:::hint
$x$가 $P$의 점이고 $\langle r_j, x \rangle < b_j$인 $j$들이 있을 때, $x + \varepsilon d$와 $x - \varepsilon d$가 모두 이 부등식들을 만족하도록 양수 $\varepsilon$을 식으로 적어 보자.
:::

:::hint
(5)에서는 $|I(x)|$가 가장 큰 $x \in P$를 잡는다. $d \ne 0$이 $I(x)$의 모든 행과 직교하면 $Ad \ne 0$이므로, $d$나 $-d$로 가다 보면 새로 등호가 되는 행이 생긴다.
:::

:::proof
$\mathbb{R}^n$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)와 (3)의 (iii)에 의해 $\mathbb{R}$ 위의 벡터공간이다. [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]을 "군의 합"이라 부른다. $S \subseteq \{1, \dots, m\}$, $u : S \to \mathbb{R}$, $d \in \mathbb{R}^n$이면, $\langle \cdot, d \rangle$이 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이므로 군의 합의 (5)의 (i)에 의해
$$
\begin{aligned}
&\Bigl\langle \sum_{i \in S} u(i)\,r_i,\ d \Bigr\rangle \\
&\quad = \sum_{i \in S} u(i) \langle r_i, d \rangle \quad (\ast)
\end{aligned}
$$
이다. $\{1, \dots, m\}$의 부분집합은 [[subset-of-finite-set|유한집합]]이다.

**(1)의 증명.** (i) 군의 합의 정의에 의해 $\sum_{i \in S} u(i)\,r_i = \sum_{l=1}^{k} u(h(l))\,r_{h(l)}$이고, 이것은 체 위의 벡터공간의 (5)에 의해 [[linear-independence|일차독립]]에서 쓰는 일차결합 $u(h(1))\,r_{h(1)} + \cdots + u(h(k))\,r_{h(k)}$이다. $h$가 전단사이므로 길이 $k$인 실수의 열은 모두 $l$번째 항이 $u(h(l))$인 꼴로 쓰이고, 그 항이 모두 $0$인 것은 정확히 $u$의 값이 모두 $0$일 때이다. 따라서 두 말은 같다. [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^n = n$이므로, 이때 [[independent-and-spanning-bounds|일차독립인 열의 길이]]의 (1)에 의해 $k \le n$이다.

(ii) $A_h$의 [[transpose|전치행렬]] $(A_h)^T$의 열은 $r_{h(1)}, \dots, r_{h(n)}$이다. (i)과 [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 (가)는 $\operatorname{rank}(A_h)^T = n$과 같고, [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 $\operatorname{rank} A_h = n$과 같으며, 행렬의 계수의 (5)에 의해 (나)와 같다. (나)와 (다)가 같다는 것은 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)이다. 표준내적의 (3)에 의해 $(A_hd)_i = \langle r_{h(i)}, d \rangle$이므로 (라)는 "$A_hd = 0$이면 $d = 0$이다"와 같고, 이것은 $T_{A_h}$가 단사라는 말이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]에 의해 (나)와 같다.

(iii) $|S| = n$이므로 전단사 $h : \{1, \dots, n\} \to S$가 있다. $\beta(h(i))$를 $i$번째 값으로 하는 $\mathbb{R}^n$의 원소를 $w$라 하면, 모든 $i \in S$에서 $\langle r_i, x \rangle = \beta(i)$인 것은 정확히 $A_hx = w$일 때이다. (ii)에 의해 $A_h$는 가역이므로 이런 $x$는 $A_h^{-1}w$ 하나이다([[invertible-matrix|가역행렬]]의 (2)). 또 (i)과 일차독립인 열의 길이의 (3)에 의해 $r_{h(1)}, \dots, r_{h(n)}$은 $\mathbb{R}^n$의 [[basis|기저]]이므로, $c$를 이 열의 일차결합으로 쓰는 계수의 열이 정확히 하나 있다. (i)의 첫 식에 의해 이것이 구하는 $u$이다.

(iv) $|S| = n$이고 행들이 일차독립인 $S \subseteq J$가 있으면, 모든 $j \in J$에서 $\langle r_j, d \rangle = 0$인 $d$는 (ii)의 (라)에 의해 $0$이다.

거꾸로, 모든 $j \in J$에서 $\langle r_j, d \rangle = 0$인 $d$가 $0$뿐이라 하자. 행들이 일차독립인 $S \subseteq J$의 원소의 개수 전체의 집합은 $\emptyset$에서 오는 $0$을 품고 (i)에 의해 $n$ 이하이므로, [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소 $k$를 갖는다. $|S| = k$인 그런 $S$를 하나 잡자. $k < n$이라 하자. 그러면 $d \ne 0$이고 모든 $i \in S$에서 $\langle r_i, d \rangle = 0$인 $d$가 있다. $k = 0$이면 $d = e_1$이면 되고, $k \ge 1$이면 전단사 $h : \{1, \dots, k\} \to S$로 $i$번째 행이 $r_{h(i)}$인 $k \times n$ 행렬 $M$을 만들 때 행렬의 계수의 (1)에 의해 $\operatorname{rank} M \le k < n$이므로, 같은 항목의 (2)에 의해 $T_M$이 단사가 아니어서 $Md = 0$인 $d \ne 0$이 있다. 가정에 의해 $\langle r_j, d \rangle \ne 0$인 $j \in J$가 있고, $j \notin S$이다. $S' = S \cup \{j\}$의 행들이 일차독립임을 보이자. $\sum_{i \in S'} u(i)\,r_i = 0$이라 하자. $(\ast)$와 [[sum-over-a-finite-set-in-an-abelian-group|군의 합]]의 (4)의 (iv)에 의해 $0 = \sum_{i \in S'} u(i)\langle r_i, d \rangle = u(j)\langle r_j, d \rangle$이므로 $u(j) = 0$이고, 군의 합의 (7)의 (iii)에 의해 $\sum_{i \in S} u(i)\,r_i = 0$이므로 $S$의 모든 원소에서도 $u$의 값은 $0$이다. 그런데 $S' \subseteq J$이고 [[adding-or-removing-an-element|원소 하나를 더하기]]의 (a)에 의해 $|S'| = k + 1$이므로 $k$가 가장 크다는 것과 모순이다. 따라서 $k = n$이다.

$J = \{1, \dots, m\}$이면 조건은 "$Ad = 0$이면 $d = 0$이다", 곧 $T_A$가 단사라는 말이고, 행렬의 계수의 (2)에 의해 $\operatorname{rank} A = n$과 같다.

**(2)의 증명.** (나)와 (다)가 같다는 것은 (1)의 (iv)를 $J = I(x)$에 쓴 것이다.

(가)이면 (나)임을 보이자. (나)가 성립하지 않으면 $d \ne 0$이고 모든 $j \in I(x)$에서 $\langle r_j, d \rangle = 0$인 $d$가 있다. $x \in P$이므로 $j \notin I(x)$이면 $\langle r_j, x \rangle < b_j$이다. $I(x) = \{1, \dots, m\}$이면 $\varepsilon = 1$로, 아니면
$$
\varepsilon = \min\left\{\frac{b_j - \langle r_j, x \rangle}{1 + |\langle r_j, d \rangle|} : j \notin I(x)\right\}
$$
로 둔다. 둘째 경우에 오른쪽은 양수로 된 공집합이 아닌 유한집합의 최솟값이므로 [[maximum-of-finite-set|유한집합의 최솟값]]의 (1)과 (5)에 의해 있고 양수이다. $j \in I(x)$이면 $\langle r_j, x \pm \varepsilon d \rangle = \langle r_j, x \rangle = b_j$이고, $j \notin I(x)$이면
$$
\begin{aligned}
&\langle r_j, x \pm \varepsilon d \rangle \\
&\quad \le \langle r_j, x \rangle + \varepsilon |\langle r_j, d \rangle| \\
&\quad \le \langle r_j, x \rangle + \varepsilon (1 + |\langle r_j, d \rangle|) \\
&\quad \le b_j
\end{aligned}
$$
이다([[absolute-value|절댓값]]). 따라서 $x + \varepsilon d$와 $x - \varepsilon d$는 $P$에 들고 $\varepsilon d \ne 0$이므로, [[extreme-point|볼록집합의 극점]]의 (1)의 (c)에 의해 $x$는 극점이 아니다.

(나)이면 (가)임을 보이자. $v \in \mathbb{R}^n$이고 $x + v$, $x - v$가 $P$에 든다고 하자. $j \in I(x)$이면 $b_j + \langle r_j, v \rangle \le b_j$이고 $b_j - \langle r_j, v \rangle \le b_j$이므로 $\langle r_j, v \rangle = 0$이다. (나)에 의해 $v = 0$이다. 볼록집합의 극점의 (1)에 의해 $x$는 극점이다.

**(3)의 증명.** (1)의 (iii)에 $\beta(i) = b_i$를 넣으면 그런 $x$가 정확히 하나 있다. $x \in P$이면 $S \subseteq I(x)$이므로 (2)의 (다)에 의해 $x$는 극점이다. 거꾸로 $x$가 극점이면 (2)의 (다)의 $S \subseteq I(x)$가 있고, $x$는 모든 $i \in S$에서 $\langle r_i, x \rangle = b_i$이므로 이 $S$에서 얻어지는 하나뿐인 점이다. $h$가 전단사이면 조건은 $A_hx = b_h$이고, (1)의 (ii)에 의해 $\det A_h \ne 0$이므로 [[cramers-rule|크라메르 공식]]의 (2)에서 마지막 식이 나온다.

**(4)의 증명.** $|S| = n$이고 행들이 일차독립인 $S \subseteq \{1, \dots, m\}$ 전체의 집합을 $\mathcal{S}$라 하자. $\mathcal{S}$는 원소가 $n$개인 부분집합 전체의 집합에 포함되므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고 $|\mathcal{S}| \le C(m, n)$이다. $S \in \mathcal{S}$에 (3)의 하나뿐인 $x$를 대응시키면 함수 $\mathcal{S} \to \mathbb{R}^n$이 정해지고, (3)에 의해 $\operatorname{ext} P$는 이 함수의 치역에 포함된다. [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $|\operatorname{ext} P| \le |\mathcal{S}| \le C(m, n)$이다. $m < n$이면 $C(m, n) = 0$이다.

**(5)의 증명.** $x$가 $P$의 극점이면 (2)의 (다)에 의해 $|S| = n$이고 행들이 일차독립인 $S \subseteq \{1, \dots, m\}$이 있으므로 (1)의 (iv)에 의해 $\operatorname{rank} A = n$이다.

거꾸로 $\operatorname{rank} A = n$이고 $P \ne \emptyset$이라 하자. $\{|I(x)| : x \in P\}$는 공집합이 아니고 $m$ 이하인 정수의 집합이므로 정렬 원리의 (나)에 의해 최대 원소를 갖는다. 그 값을 갖는 $x \in P$를 하나 잡자. $x$가 극점이 아니라고 하자. (2)에 의해 $d \ne 0$이고 모든 $j \in I(x)$에서 $\langle r_j, d \rangle = 0$인 $d$가 있다. (1)의 (iv)에 의해 $\langle r_l, d \rangle \ne 0$인 $l \in \{1, \dots, m\}$이 있다. $\langle r_l, d \rangle < 0$이면 $d$를 $-d$로 바꾸어 $\langle r_l, d \rangle > 0$이라 해도 된다. $J = \{j : \langle r_j, d \rangle > 0\}$은 공집합이 아니고 $J \cap I(x) = \emptyset$이다. 따라서
$$
\lambda = \min\left\{\frac{b_j - \langle r_j, x \rangle}{\langle r_j, d \rangle} : j \in J\right\}
$$
가 있고 양수이다. $x' = x + \lambda d$로 두자. $j \in J$이면 $\langle r_j, x' \rangle \le \langle r_j, x \rangle + (b_j - \langle r_j, x \rangle) = b_j$이고, 최솟값을 이루는 $j_0 \in J$에서는 등호가 성립한다. $j \notin J$이면 $\langle r_j, d \rangle \le 0$이므로 $\langle r_j, x' \rangle \le \langle r_j, x \rangle \le b_j$이고, $j \in I(x)$이면 $\langle r_j, x' \rangle = b_j$이다. 따라서 $x' \in P$이고 $I(x) \cup \{j_0\} \subseteq I(x')$이다. $j_0 \notin I(x)$이므로 $|I(x')| > |I(x)|$이고, 이것은 $x$를 잡은 방법과 모순이다. 따라서 $x$는 극점이다.

**(6)의 증명.** $M = \begin{pmatrix} A \\ -I_n \end{pmatrix}$이라 하자.

(i) 다면체의 (2)의 (ii)와 (iii)에 의해 $x \in Q$인 것은 정확히 $Mx \le b \frown 0$일 때이다. $Md = 0$이면 다면체의 (1)의 (ii)에 의해 $Ad \frown (-d) = 0$이므로 $d = 0$이다. 따라서 $T_M$은 단사이고 행렬의 계수의 (2)에 의해 $\operatorname{rank} M = n$이다. 나머지는 (5)이다.

(ii) 다면체의 (1)의 (i)에 의해 $M$의 $j$번째 행은 $j \le m$이면 $r_j$이고, $(m + k)$번째 행은 $-e_k$이다. $\langle -e_k, x \rangle = -x_k$이므로 $x$에서 $(m + k)$번째 부등식이 등호가 되는 것은 정확히 $x_k = 0$일 때이고, $\langle -e_k, d \rangle = 0$인 것은 정확히 $d_k = 0$일 때이다. (2)의 (나)를 $M$에 쓰면 된다.

(iii) 다면체의 (2)의 (iii)에 의해 이 집합은 $\begin{pmatrix} A \\ -A \end{pmatrix}x \le b \frown (-b)$, $x \ge 0$인 $x$ 전체이다. (i)을 이 행렬과 우변에 쓴다.
:::

## 예시와 반례

:::example[부등식 네 개로 정한 삼각형]
$\mathbb{R}^2$에서 $r_1 = (1, 1)$, $r_2 = (-1, 0)$, $r_3 = (0, -1)$, $r_4 = (1, 0)$이고 $b = (3, 0, 0, 3)$이라 합시다. $P$는 $x_1 + x_2 \le 3$, $x \ge 0$인 삼각형이고, 넷째 부등식 $x_1 \le 3$은 나머지에서 따라 나옵니다.

원소가 두 개인 $S$는 $C(4, 2) = 6$개이고, 행 $r_2$와 $r_4$는 서로 배수이므로 $\{2, 4\}$를 뺀 다섯의 행들이 일차독립입니다. 정하는 점은 다음과 같습니다.

| $S$ | 정하는 점 | $P$에 드는가 |
|---|---|---|
| $\{1, 2\}$ | $(0, 3)$ | 예 |
| $\{1, 3\}$ | $(3, 0)$ | 예 |
| $\{1, 4\}$ | $(3, 0)$ | 예 |
| $\{2, 3\}$ | $(0, 0)$ | 예 |
| $\{3, 4\}$ | $(3, 0)$ | 예 |

(3)에 의해 극점은 $(0, 3)$, $(3, 0)$, $(0, 0)$ 세 개입니다. $I((3, 0)) = \{1, 3, 4\}$이고, 이 극점은 세 개의 $S$에서 얻어집니다. 그래서 (4)의 어림 $6$보다 실제 개수가 작습니다.
:::

:::example[평면에서 부등식 하나로 정한 다면체]
$P = \{x \in \mathbb{R}^2 : x_1 \le 0\}$에서는 $m = 1 < 2 = n$이므로 (4)에 의해 극점이 없습니다. $d = (0, 1)$이 모든 행과 직교하고, $P$의 어느 점에서든 $d$와 $-d$ 쪽으로 끝없이 갈 수 있습니다. 여기에 $-x_2 \le 0$을 더하면 $A$의 계수가 $2$가 되고 $0$이 하나뿐인 극점이 됩니다. $P$가 유계가 아니어도 극점은 있을 수 있습니다.
:::

:::counterexample[$|I(x)| = n$이지만 극점이 아닌 점]
$\mathbb{R}^2$에서 $x_1 \le 0$과 $2x_1 \le 0$이라는 두 부등식을 놓으면 $0$에서 두 부등식이 모두 등호이므로 $|I(0)| = 2$입니다. 그러나 $d = (0, 1)$이 두 행 $(1, 0)$, $(2, 0)$과 모두 직교하므로 (2)의 (나)가 성립하지 않고, $0$은 극점이 아닙니다. 등호가 되는 부등식의 개수가 아니라 그 가운데 일차독립인 행의 개수를 보아야 합니다.
:::

:::counterexample[행 두 개가 일차독립이지만 정하는 점이 다면체 밖에 있는 경우]
$\mathbb{R}^2$에서 $x_1 \le 1$, $x_2 \le 1$, $x_1 + x_2 \le 1$을 놓으면, 첫째와 둘째 행은 일차독립이고 점 $(1, 1)$을 정합니다. 그러나 $1 + 1 = 2 > 1$이므로 이 점은 $P$에 들지 않습니다. (3)에서 정한 점이 극점이 되려면 $P$에 든다는 것을 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$P = \emptyset$이면 (4)와 (5)는 어떻게 됩니까?]
$\operatorname{ext} \emptyset = \emptyset$이므로 (4)는 성립합니다. (5)는 $P \ne \emptyset$을 가정하므로 아무 말도 하지 않습니다. 실제로 $n = 1$에서 $x_1 \le -1$, $-x_1 \le 0$이면 계수는 $1$이지만 $P = \emptyset$이라 극점이 없습니다.
:::

:::check[$A$가 영행렬인 다면체에는 극점이 있을 수 있습니까?]
없습니다. $n \ge 1$이므로 $\operatorname{rank} A = 0 < n$입니다. $P$는 $\mathbb{R}^n$이거나 공집합이고, 어느 쪽에도 극점이 없습니다.
:::

:::check[$\{x \in \mathbb{R}^3 : x_1 + x_2 + x_3 = 1,\ x \ge 0\}$에서 점 $(\tfrac{1}{2}, \tfrac{1}{2}, 0)$은 극점입니까?]
아닙니다. 등식 $x_1 + x_2 + x_3 = 1$은 부등식 두 개로 적고, 두 행은 $\pm(1, 1, 1)$입니다. 이 점에서 등호가 되는 행은 $\pm(1, 1, 1)$과 $-e_3$입니다. $d = (1, -1, 0)$이 이 행들과 모두 직교하므로 (2)에 의해 극점이 아닙니다.
:::

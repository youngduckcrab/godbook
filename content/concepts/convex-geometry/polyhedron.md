---
title: 다면체
title_en: Polyhedron
aliases: [볼록다면체, 일차부등식계, 연립일차부등식, 위아래로 쌓은 행렬, polyhedron, convex polyhedron, system of linear inequalities]
kind: definition
field: convex-geometry
msc: ["52B11", "15A39"]
level: undergrad
summary: 다면체는 m × n 행렬 A 와 b ∈ ℝᵐ 로 {x ∈ ℝⁿ | Ax ≤ b} 라고 쓰이는 ℝⁿ 의 부분집합, 곧 유한 개의 일차부등식을 함께 만족하는 점 전체이다. ℝⁿ 과 공집합, 한 점 집합도 다면체이고, 유한 개의 교집합, 등식 조건을 더한 집합, 선형사상과 평행이동으로 당긴 역상도 다면체이며, 다면체는 볼록이고 닫혀 있다. 조건을 모아 적는 데 쓰는 위아래로 쌓은 행렬을 정의하고 그 계산 규칙을 증명한다.
requires: [finite-set, mathematical-induction, family-of-sets, real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-vectors, standard-basis, linear-map, matrix, matrix-vector-product, matrix-product, transpose, matrix-of-a-linear-map, system-of-linear-equations, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, open-set-in-metric-space, topological-space, topology-examples, continuous-map, closed-set, absolute-value, euclidean-metric-on-rn, continuity-of-maps-into-rn, convex-set]
sources:
  - ref: nathanson-polytopes-farkas
    loc: "2. Convex sets and polyhedra, p.2; 4. Convex cones, Theorem 4 의 증명, p.7; 6. Structure of polyhedra, pp.11–12"
    checked: original
    note: "출처는 a ∈ ℝⁿ 과 실수 b 로 {x : aᵗx ≤ b} 를 반공간이라 하고(a = 0 도 허락해 이때는 공집합이거나 ℝⁿ 이다), 다면체를 유한 개의 반공간의 교집합으로 정의한 뒤 {x : Ax ≤ b} 로 적는다. 행마다의 조건으로 읽는 (2)의 (i)이 두 말을 잇는다. 6절 첫머리(p.11)는 세 점 (0, 0), (2, 0), (0, 2) 의 볼록 껍질인 삼각형을 부등식 0 ≤ x₁ ≤ 2, 0 ≤ x₂ ≤ 2 − x₁ 로도 적는다. 예시 '평면의 삼각형과 그것을 정하는 두 행렬'도 좌표축에 두 변이 놓인 삼각형이지만 꼭짓점이 다르다. p.12 의 다면체 P₂ 는 조건 −4 ≤ x₁ − x₂ ≤ 4 를 갖고 벡터 (1, 1) 이 생성하는 볼록 뿔과 유계인 집합의 합으로 적힌다. 예시 '유계가 아닌 다면체에서 끝없이 갈 수 있는 방향'의 띠도 x₁ − x₂ 를 위아래로 묶고 (1, 1) 방향으로 끝없이 간다. ≥ 와 = 로 된 조건을 ≤ 로 바꾸어 적는 것((2)의 (iii))과 다면체가 볼록이라는 것((5)의 앞부분)도 이 절에 있다. p.7 의 증명은 Wy = x, y ≥ 0 이라는 조건을 −I, W, −W 와 0, −I, I 를 놓은 블록 행렬 하나로 모아 적는다. (1)의 쌓은 행렬이 그 표기를 정의한 것이다."
  - ref: gallier-convex-sets
    loc: "4.1 Polyhedra, H-Polytopes and V-Polytopes, Definition 4.1, p.41; p.42"
    checked: original
    note: "출처는 아핀공간에서 유한 개의 닫힌 반공간의 교집합을 H-polyhedron 이라 부르고, p.42 에서 다면체가 볼록이고 닫혀 있다고 적는다((5)). 이 항목은 V-polyhedron 이나 polytope 에 해당하는 낱말을 정의하지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$, $p$, $r$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]], 그 [[topology-examples|거리위상]]을 주고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이다. 영벡터는 $0$으로 쓴다.

**일차부등식계와 다면체.** $A$가 $m \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^m$일 때, $x \in \mathbb{R}^n$에 관한 조건 $Ax \le b$를 **일차부등식계**(system of linear inequalities)라 하고 $Ax \le b$인 $x$를 그 **해**라 한다. $\mathbb{R}^n$의 부분집합 $P$가 **다면체**(polyhedron)인 것은 정확히 어떤 자연수 $m$과 $m \times n$ 행렬 $A$, $b \in \mathbb{R}^m$이 있어
$$
P = \{x \in \mathbb{R}^n : Ax \le b\}
$$
일 때이다. $A$의 행 가운데 영벡터인 것이 있어도 된다. $P$를 이렇게 쓰는 $A$와 $b$는 하나로 정해지지 않는다.

**위아래로 쌓은 행렬.** $A$가 $m \times n$ 행렬, $B$가 $p \times n$ 행렬이라 하자. [[transpose|전치행렬]] $A^T$, $B^T$는 $n \times m$, $n \times p$ 행렬이므로 [[system-of-linear-equations|이어 붙인 행렬]] $(A^T \mid B^T)$가 있다. $(m + p) \times n$ 행렬
$$
\begin{pmatrix} A \\ B \end{pmatrix} = (A^T \mid B^T)^T
$$
를 $A$와 $B$를 **위아래로 쌓은 행렬**이라 한다. $c \in \mathbb{R}^n$이면 $\begin{pmatrix} A \\ c \end{pmatrix} = (A^T \mid c)^T$로 정한다. 곧 $A$의 행들 아래에 행 $c$ 하나를 놓은 $(m + 1) \times n$ 행렬이다. 세 개 이상을 쌓을 때는 위에서부터 차례로 쌓는다. 곧 $\begin{pmatrix} A \\ B \\ D \end{pmatrix}$는 $\begin{pmatrix} A \\ B \end{pmatrix}$와 $D$를 쌓은 것이다.

아래에서 $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이고, 실수 $t$에 대한 $te_1$은 $1$에서의 값이 $t$인 $\mathbb{R}^1$의 원소이다. 다음이 성립한다.

1. (쌓은 행렬의 계산) $A$가 $m \times n$, $B$가 $p \times n$, $D$가 $m \times r$ 행렬이고 $c \in \mathbb{R}^n$, $b \in \mathbb{R}^m$이라 하자.
   - (i) $j \le m$이면 $\begin{pmatrix} A \\ B \end{pmatrix}$의 $j$번째 행은 $A$의 $j$번째 행이고, $1 \le j \le p$이면 $(m + j)$번째 행은 $B$의 $j$번째 행이다. $\begin{pmatrix} A \\ c \end{pmatrix}$의 $(m + 1)$번째 행은 $c$이다.
   - (ii) 모든 $x \in \mathbb{R}^n$에서 $\begin{pmatrix} A \\ B \end{pmatrix} x = Ax \frown Bx$이고 $\begin{pmatrix} A \\ c \end{pmatrix} x = Ax \frown \langle c, x \rangle e_1$이다.
   - (iii) 모든 $x \in \mathbb{R}^n$, $u \in \mathbb{R}^r$, $t \in \mathbb{R}$에서 $(A \mid D)(x \frown u) = Ax + Du$이고 $(A \mid b)(x \frown te_1) = Ax + tb$이다.
   - (iv) 모든 $y \in \mathbb{R}^m$, $z \in \mathbb{R}^p$, $t \in \mathbb{R}$에서 $\begin{pmatrix} A \\ B \end{pmatrix}^T (y \frown z) = A^T y + B^T z$이고 $\begin{pmatrix} A \\ c \end{pmatrix}^T (y \frown te_1) = A^T y + tc$이다.
   - (v) 모든 $y \in \mathbb{R}^m$에서 $(A \mid D)^T y = A^T y \frown D^T y$이고 $(A \mid b)^T y = A^T y \frown \langle b, y \rangle e_1$이다.
2. (조건을 모아 적기) $x \in \mathbb{R}^n$이라 하자.
   - (i) $r_j$가 $A$의 $j$번째 행이면, $Ax \le b$인 것은 정확히 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$일 때이다. $r_j = 0$인 $j$의 조건은 $0 \le b_j$이다.
   - (ii) $d \in \mathbb{R}^p$이고 $\beta$가 실수이면, $\begin{pmatrix} A \\ B \end{pmatrix} x \le b \frown d$인 것은 정확히 $Ax \le b$이고 $Bx \le d$일 때이고, $\begin{pmatrix} A \\ c \end{pmatrix} x \le b \frown \beta e_1$인 것은 정확히 $Ax \le b$이고 $\langle c, x \rangle \le \beta$일 때이다.
   - (iii) $E$가 $p \times n$ 행렬이고 $d \in \mathbb{R}^p$이면, $Ex = d$인 것은 정확히 $Ex \le d$이고 $(-E)x \le -d$일 때이다. $x \ge 0$인 것은 정확히 $(-I_n)x \le 0$일 때이다.
3. (작은 예) $\mathbb{R}^n$, $\emptyset$, $\{x \in \mathbb{R}^n : x \ge 0\}$은 $\mathbb{R}^n$의 다면체이고, $a \in \mathbb{R}^n$이면 $\{a\}$도 다면체이다.
4. (다면체를 만드는 연산)
   - (i) $P$, $Q$가 $\mathbb{R}^n$의 다면체이면 $P \cap Q$도 다면체이다. $P_1, \dots, P_r$이 $\mathbb{R}^n$의 다면체이면 $P_1 \cap \cdots \cap P_r$, 곧 모든 $i \in \{1, \dots, r\}$에서 $x \in P_i$인 $x \in \mathbb{R}^n$ 전체의 집합도 다면체이다.
   - (ii) $A$가 $m \times n$, $E$가 $p \times n$ 행렬이고 $b \in \mathbb{R}^m$, $d \in \mathbb{R}^p$이면, 다음 네 집합은 다면체이다.
     $$
     \begin{gathered}
     \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}, \\
     \{x \in \mathbb{R}^n : Ex = d\}, \\
     \{x \in \mathbb{R}^n : Ex = d,\ x \ge 0\}, \\
     \{x \in \mathbb{R}^n : Ax \le b,\ Ex = d\}
     \end{gathered}
     $$
   - (iii) $P$가 $\mathbb{R}^n$의 다면체이고 $T : \mathbb{R}^p \to \mathbb{R}^n$이 [[linear-map|선형사상]], $a \in \mathbb{R}^n$이면 $\{u \in \mathbb{R}^p : Tu + a \in P\}$는 $\mathbb{R}^p$의 다면체이다.
5. (볼록이고 닫혀 있다) $\mathbb{R}^n$의 다면체는 [[convex-set|볼록집합]]이고 $\mathbb{R}^n$의 [[closed-set|닫힌집합]]이다.
6. (한 방향으로 끝없이 가기) $P = \{x \in \mathbb{R}^n : Ax \le b\}$이고 $x_0 \in P$, $z \in \mathbb{R}^n$이라 하자. $s \ge 0$인 모든 실수 $s$에서 $x_0 + sz \in P$인 것은 정확히 $Az \le 0$일 때이다.
:::

:::english
Here $m$, $n$, $p$, $r$ are natural numbers. $\mathbb{R}^n$ carries the standard inner product, the Euclidean metric and its metric topology, and $\le$ between vectors is the componentwise order. The zero vector is written $0$.

**Systems of linear inequalities and polyhedra.** For an $m \times n$ matrix $A$ and $b \in \mathbb{R}^m$, the condition $Ax \le b$ on $x \in \mathbb{R}^n$ is a **system of linear inequalities**, and an $x$ satisfying it is a **solution**. A subset $P$ of $\mathbb{R}^n$ is a **polyhedron** exactly when there are a natural number $m$, an $m \times n$ matrix $A$ and $b \in \mathbb{R}^m$ with
$$
P = \{x \in \mathbb{R}^n : Ax \le b\}.
$$
Some rows of $A$ may be zero. The pair $A$, $b$ is not determined by $P$.

**Stacked matrices.** Let $A$ be $m \times n$ and $B$ be $p \times n$. The **stacked matrix** is the $(m + p) \times n$ matrix
$$
\begin{pmatrix} A \\ B \end{pmatrix} = (A^T \mid B^T)^T,
$$
where $(A^T \mid B^T)$ is the matrix obtained by placing $B^T$ to the right of $A^T$. For $c \in \mathbb{R}^n$ we put $\begin{pmatrix} A \\ c \end{pmatrix} = (A^T \mid c)^T$, the $(m + 1) \times n$ matrix with the row $c$ below the rows of $A$. Three or more matrices are stacked successively from the top.

Below, $x \frown y$ is the concatenation of vectors, and for a real number $t$, $te_1$ is the element of $\mathbb{R}^1$ whose value at $1$ is $t$.

1. (Rules for stacked matrices) Let $A$ be $m \times n$, $B$ be $p \times n$, $D$ be $m \times r$, $c \in \mathbb{R}^n$ and $b \in \mathbb{R}^m$.
   - (i) The $j$-th row of $\begin{pmatrix} A \\ B \end{pmatrix}$ is the $j$-th row of $A$ for $j \le m$, and its $(m + j)$-th row is the $j$-th row of $B$ for $1 \le j \le p$. The $(m + 1)$-th row of $\begin{pmatrix} A \\ c \end{pmatrix}$ is $c$.
   - (ii) $\begin{pmatrix} A \\ B \end{pmatrix} x = Ax \frown Bx$ and $\begin{pmatrix} A \\ c \end{pmatrix} x = Ax \frown \langle c, x \rangle e_1$ for all $x \in \mathbb{R}^n$.
   - (iii) $(A \mid D)(x \frown u) = Ax + Du$ and $(A \mid b)(x \frown te_1) = Ax + tb$ for all $x \in \mathbb{R}^n$, $u \in \mathbb{R}^r$, $t \in \mathbb{R}$.
   - (iv) $\begin{pmatrix} A \\ B \end{pmatrix}^T (y \frown z) = A^T y + B^T z$ and $\begin{pmatrix} A \\ c \end{pmatrix}^T (y \frown te_1) = A^T y + tc$ for all $y \in \mathbb{R}^m$, $z \in \mathbb{R}^p$, $t \in \mathbb{R}$.
   - (v) $(A \mid D)^T y = A^T y \frown D^T y$ and $(A \mid b)^T y = A^T y \frown \langle b, y \rangle e_1$ for all $y \in \mathbb{R}^m$.
2. (Collecting conditions) Let $x \in \mathbb{R}^n$.
   - (i) If $r_j$ is the $j$-th row of $A$, then $Ax \le b$ exactly when $\langle r_j, x \rangle \le b_j$ for every $j \in \{1, \dots, m\}$. For $r_j = 0$ the condition is $0 \le b_j$.
   - (ii) For $d \in \mathbb{R}^p$ and real $\beta$, $\begin{pmatrix} A \\ B \end{pmatrix} x \le b \frown d$ exactly when $Ax \le b$ and $Bx \le d$, and $\begin{pmatrix} A \\ c \end{pmatrix} x \le b \frown \beta e_1$ exactly when $Ax \le b$ and $\langle c, x \rangle \le \beta$.
   - (iii) For a $p \times n$ matrix $E$ and $d \in \mathbb{R}^p$, $Ex = d$ exactly when $Ex \le d$ and $(-E)x \le -d$. Also $x \ge 0$ exactly when $(-I_n)x \le 0$.
3. (Small examples) $\mathbb{R}^n$, $\emptyset$, $\{x \in \mathbb{R}^n : x \ge 0\}$ and $\{a\}$ for $a \in \mathbb{R}^n$ are polyhedra in $\mathbb{R}^n$.
4. (Operations)
   - (i) If $P$, $Q$ are polyhedra in $\mathbb{R}^n$, so is $P \cap Q$. If $P_1, \dots, P_r$ are polyhedra in $\mathbb{R}^n$, so is $P_1 \cap \cdots \cap P_r$, the set of all $x \in \mathbb{R}^n$ with $x \in P_i$ for every $i \in \{1, \dots, r\}$.
   - (ii) For an $m \times n$ matrix $A$, a $p \times n$ matrix $E$, $b \in \mathbb{R}^m$ and $d \in \mathbb{R}^p$, the following four sets are polyhedra:
     $$
     \begin{gathered}
     \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}, \\
     \{x \in \mathbb{R}^n : Ex = d\}, \\
     \{x \in \mathbb{R}^n : Ex = d,\ x \ge 0\}, \\
     \{x \in \mathbb{R}^n : Ax \le b,\ Ex = d\}.
     \end{gathered}
     $$
   - (iii) If $P$ is a polyhedron in $\mathbb{R}^n$, $T : \mathbb{R}^p \to \mathbb{R}^n$ is linear and $a \in \mathbb{R}^n$, then $\{u \in \mathbb{R}^p : Tu + a \in P\}$ is a polyhedron in $\mathbb{R}^p$.
5. (Convex and closed) A polyhedron in $\mathbb{R}^n$ is a convex set and a closed subset of $\mathbb{R}^n$.
6. (Going forever in one direction) Let $P = \{x \in \mathbb{R}^n : Ax \le b\}$, $x_0 \in P$ and $z \in \mathbb{R}^n$. Then $x_0 + sz \in P$ for every real $s \ge 0$ exactly when $Az \le 0$.
:::

## 직관

평면에 직선을 하나 긋고 한쪽을 남기는 일을 유한 번 되풀이하면 다면체가 남습니다. 남는 모양은 삼각형이나 사각형처럼 둘러싸인 것일 수도 있고, 띠나 한쪽이 열린 영역처럼 끝없이 뻗는 것일 수도 있으며, 직선 하나나 점 하나, 아무것도 없는 것일 수도 있습니다. 이 항목의 다면체는 유계가 아니어도 되고 공집합이어도 됩니다.

부등식의 방향을 $\le$ 하나로 정해 두어도 잃는 것이 없습니다. $\ge$는 양변에 $-1$을 곱하면 되고, 등식은 부등식 두 개입니다. 그래서 정리는 $Ax \le b$ 꼴에 대해서만 증명하고, 다른 꼴은 옮겨 적어서 얻습니다. 옮겨 적는 일을 기계적으로 하게 해 주는 것이 위아래로 쌓은 행렬입니다. 행렬을 쌓으면 조건이 합쳐지고((2)의 (ii)), 전치행렬 쪽에서는 이어 붙인 벡터의 두 부분에 $A^T$와 $B^T$가 따로 곱해져 더해집니다((1)의 (iv)). 부등식마다 곱할 수를 하나씩 정해 모두 더하는 계산이 이 식입니다.

영벡터인 행을 허락하는 것은 $\mathbb{R}^n$과 $\emptyset$을 다면체로 넣으려는 것이면서, 변수를 없애는 계산에서 $0 \le b_j$ 꼴의 조건이 저절로 생기기 때문이기도 합니다. $n$이 자연수이므로 $\{0\}$이라는 공간에서의 다면체는 따로 말하지 않습니다.

## 증명

:::idea
(1)은 쌓은 행렬의 정의를 전치와 이어 붙인 행렬의 성질로 풀어 쓰는 계산이고, (2)–(4)는 그것으로 조건을 옮겨 적는 것이다. (5)는 부등식 하나가 정하는 집합이 볼록이고 닫혀 있다는 것과 교집합에서 나온다. (6)은 $Az$의 어느 성분이 양수이면 $s$를 크게 해서 그 부등식을 깬다.
:::

:::hint
(6)에서 $(Az)_j > 0$이라고 합시다. $(Ax_0)_j + s(Az)_j > b_j$가 되는 $s \ge 0$을 식으로 적어 보세요.
:::

:::proof
$S = \begin{pmatrix} A \\ B \end{pmatrix}$, $S_c = \begin{pmatrix} A \\ c \end{pmatrix}$로 쓴다.

**(1)의 증명.** (i) 전치행렬의 (2)에 의해 $S$의 $j$번째 행은 $(A^T \mid B^T)$의 $j$번째 열이다. 이어 붙인 행렬의 정의에 의해 그것은 $j \le m$이면 $A^T$의 $j$번째 열, 곧 $A$의 $j$번째 행이고, $j$ 대신 $m + j$를 넣으면($1 \le j \le p$) $B^T$의 $j$번째 열, 곧 $B$의 $j$번째 행이다. $S_c$의 $(m + 1)$번째 행은 $(A^T \mid c)$의 $(m + 1)$번째 열 $c$이다.

(ii) 표준내적의 (3)에 의해 $Sx$의 $j$번째 값은 $S$의 $j$번째 행과 $x$의 내적이다. (i)에 의해 그것은 $j \le m$이면 $(Ax)_j$이고, $(m + j)$번째 값은 $(Bx)_j$이다. 이것은 $Ax \frown Bx$의 값이다. $S_c x$의 $(m + 1)$번째 값은 $\langle c, x \rangle$이고 이것은 $Ax \frown \langle c, x \rangle e_1$의 $(m + 1)$번째 값이다.

(iii) $(A \mid D)(x \frown u)$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $k \le n$이면 $x_k \mathbf{a}_k$를, $k = n + l$ ($1 \le l \le r$)이면 $u_l \mathbf{d}_l$을 $k$번째 항으로 갖는 길이 $n + r$인 열의 합이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)에 의해 이 합은 두 합의 합 $Ax + Du$이다. $D$가 첫째 열이 $b$인 $m \times 1$ 행렬이면 $D(te_1) = tb$이므로 둘째 식이 나온다.

(iv) 전치행렬의 (1)에 의해 $S^T = (A^T \mid B^T)$이고 $S_c^T = (A^T \mid c)$이다. (iii)을 $A^T$, $B^T$, $c$에 쓰면 된다.

(v) 전치행렬의 (1)에 의해 $(A \mid D) = ((A^T)^T \mid (D^T)^T)$이므로, 쌓은 행렬의 정의에 의해 $(A \mid D)^T = \begin{pmatrix} A^T \\ D^T \end{pmatrix}$이다. 같은 이유로 $(A \mid b)^T = \begin{pmatrix} A^T \\ b \end{pmatrix}$이다. (ii)를 이 두 행렬과 $y$에 쓰면 된다.

**(2)의 증명.** (i) 표준내적의 (3)에 의해 $(Ax)_j = \langle r_j, x \rangle$이다. $r_j = 0$이면 이 값은 $0$이다. (ii) (1)의 (ii)와 성분별 순서의 (7)에서 나온다. 둘째 부분에서는 $\langle c, x \rangle e_1 \le \beta e_1$이 $\langle c, x \rangle \le \beta$와 같은 말이라는 것을 쓴다. (iii) 행렬과 벡터의 곱의 (4)에 의해 $(-E)x = -Ex$이므로, 성분별 순서의 (2)의 (iii)에 의해 $(-E)x \le -d$는 $d \le Ex$와 같은 말이다. 성분별 순서는 부분순서이므로(그 항목의 (1)의 (i)) $Ex \le d$이고 $d \le Ex$인 것은 정확히 $Ex = d$일 때이다. $(-I_n)x = -x$이므로 $(-I_n)x \le 0$은 $x \ge 0$과 같은 말이다.

**(3)의 증명.** $O$를 $1 \times n$ 영행렬이라 하면 모든 $x$에서 $Ox = 0$이다. 따라서 $\{x : Ox \le 0\} = \mathbb{R}^n$이고 $\{x : Ox \le -e_1\} = \emptyset$이다($0 \le -1$은 거짓이다). $\{x : x \ge 0\} = \{x : (-I_n)x \le 0\}$은 (2)의 (iii)이다. $\{a\} = \{x : I_n x = a\}$이고, (2)의 (ii), (iii)에 의해 이것은 $\begin{pmatrix} I_n \\ -I_n \end{pmatrix} x \le a \frown (-a)$인 $x$ 전체의 집합이다.

**(4)의 증명.** (i) $P = \{x : Ax \le b\}$, $Q = \{x : Bx \le d\}$이면 (2)의 (ii)에 의해 $P \cap Q = \{x : \begin{pmatrix} A \\ B \end{pmatrix} x \le b \frown d\}$이다. $r$개의 경우는 $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 나온다. $r = 1$이면 $P_1$ 자신이고, $P_1 \cap \cdots \cap P_{r+1}$은 $P_1 \cap \cdots \cap P_r$과 $P_{r+1}$의 교집합이다.

(ii) (2)의 (iii)에 의해 $\{x : Ex = d\}$는 다면체 $\{x : Ex \le d\}$와 $\{x : (-E)x \le -d\}$의 교집합이고, $\{x : x \ge 0\}$은 (3)에 의해 다면체이다. 네 집합은 모두 이 다면체들과 $\{x : Ax \le b\}$ 가운데 몇 개의 교집합이므로 (i)에 의해 다면체이다.

(iii) $P = \{x : Ax \le b\}$라 하고 $[T]$를 [[matrix-of-a-linear-map|선형사상의 행렬]]이라 하자. $A(Tu + a) = A([T]u) + Aa = (A[T])u + Aa$이므로([[matrix-product|행렬의 곱]]의 (1)) $Tu + a \in P$인 것은 정확히 $(A[T])u \le b - Aa$일 때이다(성분별 순서의 (2)의 (i)로 $-Aa$를 더하고, 거꾸로 $Aa$를 더한다).

**(5)의 증명.** $P = \{x : Ax \le b\}$라 하고, $j \in \{1, \dots, m\}$에 대하여 $P_j = \{x \in \mathbb{R}^n : \langle r_j, x \rangle \le b_j\}$라 하자. (2)의 (i)에 의해 $P$는 $\mathbb{R}^n$의 [[family-of-sets|집합족]] $\{P_j : j \in \{1, \dots, m\}\}$의 교집합이다. 볼록집합의 (2)의 (ii)와 닫힌집합의 (2)에 의해 각 $P_j$가 볼록이고 닫혀 있음을 보이면 된다.

$x, y \in P_j$이고 $0 \le t \le 1$이라 하자. 내적의 선형성에 의해
$$
\begin{aligned}
&\langle r_j, (1 - t)x + ty \rangle \\
&\quad = (1 - t)\langle r_j, x \rangle + t \langle r_j, y \rangle \\
&\quad \le (1 - t)b_j + tb_j = b_j
\end{aligned}
$$
이다([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)과 (2)의 (iii)). 따라서 $P_j$는 볼록이다.

$f(x) = \langle r_j, x \rangle$로 정한 함수 $f : \mathbb{R}^n \to \mathbb{R}$는 상수함수와 항등함수의 내적이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이다(항등함수는 그 항목의 (4)의 (i)에서 $a = 0$인 평행이동이다). $U = \{s \in \mathbb{R} : b_j < s\}$는 $\mathbb{R}$의 열린집합이다. $s \in U$이고 $|s' - s| < s - b_j$이면 [[absolute-value|절댓값]]의 (8)에 의해 $s' > s - (s - b_j) = b_j$이기 때문이다. 따라서 $f^{-1}(U)$는 $\mathbb{R}^n$의 열린집합이고, $P_j = \mathbb{R}^n - f^{-1}(U)$는 닫힌집합이다.

**(6)의 증명.** $A(x_0 + sz) = Ax_0 + s(Az)$이다. $Az \le 0$이고 $s \ge 0$이면 $s(Az) \le 0$이므로 $A(x_0 + sz) \le b + 0 = b$이다(성분별 순서의 (2)의 (i), (ii)). 거꾸로 $Az \le 0$이 아니라 하자. 그러면 $(Az)_j > 0$인 $j$가 있다. $x_0 \in P$이므로 $b_j - (Ax_0)_j \ge 0$이고
$$
s = \frac{b_j - (Ax_0)_j}{(Az)_j} + 1
$$
은 양수이다. 이때 $(A(x_0 + sz))_j = (Ax_0)_j + s(Az)_j = b_j + (Az)_j > b_j$이므로 $x_0 + sz \notin P$이다.
:::

## 예시와 반례

:::example[평면의 삼각형과 그것을 정하는 두 행렬]
$P = \{x \in \mathbb{R}^2 : x \ge 0,\ x_1 + 2x_2 \le 4\}$는 세 점 $(0, 0)$, $(4, 0)$, $(0, 2)$를 이은 삼각형과 그 안쪽입니다. $\le$ 하나로 적으면
$$
\begin{pmatrix} -1 & 0 \\ 0 & -1 \\ 1 & 2 \end{pmatrix} x \le (0, 0, 4)
$$
입니다. 여기에 $x_1 \le 5$를 더해도, 곧 넷째 행 $(1, 0)$과 우변 $5$를 더해도 같은 집합입니다. $P$의 점은 $x_1 \le 4 - 2x_2 \le 4$이므로 새 조건을 이미 만족하기 때문입니다. 한 다면체를 적는 $A$와 $b$가 하나로 정해지지 않는 예입니다.
:::

:::example[유계가 아닌 다면체에서 끝없이 갈 수 있는 방향]
$P = \{x \in \mathbb{R}^2 : -x_1 + x_2 \le 1,\ x_1 - x_2 \le 1\}$은 두 평행한 직선 사이의 띠입니다. $z = (1, 1)$이면 $-1 + 1 = 0$, $1 - 1 = 0$이므로 $Az = 0 \le 0$이고, (6)에 의해 띠의 어느 점에서 출발해도 $z$ 방향으로 끝없이 갈 수 있습니다. $-z$도 마찬가지입니다. $z = (1, 0)$이면 $Az = (-1, 1)$의 둘째 값이 양수이므로 갈 수 없습니다. 점 $(0, 0)$에서 $s = 2$만큼 가면 $x_1 - x_2 = 2 > 1$입니다.
:::

:::counterexample[원판 $\{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$]
원판은 볼록이고 닫혀 있지만 다면체가 아닙니다. 그래서 (5)의 역은 성립하지 않습니다.

원판이 $\{x : Ax \le b\}$이고 $A$가 $m \times 2$ 행렬이라 합시다. $0$이 원판의 점이므로 $b \ge 0$입니다. $b_j = 0$이고 $r_j \ne 0$인 $j$가 있으면, 원판의 점 $\lVert r_j \rVert^{-1} r_j$에서 $\langle r_j, \cdot \rangle$의 값이 $\lVert r_j \rVert > 0$이 되어 어긋납니다. 따라서 $r_j \ne 0$이면 $b_j > 0$이고, 이 점의 부등식에서 $\lVert r_j \rVert \le b_j$입니다. $\lVert u \rVert = 1$인 $u$가 있어 $r_j \ne 0$인 모든 $j$에서 $\langle r_j, u \rangle < b_j$이면, $s > 1$이고 $1$에 충분히 가까운 $su$도 유한 개의 부등식을 모두 만족하는데 원판의 점이 아니므로 어긋납니다. 그러므로 $\lVert u \rVert = 1$인 모든 $u$에서 $\langle r_j, u \rangle = b_j$이고 $r_j \ne 0$인 $j$가 있습니다. 이때
$$
\begin{aligned}
&\lVert r_j - b_j u \rVert^2 \\
&\quad = \lVert r_j \rVert^2 - 2b_j \langle r_j, u \rangle + b_j^2 \\
&\quad = \lVert r_j \rVert^2 - b_j^2 \le 0
\end{aligned}
$$
이므로 $u = b_j^{-1} r_j$입니다. 곧 $\lVert u \rVert = 1$인 $u$는 많아야 $m$개인데, $u = (a, \sqrt{1 - a^2})$ ($0 \le a \le 1$)만으로도 그런 점이 무한히 많으므로 모순입니다.
:::

## 확인 질문

:::check[부등식 $x_1 \ge 2$와 등식 $x_1 + x_2 = 3$을 $Ax \le b$ 꼴 하나로 적으세요.]
$x_1 \ge 2$는 $-x_1 \le -2$이고, 등식은 $x_1 + x_2 \le 3$과 $-x_1 - x_2 \le -3$입니다. 따라서
$$
\begin{pmatrix} -1 & 0 \\ 1 & 1 \\ -1 & -1 \end{pmatrix} x \le (-2, 3, -3)
$$
입니다. 이 다면체는 $(2, 1)$에서 출발해 $(1, -1)$ 방향으로 뻗는 반직선이고, (6)의 말로 $z = (1, -1)$은 $Az = (-1, 0, 0) \le 0$입니다.
:::

:::check[유한 개의 다면체의 합집합은 다면체입니까?]
일반적으로 아닙니다. $\{0\}$과 $\{e_1\}$은 (3)에 의해 $\mathbb{R}^n$의 다면체이지만 합집합 $\{0, e_1\}$은 $\frac{1}{2}e_1$을 품지 않아 볼록이 아니므로 (5)에 의해 다면체가 아닙니다. 한 다면체가 다른 다면체에 들어 있으면 합집합은 큰 쪽과 같으므로 다면체입니다.
:::

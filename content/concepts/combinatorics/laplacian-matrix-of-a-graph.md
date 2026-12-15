---
title: 그래프의 라플라스 행렬
title_en: Laplacian Matrix of a Graph
aliases: [라플라스 행렬, 라플라시안, 키르히호프 행렬, Laplacian matrix, graph Laplacian, Kirchhoff matrix]
kind: definition
field: combinatorics
msc: ["05C50"]
level: undergrad
summary: 꼭짓점 집합이 {1, …, n}인 그래프 G의 라플라스 행렬 L_G는 대각성분이 차수이고, 인접한 두 꼭짓점의 자리는 −1, 나머지는 0인 n × n 행렬이다. L_G는 대칭이고, i번째 행은 i의 이웃 u마다의 e_i − e_u를 모두 더한 것이며, 행마다 성분의 합이 0이어서 행렬식이 0이다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, real-function-space, sum-over-a-finite-set, matrix, transpose, standard-basis, matrix-vector-product, determinant, determinant-and-invertibility, graph, degree-and-handshake-lemma]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.3 The Laplacian of a multidigraph, Definition 5.14.4, p.229 (g.txt:10712–10741); Example 5.14.5, p.230 (10749–10765); Proposition 5.14.6 과 그 증명, p.230 (10768–10794); 5.14.5 Application: Counting the spanning trees of Kn 의 식 (24), p.231 (10827–10846); 5.15.1 The theorem, Theorem 5.15.1 의 첫 문단, p.252 (11926–11935); 5.18 On the left nullspace of the Laplacian 의 첫 문단, p.274 (13121–13125)"
    checked: original
    note: "Definition 5.14.4 는 꼭짓점 집합이 {1, 2, …, n} 인 방향 다중그래프 D 의 Laplacian 을 L_{i,j} = deg⁺ i · [i = j] − a_{i,j} 로 정의한다. a_{i,j} 는 i 에서 j 로 가는 화살의 개수이다. Example 5.14.5 는 고리가 있는 방향 그래프의 Laplacian 을 계산하고, 고리는 deg⁺ i 와 a_{i,i} 에 한 번씩 세어져 서로 지워지므로 Laplacian 에 영향이 없다고 적는다. Theorem 5.15.1 은 무방향 다중그래프의 Laplacian 을 L_{i,j} = (deg i)·[i = j] − a_{i,j} 로 적는다. 여기서 a_{i,j} 는 끝점이 i 와 j 인 변의 개수이고 고리는 두 번 센다. 이 사이트의 그래프에는 고리와 겹친 변이 없으므로 a_{i,j} 는 i 와 j 가 인접하면 1, 아니면 0 이고, 이 항목의 정의는 그 식과 같다. 출처는 이 행렬을 L 로 쓴다. Proposition 5.14.6 은 Laplacian 의 행렬식이 0 임을 진술하고, 증명에서 행마다 성분의 합이 0 이므로 모든 값이 1 인 벡터 e 에 대하여 Le = 0 이라고 적으며 n 이 양수라는 것을 썼다고 덧붙인다. (3)의 증명이 같은 길이다. 식 (24)는 K_n 의 (양방향으로 바꾼 방향 그래프의) Laplacian 이 대각성분 n − 1, 나머지 −1 인 행렬이라고 적는다. (4)의 둘째 문장이 이것이고, 예 'K₃와 K₂' 의 두 행렬은 이 식에 n = 3, 2 를 넣은 것이다. 5.18 On the left nullspace of the Laplacian 의 첫 문단은 방향 그래프의 Laplacian 이 늘 Le = 0 을 만족한다고 다시 적는다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 행렬, 성분, 행, 정사각행렬은 [[matrix|행렬]]의 것이고, 전치행렬 $A^T$는 [[transpose|전치행렬]]의 것이며, $e_k \in \mathbb{R}^n$과 그 $q$에서의 값 $e_k(q)$는 [[standard-basis|표준기저]]의 것이다. 행렬과 벡터의 곱은 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]]의 것이며, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이므로 정수를 행렬의 성분과 합의 항으로 쓴다.

**라플라스 행렬.** $n$이 자연수이고 $G = (V, E)$가 $V = \{1, \dots, n\}$인 그래프라 하자. $i$, $j \in V$마다 실수 $\ell_{i,j}$를

- $i = j$이면 $\ell_{i,j} = \deg_G(i)$,
- $i \ne j$이고 $\{i, j\} \in E$이면 $\ell_{i,j} = -1$,
- $i \ne j$이고 $\{i, j\} \notin E$이면 $\ell_{i,j} = 0$

으로 정한다. [[real-function-space|(G)]]에 의해 $(i, j)$ 성분이 $\ell_{i,j}$인 $n \times n$ 행렬이 있고, [[matrix|행렬]]의 (2)에 의해 그런 행렬은 하나뿐이다. 이 행렬을 $G$의 **라플라스 행렬**(Laplacian matrix)이라 하고 $L_G$로 쓴다. 곧 $L_G$의 대각성분은 꼭짓점의 차수이고, $i \ne j$인 $(i, j)$ 성분은 $i$와 $j$가 인접하면 $-1$, 인접하지 않으면 $0$이다. 꼭짓점 집합이 $\{1, \dots, n\}$ 꼴이 아닌 그래프에는 라플라스 행렬을 정의하지 않는다. 조화함수의 라플라스 방정식, 행렬식의 라플라스 전개(여인수 전개)와는 다른 것이다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $G = (V, E)$는 $V = \{1, \dots, n\}$인 그래프이다.

1. (대칭) 모든 $i$, $j \in V$에서 $(L_G)_{i,j} = (L_G)_{j,i}$이다. 곧 $L_G^T = L_G$이다. $L_G$의 성분은 모두 정수이다.
2. (행을 이웃의 합으로) 모든 $i$, $q \in V$에서
   $$
   (L_G)_{i,q} = \sum_{u \in \Gamma_G(i)} \bigl(e_i(q) - e_u(q)\bigr)
   $$
   이다. 곧 $L_G$의 $i$번째 행은 $i$의 이웃 $u$마다의 $e_i - e_u \in \mathbb{R}^n$을 성분마다 모두 더한 것이다. 특히 $\Gamma_G(i) = \emptyset$이면 $L_G$의 $i$번째 행은 영행이다.
3. (행의 합과 행렬식) 모든 $i \in V$에서 $\sum_{q \in V} (L_G)_{i,q} = 0$이다. 따라서 모든 값이 $1$인 $\mathbb{R}^n$의 원소 $x$에 대하여 $L_G x = 0$이고, $\det L_G = 0$이다.
4. (변이 없는 그래프와 완전그래프) $G$가 $V$ 위의 변이 없는 그래프이면 $L_G$는 영행렬이다. $K_n$의 라플라스 행렬은 대각성분이 모두 $n - 1$이고 나머지 성분이 모두 $-1$이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, edgeless graphs, complete graphs and $K_n$ are as in the entry on graphs, and the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma. Matrices, entries, rows and square matrices are as in the entry on matrices, the transpose $A^T$ is as in the entry on transposes, and $e_k \in \mathbb{R}^n$ and its value $e_k(q)$ at $q$ are as in the entry on the standard basis. Products of a matrix and a vector are as in that entry, $\det$ is as in the entry on determinants, and sums $\sum_{x \in A}$ over finite sets are as in the entry on sums over finite sets. By (K7) integers are real numbers, so we use integers as matrix entries and as terms of sums.

**The Laplacian matrix.** Let $n$ be a natural number and $G = (V, E)$ a graph with $V = \{1, \dots, n\}$. For $i$, $j \in V$ put $\ell_{i,j} = \deg_G(i)$ if $i = j$; $\ell_{i,j} = -1$ if $i \ne j$ and $\{i, j\} \in E$; and $\ell_{i,j} = 0$ if $i \ne j$ and $\{i, j\} \notin E$. There is exactly one $n \times n$ matrix whose $(i, j)$ entry is $\ell_{i,j}$. It is called the **Laplacian matrix** of $G$ and written $L_G$. Thus the diagonal entries of $L_G$ are the degrees of the vertices, and for $i \ne j$ the $(i, j)$ entry is $-1$ if $i$ and $j$ are adjacent and $0$ otherwise. The Laplacian matrix is not defined for graphs whose vertex set is not of the form $\{1, \dots, n\}$. It is unrelated to the Laplace equation of harmonic functions and to the Laplace (cofactor) expansion of determinants.

The following hold. Below, $n$ is a natural number and $G = (V, E)$ is a graph with $V = \{1, \dots, n\}$.

1. (Symmetry) $(L_G)_{i,j} = (L_G)_{j,i}$ for all $i$, $j \in V$; that is, $L_G^T = L_G$. All entries of $L_G$ are integers.
2. (Rows as sums over neighbours) For all $i$, $q \in V$,
   $$
   (L_G)_{i,q} = \sum_{u \in \Gamma_G(i)} \bigl(e_i(q) - e_u(q)\bigr).
   $$
   That is, the $i$-th row of $L_G$ is the entrywise sum of the vectors $e_i - e_u \in \mathbb{R}^n$ over the neighbours $u$ of $i$. In particular, if $\Gamma_G(i) = \emptyset$, the $i$-th row of $L_G$ is a zero row.
3. (Row sums and the determinant) $\sum_{q \in V} (L_G)_{i,q} = 0$ for every $i \in V$. Hence $L_G x = 0$ for the element $x$ of $\mathbb{R}^n$ all of whose values are $1$, and $\det L_G = 0$.
4. (Edgeless and complete graphs) If $G$ is the edgeless graph on $V$, then $L_G$ is the zero matrix. The Laplacian matrix of $K_n$ has all diagonal entries equal to $n - 1$ and all other entries equal to $-1$.

In the proofs we use the accepted laws of integer arithmetic from the statement of the entry on the well-ordering principle.
:::

## 직관

라플라스 행렬은 그래프를 행렬 하나에 적는 방법입니다. $i$번째 행을 보면 $i$ 자리에 $i$의 이웃의 수가 있고, 이웃의 자리마다 $-1$이 있습니다. 그래서 행 하나의 성분을 모두 더하면 이웃의 수에서 이웃의 수를 빼서 $0$이 됩니다((3)).

(2)는 같은 행을 이웃 하나씩 나누어 보는 것입니다. 이웃 $u$ 하나는 행에 "$i$ 자리에 $+1$, $u$ 자리에 $-1$"을 보태고, 이웃마다의 이 조각을 모두 더하면 $i$ 자리에는 이웃의 수가, 이웃의 자리에는 $-1$이 모입니다. 생성나무의 개수를 세는 정리는 행을 이렇게 조각으로 나누어 행렬식을 조각마다 계산합니다.

행의 합이 모두 $0$이라는 것은 모든 값이 $1$인 벡터가 $L_G$에 곱해져 $0$이 된다는 뜻이므로, $L_G$는 가역이 아니고 행렬식은 늘 $0$입니다. 행렬식 자체는 그래프에 대해 알려 주는 것이 없지만, 한 행과 한 열을 지운 소행렬의 행렬식은 생성나무의 개수와 같다는 것이 이 단원의 목표입니다.

## 증명

:::idea
(1)과 (4)는 정의를 읽는 것이다. (2)는 $\sum_{u \in \Gamma_G(i)} e_u(q)$가 $q \in \Gamma_G(i)$이면 $1$, 아니면 $0$이라는 것을 보이고 $q = i$와 $q \ne i$로 나누어 정의와 맞춘다. (3)은 (2)의 합과 $q$에 대한 합의 순서를 바꾼다. 이웃 $u$ 하나의 조각 $e_i - e_u$는 성분의 합이 $1 - 1 = 0$이다.
:::

:::hint
$k \in V$를 고정하면 $u$에 $e_u(k)$를 대응시키는 함수는 $u = k$에서만 $1$이고 다른 곳에서 $0$인 함수입니다. 이런 함수를 유한집합 위에서 더하면 그 집합이 $k$를 품는지에 따라 $1$이나 $0$이 됩니다.
:::

:::hint
(3)의 행렬식에는 [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)를 씁니다. $Ax = 0$이고 $x \ne 0$인 $x$가 있으면 $\det A = 0$입니다.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다. [[graph|그래프]]의 (2)의 (iv)에 의해 $\Gamma_G(i)$는 유한집합이다.

**(1)의 증명.** $i = j$이면 두 성분은 같은 성분이다. $i \ne j$이면 $\{i, j\} = \{j, i\}$이므로 $\{i, j\} \in E$인 것은 정확히 $\{j, i\} \in E$일 때이고, 정의에 의해 $(L_G)_{i,j} = (L_G)_{j,i}$이다. 따라서 [[transpose|전치행렬]]의 정의와 [[matrix|행렬]]의 (2)에 의해 $L_G^T = L_G$이다. $\deg_G(i)$는 원소의 개수이므로 $0$ 이상의 정수이고, $-1$과 $0$도 정수이다.

**한 자리에서만 $1$인 함수의 합.** $A$가 $V$의 부분집합이고 $k \in V$라 하자. $u \in A$에서 값이 $e_u(k)$인 함수의 합에 대하여
$$
\sum_{u \in A} e_u(k) = \begin{cases} 1 & (k \in A) \\ 0 & (k \notin A) \end{cases}
$$
임을 보인다. [[standard-basis|표준기저]]의 정의에 의해 $e_u(k)$는 $u = k$이면 $1$, $u \ne k$이면 $0$이다. $k \notin A$이면 모든 $u \in A$에서 $e_u(k) = 0$이므로 합의 (4)의 (iv)에 의해 합은 $|A| \cdot 0 = 0$이다. $k \in A$이면 합의 (5)의 (ii)를 $E = \{k\}$에 써서
$$
\begin{aligned}
\sum_{u \in A} e_u(k) &= \sum_{u \in \{k\}} e_u(k) \\
&\quad + \sum_{u \in A - \{k\}} e_u(k)
\end{aligned}
$$
이고, 합의 (1)의 (iii)에 의해 첫째 합은 $e_k(k) = 1$이며, $A - \{k\}$의 모든 $u$에서 $e_u(k) = 0$이므로 둘째 합은 $0$이다. 따라서 합은 $1$이다.

**(2)의 증명.** $i$, $q \in V$를 고정하고 $\Gamma = \Gamma_G(i)$라 하자. 합의 (4)의 (i)과 (iv)에 의해
$$
\begin{aligned}
&\sum_{u \in \Gamma} \bigl(e_i(q) - e_u(q)\bigr) \\
&\quad = |\Gamma|\, e_i(q) - \sum_{u \in \Gamma} e_u(q)
\end{aligned}
$$
이다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|\Gamma| = \deg_G(i)$이다.

$q = i$이면 $e_i(i) = 1$이고, [[graph|그래프]]의 (2)의 (i)에 의해 $i \notin \Gamma$이므로 위에서 보인 것에 의해 $\sum_{u \in \Gamma} e_u(i) = 0$이다. 따라서 합은 $\deg_G(i) = (L_G)_{i,i}$이다.

$q \ne i$이면 $e_i(q) = 0$이므로 합은 $-\sum_{u \in \Gamma} e_u(q)$이다. $q \in \Gamma$인 것은 정확히 $\{q, i\} = \{i, q\} \in E$일 때이므로, 위에서 보인 것에 의해 합은 $\{i, q\} \in E$이면 $-1$, 아니면 $0$이다. 이것은 $(L_G)_{i,q}$의 정의와 같다.

$\Gamma = \emptyset$이면 합의 (1)의 (ii)에 의해 모든 $q$에서 $(L_G)_{i,q} = 0$이므로 $i$번째 행은 영행이다.

**(3)의 증명.** $i \in V$를 고정하고 $\Gamma = \Gamma_G(i)$라 하자. (2)와 합의 (7)(곱집합 $V \times \Gamma$ 위의 합을 두 가지 순서로 쓰는 것)에 의해
$$
\begin{aligned}
\sum_{q \in V} (L_G)_{i,q} &= \sum_{q \in V} \sum_{u \in \Gamma} \bigl(e_i(q) - e_u(q)\bigr) \\
&= \sum_{u \in \Gamma} \sum_{q \in V} \bigl(e_i(q) - e_u(q)\bigr)
\end{aligned}
$$
이다. $k \in V$이면 $q$에 $e_k(q)$를 대응시키는 함수는 $q = k$에서만 $1$이고 다른 곳에서 $0$이므로, 위의 "한 자리에서만 $1$인 함수의 합"과 같은 논법(합의 (5)의 (ii)를 $E = \{k\}$에 쓴다)으로 $\sum_{q \in V} e_k(q) = 1$이다. 따라서 합의 (4)의 (i)에 의해 $u \in \Gamma$마다 안쪽 합은 $1 - 1 = 0$이고, 합의 (4)의 (iv)에 의해 바깥 합은 $0$이다.

$x \in \mathbb{R}^n$의 모든 값이 $1$이라 하자. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $L_G x$의 $i$번째 값은 $k$번째 항이 $(L_G)_{i,k} \cdot 1 = (L_G)_{i,k}$인 길이 $n$인 실수의 열의 합이고, 합의 (2)의 (ii)에 의해 이것은 $\sum_{q \in V} (L_G)_{i,q} = 0$이다. 따라서 $L_G x = 0$이다. $x(1) = 1 \ne 0$이므로 $x \ne 0$이고, [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)에 의해 $\det L_G = 0$이다.

**(4)의 증명.** $G$가 변이 없는 그래프이면 [[graph|그래프]]의 (4)의 (i)에 의해 모든 $i$에서 $\Gamma_G(i) = \emptyset$이므로 차수의 (1)에 의해 $\deg_G(i) = 0$이고, $E = \emptyset$이므로 $i \ne j$인 성분도 $0$이다. $G = K_n$이면 그래프의 (4)의 (iii)에 의해 서로 다른 두 꼭짓점은 모두 인접하고 $\Gamma_G(i) = V - \{i\}$이므로, 그래프의 (2)의 (iv)와 차수의 (1)에 의해 $\deg_G(i) = |V - \{i\}| = n - 1$이다. 따라서 대각성분은 $n - 1$이고 나머지 성분은 $-1$이다.
:::

## 예시와 반례

:::example[세 꼭짓점의 경로 그래프]
$V = \{1, 2, 3\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$인 그래프 $G$에서 차수는 $\deg_G(1) = 1$, $\deg_G(2) = 2$, $\deg_G(3) = 1$입니다. 따라서
$$
L_G = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}
$$
입니다. 둘째 행은 (2)대로 $e_2 - e_1 = (-1, 1, 0)$과 $e_2 - e_3 = (0, 1, -1)$을 더한 것이고, 행마다 성분의 합은 $0$입니다. [[determinant|행렬식]]의 (4)의 $3 \times 3$ 공식으로 계산하면
$$
\begin{aligned}
&\det L_G \\
&\quad = 1 \cdot \bigl(2 \cdot 1 - (-1)(-1)\bigr) \\
&\qquad - (-1)\bigl((-1) \cdot 1 - (-1) \cdot 0\bigr) \\
&\qquad + 0 = 1 - 1 = 0
\end{aligned}
$$
이어서 (3)과 맞습니다.
:::

:::example[번호를 바꾸면 행렬이 바뀐다]
같은 모양의 경로 그래프라도 가운데 꼭짓점의 번호가 $1$이면, 곧 변이 $\{2, 1\}$, $\{1, 3\}$이면 라플라스 행렬은
$$
\begin{pmatrix} 2 & -1 & -1 \\ -1 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}
$$
으로 앞의 예와 다른 행렬입니다. 라플라스 행렬은 꼭짓점에 붙인 번호에 따라 정해집니다. 두 행렬의 대각성분은 둘 다 $1$ 두 개와 $2$ 하나이고, $2$가 놓인 자리만 다릅니다.
:::

:::example[K₃와 K₂]
(4)에 의해
$$
\begin{gathered}
L_{K_2} = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}, \\
L_{K_3} = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}
\end{gathered}
$$
입니다. $\det L_{K_2} = 1 \cdot 1 - (-1)(-1) = 0$입니다. $K_1$의 라플라스 행렬은 성분이 $0$ 하나인 $1 \times 1$ 행렬이고 행렬식은 $0$입니다.
:::

## 확인 질문

:::check[L_G 의 대각성분을 모두 더하면 무엇인가?]
$2|E|$입니다. 대각성분은 차수이므로 그 합은 $\sum_{v \in V} \deg_G(v)$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해 이것은 $2|E|$입니다. 앞의 경로 그래프에서는 $1 + 2 + 1 = 4 = 2 \cdot 2$입니다.
:::

:::check[L_G 를 알면 G 를 알 수 있는가?]
네. 꼭짓점 집합은 $L_G$의 크기 $n$으로 $\{1, \dots, n\}$이고, 서로 다른 $i$, $j$에 대하여 $\{i, j\} \in E$인 것은 정확히 $(L_G)_{i,j} = -1$일 때입니다. 그래서 $E$는 $(L_G)_{i,j} = -1$이고 $i \ne j$인 $\{i, j\}$ 전체의 집합입니다. 대각성분은 나머지 성분에서 다시 얻어지므로 새로 알려 주는 것이 없습니다.
:::

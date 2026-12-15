---
title: 케일리 공식
title_en: Cayley's Formula
aliases: [케일리의 나무 공식, 완전그래프의 생성나무의 개수, 이름표 붙은 나무의 개수, Cayley's formula, number of labelled trees]
kind: theorem
field: combinatorics
msc: ["05C30", "05C05"]
level: undergrad
summary: n ≥ 2이면 완전그래프 K_n의 생성나무의 개수는 n^{n−2}이고, 따라서 꼭짓점 집합이 {1, …, n}인 나무도 n^{n−2}개이다. n = 1이면 둘 다 1개이다. 증명은 행렬-나무 정리로 대각성분이 n − 1이고 나머지가 −1인 (n − 1) × (n − 1) 행렬의 행렬식을 구하는 것이고, 첫째 행을 모든 행의 합으로 바꾼 뒤 그 행을 나머지 행에 더해 삼각행렬로 만든다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, real-function-space, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, number-of-functions, matrix, standard-basis, minor-matrix, determinant, eigenvalues-of-triangular-matrix, determinant-of-triangular-matrix, determinant-with-row-sums, graph, subgraph, graph-isomorphism, tree, spanning-tree, laplacian-matrix-of-a-graph, matrix-tree-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.5 Application: Counting the spanning trees of Kn, 식 (24) 뒤의 계산과 각주 63, p.231–234 (g.txt:10827–11012); Theorem 5.14.8, p.234 (11014–11016); Corollary 5.14.9 와 그 증명, 그 뒤의 문단과 각주 66, p.235 (11023–11037, 11055–11064); 5.14.1 Introduction, Example 5.14.1, p.227–228 (10621–10678)"
    checked: original
    note: "Theorem 5.14.8 은 'Let n be a positive integer. Then, the # of spanning trees of the complete graph Kn is n^{n−2}.' 라고 진술하고, Corollary 5.14.9 는 꼭짓점 집합이 {1, 2, …, n} 인 단순 그래프 가운데 나무인 것의 개수가 n^{n−2} 라고 진술하며, 그 증명은 그런 그래프가 정확히 K_n 의 생성나무라는 한 문장이다. (3)이 이것이다. 출처의 진술은 n = 1 을 포함하고, 각주 63 은 행렬식을 구하는 세 길이 모두 n ≥ 2 를 요구하지만 n = 1 은 자명하다고 적는다. 이 사이트의 거듭제곱은 음의 지수를 정의하지 않으므로 n = 1 은 (2)로 따로 둔다. 5.14.5 는 행렬-나무 정리를 r = 1 에 써서 (n − 1) × (n − 1) 행렬(식 (24) 의 K_n 의 Laplacian 에서 첫째 행과 열을 지운 것. 대각 n − 1, 나머지 −1)의 행렬식을 구하고, 행 변환, 'matrix determinant lemma', 고유벡터의 세 가지 길을 보인다. 행 변환의 길은 첫째 행을 다른 모든 행에서 빼고, 첫째 행이 아닌 행에서 n 을 하나씩 묶어 내고, 둘째 이후의 행을 첫째 행에 더해 대각성분이 1 인 삼각행렬을 얻는다. 이 항목의 (1)도 행 변환의 길이지만 순서가 다르다: 첫째 행을 모든 행의 합(모든 값이 1 인 행)으로 바꾸고, 그 행을 나머지 행에 더해 대각성분이 1, n, …, n 인 위삼각행렬을 얻는다. 이 항목은 행 변환 하나하나를 기본행렬로 쓰는 대신 '행마다 합인 행렬의 행렬식' 항목의 (1), (2)로 두 단계를 한 번에 한다. 이 항목은 r = n 을 쓴다. Theorem 5.14.8 뒤의 문단은 이 공식을 Borchardt 가 1860년에 먼저 발견했다고 적는다. 각주 66 은 이름표를 붙이지 않은 나무, 곧 동형인 것끼리 묶은 나무의 개수에는 좋은 식이 알려져 있지 않다고 적는다. 반례 '이름표를 지운 나무의 개수'가 이 구별을 n = 4 에서 보인다. Example 5.14.1 은 K₁, K₂ 의 생성나무가 하나씩, K₃ 의 생성나무가 셋이라고 적고 K₄ 의 생성나무 16 개를 모두 그린 뒤 '(There are only two non-isomorphic ones among them.)' 라고 적으며, 이 예가 n^{n−2} 를 짐작하게 한다고 적는다. 예시 'K₄ 의 생성나무 16개'와 '작은 n 의 값', 확인 질문 '꼭짓점 집합이 {1, 2, 3} 인 나무를 모두 적으면?'은 같은 셈이고, 반례 '이름표를 지운 나무의 개수'의 n = 4 에서의 두 동형류는 그 괄호 안 문장과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점 집합, 완전그래프 $K_n$은 [[graph|그래프]]의 것이고, 생성 부분그래프는 [[subgraph|부분그래프]]의 것이며, 나무는 [[tree|나무와 숲]]의 것이고, 생성나무와 그 개수는 [[spanning-tree|생성나무]]와 [[matrix-tree-theorem|행렬-나무 정리]]의 것이다. 행렬과 소행렬, 행렬식은 [[matrix|행렬]], [[minor-matrix|소행렬]], [[determinant|행렬식]]의 것이고, 실수의 거듭제곱 $n^k$은 [[power-of-a-real-number]]의 것이다. [[real-number-arithmetic]]의 (K7)에 의해 정수를 실수로 본다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (행렬식) $n \ge 2$이면, 대각성분이 모두 $n - 1$이고 대각 밖의 성분이 모두 $-1$인 $(n - 1) \times (n - 1)$ 행렬의 행렬식은 $n^{n-2}$이다.
2. (케일리 공식) $n \ge 2$이면 $K_n$의 생성나무의 개수는 $n^{n-2}$이다. $n = 1$이면 $K_1$의 생성나무의 개수는 $1$이다.
3. (꼭짓점 집합이 $\{1, \dots, n\}$인 나무) 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프 가운데 나무인 것 전체의 집합은 $K_n$의 생성나무 전체의 집합과 같다. 따라서 그런 나무는 $n \ge 2$이면 $n^{n-2}$개이고, $n = 1$이면 $1$개이다.
:::

:::english
Graphs, vertex sets and the complete graph $K_n$ are as in the entry on graphs; spanning subgraphs are as in the entry on subgraphs; trees are as in the entry on trees and forests; spanning trees and their number are as in the entries on spanning trees and on the matrix-tree theorem. Matrices, minor matrices and determinants are as in the entries on matrices, minor matrices and determinants, and the real power $n^k$ is as in the entry on powers of real numbers. By (K7) we regard integers as real numbers.

The following hold, where $n$ is a natural number.

1. (A determinant) If $n \ge 2$, the $(n - 1) \times (n - 1)$ matrix whose diagonal entries are all $n - 1$ and whose off-diagonal entries are all $-1$ has determinant $n^{n-2}$.
2. (Cayley's formula) If $n \ge 2$, the number of spanning trees of $K_n$ is $n^{n-2}$. If $n = 1$, $K_1$ has exactly one spanning tree.
3. (Trees with vertex set $\{1, \dots, n\}$) The set of graphs with vertex set $\{1, \dots, n\}$ that are trees equals the set of spanning trees of $K_n$. Hence there are $n^{n-2}$ such trees if $n \ge 2$, and exactly one if $n = 1$.
:::

## 직관

행렬-나무 정리는 생성나무를 세는 일을 행렬식 하나로 바꿉니다. $K_n$에서는 그 행렬이 대각성분 $n - 1$, 나머지 $-1$인 아주 고른 꼴이어서 손으로 계산할 수 있습니다. 이 행렬의 모든 행을 더하면 각 열에서 $(n - 1) - (n - 2) = 1$이 되어 모든 값이 $1$인 행이 나옵니다. 그 행을 다른 행에 더하면 $-1$이 모두 $0$이 되고 대각성분만 $n$으로 남습니다. 그러면 위삼각행렬이 되어 행렬식은 대각성분의 곱 $1 \cdot n \cdots n = n^{n-2}$입니다.

꼭짓점 집합이 $\{1, \dots, n\}$인 그래프는 모두 $K_n$의 생성 부분그래프이므로, 케일리 공식은 "이름표 $1, \dots, n$을 붙인 나무의 개수"이기도 합니다((3)). 모양이 같은 나무라도 이름표가 다르게 붙으면 다른 나무로 셉니다.

## 증명

:::idea
(1)은 [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]을 두 번 쓴다. 첫째 행을 모든 행의 합으로 바꾸어도 행렬식이 그대로인 것은 그 항목의 (1)에서 같은 행이 두 번 나오는 항이 $0$이기 때문이고, 그 행을 나머지 행에 더한 행렬도 같은 까닭으로 그 항목의 (2)에서 행렬식이 그대로이다. 마지막 행렬은 위삼각행렬이다. (2)는 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (4)와 [[matrix-tree-theorem|행렬-나무 정리]]이고, (3)은 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프의 변이 모두 $K_n$의 변이라는 것이다.
:::

:::hint
(1)에서 $n = 3$이면 행렬은 $\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$이고, 첫째 행을 두 행의 합 $(1, 1)$로 바꾸면 $\begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix}$, 그 첫째 행을 둘째 행에 더하면 $\begin{pmatrix} 1 & 1 \\ 0 & 3 \end{pmatrix}$입니다. 세 행렬의 행렬식은 모두 $3$입니다.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을, "행렬식의 (n)"은 [[determinant|행렬식]]의 (n)을 뜻한다. 같은 크기의 두 행렬은 [[matrix|행렬]]의 (2)에 의해 모든 성분이 같을 때 같고, 행렬의 행은 $\mathbb{R}^m$의 원소로 본다([[real-function-space|실숫값 함수의 공간과 ℝⁿ]]).

**(1)의 증명.** $m = n - 1$로 두면 $m$은 자연수이다. $M$을 대각성분이 모두 $n - 1$이고 나머지 성분이 모두 $-1$인 $m \times m$ 행렬이라 하고, $M$의 $s$번째 행을 $\rho_s$, 모든 값이 $1$인 $\mathbb{R}^m$의 원소를 $u$라 하자.

먼저 $q \in \{1, \dots, m\}$에서 $\sum_{s \in \{1, \dots, m\}} \rho_s(q) = 1$이다. 합의 (5)의 (ii)를 $\{q\}$에 쓰고 합의 (1)의 (iii), (4)의 (iv)를 쓰면, $\{1, \dots, m\} - \{q\}$는 원소가 $m - 1$개이고 그 위에서 $\rho_s(q) = -1$이므로 이 합은 $(n - 1) + (m - 1)(-1) = (n - 1) - (n - 2) = 1$이다.

*첫째 단계.* $M$의 첫째 행을 $u$로 바꾼 행렬을 $B$라 하자. 위의 계산에 의해 모든 $q$에서 $B$의 $(1, q)$ 성분은 $\sum_{s \in \{1, \dots, m\}} \rho_s(q)$이다. [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (1)을 $p = 1$, $S = \{1, \dots, m\}$, $b(s) = \rho_s$에 쓰면, $B$의 첫째 행을 $\rho_s$로 바꾼 행렬을 $B_s$라 할 때 $\det B = \sum_{s \in \{1, \dots, m\}} \det B_s$이다. $B_1 = M$이다. $s \ne 1$이면 $B_s$의 첫째 행과 $s$번째 행이 모두 $\rho_s$이므로 행렬식의 (1)의 (ii)에 의해 $\det B_s = 0$이다. 합의 (5)의 (ii)를 $\{1\}$에 쓰고 합의 (1)의 (iii), (4)의 (iv)를 쓰면 $\det B = \det M$이다.

*둘째 단계.* $C$를 첫째 행이 $u$이고, $2 \le i \le m$인 $i$번째 행이 $n e_i$인 $m \times m$ 행렬이라 하자. $2 \le i \le m$이면 모든 $q$에서 $\rho_i(q) + u(q)$는 $q = i$일 때 $(n - 1) + 1 = n$, $q \ne i$일 때 $-1 + 1 = 0$이므로 $C$의 $i$번째 행은 $\rho_i + u$이다. 행렬식을 행마다 합으로 나누려고 $X = \{1, 2\}$로 두고 $S_1 = \{1\}$, $a_1(1) = u$로, $2 \le i \le m$이면 $S_i = \{1, 2\}$, $a_i(1) = \rho_i$, $a_i(2) = u$로 정한다. 그러면 모든 $i$, $q$에서 $C$의 $(i, q)$ 성분은 $\sum_{t \in S_i} a_i(t)(q)$이다(합의 (1)의 (iii)과 (5)의 (i)). [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (2)에 의해 $\det C = \sum_{g \in \mathcal{S}} \det C_g$이고, 여기서 $C_g$는 $i$번째 행이 $a_i(g(i))$인 행렬이다. $g_0$을 모든 $i$에서 $g_0(i) = 1$인 함수라 하면 $g_0 \in \mathcal{S}$이고 $C_{g_0}$는 첫째 행이 $u$이고 나머지 행이 $M$의 것이므로 $B$이다. $g \in \mathcal{S}$이고 $g \ne g_0$이면 $g(i) = 2$인 $i \ge 2$가 있고, $C_g$의 첫째 행과 $i$번째 행이 모두 $u$이므로 행렬식의 (1)의 (ii)에 의해 $\det C_g = 0$이다. 합의 (5)의 (ii)를 $\{g_0\}$에 쓰고 합의 (1)의 (iii), (4)의 (iv)를 쓰면 $\det C = \det B$이다.

*셋째 단계.* $i > q$이면 $i \ge 2$이고 $q \ne i$이므로 $C$의 $(i, q)$ 성분은 $n e_i(q) = 0$이다. 곧 $C$는 [[eigenvalues-of-triangular-matrix|위삼각행렬]]이고, 대각성분은 $1, n, \dots, n$($n$이 $m - 1$개)이다. [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 $\det C$는 이 길이 $m$인 열의 곱이다. [[finite-product-of-reals|실수의 유한 곱]]의 (6)을 $k = 1$에 쓰면 이 곱은 모든 항이 $n$인 길이 $m - 1$인 열의 곱에 $1$을 곱한 것이고, 그 항목의 (4)에 의해 $n^{m-1} = n^{n-2}$이다. 따라서 $\det M = \det B = \det C = n^{n-2}$이다.

**(2)의 증명.** $n \ge 2$라 하자. [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (4)에 의해 $L_{K_n}$은 대각성분이 $n - 1$이고 나머지가 $-1$이다. [[minor-matrix|소행렬]]의 (1)에 의해 $s_n(i) = i$이므로 $(L_{K_n})^{(n,n)}$의 $(i, l)$ 성분은 $(L_{K_n})_{i,l}$이고, 따라서 $(L_{K_n})^{(n,n)}$은 (1)의 행렬이다. [[matrix-tree-theorem|행렬-나무 정리]]의 (1)을 $r = n$에 쓰면 $K_n$의 생성나무의 개수는 $n^{n-2}$이다. $n = 1$이면 $K_1$은 꼭짓점이 하나인 그래프이므로 행렬-나무 정리의 (2)에 의해 생성나무의 개수는 $1$이다.

**(3)의 증명.** $V = \{1, \dots, n\}$이라 하고 $K_n = (V, E_n)$이라 하자. $T = (V, F)$가 나무이면, [[graph|그래프]]의 정의에 의해 $F$의 원소는 원소를 $2$개 갖는 $V$의 부분집합이므로 $F \subseteq E_n$이고, [[subgraph|부분그래프]]의 정의에 의해 $T$는 $K_n$의 생성 부분그래프이다. 따라서 $T$는 $K_n$의 생성나무이다. 거꾸로 $K_n$의 생성나무는 꼭짓점 집합이 $V$인 그래프이고 나무이다. 따라서 두 집합은 같고, 개수는 (2)에서 나온다.
:::

## 예시와 반례

:::example[K₄ 의 생성나무 16개]
$n = 4$이면 (2)에 의해 $K_4$의 생성나무는 $4^2 = 16$개입니다. (1)의 행렬은
$$
\begin{pmatrix} 3 & -1 & -1 \\ -1 & 3 & -1 \\ -1 & -1 & 3 \end{pmatrix}
$$
이고, 행렬식의 $3 \times 3$ 공식으로 $3(9 - 1) - (-1)(-3 - 1) + (-1)(1 + 3) = 24 - 4 - 4 = 16$입니다. 이 $16$개를 늘어놓을 수도 있습니다. 한 꼭짓점이 나머지 셋과 인접한 별 모양 나무는 가운데 꼭짓점을 고르는 $4$개입니다. 네 꼭짓점을 한 줄로 잇는 경로 모양 나무는 꼭짓점을 늘어놓는 $24$가지 가운데 앞뒤를 바꾼 둘이 같은 그래프이므로 $12$개입니다. 이 $4 + 12 = 16$개는 서로 다르므로, (3)에 의해 꼭짓점 집합이 $\{1, 2, 3, 4\}$인 나무는 이것이 전부입니다.
:::

:::example[작은 n 의 값]
$n = 2$이면 $2^0 = 1$이고, $K_2$는 그 자신이 나무입니다. $n = 3$이면 $3^1 = 3$이고, $K_3$의 세 변 가운데 둘을 고른 세 그래프입니다. $n = 5$이면 $5^3 = 125$입니다.
:::

:::counterexample[이름표를 지운 나무의 개수]
(3)은 꼭짓점 집합이 정확히 $\{1, \dots, n\}$인 나무를 셉니다. [[graph-isomorphism|동형]]인 나무를 하나로 묶어 세면 수가 다릅니다. $n = 4$에서 앞의 예의 $16$개는 별 모양 $4$개끼리, 경로 모양 $12$개끼리 서로 동형이고, 별 모양과 경로 모양은 동형이 아닙니다(차수가 $3$인 꼭짓점이 별 모양에만 있습니다). 그래서 묶어 센 수는 $2$이지만 케일리 공식의 수는 $16$입니다.
:::

## 확인 질문

:::check[n = 1 에서 n^{n−2} 를 쓰지 않는 까닭은?]
이 사이트의 [[power-of-a-real-number|실수의 거듭제곱]]은 지수가 $0$ 이상인 정수일 때만 정의되어 $1^{-1}$이 정의되지 않습니다. 그래서 (2)와 (3)은 $n = 1$을 따로 적었고, 그 값 $1$은 꼭짓점이 하나인 그래프의 생성나무가 그 자신 하나라는 것([[matrix-tree-theorem|행렬-나무 정리]]의 (2))에서 나옵니다.
:::

:::check[꼭짓점 집합이 {1, 2, 3} 인 나무를 모두 적으면?]
변 집합이 $\{\{1, 2\}, \{1, 3\}\}$, $\{\{1, 2\}, \{2, 3\}\}$, $\{\{1, 3\}, \{2, 3\}\}$인 세 그래프입니다. (3)에 의해 $3^{3-2} = 3$개이고, 변이 $3 - 1 = 2$개인 $K_3$의 생성 부분그래프는 이 셋뿐이며 모두 연결 그래프입니다.
:::

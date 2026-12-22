---
title: 완전 유니모듈러 행렬과 정수 극점
title_en: Totally Unimodular Matrices and Integral Extreme Points
aliases: [완전 유니모듈러, 완전 단모듈 행렬, 정수 극점, 정수 최적해, 그래프의 결합행렬, 꼭짓점과 변의 결합행렬, totally unimodular matrix, TU matrix, integral polyhedron, incidence matrix of a graph]
kind: theorem
field: combinatorics
msc: ["90C10", "05C50"]
level: undergrad
summary: 모든 소행렬식이 0, 1, −1 가운데 하나인 행렬을 완전 유니모듈러라 한다. 이런 행렬 A 와 성분이 모두 정수인 b 에 대하여 Ax ≤ b 인 다면체와 Ax ≤ b, x ≥ 0 인 다면체의 극점은 성분이 모두 정수이고, 그런 선형계획 문제에 최적해가 있으면 정수 최적해가 있다. 이분 그래프의 꼭짓점과 변의 결합행렬은 완전 유니모듈러이다.
requires: [pigeonhole-principle, mathematical-induction, maximum-of-finite-set, matrix, elementary-matrix, transpose, matrix-product-over-a-ring, determinant, determinant-of-transpose, determinant-of-product, cofactor-expansion, determinant-over-a-commutative-ring, minors-of-a-matrix, integer-matrix-inverse, order-of-symmetric-group, linear-independence, componentwise-order-on-rn, polyhedron, extreme-point, extreme-points-of-a-polyhedron, linear-program, dual-linear-program, optimal-extreme-point, graph, bipartite-graph]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "TotallyUnimodular.lean:35–39 (IsTotallyUnimodular), 41–58 (isTotallyUnimodular_iff), 72–75 (IsTotallyUnimodular.apply)"
    checked: original
    note: "정의와 (1), (2)의 (i)의 근거이다. 출처의 정의는 행 번호와 열 번호를 단사로 고른 정사각행렬 전체에 대한 조건이고, 이 항목의 정의는 커지는 순서로 고른 부분행렬, 곧 소행렬식에 대한 조건이다. 둘이 같은 조건이라는 것은 이 항목의 (1)에서 나온다. (1)에서 단사가 아닌 경우를 같은 두 행이나 같은 두 열로 처리하는 것은 41–58줄과 같다."
  - ref: mathlib4-convexity
    loc: "TotallyUnimodular.lean:84–88 (IsTotallyUnimodular.transpose), 119–157 (IsTotallyUnimodular.fromRows_unitlike), 166–169 (fromRows_one_isTotallyUnimodular_iff)"
    checked: original
    note: "(2)의 전치행렬과 쌓은 행렬에 관한 부분의 근거이다. 출처는 행마다 0 이 아닌 성분이 많아야 하나이고 그것이 1 이나 −1 인 행렬을 아래에 쌓는 경우까지 진술하고, 차수에 대한 귀납과 그런 행을 따라 전개하는 것으로 증명한다. 이 항목은 단위행렬과 그 −1 배만 쌓고 같은 방법으로 증명한다. TotallyUnimodular.lean 은 다면체와 그래프를 다루지 않는다. (3)–(5)의 증명은 이 사이트의 항목들을 바탕으로 썼다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]]이라 하자. 자연수 $k$와 함수 $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$에 대한 $k \times k$ 행렬 $A[\sigma, \tau]$, 순증가 함수, 부분행렬과 소행렬식은 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것을 $R = \mathbb{R}$에 쓴 것이다. 곧 $A[\sigma, \tau]$의 $(i, l)$ 성분은 $a_{\sigma(i), \tau(l)}$이고, $A$의 $k$차 소행렬식은 $s$와 $t$가 순증가일 때의 $\det A[s, t]$이다. $\det$는 [[determinant|행렬식]]이다.

**완전 유니모듈러.** $A$가 **완전 유니모듈러**(totally unimodular)인 것은 정확히 $k \le m$, $k \le n$인 모든 자연수 $k$에 대하여 $A$의 모든 $k$차 소행렬식이 $0$, $1$, $-1$ 가운데 하나일 때이다.

**그래프의 결합행렬.** $G = (V, E)$가 [[graph|그래프]]이고 $E \ne \emptyset$이라 하자. $p = |V|$, $q = |E|$이고 $v : \{1, \dots, p\} \to V$와 $e : \{1, \dots, q\} \to E$가 전단사일 때, $(j, k)$ 성분이 $v(j) \in e(k)$이면 $1$이고 $v(j) \notin e(k)$이면 $0$인 $p \times q$ 행렬을 나열 $v$, $e$에 대한 $G$의 **결합행렬**(incidence matrix)이라 한다. 행은 꼭짓점, 열은 변에 대응하고, 열마다 $1$이 정확히 둘 있다. 나열을 바꾸면 행과 열의 순서가 바뀐다. $E = \emptyset$인 그래프에는 결합행렬을 정하지 않는다.

다음이 성립한다. $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.

1. (번호를 고르는 순서) $A$가 완전 유니모듈러이면 모든 자연수 $k$와 모든 함수 $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$에 대하여 $\det A[\sigma, \tau]$는 $0$, $1$, $-1$ 가운데 하나이다.
2. (기본 성질) $A$가 완전 유니모듈러라 하자.
   - (i) $A$의 모든 성분은 $0$, $1$, $-1$ 가운데 하나이다.
   - (ii) [[transpose|전치행렬]] $A^T$와 $-A$는 완전 유니모듈러이다.
   - (iii) [[polyhedron|위아래로 쌓은 행렬]] $\begin{pmatrix} A \\ I_n \end{pmatrix}$과 $\begin{pmatrix} A \\ -I_n \end{pmatrix}$은 완전 유니모듈러이다.
3. (정수 극점) $A$가 완전 유니모듈러이고 $b$의 성분이 모두 정수이면, 두 다면체
   $$
   \begin{gathered}
   \{x \in \mathbb{R}^n : Ax \le b\}, \\
   \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}
   \end{gathered}
   $$
   의 모든 [[extreme-point|극점]]은 성분이 모두 정수이다.
4. (정수 최적해) $A$가 완전 유니모듈러라 하자. $A$, $b$, $c$의 대칭 꼴의 [[linear-program|선형계획 문제]]와 그 [[dual-linear-program|쌍대 문제]]를 생각한다.
   - (i) $b$의 성분이 모두 정수이고 대칭 꼴의 문제에 최적해가 있으면, 성분이 모두 정수인 최적해가 있다.
   - (ii) $c$의 성분이 모두 정수이고 쌍대 문제에 최적해가 있으면, 성분이 모두 정수인 쌍대 문제의 최적해가 있다.
5. (이분 그래프의 결합행렬) $G = (V, E)$가 [[bipartite-graph|이분 그래프]]이고 $E \ne \emptyset$이면 $G$의 모든 결합행렬은 완전 유니모듈러이다.
:::

:::english
Let $m$, $n$ be natural numbers and let $A$ be an $m \times n$ matrix. For a natural number $k$ and functions $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$, the $k \times k$ matrix $A[\sigma, \tau]$, strictly increasing functions, submatrices and minors are those of the entry on minors, taken with $R = \mathbb{R}$. That is, the $(i, l)$ entry of $A[\sigma, \tau]$ is $a_{\sigma(i), \tau(l)}$, and the minors of $A$ of order $k$ are the numbers $\det A[s, t]$ with $s$ and $t$ strictly increasing. Here $\det$ is the determinant.

**Totally unimodular.** $A$ is **totally unimodular** exactly when, for every natural number $k$ with $k \le m$ and $k \le n$, every minor of $A$ of order $k$ is one of $0$, $1$, $-1$.

**Incidence matrix of a graph.** Let $G = (V, E)$ be a graph with $E \ne \emptyset$. Let $p = |V|$, $q = |E|$ and let $v : \{1, \dots, p\} \to V$ and $e : \{1, \dots, q\} \to E$ be bijections. The $p \times q$ matrix whose $(j, k)$ entry is $1$ if $v(j) \in e(k)$ and $0$ if $v(j) \notin e(k)$ is called the **incidence matrix** of $G$ for the enumerations $v$, $e$. Rows correspond to vertices and columns to edges, and each column has exactly two $1$s. Changing the enumerations changes the order of the rows and columns. No incidence matrix is defined for a graph with $E = \emptyset$.

The following hold. Here $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$, and $\le$ between vectors is the componentwise order on $\mathbb{R}^n$.

1. (Order of the chosen indices) If $A$ is totally unimodular, then for every natural number $k$ and all functions $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$, the number $\det A[\sigma, \tau]$ is one of $0$, $1$, $-1$.
2. (Basic properties) Let $A$ be totally unimodular.
   - (i) Every entry of $A$ is one of $0$, $1$, $-1$.
   - (ii) The transpose $A^T$ and $-A$ are totally unimodular.
   - (iii) The stacked matrices $\begin{pmatrix} A \\ I_n \end{pmatrix}$ and $\begin{pmatrix} A \\ -I_n \end{pmatrix}$ are totally unimodular.
3. (Integral extreme points) If $A$ is totally unimodular and all components of $b$ are integers, then all components of every extreme point of the two polyhedra
   $$
   \begin{gathered}
   \{x \in \mathbb{R}^n : Ax \le b\}, \\
   \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}
   \end{gathered}
   $$
   are integers.
4. (Integral optimal solutions) Let $A$ be totally unimodular. Consider the linear program in symmetric form given by $A$, $b$, $c$ and its dual problem.
   - (i) If all components of $b$ are integers and the problem in symmetric form has an optimal solution, then it has an optimal solution all of whose components are integers.
   - (ii) If all components of $c$ are integers and the dual problem has an optimal solution, then the dual problem has an optimal solution all of whose components are integers.
5. (Incidence matrices of bipartite graphs) If $G = (V, E)$ is a bipartite graph and $E \ne \emptyset$, then every incidence matrix of $G$ is totally unimodular.
:::

## 직관

연립방정식 $Ax = b$의 $A$와 $b$가 정수로만 되어 있어도 해는 분수가 되기 쉽습니다. [[cramers-rule|크라메르 공식]]을 보면 분수는 한 곳에서만 생깁니다. 분자 $\det A_k(b)$는 정수를 더하고 곱한 것이라 정수이고, 나누는 수가 $\det A$입니다. $\det A$가 $1$이나 $-1$이면 나누어도 정수입니다.

[[extreme-points-of-a-polyhedron|다면체의 극점]]은 행을 $n$개 골라 만든 연립방정식의 해입니다. 어떤 $n$개를 고르게 될지 미리 알 수 없으므로, 어떻게 골라도 행렬식이 $0$, $1$, $-1$ 가운데 하나이면 좋겠습니다. 이 바람을 그대로 조건으로 적은 것이 완전 유니모듈러입니다. $x \ge 0$이라는 조건은 $-I_n$의 행을 더하므로, 그 행이 섞여도 괜찮다는 (2)의 (iii)이 필요합니다. 거기서 더 작은 소행렬식이 나오기 때문에 정의는 $n$차만이 아니라 모든 차수의 소행렬식을 봅니다.

물건을 반 개 고를 수 없는 문제는 변수가 정수라는 조건을 더해야 해서 선형계획 문제가 아니게 됩니다. (4)는 $A$가 완전 유니모듈러이면 그 조건을 잊고 풀어도 답이 정수인 것이 있다고 말합니다.

(5)는 이런 행렬이 그래프에서 저절로 생긴다는 것입니다. 이분 그래프에서는 변마다 한 끝이 $X$에, 다른 끝이 $Y$에 있으므로, $X$ 쪽 행을 모두 더한 것과 $Y$ 쪽 행을 모두 더한 것이 똑같이 $(1, \dots, 1)$입니다. 정사각 모양으로 골라낸 부분에서도 열마다 두 끝이 모두 들어 있으면 같은 일이 일어나 행들이 일차종속이 되고 행렬식은 $0$입니다. 한 끝만 들어 있는 열이 있으면 그 열을 따라 전개해 더 작은 부분으로 넘어갑니다. 삼각형에서는 꼭짓점을 이렇게 두 쪽으로 가를 수 없고, 실제로 행렬식이 $2$나 $-2$입니다.

## 증명

:::idea
(1)은 이웃한 두 번호를 맞바꾸면 행렬식의 부호만 바뀐다는 것으로 커지는 순서로 옮긴다. (2)의 (iii)과 (5)는 차수에 대한 귀납으로, $0$이 아닌 성분이 하나뿐인 행이나 열을 따라 전개한다. (3)은 극점의 성분을 주는 크라메르 공식의 분모가 $1$이나 $-1$이라는 것이고, (4)는 극점인 최적해가 있다는 것과 (3)을 합친 것이다.
:::

:::hint
$\sigma$가 단사이지만 커지는 순서가 아니면 $\sigma(i) > \sigma(i + 1)$인 $i$가 있다. $i$번째 행과 $(i + 1)$번째 행을 맞바꾸면 $1 \cdot \sigma(1) + 2 \cdot \sigma(2) + \cdots + k \cdot \sigma(k)$는 커지는가, 작아지는가?
:::

:::hint
(5)에서 $N[\sigma, \tau]$의 열은 $N$의 열에서 자리 몇 개를 고른 것이므로 $1$이 많아야 둘 있다. $1$이 없는 열이 있는 경우, $1$이 하나인 열이 있는 경우, 모든 열에 $1$이 둘 있는 경우로 나누어 보자.
:::

:::proof
**준비.** $\{0, 1, -1\}$을 $U$로 쓴다. $a, a' \in U$이면 $aa' \in U$이고 $-a \in U$이다. 가환환 위의 행렬식의 (5)와 환 위의 행렬의 곱과 전치의 (7)에 의해 $R = \mathbb{R}$일 때 소행렬식 항목의 행렬식, 소행렬, 전치는 실행렬의 것과 같다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]], [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]). 소행렬식 항목의 진술 (n)을 "소행렬식의 (n)"이라 부른다. 다음 셋을 쓴다. $M$은 아무 실행렬이고, $\sigma$와 $\tau$는 $\{1, \dots, k\}$에서 $M$의 행 번호의 집합과 열 번호의 집합으로 가는 함수이다.

- (가) $\sigma$가 단사가 아니면 $M[\sigma, \tau]$의 어떤 두 행이 같으므로 행렬식의 (1)의 (ii)에 의해 $\det M[\sigma, \tau] = 0$이다. $\tau$가 단사가 아니면 어떤 두 열이 같으므로 [[determinant-of-transpose|전치행렬의 행렬식]]의 (4)에 의해 $\det M[\sigma, \tau] = 0$이다.
- (나) $k \ge 2$이고 $i, l \in \{1, \dots, k\}$이면, 소행렬식의 (8)과 $A[\sigma, \tau]$의 정의에 의해 $M[\sigma, \tau]$의 $(i, l)$ 소행렬은 $M[\sigma, \tau][s_i, s_l] = M[\sigma \circ s_i, \tau \circ s_l]$이다.
- (다) $k \ge 2$이고, $M[\sigma, \tau]$의 어떤 행이나 어떤 열에서 $0$이 아닌 성분이 $(i, l)$ 성분 하나뿐이며 그 값이 $1$이나 $-1$이라 하자. 그 행이나 열을 따라 [[cofactor-expansion|여인수 전개]]의 (1)이나 (2)를 쓰면 (나)에 의해 $\det M[\sigma, \tau]$는 $\det M[\sigma \circ s_i, \tau \circ s_l]$이거나 그 $-1$배이다.

**(1)의 증명.** (가)에 의해 $\sigma$와 $\tau$가 단사라고 해도 된다. 먼저 다음을 보인다.

> ($\ast$) $M$이 $m' \times n'$ 행렬이고 $\sigma : \{1, \dots, k\} \to \{1, \dots, m'\}$이 단사, $\tau : \{1, \dots, k\} \to \{1, \dots, n'\}$이 함수이면, 순증가 함수 $s : \{1, \dots, k\} \to \{1, \dots, m'\}$이 있어 $\det M[\sigma, \tau]$는 $\det M[s, \tau]$이거나 $-\det M[s, \tau]$이다.

$\{1, \dots, k\}$의 치환 $\pi$ 가운데 $\det M[\sigma \circ \pi, \tau]$가 $\det M[\sigma, \tau]$이거나 그 $-1$배인 것 전체의 집합을 $\Pi$라 하자. 항등함수가 $\Pi$에 속하고, [[order-of-symmetric-group|대칭군]]은 유한집합이므로 $\Pi$는 공집합이 아닌 유한집합이다. 따라서 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해
$$
w(\pi) = \sum_{i=1}^{k} i \cdot \sigma(\pi(i))
$$
가 가장 큰 $\pi \in \Pi$가 있다. $s = \sigma \circ \pi$로 두자. $s$는 단사이다.

$s$가 순증가가 아니라 하자. 그러면 $k \ge 2$이고 $s(i) \ge s(i + 1)$인 $i \in \{1, \dots, k - 1\}$이 있다(없으면 $s(1) < s(2) < \cdots < s(k)$이다). $s$가 단사이므로 $s(i) > s(i + 1)$이다. $i$와 $i + 1$을 맞바꾸고 나머지를 그대로 두는 치환을 $\theta$라 하자. $M[s \circ \theta, \tau]$는 $M[s, \tau]$의 $i$번째 행과 $(i + 1)$번째 행을 맞바꾼 행렬이므로 [[elementary-matrix|기본행렬]]의 (2)와 행렬식의 (5)에 의해 $\det M[s \circ \theta, \tau] = -\det M[s, \tau]$이다. 따라서 $\pi \circ \theta \in \Pi$이다. 그런데
$$
\begin{aligned}
&w(\pi \circ \theta) - w(\pi) \\
&\quad = i\,s(i + 1) + (i + 1)\,s(i) \\
&\qquad - i\,s(i) - (i + 1)\,s(i + 1) \\
&\quad = s(i) - s(i + 1) > 0
\end{aligned}
$$
이므로 $w(\pi)$가 가장 크다는 것과 모순이다. 따라서 $s$는 순증가이고 ($\ast$)가 증명되었다.

이제 $\sigma$와 $\tau$가 단사일 때 (1)을 보이자. ($\ast$)를 $A$, $\sigma$, $\tau$에 쓰면 순증가인 $s$가 있어 $\det A[\sigma, \tau]$는 $\det A[s, \tau]$이거나 그 $-1$배이다. 소행렬식의 (7)과 전치행렬의 행렬식의 (1)에 의해 $\det A[s, \tau] = \det A^T[\tau, s]$이고, ($\ast$)를 $A^T$, $\tau$, $s$에 쓰면 순증가인 $t$가 있어 이것은 $\det A^T[t, s] = \det A[s, t]$이거나 그 $-1$배이다. $s$와 $t$가 단사이므로 [[pigeonhole-principle|비둘기집 원리]]의 (1)에 의해 $k \le m$이고 $k \le n$이며, $\det A[s, t]$는 $A$의 $k$차 소행렬식이다. 따라서 $\det A[s, t] \in U$이고 $\det A[\sigma, \tau] \in U$이다.

**(2)의 증명.** (i) 소행렬식의 (4)에 의해 $A$의 성분은 $A$의 1차 소행렬식이다.

(ii) $t : \{1, \dots, k\} \to \{1, \dots, n\}$과 $s : \{1, \dots, k\} \to \{1, \dots, m\}$이 순증가이면 소행렬식의 (7)과 전치행렬의 행렬식의 (1)에 의해 $\det A^T[t, s] = \det A[s, t] \in U$이다. 또 $(-A)[s, t] = -A[s, t]$이므로 [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 $\det (-A)[s, t] = (-1)^k \det A[s, t] \in U$이다.

(iii) $\varepsilon$이 $1$이나 $-1$이고 $M = \begin{pmatrix} A \\ \varepsilon I_n \end{pmatrix}$이라 하자. $M$은 $(m + n) \times n$ 행렬이고, 다면체 항목의 (1)의 (i)에 의해 $j \le m$이면 $j$번째 행은 $A$의 $j$번째 행, $1 \le j \le n$이면 $(m + j)$번째 행은 $\varepsilon e_j$이다. 모든 함수 $\sigma : \{1, \dots, k\} \to \{1, \dots, m + n\}$과 $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$에 대하여 $\det M[\sigma, \tau] \in U$임을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. 순증가인 $\sigma$, $\tau$는 그 특별한 경우이다.

$k = 1$이면 $\det M[\sigma, \tau]$는 $M$의 성분이고, (i)에 의해 $M$의 성분은 모두 $U$에 속한다. $k \ge 2$이고 $k - 1$에서 성립한다고 하자. (가)에 의해 $\tau$가 단사라고 해도 된다.

- 모든 $i$에서 $\sigma(i) \le m$이면 $M[\sigma, \tau] = A[\sigma, \tau]$이므로 (1)에 의해 $\det M[\sigma, \tau] \in U$이다.
- $\sigma(i) = m + j$, $1 \le j \le n$인 $i$가 있으면, $M[\sigma, \tau]$의 $i$번째 행의 $l$번째 값은 $\tau(l) = j$일 때 $\varepsilon$, 아니면 $0$이다. $\tau$가 단사이므로 $\tau(l) = j$인 $l$은 많아야 하나이다. 그런 $l$이 없으면 $i$번째 행이 영행이므로 행렬식의 (7)의 (a)에 의해 $\det M[\sigma, \tau] = 0$이다. 하나 있으면 (다)에 의해 $\det M[\sigma, \tau]$는 $\det M[\sigma \circ s_i, \tau \circ s_l]$이거나 그 $-1$배이고, 귀납 가정에 의해 $U$에 속한다.

**(3)의 증명.** $P = \{x \in \mathbb{R}^n : Ax \le b\}$이고 $x$가 $P$의 극점이라 하자. 다면체의 극점 항목의 (3)에 의해, 원소가 $n$개인 $S \subseteq \{1, \dots, m\}$과 전단사 $h : \{1, \dots, n\} \to S$가 있어 $i$번째 행이 $A$의 $h(i)$번째 행인 $n \times n$ 행렬 $A_h$와 $i$번째 값이 $b_{h(i)}$인 $b_h \in \mathbb{R}^n$에 대하여 모든 $k$에서
$$
x_k = (\det A_h)^{-1} \det (A_h)_k(b_h)
$$
이다. $h$를 $\{1, \dots, m\}$으로 가는 함수로 보고 $\{1, \dots, n\}$의 항등함수를 $\tau$라 하면 $A_h = A[h, \tau]$이므로 (1)에 의해 $\det A_h \in U$이다. 같은 항목의 (1)의 (ii)에 의해 $\det A_h \ne 0$이므로 $\det A_h$는 $1$이나 $-1$이고, $(\det A_h)^{-1} = \det A_h$이다. $(A_h)_k(b_h)$는 $A_h$의 $k$번째 열을 $b_h$로 바꾼 행렬이고, (2)의 (i)과 $b$에 관한 가정에 의해 성분이 모두 정수이다. [[integer-matrix-inverse|정수 성분 행렬]]의 (1)에 의해 그 행렬식은 정수이다. 따라서 $x_k$는 두 정수의 곱이고 정수이다.

$Q = \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}$은 다면체의 극점 항목의 (6)의 (i)에 의해 행렬 $\begin{pmatrix} A \\ -I_n \end{pmatrix}$과 우변 $b \frown 0$으로 정한 다면체이다. 이 행렬은 (2)의 (iii)에 의해 완전 유니모듈러이고 $b \frown 0$의 성분은 모두 정수이므로, 앞에서 보인 것을 이 행렬과 우변에 쓰면 된다.

**(4)의 증명.** (i) [[optimal-extreme-point|극점에서의 최적해]]의 (4)에 의해 $Q$의 극점인 최적해가 있고, (3)에 의해 그 성분은 모두 정수이다.

(ii) 쌍대 문제는 조건 $A^T y \ge c$, $y \ge 0$에서 $\langle b, y \rangle$를 최소화하는 문제이다. 선형계획 문제 항목의 (2)와 쌍대 문제 항목의 (3)의 (ii)에 의해, 이것은 $-A^T$, $-c$, $-b$의 대칭 꼴의 문제와 가능한 점이 같고 최적해가 같다. (2)의 (ii)에 의해 $-A^T$는 완전 유니모듈러이고 $-c$의 성분은 모두 정수이므로, 이 대칭 꼴의 문제에 (i)을 쓰면 된다.

**(5)의 증명.** $(X, Y)$가 $G$의 이분할이고 $N$이 나열 $v$, $e$에 대한 결합행렬이라 하자. 모든 함수 $\sigma : \{1, \dots, k\} \to \{1, \dots, p\}$와 $\tau : \{1, \dots, k\} \to \{1, \dots, q\}$에 대하여 $\det N[\sigma, \tau] \in U$임을 $k$에 대한 귀납법으로 보인다. $k = 1$이면 $\det N[\sigma, \tau]$는 $N$의 성분이므로 $0$이거나 $1$이다. $k \ge 2$이고 $k - 1$에서 성립한다고 하자. (가)에 의해 $\sigma$가 단사라고 해도 된다.

$N[\sigma, \tau]$의 $l$번째 열에서 $1$인 성분의 자리는 $v(\sigma(i)) \in e(\tau(l))$인 $i$이다. $v \circ \sigma$는 단사이고 $e(\tau(l))$은 원소가 $2$개이므로 이런 $i$는 많아야 둘이다.

- $1$이 하나도 없는 열이 있으면 전치행렬의 행렬식의 (5)의 (a)에 의해 $\det N[\sigma, \tau] = 0$이다.
- $1$이 정확히 하나인 열이 있으면 (다)와 귀납 가정에 의해 $\det N[\sigma, \tau] \in U$이다.
- 남은 경우에는 모든 열에 $1$이 정확히 둘 있다. $i \in \{1, \dots, k\}$에 대하여 $v(\sigma(i)) \in X$이면 $\alpha_i = 1$, $v(\sigma(i)) \in Y$이면 $\alpha_i = -1$로 두자. $l$번째 열에서 $1$인 두 자리를 $i$, $i'$이라 하면 $v(\sigma(i))$와 $v(\sigma(i'))$은 변 $e(\tau(l))$의 두 꼭짓점이고, 이분할의 정의에 의해 하나는 $X$에, 하나는 $Y$에 있다. 따라서 $\alpha_i$를 곱해 더한 $l$번째 열의 합은 $\alpha_i + \alpha_{i'} = 0$이다. 곧 $N[\sigma, \tau]$의 행을 $\alpha_1, \dots, \alpha_k$를 계수로 하여 더하면 영벡터이다. 계수가 모두 $0$이 아니므로 행들은 [[linear-independence|일차종속]]이고, 전치행렬의 행렬식의 (8)에 의해 $\det N[\sigma, \tau] = 0$이다.

순증가인 $\sigma$, $\tau$에 대한 것이 $N$이 완전 유니모듈러라는 말이다.
:::

## 예시와 반례

:::example[변이 네 개인 이분 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{3, 4\}$인 그래프는 $(\{1, 2, 3\}, \{4, 5\})$를 이분할로 갖습니다. 꼭짓점과 변을 적은 순서대로 늘어놓은 결합행렬은
$$
N = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}
$$
이고, (5)에 의해 완전 유니모듈러입니다. 예컨대 행 $1$, $2$, $4$와 열 $1$, $2$, $3$으로 만든 소행렬식은
$$
\det \begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 1 \end{pmatrix} = 1
$$
입니다.
:::

:::example[영행렬과 단위행렬]
$O$의 소행렬식은 모두 $0$이므로 영행렬은 완전 유니모듈러입니다. 따라서 (2)의 (iii)에 의해 $\begin{pmatrix} O \\ I_n \end{pmatrix}$이 완전 유니모듈러이고, 그 소행렬식 가운데 일부가 $I_n$의 소행렬식이므로 $I_n$도 완전 유니모듈러입니다. $I_n$에 (3)을 쓰면 $\{x : I_n x \le b,\ x \ge 0\}$은 $0 \le x \le b$인 상자이고, $b$의 성분이 $0$ 이상인 정수일 때 극점은 $k$번째 성분이 $0$이거나 $b_k$인 점들입니다.
:::

:::counterexample[삼각형의 결합행렬]
$K_3$의 꼭짓점을 $1, 2, 3$, 변을 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$의 순서로 늘어놓으면 결합행렬과 그 행렬식은
$$
\begin{gathered}
N = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}, \\
\det N = 2
\end{gathered}
$$
입니다. $N$은 완전 유니모듈러가 아닙니다. $\{x \in \mathbb{R}^3 : Nx \le (1, 1, 1),\ x \ge 0\}$에서 세 부등식 $Nx \le (1, 1, 1)$이 모두 등호가 되는 점은 $(\frac12, \frac12, \frac12)$이고, [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (3)에 의해 극점입니다. 성분이 모두 정수라는 (3)의 결론이 성립하지 않습니다.
:::

:::counterexample[성분이 0, 1, −1 인 행렬 하나]
$A = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$의 성분은 모두 $1$이나 $-1$이지만 $\det A = 2$이므로 완전 유니모듈러가 아닙니다. (2)의 (i)의 역은 이 행렬에서 성립하지 않습니다.
:::

:::counterexample[우변에 분수가 있는 경우]
$A = I_1$은 완전 유니모듈러이고 $\{x \in \mathbb{R}^1 : x \le \frac12 e_1\}$의 극점은 $\frac12 e_1$입니다. (3)에서 $b$의 성분이 정수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$A$가 완전 유니모듈러이면 $2A$도 완전 유니모듈러입니까?]
$A = O$일 때만 그렇습니다. $A$의 성분은 $0$, $1$, $-1$이므로 $0$이 아닌 성분이 하나라도 있으면 $2A$에 $2$나 $-2$인 성분이 있어 (2)의 (i)에 어긋납니다.
:::

:::check[$m < n$이면 (3)의 두 다면체에 대한 결론은 무엇을 말합니까?]
$\{x : Ax \le b\}$에는 극점이 없으므로 말하는 것이 없습니다. $\{x : Ax \le b,\ x \ge 0\}$은 공집합이 아니면 극점을 가지므로, 그 극점의 성분이 정수라는 뜻이 있는 진술입니다.
:::

:::check[변이 하나뿐인 그래프의 결합행렬은 어떤 모양입니까?]
열이 하나이고, 그 변의 두 꼭짓점의 행에 $1$, 나머지 행에 $0$이 있습니다. 차수가 $1$인 소행렬식만 있고 모두 $0$이거나 $1$이므로 완전 유니모듈러입니다. 이 그래프는 이분 그래프이므로 (5)와 맞습니다.
:::

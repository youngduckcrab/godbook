---
title: 준정부호 계획으로 본 로바스 수
title_en: The Lovász Number as a Semidefinite Program
aliases: [로바스 수의 준정부호 계획, 로바스 수의 곱셈 공식, 로바스 세타의 최솟값과 최댓값, semidefinite programming formulation of the Lovász number, multiplicativity of the Lovász theta function]
kind: theorem
field: optimization
msc: ["90C22", "05C50", "05C69"]
level: undergrad
summary: "정규직교 표현의 값의 하한으로 정한 로바스 수는 실제로 도달되는 값이고, 준정부호 계획의 최적값이다. 한쪽은 대각성분과 인접하지 않은 자리가 1 인 대칭행렬의 가장 큰 고윳값의 최솟값이고, 다른 쪽은 대각합이 1 이고 인접한 자리가 0 인 양의 준정부호 행렬의 성분의 합의 최댓값이다. 두 꼴을 함께 쓰면 강한 곱의 로바스 수가 두 로바스 수의 곱과 같다는 것이 나온다."
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, real-order-axioms, square-root-exists, upper-bound-and-supremum, finite-sum-of-reals, sum-over-a-finite-set, matrix, trace, standard-inner-product, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, quadratic-form, positive-definite-matrix, ordered-eigenvalues, graph, graph-isomorphism, graph-homogeneous-set, spanning-tree-count-examples, strong-product-of-graphs, orthonormal-representation-of-a-graph, lovasz-theta-bound, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, spectra-of-cycles-and-paths, cone-of-positive-semidefinite-matrices, semidefinite-program, strong-duality-for-semidefinite-programs]
proof: full
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "2.3 The Lovász ϑ-function of graphs, Definition 2.26, p. 13; 식 (37), Theorem 2.16, p. 14; 2.4 Concluding preliminaries, Theorem 2.22, p. 15, Theorem 2.24, 2.25, p. 16; 5 절의 첫 문단, p. 28"
    checked: original
    note: "식 (37) 이 (2)의 최대화 문제이고 Theorem 2.16 이 (3)의 첫 등식이다. 출처는 둘 다 증명 없이 적고, Theorem 2.16 에서는 다른 문헌을 가리킨다. Definition 2.26 은 로바스 수를 처음부터 최솟값으로 정한다. 이 사이트는 하한으로 정했으므로, 그 하한이 도달된다는 것을 (1)에서 증명한다. Theorem 2.22 의 식 (47) 에 (4)의 부등식이 들어 있다. Theorem 2.25 는 사이클의 ϑ 를 적고 k = 5 이면 (5)의 값이다. Theorem 2.24 는 경로의 ϑ 를 적고, 꼭짓점이 셋인 경우가 예시 '꼭짓점 세 개를 한 줄로 이은 그래프'이다. p. 28 은 꼭짓점이 다섯 개인 사이클의 강한 곱의 α 가 5 라고 적는다. 마지막 확인 질문의 상한이 도달된다는 뜻이다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: sason-strongly-regular-friendship
    loc: "Definition 2.4 와 그 뒤의 문단, 식 (3) 과 그 앞의 문장, 식 (4), p. 4; Remark 5.2, p. 23; Example 5.1 의 식 (58), p. 25"
    checked: original
    note: "식 (3) 이 (2)의 최대화 문제이다. 출처는 로바스의 1979년 논문의 Theorem 4 에 의한다고 적고 증명은 싣지 않는다. 같은 쪽은 식 (1) 의 최솟값에서 표현의 차원을 꼭짓점의 개수로 잡을 수 있다고 적는다. (1)의 (ii)는 차원이 하나 더 큰 공간에서 표현을 만든다. 식 (4) 에 (4)의 부등식이 들어 있다. Definition 2.4 뒤의 문단은 ϑ(G) ≥ 1 이고 등호가 완전그래프에서만 성립한다고 적는다. 예시 '변이 없는 그래프와 완전그래프'가 등호인 쪽을 계산한다. Remark 5.2 는 식 (3) 의 변수의 개수와 등식의 개수의 크기를 센다. 식 (58) 은 사이클의 ϑ 를 적고 꼭짓점이 다섯 개이면 (5)의 값이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프와 인접은 [[graph|그래프]], 안정집합과 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 강한 곱 $G \boxtimes G'$과 강한 거듭제곱 $G^{\boxtimes k}$은 [[strong-product-of-graphs|그래프의 강한 곱]]의 것이다. 정규직교 표현, 손잡이, 값은 [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]]의 것이고, 로바스 수 $\vartheta(G)$는 [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 것이다. $\mathrm{Sym}_n(\mathbb{R})$의 내적과 $\succeq$는 [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 것이고, $\lambda^\downarrow_1$은 [[ordered-eigenvalues|가장 큰 고윳값]]이다.

$G = (V, E)$는 그래프이고 $n = |V|$이며, $V = \{v_1, \dots, v_n\}$으로 번호를 붙인다. $v_i$와 $v_j$가 인접할 때 "$i$와 $j$가 인접한다"고 한다. 모든 성분이 $1$인 $n \times n$ 행렬을 $J_n$으로 쓴다. $\langle J_n, X \rangle$는 $X$의 모든 성분의 합이다. 다음 두 집합을 생각한다.

- $\mathcal{A}_G$는 대각성분이 모두 $1$이고, 서로 다르고 인접하지 **않은** 모든 $i$, $j$에서 $a_{i,j} = 1$인 $A \in \mathrm{Sym}_n(\mathbb{R})$ 전체의 집합이다.
- $\mathcal{X}_G$는 $\operatorname{tr} X = 1$이고, **인접한** 모든 $i$, $j$에서 $x_{i,j} = 0$인 $X \in \mathrm{Sym}_n^+(\mathbb{R})$ 전체의 집합이다.

다음이 성립한다.

1. (가장 큰 고윳값의 최솟값)
   - (i) $\lambda^\downarrow_1(A)$는 $A \in \mathcal{A}_G$에서 최솟값을 갖고
     $$
     \vartheta(G) = \min_{A \in \mathcal{A}_G} \lambda^\downarrow_1(A)
     $$
     이다.
   - (ii) (하한이 도달된다) $G$의 $\mathbb{R}^{n+1}$ 안의 정규직교 표현과 그 손잡이로 값이 정확히 $\vartheta(G)$인 것이 있다.
2. (성분의 합의 최댓값) $\langle J_n, X \rangle$는 $X \in \mathcal{X}_G$에서 최댓값을 갖고
   $$
   \vartheta(G) = \max_{X \in \mathcal{X}_G} \langle J_n, X \rangle
   $$
   이다. 이 문제는 등식이 $1 + |E|$개인 [[semidefinite-program|준정부호 계획]]으로 쓸 수 있고, 그 쌍대 문제가 (1)의 최소화 문제이다.
3. (강한 곱) $G'$도 그래프이면
   $$
   \vartheta(G \boxtimes G') = \vartheta(G)\,\vartheta(G')
   $$
   이다. 따라서 모든 자연수 $k$에서 $\vartheta(G^{\boxtimes k}) = \vartheta(G)^k$이다.
4. (안정집합) $S$가 $G$의 공집합이 아닌 안정집합이라 하자. $v_i \in S$이고 $v_j \in S$이면 $x_{i,j} = \dfrac{1}{|S|}$, 아니면 $x_{i,j} = 0$인 행렬 $X$는 $\mathcal{X}_G$에 들고 $\langle J_n, X \rangle = |S|$이다. 따라서 $\alpha(G) \le \vartheta(G)$를 (2)에서 다시 얻는다.
5. (꼭짓점이 다섯 개인 사이클) $G$가 꼭짓점이 $1, \dots, 5$이고 $v_i = i$인 [[spanning-tree-count-examples|사이클 그래프]]라 하자. 인접한 자리의 성분이 $\dfrac{\sqrt{5} - 3}{2}$인 $A \in \mathcal{A}_G$는 $\lambda^\downarrow_1(A) = \sqrt{5}$이다. 대각성분이 $\dfrac{1}{5}$, 인접한 자리의 성분이 $0$, 나머지 성분이 $\dfrac{\sqrt{5} - 1}{10}$인 $X$는 $\mathcal{X}_G$에 들고 $\langle J_5, X \rangle = \sqrt{5}$이다. 따라서 $\vartheta(G) = \sqrt{5}$이고, $A$와 $X$는 각각 (1)의 최솟값과 (2)의 최댓값을 준다.
:::

:::english
Graphs and adjacency are as in the entry on graphs, stable sets and $\alpha(G)$ as in the entry on homogeneous sets, and strong products $G \boxtimes G'$ and strong powers $G^{\boxtimes k}$ as in the entry on strong products. Orthonormal representations, handles and values are as in the entry on orthonormal representations, and the Lovász number $\vartheta(G)$ is as in the entry on it. The inner product of $\mathrm{Sym}_n(\mathbb{R})$ and $\succeq$ are as in the entry on the cone of positive semidefinite matrices, and $\lambda^\downarrow_1$ is the largest eigenvalue.

Let $G = (V, E)$ be a graph with $n = |V|$, and number its vertices as $V = \{v_1, \dots, v_n\}$. We say that $i$ and $j$ are adjacent if $v_i$ and $v_j$ are. Write $J_n$ for the $n \times n$ matrix all of whose entries are $1$. $\langle J_n, X \rangle$ is the sum of all entries of $X$. Consider the following two sets.

- $\mathcal{A}_G$ is the set of all $A \in \mathrm{Sym}_n(\mathbb{R})$ whose diagonal entries are all $1$ and with $a_{i,j} = 1$ for all distinct **non-adjacent** $i$, $j$.
- $\mathcal{X}_G$ is the set of all $X \in \mathrm{Sym}_n^+(\mathbb{R})$ with $\operatorname{tr} X = 1$ and $x_{i,j} = 0$ for all **adjacent** $i$, $j$.

The following hold.

1. (Minimum of the largest eigenvalue)
   - (i) $\lambda^\downarrow_1(A)$ has a minimum over $A \in \mathcal{A}_G$, and
     $$
     \vartheta(G) = \min_{A \in \mathcal{A}_G} \lambda^\downarrow_1(A).
     $$
   - (ii) (The infimum is attained) There are an orthonormal representation of $G$ in $\mathbb{R}^{n+1}$ and a handle of it whose value is exactly $\vartheta(G)$.
2. (Maximum of the sum of entries) $\langle J_n, X \rangle$ has a maximum over $X \in \mathcal{X}_G$, and
   $$
   \vartheta(G) = \max_{X \in \mathcal{X}_G} \langle J_n, X \rangle.
   $$
   This problem can be written as a semidefinite program with $1 + |E|$ equations, and its dual problem is the minimization problem of (1).
3. (Strong products) If $G'$ is also a graph, then
   $$
   \vartheta(G \boxtimes G') = \vartheta(G)\,\vartheta(G').
   $$
   Hence $\vartheta(G^{\boxtimes k}) = \vartheta(G)^k$ for every natural number $k$.
4. (Stable sets) Let $S$ be a nonempty stable set of $G$. The matrix $X$ with $x_{i,j} = \dfrac{1}{|S|}$ if $v_i \in S$ and $v_j \in S$, and $x_{i,j} = 0$ otherwise, belongs to $\mathcal{X}_G$ and $\langle J_n, X \rangle = |S|$. Hence (2) gives $\alpha(G) \le \vartheta(G)$ again.
5. (The cycle on five vertices) Let $G$ be the cycle graph with vertices $1, \dots, 5$ and $v_i = i$. The $A \in \mathcal{A}_G$ whose entries at adjacent positions are $\dfrac{\sqrt{5} - 3}{2}$ has $\lambda^\downarrow_1(A) = \sqrt{5}$. The $X$ whose diagonal entries are $\dfrac{1}{5}$, whose entries at adjacent positions are $0$ and whose other entries are $\dfrac{\sqrt{5} - 1}{10}$ belongs to $\mathcal{X}_G$ and $\langle J_5, X \rangle = \sqrt{5}$. Hence $\vartheta(G) = \sqrt{5}$, and $A$ and $X$ give the minimum of (1) and the maximum of (2) respectively.
:::

## 직관

로바스 수는 벡터를 놓는 방법에 걸친 하한으로 정했습니다. 벡터 사이의 관계는 내적에만 달려 있고, 내적을 모은 행렬은 양의 준정부호 행렬입니다. 그래서 벡터를 찾는 문제는 행렬을 찾는 문제로 바뀝니다. (1)의 행렬 $A$에서 자유로운 것은 인접한 자리의 성분뿐입니다. 정규직교 표현에서 아무 조건이 없는 쌍이 인접한 쌍이라는 것과 같은 말입니다.

(1)과 (2)는 하는 일이 다릅니다. $\mathcal{A}_G$의 행렬 하나를 보이면 $\vartheta(G)$의 상계가 나오고, $\mathcal{X}_G$의 행렬 하나를 보이면 하계가 나옵니다. 하한으로 정한 수는 아래에서 누르기가 어렵습니다. 모든 표현을 살펴야 하기 때문입니다. (2)가 있으면 행렬 하나로 충분합니다.

(3)이 이 차이를 보여 줍니다. 두 표현을 곱하면 강한 곱의 표현이 되므로 $\vartheta(G \boxtimes G') \le \vartheta(G)\,\vartheta(G')$은 정의에서 나옵니다. 반대쪽은 $\mathcal{X}_G$와 $\mathcal{X}_{G'}$의 행렬을 곱해서 얻습니다. 작게 만드는 문제와 크게 만드는 문제가 둘 다 곱을 견디므로 등호가 됩니다.

(4)는 (2)를 안정집합의 완화로 읽게 해 줍니다. 안정집합마다 행렬이 하나씩 있고 성분의 합이 그 크기입니다. $\mathcal{X}_G$는 그런 행렬을 모두 품은 볼록집합입니다.

## 증명

:::idea
$tI_n - A$가 양의 준정부호이면 그것을 내적으로 갖는 벡터들이 있다. 이 벡터들에 새 방향의 단위벡터 $c$를 더해 길이를 맞추면 값이 $t$인 정규직교 표현이 된다. 이 과정은 거꾸로도 된다. (2)는 준정부호 계획의 강 쌍대성이고, (3)은 (2)의 최적해 둘을 성분마다 곱해 얻는다.
:::

:::hint
(1)에서 $\langle w_i, w_j \rangle$가 $tI_n - A$의 $(i, j)$ 성분인 $w_i$를 잡고, 모든 $w_i$와 수직인 단위벡터 $c$로 $\dfrac{1}{\sqrt{t}}(c + w_i)$를 만들어 보세요. 수직인 벡터를 얻으려면 좌표를 하나 늘립니다.
:::

:::hint
거꾸로 갈 때는 $\dfrac{1}{\langle c, u_i \rangle}u_i - c$를 봅니다.
:::

:::hint
(3)에서 강한 곱의 서로 다른 두 꼭짓점이 인접하면, 두 좌표 가운데 적어도 하나에서는 서로 다르고 인접합니다.
:::

:::proof
아래에서 "뿔 항목"은 양의 준정부호 행렬의 뿔을 가리킨다. 정규직교 표현 $u$에서 $v_i$의 벡터를 $u_i$로 쓴다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $x \in \mathbb{R}^n$에서 $q_{J_n}(x) = \bigl(\sum_{i=1}^{n} x_i\bigr)^2 \le n\lVert x \rVert^2$이므로 $nI_n \succeq J_n$이다. 이것을 (가)라 하자. $J_n \in \mathcal{A}_G$이고, (가)와 뿔 항목의 (9)의 (ii)에 의해 $\lambda^\downarrow_1(J_n) \le n$이다.

**(1)의 증명.**

*행렬에서 표현으로.* $A \in \mathcal{A}_G$이고 $t = \lambda^\downarrow_1(A)$라 하자. $q_A(e_1) = a_{1,1} = 1$이므로 [[ordered-eigenvalues|크기순 고윳값]]의 (3)에 의해 $t \ge 1$이다. 뿔 항목의 (9)의 (ii)에 의해 $tI_n - A \succeq O$이므로, (7)의 (ii)에 의해 $tI_n - A$의 $(i, j)$ 성분이 $\langle w_i, w_j \rangle$인 $w_1, \dots, w_n \in \mathbb{R}^n$이 있다. $\hat{w}_i \in \mathbb{R}^{n+1}$을 $w_i$의 뒤에 좌표 $0$을 붙인 벡터라 하고 $c = e_{n+1} \in \mathbb{R}^{n+1}$이라 하자. $c$는 단위벡터이고 $\langle c, \hat{w}_i \rangle = 0$, $\langle \hat{w}_i, \hat{w}_j \rangle = \langle w_i, w_j \rangle$이다.
$$
u_i = \frac{1}{\sqrt{t}}(c + \hat{w}_i)
$$
로 두면
$$
\begin{aligned}
\lVert u_i \rVert^2 &= \frac{1 + (t - a_{i,i})}{t} \\
&= \frac{1 + t - 1}{t} = 1
\end{aligned}
$$
이고, $i$와 $j$가 서로 다르고 인접하지 않으면
$$
\langle u_i, u_j \rangle = \frac{1 - a_{i,j}}{t} = 0
$$
이다. 따라서 $v_i$를 $u_i$로 보내는 함수는 $G$의 $\mathbb{R}^{n+1}$ 안의 정규직교 표현이다. 모든 $i$에서 $\langle c, u_i \rangle = \dfrac{1}{\sqrt{t}} \ne 0$이므로 $c$는 손잡이이고 값은 $t$이다. 곧 $\lambda^\downarrow_1(A)$는 $\mathbb{R}^{n+1}$ 안의 어떤 표현과 손잡이의 값이고, $\vartheta(G) \le \lambda^\downarrow_1(A)$이다.

*표현에서 행렬로.* $d$가 자연수이고 $u$가 $G$의 $\mathbb{R}^d$ 안의 정규직교 표현이며 $c$가 값이 $s$인 손잡이라 하자. $\gamma_i = \langle c, u_i \rangle$로 두면 $\gamma_i \ne 0$이고 $\gamma_i^{-2} \le s$이다. $\gamma_i$의 부호는 어느 쪽이어도 된다. $w_i = \gamma_i^{-1}u_i - c$로 두면 $\langle c, \gamma_i^{-1}u_i \rangle = 1$이고 $\lVert c \rVert = 1$이므로 모든 $i$, $j$에서
$$
\begin{aligned}
\langle w_i, w_j \rangle &= \frac{\langle u_i, u_j \rangle}{\gamma_i\gamma_j} - 1 - 1 + 1 \\
&= \frac{\langle u_i, u_j \rangle}{\gamma_i\gamma_j} - 1
\end{aligned}
$$
이다. 특히 $\lVert w_i \rVert^2 = \gamma_i^{-2} - 1$이다. $A$를 $a_{i,i} = 1$이고 $i \ne j$이면 $a_{i,j} = -\langle w_i, w_j \rangle$인 대칭행렬이라 하자. $i$와 $j$가 서로 다르고 인접하지 않으면 $\langle u_i, u_j \rangle = 0$이므로 $a_{i,j} = 1$이고, 따라서 $A \in \mathcal{A}_G$이다. $x \in \mathbb{R}^n$이면
$$
\begin{aligned}
&s\lVert x \rVert^2 - q_A(x) \\
&\quad = \sum_{i=1}^{n} (s - 1)x_i^2 \\
&\qquad + \sum_{i=1}^{n} \sum_{\substack{1 \le j \le n \\ j \ne i}} x_ix_j\langle w_i, w_j \rangle \\
&\quad = \Bigl\lVert \sum_{i=1}^{n} x_iw_i \Bigr\rVert^2 \\
&\qquad + \sum_{i=1}^{n} (s - \gamma_i^{-2})x_i^2 \ge 0
\end{aligned}
$$
이다. 둘째 등호는 $s - 1 = \lVert w_i \rVert^2 + (s - \gamma_i^{-2})$이기 때문이다. 따라서 $sI_n \succeq A$이고 뿔 항목의 (9)의 (ii)에 의해 $\lambda^\downarrow_1(A) \le s$이다.

*최솟값이 있다.* $\mathcal{K} = \{A \in \mathcal{A}_G : \lambda^\downarrow_1(A) \le n\}$이라 하자. $J_n \in \mathcal{K}$이다. 뿔 항목의 (2)의 (iv)와 (9)의 (iii)에 의해 각 성분과 $\lambda^\downarrow_1$은 연속이므로 $\mathcal{K}$는 닫힌집합이다. $A \in \mathcal{K}$이면 $nI_n - A \succeq O$이므로 뿔 항목의 (6)의 (ii)에 의해
$$
\begin{aligned}
\lVert nI_n - A \rVert_F &\le \operatorname{tr}(nI_n - A) \\
&= n^2 - n
\end{aligned}
$$
이고, 따라서 $\mathcal{K}$는 유계이다. 뿔 항목의 (2)의 (iii)에 의해 $\mathcal{K}$는 콤팩트이고 $\lambda^\downarrow_1$은 $\mathcal{K}$에서 최솟값 $t_0$을 갖는다. $t_0 \le n$이고, $A \in \mathcal{A}_G$가 $\mathcal{K}$에 들지 않으면 $\lambda^\downarrow_1(A) > n$이므로 $t_0$은 $\mathcal{A}_G$ 전체에서의 최솟값이다.

*결론.* 표현에서 행렬로 간 결과에 의해 정규직교 표현과 손잡이의 값은 모두 $t_0$ 이상이므로 $\vartheta(G) \ge t_0$이다. 행렬에서 표현으로 간 결과를 $\lambda^\downarrow_1(A) = t_0$인 $A$에 쓰면 $\mathbb{R}^{n+1}$ 안의 표현과 손잡이로 값이 $t_0$인 것이 있고 $\vartheta(G) \le t_0$이다. 따라서 $\vartheta(G) = t_0$이고 (i)과 (ii)가 모두 나온다.

**(2)의 증명.** $i < j$이고 인접한 짝 $(i, j)$ 전체의 집합을 $R$이라 하자. $R$의 원소는 $|E|$개이다. $(i, j) \in R$마다 $(i, j)$ 성분과 $(j, i)$ 성분만 $1$이고 나머지가 $0$인 행렬을 $F_{i,j}$라 하면 $\langle F_{i,j}, X \rangle = 2x_{i,j}$이다. $-\langle J_n, X \rangle$를 $\langle I_n, X \rangle = 1$, $\langle F_{i,j}, X \rangle = 0$ ($(i, j) \in R$), $X \succeq O$에서 최소화하는 문제를 (P)라 하자. 등식은 $1 + |E|$개이고 가능한 점 전체는 $\mathcal{X}_G$이다. 쌍대 문제 (D)의 변수를 $-t$(첫째 등식)와 $z_{i,j}$($(i, j) \in R$)로 쓰면 (D)는
$$
\begin{aligned}
&-J_n + tI_n \\
&\quad - \sum_{(i, j) \in R} z_{i,j}F_{i,j} \succeq O
\end{aligned}
$$
에서 $-t$를 최대화하는 문제이다. $z_{i,j}$들이 모든 실수를 지날 때 $A = J_n + \sum_{(i, j) \in R} z_{i,j}F_{i,j}$는 정확히 $\mathcal{A}_G$의 원소를 지난다. 대각성분과 인접하지 않은 자리의 성분은 $1$이고, 인접한 자리의 성분은 $1 + z_{i,j}$이기 때문이다. 조건은 $tI_n \succeq A$, 곧 $\lambda^\downarrow_1(A) \le t$이다. 그러므로 (D)는 $\mathcal{A}_G$에서 $\lambda^\downarrow_1(A)$를 최소화하는 문제와 같고, (1)에 의해 (D)의 최적값은 $-\vartheta(G)$이다.

$\dfrac{1}{n}I_n$은 양의 정부호이고 $\mathcal{X}_G$에 들므로 (P)는 엄격히 가능하다. $z_{i,j}$를 모두 $0$으로 두고 $t = n + 1$로 두면 여유 행렬은 $(n + 1)I_n - J_n$이고, (가)에 의해 그 이차형식은 $\lVert x \rVert^2$ 이상이므로 양의 정부호이다. 곧 (D)도 엄격히 가능하다. [[strong-duality-for-semidefinite-programs|준정부호 계획의 강 쌍대성]]의 (3)에 의해 (P)는 최적해를 갖고 최적값은 $-\vartheta(G)$이다. 부호를 바꾸면 진술의 식이다.

**(3)의 증명.** $\vartheta(G \boxtimes G') \le \vartheta(G)\,\vartheta(G')$은 로바스 수와 섀넌 용량의 (3)이다. 반대쪽을 보이자. $G' = (V', E')$, $n' = |V'|$이고 $V' = \{v'_1, \dots, v'_{n'}\}$이라 하자. (2)에 의해 $\langle J_n, X \rangle = \vartheta(G)$인 $X \in \mathcal{X}_G$와 $\langle J_{n'}, X' \rangle = \vartheta(G')$인 $X' \in \mathcal{X}_{G'}$이 있다. $G \boxtimes G'$의 꼭짓점 $(v_i, v'_k)$에 번호 $(i - 1)n' + k$를 붙인다. $1 \le i \le n$, $1 \le k \le n'$이므로 $1$부터 $nn'$까지의 번호가 한 번씩 쓰인다. $(v_i, v'_k)$와 $(v_j, v'_l)$의 번호의 자리에 있는 성분이 $x_{i,j}x'_{k,l}$인 $nn' \times nn'$ 행렬을 $Y$라 하자. $Y$는 대칭행렬이다. $Y \in \mathcal{X}_{G \boxtimes G'}$임을 보인다.

- 뿔 항목의 (7)의 (ii)에 의해 $x_{i,j} = \langle p_i, p_j \rangle$, $x'_{k,l} = \langle p'_k, p'_l \rangle$인 $p_i \in \mathbb{R}^n$과 $p'_k \in \mathbb{R}^{n'}$이 있다. $(v_i, v'_k)$의 번호의 좌표가 $z_{i,k}$인 $z \in \mathbb{R}^{nn'}$에서
  $$
  \begin{aligned}
  &q_Y(z) \\
  &\quad = \sum_{i, k} \sum_{j, l} z_{i,k}z_{j,l} \\
  &\qquad\quad \cdot \langle p_i, p_j \rangle\langle p'_k, p'_l \rangle \\
  &\quad = \sum_{a=1}^{n} \sum_{b=1}^{n'} \Bigl(\sum_{i, k} z_{i,k} \\
  &\qquad\quad \cdot p_i(a)\,p'_k(b)\Bigr)^2 \ge 0
  \end{aligned}
  $$
  이다. 여기서 $p_i(a)$는 $p_i$의 $a$번째 좌표이고, $\sum_{i, k}$는 $1 \le i \le n$, $1 \le k \le n'$인 짝 전체의 합이다. 따라서 $Y \succeq O$이다.
- $\operatorname{tr} Y = \sum_{i, k} x_{i,i}x'_{k,k} = \operatorname{tr} X \cdot \operatorname{tr} X' = 1$이다.
- $(v_i, v'_k)$와 $(v_j, v'_l)$이 $G \boxtimes G'$에서 인접한다고 하자. 둘은 서로 다르므로 $i \ne j$이거나 $k \ne l$이다. $i \ne j$이면 강한 곱의 정의에 의해 $v_i$와 $v_j$는 $G$에서 인접하므로 $x_{i,j} = 0$이다. $k \ne l$이면 같은 까닭으로 $x'_{k,l} = 0$이다. 어느 경우에나 $x_{i,j}x'_{k,l} = 0$이다.

그러므로 (2)에 의해
$$
\begin{aligned}
\vartheta(G \boxtimes G') &\ge \langle J_{nn'}, Y \rangle \\
&= \sum_{i, k} \sum_{j, l} x_{i,j}x'_{k,l} \\
&= \langle J_n, X \rangle\,\langle J_{n'}, X' \rangle \\
&= \vartheta(G)\,\vartheta(G')
\end{aligned}
$$
이다. 거듭제곱은 $k$에 대한 귀납법으로 보인다. 그래프의 강한 곱의 (2)의 (i), (ii)에 의해 $G^{\boxtimes 1} \cong G$이고 $G^{\boxtimes (k + 1)} \cong G^{\boxtimes k} \boxtimes G^{\boxtimes 1}$이며, 로바스 수와 섀넌 용량의 (5)에 의해 동형인 그래프의 로바스 수는 같다. 따라서 $\vartheta(G^{\boxtimes 1}) = \vartheta(G)$이고 $\vartheta(G^{\boxtimes (k + 1)}) = \vartheta(G^{\boxtimes k})\,\vartheta(G)$이다.

**(4)의 증명.** $x \in \mathbb{R}^n$에서 $q_X(x)$는 $v_i \in S$인 $i$에 걸친 $x_i$의 합의 제곱을 $|S|$로 나눈 수이므로 $X \succeq O$이다. 대각성분 가운데 $|S|$개가 $\dfrac{1}{|S|}$이고 나머지는 $0$이므로 $\operatorname{tr} X = 1$이다. $i$와 $j$가 인접하면 $v_i$와 $v_j$가 둘 다 $S$에 들지는 않으므로 $x_{i,j} = 0$이다. $0$이 아닌 성분은 $|S|^2$개이므로 $\langle J_n, X \rangle = |S|$이다. $|S| = \alpha(G)$인 $S$를 잡으면 마지막 문장이 나온다.

**(5)의 증명.** $\omega = \dfrac{2\pi}{5}$라 하고, $z \in \mathbb{R}^5$와 $h \in \{0, 1, 2\}$에 대하여
$$
\begin{aligned}
N_h(z) &= \Bigl(\sum_{i=1}^{5} z_i\cos ih\omega\Bigr)^2 \\
&\quad + \Bigl(\sum_{i=1}^{5} z_i\sin ih\omega\Bigr)^2
\end{aligned}
$$
로 두자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $N_h(z) = \sum_{i=1}^{5} \sum_{j=1}^{5} z_iz_j\cos((i - j)h\omega)$이다. $i$와 $j$가 인접하면 $i - j$는 $\pm 1$이거나 $\pm 4$이고, 서로 다르고 인접하지 않으면 $\pm 2$이거나 $\pm 3$이다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (6)에 의해 $\cos \omega = \cos 4\omega = \dfrac{\sqrt{5} - 1}{4}$이고 $\cos 2\omega = \cos 3\omega = -\dfrac{\sqrt{5} + 1}{4}$이다. $\cos 6\omega = \cos \omega$, $\cos 8\omega = \cos 2\omega$도 쓴다. 따라서 $N_h(z)$의 순서쌍 $(i, j)$마다의 계수는 다음과 같다.

| | $i = j$ | 인접 | 그 밖 |
|---|---|---|---|
| $N_1$ | $1$ | $\dfrac{\sqrt{5} - 1}{4}$ | $-\dfrac{\sqrt{5} + 1}{4}$ |
| $N_2$ | $1$ | $-\dfrac{\sqrt{5} + 1}{4}$ | $\dfrac{\sqrt{5} - 1}{4}$ |

$N_0$의 계수는 모두 $1$이다.

*$A$.* $\sqrt{5}\,I_5 - A$의 이차형식은 $(\sqrt{5} - 1)N_1(z)$이다. 실제로 계수는 $i = j$에서 $\sqrt{5} - 1$이고, 인접한 자리에서 $\dfrac{(\sqrt{5} - 1)^2}{4} = \dfrac{3 - \sqrt{5}}{2}$이며, 그 밖에서 $-\dfrac{(\sqrt{5} - 1)(\sqrt{5} + 1)}{4} = -1$이다. 이것은 $\sqrt{5}\,I_5 - A$의 성분과 같다. 따라서 $\sqrt{5}\,I_5 \succeq A$이고 $\lambda^\downarrow_1(A) \le \sqrt{5}$이다.

*$X$.* $X$의 이차형식은
$$
\frac{\sqrt{5}}{25}N_0(z) + \frac{5 - \sqrt{5}}{25}N_2(z)
$$
이다. 실제로 계수는 $i = j$에서 $\dfrac{5}{25} = \dfrac{1}{5}$이고, 인접한 자리에서 $\dfrac{\sqrt{5}}{25} - \dfrac{(5 - \sqrt{5})(\sqrt{5} + 1)}{100} = \dfrac{\sqrt{5}}{25} - \dfrac{4\sqrt{5}}{100} = 0$이며, 그 밖에서 $\dfrac{\sqrt{5}}{25} + \dfrac{(5 - \sqrt{5})(\sqrt{5} - 1)}{100} = \dfrac{4\sqrt{5} + 6\sqrt{5} - 10}{100} = \dfrac{\sqrt{5} - 1}{10}$이다. 따라서 $X \succeq O$이다. $\operatorname{tr} X = 1$이고 인접한 자리의 성분이 $0$이므로 $X \in \mathcal{X}_G$이다. 인접하지 않은 서로 다른 순서쌍은 $10$개이므로 $\langle J_5, X \rangle = 1 + 10 \cdot \dfrac{\sqrt{5} - 1}{10} = \sqrt{5}$이다.

(1)과 (2)에 의해 $\sqrt{5} = \langle J_5, X \rangle \le \vartheta(G) \le \lambda^\downarrow_1(A) \le \sqrt{5}$이므로 모두 등호이다.
:::

## 예시와 반례

:::example[변이 없는 그래프와 완전그래프]
변이 없으면 서로 다른 모든 쌍이 인접하지 않으므로 $\mathcal{A}_G = \{J_n\}$입니다. $q_{J_n}(x) \le n\lVert x \rVert^2$이고 $x = (1, \dots, 1)$에서 등호이므로 $\vartheta(G) = \lambda^\downarrow_1(J_n) = n$입니다. $\mathcal{X}_G$에서는 $\dfrac{1}{n}J_n$이 값 $n$을 줍니다. (2)의 준정부호 계획의 등식은 $\operatorname{tr} X = 1$ 하나뿐입니다.

완전그래프이면 $\mathcal{A}_G$는 대각성분이 $1$인 대칭행렬 전체이고 $I_n$이 들어 있으므로 $\vartheta(G) \le 1$입니다. $\mathcal{X}_G$의 행렬은 대각성분의 합이 $1$인 대각행렬이고 성분의 합은 언제나 $1$입니다. 따라서 $\vartheta(G) = 1$입니다. $n = 1$이면 두 경우가 겹치고 $\mathcal{A}_G$와 $\mathcal{X}_G$는 모두 $1 \times 1$ 행렬 $(1)$ 하나로 된 집합입니다.
:::

:::example[꼭짓점 세 개를 한 줄로 이은 그래프]
$V = \{1, 2, 3\}$이고 변이 $\{1, 2\}$와 $\{2, 3\}$이라 합시다. 인접하지 않은 쌍은 $1$과 $3$뿐입니다. 안정집합 $\{1, 3\}$에 (4)를 쓰면 $\vartheta(G) \ge 2$입니다. 인접한 자리를 $0$으로 둔
$$
A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix} \in \mathcal{A}_G
$$
에서 $2\lVert x \rVert^2 - q_A(x) = (x_1 - x_3)^2 + x_2^2 \ge 0$이므로 $\lambda^\downarrow_1(A) \le 2$입니다. 따라서 $\vartheta(G) = 2$입니다. 행렬 두 개로 위와 아래를 모두 막았습니다.
:::

:::counterexample[인접과 비인접을 바꾸면]
(2)에서 인접한 자리 대신 서로 다르고 인접하지 않은 자리를 $0$으로 두면 여그래프의 로바스 수가 나옵니다. 바로 위의 그래프에서는 $x_{1,3} = 0$만 남습니다. 여그래프의 변은 $\{1, 3\}$ 하나이고, 이때의 최댓값도 $2$입니다. 두 수가 다른 경우는 변이 없는 그래프에서 볼 수 있습니다. $n \ge 2$이고 변이 없는 그래프에서 비인접한 자리를 모두 $0$으로 두면 대각행렬만 남아 최댓값이 $1$이지만, $\vartheta(G) = n$입니다.
:::

## 확인 질문

:::check[$\mathcal{X}_G$의 원소 $X$와 $\mathcal{A}_G$의 원소 $A$만 있으면, 쌍대성 정리를 쓰지 않고도 $\langle J_n, X \rangle \le \lambda^\downarrow_1(A)$를 보일 수 있는가?]
보일 수 있습니다. $A - J_n$은 인접한 자리 밖에서 $0$이고 $X$는 인접한 자리에서 $0$이므로 $\langle A - J_n, X \rangle = 0$이고 $\langle J_n, X \rangle = \langle A, X \rangle$입니다. $t = \lambda^\downarrow_1(A)$이면 $tI_n \succeq A$이고 $X \succeq O$이므로 $\langle A, X \rangle \le t\operatorname{tr} X = t$입니다.
:::

:::check[꼭짓점이 다섯 개인 사이클 $G$에서 $\vartheta(G \boxtimes G)$는 얼마인가?]
(3)과 (5)에 의해 $\sqrt{5} \cdot \sqrt{5} = 5$입니다. $\alpha(G \boxtimes G) \le 5$라는 것도 (4)에서 바로 나옵니다.
:::

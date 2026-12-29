---
title: 최대 절단의 준정부호 완화
title_en: Semidefinite Relaxation of Maximum Cut
aliases: [최대 절단, 최대 절단 문제, 절단의 무게, 준정부호 완화, 맥스컷, maximum cut, MAXCUT, max-cut SDP, convex relaxation]
kind: theorem
field: optimization
msc: ["90C22", "90C27", "05C50"]
level: undergrad
summary: "번호들 사이에 0 이상인 무게가 있을 때 번호를 두 무리로 나누어 갈라진 쌍의 무게의 합을 가장 크게 하는 수가 최대 절단이다. 부호 벡터로 만든 행렬을 대각성분이 1 인 양의 준정부호 행렬로 넓히면 준정부호 계획이 되고, 그 최적값은 최대 절단 이상이다. 쌍대 문제도 같은 최적값을 갖고, 무게의 합의 절반은 언제나 가를 수 있으며, 모두 가를 수 있는 경우는 완화의 최적값으로도 알아볼 수 있다. 꼭짓점이 다섯 개인 사이클에서 두 수를 정확히 구한다."
requires: [set, function, finite-set, number-of-functions, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, maximum-of-finite-set, upper-bound-and-supremum, finite-sum-of-reals, sum-over-a-finite-set, matrix, standard-inner-product, norm-in-inner-product-space, quadratic-form, positive-definite-matrix, ordered-eigenvalues, graph, cycle-in-a-graph, bipartite-graph, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, spectra-of-cycles-and-paths, cone-of-positive-semidefinite-matrices, semidefinite-program, strong-duality-for-semidefinite-programs]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "6.6 Convex relaxation and randomized rounding, 식 (6.6), (6.7) 과 그 뒤의 문단, pp.343–345"
    checked: original
    note: "출처는 라플라스 행렬 L = D − A 로 (6.7) xᵀLx 를 최대화한다. 순서쌍 전체의 합으로 적은 xᵀLx 는 이 항목의 절단의 무게의 네 배이고, Q = L/4 이다. p.344 는 고르게 뽑은 부호 벡터의 평균이 최댓값의 1/2 배 이상이라고 적는다. (3)의 첫 부등식의 증명은 이 평균을 유한합으로 쓴 것이다. p.345 의 부등식이 (1)이다. 출처의 대각성분 조건도 X_ii = 1 이다. p.344 는 부호 벡터 대신 구면에서 최대화하면 L 의 가장 큰 고윳값을 구하는 문제가 된다고 적는다. (2)의 상계 nλ₁(Q)와 이어지는 관찰이다. (2), (4), (5)의 증명은 이 항목에서 적은 것이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "10.2 The Shor relaxation, Property 10.8 과 식 (45), 그 뒤의 두 문단, p.37"
    checked: original
    note: "출처 Property 10.8 의 Q 와 식 (45) 의 두 문제가 이 항목의 Q 와 (1), (2) 이다. 출처의 B_cut 이 이 항목의 sd(W) 이다. 그 뒤의 문단은 부호 벡터 x 에서 xᵀQx 가 절단의 무게라고 적는다. 출처는 (45) 의 두 값이 같다는 것을, 두 문제가 I_n 과 큰 상수 벡터에서 엄격히 가능하다는 것과 Property 6.18 로 설명한다. (2)의 증명은 그 가운데 I_n 쪽만 쓴다. 상계 nλ₁(Q)와 (4), (5)는 이 출처의 Property 10.8 과 그 뒤 문단의 것이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 성분 $w_{i,j}$가 모두 $0$ 이상이고 대각성분이 모두 $0$인 $n \times n$ 대칭행렬이다. $w_{i,j}$를 $i$와 $j$ 사이의 **무게**라 한다. $\sum_{i<j}$는 $1 \le i < j \le n$인 정수의 짝 $(i, j)$ 전체에 걸친 [[sum-over-a-finite-set|합]]이고, $n = 1$이면 빈 합 $0$이다. $|W| = \sum_{i<j} w_{i,j}$로 쓴다. $\mathrm{Sym}_n(\mathbb{R})$의 내적과 $\succeq$, $P_x$는 [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 것이고, $\lambda^\downarrow_1$은 [[ordered-eigenvalues|가장 큰 고윳값]]이다.

**최대 절단.** 각 항이 $1$이거나 $-1$인 길이 $n$인 열 전체의 집합을 $\{1, -1\}^n$으로 쓴다. $\varepsilon \in \{1, -1\}^n$에 대하여
$$
\operatorname{cut}_W(\varepsilon) = \sum_{i<j} w_{i,j}\,\frac{1 - \varepsilon_i\varepsilon_j}{2}
$$
를 $\varepsilon$의 **절단의 무게**라 한다. $\frac{1}{2}(1 - \varepsilon_i\varepsilon_j)$는 $\varepsilon_i \ne \varepsilon_j$이면 $1$, $\varepsilon_i = \varepsilon_j$이면 $0$이므로, 이것은 부호가 다른 두 무리로 번호를 나누었을 때 갈라진 쌍의 무게의 합이다. 유한집합 위의 최댓값
$$
\begin{aligned}
\operatorname{mc}(W) = \max\,\{&\operatorname{cut}_W(\varepsilon) : \\
&\varepsilon \in \{1, -1\}^n\}
\end{aligned}
$$
을 $W$의 **최대 절단**(maximum cut)이라 한다.

**준정부호 완화.** $\mathcal{E}_n = \{X \in \mathrm{Sym}_n^+(\mathbb{R}) : \text{모든 } i \text{에서 } x_{i,i} = 1\}$로 두고, $j$번째 대각성분이 $\sum_{k=1}^{n} w_{j,k}$인 대각행렬을 $\Delta$라 하며
$$
Q = \frac{1}{4}(\Delta - W)
$$
라 하자. $\langle Q, X \rangle$를 $X \in \mathcal{E}_n$에서 최대화하는 문제를 최대 절단의 **준정부호 완화**(semidefinite relaxation)라 하고, 그 최댓값을 $\operatorname{sd}(W)$로 쓴다. 최댓값이 있다는 것은 아래 (1)이다. 다음이 성립한다.

1. (완화) $\operatorname{sd}(W)$가 있다. 모든 $X \in \mathcal{E}_n$에서
   $$
   \langle Q, X \rangle = \sum_{i<j} w_{i,j}\,\frac{1 - x_{i,j}}{2}
   $$
   이다. $\varepsilon \in \{1, -1\}^n$이면 $P_\varepsilon \in \mathcal{E}_n$이고 $\langle Q, P_\varepsilon \rangle = \operatorname{cut}_W(\varepsilon)$이다. 따라서 $\operatorname{mc}(W) \le \operatorname{sd}(W)$이다.
2. (쌍대 문제) $\nu \in \mathbb{R}^n$에 대하여 $\operatorname{diag}(\nu)$는 $j$번째 대각성분이 $\nu_j$인 대각행렬이다. $\operatorname{diag}(\nu) \succeq Q$인 $\nu$에서 $\sum_{j=1}^{n} \nu_j$는 최솟값을 갖고, 그 최솟값은 $\operatorname{sd}(W)$이다. 특히 $\operatorname{sd}(W) \le n\lambda^\downarrow_1(Q)$이다.
3. (위아래의 어림) $\dfrac{1}{2}|W| \le \operatorname{mc}(W) \le \operatorname{sd}(W) \le |W|$이다. 따라서 $W \ne O$이면 $\operatorname{mc}(W) > 0$이고, $W = O$이면 세 수는 모두 $0$이다.
4. (모두 가를 수 있는 경우) 다음 셋은 서로 같은 말이다.
   - (i) $\operatorname{mc}(W) = |W|$이다.
   - (ii) $\operatorname{sd}(W) = |W|$이다.
   - (iii) $w_{i,j} > 0$인 모든 $i$, $j$에서 $\varepsilon_i \ne \varepsilon_j$인 $\varepsilon \in \{1, -1\}^n$이 있다.
5. (꼭짓점이 다섯 개인 사이클) $n = 5$이고 $w_{1,2} = w_{2,3} = w_{3,4} = w_{4,5} = w_{5,1} = 1$이며 나머지 쌍의 무게가 $0$이면
   $$
   \begin{aligned}
   \operatorname{mc}(W) &= 4, \\
   \operatorname{sd}(W) &= \frac{25 + 5\sqrt{5}}{8}, \\
   \frac{\operatorname{mc}(W)}{\operatorname{sd}(W)} &= \frac{8(5 - \sqrt{5})}{25}
   \end{aligned}
   $$
   이고, 마지막 수는 $0.884$보다 크고 $0.885$보다 작다.

$G$가 꼭짓점 집합이 $\{1, \dots, n\}$인 [[graph|그래프]]이고 $\{i, j\}$가 변이면 $w_{i,j} = 1$, 아니면 $0$으로 둔 경우에 $|W|$는 변의 개수이고, $\operatorname{mc}(W)$는 두 무리로 나누어 가를 수 있는 변의 개수의 최댓값이다. 이때 (4)의 (iii)은 $G$가 [[bipartite-graph|이분 그래프]]라는 뜻이다.
:::

:::english
$n$ is a natural number and $W$ is an $n \times n$ symmetric matrix whose entries $w_{i,j}$ are all nonnegative and whose diagonal entries are all $0$. We call $w_{i,j}$ the **weight** between $i$ and $j$. $\sum_{i<j}$ is the sum over all pairs $(i, j)$ of integers with $1 \le i < j \le n$, and it is the empty sum $0$ if $n = 1$. Write $|W| = \sum_{i<j} w_{i,j}$. The inner product of $\mathrm{Sym}_n(\mathbb{R})$, $\succeq$ and $P_x$ are as in the entry on the cone of positive semidefinite matrices, and $\lambda^\downarrow_1$ is the largest eigenvalue.

**Maximum cut.** Write $\{1, -1\}^n$ for the set of all sequences of length $n$ whose terms are $1$ or $-1$. For $\varepsilon \in \{1, -1\}^n$ we call
$$
\operatorname{cut}_W(\varepsilon) = \sum_{i<j} w_{i,j}\,\frac{1 - \varepsilon_i\varepsilon_j}{2}
$$
the **weight of the cut** of $\varepsilon$. Since $\frac{1}{2}(1 - \varepsilon_i\varepsilon_j)$ is $1$ if $\varepsilon_i \ne \varepsilon_j$ and $0$ if $\varepsilon_i = \varepsilon_j$, this is the total weight of the separated pairs when the indices are divided into two groups of different signs. The maximum over a finite set
$$
\begin{aligned}
\operatorname{mc}(W) = \max\,\{&\operatorname{cut}_W(\varepsilon) : \\
&\varepsilon \in \{1, -1\}^n\}
\end{aligned}
$$
is called the **maximum cut** of $W$.

**The semidefinite relaxation.** Put $\mathcal{E}_n = \{X \in \mathrm{Sym}_n^+(\mathbb{R}) : x_{i,i} = 1 \text{ for all } i\}$, let $\Delta$ be the diagonal matrix whose $j$th diagonal entry is $\sum_{k=1}^{n} w_{j,k}$, and let
$$
Q = \frac{1}{4}(\Delta - W).
$$
The problem of maximizing $\langle Q, X \rangle$ over $X \in \mathcal{E}_n$ is called the **semidefinite relaxation** of maximum cut, and its maximum is written $\operatorname{sd}(W)$. The maximum exists by (1) below. The following hold.

1. (Relaxation) $\operatorname{sd}(W)$ exists. For all $X \in \mathcal{E}_n$,
   $$
   \langle Q, X \rangle = \sum_{i<j} w_{i,j}\,\frac{1 - x_{i,j}}{2}.
   $$
   If $\varepsilon \in \{1, -1\}^n$, then $P_\varepsilon \in \mathcal{E}_n$ and $\langle Q, P_\varepsilon \rangle = \operatorname{cut}_W(\varepsilon)$. Hence $\operatorname{mc}(W) \le \operatorname{sd}(W)$.
2. (Dual problem) For $\nu \in \mathbb{R}^n$, $\operatorname{diag}(\nu)$ is the diagonal matrix whose $j$th diagonal entry is $\nu_j$. Over all $\nu$ with $\operatorname{diag}(\nu) \succeq Q$, the sum $\sum_{j=1}^{n} \nu_j$ has a minimum, and the minimum is $\operatorname{sd}(W)$. In particular $\operatorname{sd}(W) \le n\lambda^\downarrow_1(Q)$.
3. (Bounds from both sides) $\dfrac{1}{2}|W| \le \operatorname{mc}(W) \le \operatorname{sd}(W) \le |W|$. Hence $\operatorname{mc}(W) > 0$ if $W \ne O$, and all three numbers are $0$ if $W = O$.
4. (When everything can be separated) The following three statements are equivalent.
   - (i) $\operatorname{mc}(W) = |W|$.
   - (ii) $\operatorname{sd}(W) = |W|$.
   - (iii) There is $\varepsilon \in \{1, -1\}^n$ with $\varepsilon_i \ne \varepsilon_j$ for all $i$, $j$ with $w_{i,j} > 0$.
5. (The cycle on five vertices) If $n = 5$, $w_{1,2} = w_{2,3} = w_{3,4} = w_{4,5} = w_{5,1} = 1$ and the weights of the other pairs are $0$, then
   $$
   \begin{aligned}
   \operatorname{mc}(W) &= 4, \\
   \operatorname{sd}(W) &= \frac{25 + 5\sqrt{5}}{8}, \\
   \frac{\operatorname{mc}(W)}{\operatorname{sd}(W)} &= \frac{8(5 - \sqrt{5})}{25},
   \end{aligned}
   $$
   and the last number is greater than $0.884$ and less than $0.885$.

If $G$ is a graph with vertex set $\{1, \dots, n\}$, and $w_{i,j} = 1$ if $\{i, j\}$ is an edge and $0$ otherwise, then $|W|$ is the number of edges and $\operatorname{mc}(W)$ is the largest number of edges that can be separated by dividing the vertices into two groups. In this case (iii) of (4) means that $G$ is bipartite.
:::

## 직관

사람들을 두 팀으로 나누는데, 사이가 나쁜 두 사람은 되도록 다른 팀에 넣고 싶습니다. $w_{i,j}$가 두 사람의 사이가 나쁜 정도라면 최대 절단은 갈라놓을 수 있는 나쁜 사이의 합의 최댓값입니다. 나누는 방법은 유한하지만 $2^n$가지나 됩니다.

완화는 문제를 넓혀서 다루기 쉽게 만드는 일입니다. 사람마다 부호 $1$이나 $-1$을 주는 대신 단위벡터를 하나씩 줍니다. 부호의 곱 $\varepsilon_i\varepsilon_j$ 자리에는 두 벡터의 내적이 옵니다. 내적을 모은 행렬은 대각성분이 $1$인 양의 준정부호 행렬이고, 거꾸로 그런 행렬은 모두 이렇게 얻어집니다. 부호는 길이가 $1$인 $1$차원 벡터이므로 원래의 나누기는 모두 넓힌 문제에 들어 있습니다. 그래서 넓힌 문제의 최댓값은 작아질 수 없습니다.

얻는 것은 두 가지입니다. 넓힌 문제는 볼록집합 위에서 일차함수를 최대화하는 문제입니다. 또 (2)의 쌍대 문제가 있어서, $\operatorname{diag}(\nu) \succeq Q$인 $\nu$ 하나만 보여 주어도 "어떻게 나누어도 $\sum_{j=1}^{n} \nu_j$를 넘지 못한다"는 증명서가 됩니다.

(5)의 오각형에서는 변 다섯 개를 모두 가를 수 없습니다. 벡터를 쓰면 이웃한 벡터를 $144$도씩 벌려 놓아 네 개보다 조금 더 많이 가른 것과 같은 값을 얻습니다.

## 증명

:::idea
부호 벡터 $\varepsilon$에 행렬 $P_\varepsilon$을 대응시키면 절단의 무게가 $\langle Q, P_\varepsilon \rangle$이 된다. 쌍대 문제는 준정부호 계획의 강 쌍대성에서 얻고, 절반이라는 하계는 모든 부호 벡터에 걸친 평균에서 얻는다.
:::

:::hint
(3)의 첫 부등식: $i \ne j$이면 $\varepsilon_i\varepsilon_j$를 모든 $\varepsilon \in \{1, -1\}^n$에서 더한 합은 $0$입니다.
:::

:::hint
(4)에서 $\operatorname{sd}(W) = |W|$이면 $w_{i,j} > 0$인 곳에서 $x_{i,j} = -1$입니다. $X$를 단위벡터들의 내적으로 쓰면 두 벡터는 서로 반대입니다. 벡터마다 부호를 하나 정하는 규칙을 찾아보세요.
:::

:::hint
(5)의 위쪽 어림에는 $\nu = (\mu, \dots, \mu)$ 꼴이면 충분합니다.
:::

:::proof
아래에서 "뿔 항목"은 양의 준정부호 행렬의 뿔을 가리킨다.

**(1)의 증명.** $X \in \mathcal{E}_n$이면 뿔 항목의 (1)의 (i)과 $x_{j,j} = 1$에 의해
$$
\begin{aligned}
\langle Q, X \rangle &= \frac{1}{4}\Bigl(\sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k} \\
&\qquad - \sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k}x_{j,k}\Bigr) \\
&= \frac{1}{4}\sum_{j=1}^{n} \sum_{k=1}^{n} w_{j,k}(1 - x_{j,k}) \\
&= \frac{1}{2}\sum_{i<j} w_{i,j}(1 - x_{i,j})
\end{aligned}
$$
이다. 마지막 등호는 $w_{j,k}$와 $x_{j,k}$가 대칭이고 $w_{j,j} = 0$이기 때문이다. 뿔 항목의 (6)의 (iii)에 의해 $\mathcal{E}_n$은 공집합이 아닌 콤팩트 집합이고 $\langle Q, X \rangle$는 $X$에 대하여 연속이므로, 뿔 항목의 (2)의 (iii)에 의해 최댓값이 있다. $P_\varepsilon$의 $(i, j)$ 성분은 $\varepsilon_i\varepsilon_j$이고 $\varepsilon_i^2 = 1$이며 $P_\varepsilon \succeq O$이므로 $P_\varepsilon \in \mathcal{E}_n$이고 $\langle Q, P_\varepsilon \rangle = \operatorname{cut}_W(\varepsilon)$이다. 따라서 모든 $\varepsilon$에서 $\operatorname{cut}_W(\varepsilon) \le \operatorname{sd}(W)$이다.

**(2)의 증명.** $D_i$를 $(i, i)$ 성분만 $1$인 $n \times n$ 행렬이라 하고, [[semidefinite-program|준정부호 계획]] (P)를 $C = -Q$, $m = n$, $A_i = D_i$, $b = (1, \dots, 1)$로 정한다. (P)의 가능한 점 전체는 $\mathcal{E}_n$이고 최적값은 $-\operatorname{sd}(W)$이다. $I_n$은 양의 정부호인 가능한 점이므로 (P)는 엄격히 가능하고, (1)에 의해 값의 집합은 아래로 유계이다. [[strong-duality-for-semidefinite-programs|준정부호 계획의 강 쌍대성]]의 (1)에 의해, $-Q - \operatorname{diag}(y) \succeq O$인 $y \in \mathbb{R}^n$에서 $\sum_{j=1}^{n} y_j$는 최댓값 $-\operatorname{sd}(W)$를 갖는다. $\nu = -y$로 두면 조건은 $\operatorname{diag}(\nu) \succeq Q$이고 $\sum_{j=1}^{n} \nu_j$의 최솟값은 $\operatorname{sd}(W)$이다. $\lambda = \lambda^\downarrow_1(Q)$이면 뿔 항목의 (9)의 (ii)에 의해 $\lambda I_n \succeq Q$이므로 $\nu = (\lambda, \dots, \lambda)$에서 $\operatorname{sd}(W) \le n\lambda$이다.

**(3)의 증명.** $i \ne j$라 하자. $i$번째 항의 부호만 바꾸는 함수는 $\{1, -1\}^n$에서 자신으로의 전단사이고 $\varepsilon_i\varepsilon_j$의 부호를 바꾸므로, $\varepsilon_i\varepsilon_j$를 모든 $\varepsilon \in \{1, -1\}^n$에서 더한 합은 자기 자신의 $-1$배이고 따라서 $0$이다. $\{1, -1\}^n$의 원소는 $2^n$개이므로
$$
\begin{aligned}
&\frac{1}{2^n}\sum_{\varepsilon \in \{1, -1\}^n} \operatorname{cut}_W(\varepsilon) \\
&\quad = \sum_{i<j} w_{i,j}\,\frac{1}{2} = \frac{1}{2}|W|
\end{aligned}
$$
이다. 최댓값은 평균 이상이므로 $\operatorname{mc}(W) \ge \frac{1}{2}|W|$이다. $X \in \mathcal{E}_n$이면 뿔 항목의 (6)의 (i)에 의해 $x_{i,j}^2 \le x_{i,i}x_{j,j} = 1$이므로 $-1 \le x_{i,j}$이고, $w_{i,j} \ge 0$이므로 (1)의 식에서 $\langle Q, X \rangle \le |W|$이다. $W \ne O$이면 $|W| > 0$이고, $W = O$이면 양 끝이 $0$이다.

**(4)의 증명.** (iii)의 $\varepsilon$에서 $\operatorname{cut}_W(\varepsilon) = |W|$이므로 (3)에 의해 (i)이 성립한다. (i)이 성립하면 (3)에 의해 $|W| \le \operatorname{sd}(W) \le |W|$이므로 (ii)가 성립한다. (ii)를 가정하고 $\langle Q, X \rangle = |W|$인 $X \in \mathcal{E}_n$을 잡자. (1)의 식에 의해
$$
\sum_{i<j} w_{i,j}\,\frac{1 + x_{i,j}}{2} = 0
$$
이고 각 항은 $0$ 이상이므로, $w_{i,j} > 0$이면 $x_{i,j} = -1$이다. 뿔 항목의 (7)의 (ii)에 의해 $x_{i,j} = \langle v_i, v_j \rangle$인 $v_1, \dots, v_n \in \mathbb{R}^n$이 있고 $\lVert v_i \rVert^2 = x_{i,i} = 1$이다. $x_{i,j} = -1$이면 $\lVert v_i + v_j \rVert^2 = 1 - 2 + 1 = 0$이므로 $v_j = -v_i$이다. $v_i \ne 0$이므로 $0$이 아닌 성분이 있다. 번호가 가장 작은 그런 성분이 양수이면 $\varepsilon_i = 1$, 음수이면 $\varepsilon_i = -1$로 정하자. $v_j = -v_i$이면 두 벡터에서 $0$이 아닌 첫 성분의 번호는 같고 부호는 반대이므로 $\varepsilon_j = -\varepsilon_i$이다. 따라서 (iii)이 성립한다.

**(5)의 증명.** 번호를 $5$로 나눈 나머지로 읽어 $6$을 $1$로, $7$을 $2$로 본다.

*최대 절단.* $\varepsilon = (1, -1, 1, -1, 1)$이면 $\varepsilon_5\varepsilon_1 = 1$이고 나머지 이웃한 네 쌍에서는 부호가 다르므로 절단의 무게는 $4$이다. 절단의 무게는 $0$ 이상 $5$ 이하인 정수이다. $5$라면 $\varepsilon_i\varepsilon_{i+1} = -1$이 다섯 번 모두 성립하여 곱이 $-1$이어야 하지만, $\prod_{i=1}^{5} \varepsilon_i\varepsilon_{i+1} = \prod_{i=1}^{5} \varepsilon_i^2 = 1$이므로 모순이다. 따라서 $\operatorname{mc}(W) = 4$이다.

*아래쪽 어림.* $\psi = \dfrac{4\pi}{5}$이고 $1 \le i \le 5$에서 $v_i = (\cos i\psi, \sin i\psi) \in \mathbb{R}^2$라 하자. $x_{i,j} = \langle v_i, v_j \rangle$인 행렬 $X$는 이차형식이 $\bigl\lVert \sum_{i=1}^{5} z_iv_i \bigr\rVert^2 \ge 0$이고 대각성분이 $1$이므로 $\mathcal{E}_5$에 든다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $x_{i,j} = \cos((j - i)\psi)$이다. $1 \le i \le 4$이면 $x_{i,i+1} = \cos \psi$이고, $x_{1,5} = \cos 4\psi = \cos(4\pi - 4\psi) = \cos \psi$이다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (6)에 의해 $\cos \psi = -\dfrac{\sqrt{5} + 1}{4}$이므로
$$
\begin{aligned}
\operatorname{sd}(W) &\ge \frac{5}{2}(1 - \cos \psi) \\
&= \frac{5}{2} \cdot \frac{5 + \sqrt{5}}{4} = \frac{25 + 5\sqrt{5}}{8}
\end{aligned}
$$
이다.

*위쪽 어림.* $\mu = \dfrac{5 + \sqrt{5}}{8}$이고 $\nu = (\mu, \mu, \mu, \mu, \mu)$라 하자. $\operatorname{diag}(\nu) \succeq Q$임을 보이면 (2)에 의해 $\operatorname{sd}(W) \le 5\mu = \dfrac{25 + 5\sqrt{5}}{8}$이다. $\Delta = 2I_5$이므로 $z \in \mathbb{R}^5$에서
$$
\begin{aligned}
&4\bigl(\mu\lVert z \rVert^2 - q_Q(z)\bigr) \\
&\quad = (4\mu - 2)\sum_{i=1}^{5} z_i^2 + 2\sum_{i=1}^{5} z_iz_{i+1}
\end{aligned}
$$
이고 $4\mu - 2 = \dfrac{1 + \sqrt{5}}{2}$이다. $\omega = \dfrac{2\pi}{5}$로 두고
$$
\begin{aligned}
S_0 &= \sum_{i=1}^{5} z_i, \\
S_1 &= \sum_{i=1}^{5} z_i\cos i\omega, \\
S_2 &= \sum_{i=1}^{5} z_i\sin i\omega
\end{aligned}
$$
라 하자. 이 식이
$$
\frac{5 + \sqrt{5}}{10}S_0^2 + \frac{2\sqrt{5}}{5}(S_1^2 + S_2^2)
$$
과 같음을 보이면 $0$ 이상이라는 것이 나온다. $S_1^2 + S_2^2 = \sum_{i=1}^{5} \sum_{j=1}^{5} z_iz_j\cos((i - j)\omega)$이므로 이 식에서 $z_iz_j$의 계수를 견준다(순서쌍 $(i, j)$마다의 계수이다). 앞과 같은 (6)에 의해 $\cos \omega = \dfrac{\sqrt{5} - 1}{4}$, $\cos 2\omega = -\dfrac{\sqrt{5} + 1}{4}$이고 $\cos 3\omega = \cos 2\omega$, $\cos 4\omega = \cos \omega$이다.

- $i = j$이면 계수는 $\dfrac{5 + \sqrt{5}}{10} + \dfrac{4\sqrt{5}}{10} = \dfrac{1 + \sqrt{5}}{2}$이다.
- $i$와 $j$가 이웃하면 $\dfrac{2\sqrt{5}}{5} \cdot \dfrac{\sqrt{5} - 1}{4} = \dfrac{5 - \sqrt{5}}{10}$이므로 계수는 $1$이다.
- 그 밖에는 $\dfrac{2\sqrt{5}}{5} \cdot \dfrac{\sqrt{5} + 1}{4} = \dfrac{5 + \sqrt{5}}{10}$이므로 계수는 $0$이다.

이것은 앞의 식의 계수와 같다.

*비율.* $\dfrac{32}{25 + 5\sqrt{5}} = \dfrac{32(5 - \sqrt{5})}{5(5 + \sqrt{5})(5 - \sqrt{5})} = \dfrac{8(5 - \sqrt{5})}{25}$이다. $2.236^2 = 4.999696$이고 $2.237^2 = 5.004169$이므로 $2.236 < \sqrt{5} < 2.237$이고, 비율은 $\dfrac{8 \cdot 2.763}{25} = 0.88416$보다 크고 $\dfrac{8 \cdot 2.764}{25} = 0.88448$보다 작다.
:::

## 예시와 반례

:::example[무게가 모두 $1$인 경우]
$n \ge 2$이고 서로 다른 모든 $i$, $j$에서 $w_{i,j} = 1$이라 합시다. $k$명과 $n - k$명으로 나누면 갈라진 쌍은 $k(n - k)$개이므로 $\operatorname{mc}(W)$는 $n$이 짝수이면 $\dfrac{n^2}{4}$, 홀수이면 $\dfrac{n^2 - 1}{4}$입니다.

$X \in \mathcal{E}_n$이면 모든 성분이 $1$인 벡터에서 이차형식의 값이 $n + 2\sum_{i<j} x_{i,j} \ge 0$이므로
$$
\begin{aligned}
\langle Q, X \rangle &= \frac{1}{2}\Bigl(\frac{n(n - 1)}{2} - \sum_{i<j} x_{i,j}\Bigr) \\
&\le \frac{1}{2}\Bigl(\frac{n(n - 1)}{2} + \frac{n}{2}\Bigr) = \frac{n^2}{4}
\end{aligned}
$$
입니다. 대각선 밖의 성분이 모두 $-\dfrac{1}{n - 1}$인 행렬은 이차형식이 $\dfrac{1}{n - 1}\bigl(n\lVert z \rVert^2 - (\sum_{i=1}^{n} z_i)^2\bigr) \ge 0$이므로 $\mathcal{E}_n$에 들고 등호를 줍니다. 그래서 $\operatorname{sd}(W) = \dfrac{n^2}{4}$입니다. $n$이 짝수이면 두 수가 같고, $n = 3$이면 $2$와 $\dfrac{9}{4}$입니다.
:::

:::example[쌍대 문제의 점으로 상계를 증명하기]
$n = 3$이고 $w_{1,2} = w_{2,3} = 1$, $w_{1,3} = 0$이라 합시다. $\varepsilon = (1, -1, 1)$이 두 쌍을 모두 가르므로 (4)에 의해 $\operatorname{mc}(W) = \operatorname{sd}(W) = 2$입니다. 쌍대 문제에서는 $\nu = \bigl(\tfrac{1}{2}, 1, \tfrac{1}{2}\bigr)$이 이것을 확인해 줍니다. $\sum_{j=1}^{3} \nu_j = 2$이고
$$
\begin{aligned}
&4\bigl(q_{\operatorname{diag}(\nu)}(z) - q_Q(z)\bigr) \\
&\quad = z_1^2 + 2z_2^2 + z_3^2 + 2z_1z_2 + 2z_2z_3 \\
&\quad = (z_1 + z_2)^2 + (z_2 + z_3)^2 \ge 0
\end{aligned}
$$
이므로 $\operatorname{diag}(\nu) \succeq Q$입니다.
:::

:::counterexample[무게가 음수이면]
$n = 2$이고 $w_{1,2} = -1$이라 합시다. 절단의 무게는 $0$이거나 $-1$이므로 최댓값은 $0$입니다. $|W| = -1$이므로 (3)의 $\operatorname{mc}(W) \le |W|$가 깨집니다. 무게가 $0$ 이상이라는 가정은 (3)과 (4)에서 $w_{i,j}(1 + x_{i,j}) \ge 0$이라고 할 때 쓰입니다. (1)의 $\operatorname{mc}(W) \le \operatorname{sd}(W)$에는 쓰이지 않습니다.
:::

:::counterexample[완화의 최적해가 부호 벡터에서 오지 않는 경우]
(5)의 $W$에서 $\operatorname{sd}(W) > 4 = \operatorname{mc}(W)$이므로, 완화의 최적해는 어떤 $P_\varepsilon$도 아닙니다. 완화의 최적해를 구했다고 해서 번호를 두 무리로 나누는 방법을 얻은 것은 아닙니다. 벡터 $v_i$들을 부호로 바꾸는 일이 남습니다.
:::

## 확인 질문

:::check[$\{1, -1\}^n$ 대신 $\mathcal{E}_n$에서 최대화하면 왜 값이 작아지지 않는가?]
$P_\varepsilon$ 전체는 $\mathcal{E}_n$의 부분집합이고 그 위에서 $\langle Q, X \rangle$의 값이 절단의 무게입니다. 더 큰 집합에서 잡은 최댓값은 작아질 수 없습니다. 무엇을 넓혔는지도 볼 수 있습니다. $P_\varepsilon$은 벡터 $v_i$를 모두 $\varepsilon_i e_1$로 잡은 경우이고, $\mathcal{E}_n$의 원소는 $\mathbb{R}^n$의 아무 단위벡터 $n$개로 만든 것입니다.
:::

:::check[$n = 2$일 때 $\operatorname{mc}(W) = \operatorname{sd}(W)$인가?]
그렇습니다. $\varepsilon = (1, -1)$이 유일한 쌍을 가르므로 (4)의 (iii)이 성립하고, 두 수는 모두 $w_{1,2}$입니다. $w_{1,2} = 0$이어도 두 수는 모두 $0$입니다.
:::

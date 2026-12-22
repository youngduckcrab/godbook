---
title: 최적 전략과 안장점
title_en: Optimal Strategies and Saddle Points
aliases: [최적 전략, 행렬 게임의 안장점, 순수 안장점, 지배되는 전략, optimal strategy, saddle point, dominated strategy]
kind: proposition
field: optimization
msc: ["91A05", "90C46"]
level: undergrad
summary: 게임의 값을 보장하는 혼합 전략을 최적 전략이라 하고, 두 사람의 최적 전략의 짝이 행렬 게임의 안장점과 같은 것임을 증명한다. 최적 전략의 성분이 양수인 자리에서 이득이 게임의 값과 같다는 것, 최적 전략 전체가 볼록이고 콤팩트한 다면체라는 것, 순수 전략의 안장점이 있는지를 행렬에서 읽는 방법, 지배되는 전략을 지워도 되는 까닭을 함께 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, finite-sum-of-vectors, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, componentwise-order-on-rn, convex-set, closed-subset-of-compact, polyhedron, matrix-game, minimax-theorem-for-matrix-games]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (6)–(10), Theorem 2, p.6"
    checked: original
    note: "출처의 min-max strategy 가 열 쪽의 최적 전략, max-min strategy 가 행 쪽의 최적 전략이다. 출처는 이 둘을 선형계획 문제 (7), (8)의 최적해로 정하고, 이 항목은 게임의 값으로 정한 뒤 (2)에서 같은 것임을 보인다. 이득에 상수를 더해도 이 전략들이 바뀌지 않는다는 말이 (10) 뒤에 있다. (8)의 (i)은 여기에 양수를 곱하는 것을 더한 것이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5 The theorems of Stiemke and Loomis, Proof of Theorem 2, p.12"
    checked: original
    note: "값보다 이득이 낮은 행은 어차피 행 쪽이 고르지 않는다는 말이 귀납의 설명에 있다. (4)의 (ii)가 이것이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "6 The minimax theorem and LP duality, Theorem 5 (Dantzig)와 증명, p.13"
    checked: original
    note: "Theorem 5 는 B = −Bᵀ 인 특정한 꼴의 게임의 값이 0 이고 max-min strategy 이기도 한 min-max strategy 가 있다고 진술하며, 증명에서 이 게임을 symmetric 이라 부른다. (8)의 (iii)이 이것이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5 The theorems of Stiemke and Loomis, p.13"
    checked: original
    note: "확인 질문 '$(x, y)$가 안장점이고 $x$가 순수 전략이면 순수 안장점이 있습니까?' 의 행렬은 출처의 예이다. 출처는 왼쪽 열이 순수한 min-max strategy 이면서 두 사람이 고르게 섞는 것도 최적이라는 점을, 양수인 성분의 자리에 대한 다른 물음에 쓴다."
  - ref: calder-elementary-minimax
    loc: "2 Minimax and Saddle Points, Definition 2, (4), (5), p.2; Proposition 3, p.3"
    checked: original
    note: "안장점의 정의가 Definition 2 이고, 최소최대 등식이 성립할 때 안장점과 바깥 최대·최소를 이루는 점의 짝이 같은 것이라는 Proposition 3 이 (3)의 (a)와 (b)에 해당한다. 출처는 아무 함수 f(x, y)에 대해 말하고, 출처에서는 x 쪽이 크게 하는 사람이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], 그 성분이 $a_{i,k}$라 하자. $\operatorname{Mix}_n$, $\mathbf{1}_n$, 혼합 전략, 순수 전략 $e_k$, 이득 $\langle y, Ax \rangle$는 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, $v$는 [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]의 것으로 $A$가 정하는 게임의 값이다. 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.

**최적 전략.** $Ax \le v\mathbf{1}_m$인 $x \in \operatorname{Mix}_n$을 **열 쪽의 최적 전략**, $A^T y \ge v\mathbf{1}_n$인 $y \in \operatorname{Mix}_m$을 **행 쪽의 최적 전략**(optimal strategy)이라 한다. 최소최대 정리의 (1)에 의해 두 쪽 모두 최적 전략을 갖는다.

**안장점.** $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$이라 하자. 순서쌍 $(x^*, y^*)$가 $A$가 정하는 행렬 게임의 **안장점**(saddle point)인 것은 정확히 모든 $x \in \operatorname{Mix}_n$과 $y \in \operatorname{Mix}_m$에서
$$
\begin{aligned}
\langle y, Ax^* \rangle &\le \langle y^*, Ax^* \rangle \\
&\le \langle y^*, Ax \rangle
\end{aligned}
$$
일 때이다. $x^*$와 $y^*$가 모두 순수 전략인 안장점을 **순수 안장점**이라 한다. 미분방정식의 평형점이나 곡면의 점에 쓰는 안장점이라는 말과는 다른 뜻이다.

다음이 성립한다.

1. (확인하는 방법) $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$이고 $u$가 실수이며 $Ax \le u\mathbf{1}_m$, $A^T y \ge u\mathbf{1}_n$이면 $u = v$이고 $x$와 $y$는 최적 전략이다.
2. (가장 좋은 보장) $x \in \operatorname{Mix}_n$이 열 쪽의 최적 전략인 것은 정확히 $\max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle = v$일 때이다. $y \in \operatorname{Mix}_m$이 행 쪽의 최적 전략인 것은 정확히 $\min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle = v$일 때이다.
3. (안장점과 최적 전략) $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$에 대하여 다음 셋은 서로 같은 말이다.
   - (a) $(x^*, y^*)$는 안장점이다.
   - (b) $x^*$는 열 쪽의 최적 전략이고 $y^*$는 행 쪽의 최적 전략이다.
   - (c) $\max\{(Ax^*)_1, \dots, (Ax^*)_m\} = \min\{(A^T y^*)_1, \dots, (A^T y^*)_n\}$이다.

   이때 $\langle y^*, Ax^* \rangle = v$이다. 따라서 $(x, y)$와 $(x', y')$이 안장점이면 $(x, y')$과 $(x', y)$도 안장점이다.
4. (양수인 성분의 자리) $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$이라 하자.
   - (i) $M = \max\{(Ax)_1, \dots, (Ax)_m\}$, $L = \min\{(A^T y)_1, \dots, (A^T y)_n\}$으로 두자. $(x, y)$가 안장점인 것은 정확히 모든 $i$에서 $y_i = 0$이거나 $(Ax)_i = M$이고, 모든 $k$에서 $x_k = 0$이거나 $(A^T y)_k = L$일 때이다.
   - (ii) $x$와 $y$가 최적 전략이면, $y_i > 0$인 모든 $i$에서 $(Ax)_i = v$이고 $x_k > 0$인 모든 $k$에서 $(A^T y)_k = v$이다.
5. (최적 전략 전체) 열 쪽의 최적 전략 전체의 집합은 $\mathbb{R}^n$의 공집합이 아닌 [[polyhedron|다면체]]이고, [[convex-set|볼록집합]]이며, $\mathbb{R}^n$의 콤팩트 부분집합이다. 행 쪽의 최적 전략 전체의 집합도 $\mathbb{R}^m$에서 그렇다.
6. (순수 안장점) $p$를 행마다 가장 작은 성분을 구해 얻은 $m$개의 수 가운데 가장 큰 것, $q$를 열마다 가장 큰 성분을 구해 얻은 $n$개의 수 가운데 가장 작은 것이라 하자. 곧
   $$
   \begin{aligned}
   p &= \max_{1 \le i \le m} \min_{1 \le k \le n} a_{i,k}, \\
   q &= \min_{1 \le k \le n} \max_{1 \le i \le m} a_{i,k}
   \end{aligned}
   $$
   이다. $i_0 \in \{1, \dots, m\}$, $k_0 \in \{1, \dots, n\}$이라 하자.
   - (i) $(e_{k_0}, e_{i_0})$이 안장점인 것은 정확히 모든 $i$, $k$에서 $a_{i,k_0} \le a_{i_0,k_0} \le a_{i_0,k}$일 때이다. 곧 $a_{i_0,k_0}$이 $k_0$번째 열의 가장 큰 성분이면서 $i_0$번째 행의 가장 작은 성분일 때이다. 이때 $v = a_{i_0,k_0}$이다.
   - (ii) $p \le v \le q$이다.
   - (iii) 순수 안장점이 있는 것은 정확히 $p = q$일 때이다.
7. (지배되는 전략) $m \ge 2$이고 $i, j \in \{1, \dots, m\}$, $i \ne j$라 하자. $A$의 $i$번째 행 $r_i$와 $j$번째 행 $r_j$가 $r_i \le r_j$를 만족하면 다음이 성립한다.
   - (i) $y$가 행 쪽의 최적 전략이면 $y + y_i(e_j - e_i)$도 행 쪽의 최적 전략이고, 그 $i$번째 성분은 $0$이다.
   - (ii) $A$에서 $i$번째 행을 뺀 $(m - 1) \times n$ 행렬이 정하는 게임의 값은 $v$이다.
   - (iii) $r_i < r_j$이면 행 쪽의 모든 최적 전략 $y$에서 $y_i = 0$이다.
8. (이득을 바꿀 때)
   - (i) $\lambda > 0$, $\alpha$가 실수이고 $B$가 $(i, k)$ 성분이 $\lambda a_{i,k} + \alpha$인 $m \times n$ 행렬이면, 두 쪽 모두 $B$가 정하는 게임의 최적 전략과 $A$가 정하는 게임의 최적 전략이 같다.
   - (ii) $x \in \operatorname{Mix}_n$이 $-A^T$가 정하는 게임의 행 쪽의 최적 전략인 것은 정확히 $x$가 $A$가 정하는 게임의 열 쪽의 최적 전략일 때이다. $y \in \operatorname{Mix}_m$이 $-A^T$가 정하는 게임의 열 쪽의 최적 전략인 것은 정확히 $y$가 $A$가 정하는 게임의 행 쪽의 최적 전략일 때이다.
   - (iii) $m = n$이고 $A = -A^T$이면 두 쪽의 최적 전략 전체의 집합은 모두 $\{x \in \operatorname{Mix}_n : Ax \le 0\}$이다.
:::

:::english
Let $m$, $n$ be natural numbers and let $A$ be an $m \times n$ matrix with entries $a_{i,k}$. The notions $\operatorname{Mix}_n$, $\mathbf{1}_n$, mixed strategies, pure strategies $e_k$ and the payoff $\langle y, Ax \rangle$ are those of the entry on matrix games and mixed strategies, and $v$ is the value of the game determined by $A$, as in the minimax theorem for matrix games. The relations $\le$ and $<$ between vectors are those of the componentwise order on $\mathbb{R}^n$.

**Optimal strategies.** An $x \in \operatorname{Mix}_n$ with $Ax \le v\mathbf{1}_m$ is called an **optimal strategy of the column player**, and a $y \in \operatorname{Mix}_m$ with $A^T y \ge v\mathbf{1}_n$ an **optimal strategy of the row player**. By (1) of the minimax theorem both players have optimal strategies.

**Saddle points.** Let $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$. The ordered pair $(x^*, y^*)$ is a **saddle point** of the matrix game determined by $A$ exactly when, for all $x \in \operatorname{Mix}_n$ and $y \in \operatorname{Mix}_m$,
$$
\begin{aligned}
\langle y, Ax^* \rangle &\le \langle y^*, Ax^* \rangle \\
&\le \langle y^*, Ax \rangle.
\end{aligned}
$$
A saddle point in which $x^*$ and $y^*$ are both pure strategies is called a **pure saddle point**. The meaning is different from that of the word saddle point used for equilibria of differential equations or for points of surfaces.

The following hold.

1. (How to check) If $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$, $u$ is a real number, and $Ax \le u\mathbf{1}_m$, $A^T y \ge u\mathbf{1}_n$, then $u = v$ and $x$ and $y$ are optimal strategies.
2. (Best guarantee) $x \in \operatorname{Mix}_n$ is an optimal strategy of the column player exactly when $\max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle = v$. $y \in \operatorname{Mix}_m$ is an optimal strategy of the row player exactly when $\min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle = v$.
3. (Saddle points and optimal strategies) For $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$ the following three are equivalent.
   - (a) $(x^*, y^*)$ is a saddle point.
   - (b) $x^*$ is an optimal strategy of the column player and $y^*$ is an optimal strategy of the row player.
   - (c) $\max\{(Ax^*)_1, \dots, (Ax^*)_m\} = \min\{(A^T y^*)_1, \dots, (A^T y^*)_n\}$.

   In this case $\langle y^*, Ax^* \rangle = v$. Hence if $(x, y)$ and $(x', y')$ are saddle points, then so are $(x, y')$ and $(x', y)$.
4. (Positions of positive components) Let $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$.
   - (i) Put $M = \max\{(Ax)_1, \dots, (Ax)_m\}$ and $L = \min\{(A^T y)_1, \dots, (A^T y)_n\}$. The pair $(x, y)$ is a saddle point exactly when for every $i$ we have $y_i = 0$ or $(Ax)_i = M$, and for every $k$ we have $x_k = 0$ or $(A^T y)_k = L$.
   - (ii) If $x$ and $y$ are optimal strategies, then $(Ax)_i = v$ for every $i$ with $y_i > 0$, and $(A^T y)_k = v$ for every $k$ with $x_k > 0$.
5. (All optimal strategies) The set of all optimal strategies of the column player is a nonempty polyhedron in $\mathbb{R}^n$, a convex set, and a compact subset of $\mathbb{R}^n$. The same holds in $\mathbb{R}^m$ for the set of all optimal strategies of the row player.
6. (Pure saddle points) Let $p$ be the largest of the $m$ numbers obtained by taking the smallest entry of each row, and let $q$ be the smallest of the $n$ numbers obtained by taking the largest entry of each column. That is,
   $$
   \begin{aligned}
   p &= \max_{1 \le i \le m} \min_{1 \le k \le n} a_{i,k}, \\
   q &= \min_{1 \le k \le n} \max_{1 \le i \le m} a_{i,k}.
   \end{aligned}
   $$
   Let $i_0 \in \{1, \dots, m\}$, $k_0 \in \{1, \dots, n\}$.
   - (i) $(e_{k_0}, e_{i_0})$ is a saddle point exactly when $a_{i,k_0} \le a_{i_0,k_0} \le a_{i_0,k}$ for all $i$, $k$, that is, when $a_{i_0,k_0}$ is the largest entry of the $k_0$-th column and the smallest entry of the $i_0$-th row. In this case $v = a_{i_0,k_0}$.
   - (ii) $p \le v \le q$.
   - (iii) There is a pure saddle point exactly when $p = q$.
7. (Dominated strategies) Let $m \ge 2$ and let $i, j \in \{1, \dots, m\}$, $i \ne j$. If the $i$-th row $r_i$ and the $j$-th row $r_j$ of $A$ satisfy $r_i \le r_j$, then the following hold.
   - (i) If $y$ is an optimal strategy of the row player, then so is $y + y_i(e_j - e_i)$, and its $i$-th component is $0$.
   - (ii) The value of the game determined by the $(m - 1) \times n$ matrix obtained from $A$ by removing the $i$-th row is $v$.
   - (iii) If $r_i < r_j$, then $y_i = 0$ for every optimal strategy $y$ of the row player.
8. (Changing the payoff)
   - (i) If $\lambda > 0$ and $\alpha$ are real numbers and $B$ is the $m \times n$ matrix with $(i, k)$ entry $\lambda a_{i,k} + \alpha$, then for both players the optimal strategies in the game determined by $B$ are the same as those in the game determined by $A$.
   - (ii) $x \in \operatorname{Mix}_n$ is an optimal strategy of the row player in the game determined by $-A^T$ exactly when $x$ is an optimal strategy of the column player in the game determined by $A$. $y \in \operatorname{Mix}_m$ is an optimal strategy of the column player in the game determined by $-A^T$ exactly when $y$ is an optimal strategy of the row player in the game determined by $A$.
   - (iii) If $m = n$ and $A = -A^T$, then for both players the set of all optimal strategies is $\{x \in \operatorname{Mix}_n : Ax \le 0\}$.
:::

## 직관

최적 전략은 "상대가 내 전략을 알고 맞대응해도 게임의 값은 지킨다"는 전략입니다. 상대의 실수를 가장 크게 이용하는 전략이라는 뜻은 아닙니다. 상대가 최적 전략이 아닌 것을 쓴다는 것을 알면, 내 최적 전략보다 더 많이 얻는 전략이 따로 있을 수 있습니다.

안장점은 두 사람 가운데 누구도 혼자서는 전략을 바꿀 까닭이 없는 짝입니다. 왼쪽 부등식은 열 쪽이 $x^*$에 머무는 한 행 쪽이 바꾸어도 이득이 늘지 않는다는 것이고, 오른쪽은 행 쪽이 $y^*$에 머무는 한 열 쪽이 바꾸어도 이득이 줄지 않는다는 것입니다. (3)은 이 균형이 두 사람이 따로 구한 최적 전략을 나란히 놓은 것과 같다고 말합니다. 그래서 안장점이 여럿 있어도 두 사람이 어느 것을 쓸지 미리 맞출 필요가 없습니다.

(4)는 최적 전략을 찾는 데 가장 자주 쓰입니다. 열 쪽이 최적 전략을 쓸 때, 행 쪽이 최적 전략에서 섞어 쓰는 행들은 모두 똑같이 이득 $v$를 줍니다. 어느 하나가 $v$보다 적게 준다면 그 행을 섞는 만큼 손해이기 때문입니다. 따라서 어느 성분이 양수인지 짐작하면 연립방정식을 풀어 전략의 후보를 얻을 수 있고, 짐작이 맞았는지는 (1)로 확인합니다. 선형계획법의 [[complementary-slackness|상보 여유 조건]]과 같은 구조입니다.

(6)과 (7)은 계산하기 전에 행렬을 들여다보는 방법입니다. 행에서 가장 작으면서 열에서 가장 큰 칸이 있으면 답은 바로 그 칸입니다. 그런 칸이 없으면 다른 행보다 자리마다 나쁘거나 같은 행을 지워 행렬을 줄입니다. 열에 대해서는 (8)의 (ii)로 자리를 바꾸어 (7)을 쓰면, 다른 열보다 자리마다 크거나 같은 열을 지울 수 있습니다.

## 증명

:::idea
(1)은 최소최대 정리의 유일성이고, (2)와 (3)은 "보장하는 값"의 뜻을 풀어 쓴 것이다. (4)는 상대의 전략을 알 때의 가장 좋은 이득이 언제 얻어지는지로, (6)은 순수 전략에 (3)을 써서, (7)은 $i$번째 행에 준 몫을 $j$번째 행으로 옮겨 보인다.
:::

:::hint
(3)의 (a)에서 (c)로 갈 때, 안장점의 왼쪽 부등식은 $\langle y^*, Ax^* \rangle$가 $y$를 바꾸어 얻는 이득의 최댓값이라는 말입니다. 행렬 게임 항목의 (3)에 의해 그 최댓값은 무엇입니까?
:::

:::hint
(7)에서 $y' = y + y_i(e_j - e_i)$로 두면 $A^T y' - A^T y$는 $A$의 두 행으로 어떻게 쓰입니까?
:::

:::proof
아래에서 게임의 (n)은 행렬 게임 항목의 진술 (n)을, 정리의 (n)은 최소최대 정리의 진술 (n)을 뜻한다.

**(1)의 증명.** 정리의 (1)에 의해 조건을 만족하는 $u$는 $v$ 하나뿐이므로 $u = v$이다. 그러면 두 부등식은 $x$와 $y$가 최적 전략이라는 정의이다.

**(2)의 증명.** 게임의 (4)의 (i)에 의해 $x$가 최적 전략인 것은 정확히 $R(x) = \max_{y} \langle y, Ax \rangle \le v$일 때이다. 정리의 (2)에 의해 $v$는 이런 최댓값들의 최솟값이므로 언제나 $R(x) \ge v$이다. 따라서 조건은 $R(x) = v$와 같은 말이다. 행 쪽도 게임의 (4)의 (ii)와 정리의 (2)로 같은 방법으로 보인다.

**(3)의 증명.** $M = \max\{(Ax^*)_1, \dots, (Ax^*)_m\}$, $L = \min\{(A^T y^*)_1, \dots, (A^T y^*)_n\}$으로 두자. 게임의 (3)에 의해 $M$은 $y$를 바꾸어 얻는 $\langle y, Ax^* \rangle$의 최댓값이고, $L$은 $x$를 바꾸어 얻는 $\langle y^*, Ax \rangle$의 최솟값이다. 특히
$$
L \le \langle y^*, Ax^* \rangle \le M
$$
이다.

(a)이면 안장점의 두 부등식에 의해 $M = \langle y^*, Ax^* \rangle = L$이므로 (c)이다. (c)이면 $u = M = L$로 둘 때 $Ax^* \le u\mathbf{1}_m$, $A^T y^* \ge u\mathbf{1}_n$이므로 (1)에 의해 (b)이다. (b)이면 $M \le v$이고 $L \ge v$이므로 위의 부등식에 의해 $L = \langle y^*, Ax^* \rangle = M = v$이고, $M$과 $L$이 최댓값과 최솟값이라는 것이 안장점의 두 부등식이다. 따라서 (a)이다. 이 과정에서 $\langle y^*, Ax^* \rangle = v$도 보였다.

마지막 문장은 (b)가 $x^*$에 대한 조건과 $y^*$에 대한 조건으로 나뉘어 있기 때문이다.

**(4)의 증명.** (i) 게임의 (3)에 의해, 앞 조건은 $\langle y, Ax \rangle = M$이라는 말이고 뒤 조건은 $\langle y, Ax \rangle = L$이라는 말이다. 둘이 모두 성립하면 $M = L$이므로 (3)에 의해 안장점이다. 거꾸로 $(x, y)$가 안장점이면 (3)의 (c)에 의해 $M = L$이고 $L \le \langle y, Ax \rangle \le M$이므로 두 등식이 모두 성립한다. (ii) $x$와 $y$가 최적 전략이면 (3)에 의해 $(x, y)$는 안장점이고, 게임의 (3)과 이 항목의 (2)에 의해 $M = v$, $L = v$이다. (i)을 쓰면 된다.

**(5)의 증명.** 최소최대 정리의 (1)에 의해 공집합이 아니다. $\langle \mathbf{1}_n, x \rangle = 1$은 성분이 모두 $1$인 $1 \times n$ 행렬 $E$로 $Ex = \mathbf{1}_1$이라 쓸 수 있다. 다면체 항목의 (4)의 (ii)에 의해 $\{x : Ax \le v\mathbf{1}_m,\ x \ge 0\}$과 $\{x : Ex = \mathbf{1}_1\}$은 다면체이고, 열 쪽의 최적 전략 전체의 집합은 이 둘의 교집합이므로 (4)의 (i)에 의해 다면체이다. 다면체는 볼록이고 닫혀 있다(다면체 항목의 (5)). 이 집합은 콤팩트 부분집합 $\operatorname{Mix}_n$(게임의 (1)의 (ii))에 드는 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 집합의 닫힌 부분집합]]의 (2)에 의해 콤팩트 부분집합이다. 행 쪽은 $A^T y \ge v\mathbf{1}_n$을 $(-A^T)y \le -v\mathbf{1}_n$으로 적으면 같은 방법으로 된다.

**(6)의 증명.** 게임의 (2)와 [[transpose|전치행렬]]의 (2)에 의해 $(Ae_{k_0})_i = a_{i,k_0}$이고 $(A^T e_{i_0})_k = a_{i_0,k}$이다.

(i) $x^* = e_{k_0}$, $y^* = e_{i_0}$으로 두고 (3)의 (c)를 쓴다. $M$은 $k_0$번째 열의 가장 큰 성분, $L$은 $i_0$번째 행의 가장 작은 성분이고, $a_{i_0,k_0}$은 그 열과 그 행에 모두 있으므로 $L \le a_{i_0,k_0} \le M$이다. 따라서 $M = L$인 것은 정확히 $M = a_{i_0,k_0} = L$일 때, 곧 적힌 부등식이 모든 $i$, $k$에서 성립할 때이다. 이때 (3)에 의해 $v = \langle e_{i_0}, Ae_{k_0} \rangle = a_{i_0,k_0}$이다.

(ii) $i$번째 행의 가장 작은 성분은 $\min_{x} \langle e_i, Ax \rangle$이고(게임의 (3)의 (ii)), 정리의 (2)에 의해 $v$ 이하이다. 모든 $i$에서 그러하므로 $p \le v$이다. $k$번째 열의 가장 큰 성분은 $\max_{y} \langle y, Ae_k \rangle$이고 $v$ 이상이므로 $q \ge v$이다.

(iii) $(e_{k_0}, e_{i_0})$이 안장점이면 (i)에 의해 $a_{i_0,k_0}$은 $i_0$번째 행의 가장 작은 성분이므로 $a_{i_0,k_0} \le p$이고, $k_0$번째 열의 가장 큰 성분이므로 $q \le a_{i_0,k_0}$이다. (ii)와 함께 $p = q$이다. 거꾸로 $p = q$라 하자. 가장 작은 성분이 $p$인 행의 번호를 $i_0$, 가장 큰 성분이 $q$인 열의 번호를 $k_0$이라 하면, 모든 $i$, $k$에서 $a_{i,k_0} \le q$이고 $p \le a_{i_0,k}$이다. $i = i_0$, $k = k_0$을 넣으면 $a_{i_0,k_0} = p = q$이므로 (i)의 조건이 성립한다.

**(7)의 증명.** (i) $y' = y + y_i(e_j - e_i)$는 $i$번째 성분이 $0$, $j$번째 성분이 $y_j + y_i$이고 다른 성분은 $y$와 같다. 따라서 $y' \ge 0$이고 $\langle \mathbf{1}_m, y' \rangle = 1 + y_i(1 - 1) = 1$이다. $A^T e_i = r_i$, $A^T e_j = r_j$이므로
$$
A^T y' = A^T y + y_i(r_j - r_i)
$$
이고, $y_i \ge 0$, $r_j - r_i \ge 0$이므로 $A^T y' \ge A^T y \ge v\mathbf{1}_n$이다.

(ii) $i$번째 행을 뺀 행렬을 $A'$이라 하자. (i)에 의해 $y_i = 0$인 행 쪽의 최적 전략 $y$가 있다. $y$에서 $i$번째 성분을 지운 벡터를 $y' \in \mathbb{R}^{m-1}$이라 하면, $0$인 항을 지워도 합은 같으므로([[finite-sum-of-vectors|벡터의 유한 합]]의 (H6)) $y' \in \operatorname{Mix}_{m-1}$이고 $A'^T y' = A^T y \ge v\mathbf{1}_n$이다. $x$가 $A$의 게임의 열 쪽의 최적 전략이면 $A'x$의 성분은 $Ax$의 성분에서 하나를 지운 것이므로 $A'x \le v\mathbf{1}_{m-1}$이다. $A'$에 (1)을 쓰면 $A'$이 정하는 게임의 값은 $v$이다.

(iii) $y_i > 0$인 최적 전략 $y$가 있다고 하자. $r_j - r_i > 0$이므로 (i)의 식에서 $A^T y'$의 모든 성분은 $v$보다 크고, 따라서 그 가장 작은 성분도 $v$보다 크다. 이것은 $\min_{x} \langle y', Ax \rangle > v$라는 말이어서 정리의 (2)에 어긋난다.

**(8)의 증명.** (i) $B$의 게임의 값은 정리의 (4)에 의해 $\lambda v + \alpha$이다. 게임의 (5)에 의해 $Bx \le (\lambda v + \alpha)\mathbf{1}_m$은 $\lambda Ax \le \lambda v\mathbf{1}_m$과 같은 말이고, $\lambda > 0$이므로 $Ax \le v\mathbf{1}_m$과 같은 말이다. 행 쪽도 같다.

(ii) $-A^T$의 게임의 값은 정리의 (5)에 의해 $-v$이다. $x$가 그 게임의 행 쪽의 최적 전략이라는 것은 $(-A^T)^T x = -Ax \ge -v\mathbf{1}_m$, 곧 $Ax \le v\mathbf{1}_m$이라는 말이다. $y$가 열 쪽의 최적 전략이라는 것은 $-A^T y \le -v\mathbf{1}_n$, 곧 $A^T y \ge v\mathbf{1}_n$이라는 말이다.

(iii) 정리의 (5)에 의해 $v = 0$이므로 열 쪽의 최적 전략 전체의 집합은 적힌 집합이다. $A = -A^T$이므로 (ii)의 두 게임은 같은 게임이고, 행 쪽의 최적 전략 전체의 집합도 이것과 같다.
:::

## 예시와 반례

:::example[순수 안장점이 있는 게임]
$A = \begin{pmatrix} 4 & 2 & 5 \\ 1 & 0 & 6 \end{pmatrix}$에서 행마다 가장 작은 성분은 $2$, $0$이므로 $p = 2$이고, 열마다 가장 큰 성분은 $4$, $2$, $6$이므로 $q = 2$입니다. 따라서 $(1, 2)$ 성분 $2$의 자리에 순수 안장점 $(e_2, e_1)$이 있고 게임의 값은 $2$입니다. 행 쪽이 첫째 행을 쓰는 한 이득은 $2$ 이상이고, 열 쪽이 둘째 열을 쓰는 한 $2$ 이하입니다.
:::

:::example[지배되는 행을 지우기]
$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \\ -3 & 0 \end{pmatrix}$에서 셋째 행 $(-3, 0)$은 둘째 행 $(-2, 1)$보다 모든 성분이 작습니다. (7)의 (iii)에 의해 행 쪽의 최적 전략은 셋째 행을 쓰지 않고, (ii)에 의해 게임의 값은 $\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$이 정하는 게임의 값과 같습니다. 그 값은 $\frac{1}{7}$이고, $x = (\frac{2}{7}, \frac{5}{7})$, $y = (\frac{3}{7}, \frac{4}{7}, 0)$으로 (1)을 확인할 수 있습니다. $Ax = (\frac{1}{7}, \frac{1}{7}, -\frac{6}{7})$이고 $A^T y = (\frac{1}{7}, \frac{1}{7})$입니다.
:::

:::counterexample[이득이 $v$인 짝이 안장점이 아닌 경우]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$에서 $(2, 2)$ 성분 $0$은 둘째 행에서 가장 작고 둘째 열에서 가장 크므로 $v = 0$입니다. $x = e_1$, $y = e_1$도 이득이 $a_{1,1} = 0 = v$이고, $y_i > 0$인 자리에서 $(Ax)_i = v$, $x_k > 0$인 자리에서 $(A^T y)_k = v$입니다. 그러나 $Ax = (0, 1)$의 둘째 성분이 $0$보다 크므로 $x$는 최적 전략이 아니고 $(x, y)$는 안장점이 아닙니다. (4)의 (ii)를 거꾸로 읽을 수는 없습니다.
:::

## 확인 질문

:::check[(7)에서 $r_i \le r_j$이기만 하면 행 쪽의 모든 최적 전략에서 $y_i = 0$입니까?]
아닙니다. $A = \begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix}$에서 첫째 행은 둘째 행 이하이고, 첫째 열에서 이득이 늘 $0$이므로 게임의 값은 $0$입니다. $A^T e_1 = (0, 1) \ge 0$이므로 $e_1$도 행 쪽의 최적 전략입니다. (i)은 $y_i = 0$인 최적 전략이 있다는 것까지만 말합니다.
:::

:::check[$(x, y)$가 안장점이고 $x$가 순수 전략이면 순수 안장점이 있습니까?]
없을 수도 있습니다. $A = \begin{pmatrix} 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$에서 $x = e_1$이면 $Ax = (1, 1)$이고, $y = (\frac{1}{2}, \frac{1}{2})$이면 $A^T y = (1, 1, 1)$입니다. (1)에 의해 $v = 1$이고 (3)에 의해 $(x, y)$는 안장점입니다. 그러나 행마다 가장 작은 성분이 $0$이라 $p = 0$이고 $q = 1$이므로, (6)의 (iii)에 의해 순수 안장점은 없습니다. 열 쪽은 섞지 않아도 되지만 행 쪽은 섞어야 하는 게임입니다.
:::

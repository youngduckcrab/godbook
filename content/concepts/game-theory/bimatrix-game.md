---
title: 두 행렬로 적은 게임의 균형 판정
title_en: Equilibria of Bimatrix Games
aliases: [두 행렬 게임, 쌍행렬 게임, 최적 대응 조건, bimatrix game, best response condition]
kind: proposition
proof: full
field: game-theory
msc: ["91A05", "91A10"]
level: undergrad
summary: 두 행렬로 적은 두 사람 게임에서 혼합 내시 균형인지를 두 벡터의 가장 큰 성분의 자리로 판정한다. 사람 1의 행렬의 열마다, 사람 2의 행렬의 행마다 상수를 더하거나 행렬 전체에 양수를 곱해도 혼합 내시 균형이 같다는 것도 보인다.
requires: [strategic-form-game, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, entropy-of-a-finite-distribution, matrix-game, matrix, transpose, matrix-vector-product, standard-basis, maximum-of-finite-set, finite-set, order-properties-of-reals]
sources:
  - ref: von-stengel-two-player-equilibria
    loc: "2 Bimatrix games and the best response condition, 첫 문단, p.2, Proposition 1 과 그 증명, p.3, (4), p.4"
    checked: original
    note: "Proposition 1 과 (4)가 (1)이다. 출처는 최대가 되는 번호의 집합을 bestresp 로 적는다. 균형에서의 이득이 가장 큰 성분이라는 (2)도 Proposition 1 의 증명에 있다. p.2 는 선호가 양의 배수와 상수의 덧셈에 따라 달라지지 않으므로 두 행렬의 성분이 0 이상이라고 해도 된다고 적는다. (3)은 상수를 사람 1 쪽에서는 열마다, 사람 2 쪽에서는 행마다 따로 더하는 꼴로 넓힌 것이고 (4)는 출처의 0 이상을 양수로 적은 것이다. 출처는 사람 1 의 혼합 전략을 x, 사람 2 의 것을 y 로 쓴다. 이 항목은 사람 1 의 것이 y 이다."
  - ref: apt-strategic-games
    loc: "4 Mixed extension, p.13"
    checked: original
    note: "두 사람 게임에서 확률이 양수인 순수 전략의 이득을 같게 놓아 균형을 구하는 계산이 있다. 예시 '열마다 수를 빼서 표를 간단하게 만들기' 의 마지막 계산이 같은 방법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ [[matrix|행렬]], 그 $(i, k)$ 성분이 $a_{i,k}$, $b_{i,k}$라 하자. 행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 (4)의 것이다. 이 게임의 혼합 전략 프로필은 $y \in \operatorname{Mix}_m$, $x \in \operatorname{Mix}_n$인 $(y, x)$이고, 이득은 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 (7)에 의해 $u_1(y, x) = \langle y, Ax \rangle$, $u_2(y, x) = \langle y, Bx \rangle$이다. $\operatorname{Mix}_n$과 $\mathbf{1}_n$은 [[matrix-game|행렬 게임]]의 것이고, $\operatorname{supp}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것으로 $\operatorname{supp} x = \{k : x_k > 0\}$이며, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. $B^T$는 [[transpose|전치행렬]]이다.

**가장 큰 성분의 자리.** $p$, $q$가 자연수이고 $M$이 $p \times q$ 행렬, $z \in \operatorname{Mix}_q$일 때
$$
\begin{aligned}
&\operatorname{br}_M(z) = \{i \in \{1, \dots, p\} : \\
&\quad (Mz)_i = \max_{1 \le j \le p} (Mz)_j\}
\end{aligned}
$$
로 쓴다. 공집합이 아닌 유한집합에는 최댓값이 있으므로 $\operatorname{br}_M(z)$는 공집합이 아니다.

다음이 성립한다. $y \in \operatorname{Mix}_m$, $x \in \operatorname{Mix}_n$이다.

1. (판정) $(y, x)$가 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형인 것은 정확히
   $$
   \begin{aligned}
   \operatorname{supp} y &\subseteq \operatorname{br}_A(x), \\
   \operatorname{supp} x &\subseteq \operatorname{br}_{B^T}(y)
   \end{aligned}
   $$
   일 때이다.
2. (균형의 이득) $(y, x)$가 혼합 내시 균형인 것은 정확히
   $$
   \begin{aligned}
   u_1(y, x) &= \max_{1 \le i \le m} (Ax)_i, \\
   u_2(y, x) &= \max_{1 \le k \le n} (B^T y)_k
   \end{aligned}
   $$
   일 때이다.
3. (행렬 바꾸기) $\lambda > 0$, $\mu > 0$이 실수이고 $c \in \mathbb{R}^n$, $d \in \mathbb{R}^m$이라 하자. $(i, k)$ 성분이
   $$
   \begin{aligned}
   a_{i,k}' &= \lambda a_{i,k} + c_k, \\
   b_{i,k}' &= \mu b_{i,k} + d_i
   \end{aligned}
   $$
   인 행렬을 $A'$, $B'$이라 하면 $\operatorname{br}_{A'}(x) = \operatorname{br}_A(x)$이고 $\operatorname{br}_{B'^T}(y) = \operatorname{br}_{B^T}(y)$이다. 따라서 행렬 $A'$, $B'$으로 적은 게임과 행렬 $A$, $B$로 적은 게임은 혼합 내시 균형이 같다. $(y, x)$에서의 이득은 $\lambda u_1(y, x) + \langle c, x \rangle$와 $\mu u_2(y, x) + \langle d, y \rangle$로 바뀐다.
4. (양수인 성분) 성분이 모두 양수인 $m \times n$ 행렬 $A'$, $B'$이 있어, 행렬 $A'$, $B'$으로 적은 게임과 행렬 $A$, $B$로 적은 게임은 혼합 내시 균형이 같다.
5. (자리 바꾸기) $(y, x)$가 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형인 것은 정확히 $(x, y)$가 행렬 $B^T$, $A^T$로 적은 게임의 혼합 내시 균형일 때이다.
6. (순수 내시 균형) $i_0 \in \{1, \dots, m\}$, $k_0 \in \{1, \dots, n\}$이라 하자. $(e_{i_0}, e_{k_0})$이 혼합 내시 균형인 것과 $(i_0, k_0)$이 순수 내시 균형인 것은 같은 말이고, 이것은 정확히 $a_{i_0,k_0}$이 $A$의 $k_0$번째 열의 가장 큰 성분이고 $b_{i_0,k_0}$이 $B$의 $i_0$번째 행의 가장 큰 성분일 때이다.
:::

:::english
Let $m$ and $n$ be natural numbers and let $A$, $B$ be $m \times n$ matrices with $(i, k)$ entries $a_{i,k}$, $b_{i,k}$. The game written with the matrices $A$, $B$ is that of (4) of the entry on strategic form games. A mixed strategy profile of this game is a pair $(y, x)$ with $y \in \operatorname{Mix}_m$ and $x \in \operatorname{Mix}_n$, and by (7) of the entry on the mixed extension the payoffs are $u_1(y, x) = \langle y, Ax \rangle$ and $u_2(y, x) = \langle y, Bx \rangle$. $\operatorname{Mix}_n$ and $\mathbf{1}_n$ are those of the entry on matrix games, $\operatorname{supp}$ is that of the entry on the entropy of a finite distribution, so that $\operatorname{supp} x = \{k : x_k > 0\}$, and mixed Nash equilibria are those of the entry on mixed Nash equilibria. $B^T$ is the transpose.

**Positions of the largest entries.** For natural numbers $p$, $q$, a $p \times q$ matrix $M$ and $z \in \operatorname{Mix}_q$ we write
$$
\begin{aligned}
&\operatorname{br}_M(z) = \{i \in \{1, \dots, p\} : \\
&\quad (Mz)_i = \max_{1 \le j \le p} (Mz)_j\}.
\end{aligned}
$$
A nonempty finite set of real numbers has a maximum, so $\operatorname{br}_M(z)$ is not empty.

The following hold. Here $y \in \operatorname{Mix}_m$ and $x \in \operatorname{Mix}_n$.

1. (Criterion) $(y, x)$ is a mixed Nash equilibrium of the game written with the matrices $A$, $B$ exactly when
   $$
   \begin{aligned}
   \operatorname{supp} y &\subseteq \operatorname{br}_A(x), \\
   \operatorname{supp} x &\subseteq \operatorname{br}_{B^T}(y).
   \end{aligned}
   $$
2. (Payoffs at equilibrium) $(y, x)$ is a mixed Nash equilibrium exactly when
   $$
   \begin{aligned}
   u_1(y, x) &= \max_{1 \le i \le m} (Ax)_i, \\
   u_2(y, x) &= \max_{1 \le k \le n} (B^T y)_k.
   \end{aligned}
   $$
3. (Changing the matrices) Let $\lambda > 0$, $\mu > 0$ be real numbers and let $c \in \mathbb{R}^n$, $d \in \mathbb{R}^m$. If $A'$, $B'$ are the matrices with $(i, k)$ entries
   $$
   \begin{aligned}
   a_{i,k}' &= \lambda a_{i,k} + c_k, \\
   b_{i,k}' &= \mu b_{i,k} + d_i,
   \end{aligned}
   $$
   then $\operatorname{br}_{A'}(x) = \operatorname{br}_A(x)$ and $\operatorname{br}_{B'^T}(y) = \operatorname{br}_{B^T}(y)$. Hence the game written with $A'$, $B'$ and the game written with $A$, $B$ have the same mixed Nash equilibria. The payoffs at $(y, x)$ change to $\lambda u_1(y, x) + \langle c, x \rangle$ and $\mu u_2(y, x) + \langle d, y \rangle$.
4. (Positive entries) There are $m \times n$ matrices $A'$, $B'$ with all entries positive such that the game written with $A'$, $B'$ and the game written with $A$, $B$ have the same mixed Nash equilibria.
5. (Exchanging the players) $(y, x)$ is a mixed Nash equilibrium of the game written with $A$, $B$ exactly when $(x, y)$ is a mixed Nash equilibrium of the game written with $B^T$, $A^T$.
6. (Pure Nash equilibria) Let $i_0 \in \{1, \dots, m\}$ and $k_0 \in \{1, \dots, n\}$. That $(e_{i_0}, e_{k_0})$ is a mixed Nash equilibrium and that $(i_0, k_0)$ is a pure Nash equilibrium mean the same, and this holds exactly when $a_{i_0,k_0}$ is the largest entry of the $k_0$th column of $A$ and $b_{i_0,k_0}$ is the largest entry of the $i_0$th row of $B$.
:::

## 직관

상대의 확률 $x$를 알면 사람 $1$에게 필요한 것은 벡터 $Ax$ 하나입니다. $Ax$의 $i$번째 성분이 행 $i$를 골랐을 때의 이득이기 때문입니다. 그 가운데 가장 큰 성분의 자리에만 확률을 두면 최적 대응이고, 다른 자리에 조금이라도 확률을 두면 최적 대응이 아닙니다. 사람 $2$에게는 $B^T y$가 같은 일을 합니다. 그래서 (1)은 두 벡터를 계산하고 가장 큰 성분의 자리를 찾는 일로 균형의 판정을 바꿉니다.

(3)은 이 판정이 무엇에 기대지 않는지를 말합니다. 사람 $1$이 비교하는 것은 같은 열에 놓인 수들입니다. 상대가 $k$를 골랐을 때 사람 $1$이 무엇을 하든 똑같이 $c_k$를 더 받는다면, 어느 행이 나은지는 달라지지 않습니다. 사람 $2$는 같은 행에 놓인 수들을 비교하므로 행마다 상수를 더해도 됩니다. 이것을 쓰면 표에 $0$을 많이 만들어 계산을 줄일 수 있습니다.

더하는 방향은 바꿀 수 없습니다. 사람 $1$의 행렬에서 한 행 전체에 상수를 더하면 그 행이 다른 행보다 나아지므로 균형이 달라질 수 있습니다.

## 증명

:::idea
혼합 확장의 이득을 행렬로 적은 식을 혼합 내시 균형의 판정에 넣는다. (3)은 $A'x$와 $Ax$가 양의 배수와 모든 성분에 같은 상수를 더한 만큼만 다르다는 계산이다.
:::

:::hint
$x$의 성분의 합이 $1$이라는 것을 써서 $(A'x)_i$를 $(Ax)_i$로 적어 보세요.
:::

:::proof
**(1), (2).** 혼합 확장의 (7)에 의해 $u_1(e_i, x) = (Ax)_i$이고 $u_2(y, e_k) = (B^T y)_k$이다. 따라서 혼합 내시 균형과 그 판정에서 $M_1$로 적은 수는 $\max\{(Ax)_1, \dots, (Ax)_m\}$이고 $M_2$로 적은 수는 $\max\{(B^T y)_1, \dots, (B^T y)_n\}$이다. 그 항목의 (2)에서 (a)와 (c)가 같은 말이라는 것이 (1)이고, (a)와 (d)가 같은 말이라는 것이 (2)이다.

**(3).** $x_1 + \cdots + x_n = 1$이고 $\langle c, x \rangle = \sum_{k=1}^{n} c_k x_k$이므로 모든 $i$에서
$$
\begin{aligned}
(A'x)_i &= \sum_{k=1}^{n} (\lambda a_{i,k} + c_k) x_k \\
&= \lambda (Ax)_i + \langle c, x \rangle
\end{aligned}
$$
이다. $\lambda > 0$이므로 $(Ax)_j \le (Ax)_i$인 것은 정확히 $(A'x)_j \le (A'x)_i$일 때이다. 그래서 $\operatorname{br}_{A'}(x) = \operatorname{br}_A(x)$이다. $y$의 성분의 합이 $1$이라는 것을 쓰면 모든 $k$에서
$$
\begin{aligned}
(B'^T y)_k &= \sum_{i=1}^{m} (\mu b_{i,k} + d_i) y_i \\
&= \mu (B^T y)_k + \langle d, y \rangle
\end{aligned}
$$
이고, $\mu > 0$이므로 $\operatorname{br}_{B'^T}(y) = \operatorname{br}_{B^T}(y)$이다. (1)에 의해 두 게임의 혼합 내시 균형이 같다. 첫 식에 $y_i$를 곱해 $i$에 대해 더하면 $\langle y, A'x \rangle = \lambda \langle y, Ax \rangle + \langle c, x \rangle$이고, 둘째 식에 $x_k$를 곱해 $k$에 대해 더하면 행렬 게임의 (2)에 의해 $\langle y, B'x \rangle = \mu \langle y, Bx \rangle + \langle d, y \rangle$이다.

**(4).** (3)에서 $\lambda = \mu = 1$로 두고, $c_k$를 $1$에서 $A$의 $k$번째 열의 가장 작은 성분을 뺀 수, $d_i$를 $1$에서 $B$의 $i$번째 행의 가장 작은 성분을 뺀 수로 둔다. 그러면 $a_{i,k}' \ge 1$이고 $b_{i,k}' \ge 1$이다.

**(5).** $B^T$, $A^T$는 $n \times m$ 행렬이고 $(A^T)^T = A$이다. (1)에 의해 $(x, y)$가 행렬 $B^T$, $A^T$로 적은 게임의 혼합 내시 균형인 것은 정확히 $\operatorname{supp} x \subseteq \operatorname{br}_{B^T}(y)$이고 $\operatorname{supp} y \subseteq \operatorname{br}_A(x)$일 때이다. 이것은 (1)의 조건과 같다.

**(6).** 앞의 두 조건이 같은 말이라는 것은 혼합 내시 균형과 그 판정의 (4)이다. $y = e_{i_0}$, $x = e_{k_0}$으로 두면 $\operatorname{supp} y = \{i_0\}$, $\operatorname{supp} x = \{k_0\}$이고, $Ax$는 $A$의 $k_0$번째 열, $B^T y$는 $B$의 $i_0$번째 행이다. 그래서 (1)의 조건이 적힌 조건이다.
:::

## 예시와 반례

:::example[열마다 수를 빼서 표를 간단하게 만들기]
$$
A = \begin{pmatrix} 7 & -2 \\ 5 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 4 & 1 \\ -2 & 0 \end{pmatrix}
$$
으로 적은 게임을 봅시다. $A$의 첫째 열에서 $5$를, 둘째 열에서 $-2$를 빼고, $B$의 첫째 행에서 $1$을, 둘째 행에서 $-2$를 빼면
$$
A' = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}, \quad
B' = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}
$$
입니다. (3)에 의해 두 게임의 혼합 내시 균형은 같습니다. (6)에 의해 $(e_1, e_1)$과 $(e_2, e_2)$가 혼합 내시 균형입니다. 또 $x = \bigl(\frac{3}{5}, \frac{2}{5}\bigr)$, $y = \bigl(\frac{2}{5}, \frac{3}{5}\bigr)$이면 $A'x = \bigl(\frac{6}{5}, \frac{6}{5}\bigr)$, $B'^T y = \bigl(\frac{6}{5}, \frac{6}{5}\bigr)$이므로 $\operatorname{br}_{A'}(x) = \operatorname{br}_{B'^T}(y) = \{1, 2\}$이고, (1)에 의해 $(y, x)$도 혼합 내시 균형입니다. 처음 게임에서의 이득은 $Ax = \bigl(\frac{17}{5}, \frac{17}{5}\bigr)$과 $B^T y = \bigl(\frac{2}{5}, \frac{2}{5}\bigr)$에서 읽어 $\frac{17}{5}$과 $\frac{2}{5}$입니다.
:::

:::example[사람 1의 전략이 하나인 게임]
$m = 1$이면 $\operatorname{Mix}_1 = \{e_1\}$이고 $\operatorname{br}_A(x) = \{1\}$이므로 (1)의 첫째 조건은 언제나 성립합니다. $B^T e_1$은 $B$의 하나뿐인 행입니다. 그래서 $(e_1, x)$가 혼합 내시 균형인 것은 정확히 $x$가 그 행의 가장 큰 성분의 자리에만 확률을 둘 때입니다. $B$의 행이 $(2, 5, 5)$이면 $0 \le t \le 1$인 $t$마다 $x = (0, t, 1 - t)$가 균형을 줍니다.
:::

:::counterexample[사람 1의 행렬의 한 행에 상수를 더해 균형이 달라지는 게임]
(3)에서 사람 $1$의 행렬에는 열마다 상수를 더합니다. $A = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$으로 적은 게임의 혼합 내시 균형은 $(e_2, e_1)$ 하나입니다. $A$의 첫째 행에 $2$를 더하면 $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$이 되고, 하나뿐인 혼합 내시 균형은 $(e_1, e_1)$입니다.
:::

:::counterexample[한 열에만 양수를 곱해 균형이 달라지는 게임]
(3)의 $\lambda$는 행렬 전체에 곱하는 수입니다. 첫째 예시의 $A'$, $B'$에서 $A'$의 첫째 열에만 $3$을 곱하면 $\begin{pmatrix} 6 & 0 \\ 0 & 3 \end{pmatrix}$이 됩니다. $x = \bigl(\frac{3}{5}, \frac{2}{5}\bigr)$에서 이 행렬이 주는 벡터는 $\bigl(\frac{18}{5}, \frac{6}{5}\bigr)$이어서 둘째 자리는 가장 큰 성분의 자리가 아닙니다. 그래서 $y = \bigl(\frac{2}{5}, \frac{3}{5}\bigr)$과 이 $x$의 짝은 새 게임의 혼합 내시 균형이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $\lambda = 0$이어도 됩니까?]
되지 않습니다. $\lambda = 0$이면 $A'$의 한 열의 성분이 모두 같으므로 모든 $x$에서 $\operatorname{br}_{A'}(x) = \{1, \dots, m\}$입니다. 예컨대 위의 $A = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$에서 $\lambda = 0$, $c = 0$으로 바꾸면 $(e_2, e_1)$뿐 아니라 모든 $(y, e_1)$이 혼합 내시 균형이 됩니다.
:::

:::check[(3)에서 두 게임의 이득의 크고 작음도 같습니까? 곧 두 균형 가운데 사람 $1$의 이득이 더 큰 쪽이 두 게임에서 같습니까?]
아닐 수 있습니다. 이득은 $\lambda u_1(y, x) + \langle c, x \rangle$로 바뀌는데 $\langle c, x \rangle$는 균형마다 다를 수 있습니다. 첫째 예시에서 사람 $1$의 이득은 처음 게임의 $(1, 1)$과 $(2, 2)$에서 $7$과 $1$이지만, 바꾼 게임에서는 $2$와 $3$입니다. 균형의 집합은 같아도 균형끼리 이득을 견주는 일은 (3)으로 옮길 수 없습니다.
:::

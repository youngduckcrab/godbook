---
title: 행렬 게임의 예
title_en: Examples of Matrix Games
aliases: [가위바위보, 2행 2열 게임, 대각행렬의 게임, examples of matrix games, rock paper scissors, two by two games]
kind: proposition
field: optimization
msc: ["91A05"]
level: undergrad
summary: 다섯 가지 행렬 게임의 값과 최적 전략을 모두 구한다. 순수 안장점이 없는 2행 2열 게임의 일반 공식, 대각성분이 양수인 대각행렬의 게임, 가위바위보, 행이 하나이거나 이득이 모두 같은 게임, 한쪽의 최적 전략이 끝없이 많은 게임을 다룬다.
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, matrix-game, minimax-theorem-for-matrix-games, optimal-strategies-and-saddle-points]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5 The theorems of Stiemke and Loomis, p.13"
    checked: original
    note: "(5)의 행렬이 여기 있다. 출처는 왼쪽 열이 순수한 min-max strategy 이고 두 사람이 고르게 섞는 것도 최적이라고 말한다. (5)는 최적 전략을 모두 구한 것이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "6 The minimax theorem and LP duality, Theorem 5 의 증명, p.13"
    checked: original
    note: "(3)과 예시 '바위로 이기면 두 배를 받는 가위바위보' 는 A = −Aᵀ 인 게임이고, 이런 게임을 출처는 symmetric 이라 부르며 값이 0 이라고 말한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
이득행렬, 혼합 전략의 집합 $\operatorname{Mix}_n$과 $\mathbf{1}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 게임의 값 $v$는 [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]], 최적 전략과 순수 안장점은 [[optimal-strategies-and-saddle-points|최적 전략과 안장점]]의 것이다. 열 쪽의 최적 전략을 $x$, 행 쪽의 최적 전략을 $y$로 쓴다.

1. (행과 열이 둘씩인 게임) $a$, $b$, $c$, $d$가 실수이고 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하자.
   - (i) $A$의 게임에 순수 안장점이 없는 것은 정확히 $\min\{a, d\} > \max\{b, c\}$이거나 $\min\{b, c\} > \max\{a, d\}$일 때이다.
   - (ii) 순수 안장점이 없으면 $\delta = a + d - b - c$는 $0$이 아니고, 게임의 값은
     $$
     v = \frac{ad - bc}{\delta}
     $$
     이며, 최적 전략은 두 쪽 모두 하나뿐이다. 그것은
     $$
     \begin{aligned}
     x &= \Bigl(\frac{d - b}{\delta}, \frac{a - c}{\delta}\Bigr), \\
     y &= \Bigl(\frac{d - c}{\delta}, \frac{a - b}{\delta}\Bigr)
     \end{aligned}
     $$
     이고, 네 성분은 모두 양수이다.
2. (대각행렬의 게임) $n$이 자연수이고 $d_1, \dots, d_n$이 양수이며, $A$가 $(k, k)$ 성분이 $d_k$이고 다른 성분이 모두 $0$인 $n \times n$ 행렬이라 하자. 게임의 값은
   $$
   v = \frac{1}{\frac{1}{d_1} + \cdots + \frac{1}{d_n}}
   $$
   이고, 최적 전략은 두 쪽 모두 $k$번째 성분이 $\frac{v}{d_k}$인 벡터 하나뿐이다. 특히 $A = I_n$이면 $v = \frac{1}{n}$이고 최적 전략은 $\frac{1}{n}\mathbf{1}_n$이다.
3. (가위바위보) 행과 열을 바위, 가위, 보의 차례로 놓고, 행 쪽이 이기면 $1$, 비기면 $0$, 지면 $-1$을 이득으로 하면
   $$
   A = \begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}
   $$
   이다. 게임의 값은 $0$이고, 최적 전략은 두 쪽 모두 $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$ 하나뿐이다.
4. (행이 하나인 게임과 상수 행렬)
   - (i) $A$가 $1 \times n$ 행렬이면 $v = \min\{a_{1,1}, \dots, a_{1,n}\}$이고, $x \in \operatorname{Mix}_n$이 열 쪽의 최적 전략인 것은 정확히 $a_{1,k} > v$인 모든 $k$에서 $x_k = 0$일 때이다.
   - (ii) $A$의 모든 성분이 실수 $c$이면 $v = c$이고, 두 쪽의 모든 혼합 전략이 최적 전략이다.
5. (한쪽의 최적 전략이 여럿인 게임) $A = \begin{pmatrix} 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$이면 $v = 1$이다. 행 쪽의 최적 전략은 $(\frac{1}{2}, \frac{1}{2})$ 하나뿐이고, 열 쪽의 최적 전략은 $0 \le t \le 1$인 실수 $t$에 대한
   $$
   \Bigl(t, \frac{1 - t}{2}, \frac{1 - t}{2}\Bigr)
   $$
   전체이다.
:::

:::english
Payoff matrices, the set $\operatorname{Mix}_n$ of mixed strategies and $\mathbf{1}_n$ are those of the entry on matrix games and mixed strategies, the value $v$ of a game is that of the minimax theorem for matrix games, and optimal strategies and pure saddle points are those of the entry on them. An optimal strategy of the column player is written $x$ and one of the row player $y$.

1. (Games with two rows and two columns) Let $a$, $b$, $c$, $d$ be real numbers and let $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.
   - (i) The game of $A$ has no pure saddle point exactly when $\min\{a, d\} > \max\{b, c\}$ or $\min\{b, c\} > \max\{a, d\}$.
   - (ii) If there is no pure saddle point, then $\delta = a + d - b - c$ is not $0$, the value of the game is
     $$
     v = \frac{ad - bc}{\delta},
     $$
     and each player has exactly one optimal strategy. These are
     $$
     \begin{aligned}
     x &= \Bigl(\frac{d - b}{\delta}, \frac{a - c}{\delta}\Bigr), \\
     y &= \Bigl(\frac{d - c}{\delta}, \frac{a - b}{\delta}\Bigr),
     \end{aligned}
     $$
     and all four components are positive.
2. (Games of diagonal matrices) Let $n$ be a natural number, let $d_1, \dots, d_n$ be positive, and let $A$ be the $n \times n$ matrix whose $(k, k)$ entry is $d_k$ and whose other entries are all $0$. The value of the game is
   $$
   v = \frac{1}{\frac{1}{d_1} + \cdots + \frac{1}{d_n}},
   $$
   and for each player the only optimal strategy is the vector whose $k$-th component is $\frac{v}{d_k}$. In particular, if $A = I_n$, then $v = \frac{1}{n}$ and the optimal strategy is $\frac{1}{n}\mathbf{1}_n$.
3. (Rock paper scissors) Arrange the rows and the columns in the order rock, scissors, paper, and let the payoff be $1$ if the row player wins, $0$ for a draw, and $-1$ if the row player loses. Then
   $$
   A = \begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}.
   $$
   The value of the game is $0$, and for each player the only optimal strategy is $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$.
4. (Games with one row, and constant matrices)
   - (i) If $A$ is a $1 \times n$ matrix, then $v = \min\{a_{1,1}, \dots, a_{1,n}\}$, and $x \in \operatorname{Mix}_n$ is an optimal strategy of the column player exactly when $x_k = 0$ for every $k$ with $a_{1,k} > v$.
   - (ii) If every entry of $A$ is the real number $c$, then $v = c$, and every mixed strategy of each player is optimal.
5. (A game in which one player has many optimal strategies) If $A = \begin{pmatrix} 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$, then $v = 1$. The only optimal strategy of the row player is $(\frac{1}{2}, \frac{1}{2})$, and the optimal strategies of the column player are exactly the vectors
   $$
   \Bigl(t, \frac{1 - t}{2}, \frac{1 - t}{2}\Bigr)
   $$
   for real numbers $t$ with $0 \le t \le 1$.
:::

## 직관

게임을 푸는 차례는 늘 비슷합니다. 먼저 순수 안장점이 있는지 봅니다. 없으면 상대의 어느 순수 전략에 대해서도 이득이 같아지는 전략을 찾아봅니다. 그런 전략이 두 쪽에 있고 두 이득이 같으면, 최적 전략의 확인하는 방법에 의해 끝입니다.

(1)의 공식은 이 방법을 그대로 계산한 것입니다. $y = (y_1, y_2)$가 두 열에 대해 같은 이득을 주려면 $y_1 a + y_2 c = y_1 b + y_2 d$, 곧 $y_1(a - b) = y_2(d - c)$여야 합니다. 그래서 $y_1$과 $y_2$의 비가 $d - c$와 $a - b$의 비입니다. 첫째 행을 쓸 확률이 첫째 행이 아니라 둘째 행의 두 수의 차이에 비례합니다.

(2)는 숨바꼭질로 읽을 수 있습니다. 열 쪽이 $n$개의 자리 가운데 하나에 숨고 행 쪽이 한 자리를 뒤져서, $k$번째 자리에서 찾으면 $d_k$를 받습니다. 숨는 쪽은 찾으면 크게 잃는 자리에 드물게 숨습니다. 찾는 쪽도 그런 자리를 드물게 뒤지는 것이 최적입니다. 숨는 쪽이 어디에 숨든 같은 이득을 얻도록 맞춘 결과입니다.

## 증명

:::idea
전략의 짝을 적고 $Ax \le v\mathbf{1}_m$, $A^T y \ge v\mathbf{1}_n$을 확인하면 게임의 값과 최적 전략이 나온다. 하나뿐이라는 것은 최적 전략의 부등식들을 더해 등호가 되어야 함을 보이거나, 상대의 최적 전략의 성분이 모두 양수라는 것에서 얻는다.
:::

:::hint
(3)에서 $A = -A^T$입니다. 최적 전략은 $Ax \le 0$인 혼합 전략 $x$이고, 이 조건은 세 부등식입니다. 세 부등식을 이어 보세요.
:::

:::proof
아래에서 안장점의 (n)은 최적 전략과 안장점 항목의 진술 (n)을 뜻한다.

**(1)의 증명.** (i) 첫째 조건이 성립하면 $a$와 $d$는 자기 행에서 가장 작지 않고, $b$와 $c$는 자기 열에서 가장 크지 않으므로 안장점의 (6)의 (i)에 의해 순수 안장점이 없다. 둘째 조건이 성립하면 $b$와 $c$가 자기 행에서 가장 작지 않고 $a$와 $d$가 자기 열에서 가장 크지 않으므로 역시 없다.

거꾸로 순수 안장점이 없다고 하자. 네 성분 가운데 어느 것도 자기 행에서 가장 작으면서(같은 것이 있어도 된다) 자기 열에서 가장 클 수 없다. 먼저 $a \ne b$이다. $a = b$라면 $a$와 $b$가 모두 첫째 행의 가장 작은 성분이므로 자기 열에서 가장 클 수 없어 $c > a$, $d > b$이다. 그러면 $c$와 $d$는 자기 열에서 가장 크고, 둘 가운데 크지 않은 것은 둘째 행의 가장 작은 성분이므로 순수 안장점이 되어 모순이다.

$a > b$이면 $b$가 첫째 행에서 가장 작으므로 둘째 열에서 가장 클 수 없어 $d > b$이다. 그러면 $d$는 둘째 열에서 가장 크므로 둘째 행에서 가장 작을 수 없어 $c < d$이다. 그러면 $c$는 둘째 행에서 가장 작으므로 첫째 열에서 가장 클 수 없어 $a > c$이다. 따라서 $a$와 $d$는 모두 $b$와 $c$보다 크다. 곧 첫째 조건이다.

$a < b$이면 같은 논법으로 $a$가 첫째 행에서 가장 작으므로 $c > a$, $c$가 첫째 열에서 가장 크므로 $d < c$, $d$가 둘째 행에서 가장 작으므로 $b > d$이다. 곧 둘째 조건이다.

(ii) 첫째 조건이면 $a - b$, $a - c$, $d - b$, $d - c$가 모두 양수이고 $\delta = (a - b) + (d - c) > 0$이다. 둘째 조건이면 이 넷과 $\delta$가 모두 음수이다. 어느 쪽이든 $\delta \ne 0$이고 $x$, $y$의 네 성분은 양수이다. 성분의 합은 $\frac{(d - b) + (a - c)}{\delta} = 1$, $\frac{(d - c) + (a - b)}{\delta} = 1$이므로 $x$와 $y$는 혼합 전략이다.
$$
\begin{aligned}
a(d - b) + b(a - c) &= ad - bc, \\
c(d - b) + d(a - c) &= ad - bc, \\
a(d - c) + c(a - b) &= ad - bc, \\
b(d - c) + d(a - b) &= ad - bc
\end{aligned}
$$
이므로 $u = \frac{ad - bc}{\delta}$로 두면 $Ax = u\mathbf{1}_2$, $A^T y = u\mathbf{1}_2$이다. 안장점의 (1)에 의해 $v = u$이고 $x$, $y$는 최적 전략이다.

$y'$이 행 쪽의 아무 최적 전략이라 하자. $x$의 두 성분이 양수이므로 안장점의 (4)의 (ii)에 의해 $(A^T y')_1 = (A^T y')_2 = v$이고, 따라서 $y'_1(a - b) = y'_2(d - c)$이다. $y'_2 = 1 - y'_1$을 넣으면 $y'_1\delta = d - c$이므로 $y' = y$이다. $x'$이 열 쪽의 아무 최적 전략이면 $y$의 두 성분이 양수이므로 $(Ax')_1 = (Ax')_2$, 곧 $x'_1(a - c) = x'_2(d - b)$이고 같은 방법으로 $x' = x$이다.

**(2)의 증명.** $s = \frac{1}{d_1} + \cdots + \frac{1}{d_n}$은 양수이다. $u = \frac{1}{s}$로 두고 $k$번째 성분이 $\frac{u}{d_k}$인 벡터를 $z$라 하면 $z > 0$이고 성분의 합은 $us = 1$이므로 $z \in \operatorname{Mix}_n$이다. $A^T = A$이고 $(Az)_k = d_k z_k = u$이므로 $Az = A^T z = u\mathbf{1}_n$이다. 안장점의 (1)에 의해 $v = u$이고 $z$는 두 쪽 모두의 최적 전략이다. $x$가 열 쪽의 최적 전략이면 모든 $k$에서 $d_k x_k \le v$, 곧 $x_k \le z_k$이다. $x$와 $z$의 성분의 합이 모두 $1$이므로 $z - x \ge 0$의 성분의 합은 $0$이고, 따라서 $x = z$이다. $y$가 행 쪽의 최적 전략이면 $d_k y_k \ge v$, 곧 $y_k \ge z_k$이고 같은 까닭으로 $y = z$이다. $A = I_n$이면 $d_k = 1$이고 $s = n$이다.

**(3)의 증명.** $A = -A^T$이므로 최소최대 정리의 (5)에 의해 $v = 0$이고, 안장점의 (8)의 (iii)에 의해 두 쪽의 최적 전략은 $Ax \le 0$인 $x \in \operatorname{Mix}_3$이다. 이 조건은 $x_2 \le x_3$, $x_3 \le x_1$, $x_1 \le x_2$이다. 이어 쓰면 $x_2 \le x_3 \le x_1 \le x_2$이므로 세 성분이 같고, 합이 $1$이므로 $x = (\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$이다. 거꾸로 이 $x$는 $Ax = 0$을 만족한다.

**(4)의 증명.** (i) 행 쪽의 혼합 전략은 $e_1$ 하나이고 $(A^T e_1)_k = a_{1,k}$이다. 최소최대 정리의 (2)에 의해 $v$는 $\langle e_1, Ax \rangle$의 최솟값이므로 행렬 게임 항목의 (3)의 (ii)에 의해 $v = \min\{a_{1,1}, \dots, a_{1,n}\}$이다. $x$가 최적 전략인 것은 $\langle e_1, Ax \rangle = (Ax)_1 \le v$일 때, 곧 최솟값 $v$가 될 때이고, 같은 진술의 등호 조건이 적힌 조건이다. (ii) 모든 $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$에서 $Ax = c\mathbf{1}_m$, $A^T y = c\mathbf{1}_n$이므로(영행렬에 행렬 게임 항목의 (5)를 쓴다) 안장점의 (1)을 쓰면 된다.

**(5)의 증명.** $x = e_1$에서 $Ax = \mathbf{1}_2$이고 $y = (\frac{1}{2}, \frac{1}{2})$에서 $A^T y = \mathbf{1}_3$이므로 안장점의 (1)에 의해 $v = 1$이다. $y$가 행 쪽의 최적 전략이면 둘째와 셋째 열에서 $2y_1 \ge 1$, $2y_2 \ge 1$이고 $y_1 + y_2 = 1$이므로 $y_1 = y_2 = \frac{1}{2}$이다. $x$가 열 쪽의 최적 전략이면 $x_1 + 2x_2 \le 1$, $x_1 + 2x_3 \le 1$이다. 두 왼쪽의 합은 $2(x_1 + x_2 + x_3) = 2$이므로 둘 다 등호이고, $x_1 = t$로 쓰면 $x_2 = x_3 = \frac{1 - t}{2}$이며 $x \in \operatorname{Mix}_3$이므로 $0 \le t \le 1$이다. 거꾸로 이런 $x$는 $\operatorname{Mix}_3$의 원소이고 $Ax = \mathbf{1}_2$이다.
:::

## 예시와 반례

:::example[(1)의 공식으로 계산하기]
$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$에서는 $\min\{3, 1\} = 1 > -1 = \max\{-1, -2\}$이므로 순수 안장점이 없습니다. $\delta = 3 + 1 + 1 + 2 = 7$이고 $ad - bc = 3 - 2 = 1$이므로 $v = \frac{1}{7}$, $x = (\frac{2}{7}, \frac{5}{7})$, $y = (\frac{3}{7}, \frac{4}{7})$입니다.
:::

:::example[바위로 이기면 두 배를 받는 가위바위보]
(3)에서 바위로 이긴 사람이 상대에게서 $2$를 받도록 규칙을 바꾸면
$$
A = \begin{pmatrix} 0 & 2 & -1 \\ -2 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}
$$
입니다. 여전히 $A = -A^T$이므로 게임의 값은 $0$입니다. $Ax \le 0$은 $2x_2 \le x_3$, $x_3 \le 2x_1$, $x_1 \le x_2$이고, 이어 쓰면 $2x_2 \le x_3 \le 2x_1 \le 2x_2$이므로 최적 전략은 $(\frac{1}{4}, \frac{1}{4}, \frac{1}{2})$ 하나입니다. 바위의 상금이 커졌는데 늘어난 것은 바위가 아니라 바위를 이기는 보입니다.
:::

:::counterexample[순수 안장점이 있는 행렬에 (1)의 공식을 쓸 때]
$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$에서 $(1, 1)$ 성분 $1$은 첫째 행에서 가장 작고 첫째 열에서 가장 크므로 게임의 값은 $1$입니다. 공식에 그대로 넣으면 $\delta = 1 + 3 - 2 - 0 = 2$이고 $\frac{ad - bc}{\delta} = \frac{3}{2}$이 되어 틀립니다. 이때 $\frac{a - b}{\delta} = -\frac{1}{2}$이라 공식이 주는 $y$가 혼합 전략이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $d_1$ 하나만 $0$으로 바꾸고 다른 $d_k$는 양수로 두면 게임의 값은 얼마입니까?]
$0$입니다. 열 쪽이 $e_1$을 쓰면 $Ae_1 = 0$이고, 모든 $y \in \operatorname{Mix}_n$에서 $A^T y \ge 0$이므로 안장점의 (1)을 $u = 0$에 쓸 수 있습니다. 행 쪽은 어떤 혼합 전략을 써도 최적입니다. 숨는 쪽은 찾아도 잃는 것이 없는 자리에 숨으면 됩니다.
:::

:::check[두 쪽의 최적 전략이 하나뿐인데 순수 전략일 수 있습니까?]
있습니다. $A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$에서 $v = 1$입니다. 열 쪽의 조건 $x_1 + 2x_2 \le 1$과 $x_1 + x_2 = 1$에서 $x_2 = 0$이므로 $x = e_1$뿐이고, 행 쪽의 조건 $y_1 \ge 1$에서 $y = e_1$뿐입니다.
:::

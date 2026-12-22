---
title: 행렬 게임과 혼합 전략
title_en: Matrix Games and Mixed Strategies
aliases: [행렬 게임, 혼합 전략, 순수 전략, 이득행렬, 두 사람 영합 게임, matrix game, zero-sum game, mixed strategy, pure strategy, payoff]
kind: definition
field: optimization
msc: ["91A05", "91A10"]
level: undergrad
summary: 행렬 하나로 정해지는 두 사람의 게임을 정의한다. 두 사람은 합이 1 인 0 이상의 벡터를 하나씩 고르고, 행렬로 정한 쌍선형 식의 값을 한 사람은 크게, 다른 사람은 작게 하려 한다. 확률을 쓰지 않고 벡터와 내적으로 정의한 뒤, 상대의 전략을 알 때 가장 좋은 전략, 이득에 상수를 더하기, 두 사람의 자리 바꾸기, 독립인 두 확률변수의 기댓값과의 관계를 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, real-function-space, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, componentwise-order-on-rn, stochastic-matrix, convex-set, geometric-simplex, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, absolutely-summable-function, expectation-from-distribution]
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, 첫 문단, p.4, (4), (5), p.5; (6), (10), p.6"
    checked: original
    note: "행을 고르는 사람이 크게, 열을 고르는 사람이 작게 하는 게임, 순수 전략과 혼합 전략, 혼합 전략의 집합 Y 와 X 가 (4)와 (5)에 있다. 출처는 혼합 전략을 확률분포로, yᵀAx 를 기대 이득으로 말한다. 이 항목은 ⟨y, Ax⟩ 를 먼저 이득으로 정하고 기댓값과 같다는 것을 (7)로 증명한다. (3)의 최댓값은 출처의 (6)이고, 이득에 상수를 더하는 (5)는 출처의 (10)이다. 출처는 벡터를 열벡터로 쓰고 모든 성분이 1 인 벡터를 굵은 1 로 첨자 없이 쓴다(p.4)."
  - ref: calder-elementary-minimax
    loc: "1 Introduction, p.1"
    checked: original
    note: "두 확률벡터의 집합 위에서 xᵀAy 를 한 사람은 크게, 다른 사람은 작게 하는 게임이 소개되어 있다. 출처에서는 x 쪽이 크게 하는 사람이라 이 항목과 글자가 반대이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], 그 성분이 $a_{i,k}$라 하자. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이고 $\mathbb{R}^m$에서도 같은 글자를 쓴다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. 벡터 $w$의 $i$번째 값을 $(w)_i$로도 쓴다.

**모든 성분이 1인 벡터.** 모든 $k \in \{1, \dots, n\}$에서 값이 $1$인 $\mathbb{R}^n$의 원소를 $\mathbf{1}_n$으로 쓴다. $x \in \mathbb{R}^n$이면 $\langle \mathbf{1}_n, x \rangle = x_1 + \cdots + x_n$이다. 첫째 열이 $\mathbf{1}_n$인 $n \times 1$ 행렬이 [[stochastic-matrix|확률벡터와 전이행렬]]의 $c_n$이다. 첨자 $n$은 늘 붙이며, 다른 강의에서 상수함수나 부호어를 나타내는 첨자 없는 $\mathbf{1}$과는 다른 기호이다.

**혼합 전략.**
$$
\begin{aligned}
&\operatorname{Mix}_n \\
&= \{x \in \mathbb{R}^n : x \ge 0,\ \langle \mathbf{1}_n, x \rangle = 1\}
\end{aligned}
$$
의 원소를 길이 $n$인 **혼합 전략**(mixed strategy)이라 하고, 그 가운데 $e_1, \dots, e_n$을 **순수 전략**(pure strategy)이라 한다.

**행렬 게임.** $A$가 정하는 **행렬 게임**(matrix game)은 다음과 같다. **행 쪽**이라 부르는 사람이 $y \in \operatorname{Mix}_m$을, **열 쪽**이라 부르는 사람이 $x \in \operatorname{Mix}_n$을 고른다. 이때의 **이득**(payoff)을 실수
$$
\langle y, Ax \rangle
$$
로 정한다. 행 쪽은 이득을 크게, 열 쪽은 작게 하려 한다. $A$를 이 게임의 **이득행렬**이라 한다. $\operatorname{Mix}_m$의 원소를 행 쪽의 혼합 전략, $\operatorname{Mix}_n$의 원소를 열 쪽의 혼합 전략이라 한다.

다음이 성립한다. 아래에서 $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$이고 $i \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$이다.

1. (혼합 전략의 집합)
   - (i) $e_k \in \operatorname{Mix}_n$이고, 모든 $k$에서 $0 \le x_k \le 1$이다. $\operatorname{Mix}_1 = \{e_1\}$이다.
   - (ii) $\operatorname{Mix}_n$은 $\{e_1, \dots, e_n\}$의 [[geometric-simplex|볼록 껍질]] $\operatorname{conv}\{e_1, \dots, e_n\}$이고, $\mathbb{R}^n$의 [[convex-set|볼록집합]]이자 콤팩트 부분집합이다.
   - (iii) $u \in \mathbb{R}^n$이라 하자. $u \in \operatorname{Mix}_n$인 것은 정확히 $(1, k)$ 성분이 $u_k$인 $1 \times n$ 행렬이 확률벡터일 때이다.
2. (이득의 식) 모든 $u \in \mathbb{R}^n$과 $w \in \mathbb{R}^m$에서
   $$
   \begin{aligned}
   \langle w, Au \rangle &= \langle A^T w, u \rangle \\
   &= \sum_{i=1}^{m} \sum_{k=1}^{n} w_i\,a_{i,k}\,u_k
   \end{aligned}
   $$
   이다. 특히 $\langle e_i, Au \rangle = (Au)_i$, $\langle w, Ae_k \rangle = (A^T w)_k$, $\langle e_i, Ae_k \rangle = a_{i,k}$이다.
3. (상대의 전략을 알 때)
   - (i) $M = \max\{(Ax)_1, \dots, (Ax)_m\}$으로 두자. 모든 $y \in \operatorname{Mix}_m$에서 $\langle y, Ax \rangle \le M$이고, 등호가 성립하는 것은 정확히 $(Ax)_i < M$인 모든 $i$에서 $y_i = 0$일 때이다. 등호가 성립하는 순수 전략 $y$가 있다. 따라서 $\max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle = M$이다.
   - (ii) $L = \min\{(A^T y)_1, \dots, (A^T y)_n\}$으로 두자. 모든 $x \in \operatorname{Mix}_n$에서 $\langle y, Ax \rangle \ge L$이고, 등호가 성립하는 것은 정확히 $(A^T y)_k > L$인 모든 $k$에서 $x_k = 0$일 때이다. 등호가 성립하는 순수 전략 $x$가 있다. 따라서 $\min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle = L$이다.
4. (보장하는 값) $v$가 실수라 하자.
   - (i) $Ax \le v\mathbf{1}_m$인 것은 정확히 모든 $y \in \operatorname{Mix}_m$에서 $\langle y, Ax \rangle \le v$일 때이다.
   - (ii) $A^T y \ge v\mathbf{1}_n$인 것은 정확히 모든 $x \in \operatorname{Mix}_n$에서 $\langle y, Ax \rangle \ge v$일 때이다.
5. (이득을 옮기고 늘이기) $\lambda$, $\alpha$가 실수이고 $B$가 $(i, k)$ 성분이 $\lambda a_{i,k} + \alpha$인 $m \times n$ 행렬이면
   $$
   \begin{aligned}
   Bx &= \lambda Ax + \alpha\mathbf{1}_m, \\
   B^T y &= \lambda A^T y + \alpha\mathbf{1}_n, \\
   \langle y, Bx \rangle &= \lambda\langle y, Ax \rangle + \alpha
   \end{aligned}
   $$
   이다.
6. (자리 바꾸기) $-A^T$는 $n \times m$ 행렬이므로, $-A^T$의 게임에서는 $x$가 행 쪽의 혼합 전략이고 $y$가 열 쪽의 혼합 전략이다. 이때의 이득은 $\langle x, (-A^T)y \rangle = -\langle y, Ax \rangle$이다.
7. (기댓값으로 읽기)
   - (i) $(\Omega, \mu)$가 [[discrete-probability-space|이산 확률공간]]이고 $P$가 그 확률이며, $Y : \Omega \to \{1, \dots, m\}$과 $X : \Omega \to \{1, \dots, n\}$이 [[independent-random-variables|독립]]인 함수라 하자. 모든 $i$, $k$에서 $P(Y = i) = y_i$이고 $P(X = k) = x_k$이면, $\omega$에서의 값이 $a_{Y(\omega), X(\omega)}$인 확률변수 $a_{Y,X}$의 [[expectation|기댓값]]이 있고
     $$
     \mathbb{E}(a_{Y,X}) = \langle y, Ax \rangle
     $$
     이다.
   - (ii) $\Omega = \{1, \dots, m\} \times \{1, \dots, n\}$, $\mu(i, k) = y_i x_k$로 두면 $(\Omega, \mu)$는 이산 확률공간이고, $Y(i, k) = i$, $X(i, k) = k$인 함수 $Y$, $X$는 (i)의 가정을 만족한다.
:::

:::english
Let $m$, $n$ be natural numbers and let $A$ be an $m \times n$ matrix with entries $a_{i,k}$. The standard basis of $\mathbb{R}^n$ is $e_1, \dots, e_n$, and the same letters are used in $\mathbb{R}^m$. The standard inner product is $\langle \cdot, \cdot \rangle$, and $\le$ between vectors is the componentwise order on $\mathbb{R}^n$. The $i$-th value of a vector $w$ is also written $(w)_i$.

**The vector with all components 1.** The element of $\mathbb{R}^n$ whose value is $1$ at every $k \in \{1, \dots, n\}$ is written $\mathbf{1}_n$. If $x \in \mathbb{R}^n$, then $\langle \mathbf{1}_n, x \rangle = x_1 + \cdots + x_n$. The $n \times 1$ matrix whose first column is $\mathbf{1}_n$ is the $c_n$ of the entry on probability vectors and transition matrices. The subscript $n$ is always written, and the symbol is different from the $\mathbf{1}$ without subscript that denotes a constant function or a codeword in other courses.

**Mixed strategies.** An element of
$$
\begin{aligned}
&\operatorname{Mix}_n \\
&= \{x \in \mathbb{R}^n : x \ge 0,\ \langle \mathbf{1}_n, x \rangle = 1\}
\end{aligned}
$$
is called a **mixed strategy** of length $n$, and the elements $e_1, \dots, e_n$ among them are called **pure strategies**.

**Matrix games.** The **matrix game** determined by $A$ is the following. One person, called the **row player**, chooses $y \in \operatorname{Mix}_m$, and the other, called the **column player**, chooses $x \in \operatorname{Mix}_n$. The **payoff** is then the real number
$$
\langle y, Ax \rangle.
$$
The row player tries to make the payoff large and the column player tries to make it small. The matrix $A$ is called the **payoff matrix** of the game. Elements of $\operatorname{Mix}_m$ are called mixed strategies of the row player, and elements of $\operatorname{Mix}_n$ mixed strategies of the column player.

The following hold. Below, $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$, $i \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$.

1. (The set of mixed strategies)
   - (i) $e_k \in \operatorname{Mix}_n$, and $0 \le x_k \le 1$ for every $k$. Moreover $\operatorname{Mix}_1 = \{e_1\}$.
   - (ii) $\operatorname{Mix}_n$ is the convex hull $\operatorname{conv}\{e_1, \dots, e_n\}$ of $\{e_1, \dots, e_n\}$, and it is a convex set and a compact subset of $\mathbb{R}^n$.
   - (iii) Let $u \in \mathbb{R}^n$. Then $u \in \operatorname{Mix}_n$ exactly when the $1 \times n$ matrix with $(1, k)$ entry $u_k$ is a probability vector.
2. (Formula for the payoff) For all $u \in \mathbb{R}^n$ and $w \in \mathbb{R}^m$,
   $$
   \begin{aligned}
   \langle w, Au \rangle &= \langle A^T w, u \rangle \\
   &= \sum_{i=1}^{m} \sum_{k=1}^{n} w_i\,a_{i,k}\,u_k.
   \end{aligned}
   $$
   In particular $\langle e_i, Au \rangle = (Au)_i$, $\langle w, Ae_k \rangle = (A^T w)_k$ and $\langle e_i, Ae_k \rangle = a_{i,k}$.
3. (When the strategy of the opponent is known)
   - (i) Put $M = \max\{(Ax)_1, \dots, (Ax)_m\}$. For every $y \in \operatorname{Mix}_m$ we have $\langle y, Ax \rangle \le M$, and equality holds exactly when $y_i = 0$ for every $i$ with $(Ax)_i < M$. There is a pure strategy $y$ for which equality holds. Hence $\max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle = M$.
   - (ii) Put $L = \min\{(A^T y)_1, \dots, (A^T y)_n\}$. For every $x \in \operatorname{Mix}_n$ we have $\langle y, Ax \rangle \ge L$, and equality holds exactly when $x_k = 0$ for every $k$ with $(A^T y)_k > L$. There is a pure strategy $x$ for which equality holds. Hence $\min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle = L$.
4. (Guaranteed values) Let $v$ be a real number.
   - (i) $Ax \le v\mathbf{1}_m$ exactly when $\langle y, Ax \rangle \le v$ for every $y \in \operatorname{Mix}_m$.
   - (ii) $A^T y \ge v\mathbf{1}_n$ exactly when $\langle y, Ax \rangle \ge v$ for every $x \in \operatorname{Mix}_n$.
5. (Shifting and scaling the payoff) If $\lambda$, $\alpha$ are real numbers and $B$ is the $m \times n$ matrix with $(i, k)$ entry $\lambda a_{i,k} + \alpha$, then
   $$
   \begin{aligned}
   Bx &= \lambda Ax + \alpha\mathbf{1}_m, \\
   B^T y &= \lambda A^T y + \alpha\mathbf{1}_n, \\
   \langle y, Bx \rangle &= \lambda\langle y, Ax \rangle + \alpha.
   \end{aligned}
   $$
6. (Exchanging the players) Since $-A^T$ is an $n \times m$ matrix, in the game of $-A^T$ the vector $x$ is a mixed strategy of the row player and $y$ is a mixed strategy of the column player. The payoff is then $\langle x, (-A^T)y \rangle = -\langle y, Ax \rangle$.
7. (Reading the payoff as an expected value)
   - (i) Let $(\Omega, \mu)$ be a discrete probability space with probability $P$, and let $Y : \Omega \to \{1, \dots, m\}$ and $X : \Omega \to \{1, \dots, n\}$ be independent functions. If $P(Y = i) = y_i$ and $P(X = k) = x_k$ for all $i$, $k$, then the random variable $a_{Y,X}$ whose value at $\omega$ is $a_{Y(\omega), X(\omega)}$ has an expected value, and
     $$
     \mathbb{E}(a_{Y,X}) = \langle y, Ax \rangle.
     $$
   - (ii) If $\Omega = \{1, \dots, m\} \times \{1, \dots, n\}$ and $\mu(i, k) = y_i x_k$, then $(\Omega, \mu)$ is a discrete probability space, and the functions $Y$, $X$ with $Y(i, k) = i$, $X(i, k) = k$ satisfy the assumptions of (i).
:::

## 직관

두 사람이 숫자가 적힌 표 $A$를 앞에 두고, 한 사람은 행 하나를, 다른 사람은 열 하나를 서로 모르게 고릅니다. 고른 행과 열이 만나는 칸의 수를 열 쪽이 행 쪽에게 줍니다. 칸의 수가 음수이면 행 쪽이 그만큼 줍니다. 한 사람이 얻는 만큼 다른 사람이 잃으므로 이런 게임을 영합 게임(zero-sum game)이라고도 합니다.

가위바위보에서 늘 바위만 내면 상대가 알아차리고 보를 냅니다. 그래서 무엇을 낼지를 확률로 정합니다. 혼합 전략 $x$의 $k$번째 값 $x_k$가 $k$번째 열을 고를 확률입니다. (7)은 두 사람이 서로 독립으로 고를 때 이득 $\langle y, Ax \rangle$가 표에서 나오는 수의 평균이라는 것을 확인합니다. 정의에 확률을 쓰지 않았으므로 (1)부터 (6)까지는 (1)의 (iii)을 빼면 벡터와 부등식만으로 읽을 수 있습니다.

$Ax$의 $i$번째 값은 열 쪽이 $x$를 쓸 때 행 쪽이 $i$번째 행만 골라서 얻는 이득입니다. $\langle y, Ax \rangle$는 이 $m$개의 수를 $y$로 평균한 것이라 가장 큰 수를 넘을 수 없습니다. 이것이 (3)이고, 상대의 전략을 이미 안다면 섞지 않고 순수 전략 하나만 써도 손해가 없다는 뜻입니다. 섞는 것은 상대가 내 전략을 알고 맞대응할 때를 위한 것입니다.

(4)는 (3)을 두 사람의 "보장"으로 읽은 것입니다. $Ax \le v\mathbf{1}_m$이면 열 쪽은 $x$를 쓰는 한 상대가 무엇을 하든 $v$보다 많이 잃지 않습니다. 부등식 $m$개만 확인하면 끝없이 많은 $y$를 모두 확인한 것이 됩니다.

## 증명

**(1)의 증명.** (i) $e_k \ge 0$이고 $\langle \mathbf{1}_n, e_k \rangle = 1$이다(표준내적의 (2)). $x \in \operatorname{Mix}_n$이면 $x \ge 0$이고 $e_k \le \mathbf{1}_n$이므로 $x_k = \langle e_k, x \rangle \le \langle \mathbf{1}_n, x \rangle = 1$이다(성분별 순서의 (4)). $n = 1$이면 $x_1 = \langle \mathbf{1}_1, x \rangle = 1$이므로 $x = e_1$이다. (ii) 기하적 단체 항목의 (4)의 (ii)를 $S = \{1, \dots, n\}$에 쓰면 $\operatorname{conv}\{e_1, \dots, e_n\}$은 모든 성분이 $0$ 이상이고 성분의 합이 $1$인 점 전체의 집합, 곧 $\operatorname{Mix}_n$이다. 같은 항목의 (1)의 (i)에 의해 볼록이고 (4)의 (iii)에 의해 콤팩트 부분집합이다. (iii)은 두 정의의 조건이 같은 말이다.

**(2)의 증명.** 표준내적의 (4)와 대칭성에 의해 $\langle w, Au \rangle = \langle Au, w \rangle = \langle u, A^T w \rangle = \langle A^T w, u \rangle$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $(Au)_i = \sum_{k=1}^{n} a_{i,k}u_k$이므로 $\langle w, Au \rangle = \sum_{i=1}^{m} w_i(Au)_i$는 적힌 두 겹의 합이다. 표준내적의 (2)에 의해 $\langle e_i, Au \rangle = (Au)_i$이고 $\langle w, Ae_k \rangle = \langle A^T w, e_k \rangle = (A^T w)_k$이다. $Ae_k$는 $A$의 $k$번째 열이므로 $\langle e_i, Ae_k \rangle = (Ae_k)_i = a_{i,k}$이다.

**(3)의 증명.** (i) $\langle y, \mathbf{1}_m \rangle = 1$이므로
$$
\begin{aligned}
&M - \langle y, Ax \rangle \\
&\quad = \langle y, M\mathbf{1}_m - Ax \rangle
\end{aligned}
$$
이다. $y \ge 0$이고, $M$이 최댓값이므로 $M\mathbf{1}_m - Ax \ge 0$이다. 성분별 순서의 (4)에 의해 이 내적은 $0$ 이상이고, (5)의 (i)에 의해 $0$인 것은 정확히 모든 $i$에서 $y_i = 0$이거나 $(Ax)_i = M$일 때이다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 $M$은 $(Ax)_1, \dots, (Ax)_m$ 가운데 하나이므로 $(Ax)_i = M$인 $i$가 있고, $y = e_i$에서 등호가 성립한다. (ii) 같은 방법으로 $\langle y, Ax \rangle - L = \langle A^T y - L\mathbf{1}_n, x \rangle$이고 $A^T y - L\mathbf{1}_n \ge 0$, $x \ge 0$이다.

**(4)의 증명.** (i) $Ax \le v\mathbf{1}_m$은 모든 $i$에서 $(Ax)_i \le v$라는 말이고, 이것은 $M \le v$와 같은 말이다(유한집합의 최댓값의 (5)). (3)의 (i)에 의해 $M$은 $\langle y, Ax \rangle$ ($y \in \operatorname{Mix}_m$)의 최댓값이므로, $M \le v$는 모든 $y$에서 $\langle y, Ax \rangle \le v$라는 말이다. (ii)도 (3)의 (ii)로 같은 방법으로 보인다.

**(5)의 증명.** $(Bx)_i = \sum_{k=1}^{n} (\lambda a_{i,k} + \alpha)x_k = \lambda(Ax)_i + \alpha\langle \mathbf{1}_n, x \rangle$이고 $\langle \mathbf{1}_n, x \rangle = 1$이다. $B^T$의 $(k, i)$ 성분은 $\lambda a_{i,k} + \alpha$이므로 $(B^T y)_k = \lambda(A^T y)_k + \alpha\langle \mathbf{1}_m, y \rangle$이고 $\langle \mathbf{1}_m, y \rangle = 1$이다. 셋째 식은 첫째 식의 양변과 $y$의 내적이다.

**(6)의 증명.** $\langle x, (-A^T)y \rangle = -\langle x, A^T y \rangle$이고 (2)에 의해 $\langle x, A^T y \rangle = \langle y, Ax \rangle$이다.

**(7)의 증명.** (i) $D = Y(\Omega) \times X(\Omega)$는 유한집합이고, 독립이므로 $(i, k) \in D$에서 $P(Y = i, X = k) = y_i x_k$이다. 유한집합 위의 합은 늘 절대합가능하므로([[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (1)의 (i)), [[expectation-from-distribution|분포로 구하는 기댓값]]의 (6)의 (ii)에 의해 $a_{Y,X}$의 기댓값이 있고
$$
\mathbb{E}(a_{Y,X}) = \sum_{(i, k) \in D} a_{i,k}\,y_i x_k
$$
이다. $i$가 $Y(\Omega)$에 들지 않으면 $y_i = P(\emptyset) = 0$이고, $k$가 $X(\Omega)$에 들지 않으면 $x_k = 0$이다. 따라서 $D$를 $\{1, \dots, m\} \times \{1, \dots, n\}$으로 넓혀도 더해지는 항은 모두 $0$이고 합은 같다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)). 넓힌 합은 같은 항목의 (7)에 의해 (2)의 두 겹의 합이다.

(ii) $\mu$의 값은 $0$ 이상이고, 유한집합 위의 합의 (8)에 의해 $\mu$의 합은 $(y_1 + \cdots + y_m)(x_1 + \cdots + x_n) = 1$이다. 이산 확률공간 항목의 (3)에 의해 $(\Omega, \mu)$는 이산 확률공간이다. $P(Y = i) = \sum_{k=1}^{n} y_i x_k = y_i$, $P(X = k) = \sum_{i=1}^{m} y_i x_k = x_k$이고 $P(Y = i, X = k) = \mu(i, k) = y_i x_k$이므로 $Y$와 $X$는 독립이다.

## 예시와 반례

:::example[행과 열이 둘씩인 게임]
$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$에서 두 사람이 모두 $(\frac{1}{2}, \frac{1}{2})$을 쓰면 $Ax = (1, -\frac{1}{2})$이고 이득은 $\frac{1}{2} \cdot 1 + \frac{1}{2} \cdot (-\frac{1}{2}) = \frac{1}{4}$입니다. 행 쪽이 열 쪽의 전략을 안다면 (3)에 의해 순수 전략 $e_1$로 바꾸어 $1$을 얻습니다. 이때 열 쪽도 이것을 안다면 $A^T e_1 = (3, -1)$이므로 $e_2$로 바꾸어 이득을 $-1$로 만듭니다.
:::

:::example[행이 하나인 게임]
$m = 1$이면 행 쪽의 혼합 전략은 $e_1$ 하나뿐이고, 이득은 $a_{1,1}x_1 + \cdots + a_{1,n}x_n$입니다. 열 쪽은 가장 작은 $a_{1,k}$만 고르면 됩니다. $m = n = 1$이면 두 사람 모두 고를 것이 없고 이득은 $a_{1,1}$입니다.
:::

:::counterexample[두 사람이 같은 동전을 보고 고를 때]
(7)의 (i)에서 독립이라는 가정을 빼면 등식이 깨질 수 있습니다. $A = I_2$, $x = y = (\frac{1}{2}, \frac{1}{2})$이라 합시다. $\Omega = \{1, 2\}$, $\mu(1) = \mu(2) = \frac{1}{2}$이고 $Y(\omega) = X(\omega) = \omega$이면 $P(Y = i) = \frac{1}{2}$, $P(X = k) = \frac{1}{2}$이지만, $a_{Y,X}$는 늘 $1$이라 기댓값이 $1$입니다. $\langle y, Ax \rangle = \frac{1}{2}$입니다.
:::

## 확인 질문

:::check[(5)의 첫째 식 $Bx = \lambda Ax + \alpha\mathbf{1}_m$은 $\mathbb{R}^n$의 모든 벡터 $x$에서도 성립합니까?]
아닙니다. 증명에서 $\langle \mathbf{1}_n, x \rangle = 1$을 썼습니다. 일반적으로는 $Bx = \lambda Ax + \alpha\langle \mathbf{1}_n, x \rangle\mathbf{1}_m$입니다. $\alpha \ne 0$이고 $x = 0$이면 왼쪽은 $0$이고 오른쪽은 $\alpha\mathbf{1}_m$입니다.
:::

:::check[열 쪽이 $x$를 쓴다는 것을 행 쪽이 알 때, 섞어서 쓰는 전략이 순수 전략만큼 좋은 경우가 있습니까?]
있습니다. $Ax$의 가장 큰 값이 두 자리 이상에서 나오면, (3)의 (i)에 의해 그 자리들만 섞은 $y$는 모두 가장 큰 이득 $M$을 줍니다. 가장 큰 값이 한 자리 $i$에서만 나오면 $M$을 주는 전략은 $e_i$뿐입니다.
:::

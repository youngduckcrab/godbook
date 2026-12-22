---
title: 행렬 게임의 최소최대 정리
title_en: Minimax Theorem for Matrix Games
aliases: [최소최대 정리, 폰 노이만의 최소최대 정리, 게임의 값, minimax theorem, von Neumann minimax theorem, value of a game]
kind: theorem
field: optimization
msc: ["91A05", "90C46"]
level: undergrad
summary: 행렬 게임마다 게임의 값이라는 수가 하나 있어서, 행 쪽은 상대가 무엇을 하든 그 값 이상을 얻는 혼합 전략을 갖고 열 쪽은 그 값 이하로 막는 혼합 전략을 갖는다. 이득에 상수를 더해 모두 양수로 만든 뒤 대칭 꼴의 선형계획 문제에 강 쌍대성 정리를 써서 증명하고, 그 문제의 최적해에서 게임의 값과 전략을 구하는 방법을 함께 준다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, maximum-of-finite-set, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, componentwise-order-on-rn, stochastic-matrix, linear-program, dual-linear-program, weak-duality-theorem, strong-duality-theorem, matrix-game]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (6)–(9), Theorem 2 (The minimax theorem), p.6; (10)–(12), pp.6–7"
    checked: original
    note: "출처의 (9)가 (2)이고 Theorem 2 가 (1)이다. 출처는 Theorem 2 를 두 길로 얻는다. 하나는 부호 조건이 없는 변수와 등식이 섞인 선형계획 문제 (7), (8)에 강 쌍대성을 쓰는 것이고, 다른 하나는 이득에 상수를 더해 대칭 꼴의 두 문제 (11), (12)를 쓰는 것이다. 이 항목의 증명은 둘째 길이고 (11), (12)가 (3)의 두 문제이다. 출처는 (12) 뒤에서 두 문제가 가능하고 최적해가 0 이 아니라고 말하고 이유는 적지 않는다. 이 항목은 둘 다 증명한다. 이득에 상수를 더하면 게임의 값도 그만큼 옮겨진다는 말이 (10) 뒤에 있고, (4)에서 λ = 1 인 경우이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5 The theorems of Stiemke and Loomis, Proof of Theorem 2, (31)–(34), pp.12–13"
    checked: original
    note: "출처가 'Our favorite proof' 라 부르는 증명은 행과 열의 개수에 대한 귀납이고 선형계획법의 쌍대성을 쓰지 않는다. 이 항목은 그 증명을 쓰지 않는다. (31)의 부등식은 이 항목에서 게임의 값이 하나뿐임을 보이는 부등식과 같은 것이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "6 The minimax theorem and LP duality, Theorem 5 (Dantzig)와 증명, pp.13–14"
    checked: original
    note: "최소최대 정리에서 거꾸로 강 쌍대성을 얻으려는 단치히의 길과, 그 길이 다루지 못하는 경우가 있다는 설명이 여기 있다. '역사와 맥락' 의 둘째 문단은 이것을 옮긴 것이다. B = −Bᵀ 이면 게임의 값이 0 이라는 말은 p.13 의 Theorem 5 의 증명 첫머리에 있다."
  - ref: calder-elementary-minimax
    loc: "1 Introduction, p.1; Lemma 1, p.2; Example 1, p.2"
    checked: original
    note: "Lemma 1 은 하한의 상한이 상한의 하한을 넘지 않는다는 것이고, 두 값이 다른 예가 Example 1 (X 가 두 점 −1, 1 로 이루어지고 f(x, y) = xy)이다. 반례 '순수 전략만 쓸 때의 두 값' 은 고를 수 있는 전략의 집합이 볼록이 아닐 때 두 값이 다르다는 점에서 같은 종류이다. 폰 노이만이 1928년에 확률벡터의 집합 위에서 이 정리를 처음 세웠다는 말은 p.1 에 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], 그 성분이 $a_{i,k}$라 하자. $\operatorname{Mix}_n$, $\mathbf{1}_n$, 행 쪽과 열 쪽의 혼합 전략, 이득 $\langle y, Ax \rangle$는 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. $A > O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것으로, $A$의 모든 성분이 양수라는 뜻이다.

1. (최소최대 정리)
   $$
   Ax^* \le v\mathbf{1}_m, \qquad A^T y^* \ge v\mathbf{1}_n
   $$
   인 실수 $v$와 $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$이 있다. 이런 $v$는 하나뿐이다. 곧 실수 $v'$과 $x' \in \operatorname{Mix}_n$, $y' \in \operatorname{Mix}_m$도 $Ax' \le v'\mathbf{1}_m$, $A^T y' \ge v'\mathbf{1}_n$을 만족하면 $v' = v$이다.

이 $v$를 $A$가 정하는 행렬 게임의 **게임의 값**(value of the game)이라 한다. 다음이 성립한다.

2. (최소의 최대와 최대의 최소) 아래의 최댓값과 최솟값은 모두 있고
   $$
   \begin{aligned}
   v &= \min_{x \in \operatorname{Mix}_n} \max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle \\
   &= \max_{y \in \operatorname{Mix}_m} \min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle
   \end{aligned}
   $$
   이다.
3. (선형계획 문제로 구하기) $A > O$라 하자. [[linear-program|선형계획 문제]]
   $$
   \begin{aligned}
   &\text{최대화} && \langle \mathbf{1}_n, x \rangle \\
   &\text{조건} && Ax \le \mathbf{1}_m,\ x \ge 0
   \end{aligned}
   $$
   와 그 [[dual-linear-program|쌍대 문제]]
   $$
   \begin{aligned}
   &\text{최소화} && \langle \mathbf{1}_m, y \rangle \\
   &\text{조건} && A^T y \ge \mathbf{1}_n,\ y \ge 0
   \end{aligned}
   $$
   는 모두 최적해를 갖고, 같은 최적값 $\omega$는 양수이며, 게임의 값은 $v = \frac{1}{\omega}$이다. $x \in \mathbb{R}^n$이 앞 문제의 최적해인 것은 정확히 $vx \in \operatorname{Mix}_n$이고 $A(vx) \le v\mathbf{1}_m$일 때이고, $y \in \mathbb{R}^m$이 쌍대 문제의 최적해인 것은 정확히 $vy \in \operatorname{Mix}_m$이고 $A^T(vy) \ge v\mathbf{1}_n$일 때이다.
4. (이득을 옮기고 늘이기) $\lambda \ge 0$, $\alpha$가 실수이고 $B$가 $(i, k)$ 성분이 $\lambda a_{i,k} + \alpha$인 $m \times n$ 행렬이면, $B$가 정하는 게임의 값은 $\lambda v + \alpha$이다.
5. (자리 바꾸기) $-A^T$가 정하는 게임의 값은 $-v$이다. 특히 $m = n$이고 $A = -A^T$이면 $v = 0$이다.
:::

:::english
Let $m$, $n$ be natural numbers and let $A$ be an $m \times n$ matrix with entries $a_{i,k}$. The notions $\operatorname{Mix}_n$, $\mathbf{1}_n$, mixed strategies of the row player and the column player, and the payoff $\langle y, Ax \rangle$ are those of the entry on matrix games and mixed strategies, and $\le$ between vectors is the componentwise order on $\mathbb{R}^n$. As in the entry on probability vectors and transition matrices, $A > O$ means that every entry of $A$ is positive.

1. (Minimax theorem) There are a real number $v$ and $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$ such that
   $$
   Ax^* \le v\mathbf{1}_m, \qquad A^T y^* \ge v\mathbf{1}_n.
   $$
   There is only one such $v$. That is, if a real number $v'$ and $x' \in \operatorname{Mix}_n$, $y' \in \operatorname{Mix}_m$ also satisfy $Ax' \le v'\mathbf{1}_m$, $A^T y' \ge v'\mathbf{1}_n$, then $v' = v$.

This $v$ is called the **value of the game** determined by $A$. The following hold.

2. (Minimum of maxima and maximum of minima) All the maxima and minima below exist, and
   $$
   \begin{aligned}
   v &= \min_{x \in \operatorname{Mix}_n} \max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle \\
   &= \max_{y \in \operatorname{Mix}_m} \min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle.
   \end{aligned}
   $$
3. (Finding it by a linear program) Let $A > O$. The linear program
   $$
   \begin{aligned}
   &\text{maximize} && \langle \mathbf{1}_n, x \rangle \\
   &\text{subject to} && Ax \le \mathbf{1}_m,\ x \ge 0
   \end{aligned}
   $$
   and its dual problem
   $$
   \begin{aligned}
   &\text{minimize} && \langle \mathbf{1}_m, y \rangle \\
   &\text{subject to} && A^T y \ge \mathbf{1}_n,\ y \ge 0
   \end{aligned}
   $$
   both have optimal solutions, their common optimal value $\omega$ is positive, and the value of the game is $v = \frac{1}{\omega}$. A vector $x \in \mathbb{R}^n$ is an optimal solution of the first problem exactly when $vx \in \operatorname{Mix}_n$ and $A(vx) \le v\mathbf{1}_m$, and $y \in \mathbb{R}^m$ is an optimal solution of the dual problem exactly when $vy \in \operatorname{Mix}_m$ and $A^T(vy) \ge v\mathbf{1}_n$.
4. (Shifting and scaling the payoff) If $\lambda \ge 0$ and $\alpha$ are real numbers and $B$ is the $m \times n$ matrix with $(i, k)$ entry $\lambda a_{i,k} + \alpha$, then the value of the game determined by $B$ is $\lambda v + \alpha$.
5. (Exchanging the players) The value of the game determined by $-A^T$ is $-v$. In particular, if $m = n$ and $A = -A^T$, then $v = 0$.
:::

## 직관

두 사람이 차례로 전략을 밝힌다고 합시다. 열 쪽이 먼저 $x$를 밝히면 행 쪽은 그것을 보고 이득을 가장 크게 합니다. 열 쪽은 이 최댓값이 가장 작아지는 $x$를 밝힐 것이므로 결과는 (2)의 첫 줄입니다. 행 쪽이 먼저 밝히면 둘째 줄이 됩니다. 나중에 고르는 사람이 상대의 전략을 알고 고르므로, 첫 줄이 둘째 줄보다 작을 수는 없습니다. 최소최대 정리는 둘이 늘 같다고 말합니다. 혼합 전략을 쓸 수 있으면 누가 먼저 밝히든 결과가 같습니다.

같다는 것은 (1)의 두 부등식이 말해 줍니다. $x^*$를 쓰는 열 쪽은 $v$보다 많이 잃지 않고, $y^*$를 쓰는 행 쪽은 $v$보다 적게 얻지 않습니다. 두 보장이 같은 수에서 만나므로 어느 쪽도 그보다 나은 보장을 얻을 수 없습니다.

두 보장이 만난다는 것이 [[strong-duality-theorem|강 쌍대성 정리]]의 내용과 닮았습니다. 열 쪽이 막을 수 있는 가장 작은 값을 찾는 문제와 행 쪽이 보장할 수 있는 가장 큰 값을 찾는 문제는, 부등식의 꼴만 고치면 서로 쌍대 문제가 됩니다. 이대로는 보장하는 값 $v$가 부호를 모르는 변수라 대칭 꼴이 아닙니다. 그래서 모든 이득에 같은 수를 더해 양수로 만듭니다. 그러면 값도 양수가 되어 $Ax \le v\mathbf{1}_m$을 $v$로 나눌 수 있고, $v$가 사라진 대칭 꼴의 문제 (3)이 됩니다. $\frac{x}{v}$의 성분의 합이 $\frac{1}{v}$이므로 $v$를 작게 하는 것이 합을 크게 하는 것으로 바뀝니다.

이득에 상수를 더해도 되는 까닭은 혼합 전략의 성분의 합이 $1$이기 때문입니다. 누가 무엇을 고르든 이득이 똑같이 그 상수만큼 늘어나므로 두 사람이 고를 전략은 바뀌지 않습니다.

이 증명은 $\operatorname{Mix}_n$이 콤팩트라는 것을 쓰지 않습니다. (2)에서 바깥쪽의 최솟값과 최댓값이 있다는 것까지 강 쌍대성 정리에서 나옵니다.

## 증명

:::idea
먼저 $A > O$일 때 (3)의 두 문제가 모두 가능함을 보이고 강 쌍대성 정리로 최적해를 얻어, 최적값으로 나눈 것이 (1)의 $x^*$, $y^*$임을 확인한다. 아무 $A$는 모든 성분에 상수를 더해 이 경우로 옮긴다. $v$가 하나뿐이라는 것과 (2)는 이득 $\langle y, Ax \rangle$를 두 부등식 사이에 끼워 얻는다.
:::

:::hint
(3)의 쌍대 문제가 가능함을 보이려면 $A^T y \ge \mathbf{1}_n$, $y \ge 0$인 $y$ 하나만 찾으면 됩니다. $A$의 성분이 모두 양수이고 가장 작은 성분이 $\varepsilon$이면 $e_1$의 몇 배를 잡으면 됩니까?
:::

:::hint
최적값 $\omega$가 $0$이라면 쌍대 문제의 최적해 $y$는 성분이 모두 $0$ 이상이고 합이 $0$입니다. 이런 $y$가 $A^T y \ge \mathbf{1}_n$을 만족할 수 있습니까?
:::

:::proof
아래에서 게임의 (n)은 행렬 게임 항목의 진술 (n)을 뜻한다.

**끼우는 부등식.** $u$, $w$가 실수이고 $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$이 $Ax \le u\mathbf{1}_m$, $A^T y \ge w\mathbf{1}_n$을 만족한다고 하자. 게임의 (4)에 의해 $\langle y, Ax \rangle \le u$이고 $\langle y, Ax \rangle \ge w$이므로
$$
w \le \langle y, Ax \rangle \le u
$$
이다.

**$v$는 하나뿐이다.** $v, x^*, y^*$와 $v', x', y'$이 모두 (1)의 조건을 만족한다고 하자. $x^*$와 $y'$에 끼우는 부등식을 쓰면 $v' \le v$이고, $x'$과 $y^*$에 쓰면 $v \le v'$이다. 따라서 $v = v'$이다.

**$A > O$인 경우의 (1)과 (3).** (3)의 앞 문제는 $A$, $\mathbf{1}_m$, $\mathbf{1}_n$의 대칭 꼴이고, 뒤 문제는 쌍대 문제 항목의 정의에 의해 그 쌍대 문제이다.

*두 문제는 가능하다.* $A0 = 0 \le \mathbf{1}_m$이므로 $x = 0$은 앞 문제의 가능한 점이다. $A$의 성분 가운데 가장 작은 것을 $\varepsilon$이라 하자. 성분은 유한 개이므로 $\varepsilon$이 있고, 성분이 모두 양수이므로 $\varepsilon > 0$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 (5)). $y = \frac{1}{\varepsilon}e_1 \in \mathbb{R}^m$은 $y \ge 0$이고, $A^T e_1$은 $A$의 첫째 행이므로([[transpose|전치행렬]]의 (2)) 모든 $k$에서 $(A^T y)_k = \frac{a_{1,k}}{\varepsilon} \ge 1$이다. 따라서 $y$는 쌍대 문제의 가능한 점이다.

*최적해가 있다.* 두 문제가 모두 가능하므로 강 쌍대성 정리의 (1)에 의해 두 문제에 최적해 $\hat{x}$, $\hat{y}$가 있고 최적값이 같다. 이 값을 $\omega$라 하자. 곧 $\omega = \langle \mathbf{1}_n, \hat{x} \rangle = \langle \mathbf{1}_m, \hat{y} \rangle$이다.

*$\omega > 0$이다.* $\hat{y} \ge 0$이므로 $\omega \ge 0$이다. $\omega = 0$이면 $\langle \mathbf{1}_m, \hat{y} \rangle = 0$이고 $\mathbf{1}_m > 0$이므로 성분별 순서의 (5)의 (ii)에 의해 $\hat{y} = 0$이다. 그러면 $A^T \hat{y} = 0$이라 $A^T \hat{y} \ge \mathbf{1}_n$에 어긋난다.

*전략으로 고친다.* $v = \frac{1}{\omega}$, $x^* = v\hat{x}$, $y^* = v\hat{y}$로 두자. $v > 0$이므로 $x^* \ge 0$이고 $\langle \mathbf{1}_n, x^* \rangle = v\omega = 1$이다. 곧 $x^* \in \operatorname{Mix}_n$이고, 마찬가지로 $y^* \in \operatorname{Mix}_m$이다. $A\hat{x} \le \mathbf{1}_m$과 $A^T \hat{y} \ge \mathbf{1}_n$의 양변에 $v > 0$을 곱하면(성분별 순서의 (2)의 (ii))
$$
Ax^* \le v\mathbf{1}_m, \qquad A^T y^* \ge v\mathbf{1}_n
$$
이다. 따라서 $A > O$일 때 (1)이 성립하고, $v$가 하나뿐이므로 게임의 값은 $\frac{1}{\omega}$이다.

*최적해는 모두 이렇게 얻어진다.* 앞 문제의 아무 최적해를 $\hat{x}$로 잡아도 위의 계산은 그대로이므로, $x$가 최적해이면 $vx \in \operatorname{Mix}_n$이고 $A(vx) \le v\mathbf{1}_m$이다. 거꾸로 $x \in \mathbb{R}^n$이 $vx \in \operatorname{Mix}_n$, $A(vx) \le v\mathbf{1}_m$을 만족하면, 양변에 $\omega > 0$을 곱해 $x \ge 0$, $Ax \le \mathbf{1}_m$이고 $\langle \mathbf{1}_n, x \rangle = \omega\langle \mathbf{1}_n, vx \rangle = \omega$이다. 곧 $x$는 값이 최적값 $\omega$인 가능한 점이므로 최적해이다. 쌍대 문제도 같은 방법으로 보인다.

**아무 $A$에 대한 (1).** $A$의 성분 가운데 가장 작은 것을 $\delta$라 하고 $\alpha = 1 - \delta$로 두자. $(i, k)$ 성분이 $a_{i,k} + \alpha$인 $m \times n$ 행렬을 $B$라 하면 $a_{i,k} + \alpha \ge \delta + \alpha = 1$이므로 $B > O$이다. 앞에서 보인 것에 의해 $Bx^* \le w\mathbf{1}_m$, $B^T y^* \ge w\mathbf{1}_n$인 실수 $w$와 $x^* \in \operatorname{Mix}_n$, $y^* \in \operatorname{Mix}_m$이 있다. 게임의 (5)에 의해 $Bx^* = Ax^* + \alpha\mathbf{1}_m$, $B^T y^* = A^T y^* + \alpha\mathbf{1}_n$이므로 $v = w - \alpha$로 두면
$$
Ax^* \le v\mathbf{1}_m, \qquad A^T y^* \ge v\mathbf{1}_n
$$
이다. 이것으로 (1)이 모두 증명되었다.

**(2)의 증명.** $x \in \operatorname{Mix}_n$에 대하여 $R(x) = \max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle$로, $y \in \operatorname{Mix}_m$에 대하여 $L(y) = \min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle$로 두자. 게임의 (3)에 의해 이 최댓값과 최솟값은 있다. (1)의 $x^*$, $y^*$에 대하여 게임의 (4)에 의해 $R(x^*) \le v$이고 $L(y^*) \ge v$이다. 또 모든 $x$, $y$에서
$$
\begin{aligned}
R(x) &\ge \langle y^*, Ax \rangle \ge L(y^*) \ge v, \\
L(y) &\le \langle y, Ax^* \rangle \le R(x^*) \le v
\end{aligned}
$$
이다. 첫 줄에 $x = x^*$를 넣으면 $R(x^*) = v$이고, 따라서 $v$는 $\{R(x) : x \in \operatorname{Mix}_n\}$의 원소이자 하계, 곧 최솟값이다. 둘째 줄에 $y = y^*$를 넣으면 $L(y^*) = v$이고 $v$는 $\{L(y) : y \in \operatorname{Mix}_m\}$의 최댓값이다.

**(4)의 증명.** (1)의 $x^*$, $y^*$에 대하여 게임의 (5)와 $\lambda \ge 0$에 의해
$$
\begin{aligned}
Bx^* &= \lambda Ax^* + \alpha\mathbf{1}_m \\
&\le (\lambda v + \alpha)\mathbf{1}_m, \\
B^T y^* &= \lambda A^T y^* + \alpha\mathbf{1}_n \\
&\ge (\lambda v + \alpha)\mathbf{1}_n
\end{aligned}
$$
이다. $B$에 (1)을 쓰면 $\lambda v + \alpha$가 $B$가 정하는 게임의 값이다.

**(5)의 증명.** $C = -A^T$는 $n \times m$ 행렬이고 $C^T = -A$이다. (1)의 $x^*$, $y^*$에 대하여 $Cy^* = -A^T y^* \le -v\mathbf{1}_n$이고 $C^T x^* = -Ax^* \ge -v\mathbf{1}_m$이다(성분별 순서의 (2)의 (iii)). $C$의 게임에서는 $y^* \in \operatorname{Mix}_m$이 열 쪽, $x^* \in \operatorname{Mix}_n$이 행 쪽의 혼합 전략이므로, $C$에 (1)을 쓰면 $-v$가 $C$가 정하는 게임의 값이다. $A = -A^T$이면 $v = -v$이므로 $v = 0$이다.
:::

## 예시와 반례

:::example[상수를 더해 값을 구하기]
$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$의 가장 작은 성분은 $-2$이므로 모든 성분에 $3$을 더해 $B = \begin{pmatrix} 6 & 2 \\ 1 & 4 \end{pmatrix}$를 만듭니다. (3)의 앞 문제는 $6x_1 + 2x_2 \le 1$, $x_1 + 4x_2 \le 1$, $x \ge 0$에서 $x_1 + x_2$를 최대화하는 것입니다. 두 부등식이 모두 등호인 점은 $(\frac{2}{22}, \frac{5}{22})$이고 값은 $\frac{7}{22}$입니다. 쌍대 문제의 조건 $6y_1 + y_2 \ge 1$, $2y_1 + 4y_2 \ge 1$이 모두 등호인 점은 $(\frac{3}{22}, \frac{4}{22})$이고 값이 같은 $\frac{7}{22}$이므로, [[weak-duality-theorem|약 쌍대성]]의 (2)에 의해 둘 다 최적해입니다. 따라서 $B$의 게임의 값은 $\frac{22}{7}$이고, (4)에 의해 $A$의 게임의 값은 $\frac{22}{7} - 3 = \frac{1}{7}$입니다. (1)의 전략은 $\frac{22}{7}$을 곱한 $x^* = (\frac{2}{7}, \frac{5}{7})$, $y^* = (\frac{3}{7}, \frac{4}{7})$입니다. 실제로 $Ax^* = (\frac{1}{7}, \frac{1}{7})$, $A^T y^* = (\frac{1}{7}, \frac{1}{7})$입니다.
:::

:::example[이득이 모두 음수인 게임]
$A = \begin{pmatrix} -1 & -5 \\ -6 & -3 \end{pmatrix}$은 바로 앞의 예의 행렬의 모든 성분에서 $4$를 뺀 것이므로, (4)에 의해 게임의 값은 $\frac{1}{7} - 4 = -\frac{27}{7}$입니다. $Ax \le \mathbf{1}_2$, $x \ge 0$에서 $x_1 + x_2$를 최대화하는 문제는 $x = te_1$ ($t \ge 0$)이 모두 가능한 점이라 위로 유계가 아닙니다. (3)에서 $A > O$라는 조건을 그냥 뺄 수는 없습니다.
:::

:::counterexample[순수 전략만 쓸 때의 두 값]
$A = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$에서 두 사람이 순수 전략만 쓸 수 있다고 합시다. 행 쪽이 먼저 밝히면 행마다 가장 작은 수는 $-1$, $-2$이므로 행 쪽이 보장할 수 있는 것은 $-1$까지입니다. 열 쪽이 먼저 밝히면 열마다 가장 큰 수는 $3$, $1$이므로 열 쪽이 막을 수 있는 것은 $1$까지입니다. $-1 \ne 1$이라 (2)와 같은 등식이 성립하지 않습니다. 혼합 전략에서의 값 $\frac{1}{7}$은 둘 사이에 있습니다.
:::

## 역사와 맥락

이 정리는 폰 노이만이 1928년에 두 확률벡터의 집합 위의 $x^T Ay$에 대하여 처음 세웠습니다. 그 뒤로 더 일반적인 함수와 집합에 대한 최소최대 정리가 여럿 나왔습니다.

이 항목은 강 쌍대성에서 최소최대 정리를 얻습니다. 거꾸로 가는 길로는 단치히가 $A$, $b$, $c$로 만든 $B = -B^T$인 게임이 알려져 있습니다. 이 게임의 값은 (5)에 의해 $0$이고, 이 값을 보장하는 전략의 마지막 성분이 양수이면 그것으로 나누어 두 선형계획 문제의 최적해를 얻습니다. 마지막 성분이 $0$이고 그 자리의 이득도 $0$인 경우에는 이 방법이 아무것도 말해 주지 않으며, 이 빈틈은 단치히 자신이 적어 두었습니다.

## 확인 질문

:::check[(4)에서 $\lambda < 0$이면 게임의 값은 $\lambda v + \alpha$입니까?]
그렇지 않을 수 있습니다. $\lambda < 0$이면 크게 하려던 것과 작게 하려던 것이 뒤바뀝니다. $A = \begin{pmatrix} 0 & 1 \end{pmatrix}$은 $m = 1$, $n = 2$이고 열 쪽이 작은 쪽을 고르므로 값이 $0$입니다. $\lambda = -1$, $\alpha = 0$이면 $\begin{pmatrix} 0 & -1 \end{pmatrix}$이 되고 값은 $-1$입니다. 부호를 바꾸면서 자리도 바꾸면 (5)가 됩니다.
:::

:::check[증명에서 $B > O$는 어디에 쓰입니까?]
쌍대 문제에 가능한 점이 있다는 단계에 쓰입니다. 첫째 행의 성분이 모두 양수라는 것으로 그 점을 만들었고, 그래서 최적해가 있습니다. 첫째 행 대신 다른 행을 써도 되므로 모든 성분이 양수인 행이 하나만 있어도 이 단계는 됩니다. $\omega > 0$은 $A^T \hat{y} \ge \mathbf{1}_n$에서 나오므로 여기에는 성분의 부호를 쓰지 않습니다.
:::

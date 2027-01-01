---
title: 출생–사망 연쇄의 정착 확률
title_en: Fixation in Birth–Death Chains
aliases: [출생-사망 연쇄, 출생사망 연쇄, 이웃으로만 움직이는 연쇄의 흡수 확률, birth-death chain, fixation probability of a birth-death chain]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 한 단계에 이웃한 상태로만 움직이고 양 끝이 흡수 상태인 연쇄에서 위쪽 끝에 먼저 닿을 확률을 아래로 갈 확률과 위로 갈 확률의 비로 나타낸다. 비가 작아지면 그 확률이 커진다는 것과, 흡수까지의 평균 시간을 정하는 식도 보인다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, mathematical-induction, finite-product-of-reals, sum-over-a-finite-set, finite-sum-of-reals, series-indexed-from-zero, power-of-linear-map, stochastic-matrix, accessible-states, properties-of-probability, random-variable-and-its-distribution, expectation, first-hitting-path-space, absorbing-chain, absorption-is-certain, absorption-probabilities, boundary-value-problem-for-absorbing-chains, gamblers-ruin]
proof: full
sources:
  - ref: keller-ugurlu-moran-fixation
    loc: "1.1절 The classic Moran Process (pp.2–3, Figure 1), 1.1.1절 (pp.2–3), 1.1.2절 (p.3)"
    checked: original
    note: "p.2 는 모런 과정을 양 끝 0, n 이 흡수 상태인 출생–사망 과정이라 부르고 위와 아래로 갈 확률을 p+(j), p−(j) 로 쓴다. Figure 1(p.3)은 머무를 확률 1 − p+(j) − p−(j) 를 함께 그린 전이 그래프이다. 출처는 두 확률이 같은 경우(1.1.1절)와 비 p−/p+ 가 모든 상태에서 1/r 인 경우(1.1.2절)의 정착 확률을 마팅게일과 선택 정지 정리로 구한다. 이 항목의 (3)이 그 두 경우에 해당한다. 이 항목은 비가 상태마다 다른 경우까지 (2)로 쓰고, 흡수 연쇄의 경계값 문제의 해가 하나뿐이라는 것으로 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 요약의 과한 어림 표현, 흡수 상태 집합의 정의, 출처 메모의 절 번호를 고쳤다. 지휘자가 진술·증명과 반례의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
전이행렬과 상태는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 흡수 상태, 흡수 연쇄, $A_P$는 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, 첫 도달 경로 공간의 확률 $P_i^{A_P}$와 기댓값 $\mathbb{E}_i^{A_P}$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이다. 실수의 유한 곱과 빈 곱 $1$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 합 $\sum_{j=0}^{k}$와 빈 합 $\sum_{j=0}^{-1} = 0$은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다.

**출생–사망 연쇄.** $M$을 자연수라 하고, $1 \le i \le M - 1$인 정수 $i$마다 $p_i > 0$, $q_i > 0$, $p_i + q_i \le 1$인 실수 $p_i$, $q_i$가 정해져 있다고 하자. $(M + 1) \times (M + 1)$ 행렬 $P = (p_{k,l})$을 $p_{1,1} = p_{M+1,M+1} = 1$, $1 \le i \le M - 1$에서
$$
\begin{gathered}
p_{i+1,i+2} = p_i, \qquad p_{i+1,i} = q_i, \\
p_{i+1,i+1} = 1 - p_i - q_i
\end{gathered}
$$
이고 나머지 성분은 $0$이라고 정한다. 이 연쇄를 $(p_i)$, $(q_i)$의 **출생–사망 연쇄**(birth–death chain)라 한다. 아래첨자가 하나인 $p_i$는 위로 갈 확률이고 둘인 $p_{k,l}$은 행렬의 성분이다. 상태 $i + 1$은 어떤 것의 개수가 $i$인 것을 뜻하고, 개수는 한 단계에 하나 늘거나, 하나 줄거나, 그대로이며, $0$이나 $M$이 되면 멈춘다. $0 \le i \le M$인 정수 $i$에 대하여
$$
w_i = P_{i+1}^{A_P}(X_T = M + 1)
$$
로 쓰고, $i$에서 출발할 때의 **정착 확률**이라 한다. 또 $0 \le j \le M - 1$인 정수 $j$와 $0 \le i \le M$인 정수 $i$에 대하여
$$
\begin{gathered}
\rho_j = \frac{q_1}{p_1} \cdot \frac{q_2}{p_2} \cdots \frac{q_j}{p_j} \quad (\rho_0 = 1), \\
s_i = \sum_{j=0}^{i-1} \rho_j
\end{gathered}
$$
로 둔다.

다음이 성립한다.

1. (흡수 연쇄와 한 단계 평균)
   - (i) $P$는 전이행렬이고 흡수 연쇄이며 $A_P = \{1, M + 1\}$이다.
   - (ii) $u : \{0, \dots, M\} \to \mathbb{R}$가 함수이고 $1 \le i \le M - 1$이면
     $$
     \begin{aligned}
     &\sum_{j=0}^{M} p_{i+1,j+1}\, u(j) \\
     &\ = u(i) + p_i \bigl(u(i + 1) - u(i)\bigr) \\
     &\qquad - q_i \bigl(u(i) - u(i - 1)\bigr)
     \end{aligned}
     $$
     이다.
2. (정착 확률) $0 \le i \le M$이면 $w_i = \dfrac{s_i}{s_M}$이고, $P_{i+1}^{A_P}(X_T = 1) = 1 - w_i$이다.
3. (비가 일정한 경우) 실수 $\rho$가 있어 $1 \le k \le M - 1$인 모든 $k$에서 $\dfrac{q_k}{p_k} = \rho$이고 $\rho > 0$이면, $0 \le i \le M$에서
   $$
   w_i = \begin{cases} \dfrac{i}{M} & (\rho = 1), \\[1ex] \dfrac{1 - \rho^i}{1 - \rho^M} & (\rho \ne 1) \end{cases}
   $$
   이다.
4. (비교) $(p_i')$, $(q_i')$도 위의 조건을 만족하고 그 정착 확률이 $w_i'$이라 하자. $1 \le k \le M - 1$인 모든 $k$에서 $\dfrac{q_k'}{p_k'} \le \dfrac{q_k}{p_k}$이면 $0 \le i \le M$인 모든 $i$에서 $w_i \le w_i'$이다. 이에 더해 적어도 한 $k$에서 부등호가 $<$이면 $1 \le i \le M - 1$인 모든 $i$에서 $w_i < w_i'$이다.
5. (평균 시간을 정하는 식) $M \ge 2$이고 함수 $e : \{0, \dots, M\} \to \mathbb{R}$가 $e(0) = e(M) = 0$이며 $1 \le i \le M - 1$인 모든 $i$에서
   $$
   \begin{aligned}
   &p_i \bigl(e(i) - e(i + 1)\bigr) \\
   &\quad + q_i \bigl(e(i) - e(i - 1)\bigr) = 1
   \end{aligned}
   $$
   을 만족하면, $1 \le i \le M - 1$인 모든 $i$에서 $e(i) = \mathbb{E}_{i+1}^{A_P}(T)$이다.
:::

:::english
Transition matrices and states are as in the entry on probability vectors and transition matrices. Absorbing states, absorbing chains and $A_P$ are as in the entry on absorbing states and absorbing chains; the probability $P_i^{A_P}$ and expectation $\mathbb{E}_i^{A_P}$ on the first-hitting path space, the hitting time $T$ and the state reached $X_T$ are as in the entry on first-hitting path spaces. Finite products of real numbers and the empty product $1$ are as in the entry on finite products of real numbers, and the sum $\sum_{j=0}^{k}$ and the empty sum $\sum_{j=0}^{-1} = 0$ are as in the entry on sums of sequences indexed from zero.

**Birth–death chains.** Let $M$ be a natural number, and for each integer $i$ with $1 \le i \le M - 1$ let $p_i$, $q_i$ be real numbers with $p_i > 0$, $q_i > 0$ and $p_i + q_i \le 1$. Define an $(M + 1) \times (M + 1)$ matrix $P = (p_{k,l})$ by $p_{1,1} = p_{M+1,M+1} = 1$, by
$$
\begin{gathered}
p_{i+1,i+2} = p_i, \qquad p_{i+1,i} = q_i, \\
p_{i+1,i+1} = 1 - p_i - q_i
\end{gathered}
$$
for $1 \le i \le M - 1$, and by setting all other entries to $0$. This chain is called the **birth–death chain** of $(p_i)$, $(q_i)$. With a single subscript, $p_i$ is the probability of moving up; with two subscripts, $p_{k,l}$ is a matrix entry. State $i + 1$ means that the number of some objects is $i$; in one step this number goes up by one, goes down by one, or stays the same, and it stops when it becomes $0$ or $M$. For an integer $i$ with $0 \le i \le M$ write
$$
w_i = P_{i+1}^{A_P}(X_T = M + 1)
$$
and call it the **fixation probability** starting from $i$. For integers $j$ with $0 \le j \le M - 1$ and $i$ with $0 \le i \le M$ put
$$
\begin{gathered}
\rho_j = \frac{q_1}{p_1} \cdot \frac{q_2}{p_2} \cdots \frac{q_j}{p_j} \quad (\rho_0 = 1), \\
s_i = \sum_{j=0}^{i-1} \rho_j.
\end{gathered}
$$

The following hold.

1. (Absorbing chain and one-step averages)
   - (i) $P$ is a transition matrix and an absorbing chain, and $A_P = \{1, M + 1\}$.
   - (ii) If $u : \{0, \dots, M\} \to \mathbb{R}$ is a function and $1 \le i \le M - 1$, then
     $$
     \begin{aligned}
     &\sum_{j=0}^{M} p_{i+1,j+1}\, u(j) \\
     &\ = u(i) + p_i \bigl(u(i + 1) - u(i)\bigr) \\
     &\qquad - q_i \bigl(u(i) - u(i - 1)\bigr).
     \end{aligned}
     $$
2. (Fixation probability) If $0 \le i \le M$, then $w_i = \dfrac{s_i}{s_M}$ and $P_{i+1}^{A_P}(X_T = 1) = 1 - w_i$.
3. (Constant ratio) If there is a real number $\rho > 0$ with $\dfrac{q_k}{p_k} = \rho$ for all $k$ with $1 \le k \le M - 1$, then for $0 \le i \le M$
   $$
   w_i = \begin{cases} \dfrac{i}{M} & (\rho = 1), \\[1ex] \dfrac{1 - \rho^i}{1 - \rho^M} & (\rho \ne 1). \end{cases}
   $$
4. (Comparison) Let $(p_i')$, $(q_i')$ also satisfy the conditions above, with fixation probabilities $w_i'$. If $\dfrac{q_k'}{p_k'} \le \dfrac{q_k}{p_k}$ for all $k$ with $1 \le k \le M - 1$, then $w_i \le w_i'$ for all $i$ with $0 \le i \le M$. If moreover the inequality is strict for at least one $k$, then $w_i < w_i'$ for all $i$ with $1 \le i \le M - 1$.
5. (Equations determining the mean time) Let $M \ge 2$. If a function $e : \{0, \dots, M\} \to \mathbb{R}$ satisfies $e(0) = e(M) = 0$ and
   $$
   \begin{aligned}
   &p_i \bigl(e(i) - e(i + 1)\bigr) \\
   &\quad + q_i \bigl(e(i) - e(i - 1)\bigr) = 1
   \end{aligned}
   $$
   for all $i$ with $1 \le i \le M - 1$, then $e(i) = \mathbb{E}_{i+1}^{A_P}(T)$ for all $i$ with $1 \le i \le M - 1$.
:::

## 직관

계단을 한 칸씩 오르내리는 사람을 생각합시다. 칸마다 올라갈 확률과 내려갈 확률이 다르고, 가만히 서 있을 수도 있습니다. 맨 아래나 맨 위에 닿으면 멈춥니다. 맨 위에 먼저 닿을 확률은 얼마일까요?

답은 계단의 높이를 다시 재는 것입니다. 올라가기 어려운 칸은 높고 쉬운 칸은 낮다고 여겨, 평균으로는 높이가 변하지 않게 만듭니다. 그러려면 칸 $i$에서 위쪽 단의 높이에 $p_i$를 곱한 것과 아래쪽 단의 높이에 $q_i$를 곱한 것이 같아야 합니다. 곧 위쪽 단은 아래쪽 단의 $\frac{q_i}{p_i}$배입니다. 첫 단을 $1$로 두면 $j + 1$번째 단의 높이가 $\rho_j$이고, $s_i$는 칸 $i$까지의 높이입니다. 새로 잰 높이에서는 공정한 걸음이므로 맨 위에 먼저 닿을 확률은 높이의 비 $s_i / s_M$입니다.

식에는 비 $\frac{q_i}{p_i}$만 나옵니다. 어느 칸에서 오래 머물러도 떠날 때의 방향의 비가 같으면 정착 확률은 그대로입니다. 달라지는 것은 시간이고, (5)의 식에는 $p_i$와 $q_i$의 크기가 그대로 들어갑니다. 비가 모든 칸에서 같고 머무르지 않는 경우, 곧 $p_i + q_i = 1$인 경우가 [[gamblers-ruin|도박꾼의 파산]]입니다. 이름이 비슷한 [[birth-death-process|출생–사망 과정]]은 연속한 시간에서 움직이는 것이고, 여기의 연쇄는 시간을 한 단계씩 셉니다.

## 증명

:::idea
$s_i$는 한 단계 평균과 같은 함수이다. 흡수 연쇄에서 이런 함수의 값은 흡수 상태에서의 값의 평균이므로, $s_0 = 0$과 $s_M$에서 정착 확률을 읽는다. (4)는 $1$을 정착 확률로 나눈 수를 $\rho_j$의 비로 적어 항마다 견준다. (5)는 경계값 문제의 해가 하나뿐이라는 것이다.
:::

:::hint
$p_i(u(i+1) - u(i)) = q_i(u(i) - u(i-1))$을 만족하는 $u$를 $u(0) = 0$, $u(1) = 1$에서 시작해 차례로 구해 보세요.
:::

:::hint
(4)에서는 $s_M = s_i + (\rho_i + \cdots + \rho_{M-1})$로 나누고, $l < i \le j$인 $l$, $j$마다 $\rho_j / \rho_l$이 어떤 비들의 곱인지 보세요.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다. $0 \le j \le M$에서 정해진 항 $c_j$의 합 $\sum_{j=0}^{M} c_j$는 정의에 의해 $\sum_{k=1}^{M+1} c_{k-1}$이고, 유한 합 항목의 (2)의 (i)에 의해 $\{1, \dots, M + 1\}$ 위의 합이다.

**(1)의 증명.** (ii) $i + 1$번째 행에서 $0$이 아닐 수 있는 성분은 서로 다른 세 열 $i$, $i + 1$, $i + 2$에만 있다. 유한 합 항목의 (5)와 (1)의 (iii)에 의해 왼쪽은
$$
\begin{aligned}
&q_i\, u(i - 1) + (1 - p_i - q_i)\, u(i) \\
&\quad + p_i\, u(i + 1)
\end{aligned}
$$
이고, 이것을 정리하면 진술의 식이다.

(i) 성분은 모두 $0$ 이상이다. 첫째 행과 $(M + 1)$번째 행의 합은 $1$이고, $1 \le i \le M - 1$이면 (ii)를 상수함수 $1$에 써서 $i + 1$번째 행의 합은 $1$이다. 따라서 $P$는 전이행렬이다. $1$과 $M + 1$은 흡수 상태이고, $1 \le i \le M - 1$이면 $1 - p_i - q_i < 1$이므로 $i + 1$은 흡수 상태가 아니다. 곧 $A_P = \{1, M + 1\}$이다. [[accessible-states|갈 수 있는 상태]]의 (5)의 (i)에 의해 $1$과 $M + 1$에서 $A_P$에 갈 수 있다. $1 \le i \le M - 1$이면 $P^1 = P$([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii))이고 $p_{i+1,i} = q_i > 0$이므로 $i + 1$에서 $i$로 갈 수 있다. $i$에서 $A_P$에 갈 수 있으면 갈 수 있는 상태의 (5)의 (iv)에 의해 $i + 1$에서도 갈 수 있으므로, [[mathematical-induction|수학적 귀납법]]에 의해 모든 상태에서 $A_P$에 갈 수 있다. 따라서 $P$는 흡수 연쇄이다.

**(2)의 증명.** 모든 비 $q_k / p_k$가 양수이므로, 끝항 떼기([[finite-product-of-reals|실수의 유한 곱]]의 (1))와 귀납법에 의해 $\rho_j > 0$이다. $M \ge 1$이므로 $s_M \ge \rho_0 = 1 > 0$이다.

$M = 1$이면 상태 $1$과 $2$가 모두 흡수 상태이다. [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (5)의 (i)과 (ii)에 의해 흡수 상태 $a'$에서 출발할 때 $X_T = a$일 확률은 $a = a'$이면 $1$, 아니면 $0$이므로 $w_0 = 0$, $w_1 = 1$이다. $s_0 = 0$이고 $s_1 = 1$이므로 식이 성립한다.

$M \ge 2$라 하자. $1 \le i \le M - 1$이면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (2)와 (4)에 의해 $s_{i+1} - s_i = \rho_i$, $s_i - s_{i-1} = \rho_{i-1}$이고, 끝항 떼기에 의해 $\rho_i = \rho_{i-1}\, q_i / p_i$이므로 $p_i \rho_i = q_i \rho_{i-1}$이다. 따라서 (1)의 (ii)에 의해 $\sum_{j=0}^{M} p_{i+1,j+1}\, s_j = s_i$이다. $i = 0$과 $i = M$에서는 $i + 1$이 흡수 상태이므로 같은 등식이 성립한다. 곧 상태 $k$에서의 값이 $s_{k-1}/s_M$인 함수 $v$는 모든 상태 $k$에서 $v(k) = \sum_{l=1}^{M+1} p_{k,l}\, v(l)$을 만족한다. 일시 상태가 있으므로 [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]의 (4)의 (ii)에 의해 모든 상태 $k$에서 $v(k) = \mathbb{E}_k^{A_P}(v(X_T))$이다. 첫 도달 경로 공간의 (1)의 (i)에 의해 $X_T$의 값은 $1$이나 $M + 1$이고 $v(1) = 0$, $v(M + 1) = 1$이므로, $v(X_T)$는 사건 $X_T = M + 1$의 [[random-variable-and-its-distribution|지시확률변수]]이다. [[expectation|기댓값]]의 (4)에 의해 $v(k) = P_k^{A_P}(X_T = M + 1)$이고, $k = i + 1$로 두면 $w_i = s_i / s_M$이다.

두 경우 모두 $X_T$의 값은 $1$이나 $M + 1$이므로 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P_{i+1}^{A_P}(X_T = 1) = 1 - w_i$이다.

**(3)의 증명.** 실수의 유한 곱의 (4)에 의해 $\rho_j = \rho^j$이므로 $s_i = \sum_{j=0}^{i-1} \rho^j$이다. 0부터 번호가 붙은 수열의 합의 (13)의 (i)에 의해 $\rho = 1$이면 $s_i = i$이고, $\rho \ne 1$이면 $s_i = \frac{1 - \rho^i}{1 - \rho}$이다. $\rho \ne 1$이면 $\rho > 0$이고 $M \ge 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $\rho^M \ne 1$이다. (2)에 넣으면 진술의 식이다.

**(4)의 증명.** $(p_i')$, $(q_i')$의 $\rho_j$, $s_i$를 $\rho_j'$, $s_i'$으로 쓴다. $i = 0$이면 (2)에 의해 $w_0 = w_0' = 0$이고, $i = M$이면 $w_M = w_M' = 1$이다. $1 \le i \le M - 1$이라 하고
$$
d_i = \sum_{j=i}^{M-1} \rho_j, \qquad d_i' = \sum_{j=i}^{M-1} \rho_j'
$$
로 두자. 0부터 번호가 붙은 수열의 합의 (3)과 (4)에 의해 $s_M = s_i + d_i$, $s_M' = s_i' + d_i'$이다. $s_M > 0$, $s_M' > 0$이므로 $w_i \le w_i'$인 것은 정확히 $s_i (s_i' + d_i') \le s_i' (s_i + d_i)$일 때, 곧 $s_i d_i' \le s_i' d_i$일 때이고, $<$에 대해서도 같다.

$0 \le l \le i - 1$, $i \le j \le M - 1$인 정수 $l$, $j$를 생각하자. $k = l + 1, \dots, j$에서의 비 $q_k / p_k$의 곱을 $g$, $q_k' / p_k'$의 곱을 $g'$이라 하면, 실수의 유한 곱의 (2)에 의해 $\rho_j = \rho_l\, g$, $\rho_j' = \rho_l'\, g'$이다. 모든 비가 양수이고 $q_k'/p_k' \le q_k/p_k$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)을 인수의 개수에 대한 귀납법으로 쓰면 $g' \le g$이다. 따라서
$$
\rho_l\, \rho_j' = \rho_l\, \rho_l'\, g' \le \rho_l\, \rho_l'\, g = \rho_l'\, \rho_j
$$
이다. 이 부등식을 모든 $(l, j)$에 대해 더하면 유한 합 항목의 (8)과 (4)의 (ii)에 의해 $s_i d_i' \le s_i' d_i$이다. 그러므로 $w_i \le w_i'$이다.

이제 $q_k'/p_k' < q_k/p_k$인 $k$가 있다고 하자. $l = \min\{k, i\} - 1$, $j = \max\{k, i\}$로 두면 $0 \le l \le i - 1$, $i \le j \le M - 1$이고 $l + 1 \le k \le j$이다. 이 $(l, j)$에서는 $g$와 $g'$에서 $k$번째 비를 떼어 내면(실수의 유한 곱의 (6)) 나머지 곱 $c$, $c'$이 $0 < c' \le c$를 만족하므로 $g' = c'\, \frac{q_k'}{p_k'} \le c\, \frac{q_k'}{p_k'} < c\, \frac{q_k}{p_k} = g$이고, $\rho_l\, \rho_j' < \rho_l'\, \rho_j$이다. 다른 $(l, j)$에서는 $\le$가 성립하므로, 유한 합 항목의 (5)의 (ii)로 이 $(l, j)$의 항을 떼어 견주면 $s_i d_i' < s_i' d_i$, 곧 $w_i < w_i'$이다.

**(5)의 증명.** (1)의 (ii)와 가정에 의해 $1 \le i \le M - 1$이면 $\sum_{j=0}^{M} p_{i+1,j+1}\, e(j) = e(i) - 1$이다. $e(0) = e(M) = 0$이므로 상태 $i + 1$에서의 값이 $e(i)$인 일시 상태 위의 함수 $f$는 모든 일시 상태 $x$에서
$$
f(x) = \sum_{x' \notin A_P} p_{x,x'}\, f(x') + 1
$$
을 만족한다. 곧 $f$는 $g = 0$, $h = 1$인 경계값 문제의 해이다. [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $A_P$는 흡수 연쇄의 경계값 문제의 가정을 만족하므로 그 (1)과 (3)에 의해 $f(x) = \mathbb{E}_x^{A_P}(T)$이고, $x = i + 1$로 두면 진술의 식이다.
:::

## 예시와 반례

:::example[칸마다 비가 다른 연쇄]
$M = 4$이고 $(p_1, p_2, p_3) = (\frac{1}{2}, \frac{1}{3}, \frac{1}{4})$, $(q_1, q_2, q_3) = (\frac{1}{4}, \frac{1}{3}, \frac{1}{2})$이라 합시다. 비는 차례로 $\frac{1}{2}$, $1$, $2$이므로
$$
\begin{aligned}
(\rho_0, \rho_1, \rho_2, \rho_3) &= (1, \tfrac{1}{2}, \tfrac{1}{2}, 1), \\
(s_1, s_2, s_3, s_4) &= (1, \tfrac{3}{2}, 2, 3)
\end{aligned}
$$
입니다. (2)에 의해 정착 확률은 $w_1 = \frac{1}{3}$, $w_2 = \frac{1}{2}$, $w_3 = \frac{2}{3}$입니다. 가운데에서 출발하면 반반이지만, $w_1$은 공정한 걸음의 $\frac{1}{4}$보다 큽니다.
:::

:::example[자주 머무르면 시간만 길어지는 경우]
$M = 3$이고 $p_1 = p_2 = q_1 = q_2 = \frac{1}{4}$이면 한 단계에 확률 $\frac{1}{2}$로 머무릅니다. $e(0) = e(3) = 0$, $e(1) = e(2) = 4$는 $\frac{1}{4}(4 - 4) + \frac{1}{4}(4 - 0) = 1$을 만족하므로 (5)에 의해 흡수까지의 평균 시간은 $4$입니다. 머무르지 않고 $p_i = q_i = \frac{1}{2}$인 걸음에서는 [[gamblers-ruin|도박꾼의 파산]]의 (3)에 의해 $1 \cdot 2 = 2$입니다. 정착 확률은 두 경우 모두 (3)에 의해 $\frac{1}{3}$, $\frac{2}{3}$입니다.
:::

:::counterexample[위로 갈 확률이 커졌는데 정착 확률은 작아지는 예]
$M = 2$에서 $p_1 = \frac{1}{4}$, $q_1 = \frac{1}{8}$이면 비는 $\frac{1}{2}$이고 $w_1 = \frac{1}{1 + 1/2} = \frac{2}{3}$입니다. $p_1' = \frac{1}{2}$, $q_1' = \frac{1}{2}$로 바꾸면 위로 갈 확률은 두 배가 되었지만 비가 $1$로 커져서 $w_1' = \frac{1}{2}$입니다. (4)가 견주는 것은 위로 갈 확률이 아니라 비입니다.
:::

## 확인 질문

:::check[M = 3 에서 두 비가 2 와 1/2 일 때, 순서를 바꾸면 1 에서 출발한 정착 확률이 달라지는가?]
달라집니다. $w_1 = \frac{1}{1 + \rho_1 + \rho_2}$입니다. $\frac{q_1}{p_1} = 2$, $\frac{q_2}{p_2} = \frac{1}{2}$이면 $\rho_1 = 2$, $\rho_2 = 1$이어서 $w_1 = \frac{1}{4}$입니다. 순서를 바꾸면 $\rho_1 = \frac{1}{2}$, $\rho_2 = 1$이어서 $w_1 = \frac{2}{5}$입니다. 출발한 칸에서 내려가기 쉬운 쪽이 더 불리합니다.
:::

:::check[M = 2 이면 정착 확률과 평균 시간은 어떻게 되는가?]
$w_1 = \frac{1}{1 + q_1/p_1} = \frac{p_1}{p_1 + q_1}$이고, 이것은 떠난다는 조건에서 위로 갈 확률입니다. (5)의 식은 $e(0) = e(2) = 0$이므로 $(p_1 + q_1)\, e(1) = 1$이고, 평균 시간은 $\frac{1}{p_1 + q_1}$입니다. 한 단계에 떠날 확률이 $p_1 + q_1$이므로 처음 떠날 때까지의 시행 횟수의 평균과 같습니다.
:::

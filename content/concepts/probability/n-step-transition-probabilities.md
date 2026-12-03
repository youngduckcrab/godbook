---
title: n 단계 전이확률
title_en: n-Step Transition Probabilities
aliases: [n단계 전이확률, 여러 단계의 전이확률, 시각 n 의 분포, n-step transition probability, distribution at time n]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 처음 분포 u, 전이행렬 P 의 마르코프 연쇄에서 시각 n 에 상태 j 에 있을 확률이 uPⁿ 의 j 번째 성분이고, 시각 a 에 i 에 있다는 조건 아래 n 단계 뒤에 j 에 있을 확률이 Pⁿ 의 (i, j) 성분이며, 두 시각과 세 시각의 상태가 함께 일어날 확률이 거듭제곱의 성분의 곱이라는 것을 증명한다.
requires: [real-number-arithmetic, finite-sum-of-reals, order-properties-of-reals, matrix, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, discrete-probability-space, properties-of-probability, conditional-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 소절 Transition Matrix (p.406–407), Theorem 11.1 (p.407), Theorem 11.2 와 그 뒤 문단 (p.409), Example 11.3, 11.4 (p.409); 11.1절 연습문제 17, 18 (p.415); 11.3절 연습문제 5 (p.443); 11.5절 소절 Reversibility (p.463)
    checked: original
    note: "출처 Theorem 11.1(p.407)은 'The ijth entry p_ij^(n) of the matrix P^n gives the probability that the Markov chain, starting in state s_i, will be in state s_j after n steps' 이고, Theorem 11.2(p.409)는 처음 분포가 확률벡터 u 일 때 n 단계 뒤에 s_i 에 있을 확률이 u^(n) = uP^n 의 i 번째 성분이라는 것이다. 두 정리의 증명은 연습문제 17, 18(p.415)로 미루고, Theorem 11.1 앞(p.406–407)에서 오즈의 날씨로 p_13^(2) = p_11 p_13 + p_12 p_23 + p_13 p_33 을 내일의 날씨로 나눈 세 사건의 확률의 합으로 설명한 뒤 'The following general theorem is easy to prove by using the above observation and induction' 이라고 한다. (1)은 Theorem 11.2 이고, 출처 Example 11.3(p.409)은 이것으로 오즈의 날씨의 u^(3) 을 계산한다. (2)는 Theorem 11.1 을 시각 0 에서 시작하는 것에서 아무 시각 a 에서 시작하는 것으로 넓혀, 시각 a 에 i 에 있다는 조건부 확률로 진술한 것이다. (3)의 둘째 등식에서 중간 시각의 상태 k 로 나누는 것은 출처 p.406 이 시각 2 의 날씨를 내일의 날씨로 나눈 것과 같은 발상이다. 증명은 경로 공간 위에서 경로를 자르는 이 사이트의 방법으로 썼다. 반례 '시간을 거꾸로 한 조건부 확률' 의 계산은 출처 11.5절 소절 Reversibility(p.463)가 P(X_{n−1} = j | X_n = i) = P(X_{n−1} = j)p_ji / P(X_n = i) 로 거꾸로 본 전이확률을 계산하고 'In general, this will depend upon n' 이라고 적는 것과 같은 계산이다. 예시 '두 상태 연쇄의 두 시각 확률' 의 P 는 출처 Example 11.4(p.409)의 두 상태 행렬에서 a = 1/4, b = 1/2 로 둔 것이고 11.3절 연습문제 5(a)(p.443)의 행렬과 같다. 확인 질문 '(1)에서 u 가 i 에 몰린 확률벡터이면 무엇을 얻는가?' 는 Theorem 11.2 뒤 문단(p.409)의 'we simply choose u to be the probability vector with ith entry equal to 1 and all other entries equal to 0' 과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 note 의 '11장은 표본공간을 따로 세우지 않는다'를 Grinstead 11장(pp.405–470)에서 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P_m$, 조건부 확률 $P_m(E \mid F)$, 마르코프 연쇄, 처음 분포, 쉼표로 늘어놓은 조건의 기호는 [[markov-chain|마르코프 연쇄]]의 것이고, 전이행렬, 확률벡터, 줄여 쓴 성분 $(uP)_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이며, 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 실수의 유한 합 $\sum_{k=1}^{r}$은 [[finite-sum-of-reals]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고, $r$은 자연수, $N$은 $0$ 이상인 정수, $X_0, \dots, X_N$은 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$($r \times r$)의 마르코프 연쇄이며, $i$, $j$, $k$는 상태이다.

다음이 성립한다.

1. (한 시각의 분포) $0 \le n \le N$인 정수 $n$에서 $P_m(X_n = j) = (uP^n)_j$이다. 여기서 $uP^n$은 확률벡터이다.
2. ($n$ 단계 전이확률) $a$, $n$이 $0$ 이상인 정수이고 $a + n \le N$이며 $P_m(X_a = i) > 0$이면
   $$
   \begin{aligned}
   &P_m(X_{a+n} = j \mid X_a = i) \\
   &\quad = (P^n)_{i,j}
   \end{aligned}
   $$
   이다. 이 값은 $a$와 $u$에 따라 달라지지 않는다.
3. (세 시각) $a$, $b$, $c$가 $0 \le a \le b \le c \le N$인 정수이면
   $$
   \begin{aligned}
   &P_m(X_a = i, X_b = k, X_c = j) \\
   &\quad = (uP^a)_i \, (P^{b-a})_{i,k} \, (P^{c-b})_{k,j}
   \end{aligned}
   $$
   이며
   $$
   \begin{aligned}
   &P_m(X_a = i, X_c = j) \\
   &\quad = \sum_{k=1}^{r} P_m(X_a = i, \\
   &\qquad\qquad X_b = k, X_c = j)
   \end{aligned}
   $$
   이다.
4. (두 시각) $a$, $b$가 $0 \le a \le b \le N$인 정수이면
   $$
   \begin{aligned}
   &P_m(X_a = i, X_b = j) \\
   &\quad = (uP^a)_i \, (P^{b-a})_{i,j}
   \end{aligned}
   $$
   이다. 특히 $a = b$이면 이 값은 $i = j$일 때 $(uP^a)_j$이고 $i \ne j$일 때 $0$이다.
:::

:::english
Discrete probability spaces, the probability $P_m$, conditional probabilities $P_m(E \mid F)$, Markov chains, initial distributions and the comma notation for conditions are as in the entry on Markov chains; transition matrices, probability vectors and the abbreviated entries $(uP)_j$ are as in the entry on probability vectors and transition matrices; $P^n$ is the matrix power. Below, $(\Omega, m)$ is a discrete probability space, $r$ is a natural number, $N$ is a nonnegative integer, $X_0, \dots, X_N$ is a Markov chain on $(\Omega, m)$ with initial distribution $u$ and ($r \times r$) transition matrix $P$, and $i$, $j$, $k$ are states.

The following hold.

1. (Distribution at one time) For every integer $n$ with $0 \le n \le N$, $P_m(X_n = j) = (uP^n)_j$. Here $uP^n$ is a probability vector.
2. ($n$-step transition probabilities) If $a$, $n$ are nonnegative integers with $a + n \le N$ and $P_m(X_a = i) > 0$, then
   $$
   \begin{aligned}
   &P_m(X_{a+n} = j \mid X_a = i) \\
   &\quad = (P^n)_{i,j}.
   \end{aligned}
   $$
   This value depends neither on $a$ nor on $u$.
3. (Three times) If $a$, $b$, $c$ are integers with $0 \le a \le b \le c \le N$, then
   $$
   \begin{aligned}
   &P_m(X_a = i, X_b = k, X_c = j) \\
   &\quad = (uP^a)_i \, (P^{b-a})_{i,k} \, (P^{c-b})_{k,j},
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &P_m(X_a = i, X_c = j) \\
   &\quad = \sum_{k=1}^{r} P_m(X_a = i, \\
   &\qquad\qquad X_b = k, X_c = j).
   \end{aligned}
   $$
4. (Two times) If $a$, $b$ are integers with $0 \le a \le b \le N$, then
   $$
   \begin{aligned}
   &P_m(X_a = i, X_b = j) \\
   &\quad = (uP^a)_i \, (P^{b-a})_{i,j}.
   \end{aligned}
   $$
   In particular, if $a = b$ this value is $(uP^a)_j$ when $i = j$ and $0$ when $i \ne j$.
:::

## 직관

시각 $n$에 상태 $j$에 있는 경로는 어디에서 시작했든 시각 $n$에 $j$에 닿는 경로입니다. 처음 상태가 $l$인 것끼리 모으면 그 확률의 합은 $u_l$과, $l$에서 $j$로 가는 $n$단계 경로의 곱의 합 $(P^n)_{l,j}$의 곱이고, 이것을 $l$에 대해 더한 것이 $(uP^n)_j$입니다((1)). 전이확률이 단계마다 같으므로, 시각 $a$에 $i$에 있다는 것을 알면 그 뒤 $n$ 단계는 $i$에서 새로 시작한 연쇄처럼 움직이고, 그래서 $n$ 단계 뒤의 확률은 $a$에 상관없이 $(P^n)_{i,j}$입니다((2)).

(3)의 두 등식을 함께 쓰면 $k$에 대해 더한 $\sum_k (P^{b-a})_{i,k} (P^{c-b})_{k,j}$에 $(uP^a)_i$를 곱한 것이 (4)의 $(uP^a)_i (P^{c-a})_{i,j}$와 같습니다. 이것은 행렬의 등식 $P^{c-a} = P^{b-a} P^{c-b}$를 "$i$에서 $j$로 $c - a$ 단계에 가는 것을 중간 시각 $b$의 상태로 나눈다"는 말로 읽은 것입니다.

조건의 방향은 바꿀 수 없습니다. 시각 $a$에 $i$였다는 조건 아래 나중의 확률은 $P^n$의 성분이지만, 나중 시각의 상태를 조건으로 앞 시각의 상태를 묻는 확률은 처음 분포에 따라 달라지고 $P$의 성분과 같지 않을 수 있습니다(반례).

## 증명

:::idea
연쇄에 대한 확률은 경로 공간에서의 확률과 같다(마르코프 연쇄 항목의 (1)). 경로 공간에서 마지막 시각 뒤를 잘라 내고(주변 일치), 필요한 시각에서 경로를 잘라 앞부분과 뒷부분의 확률의 곱으로 쓴 뒤, 각 부분의 마지막 상태의 확률을 거듭제곱의 성분으로 바꾼다.
:::

:::proof
[[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]은 경로 공간으로 줄여 부른다. 여러 시각의 상태에 대한 사건은 경로 함수 $\hat{X}$가 $\Omega_N$의 어떤 부분집합에 든다는 사건이므로, [[markov-chain|마르코프 연쇄]]의 (1)의 (i)에 의해 그 확률은 그 부분집합의 $P_{u,N}$ 확률이다. 예를 들어 $\{X_n = j\} = \{\hat{X} \in B\}$, $B = \{\omega \in \Omega_N : \omega(n) = j\}$이다. 또 $0 \le d \le N$이고 $B$의 조건이 시각 $d$ 이하의 값에만 걸려 있어 $B = \{\omega \in \Omega_N : \omega|_{\{0, \dots, d\}} \in B'\}$($B' \subseteq \Omega_d$)로 쓰이면, 경로 공간의 (3)의 (ii)에 의해 $P_{u,N}(B) = P_{u,d}(B')$이다.

**보조 사실.** $v$가 확률벡터이고 $0 \le a \le b$인 정수 $a$, $b$와 상태 $i$, $j$에 대하여
$$
\begin{aligned}
&P_{v,b}(\{\gamma \in \Omega_b : \gamma(a) = i,\ \gamma(b) = j\}) \\
&\quad = (vP^a)_i \, (P^{b-a})_{i,j}
\end{aligned}
$$
이다. 왼쪽의 집합은 경로 공간의 (4)의 (iii)에서 $E = \{\alpha \in \Omega_a : \alpha(a) = i\}$, $F = \{\beta \in \Omega_{b-a} : \beta(b - a) = j\}$로 둔 $G$이다. $(\operatorname{sh}_a \gamma)(b - a) = \gamma(b)$이기 때문이다. 따라서 그 확률은 $P_{v,a}(E) \, P_{i,b-a}(F)$이고, 경로 공간의 (5)에 의해 $P_{v,a}(E) = (vP^a)_i$, $P_{i,b-a}(F) = (P^{b-a})_{i,j}$이다.

**(1)의 증명.** 위의 첫 문단에서 $d = n$, $B' = \{\gamma \in \Omega_n : \gamma(n) = j\}$로 두면 $P_m(X_n = j) = P_{u,n}(B')$이고, 경로 공간의 (5)에 의해 이것은 $(uP^n)_j$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (3)에 의해 $uP^n$은 확률벡터이다.

**(4)의 증명.** $\{X_a = i\} \cap \{X_b = j\} = \{\hat{X} \in B\}$, $B = \{\omega \in \Omega_N : \omega(a) = i,\ \omega(b) = j\}$이다. $d = b$로 두어 첫 문단을 쓰면 확률은 $P_{u,b}(\{\gamma \in \Omega_b : \gamma(a) = i,\ \gamma(b) = j\})$이고, 보조 사실에 의해 $(uP^a)_i (P^{b-a})_{i,j}$이다. $a = b$이면 $P^0 = I_r$이므로 $(P^0)_{i,j}$는 $i = j$일 때 $1$, $i \ne j$일 때 $0$이다.

**(3)의 증명.** 첫 등식: 사건은 $\{\hat{X} \in B\}$, $B = \{\omega \in \Omega_N : \omega(a) = i,\ \omega(b) = k,\ \omega(c) = j\}$이고, $d = c$로 두면 그 확률은 $P_{u,c}(B')$, $B' = \{\gamma \in \Omega_c : \gamma(a) = i,\ \gamma(b) = k,\ \gamma(c) = j\}$이다. 경로 공간의 (4)의 (iii)을 시각 $b$, 상태 $k$와
$$
\begin{aligned}
&E = \{\alpha \in \Omega_b : \alpha(a) = i,\ \alpha(b) = k\}, \\
&F = \{\beta \in \Omega_{c-b} : \beta(c - b) = j\}
\end{aligned}
$$
에 쓰면($\gamma$의 시각 $a$, $b$의 값은 $\gamma|_{\{0, \dots, b\}}$의 값이고 $(\operatorname{sh}_b \gamma)(c - b) = \gamma(c)$이므로 $B'$이 그 $G$이다) $P_{u,c}(B') = P_{u,b}(E) \, P_{k,c-b}(F)$이다. 보조 사실에 의해 $P_{u,b}(E) = (uP^a)_i (P^{b-a})_{i,k}$이고 경로 공간의 (5)에 의해 $P_{k,c-b}(F) = (P^{c-b})_{k,j}$이다.

둘째 등식: $\xi \in \Omega$마다 $X_b(\xi)$는 상태 하나이므로, $k = 1, \dots, r$에 대한 사건 $A_k = \{X_a = i\} \cap \{X_b = k\} \cap \{X_c = j\}$들은 서로소이고 그 합집합은 $\{X_a = i\} \cap \{X_c = j\}$이다. [[properties-of-probability|확률의 성질]]의 (3)에 의해 둘째 등식이 성립한다.

**(2)의 증명.** (1)에 의해 $P_m(X_a = i) = (uP^a)_i$이고 이것은 가정에 의해 양수이다. (4)를 $b = a + n$에 쓰면 $P_m(X_a = i, X_{a+n} = j) = (uP^a)_i (P^n)_{i,j}$이므로, [[conditional-probability|조건부 확률]]의 정의에 의해
$$
\begin{aligned}
&P_m(X_{a+n} = j \mid X_a = i) \\
&\quad = \frac{(uP^a)_i (P^n)_{i,j}}{(uP^a)_i} = (P^n)_{i,j}
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]).
:::

## 예시와 반례

:::example[두 상태 연쇄의 두 시각 확률]
$P = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$, $u = \bigl(\tfrac{1}{3}, \tfrac{2}{3}\bigr)$의 마르코프 연쇄 $X_0, X_1, X_2$에서 $uP = \bigl(\tfrac{7}{12}, \tfrac{5}{12}\bigr)$, $P^2 = \begin{pmatrix} \tfrac{11}{16} & \tfrac{5}{16} \\ \tfrac{5}{8} & \tfrac{3}{8} \end{pmatrix}$입니다. (4)에 의해 $P_m(X_1 = 2, X_2 = 1) = (uP)_2 \, p_{2,1} = \tfrac{5}{12} \cdot \tfrac{1}{2} = \tfrac{5}{24}$이고, (2)에 의해 $P_m(X_2 = 1 \mid X_0 = 1) = (P^2)_{1,1} = \tfrac{11}{16}$입니다. 경로 공간 $(\Omega_2, m_{u,2})$에서 직접 세면 시각 $1$에 $2$, 시각 $2$에 $1$인 경로는 $1, 2, 1$과 $2, 2, 1$이고 확률은 $\tfrac{2}{48} + \tfrac{8}{48} = \tfrac{5}{24}$로 같습니다.
:::

:::counterexample[시간을 거꾸로 한 조건부 확률]
위 연쇄에서 나중 시각의 상태를 조건으로 앞 시각을 물으면 $P$의 성분이 나오지 않습니다. (4)와 (1)에 의해
$$
\begin{aligned}
&P_m(X_0 = 1 \mid X_1 = 2) \\
&\quad = \frac{u_1 \, p_{1,2}}{(uP)_2} = \frac{\tfrac{1}{12}}{\tfrac{5}{12}} = \frac{1}{5}
\end{aligned}
$$
이지만 $p_{2,1} = \tfrac{1}{2}$입니다. (2)는 조건이 앞 시각에 있을 때만 말합니다.
:::

## 확인 질문

:::check[n = 0 이면 (2)는 무엇을 말하는가?]
$P^0 = I_r$이므로 $P_m(X_a = j \mid X_a = i)$가 $j = i$이면 $1$, $j \ne i$이면 $0$이라는 것입니다. 시각 $a$에 $i$에 있다는 조건 아래 같은 시각에 $i$에 있는 것은 확실하다는 뜻이고, (4)의 $a = b$인 경우와 같습니다.
:::

:::check[(1)에서 u 가 i 에 몰린 확률벡터이면 무엇을 얻는가?]
$u$의 성분은 $u_i = 1$이고 나머지가 $0$이므로 $(uP^n)_j = (P^n)_{i,j}$입니다. 곧 상태 $i$에서 시작한 연쇄가 시각 $n$에 $j$에 있을 확률이 $P^n$의 $(i, j)$ 성분이라는 것으로, 출처의 Theorem 11.1 과 같은 말입니다.
:::

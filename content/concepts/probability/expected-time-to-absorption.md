---
title: 흡수까지 걸리는 시간의 기댓값
title_en: Expected Time to Absorption
aliases: [흡수까지의 시간, 흡수까지 걸리는 시간, 흡수 시간의 기댓값, time to absorption, expected time to absorption]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 흡수 연쇄에서 흡수 상태에 처음 닿는 시각은 출발 상태의 몫과 일시 상태마다의 방문 횟수를 더한 것이고, 일시 상태에서 출발할 때 그 기댓값은 근본 행렬의 행의 합이라는 것을 증명한다. 그 열은 한 단계 방정식의 하나뿐인 해이고, 꼬리 확률의 합으로도 얻어진다.
requires: [set, set-operations, function, finite-set, real-number-arithmetic, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, series-indexed-from-zero, matrix, matrix-product, stochastic-matrix, matrix-power-as-path-sum, discrete-probability-space, random-variable-and-its-distribution, expectation, tail-sum-formula-for-expectation, transition-matrix-outside-a-set, fundamental-matrix-of-a-set, first-hitting-path-space, hitting-time-distribution, first-step-equations, absorbing-chain, absorption-is-certain, expected-number-of-visits]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 소절 Time to Absorption 의 Theorem 11.5 (p.419)와 증명 (p.420), Example 11.15 (p.420–421), 소절 Computation 의 다섯 블록 계산 (p.421–422), 연습문제 1 (p.422), 연습문제 26 (p.427), 연습문제 30 (p.430), 6.1절 Example 6.4 (p.228)
    checked: original
    note: "출처 Theorem 11.5(p.419)는 t_i 를 'the expected number of steps before the chain is absorbed, given that the chain starts in state s_i' 로 두고 t = Nc 라 한다. 여기서 s_i 는 일시 상태이다. 증명(p.420)은 N 의 i 번째 행의 성분을 모두 더하면 출발 상태 s_i 에서 일시 상태들에 있는 횟수의 기댓값, 곧 흡수되기 전에 걸리는 시간의 기댓값이라고 한다. 이 항목의 (1)은 그 말을 첫 도달 경로마다의 등식으로 적은 것이고, (2)의 증명은 첫걸음 방정식의 (2)를 인용한다. 출처의 '흡수되기 전의 단계의 수' 는 일시 상태에서 출발하면 이 항목의 도달 시각 T 와 같다. 출처 Theorem 11.5 의 t_i 는 N 의 행의 번호인 일시 상태 s_i 에 대한 것이고, 이 항목의 (2)는 흡수 상태에서 출발할 때 T 의 기댓값이 1 이라는 것도 진술한다. (3)의 성분 꼴은 출처 연습문제 26(p.427)의 힌트가 술 취한 사람의 걸음에서 f(x) = (1/2)f(x − 1) + (1/2)f(x + 1) + 1 로 적는 식과 같은 꼴이고, 출처는 그 해가 하나뿐이라는 것을 엄격한 최댓값·최솟값이 없다는 논법으로 보이게 한다. 이 항목은 N 이 I − Q 의 역행렬이라는 것으로 보인다. (4)는 출처 연습문제 30(p.430)의 'for any integer-valued random variable E(T) = Σ_{n=0}^∞ P(T > n)' 을 흡수까지의 시간에 쓴 것이다. 예시 '술 취한 사람의 흡수까지의 시간' 은 출처 Example 11.15(p.420–421)의 t = Nc = (3, 4, 3) 계산과 같고, 출처는 소절 Computation(p.421–422)에서 다섯 블록일 때 t = (4, 6, 6, 4) 를 보인다. 연습문제 26(p.427)은 이 두 경우에 출발점 x 에서의 값이 x(n − x) 임을 확인하고 일반의 n 에서 증명하게 한다. 확인 질문 '상태가 둘인 흡수 연쇄에서 흡수까지의 시간' 의 행렬은 출처 Example 11.4(p.409)의 두 상태 행렬에서 첫 행의 a 를 0 으로 두고 둘째 행의 b 를 a 로 바꾼 것이고, 출처 11.2절 연습문제 1(p.422)은 Example 11.4 의 행렬이 흡수 연쇄가 되는 a, b 를 묻는다. 그 확인 질문의 T 는 성공 확률이 a 인 베르누이 시행에서 첫 성공까지의 시각과 분포가 같고, 기댓값 1/a 는 출처 Example 6.4(p.228)의 E(T) = 1/p 와 같은 결과이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, p = 1/2 의 z(M − z)와 일반 p 의 기대 지속 시간 식 대조). 확률 0 인 경로와 M = 2 에서 거짓이던 문장 3건과 출처 메모 2건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
흡수 상태, 흡수 연쇄, 일시 상태, $A_P$, $t$, $\tau$, $Q$, $N$은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, $c_t$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 첫 도달 경로 공간 $\mathcal{H}_i^{A_P}$, 그 확률 $P_i^{A_P}$와 기댓값 $\mathbb{E}_i^{A_P}$, 도달 시각 $T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, $P_i^{A_P}(T > n)$은 [[hitting-time-distribution|첫 도달 시각의 분포]]의 사건의 기호이다. $A_P$에 닿기 전 $y$의 방문 횟수 $V_y$는 [[expected-number-of-visits|방문 횟수의 기댓값과 근본 행렬]]에서 $A = A_P$로 둔 것이다. 0부터 번호가 붙은 수열의 급수와 그 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다.

아래에서 $r$은 자연수이고 $P = (p_{i,j})$는 $r \times r$ 흡수 연쇄의 전이행렬이며, $i$는 상태이다. [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $(\mathcal{H}_i^{A_P}, m_i^{A_P})$는 이산 확률공간이다. $[i \in A_P]$는 $i$가 흡수 상태이면 $1$, 일시 상태이면 $0$인 실수이다. 일시 상태 $i$에서 출발할 때 $T$를 **흡수까지 걸리는 시간**(time to absorption)이라 한다. 곧 처음으로 흡수 상태에 있는 시각이다.

다음이 성립한다.

1. (방문 횟수의 합) 모든 $\zeta \in \mathcal{H}_i^{A_P}$에서
   $$
   T(\zeta) = [i \in A_P] + \sum_{y} V_y(\zeta)
   $$
   이다. 합은 일시 상태 $y$ 전체에 대한 유한집합 위의 합이고, $t = 0$이면 빈 합 $0$이다.
2. (기댓값) $T$의 기댓값이 있다. $i$가 흡수 상태이면 $\mathbb{E}_i^{A_P}(T) = 1$이다. $t \ge 1$이고 $i = \tau(\kappa)$이면
   $$
   \mathbb{E}_i^{A_P}(T) = (N c_t)_\kappa = \sum_{l=1}^{t} N_{\kappa,l}
   $$
   이다. 곧 $\kappa$번째 성분이 $\mathbb{E}_{\tau(\kappa)}^{A_P}(T)$인 $t \times 1$ 행렬은 $N c_t$이다.
3. (한 단계 방정식) $t \ge 1$이라 하자. $t \times 1$ 행렬 $X$ 가운데 $X = Q X + c_t$를 만족하는 것은 $N c_t$ 하나뿐이다. 성분으로 쓰면, 모든 $\kappa \in \{1, \dots, t\}$에서
   $$
   \begin{aligned}
   &\mathbb{E}_{\tau(\kappa)}^{A_P}(T) \\
   &\quad = 1 + \sum_{l=1}^{t} p_{\tau(\kappa), \tau(l)} \, \mathbb{E}_{\tau(l)}^{A_P}(T)
   \end{aligned}
   $$
   이다.
4. (꼬리 확률의 합) $n$에서의 값이 $P_i^{A_P}(T > n)$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $\mathbb{E}_i^{A_P}(T)$이다. $t \ge 1$이고 $i = \tau(\kappa)$이면 이 수열의 $n$에서의 값은 $(Q^n c_t)_\kappa$이다.
:::

:::english
Absorbing states, absorbing chains, transient states, $A_P$, $t$, $\tau$, $Q$ and $N$ are as in the entry on absorbing states and absorbing chains, and $c_t$ is as in the entry on probability vectors and transition matrices. The first-hitting path space $\mathcal{H}_i^{A_P}$, its probability $P_i^{A_P}$ and expectation $\mathbb{E}_i^{A_P}$, and the hitting time $T$ are as in the entry on first-hitting path spaces, and $P_i^{A_P}(T > n)$ is the event notation of the entry on the distribution of the hitting time. The number of visits $V_y$ to $y$ before reaching $A_P$ is that of the entry on the expected number of visits with $A = A_P$. Series of sequences indexed from zero and their sums $\sum_{n=0}^{\infty}$ are as in the entry on sums of sequences indexed from zero.

Below, $r$ is a natural number, $P = (p_{i,j})$ is the transition matrix of an $r \times r$ absorbing chain, and $i$ is a state. By (1) of the entry on certainty of absorption, $(\mathcal{H}_i^{A_P}, m_i^{A_P})$ is a discrete probability space. $[i \in A_P]$ is the real number $1$ if $i$ is absorbing and $0$ if $i$ is transient. When the chain starts in a transient state $i$, $T$ is called the **time to absorption**: the first time at which the chain is in an absorbing state.

The following hold.

1. (Sum of numbers of visits) For every $\zeta \in \mathcal{H}_i^{A_P}$,
   $$
   T(\zeta) = [i \in A_P] + \sum_{y} V_y(\zeta),
   $$
   the sum being the sum over the finite set of all transient states $y$; it is the empty sum $0$ if $t = 0$.
2. (Expected value) $T$ has an expected value. If $i$ is absorbing, then $\mathbb{E}_i^{A_P}(T) = 1$. If $t \ge 1$ and $i = \tau(\kappa)$, then
   $$
   \mathbb{E}_i^{A_P}(T) = (N c_t)_\kappa = \sum_{l=1}^{t} N_{\kappa,l}.
   $$
   That is, the $t \times 1$ matrix whose $\kappa$-th entry is $\mathbb{E}_{\tau(\kappa)}^{A_P}(T)$ is $N c_t$.
3. (One-step equation) Let $t \ge 1$. Among $t \times 1$ matrices $X$, the only one with $X = Q X + c_t$ is $N c_t$. In terms of entries, for every $\kappa \in \{1, \dots, t\}$,
   $$
   \begin{aligned}
   &\mathbb{E}_{\tau(\kappa)}^{A_P}(T) \\
   &\quad = 1 + \sum_{l=1}^{t} p_{\tau(\kappa), \tau(l)} \, \mathbb{E}_{\tau(l)}^{A_P}(T).
   \end{aligned}
   $$
4. (Sum of tail probabilities) The series of the sequence indexed from zero whose value at $n$ is $P_i^{A_P}(T > n)$ converges, with sum $\mathbb{E}_i^{A_P}(T)$. If $t \ge 1$ and $i = \tau(\kappa)$, the value of this sequence at $n$ is $(Q^n c_t)_\kappa$.
:::

## 직관

일시 상태에서 출발한 경로는 시각 $0$부터 흡수되기 바로 앞까지 늘 일시 상태에 있습니다. 그래서 그 시각들을 "어느 일시 상태에 있었나"로 나누어 세면, 흡수되기까지 걸린 시간은 일시 상태마다의 방문 횟수의 합입니다((1)). 기댓값을 취하면 [[expected-number-of-visits|방문 횟수의 기댓값과 근본 행렬]]에 의해 근본 행렬 $N$의 한 행의 성분을 모두 더한 것이 됩니다((2)). 출처는 이 길로 $t = Nc$를 얻습니다.

(1)의 $[i \in A_P]$는 흡수 상태에서 출발할 때의 몫입니다. 흡수 상태 $i$에서 출발하면 $p_{i,i} = 1$이므로 확률 $1$로 첫걸음에 $i$에 다시 있고, 그때 $T = 1$이며 방문 횟수는 모두 $0$입니다. 첫걸음에 일시 상태로 가는 첫 도달 경로도 $\mathcal{H}_i^{A_P}$에 들어 있지만 그 확률은 $0$입니다. 이 사이트의 $T$는 시각 $1$부터 처음으로 흡수 상태에 있는 시각이므로, 흡수 상태에서 출발해도 $T$는 $0$이 되지 않고 확률 $1$로 $1$입니다.

(3)은 첫걸음으로 나눈 식입니다. 한 걸음을 걷고, 일시 상태 $\tau(l)$로 가면 거기서부터 다시 걸리는 시간이 남고, 흡수 상태로 가면 더 걸릴 것이 없습니다. 이 식을 만족하는 열은 $N c_t$ 하나뿐이므로, 흡수까지의 시간의 기댓값을 구하려면 이 일차연립방정식을 풀어도 됩니다.

## 증명

:::idea
(1)은 시각 $0, \dots, T - 1$을 그 시각의 상태로 나누어 센다. 시각 $1, \dots, T - 1$의 상태는 일시 상태이므로, 흡수 상태에 있는 시각은 시각 $0$뿐이고 그것도 $i$가 흡수 상태일 때뿐이다. (2)와 (3)은 [[first-step-equations|첫걸음 방정식]]과 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 방정식에서 나온다.
:::

:::proof
$P_i^{A_P}$, $\mathbb{E}_i^{A_P}$를 줄여 $P_i$, $\mathbb{E}_i$로 쓰고, "유한 합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을 뜻한다. [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 기호의 약속에 의해 $Q = Q_{A_P}$, $N = N_{A_P}$이다.

**(1)의 증명.** $\zeta = (\ell, \eta)$라 하고 $H = \{h \in \mathbb{Z} : 0 \le h \le \ell - 1\}$로 둔다. $\ell \ge 1$이므로 $H$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (1)의 (i)에 의해 원소를 $\ell$개 갖는 유한집합이고, 유한 합 항목의 (4)의 (iv)에 의해 $\ell = \sum_{h \in H} 1$이다. 상태 $j$마다 $H_j = \{h \in H : \eta(h) = j\}$로 두면 유한 합 항목의 (6)($h$에서의 값이 $\eta(h)$인 함수로 나누기)과 (4)의 (iv)에 의해
$$
T(\zeta) = \ell = \sum_{j \in \{1, \dots, r\}} |H_j|
$$
이다. $j$가 일시 상태이면 $H_j$는 방문 횟수의 정의의 집합이므로 $|H_j| = V_j(\zeta)$이다. $j$가 흡수 상태라 하자. $h \in H_j$이고 $h \ge 1$이면 $1 \le h \le \ell - 1$이므로 [[first-hitting-path-space|첫 도달 경로 공간]]의 정의에 의해 $\eta(h) \notin A_P$인데 $\eta(h) = j \in A_P$이어서 모순이다. 따라서 $H_j \subseteq \{0\}$이고, $\eta(0) = i$이므로 $H_j$는 $j = i$이면 $\{0\}$, 아니면 $\emptyset$이다. 곧 $|H_j|$는 $j = i$이면 $1$, 아니면 $0$이다. 유한 합 항목의 (5)의 (ii)로 $\{1, \dots, r\}$ 위의 합을 $A_P$ 위의 합과 일시 상태 전체 위의 합으로 나누면, $A_P$ 위의 합은 $i \in A_P$이면 (5)의 (ii)와 (1)의 (iii), (4)의 (iv)에 의해 $1$이고, $i \notin A_P$이면 모든 항이 $0$이므로 (4)의 (iv)에 의해 $0$이다. 곧 $[i \in A_P]$이다.

**(2)의 증명.** [[first-step-equations|첫걸음 방정식]]의 (2)를 $A = A_P$로 쓰면 $T$의 기댓값이 있고, $t = 0$이면 $\mathbb{E}_i(T) = 1$이다. $t \ge 1$이라 하자. $i = \tau(\kappa)$이면 같은 (2)에 의해 $\mathbb{E}_i(T) = (N c_t)_\kappa$이고, 행렬의 곱의 정의에 의해 $(N c_t)_\kappa = \sum_{l=1}^{t} N_{\kappa,l} \cdot 1$이다. $i$가 흡수 상태이면 같은 (2)에 의해 $\mathbb{E}_i(T) = 1 + \sum_{l=1}^{t} p_{i,\tau(l)} (N c_t)_l$이다. $\tau(l)$은 일시 상태이므로 $\tau(l) \ne i$이고, 흡수 상태와 흡수 연쇄의 (1)에 의해 $p_{i,\tau(l)} = 0$이다. 따라서 $\mathbb{E}_i(T) = 1$이다.

**(3)의 증명.** [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)을 $A = A_P$, $q = 1$, $Y = c_t$로 쓰면, $t \times 1$ 행렬 $X$에 대하여 $X = QX + c_t$인 것은 정확히 $X = N c_t$일 때이다. $X = N c_t$의 $\kappa$번째 성분은 (2)에 의해 $\mathbb{E}_{\tau(\kappa)}(T)$이고, $Q$의 $(\kappa, l)$ 성분은 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 정의에 의해 $p_{\tau(\kappa), \tau(l)}$이므로, 행렬의 곱의 정의에 의해 $X = QX + c_t$의 $\kappa$번째 성분이 진술의 식이다.

**(4)의 증명.** 첫 도달 경로 공간의 (1)의 (i)에 의해 $T$는 값이 자연수인, 곧 $0$ 이상인 확률변수이고 (2)에 의해 기댓값이 있다. [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (2)에 의해 $n$에서의 값이 $P_i(T > n)$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $\mathbb{E}_i(T)$이다. $t \ge 1$이고 $i = \tau(\kappa)$이면 [[absorption-is-certain|흡수는 확실하다]]의 (3)의 (ii)에 의해 $0$ 이상인 모든 정수 $n$에서 $P_i(T > n) = (Q^n c_t)_\kappa$이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 흡수까지의 시간]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '네 상태의 예는 흡수 연쇄'의 $P$에서 $\tau(1) = 1$, $\tau(2) = 3$이고 $N = \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix}$입니다. (2)에 의해
$$
N c_2 = \begin{pmatrix} 8/3 + 1 \\ 4/3 + 2 \end{pmatrix} = \begin{pmatrix} 11/3 \\ 10/3 \end{pmatrix}
$$
이므로 상태 $1$에서 출발하면 흡수까지 평균 $\frac{11}{3}$단계, 상태 $3$에서 출발하면 $\frac{10}{3}$단계가 걸립니다.

(3)의 식으로 확인하면 $p_{1,1} = \frac{1}{2}$, $p_{1,3} = \frac{1}{4}$, $p_{3,1} = p_{3,3} = \frac{1}{3}$이므로
$$
\begin{aligned}
&1 + \tfrac{1}{2} \cdot \tfrac{11}{3} + \tfrac{1}{4} \cdot \tfrac{10}{3} = 1 + \tfrac{8}{3} = \tfrac{11}{3}, \\
&1 + \tfrac{1}{3} \cdot \tfrac{11}{3} + \tfrac{1}{3} \cdot \tfrac{10}{3} = 1 + \tfrac{7}{3} = \tfrac{10}{3}
\end{aligned}
$$
입니다. (4)로 보면 상태 $1$에서 $P_1^{A_P}(T > n) = (Q^n c_2)_1$은 $n = 0, 1, 2$에서 $1$, $\frac{3}{4}$, $\frac{13}{24}$이고, 부분합 $1$, $\frac{7}{4}$, $\frac{55}{24}$가 $n$이 커지며 $\frac{11}{3}$에 다가갑니다.
:::

:::example[술 취한 사람의 흡수까지의 시간]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '술 취한 사람의 걸음은 흡수 연쇄'의 $D$에서 일시 상태는 $2, 3, 4$이고
$$
\begin{aligned}
N &= (I_3 - Q)^{-1} \\
&= \begin{pmatrix} 3/2 & 1 & 1/2 \\ 1 & 2 & 1 \\ 1/2 & 1 & 3/2 \end{pmatrix}
\end{aligned}
$$
입니다. 실제로 $I_3 - Q$에 이 행렬을 곱하면 $I_3$이 됩니다. (2)에 의해 $N c_3 = \begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix}$이므로, 모퉁이 $2$, $3$, $4$에서 출발하면 양 끝에 닿기까지 평균 $3$, $4$, $3$단계가 걸립니다. 가운데서 출발할 때 가장 오래 걸립니다.
:::

## 확인 질문

:::check[흡수 상태에서 출발하면 T 의 기댓값은 왜 0 이 아니고 1 인가?]
흡수 상태 $i$에서 출발하면 $[i \in A_P] = 1$이고, $p_{i,i} = 1$이어서 확률이 $0$이 아닌 첫 도달 경로는 $(1, (i, i))$ 하나뿐입니다. 그 경로에서 방문 횟수는 모두 $0$이므로 (1)에 의해 $T = 1$이고, (2)대로 기댓값은 $1$입니다. $T$는 시각 $1$부터 처음으로 흡수 상태에 있는 시각이므로, 이미 흡수된 상태에서도 첫걸음 뒤의 시각 $1$을 셉니다. "흡수되기 전에 일시 상태에 있는 횟수"를 원하면 $T - [i \in A_P]$, 곧 (1)의 방문 횟수의 합을 보아야 하고, 흡수 상태에서 출발하면 그것은 $0$입니다.
:::

:::check[상태가 둘인 흡수 연쇄에서 흡수까지의 시간]
$0 < a \le 1$이고 $P = \begin{pmatrix} 1 & 0 \\ a & 1 - a \end{pmatrix}$이면 상태 $2$에서 출발할 때 흡수까지의 시간의 기댓값은?

$p_{1,1} = 1$이고 $p_{2,1} = a > 0$이므로 $P$는 흡수 연쇄이고, $t = 1$, $\tau(1) = 2$, $Q = \begin{pmatrix} 1 - a \end{pmatrix}$, $N = \begin{pmatrix} 1/a \end{pmatrix}$입니다. (2)에 의해 $\mathbb{E}_2^{A_P}(T) = \frac{1}{a}$입니다. (3)의 식 $x = 1 + (1 - a)x$의 해도 $\frac{1}{a}$이고, (4)로 보면 $P_2^{A_P}(T > n) = (1 - a)^n$이어서 그 급수의 합도 $\frac{1}{a}$입니다. $a = 1$이면 한 걸음에 반드시 흡수되므로 $T = 1$입니다.
:::

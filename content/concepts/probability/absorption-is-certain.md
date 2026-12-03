---
title: 흡수는 확실하다
title_en: Absorption Is Certain
aliases: [흡수 확률은 1, 흡수될 확률, probability of absorption, absorption is certain]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 흡수 연쇄에서 시각 k 에 일시 상태 y 에 있을 확률은 그때까지 흡수되지 않고 y 에 있을 확률과 같고, 시각 n 까지 흡수되지 않을 확률은 기하적으로 줄어 0 으로 수렴한다. 따라서 시각 n 에 흡수 상태에 있을 확률은 1 로 수렴하고, 일시 상태로 가는 거듭제곱의 성분은 0 으로 수렴한다.
requires: [set, set-operations, function, finite-set, subset-of-finite-set, increasing-listing-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, matrix, matrix-product, power-of-linear-map, discrete-probability-space, properties-of-probability, stochastic-matrix, matrix-power-as-path-sum, path-space-of-a-transition-matrix, accessible-states, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, first-hitting-path-space, hitting-time-distribution, absorbing-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 소절 Canonical Form (p.417), 소절 Probability of Absorption 의 Theorem 11.3 과 증명 (p.417–418); 11.3절 연습문제 33 (p.447)
    checked: original
    note: "출처 Theorem 11.3(p.417)은 흡수 연쇄에서 흡수될 확률이 1 이라고 하고 괄호 안에 'Qn → 0 as n → ∞' 라고 바꿔 적는다. 증명(p.417–418)은 일시 상태 s_j 마다 흡수 상태에 닿는 가장 적은 단계 수 m_j 와 그 단계 안에 닿지 못할 확률 p_j < 1 을 잡고, m = max m_j, p = max p_j 로 두어 'The probability of not being absorbed in m steps is less than or equal to p, in 2m steps less than or equal to p2, etc.' 라고 한 뒤 흡수되지 않을 확률이 단조감소라는 것으로 마친다. 이 항목의 (3)의 (ii)는 같은 기하 어림을 m 대신 r − 1 로 쓰는 밖에 머물 확률의 기하 어림의 (3)에서 얻고, 출처가 말로 넘기는 'm 단계마다 p 를 곱한다' 는 그 항목이 증명한다. 출처의 '흡수된다' 는 무한히 이어지는 과정을 전제한 말이고, 이 항목은 그 뜻을 '시각 n 까지 흡수되지 않을 확률이 0 으로 수렴한다' 로 진술한다. 소절 Canonical Form(p.417)은 P^n 의 모양에서 'the entries of Qn give the probabilities for being in each of the transient states after n steps for each possible transient starting state' 라고 읽어 내는데, 이 항목의 (2)의 (i)이 이것을 첫 도달 경로 공간의 사건과 n 단계 경로 공간의 사건의 확률이 같다는 꼴로 증명한다. 반례 '흡수 상태가 있어도 흡수되지 않을 확률이 남는 예' 의 연쇄는 11.3절 연습문제 33(p.447)이 찾으라고 하는 '흡수 연쇄도 에르고딕 연쇄도 아닌 연쇄' 의 하나이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, R 이 영행렬이 아니라는 출처 문장 L20965 직접 검색). 경계 경우의 설명 문장 4건, 근거 2건, 이름 하나와 출처 메모 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
흡수 상태, 흡수 연쇄, 일시 상태, $A_P$, $s$, $t$, $\tau$, $\sigma$, $Q$, $R$은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, $c_m$과 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. $n$단계 경로와 $\Omega_n$은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, $n$단계 경로 공간의 확률 $P_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. $\beta_A$는 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 것이고, 첫 도달 경로 공간 $(\mathcal{H}_i^{A}, m_i^{A})$, 그 확률 $P_i^{A}$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이며, 사건의 기호 $P_i^{A}(T > k,\ \eta(k) = y)$는 [[hitting-time-distribution|첫 도달 시각의 분포]]의 것이다. $P_{i,n}(\omega(k) = y)$는 $P_{i,n}(\{\omega \in \Omega_n : \omega(k) = y\})$를 줄여 쓴 것이다.

아래에서 $r$은 자연수이고 $P$는 $r \times r$ 흡수 연쇄의 전이행렬이며, $i$는 상태이다. 흡수 상태와 흡수 연쇄의 (3)에 의해 $t \ge 1$이면 $A_P$에 대해 (H)가 성립하므로 $\beta_{A_P}$가 정해진다. 다음이 성립한다.

1. (첫 도달 경로 공간) $A_P$ 밖의 모든 상태에서 $A_P$에 갈 수 있으므로, 모든 상태 $i$에서 $(\mathcal{H}_i^{A_P}, m_i^{A_P})$는 이산 확률공간이다.
2. (경로 공간의 사건과 첫 도달 경로 공간의 사건) $k$, $n$이 $0 \le k \le n$인 정수라 하자.
   - (i) $y$가 일시 상태이면
     $$
     \begin{aligned}
     &P_{i,n}(\omega(k) = y) \\
     &\ = (P^k)_{i,y} \\
     &\ = P_i^{A_P}(T > k,\ \eta(k) = y)
     \end{aligned}
     $$
     이다. 곧 흡수 연쇄에서 "시각 $k$에 일시 상태 $y$에 있다"의 확률은 "시각 $k$까지 흡수되지 않았고 시각 $k$에 $y$에 있다"의 확률과 같다.
   - (ii) $a$가 흡수 상태이고 $k \ge 1$이면
     $$
     \begin{aligned}
     &P_{i,n}(\omega(k) = a) \\
     &\ = (P^k)_{i,a} \\
     &\ = P_i^{A_P}(T \le k,\ X_T = a)
     \end{aligned}
     $$
     이다.
3. (흡수되지 않을 확률)
   - (i) 자연수 $n$에서
     $$
     \begin{aligned}
     &\sum_{a \in A_P} (P^n)_{i,a} \\
     &\ = P_i^{A_P}(T \le n) \\
     &\ = 1 - P_i^{A_P}(T > n)
     \end{aligned}
     $$
     이다. $i$가 흡수 상태이면 이 값은 $1$이다.
   - (ii) $t \ge 1$이고 $i = \tau(\kappa)$이면 $0$ 이상인 모든 정수 $n$에서 $P_i^{A_P}(T > n) = (Q^n c_t)_\kappa$이다. $j$가 $0$ 이상인 정수이고 $n \ge j(r - 1)$이면 $P_i^{A_P}(T > n) \le \beta_{A_P}^{\,j}$이고 $0 \le \beta_{A_P} < 1$이다.
   - (iii) 자연수 $n$에서의 값이 $P_i^{A_P}(T > n)$인 수열은 $0$으로 수렴하고, 자연수 $n$에서의 값이 $\sum_{a \in A_P} (P^n)_{i,a}$인 수열은 $1$로 수렴한다.
4. (일시 상태로 가는 성분) $y$가 일시 상태이면 자연수 $n$에서의 값이 $(P^n)_{i,y}$인 수열은 $0$으로 수렴한다.
:::

:::english
Absorbing states, absorbing chains, transient states, $A_P$, $s$, $t$, $\tau$, $\sigma$, $Q$ and $R$ are as in the entry on absorbing states and absorbing chains, and $c_m$ and transition matrices are as in the entry on probability vectors and transition matrices. $n$-step paths and $\Omega_n$ are as in the entry on matrix powers as path sums, and the probability $P_{i,n}$ of the $n$-step path space is as in the entry on path spaces of finitely many times. $\beta_A$ is as in the entry on the geometric bound for staying outside a set; the first-hitting path space $(\mathcal{H}_i^{A}, m_i^{A})$, its probability $P_i^{A}$, the hitting time $T$ and the state hit $X_T$ are as in the entry on first-hitting path spaces; and the event notation $P_i^{A}(T > k,\ \eta(k) = y)$ is as in the entry on the distribution of the hitting time. $P_{i,n}(\omega(k) = y)$ is short for $P_{i,n}(\{\omega \in \Omega_n : \omega(k) = y\})$.

Below, $r$ is a natural number, $P$ is the $r \times r$ transition matrix of an absorbing chain, and $i$ is a state. By (3) of the entry on absorbing chains, if $t \ge 1$ then (H) holds for $A_P$, so $\beta_{A_P}$ is defined. The following hold.

1. (First-hitting path space) Since it is possible to go from every state outside $A_P$ to $A_P$, $(\mathcal{H}_i^{A_P}, m_i^{A_P})$ is a discrete probability space for every state $i$.
2. (Events of the path space and of the first-hitting path space) Let $k$, $n$ be integers with $0 \le k \le n$.
   - (i) If $y$ is a transient state, then
     $$
     \begin{aligned}
     &P_{i,n}(\omega(k) = y) \\
     &\ = (P^k)_{i,y} \\
     &\ = P_i^{A_P}(T > k,\ \eta(k) = y).
     \end{aligned}
     $$
     That is, in an absorbing chain the probability of "being at the transient state $y$ at time $k$" equals the probability of "not yet absorbed by time $k$ and at $y$ at time $k$".
   - (ii) If $a$ is an absorbing state and $k \ge 1$, then
     $$
     \begin{aligned}
     &P_{i,n}(\omega(k) = a) \\
     &\ = (P^k)_{i,a} \\
     &\ = P_i^{A_P}(T \le k,\ X_T = a).
     \end{aligned}
     $$
3. (Probability of not being absorbed)
   - (i) For every natural number $n$,
     $$
     \begin{aligned}
     &\sum_{a \in A_P} (P^n)_{i,a} \\
     &\ = P_i^{A_P}(T \le n) \\
     &\ = 1 - P_i^{A_P}(T > n).
     \end{aligned}
     $$
     If $i$ is absorbing, this value is $1$.
   - (ii) If $t \ge 1$ and $i = \tau(\kappa)$, then $P_i^{A_P}(T > n) = (Q^n c_t)_\kappa$ for every integer $n \ge 0$. If $j$ is an integer $\ge 0$ and $n \ge j(r - 1)$, then $P_i^{A_P}(T > n) \le \beta_{A_P}^{\,j}$, and $0 \le \beta_{A_P} < 1$.
   - (iii) The sequence whose value at the natural number $n$ is $P_i^{A_P}(T > n)$ converges to $0$, and the sequence whose value at $n$ is $\sum_{a \in A_P} (P^n)_{i,a}$ converges to $1$.
4. (Entries toward transient states) If $y$ is a transient state, the sequence whose value at the natural number $n$ is $(P^n)_{i,y}$ converges to $0$.
:::

## 직관

흡수 연쇄에서는 흡수 상태에 한번 들어가면 나오지 못합니다. 그래서 시각 $k$에 일시 상태에 있는 경로 가운데 확률이 양수인 것은 그때까지 한 번도 흡수 상태를 지나지 않은 경로뿐이고, "시각 $k$에 $y$에 있다"와 "시각 $k$까지 흡수되지 않았고 $y$에 있다"가 같은 확률을 가집니다((2)의 (i)). 흡수 상태를 지났다가 일시 상태로 돌아오는 경로는 확률이 $0$인 한 걸음을 품기 때문입니다. 마찬가지로 시각 $k$에 흡수 상태 $a$에 있다는 것은 시각 $k$까지($k$ 포함) 처음으로 $a$에 흡수되었다는 것과 같은 확률을 가집니다((2)의 (ii)). 처음 들어간 흡수 상태에서 다른 흡수 상태로 옮겨 갈 수 없기 때문입니다.

(3)은 흡수가 "결국에는 일어난다"를 유한 시각의 확률로 말합니다. 어느 일시 상태에서든 $r - 1$단계 안에 흡수 상태에 닿을 확률이 어떤 양수 이상이므로, $r - 1$단계마다 흡수되지 않을 확률에 $1$보다 작은 수 $\beta_{A_P}$가 곱해지고, 흡수되지 않을 확률은 기하적으로 $0$에 다가갑니다. 이 강의는 무한히 이어지는 경로를 하나의 확률공간에 싣지 않으므로([[no-chain-for-all-times|모든 시각의 연쇄를 실을 이산 공간이 없는 예]]), "흡수될 확률이 $1$"을 이렇게 극한으로 진술합니다. 첫 도달 경로 공간에서는 $T$가 늘 자연수이므로 그 공간 안에서 $T$가 유한하다는 것은 따로 말할 것이 없고, 내용은 (3)의 극한에 있습니다.

## 증명

:::idea
(2)의 (i)은 경로의 합으로 쓴 두 확률을 비교한다. $(P^k)_{i,y}$의 경로 가운데 중간에 흡수 상태를 지나는 것은 흡수 상태에서 다른 상태로 가는 걸음을 품어 곱이 $0$이다. (2)의 (ii)는 $k$에 대한 귀납으로 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 (4)의 (iii)과 도달 시각의 분포를 맞춘다. (3)과 (4)는 도달 시각의 꼬리 확률의 식과 첫 도달 경로 공간의 (4)의 수렴에서 나온다.
:::

:::hint
$(P^k)_{i,y} = \sum_{\omega \in \Omega_k(i, y)} \theta_P(\omega)$에서, 시각 $1, \dots, k$ 가운데 어딘가에서 흡수 상태에 있고 시각 $k$에는 일시 상태 $y$에 있는 경로를 생각하라. 흡수 상태에 있는 마지막 시각 다음의 한 걸음은 무엇인가?
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. "합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을, "흡수 연쇄 항목"은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]를, "첫 도달 항목"은 [[first-hitting-path-space|첫 도달 경로 공간]]을, "분포 항목"은 [[hitting-time-distribution|첫 도달 시각의 분포]]를 뜻한다. $A_P$를 줄여 $A$로 쓰고, $P_i^{A}$를 $P_i$로 쓴다.

**(1)의 증명.** 흡수 연쇄의 정의에 의해 모든 상태에서 $A$에 갈 수 있으므로, 첫 도달 항목의 (4)에 의해 모든 $i$에서 $(\mathcal{H}_i^{A}, m_i^{A})$는 이산 확률공간이다. 따라서 분포 항목의 가정이 성립하고 그 항목의 (1)–(4)를 쓸 수 있다.

**(2)의 첫 등식.** $E = \{\alpha \in \Omega_k : \alpha(k) = x\}$로 두면($x$는 상태), $\omega \in \Omega_n$에서 $\omega|_{\{0, \dots, k\}} \in E$인 것은 정확히 $\omega(k) = x$일 때이다. 따라서 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (3)의 (ii)와 (5)에 의해 $P_{i,n}(\omega(k) = x) = P_{i,k}(E) = (P^k)_{i,x}$이다. $x = y$, $x = a$로 두면 (i)과 (ii)의 첫 등식이 나온다.

**(2)의 (i)의 둘째 등식.** $y \notin A$이므로 분포 항목의 (1)에 의해 $P_i(T > k,\ \eta(k) = y) = \sum_{\alpha \in \Omega_k^{A,+}(i, y)} \theta_P(\alpha)$이다. 한편 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)에 의해 $(P^k)_{i,y} = \sum_{\omega \in \Omega_k(i, y)} \theta_P(\omega)$이다. 정의에 의해 $\Omega_k^{A,+}(i, y) \subseteq \Omega_k(i, y)$이다. $\omega \in \Omega_k(i, y) - \Omega_k^{A,+}(i, y)$이면 $\theta_P(\omega) = 0$임을 보인다. 이것이 되면 합 항목의 (5)의 (iii)(등호의 경우)에 의해 두 합이 같다.

그런 $\omega$에서는 $1 \le h \le k$이고 $\omega(h) \in A$인 정수 $h$가 있다. $G = \{g \in \mathbb{Z} : 1 \le g \le k,\ \omega(g) \in A\}$는 $\{1, \dots, k\}$의 공집합이 아닌 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 유한집합을 크기순으로 늘어놓기의 (1), (2)에 의해 가장 큰 원소 $g$를 갖는다. $\omega(k) = y \notin A$이므로 $g < k$이고, $g + 1 \le k$이며 $g$가 가장 크므로 $\omega(g + 1) \notin A$이다. $\omega(g)$는 흡수 상태이고 $\omega(g + 1) \ne \omega(g)$이므로 흡수 연쇄 항목의 (1)에 의해 $p_{\omega(g), \omega(g+1)} = 0$이다. 경로를 따른 곱의 인수 하나가 $0$이므로 행렬의 거듭제곱과 경로의 합의 (4)의 (i)에 의해 $\theta_P(\omega) > 0$이 아니고, 같은 항목의 (4)의 (i)의 $\theta_P(\omega) \ge 0$과 합쳐 $\theta_P(\omega) = 0$이다.

**흡수 상태에서 출발할 때의 도달 시각.** $i$가 흡수 상태이면 $P_i(T > 1) = 0$이다. 분포 항목의 (2)에 의해 $P_i(T > 1) = \sum_{\alpha \in \Omega_1^{A,+}(i)} \theta_P(\alpha)$이고, 이 합의 항 $\alpha$에서는 $\alpha(0) = i$, $\alpha(1) \notin A$이므로 $\alpha(1) \ne i$이고 $\theta_P(\alpha) = p_{i, \alpha(1)} = 0$이다(흡수 연쇄 항목의 (1)). 합 항목의 (4)의 (iv)에 의해 합은 $0$이다. 이것을 (가)라 부른다.

**(2)의 (ii)의 둘째 등식.** $k \ge 1$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $T$의 값은 자연수이므로(첫 도달 항목의 (1)의 (i)) 사건 $\{T \le k + 1,\ X_T = a\}$는 서로소인 두 사건 $\{T \le k,\ X_T = a\}$와 $\{T = k + 1,\ X_T = a\}$의 합집합이고, [[properties-of-probability|확률의 기본 성질]]의 (3)에 의해
$$
\begin{aligned}
&P_i(T \le k + 1,\ X_T = a) \\
&\ = P_i(T \le k,\ X_T = a) \\
&\ \ + P_i(T = k + 1,\ X_T = a)
\end{aligned}
$$
이다. 이것을 (나)라 부른다. 또 $\{T \le 1,\ X_T = a\} = \{T = 1,\ X_T = a\}$이므로 분포 항목의 (4)에 의해 $P_i(T \le 1,\ X_T = a) = p_{i,a} = (P^1)_{i,a}$이다. 이것으로 $k = 1$이 된다.

$i$가 흡수 상태인 경우: $k \ge 1$이면 $\{T = k + 1,\ X_T = a\} \subseteq \{T > 1\}$이므로 확률의 기본 성질의 (1)과 (가)에 의해 그 확률은 $0$ 이상 $0$ 이하, 곧 $0$이다. 흡수 연쇄 항목의 (1)에 의해 $(P^{k+1})_{i,a}$와 $(P^k)_{i,a}$는 둘 다 $a = i$이면 $1$, 아니면 $0$이다. 따라서 $k$에서 등식이 성립하면 (나)에 의해 $k + 1$에서도 성립한다.

$i$가 일시 상태인 경우: 그러면 $t \ge 1$이고 $i = \tau(\kappa)$, $a = \sigma(b)$인 $\kappa$, $b$가 있다. 분포 항목의 (3)에 의해 $P_i(T = k + 1,\ X_T = a) = (Q^k R)_{\kappa,b}$이고, 흡수 연쇄 항목의 (4)의 (iii)에 의해 $(P^{k+1})_{i,a} = (P^k)_{i,a} + (Q^k R)_{\kappa,b}$이다. 따라서 $k$에서 등식이 성립하면 (나)에 의해 $k + 1$에서도 성립한다.

**(3)의 증명.** (i) $s \ge 1$이다(흡수 연쇄 항목의 (2)의 (i)). $b \in \{1, \dots, s\}$마다 $E_b = \{T \le n,\ X_T = \sigma(b)\}$로 두면, [[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 정의에 의해 $\sigma : \{1, \dots, s\} \to A$는 전단사이다. $\sigma$가 단사이므로 $b \ne b'$이면 $E_b \cap E_{b'} = \emptyset$이고, 첫 도달 항목의 (1)의 (i)에 의해 $X_T$의 값은 $A$에 있으며 $\sigma$가 전사이므로 $E_1, \dots, E_s$의 합집합은 $\{T \le n\}$이다. 확률의 기본 성질의 (3), 이 항목의 (2)의 (ii)와 합 항목의 (2)의 (i), (3)에 의해
$$
\begin{aligned}
P_i(T \le n) &= \sum_{b=1}^{s} P_i(E_b) \\
&= \sum_{b=1}^{s} (P^n)_{i,\sigma(b)} \\
&= \sum_{a \in A} (P^n)_{i,a}
\end{aligned}
$$
이다. $\{T \le n\}$의 여사건은 $\{T > n\}$이므로 확률의 기본 성질의 (2)에 의해 $P_i(T \le n) = 1 - P_i(T > n)$이다. $i$가 흡수 상태이면 흡수 연쇄 항목의 (1)에 의해 $(P^n)_{i,i} = 1$이고 $x \ne i$이면 $(P^n)_{i,x} = 0$이므로, 합 항목의 (5)의 (iii)(등호의 경우)과 (1)의 (iii)에 의해 합은 $1$이다.

(ii) 첫 등식은 분포 항목의 (2)의 마지막 문장이다. [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (2)에 의해 $0 \le \beta_{A} < 1$이고, 같은 항목의 (3)에 의해 $n \ge j(r - 1)$이면 $Q^n c_t \le \beta_{A}^{\,j} c_t$이므로 그 $\kappa$ 성분에서 $(Q^n c_t)_\kappa \le \beta_{A}^{\,j}$이다.

(iii) 분포 항목의 (2)에 의해 자연수 $n$에서 $P_i(T > n) = \sum_{\alpha \in \Omega_n^{A,+}(i)} \theta_P(\alpha)$이므로, 첫 수열은 첫 도달 항목의 (4)의 마지막 문장의 수열과 같은 수열이고 $0$으로 수렴한다. (i)에 의해 둘째 수열의 $n$번째 항은 $1 + (-1) \cdot P_i(T > n)$이므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $1 + (-1) \cdot 0 = 1$로 수렴한다.

**(4)의 증명.** 자연수 $n$에서 (2)의 (i)에 의해 $(P^n)_{i,y} = P_i(T > n,\ \eta(n) = y)$이고, 이 사건은 $\{T > n\}$에 포함되므로 확률의 기본 성질의 (1)에 의해 $0 \le (P^n)_{i,y} \le P_i(T > n)$이다. 모든 항이 $0$인 수열은 [[basic-limits|기본 극한]]의 (1)에 의해 $0$으로 수렴하고 (3)의 (iii)에 의해 오른쪽 수열도 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(P^n)_{i,y}$의 수열은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[네 상태의 예에서 흡수되지 않을 확률]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '네 상태의 예는 흡수 연쇄'의 $P$에서 $A_P = \{2, 4\}$, $\tau(1) = 1$, $\tau(2) = 3$이고 $Q = \begin{pmatrix} 1/2 & 1/4 \\ 1/3 & 1/3 \end{pmatrix}$입니다. 상태 $1$에서 출발하면 (3)의 (ii)에 의해 $P_1^{A_P}(T > n) = (Q^n c_2)_1$이고, 차례로 계산하면

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $(Q^n c_2)_1$ | $1$ | $3/4$ | $13/24$ | $7/18$ | $241/864$ |
| $(P^n)_{1,2} + (P^n)_{1,4}$ | $0$ | $1/4$ | $11/24$ | $11/18$ | $623/864$ |

입니다. 두 줄의 합은 늘 $1$이고((3)의 (i), $n = 0$에서는 흡수 상태와 흡수 연쇄의 (4)의 (iv)), 첫 줄은 줄어듭니다. 또 $(P^2)_{1,1} = \frac{1}{3}$은 $(Q^2)_{1,1} = \frac{1}{2} \cdot \frac{1}{2} + \frac{1}{4} \cdot \frac{1}{3} = \frac{1}{3}$과 같고, (2)의 (i)에 의해 이것은 시각 $2$까지 흡수되지 않고 시각 $2$에 상태 $1$에 있을 확률입니다.
:::

:::counterexample[흡수 상태가 있어도 흡수되지 않을 확률이 남는 예]
$$
P = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 1/2 & 0 & 1/2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
에서 상태 $1$만 흡수 상태입니다. 상태 $3$, $4$는 서로 오가기만 하므로 거기서 상태 $1$에 갈 수 없고, 이 $P$는 흡수 연쇄가 아닙니다. 상태 $2$에서 출발하면 첫걸음에 반반의 확률로 $1$ 또는 $3$으로 가고, $3$으로 간 경로는 그 뒤 $3$과 $4$만 오갑니다. 실제로 자연수 $n$에서 $(P^n)_{2,1} = \frac{1}{2}$이므로, 시각 $n$에 흡수 상태에 있을 확률은 $n$이 커져도 $\frac{1}{2}$에 머물고 $1$로 수렴하지 않습니다. (3)의 (iii)에는 흡수 상태가 있다는 것만이 아니라 모든 상태에서 흡수 상태의 집합에 갈 수 있다는 가정이 필요합니다.
:::

## 확인 질문

:::check[흡수 상태에서 출발하면 T 와 X_T 는?]
$i$가 흡수 상태이면 [[hitting-time-distribution|첫 도달 시각의 분포]]의 (4)에 의해 $P_i^{A_P}(T = 1,\ X_T = i) = p_{i,i} = 1$이므로, [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $T = 1$이고 $X_T = i$일 확률이 $1$이고 그 밖의 경우의 확률은 $0$입니다. 시작 시각 $0$은 따지지 않으므로 도달 시각은 $0$이 아니라 $1$이고, 첫걸음에 제자리에 머무는 것이 곧 흡수 상태 $i$에 "도달"하는 것입니다.
:::

:::check[(2)의 (i)을 흡수 상태 y 에 쓰면 어떻게 되는가?]
$y = a$가 흡수 상태이고 $k \ge 1$이면 $P_i^{A_P}(T > k,\ \eta(k) = a)$의 사건은 시각 $1, \dots, k - 1$에 흡수 상태를 피하고 시각 $k$에 흡수 상태 $a$에 있는 경로인데, 첫 도달 경로는 처음 흡수 상태에 닿은 시각에 끝나므로 $T > k$이면서 $\eta(k) \in A_P$일 수 없습니다. 따라서 그 확률은 $0$입니다. 한편 $(P^k)_{i,a}$는 양수일 수 있습니다(위 예시에서 $(P^1)_{1,2} = \frac{1}{4}$). 흡수 상태에서는 (2)의 (i) 대신 (ii)의 꼴, 곧 $T \le k$의 사건으로 바꾸어야 합니다.
:::

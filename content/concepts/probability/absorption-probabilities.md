---
title: 흡수 확률과 근본 행렬
title_en: Absorption Probabilities and the Fundamental Matrix
aliases: [흡수 확률, 흡수 확률의 행렬, B = NR, absorption probabilities, probability of absorption in a state]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 집합 A 밖의 상태에서 출발해 A 의 각 상태에 처음 닿을 확률이 근본 행렬과 R 의 곱의 성분이라는 것과, 그 행렬이 한 단계 방정식의 하나뿐인 해라는 것을 증명한다. 흡수 연쇄에서는 거듭제곱의 흡수 상태 열의 성분이 단조증가하며 흡수 확률로 수렴한다.
requires: [set, set-operations, function, finite-set, real-number-arithmetic, sequence, limit-of-sequence, sum-over-a-finite-set, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, series-indexed-from-zero, sequence-of-sets, matrix, matrix-product, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, discrete-probability-space, properties-of-probability, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, fundamental-matrix-of-a-set, first-hitting-path-space, hitting-time-distribution, first-step-equations, absorbing-chain, absorption-is-certain, expected-time-to-absorption]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 소절 Absorption Probabilities 의 Theorem 11.6 과 증명 (p.420), Example 11.15 (p.420–421), 소절 Computation 의 다섯 블록 계산 (p.421–422), 연습문제 6 (p.422–423), 연습문제 27 (p.428), 연습문제 34 (p.431)
    checked: original
    note: "출처 Theorem 11.6(p.420)은 b_ij 를 흡수 연쇄가 일시 상태 s_i 에서 출발해 흡수 상태 s_j 에 흡수될 확률로 두고 B = NR 이라 한다. 출처의 B 는 'an t-by-r matrix' 인데, 출처의 정준형에서 r 은 흡수 상태의 개수이므로 이 사이트의 s 에 해당한다. 출처의 증명(p.420)은 B_ij = Σ_n Σ_k q_ik^(n) r_kj 로 시작해 두 합의 순서를 바꾸고 Σ_n q_ik^(n) = n_ik 를 쓴다. 첫 등식의 까닭(흡수되는 시각으로 사건을 나눈 것)은 적혀 있지 않고, 이 항목은 그것을 첫 도달 시각의 분포의 (3)과 집합 위의 0 이상인 항의 합의 (8)로 메운다. 두 합의 순서 바꾸기는 이 항목에서는 행렬의 급수와 R 의 곱(근본 행렬의 (2)의 (ii))으로 한다. 이 항목의 (1)–(3)은 흡수 상태의 집합 대신 A 밖의 모든 상태에서 A 에 갈 수 있는 아무 집합 A 에 대해 진술한다. (3)은 출처 연습문제 34(p.431)가 'Complete the following alternate proof of Theorem 11.6' 으로 b_ij = p_ij + Σ_k p_ik b_kj 를 행렬로 써서 B = NR 을 끌어내게 하는 길과 같고, 출처는 Theorem 11.6 바로 뒤(p.420)에서 'Another proof of this is given in Exercise 34' 라고 적는다. (5)는 출처 연습문제 27(p.428)의 (b)가 쓰는 P^∞ = lim P^n 의 흡수 상태 열이 B 라는 것과 같은 내용이다. 예시 '술 취한 사람의 흡수 확률' 은 출처 Example 11.15(p.420–421)의 B = NR 계산과 같고, 출처는 소절 Computation(p.421–422)에서 다섯 블록일 때 B 를 보이며 술집에 먼저 닿을 확률이 x/5 라고 적는다. 확인 질문 '흡수 연쇄의 거듭제곱의 극한은 행이 모두 같은가?' 의 극한 행렬은 연습문제 27(b)의 P^∞ 의 꼴을 이 예에서 본 것이다. 확인 질문 '흡수 상태가 하나뿐인 흡수 연쇄의 흡수 확률은?' 의 경우는 11.2절 연습문제 6(p.422–423)이 오즈의 날씨에서 R 만 흡수 상태로 바꾼 연쇄의 NR 을 구하게 하는 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, p = 1/2 의 z(M − z)와 일반 p 의 기대 지속 시간 식 대조). 확률 0 인 경로와 M = 2 에서 거짓이던 문장 3건과 출처 메모 2건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이다. 첫 도달 경로 공간 $(\mathcal{H}_i^A, m_i^A)$, 그 확률 $P_i^A$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, 사건의 기호 $P_i^A(X_T = a)$ 등은 [[hitting-time-distribution|첫 도달 시각의 분포]]의 것이다. $c_m$과 성분별 순서 $\ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 흡수 연쇄, 흡수 상태, 일시 상태, $A_P$, $Q$, $R$, $N$은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이다.

아래 (1)–(4)에서 $r$은 자연수, $P = (p_{i,j})$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고, $A$ 밖의 모든 상태에서 $A$에 갈 수 있으며 $t \ge 1$이라고 가정한다. 근본 행렬의 (6)에 의해 $s \ge 1$이다. $b \in \{1, \dots, s\}$이다.

1. (흡수 확률의 행렬) $i = \tau(\kappa)$이면
   $$
   P_i^A(X_T = \sigma(b)) = (N_A R_A)_{\kappa,b}
   $$
   이다. 곧 $(\kappa, b)$ 성분이 $P_{\tau(\kappa)}^A(X_T = \sigma(b))$인 $t \times s$ 행렬은 $N_A R_A$이다.
2. (행의 합) $N_A R_A \ge O$이고 $N_A R_A c_s = c_t$이다. 곧 $A$ 밖의 상태 $i = \tau(\kappa)$마다 $\sum_{b=1}^{s} P_i^A(X_T = \sigma(b)) = 1$이다.
3. (한 단계 방정식) $t \times s$ 행렬 $X$ 가운데 $X = Q_A X + R_A$를 만족하는 것은 $N_A R_A$ 하나뿐이다.
4. (아무 상태에서 출발) 모든 상태 $i$에서
   $$
   \begin{aligned}
   &P_i^A(X_T = \sigma(b)) = p_{i,\sigma(b)} \\
   &\quad + \sum_{l=1}^{t} p_{i,\tau(l)} (N_A R_A)_{l,b}
   \end{aligned}
   $$
   이다.
5. (흡수 연쇄의 거듭제곱의 극한) $P$가 흡수 연쇄라 하고 $a$를 흡수 상태, $i$를 상태라 하자. [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $P_i^{A_P}$가 정해진다.
   - (i) 자연수 $n$에서의 값이 $(P^n)_{i,a}$인 수열은 단조증가이고 $P_i^{A_P}(X_T = a)$로 수렴한다.
   - (ii) $t \ge 1$이고 $i = \tau(\kappa)$, $a = \sigma(b)$이면 이 극한은 $(N R)_{\kappa,b}$이다. $i$가 흡수 상태이면 이 극한은 $a = i$일 때 $1$, $a \ne i$일 때 $0$이다.
:::

:::english
$s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$ and the states outside $A$ are as in the entry on the transition matrix restricted outside a set, and $N_A$ is as in the entry on the fundamental matrix of a set. The first-hitting path space $(\mathcal{H}_i^A, m_i^A)$, its probability $P_i^A$, the hitting time $T$ and the state reached $X_T$ are as in the entry on first-hitting path spaces, and the event notation $P_i^A(X_T = a)$ etc. is as in the entry on the distribution of the hitting time. $c_m$ and the entrywise order $\ge O$ are as in the entry on probability vectors and transition matrices. Absorbing chains, absorbing states, transient states, $A_P$, $Q$, $R$ and $N$ are as in the entry on absorbing states and absorbing chains.

In (1)–(4) below, $r$ is a natural number, $P = (p_{i,j})$ is an $r \times r$ transition matrix and $A$ is a subset of $\{1, \dots, r\}$, and we assume that it is possible to go from every state outside $A$ to $A$ and that $t \ge 1$. By (6) of the entry on the fundamental matrix, $s \ge 1$. $b \in \{1, \dots, s\}$.

1. (Matrix of absorption probabilities) If $i = \tau(\kappa)$, then
   $$
   P_i^A(X_T = \sigma(b)) = (N_A R_A)_{\kappa,b}.
   $$
   That is, the $t \times s$ matrix whose $(\kappa, b)$ entry is $P_{\tau(\kappa)}^A(X_T = \sigma(b))$ is $N_A R_A$.
2. (Row sums) $N_A R_A \ge O$ and $N_A R_A c_s = c_t$. That is, for every state $i = \tau(\kappa)$ outside $A$, $\sum_{b=1}^{s} P_i^A(X_T = \sigma(b)) = 1$.
3. (One-step equation) Among $t \times s$ matrices $X$, the only one with $X = Q_A X + R_A$ is $N_A R_A$.
4. (Starting anywhere) For every state $i$,
   $$
   \begin{aligned}
   &P_i^A(X_T = \sigma(b)) = p_{i,\sigma(b)} \\
   &\quad + \sum_{l=1}^{t} p_{i,\tau(l)} (N_A R_A)_{l,b}.
   \end{aligned}
   $$
5. (Limits of powers of an absorbing chain) Let $P$ be an absorbing chain, $a$ an absorbing state and $i$ a state. By (1) of the entry on certainty of absorption, $P_i^{A_P}$ is defined.
   - (i) The sequence whose value at a natural number $n$ is $(P^n)_{i,a}$ is increasing and converges to $P_i^{A_P}(X_T = a)$.
   - (ii) If $t \ge 1$, $i = \tau(\kappa)$ and $a = \sigma(b)$, this limit is $(N R)_{\kappa,b}$. If $i$ is absorbing, this limit is $1$ if $a = i$ and $0$ if $a \ne i$.
:::

## 직관

$A$ 밖의 상태 $\tau(\kappa)$에서 출발해 $\sigma(b)$에 처음 닿는 경로는 "$k$단계 동안 $A$ 밖에 머문 뒤 한 걸음에 $\sigma(b)$로 들어가는" 경로입니다. [[hitting-time-distribution|첫 도달 시각의 분포]]의 (3)에 의해 그런 경로들의 확률은 $(Q_A^k R_A)_{\kappa,b}$이고, 들어가는 시각 $k + 1$은 하나로 정해지므로 이 확률들을 모든 $k$에 대해 더하면 흡수 확률이 됩니다. $\sum_k Q_A^k = N_A$이므로 그 합은 $N_A R_A$의 성분입니다((1)).

$A$ 밖의 모든 상태에서 $A$에 갈 수 있으면 확률 $1$로 언젠가 $A$에 닿으므로, 어디에 닿는지의 확률을 모두 더하면 $1$입니다((2)). (3)은 첫걸음으로 나눈 식 $b_{\kappa,b} = p_{\tau(\kappa),\sigma(b)} + \sum_l p_{\tau(\kappa),\tau(l)} b_{l,b}$를 행렬로 쓴 것이고, 이 식만으로 흡수 확률이 정해집니다.

흡수 연쇄에서 $(P^n)_{i,a}$는 "시각 $n$에 흡수 상태 $a$에 있을" 확률인데, 흡수 상태에 들어가면 거기서 나올 확률이 $0$이므로 이것은 "시각 $n$까지 $a$에 흡수되었을" 확률과 같습니다. $n$이 커지면 이 사건이 커지며 "언젠가 $a$에 흡수된다"로 다가가므로 (5)가 나옵니다. [[absorption-is-certain|흡수는 확실하다]]의 (4)와 함께 보면, $P^n$의 일시 상태 열은 $0$으로, 흡수 상태 열은 흡수 확률로 갑니다.

## 증명

:::idea
(1)은 사건 $\{X_T = \sigma(b)\}$를 도달 시각 $T$의 값으로 나눈 것이다. 조각의 확률은 첫 도달 시각의 분포의 (3)이 주고, 그 합은 근본 행렬의 급수에 $R_A$를 곱한 것이다. (2), (3)은 근본 행렬의 (6)과 (4)이고, (4)는 [[first-step-equations|첫걸음 방정식]]의 (1)에 (1)을 넣는다. (5)는 증가하는 사건열의 확률의 극한이다.
:::

:::proof
$P_i^A$, $m_i^A$, $\mathcal{H}_i^A$를 줄여 $P_i$, $m_i$, $\mathcal{H}_i$로 쓰고, "합 항목"은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]을, "유한 합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을, "근본 행렬 항목"은 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]을 뜻한다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이다.

**(1)의 증명.** $E = \{\zeta \in \mathcal{H}_i : X_T(\zeta) = \sigma(b)\}$로 두면 [[discrete-probability-space|이산 확률공간]]의 확률의 정의에 의해 $P_i(X_T = \sigma(b)) = \sum_{\zeta \in E} m_i(\zeta)$이다. [[first-hitting-path-space|첫 도달 경로 공간]]의 (1)의 (i)에 의해 $T(\zeta)$는 자연수이므로 $T(\zeta) - 1 \in \mathbb{Z}_{\ge 0}$이다. 합 항목의 (8)을 $E$ 위의 함수 $m_i$와, $\zeta$에서의 값이 $T(\zeta) - 1$인 함수 $E \to \mathbb{Z}_{\ge 0}$에 쓰면, $k \in \mathbb{Z}_{\ge 0}$에 대한 조각은 $\{\zeta \in E : T(\zeta) = k + 1\}$이고 그 위의 $m_i$의 합은 $P_i(T = k + 1,\ X_T = \sigma(b))$이다. [[hitting-time-distribution|첫 도달 시각의 분포]]의 (3)에 의해 이것은 $(Q_A^k R_A)_{\kappa,b}$이므로 $[0, \infty]$에서
$$
P_i(X_T = \sigma(b)) = \sum_{k \in \mathbb{Z}_{\ge 0}} (Q_A^k R_A)_{\kappa,b}
$$
이다. 근본 행렬 항목의 (2)의 (ii)를 $Y = R_A$로 쓰면 행렬의 급수 $\sum_{k=0}^{\infty} Q_A^k R_A$는 수렴하고 그 합은 $N_A R_A$이므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 (3)의 (ii)에 의해 $k$에서의 값이 $(Q_A^k R_A)_{\kappa,b}$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $(N_A R_A)_{\kappa,b}$이다. 그 항은 확률이므로 $[0, \infty)$의 원소이고, 합 항목의 (10)의 (iii)에 의해 위의 합은 이 급수의 합과 같다.

**(2)의 증명.** 근본 행렬 항목의 (6)이다. $N_A R_A c_s$의 $\kappa$번째 성분은 행렬의 곱의 정의에 의해 $\sum_{b=1}^{s} (N_A R_A)_{\kappa,b}$이고, (1)에 의해 이것은 $\sum_{b=1}^{s} P_{\tau(\kappa)}(X_T = \sigma(b))$이다.

**(3)의 증명.** 근본 행렬 항목의 (4)의 (i)을 $q = s$, $Y = R_A$로 쓰면, $t \times s$ 행렬 $X$에 대하여 $X = Q_A X + R_A$인 것은 정확히 $X = N_A R_A$일 때이다.

**(4)의 증명.** [[first-step-equations|첫걸음 방정식]]의 (1)을 $a = \sigma(b)$로 쓰면
$$
\begin{aligned}
&P_i(X_T = \sigma(b)) = p_{i,\sigma(b)} \\
&\quad + \sum_{x \notin A} p_{i,x} \, P_x(X_T = \sigma(b))
\end{aligned}
$$
이다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (1)의 (i)에 의해 $\tau$는 $\{1, \dots, t\}$에서 $A$ 밖의 상태 전체로의 전단사이므로, 유한 합 항목의 (3)과 (2)의 (ii)에 의해 둘째 항은 $\sum_{l=1}^{t} p_{i,\tau(l)} P_{\tau(l)}(X_T = \sigma(b))$이고, (1)에 의해 $P_{\tau(l)}(X_T = \sigma(b)) = (N_A R_A)_{l,b}$이다.

**(5)의 증명.** (i) 자연수 $n$마다 $E_n = \{\zeta \in \mathcal{H}_i^{A_P} : T(\zeta) \le n,\ X_T(\zeta) = a\}$로 두면 [[absorption-is-certain|흡수는 확실하다]]의 (2)의 (ii)($k = n$)에 의해 $(P^n)_{i,a} = P_i^{A_P}(E_n)$이다. $T(\zeta) \le n$이면 $T(\zeta) \le n + 1$이므로 $E_n \subseteq E_{n+1}$, 곧 집합열 $(E_n)$은 증가한다. $X_T(\zeta) = a$인 $\zeta$는 $T(\zeta)$가 자연수이므로 $E_{T(\zeta)}$에 속하고, 따라서 $\bigcup_{n=1}^{\infty} E_n = \{\zeta \in \mathcal{H}_i^{A_P} : X_T(\zeta) = a\}$이다. [[properties-of-probability|확률의 성질]]의 (8)의 (i)에 의해 $n$번째 항이 $P_i^{A_P}(E_n)$인 수열은 단조증가이고 $P_i^{A_P}(X_T = a)$로 수렴한다.

(ii) 흡수는 확실하다의 (1)에 의해 $A = A_P$는 (1)의 가정을 만족하고, [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 기호의 약속에 의해 $Q_{A_P} = Q$, $R_{A_P} = R$, $N_{A_P} = N$이다. $t \ge 1$이고 $i = \tau(\kappa)$이면 (1)에 의해 극한은 $(N R)_{\kappa,b}$이다. $i$가 흡수 상태이면 흡수 상태와 흡수 연쇄의 (1)에 의해 모든 자연수 $n$에서 $(P^n)_{i,i} = 1$이고 $a \ne i$이면 $(P^n)_{i,a} = 0$이므로, 이 상수열의 극한은 $a = i$일 때 $1$, $a \ne i$일 때 $0$이고 (i)에 의해 이것이 $P_i^{A_P}(X_T = a)$이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 흡수 확률]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '네 상태의 예는 흡수 연쇄'의 $P$에서 $\tau(1) = 1$, $\tau(2) = 3$, $\sigma(1) = 2$, $\sigma(2) = 4$이고
$$
\begin{aligned}
N R &= \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix} \begin{pmatrix} 1/4 & 0 \\ 0 & 1/3 \end{pmatrix} \\
&= \begin{pmatrix} 2/3 & 1/3 \\ 1/3 & 2/3 \end{pmatrix}
\end{aligned}
$$
입니다. (1)에 의해 상태 $1$에서 출발하면 확률 $\frac{2}{3}$로 상태 $2$에, 확률 $\frac{1}{3}$로 상태 $4$에 흡수됩니다. 각 행의 합은 $1$입니다((2)). 첫걸음으로 확인하면 $p_{1,2} + p_{1,1} \cdot \frac{2}{3} + p_{1,3} \cdot \frac{1}{3} = \frac{1}{4} + \frac{1}{3} + \frac{1}{12} = \frac{2}{3}$입니다((3)).

(5)에 의해 $(P^n)_{1,2}$는 단조증가하며 $\frac{2}{3}$로 갑니다. 실제로 $n = 1, 2, 3, 4, 5$에서
$$
\begin{gathered}
(P^n)_{1,2} : \tfrac{1}{4},\ \tfrac{3}{8},\ \tfrac{11}{24},\ \tfrac{149}{288},\ \tfrac{967}{1728}
\end{gathered}
$$
이고, 마지막 값은 약 $0.5596$입니다. $n = 30$이면 $(P^{30})_{1,2}$는 약 $0.66664$입니다.
:::

:::example[술 취한 사람의 흡수 확률]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '술 취한 사람의 걸음은 흡수 연쇄'의 $D$에서 일시 상태 $2, 3, 4$와 흡수 상태 $1, 5$에 대하여
$$
\begin{aligned}
N R &= \begin{pmatrix} 3/2 & 1 & 1/2 \\ 1 & 2 & 1 \\ 1/2 & 1 & 3/2 \end{pmatrix} \\
&\qquad \cdot \begin{pmatrix} 1/2 & 0 \\ 0 & 0 \\ 0 & 1/2 \end{pmatrix} \\
&= \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}
\end{aligned}
$$
입니다. 모퉁이 $2$에서 출발하면 확률 $\frac{3}{4}$로 가까운 끝 $1$에, 확률 $\frac{1}{4}$로 먼 끝 $5$에 닿습니다. $N$은 [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 예시 '술 취한 사람의 흡수까지의 시간'의 것입니다.
:::

## 확인 질문

:::check[흡수 상태가 하나뿐인 흡수 연쇄의 흡수 확률은?]
일시 상태가 있고($t \ge 1$) $s = 1$이면 $N R$은 $t \times 1$ 행렬이고, (2)의 $N R c_1 = c_t$에 의해 그 성분은 모두 $1$입니다. 흡수될 곳이 하나뿐이므로 어느 일시 상태에서 출발해도 확률 $1$로 그곳에 흡수됩니다.
:::

:::check[흡수 연쇄의 거듭제곱의 극한은 행이 모두 같은가?]
네 상태의 예에서 (5)와 [[absorption-is-certain|흡수는 확실하다]]의 (4)에 의해 $P^n$의 첫 행은 $(0, \frac{2}{3}, 0, \frac{1}{3})$로, 셋째 행은 $(0, \frac{1}{3}, 0, \frac{2}{3})$로 가고, 둘째 행과 넷째 행은 늘 $(0, 1, 0, 0)$과 $(0, 0, 0, 1)$입니다. 극한의 행은 출발 상태마다 다릅니다. 흡수 상태가 둘 이상이면 서로 다른 흡수 상태의 행은 늘 다릅니다.
:::

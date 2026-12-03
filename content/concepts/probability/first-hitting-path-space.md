---
title: 첫 도달 경로 공간
title_en: The Space of First-Hitting Paths
aliases: [첫 도달 경로, 도달 시각, 도달한 상태, first hitting path, hitting time, first passage path space]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 상태 i 에서 시작해 상태의 집합 A 에 처음 닿는 순간 끝나는 길이가 유한한 경로 전체에 경로를 따른 전이확률의 곱을 질량으로 주고, A 밖의 모든 상태에서 A 에 갈 수 있으면 질량의 합이 1 이어서 이산 확률공간이 된다는 것을 증명한다. 첫걸음으로 나누는 공식과 유한 시각의 경로 공간과의 관계도 진술한다.
requires: [set, set-operations, function, injective-surjective-bijective, adding-or-removing-an-element, prime-number, well-ordering-principle, proof-by-contradiction, finite-set, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sequence, limit-of-sequence, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, matrix, matrix-product, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, matrix-power-as-path-sum, accessible-states, discrete-probability-space, expectation, random-variable-and-its-distribution, path-space-of-a-transition-matrix, finite-sequences-are-countable, transition-matrix-outside-a-set, geometric-bound-for-staying-outside]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 The Fundamental Matrix 의 Theorem 11.4 증명 (p.418); 11.5절 Mean First Passage Time 첫머리 (p.452); 12.1절 Random Walks in Euclidean Space 의 Theorem 12.2 증명 (p.473); 11.3절 연습문제 1 (p.442)
    checked: original
    note: "출처는 Theorem 11.4 의 증명(p.418)에서 확률변수 X^{(k)} 를 'equals 1 if the chain is in state s_j after k steps' 로 두고 P(X^{(k)} = 1) = q^{(k)}_{ij} 라 적은 뒤, 기댓값 E(X^{(0)} + X^{(1)} + ⋯) 를 쓴다. 11.5절 첫머리(p.452)는 상태 s_j 를 흡수 상태로 바꾼 새 연쇄가 'will behave exactly like the original chain up to the first time that state s_j is reached' 라고 하고, 그 연쇄가 흡수 연쇄이므로 s_j 에 언젠가 닿는다고 한다. 이 항목은 A 에 처음 닿을 때까지의 경로만 모은 집합을 표본공간으로 삼아 이 생각을 하나의 이산 확률공간으로 적은 것이고, 공간의 정의와 기호, 진술은 이 사이트가 썼다. 질량의 합이 1 이라는 (4)는 출처의 Theorem 11.3(p.417, 흡수될 확률이 1)에 해당하는데, 출처는 무한히 이어지는 과정의 확률로 말하고 이 항목은 길이가 유한한 경로의 질량의 합으로 진술한다. (3)의 (ii)에서 길이 L 인 경로를 처음 A 에 있는 시각으로 나누는 것은 12.1절 Theorem 12.2 의 증명(p.473)이 원점으로 처음 돌아오는 시각으로 경로를 'partitioned into n sets, depending upon the time of the first return to the origin' 하는 것과 같은 생각이다. 예시 'A 안에서 출발하는 경우' 의 P 는 11.3절 연습문제 1(a)(p.442)의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 예시의 N_A, N_A c, P(T > k) 를 sympy로 재계산). 경계 경우(시각 0, k = 0, p = 0)에서 거짓이던 설명 문장 5건과 기호 하나를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬과 상태, $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, "$A$에 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이다. $n$단계 경로, $\Omega_n$, 경로를 따른 곱 $\theta_P$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, 시각 $a$부터 본 경로 $\operatorname{sh}_a \omega$, 경로 공간의 확률 $P_{i,n}$과 $m_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 길이가 유한한 경로의 집합 $\mathcal{W}_r$과 그 길이는 [[finite-sequences-are-countable|유한열 전체는 가산]]의 것이다. $s$, $t$, $\tau$, $Q_A$, $A$ 밖의 상태와 $\Omega_n^A(i)$는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, 가정 (H)는 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 것이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 기댓값은 [[expectation|기댓값]], 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합, $i$는 상태이다.

**첫 도달 경로.** 다음을 모두 만족하는 $(\ell, \eta) \in \mathcal{W}_r$ 전체의 집합을 $\mathcal{H}_i^A$로 쓰고, 그 원소를 **$i$에서 $A$로 가는 첫 도달 경로**(first-hitting path)라 한다.

- $\ell \ge 1$이고 $\eta(0) = i$이며 $\eta(\ell) \in A$이다.
- $1 \le h \le \ell - 1$인 모든 정수 $h$에서 $\eta(h) \notin A$이다.

곧 $1$ 이상인 시각 가운데 처음으로 $A$에 있는 시각에 끝나는 경로이다. 시작 상태 $i$는 $A$에 속해도 된다. $\zeta = (\ell, \eta) \in \mathcal{H}_i^A$에 대하여
$$
\begin{gathered}
m_i^A(\zeta) = \theta_P(\eta), \\
T(\zeta) = \ell, \qquad X_T(\zeta) = \eta(\ell)
\end{gathered}
$$
로 쓰고, $T(\zeta)$를 $\zeta$의 **도달 시각**, $X_T(\zeta)$를 **도달한 상태**라 한다. $T$와 $X_T$는 모든 $\mathcal{H}_i^A$ 위에서 같은 식으로 정한 함수이다. $m_i^A$는 $P$에 따라 정해지며, $P$는 문맥에서 정해진다.

**짧은 기호.** 상태 $a$에 대하여, 값이 차례로 $i$, $a$인 $1$단계 경로를 $(i, a)$로 적고, 길이가 $1$인 $(1, (i, a)) \in \mathcal{W}_r$을 생각한다. $(\ell, \eta) \in \mathcal{W}_r$에 대하여, $0$에서의 값이 $i$이고 $1 \le h \le \ell + 1$인 $h$에서의 값이 $\eta(h - 1)$인 $(\ell + 1)$단계 경로를 $\eta'$이라 할 때 $\operatorname{pre}_i(\ell, \eta) = (\ell + 1, \eta')$으로 쓰고, **앞에 $i$를 붙인 경로**라 한다. 자연수 $L$에 대하여
$$
\begin{aligned}
&\Omega_L^{A,+}(i) = \{\alpha \in \Omega_L : \alpha(0) = i, \\
&\qquad \alpha(h) \notin A \ (1 \le h \le L)\}
\end{aligned}
$$
로 쓰고(시각 $1, \dots, L$의 상태가 모두 $A$ 밖인 경로), 길이가 $L$ 이하인 첫 도달 경로 전체를 $\mathcal{H}_i^A(L) = \{\zeta \in \mathcal{H}_i^A : T(\zeta) \le L\}$로 쓴다.

다음이 성립한다.

1. (기본 성질)
   - (i) $\mathcal{H}_i^A$는 가산이다. 모든 $\zeta \in \mathcal{H}_i^A$에서 $m_i^A(\zeta) \ge 0$이고, $T(\zeta)$는 자연수, $X_T(\zeta) \in A$이다.
   - (ii) $A = \emptyset$이면 $\mathcal{H}_i^A = \emptyset$이다. $A = \{1, \dots, r\}$, 곧 $t = 0$이면 $\mathcal{H}_i^A$는 $(1, (i, a))$($a \in \{1, \dots, r\}$) 전체이고, 모든 원소에서 $T = 1$이다.
2. (첫걸음으로 나누기)
   - (i) $(\ell, \eta) \in \mathcal{H}_i^A$에서 $\eta(1) \in A$인 것은 정확히 $\ell = 1$일 때이다. 길이가 $1$인 원소는 $(1, (i, a))$($a \in A$) 전체이고 $m_i^A(1, (i, a)) = p_{i,a}$이다.
   - (ii) $x \notin A$이면 $\operatorname{pre}_i$는 $\mathcal{H}_x^A$에서 $\{(\ell, \eta) \in \mathcal{H}_i^A : \eta(1) = x\}$로의 전단사이고, 모든 $\zeta \in \mathcal{H}_x^A$에서 $T(\operatorname{pre}_i \zeta) = T(\zeta) + 1$, $X_T(\operatorname{pre}_i \zeta) = X_T(\zeta)$이며 $m_i^A(\operatorname{pre}_i \zeta) = p_{i,x} \, m_x^A(\zeta)$이다.
   - (iii) $F : \mathcal{H}_i^A \to [0, \infty]$가 함수이면 $[0, \infty]$에서
     $$
     \begin{aligned}
     &\sum_{\zeta \in \mathcal{H}_i^A} F(\zeta)\, m_i^A(\zeta) \\
     &\ = \sum_{a \in A} p_{i,a} F(1, (i, a)) \\
     &\ \ + \sum_{x \notin A} p_{i,x} \Bigl(\sum_{\zeta \in \mathcal{H}_x^A} \\
     &\qquad\quad F(\operatorname{pre}_i \zeta)\, m_x^A(\zeta)\Bigr)
     \end{aligned}
     $$
     이다. 여기서 $\sum_{x \notin A}$는 $\{1, \dots, r\} - A$ 위의 합이다.
3. (길이로 자르기) $L$이 자연수라 하자.
   - (i) $\mathcal{H}_i^A(L)$은 유한집합이고, 모든 $(\ell, \eta) \in \mathcal{H}_i^A(L)$에서
     $$
     \begin{aligned}
     &m_i^A(\ell, \eta) \\
     &\ = P_{i,L}(\{\omega \in \Omega_L : \\
     &\qquad\quad \omega|_{\{0, \dots, \ell\}} = \eta\})
     \end{aligned}
     $$
     이다.
   - (ii) $D_L = \{\omega \in \Omega_L : 1 \le h \le L \text{인 어떤 } h \text{에서 } \omega(h) \in A\}$로 두면
     $$
     \begin{aligned}
     &\sum_{\zeta \in \mathcal{H}_i^A(L)} m_i^A(\zeta) \\
     &\ = P_{i,L}(D_L) \\
     &\ = 1 - \sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha)
     \end{aligned}
     $$
     이다.
   - (iii) $t = 0$이면 $\Omega_L^{A,+}(i) = \emptyset$이다. $t \ge 1$이면
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha) \\
     &\quad = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{L-1} c_t)_l
     \end{aligned}
     $$
     이고, $i = \tau(\kappa)$이면 이것은 $(Q_A^L c_t)_\kappa$이다.
4. (이산 확률공간) $A$ 밖의 모든 상태에서 $A$에 갈 수 있다고 하자. $t \ge 1$이면 이것은 (H)이고, $t = 0$이면 언제나 성립한다. 그러면 모든 상태 $i$에서 $\sum_{\zeta \in \mathcal{H}_i^A} m_i^A(\zeta) = 1$이다. 따라서 $(\mathcal{H}_i^A, m_i^A)$는 이산 확률공간이다. 이것을 **$i$에서 시작하는 $A$의 첫 도달 경로 공간**이라 하고, 그 확률을 $P_i^A$, 기댓값을 $\mathbb{E}_i^A$로 쓴다. $T$와 $X_T$는 이 공간 위의 확률변수이다. 또 자연수 $L$에서의 값이 $\sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha)$인 수열은 $0$으로 수렴한다.
:::

:::english
Transition matrices, states and $c_m$ are as in the entry on probability vectors and transition matrices, and "one can go to $A$" is as in the entry on accessible states. $n$-step paths, $\Omega_n$ and the product $\theta_P$ along a path are as in the entry on matrix powers as sums over paths; the shifted path $\operatorname{sh}_a \omega$ and the path-space probability $P_{i,n}$ and mass $m_{i,n}$ are as in the entry on the path space of finite time. The set $\mathcal{W}_r$ of paths of finite length and the length are as in the entry on the countability of finite sequences. $s$, $t$, $\tau$, $Q_A$, states outside $A$ and $\Omega_n^A(i)$ are as in the entry on the transition matrix restricted outside a set, and (H) is the assumption of the entry on the geometric bound. Discrete probability spaces, expectations and sums of nonnegative terms over a set are as in the corresponding entries. Below, $r$ is a natural number, $P$ an $r \times r$ transition matrix, $A$ a subset of $\{1, \dots, r\}$ and $i$ a state.

**First-hitting paths.** Let $\mathcal{H}_i^A$ be the set of all $(\ell, \eta) \in \mathcal{W}_r$ such that

- $\ell \ge 1$, $\eta(0) = i$ and $\eta(\ell) \in A$;
- $\eta(h) \notin A$ for every integer $h$ with $1 \le h \le \ell - 1$.

Its elements are the **first-hitting paths from $i$ to $A$**: paths that stop at the first time $h \ge 1$ at which they are in $A$. The starting state $i$ may belong to $A$. For $\zeta = (\ell, \eta) \in \mathcal{H}_i^A$ write
$$
\begin{gathered}
m_i^A(\zeta) = \theta_P(\eta), \\
T(\zeta) = \ell, \qquad X_T(\zeta) = \eta(\ell);
\end{gathered}
$$
$T(\zeta)$ is the **hitting time** and $X_T(\zeta)$ the **state hit**. $T$ and $X_T$ are given by the same formulas on every $\mathcal{H}_i^A$. $m_i^A$ depends on $P$, which is fixed by the context.

**Short notation.** For a state $a$, write $(i, a)$ for the $1$-step path with values $i$, $a$, and consider $(1, (i, a)) \in \mathcal{W}_r$. For $(\ell, \eta) \in \mathcal{W}_r$, let $\eta'$ be the $(\ell + 1)$-step path with value $i$ at $0$ and value $\eta(h - 1)$ at $1 \le h \le \ell + 1$, and write $\operatorname{pre}_i(\ell, \eta) = (\ell + 1, \eta')$, the **path with $i$ put in front**. For a natural number $L$ let
$$
\begin{aligned}
&\Omega_L^{A,+}(i) = \{\alpha \in \Omega_L : \alpha(0) = i, \\
&\qquad \alpha(h) \notin A \ (1 \le h \le L)\}
\end{aligned}
$$
(paths whose states at times $1, \dots, L$ all lie outside $A$), and let $\mathcal{H}_i^A(L) = \{\zeta \in \mathcal{H}_i^A : T(\zeta) \le L\}$.

The following hold.

1. (Basic properties)
   - (i) $\mathcal{H}_i^A$ is countable. For every $\zeta \in \mathcal{H}_i^A$, $m_i^A(\zeta) \ge 0$, $T(\zeta)$ is a natural number and $X_T(\zeta) \in A$.
   - (ii) If $A = \emptyset$, then $\mathcal{H}_i^A = \emptyset$. If $A = \{1, \dots, r\}$, i.e. $t = 0$, then $\mathcal{H}_i^A$ consists of the $(1, (i, a))$, $a \in \{1, \dots, r\}$, and $T = 1$ on all of it.
2. (Splitting by the first step)
   - (i) For $(\ell, \eta) \in \mathcal{H}_i^A$, $\eta(1) \in A$ exactly when $\ell = 1$. The elements of length $1$ are the $(1, (i, a))$ with $a \in A$, and $m_i^A(1, (i, a)) = p_{i,a}$.
   - (ii) If $x \notin A$, then $\operatorname{pre}_i$ is a bijection from $\mathcal{H}_x^A$ onto $\{(\ell, \eta) \in \mathcal{H}_i^A : \eta(1) = x\}$, and for all $\zeta \in \mathcal{H}_x^A$: $T(\operatorname{pre}_i \zeta) = T(\zeta) + 1$, $X_T(\operatorname{pre}_i \zeta) = X_T(\zeta)$ and $m_i^A(\operatorname{pre}_i \zeta) = p_{i,x}\, m_x^A(\zeta)$.
   - (iii) If $F : \mathcal{H}_i^A \to [0, \infty]$ is a function, then in $[0, \infty]$
     $$
     \begin{aligned}
     &\sum_{\zeta \in \mathcal{H}_i^A} F(\zeta)\, m_i^A(\zeta) \\
     &\ = \sum_{a \in A} p_{i,a} F(1, (i, a)) \\
     &\ \ + \sum_{x \notin A} p_{i,x} \Bigl(\sum_{\zeta \in \mathcal{H}_x^A} \\
     &\qquad\quad F(\operatorname{pre}_i \zeta)\, m_x^A(\zeta)\Bigr),
     \end{aligned}
     $$
     where $\sum_{x \notin A}$ is the sum over $\{1, \dots, r\} - A$.
3. (Cutting by length) Let $L$ be a natural number.
   - (i) $\mathcal{H}_i^A(L)$ is finite, and for all $(\ell, \eta) \in \mathcal{H}_i^A(L)$
     $$
     \begin{aligned}
     &m_i^A(\ell, \eta) \\
     &\ = P_{i,L}(\{\omega \in \Omega_L : \\
     &\qquad\quad \omega|_{\{0, \dots, \ell\}} = \eta\}).
     \end{aligned}
     $$
   - (ii) With $D_L = \{\omega \in \Omega_L : \omega(h) \in A \text{ for some } 1 \le h \le L\}$,
     $$
     \begin{aligned}
     &\sum_{\zeta \in \mathcal{H}_i^A(L)} m_i^A(\zeta) \\
     &\ = P_{i,L}(D_L) \\
     &\ = 1 - \sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha).
     \end{aligned}
     $$
   - (iii) If $t = 0$, then $\Omega_L^{A,+}(i) = \emptyset$. If $t \ge 1$, then
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha) \\
     &\quad = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{L-1} c_t)_l,
     \end{aligned}
     $$
     and if $i = \tau(\kappa)$ this equals $(Q_A^L c_t)_\kappa$.
4. (Discrete probability space) Assume that from every state outside $A$ one can go to $A$; for $t \ge 1$ this is (H), and for $t = 0$ it always holds. Then $\sum_{\zeta \in \mathcal{H}_i^A} m_i^A(\zeta) = 1$ for every state $i$, so $(\mathcal{H}_i^A, m_i^A)$ is a discrete probability space, called the **space of first-hitting paths of $A$ starting at $i$**; its probability is written $P_i^A$ and its expectation $\mathbb{E}_i^A$. $T$ and $X_T$ are random variables on it. Moreover the sequence whose value at a natural number $L$ is $\sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha)$ converges to $0$.
:::

## 직관

연쇄가 $A$에 처음 닿을 때까지만 관심이 있다면, 경로를 그 순간에 잘라도 잃는 것이 없습니다. 그렇게 자른 경로들은 길이가 제각각이지만 [[finite-sequences-are-countable|유한열 전체는 가산]]에 의해 모두 모아도 가산 개이므로 이산 확률공간의 표본공간이 될 수 있습니다. 질량은 유한 시각의 경로 공간과 같이 지나간 전이확률의 곱입니다. 이 사이트는 모든 시각에 걸친 경로의 공간을 쓰지 않으므로(가산이 아니게 됩니다), "언젠가 $A$에 닿는다"는 말은 이 공간의 질량의 합이 $1$이라는 (4)로 대신합니다.

(3)은 두 공간을 잇습니다. $L$단계 경로 공간에서 시각 $1, \dots, L$ 사이에 $A$에 닿는 경로는 처음 닿는 시각에서 잘라 첫 도달 경로를 하나씩 얻고, 그 뒤의 움직임은 질량을 모두 더하면 $1$이므로 사라집니다. 그래서 길이 $L$ 이하인 첫 도달 경로의 질량의 합은 "$L$단계 안에 $A$에 닿을 확률"이고, 나머지는 $L$단계 내내 밖에 머문 경로의 무게입니다. (H)가 있으면 그 무게가 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]에 의해 $0$으로 가므로 합이 $1$이 됩니다.

(2)는 첫걸음에서 경로를 나눕니다. 첫걸음에 $A$로 가면 그것으로 끝이고, $A$ 밖의 $x$로 가면 남은 경로는 $x$에서 시작하는 첫 도달 경로입니다. 시작 상태가 $A$ 안이어도 출발은 도달로 치지 않습니다. 이것은 뒤에 "다시 돌아오는 시각"을 다룰 때 필요한 약속입니다.

## 증명

:::idea
(1)과 (2)는 정의를 풀면 된다. (3)은 $L$단계 경로를 처음 $A$에 닿는 시각으로 나누는 것이고, (4)는 질량의 합을 유한 부분집합의 합의 상한으로 보고 (3)과 기하 어림으로 위아래에서 $1$로 끼우는 것이다.
:::

:::hint
(4)에서 $\mathcal{H}_i^A$의 유한 부분집합은 어떤 $\mathcal{H}_i^A(L)$에 들어 있다는 것을 [[finite-sequences-are-countable|유한열 전체는 가산]]의 (3)으로 보이라.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. $[0, \infty]$의 순서와 계산은 [[extended-nonnegative-reals]]의 것이고, "합"은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]](아래에서 "합 항목")의 것이다. 유한집합 위의 실숫값 함수의 합은 합 항목의 (2)의 (i)에 의해 [[sum-over-a-finite-set|유한집합 위의 합]]과 같다.

**(1)의 증명.** (i) $\mathcal{H}_i^A \subseteq \mathcal{W}_r$이므로 [[finite-sequences-are-countable|유한열 전체는 가산]]의 (2)에 의해 가산이다. $P \ge O$이므로 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i)에 의해 $\theta_P(\eta) \ge 0$이다. 나머지는 정의에서 바로 나온다.

(ii) $A = \emptyset$이면 $\eta(\ell) \in A$일 수 없다. $A = \{1, \dots, r\}$이면 $\ell \ge 2$인 원소는 $\eta(1) \notin A$여야 하는데 그런 상태가 없으므로 원소의 길이는 모두 $1$이다. 길이가 $1$인 $(1, \eta)$는 $1 \le h \le 0$인 $h$가 없으므로 $\eta(0) = i$, $\eta(1) \in A$이기만 하면 $\mathcal{H}_i^A$의 원소이다.

**(2)의 증명.** (i) $\ell \ge 2$이면 $h = 1$이 $1 \le h \le \ell - 1$을 만족하므로 $\eta(1) \notin A$이다. $\ell = 1$이면 $\eta(1) = \eta(\ell) \in A$이다. 길이가 $1$인 원소에 대한 나머지 말은 (1)의 (ii)의 끝과 같은 이유이고, $\theta_P((i, a)) = p_{i,a}$이다.

(ii) $\zeta = (\ell, \eta) \in \mathcal{H}_x^A$이고 $\operatorname{pre}_i \zeta = (\ell + 1, \eta')$이라 하자. $\eta'(0) = i$, $\eta'(\ell + 1) = \eta(\ell) \in A$이다. $1 \le h \le \ell$이면 $\eta'(h) = \eta(h - 1)$인데, $h = 1$이면 이것은 $\eta(0) = x \notin A$이고 $2 \le h \le \ell$이면 $1 \le h - 1 \le \ell - 1$이므로 $A$ 밖이다. 따라서 $\operatorname{pre}_i \zeta \in \mathcal{H}_i^A$이고 $\eta'(1) = x$이다. $\operatorname{pre}_i \zeta_1 = \operatorname{pre}_i \zeta_2$이면 길이와 시각 $1$ 이후의 값이 같으므로 $\zeta_1 = \zeta_2$이다. 거꾸로 $(\ell', \eta') \in \mathcal{H}_i^A$이고 $\eta'(1) = x$이면 (i)에 의해 $\ell' \ge 2$이다. [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 시각 $1$부터 본 경로 $\operatorname{sh}_1 \eta'$은 $(\ell' - 1)$단계 경로이고 $\operatorname{sh}_1 \eta'(0) = x$, $\operatorname{sh}_1 \eta'(\ell' - 1) = \eta'(\ell') \in A$이며, $1 \le h \le \ell' - 2$이면 $\operatorname{sh}_1 \eta'(h) = \eta'(h + 1)$이고 $2 \le h + 1 \le \ell' - 1$이므로 $A$ 밖이다. 따라서 $(\ell' - 1, \operatorname{sh}_1 \eta') \in \mathcal{H}_x^A$이고, $\eta'(0) = i$이므로 그 앞에 $i$를 붙이면 $(\ell', \eta')$이다. 곧 $\operatorname{pre}_i$는 전단사이다. $T$와 $X_T$의 식은 정의에서 나온다. 같은 항목의 (4)의 (ii)를 $a = 1$에 쓰면 $\theta_P(\eta') = \theta_P(\eta'|_{\{0, 1\}}) \, \theta_P(\operatorname{sh}_1 \eta') = p_{i,x} \, \theta_P(\eta)$이다.

(iii) $\zeta = (\ell, \eta)$에 $\eta(1) \in \{1, \dots, r\}$를 대응시키는 함수로 $\mathcal{H}_i^A$를 나누면 합 항목의 (8)에 의해 왼쪽은 상태 $y$마다의 조각 위의 합을 $y \in \{1, \dots, r\}$에 대해 더한 것이고, 합 항목의 (6)으로 $y \in A$와 $y \notin A$로 나눈다. $y = a \in A$의 조각은 이 항목의 (2)의 (i)에 의해 $\{(1, (i, a))\}$이고 그 위의 합은 합 항목의 (1)의 (i)에 의해 $F(1, (i, a)) \, p_{i,a}$이다. $y = x \notin A$의 조각 위의 합은 이 항목의 (2)의 (ii)의 전단사와 합 항목의 (7)에 의해 $\sum_{\zeta \in \mathcal{H}_x^A} F(\operatorname{pre}_i \zeta) \, p_{i,x} \, m_x^A(\zeta)$이고, 합 항목의 (4)에 의해 $p_{i,x}$를 밖으로 뺀다. 곱의 순서는 [[extended-nonnegative-reals]]의 (4)의 (i)로 바꾼다.

**(3)의 증명.** (i) $\mathcal{H}_i^A(L) \subseteq \mathcal{W}_r(L)$이므로 유한열 전체는 가산의 (3)의 (i)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $(\ell, \eta) \in \mathcal{H}_i^A(L)$이면 $1 \le \ell \le L$이고, 유한 시각의 경로 공간의 (3)의 (i)($u$는 $i$에 몰린 확률벡터, $k = \ell$, $\alpha = \eta$)과 (1)의 (iii)에 의해 오른쪽은 $m_{i,\ell}(\eta) = \theta_P(\eta)$이다($\eta(0) = i$).

(ii) $W = \{\omega \in \Omega_L : \omega(0) = i\}$로 두자. $W$는 서로소인 두 집합 $\Omega_L^{A,+}(i)$와 $W \cap D_L$의 합집합이다. $\omega \in W \cap D_L$이면 $\{h \in \{1, \dots, L\} : \omega(h) \in A\}$는 공집합이 아니므로 정렬 원리의 (2)에 의해 최소 원소 $h_\omega$가 하나 있고, $(h_\omega, \omega|_{\{0, \dots, h_\omega\}}) \in \mathcal{H}_i^A(L)$이다. 이것을 $q(\omega)$라 하자. $\zeta = (\ell, \eta) \in \mathcal{H}_i^A(L)$이면 $\omega|_{\{0, \dots, \ell\}} = \eta$인 $\omega \in \Omega_L$은 $\omega(0) = i$이고 $\omega(\ell) \in A$이므로 $W \cap D_L$에 속하고, $1 \le h < \ell$에서 $\omega(h) = \eta(h) \notin A$이므로 $h_\omega = \ell$, 곧 $q(\omega) = \zeta$이다. 따라서 $q$로 나눈 $\zeta$의 조각은 정확히 $\{\omega \in \Omega_L : \omega|_{\{0, \dots, \ell\}} = \eta\}$이다. 이 조각은 $W$에 들고, $W$에서는 유한 시각의 경로 공간의 (1)의 (iii)에 의해 $m_{i,L}(\omega) = \theta_P(\omega)$이며 $W$ 밖에서는 $m_{i,L}(\omega) = 0$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 이 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
&\sum_{\omega \in W \cap D_L} \theta_P(\omega) \\
&\quad = \sum_{\zeta \in \mathcal{H}_i^A(L)} m_i^A(\zeta)
\end{aligned}
$$
이고, 왼쪽은 $P_{i,L}(D_L)$이다(유한집합 위의 합의 (5)의 (iii)의 등호). 경로의 합 항목의 (5)의 (ii)에 의해 $\sum_{\omega \in W} \theta_P(\omega) = 1$이므로 유한집합 위의 합의 (5)의 (i)에 의해 둘째 등호를 얻는다.

(iii) $t = 0$이면 모든 상태가 $A$에 속하므로 $\alpha(1) \notin A$인 $\alpha$가 없다. $t \ge 1$이라 하자. $\alpha \in \Omega_L^{A,+}(i)$이면 $\alpha(1) \notin A$이다. $x \notin A$에 대하여, 유한 시각의 경로 공간의 (4)의 (i)($a = 1$, $n = L$)에 의해 $\alpha$를 $\operatorname{sh}_1 \alpha$로 보내는 함수는 $\{\alpha \in \Omega_L^{A,+}(i) : \alpha(1) = x\}$에서 $\Omega_{L-1}^A(x)$로의 전단사이다. $\alpha|_{\{0, 1\}}$은 $(i, x)$ 하나로 정해지고, $\operatorname{sh}_1 \alpha$의 시각 $0, \dots, L - 1$의 상태가 $\alpha(1), \dots, \alpha(L)$이기 때문이다. 같은 항목의 (4)의 (ii)에 의해 $\theta_P(\alpha) = p_{i,x} \, \theta_P(\operatorname{sh}_1 \alpha)$이다. 유한집합 위의 합의 (6), (3), (4)의 (i)과 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha) \\
&\ = \sum_{x \notin A} p_{i,x} \sum_{\beta \in \Omega_{L-1}^A(x)} \theta_P(\beta) \\
&\ = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{L-1} c_t)_l
\end{aligned}
$$
이다(마지막 등호에서 $x = \tau(l)$로 옮긴다). $i = \tau(\kappa)$이면 $i \notin A$이므로 $\Omega_L^{A,+}(i) = \Omega_L^A(i)$이고, 집합 밖으로 제한한 행렬의 (3)의 (ii)에 의해 합은 $(Q_A^L c_t)_\kappa$이다.

**(4)의 증명.** 자연수 $L$에 대하여 $e_L = \sum_{\alpha \in \Omega_L^{A,+}(i)} \theta_P(\alpha)$로 둔다. 먼저 수열 $(e_L)$이 $0$으로 수렴함을 보이자. $t = 0$이면 (3)의 (iii)에 의해 모든 항이 $0$이다. $t \ge 1$이면 (H)와 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (4)에 의해 $(Q_A^n)_{n \ge 0}$은 $O$로 수렴한다. $l$번째 성분이 $p_{i,\tau(l)}$인 $1 \times t$ 행렬을 $\rho$라 하면, [[matrix-product|행렬의 곱]]의 성분의 식에 의해 $e_L$은 $1 \times 1$ 행렬 $\rho \, Q_A^{L-1} c_t$의 성분이다. [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (iii)과 (2)의 (v)에 의해 $L$번째 항이 $\rho \, Q_A^{L-1} c_t$인 행렬열은 $\rho \, O \, c_t = O$로 수렴하고, 따라서 $(e_L)$은 $0$으로 수렴한다.

$\Sigma = \sum_{\zeta \in \mathcal{H}_i^A} m_i^A(\zeta)$로 두자. $\mathcal{H}_i^A$의 유한 부분집합 $E$를 잡자. 유한열 전체는 가산의 (3)의 (ii)에 의해 $E \subseteq \mathcal{W}_r(L_0)$인 $0$ 이상인 정수 $L_0$이 있고, $L = L_0 + 1$로 두면 $E \subseteq \mathcal{H}_i^A(L)$이다. 합 항목의 (1)의 (ii)와 이 항목의 (3)의 (ii)에 의해 $\sum_{\zeta \in E} m_i^A(\zeta) \le 1 - e_L \le 1$이다($e_L \ge 0$). 합 항목의 (2)의 (iii)에 의해 $\Sigma \le 1$이고, [[extended-nonnegative-reals]]의 (2)의 (iv)에 의해 $\Sigma$는 실수이다. 또 모든 자연수 $L$에서 합 항목의 (2)의 (ii)와 이 항목의 (3)의 (ii)에 의해 $1 - e_L \le \Sigma$이다. $\Sigma < 1$이라 가정하면 $\varepsilon = 1 - \Sigma > 0$이고, $(e_L)$이 $0$으로 수렴하므로 $e_L < \varepsilon$인 자연수 $L$이 있다. 그러면 $\Sigma < 1 - e_L$이 되어 모순이다([[proof-by-contradiction|귀류법]]). 따라서 $\Sigma = 1$이다.

$\mathcal{H}_i^A$는 (1)의 (i)에 의해 가산이고 $m_i^A$의 값은 $0$ 이상인 실수이므로 $(\mathcal{H}_i^A, m_i^A)$는 [[discrete-probability-space|이산 확률공간]]이다. $T$와 $X_T$는 실숫값 함수이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 확률변수이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 짧은 첫 도달 경로]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'에서 $A = \{2, 4\}$, $i = 1$이라 합시다. 경로를 값의 열로 적으면 길이 $1$인 첫 도달 경로는 $(1, 2)$, $(1, 4)$이고 질량은 $\frac{1}{4}$, $0$입니다. 길이 $2$인 것은 $(1, 1, 2)$, $(1, 1, 4)$, $(1, 3, 2)$, $(1, 3, 4)$이고 질량은 $\frac{1}{8}$, $0$, $0$, $\frac{1}{12}$입니다. 질량이 $0$인 원소도 $\mathcal{H}_1^A$에 들어 있습니다. 길이 $2$ 이하인 것의 질량의 합은 $\frac{1}{4} + \frac{1}{8} + \frac{1}{12} = \frac{11}{24}$이고, (3)의 (iii)에 의해 $1 - (Q_A^2 c_2)_1 = 1 - \frac{13}{24}$와 같습니다.
:::

:::example[A 안에서 출발하는 경우]
$P = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$, $A = \{1\}$, $i = 1$이라 합시다. 첫걸음에 $1$로 가면 길이 $1$인 첫 도달 경로 $(1, 1)$이고 질량은 $\frac{1}{2}$입니다. $2$로 가면 $2$에 머물다가 $1$로 돌아오는 경로 $(1, 2, \dots, 2, 1)$뿐이고, 길이가 $\ell \ge 2$인 것의 질량은 $(\frac{1}{2})^\ell$입니다. 질량의 합은 $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots = 1$이고, 시각 $0$에 $A$ 안에 있었던 것은 도달로 치지 않습니다.
:::

:::counterexample[A 에 갈 수 없는 상태가 있으면 질량의 합이 1 보다 작다]
$r = 3$, $A = \{3\}$이고
$$
P = \begin{pmatrix} 1/3 & 1/3 & 1/3 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
이라 합시다. 상태 $2$에서는 $2$에만 머물므로 $A$에 갈 수 없습니다. $i = 1$에서 질량이 양수인 첫 도달 경로는 $1$에 $\ell - 1$번 머문 뒤 $3$으로 가는 것뿐이고(상태 $2$를 지나면 $p_{2,3} = 0$이어서 곱이 $0$입니다) 그 질량은 $(\frac{1}{3})^\ell$입니다. 질량의 합은 $\frac{1}{3} + \frac{1}{9} + \cdots = \frac{1}{2}$이어서 $(\mathcal{H}_1^A, m_1^A)$는 이산 확률공간이 아닙니다. (3)의 (ii)로 보면 $L = 3$에서 $\frac{13}{27} = 1 - \frac{14}{27}$이고, 밖에 머문 무게 $\frac{14}{27}$의 대부분은 상태 $2$에 갇힌 경로의 것입니다.
:::

## 확인 질문

:::check[A 가 모든 상태이면 첫 도달 경로 공간은 무엇인가?]
(1)의 (ii)에 의해 원소는 $(1, (i, a))$($a = 1, \dots, r$)이고 질량은 $p_{i,a}$이므로, 첫 도달 경로 공간은 $P$의 $i$번째 행을 확률로 갖는 한 걸음의 공간과 같습니다. $T = 1$이고 $X_T$의 분포는 $i$번째 행입니다.
:::

:::check[i 가 A 의 원소이고 p_{i,i} = 1 이면?]
$i$의 행은 $i$ 말고는 성분이 $0$이므로, 첫걸음이 $i$가 아닌 첫 도달 경로는 질량이 $0$입니다. 질량이 양수인 원소는 $(1, (i, i))$ 하나이고 그 질량이 $1$이어서, (4)의 가정이 성립하면 $P_i^A(T = 1,\ X_T = i) = 1$입니다. (4)의 가정은 $A$ 밖의 상태에 대한 것이므로 이것과 따로 확인합니다.
:::

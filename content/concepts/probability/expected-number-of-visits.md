---
title: 방문 횟수의 기댓값과 근본 행렬
title_en: Expected Number of Visits and the Fundamental Matrix
aliases: [방문 횟수, 방문 횟수의 기댓값, 근본 행렬의 해석, expected number of visits, expected number of times in a state]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 집합 A 에 닿기 전에 A 밖의 상태 y 에 머무는 횟수를 첫 도달 경로 위의 확률변수로 정하고, 그 기댓값이 시각마다 y 에 있을 확률의 합이며 첫걸음 방정식을 만족하고, 출발 상태와 y 가 둘 다 A 밖이면 근본 행렬의 성분과 같다는 것을 증명한다. 흡수 연쇄에서는 이것이 거듭제곱의 성분의 급수의 합과 같다.
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, series-indexed-from-zero, matrix, matrix-product, power-of-linear-map, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, expectation-by-indicators, stochastic-matrix, limit-of-matrix-sequence, matrix-power-as-path-sum, path-space-of-a-transition-matrix, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, fundamental-matrix-of-a-set, first-hitting-path-space, hitting-time-distribution, first-step-equations, absorbing-chain, absorption-is-certain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Example 11.4 (p.409); 11.2절 소절 The Fundamental Matrix 의 Theorem 11.4 와 증명 (p.418), Definition 11.3, Example 11.14 (p.419), 연습문제 34 (p.431); 11.3절 연습문제 1 (p.442); 11.5절 Mean First Passage Time for Ergodic Chains 첫머리 (p.452–453), 식 (11.2)–(11.4) (p.454–455); 12.2절 연습문제 6 (p.491)
    checked: original
    note: "출처 Theorem 11.4(p.418)는 흡수 연쇄의 N 의 ij 성분 n_ij 가 s_i 에서 출발해 s_j 에 있는 횟수의 기댓값이라 하고 'The initial state is counted if i = j' 라고 적는다. 증명(p.418)은 k 단계 뒤 s_j 에 있으면 1 인 확률변수 X^(k) 를 두어 E(X^(0) + X^(1) + ⋯ + X^(n)) = q_ij^(0) + ⋯ + q_ij^(n) 을 얻고 'Letting n tend to infinity' 로 E(X^(0) + X^(1) + ⋯) = n_ij 를 얻는데, 무한히 많은 X^(k) 를 함께 싣는 확률공간과 극한과 기댓값의 교환은 말하지 않는다. 이 항목은 방문 횟수 V_y 를 첫 도달 경로 공간 위의 확률변수로 정하고 기댓값을 집합 위의 0 이상인 항의 합의 순서 바꾸기로 계산하며((2)), 출처의 유한 n 의 등식은 (5)의 (ii)가 n 단계 경로 공간에서 진술하고 극한은 (5)의 (i)이 급수로 진술한다. 출처의 V_y 에 해당하는 횟수는 '흡수되기 전' 의 횟수이고(Definition 11.3 아래 Example 11.14, p.419 의 'before being absorbed'), 이 항목은 흡수 상태의 집합 대신 아무 집합 A 에 대해 진술한다. 출처의 Theorem 11.4 증명은 첫걸음으로 나누지 않는다. 첫걸음으로 경우를 나누는 식은 출처에서 흡수 확률(11.2절 연습문제 34, p.431)과 평균 첫 도달 시각과 평균 재귀 시각(11.5절 소절 Mean First Passage Time 과 Mean Recurrence Time 의 식 (11.2)–(11.4), p.454–455)에 나오고, 이 항목의 (4)는 같은 방법을 방문 횟수에 쓴다. 출처 11.5절 Mean First Passage Time for Ergodic Chains 의 첫머리(p.452–453)는 에르고딕 연쇄의 상태 s_j 를 흡수 상태로 바꾼 새 연쇄의 N 의 성분이 원래 연쇄에서 s_j 에 처음 닿기 전 각 상태에 있는 횟수의 기댓값이라고 하는데, 이것이 이 항목의 A = {j} 인 경우이다. 예시 'A 안에서 출발하는 두 상태의 예' 는 출처 Example 11.4(p.409)의 두 상태 연쇄를 쓰고, A 안의 상태에서 출발해 A 로 돌아오기 전 다른 상태에 있는 횟수를 묻는 것은 12.2절 연습문제 6(p.491)이 0 에서 출발한 도박꾼의 돈이 0 으로 돌아오기 전 M 이 되는 횟수의 기댓값을 묻는 것과 같은 종류이다. 확인 질문 '근본 행렬의 대각성분은 왜 1 이상인가?' 는 Theorem 11.4 의 'The initial state is counted if i = j' 와 같은 내용을 묻는다. 반례 '두 상태가 반반으로 움직일 때 거듭제곱의 합과 다른 예' 의 P 는 11.3절 연습문제 1(a)(p.442)의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, R 이 영행렬이 아니라는 출처 문장 L20965 직접 검색). 경계 경우의 설명 문장 4건, 근거 2건, 이름 하나와 출처 메모 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$s$, $t$, $\tau$, $Q_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이다. 첫 도달 경로 공간 $(\mathcal{H}_i^A, m_i^A)$, 그 확률 $P_i^A$와 기댓값 $\mathbb{E}_i^A$, 도달 시각 $T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, 사건의 기호 $P_i^A(T > k,\ \eta(k) = y)$는 [[hitting-time-distribution|첫 도달 시각의 분포]]의 것이다. $0$ 이상인 확률변수의 기댓값은 [[expectation|기댓값]]의 것이고, $[0, \infty]$와 집합 위의 $0$ 이상인 항의 합, $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. 흡수 연쇄, 일시 상태, $A_P$, $N$은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, $n$단계 경로 공간 $(\Omega_n, m_{i,n})$과 그 기댓값 $\mathbb{E}_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 0부터 번호가 붙은 수열의 급수와 그 합 $\sum_{k=0}^{\infty}$는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다.

아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고, $A$ 밖의 모든 상태에서 $A$에 갈 수 있다고 가정한다. 그러면 첫 도달 경로 공간의 (4)에 의해 모든 상태 $i$에서 $(\mathcal{H}_i^A, m_i^A)$는 이산 확률공간이다. $i$는 상태이고 $y$는 $A$ 밖의 상태이다. 상태 $i$, $y$에 대하여 $[i = y]$는 $i = y$이면 $1$, $i \ne y$이면 $0$인 실수이다.

**방문 횟수.** $(\ell, \eta) \in \mathcal{H}_i^A$에 대하여
$$
\begin{aligned}
&V_y(\ell, \eta) = \bigl|\{h \in \mathbb{Z} : 0 \le h \le \ell - 1, \\
&\qquad\qquad \eta(h) = y\}\bigr|
\end{aligned}
$$
로 정하고, 이것을 **$A$에 닿기 전 $y$의 방문 횟수**라 한다. 곧 시각 $0$부터 도달 시각 바로 앞까지 $y$에 있는 시각의 개수이다. $V_y$는 모든 $\mathcal{H}_i^A$ 위에서 같은 식으로 정한 함수이다.

다음이 성립한다.

1. (기댓값은 유한) $V_y$는 값이 $0$ 이상인 정수인 확률변수이고, 모든 $\zeta \in \mathcal{H}_i^A$에서 $V_y(\zeta) \le T(\zeta)$이다. $V_y$의 기댓값이 있고 $\mathbb{E}_i^A(V_y) \le \mathbb{E}_i^A(T)$이다.
2. (시각마다의 확률의 합) $[0, \infty]$에서
   $$
   \begin{aligned}
   &\mathbb{E}_i^A(V_y) \\
   &\ = \sum_{k \in \mathbb{Z}_{\ge 0}} P_i^A(T > k,\ \eta(k) = y)
   \end{aligned}
   $$
   이다. 따라서 $k$에서의 값이 $P_i^A(T > k,\ \eta(k) = y)$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $\mathbb{E}_i^A(V_y)$이다.
3. (근본 행렬의 성분) $t \ge 1$이고 $i = \tau(\kappa)$, $y = \tau(l)$이면 $\mathbb{E}_i^A(V_y) = (N_A)_{\kappa,l}$이다.
4. (첫걸음 방정식)
   $$
   \begin{aligned}
   \mathbb{E}_i^A(V_y) &= [i = y] \\
   &\ \ + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(V_y)
   \end{aligned}
   $$
   이다. 합은 $A$ 밖의 상태 $x$ 전체에 대한 것이다. 특히 $i \in A$이고 $y = \tau(l)$이면 $\mathbb{E}_i^A(V_y) = \sum_{l'=1}^{t} p_{i,\tau(l')} (N_A)_{l',l}$이다.
5. (흡수 연쇄) $P$가 흡수 연쇄이고 $A = A_P$이며 $y$가 일시 상태라 하자.
   - (i) $k$에서의 값이 $(P^k)_{i,y}$인 0부터 번호가 붙은 수열의 급수는 수렴하고
     $$
     \sum_{k=0}^{\infty} (P^k)_{i,y} = \mathbb{E}_i^{A_P}(V_y)
     $$
     이다. 특히 $i = \tau(\kappa)$, $y = \tau(l)$이면 이 합은 $N_{\kappa,l}$이다.
   - (ii) $0$ 이상인 정수 $n$에 대하여, $\omega \in \Omega_n$에서의 값이 $\bigl|\{k \in \mathbb{Z} : 0 \le k \le n,\ \omega(k) = y\}\bigr|$인 확률변수를 $V_{y,n}$이라 하면 $V_{y,n}$의 기댓값이 있고 $\mathbb{E}_{i,n}(V_{y,n}) = \sum_{k=0}^{n} (P^k)_{i,y}$이다.
:::

:::english
$s$, $t$, $\tau$, $Q_A$ and the states outside $A$ are as in the entry on the transition matrix restricted outside a set, and $N_A$ is as in the entry on the fundamental matrix of a set. The first-hitting path space $(\mathcal{H}_i^A, m_i^A)$, its probability $P_i^A$ and expectation $\mathbb{E}_i^A$, and the hitting time $T$ are as in the entry on first-hitting path spaces, and the event notation $P_i^A(T > k,\ \eta(k) = y)$ is as in the entry on the distribution of the hitting time. Expected values of nonnegative random variables are as in the entry on expectation, and $[0, \infty]$, sums of nonnegative terms over a set, and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ are as in the entry on sums of nonnegative terms over a set. Absorbing chains, transient states, $A_P$ and $N$ are as in the entry on absorbing chains, and the $n$-step path space $(\Omega_n, m_{i,n})$ and its expectation $\mathbb{E}_{i,n}$ are as in the entry on path spaces of finitely many times. Series of sequences indexed from zero and their sums $\sum_{k=0}^{\infty}$ are as in the entry on sums of sequences indexed from zero.

Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix and $A$ is a subset of $\{1, \dots, r\}$, and we assume that it is possible to go from every state outside $A$ to $A$. Then, by (4) of the entry on first-hitting path spaces, $(\mathcal{H}_i^A, m_i^A)$ is a discrete probability space for every state $i$. $i$ is a state and $y$ is a state outside $A$. For states $i$, $y$, $[i = y]$ is the real number $1$ if $i = y$ and $0$ if $i \ne y$.

**Number of visits.** For $(\ell, \eta) \in \mathcal{H}_i^A$ put
$$
\begin{aligned}
&V_y(\ell, \eta) = \bigl|\{h \in \mathbb{Z} : 0 \le h \le \ell - 1, \\
&\qquad\qquad \eta(h) = y\}\bigr|,
\end{aligned}
$$
called the **number of visits to $y$ before reaching $A$**: the number of times from $0$ up to just before the hitting time at which the path is at $y$. $V_y$ is the function defined by the same formula on every $\mathcal{H}_i^A$.

The following hold.

1. (Finite expectation) $V_y$ is a random variable whose values are nonnegative integers, and $V_y(\zeta) \le T(\zeta)$ for every $\zeta \in \mathcal{H}_i^A$. $V_y$ has an expected value, and $\mathbb{E}_i^A(V_y) \le \mathbb{E}_i^A(T)$.
2. (Sum of probabilities over times) In $[0, \infty]$,
   $$
   \begin{aligned}
   &\mathbb{E}_i^A(V_y) \\
   &\ = \sum_{k \in \mathbb{Z}_{\ge 0}} P_i^A(T > k,\ \eta(k) = y).
   \end{aligned}
   $$
   Hence the series of the sequence indexed from zero whose value at $k$ is $P_i^A(T > k,\ \eta(k) = y)$ converges, with sum $\mathbb{E}_i^A(V_y)$.
3. (Entries of the fundamental matrix) If $t \ge 1$, $i = \tau(\kappa)$ and $y = \tau(l)$, then $\mathbb{E}_i^A(V_y) = (N_A)_{\kappa,l}$.
4. (First-step equation)
   $$
   \begin{aligned}
   \mathbb{E}_i^A(V_y) &= [i = y] \\
   &\ \ + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(V_y),
   \end{aligned}
   $$
   the sum being over all states $x$ outside $A$. In particular, if $i \in A$ and $y = \tau(l)$, then $\mathbb{E}_i^A(V_y) = \sum_{l'=1}^{t} p_{i,\tau(l')} (N_A)_{l',l}$.
5. (Absorbing chains) Let $P$ be an absorbing chain, $A = A_P$, and $y$ a transient state.
   - (i) The series of the sequence indexed from zero whose value at $k$ is $(P^k)_{i,y}$ converges, and
     $$
     \sum_{k=0}^{\infty} (P^k)_{i,y} = \mathbb{E}_i^{A_P}(V_y).
     $$
     In particular, if $i = \tau(\kappa)$ and $y = \tau(l)$, this sum is $N_{\kappa,l}$.
   - (ii) For an integer $n \ge 0$, let $V_{y,n}$ be the random variable whose value at $\omega \in \Omega_n$ is $\bigl|\{k \in \mathbb{Z} : 0 \le k \le n,\ \omega(k) = y\}\bigr|$. Then $V_{y,n}$ has an expected value and $\mathbb{E}_{i,n}(V_{y,n}) = \sum_{k=0}^{n} (P^k)_{i,y}$.
:::

## 직관

[[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]] $N_A = I_t + Q_A + Q_A^2 + \cdots$의 $(\kappa, l)$ 성분은 $(Q_A^k)_{\kappa,l}$들의 합이고, [[hitting-time-distribution|첫 도달 시각의 분포]]의 (1)에 의해 $(Q_A^k)_{\kappa,l}$은 "시각 $k$까지 $A$에 닿지 않았고 시각 $k$에 $\tau(l)$에 있을" 확률입니다. 시각마다 "그때 $y$에 있으면 $1$, 아니면 $0$"을 세어 모두 더한 것이 방문 횟수이므로, 그 기댓값은 시각마다의 확률을 더한 것이 됩니다((2)). 기댓값과 무한 합의 순서를 바꾸는 이 단계는 모든 항이 $0$ 이상이어서 할 수 있습니다. 그래서 근본 행렬의 성분은 "$A$에 닿기 전에 $y$를 방문할 횟수의 기댓값"으로 읽힙니다((3)). 시작 시각 $0$도 세므로 $i = y$이면 방문 횟수는 적어도 $1$입니다.

첫걸음 방정식 (4)는 경로를 첫걸음으로 나눈 것입니다. 시각 $0$에 $y$에 있으면 $1$을 세고, 첫걸음에 $A$ 밖의 $x$로 가면 거기서부터 다시 센 방문 횟수가 남습니다. 첫걸음에 $A$로 가면 더 셀 것이 없습니다. 출발 상태 $i$가 $A$ 안에 있어도 이 식은 맞고, 그때는 $A$로 "돌아오기" 전의 방문 횟수를 셉니다.

흡수 연쇄에서는 흡수된 뒤 일시 상태로 돌아오는 경로의 확률이 $0$이므로 "흡수되기 전의 방문"과 "모든 시각의 방문"의 기댓값이 같습니다. (5)의 (ii)는 시각 $n$까지의 방문 횟수의 기댓값이 $(P^k)_{i,y}$의 합이라는 것이고, (5)의 (i)은 $n$을 늘려 가면 그 합이 방문 횟수의 기댓값에 다가간다는 것입니다. 흡수 연쇄가 아니면 둘은 다를 수 있습니다(반례).

## 증명

:::idea
(2)는 $V_y$를 시각 $k$마다의 $0$ 또는 $1$의 합으로 쓰고, 집합 위의 $0$ 이상인 항의 합에서 경로에 대한 합과 시각에 대한 합의 순서를 바꾸는 것이다. (3)은 (2)의 항이 $(Q_A^k)_{\kappa,l}$이라는 것과 노이만 급수 $\sum_k Q_A^k = N_A$의 성분이다. (4)는 첫 도달 경로 공간의 첫걸음 나누기에 $F = V_y$를 넣는다. (5)는 흡수 연쇄에서 $(P^k)_{i,y}$가 (2)의 항과 같다는 [[absorption-is-certain|흡수는 확실하다]]의 (2)의 (i)에서 나온다.
:::

:::hint
$(\ell, \eta) \in \mathcal{H}_i^A$와 $k \in \mathbb{Z}_{\ge 0}$에 대하여 $w((\ell, \eta), k)$를 "$k < \ell$이고 $\eta(k) = y$이면 $1$, 아니면 $0$"으로 두라. $V_y(\ell, \eta)$는 $k$에 대한 $w$의 합이고, $P_i^A(T > k,\ \eta(k) = y)$는 경로에 대한 $w \cdot m_i^A$의 합이다.
:::

:::proof
"합 항목"은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]을, "유한 합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을, "첫 도달 항목"은 [[first-hitting-path-space|첫 도달 경로 공간]]을 뜻한다. $P_i^A$, $m_i^A$, $\mathbb{E}_i^A$를 줄여 $P_i$, $m_i$, $\mathbb{E}_i$로 쓴다. $\zeta = (\ell, \eta) \in \mathcal{H}_i^A$에 대하여
$$
\begin{aligned}
&K_\zeta = \{h \in \mathbb{Z} : 0 \le h \le \ell - 1, \\
&\qquad\qquad \eta(h) = y\}
\end{aligned}
$$
로 두면 $V_y(\zeta) = |K_\zeta|$이다.

**(1)의 증명.** $\ell \ge 1$이므로 $\{0, \dots, \ell - 1\}$은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (1)의 (i)에 의해 원소를 $\ell$개 갖는 유한집합이고, $K_\zeta$는 그 부분집합이다. 유한 합 항목의 (4)의 (iv)와 (5)의 (iii)에 의해 $|K_\zeta| = \sum_{h \in K_\zeta} 1 \le \sum_{h \in \{0, \dots, \ell - 1\}} 1 = \ell$이다. 따라서 $V_y(\zeta)$는 $0$ 이상인 정수이고 $V_y(\zeta) \le \ell = T(\zeta)$이다. $V_y$는 $\mathcal{H}_i^A$에서 $\mathbb{R}$로의 함수이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 정의에 의해 확률변수이다. [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 $T$의 기댓값이 있으므로, [[expectation|기댓값]]의 (1)의 (i)에 의해 $\mathbb{E}_i(T) = \sum_{\zeta} T(\zeta)\, m_i(\zeta)$는 실수이다. 합 항목의 (3)에 의해 $\sum_{\zeta} V_y(\zeta)\, m_i(\zeta) \le \sum_{\zeta} T(\zeta)\, m_i(\zeta)$이고, 왼쪽이 $\infty$가 아니므로 기댓값의 (1)의 (i)에 의해 $V_y$의 기댓값이 있다.

**(2)의 증명.** $\zeta = (\ell, \eta) \in \mathcal{H}_i^A$와 $k \in \mathbb{Z}_{\ge 0}$에 대하여 $w(\zeta, k)$를 $k \in K_\zeta$이면 $1$, 아니면 $0$으로 정한다. $k \in K_\zeta$인 것은 정확히 $k < \ell$이고 $\eta(k) = y$일 때이다.

$\zeta$를 고정하면 $w(\zeta, \cdot)$은 $\mathbb{Z}_{\ge 0} - K_\zeta$에서 $0$이므로, 합 항목의 (3)과 (11)에 의해
$$
\begin{aligned}
\sum_{k \in \mathbb{Z}_{\ge 0}} w(\zeta, k) &= \sum_{k \in K_\zeta} 1 \\
&= |K_\zeta| = V_y(\zeta)
\end{aligned}
$$
이다. $k$를 고정하고 $E_k = \{(\ell, \eta) \in \mathcal{H}_i^A : k < \ell,\ \eta(k) = y\}$로 두면, $\zeta$에서의 값이 $w(\zeta, k)\, m_i(\zeta)$인 함수는 $E_k$ 위에서 $m_i(\zeta)$이고 $E_k$ 밖에서 $0$이므로 합 항목의 (3)과 [[discrete-probability-space|이산 확률공간]]의 확률의 정의에 의해
$$
\sum_{\zeta \in \mathcal{H}_i^A} w(\zeta, k)\, m_i(\zeta) = P_i(E_k)
$$
이다. $P_i(E_k)$는 [[hitting-time-distribution|첫 도달 시각의 분포]]의 기호로 $P_i(T > k,\ \eta(k) = y)$이다. 이제 합 항목의 (4)의 상수배($c = m_i(\zeta)$)와 (9)에 의해
$$
\begin{aligned}
\mathbb{E}_i(V_y) &= \sum_{\zeta} \Bigl( \sum_{k} w(\zeta, k) \Bigr) m_i(\zeta) \\
&= \sum_{\zeta} \sum_{k} w(\zeta, k)\, m_i(\zeta) \\
&= \sum_{k} \sum_{\zeta} w(\zeta, k)\, m_i(\zeta) \\
&= \sum_{k \in \mathbb{Z}_{\ge 0}} P_i(E_k)
\end{aligned}
$$
이다. 여기서 $\zeta$는 $\mathcal{H}_i^A$, $k$는 $\mathbb{Z}_{\ge 0}$ 위를 움직인다. 첫 줄은 $0$ 이상인 확률변수의 기댓값의 정의이고, 기댓값의 (1)의 (i)에 의해 (1)의 실수 $\mathbb{E}_i(V_y)$와 같다. $P_i(E_k)$는 $[0, \infty)$의 원소이고 (1)에 의해 이 합은 $\infty$가 아니므로, 합 항목의 (10)의 (iii)에 의해 뒤 문장이 나온다.

**(3)의 증명.** 도달 시각의 분포의 (1)에 의해 $0$ 이상인 모든 정수 $k$에서 $P_i(T > k,\ \eta(k) = y) = (Q_A^k)_{\kappa,l}$이다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (2)의 (i)에 의해 행렬의 급수 $\sum_{k=0}^{\infty} Q_A^k$는 수렴하고 그 합은 $N_A$이므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 (3)의 (ii)에 의해 $k$에서의 값이 $(Q_A^k)_{\kappa,l}$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $(N_A)_{\kappa,l}$이다. 이 수열은 (2)의 수열과 같은 수열이므로 (2)에 의해 $\mathbb{E}_i(V_y) = (N_A)_{\kappa,l}$이다.

**(4)의 증명.** 첫 도달 항목의 (2)의 (iii)에 $F = V_y$를 넣는다. 그 왼쪽은 $\mathbb{E}_i(V_y)$이다.

$a \in A$이면 $(1, (i, a))$에서 $K = \{h \in \mathbb{Z} : 0 \le h \le 0,\ \eta(h) = y\}$이고 $\eta(0) = i$이므로 $V_y(1, (i, a)) = [i = y]$이다.

$x \notin A$이고 $\zeta = (\ell, \eta) \in \mathcal{H}_x^A$이면 $\operatorname{pre}_i \zeta = (\ell + 1, \eta')$에서 $\eta'(0) = i$이고 $1 \le h \le \ell$이면 $\eta'(h) = \eta(h - 1)$이다. $K' = K_{\operatorname{pre}_i \zeta}$를 $h = 0$인 부분과 $h \ge 1$인 부분으로 나누면, 앞부분은 $i = y$일 때 $\{0\}$, 아닐 때 $\emptyset$이고, 뒷부분은 $h$를 $h - 1$로 보내는 함수로 $K_\zeta$와 전단사로 대응한다. 유한 합 항목의 (5)의 (i), (3), (4)의 (iv)에 의해 $V_y(\operatorname{pre}_i \zeta) = [i = y] + V_y(\zeta)$이다. 따라서 합 항목의 (4)와 첫 도달 항목의 (4)의 $\sum_{\zeta} m_x(\zeta) = 1$에 의해
$$
\begin{aligned}
&\sum_{\zeta \in \mathcal{H}_x^A} V_y(\operatorname{pre}_i \zeta)\, m_x(\zeta) \\
&\quad = [i = y] + \mathbb{E}_x(V_y)
\end{aligned}
$$
이다. (1)에 의해 나오는 값이 모두 실수이므로, 첫 도달 항목의 (2)의 (iii)의 오른쪽은 유한집합 위의 실수의 합이고 유한 합 항목의 (4)의 (i)과 (5)의 (ii)에 의해
$$
\begin{aligned}
\mathbb{E}_i(V_y) &= [i = y] \sum_{x' \in \{1, \dots, r\}} p_{i,x'} \\
&\ \ + \sum_{x \notin A} p_{i,x}\, \mathbb{E}_x(V_y)
\end{aligned}
$$
이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)과 유한 합 항목의 (2)의 (ii)에 의해 첫 합은 $1$이다.

$i \in A$이고 $y = \tau(l)$이면 $y \notin A$이므로 $[i = y] = 0$이다. 둘째 합을 유한 합 항목의 (3)과 (2)의 (i)로 $\tau$를 따라 옮기고 (3)을 쓰면 $\sum_{l'=1}^{t} p_{i,\tau(l')} (N_A)_{l',l}$이다.

**(5)의 증명.** (i) [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $A = A_P$는 이 항목의 가정을 만족한다. 같은 항목의 (2)의 (i)을 $n = k$로 쓰면 $0$ 이상인 모든 정수 $k$에서 $(P^k)_{i,y} = P_i(T > k,\ \eta(k) = y)$이므로, 두 0부터 번호가 붙은 수열은 같고 (2)에서 나온다. $i = \tau(\kappa)$, $y = \tau(l)$이면 (3)과 $N = N_{A_P}$에서 나온다.

(ii) $k \in \{0, \dots, n\}$마다 사건 $\{\omega \in \Omega_n : \omega(k) = y\}$를 두면, $V_{y,n}(\omega)$는 $\omega$가 속하는 이 사건들의 개수이다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $V_{y,n}$의 기댓값이 있고 $\mathbb{E}_{i,n}(V_{y,n}) = \sum_{k \in \{0, \dots, n\}} P_{i,n}(\omega(k) = y)$이며, 흡수는 확실하다의 (2)의 (i)에 의해 그 항은 $(P^k)_{i,y}$이다. 유한 합 항목의 (3)을 $j$를 $j - 1$로 보내는 전단사 $\{1, \dots, n + 1\} \to \{0, \dots, n\}$에 쓰고 (2)의 (i)을 쓰면 이 합은 $\sum_{j=1}^{n+1} (P^{j-1})_{i,y}$이고, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 유한 합의 정의에 의해 $\sum_{k=0}^{n} (P^k)_{i,y}$이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 방문 횟수]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '네 상태의 예는 흡수 연쇄'의 $P$에서 $A_P = \{2, 4\}$, $\tau(1) = 1$, $\tau(2) = 3$이고 $N = \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix}$입니다. (3)에 의해 상태 $1$에서 출발하면 흡수되기 전 상태 $1$에 $\frac{8}{3}$번(시각 $0$ 포함), 상태 $3$에 $1$번 있을 것으로 기대됩니다.

(4)로 첫 값을 다시 확인하면 $p_{1,1} = \frac{1}{2}$, $p_{1,3} = \frac{1}{4}$이므로
$$
1 + \tfrac{1}{2} \cdot \tfrac{8}{3} + \tfrac{1}{4} \cdot \tfrac{4}{3} = 1 + \tfrac{4}{3} + \tfrac{1}{3} = \tfrac{8}{3}
$$
입니다. (5)의 (ii)에 의해 시각 $n$까지의 방문 횟수의 기댓값은 $(P^0)_{1,1} + \cdots + (P^n)_{1,1}$이고, $(P^k)_{1,1}$이 $k = 0, 1, 2, 3$에서 $1$, $\frac{1}{2}$, $\frac{1}{3}$, $\frac{17}{72}$이므로 이 합은 $n = 0, 1, 2, 3$에서 $1$, $\frac{3}{2}$, $\frac{11}{6}$, $\frac{149}{72}$입니다. (5)의 (i)에 의해 이 합은 $n$이 커지며 $\frac{8}{3}$에 다가갑니다.
:::

:::example[A 안에서 출발하는 두 상태의 예]
$a = \frac{1}{3}$, $b = \frac{1}{4}$로 두고
$$
\begin{aligned}
P &= \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix} \\
&= \begin{pmatrix} 2/3 & 1/3 \\ 1/4 & 3/4 \end{pmatrix}
\end{aligned}
$$
에서 $A = \{1\}$이라 합시다. $A$ 밖의 상태는 $2$뿐이고 $p_{2,1} > 0$이므로 가정이 성립하며, $t = 1$, $\tau(1) = 2$, $Q_A = \begin{pmatrix} 3/4 \end{pmatrix}$, $N_A = \begin{pmatrix} 4 \end{pmatrix}$입니다. (3)에 의해 상태 $2$에서 출발하면 상태 $1$에 닿기 전 상태 $2$에 $4$번 있을 것으로 기대됩니다. (4)의 뒤 문장에 의해 상태 $1$에서 출발하면 $\mathbb{E}_1^A(V_2) = p_{1,2} \cdot 4 = \frac{4}{3}$입니다. 이것은 상태 $1$을 떠났다가 $1$로 돌아오기 전까지 상태 $2$에 있는 횟수의 기댓값입니다. 이 $P$는 흡수 상태가 없으므로 흡수 연쇄가 아니지만 (1)–(4)는 쓸 수 있습니다.
:::

:::counterexample[두 상태가 반반으로 움직일 때 거듭제곱의 합과 다른 예]
$P = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$와 $A = \{2\}$는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 확인 질문 '두 상태가 모두 반반으로 움직일 때 목적지가 상태 2 이면?'의 것입니다. $Q_A = \begin{pmatrix} 1/2 \end{pmatrix}$이고 $N_A = \begin{pmatrix} 2 \end{pmatrix}$이므로 (3)에 의해 $\mathbb{E}_1^A(V_1) = 2$입니다. 한편 $P^k$는 $k \ge 1$에서 모두 $P$이므로 $(P^k)_{1,1}$은 $k = 0$에서 $1$, $k \ge 1$에서 $\frac{1}{2}$이고, $n$번째 부분합 $1 + \frac{n}{2}$은 유계가 아니어서 급수 $\sum_{k} (P^k)_{1,1}$은 발산합니다. 상태 $2$에 간 경로가 다시 상태 $1$로 돌아오기 때문입니다. 흡수 연쇄가 아니면 (5)의 (i)처럼 방문 횟수의 기댓값을 $P^k$의 성분의 합으로 쓸 수 없고, (2)의 항 $P_i^A(T > k,\ \eta(k) = y)$를 써야 합니다.
:::

## 확인 질문

:::check[근본 행렬의 대각성분은 왜 1 이상인가?]
$i = y = \tau(l)$이면 시각 $0$에 $y$에 있으므로 $0 \in K_\zeta$이고 모든 $\zeta$에서 $V_y(\zeta) \ge 1$입니다. 따라서 $\mathbb{E}_i^A(V_y) \ge 1$이고 (3)에 의해 $(N_A)_{l,l} \ge 1$입니다. 이것은 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (3)의 $N_A \ge I_t$와 맞습니다.
:::

:::check[흡수 상태에서 출발하면 일시 상태의 방문 횟수는?]
$P$가 흡수 연쇄이고 $i$가 흡수 상태이면, (4)의 뒤 문장에서 $i$의 행은 $p_{i,i} = 1$ 말고 모두 $0$이므로 $p_{i,\tau(l')} = 0$이고 $\mathbb{E}_i^{A_P}(V_y) = 0$입니다. (5)의 (i)로 보아도 모든 $k$에서 $(P^k)_{i,y} = 0$이므로 합은 $0$입니다.
:::

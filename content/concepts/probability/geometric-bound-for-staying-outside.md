---
title: 밖에 머물 확률의 기하 어림
title_en: Geometric Bound for Staying Outside a Set
aliases: [Q_A 의 거듭제곱은 영행렬로 간다, 흡수될 확률은 1 의 행렬판, beta_A, geometric decay of Q^n, absorption bound]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 전이행렬 P 와 상태의 집합 A 에서, A 밖의 모든 상태에서 A 에 갈 수 있으면 A 밖으로 제한한 행렬 Q_A 의 r − 1 제곱의 행의 합이 모두 1 보다 작다는 것을 보이고, 그 최댓값 β_A 로 Q_A 의 거듭제곱의 성분을 기하적으로 어림해 Q_A^n 이 영행렬로 수렴한다는 것을 증명한다. A 밖에 A 에 갈 수 없는 상태가 있으면 Q_A^n 이 영행렬로 가지 않는다는 것도 진술한다.
requires: [function, finite-set, image-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, proof-by-contradiction, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, power-of-a-real-number, sequence, limit-of-sequence, limit-is-unique, geometric-sequence-limit, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, matrix-power-as-path-sum, accessible-states, transition-matrix-outside-a-set]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 Probability of Absorption 의 Theorem 11.3 과 그 증명 (p.417–418)
    checked: original
    note: "출처의 Theorem 11.3 은 흡수 연쇄에서 흡수될 확률이 1 이라는 것(Q^n → 0)이다. 증명은 흡수하지 않는 상태 s_j 마다 흡수 상태에 닿는 데 필요한 가장 적은 단계의 수 m_j 와, s_j 에서 시작해 m_j 단계 안에 흡수되지 않을 확률 p_j 를 두고 'p_j < 1' 이라 적은 뒤, m_j 의 최댓값 m 과 p_j 의 최댓값 p 로 m 단계 안에 흡수되지 않을 확률이 p 이하, 2m 단계 안에는 p^2 이하라고 하고, p < 1 이므로 이 확률들이 0 으로 가며 n 단계 안에 흡수되지 않을 확률은 단조감소이므로 그것도 0 으로 간다고 한다(p.417–418). p_j < 1 의 까닭은 적지 않고, 2m 단계의 어림과 단조성은 확률의 말로 한 줄씩 적는다. 이 항목은 A 가 흡수 상태의 집합이라고 가정하지 않고, 상태마다의 단계 수 대신 모든 상태에 같은 r − 1 을 쓰며((2)), 2m 단계의 어림을 행렬의 성분별 순서로 증명한다((3)). p_j < 1 에 해당하는 것은 이 사이트의 '갈 수 있는 상태' 항목 (5)의 (iii)과 '집합 밖으로 제한한 행렬' 항목 (4)의 (ii)로 보인다. 출처의 p 에 해당하는 수를 이 항목은 β_A 로 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유한열 항목 메모의 출처 주장('countabl' 등 세 검색어 22건)을 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 성분별 순서 $\le$, $\ge O$와 $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, "$A$에 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이다. $s$, $t$, $\tau$, $Q_A$, $R_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이다. 0부터 번호가 붙은 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고 $t \ge 1$, 곧 $A \ne \{1, \dots, r\}$이다. 다음 가정을 (H)라 부른다.

> (H) $A$ 밖의 모든 상태에서 $A$에 갈 수 있다.

다음이 성립한다. 아래에서 $n$, $m$, $j$는 $0$ 이상인 정수이다.

1. (단조) $O \le Q_A^{n+1} c_t \le Q_A^n c_t \le c_t$이다. 따라서 $m \le n$이면 $Q_A^n c_t \le Q_A^m c_t$이다.
2. (r − 1 단계의 어림) (H)를 가정하자. 그러면 $s \ge 1$이고 $r \ge 2$이며, $Q_A^{r-1} c_t$의 성분은 모두 $1$보다 작다. 공집합이 아닌 유한집합 $\{(Q_A^{r-1} c_t)_k : k \in \{1, \dots, t\}\}$의 최댓값을 $\beta_A$로 쓰면 $0 \le \beta_A < 1$이고 $Q_A^{r-1} c_t \le \beta_A c_t$이다.
3. (기하 어림) (H)를 가정하자. $n \ge j(r - 1)$이면 $Q_A^n c_t \le \beta_A^{\,j} c_t$이고, 모든 $k, l \in \{1, \dots, t\}$에서 $0 \le (Q_A^n)_{k,l} \le \beta_A^{\,j}$이다.
4. (영행렬로 수렴) (H)를 가정하면 0부터 번호가 붙은 행렬열 $(Q_A^n)_{n \ge 0}$은 $t \times t$ 영행렬 $O$로 수렴한다.
5. (가정이 없을 때) $k \in \{1, \dots, t\}$이고 $\tau(k)$에서 $A$에 갈 수 없으면 모든 $n$에서 $(Q_A^n c_t)_k = 1$이다. 따라서 $(Q_A^n)_{n \ge 0}$이 $O$로 수렴하는 것은 정확히 (H)가 성립할 때이다.
:::

:::english
Transition matrices, the entrywise order $\le$, $\ge O$ and $c_m$ are as in the entry on probability vectors and transition matrices, and "one can go to $A$" is as in the entry on accessible states. $s$, $t$, $\tau$, $Q_A$, $R_A$ and states outside $A$ are as in the entry on the transition matrix restricted outside a set. Convergence of a sequence of matrices indexed from $0$ is as in the entry on limits of sequences of matrices. Below, $r$ is a natural number, $P$ an $r \times r$ transition matrix and $A$ a subset of $\{1, \dots, r\}$ with $t \ge 1$, i.e. $A \ne \{1, \dots, r\}$. The following assumption is called (H).

> (H) From every state outside $A$ one can go to $A$.

The following hold, $n$, $m$, $j$ being integers $\ge 0$.

1. (Monotone) $O \le Q_A^{n+1} c_t \le Q_A^n c_t \le c_t$. Hence $Q_A^n c_t \le Q_A^m c_t$ whenever $m \le n$.
2. (Bound after $r - 1$ steps) Assume (H). Then $s \ge 1$, $r \ge 2$, and every entry of $Q_A^{r-1} c_t$ is less than $1$. Writing $\beta_A$ for the maximum of the nonempty finite set $\{(Q_A^{r-1} c_t)_k : k \in \{1, \dots, t\}\}$, we have $0 \le \beta_A < 1$ and $Q_A^{r-1} c_t \le \beta_A c_t$.
3. (Geometric bound) Assume (H). If $n \ge j(r - 1)$, then $Q_A^n c_t \le \beta_A^{\,j} c_t$, and $0 \le (Q_A^n)_{k,l} \le \beta_A^{\,j}$ for all $k, l \in \{1, \dots, t\}$.
4. (Convergence to the zero matrix) Under (H), the sequence $(Q_A^n)_{n \ge 0}$ indexed from $0$ converges to the $t \times t$ zero matrix $O$.
5. (Without the assumption) If $k \in \{1, \dots, t\}$ and one cannot go from $\tau(k)$ to $A$, then $(Q_A^n c_t)_k = 1$ for all $n$. Hence $(Q_A^n)_{n \ge 0}$ converges to $O$ exactly when (H) holds.
:::

## 직관

$(Q_A^n c_t)_k$는 상태 $\tau(k)$에서 출발해 $n$단계 내내 $A$ 밖에 머무는 경로의 무게입니다([[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (3)의 (ii)). 오래 머물수록 조건이 까다로워지므로 $n$이 커져도 늘지 않습니다. 이것이 (1)입니다. $P = I_r$처럼 줄지 않고 그대로인 경우도 있습니다.

(H)가 있으면 어느 출발점에서든 $r - 1$ 단계 안에 $A$에 닿는 경로가 양의 무게로 있으므로, $r - 1$ 단계 내내 밖에 머무는 무게는 $1$보다 작습니다. 그 가장 큰 값 $\beta_A$가 "한 묶음($r - 1$ 단계) 동안 빠져나가지 못할 무게"의 상한입니다. 한 묶음이 끝났을 때 아직 밖에 있으면 다시 어딘가의 $A$ 밖의 상태에서 출발하는 셈이므로, $j$묶음을 버티는 무게는 $\beta_A^{\,j}$ 이하입니다. 행렬로는 $Q_A^{(j+1)(r-1)} c_t = Q_A^{j(r-1)} (Q_A^{r-1} c_t)$에서 안쪽을 $\beta_A c_t$로 바꾸는 한 줄입니다. $\beta_A < 1$이므로 $\beta_A^{\,j}$는 $0$으로 가고, 그래서 $Q_A^n$의 성분도 $0$으로 갑니다.

출처는 상태마다 "흡수에 필요한 가장 적은 단계"를 따로 두지만, 갈 수 있으면 $r - 1$ 단계 이하로 갈 수 있으므로([[accessible-states|갈 수 있는 상태]]의 (5)의 (iii)) 모든 상태에 같은 $r - 1$을 쓰면 상태마다 수를 정하는 단계가 없어집니다.

가정 (H)는 꼭 필요합니다. $A$에 갈 수 없는 상태에서는 모든 무게가 영원히 밖에 남습니다((5)와 아래 반례).

## 증명

:::idea
(1)은 $Q_A c_t \le c_t$의 왼쪽에 $Q_A^n \ge O$를 곱한 것이다. (2)는 $r - 1$ 단계 이하에서 $A$의 어떤 상태에 닿는 양의 성분이 있다는 것과 (1)의 단조성이고, (3)은 $j$에 대한 귀납법, (4)는 $\beta_A^{\,j} \to 0$이다.
:::

:::hint
(2)에서 $(Q_A^n c_t)_k$와 $\sum_{a \in A} (P^n)_{\tau(k), a}$의 합이 $1$ 이하라는 것을 쓰라.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다. 정수의 순서를 실수의 순서로 읽는 것은 그 항목의 (10)이다. 행렬의 곱의 결합법칙과 스칼라배와의 교환은 [[matrix-product-properties|행렬의 곱의 성질]]의 것이고, $Q^a Q^b = Q^{a+b}$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)이다. 아래에서 $Q = Q_A$, $c = c_t$로 줄여 쓴다.

**(1)의 증명.** [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (i)에 의해 $Q \ge O$이고 $Qc \le c$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (ii)에 의해 $Q^n \ge O$이고 $c \ge O$이므로 $Q^n c \ge O$이며, 같은 항목의 (4)의 (i)에 의해 $Q^n(Qc) \le Q^n c$, 곧 $Q^{n+1} c \le Q^n c$이다. 같은 방법으로 $Q^{n+1} c \ge O$이다. $n$에 대한 [[mathematical-induction|수학적 귀납법]]과 확률벡터와 전이행렬의 (4)의 (iii)의 추이성으로 $Q^n c \le Q^0 c = c$이다($Q^0 = I_t$). $m \le n$이면 $n = m + d$인 $0$ 이상인 정수 $d$가 있고, $d$에 대한 귀납법과 추이성으로 $Q^{m+d} c \le Q^m c$이다.

**(2)의 증명.** $t \ge 1$이므로 $\tau(1)$은 $A$ 밖의 상태이고, (H)에 의해 $\tau(1)$에서 $A$에 갈 수 있다. [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $A$의 원소가 있으므로 $A \ne \emptyset$, 곧 $s \ge 1$이고, 집합 밖으로 제한한 행렬의 (1)의 (i)에 의해 $r = s + t \ge 2$이다. 따라서 $r - 1 \ge 1$이다.

$k \in \{1, \dots, t\}$라 하자. $\tau(k) \notin A$이고 (H)에 의해 $\tau(k)$에서 $A$에 갈 수 있으므로, 갈 수 있는 상태의 (5)의 (iii)에 의해 $1 \le n \le r - 1$인 정수 $n$과 $a_0 \in A$가 있어 $(P^n)_{\tau(k), a_0} > 0$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i)에 의해 $P^n \ge O$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 (1)의 (iii)에 의해 $\sum_{a \in A} (P^n)_{\tau(k), a} \ge (P^n)_{\tau(k), a_0} > 0$이다. 집합 밖으로 제한한 행렬의 (4)의 (ii)에 의해
$$
\begin{aligned}
(Q^n c)_k &\le 1 - \sum_{a \in A} (P^n)_{\tau(k), a} \\
&< 1
\end{aligned}
$$
이고, $n \le r - 1$이므로 (1)에 의해 $(Q^{r-1} c)_k \le (Q^n c)_k < 1$이다. 이것은 $n$과 $a_0$를 상태마다 하나로 정하지 않고, 있다는 것에서 바로 부등식을 얻는다.

집합 $B = \{(Q^{r-1} c)_k : k \in \{1, \dots, t\}\}$는 $\{1, \dots, t\}$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고 $(Q^{r-1} c)_1$을 원소로 가져 공집합이 아니다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $\beta_A$가 있고, $B$의 원소는 모두 $1$보다 작으므로 같은 항목의 (5)에 의해 $\beta_A < 1$이다. $\beta_A$는 $B$의 원소이고 (1)에 의해 $B$의 원소는 $0$ 이상이므로 $\beta_A \ge 0$이다. 같은 항목의 (5)에 의해 모든 $k$에서 $(Q^{r-1} c)_k \le \beta_A = (\beta_A c)_k$이고, 곧 $Q^{r-1} c \le \beta_A c$이다.

**(3)의 증명.** 먼저 $0$ 이상인 모든 정수 $j$에서 $Q^{j(r-1)} c \le \beta_A^{\,j} c$임을 $j$에 대한 수학적 귀납법으로 보인다. $j = 0$이면 $Q^0 c = c = \beta_A^{\,0} c$이다([[power-of-a-real-number|실수의 거듭제곱]]의 정의 $a^0 = 1$). $Q^{j(r-1)} c \le \beta_A^{\,j} c$라 하자. $Q^{j(r-1)} \ge O$이므로 (2)와 확률벡터와 전이행렬의 (4)의 (i)에 의해
$$
\begin{aligned}
Q^{(j+1)(r-1)} c &= Q^{j(r-1)} (Q^{r-1} c) \\
&\le Q^{j(r-1)} (\beta_A c) \\
&= \beta_A \, Q^{j(r-1)} c
\end{aligned}
$$
이고, $\beta_A \ge 0$이므로 귀납 가정과 확률벡터와 전이행렬의 (4)의 (iii)에 의해 $\beta_A \, Q^{j(r-1)} c \le \beta_A \, \beta_A^{\,j} c = \beta_A^{\,j+1} c$이다. 추이성으로 $j + 1$에서도 성립한다.

$n \ge j(r - 1)$이면 (1)과 위의 것에서 $Q^n c \le Q^{j(r-1)} c \le \beta_A^{\,j} c$이다. 이제 $k, l \in \{1, \dots, t\}$라 하자. $Q^n \ge O$이므로 행렬의 곱의 성분의 식과 유한집합 위의 합의 (2)의 (ii), (5)의 (iii)에 의해
$$
\begin{aligned}
0 \le (Q^n)_{k,l} &\le \sum_{l' \in \{1, \dots, t\}} (Q^n)_{k,l'} \\
&= (Q^n c)_k \le \beta_A^{\,j}
\end{aligned}
$$
이다.

**(4)의 증명.** [[limit-of-matrix-sequence|행렬열의 극한]]의 정의에 의해, 모든 $k$, $l$에서 $n$번째 항이 $(Q^n)_{k,l}$인 수열($n$은 자연수)이 $0$으로 수렴함을 보이면 된다. 양의 실수 $\varepsilon$이 주어졌다고 하자. $0 \le \beta_A < 1$이므로 $|\beta_A| < 1$이고, [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $j$번째 항이 $\beta_A^{\,j}$인 수열은 $0$으로 수렴한다. [[limit-of-sequence|수열의 극한]]의 정의에 의해 자연수 $J$가 있어 $|\beta_A^{\,J} - 0| < \varepsilon$이다. $M = J(r - 1)$로 두면 $J \ge 1$, $r - 1 \ge 1$이므로 $M$은 자연수이다. $M$ 이상인 모든 자연수 $n$에서 (3)에 의해
$$
|(Q^n)_{k,l} - 0| = (Q^n)_{k,l} \le \beta_A^{\,J} < \varepsilon
$$
이다. 따라서 $(Q^n)_{n \ge 1}$은 $O$로 수렴하고, 행렬열의 극한 항목의 약속에 의해 $(Q^n)_{n \ge 0}$도 $O$로 수렴한다.

**(5)의 증명.** $\tau(k)$에서 $A$에 갈 수 없다고 하자. $i = \tau(k)$, $W = \{\omega \in \Omega_n : \omega(0) = i\}$로 두면 집합 밖으로 제한한 행렬의 (3)의 (ii)에 의해 $(Q^n c)_k = \sum_{\omega \in \Omega_n^A(i)} \theta_P(\omega)$이고 $\Omega_n^A(i) \subseteq W$이다. $\omega \in W - \Omega_n^A(i)$이면 $\theta_P(\omega) = 0$임을 보이자. 그런 $\omega$에는 $\omega(h) \in A$인 시각 $h \in \{0, \dots, n\}$이 있다. $\theta_P(\omega) > 0$이라 가정하면 경로의 합 항목의 (4)의 (i)에 의해 $1 \le u \le n$인 모든 $u$에서 $p_{\omega(u-1), \omega(u)} > 0$이고, 제한 $\omega|_{\{0, \dots, h\}}$는 $\Omega_h(i, \omega(h))$의 원소로서 $1 \le u \le h$인 모든 $u$에서 그 성분이 양수이므로 같은 항목의 (4)의 (ii)에 의해 $(P^h)_{i, \omega(h)} > 0$이다. 그러면 $i$에서 $A$의 원소 $\omega(h)$로 갈 수 있어 가정과 어긋난다([[proof-by-contradiction|귀류법]]). $\theta_P(\omega) \ge 0$이므로 $\theta_P(\omega) = 0$이다. 유한집합 위의 합의 (5)의 (iii)의 등호와 경로의 합 항목의 (5)의 (ii)에 의해 $(Q^n c)_k = \sum_{\omega \in W} \theta_P(\omega) = 1$이다.

마지막 문장을 보이자. (H)가 성립하면 (4)에 의해 $(Q^n)_{n \ge 0}$은 $O$로 수렴한다. (H)가 성립하지 않으면 어떤 $k$에서 $\tau(k)$로부터 $A$에 갈 수 없다($A$ 밖의 상태는 $\tau$의 값이다). $(Q^n)_{n \ge 0}$이 $O$로 수렴한다고 가정하면 행렬열의 극한의 (2)의 (iii)에 의해 $(Q^n c)_{n \ge 0}$은 $Oc = O$로 수렴하므로 $k$번째 성분의 수열은 $0$으로 수렴한다. 그런데 앞에서 보인 것에 의해 그 수열은 모든 항이 $1$이어서 $1$로 수렴하고, [[limit-is-unique|극한의 유일성]]에 의해 $0 = 1$이 되어 모순이다. 따라서 $(Q^n)_{n \ge 0}$은 $O$로 수렴하지 않는다.
:::

## 예시와 반례

:::example[한 줄로 밀려 가는 사슬]
$r = 4$, $A = \{4\}$이고 $p_{1,2} = p_{2,3} = p_{3,4} = p_{4,4} = 1$(나머지 성분은 $0$)이라 합시다. $\tau(k) = k$($k = 1, 2, 3$)이고
$$
Q_A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$
입니다. $Q_A c_3 = (1, 1, 0)$, $Q_A^2 c_3 = (1, 0, 0)$, $Q_A^3 c_3 = (0, 0, 0)$이므로(열을 성분의 순서쌍으로 적었습니다) $\beta_A = 0$이고 $n \ge 3$이면 $Q_A^n = O$입니다. 상태 $1$에서는 $A$에 닿는 데 정확히 $3 = r - 1$ 단계가 걸리므로, (2)의 $r - 1$을 더 작은 수로 바꿀 수 없는 예입니다. 실제로 $(Q_A^2 c_3)_1 = 1$입니다.
:::

:::example[네 상태의 예에서 β_A]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'에서 $r - 1 = 3$이고 $Q_A^3 c_2 = (\frac{7}{18}, \frac{73}{216})$이므로 $\beta_A = \frac{7}{18}$입니다($\frac{7}{18} = \frac{84}{216}$). (3)에 의해 $n \ge 3j$이면 $Q_A^n$의 모든 성분이 $(\frac{7}{18})^j$ 이하입니다. 예컨대 $n = 6$이면 성분이 $\frac{49}{324}$ 이하입니다.
:::

:::counterexample[A 에 갈 수 없는 상태가 있는 경우]
$r = 3$, $A = \{3\}$이고
$$
P = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/2 & 1/2 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
이라 합시다. 상태 $1$과 $2$에서는 $1$과 $2$로만 가므로 $A$에 갈 수 없습니다. $Q_A = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$이고 $Q_A^2 = Q_A$이므로 모든 $n \ge 1$에서 $Q_A^n = Q_A$, $Q_A^n c_2 = c_2$입니다. $Q_A^n$은 $O$로 가지 않고, (5)가 말하는 대로 행의 합이 언제나 $1$입니다. 이 예에서는 $Q_A$의 성분이 모두 $1$보다 작지만 그것만으로는 (4)를 얻지 못합니다.
:::

## 확인 질문

:::check[A 밖의 상태가 하나뿐이면 (H)와 β_A 는 무엇인가?]
$t = 1$이고 $\tau(1) = i$라 하면 $Q_A = (p_{i,i})$입니다. $p_{i,i} < 1$이면 $i$의 행에서 $i$가 아닌 성분, 곧 $A$로 가는 성분이 양수이므로 $i$에서 $A$에 갈 수 있고, $p_{i,i} = 1$이면 모든 단계에서 $i$에 머물러 갈 수 없습니다. 따라서 (H)는 정확히 $p_{i,i} < 1$일 때입니다. 이때 $Q_A^{r-1} c_1 = (p_{i,i}^{\,r-1})$이므로 $\beta_A = p_{i,i}^{\,r-1}$입니다.
:::

:::check[두 상태 전이행렬에서 A = {2} 이면 (3)의 어림은 정확한가?]
$P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$($0 \le a, b \le 1$)이고 $A = \{2\}$이면 $Q_A = (1 - a)$, $r - 1 = 1$, $\beta_A = 1 - a$이고, (H)는 $a > 0$일 때입니다. (3)은 $(1 - a)^n \le \beta_A^{\,n}$을 말하는데 두 변이 같으므로 이 경우 어림은 정확합니다. $a = 0$이면 (5)에 의해 $Q_A^n = (1)$입니다.
:::

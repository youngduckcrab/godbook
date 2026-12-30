---
title: 소풍의 측도와 정상측도의 유일성
title_en: The Excursion Measure and Uniqueness of Stationary Measures
aliases: [소풍 측도, 한 바퀴 동안의 방문 횟수의 평균, 순환 공식, 정상측도의 유일성, 초과측도, excursion measure, cycle formula, expected visits in a cycle, uniqueness of the invariant measure, excessive measure]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "한 상태를 떠나 다시 돌아올 때까지 다른 상태들을 평균 몇 번 찾는지를 세면, 되돌아오는 연쇄의 정상측도가 하나 만들어진다. 그 값의 합은 돌아오는 시간의 평균이다. 기약이고 되돌아오는 연쇄의 정상측도는 상수배를 빼고 이것 하나뿐이다."
requires: [stationary-distribution, markov-chain-on-countable-states, strong-markov-property, recurrent-and-transient-states, communicating-classes, recurrence-of-irreducible-chains, examples-of-countable-markov-chains, recurrence-of-integer-walks, expectation-on-a-path-space, integral-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, mathematical-induction]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "2.4절 Distributions stationnaires, 식 (2.4.2), Proposition 2.4.2 (p.42–43); 2.6절, Exercice 2.2 (p.47–48)"
    checked: original
    note: "출처는 기약이고 되돌아오는 연쇄에서 γ^(k)_i = E^k(Σ_{n=1}^{τ_k} 1{X_n = i}) 를 두고, k 에서 1 이고 정상측도이며 값이 0 과 ∞ 사이이고 k 에서 1 인 정상측도로는 하나뿐이라는 네 가지를 증명한다. 합을 n = 1 부터 τ_k 까지 잡지만 되돌아오는 경우에 이 항목의 γ_k 와 같다. (3)의 부등식은 출처의 (2.4.8)에 해당한다. 이 항목은 기약이나 되돌아온다는 가정이 필요한 곳을 나누어 적고 (3)과 (4)를 λp ≤ λ 인 함수까지 넓힌다. 예시 '성공의 이어짐'에서 올라갈 확률이 모두 같은 경우는 Exercice 2.2 의 연쇄이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 4절 Invariant measures, Theorem 4.8 (p.138–139), Theorem 4.10 (p.139)"
    checked: original
    note: "출처의 Theorem 4.8 은 되돌아오는 x 에서 한 바퀴 동안의 방문 횟수의 평균이 정상측도이고 x 와 같은 류에서만 양수라는 것, Theorem 4.10 은 기약이고 되돌아오는 연쇄의 정상측도가 상수배를 빼고 하나라는 것이다. (2), (1)의 (ii), (4)에 해당한다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/08-Stationary-Distributions.Rmd:393–408 (Stationary distributions for finite irreducible chains and Kac's lemma)"
    checked: original
    note: "출처는 유한 기약 연쇄에서 정상분포를 두 번의 방문 사이에 j 를 찾는 횟수의 평균 ν_ij 와 돌아오는 시간의 평균 m_i 의 비로 적고 증명은 생략한다. ν_ij 가 이 항목의 γ_i(j)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, 연쇄의 확률 $P_k$, 좌표 $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 첫 도달 시각 $T_k \ge 1$은 [[strong-markov-property|강한 마르코프 성질]], $F(k, k)$, 되돌아오는 상태, 평균 귀환 시각 $m_k$는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], $i \to j$와 기약은 [[communicating-classes|서로 오가는 상태의 류]], 되돌아오는 연쇄는 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]], $\gamma p$와 정상측도는 [[stationary-distribution|정상분포와 정상측도]]의 것이다. $[0, \infty]$에서의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고 $0 \cdot \infty = 0$이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $k \in S$이다.

**소풍의 측도.** $k$에서 출발해 다시 $k$에 올 때까지의 경로의 토막 $X_0, X_1, \dots, X_{T_k - 1}$을 $k$에서 떠난 **소풍**(excursion)이라 한다. $j \in S$에 대하여
$$
\begin{aligned}
&\gamma_k(j) = \sum_{n=0}^{\infty} P_k(X_n = j,\ T_k > n) \\
&\qquad \in [0, \infty]
\end{aligned}
$$
로 정하고 $\gamma_k$를 $k$의 **소풍의 측도**(excursion measure)라 한다. $\gamma_k(j)$는 소풍 한 번 동안 $j$를 찾는 횟수의 평균이다. 시각 $0$에 $k$에 있는 것은 세고, 돌아온 시각 $T_k$에 $k$에 있는 것은 세지 않는다. $\gamma_k$의 값에 $\infty$가 있을 수 있을 때에도 $(\gamma_k p)(j) = \sum_{i \in S} \gamma_k(i)\,p(i, j)$로 쓴다.

다음이 성립한다. $j \in S$이다.

1. (크기)
   - (i) $\gamma_k(k) = 1$이고 $\sum_{j \in S} \gamma_k(j) = m_k$이다.
   - (ii) $\gamma_k(j) > 0$인 것은 정확히 $k \to j$일 때이다.
   - (iii) $j \to k$이면 $\gamma_k(j) < \infty$이다. $k$가 되돌아오는 상태이면 모든 $j$에서 $\gamma_k(j) < \infty$이다.
2. (한 걸음 옮기기) $j \ne k$이면 $(\gamma_k p)(j) = \gamma_k(j)$이고, $(\gamma_k p)(k) = F(k, k)$이다. 따라서 $k$가 되돌아오는 상태이면 $\gamma_k$는 정상측도이다.
3. (가장 작다) $\lambda : S \to [0, \infty)$가 모든 $j$에서 $(\lambda p)(j) \le \lambda(j)$이면, 모든 $j$에서 $\lambda(j) \ge \lambda(k)\,\gamma_k(j)$이다.
4. (유일성) $p$가 기약이고 되돌아오는 연쇄라 하자. $\lambda : S \to [0, \infty)$의 값이 모두 $0$은 아니고 모든 $j$에서 $(\lambda p)(j) \le \lambda(j)$이면, $\lambda(k) > 0$이고 $\lambda = \lambda(k)\,\gamma_k$이다. 따라서 이런 $\lambda$는 모두 정상측도이고, 정상측도는 상수배를 빼고 하나뿐이다. $\gamma$가 정상측도이면 모든 $i, j \in S$에서
   $$
   \gamma_i(j) = \frac{\gamma(j)}{\gamma(i)}, \quad 0 < \gamma_i(j) < \infty
   $$
   이다.
5. (소풍 동안의 합) $k$가 되돌아오는 상태이고 $h : S \to \mathbb{R}$가 $\sum_{j \in S} |h(j)|\,\gamma_k(j) < \infty$를 만족한다고 하자. $T_k < \infty$이면 $H = \sum_{n=0}^{T_k - 1} h(X_n)$, $T_k = \infty$이면 $H = 0$으로 정한 함수 $H$는 $P_k$에 대하여 [[integral-on-a-set-algebra|적분가능]]하고
   $$
   \mathbb{E}_k(H) = \sum_{j \in S} h(j)\,\gamma_k(j)
   $$
   이다.
:::

:::english
The transition function $p$, $p_n$, the probability $P_k$ of the chain and the coordinates $X_n$ are as in the entry on Markov chains on countably many states, the first hitting time $T_k \ge 1$ as in the entry on the strong Markov property, $F(k, k)$, recurrent states and the mean recurrence time $m_k$ as in the entry on recurrent and transient states, $i \to j$ and irreducibility as in the entry on communicating classes, recurrent chains as in the entry on recurrence of irreducible chains, and $\gamma p$ and stationary measures as in the entry on stationary distributions and stationary measures. Sums in $[0, \infty]$ are as in the entry on sums of nonnegative terms over a set, and $0 \cdot \infty = 0$. $S$ is a nonempty countable set, $p$ is a transition function on $S$ and $k \in S$.

**The excursion measure.** The piece $X_0, X_1, \dots, X_{T_k - 1}$ of the path from its start at $k$ until it comes back to $k$ is called an **excursion** from $k$. For $j \in S$ put
$$
\begin{aligned}
&\gamma_k(j) = \sum_{n=0}^{\infty} P_k(X_n = j,\ T_k > n) \\
&\qquad \in [0, \infty]
\end{aligned}
$$
and call $\gamma_k$ the **excursion measure** of $k$. The number $\gamma_k(j)$ is the mean number of visits to $j$ during one excursion. Being at $k$ at time $0$ is counted, and being at $k$ at the time $T_k$ of return is not. We write $(\gamma_k p)(j) = \sum_{i \in S} \gamma_k(i)\,p(i, j)$ even when $\gamma_k$ may take the value $\infty$.

The following hold. Here $j \in S$.

1. (Size)
   - (i) $\gamma_k(k) = 1$ and $\sum_{j \in S} \gamma_k(j) = m_k$.
   - (ii) $\gamma_k(j) > 0$ if and only if $k \to j$.
   - (iii) If $j \to k$, then $\gamma_k(j) < \infty$. If $k$ is a recurrent state, then $\gamma_k(j) < \infty$ for all $j$.
2. (One step) If $j \ne k$, then $(\gamma_k p)(j) = \gamma_k(j)$, and $(\gamma_k p)(k) = F(k, k)$. Hence $\gamma_k$ is a stationary measure if $k$ is a recurrent state.
3. (Minimality) If $\lambda : S \to [0, \infty)$ satisfies $(\lambda p)(j) \le \lambda(j)$ for all $j$, then $\lambda(j) \ge \lambda(k)\,\gamma_k(j)$ for all $j$.
4. (Uniqueness) Let $p$ be an irreducible recurrent chain. If $\lambda : S \to [0, \infty)$ is not identically $0$ and $(\lambda p)(j) \le \lambda(j)$ for all $j$, then $\lambda(k) > 0$ and $\lambda = \lambda(k)\,\gamma_k$. Hence every such $\lambda$ is a stationary measure, and stationary measures are unique up to a constant multiple. If $\gamma$ is a stationary measure, then
   $$
   \gamma_i(j) = \frac{\gamma(j)}{\gamma(i)}, \quad 0 < \gamma_i(j) < \infty
   $$
   for all $i, j \in S$.
5. (Sums over an excursion) Let $k$ be a recurrent state and let $h : S \to \mathbb{R}$ satisfy $\sum_{j \in S} |h(j)|\,\gamma_k(j) < \infty$. The function $H$ given by $H = \sum_{n=0}^{T_k - 1} h(X_n)$ if $T_k < \infty$ and $H = 0$ if $T_k = \infty$ is integrable with respect to $P_k$, and
   $$
   \mathbb{E}_k(H) = \sum_{j \in S} h(j)\,\gamma_k(j) .
   $$
:::

## 직관

되돌아오는 연쇄의 경로는 $k$를 찾을 때마다 끊어 여러 번의 소풍으로 나눌 수 있습니다. 소풍들은 서로 독립이고 확률도 같으므로, 연쇄가 오랫동안 $j$에 머무는 몫은 소풍 한 번 동안 $j$를 찾는 횟수의 평균에 비례할 것입니다. 그 평균이 $\gamma_k(j)$입니다. 오래 지켜본 몫은 한 걸음 늦게 지켜보아도 달라지지 않을 테니 정상측도가 되리라고 짐작할 수 있습니다.

(2)의 증명은 이 짐작을 소풍 하나 안에서 확인합니다. 소풍의 토막 $X_0, \dots, X_{T_k-1}$을 한 걸음씩 옮기면 $X_1, \dots, X_{T_k}$가 됩니다. 처음의 $k$가 빠지고 끝의 $k$가 들어올 뿐, 들른 곳의 목록은 그대로입니다. 소풍이 반드시 끝난다면 셈은 정확히 맞습니다. 끝나지 않을 확률이 있으면 그만큼 끝의 $k$가 모자라서 $k$에서의 값이 $1$이 아니라 $F(k, k)$가 됩니다.

(4)는 되돌아오는 연쇄의 정상측도를 손쉽게 구하게 해 줍니다. 어떤 방법으로든 정상측도를 하나 찾으면 그것이 전부이고, 소풍 동안의 평균 방문 횟수까지 저절로 알게 됩니다.

## 증명

:::idea
(2)는 $\{X_n = i, T_k > n\}$이 시각 $n$까지로 정해지는 집합이라는 것과 마르코프 성질로 한 걸음 더 간 확률을 셈한다. (3)은 $\gamma_k$를 정하는 합을 앞의 몇 항으로 자르고 항의 수에 대한 귀납법을 쓴다. (4)는 $\lambda$에서 $\lambda(k)\,\gamma_k$를 뺀 것이 $k$에서 $0$이라는 데서 나온다.
:::

:::hint
$j \ne k$이면 $\{T_k > n, X_{n+1} = j\} = \{T_k > n + 1, X_{n+1} = j\}$이다.
:::

:::hint
(1)의 (iii)은 (2)를 먼저 보인 뒤, $\gamma_k p_n \le \gamma_k$를 상태 $k$에서 읽는다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (n)", [[communicating-classes|서로 오가는 상태의 류]]의 번호를 "류의 (n)"으로 인용한다. $g(n, j) = P_k(X_n = j, T_k > n)$으로 쓴다. $\{T_k > n\}$은 $\{0, \dots, n\}$으로 정해지는 집합이다. $T_k \ge 1$이므로 $g(0, k) = 1$이고 $j \ne k$이면 $g(0, j) = 0$이다. $n \ge 1$이면 $T_k > n$일 때 $X_n \ne k$이므로 $g(n, k) = 0$이다.

**(1)의 (i)** $\gamma_k(k) = g(0, k) = 1$이다. 합의 (9)에 의해 $\sum_{j} \gamma_k(j) = \sum_{n=0}^{\infty} \sum_{j} g(n, j) = \sum_{n=0}^{\infty} P_k(T_k > n) = m_k$이다.

**(1)의 (ii)** $\gamma_k(j) > 0$이면 $g(n, j) > 0$인 $n$이 있고 $p_n(k, j) \ge g(n, j) > 0$이다. 거꾸로 $k \to j$이면 류의 (1)의 (ii)에 의해 $u(0) = k$, $u(n) = j$이고 걸음마다 전이확률이 양수인 $u : \{0, \dots, n\} \to S$가 있다. $u(s) = k$인 가장 큰 $s$를 잡으면 $s$ 뒤로는 $k$를 지나지 않는다. $u(s), \dots, u(n)$을 차례로 지나는 경로는 $X_{n-s} = j$, $T_k > n - s$를 만족하므로 $g(n - s, j) \ge p(u(s), u(s+1)) \cdots p(u(n-1), u(n)) > 0$이다($s = n$이면 빈 곱 $1$이다).

**(2)** $n \ge 0$, $i, j \in S$라 하자. 연쇄의 (4)의 (i)을 $A = \{X_n = i, T_k > n\}$, $B = \{X_1 = j\}$로 쓰면 $P_k(X_n = i, T_k > n, X_{n+1} = j) = g(n, i)\,p(i, j)$이다. $i$에 걸쳐 더하면
$$
\begin{aligned}
&\sum_{i \in S} g(n, i)\,p(i, j) \\
&\quad = P_k(T_k > n, X_{n+1} = j)
\end{aligned}
$$
이고, 이것을 (가)라 하자. $j \ne k$이면 (가)의 오른쪽은 $g(n + 1, j)$이고, $j = k$이면 $P_k(T_k = n + 1)$이다. $n$에 걸쳐 더하고 합의 (9)로 차례를 바꾸면, $j \ne k$일 때 $(\gamma_k p)(j) = \sum_{n=1}^{\infty} g(n, j) = \gamma_k(j)$이고($g(0, j) = 0$이다), $j = k$일 때 $(\gamma_k p)(k) = \sum_{n=1}^{\infty} P_k(T_k = n) = F(k, k)$이다. $k$가 되돌아오는 상태이면 $F(k, k) = 1 = \gamma_k(k)$이므로 $\gamma_k p = \gamma_k$이다. 값이 모두 실수라는 것은 바로 아래에서 보인다.

**(1)의 (iii)** (2)의 두 등식에 의해 $k$가 되돌아오든 아니든 모든 $j$에서 $(\gamma_k p)(j) \le \gamma_k(j)$이다. $\gamma_k p_n \le \gamma_k$이면 합의 (9)와 (3)에 의해 $\gamma_k p_{n+1} = (\gamma_k p_n) p \le \gamma_k p \le \gamma_k$이므로, 귀납법으로 모든 $n \ge 0$에서 $\gamma_k p_n \le \gamma_k$이다. $j \to k$이면 $p_n(j, k) > 0$인 $n$이 있고
$$
\begin{aligned}
\gamma_k(j)\,p_n(j, k) &\le (\gamma_k p_n)(k) \\
&\le \gamma_k(k) = 1
\end{aligned}
$$
이므로 $\gamma_k(j) < \infty$이다. $k$가 되돌아오는 상태라 하자. $k \to j$이면 류의 (3)에 의해 $j \to k$이므로 $\gamma_k(j) < \infty$이고, $k \to j$가 아니면 (ii)에 의해 $\gamma_k(j) = 0$이다. 이로써 (2)의 마지막 문장도 증명되었다.

**(3)** $g_N(j) = \sum_{n=0}^{N} g(n, j)$라 하고, 모든 $N \ge 0$과 $j$에서 $\lambda(k)\,g_N(j) \le \lambda(j)$임을 $N$에 대한 귀납법으로 보인다. $j = k$이면 $g_N(k) = 1$이므로 언제나 성립한다. $N = 0$이고 $j \ne k$이면 왼쪽은 $0$이다. $N$에서 성립하고 $j \ne k$이면, (가)를 $0 \le n \le N$에 걸쳐 더해
$$
\begin{aligned}
\lambda(k)\,g_{N+1}(j) &= \sum_{i \in S} \lambda(k)\,g_N(i)\,p(i, j) \\
&\le \sum_{i \in S} \lambda(i)\,p(i, j) \\
&\le \lambda(j)
\end{aligned}
$$
를 얻는다. $\gamma_k(j)$는 $g_N(j)$들의 상한이므로 결론이 나온다($\lambda(k) = 0$이면 $0 \cdot \infty = 0$이므로 역시 성립한다).

**(4)** (1)의 (iii)의 증명과 같은 귀납법으로 $\lambda p_n \le \lambda$이다. $\lambda(i) > 0$인 $i$를 잡고 $p_n(i, k) > 0$인 $n$을 잡으면 $\lambda(k) \ge \lambda(i)\,p_n(i, k) > 0$이다. $k$가 되돌아오는 상태이므로 $\gamma_k$의 값은 실수이고, (3)에 의해 $\mu(j) = \lambda(j) - \lambda(k)\,\gamma_k(j)$는 $0$ 이상인 실수이다. $\lambda = \mu + \lambda(k)\,\gamma_k$이고 $\gamma_k p = \gamma_k$이므로 합의 (4)에 의해
$$
\begin{aligned}
&(\mu p)(j) + \lambda(k)\,\gamma_k(j) = (\lambda p)(j) \\
&\quad \le \lambda(j) = \mu(j) + \lambda(k)\,\gamma_k(j)
\end{aligned}
$$
이고, 실수 $\lambda(k)\,\gamma_k(j)$를 빼면 $\mu p \le \mu$이다. $\mu(k) = 0$이다. 만일 $\mu(j) > 0$인 $j$가 있으면 바로 앞에서 $\lambda$에 대해 보인 것을 $\mu$에 쓰면 $\mu(k) > 0$이 되어 모순이다. 따라서 $\mu = 0$, 곧 $\lambda = \lambda(k)\,\gamma_k$이고 (2)에 의해 정상측도이다. $\gamma$가 정상측도이면 $k$를 $i$로 바꾸어 $\gamma = \gamma(i)\,\gamma_i$이고 $\gamma(i) > 0$이므로 등식이 나온다. 정상측도의 값은 [[stationary-distribution|정상분포와 정상측도]]의 (1)의 (ii)에 의해 모두 양수이다.

**(5)** $(j, n) \in S \times \mathbb{Z}_{\ge 0}$에 대하여 $\varphi_{j,n} = h(j)\,\chi_{\{X_n = j,\ T_k > n\}}$은 $\mathcal{C}$의 원소의 지시함수의 상수배이므로 단순함수이다. $S \times \mathbb{Z}_{\ge 0}$은 가산 무한집합이므로 $\mathbb{N}$과의 전단사를 하나 정해 이 함수들을 한 줄로 늘어놓는다. 합의 (9)와 (4), (10)의 (iv)에 의해 늘어놓은 차례에 관계없이
$$
\begin{aligned}
&\sum_{(j, n)} \lVert \varphi_{j,n} \rVert_1 = \sum_{(j, n)} |h(j)|\,g(n, j) \\
&\quad = \sum_{j \in S} |h(j)|\,\gamma_k(j) < \infty
\end{aligned}
$$
이다. $T_k(x) < \infty$인 경로 $x$에서 $\varphi_{j,n}(x)$가 $0$이 아닐 수 있는 것은 $0 \le n < T_k(x)$이고 $j = X_n(x)$인 유한 개의 $(j, n)$뿐이고 그 합은 $H(x)$이다. $k$가 되돌아오는 상태이므로 $T_k = \infty$인 경로의 집합은 $P_k$-영집합이다. 따라서 늘어놓은 열은 $H$의 급수 표현이고([[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]), $H$는 적분가능하며
$$
\begin{aligned}
\mathbb{E}_k(H) &= \sum_{(j, n)} h(j)\,g(n, j) \\
&= \sum_{j \in S} h(j)\,\gamma_k(j)
\end{aligned}
$$
이다. 가운데와 오른쪽은 [[absolutely-summable-function|절대합가능한 함수의 합]]이고, 두 합이 같다는 것은 $h$의 양의 부분과 음의 부분에 합의 (9)를 따로 쓴 것이다.
:::

## 예시와 반례

:::example[공정한 걷기는 모든 점을 평균 한 번 들렀다 온다]
정수 위에서 양쪽으로 $\tfrac{1}{2}$씩 가는 걷기는 기약이고 [[recurrence-of-integer-walks|되돌아오는 연쇄]]입니다. 값이 모두 $1$인 함수가 정상측도이므로 (4)에 의해 모든 $j$에서 $\gamma_0(j) = 1$입니다. $0$을 떠나 다시 $0$에 올 때까지 $1$도 평균 한 번, $1000$도 평균 한 번 찾습니다. $1000$에 닿는 일은 드물지만, 한 번 닿으면 돌아오기 전에 그 둘레를 여러 번 맴돌아 평균이 맞추어집니다.
:::

:::example[성공의 이어짐]
[[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (4)에서 $0$을 떠난 소풍은 $0, 1, 2, \dots$로 올라가다 끝납니다. 그래서 $n$을 많아야 한 번 찾고 $\gamma_0(n) = a_0 a_1 \cdots a_{n-1}$입니다. 모든 $a_n$이 $\tfrac{1}{2}$이면 $\gamma_0(n) = \tfrac{1}{2^n}$이고 그 합 $2$가 $0$으로 돌아오는 시간의 평균입니다.
:::

:::example[상태가 둘인 연쇄]
$p(0, 1) = \alpha$, $p(1, 0) = \beta$가 $0$과 $1$ 사이의 수이면 정상측도가 $(\beta, \alpha)$이므로 $\gamma_0(1) = \frac{\alpha}{\beta}$입니다. 확률 $\alpha$로 $1$에 가고, 한 번 가면 평균 $\frac{1}{\beta}$번 머문다는 직접 셈과 같습니다. $m_0 = 1 + \frac{\alpha}{\beta}$입니다.
:::

:::counterexample[되돌아오지 않는 연쇄에서는 정상측도가 없을 수 있다]
성공의 이어짐에서 모든 $a_n$이 양수이고 모든 시각에 성공할 확률 $q$도 양수이며 $a_n < 1$인 $n$이 끝없이 많다고 합시다. 이 연쇄는 기약이고 되돌아오지 않습니다. $\gamma$가 정상측도이면 $\gamma(n) = \gamma(0)\,a_0 \cdots a_{n-1}$이고, $0$에서의 등식은 $\gamma(0) = \gamma(0)(1 - q)$가 됩니다. $q > 0$이므로 $\gamma(0) = 0$이고 $\gamma$는 $0$입니다. (2)의 $(\gamma_0 p)(0) = F(0, 0) = 1 - q$가 $1$에 모자란 만큼 어긋납니다.
:::

:::counterexample[되돌아오지 않는 연쇄에서는 정상측도가 여럿일 수 있다]
$0 < a < 1$이고 $a \ne \tfrac{1}{2}$인 정수 위의 걷기에서는 값이 모두 $1$인 함수와 $\gamma(i) = \left(\frac{a}{1-a}\right)^i$이 모두 정상측도이고, 하나가 다른 하나의 상수배가 아닙니다. (4)에서 되돌아온다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\gamma_k$와 $\gamma_i$는 서로 다른 정상측도인가?]
기약이고 되돌아오는 연쇄에서는 상수배만 다릅니다. (4)에 의해 $\gamma_i(j) = \frac{\gamma_k(j)}{\gamma_k(i)}$입니다. 어느 상태를 소풍의 출발점으로 삼았는지는 값의 단위를 정할 뿐이고, 상태끼리의 비는 같습니다.
:::

:::check[$m_k = \infty$이면 $\gamma_k$의 값 가운데 $\infty$가 있어야 하는가?]
아닙니다. $k$가 되돌아오는 상태이면 값은 모두 유한합니다. 공정한 걷기에서 $\gamma_0$의 값은 모두 $1$이지만 상태가 무한히 많아 합이 $\infty$입니다. 소풍의 길이의 평균이 무한한 것은 한 곳에 오래 머물러서가 아니라 들를 곳이 끝없이 많아서입니다.
:::

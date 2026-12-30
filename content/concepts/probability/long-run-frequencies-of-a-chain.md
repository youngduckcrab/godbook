---
title: 연쇄의 장기 평균
title_en: Long-Run Averages of a Markov Chain
aliases: [마르코프 연쇄의 에르고딕 정리, 연쇄의 큰 수의 강법칙, 장기 빈도, 머문 시간의 비율, 비율 극한 정리, ergodic theorem for Markov chains, strong law of large numbers for Markov chains, long-run frequency, occupation time, ratio limit theorem]
kind: theorem
field: probability
msc: ["60J10", "60F15"]
level: undergrad
summary: "기약 연쇄를 오래 지켜보면 거의 확실히 상태마다 머문 시간의 비율이 그 상태로 돌아오는 시간의 평균의 역수로 수렴한다. 양으로 되돌아오는 연쇄에서는 상태의 함수의 시간 평균이 정상분포에 대한 평균과 같아진다. 주기가 있어도, 어디서 출발해도 성립한다."
requires: [positive-recurrence-theorem, excursion-measure, stationary-distribution, renewal-counts-and-inspection-paradox, recurrence-of-irreducible-chains, number-of-visits-to-a-state, recurrent-and-transient-states, communicating-classes, strong-markov-property, markov-chain-on-countable-states, independent-coordinates-and-transfer, events-with-determined-probability, almost-sure-limits-and-expectations, expectation-on-a-path-space, expectation, discrete-probability-space, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, limit-of-sum-and-product, squeeze-lemma, law-of-large-numbers-for-ergodic-chains, markov-shift-ergodicity, convergence-to-the-stationary-distribution, recurrence-of-integer-walks]
proof: full
sources:
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/08-Stationary-Distributions.Rmd:580–642 (Long-run averages)"
    checked: original
    note: "출처는 유한 기약 연쇄에서 (1/n)Σ f(X_k) 가 정상분포에 대한 f 의 평균으로 수렴한다는 것을 Ergodic Theorem for Markov Chains 로, 상태마다 머문 비율이 π_i 로 수렴한다는 것을 그 따름으로 증명 없이 적는다. (2)와 (1)이 상태가 무한히 많을 수 있는 연쇄에서의 같은 내용이다. 증명은 이 항목에서 소풍으로 끊어 쓴 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, Theorem 11.12 (Law of Large Numbers for Ergodic Markov Chains) (p.439)"
    checked: original
    note: "출처는 유한 에르고딕 연쇄에서 머문 비율이 w_j 에서 ε 넘게 벗어날 확률이 0 으로 간다는 약한 꼴을 증명 없이 적는다. (1)은 거의 확실한 수렴이고 상태의 수에 조건이 없다."
  - ref: berglund-processus-aleatoires
    loc: "1.4절, Théorème 1.4.13 (p.20–21)"
    checked: original
    note: "출처는 상태가 유한 개인 기약 연쇄에서 어떤 처음 분포에서든 머문 횟수의 평균의 기댓값이 π_j 로 수렴한다는 것을 행렬 계산으로 증명한다. (1)은 기댓값이 아니라 거의 확실한 수렴이다. 이 정리는 주기에 조건을 두지 않으며, 예시 '번갈아 가는 두 상태의 시간 평균'도 그 범위에 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $P_\nu$, $\mathbb{E}_\nu$, 좌표 $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 평균 귀환 시각 $m_j$는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 기약은 [[communicating-classes|서로 오가는 상태의 류]], 되돌아오는 연쇄는 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]], 소풍의 측도 $\gamma_i$는 [[excursion-measure|소풍의 측도와 정상측도의 유일성]], 양으로 되돌아오는 연쇄와 그 정상분포 $\pi$는 [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 것이다. 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 **기약인** 전이함수, $\nu$는 $S$ 위의 아무 분포이다. $\frac{1}{\infty} = 0$으로 읽는다. $j \in S$와 자연수 $n$에 대하여
$$
N_{j,n} = \sum_{t=0}^{n-1} \chi_{\{X_t = j\}}
$$
라 하자. $N_{j,n}$은 처음 $n$개의 시각 가운데 $j$에 머문 횟수이다.

다음이 성립한다. (1), (2), (4)는 $P_\nu$에 대한 것이다.

1. (머문 시간의 비율) 거의 확실히 모든 $j \in S$에서
   $$
   \lim_{n \to \infty} \frac{N_{j,n}}{n} = \frac{1}{m_j}
   $$
   이다. $p$가 양으로 되돌아오는 연쇄이면 이 극한은 $\pi(j)$이고, 아니면 모든 $j$에서 $0$이다.
2. (함수의 시간 평균) $p$가 양으로 되돌아오는 연쇄이고 $h : S \to \mathbb{R}$가 $\sum_{j \in S} |h(j)|\,\pi(j) < \infty$를 만족하면, 거의 확실히
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{t=0}^{n-1} h(X_t) \\
   &\quad = \sum_{j \in S} h(j)\,\pi(j)
   \end{aligned}
   $$
   이다.
3. (확률의 시간 평균) 모든 $j \in S$에서
   $$
   \lim_{n \to \infty} \frac{1}{n} \sum_{t=0}^{n-1} P_\nu(X_t = j) = \frac{1}{m_j}
   $$
   이다. $p$의 주기에는 조건이 없다.
4. (머문 횟수의 비) $p$가 되돌아오는 연쇄이면, 거의 확실히 모든 $i, j \in S$에서
   $$
   \lim_{n \to \infty} \frac{N_{j,n}}{N_{i,n}} = \gamma_i(j)
   $$
   이다. $n$이 충분히 크면 $N_{i,n} > 0$이다. $\gamma$가 정상측도이면 오른쪽은 $\frac{\gamma(j)}{\gamma(i)}$이다.
:::

:::english
The transition function $p$, $P_\nu$, $\mathbb{E}_\nu$ and the coordinates $X_n$ are as in the entry on Markov chains on countably many states, the mean recurrence time $m_j$ as in the entry on recurrent and transient states, irreducibility as in the entry on communicating classes, recurrent chains as in the entry on recurrence of irreducible chains, the excursion measure $\gamma_i$ as in the entry on the excursion measure, and positive recurrent chains and their stationary distribution $\pi$ as in the entry on positive recurrence and stationary distributions. Almost surely is as in the entry on events with determined probability. $S$ is a nonempty countable set, $p$ is an **irreducible** transition function on $S$, and $\nu$ is any distribution on $S$. We read $\frac{1}{\infty} = 0$. For $j \in S$ and a natural number $n$ let
$$
N_{j,n} = \sum_{t=0}^{n-1} \chi_{\{X_t = j\}} .
$$
This is the number of times spent at $j$ among the first $n$ times.

The following hold. Items (1), (2), (4) are with respect to $P_\nu$.

1. (Proportion of time) Almost surely
   $$
   \lim_{n \to \infty} \frac{N_{j,n}}{n} = \frac{1}{m_j}
   $$
   for all $j \in S$. If $p$ is a positive recurrent chain, this limit is $\pi(j)$; otherwise it is $0$ for all $j$.
2. (Time averages of a function) If $p$ is a positive recurrent chain and $h : S \to \mathbb{R}$ satisfies $\sum_{j \in S} |h(j)|\,\pi(j) < \infty$, then almost surely
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{t=0}^{n-1} h(X_t) \\
   &\quad = \sum_{j \in S} h(j)\,\pi(j) .
   \end{aligned}
   $$
3. (Time averages of probabilities) For all $j \in S$,
   $$
   \lim_{n \to \infty} \frac{1}{n} \sum_{t=0}^{n-1} P_\nu(X_t = j) = \frac{1}{m_j} .
   $$
   No condition is put on the period of $p$.
4. (Ratios of occupation times) If $p$ is a recurrent chain, then almost surely
   $$
   \lim_{n \to \infty} \frac{N_{j,n}}{N_{i,n}} = \gamma_i(j)
   $$
   for all $i, j \in S$. Here $N_{i,n} > 0$ for all sufficiently large $n$. If $\gamma$ is a stationary measure, the right-hand side is $\frac{\gamma(j)}{\gamma(i)}$.
:::

## 직관

연쇄의 상태 $X_0, X_1, \dots$은 서로 독립이 아니므로 큰 수의 법칙을 바로 쓸 수 없습니다. 그러나 상태 $k$를 하나 정하고 $k$를 찾을 때마다 경로를 끊으면, 끊은 토막들은 서로 독립이고 확률도 같습니다. 큰 수의 법칙을 상태가 아니라 토막에 씁니다. 토막의 길이의 평균은 $m_k$이고, 토막 하나에서 $j$를 찾는 횟수의 평균은 $\gamma_k(j)$이므로, 시간당 $j$에 머무는 몫은 $\frac{\gamma_k(j)}{m_k}$입니다. 이것이 $\pi(j)$입니다. 간격마다 보상을 받는 갱신 과정에서 간격이 소풍이고 보상이 그 소풍에서 얻은 $h$의 합인 셈입니다.

[[convergence-to-the-stationary-distribution|정상분포로의 수렴]]은 정해진 시각 $n$에 여러 번의 실험을 견준 것이고, 이 정리는 실험 하나를 오래 지켜본 것입니다. 뒤의 것에는 주기가 문제가 되지 않습니다. 두 상태를 번갈아 가는 연쇄는 시각 $n$의 분포가 수렴하지 않지만, 오래 지켜보면 시간의 반씩을 두 상태에서 보냅니다.

## 증명

:::idea
되돌아오지 않는 연쇄는 상태마다 유한 번만 찾으므로 비율이 $0$으로 간다. 되돌아오는 연쇄에서는 한 상태 $k$에서 끊은 토막들이 서로 독립이고 분포가 같다는 것을 강한 마르코프 성질로 확인하고, 토막의 길이와 토막에서의 합에 큰 수의 강법칙을 쓴다.
:::

:::hint
토막은 유한한 길이의 상태의 열이므로 그 전체의 집합은 가산이다. 토막 하나를 값이 가산집합에 있는 확률변수로 본다.
:::

:::hint
시각 $n$에 걸쳐 있는 덜 끝난 토막에서의 합은 그 토막 전체에서의 $|h|$의 합 이하이다. $r$번째 토막의 합을 $r$로 나눈 것이 $0$으로 간다는 것을 평균의 수렴에서 끌어낸다.
:::

:::proof
[[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)", [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "독립의 (n)", [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)", 소풍의 측도와 정상측도의 유일성의 번호를 "소풍의 (n)", 양으로 되돌아오는 연쇄와 정상분포의 번호를 "정상의 (n)"으로 인용한다.

**되돌아오지 않는 연쇄.** 기약 연쇄의 되돌아옴의 (3)의 (i)에 의해 거의 확실히 모든 $j$에서 [[number-of-visits-to-a-state|방문 횟수]] $V_j$가 유한하고, $N_{j,n} \le V_j + 1$이므로 $\frac{N_{j,n}}{n}$은 $0$으로 수렴한다. 이때 $m_j = \infty$이므로 (1)이 성립한다.

아래의 (가)–(라)에서 $p$는 되돌아오는 연쇄이고 $k \in S$를 하나 정한다.

**(가) 토막.** $\sigma_r = T_k^{(r+1)}$($r \ge 0$)이라 하자. $\sigma_0 = T_k$이고 $\sigma_{r+1} = \sigma_r + T_k \circ \operatorname{sh}_{\sigma_r}$이다. 기약 연쇄의 되돌아옴의 (2)에 의해 $P_\nu(T_k < \infty) = P_k(T_k < \infty) = 1$이므로, 멈춤의 (4)의 (ii)에 의해 거의 확실히 모든 $\sigma_r$이 유한하다. 이 조건이 깨지는 경로 전체의 영집합을 $E_0$이라 하자. 첫 항이 $k$이고 나머지 항이 $k$가 아닌 상태의 유한 열 $w = (w_0, \dots, w_{l-1})$($l \ge 1$) 전체의 집합을 $W$라 하고 $|w| = l$로 쓴다. $W$는 가산집합이다. $w \in W$에 대하여
$$
\begin{aligned}
&B_w = \{X_t = w_t\ (0 \le t < |w|), \\
&\qquad X_{|w|} = k\}, \\
&\rho(w) = P_k(B_w)
\end{aligned}
$$
라 하자. $B_w$는 $\{T_k = |w|\}$에 들고 $\{0, \dots, |w|\}$으로 정해지므로 시각 $T_k$까지로 정해지는 집합이다. $P_k$에 대하여 $\{X_0 = k, T_k = l\}$은 $|w| = l$인 $B_w$들의 서로소인 합집합이므로
$$
\sum_{w \in W,\ |w| = l} \rho(w) = P_k(T_k = l)
$$
이고, $l$에 걸쳐 더하면 $(W, \rho)$는 이산 확률공간이다.

경로 $x \notin E_0$과 $l \ge 1$에 대하여 $Y_l(x)$를 시각 $\sigma_{l-1}(x)$부터 $\sigma_l(x) - 1$까지의 상태를 늘어놓은 $W$의 원소로 정하고, $x \in E_0$이면 $Y_l(x) = (k)$로 둔다. $x \notin E_0$이면 $Y_l(x) = w$인 것은 정확히 $\operatorname{sh}_{\sigma_{l-1}}(x) \in B_w$일 때이다. 멈춤의 (2)의 (ii)에 의해 $\{\sigma_{l-1} < \infty, \operatorname{sh}_{\sigma_{l-1}} \in B_w\}$는 시각 $\sigma_l$까지로 정해지는 집합이고, 멈춤의 (2)의 (iii)에 의해 $(l, w)$에 대한 이 사건들의 급수 표현의 족이 식으로 정해진다. 사건 $\{Y_l = w\}$들은 영집합 $E_0$ 밖에서 이것들과 같으므로, [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (iii)에 의해 $\{Y_l = w\}$들의 급수 표현의 족도 정해진다. 또 멈춤의 (4)의 (i)을 $j = k$, $\sigma = \tau = T_k$, $A = \Omega$, $B_l = B_{w^{(l)}}$로 쓰면 모든 $r$과 $w^{(1)}, \dots, w^{(r)} \in W$에서
$$
\begin{aligned}
&P_\nu(Y_1 = w^{(1)}, \dots, Y_r = w^{(r)}) \\
&\quad = \rho(w^{(1)}) \cdots \rho(w^{(r)})
\end{aligned}
$$
이다. 따라서 독립의 (4)를 $V = W$와 $Y_l$들에 쓸 수 있다.

**(나) 토막에서의 합의 평균.** $g : S \to [0, \infty)$에 대하여 $G_g(w) = \sum_{t=0}^{|w|-1} g(w_t)$라 하자. $0$ 이상인 항의 합의 차례를 바꾸면
$$
\begin{aligned}
&\sum_{w \in W} \rho(w)\,G_g(w) \\
&\ = \sum_{t=0}^{\infty} \sum_{j \in S} g(j) \sum_{\substack{w \in W,\ |w| > t \\ w_t = j}} \rho(w) \\
&\ = \sum_{j \in S} g(j) \sum_{t=0}^{\infty} P_k(X_t = j, T_k > t) \\
&\ = \sum_{j \in S} g(j)\,\gamma_k(j)
\end{aligned}
$$
이다. 가운데 등호에서 $P_k(T_k = \infty) = 0$을 썼다. 곧 $\mathbb{E}_\rho(G_g) = \sum_{j} g(j)\,\gamma_k(j)$이다. $g$의 값이 모두 $1$이면 $G_g(w) = |w|$이고 이 수는 소풍의 (1)의 (i)에 의해 $m_k$이다. $h : S \to \mathbb{R}$가 $\sum_{j} |h(j)|\,\gamma_k(j) < \infty$를 만족하면 $|G_h| \le G_{|h|}$이므로 $G_h$의 기댓값이 있고, $h$의 양의 부분과 음의 부분에 위의 식을 써서 빼면 $\mathbb{E}_\rho(G_h) = \sum_{j} h(j)\,\gamma_k(j)$이다.

**(다) 토막의 수로 나눈 합.** $n > \sigma_0$일 때 $M_n = \max\{r \ge 0 : \sigma_r \le n\}$이라 하자. $h$가 $\sum_{j} |h(j)|\,\gamma_k(j) < \infty$를 만족하면 거의 확실히
$$
\lim_{n \to \infty} \frac{1}{M_n} \sum_{t=0}^{n-1} h(X_t) = \sum_{j \in S} h(j)\,\gamma_k(j)
$$
이다. 증명한다. 독립의 (4)의 (i)을 $G_h$와 $G_{|h|}$에 쓰면, 거의 확실히 $\frac{1}{r} \sum_{l=1}^{r} G_h(Y_l)$은 오른쪽 수로 수렴하고 $s_r = \frac{1}{r} \sum_{l=1}^{r} G_{|h|}(Y_l)$도 어떤 실수로 수렴한다. 뒤의 것에서
$$
\frac{G_{|h|}(Y_{r+1})}{r} = \frac{r + 1}{r}\,s_{r+1} - s_r
$$
은 $0$으로 수렴한다. 이 수렴이 성립하고 $E_0$에 들지 않는 경로를 잡자. 모든 $\sigma_r$이 유한하므로 $M_n$은 한없이 커진다. $M = M_n \ge 1$이면 $\sigma_M \le n < \sigma_{M+1}$이고
$$
\begin{aligned}
\sum_{t=0}^{n-1} h(X_t) &= \sum_{t=0}^{\sigma_0 - 1} h(X_t) \\
&\quad + \sum_{l=1}^{M} G_h(Y_l) \\
&\quad + \sum_{t=\sigma_M}^{n-1} h(X_t)
\end{aligned}
$$
이다. 첫째 합은 $n$에 관계없는 수이고, 마지막 합의 절댓값은 $G_{|h|}(Y_{M+1})$ 이하이다. $M$으로 나누고 $n$을 키우면 결론이 나온다.

**(라) 토막의 수와 시간.** 거의 확실히 $\frac{M_n}{n}$은 $\frac{1}{m_k}$로 수렴한다. $\sigma_r = \sigma_0 + \sum_{l=1}^{r} |Y_l|$이므로 독립의 (4)를 $G(w) = |w|$로 쓰면 거의 확실히 $\frac{\sigma_r}{r}$은 $m_k < \infty$이면 $m_k$로 수렴하고 $m_k = \infty$이면 한없이 커진다. $\sigma_{M_n} \le n < \sigma_{M_n+1}$이므로 [[renewal-counts-and-inspection-paradox|갱신 횟수와 검사 역설]]의 (1)의 증명과 같이
$$
\frac{\sigma_{M_n}}{M_n} \le \frac{n}{M_n} < \frac{\sigma_{M_n+1}}{M_n + 1} \cdot \frac{M_n + 1}{M_n}
$$
에서 결론이 나온다. $m_k = \infty$이면 왼쪽 부등식만 쓴다.

**(1), 상태 하나.** $p$가 되돌아오는 연쇄라 하고 $j \in S$라 하자. $k = j$로 두고 (다)를 $h = \chi_{\{j\}}$에 쓰면 $\gamma_j(j) = 1$이므로 거의 확실히 $\frac{N_{j,n}}{M_n}$은 $1$로 수렴한다. (라)와 곱하면 $\frac{N_{j,n}}{n}$은 $\frac{1}{m_j}$로 수렴한다.

**(1), 모든 상태를 한꺼번에.** $c_j = \frac{1}{m_j}$이라 하고 $a, n \in \mathbb{N}$에 대하여 $D_{j,a,n} = \bigl\{ \bigl| \frac{N_{j,n}}{n} - c_j \bigr| \ge \frac{1}{a} \bigr\}$라 하자. 이것은 $\{0, \dots, n - 1\}$으로 정해지는 집합이다. $\frac{N_{j,n}}{n}$이 $c_j$로 수렴하지 않는 경로 전체의 집합은
$$
E_j = \bigcup_{a=1}^{\infty} \bigcap_{M=1}^{\infty} \bigcup_{n=M}^{\infty} D_{j,a,n}
$$
이고 바로 앞에서 $P_\nu(E_j) = 0$임을 보였다. $D_{j,a,n}$은 모두 $\mathcal{C}$의 원소이므로, 사건의 (4)의 (iv)를 세 번 쓰면 $(E_j)_{j \in S}$의 급수 표현의 족이 식으로 정해진다. 사건의 (4)의 (ii)에 의해 $P_\nu\bigl(\bigcup_{j \in S} E_j\bigr) \le \sum_{j \in S} P_\nu(E_j) = 0$이다. 극한이 $\pi(j)$이거나 $0$이라는 것은 정상의 (1)과 (2)이다.

**(2)** $k$를 하나 정한다. 정상의 (2)에 의해 $\gamma_k(j) = \frac{\pi(j)}{\pi(k)}$이고 $\frac{1}{m_k} = \pi(k)$이므로 $\sum_{j} |h(j)|\,\gamma_k(j) < \infty$이다. (다)의 식에 (라)의 식을 곱하면 극한은 $\pi(k) \sum_{j} h(j)\,\frac{\pi(j)}{\pi(k)} = \sum_{j} h(j)\,\pi(j)$이다.

**(3)** $\frac{N_{j,n}}{n}$은 유한 시각의 함수이고 값이 $0$ 이상 $1$ 이하이며 기댓값이 $\frac{1}{n} \sum_{t=0}^{n-1} P_\nu(X_t = j)$이다. (1)과 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (5)의 (ii)에 의해 이 기댓값은 $\frac{1}{m_j}$로 수렴한다.

**(4)** $i, j \in S$라 하자. $k = i$로 두고 (다)를 $\chi_{\{j\}}$와 $\chi_{\{i\}}$에 쓴다. 소풍의 (1)의 (iii)에 의해 $\gamma_i(j) < \infty$이므로 가정이 성립하고, 거의 확실히 $\frac{N_{j,n}}{M_n}$은 $\gamma_i(j)$로, $\frac{N_{i,n}}{M_n}$은 $1$로 수렴한다. 나누면 상태의 쌍 하나에서 결론이 나온다. 모든 쌍에서 한꺼번에 성립한다는 것은 (1)과 같이 보인다. $D_{j,a,n}$ 대신, $N_{i,n} = 0$이거나 $\bigl| \frac{N_{j,n}}{N_{i,n}} - \gamma_i(j) \bigr| \ge \frac{1}{a}$인 경로의 집합을 $(i, j) \in S \times S$에 대하여 쓴다. 마지막 문장은 소풍의 (4)이다.
:::

## 예시와 반례

:::example[번갈아 가는 두 상태의 시간 평균]
$S = \{0, 1\}$에서 $p(0, 1) = p(1, 0) = 1$이면 $p_n(0, 0)$은 $1, 0, 1, 0, \dots$이라 수렴하지 않습니다. 그러나 $\frac{N_{0,n}}{n}$은 $1, \tfrac{1}{2}, \tfrac{2}{3}, \tfrac{1}{2}, \tfrac{3}{5}, \dots$로 $\tfrac{1}{2} = \frac{1}{m_0}$에 가까워집니다. 주기가 있어도 시간 평균은 수렴합니다.
:::

:::example[줄의 길이의 시간 평균]
[[stationary-distribution|정상분포와 정상측도]]의 (5)의 (ii)의 막힌 걷기에서 $a = \tfrac{1}{3}$이면 $\pi(n) = \tfrac{1}{2^{n+1}}$입니다. $h(n) = n$으로 두면 $\sum_{n} n\,\pi(n) = 1$이므로, 어떤 길이의 줄에서 시작하든 하루 종일 잰 줄의 길이의 평균은 거의 확실히 $1$에 가까워집니다. $h$가 유계가 아니어도 됩니다.
:::

:::example[공정한 걷기에서 머문 횟수의 비]
[[recurrence-of-integer-walks|정수 위의 공정한 걷기]]는 영으로 되돌아오는 연쇄이므로 어느 정수에서도 머문 시간의 비율이 $0$으로 갑니다. 그러나 (4)에 의해 $0$에 머문 횟수와 $1000$에 머문 횟수의 비는 $1$로 갑니다. 비율이 모두 $0$이라도 상태끼리 견주는 일은 할 수 있습니다.
:::

:::example[앞의 강의의 큰 수의 법칙과 견주기]
상태가 유한 개일 때 [[law-of-large-numbers-for-ergodic-chains|에르고딕 연쇄의 큰 수의 법칙]]은 머문 비율이 $w_j$에서 $\varepsilon$ 이상 벗어날 확률이 $0$으로 간다는 것을 어림과 함께 보였고, [[markov-shift-ergodicity|마르코프 시프트가 에르고딕일 때와 섞임일 때]]의 (4)의 (ii)는 정상분포에서 출발한 경우에 거의 확실한 수렴을 보였습니다. (1)은 아무 분포에서 출발해도, 상태가 무한히 많아도 거의 확실히 수렴한다는 것입니다. 대신 얼마나 빠른지는 말하지 않습니다.
:::

:::counterexample[기약이 아니면 극한이 우연에 달린다]
$S = \{0, 1, 2\}$에서 $0$과 $2$는 움직이지 않고 $1$에서는 $0$과 $2$로 $\tfrac{1}{2}$씩 간다고 합시다. $1$에서 출발하면 $\frac{N_{0,n}}{n}$은 확률 $\tfrac{1}{2}$로 $1$에, 확률 $\tfrac{1}{2}$로 $0$에 수렴합니다. 극한은 있지만 하나의 수가 아닙니다.
:::

## 확인 질문

:::check[(3)은 정상분포로의 수렴에서 바로 나오는가?]
주기가 $1$이면 그렇습니다. 수렴하는 수열은 처음 $n$개의 평균도 같은 값으로 수렴합니다. 주기가 $2$ 이상이고 양으로 되돌아오는 연쇄이면 $P_\nu(X_t = j)$ 자신은 수렴하지 않을 수 있는데, (3)은 이때에도 성립합니다.
:::

:::check[(2)에서 $\sum_{j} |h(j)|\,\pi(j) < \infty$라는 가정은 어디에 쓰이는가?]
토막 하나에서의 합 $G_h$의 기댓값이 있다는 데 쓰입니다. 그래야 토막들에 큰 수의 강법칙을 쓸 수 있고, 시각 $n$에 걸친 덜 끝난 토막의 몫도 무시할 수 있습니다. $h$가 유계이면 이 가정은 저절로 성립합니다.
:::

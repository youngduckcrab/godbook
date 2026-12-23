---
title: 방문 횟수와 전압, 건넌 횟수와 전류
title_en: Expected Visits as Voltage, Expected Net Crossings as Current
aliases: [방문 횟수의 기댓값과 전압, 전류의 확률적 해석, expected number of visits and voltage, probabilistic interpretation of current, killed random walk on a network]
kind: theorem
field: probability
msc: ["60J45", "60J10", "31C20"]
level: undergrad
summary: 유한한 집합을 벗어나기 전까지 각 점을 방문하는 횟수의 기댓값이 유한하고 역행렬의 성분이라는 것을 보이고, 그것을 점의 전도도의 합으로 나누면 출발점에서 단위 전류가 나가는 전압이 된다는 것을 증명한다. 이때 전류는 이웃한 두 점 사이를 건넌 횟수의 차의 기댓값의 극한이다.
requires: [weighted-network, path-space-of-a-network, harmonic-function-on-a-network, hitting-probability-in-a-network, effective-conductance, escape-probability-and-effective-conductance, function, set-operations, finite-set, injective-surjective-bijective, function-composition, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, expectation, linearity-of-expectation, series-indexed-from-zero, matrix, invertible-matrix, stochastic-matrix, matrix-power-as-path-sum, accessible-states, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, limit-of-matrix-sequence, fundamental-matrix-of-a-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.2.6 (p.26–27); 1.3.3 Probabilistic interpretation of current (p.37–40); 1.4.2 (p.57), Exercise 1.4.8 (p.61); 2.3.1 Recurrence is equivalent to an infinite expected number of returns (p.93)"
    checked: original
    note: "출처 p.37–39 는 a 에서 출발해 b 에 닿을 때까지 걷는 사람이 x 를 방문하는 횟수의 기댓값 u_x 를 놓고, C_x P_xy = C_y P_yx 로 u_x / C_x 가 a, b 밖에서 조화라는 것을 보인 뒤 (v_x − v_y)C_xy = u_x P_xy − u_y P_yx 를 건넌 횟수의 차의 기댓값으로 읽는다. a 에서 나가는 전류의 합이 1 이라는 것은, 걷는 사람이 a 에서 나간 횟수와 들어온 횟수의 차가 늘 1 이라는 것으로 말한다. (3)과 (4)는 이 길을 b 하나 대신 유한집합 D 의 바깥 전체로 적은 것이고, 단위 전류라는 것은 a 에서의 식을 직접 계산해 보였다. 1.2.6(p.26–27)은 흡수 연쇄의 근본 행렬 (I − Q)⁻¹ 의 성분을 흡수되기 전에 상태에 있는 횟수의 기댓값으로 읽는데, (1)은 이것을 유한집합 D 의 바깥을 한 상태로 모은 연쇄에 쓴 것이다. 1.4.2(p.57)는 b 에 닿거나 a 로 돌아올 때까지의 방문 횟수 u_x 로 u_x/C_x = v_x/C_a 를 얻는다. 여기서 v 는 a 에서 1, b 에서 0 인 전압이고, 이 항목은 a 로 돌아온 뒤에도 계속 세므로 비례상수가 1/C_a 대신 유효저항이다. 2.3.1(p.93)은 출발점으로 돌아올 확률이 u 일 때 출발점에 있는 횟수의 기댓값이 1/(1 − u) 임을 등비급수로 셈하는데, (3)의 끝 식의 G_D(a, a) = 1/esc 와 같은 꼴이다. Exercise 1.4.8(p.61)은 두 점에서 시작한 방문 횟수의 기댓값 N_xy 로 벗어날 확률의 변화를 적게 한다."
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "3 A brief account of Markov chains and processes, 식 (8), (9)과 그 증명 (p.5)"
    checked: original
    note: "식 (8)은 유한한 상태공간의 연쇄가 집합 Δ 에 닿기 전까지의 방문 횟수의 기댓값이 I − P 에서 Δ 의 행과 열을 뺀 행렬의 역행렬의 성분이라는 것이고, 식 (9)는 그 대각성분이 Δ 에 닿기 전에 돌아올 확률 r 에 대하여 1/(1 − r) 이라는 것이다. (1)의 (iii)과 (3)의 끝 식이 각각 이것에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(x)$, $c_x$, 연결 회로망은 [[weighted-network|회로망과 전도도]], 경로 공간 $\operatorname{Pa}_n(x)$, 확률 $\mathrm{P}^x_n$, 기댓값 $\mathbb{E}^x_n$, $p(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이고, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 가정 (F), 전압, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]], $\operatorname{esc}$는 [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 것이고, 0부터 번호가 붙은 수열의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 그런 수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다.

$(V, c)$가 연결 회로망이고 $D$가 $V$의 유한 부분집합이며 $D \ne \emptyset$, $D \ne V$라 하자. $V$는 무한집합이어도 된다. $x, y \in V$와 $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
&q^D_n(x, y) = \mathrm{P}^x_n(\{\omega : \omega(n) = y, \\
&\qquad \omega(t) \in D\ (0 \le t \le n)\})
\end{aligned}
$$
로 쓴다. 곧 $x$에서 출발한 걷기가 시각 $n$까지 $D$를 벗어나지 않고 시각 $n$에 $y$에 있을 확률이다. $x \notin D$이거나 $y \notin D$이면 $0$이다. 아래 (1)에 의해 수렴하는 급수의 합
$$
G_D(x, y) = \sum_{n=0}^{\infty} q^D_n(x, y)
$$
를 $x$에서 출발한 걷기가 $D$를 벗어나기 전에 $y$를 **방문하는 횟수의 기댓값**이라 부른다. 이것은 유한한 시각까지의 횟수의 기댓값의 극한이다((1)의 (ii)). $a, x \in V$에 대하여 $[x = a]$는 $x = a$이면 $1$, 아니면 $0$인 실수이다. 다음이 성립한다.

1. (방문 횟수의 기댓값)
   - (i) 모든 $x, y \in V$에서 $n$에서의 값이 $q^D_n(x, y)$인 급수는 수렴한다. $x \in D$이면 $G_D(x, x) \ge 1$이다.
   - (ii) $N$이 $0$ 이상인 정수이고, $\omega \in \operatorname{Pa}_N(x)$에 대하여 $\omega(n) = y$이고 $0 \le t \le n$인 모든 $t$에서 $\omega(t) \in D$인 $0 \le n \le N$의 개수를 $W_N(\omega)$라 하면 $\mathbb{E}^x_N(W_N) = \sum_{n=0}^{N} q^D_n(x, y)$이다. 따라서 이 기댓값은 $N$이 커질 때 $G_D(x, y)$로 수렴한다.
   - (iii) $t = |D|$이고 $\tau : \{1, \dots, t\} \to D$가 전단사라 하자. $(k, l)$ 성분이 $p(\tau(k), \tau(l))$인 $t \times t$ 행렬을 $Q$라 하면 $I_t - Q$는 가역이고 $(I_t - Q)^{-1}$의 $(k, l)$ 성분은 $G_D(\tau(k), \tau(l))$이다. 또 $Q^n$의 $(k, l)$ 성분은 $q^D_n(\tau(k), \tau(l))$이다.
   - (iv) $x, y \in D$이면
     $$
     \begin{aligned}
     &G_D(x, y) \\
     &\ = [x = y] \\
     &\qquad + \sum_{z \in D} p(x, z)\, G_D(z, y) \\
     &\ = [x = y] \\
     &\qquad + \sum_{z \in D} G_D(x, z)\, p(z, y)
     \end{aligned}
     $$
     이다.
2. (대칭) 모든 $x, y \in V$에서 $c_x\, q^D_n(x, y) = c_y\, q^D_n(y, x)$이고 $c_x\, G_D(x, y) = c_y\, G_D(y, x)$이다.
3. (단위 전류의 전압) $a \in D$이고 $v(x) = \dfrac{G_D(a, x)}{c_x}$ $(x \in V)$라 하자. $v$는 $V - D$에서 $0$이고, 모든 $x \in D$에서 $\mathrm{L}_c v(x) = [x = a]$이다. $(V, c)$, $\{a\}$, $V - D$는 (F)를 만족하고
   $$
   v = \operatorname{Reff}(\{a\}, V - D) \cdot u_{\{a\},V-D}
   $$
   이다. 특히
   $$
   \begin{aligned}
   G_D(a, a) &= c_a \operatorname{Reff}(\{a\}, V - D) \\
   &= \frac{1}{\operatorname{esc}(a, V - D)}
   \end{aligned}
   $$
   이다.
4. (건넌 횟수) $a$와 $v$가 (3)의 것이고 $x, y \in V$, $N$이 $0$ 이상인 정수라 하자. $\omega \in \operatorname{Pa}_N(a)$에 대하여 $\omega(n) = x$, $\omega(n + 1) = y$이고 $0 \le t \le n$인 모든 $t$에서 $\omega(t) \in D$인 $0 \le n < N$의 개수를 $J^{x,y}_N(\omega)$라 하자. 곧 $D$를 벗어나는 걸음까지만 세어 $x$에서 $y$로 건넌 횟수이다. 그러면
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \mathbb{E}^a_N(J^{x,y}_N) \\
   &\quad = G_D(a, x)\, p(x, y), \\
   &\lim_{N \to \infty} \mathbb{E}^a_N(J^{x,y}_N - J^{y,x}_N) \\
   &\quad = c(x, y)\bigl(v(x) - v(y)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Networks, $\operatorname{nb}(x)$, $c_x$ and connected networks are as in the entry on networks and conductances; the path space $\operatorname{Pa}_n(x)$, the probability $\mathrm{P}^x_n$, the expectation $\mathbb{E}^x_n$ and $p(x, y)$ are as in the entry on random walk on a network and its path spaces; $\mathrm{L}_c$ is as in the entry on harmonic functions on a network. Assumption (F), voltages and $\operatorname{Reff}$ are as in the entry on effective conductance and effective resistance, $\operatorname{esc}$ is as in the entry on escape probability and effective conductance, series of sequences indexed from $0$ are as in the entry on sums of sequences indexed from zero, and limits of such sequences are as in the entry on exit probabilities and the Dirichlet problem on a network.

Let $(V, c)$ be a connected network and let $D$ be a finite subset of $V$ with $D \ne \emptyset$ and $D \ne V$. The set $V$ may be infinite. For $x, y \in V$ and a nonnegative integer $n$ write
$$
\begin{aligned}
&q^D_n(x, y) = \mathrm{P}^x_n(\{\omega : \omega(n) = y, \\
&\qquad \omega(t) \in D\ (0 \le t \le n)\}).
\end{aligned}
$$
This is the probability that the walk started at $x$ does not leave $D$ up to time $n$ and is at $y$ at time $n$. It is $0$ if $x \notin D$ or $y \notin D$. By (1) below the series converges, and its sum
$$
G_D(x, y) = \sum_{n=0}^{\infty} q^D_n(x, y)
$$
is called the **expected number of visits** to $y$ before leaving $D$ for the walk started at $x$. It is the limit of the expected numbers of visits up to finite times ((1)(ii)). For $a, x \in V$, $[x = a]$ is the real number that is $1$ if $x = a$ and $0$ otherwise. The following hold.

1. (Expected number of visits)
   - (i) For all $x, y \in V$ the series with values $q^D_n(x, y)$ at $n$ converges. If $x \in D$, then $G_D(x, x) \ge 1$.
   - (ii) Let $N$ be a nonnegative integer, and for $\omega \in \operatorname{Pa}_N(x)$ let $W_N(\omega)$ be the number of $0 \le n \le N$ with $\omega(n) = y$ and $\omega(t) \in D$ for every $0 \le t \le n$. Then $\mathbb{E}^x_N(W_N) = \sum_{n=0}^{N} q^D_n(x, y)$. Hence this expectation converges to $G_D(x, y)$ as $N$ grows.
   - (iii) Let $t = |D|$ and let $\tau : \{1, \dots, t\} \to D$ be a bijection. If $Q$ is the $t \times t$ matrix with $(k, l)$ entry $p(\tau(k), \tau(l))$, then $I_t - Q$ is invertible and the $(k, l)$ entry of $(I_t - Q)^{-1}$ is $G_D(\tau(k), \tau(l))$. Moreover the $(k, l)$ entry of $Q^n$ is $q^D_n(\tau(k), \tau(l))$.
   - (iv) If $x, y \in D$, then
     $$
     \begin{aligned}
     &G_D(x, y) \\
     &\ = [x = y] \\
     &\qquad + \sum_{z \in D} p(x, z)\, G_D(z, y) \\
     &\ = [x = y] \\
     &\qquad + \sum_{z \in D} G_D(x, z)\, p(z, y).
     \end{aligned}
     $$
2. (Symmetry) For all $x, y \in V$ we have $c_x\, q^D_n(x, y) = c_y\, q^D_n(y, x)$ and $c_x\, G_D(x, y) = c_y\, G_D(y, x)$.
3. (Voltage of a unit current) Let $a \in D$ and $v(x) = \dfrac{G_D(a, x)}{c_x}$ $(x \in V)$. Then $v$ vanishes on $V - D$ and $\mathrm{L}_c v(x) = [x = a]$ for every $x \in D$. The network $(V, c)$ and the sets $\{a\}$, $V - D$ satisfy (F), and
   $$
   v = \operatorname{Reff}(\{a\}, V - D) \cdot u_{\{a\},V-D}.
   $$
   In particular
   $$
   \begin{aligned}
   G_D(a, a) &= c_a \operatorname{Reff}(\{a\}, V - D) \\
   &= \frac{1}{\operatorname{esc}(a, V - D)}.
   \end{aligned}
   $$
4. (Number of crossings) Let $a$ and $v$ be as in (3), let $x, y \in V$, and let $N$ be a nonnegative integer. For $\omega \in \operatorname{Pa}_N(a)$ let $J^{x,y}_N(\omega)$ be the number of $0 \le n < N$ with $\omega(n) = x$, $\omega(n + 1) = y$ and $\omega(t) \in D$ for every $0 \le t \le n$. This counts the crossings from $x$ to $y$ up to and including the step that leaves $D$. Then
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \mathbb{E}^a_N(J^{x,y}_N) \\
   &\quad = G_D(a, x)\, p(x, y), \\
   &\lim_{N \to \infty} \mathbb{E}^a_N(J^{x,y}_N - J^{y,x}_N) \\
   &\quad = c(x, y)\bigl(v(x) - v(y)\bigr).
   \end{aligned}
   $$
:::

## 직관

$a$에서 전하를 띤 알갱이 하나가 들어와 회로망을 무작위로 돌아다니다가 $D$를 벗어나는 순간 사라진다고 상상합시다. 알갱이가 $x$에 들르는 횟수의 평균이 $G_D(a, x)$입니다. 넓은 네거리일수록 자주 들르므로 $c_x$로 나누어 고르게 하면 그 값이 전압이 됩니다. 출발점 $a$에서 가장 높고 $D$ 밖에서 $0$입니다.

전류도 셀 수 있습니다. 알갱이가 $x$에서 $y$로 건넌 횟수에서 거꾸로 건넌 횟수를 뺀 것의 평균이 $x$에서 $y$로 흐르는 전류입니다. 알갱이는 $a$에서 한 번 더 나가고 끝내 $D$ 밖으로 한 번 나가므로, $a$에서 나가는 전류의 합은 $1$입니다.

$G_D(a, a)$는 출발한 순간을 포함해 $a$에 있는 횟수의 평균입니다. 한 번 나갈 때마다 확률 $\operatorname{esc}(a, V - D)$로 돌아오지 않으므로, 동전을 앞면이 나올 때까지 던지는 횟수의 평균처럼 그 역수가 됩니다. $\operatorname{esc}(a, V - D) = \frac{1}{c_a \operatorname{Reff}(\{a\}, V - D)}$이므로 두 식이 맞아떨어집니다.

## 증명

:::idea
$D$ 밖을 모두 한 상태로 모아 그곳에서 멈추게 하면 유한한 전이행렬이 되고, 근본 행렬의 정리가 (1)을 준다. (3)은 $G_D(\cdot, a)$의 한 걸음 식을 대칭 (2)로 $G_D(a, \cdot)$의 식으로 옮긴 것이다.
:::

:::hint
(1)에서는 $\{1, \dots, t + 1\}$ 위의 전이행렬을 만들고 $t + 1$을 $D$ 밖 전체로 봅니다. (4)에서는 $n$마다의 사건을 시각 $n$에서 자릅니다.
:::

:::proof
걷기에 관한 사실은 회로망 위의 걷기와 경로 공간의 번호로 인용한다.

**(1)의 (iii)과 (i)의 증명.** $t \ge 1$이다. $(t + 1) \times (t + 1)$ 행렬 $\hat{P}$를 $1 \le k, l \le t$에서
$$
\begin{gathered}
\hat{p}_{k,l} = p(\tau(k), \tau(l)), \\
\hat{p}_{k,t+1} = 1 - \sum_{l=1}^{t} p(\tau(k), \tau(l)), \\
\hat{p}_{t+1,l} = 0, \qquad \hat{p}_{t+1,t+1} = 1
\end{gathered}
$$
로 정한다. 걷기의 (1)의 (i)과 회로망과 전도도의 (1)의 (ii)에 의해 $\hat{p}_{k,t+1}$은 $\operatorname{nb}(\tau(k)) - D$의 점 $y$에서의 $p(\tau(k), y)$의 합이므로 $0$ 이상이고, $\hat{P}$는 전이행렬이다. $A = \{t + 1\}$로 두면 $A$ 밖의 상태는 $1, \dots, t$이고 그 크기순 나열은 항등함수이므로 $Q_A = Q$이다.

$1 \le k \le t$인 모든 상태 $k$에서 $A$에 갈 수 있음을 보인다. 연결 회로망이고 $D \ne V$이므로 $\tau(k)$에서 $D$ 밖의 점으로 가는 $n$걸음 경로 $\omega$가 있다. $\omega(s) \notin D$인 가장 작은 $s$를 잡으면([[well-ordering-principle|정렬 원리]]의 (3)) $s \ge 1$이고, $0 \le h < s$에서 $\omega(h) \in D$이다. $h < s$에서 $\tau^{-1}(\omega(h))$이고 $s$에서 $t + 1$인 $s$단계 경로를 따라 $\hat{P}$의 성분은 모두 양수이다. 마지막 걸음에서는 $\omega(s) \in \operatorname{nb}(\omega(s - 1)) - D$이므로 $\hat{p}_{k',t+1} \ge p(\omega(s - 1), \omega(s)) > 0$이다($\tau(k') = \omega(s - 1)$). [[accessible-states|갈 수 있는 상태]]의 (3)의 (i)에 의해 $k$에서 $t + 1$로 갈 수 있다. 따라서 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 가정 (H)가 성립한다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (1)과 (2)의 (i)에 의해 $I_t - Q$는 가역이고 행렬의 급수 $\sum_{n=0}^{\infty} Q^n$은 $(I_t - Q)^{-1}$로 수렴한다. 행렬의 급수의 수렴은 성분마다의 수렴이다([[limit-of-matrix-sequence|행렬열의 극한]]의 (3)의 (ii)).

[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (3)의 (i)에 의해 $Q^n$의 $(k, l)$ 성분은 $k$에서 시작해 $l$에서 끝나고 값이 모두 $\{1, \dots, t\}$에 드는 $n$단계 경로 $\eta$에 걸친 $\theta_{\hat{P}}(\eta)$의 합이다. 여기서 $\theta_{\hat{P}}(\eta)$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 경로를 따른 곱이다. $\theta_{\hat{P}}(\eta) > 0$인 것은 정확히 $\tau \circ \eta$가 $(V, c)$의 $n$걸음 경로일 때이고, 이때 $\theta_{\hat{P}}(\eta) = m^{\tau(k)}_n(\tau \circ \eta)$이다. $\eta$를 $\tau \circ \eta$로 보내는 함수는 이런 $\eta$ 전체에서 $q^D_n(\tau(k), \tau(l))$을 정하는 사건으로의 전단사이므로, $Q^n$의 $(k, l)$ 성분은 $q^D_n(\tau(k), \tau(l))$이다. 이것으로 (iii)이 증명되었다. (i)에서 $x$와 $y$가 모두 $D$에 들면 (iii)의 수렴이고, 아니면 모든 항이 $0$이다. $x \in D$이면 $q^D_0(x, x) = 1$이고 나머지 항이 $0$ 이상이므로 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (10)의 (ii)에 의해 $G_D(x, x) \ge 1$이다. $D$의 전단사 $\tau$는 유한집합의 정의에 의해 있다.

**(1)의 (ii)의 증명.** $0 \le n \le N$에 대하여 $\omega(n) = y$이고 $0 \le t \le n$에서 $\omega(t) \in D$인 $\omega \in \operatorname{Pa}_N(x)$의 집합을 $E_n$이라 하면 $W_N$은 $E_0, \dots, E_N$의 지시확률변수의 합이다. 걷기의 (2)에 의해 $\mathrm{P}^x_N(E_n) = q^D_n(x, y)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 [[expectation|기댓값]]의 (4)를 쓴다.

**(1)의 (iv)의 증명.** 집합에 대한 근본 행렬의 (5)의 $N_A = I_t + Q N_A = I_t + N_A Q$를 성분으로 적은 것이다.

**(2)의 증명.** $q^D_n(x, y)$를 정하는 사건을 $E$라 하면 $E$의 원소 $\omega$는 $\omega(n) = y$를 만족하고, $\{\operatorname{rev} \omega : \omega \in E\}$는 $q^D_n(y, x)$를 정하는 사건이다. $\operatorname{rev} \omega$는 $\omega$와 같은 값들을 거꾸로 지나기 때문이다. 걷기의 (6)의 (ii)에 의해 첫 식이 성립한다. 급수의 선형성으로 둘째 식을 얻는다.

**(3)의 증명.** $x \notin D$이면 $G_D(a, x) = 0$이다. $x \in D$라 하자. (2)에 의해 모든 $z \in V$에서 $c_a\, v(z) = G_D(z, a)$이다. $c_z v(z) = G_D(a, z)$이고 $c_a G_D(a, z) = c_z G_D(z, a)$이기 때문이다. (1)의 (iv)의 첫 식과 $D$ 밖에서 $G_D(z, a) = 0$이라는 것에서
$$
\begin{aligned}
&c_a\, v(x) \\
&\ = [x = a] + c_a \sum_{z \in \operatorname{nb}(x)} p(x, z)\, v(z)
\end{aligned}
$$
이다. 회로망 위의 조화함수의 (1)에 의해 $\mathrm{L}_c v(x) = c_x \cdot \dfrac{[x = a]}{c_a}$이고, 이것은 $[x = a]$이다.

$V - (\{a\} \cup (V - D)) = D - \{a\}$는 유한집합이고 $V - D \ne \emptyset$, $a \in D$이므로 (F)가 성립한다. $v$는 $a$에서 $v(a)$, $V - D$에서 $0$이고 $D - \{a\}$에서 조화이다. 유효 전도도와 유효저항의 (4)를 $\alpha = v(a)$, $\beta = 0$으로 쓰면 $v = v(a)\, u_{\{a\},V-D}$이고
$$
1 = \mathrm{L}_c v(a) = v(a) \operatorname{Ceff}(\{a\}, V - D)
$$
이다. 따라서 $v(a) = \operatorname{Reff}(\{a\}, V - D)$이다. $G_D(a, a) = c_a v(a)$이고, 마지막 등식은 벗어날 확률과 유효 전도도의 (2)이다.

**(4)의 증명.** $0 \le n < N$에 대하여 $J^{x,y}_N$의 조건을 $n$이 만족하는 $\omega \in \operatorname{Pa}_N(a)$의 집합을 $E_n$이라 하자. 걷기의 (2)에 의해 $\mathrm{P}^a_N(E_n)$은 $\operatorname{Pa}_{n+1}(a)$에서 재어도 같다. 걷기의 (4)의 (ii)를 시각 $n$에서 쓴다. 뒷부분은 $x$에서 출발한 $1$걸음 경로가 $y$에서 끝난다는 것이므로 확률은 $q^D_n(a, x)\, p(x, y)$이다. 기댓값의 선형성에 의해
$$
\mathbb{E}^a_N(J^{x,y}_N) = p(x, y) \sum_{n=0}^{N-1} q^D_n(a, x)
$$
이고 ($N = 0$이면 $0$) 이것은 $p(x, y)\, G_D(a, x)$로 수렴한다. $G_D(a, x)\, p(x, y) = c_x v(x) \dfrac{c(x, y)}{c_x} = c(x, y)\, v(x)$이고 $x$와 $y$를 맞바꾼 극한은 $c(x, y)\, v(y)$이므로 둘째 식이 따른다.
:::

## 예시와 반례

:::example[네 점 회로망에서 안쪽 두 점]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $D = \{3, 4\}$라 합시다. $p(3, 3) = \frac{1}{5}$, $p(3, 4) = \frac{3}{5}$, $p(4, 3) = \frac{3}{4}$, $p(4, 4) = 0$이고, $I_2 - Q$의 역행렬에서 $G_D(3, 3) = \frac{20}{7}$, $G_D(3, 4) = \frac{12}{7}$, $G_D(4, 3) = \frac{15}{7}$, $G_D(4, 4) = \frac{16}{7}$입니다. $c_3 = 5$, $c_4 = 4$이므로 $5 \cdot \frac{12}{7} = 4 \cdot \frac{15}{7}$이 (2)입니다. $a = 3$이면 $v(3) = \frac{4}{7}$, $v(4) = \frac{3}{7}$이고 $\operatorname{Reff}(\{3\}, \{1, 2\}) = \frac{4}{7}$입니다.
:::

:::example[같은 예에서 건넌 횟수]
$3$에서 출발해 $1$이나 $2$에 닿을 때까지 걷습니다. 건넌 횟수의 차의 기댓값은 $3$에서 $2$로 $1 \cdot \frac{4}{7} = \frac{4}{7}$, $3$에서 $4$로 $3 \cdot \left(\frac{4}{7} - \frac{3}{7}\right) = \frac{3}{7}$, $4$에서 $1$로 $1 \cdot \frac{3}{7} = \frac{3}{7}$입니다. $3$에서 나가는 것을 더하면 $1$이고, $4$에 들어온 $\frac{3}{7}$은 그대로 나갑니다. $\frac{4}{7}$과 $\frac{3}{7}$은 $2$와 $1$에서 끝날 확률이기도 합니다.
:::

:::counterexample[벗어날 곳이 없을 때 끝없이 커지는 방문 횟수]
$V$가 유한집합이고 $D = V$이면 $D$를 벗어날 수 없습니다. 모든 $n$에서 $\sum_{y \in V} q^D_n(x, y) = 1$이므로 시각 $N$까지의 방문 횟수의 기댓값을 모든 점에 걸쳐 더하면 $N + 1$이고, 어떤 $y$에서는 급수가 발산합니다. 점이 둘이고 전도도가 $1$인 회로망에서는 $q^D_n(1, 1)$이 짝수인 $n$에서 $1$, 홀수인 $n$에서 $0$이라 급수가 발산합니다. $D \ne V$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$D = \{a\}$ 이고 $a$ 에 고리가 없으면 $G_D(a, a)$ 와 $v(a)$ 는 얼마인가?]
한 걸음에 $D$를 벗어나므로 $G_D(a, a) = 1$이고 $v(a) = \frac{1}{c_a}$입니다. $c_a$는 $a$에 붙은 전도도를 모두 더한 것이니, $a$와 나머지 전체 사이의 유효 전도도가 $c_a$라는 말과 맞습니다. 고리가 있으면 $G_D(a, a) = \frac{1}{1 - p(a, a)}$로 커지지만 $v(a) = \frac{1}{c_a - c(a, a)}$이라 유효저항은 고리와 무관합니다.
:::

:::check[$x$ 와 $y$ 가 모두 $D$ 밖에 있고 서로 이웃이면 건넌 횟수는 어떻게 되는가?]
$0$입니다. $J^{x,y}_N$은 그 걸음을 떼기 직전까지 줄곧 $D$에 있던 경우만 셉니다. $D$를 벗어나는 걸음은 세지만 그 뒤에 $D$ 밖에서 걷는 것은 세지 않습니다. 전류로 보아도 $D$ 밖의 두 점은 전압이 모두 $0$이라 그 사이에 전류가 흐르지 않습니다.
:::

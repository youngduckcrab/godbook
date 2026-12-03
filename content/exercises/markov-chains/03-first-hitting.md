---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-26
---

:::exercise[부호에서 경로 되찾기]
$r = 2$이고 $F : \mathcal{W}_2 \to \mathbb{N}$은 [[finite-sequences-are-countable|유한열 전체는 가산]]의 부호이다.

1. $F(\ell, \omega) = 40$인 $(\ell, \omega) \in \mathcal{W}_2$를 구하라. 그런 원소가 하나뿐임도 보여라.
2. 모든 $(\ell, \omega) \in \mathcal{W}_2$에서 $F(\ell, \omega) \ge 2^\ell$임을 증명하라. 또 등호가 성립하는 것은 정확히 $\omega$의 모든 값이 $1$일 때임을 증명하라.
:::

:::solution
짝짓기 함수는 $\pi(k, l) = 2^{k-1}(2l - 1)$이고, [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 전단사이다. 부호의 정의에 의해 $x_\omega(1) = \omega(0)$, $1 \le n \le \ell$에서 $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n))$이고 $F(\ell, \omega) = \pi(\ell + 1, x_\omega(\ell + 1))$이다.

**(1)** $40 = 2^3 \cdot 5 = \pi(4, 3)$이다. $F(\ell, \omega) = 40$이면 $\pi$가 단사이므로 $\ell + 1 = 4$, $x_\omega(4) = 3$이다. 거꾸로 풀어 가면
$$
\begin{aligned}
3 &= \pi(1, 2) = \pi(x_\omega(3), \omega(3)), \\
1 &= \pi(1, 1) = \pi(x_\omega(2), \omega(2)), \\
1 &= \pi(1, 1) = \pi(x_\omega(1), \omega(1))
\end{aligned}
$$
이므로 다시 단사성에 의해 차례로 $x_\omega(3) = 1$, $\omega(3) = 2$, $x_\omega(2) = 1$, $\omega(2) = 1$, $x_\omega(1) = 1$, $\omega(1) = 1$이고, $\omega(0) = x_\omega(1) = 1$이다. 따라서 $(\ell, \omega)$는 길이 $3$이고 값이 차례로 $1, 1, 1, 2$인 경로뿐이다. 이 경로는 모든 값이 $\{1, 2\}$에 있어 $\mathcal{W}_2$의 원소이고, 앞으로 계산하면 $x_\omega = 1, 1, 1, \pi(1, 2) = 3$이어서 $F = \pi(4, 3) = 40$이 맞는다.

**(2)** $x_\omega(\ell + 1)$은 자연수이므로 $2x_\omega(\ell + 1) - 1 \ge 1$이고, $F(\ell, \omega) = 2^\ell(2x_\omega(\ell + 1) - 1) \ge 2^\ell$이다. 등호는 정확히 $x_\omega(\ell + 1) = 1$일 때 성립한다.

$1 \le n \le \ell + 1$인 모든 $n$에서 "$x_\omega(n) = 1$인 것은 정확히 $0 \le h \le n - 1$인 모든 $h$에서 $\omega(h) = 1$일 때"임을 $n$에 대한 귀납법으로 보인다. $n = 1$이면 $x_\omega(1) = \omega(0)$이므로 맞다. $n \le \ell$에서 성립한다고 하자. 자연수 $k$, $l$에서 $\pi(k, l) = 1$인 것은 $2^{k-1} = 1$이고 $2l - 1 = 1$, 곧 $k = l = 1$일 때뿐이다($2^{k-1}$과 $2l - 1$은 자연수이고 곱이 $1$이다). 따라서 $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n)) = 1$인 것은 정확히 $x_\omega(n) = 1$이고 $\omega(n) = 1$일 때이고, 귀납 가정에 의해 이것은 $0 \le h \le n$인 모든 $h$에서 $\omega(h) = 1$일 때이다.

$n = \ell + 1$로 두면, $F(\ell, \omega) = 2^\ell$인 것은 정확히 $\omega$의 모든 값이 $1$일 때이다. 특히 길이 $\ell$인 원소의 부호는 $2^\ell$ 이상이어서, 부호가 $M$ 이하인 원소는 $2^\ell \le M$인 길이만 가질 수 있다.
:::

:::exercise[상태 3 에 처음 닿을 때까지]
$r = 3$, $A = \{3\}$이고
$$
P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/3 & 1/3 & 1/3 \\ 1/2 & 1/2 & 0 \end{pmatrix}
$$
이라 하자.

1. $Q_A$, $R_A$, $N_A$를 구하라.
2. $\mathbb{E}_1^A(T)$, $\mathbb{E}_2^A(T)$, $\mathbb{E}_3^A(T)$를 구하라.
3. $P_1^A(T = 3)$을 $Q_A^2 R_A$로 구하고, 길이 $3$인 첫 도달 경로를 모두 적어 확인하라. $P_1^A(T > 2)$도 구하라.
:::

:::solution
**(1)** $A$ 밖의 상태는 $1, 2$이므로 $t = 2$, $\tau(1) = 1$, $\tau(2) = 2$이고 $s = 1$, $\sigma(1) = 3$이다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 정의에 의해
$$
\begin{gathered}
Q_A = \begin{pmatrix} 0 & 1/2 \\ 1/3 & 1/3 \end{pmatrix}, \\
R_A = \begin{pmatrix} 1/2 \\ 1/3 \end{pmatrix}
\end{gathered}
$$
이다. $p_{1,3} > 0$, $p_{2,3} > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $1$과 $2$에서 $A$에 갈 수 있고, [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 가정 (H)가 성립한다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (1)에 의해 $I_2 - Q_A = \begin{pmatrix} 1 & -1/2 \\ -1/3 & 2/3 \end{pmatrix}$은 가역이고, $C = \begin{pmatrix} 4/3 & 1 \\ 2/3 & 2 \end{pmatrix}$로 두면
$$
\begin{aligned}
(I_2 - Q_A)C &= \begin{pmatrix} \frac{4}{3} - \frac{1}{3} & 1 - 1 \\ -\frac{4}{9} + \frac{4}{9} & -\frac{1}{3} + \frac{4}{3} \end{pmatrix} \\
&= I_2
\end{aligned}
$$
이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $N_A = C$이다.

**(2)** [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 $\mathbb{E}_{\tau(\kappa)}^A(T) = (N_A c_2)_\kappa$이고 $N_A c_2 = \begin{pmatrix} 7/3 \\ 8/3 \end{pmatrix}$이므로 $\mathbb{E}_1^A(T) = \frac{7}{3}$, $\mathbb{E}_2^A(T) = \frac{8}{3}$이다. 상태 $3$은 $A$에 속하므로 같은 (2)의 첫 식에 의해
$$
\begin{aligned}
\mathbb{E}_3^A(T) &= 1 + p_{3,1} \cdot \tfrac{7}{3} + p_{3,2} \cdot \tfrac{8}{3} \\
&= 1 + \tfrac{7}{6} + \tfrac{8}{6} = \tfrac{7}{2}
\end{aligned}
$$
이다. 이것은 $3$에서 출발해 $3$으로 처음 돌아오는 시각의 기댓값이다.

**(3)** 행렬의 곱을 계산하면
$$
\begin{gathered}
Q_A^2 = \begin{pmatrix} 1/6 & 1/6 \\ 1/9 & 5/18 \end{pmatrix}, \\
Q_A^2 R_A = \begin{pmatrix} 5/36 \\ 4/27 \end{pmatrix}
\end{gathered}
$$
이다. [[hitting-time-distribution|첫 도달 시각의 분포]]의 (3)($k = 2$, $\kappa = 1$, $b = 1$)에 의해 $P_1^A(T = 3) = P_1^A(T = 3, X_T = 3) = \frac{5}{36}$이다. $X_T$의 값은 늘 $3$이므로 두 사건은 같다.

길이 $3$인 첫 도달 경로는 $1, x, y, 3$($x, y \in \{1, 2\}$) 꼴이다. $p_{1,1} = 0$이므로 $x = 1$인 두 경로의 질량은 $0$이고([[finite-product-of-reals|실수의 유한 곱]]의 (5)), 나머지는 $1, 2, 1, 3$과 $1, 2, 2, 3$으로 질량이 각각 $\frac{1}{2} \cdot \frac{1}{3} \cdot \frac{1}{2} = \frac{1}{12}$, $\frac{1}{2} \cdot \frac{1}{3} \cdot \frac{1}{3} = \frac{1}{18}$이다. 합은 $\frac{3}{36} + \frac{2}{36} = \frac{5}{36}$이다.

첫 도달 시각의 분포의 (2)에 의해 $P_1^A(T > 2) = (Q_A^2 c_2)_1 = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$이다.
:::

:::exercise[매 걸음 일정한 확률로 닿을 때]
$P$가 $r \times r$ 전이행렬, $A \subseteq \{1, \dots, r\}$이고, 실수 $\delta > 0$이 있어 모든 상태 $i$에서 $\sum_{a \in A} p_{i,a} \ge \delta$라 하자.

1. $\delta \le 1$이고 $A$ 밖의 모든 상태에서 $A$에 갈 수 있음을 보여라.
2. 모든 상태 $i$와 $0$ 이상인 정수 $k$에서 $P_i^A(T > k) \le (1 - \delta)^k$임을 증명하라.
3. 모든 상태 $i$에서 $\mathbb{E}_i^A(T) \le \frac{1}{\delta}$임을 증명하라.
:::

:::solution
**(1)** $\delta > 0$이므로 $\sum_{a \in A} p_{i,a} > 0$이고 $A \ne \emptyset$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 (2)의 (ii), [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 $\delta \le \sum_{a \in A} p_{i,a} \le \sum_{x=1}^{r} p_{i,x} = 1$이다. $i \notin A$이면 합이 양수이므로 $p_{i,a} > 0$인 $a \in A$가 있고(모든 항이 $0$이면 합은 $0$이다. 유한집합 위의 합의 (4)의 (iv)), [[accessible-states|갈 수 있는 상태]]의 (5)의 (ii)($n = 1$)에 의해 $i$에서 $A$에 갈 수 있다. 따라서 [[first-hitting-path-space|첫 도달 경로 공간]]의 (4)에 의해 모든 $i$에서 $P_i^A$와 $\mathbb{E}_i^A$가 정해진다.

**(2)** $k = 0$이면 [[hitting-time-distribution|첫 도달 시각의 분포]]의 (2)에 의해 $P_i^A(T > 0) = 1 = (1 - \delta)^0$이다. $t = 0$이면 같은 (2)에 의해 $k \ge 1$에서 $P_i^A(T > k) = 0$이므로 맞다. $t \ge 1$이라 하자.

먼저 $0$ 이상인 모든 $n$에서 $Q_A^n c_t \le (1 - \delta)^n c_t$임을 보인다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (ii)에 의해 $Q_A c_t = c_t - R_A c_s$이고 $(R_A c_s)_k = \sum_{a \in A} p_{\tau(k),a} \ge \delta$이므로 $Q_A c_t \le (1 - \delta)c_t$이다. $n = 0$이면 등식이고, $Q_A^n c_t \le (1 - \delta)^n c_t$이면 $Q_A \ge O$(같은 항목의 (2)의 (i))이므로 확률벡터와 전이행렬의 (4)의 (i), (iii)과 [[matrix-product-properties|행렬 곱의 성질]]의 (1), (3)에 의해
$$
\begin{aligned}
Q_A^{n+1} c_t &= Q_A(Q_A^n c_t) \\
&\le (1 - \delta)^n Q_A c_t \\
&\le (1 - \delta)^{n+1} c_t
\end{aligned}
$$
이다($Q_A^{n+1} = Q_A Q_A^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii), $(1 - \delta)^n \ge 0$).

$i = \tau(\kappa)$이면 첫 도달 시각의 분포의 (2)에 의해 $P_i^A(T > k) = (Q_A^k c_t)_\kappa \le (1 - \delta)^k$이다. $i \in A$이고 $k \ge 1$이면 같은 (2)와 유한집합 위의 합의 (4)의 (i), (ii)에 의해
$$
\begin{aligned}
P_i^A(T > k) &= \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} c_t)_l \\
&\le (1 - \delta)^{k-1} \sum_{l=1}^{t} p_{i,\tau(l)}
\end{aligned}
$$
이다. $\tau$가 $\{1, \dots, t\}$에서 $A$ 밖의 상태 전체로의 전단사이므로 유한집합 위의 합의 (3)과 (5)의 (ii)에 의해 $\sum_{l=1}^{t} p_{i,\tau(l)} = \sum_{x \notin A} p_{i,x} = 1 - \sum_{a \in A} p_{i,a} \le 1 - \delta$이고, 따라서 $P_i^A(T > k) \le (1 - \delta)^k$이다.

**(3)** [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 $T$의 기댓값이 있고, $T$의 값은 자연수이므로 [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (2)에 의해 $\mathbb{E}_i^A(T) = \sum_{k=0}^{\infty} P_i^A(T > k)$이다. $0 \le 1 - \delta < 1$이므로 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (ii)에 의해 $\sum_{k=0}^{\infty} (1 - \delta)^k = \frac{1}{\delta}$이고, (2)와 같은 항목의 (10)의 (i)에 의해 $\mathbb{E}_i^A(T) \le \frac{1}{\delta}$이다.
:::

:::exercise[근본 행렬의 행의 합의 어림]
$P$가 $r \times r$ 전이행렬, $A \subseteq \{1, \dots, r\}$이고 $t \ge 1$이며 가정 (H)가 성립한다고 하자. $x = N_A c_t$로 둔다.

1. $0$ 이상인 모든 정수 $m$에서 $x \le m\, c_t + Q_A^m x$임을 증명하라.
2. $A$ 밖의 모든 상태 $i = \tau(\kappa)$에서
   $$
   \mathbb{E}_i^A(T) \le \frac{r - 1}{1 - \beta_A}
   $$
   임을 증명하라.
3. 문제 2의 $P$와 $A$에서 $\beta_A$를 구하고 (2)의 어림을 실제 값과 비교하라.
:::

:::solution
**(1)** [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)($X = x$, $Y = c_t$)에 의해 $x = Q_A x + c_t$이다. $m$에 대한 귀납법으로 보인다. $m = 0$이면 $Q_A^0 x = x$이므로 등식이다. $x \le m\, c_t + Q_A^m x$라 하자. [[matrix-product-properties|행렬 곱의 성질]]의 (1), (2)와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
Q_A^m x &= Q_A^m (Q_A x + c_t) \\
&= Q_A^{m+1} x + Q_A^m c_t
\end{aligned}
$$
이다. [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (1)에 의해 $Q_A^m c_t \le c_t$이므로, [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (iii)에 의해
$$
\begin{aligned}
x &\le m\, c_t + Q_A^{m+1} x + Q_A^m c_t \\
&\le (m + 1)c_t + Q_A^{m+1} x
\end{aligned}
$$
이다.

**(2)** 기하 어림의 (2)에 의해 $r \ge 2$이고 $0 \le \beta_A < 1$이며 $Q_A^{r-1} c_t \le \beta_A c_t$이다. 근본 행렬의 (3)에 의해 $N_A \ge O$이고 $c_t \ge O$이므로 $x \ge O$이다(확률벡터와 전이행렬의 (4)의 (ii)). $\mu = \max\{x_1, \dots, x_t\}$로 두면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (5)에 의해 $\mu$는 어떤 $x_k$와 같아 $\mu \ge 0$이고 $x \le \mu c_t$이다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (i)과 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $Q_A^{r-1} \ge O$이므로, 같은 (4)의 (i), (iii)과 행렬 곱의 성질의 (3)에 의해
$$
\begin{aligned}
Q_A^{r-1} x &\le \mu\, Q_A^{r-1} c_t \\
&\le \mu \beta_A c_t
\end{aligned}
$$
이다. (1)($m = r - 1$)과 합치면 $x \le (r - 1 + \mu\beta_A)c_t$이고, $\mu$와 같은 성분에서 $\mu \le r - 1 + \mu\beta_A$, 곧 $\mu(1 - \beta_A) \le r - 1$이다. $1 - \beta_A > 0$이므로 $\mu \le \frac{r - 1}{1 - \beta_A}$이다. [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 $\mathbb{E}_{\tau(\kappa)}^A(T) = x_\kappa \le \mu$이다.

**(3)** 문제 2에서 $r = 3$이고 $Q_A^2 c_2 = \begin{pmatrix} 1/3 \\ 7/18 \end{pmatrix}$이므로 $\beta_A = \frac{7}{18}$이다. (2)의 어림은 $\frac{2}{11/18} = \frac{36}{11}$이고, 실제 값 $\frac{7}{3}$, $\frac{8}{3}$은 모두 $\frac{36}{11}$ 이하이다. $\frac{8}{3} = \frac{88}{33} < \frac{108}{33} = \frac{36}{11}$이어서 어림은 등호가 아니다.
:::

:::exercise[목적지를 넓히면 빨리 닿는다]
$P$가 $r \times r$ 전이행렬이고 $A \subseteq A' \subseteq \{1, \dots, r\}$이며, $A$ 밖의 모든 상태에서 $A$에 갈 수 있다고 하자.

1. $A'$ 밖의 모든 상태에서 $A'$에 갈 수 있음을 보여라.
2. 모든 상태 $i$와 $0$ 이상인 정수 $k$에서 $P_i^{A'}(T > k) \le P_i^A(T > k)$임을 증명하라.
3. 모든 상태 $i$에서 $\mathbb{E}_i^{A'}(T) \le \mathbb{E}_i^A(T)$임을 증명하라.
:::

:::solution
**(1)** $i \notin A'$이면 $i \notin A$이므로 $i$에서 $A$에 갈 수 있다. [[accessible-states|갈 수 있는 상태]]의 (5)의 (ii)에 의해 어떤 $n$과 $j \in A$에서 $(P^n)_{i,j} > 0$이고, $j \in A'$이므로 같은 (5)의 (ii)에 의해 $i$에서 $A'$에 갈 수 있다. [[first-hitting-path-space|첫 도달 경로 공간]]의 (4)에 의해 $P_i^{A}$, $P_i^{A'}$와 그 기댓값이 모두 정해진다.

**(2)** $k = 0$이면 [[hitting-time-distribution|첫 도달 시각의 분포]]의 (2)에 의해 두 변이 모두 $1$이다. $k \ge 1$이면 같은 (2)에 의해
$$
\begin{aligned}
P_i^{A'}(T > k) &= \sum_{\alpha \in \Omega_k^{A',+}(i)} \theta_P(\alpha), \\
P_i^{A}(T > k) &= \sum_{\alpha \in \Omega_k^{A,+}(i)} \theta_P(\alpha)
\end{aligned}
$$
이다. $\alpha \in \Omega_k^{A',+}(i)$이면 $1 \le h \le k$에서 $\alpha(h) \notin A'$이므로 $\alpha(h) \notin A$이고, 따라서 $\Omega_k^{A',+}(i) \subseteq \Omega_k^{A,+}(i)$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (5)의 (i)에 의해 모든 $\theta_P(\alpha) \ge 0$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 $P_i^{A'}(T > k) \le P_i^A(T > k)$이다.

**(3)** [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 두 기댓값이 있고, [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (2)에 의해 $n$에서의 값이 $P_i^{A'}(T > n)$, $P_i^{A}(T > n)$인 0부터 번호가 붙은 수열의 급수는 수렴하며 그 합이 각각 $\mathbb{E}_i^{A'}(T)$, $\mathbb{E}_i^{A}(T)$이다. (2)와 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (10)의 (i)에 의해 $\mathbb{E}_i^{A'}(T) \le \mathbb{E}_i^A(T)$이다.
:::

:::exercise[두 목적지를 합칠 때의 도달 시각]
$$
P = \begin{pmatrix} 1/3 & 1/3 & 1/3 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}
$$
에서 $\mathbb{E}_1^{\{2\}}(T)$, $\mathbb{E}_1^{\{3\}}(T)$, $\mathbb{E}_1^{\{2, 3\}}(T)$를 구하라. 이것으로 $\mathbb{E}_i^{A \cup B}(T)$가 $\mathbb{E}_i^{A}(T)$와 $\mathbb{E}_i^{B}(T)$ 가운데 작은 것과 같다고는 할 수 없음을 보여라.
:::

:::solution
$A = \{2\}$이면 $A$ 밖의 상태는 $\tau(1) = 1$, $\tau(2) = 3$이고, [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 정의에 의해 $Q_A = \begin{pmatrix} p_{1,1} & p_{1,3} \\ p_{3,1} & p_{3,3} \end{pmatrix} = \begin{pmatrix} 1/3 & 1/3 \\ 1 & 0 \end{pmatrix}$이다. $p_{1,2} > 0$이고 $(P^2)_{3,2} \ge p_{3,1} p_{1,2} > 0$([[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i))이므로 $1$과 $3$에서 $A$에 갈 수 있고 (H)가 성립한다. $I_2 - Q_A = \begin{pmatrix} 2/3 & -1/3 \\ -1 & 1 \end{pmatrix}$이고 $C = \begin{pmatrix} 3 & 1 \\ 3 & 2 \end{pmatrix}$로 두면
$$
\begin{aligned}
&(I_2 - Q_A)C \\
&\ = \begin{pmatrix} 2 - 1 & \frac{2}{3} - \frac{2}{3} \\ -3 + 3 & -1 + 2 \end{pmatrix} \\
&\ = I_2
\end{aligned}
$$
이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $N_A = C$이다. [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 $\mathbb{E}_1^{\{2\}}(T) = (N_A c_2)_1 = 3 + 1 = 4$이다.

$P$에서 상태 $2$와 $3$을 맞바꾸어도 같은 행렬이 되므로, 같은 계산($\tau(1) = 1$, $\tau(2) = 2$이고 $Q_{\{3\}} = \begin{pmatrix} 1/3 & 1/3 \\ 1 & 0 \end{pmatrix}$로 같은 행렬)에 의해 $\mathbb{E}_1^{\{3\}}(T) = 4$이다.

$A' = \{2, 3\}$이면 $t = 1$, $\tau(1) = 1$이고 $Q_{A'} = (1/3)$이다. $I_1 - Q_{A'} = (2/3)$의 역행렬은 $(3/2)$이므로 $\mathbb{E}_1^{\{2, 3\}}(T) = \frac{3}{2}$이다.

$\frac{3}{2} < 4 = \min\{4, 4\}$이므로, 목적지를 합친 도달 시각의 기댓값은 두 기댓값 가운데 작은 것보다 엄밀히 작을 수 있다. 문제 5는 $\mathbb{E}_1^{\{2, 3\}}(T) \le 4$까지만 말하고, 이 예에서 그 부등식은 등호가 아니다.
:::

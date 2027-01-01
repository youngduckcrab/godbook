---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---
:::exercise[유형 수의 분산]
크기가 $M$인 [[wright-fisher-chain|라이트–피셔 모형]]에서 유형 $1$인 개체 $i$개로 출발한다고 하자. $0 \le i \le M$이고 $n$은 $0$ 이상인 정수이다. 시각 $n$의 경로 공간에서 $Y_n$의 [[variance|분산]]을 $v_n$으로 쓴다.

1. [[decay-of-heterozygosity|이형접합도의 감소]]의 $h$로 $Y_n^2 = MY_n - \frac{M^2}{2}h(Y_n)$임을 보이고
   $$
   \begin{aligned}
   &v_n = i(M - i) \\
   &\quad \cdot \Bigl(1 - \Bigl(1 - \frac1M\Bigr)^n\Bigr)
   \end{aligned}
   $$
   임을 보여라. $0^0 = 1$로 둔다.
2. $n \to \infty$일 때 $v_n$의 극한을 구하고, 확률 $\frac iM$으로 $M$, 확률 $1 - \frac iM$으로 $0$인 확률변수의 분산과 견주어라.
:::

:::solution
**1.** $h(j) = \frac{2j(M - j)}{M^2}$이므로 $\frac{M^2}{2}h(j) = Mj - j^2$이고, $j$에 $Y_n$을 넣으면 첫 식이다. 경로 공간은 유한집합이므로 분산이 있다. [[linearity-of-expectation|기댓값의 선형성]]의 (2), 라이트–피셔 모형의 (3)의 (iii), 이형접합도의 감소의 (2)에 의해

$$
\begin{aligned}
&\mathbb{E}_{i+1,n}(Y_n^2) \\
&\quad = Mi - \frac{M^2}{2}\Bigl(1 - \frac1M\Bigr)^nh(i) \\
&\quad = Mi - i(M - i)\Bigl(1 - \frac1M\Bigr)^n
\end{aligned}
$$

이다. 분산의 (2)에 의해 여기서 평균의 제곱 $i^2$을 빼면 되고, $Mi - i^2 = i(M - i)$이므로 식이 나온다.

**2.** $0 \le 1 - \frac1M < 1$이므로 $v_n \to i(M - i)$이다. 확률 $\frac iM$으로 $M$, 나머지 확률로 $0$인 확률변수는 평균이 $i$이고 분산이

$$
M^2 \cdot \frac iM - i^2 = i(M - i)
$$

로 같다. 시간이 지나면 거의 언제나 한 유형만 남고, 유형 $1$이 남을 확률이 $\frac iM$이라는 라이트–피셔 모형의 (4)와 들어맞는다. 평균 $i$는 세대마다 그대로인데 흩어진 정도는 이 값까지 늘어난다. $M = 1$이거나 $i$가 $0$이나 $M$이면 분산은 언제나 $0$이다.
:::

:::exercise[정착 확률을 먼저 정하기]
$M$은 $2$ 이상인 정수이고 실수 $w_0, \dots, w_M$이

$$
0 = w_0 < w_1 < \cdots < w_M = 1
$$

을 만족한다고 하자.

1. $(p_i)$, $(q_i)$의 출생–사망 연쇄에서 $i$개로 출발할 때의 [[fixation-in-birth-death-chains|정착 확률]]이 모든 $i$에서 $w_i$인 것은 정확히 $1 \le i \le M - 1$인 모든 $i$에서
   $$
   \frac{q_i}{p_i} = \frac{w_{i+1} - w_i}{w_i - w_{i-1}}
   $$
   일 때임을 보여라. 그런 연쇄가 있음을 보여라.
2. $p_i + q_i = 1$이고 정착 확률이 $w_i = \frac{i^2}{M^2}$인 $(p_i)$, $(q_i)$를 구하여라.
:::

:::solution
**1.** $\rho_j$와 $s_i$는 출생–사망 연쇄의 정착 확률의 것이다. 정착 확률이 $w_i$이면 그 항목의 (2)에 의해 $w_{i+1} - w_i = \frac{s_{i+1} - s_i}{s_M} = \frac{\rho_i}{s_M}$이고, 같은 까닭으로 $w_i - w_{i-1} = \frac{\rho_{i-1}}{s_M}$이다. 나누면

$$
\frac{w_{i+1} - w_i}{w_i - w_{i-1}} = \frac{\rho_i}{\rho_{i-1}} = \frac{q_i}{p_i}
$$

이다.

거꾸로 이 식이 성립한다고 하자. $1$부터 $j$까지 곱하면 이웃한 분모와 분자가 지워지므로, $0 \le j \le M - 1$에서

$$
\rho_j = \frac{w_{j+1} - w_j}{w_1 - w_0} = \frac{w_{j+1} - w_j}{w_1}
$$

이다. 더하면 $s_i = \frac{w_i - w_0}{w_1} = \frac{w_i}{w_1}$이고 $s_M = \frac{1}{w_1}$이다. 따라서 그 항목의 (2)에 의해 정착 확률은 $\frac{s_i}{s_M} = w_i$이다.

식의 오른쪽을 $R_i$라 하면 $R_i > 0$이다. $p_i = \frac{1}{1 + R_i}$, $q_i = \frac{R_i}{1 + R_i}$로 잡으면 둘은 양수이고 합이 $1$이며 $\frac{q_i}{p_i} = R_i$이므로, 그런 연쇄가 있다.

**2.** $w_{i+1} - w_i = \frac{2i + 1}{M^2}$이고 $w_i - w_{i-1} = \frac{2i - 1}{M^2}$이므로 $R_i = \frac{2i + 1}{2i - 1}$이다. $1 + R_i = \frac{4i}{2i - 1}$이므로

$$
p_i = \frac{2i - 1}{4i}, \quad q_i = \frac{2i + 1}{4i}
$$

이다. 이 확률은 $M$과 상관없다.
:::

:::exercise[자기 자리는 바꾸지 않는 모런 과정]
$M$은 $2$ 이상인 정수이고 $r > 0$이다. $(p_i)$, $(q_i)$가 크기가 $M$이고 상대 적합도가 $r$인 [[moran-process|모런 과정]]의 것이라 하자. 복제할 개체는 그대로 고르되, 바뀔 자리는 나머지 $M - 1$개체에서 고르게 고르기로 한다. 이때 변이형이 $i$개이면 하나 늘 확률과 하나 줄 확률은 차례로

$$
\begin{aligned}
p'_i &= \frac{ri}{F_i} \cdot \frac{M - i}{M - 1}, \\
q'_i &= \frac{M - i}{F_i} \cdot \frac{i}{M - 1}
\end{aligned}
$$

이다.

1. $1 \le i \le M - 1$에서 $p'_i + q'_i \le 1$임을 보여라.
2. $i$개로 출발할 때의 정착 확률이 두 과정에서 같음을 보여라.
3. $i$개로 출발해 한 유형이 사라질 때까지 걸리는 단계 수의 평균이 모런 과정의 $\frac{M - 1}{M}$배임을 보여라. $r = 1$이고 $i = 1$일 때 그 값을 구하여라.
:::

:::solution
**1.** $M - i \le M - 1$이고 $i \le M - 1$이므로

$$
\begin{aligned}
&ri(M - i) + (M - i)i \\
&\quad \le (M - 1)ri + (M - 1)(M - i) \\
&\quad = (M - 1)F_i
\end{aligned}
$$

이다. 양쪽을 $(M - 1)F_i$로 나누면 된다.

**2.** $c = \frac{M}{M - 1}$이라 하면 $p'_i = cp_i$이고 $q'_i = cq_i$이다. 1에 의해 이것도 출생–사망 연쇄를 정하고, $\frac{q'_i}{p'_i} = \frac{q_i}{p_i}$이므로 [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 (2)에 의해 정착 확률이 같다.

**3.** 모런 과정에서 $i$개로 출발할 때의 평균 단계 수를 $1 \le i \le M - 1$에서 $e(i)$라 하고 $e(0) = e(M) = 0$으로 두자. [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 (3)에 의해 $1 \le i \le M - 1$에서 $e(i)$는 $1$에 다음 상태의 $e$의 평균을 더한 것이다. 이 평균을 출생–사망 연쇄의 정착 확률의 (1)의 (ii)로 적으면

$$
\begin{aligned}
&p_i\bigl(e(i) - e(i + 1)\bigr) \\
&\quad + q_i\bigl(e(i) - e(i - 1)\bigr) = 1
\end{aligned}
$$

이다. $e' = \frac1ce$라 하면 $p'_i$, $q'_i$와 $e'$도 같은 식을 만족한다. 그 항목의 (5)에 의해 $e'(i)$는 새 과정의 평균 단계 수이고, $\frac1c = \frac{M - 1}{M}$이다.

$r = 1$이고 $i = 1$이면 [[mean-fixation-time-of-the-moran-process|중립 모런 과정의 평균 흡수 시간]]의 (2)에 의해 모런 과정의 값은 $M\sum_{j=1}^{M-1}\frac1j$이므로, 새 과정의 값은

$$
(M - 1)\sum_{j=1}^{M-1}\frac1j
$$

이다. $M = 2$이면 $1$이다. 이때 새 과정은 첫 단계에 반드시 끝난다.
:::

:::exercise[정착할 확률이 반이 되는 적합도]
$M$은 $2$ 이상인 정수이다. 크기가 $M$이고 상대 적합도가 $r$인 [[moran-process|모런 과정]]에서 변이형 하나로 출발할 때의 정착 확률을 $w(r)$이라 하자.

1. $w(r) = \frac12$인 것은 정확히 $\rho = \frac1r$이
   $$
   \rho + \rho^2 + \cdots + \rho^{M-1} = 1
   $$
   을 만족할 때임을 보이고, 그런 양수 $r$이 정확히 하나 있음을 보여라. 이 $r$을 $r_M$이라 하자.
2. $r_2$와 $r_3$을 구하여라.
3. $r_M < r_{M+1} < 2$이고 $M \to \infty$일 때 $r_M$이 $2$로 수렴함을 보여라.
:::

:::solution
**1.** 모런 과정의 (2)에 의해 모든 $k$에서 $\frac{q_k}{p_k} = \rho$이므로, [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 (2)에서 $s_1 = 1$이고 $s_M = 1 + \rho + \cdots + \rho^{M-1}$이다. 따라서

$$
w(r) = \frac{1}{1 + \rho + \cdots + \rho^{M-1}}
$$

이고, 이것이 $\frac12$인 것은 정확히 주어진 식이 성립할 때이다. $g_M(\rho) = \rho + \cdots + \rho^{M-1}$이라 하자. $g_M$은 $0$ 이상인 실수에서 연속이고 순증가이며 $g_M(0) = 0 < 1$, $g_M(1) = M - 1 \ge 1$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g_M(\rho) = 1$인 $\rho \in (0, 1]$이 있고, 순증가이므로 그런 양수는 하나뿐이다. 이것을 $\rho_M$이라 하면 $r_M = \frac{1}{\rho_M}$이다.

**2.** $M = 2$이면 $\rho_2 = 1$이므로 $r_2 = 1$이다. 두 개체에서는 중립일 때 정착 확률이 반이다. $M = 3$이면 $\rho + \rho^2 = 1$의 양의 근은 $\rho_3 = \frac{\sqrt5 - 1}{2}$이고

$$
r_3 = \frac{2}{\sqrt5 - 1} = \frac{1 + \sqrt5}{2}
$$

이다.

**3.** $g_{M+1}(\rho_M) = 1 + \rho_M^M > 1$이므로 $\rho_{M+1} < \rho_M$이고, 따라서 $r_M < r_{M+1}$이다. [[geometric-series|등비급수]]의 (1)에 의해 $g_M\bigl(\frac12\bigr) = 1 - \bigl(\frac12\bigr)^{M-1} < 1$이므로 모든 $M \ge 2$에서 $\rho_M > \frac12$, 곧 $r_M < 2$이다.

$M \ge 3$이면 $\rho_M \le \rho_3 < 1$이고, $1 = g_M(\rho_M) = \frac{\rho_M(1 - \rho_M^{M-1})}{1 - \rho_M}$에서 $1 - \rho_M = \rho_M - \rho_M^M$이다. 그러므로

$$
0 < \rho_M - \frac12 = \frac12\rho_M^M \le \frac12\rho_3^M
$$

이다. $\rho_3^M \to 0$이므로 $\rho_M \to \frac12$이고 $r_M \to 2$이다. 이것은 모런 과정의 (5)에서 큰 집단의 극한 $1 - \frac1r$이 $r = 2$일 때 $\frac12$인 것과 맞는다.
:::

:::exercise[세 개체의 조상이 하나가 될 때까지]
$M$은 $3$ 이상인 정수이고 $x$, $y$, $z$는 서로 다른 세 개체이다. [[ancestors-in-the-wright-fisher-model|라이트–피셔 모형의 조상]]의 $\Omega_r$와 $A_s$를 쓴다. $\lambda = 1 - \frac1M$, $\mu = \bigl(1 - \frac1M\bigr)\bigl(1 - \frac2M\bigr)$라 하자.

1. $0 \le s \le r$일 때, $A_s(x)$, $A_s(y)$, $A_s(z)$가 모두 같지는 않을 확률이
   $$
   \frac32\lambda^s - \frac12\mu^s
   $$
   임을 보여라.
2. $0 \le s \le r - 1$이고 세 조상이 모두 같지는 않은 $s$의 개수의 기댓값을 $a_r$라 하자. $r \to \infty$일 때 $a_r$의 극한 $a$를 $M$의 식으로 구하여라.
3. $M \to \infty$일 때 $\frac aM$의 극한을 구하고 [[coalescence-times|병합 시간]]의 $\mathbb{E}(\tau_3)$과 견주어라.
:::

:::solution
**1.** 세 쌍 $\{x, y\}$, $\{y, z\}$, $\{x, z\}$ 가운데 $s$세대 전 조상이 다른 쌍의 수를 $D$라 하자. 세 조상이 모두 다르면 $D = 3$, 꼭 둘만 같으면 $D = 2$, 모두 같으면 $D = 0$이다. 그 항목의 (2)의 (i)에 의해 쌍마다 조상이 다를 확률은 $\lambda^s$이고, 세 조상이 모두 다를 확률은 $\mu^s$이다. 꼭 둘만 같을 확률을 $b$라 하면 [[linearity-of-expectation|기댓값의 선형성]]의 (5)에 의해

$$
3\lambda^s = \mathbb{E}_{Q_r}(D) = 3\mu^s + 2b
$$

이다. 따라서 모두 같지는 않을 확률은

$$
\begin{aligned}
\mu^s + b &= \mu^s + \frac32(\lambda^s - \mu^s) \\
&= \frac32\lambda^s - \frac12\mu^s
\end{aligned}
$$

이다. $s = 0$이면 $1$이다.

**2.** 기댓값의 선형성의 (5)에 의해 $a_r$는 1의 확률을 $s = 0, \dots, r - 1$에서 더한 것이다. $0 < \mu < \lambda < 1$이므로 [[geometric-series|등비급수]]의 (2)에 의해

$$
\begin{aligned}
a &= \frac32 \cdot \frac{1}{1 - \lambda} - \frac12 \cdot \frac{1}{1 - \mu} \\
&= \frac{3M}{2} - \frac{M^2}{2(3M - 2)}
\end{aligned}
$$

이다. 여기서 $1 - \mu = \frac3M - \frac{2}{M^2} = \frac{3M - 2}{M^2}$를 썼다. 통분하면

$$
a = \frac{8M^2 - 6M}{2(3M - 2)} = \frac{M(4M - 3)}{3M - 2}
$$

이다.

**3.** $\frac aM = \frac{4 - 3/M}{3 - 2/M}$은 $\frac43$으로 수렴한다. 병합 시간의 (2)에 의해 $\mathbb{E}(\tau_3) = 2\bigl(1 - \frac13\bigr) = \frac43$이다. 시간을 $M$세대 단위로 재면, 세 개체가 공통 조상에 이를 때까지의 평균이 큰 집단에서 병합 시간의 모형의 값과 맞는다.
:::

:::exercise[아직 홀로 남은 표본]
크기가 $n \ge 2$인 표본의 [[coalescent-partition-chain|킹먼 병합 과정의 분할 연쇄]]에서, 조각이 $k$개일 때 표본 $1$이 아직 혼자 한 조각을 이룰 확률을 $a_k$라 하자. 곧 $a_k = P(\{1\} \in X_k)$이다.

1. $1 \le k \le n - 1$일 때 $a_k = \frac{k - 1}{k + 1}a_{k+1}$임을 보여라.
2. $1 \le k \le n$인 모든 $k$에서 $a_k = \frac{k(k - 1)}{n(n - 1)}$임을 보여라.
3. [[coalescence-times|병합 시간]]의 $T_k$로 $\ell = \sum_{k=2}^{n} a_k\mathbb{E}(T_k)$를 계산하여라. 이것은 표본 $1$이 다른 표본과 처음 병합할 때까지의 시간의 평균으로 읽을 수 있다.
:::

:::solution
**1.** 병합은 조각을 합치기만 하므로 $\{1\} \in X_k$이면 $\{1\} \in X_{k+1}$이다. $\{1\} \in \sigma$인 $\sigma \in \mathcal{K}_{k+1}$을 잡자. $\sigma$의 병합은 $\frac{k(k+1)}{2}$개이다. 그 가운데 $\{1\}$이 조각으로 남는 것은 나머지 $k$개의 조각에서 둘을 고른 것이므로 $\frac{k(k-1)}{2}$개이다. 그 항목의 (2)의 (ii)에 의해 $X_{k+1} = \sigma$이고 $\{1\} \in X_k$일 확률은

$$
\begin{aligned}
&\frac{k(k-1)}{2} \cdot \frac{2}{k(k+1)}P(X_{k+1} = \sigma) \\
&\quad = \frac{k - 1}{k + 1}P(X_{k+1} = \sigma)
\end{aligned}
$$

이다. $\{1\} \in \sigma$인 모든 $\sigma \in \mathcal{K}_{k+1}$에 대하여 더하면 식이 나온다.

**2.** $X_n$의 조각은 모두 원소가 하나이므로 $a_n = 1$이고 $k = n$에서 식이 성립한다. $a_{k+1} = \frac{(k+1)k}{n(n-1)}$이면 1에 의해

$$
a_k = \frac{k - 1}{k + 1} \cdot \frac{(k+1)k}{n(n-1)} = \frac{k(k-1)}{n(n-1)}
$$

이다. $k$를 $n$에서 하나씩 줄여 가면 모든 $k$에서 성립한다. $n \ge 2$이므로 $k = 1$이면 $a_1 = 0$이다.

**3.** 병합 시간의 (1)에 의해 $\mathbb{E}(T_k) = \frac{2}{k(k-1)}$이므로 $a_k\mathbb{E}(T_k) = \frac{2}{n(n-1)}$이고, 이 값은 $k$와 상관없다. 항이 $n - 1$개이므로 $\ell = \frac2n$이다. 표본이 커지면 표본 하나가 처음 병합할 때까지의 평균은 $0$에 가까워진다. $n = 2$이면 $\ell = 1 = \mathbb{E}(T_2)$이다.
:::

:::exercise[마지막 두 계통이 차지하는 몫]
$n \ge 2$이고 $T_2$, $\tau_n$은 [[coalescence-times|병합 시간]]의 것이다.

1. $\mathbb{E}(T_2) > \frac12\mathbb{E}(\tau_n)$임을 보여라.
2. $\operatorname{Var}(\tau_n) \le 1 + \frac13\bigl(1 - \frac2n\bigr)$임을 보여라.
3. $\operatorname{Var}(T_2) > \frac34\operatorname{Var}(\tau_n)$임을 보여라.
:::

:::solution
**1.** 병합 시간의 (1)과 (2)에 의해 $\mathbb{E}(T_2) = 1$이고 $\frac12\mathbb{E}(\tau_n) = 1 - \frac1n < 1$이다.

**2.** $k \ge 3$이면 $k(k-1) \ge 6$이므로

$$
\begin{aligned}
\frac{4}{k^2(k-1)^2} &\le \frac46 \cdot \frac{1}{k(k-1)} \\
&= \frac23\Bigl(\frac{1}{k-1} - \frac1k\Bigr)
\end{aligned}
$$

이다. 병합 시간의 (2)에서 $k = 2$인 항은 $1$이다. $3 \le k \le n$인 항을 위의 어림으로 더하면 이웃한 항이 지워지므로

$$
\begin{aligned}
\operatorname{Var}(\tau_n) &\le 1 + \frac23\Bigl(\frac12 - \frac1n\Bigr) \\
&= 1 + \frac13\Bigl(1 - \frac2n\Bigr)
\end{aligned}
$$

이다. $n = 2$이면 더할 항이 없고 양쪽이 $1$로 같다.

**3.** 2에 의해 $\operatorname{Var}(\tau_n) < \frac43$이고 $\operatorname{Var}(T_2) = 1$이므로 $\frac34\operatorname{Var}(\tau_n) < 1 = \operatorname{Var}(T_2)$이다. 표본이 아무리 커도, 공통 조상까지의 시간의 평균은 반 넘게, 분산은 $\frac34$ 넘게 계통이 둘만 남은 동안에서 나온다.
:::

---
written_by: Claude
status: reviewed
sources:
  - ref: berglund-processus-aleatoires
    loc: "7.4절 Exercices, Exercice 7.1 (p.105) — 문제 '점심시간의 창구'와 같은 꼴의 계산(M/M/1 대기행렬의 정상분포, 기다리는 시간과 체류 시간의 평균). 수는 다르고, 그 연습문제는 이어서 자리가 모자란 줄을, 여기서는 목표 시간에 맞는 서비스 비율과 창구가 둘인 줄을 묻는다"
added: 2026-12-30
---

:::exercise[점심시간의 창구]
한 창구에 손님이 한 시간에 평균 $9$명씩 포아송 과정에 따라 오고, 한 사람의 일을 보는 시간은 평균 $5$분인 지수분포를 따른다. 줄을 [[m-m-1-queue|M/M/1 대기행렬]]로 보고 정상분포에서 출발한다고 하자.

1. 안에 있는 손님 수의 평균과, 손님이 셋 이상일 확률을 구하여라.
2. 새로 온 손님의 체류 시간의 평균, 기다리는 시간의 평균, 체류 시간이 $30$분을 넘을 확률을 구하여라.
3. 체류 시간의 평균이 $10$분 이하가 되게 하려면 한 사람의 일을 보는 시간의 평균을 몇 분 이하로 줄여야 하는가?
4. 일을 보는 시간은 $5$분으로 두고 창구를 하나 더 열어 줄 하나를 두 창구가 함께 맡는다고 하자. 창구가 모두 비어 있을 확률과, 안에 있는 손님 수의 평균을 구하여라.
:::

:::solution
시간의 단위를 한 시간으로 잡으면 $\lambda = 9$, $\mu = 12$이고 $r = \frac34 < 1$이다.

**1.** M/M/1 대기행렬의 (2)에 의해 평균은 $\dfrac{r}{1 - r} = 3$명이고, 셋 이상일 확률은 $r^3 = \dfrac{27}{64}$이다.

**2.** M/M/1 대기행렬의 (3)에 의해 체류 시간은 비율이 $\mu - \lambda = 3$인 지수분포를 따른다. 평균은 $\frac13$시간, 곧 $20$분이다. 기다리는 시간의 평균은 $\dfrac{r}{\mu - \lambda} = \dfrac14$시간, 곧 $15$분이다. 체류 시간이 $\frac12$시간을 넘을 확률은 $e^{-3/2} = 0.223\cdots$이다.

**3.** 조건은 $\mu > 9$이고 $\dfrac{1}{\mu - 9} \le \dfrac16$인 것, 곧 $\mu \ge 15$이다. 일을 보는 시간의 평균은 $\dfrac{60}{15} = 4$분 이하여야 한다. $1$분만 줄여도 체류 시간의 평균은 절반이 된다.

**4.** [[birth-death-process|출생–사망 과정]]의 (6)의 (ii)에서 $s_0 = 2$인 경우이고 $r = \frac34 < 2$이므로 정상분포가 있다. $\gamma(0) = 1$, $\gamma(1) = \frac34$이고 $n \ge 2$이면 $\gamma(n) = \frac{9}{32}\bigl(\frac38\bigr)^{n-2}$이다. 합은
$$
\begin{aligned}
&1 + \frac34 + \frac{9}{32} \cdot \frac{1}{1 - 3/8} \\
&\quad = 1 + \frac34 + \frac{9}{20} = \frac{11}{5}
\end{aligned}
$$
이므로 모두 비어 있을 확률은 $\pi(0) = \dfrac{5}{11}$이다.

안에 있는 손님 수는 일하는 창구의 수와 기다리는 사람의 수를 더한 것이다. 앞의 것의 평균은 같은 진술에 의해 $r = \frac34$이다. 뒤의 것의 평균은
$$
\begin{aligned}
&\sum_{n \ge 2} (n - 2)\,\pi(n) \\
&\quad = \frac{5}{11} \cdot \frac{9}{32} \sum_{k \ge 0} k\Bigl(\frac38\Bigr)^k
\end{aligned}
$$
이다. M/M/1 대기행렬의 (2)의 평균의 식에서 $\sum_{k \ge 0} k x^k = \dfrac{x}{(1 - x)^2}$($0 < x < 1$)이므로 $x = \frac38$이면 이 합은 $\frac{24}{25}$이다. 따라서 기다리는 사람의 수의 평균은 $\frac{5}{11} \cdot \frac{9}{32} \cdot \frac{24}{25} = \frac{27}{220}$이고, 손님 수의 평균은 $\frac34 + \frac{27}{220} = \frac{192}{220} = \frac{48}{55}$명이다. 창구가 하나일 때의 $3$명에서 한 명 아래로 준다.
:::

:::exercise[세 상태의 균형 방정식]
$S = \{0, 1, 2\}$ 위의 비율행렬 $q$의 대각선 밖의 값이
$$
\begin{gathered}
q(0, 1) = q(0, 2) = 1, \\
q(1, 0) = 1, \quad q(1, 2) = 2, \\
q(2, 0) = 3, \quad q(2, 1) = 0
\end{gathered}
$$
이라 하자.

1. 균형 방정식을 풀어 정상분포 $\pi$를 구하여라.
2. $\pi$는 $q$에 대하여 상세 균형을 이루는가?
3. 뜀의 전이함수 $\widehat{q}$의 정상분포를 구하고, $\pi$와 다른 까닭을 말하여라.
4. $t$가 커질 때 $\Pi_t(0, 1)$의 극한을 구하여라.
:::

:::solution
$0 \to 1 \to 2 \to 0$이므로 $q$는 기약이다. 떠나는 비율은 $q_0 = 2$, $q_1 = 3$, $q_2 = 3$이다.

**1.** [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 균형 방정식은 차례로
$$
\begin{aligned}
\pi(1) + 3\pi(2) &= 2\pi(0), \\
\pi(0) &= 3\pi(1), \\
\pi(0) + 2\pi(1) &= 3\pi(2)
\end{aligned}
$$
이다. 둘째 식에서 $\pi(0) = 3\pi(1)$이고, 셋째 식에서 $\pi(2) = \frac53\pi(1)$이다. 첫째 식의 양쪽은 $6\pi(1)$로 같다. 합이 $1$이므로
$$
\pi = \Bigl(\frac{9}{17},\ \frac{3}{17},\ \frac{5}{17}\Bigr)
$$
이다. 연속시간의 정상분포와 수렴의 (4)의 (ii)에 의해 정상분포는 이것 하나뿐이다.

**2.** 이루지 않는다. $\pi(1)\,q(1, 2) = \frac{6}{17}$이지만 $\pi(2)\,q(2, 1) = 0$이다.

**3.** [[holding-times-and-jump-chain|머무는 시간과 뜀의 연쇄]]의 $\widehat{q}$는 $\widehat{q}(0, 1) = \widehat{q}(0, 2) = \frac12$, $\widehat{q}(1, 0) = \frac13$, $\widehat{q}(1, 2) = \frac23$, $\widehat{q}(2, 0) = 1$이다. $\sigma \widehat{q} = \sigma$에서
$$
\begin{aligned}
\sigma(1) &= \tfrac12\sigma(0), \\
\sigma(2) &= \tfrac12\sigma(0) + \tfrac23\sigma(1) = \tfrac56\sigma(0)
\end{aligned}
$$
이므로 $\sigma = \bigl(\frac{6}{14}, \frac{3}{14}, \frac{5}{14}\bigr)$이다. $0$에서도 $\frac13 \cdot \frac{3}{14} + \frac{5}{14} = \frac{6}{14}$으로 맞는다. $\sigma$는 들른 횟수의 비율이고 $\pi$는 머문 시간의 비율이다. $\sigma(i)$는 $\pi(i)\,q_i$에 비례한다. $0$에서는 한 번에 머무는 시간의 평균이 $\frac12$로 다른 상태의 $\frac13$보다 길어서 $\pi(0) > \sigma(0)$이다.

**4.** 연속시간의 정상분포와 수렴의 (5)에 의해 $\Pi_t(0, 1) \to \pi(1) = \frac{3}{17}$이다.
:::

:::exercise[모두 태워 가는 셔틀버스]
정류장에 사람이 비율 $\lambda > 0$로 한 명씩 오고, 비율 $\kappa > 0$로 오는 셔틀버스가 기다리던 사람을 모두 태워 간다. 곧 $S = \mathbb{Z}_{\ge 0}$ 위에서 $q(n, n + 1) = \lambda$($n \ge 0$), $q(n, 0) = \kappa$($n \ge 1$)이고 서로 다른 두 상태 사이의 나머지 비율은 $0$이라 하자.

1. $\lambda$, $\kappa$가 무엇이든 정상분포가 있음을 보이고 구하여라.
2. 모든 $i \in S$와 $t \ge 0$에서
   $$
   \begin{aligned}
   &\Pi_t(i, 0) = \frac{\kappa}{\lambda + \kappa} \\
   &\quad + \Bigl(\delta(i, 0) - \frac{\kappa}{\lambda + \kappa}\Bigr) \\
   &\qquad\quad \cdot e^{-(\lambda + \kappa)t}
   \end{aligned}
   $$
   임을 보여라. $\delta(0, 0) = 1$이고 $i \ne 0$이면 $\delta(i, 0) = 0$이다.
:::

:::solution
떠나는 비율은 $\lambda + \kappa$ 이하이므로 $q$는 비율행렬이다. $n$에서 $n + 1$로 갈 수 있고 $n \ge 1$에서 $0$으로 갈 수 있으므로 기약이다.

**1.** $n \ge 1$에서 균형 방정식은 $\lambda\,\pi(n - 1) = (\lambda + \kappa)\,\pi(n)$이다. $\theta = \dfrac{\lambda}{\lambda + \kappa}$로 두면 $\pi(n) = \pi(0)\,\theta^n$이다. $0 < \theta < 1$이므로 합이 $1$이려면 $\pi(0) = 1 - \theta$이다. $0$에서의 균형 방정식은
$$
\kappa \sum_{n \ge 1} \pi(n) = \lambda\,\pi(0)
$$
이고, 왼쪽은 $\kappa\theta$, 오른쪽은 $\lambda(1 - \theta) = \dfrac{\lambda\kappa}{\lambda + \kappa} = \kappa\theta$이므로 맞는다. 따라서
$$
\pi(n) = \frac{\kappa}{\lambda + \kappa}\Bigl(\frac{\lambda}{\lambda + \kappa}\Bigr)^n
$$
은 정상분포이다. [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 (4)의 (ii)에 의해 이것 하나뿐이다. 버스가 드물게 와도 올 때마다 줄을 모두 비우므로, 한 번에 한 사람씩 떠나는 줄과 달리 $\lambda$와 $\kappa$의 크기에 조건이 없다.

**2.** $i$를 정하고 $v(t) = \Pi_t(i, 0)$으로 쓰자. $0$으로 들어오는 비율은 $n \ge 1$인 모든 $n$에서 $\kappa$이고 $q(0, 0) = -\lambda$이므로 [[kolmogorov-equations|콜모고로프 방정식]]의 앞쪽 방정식은
$$
\begin{aligned}
v'(t) &= \kappa \sum_{n \ge 1} \Pi_t(i, n) - \lambda\,v(t) \\
&= \kappa\,(1 - v(t)) - \lambda\,v(t) \\
&= \kappa - (\lambda + \kappa)\,v(t)
\end{aligned}
$$
이다. 따라서 $w(t) = \Bigl(v(t) - \dfrac{\kappa}{\lambda + \kappa}\Bigr)e^{(\lambda + \kappa)t}$의 도함수는 $0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $w$는 상수함수이다. $w(0) = \delta(i, 0) - \dfrac{\kappa}{\lambda + \kappa}$이므로 식을 얻는다.
:::

:::exercise[어디서나 같은 분포로 옮기는 연쇄]
$\rho$가 공집합이 아닌 가산집합 $S$ 위의 분포이고 $c$가 양의 실수라 하자. $i \ne j$이면 $q(i, j) = c\,\rho(j)$로, $q(i, i) = -c\,(1 - \rho(i))$로 둔다.

1. $q$가 비율행렬이고 $c$가 그 균등화 상수임을 보이고, $R^{(c)}$를 구하여라.
2. $\Pi_t(i, j) = e^{-ct}\,\delta(i, j) + (1 - e^{-ct})\,\rho(j)$임을 보여라.
3. $\sum_{j \in S} |\Pi_t(i, j) - \rho(j)|$를 구하고, 이 합이 모든 $i$에서 한꺼번에 $\frac{1}{100}$ 이하가 되는 $t$를 하나 들어라.
:::

:::solution
**1.** $i \ne j$이면 $q(i, j) \ge 0$이고, $\sum_{j \ne i} q(i, j) = c\,(1 - \rho(i)) = -q(i, i) \le c$이다. 따라서 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 뜻으로 $q$는 비율행렬이고 $c$는 균등화 상수이다. $i \ne j$이면 $R^{(c)}(i, j) = \rho(j)$이고, $R^{(c)}(i, i) = 1 - (1 - \rho(i)) = \rho(i)$이다. 곧 모든 $i$, $j$에서 $R^{(c)}(i, j) = \rho(j)$이다.

**2.** $R^{(c)}_0 = \delta$이다. $n \ge 1$이면 $R^{(c)}_n(i, j) = \rho(j)$이다. 실제로 $n$에서 성립하면
$$
R^{(c)}_{n+1}(i, j) = \sum_{k \in S} \rho(k)\,\rho(j) = \rho(j)
$$
이다. 전이 반군의 정의에 넣으면
$$
\begin{aligned}
&\Pi_t(i, j) \\
&= \psi_{ct}(0)\,\delta(i, j) + \sum_{n=1}^{\infty} \psi_{ct}(n)\,\rho(j) \\
&= e^{-ct}\,\delta(i, j) + (1 - e^{-ct})\,\rho(j)
\end{aligned}
$$
이다. 비율 $c$로 울리는 시계가 한 번이라도 울렸으면, 그때의 상태는 처음 상태와 관계없이 $\rho$를 따른다는 뜻이다.

**3.** 2에 의해 $\Pi_t(i, j) - \rho(j) = e^{-ct}\bigl(\delta(i, j) - \rho(j)\bigr)$이다. $j = i$에서 절댓값은 $e^{-ct}(1 - \rho(i))$이고, $j \ne i$에서 절댓값을 더하면 $e^{-ct}\sum_{j \ne i} \rho(j) = e^{-ct}(1 - \rho(i))$이다. 따라서 합은
$$
2e^{-ct}\,(1 - \rho(i))
$$
이다. 이것은 $2e^{-ct}$ 이하이므로 $t = \dfrac{\ln 200}{c}$이면 모든 $i$에서 $\frac{1}{100}$ 이하이다.
:::

:::exercise[고유함수로 구하는 전이확률]
$q$가 가산집합 $S$ 위의 비율행렬이고 $\kappa$가 실수라 하자. 유계인 함수 $g : S \to \mathbb{R}$가 모든 $i \in S$에서
$$
\sum_{j \in S} q(i, j)\,g(j) = -\kappa\,g(i)
$$
를 만족한다고 하자.

1. 모든 $t \ge 0$에서 $\Pi_t g = e^{-\kappa t} g$임을 보여라.
2. $\kappa \ne 0$이고 $\pi$가 $q$의 정상분포이면 $\sum_{i \in S} \pi(i)\,g(i) = 0$임을 보여라.
3. $S = \{0, 1, 2\}$이고 $q(0, 1) = q(1, 0) = q(1, 2) = q(2, 1) = 1$, $q(0, 2) = q(2, 0) = 0$이라 하자. $g_1 = (1, 0, -1)$과 $g_2 = (1, -2, 1)$이 이런 함수임을 보이고 $\Pi_t(0, 0)$을 구하여라. 함수는 $0$, $1$, $2$에서의 값을 차례로 적은 것이다.
:::

:::solution
**1.** $g_t = e^{-\kappa t} g$로 두고 [[kolmogorov-equations|콜모고로프 방정식]]의 (4)의 가정을 확인한다. $|g(i)| \le K$라 하면 $0 \le t \le A$에서 $|g_t(i)| \le e^{|\kappa| A} K$이므로 (a)가 성립한다. $i$마다 $g_t(i)$는 $t$의 연속함수이고
$$
\begin{aligned}
\frac{d}{dt} g_t(i) &= -\kappa e^{-\kappa t} g(i) \\
&= \sum_{k \in S} q(i, k)\,g_t(k)
\end{aligned}
$$
이므로 (b)도 성립한다. 따라서 $g_t = \Pi_t g_0 = \Pi_t g$이다.

**2.** $g$가 유계이므로 $\pi(i)\,\Pi_t(i, j)\,g(j)$는 $(i, j)$의 절대합가능한 함수이고 차례를 바꾸어 더할 수 있다. [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 (1)에 의해 $\pi\Pi_t = \pi$이므로
$$
\begin{aligned}
\sum_{i} \pi(i)\,(\Pi_t g)(i) &= \sum_{j} (\pi\Pi_t)(j)\,g(j) \\
&= \sum_{j} \pi(j)\,g(j)
\end{aligned}
$$
이다. 1에 의해 왼쪽은 $e^{-\kappa t} \sum_i \pi(i)\,g(i)$이다. $t = 1$로 두면 $\kappa \ne 0$에서 $e^{-\kappa} \ne 1$이므로 합은 $0$이다.

**3.** $\sum_j q(i, j)\,g(j) = \sum_{j \ne i} q(i, j)\,(g(j) - g(i))$이다. $g_1$에서는 $i = 0, 1, 2$에서 차례로 $-1$, $1 - 1 = 0$, $1$이므로 $\kappa = 1$이다. $g_2$에서는 차례로 $-3$, $3 + 3 = 6$, $-3$이므로 $\kappa = 3$이다. 값이 모두 $1$인 함수 $g_0$에서는 $\kappa = 0$이다.

$0$에서 $1$, 다른 곳에서 $0$인 함수는
$$
\tfrac13\,g_0 + \tfrac12\,g_1 + \tfrac16\,g_2
$$
이다. 실제로 $0$, $1$, $2$에서의 값은 $\frac13 + \frac12 + \frac16 = 1$, $\frac13 - \frac13 = 0$, $\frac13 - \frac12 + \frac16 = 0$이다. $\Pi_t$를 이 함수에 쓴 것의 $0$에서의 값이 $\Pi_t(0, 0)$이므로 1에 의해
$$
\Pi_t(0, 0) = \frac13 + \frac12 e^{-t} + \frac16 e^{-3t}
$$
이다. $t = 0$이면 $1$이고, $t$가 커지면 정상분포의 값 $\frac13$로 수렴한다.
:::

:::exercise[줄이 길면 발길을 돌리는 손님]
가게 앞에 $n$명이 있을 때 새 손님이 줄에 서는 비율은 $\lambda_n = \dfrac{\lambda}{n + 1}$이고, 사람이 있으면 비율 $\mu$로 한 명이 일을 마치고 떠난다고 하자. $\lambda, \mu > 0$이고 $r = \dfrac{\lambda}{\mu}$이다. 줄의 길이는 [[birth-death-process|출생–사망 과정]]이다.

1. 정상분포가 언제 있는지 말하고, 정상분포와 줄의 길이의 평균을 구하여라.
2. 정상분포에서 가게가 바쁠 확률을 구하고, $\lambda$가 $\mu$보다 커도 이 확률이 $1$보다 작음을 확인하여라.
3. 정상분포에서 손님이 줄에 서는 비율의 평균 $\sum_{n} \pi(n)\,\lambda_n$과 떠나는 비율의 평균을 각각 구하여 같은지 확인하여라.
:::

:::solution
**1.** $\lambda_n \le \lambda$이므로 비율은 위로 유계이다. 출생–사망 과정의 $\gamma$는
$$
\gamma(n) = \prod_{k=1}^{n} \frac{\lambda}{k\mu} = \frac{r^n}{n!}
$$
이고 그 합은 $e^r < \infty$이다. 출생–사망 과정의 (2)에 의해 모든 $\lambda, \mu > 0$에서 정상분포가 있고
$$
\pi(n) = e^{-r}\,\frac{r^n}{n!} = \psi_r(n)
$$
이다. 이것은 모수가 $r$인 포아송분포이므로 줄의 길이의 평균은 $r$이다.

**2.** 바쁠 확률은 $1 - \pi(0) = 1 - e^{-r}$이고, $r$가 아무리 커도 $1$보다 작다. $r \ge 1$이면 M/M/1 대기행렬에는 정상분포가 없다. 여기서는 줄이 길수록 손님이 덜 와서 줄이 한없이 길어지지 않는다.

**3.** 줄에 서는 비율의 평균은
$$
\begin{aligned}
&\sum_{n=0}^{\infty} e^{-r}\,\frac{r^n}{n!} \cdot \frac{\lambda}{n + 1} \\
&= \frac{\lambda e^{-r}}{r} \sum_{n=0}^{\infty} \frac{r^{n+1}}{(n + 1)!} \\
&= \mu e^{-r}(e^r - 1) \\
&= \mu\,(1 - e^{-r})
\end{aligned}
$$
이다. 떠나는 비율은 줄에 사람이 있을 때 $\mu$, 없을 때 $0$이므로 그 평균은 $\mu\,(1 - \pi(0)) = \mu\,(1 - e^{-r})$이다. 둘은 같다.
:::

:::exercise[두 창구에 빠르기를 나누는 방법]
손님이 비율 $\lambda > 0$로 첫째 창구에 오고, 일을 마치면 둘째 창구의 줄에 선다. 두 창구의 서비스 비율은 $\mu_1, \mu_2 > \lambda$이고, 줄은 [[burke-theorem|버크 정리]]의 (3)의 연쇄이며 그 정상분포를 $\pi$라 하자.

1. $\pi$에서 두 창구에 있는 손님의 수를 모두 더한 것의 평균을 구하여라.
2. $\mu_1 + \mu_2 = m$이 정해져 있고 $m > 2\lambda$라 하자. 1의 평균은 $\dfrac{4\lambda}{m - 2\lambda}$ 이상이고, 등호는 정확히 $\mu_1 = \mu_2$일 때 성립함을 보여라.
3. 2에서 두 창구가 모두 비어 있을 확률을 가장 크게 하는 $\mu_1$, $\mu_2$와 그때의 확률을 구하여라.
:::

:::solution
**1.** 버크 정리의 (3)에 의해 $\pi(n, m') = (1 - r_1)r_1^n\,(1 - r_2)r_2^{m'}$이고 $r_1 = \dfrac{\lambda}{\mu_1}$, $r_2 = \dfrac{\lambda}{\mu_2}$이다. $n + m'$의 평균은 $n$의 평균과 $m'$의 평균의 합이고, 두 성분의 분포는 저마다 [[m-m-1-queue|M/M/1 대기행렬]]의 정상분포이다. 그 항목의 (2)에 의해 평균은
$$
\frac{r_1}{1 - r_1} + \frac{r_2}{1 - r_2} = \frac{\lambda}{\mu_1 - \lambda} + \frac{\lambda}{\mu_2 - \lambda}
$$
이다.

**2.** $x = \mu_1 - \lambda$, $y = \mu_2 - \lambda$로 두면 $x, y > 0$이고 $x + y = m - 2\lambda$이다. 통분하면
$$
\begin{aligned}
&\frac1x + \frac1y - \frac{4}{x + y} \\
&\quad = \frac{(x + y)^2 - 4xy}{xy(x + y)} \\
&\quad = \frac{(x - y)^2}{xy(x + y)} \ge 0
\end{aligned}
$$
이고, 등호는 정확히 $x = y$, 곧 $\mu_1 = \mu_2$일 때 성립한다. $\lambda$를 곱하면 구하는 부등식이다.

**3.** 모두 비어 있을 확률은 $\pi(0, 0) = (1 - r_1)(1 - r_2)$이고, $\mu_1 + \mu_2 = m$이므로
$$
\begin{aligned}
\pi(0, 0) &= \frac{(\mu_1 - \lambda)(\mu_2 - \lambda)}{\mu_1\mu_2} \\
&= 1 - \frac{\lambda\,(m - \lambda)}{\mu_1\mu_2}
\end{aligned}
$$
이다. $m > \lambda$이므로 이것은 $\mu_1\mu_2$가 클수록 크다. $4\mu_1\mu_2 = m^2 - (\mu_1 - \mu_2)^2$이므로 $\mu_1 = \mu_2 = \frac m2$일 때 가장 크고, 이 값은 $\lambda$보다 크므로 조건에 맞는다. 그때의 확률은 $\Bigl(1 - \dfrac{2\lambda}{m}\Bigr)^2$이다. 손님 수의 평균을 가장 작게 하는 나눔과 같다.
:::

:::exercise[먼저 온 차례를 지키지 않는 줄]
[[littles-law|리틀의 법칙]]의 기록 $(a_i)$, $(d_i)$를 생각한다. $\sigma : \mathbb{N} \to \mathbb{N}$이 전단사이고 모든 $i$에서 $a_i \le d_{\sigma(i)}$라 하자. 떠난 시각의 모임은 그대로 두고, 어느 손님이 어느 시각에 떠나는지만 바꾼 기록 $d'_i = d_{\sigma(i)}$를 생각한다.

1. 모든 $t \ge 0$에서 $L(t) = |\{i : a_i \le t\}| - |\{i : d_i \le t\}|$임을 보이고, $L$이 두 기록에서 같음을 보여라.
2. 처음 세 손님이 시각 $0$, $1$, $2$에 오고, 시각 $3$, $4$, $5$에 한 명씩 떠난다고 하자. 먼저 온 차례로 떠날 때와, 시각 $3$에 첫 손님이 떠난 뒤 남은 사람 가운데 늦게 온 사람부터 떠날 때, 세 손님의 머문 시간을 각각 구하여라.
3. 2의 일이 $6$시간마다 되풀이된다고 하자. 곧 $a_{i+3} = a_i + 6$이고 떠나는 시각도 그러하다. 시간 단위로 $\lambda$, $W$와 $L$의 긴 시간의 평균을 구하고, 리틀의 법칙을 확인하여라. 두 차례에서 답이 다른가?
:::

:::solution
**1.** $a_i \le d_i$이므로 $\{i : d_i \le t\} \subseteq \{i : a_i \le t\}$이고, 뒤의 집합은 유한하다. $L(t)$는 뒤의 집합에는 들고 앞의 집합에는 들지 않는 $i$의 개수이므로 두 개수의 차이다. 바꾼 기록에서도 $a_i \le d'_i$이므로 같은 식이 성립한다. $\sigma$가 전단사이므로 $d'_i \le t$인 $i$의 개수는 $d_i \le t$인 $i$의 개수와 같다. 따라서 $L(t)$는 두 기록에서 같다.

**2.** 먼저 온 차례이면 떠난 시각은 $3$, $4$, $5$이고 머문 시간은 $3$, $3$, $3$이다. 늦게 온 사람부터이면 시각 $4$에 셋째 손님, 시각 $5$에 둘째 손님이 떠나므로 머문 시간은 차례로 $3$, $4$, $2$이다. 합은 모두 $9$이다.

**3.** $6$시간마다 세 명이 오므로 $\lambda = \lim_{T \to \infty} \frac{A(T)}{T} = \frac12$이다. 머문 시간은 세 명마다 되풀이되고 세 명의 합이 $9$이므로 $W = 3$이다. 리틀의 법칙의 (2)에 의해 $L$의 긴 시간의 평균은 $\lambda W = \frac32$이다.

직접 확인하자. $6$시간의 한 주기에서 $L$의 값은 $[0, 1)$에서 $1$, $[1, 2)$에서 $2$, $[2, 3)$에서 $3$, $[3, 4)$에서 $2$, $[4, 5)$에서 $1$, $[5, 6)$에서 $0$이다. 넓이는 $9$이므로 평균은 $\frac96 = \frac32$이다. $\lambda$, $W$와 $L$의 평균은 두 차례에서 모두 같다. 차례를 바꾸면 손님마다 머문 시간의 고르기는 달라지지만 평균은 달라지지 않는다.
:::

---
title: 버크 정리
title_en: Burke's Theorem
aliases: [버크의 정리, 출력 정리, 직렬 대기행렬, Burke's theorem, output theorem, departure process, tandem queue]
kind: theorem
field: probability
msc: ["60K25", "60J27"]
level: undergrad
summary: "정상분포에서 출발한 M/M/1 대기행렬에서 일을 마치고 떠나는 손님의 수가 도착과 같은 비율의 포아송 과정이고, 어느 시각의 줄의 길이는 그때까지의 떠난 기록과 독립임을 증명한다. 창구 둘을 이어 놓은 대기행렬의 정상분포가 두 기하분포의 곱임을 보인다."
requires: [m-m-1-queue, stationary-distribution-in-continuous-time, holding-times-and-jump-chain, continuous-time-markov-chain, kolmogorov-equations, uniformized-transition-semigroup, poisson-process, poisson-distribution, sum-of-nonnegative-terms-over-a-set, exponential-function, derivative-rules]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "7.2절, Théorème 7.2.5 (pp.101–102)"
    checked: original
    note: "정리를 M/M/s 전체에 대해 정리의 이름 없이 적는다. 창구가 하나일 때 다음 손님이 떠날 때까지의 시간의 밀도를 계산하고, 일반의 경우는 정상분포에서 출발한 과정을 시간을 거꾸로 보아도 분포가 같다는 말로 설명한다. 이 항목은 창구가 하나인 경우만 다루고, 줄의 길이와 떠난 수를 함께 적은 연쇄의 앞쪽 방정식을 푼다. 출처는 이어진 둘째 줄로 가는 손님의 분포를 알려 준다는 점을 정리의 쓸모로 든다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
M/M/1 대기행렬과 이용률은 [[m-m-1-queue|M/M/1 대기행렬]], 연속시간 마르코프 연쇄와 뛰는 시각 $J_n$은 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]], 비율행렬은 [[uniformized-transition-semigroup|비율행렬과 전이 반군]], 비율행렬의 정상분포와 되돌아옴의 종류는 [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]], 포아송 과정은 [[poisson-process|포아송 과정]], $\psi_a(k)$는 [[poisson-distribution|포아송분포]]의 것이다. $k < 0$이면 $\psi_a(k) = 0$으로 둔다. $\lambda$, $\mu$는 양의 실수이고, $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이며 $0 \in \mathcal{T}$이다.

**떠난 손님까지 세는 연쇄.** $\widetilde{S} = \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 위의 비율행렬 $\widetilde{q}$를
$$
\begin{gathered}
\widetilde{q}\bigl((n, k), (n+1, k)\bigr) = \lambda \ (n \ge 0), \\
\widetilde{q}\bigl((n, k), (n-1, k+1)\bigr) = \mu \ (n \ge 1)
\end{gathered}
$$
이고 서로 다른 두 상태 사이의 나머지 비율은 $0$인 것으로 정한다. $\nu$가 $\mathbb{Z}_{\ge 0}$ 위의 분포일 때 $(n, 0)$에서 값이 $\nu(n)$이고 $k \ge 1$이면 $(n, k)$에서 값이 $0$인 분포를 처음 분포로 하고 비율행렬이 $\widetilde{q}$인 연속시간 마르코프 연쇄의 확률을 $\widetilde{P}_\nu$라 하고, 시각 $t$의 좌표를 $(X_t, K_t)$로 쓴다. $X_t$는 시각 $t$의 손님의 수이고, $K_t$는 시각 $t$까지 일을 마치고 **떠난 손님의 수**이다.

다음이 성립한다.

1. (줄의 길이)
   - (i) $\widetilde{P}_\nu$에 대하여 $(X_t)_{t \in \mathcal{T}}$는 처음 분포가 $\nu$이고 도착 비율이 $\lambda$, 서비스 비율이 $\mu$인 M/M/1 대기행렬이다.
   - (ii) $\mathcal{T}$가 이진 시각을 모두 원소로 가지면, 거의 확실히 연쇄가 뛸 때마다 $(X_t, K_t)$의 변화는 $(1, 0)$이거나 $(-1, 1)$이다. 곧 $K_t$는 줄이 하나 줄 때에만, 그때마다 하나씩 는다.
2. (버크 정리) $r = \dfrac{\lambda}{\mu} < 1$이고 $\nu = \pi$, $\pi(n) = (1 - r)\,r^n$이라 하자.
   - (i) $(K_t)_{t \in \mathcal{T}}$는 비율이 $\lambda$인 포아송 과정이다.
   - (ii) $t \in \mathcal{T}$이고 $F$가 $t$ 이하인 시각으로 된 $\mathcal{T}$의 유한 부분집합이면, 모든 $w : F \to \mathbb{Z}_{\ge 0}$과 $n \ge 0$에서
     $$
     \begin{aligned}
     &\widetilde{P}_\pi\bigl(K_s = w(s)\ (s \in F), \\
     &\qquad X_t = n\bigr) \\
     &= \widetilde{P}_\pi\bigl(K_s = w(s)\ (s \in F)\bigr) \\
     &\qquad \cdot \pi(n)
     \end{aligned}
     $$
     이다. 곧 시각 $t$의 줄의 길이는 $t$까지 떠난 기록과 독립이다.
3. (이어 놓은 두 창구) $\mu_1$, $\mu_2$가 $\lambda$보다 큰 실수이고 $r_1 = \dfrac{\lambda}{\mu_1}$, $r_2 = \dfrac{\lambda}{\mu_2}$라 하자. 손님이 첫째 창구에 비율 $\lambda$로 오고, 첫째 창구에서 비율 $\mu_1$로 일을 마치면 둘째 창구의 줄 뒤에 서며, 둘째 창구에서 비율 $\mu_2$로 일을 마치면 떠난다. 곧 $\widetilde{S}$ 위에서
   $$
   \begin{gathered}
   q\bigl((n, m), (n+1, m)\bigr) = \lambda \\
   (n \ge 0), \\
   q\bigl((n, m), (n-1, m+1)\bigr) = \mu_1 \\
   (n \ge 1), \\
   q\bigl((n, m), (n, m-1)\bigr) = \mu_2 \\
   (m \ge 1)
   \end{gathered}
   $$
   이고 서로 다른 두 상태 사이의 나머지 비율은 $0$이라 하자. 이 $q$는 기약이고 양으로 되돌아오며, 하나뿐인 정상분포는
   $$
   \pi(n, m) = (1 - r_1)\,r_1^n\,(1 - r_2)\,r_2^m
   $$
   이다.
:::

:::english
The M/M/1 queue and the utilization are as in the entry on the M/M/1 queue; continuous-time Markov chains and the jump times $J_n$ are as in the entry on continuous-time Markov chains and their paths, rate matrices as in the entry on rate matrices and transition semigroups, stationary distributions and types of recurrence of a rate matrix as in the entry on stationary distributions and convergence in continuous time, Poisson processes as in the entry on the Poisson process, and $\psi_a(k)$ as in the entry on the Poisson distribution. We put $\psi_a(k) = 0$ for $k < 0$. $\lambda$ and $\mu$ are positive real numbers, and $\mathcal{T}$ is a countable set of nonnegative real numbers with $0 \in \mathcal{T}$.

**The chain that also counts departures.** Define a rate matrix $\widetilde{q}$ on $\widetilde{S} = \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ by
$$
\begin{gathered}
\widetilde{q}\bigl((n, k), (n+1, k)\bigr) = \lambda \ (n \ge 0), \\
\widetilde{q}\bigl((n, k), (n-1, k+1)\bigr) = \mu \ (n \ge 1),
\end{gathered}
$$
the other rates between two different states being $0$. For a distribution $\nu$ on $\mathbb{Z}_{\ge 0}$, let $\widetilde{P}_\nu$ be the probability of the continuous-time Markov chain with rate matrix $\widetilde{q}$ whose initial distribution has the value $\nu(n)$ at $(n, 0)$ and the value $0$ at $(n, k)$ for $k \ge 1$, and write $(X_t, K_t)$ for the coordinate at time $t$. $X_t$ is the number of customers at time $t$, and $K_t$ is the **number of customers who have departed**, after being served, up to time $t$.

The following hold.

1. (The length of the line)
   - (i) With respect to $\widetilde{P}_\nu$, $(X_t)_{t \in \mathcal{T}}$ is an M/M/1 queue with initial distribution $\nu$, arrival rate $\lambda$ and service rate $\mu$.
   - (ii) If $\mathcal{T}$ contains all dyadic times, then almost surely, whenever the chain jumps, the change of $(X_t, K_t)$ is $(1, 0)$ or $(-1, 1)$. That is, $K_t$ increases only when the line decreases by one, and then each time by one.
2. (Burke's theorem) Let $r = \dfrac{\lambda}{\mu} < 1$ and $\nu = \pi$, where $\pi(n) = (1 - r)\,r^n$.
   - (i) $(K_t)_{t \in \mathcal{T}}$ is a Poisson process with rate $\lambda$.
   - (ii) If $t \in \mathcal{T}$ and $F$ is a finite subset of $\mathcal{T}$ consisting of times at most $t$, then for all $w : F \to \mathbb{Z}_{\ge 0}$ and $n \ge 0$
     $$
     \begin{aligned}
     &\widetilde{P}_\pi\bigl(K_s = w(s)\ (s \in F), \\
     &\qquad X_t = n\bigr) \\
     &= \widetilde{P}_\pi\bigl(K_s = w(s)\ (s \in F)\bigr)\,\pi(n).
     \end{aligned}
     $$
     That is, the length of the line at time $t$ is independent of the record of departures up to $t$.
3. (Two servers in series) Let $\mu_1$ and $\mu_2$ be real numbers greater than $\lambda$, and let $r_1 = \dfrac{\lambda}{\mu_1}$, $r_2 = \dfrac{\lambda}{\mu_2}$. Customers arrive at the first server at rate $\lambda$; when served there, at rate $\mu_1$, they join the end of the line at the second server; when served there, at rate $\mu_2$, they leave. That is, on $\widetilde{S}$ let
   $$
   \begin{gathered}
   q\bigl((n, m), (n+1, m)\bigr) = \lambda \\
   (n \ge 0), \\
   q\bigl((n, m), (n-1, m+1)\bigr) = \mu_1 \\
   (n \ge 1), \\
   q\bigl((n, m), (n, m-1)\bigr) = \mu_2 \\
   (m \ge 1),
   \end{gathered}
   $$
   the other rates between two different states being $0$. This $q$ is irreducible and positive recurrent, and its only stationary distribution is
   $$
   \pi(n, m) = (1 - r_1)\,r_1^n\,(1 - r_2)\,r_2^m.
   $$
:::

## 직관

가게 안을 볼 수 없고 나오는 문만 지켜본다고 합시다. 창구가 바쁠 때 손님은 비율 $\mu$로 나오고, 비어 있을 때에는 나오지 않습니다. 그러니 나오는 손님은 한꺼번에 몰리다가 뚝 끊기는 모습일 것 같습니다. 버크 정리는 그렇지 않다고 말합니다. 줄이 정상분포를 이루고 있으면 나오는 손님은 들어오는 손님과 똑같은 포아송 과정이고, 문만 지켜보아서는 안에 창구가 있는지조차 알 수 없습니다.

영상을 거꾸로 돌려 보면 까닭을 짐작할 수 있습니다. 줄의 길이는 상세 균형을 이루므로, 정상분포에서 출발한 영상은 거꾸로 돌려도 분포가 같은 영상입니다. 거꾸로 돌린 영상에서 줄이 하나 느는 순간은 원래 영상에서 손님이 떠나는 순간입니다. 줄이 느는 순간들은 원래 포아송 과정이었으므로 떠나는 순간들도 그렇습니다. 증명은 이 생각을 그대로 옮기지 않고, 같은 결과를 방정식 하나를 풀어 얻습니다.

(2)의 (ii)는 더 뜻밖입니다. 방금 손님이 많이 나왔다면 줄이 길었을 것 같지만, 지금까지 나온 기록을 모두 알아도 지금의 줄의 길이에 대해서는 아무것도 새로 알 수 없습니다. 거꾸로 돌린 영상에서는 이것이 당연합니다. 앞으로 도착할 손님은 지금의 줄의 길이와 상관이 없기 때문입니다.

창구를 이어 놓으면 이 정리의 쓸모가 드러납니다. 첫째 창구에서 나온 손님이 둘째 창구로 가면, 둘째 창구가 보는 것은 비율 $\lambda$의 포아송 도착입니다. 그래서 둘째 줄의 길이도 저 혼자 있을 때와 같은 기하분포이고, 같은 시각의 두 줄의 길이는 서로 독립입니다.

## 증명

:::idea
줄의 길이와 떠난 수를 함께 적은 연쇄의 시각 $t$의 분포가 $\pi(n)\,\psi_{\lambda t}(k)$라고 짐작하고, 앞쪽 방정식의 하나뿐인 해임을 확인한다. 그 뒤에는 시각을 하나씩 늘려 간다.
:::

:::hint
$\mu\,\pi(n+1) = \lambda\,\pi(n)$을 쓰면 $\pi(n)\,\psi_{\lambda t}(k)$에 대한 앞쪽 방정식의 오른쪽이 간단해진다.
:::

:::proof
$\widetilde{q}$에서 상태를 떠나는 비율은 $\lambda + \mu$ 이하이므로 $\widetilde{q}$는 비율행렬이고 $c = \lambda + \mu$는 균등화 상수이다. $\widetilde{\Pi}_t$를 $\widetilde{q}$의 전이 반군이라 하자.

**(1)** (i) M/M/1 대기행렬의 비율행렬을 $q$, 전이 반군을 $\Pi_t$라 하면 $c$는 $q$의 균등화 상수이기도 하다. $c$로 균등화한 두 전이함수를 $\widetilde{R}$, $R$라 하자. $(n, k)$에서 첫째 성분이 $n'$인 상태로 가는 비율의 합은 $k$가 무엇이든 $q(n, n')$이므로 $\sum_{k'} \widetilde{R}((n, k), (n', k')) = R(n, n')$이다. $m$에 대한 귀납법으로
$$
\begin{aligned}
&\sum_{k'} \widetilde{R}_{m+1}\bigl((n, k), (n', k')\bigr) \\
&= \sum_{a, b} \widetilde{R}_m\bigl((n, k), (a, b)\bigr)\,R(a, n') \\
&= \sum_{a} R_m(n, a)\,R(a, n') \\
&= R_{m+1}(n, n')
\end{aligned}
$$
이고, $\psi_{ct}(m)$을 곱해 더하면 $\sum_{k'} \widetilde{\Pi}_t((n, k), (n', k')) = \Pi_t(n, n')$이다. 합의 차례는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)로 바꾼다. $0 = t_0 < \dots < t_l$과 $u$가 주어지면 $\{X_{t_i} = u(t_i)\ (0 \le i \le l)\}$의 확률은 둘째 성분의 값 $(k_0, \dots, k_l)$에 걸친 합이고, $k_l$부터 차례로 더하면 $\nu(u(t_0)) \prod_{i=1}^{l} \Pi_{t_i - t_{i-1}}(u(t_{i-1}), u(t_i))$이다. $\{X_t = a\}$들은 시각 하나로 정해지는 집합이므로 급수 표현의 족은 저절로 있다.

(ii) $\widetilde{q}$의 뜀의 전이함수의 값은 옮기는 비율이 $0$인 서로 다른 두 상태 사이에서 $0$이다. [[holding-times-and-jump-chain|머무는 시간과 뜀의 연쇄]]의 (3)에 의해 $n \ge 0$과, 서로 다르고 $\widetilde{q}(a, b) = 0$인 $a$, $b$마다 $\{Z_n = a,\ Z_{n+1} = b\}$의 확률은 $0$이고, 이런 $(n, a, b)$는 가산 개이며 이 사건들의 급수 표현의 족은 $\{Z_n = a\}$들의 족에서 정해진다. 따라서 거의 확실히 $J_{n+1} < \infty$인 모든 $n$에서 $\widetilde{q}(Z_n, Z_{n+1}) > 0$이다.

**(2)** 정수 $a \ge 0$을 정하고 $t \ge 0$, $(n, k) \in \widetilde{S}$에 대하여 $v_t(n, k) = \pi(n)\,\psi_{\lambda t}(k - a)$라 하자. $\pi(n)$의 합과 $\psi_{\lambda t}$의 합이 $1$이므로 $v_t$는 분포이다. $j \ge 0$에서 $\psi_{\lambda t}(j) = \exp(-\lambda t)\frac{(\lambda t)^j}{j!}$은 $t$의 미분가능한 함수이고 그 미분계수는 $\lambda\psi_{\lambda t}(j-1) - \lambda\psi_{\lambda t}(j)$이다([[exponential-function|지수함수]]의 (3), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)). $j < 0$이면 양쪽이 $0$이다. $j = k - a$, $\psi = \psi_{\lambda t}$로 쓰면 $\frac{d}{dt}v_t(n, k) = \lambda\pi(n)(\psi(j-1) - \psi(j))$이다. 한편 $n \ge 1$이면 $\lambda\pi(n-1) = \mu\pi(n)$이고 모든 $n$에서 $\mu\pi(n+1) = \lambda\pi(n)$이므로, $n \ge 1$일 때
$$
\begin{aligned}
&\sum_{b \in \widetilde{S}} v_t(b)\,\widetilde{q}(b, (n, k)) \\
&= \lambda\pi(n-1)\psi(j) + \mu\pi(n+1)\psi(j-1) \\
&\quad - (\lambda + \mu)\pi(n)\psi(j) \\
&= \lambda\pi(n)\bigl(\psi(j-1) - \psi(j)\bigr)
\end{aligned}
$$
이다. $k = 0$이면 둘째 항에 해당하는 상태가 없지만 $j - 1 < 0$이어서 그 항은 $0$이다. $n = 0$이면 첫째 항이 없고 떠나는 비율이 $\lambda$이므로 $\mu\pi(1)\psi(j-1) - \lambda\pi(0)\psi(j)$이고, 역시 $\lambda\pi(0)(\psi(j-1) - \psi(j))$이다. 따라서 [[kolmogorov-equations|콜모고로프 방정식]]의 (3)에 의해 $v_t = v_0\widetilde{\Pi}_t$이다. $v_0(n, k)$는 $k = a$이면 $\pi(n)$, 아니면 $0$이므로, 모든 $t \ge 0$과 $n$, $k$, $a \ge 0$에서
$$
\begin{aligned}
&\sum_{n'=0}^{\infty} \pi(n')\,\widetilde{\Pi}_t\bigl((n', a), (n, k)\bigr) \\
&\quad = \pi(n)\,\psi_{\lambda t}(k - a)
\end{aligned} \quad (*)
$$
이다.

$0 = t_0 < t_1 < \dots < t_l$이 $\mathcal{T}$의 원소이고 $k_0 = 0$, $k_1, \dots, k_l \ge 0$이라 하자. $l$에 대한 귀납법으로
$$
\begin{aligned}
&\widetilde{P}_\pi(K_{t_i} = k_i\ (0 \le i \le l),\ X_{t_l} = n) \\
&\quad = \pi(n) \prod_{i=1}^{l} \psi_{\lambda(t_i - t_{i-1})}(k_i - k_{i-1})
\end{aligned} \quad (**)
$$
임을 보이자. $l = 0$이면 처음 분포의 정의이다. $l$에서 성립하면, $l + 1$에서의 왼쪽은 $X_{t_l} = n'$의 값으로 나누어 연쇄의 확률의 정의의 곱을 쓰면
$$
\begin{aligned}
&\sum_{n'} \widetilde{P}_\pi(K_{t_i} = k_i\ (i \le l),\ X_{t_l} = n') \\
&\quad \cdot \widetilde{\Pi}_{t_{l+1} - t_l}\bigl((n', k_l), (n, k_{l+1})\bigr)
\end{aligned}
$$
이고, 귀납법의 가정과 $(*)$에 의해 $l + 1$에서의 오른쪽이다. $k_0 \ne 0$이면 왼쪽의 확률은 $0$이다.

$(**)$를 $n$에 대해 더하면 $K$에 관한 확률이 [[poisson-process|포아송 과정]]의 정의의 것이므로 (i)이다. $k_{i-1} > k_i$인 $i$가 있으면 $(**)$의 오른쪽도 $0$이다. 또 $(**)$는 $\{t_0, \dots, t_l\}$에서 $K$의 값이 정해지는 사건과 $\{X_{t_l} = n\}$에 대한 (ii)의 등식이다. 일반의 $F$에서는 $F \cup \{0, t\}$로 넓히고 더한 시각에서의 $K$의 값에 대해 더한다.

**(3)** 떠나는 비율은 $\lambda + \mu_1 + \mu_2$ 이하이다. $(n, m)$에서 손님의 일을 모두 마치면 $(0, 0)$에 이르고, $(0, 0)$에서 $n + m$명이 온 뒤 $m$명이 첫째 창구의 일을 마치면 $(n, m)$에 이르므로 $q$는 기약이다. $\pi$의 값은 양수이고 합은 $1$이다. $e_n$을 $n \ge 1$이면 $1$, $n = 0$이면 $0$이라 하면, $(n, m)$으로 들어오는 양을 $\pi(n, m)$으로 나눈 값은
$$
\begin{aligned}
&\frac{\lambda}{r_1}\,e_n + \frac{\mu_1r_1}{r_2}\,e_m + \mu_2r_2 \\
&\quad = \mu_1e_n + \mu_2e_m + \lambda
\end{aligned}
$$
이다. 세 항은 차례로 $(n-1, m)$, $(n+1, m-1)$, $(n, m+1)$에서 오는 양이다. 오른쪽은 $(n, m)$을 떠나는 비율이므로 균형 방정식이 성립한다. [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 (4)의 (ii)에 의해 정상분포는 $\pi$뿐이고 $q$는 양으로 되돌아온다.
:::

## 예시와 반례

:::example[표를 사고 짐을 부치기]
공항에서 승객이 한 시간에 평균 $12$명 와서, 평균 $4$분이 걸리는 창구에서 표를 받고 이어서 평균 $3$분이 걸리는 창구에서 짐을 부친다고 합시다. $\lambda = 12$, $\mu_1 = 15$, $\mu_2 = 20$이므로 $r_1 = \tfrac{4}{5}$, $r_2 = \tfrac{3}{5}$입니다. 정상분포에서 첫째 줄의 길이의 평균은 $4$, 둘째 줄의 길이의 평균은 $\tfrac{3}{2}$입니다. 두 줄이 모두 비어 있을 확률은 $\tfrac{1}{5} \cdot \tfrac{2}{5} = \tfrac{2}{25}$입니다.
:::

:::counterexample[빈 가게에서 시작하면 포아송 과정이 아니다]
$\lambda = 1$, $\mu = 2$이고 처음에 손님이 없다고 합시다. 첫 손님이 떠나려면 손님이 오기를 기다리고 또 일이 끝나기를 기다려야 합니다. 비율 $1$과 $2$의 독립인 지수분포의 합이 $t$보다 클 확률은 $2e^{-t} - e^{-2t}$이므로, $t = 1$까지 아무도 떠나지 않을 확률은 약 $0.600$입니다. 비율 $1$의 포아송 과정이면 $e^{-1} \approx 0.368$입니다. 정리의 처음 분포를 빼면 결론이 거짓입니다.
:::

:::counterexample[앞으로 떠날 손님과는 독립이 아니다]
(2)의 (ii)는 지금까지의 기록에 관한 말입니다. 지금 줄이 비어 있으면 곧바로 떠날 손님이 없으므로 앞으로 떠나는 수는 지금의 줄의 길이에 달려 있습니다. $\lambda = 1$, $\mu = 2$에서 $X_t = 0$이라는 조건을 붙이면 다음 한 단위의 시간에 아무도 떠나지 않을 확률은 위와 같이 약 $0.600$이지만, 조건이 없으면 $e^{-1}$입니다.
:::

:::remark[두 줄의 길이가 언제나 독립인 것은 아니다]
(3)이 말하는 독립은 정상분포에서 같은 시각의 두 줄의 길이에 관한 것입니다. 서로 다른 시각의 두 줄의 길이는 독립이 아닐 수 있습니다. 첫째 줄이 길면 얼마 뒤에 둘째 창구로 손님이 이어서 오기 때문입니다.
:::

## 확인 질문

:::check[창구가 더 빨라지면 떠나는 과정은 어떻게 달라지는가?]
달라지지 않습니다. $\mu$가 $\lambda$보다 크기만 하면 정상분포에서 떠나는 과정은 비율 $\lambda$의 포아송 과정이고, 이 말에는 $\mu$가 나타나지 않습니다. 들어온 만큼 나가야 하기 때문입니다.
:::

:::check[(3)의 정상분포에서 두 창구의 차례를 바꾸어도 두 줄의 길이의 합의 평균은 같은가?]
같습니다. 두 줄의 길이의 평균은 $\tfrac{r_1}{1 - r_1}$과 $\tfrac{r_2}{1 - r_2}$이고, 차례를 바꾸면 두 값이 서로 바뀔 뿐입니다.
:::

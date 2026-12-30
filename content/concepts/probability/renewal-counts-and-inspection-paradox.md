---
title: 갱신 횟수와 검사 역설
title_en: Renewal Counts, Rewards and the Inspection Paradox
aliases: [갱신 과정, 갱신 횟수, 갱신–보상 정리, 검사 역설, 기다림의 역설, 버스 역설, 크기에 비례한 뽑기, 남은 시간, renewal process, renewal reward theorem, elementary renewal theorem, inspection paradox, bus paradox, waiting time paradox, size-biased sampling, residual life]
kind: theorem
field: probability
msc: ["60K05"]
level: undergrad
summary: "간격을 독립으로 이어 붙이면 긴 시간 동안의 이음매의 수는 시간을 간격의 평균으로 나눈 것과 같은 빠르기로 늘고, 간격마다 받는 보상의 시간당 평균은 보상의 평균을 간격의 평균으로 나눈 것이다. 정해진 시각을 품은 간격은 긴 간격일수록 잘 걸리므로 보통의 간격보다 평균이 길다."
requires: [integer-renewal-theorem, independent-coordinates-and-transfer, almost-sure-limits-and-expectations, events-with-determined-probability, expectation-on-a-path-space, path-space-over-countable-times, discrete-probability-space, expectation, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, limit-of-sum-and-product, squeeze-lemma]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "7.3절, Théorème 7.3.2 (p.103); 5.3절의 5번 (pp.80–81); 5.4절, Exercice 5.6 (p.82)"
    checked: original
    note: "출처는 간격의 평균이 1/µ 인 갱신 과정에서 세는 함수 N_t 에 대해 거의 확실히 N_t/t → µ 이고 E(N_t)/t → µ 라는 것을 적고 큰 수의 강법칙에서 나온다고만 말한다. (1)은 간격이 자연수인 경우를 평균이 무한할 때까지 넣어 증명한 것이다. 출처의 µ 는 이 항목의 1/μ 이다. 5.3절의 5번은 수명이 우연인 기계를 갈아 끼우는 시각을 갱신 과정의 예로 들며, 예시 '부품을 언제 갈까'와 소재가 같다. Exercice 5.6 (Le paradoxe de l'autobus)은 버스가 포아송 과정으로 올 때 다음 버스를 기다리는 시간의 평균을 버스 사이의 평균과 견주게 하는 문제이고, 예시 '기억이 없는 버스'와 같은 현상이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.2절 Continuous Conditional Probability, bus paradox (p.164)"
    checked: original
    note: "출처는 버스가 평균 30분마다 올 때 아무 때나 가면 15분을 기다릴 것 같지만 간격이 지수분포이면 평균 30분을 기다린다는 것을 bus paradox 라 하고, 기억이 없다는 성질로 설명한다. '기억이 없는 버스'가 자연수 시각에서의 같은 현상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간과 좌표는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 좌표가 독립인 확률은 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1), 경로 공간 위의 기댓값 $\mathbb{E}$는 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]], 이산 확률공간 $(U, \rho)$ 위의 기댓값 $\mathbb{E}_\rho$는 [[expectation|기댓값]], 갱신 방정식의 $u_n$과 $\overline{F}(a) = \sum_{k > a} f(k)$는 [[integer-renewal-theorem|간격이 자연수인 갱신 정리]]의 것이다. $\frac{1}{\infty} = 0$으로 읽는다.

**갱신 과정.** $U$는 공집합이 아닌 가산집합, $(U, \rho)$는 이산 확률공간, $L : U \to \mathbb{N}$은 함수이다. $P$는 시각의 집합이 $\mathbb{N}$, 상태의 집합이 $U$인 경로 공간 위의, 좌표 $X_1, X_2, \dots$이 서로 독립이고 저마다 분포가 $\rho$인 확률이다. $\xi_i = L(X_i)$를 $i$번째 **간격**, $R_0 = 0$, $R_k = \xi_1 + \cdots + \xi_k$를 $k$번째 **이음매**라 한다. 간격만 볼 때에는 $U = \mathbb{N}$, $L(k) = k$로 두면 된다. $k \in \mathbb{N}$에 대하여
$$
\begin{gathered}
f(k) = \sum_{x \in U,\ L(x) = k} \rho(x), \\
\mu = \sum_{k=1}^{\infty} k\,f(k) \in [1, \infty]
\end{gathered}
$$
로 쓴다. $f$는 간격의 분포이고 $\mu$는 간격의 평균이다. $u_n$은 이 $f$로 정한다. $n \ge 0$에 대하여
$$
K_n = \max\{k \ge 0 : R_k \le n\}
$$
을 시각 $n$까지의 **갱신 횟수**(renewal count)라 한다. $R_k \ge k$이므로 이 최댓값이 있고 $K_n \le n$이다.

다음이 성립한다.

1. (갱신 횟수) $k, n \ge 0$이면 $\{K_n \ge k\} = \{R_k \le n\}$이고 $\mathbb{E}(K_n) = \sum_{m=1}^{n} u_m$이다. 거의 확실히
   $$
   \lim_{n \to \infty} \frac{K_n}{n} = \frac{1}{\mu}
   $$
   이고, $\lim_{n \to \infty} \frac{1}{n}\,\mathbb{E}(K_n) = \frac{1}{\mu}$이다.
2. (갱신–보상) $c : U \to \mathbb{R}$의 기댓값 $\mathbb{E}_\rho(c)$가 있으면 거의 확실히
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{K_n} c(X_i) \\
   &\ = \lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{K_n + 1} c(X_i) = \frac{\mathbb{E}_\rho(c)}{\mu}
   \end{aligned}
   $$
   이다. $\mu = \infty$이면 오른쪽은 $0$이다.
3. (시각 $n$을 품은 간격) $A_n = n - R_{K_n}$을 시각 $n$의 **나이**, $B_n = R_{K_n + 1} - n$을 **남은 시간**이라 하자. $A_n + B_n = \xi_{K_n + 1}$은 $R_{K_n} \le n < R_{K_n + 1}$인 간격의 길이이다.
   - (i) $0 \le a \le n$이고 $b \ge 1$이면
     $$
     \begin{aligned}
     &P(A_n = a,\ B_n = b) \\
     &\quad = u_{n-a}\,f(a + b)
     \end{aligned}
     $$
     이다. 따라서 $l \in \mathbb{N}$에 대하여
     $$
     \begin{aligned}
     &P(\xi_{K_n + 1} = l) \\
     &\ = f(l) \sum_{a=0}^{\min\{n,\, l-1\}} u_{n-a}
     \end{aligned}
     $$
     이다.
   - (ii) $f(k) > 0$인 모든 $k$를 나누는 자연수가 $1$뿐이라 하자. $a \ge 0$, $b, l \in \mathbb{N}$에 대하여 $n$이 커질 때
     $$
     \begin{aligned}
     P(A_n = a) &\to \frac{\overline{F}(a)}{\mu}, \\
     P(B_n = b) &\to \frac{\overline{F}(b - 1)}{\mu}, \\
     P(\xi_{K_n + 1} = l) &\to \frac{l\,f(l)}{\mu}
     \end{aligned}
     $$
     이다.
4. (검사 역설) $\mu < \infty$라 하고 $g(l) = \dfrac{l\,f(l)}{\mu}$, $\mu_2 = \sum_{l=1}^{\infty} l^2 f(l) \in [1, \infty]$라 하자.
   - (i) $(\mathbb{N}, g)$는 이산 확률공간이고 그 평균은 $\sum_{l=1}^{\infty} l\,g(l) = \dfrac{\mu_2}{\mu} \ge \mu$이다. 등호는 정확히 $f(l) = 1$인 $l$이 있을 때, 곧 간격의 길이가 하나로 정해져 있을 때 성립한다.
   - (ii) $0$ 이상인 모든 정수 $t$에서 $\sum_{l > t} g(l) \ge \sum_{l > t} f(l)$이다.
   - (iii) 남은 시간의 극한 분포의 평균은 $\sum_{b=1}^{\infty} b\,\dfrac{\overline{F}(b - 1)}{\mu} = \dfrac{\mu_2}{2\mu} + \dfrac{1}{2}$이다.
:::

:::english
Path spaces and coordinates are as in the entry on path spaces over countable times, the probability with independent coordinates as in (1) of the entry on independent coordinates and transfer, the expectation $\mathbb{E}$ on a path space as in the entry of that name, almost surely as in the entry on events with determined probability, the expectation $\mathbb{E}_\rho$ on a discrete probability space $(U, \rho)$ as in the entry on expectation, and the $u_n$ of the renewal equation and $\overline{F}(a) = \sum_{k > a} f(k)$ as in the entry on the renewal theorem for integer-valued intervals. We read $\frac{1}{\infty} = 0$.

**Renewal processes.** $U$ is a nonempty countable set, $(U, \rho)$ is a discrete probability space and $L : U \to \mathbb{N}$ is a function. $P$ is the probability on the path space with time set $\mathbb{N}$ and state set $U$ under which the coordinates $X_1, X_2, \dots$ are independent, each with distribution $\rho$. We call $\xi_i = L(X_i)$ the $i$th **interval** and, with $R_0 = 0$, $R_k = \xi_1 + \cdots + \xi_k$ the $k$th **joint**. If only the intervals matter, take $U = \mathbb{N}$ and $L(k) = k$. For $k \in \mathbb{N}$ write
$$
\begin{gathered}
f(k) = \sum_{x \in U,\ L(x) = k} \rho(x), \\
\mu = \sum_{k=1}^{\infty} k\,f(k) \in [1, \infty] .
\end{gathered}
$$
Here $f$ is the distribution of an interval and $\mu$ is the mean interval. The $u_n$ are defined by this $f$. For $n \ge 0$ the number
$$
K_n = \max\{k \ge 0 : R_k \le n\}
$$
is called the **renewal count** up to time $n$. Since $R_k \ge k$, this maximum exists and $K_n \le n$.

The following hold.

1. (Renewal counts) For $k, n \ge 0$ we have $\{K_n \ge k\} = \{R_k \le n\}$ and $\mathbb{E}(K_n) = \sum_{m=1}^{n} u_m$. Almost surely
   $$
   \lim_{n \to \infty} \frac{K_n}{n} = \frac{1}{\mu} ,
   $$
   and $\lim_{n \to \infty} \frac{1}{n}\,\mathbb{E}(K_n) = \frac{1}{\mu}$.
2. (Renewal and reward) If $c : U \to \mathbb{R}$ has an expectation $\mathbb{E}_\rho(c)$, then almost surely
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{K_n} c(X_i) \\
   &\ = \lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{K_n + 1} c(X_i) = \frac{\mathbb{E}_\rho(c)}{\mu} .
   \end{aligned}
   $$
   If $\mu = \infty$, the right-hand side is $0$.
3. (The interval containing time $n$) Call $A_n = n - R_{K_n}$ the **age** at time $n$ and $B_n = R_{K_n + 1} - n$ the **residual time**. Then $A_n + B_n = \xi_{K_n + 1}$ is the length of the interval with $R_{K_n} \le n < R_{K_n + 1}$.
   - (i) If $0 \le a \le n$ and $b \ge 1$, then
     $$
     \begin{aligned}
     &P(A_n = a,\ B_n = b) \\
     &\quad = u_{n-a}\,f(a + b) .
     \end{aligned}
     $$
     Hence for $l \in \mathbb{N}$
     $$
     \begin{aligned}
     &P(\xi_{K_n + 1} = l) \\
     &\ = f(l) \sum_{a=0}^{\min\{n,\, l-1\}} u_{n-a} .
     \end{aligned}
     $$
   - (ii) Suppose that $1$ is the only natural number dividing every $k$ with $f(k) > 0$. For $a \ge 0$ and $b, l \in \mathbb{N}$, as $n$ grows,
     $$
     \begin{aligned}
     P(A_n = a) &\to \frac{\overline{F}(a)}{\mu}, \\
     P(B_n = b) &\to \frac{\overline{F}(b - 1)}{\mu}, \\
     P(\xi_{K_n + 1} = l) &\to \frac{l\,f(l)}{\mu} .
     \end{aligned}
     $$
4. (The inspection paradox) Let $\mu < \infty$, $g(l) = \dfrac{l\,f(l)}{\mu}$ and $\mu_2 = \sum_{l=1}^{\infty} l^2 f(l) \in [1, \infty]$.
   - (i) $(\mathbb{N}, g)$ is a discrete probability space with mean $\sum_{l=1}^{\infty} l\,g(l) = \dfrac{\mu_2}{\mu} \ge \mu$. Equality holds exactly when $f(l) = 1$ for some $l$, that is, when the length of the intervals is fixed.
   - (ii) $\sum_{l > t} g(l) \ge \sum_{l > t} f(l)$ for all integers $t \ge 0$.
   - (iii) The mean of the limiting distribution of the residual time is $\sum_{b=1}^{\infty} b\,\dfrac{\overline{F}(b - 1)}{\mu} = \dfrac{\mu_2}{2\mu} + \dfrac{1}{2}$.
:::

## 직관

버스가 $1$분 간격으로 열 대 지나가고 그다음 $50$분 동안 오지 않기를 되풀이한다고 합시다. 간격은 $11$번에 한 번만 $50$분이고 나머지는 $1$분이라, 간격의 평균은 $5$분 남짓입니다. 그런데 아무 때나 정류장에 가면 $60$분 가운데 $50$분은 긴 간격 안이므로, 대개는 $50$분짜리 간격에 걸려듭니다. 버스 회사가 재는 평균 간격과 손님이 겪는 평균 간격이 다릅니다. 이것이 검사 역설입니다. 길이가 $l$인 간격은 시간 축에서 $l$칸을 차지하므로 $l$에 비례하는 만큼 더 잘 걸리고, 그래서 $f(l)$이 $l\,f(l)$로 바뀝니다. $\mu$로 나누는 것은 합을 $1$로 맞추는 일입니다.

(1)과 (2)는 오랜 시간의 평균에 관한 것입니다. $K$번째 이음매의 시각은 대략 $K\mu$이므로 시각 $n$까지 이음매가 대략 $\frac{n}{\mu}$번 생깁니다. 이음매마다 평균 $\mathbb{E}_\rho(c)$를 받으면 시간당 $\frac{\mathbb{E}_\rho(c)}{\mu}$를 받는 셈입니다. 보상과 간격의 길이가 서로 관계가 있어도 됩니다. 택시가 손님 한 명을 태울 때마다 걸린 시간에 따라 요금을 받아도, 시간당 수입은 요금의 평균을 시간의 평균으로 나눈 것입니다.

## 증명

:::idea
(1)과 (2)는 $R_{K_n} \le n < R_{K_n+1}$로 끼우고 큰 수의 강법칙을 쓴다. (3)은 마지막 이음매가 몇 번째인지로 나눈 뒤 갱신 정리를 쓴다. (4)는 $\sum (l - \mu)^2 f(l) \ge 0$이라는 것과 간격을 $t$ 이하와 $t$ 초과로 나누는 셈이다.
:::

:::hint
$R_{K_n} \le n < R_{K_n + 1}$을 $K_n$으로 나누고, $K_n$이 한없이 커진다는 것을 쓴다.
:::

:::hint
$A_n = a$이고 $B_n = b$라는 것은 $R_k = n - a$이고 $\xi_{k+1} = a + b$인 $k$가 있다는 것이다.
:::

:::proof
[[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "독립의 (n)", [[integer-renewal-theorem|간격이 자연수인 갱신 정리]]의 번호를 "갱신의 (n)"으로 인용한다. $R_k$는 $X_1, \dots, X_k$의 함수이고, $K_n$은 $K_n \le n$이므로 $X_1, \dots, X_n$의 함수이다. $\xi_1, \xi_2, \dots$은 서로 독립이고 저마다 분포가 $f$이므로, $P(R_k = m)$은 갱신의 (1)의 것과 같다.

**(1)** $R_k$는 $k$에 따라 커지므로 $K_n \ge k$인 것은 정확히 $R_k \le n$일 때이다. $K_n = \sum_{k=1}^{n} \chi_{\{K_n \ge k\}}$이므로
$$
\begin{aligned}
\mathbb{E}(K_n) &= \sum_{k=1}^{n} P(R_k \le n) \\
&= \sum_{m=1}^{n} \sum_{k=1}^{n} P(R_k = m) \\
&= \sum_{m=1}^{n} u_m
\end{aligned}
$$
이다. 마지막 등호는 갱신의 (1)에서 $m \ge 1$이면 $k = 0$인 항과 $k > m$인 항이 $0$이라는 것이다.

독립의 (4)를 $V = U$, $Y_i = X_i$, $G = L$로 쓰면(사건 $\{X_i = a\}$들은 유한 시각의 사건이므로 급수 표현의 족이 저절로 주어진다), $\mu < \infty$이면 (i)에 의해 거의 확실히 $\frac{R_k}{k}$가 $\mu$로 수렴하고, $\mu = \infty$이면 (ii)에 의해 거의 확실히 한없이 커진다. 이런 경로를 하나 잡자. $R_k$는 모든 $k$에서 유한하므로 $n \ge R_k$이면 $K_n \ge k$이고, 따라서 $K_n$은 한없이 커진다. $n \ge R_1$이면 $K_n \ge 1$이고
$$
\frac{R_{K_n}}{K_n} \le \frac{n}{K_n} < \frac{R_{K_n+1}}{K_n + 1} \cdot \frac{K_n + 1}{K_n}
$$
이다. $\mu < \infty$이면 양 끝이 모두 $\mu$로 수렴하므로 $\frac{K_n}{n}$은 $\frac{1}{\mu}$로 수렴한다. $\mu = \infty$이면 왼쪽이 한없이 커지므로 $\frac{K_n}{n}$은 $0$으로 수렴한다. $0 \le \frac{K_n}{n} \le 1$이고 $\frac{K_n}{n}$은 유한 시각의 함수이므로, [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (5)의 (ii)에 의해 기댓값도 $\frac{1}{\mu}$로 수렴한다.

**(2)** 독립의 (4)의 (i)을 $G = c$로 쓰면 거의 확실히 $\frac{1}{k} \sum_{i=1}^{k} c(X_i)$가 $\mathbb{E}_\rho(c)$로 수렴한다. 이것과 (1)의 수렴이 함께 성립하는 경로에서 $K_n$은 한없이 커지므로
$$
\begin{aligned}
&\frac{1}{n} \sum_{i=1}^{K_n} c(X_i) \\
&\ = \frac{K_n}{n} \cdot \frac{1}{K_n} \sum_{i=1}^{K_n} c(X_i)
\end{aligned}
$$
는 $\frac{1}{\mu}\,\mathbb{E}_\rho(c)$로 수렴한다. $\frac{K_n + 1}{n}$도 $\frac{1}{\mu}$로 수렴하므로 $K_n + 1$까지의 합에서도 같다.

**(3)** (i) $A_n = a$, $B_n = b$이면 $k = K_n$에 대하여 $R_k = n - a$이고 $\xi_{k+1} = a + b$이다. 거꾸로 어떤 $k \ge 0$에서 $R_k = n - a$, $\xi_{k+1} = a + b$이면 $R_k \le n < R_{k+1}$이므로 $K_n = k$이고 $A_n = a$, $B_n = b$이다. $R_k = n - a$이면 $k \le n - a$이고, 서로 다른 $k$에 대한 사건들은 서로소이다. $R_k$와 $\xi_{k+1}$은 독립이므로
$$
\begin{aligned}
&P(A_n = a, B_n = b) \\
&\ = \sum_{k=0}^{n-a} P(R_k = n - a)\,f(a + b) \\
&\ = u_{n-a}\,f(a + b)
\end{aligned}
$$
이다. $a + b = l$, $0 \le a \le n$, $b \ge 1$인 $(a, b)$에 걸쳐 더하면 뒤의 식이 나온다.

(ii) $n \ge a$이면 $b$에 걸쳐 더해 $P(A_n = a) = u_{n-a}\,\overline{F}(a)$이고, 갱신의 (3)에 의해 $\frac{\overline{F}(a)}{\mu}$로 수렴한다. $n \ge l - 1$이면 $P(\xi_{K_n+1} = l)$은 $f(l)$에 $l$개의 $u_{n-a}$의 합을 곱한 것이므로 $\frac{l\,f(l)}{\mu}$로 수렴한다. $P(B_n = b) = \sum_{a=0}^{n} f(a + b)\,u_{n-a}$이고 $\sum_{a=0}^{\infty} f(a + b) = \overline{F}(b - 1) \le 1$이므로, 갱신의 (4)를 $b(a) = f(a + b)$로(그 항목의 함수 이름 $b$와 여기의 수 $b$는 다르다) 쓰면 $\frac{\overline{F}(b-1)}{\mu}$로 수렴한다.

**(4)** (i) $\sum_{l} g(l) = \frac{1}{\mu} \sum_{l} l\,f(l) = 1$이고 $\sum_{l} l\,g(l) = \frac{\mu_2}{\mu}$이다. $\mu_2 = \infty$이면 부등식이 성립하고 등호는 성립하지 않는다. 이때 $f(l) = 1$인 $l$은 없다(있으면 $\mu_2 = l^2$이다). $\mu_2 < \infty$이면
$$
\begin{aligned}
0 &\le \sum_{l=1}^{\infty} (l - \mu)^2 f(l) \\
&= \mu_2 - 2\mu \cdot \mu + \mu^2 = \mu_2 - \mu^2
\end{aligned}
$$
이므로 $\frac{\mu_2}{\mu} \ge \mu$이다. 등호는 모든 $l$에서 $(l - \mu)^2 f(l) = 0$일 때, 곧 $l \ne \mu$이면 $f(l) = 0$일 때 성립한다. $f$의 값의 합이 $1$이므로 이것은 $f(\mu) = 1$이라는 것이다.

(ii) $\sum_{l > t} l\,f(l) \ge \mu\,\overline{F}(t)$를 보이면 된다. $t \ge \mu$이면 $l > t$인 $l$은 모두 $\mu$보다 크므로 성립한다. $t < \mu$이면
$$
\begin{aligned}
\sum_{l \le t} l\,f(l) &\le t \sum_{l \le t} f(l) \\
&\le \mu\,(1 - \overline{F}(t))
\end{aligned}
$$
이고, $\mu$에서 두 쪽을 빼면 된다.

(iii) [[sum-of-nonnegative-terms-over-a-set|0 이상인 항의 합의 차례를 바꾸면]]
$$
\begin{aligned}
&\sum_{b=1}^{\infty} b\,\overline{F}(b - 1) = \sum_{b=1}^{\infty} \sum_{l \ge b} b\,f(l) \\
&\ = \sum_{l=1}^{\infty} \frac{l(l + 1)}{2}\,f(l) = \frac{\mu_2 + \mu}{2}
\end{aligned}
$$
이고 $\mu$로 나눈다.
:::

## 예시와 반례

:::example[기억이 없는 버스]
$0 < \theta < 1$이고 $f(k) = \theta(1 - \theta)^{k-1}$이면 $\mu = \frac{1}{\theta}$, $\mu_2 = \frac{2 - \theta}{\theta^2}$입니다. 내가 걸린 간격의 평균은 $\frac{\mu_2}{\mu} = \frac{2 - \theta}{\theta} = 2\mu - 1$로 보통 간격의 거의 두 배이고, 남은 시간의 평균은 $\frac{2-\theta}{2\theta} + \frac{1}{2} = \frac{1}{\theta} = \mu$입니다. 평균 $30$분에 한 대 오는 버스를 아무 때나 가서 기다려도 평균 $30$분을 기다립니다. 매분 독립으로 버스가 올지를 정한다면 지금까지 얼마나 안 왔는지는 앞날과 상관이 없으므로 당연한 일이기도 합니다.
:::

:::example[짧은 간격과 긴 간격]
$f(1) = \tfrac{10}{11}$, $f(50) = \tfrac{1}{11}$이면 $\mu = \tfrac{60}{11} = 5.45\dots$입니다. $g(50) = \frac{50}{11} \cdot \frac{11}{60} = \tfrac{5}{6}$이고 손님이 겪는 간격의 평균은 $\frac{\mu_2}{\mu} = \frac{2510}{60} = 41.8\dots$입니다.
:::

:::example[부품을 언제 갈까]
수명이 $1, 2, 3$일 가운데 하나이고 확률이 모두 $\tfrac{1}{3}$인 부품이 있습니다. 고장 난 뒤에 갈면 $5$만 원, 이틀을 버틴 것을 미리 갈면 $2$만 원이 든다고 합시다. 고장 날 때까지 쓰면 간격의 평균이 $2$일이고 비용이 늘 $5$만 원이므로 하루 $2.5$만 원입니다. 이틀이 지나면 언제나 갈아 버리되, 이틀째에 고장 난 것에도 $5$만 원이 든다고 합시다. 간격의 평균은 $\tfrac{1}{3} \cdot 1 + \tfrac{2}{3} \cdot 2 = \tfrac{5}{3}$일이고 비용의 평균은 $\tfrac{2}{3} \cdot 5 + \tfrac{1}{3} \cdot 2 = 4$만 원이라 (2)에 의해 하루 $2.4$만 원입니다. 미리 가는 편이 조금 낫습니다.
:::

:::counterexample[간격이 모두 같으면 역설이 없다]
간격이 늘 $10$이면 어느 시각이든 걸리는 간격의 길이는 $10$이고 $\frac{\mu_2}{\mu} = 10 = \mu$입니다. 역설의 크기는 간격이 얼마나 들쭉날쭉한지가 정합니다. 이 경우는 모든 간격이 $10$의 배수라 (3)의 (ii)의 가정도 깨집니다. 시각 $n$의 나이는 $n$을 $10$으로 나눈 나머지로 정해져 있어 분포가 수렴하지 않습니다.
:::

:::counterexample[이음매까지의 평균은 유한해도 걸린 간격의 평균은 무한할 수 있다]
$\mu < \infty$이고 $\mu_2 = \infty$인 $f$가 있습니다. $f(l)$이 $\frac{1}{l^3}$에 비례하면 그렇습니다. 이때 간격의 평균은 유한하지만, 먼 시각에 걸리는 간격의 극한 분포 $g$의 평균은 무한합니다.
:::

## 확인 질문

:::check[$\xi_{K_n+1}$의 분포가 $f$가 아닌 까닭은 무엇인가? $\xi_1, \xi_2, \dots$은 모두 분포가 $f$이다.]
번호 $K_n + 1$이 간격들의 값에 따라 정해지기 때문입니다. 정해진 번호 $i$의 간격은 분포가 $f$이지만, "시각 $n$을 품은 것"이라는 조건으로 고른 간격은 길수록 잘 뽑힙니다.
:::

:::check[보상 $c$가 간격의 길이 $L$ 자신이면 (2)는 무엇을 말하는가?]
$\mu < \infty$이면 $\frac{1}{n} R_{K_n}$이 $\frac{\mu}{\mu} = 1$로 수렴한다는 것입니다. 마지막 이음매가 시각 $n$에서 떨어진 거리가 $n$에 견주어 작다는 뜻입니다.
:::

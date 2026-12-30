---
title: 대기시간은 독립인 지수분포를 따른다
title_en: Waiting Times Are Independent and Exponential
aliases: [대기시간, 지수분포, 도착 간격, 무기억성, exponential distribution, waiting time, inter-arrival time, memorylessness]
kind: theorem
field: probability
msc: ["60G55", "60E05"]
level: undergrad
summary: "0 이상의 값을 갖는 유한 개의 함수가 서로 독립이고 지수분포를 따른다는 것을 꼬리의 확률로 정하고 구간의 확률, 무기억성, 최솟값, 평균을 구한다. 포아송 과정에서 이웃한 두 도착 사이의 대기시간들이 서로 독립이고 과정의 비율과 같은 비율의 지수분포를 따름을 증명한다."
requires: [arrival-times-of-a-poisson-process, poisson-process, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, sum-of-nonnegative-terms-over-a-set, geometric-distribution, geometric-series, gamma-and-beta-densities, exponential-function, laws-of-exponential-function, sequences-and-continuity]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.1절 The Poisson process, Definition 5.1.4 (p.67), Theorem 5.1.5 (p.67), 그 뒤의 memoryless property (p.68)"
    checked: original
    note: "Definition 5.1.4 가 이웃한 도착 시각의 차를 도착 간격으로 정한다. Theorem 5.1.5 는 간격이 독립인 지수분포라고 놓고 횟수의 분포를 구하며, 뒤이어 지수분포의 무기억성을 적는다. (5)는 거꾸로 포아송 과정에서 출발해 간격의 분포를 구한다. 지수분포는 밀도가 아니라 꼬리의 확률로 정한다."
  - ref: berglund-processus-aleatoires
    loc: "5.2절 Construction par les temps d'attente, Théorème 5.2.1과 그 증명 (p.79), 식 (5.2.7) (pp.79–80)"
    checked: original
    note: "Théorème 5.2.1 이 (5)의 정리이다. 출처는 도착 시각들이 서로 만나지 않는 구간에 하나씩 들 확률을 구해 결합밀도를 얻고 변수를 바꾼다. 이 항목은 밀도를 쓰지 않고, 폭 2^{-m} 인 칸 가운데 도착이 있는 칸 사이의 간격이 독립인 기하분포를 따른다는 것에서 극한으로 얻는다. (5.2.7)은 지수분포의 무기억성이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2절, 지수밀도와 무기억성 (pp.205–207); 4.2절, Example 4.20 (pp.163–164)"
    checked: original
    note: "지수밀도를 정하고 지수밀도와 기하분포가 무기억성을 함께 갖는다는 것을 적는다. Example 4.20 은 방사성 물질의 방출을 기다리는 시간으로 무기억성을 셈한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 기댓값과 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P_{\lambda,\mathcal{T}}$는 [[poisson-process|포아송 과정]]의 것이고, 이진 시각의 집합 $D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$와 도착 시각 $T_n$은 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다.

**서로 독립인 지수분포.** $P$를 $\mathcal{C}_{T_0,S_0}$ 위의 확률이라 하자($T_0$은 가산집합, $S_0$은 공집합이 아닌 가산집합). $n$이 자연수이고 $Y_1, \dots, Y_n : S_0^{T_0} \to \mathbb{R}$의 값이 모두 $0$ 이상이며 $\lambda_1, \dots, \lambda_n$이 양의 실수라 하자. 사건 $\{Y_i > r\}$들($1 \le i \le n$, $r \in D$)의 급수 표현의 족이 주어져 있고 모든 $r_1, \dots, r_n \in D$에서
$$
\begin{aligned}
&P(Y_1 > r_1, \dots, Y_n > r_n) \\
&\quad = \exp(-\lambda_1 r_1) \cdots \exp(-\lambda_n r_n)
\end{aligned}
$$
일 때, $Y_1, \dots, Y_n$은 **서로 독립이고** $Y_i$는 비율이 $\lambda_i$인 **지수분포를 따른다**(independent and exponentially distributed)고 한다. $n = 1$이면 $Y_1$이 비율이 $\lambda_1$인 지수분포를 따른다고 한다. 열 $(Y_i)_{i \in \mathbb{N}}$에서는 $\{Y_i > r\}$들($i \in \mathbb{N}$, $r \in D$)의 급수 표현의 족이 주어져 있고 모든 $n$에서 등식이 성립할 때 같은 말을 쓴다.

다음이 성립한다. (1)–(4)에서 $Y_1, \dots, Y_n$은 서로 독립이고 $Y_i$는 비율이 $\lambda_i$인 지수분포를 따른다.

1. (실수에서의 꼬리) $0$ 이상인 모든 실수 $t_1, \dots, t_n$에서 $\{Y_1 > t_1, \dots, Y_n > t_n\}$의 확률이 정해지고 $\exp(-\lambda_1 t_1) \cdots \exp(-\lambda_n t_n)$이다. 거의 확실히 모든 $i$에서 $Y_i > 0$이고, 모든 실수 $t$에서 $P(Y_i = t) = 0$이다. $\{1, \dots, n\} \times [0, \infty)$의 가산 부분집합 $K$가 정해져 있으면 $(\{Y_i > t\})_{(i,t) \in K}$의 급수 표현의 족이 정해진다. 열 $(Y_i)_{i \in \mathbb{N}}$에서는 $\mathbb{N} \times [0, \infty)$의 가산 부분집합 $K$에서도 그러하다.
2. (구간의 확률) 모든 $i$에서 $0 \le a_i \le b_i$이면
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{i=1}^{n} \{a_i < Y_i \le b_i\}\Bigr) \\
   &\ = \prod_{i=1}^{n} \bigl(e^{-\lambda_i a_i} - e^{-\lambda_i b_i}\bigr)
   \end{aligned}
   $$
   이다($e^x = \exp(x)$로도 쓴다). 부등호 $<$와 $\le$를 서로 바꾸어도 같다. 또 $Y$가 비율이 $\lambda$인 지수분포를 따르고 $T : U \to (0, \infty)$가 [[gamma-and-beta-densities|지수밀도]] $\gamma_{1,\lambda}$를 밀도로 가지면, $0$ 이상인 모든 실수 $t$에서 $P(Y > t)$는 밀도로 정한 $T > t$의 확률과 같다.
3. (무기억성, 단위, 최솟값) $s, t \ge 0$이고 $c_1, \dots, c_n > 0$이라 하자.
   - (i) $P(Y_1 > s + t) = P(Y_1 > s)\,P(Y_1 > t)$이다.
   - (ii) $c_1Y_1, \dots, c_nY_n$은 서로 독립이고 $c_iY_i$는 비율이 $\lambda_i/c_i$인 지수분포를 따른다.
   - (iii) $\min\{Y_1, \dots, Y_n\}$은 비율이 $\lambda_1 + \dots + \lambda_n$인 지수분포를 따른다.
4. (평균) $Y_i$는 적분가능하고 $\mathbb{E}(Y_i) = \dfrac{1}{\lambda_i}$이다.
5. (포아송 과정의 대기시간) $\lambda > 0$이고 $\mathcal{T}$가 $D \subseteq \mathcal{T}$이며 $0$ 이상인 실수로 된 가산집합이라 하자. $n \in \mathbb{N}$에 대하여
   $$
   W_n = T_n - T_{n-1}
   $$
   을 $n$번째 **대기시간**(waiting time)이라 한다. $P_{\lambda,\mathcal{T}}$에 대하여 $W_1, W_2, \dots$는 서로 독립이고 모두 비율이 $\lambda$인 지수분포를 따른다. 다른 경로 공간에서 나타난 비율이 $\lambda$인 포아송 과정 $(M_t)_{t \in \mathcal{T}}$의 도착 시각의 차에서도 같다.
:::

:::english
Path spaces are as in the entry on path space over countably many times, the expectation and families of series representations as in the entry on expectation on a path space, and events with determined probability and "almost surely" as in the entry on events with determined probability. $P_{\lambda,\mathcal{T}}$ is as in the entry on the Poisson process; the set $D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$ of dyadic times and the arrival times $T_n$ are as in the entry on jumps and arrival times of a Poisson process.

**Independent exponential distributions.** Let $P$ be a probability on $\mathcal{C}_{T_0,S_0}$ ($T_0$ a countable set, $S_0$ a nonempty countable set). Let $n$ be a natural number, let $Y_1, \dots, Y_n : S_0^{T_0} \to \mathbb{R}$ have all values at least $0$, and let $\lambda_1, \dots, \lambda_n$ be positive real numbers. If a family of series representations of the events $\{Y_i > r\}$ ($1 \le i \le n$, $r \in D$) is given and
$$
\begin{aligned}
&P(Y_1 > r_1, \dots, Y_n > r_n) \\
&\quad = \exp(-\lambda_1 r_1) \cdots \exp(-\lambda_n r_n)
\end{aligned}
$$
for all $r_1, \dots, r_n \in D$, we say that $Y_1, \dots, Y_n$ are **independent and** $Y_i$ is **exponentially distributed** with rate $\lambda_i$. If $n = 1$, we say that $Y_1$ is exponentially distributed with rate $\lambda_1$. For a sequence $(Y_i)_{i \in \mathbb{N}}$ we use the same words when a family of series representations of the events $\{Y_i > r\}$ ($i \in \mathbb{N}$, $r \in D$) is given and the equality holds for every $n$.

The following hold. In (1)–(4), $Y_1, \dots, Y_n$ are independent and $Y_i$ is exponentially distributed with rate $\lambda_i$.

1. (Tails at real numbers) For all real $t_1, \dots, t_n$ at least $0$, the probability of $\{Y_1 > t_1, \dots, Y_n > t_n\}$ is determined and equals $\exp(-\lambda_1 t_1) \cdots \exp(-\lambda_n t_n)$. Almost surely $Y_i > 0$ for all $i$, and $P(Y_i = t) = 0$ for every real $t$. If a countable subset $K$ of $\{1, \dots, n\} \times [0, \infty)$ is given, a family of series representations of $(\{Y_i > t\})_{(i,t) \in K}$ is determined. For a sequence $(Y_i)_{i \in \mathbb{N}}$ this also holds for countable subsets $K$ of $\mathbb{N} \times [0, \infty)$.
2. (Probabilities of intervals) If $0 \le a_i \le b_i$ for all $i$, then
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{i=1}^{n} \{a_i < Y_i \le b_i\}\Bigr) \\
   &\ = \prod_{i=1}^{n} \bigl(e^{-\lambda_i a_i} - e^{-\lambda_i b_i}\bigr).
   \end{aligned}
   $$
   The same holds when the signs $<$ and $\le$ are interchanged. Moreover, if $Y$ is exponentially distributed with rate $\lambda$ and $T : U \to (0, \infty)$ has the exponential density $\gamma_{1,\lambda}$ as its density, then for every real $t$ at least $0$, $P(Y > t)$ equals the probability of $T > t$ defined by the density.
3. (Memorylessness, units, minimum) Let $s, t \ge 0$ and $c_1, \dots, c_n > 0$.
   - (i) $P(Y_1 > s + t) = P(Y_1 > s)\,P(Y_1 > t)$.
   - (ii) $c_1Y_1, \dots, c_nY_n$ are independent and $c_iY_i$ is exponentially distributed with rate $\lambda_i/c_i$.
   - (iii) $\min\{Y_1, \dots, Y_n\}$ is exponentially distributed with rate $\lambda_1 + \dots + \lambda_n$.
4. (Mean) $Y_i$ is integrable and $\mathbb{E}(Y_i) = \dfrac{1}{\lambda_i}$.
5. (Waiting times of a Poisson process) Let $\lambda > 0$ and let $\mathcal{T}$ be a countable set of real numbers at least $0$ with $D \subseteq \mathcal{T}$. For $n \in \mathbb{N}$,
   $$
   W_n = T_n - T_{n-1}
   $$
   is called the $n$-th **waiting time**. With respect to $P_{\lambda,\mathcal{T}}$, $W_1, W_2, \dots$ are independent and all exponentially distributed with rate $\lambda$. The same holds for the differences of the arrival times of a Poisson process $(M_t)_{t \in \mathcal{T}}$ with rate $\lambda$ on another path space.
:::

## 직관

시간을 아주 짧은 칸으로 나누고 칸마다 손님이 왔는지만 적으면 동전 던지기가 됩니다. 앞면이 나올 확률은 칸의 폭 $h$에 비례해 대략 $\lambda h$입니다. 다음 앞면까지 던지는 횟수는 기하분포를 따르고, $k$번 넘게 던질 확률은 $(1 - \lambda h)^k$ 정도입니다. 시간 $t$는 칸 $t/h$개에 해당하므로 $t$ 넘게 기다릴 확률은 $(1 - \lambda h)^{t/h}$이고, $h$를 줄이면 $\exp(-\lambda t)$가 됩니다. 지수분포는 칸을 끝없이 잘게 나눈 기하분포입니다.

기하분포에서 뒷면이 열 번 나왔다는 사실이 다음 앞면을 앞당기지 않았듯이, 지수분포에서도 이미 $s$만큼 기다렸다는 사실은 앞으로 기다릴 시간의 분포를 바꾸지 않습니다. (3)의 (i)을 $P(Y_1 > s)$로 나누어 읽으면 이 말입니다.

밀도를 배운 독자는 지수분포를 $\lambda e^{-\lambda x}$라는 밀도로 만났을 것입니다. 이 강의에서는 밀도 대신 "$r$보다 오래 기다린다"는 사건의 확률로 정합니다. 두 방법이 주는 확률은 같습니다((2)).

## 증명

:::idea
(1)–(4)는 이진 시각에서 주어진 꼬리의 확률을 증가하는 합집합과 끼우기로 넓힌 것이다. (5)에서는 폭 $2^{-m}$인 칸 가운데 도착이 있는 칸의 간격이 독립인 기하분포를 따른다는 것을 세고, 간격에 폭을 곱한 것이 대기시간과 칸 하나 이하로 다르다는 것으로 끼운다.
:::

:::hint
(4)에서 $2^{-m}$의 양의 정수배 가운데 $Y$보다 작은 것의 개수에 $2^{-m}$을 곱하면 $Y$와 얼마나 다른가? 그 수의 기댓값은 등비급수이다.
:::

:::hint
(5)에서 처음 $s$개의 칸 가운데 도착이 있는 칸이 정확히 몇 번째와 몇 번째인지를 정하면, 그 확률은 칸마다의 확률의 곱이다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)"으로, [[poisson-process|포아송 과정]]과 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 번호를 "과정의 (n)", "도착의 (n)"으로 인용한다. $t^{+}_m$은 도착 시각 항목의 것으로 $t$보다 큰 $2^{-m}$의 정수배 가운데 가장 작은 것이고, $m$이 커질 때 줄어들며 $t$로 수렴한다. 유한 개의 사건의 교집합, 차집합의 지시함수는 지시함수들의 최솟값과 일차결합이므로, 족이 주어진 사건들에서 만든 이런 사건들의 급수 표현의 족도 정해진다(기댓값의 (5)의 (ii)).

**(1)** 실수 $t \ge 0$에 대하여 $\{Y_i > t\} = \bigcup_{m \ge 0} \{Y_i > t^{+}_m\}$이다. 따라서 $K$에 걸친 족이 정해진다(사건의 (4)의 (iv)). $m$이 커지면 $\bigcap_{i=1}^{n} \{Y_i > (t_i)^{+}_m\}$은 늘어나고 그 합집합이 $\bigcap_{i=1}^{n} \{Y_i > t_i\}$이므로, 사건의 (4)의 (i)과 $\exp$의 연속성([[exponential-function|지수함수]]의 (2), [[sequences-and-continuity]]의 (2))에 의해 등식이 성립한다. 모든 $t_i$를 $0$으로 두면 $P(Y_1 > 0, \dots, Y_n > 0) = 1$이다. $j \ne i$인 $t_j$를 $0$으로 두면 $P(Y_i > t) = \exp(-\lambda_i t)$이다. $t \le 0$이면 $\{Y_i = t\}$는 $\{Y_i > 0\}$의 여집합에 든다. $t > 0$이면 $\frac{1}{l} \le t$인 자연수 $l$마다 $\{Y_i = t\} \subseteq \{Y_i > t - \tfrac{1}{l}\} - \{Y_i > t\}$이고, 오른쪽의 확률 $\exp(-\lambda_i(t - \frac{1}{l})) - \exp(-\lambda_i t)$는 $l$이 커질 때 $0$으로 수렴하며 이들의 족이 정해지므로, 값이 $0$인 함수와 오른쪽의 지시함수로 끼우면(사건의 (5)의 (i)) $P(Y_i = t) = 0$이다.

**(2)** $0 \le j \le n$에 대하여
$$
\begin{aligned}
&P\Bigl(\bigcap_{i \le j} \{a_i < Y_i \le b_i\} \cap \bigcap_{i > j} \{Y_i > t_i\}\Bigr) \\
&= \prod_{i \le j} \bigl(e^{-\lambda_i a_i} - e^{-\lambda_i b_i}\bigr) \prod_{i > j} e^{-\lambda_i t_i}
\end{aligned}
$$
임을 $j$에 대한 귀납법으로 보인다($t_i \ge 0$). $j = 0$이면 (1)이다. $j - 1$에서 성립하면, $j$의 사건은 $t_j = a_j$인 $j - 1$의 사건에서 그 부분집합인 $t_j = b_j$인 사건을 뺀 것이므로 확률은 두 값의 차이다. $j = n$이 구하는 등식이다. 끝점에서의 부등호를 바꾼 사건은 $\{Y_i = a_i\}$나 $\{Y_i = b_i\}$ 위에서만 다르므로 (1)에 의해 확률이 같다. 마지막 문장은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (5)이다. 그 값이 $\exp(-\lambda t)$이다.

**(3)** (i) $\exp$의 덧셈 법칙이다([[laws-of-exponential-function]]의 (1)). (ii) $\{c_iY_i > r\} = \{Y_i > r/c_i\}$이므로 (1)에 의해 족이 정해지고 확률은 $\exp(-\lambda_i r/c_i)$들의 곱이다. (iii) $\{\min\{Y_1, \dots, Y_n\} > r\} = \bigcap_{i=1}^{n} \{Y_i > r\}$이므로 덧셈 법칙에서 나온다.

**(4)** $Y = Y_i$, $\lambda = \lambda_i$라 하고 $m \in \mathbb{Z}_{\ge 0}$에 대하여 $h = 2^{-m}$, $q = \exp(-\lambda h)$로 쓰자. $0 < q < 1$이다. $k \ge 1$이고 $kh < Y(x)$인 정수 $k$의 개수에 $h$를 곱한 수를 $Q_m(x)$라 하면
$$
Q_m \le Y \le Q_m + h
$$
이다. $Q_m = \sum_{k=1}^{\infty} h\,\chi_{\{Y > kh\}}$이고 $P(Y > kh) = q^k$이므로([[laws-of-exponential-function]]의 (3)) 기댓값의 합은 $\sum_{k=1}^{\infty} hq^k = \frac{hq}{1-q}$로 유한하다([[geometric-series]]의 (2)). 기댓값의 (5)의 (iii)에 의해 $(Q_m)_m$의 급수 표현의 족이 정해지고 $\mathbb{E}(Q_m) = \frac{hq}{1-q}$이다. [[laws-of-exponential-function]]의 (4)에 의해 $1 + \lambda h \le \exp(\lambda h) = \frac{1}{q}$이므로 $\frac{q}{1-q} \le \frac{1}{\lambda h}$이고, $1 - \lambda h \le q$이므로 $\frac{1}{1-q} \ge \frac{1}{\lambda h}$이다. 따라서
$$
\mathbb{E}(Q_m) \le \frac{1}{\lambda} \le \frac{h}{1-q} = \mathbb{E}(Q_m + h)
$$
이고, 두 끝의 차 $h = 2^{-m}$의 하한은 $0$이다. 사건의 (5)의 (i)에 의해 $Y$는 적분가능하고 $\mathbb{E}(Y) = \frac{1}{\lambda}$이다.

**(5)** $P = P_{\lambda,\mathcal{T}}$라 하자. $n \in \mathbb{N}$과 $m \in \mathbb{Z}_{\ge 0}$에 대하여 $h = 2^{-m}$, $q = \exp(-\lambda h)$, $p = 1 - q$로 쓴다. 정수 $k \ge 1$에 대하여 $(k-1)h$에서 $kh$까지를 $k$번째 칸이라 하고, $N_{kh} - N_{(k-1)h} \ge 1$이면 그 칸이 차 있다고 하자. 과정의 (2)의 (i), (ii)에 의해 칸이 차 있는 사건들은 서로 독립이고 확률은 $p$이다. $a = (a_1, \dots, a_n) \in \mathbb{N}^n$에 대하여 $s_i = a_1 + \dots + a_i$로 두고, 처음 $s_n$개의 칸 가운데 차 있는 것이 정확히 $s_1, \dots, s_n$번째인 집합을 $R_m(a)$라 하면 $R_m(a) \in \mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$이고
$$
P(R_m(a)) = \prod_{i=1}^{n} q^{a_i - 1}p
$$
이다. $m$을 정하면 $R_m(a)$들은 서로소이다.

$x$를 셈 경로라 하자. $K > T_n(x)$인 자연수 $K$에 셈 경로의 조건 (b)를 쓰면, 어떤 $m$에서 처음 $K2^m$개의 칸의 증분이 모두 $1$ 이하이다. 칸을 더 잘게 나누어도 그러하다. $T_i(x)$는 이진 시각이 아니므로(도착의 (2)의 (i)) 이런 $m$에서 $T_1(x), \dots, T_n(x)$는 서로 다른 칸의 안에 있고(도착의 (2)의 (ii)), $T_n(x)$가 든 칸까지에서 차 있는 칸은 이들뿐이다. 따라서 $m$이 충분히 크면 $x \in R_m(a)$인 $a$가 하나 있고, $T_i(x)$는 $s_i$번째 칸의 안에 있다. $s_0 = 0$으로 두면 $(s_i - 1)h < T_i(x) < s_ih$($i \ge 1$)이고 $T_0(x) = 0 = s_0h$이므로
$$
(a_i - 1)h < W_i(x) < (a_i + 1)h \quad (*)
$$
가 $1 \le i \le n$에서 성립한다.

$r = (r_1, \dots, r_n) \in D^n$에 대하여 $E(r) = \{W_1 > r_1, \dots, W_n > r_n\}$이라 하고, 모든 $i$에서 $a_ih > r_i$인 $a$에 걸친 $R_m(a)$의 합집합을 $A_m(r)$라 하자. $\mathbb{N}^n$은 가산이므로 $(m, r)$에 걸친 $A_m(r)$들의 급수 표현의 족이 정해진다(사건의 (4)의 (iv)). $r_i/h$가 모두 정수가 되는 큰 $m$에서는 $a_ih > r_i$가 $a_i \ge r_i/h + 1$과 같으므로, 사건의 (3)의 (i)과 합의 곱([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)), [[geometric-distribution|기하분포]]의 (1)에 의해
$$
\begin{aligned}
&P(A_m(r)) = \prod_{i=1}^{n} q^{r_i/h} \\
&\quad = \prod_{i=1}^{n} \exp(-\lambda r_i)
\end{aligned}
$$
이다. 이 값을 $e(r)$로 쓴다. $l \in \mathbb{N}$에 대하여 $r^{(l)} = (r_1 + 2^{-l}, \dots, r_n + 2^{-l})$이라 하고
$$
\begin{aligned}
L_l(r) &= \bigcap_{M \ge 0} \bigcup_{m \ge M} A_m(r^{(l)}), \\
U(r) &= \bigcup_{M \ge 0} \bigcap_{m \ge M} A_m(r)
\end{aligned}
$$
로 둔다. 이들의 급수 표현의 족도 정해진다.

셈 경로 $x$에서 $L_l(r) \subseteq E(r) \subseteq U(r)$이 성립함을 보인다. $x \in L_l(r)$이면 $(*)$가 성립하고 $2^{-m} \le 2^{-l}$이며 $a_ih > r_i + 2^{-l}$인 $m$이 있으므로 $W_i(x) > a_ih - h > r_i$이다. $x \in E(r)$이면 $m$이 충분히 클 때 $h \le W_i(x) - r_i$이고 $a_ih > W_i(x) - h \ge r_i$이므로 $x \in A_m(r)$이다. 따라서 $x \in U(r)$이다.

$\bigcup_{m \ge M} A_m(r^{(l)})$의 확률은 큰 $m$에서의 $P(A_m(r^{(l)})) = e(r^{(l)})$ 이상이고 $M$이 커질 때 줄어들므로 사건의 (4)의 (i)에 의해 $P(L_l(r)) \ge e(r^{(l)})$이다. 같은 까닭으로 $\bigcap_{m \ge M} A_m(r)$의 확률은 $e(r)$ 이하이고 $P(U(r)) \le e(r)$이다. 거의 확실히 $L_l(r) \subseteq U(r)$이므로
$$
\begin{aligned}
0 &\le P(U(r)) - P(L_l(r)) \\
&\le e(r) - e(r^{(l)})
\end{aligned}
$$
이고, $e(r^{(l)}) = \exp(-(\lambda n)2^{-l})\,e(r)$는 $l$이 커질 때 $e(r)$로 수렴한다. 사건의 (5)의 (i)에 의해 $E(r)$의 확률이 정해지고, 그것은 모든 $l$에서 $e(r^{(l)})$ 이상 $e(r)$ 이하이므로 $e(r)$이다. 거의 확실히 $W_j > 0$이므로($x$가 셈 경로가 아니어도 $W_j(x) = 1$이다) 나머지 $r_j$를 $0$으로 둔 $E(r)$은 $\{W_i > r_i\}$이고, 위의 구성은 $n$과 $r \in D^n$에 걸쳐 한꺼번에 할 수 있으므로 $i \in \mathbb{N}$과 $r_i \in D$에 걸친 $\{W_i > r_i\}$들의 급수 표현의 족도 정해진다(사건의 (5)의 (i)). 마지막 문장은 도착의 (6)이다.
:::

## 예시와 반례

:::example[전화를 기다리는 시간]
전화가 한 시간에 평균 두 통, 곧 비율 $2$로 걸려 온다고 합시다. 첫 전화를 기다리는 시간의 평균은 $\tfrac{1}{2}$시간입니다. 그런데 평균보다 오래 기다릴 확률은 $\exp(-2 \cdot \tfrac{1}{2}) = e^{-1} \approx 0.368$로 절반보다 작습니다. 드물게 아주 오래 기다리는 일이 평균을 끌어올리기 때문입니다. 기다리는 시간이 넘을 확률이 꼭 절반인 시간은 $\tfrac{1}{2}\ln 2 \approx 0.347$시간입니다.
:::

:::example[두 창구 가운데 먼저 비는 쪽]
두 창구에서 손님이 일을 마치는 데 걸리는 시간이 서로 독립이고 각각 비율이 $1$과 $3$인 지수분포를 따른다고 합시다. 어느 창구든 하나가 비기까지 걸리는 시간은 (3)의 (iii)에 의해 비율이 $4$인 지수분포를 따르고 평균은 $\tfrac{1}{4}$입니다. 두 평균 $1$과 $\tfrac{1}{3}$ 가운데 작은 것보다도 작습니다.
:::

:::counterexample[독립이 아니면 최솟값이 달라진다]
$Y$가 비율이 $1$인 지수분포를 따르고 $Y_1 = Y_2 = Y$라 합시다. 둘은 저마다 비율이 $1$인 지수분포를 따르지만 서로 독립이고 지수분포를 따르는 것이 아닙니다. $P(Y_1 > 1, Y_2 > 1) = e^{-1}$이고 곱은 $e^{-2}$이기 때문입니다. $\min\{Y_1, Y_2\} = Y$의 비율은 $2$가 아니라 $1$입니다.
:::

:::counterexample[일정한 간격으로 오는 버스]
버스가 정확히 한 시간마다 온다면 기다리는 시간 $Y$는 늘 $1$입니다. $s = t = \tfrac{1}{2}$에서 $P(Y > s) = P(Y > t) = 1$이지만 $P(Y > s + t) = 0$이므로 무기억성이 성립하지 않습니다. 삼십 분을 기다렸다는 사실이 앞으로 기다릴 시간을 알려 줍니다.
:::

## 확인 질문

:::check[$T_2 = W_1 + W_2$도 지수분포를 따르는가?]
아닙니다. [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 (4)에 의해 $P(T_2 > t) = \psi_{\lambda t}(0) + \psi_{\lambda t}(1) = (1 + \lambda t)\exp(-\lambda t)$입니다. 이것이 어떤 $\mu > 0$에 대하여 모든 $t \ge 0$에서 $\exp(-\mu t)$와 같다면 $1 + \lambda t = \exp((\lambda - \mu)t)$인데, $t$와 $2t$에서의 값을 견주면 $1 + 2\lambda t = (1 + \lambda t)^2$이어야 하므로 $\lambda t = 0$입니다.
:::

:::check[비율의 단위는 무엇인가?]
시간의 역수입니다. (3)의 (ii)에서 시간을 분으로 재면 $c = 60$이고 비율은 $\tfrac{1}{60}$배가 됩니다. 평균 $\tfrac{1}{\lambda}$은 시간의 단위를 갖습니다.
:::

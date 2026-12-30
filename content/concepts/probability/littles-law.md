---
title: 리틀의 법칙
title_en: Little's Law
aliases: [리틀 법칙, 리틀의 공식, Little's law, Little's formula, Little's theorem]
kind: theorem
field: probability
msc: ["60K25", "90B22"]
level: undergrad
summary: "손님마다 도착한 시각과 떠난 시각이 정해져 있을 때, 안에 있는 손님의 수의 시간 평균이 단위 시간에 도착하는 손님의 수와 머문 시간의 평균의 곱임을 확률을 쓰지 않고 증명한다. M/M/1 대기행렬의 정상분포에서 구한 두 평균이 이 식을 만족하는 것을 확인한다."
requires: [step-function, m-m-1-queue, limit-of-sum-and-product, limit-at-infinity]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "7.3절, 식 (7.3.8)–(7.3.10), Théorème 7.3.4 (p.104)"
    checked: original
    note: "줄의 길이의 시간 평균 L, 머문 시간의 평균 W, 도착의 비율에 대해 L = λ*W 라 적고 증명은 적지 않는다. M/M/1 에서 두 평균을 견주어 식이 맞는지 확인한다((3)). 이 항목은 도착과 떠남의 시각이 정해진 한 경로에 대한 정리로 적고, 필요한 가정을 두 극한이 있다는 것으로 밝힌다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.3절, Example 6.29 (pp.275–277)"
    checked: original
    note: "식 N = λT 를 'Little’s law for queues'라 부르고 증명은 다른 책을 가리킨다('We will not prove it here'). 그 앞에서는 손님이 들어올 때 앞에 N 명이 있고 나갈 때 뒤에 λT 명이 있을 것이라는 어림으로 식을 설명한다. 줄의 길이의 평균에서 이 식으로 M/M/1 의 머문 시간의 평균을 구한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
지시함수 $\chi$, 계단함수, 기호 $[a, b)$($a \le b$)와 계단함수의 적분은 [[step-function|계단함수]]의 것이고, 실수 $T$를 키울 때의 극한 $\lim_{T \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이다.

**도착과 떠남의 기록.** 자연수 $i$마다 실수 $a_i$, $d_i$가 정해져 있고
$$
0 \le a_1 \le a_2 \le \cdots, \quad a_i \le d_i
$$
이며, $(a_i)$는 유계가 아니라 하자. $a_i$를 $i$번째 손님이 **도착한 시각**, $d_i$를 **떠난 시각**, $w_i = d_i - a_i$를 **머문 시간**이라 한다. $d_i$가 커지는 차례일 필요는 없다. 실수 $t \ge 0$에 대하여
$$
\begin{aligned}
A(t) &= |\{i : a_i \le t\}|, \\
L(t) &= |\{i : a_i \le t < d_i\}|
\end{aligned}
$$
로 둔다. $(a_i)$가 유계가 아니므로 두 수는 유한하다. $A(t)$는 $t$까지 도착한 손님의 수, $L(t)$는 시각 $t$에 안에 있는 손님의 수이다. 실수 $T > 0$에 대하여 $\chi_{[0, T)}(t)\,L(t)$($t < 0$이면 $0$)를 $t$에서의 값으로 하는 함수는 (1)에 의해 계단함수이고, 그 적분을 $\int_0^T L$로 쓴다.

다음이 성립한다.

1. (넓이를 두 가지로 재기) $T > 0$이면 위의 함수는 계단함수이고
   $$
   \int_0^T L = \sum_{i=1}^{A(T)} \bigl(\min\{d_i, T\} - a_i\bigr)
   $$
   이다. 따라서
   $$
   \sum_{\substack{i \ge 1 \\ d_i \le T}} w_i \le \int_0^T L \le \sum_{i=1}^{A(T)} w_i
   $$
   이다. $T$까지 도착한 손님이 모두 $T$까지 떠났으면 세 값이 같다.
2. (리틀의 법칙) 다음 두 극한이 실수로 있다고 하자.
   $$
   \begin{gathered}
   \lambda = \lim_{T \to \infty} \frac{A(T)}{T}, \\
   W = \lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{n} w_i
   \end{gathered}
   $$
   그러면
   $$
   \lim_{T \to \infty} \frac{1}{T} \int_0^T L = \lambda W
   $$
   이다.
3. (M/M/1 의 평균) 도착 비율이 $\lambda$, 서비스 비율이 $\mu$이고 $r = \dfrac{\lambda}{\mu} < 1$인 [[m-m-1-queue|M/M/1 대기행렬]]의 (2)와 (3)의 평균들은
   $$
   \begin{gathered}
   \frac{r}{1 - r} = \lambda \cdot \frac{1}{\mu - \lambda}, \\
   \frac{r^2}{1 - r} = \lambda \cdot \frac{r}{\mu - \lambda}
   \end{gathered}
   $$
   를 만족한다. 첫째 식은 줄의 길이의 평균과 체류 시간의 평균, 둘째 식은 기다리는 사람의 수의 평균과 기다리는 시간의 평균 사이의 식이다.
:::

:::english
Indicator functions $\chi$, step functions, the notation $[a, b)$ ($a \le b$) and integrals of step functions are as in the entry on step functions, and the limit $\lim_{T \to \infty}$ as the real number $T$ grows is as in the entry on limits at infinity.

**A record of arrivals and departures.** For each natural number $i$ let real numbers $a_i$ and $d_i$ be given with
$$
0 \le a_1 \le a_2 \le \cdots, \quad a_i \le d_i,
$$
and suppose $(a_i)$ is unbounded. We call $a_i$ the **arrival time** and $d_i$ the **departure time** of the $i$th customer, and $w_i = d_i - a_i$ the **time spent** in the system. The $d_i$ need not be in increasing order. For real $t \ge 0$ put
$$
\begin{aligned}
A(t) &= |\{i : a_i \le t\}|, \\
L(t) &= |\{i : a_i \le t < d_i\}|.
\end{aligned}
$$
Since $(a_i)$ is unbounded, both numbers are finite. $A(t)$ is the number of customers who have arrived up to $t$, and $L(t)$ is the number of customers present at time $t$. For real $T > 0$, the function with value $\chi_{[0, T)}(t)\,L(t)$ at $t$ (and $0$ for $t < 0$) is a step function by (1), and we write $\int_0^T L$ for its integral.

The following hold.

1. (Measuring an area in two ways) If $T > 0$, the function above is a step function and
   $$
   \int_0^T L = \sum_{i=1}^{A(T)} \bigl(\min\{d_i, T\} - a_i\bigr).
   $$
   Hence
   $$
   \sum_{\substack{i \ge 1 \\ d_i \le T}} w_i \le \int_0^T L \le \sum_{i=1}^{A(T)} w_i.
   $$
   If all customers who have arrived up to $T$ have left by $T$, the three values are equal.
2. (Little's law) Suppose the following two limits exist as real numbers.
   $$
   \begin{gathered}
   \lambda = \lim_{T \to \infty} \frac{A(T)}{T}, \\
   W = \lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^{n} w_i
   \end{gathered}
   $$
   Then
   $$
   \lim_{T \to \infty} \frac{1}{T} \int_0^T L = \lambda W.
   $$
3. (The means of M/M/1) The means in (2) and (3) of the entry on the M/M/1 queue, with arrival rate $\lambda$, service rate $\mu$ and $r = \dfrac{\lambda}{\mu} < 1$, satisfy
   $$
   \begin{gathered}
   \frac{r}{1 - r} = \lambda \cdot \frac{1}{\mu - \lambda}, \\
   \frac{r^2}{1 - r} = \lambda \cdot \frac{r}{\mu - \lambda}.
   \end{gathered}
   $$
   The first equation relates the mean length of the line and the mean sojourn time, the second the mean number of people waiting and the mean waiting time.
:::

## 직관

놀이공원의 입구에서 손님마다 안에 머문 시간만큼 입장료를 받는다고 합시다. 한 사람이 한 시간 머물면 천 원입니다. 하루의 수입을 세는 방법은 두 가지입니다. 하나는 손님마다 머문 시간을 더하는 것이고, 다른 하나는 순간마다 안에 있는 사람의 수를 세어 하루 동안 더하는 것입니다. 어떻게 세든 같은 돈입니다. 앞의 방법으로는 단위 시간에 $\lambda$명이 와서 평균 $W$씩 머무르므로 단위 시간의 수입이 $\lambda W$이고, 뒤의 방법으로는 안에 있는 사람의 수의 평균입니다.

그림으로는 손님마다 길이 $w_i$, 높이 $1$인 막대를 도착한 시각부터 가로로 놓는 일입니다. 막대를 쌓은 그림의 넓이를 막대마다 재면 머문 시간의 합이고, 세로로 잘라서 재면 $L(t)$의 적분입니다. $T$에서 잘린 막대가 있어 두 값이 조금 다르지만, 긴 시간으로 나누면 그 차이는 보이지 않습니다.

이 식에는 손님이 오는 방법이나 창구의 수나 먼저 온 사람부터 일을 보는지에 관한 말이 없습니다. 확률도 없습니다. 그래서 세 수 가운데 둘을 알면 어떤 줄에서든 나머지를 구할 수 있습니다.

## 증명

:::idea
손님마다 놓은 막대의 넓이를 더하는 두 방법에서 (1)을 얻는다. (2)에서는 위쪽 어림이 곧바로 $\lambda W$로 가고, 아래쪽 어림에서는 늦게 온 손님도 도착한 시각에 견주어 오래 머물지 않는다는 것을 쓴다.
:::

:::hint
머문 시간의 평균이 수렴하면 $\frac{w_n}{n}$은 $0$으로 수렴한다.
:::

:::hint
$\varepsilon > 0$이면, 유한 명을 빼고는 $\frac{T}{1 + \varepsilon}$까지 도착한 손님이 모두 $T$까지 떠난다.
:::

:::proof
**(1)** $0 \le t < T$이면 $a_i \le t < d_i$인 것은 정확히 $a_i < T$이고 $t \in [a_i, \min\{d_i, T\})$일 때이다. $a_i = T$이면 $[a_i, \min\{d_i, T\})$는 공집합이다. 따라서 모든 실수 $t$에서
$$
\chi_{[0, T)}(t)\,L(t) = \sum_{i=1}^{A(T)} \chi_{[a_i, \min\{d_i, T\})}(t)
$$
이다. 오른쪽은 계단함수이고 [[step-function|계단함수]]의 (6)의 (iv)에 의해 그 적분은 $\sum_{i \le A(T)} (\min\{d_i, T\} - a_i)$이다. $i \le A(T)$이면 $0 \le \min\{d_i, T\} - a_i \le w_i$이고, $d_i \le T$이면 $i \le A(T)$이며 $\min\{d_i, T\} - a_i = w_i$이므로 부등식과 마지막 문장이 나온다.

**(2)** $s_n = \sum_{i=1}^{n} w_i$라 하자. $T \ge a_n$이면 $A(T) \ge n$이므로 $A(T)$는 $T$를 키우면 한없이 커진다. 따라서 $A(T) \ge 1$일 때
$$
\frac{s_{A(T)}}{T} = \frac{A(T)}{T} \cdot \frac{s_{A(T)}}{A(T)}
$$
은 $\lambda W$로 수렴한다. (1)에 의해 이것이 $\frac{1}{T}\int_0^T L$의 위쪽 어림이다. $\lambda = 0$이면 $\int_0^T L \ge 0$이므로 증명이 끝난다.

$\lambda > 0$이라 하고 양의 실수 $\varepsilon$을 정하자. $n \ge 2$에서
$$
\frac{w_n}{n} = \frac{s_n}{n} - \frac{n-1}{n} \cdot \frac{s_{n-1}}{n-1}
$$
이므로 $\frac{w_n}{n}$은 $W - W = 0$으로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]). $n$이 커지면 $a_n$이 한없이 커지므로, 충분히 큰 $n$에서 $a_n > 0$이고 $n \le A(a_n) \le 2\lambda a_n$이며 $w_n \le \frac{\varepsilon}{2\lambda}n$이다. 따라서 자연수 $n_0$이 있어 $n \ge n_0$인 모든 $n$에서 $w_n \le \varepsilon a_n$, 곧 $d_n \le (1 + \varepsilon)a_n$이다.

$T > 0$이고 $T' = \frac{T}{1 + \varepsilon}$라 하자. $n_0 \le i \le A(T')$이면 $d_i \le (1 + \varepsilon)a_i \le T$이므로 (1)에 의해
$$
\int_0^T L \ge \sum_{\substack{i \ge 1 \\ d_i \le T}} w_i \ge s_{A(T')} - s_{n_0}
$$
이다. $T$로 나누면 오른쪽은
$$
\frac{1}{1 + \varepsilon} \cdot \frac{s_{A(T')}}{T'} - \frac{s_{n_0}}{T}
$$
이고 $T$를 키우면 $\frac{\lambda W}{1 + \varepsilon}$로 수렴한다. $\varepsilon$은 임의의 양수이고 $\lambda W - \frac{\lambda W}{1 + \varepsilon} \le \varepsilon\lambda W$이므로, 위쪽 어림과 합치면 $\frac{1}{T}\int_0^T L$은 $\lambda W$로 수렴한다.

**(3)** $1 - r = \frac{\mu - \lambda}{\mu}$이므로 $\frac{r}{1 - r} = \frac{\lambda}{\mu - \lambda}$이다. 양쪽에 $r$을 곱하면 둘째 식이다.
:::

## 예시와 반례

:::example[손님 세 명을 직접 세기]
손님 셋이 $0$, $1$, $2$에 와서 $3$, $2$, $6$에 떠났고 그 뒤에는 $T = 4$까지 온 손님이 없다고 합시다. $L$은 $[0, 1)$에서 $1$, $[1, 2)$에서 $2$, $[2, 3)$에서 $2$, $[3, 4)$에서 $1$이므로 $\int_0^4 L = 6$입니다. 손님마다 재면 $3 + 1 + (4 - 2) = 6$입니다. (1)의 아래쪽 어림은 이미 떠난 두 손님의 $3 + 1 = 4$, 위쪽 어림은 $3 + 1 + 4 = 8$입니다.
:::

:::example[응급실의 병상]
어느 응급실에 환자가 한 시간에 평균 $6$명 오고, 환자는 평균 $2$시간 $30$분 머문다고 합시다. 안에 있는 환자의 수의 평균은 $6 \cdot 2.5 = 15$명입니다. 환자가 언제 몰리는지, 의사가 몇 명인지, 어떤 차례로 진료하는지는 몰라도 됩니다. 평균 $15$명이라는 것이 병상 $15$개로 충분하다는 뜻은 아닙니다.
:::

:::counterexample[머문 시간의 평균이 한없이 커질 때]
$a_i = i$, $d_i = 2i$라 합시다. 단위 시간에 한 명씩 와서 $\lambda = 1$이지만 $w_i = i$이므로 머문 시간의 평균은 $\tfrac{n+1}{2}$이고 극한이 없습니다. $L(t)$는 $\tfrac{t}{2} < i \le t$인 $i$의 개수이므로 약 $\tfrac{t}{2}$이고, 시간 평균도 한없이 커집니다. (2)는 $W$가 실수일 때만 말합니다.
:::

:::counterexample[순간마다 성립하는 식이 아니다]
$i$번째 손님이 시각 $i$에 와서 $\tfrac{1}{2}$만큼 머문다고 합시다. $\lambda = 1$, $W = \tfrac{1}{2}$이고 $L$의 시간 평균은 $\tfrac{1}{2}$입니다. 그러나 $L(t)$의 값은 언제나 $0$이거나 $1$이고 $\tfrac{1}{2}$인 순간은 없습니다. 리틀의 법칙은 긴 시간의 평균에 관한 식입니다.
:::

:::remark[(2)와 (3)의 평균은 뜻이 다르다]
(2)의 평균은 한 기록을 오래 지켜본 시간 평균이고, (3)의 평균은 정상분포에 대한 기댓값입니다. 두 식의 모양이 같다는 것만 (3)에서 확인했습니다. M/M/1 대기행렬의 거의 모든 경로에서 (2)의 두 극한이 있고 그 값이 정상분포의 기댓값이라는 것은 따로 보여야 하는 일이고, 이 항목은 그것을 말하지 않습니다.
:::

## 확인 질문

:::check[카페에 손님이 평균 $20$명 있고 한 시간에 $40$명이 온다. 손님은 평균 얼마나 머무는가?]
두 평균이 오래 지켜본 값이라면 $W = \tfrac{20}{40} = \tfrac{1}{2}$시간, 곧 $30$분입니다.
:::

:::check[늦게 온 손님이 먼저 떠나도 증명은 그대로 되는가?]
됩니다. 증명은 막대의 넓이만 더했고, 떠난 시각의 차례를 쓴 곳이 없습니다.
:::

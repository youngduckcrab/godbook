---
title: 횟수가 주어졌을 때의 도착
title_en: Arrivals Given the Count
aliases: [주어진 횟수 아래 도착 시각, 도착 시각의 조건부 분포, 균등한 점, conditional distribution of arrival times, order statistics property]
kind: theorem
field: probability
msc: ["60G55", "60C05"]
level: undergrad
summary: "포아송 과정에서 정해진 시각까지 일어난 횟수를 알 때, 도착들이 그 시간 구간에 서로 독립으로 고르게 던진 점들처럼 놓임을 증명한다. 구간마다의 도착 수는 다항분포를 따르고, 각 도착 시각의 조건부 확률은 비율에 관계없는 식으로 주어진다."
requires: [poisson-process, arrival-times-of-a-poisson-process, path-space-over-countable-times, events-with-determined-probability, poisson-distribution, multinomial-distribution, binomial-distribution, conditional-probability, laws-of-exponential-function]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "5.4절 Exercices, Exercice 5.1–5.4 (p.81)"
    checked: original
    note: "횟수를 알 때 도착이 어디에 놓이는지를 묻는 물음들이 들어 있다. 예시 '한 시간에 세 명이 왔을 때'와 '두 명일 때 첫 손님의 시각'은 두 명이 왔을 때 처음 이십 분에 둘 다, 또는 하나라도 왔을 확률을 묻는 Exercice 5.1 과 같은 발상이다. Exercice 5.2 의 3번과 4번, 5.3 의 3번, 5.4 의 3번과 4번도 횟수를 알 때의 조건부 확률을 묻는다. 이 항목은 여러 구간의 도착 수와 도착 시각 모두의 조건부 확률을 일반의 꼴로 구한다. 조건부 확률은 이 사이트의 틀에서 확률이 정해지는 사건의 확률의 비로 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P_{\lambda,\mathcal{T}}$는 [[poisson-process|포아송 과정]], 이진 시각의 집합 $D$, 도착 시각 $T_n$, 실수 시각의 횟수 $\overline{N}_t$는 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. 다항분포 $\operatorname{mult}_{n,p}$는 [[multinomial-distribution|다항분포]], 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. $\lambda$는 양의 실수, $\mathcal{T}$는 $D \subseteq \mathcal{T}$이고 $0$ 이상인 실수로 된 가산집합, $P = P_{\lambda,\mathcal{T}}$이다.

**조건부 확률.** $E$와 $H$의 확률이 정해지고 $P(H) > 0$이면
$$
P(E \mid H) = \frac{P(E \cap H)}{P(H)}
$$
로 쓰고 $H$가 주어졌을 때 $E$의 **조건부 확률**이라 한다. 이산 확률공간의 [[conditional-probability|조건부 확률]]과 같은 꼴이다.

아래에서 $t$는 양의 실수, $n$은 자연수이고 $H = \{\overline{N}_t = n\}$이다. $P(H) = \psi_{\lambda t}(n) > 0$이다. $t \in \mathcal{T}$이면 거의 확실히 $\overline{N}_t = N_t$이다. 다음이 성립한다.

1. (구간마다의 도착 수) $0 = s_0 < s_1 < \dots < s_k = t$가 실수이고($k \ge 1$) $a_1, \dots, a_k$가 합이 $n$인 $0$ 이상인 정수라 하자. $p_j = \dfrac{s_j - s_{j-1}}{t}$로 두면
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{j=1}^{k} \{\overline{N}_{s_j} - \overline{N}_{s_{j-1}} = a_j\} \Bigm| H\Bigr) \\
   &\ = \frac{n!}{a_1! \cdots a_k!}\,p_1^{a_1} \cdots p_k^{a_k} \\
   &\ = \operatorname{mult}_{n,p}(a_1, \dots, a_k)
   \end{aligned}
   $$
   이다.
2. (고르게 던진 점과의 비교) (1)의 확률은, 서로 독립인 $n$개의 점이 저마다 확률 $p_j$로 $j$번째 구간 $(s_{j-1}, s_j]$를 고를 때 모든 $j$에서 $j$번째 구간을 고른 점이 꼭 $a_j$개일 확률과 같다. $p_j$는 그 구간의 길이가 전체 $t$에서 차지하는 비율이고, 이 확률은 $\lambda$에 따르지 않는다.
3. ($i$번째 도착 시각) $1 \le i \le n$이고 $0 \le s \le t$이면
   $$
   \begin{aligned}
   &P(T_i \le s \mid H) \\
   &\ = \sum_{j=i}^{n} C(n, j) \Bigl(\frac{s}{t}\Bigr)^{j} \Bigl(1 - \frac{s}{t}\Bigr)^{n-j}
   \end{aligned}
   $$
   이다. 특히 $P(T_1 > s \mid H) = \bigl(1 - \frac{s}{t}\bigr)^n$이고 $P(T_n \le s \mid H) = \bigl(\frac{s}{t}\bigr)^n$이다. $n = 1$이면 $P(T_1 \le s \mid H) = \frac{s}{t}$이다.
4. (모든 도착 시각) $0 \le c_1 < d_1 \le c_2 < d_2 \le \dots \le c_n < d_n \le t$가 실수이면
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{i=1}^{n} \{c_i < T_i \le d_i\} \Bigm| H\Bigr) \\
   &\quad = \frac{n!}{t^n} \prod_{i=1}^{n} (d_i - c_i)
   \end{aligned}
   $$
   이다.
:::

:::english
Path spaces are as in the entry on path space over countably many times, and events with determined probability as in the entry on events with determined probability. $P_{\lambda,\mathcal{T}}$ is as in the entry on the Poisson process; the set $D$ of dyadic times, the arrival times $T_n$ and the counts $\overline{N}_t$ at real times are as in the entry on jumps and arrival times of a Poisson process. The multinomial distribution $\operatorname{mult}_{n,p}$ is that of the entry on the multinomial distribution, and the binomial distribution $b_{n,p}$ that of the entry on the Bernoulli and binomial distributions. $\lambda$ is a positive real number, $\mathcal{T}$ is a countable set of real numbers at least $0$ with $D \subseteq \mathcal{T}$, and $P = P_{\lambda,\mathcal{T}}$.

**Conditional probability.** If the probabilities of $E$ and $H$ are determined and $P(H) > 0$, we write
$$
P(E \mid H) = \frac{P(E \cap H)}{P(H)}
$$
and call it the **conditional probability** of $E$ given $H$. It has the same form as the conditional probability on a discrete probability space.

Below, $t$ is a positive real number, $n$ is a natural number and $H = \{\overline{N}_t = n\}$. We have $P(H) = \psi_{\lambda t}(n) > 0$. If $t \in \mathcal{T}$, then almost surely $\overline{N}_t = N_t$. The following hold.

1. (Numbers of arrivals in intervals) Let $0 = s_0 < s_1 < \dots < s_k = t$ be real numbers ($k \ge 1$) and let $a_1, \dots, a_k$ be integers at least $0$ with sum $n$. Putting $p_j = \dfrac{s_j - s_{j-1}}{t}$, we have
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{j=1}^{k} \{\overline{N}_{s_j} - \overline{N}_{s_{j-1}} = a_j\} \Bigm| H\Bigr) \\
   &\ = \frac{n!}{a_1! \cdots a_k!}\,p_1^{a_1} \cdots p_k^{a_k} \\
   &\ = \operatorname{mult}_{n,p}(a_1, \dots, a_k).
   \end{aligned}
   $$
2. (Comparison with points thrown uniformly) The probability in (1) equals the probability that, when $n$ independent points each choose the $j$-th interval $(s_{j-1}, s_j]$ with probability $p_j$, exactly $a_j$ points choose the $j$-th interval for every $j$. Here $p_j$ is the proportion of the length of that interval in the whole length $t$, and the probability does not depend on $\lambda$.
3. (The $i$-th arrival time) If $1 \le i \le n$ and $0 \le s \le t$, then
   $$
   \begin{aligned}
   &P(T_i \le s \mid H) \\
   &\ = \sum_{j=i}^{n} C(n, j) \Bigl(\frac{s}{t}\Bigr)^{j} \Bigl(1 - \frac{s}{t}\Bigr)^{n-j}.
   \end{aligned}
   $$
   In particular $P(T_1 > s \mid H) = \bigl(1 - \frac{s}{t}\bigr)^n$ and $P(T_n \le s \mid H) = \bigl(\frac{s}{t}\bigr)^n$. If $n = 1$, then $P(T_1 \le s \mid H) = \frac{s}{t}$.
4. (All arrival times) If $0 \le c_1 < d_1 \le c_2 < d_2 \le \dots \le c_n < d_n \le t$ are real numbers, then
   $$
   \begin{aligned}
   &P\Bigl(\bigcap_{i=1}^{n} \{c_i < T_i \le d_i\} \Bigm| H\Bigr) \\
   &\quad = \frac{n!}{t^n} \prod_{i=1}^{n} (d_i - c_i).
   \end{aligned}
   $$
:::

## 직관

한 시간 동안 손님이 꼭 한 명 왔다는 것만 안다고 합시다. 그 손님은 언제 왔을까요? 어느 십 분이든 온 손님의 수의 분포가 같으므로 특별히 그럴듯한 때가 없습니다. 답은 "한 시간 가운데 아무 때나 고르게"입니다. (3)의 마지막 문장이 이것입니다.

손님이 $n$명이면 시간 구간 위에 점 $n$개를 서로 상관없이 고르게 던진 것과 같습니다. 던진 점들을 왼쪽부터 읽으면 도착 시각이 됩니다. (4)에 곱해진 $n!$은 어느 점이 첫째가 되는지를 가리지 않아서 생깁니다. 이름표가 붙은 점 $n$개가 정해진 구간들에 하나씩 드는 방법이 $n!$가지이기 때문입니다.

비율 $\lambda$가 사라지는 것이 눈에 띕니다. 비율은 손님이 몇 명 올지에만 영향을 줍니다. 몇 명이 왔는지를 이미 알면, 언제 왔는지는 비율에 대해 아무것도 더 알려 주지 않습니다.

## 증명

:::idea
서로 독립인 증분의 확률의 곱을 전체 횟수의 확률로 나누면 지수함수와 $\lambda$가 모두 약분되고 다항분포의 식이 남는다. 도착 시각에 관한 사건은 구간마다의 도착 수에 관한 사건으로 바꾼다.
:::

:::hint
(4)에서 $H$ 위에서는 $t$까지의 도착이 모두 $n$개이다. $n$개의 도착이 서로 만나지 않는 구간 $(c_i, d_i]$에 차례로 하나씩 들면 그 밖에는 도착이 없다.
:::

:::proof
[[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]과 [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "도착의 (n)", "사건의 (n)"으로 인용한다. 도착의 (3)에서 $\mathcal{T}^{*} = \{0, t\}$로 두면 $P(H) = \psi_{\lambda t}(n)$이고, $\lambda t > 0$이므로 양수이다([[poisson-distribution|포아송분포]]의 (1)).

**(1)** $\Delta_j = s_j - s_{j-1}$로 쓴다. 도착의 (3)에서 $\mathcal{T}^{*} = \{s_0, \dots, s_k\}$로 두면 $(\overline{N}_{s})_{s \in \mathcal{T}^{*}}$은 비율이 $\lambda$인 포아송 과정이다. $a_j$의 합이 $n$이므로 거의 확실히 성립하는 $\overline{N}_0 = 0$ 아래에서 모든 증분이 $a_j$이면 $\overline{N}_t = n$이다. 따라서 [[poisson-process|포아송 과정]]의 (2)의 (iii)에 의해 교집합의 확률은
$$
\begin{aligned}
&\prod_{j=1}^{k} \frac{\exp(-\lambda\Delta_j)\,(\lambda\Delta_j)^{a_j}}{a_j!} \\
&\quad = \exp(-\lambda t)\,\lambda^n \prod_{j=1}^{k} \frac{\Delta_j^{a_j}}{a_j!}
\end{aligned}
$$
이다. $\sum_{j=1}^{k} \Delta_j = t$이고 [[laws-of-exponential-function]]의 (1)을 썼다. 이것을 $\psi_{\lambda t}(n) = \exp(-\lambda t)\,\lambda^n t^n/n!$으로 나누고 $t^n = t^{a_1} \cdots t^{a_k}$을 나누어 넣으면 구하는 등식이다.

**(2)** 점 $n$개가 고른 구간의 번호를 $X_1, \dots, X_n$이라 하면 서로 독립이고 모두 $(\{1, \dots, k\}, p)$를 따르므로, [[multinomial-distribution|다항분포]]의 (2)에 의해 도수 벡터가 $(a_1, \dots, a_k)$일 확률이 $\operatorname{mult}_{n,p}(a_1, \dots, a_k)$이다.

**(3)** $\{T_i \le s\}$는 $\{\overline{N}_s \ge i\}$이다. $0 < s < t$이면 (1)에서 $k = 2$, $s_1 = s$, $a_1 = j$로 두어 $P(\overline{N}_s = j \mid H) = C(n, j)\bigl(\frac{s}{t}\bigr)^j\bigl(1 - \frac{s}{t}\bigr)^{n-j}$이고(다항분포의 (5)), $H$ 위에서 거의 확실히 $\overline{N}_s \le n$이므로 $i \le j \le n$에 걸쳐 더한다. $s = 0$이면 왼쪽은 도착의 (4)에 의해 $0$이고, $i \ge 1$이므로 오른쪽도 $0$이다. $s = t$이면 왼쪽은 $1$이고 오른쪽은 $j = n$인 항만 남아 $1$이다. $i = 1$이면 $j = 0$인 항을 뺀 것이고($\sum_{j=0}^{n}$은 $1$이다), $i = n$이면 $j = n$인 항 하나이다.

**(4)** $H$ 위에서 다음 둘이 같음을 보인다.
- 모든 $i$에서 $c_i < T_i \le d_i$이다.
- 모든 $i$에서 $\overline{N}_{d_i} - \overline{N}_{c_i} = 1$이다.

$\overline{N}_{d_i} - \overline{N}_{c_i}$는 $(c_i, d_i]$에 든 도착 시각의 개수이고, $H$ 위에서 $(0, t]$에 든 도착 시각은 $T_1 < \dots < T_n$의 $n$개이다. 구간 $(c_i, d_i]$들은 서로소이고 $n$개이다. 첫째가 성립하면 구간마다 도착 시각이 하나 이상 있고 모두 $n$개이므로 꼭 하나씩이다. 둘째가 성립하면 $n$개의 도착 시각이 구간마다 하나씩 들고, 구간들이 왼쪽부터 차례로 놓여 있으므로 $i$번째 도착 시각은 $i$번째 구간에 든다. 어느 쪽이든 $(0, t]$에서 이 구간들을 뺀 곳에는 도착 시각이 없다. 이제 $0$, $t$와 모든 $c_i$, $d_i$를 크기순으로 늘어놓아 $s_0 < \dots < s_k$라 하면, 이웃한 두 점 사이의 구간은 어떤 $(c_i, d_i]$이거나 이 구간들과 만나지 않는다. (1)을 앞의 구간에서 $a_j = 1$, 뒤의 구간에서 $a_j = 0$으로 쓰면 확률은 $n! \prod_{i=1}^{n} \frac{d_i - c_i}{t}$이다.
:::

## 예시와 반례

:::example[한 시간에 세 명이 왔을 때]
비율이 얼마이든, 한 시간 동안 손님이 꼭 세 명 왔다는 것을 안다고 합시다. 처음 이십 분에 한 명, 나머지 사십 분에 두 명이 왔을 확률은 (1)에 의해 $\tfrac{3!}{1!\,2!} \cdot \tfrac{1}{3} \cdot (\tfrac{2}{3})^2 = \tfrac{4}{9}$입니다. 첫 손님이 반 시간 뒤에야 왔을 확률은 (3)에 의해 $(\tfrac{1}{2})^3 = \tfrac{1}{8}$입니다. 세 명이 이십 분마다 한 명씩 왔을 확률은 (4)에 의해 $3! \cdot (\tfrac{1}{3})^3 = \tfrac{2}{9}$입니다.
:::

:::example[두 명일 때 첫 손님의 시각]
한 시간에 두 명이 왔을 때 $P(T_1 \le s \mid H) = 1 - (1 - s)^2$이고 $P(T_2 \le s \mid H) = s^2$입니다. $s = \tfrac{1}{2}$에서 각각 $\tfrac{3}{4}$과 $\tfrac{1}{4}$입니다. 고르게 던진 두 점 가운데 왼쪽 것은 왼쪽으로, 오른쪽 것은 오른쪽으로 치우칩니다. 하나하나의 도착 시각은 고르게 퍼져 있지 않고, 차례를 잊은 두 점이 고르게 퍼져 있습니다.
:::

:::counterexample[정해진 시각 뒤의 일을 물으면]
시각 $t$까지의 횟수를 알아도 $t$ 뒤의 일의 확률에서는 $\lambda$가 사라지지 않습니다. $H = \{\overline{N}_t = n\}$이고 $s > 0$이면 증분이 서로 독립이므로 $P(\overline{N}_{t+s} - \overline{N}_t = 0 \mid H) = \exp(-\lambda s)$이고, 이 값은 비율에 따라 달라집니다. (1)–(4)는 모두 $t$까지의 도착에 관한 것입니다.
:::

:::counterexample[둘씩 짝지어 오는 손님]
$(M_t)$를 비율이 $\lambda$인 포아송 과정의 두 배라 합시다. $M_1 = 2$라는 것을 알면 두 손님은 같은 순간에 왔고, 처음 반 시간에 꼭 한 명이 왔을 확률은 $0$입니다. 두 점을 서로 독립으로 고르게 던졌다면 그 확률은 $\tfrac{1}{2}$입니다. 증분이 서로 독립이고 시간의 길이에만 달려 있다는 것만으로는 (1)이 나오지 않습니다.
:::

## 확인 질문

:::check[$n = 0$이면 무엇을 말할 수 있는가?]
$\{\overline{N}_t = 0\}$이 주어지면 $t$까지 도착이 없으므로 모든 구간의 도착 수가 $0$이고, (1)의 식도 빈 곱과 $0! = 1$로 $1$이 됩니다. 도착 시각에 관해서는 $T_1 > t$라는 것 말고 새로 알게 되는 것이 없습니다.
:::

:::check[(3)에서 $n = 2$일 때 $P(T_1 \le s \mid H) + P(T_2 \le s \mid H)$는 얼마인가? 왜 그런가?]
$u = s/t$라 하면 $(1 - (1-u)^2) + u^2 = 2u$입니다. 고르게 던진 두 점 가운데 $s$ 이하인 것의 개수의 평균이 $2u$이고, 그 개수는 $T_1 \le s$이면 하나, $T_2 \le s$이면 또 하나를 센 것이기 때문입니다.
:::

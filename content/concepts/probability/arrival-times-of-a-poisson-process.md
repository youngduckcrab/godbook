---
title: 포아송 과정의 뜀과 도착 시각
title_en: Jumps and Arrival Times of a Poisson Process
aliases: [셈 경로, 도착 시각, 이진 시각, 포아송 과정의 경로, arrival times, jump times, counting path]
kind: theorem
field: probability
msc: ["60G55"]
level: undergrad
summary: "비율이 양수인 포아송 과정의 거의 모든 경로가 한 번에 하나씩 뛰고, 유계인 시간 동안 유한 번만 뛰며, 정해 둔 가산 개의 시각에서는 뛰지 않음을 증명한다. n번째로 뛰는 순간인 도착 시각을 정하고, 모든 실수 시각까지의 횟수가 여전히 포아송분포를 따름을 보인다."
requires: [poisson-process, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, independent-coordinates-and-transfer, poisson-distribution, exponential-function, sequences-and-continuity, power-function-is-continuous, floor-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.1절 The Poisson process, Definition 5.1.1 (p.65), Definition 5.1.4 (p.67), Theorem 5.1.5의 증명 (pp.67–68)"
    checked: original
    note: "Definition 5.1.4 는 N_t = n 이 되는 t 의 하한으로 n 번째 도착 시각을 정한다. 계수 과정의 정의인 Definition 5.1.1 은 N_0 = 0 과 N_s ≤ N_t (s < t) 이다. 이 항목은 거의 모든 경로가 한 번에 하나씩 뛴다는 것을 증명하고, N_t ≥ n 이 되는 이진 시각의 하한으로 도착 시각을 정한다. Theorem 5.1.5 의 증명은 {n 번째 도착이 t 이하} 와 {N_t ≥ n} 이 같은 사건임을 쓰고, 이 항목의 (2)의 (ii)와 (4)가 그것에 해당한다."
  - ref: berglund-processus-aleatoires
    loc: "5장 머리말의 식 (5.0.2), (5.0.3) (p.75); 5.1절, Définition 5.1.1 (p.76), Théorème 5.1.3의 증명 (pp.77–78)"
    checked: original
    note: "도착 시각의 열과 횟수의 함수가 서로를 정한다는 것이 머리말의 두 식이다. (5.0.3)은 N_t ≥ n 이 되는 t 의 하한으로 n 번째 도착 시각을 적는다. Théorème 5.1.3 의 증명은 구간을 같은 길이의 칸으로 나누고 어떤 칸에 둘 이상 들 확률이 0 으로 간다는 것을 쓴다. (1)의 증명이 같은 칸 나누기를 쓰되 칸의 폭을 2^{-m} 으로 둔다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
포아송 과정의 확률 $P_{\lambda,\mathcal{T}}$, 비율, 좌표 $N_t$, 다른 경로 공간에서 나타난 포아송 과정은 [[poisson-process|포아송 과정]]의 것이고, $\psi_a$는 [[poisson-distribution|포아송분포]]의 것이다. 경로 공간은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다.

$D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$의 원소를 **이진 시각**이라 한다. $\mathcal{T}$는 $D \subseteq \mathcal{T}$이고 $0$ 이상인 실수로 된 가산집합, $\lambda$는 양의 실수이고 $P = P_{\lambda,\mathcal{T}}$이다. 실수 $t \ge 0$과 $m \in \mathbb{Z}_{\ge 0}$에 대하여 $t$보다 큰 $2^{-m}$의 정수배 가운데 가장 작은 것을 $t^{+}_m$으로, $t > 0$일 때 $t$보다 작은 $2^{-m}$의 정수배 가운데 가장 큰 것을 $t^{-}_m$으로 쓴다. 둘 다 이진 시각이고 $t < t^{+}_m \le t + 2^{-m}$, $t - 2^{-m} \le t^{-}_m < t$이다.

**셈 경로.** 경로 $x : \mathcal{T} \to \mathbb{Z}_{\ge 0}$이 다음을 모두 만족할 때 **셈 경로**(counting path)라 한다.

- (a) $x(0) = 0$이고, $s \le t$인 모든 $s, t \in \mathcal{T}$에서 $x(s) \le x(t)$이다.
- (b) 자연수 $K$마다 $m \in \mathbb{Z}_{\ge 0}$이 있어, $1 \le k \le K2^m$인 모든 정수 $k$에서 $x(k/2^m) - x((k-1)/2^m) \le 1$이다.
- (c) 자연수 $n$마다 $x(k) \ge n$인 자연수 $k$가 있다.
- (d) $t \in \mathcal{T}$마다 $x(t^{+}_m) = x(t)$인 $m$이 있고, $t > 0$이면 $x(t^{-}_m) = x(t)$인 $m$도 있다.

**도착 시각.** $T_0(x) = 0$으로 둔다. 자연수 $n$에 대하여, $x$가 셈 경로이면
$$
T_n(x) = \inf\{s \in D : x(s) \ge n\}
$$
으로, 아니면 $T_n(x) = n$으로 정하고 $n$번째 **도착 시각**(arrival time)이라 한다. 모든 실수 $t \ge 0$에 대하여
$$
\overline{N}_t(x) = \bigl|\{n \in \mathbb{N} : T_n(x) \le t\}\bigr|
$$
로 쓴다. 이 집합은 (2)에 의해 유한하다.

다음이 성립한다.

1. (거의 모든 경로) 거의 확실히 $x$는 셈 경로이다.
2. (셈 경로의 모양) $x$가 셈 경로라 하고 $T_n = T_n(x)$로 쓰자.
   - (i) $0 = T_0 < T_1 < T_2 < \cdots$이고, 어떤 실수 $R$에 대해서도 $T_n \le R$인 $n$은 유한 개이다. $n \ge 1$이면 $T_n \notin \mathcal{T}$이다.
   - (ii) $t \in \mathcal{T}$이고 $n \in \mathbb{N}$이면, $x(t) \ge n$인 것은 정확히 $T_n \le t$일 때이고, 또 정확히 $T_n < t$일 때이다. 따라서 모든 $t \in \mathcal{T}$에서 $x(t) = \overline{N}_t(x)$이다.
   - (iii) 실수 $t \ge 0$과 $j \in \mathbb{Z}_{\ge 0}$에 대하여, $\overline{N}_t(x) = j$인 것은 정확히 $T_j \le t < T_{j+1}$일 때이다. 이때 $t < s < T_{j+1}$인 모든 $s \in \mathcal{T}$에서 $x(s) = j$이다. 특히 $\overline{N}_t(x)$는 $m$이 충분히 클 때의 $x(t^{+}_m)$이다.
3. (모든 실수 시각의 횟수) $\mathcal{T}^{*}$가 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}^{*}$이면, $(\overline{N}_t)_{t \in \mathcal{T}^{*}}$은 비율이 $\lambda$인 포아송 과정이다. $\mathcal{T}^{*} \subseteq \mathcal{T}$라고는 가정하지 않는다. 거의 확실히 모든 $t \in \mathcal{T}$에서 $\overline{N}_t = N_t$이다.
4. (도착 시각의 확률) $n$이 자연수이고 $t \ge 0$이 실수이면 $\{T_n > t\}$와 $\{T_n = t\}$의 확률이 정해지고
   $$
   \begin{gathered}
   P(T_n > t) = \sum_{j=0}^{n-1} \psi_{\lambda t}(j), \\
   P(T_n = t) = 0
   \end{gathered}
   $$
   이다. 순서쌍 $(n, t)$의 가산집합 $K$가 정해져 있으면 $(\{T_n > t\})_{(n,t) \in K}$의 급수 표현의 족이 정해진다.
5. (긴 시간의 평균) 거의 모든 $x$에서, 실수 $t$가 커질 때 $\tfrac{1}{t}\overline{N}_t(x)$는 $\lambda$로, $n$이 커질 때 $\tfrac{1}{n}T_n(x)$는 $\tfrac{1}{\lambda}$로 수렴한다.
6. (다른 경로 공간에서) $(M_t)_{t \in \mathcal{T}}$가 확률 $P'$에 대하여 비율이 $\lambda$인 포아송 과정이고 $\Phi(y)(t) = M_t(y)$라 하자. $T_n \circ \Phi$를 $(M_t)$의 $n$번째 도착 시각이라 한다. (1)–(5)의 거의 확실히 성립하는 조건과 확률의 등식은 $x$를 $\Phi(y)$로, $P$를 $P'$으로 바꾸어도 성립한다.
:::

:::english
The probability $P_{\lambda,\mathcal{T}}$ of the Poisson process, the rate, the coordinates $N_t$ and Poisson processes on other path spaces are as in the entry on the Poisson process, and $\psi_a$ as in the entry on the Poisson distribution. Path spaces are as in the entry on path space over countably many times, families of series representations as in the entry on expectation on a path space, and events with determined probability and "almost surely" as in the entry on events with determined probability.

The elements of $D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$ are called **dyadic times**. $\mathcal{T}$ is a countable set of real numbers at least $0$ with $D \subseteq \mathcal{T}$, $\lambda$ is a positive real number, and $P = P_{\lambda,\mathcal{T}}$. For real $t \ge 0$ and $m \in \mathbb{Z}_{\ge 0}$ let $t^{+}_m$ be the least integer multiple of $2^{-m}$ greater than $t$, and, when $t > 0$, let $t^{-}_m$ be the greatest integer multiple of $2^{-m}$ less than $t$. Both are dyadic times, and $t < t^{+}_m \le t + 2^{-m}$, $t - 2^{-m} \le t^{-}_m < t$.

**Counting paths.** A path $x : \mathcal{T} \to \mathbb{Z}_{\ge 0}$ is called a **counting path** if it satisfies all of the following.

- (a) $x(0) = 0$, and $x(s) \le x(t)$ for all $s, t \in \mathcal{T}$ with $s \le t$.
- (b) For each natural number $K$ there is $m \in \mathbb{Z}_{\ge 0}$ such that $x(k/2^m) - x((k-1)/2^m) \le 1$ for all integers $k$ with $1 \le k \le K2^m$.
- (c) For each natural number $n$ there is a natural number $k$ with $x(k) \ge n$.
- (d) For each $t \in \mathcal{T}$ there is $m$ with $x(t^{+}_m) = x(t)$ and, if $t > 0$, also $m$ with $x(t^{-}_m) = x(t)$.

**Arrival times.** Put $T_0(x) = 0$. For a natural number $n$, if $x$ is a counting path, put
$$
T_n(x) = \inf\{s \in D : x(s) \ge n\};
$$
otherwise put $T_n(x) = n$. This is called the $n$-th **arrival time**. For every real $t \ge 0$ write
$$
\overline{N}_t(x) = \bigl|\{n \in \mathbb{N} : T_n(x) \le t\}\bigr|.
$$
This set is finite by (2).

The following hold.

1. (Almost every path) Almost surely $x$ is a counting path.
2. (The shape of a counting path) Let $x$ be a counting path and write $T_n = T_n(x)$.
   - (i) $0 = T_0 < T_1 < T_2 < \cdots$, and for every real number $R$ there are only finitely many $n$ with $T_n \le R$. If $n \ge 1$, then $T_n \notin \mathcal{T}$.
   - (ii) For $t \in \mathcal{T}$ and $n \in \mathbb{N}$, $x(t) \ge n$ exactly when $T_n \le t$, and also exactly when $T_n < t$. Hence $x(t) = \overline{N}_t(x)$ for all $t \in \mathcal{T}$.
   - (iii) For real $t \ge 0$ and $j \in \mathbb{Z}_{\ge 0}$, $\overline{N}_t(x) = j$ exactly when $T_j \le t < T_{j+1}$. In this case $x(s) = j$ for all $s \in \mathcal{T}$ with $t < s < T_{j+1}$. In particular $\overline{N}_t(x)$ is the value of $x(t^{+}_m)$ for sufficiently large $m$.
3. (Counts at all real times) If $\mathcal{T}^{*}$ is a countable set of real numbers at least $0$ with $0 \in \mathcal{T}^{*}$, then $(\overline{N}_t)_{t \in \mathcal{T}^{*}}$ is a Poisson process with rate $\lambda$. It is not assumed that $\mathcal{T}^{*} \subseteq \mathcal{T}$. Almost surely $\overline{N}_t = N_t$ for all $t \in \mathcal{T}$.
4. (Probabilities of arrival times) If $n$ is a natural number and $t \ge 0$ is a real number, the probabilities of $\{T_n > t\}$ and $\{T_n = t\}$ are determined and
   $$
   \begin{gathered}
   P(T_n > t) = \sum_{j=0}^{n-1} \psi_{\lambda t}(j), \\
   P(T_n = t) = 0.
   \end{gathered}
   $$
   If a countable set $K$ of ordered pairs $(n, t)$ is given, a family of series representations of $(\{T_n > t\})_{(n,t) \in K}$ is determined.
5. (Long-run averages) For almost every $x$, $\tfrac{1}{t}\overline{N}_t(x)$ converges to $\lambda$ as the real number $t$ grows, and $\tfrac{1}{n}T_n(x)$ converges to $\tfrac{1}{\lambda}$ as $n$ grows.
6. (On other path spaces) Let $(M_t)_{t \in \mathcal{T}}$ be a Poisson process with rate $\lambda$ with respect to a probability $P'$, and let $\Phi(y)(t) = M_t(y)$. We call $T_n \circ \Phi$ the $n$-th arrival time of $(M_t)$. The conditions holding almost surely and the equalities of probabilities in (1)–(5) remain true with $x$ replaced by $\Phi(y)$ and $P$ by $P'$.
:::

## 직관

계수기의 숫자만 가끔 들여다보는 사람이 있다고 합시다. 처음에는 한 시간마다, 다음에는 반 시간마다, 그다음에는 십오 분마다 봅니다. 숫자가 $3$에서 $4$로 바뀌었다면 네 번째 손님은 그 사이에 왔습니다. 들여다보는 간격을 계속 반으로 줄이면 네 번째 손님이 온 순간이 한 점으로 좁혀집니다. 이 점이 $T_4$입니다.

이렇게 하려면 경로가 얌전해야 합니다. 두 손님이 정확히 같은 순간에 오면 간격을 아무리 줄여도 숫자가 한 번에 둘 늘고, 짧은 시간에 손님이 끝없이 몰려오면 순서를 매길 수 없습니다. 포아송 과정의 확률은 이런 일이 거의 확실히 없다는 것을 알려 줍니다. 폭이 $h$인 칸에 둘 이상 올 확률은 $h^2$ 정도인데 칸의 수는 $1/h$ 정도여서, 모두 더해도 $h$ 정도로 작아지기 때문입니다.

도착 시각은 연속으로 퍼져 있어서 미리 정해 둔 시각 하나에 꼭 맞을 확률이 $0$입니다. 시각을 가산 개 정해 두어도 마찬가지입니다. 그래서 $\mathcal{T}$에 넣지 않은 시각에서 세어도 횟수의 확률은 달라지지 않습니다.

## 증명

:::idea
칸의 폭을 $2^{-m}$으로 두고 "둘 이상 뛴 칸이 있다", "$t$ 바로 옆 칸에서 뛰었다"의 확률이 $0$으로 가는 것을 본다. 셈 경로에서는 도착 시각의 성질이 확률 없이 나온다. 실수 시각의 횟수는 바로 뒤의 이진 시각의 횟수의 극한이다.
:::

:::hint
(1)의 (b)에서 폭 $2^{-m}$인 칸 $K2^m$개 가운데 증분이 $2$ 이상인 것이 있을 확률을 [[poisson-process|포아송 과정]]의 (2)의 (ii)로 위에서 눌러 보자.
:::

:::hint
$T_n = T_{n+1} = \tau$라면 $\tau$를 품은 칸은 아무리 좁아도 증분이 $2$ 이상이다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)", "극한의 (n)", "옮기기의 (n)"으로, [[poisson-process|포아송 과정]]의 번호를 "과정의 (n)"으로 인용한다. $\mathcal{C} = \mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$으로 쓴다. $t^{+}_m = (\lfloor 2^m t \rfloor + 1)/2^m$이고 $t^{-}_m = -(\lfloor -2^m t \rfloor + 1)/2^m$이다([[floor-function|바닥 함수]]의 (1)). $2^{-m}$의 정수배는 $2^{-m-1}$의 정수배이므로 $t^{+}_{m+1} \le t^{+}_m$, $t^{-}_{m+1} \ge t^{-}_m$이다. $D$는 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$의 상이므로 가산이다.

**(1)** 네 조건이 저마다 거의 확실히 성립함을 보이면 된다. (a)는 과정의 (4)이다. (c)는 과정의 (6)에서 나온다. $\lambda > 0$이므로 거의 확실히 큰 자연수 $k$에서 $x(k) \ge \tfrac{\lambda}{2}k$이다.

(b) $E_{K,m}$을 $1 \le k \le K2^m$인 어떤 $k$에서 $N_{k/2^m} - N_{(k-1)/2^m} \ge 2$인 집합이라 하자. $E_{K,m} \in \mathcal{C}$이고 과정의 (2)의 (ii)에 의해
$$
P(E_{K,m}) \le K2^m \cdot \frac{(\lambda 2^{-m})^2}{2} = \frac{K\lambda^2}{2^{m+1}}
$$
이다. $\bigcap_{m \ge 0} E_{K,m}$의 확률은 정해지고(사건의 (3)의 (i)) 모든 $P(E_{K,m})$ 이하이므로 $0$이다. 이 교집합들의 급수 표현의 족은 $K$에 걸쳐 정해지므로(사건의 (4)의 (iv)) 사건의 (4)의 (ii)에 의해 $K$에 걸친 합집합의 확률도 $0$이다. 그 밖에서 (b)가 성립한다.

(d) $t \in \mathcal{T}$에 대하여 $\{N_{t^{+}_m} \ne N_t\}$와 $\{N_{t^{-}_m} \ne N_t\}$의 확률은 과정의 (2)의 (i), (ii)에 의해 $\lambda 2^{-m}$ 이하이다. 따라서 $m$에 걸친 교집합의 확률은 $0$이고, $\mathcal{T}$가 가산이므로 (b)에서와 같이 $t$에 걸친 합집합의 확률도 $0$이다.

**(2)** $x$를 셈 경로라 하자. (c)에 의해 하한을 잡는 집합은 공집합이 아니고, $n$이 커지면 작아지므로 $T_n \le T_{n+1}$이다. $s \in D$이고 $s > T_n$이면 $x(s) \ge n$이고, $s \in D$이고 $s < T_n$이면 $x(s) < n$이다.

(i) (d)를 $t = 0$에 쓰면 $x(2^{-m}) = 0$인 $m$이 있으므로 $T_1 \ge 2^{-m} > 0$이다. $n \ge 1$이고 $T_n = t \in \mathcal{T}$라 해 보자. (d)의 $m$으로 $x(t) = x(t^{+}_m)$이고 $t^{+}_m > T_n$이므로 $x(t) \ge n$이다. $t > 0$이므로 (d)의 다른 $m$으로 $x(t^{-}_m) = x(t) \ge n$인데 $t^{-}_m < T_n$이므로 모순이다. 따라서 $T_n \notin \mathcal{T}$이다. $n \ge 1$이고 $T_n = T_{n+1} = \tau$라 해 보자. $K > \tau$인 자연수 $K$에 (b)를 써서 $m$을 잡는다. $\tau \notin D$이므로 $(k-1)/2^m < \tau < k/2^m$인 정수 $k$가 있고 $1 \le k \le K2^m$이다. $x((k-1)/2^m) \le n - 1$이고 $x(k/2^m) \ge n + 1$이므로 증분이 $2$ 이상이어서 모순이다. 끝으로 $s > R$인 $s \in D$를 잡으면 $T_n \le R$일 때 $n \le x(s)$이므로 그런 $n$은 유한 개이다.

(ii) $T_n \le t$이면 (i)에 의해 $T_n < t$이고, $T_n < s < t$인 $s \in D$에서 $n \le x(s) \le x(t)$이다. 그런 $s$로는 $m$이 클 때의 $t^{-}_m$을 잡으면 된다. 거꾸로 $x(t) \ge n$이면 모든 $m$에서 $x(t^{+}_m) \ge n$이므로 $T_n \le t^{+}_m \le t + 2^{-m}$이고, 따라서 $T_n \le t$이다. $T_1 < T_2 < \cdots$이므로 $T_n \le t$인 $n$의 개수는 $x(t)$이다.

(iii) 첫 문장은 도착 시각이 늘어난다는 것에서 나온다. $t < s < T_{j+1}$이고 $s \in \mathcal{T}$이면 $T_j \le t < s$이므로 (ii)에 의해 $x(s) = j$이다. $m$이 크면 $t^{+}_m < T_{j+1}$이다.

$x$가 셈 경로가 아니면 $T_n(x) = n$이므로 $\overline{N}_t(x) = \lfloor t \rfloor$이고, 어느 경우에나 $\overline{N}_t(x)$는 $\mathbb{Z}_{\ge 0}$의 원소이며 $\{T_n \le t\} = \{\overline{N}_t \ge n\}$이다.

**(3)** 마지막 문장은 (1)과 (2)의 (ii)이다. $t \in \mathcal{T}^{*}$, $a \in \mathbb{Z}_{\ge 0}$에 대하여 $\{N_{t^{+}_m} = a\} \in \mathcal{C}$이고, (2)의 (iii)에 의해 거의 확실히 모든 $t$와 $a$에서 그 지시함수는 $m$이 커질 때 $\{\overline{N}_t = a\}$의 지시함수로 수렴한다. $\mathcal{T}^{*} \times \mathbb{Z}_{\ge 0}$은 가산이고 지시함수는 $1$ 이하이므로, 극한의 (7)을 (5)의 가정으로 쓰면 $\{\overline{N}_t = a\}$들의 급수 표현의 족이 정해진다.

$F = \{t_0, \dots, t_n\} \subseteq \mathcal{T}^{*}$, $0 = t_0 < \dots < t_n$이고 $u : F \to \mathbb{Z}_{\ge 0}$이라 하자. $t_i$의 $(t_i)^{+}_m$을 $t_{i,m}$으로 쓰면, $m$이 클 때 $0 < t_{0,m} < t_{1,m} < \dots < t_{n,m}$이고 $t_{i,m}$은 $t_i$로 수렴한다. $u(t_0) \le \dots \le u(t_n)$이면 과정의 정의에 의해
$$
\begin{aligned}
&P\Bigl(\bigcap_{i=0}^{n} \{N_{t_{i,m}} = u(t_i)\}\Bigr) \\
&\ = \psi_{\lambda t_{0,m}}(u(0)) \\
&\quad \cdot \prod_{i=1}^{n} \psi_{\lambda(t_{i,m} - t_{i-1,m})}\bigl(u(t_i) - u(t_{i-1})\bigr)
\end{aligned}
$$
이고, 아니면 이 확률은 $0$이다. $\exp$와 거듭제곱 함수는 연속이므로([[exponential-function|지수함수]]의 (2), [[power-function-is-continuous]]의 (1)) $k$를 정하면 $a_m \to a$일 때 $\psi_{a_m}(k) \to \psi_a(k)$이다([[sequences-and-continuity]]의 (2)). $t_{0,m} \to 0$이고, $\psi_0(u(0))$은 $u(0) = 0$이면 $1$, 아니면 $0$이다. 따라서 $m$이 커질 때 위의 확률은 과정의 정의의 $\pi^{\lambda}_F(u)$로 수렴한다. 한편 극한의 (5)의 (ii)에 의해 그 극한은 $P\bigl(\bigcap_{i=0}^{n} \{\overline{N}_{t_i} = u(t_i)\}\bigr)$이다.

**(4)** $\{T_n > t\}$는 유한 개의 서로소인 사건 $\{\overline{N}_t = j\}$($0 \le j \le n - 1$)의 합집합이다. $K$에 나오는 $t$들과 $0$의 집합을 $\mathcal{T}^{*}$로 두면 (3)과 기댓값의 (5)의 (ii)에 의해 족이 정해지고, $P(\overline{N}_t = j) = \psi_{\lambda t}(j)$를 더하면 첫 등식이다. $t = 0$이면 $\{T_n = 0\}$은 공집합이다. $t > 0$이면 모든 $m$에서 $\{T_n = t\} \subseteq \{\overline{N}_t - \overline{N}_{t^{-}_m} \ge 1\}$이고, $\mathcal{T}^{*} = D \cup \{t\}$로 둔 (3)과 과정의 (2)의 (ii)에 의해 오른쪽의 확률은 $\lambda 2^{-m}$ 이하이다. 오른쪽 사건들은 $\{\overline{N}_t = a\} \cap \{\overline{N}_{t^{-}_m} = b\}$($a > b$)의 가산 합집합이므로 급수 표현의 족이 정해진다. $f_m = 0$과 이 사건들의 지시함수 $g_m$으로 끼우면(사건의 (5)의 (i)) $P(T_n = t) = 0$이다.

**(5)** 과정의 (6)에 의해 거의 확실히 자연수 $k$가 커질 때 $x(k)/k \to \lambda$이다. $t \ge 1$이고 $k = \lfloor t \rfloor$이면 $x(k) \le \overline{N}_t(x) \le x(k + 1)$이므로 과정의 (6)의 증명에서와 같이 $k\,x(k)/((k+1)k)$와 $x(k+1)/k$ 사이에 끼여 $\overline{N}_t(x)/t \to \lambda$이다. 셈 경로에서는 $\overline{N}_{T_n} = n$이고 $n$이 커질 때 $T_n$은 한없이 커지므로 $n/T_n \to \lambda$이고, $\lambda > 0$이므로 $T_n/n \to 1/\lambda$이다.

**(6)** 옮기기의 (3)의 (ii)와 (iii)이다. 과정의 정의에 적은 대로 $\Phi$는 그 가정을 만족하고, (3)에서 $\{\overline{N}_t \circ \Phi = a\}$들의 급수 표현의 족도 옮겨진다.
:::

## 예시와 반례

:::example[세 번째 손님을 기다리기]
비율이 $2$인 포아송 과정에서 시간의 단위가 한 시간이라 합시다. 세 번째 손님이 한 시간 안에 오지 않을 확률은 (4)에 의해
$$
\begin{aligned}
&\psi_2(0) + \psi_2(1) + \psi_2(2) \\
&\quad = 5e^{-2} \approx 0.677
\end{aligned}
$$
입니다. 한 시간에 평균 두 명이 오므로 세 번째 손님은 대개 한 시간 뒤에 옵니다.
:::

:::example[칸에서 도착 시각 읽기]
셈 경로 $x$에서 $x(\tfrac{3}{8}) = 1$이고 $x(\tfrac{4}{8}) = 2$라 합시다. (2)의 (ii)에 의해 $T_2 \le \tfrac{4}{8}$이고 $T_2 > \tfrac{3}{8}$입니다. 게다가 $T_2$는 이진 시각이 아니므로 $\tfrac{3}{8} < T_2 < \tfrac{4}{8}$입니다. 여기에 $x(\tfrac{7}{16}) = 1$이라는 것을 알면 $\tfrac{7}{16} < T_2 < \tfrac{8}{16}$입니다. 칸을 반으로 줄일 때마다 $T_2$를 두 배 정밀하게 압니다.
:::

:::counterexample[한순간에 둘을 뛰는 경로]
$x(s) = 0$($s < 1$), $x(s) = 2$($s \ge 1$)인 경로 $x$는 경로 공간의 원소이지만 셈 경로가 아닙니다. $s = 1$을 오른쪽 끝으로 하는 칸의 증분이 언제나 $2$이므로 (b)를 어깁니다. $1 \in \mathcal{T}$이고 모든 $m$에서 $x(1^{-}_m) = 0 \ne x(1)$이므로 (d)도 어깁니다. (1)은 이런 경로가 없다는 말이 아니라, 이런 경로 전체의 집합이 영집합이라는 말입니다.
:::

:::counterexample[시각을 도착에 맞추어 고르면]
(4)에 의해 실수 $t$를 하나 정하면 $P(T_1 = t) = 0$입니다. 그러나 모든 실수 $t > 0$에 걸친 $\{T_1 = t\}$의 합집합은 전체입니다. 시각을 가산 개만 정해 두면 그 가운데 도착 시각이 있을 확률은 $0$이지만, 가산이 아닌 시각을 한꺼번에 생각하면 그렇지 않습니다. 셈 경로에서 $\overline{N}_t$는 도착 시각마다 실제로 뜁니다.
:::

## 확인 질문

:::check[(b)에서 $K$와 관계없이 하나의 $m$으로 된다고 하지 않은 까닭은 무엇인가?]
$K$가 커지면 도착의 수가 끝없이 늘어나므로, 아주 가까이 붙은 두 도착이 언젠가 나타날 수 있기 때문입니다. $m$을 정해 두면 폭 $2^{-m}$인 칸 하나에 둘 이상 올 확률이 양수이고 칸들은 서로 독립이므로, 거의 확실히 그런 칸이 나옵니다. 유계인 시간 안에서는 도착이 유한 개이므로 충분히 큰 $m$이 있습니다.
:::

:::check[$\overline{N}_t$를 $T_n < t$인 $n$의 개수로 정했다면 (3)이 달라지는가?]
달라지지 않습니다. (4)에 의해 가산 개의 $t$를 정해 두면 거의 확실히 그 가운데 도착 시각이 없으므로 두 개수가 같습니다. 달라지는 것은 경로의 모양입니다. (2)의 (iii)처럼 바로 뒤의 값과 같은 것이 아니라 바로 앞의 값과 같게 됩니다.
:::

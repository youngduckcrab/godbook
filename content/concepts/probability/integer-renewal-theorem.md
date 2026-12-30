---
title: 간격이 자연수인 갱신 정리
title_en: The Renewal Theorem for Integer-Valued Intervals
aliases: [갱신 정리, 이산 갱신 정리, 에르되시–펠러–폴라드 정리, 갱신 방정식의 극한, 나이의 연쇄, renewal theorem, discrete renewal theorem, Erdős–Feller–Pollard theorem, renewal equation, age chain]
kind: theorem
field: probability
msc: ["60K05", "60J10"]
level: undergrad
summary: "자연수인 간격을 독립으로 이어 붙일 때 먼 시각 n 이 이음매가 될 확률은 간격의 평균의 역수로 수렴한다. 간격이 모두 어떤 수의 배수이면 그 배수인 시각에서만 이음매가 생기고 극한은 그 수만큼 커진다. 지난 이음매에서 흐른 시간을 상태로 하는 연쇄에 수렴 정리를 써서 증명한다."
requires: [convergence-to-the-stationary-distribution, period-of-a-state, positive-recurrence-theorem, excursion-measure, recurrent-and-transient-states, communicating-classes, markov-chain-on-countable-states, strong-markov-property, independent-coordinates-and-transfer, path-space-over-countable-times, discrete-probability-space, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, examples-of-countable-markov-chains, renewal-equation-for-returns, mathematical-induction]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "2.3절, 식 (2.3.3) (p.38); 2.5절, Théorème 2.5.1 (p.45–46)"
    checked: original
    note: "출처는 상태로 돌아올 확률의 등식 (2.3.3)을 갱신 방정식이라 부른다. 이 항목은 거꾸로 등식 u_n = Σ f(k) u_{n−k} 에서 시작해 그것을 첫 귀환 등식으로 갖는 연쇄를 만들고, Théorème 2.5.1 에 해당하는 수렴 정리를 쓴다. 증명은 이 항목에서 쓴 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1절 Random Walks in Euclidean Space, Theorem 12.2 (p.473); 11.3절의 연습문제 17 (p.444)"
    checked: original
    note: "출처는 정수 위의 걷기에서 같은 꼴의 등식 u_{2n} = f_0 u_{2n} + … + f_{2n} u_0 를 처음 돌아온 시각으로 나누어 얻는다. (1)에서 첫 간격으로 나누는 셈과 같은 발상이다. 11.3절의 연습문제 17 은 주사위를 이어 던진 눈의 합이 7 로 나누어떨어지는 비율의 극한을 묻고, 예시 '주사위의 눈을 이어 더하기'와 소재가 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간의 좌표가 독립이라는 것은 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1), 전이함수 $p$, $p_n$과 $P_0$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 첫 도달 시각 $T_0$은 [[strong-markov-property|강한 마르코프 성질]], $f_n(0, 0)$과 평균 귀환 시각 $m_0$은 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 기약은 [[communicating-classes|서로 오가는 상태의 류]], 주기는 [[period-of-a-state|상태의 주기]], 소풍의 측도 $\gamma_0$은 [[excursion-measure|소풍의 측도와 정상측도의 유일성]]의 것이다. $\frac{1}{\infty} = 0$, $\frac{d}{\infty} = 0$으로 읽는다.

$(\mathbb{N}, f)$가 [[discrete-probability-space|이산 확률공간]]이라 하자. 곧 $f$는 자연수인 간격의 분포이다. $0$ 이상인 정수 $a$에 대하여
$$
\begin{gathered}
\overline{F}(a) = \sum_{k=a+1}^{\infty} f(k), \\
\mu = \sum_{k=1}^{\infty} k\,f(k) \in [1, \infty]
\end{gathered}
$$
로 쓴다. $\overline{F}(a)$는 간격이 $a$보다 길 확률, $\mu$는 간격의 평균이다. $f(k) > 0$인 모든 $k$를 나누는 가장 큰 자연수를 $d$라 하고, 수 $u_n$을
$$
\begin{gathered}
u_0 = 1, \\
u_n = \sum_{k=1}^{n} f(k)\,u_{n-k} \quad (n \ge 1)
\end{gathered}
$$
로 정한다. 이 등식을 **갱신 방정식**(renewal equation)이라 한다.

다음이 성립한다.

1. ($u_n$의 뜻) $P$가 시각의 집합이 $\mathbb{N}$, 상태의 집합이 $\mathbb{N}$인 경로 공간 위의, 좌표 $\xi_1, \xi_2, \dots$이 서로 독립이고 저마다 분포가 $f$인 확률이라 하자. $R_0 = 0$, $R_k = \xi_1 + \cdots + \xi_k$로 쓰면 모든 $n \ge 0$에서
   $$
   \begin{aligned}
   u_n &= \sum_{k=0}^{n} P(R_k = n) \\
   &= P(\text{어떤 } k \text{에서 } R_k = n)
   \end{aligned}
   $$
   이다. 곧 $u_n$은 시각 $n$이 간격의 이음매일 확률이고 $0 \le u_n \le 1$이다.
2. (나이의 연쇄) $S = \{a \in \mathbb{Z}_{\ge 0} : \overline{F}(a) > 0\}$이라 하고, $a \in S$에서
   $$
   p(a, 0) = \frac{f(a + 1)}{\overline{F}(a)}
   $$
   로, $a + 1 \in S$이면 $p(a, a + 1) = \dfrac{\overline{F}(a + 1)}{\overline{F}(a)}$로, 나머지 $p(a, j)$는 $0$으로 정한다. $p$는 $S$ 위의 기약인 전이함수이고 주기가 $d$이며 되돌아오는 연쇄이다. 또
   $$
   \begin{gathered}
   f_n(0, 0) = f(n), \quad p_n(0, 0) = u_n, \\
   m_0 = \mu, \quad \gamma_0(a) = \overline{F}(a)
   \end{gathered}
   $$
   이다. $\mu < \infty$이면 정상분포는 $\pi(a) = \dfrac{\overline{F}(a)}{\mu}$이다.
3. (갱신 정리) $d \nmid n$이면 $u_n = 0$이고
   $$
   \lim_{m \to \infty} u_{md} = \frac{d}{\mu}
   $$
   이다. 특히 $d = 1$이면 $\lim_{n \to \infty} u_n = \dfrac{1}{\mu}$이다.
4. (더해지는 항이 있을 때) $d = 1$이고 $b : \mathbb{Z}_{\ge 0} \to \mathbb{R}$가 $\sum_{n=0}^{\infty} |b(n)| < \infty$를 만족하며, 모든 $n \ge 0$에서 $v_n = b(n) + \sum_{k=1}^{n} f(k)\,v_{n-k}$라 하자. 그러면 $v_n = \sum_{k=0}^{n} b(k)\,u_{n-k}$이고
   $$
   \lim_{n \to \infty} v_n = \frac{1}{\mu} \sum_{k=0}^{\infty} b(k)
   $$
   이다.
5. (간격이 끝나지 않을 수 있을 때) $f$ 대신 값이 $0$ 이상이고 $s = \sum_{k=1}^{\infty} f(k) < 1$인 함수 $f : \mathbb{N} \to \mathbb{R}$로 $u_n$을 정하면 $\sum_{n=0}^{\infty} u_n = \dfrac{1}{1 - s}$이고 $\lim_{n \to \infty} u_n = 0$이다.
:::

:::english
Independence of the coordinates of a path space is as in (1) of the entry on independent coordinates and transfer, the transition function $p$, $p_n$ and $P_0$ as in the entry on Markov chains on countably many states, the first hitting time $T_0$ as in the entry on the strong Markov property, $f_n(0, 0)$ and the mean recurrence time $m_0$ as in the entry on recurrent and transient states, irreducibility as in the entry on communicating classes, the period as in the entry on the period of a state, and the excursion measure $\gamma_0$ as in the entry on the excursion measure. We read $\frac{1}{\infty} = 0$ and $\frac{d}{\infty} = 0$.

Let $(\mathbb{N}, f)$ be a discrete probability space; that is, $f$ is the distribution of an interval whose length is a natural number. For nonnegative integers $a$ write
$$
\begin{gathered}
\overline{F}(a) = \sum_{k=a+1}^{\infty} f(k), \\
\mu = \sum_{k=1}^{\infty} k\,f(k) \in [1, \infty] .
\end{gathered}
$$
Here $\overline{F}(a)$ is the probability that an interval is longer than $a$, and $\mu$ is the mean interval. Let $d$ be the largest natural number dividing every $k$ with $f(k) > 0$, and define numbers $u_n$ by
$$
\begin{gathered}
u_0 = 1, \\
u_n = \sum_{k=1}^{n} f(k)\,u_{n-k} \quad (n \ge 1) .
\end{gathered}
$$
This equation is called the **renewal equation**.

The following hold.

1. (Meaning of $u_n$) Let $P$ be the probability on the path space with time set $\mathbb{N}$ and state set $\mathbb{N}$ under which the coordinates $\xi_1, \xi_2, \dots$ are independent, each with distribution $f$. With $R_0 = 0$ and $R_k = \xi_1 + \cdots + \xi_k$ we have
   $$
   \begin{aligned}
   u_n &= \sum_{k=0}^{n} P(R_k = n) \\
   &= P(R_k = n \text{ for some } k)
   \end{aligned}
   $$
   for all $n \ge 0$. That is, $u_n$ is the probability that time $n$ is a joint between intervals, and $0 \le u_n \le 1$.
2. (The age chain) Let $S = \{a \in \mathbb{Z}_{\ge 0} : \overline{F}(a) > 0\}$. For $a \in S$ put
   $$
   p(a, 0) = \frac{f(a + 1)}{\overline{F}(a)} ,
   $$
   put $p(a, a + 1) = \dfrac{\overline{F}(a + 1)}{\overline{F}(a)}$ if $a + 1 \in S$, and let all other $p(a, j)$ be $0$. Then $p$ is an irreducible transition function on $S$ with period $d$, and it is a recurrent chain. Moreover
   $$
   \begin{gathered}
   f_n(0, 0) = f(n), \quad p_n(0, 0) = u_n, \\
   m_0 = \mu, \quad \gamma_0(a) = \overline{F}(a) .
   \end{gathered}
   $$
   If $\mu < \infty$, the stationary distribution is $\pi(a) = \dfrac{\overline{F}(a)}{\mu}$.
3. (The renewal theorem) If $d \nmid n$, then $u_n = 0$, and
   $$
   \lim_{m \to \infty} u_{md} = \frac{d}{\mu} .
   $$
   In particular $\lim_{n \to \infty} u_n = \dfrac{1}{\mu}$ if $d = 1$.
4. (With an added term) Let $d = 1$, let $b : \mathbb{Z}_{\ge 0} \to \mathbb{R}$ satisfy $\sum_{n=0}^{\infty} |b(n)| < \infty$, and let $v_n = b(n) + \sum_{k=1}^{n} f(k)\,v_{n-k}$ for all $n \ge 0$. Then $v_n = \sum_{k=0}^{n} b(k)\,u_{n-k}$ and
   $$
   \lim_{n \to \infty} v_n = \frac{1}{\mu} \sum_{k=0}^{\infty} b(k) .
   $$
5. (When intervals may fail to end) If $u_n$ is defined by a function $f : \mathbb{N} \to \mathbb{R}$ with nonnegative values and $s = \sum_{k=1}^{\infty} f(k) < 1$ instead, then $\sum_{n=0}^{\infty} u_n = \dfrac{1}{1 - s}$ and $\lim_{n \to \infty} u_n = 0$.
:::

## 직관

전구 하나를 켜 두고, 꺼지면 곧바로 새것으로 갈아 끼운다고 합시다. 전구의 수명은 며칠이고 전구마다 독립입니다. 수명의 평균이 $\mu$일이면 오랜 기간 동안 전구는 평균 $\mu$일에 한 번 갈게 되므로, 먼 어느 날이 전구를 가는 날일 확률은 $\frac{1}{\mu}$에 가까우리라고 짐작할 수 있습니다. 갱신 정리는 $d = 1$이기만 하면 이 짐작이 맞다는 것을 말합니다. 평균 $\mu$가 무한해도 됩니다.

증명은 지금 전구를 며칠째 쓰고 있는지, 곧 나이를 상태로 하는 연쇄를 만듭니다. 나이는 하루가 지날 때마다 $1$씩 늘거나, 전구가 꺼지면 $0$으로 돌아갑니다. 전구를 가는 날은 이 연쇄가 $0$에 있는 날입니다. 그러면 물음은 연쇄가 시각 $n$에 $0$에 있을 확률의 극한이 되고, 앞의 수렴 정리가 답을 줍니다.

## 증명

:::idea
나이의 연쇄를 만들어 $0$으로 처음 돌아오는 시각의 분포가 $f$라는 것을 확인한다. 그러면 갱신 방정식은 첫 귀환 등식이 되고, (3)은 정상분포로의 수렴이다. (4)는 (3)의 극한을 절대합가능한 $b$로 섞은 것이다.
:::

:::hint
$0$에서 출발한 나이의 연쇄가 시각 $1, \dots, n$에 $0$에 있지 않으려면 $0, 1, \dots, n$으로 차례로 올라가야 한다. 그 확률은 약분되어 $\overline{F}(n)$이다.
:::

:::hint
(4)에서 $w_n = \sum_{k=0}^{n} b(k)\,u_{n-k}$가 $v_n$과 같은 등식을 만족하는지 본다.
:::

:::proof
[[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)"으로 인용한다.

**(1)** 모든 $\xi_i$가 $1$ 이상이므로 $R_k \ge k$이고, $R_k = n$이면 $k \le n$이다. $R_k$는 $k$에 따라 커지므로 사건 $\{R_k = n\}$($0 \le k \le n$)들은 쌍마다 서로소이다. 이로써 두 번째 등호가 성립하고 합은 $0$ 이상 $1$ 이하이다. 이 합을 $u'_n$이라 하자. $u'_0 = P(R_0 = 0) = 1$이다. $n \ge 1$이고 $1 \le k \le n$이라 하자. 첫 간격의 값 $l$로 나누면, 좌표가 독립이고 분포가 모두 $f$이므로
$$
\begin{aligned}
&P(R_k = n) \\
&\ = \sum_{l=1}^{n} P(\xi_1 = l, \\
&\qquad\quad \xi_2 + \cdots + \xi_k = n - l) \\
&\ = \sum_{l=1}^{n} f(l)\,P(R_{k-1} = n - l)
\end{aligned}
$$
이다($k = 1$이면 빈 합은 $0$이다). $P(R_0 = n) = 0$이므로 $1 \le k \le n$에 걸쳐 더하면 $u'_n = \sum_{l=1}^{n} f(l) \sum_{k=1}^{n} P(R_{k-1} = n - l)$이고, $k - 1 > n - l$인 항은 $0$이므로 안쪽 합은 $u'_{n-l}$이다. $u'_n$과 $u_n$은 같은 등식과 같은 첫 값을 가지므로 같다.

**(2)** $\overline{F}(0) = 1$이고 $\overline{F}$는 줄어드므로 $S$는 $0$을 원소로 갖고, $a \in S$이면 $0, 1, \dots, a$가 모두 $S$에 든다. $\overline{F}(a) = f(a + 1) + \overline{F}(a + 1)$이고 $a + 1 \notin S$이면 $\overline{F}(a + 1) = 0$이므로 $p$는 전이함수이다.

$n \ge 0$이라 하자. $0$에서 출발해 시각 $1, \dots, n$에 $0$에 있지 않은 경로는 $X_t = t$($0 \le t \le n$)인 것뿐이므로, $n \in S$이면
$$
\begin{aligned}
&P_0(T_0 > n) \\
&\ = \frac{\overline{F}(1)}{\overline{F}(0)} \cdot \frac{\overline{F}(2)}{\overline{F}(1)} \cdots \frac{\overline{F}(n)}{\overline{F}(n - 1)} \\
&\ = \overline{F}(n)
\end{aligned}
$$
이고, $n \notin S$이면 그런 경로의 확률은 $0 = \overline{F}(n)$이다. 따라서 $f_n(0, 0) = \overline{F}(n - 1) - \overline{F}(n) = f(n)$이고, 그 합이 $1$이므로 $0$은 되돌아오는 상태이다. 판정의 (6)의 (ii)에 의해 $m_0 = \sum_{n=1}^{\infty} n\,f(n) = \mu$이다. 판정의 (2)에 의해 $p_n(0, 0) = \sum_{k=1}^{n} f(k)\,p_{n-k}(0, 0)$이고 $p_0(0, 0) = 1$이므로 귀납법으로 $p_n(0, 0) = u_n$이다. 또 $\{X_n = a, T_0 > n\}$의 확률은 $n = a$일 때 $\overline{F}(a)$, 아니면 $0$이므로 $\gamma_0(a) = \overline{F}(a)$이다.

기약: $a \in S$이면 $0$에서 $1, \dots, a$로 차례로 올라갈 수 있다. 또 $\overline{F}(a) > 0$이므로 $f(n) > 0$인 $n > a$가 있고 그 가운데 가장 작은 것을 $n$이라 하면 $a, a + 1, \dots, n - 1$은 $S$에 들고 $p(n - 1, 0) > 0$이므로 $a$에서 $0$으로 갈 수 있다. 되돌아오는 상태가 있는 기약 연쇄이므로 되돌아오는 연쇄이다.

주기: $R(0) = \{n \in \mathbb{N} : u_n > 0\}$이다. $f(n) > 0$이면 $u_n \ge f(n)\,u_0 > 0$이므로 $n \in R(0)$이다. 거꾸로 $d$는 $R(0)$의 모든 원소를 나눈다. $u_n > 0$이면 $f(k) > 0$이고 $u_{n-k} > 0$인 $1 \le k \le n$이 있고, $n$보다 작은 번호에서 성립한다고 하면($n - k = 0$이면 $d \mid 0$이다) $d$가 $k$와 $n - k$를 나누기 때문이다. 따라서 $R(0)$의 모든 원소를 나누는 자연수는 $f(k) > 0$인 모든 $k$를 나누는 자연수와 같고, $0$의 주기는 $d$이다. 연쇄가 기약이므로 연쇄의 주기도 $d$이다.

$\mu < \infty$이면 [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 (2)에 의해 $\pi(0) = \frac{1}{\mu}$이고 $\pi(a) = \pi(0)\,\gamma_0(a)$이다.

**(3)** 나이의 연쇄와 $i = j = 0$에 [[convergence-to-the-stationary-distribution|정상분포로의 수렴]]의 (4)를 쓴다. $r = s$, $t = 0$이다.

**(4)** $w_n = \sum_{k=0}^{n} b(k)\,u_{n-k}$라 하자. $k < n$이면 $u_{n-k} = \sum_{l=1}^{n-k} f(l)\,u_{n-k-l}$이므로
$$
\begin{aligned}
w_n &= b(n) + \sum_{k=0}^{n-1} b(k) \sum_{l=1}^{n-k} f(l)\,u_{n-k-l} \\
&= b(n) + \sum_{l=1}^{n} f(l) \sum_{k=0}^{n-l} b(k)\,u_{n-l-k} \\
&= b(n) + \sum_{l=1}^{n} f(l)\,w_{n-l}
\end{aligned}
$$
이다. $v_n$도 같은 등식을 만족하므로 귀납법으로 $v_n = w_n$이다. $\varepsilon > 0$이라 하고 $\sum_{k=K+1}^{\infty} |b(k)| \le \varepsilon$인 $K$를 잡자. $0 \le u_m \le 1$이고 $0 \le \frac{1}{\mu} \le 1$이므로 $n \ge K$이면
$$
\begin{aligned}
&\Bigl| v_n - \frac{1}{\mu} \sum_{k=0}^{\infty} b(k) \Bigr| \\
&\ \le \sum_{k=0}^{K} |b(k)|\,\Bigl| u_{n-k} - \frac{1}{\mu} \Bigr| + \varepsilon
\end{aligned}
$$
이다. (3)에 의해 유한 개의 항의 합은 $n$이 커질 때 $0$으로 가므로 $n$이 충분히 크면 오른쪽은 $2\varepsilon$ 이하이다.

**(5)** 귀납법으로 $u_n \ge 0$이다. $U_N = \sum_{n=0}^{N} u_n$이라 하면
$$
\begin{aligned}
U_N &= 1 + \sum_{k=1}^{N} f(k) \sum_{n=k}^{N} u_{n-k} \\
&\le 1 + s\,U_N
\end{aligned}
$$
이므로 $U_N \le \frac{1}{1-s}$이고 급수는 수렴한다. 그 합을 $U$라 하면, $n \ge 1$에 걸쳐 갱신 방정식을 더하고 [[sum-of-nonnegative-terms-over-a-set|0 이상인 항의 합의 차례를 바꾸어]] $U = 1 + sU$를 얻는다. 수렴하는 급수의 항은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[주사위의 눈을 이어 더하기]
주사위를 거듭 던져 나온 눈을 계속 더합니다. 합이 $n$을 정확히 밟고 지나갈 확률이 $u_n$입니다. $f(k) = \tfrac{1}{6}$($1 \le k \le 6$)이고 $\mu = \tfrac{7}{2}$, $d = 1$이므로 $u_n$은 $\tfrac{2}{7} = 0.2857\dots$로 수렴합니다. 눈이 평균 $3.5$이니 합이 지나가는 길에서 $3.5$칸에 하나꼴로 밟힙니다. 처음의 값은 $u_1 = 0.1666\dots$, $u_6 = 0.3602\dots$로 들쭉날쭉합니다.
:::

:::example[계단을 한 칸이나 두 칸씩]
$f(1) = f(2) = \tfrac{1}{2}$이면 $u_n = \tfrac{1}{2}(u_{n-1} + u_{n-2})$($n \ge 2$)이고 $u_0 = 1$, $u_1 = \tfrac{1}{2}$입니다. 풀면 $u_n = \tfrac{2}{3} + \tfrac{1}{3}\left(-\tfrac{1}{2}\right)^n$이고 극한 $\tfrac{2}{3}$은 $\mu = \tfrac{3}{2}$의 역수입니다.
:::

:::example[기억이 없는 간격]
$0 < \theta < 1$이고 $f(k) = \theta(1 - \theta)^{k-1}$이면 모든 $n \ge 1$에서 $u_n = \theta$입니다. 시각마다 확률 $\theta$로 독립인 동전을 던져 앞면이 나온 시각을 이음매로 삼은 것과 같기 때문입니다. $\overline{F}(a) = (1 - \theta)^a$이고 나이의 연쇄는 확률 $1 - \theta$로 오르고 $\theta$로 $0$에 떨어지는 [[examples-of-countable-markov-chains|성공의 이어짐]]입니다.
:::

:::counterexample[간격이 모두 짝수일 때]
$f(2) = f(4) = \tfrac{1}{2}$이면 $\mu = 3$이지만 홀수 $n$에서 $u_n = 0$이므로 $u_n$은 $\tfrac{1}{3}$로 수렴하지 않습니다. $d = 2$이고 짝수 시각의 극한은 $\tfrac{2}{3}$입니다. 짝수와 홀수의 평균을 내면 $\tfrac{1}{3}$이 됩니다. $f(2) = f(3) = \tfrac{1}{2}$로 바꾸면 $d = 1$이고 $u_n$은 $\tfrac{2}{5}$로 수렴합니다.
:::

:::counterexample[평균이 무한한 간격]
$f(k) = \frac{1}{k(k+1)}$이면 $\overline{F}(a) = \frac{1}{a+1}$이고 $\mu = \sum_{a=0}^{\infty} \overline{F}(a) = \infty$입니다. 간격은 언제나 유한하므로 이음매는 끝없이 생기지만, $u_n$은 $0$으로 갑니다. (5)의 경우와 달리 $\sum u_n$은 무한합니다.
:::

## 확인 질문

:::check[$d = 1$이면 $f(1) > 0$이어야 하는가?]
아닙니다. $f(2) = f(3) = \tfrac{1}{2}$에서도 $d = 1$입니다. 이때 $u_1 = 0$이지만 $n \ge 2$이면 $u_n > 0$입니다. 처음 몇 개의 $u_n$이 $0$이어도 극한에는 영향이 없습니다.
:::

:::check[회로망의 걷기에서 본 갱신 등식과 이 항목의 등식은 같은 것인가?]
꼴이 같습니다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]에서는 걷기가 먼저 있고 처음 돌아올 확률 $f_n$과 제자리에 있을 확률 $u_n$ 사이의 등식을 얻습니다. 여기서는 $f$만 주어져 있고, (2)가 그 $f$를 처음 돌아올 확률로 갖는 연쇄를 만듭니다. 그래서 연쇄에 관한 정리를 $f$에 관한 정리로 바꾸어 쓸 수 있습니다.
:::

---
title: 지수 대기시간에서 세는 횟수
title_en: Counts Built from Exponential Waiting Times
aliases: [대기시간으로 만든 포아송 과정, 지수분포와 포아송분포, Poisson process from exponential waiting times]
kind: theorem
field: probability
msc: ["60G55", "60E05"]
level: undergrad
summary: "서로 독립이고 비율이 같은 지수분포를 따르는 대기시간을 차례로 더해 도착 시각을 만들면, 각 시각까지의 도착 횟수가 포아송 과정을 이룸을 증명한다. 적분을 계산하지 않고, 대기시간의 분포만으로 횟수의 확률이 정해진다는 것에서 얻는다."
requires: [exponential-waiting-times, arrival-times-of-a-poisson-process, poisson-process, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, poisson-distribution, floor-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.1절 The Poisson process, Theorem 5.1.5와 그 증명 (pp.67–68)"
    checked: original
    note: "Theorem 5.1.5 는 도착 간격이 독립이고 모수가 λ 인 지수분포를 따르면 N 이 포아송 과정이라고 적고, 증명에서 n 번째 도착 시각의 감마밀도를 구해 주어진 시각의 횟수가 포아송분포를 따름을 보인다. 이 항목의 (1)은 여러 시각의 결합 확률까지 보이고, 밀도의 적분 대신 대기시간의 분포가 같은 두 공간에서 횟수의 확률이 같다는 것을 쓴다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/09-Poisson-Processes.Rmd:161–173"
    checked: original
    note: "독립인 지수분포의 확률변수를 더해 P_n 을 만들고 N_t 를 P_n 이 t 이하인 가장 큰 n 으로 정하는 것으로 포아송 과정을 구성한다. 칸을 나눈 횟수의 과정이 이것으로 수렴한다는 것은 증명하지 않는다고 적는다. (1)은 이렇게 만든 것이 포아송 과정임을 증명한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2절, 지수밀도와 포아송분포의 관계, 식 (5.4) (p.207), 식 (5.5)와 모의실험 (pp.207–208)"
    checked: original
    note: "독립인 지수분포의 합 S_n 에 대하여 S_n ≤ t < S_{n+1} 일 확률을 S_n 의 분포함수의 차로 구해 모수가 λt 인 포아송분포를 얻는다. (2)의 등식이 이것이다. 예시 '주사위 대신 난수로 흉내 내기'는 난수의 로그로 지수분포를 만들고 합이 넘을 때까지 더해 횟수를 얻는 (5.5) 뒤의 방법과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 포아송 과정은 [[poisson-process|포아송 과정]], 이진 시각의 집합 $D$와 도착 시각은 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]], 서로 독립이고 지수분포를 따르는 열과 대기시간은 [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 것이고, $\psi_a$는 [[poisson-distribution|포아송분포]]의 것이다.

$P$를 $\mathcal{C}_{T_0,S_0}$ 위의 확률이라 하자($T_0$은 가산집합, $S_0$은 공집합이 아닌 가산집합). $\lambda$는 양의 실수이고, 값이 $0$ 이상인 함수 $Y_i : S_0^{T_0} \to \mathbb{R}$($i \in \mathbb{N}$)의 열은 $P$에 대하여 서로 독립이고 모두 비율이 $\lambda$인 지수분포를 따른다고 하자. $U_0 = 0$이고 $n \in \mathbb{N}$이면 $U_n = Y_1 + \dots + Y_n$이라 하고, 실수 $t \ge 0$에 대하여 $U_n(x) \le t$인 자연수 $n$이 유한 개이면 $M_t(x)$를 그 개수로, 아니면 $M_t(x) = 0$으로 정한다.

다음이 성립한다.

1. (횟수는 포아송 과정이다) 거의 확실히, 모든 실수 $t \ge 0$에서 $U_n \le t$인 $n$은 유한 개이다. $\mathcal{T}$가 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이면 $(M_t)_{t \in \mathcal{T}}$는 비율이 $\lambda$인 포아송 과정이다.
2. (합의 분포) $n \in \mathbb{Z}_{\ge 0}$이고 $t \ge 0$이 실수이면 다음 사건들의 확률이 정해지고
   $$
   \begin{gathered}
   P(U_n \le t < U_{n+1}) = \psi_{\lambda t}(n), \\
   P(U_n > t) = \sum_{j=0}^{n-1} \psi_{\lambda t}(j)
   \end{gathered}
   $$
   이다. $n = 0$이면 둘째 줄의 오른쪽은 빈 합 $0$이다.
3. (되찾은 대기시간) (1)에서 $D \subseteq \mathcal{T}$이면, 거의 확실히 모든 자연수 $n$에서 포아송 과정 $(M_t)_{t \in \mathcal{T}}$의 $n$번째 도착 시각은 $U_n$이고 $n$번째 대기시간은 $Y_n$이다.
4. (이런 열이 있다) 양의 실수의 열 $(\lambda_i)_{i \in \mathbb{N}}$이 무엇이든, 서로 독립이고 $i$번째 함수가 비율이 $\lambda_i$인 지수분포를 따르는 열 $(Y_i)_{i \in \mathbb{N}}$이 있는 경로 공간과 그 위의 확률이 있다.
:::

:::english
Path spaces are as in the entry on path space over countably many times, families of series representations as in the entry on expectation on a path space, and events with determined probability and "almost surely" as in the entry on events with determined probability. Poisson processes are as in the entry on the Poisson process; the set $D$ of dyadic times and arrival times as in the entry on jumps and arrival times of a Poisson process; sequences that are independent and exponentially distributed, and waiting times, as in the entry on waiting times; and $\psi_a$ as in the entry on the Poisson distribution.

Let $P$ be a probability on $\mathcal{C}_{T_0,S_0}$ ($T_0$ a countable set, $S_0$ a nonempty countable set). Let $\lambda$ be a positive real number, and let the sequence of functions $Y_i : S_0^{T_0} \to \mathbb{R}$ ($i \in \mathbb{N}$) with values at least $0$ be independent and all exponentially distributed with rate $\lambda$ with respect to $P$. Put $U_0 = 0$ and $U_n = Y_1 + \dots + Y_n$ for $n \in \mathbb{N}$. For real $t \ge 0$ let $M_t(x)$ be the number of natural numbers $n$ with $U_n(x) \le t$ if there are finitely many of them, and $M_t(x) = 0$ otherwise.

The following hold.

1. (The counts form a Poisson process) Almost surely, for every real $t \ge 0$ there are only finitely many $n$ with $U_n \le t$. If $\mathcal{T}$ is a countable set of real numbers at least $0$ with $0 \in \mathcal{T}$, then $(M_t)_{t \in \mathcal{T}}$ is a Poisson process with rate $\lambda$.
2. (Distribution of the sums) If $n \in \mathbb{Z}_{\ge 0}$ and $t \ge 0$ is a real number, the probabilities of the following events are determined and
   $$
   \begin{gathered}
   P(U_n \le t < U_{n+1}) = \psi_{\lambda t}(n), \\
   P(U_n > t) = \sum_{j=0}^{n-1} \psi_{\lambda t}(j).
   \end{gathered}
   $$
   If $n = 0$, the right-hand side of the second line is the empty sum $0$.
3. (Recovering the waiting times) If $D \subseteq \mathcal{T}$ in (1), then almost surely, for every natural number $n$, the $n$-th arrival time of the Poisson process $(M_t)_{t \in \mathcal{T}}$ is $U_n$ and its $n$-th waiting time is $Y_n$.
4. (Such sequences exist) For every sequence $(\lambda_i)_{i \in \mathbb{N}}$ of positive real numbers there are a path space and a probability on it with a sequence $(Y_i)_{i \in \mathbb{N}}$ that is independent and whose $i$-th function is exponentially distributed with rate $\lambda_i$.
:::

## 직관

포아송 과정을 만드는 방법은 두 가지입니다. 하나는 시간을 먼저 펼쳐 놓고 구간마다 몇 번 일어났는지의 확률을 정하는 것이고, 다른 하나는 한 번 일어날 때마다 다음까지 기다릴 시간을 새로 뽑는 것입니다. 앞에서는 첫째 방법으로 만든 과정의 대기시간이 독립인 지수분포를 따른다는 것을 보았습니다. 이 항목은 둘째 방법으로 만들어도 같은 과정이 나온다는 것을 보입니다. 컴퓨터로 포아송 과정을 흉내 낼 때에는 둘째 방법이 편합니다.

$n$번째 도착 시각의 밀도를 구하고 적분하는 길도 있지만, 여기서는 계산을 하지 않습니다. 이미 대기시간이 독립인 지수분포를 따르는 과정을 하나 갖고 있기 때문입니다. "시각 $t$까지 세 번"이라는 사건은 대기시간만 보면 일어났는지 알 수 있습니다. 그러니 대기시간의 확률이 같은 두 세계에서는 횟수의 확률도 같습니다.

## 증명

:::idea
대기시간을 폭 $2^{-m}$의 칸으로 잰 정수들을 모두 적어 새 경로 공간의 경로로 만든다. 그 경로의 확률은 지수분포의 비율만으로 정해지고, $U_n > t$라는 사건은 그 경로로 말할 수 있다. 이미 아는 포아송 과정의 대기시간에 같은 일을 한 것과 견준다.
:::

:::hint
$k2^{-m} < Y_i$인 정수 $k \ge 1$의 개수에 $2^{-m}$을 곱한 수는 $m$이 커질 때 $Y_i$로 늘어난다. $Y_1 + \dots + Y_n > t$를 이 수들로 말해 보자.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[events-with-determined-probability|확률이 정해지는 사건]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "경로 공간의 (n)", "사건의 (n)", "옮기기의 (n)"으로, [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]과 [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 번호를 "도착의 (n)", "대기의 (n)"으로 인용한다. 유한 개의 사건의 교집합과 차집합의 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (ii)로 정해진다.

**칸으로 재기.** 시각의 집합을 $T' = \mathbb{N} \times \mathbb{Z}_{\ge 0}$, 상태의 집합을 $\mathbb{Z}_{\ge 0}$으로 하는 경로 공간을 $\Omega'$이라 하고, $\Psi : S_0^{T_0} \to \Omega'$을
$$
\begin{aligned}
&\Psi(x)(i, m) \\
&\ = \bigl|\{k \in \mathbb{N} : k2^{-m} < Y_i(x)\}\bigr|
\end{aligned}
$$
으로 정한다. $a \ge 1$이면 $\{\Psi(x)(i, m) = a\} = \{Y_i > a2^{-m}\} - \{Y_i > (a+1)2^{-m}\}$이고 $a = 0$이면 $\{Y_i \le 2^{-m}\}$이므로, 이 사건들의 급수 표현의 족이 정해진다.

$l \ge 0$에 대하여 $F'_l = \{1, \dots, l\} \times \{0, \dots, l\}$이라 하고 $u : F'_l \to \mathbb{Z}_{\ge 0}$에 대하여 $P(\Psi^{-1}([u]))$를 구한다. $b = \Psi(x)(i, l)$이고 $m \le l$이면, $k2^{-m} < Y_i(x)$인 것은 정확히 $k2^{l-m} \le b$일 때이므로 $\Psi(x)(i, m) = \lfloor b/2^{l-m} \rfloor$이다([[floor-function|바닥 함수]]의 (1)). 따라서 어떤 $i, m$에서 $u(i, m) \ne \lfloor u(i, l)/2^{l-m} \rfloor$이면 $\Psi^{-1}([u]) = \emptyset$이고, 아니면 $b_i = u(i, l)$로 두어 $\Psi^{-1}([u]) = \bigcap_{i=1}^{l} \{\Psi(x)(i, l) = b_i\}$이다. $Y_i = 0$인 경우의 확률은 $0$이므로 대기의 (2)에 의해 그 확률은 $\exp(-\lambda b_i2^{-l}) - \exp(-\lambda(b_i + 1)2^{-l})$들의 곱이다. 곧 $P(\Psi^{-1}([u]))$는 $u$와 $\lambda$만으로 정해진다. 이 값을 $p_l(u)$라 하자.

$l$을 정하면 $\Psi^{-1}([u])$들은 서로소이고 합집합이 전체이므로 $p_l$의 합은 $1$이고, $v|_{F'_l} = u$인 $v : F'_{l+1} \to \mathbb{Z}_{\ge 0}$에 걸친 $\Psi^{-1}([v])$의 합집합은 $\Psi^{-1}([u])$이므로 $p_l(u) = \sum_{v} p_{l+1}(v)$이다(사건의 (4)의 (ii)). 경로 공간의 (3)의 (ii)와 (2)에 의해 모든 $l$과 $u$에서 $P'([u]) = p_l(u)$인 $\mathcal{C}_{T',\mathbb{Z}_{\ge 0}}$ 위의 확률 $P'$이 있고, $\Psi$는 $P$와 이 $P'$에 대하여 옮기기의 (3)의 가정을 만족한다.

**견줄 과정.** $P_0 = P_{\lambda,D}$라 하고 그 도착 시각을 $T_n$, 대기시간을 $W_n$이라 하자. 대기의 (5)에 의해 $(W_n)$은 $P_0$에 대하여 $(Y_i)$와 같은 가정을 만족한다. $Y_i$ 대신 $W_i$로 $\Psi$와 같이 정한 함수를 $\Psi_0$이라 하면, $p_l$은 $u$와 $\lambda$만으로 정해지므로 $\Psi_0$은 $P_0$과 같은 $P'$에 대하여 옮기기의 (3)의 가정을 만족한다. 따라서 $E' \subseteq \Omega'$의 확률이 $P'$에 대하여 정해지면
$$
\begin{aligned}
P(\Psi^{-1}(E')) &= P'(E') \\
&= P_0(\Psi_0^{-1}(E'))
\end{aligned} \quad (*)
$$
이다.

**(1)** $n \in \mathbb{N}$과 실수 $t \ge 0$에 대하여
$$
\begin{aligned}
&G_{n,t} \\
&\ = \bigcup_{m \ge 0} \Bigl\{y : 2^{-m}\sum_{i=1}^{n} y(i, m) > t\Bigr\}
\end{aligned}
$$
인 $\Omega'$의 부분집합이라 하고 $G_{0,t} = \emptyset$으로 둔다. $\mathcal{C}_{T',\mathbb{Z}_{\ge 0}}$의 원소의 가산 합집합이므로 확률이 정해지고, $(n, t)$의 가산집합에 걸친 급수 표현의 족도 정해진다(사건의 (4)의 (iv)). $Y_i(x) > 0$이면 $Y_i(x) - 2^{-m} \le 2^{-m}\Psi(x)(i, m) < Y_i(x)$이고 $Y_i(x) = 0$이면 $\Psi(x)(i, m) = 0$이므로, $2^{-m}\sum_{i=1}^{n} \Psi(x)(i, m)$은 $U_n(x)$ 이하이고 $m$이 커질 때 $U_n(x)$로 수렴한다. 따라서 $\Psi^{-1}(G_{n,t}) = \{U_n > t\}$이다. 같은 까닭으로 $\Psi_0^{-1}(G_{n,t}) = \{T_n > t\}$이다. $W_1 + \dots + W_n = T_n$이기 때문이다.

자연수 $k$에 대하여 $\bigcap_{n \ge 1} (\Omega' - G_{n,k})$의 확률은 $P'$에 대하여 정해진다. 도착의 (2)의 (i)에 의해 $P_0$에 대하여 거의 확실히 $T_n > k$인 $n$이 있으므로 $(*)$에 의해 이 확률은 $0$이고, $P$에 대하여 거의 확실히 $U_n > k$인 $n$이 있다. $k$는 가산 개이고 이들의 급수 표현의 족이 정해지므로 사건의 (4)의 (ii)에 의해 거의 확실히 모든 $k$에서 그러하다. $U_n \le U_{n+1}$이므로 첫 문장이 성립한다.

첫 문장의 조건이 성립하는 $x$에서 $M_t(x) = a$인 것은 정확히 $U_a(x) \le t < U_{a+1}(x)$일 때이고, 이것은 $\Psi(x) \in G_{a+1,t} - G_{a,t}$라는 것이다. 따라서 $t \in \mathcal{T}$, $a \in \mathbb{Z}_{\ge 0}$에 걸친 $\{M_t = a\}$들의 급수 표현의 족이 옮기기의 (3)의 (iii)에 의해 정해진다(영집합 위의 차이는 족을 바꾸지 않는다). $F \subseteq \mathcal{T}$가 $0$을 원소로 갖는 유한집합이고 $u : F \to \mathbb{Z}_{\ge 0}$이면, $E' = \bigcap_{t \in F} (G_{u(t)+1,t} - G_{u(t),t})$에 $(*)$를 써서
$$
\begin{aligned}
&P\Bigl(\bigcap_{t \in F} \{M_t = u(t)\}\Bigr) \\
&\ = P_0\Bigl(\bigcap_{t \in F} \{T_{u(t)} \le t < T_{u(t)+1}\}\Bigr)
\end{aligned}
$$
이다. 도착의 (2)의 (iii)과 (3)에 의해 오른쪽은 $\pi^{\lambda}_F(u)$이다.

**(2)** (1)의 조건이 성립하는 $x$에서 $U_n \le t < U_{n+1}$은 $M_t = n$과 같고 $U_n > t$는 $M_t < n$과 같다. $\mathcal{T} = \{0, t\}$로 둔 (1)에 의해 $P(M_t = j) = \psi_{\lambda t}(j)$이다.

**(3)** (1)의 조건이 성립하고, $\Phi(x)(s) = M_s(x)$($s \in \mathcal{T}$)로 정한 경로 $\Phi(x)$가 셈 경로인 $x$를 생각하자. 도착의 (1)과 (6)에 의해 거의 확실히 그러하다. $M_s(x) \ge n$인 것은 정확히 $U_n(x) \le s$일 때이므로 $n$번째 도착 시각은 $\inf\{s \in D : U_n(x) \le s\} = U_n(x)$이다. 대기시간은 $U_n - U_{n-1} = Y_n$이다.

**(4)** 비율이 $1$인 포아송 과정의 확률 $P_{1,D}$에서 대기시간 $W_i$를 생각하자. 대기의 (3)의 (ii)를 $c_i = 1/\lambda_i$로 쓰면 $W_i/\lambda_i$들은 모든 $n$에서 등식을 만족하고, $\{W_i/\lambda_i > r\} = \{W_i > \lambda_ir\}$($i \in \mathbb{N}$, $r \in D$)들의 급수 표현의 족은 대기의 (1)의 마지막 문장에 의해 정해진다.
:::

## 예시와 반례

:::example[주사위 대신 난수로 흉내 내기]
$V$가 $(0, 1)$에 고르게 퍼진 난수이고 $\lambda > 0$이면 $-\tfrac{1}{\lambda}\ln V > t$인 것은 $V < e^{-\lambda t}$일 때이므로, $-\tfrac{1}{\lambda}\ln V$는 비율이 $\lambda$인 지수분포처럼 행동합니다. $\lambda = 2$이고 난수가 $0.50$, $0.20$, $0.61$이었다면 대기시간은 약 $0.347$, $0.805$, $0.247$이고 도착 시각은 약 $0.347$, $1.151$, $1.398$입니다. 이 표본에서 시각 $1$까지의 횟수는 $1$이고 시각 $1.2$까지의 횟수는 $2$입니다.
:::

:::example[두 번의 대기시간의 합]
$\lambda = 1$이고 $n = 2$이면 (2)에서 $P(Y_1 + Y_2 > t) = (1 + t)e^{-t}$입니다. $t = 2$에서 약 $0.406$입니다. 두 대기시간의 평균의 합이 $2$인데도 $2$를 넘을 확률은 절반이 되지 않습니다.
:::

:::counterexample[대기시간이 지수분포가 아니면]
$Y_i$가 모두 $1$인 상수라면 $U_n = n$이고 $M_t = \lfloor t \rfloor$입니다. $M_1$은 늘 $1$이므로 $P(M_1 = 0) = 0$입니다. $\psi_a(0) = e^{-a}$은 언제나 양수이므로 $M_1$은 어떤 포아송분포도 따르지 않습니다.
:::

:::counterexample[비율이 빨리 커지면 횟수가 무한할 수 있다]
(1)의 첫 문장은 비율이 모두 같다는 것을 씁니다. (4)로 비율이 $\lambda_i = 2^i$인 열을 잡읍시다. $\mathbb{E}(Y_i) = 2^{-i}$이므로 모든 $n$에서 $\mathbb{E}(U_n) \le 1$이고, $P(U_n > 2) \le \tfrac{1}{2}$입니다. $U_n$은 $n$에 따라 늘어나므로 모든 $n$에서 $U_n \le 2$일 확률이 $\tfrac{1}{2}$ 이상입니다. 그런 경로에서는 시각 $2$까지 도착이 끝없이 많습니다.
:::

## 확인 질문

:::check[$M_t \ge n$과 $U_n \le t$는 왜 같은가?]
도착 시각은 차례로 늘어나므로 $U_n \le t$이면 $U_1, \dots, U_n$이 모두 $t$ 이하여서 횟수가 $n$ 이상입니다. 거꾸로 횟수가 $n$ 이상이면 $t$ 이하인 것이 $n$개 이상이고, 차례로 늘어나므로 $U_n$도 $t$ 이하입니다. 횟수가 유한한 경로에서만 하는 말입니다.
:::

:::check[증명에서 포아송분포의 식은 어디에서 들어왔는가?]
견줄 과정 $P_{\lambda,D}$에서 들어왔습니다. 그 과정의 횟수의 확률은 정의에서 포아송분포로 주어져 있습니다. 대기시간에서 출발해 직접 계산한 것이 아니라, 대기시간의 분포가 같으면 횟수의 확률도 같다는 것을 썼습니다.
:::

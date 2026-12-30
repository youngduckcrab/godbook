---
title: 가산 상태의 연쇄의 예
title_en: Examples of Markov Chains on Countable State Spaces
aliases: [정수 위의 걷기, 성공의 이어짐, 상수 연쇄, 독립열의 연쇄, random walk on the integers, success runs, success-run chain]
kind: proposition
field: probability
msc: ["60J10", "60G50"]
level: undergrad
summary: "움직이지 않는 연쇄, 서로 독립이고 분포가 같은 열, 정수 위에서 오른쪽과 왼쪽으로 한 칸씩 가는 걷기, 실패하면 처음으로 돌아가는 연쇄, 회로망 위의 걷기를 하나의 틀 안에 놓는다. 걷기의 시각 n 의 분포를 이항계수로 적고, 한 번도 실패하지 않을 확률이 양수인 때를 판정하며, 회로망에서 극한으로 정한 돌아올 확률이 사건의 확률이라는 것을 보인다."
requires: [markov-chain-on-countable-states, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, simple-walk-on-integers, binomial-coefficient, number-of-subsets-of-given-size, sum-of-a-series, mathematical-induction, weighted-network, path-space-of-a-network, recurrent-network]
proof: full
sources:
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/05-Markov-chains.Rmd:115 (Random walks), source/05-Markov-chains.Rmd:230 (Deterministically monotone Markov chain)"
    checked: original
    note: "출처는 한 걸음에 오른쪽으로 확률 p, 왼쪽으로 확률 1 − p 로 가는 걷기와, 언제나 X_n = n 인 연쇄를 마르코프 연쇄의 예로 든다. (3)은 그 걷기이고, 뒤의 것은 (4)에서 모든 a_n 을 1 로 두고 0 에서 출발한 경우이다. (3)의 시각 n 의 분포와 걸음의 독립은 경로의 확률의 곱에서 셈한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.1절, Example 4.1.7 (p.53)"
    checked: original
    note: "출처는 0 이상인 정수 위에서 확률 p 로 한 칸 올라가고 확률 q 로 원점으로 돌아가는 연쇄의 전이행렬을 적는다. (4)는 올라갈 확률이 지금 상태에 따라 달라도 되게 한 것이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 1절, Example 1.7, 1.8, 1.9 (p.129)"
    checked: original
    note: "출처 Example 1.7 은 서로 독립이고 분포가 μ 로 같은 확률변수의 열이 전이행렬 Q(x, y) = μ(y) 의 마르코프 연쇄라는 것이다. (2)가 이것이다. Example 1.8 은 ℤ^d 에서 서로 독립이고 분포가 같은 걸음을 더한 연쇄이고, d = 1 이고 걸음이 ±1 이면 (3)이다. Example 1.9 는 이웃한 꼭짓점을 같은 확률로 고르는 그래프 위의 걷기이고, (5)에서 변의 전도도가 모두 1 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수, $p_n$, 분포, 연쇄의 확률 $P_\nu$와 $P_i$, 좌표 $X_n$, $\Omega$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, $[W]_F$는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 서로 독립은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $S$는 공집합이 아닌 가산집합이다.

다음이 성립한다.

1. (움직이지 않는 연쇄) $p(i, i) = 1$이고 $i \ne j$이면 $p(i, j) = 0$이라 하자. 모든 $n \ge 0$에서 $p_n = p_0$이고, 처음 분포 $\nu$가 무엇이든 $P_\nu$에 대하여 거의 확실히 모든 $n$에서 $X_n = X_0$이다.
2. (서로 독립인 열) $(S, \rho)$가 이산 확률공간이고 모든 $i$, $j$에서 $p(i, j) = \rho(j)$라 하자. 모든 $n \ge 1$에서 $p_n(i, j) = \rho(j)$이다. $P_\rho$는 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)에서 모든 $\rho_t$를 $\rho$로 둔 확률이고, $X_0, X_1, \dots$은 $P_\rho$에 대하여 서로 독립이다.
3. (정수 위의 걷기) $S = \mathbb{Z}$이고 $0 \le a \le 1$이며 $p(i, i + 1) = a$, $p(i, i - 1) = 1 - a$, 나머지 $p(i, j)$는 $0$이라 하자.
   - (i) $i, k \in \mathbb{Z}$와 $n \ge 0$에 대하여, $|k| \le n$이고 $n + k$가 짝수이면 $h = \frac{n+k}{2}$로 두어
     $$
     \begin{aligned}
     &P_i(X_n = i + k) \\
     &\quad = C(n, h)\,a^{h}(1 - a)^{n-h}
     \end{aligned}
     $$
     이고, 아니면 $P_i(X_n = i + k) = 0$이다. $a = \tfrac{1}{2}$이면 이 확률은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 $P_n(s_n = k) = N(n, k)/2^n$과 같다.
   - (ii) $n \ge 1$이고 $e_1, \dots, e_n \in \{1, -1\}$이면 $P_i(X_1 - X_0 = e_1, \dots, X_n - X_{n-1} = e_n)$은 $e_l$이 $1$이면 $a$, $-1$이면 $1 - a$인 수들의 곱이다. 특히 걸음 $X_l - X_{l-1}$($l \ge 1$)들은 $P_i$에 대하여 서로 독립이고, 값이 $1$일 확률은 $a$, $-1$일 확률은 $1 - a$이다.
4. (성공의 이어짐) $S = \mathbb{Z}_{\ge 0}$이고 $n \in S$마다 $0 \le a_n \le 1$이 정해져 있으며 $p(n, n + 1) = a_n$, $p(n, 0) = 1 - a_n$, 나머지 $p(n, j)$는 $0$이라 하자. 이 연쇄를 **성공의 이어짐**(success runs)이라 한다.
   - (i) 모든 $n \ge 0$에서 $P_0(X_0 = 0, X_1 = 1, \dots, X_n = n) = a_0 a_1 \cdots a_{n-1}$이고($n = 0$이면 $1$), 모든 시각 $n$에서 $X_n = n$일 확률 $q$는 이 수들의 극한이다.
   - (ii) 모든 $a_n$이 양수라 하자. $q > 0$인 것은 정확히 $\sum_{n=0}^{\infty} (1 - a_n) < \infty$일 때이다.
   - (iii) $a_n = 1 - \frac{1}{(n+2)^2}$이면 $q = \tfrac{1}{2}$이다. 모든 $a_n$이 $1$보다 작은 같은 수이면 $q = 0$이다.
5. (회로망 위의 걷기) $(V, c)$가 [[weighted-network|회로망]]이고 $V$가 가산집합이라 하자. [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 $p(x, y) = c(x, y)/c_x$는 $V$ 위의 전이함수이고, $x \in V$, $n \ge 0$, $E \subseteq V^{\{0, \dots, n\}}$이면 $P_x([E]_{\{0, \dots, n\}}) = \mathrm{P}^x_n(E \cap \operatorname{Pa}_n(x))$이다. 두 항목의 $p_n(x, y)$는 같다. [[recurrent-network|되돌아오는 회로망]]의 돌아올 확률과 닿을 확률은 사건의 확률이다. 곧 $o, x \in V$에서
   $$
   \begin{aligned}
   F(o) &= P_o\Bigl(\bigcup_{n \ge 1} \{X_n = o\}\Bigr), \\
   \operatorname{hit}(x, o) &= P_x\Bigl(\bigcup_{n \ge 0} \{X_n = o\}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Transition functions, $p_n$, distributions, the probabilities $P_\nu$ and $P_i$ of the chain, the coordinates $X_n$, and $\Omega$ are as in the entry on Markov chains on countably many states; $[W]_F$ as in the entry on path space over countably many times, mutual independence as in the entry on expectation on a path space, and "almost surely" as in the entry on events with determined probability. The binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients. $S$ is a nonempty countable set.

The following hold.

1. (The chain that does not move) Let $p(i, i) = 1$ and $p(i, j) = 0$ for $i \ne j$. Then $p_n = p_0$ for all $n \ge 0$, and for every initial distribution $\nu$, almost surely with respect to $P_\nu$ we have $X_n = X_0$ for all $n$.
2. (Independent sequences) Let $(S, \rho)$ be a discrete probability space and $p(i, j) = \rho(j)$ for all $i$, $j$. Then $p_n(i, j) = \rho(j)$ for all $n \ge 1$. $P_\rho$ is the probability in (1) of the entry on independent coordinates and maps that transfer probability with every $\rho_t$ equal to $\rho$, and $X_0, X_1, \dots$ are mutually independent with respect to $P_\rho$.
3. (Walk on the integers) Let $S = \mathbb{Z}$, $0 \le a \le 1$, $p(i, i + 1) = a$, $p(i, i - 1) = 1 - a$, and let all other $p(i, j)$ be $0$.
   - (i) For $i, k \in \mathbb{Z}$ and $n \ge 0$, if $|k| \le n$ and $n + k$ is even, then with $h = \frac{n+k}{2}$
     $$
     \begin{aligned}
     &P_i(X_n = i + k) \\
     &\quad = C(n, h)\,a^{h}(1 - a)^{n-h},
     \end{aligned}
     $$
     and otherwise $P_i(X_n = i + k) = 0$. For $a = \tfrac{1}{2}$ this probability equals $P_n(s_n = k) = N(n, k)/2^n$ of the entry on the simple walk on the integers.
   - (ii) If $n \ge 1$ and $e_1, \dots, e_n \in \{1, -1\}$, then $P_i(X_1 - X_0 = e_1, \dots, X_n - X_{n-1} = e_n)$ is the product of the numbers that are $a$ if $e_l$ is $1$ and $1 - a$ if $e_l$ is $-1$. In particular, the steps $X_l - X_{l-1}$ ($l \ge 1$) are mutually independent with respect to $P_i$, with probability $a$ of the value $1$ and $1 - a$ of the value $-1$.
4. (Success runs) Let $S = \mathbb{Z}_{\ge 0}$, let $0 \le a_n \le 1$ be given for each $n \in S$, and let $p(n, n + 1) = a_n$, $p(n, 0) = 1 - a_n$, and all other $p(n, j)$ be $0$. This chain is called the chain of **success runs**.
   - (i) $P_0(X_0 = 0, X_1 = 1, \dots, X_n = n) = a_0 a_1 \cdots a_{n-1}$ for all $n \ge 0$ (which is $1$ for $n = 0$), and the probability $q$ that $X_n = n$ at every time $n$ is the limit of these numbers.
   - (ii) Let every $a_n$ be positive. Then $q > 0$ if and only if $\sum_{n=0}^{\infty} (1 - a_n) < \infty$.
   - (iii) If $a_n = 1 - \frac{1}{(n+2)^2}$, then $q = \tfrac{1}{2}$. If all $a_n$ are the same number smaller than $1$, then $q = 0$.
5. (Walks on networks) Let $(V, c)$ be a network with $V$ countable. The $p(x, y) = c(x, y)/c_x$ of the entry on walks on a network and their path spaces is a transition function on $V$, and for $x \in V$, $n \ge 0$, $E \subseteq V^{\{0, \dots, n\}}$ we have $P_x([E]_{\{0, \dots, n\}}) = \mathrm{P}^x_n(E \cap \operatorname{Pa}_n(x))$. The $p_n(x, y)$ of the two entries agree. The return probability and the hitting probability of the entry on recurrent networks are probabilities of events. That is, for $o, x \in V$
   $$
   \begin{aligned}
   F(o) &= P_o\Bigl(\bigcup_{n \ge 1} \{X_n = o\}\Bigr), \\
   \operatorname{hit}(x, o) &= P_x\Bigl(\bigcup_{n \ge 0} \{X_n = o\}\Bigr).
   \end{aligned}
   $$
:::

## 직관

연쇄의 틀은 넓습니다. 한쪽 끝에는 전혀 움직이지 않는 연쇄가 있고, 다른 쪽 끝에는 지금 있는 곳을 아예 잊고 매번 새로 뽑는 독립인 열이 있습니다. 그 사이에 한 칸씩 움직이는 걷기가 있습니다.

(4)의 성공의 이어짐은 연속 기록을 세는 놀이와 같습니다. 성공하면 기록이 하나 늘고, 실패하면 $0$부터 다시 셉니다. 매번 같은 양의 확률로 실패하면 한 번도 실패하지 않을 확률은 $0$입니다. 그러나 기록이 길어질수록 실패할 확률이 충분히 빨리 줄어들면 한 번도 실패하지 않을 확률이 양수로 남습니다. 성공할 확률이 모두 양수이면 경계는 실패할 확률의 합이 유한한지에 있습니다.

(5)는 앞의 강의와 이어 줍니다. 회로망에서는 끝없이 긴 경로에 확률을 주지 않고 돌아올 확률을 유한한 시각의 확률의 극한으로 정했습니다. 이제 그 극한이 "언젠가 돌아온다"는 한 사건의 확률입니다.

## 증명

:::idea
유한한 경로의 확률이 전이확률의 곱이라는 것만 쓴다. (3)은 오른쪽 걸음의 개수가 같은 경로들이 확률이 같다는 것, (4)는 곱과 합을 견주는 두 부등식, (5)는 이웃이 아닌 점으로 가는 전이확률이 $0$이라는 것에서 나온다.
:::

:::hint
(4)의 (ii)에서 $b_n = 1 - a_n$이라 하면 $(1 - b_n)(1 + b_n) \le 1$이다. $1 + b_n$들의 곱은 $1$에 $b_n$들의 합을 더한 것 이상이다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)"으로, [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다. $F_n = \{0, \dots, n\}$으로 쓴다.

**(1)** $p = p_0$이므로 $p_{n+1}(i, j) = \sum_{k \in S} p_n(i, k)\,p_0(k, j) = p_n(i, j)$이다. $u \in S^{F_n}$이 상수가 아니면 $\pi_{\nu,n}(u) = 0$이므로 $P_\nu(X_n \ne X_0) = 0$이고, 사건의 (3)의 (i)에 의해 $\bigcup_{n=1}^{\infty} \{X_n \ne X_0\}$의 확률은 $0$이다.

**(2)** $p_1 = p$이고, $p_n(i, k) = \rho(k)$이면 $p_{n+1}(i, j) = \sum_{k \in S} \rho(k)\,\rho(j) = \rho(j)$이다. $u \in S^{F_n}$이면 $P_\rho([u]) = \rho(u(0)) \cdots \rho(u(n))$이고 독립인 좌표의 확률도 같은 값을 주므로 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 (3)의 (iii)에 의해 두 확률은 같다. 독립은 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)의 (ii)이다.

**(3)** (ii) $X_0 = i$일 때 $X_1 - X_0 = e_1, \dots, X_n - X_{n-1} = e_n$인 것은 $u(l) = i + e_1 + \dots + e_l$인 $u \in S^{F_n}$ 하나로 정해지고, $\pi_{\delta_i,n}(u)$는 진술의 곱이다. $P_i(X_0 = i) = 1$이므로 등식이 성립한다. $e_l$만 정하고 나머지를 더하면 $X_l - X_{l-1} = e_l$일 확률은 $a$이거나 $1 - a$이다. 값이 $1$, $-1$이 아닐 확률은 $0$이므로 서로 독립의 등식이 모든 값에서 성립한다. 번호를 $1, \dots, n$ 가운데 일부만 골랐을 때에는 나머지 번호의 $e_l$에 걸쳐 더한다.

(i) $X_n = i + k$인 것은, 확률이 $0$인 집합을 빼면, 걸음 $e_1, \dots, e_n$의 합이 $k$일 때이다. 값이 $1$인 걸음이 $h$개이면 합은 $h - (n - h) = 2h - n$이므로 $h = \frac{n+k}{2}$이고, 이것이 $0$ 이상 $n$ 이하인 정수가 아니면 그런 걸음의 열이 없다. 그런 열은 $\{1, \dots, n\}$의 원소가 $h$개인 부분집합과 하나씩 대응하므로 $C(n, h)$개이고([[number-of-subsets-of-given-size|부분집합의 개수]]), 저마다 확률이 $a^h(1 - a)^{n-h}$이다($0^0 = 1$). $a = \tfrac{1}{2}$이면 $C(n, h)/2^n$이고 정수 위의 단순 걷기의 (2)의 값이다.

**(4)** (i) 첫 등식은 $u(t) = t$인 $u \in S^{F_n}$의 확률이다. 이 집합들은 $n$에 대하여 감소하고 교집합은 모든 $n$에서 $X_n = n$인 경로의 집합이므로 사건의 (3)의 (ii)에 의해 $q$는 그 확률의 극한이다.

(ii) $b_n = 1 - a_n$이라 하자. $0 \le b_n < 1$이다. $0$ 이상 $1$ 이하인 수 $c_1, \dots, c_N$에 대하여 $N$에 대한 귀납법으로
$$
\begin{aligned}
&(1 - c_1) \cdots (1 - c_N) \\
&\quad \ge 1 - (c_1 + \dots + c_N), \\
&(1 + c_1) \cdots (1 + c_N) \\
&\quad \ge 1 + (c_1 + \dots + c_N)
\end{aligned}
$$
이다. 첫째 부등식의 귀납 단계는 왼쪽의 앞 $N$개의 곱을 $R$이라 할 때 $R(1 - c_{N+1}) \ge R - c_{N+1}$이라는 것이고($0 \le R \le 1$), 둘째는 곱이 $1$ 이상이라는 것이다.

$\sum_{n=0}^{\infty} b_n < \infty$라 하자. $\sum_{n=K}^{\infty} b_n \le \tfrac{1}{2}$인 $K$가 있다([[sum-of-a-series|급수의 합의 기호]]의 (2)). $n > K$이면 $a_0 \cdots a_{n-1} \ge a_0 \cdots a_{K-1} \cdot \tfrac{1}{2}$이므로 $q \ge \tfrac{1}{2} a_0 \cdots a_{K-1} > 0$이다. 거꾸로 $\sum_{n=0}^{\infty} b_n = \infty$라 하자. $(1 - b_n)(1 + b_n) = 1 - b_n^2 \le 1$이므로
$$
\begin{aligned}
a_0 \cdots a_{n-1} &\le \frac{1}{(1 + b_0) \cdots (1 + b_{n-1})} \\
&\le \frac{1}{1 + b_0 + \dots + b_{n-1}}
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. 따라서 $q = 0$이다.

(iii) $1 - \frac{1}{(n+2)^2} = \frac{(n+1)(n+3)}{(n+2)^2}$이므로 귀납법으로 $a_0 \cdots a_{n-1} = \frac{n+2}{2(n+1)}$이고 극한은 $\tfrac{1}{2}$이다. $a_n = a < 1$이면 확률은 $a^n$이고 $0$으로 수렴한다.

**(5)** $p(x, y) \ge 0$이고 $y \notin \operatorname{nb}(x)$이면 $p(x, y) = 0$이므로 $\sum_{y \in V} p(x, y) = \sum_{y \in \operatorname{nb}(x)} p(x, y) = 1$이다(회로망 위의 걷기와 경로 공간의 (1)의 (i)). $u \in V^{F_n}$이 $\operatorname{Pa}_n(x)$에 들지 않으면 $u(0) \ne x$이거나 전이확률 하나가 $0$이므로 $\pi_{\delta_x,n}(u) = 0$이고, 들면 $\pi_{\delta_x,n}(u) = m^x_n(u)$이다. $E$에 걸쳐 더하면 확률의 등식이 나온다. $E = \{u : u(n) = y\}$로 두면 $p_n(x, y)$가 같다.

$N \ge 1$이면 $F_N(o)$는 "$X_n = o$인 $1 \le n \le N$이 있다"의 $P_o$에 대한 확률이다. 이 사건들은 $N$에 대하여 증가하고 합집합은 $X_n = o$인 $n \ge 1$이 있다는 사건이므로 사건의 (3)의 (ii)에 의해 그 확률은 $\lim_{N \to \infty} F_N(o) = F(o)$이다. $\operatorname{hit}(x, o)$도 $n \ge 0$으로 바꾸어 같다.
:::

## 예시와 반례

:::example[기울어진 걷기의 네 걸음]
(3)에서 $a = \tfrac{2}{3}$이고 $0$에서 출발합시다. 네 걸음 뒤에 $2$에 있으려면 오른쪽으로 세 번, 왼쪽으로 한 번 가야 하므로 $P_0(X_4 = 2) = 4 \cdot (\tfrac{2}{3})^3 \cdot \tfrac{1}{3} = \tfrac{32}{81}$입니다. $n + k$가 홀수인 $P_0(X_4 = 1)$은 $0$입니다.
:::

:::example[전도도가 다른 두 직선]
(5)에서 $V = \mathbb{Z}$이고 이웃한 정수 사이의 전도도가 모두 $1$이면 (3)의 $a = \tfrac{1}{2}$인 걷기입니다. $0$에서 이웃한 $n$과 $n + 1$ 사이의 전도도를 $2^n$($n \in \mathbb{Z}$)으로 바꾸면 $c_n = 2^{n-1} + 2^n$이고 $p(n, n + 1) = \tfrac{2^n}{2^{n-1} + 2^n} = \tfrac{2}{3}$이므로 (3)의 $a = \tfrac{2}{3}$인 걷기입니다.
:::

:::counterexample[양수가 아닌 성공 확률]
(4)의 (ii)에서 모든 $a_n$이 양수라는 가정을 빼면 결론이 깨질 수 있습니다. $a_0 = 0$이고 나머지 $a_n$이 모두 $1$이면 $\sum_{n=0}^{\infty} (1 - a_n) = 1$로 유한하지만, $0$에서 출발한 연쇄는 늘 $0$에 머무르므로 $q = 0$입니다.
:::

## 확인 질문

:::check[(4)에서 $a_n = 1 - \frac{1}{n+2}$이면 $q$는?]
$1 - a_n = \tfrac{1}{n+2}$의 합은 무한하므로 (ii)에 의해 $q = 0$입니다. 바로 셈해도 $a_0 \cdots a_{n-1} = \tfrac{1}{2} \cdot \tfrac{2}{3} \cdots \tfrac{n}{n+1} = \tfrac{1}{n+1}$이고 $0$으로 수렴합니다.
:::

:::check[(2)의 연쇄에서 $P_i$에 대해서도 $X_0, X_1, \dots$은 서로 독립인가?]
그렇습니다. $X_0$은 거의 확실히 $i$이고 $X_1, X_2, \dots$은 모두 $\rho$를 따릅니다. 유한한 경로의 확률이 $\delta_i(u(0))\,\rho(u(1)) \cdots \rho(u(n))$으로 시각마다의 확률의 곱이기 때문입니다. 다만 $X_0$의 분포는 다른 것과 다를 수 있습니다.
:::

---
title: 세대의 크기의 생성함수
title_en: Generating Function of a Generation Size
aliases: [분기과정의 생성함수, 생성함수의 거듭 합성, generating function of a branching process, iterated generating function]
kind: theorem
field: probability
msc: ["60J80"]
level: undergrad
summary: "분기과정에서 n세대의 크기의 생성함수는 자손 분포의 생성함수를 n번 거듭 합성한 것이다. i 명에서 시작하면 그 i 제곱이다. 닫힌구간 [0, 1] 위에서 연속이고 줄지 않는다는 것과, 이 함수가 세대의 크기의 분포를 정한다는 것도 함께 적는다."
requires: [galton-watson-process, markov-chain-on-countable-states, sum-of-nonnegative-terms-over-a-set, probability-generating-function, continuous-function, power-of-a-real-number, mathematical-induction, geometric-series]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "3.2절, Theorem 3.2.1 (p.38–39)"
    checked: original
    note: "출처의 정리는 G_{n+m}(s) = G_n(G_m(s)) = G_m(G_n(s)) 이고, 한 세대의 구성원마다의 뒤 세대 자손을 서로 독립인 확률변수로 두고 확률변수 개의 합의 생성함수로 증명한다. (2)가 이것이다. 여기서는 분기 성질과 채프먼–콜모고로프 등식으로 증명한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, 식 (10.1)–(10.2) (p.379), 식 (10.5) (p.383), Example 10.10 (p.384), Exercise 4, 5 (p.392), Exercise 8 (a) (p.393)"
    checked: original
    note: "식 (10.5)는 h_{n+1}(z) = h_n(h(z)) 이고, 식 (10.2)는 m세대까지 죽어 없어질 확률의 점화식이다. 예시 '등비수열로 줄어드는 자손 분포'의 분포를 구하는 것이 Exercise 8 의 (a)이다. 출처는 Example 10.11 의 공식에서 얻게 하고, 여기서는 생성함수의 귀납으로 얻는다. Exercise 4 는 더하는 개수가 확률변수인 합의 생성함수가 합성이라는 것이고 Exercise 5 는 그것으로 두 세대 뒤의 생성함수를 설명하라는 것이다. 예시 '이차식의 거듭 합성'은 이차인 생성함수를 거듭 합성하는 Example 10.10 과 같은 발상이고 자손 분포가 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$, 갈톤–왓슨 분기과정 $(Z_n)$과 그 확률 $P_i$, 전이함수 $p$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, $p_n$과 기댓값 $\mathbb{E}_i$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $0^0 = 1$이다.

**분포의 생성함수.** $\mu$가 $\mathbb{Z}_{\ge 0}$ 위의 분포일 때 $s \in [0, 1]$에서
$$
G_\mu(s) = \sum_{k \ge 0} \mu(k)\,s^k
$$
로 정한 함수 $G_\mu : [0, 1] \to [0, 1]$을 $\mu$의 생성함수라 한다. 이것은 이산 확률공간 $(\mathbb{Z}_{\ge 0}, \mu)$ 위의 확률변수 $X(k) = k$의 [[probability-generating-function|확률 생성함수]] $h_X$를 $[0, 1]$로 제한한 것이다. $f = G_\rho$로 쓰고, $n \ge 0$에 대하여
$$
f_n(s) = \mathbb{E}_1(s^{Z_n}) = \sum_{k \ge 0} P_1(Z_n = k)\,s^k
$$
로 쓴다.

다음이 성립한다. $i$, $m$, $n$은 $0$ 이상인 정수이고 $s \in [0, 1]$이다.

1. ($i$명에서 시작할 때) $\sum_{j \ge 0} p(i, j)\,s^j = f(s)^i$이고 $\mathbb{E}_i(s^{Z_n}) = f_n(s)^i$이다.
2. (거듭 합성) $f_0(s) = s$, $f_1 = f$이고 $f_{m+n}(s) = f_m(f_n(s))$이다. 특히 $f_{n+1}(s) = f(f_n(s)) = f_n(f(s))$이다.
3. (연속과 단조) $\mu$가 $\mathbb{Z}_{\ge 0}$ 위의 분포이면 $G_\mu$는 $[0, 1]$에서 연속이고, $s \le t$이면 $G_\mu(s) \le G_\mu(t)$이며, $G_\mu(0) = \mu(0)$, $G_\mu(1) = 1$이다. $\mu(0) < 1$이면 $s < t$일 때 $G_\mu(s) < G_\mu(t)$이다. $f$와 모든 $f_n$이 이런 함수이다.
4. (비어 있을 확률) $P_i(Z_n = 0) = f_n(0)^i$이다.
5. (분포의 판정) $\mu$가 $\mathbb{Z}_{\ge 0}$ 위의 분포이고 모든 $s \in [0, 1)$에서 $f_n(s) = G_\mu(s)$이면, 모든 $k \ge 0$에서 $P_1(Z_n = k) = \mu(k)$이다.
:::

:::english
The offspring distribution $\rho$, the Galton–Watson branching process $(Z_n)$ with its probabilities $P_i$, and the transition function $p$ are as in the entry on the Galton–Watson branching process; $p_n$ and the expectations $\mathbb{E}_i$ are as in the entry on Markov chains on countably many states. Powers are as in the entry on powers of a real number, with $0^0 = 1$.

**Generating function of a distribution.** For a distribution $\mu$ on $\mathbb{Z}_{\ge 0}$, the function $G_\mu : [0, 1] \to [0, 1]$ given for $s \in [0, 1]$ by
$$
G_\mu(s) = \sum_{k \ge 0} \mu(k)\,s^k
$$
is called the generating function of $\mu$. It is the restriction to $[0, 1]$ of the probability generating function $h_X$ of the random variable $X(k) = k$ on the discrete probability space $(\mathbb{Z}_{\ge 0}, \mu)$. We write $f = G_\rho$, and for $n \ge 0$
$$
f_n(s) = \mathbb{E}_1(s^{Z_n}) = \sum_{k \ge 0} P_1(Z_n = k)\,s^k.
$$

The following hold. Here $i$, $m$, $n$ are nonnegative integers and $s \in [0, 1]$.

1. (Starting from $i$ individuals) $\sum_{j \ge 0} p(i, j)\,s^j = f(s)^i$ and $\mathbb{E}_i(s^{Z_n}) = f_n(s)^i$.
2. (Iteration) $f_0(s) = s$, $f_1 = f$, and $f_{m+n}(s) = f_m(f_n(s))$. In particular, $f_{n+1}(s) = f(f_n(s)) = f_n(f(s))$.
3. (Continuity and monotonicity) If $\mu$ is a distribution on $\mathbb{Z}_{\ge 0}$, then $G_\mu$ is continuous on $[0, 1]$, $G_\mu(s) \le G_\mu(t)$ for $s \le t$, and $G_\mu(0) = \mu(0)$, $G_\mu(1) = 1$. If $\mu(0) < 1$, then $G_\mu(s) < G_\mu(t)$ for $s < t$. The function $f$ and all $f_n$ are functions of this kind.
4. (Probability of being empty) $P_i(Z_n = 0) = f_n(0)^i$.
5. (Identifying the distribution) If $\mu$ is a distribution on $\mathbb{Z}_{\ge 0}$ and $f_n(s) = G_\mu(s)$ for all $s \in [0, 1)$, then $P_1(Z_n = k) = \mu(k)$ for all $k \ge 0$.
:::

## 직관

세대의 크기의 분포를 바로 셈하려면 합성곱을 거듭해야 합니다. 생성함수로 바꾸면 합성곱은 곱이 되고, "지금 몇 명인지에 따라 그만큼 거듭제곱한다"는 일은 함수의 합성이 됩니다. $Z_n = k$일 때 다음 세대의 생성함수가 $f(s)^k$이므로, $k$에 대하여 평균하면 $f_n$에 $f(s)$를 넣은 것입니다.

$s$를 확률로 읽으면 이렇게 말할 수 있습니다. $n$세대의 사람마다 서로 독립으로 확률 $s$로 표를 준다고 하면, $f_n(s)$는 모두가 표를 받을 확률입니다. $s = 0$이면 아무도 표를 받지 못하므로 모두가 받는 것은 $n$세대가 비어 있을 때뿐입니다. 그래서 $f_n(0)$은 $n$세대까지 집안이 끊길 확률이고, 이 수열은 $0$에서 시작해 $f$를 거듭 적용한 것입니다.

## 증명

:::idea
분포의 합성곱의 생성함수는 생성함수의 곱이다. 분기 성질과 함께 쓰면 (1)이고, $n$번째 세대의 상태로 나누면 (2)이다.
:::

:::hint
$\sum_j (u * v)(j)\,s^j$에 분기과정의 항목의 (1)의 (ii)를 $F(j) = s^j$로 써 보라.
:::

:::hint
$p_{m+n}(1, j) = \sum_k p_m(1, k)\,p_n(k, j)$의 양변에 $s^j$를 곱해 더한다.
:::

:::proof
$\mu$가 분포이면 $0 \le G_\mu(s) \le \sum_{k \ge 0} \mu(k) = 1$이고, 확률 생성함수의 정의에서 $G_\mu$는 $h_X$의 제한이다. $f_n$의 두 표현이 같은 것은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]](아래에서 "연쇄")의 (3)의 (ii)이다. 곧 $\mu_n(k) = P_1(Z_n = k)$이면 $f_n = G_{\mu_n}$이다.

**(1)** $u$, $v$가 $\mathbb{Z}_{\ge 0}$ 위의 분포이면 [[galton-watson-process|갈톤–왓슨 분기과정]]의 (1)의 (ii)에서 $F(j) = s^j$로 두어
$$
\begin{aligned}
&G_{u * v}(s) \\
&= \sum_{a \ge 0} \sum_{b \ge 0} s^{a+b}\,u(a)\,v(b) \\
&= G_u(s)\,G_v(s)
\end{aligned}
$$
이다. $G_{\delta_0}(s) = s^0 = 1$이므로 $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $G_{\mu^{*i}} = (G_\mu)^i$이다. $\mu = \rho$로 두면 첫 등식이다. $\mu = \mu_n$으로 두면 분기과정의 (4)에 의해 $\mu_n^{*i}(j) = P_i(Z_n = j)$이므로 $\mathbb{E}_i(s^{Z_n}) = \sum_{j \ge 0} P_i(Z_n = j)\,s^j = f_n(s)^i$이다.

**(2)** $P_1(Z_0 = 1) = 1$이므로 $f_0(s) = s$이고, $P_1(Z_1 = k) = \rho(k)$이므로 $f_1 = f$이다. 연쇄의 (2)와 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9), 그리고 (1)에 의해
$$
\begin{aligned}
&f_{m+n}(s) \\
&= \sum_{k \ge 0} p_m(1, k) \sum_{j \ge 0} p_n(k, j)\,s^j \\
&= \sum_{k \ge 0} p_m(1, k)\,f_n(s)^k \\
&= f_m(f_n(s))
\end{aligned}
$$
이다. $m = 1$이거나 $n = 1$인 경우가 마지막 문장이다.

**(3)** $\varepsilon > 0$이면 $\sum_{k > K} \mu(k) \le \varepsilon$인 자연수 $K$가 있다. $0 \le s \le t \le 1$이면 $t^k - s^k = (t - s)\sum_{j=0}^{k-1} t^{k-1-j} s^j \le k(t - s)$이고 $t^k - s^k \le 1$이므로
$$
\begin{aligned}
0 &\le G_\mu(t) - G_\mu(s) \\
&\le \sum_{k=1}^{K} \mu(k)\,k\,(t - s) + \varepsilon \\
&\le K(t - s) + \varepsilon
\end{aligned}
$$
이다. $|t - s| \le \tfrac{\varepsilon}{K}$이면 두 값의 차가 $2\varepsilon$ 이하이므로 $G_\mu$는 $[0, 1]$에서 [[continuous-function|연속함수]]이고, 왼쪽 부등식에서 $G_\mu(s) \le G_\mu(t)$이다. $0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$이므로 $G_\mu(0) = \mu(0)$이다. $\mu(0) < 1$이면 $\mu(k) > 0$인 $k \ge 1$이 있고, $s < t$이면 $\mu(k)\,s^k < \mu(k)\,t^k$이며 나머지 항에서는 $\le$가 성립하므로 $G_\mu(s) < G_\mu(t)$이다. 합이 유한하기 때문이다.

**(4)** (1)에 $s = 0$을 넣는다. $\mathbb{E}_i(0^{Z_n}) = P_i(Z_n = 0)$이다.

**(5)** $f_n$과 $G_\mu$는 $(\mathbb{Z}_{\ge 0}, \mu_n)$과 $(\mathbb{Z}_{\ge 0}, \mu)$ 위의 $X(k) = k$의 확률 생성함수의 제한이다. $\mu_n(k)$와 $\mu(k)$를 계수로 하는 두 멱급수의 합이 $[0, 1)$에서 같다. 두 분포가 다르다고 하고 $\mu_n(r) \ne \mu(r)$인 가장 작은 $r$을 잡자. $0 < s \le \tfrac{1}{2}$이면 $\sum_{k \ge r} (\mu_n(k) - \mu(k))\,s^k = 0$이므로 $s^r$으로 나누어
$$
\begin{aligned}
&|\mu_n(r) - \mu(r)| \\
&\le \sum_{k > r} |\mu_n(k) - \mu(k)|\,s^{k-r} \\
&\le \sum_{l \ge 1} s^l = \frac{s}{1 - s} \le 2s
\end{aligned}
$$
이다([[geometric-series|등비급수]]의 (2)). $s$는 얼마든지 작게 잡을 수 있으므로 왼쪽은 $0$이고, 이것은 모순이다.
:::

## 예시와 반례

:::example[등비수열로 줄어드는 자손 분포]
$\rho(k) = 2^{-k-1}$이면 $f(s) = \tfrac{1}{2} \cdot \tfrac{1}{1 - s/2} = \tfrac{1}{2 - s}$입니다. 귀납법으로
$$
f_n(s) = \frac{n - (n - 1)s}{(n + 1) - ns}
$$
입니다. $n = 0$이면 $s$이고, $\frac{1}{2 - f_n(s)} = \frac{(n + 1) - ns}{(n + 2) - (n + 1)s}$이기 때문입니다. 이것을 등비급수로 펼치면 상수항은 $\tfrac{n}{n+1}$이고 $k \ge 1$에서 $s^k$의 계수는 $\tfrac{n^{k-1}}{(n+1)^{k+1}}$입니다($n \ge 1$). 계수는 $0$ 이상이고 합이 $f_n(1) = 1$이므로 (5)에 의해 $P_1(Z_n = 0) = \tfrac{n}{n+1}$, $P_1(Z_n = k) = \tfrac{n^{k-1}}{(n+1)^{k+1}}$입니다.
:::

:::example[이차식의 거듭 합성]
$\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$이면 $f(s) = \tfrac{1}{3} + \tfrac{1}{6}s + \tfrac{1}{2}s^2$입니다. $f_1(0) = \tfrac{1}{3}$, $f_2(0) = f(\tfrac{1}{3}) = \tfrac{4}{9}$, $f_3(0) = f(\tfrac{4}{9}) = \tfrac{41}{81}$이 차례로 $1$, $2$, $3$세대에 집안이 비어 있을 확률입니다. $f_n$의 차수는 $2^n$이지만 $0$에서의 값만 필요하면 이렇게 수 하나씩만 셈하면 됩니다.
:::

:::counterexample[거듭제곱과 거듭 합성의 혼동]
$f_n(s)$는 $f(s)^n$이 아닙니다. 위의 이차식에서 $f_2(0) = \tfrac{4}{9}$이지만 $f(0)^2 = \tfrac{1}{9}$입니다. $f(s)^2$은 두 명에서 시작한 과정의 $1$세대의 생성함수이고, $f_2(s)$는 한 명에서 시작한 과정의 $2$세대의 생성함수입니다.
:::

## 확인 질문

:::check[$\rho(0) = 1 - a$, $\rho(1) = a$이면 $f_n$은?]
$f(s) = 1 - a + as$이고 $1 - f(s) = a(1 - s)$입니다. 거듭 합성하면 $1 - f_n(s) = a^n(1 - s)$이므로 $f_n(s) = 1 - a^n + a^n s$입니다. 한 명이 $n$번 살아남을 확률이 $a^n$이라는 것과 맞습니다.
:::

:::check[$\rho(0) = 0$이고 $\rho(1) = \rho(2) = \tfrac{1}{2}$일 때 $P_1(Z_2 = 3)$은?]
$f(s) = \tfrac{1}{2}s + \tfrac{1}{2}s^2$이고 $f_2(s) = \tfrac{1}{2}f(s) + \tfrac{1}{2}f(s)^2$입니다. $f(s)$에는 $s^3$이 없고 $f(s)^2 = \tfrac{1}{4}s^2 + \tfrac{1}{2}s^3 + \tfrac{1}{4}s^4$이므로 $s^3$의 계수는 $\tfrac{1}{4}$입니다. (5)에 의해 $P_1(Z_2 = 3) = \tfrac{1}{4}$입니다.
:::

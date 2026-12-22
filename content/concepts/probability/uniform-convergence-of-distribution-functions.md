---
title: 분포수렴과 고른 수렴
title_en: Convergence in Distribution to a Continuous Limit Is Uniform
aliases: [분포수렴은 고른 수렴, 누적분포함수의 고른 수렴, uniform convergence of distribution functions]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 확률변수 W_n 이 연속인 누적분포함수 F 로 분포수렴하면, 양의 실수 ε 마다 하나의 번호 N 이 모든 점 t 에서 함께 통해 |F_{W_n}(t) − F(t)| ≤ ε 이다. 따라서 t_n 이 t 로 수렴하면 F_{W_n}(t_n) 도 F(t) 로 수렴한다. 증명은 F 의 값을 k 등분하는 유한 개의 점을 상한으로 정하고 단조증가인 두 함수를 그 사이에 끼운다.
requires: [function, finite-set, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, upper-bound-and-supremum, least-upper-bound-property, maximum-of-finite-set, limit-of-sequence, continuous-function, sequences-and-continuity, derivative-and-monotonicity, limit-at-infinity, standard-normal-cumulative-function, de-moivre-laplace-for-bernoulli-trials, cumulative-distribution-function, convergence-in-distribution]
proof: full
sources:
  - ref: ross-fundamentals-stein-method
    loc: "1.1.1 Probability Metrics, p.5 (187–190줄)"
    checked: original
    note: "콜모고로프 거리가 누적분포함수 사이의 가장 큰 거리이고, 정해진 분포로 이 거리에서 수렴하면 'implies weak convergence' 라고 적는다. (1)에서 고른 수렴이 분포수렴을 주는 방향이 이것이다. 거꾸로 가는 방향과 (2)는 극한이 연속인 누적분포함수일 때의 것이고, 증명은 이 사이트가 F 의 값을 k 등분하는 점을 상한으로 정해 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
누적분포함수 $F_X$와 확률공간의 열에 관한 말은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 연속인 누적분포함수와 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$이 정해져 있고 $F$가 연속인 누적분포함수라 하자.

1. (고른 수렴) $W_n$이 $F$로 분포수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$과 모든 실수 $t$에서
   $$
   |F_{W_n}(t) - F(t)| \le \varepsilon
   $$
   일 때이다. 여기서 $N$은 $t$에 따라 달라지지 않는다.
2. (움직이는 점) $W_n$이 $F$로 분포수렴하고 수열 $(t_n)$이 실수 $t$로 수렴하면, $n$번째 항이 $P_n(W_n \le t_n)$인 수열은 $F(t)$로 수렴한다.
:::

:::english
The cumulative distribution function $F_X$ and the terminology for sequences of probability spaces are as in the entry on cumulative distribution functions; continuous distribution functions and convergence in distribution are as in the entry on convergence in distribution to a continuous distribution function. Convergence of sequences is as in the entry on limits of sequences. Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $W_n$ on it are given, and let $F$ be a continuous distribution function.

1. (Uniform convergence) $W_n$ converges in distribution to $F$ exactly when, for every positive real $\varepsilon$, there is a natural number $N$ such that for all natural numbers $n \ge N$ and all real $t$
   $$
   |F_{W_n}(t) - F(t)| \le \varepsilon .
   $$
   Here $N$ does not depend on $t$.
2. (Moving points) If $W_n$ converges in distribution to $F$ and the sequence $(t_n)$ converges to a real $t$, then the sequence with $n$th term $P_n(W_n \le t_n)$ converges to $F(t)$.
:::

## 직관

분포수렴은 자리 $t$마다 따로 확인하는 조건입니다. $\varepsilon$이 주어졌을 때 얼마나 큰 $n$부터 차가 $\varepsilon$ 이하인지가 $t$마다 다를 수 있고, 자리는 무한히 많으므로 모든 자리에 통하는 번호가 있는지는 당장 분명하지 않습니다. 이 정리는 극한이 연속인 누적분포함수이면 그런 번호가 늘 있다고 말합니다.

까닭은 두 함수가 모두 단조증가라는 데 있습니다. 경사가 완만한 산길에 표지판을 몇 개 세워, 이웃한 두 표지판의 높이 차가 작게 해 두었다고 합시다. 다른 산길이 표지판이 있는 자리에서마다 거의 같은 높이를 지나고 그 길도 내려가는 일이 없다면, 표지판 사이에서도 두 길의 높이는 크게 다를 수 없습니다. 표지판 사이에서 둘째 길은 양 끝의 높이 사이에 갇히기 때문입니다. 표지판은 유한 개이므로 번호도 유한 개만 견주면 됩니다.

$F$의 연속은 표지판을 세우는 데 쓰입니다. $F$가 뛰지 않으므로 높이가 정확히 $1/k, 2/k, \dots, (k-1)/k$인 자리가 모두 있습니다. $F$가 $-\infty$에서 $0$으로, $\infty$에서 $1$로 간다는 것은 첫 표지판의 왼쪽과 마지막 표지판의 오른쪽을 처리하는 데 쓰입니다. 그 바깥에서 두 함수는 모두 $0$에 가깝거나 모두 $1$에 가깝습니다.

(2)는 고른 수렴의 쓰임입니다. $P_n(W_n \le t_n)$처럼 자리까지 $n$과 함께 움직이는 확률은 분포수렴의 정의만으로는 다룰 수 없습니다.

## 증명

:::idea
$1/k \le \varepsilon/2$인 $k$를 잡고, $F$의 값이 $i/k$인 점 $t_i$를 상한으로 정한다. $n$이 크면 유한 개의 점 $t_1, \dots, t_{k-1}$에서 모두 차가 $\varepsilon/2$ 이하이다. 나머지 점에서는 두 함수가 단조증가라는 것으로 이웃한 두 점의 값 사이에 끼운다.
:::

:::hint
$F(t) = i/k$인 점은 여럿일 수 있습니다. 하나를 고르는 대신 $\{t : F(t) \le i/k\}$의 상한을 생각해 보세요.
:::

:::hint
$t_i \le t \le t_{i+1}$이면 $F_{W_n}(t)$는 $F_{W_n}(t_i)$와 $F_{W_n}(t_{i+1})$ 사이에 있고, $F(t)$는 $i/k$와 $(i+1)/k$ 사이에 있습니다.
:::

:::proof
[[cumulative-distribution-function|누적분포함수]]의 (1)에 의해 $F_{W_n}$은 단조증가이고 값이 $0$ 이상 $1$ 이하이다. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 정의와 (5)의 (i)에 의해 $F$도 그렇다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**1의 증명.** 오른쪽 조건이 성립하면 $W_n$이 $F$로 분포수렴한다. 실수 $t$와 양의 실수 $\varepsilon$에 대하여 조건을 $\varepsilon/2$에 쓰면, $N$ 이상인 모든 $n$에서 $|F_{W_n}(t) - F(t)| \le \varepsilon/2 < \varepsilon$이기 때문이다.

거꾸로 $W_n$이 $F$로 분포수렴한다고 하고 양의 실수 $\varepsilon$이 주어졌다고 하자. [[archimedean-property|아르키메데스 성질]]에 의해 $2 \le k$이고 $2/\varepsilon \le k$인 자연수 $k$가 있다. 그러면 $1/k \le \varepsilon/2$이다.

*점 $t_i$.* $1 \le i \le k - 1$인 정수 $i$마다 $E_i = \{x \in \mathbb{R} : F(x) \le i/k\}$로 두자. $0 < i/k < 1$이다. $F$가 $-\infty$에서 $0$으로 수렴하므로 $F(x) < i/k$인 $x$가 있고, 따라서 $E_i \ne \emptyset$이다. $F$가 $\infty$에서 $1$로 수렴하므로 $F(u) > i/k$인 $u$가 있고, $F$가 단조증가이므로 $u \le x$인 $x$는 $E_i$의 원소가 아니다. 곧 $u$는 $E_i$의 상계이다. [[least-upper-bound-property|최소상계 성질]]에 의해 $E_i$의 상한이 있고, [[upper-bound-and-supremum|상계와 상한]]의 (1)에 의해 하나뿐이다. $t_i = \sup E_i$로 정한다.

$F(t_i) = i/k$임을 보인다. $F(t_i) > i/k$라 하자. $F$가 $t_i$에서 연속이므로 [[continuous-function|연속함수]]의 (7)에 의해 양의 실수 $\delta$가 있어 $|x - t_i| < \delta$인 모든 $x$에서 $F(x) > i/k$이다. $x > t_i - \delta$이면, $x < t_i + \delta$일 때는 이 때문에, $t_i + \delta \le x$일 때는 $F(x) \ge F(t_i)$이기 때문에 $F(x) > i/k$이다. 따라서 $t_i - \delta$가 $E_i$의 상계이고, 이것은 $t_i$가 가장 작은 상계라는 것과 모순이다. $F(t_i) < i/k$라 하면 같은 (7)에 의해 양의 실수 $\delta$가 있어 $F(t_i + \delta/2) < i/k$이고, $t_i + \delta/2 \in E_i$가 되어 $t_i$가 상계라는 것과 모순이다. 따라서 $F(t_i) = i/k$이다.

$1 \le i < j \le k - 1$이면 $F(t_i) < F(t_j)$이므로, $t_j \le t_i$일 수 없고(그러면 $F(t_j) \le F(t_i)$이다) $t_i < t_j$이다.

*번호 $N$.* $1 \le i \le k - 1$인 $i$마다, 분포수렴에 의해 "$n \ge M$인 모든 자연수 $n$에서 $|F_{W_n}(t_i) - F(t_i)| \le \varepsilon/2$"인 자연수 $M$이 있다. [[well-ordering-principle|정렬 원리]]에 의해 그런 $M$ 가운데 가장 작은 것이 있고 그것을 $N_i$라 하자. $N$을 $N_1, \dots, N_{k-1}$의 최댓값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1))이라 하자.

*모든 $t$에서의 어림.* $n \ge N$이고 $t$가 실수라 하자. 세 경우로 나눈다.

첫째, $t < t_1$이면 $0 \le F(t) \le F(t_1) = 1/k \le \varepsilon$이고
$$
\begin{aligned}
0 &\le F_{W_n}(t) \le F_{W_n}(t_1) \\
&\le \frac1k + \frac{\varepsilon}{2} \le \varepsilon
\end{aligned}
$$
이다. 두 수가 모두 $0$ 이상 $\varepsilon$ 이하이므로 차의 절댓값은 $\varepsilon$ 이하이다.

둘째, $t_{k-1} \le t$이면 $1 - 1/k = F(t_{k-1}) \le F(t) \le 1$이고
$$
\begin{aligned}
1 &\ge F_{W_n}(t) \ge F_{W_n}(t_{k-1}) \\
&\ge 1 - \frac1k - \frac{\varepsilon}{2} \ge 1 - \varepsilon
\end{aligned}
$$
이다. 두 수가 모두 $1 - \varepsilon$ 이상 $1$ 이하이므로 차의 절댓값은 $\varepsilon$ 이하이다.

셋째, $t_1 \le t < t_{k-1}$이면 $t_i \le t$인 $i$ 가운데 가장 큰 것을 $i$라 하자. $i \le k - 2$이고 $t_i \le t < t_{i+1}$이다. $i/k \le F(t) \le (i + 1)/k$이므로
$$
\begin{aligned}
F_{W_n}(t) &\le F_{W_n}(t_{i+1}) \\
&\le \frac{i + 1}{k} + \frac{\varepsilon}{2} \\
&\le F(t) + \frac1k + \frac{\varepsilon}{2} \\
&\le F(t) + \varepsilon, \\
F_{W_n}(t) &\ge F_{W_n}(t_i) \\
&\ge \frac{i}{k} - \frac{\varepsilon}{2} \\
&\ge F(t) - \frac1k - \frac{\varepsilon}{2} \\
&\ge F(t) - \varepsilon
\end{aligned}
$$
이다. [[absolute-value|절댓값]]의 (8)에 의해 $|F_{W_n}(t) - F(t)| \le \varepsilon$이다.

**2의 증명.** 양의 실수 $\varepsilon$이 주어졌다고 하자. (1)에 의해 자연수 $N_1$이 있어 $n \ge N_1$이면 모든 실수 $x$에서 $|F_{W_n}(x) - F(x)| \le \varepsilon/3$이고, 특히 $x = t_n$에서 그렇다. $F$가 연속이므로 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $F(t_n)$의 수열은 $F(t)$로 수렴하고, 자연수 $N_2$가 있어 $n \ge N_2$이면 $|F(t_n) - F(t)| < \varepsilon/3$이다. $n$이 $N_1$과 $N_2$ 이상이면 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
&|F_{W_n}(t_n) - F(t)| \\
&\quad \le |F_{W_n}(t_n) - F(t_n)| \\
&\qquad + |F(t_n) - F(t)| \\
&\quad < \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[앞면의 수가 절반보다 하나 많은 것까지의 확률]
공정한 동전을 $n$번 던진 앞면의 수를 $k_n$이라 하면, 표준화한 $W_n = (k_n - n/2)/(\sqrt{n}/2)$는 [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (4)에 의해 $\Phi$로 분포수렴합니다. "$k_n \le n/2 + 1$"은 "$W_n \le 2/\sqrt{n}$"과 같은 사건입니다. 오른쪽 끝 $2/\sqrt{n}$이 $n$과 함께 움직이므로 분포수렴의 정의를 바로 쓸 수 없지만, $2/\sqrt{n}$은 $0$으로 수렴하므로 (2)에 의해
$$
P_n\Bigl(k_n \le \frac{n}{2} + 1\Bigr)
$$
의 수열은 $\Phi(0) = \tfrac12$로 수렴합니다. 하나를 더 허락한 것은 극한에서 아무 차이도 만들지 않습니다.
:::

:::counterexample[극한 함수가 $\infty$에서 $1$로 가지 않는 상수열]
$W_n$을 값이 $n$인 상수 확률변수라 합시다. $t$를 정하면 $n > t$인 모든 $n$에서 $F_{W_n}(t) = 0$이므로, 모든 점에서의 극한은 값이 $0$인 상수함수이고 이것은 단조증가인 연속함수입니다. 그러나 $t = n$에서 $F_{W_n}(n) = 1$이므로 $|F_{W_n}(t) - 0| \le \tfrac12$가 모든 $t$에서 성립하는 $n$은 하나도 없습니다. 상수함수 $0$은 $\infty$에서 $1$로 수렴하지 않아 연속인 누적분포함수가 아닙니다. 증명의 둘째 경우가 쓴 $F(t_{k-1}) = 1 - 1/k$인 점이 여기에는 없습니다.
:::

## 확인 질문

:::check[값이 $\tfrac1n$인 상수 확률변수의 누적분포함수는 모든 점에서 수렴한다. 이 수렴은 고른 수렴인가?]
아닙니다. 모든 점에서의 극한은 $t \le 0$에서 $0$, $t > 0$에서 $1$인 함수 $G$입니다. $t = \tfrac{1}{2n}$에서 $F_{W_n}(t) = 0$이고 $G(t) = 1$이므로, 어느 $n$에서나 차가 $1$인 점이 있습니다. $G$는 $0$에서 연속이 아니어서 이 정리의 $F$가 될 수 없습니다. 증명에서 $G$의 값이 $\tfrac12$인 점은 없습니다.
:::

:::check[$W_n$이 $\Phi$로 분포수렴할 때 $P_n(W_n \le n)$의 수열의 극한은 무엇인가? (2)를 쓸 수 있는가?]
$n$번째 항이 $n$인 수열은 수렴하지 않으므로 (2)를 쓸 수 없습니다. (1)을 쓰면 됩니다. 차 $|P_n(W_n \le n) - \Phi(n)|$은 $n$이 커질 때 $0$으로 가고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(n)$은 $1$로 수렴하므로 극한은 $1$입니다.
:::

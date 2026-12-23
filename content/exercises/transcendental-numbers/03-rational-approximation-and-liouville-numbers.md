---
written_by: Claude
status: reviewed
sources:
  - ref: kumar-thangadurai-waldschmidt-liouville
    loc: "1절 Introduction, Corollary 1 (p.3) — 문제 '리우빌 수의 제곱과 역수'의 결론을 품는 정리(유리수 계수의 유리식에 리우빌 수를 대입한 값은 리우빌 수이다)"
added: 2026-12-23
---

:::exercise[황금비에 세제곱만큼 가까운 분수]
$\varphi = \dfrac{1 + \sqrt{5}}{2}$라 하자. $\varphi$는 $X^2 - X - 1$의 근이다.

1. 모든 자연수 $q$와 모든 정수 $p$에서 $\Bigl|\varphi - \dfrac{p}{q}\Bigr| > \dfrac{4}{25q^2}$임을 보여라.
2. $\Bigl|\varphi - \dfrac{p}{q}\Bigr| < \dfrac{1}{q^3}$인 자연수 $q$와 정수 $p$를 모두 구하라. $2.236 < \sqrt{5} < 2.238$을 써도 좋다.
:::

:::solution
**1.** $f = X^2 - X - 1$에 [[liouville-approximation-theorem|리우빌의 근사 정리]]의 (1)을 쓴다. $\varphi > 0$이므로
$$
\begin{aligned}
M &= 1 \cdot |-1| + 2 \cdot 1 \cdot (\varphi + 1) \\
&= 2\varphi + 3
\end{aligned}
$$
이다. $\Bigl(\dfrac{9}{4}\Bigr)^2 = \dfrac{81}{16} > 5$이므로 $\sqrt{5} < \dfrac{9}{4}$이고, $\varphi < \dfrac{13}{8}$, $M < \dfrac{13}{4} + 3 = \dfrac{25}{4}$이다.

$f$에는 유리수인 근이 없다. $f(y) = 0$이면 $(2y - 1)^2 = 4y^2 - 4y + 1 = 5$이므로 $2y - 1$은 $\sqrt{5}$이거나 $-\sqrt{5}$이다. $5$는 제곱수가 아니므로 $\sqrt{5}$는 무리수이고([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)) $y$는 유리수가 아니다. 따라서 모든 $p$, $q$에서 $f(p/q) \ne 0$이고
$$
\Bigl|\varphi - \frac{p}{q}\Bigr| \ge \frac{1}{Mq^2} > \frac{4}{25q^2}
$$
이다.

**2.** 주어진 부등식과 1에 의해 $\dfrac{4}{25q^2} < \dfrac{1}{q^3}$, 곧 $4q < 25$이므로 $q \le 6$이다. 주어진 부등식의 양변에 $q$를 곱하면 $|q\varphi - p| < \dfrac{1}{q^2}$이다. $1.618 < \varphi < 1.619$이므로 $q$마다 다음과 같다.

- $q = 1$: $1 < \varphi < 2$이므로 $|\varphi - p| < 1$인 정수는 $p = 1$, $2$이다.
- $q = 2$: $3.236 < 2\varphi < 3.238$이다. $p = 3$이면 $|2\varphi - 3| < 0.238 < \dfrac{1}{4}$이고, 다른 정수 $p$에서는 $|2\varphi - p| > 0.76$이다.
- $q = 3$: $4.854 < 3\varphi < 4.857$이므로 모든 정수 $p$에서 $|3\varphi - p| > 0.14 > \dfrac{1}{9}$이다.
- $q = 4$: $6.472 < 4\varphi < 6.476$이므로 모든 정수 $p$에서 $|4\varphi - p| > 0.47 > \dfrac{1}{16}$이다.
- $q = 5$: $8.09 < 5\varphi < 8.095$이므로 모든 정수 $p$에서 $|5\varphi - p| \ge 0.09 > \dfrac{1}{25}$이다.
- $q = 6$: $9.708 < 6\varphi < 9.714$이므로 모든 정수 $p$에서 $|6\varphi - p| > 0.28 > \dfrac{1}{36}$이다.

따라서 구하는 분수는 $\dfrac{1}{1}$, $\dfrac{2}{1}$, $\dfrac{3}{2}$, 곧 $(q, p) = (1, 1)$, $(1, 2)$, $(2, 3)$ 셋이다.
:::

:::exercise[한정 기호의 순서를 바꾼 조건]
$x$를 실수, $q$를 $2$ 이상인 자연수라 하자.

1. 양의 실수 $\delta$가 있어, $qx \ne p$인 모든 정수 $p$에서 $\Bigl|x - \dfrac{p}{q}\Bigr| \ge \dfrac{\delta}{q}$임을 보여라.
2. 모든 자연수 $n$에 대하여 $0 < \Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{q^n}$인 정수 $p$가 있을 수는 없음을 보여라.
3. $x$가 [[liouville-number|리우빌 수]]라는 정의와 2의 조건은 무엇이 다른가?
:::

:::solution
**1.** $m = \lfloor qx \rfloor$로 두자([[floor-function|바닥 함수]]).

$qx$가 정수이면 $qx \ne p$인 정수 $p$에서 $qx - p$는 $0$이 아닌 정수이므로 $|qx - p| \ge 1$이다. $\delta = 1$로 둔다.

$qx$가 정수가 아니면 바닥 함수의 (5)에 의해 $m < qx < m + 1$이다. 정수 $p$는 $p \le m$이거나 $p \ge m + 1$이고, 앞의 경우 $|qx - p| \ge qx - m$, 뒤의 경우 $|qx - p| \ge m + 1 - qx$이다. 두 양수 $qx - m$과 $m + 1 - qx$ 가운데 크지 않은 쪽을 $\delta$로 둔다.

어느 경우에나 $|qx - p| \ge \delta$이고, 양변을 $q$로 나누면 구하는 부등식이다.

**2.** 1의 $\delta$를 잡자. $0 < |x - p/q|$이면 $qx \ne p$이므로 $|x - p/q| \ge \dfrac{\delta}{q}$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\dfrac{q}{\delta} < n$인 자연수 $n$이 있고, [[bernoulli-inequality|베르누이 부등식]]에 의해 $q^n \ge 2^n \ge 1 + n > \dfrac{q}{\delta}$이다. 따라서 이 $n$에서는 $\dfrac{1}{q^n} < \dfrac{\delta}{q}$이고, $0 < |x - p/q| < \dfrac{1}{q^n}$인 정수 $p$는 없다.

**3.** 리우빌 수의 정의에서는 $n$이 먼저 주어지고 $q$와 $p$를 $n$에 따라 정한다. 2의 조건에서는 $q$를 먼저 정해 놓고 모든 $n$에 그 $q$ 하나를 쓴다. 2에 의해 이 조건을 만족하는 $x$와 $q$는 없다. 곧 리우빌 수에서도 분모 하나로 모든 $n$의 조건을 채울 수는 없다.
:::

:::exercise[지수가 빨리 커지는 급수]
$(e_k)$를 자연수로 이루어진 순증가 수열이라 하자.

1. $x = \sum_{k=1}^{\infty} \dfrac{1}{2^{e_k}}$이 수렴하고, 모든 자연수 $k$에서
   $$
   0 < x - \sum_{j=1}^{k} \frac{1}{2^{e_j}} \le \frac{2}{2^{e_{k+1}}}
   $$
   임을 보여라.
2. 모든 자연수 $n$에 대하여 $e_{k+1} \ge n\,e_k$인 자연수 $k$가 있으면 $x$는 리우빌 수임을 보여라.
3. $\sum_{k=1}^{\infty} \dfrac{1}{2^{2^{k^2}}}$은 초월수임을 보여라. 여기서 $2^{2^{k^2}}$은 $2$의 $2^{k^2}$제곱이다.
:::

:::solution
**1.** $(e_k)$는 정수로 이루어진 순증가 수열이므로 $e_{j+1} \ge e_j + 1$이고, 귀납법으로 $i \ge 0$일 때 $e_{k+1+i} \ge e_{k+1} + i$이다. 특히 $e_{1+i} \ge 1 + i$, 곧 $e_k \ge k$이므로 $0 < \dfrac{1}{2^{e_k}} \le \dfrac{1}{2^k}$이고, [[sum-of-a-series|급수의 합의 기호]]의 (4)의 (iii)과 (6)에 의해 급수는 수렴한다. 같은 항목의 (2)에 의해 가운데 수는 꼬리의 합 $\sum_{j=k+1}^{\infty} \dfrac{1}{2^{e_j}}$이고, (4)와 (6)에 의해
$$
\begin{aligned}
\frac{1}{2^{e_{k+1}}} &\le \sum_{j=k+1}^{\infty} \frac{1}{2^{e_j}} \\
&\le \frac{1}{2^{e_{k+1}}} \sum_{i=1}^{\infty} \Bigl(\frac{1}{2}\Bigr)^{i-1} \\
&= \frac{2}{2^{e_{k+1}}}
\end{aligned}
$$
이다.

**2.** 자연수 $n$이 주어졌다고 하자. 가정을 $n + 2$에 쓰면 $e_{k+1} \ge (n + 2) e_k$인 $k$가 있다. $q = 2^{e_k}$, $p = \sum_{j=1}^{k} 2^{e_k - e_j}$으로 두자. $j \le k$에서 $e_j \le e_k$이므로 $p$는 정수이고, $e_k \ge 1$이므로 $q \ge 2$이며, $\dfrac{p}{q} = \sum_{j=1}^{k} \dfrac{1}{2^{e_j}}$이다. $(n + 2)e_k \ge n e_k + 2$이므로 1에 의해
$$
\begin{aligned}
0 < x - \frac{p}{q} &\le \frac{2}{2^{n e_k + 2}} \\
&= \frac{1}{2q^n} < \frac{1}{q^n}
\end{aligned}
$$
이다. [[liouville-number|리우빌 수]]의 정의에 의해 $x$는 리우빌 수이다.

**3.** $e_k = 2^{k^2}$으로 두면 $(k + 1)^2 = k^2 + 2k + 1$이므로
$$
e_{k+1} = 2^{2k+1} e_k
$$
이다. 따라서 $(e_k)$는 자연수로 이루어진 순증가 수열이고, 자연수 $n$에 대하여 $k = n$으로 두면 $2^{2n+1} \ge 1 + (2n + 1) > n$이므로([[bernoulli-inequality|베르누이 부등식]]) $e_{n+1} \ge n\,e_n$이다. 2에 의해 이 수는 리우빌 수이고, 리우빌 수의 (3)에 의해 초월수이다.
:::

:::exercise[근사되는 지수와 차수]
1. $x$가 대수적 수인 실수이고 지수 $\mu$로 근사되면 $x$의 차수는 $\mu$ 이상임을 보여라.
2. $x = \sum_{k=1}^{\infty} \dfrac{1}{2^{3^k}}$은 지수 $3$으로 근사됨을 보여라.
3. 2의 $x$는 계수가 정수이고 차수가 $1$이거나 $2$인 어떤 다항식의 근도 아님을 보여라.
:::

:::solution
**1.** $x$의 차수를 $d$라 하자. $d < \mu$라면 [[liouville-approximation-theorem|리우빌의 근사 정리]]의 (3)에 의해 $x$는 지수 $\mu$로 근사되지 않으므로 어긋난다. 따라서 $\mu \le d$이다.

**2.** $0 < \dfrac{1}{2^{3^k}} \le \dfrac{1}{2^k}$이므로 급수는 수렴한다([[sum-of-a-series|급수의 합의 기호]]의 (4)의 (iii)과 (6)). 자연수 $k$에 대하여 $q = 2^{3^k}$, $p = \sum_{j=1}^{k} 2^{3^k - 3^j}$으로 두면 $p$는 정수이고 $\dfrac{p}{q}$는 $k$번째 부분합이다. $i \ge 1$이면 $3^{k+i} \ge 3^{k+1} + (i - 1)$이므로
$$
\begin{aligned}
0 < x - \frac{p}{q} &= \sum_{i=1}^{\infty} \frac{1}{2^{3^{k+i}}} \\
&\le \frac{1}{2^{3^{k+1}}} \sum_{i=1}^{\infty} \Bigl(\frac{1}{2}\Bigr)^{i-1} \\
&= \frac{2}{2^{3 \cdot 3^k}} = \frac{2}{q^3}
\end{aligned}
$$
이다. 자연수 $N$이 주어지면 $k = N$으로 두어 $q = 2^{3^N} \ge N$이다. 따라서 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 정의가 $\mu = 3$, $C = 3$에서 성립한다($\dfrac{2}{q^3} < \dfrac{3}{q^3}$).

**3.** $x$가 그런 다항식의 근이라 하자. [[algebraic-number|대수적 수와 초월수]]의 (2)에 의해 $x$는 대수적 수이고, 같은 항목의 (4)의 (iii)에 의해 그 차수는 $2$ 이하이다. 그런데 2와 1에 의해 $x$의 차수는 $3$ 이상이므로 어긋난다.

여기서 얻은 것은 "$x$는 초월수이거나 차수가 $3$ 이상인 대수적 수이다"까지이다. 지수 $3$의 근사 하나로는 둘 가운데 어느 쪽인지 정해지지 않는다.
:::

:::exercise[두 리우빌 수 x_S 와 x_T 의 합과 차]
$\mathbb{N}$의 부분집합 $S$에 대하여 $x_S$는 [[liouville-numbers-are-equinumerous-with-reals|리우빌 수의 개수]]의 것이다. $S$, $T$를 $\mathbb{N}$의 부분집합이라 하고, $S$와 $T$ 가운데 한쪽에만 속하는 자연수 전체의 집합을 $D$라 하자.

1. $x_S + x_T$는 리우빌 수임을 보여라.
2. $D$가 유한집합이면 $x_S - x_T$는 유리수임을 보여라.
3. $D$가 무한집합이면 $x_S - x_T$는 리우빌 수임을 보여라.
:::

:::solution
$x_S$를 정하는 수열은 $k \in S$이면 $a_k^S = 2$, $k \notin S$이면 $a_k^S = 1$이다. $a_k^S \ne a_k^T$인 것은 정확히 $k \in D$일 때이다.

**1.** [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해
$$
x_S + x_T = \sum_{k=1}^{\infty} \frac{a_k^S + a_k^T}{10^{k!}}
$$
이고, $a_k^S + a_k^T$는 $2$, $3$, $4$ 가운데 하나이므로 $\{1, \dots, 10\}$의 원소이다. [[liouville-constant|리우빌 상수]]의 (3)을 $b = 10$에 쓰면 이 수는 리우빌 수이다.

**2.** 같은 (3)에 의해 $x_S - x_T = \sum_{k=1}^{\infty} \dfrac{a_k^S - a_k^T}{10^{k!}}$이고, $k \notin D$인 항은 $0$이다. $D$가 유한집합이면 어떤 자연수 $K$가 있어 $k > K$인 모든 $k$가 $D$에 속하지 않으므로, 이 합은 처음 $K$개 항의 유한 합이고 유리수이다.

**3.** 자연수 $n$이 주어졌다고 하자. $q = 10^{n!}$으로 두고
$$
p = \sum_{k=1}^{n} (a_k^S - a_k^T)\, 10^{n! - k!}
$$
이라 하면 $q \ge 2$이고 $p$는 정수이며
$$
x_S - x_T - \frac{p}{q} = \sum_{k=n+1}^{\infty} \frac{a_k^S - a_k^T}{10^{k!}}
$$
이다. 이 수를 $\eta$라 하자.

*$\eta \ne 0$이다.* $S' = \{k \in S : k > n\}$, $T' = \{k \in T : k > n\}$으로 두면 $k \le n$에서 $a_k^{S'} = a_k^{T'} = 1$이고 $k > n$에서 $a_k^{S'} = a_k^S$, $a_k^{T'} = a_k^T$이므로 $\eta = x_{S'} - x_{T'}$이다. $D$가 무한집합이므로 $n$보다 큰 $D$의 원소가 있고, $S' \ne T'$이다. 리우빌 수의 개수의 (1)에 의해 $x_{S'} \ne x_{T'}$이다.

*$\eta$는 작다.* $|a_k^S - a_k^T| \le 1$이므로 급수의 합의 기호의 (5)와 (4), 리우빌 상수의 (1)에 의해
$$
\begin{aligned}
|\eta| &\le \sum_{k=n+1}^{\infty} \frac{1}{10^{k!}} \le \frac{2}{10^{(n+1)!}} \\
&= \frac{2}{q^{n+1}} < \frac{1}{q^n}
\end{aligned}
$$
이다. 등호는 $(n + 1)! = (n + 1) \cdot n!$에서, 마지막 부등호는 $q \ge 10 > 2$에서 나온다.

따라서 $0 < \Bigl|(x_S - x_T) - \dfrac{p}{q}\Bigr| < \dfrac{1}{q^n}$이고 $n$은 임의의 자연수였으므로 $x_S - x_T$는 [[liouville-number|리우빌 수]]이다.
:::

:::exercise[리우빌 수의 제곱과 역수]
$x$를 리우빌 수라 하자.

1. $x^2$은 리우빌 수임을 보여라.
2. $\dfrac{1}{x}$은 리우빌 수임을 보여라.
:::

:::solution
[[liouville-number|리우빌 수]]의 (3)에 의해 $x$는 초월수이고 무리수이다. 특히 $x \ne 0$이다. 자연수 $n$이 주어졌다고 하자. 양의 실수 $K$가 주어지면 $2^s \ge K$인 자연수 $s$가 있다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < s$인 $s$를 잡으면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^s \ge 1 + s > K$이기 때문이다.

**1.** $2^s \ge 2|x| + 1$인 자연수 $s$를 잡는다. 리우빌 수의 정의를 자연수 $2n + s$에 쓰면
$$
q \ge 2, \qquad 0 < \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{q^{2n+s}}
$$
인 자연수 $q$와 정수 $p$가 있다. 오른쪽 끝은 $1$ 이하이므로
$$
\begin{aligned}
\Bigl|x + \frac{p}{q}\Bigr| &= \Bigl|2x - \Bigl(x - \frac{p}{q}\Bigr)\Bigr| \\
&< 2|x| + 1
\end{aligned}
$$
이다. $x$는 무리수이므로 $x + \dfrac{p}{q} \ne 0$이다. 따라서
$$
\begin{aligned}
0 < \Bigl|x^2 - \frac{p^2}{q^2}\Bigr| &= \Bigl|x - \frac{p}{q}\Bigr|\,\Bigl|x + \frac{p}{q}\Bigr| \\
&< \frac{2|x| + 1}{q^{2n+s}} \\
&\le \frac{1}{q^{2n}} = \frac{1}{(q^2)^n}
\end{aligned}
$$
이다. 마지막 부등호는 $q^s \ge 2^s \ge 2|x| + 1$에서 나온다. $q^2 \ge 2$이고 $p^2$은 정수이므로, 분모 $q^2$, 분자 $p^2$이 $x^2$에 대한 정의의 조건을 $n$에서 만족한다.

**2.** $2^s \ge \dfrac{2(|x| + 1)^n}{x^2}$인 자연수 $s$를 잡는다. 리우빌 수의 (1)을 자연수 $n + s$와 $\dfrac{4}{|x|}$ 이상인 자연수에 쓰면
$$
\begin{gathered}
q \ge \frac{4}{|x|}, \qquad q \ge 2, \\
0 < \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{q^{n+s}}
\end{gathered}
$$
인 자연수 $q$와 정수 $p$가 있다. $\dfrac{1}{q^{n+s}} \le \dfrac{1}{q} \le \dfrac{|x|}{4} < \dfrac{|x|}{2}$이고 $\dfrac{1}{q^{n+s}} \le 1$이므로
$$
\frac{|x|}{2} < \Bigl|\frac{p}{q}\Bigr| < |x| + 1
$$
이다. 곧 $|p| > \dfrac{|x| q}{2} \ge 2$이고 $|p| < (|x| + 1) q$이다. $\dfrac{q}{p}$는 분모가 자연수 $|p| \ge 2$이고 분자가 $q$나 $-q$인 분수이며
$$
\begin{aligned}
0 < \Bigl|\frac{1}{x} - \frac{q}{p}\Bigr| &= \frac{|x - p/q|}{|x|\,|p/q|} \\
&< \frac{2}{x^2} \cdot \frac{1}{q^{n+s}} \\
&\le \frac{1}{(|x| + 1)^n q^n} \\
&< \frac{1}{|p|^n}
\end{aligned}
$$
이다. 셋째 줄은 $q^s \ge 2^s \ge \dfrac{2(|x| + 1)^n}{x^2}$에서, 넷째 줄은 $|p| < (|x| + 1)q$에서 나온다. $n$은 임의의 자연수였으므로 $\dfrac{1}{x}$은 리우빌 수이다.
:::

:::exercise[구간 안의 리우빌 수의 개수]
$a < b$인 모든 실수 $a$, $b$에 대하여, 열린구간 $(a, b)$에 속하는 리우빌 수 전체의 집합은 비가산임을 보여라.
:::

:::solution
리우빌 수 전체의 집합을 $\mathcal{L}$, $(a, b)$에 속하는 리우빌 수 전체의 집합을 $E$라 하자. $E$가 가산이라고 가정하고 $\mathcal{L}$이 가산임을 끌어낸다.

[[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)와 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)에 의해 $E \times \mathbb{Q}$는 가산이다. $(y, r)$에서의 값이 $y - r$인 함수 $E \times \mathbb{Q} \to \mathbb{R}$의 상을 $G$라 하면, 같은 항목의 (2)의 (i)에 의해 $G$는 가산이다.

$\mathcal{L} \subseteq G$이다. $x \in \mathcal{L}$이면 [[arithmetic-of-liouville-numbers|리우빌 수에 유리수를 더하고 곱하기]]의 (2)에 의해 $x + r$이 $(a, b)$에 속하는 리우빌 수인 유리수 $r$이 있다. 곧 $x + r \in E$이고 $x = (x + r) - r \in G$이다.

가산집합의 부분집합은 가산이므로(가산집합의 부분집합·상·곱집합의 (1)) $\mathcal{L}$은 가산이다. 이것은 [[liouville-numbers-are-equinumerous-with-reals|리우빌 수의 개수]]의 (2)와 어긋난다. 따라서 $E$는 비가산이다.
:::

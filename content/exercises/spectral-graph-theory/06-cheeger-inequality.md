---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[꼭짓점 둘과 셋의 완전 이분 그래프]
$G$를 $A = \{1, 2\}$와 $B = \{3, 4, 5\}$ 위의 완전 이분 그래프라 하고 $h$를 $G$의 변 확장 상수, $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_{a^G})$라 하자.

1. $h$를 정의로 구하라.
2. $\lambda_2$를 구하고, 고윳값이 주는 $h$의 아래 어림과 위 어림을 적어라.
3. $f \ne 0$, $\langle f, e_V \rangle = 0$, $\mathrm{L}_{a^G} f = \lambda_2 f$인 $f$를 어떻게 잡아도, $f$의 문턱에서 나누어 얻는 몫 가운데 가장 작은 것 $s$가 $2$임을 보여라.
:::

:::solution
**(1)** $|S| \le 2$인 공집합이 아닌 $S$를 모두 본다. [[edge-expansion-constant|변 확장 상수]]의 (5)에 의해 $S$를 떠나는 변의 개수를 세면 된다.

| $S$ | 떠나는 변 | 몫 |
|---|---|---|
| $A$의 점 하나 | $3$ | $3$ |
| $B$의 점 하나 | $2$ | $2$ |
| $A$ | $6$ | $3$ |
| $B$의 점 둘 | $4$ | $2$ |
| 양쪽에서 하나씩 | $2 + 1 = 3$ | $\frac{3}{2}$ |

그러므로 $h = \frac{3}{2}$이다.

**(2)** [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (ii)에 의해 라플라스 고윳값은 $0, 2, 2, 3, 5$이고 $\lambda_2 = 2$이다. [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (1)에서 $n = 5$, $m = 2$로 두면 $h \ge \frac{3}{5} \cdot 2 = \frac{6}{5}$이다. 가장 큰 차수가 $3$이므로 [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (4)에 의해 $h \le \sqrt{2 \cdot 3 \cdot 2} = \sqrt{12}$이다.

**(3)** $A$ 위에서 $0$이고 $B$ 위의 값의 합이 $0$인 $f$는 $\mathrm{L}_{a^G} f = 2f$를 만족한다. $B$의 점의 두 이웃에서 값이 $0$이고, $A$의 점에서는 $B$ 위의 합이 $0$이기 때문이다. 이런 $f$ 전체는 $2$차원이고 고윳값 $2$는 두 번 나오므로, $2$에 속하는 고유함수는 모두 이 꼴이다.

$t$가 $f$가 갖는 값이고 가장 작은 값이 아니면, $t > 0$일 때 $S_t \subseteq B$이고 $t \le 0$일 때 $V - S_t \subseteq B$이다. 어느 쪽이든 두 조각 가운데 하나는 $B$의 공집합이 아닌 부분집합 $B'$이다. $f$의 값의 합이 $0$이고 $f \ne 0$이므로 $B$ 위에는 양수인 값과 음수인 값이 모두 있다. $t > 0$이면 음수인 점이 $B'$에 없고, $t \le 0$이면 양수인 점이 $B'$에 없으므로 $B' \ne B$이고 $|B'| \le 2$이다. $B'$을 떠나는 변은 $2|B'|$개이므로 몫은 $2$이다. 따라서 $s = 2$이고 $s > h$이다.
:::

:::exercise[가운데 전도도를 바꾸는 네 점 회로망]
$t > 0$이 실수이고 $V = \{1, 2, 3, 4\}$라 하자. 회로망 $(V, c)$에서 $c(1, 2) = c(3, 4) = 2$, $c(2, 3) = t$이고 $c$는 대칭이며 나머지 쌍에서 $0$이다.

1. $\mathrm{L}_c$의 고윳값이 $0$, $4$, $2 + t - \sqrt{t^2 + 4}$, $2 + t + \sqrt{t^2 + 4}$임을 보이고 $\lambda^\uparrow_2(\mathrm{L}_c)$를 구하라.
2. $\operatorname{h}(V, c) = \min\bigl\{\frac{t}{2}, 2\bigr\}$임을 보여라.
3. $t = 1$일 때 치거 부등식의 세 수를 소수 둘째 자리까지 어림하고, 둘째 고유함수의 문턱에서 나눈 몫 가운데 가장 작은 것이 $\operatorname{h}(V, c)$와 같음을 확인하라.
:::

:::solution
**(1)** 함수를 $(f(1), f(2), f(3), f(4))$로 적자. $f = (1, \gamma, \gamma, 1)$이면 $\mathrm{L}_c f$의 $1$과 $2$에서의 값은 $2(1 - \gamma)$와 $2(\gamma - 1)$이다. $\gamma = 1$이면 고윳값 $0$, $\gamma = -1$이면 고윳값 $4$의 고유함수이다.

$f = (1, \beta, -\beta, -1)$이면 $1$과 $2$에서의 값은 $2(1 - \beta)$와 $2(\beta - 1) + 2t\beta$이고, $3$과 $4$에서의 값은 그 부호를 바꾼 것이다. 이것이 $f$의 $2 - 2\beta$배인 것은
$$
2(\beta - 1) + 2t\beta = (2 - 2\beta)\beta
$$
곧 $\beta^2 + t\beta - 1 = 0$일 때이다. 두 근은 $\beta = \frac{-t \pm \sqrt{t^2 + 4}}{2}$이고 고윳값은 $2 - 2\beta = 2 + t \mp \sqrt{t^2 + 4}$이다. 두 근의 곱이 $-1$이므로 두 함수의 내적은 $2 + 2 \cdot (-1) = 0$이고, 앞의 두 함수와도 직교한다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (1)에 의해 이 넷이 고윳값의 전부이다.

$(t + 2)^2 > t^2 + 4$이므로 $2 + t - \sqrt{t^2 + 4} > 0$이고, $t - 2 < \sqrt{t^2 + 4}$이므로 이 수는 $4$보다 작다. 따라서 $\lambda^\uparrow_2(\mathrm{L}_c) = 2 + t - \sqrt{t^2 + 4}$이다.

**(2)** 점 하나를 떼는 몫은 $\{1\}$과 $\{4\}$에서 $2$, $\{2\}$와 $\{3\}$에서 $2 + t$이다. 점 둘을 떼는 몫은 여집합끼리 같으므로 셋만 보면 된다. $\{1, 2\}$에서 $\frac{t}{2}$, $\{1, 3\}$에서 $\frac{4 + t}{2}$, $\{1, 4\}$에서 $2$이다. 가장 작은 것은 $\min\bigl\{\frac{t}{2}, 2\bigr\}$이다.

**(3)** $\lambda_2 = 3 - \sqrt{5} \approx 0.76$이고 $c_x$의 가장 큰 값은 $D = 3$이다. [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (4)는 $\frac{\lambda_2}{2} \approx 0.38$, $\operatorname{h}(V, c) = 0.5$, $\sqrt{6\lambda_2} \approx 2.14$의 순서로 성립한다. 둘째 고유함수는 $\beta = \frac{\sqrt{5} - 1}{2}$인 $(1, \beta, -\beta, -1)$의 $0$이 아닌 실수배이고 $1 > \beta > -\beta > -1$이다. 문턱에서 나누는 방법은 $\{1\}$, $\{1, 2\}$, $\{1, 2, 3\}$을 나머지와 가르는 셋이고 몫은 $2$, $\frac{1}{2}$, $2$이다. 가장 작은 것이 $\frac{1}{2} = \operatorname{h}(V, c)$이다.
:::

:::exercise[같은 그래프를 두 층으로 쌓기]
$G = (V, E)$가 그래프이고 $|V| \ge 2$라 하자.

1. $\lambda^\uparrow_2(\mathrm{L}_{a^G}) \ge 2$이면 $G \mathbin{\square} K_2$의 변 확장 상수가 $1$임을 보여라.
2. $G$가 페테르센 그래프일 때 $G \mathbin{\square} K_2$의 변 확장 상수를 구하라.
3. $G$가 꼭짓점 $6$개인 사이클 그래프이면 $G \mathbin{\square} K_2$의 변 확장 상수가 $1$보다 작음을 보여라.
:::

:::solution
**(1)** $H = G \mathbin{\square} K_2$, $\mathrm{L} = \mathrm{L}_{a^H}$라 하자. $K_2$의 라플라스 고윳값은 $0$과 $2$이므로, [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]]의 (3)의 (iii)에 의해 $\mathrm{L}$의 고윳값은 $\lambda^\uparrow_j(\mathrm{L}_{a^G})$와 $\lambda^\uparrow_j(\mathrm{L}_{a^G}) + 2$를 늘어놓은 것이다. $j = 1$에서 $0$과 $2$가 나오고, 가정에 의해 $j \ge 2$에서 나오는 것은 모두 $2$ 이상이다. 그러므로 $\lambda^\uparrow_2(\mathrm{L}) = 2$이다.

$(x, 1)$에서 $1$, $(x, 2)$에서 $-1$인 함수 $g$는 $e_V \diamond f'$($f'(1) = 1$, $f'(2) = -1$)이고, $\mathrm{L}_{a^G} e_V = 0$, $\mathrm{L}_{a^{K_2}} f' = 2f'$이므로 같은 항목의 (3)의 (i)에 의해 $\mathrm{L} g = 2g$이다. 값이 $1$과 $-1$뿐이고 고윳값이 $\lambda^\uparrow_2(\mathrm{L})$이므로 [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (3)에 의해 변 확장 상수는 $\frac{2}{2} = 1$이다.

**(2)** [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (2)의 (i)에 의해 페테르센 그래프는 $3$-정칙이고 $\lambda^\downarrow_2(G) = 1$이므로 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 3 - 1 = 2$이다. (1)에 의해 변 확장 상수는 $1$이다.

**(3)** $S = \{1, 2, 3\} \times \{1, 2\}$라 하면 $|S| = 6$이고 $H$의 꼭짓점은 $12$개이다. $S$를 떠나는 변은 층마다 $\{3, 4\}$와 $\{6, 1\}$에서 하나씩 나오는 $4$개뿐이다. 그러므로 변 확장 상수는 $\frac{4}{6} = \frac{2}{3}$ 이하이다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (6)에 의해 이 $G$에서는 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 2 - 1 = 1$이어서 (1)의 가정이 성립하지 않는다.
:::

:::exercise[그래프와 여그래프의 변 확장 상수]
$G = (V, E)$가 그래프이고 $n = |V| \ge 2$라 하자. $G$와 $\overline{G}$의 변 확장 상수를 $h$, $\overline{h}$로 쓴다.

1. $h + \overline{h} \le n - \lfloor n/2 \rfloor$임을 보여라.
2. 꼭짓점 $5$개인 사이클 그래프에서 (1)의 양변을 구하라.
3. $G$가 연결 그래프가 아니고 원소가 가장 많은 연결 성분의 원소가 $p$개이면 $\overline{h} \ge \dfrac{n - p}{2}$임을 보여라.
:::

:::solution
**(1)** $m = \lfloor n/2 \rfloor$이라 하고 $|S| = m$인 $S \subseteq V$를 하나 잡자. $m \ge 1$이고 $2m \le n$이다. $S$의 점과 $V - S$의 점은 $G$와 $\overline{G}$ 가운데 꼭 하나에서 인접하므로, 두 그래프에서 $S$를 떠나는 변의 개수를 더하면 $m(n - m)$이다. [[edge-expansion-constant|변 확장 상수]]의 (1)에 의해 두 개수는 각각 $hm$ 이상, $\overline{h}m$ 이상이다. 그러므로 $(h + \overline{h})m \le m(n - m)$이고 $m$으로 나누면 된다.

**(2)** 변 확장 상수의 (9)의 (ii)에 의해 $h = \frac{2}{2} = 1$이다. [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (1)의 (iii)에 의해 $G \cong \overline{G}$이므로 $\overline{h} = 1$이다. 왼쪽은 $2$, 오른쪽은 $5 - 2 = 3$이다.

**(3)** [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (4)에 의해 $\mathrm{L}_{a^G}$의 고윳값은 연결 성분 $C$마다 $G[C]$의 라플라스 고윳값을 모은 것이고, [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (2)의 (ii)에 의해 그것들은 $|C| \le p$ 이하이다. 곧 $\lambda^\uparrow_n(\mathrm{L}_{a^G}) \le p$이다. 완전그래프와 여그래프의 스펙트럼의 (5)의 (ii)에서 $k = 2$로 두면
$$
\begin{aligned}
\lambda^\uparrow_2(\mathrm{L}_{a^{\overline{G}}}) &= n - \lambda^\uparrow_n(\mathrm{L}_{a^G}) \\
&\ge n - p
\end{aligned}
$$
이고, [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (1)에 의해 $\overline{h} \ge \frac{n - p}{2}$이다.
:::

:::exercise[꼭짓점의 개수로 하는 둘째 고윳값의 어림]
$G = (V, E)$가 연결 그래프이고 $n = |V| \ge 2$라 하자. $D$를 $G$의 가장 큰 차수, $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_{a^G})$라 하자.

1. $G$의 변 확장 상수가 $\dfrac{2}{n}$ 이상임을 보여라.
2. $\lambda_2 \ge \dfrac{2}{Dn^2}$임을 보여라.
3. $n \ge 3$이고 $G$가 꼭짓점 $n$개인 경로 그래프일 때 (2)가 주는 아래 어림과 위 어림 $\dfrac{\pi^2}{n^2}$을 함께 적어라. 양수 $C$를 잡아 꼭짓점이 $2$개 이상인 모든 연결 그래프에서 $\lambda_2 \ge \dfrac{C}{n}$이게 할 수 있는가?
:::

:::solution
**(1)** $S \ne \emptyset$이고 $2|S| \le n$이면 $S \ne V$이다. $G$가 연결 그래프이므로 [[edge-expansion-constant|변 확장 상수]]의 (6)에 의해 $S$를 떠나는 변의 개수는 $0$이 아니고, 따라서 $1$ 이상이다. 몫은 $\frac{1}{|S|} \ge \frac{2}{n}$이다.

**(2)** $\varepsilon = \frac{2}{n}$으로 [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (6)의 (ii)를 쓰면 $\lambda_2 \ge \frac{1}{2D} \cdot \frac{4}{n^2} = \frac{2}{Dn^2}$이다.

**(3)** 이때 $D = 2$이므로 (2)와 [[spectral-partitioning|고유함수로 나누기]]의 (4)에 의해
$$
\frac{1}{n^2} \le \lambda_2 \le \frac{\pi^2}{n^2}
$$
이다. $C$는 잡을 수 없다. $C > 0$이면 $n > \frac{\pi^2}{C}$이고 $n \ge 3$인 자연수 $n$을 잡을 수 있고, 꼭짓점 $n$개인 경로 그래프에서 $\lambda_2 \le \frac{\pi^2}{n^2} < \frac{C}{n}$이다.
:::

:::exercise[사이클 그래프의 여그래프의 꼭짓점 연결도]
$n \ge 5$가 정수이고 $C$가 꼭짓점 $n$개인 사이클 그래프이며 $G = \overline{C}$라 하자. $\lambda = \lambda^\uparrow_2(\mathrm{L}_{a^G})$로 쓴다.

1. $n$이 짝수이면 $\lambda = n - 4$이고, 홀수이면 $\lambda > n - 4$임을 보여라.
2. $\kappa(G) = n - 3$임을 보여라.
3. $n = 4$이면 (2)의 식이 거짓임을 보여라.
:::

:::solution
**(1)** [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (5)의 (ii)에 의해 $\lambda = n - \lambda^\uparrow_n(\mathrm{L}_{a^C})$이다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (2)와 (1)의 (ii)에 의해 $\lambda^\uparrow_n(\mathrm{L}_{a^C}) = 2 - \lambda^\downarrow_n(C)$는 $n$이 짝수이면 $4$이고, 홀수이면 $\lambda^\downarrow_n(C) > -2$이므로 $4$보다 작다.

**(2)** $G$의 모든 꼭짓점의 차수는 $n - 1 - 2 = n - 3$이고 $G$는 완전그래프가 아니다. [[algebraic-connectivity-bound|둘째 라플라스 고윳값과 연결도]]의 (2)에 의해 $\lambda \le \kappa(G) \le n - 3$이다.

$n$이 홀수이면 $\kappa(G) > n - 4$이고 $\kappa(G)$는 정수이므로 $\kappa(G) = n - 3$이다.

$n$이 짝수이면 $\kappa(G) \ge n - 4$이다. $\kappa(G) = n - 4$라고 하자. $G$가 완전그래프가 아니므로 [[vertex-connectivity|꼭짓점 연결도]]의 (3)과 (2)의 (ii)에 의해 $|S| = n - 4$인 꼭짓점 절단 집합 $S$가 있다. $|S| = \lambda$이므로 둘째 라플라스 고윳값과 연결도의 (1)의 등호 조건에 의해 $V - S$의 모든 점은 $S$의 모든 점과 $G$에서 인접한다. 곧 $C$에는 $S$와 $V - S$를 잇는 변이 없다. $n \ge 6$이므로 $S \ne \emptyset$이고, $|V - S| = 4$이므로 $S \ne V$이다. 이것은 $C$가 연결 그래프라는 것에 어긋난다. 따라서 $\kappa(G) = n - 3$이다.

**(3)** $n = 4$이면 $G$의 변은 $\{1, 3\}$과 $\{2, 4\}$뿐이어서 $G$는 연결 그래프가 아니고 $\kappa(G) = 0 \ne 1$이다. 이때 $\lambda = 0 = n - 4$이고 $S = \emptyset$이라 (2)의 모순이 생기지 않는다.
:::

:::exercise[가운데 값에서 떨어진 정도와 변을 따라 변한 정도]
$G = (V, E)$가 그래프이고 $n = |V| \ge 2$이며 $h$가 $G$의 변 확장 상수라 하자. $f \in \mathbb{R}^V$이고, 실수 $M$은 $f(x) > M$인 $x$도 $f(x) < M$인 $x$도 저마다 $\dfrac{n}{2}$개 이하인 수라 하자.

1. 이런 $M$이 $f$마다 있음을 보여라.
2. 다음을 보여라. 왼쪽은 변 $\{x, y\}$에서의 값이 $|f(x) - f(y)|$인 함수의 합이다.
   $$
   \begin{aligned}
   &\sum_{\{x, y\} \in E} |f(x) - f(y)| \\
   &\quad \ge h \sum_{x \in V} |f(x) - M|
   \end{aligned}
   $$
3. (2)의 $h$를 더 큰 수로 바꾸면 거짓이 되는 $f$와 $M$이 있음을 보여라.
:::

:::solution
**(1)** 꼭짓점을 $f$의 값이 작은 것부터 $x_1, \dots, x_n$으로 늘어놓고 $m = \lfloor n/2 \rfloor$, $M = f(x_{m+1})$이라 하자. $f(x) < M$인 점은 $x_1, \dots, x_m$ 가운데 있으므로 $m \le \frac{n}{2}$개 이하이다. $f(x) > M$인 점은 $x_{m+2}, \dots, x_n$ 가운데 있으므로 $n - m - 1$개 이하이고, $m > \frac{n}{2} - 1$이므로 이 수는 $\frac{n}{2}$보다 작다.

**(2)** $g_1(x) = \max\{f(x) - M, 0\}$, $g_2(x) = \max\{M - f(x), 0\}$으로 두자. 두 함수의 값은 $0$ 이상이고, 양수인 점이 저마다 $\frac{n}{2}$개 이하이다. [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (1)의 왼쪽은 $a = a^G$이면 변마다 두 끝의 값의 차를 더한 것이므로, $i = 1, 2$에서
$$
\begin{aligned}
&\sum_{\{x, y\} \in E} |g_i(x) - g_i(y)| \\
&\quad \ge h \sum_{x \in V} g_i(x)
\end{aligned}
$$
이다. 모든 $x$에서 $g_1(x) + g_2(x) = |f(x) - M|$이다. 또 모든 $x$, $y$에서
$$
\begin{aligned}
|f(x) - f(y)| = {} & |g_1(x) - g_1(y)| \\
& + |g_2(x) - g_2(y)|
\end{aligned}
$$
이다. $f(x) \ge f(y)$라 해도 되고, 이때 $f - M = g_1 - g_2$이며 $g_1(x) - g_1(y) \ge 0$, $g_2(y) - g_2(x) \ge 0$이기 때문이다. 두 부등식을 더하면 원하는 것이다.

**(3)** [[edge-expansion-constant|변 확장 상수]]의 (1)에 의해 $S \ne \emptyset$, $2|S| \le n$이고 $S$를 떠나는 변이 꼭 $h|S|$개인 $S$가 있다. $f = e_S$, $M = 0$으로 두면 $f(x) > 0$인 점이 $|S|$개, $f(x) < 0$인 점이 없으므로 $M$의 조건이 성립한다. (2)의 왼쪽은 $S$를 떠나는 변의 개수 $h|S|$이고 오른쪽의 합은 $|S|$이다. 등호이고 $|S| > 0$이므로, $h$를 더 큰 수로 바꾸면 이 $f$에서 거짓이다.
:::

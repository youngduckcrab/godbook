---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1 Discrete Conditional Probability, Exercise 20 (p.152)"
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.3.2 Simple random walk in one dimension, Exercise 2.3.3 (p.95)"
added: 2026-12-23
---

:::exercise[꺼낸 색을 하나 더 넣는 항아리]
흰 공 하나와 검은 공 하나가 든 항아리에서 공을 하나 고르게 꺼내고, 꺼낸 공과 함께 같은 색 공 하나를 더 넣는다. 이것을 세 번 한다. $\Omega = \{\mathrm{W}, \mathrm{B}\}^{\{1, 2, 3\}}$을 꺼낸 색의 열 전체의 집합이라 하고, $\mathrm{W}$를 $k$번 갖는 열의 질량을 $\frac{k!\,(3 - k)!}{24}$로 둔다. $Z_0$은 상수함수, $Z_i$는 $i$번째 색이고, $M_t$는 $t$번 꺼낸 뒤 항아리에 든 공 가운데 흰 공의 비율이다.

1. $0 \le t \le 3$일 때, 처음 $t$번의 색이 정해진 열이고 그 가운데 $\mathrm{W}$가 $j$번일 확률이 $\frac{j!\,(t - j)!}{(t + 1)!}$임을 보여라. 이 질량이 위의 규칙과 맞는 까닭을 말하라.
2. $M_0, M_1, M_2, M_3$이 마팅게일임을 증명하라.
3. 흰 공을 처음 꺼냈을 때 멈추고, 세 번 모두 검은 공이면 $3$에서 멈춘다. 멈춘 값의 분포를 구하고 기댓값을 확인하라.
:::

:::solution
**(1)** $t = 3$이면 질량의 식이다. $t < 3$이고 $t + 1$에서 성립한다고 하자. 다음 색이 $\mathrm{W}$인 것과 $\mathrm{B}$인 것을 더하면
$$
\begin{aligned}
&\frac{(j + 1)!\,(t - j)!}{(t + 2)!} + \frac{j!\,(t + 1 - j)!}{(t + 2)!} \\
&\ = \frac{j!\,(t - j)!\,(j + 1 + t + 1 - j)}{(t + 2)!} \\
&\ = \frac{j!\,(t - j)!}{(t + 1)!}
\end{aligned}
$$
이다. $t = 0$이면 값이 $1$이므로 전체 질량은 $1$이다. 처음 $t$번의 색이 주어졌을 때 다음이 $\mathrm{W}$일 조건부 확률은 위의 첫 항을 합으로 나눈 $\frac{j + 1}{t + 2}$이다. $t$번 꺼낸 뒤 항아리에는 공이 $t + 2$개 있고 그 가운데 $j + 1$개가 흰 공이므로 규칙과 맞는다.

**(2)** $M_t$는 유한 개의 값만 갖고 처음 $t$번의 색으로 정해진다. 흰 공이 $w$개이고 전체가 $n = t + 2$개인 역사가 주어지면, 다음 값은 확률 $\frac{w}{n}$으로 $\frac{w + 1}{n + 1}$, 확률 $\frac{n - w}{n}$으로 $\frac{w}{n + 1}$이다. 조건부 기댓값은
$$
\begin{aligned}
&\frac{w(w + 1) + (n - w)w}{n(n + 1)} \\
&\quad = \frac{w(n + 1)}{n(n + 1)} = \frac{w}{n}
\end{aligned}
$$
이고 이것이 $M_t$의 값이다. [[finite-martingale|유한 시각의 마팅게일]]의 (2)에 의해 마팅게일이다.

**(3)** $E_t$를 "$t \ge 1$이고 $t$번째에 흰 공을 꺼냈다"로 두면 [[optional-stopping-theorem|선택적 멈춤 정리]]의 (1)의 (iii)의 멈춤 시각이다. (1)로 확률을 구한다.

| 꺼낸 색 | 확률 | $M_\tau$ |
|---|---|---|
| $\mathrm{W}$ | $1/2$ | $2/3$ |
| $\mathrm{B}, \mathrm{W}$ | $1/6$ | $1/2$ |
| $\mathrm{B}, \mathrm{B}, \mathrm{W}$ | $1/12$ | $2/5$ |
| $\mathrm{B}, \mathrm{B}, \mathrm{B}$ | $1/4$ | $1/5$ |

기댓값은 $\frac{1}{3} + \frac{1}{12} + \frac{1}{30} + \frac{1}{20} = \frac{1}{2}$이고, 선택적 멈춤 정리의 (3)의 (i)이 말하는 대로 $M_0 = \frac{1}{2}$과 같다.
:::

:::exercise[두 걸음에서 끊은 시간과 남은 시간]
$V = \{1, 2, 3, 4\}$이고 $c(1, 2) = 3$, $c(1, 3) = 1$, $c(2, 3) = 2$, $c(2, 4) = 1$, $c(3, 4) = 2$이며 $c$는 대칭이고 나머지 쌍에서 $0$이다. $D = \{1, 2, 3\}$이라 하고 $e(x)$를 $x$에서 출발한 걷기가 $D$를 벗어나는 데 걸리는 시간의 기댓값이라 하자.

1. $e(1)$, $e(2)$, $e(3)$을 구하라.
2. $1$에서 출발해 두 걸음을 걸은 뒤 각 점에 있을 확률을 구하고, $\omega \in \operatorname{Pa}_2(1)$에서의 값이 $e(\omega(2))$인 확률변수의 기댓값을 구하라.
3. (2)의 답이 $e(1) - 2$인 까닭을 마팅게일로 설명하라.
:::

:::solution
**(1)** $c_1 = 4$, $c_2 = 6$, $c_3 = 5$, $c_4 = 3$이다. [[harmonic-functions-and-martingales|조화함수와 마팅게일]]의 (4)의 (i)에 의해 $e(4) = 0$이고 $D$에서 $\mathrm{L}_c e(y) = c_y$이다. $c_y$로 나누어 적으면
$$
\begin{aligned}
e(1) &= 1 + \tfrac{3e(2) + e(3)}{4}, \\
e(2) &= 1 + \tfrac{3e(1) + 2e(3)}{6}, \\
e(3) &= 1 + \tfrac{e(1) + 2e(2)}{5}
\end{aligned}
$$
이다. 풀면 $e(1) = \frac{266}{41}$, $e(2) = \frac{237}{41}$, $e(3) = \frac{189}{41}$이다. 차례로 오른쪽에 넣으면 $1 + \frac{900}{164}$, $1 + \frac{1176}{246}$, $1 + \frac{740}{205}$이어서 왼쪽과 같다.

**(2)** 첫 걸음은 확률 $\frac{3}{4}$으로 $2$, $\frac{1}{4}$로 $3$이다. 두 걸음 뒤의 확률은
$$
\begin{aligned}
1 &: \tfrac{3}{4} \cdot \tfrac{3}{6} + \tfrac{1}{4} \cdot \tfrac{1}{5} = \tfrac{17}{40}, \\
2 &: \tfrac{1}{4} \cdot \tfrac{2}{5} = \tfrac{4}{40}, \\
3 &: \tfrac{3}{4} \cdot \tfrac{2}{6} = \tfrac{10}{40}, \\
4 &: \tfrac{3}{4} \cdot \tfrac{1}{6} + \tfrac{1}{4} \cdot \tfrac{2}{5} = \tfrac{9}{40}
\end{aligned}
$$
이다. $e(4) = 0$이므로 기댓값은
$$
\begin{aligned}
&\frac{17 \cdot 266 + 4 \cdot 237 + 10 \cdot 189}{40 \cdot 41} \\
&\quad = \frac{7360}{1640} = \frac{184}{41}
\end{aligned}
$$
이다.

**(3)** 조화함수와 마팅게일의 (2)의 (ii)에 의해 $N = 2$일 때 $e\bigl(\omega(\min\{\tau_D, t\})\bigr) + \min\{\tau_D, t\}$는 마팅게일이고, 시각 $0$의 값은 $e(1)$이다. $c(1, 4) = 0$이므로 첫 걸음에 $D$를 벗어날 수 없고, 모든 $\omega \in \operatorname{Pa}_2(1)$에서 $\tau_D(\omega) = 2$이다. 그래서 시각 $2$의 기댓값은 (2)의 기댓값에 $2$를 더한 것이고 $e(1)$과 같다. 실제로 $\frac{266}{41} - 2 = \frac{184}{41}$이다. 두 걸음을 쓴 뒤 앞으로 더 걸릴 시간의 평균은 처음의 평균에서 꼭 $2$가 준 값이다.
:::

:::exercise[마팅게일의 증분의 제곱]
$N$은 자연수이고 $M_0, \dots, M_N$은 마팅게일이며, 모든 $M_t$가 유계라 하자. $1 \le t \le N$에서 $d_t = M_t - M_{t-1}$로 쓴다.

1. 다음을 증명하라.
   $$
   \mathbb{E}\bigl((M_N - M_0)^2\bigr) = \sum_{t=1}^{N} \mathbb{E}(d_t^2)
   $$
2. $K > 0$이고 모든 $t$에서 $|d_t| \le K$이면, 모든 $\lambda > 0$에서
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
   &\quad \le \frac{NK^2}{\lambda^2}
   \end{aligned}
   $$
   임을 증명하라.
3. $M_0^2, \dots, M_N^2$도 마팅게일이면, 모든 $t$에서 $M_t = M_0$일 확률이 $1$임을 증명하라.
:::

:::solution
**(1)** $1 \le s < t \le N$이라 하자. $d_s$는 시각 $t - 1$까지로 정해지고 유계이므로, [[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (i)에서 $Y = d_s$로 두면 $\mathbb{E}(M_t d_s) = \mathbb{E}(M_{t-1} d_s)$, 곧 $\mathbb{E}(d_t d_s) = 0$이다. $M_N - M_0 = d_1 + \cdots + d_N$을 제곱해 펼치고 기댓값을 구하면 서로 다른 두 번호의 곱은 모두 사라지고 제곱만 남는다.

**(2)** 모든 항이 $M_0$인 열은 마팅게일이다. $M_0$은 모든 시각까지로 정해지고, 셋째 조건의 양변이 같은 수이기 때문이다. 유한 시각의 마팅게일의 (6)에 의해 $t$번째 항이 $M_t - M_0$인 열도 마팅게일이고, 유계이므로 제곱의 기댓값이 유한하다. [[doob-maximal-inequality|두브의 최대 부등식]]의 (1)의 (ii)와 (1)에 의해
$$
\begin{aligned}
&\lambda^2\, P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
&\quad \le \sum_{t=1}^{N} \mathbb{E}(d_t^2) \le NK^2
\end{aligned}
$$
이다.

**(3)** 유한 시각의 마팅게일의 (3)의 (i)에서 $Y = M_0$으로 두면 $\mathbb{E}(M_N M_0) = \mathbb{E}(M_0^2)$이고, 가정에 의해 $\mathbb{E}(M_N^2) = \mathbb{E}(M_0^2)$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}\bigl((M_N - M_0)^2\bigr) \\
&\ = \mathbb{E}(M_0^2) - 2\,\mathbb{E}(M_0^2) + \mathbb{E}(M_0^2) \\
&\ = 0
\end{aligned}
$$
이다. (1)에 의해 모든 $t$에서 $\mathbb{E}(d_t^2) = 0$이다. $d_t^2$은 $0$ 이상이므로 질량이 양수인 모든 결과에서 $d_t = 0$이다. 그런 결과에서는 $M_0 = M_1 = \cdots = M_N$이고, 이 결과들의 확률은 $1$이다.
:::

:::exercise[증분의 제곱의 기댓값은 더해지지만 마팅게일이 아닌 열]
$X$가 $-1$, $0$, $1$을 확률 $\frac{1}{3}$씩 갖고
$$
d_1 = X, \qquad d_2 = 1 - \tfrac{3}{2} X^2
$$
라 하자. $M_0 = 0$, $M_1 = d_1$, $M_2 = d_1 + d_2$이고 역사의 자료는 $Z_0 = 0$, $Z_1 = Z_2 = X$이다.

1. $\mathbb{E}(M_0) = \mathbb{E}(M_1) = \mathbb{E}(M_2) = 0$이고 $\mathbb{E}(M_2^2) = \mathbb{E}(d_1^2) + \mathbb{E}(d_2^2)$임을 보여라.
2. $M_0, M_1, M_2$가 마팅게일이 아님을 보여라.
3. $\mathbb{E}(M_\tau) \ne 0$인 멈춤 시각 $\tau$를 하나 찾아라.
:::

:::solution
**(1)** $X = -1, 0, 1$에서 $d_1$은 $-1, 0, 1$이고 $d_2$는 $-\frac{1}{2}, 1, -\frac{1}{2}$이다. 그래서 $\mathbb{E}(d_1) = \mathbb{E}(d_2) = 0$이고
$$
\mathbb{E}(d_1 d_2) = \frac{1}{3}\Bigl(\frac{1}{2} + 0 - \frac{1}{2}\Bigr) = 0
$$
이다. $M_2^2$을 펼치면 등식을 얻는다. 값은 $\mathbb{E}(d_1^2) = \frac{2}{3}$, $\mathbb{E}(d_2^2) = \frac{1}{2}$이고, $M_2$의 값 $-\frac{3}{2}, 1, \frac{1}{2}$로 바로 구한 $\frac{1}{3}\bigl(\frac{9}{4} + 1 + \frac{1}{4}\bigr) = \frac{7}{6}$과 같다.

**(2)** $A = \{X = 0\}$은 시각 $1$까지의 역사 하나가 정하는 사건이다. $\mathbb{E}(M_2 \chi_A) = \frac{1}{3}$이고 $\mathbb{E}(M_1 \chi_A) = 0$이므로 [[finite-martingale|유한 시각의 마팅게일]]의 셋째 조건이 깨진다.

**(3)** $X = 0$이면 $\tau = 2$, 아니면 $\tau = 1$로 둔다. $\{\tau = 0\} = \emptyset$이고 $\{\tau = 1\}$과 $\{\tau = 2\}$는 $X$의 값으로 정해지므로 멈춤 시각이다. $M_\tau$는 $X = -1, 0, 1$에서 $-1, 1, 1$이고 기댓값은 $\frac{1}{3}$이다.

이 열은 정해진 시각마다 기댓값이 같고, 앞 문제의 (1)의 등식도 만족한다. 그래도 지금까지 본 것으로 다음 증분을 내다볼 수 있어서 마팅게일이 아니다.
:::

:::exercise[불리한 걷기가 높은 곳에 오를 확률]
$0 < p < \frac{1}{2}$이고 $q = 1 - p$이며 $b$는 자연수이다. $s_0, \dots, s_N$은 $0$에서 시작하는 $N$걸음 걷기이고, 걸음마다 $1$이 확률 $p$, $-1$이 확률 $q$이다.

1. 모든 자연수 $N$에서
   $$
   P\Bigl(\max_{0 \le t \le N} s_t \ge b\Bigr) \le \Bigl(\frac{p}{q}\Bigr)^b
   $$
   임을 증명하라.
2. (1)의 오른쪽을 더 작은 수로 바꿀 수 없음을 증명하라. 곧 $\varepsilon > 0$이면 왼쪽이 $\bigl(\frac{p}{q}\bigr)^b - \varepsilon$보다 큰 $N$이 있다.
3. $p = \frac{1}{3}$일 때 $5$ 이상인 곳에 한 번이라도 오를 확률의 $N$을 키운 극한을 구하라.
:::

:::solution
$\rho = \frac{q}{p}$로 둔다. $\rho > 1$이다.

**(1)** [[martingales-of-the-simple-walk|걷기의 마팅게일과 도박꾼의 파산]]의 (1)의 (iii)에 의해 $t$번째 항이 $\rho^{s_t}$인 열은 마팅게일이고 따라서 하방 마팅게일이며, 값은 양수이다. $\rho > 1$이므로 $s_t \ge b$인 것은 $\rho^{s_t} \ge \rho^b$인 것과 같다. [[doob-maximal-inequality|두브의 최대 부등식]]의 (1)의 (i)에서 $\lambda = \rho^b$으로 두면
$$
\begin{aligned}
&\rho^b\, P\Bigl(\max_{0 \le t \le N} s_t \ge b\Bigr) \\
&\quad \le \mathbb{E}(\rho^{s_N}) = \rho^0 = 1
\end{aligned}
$$
이다.

**(2)** $a$를 자연수라 하고 자리를 $a$만큼 옮긴 걷기 $s_t + a$를 본다. $a$에서 시작하는 걷기이다. 두 벽 $0$과 $L = a + b$ 사이에서 $N$걸음 안에 $L$에서 멈출 확률을 $a_N$이라 하면, 걷기의 마팅게일과 도박꾼의 파산의 (4)에 의해 $a_N$은 $N$이 커질 때
$$
\frac{\rho^a - 1}{\rho^{a+b} - 1} = \frac{1 - \rho^{-a}}{\rho^b - \rho^{-a}}
$$
로 수렴한다. $L$에서 멈추면 $s_t = b$인 $t \le N$이 있으므로 (1)의 왼쪽은 $a_N$ 이상이다. 위 극한은 $a$가 커질 때 $\rho^{-b} = \bigl(\frac{p}{q}\bigr)^b$으로 수렴한다. $a$를 크게 잡아 위 극한이 $\rho^{-b} - \frac{\varepsilon}{2}$보다 크게 하고, 그 $a$에서 $N$을 크게 잡으면 된다.

**(3)** (1)의 왼쪽은 $N$이 커질 때 줄지 않는다. 처음 $N$걸음의 결합분포가 걸음 수를 늘려도 같기 때문이다. (1)과 (2)에 의해 극한은 $\bigl(\frac{p}{q}\bigr)^b$이고, $p = \frac{1}{3}$, $b = 5$이면 $\frac{1}{32}$이다.
:::

:::exercise[이긴 경우에만 잰 시간]
$p = \frac{1}{2}$이고 $L \ge 2$, $1 \le z \le L - 1$인 정수 $L$, $z$를 고정한다. $s_0, \dots, s_N$은 $z$에서 시작하는 $N$걸음 걷기이고 $\tau$는 두 벽 $0$, $L$에 처음 닿는 시각, 닿지 않으면 $N$이다. $a_N = P(s_\tau = L)$, $c_N = P(0 < s_\tau < L)$이다.

1. $t$번째 항이 $s_t^3 - 3t\, s_t$인 열이 마팅게일임을 증명하라.
2. $N$이 커질 때 $N c_N$이 $0$으로 수렴함을 증명하라.
3. $\{s_\tau = L\}$이 주어졌을 때 $\tau$의 조건부 기댓값이 $N$이 커질 때 $\frac{L^2 - z^2}{3}$으로 수렴함을 증명하라.
4. $L = 5$, $z = 1$일 때, $L$에서 멈춘 경우와 $0$에서 멈춘 경우의 극한을 견주어라.
:::

:::solution
**(1)** $s_t$는 유한 개의 값만 갖고 시각 $t$까지로 정해진다. 시각 $t$까지의 역사가 주어지고 $s_t = s$이면, 다음 걸음은 $1$과 $-1$이 $\frac{1}{2}$씩이므로 $s_{t+1}^3$의 조건부 기댓값은 $\frac{(s + 1)^3 + (s - 1)^3}{2} = s^3 + 3s$이고 $s_{t+1}$의 조건부 기댓값은 $s$이다. 따라서 다음 값의 조건부 기댓값은
$$
s^3 + 3s - 3(t + 1)s = s^3 - 3ts
$$
이다. [[finite-martingale|유한 시각의 마팅게일]]의 (2)에 의해 마팅게일이다.

**(2)** $c_0 = 1$로 둔다. [[martingales-of-the-simple-walk|걷기의 마팅게일과 도박꾼의 파산]]의 (3)의 (i)에 의해 $c_t$는 $t$걸음 안에 벽에 닿지 않을 확률이고, $t$가 커지면 줄거나 그대로이다. $1 \le t \le N$일 때 $\tau \ge t$인 것은 시각 $t - 1$까지 벽에 닿지 않은 것과 같고, 이것은 처음 $t - 1$걸음으로 정해지므로 확률이 $c_{t-1}$이다. 따라서
$$
T_N = \mathbb{E}(\tau) = \sum_{t=1}^{N} P(\tau \ge t) = \sum_{t=0}^{N-1} c_t
$$
이다([[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (3)). 걷기의 마팅게일과 도박꾼의 파산의 (4)에 의해 $T_N$은 수렴한다. $k$가 자연수이면 $T_{2k} - T_k$는 $c_{2k}$ 이상인 항 $k$개의 합이므로 $k\, c_{2k} \le T_{2k} - T_k$이고, 오른쪽은 $0$으로 수렴한다. 따라서 $2k\, c_{2k}$는 $0$으로 수렴하고, $(2k + 1)\, c_{2k+1} \le 2k\, c_{2k} + c_{2k}$도 그렇다.

**(3)** [[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)을 (1)의 마팅게일에 쓴다. $s_\tau$가 $0$, $L$, 그 사이인 경우로 나누면
$$
\begin{aligned}
z^3 &= L^3 a_N - 3L\, \mathbb{E}(\tau \chi_{\{s_\tau = L\}}) \\
&\quad + R_N
\end{aligned}
$$
이다. $R_N$은 벽에 닿지 않은 경우의 몫이고, 그때 $\tau = N$이며 $0 < s_\tau < L$이므로 $|R_N| \le (L^3 + 3NL)\, c_N$이다. (2)에 의해 $R_N$은 $0$으로 수렴한다. $a_N$은 $\frac{z}{L}$로 수렴하므로
$$
\begin{aligned}
&\lim_{N \to \infty} \mathbb{E}(\tau \chi_{\{s_\tau = L\}}) \\
&\quad = \frac{L^2 z - z^3}{3L} = \frac{z(L^2 - z^2)}{3L}
\end{aligned}
$$
이다. $a_N$의 극한 $\frac{z}{L} > 0$으로 나누면 조건부 기댓값의 극한 $\frac{L^2 - z^2}{3}$을 얻는다.

**(4)** $L$에서 멈춘 경우는 $\frac{25 - 1}{3} = 8$이다. 자리 $s$를 $L - s$로 바꾸면 $L - z$에서 시작하는 공정한 걷기가 되고 두 벽이 맞바뀌므로, $0$에서 멈춘 경우의 극한은 $\frac{L^2 - (L - z)^2}{3} = \frac{25 - 16}{3} = 3$이다. 먼 벽에서 멈춘 경우의 평균 시간이 더 길다. 두 경우를 확률로 평균하면 $\frac{1}{5} \cdot 8 + \frac{4}{5} \cdot 3 = 4$이고, 이것은 $\mathbb{E}(\tau)$의 극한 $z(L - z) = 4$와 같다.
:::

:::exercise[두 점 밖에서 조화인 유계 함수]
$(V, c)$는 되돌아오는 회로망이고 $a, b \in V$는 서로 다르며, $v : V \to \mathbb{R}$는 유계이고 $V - \{a, b\}$에서 조화라 하자. $x \in V$에서 출발해 $N$걸음 안에 $a$나 $b$에 닿고 그 가운데 먼저 닿는 점이 $a$일 확률을 $g_N(x)$로 쓴다.

1. $g_N(x)$가 $N$이 커질 때 수렴함을 보이고, 그 극한 $g(x)$에 대하여
   $$
   \begin{aligned}
   &v(x) = v(a)\, g(x) \\
   &\qquad + v(b)\, \bigl(1 - g(x)\bigr)
   \end{aligned}
   $$
   임을 증명하라.
2. 전도도가 모두 $1$인 직선 $\mathbb{Z}$에서 $a = 0$, $b = 3$이고 $v(0) = 6$, $v(3) = 0$인 유계 함수 $v$를 모두 구하라.
3. (2)에서 유계라는 조건을 빼면 답이 하나로 정해지는가?
:::

:::solution
**(1)** $g_N(x)$는 $N$에 대하여 줄지 않고 $1$ 이하이므로 수렴한다. $D = V - \{a, b\}$로 두고 $S_N$을 $N$걸음 동안 $D$에만 있는 경로의 사건이라 하자. 먼저 닿는 점이 $b$일 확률을 $g_N'(x)$로 쓰면 $g_N(x) + g_N'(x) + \mathrm{P}^x_N(S_N) = 1$이다. [[harmonic-functions-and-martingales|조화함수와 마팅게일]]의 (2)의 (i)에 의해 $v$의 값을 $D$를 벗어날 때 멈춘 열은 마팅게일이고, 시각 $0$과 $N$의 기댓값이 같으므로([[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (iii))
$$
\begin{aligned}
v(x) &= v(a)\, g_N(x) + v(b)\, g_N'(x) \\
&\quad + \mathbb{E}^x_N\bigl(v(\omega(N))\, \chi_{S_N}\bigr)
\end{aligned}
$$
이다. 모든 점에서 $|v| \le M$이라 하자. $S_N$에 드는 경로는 $a$에 닿지 않으므로 마지막 항의 절댓값은 $M \bigl(1 - \operatorname{hit}_N(x, a)\bigr)$ 이하이다. 되돌아오는 회로망이므로 $\operatorname{hit}(x, a) = 1$이고([[recurrent-network|되돌아오는 회로망]]의 (3)) 이 항은 $0$으로 수렴한다. 같은 까닭으로 $\mathrm{P}^x_N(S_N)$도 $0$으로 수렴하므로 $g_N'(x)$는 $1 - g(x)$로 수렴한다. $N$을 키우면 등식을 얻는다.

**(2)** $\mathbb{Z}$는 되돌아오는 회로망이다([[lattice-walks-in-dimension-one-and-two|1차원과 2차원 격자의 걷기]]의 (1)의 (i)). (1)에 의해 $v = 6g$이므로 그런 함수는 많아야 하나이다. $k \le 0$에서 $6$, $0 \le k \le 3$에서 $6 - 2k$, $k \ge 3$에서 $0$인 함수는 유계이고, $0$과 $3$이 아닌 모든 점에서 두 이웃의 값의 평균과 같다. 따라서 이것이 답이다.

**(3)** 정해지지 않는다. $k \le 0$에서 $-k$, $k \ge 0$에서 $0$인 함수는 $0$이 아닌 모든 점에서 조화이고 $0$과 $3$에서 $0$이다. (2)의 함수에 이 함수의 상수배를 더한 것은 모두 유계라는 조건 말고 나머지를 만족한다. (1)의 증명에서 마지막 항이 사라지는 것은 $v$가 유계이기 때문이다.
:::

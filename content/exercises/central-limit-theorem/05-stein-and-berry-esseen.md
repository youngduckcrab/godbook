---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[값이 −1, 0, 1 인 확률변수와 스타인 해]
$f_0$, $g_0$은 [[stein-solution-for-half-line|반직선의 스타인 해]]에서 $x = 0$으로 둔 함수이다.

1. $W$가 $\{-1, 0, 1\}$ 위의 균등 분포를 따를 때, $f_0(1) = a$로 두고 $\mathbb{E}(g_0(W))$와 $\mathbb{E}(Wf_0(W))$를 구하여라. 둘의 차가 $P(W \le 0) - \Phi(0)$과 같음을 확인하여라.
2. $W$가 이산 확률공간 위의 확률변수이고 $W$와 $-W$가 같은 분포를 갖는다고 하자. $\mathbb{E}(Wf_0(W)) = 0$이고 $\mathbb{E}(g_0(W)) = \tfrac12 P(W = 0)$임을 보여라.
3. 2의 $W$에서 $P(W \le 0) - \Phi(0)$은 얼마인가? 스타인 해를 쓰지 않고 이 값을 다시 구하여라.
:::

:::solution
1. 반직선의 스타인 해의 (3)에 의해 $f_0(-1) = f_0(1) = a$이다. 정의에 의해
   $$
   \begin{aligned}
   g_0(-1) &= -a + \tfrac12, \\
   g_0(0) &= \tfrac12, \\
   g_0(1) &= a - \tfrac12
   \end{aligned}
   $$
   이다. 따라서 $\mathbb{E}(g_0(W)) = \tfrac13 \cdot \tfrac12 = \tfrac16$이고, $\mathbb{E}(Wf_0(W)) = \tfrac13(-a + 0 + a) = 0$이다. 차는 $\tfrac16$이고, $P(W \le 0) - \Phi(0) = \tfrac23 - \tfrac12 = \tfrac16$과 같다.

2. 반직선의 스타인 해의 (2)에 의해 두 기댓값이 있다. $W$와 $-W$가 같은 분포를 가지므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해, 두 함수에서 $W$를 $-W$로 바꾸어도 기댓값은 같다. (3)의 $f_0(-w) = f_0(w)$에서
   $$
   \begin{aligned}
   &\mathbb{E}(Wf_0(W)) \\
   &\quad = \mathbb{E}\bigl((-W)f_0(-W)\bigr) \\
   &\quad = -\mathbb{E}(Wf_0(W))
   \end{aligned}
   $$
   이므로 $\mathbb{E}(Wf_0(W)) = 0$이다. 또 $w \ne 0$이면 (3)에 의해 $g_0(w) + g_0(-w) = 0$이고, $w = 0$이면 $g_0(0) + g_0(0) = 1$이다. 곧 $g_0(W) + g_0(-W)$는 사건 $\{W = 0\}$의 지시확률변수이다. 따라서
   $$
   \begin{aligned}
   &2\,\mathbb{E}(g_0(W)) \\
   &\quad = \mathbb{E}\bigl(g_0(W) + g_0(-W)\bigr) \\
   &\quad = P(W = 0)
   \end{aligned}
   $$
   이다.

3. (2)와 2에 의해 $\tfrac12 P(W = 0)$이다. 직접 보면, $W$와 $-W$가 같은 분포를 가지므로 $P(W < 0) = P(W > 0)$이고 $2P(W < 0) + P(W = 0) = 1$이다. 그래서
   $$
   \begin{aligned}
   &P(W \le 0) \\
   &\quad = P(W < 0) + P(W = 0) \\
   &\quad = \tfrac12 + \tfrac12 P(W = 0)
   \end{aligned}
   $$
   이고 $\Phi(0) = \tfrac12$이다.
:::

:::exercise[가끔만 움직이는 걸음의 어림]
$0 < \theta \le 1$이고, $X_1, \dots, X_n$은 서로 독립이며 모두 값 $1$과 $-1$을 확률 $\tfrac{\theta}{2}$씩으로, 값 $0$을 확률 $1 - \theta$로 갖는다고 하자. $S_n = X_1 + \cdots + X_n$이다.

1. [[berry-esseen-for-identical-summands|같은 분포일 때의 베리–에센 어림과 그 차수]]의 $L$을 구하고, 그 (1)이 주는 어림을 $n$과 $\theta$로 나타내어라.
2. $\theta = \tfrac14$일 때 이 어림이 $\tfrac12$ 이하가 되는 가장 작은 $n$을 구하여라.
3. $\theta = \tfrac{1}{2n}$이라 하자. 모든 실수 $x$에서 $\bigl|P\bigl(\tfrac{S_n}{\sqrt{n\theta}} \le x\bigr) - \Phi(x)\bigr| \le B$인 실수 $B$는 $\tfrac14$ 이상임을 보여라. 이것은 1의 어림과 어긋나는가?
:::

:::solution
1. 기댓값은 $0$이고 $X_i^2 = |X_i|^3$은 값 $1$을 확률 $\theta$로, $0$을 확률 $1 - \theta$로 갖는다. 따라서 $\sigma^2 = \theta$, $\mathbb{E}(|X_i|^3) = \theta$이고
   $$
   L = \frac{\theta}{\theta\sqrt{\theta}} = \frac{1}{\sqrt{\theta}}
   $$
   이다. 어림은 $\dfrac{13}{2\sqrt{n\theta}}$이다.

2. $\theta = \tfrac14$이면 어림은 $\dfrac{13}{\sqrt{n}}$이다. 이것이 $\tfrac12$ 이하인 것은 정확히 $\sqrt{n} \ge 26$, 곧 $n \ge 676$일 때이다. 가장 작은 $n$은 $676$이다.

3. 모든 $X_i$가 $0$이면 $S_n = 0$이다. 서로 독립이므로 [[independent-random-variables|독립인 확률변수]]의 (3)과 [[bernoulli-inequality|베르누이 부등식]]에 의해
   $$
   \begin{aligned}
   P(S_n = 0) &\ge \Bigl(1 - \frac{1}{2n}\Bigr)^n \\
   &\ge 1 - \frac{n}{2n} = \frac12
   \end{aligned}
   $$
   이다. [[berry-esseen-theorem|베리–에센 정리]]의 (4)를 $x = 0$에 쓰면 $P(S_n = 0) \le 2B$이므로 $B \ge \tfrac14$이다. 어긋나지 않는다. $n\theta = \tfrac12$이므로 1의 어림은 $\tfrac{13}{\sqrt2}$이고 $1$보다 크다. 어림을 작게 하는 것은 $n$이 아니라 $n\theta$, 곧 움직인 횟수의 기댓값이다.
:::

:::exercise[L 이 1 인 분포]
$X$가 이산 확률공간 위의 확률변수이고 $\mathbb{E}(|X|^3) < \infty$, $\mu = \mathbb{E}(X)$, $\sigma^2 = \operatorname{Var}(X) > 0$($\sigma > 0$)이라 하자. $Z = \tfrac{1}{\sigma}|X - \mu|$, $L = \mathbb{E}(Z^3)$으로 둔다.

1. 모든 실수 $z$에서 $z^3 - \tfrac32z^2 + \tfrac12 = (z - 1)^2\bigl(z + \tfrac12\bigr)$임을 확인하고, $L - 1 = \mathbb{E}\bigl((Z - 1)^2(Z + \tfrac12)\bigr)$임을 보여라.
2. $L \ge 1$이고, $L = 1$인 것은 정확히 $P(X = \mu + \sigma) = P(X = \mu - \sigma) = \tfrac12$일 때임을 보여라.
3. $\mathbb{E}\bigl((Z - 1)^2\bigr) \le 2(L - 1)$임을 보여라.
:::

:::solution
1. $(z^2 - 2z + 1)(z + \tfrac12) = z^3 - \tfrac32z^2 + 0 \cdot z + \tfrac12$이다. $\mathbb{E}(|X - \mu|^3) < \infty$이므로([[berry-esseen-theorem|베리–에센 정리]]의 (2)) $Z^3$과 $Z^2$의 기댓값이 있고 $\mathbb{E}(Z^2) = \tfrac{1}{\sigma^2}\operatorname{Var}(X) = 1$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((Z - 1)^2(Z + \tfrac12)\bigr) \\
   &\quad = L - \tfrac32 + \tfrac12 = L - 1
   \end{aligned}
   $$
   이다.

2. $Z \ge 0$이므로 $(Z - 1)^2(Z + \tfrac12)$은 $0$ 이상인 확률변수이고 $L \ge 1$이다. [[expectation|기댓값]]의 (1)의 (ii)에 의해 $L = 1$인 것은 정확히 이 확률변수가 확률 $1$로 $0$일 때, 곧 $P(Z = 1) = 1$일 때이다. $Z = 1$은 $X = \mu + \sigma$이거나 $X = \mu - \sigma$라는 뜻이다. $r = P(X = \mu + \sigma)$로 두면 $P(Z = 1) = 1$일 때 $P(X = \mu - \sigma) = 1 - r$이고
   $$
   \begin{aligned}
   0 &= \mathbb{E}(X - \mu) \\
   &= r\sigma - (1 - r)\sigma = (2r - 1)\sigma
   \end{aligned}
   $$
   이므로 $r = \tfrac12$이다. 거꾸로 두 확률이 $\tfrac12$씩이면 $P(Z = 1) = 1$이다.

3. $Z + \tfrac12 \ge \tfrac12$이므로 $\tfrac12(Z - 1)^2 \le (Z - 1)^2(Z + \tfrac12)$이다. 기댓값을 취하면 기댓값의 선형성의 (3)의 (ii)와 1에 의해 $\tfrac12\mathbb{E}((Z - 1)^2) \le L - 1$이다. $L$이 $1$에 가까우면 $|X - \mu|$는 거의 $\sigma$이다.
:::

:::exercise[크기가 1 부터 n 까지인 부호의 두 어림]
$\zeta_1, \dots, \zeta_n$이 서로 독립인 공정한 부호이고 $Y_i = i\,\zeta_i$, $S = Y_1 + \cdots + Y_n$, $s = \sqrt{\operatorname{Var}(S)}$라 하자.

1. [[berry-esseen-theorem|베리–에센 정리]]의 (3)을 써서, 모든 실수 $x$에서 $\bigl|P\bigl(\tfrac{S}{s} \le x\bigr) - \Phi(x)\bigr| \le \dfrac{8\sqrt3}{\sqrt{n}}$임을 보여라.
2. $N = n(n + 1)$로 두고 $s^4 \ge \dfrac{N^3}{9}$임을 보여라. 이것과 베리–에센 정리의 (2)를 써서 1의 오른쪽을 $\dfrac{6\sqrt3}{\sqrt{n}}$으로 줄일 수 있음을 보여라. $\sum_{i=1}^{n} i^3 = \tfrac{N^2}{4}$은 써도 된다.
3. 1과 2에서 얻은 두 오른쪽이 $\tfrac12$ 이하가 되는 가장 작은 $n$을 각각 구하여라.
:::

:::solution
1. $\mathbb{E}(Y_i) = 0$이고 $|Y_i|$는 확률 $1$로 $i$이다. [[lindeberg-condition-examples|린데베르그 조건의 예와 반례]]의 (1)에 의해
   $$
   \begin{aligned}
   s^2 &= \frac{n(n + 1)(2n + 1)}{6} \\
   &\ge \frac{n \cdot n \cdot 2n}{6} = \frac{n^3}{3}
   \end{aligned}
   $$
   이다. (3)을 $A = n$에 쓰면 오른쪽은 $\tfrac{8n}{s} \le \tfrac{8n\sqrt3}{n\sqrt{n}} = \tfrac{8\sqrt3}{\sqrt{n}}$이다.

2. $(2n + 1)^2 = 4N + 1 \ge 4N$이므로
   $$
   s^4 = \frac{N^2(2n + 1)^2}{36} \ge \frac{N^3}{9}
   $$
   이다. 따라서 $s^2 \ge \tfrac13N\sqrt{N}$이고, 세제곱하면 $s^6 \ge \tfrac{1}{27}N^4\sqrt{N}$이다. (2)의 오른쪽은 $D = \tfrac{8}{s^3} \cdot \tfrac{N^2}{4} = \tfrac{2N^2}{s^3}$이고
   $$
   D^2 = \frac{4N^4}{s^6} \le \frac{108}{\sqrt{N}} \le \frac{108}{n}
   $$
   이다. 마지막은 $N \ge n^2$에서 나온다. 제곱근을 취하면 $D \le \tfrac{6\sqrt3}{\sqrt{n}}$이다.

3. $\tfrac{8\sqrt3}{\sqrt{n}} \le \tfrac12$인 것은 정확히 $n \ge (16\sqrt3)^2 = 768$일 때이고, $\tfrac{6\sqrt3}{\sqrt{n}} \le \tfrac12$인 것은 정확히 $n \ge (12\sqrt3)^2 = 432$일 때이다. 가장 큰 항의 크기 $n$만 쓰는 (3)보다 항마다의 크기를 쓰는 (2)가 이 합에서는 더 작은 어림을 준다.
:::

:::exercise[같은 분포의 합이 한 값을 가질 확률]
$n$을 자연수라 하고, $X_1, \dots, X_{n+1}$이 서로 독립이고 모두 같은 분포를 가지며 $\mathbb{E}(|X_1|^3) < \infty$라 하자. $\mu = \mathbb{E}(X_1)$, $\sigma^2 = \operatorname{Var}(X_1) > 0$($\sigma > 0$), $L = \tfrac{1}{\sigma^3}\mathbb{E}(|X_1 - \mu|^3)$이고 $S = X_1 + \cdots + X_n$이다. $S$에는 $X_{n+1}$이 들어 있지 않다.

1. $a \le b$이면
   $$
   \begin{aligned}
   &P(a \le S \le b) \\
   &\quad \le \frac{b - a}{\sigma\sqrt{n + 1}} + \frac{L}{\sqrt{n + 1}}
   \end{aligned}
   $$
   임을 보여라.
2. $S$가 주사위 $100$번의 눈의 합이면 모든 실수 $t$에서 $P(S = t) < 0.128$임을 보여라.
3. 2의 $P(S = t)$를 [[berry-esseen-examples|베리–에센 어림의 예]]의 (1)과 [[berry-esseen-theorem|베리–에센 정리]]의 (4)로 어림하면 무엇을 얻는가?
:::

:::solution
1. $1 \le i \le n + 1$에서 $\xi_i = \tfrac{1}{\sigma\sqrt{n + 1}}(X_i - \mu)$로 두자. 이들은 서로 독립이고 같은 분포를 가지며 기댓값이 $0$이고, 둘째 적률의 합은 $(n + 1) \cdot \tfrac{\sigma^2}{\sigma^2(n + 1)} = 1$이다. 따라서 [[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 독립 합의 가정을 만족하고
   $$
   \begin{aligned}
   \beta &= (n + 1) \cdot \frac{\sigma^3L}{\sigma^3(n + 1)\sqrt{n + 1}} \\
   &= \frac{L}{\sqrt{n + 1}}
   \end{aligned}
   $$
   이다. $(n + 1)$번째 항을 뺀 합은 $W_{n+1} = \tfrac{S - n\mu}{\sigma\sqrt{n + 1}}$이다. $a \le S \le b$인 것은 정확히 $W_{n+1}$이 $\tfrac{a - n\mu}{\sigma\sqrt{n + 1}}$ 이상 $\tfrac{b - n\mu}{\sigma\sqrt{n + 1}}$ 이하일 때이고, 두 끝의 차는 $\tfrac{b - a}{\sigma\sqrt{n + 1}}$이다. [[concentration-inequality-for-sums|합의 집중 부등식]]의 (2)를 쓰면 된다.

2. 주사위를 $101$번 던진다고 보고 앞의 $100$번의 합을 $S$로 둔다. $S$의 분포는 $100$번만 던질 때와 같다. 베리–에센 어림의 예의 (1)에 의해 $L < \tfrac{32}{25}$이므로, 1에서 $a = b = t$로 두면
   $$
   \begin{aligned}
   P(S = t) &< \frac{32}{25\sqrt{101}} \\
   &< \frac{32}{250} = 0.128
   \end{aligned}
   $$
   이다. 실제로 가장 큰 값은 $t = 350$에서의 약 $0.0233$이다.

3. 베리–에센 정리의 (4)에 의해 $P(S = t) \le 2B$이고 $B = \tfrac{208}{25\sqrt{100}} = 0.832$이다. $2B = 1.664$는 $1$보다 크므로 아무것도 알려 주지 않는다. 한 점의 확률에는 집중 부등식을 바로 쓰는 것이 낫다.
:::

:::exercise[정수값 합에서 줄일 수 없는 차]
$Y_1, \dots, Y_n$이 이산 확률공간 위의 서로 독립인 정수값 확률변수이고 모두 분산이 있다고 하자. $S = Y_1 + \cdots + Y_n$, $M = \mathbb{E}(S)$, $s = \sqrt{\operatorname{Var}(S)} > 0$이다.

1. $P(S = k) \ge \dfrac{3}{4(4s + 1)}$인 정수 $k$가 있음을 보여라.
2. $B$가 실수이고 모든 실수 $x$에서 $\bigl|P\bigl(\tfrac{S - M}{s} \le x\bigr) - \Phi(x)\bigr| \le B$이면 $B \ge \dfrac{3}{8(4s + 1)}$임을 보여라.
3. $(T, \nu)$는 $T \subseteq \mathbb{Z}$이고 분산이 $\sigma^2 > 0$($\sigma > 0$)인 이산 확률공간이고, $n$마다 $W_n$은 서로 독립이고 $(T, \nu)$를 따르는 정수값 확률변수 $n$개의 표준화한 합이라 하자. 수열 $(c_n)$이 있어 모든 $n$과 $x$에서 $|P_n(W_n \le x) - \Phi(x)| \le \tfrac{c_n}{\sqrt{n}}$이면 $(c_n)$은 $0$으로 수렴하지 않음을 보여라.
:::

:::solution
1. [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 $\varepsilon = 2s$에 쓰면
   $$
   \begin{aligned}
   P(|S - M| < 2s) &\ge 1 - \frac{s^2}{4s^2} \\
   &= \frac34
   \end{aligned}
   $$
   이다. $M - 2s$와 $M + 2s$ 사이에 있는(두 끝은 빼고) 정수의 집합을 $K$라 하자. 확률이 양수이므로 $K$는 공집합이 아니다. $K$의 가장 큰 원소와 가장 작은 원소의 차는 $4s$보다 작으므로 $K$의 원소의 개수는 $4s + 1$보다 작다. 모든 $k \in K$에서 $P(S = k) < \tfrac{3}{4(4s + 1)}$이라면
   $$
   \begin{aligned}
   &P(S \in K) \\
   &\quad < (4s + 1) \cdot \frac{3}{4(4s + 1)} \\
   &\quad = \frac34
   \end{aligned}
   $$
   이 되어 어긋난다.

2. [[berry-esseen-theorem|베리–에센 정리]]의 (4)에 의해 모든 $k$에서 $P(S = k) \le 2B$이다. 1의 $k$를 쓰면 $2B \ge \tfrac{3}{4(4s + 1)}$이다.

3. $n$개의 합의 표준편차는 $\sigma\sqrt{n}$이다. 2를 $B = \tfrac{c_n}{\sqrt{n}}$에 쓰면
   $$
   \begin{aligned}
   c_n &\ge \frac{3\sqrt{n}}{8(4\sigma\sqrt{n} + 1)} \\
   &\ge \frac{3}{8(4\sigma + 1)}
   \end{aligned}
   $$
   이다. 둘째 부등식은 $1 \le \sqrt{n}$이어서 $4\sigma\sqrt{n} + 1 \le (4\sigma + 1)\sqrt{n}$이기 때문이다. 오른쪽은 $n$에 따라 달라지지 않는 양수이므로 $(c_n)$은 $0$으로 수렴하지 않는다. [[berry-esseen-for-identical-summands|같은 분포일 때의 베리–에센 어림과 그 차수]]의 (4)가 공정한 부호에서 말한 것이, 정수값을 갖고 분산이 양수인 모든 분포에서 성립한다.
:::

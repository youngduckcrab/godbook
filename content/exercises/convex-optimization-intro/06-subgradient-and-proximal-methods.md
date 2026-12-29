---
written_by: Claude
status: reviewed
sources:
  - ref: chewi-lectures-on-optimization
    loc: "식 (9.2) p.69, 호프–락스 반군 p.70; Theorem 6.22 p.53, Exercise 6.9 p.57"
  - ref: bubeck-convex-optimization
    loc: "Theorem 3.13 p.280, 증명 pp.280–281"
added: 2026-12-29
---

:::exercise[한쪽만 벌하는 함수의 근접 사상]
$\tau$는 양수이고 $\mathbb{R}$에서 $g(y) = \max\{0, y\}$, $h(y) = \max\{0, 1 - y\}$라 하자.

1. $g(y) = \frac{1}{2}|y| + \frac{1}{2}y$임을 써서 $\operatorname{prox}_{\tau g}(x)$를 구하라.
2. $\operatorname{prox}_{\tau h}(x)$를 구하라.
3. $g$의 매개변수 $\tau$인 모로 포락선 $M_\tau$를 구하라.
:::

:::solution
**1.** $g$는 연속인 볼록함수이므로 닫힌 볼록함수이다. $\tau \cdot \frac{1}{2}|y| = \frac{\tau}{2}|y|$이므로 [[proximal-operator|근접 사상]]의 (5)의 (ii)와 (4)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{prox}_{\tau g}(x) = S_{\tau/2}\bigl(x - \tfrac{\tau}{2}\bigr) \\
&= \begin{cases} x - \tau & (x > \tau) \\ 0 & (0 \le x \le \tau) \\ x & (x < 0) \end{cases}
\end{aligned}
$$
이다. 음수는 그대로 두고 양수만 $\tau$까지 줄인다.

**2.** $h(y) = g(-y + 1)$이므로 근접 사상의 (5)의 (iii)을 $s = -1$, $a = 1$로 쓰면 $\operatorname{prox}_{\tau h}(x) = 1 - \operatorname{prox}_{\tau g}(1 - x)$이다. 1에 넣으면
$$
\begin{aligned}
&\operatorname{prox}_{\tau h}(x) \\
&= \begin{cases} x + \tau & (x < 1 - \tau) \\ 1 & (1 - \tau \le x \le 1) \\ x & (x > 1) \end{cases}
\end{aligned}
$$
이다.

**3.** [[moreau-envelope-and-decomposition|모로 포락선과 모로 분해]]의 정의에 의해 $p = \operatorname{prox}_{\tau g}(x)$이면 $M_\tau(x) = g(p) + \frac{1}{2\tau}(x - p)^2$이다. $x > \tau$이면 $(x - \tau) + \frac{\tau}{2}$이므로
$$
\begin{aligned}
&M_\tau(x) \\
&= \begin{cases} x - \frac{\tau}{2} & (x > \tau) \\ \frac{1}{2\tau}x^2 & (0 \le x \le \tau) \\ 0 & (x < 0) \end{cases}
\end{aligned}
$$
이다. $0$에서 꺾이던 자리가 이차식으로 이어진다.
:::

:::exercise[이차항을 더한 라쏘]
$n$은 자연수, $a$와 $\tau$는 양수이고, $K \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합, $g : K \to \mathbb{R}$는 닫힌 볼록함수이다. $K$에서 $h(y) = g(y) + \frac{a}{2}\lVert y \rVert^2$이라 하자.

1. $h$가 닫힌 볼록함수이고 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   \operatorname{prox}_{\tau h}(x) &= \operatorname{prox}_{\tau'g}\bigl(\tfrac{1}{1 + a\tau}x\bigr), \\
   \tau' &= \tfrac{\tau}{1 + a\tau}
   \end{aligned}
   $$
   임을 보여라.
2. $A$가 $m \times n$ 행렬, $b \in \mathbb{R}^m$, $\gamma > 0$이고, $M$이 모든 $v$에서 $\lVert Av \rVert^2 \le M\lVert v \rVert^2$인 양수라 하자.
   $$
   \begin{aligned}
   F(x) &= \tfrac{1}{2}\lVert Ax - b \rVert^2 \\
   &\quad + \gamma\lVert x \rVert_1 + \tfrac{a}{2}\lVert x \rVert^2
   \end{aligned}
   $$
   의 최소점 $x_*$가 정확히 하나 있고, $\frac{a}{2}\lVert x \rVert^2$을 미분하는 쪽에 넣은 걸음 $\frac{1}{M + a}$의 근접경사법이 $\lVert x_k - x_* \rVert^2 \le \bigl(\frac{M}{M + a}\bigr)^k\lVert x_0 - x_* \rVert^2$을 만족함을 보여라.
3. $\frac{a}{2}\lVert x \rVert^2$을 근접 사상을 잡는 쪽에 넣은 걸음 $\frac{1}{M}$의 근접경사법에서는 $\lVert x_k - x_* \rVert \le \bigl(\frac{M}{M + a}\bigr)^k\lVert x_0 - x_* \rVert$임을 보여라.
:::

:::solution
**1.** $\frac{a}{2}\lVert y \rVert^2$은 연속인 볼록함수이므로 닫힌 볼록함수이고, [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (5)에 의해 $h$도 그렇다. [[subgradient|부분기울기]]의 (3)의 (i)에 의해 $p \in K$이면 $\partial h(p) = \{z + ap : z \in \partial g(p)\}$이다. [[proximal-operator|근접 사상]]의 (1)의 (i)에 의해 $p = \operatorname{prox}_{\tau h}(x)$인 것은 $p \in K$이고 $\frac{1}{\tau}(x - p) - ap \in \partial g(p)$일 때이다. 그런데
$$
\begin{aligned}
&\tfrac{1}{\tau}(x - p) - ap \\
&\quad = \tfrac{1 + a\tau}{\tau}\bigl(\tfrac{1}{1 + a\tau}x - p\bigr)
\end{aligned}
$$
이므로 이 조건은 같은 번호에 의해 $p = \operatorname{prox}_{\tau'g}\bigl(\frac{1}{1 + a\tau}x\bigr)$라는 것과 같다.

**2.** $f(x) = \frac{1}{2}\lVert Ax - b \rVert^2 + \frac{a}{2}\lVert x \rVert^2$은 대칭행렬 $A^TA + aI_n$의 이차함수이고
$$
\begin{aligned}
a\lVert v \rVert^2 &\le \langle (A^TA + aI_n)v, v \rangle \\
&\le (M + a)\lVert v \rVert^2
\end{aligned}
$$
이다. [[strongly-convex-function|강볼록 함수]]의 (6)의 (i)과 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)에 의해 $f$는 $a$-강볼록이고 그래디언트가 $(M + a)$-립시츠이다. $\gamma\lVert x \rVert_1$은 연속인 볼록함수이므로 닫힌 볼록함수이다. [[proximal-gradient-method|근접경사법]]의 (5)를 $\mu = a$, $h = \frac{1}{M + a}$로 쓰면 최소점은 정확히 하나이고, 비율은 $1 - \frac{a}{M + a} = \frac{M}{M + a}$이다.

**3.** 이번에는 $f(x) = \frac{1}{2}\lVert Ax - b \rVert^2$, $h(x) = \gamma\lVert x \rVert_1 + \frac{a}{2}\lVert x \rVert^2$이고
$$
T(x) = \operatorname{prox}_{h/M}\bigl(x - \tfrac{1}{M}\operatorname{grad} f(x)\bigr)
$$
이다. $f$는 볼록이고 그래디언트가 $M$-립시츠이므로 근접경사법의 (1)에 의해 $T(x_*) = x_*$이다. $x, y \in \mathbb{R}^n$에 대하여 $u = \operatorname{grad} f(x) - \operatorname{grad} f(y)$라 하면, 그래디언트가 립시츠인 함수의 (3)의 (d)에 의해
$$
\begin{aligned}
&\lVert (x - y) - \tfrac{1}{M}u \rVert^2 \\
&\quad = \lVert x - y \rVert^2 - \tfrac{2}{M}\langle u, x - y \rangle \\
&\qquad + \tfrac{1}{M^2}\lVert u \rVert^2 \\
&\quad \le \lVert x - y \rVert^2
\end{aligned}
$$
이다. 1에 $\tau = \frac{1}{M}$을 넣으면 $\operatorname{prox}_{h/M}$은 $\frac{1}{1 + a/M} = \frac{M}{M + a}$배를 한 뒤 근접 사상을 하나 더 쓰는 것이고, 근접 사상의 (2)에 의해 뒤의 것은 거리를 늘리지 않는다. 따라서 $\lVert T(x) - T(y) \rVert \le \frac{M}{M + a}\lVert x - y \rVert$이다. $y = x_*$로 두고 되풀이하면 된다. 2의 부등식은 거리의 제곱에 대한 것이므로, 보장된 비율은 3이 더 작다.
:::

:::exercise[최소점 둘레에서 뾰족한 함수]
$n$은 자연수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 볼록이며 최솟값 $f_*$를 갖는다. 최소점 전체의 집합을 $X_*$라 하자. $\sigma$와 $G$는 양수이고 모든 $x \in \mathbb{R}^n$에서 $f(x) - f_* \ge \sigma\operatorname{dist}(x, X_*)$라 하자. $(x_k)$는 $K = \mathbb{R}^n$에서 폴랴크 걸음을 쓴 부분기울기법의 열이고, 모든 $k$에서 $\lVert z_k \rVert \le G$이다.

1. $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\operatorname{dist}(x_{k+1}, X_*)^2 \\
   &\quad \le \Bigl(1 - \frac{\sigma^2}{G^2}\Bigr)\operatorname{dist}(x_k, X_*)^2
   \end{aligned}
   $$
   임을 보여라.
2. $\mathbb{R}^2$에서 $f(x) = |x_1| + 2|x_2|$이면 $\sigma = 1$, $G = \sqrt{5}$로 잡을 수 있음을 보여라.
3. 2의 $f$에서 $x_0 = (1, 1)$일 때 모든 $x_k$를 구하고, $k \ge 1$에서 $\lVert x_{k+1} \rVert^2$과 $\lVert x_k \rVert^2$의 비를 1의 상계와 견주어라.
:::

:::solution
**1.** $f$는 $\mathbb{R}^n$ 전체에서 볼록이므로 연속이고([[convex-functions-are-locally-lipschitz|볼록함수는 내부에서 국소 립시츠이다]]의 (3)의 (i)), 닫힌 볼록함수이다. [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 (3)에 의해 $X_*$는 공집합이 아닌 닫힌 볼록집합이다. $y = \operatorname{near}_{X_*}(x_k)$, $d = \lVert x_k - y \rVert = \operatorname{dist}(x_k, X_*)$라 하자.

$z_k = 0_{\mathbb{R}^n}$이거나 $f(x_k) = f_*$이면 $x_k \in X_*$이고 $x_{k+1} = x_k$이므로 양변이 모두 $0$이다. 아니면 $h_k = \frac{f(x_k) - f_*}{\lVert z_k \rVert^2}$을 [[projected-subgradient-method|사영 부분기울기법]]의 (2)에 넣어
$$
\begin{aligned}
\lVert x_{k+1} - y \rVert^2 &\le d^2 - \frac{(f(x_k) - f_*)^2}{\lVert z_k \rVert^2} \\
&\le d^2 - \frac{\sigma^2d^2}{G^2}
\end{aligned}
$$
을 얻는다. $\operatorname{dist}(x_{k+1}, X_*) \le \lVert x_{k+1} - y \rVert$이므로 증명이 끝난다.

**2.** $X_* = \{0_{\mathbb{R}^2}\}$이고 $f_* = 0$이다. $f(x)^2 \ge (|x_1| + |x_2|)^2 \ge \lVert x \rVert^2$이므로 $\sigma = 1$로 된다. $z \in \partial f(x)$이면 모든 $y \in \mathbb{R}^2$에서
$$
\begin{aligned}
\langle z, y \rangle &\le f(x + y) - f(x) \\
&\le |y_1| + 2|y_2| \le \sqrt{5}\lVert y \rVert
\end{aligned}
$$
이다. 마지막은 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]이다. $y = z$로 두면 $\lVert z \rVert \le \sqrt{5}$이다.

**3.** $x_1x_2 \ne 0$인 점에서 $f$는 미분가능하므로 부분기울기는 그래디언트 하나이고, 성분은 $x_1$의 부호와 $x_2$의 부호의 $2$배이다. $(1, 1)$에서 $z_0 = (1, 2)$, $h_0 = \frac{3}{5}$이므로 $x_1 = (\frac{2}{5}, -\frac{1}{5})$이다.

$c > 0$이고 $s$가 $1$이거나 $-1$이며 $x = (2c, sc)$라 하자. $f(x) = 4c$, 그래디언트는 $(1, 2s)$, 걸음은 $\frac{4c}{5}$이므로 다음 점은
$$
\begin{aligned}
&\Bigl(2c - \frac{4c}{5},\ sc - \frac{8sc}{5}\Bigr) \\
&\quad = \frac{3}{5}(2c, -sc)
\end{aligned}
$$
이다. 따라서 귀납법으로 모든 $k \ge 1$에서
$$
x_k = \frac{1}{5}\Bigl(\frac{3}{5}\Bigr)^{k-1}\bigl(2,\ (-1)^k\bigr)
$$
이다. $k \ge 1$에서 비는 $\frac{9}{25}$이고, 1의 상계는 $1 - \frac{1}{5} = \frac{4}{5}$이다. 최소점에 유한 번에 닿지는 않지만 거리가 등비로 준다.
:::

:::exercise[이차 뿔로의 사영]
$n$은 자연수이고, $u \in \mathbb{R}^n$과 실수 $s$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $u \frown se_1 \in \mathbb{R}^{n+1}$을 이 문제에서 $(u, s)$로 쓴다.
$$
K = \{(u, s) : \lVert u \rVert \le s\}
$$
라 하고, $K^{\circ}$를 [[moreau-envelope-and-decomposition|모로 포락선과 모로 분해]]의 (3)의 (iii)의 것이라 하자.

1. $K$가 닫힌 볼록 뿔이고 $K^{\circ} = \{(w, r) : \lVert w \rVert \le -r\}$임을 보여라.
2. $\lVert u \rVert > |s|$이면
   $$
   \begin{aligned}
   &\operatorname{near}_K((u, s)) \\
   &\quad = \frac{1}{2}\Bigl(1 + \frac{s}{\lVert u \rVert}\Bigr)(u, \lVert u \rVert)
   \end{aligned}
   $$
   임을 보여라. $\lVert u \rVert \le |s|$이면 어떻게 되는가?
3. $\lVert u \rVert > |s|$일 때 $\operatorname{dist}((u, s), K)$를 구하라.
:::

:::solution
**1.** $\lVert 0_{\mathbb{R}^n} \rVert \le 0$이고, $\lVert u \rVert \le s$, $\lVert u' \rVert \le s'$, $\lambda \ge 0$이면 삼각부등식에 의해 $\lVert u + u' \rVert \le s + s'$이고 $\lVert \lambda u \rVert \le \lambda s$이다. 따라서 $K$는 [[finitely-generated-convex-cone|볼록 뿔]]이다. $\lVert u \rVert - s$가 연속이므로 $K$는 닫힌집합이다.

$\lVert w \rVert \le -r$이고 $\lVert u \rVert \le s$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
\langle w, u \rangle + rs &\le \lVert w \rVert\lVert u \rVert + rs \\
&\le (-r)s + rs = 0
\end{aligned}
$$
이므로 $(w, r) \in K^{\circ}$이다. 거꾸로 $(w, r) \in K^{\circ}$라 하자. $(0_{\mathbb{R}^n}, 1) \in K$에서 $r \le 0$이므로 $w = 0_{\mathbb{R}^n}$이면 끝이다. $w \ne 0_{\mathbb{R}^n}$이면 $(w, \lVert w \rVert) \in K$에서 $\lVert w \rVert^2 + r\lVert w \rVert \le 0$이고, $\lVert w \rVert$로 나누면 $\lVert w \rVert \le -r$이다.

**2.** $\lVert u \rVert > |s|$이면 $\alpha = \frac{1}{2}\bigl(1 + \frac{s}{\lVert u \rVert}\bigr)$와 $\beta = \frac{1}{2}\bigl(1 - \frac{s}{\lVert u \rVert}\bigr)$는 양수이다. $p = \alpha(u, \lVert u \rVert)$, $q = \beta(u, -\lVert u \rVert)$로 두면 $p \in K$, $q \in K^{\circ}$이고, $\alpha + \beta = 1$, $(\alpha - \beta)\lVert u \rVert = s$이므로 $p + q = (u, s)$이다. $\langle p, q \rangle = \alpha\beta(\lVert u \rVert^2 - \lVert u \rVert^2) = 0$이다. 모로 포락선과 모로 분해의 (3)의 (iii)에 의해 $p$가 가장 가까운 점이다.

$\lVert u \rVert \le |s|$라 하자. $s \ge 0$이면 $(u, s) \in K$이므로 가장 가까운 점은 자기 자신이다. $s < 0$이면 $(u, s) \in K^{\circ}$이므로 $(u, s) = 0_{\mathbb{R}^{n+1}} + (u, s)$에 같은 번호를 쓰면 가장 가까운 점은 $0_{\mathbb{R}^{n+1}}$이다.

**3.** 거리는 $\lVert q \rVert = \beta\sqrt{2}\lVert u \rVert = \dfrac{\lVert u \rVert - s}{\sqrt{2}}$이다. 예를 들어 $n = 2$, $u = (3, 4)$, $s = 0$이면 가장 가까운 점은 $\frac{1}{2}(3, 4, 5)$이고 거리는 $\frac{5}{\sqrt{2}}$이다.
:::

:::exercise[포락선의 포락선]
$n$은 자연수, $K \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합, $g : K \to \mathbb{R}$는 닫힌 볼록함수이고 $\sigma$와 $\tau$는 양수이다. $g$의 매개변수 $\tau$인 모로 포락선을 $M_\tau$라 하자.

1. $x, y \in \mathbb{R}^n$이고 $w = \frac{1}{\sigma + \tau}(\tau x + \sigma y)$이면 모든 $z \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\frac{\lVert z - y \rVert^2}{2\tau} + \frac{\lVert z - x \rVert^2}{2\sigma} \\
   &\quad = \frac{\lVert x - y \rVert^2}{2(\sigma + \tau)} \\
   &\qquad + \frac{\sigma + \tau}{2\sigma\tau}\lVert z - w \rVert^2
   \end{aligned}
   $$
   임을 보여라.
2. $M_\tau$의 매개변수 $\sigma$인 모로 포락선이 $M_{\sigma+\tau}$임을 보여라.
3. $\operatorname{prox}_{\sigma M_\tau}(x)$를 $x$와 $\operatorname{prox}_{(\sigma+\tau)g}(x)$로 나타내라.
:::

:::solution
**1.** $w - y = \frac{\tau}{\sigma + \tau}(x - y)$이고 $w - x = -\frac{\sigma}{\sigma + \tau}(x - y)$이다. $z - y = (z - w) + (w - y)$, $z - x = (z - w) + (w - x)$로 풀면 $\langle z - w, x - y \rangle$의 계수는
$$
\frac{1}{\tau} \cdot \frac{\tau}{\sigma + \tau} - \frac{1}{\sigma} \cdot \frac{\sigma}{\sigma + \tau} = 0
$$
이다. $\lVert z - w \rVert^2$의 계수는 $\frac{1}{2\tau} + \frac{1}{2\sigma} = \frac{\sigma + \tau}{2\sigma\tau}$이고, $\lVert x - y \rVert^2$의 계수는
$$
\frac{\tau}{2(\sigma + \tau)^2} + \frac{\sigma}{2(\sigma + \tau)^2} = \frac{1}{2(\sigma + \tau)}
$$
이다.

**2.** [[moreau-envelope-and-decomposition|모로 포락선과 모로 분해]]의 (1)의 (i)과 (2)에 의해 $M_\tau$는 $\mathbb{R}^n$에서 볼록이고 미분가능하므로 연속이다. 따라서 닫힌 볼록함수이고 그 포락선을 생각할 수 있다. $x \in \mathbb{R}^n$을 고정하자. 모든 $z \in \mathbb{R}^n$에 대하여 $y = \operatorname{prox}_{\tau g}(z)$로 두면 1에 의해
$$
\begin{aligned}
&M_\tau(z) + \frac{\lVert z - x \rVert^2}{2\sigma} \\
&\quad = g(y) + \frac{\lVert z - y \rVert^2}{2\tau} + \frac{\lVert z - x \rVert^2}{2\sigma} \\
&\quad \ge g(y) + \frac{\lVert x - y \rVert^2}{2(\sigma + \tau)} \\
&\quad \ge M_{\sigma+\tau}(x)
\end{aligned}
$$
이다. 거꾸로 $p = \operatorname{prox}_{(\sigma+\tau)g}(x)$, $w = \frac{1}{\sigma + \tau}(\tau x + \sigma p)$라 하자. $M_\tau(w) \le g(p) + \frac{1}{2\tau}\lVert w - p \rVert^2$이므로 $y = p$, $z = w$인 1에 의해
$$
\begin{aligned}
&M_\tau(w) + \frac{\lVert w - x \rVert^2}{2\sigma} \\
&\quad \le g(p) + \frac{\lVert x - p \rVert^2}{2(\sigma + \tau)} \\
&\quad = M_{\sigma+\tau}(x)
\end{aligned}
$$
이다. 따라서 왼쪽을 $z$에 대하여 가장 작게 한 값은 $M_{\sigma+\tau}(x)$이다.

**3.** 2에서 최솟값은 $z = w$에서 나왔고 그런 점은 하나뿐이므로
$$
\begin{aligned}
&\operatorname{prox}_{\sigma M_\tau}(x) \\
&\quad = \tfrac{1}{\sigma + \tau}\bigl(\tau x + \sigma\operatorname{prox}_{(\sigma+\tau)g}(x)\bigr)
\end{aligned}
$$
이다. $x$에서 $\operatorname{prox}_{(\sigma+\tau)g}(x)$로 가는 선분을 $\frac{\sigma}{\sigma + \tau}$만큼 간 점이다.
:::

:::exercise[라쏘의 최소점이 지나는 길]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$, $b = (6, -1)$이라 하고, 양수 $\gamma$마다 $\mathbb{R}^2$에서 $\Phi(x) = \frac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1$의 최소점을 $p(\gamma)$라 하자.

1. $p(\gamma)$가 정확히 하나임을 보여라.
2. $p(\gamma)$가 다음과 같음을 확인하라.

| $\gamma$의 범위 | $p(\gamma)$ |
|---|---|
| $0 < \gamma < \frac{1}{3}$ | $(-1 + 3\gamma,\ 8 - 7\gamma)$ |
| $\frac{1}{3} \le \gamma \le 1$ | $(0,\ 6 - \gamma)$ |
| $1 < \gamma < \frac{8}{3}$ | $(\gamma - 1,\ 8 - 3\gamma)$ |
| $\frac{8}{3} \le \gamma < 11$ | $\bigl(\frac{11 - \gamma}{5},\ 0\bigr)$ |
| $\gamma \ge 11$ | $(0,\ 0)$ |

3. 한 번 $0$이 된 성분은 $\gamma$를 키우면 계속 $0$인가? $0$이 아닌 성분의 부호는 바뀌지 않는가?
4. 일반의 라쏘에서 $0 < \gamma_1 < \gamma_2$이고 $p_1$, $p_2$가 각각의 최소점이면 $\lVert p_2 \rVert_1 \le \lVert p_1 \rVert_1$임을 보여라.
:::

:::solution
**1.** $A$의 두 열은 일차독립이므로 [[lasso-and-ridge-regression|리지와 라쏘]]의 (2)의 (i)과 (ii)에 의해 최소점은 정확히 하나이다.

**2.** $c = A^T(b - Ap)$라 하자. [[subgradient-examples|부분기울기의 예]]의 (6)에 의해 $p$가 최소점인 것은, $p_j > 0$이면 $c_j = \gamma$, $p_j < 0$이면 $c_j = -\gamma$, $p_j = 0$이면 $|c_j| \le \gamma$일 때이다. $A^Tb = (11, 6)$이고 $A^TA = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$이므로
$$
c = (11 - 5p_1 - 2p_2,\ 6 - 2p_1 - p_2)
$$
이다. 표의 줄마다 넣는다.

- $0 < \gamma < \frac{1}{3}$이면 $p_1 < 0 < p_2$이고 $c = (-\gamma, \gamma)$이다.
- $\frac{1}{3} \le \gamma \le 1$이면 $p_1 = 0 < p_2$이고 $c = (2\gamma - 1, \gamma)$이다. $-\gamma \le 2\gamma - 1 \le \gamma$는 정확히 $\frac{1}{3} \le \gamma \le 1$이다.
- $1 < \gamma < \frac{8}{3}$이면 두 성분이 모두 양수이고 $c = (\gamma, \gamma)$이다.
- $\frac{8}{3} \le \gamma < 11$이면 $p_1 > 0 = p_2$이고 $c = \bigl(\gamma, \frac{8 + 2\gamma}{5}\bigr)$이다. $\frac{8 + 2\gamma}{5} \le \gamma$는 $\gamma \ge \frac{8}{3}$이다.
- $\gamma \ge 11$이면 $p = 0_{\mathbb{R}^2}$이고 $c = (11, 6)$이다.

모든 경우에 조건이 성립한다.

**3.** 둘 다 아니다. 첫 성분은 음수였다가 $\frac{1}{3} \le \gamma \le 1$에서 $0$이고, 그 뒤에 양수가 되었다가 $\gamma \ge 11$에서 다시 $0$이다.

**4.** $q(x) = \frac{1}{2}\lVert Ax - b \rVert^2$으로 쓰면
$$
\begin{aligned}
q(p_1) + \gamma_1\lVert p_1 \rVert_1 &\le q(p_2) + \gamma_1\lVert p_2 \rVert_1, \\
q(p_2) + \gamma_2\lVert p_2 \rVert_1 &\le q(p_1) + \gamma_2\lVert p_1 \rVert_1
\end{aligned}
$$
이다. 두 식을 더해 정리하면 $(\gamma_2 - \gamma_1)(\lVert p_2 \rVert_1 - \lVert p_1 \rVert_1) \le 0$이고, $\gamma_2 - \gamma_1 > 0$이다. 성분 하나하나는 3처럼 $0$에서 멀어질 수 있어도 절댓값의 합은 늘지 않는다.
:::

:::exercise[강볼록이어도 걸음 수의 역수보다 빠르지 않다]
$n$과 $t$는 자연수이고 $t \le n$이며, $\mu$와 $G$는 양수이다. $R = \dfrac{G}{\mu(1 + \sqrt{t})}$로 두고, 이 $R$, $G$, $t$로 만든 [[lower-bound-for-nonsmooth-minimization|립시츠 볼록함수의 하한]]의 함수를 $f$, 최소점을 $p$라 하자. $z(x)$도 그 항목의 것이다.

1. $f$가 $\mu$-강볼록이고, 그 항목의 (3)의 조건을 만족하는 $x_0, \dots, x_{t-1}$의 모든 일차결합 $x$에서
   $$
   \begin{aligned}
   f(x) - f(p) &\ge \frac{G^2}{2\mu(1 + \sqrt{t})^2} \\
   &\ge \frac{G^2}{8\mu t}
   \end{aligned}
   $$
   임을 보여라.
2. $K = C(0_{\mathbb{R}^n}, R)$이라 하자. $x_0 = 0_{\mathbb{R}^n}$, $z_k = z(x_k)$이고 걸음이 $h_k = \frac{2}{\mu(k + 2)}$인 $K$ 위의 $f$의 사영 부분기울기법의 열이 그 (3)의 조건을 만족함을 보여라.
3. 2의 열에서 $\min_{0 \le k < t} f(x_k) - f(p)$에 대한 강볼록함수의 부분기울기법의 상계가 1의 첫째 하한의 $8$배 이하임을 보여라.
:::

:::solution
**1.** 그 항목의 $\alpha = \frac{G}{R(1 + \sqrt{t})}$는 $\mu$이므로, 그 항목의 (1)에 의해 $f$는 $\mu$-강볼록이다. (3)의 하한은
$$
\frac{GR}{2(1 + \sqrt{t})} = \frac{G^2}{2\mu(1 + \sqrt{t})^2}
$$
이다. $t \ge 1$이면 $1 + \sqrt{t} \le 2\sqrt{t}$이므로 이것은 $\frac{G^2}{8\mu t}$ 이상이다.

**2.** $y \in \mathbb{R}^n$이면 $\operatorname{near}_K(y)$는 $y$의 배수이다. $\lVert y \rVert \le R$이면 $y$ 자신이다. $\lVert y \rVert > R$이면 $w = \frac{R}{\lVert y \rVert}y$로 두었을 때 $w \in K$이고, 모든 $v \in K$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\langle y - w, v - w \rangle \\
&\quad = \Bigl(1 - \frac{R}{\lVert y \rVert}\Bigr)\bigl(\langle y, v \rangle - R\lVert y \rVert\bigr) \\
&\quad \le 0
\end{aligned}
$$
이다. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (2)에 의해 $w = \operatorname{near}_K(y)$이다.

따라서 $x_{k+1}$은 $x_k - h_kz_k$의 배수이고, $x_0 = 0_{\mathbb{R}^n}$에서 시작하는 귀납법으로 $k \ge 1$이면 $x_k \in \operatorname{span}(z_0, \dots, z_{k-1})$이다.

**3.** 립시츠 볼록함수의 하한의 (1)에 의해 $x_k \in K$이면 $z_k \in \partial f(x_k)$이고 $\lVert z_k \rVert \le G$이며, (2)에 의해 $\lVert p \rVert = R$이므로 $p$는 $f|_K$의 최소점이다. [[subgradient-method-for-strongly-convex-functions|강볼록함수의 부분기울기법]]의 (1)을 $N = t$로 쓰면 상계는 $\frac{2G^2}{\mu(t + 1)}$이다. 1의 첫째 하한에 대한 비는
$$
\frac{4(1 + \sqrt{t})^2}{t + 1} \le 8
$$
이다. $(1 + \sqrt{t})^2 \le 2(1 + t)$이기 때문이다. $t = 1$이면 등호이다.
:::

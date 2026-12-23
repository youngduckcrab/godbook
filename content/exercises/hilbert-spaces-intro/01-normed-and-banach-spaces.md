---
written_by: Claude
status: reviewed
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.7 (iii) (p.63) — 문제 '수렴하는 수열의 공간'의 1번과 같은 명제(수렴하는 수열 전체가 유계 수열의 공간의 닫힌 부분공간이라는 것)"
added: 2026-12-23
---

:::exercise[평면의 두 노름과 비교 상수]
$x = (x_1, x_2) \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
\lVert x \rVert_a &= \max\{|x_1|, |x_2|\}, \\
\lVert x \rVert_b &= \max\{|x_1|, |x_1 + x_2|\}
\end{aligned}
$$
로 둔다. $\lVert \cdot \rVert_a$가 노름이라는 것은 써도 된다.

1. $\lVert \cdot \rVert_b$가 $\mathbb{R}^2$ 위의 노름임을 보여라.
2. 모든 $x$에서 $\lVert x \rVert_b \le c\, \lVert x \rVert_a$인 가장 작은 실수 $c$와, 모든 $x$에서 $\lVert x \rVert_a \le c'\, \lVert x \rVert_b$인 가장 작은 실수 $c'$을 구하라.
:::

:::solution
**1.** $Ax = (x_1, x_1 + x_2)$로 정한 $A : \mathbb{R}^2 \to \mathbb{R}^2$는 선형이고 $\lVert x \rVert_b = \lVert Ax \rVert_a$이다. [[normed-space|노름공간]]의 노름의 조건을 차례로 확인한다.

- (i) $0 \le \lVert x \rVert_b$이다. $\lVert x \rVert_b = 0$이면 $Ax = 0$이므로 $x_1 = 0$이고 $x_1 + x_2 = 0$이다. 따라서 $x = 0$이다. $x = 0$이면 값은 $0$이다.
- (ii) $\lVert \alpha x \rVert_b = \lVert \alpha Ax \rVert_a = |\alpha|\, \lVert x \rVert_b$이다.
- (iii) $\lVert Ax + Ay \rVert_a \le \lVert Ax \rVert_a + \lVert Ay \rVert_a$이고 $Ax + Ay = A(x + y)$이다.

**2.** $|x_1| \le \lVert x \rVert_a$이고 $|x_1 + x_2| \le |x_1| + |x_2| \le 2 \lVert x \rVert_a$이므로 $c = 2$로 부등식이 성립한다. $x = (1, 1)$이면 $\lVert x \rVert_a = 1$, $\lVert x \rVert_b = 2$이므로 $2$보다 작은 $c$는 안 된다.

$|x_1| \le \lVert x \rVert_b$이고 $|x_2| = |(x_1 + x_2) - x_1| \le 2 \lVert x \rVert_b$이므로 $c' = 2$로 부등식이 성립한다. $x = (1, -2)$이면 $\lVert x \rVert_a = 2$이고 $\lVert x \rVert_b = \max\{1, |-1|\} = 1$이므로 $2$보다 작은 $c'$은 안 된다.

따라서 $c = c' = 2$이다.
:::

:::exercise[함수 $t(1 - t)$의 거듭제곱을 더한 급수]
고른 노름을 준 $C([0, 1], \mathbb{R})$에서, 정수 $n \ge 0$마다 $f_n(t) = t^n (1 - t)^n$으로 둔다($f_0$은 값이 $1$인 상수함수이다).

1. $\lVert f_n \rVert_\infty$를 구하고 $f_n$의 급수가 절대수렴함을 보여라.
2. 합 $s = \sum_{n=0}^{\infty} f_n$을 구하고, $\lVert s \rVert_\infty$와 $\sum_{n=0}^{\infty} \lVert f_n \rVert_\infty$를 비교하라.
3. $\bigl\lVert s - \sum_{n=0}^{l} f_n \bigr\rVert_\infty < \dfrac{1}{1000}$인 가장 작은 정수 $l \ge 0$을 구하라.
:::

:::solution
$t \in [0, 1]$에 대하여 $q(t) = t(1 - t)$로 두면 $q(t) \ge 0$이고 $\frac{1}{4} - q(t) = \bigl(t - \frac{1}{2}\bigr)^2 \ge 0$이다. 곧 $0 \le q(t) \le \frac{1}{4}$이고 $q\bigl(\frac{1}{2}\bigr) = \frac{1}{4}$이다.

**1.** $0 \le f_n(t) = q(t)^n \le 4^{-n}$이고 $t = \frac{1}{2}$에서 등호이므로 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (1)의 (iv)에 의해 $\lVert f_n \rVert_\infty = 4^{-n}$이다. [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (3)을 $M = 1$, $q = \frac{1}{4}$로 쓰면 급수는 절대수렴한다. 노름의 합은 [[geometric-series|등비급수]]의 (2)에 의해 $\dfrac{1}{1 - 1/4} = \dfrac{4}{3}$이다.

**2.** $s(t) = \dfrac{1}{1 - q(t)} = \dfrac{1}{1 - t + t^2}$로 두자. $q(t) \ne 1$이므로 등비급수의 (1)에 의해, 정수 $l \ge 0$마다
$$
\begin{aligned}
&s(t) - \sum_{n=0}^{l} f_n(t) \\
&\quad = \frac{1}{1 - q(t)} - \frac{1 - q(t)^{l+1}}{1 - q(t)} \\
&\quad = \frac{q(t)^{l+1}}{1 - q(t)}
\end{aligned}
$$
이다. 분자는 $4^{-(l+1)}$ 이하이고 분모는 $\frac{3}{4}$ 이상이며, $t = \frac{1}{2}$에서 둘 다 등호이다. 그러므로
$$
\Bigl\lVert s - \sum_{n=0}^{l} f_n \Bigr\rVert_\infty = \frac{4^{-(l+1)}}{3/4} = \frac{4^{-l}}{3}
$$
이다. 오른쪽은 $l$이 커지면 $0$으로 수렴하므로 급수의 합은 $s$이다.

$1 - q(t) \ge \frac{3}{4}$이고 $t = \frac{1}{2}$에서 등호이므로 $\lVert s \rVert_\infty = \frac{4}{3}$이다. 노름의 합 $\frac{4}{3}$과 같다. 곧 이 급수에서는 노름공간의 절대수렴하는 급수의 (2)의 첫째 부등식이 등식이다.

**3.** $\dfrac{4^{-l}}{3} < \dfrac{1}{1000}$은 $4^l > \dfrac{1000}{3}$과 같은 말이다. $4^4 = 256 < \frac{1000}{3} < 1024 = 4^5$이므로 가장 작은 $l$은 $5$이다.
:::

:::exercise[한 공이 다른 공에 들어갈 조건]
$X$는 $\mathbb{K}$ 위의 노름공간이고 $X \ne \{0_X\}$이다. $x, y \in X$이고 $r$, $s$는 양의 실수이다.

1. $B(x, r) \subseteq B(y, s)$인 것은 정확히 $\lVert x - y \rVert_X \le s - r$일 때임을 보여라.
2. $X = \{0_X\}$이면 1번이 틀릴 수 있음을 보여라.
:::

:::solution
**1.** $\lVert x - y \rVert_X \le s - r$이라 하자. $z \in B(x, r)$이면 $\lVert z - y \rVert_X \le \lVert z - x \rVert_X + \lVert x - y \rVert_X < r + (s - r) = s$이므로 $z \in B(y, s)$이다.

거꾸로 $B(x, r) \subseteq B(y, s)$라 하자. 단위벡터 $u$를 다음과 같이 잡는다. $x \ne y$이면 $u = \lVert x - y \rVert_X^{-1} (x - y)$이고([[normed-space|노름공간]]의 (1)의 (iv)), $x = y$이면 $u$는 아무 단위벡터이다. $X \ne \{0_X\}$이므로 단위벡터가 있다(노름공간의 (10)). 두 경우 모두 $x - y = \lVert x - y \rVert_X\, u$이다. $0 \le t < r$인 실수 $t$마다 $x + tu \in B(x, r)$이므로 가정에 의해
$$
\begin{aligned}
s &> \lVert x + tu - y \rVert_X \\
&= \bigl\lVert \bigl(\lVert x - y \rVert_X + t\bigr) u \bigr\rVert_X \\
&= \lVert x - y \rVert_X + t
\end{aligned}
$$
이다. 만일 $\lVert x - y \rVert_X > s - r$이면 $t = \max\{0,\ s - \lVert x - y \rVert_X\}$는 $0 \le t < r$이고 $\lVert x - y \rVert_X + t \ge s$이므로 위의 부등식과 어긋난다. 따라서 $\lVert x - y \rVert_X \le s - r$이다.

**2.** $x = y = 0_X$, $r = 2$, $s = 1$로 두자. 두 공은 모두 $\{0_X\}$이므로 $B(x, 2) \subseteq B(y, 1)$이지만 $\lVert x - y \rVert_X = 0 > -1 = s - r$이다.
:::

:::exercise[도함수까지 재는 노름]
$X$를 연속미분가능한 함수 $f : [0, 1] \to \mathbb{R}$ 전체의 집합이라 하고, 점마다의 덧셈과 상수배를 준다. $f \in X$에 대하여
$$
\lVert f \rVert_X = \lVert f \rVert_\infty + \lVert f' \rVert_\infty
$$
로 둔다. 이것이 $X$ 위의 노름임을 보이고, $X$가 바나흐 공간임을 보여라.
:::

:::solution
**노름.** 연속미분가능한 함수의 합과 상수배는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 도함수가 $f' + g'$, $\alpha f'$이므로 다시 $X$에 든다. 따라서 $X$는 벡터공간이고, $f$를 $f'$으로 보내는 사상은 선형이다. $\lVert \cdot \rVert_\infty$가 $C([0, 1], \mathbb{R})$ 위의 노름이므로([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 (i)) 동차성과 삼각부등식은 두 항 각각에서 나온다. $\lVert f \rVert_X = 0$이면 $\lVert f \rVert_\infty = 0$이므로 $f = 0$이다.

**전단사 선형사상.** $Y = \mathbb{R} \times C([0, 1], \mathbb{R})$에 [[normed-space|노름공간]]의 (7)의 노름을 준다. $\mathbb{R}$와 $C([0, 1], \mathbb{R})$는 바나흐 공간이므로([[banach-space|바나흐 공간]]의 (4), 유계 함수의 공간의 (5)의 (i)) 바나흐 공간의 (5)에 의해 $Y$는 바나흐 공간이다. $T : X \to Y$를 $Tf = (f(0), f')$으로 정하면 $T$는 선형이다.

- $T$는 단사이다. $Tf = (0, 0)$이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 모든 $t$에서 $f(t) = f(0) + \int_0^t f' = 0$이다.
- $T$는 전사이다. $(\alpha, g) \in Y$에 대하여 $f(t) = \alpha + \int_0^t g$로 두면, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (6)에 의해 $f$는 연속미분가능하고 $f' = g$, $f(0) = \alpha$이다.

**노름의 비교.** $f \in X$라 하자. $|f(0)| \le \lVert f \rVert_\infty$이므로
$$
\begin{aligned}
\lVert Tf \rVert_Y &= \max\{|f(0)|, \lVert f' \rVert_\infty\} \\
&\le \lVert f \rVert_X
\end{aligned}
$$
이다. 또 $t \in [0, 1]$에서 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)에 의해
$$
\begin{aligned}
|f(t)| &\le |f(0)| + \int_0^t |f'| \\
&\le |f(0)| + \lVert f' \rVert_\infty
\end{aligned}
$$
이다. 따라서 $\lVert f \rVert_X \le |f(0)| + 2 \lVert f' \rVert_\infty \le 3 \lVert Tf \rVert_Y$이다.

곧 모든 $f \in X$에서 $\frac{1}{3} \lVert f \rVert_X \le \lVert Tf \rVert_Y \le \lVert f \rVert_X$이고 $Y$는 바나흐 공간이므로, 바나흐 공간의 (6)에 의해 $X$는 바나흐 공간이다.
:::

:::exercise[수렴하는 수열의 공간]
값이 $\mathbb{K}$에 있고 수렴하는 수열 전체의 집합을 $C$라 하자. $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$에는 고른 노름을 준다.

1. $C$가 $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$의 닫힌 부분공간임을 보여라.
2. $C$가 가분 바나흐 공간임을 보여라.
:::

:::solution
수렴하는 수열은 유계이므로 $C \subseteq \operatorname{Bd}(\mathbb{N}, \mathbb{K})$이다. 수렴하는 수열의 합과 스칼라배는 수렴하므로([[normed-space|노름공간]]의 (3)의 (ii)) $C$는 부분공간이다.

**1.** $f \in \overline{C}$라 하고 $\varepsilon > 0$이라 하자. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $\lVert f - g \rVert_\infty < \frac{\varepsilon}{3}$인 $g \in C$가 있다. $g$는 코시 수열이므로([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (3)) $m, n \ge M$이면 $|g(m) - g(n)| < \frac{\varepsilon}{3}$인 자연수 $M$이 있다. 그러면 $m, n \ge M$일 때
$$
\begin{aligned}
&|f(m) - f(n)| \\
&\quad \le |f(m) - g(m)| \\
&\qquad + |g(m) - g(n)| \\
&\qquad + |g(n) - f(n)| < \varepsilon
\end{aligned}
$$
이다. 곧 $f$는 $\mathbb{K}$의 코시 수열이다. $\mathbb{K}$는 바나흐 공간이므로([[banach-space|바나흐 공간]]의 (4)) 바나흐 공간의 (1)에 의해 $f$는 수렴하고 $f \in C$이다. 따라서 $\overline{C} = C$이다.

**2.** $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (3)에 의해 바나흐 공간이므로, 1번과 바나흐 공간의 (3)의 (i)에 의해 $C$는 바나흐 공간이다.

가분임을 보인다. $v_1 \in C$를 모든 값이 $1$인 수열, 자연수 $k$에 대하여 $v_{k+1} \in C$를 $k$번째 값이 $1$이고 나머지가 $0$인 수열이라 하자. $f \in C$의 극한을 $L$이라 하고 $\varepsilon > 0$이라 하면, $n > N$일 때 $|f(n) - L| < \frac{\varepsilon}{2}$인 자연수 $N$이 있다. 수열
$$
h = f - L v_1 - \sum_{k=1}^{N} (f(k) - L)\, v_{k+1}
$$
의 $n$번째 값은 $n \le N$이면 $f(n) - L - (f(n) - L) = 0$이고 $n > N$이면 $f(n) - L$이다. 따라서 $\lVert h \rVert_\infty \le \frac{\varepsilon}{2} < \varepsilon$이다. 이것이 [[separable-normed-space|가분 노름공간]]의 (7)의 가정이므로 $C$는 가분이다.

$C$보다 큰 $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$는 [[normed-space-examples|노름공간의 예]]의 (6)에 의해 가분이 아니다.
:::

:::exercise[먼 곳을 눌러 붙인 실수의 거리]
실수 $x$에 대하여 $h(x) = \dfrac{x}{1 + |x|}$로 두고, $x, y \in \mathbb{R}$에 대하여 $d(x, y) = |h(x) - h(y)|$로 둔다.

1. $d$가 $\mathbb{R}$ 위의 거리이고 모든 $x$, $y$에서 $d(x, y) \le |x - y|$임을 보여라.
2. 자연수 $n$마다 $K_n = \{y \in \mathbb{R} : y \ge n\}$으로 두고, 이 집합들을 써서 $(\mathbb{R}, d)$가 칸토어 완비가 아님을 보여라.
3. 보통 거리를 준 $\mathbb{R}$은 칸토어 완비이고 항등함수 $\mathbb{R} \to (\mathbb{R}, d)$는 연속인 전단사이다. [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (8)과 2번이 어긋나지 않는 까닭을 말하라.
:::

:::solution
먼저 $h$가 순증가임을 본다. $0 \le x < y$이면
$$
h(y) - h(x) = \frac{y - x}{(1 + x)(1 + y)} > 0
$$
이다. $h(-x) = -h(x)$이므로 $x < y \le 0$일 때도 $h(y) - h(x) = h(-x) - h(-y) > 0$이다. $x < 0 < y$이면 $h(x) < 0 < h(y)$이다.

**1.** $h$가 단사이므로 $d(x, y) = 0$인 것은 정확히 $x = y$일 때이다. 대칭과 삼각부등식은 $\mathbb{R}$의 절댓값에서 나온다.

$x < y$라 하자. $0 \le x$이면 위의 식의 분모가 $1$ 이상이므로 $d(x, y) \le y - x$이다. $y \le 0$이면 $-y$와 $-x$에 같은 말을 쓴다. $x < 0 < y$이면 $|h(x)| \le |x|$, $|h(y)| \le |y|$이므로 $d(x, y) = |h(x)| + |h(y)| \le |x| + |y| = y - x$이다.

**2.** $K_n$은 공집합이 아니고 $K_{n+1} \subseteq K_n$이다. 닫힌집합과 지름은 다음과 같다.

- $K_n$은 $(\mathbb{R}, d)$에서 닫혀 있다. $x < n$이고 $\delta = h(n) - h(x) > 0$이라 하면, $y \in K_n$일 때 $d(x, y) = h(y) - h(x) \ge \delta$이다. 곧 중심이 $x$이고 반지름이 $\delta$인 열린 공은 $K_n$과 만나지 않는다.
- $y, z \in K_n$이면 $h(y)$와 $h(z)$는 $h(n)$ 이상 $1$ 미만이므로 $d(y, z) \le 1 - h(n) = \dfrac{1}{n + 1}$이다. 따라서 $K_n$은 유계이고 $\operatorname{diam} K_n$은 $0$으로 수렴한다.

그런데 모든 자연수 이상인 실수는 없으므로 $\bigcap \{K_n : n \in \mathbb{N}\} = \emptyset$이다([[archimedean-property|아르키메데스 성질]]). 따라서 $(\mathbb{R}, d)$는 칸토어 완비가 아니다.

**3.** 보통 거리를 준 $\mathbb{R}$은 칸토어 완비인 거리공간의 (7)에 의해 칸토어 완비이고, 항등함수는 1번에 의해 $1$-립시츠인 전단사이다. 같은 항목의 (8)은 역함수 $(\mathbb{R}, d) \to \mathbb{R}$가 고르게 연속이라는 가정도 요구한다. 이 가정이 깨진다. 자연수 $n$에서 $d(n, n + 1) \le \dfrac{1}{n + 1}$은 얼마든지 작아지는데 $|n - (n + 1)| = 1$이기 때문이다.
:::

:::exercise[노름에 따라 달라지는 닫힌 부분공간]
$X = C([0, 1], \mathbb{R})$의 두 부분공간
$$
\begin{aligned}
W &= \{f \in X : f(0) = 0\}, \\
E &= \Bigl\{f \in X : \int_0^1 f(t)\, dt = 0\Bigr\}
\end{aligned}
$$
를 생각한다. $\lVert f \rVert_{L^1} = \int_0^1 |f(t)|\, dt$이다.

1. $E$가 $\lVert \cdot \rVert_\infty$로도 $\lVert \cdot \rVert_{L^1}$로도 $X$에서 닫혀 있음을 보여라.
2. $W$가 $\lVert \cdot \rVert_\infty$로는 닫혀 있고 $\lVert \cdot \rVert_{L^1}$로는 닫혀 있지 않음을 보여라.
3. $W$는 두 노름 각각으로 바나흐 공간인가?
:::

:::solution
폐포의 점은 [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)로 알아본다. 곧 $f$가 부분집합 $A$의 폐포에 드는 것은 정확히, 양의 실수 $\varepsilon$마다 $f$와의 거리가 $\varepsilon$보다 작은 $g \in A$가 있을 때이다.

**1.** $f$가 $\lVert \cdot \rVert_{L^1}$로 $E$의 폐포에 든다고 하자. $\varepsilon > 0$에 대하여 $\lVert f - g \rVert_{L^1} < \varepsilon$인 $g \in E$가 있고, [[monotonicity-of-the-integral|적분의 단조성]]의 (5)에 의해
$$
\begin{aligned}
\Bigl| \int_0^1 f(t)\, dt \Bigr| &= \Bigl| \int_0^1 (f(t) - g(t))\, dt \Bigr| \\
&\le \lVert f - g \rVert_{L^1} < \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의이므로 $\int_0^1 f(t)\, dt = 0$이고 $f \in E$이다.

[[normed-space-examples|노름공간의 예]]의 (1)의 (iii)에 의해 $\lVert f - g \rVert_{L^1} \le \lVert f - g \rVert_\infty$이다. 그러므로 $\lVert \cdot \rVert_\infty$로 $E$의 폐포에 드는 함수는 $\lVert \cdot \rVert_{L^1}$로도 폐포에 들고, 앞에서 본 대로 $E$에 든다.

**2.** $f$가 $\lVert \cdot \rVert_\infty$로 $W$의 폐포에 든다고 하자. $\varepsilon > 0$에 대하여 $\lVert f - g \rVert_\infty < \varepsilon$인 $g \in W$가 있고 $|f(0)| = |f(0) - g(0)| < \varepsilon$이다. 따라서 $f(0) = 0$이고 $f \in W$이다.

$\lVert \cdot \rVert_{L^1}$에서는 값이 $1$인 상수함수 $\mathbf{1}$을 본다. 자연수 $n$에 대하여 $g_n(t) = \min\{nt, 1\}$은 연속이고 $g_n(0) = 0$이므로 $g_n \in W$이다. $\mathbf{1} - g_n$은 $[0, 1/n]$에서 $1 - nt$이고 그 밖에서 $0$이므로, 구간을 $\frac{1}{n}$에서 나누어([[additivity-of-the-integral|적분의 구간 덧셈]]) 계산하면
$$
\begin{aligned}
\lVert \mathbf{1} - g_n \rVert_{L^1} &= \int_0^{1/n} (1 - nt)\, dt \\
&= \frac{1}{n} - \frac{n}{2} \cdot \frac{1}{n^2} = \frac{1}{2n}
\end{aligned}
$$
이다. 이 수는 얼마든지 작아지므로 $\mathbf{1}$은 $W$의 폐포에 든다. 그러나 $\mathbf{1}(0) = 1$이므로 $\mathbf{1} \notin W$이다.

**3.** $\lVert \cdot \rVert_\infty$로는 그렇다. $X$가 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 (i)에 의해 바나흐 공간이고 $W$가 닫혀 있으므로 [[banach-space|바나흐 공간]]의 (3)의 (i)을 쓴다.

$\lVert \cdot \rVert_{L^1}$로는 아니다. 바나흐 공간의 (3)의 (ii)에 의해, 바나흐 공간인 부분공간은 둘러싼 노름공간이 바나흐 공간이 아니어도 닫혀 있다. $W$는 닫혀 있지 않다.
:::

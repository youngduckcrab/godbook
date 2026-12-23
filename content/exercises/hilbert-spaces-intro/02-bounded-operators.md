---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[같은 식, 두 가지 노름의 작용소 노름]
$T(x_1, x_2) = (x_1 + 4x_2,\ 2x_1)$로 정한 선형사상 $T : \mathbb{R}^2 \to \mathbb{R}^2$를 생각한다.

1. 양쪽 공간에 노름 $\lVert x \rVert_s = |x_1| + |x_2|$를 줄 때 $\lVert T \rVert_{\mathrm{op}}$를 구하라.
2. 양쪽 공간에 노름 $\lVert x \rVert_m = \max\{|x_1|, |x_2|\}$를 줄 때 $\lVert T \rVert_{\mathrm{op}}$를 구하라.
3. 1번의 노름에서 $T$가 상수 $c$로 아래에서 어림되는 가장 큰 $c$를 구하라.
:::

:::solution
**1.** 모든 $x$에서
$$
\begin{aligned}
\lVert Tx \rVert_s &= |x_1 + 4x_2| + 2|x_1| \\
&\le 3|x_1| + 4|x_2| \le 4 \lVert x \rVert_s
\end{aligned}
$$
이므로 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (2)의 (ii)에 의해 노름은 $4$ 이하이다. 단위벡터 $(0, 1)$에서 $\lVert T(0, 1) \rVert_s = \lVert (4, 0) \rVert_s = 4$이므로 노름은 $4$이다.

**2.** $|x_1 + 4x_2| \le 5 \lVert x \rVert_m$이고 $|2x_1| \le 2 \lVert x \rVert_m$이므로 $\lVert Tx \rVert_m \le 5 \lVert x \rVert_m$이다. 단위벡터 $(1, 1)$에서 $\lVert T(1, 1) \rVert_m = \lVert (5, 2) \rVert_m = 5$이므로 노름은 $5$이다.

**3.** $y = Tx$를 $x$에 대하여 풀면 $x_1 = \frac{1}{2} y_2$이고 $x_2 = \frac{1}{4}\bigl(y_1 - \frac{1}{2} y_2\bigr) = \frac{1}{4} y_1 - \frac{1}{8} y_2$이다. 따라서
$$
\begin{aligned}
\lVert x \rVert_s &\le \tfrac{1}{4} |y_1| + \bigl(\tfrac{1}{2} + \tfrac{1}{8}\bigr) |y_2| \\
&\le \tfrac{5}{8} \lVert y \rVert_s = \tfrac{5}{8} \lVert Tx \rVert_s
\end{aligned}
$$
이다. 곧 $T$는 상수 $\frac{8}{5}$로 [[operators-bounded-below|아래에서 어림된다]]. $x = (4, -1)$이면 $\lVert x \rVert_s = 5$이고 $Tx = (0, 8)$, $\lVert Tx \rVert_s = 8 = \frac{8}{5} \lVert x \rVert_s$이므로 더 큰 상수는 안 된다. 가장 큰 $c$는 $\frac{8}{5}$이다.
:::

:::exercise[몇 점에서의 값을 섞은 작용소]
$n$이 자연수이고 $t_1, \dots, t_n$은 $[0, 1]$의 서로 다른 점, $c_1, \dots, c_n \in \mathbb{K}$라 하자. 고른 노름을 준 $C([0, 1], \mathbb{K})$에서 $\mathbb{K}$로 가는 선형사상
$$
\varphi(f) = \sum_{k=1}^{n} c_k f(t_k)
$$
의 작용소 노름이 $\sum_{k=1}^{n} |c_k|$임을 보여라. 이것을 써서 $\varphi(f) = f(0) - 2f\bigl(\tfrac{1}{2}\bigr) + f(1)$의 노름을 구하라.
:::

:::solution
$S = \sum_{k=1}^{n} |c_k|$라 하자. $|f(t_k)| \le \lVert f \rVert_\infty$이므로 $|\varphi(f)| \le S \lVert f \rVert_\infty$이다. [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (2)의 (ii)에 의해 $\varphi$는 유계 작용소이고 노름은 $S$ 이하이다.

거꾸로 $\lVert f \rVert_\infty \le 1$이고 $\varphi(f) = S$인 $f$를 만든다. 실수 $\delta > 0$을 $j \ne k$일 때 $|t_j - t_k| \ge 2\delta$가 되게 잡는다. $n = 1$이면 $\delta = 1$로 두고, $n \ge 2$이면 서로 다른 두 점 사이의 거리 가운데 가장 작은 것의 절반으로 둔다. 연속함수
$$
h_k(t) = \max\Bigl\{0,\ 1 - \frac{|t - t_k|}{\delta}\Bigr\}
$$
의 값은 $0$ 이상 $1$ 이하이고 $h_k(t_k) = 1$이며, $|t - t_k| \ge \delta$이면 $h_k(t) = 0$이다. 한 점 $t$에서 $h_j(t) \ne 0$이고 $h_k(t) \ne 0$이면 $|t_j - t_k| < 2\delta$이므로 $j = k$이다. 특히 $j \ne k$이면 $h_j(t_k) = 0$이다.

$c_k \ne 0$이면 $\alpha_k = |c_k|^{-1}\, \overline{c_k}$, $c_k = 0$이면 $\alpha_k = 0$으로 두고 $f = \sum_{k=1}^{n} \alpha_k h_k$라 하자. 각 점에서 $0$이 아닌 항은 많아야 하나이고 $|\alpha_k| \le 1$이므로 $\lVert f \rVert_\infty \le 1$이다. $f(t_k) = \alpha_k$이므로 $\varphi(f) = \sum_{k=1}^{n} c_k \alpha_k = S$이다. 따라서 $\lVert \varphi \rVert_{\mathrm{op}} \ge S$이고, 두 어림에서 $\lVert \varphi \rVert_{\mathrm{op}} = S$이다.

마지막 $\varphi$는 $t_1 = 0$, $t_2 = \frac{1}{2}$, $t_3 = 1$이고 계수가 $1$, $-2$, $1$인 경우이므로 노름은 $1 + 2 + 1 = 4$이다.
:::

:::exercise[이차 이하 다항함수의 도함수]
정수 $n \ge 0$에 대하여 $P_n$을 $p(t) = \sum_{k=0}^{n} \alpha_k t^k$($\alpha_k \in \mathbb{R}$) 꼴의 함수 $[0, 1] \to \mathbb{R}$ 전체의 집합이라 하고 고른 노름을 준다.

1. $n$마다 실수 $M$이 있어 모든 $p \in P_n$에서 $\lVert p' \rVert_\infty \le M \lVert p \rVert_\infty$임을 보여라.
2. $n = 2$일 때 가장 작은 $M$이 $8$임을 보여라. ($p \in P_2$의 $p'(0)$과 $p'(1)$을 $p(0)$, $p\bigl(\frac{1}{2}\bigr)$, $p(1)$로 나타내어 본다.)
:::

:::solution
**1.** $P_n$은 $t^0, \dots, t^n$으로 생성되므로 $C([0, 1], \mathbb{R})$의 유한차원 부분공간이다. $p$를 $p'$으로 보내는 사상 $P_n \to P_n$은 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 선형이고, 정의역이 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 유계 작용소이다. 그 작용소 노름을 $M$으로 두면 된다.

**2.** $p(t) = \alpha + \beta t + \gamma t^2$이라 하자. $p(0) = \alpha$, $p\bigl(\frac{1}{2}\bigr) = \alpha + \frac{\beta}{2} + \frac{\gamma}{4}$, $p(1) = \alpha + \beta + \gamma$이므로
$$
\begin{aligned}
&{-3}p(0) + 4p\bigl(\tfrac{1}{2}\bigr) - p(1) = \beta = p'(0), \\
&p(0) - 4p\bigl(\tfrac{1}{2}\bigr) + 3p(1) \\
&\quad = \beta + 2\gamma = p'(1)
\end{aligned}
$$
이다. 두 식의 계수의 절댓값의 합은 모두 $8$이므로 $|p'(0)| \le 8 \lVert p \rVert_\infty$이고 $|p'(1)| \le 8 \lVert p \rVert_\infty$이다. $t \in [0, 1]$에서 $p'(t) = \beta + 2\gamma t = (1 - t)\, p'(0) + t\, p'(1)$이므로 $|p'(t)| \le 8 \lVert p \rVert_\infty$이다. 곧 $M = 8$로 부등식이 성립한다.

$p(t) = 1 - 8t + 8t^2 = 8\bigl(t - \frac{1}{2}\bigr)^2 - 1$을 보자. $0 \le \bigl(t - \frac{1}{2}\bigr)^2 \le \frac{1}{4}$이므로 $-1 \le p(t) \le 1$이고 $p(0) = 1$이다. 따라서 $\lVert p \rVert_\infty = 1$인데 $p'(0) = -8$이다. 그러므로 $8$보다 작은 $M$은 안 된다.
:::

:::exercise[핵까지의 거리와 이차함수]
$X$는 $\mathbb{K}$ 위의 노름공간이고 $\varphi \in \mathscr{L}(X, \mathbb{K})$는 영사상이 아니라 하자.

1. 모든 $x \in X$에서 $\operatorname{dist}(x, \operatorname{Ker} \varphi) = \dfrac{|\varphi(x)|}{\lVert \varphi \rVert_{\mathrm{op}}}$임을 보여라.
2. 고른 노름을 준 $C([0, 1], \mathbb{R})$에서 $N = \bigl\{g : g(0) - 2g\bigl(\tfrac{1}{2}\bigr) + g(1) = 0\bigr\}$이라 하자. $f(t) = t^2$과 $N$ 사이의 거리를 구하고, 이 거리를 이루는 일차 이하의 다항함수를 하나 찾아라. $\varphi(f) = f(0) - 2f\bigl(\tfrac{1}{2}\bigr) + f(1)$의 노름이 $4$라는 것은 써도 된다.
:::

:::solution
**1.** [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (4)에 의해 $\lVert \varphi \rVert_{\mathrm{op}} > 0$이다. $k \in \operatorname{Ker} \varphi$이면
$$
\begin{aligned}
|\varphi(x)| &= |\varphi(x - k)| \\
&\le \lVert \varphi \rVert_{\mathrm{op}} \lVert x - k \rVert_X
\end{aligned}
$$
이므로 $\dfrac{|\varphi(x)|}{\lVert \varphi \rVert_{\mathrm{op}}}$는 $\{\lVert x - k \rVert_X : k \in \operatorname{Ker} \varphi\}$의 하계이고, 거리는 이 값 이상이다.

거꾸로 $0 < s < \lVert \varphi \rVert_{\mathrm{op}}$인 실수 $s$를 잡는다. $\varphi$가 영사상이 아니므로 $X \ne \{0_X\}$이고, 같은 항목의 (3)에 의해 $|\varphi(u)| > s$인 단위벡터 $u$가 있다. $k = x - \dfrac{\varphi(x)}{\varphi(u)}\, u$로 두면 $\varphi(k) = 0$이므로
$$
\begin{aligned}
\operatorname{dist}(x, \operatorname{Ker} \varphi) &\le \lVert x - k \rVert_X \\
&= \frac{|\varphi(x)|}{|\varphi(u)|} \le \frac{|\varphi(x)|}{s}
\end{aligned}
$$
이다. 곧 $s \cdot \operatorname{dist}(x, \operatorname{Ker} \varphi) \le |\varphi(x)|$가 $\lVert \varphi \rVert_{\mathrm{op}}$보다 작은 모든 양수 $s$에서 성립하므로 $\lVert \varphi \rVert_{\mathrm{op}} \cdot \operatorname{dist}(x, \operatorname{Ker} \varphi) \le |\varphi(x)|$이다.

**2.** $N = \operatorname{Ker} \varphi$이고 $\varphi(f) = 0 - \frac{2}{4} + 1 = \frac{1}{2}$이므로 1번에 의해 거리는 $\frac{1/2}{4} = \frac{1}{8}$이다.

$g(t) = t - \frac{1}{8}$로 두면 $\varphi(g) = -\frac{1}{8} - \frac{6}{8} + \frac{7}{8} = 0$이므로 $g \in N$이다. $f(t) - g(t) = \bigl(t - \frac{1}{2}\bigr)^2 - \frac{1}{8}$이고 $0 \le \bigl(t - \frac{1}{2}\bigr)^2 \le \frac{1}{4}$이므로 $|f(t) - g(t)| \le \frac{1}{8}$이다. 따라서 $\lVert f - g \rVert_\infty = \frac{1}{8}$이고 $g$가 거리를 이룬다.
:::

:::exercise[거듭 적분하기]
고른 노름을 준 $X = C([0, 1], \mathbb{R})$에서 $(Vf)(t) = \int_0^t f(r)\, dr$로 $V : X \to X$를 정한다.

1. 정수 $n \ge 0$마다 $\lVert V^n \rVert_{\mathrm{op}} = \dfrac{1}{n!}$임을 보여라.
2. $V$가 단사이지만 아래에서 어림되지 않음을 보여라.
3. $V$의 상이 $X$에서 닫혀 있지 않음을 보여라.
:::

:::solution
[[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (6)에 의해 $Vf$는 미분가능하고 $(Vf)' = f$, $(Vf)(0) = 0$이다. 적분의 선형성에 의해 $V$는 선형이고, [[monotonicity-of-the-integral|적분의 단조성]]의 (6)에 의해 $|(Vf)(t)| \le \int_0^t |f(r)|\, dr \le \lVert f \rVert_\infty$이므로 $V$는 유계 작용소이다. $V^0 = i_X$이고 $V^{n+1} = V\, V^n$이다.

**1.** 모든 $f \in X$와 $t \in [0, 1]$에서
$$
|(V^n f)(t)| \le \frac{t^n}{n!}\, \lVert f \rVert_\infty
$$
임을 $n$에 대한 귀납으로 보인다. $n = 0$이면 $|f(t)| \le \lVert f \rVert_\infty$이다. $n$에서 성립하면 적분의 단조성의 (6)과 [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3)에 의해
$$
\begin{aligned}
|(V^{n+1} f)(t)| &\le \int_0^t \frac{r^n}{n!}\, \lVert f \rVert_\infty\, dr \\
&= \frac{t^{n+1}}{(n+1)!}\, \lVert f \rVert_\infty
\end{aligned}
$$
이다. 따라서 $\lVert V^n f \rVert_\infty \le \frac{1}{n!} \lVert f \rVert_\infty$이고 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (2)의 (ii)에 의해 $\lVert V^n \rVert_{\mathrm{op}} \le \frac{1}{n!}$이다.

값이 $1$인 상수함수 $\mathbf{1}$에서는 같은 귀납의 모든 부등식이 등식이 되어 $(V^n \mathbf{1})(t) = \frac{t^n}{n!}$이다. $\lVert \mathbf{1} \rVert_\infty = 1$이고 $\lVert V^n \mathbf{1} \rVert_\infty = \frac{1}{n!}$이므로 등호가 성립한다.

**2.** $Vf = 0$이면 $f = (Vf)' = 0$이므로 $V$는 단사이다. 정수 $n \ge 0$에 대하여 $p_n(t) = t^n$으로 두면 $\lVert p_n \rVert_\infty = 1$이고 $(Vp_n)(t) = \frac{t^{n+1}}{n+1}$이므로 $\lVert Vp_n \rVert_\infty = \frac{1}{n+1}$이다. $c > 0$이 무엇이든 $\frac{1}{n+1} < c$인 $n$이 있으므로 $V$는 아래에서 어림되지 않는다.

**3.** $V$의 상에 드는 함수는 모두 $[0, 1]$에서 미분가능하다. 그래서 $g(t) = \bigl|t - \frac{1}{2}\bigr| - \frac{1}{2}$은 상에 들지 않는다. $\frac{1}{2}$에서의 차분몫이 오른쪽에서는 $1$, 왼쪽에서는 $-1$이기 때문이다.

$g$가 상의 폐포에 든다는 것을 보인다. $\varepsilon > 0$이라 하자. [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 (ii)에 의해 $\lVert g - p \rVert_\infty < \frac{\varepsilon}{2}$인 다항함수 $p$가 있다. $q = p - p(0)$으로 두면 $q(0) = 0$이고, $q$는 연속미분가능하므로 $q = V(q')$이다. 곧 $q$는 상에 든다. $g(0) = 0$이므로 $|p(0)| = |p(0) - g(0)| < \frac{\varepsilon}{2}$이고
$$
\lVert g - q \rVert_\infty \le \lVert g - p \rVert_\infty + |p(0)| < \varepsilon
$$
이다. 따라서 $g$는 상의 폐포에 들지만 상에 들지 않으므로 상은 닫혀 있지 않다.

$X$가 바나흐 공간이므로, $V$가 아래에서 어림되었다면 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (3)에 의해 상이 닫혀 있었을 것이다. 3번은 2번을 한 번 더 보여 준다.
:::

:::exercise[단위 공을 콤팩트 집합 안으로 보내는 작용소]
$X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, Y)$이며, $Y$의 콤팩트 부분집합 $K$가 있어 $\lVert x \rVert_X \le 1$인 모든 $x$에서 $Tx \in K$라 하자.

1. $T$가 아래에서 어림되면 $X$는 유한차원임을 보여라.
2. $X$가 무한차원이면, 양의 실수 $\varepsilon$마다 $\lVert Tu \rVert_Y < \varepsilon$인 단위벡터 $u \in X$가 있음을 보여라.
:::

:::solution
$C$를 $X$의 닫힌 단위 공 $C(0_X, 1)$이라 하자.

**1.** $T$가 상수 $c > 0$으로 아래에서 어림된다고 하자. $K$는 콤팩트이므로 [[totally-bounded|완전유계]]의 (4)에 의해 완전유계이고, 같은 항목의 (2)에 의해 그 부분집합 $T(C)$도 완전유계이다.

$C$가 완전유계임을 보인다. $\varepsilon > 0$이라 하자. 완전유계의 (3)을 $T(C)$와 양수 $c\varepsilon$에 쓰면 $T(C)$의 유한 부분집합 $G$가 있어, $T(C)$의 모든 점이 $G$의 어떤 점과 $c\varepsilon$보다 가깝다. $T$는 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (1)에 의해 단사이므로 $G$의 원소마다 그것으로 가는 $C$의 점이 하나씩 정해지고, 그 점들의 집합 $F \subseteq C$는 유한집합이다. $x \in C$이면 $\lVert Tx - Tz \rVert_Y < c\varepsilon$인 $z \in F$가 있고
$$
c\, \lVert x - z \rVert_X \le \lVert T(x - z) \rVert_Y < c\varepsilon
$$
이므로 $\lVert x - z \rVert_X < \varepsilon$이다. 따라서 $C$는 완전유계이다. [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간]]의 (3)에서 (c)이면 (a)이므로 $X$는 유한차원이다.

**2.** $X$가 무한차원이면 1번에 의해 $T$는 어떤 양수 $\varepsilon$으로도 아래에서 어림되지 않는다. 아래에서 어림되는 작용소와 닫힌 상의 (2)에 의해, $T$가 상수 $\varepsilon$으로 아래에서 어림되는 것은 정확히 모든 단위벡터 $u$에서 $\varepsilon \le \lVert Tu \rVert_Y$일 때이다. 그러므로 $\lVert Tu \rVert_Y < \varepsilon$인 단위벡터 $u$가 있다.
:::

:::exercise[닫힌 부분공간에 유한차원 부분공간 더하기]
$X$는 $\mathbb{K}$ 위의 노름공간, $M$은 $X$의 닫힌 부분공간, $F$는 $X$의 유한차원 부분공간이라 하자. $M + F = \{m + v : m \in M,\ v \in F\}$가 $X$의 닫힌 부분공간임을 보여라. ($F$가 한 벡터로 생성될 때를 먼저 본다. 이때 $m + \alpha v$를 $\alpha$로 보내는 사상을 폐포까지 연장한다.)
:::

:::solution
**한 벡터를 더하는 경우.** $v \in X$이고 $N = \{m + \alpha v : m \in M,\ \alpha \in \mathbb{K}\}$라 하자. $v \in M$이면 $N = M$이므로 닫혀 있다. $v \notin M$이라 하자. $M$은 닫힌집합이므로 [[distance-to-a-set|점과 집합 사이의 거리]]의 (5)에 의해 $\delta = \operatorname{dist}(v, M) > 0$이다.

$m + \alpha v = m' + \alpha' v$이고 $\alpha \ne \alpha'$이면 $v = (\alpha - \alpha')^{-1}(m' - m) \in M$이 되어 모순이다. 그러므로 $\varphi(m + \alpha v) = \alpha$로 함수 $\varphi : N \to \mathbb{K}$가 정해지고 $\varphi$는 선형이다. $\alpha \ne 0$이면 $-\alpha^{-1} m \in M$이므로
$$
\begin{aligned}
\lVert m + \alpha v \rVert_X &= |\alpha|\, \lVert v - (-\alpha^{-1} m) \rVert_X \\
&\ge |\alpha|\, \delta
\end{aligned}
$$
이다. $\alpha = 0$일 때도 이 부등식은 성립한다. 따라서 $|\varphi(x)| \le \delta^{-1} \lVert x \rVert_X$이고 $\varphi \in \mathscr{L}(N, \mathbb{K})$이다.

$\mathbb{K}$는 바나흐 공간이므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (5)에 의해 $\varphi$를 연장하는 $\Phi \in \mathscr{L}(\overline{N}, \mathbb{K})$가 있다. $R(x) = x - \Phi(x)\, v$로 정한 사상 $R : \overline{N} \to X$는 연속이고, $x = m + \alpha v \in N$이면 $R(x) = m \in M$이다. $M$이 닫힌집합이므로 $D = \{x \in \overline{N} : R(x) \in M\}$은 $\overline{N}$에서 닫힌집합이고([[continuity-criteria|연속의 판정]]의 (1)) $N$을 포함한다. $N$은 $\overline{N}$에서 조밀하므로 $D = \overline{N}$이다. 따라서 $x \in \overline{N}$이면 $x = R(x) + \Phi(x)\, v \in N$이다. 곧 $\overline{N} = N$이다.

**일반적인 경우.** $F$가 벡터 $v_1, \dots, v_n$으로 생성된다고 하고($n \ge 0$) $n$에 대한 귀납으로 보인다. $n = 0$이면 $F = \{0_X\}$이고 $M + F = M$은 닫혀 있다. $n \ge 1$이면 $v_1, \dots, v_{n-1}$로 생성되는 부분공간을 $F'$이라 할 때 귀납 가정에 의해 $M' = M + F'$은 닫힌 부분공간이다. $M + F$는 $M'$에 $v_n$의 스칼라배를 더한 것 전체이므로 앞의 경우에 의해 닫혀 있다.
:::

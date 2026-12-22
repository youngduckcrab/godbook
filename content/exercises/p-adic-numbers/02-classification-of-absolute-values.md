---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20 Exercises, 209쪽의 연습문제 6 (p.209) — 문제 '분모를 5의 거듭제곱으로 둔 동시 근사'와 같은 종류의 계산(소수 둘과 보통 절댓값에서 정해진 수에 가까운 유리수를 하나 찾는다. 출처는 7, 11 과 보통 절댓값에서 1, 2, −2004 에 1/10 보다 가까운 유리수를 묻는다)"
added: 2026-12-22
---

:::exercise[두 수의 절댓값을 견주는 조건]
다음 조건을 만족하는 $\mathbb{Q}$ 위의 절댓값 $|\cdot|$을 모두 구하여라.

1. $|2| = |3|$
2. $|9| \ge |10|$
:::

:::solution
[[ostrowski-theorem]]의 (1)에 의해 $\mathbb{Q}$ 위의 절댓값은 자명한 절댓값, $0 < c \le 1$인 $|\cdot|_\infty^{\,c}$, 소수 $p$와 $c > 0$에 대한 $|\cdot|_p^{\,c}$뿐이다. 종류마다 조건을 확인한다. $0$이 아닌 $x$, $y$에서 $|x|^c$과 $|y|^c$의 크기와 같음은 $|x|$와 $|y|$의 크기와 같음과 같은 말이므로([[powers-of-an-absolute-value]]의 (1)의 (ii)) $c$는 판정에 영향을 주지 않는다.

**1.** 자명한 절댓값에서는 두 값이 모두 $1$이므로 성립한다. $|2|_\infty = 2 \ne 3 = |3|_\infty$이므로 $|\cdot|_\infty^{\,c}$에서는 성립하지 않는다. $p = 2$이면 $|2|_2 = \dfrac{1}{2}$, $|3|_2 = 1$이고 $p = 3$이면 $|2|_3 = 1$, $|3|_3 = \dfrac{1}{3}$이어서 성립하지 않는다. $p \ge 5$이면 두 값이 모두 $1$이므로 성립한다. 답은 **자명한 절댓값과, 소수 $p \ge 5$와 양의 실수 $c$에 대한 $|\cdot|_p^{\,c}$**이다.

**2.** 자명한 절댓값에서는 등호로 성립한다. $|9|_\infty = 9 < 10 = |10|_\infty$이므로 $|\cdot|_\infty^{\,c}$에서는 성립하지 않는다. $p = 3$이면 $|9|_3 = \dfrac{1}{9} < 1 = |10|_3$이므로 성립하지 않는다. $p \ne 3$이면 $|9|_p = 1$이고 [[p-adic-absolute-value]]의 (3)의 (i)에 의해 $|10|_p \le 1$이므로 성립한다. 답은 **자명한 절댓값과, $3$이 아닌 소수 $p$와 양의 실수 $c$에 대한 $|\cdot|_p^{\,c}$**이다.
:::

:::exercise[12 와 18 에서의 값으로 찾는 절댓값]
$\mathbb{Q}$ 위의 절댓값 $|\cdot|$이 $|12| = \dfrac{1}{9}$, $|18| = \dfrac{1}{81}$을 만족한다고 하자.

1. $|2|$와 $|3|$을 구하여라.
2. 그런 절댓값이 정확히 하나 있음을 보이고, 그것을 $|\cdot|_p^{\,c}$의 꼴로 적어라. 이 절댓값에서 $\left|\dfrac{24}{45}\right|$의 값은 얼마인가?
:::

:::solution
**1.** $u = |2|$, $v = |3|$으로 두면 [[absolute-value-on-a-field]]의 (1)의 (ii)에 의해 둘은 양수이고, $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$이므로
$$
u^2 v = \frac{1}{9}, \qquad u v^2 = \frac{1}{81}
$$
이다. 두 식을 곱하면 $(uv)^3 = \dfrac{1}{729} = \left(\dfrac{1}{9}\right)^3$이고 $uv > 0$이므로 [[power-of-a-real-number]]의 (6)의 (iii)에 의해 $uv = \dfrac{1}{9}$이다. 첫 식을 이것으로 나누면 $u = 1$이고, 따라서 $v = \dfrac{1}{9}$이다. 곧 $|2| = 1$, $|3| = \dfrac{1}{9}$이다.

**2.** 먼저 그런 절댓값은 많아야 하나이다. $|3| < 1$이므로 [[ostrowski-theorem]]의 (3)의 (iii)에 의해 $|\cdot|$은 어떤 소수의 $p$진 절댓값과 동치이고, 그 소수 $p$는 $|n| < 1$인 자연수 $n$ 가운데 가장 작은 것이다. $|1| = 1$, $|2| = 1$, $|3| < 1$이므로 $p = 3$이다. 동치의 뜻([[equivalent-absolute-values]]의 (1)의 (c))에 의해 양의 실수 $c$가 있어 $|\cdot| = |\cdot|_3^{\,c}$이고, $3^{-c} = |3| = 3^{-2}$이므로 $c = 2$이다.

거꾸로 [[powers-of-an-absolute-value]]의 (2)에 의해 $|\cdot|_3^{\,2}$은 절댓값이고, $|12|_3 = \dfrac{1}{3}$, $|18|_3 = \dfrac{1}{9}$이므로 $|12|_3^{\,2} = \dfrac{1}{9}$, $|18|_3^{\,2} = \dfrac{1}{81}$이다. 따라서 답은 $|\cdot| = |\cdot|_3^{\,2}$ 하나이다.

$\dfrac{24}{45} = \dfrac{8}{15} = 3^{-1} \cdot \dfrac{8}{5}$이므로 $\left|\dfrac{24}{45}\right|_3 = 3$이고, 구하는 값은 $3^2 = 9$이다.
:::

:::exercise[크기에 제한이 있는 유리수를 p진 어림값에서 되찾기]
$p$를 소수, $H$와 $k$를 $2H^2 < p^k$인 자연수라 하자. 유리수 가운데 $|a|_\infty \le H$, $1 \le b \le H$인 정수 $a$, $b$로 $a/b$라 쓸 수 있는 것을 이 문제에서 "높이가 $H$ 이하"라 하자.

1. $x$와 $y$가 높이가 $H$ 이하인 유리수이고 $|x - y|_p \le p^{-k}$이면 $x = y$임을 보여라.
2. $|x - 33|_7 \le \dfrac{1}{49}$이고 높이가 $4$ 이하인 유리수 $x$를 모두 구하여라.
:::

:::solution
**1.** $x = a/b$, $y = c/d$를 높이의 조건대로 쓰고 $N = ad - bc$로 둔다. $N$은 정수이고 $N = bd(x - y)$이다. $|bd|_p \le 1$이므로([[p-adic-absolute-value]]의 (3)의 (i))
$$
|N|_p = |bd|_p\,|x - y|_p \le p^{-k}
$$
이고, 같은 항목의 (3)의 (ii)에 의해 $p^k \mid N$이다. 한편
$$
|N|_\infty \le |ad|_\infty + |bc|_\infty \le 2H^2 < p^k
$$
이다. $p^k$의 배수 가운데 보통 절댓값이 $p^k$보다 작은 것은 $0$뿐이므로 $N = 0$이고 $x = y$이다. $b$나 $d$가 $p$로 나누어떨어져도 이 논법은 그대로 통한다.

**2.** $p = 7$, $k = 2$, $H = 4$이면 $2H^2 = 32 < 49 = p^k$이므로 1을 쓸 수 있다. 조건을 만족하는 두 유리수 $x$, $y$에 대하여 강한 삼각부등식에 의해 $|x - y|_7 \le \max\{|x - 33|_7, |33 - y|_7\} \le \dfrac{1}{49}$이고, 1에 의해 $x = y$이다. 곧 답은 많아야 하나이다. 또
$$
\frac{1}{3} - 33 = -\frac{98}{3} = -\frac{2 \cdot 7^2}{3}
$$
이므로 $\left|\dfrac{1}{3} - 33\right|_7 = \dfrac{1}{49}$이고 $\dfrac{1}{3}$의 높이는 $4$ 이하이다. 답은 $x = \dfrac{1}{3}$ 하나이다.

$33$은 정수이지만 높이가 $4$ 이하인 것은 아니다. 법 $49$의 나머지 하나만 알아도, 분자와 분모가 작다는 것을 알면 분수를 정확히 되찾을 수 있다.
:::

:::exercise[분모를 5의 거듭제곱으로 둔 동시 근사]
다음 세 조건을 생각하자.
$$
\begin{gathered}
\left|x - \frac{1}{2}\right|_3 \le \frac{1}{9}, \qquad \left|x - \frac{1}{3}\right|_2 \le \frac{1}{8}, \\
|x - 10|_\infty < \frac{1}{20}
\end{gathered}
$$

1. 처음 두 조건을 만족하는 정수를 하나 찾아라.
2. 세 조건을 모두 만족하는 정수는 없음을 보여라.
3. 세 조건을 모두 만족하는 유리수를, 1의 정수에서 $72t$($t$는 분모가 $5$의 거듭제곱인 유리수)를 빼는 방법으로 하나 찾아라.
:::

:::solution
**1.** $\left|5 - \dfrac{1}{2}\right|_3 = \left|\dfrac{9}{2}\right|_3 = \dfrac{1}{9}$이고 $\left|3 - \dfrac{1}{3}\right|_2 = \left|\dfrac{8}{3}\right|_2 = \dfrac{1}{8}$이다. 그래서 $x \equiv 5 \pmod 9$이고 $x \equiv 3 \pmod 8$인 정수 $x$를 찾으면 된다. [[p-adic-absolute-value]]의 (5)에 의해 $|x - 5|_3 \le \dfrac{1}{9}$, $|x - 3|_2 \le \dfrac{1}{8}$이고, 강한 삼각부등식으로 처음 두 조건이 나오기 때문이다. $59 = 6 \cdot 9 + 5 = 7 \cdot 8 + 3$이므로 $x = 59$가 그런 정수이다.

**2.** 정수 $x$가 $|x - 10|_\infty < \dfrac{1}{20}$을 만족하면 $x - 10$은 보통 절댓값이 $1$보다 작은 정수이므로 $x = 10$이다. 그런데 $\left|10 - \dfrac{1}{2}\right|_3 = \left|\dfrac{19}{2}\right|_3 = 1 > \dfrac{1}{9}$이므로 첫 조건이 성립하지 않는다.

**3.** $t = \dfrac{m}{5^j}$($m$은 정수, $j \ge 0$)이면 $|t|_3 \le 1$, $|t|_2 \le 1$이므로 $|72t|_3 \le |72|_3 = \dfrac{1}{9}$, $|72t|_2 \le |72|_2 = \dfrac{1}{8}$이다. 강한 삼각부등식에 의해 $59 - 72t$도 처음 두 조건을 만족한다. 이제 $59 - 72t$가 $10$에 가깝도록 $t$를 $\dfrac{49}{72} = 0.680\cdots$에 가깝게 잡는다. $t = \dfrac{17}{25} = 0.68$로 두면
$$
\begin{aligned}
x &= 59 - \frac{72 \cdot 17}{25} \\
&= \frac{1475 - 1224}{25} = \frac{251}{25}
\end{aligned}
$$
이고 $x - 10 = \dfrac{1}{25} < \dfrac{1}{20}$이다. 따라서 $x = \dfrac{251}{25}$는 세 조건을 모두 만족한다.

[[simultaneous-approximation-in-the-rationals]]의 (1)은 이런 유리수가 언제나 있다고 말하고, 2는 보통 거리의 조건까지 넣으면 정수로는 안 될 수 있음을 보여 준다.
:::

:::exercise[모든 절댓값에 상한을 둔 유리수]
다음 조건을 모두 만족하는 유리수 $x$를 모두 구하여라.

- $|x|_2 \le 4$이고 $|x|_3 \le \dfrac{1}{3}$이다.
- $2$도 $3$도 아닌 모든 소수 $p$에서 $|x|_p \le 1$이다.
- $|x|_\infty \le 2$이다.
:::

:::solution
$x$가 조건을 만족한다고 하고 $y = \dfrac{4x}{3}$로 두자. [[p-adic-absolute-value]]의 (2)에 의해 $\left|\dfrac{4}{3}\right|_2 = \dfrac{1}{4}$, $\left|\dfrac{4}{3}\right|_3 = 3$이고, 다른 소수 $p$에서 $\left|\dfrac{4}{3}\right|_p = 1$이다. 따라서
$$
\begin{gathered}
|y|_2 = \frac{|x|_2}{4} \le 1, \\
|y|_3 = 3|x|_3 \le 1, \\
|y|_p = |x|_p \le 1 \quad (p \ne 2, 3)
\end{gathered}
$$
이다. [[product-formula-for-absolute-values]]의 (5)에 의해 $y$는 정수이다. 또 $|y|_\infty = \dfrac{4}{3}|x|_\infty \le \dfrac{8}{3} < 3$이므로 $y \in \{-2, -1, 0, 1, 2\}$이다.

거꾸로 $y$가 이 가운데 하나이면 $x = \dfrac{3y}{4}$는 위의 등식들에 의해 처음 두 조건을 만족하고, $|x|_\infty \le \dfrac{3}{2} \le 2$이다. 따라서 답은
$$
x \in \left\{-\frac{3}{2},\ -\frac{3}{4},\ 0,\ \frac{3}{4},\ \frac{3}{2}\right\}
$$
의 다섯 개이다.
:::

:::exercise[두 절댓값 가운데 큰 값과 작은 값]
$|\cdot|_{\mathrm a}$와 $|\cdot|_{\mathrm b}$를 $\mathbb{Q}$ 위의 자명하지 않은 절댓값이라 하고, 둘이 동치가 아니라고 하자. 유리수 $x$에 대하여
$$
\begin{aligned}
g(x) &= \max\{|x|_{\mathrm a},\ |x|_{\mathrm b}\}, \\
h(x) &= \min\{|x|_{\mathrm a},\ |x|_{\mathrm b}\}
\end{aligned}
$$
로 정하자.

1. $|x|_{\mathrm a} < 1$이고 $|x|_{\mathrm b} > 1$인 유리수 $x$가 있음을 보여라.
2. $g$와 $h$는 어느 것도 $\mathbb{Q}$ 위의 절댓값이 아님을 보여라.
3. $|\cdot|_{\mathrm a} = |\cdot|_2$, $|\cdot|_{\mathrm b} = |\cdot|_3$일 때 1의 $x$를 하나 적어라. 또 $g$는 절댓값의 조건 (i)과 (iii)을 만족함을 보여라. 곧 깨지는 것은 곱에 관한 조건 (ii)뿐이다.
:::

:::solution
**1.** $|\cdot|_{\mathrm b}$는 자명하지 않으므로 [[absolute-value-on-a-field]]의 (3)의 (ii)에 의해 $|a|_{\mathrm b} > 1$인 유리수 $a$가 있다. $|a^n|_{\mathrm b} = |a|_{\mathrm b}^{\,n}$은 유계가 아니므로([[geometric-sequence-limit]]의 (3)) $|a^n|_{\mathrm b} > 2$인 자연수 $n$이 있다. $b = a^n$으로 둔다. 두 절댓값은 자명하지 않고 동치가 아니므로 [[simultaneous-approximation-in-the-rationals]]의 (4)에 의해
$$
|x - 0|_{\mathrm a} < 1, \qquad |x - b|_{\mathrm b} < 1
$$
인 유리수 $x$가 있다. 그러면 $|x|_{\mathrm a} < 1$이고, 체 위의 절댓값의 (2)의 (i)에 의해 $|x|_{\mathrm b} \ge |b|_{\mathrm b} - |x - b|_{\mathrm b} > 2 - 1 = 1$이다.

**2.** 1의 $x$를 쓴다. $|x|_{\mathrm b} > 1$이므로 $x \ne 0$이다. $\alpha = |x|_{\mathrm a}$, $\beta = |x|_{\mathrm b}$로 두면 $0 < \alpha < 1 < \beta$이고, $|x^{-1}|_{\mathrm a} = \alpha^{-1} > 1 > \beta^{-1} = |x^{-1}|_{\mathrm b}$이다. 따라서
$$
\begin{aligned}
g(x)\,g(x^{-1}) &= \beta\,\alpha^{-1} > 1, \\
h(x)\,h(x^{-1}) &= \alpha\,\beta^{-1} < 1
\end{aligned}
$$
이다. 그런데 $g(x x^{-1}) = g(1) = 1$이고 $h(1) = 1$이므로 $g$와 $h$는 모두 절댓값의 조건 (ii)를 만족하지 않는다.

**3.** $x = \dfrac{2}{3}$이면 $|x|_2 = \dfrac{1}{2} < 1$이고 $|x|_3 = 3 > 1$이다.

$g(x) \ge 0$이고, $g(x) = 0$이면 $|x|_2 \le 0$이므로 $x = 0$이며, $g(0) = 0$이다. 따라서 조건 (i)이 성립한다. 또
$$
\begin{aligned}
|x + y|_2 &\le |x|_2 + |y|_2 \le g(x) + g(y), \\
|x + y|_3 &\le |x|_3 + |y|_3 \le g(x) + g(y)
\end{aligned}
$$
이므로 두 값의 최대인 $g(x + y)$도 $g(x) + g(y)$ 이하이고, 조건 (iii)이 성립한다.
:::

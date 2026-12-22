---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[이계도함수로 볼록 가려내기]
1. $f(x) = x^4 - 6x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$는 볼록도 오목도 아니지만, $[-1, 1]$로 제한하면 오목이고 $\{x \in \mathbb{R} : x \ge 1\}$로 제한하면 볼록임을 보여라.
2. $g(x) = \sqrt{1 + x^2}$으로 정한 $g : \mathbb{R} \to \mathbb{R}$는 순볼록임을 보여라.
3. 모든 실수 $x$에서 $1 + x \le \sqrt{2}\,\sqrt{1 + x^2}$이고, 등호는 $x = 1$일 때만 성립함을 2를 써서 보여라.
:::

:::solution
"도함수 (n)"은 [[convexity-by-derivatives|도함수로 보는 볼록]]의 번호이다.

**1.** $f$는 [[higher-derivative|고계 도함수]]의 (8)에 의해 무한 번 미분가능하고
$$
\begin{aligned}
f''(x) &= 12x^2 - 12 \\
&= 12(x - 1)(x + 1)
\end{aligned}
$$
이다. $f''(0) = -12 < 0$이고 $f''(2) = 36 > 0$이므로 도함수 (4)에 의해 $f$는 볼록도 오목도 아니다. 고계 도함수의 (5)에 의해 구간으로 제한한 함수의 이계도함수는 $f''$의 제한이다. $-1 \le x \le 1$이면 $f''(x) \le 0$이므로 $[-1, 1]$로 제한한 함수는 오목이고, $x \ge 1$이면 $f''(x) \ge 0$이므로 $\{x : x \ge 1\}$로 제한한 함수는 볼록이다.

**2.** $w(x) = 1 + x^2$으로 두면 $w(x) \ge 1$이고, [[real-power|양수의 실수 거듭제곱]]의 (3)에 의해 $g(x) = w(x)^{1/2}$이다. 같은 항목의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $g$는 미분가능하고
$$
\begin{aligned}
g'(x) &= \tfrac{1}{2}w(x)^{-1/2} \cdot 2x \\
&= x\,w(x)^{-1/2}
\end{aligned}
$$
이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)과 같은 두 항목을 다시 쓰면 $g'$도 미분가능하고
$$
\begin{aligned}
g''(x) &= w(x)^{-1/2} \\
&\quad + x \cdot \bigl(-\tfrac{1}{2}\bigr)w(x)^{-3/2} \cdot 2x \\
&= w(x)^{-3/2}\bigl(w(x) - x^2\bigr) \\
&= w(x)^{-3/2}
\end{aligned}
$$
이다. 이것은 모든 $x$에서 양수이므로(양수의 실수 거듭제곱의 (4)의 (i)) 도함수 (4)에 의해 $g$는 순볼록이다.

**3.** $g(1) = \sqrt{2}$이고 $g'(1) = 2^{-1/2} = (\sqrt{2})^{-1}$이다. 도함수 (1)에 의해 $x \ne 1$이면
$$
\sqrt{2} + (\sqrt{2})^{-1}(x - 1) < \sqrt{1 + x^2}
$$
이다. 양변에 $\sqrt{2}$를 곱하면 $2 + (x - 1) = 1 + x < \sqrt{2}\,\sqrt{1 + x^2}$이다. $x = 1$이면 양변이 모두 $2$이다.
:::

:::exercise[계수가 바뀌는 이차함수]
실수 $c$에 대하여 $q : \mathbb{R}^2 \to \mathbb{R}$를
$$
\begin{aligned}
q(x) &= x_1^2 + 2cx_1x_2 + 4x_2^2 \\
&\quad - 2x_1 - 4x_2
\end{aligned}
$$
로 정하자.

1. $q$가 볼록인 $c$와 순볼록인 $c$를 모두 구하라.
2. $-2 < c < 2$일 때 $q$가 최솟값을 갖는 점과 최솟값을 구하라.
3. $c = 2$일 때와 $c = -2$일 때 $q$가 최솟값을 갖는 점을 모두 구하라.
:::

:::solution
$A = \begin{pmatrix} 1 & c \\ c & 4 \end{pmatrix}$, $b = (-2, -4)$로 두면 $A$는 대칭행렬이고, [[quadratic-form|쌍선형 형식과 이차형식]]의 (6)에 의해 $q(x) = q_A(x) + \langle b, x \rangle$이다.

**1.** 제곱으로 묶으면
$$
\begin{aligned}
q_A(x) &= (x_1 + cx_2)^2 \\
&\quad + (4 - c^2)x_2^2
\end{aligned}
$$
이다.

- $c^2 < 4$이면 $q_A(x) \ge 0$이고, $q_A(x) = 0$이면 $x_2 = 0$이고 $x_1 + cx_2 = 0$이므로 $x = 0_{\mathbb{R}^2}$이다. 곧 $A$는 양의 정부호이다.
- $c^2 = 4$이면 $q_A(x) \ge 0$이고 $q_A(-c, 1) = 0$이므로 $A$는 양의 준정부호이지만 양의 정부호가 아니다.
- $c^2 > 4$이면 $q_A(-c, 1) = 4 - c^2 < 0$이므로 $A$는 양의 준정부호가 아니다.

[[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (4)에 의해 $q$가 볼록인 것은 정확히 $-2 \le c \le 2$일 때이고, 순볼록인 것은 정확히 $-2 < c < 2$일 때이다.

**2.** [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (4)의 (ii)에 의해 최솟값을 갖는 점은 $2Ap + b = 0_{\mathbb{R}^2}$인 $p$, 곧
$$
\begin{aligned}
p_1 + cp_2 &= 1, \\
cp_1 + 4p_2 &= 2
\end{aligned}
$$
인 $p$ 하나이다. 첫째 식에 $c$를 곱해 둘째 식에서 빼면 $(4 - c^2)p_2 = 2 - c$이고, $4 - c^2 = (2 - c)(2 + c) \ne 0$이므로
$$
\begin{aligned}
p_2 &= \frac{1}{2 + c}, \\
p_1 &= 1 - \frac{c}{2 + c} = \frac{2}{2 + c}
\end{aligned}
$$
이다. $2Ap = -b$이므로 $q_A(p) = \langle Ap, p \rangle = -\tfrac{1}{2}\langle b, p \rangle$이고, 최솟값은
$$
\begin{aligned}
q(p) &= \tfrac{1}{2}\langle b, p \rangle = -p_1 - 2p_2 \\
&= -\frac{4}{2 + c}
\end{aligned}
$$
이다.

**3.** 두 경우 모두 $A$는 양의 준정부호이므로 같은 (ii)에 의해 최솟값을 갖는 점은 2의 두 식을 만족하는 $p$ 전체이다.

$c = 2$이면 두 식은 $p_1 + 2p_2 = 1$과 $2p_1 + 4p_2 = 2$이고 둘째는 첫째의 두 배이다. 따라서 최솟값을 갖는 점 전체는 직선 $\{p : p_1 + 2p_2 = 1\}$이다. 실제로 $q(x) = (x_1 + 2x_2 - 1)^2 - 1$이고 최솟값은 $-1$이다.

$c = -2$이면 두 식은 $p_1 - 2p_2 = 1$과 $-2p_1 + 4p_2 = 2$이다. 첫째에서 $-2p_1 + 4p_2 = -2$이므로 함께 성립할 수 없다. 곧 $q$는 볼록이지만 최솟값을 갖는 점이 없다.
:::

:::exercise[0 에서 0 이하인 볼록함수]
$I = \{x \in \mathbb{R} : x \ge 0\}$이고 $f : I \to \mathbb{R}$는 볼록이며 $f(0) \le 0$이라 하자.

1. $x \in I$이고 $0 \le t \le 1$이면 $f(tx) \le tf(x)$임을 보여라.
2. 모든 $x, y \in I$에서 $f(x) + f(y) \le f(x + y)$임을 보여라.
3. $x, y \ge 0$이면 $\exp(x) + \exp(y) \le 1 + \exp(x + y)$임을 보여라.
4. $f(0) \le 0$이라는 가정을 빼면 2가 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $tx = (1 - t) \cdot 0 + tx$이므로 [[convex-function|볼록함수]]의 정의에 의해
$$
\begin{aligned}
f(tx) &\le (1 - t)f(0) + tf(x) \\
&\le tf(x)
\end{aligned}
$$
이다. 둘째 부등식은 $1 - t \ge 0$이고 $f(0) \le 0$이기 때문이다.

**2.** $s = x + y$로 두자. $s = 0$이면 $x = y = 0$이고, $f(0) \le 0$이므로 $f(0) + f(0) \le f(0)$이다. $s > 0$이면 $x = (xs^{-1})s$이고 $0 \le xs^{-1} \le 1$이므로 1에 의해 $f(x) \le xs^{-1}f(s)$이다. 같은 방식으로 $f(y) \le ys^{-1}f(s)$이다. 두 식을 더하면
$$
\begin{aligned}
f(x) + f(y) &\le (x + y)s^{-1}f(s) \\
&= f(x + y)
\end{aligned}
$$
이다.

**3.** $x \in I$에서 $f(x) = \exp(x) - 1$로 둔다. $\exp$는 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (i)에 의해 볼록이고, 상수함수는 볼록함수의 (5)의 (i)에 의해 볼록이므로, 볼록함수의 (2)의 (i), (v)에 의해 $f$는 볼록이다. $f(0) = 0$이므로 2에 의해 $\exp(x) - 1 + \exp(y) - 1 \le \exp(x + y) - 1$이고, 양변에 $2$를 더하면 된다.

**4.** 값이 $1$인 상수함수 $f$는 볼록이지만 $f(x) + f(y) = 2 > 1 = f(x + y)$이다.
:::

:::exercise[산술–기하 평균으로 찾는 최댓값과 최솟값]
$x$, $y$는 양수이다.

1. $x + y + \dfrac{8}{xy}$의 최솟값과, 최솟값을 갖는 $x$, $y$를 모두 구하라.
2. $x + y = 5$일 때 $x^2y^3$의 최댓값과, 최댓값을 갖는 $x$, $y$를 모두 구하라.
:::

:::solution
"평균 (2)"는 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (2)이다.

**1.** 세 양수 $x$, $y$, $8(xy)^{-1}$의 곱은 $8$이므로, 그 합을 $s$로 쓰면 평균 (2)에 의해 $8 \le \bigl(\tfrac{s}{3}\bigr)^3$이다. $2^3 = 8$이고 $\tfrac{s}{3} > 0$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $2 \le \tfrac{s}{3}$, 곧 $s \ge 6$이다.

$s = 6$이면 평균 (2)에서 등호가 성립하므로 세 수가 모두 같고, 합이 $6$이므로 $x = y = 2$이다. 거꾸로 $x = y = 2$이면 $s = 2 + 2 + 2 = 6$이다. 최솟값은 $6$이고 $x = y = 2$에서만 갖는다.

**2.** 다섯 양수 $\tfrac{x}{2}$, $\tfrac{x}{2}$, $\tfrac{y}{3}$, $\tfrac{y}{3}$, $\tfrac{y}{3}$의 합은 $x + y = 5$이므로 평균 (2)에 의해
$$
\begin{aligned}
\Bigl(\frac{x}{2}\Bigr)^2\Bigl(\frac{y}{3}\Bigr)^3 &\le \Bigl(\frac{5}{5}\Bigr)^5 = 1
\end{aligned}
$$
이고, 양변에 $2^2 \cdot 3^3 = 108$을 곱하면 $x^2y^3 \le 108$이다. 등호가 성립하는 것은 정확히 $\tfrac{x}{2} = \tfrac{y}{3}$일 때이고, $x + y = 5$와 함께 풀면 $x = 2$, $y = 3$이다. 최댓값은 $4 \cdot 27 = 108$이고 $x = 2$, $y = 3$에서만 갖는다.

$x$와 $y$를 그대로 다섯 번 늘어놓지 않고 $\tfrac{x}{2}$를 두 번, $\tfrac{y}{3}$을 세 번 쓴 것은 합이 $x + y$로 정해지게 하기 위해서이다.
:::

:::exercise[두 볼록 계수의 비의 로그]
$k$는 자연수이고 $p_1, \dots, p_k$와 $q_1, \dots, q_k$는 양수이며 $p_1 + \cdots + p_k = 1$, $q_1 + \cdots + q_k = 1$이라 하자.

1. 다음 부등식을 보여라.
   $$
   \begin{aligned}
   &p_1\ln(q_1p_1^{-1}) + \cdots \\
   &\quad + p_k\ln(q_kp_k^{-1}) \le 0
   \end{aligned}
   $$
2. 1에서 등호가 성립하는 것은 정확히 모든 $i$에서 $p_i = q_i$일 때임을 보여라.
3. $-(p_1\ln p_1 + \cdots + p_k\ln p_k) \le \ln k$이고, 등호가 성립하는 것은 정확히 모든 $i$에서 $p_i = k^{-1}$일 때임을 보여라.
:::

:::solution
$x_i = q_ip_i^{-1}$으로 두면 $x_i \in \mathbb{R}_{>0}$이고
$$
\begin{aligned}
&p_1x_1 + \cdots + p_kx_k \\
&\quad = q_1 + \cdots + q_k = 1
\end{aligned}
$$
이다. "옌센 (n)"은 [[jensen-inequality|옌센 부등식]]의 번호이다.

**1.** $\ln$은 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (ii)에 의해 순오목이므로 오목이다. 계수 $p_i$와 점 $x_i$에 옌센 (2)를 쓰면
$$
\begin{aligned}
&p_1\ln x_1 + \cdots + p_k\ln x_k \\
&\quad \le \ln(p_1x_1 + \cdots + p_kx_k) \\
&\quad = \ln 1 = 0
\end{aligned}
$$
이다([[natural-logarithm|자연로그]]의 (1)).

**2.** $-\ln$은 순볼록이고 모든 $p_i$가 양수이므로 옌센 (3)에 의해 등호가 성립하는 것은 정확히 $x_1, \dots, x_k$가 모두 같을 때이다. 이때 공통인 값을 $\lambda$라 하면 $1 = p_1\lambda + \cdots + p_k\lambda = \lambda$이므로 모든 $i$에서 $x_i = 1$, 곧 $p_i = q_i$이다. 거꾸로 모든 $i$에서 $p_i = q_i$이면 $x_i$는 모두 $1$로 같다.

**3.** 모든 $i$에서 $q_i = k^{-1}$로 두면 $q_1 + \cdots + q_k = 1$이고, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln(q_ip_i^{-1}) = -\ln k - \ln p_i$이다. $p_i$의 합이 $1$이므로 1의 부등식은
$$
\begin{aligned}
-\ln k - (&p_1\ln p_1 + \cdots \\
&+ p_k\ln p_k) \le 0
\end{aligned}
$$
이고, 옮겨 쓰면 구하는 부등식이다. 등호 조건은 2에서 나온다. $k = 1$이면 $p_1 = 1$이고 양변이 모두 $0$이다.
:::

:::exercise[볼록함수의 곱]
$I$는 구간이고 $f, g : I \to \mathbb{R}$는 볼록이며, 모든 $x \in I$에서 $f(x) \ge 0$, $g(x) \ge 0$이고, $f$와 $g$는 단조증가라 하자.

1. $x$에서의 값이 $f(x)g(x)$인 함수 $fg$는 볼록임을 보여라.
2. 단조증가라는 가정을 빼면 성립하지 않을 수 있음을 $[0, 1]$ 위의 두 함수 $x^2$과 $(x - 1)^2$으로 보여라.
3. 값이 $0$ 이상이라는 가정을 빼면 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $x, y \in I$이고 $0 \le t \le 1$이라 하고 $z = (1 - t)x + ty$로 두자. $f$와 $g$는 볼록이므로
$$
\begin{aligned}
0 \le f(z) &\le (1 - t)f(x) + tf(y), \\
0 \le g(z) &\le (1 - t)g(x) + tg(y)
\end{aligned}
$$
이다. 모두 $0$ 이상이므로 두 부등식을 곱할 수 있고([[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)), 오른쪽의 곱을 펼쳐 정리하면
$$
\begin{aligned}
f(z)g(z) &\le (1 - t)f(x)g(x) \\
&\quad + tf(y)g(y) \\
&\quad - t(1 - t)\,\Delta
\end{aligned}
$$
이다. 여기서 $\Delta = \bigl(f(y) - f(x)\bigr)\bigl(g(y) - g(x)\bigr)$이다. 실제로 $(1 - t)^2 = (1 - t) - t(1 - t)$이고 $t^2 = t - t(1 - t)$이므로, $t(1 - t)$가 붙은 항을 모으면 $f(x)g(y) + f(y)g(x) - f(x)g(x) - f(y)g(y) = -\Delta$이다.

$f$와 $g$는 단조증가이므로 $x \le y$이면 $\Delta$의 두 인수가 모두 $0$ 이상이고, $y \le x$이면 모두 $0$ 이하이다. 어느 경우나 $\Delta \ge 0$이고 $t(1 - t) \ge 0$이므로 $f(z)g(z) \le (1 - t)f(x)g(x) + tf(y)g(y)$이다.

**2.** $x$에서의 값이 $x^2$인 함수는 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iv)에 의해 볼록이고, [[convex-function|볼록함수]]의 (2)의 (iii)에 의해 값이 $(x - 1)^2$인 함수도 볼록이다. 같은 (2)의 (v)에 의해 $[0, 1]$로 제한해도 볼록이고, 둘 다 값이 $0$ 이상이다. 곱 $h(x) = x^2(x - 1)^2$은 $h(0) = h(1) = 0$이고 $h\bigl(\tfrac{1}{2}\bigr) = \tfrac{1}{16} > 0 = \tfrac{1}{2}h(0) + \tfrac{1}{2}h(1)$이므로 볼록이 아니다. 성립하지 않는 가정은 $(x - 1)^2$이 $[0, 1]$에서 단조증가라는 것이다.

**3.** $[0, 1]$에서 $f(x) = -1$, $g(x) = x^2$으로 두면 둘 다 볼록이고 단조증가이다. 곱 $-x^2$은 $\tfrac{1}{2}$에서 $-\tfrac{1}{4}$이고, 이것은 $\tfrac{1}{2} \cdot 0 + \tfrac{1}{2} \cdot (-1) = -\tfrac{1}{2}$보다 크므로 볼록이 아니다.
:::

:::exercise[극점에서의 값으로 볼록함수 누르기]
$n$은 자연수이고 $K \subseteq \mathbb{R}^n$은 볼록집합이며 $f : K \to \mathbb{R}$는 볼록이다. $f$가 연속이라고는 가정하지 않는다.

1. $K$가 콤팩트이고 $\beta$가 실수이며 모든 $x \in \operatorname{ext} K$에서 $f(x) \le \beta$이면, 모든 $x \in K$에서 $f(x) \le \beta$임을 보여라.
2. $K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$에서 $\bigl\lVert x - \bigl(\tfrac{1}{3}, \tfrac{1}{4}\bigr) \bigr\rVert^2$의 최댓값을 구하라.
3. $K$가 콤팩트라는 가정을 빼면 1이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $x \in K$라 하자. [[krein-milman-theorem-in-rn|ℝⁿ 의 크레인–밀만 정리]]의 (2)에 의해 $x \in \operatorname{conv} A$인 공집합이 아닌 유한집합 $A \subseteq \operatorname{ext} K$가 있다. [[jensen-inequality|옌센 부등식]]의 (5)에 의해 $f(x) \le \max f(A)$이고, $A \subseteq \operatorname{ext} K$이므로 $\max f(A) \le \beta$이다.

**2.** $v_0 = \bigl(-\tfrac{1}{3}, -\tfrac{1}{4}\bigr)$로 두면 주어진 함수는 $\lVert x + v_0 \rVert^2$이다. [[convex-function|볼록함수]]의 (5)의 (iii)과 (2)의 (iii), (v)에 의해 이것은 $K$ 위의 볼록함수이다. [[extreme-point-examples|극점의 예]]의 (1)에 의해 $K$는 콤팩트이고 극점은 네 꼭짓점이다. 꼭짓점에서의 값은
$$
\begin{aligned}
(0, 0) &: \tfrac{1}{9} + \tfrac{1}{16} = \tfrac{25}{144}, \\
(1, 0) &: \tfrac{4}{9} + \tfrac{1}{16} = \tfrac{73}{144}, \\
(0, 1) &: \tfrac{1}{9} + \tfrac{9}{16} = \tfrac{97}{144}, \\
(1, 1) &: \tfrac{4}{9} + \tfrac{9}{16} = \tfrac{145}{144}
\end{aligned}
$$
이다. 1을 $\beta = \tfrac{145}{144}$에 쓰면 $K$ 전체에서 값이 $\tfrac{145}{144}$ 이하이고, $(1, 1) \in K$에서 이 값이 되므로 최댓값은 $\tfrac{145}{144}$이다.

**3.** $\mathbb{R}^1$에서 $K = \{se_1 : 0 \le s < 1\}$이고 $f(se_1) = s$라 하자. $f$는 아핀 함수의 제한이므로 볼록함수의 (5)의 (i)에 의해 볼록이다. $\{s \in \mathbb{R} : 0 \le s < 1\}$은 최솟값 $0$을 갖고 최댓값을 갖지 않으므로, [[extreme-point|볼록집합의 극점]]의 (6)과, $s$를 $se_1$로 보내는 단사인 선형사상에 쓴 (8)에 의해 $\operatorname{ext} K = \{0_{\mathbb{R}^1}\}$이다. $f(0_{\mathbb{R}^1}) = 0$이므로 $\beta = 0$으로 1의 가정이 성립하지만 $f\bigl(\tfrac{1}{2}e_1\bigr) = \tfrac{1}{2} > 0$이다.
:::

:::exercise[지수에 따라 커지는 평균]
$(\Omega, m)$은 이산 확률공간이고, $X$는 모든 $\omega \in \Omega$에서 $X(\omega) > 0$인 확률변수이다. $r$, $s$는 $0 < r < s$인 실수이고 $\mathbb{E}(X^s) < \infty$라 하자. $X^r$은 $\omega$에서의 값이 $X(\omega)^r$인 확률변수이다.

1. $X^r$의 기댓값이 있음을 보여라.
2. $\mathbb{E}(X^r)^{1/r} \le \mathbb{E}(X^s)^{1/s}$임을 보여라.
3. 2에서 등호가 성립하는 것은 정확히 $P(X = c) = 1$인 실수 $c > 0$이 있을 때임을 보여라.
4. $X$의 값이 $1$과 $4$이고 $P(X = 1) = P(X = 4) = \tfrac{1}{2}$일 때, $r = \tfrac{1}{2}$, $s = 1$에서 2의 양변을 구하라.
:::

:::solution
"거듭제곱 (n)"은 [[real-power|양수의 실수 거듭제곱]]의 번호, "기댓값의 옌센 (n)"은 [[jensen-inequality-for-expectation|기댓값의 옌센 부등식]]의 번호이다.

**1.** $y > 0$이면 $y^r \le 1 + y^s$이다. $y \le 1$이면 거듭제곱 (6)의 (ii)에 의해 $y^r \le 1^r = 1$이고, $y > 1$이면 거듭제곱 (6)의 (i)에 의해 $y^r < y^s$이며, $y^s > 0$이기 때문이다. 따라서 모든 $\omega$에서 $0 < X(\omega)^r \le 1 + X(\omega)^s$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $1 + X^s$의 기댓값이 있으므로 그 (4)에 의해 $X^r$의 기댓값이 있다.

**2.** $Y = X^r$, $\mu = \mathbb{E}(Y)$로 둔다. $\varphi(y) = y^{s/r}$로 정한 $\varphi : \mathbb{R}_{>0} \to \mathbb{R}$는 $\tfrac{s}{r} > 1$이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii)에 의해 순볼록이고, 거듭제곱 (4)의 (iii)에 의해 $\varphi(Y) = X^s$이다. $Y$의 값은 모두 구간 $\mathbb{R}_{>0}$에 들고 $Y$와 $\varphi(Y)$의 기댓값이 있으므로, 기댓값의 옌센 (1)에 의해 $\mu > 0$이고 (3)에 의해
$$
\mu^{s/r} \le \mathbb{E}(X^s)
$$
이다. $\tfrac{1}{s} > 0$이므로 거듭제곱 (6)의 (ii)에 의해 양변을 $\tfrac{1}{s}$제곱해도 부등호가 유지되고, 거듭제곱 (4)의 (iii)에 의해 왼쪽은 $\mu^{1/r}$이 된다. 이것이 구하는 부등식이다.

**3.** $y$에서의 값이 $y^{1/s}$인 함수는 순증가이므로 2의 등호는 정확히 $\mu^{s/r} = \mathbb{E}(X^s)$일 때 성립한다. $\varphi$는 순볼록이므로 기댓값의 옌센 (4)에 의해 이것은 정확히 $P(X^r = \mu) = 1$일 때이다. $c = \mu^{1/r}$로 두면 거듭제곱 (4)의 (iii)에 의해 $X(\omega)^r = \mu$인 것은 정확히 $X(\omega) = c$일 때이므로 $P(X = c) = 1$이다.

거꾸로 $P(X = c) = 1$인 $c > 0$이 있으면, $\{X = c\}$는 $\{X^r = c^r\}$과 같은 사건이므로 $P(X^r = c^r) = 1$이다. [[expectation|기댓값]]의 (5)와 (4)에 의해 $\mu = c^r$이고, $P(X^r = \mu) = 1$이므로 등호가 성립한다.

**4.** $\mathbb{E}(X^{1/2}) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot 2 = \tfrac{3}{2}$이므로 왼쪽은 $\bigl(\tfrac{3}{2}\bigr)^2 = \tfrac{9}{4}$이고, 오른쪽은 $\mathbb{E}(X) = \tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot 4 = \tfrac{5}{2}$이다. $X$는 확률 $1$로 한 값을 갖지 않으므로 3이 말하는 대로 $\tfrac{9}{4} < \tfrac{5}{2}$이다.
:::

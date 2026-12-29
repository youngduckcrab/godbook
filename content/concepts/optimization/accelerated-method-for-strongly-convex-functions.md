---
title: 강볼록함수의 가속
title_en: Acceleration for Strongly Convex Functions
aliases: [강볼록함수의 가속, 강볼록함수의 가속 경사하강법, accelerated gradient descent for strongly convex functions, constant momentum method]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: 강볼록이고 그래디언트가 립시츠인 함수에서는 앞의 옮김을 늘 같은 비율로 더하는 가속으로 값의 차가 한 걸음에 1 − √(μ/L) 배씩 줄어드는 상계를 얻는다. L/μ 가 크면 필요한 걸음의 수가 경사하강법의 어림보다 훨씬 적고, L/μ 가 작으면 꼭 그렇지는 않다.
requires: [standard-inner-product, norm-in-inner-product-space, first-order-optimality-and-normal-cone, strongly-convex-function, functions-with-lipschitz-gradient, gradient-descent-for-strongly-convex-functions, recursion-theorem, convex-function, natural-logarithm, laws-of-logarithm, exponential-function]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.7.1 The smooth and strongly convex case, Theorem 3.18 과 증명, (3.17)–(3.22) pp.290–293"
    checked: original
    note: "방법은 출처와 같고, 출처는 그래디언트를 재는 점을 x, 이 항목이 x 로 쓰는 점을 y 로 적어 이름이 반대이다. 출처의 상계는 exp 꼴이고, 그 증명에서 (1)의 (ii)의 (1 − s)^k 꼴이 나온다. 출처는 함수를 아래에서 어림하는 이차함수의 열을 귀납적으로 만들어 증명한다. 이 항목은 그 이차함수의 꼭짓점인 v_k 만 남기고, 값의 차와 v_k 까지의 거리를 더한 양이 한 걸음에 (1 − s) 배 이하가 된다는 (1)의 (i)로 고쳐 적었다."
  - ref: chewi-lectures-on-optimization
    loc: "5.2 General case: continuous time, Theorem 5.9 pp.34–35; 5 의 연습문제 Exercise 5.3 p.39"
    checked: original
    note: "연속 시간에서 같은 방법을 다룬다. Exercise 5.3 의 힌트가 쓰는 양은 (1)의 E_k 와 같은 꼴로, 값의 차에 거리의 제곱의 μ/2 배를 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 것이다. $\mu$와 $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하고 $\mu$-강볼록이며 그래디언트가 $L$-립시츠이다. [[gradient-descent-for-strongly-convex-functions|강볼록함수의 경사하강법]]에 의해 $\mu \le L$이고 $f$의 최소점 $x_*$가 정확히 하나 있다. $s = \sqrt{\mu/L}$로 두면 $0 < s \le 1$이다.

**비율이 정해진 가속 경사하강법.** $x_0 \in \mathbb{R}^n$이라 하자. $y_0 = x_0$으로 두고, $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
x_{k+1} &= y_k - \tfrac{1}{L}\operatorname{grad} f(y_k), \\
y_{k+1} &= x_{k+1} + \tfrac{1 - s}{1 + s}(x_{k+1} - x_k)
\end{aligned}
$$
로 둔다. [[recursion-theorem|재귀 정리]]에 의해 이 점들은 정확히 한 가지로 정해진다. 또
$$
v_k = y_k + \tfrac{1}{s}(y_k - x_k)
$$
로 쓴다. $v_0 = x_0$이다.

다음이 성립한다. $k$는 $0$ 이상인 정수이다.

1. (값의 속도)
   - (i) (한 걸음)
     $$
     \begin{aligned}
     E_k &= f(x_k) - f(x_*) \\
     &\quad + \tfrac{\mu}{2}\lVert v_k - x_* \rVert^2
     \end{aligned}
     $$
     이라 하면 $E_{k+1} \le (1 - s)E_k$이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &f(x_k) - f(x_*) \\
     &\quad \le (1 - s)^k \\
     &\qquad \cdot \Bigl(f(x_0) - f(x_*) \\
     &\qquad\quad + \tfrac{\mu}{2}\lVert x_0 - x_* \rVert^2\Bigr) \\
     &\quad \le \tfrac{\mu + L}{2}(1 - s)^k \\
     &\qquad \cdot \lVert x_0 - x_* \rVert^2
     \end{aligned}
     $$
   $\mu = L$이면 $s = 1$이고 $x_1 = x_*$이다.
2. (점의 속도와 걸음의 수) 다음이 성립한다.
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert^2 \\
   &\quad \le \bigl(1 + \tfrac{L}{\mu}\bigr)(1 - s)^k\lVert x_0 - x_* \rVert^2
   \end{aligned}
   $$
   따라서 $\varepsilon$이 양수이고
   $$
   k \ge \sqrt{\tfrac{L}{\mu}}\,\ln\frac{1 + L/\mu}{\varepsilon^2}
   $$
   이면 $\lVert x_k - x_* \rVert \le \varepsilon\lVert x_0 - x_* \rVert$이다.
3. (이차함수에서의 정확한 값) $\mu \le L$이고 $x_0 \in \mathbb{R}^n$일 때, $\mu$-강볼록이고 그래디언트가 $L$-립시츠인 $f(x) = \tfrac{\mu}{2}\lVert x \rVert^2$에서 모든 $k$에 대하여
   $$
   x_k = (1 + ks)(1 - s)^kx_0
   $$
   이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and the norm $\lVert \cdot \rVert$. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, $\mu$-strongly convex is as in the entry on strongly convex functions, and the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient. $\mu$ and $L$ are positive numbers and $f : \mathbb{R}^n \to \mathbb{R}$ is differentiable at every point, $\mu$-strongly convex, and has $L$-Lipschitz gradient. By the entry on gradient descent for strongly convex functions, $\mu \le L$ and $f$ has exactly one minimizer $x_*$. Put $s = \sqrt{\mu/L}$; then $0 < s \le 1$.

**Accelerated gradient descent with a fixed ratio.** Let $x_0 \in \mathbb{R}^n$. Put $y_0 = x_0$, and for all integers $k \ge 0$ put
$$
\begin{aligned}
x_{k+1} &= y_k - \tfrac{1}{L}\operatorname{grad} f(y_k), \\
y_{k+1} &= x_{k+1} + \tfrac{1 - s}{1 + s}(x_{k+1} - x_k).
\end{aligned}
$$
By the recursion theorem these points are determined in exactly one way. We also write
$$
v_k = y_k + \tfrac{1}{s}(y_k - x_k).
$$
We have $v_0 = x_0$.

The following hold. Here $k$ is an integer with $k \ge 0$.

1. (Rate for the values)
   - (i) (One step) If
     $$
     \begin{aligned}
     E_k &= f(x_k) - f(x_*) \\
     &\quad + \tfrac{\mu}{2}\lVert v_k - x_* \rVert^2,
     \end{aligned}
     $$
     then $E_{k+1} \le (1 - s)E_k$.
   - (ii) The following holds.
     $$
     \begin{aligned}
     &f(x_k) - f(x_*) \\
     &\quad \le (1 - s)^k \\
     &\qquad \cdot \Bigl(f(x_0) - f(x_*) \\
     &\qquad\quad + \tfrac{\mu}{2}\lVert x_0 - x_* \rVert^2\Bigr) \\
     &\quad \le \tfrac{\mu + L}{2}(1 - s)^k \\
     &\qquad \cdot \lVert x_0 - x_* \rVert^2
     \end{aligned}
     $$
   If $\mu = L$, then $s = 1$ and $x_1 = x_*$.
2. (Rate for the points and number of steps) The following holds.
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert^2 \\
   &\quad \le \bigl(1 + \tfrac{L}{\mu}\bigr)(1 - s)^k\lVert x_0 - x_* \rVert^2
   \end{aligned}
   $$
   Hence, if $\varepsilon$ is a positive number and
   $$
   k \ge \sqrt{\tfrac{L}{\mu}}\,\ln\frac{1 + L/\mu}{\varepsilon^2},
   $$
   then $\lVert x_k - x_* \rVert \le \varepsilon\lVert x_0 - x_* \rVert$.
3. (Exact values for a quadratic function) Let $\mu \le L$ and $x_0 \in \mathbb{R}^n$. For $f(x) = \tfrac{\mu}{2}\lVert x \rVert^2$, which is $\mu$-strongly convex with $L$-Lipschitz gradient, we have for all $k$
   $$
   x_k = (1 + ks)(1 - s)^kx_0.
   $$
:::

## 직관

[[nesterov-accelerated-gradient-method|네스테로프의 가속]]에서는 앞의 옮김을 더하는 비율이 $0$에서 시작해 $1$에 가까워졌습니다. 그릇이 어디서나 적어도 $\mu$만큼 휘어 있다는 것을 알면 비율을 처음부터 하나로 정해 둘 수 있습니다. 마찰이 있는 그릇에서 구슬을 굴리는 것과 같습니다. 마찰이 너무 약하면 구슬이 바닥을 여러 번 지나치고, 너무 세면 기어갑니다. $\tfrac{1 - s}{1 + s}$는 가장 완만한 방향에서 이 둘의 경계에 맞춘 마찰입니다. (3)의 식에서 부호가 바뀌지 않는 것이 그 모습입니다.

증명은 두 가지 양을 함께 봅니다. 하나는 지금 점의 높이이고, 하나는 미끄러지는 방향으로 더 멀리 내다본 점 $v_k$와 최소점 사이의 거리입니다. 높이만 보면 오르내릴 수 있지만, 두 양을 더한 $E_k$는 걸음마다 $1 - s$배 이하가 됩니다. 물리에서 위치에너지와 운동에너지를 따로 보면 늘기도 줄기도 하지만 합은 마찰로 줄기만 하는 것과 비슷합니다.

$L/\mu = 100$이면 걸음 $\tfrac{2}{\mu + L}$의 경사하강법은 한 걸음에 거리를 $\tfrac{99}{101}$배 이하로, 값의 상계를 그 제곱인 $0.960\cdots$배로 줄입니다. 여기서는 값의 상계가 한 걸음에 $1 - \tfrac{1}{10}$배로 줄어듭니다. $L/\mu$ 대신 그 제곱근이 들어갑니다. 이차함수에 쓰는 켤레기울기 방법의 상계에도 같은 제곱근이 나옵니다([[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]).

## 증명

:::idea
$v_{k+1}$은 $w = (1 - s)v_k + sy_k$에서 그래디언트 쪽으로 $\tfrac{1}{sL}$만큼 옮긴 점이다. $\tfrac{\mu}{2}\lVert v_{k+1} - x_* \rVert^2$을 펼치면 $\tfrac{1}{2L}\lVert \operatorname{grad} f(y_k) \rVert^2$이 나타나고, 이것은 $f(x_{k+1})$의 감소량과 꼭 지워진다. 남은 내적은 강볼록 부등식을 $x_*$에, 접평면 부등식을 $x_k$에 써서 누른다.
:::

:::hint
$\mu = s^2L$입니다. $s(w - x_*) = s(y_k - x_*) + (1 - s)(y_k - x_k)$임을 확인하고, $g = \operatorname{grad} f(y_k)$와의 내적을 둘로 나누어 봅니다.
:::

:::proof
**(1)의 준비.** $k$를 고정하고 $x = x_k$, $y = y_k$, $v = v_k$, $x^+ = x_{k+1}$, $g = \operatorname{grad} f(y)$, $w = (1 - s)v + sy$라 하자. $\mu = s^2L$이다. 먼저
$$
v_{k+1} = w - \tfrac{1}{sL}g
$$
이다. $y_{k+1} - x^+ = \tfrac{1 - s}{1 + s}(x^+ - x)$이고 $1 + \tfrac{1}{s} = \tfrac{1 + s}{s}$이므로
$$
\begin{aligned}
v_{k+1} &= x^+ + \bigl(1 + \tfrac{1}{s}\bigr)(y_{k+1} - x^+) \\
&= x^+ + \tfrac{1 - s}{s}(x^+ - x) \\
&= \tfrac{1}{s}x^+ - \tfrac{1 - s}{s}x \\
&= \tfrac{1}{s}y - \tfrac{1 - s}{s}x - \tfrac{1}{sL}g
\end{aligned}
$$
이다. 한편 $v - y = \tfrac{1}{s}(y - x)$이므로
$$
\begin{aligned}
w &= y + (1 - s)(v - y) \\
&= y + \tfrac{1 - s}{s}(y - x) \\
&= \tfrac{1}{s}y - \tfrac{1 - s}{s}x
\end{aligned}
$$
이다. 이 식에서
$$
\begin{aligned}
&s(w - x_*) \\
&\quad = s(y - x_*) + (1 - s)(y - x)
\end{aligned}
$$
도 나온다.

**(1)의 (i).** 노름의 (5)에 의해
$$
\begin{aligned}
&\tfrac{\mu}{2}\lVert v_{k+1} - x_* \rVert^2 \\
&\quad = \tfrac{\mu}{2}\lVert w - x_* \rVert^2 \\
&\qquad - \tfrac{\mu}{sL}\langle g, w - x_* \rangle + \tfrac{\mu}{2s^2L^2}\lVert g \rVert^2 \\
&\quad = \tfrac{\mu}{2}\lVert w - x_* \rVert^2 \\
&\qquad - s\langle g, w - x_* \rangle + \tfrac{1}{2L}\lVert g \rVert^2
\end{aligned}
$$
이다. [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (1)의 (ii)에 의해 $f(x^+) \le f(y) - \tfrac{1}{2L}\lVert g \rVert^2$이다. 두 식을 더하면
$$
\begin{aligned}
E_{k+1} &\le f(y) - f(x_*) \\
&\quad + \tfrac{\mu}{2}\lVert w - x_* \rVert^2 \\
&\quad - s\langle g, w - x_* \rangle
\end{aligned}
$$
이다. 오른쪽의 두 항을 차례로 누른다. $0 < s \le 1$이고 $w - x_* = (1 - s)(v - x_*) + s(y - x_*)$이므로 [[convex-function|볼록함수]]의 (5)의 (iii)에 의해
$$
\begin{aligned}
&\lVert w - x_* \rVert^2 \\
&\quad \le (1 - s)\lVert v - x_* \rVert^2 + s\lVert y - x_* \rVert^2
\end{aligned}
$$
이다. [[strongly-convex-function|강볼록 함수]]의 (2)의 (i)을 점 $y$에서 $x_*$와 $x$에 쓰면(뒤의 것에서는 $0$ 이상인 제곱항을 버린다)
$$
\begin{aligned}
&-\langle g, y - x_* \rangle \\
&\quad \le f(x_*) - f(y) - \tfrac{\mu}{2}\lVert y - x_* \rVert^2, \\
&-\langle g, y - x \rangle \le f(x) - f(y)
\end{aligned}
$$
이다. 앞의 것에 $s$, 뒤의 것에 $1 - s$를 곱해 더하면 둘 다 $0$ 이상이므로
$$
\begin{aligned}
&-s\langle g, w - x_* \rangle \\
&\quad \le s\bigl(f(x_*) - f(y)\bigr) \\
&\qquad - \tfrac{\mu s}{2}\lVert y - x_* \rVert^2 \\
&\qquad + (1 - s)\bigl(f(x) - f(y)\bigr)
\end{aligned}
$$
이다. 모두 넣으면 $\lVert y - x_* \rVert^2$의 항이 지워진다. $f(y)$의 계수는 $1 - s - (1 - s) = 0$이고 $f(x_*)$의 계수는 $-1 + s$이므로
$$
\begin{aligned}
E_{k+1} &\le (1 - s)\bigl(f(x) - f(x_*)\bigr) \\
&\quad + \tfrac{\mu}{2}(1 - s)\lVert v - x_* \rVert^2 \\
&= (1 - s)E_k
\end{aligned}
$$
이다.

**(1)의 (ii).** $1 - s \ge 0$이므로 귀납법으로 $E_k \le (1 - s)^kE_0$이고, $v_0 = x_0$이므로 $E_0 = f(x_0) - f(x_*) + \tfrac{\mu}{2}\lVert x_0 - x_* \rVert^2$이다. $f(x_k) - f(x_*) \le E_k$이므로 첫 부등식이 나온다. 그래디언트가 립시츠인 함수의 (4)에 의해 $f(x_0) - f(x_*) \le \tfrac{L}{2}\lVert x_0 - x_* \rVert^2$이므로 둘째 부등식이 나온다. $s = 1$이면 $k = 1$에서 $f(x_1) \le f(x_*)$이고, 최소점은 하나뿐이므로 $x_1 = x_*$이다.

**(2).** 강볼록 함수의 (4)의 (i)에 의해 $\tfrac{\mu}{2}\lVert x_k - x_* \rVert^2 \le f(x_k) - f(x_*)$이므로 (1)의 (ii)에서 첫 부등식을 얻는다. [[natural-logarithm|자연로그]]의 (6)의 $\ln r \le r - 1$에 $r = \exp(-s)$를 넣으면 $0 \le 1 - s \le \exp(-s)$이고, [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $(1 - s)^k \le \exp(-s)^k = \exp(-sk)$이다. $\tfrac{1}{s} = \sqrt{L/\mu}$이므로 가정은 $sk \ge \ln\tfrac{1 + L/\mu}{\varepsilon^2}$이라는 말이고, [[exponential-function|지수함수]]의 (1)과 (2)에 의해 $\bigl(1 + \tfrac{L}{\mu}\bigr)\exp(-sk) \le \varepsilon^2$이다.

**(3).** $\operatorname{grad} f(x) = \mu x$이고 $\mu/L = s^2$이므로 $x_{k+1} = (1 - s^2)y_k$이다. $c_k = (1 + ks)(1 - s)^k$이라 하자. $x_0 = c_0x_0$이고, $y_0 = x_0$이므로 $x_1 = (1 - s^2)x_0 = c_1x_0$이다. $k \ge 1$이고 $x_{k-1} = c_{k-1}x_0$, $x_k = c_kx_0$이면
$$
\begin{aligned}
x_{k+1} &= (1 - s^2)\Bigl(\tfrac{2}{1 + s}x_k - \tfrac{1 - s}{1 + s}x_{k-1}\Bigr) \\
&= 2(1 - s)x_k - (1 - s)^2x_{k-1} \\
&= (1 - s)^{k+1}\bigl(2(1 + ks) \\
&\qquad - (1 + (k - 1)s)\bigr)x_0 \\
&= c_{k+1}x_0
\end{aligned}
$$
이다. 귀납법으로 모든 $k$에서 성립한다.
:::

## 예시와 반례

:::example[가장 완만한 방향에서의 비교]
$L/\mu = 100$이면 $s = \tfrac{1}{10}$입니다. (3)의 함수에서 걸음 $1/L$의 경사하강법은 한 걸음에 $1 - \tfrac{\mu}{L} = 0.99$배이므로 $50$걸음 뒤에 처음 거리의 $0.99^{50} = 0.605\cdots$배에 있습니다. 가속한 방법은 $(1 + 5) \cdot 0.9^{50} = 0.0309\cdots$배에 있습니다.
:::

:::example[걸음 수의 어림을 견주기]
거리를 처음의 $\varepsilon = 10^{-3}$배 이하로 줄이는 데 충분한 걸음의 수를, (2)와 [[gradient-descent-for-strongly-convex-functions|강볼록함수의 경사하강법]]의 (4)(걸음 $\tfrac{2}{\mu + L}$)로 셉니다. $L/\mu = 100$이면 (2)는 $10\ln(101 \cdot 10^6) = 184.3\cdots$에서 $185$걸음, 경사하강법은 $349$걸음입니다. $L/\mu = 10^4$이면 $2303$걸음과 $34543$걸음입니다. 이 어림에서 $L/\mu$가 커질수록 차이가 벌어집니다.
:::

:::counterexample[L/μ 가 작으면 어림이 더 좋지는 않다]
$L/\mu = 4$이고 $\varepsilon = 10^{-3}$이면 (2)는 $2\ln(5 \cdot 10^6) = 30.8\cdots$에서 $31$걸음을 주고, 경사하강법의 어림은 $\tfrac{5}{2}\ln 1000 = 17.2\cdots$에서 $18$걸음을 줍니다. $\mu = L$이면 (1)에 의해 한 걸음에 끝나는데도 (2)의 어림은 $\ln(2 \cdot 10^6) = 14.5\cdots$에서 $15$걸음을 줍니다. (2)는 충분한 수이지 꼭 필요한 수가 아닙니다.
:::

:::counterexample[μ 를 실제보다 크게 잡았을 때]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{8}x^2$은 $\tfrac{1}{4}$-강볼록이고 그래디언트가 $1$-립시츠이지만 $1$-강볼록은 아닙니다. $L = 1$로 두고 $\mu$를 $1$로 잘못 잡으면 $s = 1$이고, 더하는 비율이 $0$이어서 $x_{k+1} = \tfrac{3}{4}x_k$입니다. (1)의 (ii)대로라면 $x_1$이 최소점이어야 하지만 $x_0 \ne 0$이면 $x_1 = \tfrac{3}{4}x_0 \ne 0$입니다. 강볼록이라는 가정은 방법에 넣는 바로 그 $\mu$로 성립해야 합니다.
:::

## 확인 질문

:::check[μ 와 L 이 같을 때]
$\mu = L$이면 이 방법은 어떤 방법이 됩니까?

---

$s = 1$이므로 $\tfrac{1 - s}{1 + s} = 0$이고 $y_{k+1} = x_{k+1}$입니다. 걸음 $1/L$의 경사하강법이고, 한 걸음에 최소점에 닿습니다.
:::

:::check[값은 매 걸음 줄어듭니까]
(1)의 (i)에서 $f(x_{k+1}) \le f(x_k)$를 얻을 수 있습니까?

---

얻을 수 없습니다. $\mu = 1$, $L = 4$, $n = 1$, $f(x) = \tfrac{3}{2}x^2$, $x_0 = 1$이면 $s = \tfrac{1}{2}$이고 더하는 비율은 $\tfrac{1}{3}$이며 $x_{k+1} = \tfrac{1}{4}y_k$입니다. $x_1 = \tfrac{1}{4}$, $y_1 = 0$, $x_2 = 0$, $y_2 = -\tfrac{1}{12}$, $x_3 = -\tfrac{1}{48}$이므로 최소점 $x_2$에서 떠나면서 값이 커집니다. 줄어드는 것은 $\tfrac{\mu}{2}\lVert v_k - x_* \rVert^2$까지 더한 $E_k$입니다.
:::

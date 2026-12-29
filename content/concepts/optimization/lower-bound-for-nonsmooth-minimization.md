---
title: 립시츠 볼록함수의 하한
title_en: A Lower Bound for Minimizing Lipschitz Convex Functions
aliases: [부분기울기법의 하한, 미분가능하지 않은 볼록 최적화의 하한, lower bound for nonsmooth convex minimization, oracle lower bound for Lipschitz convex functions]
kind: theorem
field: optimization
msc: ["90C25", "68Q25"]
level: undergrad
summary: "부분기울기만 보고 움직이는 방법은 립시츠 볼록함수에서 값의 차를 걸음 수의 제곱근에 반비례하는 양보다 빠른 차수로 줄일 수 없음을 보인다. 물을 때마다 새 좌표 하나만 알려 주는 함수를 만들어 증명한다. 따라서 사영 부분기울기법의 어림은 상수배를 빼면 더 좋아질 수 없다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, standard-basis, linear-combination-and-span, maximum-of-finite-set, open-ball, lipschitz-map, convex-function, strongly-convex-function, minimizers-of-closed-convex-functions, first-order-optimality-and-normal-cone, subgradient, subgradient-of-a-maximum, projected-subgradient-method, projection-onto-a-closed-convex-set, cauchy-schwarz-inequality, triangle-inequality-for-norm, lower-bound-for-smooth-convex-minimization]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.5 Lower bounds, (3.15) 와 Theorem 3.13 p.280, 증명 pp.280–281"
    checked: original
    note: "함수, 부분기울기를 돌려주는 규칙, 상수와 (3)의 하한이 Theorem 3.13 의 볼록함수에 대한 부분과 같다. 출처는 1 부터 번호를 붙인다. 출처는 최소점을 영벡터가 부분기울기라는 것으로 확인하고, 이 항목은 완전제곱으로 확인한다. (4)의 비교는 출처가 Theorem 3.2 뒤에 말로 적은 것(p.265)을 식으로 쓴 것이다."
  - ref: chewi-lectures-on-optimization
    loc: "6.4 Lower bounds, Theorem 6.21 과 증명 pp.52–53"
    checked: original
    note: "같은 꼴의 함수에 다른 상수를 쓰고, 하한을 상수를 적지 않은 꼴로 말한다. 증명 뒤에 이 하한이 사영 부분기울기법의 상계와 같은 차수라고 적으며, 이것은 (4)와 겹친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$과 $t$는 자연수이고 $t \le n$이며, $R$과 $G$는 양수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]], $C(0_{\mathbb{R}^n}, R)$는 [[open-ball|닫힌 공]], $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]]의 것이다. $\partial f(x)$는 [[subgradient|부분기울기]] 전체의 집합이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. 점의 번호와 섞이지 않게 $x \in \mathbb{R}^n$의 $i$번째 성분을 $x(i)$로 쓴다.

**어려운 함수.**
$$
\begin{gathered}
\gamma = \frac{G\sqrt{t}}{1 + \sqrt{t}}, \\
\alpha = \frac{G}{R(1 + \sqrt{t})}
\end{gathered}
$$
로 두고 $f : \mathbb{R}^n \to \mathbb{R}$를
$$
\begin{aligned}
f(x) &= \gamma\max\{x(1), \dots, x(t)\} \\
&\quad + \tfrac{\alpha}{2}\lVert x \rVert^2
\end{aligned}
$$
으로 정한다. $x \in \mathbb{R}^n$에 대하여 $x(1), \dots, x(t)$ 가운데 [[maximum-of-finite-set|가장 큰 값]]을 주는 번호 중 가장 작은 것을 $i(x)$라 하고
$$
z(x) = \alpha x + \gamma e_{i(x)}
$$
라 하자. 다음이 성립한다.

1. (함수의 성질) $f$는 볼록이고 $\alpha$-[[strongly-convex-function|강볼록]]이며, 모든 $x \in \mathbb{R}^n$에서 $z(x) \in \partial f(x)$이다. $x \in C(0_{\mathbb{R}^n}, R)$이면 $\lVert z(x) \rVert \le G$이고, $f$는 $C(0_{\mathbb{R}^n}, R)$에서 $G$-[[lipschitz-map|립시츠]]이다.
2. (최소점) $f$의 최소점은 $p = -\tfrac{\gamma}{\alpha t}(e_1 + \cdots + e_t)$ 하나이고, $\lVert p \rVert = R$이며
   $$
   f(p) = -\frac{GR}{2(1 + \sqrt{t})}
   $$
   이다.
3. (하한) $x_0 = 0_{\mathbb{R}^n}$이고 $x_1, \dots, x_{t-1} \in \mathbb{R}^n$이, $1 \le k \le t - 1$인 모든 $k$에서
   $$
   \begin{aligned}
   &x_k \in \operatorname{span}\bigl(z(x_0), \\
   &\qquad \dots, z(x_{k-1})\bigr)
   \end{aligned}
   $$
   를 만족한다고 하자. 그러면 $x_0, \dots, x_{t-1}$의 모든 [[linear-combination-and-span|일차결합]] $x$에서
   $$
   f(x) - f(p) \ge \frac{GR}{2(1 + \sqrt{t})}
   $$
   이다. 특히 모든 $x_k$와 그 평균에서 그렇다. $N$이 $0$ 이상인 정수이고 $n \ge N + 1$이면, $t = N + 1$로 두어 $N$걸음 뒤의 점 $x_N$에서 값의 차가 $\tfrac{GR}{2(1 + \sqrt{N + 1})}$ 이상인 함수를 얻는다.
4. (사영 부분기울기법과의 비교) $N$이 자연수이고 $n \ge N$이라 하고 $t = N$으로 만든 $f$를 생각하자. $K = C(0_{\mathbb{R}^n}, R)$ 위의 $f$의 [[projected-subgradient-method|사영 부분기울기법]]에서 $x_0 = 0_{\mathbb{R}^n}$, $z_k = z(x_k)$이고 모든 걸음이 $h_k = \tfrac{R}{G\sqrt{N}}$이면
   $$
   \begin{aligned}
   &\frac{GR}{2(1 + \sqrt{N})} \\
   &\quad \le \min_{0 \le k < N} f(x_k) - f(p) \\
   &\quad \le \frac{GR}{\sqrt{N}}
   \end{aligned}
   $$
   이다. 오른쪽 끝은 왼쪽 끝의 $4$배 이하이다.
:::

:::english
$n$ and $t$ are natural numbers with $t \le n$, and $R$ and $G$ are positive. $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $e_1, \dots, e_n$ is the standard basis, $C(0_{\mathbb{R}^n}, R)$ is the closed ball, and $\operatorname{span}$ is the span of a list of vectors. $\partial f(x)$ is the set of all subgradients, and minimizers are those of the entry on minimizers of closed convex functions. To avoid confusion with the numbering of points, we write $x(i)$ for the $i$-th coordinate of $x \in \mathbb{R}^n$.

**The hard function.** Put
$$
\begin{gathered}
\gamma = \frac{G\sqrt{t}}{1 + \sqrt{t}}, \\
\alpha = \frac{G}{R(1 + \sqrt{t})}
\end{gathered}
$$
and define $f : \mathbb{R}^n \to \mathbb{R}$ by
$$
\begin{aligned}
f(x) &= \gamma\max\{x(1), \dots, x(t)\} \\
&\quad + \tfrac{\alpha}{2}\lVert x \rVert^2.
\end{aligned}
$$
For $x \in \mathbb{R}^n$ let $i(x)$ be the smallest of the indices at which $x(1), \dots, x(t)$ attain their largest value, and let
$$
z(x) = \alpha x + \gamma e_{i(x)}.
$$
The following hold.

1. (Properties of the function) $f$ is convex and $\alpha$-strongly convex, and $z(x) \in \partial f(x)$ for all $x \in \mathbb{R}^n$. If $x \in C(0_{\mathbb{R}^n}, R)$, then $\lVert z(x) \rVert \le G$, and $f$ is $G$-Lipschitz on $C(0_{\mathbb{R}^n}, R)$.
2. (Minimizer) The only minimizer of $f$ is $p = -\tfrac{\gamma}{\alpha t}(e_1 + \cdots + e_t)$, and $\lVert p \rVert = R$ and
   $$
   f(p) = -\frac{GR}{2(1 + \sqrt{t})}.
   $$
3. (Lower bound) Let $x_0 = 0_{\mathbb{R}^n}$ and let $x_1, \dots, x_{t-1} \in \mathbb{R}^n$ satisfy, for all $k$ with $1 \le k \le t - 1$,
   $$
   \begin{aligned}
   &x_k \in \operatorname{span}\bigl(z(x_0), \\
   &\qquad \dots, z(x_{k-1})\bigr).
   \end{aligned}
   $$
   Then for every linear combination $x$ of $x_0, \dots, x_{t-1}$,
   $$
   f(x) - f(p) \ge \frac{GR}{2(1 + \sqrt{t})}.
   $$
   In particular this holds for every $x_k$ and for their average. If $N$ is a nonnegative integer and $n \ge N + 1$, then taking $t = N + 1$ we obtain a function for which the difference of values at the point $x_N$ after $N$ steps is at least $\tfrac{GR}{2(1 + \sqrt{N + 1})}$.
4. (Comparison with the projected subgradient method) Let $N$ be a natural number with $n \ge N$ and consider the $f$ constructed with $t = N$. If in the projected subgradient method for $f$ on $K = C(0_{\mathbb{R}^n}, R)$ we have $x_0 = 0_{\mathbb{R}^n}$, $z_k = z(x_k)$ and all step sizes are $h_k = \tfrac{R}{G\sqrt{N}}$, then
   $$
   \begin{aligned}
   &\frac{GR}{2(1 + \sqrt{N})} \\
   &\quad \le \min_{0 \le k < N} f(x_k) - f(p) \\
   &\quad \le \frac{GR}{\sqrt{N}}.
   \end{aligned}
   $$
   The right end is at most $4$ times the left end.
:::

## 직관

사영 부분기울기법은 $N$걸음 뒤에 $GR/\sqrt{N}$ 이하의 차를 보장했습니다. 더 영리하게 움직이면 이 어림을 크게 줄일 수 있습니까? 이 정리는 아니라고 답합니다.

스무고개를 떠올려 봅시다. 답하는 사람은 물을 때마다 가장 적은 정보만 내놓으려 합니다. 함수 $\max\{x(1), \dots, x(t)\}$가 그런 답을 줍니다. 원점에서 물으면 답은 첫째 좌표 하나입니다. 첫째 좌표를 낮추고 다시 물으면, 이제 가장 큰 좌표는 둘째이므로 둘째 좌표만 알려 줍니다. $k$번 물어서 알 수 있는 좌표는 처음 $k$개뿐입니다. 아직 듣지 못한 좌표가 하나라도 $0$으로 남아 있으면 최댓값은 $0$ 아래로 내려가지 않습니다.

그런데 최소점은 $t$개의 좌표를 똑같이 낮춘 곳에 있습니다. 거기까지 가려면 모든 좌표를 알아야 합니다. $\tfrac{\alpha}{2}\lVert x \rVert^2$은 좌표를 끝없이 낮추지 못하게 붙잡는 항이고, $\alpha$와 $\gamma$는 최소점이 반지름 $R$의 구 위에 놓이고 부분기울기의 길이가 $G$를 넘지 않도록 맞춘 수입니다.

그래디언트가 립시츠인 함수에 대한 [[lower-bound-for-smooth-convex-minimization|일차 방법의 하한]]도 물을 때마다 좌표를 하나씩만 알려 주는 함수로 증명했습니다. 거기서는 하한이 $1/N^2$에 비례했습니다. 꺾인 곳을 허락하면 훨씬 어려운 함수를 만들 수 있습니다.

이 정리를 읽을 때 주의할 것이 있습니다. 함수가 $t$에 따라 달라지므로, 함수 하나를 정해 두고 걸음을 끝없이 늘릴 때의 빠르기를 말하는 것이 아닙니다. 또 부분기울기의 일차결합으로만 움직이는 방법에 대한 정리입니다.

## 증명

:::idea
(2)는 가장 큰 좌표가 평균 이상이라는 것과 완전제곱으로 얻는다. (3)에서는 $k$번째 점의 $k + 1$번째부터의 좌표가 모두 $0$이라는 것을 귀납법으로 보인다. 그러면 $t$번째 좌표가 $0$으로 남아 함수의 값이 $0$ 이상이다.
:::

:::hint
$x$의 $k + 1$번째부터 $t$번째까지의 좌표가 모두 $0$이고 $k < t$이면 $i(x) \le k + 1$입니다. 처음 $k$개 가운데 $0$ 이상인 것이 있는 경우와 없는 경우로 나누어 확인해 봅시다.
:::

:::proof
$M(x) = \max\{x(1), \dots, x(t)\}$로 쓴다. $\alpha$, $\gamma$는 양수이고 $\alpha R + \gamma = \tfrac{G + G\sqrt{t}}{1 + \sqrt{t}} = G$이다.

**(1).** $M$은 선형함수 $t$개의 최댓값이므로 [[convex-function|볼록함수]]이고 $\gamma M$도 그렇다. [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (iv)와 강볼록 함수의 (6)의 (i)에 의해 $\tfrac{\alpha}{2}\lVert x \rVert^2$은 그래디언트가 $\alpha x$이고 $\alpha$-강볼록이다. 강볼록 함수의 (5)에 의해 $f$는 $\alpha$-강볼록이고, 그 항목의 (1)에 의해 볼록이다. $x, y \in \mathbb{R}^n$이면 $M(y) \ge y(i(x)) = M(x) + \langle e_{i(x)}, y - x \rangle$이고, $\tfrac{\alpha}{2}\lVert y \rVert^2 - \tfrac{\alpha}{2}\lVert x \rVert^2 - \langle \alpha x, y - x \rangle = \tfrac{\alpha}{2}\lVert y - x \rVert^2 \ge 0$이다. 앞의 것에 $\gamma$를 곱해 더하면 $f(y) \ge f(x) + \langle z(x), y - x \rangle$이므로 $z(x) \in \partial f(x)$이다.

$\lVert x \rVert \le R$이면 [[triangle-inequality-for-norm|삼각부등식]]에 의해 $\lVert z(x) \rVert \le \alpha R + \gamma = G$이다. $x$, $y$가 모두 $C(0_{\mathbb{R}^n}, R)$의 점이면 $f(x) - f(y) \le \langle z(x), x - y \rangle \le G\lVert x - y \rVert$이고([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]), $x$와 $y$를 바꾼 부등식도 성립하므로 $f$는 거기에서 $G$-립시츠이다.

**(2).** 가장 큰 수는 평균 이상이므로 $M(x) \ge \tfrac{1}{t}\sum_{i=1}^{t} x(i)$이고, $\lVert x \rVert^2 \ge \sum_{i=1}^{t} x(i)^2$이다. 따라서 모든 $x$에서
$$
\begin{aligned}
f(x) &\ge \sum_{i=1}^{t} \Bigl(\frac{\gamma}{t}x(i) + \frac{\alpha}{2}x(i)^2\Bigr) \\
&= \frac{\alpha}{2}\sum_{i=1}^{t} \Bigl(x(i) + \frac{\gamma}{\alpha t}\Bigr)^2 - \frac{\gamma^2}{2\alpha t} \\
&\ge -\frac{\gamma^2}{2\alpha t}
\end{aligned}
$$
이다. $p$에서는 처음 $t$개의 좌표가 모두 $-\tfrac{\gamma}{\alpha t}$이고 나머지가 $0$이므로 세 부등식이 모두 등식이다. 곧 $p$는 최소점이고 $f(p) = -\tfrac{\gamma^2}{2\alpha t}$이다. 강볼록 함수의 (4)의 (i)에 의해 최소점은 하나뿐이다. $\tfrac{\gamma}{\alpha} = R\sqrt{t}$이므로 $\lVert p \rVert = \tfrac{\gamma}{\alpha t}\sqrt{t} = R$이고
$$
\begin{aligned}
\frac{\gamma^2}{2\alpha t} &= \frac{\gamma}{2t} \cdot R\sqrt{t} \\
&= \frac{GR}{2(1 + \sqrt{t})}
\end{aligned}
$$
이다.

**(3).** $0 \le k \le n$인 정수 $k$에 대하여 $i > k$인 모든 $i$에서 $x(i) = 0$인 $x \in \mathbb{R}^n$ 전체의 집합을 $E_k$라 하자. $E_k$는 부분공간이고 $E_k \subseteq E_{k+1}$이다($k < n$).

먼저 $0 \le k < t$이고 $x \in E_k$이면 $z(x) \in E_{k+1}$임을 보인다. $x(k+1) = 0$이므로 $M(x) \ge 0$이다. $x(1), \dots, x(k)$ 가운데 $M(x)$와 같은 것이 있으면 $i(x) \le k$이다. 없으면 $M(x)$는 $x(k+1), \dots, x(t)$ 가운데의 값이고 이 좌표는 모두 $0$이므로 $i(x) = k + 1$이다. 어느 경우에나 $i(x) \le k + 1$이므로 $z(x) = \alpha x + \gamma e_{i(x)} \in E_{k+1}$이다.

$0 \le k \le t - 1$인 모든 $k$에서 $x_k \in E_k$임을 귀납법으로 보인다. $x_0 = 0_{\mathbb{R}^n} \in E_0$이다. $1 \le k \le t - 1$이고 $j < k$인 모든 $j$에서 $x_j \in E_j$이면, 방금 본 것에 의해 $z(x_j) \in E_{j+1} \subseteq E_k$이다. $E_k$는 부분공간이므로 $x_k \in E_k$이다.

따라서 $x_0, \dots, x_{t-1}$의 일차결합 $x$는 모두 $E_{t-1}$에 든다. $x(t) = 0$이므로 $M(x) \ge 0$이고 $f(x) \ge 0$이다. (2)의 $f(p)$를 빼면 부등식을 얻는다. 마지막 문장은 $t = N + 1$일 때의 $x_N = x_{t-1}$에 쓴 것이다.

**(4).** $y \in \mathbb{R}^n$이면 $\operatorname{near}_K(y)$는 $y$의 상수배이다. $\lVert y \rVert \le R$이면 $\operatorname{near}_K(y) = y$이다. $\lVert y \rVert > R$이면 $w = \tfrac{R}{\lVert y \rVert}y \in K$이고, 모든 $u \in K$에서
$$
\begin{aligned}
&\langle y - w, u - w \rangle \\
&\quad = \Bigl(1 - \frac{R}{\lVert y \rVert}\Bigr)\bigl(\langle y, u \rangle - R\lVert y \rVert\bigr) \\
&\quad \le 0
\end{aligned}
$$
이므로 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (2)에 의해 $w = \operatorname{near}_K(y)$이다. 그래서 $x_{k+1}$은 $x_k - h_kz(x_k)$의 상수배이고, 귀납법으로 $1 \le k$인 모든 $k$에서 $x_k \in \operatorname{span}(z(x_0), \dots, z(x_{k-1}))$이다. $t = N$으로 (3)을 $x_0, \dots, x_{N-1}$에 쓰면 왼쪽 부등식이다.

$f$는 $\mathbb{R}^n$ 전체에서 볼록이고 $p \in K$는 $f|_K$의 최소점이며 $\lVert x_0 - p \rVert = R$이다. (1)에 의해 $\lVert z_k \rVert \le G$이므로 사영 부분기울기법의 (4)에서 오른쪽 부등식이 나온다. $1 \le \sqrt{N}$이므로 $2(1 + \sqrt{N}) \le 4\sqrt{N}$이고 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[좌표 넷]
$n = t = 4$, $R = 1$, $G = 3$이면 $\gamma = 2$, $\alpha = 1$이고 $f(x) = 2\max\{x(1), \dots, x(4)\} + \tfrac{1}{2}\lVert x \rVert^2$입니다. 최소점은 $p = -\tfrac{1}{2}(1, 1, 1, 1)$이고 $f(p) = -\tfrac{1}{2}$입니다. 원점에서 걸음 $\tfrac{1}{6}$로 움직이면
$$
\begin{aligned}
z(x_0) &= (2, 0, 0, 0), \\
x_1 &= \bigl(-\tfrac{1}{3}, 0, 0, 0\bigr), \\
z(x_1) &= \bigl(-\tfrac{1}{3}, 2, 0, 0\bigr), \\
x_2 &= \bigl(-\tfrac{5}{18}, -\tfrac{1}{3}, 0, 0\bigr)
\end{aligned}
$$
입니다. $f(x_0) = 0$이고 $f(x_1) = \tfrac{1}{18}$로 오히려 커졌습니다. 최소점 쪽으로 가고 있지만, 남은 좌표를 모두 들을 때까지 값에는 그것이 나타나지 않습니다.
:::

:::counterexample[다른 부분기울기를 받으면]
원점에서 $f$의 부분기울기 전체는 $\gamma e_1, \dots, \gamma e_t$의 볼록 껍질입니다([[subgradient-of-a-maximum|최댓값의 부분기울기]]의 (4)). 그 가운데 $z = \tfrac{\gamma}{t}(e_1 + \cdots + e_t)$를 받으면 $x_0 - \tfrac{1}{\alpha}z = p$이므로 한 걸음에 최소점에 닿습니다. 하한은 답하는 쪽이 가장 도움이 안 되는 부분기울기를 돌려줄 때의 것입니다. 방법이 어떤 부분기울기를 받아도 통해야 한다면 이런 답도 견뎌야 합니다.
:::

:::counterexample[걸음이 차원보다 많으면]
$n = t = 1$이면 $f(x) = \gamma x + \tfrac{\alpha}{2}x^2$이고 $z(0) = \gamma$입니다. $x_1 = -\tfrac{\gamma}{\alpha}$는 $z(0)$의 상수배이고 최소점입니다. (3)은 $x_0$의 값만 어림하며, $x_1$에 대해서는 말하지 않습니다. 걸음의 수가 차원 이상일 때에도 이 하한이 통한다고 읽으면 안 됩니다.
:::

:::remark[시작점을 옮기기]
시작점이 원점이 아니라 $x_0$이면 $x$에서의 값이 $f(x - x_0)$인 함수를 쓰면 됩니다. 부분기울기와 최소점이 함께 평행이동하므로 (3)은 $x_k - x_0$이 앞의 부분기울기들의 일차결합이라는 조건 아래에서 같은 부등식이 됩니다.
:::

## 확인 질문

:::check[모자라는 걸음]
$G = R = 1$이고 $n \ge 2400$입니다. (3)의 조건으로 움직이는 방법이 $2399$걸음 안에 값의 차를 늘 $\tfrac{1}{100}$ 이하로 만들 수 있습니까?

---

없습니다. $t = 2400$으로 두면 $\sqrt{t} < 49$이므로 하한은 $\tfrac{1}{2(1 + \sqrt{t})} > \tfrac{1}{100}$이고, 이것은 $x_0, \dots, x_{2399}$의 모든 일차결합에서 성립합니다. 한편 사영 부분기울기법은 $\tfrac{1}{\sqrt{N}} \le \tfrac{1}{100}$, 곧 $10000$걸음이면 충분하다고 보장합니다.
:::

:::check[한 좌표]
$t = 1$일 때 (2)와 (3)은 무엇이 됩니까?

---

$\gamma = \tfrac{G}{2}$, $\alpha = \tfrac{G}{2R}$이고 $f(x) = \tfrac{G}{2}x(1) + \tfrac{G}{4R}\lVert x \rVert^2$입니다. 최소점은 $-Re_1$이고 $f(p) = -\tfrac{GR}{4}$입니다. (3)은 아직 한 걸음도 옮기지 않은 $x_0 = 0_{\mathbb{R}^n}$에서 값의 차가 $\tfrac{GR}{4}$ 이상이라는 말이고, 실제로 등호입니다.
:::

---
title: 강볼록함수의 경사하강법
title_en: Gradient Descent for Strongly Convex Functions
aliases: [강볼록함수의 경사하강법, 경사하강법의 선형 수렴, linear convergence of gradient descent, contraction of gradient descent]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: 강볼록이고 그래디언트가 립시츠인 함수에서는 경사하강법의 한 걸음이 두 점 사이의 거리를 정해진 비율 이하로 줄인다. 그래서 최소점까지의 거리가 등비수열보다 빨리 줄고, 가장 좋은 걸음과 그때의 비율이 두 상수로 정해지며, 이 비율은 이차함수에서 실제로 나타난다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, strongly-convex-function, functions-with-lipschitz-gradient, minimizers-of-closed-convex-functions, gradient-descent, cauchy-schwarz-inequality, differentiable-implies-continuous-in-rn, epigraph-and-closed-convex-function, natural-logarithm, laws-of-logarithm, exponential-function, gradient-descent-for-convex-functions]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "3 Gradient descent: smooth case, Theorem 3.3 과 증명 p.19, 3 의 연습문제 Exercise 3.2 와 Exercise 3.3 p.23"
    checked: original
    note: "Theorem 3.3 은 0 < h ≤ 1/L 에서 비율 (1 − μh)^{1/2} 를 준다. Exercise 3.2 는 두 번 연속미분가능한 함수에서 야코비 행렬의 적분으로 걸음 2/(μ+L) 와 비율 (L−μ)/(L+μ) 를 얻게 한다. (1)은 모든 양수 h 에서 비율 max{1 − μh, Lh − 1} 을 적고, 두 번 미분가능을 가정하지 않는 부등식으로 증명한다. (3)은 Exercise 3.3 이 묻는 이차함수의 계산이다."
  - ref: bubeck-convex-optimization
    loc: "3.4.2 Strongly convex and smooth functions, Theorem 3.10 과 Lemma 3.11 p.278, Theorem 3.12 와 증명 p.279"
    checked: original
    note: "출처는 걸음이 2/(μ+L) 일 때 최소점까지의 거리로 함숫값의 차를 누르고, 증명에서 거리의 제곱이 한 걸음에 ((L−μ)/(L+μ))² 배 이하가 된다는 것을 보인다. (1)의 증명은 출처가 쓰는 Lemma 3.11 의 부등식을 최소점이 아닌 두 점에, 그리고 모든 걸음에 쓴 것이다. (4)의 걸음 수는 출처의 지수함수 꼴 상계를 풀어 적은 것이다. Theorem 3.10 은 걸음이 1/L 일 때 거리의 제곱이 한 걸음에 1 − μ/L 배 이하가 된다는 것이다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/GD/GradientDescentStronglyConvex.lean:32–35, 140–143"
    checked: original
    note: "32–35줄은 위의 Lemma 3.11 과 같은 부등식이고, 140–143줄은 걸음 h 가 2/(μ + L) 이하이면 최소점까지의 거리의 제곱이 한 걸음에 1 − 2hμL/(μ + L) 배 이하가 된다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 걸음 $h$의 경사하강법은 [[gradient-descent|경사하강법]]의 것이다. $\mu$와 $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하고 $\mu$-강볼록이며 그래디언트가 $L$-립시츠이다. 이때 $\mu \le L$이다. 양수 $h$에 대하여
$$
q(h) = \max\{1 - \mu h,\ Lh - 1\}
$$
로 둔다.

1. (한 걸음의 비율) $h$가 양수이고 $G_h(x) = x - h\operatorname{grad} f(x)$이면, 모든 $x, y \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\lVert G_h(x) - G_h(y) \rVert \\
   &\quad \le q(h)\lVert x - y \rVert
   \end{aligned}
   $$
   이다. 언제나 $q(h) \ge 0$이고, $q(h) < 1$인 것은 정확히 $h < 2/L$일 때이다. $q(h)$는 $h = 2/(\mu + L)$에서 가장 작고 그 값은 $(L - \mu)/(L + \mu)$이다.
2. (최소점으로 가는 속도) $f$의 최소점 $x_*$가 정확히 하나 있다. $x_0, x_1, \dots$이 걸음 $h$의 경사하강법이면 $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert \\
   &\quad \le q(h)^k\lVert x_0 - x_* \rVert, \\
   &f(x_k) - f(x_*) \\
   &\quad \le \tfrac{L}{2}q(h)^{2k}\lVert x_0 - x_* \rVert^2
   \end{aligned}
   $$
   이다. $h = 1/L$이면 $q(h) = 1 - \tfrac{\mu}{L}$이고, $h = 2/(\mu + L)$이면 $q(h) = \tfrac{L - \mu}{L + \mu}$이다.
3. (비율의 도달) $\mathbb{R}^2$에서 $f(x) = \tfrac{1}{2}(\mu x_1^2 + Lx_2^2)$은 $\mu$-강볼록이고 그래디언트가 $L$-립시츠이며($\mu \le L$) 최소점은 $0_{\mathbb{R}^2}$이다. 모든 양수 $h$마다, 모든 $k$에서 $\lVert x_k \rVert = q(h)^k\lVert x_0 \rVert$인 $x_0 \ne 0_{\mathbb{R}^2}$이 있다. $h = 2/(\mu + L)$이면 이 등식은 모든 $x_0$에서 성립한다.
4. (걸음의 수) $h = 2/(\mu + L)$이고 $\varepsilon$이 양수이며
   $$
   k \ge \tfrac{1}{2}\bigl(\tfrac{L}{\mu} + 1\bigr)\ln\tfrac{1}{\varepsilon}
   $$
   인 정수 $k \ge 0$이면 $\lVert x_k - x_* \rVert \le \varepsilon\lVert x_0 - x_* \rVert$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product, the norm $\lVert \cdot \rVert$ and the euclidean metric. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, $\mu$-strongly convex is as in the entry on strongly convex functions, the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient, minimizers are as in the entry on minimizers of closed convex functions, and gradient descent with step size $h$ is as in the entry on gradient descent. $\mu$ and $L$ are positive numbers and $f : \mathbb{R}^n \to \mathbb{R}$ is differentiable at every point, $\mu$-strongly convex, and has $L$-Lipschitz gradient. Then $\mu \le L$. For a positive number $h$ put
$$
q(h) = \max\{1 - \mu h,\ Lh - 1\}.
$$

1. (Factor of one step) If $h$ is a positive number and $G_h(x) = x - h\operatorname{grad} f(x)$, then for all $x, y \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &\lVert G_h(x) - G_h(y) \rVert \\
   &\quad \le q(h)\lVert x - y \rVert.
   \end{aligned}
   $$
   We always have $q(h) \ge 0$, and $q(h) < 1$ exactly when $h < 2/L$. The number $q(h)$ is smallest at $h = 2/(\mu + L)$, where its value is $(L - \mu)/(L + \mu)$.
2. (Rate towards the minimizer) $f$ has exactly one minimizer $x_*$. If $x_0, x_1, \dots$ is gradient descent with step size $h$, then for all integers $k \ge 0$
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert \\
   &\quad \le q(h)^k\lVert x_0 - x_* \rVert, \\
   &f(x_k) - f(x_*) \\
   &\quad \le \tfrac{L}{2}q(h)^{2k}\lVert x_0 - x_* \rVert^2.
   \end{aligned}
   $$
   If $h = 1/L$, then $q(h) = 1 - \tfrac{\mu}{L}$, and if $h = 2/(\mu + L)$, then $q(h) = \tfrac{L - \mu}{L + \mu}$.
3. (The factor is attained) On $\mathbb{R}^2$ the function $f(x) = \tfrac{1}{2}(\mu x_1^2 + Lx_2^2)$ is $\mu$-strongly convex with $L$-Lipschitz gradient ($\mu \le L$), and its minimizer is $0_{\mathbb{R}^2}$. For every positive number $h$ there is $x_0 \ne 0_{\mathbb{R}^2}$ such that $\lVert x_k \rVert = q(h)^k\lVert x_0 \rVert$ for all $k$. If $h = 2/(\mu + L)$, this equality holds for all $x_0$.
4. (Number of steps) If $h = 2/(\mu + L)$, $\varepsilon$ is a positive number, and $k \ge 0$ is an integer with
   $$
   k \ge \tfrac{1}{2}\bigl(\tfrac{L}{\mu} + 1\bigr)\ln\tfrac{1}{\varepsilon},
   $$
   then $\lVert x_k - x_* \rVert \le \varepsilon\lVert x_0 - x_* \rVert$.
:::

## 직관

축소 복사를 떠올려 봅시다. 지도 위에 점 두 개를 찍고 복사기를 돌리면 두 점 사이가 정해진 비율로 가까워집니다. 되풀이하면 어디에 찍은 점이든 한 점으로 모입니다. (1)은 $h < 2/L$이면 경사하강법의 한 걸음이 어느 두 점 사이도 $q(h)$배 이하로 줄이는 복사라고 말합니다. 최소점은 복사해도 제자리에 남는 점이므로 모든 점이 그리로 모입니다.

비율을 정하는 것은 두 방향입니다. 가장 완만하게 휜 방향에서는 걸음이 짧아 $1 - \mu h$배로만 줄고, 가장 가파르게 휜 방향에서는 걸음이 길면 바닥을 지나쳐 반대편으로 $Lh - 1$배만큼 넘어갑니다. $h$를 키우면 앞의 것이 좋아지고 뒤의 것이 나빠집니다. 둘이 같아지는 곳이 $h = 2/(\mu + L)$입니다.

결과를 좌우하는 것은 $\mu$나 $L$ 하나가 아니라 $L/\mu$입니다. (4)에 따르면 필요한 걸음의 수는 대략 $L/\mu$에 비례하면 충분합니다. 그릇이 길쭉할수록 오래 걸립니다. 이차함수에서 이 방법은 일차방정식을 푸는 리처드슨 방법과 같고([[splitting-iteration|행렬의 분리로 만드는 반복법]]), 같은 문제에서 앞의 걸음들을 함께 쓰는 켤레기울기 방법에는 $L/\mu$ 대신 그 제곱근이 들어간 상계가 있습니다([[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]).

## 증명

:::idea
두 점의 차를 $\delta$, 그래디언트의 차를 $d$라 하고 $\lVert \delta - hd \rVert^2$을 펼친다. 내적 $\langle d, \delta \rangle$를 아래에서 누르는 부등식을 쓰면 $\lVert \delta \rVert^2$과 $\lVert d \rVert^2$만 남는다. $\lVert d \rVert^2$의 계수의 부호에 따라 $\lVert d \rVert \ge \mu\lVert \delta \rVert$나 $\lVert d \rVert \le L\lVert \delta \rVert$를 쓰면 완전제곱이 된다.
:::

:::hint
$\lVert d \rVert^2$의 계수는 $h\bigl(h - \tfrac{2}{\mu + L}\bigr)$입니다. $h$가 $\tfrac{2}{\mu + L}$보다 작을 때와 클 때를 나누어 봅니다.
:::

:::proof
"강볼록 (n)"은 [[strongly-convex-function|강볼록 함수]], "립시츠 (n)"은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 번호이다. $\mu \le L$은 립시츠 (5)이다. $h_* = \tfrac{2}{\mu + L}$로 두자.

**(1)의 $q(h)$에 관한 문장.** $(1 - \mu h) - (Lh - 1) = 2 - (\mu + L)h$이므로 $h \le h_*$이면 $q(h) = 1 - \mu h$이고, $h \ge h_*$이면 $q(h) = Lh - 1$이다. 앞의 식은 $h$가 커지면 작아지고 뒤의 식은 커지므로 $q$는 $h_*$에서 가장 작고, 그 값은 $1 - \tfrac{2\mu}{\mu + L} = \tfrac{L - \mu}{L + \mu} \ge 0$이다. 따라서 언제나 $q(h) \ge 0$이다. $\mu h > 0$이므로 $1 - \mu h < 1$이고, $q(h) < 1$은 $Lh - 1 < 1$과 같은 말이다.

**(1)의 부등식.** $\delta = x - y$, $d = \operatorname{grad} f(x) - \operatorname{grad} f(y)$라 하자. 노름의 (5)와 립시츠 (5)에 의해
$$
\begin{aligned}
&\lVert G_h(x) - G_h(y) \rVert^2 \\
&\quad = \lVert \delta - hd \rVert^2 \\
&\quad = \lVert \delta \rVert^2 - 2h\langle d, \delta \rangle + h^2\lVert d \rVert^2 \\
&\quad \le \bigl(1 - \mu Lhh_*\bigr)\lVert \delta \rVert^2 \\
&\qquad + h(h - h_*)\lVert d \rVert^2
\end{aligned}
$$
이다.

$h \le h_*$라 하자. 강볼록 (2)의 (ii)의 (c)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $\mu\lVert \delta \rVert^2 \le \langle d, \delta \rangle \le \lVert d \rVert\,\lVert \delta \rVert$이므로 $\lVert d \rVert \ge \mu\lVert \delta \rVert$이다($\delta = 0_{\mathbb{R}^n}$이면 분명하다). $\lVert d \rVert^2$의 계수가 $0$ 이하이므로 $\lVert d \rVert^2$을 $\mu^2\lVert \delta \rVert^2$으로 바꾸면 오른쪽은 커지거나 그대로이고, $\lVert \delta \rVert^2$의 계수는
$$
\begin{aligned}
&1 - \mu Lhh_* + \mu^2h^2 - \mu^2hh_* \\
&\quad = 1 - \mu(\mu + L)h_*h + \mu^2h^2 \\
&\quad = 1 - 2\mu h + \mu^2h^2 \\
&\quad = (1 - \mu h)^2
\end{aligned}
$$
이 된다. $h \ge h_*$이면 계수가 $0$ 이상이므로 $\lVert d \rVert \le L\lVert \delta \rVert$를 쓰고, 같은 계산으로 $(1 - Lh)^2$을 얻는다. 어느 경우에나 $\lVert G_h(x) - G_h(y) \rVert^2 \le q(h)^2\lVert \delta \rVert^2$이고 $q(h) \ge 0$이므로 결론이 나온다.

**(2).** [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)와 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 $\operatorname{epi} f$는 닫힌집합이므로, 강볼록 (4)의 (ii)에 의해 최소점 $x_*$가 정확히 하나 있다. 일계 최적성 조건과 법선 뿔의 (4)의 (i)과 (iii)에 의해 $\operatorname{grad} f(x_*) = 0_{\mathbb{R}^n}$이므로 $G_h(x_*) = x_*$이다. $x_{k+1} = G_h(x_k)$이므로 (1)에 의해 $\lVert x_{k+1} - x_* \rVert \le q(h)\lVert x_k - x_* \rVert$이고, $q(h) \ge 0$이므로 귀납법으로 첫 부등식을 얻는다. 립시츠 (4)에 의해 $f(x_k) - f(x_*) \le \tfrac{L}{2}\lVert x_k - x_* \rVert^2$이므로 둘째 부등식이 나온다. $\mu \le L$이므로 $1/L \le h_*$이고, 따라서 $q(1/L) = 1 - \tfrac{\mu}{L}$이다.

**(3).** $f(x) = \tfrac{1}{2}\langle Ax, x \rangle$이고 $A = \operatorname{diag}(\mu, L)$이다. $\mu\lVert v \rVert^2 \le \langle Av, v \rangle \le L\lVert v \rVert^2$이므로 강볼록 (6)의 (i)과 립시츠 (6)의 (i)에 의해 첫 문장이 성립하고, $f \ge 0 = f(0_{\mathbb{R}^2})$이다. $\operatorname{grad} f(x) = (\mu x_1, Lx_2)$이므로 한 걸음은 첫 성분을 $1 - \mu h$배, 둘째 성분을 $1 - Lh$배 한다. $h \le h_*$이면 $x_0 = (1, 0)$, $h > h_*$이면 $x_0 = (0, 1)$에서 등식이 성립한다. $h = h_*$이면 $1 - \mu h = \tfrac{L - \mu}{L + \mu} = -(1 - Lh)$이므로 두 성분의 절댓값이 같은 비율로 줄고, 모든 $x_0$에서 등식이 성립한다.

**(4).** [[natural-logarithm|자연로그]]의 (6)의 $\ln s \le s - 1$에 $s = \exp(-t)$를 넣으면 모든 실수 $t$에서 $1 - t \le \exp(-t)$이다. $t = \tfrac{2\mu}{\mu + L}$로 두면 $0 \le q(h_*) = 1 - t \le \exp(-t)$이다. [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln\bigl(\exp(-t)^k\bigr) = -kt$이므로 $q(h_*)^k \le \exp(-t)^k = \exp(-kt)$이다. $\tfrac{1}{t} = \tfrac{1}{2}\bigl(\tfrac{L}{\mu} + 1\bigr)$이므로 가정은 $kt \ge \ln\tfrac{1}{\varepsilon}$이고, [[exponential-function|지수함수]]의 (1)과 (2)에 의해 $\exp(-kt) \le \varepsilon$이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[두 걸음의 비교]
$\mathbb{R}^2$에서 $f(x) = x_1^2 + 3x_2^2$은 $2$-강볼록이고 그래디언트 $(2x_1, 6x_2)$는 $6$-립시츠입니다. $h = \tfrac{1}{6}$이면 $q(h) = 1 - \tfrac{2}{6} = \tfrac{2}{3}$이고, $h = \tfrac{2}{2 + 6} = \tfrac{1}{4}$이면 $q(h) = \tfrac{1}{2}$입니다. 뒤의 걸음은 $x_1$을 $\tfrac{1}{2}$배, $x_2$를 $-\tfrac{1}{2}$배 합니다. $(1, 1)$은 $(\tfrac{1}{2}, -\tfrac{1}{2})$, $(\tfrac{1}{4}, \tfrac{1}{4})$로 골짜기를 건너다니며 다가갑니다. $h = \tfrac{1}{3} = \tfrac{2}{6}$이면 $q(h) = 1$이고 $x_2$는 부호만 바뀝니다.
:::

:::example[μ 와 L 이 같을 때]
$\mu = L$이면 $h = \tfrac{1}{L}$에서 $q(h) = 0$이므로 어디에서 시작해도 한 걸음에 최소점에 닿습니다. 실제로 이때 $f$는 $\tfrac{L}{2}\lVert x - x_* \rVert^2 + f(x_*)$입니다. 강볼록의 성장 부등식과 립시츠인 그래디언트의 이차 어림이 $f(x) - f(x_*)$를 아래와 위에서 같은 값으로 누르기 때문입니다.
:::

:::example[걸음의 수 세기]
$\tfrac{L}{\mu} = 100$이고 $\varepsilon = 10^{-3}$이라 합시다. (4)의 오른쪽은 $\tfrac{101}{2}\ln 1000 = 348.8\cdots$이므로 $349$걸음이면 충분합니다. 걸음을 $h = \tfrac{1}{L}$로 잡으면 $q(h) = 1 - \tfrac{1}{100}$이고, 같은 어림으로 $100\ln 1000 = 690.7\cdots$, 곧 $691$걸음이 됩니다. 두 상수를 다 알면 어림이 절반쯤 됩니다.
:::

:::counterexample[강볼록이 아니면 등비로 줄지 않을 수 있다]
$\mathbb{R}$에서 $f(x) = x^2 - \ln(1 + x^2)$을 봅시다. $f'(x) = 2x^3(1 + x^2)^{-1}$이고 $f''(x) = 2x^2(x^2 + 3)(1 + x^2)^{-2}$입니다. $\tfrac{9}{4} - f''(x) = \tfrac{1}{4}(x^2 - 3)^2(1 + x^2)^{-2}$이므로 $0 \le f''(x) \le \tfrac{9}{4}$이고, $f$는 볼록이며 그래디언트가 $\tfrac{9}{4}$-립시츠입니다. 최소점은 $0$ 하나입니다. 걸음 $\tfrac{1}{L} = \tfrac{4}{9}$의 경사하강법은
$$
x_{k+1} = \Bigl(1 - \frac{8}{9}\cdot\frac{x_k^2}{1 + x_k^2}\Bigr)x_k
$$
이고, [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (3)에 의해 $x_k$는 $0$으로 수렴합니다. $x_0 \ne 0$이면 괄호 안의 수가 늘 양수이므로 $x_k \ne 0$이고, 이 수는 $1$로 수렴합니다. 그래서 $1$보다 작은 어떤 양수 $r$를 잡아도 언젠가부터는 $|x_{k+1}| > r|x_k|$입니다.
:::

## 확인 질문

:::check[걸음이 너무 길 때]
$h > 2/L$이면 (2)의 부등식은 거짓이 됩니까?

---

거짓이 되지 않습니다. $q(h) > 1$이므로 오른쪽이 점점 커질 뿐이고, 부등식은 성립하지만 수렴을 말해 주지 않습니다. (3)의 함수에서 $x_0 = (0, 1)$로 두면 실제로 $\lVert x_k \rVert = (Lh - 1)^k$으로 끝없이 멀어집니다.
:::

:::check[한 변수의 이차함수]
$\mathbb{R}$에서 $f(x) = \tfrac{a}{2}x^2$($a > 0$)을 $\mu < a < L$인 상수로 다루면 (2)의 비율과 실제 비율은 어떻게 다릅니까? $h = \tfrac{2}{\mu + L}$로 두십시오.

---

실제 비율은 $|1 - ah| = \tfrac{|L + \mu - 2a|}{L + \mu}$이고, $\mu < a < L$이므로 $|L + \mu - 2a| < L - \mu$입니다. 곧 (2)의 비율 $\tfrac{L - \mu}{L + \mu}$보다 작습니다. $\mu$와 $L$은 가장 좋은 상수일 필요가 없으므로 (2)는 여전히 참이지만, 상수를 넉넉하게 잡으면 보장이 약해집니다.
:::

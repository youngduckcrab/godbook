---
title: 볼록함수의 경사하강법
title_en: Gradient Descent for Convex Functions
aliases: [볼록함수의 경사하강법, 경사하강법의 수렴 속도, convergence rate of gradient descent, gradient descent for convex functions]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: 그래디언트가 립시츠인 볼록함수에 경사하강법을 쓰면 N걸음 뒤의 함숫값과 최솟값의 차가 1/N에 비례하는 양 이하이다. 최소점이 없어도 함수가 아래로 유계이면 함숫값은 하한에 다가가고, 최소점이 있으면 점들도 최소점 하나로 수렴한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, functions-with-lipschitz-gradient, gradient-descent, convex-function, linearity-and-order-of-finite-sums, telescoping-sum, archimedean-property, heine-borel-in-rn]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "3 Gradient descent: smooth case, Theorem 3.4 와 증명, (3.1)–(3.3) pp.19–21"
    checked: original
    note: "출처의 정리는 강볼록 상수를 함께 적은 부등식이고, (1)과 (2)는 그 상수가 0 인 경우이다. 출처도 최소점 대신 아무 점을 넣어도 된다는 것을 (3.3)으로 적는다. 출처는 두 번 연속미분가능과 0 < h ≤ 1/L 을 가정하고, (1)은 값이 (h/2)‖grad f(x)‖² 만큼 줄어드는 걸음이면 된다는 꼴로 적는다. (4)는 그 덕분에 같은 증명으로 얻는다."
  - ref: bubeck-convex-optimization
    loc: "3.2 Gradient descent for smooth functions, Theorem 3.3 p.267 과 증명, pp.268–269, (3.6) p.269"
    checked: original
    note: "Theorem 3.3 은 걸음이 1/L 일 때 (2)의 (ii)와 같은 차수의 상계를 상수 2 로 준다. 이 항목의 상수는 1/2 이고 증명도 다르다. 출처는 증명 안에서 그래디언트의 차에 관한 부등식 (3.6)을 얻고, 그것으로 최소점까지의 거리가 늘지 않는다는 것을 보인다(p.269). (3)의 앞부분은 이것을 2/L 보다 작은 걸음으로 적은 것이다. 점들이 수렴한다는 (3)의 뒷부분은 이 항목에서 증명을 썼다."
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, Theorem 5.11 과 증명, pp.51–52"
    checked: original
    note: "둘째 함수가 0 이고 걸음이 1/L 이하이면 이 항목의 경사하강법이다. (5.36)이 (1)의 부등식에 해당하고, (2)의 (ii)와 점들이 한 최소점으로 수렴한다는 (3)의 뒷부분도 그 증명에 있다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/GD/GradientDescent.lean:157–159, 198–199"
    checked: original
    note: "157–159줄은 걸음이 1/L 이하일 때 (1)의 부등식을 한 점 xm 에 대하여 적은 것이고, 198–199줄은 (2)의 상계 ‖x₀ − xm‖²/(2hN) 이다(출처의 번호 k 가 N − 1 이다)."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]], 걸음 $h$의 경사하강법은 [[gradient-descent|경사하강법]]의 것이다. $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 [[convex-function|볼록함수]]이며 그래디언트가 $L$-립시츠이다. 최소점이 있다고 가정하지 않으며, 있다고 가정할 때는 밝힌다.

1. (한 걸음) $h$가 양수이고 $x \in \mathbb{R}^n$, $x^+ = x - h\operatorname{grad} f(x)$이며
   $$
   f(x^+) \le f(x) - \tfrac{h}{2}\lVert \operatorname{grad} f(x) \rVert^2
   $$
   이라 하자. $0 < h \le 1/L$이면 이 가정은 늘 성립한다. 그러면 모든 $y \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   f(x^+) &\le f(y) \\
   &\quad + \tfrac{1}{2h}\bigl(\lVert x - y \rVert^2 \\
   &\qquad - \lVert x^+ - y \rVert^2\bigr)
   \end{aligned}
   $$
   이다.
2. (값의 속도) $0 < h \le 1/L$이고 $x_0, x_1, \dots$이 걸음 $h$의 경사하강법이며 $N$이 자연수라 하자.
   - (i) 모든 $y \in \mathbb{R}^n$에서
     $$
     f(x_N) \le f(y) + \frac{\lVert x_0 - y \rVert^2}{2hN}
     $$
     이다.
   - (ii) $x_*$가 $f$의 최소점이면
     $$
     \begin{aligned}
     &f(x_N) - f(x_*) \\
     &\quad \le \frac{\lVert x_0 - x_* \rVert^2}{2hN}
     \end{aligned}
     $$
     이다. $h = 1/L$이면 오른쪽은 $\tfrac{L}{2N}\lVert x_0 - x_* \rVert^2$이다.
   - (iii) $f$가 아래로 유계이면, 최소점이 없어도 $f(x_k)$는 값의 집합 $\{f(x) : x \in \mathbb{R}^n\}$의 하한으로 수렴한다.
3. (점의 수렴) $f$가 최소점을 갖고 $0 < h < 2/L$이며 $x_0, x_1, \dots$이 걸음 $h$의 경사하강법이라 하자. $f$의 모든 최소점 $x_*$와 $0$ 이상인 모든 정수 $k$에서 $\lVert x_{k+1} - x_* \rVert \le \lVert x_k - x_* \rVert$이고, $x_1, x_2, \dots$은 $f$의 어떤 최소점으로 수렴한다.
4. (되돌아가며 걸음 정하기) $L_0$이 양수이고 $x_0', x_1', \dots$이 경사하강법의 (4)의 (ii)에서 정한 점들이며 $x_*$가 $f$의 최소점이라 하자. $L' = \max\{L_0, 2L\}$이면 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &f(x_N') - f(x_*) \\
   &\quad \le \frac{L'\lVert x_0' - x_* \rVert^2}{2N}
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, minimizers are as in the entry on minimizers of closed convex functions, the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient, and gradient descent with step size $h$ is as in the entry on gradient descent. $L$ is a positive number and $f : \mathbb{R}^n \to \mathbb{R}$ is a convex function that is differentiable at every point and whose gradient is $L$-Lipschitz. We do not assume that a minimizer exists, and we say so when we do assume it.

1. (One step) Let $h$ be a positive number, $x \in \mathbb{R}^n$, $x^+ = x - h\operatorname{grad} f(x)$, and suppose
   $$
   f(x^+) \le f(x) - \tfrac{h}{2}\lVert \operatorname{grad} f(x) \rVert^2.
   $$
   If $0 < h \le 1/L$, this assumption always holds. Then for all $y \in \mathbb{R}^n$
   $$
   \begin{aligned}
   f(x^+) &\le f(y) \\
   &\quad + \tfrac{1}{2h}\bigl(\lVert x - y \rVert^2 \\
   &\qquad - \lVert x^+ - y \rVert^2\bigr).
   \end{aligned}
   $$
2. (Rate for the values) Let $0 < h \le 1/L$, let $x_0, x_1, \dots$ be gradient descent with step size $h$, and let $N$ be a natural number.
   - (i) For all $y \in \mathbb{R}^n$
     $$
     f(x_N) \le f(y) + \frac{\lVert x_0 - y \rVert^2}{2hN}.
     $$
   - (ii) If $x_*$ is a minimizer of $f$, then
     $$
     \begin{aligned}
     &f(x_N) - f(x_*) \\
     &\quad \le \frac{\lVert x_0 - x_* \rVert^2}{2hN}
     \end{aligned}.
     $$
     If $h = 1/L$, the right side is $\tfrac{L}{2N}\lVert x_0 - x_* \rVert^2$.
   - (iii) If $f$ is bounded below, then even if there is no minimizer, $f(x_k)$ converges to the infimum of the set of values $\{f(x) : x \in \mathbb{R}^n\}$.
3. (Convergence of the points) Suppose $f$ has a minimizer, $0 < h < 2/L$, and $x_0, x_1, \dots$ is gradient descent with step size $h$. For every minimizer $x_*$ of $f$ and every integer $k \ge 0$ we have $\lVert x_{k+1} - x_* \rVert \le \lVert x_k - x_* \rVert$, and $x_1, x_2, \dots$ converges to some minimizer of $f$.
4. (Choosing the step by backtracking) Let $L_0$ be a positive number, let $x_0', x_1', \dots$ be the points defined in (4)(ii) of the entry on gradient descent, and let $x_*$ be a minimizer of $f$. If $L' = \max\{L_0, 2L\}$, then for all natural numbers $N$
   $$
   \begin{aligned}
   &f(x_N') - f(x_*) \\
   &\quad \le \frac{L'\lVert x_0' - x_* \rVert^2}{2N}.
   \end{aligned}
   $$
:::

## 직관

주머니에 든 돈을 생각해 봅시다. 처음에 가진 돈은 출발점에서 최소점까지의 거리의 제곱입니다. 한 걸음 걸을 때마다 지금의 높이와 바닥의 높이의 차에 비례하는 돈을 냅니다. (1)이 말하는 것이 이 거래입니다. 걸음 뒤의 높이가 아직 높다면 최소점까지의 거리가 그만큼 많이 줄었다는 뜻입니다.

돈은 $0$보다 적어질 수 없으므로 $N$걸음 동안 낸 돈의 합은 처음 가진 돈 이하입니다. 높이는 걸을수록 낮아지므로 마지막에 낸 돈이 가장 적고, 그것은 평균보다 많지 않습니다. 그래서 $\tfrac{1}{N}$이 나옵니다.

바닥이 어디에도 없고 끝없이 낮아지기만 하는 비탈이라도, 바닥 대신 아무 점 $y$를 골라 같은 셈을 할 수 있습니다. (2)의 (iii)은 $y$를 하한에 가까운 곳으로 잡아 얻습니다. 이때 값은 하한에 다가가지만 점은 멀리 달아날 수 있습니다. 최소점이 있으면 (3)에 의해 그런 일이 없습니다. 어느 최소점에서 보아도 멀어지지 않기 때문입니다.

## 증명

:::idea
(1)은 접평면 부등식과 거리의 제곱을 펼친 식을 더한 것이다. (2)는 (1)을 $N$번 더하고 값이 줄어든다는 것을 쓴다. (3)은 최소점까지의 거리가 늘지 않으므로 점들이 유계라는 데서 시작한다. 부분수열의 극한 하나를 찾고, 그것이 최소점이라 다시 거리가 늘지 않는다는 것을 쓰면 전체가 그 점으로 수렴한다.
:::

:::hint
(1)에서 $g = \operatorname{grad} f(x)$로 두고 $\lVert x - hg - y \rVert^2$을 펼친 다음, $f(x) \le f(y) + \langle g, x - y \rangle$과 견주어 봅니다.
:::

:::hint
(3)에서 최소점 $x_*$의 그래디언트가 영벡터라는 것과 립시츠인 그래디언트의 부등식 $\langle u(x, y), y - x \rangle \ge \tfrac{1}{L}\lVert u(x, y) \rVert^2$을 $x = x_*$, $y = x_k$에 씁니다.
:::

:::proof
"일계 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], "하강 (n)"은 [[gradient-descent|경사하강법]]의 번호이다.

**(1).** $0 < h \le 1/L$이면 하강 (1)에 의해 가정이 성립한다. $g = \operatorname{grad} f(x)$라 하자. 일계 (2)의 (i)에 의해 $f(y) \ge f(x) + \langle g, y - x \rangle$이므로, 가정에서
$$
\begin{aligned}
f(x^+) &\le f(y) + \langle g, x - y \rangle \\
&\quad - \tfrac{h}{2}\lVert g \rVert^2
\end{aligned}
$$
이다. 한편 노름의 (5)에 의해
$$
\begin{aligned}
&\lVert x^+ - y \rVert^2 \\
&\quad = \lVert (x - y) - hg \rVert^2 \\
&\quad = \lVert x - y \rVert^2 - 2h\langle g, x - y \rangle \\
&\qquad + h^2\lVert g \rVert^2
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\tfrac{1}{2h}\bigl(\lVert x - y \rVert^2 - \lVert x^+ - y \rVert^2\bigr) \\
&\quad = \langle g, x - y \rangle - \tfrac{h}{2}\lVert g \rVert^2
\end{aligned}
$$
이다. 두 식을 합친다.

**(2)의 (i).** $1 \le i \le N$인 $i$마다 (1)을 $x = x_{i-1}$, $x^+ = x_i$에 쓴다. 하강 (1)에 의해 $f(x_N) \le f(x_i)$이므로
$$
\begin{aligned}
&f(x_N) - f(y) \\
&\quad \le \tfrac{1}{2h}\bigl(\lVert x_{i-1} - y \rVert^2 \\
&\qquad - \lVert x_i - y \rVert^2\bigr)
\end{aligned}
$$
이다. $i = 1, \dots, N$에서 더하면 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)–(3)과 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&N\bigl(f(x_N) - f(y)\bigr) \\
&\quad \le \tfrac{1}{2h}\bigl(\lVert x_0 - y \rVert^2 - \lVert x_N - y \rVert^2\bigr) \\
&\quad \le \tfrac{1}{2h}\lVert x_0 - y \rVert^2
\end{aligned}
$$
이고, $N$으로 나눈다.

**(2)의 (ii).** (i)에 $y = x_*$를 넣는다.

**(2)의 (iii).** 하한을 $m$이라 하고 $\varepsilon$을 양수라 하자. 하한의 뜻에 의해 $f(y) < m + \tfrac{\varepsilon}{2}$인 $y$가 있다. $\lVert x_0 - y \rVert^2 < h\varepsilon N$인 자연수 $N$을 하나 잡으면([[archimedean-property|아르키메데스 성질]]), $k \ge N$인 모든 $k$에서 (i)에 의해
$$
\begin{aligned}
m \le f(x_k) &\le f(y) + \frac{\lVert x_0 - y \rVert^2}{2hk} \\
&< m + \varepsilon
\end{aligned}
$$
이다.

**(3).** $x_*$를 $f$의 최소점이라 하고 $g_k = \operatorname{grad} f(x_k)$라 하자. 일계 (4)의 (i)과 (iii)에 의해 $\operatorname{grad} f(x_*) = 0_{\mathbb{R}^n}$이다. [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (3)의 (d)를 $x_*$와 $x_k$에 쓰면 $\langle g_k, x_k - x_* \rangle \ge \tfrac{1}{L}\lVert g_k \rVert^2$이다. 따라서
$$
\begin{aligned}
&\lVert x_{k+1} - x_* \rVert^2 \\
&\quad = \lVert x_k - x_* \rVert^2 - 2h\langle g_k, x_k - x_* \rangle \\
&\qquad + h^2\lVert g_k \rVert^2 \\
&\quad \le \lVert x_k - x_* \rVert^2 \\
&\qquad - h\bigl(\tfrac{2}{L} - h\bigr)\lVert g_k \rVert^2
\end{aligned}
$$
이고, $h < 2/L$이므로 앞 문장이 성립한다.

그러므로 $x_1, x_2, \dots$은 모두 $x_*$에서 거리 $\lVert x_0 - x_* \rVert$ 안에 있어 유계이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (5)에 의해 어떤 부분수열 $x_{k_1}, x_{k_2}, \dots$이 점 $q$로 수렴한다. $f$는 $f(x_*)$로 아래로 유계이므로 하강 (2)의 (iii)에 의해 $\operatorname{grad} f(q) = 0_{\mathbb{R}^n}$이고, 일계 (4)의 (ii)와 (iii)에 의해 $q$는 $f$의 최소점이다. $\varepsilon$이 양수이면 $\lVert x_{k_i} - q \rVert < \varepsilon$인 $i$가 있다. 앞 문장을 최소점 $q$에 쓰면 $k \ge k_i$인 모든 $k$에서 $\lVert x_k - q \rVert \le \lVert x_{k_i} - q \rVert < \varepsilon$이다. 곧 $x_1, x_2, \dots$은 $q$로 수렴한다.

**(4).** $1 \le i \le N$인 $i$마다 $h_i = 1/L_i$로 두면 $x_i' = x_{i-1}' - h_i\operatorname{grad} f(x_{i-1}')$이고, $L_i$가 $x_{i-1}'$에서 충분하므로 (1)의 가정이 성립한다. $y = x_*$로 두면
$$
\begin{aligned}
0 &\le f(x_i') - f(x_*) \\
&\le \tfrac{L_i}{2}\bigl(\lVert x_{i-1}' - x_* \rVert^2 \\
&\qquad - \lVert x_i' - x_* \rVert^2\bigr)
\end{aligned}
$$
이다. 따라서 괄호 안은 $0$ 이상이고, 하강 (4)의 (ii)에 의해 $L_i \le L'$이므로 $L_i$를 $L'$으로 바꾸어도 된다. 하강 (4)의 (iii)에 의해 $f(x_N') \le f(x_i')$이므로, $i = 1, \dots, N$에서 더하여 (2)의 (i)처럼 끝낸다.
:::

## 예시와 반례

:::example[최소점이 없는 볼록함수]
$\mathbb{R}$에서 $f(x) = \ln(1 + \exp(x))$를 봅시다. $f'(x) = \exp(x)(1 + \exp(x))^{-1}$이고 $f''(x) = \exp(x)(1 + \exp(x))^{-2}$입니다. $4t \le (1 + t)^2$이므로 $0 < f''(x) \le \tfrac{1}{4}$이고, $f$는 볼록이며 그래디언트가 $\tfrac{1}{4}$-립시츠입니다. 값은 늘 양수이고 $x$가 작아지면 $0$에 다가가므로 하한은 $0$이지만 최소점은 없습니다. $h = 4$, $x_0 = 0$이라 하고 (2)의 (i)에 $y = -\ln N$을 넣으면
$$
f(x_N) \le \ln\bigl(1 + \tfrac{1}{N}\bigr) + \frac{(\ln N)^2}{8N}
$$
입니다. 값은 $0$으로 수렴하고, $x_k$는 줄어들기만 하며 아래로 유계가 아닙니다.
:::

:::example[최소점이 여럿일 때 어디로 가는가]
$\mathbb{R}^2$에서 $f(x) = \tfrac{1}{2}x_1^2$의 최소점은 $x_1 = 0$인 모든 점이고, 그래디언트 $(x_1, 0)$은 $1$-립시츠입니다. $h = \tfrac{1}{2}$이면 $x_0 = (a, b)$에서 시작한 $k$번째 점은 $(2^{-k}a, b)$이고 $(0, b)$로 수렴합니다. 어느 최소점으로 가는지는 시작점이 정합니다.
:::

:::example[N걸음 동안 1/N 만큼만 내려가는 함수]
자연수 $N$에 대하여 $r = \tfrac{1}{2N + 1}$이라 하고, $\mathbb{R}$에서 $|x| \le r$이면 $f(x) = \tfrac{1}{2}x^2$, $|x| > r$이면 $f(x) = r|x| - \tfrac{1}{2}r^2$이라 합시다. 도함수는 $x$를 $[-r, r]$로 잘라 낸 값이므로 단조증가이고 $1$-립시츠입니다. 최소점은 $0$입니다. $h = 1$, $x_0 = 1$이면 $N$걸음 동안 매번 $r$씩 움직여 $x_N = (N + 1)r$이고 $f(x_N) = \tfrac{1}{2(2N + 1)}$입니다. (2)의 (ii)가 보장하는 값은 $\tfrac{1}{2N}$입니다. 상수는 두 배 남짓 차이 납니다. 그러나 걸음이 $1/L$일 때 모든 볼록함수에 통하는 상계를 적는 한, $\tfrac{1}{N}$을 $\tfrac{1}{N^2}$ 같은 더 빨리 줄어드는 식으로 바꿀 수는 없습니다.
:::

:::counterexample[볼록이 아니면 속도가 보장되지 않는다]
$\mathbb{R}$에서 $f(x) = x^2(1 + x^2)^{-1}$의 최소점은 $0$ 하나이고 $f'(x) = 2x(1 + x^2)^{-2}$입니다. $s = 1 + x^2$이라 하면 $f''(x) = (8 - 6s)s^{-3}$이고, $s \ge 1$에서 이 값의 절댓값은 $2$ 이하이므로 그래디언트는 $2$-립시츠입니다. $h = \tfrac{1}{2}$, $x_0 = 10$이라 합시다. $9 \le x \le 10$에서 한 걸음에 줄어드는 길이는 $x(1 + x^2)^{-2} \le \tfrac{10}{82^2} < \tfrac{1}{600}$입니다. 그래서 $500$걸음 뒤에도 $x_{500} > 9$이고 $f(x_{500}) > \tfrac{81}{82}$입니다. 볼록이었다면 (2)의 (ii)에 의해 $f(x_{500}) \le \tfrac{100}{500} = \tfrac{1}{5}$이어야 합니다.
:::

## 확인 질문

:::check[시작점이 이미 최소점이면]
$x_0$이 최소점이면 (2)의 (ii)는 무엇을 말합니까?

---

$x_* = x_0$으로 두면 오른쪽이 $0$이므로 모든 $N$에서 $f(x_N) = f(x_0)$입니다. 실제로 $\operatorname{grad} f(x_0) = 0_{\mathbb{R}^n}$이므로 점이 움직이지 않습니다. 상수함수에서는 모든 점이 최소점이므로 어디에서 시작해도 이렇게 됩니다.
:::

:::check[걸음이 2/L일 때]
(3)에서 $h = 2/L$을 허용하면 어느 결론이 살아남고 어느 결론이 깨집니까?

---

증명의 부등식에서 $h(\tfrac{2}{L} - h) = 0$이므로 최소점까지의 거리가 늘지 않는다는 결론은 살아남습니다. 그러나 $f(x) = \tfrac{L}{2}\lVert x \rVert^2$에서 $x_{k+1} = -x_k$이므로, $x_0 \ne 0_{\mathbb{R}^n}$이면 점들은 수렴하지 않습니다.
:::

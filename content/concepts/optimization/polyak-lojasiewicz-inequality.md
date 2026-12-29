---
title: 폴랴크–워야시에비치 부등식
title_en: The Polyak–Łojasiewicz Inequality
aliases: [폴랴크–워야시에비치 부등식, PŁ 부등식, 이차 성장, Polyak–Łojasiewicz inequality, PL inequality, quadratic growth]
kind: theorem
field: optimization
msc: ["90C26", "65K05"]
level: undergrad
summary: 그래디언트의 크기의 제곱이 함숫값과 하한의 차의 상수배 이상이라는 부등식을 정한다. 강볼록이면 이 부등식이 성립하고, 볼록이 아니어도 이 부등식만 있으면 경사하강법의 값이 등비수열로 줄고 점들이 최소점으로 수렴한다. 최소제곱 문제에서는 행렬의 열이 일차종속이어도 성립한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, strongly-convex-function, functions-with-lipschitz-gradient, minimizers-of-closed-convex-functions, gradient-descent, upper-bound-and-supremum, matrix, eigenvalue-and-eigenvector, linear-independence, triangle-inequality-for-norm, telescoping-sum, limit-of-absolute-value-and-square-root, cauchy-sequence-in-metric-space, convergence-and-completeness-of-rn, differentiable-implies-continuous-in-rn, continuity-preserves-convergence, lipschitz-map, limits-preserve-inequalities, epigraph-and-closed-convex-function, heine-borel-in-rn, matrix-product-properties, transpose, positive-definite-matrix, matrix-vector-product, spectral-theorem, orthonormal-basis, maximum-of-finite-set, least-squares-solution, gradient-descent-for-strongly-convex-functions]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "2 의 Definition 2.5 p.14, Proposition 2.7 과 증명 pp.15–16, 2 의 연습문제 Exercise 2.3 p.17, 3 Gradient descent: smooth case, Theorem 3.6 과 증명 p.21"
    checked: original
    note: "Definition 2.5 는 연속미분가능한 함수에 대하여 최솟값을 써서 정하고, 이 항목은 최소점이 있다고 가정하지 않으려고 값의 집합의 하한을 쓴다. (1)은 Proposition 2.7 의 1번, (3)은 Theorem 3.6 이다. (5)는 Proposition 2.7 의 2번이다. 출처는 기울기 흐름이 한 점으로 수렴한다고 가정하고 증명하며 그 가정을 없앨 수 있다고 적는다. 이 항목은 그래디언트가 립시츠라고 가정하고, 흐름 대신 (4)의 거리 어림에서 걸음을 0 으로 보내 증명한다. 강볼록함수와 선형사상의 합성에 관한 (6)은 전사인 사상과의 합성을 다루는 Exercise 2.3 과 이어진다. (4)와 (6)은 이 항목에서 증명을 썼다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 걸음 $h$의 경사하강법은 [[gradient-descent|경사하강법]]의 것이다.

**폴랴크–워야시에비치 부등식.** $f : \mathbb{R}^n \to \mathbb{R}$가 모든 점에서 미분가능하고 아래로 유계라 하고, 값의 집합 $\{f(x) : x \in \mathbb{R}^n\}$의 [[upper-bound-and-supremum|하한]]을 $m$이라 하자. $\mu$가 양수일 때, $f$가 **상수 $\mu$의 폴랴크–워야시에비치 부등식**(Polyak–Łojasiewicz inequality with constant $\mu$)을 만족하는 것은 정확히 모든 $x \in \mathbb{R}^n$에서
$$
\lVert \operatorname{grad} f(x) \rVert^2 \ge 2\mu\bigl(f(x) - m\bigr)
$$
일 때이다. $f$가 볼록이라거나 최소점을 갖는다고 가정하지 않는다.

다음이 성립한다. (2)–(5)에서 $f$는 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족하고 $m$은 위의 하한이다.

1. (강볼록이면 성립한다) $f : \mathbb{R}^n \to \mathbb{R}$가 모든 점에서 미분가능하고 $\mu$-강볼록이면, $f$는 아래로 유계이고 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족한다.
2. (그래디언트가 영벡터인 점) $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$인 것은 정확히 $x$가 $f$의 최소점일 때이다.
3. (값의 속도) $f$의 그래디언트가 $L$-립시츠이고 $0 < h \le 1/L$이며 $x_0, x_1, \dots$이 걸음 $h$의 경사하강법이면, $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &f(x_k) - m \\
   &\quad \le (1 - \mu h)^k\bigl(f(x_0) - m\bigr)
   \end{aligned}
   $$
   이다. $f$가 상수함수가 아니면 $\mu \le L$이고 따라서 $0 \le 1 - \mu h < 1$이다.
4. (점의 수렴) (3)의 가정 아래 $x_1, x_2, \dots$은 $f$의 어떤 최소점 $p$로 수렴하고, $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\lVert x_k - p \rVert^2 \\
   &\quad \le \tfrac{8}{\mu}(1 - \mu h)^k\bigl(f(x_0) - m\bigr)
   \end{aligned}
   $$
   이다. 특히 그래디언트가 립시츠이고 이 부등식을 만족하는 함수는 최소점을 갖는다.
5. (이차 성장) $f$의 그래디언트가 어떤 양수 $L$에 대하여 $L$-립시츠이면, 모든 $x \in \mathbb{R}^n$마다
   $$
   f(x) - m \ge \tfrac{\mu}{2}\lVert x - p \rVert^2
   $$
   인 $f$의 최소점 $p$가 있다.
6. (최소제곱) $l$이 자연수이고 $A$가 $l \times n$ [[matrix|행렬]], $b \in \mathbb{R}^l$이며 $f(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2$이라 하자. $O$는 영행렬이고 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다.
   - (i) $f$가 어떤 양수 $\mu$에 대하여 $\mu$-강볼록인 것은 정확히 $A$의 열들이 [[linear-independence|일차독립]]일 때이다.
   - (ii) $A \ne O$이면 $A^TA$는 양수인 고윳값을 갖는다. 그 가운데 가장 작은 것을 $\lambda$라 하면, 양수 $\mu$에 대하여 $f$가 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족하는 것은 정확히 $\mu \le \lambda$일 때이다.
   - (iii) $A = O$이면 $f$는 상수함수이고, 모든 양수 $\mu$에 대하여 상수 $\mu$의 폴랴크–워야시에비치 부등식을 만족한다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, $\mu$-strongly convex is as in the entry on strongly convex functions, the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient, minimizers are as in the entry on minimizers of closed convex functions, and gradient descent with step size $h$ is as in the entry on gradient descent.

**The Polyak–Łojasiewicz inequality.** Let $f : \mathbb{R}^n \to \mathbb{R}$ be differentiable at every point and bounded below, and let $m$ be the infimum of the set of values $\{f(x) : x \in \mathbb{R}^n\}$. For a positive number $\mu$, we say that $f$ satisfies the **Polyak–Łojasiewicz inequality with constant $\mu$** exactly when, for all $x \in \mathbb{R}^n$,
$$
\lVert \operatorname{grad} f(x) \rVert^2 \ge 2\mu\bigl(f(x) - m\bigr).
$$
We do not assume that $f$ is convex or that it has a minimizer.

The following hold. In (2)–(5), $f$ satisfies the Polyak–Łojasiewicz inequality with constant $\mu$ and $m$ is the infimum above.

1. (It holds for strongly convex functions) If $f : \mathbb{R}^n \to \mathbb{R}$ is differentiable at every point and $\mu$-strongly convex, then $f$ is bounded below and satisfies the Polyak–Łojasiewicz inequality with constant $\mu$.
2. (Points where the gradient is zero) $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$ exactly when $x$ is a minimizer of $f$.
3. (Rate for the values) If the gradient of $f$ is $L$-Lipschitz, $0 < h \le 1/L$, and $x_0, x_1, \dots$ is gradient descent with step size $h$, then for all integers $k \ge 0$
   $$
   \begin{aligned}
   &f(x_k) - m \\
   &\quad \le (1 - \mu h)^k\bigl(f(x_0) - m\bigr).
   \end{aligned}
   $$
   If $f$ is not constant, then $\mu \le L$, and hence $0 \le 1 - \mu h < 1$.
4. (Convergence of the points) Under the assumptions of (3), $x_1, x_2, \dots$ converges to some minimizer $p$ of $f$, and for all integers $k \ge 0$
   $$
   \begin{aligned}
   &\lVert x_k - p \rVert^2 \\
   &\quad \le \tfrac{8}{\mu}(1 - \mu h)^k\bigl(f(x_0) - m\bigr).
   \end{aligned}
   $$
   In particular, a function with Lipschitz gradient that satisfies this inequality has a minimizer.
5. (Quadratic growth) If the gradient of $f$ is $L$-Lipschitz for some positive number $L$, then for every $x \in \mathbb{R}^n$ there is a minimizer $p$ of $f$ with
   $$
   f(x) - m \ge \tfrac{\mu}{2}\lVert x - p \rVert^2.
   $$
6. (Least squares) Let $l$ be a natural number, $A$ an $l \times n$ matrix, $b \in \mathbb{R}^l$, and $f(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2$. $O$ is the zero matrix, and eigenvalues are as in the entry on eigenvalues and eigenvectors.
   - (i) $f$ is $\mu$-strongly convex for some positive number $\mu$ exactly when the columns of $A$ are linearly independent.
   - (ii) If $A \ne O$, then $A^TA$ has a positive eigenvalue. If $\lambda$ is the smallest of them, then for a positive number $\mu$, $f$ satisfies the Polyak–Łojasiewicz inequality with constant $\mu$ exactly when $\mu \le \lambda$.
   - (iii) If $A = O$, then $f$ is constant and satisfies the Polyak–Łojasiewicz inequality with constant $\mu$ for every positive number $\mu$.
:::

## 직관

골짜기로 내려가는 사람이 걱정하는 것은 아직 높은 곳인데 땅이 평평한 자리입니다. 그런 자리에서는 발밑의 기울기만 보고는 더 내려갈 수 있다는 것을 알 수 없습니다. 폴랴크–워야시에비치 부등식은 그런 자리가 없다는 약속입니다. 바닥보다 높이 있을수록 땅이 그만큼 더 가파릅니다.

이 약속은 땅이 그릇 모양이라고 말하지 않습니다. 중간에 볼록하지 않게 굽은 곳이 있어도 되고, 바닥이 한 점이 아니라 긴 골짜기여도 됩니다. 그래도 경사하강법은 남은 높이를 한 걸음에 $1 - \mu h$배 이하로 줄입니다. 한 걸음에 줄어드는 높이는 기울기의 제곱에 비례하는 양 이상이고, 기울기의 제곱은 남은 높이에 비례하는 양 이상이기 때문입니다.

바닥이 긴 골짜기인 대표적인 예가 (6)의 최소제곱입니다. 미지수가 식보다 많으면 같은 값을 주는 해가 여럿이어서 강볼록이 아닙니다. 그러나 골짜기를 따라가는 방향으로는 값이 변하지 않으므로 그 방향은 상관이 없고, 값이 변하는 방향 가운데 가장 완만한 것이 상수 $\lambda$를 정합니다.

## 증명

:::idea
(3)은 한 걸음의 감소량에 부등식을 넣은 것이다. (4)는 $f(x_k) - m$이 아니라 그 제곱근을 본다. 제곱근이 한 걸음에 줄어드는 양은 옮긴 거리의 상수배 이상이므로, 옮긴 거리를 모두 더해도 처음의 제곱근의 상수배를 넘지 않는다. (5)는 이 거리 어림에서 걸음을 $0$으로 보낸 것이다. (6)은 $A^TA$의 고유벡터로 된 정규직교 기저의 좌표로 두 변을 적는다.
:::

:::hint
(4)에서 $\delta_k = f(x_k) - m$이 양수일 때 $\sqrt{\delta_k} - \sqrt{\delta_{k+1}} \ge \tfrac{\delta_k - \delta_{k+1}}{2\sqrt{\delta_k}}$입니다. 분자에는 한 걸음의 감소량을, 분모에는 폴랴크–워야시에비치 부등식을 씁니다.
:::

:::hint
(6)에서 최소제곱 해 $p$를 잡고 $z = x - p$로 두면 $f(x) - m = \tfrac{1}{2}\lVert Az \rVert^2$이고 $\operatorname{grad} f(x) = A^TAz$입니다.
:::

:::proof
"강볼록 (n)"은 [[strongly-convex-function|강볼록 함수]], "하강 (n)"은 [[gradient-descent|경사하강법]]의 번호이다.

**(1).** 강볼록 (2)의 (iii)에 의해 모든 $x$, $y$에서 $f(y) \ge f(x) - \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2$이다. $x$를 하나 고정하면 $f$는 아래로 유계이다. 오른쪽은 값의 집합의 하계이므로 $m \ge f(x) - \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2$이고, 이것을 옮겨 적으면 된다.

**(2).** $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$이면 부등식에서 $f(x) \le m$이므로 $f(x) = m$이고 $x$는 최소점이다. 거꾸로 최소점의 그래디언트는 일계 최적성 조건과 법선 뿔의 (4)의 (i)과 (iii)에 의해 영벡터이다.

**(3).** $x \in \mathbb{R}^n$이라 하자. 하강 (1)을 $x$에서 시작하는 걸음 $1/L$의 첫 걸음에 쓰면 $m \le f(x) - \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2$이므로
$$
\begin{aligned}
2\mu\bigl(f(x) - m\bigr) &\le \lVert \operatorname{grad} f(x) \rVert^2 \\
&\le 2L\bigl(f(x) - m\bigr)
\end{aligned}
$$
이다. $f$가 상수함수가 아니면 $f(x) > m$인 $x$가 있으므로 $\mu \le L$이고, $0 < \mu h \le \mu/L \le 1$이다. 하강 (1)에 의해
$$
\begin{aligned}
&f(x_{k+1}) - m \\
&\quad \le f(x_k) - m \\
&\qquad - \tfrac{h}{2}\lVert \operatorname{grad} f(x_k) \rVert^2 \\
&\quad \le (1 - \mu h)\bigl(f(x_k) - m\bigr)
\end{aligned}
$$
이고, $1 - \mu h \ge 0$이므로 귀납법으로 결론을 얻는다. $f$가 상수함수이면 양변이 모두 $0$이다.

**(4).** $\delta_k = f(x_k) - m$, $c = 1 - \tfrac{Lh}{2}$로 두자. $h \le 1/L$이므로 $c \ge \tfrac{1}{2}$이다. 먼저 모든 $k$에서
$$
\begin{aligned}
&\sqrt{\delta_k} - \sqrt{\delta_{k+1}} \\
&\quad \ge c\sqrt{\tfrac{\mu}{2}}\,\lVert x_{k+1} - x_k \rVert
\end{aligned}
$$
임을 보인다. $\delta_k = 0$이면 $x_k$는 최소점이고 (2)에 의해 $x_{k+1} = x_k$이므로 양변이 $0$이다. $\delta_k > 0$이라 하고 $g = \operatorname{grad} f(x_k)$라 하자. 하강 (1)에 의해 $\delta_{k+1} \le \delta_k$이고 $\delta_k - \delta_{k+1} \ge ch\lVert g \rVert^2$이다. 폴랴크–워야시에비치 부등식에 의해 $\lVert g \rVert \ge \sqrt{2\mu\delta_k}$이고 $h\lVert g \rVert = \lVert x_{k+1} - x_k \rVert$이므로
$$
\begin{aligned}
&\sqrt{\delta_k} - \sqrt{\delta_{k+1}} \\
&\quad = \frac{\delta_k - \delta_{k+1}}{\sqrt{\delta_k} + \sqrt{\delta_{k+1}}} \\
&\quad \ge \frac{ch\lVert g \rVert^2}{2\sqrt{\delta_k}} \\
&\quad \ge \frac{c\sqrt{2\mu}}{2}\,\lVert x_{k+1} - x_k \rVert
\end{aligned}
$$
이고, $\tfrac{\sqrt{2\mu}}{2} = \sqrt{\tfrac{\mu}{2}}$이다.

$j > k$이면 [[triangle-inequality-for-norm|삼각부등식]]의 (5)와 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&c\sqrt{\tfrac{\mu}{2}}\,\lVert x_j - x_k \rVert \\
&\quad \le \sqrt{\delta_k} - \sqrt{\delta_j} \le \sqrt{\delta_k}
\end{aligned}
$$
이다. 곧 $j > k$이면
$$
\lVert x_j - x_k \rVert \le \frac{1}{c}\sqrt{\frac{2\delta_k}{\mu}}
$$
이다. 이것을 "두 점 어림"이라 부르자. (3)에 의해 $\delta_k$는 $0$으로 수렴하고(상수함수이면 늘 $0$이다) [[limit-of-absolute-value-and-square-root|제곱근의 극한]]의 (2)에 의해 그 오른쪽도 $0$으로 수렴하므로, $x_1, x_2, \dots$은 [[cauchy-sequence-in-metric-space|코시 수열]]이다. [[convergence-and-completeness-of-rn|ℝⁿ 의 수렴과 완비성]]의 (4)에 의해 어떤 점 $p$로 수렴한다. [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)와 [[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (2)에 의해 $f(x_k)$는 $f(p)$로 수렴하고, $\delta_k$가 $0$으로 수렴하므로 $f(p) = m$이다. 곧 $p$는 최소점이다.

두 점 어림에서 $k$를 고정하고 $j$를 키우면 $\lVert x_j - x_k \rVert$는 $\lVert p - x_k \rVert$로 수렴하므로([[lipschitz-map|립시츠 사상]]의 (6)의 (iii)), [[limits-preserve-inequalities|극한과 부등식]]의 (2)에 의해
$$
\lVert x_k - p \rVert \le \frac{1}{c}\sqrt{\frac{2\delta_k}{\mu}}
$$
이다. 이것을 "극한 어림"이라 부르자. $\tfrac{1}{c^2} \le 4$이므로 $\lVert x_k - p \rVert^2 \le \tfrac{8}{\mu}\delta_k$이고 (3)을 쓴다.

**(5).** $f$의 최소점 전체의 집합을 $S$라 하자. (4)에 의해 공집합이 아니고, $S = \{y : f(y) \le m\}$이므로 $f$의 연속과 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (2), (4)의 (i)에 의해 닫힌집합이다. $s \in S$를 하나 잡으면 $\{y \in S : \lVert y - x \rVert \le \lVert s - x \rVert\}$는 공집합이 아니고 닫혀 있고 유계이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)에 의해 이 집합에서, 따라서 $S$에서 $\lVert y - x \rVert$를 가장 작게 하는 점 $p$가 있다. $0 < h \le 1/L$인 모든 $h$에서, $x$에서 시작하는 걸음 $h$의 경사하강법의 극한을 $p_h$라 하면 $p_h \in S$이고, $k = 0$에서의 극한 어림에 의해
$$
\begin{aligned}
&\bigl(1 - \tfrac{Lh}{2}\bigr)\lVert x - p \rVert \\
&\quad \le \bigl(1 - \tfrac{Lh}{2}\bigr)\lVert x - p_h \rVert \\
&\quad \le \sqrt{\frac{2(f(x) - m)}{\mu}}
\end{aligned}
$$
이다. 양 끝에는 $p_h$가 없다. $h = \tfrac{1}{Li}$($i$는 자연수)로 두고 $i$를 키우면 $\lVert x - p \rVert \le \sqrt{2(f(x) - m)/\mu}$이다.

**(6)의 준비.** $B = A^TA$라 하자. [[matrix-product-properties|행렬의 곱의 성질]]과 [[transpose|전치행렬]]의 (1), (4)에 의해 $B$는 대칭행렬이고, 표준내적의 (4)에 의해 모든 $v \in \mathbb{R}^n$에서 $\langle Bv, v \rangle = \lVert Av \rVert^2 \ge 0$이다. 노름의 (5)에 의해
$$
\begin{aligned}
f(x) &= \tfrac{1}{2}\langle Bx, x \rangle - \langle A^Tb, x \rangle \\
&\quad + \tfrac{1}{2}\lVert b \rVert^2
\end{aligned}
$$
이므로, 일계 최적성 조건과 법선 뿔의 (1)의 (iv)에 의해 $f$는 모든 점에서 미분가능하고 $\operatorname{grad} f(x) = Bx - A^Tb$이다. $f \ge 0$이므로 $f$는 아래로 유계이다.

**(6)의 (i).** 강볼록 (6)의 (i)에 의해 그런 양수 $\mu$가 있는 것은 정확히 $B$가 [[positive-definite-matrix|양의 정부호]]일 때, 곧 영벡터가 아닌 모든 $v$에서 $\lVert Av \rVert^2 > 0$일 때이다. $Av$는 $A$의 열들에 $v$의 성분을 곱해 더한 것이므로([[matrix-vector-product|행렬과 벡터의 곱]]) 이것은 열들이 일차독립이라는 말이다.

**(6)의 (ii).** [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $B$의 고유벡터로 된 $\mathbb{R}^n$의 [[orthonormal-basis|정규직교 기저]] $v_1, \dots, v_n$이 있다. $Bv_i = \lambda_iv_i$라 하면 $\lambda_i = \langle Bv_i, v_i \rangle \ge 0$이다. $z \in \mathbb{R}^n$에 대하여 $\alpha_i = \langle z, v_i \rangle$라 하면 정규직교 기저의 (2), (3)에 의해 $Bz = \lambda_1\alpha_1v_1 + \cdots + \lambda_n\alpha_nv_n$이고
$$
\begin{aligned}
\lVert Bz \rVert^2 &= \lambda_1^2\alpha_1^2 + \cdots + \lambda_n^2\alpha_n^2, \\
\lVert Az \rVert^2 &= \langle Bz, z \rangle \\
&= \lambda_1\alpha_1^2 + \cdots + \lambda_n\alpha_n^2
\end{aligned}
$$
이다. $Bz = \nu z$이고 $z \ne 0_{\mathbb{R}^n}$이면 $\alpha_i \ne 0$인 $i$가 있고 그 $i$에서 $\lambda_i = \nu$이다. 곧 $B$의 고윳값은 모두 $\lambda_1, \dots, \lambda_n$ 가운데 있다. $A \ne O$이면 $Az \ne 0_{\mathbb{R}^l}$인 $z$가 있으므로 $\lambda_1, \dots, \lambda_n$이 모두 $0$일 수는 없다. 그래서 양수인 고윳값이 있고, 유한개이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 가장 작은 것 $\lambda$가 있다.

[[least-squares-solution|최소제곱 해]]의 (2)에 의해 $Ax = b$의 최소제곱 해 $p$가 있다. $p$는 $f$의 최소점이고 $m = f(p)$이며, 그 항목의 (1)의 (라)에 의해 $Bp = A^Tb$이다. $x \in \mathbb{R}^n$에 대하여 $z = x - p$라 하면 $\operatorname{grad} f(x) = Bz$이고, $\langle Az, Ap - b \rangle = \langle z, Bp - A^Tb \rangle = 0$이므로
$$
\begin{aligned}
f(x) &= \tfrac{1}{2}\lVert Az + (Ap - b) \rVert^2 \\
&= \tfrac{1}{2}\lVert Az \rVert^2 + m
\end{aligned}
$$
이다. 따라서 상수 $\mu$의 폴랴크–워야시에비치 부등식은 모든 $z$에서 $\lVert Bz \rVert^2 \ge \mu\lVert Az \rVert^2$이라는 말이다. $\mu \le \lambda$이면, 각 $i$에서 $\lambda_i = 0$이거나 $\lambda_i \ge \lambda \ge \mu$이므로 $\lambda_i^2 \ge \mu\lambda_i$이고 위의 두 식에서 부등식이 나온다. 거꾸로 부등식이 성립하면, $\lambda$에 속하는 고유벡터 $z$에서 $\lambda^2\lVert z \rVert^2 \ge \mu\lambda\lVert z \rVert^2$이므로 $\lambda \ge \mu$이다.

**(6)의 (iii).** $f(x) = \tfrac{1}{2}\lVert b \rVert^2 = m$이고 그래디언트는 영벡터이므로 양변이 $0$이다.
:::

## 예시와 반례

:::example[강볼록이 아닌 최소제곱 문제]
$\mathbb{R}^2$에서 $f(x) = \tfrac{1}{2}(x_1 + x_2 - 2)^2$은 $A$가 성분이 모두 $1$인 $1 \times 2$ 행렬이고 $b = 2$인 경우입니다. $A^TA$는 성분이 모두 $1$인 $2 \times 2$ 행렬이고 고윳값은 $0$과 $2$이므로 $\lambda = 2$입니다. 실제로 그래디언트는 두 성분이 모두 $x_1 + x_2 - 2$이므로 $\lVert \operatorname{grad} f(x) \rVert^2 = 2(x_1 + x_2 - 2)^2 = 4f(x)$로 등호입니다. 최소점은 직선 $x_1 + x_2 = 2$ 전체이고 $f$는 강볼록이 아닙니다. 걸음 $\tfrac{1}{2}$로 $(0, 0)$에서 시작하면 한 걸음에 $(1, 1)$에 닿습니다.
:::

:::example[볼록이 아닌데 부등식을 만족하는 함수]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{2}x^2 + 4x^2(1 + x^2)^{-1}$을 봅시다. 하한은 $f(0) = 0$입니다. $f'(x) = x\bigl(1 + 8(1 + x^2)^{-2}\bigr)$이므로 $|f'(x)| \ge |x|$이고, $f(x) \le \tfrac{1}{2}x^2 + 4x^2 = \tfrac{9}{2}x^2$입니다. 그래서 $f'(x)^2 \ge x^2 \ge \tfrac{2}{9}f(x)$이고, $\mu = \tfrac{1}{9}$로 부등식이 성립합니다. $s = 1 + x^2$이라 하면 $f''(x) = 1 + (32 - 24s)s^{-3}$이므로 $f''(1) = 1 - 2 = -1$이고 $f$는 볼록이 아닙니다. 또 $s \ge 1$에서 $32 - 24s \le 8 \le 8s^3$이고 $2s^3 - 24s + 32 = 2(s - 2)^2(s + 4) \ge 0$이므로 $-1 \le f''(x) \le 9$입니다. 그래디언트는 $9$-립시츠이고, 걸음 $\tfrac{1}{9}$의 경사하강법에서 값은 한 걸음에 $\tfrac{80}{81}$배 이하가 됩니다.
:::

:::counterexample[볼록이지만 부등식을 만족하지 않는 함수]
$\mathbb{R}$에서 $f(x) = \ln(1 + \exp(x))$는 볼록이고 값의 하한은 $0$입니다. $t = \exp(x)$라 하면 $f'(x) = t(1 + t)^{-1} \le t$이고, $\ln(1 + t) \ge t(1 + t)^{-1}$입니다. 상수 $\mu$로 부등식이 성립한다면 $t^2(1 + t)^{-2} \ge 2\mu t(1 + t)^{-1}$, 곧 모든 양수 $t$에서 $t(1 + t)^{-1} \ge 2\mu$이어야 합니다. $t$를 $0$에 가깝게 하면 거짓입니다. 이 함수에는 최소점도 없습니다.
:::

:::counterexample[평평한 꼭대기가 있으면 성립하지 않는다]
$\mathbb{R}$에서 $f(x) = (x^2 - 1)^2$의 하한은 $f(1) = 0$입니다. $f'(0) = 0$인데 $f(0) = 1$이므로 어떤 양수 $\mu$로도 부등식이 성립하지 않습니다. (2)가 말하듯이, 그래디언트가 영벡터이지만 최소점이 아닌 점이 하나라도 있으면 안 됩니다.
:::

## 확인 질문

:::check[상수함수]
$f$가 상수함수이면 어떤 $\mu$로 부등식이 성립합니까? (3)에서 상수함수를 뺀 까닭은 무엇입니까?

---

양변이 모두 $0$이므로 모든 양수 $\mu$로 성립합니다. 그래서 $\mu$가 $L$보다 클 수 있고, $\mu \le L$과 $0 \le 1 - \mu h$를 말할 수 없습니다. (3)의 부등식은 양변이 $0$이어서 그대로 참입니다.
:::

:::check[강볼록일 때의 두 속도]
$f$가 $\mu$-강볼록이고 그래디언트가 $L$-립시츠이며 $h = 1/L$이면, (3)과 [[gradient-descent-for-strongly-convex-functions|강볼록함수의 경사하강법]]의 (2)는 값의 차를 한 걸음에 몇 배씩 줄이는 상계를 줍니까?

---

(3)은 $1 - \tfrac{\mu}{L}$배, 뒤의 것은 $\bigl(1 - \tfrac{\mu}{L}\bigr)^2$배입니다. $\mu < L$이면 뒤의 것이 더 빨리 줄어듭니다. 대신 (3)은 볼록을 가정하지 않고, 앞에 붙는 수가 처음 값의 차 그대로입니다.
:::

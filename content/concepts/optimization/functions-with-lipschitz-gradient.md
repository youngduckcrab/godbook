---
title: 그래디언트가 립시츠인 함수
title_en: Functions with Lipschitz Gradient
aliases: [그래디언트가 립시츠인 함수, 하강 부등식, function with Lipschitz gradient, descent lemma, L-smooth function, cocoercivity]
kind: theorem
field: optimization
msc: ["90C25", "26B25"]
level: undergrad
summary: 그래디언트가 립시츠인 함수는 한 점의 접평면에서 거리의 제곱에 비례하는 양보다 더 벗어나지 않는다. ℝⁿ 전체의 볼록함수에서는 이 어림과 그래디언트의 립시츠를 포함한 다섯 조건이 서로 같은 말이다. 강볼록이기도 하면 두 상수를 함께 쓴 더 강한 부등식이 성립한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, strongly-convex-function, minimizers-of-closed-convex-functions, hessian-matrix, convex-set, lipschitz-map, self-adjoint-map, partial-derivative, cauchy-schwarz-inequality, derivative-and-monotonicity, quadratic-form, continuously-differentiable-map, jacobian-matrix, operator-norm, mean-value-inequality, convex-function, convex-function-examples, exponential-function, natural-logarithm, chain-rule, convexity-by-hessian]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.2 Gradient descent for smooth functions, 정의 p.266, Lemma 3.4 와 증명, (3.4), (3.5) p.267, Lemma 3.5 와 증명 p.268, (3.6) p.269, 3.4.2 Strongly convex and smooth functions, Lemma 3.11 과 증명 pp.278–279"
    checked: original
    note: "Lemma 3.4 는 공간 전체에서 (1)의 어림이고 적분으로 증명한다. (1)은 적분 대신 한 변수 함수의 도함수의 부호를 쓰고 정의역을 열린 볼록집합으로 넓힌다. Lemma 3.5 는 (3)의 (b)에서 (c)로 가는 길이고, 이 항목의 증명도 같은 점 z 를 쓴다. Lemma 3.11 은 (5)이고, 출처는 두 상수가 같은 경우를 괄호 안에 따로 적는다. 정의는 p.266 의 것과 같고, 출처는 연속미분가능한 함수에 대하여 적는다. (3.6)이 (3)의 (d)이다."
  - ref: chewi-lectures-on-optimization
    loc: "1.2 Preliminaries on convexity and smoothness, Definition 1.12, Proposition 1.13 과 (1.8) p.11, 3 Gradient descent: smooth case, Lemma 3.1 과 증명 p.18, 3 의 연습문제 Exercise 3.1 pp.22–23, Exercise 3.5 pp.23–24"
    checked: original
    note: "Definition 1.12 는 (3)의 (b)의 한쪽 부등식으로 정의하고, 볼록이면 그래디언트가 립시츠라는 것을 두 번 연속미분가능한 경우에 설명한 뒤 일반의 경우를 Exercise 3.1 로 미룬다. 그 연습문제가 (3)의 (b)에서 (c), (d), (a)로 가는 길을 일러 준다. Lemma 3.1 은 걸음의 크기가 1/L 이하일 때 (1)의 (ii)에서 얻는 감소이다. Exercise 3.5 는 아핀 함수들의 최댓값을 지수의 합의 로그로 바꾼 함수의 상수를 구하라는 문제이고, 그 로그는 (6)의 (ii)의 함수를 아핀 사상과 합성한 꼴이다."
  - ref: habring-convex-optimization
    loc: "2.2 Convex functions, Example 2.22 의 (i) p.26, 5 Proximal gradient methods, Lemma 5.10 과 증명 p.50"
    checked: original
    note: "Lemma 5.10 은 (1)의 위쪽 부등식을 연속미분가능한 함수에 대하여 적분으로 증명한다. Example 2.22 의 (i)은 (6)의 (ii)의 함수가 볼록이라고 적는다."
  - ref: optlib-lean
    loc: "Optlib/Function/Lsmooth.lean:146, 170, 410, 415"
    checked: original
    note: "공간 전체에서 정의된 함수에 대하여, 146행은 (1)의 (i)의 위쪽 부등식, 170행은 (4)의 왼쪽 부등식이다. 410행과 415행은 볼록함수에서 (3)의 (a)가 (d), (e)와 각각 같은 말이라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 헤세 행렬은 [[hessian-matrix|헤세 행렬]]의 것이다. $U \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 [[convex-set|볼록집합]]이고 $f : U \to \mathbb{R}$는 $U$의 모든 점에서 미분가능하며 $L$은 양수이다.

**그래디언트가 $L$-립시츠.** $x$를 $\operatorname{grad} f(x)$로 보내는 사상 $U \to \mathbb{R}^n$이 [[lipschitz-map|립시츠 사상]]의 뜻으로 $L$-립시츠일 때, 곧 모든 $x, y \in U$에서 $\lVert \operatorname{grad} f(x) - \operatorname{grad} f(y) \rVert \le L\lVert x - y \rVert$일 때 $f$의 그래디언트가 $L$-립시츠라 한다. $L$이 그런 상수 가운데 가장 작은 것이라는 뜻은 없다.

**그래디언트의 차.** 이 항목에서 $x, y \in U$에 대하여
$$
u(x, y) = \operatorname{grad} f(y) - \operatorname{grad} f(x)
$$
로 쓴다. $\mathbb{R}^n$의 벡터이다.

다음이 성립한다.

1. (한 점에서의 이차 어림) $x, y \in U$라 하자.
   - (i) $f$의 그래디언트가 $L$-립시츠이면
     $$
     \begin{aligned}
     &\bigl|f(y) - f(x) \\
     &\qquad - \langle \operatorname{grad} f(x), y - x \rangle\bigr| \\
     &\quad \le \tfrac{L}{2}\lVert y - x \rVert^2
     \end{aligned}
     $$
     이다. 그래디언트가 $L$-립시츠가 아니어도, $x$와 $y$를 잇는 선분 위의 모든 점 $w$에서 $\lVert \operatorname{grad} f(w) - \operatorname{grad} f(x) \rVert \le L\lVert w - x \rVert$이면 이 $x$, $y$에서 같은 부등식이 성립한다.
   - (ii) (그래디언트 반대로 움직이기) $f$의 그래디언트가 $L$-립시츠이고 $\eta$가 실수이며 $x^+ = x - \eta\operatorname{grad} f(x)$가 $U$에 들면
     $$
     \begin{aligned}
     f(x^+) &\le f(x) \\
     &\quad - \eta\bigl(1 - \tfrac{L\eta}{2}\bigr) \\
     &\qquad \cdot \lVert \operatorname{grad} f(x) \rVert^2
     \end{aligned}
     $$
     이다. 특히 $\eta = 1/L$이면 $f(x^+) \le f(x) - \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2$이다.
2. (헤세 행렬로 판정) $f$가 두 번 연속미분가능하다고 하자. $f$의 그래디언트가 $L$-립시츠인 것은 정확히 모든 $x \in U$와 $v \in \mathbb{R}^n$에서 $|\langle \operatorname{Hess} f(x)v, v \rangle| \le L\lVert v \rVert^2$일 때이다.
3. (볼록함수의 다섯 조건) $U = \mathbb{R}^n$이고 $f$가 볼록이라 하자. 다음 다섯은 서로 같은 말이다.
   - (a) $f$의 그래디언트가 $L$-립시츠이다.
   - (b) 모든 $x$, $y$에서 $f(y) \le f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \tfrac{L}{2}\lVert y - x \rVert^2$이다.
   - (c) 모든 $x$, $y$에서
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad + \tfrac{1}{2L}\lVert u(x, y) \rVert^2
     \end{aligned}
     $$
     이다.
   - (d) 모든 $x$, $y$에서
     $$
     \begin{aligned}
     &\langle u(x, y), y - x \rangle \\
     &\quad \ge \tfrac{1}{L}\lVert u(x, y) \rVert^2
     \end{aligned}
     $$
     이다.
   - (e) $x$에서의 값이 $\tfrac{L}{2}\lVert x \rVert^2 - f(x)$인 함수는 볼록이다.
4. (최소점 둘레) $U = \mathbb{R}^n$이고 $f$의 그래디언트가 $L$-립시츠이며 $p$가 $f$의 최소점이면, 모든 $x$에서
   $$
   \begin{aligned}
   \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2 &\le f(x) - f(p) \\
   &\le \tfrac{L}{2}\lVert x - p \rVert^2
   \end{aligned}
   $$
   이다. $f$가 볼록이라고 가정하지 않는다.
5. (강볼록이기도 한 경우) $U = \mathbb{R}^n$이고 $f$가 $\mu$-강볼록이며 $f$의 그래디언트가 $L$-립시츠이면, $\mu \le L$이고 모든 $x$, $y$에서
   $$
   \begin{aligned}
   &\langle u(x, y), y - x \rangle \\
   &\quad \ge \tfrac{\mu L}{\mu + L}\lVert y - x \rVert^2 \\
   &\qquad + \tfrac{1}{\mu + L}\lVert u(x, y) \rVert^2
   \end{aligned}
   $$
   이다.
6. (예)
   - (i) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]], $b \in \mathbb{R}^n$이고 $c$가 실수이면, $\mathbb{R}^n$에서 $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$의 그래디언트가 $L$-립시츠인 것은 정확히 모든 $v$에서 $|\langle Av, v \rangle| \le L\lVert v \rVert^2$일 때이다.
   - (ii) $\mathbb{R}^n$에서 $f(x) = \ln\bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)$은 볼록이고 그래디언트가 $1$-립시츠이다.
   - (iii) $\mathbb{R}$에서 $x^4$의 그래디언트는 어떤 $L$에 대해서도 $L$-립시츠가 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, $\mu$-strongly convex is as in the entry on strongly convex functions, minimizers are as in the entry on minimizers of closed convex functions, and the Hessian matrix is as in its own entry. $U \subseteq \mathbb{R}^n$ is a nonempty open convex set, $f : U \to \mathbb{R}$ is differentiable at every point of $U$, and $L$ is a positive number.

**$L$-Lipschitz gradient.** When the map $U \to \mathbb{R}^n$ sending $x$ to $\operatorname{grad} f(x)$ is $L$-Lipschitz in the sense of the entry on Lipschitz maps, that is, when $\lVert \operatorname{grad} f(x) - \operatorname{grad} f(y) \rVert \le L\lVert x - y \rVert$ for all $x, y \in U$, we say that the gradient of $f$ is $L$-Lipschitz. This does not say that $L$ is the smallest such constant.

**Difference of gradients.** In this entry, for $x, y \in U$ we write
$$
u(x, y) = \operatorname{grad} f(y) - \operatorname{grad} f(x).
$$
This is a vector in $\mathbb{R}^n$.

The following hold.

1. (Quadratic estimate at a point) Let $x, y \in U$.
   - (i) If the gradient of $f$ is $L$-Lipschitz, then
     $$
     \begin{aligned}
     &\bigl|f(y) - f(x) \\
     &\qquad - \langle \operatorname{grad} f(x), y - x \rangle\bigr| \\
     &\quad \le \tfrac{L}{2}\lVert y - x \rVert^2.
     \end{aligned}
     $$
     Even if the gradient is not $L$-Lipschitz, the same inequality holds for these $x$, $y$ provided $\lVert \operatorname{grad} f(w) - \operatorname{grad} f(x) \rVert \le L\lVert w - x \rVert$ for all points $w$ on the segment joining $x$ and $y$.
   - (ii) (Moving against the gradient) If the gradient of $f$ is $L$-Lipschitz, $\eta$ is real and $x^+ = x - \eta\operatorname{grad} f(x)$ lies in $U$, then
     $$
     \begin{aligned}
     f(x^+) &\le f(x) \\
     &\quad - \eta\bigl(1 - \tfrac{L\eta}{2}\bigr) \\
     &\qquad \cdot \lVert \operatorname{grad} f(x) \rVert^2.
     \end{aligned}
     $$
     In particular, for $\eta = 1/L$, $f(x^+) \le f(x) - \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2$.
2. (Criterion by the Hessian matrix) Let $f$ be twice continuously differentiable. The gradient of $f$ is $L$-Lipschitz exactly when $|\langle \operatorname{Hess} f(x)v, v \rangle| \le L\lVert v \rVert^2$ for all $x \in U$ and $v \in \mathbb{R}^n$.
3. (Five conditions for convex functions) Let $U = \mathbb{R}^n$ and let $f$ be convex. The following five are equivalent.
   - (a) The gradient of $f$ is $L$-Lipschitz.
   - (b) $f(y) \le f(x) + \langle \operatorname{grad} f(x), y - x \rangle + \tfrac{L}{2}\lVert y - x \rVert^2$ for all $x$, $y$.
   - (c) For all $x$, $y$,
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad + \tfrac{1}{2L}\lVert u(x, y) \rVert^2.
     \end{aligned}
     $$
   - (d) For all $x$, $y$,
     $$
     \begin{aligned}
     &\langle u(x, y), y - x \rangle \\
     &\quad \ge \tfrac{1}{L}\lVert u(x, y) \rVert^2.
     \end{aligned}
     $$
   - (e) The function whose value at $x$ is $\tfrac{L}{2}\lVert x \rVert^2 - f(x)$ is convex.
4. (Around a minimizer) If $U = \mathbb{R}^n$, the gradient of $f$ is $L$-Lipschitz and $p$ is a minimizer of $f$, then for all $x$
   $$
   \begin{aligned}
   \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2 &\le f(x) - f(p) \\
   &\le \tfrac{L}{2}\lVert x - p \rVert^2.
   \end{aligned}
   $$
   Convexity of $f$ is not assumed.
5. (When $f$ is also strongly convex) If $U = \mathbb{R}^n$, $f$ is $\mu$-strongly convex and the gradient of $f$ is $L$-Lipschitz, then $\mu \le L$ and for all $x$, $y$
   $$
   \begin{aligned}
   &\langle u(x, y), y - x \rangle \\
   &\quad \ge \tfrac{\mu L}{\mu + L}\lVert y - x \rVert^2 \\
   &\qquad + \tfrac{1}{\mu + L}\lVert u(x, y) \rVert^2.
   \end{aligned}
   $$
6. (Examples)
   - (i) If $A$ is a symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$ and $c$ is real, then the gradient of $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$ on $\mathbb{R}^n$ is $L$-Lipschitz exactly when $|\langle Av, v \rangle| \le L\lVert v \rVert^2$ for all $v$.
   - (ii) On $\mathbb{R}^n$, $f(x) = \ln\bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)$ is convex and its gradient is $1$-Lipschitz.
   - (iii) On $\mathbb{R}$, the gradient of $x^4$ is not $L$-Lipschitz for any $L$.
:::

## 직관

강볼록이 "적어도 이만큼은 휘어 있다"는 말이라면, 그래디언트가 립시츠라는 것은 "이만큼보다 더 휘지는 않는다"는 말입니다. 한 점에서 접평면을 그리면 그래프는 접평면을 중심으로 위아래 이차함수 $\tfrac{L}{2}\lVert y - x \rVert^2$ 사이에 끼어 있습니다. (1)의 이 어림 덕분에 $x$에서의 값과 기울기만 보고도 옆으로 움직인 뒤의 값을 보장할 수 있습니다. (ii)가 그 첫 쓰임입니다. 위쪽 이차함수가 가장 작아지는 자리까지 가면 실제 함숫값은 적어도 이차함수가 약속한 만큼 줄어 있습니다.

(3)에서 눈에 띄는 것은 (c)와 (d)입니다. 볼록함수에서는 두 점의 그래디언트가 다르면 그 차이만큼 그래프가 접평면에서 반드시 떨어져 있습니다. 까닭은 이렇습니다. $x$에서의 접평면은 그래프를 아래에서 받칩니다. $y$에서의 기울기가 접평면의 기울기와 많이 다르면, $y$에서 조금 움직여 그래프와 접평면의 틈을 꽤 줄일 수 있습니다. 그런데 틈은 줄어든 뒤에도 $0$ 이상이어야 하므로, 처음부터 그만큼은 벌어져 있어야 합니다.

$\mu$-강볼록이고 그래디언트가 $L$-립시츠인 함수는 두 이차함수 사이에 끼어 있고, 비 $L/\mu$가 $1$에 가까울수록 이차함수를 닮습니다. (5)는 (d)와 강볼록의 부등식을 한꺼번에 담은 것입니다.

## 증명

:::idea
(1)은 선분 위의 한 변수 함수에서 $\tfrac{L}{2}s^2\lVert y - x \rVert^2$을 빼면 단조감소라는 것을 쓴다. (3)은 (a), (b), (c), (d)를 차례로 돌아 (a)로 오고, (b)와 (e)는 같은 부등식을 옮겨 적은 것이다. (b)에서 (c)로 갈 때는 $y$에서 그래디언트의 차만큼 움직인 점 $z$를 사이에 끼운다. (5)는 $f$에서 $\tfrac{\mu}{2}\lVert x \rVert^2$을 뺀 함수에 (3)을 상수 $L - \mu$로 쓴다.
:::

:::hint
(3)의 (b)에서 (c)로 갈 때 $z = y - \tfrac{1}{L}\bigl(\operatorname{grad} f(y) - \operatorname{grad} f(x)\bigr)$로 두고 $f(z)$를 아래에서는 $x$의 접평면으로, 위에서는 $y$에서의 (b)로 막아 봅니다.
:::

:::proof
"일계 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 번호이다.

**(1)의 (i).** 둘째 문장의 가정만 쓴다. $v = y - x$, $\varphi(s) = f(x + sv)$로 두자($0 \le s \le 1$). 일계 (1)의 (i)과 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $\varphi$는 $[0, 1]$에서 미분가능하고 $\varphi'(s) = \langle \operatorname{grad} f(x + sv), v \rangle$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 가정에 의해
$$
\begin{aligned}
&|\varphi'(s) - \varphi'(0)| \\
&\quad = |\langle u(x, x + sv), v \rangle| \\
&\quad \le \lVert u(x, x + sv) \rVert\,\lVert v \rVert \\
&\quad \le Ls\lVert v \rVert^2
\end{aligned}
$$
이다. $\psi(s) = \varphi(s) - \varphi(0) - s\varphi'(0) - \tfrac{L}{2}s^2\lVert v \rVert^2$이면 $\psi'(s) = \varphi'(s) - \varphi'(0) - Ls\lVert v \rVert^2 \le 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $\psi(1) \le \psi(0) = 0$이다. 이것이 절댓값을 푼 위쪽 부등식이다. $-f$의 그래디언트는 $-\operatorname{grad} f$이고 같은 가정을 만족하므로, 위쪽 부등식을 $-f$에 쓰면 아래쪽 부등식을 얻는다.

**(1)의 (ii).** (i)의 $y$에 $x^+$를 넣는다. $x^+ - x = -\eta\operatorname{grad} f(x)$이므로 $f(x^+) \le f(x) - \eta\lVert \operatorname{grad} f(x) \rVert^2 + \tfrac{L}{2}\eta^2\lVert \operatorname{grad} f(x) \rVert^2$이다.

**(2).** 그래디언트가 $L$-립시츠라 하고 $x \in U$, $v \in \mathbb{R}^n$이라 하자. $x + sv \in U$인 $0$ 둘레의 열린구간에서 $\varphi(s) = f(x + sv)$로 두면, 헤세 행렬의 (4)에 의해 $\varphi''(0) = \langle \operatorname{Hess} f(x)v, v \rangle$이다. $s \ne 0$에서 $|(\varphi'(s) - \varphi'(0))s^{-1}| \le L\lVert v \rVert^2$이므로 극한도 그렇다.

거꾸로 오른쪽 조건이 성립한다고 하자. 먼저 $B$가 대칭행렬이고 모든 $v$에서 $|\langle Bv, v \rangle| \le L\lVert v \rVert^2$이면 모든 $v$에서 $\lVert Bv \rVert \le L\lVert v \rVert$임을 보인다. $\lVert a \rVert = \lVert w \rVert = 1$이면 [[quadratic-form|쌍선형 형식과 이차형식]]의 (4)의 (iv)와 노름의 (7)에 의해
$$
\begin{aligned}
&\langle Ba, w \rangle \\
&= \tfrac{1}{4}\langle B(a + w), a + w \rangle \\
&\quad - \tfrac{1}{4}\langle B(a - w), a - w \rangle \\
&\le \tfrac{L}{4}\bigl(\lVert a + w \rVert^2 + \lVert a - w \rVert^2\bigr) \\
&= L
\end{aligned}
$$
이다. $Ba \ne 0_{\mathbb{R}^n}$일 때 $w = \lVert Ba \rVert^{-1}Ba$로 두면 $\lVert Ba \rVert \le L$이고, $v = \lVert v \rVert a$로 쓰면 된다. $\operatorname{Hess} f(x)$는 헤세 행렬의 (2)에 의해 대칭이다. $x$를 $\operatorname{grad} f(x)$로 보내는 사상은 성분이 $\partial_\ell f$이므로 헤세 행렬의 (1)과 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 연속미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 그 전미분의 행렬은 $(\ell, m)$ 성분이 $\partial_m\partial_\ell f(x)$인 행렬, 곧 $\operatorname{Hess} f(x)$이다. 이 전미분의 [[operator-norm|연산자 노름]]은 방금 본 것과 연산자 노름의 (2)에 의해 $L$ 이하이므로, $U$가 볼록인 것과 [[mean-value-inequality|평균값 부등식]]의 (1)에 의해 그래디언트는 $L$-립시츠이다.

**(3).** (a)이면 (b)인 것은 (1)이다.

(b)이면 (c)이다. $x$, $y$에 대하여 $d = u(x, y)$, $z = y - \tfrac{1}{L}d$로 두자. 일계 (2)의 (i)과 (b)에 의해
$$
\begin{aligned}
&f(x) + \langle \operatorname{grad} f(x), z - x \rangle \\
&\quad \le f(z) \\
&\quad \le f(y) + \langle \operatorname{grad} f(y), z - y \rangle \\
&\qquad + \tfrac{L}{2}\lVert z - y \rVert^2
\end{aligned}
$$
이다. $z - x = (y - x) + (z - y)$이고 $z - y = -\tfrac{1}{L}d$이므로
$$
\begin{aligned}
f(y) &\ge f(x) + \langle \operatorname{grad} f(x), y - x \rangle \\
&\quad - \langle d, z - y \rangle - \tfrac{L}{2}\lVert z - y \rVert^2 \\
&= f(x) + \langle \operatorname{grad} f(x), y - x \rangle \\
&\quad + \tfrac{1}{L}\lVert d \rVert^2 - \tfrac{1}{2L}\lVert d \rVert^2
\end{aligned}
$$
이고, 이것이 (c)이다.

(c)이면 (d)이다. (c)의 부등식과 거기서 $x$, $y$를 바꾼 부등식을 더한다. (d)이면 (a)이다. (d)와 코시–슈바르츠 부등식에 의해 $\tfrac{1}{L}\lVert d \rVert^2 \le \lVert d \rVert\,\lVert y - x \rVert$이고, $d \ne 0_{\mathbb{R}^n}$이면 $\lVert d \rVert$로 나눈다.

(b)와 (e)는 같은 말이다. $k(x) = \tfrac{L}{2}\lVert x \rVert^2 - f(x)$의 그래디언트는 $Lx - \operatorname{grad} f(x)$이다. 노름의 (5)에 의해
$$
\begin{aligned}
&k(y) - k(x) - \langle \operatorname{grad} k(x), y - x \rangle \\
&\quad = \tfrac{L}{2}\lVert y - x \rVert^2 - f(y) + f(x) \\
&\qquad + \langle \operatorname{grad} f(x), y - x \rangle
\end{aligned}
$$
이고, 일계 (2)의 (ii)에 의해 $k$가 볼록인 것은 정확히 이 값이 늘 $0$ 이상일 때이다.

**(4).** (1)의 (ii)에서 $\eta = 1/L$이면 $f(p) \le f(x^+) \le f(x) - \tfrac{1}{2L}\lVert \operatorname{grad} f(x) \rVert^2$이다. 일계 (4)의 (i)과 (iii)에 의해 $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$이므로, 오른쪽 부등식은 점 $p$와 $x$에 쓴 (1)의 (i)이다.

**(5).** $\delta = y - x$, $d = u(x, y)$로 쓰자. 강볼록 함수의 (2)의 (ii)와 코시–슈바르츠 부등식에 의해 $\mu\lVert \delta \rVert^2 \le \langle d, \delta \rangle \le L\lVert \delta \rVert^2$이고, $\delta \ne 0_{\mathbb{R}^n}$인 두 점이 있으므로 $\mu \le L$이다.

$h(x) = f(x) - \tfrac{\mu}{2}\lVert x \rVert^2$은 강볼록 함수의 (1)에 의해 볼록이고, 두 점에서의 그래디언트의 차는 $d - \mu\delta$이다. (3)의 (e)에 의해 $\tfrac{L}{2}\lVert x \rVert^2 - f(x) = \tfrac{L - \mu}{2}\lVert x \rVert^2 - h(x)$도 볼록이다.

$\mu < L$이면 $h$와 상수 $L - \mu$에 대하여 (3)의 (e)가 성립하므로 (d)도 성립한다. 양쪽에 $L - \mu$를 곱하면
$$
\begin{aligned}
&(L - \mu)\bigl(\langle d, \delta \rangle - \mu\lVert \delta \rVert^2\bigr) \\
&\quad \ge \lVert d \rVert^2 - 2\mu\langle d, \delta \rangle + \mu^2\lVert \delta \rVert^2
\end{aligned}
$$
이다. 정리하면 $(L + \mu)\langle d, \delta \rangle \ge \lVert d \rVert^2 + \mu L\lVert \delta \rVert^2$이고, $L + \mu$로 나눈 것이 결론이다.

$\mu = L$이면 $h$와 $-h$가 모두 볼록이므로 [[convex-function|볼록함수]]의 (6)에 의해 $h$는 아핀 함수이고 그 그래디언트는 모든 점에서 같다. 곧 $d = \mu\delta$이고, 결론의 두 쪽은 모두 $\mu\lVert \delta \rVert^2$이다.

**(6)의 (i).** 이 함수의 그래디언트는 $Ax + b$이고 두 점에서의 차는 $A(y - x)$이다. $L$-립시츠이면 코시–슈바르츠 부등식에 의해 $|\langle Av, v \rangle| \le \lVert Av \rVert\,\lVert v \rVert \le L\lVert v \rVert^2$이고, 거꾸로는 (2)의 증명에서 $B = A$로 둔 것이다.

**(6)의 (ii).** 볼록은 [[convex-function-examples|볼록함수의 예]]의 (2)의 (i)이다. $S(x) = \exp(x_1) + \cdots + \exp(x_n)$, $\pi_i(x) = \exp(x_i)S(x)^{-1}$로 두면 $\pi_i(x) > 0$이고 $\pi_1(x) + \cdots + \pi_n(x) = 1$이다. [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 도함수, [[chain-rule|연쇄법칙]], 편도함수의 (5)에 의해 $\partial_i f = \pi_i$이고, $\partial_j\pi_i$는 $j = i$이면 $\pi_i - \pi_i^2$, $j \ne i$이면 $-\pi_i\pi_j$이다. 이들은 연속이므로 $f$는 두 번 연속미분가능하고
$$
\begin{aligned}
&\langle \operatorname{Hess} f(x)v, v \rangle \\
&\quad = \pi_1v_1^2 + \cdots + \pi_nv_n^2 \\
&\qquad - (\pi_1v_1 + \cdots + \pi_nv_n)^2
\end{aligned}
$$
이다. $\pi_i \le 1$이므로 이 값은 $\lVert v \rVert^2$ 이하이고, $f$가 볼록이므로 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $0$ 이상이다. (2)를 쓴다.

**(6)의 (iii).** $x^4$의 도함수는 $4x^3$이고, $0$과 $y > 0$에서의 차 $4y^3$이 $Ly$ 이하라면 $4y^2 \le L$이다. 이것은 $y$가 크면 거짓이다.
:::

## 예시와 반례

:::example[이차함수에서 다섯 조건 보기]
$\mathbb{R}^2$에서 $f(x) = x_1^2 + 3x_2^2$의 그래디언트는 $(2x_1, 6x_2)$이고 $L = 6$이면 $L$-립시츠입니다. $y - x = \delta$라 하면 (d)의 왼쪽은 $2\delta_1^2 + 6\delta_2^2$, 오른쪽은 $\tfrac{1}{6}(4\delta_1^2 + 36\delta_2^2) = \tfrac{2}{3}\delta_1^2 + 6\delta_2^2$입니다. $\delta$가 가장 많이 휜 방향 $(0, 1)$을 따라가면 등호입니다. (5)에서는 $\mu = 2$이고 오른쪽은 $\tfrac{12}{8}(\delta_1^2 + \delta_2^2) + \tfrac{1}{8}(4\delta_1^2 + 36\delta_2^2) = 2\delta_1^2 + 6\delta_2^2$이므로 모든 $\delta$에서 등호입니다.
:::

:::example[한 걸음에 바닥에 닿는 경우와 그렇지 않은 경우]
$f(x) = \tfrac{L}{2}\lVert x \rVert^2$이면 $x - \tfrac{1}{L}\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$이므로 (1)의 (ii)의 한 걸음으로 최소점에 닿고, 부등식은 등호입니다. 위의 $x_1^2 + 3x_2^2$에서 $L = 6$이면 $x = (1, 1)$은 $(\tfrac{2}{3}, 0)$으로 갑니다. 값은 $4$에서 $\tfrac{4}{9}$로 줄고, 보장된 값은 $4 - \tfrac{1}{12}(4 + 36) = \tfrac{2}{3}$입니다.
:::

:::counterexample[볼록이 아니면 한쪽 어림만으로는 모자란다]
$\mathbb{R}$에서 $f(x) = -x^2$과 $L = 1$을 봅시다. $f(y) - f(x) - f'(x)(y - x) = -(y - x)^2$이므로 (3)의 (b)는 성립합니다. 그러나 $f'(x) = -2x$는 $1$-립시츠가 아닙니다. (3)에서 볼록이라는 가정을 뺄 수 없습니다. (1)의 (i)처럼 양쪽을 다 어림하면 $(y - x)^2 \le \tfrac{1}{2}(y - x)^2$이 되어 $x \ne y$에서 거짓입니다.
:::

## 확인 질문

:::check[일차함수]
$f(x) = \langle b, x \rangle$의 그래디언트는 어떤 $L$에 대하여 $L$-립시츠입니까? (3)의 (c)는 무엇을 말합니까?

---

그래디언트가 상수 $b$이므로 모든 양수 $L$에 대하여 그렇습니다. (c)는 그래디언트의 차가 영벡터이므로 $f(y) \ge f(x) + \langle b, y - x \rangle$이고, 이것은 등호로 성립합니다.
:::

:::check[걸음의 크기]
(1)의 (ii)에서 $\operatorname{grad} f(x) \ne 0_{\mathbb{R}^n}$일 때 값이 줄어드는 것이 보장되는 $\eta$의 범위는 어디입니까? 보장되는 양이 가장 큰 $\eta$는 얼마입니까?

---

$\eta(1 - \tfrac{L\eta}{2}) > 0$인 범위, 곧 $0 < \eta < 2/L$입니다. 이 이차식은 $\eta = 1/L$에서 가장 크고 그 값은 $\tfrac{1}{2L}$입니다. 이 범위 밖에서도 함수에 따라 값이 줄어들 수는 있지만 (1)이 보장하지는 않습니다.
:::

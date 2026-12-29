---
title: 강볼록 함수
title_en: Strongly Convex Functions
aliases: [강볼록 함수, "μ-강볼록", strongly convex function, strong convexity, quadratic growth]
kind: definition
field: optimization
msc: ["26B25", "90C25"]
level: undergrad
summary: 볼록 부등식의 오른쪽에서 두 점의 거리의 제곱에 비례하는 양을 빼도 성립하는 함수를 강볼록 함수라 한다. 이차함수를 빼도 볼록이라는 말과 같고, 그래디언트와 헤세 행렬로 판정할 수 있다. 에피그래프가 닫혀 있으면 최소점이 정확히 하나 있고, 함숫값은 그 점에서 거리의 제곱 이상으로 커진다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions, first-order-optimality-and-normal-cone, hessian-matrix, self-adjoint-map, positive-definite-matrix, matrix, second-partial-derivatives, convexity-by-hessian, open-ball, heine-borel-in-rn, rayleigh-quotient, convex-function-examples, convexity-by-derivatives, exponential-function]
sources:
  - ref: chewi-lectures-on-optimization
    loc: "1.2 Preliminaries on convexity and smoothness, Definition 1.5, Proposition 1.6 과 증명 pp.8–9, Lemma 1.10, Corollary 1.11 p.10, Exercise 1.1 p.11, 2 Gradient flow, Definition 2.5 p.14, Proposition 2.7 과 증명 p.15"
    checked: original
    note: "정의는 Definition 1.5 의 부등식이다. 출처는 상수가 0 인 경우도 한 이름으로 부르고 양수일 때를 강볼록이라 하며, 이 항목은 양수일 때만 정의한다. Proposition 1.6 은 정의역이 공간 전체이고 연속미분가능한 함수의 동치를 적분으로 증명한다. (2)와 (3)은 정의역을 볼록집합으로 넓히고 이차함수를 뺀 볼록함수의 판정으로 옮겨 증명한다. Corollary 1.11 은 연속미분가능한 경우의 최소점의 존재와 유일성이다. (4)는 미분가능을 쓰지 않고 증명한다. (2)의 (iii)의 마지막 부등식은 Proposition 2.7 의 1 이고, 출처는 이것을 Definition 2.5 의 폴랴크–워야시에비치 부등식이라 부른다. 출처는 최소점을 넣고 내적을 노름의 곱으로 눌러 증명하고, (iii)은 완전제곱으로 모든 점에서의 부등식을 먼저 얻는다. Proposition 2.7 의 2 는 폴랴크–워야시에비치 부등식에서 (4)의 (i)과 같은 성장 부등식을 얻는다. (4)의 (i)은 강볼록에서 직접 얻는다. Exercise 1.1 은 이차함수에서 정의의 부등식이 등호로 성립한다는 것을 계산하는 문제이다."
  - ref: habring-convex-optimization
    loc: "2.2 Convex functions, (2.22) p.20, Theorem 2.28 p.29"
    checked: original
    note: "(2.22)는 정의의 부등식이다. Theorem 2.28 은 이차함수를 뺀 함수의 볼록, 일계 조건, 이계 조건의 세 동치를 적고 증명을 연습으로 남긴다. 첫 줄의 이차함수의 계수는 1/2 로, 둘째 줄의 이차항의 계수는 μ/2 로 적혀 있다. (1)은 (2.22)의 상수에 맞추어 μ/2 로 적는다."
  - ref: bubeck-convex-optimization
    loc: "3.4 Strong convexity, (3.13) 과 그 아래 문단 p.276"
    checked: original
    note: "(2)의 (ii)의 (b)와 같은 부등식을 정의로 삼고, 이차함수를 뺀 함수가 볼록인 것과 같은 말이라고 적는다. 같은 문단은 일차함수에는 휘어짐이 없어 상수가 0 이라고 적는다. 반례 '일차함수는 강볼록이 아니다'가 같은 대상이다."
  - ref: optlib-lean
    loc: "Optlib/Convex/StronglyConvex.lean:49, 157, 161"
    checked: original
    note: "49행은 강볼록 함수의 최소점이 많아야 하나라는 것으로 (4)의 (i)의 마지막 문장이다. 157행은 (2)의 (ii)의 (a)와 (c)가 같은 말이라는 것이고, 161행은 (2)의 (i)의 부등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 함수이며 $\mu$는 양수이다. 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이고, $\operatorname{epi} f$는 [[epigraph-and-closed-convex-function|에피그래프]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, 두 번 연속미분가능과 $\operatorname{Hess} f$는 [[hessian-matrix|헤세 행렬]]의 것이다.

**강볼록 함수.** $f$가 **$\mu$-강볼록**($\mu$-strongly convex)인 것은 정확히, 모든 $x, y \in K$와 $0 \le t \le 1$인 모든 실수 $t$에서
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad \le (1 - t)f(x) + tf(y) \\
&\qquad - \tfrac{\mu}{2}\,t(1 - t)\lVert x - y \rVert^2
\end{aligned}
$$
일 때이다. 어떤 양수 $\mu$에 대하여 $\mu$-강볼록인 함수를 **강볼록 함수**(strongly convex function)라 한다. 평면곡선의 강볼록 곡선과는 다른 말이다.

다음이 성립한다.

1. (볼록과의 관계) $f$가 $\mu$-강볼록인 것은 정확히 $x$에서의 값이 $f(x) - \tfrac{\mu}{2}\lVert x \rVert^2$인 함수가 $K$에서 볼록일 때이다. $\mu$-강볼록인 함수는 순볼록이고, $0 < \mu' \le \mu$인 모든 $\mu'$에 대하여 $\mu'$-강볼록이다.
2. (그래디언트로 판정) $U$가 $K$를 포함하는 열린집합이고 $f : U \to \mathbb{R}$라 하자.
   - (i) $f|_K$가 $\mu$-강볼록이고 $f$가 $x \in K$에서 미분가능하면 모든 $y \in K$에서
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad + \tfrac{\mu}{2}\lVert y - x \rVert^2
     \end{aligned}
     $$
     이다.
   - (ii) $f$가 $K$의 모든 점에서 미분가능하면 다음 셋은 서로 같은 말이다. (a) $f|_K$는 $\mu$-강볼록이다. (b) 모든 $x, y \in K$에서 (i)의 부등식이 성립한다. (c) 모든 $x, y \in K$에서 $\langle \operatorname{grad} f(y) - \operatorname{grad} f(x), y - x \rangle \ge \mu\lVert y - x \rVert^2$이다.
   - (iii) (그래디언트로 값의 차를 누르기) $f|_K$가 $\mu$-강볼록이고 $f$가 $x \in K$에서 미분가능하면 모든 $y \in K$에서
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad - \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2
     \end{aligned}
     $$
     이다. 특히 $p$가 $f|_K$의 최소점이면 $f(x) - f(p) \le \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2$이다.
3. (헤세 행렬로 판정) $K$가 열린집합이고 $f$가 두 번 연속미분가능하다고 하자. $f$가 $\mu$-강볼록인 것은 정확히 모든 $x \in K$와 $v \in \mathbb{R}^n$에서 $\langle \operatorname{Hess} f(x)v, v \rangle \ge \mu\lVert v \rVert^2$일 때이다.
4. (최소점과 성장 부등식) $f$가 $\mu$-강볼록이라 하자.
   - (i) $p$가 $f$의 최소점이면 모든 $x \in K$에서
     $$
     f(x) \ge f(p) + \tfrac{\mu}{2}\lVert x - p \rVert^2
     $$
     이다. 따라서 최소점은 많아야 하나이다.
   - (ii) $\operatorname{epi} f$가 닫힌집합이면 $f$의 최소점이 정확히 하나 있고, 모든 실수 $\beta$에서 $\{x \in K : f(x) \le \beta\}$는 콤팩트이다. $K$가 닫힌집합이거나 유계라고 가정하지 않는다.
5. (합과 배수) $f$가 $\mu$-강볼록이고 $c$가 양수이면 $cf$는 $c\mu$-강볼록이다. $D \subseteq \mathbb{R}^n$이 볼록집합이고 $K \cap D \ne \emptyset$이며 $g : D \to \mathbb{R}$라 하자. $g$가 볼록이면 $K \cap D$에서 $f + g$는 $\mu$-강볼록이고, $g$가 $\nu$-강볼록이면 $(\mu + \nu)$-강볼록이다.
6. (예)
   - (i) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]], $b \in \mathbb{R}^n$이고 $c$가 실수이면, $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$가 $\mathbb{R}^n$에서 $\mu$-강볼록인 것은 정확히 모든 $v \in \mathbb{R}^n$에서 $\langle Av, v \rangle \ge \mu\lVert v \rVert^2$일 때이다. 이런 양수 $\mu$가 있는 것은 정확히 $A$가 [[positive-definite-matrix|양의 정부호]]일 때이다.
   - (ii) $m$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $\gamma > 0$이면 $\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert^2$은 $\mathbb{R}^n$에서 $2\gamma$-강볼록이다.
   - (iii) $\mathbb{R}$에서 $x^4$과 $\exp(x)$는 순볼록이지만 강볼록 함수가 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. $K \subseteq \mathbb{R}^n$ is a nonempty convex set, $f : K \to \mathbb{R}$ is a function and $\mu$ is a positive number. Convex and strictly convex are as in the entry on convex functions, $\operatorname{epi} f$ is the epigraph, and minimizers are as in the entry on minimizers of closed convex functions. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, and twice continuously differentiable functions and $\operatorname{Hess} f$ are as in the entry on the Hessian matrix.

**Strongly convex function.** $f$ is **$\mu$-strongly convex** exactly when, for all $x, y \in K$ and all real $t$ with $0 \le t \le 1$,
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad \le (1 - t)f(x) + tf(y) \\
&\qquad - \tfrac{\mu}{2}\,t(1 - t)\lVert x - y \rVert^2.
\end{aligned}
$$
A function that is $\mu$-strongly convex for some positive $\mu$ is called a **strongly convex function**. This is a different notion from that of a strongly convex plane curve.

The following hold.

1. (Relation to convexity) $f$ is $\mu$-strongly convex exactly when the function whose value at $x$ is $f(x) - \tfrac{\mu}{2}\lVert x \rVert^2$ is convex on $K$. A $\mu$-strongly convex function is strictly convex, and it is $\mu'$-strongly convex for every $\mu'$ with $0 < \mu' \le \mu$.
2. (Criterion by gradients) Let $U$ be an open set containing $K$ and $f : U \to \mathbb{R}$.
   - (i) If $f|_K$ is $\mu$-strongly convex and $f$ is differentiable at $x \in K$, then for all $y \in K$
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad + \langle \operatorname{grad} f(x), y - x \rangle \\
     &\quad + \tfrac{\mu}{2}\lVert y - x \rVert^2.
     \end{aligned}
     $$
   - (ii) If $f$ is differentiable at every point of $K$, the following three are equivalent. (a) $f|_K$ is $\mu$-strongly convex. (b) The inequality of (i) holds for all $x, y \in K$. (c) $\langle \operatorname{grad} f(y) - \operatorname{grad} f(x), y - x \rangle \ge \mu\lVert y - x \rVert^2$ for all $x, y \in K$.
   - (iii) (Bounding differences of values by the gradient) If $f|_K$ is $\mu$-strongly convex and $f$ is differentiable at $x \in K$, then for all $y \in K$
     $$
     \begin{aligned}
     f(y) &\ge f(x) \\
     &\quad - \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2.
     \end{aligned}
     $$
     In particular, if $p$ is a minimizer of $f|_K$, then $f(x) - f(p) \le \tfrac{1}{2\mu}\lVert \operatorname{grad} f(x) \rVert^2$.
3. (Criterion by the Hessian matrix) Let $K$ be open and $f$ twice continuously differentiable. Then $f$ is $\mu$-strongly convex exactly when $\langle \operatorname{Hess} f(x)v, v \rangle \ge \mu\lVert v \rVert^2$ for all $x \in K$ and $v \in \mathbb{R}^n$.
4. (Minimizers and the growth inequality) Let $f$ be $\mu$-strongly convex.
   - (i) If $p$ is a minimizer of $f$, then for all $x \in K$
     $$
     f(x) \ge f(p) + \tfrac{\mu}{2}\lVert x - p \rVert^2.
     $$
     Hence there is at most one minimizer.
   - (ii) If $\operatorname{epi} f$ is closed, then $f$ has exactly one minimizer, and $\{x \in K : f(x) \le \beta\}$ is compact for every real $\beta$. It is not assumed that $K$ is closed or bounded.
5. (Sums and multiples) If $f$ is $\mu$-strongly convex and $c$ is positive, then $cf$ is $c\mu$-strongly convex. Let $D \subseteq \mathbb{R}^n$ be a convex set with $K \cap D \ne \emptyset$ and $g : D \to \mathbb{R}$. If $g$ is convex, then $f + g$ is $\mu$-strongly convex on $K \cap D$; if $g$ is $\nu$-strongly convex, then it is $(\mu + \nu)$-strongly convex.
6. (Examples)
   - (i) If $A$ is a symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$ and $c$ is real, then $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$ is $\mu$-strongly convex on $\mathbb{R}^n$ exactly when $\langle Av, v \rangle \ge \mu\lVert v \rVert^2$ for all $v \in \mathbb{R}^n$. Such a positive $\mu$ exists exactly when $A$ is positive definite.
   - (ii) If $m$ is a natural number, $A$ is an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $\gamma > 0$, then $\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert^2$ is $2\gamma$-strongly convex on $\mathbb{R}^n$.
   - (iii) On $\mathbb{R}$, $x^4$ and $\exp(x)$ are strictly convex but are not strongly convex functions.
:::

## 직관

순볼록은 막대가 그래프 위로 떠 있다는 것만 말하고 얼마나 떠 있는지는 말하지 않습니다. 강볼록은 그 틈의 크기를 정해 줍니다. 두 점 사이의 거리가 $d$이면 막대의 한가운데는 그래프보다 적어도 $\tfrac{\mu}{8}d^2$만큼 높습니다. 함수 $\tfrac{\mu}{2}\lVert x \rVert^2$은 이 틈이 어디서나 정확히 정의의 값과 같은 함수이고(볼록함수의 (5)의 (iii)), 그래서 강볼록이라는 것은 "이 그릇만큼을 덜어 내도 아직 볼록하다"는 말이 됩니다. 그것이 (1)입니다.

(2)의 (b)는 그래프가 접평면 위에 있을 뿐 아니라, 접평면에 그릇 $\tfrac{\mu}{2}\lVert y - x \rVert^2$을 얹은 것보다도 위에 있다는 것입니다. 한 점의 값과 기울기만 알면 함수 전체를 아래에서 받치는 이차함수를 그릴 수 있습니다. 최소점에서는 접평면이 평평하므로 (4)의 성장 부등식이 됩니다. 이 부등식은 거꾸로도 쓸모가 있습니다. 함숫값이 최솟값에 가까우면 점도 최소점에 가깝다는 것을 알려 주기 때문입니다.

강볼록이면 멀리서 이차함수처럼 커지므로 점이 달아날 데가 없습니다. 닫힌 볼록함수의 최소점에서 필요했던 "유계"라는 가정이 저절로 채워져서, (4)의 (ii)에는 에피그래프가 닫혀 있다는 가정만 남습니다.

## 성질의 증명

:::proof
$h(x) = f(x) - \tfrac{\mu}{2}\lVert x \rVert^2$으로 정한 함수를 $h$라 하자. $f$의 정의역에서 정의한다.

**(1).** 볼록함수의 (5)의 (iii)에 의해, $z = (1 - t)x + ty$이면
$$
\begin{aligned}
\tfrac{\mu}{2}\lVert z \rVert^2 &= (1 - t)\tfrac{\mu}{2}\lVert x \rVert^2 + t\tfrac{\mu}{2}\lVert y \rVert^2 \\
&\quad - \tfrac{\mu}{2}t(1 - t)\lVert x - y \rVert^2
\end{aligned}
$$
이다. 정의의 부등식에서 이 등식을 양쪽 빼면 $h$의 볼록 부등식이고, 더하면 되돌아간다. $x \ne y$, $0 < t < 1$이면 정의의 마지막 항이 음수이므로 순볼록이다. $\mu' \le \mu$이면 빼는 양이 줄어들 뿐이다.

**(2).** $\operatorname{grad} h(x) = \operatorname{grad} f(x) - \mu x$이다(일계 최적성 조건의 (1)의 (ii), (iv)). [[norm-in-inner-product-space|노름]]의 (5)에 의해 $\lVert y \rVert^2 = \lVert x \rVert^2 + 2\langle x, y - x \rangle + \lVert y - x \rVert^2$이므로
$$
\begin{aligned}
&h(y) - h(x) - \langle \operatorname{grad} h(x), y - x \rangle \\
&\quad = f(y) - f(x) \\
&\qquad - \langle \operatorname{grad} f(x), y - x \rangle \\
&\qquad - \tfrac{\mu}{2}\lVert y - x \rVert^2
\end{aligned}
$$
이고, $\langle \operatorname{grad} h(y) - \operatorname{grad} h(x), y - x \rangle$은 $\langle \operatorname{grad} f(y) - \operatorname{grad} f(x), y - x \rangle - \mu\lVert y - x \rVert^2$이다. (1)에 의해 $f|_K$가 $\mu$-강볼록인 것은 $h|_K$가 볼록인 것과 같으므로, $h$에 일계 최적성 조건의 (2)를 쓰면 (i)과 (ii)가 나온다.

(iii)에서 $g = \operatorname{grad} f(x)$, $v = y - x$로 두면 노름의 (5)에 의해
$$
\begin{aligned}
&\langle g, v \rangle + \tfrac{\mu}{2}\lVert v \rVert^2 \\
&\quad = \tfrac{\mu}{2}\lVert v + \mu^{-1}g \rVert^2 - \tfrac{1}{2\mu}\lVert g \rVert^2 \\
&\quad \ge -\tfrac{1}{2\mu}\lVert g \rVert^2
\end{aligned}
$$
이다. 이것을 (i)의 부등식에 넣는다. 마지막 문장은 $y = p$인 경우이다.

**(3).** $\tfrac{1}{2}\lVert x \rVert^2$의 헤세 행렬은 모든 점에서 $I_n$이므로 [[second-partial-derivatives|이계 편도함수]]의 (3)에 의해 $h$는 두 번 연속미분가능하고 $\langle \operatorname{Hess} h(x)v, v \rangle = \langle \operatorname{Hess} f(x)v, v \rangle - \mu\lVert v \rVert^2$이다. [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $h$가 볼록인 것은 정확히 이 값이 늘 $0$ 이상일 때이다.

**(4)의 (i).** $x \in K$이고 $0 < t \le 1$이라 하자. $p$가 최소점이므로
$$
\begin{aligned}
f(p) &\le f\bigl((1 - t)p + tx\bigr) \\
&\le (1 - t)f(p) + tf(x) \\
&\quad - \tfrac{\mu}{2}t(1 - t)\lVert x - p \rVert^2
\end{aligned}
$$
이다. 정리하고 $t$로 나누면 $f(x) - f(p) \ge \tfrac{\mu}{2}(1 - t)\lVert x - p \rVert^2$이다. $0 < t \le 1$인 모든 $t$에서 성립하므로 $\tfrac{\mu}{2}\lVert x - p \rVert^2$ 이상이다. $x$도 최소점이면 $f(x) = f(p)$이므로 $x = p$이다.

**(4)의 (ii).** $x_0 \in K$를 하나 잡고 $\beta_0 = f(x_0)$으로 두자. $f$를 $K \cap C(x_0, 1)$로 제한한 함수([[open-ball|닫힌 공]] $C(x_0, 1)$은 닫힌집합이다)의 에피그래프는 닫힌 볼록함수의 (4)의 (ii)에 의해 닫힌집합이고 정의역이 유계이므로, 닫힌 볼록함수의 최소점의 (1)에 의해 최솟값 $m$을 갖는다. $m \le \beta_0$이다.

$x \in K$이고 $r = \lVert x - x_0 \rVert > 1$이라 하자. $t = 1/r$로 두면 $y = (1 - t)x_0 + tx$는 $K \cap C(x_0, 1)$의 점이므로
$$
\begin{aligned}
m \le f(y) &\le (1 - t)\beta_0 + tf(x) \\
&\quad - \tfrac{\mu}{2}t(1 - t)r^2
\end{aligned}
$$
이다. $r$를 곱하고 정리하면 $f(x) - \beta_0 \ge r\bigl(\tfrac{\mu}{2}(r - 1) - (\beta_0 - m)\bigr)$이다. 따라서 $r > 1 + 2(\beta_0 - m)/\mu$이면 $f(x) > \beta_0$이고, $\{x \in K : f(x) \le \beta_0\}$은 유계이다. 이 집합은 $x_0$을 원소로 가지므로 닫힌 볼록함수의 최소점의 (1)에 의해 최소점이 있고, (i)에 의해 하나뿐이다. $f$는 닫힌 볼록함수이므로 닫힌 볼록함수의 최소점의 (2)의 (ii)와 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 나머지 주장이 성립한다.

**(5).** 정의의 부등식에 $c$를 곱하거나, $f$의 부등식에 $g$의 부등식을 더한다. $K \cap D$는 볼록집합이다.

**(6)의 (i).** $q(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$의 그래디언트는 $Ax + b$이므로 (2)의 (c)는 $\langle A(y - x), y - x \rangle \ge \mu\lVert y - x \rVert^2$이고, $y - x$는 $\mathbb{R}^n$의 아무 벡터나 될 수 있다. 이 조건이 양수 $\mu$로 성립하면 $v \ne 0_{\mathbb{R}^n}$에서 $\langle Av, v \rangle > 0$이므로 $A$는 양의 정부호이다. 거꾸로 $A$가 양의 정부호이면 양의 정부호 행렬의 (3)의 (i)과 [[rayleigh-quotient|레일리 몫]]의 (3)에 의해 레일리 몫의 하한을 $\mu$로 두면 $\mu > 0$이고 조건이 성립한다.

**(6)의 (ii).** (1)에 의해 $\gamma\lVert x \rVert^2$은 $2\gamma$-강볼록이고, $\lVert Ax - b \rVert^2$은 [[convex-function-examples|볼록함수의 예]]의 (3)에 의해 볼록이다. (5)를 쓴다.

**(6)의 (iii).** 순볼록은 [[convexity-by-derivatives|도함수로 하는 볼록 판정]]의 (5)의 (i)과 (iv)이다. 강볼록이라면 어떤 양수 $\mu$에 대하여 (2)의 (c)가 성립해야 한다. $x^4$에서 $0$과 $y > 0$을 넣으면 $4y^4 \ge \mu y^2$, 곧 $4y^2 \ge \mu$이고, 이것은 $y$가 작으면 거짓이다. $\exp$에서 $x$와 $x + 1$을 넣으면 $\exp(x)(\exp(1) - 1) \ge \mu$이고, 이것은 [[exponential-function|지수함수]]의 (4)에 의해 어떤 $x$에서 거짓이다.
:::

## 예시와 반례

:::example[상수 읽기]
$\mathbb{R}^2$에서 $f(x) = x_1^2 + 3x_2^2$은 $\tfrac{1}{2}\langle Ax, x \rangle$이고 $A$는 대각성분이 $2$, $6$인 대각행렬입니다. $\langle Av, v \rangle = 2v_1^2 + 6v_2^2 \ge 2\lVert v \rVert^2$이고 $v = (1, 0)$에서 등호이므로, $f$가 $\mu$-강볼록인 가장 큰 $\mu$는 $2$입니다. 최소점 $(0, 0)$에서 성장 부등식은 $x_1^2 + 3x_2^2 \ge x_1^2 + x_2^2$입니다.
:::

:::example[미분가능하지 않은 강볼록 함수]
$\mathbb{R}$에서 $f(x) = |x| + \tfrac{1}{2}x^2$은 (5)에 의해 $1$-강볼록입니다. $0$에서 미분가능하지 않지만 연속이므로 (4)의 (ii)에 의해 최소점이 정확히 하나 있고, 그것은 $0$입니다. 성장 부등식 $|x| + \tfrac{1}{2}x^2 \ge \tfrac{1}{2}x^2$이 성립합니다.
:::

:::counterexample[닫힘이 없으면 최소점이 없을 수 있다]
$(0, 1)$에서 $f(x) = x^2$은 $2$-강볼록이지만 최소점이 없습니다. 값의 하한 $0$은 $0$에서 얻어야 하는데 $0$이 정의역에 들지 않습니다. $\{x : 0 < x < 1,\ x^2 \le \tfrac{1}{4}\}$이 닫힌집합이 아니므로 에피그래프도 닫힌집합이 아닙니다.
:::

:::counterexample[일차함수는 강볼록이 아니다]
$\mathbb{R}^n$에서 $f(x) = \langle b, x \rangle$는 정의의 부등식에서 $f$에 관한 항이 서로 지워지므로, $x \ne y$, $0 < t < 1$에서 $0 \le -\tfrac{\mu}{2}t(1 - t)\lVert x - y \rVert^2$이 되어 거짓입니다. 다만 정의역이 한 점 집합이면 $x \ne y$인 두 점이 없으므로 모든 함수가 모든 양수 $\mu$에 대하여 $\mu$-강볼록입니다.
:::

## 확인 질문

:::check[일차함수를 더하면]
$f$가 $\mathbb{R}^n$에서 $\mu$-강볼록인 닫힌 볼록함수이고 $z \in \mathbb{R}^n$이면, $f(x) - \langle z, x \rangle$의 최소점은 몇 개입니까?

---

정확히 하나입니다. $-\langle z, x \rangle$는 볼록이고 연속이므로 (5)에 의해 합도 $\mu$-강볼록이고, 에피그래프도 닫힌집합입니다. (4)의 (ii)를 쓰면 됩니다. $f$만으로는 $z$마다 최소점이 하나씩 있고, 그 점은 $z$에 따라 움직입니다.
:::

:::check[두 점의 거리를 값으로 재기]
$f$가 $\mu$-강볼록이고 $p$가 최소점이며 $f(x) \le f(p) + \varepsilon$이면, $x$와 $p$는 얼마나 가깝습니까?

---

(4)의 (i)에 의해 $\tfrac{\mu}{2}\lVert x - p \rVert^2 \le \varepsilon$이므로 $\lVert x - p \rVert \le \sqrt{2\varepsilon/\mu}$입니다. $\mu$가 작을수록, 곧 그릇이 납작할수록 값이 비슷해도 점은 멀 수 있습니다.
:::

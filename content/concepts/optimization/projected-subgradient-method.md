---
title: 사영 부분기울기법
title_en: Projected Subgradient Method
aliases: [부분기울기법, 사영 부분기울기 방법, 폴랴크 걸음, subgradient method, projected subgradient descent, Polyak step size]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: "부분기울기의 반대쪽으로 옮긴 뒤 제약 집합의 가장 가까운 점으로 돌아오는 일을 되풀이하는 방법을 다룬다. 값은 걸음마다 줄지 않을 수 있지만, 지나온 점의 평균과 그 가운데 가장 좋은 점에서 값의 차는 걸음 수의 제곱근에 반비례하는 양 이하임을 보인다. 걸음의 길이를 정하는 세 방법에 대하여 수렴을 증명한다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, open-set-in-metric-space, minimizers-of-closed-convex-functions, projection-onto-a-closed-convex-set, subgradient, existence-of-subgradients, convex-functions-are-locally-lipschitz, recursion-theorem, compact-metric-closed-and-bounded, heine-borel-in-rn, distance-to-a-set, telescoping-sum, jensen-inequality, maximum-of-finite-set, upper-bound-and-supremum, sequence-in-a-space, monotone-convergence-theorem, limit-of-sum-and-product, squeeze-lemma, limit-of-absolute-value-and-square-root, continuity-preserves-convergence, subgradient-of-a-maximum]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "4 Projected subgradient descent, (4.9) p.39, Lemma 4.4, (4.20) 과 Theorem 4.5 pp.41–42, Theorem 4.7 pp.42–43"
    checked: original
    note: "방법과 (2)의 부등식은 출처와 같고, 출처는 최소점에 대해서만 적는다. (6)의 걸음은 (4.20)이고 (ii)의 상계와, 거리가 늘지 않고 값이 수렴한다는 것도 Theorem 4.5 에 있다. 출처는 1 부터 번호를 붙이고 부분기울기가 영벡터일 때의 걸음을 아무 수로 두며, 이 항목은 0 으로 둔다. Theorem 4.7 의 가정은 걸음의 합을 걸음의 제곱의 합으로 나눈 것이 무한히 커진다는 것이어서 (5)의 가정과 다르다. 출처는 f 를 C 위의 립시츠 함수로 두고 부분기울기의 크기가 립시츠 상수 이하라고 하는데, 정의역이 C 뿐이면 가장자리의 점에서 부분기울기의 크기가 막히지 않는다. 그래서 이 항목은 f 를 K 를 포함하는 열린 볼록집합 위에 두고 크기의 상계 G 를 따로 가정한다."
  - ref: bubeck-convex-optimization
    loc: "3.1 Projected subgradient descent for Lipschitz functions, (3.2)–(3.3) p.264, Theorem 3.2 pp.264–265, 각주 2 p.264, 걸음에 관한 말 p.266"
    checked: original
    note: "(4)의 평균점의 어림이 Theorem 3.2 이다. 출처는 집합이 반지름 R 의 공에 들어 있다고 가정하고, 이 항목은 시작점과 한 최소점 사이의 거리만 R 이하라고 가정한다. 값이 줄지 않을 수 있다는 것은 각주 2 에 있고, (7)은 그런 함수의 예이다. p.266 은 걸음 수를 미리 정하지 않고 1/√k 에 비례하는 걸음을 써도 로그 인자까지 같은 차수라고 적는다."
  - ref: chewi-lectures-on-optimization
    loc: "6.2 Projected subgradient methods, (PSD) p.45, Theorem 6.14 p.46, Figure 2 p.47"
    checked: original
    note: "출처는 부분기울기를 그 길이로 나눈 걸음을 쓴다. 평균점에서의 상계는 (4)와 같다. 부분기울기의 길이가 최소점까지의 거리를 알려 주지 않는다는 것을 절댓값으로 설명하고(pp.45–46), 값이 줄기만 하지는 않으므로 평균이 필요하다는 것을 Figure 2 에서 |x₁| + 2|x₂| 로 보인다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/SubgradientMethod.lean:137–143, 149–152, 235–238, 260–263, 380–383"
    checked: original
    note: "공간 전체에서 사영 없이 쓰는 부분기울기법이다. 149–152줄이 (3)의 가장 좋은 점에 대한 어림이고, 235–238줄이 일정한 걸음에서의 어림, 260–263줄이 움직이는 거리를 일정하게 한 걸음에서의 어림이고, 380–383줄이 (5)와 같은 걸음의 가정(0 으로 수렴하고 합이 무한히 커진다)에서의 수렴이다. 그 정리는 최소점이 있다고 가정하고, (5)는 아래로 유계라는 것만 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린]] [[convex-set|볼록집합]]이고 $f : D \to \mathbb{R}$는 [[convex-function|볼록함수]]이며, $K \subseteq D$는 공집합이 아니고 $\mathbb{R}^n$에서 닫힌 볼록집합이다. $\partial f(x)$는 $D$ 위의 함수 $f$의 [[subgradient|부분기울기]] 전체의 집합이고, $\operatorname{near}_K(x)$는 $K$에서 $x$에 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이며, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. 유한개의 수 가운데 가장 작은 것 $\min$은 [[maximum-of-finite-set|유한집합의 최댓값]]의 것이고, 하한은 [[upper-bound-and-supremum|상계와 상한 항목]]의 것이다. $K$의 내부는 공집합이어도 된다.

**사영 부분기울기법.** $0$ 이상인 정수 $k$마다 점 $x_k \in K$, 부분기울기 $z_k \in \partial f(x_k)$, 실수 $h_k \ge 0$이 주어져 있고 모든 $k$에서
$$
x_{k+1} = \operatorname{near}_K(x_k - h_kz_k)
$$
일 때, 이것을 $K$ 위의 $f$의 **사영 부분기울기법**(projected subgradient method)의 열이라 하고 $h_k$를 **걸음**이라 한다. $0$부터 번호를 붙였으므로, 수렴과 부분수열을 말할 때는 $x_1, x_2, \dots$을 [[sequence-in-a-space|수열]]로 보고 $z_k$, $h_k$도 그렇게 본다. $D = K = \mathbb{R}^n$이면 $x_{k+1} = x_k - h_kz_k$이고, 이때는 **부분기울기법**(subgradient method)이라 한다.

다음이 성립한다. (2)부터는 이런 열이 하나 주어져 있다고 하고, $N$은 자연수이다.

1. (열과 크기의 상계)
   - (i) $x_0 \in K$이고 $0$ 이상인 정수 $k$마다 $h_k \ge 0$이 주어지면, 모든 $k$에서 $z_k$가 $\partial f(x_k)$의 [[existence-of-subgradients|가장 짧은 부분기울기]] $\operatorname{near}_{\partial f(x_k)}(0_{\mathbb{R}^n})$인 사영 부분기울기법의 열이 정확히 하나 있다.
   - (ii) $K$가 [[compact-metric-closed-and-bounded|유계]]이면, 모든 $x \in K$와 모든 $z \in \partial f(x)$에서 $\lVert z \rVert \le G$인 양수 $G$가 있다.
2. (한 걸음) 모든 $y \in K$와 $k \ge 0$에서
   $$
   \begin{aligned}
   &\lVert x_{k+1} - y \rVert^2 \\
   &\quad \le \lVert x_k - y \rVert^2 + h_k^2\lVert z_k \rVert^2 \\
   &\qquad - 2h_k\bigl(f(x_k) - f(y)\bigr)
   \end{aligned}
   $$
   이다. $z_k = 0_{\mathbb{R}^n}$이면 $x_k$는 $f$의 최소점이고 $x_{k+1} = x_k$이다.
3. (걸음을 더하기) $H_N = \sum_{k=0}^{N-1} h_k > 0$이라 하고 $\hat{x}_N = \tfrac{1}{H_N}\sum_{k=0}^{N-1} h_kx_k$라 하자. $\hat{x}_N \in K$이고, 모든 $y \in K$에서 두 수 $f(\hat{x}_N) - f(y)$와 $\min_{0 \le k < N} f(x_k) - f(y)$는 모두
   $$
   \frac{\lVert x_0 - y \rVert^2 + \sum_{k=0}^{N-1} h_k^2\lVert z_k \rVert^2}{2H_N}
   $$
   이하이다.
4. (일정한 걸음) $x_*$가 $f|_K$의 최소점이고, $R$, $G$가 양수이며 $\lVert x_0 - x_* \rVert \le R$이고, $0 \le k < N$인 모든 $k$에서 $\lVert z_k \rVert \le G$이고 $h_k = \tfrac{R}{G\sqrt{N}}$이라 하자. $\bar{x}_N = \tfrac{1}{N}\sum_{k=0}^{N-1} x_k$이면
   $$
   \begin{aligned}
   f(\bar{x}_N) - f(x_*) &\le \frac{GR}{\sqrt{N}}, \\
   \min_{0 \le k < N} f(x_k) - f(x_*) &\le \frac{GR}{\sqrt{N}}
   \end{aligned}
   $$
   이다.
5. (줄어드는 걸음) 모든 $k$에서 $\lVert z_k \rVert \le G$인 양수 $G$가 있고, $h_k$는 $0$으로 수렴하며, 합 $H_1, H_2, \dots$은 위로 유계가 아니라고 하자. $f|_K$의 값의 집합이 아래로 유계이면 $\min_{0 \le k < N} f(x_k)$는 $N$이 커질 때 그 하한으로 수렴한다. 최소점이 있다고 가정하지 않는다.
6. (폴랴크 걸음) $f|_K$의 최소점이 있다고 하고 그 최솟값을 $f_*$라 하자. 모든 $k$에서, $z_k \ne 0_{\mathbb{R}^n}$이면 $h_k = \tfrac{f(x_k) - f_*}{\lVert z_k \rVert^2}$이고 $z_k = 0_{\mathbb{R}^n}$이면 $h_k = 0$이라 하자.
   - (i) $f|_K$의 모든 최소점 $y$와 모든 $k$에서 $\lVert x_{k+1} - y \rVert \le \lVert x_k - y \rVert$이다.
   - (ii) $G$가 양수이고 $0 \le k < N$인 모든 $k$에서 $\lVert z_k \rVert \le G$이면, $f|_K$의 모든 최소점 $y$에서 $\min_{0 \le k < N} f(x_k) - f_* \le \tfrac{G\lVert x_0 - y \rVert}{\sqrt{N}}$이다.
   - (iii) 모든 $k$에서 $\lVert z_k \rVert \le G$인 양수 $G$가 있으면, $f(x_k)$는 $f_*$로 수렴하고 $x_k$는 $f|_K$의 어떤 최소점으로 수렴한다.
7. (값이 줄지 않는 걸음) $\mathbb{R}^2$에서 $f(x) = \max\{x_1,\ x_2 - 2x_1,\ -1\}$이라 하자. $f$는 볼록이고 $(-1, -3)$은 $f$의 최소점이며 최솟값은 $-1$이다. $f(0_{\mathbb{R}^2}) = 0$이고 $z = (1, 0) \in \partial f(0_{\mathbb{R}^2})$이지만, 모든 양수 $h$에서 $f(-hz) = 2h > f(0_{\mathbb{R}^2})$이다. $0 < h < 2$이면 $-hz$는 원점보다 $(-1, -3)$에 가깝다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $D \subseteq \mathbb{R}^n$ is an open convex set, $f : D \to \mathbb{R}$ is a convex function, and $K \subseteq D$ is a nonempty convex set that is closed in $\mathbb{R}^n$. $\partial f(x)$ is the set of all subgradients of the function $f$ on $D$, $\operatorname{near}_K(x)$ is the nearest point of $K$ to $x$, and minimizers are those of the entry on minimizers of closed convex functions. The smallest of finitely many numbers, $\min$, is that of the entry on maxima of finite sets, and infima are those of the entry on suprema. The interior of $K$ may be empty.

**Projected subgradient method.** Suppose that for each integer $k \ge 0$ we are given a point $x_k \in K$, a subgradient $z_k \in \partial f(x_k)$ and a real number $h_k \ge 0$, and that for all $k$
$$
x_{k+1} = \operatorname{near}_K(x_k - h_kz_k).
$$
Then we call this a sequence of the **projected subgradient method** for $f$ on $K$, and we call $h_k$ the **step sizes**. Since the numbering starts at $0$, when we speak of convergence and subsequences we regard $x_1, x_2, \dots$ as a sequence, and treat $z_k$ and $h_k$ likewise. If $D = K = \mathbb{R}^n$, then $x_{k+1} = x_k - h_kz_k$, and in this case we speak of the **subgradient method**.

The following hold. From (2) on, one such sequence is given, and $N$ is a natural number.

1. (The sequence and a bound on lengths)
   - (i) If $x_0 \in K$ and $h_k \ge 0$ is given for each integer $k \ge 0$, then there is exactly one sequence of the projected subgradient method in which, for all $k$, $z_k$ is the shortest subgradient $\operatorname{near}_{\partial f(x_k)}(0_{\mathbb{R}^n})$ in $\partial f(x_k)$.
   - (ii) If $K$ is bounded, then there is a positive number $G$ with $\lVert z \rVert \le G$ for all $x \in K$ and all $z \in \partial f(x)$.
2. (One step) For all $y \in K$ and $k \ge 0$,
   $$
   \begin{aligned}
   &\lVert x_{k+1} - y \rVert^2 \\
   &\quad \le \lVert x_k - y \rVert^2 + h_k^2\lVert z_k \rVert^2 \\
   &\qquad - 2h_k\bigl(f(x_k) - f(y)\bigr).
   \end{aligned}
   $$
   If $z_k = 0_{\mathbb{R}^n}$, then $x_k$ is a minimizer of $f$ and $x_{k+1} = x_k$.
3. (Summing the steps) Let $H_N = \sum_{k=0}^{N-1} h_k > 0$ and $\hat{x}_N = \tfrac{1}{H_N}\sum_{k=0}^{N-1} h_kx_k$. Then $\hat{x}_N \in K$, and for all $y \in K$ the two numbers $f(\hat{x}_N) - f(y)$ and $\min_{0 \le k < N} f(x_k) - f(y)$ are both at most
   $$
   \frac{\lVert x_0 - y \rVert^2 + \sum_{k=0}^{N-1} h_k^2\lVert z_k \rVert^2}{2H_N}.
   $$
4. (Constant step size) Let $x_*$ be a minimizer of $f|_K$, let $R$, $G$ be positive with $\lVert x_0 - x_* \rVert \le R$, and suppose that $\lVert z_k \rVert \le G$ and $h_k = \tfrac{R}{G\sqrt{N}}$ for all $k$ with $0 \le k < N$. If $\bar{x}_N = \tfrac{1}{N}\sum_{k=0}^{N-1} x_k$, then
   $$
   \begin{aligned}
   f(\bar{x}_N) - f(x_*) &\le \frac{GR}{\sqrt{N}}, \\
   \min_{0 \le k < N} f(x_k) - f(x_*) &\le \frac{GR}{\sqrt{N}}.
   \end{aligned}
   $$
5. (Diminishing step sizes) Suppose that there is a positive number $G$ with $\lVert z_k \rVert \le G$ for all $k$, that $h_k$ converges to $0$, and that the sums $H_1, H_2, \dots$ are not bounded above. If the set of values of $f|_K$ is bounded below, then $\min_{0 \le k < N} f(x_k)$ converges to its infimum as $N$ grows. We do not assume that a minimizer exists.
6. (Polyak step size) Suppose that $f|_K$ has a minimizer and let $f_*$ be its minimum value. Suppose that for all $k$ we have $h_k = \tfrac{f(x_k) - f_*}{\lVert z_k \rVert^2}$ if $z_k \ne 0_{\mathbb{R}^n}$ and $h_k = 0$ if $z_k = 0_{\mathbb{R}^n}$.
   - (i) For every minimizer $y$ of $f|_K$ and all $k$, $\lVert x_{k+1} - y \rVert \le \lVert x_k - y \rVert$.
   - (ii) If $G$ is positive and $\lVert z_k \rVert \le G$ for all $k$ with $0 \le k < N$, then $\min_{0 \le k < N} f(x_k) - f_* \le \tfrac{G\lVert x_0 - y \rVert}{\sqrt{N}}$ for every minimizer $y$ of $f|_K$.
   - (iii) If there is a positive number $G$ with $\lVert z_k \rVert \le G$ for all $k$, then $f(x_k)$ converges to $f_*$ and $x_k$ converges to some minimizer of $f|_K$.
7. (A step that does not decrease the value) On $\mathbb{R}^2$ let $f(x) = \max\{x_1,\ x_2 - 2x_1,\ -1\}$. Then $f$ is convex, $(-1, -3)$ is a minimizer of $f$, and the minimum value is $-1$. We have $f(0_{\mathbb{R}^2}) = 0$ and $z = (1, 0) \in \partial f(0_{\mathbb{R}^2})$, but $f(-hz) = 2h > f(0_{\mathbb{R}^2})$ for all positive $h$. If $0 < h < 2$, then $-hz$ is closer to $(-1, -3)$ than the origin is.
:::

## 직관

미분가능하지 않은 함수를 경사하강법처럼 줄이고 싶다고 합시다. 꺾인 점에서는 그래디언트가 없으므로 부분기울기 하나를 받아 그 반대쪽으로 옮깁니다. 옮긴 점이 제약 집합을 벗어나면 가장 가까운 점으로 돌아옵니다.

그런데 부분기울기의 반대쪽이 내리막이라는 보장은 없습니다. (7)이 그런 경우입니다. 골짜기를 비스듬히 넘는 길처럼, 한 걸음 옮겼더니 오히려 높아질 수 있습니다. 그래도 헛걸음은 아닙니다. 부분기울기 부등식은 값이 더 작은 점이 모두 $z_k$의 반대쪽 절반에 있다고 말합니다. 그래서 $x_k$가 $K$에서 $f$의 최소점이 아니면, 짧게 옮기기만 해도 최소점까지의 거리는 줄어듭니다. 이 방법에서 지켜볼 것은 높이가 아니라 최소점까지의 거리입니다.

(2)가 그 셈입니다. 한 걸음에 거리의 제곱은 $2h_k(f(x_k) - f(y))$만큼 벌고 $h_k^2\lVert z_k \rVert^2$만큼 잃습니다. 버는 양은 걸음에 비례하고 잃는 양은 걸음의 제곱에 비례하므로 걸음이 짧으면 이득입니다. 너무 짧으면 멀리 가지 못합니다. 걸음 수 $N$을 미리 정해 두고 둘을 맞추면 (4)의 $1/\sqrt{N}$이 나옵니다. 최솟값을 알고 있다면 매 걸음에서 이 셈의 오른쪽을 가장 작게 하는 걸음을 쓸 수 있고, 그것이 (6)의 폴랴크 걸음입니다.

그래디언트가 립시츠인 볼록함수의 경사하강법에서는 값의 차가 $1/N$에 비례하는 양 이하였습니다. 여기서는 $1/\sqrt{N}$입니다. 값의 차를 $\varepsilon$ 이하로 하기에 충분한 걸음의 수가 $1/\varepsilon$ 대신 $1/\varepsilon^2$에 비례합니다. 절댓값 함수처럼 최소점이 꺾인 점이면 최소점에 아무리 가까이 가도 부분기울기는 짧아지지 않습니다. 부분기울기의 길이를 보고 걸음을 저절로 줄일 수 없으므로 걸음을 따로 줄여야 합니다.

## 증명

:::idea
가장 가까운 점으로 보내는 사상은 거리를 늘리지 않고 $K$의 점을 움직이지 않는다. 그래서 옮긴 뒤의 거리를 돌아오기 전의 점에서 재도 되고, 노름의 제곱을 전개한 뒤 부분기울기 부등식을 쓰면 (2)가 된다. 나머지는 (2)를 더하고 걸음을 정하는 일이다.
:::

:::hint
$y \in K$이면 $y = \operatorname{near}_K(y)$입니다. $\lVert x_{k+1} - y \rVert$를 $\lVert (x_k - h_kz_k) - y \rVert$로 누르고 제곱을 전개해 봅시다.
:::

:::hint
(5)에서는 최소점 대신 값이 하한보다 $\tfrac{\varepsilon}{2}$ 넘게 크지 않은 점 $y$를 하나 정해 (3)에 넣습니다. 처음 몇 걸음은 상수로 묶고, 그 뒤의 걸음에서는 $h_k^2 \le (\text{작은 수}) \cdot h_k$를 씁니다.
:::

:::proof
$D$가 열린집합이므로 $D$의 모든 점은 $D$의 내부의 점이다.

**(1)의 (i).** 부분기울기의 존재의 (1)에 의해 모든 $x \in D$에서 $\partial f(x)$는 공집합이 아닌 콤팩트 볼록집합이고, 그 항목의 (4)에 의해 $s(x) = \operatorname{near}_{\partial f(x)}(0_{\mathbb{R}^n})$이 하나로 정해진다. 따라서 $x \in K$와 $k$에서 $\operatorname{near}_K(x - h_ks(x)) \in K$도 하나로 정해지고, [[recursion-theorem|재귀 정리]]에 의해 $x_0$에서 시작하는 열이 정확히 하나 있다.

**(1)의 (ii).** $K$는 닫힌집합이고 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. 먼저 $\lVert x - w \rVert \le \delta$인 $w \in K$가 있는 모든 $x \in \mathbb{R}^n$이 $D$에 드는 양수 $\delta$를 찾는다. $D = \mathbb{R}^n$이면 $\delta = 1$로 둔다. 그렇지 않으면 $F = \mathbb{R}^n - D$는 공집합이 아닌 닫힌집합이다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)에 의해 $x$를 $\operatorname{dist}(x, F)$로 보내는 함수는 연속이고 $K$에서 양수이므로, 하이네–보렐 정리의 (4)에 의해 $K$에서 양의 최솟값 $c$를 갖는다. $\delta = \tfrac{c}{2}$로 두면, $w \in K$이고 $\lVert x - w \rVert \le \delta$인 $x$는 그 항목의 (1)에 의해 $F$에 들지 않는다.

$E = \{x \in \mathbb{R}^n : \operatorname{dist}(x, K) \le \delta\}$라 하자. $\operatorname{dist}(\cdot, K)$가 연속이고 $K$가 유계이므로 $E$는 닫힌집합이고 유계이며, 따라서 콤팩트이다. $x \in E$이면 $w = \operatorname{near}_K(x)$에서 $\lVert x - w \rVert = \operatorname{dist}(x, K) \le \delta$이므로 $E \subseteq D$이다. [[convex-functions-are-locally-lipschitz|볼록함수는 내부에서 국소 립시츠이다]]의 (3)의 (ii)에 의해 $f|_E$가 $L$-립시츠인 $L \ge 0$이 있다. $x \in K$이면 $B(x, \delta) \subseteq E$이므로, 부분기울기의 존재의 (2)에 의해 모든 $z \in \partial f(x)$에서 $\lVert z \rVert \le L$이다. $G = L + 1$로 두면 된다.

**(2).** 가장 가까운 점의 (3)에 의해 $\operatorname{near}_K(y) = y$이고 $\operatorname{near}_K$는 $1$-립시츠이므로
$$
\begin{aligned}
&\lVert x_{k+1} - y \rVert^2 \\
&\quad \le \lVert x_k - h_kz_k - y \rVert^2 \\
&\quad = \lVert x_k - y \rVert^2 - 2h_k\langle z_k, x_k - y \rangle \\
&\qquad + h_k^2\lVert z_k \rVert^2
\end{aligned}
$$
이다. $z_k \in \partial f(x_k)$이므로 $f(y) \ge f(x_k) + \langle z_k, y - x_k \rangle$, 곧 $\langle z_k, x_k - y \rangle \ge f(x_k) - f(y)$이다. $h_k \ge 0$이므로 넣으면 부등식을 얻는다. $z_k = 0_{\mathbb{R}^n}$이면 부분기울기의 (2)의 (i)에 의해 $x_k$는 $f$의 최소점이고, $x_{k+1} = \operatorname{near}_K(x_k) = x_k$이다.

**(3).** (2)를 옮겨 적고 $k = 0, 1, \dots, N - 1$에 대하여 더하면, [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&2\sum_{k=0}^{N-1} h_k\bigl(f(x_k) - f(y)\bigr) \\
&\quad \le \lVert x_0 - y \rVert^2 - \lVert x_N - y \rVert^2 \\
&\qquad + \sum_{k=0}^{N-1} h_k^2\lVert z_k \rVert^2 \\
&\quad \le \lVert x_0 - y \rVert^2 + \sum_{k=0}^{N-1} h_k^2\lVert z_k \rVert^2
\end{aligned}
$$
이다. 수 $\tfrac{h_k}{H_N}$은 $0$ 이상이고 합이 $1$이다. [[jensen-inequality|옌센 부등식]]의 (1), (2)에 의해 $\hat{x}_N \in K$이고 $f(\hat{x}_N) \le \tfrac{1}{H_N}\sum_{k=0}^{N-1} h_kf(x_k)$이다. 가장 작은 값 $\min_{0 \le k < N} f(x_k)$도 이 가중평균 이하이다. 가중평균에서 $f(y)$를 뺀 것은 $\tfrac{1}{H_N}\sum_{k=0}^{N-1} h_k(f(x_k) - f(y))$이므로 위 부등식을 $2H_N$으로 나누면 결론이다.

**(4).** $h = \tfrac{R}{G\sqrt{N}}$이라 하면 $H_N = Nh$이고 $\hat{x}_N = \bar{x}_N$이다. $y = x_*$로 (3)을 쓰면 상계는
$$
\begin{aligned}
\frac{R^2 + Nh^2G^2}{2Nh} &= \frac{R^2 + R^2}{2Nh} \\
&= \frac{R^2}{Nh} = \frac{GR}{\sqrt{N}}
\end{aligned}
$$
이하이다.

**(5).** 하한을 $m$이라 하고 $\varepsilon$을 양수라 하자. $f(y) < m + \tfrac{\varepsilon}{2}$인 $y \in K$를 하나 잡는다. $h_k$가 $0$으로 수렴하므로 $k \ge M$인 모든 $k$에서 $h_kG^2 \le \tfrac{\varepsilon}{2}$인 자연수 $M$이 있다. $c = \lVert x_0 - y \rVert^2 + \sum_{k=0}^{M-1} h_k^2G^2$이라 하면, $N \ge M$일 때
$$
\begin{aligned}
&\lVert x_0 - y \rVert^2 + \sum_{k=0}^{N-1} h_k^2\lVert z_k \rVert^2 \\
&\quad \le c + \sum_{k=M}^{N-1} h_k \cdot \tfrac{\varepsilon}{2} \\
&\quad \le c + \tfrac{\varepsilon}{2}H_N
\end{aligned}
$$
이다. $H_N$은 $N$이 커질 때 줄지 않고 위로 유계가 아니므로, $N_0 \ge M$이 있어 $N \ge N_0$인 모든 $N$에서 $H_N > \tfrac{2c}{\varepsilon}$이고 $H_N > 0$이다. 이런 $N$에서 (3)에 의해
$$
\begin{aligned}
&\min_{0 \le k < N} f(x_k) \\
&\quad \le f(y) + \frac{c}{2H_N} + \frac{\varepsilon}{4} \\
&\quad < m + \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{4} + \tfrac{\varepsilon}{4} = m + \varepsilon
\end{aligned}
$$
이다. 왼쪽은 $m$ 이상이므로 수렴한다.

**(6)의 (i).** $x_k \in K$이므로 $f(x_k) \ge f_*$이고 $h_k \ge 0$이다. $y$를 $f|_K$의 최소점이라 하자. $z_k \ne 0_{\mathbb{R}^n}$이면 $f(y) = f_*$와 $h_k$를 (2)에 넣어
$$
\begin{aligned}
&\lVert x_{k+1} - y \rVert^2 \\
&\quad \le \lVert x_k - y \rVert^2 - \frac{(f(x_k) - f_*)^2}{\lVert z_k \rVert^2}
\end{aligned}
$$
을 얻는다. $z_k = 0_{\mathbb{R}^n}$이면 (2)에 의해 $x_{k+1} = x_k$이다.

**(6)의 (ii).** $0 \le k < N$이면
$$
\begin{aligned}
&(f(x_k) - f_*)^2 \\
&\quad \le G^2\bigl(\lVert x_k - y \rVert^2 - \lVert x_{k+1} - y \rVert^2\bigr)
\end{aligned}
$$
이다. $z_k \ne 0_{\mathbb{R}^n}$이면 (i)의 부등식과 $\lVert z_k \rVert \le G$에서 나온다. $z_k = 0_{\mathbb{R}^n}$이면 (2)에 의해 $x_k$는 $f$의 최소점이므로 $f(x_k) = f_*$이고 양쪽이 모두 $0$이다. $k = 0, \dots, N - 1$에 대하여 더하면 왼쪽의 합은 $G^2\lVert x_0 - y \rVert^2$ 이하이다. $f(x_k) - f_* \ge 0$이므로 왼쪽의 각 항은 $\bigl(\min_{0 \le k < N} f(x_k) - f_*\bigr)^2$ 이상이고, 그 합은 이것의 $N$배 이상이다. $N$으로 나누고 제곱근을 취한다.

**(6)의 (iii).** $f|_K$의 최소점 $y$를 하나 잡는다. (i)에 의해 $\lVert x_k - y \rVert^2$은 $k$가 커질 때 커지지 않고 $0$ 이상이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (2)에 의해 수렴하고, [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 이웃한 두 항의 차는 $0$으로 수렴한다. (ii)의 부등식은 모든 $k$에서 성립하므로 [[squeeze-lemma|조임 정리]]에 의해 $(f(x_k) - f_*)^2$은 $0$으로 수렴한다. $f(x_k) - f_* \ge 0$이므로 [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)에 의해 $f(x_k)$는 $f_*$로 수렴한다.

(i)에 의해 $x_1, x_2, \dots$은 유계이고 모든 항이 닫힌집합 $K$에 든다. 하이네–보렐 정리의 (5)에 의해 어떤 부분수열이 점 $q \in K$로 수렴한다. (1)의 (ii)에서 쓴 국소 립시츠 항목의 (3)의 (i)에 의해 $f$는 연속이므로 그 부분수열에서 $f$의 값은 $f(q)$로 수렴한다([[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (2)). 이 값은 $f_*$로도 수렴하므로 $f(q) = f_*$이고 $q$는 $f|_K$의 최소점이다. $\varepsilon$을 양수라 하면 $\lVert x_j - q \rVert < \varepsilon$인 $j$가 있고, (i)을 $y = q$에 쓰면 $k \ge j$인 모든 $k$에서 $\lVert x_k - q \rVert \le \lVert x_j - q \rVert < \varepsilon$이다. 곧 $x_k$는 $q$로 수렴한다.

**(7).** $f$는 아핀 함수 세 개의 최댓값이므로 볼록이다. $f(x) \ge -1$이고 $f(-1, -3) = \max\{-1, -1, -1\} = -1$이다. 원점에서 세 값은 $0$, $0$, $-1$이므로 $f(0_{\mathbb{R}^2}) = 0$이고, 모든 $x$에서 $f(x) \ge x_1 = f(0_{\mathbb{R}^2}) + \langle z, x \rangle$이므로 $z \in \partial f(0_{\mathbb{R}^2})$이다. $h > 0$이면 $f(-h, 0) = \max\{-h, 2h, -1\} = 2h$이다. $(-h, 0)$과 $(-1, -3)$ 사이의 거리의 제곱은 $(1 - h)^2 + 9$이고, 이것이 $10$보다 작은 것은 $0 < h < 2$일 때이다.
:::

## 예시와 반례

:::example[절댓값에서 오가는 점]
$\mathbb{R}$에서 $f(x) = |x|$이고 $x_0 = \tfrac{1}{2}$, 모든 $k$에서 $h_k = 1$이라 합시다. $x_0 > 0$이므로 $z_0 = 1$이고 $x_1 = -\tfrac{1}{2}$입니다. 여기서는 $z_1 = -1$이므로 $x_2 = \tfrac{1}{2}$이고, 점은 두 자리를 오갑니다. 지나온 점에서 가장 작은 값은 언제나 $\tfrac{1}{2}$입니다. (3)에 $G = 1$과 $y = 0$을 넣은 상계는 $\tfrac{1}{8N} + \tfrac{1}{2}$이고, $N$이 커져도 $\tfrac{1}{2}$ 아래로 내려가지 않습니다. 걸음을 줄이지 않으면 걸음의 길이만큼의 오차가 남습니다.

폴랴크 걸음을 쓰면 $h_0 = \tfrac{1}{2}$이고 $x_1 = 0$입니다. 한 걸음에 최소점에 닿습니다.
:::

:::example[내부가 비어 있는 제약 집합]
$\mathbb{R}^2$에서 $f(x) = |x_1 + x_2|$를 선분 $K = \{x \in \mathbb{R}^2 : x_2 = 0,\ |x_1| \le 1\}$ 위에서 최소화합시다. $x_0 = (1, 0)$이면 $z_0 = (1, 1)$입니다. $x_0 - h_0z_0 = (1 - h_0, -h_0)$은 선분을 벗어나지만, $0 \le h_0 \le 2$이면 가장 가까운 점은 $x_1 = (1 - h_0, 0)$입니다. $f$가 $\mathbb{R}^2$ 전체에서 정해져 있으므로 $K$의 내부가 공집합이어도 부분기울기의 길이는 $\sqrt{2}$ 이하입니다.
:::

:::example[가장 짧은 부분기울기로 바꾸면]
(7)의 함수에서 원점의 부분기울기 전체는 $(1, 0)$과 $(-2, 1)$을 잇는 선분입니다([[subgradient-of-a-maximum|최댓값의 부분기울기]]의 (4)). 원점에 가장 가까운 점은 $\tfrac{7}{10}(1, 0) + \tfrac{3}{10}(-2, 1) = \tfrac{1}{10}(1, 3)$입니다. 이 방향으로 옮기면 $0 < h \le 10$에서
$$
\begin{aligned}
&f\bigl(-\tfrac{h}{10}(1, 3)\bigr) \\
&\quad = \max\bigl\{-\tfrac{h}{10},\ -\tfrac{h}{10},\ -1\bigr\} \\
&\quad = -\tfrac{h}{10}
\end{aligned}
$$
이므로 값이 줄어듭니다. 정리의 상계는 어느 부분기울기를 받아도 성립하므로 가장 짧은 것을 찾을 필요는 없습니다.
:::

:::counterexample[걸음의 합이 유계이면]
$\mathbb{R}$에서 $f(x) = |x|$, $x_0 = 2$, $h_k = 2^{-(k+1)}$이라 합시다. 걸음은 $0$으로 수렴하지만 합은 $1$보다 작습니다. $x_k > 0$인 동안 $z_k = 1$이므로 $x_k = 1 + 2^{-k}$이고, 값은 $1$로 수렴합니다. 최솟값은 $0$입니다. (5)에서 합이 위로 유계가 아니라는 가정을 뺄 수 없습니다.
:::

:::counterexample[정의역이 닫힌집합뿐이면]
$K = \{x \in \mathbb{R} : x \ge 0\}$에서 $f(x) = -\sqrt{x}$는 볼록이지만 $\partial f(0) = \emptyset$입니다. $x_0 = 0$에서 시작하면 첫걸음을 뗄 부분기울기가 없습니다. $f$를 $K$를 포함하는 열린 볼록집합 위의 볼록함수로 두면 $K$의 모든 점에 부분기울기가 있고, $K$가 유계이면 (1)의 (ii)에 의해 길이도 막힙니다.
:::

## 확인 질문

:::check[최소점에서 시작하면]
$x_0$이 이미 $f|_K$의 최소점이면 $x_1 = x_0$입니까?

---

아닙니다. $\mathbb{R}$에서 $f(x) = |x|$, $x_0 = 0$이면 $z_0 = 1$도 부분기울기입니다. $h_0 = \tfrac{1}{2}$이면 $x_1 = -\tfrac{1}{2}$이고 값이 커집니다. $z_0 = 0$을 받거나 폴랴크 걸음 $h_0 = 0$을 쓰면 움직이지 않습니다.
:::

:::check[걸음의 수]
$\lVert x_0 - x_* \rVert \le 10$이고 부분기울기의 길이가 모두 $3$ 이하입니다. (4)로 값의 차를 $\tfrac{1}{10}$ 이하로 하려면 몇 걸음이면 충분합니까?

---

$\tfrac{30}{\sqrt{N}} \le \tfrac{1}{10}$이면 되므로 $N = 300^2 = 90000$이면 충분합니다. 이 상계로 셈하면, 값의 차를 열 배 작게 하는 데 걸음을 백 배로 늘려야 합니다. 차원 $n$은 이 셈에 들어가지 않습니다.
:::

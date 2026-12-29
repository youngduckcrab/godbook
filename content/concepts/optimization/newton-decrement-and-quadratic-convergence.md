---
title: 뉴턴 감소량과 이차 수렴
title_en: Newton Decrement and Quadratic Convergence
aliases: [뉴턴 감소량, 뉴턴 걸음, 자기일치 함수의 뉴턴 방법, Newton decrement, Newton step]
kind: theorem
field: optimization
msc: ["90C51", "49M15"]
level: undergrad
summary: 뉴턴 방법의 한 걸음을 국소 노름으로 잰 길이를 뉴턴 감소량이라 한다. 비퇴화 자기일치 함수에서 감소량 λ 가 1 보다 작으면 한 걸음 뒤의 점은 정의역에 들고 그 점의 감소량은 λ/(1 − λ) 의 제곱 이하이다. 이때 최소점이 정확히 하나 있고, 거기까지의 거리와 값의 차도 λ 만으로 누를 수 있다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, self-concordant-function, first-order-optimality-and-normal-cone, hessian-matrix, minimizers-of-closed-convex-functions, growth-of-self-concordant-functions, positive-definite-matrix, invertible-matrix, newton-method-in-rn, matrix, minimum-of-a-convex-function, jacobian-matrix, quadratic-form, partial-derivative, derivative-and-monotonicity, convexity-by-hessian]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "13.1 Self-concordant analysis of Newton's method, Definition 13.2 와 그 앞의 아핀 불변성의 문단 p.129, Definition 13.7, Theorem 13.8 과 증명 pp.132–133, 13.4 Convergence analysis, Lemma 13.16 의 증명 p.139"
    checked: original
    note: "p.129 는 가역행렬로 변수를 바꾸면 뉴턴 방법의 점들도 그 역행렬로 옮겨진다고 적는다. (1)의 (v)가 이 성질이다. (2)의 첫 부등식은 Theorem 13.8 의 상수가 1 인 경우이다. 출처의 정의는 세 번째 미분으로 쓴 것이고 이 항목의 정의와 글자가 다르다. 출처는 헤세 행렬의 차를 적분한 행렬의 연산자 노름을 재고, 이 항목은 벡터 하나와의 내적을 매개변수의 함수로 보고 도함수를 비교한다. (3)의 거리의 어림은 Lemma 13.16 의 증명 끝에 중심 경로의 점에 대하여 나오는 논법을 최소점에 쓴 것이다. 최소점이 있다는 것과 값의 차의 어림은 이 항목에서 증명을 새로 적은 것이다."
  - ref: bubeck-convex-optimization
    loc: "2.3.4 Constraints and the volumetric barrier p.254, 5.3.2 Traditional analysis of Newton's method p.320, 5.3.3 Self-concordant functions p.322, Definition 5.2, (5.5), Theorem 5.4 p.323"
    checked: original
    note: "(1)의 (iv)는 5.3.2 첫머리에서 뉴턴 방법을 이끌어 내는 이차 근사이고, (v)는 5.3.3 첫머리의 아핀 변환에 대한 불변성이다. (2)의 2λ² 은 Theorem 5.4, (3)의 거리의 어림은 (5.5)이다. 출처는 이 둘을 증명하지 않고 다른 책을 가리킨다. 2.3.4 는 자기일치 장벽에서 값과 최솟값의 차가 뉴턴 감소량과 밀접하게 관련된다고 식 없이 적는다. (3)의 값의 차의 어림이 그런 관계의 하나이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 볼록집합이고 $f : D \to \mathbb{R}$는 비퇴화 [[self-concordant-function|자기일치 함수]]이다. $\lVert \cdot \rVert_x$는 $f$가 $x \in D$에서 정하는 국소 노름, $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|그래디언트]], $\operatorname{Hess} f$는 [[hessian-matrix|헤세 행렬]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이고, $\eta_*(r) = -r - \ln(1 - r)$ $(0 \le r < 1)$은 [[growth-of-self-concordant-functions|자기일치 함수의 어림]]의 것이다.

$x \in D$에서 $\operatorname{Hess} f(x)$는 [[positive-definite-matrix|양의 정부호]]이므로 [[invertible-matrix|가역]]이다.
$$
\begin{aligned}
\operatorname{step}(x) &= -\operatorname{Hess} f(x)^{-1}\operatorname{grad} f(x), \\
\operatorname{dec}(x) &= \lVert \operatorname{step}(x) \rVert_x
\end{aligned}
$$
로 정하고, $\operatorname{step}(x) \in \mathbb{R}^n$을 $f$의 $x$에서의 **뉴턴 걸음**(Newton step), 실수 $\operatorname{dec}(x) \ge 0$을 **뉴턴 감소량**(Newton decrement)이라 한다. 함수를 밝힐 때는 $\operatorname{step}_f(x)$, $\operatorname{dec}_f(x)$로 쓴다.

1. (걸음과 감소량) $x \in D$라 하자.
   - (i)
     $$
     \begin{aligned}
     &\operatorname{dec}(x)^2 \\
     &\quad = -\langle \operatorname{grad} f(x), \operatorname{step}(x) \rangle
     \end{aligned}
     $$
     이고, 이것은 벡터 $\operatorname{Hess} f(x)^{-1}\operatorname{grad} f(x)$와 $\operatorname{grad} f(x)$의 내적과 같다.
   - (ii) 모든 $h \in \mathbb{R}^n$에서 $|\langle \operatorname{grad} f(x), h \rangle| \le \operatorname{dec}(x)\lVert h \rVert_x$이고, $\operatorname{dec}(x)$는 $\lVert h \rVert_x \le 1$인 $h \in \mathbb{R}^n$에 대한 $\langle \operatorname{grad} f(x), h \rangle$의 최댓값이다.
   - (iii) $\operatorname{dec}(x) = 0$인 것은 정확히 $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$일 때이고, 또 정확히 $x$가 $f$의 최소점일 때이다.
   - (iv) 모든 $h \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &f(x) + \langle \operatorname{grad} f(x), h \rangle \\
     &\qquad + \tfrac{1}{2}\lVert h \rVert_x^2 \\
     &\quad = f(x) - \tfrac{1}{2}\operatorname{dec}(x)^2 \\
     &\qquad + \tfrac{1}{2}\lVert h - \operatorname{step}(x) \rVert_x^2
     \end{aligned}
     $$
     이다. 따라서 왼쪽을 가장 작게 하는 $h$는 $\operatorname{step}(x)$ 하나이다. $x + \operatorname{step}(x)$는 사상 $\operatorname{grad} f : D \to \mathbb{R}^n$의 [[newton-method-in-rn|뉴턴 반복 함수]]의 $x$에서의 값이다.
   - (v) (아핀 변환) $A$가 가역인 $n \times n$ [[matrix|행렬]], $b \in \mathbb{R}^n$이고 $g(w) = f(Aw + b)$ $(Aw + b \in D)$이면, $g$는 비퇴화 자기일치 함수이고 $Aw + b \in D$인 모든 $w$에서 $A\operatorname{step}_g(w) = \operatorname{step}_f(Aw + b)$, $\operatorname{dec}_g(w) = \operatorname{dec}_f(Aw + b)$이다.
2. (**이차 수렴**) $x \in D$이고 $\lambda = \operatorname{dec}(x) < 1$이면 $x_+ = x + \operatorname{step}(x)$는 $D$의 점이고
   $$
   \operatorname{dec}(x_+) \le \left(\frac{\lambda}{1 - \lambda}\right)^2
   $$
   이다. 특히 $\lambda \le \tfrac{1}{4}$이면 $\operatorname{dec}(x_+) \le 2\lambda^2 \le \tfrac{1}{2}\lambda$이다.
3. (**최소점까지의 거리**) $f$가 최소점을 갖는 것은 정확히 $\operatorname{dec}(x) < 1$인 $x \in D$가 있을 때이다. 이때 최소점 $x_*$는 하나뿐이고, $\lambda = \operatorname{dec}(x) < 1$인 모든 $x \in D$에서
   $$
   \begin{aligned}
   \lVert x_* - x \rVert_x &\le \frac{\lambda}{1 - \lambda}, \\
   f(x) - f(x_*) &\le \eta_*(\lambda)
   \end{aligned}
   $$
   이다.
4. (경계값 $1$) $\{x \in \mathbb{R} : x > 0\}$의 $f(x) = -\ln x$는 비퇴화 자기일치 함수이고 모든 점에서 $\operatorname{dec}(x) = 1$이지만 최소점이 없다. 뉴턴 걸음 뒤의 점은 $2x$이고 감소량은 줄지 않는다. 따라서 (3)의 가정 $\operatorname{dec}(x) < 1$을 $\operatorname{dec}(x) \le 1$로 바꿀 수 없다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm and the Euclidean metric. Let $D \subseteq \mathbb{R}^n$ be a nonempty open convex set and $f : D \to \mathbb{R}$ a nondegenerate self-concordant function. Let $\lVert \cdot \rVert_x$ be the local norm determined by $f$ at $x \in D$; the gradient $\operatorname{grad} f$, the Hessian $\operatorname{Hess} f$, minimizers, and $\eta_*(r) = -r - \ln(1 - r)$ $(0 \le r < 1)$ are as defined earlier.

For $x \in D$ the matrix $\operatorname{Hess} f(x)$ is positive definite, hence invertible. Define
$$
\begin{aligned}
\operatorname{step}(x) &= -\operatorname{Hess} f(x)^{-1}\operatorname{grad} f(x), \\
\operatorname{dec}(x) &= \lVert \operatorname{step}(x) \rVert_x.
\end{aligned}
$$
We call $\operatorname{step}(x) \in \mathbb{R}^n$ the **Newton step** of $f$ at $x$ and the real number $\operatorname{dec}(x) \ge 0$ the **Newton decrement**. When the function has to be named we write $\operatorname{step}_f(x)$ and $\operatorname{dec}_f(x)$.

1. (Step and decrement) Let $x \in D$.
   - (i) We have
     $$
     \begin{aligned}
     &\operatorname{dec}(x)^2 \\
     &\quad = -\langle \operatorname{grad} f(x), \operatorname{step}(x) \rangle.
     \end{aligned}
     $$
     This equals the inner product of the vectors $\operatorname{Hess} f(x)^{-1}\operatorname{grad} f(x)$ and $\operatorname{grad} f(x)$.
   - (ii) $|\langle \operatorname{grad} f(x), h \rangle| \le \operatorname{dec}(x)\lVert h \rVert_x$ for all $h \in \mathbb{R}^n$, and $\operatorname{dec}(x)$ is the maximum of $\langle \operatorname{grad} f(x), h \rangle$ over $h \in \mathbb{R}^n$ with $\lVert h \rVert_x \le 1$.
   - (iii) $\operatorname{dec}(x) = 0$ if and only if $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$, and if and only if $x$ is a minimizer of $f$.
   - (iv) For all $h \in \mathbb{R}^n$,
     $$
     \begin{aligned}
     &f(x) + \langle \operatorname{grad} f(x), h \rangle \\
     &\qquad + \tfrac{1}{2}\lVert h \rVert_x^2 \\
     &\quad = f(x) - \tfrac{1}{2}\operatorname{dec}(x)^2 \\
     &\qquad + \tfrac{1}{2}\lVert h - \operatorname{step}(x) \rVert_x^2.
     \end{aligned}
     $$
     Hence $h = \operatorname{step}(x)$ is the only $h$ minimizing the left-hand side. The point $x + \operatorname{step}(x)$ is the value at $x$ of the Newton iteration function of the map $\operatorname{grad} f : D \to \mathbb{R}^n$.
   - (v) (Affine changes of variable) If $A$ is an invertible $n \times n$ matrix, $b \in \mathbb{R}^n$ and $g(w) = f(Aw + b)$ $(Aw + b \in D)$, then $g$ is a nondegenerate self-concordant function, and $A\operatorname{step}_g(w) = \operatorname{step}_f(Aw + b)$ and $\operatorname{dec}_g(w) = \operatorname{dec}_f(Aw + b)$ for all $w$ with $Aw + b \in D$.
2. (**Quadratic convergence**) If $x \in D$ and $\lambda = \operatorname{dec}(x) < 1$, then $x_+ = x + \operatorname{step}(x)$ is a point of $D$ and
   $$
   \operatorname{dec}(x_+) \le \left(\frac{\lambda}{1 - \lambda}\right)^2.
   $$
   In particular, if $\lambda \le \tfrac{1}{4}$, then $\operatorname{dec}(x_+) \le 2\lambda^2 \le \tfrac{1}{2}\lambda$.
3. (**Distance to the minimizer**) $f$ has a minimizer if and only if there is $x \in D$ with $\operatorname{dec}(x) < 1$. In that case the minimizer $x_*$ is unique, and for every $x \in D$ with $\lambda = \operatorname{dec}(x) < 1$,
   $$
   \begin{aligned}
   \lVert x_* - x \rVert_x &\le \frac{\lambda}{1 - \lambda}, \\
   f(x) - f(x_*) &\le \eta_*(\lambda).
   \end{aligned}
   $$
4. (The boundary value $1$) On $\{x \in \mathbb{R} : x > 0\}$ the function $f(x) = -\ln x$ is nondegenerate and self-concordant, $\operatorname{dec}(x) = 1$ at every point, and $f$ has no minimizer. The point after a Newton step is $2x$, and the decrement does not decrease. Hence the hypothesis $\operatorname{dec}(x) < 1$ in (3) cannot be replaced by $\operatorname{dec}(x) \le 1$.
:::

## 직관

최소점을 찾는다는 것은 그래디언트가 영벡터인 점을 찾는 일입니다. 뉴턴 방법은 지금 있는 점에서 함수를 이차함수로 바꾸고, 그 이차함수의 바닥으로 한 번에 뜁니다((1)의 (iv)). 근사가 맞는 범위 안에서 뛰면 거의 바닥에 도착하고, 범위를 넘어 뛰면 엉뚱한 곳에 떨어집니다. 그러니 뛰기 전에 물어야 할 것은 "이 걸음은 긴가 짧은가"입니다.

뉴턴 감소량 $\operatorname{dec}(x)$는 그 물음의 답입니다. 걸음의 길이를 함수 자신의 자, 곧 국소 노름으로 잰 수입니다. 답이 $1$보다 작으면 짧은 걸음입니다. 떨어지는 점이 정의역 안이고, 거기서 다시 잰 감소량은 대략 앞의 값의 제곱입니다. $0.1$이면 다음은 $0.013$보다 작고, 그다음은 $0.0002$보다 작습니다. 맞는 자릿수가 걸음마다 거의 두 배가 됩니다.

[[newton-method-in-rn|여러 변수의 뉴턴 방법]]에서도 근 가까이에서 이차로 수렴한다는 것을 보았습니다. 거기서 "가까이"의 뜻은 근에서의 역행렬의 크기와 미분의 립시츠 상수로 정해졌는데, 근을 모르면 확인할 수 없는 수입니다. 여기서는 지금 있는 점에서 계산할 수 있는 수 하나로 판정합니다. 단위를 바꾸어도 판정이 바뀌지 않는다는 것이 (1)의 (v)입니다.

(3)은 더 놀라운 말을 합니다. 최소점이 있는지 모르는 상태에서도, 한 점에서 계산한 수가 $1$보다 작기만 하면 최소점이 있습니다. 접평면은 국소 노름으로 한 칸에 많아야 $\lambda$씩 내려가는데, 함수는 접평면에서 결국 한 칸에 거의 $1$씩 떠오르기 때문입니다. 내려가는 쪽이 지면 함수값은 언젠가 다시 올라갑니다.

## 증명

:::idea
(2)에서는 $\operatorname{grad} f(x_+)$와 임의의 벡터 $w$의 내적을 누릅니다. 헤세 행렬이 바뀌지 않는다면 이 내적은 $0$입니다. 실제 값은 $x$에서 $x_+$까지 가는 동안 헤세 행렬이 바뀐 만큼이고, 그 양은 자기일치의 정의가 누릅니다. (3)에서는 $f(y) \le f(x)$인 점의 집합이 유계임을 보이고 닫힌 볼록함수의 최소점의 존재를 씁니다.
:::

:::hint
$H$가 양의 정부호이고 $B$가 대칭행렬이며 모든 $v$에서 $|\langle Bv, v \rangle| \le c\langle Hv, v \rangle$이면, $|\langle Bu, w \rangle|$는 무엇으로 누를 수 있을까요? 극화 항등식을 써 보세요.
:::

:::hint
$f(y) \le f(x)$이고 $r = \lVert y - x \rVert_x$이면, 함수는 접평면보다 $\eta(r) = r - \ln(1 + r)$ 이상 위에 있는데 접평면은 많아야 $\lambda r$만큼 내려갑니다. $\eta(r) \le \lambda r$인 $r$는 얼마나 클 수 있습니까?
:::

:::proof
"자기일치 (n)"은 [[self-concordant-function|자기일치 함수]]의, "어림 (n)"은 자기일치 함수의 어림의, "일계 (n)"은 일계 최적성 조건과 법선 뿔의 번호이다. 자기일치 함수의 정의의 두 조건은 (a), (b)로 쓰고, $\eta(r) = r - \ln(1 + r)$ $(r \ge 0)$은 어림의 것이다. $\operatorname{Hess} f(x)$가 가역이라는 것은 양의 정부호 행렬의 (6)의 (i)이다. $x$를 고정하고 $H = \operatorname{Hess} f(x)$, $s = \operatorname{step}(x)$, $\lambda = \operatorname{dec}(x)$로 쓴다. 정의에 의해 $Hs = -\operatorname{grad} f(x)$이다. $f$가 비퇴화이므로 $\lVert v \rVert_x = 0$인 것은 정확히 $v = 0_{\mathbb{R}^n}$일 때이다.

**(1)의 (i).** $\lambda^2 = \langle Hs, s \rangle = -\langle \operatorname{grad} f(x), s \rangle$이고, 여기에 $s = -H^{-1}\operatorname{grad} f(x)$를 넣는다.

**(1)의 (ii).** $\langle \operatorname{grad} f(x), h \rangle = -\langle Hs, h \rangle$이므로 자기일치 (1)의 (i)에 의해 부등식이 성립하고, $\lVert h \rVert_x \le 1$이면 왼쪽은 $\lambda$ 이하이다. $\lambda > 0$이면 $h = -\lambda^{-1}s$에서 $\lVert h \rVert_x = 1$이고 값은 $\lambda^{-1}\lambda^2 = \lambda$이다. $\lambda = 0$이면 $h = 0_{\mathbb{R}^n}$에서 값이 $0$이다.

**(1)의 (iii).** $\lambda = 0$인 것은 정확히 $s = 0_{\mathbb{R}^n}$일 때이고, $H$가 가역이므로 정확히 $\operatorname{grad} f(x) = 0_{\mathbb{R}^n}$일 때이다. [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (3)에 의해 이것은 $x$가 최소점이라는 것과 같다.

**(1)의 (iv).** $H$가 대칭행렬이므로
$$
\begin{aligned}
\lVert h - s \rVert_x^2 &= \lVert h \rVert_x^2 - 2\langle Hs, h \rangle + \lambda^2 \\
&= \lVert h \rVert_x^2 + 2\langle \operatorname{grad} f(x), h \rangle \\
&\quad + \lambda^2
\end{aligned}
$$
이다. 이것이 등식이고, $\lVert h - s \rVert_x = 0$인 $h$는 $s$뿐이다. 헤세 행렬의 (1)에 의해 $\operatorname{grad} f$의 성분 함수 $\partial_\ell f$는 연속미분가능하므로 $\operatorname{grad} f$는 $x$에서 미분가능하고, 그 [[jacobian-matrix|야코비 행렬]]의 $(\ell, m)$ 성분은 $\partial_m\partial_\ell f(x)$, 곧 $H$의 성분이다. 따라서 뉴턴 반복 함수의 값은 $x - H^{-1}\operatorname{grad} f(x) = x + s$이다.

**(1)의 (v).** $f$의 정의역의 점은 모두 $Aw + b$ 꼴이므로 $g$의 정의역은 공집합이 아니고, $A$의 열들은 일차독립이다. 자기일치 (4)의 (iii), (iv)에 의해 $g$는 비퇴화 자기일치 함수이다. $x = Aw + b$라 하자. 일계 (1)의 (iii)과 자기일치 (4)의 (iii)에 의해 $\operatorname{grad} g(w) = A^T\operatorname{grad} f(x)$, $\operatorname{Hess} g(w) = A^THA$이다. $A^THA(A^{-1}s) = A^THs = -\operatorname{grad} g(w)$이므로 $\operatorname{step}_g(w) = A^{-1}s$이다. 국소 노름의 식에서 $\operatorname{dec}_g(w) = \lVert A(A^{-1}s) \rVert_{f,x} = \lambda$이다.

**(2).** $\lVert x_+ - x \rVert_x = \lambda < 1$이므로 (a)에 의해 $x_+ \in D$이다. $0 \le t \le 1$에서 $z_t = x + ts$로 쓰면 $D$가 볼록이므로 $z_t \in D$이다. $B_t = \operatorname{Hess} f(z_t) - H$로 두고
$$
c_t = \frac{1}{(1 - t\lambda)^2} - 1
$$
로 두자. $\lVert z_t - x \rVert_x = t\lambda < 1$이므로 (b)를 제곱하면 모든 $v \in \mathbb{R}^n$에서
$$
\begin{aligned}
\bigl((1 - t\lambda)^2 - 1\bigr)\lVert v \rVert_x^2 &\le \langle B_tv, v \rangle \\
&\le c_t\lVert v \rVert_x^2
\end{aligned}
$$
이다. 양수 $a$에서 $a + a^{-1} \ge 2$이므로 $1 - (1 - t\lambda)^2 \le c_t$이고, 따라서 $|\langle B_tv, v \rangle| \le c_t\lVert v \rVert_x^2$이다.

이제 모든 $u, w \in \mathbb{R}^n$에서 $|\langle B_tu, w \rangle| \le c_t\lVert u \rVert_x\lVert w \rVert_x$이다. $u$나 $w$가 영벡터이면 두 쪽이 $0$이다. 아니면 $u$, $w$를 각각의 국소 노름으로 나누어 $\lVert u \rVert_x = \lVert w \rVert_x = 1$이라 해도 되고, 이때 [[quadratic-form|쌍선형 형식과 이차형식]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
|\langle B_tu, w \rangle| &\le \tfrac{1}{4}c_t\bigl(\lVert u + w \rVert_x^2 \\
&\quad + \lVert u - w \rVert_x^2\bigr) \\
&= \tfrac{1}{2}c_t\bigl(\lVert u \rVert_x^2 + \lVert w \rVert_x^2\bigr) = c_t
\end{aligned}
$$
이다.

$w \in \mathbb{R}^n$을 고정하고 $0 \le t \le 1$에서
$$
\begin{aligned}
E(t) &= \langle \operatorname{grad} f(z_t) - \operatorname{grad} f(x), w \rangle \\
&\quad - t\langle Hs, w \rangle
\end{aligned}
$$
로 두자. $\partial_\ell f$는 연속미분가능하므로 일계 (1)의 (i)과 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $t$에서의 값이 $\partial_\ell f(z_t)$인 함수의 도함수는 $\operatorname{Hess} f(z_t)s$의 $\ell$번째 성분이다. 따라서
$$
\begin{aligned}
E'(t) &= \langle \operatorname{Hess} f(z_t)s, w \rangle - \langle Hs, w \rangle \\
&= \langle B_ts, w \rangle
\end{aligned}
$$
이고 $|E'(t)| \le \lambda c_t\lVert w \rVert_x$이다. 한편 $P(t) = (1 - t\lambda)^{-1} - 1 - t\lambda$는 $P(0) = 0$, $P'(t) = \lambda c_t$를 만족한다. $E(0) = 0$이므로 $\lVert w \rVert_xP(t) - E(t)$와 $\lVert w \rVert_xP(t) + E(t)$는 $0$에서 $0$이고, 도함수가 $0$ 이상이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이다. $Hs = -\operatorname{grad} f(x)$에서 $E(1) = \langle \operatorname{grad} f(x_+), w \rangle$이므로
$$
\begin{aligned}
|\langle \operatorname{grad} f(x_+), w \rangle| &\le P(1)\lVert w \rVert_x \\
&= \frac{\lambda^2}{1 - \lambda}\lVert w \rVert_x \\
&\le \frac{\lambda^2}{(1 - \lambda)^2}\lVert w \rVert_{x_+}
\end{aligned}
$$
이다. 마지막에는 (b)의 $(1 - \lambda)\lVert w \rVert_x \le \lVert w \rVert_{x_+}$를 썼다. (1)의 (ii)를 $x_+$에 쓰면, 왼쪽은 $\lVert w \rVert_{x_+} \le 1$인 어떤 $w$에서 $\operatorname{dec}(x_+)$가 되므로 부등식을 얻는다.

$\lambda \le \tfrac{1}{4}$이면 $(1 - \lambda)^{-2} \le \tfrac{16}{9} < 2$이고 $2\lambda^2 \le \tfrac{1}{2}\lambda$이다.

**(3).** 최소점 $p$가 있으면 (1)의 (iii)에 의해 $\operatorname{dec}(p) = 0 < 1$이다. 거꾸로 $x \in D$에서 $\lambda = \operatorname{dec}(x) < 1$이라 하자.

*존재와 유일.* $y \in D$가 $f(y) \le f(x)$를 만족하고 $r = \lVert y - x \rVert_x$이면, 어림 (3)의 (ii)와 (1)의 (ii)에 의해
$$
\begin{aligned}
\eta(r) &\le f(y) - f(x) \\
&\quad - \langle \operatorname{grad} f(x), y - x \rangle \le \lambda r
\end{aligned}
$$
이다. 어림 (1)의 (iv)에 의해 $r \le 4(1 - \lambda)^{-2}$이다. 자기일치 (1)의 (ii)의 양수 $c$를 쓰면 $\lVert y - x \rVert \le c^{-1}r$이므로, 집합 $\{y \in D : f(y) \le f(x)\}$는 유계이고 $x$를 품는다. 어림 (4)에 의해 $f$는 닫힌 볼록함수이므로 닫힌 볼록함수의 최소점의 (1)에 의해 최소점이 있다. 모든 점에서 헤세 행렬이 양의 정부호이므로 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $f$는 순볼록이고, 볼록함수의 최솟값의 (2)에 의해 최소점은 하나뿐이다. 이것을 $x_*$라 하자.

*어림.* $r = \lVert x_* - x \rVert_x$라 하자. $\operatorname{grad} f(x_*) = 0_{\mathbb{R}^n}$이므로 어림 (3)의 (i)과 (1)의 (ii)에 의해
$$
\begin{aligned}
\frac{r^2}{1 + r} &\le -\langle \operatorname{grad} f(x), x_* - x \rangle \\
&\le \lambda r
\end{aligned}
$$
이다. $r = 0$이면 첫 결론이 성립하고, $r > 0$이면 $r \le \lambda(1 + r)$이므로 $r \le \lambda(1 - \lambda)^{-1}$이다. 또 어림 (3)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
&f(x) - f(x_*) \\
&\quad \le -\langle \operatorname{grad} f(x), x_* - x \rangle - \eta(r) \\
&\quad \le \lambda r - \eta(r) \le \eta_*(\lambda)
\end{aligned}
$$
이다.

**(4).** 자기일치 (3)의 (i)에 의해 $f$는 비퇴화 자기일치 함수이다. $f'(x) = -x^{-1}$, $f''(x) = x^{-2}$이므로 걸음은 $-x^2(-x^{-1}) = x$이고 감소량은 $x \cdot x^{-1} = 1$이다. 뉴턴 걸음 뒤의 점은 $x + x = 2x$이고 거기서도 감소량은 $1$이다. (1)의 (iii)에 의해 최소점은 없다.
:::

## 예시와 반례

:::example[제곱이 정확히 맞는 경우]
$x > 0$에서 $f(x) = x - \ln x$를 봅시다. [[self-concordant-function|자기일치 함수]]의 (4)의 (i)에 의해 비퇴화 자기일치 함수입니다. $f'(x) = 1 - 1/x$, $f''(x) = 1/x^2$이므로 걸음은 $x - x^2$, 감소량은 $|1 - x|$이고 최소점은 $1$입니다. $0 < x < 2$이면 다음 점은 $x(2 - x)$이고
$$
1 - x(2 - x) = (1 - x)^2
$$
이므로 새 감소량은 앞의 것의 정확한 제곱입니다. $x = 3/4$이면 $\lambda = 1/4$이고 다음 감소량은 $1/16$입니다. (2)의 어림 $2\lambda^2 = 1/8$보다 작습니다. 또 $0 < x < 1$이면 $\lambda = 1 - x$이고 $\lVert 1 - x \rVert_x = (1 - x)/x = \lambda/(1 - \lambda)$, $f(x) - f(1) = \eta_*(\lambda)$이므로 (3)의 두 부등식이 등식입니다.
:::

:::example[이차함수는 한 걸음]
$f(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle$이고 $A$가 양의 정부호이면 이차 근사가 함수 자신이므로 어디서 출발해도 한 걸음에 최소점 $-A^{-1}b$에 닿습니다. 감소량이 $1$보다 커도 그렇습니다. (2)의 $\lambda < 1$은 충분조건입니다.
:::

:::counterexample[자기일치가 아니면 짧은 걸음도 벽을 넘는다]
$x > 0$에서 $f(x) = x - \tfrac{1}{4}\ln x$를 봅시다. $\tfrac{1}{4} < 1$이므로 자기일치 함수가 아닙니다. $x = 1/2$에서 $f'(x) = 1/2$, $f''(x) = 1$이므로 걸음은 $-1/2$이고 감소량은 $1/2$입니다. $1$보다 작은데도 다음 점 $0$은 정의역에 없습니다.
:::

## 확인 질문

:::check[뉴턴 걸음과 가장 가파른 방향]
$\operatorname{dec}(x) > 0$일 때 뉴턴 걸음은 함수값이 줄어드는 방향입니까? $-\operatorname{grad} f(x)$ 방향과는 무엇이 다릅니까?

---

줄어드는 방향입니다. 그 방향의 미분계수가 $\langle \operatorname{grad} f(x), \operatorname{step}(x) \rangle = -\operatorname{dec}(x)^2 < 0$입니다. $-\operatorname{grad} f(x)$는 길이를 보통의 노름으로 잴 때 가장 빨리 내려가는 방향이고, 뉴턴 걸음은 길이를 국소 노름으로 잴 때 가장 빨리 내려가는 방향입니다((1)의 (ii)의 증명에서 최댓값을 주는 $h$가 $-\operatorname{step}(x)/\operatorname{dec}(x)$입니다).
:::

:::check[멈추어도 되는 때]
어떤 점에서 $\operatorname{dec}(x) = 0.1$로 계산되었습니다. $f(x)$는 최솟값보다 얼마나 클 수 있습니까?

---

$\eta_*(0.1)$ 이하입니다. [[growth-of-self-concordant-functions|자기일치 함수의 어림]]의 (1)의 (ii)에 의해 이것은 $0.1^2/(2 \cdot 0.9)$ 이하, 곧 $0.0056$보다 작습니다. 최솟값을 몰라도 지금 있는 점에서 계산한 수만으로 언제 멈출지 정할 수 있습니다.
:::

---
title: 일차 방법의 하한
title_en: A Lower Bound for First-Order Methods
aliases: [일차 방법의 하한, 그래디언트 생성 조건, lower bound for smooth convex minimization, gradient span condition, oracle complexity lower bound]
kind: theorem
field: optimization
msc: ["90C25", "68Q25"]
level: undergrad
summary: 시작점에서 지금까지 본 그래디언트들의 일차결합만큼만 옮기는 방법은, 차원이 걸음 수에 견주어 충분히 크면 N걸음 뒤의 값의 차를 1/N²보다 빠른 차수로 줄이지 못한다. 이 사실을 모든 방법에 똑같이 어려운 이차함수 하나를 만들어 증명한다.
requires: [standard-inner-product, norm-in-inner-product-space, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, functions-with-lipschitz-gradient, linear-combination-and-span, gradient-descent, matrix, self-adjoint-map, standard-basis, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.5 Lower bounds, (3.15) p.280, Theorem 3.14 와 증명 pp.282–283"
    checked: original
    note: "(2)의 함수와 상수 3/32 는 출처의 것이다. 출처는 시작점을 원점으로 두고 1 부터 번호를 붙이며, 이 항목은 아무 시작점에서 0 부터 번호를 붙인다. 출처는 앞쪽 성분만 0 이 아닌 점에서의 어림을 크기가 다른 같은 꼴의 이차함수의 최솟값으로 얻고, 이 항목은 코시–슈바르츠 부등식으로 바로 얻는다."
  - ref: chewi-lectures-on-optimization
    loc: "4.2 Lower bounds, Definition 4.3 과 Theorem 4.4 p.26, 증명 pp.27–28, 4 의 연습문제 Exercise 4.1 p.28"
    checked: original
    note: "Definition 4.3 이 이 항목의 그래디언트 생성 조건이고, Theorem 4.4 는 (2)를 상수를 적지 않은 꼴로 말한다. 그 증명의 함수는 시작점이 원점일 때 (2)의 함수와 같다. (3)은 Exercise 4.1 이 증명하게 하는 부등식이고, 상수 1/8 은 이 항목에서 계산했다."
  - ref: habring-convex-optimization
    loc: "6 Acceleration 의 첫머리, (6.1)과 (6.2), p.53"
    checked: original
    note: "그래디언트 생성 조건과 상수 3/32 의 하한을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 것이고, $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]]의 것이다. 점의 번호와 섞이지 않게 $z \in \mathbb{R}^n$의 $i$번째 성분을 $z(i)$로 쓴다.

**그래디언트 생성 조건.** $f : \mathbb{R}^n \to \mathbb{R}$가 모든 점에서 미분가능하고 $N$이 $0$ 이상인 정수라 하자. $\mathbb{R}^n$의 점 $y_0, y_1, \dots, y_N$이 $f$에 대하여 **그래디언트 생성 조건**(gradient span condition)을 만족하는 것은 정확히 $1 \le k \le N$인 모든 정수 $k$에서
$$
\begin{aligned}
&y_k - y_0 \in \operatorname{span}\bigl(\operatorname{grad} f(y_0), \\
&\qquad \dots, \operatorname{grad} f(y_{k-1})\bigr)
\end{aligned}
$$
일 때이다. $N = 0$이면 언제나 만족한다.

다음이 성립한다.

1. (경사하강법) $h_0, h_1, \dots$이 실수이고 $0$ 이상인 모든 정수 $k$에서 $y_{k+1} = y_k - h_k\operatorname{grad} f(y_k)$이면, 모든 $N$에서 $y_0, \dots, y_N$은 $f$에 대하여 그래디언트 생성 조건을 만족한다. 걸음이 정해진 [[gradient-descent|경사하강법]]과 되돌아가며 걸음을 정하는 경사하강법이 모두 여기에 든다.
2. (하한) $N$이 $0$ 이상인 정수이고 $n \ge 2N + 1$이며 $L$이 양수이고 $x_0 \in \mathbb{R}^n$이라 하자. $z = x - x_0$으로 적고
   $$
   \begin{aligned}
   &f(x) \\
   &\quad = \tfrac{L}{8}\Bigl(z(1)^2 + z(2N + 1)^2 \\
   &\qquad + \sum_{i=1}^{2N} \bigl(z(i) - z(i + 1)\bigr)^2 \\
   &\qquad - 2z(1)\Bigr)
   \end{aligned}
   $$
   로 정한 $f : \mathbb{R}^n \to \mathbb{R}$는 볼록이고 그래디언트가 $L$-립시츠이다. $1 \le i \le 2N + 1$이면 $w(i) = 1 - \tfrac{i}{2N + 2}$, $i > 2N + 1$이면 $w(i) = 0$인 $w \in \mathbb{R}^n$에 대하여 $x_* = x_0 + w$는 $f$의 최소점이다. $y_0 = x_0$이고 $y_0, \dots, y_N$이 $f$에 대하여 그래디언트 생성 조건을 만족하면, $0 \le k \le N$인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &f(y_k) - f(x_*) \\
   &\quad \ge \frac{3L\lVert x_0 - x_* \rVert^2}{32(N + 1)^2}
   \end{aligned}
   $$
   이다.
3. (점도 가까워지지 않는다) (2)에서 $0 \le k \le N$인 모든 정수 $k$에서
   $$
   \lVert y_k - x_* \rVert^2 \ge \tfrac{1}{8}\lVert x_0 - x_* \rVert^2
   $$
   이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and the norm $\lVert \cdot \rVert$. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, minimizers are as in the entry on minimizers of closed convex functions, the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient, and $\operatorname{span}$ is as in the entry on linear combinations and span. To avoid confusion with the numbering of points, we write $z(i)$ for the $i$-th component of $z \in \mathbb{R}^n$.

**Gradient span condition.** Let $f : \mathbb{R}^n \to \mathbb{R}$ be differentiable at every point and let $N$ be an integer with $N \ge 0$. Points $y_0, y_1, \dots, y_N$ of $\mathbb{R}^n$ satisfy the **gradient span condition** for $f$ exactly when, for all integers $k$ with $1 \le k \le N$,
$$
\begin{aligned}
&y_k - y_0 \in \operatorname{span}\bigl(\operatorname{grad} f(y_0), \\
&\qquad \dots, \operatorname{grad} f(y_{k-1})\bigr).
\end{aligned}
$$
If $N = 0$, it is always satisfied.

The following hold.

1. (Gradient descent) If $h_0, h_1, \dots$ are real numbers and $y_{k+1} = y_k - h_k\operatorname{grad} f(y_k)$ for all integers $k \ge 0$, then for every $N$ the points $y_0, \dots, y_N$ satisfy the gradient span condition for $f$. Both gradient descent with a fixed step size and gradient descent with the step chosen by backtracking are of this kind.
2. (Lower bound) Let $N$ be an integer with $N \ge 0$, let $n \ge 2N + 1$, let $L$ be a positive number, and let $x_0 \in \mathbb{R}^n$. Writing $z = x - x_0$, the function $f : \mathbb{R}^n \to \mathbb{R}$ defined by
   $$
   \begin{aligned}
   &f(x) \\
   &\quad = \tfrac{L}{8}\Bigl(z(1)^2 + z(2N + 1)^2 \\
   &\qquad + \sum_{i=1}^{2N} \bigl(z(i) - z(i + 1)\bigr)^2 \\
   &\qquad - 2z(1)\Bigr)
   \end{aligned}
   $$
   is convex and its gradient is $L$-Lipschitz. For $w \in \mathbb{R}^n$ with $w(i) = 1 - \tfrac{i}{2N + 2}$ if $1 \le i \le 2N + 1$ and $w(i) = 0$ if $i > 2N + 1$, the point $x_* = x_0 + w$ is a minimizer of $f$. If $y_0 = x_0$ and $y_0, \dots, y_N$ satisfy the gradient span condition for $f$, then for all integers $k$ with $0 \le k \le N$
   $$
   \begin{aligned}
   &f(y_k) - f(x_*) \\
   &\quad \ge \frac{3L\lVert x_0 - x_* \rVert^2}{32(N + 1)^2}.
   \end{aligned}
   $$
3. (The points do not get close either) In (2), for all integers $k$ with $0 \le k \le N$
   $$
   \lVert y_k - x_* \rVert^2 \ge \tfrac{1}{8}\lVert x_0 - x_* \rVert^2.
   $$
:::

## 직관

방이 한 줄로 늘어선 어두운 건물을 생각해 봅시다. 첫 방의 불만 켜져 있고, 어느 방에 들어가야 그 옆방의 스위치가 보입니다. 아무리 영리한 사람도 한 번에 방 하나씩만 새로 알게 됩니다. (2)의 함수가 이런 건물입니다. 시작점에서 그래디언트는 첫 성분만 $0$이 아니고, $k$번째 성분까지 움직여 본 뒤에야 $k + 1$번째 성분이 드러납니다.

그래서 $N$걸음 안에는 앞의 $N$개 성분만 움직일 수 있습니다. 최소점에 가려면 앞의 $2N + 1$개 성분을 모두 움직여야 하므로, 절반이 넘는 성분을 건드리지도 못한 채 멈추게 됩니다. 이때 남은 값의 차를 처음 거리의 제곱과 견주면 $\tfrac{1}{N^2}$ 정도입니다.

여기서 막는 것은 방법의 솜씨가 아니라 정보의 양입니다. 그래디언트 생성 조건은 "지금까지 본 그래디언트의 방향으로만 움직인다"는 약속일 뿐, 계수를 어떻게 정하는지는 묻지 않습니다. 차원이 크다는 가정도 필요합니다. 건물에 방이 몇 개 없으면 곧 다 둘러볼 수 있기 때문입니다.

## 증명

:::idea
함수의 이차 부분은 이웃한 성분끼리만 섞는다. 그래서 앞의 $k$개 성분만 $0$이 아닌 점의 그래디언트는 앞의 $k + 1$개 성분만 $0$이 아닐 수 있고, 귀납법으로 $y_k - x_0$은 앞의 $k$개 성분만 쓴다. 그런 점에서의 값을 코시–슈바르츠 부등식으로 아래에서 누르고 최솟값과 견준다.
:::

:::hint
$z(N + 1) = 0$이면 $z(1)$은 $N$개의 차 $z(i) - z(i + 1)$의 합입니다. 이 차의 제곱의 합을 $z(1)^2$으로 아래에서 눌러 봅니다.
:::

:::hint
$w(0) = 1$, $w(2N + 2) = 0$으로 생각하면 $w(i)$는 $i$의 일차식입니다. $2w(i) - w(i - 1) - w(i + 1)$은 얼마입니까?
:::

:::proof
"일계 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 번호이다.

**(1).** $y_k - y_0$은 $j = 0, \dots, k - 1$에서 $-h_j\operatorname{grad} f(y_j)$를 더한 것이므로 그 그래디언트들의 일차결합이다. 되돌아가며 걸음을 정하는 경우에는 경사하강법의 (4)의 (ii)의 기호로 $h_k = 1/L_{k+1}$이다.

**(2)의 함수.** $d = 2N + 1$이라 하자. $A$를 $n \times n$ [[matrix|행렬]]로서, $1 \le i \le d$에서 $(i, i)$ 성분이 $2$이고, $1 \le i \le d - 1$에서 $(i, i + 1)$ 성분과 $(i + 1, i)$ 성분이 $-1$이며 나머지 성분은 $0$인 것이라 하자. $A$는 [[self-adjoint-map|대칭행렬]]이다. 제곱을 펼치면
$$
\begin{aligned}
\langle Az, z \rangle &= 2\sum_{i=1}^{d} z(i)^2 \\
&\quad - 2\sum_{i=1}^{d-1} z(i)z(i + 1) \\
&= z(1)^2 + z(d)^2 \\
&\quad + \sum_{i=1}^{d-1} \bigl(z(i) - z(i + 1)\bigr)^2
\end{aligned}
$$
이다($d = 1$이면 뒤의 합은 $0$이고 $\langle Az, z \rangle = 2z(1)^2$이다). [[standard-basis|표준기저]]의 첫 벡터를 $e_1$이라 하면 $f(x) = F(x - x_0)$이고
$$
F(z) = \tfrac{1}{2}\bigl\langle \tfrac{L}{4}Az, z \bigr\rangle - \tfrac{L}{4}\langle e_1, z \rangle
$$
이다. $(a - b)^2 \le 2a^2 + 2b^2$이므로 $0 \le \langle Az, z \rangle \le 4\lVert z \rVert^2$이다. 실제로 오른쪽 합에서 $z(i)^2$에 붙는 계수를 세면, $d \ge 2$일 때 $i = 1$과 $i = d$에서 $3$, 그 사이에서 $4$이고, $d = 1$이면 $2$이다. $z = x - x_0$으로 쓰면 일계 (1)의 (iii)과 (iv)에 의해
$$
\operatorname{grad} f(x) = \tfrac{L}{4}(Az - e_1)
$$
이다. 두 점에서의 그래디언트의 차와 점의 차 $v$의 내적은 $\tfrac{L}{4}\langle Av, v \rangle \ge 0$이므로 일계 (2)의 (ii)에 의해 $f$는 볼록이다. $0 \le \langle \tfrac{L}{4}Av, v \rangle \le L\lVert v \rVert^2$이므로 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)에 의해 $F$의 그래디언트는 $L$-립시츠이고, $f$의 그래디언트도 그렇다.

**(2)의 최소점.** $w(0) = 1$이라 두면 $0 \le i \le d$에서 $w(i) = 1 - \tfrac{i}{d + 1}$이다. 이 식은 $i = d + 1$에서 $0$이고, $n > d$이면 $w(d + 1) = 0$이므로 이때도 맞는다. $1 \le i \le d$에서 $2w(i) - w(i - 1) - w(i + 1) = 0$이고(여기서 $w(d + 1)$은 $0$으로 읽는다), $Aw$의 $i$번째 성분은 $i \ge 2$이면 이 값이고 $i = 1$이면 이 값에 $w(0) = 1$을 더한 것이다. $i > d$에서 $Aw$의 성분은 $0$이다. 곧 $Aw = e_1$이고 $\operatorname{grad} f(x_*) = 0_{\mathbb{R}^n}$이므로 일계 (4)의 (ii)와 (iii)에 의해 $x_*$는 $f$의 최소점이다. 값은
$$
\begin{aligned}
f(x_*) &= \tfrac{L}{8}\langle e_1, w \rangle - \tfrac{L}{4}\langle e_1, w \rangle \\
&= -\tfrac{L}{8}w(1) \\
&= -\tfrac{L}{8}\Bigl(1 - \tfrac{1}{2N + 2}\Bigr)
\end{aligned}
$$
이다.

**(2)의 드러나는 성분.** $0 \le k \le n$인 정수 $k$에 대하여, $i > k$인 모든 $i$에서 $z(i) = 0$인 $z \in \mathbb{R}^n$ 전체의 집합을 $V_k$라 하자. $\mathbb{R}^n$의 부분공간이고 $V_k \subseteq V_{k+1}$이다. $k < n$이고 $z \in V_k$이면 $Az - e_1 \in V_{k+1}$이다. $i > k + 1$이면 $i \ne 1$이고, $Az$의 $i$번째 성분은 $z(i - 1)$, $z(i)$, 그리고 $i < n$일 때 $z(i + 1)$에 수를 곱해 더한 것인데 이 값들이 모두 $0$이기 때문이다.

$0 \le k \le N$에서 $y_k - x_0 \in V_k$임을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 $y_0 - x_0 = 0_{\mathbb{R}^n}$이다. $1 \le k \le N$이고 $j < k$인 모든 $j$에서 성립하면, $\operatorname{grad} f(y_j) \in V_{j+1} \subseteq V_k$이므로 그 일차결합인 $y_k - x_0$도 $V_k$에 든다.

**(2)의 부등식.** $z = y_k - x_0$이라 하면 $z \in V_N$이다. $N \ge 1$일 때
$$
F(z) \ge -\tfrac{L}{8}\Bigl(1 - \tfrac{1}{N + 1}\Bigr)
$$
임을 보인다. $z(N + 1) = 0$이므로 $z(1) = \sum_{i=1}^{N} (z(i) - z(i + 1))$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 이 $N$개의 차와 모든 성분이 $1$인 벡터에 쓰면
$$
z(1)^2 \le N\sum_{i=1}^{N} \bigl(z(i) - z(i + 1)\bigr)^2
$$
이다. $N \le d - 1$이므로 $\langle Az, z \rangle \ge \bigl(1 + \tfrac{1}{N}\bigr)z(1)^2$이고
$$
\begin{aligned}
\tfrac{8}{L}F(z) &\ge \tfrac{N + 1}{N}z(1)^2 - 2z(1) \\
&= \tfrac{N + 1}{N}\Bigl(z(1) - \tfrac{N}{N + 1}\Bigr)^2 \\
&\quad - \tfrac{N}{N + 1} \\
&\ge -\tfrac{N}{N + 1}
\end{aligned}
$$
이다. $N = 0$이면 $z = 0_{\mathbb{R}^n}$이고 $F(z) = 0$이므로 같은 부등식이 성립한다. 따라서
$$
\begin{aligned}
&f(y_k) - f(x_*) \\
&\quad \ge \tfrac{L}{8}\Bigl(\tfrac{1}{N + 1} - \tfrac{1}{2N + 2}\Bigr) \\
&\quad = \tfrac{L}{16(N + 1)}
\end{aligned}
$$
이다.

모든 자연수 $m$에서 $1^2 + 2^2 + \cdots + m^2 = \tfrac{1}{6}m(m + 1)(2m + 1)$이다. $m = 1$이면 양변이 $1$이고, $\tfrac{1}{6}m(m + 1)(2m + 1) + (m + 1)^2 = \tfrac{1}{6}(m + 1)(m + 2)(2m + 3)$이므로 귀납법으로 나온다. $w(1), \dots, w(d)$는 $\tfrac{d}{d + 1}, \dots, \tfrac{1}{d + 1}$이므로
$$
\begin{aligned}
\lVert w \rVert^2 &= \frac{1}{(d + 1)^2}\sum_{j=1}^{d} j^2 \\
&= \frac{d(2d + 1)}{6(d + 1)} \\
&\le \frac{d + 1}{3} = \frac{2(N + 1)}{3}
\end{aligned}
$$
이다($2d^2 + d \le 2(d + 1)^2$). $\lVert x_0 - x_* \rVert = \lVert w \rVert$이므로
$$
\begin{aligned}
&\frac{3L\lVert x_0 - x_* \rVert^2}{32(N + 1)^2} \\
&\quad \le \frac{3L}{32(N + 1)^2}\cdot\frac{2(N + 1)}{3} \\
&\quad = \frac{L}{16(N + 1)}
\end{aligned}
$$
이고 (2)가 나온다.

**(3).** $z = y_k - x_0 \in V_N$이므로 $i > N$에서 $z(i) - w(i) = -w(i)$이다. $w(N + 1), \dots, w(d)$는 $\tfrac{N + 1}{2N + 2}, \dots, \tfrac{1}{2N + 2}$이므로
$$
\begin{aligned}
\lVert y_k - x_* \rVert^2 &\ge \sum_{i=N+1}^{d} w(i)^2 \\
&= \frac{1}{4(N + 1)^2}\sum_{j=1}^{N+1} j^2 \\
&= \frac{(N + 2)(2N + 3)}{24(N + 1)}
\end{aligned}
$$
이다. 한편 $\tfrac{1}{8}\lVert w \rVert^2 = \tfrac{(2N + 1)(4N + 3)}{96(N + 1)}$이고
$$
\begin{aligned}
&4(N + 2)(2N + 3) \\
&\quad = 8N^2 + 28N + 24 \\
&\quad \ge 8N^2 + 10N + 3 \\
&\quad = (2N + 1)(4N + 3)
\end{aligned}
$$
이므로 결론이 나온다.
:::

## 예시와 반례

:::example[한 걸음의 경우를 끝까지 계산하기]
$N = 1$, $n = 3$, $L = 8$, $x_0 = 0_{\mathbb{R}^3}$이면
$$
\begin{aligned}
f(x) &= x(1)^2 + x(3)^2 \\
&\quad + (x(1) - x(2))^2 \\
&\quad + (x(2) - x(3))^2 - 2x(1)
\end{aligned}
$$
이고 최소점은 $x_* = (\tfrac{3}{4}, \tfrac{1}{2}, \tfrac{1}{4})$, 최솟값은 $-\tfrac{3}{4}$입니다. $\operatorname{grad} f(0_{\mathbb{R}^3}) = (-2, 0, 0)$이므로 $y_1 = (a, 0, 0)$ 꼴이고 $f(y_1) = 2a^2 - 2a \ge -\tfrac{1}{2}$입니다. 가장 좋은 $a = \tfrac{1}{2}$를 골라도 값의 차는 $\tfrac{1}{4}$입니다. (2)의 오른쪽은 $\lVert x_* \rVert^2 = \tfrac{7}{8}$에서 $\tfrac{24}{128}\cdot\tfrac{7}{8} = \tfrac{21}{128}$이고, $\tfrac{1}{4} = \tfrac{32}{128}$보다 작습니다.
:::

:::example[하한이 걸음 수에 주는 뜻]
(2)에서 $L\lVert x_0 - x_* \rVert^2 = 1$이 되도록 $L$을 잡고, 값의 차를 $10^{-4}$ 이하로 만들고 싶다고 합시다. $N$걸음 뒤에 그렇게 되려면 $\tfrac{3}{32(N + 1)^2} \le 10^{-4}$이어야 하고, $(N + 1)^2 \ge 937.5$에서 $N \ge 30$입니다. 그래서 $N = 29$, $n \ge 59$로 만든 함수에서는, 그래디언트 생성 조건을 지키는 한 계수를 어떻게 고르든 $29$걸음 안에 성공할 수 없습니다.
:::

:::counterexample[차원이 작으면 하한이 성립하지 않는다]
$n = 1$, $N = 1$이면 $n \ge 2N + 1$이 아닙니다. $f : \mathbb{R} \to \mathbb{R}$가 미분가능한 볼록함수이고 $x_*$가 그 최소점이며 $f'(x_0) \ne 0$이면, $\operatorname{span}(f'(x_0))$은 $\mathbb{R}$ 전체이므로 $y_1 = x_*$로 두어도 조건을 만족합니다. 이때 $f(y_1) - f(x_*) = 0$입니다. 그래서 $1$차원에서는 최소점이 있는 어떤 볼록함수도 한 걸음 뒤의 값의 차에 양의 하한을 주지 못합니다. $f'(x_0) = 0$이면 $x_0$이 이미 최소점입니다.
:::

## 확인 질문

:::check[걸음을 전혀 걷지 않을 때]
$N = 0$, $n = 1$, $x_0 = 0$이면 (2)의 함수와 최소점은 무엇입니까? 부등식은 무엇을 말합니까?

---

$f(x) = \tfrac{L}{8}(2x^2 - 2x) = \tfrac{L}{4}(x^2 - x)$이고 $x_* = \tfrac{1}{2}$, $f(x_*) = -\tfrac{L}{16}$입니다. $k = 0$에서 $f(y_0) - f(x_*) = \tfrac{L}{16}$이고 오른쪽은 $\tfrac{3L}{32}\cdot\tfrac{1}{4} = \tfrac{3L}{128}$입니다. $\tfrac{L}{16} = \tfrac{8L}{128}$이므로 성립합니다.
:::

:::check[함수를 먼저 정하는가, 걸음 수를 먼저 정하는가]
(2)는 "어떤 함수 하나에서는 $N$이 아무리 커도 값의 차가 $\tfrac{1}{N^2}$ 정도로 남는다"는 뜻입니까?

---

아닙니다. (2)의 함수는 $N$에 따라 다릅니다. $N$을 먼저 정하면 그 $N$걸음 동안 어떤 방법에도 어려운 함수가 있다는 뜻입니다. 함수 하나를 정해 두고 걸음을 계속 늘리면 더 빨리 줄어들 수 있습니다.
:::

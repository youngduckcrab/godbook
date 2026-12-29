---
title: 근접 사상
title_en: Proximal Operator
aliases: [근접 연산자, 프록시멀 연산자, 연한 문턱, proximal operator, proximal mapping, prox, soft thresholding]
kind: definition
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: "점마다, 함수의 값에 그 점까지의 거리의 제곱을 더한 것을 가장 작게 하는 단 하나의 점을 짝짓는 사상을 정한다. 볼록집합의 가장 가까운 점을 볼록함수로 넓힌 것이다. 부분기울기로 하는 판정과 거리를 늘리지 않는다는 성질을 증명하고, 자주 쓰는 함수에서 식으로 계산한다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions, strongly-convex-function, first-order-optimality-and-normal-cone, subgradient, subgradient-examples, projection-onto-a-closed-convex-set, lipschitz-map, cauchy-schwarz-inequality, natural-logarithm, self-adjoint-map, positive-definite-matrix, invertible-matrix, transpose, orthogonal-matrix, projected-subgradient-method]
sources:
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, Definition 5.1 p.45, Lemma 5.2 p.46, Lemma 5.3 p.47, Example 5.6 pp.47–48, Lemma 5.7 p.48"
    checked: original
    note: "출처의 정의에는 τ 가 없고, 함수에 τ 를 곱해 이 항목과 같은 것을 얻는다. Lemma 5.2 가 최소점이 하나라는 것과 (1)의 (i)이다. 출처는 정의역의 내부가 공집합이 아닌 경우만 증명하고 일반의 경우는 다른 책을 가리킨다. 이 항목은 강볼록 함수의 최소점이 있다는 정리를 써서 내부에 대한 가정 없이 증명한다. (3)에서 움직이지 않는 점이 최소점이라는 방향은 Lemma 5.3 에서 매끄러운 항이 0 인 경우이다. (4)의 (i), (iii)과 예시 '상자로 돌아오기'의 집합은 Example 5.6 에, (5)의 네 규칙은 Lemma 5.7 의 (i), (v), (iii), (iv)에 있고, Lemma 5.7 에는 증명이 없다. (5)의 (i)은 출처에서 변수를 여러 묶음으로 나눈 꼴이고 이 항목은 성분마다 나눈다."
  - ref: chewi-lectures-on-optimization
    loc: "8 Proximal methods, Definition 8.1 p.61, Example 8.3 pp.62–63, Example 8.4 p.63, 9 의 Corollary 9.13 p.75"
    checked: original
    note: "정의와 절댓값, 집합의 예가 같다. 출처는 거리를 늘리지 않는다는 것을 켤레함수로 얻고, 이 항목은 부분기울기의 단조성으로 (2)를 바로 증명한다."
  - ref: optlib-lean
    loc: "Optlib/Function/Proximal.lean:28–34, 313–315, 346–347, 414–416, 491–493, 550–551, 628–629"
    checked: original
    note: "28–34줄이 정의이고 550–551줄과 628–629줄이 (1)의 (i)이다. 313줄은 최소점이 있다는 것, 346줄은 많아야 하나라는 것, 414줄과 491줄은 (5)의 (iii)과 (ii)에 해당하는 규칙이다. 출처의 함수는 공간 전체에서 정한 실숫값 함수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K$는 $\mathbb{R}^n$의 공집합이 아닌 [[convex-set|볼록집합]]이고 $g : K \to \mathbb{R}$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이며 $\tau$는 양수이다. $K$는 닫힌집합이 아니어도 되고 내부가 공집합이어도 된다. $\partial g(p)$는 [[subgradient|부분기울기]] 전체의 집합이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다.

**근접 사상.** $x \in \mathbb{R}^n$이면, $y \in K$에서의 값이
$$
g(y) + \frac{1}{2\tau}\lVert y - x \rVert^2
$$
인 함수 $K \to \mathbb{R}$는 최소점을 정확히 하나 갖는다. 이 점을 $\operatorname{prox}_{\tau g}(x)$로 쓰고, $x$를 $\operatorname{prox}_{\tau g}(x)$로 보내는 사상 $\operatorname{prox}_{\tau g} : \mathbb{R}^n \to \mathbb{R}^n$을 $\tau g$의 **근접 사상**(proximal operator)이라 한다. 값은 모두 $K$의 점이다. 위의 식에 $\tau$를 곱하면 $\tau g(y) + \tfrac{1}{2}\lVert y - x \rVert^2$이므로, 이 점은 함수 $\tau g$에 의해서만 정해지고 기호가 뜻하는 바에 모호함이 없다. $\tau = 1$이면 $\operatorname{prox}_g$로 쓴다.

$K \subseteq \mathbb{R}$이면 실수 $x$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말을 쓴다. 곧 $\operatorname{prox}_{\tau g}(x)$는 $g(y) + \tfrac{1}{2\tau}(y - x)^2$을 가장 작게 하는 $y \in K$이다.

다음이 성립한다. $x, x' \in \mathbb{R}^n$이다.

1. (판정)
   - (i) $p \in \mathbb{R}^n$이라 하자. $p = \operatorname{prox}_{\tau g}(x)$인 것은 정확히 $p \in K$이고 $\tfrac{1}{\tau}(x - p) \in \partial g(p)$일 때이다.
   - (ii) $p = \operatorname{prox}_{\tau g}(x)$이면 모든 $y \in K$에서
     $$
     \begin{aligned}
     &g(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2 \\
     &\quad \ge g(p) + \tfrac{1}{2\tau}\lVert p - x \rVert^2 \\
     &\qquad + \tfrac{1}{2\tau}\lVert y - p \rVert^2
     \end{aligned}
     $$
     이다.
2. (거리를 늘리지 않는다) $p = \operatorname{prox}_{\tau g}(x)$, $p' = \operatorname{prox}_{\tau g}(x')$이면 $\lVert p - p' \rVert^2 \le \langle x - x', p - p' \rangle$이고 $\lVert p - p' \rVert \le \lVert x - x' \rVert$이다. 따라서 $\operatorname{prox}_{\tau g}$는 $1$-[[lipschitz-map|립시츠]]이다.
3. (움직이지 않는 점) $\operatorname{prox}_{\tau g}(x) = x$인 것은 정확히 $x$가 $g$의 최소점일 때이다. 이 조건은 $\tau$에 달려 있지 않다.
4. (계산)
   - (i) $K$가 닫힌집합이고 $g$가 $K$에서 값이 $0$인 함수이면 $\operatorname{prox}_{\tau g}(x) = \operatorname{near}_K(x)$이다. $\operatorname{near}_K$는 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다.
   - (ii) $K = \mathbb{R}$, $g(y) = |y|$이면 $\operatorname{prox}_{\tau g}(x)$는
     $$
     \begin{aligned}
     &S_\tau(x) \\
     &= \begin{cases} x - \tau & (x > \tau) \\ 0 & (|x| \le \tau) \\ x + \tau & (x < -\tau) \end{cases}
     \end{aligned}
     $$
     이다. $S_\tau$를 **연한 문턱**(soft thresholding) 함수라 한다.
   - (iii) $K = \mathbb{R}^n$, $g(y) = |y_1| + \cdots + |y_n|$이면 $\operatorname{prox}_{\tau g}(x)$의 $i$번째 성분은 $S_\tau(x_i)$이다.
   - (iv) $K = \mathbb{R}^n$, $g(y) = \lVert y \rVert$이면, $\lVert x \rVert > \tau$일 때 $\operatorname{prox}_{\tau g}(x) = \bigl(1 - \tfrac{\tau}{\lVert x \rVert}\bigr)x$이고 $\lVert x \rVert \le \tau$일 때 $\operatorname{prox}_{\tau g}(x) = 0_{\mathbb{R}^n}$이다.
   - (v) $A$가 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ [[self-adjoint-map|대칭행렬]]이고 $b \in \mathbb{R}^n$이며 $K = \mathbb{R}^n$, $g(y) = \tfrac{1}{2}\langle Ay, y \rangle + \langle b, y \rangle$이면, $I_n + \tau A$는 [[invertible-matrix|가역]]이고 $\operatorname{prox}_{\tau g}(x) = (I_n + \tau A)^{-1}(x - \tau b)$이다.
   - (vi) $K = \{y \in \mathbb{R} : y > 0\}$, $g(y) = -\ln y$이면([[natural-logarithm|자연로그]]) $\operatorname{prox}_{\tau g}(x) = \tfrac{1}{2}\bigl(x + \sqrt{x^2 + 4\tau}\bigr)$이다. $x$는 음수여도 된다.
5. (계산 규칙) 아래의 $h$는 모두 닫힌 볼록함수이다.
   - (i) (성분별 합) $K_1, \dots, K_n$이 $\mathbb{R}$의 공집합이 아닌 볼록집합이고 $g_i : K_i \to \mathbb{R}$가 닫힌 볼록함수이며, 모든 $i$에서 $y_i \in K_i$인 $y \in \mathbb{R}^n$ 전체에서 $h(y) = g_1(y_1) + \cdots + g_n(y_n)$이면, $\operatorname{prox}_{\tau h}(x)$의 $i$번째 성분은 $\operatorname{prox}_{\tau g_i}(x_i)$이다.
   - (ii) (일차함수 더하기) $a \in \mathbb{R}^n$, $c \in \mathbb{R}$이고 $K$에서 $h(y) = g(y) + \langle a, y \rangle + c$이면 $\operatorname{prox}_{\tau h}(x) = \operatorname{prox}_{\tau g}(x - \tau a)$이다.
   - (iii) (배율과 평행이동) $s \ne 0$이 실수, $a \in \mathbb{R}^n$이고 $sy + a \in K$인 $y$ 전체에서 $h(y) = g(sy + a)$이면
     $$
     \begin{aligned}
     &\operatorname{prox}_{\tau h}(x) \\
     &= \tfrac{1}{s}\bigl(\operatorname{prox}_{\tau s^2g}(sx + a) - a\bigr)
     \end{aligned}
     $$
     이다.
   - (iv) (직교행렬) $Q$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이고 $Qy \in K$인 $y$ 전체에서 $h(y) = g(Qy)$이면 $\operatorname{prox}_{\tau h}(x) = Q^T\operatorname{prox}_{\tau g}(Qx)$이다. $Q^T$는 [[transpose|전치행렬]]이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $K$ is a nonempty convex subset of $\mathbb{R}^n$, $g : K \to \mathbb{R}$ is a closed convex function, and $\tau$ is positive. $K$ need not be closed and its interior may be empty. $\partial g(p)$ is the set of all subgradients, and minimizers are those of the entry on minimizers of closed convex functions.

**Proximal operator.** If $x \in \mathbb{R}^n$, then the function $K \to \mathbb{R}$ whose value at $y \in K$ is
$$
g(y) + \frac{1}{2\tau}\lVert y - x \rVert^2
$$
has exactly one minimizer. We write $\operatorname{prox}_{\tau g}(x)$ for this point, and call the map $\operatorname{prox}_{\tau g} : \mathbb{R}^n \to \mathbb{R}^n$ sending $x$ to $\operatorname{prox}_{\tau g}(x)$ the **proximal operator** of $\tau g$. All its values are points of $K$. Multiplying the expression above by $\tau$ gives $\tau g(y) + \tfrac{1}{2}\lVert y - x \rVert^2$, so the point is determined by the function $\tau g$ alone and the notation is unambiguous. For $\tau = 1$ we write $\operatorname{prox}_g$.

If $K \subseteq \mathbb{R}$, we use these words by replacing a real number $x$ by $xe_1 \in \mathbb{R}^1$. That is, $\operatorname{prox}_{\tau g}(x)$ is the $y \in K$ that makes $g(y) + \tfrac{1}{2\tau}(y - x)^2$ smallest.

The following hold. Here $x, x' \in \mathbb{R}^n$.

1. (Criterion)
   - (i) Let $p \in \mathbb{R}^n$. Then $p = \operatorname{prox}_{\tau g}(x)$ exactly when $p \in K$ and $\tfrac{1}{\tau}(x - p) \in \partial g(p)$.
   - (ii) If $p = \operatorname{prox}_{\tau g}(x)$, then for all $y \in K$
     $$
     \begin{aligned}
     &g(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2 \\
     &\quad \ge g(p) + \tfrac{1}{2\tau}\lVert p - x \rVert^2 \\
     &\qquad + \tfrac{1}{2\tau}\lVert y - p \rVert^2.
     \end{aligned}
     $$
2. (Distances do not increase) If $p = \operatorname{prox}_{\tau g}(x)$ and $p' = \operatorname{prox}_{\tau g}(x')$, then $\lVert p - p' \rVert^2 \le \langle x - x', p - p' \rangle$ and $\lVert p - p' \rVert \le \lVert x - x' \rVert$. Hence $\operatorname{prox}_{\tau g}$ is $1$-Lipschitz.
3. (Fixed points) $\operatorname{prox}_{\tau g}(x) = x$ exactly when $x$ is a minimizer of $g$. This condition does not depend on $\tau$.
4. (Computations)
   - (i) If $K$ is closed and $g$ is the function with value $0$ on $K$, then $\operatorname{prox}_{\tau g}(x) = \operatorname{near}_K(x)$. Here $\operatorname{near}_K$ is the nearest point.
   - (ii) If $K = \mathbb{R}$ and $g(y) = |y|$, then $\operatorname{prox}_{\tau g}(x)$ is
     $$
     \begin{aligned}
     &S_\tau(x) \\
     &= \begin{cases} x - \tau & (x > \tau) \\ 0 & (|x| \le \tau) \\ x + \tau & (x < -\tau). \end{cases}
     \end{aligned}
     $$
     We call $S_\tau$ the **soft thresholding** function.
   - (iii) If $K = \mathbb{R}^n$ and $g(y) = |y_1| + \cdots + |y_n|$, then the $i$-th coordinate of $\operatorname{prox}_{\tau g}(x)$ is $S_\tau(x_i)$.
   - (iv) If $K = \mathbb{R}^n$ and $g(y) = \lVert y \rVert$, then $\operatorname{prox}_{\tau g}(x) = \bigl(1 - \tfrac{\tau}{\lVert x \rVert}\bigr)x$ when $\lVert x \rVert > \tau$, and $\operatorname{prox}_{\tau g}(x) = 0_{\mathbb{R}^n}$ when $\lVert x \rVert \le \tau$.
   - (v) If $A$ is a positive semidefinite symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$, $K = \mathbb{R}^n$ and $g(y) = \tfrac{1}{2}\langle Ay, y \rangle + \langle b, y \rangle$, then $I_n + \tau A$ is invertible and $\operatorname{prox}_{\tau g}(x) = (I_n + \tau A)^{-1}(x - \tau b)$.
   - (vi) If $K = \{y \in \mathbb{R} : y > 0\}$ and $g(y) = -\ln y$, then $\operatorname{prox}_{\tau g}(x) = \tfrac{1}{2}\bigl(x + \sqrt{x^2 + 4\tau}\bigr)$. Here $x$ may be negative.
5. (Rules of computation) Every $h$ below is a closed convex function.
   - (i) (Separable sums) If $K_1, \dots, K_n$ are nonempty convex subsets of $\mathbb{R}$, $g_i : K_i \to \mathbb{R}$ are closed convex functions, and $h(y) = g_1(y_1) + \cdots + g_n(y_n)$ on the set of all $y \in \mathbb{R}^n$ with $y_i \in K_i$ for all $i$, then the $i$-th coordinate of $\operatorname{prox}_{\tau h}(x)$ is $\operatorname{prox}_{\tau g_i}(x_i)$.
   - (ii) (Adding a linear function) If $a \in \mathbb{R}^n$, $c \in \mathbb{R}$ and $h(y) = g(y) + \langle a, y \rangle + c$ on $K$, then $\operatorname{prox}_{\tau h}(x) = \operatorname{prox}_{\tau g}(x - \tau a)$.
   - (iii) (Scaling and translation) If $s \ne 0$ is a real number, $a \in \mathbb{R}^n$ and $h(y) = g(sy + a)$ on the set of all $y$ with $sy + a \in K$, then
     $$
     \begin{aligned}
     &\operatorname{prox}_{\tau h}(x) \\
     &= \tfrac{1}{s}\bigl(\operatorname{prox}_{\tau s^2g}(sx + a) - a\bigr).
     \end{aligned}
     $$
   - (iv) (Orthogonal matrices) If $Q$ is an orthogonal $n \times n$ matrix and $h(y) = g(Qy)$ on the set of all $y$ with $Qy \in K$, then $\operatorname{prox}_{\tau h}(x) = Q^T\operatorname{prox}_{\tau g}(Qx)$. Here $Q^T$ is the transpose.
:::

## 직관

값이 낮은 곳으로 가고 싶지만 지금 있는 자리에서 멀리 떠나고 싶지는 않다고 합시다. $g(y)$는 자리의 높이이고 $\tfrac{1}{2\tau}\lVert y - x \rVert^2$은 옮기는 값입니다. 근접 사상은 둘의 합이 가장 작은 자리로 옮깁니다. $\tau$가 크면 옮기는 값이 싸서 멀리 가고, $\tau$가 작으면 조금만 움직입니다.

$g$가 볼록집합 $K$ 위에서 값이 $0$인 함수이면 남는 것은 거리뿐이므로, $K$ 안에서 가장 가까운 점이 답입니다. 근접 사상은 가장 가까운 점을 찾는 일을 집합에서 함수로 넓힌 것입니다. 거리를 늘리지 않는다는 성질도 그대로 넘어옵니다.

(1)의 (i)을 $p = x - \tau z$, $z \in \partial g(p)$로 고쳐 쓰면 [[projected-subgradient-method|부분기울기법]]의 한 걸음과 닮았습니다. 다른 것은 부분기울기를 재는 자리입니다. 부분기울기법은 떠나는 자리 $x$에서 재고, 근접 사상은 도착하는 자리 $p$에서 잽니다. 도착할 자리를 아직 모르므로 식을 풀어야 하지만, 대신 최소점을 지나쳐 튀어 나가지 않습니다. 절댓값 함수가 그 차이를 잘 보여 줍니다. $x = \tfrac{1}{2}$에서 걸음 $1$로 부분기울기법을 쓰면 $-\tfrac{1}{2}$로 넘어가고, 근접 사상을 쓰면 $0$에 멈춥니다.

연한 문턱이라는 이름은 $S_\tau$의 그림에서 왔다고 보면 기억하기 쉽습니다. 크기가 $\tau$를 넘지 못하는 수는 $0$이 되고, 넘는 수는 $\tau$만큼 줄어들어 이어집니다. 끊어진 데가 없으므로 연합니다.

## 성질의 증명

:::proof
$\varphi_x(y) = g(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2$으로 쓴다. $\tfrac{1}{2\tau}\lVert y - x \rVert^2$은 $y$의 이차함수이고, [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (ii), (iv)에 의해 그래디언트가 $\tfrac{1}{\tau}(y - x)$이다. 이 함수를 $u_x(y)$로 쓴다.

**최소점이 정확히 하나라는 것.** [[strongly-convex-function|강볼록 함수]]의 (6)의 (i)에 의해 $u_x$는 $\mathbb{R}^n$에서 $\tfrac{1}{\tau}$-강볼록이고, 그 항목의 (5)에 의해 $\varphi_x$는 $K$에서 $\tfrac{1}{\tau}$-강볼록이다. $u_x$는 $\mathbb{R}^n$에서 연속이므로 에피그래프와 닫힌 볼록함수의 (4)의 (i)과 (5)의 (i)에 의해 $\operatorname{epi}\varphi_x$는 닫힌집합이다. 강볼록 함수의 (4)의 (ii)에 의해 $\varphi_x$의 최소점은 정확히 하나이다.

**(1)의 (i).** $p \in K$라 하자. 부분기울기의 (2)의 (i)에 의해 $p$가 $\varphi_x$의 최소점인 것은 정확히 $0_{\mathbb{R}^n} \in \partial\varphi_x(p)$일 때이다. $g$는 볼록이고 $u_x$는 모든 점에서 미분가능하며 볼록이므로, 부분기울기의 (3)의 (i)에 의해 $\partial\varphi_x(p)$는 $z \in \partial g(p)$에 대한 $z + \tfrac{1}{\tau}(p - x)$ 전체이다. 여기에 영벡터가 드는 것은 정확히 $\tfrac{1}{\tau}(x - p) \in \partial g(p)$일 때이다.

**(1)의 (ii).** $\varphi_x$가 $\tfrac{1}{\tau}$-강볼록이고 $p$가 그 최소점이므로 강볼록 함수의 (4)의 (i)이 바로 이 부등식이다.

**(2).** (1)의 (i)에 의해 $\tfrac{1}{\tau}(x - p) \in \partial g(p)$이고 $\tfrac{1}{\tau}(x' - p') \in \partial g(p')$이다. 부분기울기의 (4)에 의해 $\langle (x - p) - (x' - p'), p - p' \rangle \ge 0$이고, 옮겨 적으면 첫 부등식이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 오른쪽은 $\lVert x - x' \rVert\lVert p - p' \rVert$ 이하이다. $p \ne p'$이면 $\lVert p - p' \rVert$로 나누고, $p = p'$이면 둘째 부등식은 분명하다.

**(3).** (1)의 (i)에 $p = x$를 넣으면 조건은 $x \in K$이고 $0_{\mathbb{R}^n} \in \partial g(x)$라는 것이다. 부분기울기의 (2)의 (i)에 의해 이것은 $x$가 $g$의 최소점이라는 말이다.

**(4)의 (i).** $K$가 닫힌집합이므로 에피그래프와 닫힌 볼록함수의 (4)의 (i)에 의해 $g$는 닫힌 볼록함수이다. $\tfrac{1}{2\tau}\lVert y - x \rVert^2$을 $K$에서 가장 작게 하는 점은 $\lVert y - x \rVert$를 가장 작게 하는 점이다.

**(4)의 (ii).** $|y|$는 $\mathbb{R}$에서 연속인 [[convex-function|볼록함수]]이므로 닫힌 볼록함수이다. 부분기울기의 (7)의 (iii)을 쓴다. $x > \tau$이면 $p = x - \tau > 0$이고 $\tfrac{1}{\tau}(x - p) = 1 \in \partial g(p)$이다. $x < -\tau$이면 $p = x + \tau < 0$이고 $\tfrac{1}{\tau}(x - p) = -1 \in \partial g(p)$이다. $|x| \le \tau$이면 $p = 0$이고 $\tfrac{x}{\tau} \in [-1, 1] = \partial g(0)$이다. (1)의 (i)에 의해 $p$가 답이다.

**(4)의 (iii).** (5)의 (i)을 $g_i(y) = |y|$에 쓰고 (ii)를 넣는다.

**(4)의 (iv).** 노름은 연속인 볼록함수이므로 닫힌 볼록함수이다. [[subgradient-examples|부분기울기의 예]]의 (1)을 쓴다. $\lVert x \rVert \le \tau$이면 $\tfrac{1}{\tau}x$는 길이가 $1$ 이하이므로 원점에서의 부분기울기이고, $p = 0_{\mathbb{R}^n}$이 (1)의 (i)을 만족한다. $\lVert x \rVert > \tau$이면 $p = \bigl(1 - \tfrac{\tau}{\lVert x \rVert}\bigr)x$는 $x$의 양수 배이므로 $\tfrac{p}{\lVert p \rVert} = \tfrac{x}{\lVert x \rVert}$이고, $\tfrac{1}{\tau}(x - p) = \tfrac{x}{\lVert x \rVert}$이다. 이것은 $p$에서의 부분기울기이다.

**(4)의 (v).** 모든 $v \ne 0_{\mathbb{R}^n}$에서 $\langle (I_n + \tau A)v, v \rangle = \lVert v \rVert^2 + \tau\langle Av, v \rangle > 0$이므로 $I_n + \tau A$는 양의 정부호이고, 양의 정부호 행렬의 (6)의 (i)에 의해 가역이다. $g$의 그래디언트는 $Ay + b$이고 $\langle Ay - Ay', y - y' \rangle \ge 0$이므로 일계 최적성 조건과 법선 뿔의 (2)의 (ii)에 의해 $g$는 볼록이며, 연속이므로 닫힌 볼록함수이다. 부분기울기의 (3)의 (iii)에 의해 $\partial g(p) = \{Ap + b\}$이다. (1)의 (i)은 $x - p = \tau(Ap + b)$, 곧 $(I_n + \tau A)p = x - \tau b$가 된다.

**(4)의 (vi).** 에피그래프와 닫힌 볼록함수의 (7)의 (i)에 의해 $g$는 닫힌 볼록함수이고, $K$는 열린집합이며 $\partial g(p) = \bigl\{-\tfrac{1}{p}\bigr\}$이다. (1)의 (i)은 $p > 0$이고 $\tfrac{1}{\tau}(x - p) = -\tfrac{1}{p}$, 곧 $p^2 - xp - \tau = 0$이라는 것이다. $\sqrt{x^2 + 4\tau} > |x|$이므로 적은 수는 양수이고, 이 이차방정식의 근이다.

**(5)의 (i).** $y$를 $y_ie_1 \in \mathbb{R}^1$로 보내는 사상은 선형이므로, 에피그래프와 닫힌 볼록함수의 (5)의 (iii)에 의해 $y$에서의 값이 $g_i(y_i)$인 함수는 닫힌 볼록함수이고, (5)의 (i)을 되풀이하면 $h$도 그렇다. $h$의 정의역의 모든 $y$에서
$$
\begin{aligned}
&h(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2 \\
&\quad = \sum_{i=1}^{n} \Bigl(g_i(y_i) + \tfrac{1}{2\tau}(y_i - x_i)^2\Bigr)
\end{aligned}
$$
이다. $i$번째 항은 $y_i$에만 달려 있고 $y_i = \operatorname{prox}_{\tau g_i}(x_i)$에서 가장 작으므로, 이것들을 성분으로 하는 점이 합을 가장 작게 한다.

**(5)의 (ii).** $\langle a, y \rangle + c$는 연속인 볼록함수이므로 $h$는 닫힌 볼록함수이다. 모든 $p \in K$에서 $\partial h(p)$는 $z \in \partial g(p)$에 대한 $z + a$ 전체이므로(부분기울기의 (3)의 (i)), $\tfrac{1}{\tau}(x - p) \in \partial h(p)$는 $\tfrac{1}{\tau}(x - \tau a - p) \in \partial g(p)$와 같은 말이다. (1)의 (i)을 두 번 쓴다.

**(5)의 (iii).** $K$는 공집합이 아니고 $s \ne 0$이므로 $h$의 정의역은 공집합이 아니며, 에피그래프와 닫힌 볼록함수의 (5)의 (iii)에 의해 $h$는 닫힌 볼록함수이다. $w = sy + a$로 두면 $y - x = \tfrac{1}{s}\bigl(w - (sx + a)\bigr)$이므로
$$
\begin{aligned}
&h(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2 \\
&\quad = g(w) + \tfrac{1}{2\tau s^2}\lVert w - (sx + a) \rVert^2
\end{aligned}
$$
이다. $y$가 $h$의 정의역을 움직일 때 $w$는 $K$를 빠짐없이 한 번씩 움직이므로, 왼쪽이 가장 작은 것은 $w = \operatorname{prox}_{\tau s^2g}(sx + a)$일 때이다.

**(5)의 (iv).** 직교행렬은 가역이고 $Q^{-1} = Q^T$이며 $\lVert Qv \rVert = \lVert v \rVert$이다(직교행렬의 (2)). $w = Qy$로 두면 $h(y) + \tfrac{1}{2\tau}\lVert y - x \rVert^2 = g(w) + \tfrac{1}{2\tau}\lVert w - Qx \rVert^2$이고 $w$는 $K$를 빠짐없이 한 번씩 움직인다. 왼쪽이 가장 작은 것은 $w = \operatorname{prox}_{\tau g}(Qx)$, 곧 $y = Q^Tw$일 때이다. $h$가 닫힌 볼록함수라는 것은 (iii)과 같다.
:::

## 예시와 반례

:::example[작은 성분을 지우기]
$g(y) = |y_1| + |y_2| + |y_3|$이고 $x = (3, -\tfrac{1}{2}, -2)$라 합시다. $\tau = 1$이면
$$
\operatorname{prox}_g(x) = (2, 0, -1)
$$
입니다. 크기가 $1$ 이하인 성분은 정확히 $0$이 되고 나머지는 $1$만큼 $0$ 쪽으로 옮겨집니다. 같은 점에 $g(y) = \tfrac{1}{2}\lVert y \rVert^2$의 근접 사상을 쓰면 (4)의 (v)에 의해 $\tfrac{1}{2}x$이고, $0$이 아닌 성분은 $0$이 되지 않습니다.
:::

:::example[최소점이 없는 함수]
$K = \mathbb{R}^n$이고 $a \ne 0$인 $a \in \mathbb{R}^n$에 대하여 $g(y) = \langle a, y \rangle$이면 $g$는 아래로 유계가 아니어서 최소점이 없습니다. 그래도 근접 사상은 정해집니다. 영함수에 (5)의 (ii)를 쓰면 $\operatorname{prox}_{\tau g}(x) = x - \tau a$입니다. 움직이지 않는 점은 없고, 이것은 (3)과 맞습니다.
:::

:::example[상자로 돌아오기]
$K = \{y \in \mathbb{R}^n : \text{모든 } i \text{에서 } |y_i| \le 1\}$에서 값이 $0$인 함수의 근접 사상은 $\operatorname{near}_K$입니다. (5)의 (i)에 의해 성분마다 따로 계산해도 되므로, $x_i > 1$이면 $1$로, $x_i < -1$이면 $-1$로 바꾸고 나머지 성분은 그대로 둡니다.
:::

:::counterexample[닫힌 볼록함수가 아니면]
$K = \{y \in \mathbb{R} : 0 < y < 1\}$에서 값이 $0$인 함수는 볼록이지만 닫힌 볼록함수가 아닙니다. $x = 0$에서 $\tfrac{1}{2\tau}y^2$은 $K$에서 $0$에 얼마든지 가까워지지만 $0$이 되지 않으므로 최소점이 없습니다. 이 함수의 근접 사상은 $x = 0$에서 정할 수 없습니다.
:::

:::counterexample[볼록이 아니면]
$K = \{-1, 1\}$에서 값이 $0$인 함수를 생각합시다. $K$는 볼록집합이 아닙니다. $x = 0$에서 $-1$과 $1$이 모두 $\tfrac{1}{2\tau}y^2$을 가장 작게 하므로 점이 하나로 정해지지 않습니다. $0$ 가까이에서는 답이 $-1$에서 $1$로 뛰므로, 어느 하나를 골라 정해도 (2)는 성립하지 않습니다.
:::

## 확인 질문

:::check[한쪽만 남기기]
$K = \{y \in \mathbb{R} : y \ge 0\}$에서 $g(y) = y$이면 $\operatorname{prox}_{\tau g}(x)$는 무엇입니까?

---

$K$에서 값이 $0$인 함수에 일차함수 $y$를 더한 것이므로 (5)의 (ii)에 의해 $\operatorname{near}_K(x - \tau) = \max\{x - \tau, 0\}$입니다. $x \ge 0$이면 $S_\tau(x)$와 같습니다.
:::

:::check[τ를 키우면]
$g(y) = \lVert y \rVert$이고 $x \ne 0$입니다. $\operatorname{prox}_{\tau g}(x)$가 $g$의 최소점이 되는 $\tau$는 무엇입니까?

---

$g$의 최소점은 $0$ 하나입니다. (4)의 (iv)에 의해 $\tau \ge \lVert x \rVert$이면 $\operatorname{prox}_{\tau g}(x) = 0$이고, $\tau < \lVert x \rVert$이면 $0$이 아닙니다. 이 함수에서는 $\tau$를 충분히 크게 잡으면 한 번에 최소점에 닿습니다. $g(y) = \tfrac{1}{2}\lVert y \rVert^2$이면 $\operatorname{prox}_{\tau g}(x) = \tfrac{1}{1 + \tau}x$이므로 아무리 큰 $\tau$로도 한 번에 닿지 않습니다.
:::

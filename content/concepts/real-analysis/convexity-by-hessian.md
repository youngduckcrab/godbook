---
title: 여러 변수 함수의 볼록 판정
title_en: Convexity Tests in Several Variables
aliases: [헤세 행렬과 볼록, 일계 조건, 이계 조건, 이차함수의 볼록, first-order condition, second-order condition, Hessian and convexity]
kind: theorem
field: real-analysis
msc: ["26B25", "26B05"]
level: undergrad
summary: ℝⁿ 의 열린 볼록집합 위의 미분가능한 함수가 볼록인 것은 그래프가 모든 점의 일차 근사보다 아래로 내려가지 않는 것과 같다. 두 번 연속미분가능하면 볼록은 모든 점에서 헤세 행렬이 양의 준정부호인 것과 같다. 이차함수는 이차항의 대칭행렬만 보고 판정한다.
requires: [real-function-space, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, interval, derivative, higher-derivative, finite-sum-of-vectors, linear-map, matrix, self-adjoint-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, quadratic-form, positive-definite-matrix, open-set-in-metric-space, euclidean-metric-on-rn, total-derivative, partial-derivative, jacobian-matrix, second-partial-derivatives, hessian-matrix, convex-set, convex-function, convexity-by-derivatives]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Theorem 2.13 (pp.21–22), Theorem 2.18 (pp.24–25), Theorem 2.26 (pp.27–28)"
    checked: original
    note: "(1)과 (2)는 Theorem 2.13 이다. 출처는 연속미분가능한 함수를 다루고 기울기 벡터를 ∇f 로 쓰며, 정의역 C 가 열린집합이라는 말을 적지 않는다. 이 항목은 열린 볼록집합 U 위에서 미분가능만 가정하고, ∇ 대신 편도함수로 적는다. 출처는 순볼록의 경우를 'the second follows trivially'라고만 하고, 이 항목은 증명을 적었다. (3)의 동치는 Theorem 2.18 의 (i)이다. 출처의 (ii)는 순볼록과 모든 점에서 양의 정부호인 것을 동치로 적지만 증명은 첫 진술만 한다. 거꾸로는 성립하지 않으며, 반례 '헤세 행렬이 한 점에서 영행렬인 순볼록함수'가 어긋나는 예이다. 출처는 (i)을 기울기의 단조성(Theorem 2.17)을 거쳐 증명하고, 이 항목은 선분 위의 한 변수 함수로 옮긴다. 선분으로 옮기는 발상은 Theorem 2.26 에 있다."
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Deriv.lean:215 (convexOn_of_deriv2_nonneg), 267 (strictConvexOn_of_deriv2_pos)"
    checked: original
    note: "출처는 한 변수 함수의 이계도함수 판정이다. (3)의 증명은 선분 위에서 이 판정에 해당하는 한 변수의 정리를 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이다. 실숫값 함수의 미분가능은 [[total-derivative|전미분]]의 것이고, 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이며, 두 번 연속미분가능과 [[hessian-matrix|헤세 행렬]] $\operatorname{Hess} g(x)$는 다변수 해석학의 것이다. 양의 정부호와 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이고, $q_A(x) = \langle Ax, x \rangle$는 [[quadratic-form|이차형식]]이다. 아래에서 $U \subseteq \mathbb{R}^n$는 열린집합인 볼록집합이고 $g : U \to \mathbb{R}$는 함수이다. 미분가능한 점 $x$와 $y \in U$에 대하여 다음 부등식을 $x$에서의 **접평면 부등식**이라 부른다. 이 이름은 이 항목에서만 쓴다.
$$
\begin{aligned}
&g(x) + \partial_1 g(x)(y_1 - x_1) + \cdots \\
&\quad + \partial_n g(x)(y_n - x_n) \le g(y)
\end{aligned}
$$

1. (한 점의 접평면) $g$가 볼록이고 $x \in U$에서 미분가능하면, 모든 $y \in U$에서 접평면 부등식이 성립한다. $g$가 순볼록이고 $x$에서 미분가능하면, $y \ne x$인 모든 $y \in U$에서 접평면 부등식이 $<$로 성립한다.
2. (일계 판정) $g$가 $U$에서 미분가능하다고 하자. $g$가 볼록인 것은 정확히 모든 $x, y \in U$에서 접평면 부등식이 성립할 때이다. $g$가 순볼록인 것은 정확히 $x \ne y$인 모든 $x, y \in U$에서 접평면 부등식이 $<$로 성립할 때이다.
3. (이계 판정) $g$가 $U$ 위에서 두 번 연속미분가능하다고 하자. $g$가 볼록인 것은 정확히 모든 $x \in U$에서 $\operatorname{Hess} g(x)$가 양의 준정부호일 때이다. 모든 $x \in U$에서 $\operatorname{Hess} g(x)$가 양의 정부호이면 $g$는 순볼록이다.
4. (이차함수) $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이고 $b \in \mathbb{R}^n$이며 $c$가 실수이고, $q : \mathbb{R}^n \to \mathbb{R}$를 $q(x) = q_A(x) + \langle b, x \rangle + c$로 정하자. 모든 $x, y \in \mathbb{R}^n$과 모든 실수 $t$에서
   $$
   \begin{aligned}
   &q\bigl((1 - t)x + ty\bigr) \\
   &\quad = (1 - t)q(x) + tq(y) \\
   &\qquad - t(1 - t)\,q_A(x - y)
   \end{aligned}
   $$
   이다. $q$가 볼록인 것은 정확히 $A$가 양의 준정부호일 때이고, $q$가 순볼록인 것은 정확히 $A$가 양의 정부호일 때이다.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the standard inner product and the Euclidean metric. Convex sets are as in the entry on convex sets, and convex and strictly convex as in the entry on convex functions. Differentiability of a real-valued function is as in the entry on the total derivative, the partial derivatives $\partial_j g$ as in the entry on partial derivatives, and twice continuously differentiable and the Hessian matrix $\operatorname{Hess} g(x)$ as in the course on analysis in several variables. Positive definite and positive semidefinite are as in the entry on positive definite matrices, and $q_A(x) = \langle Ax, x \rangle$ is the quadratic form. Below, $U \subseteq \mathbb{R}^n$ is a convex set that is open and $g : U \to \mathbb{R}$ is a function. For a point $x$ of differentiability and $y \in U$, we call the following inequality the **tangent plane inequality** at $x$. This name is used only in this entry.
$$
\begin{aligned}
&g(x) + \partial_1 g(x)(y_1 - x_1) + \cdots \\
&\quad + \partial_n g(x)(y_n - x_n) \le g(y)
\end{aligned}
$$

1. (Tangent plane at one point) If $g$ is convex and differentiable at $x \in U$, then the tangent plane inequality holds for all $y \in U$. If $g$ is strictly convex and differentiable at $x$, then the tangent plane inequality holds with $<$ for all $y \in U$ with $y \ne x$.
2. (First-order test) Let $g$ be differentiable on $U$. Then $g$ is convex exactly when the tangent plane inequality holds for all $x, y \in U$. And $g$ is strictly convex exactly when the tangent plane inequality holds with $<$ for all $x, y \in U$ with $x \ne y$.
3. (Second-order test) Let $g$ be twice continuously differentiable on $U$. Then $g$ is convex exactly when $\operatorname{Hess} g(x)$ is positive semidefinite for all $x \in U$. If $\operatorname{Hess} g(x)$ is positive definite for all $x \in U$, then $g$ is strictly convex.
4. (Quadratic functions) Let $A$ be an $n \times n$ symmetric matrix, $b \in \mathbb{R}^n$ and $c$ a real number, and define $q : \mathbb{R}^n \to \mathbb{R}$ by $q(x) = q_A(x) + \langle b, x \rangle + c$. For all $x, y \in \mathbb{R}^n$ and all real $t$
   $$
   \begin{aligned}
   &q\bigl((1 - t)x + ty\bigr) \\
   &\quad = (1 - t)q(x) + tq(y) \\
   &\qquad - t(1 - t)\,q_A(x - y).
   \end{aligned}
   $$
   $q$ is convex exactly when $A$ is positive semidefinite, and strictly convex exactly when $A$ is positive definite.
:::

## 직관

볼록은 선분마다 확인하면 되는 성질입니다. 그래서 $x$에서 $y$로 가는 길을 $t$로 매개하고 $\varphi(t) = g(x + t(y - x))$를 만들면, 여러 변수의 물음이 $[0, 1]$ 위의 한 변수 함수의 물음이 됩니다. $\varphi$의 도함수에는 편도함수가, 이계도함수에는 헤세 행렬의 이차형식이 나타납니다. (1)–(3)은 한 변수의 판정을 이 $\varphi$에 써서 얻습니다.

$U$가 열린집합이라는 가정은 (3)에서 볼록이면 헤세 행렬이 양의 준정부호라는 방향에 꼭 쓰입니다. 한 점에서 모든 방향으로 조금씩 움직일 수 있어야 모든 방향의 휘어짐을 알 수 있습니다. 정의역이 한 직선 위에만 있으면 그 직선을 벗어나는 방향은 볼록이라는 조건이 말해 주는 것이 없습니다(아래 반례).

(4)의 등식은 이차함수에서 막대의 높이와 그래프의 높이의 차가 정확히 $t(1 - t)q_A(x - y)$라는 것입니다. 일차항과 상수항은 이 차에 끼지 않습니다.

## 증명

:::idea
$x$에서 $y$로 가는 선분 위의 함수 $\varphi$의 미분계수를 편도함수로, 이계도함수를 헤세 행렬의 이차형식으로 적고 한 변수의 판정을 쓴다. (3)의 남은 방향은 한 점을 지나는 짧은 열린 선분 위의 함수를 쓴다. (4)는 직접 전개한다.
:::

:::hint
$\varphi(t) = g(x + t(y - x))$의 $0$에서의 미분계수는 무엇인가? 한 변수의 접선 부등식을 $0$과 $1$에 써 보라.
:::

:::hint
(4)에서 $A$가 양의 준정부호임을 보이려면 $y = 0$, $t = \tfrac{1}{2}$로 두어 보라.
:::

:::proof
$x, y \in U$에 대하여 $v = y - x$로 두고 $\varphi(t) = g(x + tv)$로 정한 함수 $\varphi : [0, 1] \to \mathbb{R}$를 생각한다. $x + tv = (1 - t)x + ty \in U$이므로 이것은 [[convex-function|볼록함수]]의 (3)의 선분 위의 함수 $\varphi_{x,y}$이다. $t \in [0, 1]$이고 $g$가 $x + tv$에서 미분가능하면, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $g$는 그 점에서 $v$ 방향으로 미분가능하고, [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $\varphi$는 $t$에서 미분가능하며
$$
\begin{aligned}
\varphi'(t) &= \partial_1 g(x + tv)v_1 + \cdots \\
&\quad + \partial_n g(x + tv)v_n
\end{aligned}
$$
이다. 이 식을 (★)이라 하자. $t = 0$과 $t = 1$에서도 성립한다. "한 변수 (n)"은 [[convexity-by-derivatives|도함수로 보는 볼록]]의 번호이다.

**(1).** $g$가 볼록이면 $\varphi$도 볼록이고, $g$가 $x$에서 미분가능하므로 $\varphi$는 $0$에서 미분가능하다. 한 변수 (1)을 $c = 0$과 점 $1$에 쓰면 $\varphi(0) + \varphi'(0) \le \varphi(1)$이고, (★)에 의해 이것이 접평면 부등식이다. $g$가 순볼록이고 $y \ne x$이면 $\varphi$는 순볼록이고 $1 \ne 0$이므로 부등호가 $<$이다.

**(2).** 볼록이나 순볼록이면 부등식이 성립한다는 것은 (1)이다. 거꾸로 모든 두 점에서 접평면 부등식이 성립한다고 하고 $x, y \in U$를 잡는다. $s, \tau \in [0, 1]$이면 두 점 $x + \tau v$, $x + sv$의 차는 $(s - \tau)v$이므로, $x + \tau v$에서의 접평면 부등식은 (★)에 의해
$$
\varphi(\tau) + \varphi'(\tau)(s - \tau) \le \varphi(s)
$$
이다. 한 변수 (2)에 의해 $\varphi$는 볼록이다. $x, y$가 임의였으므로 볼록함수의 (3)에 의해 $g$는 볼록이다. 부등식이 다른 두 점에서 $<$로 성립한다고 하자. $x \ne y$이면 $v \ne 0$이므로 $s \ne \tau$일 때 $x + sv \ne x + \tau v$이고, 한 변수 (3)에 의해 $\varphi$는 순볼록이다. 따라서 $g$는 순볼록이다.

**(3).** 모든 점에서 헤세 행렬이 양의 준정부호라 하자. 헤세 행렬의 (4)에 의해 $\varphi$는 2번 미분가능하고 모든 $t \in [0, 1]$에서 $\varphi''(t) = q_{\operatorname{Hess} g(x + tv)}(v) \ge 0$이다. 한 변수 (4)에 의해 $\varphi$는 볼록이고, 볼록함수의 (3)에 의해 $g$는 볼록이다. 모든 점에서 양의 정부호이고 $x \ne y$이면 $v \ne 0$이므로 $\varphi''(t) > 0$이고, 한 변수 (4)에 의해 $\varphi$는 순볼록이다. 따라서 $g$는 순볼록이다.

거꾸로 $g$가 볼록이라 하고 $x \in U$, $h \in \mathbb{R}^n$라 하자. 편도함수와 방향 미분계수의 (1)의 (i)에 의해 양수 $r$가 있어 $-r < t < r$인 모든 $t$에서 $x + th \in U$이다. $\psi(t) = g(x + th)$로 정한 $\psi : (-r, r) \to \mathbb{R}$는, $t$에서의 값이 $th$인 선형사상 $\mathbb{R} \to \mathbb{R}^n$과 벡터 $x$에 볼록함수의 (2)의 (iii)을 쓰고 (v)로 제한한 것이므로 볼록이다. 헤세 행렬의 (4)에 의해 $\psi$는 2번 미분가능하고 $\psi''(0) = q_{\operatorname{Hess} g(x)}(h)$이다. 한 변수 (4)에 의해 $0 \le \psi''(0)$이다. $h$가 임의였고 헤세 행렬의 (2)에 의해 $\operatorname{Hess} g(x)$는 대칭행렬이므로 양의 준정부호이다.

**(4).** $z = (1 - t)x + ty$로 두자. $A$가 대칭행렬이므로 [[quadratic-form|쌍선형 형식과 이차형식]]의 $L_A(x, y) = \langle Ax, y \rangle$는 $L_A(x, y) = L_A(y, x)$를 만족하고, 각 자리에서 선형이므로
$$
\begin{aligned}
q_A(z) &= (1 - t)^2 q_A(x) \\
&\quad + 2t(1 - t)L_A(x, y) \\
&\quad + t^2 q_A(y), \\
q_A(x - y) &= q_A(x) - 2L_A(x, y) \\
&\quad + q_A(y)
\end{aligned}
$$
이다. $(1 - t)^2 = (1 - t) - t(1 - t)$, $t^2 = t - t(1 - t)$를 넣으면
$$
\begin{aligned}
q_A(z) &= (1 - t)q_A(x) + tq_A(y) \\
&\quad - t(1 - t)q_A(x - y)
\end{aligned}
$$
이다. $\langle b, z \rangle + c = (1 - t)(\langle b, x \rangle + c) + t(\langle b, y \rangle + c)$를 더하면 원하는 등식이다.

$A$가 양의 준정부호이고 $0 \le t \le 1$이면 마지막 항 $-t(1 - t)q_A(x - y)$가 $0$ 이하이므로 $q$는 볼록이다. $A$가 양의 정부호이고 $x \ne y$, $0 < t < 1$이면 이 항이 음수이므로 $q$는 순볼록이다. 거꾸로 $q$가 볼록이면 등식을 $y = 0$, $t = \tfrac{1}{2}$로 써서 모든 $x$에서 $-\tfrac{1}{4}q_A(x) \le 0$, 곧 $0 \le q_A(x)$를 얻는다. $q$가 순볼록이면 $x \ne 0$일 때 $-\tfrac{1}{4}q_A(x) < 0$이므로 $A$는 양의 정부호이다.
:::

## 예시와 반례

:::example[이차함수 하나]
$n = 2$에서 $q(x) = 2x_1^2 + 2x_1x_2 + x_2^2 - 3x_1$을 봅시다. $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $b = (-3, 0)$입니다. $q_A(x) = x_1^2 + (x_1 + x_2)^2$이고 이것이 $0$이면 $x_1 = 0$, $x_1 + x_2 = 0$이므로 $x = 0$입니다. $A$는 양의 정부호이고 (4)에 의해 $q$는 순볼록입니다. 이차항만 $x_1^2 + 2x_1x_2 + x_2^2 = (x_1 + x_2)^2$으로 바꾸면 $q_A(1, -1) = 0$이므로 볼록이지만 순볼록은 아닙니다.
:::

:::example[지수함수의 합]
$g(x) = \exp(x_1 + x_2) + \exp(x_1 - x_2)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$의 헤세 행렬은 $u = \exp(x_1 + x_2)$, $w = \exp(x_1 - x_2)$로 두면
$$
\operatorname{Hess} g(x) = \begin{pmatrix} u + w & u - w \\ u - w & u + w \end{pmatrix}
$$
이고, $h \in \mathbb{R}^2$에서 이차형식의 값은 $u(h_1 + h_2)^2 + w(h_1 - h_2)^2$입니다. $u, w$가 양수이므로 이 값은 $0$ 이상이고, $0$이면 $h_1 + h_2 = h_1 - h_2 = 0$에서 $h = 0$입니다. 헤세 행렬이 모든 점에서 양의 정부호이므로 $g$는 순볼록입니다.
:::

:::counterexample[헤세 행렬이 한 점에서 영행렬인 순볼록함수]
$g(x) = x_1^4 + x_2^4$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 순볼록입니다. 한 변수 함수 $s^4$이 순볼록이므로([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iv)) $x \ne y$이고 $0 < t < 1$이면 두 성분의 부등식이 모두 성립하고, 서로 다른 성분에서는 $<$이기 때문입니다. 그러나 $\operatorname{Hess} g(x) = \operatorname{diag}(12x_1^2, 12x_2^2)$는 $x = 0$에서 영행렬이고 양의 정부호가 아닙니다. (3)의 둘째 문장은 거꾸로 읽을 수 없습니다.
:::

:::counterexample[정의역이 열린집합이 아닌 경우]
$K = \{x \in \mathbb{R}^2 : x_2 = 0\}$은 볼록집합이지만 $\mathbb{R}^2$의 열린집합이 아닙니다. $\mathbb{R}^2$ 전체에서 $g(x) = x_1^2 - x_2^2$으로 정하면, $K$로 제한한 $g$의 값은 $x_1^2$이므로 $g|_K$는 볼록입니다. 그러나 $K$의 모든 점에서 $\operatorname{Hess} g(x) = \operatorname{diag}(2, -2)$는 양의 준정부호가 아닙니다. (3)에서 $U$가 열린집합이라는 가정을 빼면 볼록이어도 헤세 행렬이 양의 준정부호가 아닐 수 있습니다.
:::

## 확인 질문

:::check[$g(x) = x_1^2 + 4x_1x_2 + x_2^2$은 $\mathbb{R}^2$에서 볼록인가?]
아닙니다. $x_1^2$과 $x_2^2$의 계수가 양수이고 변수마다 따로 보면 볼록이지만, $h = (1, -1)$에서 이차형식의 값이 $1 - 4 + 1 = -2$로 음수입니다. (4)에 의해 볼록이 아닙니다. $(1, -1)$과 $(-1, 1)$에서 $g$의 값은 $-2$인데 가운데 점 $(0, 0)$에서 값이 $0$인 것으로도 볼 수 있습니다.
:::

:::check[$n = 1$이면 (3)은 무엇이 되는가?]
$\mathbb{R}^1$의 원소를 그 하나뿐인 성분과 짝지어 읽으면 $\operatorname{Hess} g(x)$는 성분이 이계도함수의 값 하나인 $1 \times 1$ 행렬이고, 양의 준정부호는 그 값이 $0$ 이상이라는 것입니다. 그래서 (3)은 열린구간이나 $\mathbb{R}$처럼 열린집합인 구간에서 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)가 두 번 연속미분가능한 함수에 대해 말하는 것과 같습니다. 한 변수의 정리는 이계도함수가 연속이라는 것을 요구하지 않고 끝점이 있는 구간에서도 쓸 수 있습니다.
:::

---
title: 볼록함수의 예
title_en: Examples of Convex Functions
aliases: [로그합지수함수, 로그 합 지수 함수, 이차식을 일차식으로 나눈 함수, 최소제곱 함수의 볼록성, log-sum-exp, quadratic-over-linear function, convexity of least squares]
kind: proposition
field: real-analysis
msc: ["26B25"]
level: undergrad
summary: 이차식을 양수인 변수로 나눈 함수, 지수함수들의 합의 로그, 최소제곱 문제의 함수가 볼록임을 보이고 순볼록인지 따진다. 두 변수의 곱은 변수마다 아핀이지만 볼록도 오목도 아니다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, maximum-of-finite-set, power-of-a-real-number, square-root-exists, real-function-space, vector-space, finite-sum-of-vectors, geometric-at-most-algebraic, linear-independence, matrix, matrix-vector-product, matrix-product, inner-product-space, standard-inner-product, norm-in-inner-product-space, quadratic-form, positive-definite-matrix, least-squares-solution, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, convex-set, convex-function, convexity-by-hessian, minimum-of-a-convex-function, weighted-am-gm-inequality]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Example 2.22 (p.26), Example 2.27 (p.28)"
    checked: original
    note: "(1)은 Example 2.22 (ii)이고, Example 2.27 의 Perspective of a function y·g(x/y) 에서 g 가 제곱인 경우이기도 하다. (2)의 (i)은 Example 2.22 (i)이고 출처는 두 함수가 볼록이라는 진술만 적는다. (3)의 함수는 Example 2.27 의 Least squares 에 1/2 배를 하지 않은 것이다. 출처는 이 목록에도 증명을 적지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$, $m$은 자연수이다. 볼록, 순볼록, 오목, 아핀 함수는 [[convex-function|볼록함수]]의 것이고, $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]의 것이다.

1. (이차식을 양수로 나눈 함수) $D = \{x \in \mathbb{R}^2 : 0 < x_2\}$는 볼록집합이고, $g(x) = x_1^2x_2^{-1}$으로 정한 $g : D \to \mathbb{R}$는 볼록이다. $g$는 순볼록이 아니다.
2. (지수의 합의 로그) $L : \mathbb{R}^n \to \mathbb{R}$를
   $$
   \begin{aligned}
   L(x) &= \ln\bigl(\exp(x_1) + \cdots \\
   &\qquad\quad + \exp(x_n)\bigr)
   \end{aligned}
   $$
   로 정하자.
   - (i) $L$은 볼록이고 순볼록이 아니다.
   - (ii) 모든 $x$에서 $M = \max\{x_1, \dots, x_n\}$으로 두면 $M \le L(x) \le M + \ln n$이다.
3. (최소제곱) $A$가 $m \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^m$이며 $r(x) = \lVert Ax - b \rVert^2$으로 정한 함수가 $r : \mathbb{R}^n \to \mathbb{R}$라 하자. 노름은 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]]이다. $r$는 볼록이다. $r$가 순볼록인 것은 정확히 $A$의 열들이 [[linear-independence|일차독립]]일 때이다. $r$가 $p \in \mathbb{R}^n$에서 [[minimum-of-a-convex-function|최솟값을 갖는다]]는 것은 정확히 $p$가 $Ax = b$의 [[least-squares-solution|최소제곱 해]]일 때이고, 또 정확히 $A^TAp = A^Tb$일 때이다.
4. (두 변수의 곱) $h(x) = x_1x_2$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$는 볼록도 오목도 아니다. 실수 $c$를 정하면 $s$에서의 값이 $h(s, c)$인 함수와 $h(c, s)$인 함수 $\mathbb{R} \to \mathbb{R}$는 모두 아핀 함수이다.
:::

:::english
Let $n$, $m$ be natural numbers. Convex, strictly convex, concave and affine functions are as in the entry on convex functions, and $\ln$ and $\exp$ are as in the entries on the natural logarithm and the exponential function.

1. (Quadratic over a positive variable) $D = \{x \in \mathbb{R}^2 : 0 < x_2\}$ is a convex set, and $g : D \to \mathbb{R}$ defined by $g(x) = x_1^2x_2^{-1}$ is convex. $g$ is not strictly convex.
2. (Logarithm of a sum of exponentials) Define $L : \mathbb{R}^n \to \mathbb{R}$ by
   $$
   \begin{aligned}
   L(x) &= \ln\bigl(\exp(x_1) + \cdots \\
   &\qquad\quad + \exp(x_n)\bigr).
   \end{aligned}
   $$
   - (i) $L$ is convex and not strictly convex.
   - (ii) For every $x$, putting $M = \max\{x_1, \dots, x_n\}$, we have $M \le L(x) \le M + \ln n$.
3. (Least squares) Let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$, and let $r : \mathbb{R}^n \to \mathbb{R}$ be defined by $r(x) = \lVert Ax - b \rVert^2$, with the norm of the standard inner product. Then $r$ is convex. It is strictly convex exactly when the columns of $A$ are linearly independent. It attains its minimum at $p \in \mathbb{R}^n$ exactly when $p$ is a least squares solution of $Ax = b$, and also exactly when $A^TAp = A^Tb$.
4. (Product of two variables) $h : \mathbb{R}^2 \to \mathbb{R}$ defined by $h(x) = x_1x_2$ is neither convex nor concave. For a fixed real number $c$, the functions $\mathbb{R} \to \mathbb{R}$ whose values at $s$ are $h(s, c)$ and $h(c, s)$ are both affine functions.
:::

## 직관

함수가 볼록임을 보이는 길은 여럿이고, 이 항목은 함수마다 맞는 길을 고릅니다. (1)은 볼록 부등식의 양쪽의 차를 완전제곱으로 정리하고, (2)는 횔더 부등식에 로그를 취하고, (3)은 이차형식의 판정을 씁니다.

(1)과 (2)가 순볼록이 아닌 까닭은 그래프에 곧은 선분이 있기 때문입니다. $g$는 원점에서 나가는 반직선 위에서 $g(sx) = sg(x)$이고, $L$은 모든 성분에 같은 수 $c$를 더하면 값도 $c$만큼 커집니다. 두 방향으로는 함수가 일차식처럼 움직입니다.

(2)의 (ii)는 $L$이 최댓값을 흉내 낸 함수임을 말합니다. 최댓값 $\max\{x_1, \dots, x_n\}$도 볼록이지만 가장 큰 성분이 둘 이상인 곳에서 꺾이고, $L$은 최댓값과 $\ln n$ 이하의 차이를 두면서 꺾인 곳 없이 이어집니다.

(4)는 변수를 하나씩 따로 보아 볼록이라고 해서 함수가 볼록인 것은 아님을 보여 줍니다. 볼록의 정의는 비스듬한 선분까지 모두 보라고 합니다.

## 증명

:::idea
(1)은 볼록 부등식의 오른쪽에서 왼쪽을 뺀 것이 제곱에 양수를 곱한 꼴임을 확인한다. (2)는 $\exp((1 - t)x_i + ty_i)$를 두 수의 곱으로 나누어 횔더 부등식을 쓴다. (3)은 $r$를 전개해 이차함수로 쓴다.
:::

:::hint
(2)에서 $0 < t < 1$이면 $p = (1 - t)^{-1}$, $q = t^{-1}$에서 $p^{-1} + q^{-1} = 1$이다.
:::

:::hint
(3)에서 $\lVert Ax \rVert^2 = \langle A^TAx, x \rangle$이다.
:::

:::proof
**(1).** $x, y \in D$이고 $0 \le t \le 1$이라 하자. $w = (1 - t)x_2 + ty_2$는 $x_2$와 $y_2$ 가운데 작은 것 이상이므로 양수이고, $D$는 볼록집합이다. $a = x_1$, $c = y_1$, $d = x_2$, $e = y_2$로 쓰면
$$
\begin{aligned}
&\bigl((1 - t)a^2d^{-1} + tc^2e^{-1}\bigr)\,dew \\
&\quad - \bigl((1 - t)a + tc\bigr)^2 de \\
&= (1 - t)a^2 e\,w + tc^2 d\,w \\
&\quad - \bigl((1 - t)a + tc\bigr)^2 de \\
&= t(1 - t)(ae - cd)^2
\end{aligned}
$$
이다. 마지막 등식은 $w = (1 - t)d + te$를 넣고 전개해 보면 된다. $a^2$의 계수는 $(1 - t)e\,w - (1 - t)^2de = t(1 - t)e^2$, $c^2$의 계수는 $td\,w - t^2de = t(1 - t)d^2$, $ac$의 계수는 $-2t(1 - t)de$이다. $dew$가 양수이므로 양쪽을 이것으로 나누면
$$
\begin{aligned}
&(1 - t)g(x) + tg(y) \\
&\quad - g\bigl((1 - t)x + ty\bigr) \ge 0
\end{aligned}
$$
이다. 또 $x = (1, 1)$, $y = (2, 2)$이면 모든 $t$에서 $(1 - t)x + ty = (1 + t, 1 + t)$이고 $g$의 값은 $1 + t = (1 - t)g(x) + tg(y)$이다. 따라서 $g$는 순볼록이 아니다.

**(2)의 (i).** [[convex-function|볼록함수]]의 (1)에 의해 $0 < t < 1$인 경우만 보면 된다. $x, y \in \mathbb{R}^n$이라 하자. $p = (1 - t)^{-1}$, $q = t^{-1}$은 $1$보다 크고 $p^{-1} + q^{-1} = 1$이다. $u_i = \exp((1 - t)x_i)$, $v_i = \exp(ty_i)$는 양수이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $u_iv_i = \exp((1 - t)x_i + ty_i)$이다. $\ln u_i = (1 - t)x_i$이므로 $u_i^p = \exp(p(1 - t)x_i) = \exp(x_i)$이고, 같은 까닭으로 $v_i^q = \exp(y_i)$이다. [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (4)에 의해
$$
\begin{aligned}
&u_1v_1 + \cdots + u_nv_n \\
&\quad \le \bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)^{1 - t} \\
&\qquad \cdot \bigl(\exp(y_1) + \cdots + \exp(y_n)\bigr)^{t}
\end{aligned}
$$
이다. 모두 양수이므로 순증가인 $\ln$을 취하고 [[laws-of-logarithm|로그의 성질]]의 (1)과 [[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)을 쓰면 $L((1 - t)x + ty) \le (1 - t)L(x) + tL(y)$이다.

$z = (1, \dots, 1)$이면 실수 $c$에서 $L(cz) = \ln(n\exp(c)) = \ln n + c$이다. 그래서 $x = 0$, $y = z$이면 모든 $t$에서 $L((1 - t)x + ty) = \ln n + t = (1 - t)L(x) + tL(y)$이고, $L$은 순볼록이 아니다.

**(2)의 (ii).** 어떤 $k$에서 $M = x_k$이다. 다른 항이 양수이므로 $\exp(M) \le \exp(x_1) + \cdots + \exp(x_n)$이고, 모든 $i$에서 $\exp(x_i) \le \exp(M)$이므로 이 합은 $n\exp(M)$ 이하이다([[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1)). $\ln$을 취하면 된다.

**(3).** [[standard-inner-product|표준내적]]의 (4)에 의해 $\langle Ax, Ax \rangle = \langle A^TAx, x \rangle$이고 $\langle Ax, b \rangle = \langle x, A^Tb \rangle$이므로
$$
\begin{aligned}
r(x) &= \langle Ax - b, Ax - b \rangle \\
&= q_{A^TA}(x) + \langle -2A^Tb, x \rangle \\
&\quad + \lVert b \rVert^2
\end{aligned}
$$
이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (9)에 의해 $A^TA$는 대칭행렬이고 양의 준정부호이며, 양의 정부호인 것은 정확히 $A$의 열들이 일차독립일 때이다. [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (4)에 의해 앞의 두 주장이 나온다.

[[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (4)의 (ii)에 의해 $r$가 $p$에서 최솟값을 갖는 것은 정확히 $2A^TAp - 2A^Tb = 0$, 곧 $A^TAp = A^Tb$일 때이고, 최소제곱 해와 정규방정식의 (1)에 의해 이것은 정확히 $p$가 최소제곱 해일 때이다.

**(4).** $x = (1, -1)$, $y = (-1, 1)$이면 $\tfrac{1}{2}x + \tfrac{1}{2}y = 0$이고 $h(0) = 0$은 $\tfrac{1}{2}h(x) + \tfrac{1}{2}h(y) = -1$보다 크므로 $h$는 볼록이 아니다. $x = (1, 1)$, $y = (-1, -1)$이면 $h(0) = 0$이 $\tfrac{1}{2}h(x) + \tfrac{1}{2}h(y) = 1$보다 작으므로 $h$는 오목이 아니다. $h(s, c) = h(c, s) = cs$이고 $s$에서의 값이 $cs$인 함수는 선형사상이므로 아핀 함수이다.
:::

## 예시와 반례

:::example[$L$의 값과 최댓값]
$n = 2$이고 $x = (3, 0)$이면 $L(x) = \ln(\exp(3) + 1)$입니다. (2)의 (ii)에 의해 이 값은 $3$과 $3 + \ln 2$ 사이에 있고, 셋째 자리까지 어림하면 $3.049$입니다. $x = (30, 0)$이면 $L(x) - 30 = \ln(1 + \exp(-30))$이고, 지수함수의 덧셈 법칙의 (4)에 의해 $0$과 $\exp(-30)$ 사이에 있습니다. 한 성분이 나머지보다 훨씬 크면 $L$은 최댓값과 거의 같습니다.
:::

:::example[자료에 맞는 직선]
세 점 $(0, 1)$, $(1, 1)$, $(2, 3)$에 직선 $y = p_1 + p_2x$를 맞추면 $r(p) = (p_1 - 1)^2 + (p_1 + p_2 - 1)^2 + (p_1 + 2p_2 - 3)^2$입니다. $A$의 두 열 $(1, 1, 1)$과 $(0, 1, 2)$는 일차독립이므로 $r$는 순볼록이고, 정규방정식 $3p_1 + 3p_2 = 5$, $3p_1 + 5p_2 = 7$을 풀면 최솟값을 갖는 점은 $p = (\tfrac{2}{3}, 1)$ 하나입니다. 최솟값은 $\tfrac{1}{9} + \tfrac{4}{9} + \tfrac{1}{9} = \tfrac{2}{3}$입니다.
:::

:::counterexample[열이 일차종속인 최소제곱]
$A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$, $b = (1, 0)$이면 $r(x) = (x_1 + x_2 - 1)^2$입니다. $r$는 볼록이지만 순볼록이 아니고, 직선 $x_1 + x_2 = 1$의 모든 점에서 최솟값 $0$을 갖습니다. 최소제곱 해가 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[(1)에서 볼록 부등식이 등호가 되는 것은 언제인가?]
$0 < t < 1$이면 정확히 $x_1y_2 = y_1x_2$일 때, 곧 $x_1x_2^{-1} = y_1y_2^{-1}$일 때입니다. 증명에서 두 쪽의 차가 $t(1 - t)(x_1y_2 - y_1x_2)^2$을 양수로 나눈 것이기 때문입니다. $x$와 $y$가 원점에서 나가는 같은 반직선 위에 있다는 뜻입니다.
:::

:::check[$n = 1$이면 $L$은 어떤 함수인가?]
$L(x) = \ln(\exp(x_1)) = x_1$인 선형사상입니다. (2)의 (ii)의 두 부등식은 $\ln 1 = 0$이므로 모두 등호입니다.
:::

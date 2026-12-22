---
title: 도함수로 보는 볼록
title_en: Convexity by Derivatives
aliases: [접선 부등식, 이계도함수와 볼록, 볼록의 일계 조건, tangent line inequality, second derivative and convexity]
kind: theorem
field: real-analysis
msc: ["26A51", "26A24"]
level: undergrad
summary: 구간 위의 미분가능한 함수가 볼록인 것은 도함수가 단조증가인 것과 같고, 그래프가 모든 접선보다 아래로 내려가지 않는 것과도 같다. 2번 미분가능한 함수는 이계도함수의 부호로 판정한다. 지수함수, 로그, 거듭제곱이 어디에서 볼록이고 오목인지 정한다.
requires: [function, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, interval, real-valued-function, limit-of-a-function, limits-of-functions-and-inequalities, continuous-function, differentiable-implies-continuous, derivative, derivative-rules, derivative-of-power, mean-value-theorem, derivative-and-monotonicity, higher-derivative, natural-logarithm, exponential-function, real-power, convex-set, convex-function, slope-inequalities-for-convex-functions]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Theorem 2.13 (pp.21–22), Theorem 2.17 (pp.23–24), Theorem 2.18 (pp.24–25), Example 2.27 (pp.28–29)"
    checked: original
    note: "출처는 볼록집합 C ⊆ ℝ^d 위의 연속미분가능한 함수에 대해 진술하고, 이 항목은 그 한 변수의 경우를 미분가능만 가정하고 다룬다. (2)의 (가)와 (다)는 Theorem 2.13, (가)와 (나)는 Theorem 2.17 의 d = 1 인 경우이다. Theorem 2.17 바로 앞(p.23)에 한 변수에서 미분가능한 함수의 볼록이 도함수의 단조성으로 정해진다는 문장이 있다. 출처는 Theorem 2.17 의 기울기가 단조이면 볼록이라는 방향을 적분으로 증명하고, 이 항목은 평균값 정리로 증명한다. (4)의 첫 문장은 Theorem 2.18 의 (i)이다. 출처의 Theorem 2.18 의 (ii)는 순볼록과 이계도함수가 양의 정부호라는 것을 동치로 적고 증명은 첫 진술만 한다. 두 조건은 동치가 아니며, 반례 '이계도함수가 한 점에서 $0$인 순볼록함수'의 x⁴ 이 어긋나는 예이다. (5)의 exp 와 거듭제곱, 로그는 Example 2.27 에 있다. 확인 질문 '$x \\ln x$는 $\\mathbb{R}_{>0}$에서 볼록인가?'의 함수도 그 예의 목록에 있다."
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Deriv.lean:36 (MonotoneOn.convexOn_of_deriv), 157 (StrictMonoOn.strictConvexOn_of_deriv), 215 (convexOn_of_deriv2_nonneg), 267 (strictConvexOn_of_deriv2_pos), 584–607 (도함수는 오른쪽 기울기 이하), 678 (monotoneOn_derivWithin)"
    checked: original
    note: "(2)의 (나)에서 (가)로 가는 방향은 MonotoneOn.convexOn_of_deriv, (가)에서 (나)로 가는 방향은 monotoneOn_derivWithin 이다. 출처는 끝점에서 연속이고 내부에서 미분가능한 함수까지 다루고, 이 항목은 구간 전체에서 미분가능한 함수만 다룬다."
  - ref: lebl-basic-analysis
    loc: "5.4절 연습문제 5.4.8 (p.212)"
    checked: original
    note: "(5)의 (i)의 볼록 부분을 증명하라는 문제이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
볼록, 순볼록, 오목, 순오목은 [[convex-function|볼록함수]]의 것이고, 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이며, 단조증가와 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 2번 미분가능과 이계도함수 $f''$은 [[higher-derivative|고계 도함수]]의 것이다. $I$를 [[interval|구간]], $f : I \to \mathbb{R}$를 함수라 하자. 구간의 끝점이 $I$에 들면 그 점에서의 미분계수도 $I$ 위의 함수 $f$의 것이다.

1. (한 점의 접선) $f$가 볼록이고 $c \in I$에서 미분가능하면, 모든 $x \in I$에서
   $$
   f(c) + f'(c)(x - c) \le f(x)
   $$
   이다. $f$가 순볼록이고 $c$에서 미분가능하면, $x \ne c$인 모든 $x \in I$에서 $f(c) + f'(c)(x - c) < f(x)$이다. $c$는 $I$의 끝점이어도 된다.
2. (볼록의 판정) $f$가 미분가능한 함수이면 다음 세 조건은 서로 같은 말이다.
   - (가) $f$는 볼록이다.
   - (나) 도함수 $f' : I \to \mathbb{R}$는 단조증가이다.
   - (다) 모든 $x, c \in I$에서 $f(c) + f'(c)(x - c) \le f(x)$이다.
3. (순볼록의 판정) $f$가 미분가능한 함수이면 다음 세 조건은 서로 같은 말이다.
   - (가) $f$는 순볼록이다.
   - (나) $f'$은 순증가이다.
   - (다) $x \ne c$인 모든 $x, c \in I$에서 $f(c) + f'(c)(x - c) < f(x)$이다.
4. (이계도함수) $f$가 2번 미분가능하다고 하자. $f$가 볼록인 것은 정확히 모든 $x \in I$에서 $0 \le f''(x)$일 때이고, $f$가 오목인 것은 정확히 모든 $x \in I$에서 $f''(x) \le 0$일 때이다. 모든 $x \in I$에서 $0 < f''(x)$이면 $f$는 순볼록이고, 모든 $x \in I$에서 $f''(x) < 0$이면 $f$는 순오목이다.
5. (지수함수, 로그, 거듭제곱) $\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, $\exp$는 [[exponential-function|지수함수]]의 것이며, 실수 $r$에 대한 $x^r$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.
   - (i) $\exp : \mathbb{R} \to \mathbb{R}$는 순볼록이다.
   - (ii) $\ln : \mathbb{R}_{>0} \to \mathbb{R}$는 순오목이다.
   - (iii) $r$가 실수이고 $v(x) = x^r$로 정한 함수가 $v : \mathbb{R}_{>0} \to \mathbb{R}$이면, $r < 0$이거나 $1 < r$일 때 $v$는 순볼록이고, $0 < r < 1$일 때 $v$는 순오목이다. $r = 0$이거나 $r = 1$이면 $v$는 볼록이면서 오목이다.
   - (iv) $n$이 짝수인 자연수이면 $x$에서의 값이 $x^n$인 함수 $\mathbb{R} \to \mathbb{R}$는 순볼록이다.
:::

:::english
Convex, strictly convex, concave and strictly concave are as in the entry on convex functions, differentiability and derivatives at a point as in the entry on derivatives, and increasing and strictly increasing as in the entry on derivatives and monotonicity. Twice differentiable and the second derivative $f''$ are as in the entry on higher derivatives. Let $I$ be an interval and $f : I \to \mathbb{R}$ a function. If an endpoint of the interval belongs to $I$, the derivative at that point is also that of the function $f$ on $I$.

1. (Tangent at one point) If $f$ is convex and differentiable at $c \in I$, then for all $x \in I$
   $$
   f(c) + f'(c)(x - c) \le f(x).
   $$
   If $f$ is strictly convex and differentiable at $c$, then $f(c) + f'(c)(x - c) < f(x)$ for all $x \in I$ with $x \ne c$. The point $c$ may be an endpoint of $I$.
2. (Test for convexity) If $f$ is a differentiable function, the following three conditions are equivalent.
   - (a) $f$ is convex.
   - (b) The derivative $f' : I \to \mathbb{R}$ is increasing.
   - (c) $f(c) + f'(c)(x - c) \le f(x)$ for all $x, c \in I$.
3. (Test for strict convexity) If $f$ is a differentiable function, the following three conditions are equivalent.
   - (a) $f$ is strictly convex.
   - (b) $f'$ is strictly increasing.
   - (c) $f(c) + f'(c)(x - c) < f(x)$ for all $x, c \in I$ with $x \ne c$.
4. (Second derivative) Let $f$ be twice differentiable. Then $f$ is convex exactly when $0 \le f''(x)$ for all $x \in I$, and concave exactly when $f''(x) \le 0$ for all $x \in I$. If $0 < f''(x)$ for all $x \in I$, then $f$ is strictly convex, and if $f''(x) < 0$ for all $x \in I$, then $f$ is strictly concave.
5. (Exponential, logarithm, powers) $\mathbb{R}_{>0}$ and $\ln$ are as in the entry on the natural logarithm, $\exp$ as in the entry on the exponential function, and $x^r$ for real $r$ as in the entry on real powers of positive numbers.
   - (i) $\exp : \mathbb{R} \to \mathbb{R}$ is strictly convex.
   - (ii) $\ln : \mathbb{R}_{>0} \to \mathbb{R}$ is strictly concave.
   - (iii) Let $r$ be a real number and let $v : \mathbb{R}_{>0} \to \mathbb{R}$ be given by $v(x) = x^r$. Then $v$ is strictly convex when $r < 0$ or $1 < r$, and strictly concave when $0 < r < 1$. If $r = 0$ or $r = 1$, then $v$ is both convex and concave.
   - (iv) If $n$ is an even natural number, the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $x^n$ is strictly convex.
:::

## 직관

(1)은 볼록함수의 그래프가 접선보다 아래로 내려가지 않는다는 것입니다. 정의의 막대는 그래프 위에 얹힌 직선이고 접선은 그래프를 아래에서 받치는 직선입니다. $c$ 한 점에서 미분가능하기만 하면 되고, $f$가 다른 점에서 미분가능한지는 묻지 않습니다.

(2)는 "그래프가 위로 휜다"를 "접선의 기울기가 오른쪽으로 갈수록 작아지지 않는다"로 바꾼 것입니다. (4)는 그것을 한 번 더 미분해 부호 하나로 줄인 것입니다.

순볼록에서는 (3)까지만 정확히 맞고 (4)에서는 한 방향만 남습니다. $f'$이 순증가여도 $f''$이 한 점에서 $0$일 수 있기 때문입니다(아래 반례의 $x^4$).

## 증명

:::idea
기울기 $q_c(y)$는 $y$에 대해 단조증가이므로, $y$를 $c$로 보낸 극한 $f'(c)$는 오른쪽 기울기 이하이고 왼쪽 기울기 이상이다. 이것이 (1)이다. (나)에서 (가)로 갈 때는 평균값 정리가 이웃한 두 구간의 기울기를 두 점의 미분계수로 바꾸어 준다.
:::

:::hint
$c < x$일 때, $c$와 $x$ 사이의 $y$에서 $q_c(y) \le q_c(x)$이다. $y$를 $c$로 보내 보라.
:::

:::hint
(다)에서 (나)로 갈 때는 $x$에서의 접선 부등식과 $y$에서의 접선 부등식을 더해 보라.
:::

:::proof
$q_c$는 $f$의 차분몫이고, "기울기 (n)"은 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 번호이다. "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1).** $x = c$이면 등호이다. $c < x$라 하자. $y \in I$이고 $0 < |y - c| < x - c$이면 $y < x$이므로 기울기 (2)에 의해 $q_c(y) \le q_c(x)$이다. 곧 이 부등식은 $c$ 가까이에서 성립하므로 [[limits-of-functions-and-inequalities|함수의 극한과 부등식]]의 (3)에 의해 $f'(c) \le q_c(x)$이고, $0 < x - c$를 곱하면 원하는 부등식이다. $x < c$이면 $0 < |y - c| < c - x$인 $y \in I$에서 $x < y$이므로 같은 방법으로 $q_c(x) \le f'(c)$이고, $x - c < 0$을 곱하면 순서 (4)의 (iii)에 의해 $f'(c)(x - c) \le f(x) - f(c)$이다.

$f$가 순볼록이고 $x \ne c$이면 $w = \tfrac{1}{2}c + \tfrac{1}{2}x$로 둔다. $w - c = \tfrac{1}{2}(x - c)$이므로 순볼록의 부등식과 방금 보인 $w$에서의 부등식에 의해
$$
\begin{aligned}
&\tfrac{1}{2}f(c) + \tfrac{1}{2}f(x) > f(w) \\
&\quad \ge f(c) + \tfrac{1}{2}f'(c)(x - c)
\end{aligned}
$$
이고, 양쪽에 $2$를 곱하고 $f(c)$를 빼면 된다.

**(2)와 (3).** (가)이면 (다)인 것은 (1)이다.

(다)이면 (나)이다. $x < y$인 $x, y \in I$에서 (다)에 의해
$$
\begin{aligned}
f(x) + f'(x)(y - x) &\le f(y), \\
f(y) + f'(y)(x - y) &\le f(x)
\end{aligned}
$$
이다. 두 식을 더하고 정리하면 $f'(x)(y - x) \le f'(y)(y - x)$이고, $0 < y - x$이므로 순서 (6)의 (iv)에 의해 $f'(x) \le f'(y)$이다. (3)의 (다)이면 모든 $\le$가 $<$이다.

(나)이면 (가)이다. $x < y < z$인 $x, y, z \in I$를 잡자. $[x, y] \subseteq I$이고 $f$는 미분가능한 함수이므로, 제한 $f|_{[x,y]}$는 [[derivative|미분계수와 도함수]]의 (2)에 의해 같은 미분계수를 갖는 미분가능한 함수이고, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속함수이다. [[mean-value-theorem|평균값 정리]]에 의해 $q_x(y) = f'(\xi)$이고 $x < \xi < y$인 $\xi$가 있다. $[y, z]$에서도 $q_y(z) = f'(\eta)$이고 $y < \eta < z$인 $\eta$가 있다. $\xi < \eta$이므로 (나)에 의해 $q_x(y) \le q_y(z)$이고, 기울기 (1)에 의해 $f$는 볼록이다. (3)의 (나)이면 $q_x(y) < q_y(z)$이므로 기울기 (1)에 의해 순볼록이다.

**(4).** [[higher-derivative|고계 도함수]]의 (1)에 의해 $f'$은 미분가능한 함수이고 $f'' = (f')'$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $f'$이 단조증가인 것은 정확히 모든 $x$에서 $0 \le f''(x)$일 때이므로 (2)에 의해 첫 판정을 얻는다. 모든 $x$에서 $0 < f''(x)$이면 도함수와 증가·감소의 (4)에 의해 $f'$은 순증가이므로 (3)에 의해 $f$는 순볼록이다. 오목과 순오목은 고계 도함수의 (6)에 의해 2번 미분가능하고 $(-f)'' = -f''$인 $-f$에 앞의 결과를 쓴 것이다.

**(5).** $\mathbb{R}_{>0}$은 자연로그의 진술에 의해 구간이다. 각각 도함수를 보고 (3)을 쓴다.

(i) 지수함수의 (3), (2)에 의해 $\exp' = \exp$이고 이것은 순증가이다.

(ii) 자연로그의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $-\ln$의 $x$에서의 미분계수는 $-x^{-1}$이다. $0 < x < y$이면 순서 (6)의 (ii)에 의해 $y^{-1} < x^{-1}$이므로 $-x^{-1} < -y^{-1}$이다. 따라서 $-\ln$은 순볼록이다.

(iii) 양수의 실수 거듭제곱의 (7)에 의해 $v'(x) = rx^{r-1}$이고, 그 (6)에 의해 $x$에서의 값이 $x^{r-1}$인 함수는 $1 < r$이면 순증가, $r < 1$이면 순감소이다. $1 < r$이면 양수 $r$를 곱한 $v'$은 순증가이고, $r < 0$이면 순감소인 함수에 음수 $r$를 곱한 $v'$도 순증가이다. 두 경우에 $v$는 순볼록이다. $0 < r < 1$이면 순감소인 함수에 양수를 곱한 $v'$은 순감소이므로 $-v$의 도함수 $-v'$은 순증가이고, $-v$는 순볼록이다. $r = 0$이면 $v(x) = 1$, $r = 1$이면 $v(x) = x$이므로 볼록함수의 (5)의 (i)에 의해 볼록이면서 오목이다.

(iv) [[derivative-of-power|거듭제곱 함수의 미분]]에 의해 도함수의 $x$에서의 값은 $nx^{n-1}$이다. $k = n - 1$은 홀수인 자연수이다. $x$에서의 값이 $x^k$인 함수가 순증가임을 보이면 된다. $x < y$라 하자. [[power-of-a-real-number|실수의 거듭제곱]]의 (6)을 쓴다.

- $0 \le x$이면 (6)의 (ii)에 의해 $x^k < y^k$이다.
- $y \le 0$이면 $0 \le -y < -x$이므로 $(-y)^k < (-x)^k$이다. $k$가 홀수이므로 같은 항목의 (2)와 (5)에 의해 $(-x)^k = -x^k$, $(-y)^k = -y^k$이고, $-y^k < -x^k$에서 $x^k < y^k$이다.
- $x < 0 < y$이면 $x^k = -(-x)^k < 0 < y^k$이다.
:::

## 예시와 반례

:::example[$1 + x \le \exp(x)$]
$\exp$는 순볼록이고 $\exp(0) = \exp'(0) = 1$이므로 (1)에 의해 모든 실수 $x$에서 $1 + x \le \exp(x)$이고, $x \ne 0$이면 부등호가 $<$입니다. $\exp$의 $0$에서의 접선이 그래프를 아래에서 받친다는 뜻입니다. 같은 방법을 순오목인 $\ln$에 $c = 1$로 쓰면 $x \ne 1$인 양수 $x$에서 $\ln x < x - 1$입니다.
:::

:::example[볼록인 곳과 오목인 곳이 갈리는 $x^3$]
$f(x) = x^3$이면 $f''(x) = 6x$입니다. (4)를 $f$의 제한에 쓰면 $\{x \in \mathbb{R} : 0 \le x\}$에서 볼록이고 $\{x \in \mathbb{R} : x \le 0\}$에서 오목입니다. $f'(x) = 3x^2$은 첫째 집합에서 순증가이므로 거기서는 (3)에 의해 순볼록이기도 합니다. $\mathbb{R}$ 전체에서는 볼록도 오목도 아닙니다. $f''(-1) = -6$, $f''(1) = 6$입니다.
:::

:::counterexample[이계도함수가 한 점에서 $0$인 순볼록함수]
$f(x) = x^4$은 (5)의 (iv)에 의해 $\mathbb{R}$에서 순볼록이지만 $f''(x) = 12x^2$이므로 $f''(0) = 0$입니다. (4)의 순볼록 부분은 거꾸로 읽을 수 없습니다.
:::

:::counterexample[구간이 아닌 곳에서 도함수의 부호만 본 경우]
$g(x) = x^{-2}$은 $0$이 아닌 실수에서 정의되고, $x \ne 0$이면 이계도함수에 해당하는 값은 $6x^{-4} > 0$입니다. $\{x \in \mathbb{R} : 0 < x\}$와 $\{x \in \mathbb{R} : x < 0\}$ 각각에서는 (4)에 의해 순볼록입니다. 그러나 $-1$과 $1$의 가운데 점 $0$에서는 $g$가 정의되지 않으므로, $0$이 아닌 실수 전체에서 볼록이냐는 물음은 정의에 맞지 않습니다. 볼록은 볼록집합 위의 함수에만 정의합니다.
:::

## 확인 질문

:::check[$x \ln x$는 $\mathbb{R}_{>0}$에서 볼록인가?]
순볼록입니다. 곱의 법칙으로 도함수는 $\ln x + x \cdot x^{-1} = \ln x + 1$이고, $\ln$이 순증가이므로 이것도 순증가입니다. (3)을 쓰면 됩니다. 이계도함수 $x^{-1}$이 양수라는 것에 (4)를 써도 됩니다.
:::

:::check[$f$가 미분가능한 볼록함수이고 $f'(c) = 0$이면 $c$는 어떤 점인가?]
$f$가 최솟값을 갖는 점입니다. (1)에서 $f'(c) = 0$으로 두면 모든 $x \in I$에서 $f(c) \le f(x)$입니다. 볼록이라는 가정을 빼면 틀립니다. $x^3$은 $0$에서 미분계수가 $0$이지만 $0$에서 최솟값을 갖지 않습니다.
:::

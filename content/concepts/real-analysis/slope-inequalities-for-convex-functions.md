---
title: 볼록함수의 기울기 부등식과 연속
title_en: Slope Inequalities and Continuity of Convex Functions
aliases: [세 점의 기울기 부등식, 받침 직선, 볼록함수의 연속, three slopes inequality, supporting line, continuity of convex functions]
kind: theorem
field: real-analysis
msc: ["26A51"]
level: undergrad
summary: 구간 위의 함수가 볼록인 것은 세 점 사이의 기울기가 왼쪽에서 오른쪽으로 갈수록 작아지지 않는 것과 같다. 볼록함수는 구간의 끝점이 아닌 점마다 그래프를 아래에서 받치는 직선을 갖고, 끝점이 아닌 점에서 연속이다.
requires: [set-operations, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, least-upper-bound-property, interval, continuous-function, derivative, derivative-and-monotonicity, convex-set, convex-function]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Slope.lean:28–38 (ConvexOn.slope_mono_adjacent), 51 (StrictConvexOn.slope_strict_mono_adjacent), 76–161 (역방향과 동치), 172–254 (secant_mono, secant_strict_mono); Mathlib/Analysis/Convex/Deriv.lean:368 (ConvexOn.slope_mono), 407 (bddAbove_slope_gt_of_mem_interior), 447 (hasDerivWithinAt_sSup_slope_of_mem_interior)"
    checked: original
    note: "(1)의 (가)와 (라)의 동치는 convexOn_iff_slope_mono_adjacent, 순볼록의 경우는 strictConvexOn_iff_slope_strict_mono_adjacent 이다. (2)는 ConvexOn.secant_mono 와 ConvexOn.slope_mono, 순볼록의 경우는 StrictConvexOn.secant_strict_mono 이다. (3)의 증명에서 쓰는, c 의 왼쪽 점에서 잰 기울기의 상한은 hasDerivWithinAt_sSup_slope_of_mem_interior 에 나온다. 그 보조정리는 이 상한이 왼쪽 미분계수라는 것을 말하고, 이 항목은 한쪽 미분계수를 쓰지 않고 상한이 받침 직선의 기울기가 된다는 것만 보인다."
  - ref: habring-convex-optimization
    loc: "3장 Subgradients, Definition 3.3, Example 3.4 의 (i) (p.31), Example 3.6 의 (ii) (p.32), Theorem 3.8 (p.33; 증명은 pp.35–36)"
    checked: original
    note: "(3)의 받침 직선의 기울기 m 은 Definition 3.3 의 subgradient 에 해당하고, (3)의 첫 부분은 Theorem 3.8(정의역의 내부의 점에서 subdifferential 이 공집합이 아니다)의 한 변수의 경우이다. 출처는 받침 초평면 정리로 증명하고, 이 항목은 기울기의 상한으로 증명한다. 예시 '받침 직선이 여러 개인 점'은 Example 3.6 의 (ii)와 같은 예이다. 거기서 |x| 의 0 에서의 subdifferential 이 [−1, 1] 이라고 적는다. Example 3.4 의 (i)은 일반 노름의 0 에서의 subdifferential 을 적은 것이다."
  - ref: lebl-basic-analysis
    loc: "3.2절 연습문제 3.2.19 (p.129)"
    checked: original
    note: "출처의 a)는 열린구간 위의 볼록함수가 연속임을 보이라는 문제이고, (4)는 이것을 구간의 끝점이 아닌 점의 진술로 적은 것이다. b)는 [0, 1] 위의 연속이 아닌 볼록함수의 예를 찾으라는 문제이고, 반례 '한 끝점에서 연속이 아닌 볼록함수'가 그런 예이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
볼록과 순볼록은 [[convex-function|볼록함수]]의 것이고, 단조증가와 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이며, 연속은 [[continuous-function|연속함수]]의 것이다. $I$를 [[interval|구간]], $f : I \to \mathbb{R}$를 함수라 하자. $c \in I$에 대하여 $q_c : I - \{c\} \to \mathbb{R}$는 $f$의 [[derivative|차분몫]], 곧
$$
q_c(x) = (f(x) - f(c))(x - c)^{-1}
$$
이다. $q_c(x)$를 $f$의 $c$와 $x$ 사이의 **기울기**(slope)라고도 한다. 서로 다른 $x, y \in I$에서 $q_x(y) = q_y(x)$이다. $c \in I$가 **$I$의 끝점이 아니다**라는 것은 $a < c < b$인 $a, b \in I$가 있다는 뜻으로 쓴다.

다음이 성립한다.

1. (세 점의 기울기) 다음 네 조건은 서로 같은 말이다.
   - (가) $f$는 볼록이다.
   - (나) $x < y < z$인 모든 $x, y, z \in I$에서 $q_x(y) \le q_x(z)$이다.
   - (다) $x < y < z$인 모든 $x, y, z \in I$에서 $q_x(z) \le q_y(z)$이다.
   - (라) $x < y < z$인 모든 $x, y, z \in I$에서 $q_x(y) \le q_y(z)$이다.

   (가)의 볼록을 순볼록으로, 나머지의 $\le$를 $<$로 바꾸어도 네 조건은 서로 같은 말이다.
2. (한 점에서 잰 기울기) $f$가 볼록인 것은 정확히 모든 $c \in I$에서 $q_c$가 단조증가일 때이다. $f$가 순볼록인 것은 정확히 모든 $c \in I$에서 $q_c$가 순증가일 때이다.
3. (받침 직선) $f$가 볼록이고 $c \in I$가 $I$의 끝점이 아니라 하자. 그러면 실수 $m$이 있어 모든 $x \in I$에서
   $$
   f(c) + m(x - c) \le f(x)
   $$
   이다. $f$가 순볼록이면 이런 $m$마다, $x \ne c$인 모든 $x \in I$에서 $f(c) + m(x - c) < f(x)$이다.
4. (연속) $f$가 볼록이고 $c \in I$가 $I$의 끝점이 아니면 $f$는 $c$에서 연속이다.
:::

:::english
Convex and strictly convex are as in the entry on convex functions, increasing and strictly increasing as in the entry on derivatives and monotonicity, and continuity as in the entry on continuous functions. Let $I$ be an interval and $f : I \to \mathbb{R}$ a function. For $c \in I$, $q_c : I - \{c\} \to \mathbb{R}$ is the difference quotient of $f$, that is,
$$
q_c(x) = (f(x) - f(c))(x - c)^{-1}.
$$
We also call $q_c(x)$ the **slope** of $f$ between $c$ and $x$. For distinct $x, y \in I$ we have $q_x(y) = q_y(x)$. We say that $c \in I$ is **not an endpoint of $I$** when there are $a, b \in I$ with $a < c < b$.

The following hold.

1. (Slopes for three points) The following four conditions are equivalent.
   - (a) $f$ is convex.
   - (b) $q_x(y) \le q_x(z)$ for all $x, y, z \in I$ with $x < y < z$.
   - (c) $q_x(z) \le q_y(z)$ for all $x, y, z \in I$ with $x < y < z$.
   - (d) $q_x(y) \le q_y(z)$ for all $x, y, z \in I$ with $x < y < z$.

   The four conditions are also equivalent when convex is replaced by strictly convex in (a) and $\le$ by $<$ in the others.
2. (Slopes measured from one point) $f$ is convex exactly when $q_c$ is increasing for every $c \in I$. $f$ is strictly convex exactly when $q_c$ is strictly increasing for every $c \in I$.
3. (Supporting line) Let $f$ be convex and let $c \in I$ not be an endpoint of $I$. Then there is a real number $m$ such that for all $x \in I$
   $$
   f(c) + m(x - c) \le f(x).
   $$
   If $f$ is strictly convex, then for every such $m$ we have $f(c) + m(x - c) < f(x)$ for all $x \in I$ with $x \ne c$.
4. (Continuity) If $f$ is convex and $c \in I$ is not an endpoint of $I$, then $f$ is continuous at $c$.
:::

## 직관

그래프 위의 세 점을 왼쪽부터 차례로 $P$, $Q$, $R$라 합시다. 볼록이라는 것은 가운데 점 $Q$가 막대 $PR$보다 위에 있지 않다는 것입니다. $Q$가 막대 아래로 내려가면 $P$에서 $Q$로 가는 길은 막대보다 덜 가파르고, $Q$에서 $R$로 가는 길은 막대보다 더 가파릅니다. 그래서 세 기울기가 $PQ$, $PR$, $QR$의 순서로 커집니다. (1)은 이 세 기울기 가운데 어느 둘을 비교해도 볼록인지를 알 수 있다는 것입니다.

(3)은 $c$의 왼쪽에서 잰 기울기가 모두 오른쪽에서 잰 기울기 이하라는 데서 나옵니다. 그 사이에 드는 수 $m$을 기울기로 삼아 점 $(c, f(c))$를 지나는 직선을 그으면 그래프가 이 직선 아래로 내려가지 못합니다. $c$의 양쪽에 $I$의 점이 있다는 가정은 왼쪽 기울기들의 상한이 있다는 데에 쓰입니다. 왼쪽에 점이 있어야 상한을 잡을 집합이 비지 않고, 오른쪽에 점이 있어야 그 집합이 위로 유계입니다.

(4)도 같은 곳에서 나옵니다. $c$ 가까이의 기울기가 양쪽 두 점에서 잰 기울기 사이에 갇히므로 함숫값이 $c$에서 갑자기 뛸 수 없습니다.

## 증명

:::idea
$x < y < z$일 때 막대의 높이에서 $f(y)$를 뺀 수를 $D$라 하면, 이웃한 기울기의 차가 모두 $D$에 양수를 곱한 것이 된다. 그러면 (1)의 네 조건은 모두 $0 \le D$이다. (3)의 $m$으로는 $c$의 왼쪽에서 잰 기울기의 상한을 쓴다.
:::

:::hint
$y = (1 - t)x + tz$가 되는 $t$를 구하고, $D = (1 - t)f(x) + tf(z) - f(y)$로 두어 보라. $q_x(z) - q_x(y)$에 $y - x$를 곱하면 무엇이 되는가?
:::

:::hint
(3)의 순볼록 부분은 $c$와 $x$의 가운데 점에서 받침 직선의 부등식과 순볼록의 부등식을 함께 써 보라.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1).** $x < y < z$인 $x, y, z \in I$를 잡고 $t = (y - x)(z - x)^{-1}$로 두자. $0 < y - x < z - x$이므로 $0 < t < 1$이고, $x + t(z - x) = y$이므로 $y = (1 - t)x + tz$이다.
$$
D = (1 - t)f(x) + tf(z) - f(y)
$$
로 둔다. $(y - x)q_x(z) = t(f(z) - f(x))$이고 $(y - x)q_x(y) = f(y) - f(x)$이므로
$$
(y - x)\bigl(q_x(z) - q_x(y)\bigr) = D
$$
이다. 또 $(z - y)(z - x)^{-1} = 1 - t$이므로 $(z - y)q_x(z) = (1 - t)(f(z) - f(x))$이고 $(z - y)q_y(z) = f(z) - f(y)$이다. 따라서
$$
(z - y)\bigl(q_y(z) - q_x(z)\bigr) = D
$$
이다. 두 식에서
$$
\begin{aligned}
&q_y(z) - q_x(y) \\
&\quad = D\bigl((y - x)^{-1} + (z - y)^{-1}\bigr)
\end{aligned}
$$
이다. $y - x$, $z - y$와 그 역수의 합은 양수이므로 순서 (4)와 (6)에 의해, 이 $x, y, z$에서 $0 \le D$, $q_x(y) \le q_x(z)$, $q_x(z) \le q_y(z)$, $q_x(y) \le q_y(z)$는 서로 같은 말이고, $\le$를 모두 $<$로 바꾸어도 그렇다.

이제 (가)가 "$x < y < z$인 모든 $x, y, z \in I$에서 $0 \le D$"와 같은 말임을 보이면 된다. $f$가 볼록이면 $x$, $z$, $t$에 대한 볼록의 부등식이 $0 \le D$이다. 거꾸로 늘 $0 \le D$라 하자. [[convex-function|볼록함수]]의 (1)에 의해 $u \ne v$인 $u, v \in I$와 $0 < s < 1$에서 부등식을 보이면 된다. $u < v$이면 $x = u$, $z = v$, $y = (1 - s)u + sv$로 둔다. $y - x = s(v - u)$이고 $z - y = (1 - s)(v - u)$이므로 $x < y < z$이고, 이때 $t = s$이므로 $0 \le D$가 바로 그 부등식이다. $v < u$이면 $(1 - s)u + sv = (1 - (1 - s))v + (1 - s)u$이므로 $u$와 $v$를 바꾸고 $s$ 대신 $1 - s$를 쓴 앞의 경우이다. 순볼록과 $0 < D$에 대해서도 같은 논증이 된다.

**(2).** $f$가 볼록이라 하고 $c \in I$, $x, z \in I - \{c\}$, $x < z$라 하자. $q_c(x) \le q_c(z)$를 보인다.

- $c < x < z$이면 (나)를 $c < x < z$에 쓴 것이다.
- $x < c < z$이면 $q_c(x) = q_x(c)$이므로 (라)를 $x < c < z$에 쓴 것이다.
- $x < z < c$이면 $q_c(x) = q_x(c)$, $q_c(z) = q_z(c)$이므로 (다)를 $x < z < c$에 쓴 것이다.

거꾸로 모든 $c$에서 $q_c$가 단조증가이면 $x < y < z$일 때 $c = x$로 두어 (나)를 얻으므로 (1)에 의해 $f$는 볼록이다. 순볼록과 순증가에 대해서는 $\le$를 $<$로 바꾸면 된다.

**(3).** $a < c < b$인 $a, b \in I$를 잡고
$$
E = \{q_c(x) : x \in I,\ x < c\}
$$
로 두자. $q_c(a) \in E$이므로 $E$는 공집합이 아니다. $c < x$인 $x \in I$마다 (2)에 의해 $q_c(x)$는 $E$의 상계이다. 특히 $q_c(b)$가 상계이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 $m = \sup E$가 있다. $m$은 $E$의 상계이고 모든 상계 이하이므로
$$
\begin{aligned}
&x < c \text{ 이면 } q_c(x) \le m, \\
&c < x \text{ 이면 } m \le q_c(x)
\end{aligned}
$$
이다. 첫째 경우에는 $x - c < 0$을 곱하고 둘째 경우에는 $0 < x - c$를 곱하면 순서 (4)의 (iii)에 의해 두 경우 모두 $m(x - c) \le f(x) - f(c)$이다. $x = c$이면 등호이다.

$f$가 순볼록이고 $m$이 첫 부등식을 만족하는 실수이며 $x \in I$, $x \ne c$라 하자. $w = \tfrac{1}{2}c + \tfrac{1}{2}x$로 두면 $w \in I$이고 $w - c = \tfrac{1}{2}(x - c)$이다. 순볼록의 부등식과 $w$에서의 첫 부등식에 의해
$$
\begin{aligned}
\tfrac{1}{2}f(c) + \tfrac{1}{2}f(x) &> f(w) \\
&\ge f(c) + \tfrac{1}{2}m(x - c)
\end{aligned}
$$
이다. 양쪽에 $2$를 곱하고 $f(c)$를 빼면 $f(x) > f(c) + m(x - c)$이다.

**(4).** $a < c < b$인 $a, b \in I$를 잡고 $M = |q_c(a)| + |q_c(b)|$로 두자. $\varepsilon$을 양의 실수라 하고, $\delta$를 세 양수 $c - a$, $b - c$, $\varepsilon(M + 1)^{-1}$ 가운데 가장 작은 수로 둔다. $x \in I$이고 $|x - c| < \delta$라 하자. $x = c$이면 $|f(x) - f(c)| = 0 < \varepsilon$이다. $x \ne c$이면 [[absolute-value|절댓값]]의 (8)에 의해 $a < x < b$이므로 (2)에 의해 $q_c(a) \le q_c(x) \le q_c(b)$이다. 절댓값의 (6)에 의해 $-M \le q_c(a)$, $q_c(b) \le M$이므로 절댓값의 (7)에 의해 $|q_c(x)| \le M$이고,
$$
\begin{aligned}
|f(x) - f(c)| &= |q_c(x)|\,|x - c| \\
&\le (M + 1)|x - c| < \varepsilon
\end{aligned}
$$
이다. 따라서 $f$는 $c$에서 연속이다.
:::

## 예시와 반례

:::example[$x^2$의 세 기울기]
$f(x) = x^2$이면 $x \ne c$에서 $q_c(x) = (x^2 - c^2)(x - c)^{-1} = x + c$입니다. $x < y < z$이면 $q_x(y) = x + y$, $q_x(z) = x + z$, $q_y(z) = y + z$이고 $x + y < x + z < y + z$입니다. (1)에 의해 $x^2$은 순볼록입니다. 점 $c$에서 왼쪽 기울기 $x + c$($x < c$)의 상한은 $2c$이므로 (3)의 증명이 주는 직선은 $c^2 + 2c(x - c)$이고, $x^2$에서 이것을 뺀 $(x - c)^2$은 $x \ne c$일 때 양수입니다.
:::

:::example[받침 직선이 여러 개인 점]
$f(x) = |x|$이고 $c = 0$이면 $x < 0$에서 $q_0(x) = -1$, $0 < x$에서 $q_0(x) = 1$입니다. $-1 \le m \le 1$인 실수 $m$은 모두 $mx \le |x|$를 만족하므로 (3)의 $m$이 될 수 있습니다. (3)의 증명이 고르는 것은 왼쪽 기울기의 상한 $-1$입니다.
:::

:::counterexample[한 끝점에서 연속이 아닌 볼록함수]
$f : [0, 1] \to \mathbb{R}$를 $f(0) = 1$, $0 < x \le 1$이면 $f(x) = 0$으로 정합시다. $0 < y$이고 $0 < t \le 1$이면 $0$과 $y$ 사이의 점 $ty$에서 값이 $0$이고 막대의 높이는 $1 - t \ge 0$입니다. 두 점이 모두 $0$보다 크면 양쪽이 모두 $0$입니다. 따라서 $f$는 볼록입니다. 그러나 $f$는 $0$에서 연속이 아닙니다. $0$은 $[0, 1]$의 끝점이므로 (4)의 가정을 만족하지 않습니다. 이 $0$에서는 (3)의 결론도 성립하지 않습니다. $f(0) + mx \le f(x)$가 모든 $0 < x \le 1$에서 성립하려면 $m \le -x^{-1}$이어야 하는데, $x^{-1}$은 얼마든지 커지므로 그런 실수 $m$은 없습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 전체에서 볼록이고 위로 유계인 함수는 상수함수뿐인가?]
그렇습니다. $a < b$이고 $f(a) \ne f(b)$라 합시다. $f(a) < f(b)$이면 $q_a(b)$는 양수이고, $b < x$이면 (2)에 의해 $q_a(b) \le q_a(x)$이므로 $f(x) \ge f(a) + q_a(b)(x - a)$입니다. 오른쪽은 $x$가 커지면 얼마든지 커지므로 $f$는 위로 유계가 아닙니다. $f(b) < f(a)$이면 $x < a$에서 $q_b(x) \le q_b(a) < 0$이므로 $f(x) \ge f(b) + q_b(a)(x - b)$이고, $x$가 작아지면 오른쪽이 얼마든지 커집니다.
:::

:::check[구간 위의 볼록함수가 끝점이 아닌 $c$에서 극소가 아니면 받침 직선의 기울기 $m$이 $0$일 수 있는가?]
없습니다. $m = 0$이면 (3)의 부등식이 모든 $x \in I$에서 $f(c) \le f(x)$라는 것이므로, $c$에서 최솟값을 갖고 따라서 극소입니다.
:::

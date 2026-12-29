---
title: 존재 정리의 가정을 뺀 예
title_en: What Happens without the Hypotheses of the Existence Theorem
aliases: [초선형이 아닌 라그랑지언, 최소가 없는 라그랑지언의 예, 강압성이 없는 범함수, functionals without coercivity, failure of superlinearity, nonconvex Lagrangian without a minimizer]
kind: proposition
field: calculus-of-variations
msc: ["49J05", "49J45"]
level: undergrad
summary: 최소화 함수의 존재 정리에서 초선형, 볼록, 높이에 무관한 고름, 정의역의 가정을 하나씩 뺀 라그랑지언 넷을 들고, 끝값이나 구간의 길이에 따라 최소가 있는 경우와 없는 경우를 가른다.
requires: [absolute-value, power-of-a-real-number, square-root-exists, order-properties-of-reals, intermediate-value-theorem, continuous-function, continuously-differentiable, derivative-rules, convexity-by-derivatives, definition-of-pi, piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, first-variation, convex-lagrangian-sufficiency, functionals-without-a-minimum, erdmann-corner-conditions, dirichlet-wirtinger-inequality, least-action-for-newtonian-motion, minimal-surface-of-revolution, higher-derivative, discrete-minimizers, existence-of-minimizers]
proof: full
sources:
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "§1 의 회전면의 넓이 (p.1), §2 의 Example 6 (p.8)"
    checked: original
    note: "(2)의 라그랑지언은 출처의 Example 6 이다. 최소가 없다는 증명은 최소가 없는 범함수 항목의 (3)에 있고, 이 항목은 존재 정리의 어느 조건이 성립하고 어느 조건이 성립하지 않는지를 확인한다. (1), (3), (4)의 계산은 이 항목에서 했다. 예시 '회전면의 넓이'의 범함수는 출처의 p.1 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언과 그 정의역 $\Omega$, 허용함수, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 전역 최소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. 매끄러움, 볼록, 초선형, 성장 조건은 [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건이고, 고르게 초선형은 [[discrete-minimizers|이산화한 변분 문제]]의 것이다. 네 번호의 라그랑지언은 모두 매끄러움 조건과 성장 조건을 만족한다. (4)에서는 네 조건의 부등식을 $\Omega$의 점에서만 묻는다.

1. (초선형이 아닌 경우) $\Omega = \{(x, u, q) \in \mathbb{R}^3 : x < 2\}$에서
   $$
   L(x, u, q) = \sqrt{(2 - x)(1 + q^2)}
   $$
   이고 $a = 0$, $b = 1$, $A = 0$이라 하자. $L$은 볼록 조건을 만족하지만 고르게 초선형이 아니다. $|B| < 2$이면 이 변분 문제에 전역 최소가 있고, $|B| \ge 2$이면 전역 최소가 없다.
2. (볼록이 아닌 경우) $\Omega = \mathbb{R}^3$에서 $L(x, u, q) = (q^2 - 1)^2 + u^2$이고 $a = 0$, $b = 1$, $A = B = 0$이라 하자. $L$은 고르게 초선형이지만 볼록 조건을 만족하지 않고, 이 변분 문제에 전역 최소가 없다.
3. (높이에 고르지 않은 경우) $k > 0$이고 $\Omega = \mathbb{R}^3$에서 $L(x, u, q) = \tfrac{1}{2}q^2 - \tfrac{1}{2}k^2u^2$이라 하자. $a < b$이고 $A = B = 0$이라 하자. $L$은 볼록 조건을 만족하고, 모든 실수 $R > 0$과 $m \ge 0$에 대하여 $|u| \le R$인 모든 점에서 $L \ge m|q| + \beta$인 실수 $\beta$가 있다. 그러나 $R$에 무관한 $\beta$는 없으므로 $L$은 고르게 초선형이 아니다. $b - a \le \pi/k$이면 전역 최소가 있고, $b - a > \pi/k$이면 $\mathfrak{J}_L$이 허용함수의 집합에서 아래로 유계가 아니다.
4. (정의역이 모든 높이를 품지 않는 경우) $\Omega = \{(x, u, q) \in \mathbb{R}^3 : u > 0\}$에서 $L(x, u, q) = \tfrac{1}{2}q^2 + u$이고 $a = -1$, $b = 1$, $A = B > 0$이라 하자. $\Omega$의 점에서 볼록, 초선형, 성장 조건의 부등식이 모두 성립한다. $A > \tfrac{1}{2}$이면 이 변분 문제에 전역 최소가 있고, $A \le \tfrac{1}{2}$이면 전역 최소가 없다.
:::

:::english
The four conditions are those of the existence theorem for minimizers. All four Lagrangians below satisfy the smoothness and growth conditions. In (4) the inequalities of the conditions are required only at points of $\Omega$.

1. (Not superlinear) On $\Omega = \{(x, u, q) \in \mathbb{R}^3 : x < 2\}$ let $L(x, u, q) = \sqrt{(2 - x)(1 + q^2)}$, with $a = 0$, $b = 1$, $A = 0$. Then $L$ satisfies the convexity condition but is not uniformly superlinear. If $|B| < 2$ the variational problem has a global minimum, and if $|B| \ge 2$ it has none.
2. (Not convex) On $\Omega = \mathbb{R}^3$ let $L(x, u, q) = (q^2 - 1)^2 + u^2$, with $a = 0$, $b = 1$, $A = B = 0$. Then $L$ is uniformly superlinear but does not satisfy the convexity condition, and the problem has no global minimum.
3. (Not uniform in the height) Let $k > 0$ and, on $\Omega = \mathbb{R}^3$, let $L(x, u, q) = \tfrac{1}{2}q^2 - \tfrac{1}{2}k^2u^2$, with $a < b$ and $A = B = 0$. Then $L$ satisfies the convexity condition, and for all real $R > 0$ and $m \ge 0$ there is a real $\beta$ with $L \ge m|q| + \beta$ at all points with $|u| \le R$. No $\beta$ is independent of $R$, however, so $L$ is not uniformly superlinear. If $b - a \le \pi/k$ there is a global minimum, and if $b - a > \pi/k$ then $\mathfrak{J}_L$ is not bounded below on the set of admissible functions.
4. (A domain that does not contain all heights) On $\Omega = \{(x, u, q) \in \mathbb{R}^3 : u > 0\}$ let $L(x, u, q) = \tfrac{1}{2}q^2 + u$, with $a = -1$, $b = 1$, $A = B > 0$. The inequalities of the convexity, superlinearity and growth conditions all hold at the points of $\Omega$. If $A > \tfrac{1}{2}$ the problem has a global minimum, and if $A \le \tfrac{1}{2}$ it has none.
:::

## 직관

존재 정리의 가정은 최소가 달아나는 길을 하나씩 막습니다. 이 항목은 막힌 길을 하나씩 열어 봅니다.

(1)의 비용은 길이에 $\sqrt{2 - x}$를 곱한 것입니다. 오른쪽으로 갈수록 길이의 값이 쌉니다. 그래서 올라가는 일은 되도록 $x = 1$ 가까이로 미루는 것이 이득입니다. 길이의 값은 기울기에 비례하는 만큼만 커지므로 아주 가파르게 올라가는 데 따로 드는 벌금이 없습니다. 올라갈 높이가 $2$보다 작으면 미루는 이득과 곧게 가는 이득이 균형을 이루지만, $2$ 이상이면 끝에서 곧추서려 합니다. 곧추선 부분은 함수의 그래프가 아니므로 최소가 없습니다.

(2)에서는 기울기 $1$과 $-1$을 잘게 섞는 것이 이득이고, (3)에서는 구간이 길면 높이 올라갈수록 이득이 커집니다. (4)에서는 끝의 높이가 낮으면 최소로 가는 길이 정의역의 가장자리에 부딪힙니다.

성장 조건만 어기는 라그랑지언에서 무슨 일이 생기는지는 이 강의에서 다루지 않습니다.

## 증명

:::idea
전역 최소가 있다면 극값곡선이어야 한다. (1)과 (4)에서는 극값곡선을 모두 적어, 끝값이나 정의역의 조건을 맞출 수 없음을 보인다. 최소가 있는 쪽은 극값곡선에서의 접선 부등식으로 확인한다.
:::

:::hint
(1)에서는 $L_y = 0$이므로 극값곡선을 따라 $L_p$가 일정하다. 그 상수 $c$의 크기는 $x = 1$에서 가장 강하게 제한된다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. 다음을 두 번 쓴다.

(가) $\Omega$의 점 $(x, u, q)$에서 $L_{pp} > 0$이고 $\Omega$가 $\{(x, u, q) : (x, u) \in G\}$ 꼴($G$는 $\mathbb{R}^2$의 열린집합)이면, 전역 최소는 두 번 연속미분가능한 극값곡선이다([[erdmann-corner-conditions|바이어슈트라스–에르트만 꺾인 점 조건]]의 (3)의 (ii)).

(나) $y_0$이 극값곡선인 허용함수이고, 모든 허용함수 $y$에 대하여 유한 개의 점을 뺀 $x$에서 $(x, y_0(x), y_0'(x))$에서 $(x, y(x), y'(x))$로의 접평면 부등식이 성립하면 $y_0$은 전역 최소이다. [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 (1)에 의해 $\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \ge \delta\mathfrak{J}_L(y_0; y - y_0)$이고, $y - y_0 \in \mathsf{PC}^1_0[a, b]$이므로 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (2)에 의해 오른쪽은 $0$이다.

**(1).** $x < 2$에서 $L$은 두 번 연속미분가능하고
$$
\begin{gathered}
L_p = \frac{\sqrt{2 - x}\;q}{\sqrt{1 + q^2}}, \quad L_y = 0, \\
L_{pp} = \frac{\sqrt{2 - x}}{(1 + q^2)\sqrt{1 + q^2}} > 0
\end{gathered}
$$
이다. 성장 조건은 $C = 0$으로 성립한다. $0 \le x \le 1$이면 $L \le \sqrt{2}\,(1 + |q|)$이므로 $L - 2|q|$는 아래로 유계가 아니고, 따라서 $m = 2$에 대한 $\beta$가 없다.

$y$가 전역 최소라 하자. (가)에 의해 $y$는 극값곡선이고, $L_y = 0$이므로 실수 $c$가 있어 $[0, 1]$에서
$$
\frac{\sqrt{2 - x}\;y'(x)}{\sqrt{1 + y'(x)^2}} = c
$$
이다. $x = 1$에서 $|c| = |y'(1)|/\sqrt{1 + y'(1)^2} < 1$이다. 제곱해서 정리하면 $y'(x)^2(2 - x - c^2) = c^2$이고, $2 - x - c^2 > 0$이며 $y'(x)$의 부호는 $c$의 부호와 같으므로
$$
y'(x) = \frac{c}{\sqrt{2 - c^2 - x}}
$$
이다. $-2c\sqrt{2 - c^2 - x}$의 도함수가 이 식이므로 조각 (6)에 의해
$$
\begin{aligned}
B &= 2c\bigl(\sqrt{2 - c^2} - \sqrt{1 - c^2}\bigr) \\
&= \frac{2c}{\sqrt{2 - c^2} + \sqrt{1 - c^2}}
\end{aligned}
$$
이다. $|c| < 1 < \sqrt{2 - c^2}$이고 $\sqrt{1 - c^2} > 0$이므로 $|B| < 2$이다. 따라서 $|B| \ge 2$이면 전역 최소가 없다.

$|B| < 2$라 하자. 위 식의 오른쪽은 $c \in [0, 1]$의 연속함수이고 $c = 0$에서 $0$, $c = 1$에서 $2$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 값이 $|B|$인 $c \in [0, 1]$이 있고, $|B| < 2$이므로 $c < 1$이다. $B < 0$이면 $c$를 $-c$로 바꾼다. 이 $c$에 대하여
$$
\begin{aligned}
y_0(x) = 2c\bigl(&\sqrt{2 - c^2} \\
&- \sqrt{2 - c^2 - x}\bigr)
\end{aligned}
$$
라 하면 $y_0$은 연속미분가능하고 $y_0(0) = 0$, $y_0(1) = B$이다. $1 + (y_0')^2 = (2 - x)/(2 - c^2 - x)$이므로 $L_p(x, y_0, y_0') = c$이고, $L_y = 0$이므로 $y_0$은 극값곡선이다. $L$은 $u$에 따르지 않고 $q$에 대해 볼록이므로([[convexity-by-derivatives|도함수로 보는 볼록]]의 (4), (1)) 접평면 부등식이 늘 성립한다. (나)에 의해 $y_0$은 전역 최소이다.

**(2).** $(q^2 - \tfrac{3}{2})^2 \ge 0$에서 $(q^2 - 1)^2 \ge q^2 - \tfrac{5}{4}$이고 $q^2 \ge m|q| - \tfrac{1}{4}m^2$이므로 $L \ge m|q| - \tfrac{1}{4}m^2 - \tfrac{5}{4}$이다. 곧 $L$은 고르게 초선형이다. $L_y = 2u$이므로 $C = 2R$로 성장 조건이 성립한다. $L_{pp} = 12q^2 - 4$는 $q = 0$에서 음수이다. 전역 최소가 없다는 것은 [[functionals-without-a-minimum|최소가 없는 범함수]]의 (3)이다.

**(3).** $L_{pp} = 1$이고, $|u| \le R$이면 $|L_y| = k^2|u| \le k^2R$이므로 성장 조건이 성립한다. $|u| \le R$이면
$$
L \ge m|q| - \tfrac{1}{2}m^2 - \tfrac{1}{2}k^2R^2
$$
이다. $q = 0$에서 $L = -\tfrac{1}{2}k^2u^2$은 아래로 유계가 아니므로 모든 $u$에 통하는 $\beta$는 $m$이 무엇이든 없다. $\mathfrak{J}_L$은 $W(y) = \tfrac{1}{2}k^2y^2$의 작용이다. $b - a \le \pi/k$이면 [[least-action-for-newtonian-motion|뉴턴 방정식의 해와 작용의 최소]]의 (2)를 해 $y_0 = 0$에 써서 상수함수 $0$이 전역 최소임을 얻는다. $b - a > \pi/k$이면 같은 항목의 (4)의 (i)이다.

**(4).** $L_{pp} = 1$이고 $L_y = 1$이므로 $C = 1$로 성장 조건이 성립한다. $u > 0$이므로 $L \ge \tfrac{1}{2}q^2 \ge m|q| - \tfrac{1}{2}m^2$이다. 연속미분가능한 허용함수 $y$가 극값곡선인 것은 오일러–라그랑주 방정식의 (5)에 의해 정확히 $y'' = 1$일 때이고, $y(-1) = y(1) = A$이므로 정확히 $y(x) = A + \tfrac{1}{2}(x^2 - 1)$일 때이다.

$A \le \tfrac{1}{2}$이면 이 함수의 $0$에서의 값 $A - \tfrac{1}{2}$이 양수가 아니므로 $\Omega$ 안에 있는 극값곡선이 없다. (가)를 $G = \{(x, u) : u > 0\}$으로 쓰면 전역 최소가 없다.

$A > \tfrac{1}{2}$이면 $y_0(x) = A + \tfrac{1}{2}(x^2 - 1) \ge A - \tfrac{1}{2} > 0$이므로 $y_0$은 허용함수이고 극값곡선이다. $\Omega$의 점 $(x, u_0, q_0)$, $(x, u, q)$에서
$$
\begin{aligned}
&L(x, u, q) - L(x, u_0, q_0) \\
&\quad - (u - u_0) - q_0(q - q_0) \\
&= \tfrac{1}{2}(q - q_0)^2 \ge 0
\end{aligned}
$$
이므로 접평면 부등식이 성립하고, (나)에 의해 $y_0$은 전역 최소이다.
:::

## 예시와 반례

:::example[(1)에서 높이 $\tfrac{2}{3}$에 이르는 최소]
$c^2 = \tfrac{7}{16}$이면 $\sqrt{2 - c^2} = \tfrac{5}{4}$, $\sqrt{1 - c^2} = \tfrac{3}{4}$이고 $B = 2c \cdot \tfrac{1}{2} = c = \tfrac{\sqrt{7}}{4} \approx 0.661$입니다. 기울기는 $x = 0$에서 $c/\tfrac{5}{4} \approx 0.529$, $x = 1$에서 $c/\tfrac{3}{4} \approx 0.882$입니다. 뒤로 갈수록 가파릅니다.
:::

:::counterexample[(1)에서 높이가 꼭 $2$일 때]
$c = 1$을 넣은 식은 $y(x) = 2 - 2\sqrt{1 - x}$이고 $y(0) = 0$, $y(1) = 2$입니다. 연속함수이지만 $x = 1$에 다가갈 때 기울기가 끝없이 커지므로 $\mathsf{PC}^1[0, 1]$에 들지 않습니다. 최소가 될 뻔한 함수가 허용함수의 집합 바로 바깥에 있습니다.
:::

:::example[회전면의 넓이]
$L(x, u, q) = u\sqrt{1 + q^2}$에서는 정의역이 $u > 0$이고 초선형도 아닙니다. (1)과 (4)의 두 길이 함께 열려 있는 셈입니다. [[minimal-surface-of-revolution|최소 회전면]]에서 두 고리가 멀면 최소가 없었던 것이 그 예입니다.
:::

## 확인 질문

:::check[$x^2q^2$의 적분을 $[-1, 1]$에서 $y(-1) = -1$, $y(1) = 1$로 최소로 하는 문제는 존재 정리의 어느 조건을 어기는가?]
$x = 0$에서 $L_{pp} = 2x^2 = 0$이므로 볼록 조건을 어깁니다. $x = 0$에서는 $L = 0$이 $q$와 함께 커지지 않으므로 초선형 조건도 어깁니다. 구간의 한 점에서만 어겨도 최소가 없을 수 있습니다.
:::

:::check[(4)에서 $A = \tfrac{1}{2}$이면 정의역을 $\mathbb{R}^3$으로 넓힐 때 최소는 무엇인가?]
$y(x) = \tfrac{1}{2}x^2$입니다. $0$에서 높이가 $0$이 되므로 $u > 0$인 정의역에서는 허용함수가 아니었습니다. 정의역을 넓히면 존재 정리의 다른 조건도 보아야 합니다. $\tfrac{1}{2}q^2 + u$는 $u$가 아래로 끝없이 내려갈 수 있어 고르게 초선형이 아니지만, 볼록하므로 극값곡선이 전역 최소입니다.
:::

---
title: 끝점과 제약이 있는 변분 문제의 예
title_en: Examples with Free Endpoints, Corners and Constraints
aliases: [끝점과 제약의 예, 점에서 직선까지의 가장 짧은 그래프, 꺾인 최소의 예, examples of variable endpoints corners and constraints]
kind: proposition
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 횡단 조건, 꺾인 점 조건, 승수 정리, 자유 끝점의 조건이 찾아 주는 함수를 네 문제에서 끝까지 셈하고, 각각 실제로 최소임을 확인한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, convex-lagrangian-sufficiency, euler-lagrange-examples, natural-boundary-condition, transversality-condition, erdmann-corner-conditions, lagrange-multiplier-rule, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 4 (pp.6–7)"
    checked: original
    note: "(2)의 라그랑지언으로 양 끝값이 0인 문제를 다룬 자리이다. 이 항목은 끝값이 임의인 경우에 최소를 모두 구한다."
  - ref: chua-variational-principles
    loc: "Constrained variation of functionals (원고 854–862행)"
    checked: original
    note: "승수로 제약이 있는 문제를 푸는 방법의 자리이다. (3)의 문제와 (1), (4)는 이 항목에서 고른 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점과 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, $\mathfrak{J}_L$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\psi$ 위에서 끝나는 허용쌍은 [[transversality-condition|횡단 조건]]의 것이고, 자유 끝점 문제는 [[natural-boundary-condition|자유 끝점의 조건]]의 것이다. 모든 예에서 $\Omega = \mathbb{R}^3$이고 $a < b$이다.

1. (점에서 직선까지) $m$, $k$가 양의 실수이고 $\psi(x) = k - mx$, $L(x, y, p) = \sqrt{1 + p^2}$이라 하자. 왼쪽 끝점이 $(0, 0)$이고 $\psi$ 위에서 끝나는 허용쌍 $(\beta, y)$ 가운데 $\mathfrak{J}_L(y)$를 가장 작게 하는 것은 정확히 하나이고, 그것은 $\beta = \dfrac{km}{1 + m^2}$, $y(x) = \dfrac{x}{m}$이다. 최솟값은 $\dfrac{k}{\sqrt{1 + m^2}}$이고, 이 선분은 직선 $\psi$와 직교한다.
2. (기울기가 $\pm 1$이면 값이 $0$인 문제) $L(x, y, p) = (p^2 - 1)^2$이라 하고 $L$, $a$, $b$, $A$, $B$의 변분 문제를 생각하자.
   - (i) $|B - A| < b - a$이면 최솟값은 $0$이다. 전역 최소는 정확히 모든 한쪽 값이 $1$이나 $-1$인 허용함수이고, 모두 꺾인 점을 갖는다. 그 가운데 꺾인 점이 하나인 것은 정확히 둘이고, 꺾인 점은 각각 $\dfrac{a + b + (B - A)}{2}$와 $\dfrac{a + b - (B - A)}{2}$이다. 전역 최소는 무한히 많다.
   - (ii) $|B - A| \ge b - a$이면 두 끝점을 잇는 선분이 엄격한 전역 최소이다.
3. (적분값이 정해진 문제) $k$가 실수이고 $L(x, y, p) = p^2$이라 하자. $\int_0^1 y = k$인 $y \in \mathsf{PC}^1_0[0, 1]$ 가운데 $\int_0^1 (y')^2$을 가장 작게 하는 것은 $y_k(x) = 6kx(1 - x)$ 하나뿐이고, 최솟값은 $V(k) = 12k^2$이다. $M(x, y, p) = y$에 대한 라그랑주 승수는 $\lambda = -24k$이고 $V'(k) = -\lambda$이다.
4. (한쪽 끝이 자유로운 문제) $L(x, y, p) = \tfrac{1}{2}p^2 + \tfrac{1}{2}y^2$, $[a, b] = [0, 1]$, $A = 1$, 끝점 비용 $g = 0$인 자유 끝점 문제의 엄격한 전역 최소는
   $$
   y_0(x) = \frac{\cosh(1 - x)}{\cosh 1}
   $$
   이고 최솟값은 $\dfrac{\sinh 1}{2\cosh 1}$이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.
:::

:::english
All examples have $\Omega=\mathbb{R}^3$. (1) For $m,k>0$, $\psi(x)=k-mx$ and $L=\sqrt{1+p^2}$, exactly one admissible pair starting at $(0,0)$ and ending on $\psi$ has the least length: $\beta=\frac{km}{1+m^2}$, $y=\frac xm$, of length $\frac{k}{\sqrt{1+m^2}}$; it meets the line at a right angle. (2) Let $L=(p^2-1)^2$. If $|B-A|<b-a$, the minimum is $0$, attained exactly by the admissible functions all of whose one-sided slopes are $\pm1$; all have corners, exactly two have a single corner, at $\frac{a+b\pm(B-A)}{2}$, and there are infinitely many. If $|B-A|\ge b-a$, the segment is the strict global minimum. (3) Among $y\in\mathsf{PC}^1_0[0,1]$ with $\int_0^1y=k$, the unique minimizer of $\int_0^1(y')^2$ is $6kx(1-x)$, with value $V(k)=12k^2$; the multiplier for $M=y$ is $\lambda=-24k=-V'(k)$. (4) For $L=\frac12p^2+\frac12y^2$ on $[0,1]$ with $y(0)=1$ and free right end, the strict global minimum is $\frac{\cosh(1-x)}{\cosh1}$, with value $\frac{\sinh1}{2\cosh1}$.
:::

## 직관

이 단원의 조건들은 최소의 후보를 찾아 줍니다. 후보가 정말 최소인지는 따로 확인해야 합니다. 네 문제는 그 확인을 서로 다른 방법으로 합니다.

(1)에서는 두 점을 잇는 그래프 가운데 선분이 가장 짧다는 것을 이미 알므로, 끝점의 자리 하나만 고르면 됩니다. (2)에서는 라그랑지언이 음수가 아니므로 값이 $0$인 함수가 곧 최소입니다. 기울기를 $1$과 $-1$로만 쓰면 되고, 두 끝점 사이의 평균 기울기가 $1$과 $-1$ 사이이면 둘을 섞어 맞출 수 있습니다. 섞는 비율은 정해져도 순서는 정해지지 않으므로 최소가 무한히 많습니다. (3)과 (4)에서는 볼록성이 확인을 대신합니다.

(3)의 마지막 등식은 승수의 뜻을 보여 줍니다. 제약의 값 $k$를 조금 올리면 최솟값은 $-\lambda$의 비율로 오릅니다. 승수는 제약을 한 단위 바꾸는 데 드는 값입니다.

## 증명

:::idea
각 문제에서 조건으로 후보를 찾은 뒤, 제곱의 합, 음수가 아님, 볼록성 가운데 하나로 최소임을 확인한다.
:::

:::hint
(2)의 (ii)에서는 $L(q) - L(m) - (q - m)L_p(m)$을 인수분해하라. $m$은 선분의 기울기이다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고 "볼록 (n)"은 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 번호이다.

**(1).** $(\beta, y)$가 그런 허용쌍이면 $\beta > 0$이고 $y(\beta) = k - m\beta$이다. [[euler-lagrange-examples|오일러–라그랑주 방정식의 예]]의 (1)에 의해 $\mathfrak{J}_L(y) \ge \sqrt{\beta^2 + (k - m\beta)^2}$이고 등호는 정확히 $y$가 선분일 때이다. 또
$$
\begin{aligned}
&(1 + m^2)\bigl(\beta^2 + (k - m\beta)^2\bigr) \\
&\quad = k^2 + \bigl((1 + m^2)\beta - km\bigr)^2
\end{aligned}
$$
이므로 근호 안은 $\dfrac{k^2}{1 + m^2}$ 이상이고, 등호는 정확히 $\beta = \dfrac{km}{1 + m^2}$일 때이다. 이 $\beta$는 양수이고 $k - m\beta = \dfrac{k}{1 + m^2} = \dfrac{\beta}{m}$이므로 선분은 $y(x) = \dfrac{x}{m}$이다. $1 + (-m) \cdot \dfrac{1}{m} = 0$이므로 직교한다.

**(2).** $L \ge 0$이므로 모든 허용함수에서 $\mathfrak{J}_L(y) \ge 0$이고, 조각 (4)에 의해 $\mathfrak{J}_L(y) = 0$인 것은 정확히 모든 한쪽 값에서 $y'(c\pm)^2 = 1$일 때이다.

(i). 꺾인 점이 없고 $\mathfrak{J}_L(y) = 0$이면 $y'$은 연속이고 값이 $1$이나 $-1$이므로 상수이고 $|B - A| = b - a$가 되어 가정에 어긋난다. 꺾인 점이 $c$ 하나이면 $[a, c]$와 $[c, b]$에서 기울기는 각각 상수이고 서로 다르다. $1$ 다음에 $-1$이면 $(c - a) - (b - c) = B - A$이므로 $c = \dfrac{a + b + (B - A)}{2}$이고, $-1$ 다음에 $1$이면 $c = \dfrac{a + b - (B - A)}{2}$이다. $|B - A| < b - a$이므로 두 값은 모두 $a$와 $b$ 사이에 있고, 거꾸로 이 $c$로 만든 두 함수는 허용함수이다. 따라서 최솟값은 $0$이다.

무한히 많음을 보인다. 첫째 함수의 꺾인 점을 $c$라 하고 $0 < h < \min\{c - a, b - c\}$라 하자. 기울기가 $[a, c - h]$에서 $1$, 길이가 $h$인 다음 구간에서 $-1$, 길이가 $h$인 그 다음 구간에서 $1$, $[c + h, b]$에서 $-1$인 함수는 기울기가 $1$인 구간의 길이의 합이 첫째 함수와 같으므로 끝값이 같다. $h$마다 다른 전역 최소이다.

(ii). $m = \dfrac{B - A}{b - a}$로 두면 $m^2 \ge 1$이다. 전개하면
$$
\begin{aligned}
&L(q) - L(m) - (q - m)L_p(m) \\
&\ = (q - m)^2\bigl((q + m)^2 \\
&\qquad\quad + 2m^2 - 2\bigr) \ge 0
\end{aligned}
$$
이다. $y$가 허용함수이고 $y_0$이 선분이면 $\int_a^b (y' - m) = 0$이므로, $q = y'(x)$를 넣어 적분하면 $\mathfrak{J}_L(y) \ge \mathfrak{J}_L(y_0)$이다. 등호이면 조각 (4)에 의해 유한 개의 점을 뺀 $x$에서 $y'(x) = m$이거나, $m^2 = 1$이고 $y'(x) = -m$이다. $m = 1$이면 $1 - y'$은, $m = -1$이면 $y' + 1$은 유한 개의 점을 빼고 $0$ 이상이고 적분이 $0$이므로 다시 조각 (4)에 의해 $0$이다. 어느 경우나 유한 개의 점을 빼고 $y'(x) = m$이고 조각 (6)에 의해 $y = y_0$이다.

**(3).** $\lambda = -24k$이면 $L + \lambda M = p^2 - 24k\,y$이고, 볼록 (4)의 (i)에 의해 볼록하며 볼록 (3)의 가정을 만족한다. $y_k$의 끝값은 $0$이고 $2y_k'' = -24k = \lambda$이므로 $y_k$는 $L + \lambda M$의 적분 꼴을 만족한다. $\int_0^1 y_k = 6k \cdot \tfrac{1}{6} = k$이다. 볼록 (3)과 [[lagrange-multiplier-rule|승수 정리]]의 (3)에 의해 $y_k$는 엄격한 전역 최소이다. 값은
$$
36k^2\int_0^1 (1 - 2x)^2\,dx = 12k^2
$$
이고 $V'(k) = 24k = -\lambda$이다. $M_p = 0$, $M_y = 1$이므로 $M$의 적분 꼴을 만족하는 함수는 없고, 승수 정리의 (1)에 의해 승수는 이것 하나이다.

**(4).** 볼록 (4)의 (i)에 의해 $L$은 볼록하고 볼록 (3)의 가정을 만족한다. 쌍곡코사인과 쌍곡사인의 (4)에 의해 $y_0'(x) = -\dfrac{\sinh(1 - x)}{\cosh 1}$이고 $y_0'' = y_0$이므로 $y_0$은 적분 꼴을 만족한다. $y_0(0) = 1$이고 $L_p(1, y_0(1), y_0'(1)) = y_0'(1) = 0$이다. [[natural-boundary-condition|자유 끝점의 조건]]의 (3)에 의해 $y_0$은 엄격한 전역 최소이다. $(y_0 y_0')' = (y_0')^2 + y_0^2$이므로 값은
$$
\begin{aligned}
&\tfrac{1}{2}\bigl(y_0(1)y_0'(1) - y_0(0)y_0'(0)\bigr) \\
&\quad = \frac{\sinh 1}{2\cosh 1}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[직선까지의 거리와 견주기]
(1)에서 $m = 1$, $k = 2$이면 $\beta = 1$이고 최소인 선분은 $(0, 0)$과 $(1, 1)$을 잇습니다. 길이 $\sqrt{2}$는 원점에서 직선 $x + y = 2$까지의 거리입니다.
:::

:::example[꺾인 점 조건으로 확인하기]
(2)의 (i)에서 모든 최소는 꺾인 점의 양쪽에서 $L_p = 4p(p^2 - 1) = 0$이고 $L - pL_p = 0$입니다. 전역 최소는 강한 극소이므로 [[erdmann-corner-conditions|바이어슈트라스–에르트만 꺾인 점 조건]]의 두 등식이 성립해야 하고, 실제로 성립합니다.
:::

:::counterexample[오른쪽 끝을 $1$로 고정했을 때]
(4)의 문제에서 오른쪽 끝을 $y(1) = 1$로 고정하면 최소는 $\dfrac{\cosh(x - \frac{1}{2})}{\cosh\frac{1}{2}}$이고 그 값은 $\dfrac{\sinh\frac{1}{2}}{\cosh\frac{1}{2}}$로 약 $0.462$입니다. 자유로울 때의 값은 약 $0.381$입니다. 끝값이 $1$인 함수도 자유 끝점 문제에서 견주는 함수이므로 자유로울 때의 최솟값이 더 클 수는 없습니다.
:::

:::counterexample[(1)에서 직선이 수평이면 최소가 없다]
(1)에서 $m = 0$이면 $\psi$는 값이 $k$인 상수함수입니다. 길이는 $\sqrt{\beta^2 + k^2}$ 이상이고 $\beta$를 $0$으로 보내면 $k$에 가까워지지만, $\beta > 0$이므로 $k$가 되지는 않습니다. 가장 짧은 길은 세로로 선 선분이고 그래프가 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $A = B$이면 꺾인 점이 하나인 두 최소는 어떤 모양인가?]
꺾인 점이 모두 $\tfrac{a + b}{2}$입니다. 하나는 가운데가 솟은 모양이고 다른 하나는 그것을 위아래로 뒤집은 모양입니다.
:::

:::check[(3)에서 $k = 0$이면 최소는 무엇이고 승수는 무엇인가?]
$y_0 = 0$이고 $\lambda = 0$입니다. 제약이 없는 문제의 최소가 이미 $\int_0^1 y = 0$을 만족하므로 제약이 아무 일도 하지 않습니다.
:::

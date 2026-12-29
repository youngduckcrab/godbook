---
title: 최소로 푸는 경계값 문제
title_en: Boundary Value Problems Solved by Minimization
aliases: [변분법으로 푸는 경계값 문제, 이계 방정식의 경계값 문제, boundary value problem by minimization, variational method for boundary value problems, two-point boundary value problem]
kind: theorem
field: calculus-of-variations
msc: ["34B15", "49J05"]
level: undergrad
summary: 이계 방정식 y″ = W_y(x, y)의 양 끝값을 정한 문제는 W가 아래로 유계이면 언제나 해를 갖는다. W의 높이에 대한 이계 편도함수가 −k² 이상이고 구간의 길이가 π/k보다 짧으면 해는 많아야 하나이다. 두 조건을 뺀 예도 계산한다.
requires: [absolute-value, power-of-a-real-number, continuous-function, differentiable-implies-continuous, derivative, mean-value-theorem, heine-borel-in-rn, open-set-in-metric-space, second-partial-derivatives, partial-derivative, definition-of-pi, cosine-and-sine, derivatives-of-cosine-and-sine, piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, dirichlet-wirtinger-inequality, second-variation, discrete-minimizers, existence-of-minimizers]
proof: full
sources:
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 의 두 끝이 고정된 최소 문제와 토넬리 이론의 요약 (p.2), §2.2 (p.8)"
    checked: original
    note: "두 끝이 고정된 문제의 최소화 곡선이 오일러–라그랑주 방정식을 푼다는 출처의 결론을 이계 방정식의 경계값 문제로 읽은 것이다. 이 항목의 라그랑지언은 기울기의 제곱의 절반에 퍼텐셜을 더한 것이다. 유일성과 (4)의 계산은 끝값이 0인 함수의 비르팅거 부등식과 부분적분으로 이 항목에서 했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$a < b$이고, $G$는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이며 $a \le x \le b$인 모든 $(x, u) \in \mathbb{R}^2$이 $G$에 든다고 하자. $W : G \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하고, $W_y = \partial_2 W$, $W_{yy} = \partial_2\partial_2 W$로 쓴다. 실수 $A$, $B$에 대하여, 두 번 미분가능한 함수 $y : [a, b] \to \mathbb{R}$가 $[a, b]$의 모든 $x$에서
$$
\begin{gathered}
y''(x) = W_y(x, y(x)), \\
y(a) = A, \quad y(b) = B
\end{gathered}
$$
를 만족할 때 $y$를 $W$, $A$, $B$의 **경계값 문제의 해**라 한다. $W$가 $[a, b]$에서 **아래로 유계**라는 것은, 실수 $\beta$가 있어 $a \le x \le b$인 모든 $(x, u)$에서 $W(x, u) \ge \beta$라는 뜻이다.

$\Omega = \{(x, u, q) \in \mathbb{R}^3 : (x, u) \in G\}$에서
$$
L(x, u, q) = \tfrac{1}{2}q^2 + W(x, u)
$$
라 하자. 라그랑지언과 허용함수, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 전역 최소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이며, $\pi$는 [[definition-of-pi|원주율]]이다. 다음이 성립한다.

1. (해는 극값곡선) $y(a) = A$, $y(b) = B$인 연속미분가능한 함수 $y : [a, b] \to \mathbb{R}$가 경계값 문제의 해인 것은 정확히 $y$가 $L$의 [[euler-lagrange-equation|극값곡선]]일 때이다. 해는 모두 연속미분가능하다.
2. (존재) $W$가 $[a, b]$에서 아래로 유계이면, 모든 실수 $A$, $B$에 대하여 경계값 문제의 해가 있다. 더 자세히, $L$, $a$, $b$, $A$, $B$의 변분 문제에 전역 최소가 있고 그것은 모두 해이다.
3. (유일성) $k \ge 0$이고 $k(b - a) < \pi$이며, $a \le x \le b$인 모든 $(x, u)$에서 $W_{yy}(x, u) \ge -k^2$이라 하자. 그러면 모든 $A$, $B$에 대하여 경계값 문제의 해는 많아야 하나이다. $W$가 아래로 유계이기도 하면 해는 정확히 하나이고, 그것은 변분 문제의 엄격한 전역 최소이다.
4. (조건을 뺀 경우) $k > 0$, $b - a = \pi/k$이고 $G = \mathbb{R}^2$, $W(x, u) = -\tfrac{1}{2}k^2u^2$이라 하자. 이때 방정식은 $y'' = -k^2y$이다. $A + B \ne 0$이면 경계값 문제의 해가 없고, $A + B = 0$이면 해가 무한히 많다. 따라서 (2)에서 "아래로 유계"를 빼거나 (3)에서 "$k(b - a) < \pi$"를 "$k(b - a) \le \pi$"로 바꾸면 결론이 성립하지 않을 수 있다.
:::

:::english
Let $a < b$, let $G \subseteq \mathbb{R}^2$ be open and contain every $(x, u)$ with $a \le x \le b$, and let $W : G \to \mathbb{R}$ be twice continuously differentiable. Write $W_y = \partial_2 W$ and $W_{yy} = \partial_2\partial_2 W$. For real $A$, $B$, a twice differentiable $y : [a, b] \to \mathbb{R}$ with $y''(x) = W_y(x, y(x))$ for all $x \in [a, b]$, $y(a) = A$ and $y(b) = B$ is called a **solution of the boundary value problem** of $W$, $A$, $B$. We say that $W$ is **bounded below** on $[a, b]$ when some real $\beta$ satisfies $W(x, u) \ge \beta$ for all $(x, u)$ with $a \le x \le b$.

On $\Omega = \{(x, u, q) \in \mathbb{R}^3 : (x, u) \in G\}$ let $L(x, u, q) = \tfrac{1}{2}q^2 + W(x, u)$. The following hold.

1. (Solutions are extremals) A continuously differentiable $y : [a, b] \to \mathbb{R}$ with $y(a) = A$, $y(b) = B$ is a solution of the boundary value problem exactly when it is an extremal of $L$. Every solution is continuously differentiable.
2. (Existence) If $W$ is bounded below on $[a, b]$, then the boundary value problem has a solution for all real $A$, $B$. More precisely, the variational problem of $L$, $a$, $b$, $A$, $B$ has a global minimum, and every global minimum is a solution.
3. (Uniqueness) Let $k \ge 0$, $k(b - a) < \pi$, and $W_{yy}(x, u) \ge -k^2$ for all $(x, u)$ with $a \le x \le b$. Then for all $A$, $B$ the boundary value problem has at most one solution. If moreover $W$ is bounded below, there is exactly one solution, and it is the strict global minimum of the variational problem.
4. (Without the conditions) Let $k > 0$, $b - a = \pi/k$, $G = \mathbb{R}^2$ and $W(x, u) = -\tfrac{1}{2}k^2u^2$, so that the equation is $y'' = -k^2y$. If $A + B \ne 0$ the boundary value problem has no solution, and if $A + B = 0$ it has infinitely many. Hence the conclusions may fail if "bounded below" is dropped in (2), or if "$k(b - a) < \pi$" is replaced by "$k(b - a) \le \pi$" in (3).
:::

## 직관

한 점에서 높이와 기울기를 정하는 초깃값 문제는 상미분방정식 강의에서 풀었습니다. 여기서는 양 끝의 높이를 정합니다. 처음 기울기를 바꾸어 가며 쏘아 보아 끝의 높이를 맞출 수도 있겠지만, 비선형 방정식에서는 쏜 해가 구간의 끝까지 가지 못할 수도 있습니다.

변분법은 다른 길을 줍니다. 방정식 $y'' = W_y(x, y)$는 $\tfrac{1}{2}(y')^2 + W(x, y)$의 적분을 극소로 하는 함수가 만족하는 방정식입니다. 그러니 이 적분의 최소가 있으면 그것이 해입니다. 방정식을 푸는 일이 $W$가 아래로 유계인지 보는 일로 바뀝니다.

부호를 조심해야 합니다. 뉴턴 방정식 $y'' = -V'(y)$의 퍼텐셜이 $V$이면 여기의 $W$는 $-V$입니다. 그래서 위로 유계인 퍼텐셜이 좋은 쪽입니다.

## 증명

:::idea
존재는 앞 항목의 네 조건을 확인하는 것으로 끝난다. 유일성은 두 해의 차 $\eta$에 대하여 $\int (\eta')^2 \le k^2\int\eta^2$을 얻어 비르팅거 부등식과 견준다.
:::

:::hint
$\tfrac{1}{2}q^2 \ge m|q| - \tfrac{1}{2}m^2$이다.
:::

:::hint
$\eta = y_1 - y_2$이면 $\int (\eta')^2 = -\int \eta\eta''$이다. $\eta''$에 방정식을 넣어라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** $L_p(x, u, q) = q$이고 $L_y(x, u, q) = W_y(x, u)$이다. 오일러–라그랑주 방정식의 (5)에 의해 연속미분가능한 $y$가 극값곡선인 것은 정확히 $y'$이 미분가능하고 $y'' = W_y(x, y)$일 때이다. 해는 두 번 미분가능하므로 $y'$이 연속이다([[differentiable-implies-continuous|미분가능하면 연속이다]]).

**(2).** [[existence-of-minimizers|최소화 함수의 존재]]의 네 조건을 확인한다. $L$은 두 번 연속미분가능하고 $L_{pp} = 1 > 0$이다. $W \ge \beta$이면 $a \le x \le b$일 때
$$
\begin{aligned}
L(x, u, q) &\ge \tfrac{1}{2}q^2 + \beta \\
&\ge m|q| - \tfrac{1}{2}m^2 + \beta
\end{aligned}
$$
이므로 [[discrete-minimizers|고르게 초선형]]이다. $R > 0$이면 $[a, b] \times [-R, R]$은 콤팩트이므로 $|W_y|$는 여기서 최댓값 $C$를 갖고([[heine-borel-in-rn|하이네–보렐 정리]]의 (3), (4)), $|u| \le R$이면 $|L_y| \le C \le C(1 + |L|)$이다. 따라서 최소화 함수의 존재의 (1)에 의해 전역 최소가 있고, 그 (2)에 의해 전역 최소는 극값곡선이다. (1)에 의해 이것은 해이다.

**(3).** $y_1$, $y_2$가 같은 $A$, $B$에 대한 해이고 $\eta = y_1 - y_2$라 하자. $\eta(a) = \eta(b) = 0$이고 $\eta$와 $\eta'$은 연속미분가능하다. $\eta''(x) = W_y(x, y_1(x)) - W_y(x, y_2(x))$이고, 두 수 $y_1(x)$, $y_2(x)$ 사이에서 둘째 변수에 [[mean-value-theorem|평균값 정리]]를 쓰면([[partial-derivative|편도함수와 방향 미분계수]]의 (2)) 어떤 $\xi$에 대하여
$$
\begin{aligned}
\eta(x)\,\eta''(x) &= W_{yy}(x, \xi)\,\eta(x)^2 \\
&\ge -k^2\eta(x)^2
\end{aligned}
$$
이다. $\eta(x) = 0$이면 양쪽이 모두 $0$이다. 조각 (10)에 의해
$$
\begin{aligned}
\int_a^b (\eta')^2 &= -\int_a^b \eta\,\eta'' \\
&\le k^2\int_a^b \eta^2
\end{aligned}
$$
이므로 $\int_a^b \bigl((\eta')^2 - k^2\eta^2\bigr) \le 0$이다. $k(b - a) < \pi$이므로 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (3)에 의해 이 적분은 $0$ 이상이고, $0$인 것은 $\eta = 0$일 때뿐이다. 따라서 $y_1 = y_2$이다.

$W$가 아래로 유계이면 (2)에 의해 전역 최소 $y$가 있고 그것은 해이다. 해는 하나뿐이므로 $y$가 그 해이다. $\mathfrak{J}_L(g) = \mathfrak{J}_L(y)$인 허용함수 $g$는 전역 최소이므로 (2)에 의해 해이고 $g = y$이다. 따라서 $y$는 엄격한 전역 최소이다.

**(4).** $\sigma(x) = \sin(k(x - a))$, $\gamma(x) = \cos(k(x - a))$라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 둘 다 $y'' = -k^2y$를 만족한다. $k(b - a) = \pi$이므로 $\sigma(a) = \sigma(b) = 0$, $\sigma'(a) = k$, $\sigma'(b) = -k$, $\gamma(a) = 1$, $\gamma(b) = -1$이다. $y$가 해이면 $(y'\sigma - y\sigma')' = y''\sigma - y\sigma'' = 0$이므로 $y'\sigma - y\sigma'$은 $a$와 $b$에서 같은 값을 갖는다. $a$에서의 값은 $-kA$이고 $b$에서의 값은 $kB$이므로 $A + B = 0$이다. 거꾸로 $A + B = 0$이면 모든 실수 $C$에서 $A\gamma + C\sigma$가 해이다.

$k(b - a) \le \pi$이고 $W_{yy} = -k^2$이지만 $A = B = 0$일 때 해가 여럿이고, $W$는 아래로 유계가 아니며 $A + B \ne 0$일 때 해가 없다. 이것이 마지막 문장이다.
:::

## 예시와 반례

:::example[세제곱이 든 방정식]
$y'' = y^3 - \cos x$를 봅시다. $W(x, u) = \tfrac{1}{4}u^4 - u\cos x$입니다. $\tfrac{1}{4}u^4 + \tfrac{3}{4} \ge |u|$이므로 $W \ge -\tfrac{3}{4}$이고 $W_{yy} = 3u^2 \ge 0$입니다. (3)을 $k = 0$으로 쓰면, 구간이 얼마나 길든 끝값 $A$, $B$가 무엇이든 해가 정확히 하나 있습니다. 초등함수로 해를 적을 수 있는지와 상관없이 알 수 있는 사실입니다.
:::

:::example[정해진 시간에 옮겨 가는 진자]
진자의 방정식 $y'' = -\sin y$에서는 $W(x, u) = \cos u \ge -1$입니다. (2)에 의해 어떤 각 $A$에서 출발하든 정해진 시간 뒤에 각 $B$에 이르는 운동이 있습니다. 시간이 짧으면 세게 밀면 됩니다. $W_{yy} = -\cos u \ge -1$이므로 시간이 $\pi$보다 짧으면 그런 운동은 하나뿐입니다. 이때 $B$와 $B + 2\pi$는 다른 끝값으로 셉니다.
:::

:::counterexample[시간이 긴 진자]
같은 진자에서 $[a, b] = [0, 4]$, $A = B = 0$이라 합시다. 가만히 있는 상수함수 $0$은 해입니다. $0$에서 [[second-variation|둘째 변분]]은 $\int_0^4 \bigl((\eta')^2 - \eta^2\bigr)$이고 $4 > \pi$이므로 비르팅거 부등식의 (4)에 의해 음수가 됩니다. 둘째 변분의 (4)에 의해 $0$은 약한 극소가 아닙니다. 그런데 (2)에 의해 전역 최소 $y$가 있으므로 $y \ne 0$이고, $-y$도 해입니다. 해가 적어도 셋입니다.
:::

## 확인 질문

:::check[$y'' = e^y$, $y(0) = A$, $y(1) = B$는 해를 갖는가? 몇 개인가?]
$W(x, u) = e^u > 0$이고 $W_{yy} = e^u > 0$이므로 (3)을 $k = 0$으로 쓸 수 있습니다. 모든 $A$, $B$에서 해가 정확히 하나입니다.
:::

:::check[$y'' = -y^3$에는 (2)를 쓸 수 있는가?]
$W(x, u) = -\tfrac{1}{4}u^4$은 아래로 유계가 아니므로 쓸 수 없습니다. 해가 없다는 뜻은 아닙니다. $A = B = 0$이면 상수함수 $0$이 해입니다.
:::

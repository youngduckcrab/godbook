---
title: 적분 제약이 있는 변분 문제의 승수 정리
title_en: The Lagrange Multiplier Rule for Isoperimetric Constraints
aliases: [라그랑주 승수 정리, 승수 정리, 적분 제약, 등주 제약, 등주 문제, Lagrange multiplier rule, isoperimetric constraint, isoperimetric problem]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 적분 하나의 값을 정해 둔 채 다른 적분을 가장 작게 하는 문제를 다룬다. 극소에서 승수가 하나 정해져 두 라그랑지언의 결합이 방정식을 만족함을 음함수 정리로 증명하고, 승수가 없을 수 있는 비정상 경우와 승수로 최소를 확인하는 충분조건을 적는다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, convex-lagrangian-sufficiency, euler-lagrange-examples, implicit-function-theorem, continuous-partials-imply-differentiable, jacobian-matrix, chain-rule-along-a-curve, continuously-differentiable-map, interior-extremum]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.3, Definition 2.13 (p.6), Proposition 2.14 (pp.7–8), Theorem 2.15 (p.8)"
    checked: original
    note: "제약이 여러 개인 문제를 바나흐 공간 위의 범함수로 다룬 자리이다. 출처는 역함수 정리로 일차 변분들의 행렬식이 0임을 보이고(Proposition 2.14), 거기서 제약들의 행렬식이 늘 0이거나 승수가 있다는 두 경우를 얻는다(Theorem 2.15). 이 항목의 (1), (2)는 제약이 하나인 경우이고, 역함수 정리 대신 음함수 정리를 쓰며, 결론을 꺾인 함수의 적분 꼴로 적는다. 승수의 부호는 출처와 반대이다."
  - ref: chua-variational-principles
    loc: "Constrained variation of functionals (원고 854–862행), Isoperimetric problem (원고 863–924행)"
    checked: original
    note: "승수를 붙인 범함수의 정류점을 찾는 방법과 등주 문제의 셈이 있는 자리이다. 출처는 F − λ(P − c)로 적으므로 승수의 부호가 이 항목과 반대이다. 출처는 정류점을 찾는 데까지 다루고, (3)은 그 점이 최소가 되는 충분조건이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Lagrange 절의 승수에 관한 문단과 예 (pp.14–15)"
    checked: original
    note: "라그랑주가 승수를 처음 쓴 것과, 제약을 풀지 않고 승수로 최소를 찾는 방법을 부피를 정한 상자의 예로 보인 자리이다. 함수가 아니라 수 세 개를 찾는 유한 차원의 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$와 $\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언, 정의역 $\Omega$, $\mathfrak{J}_L$, 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이다. 전역 최소, 약한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, $\delta\mathfrak{J}_L$은 [[first-variation|일차 변분]]의 것이며, 적분 꼴은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $A$, $B$, $k$는 실수이며 $L$과 $M$은 같은 $\Omega$ 위의 라그랑지언이다.

**적분 제약.** $L$, $a$, $b$, $A$, $B$의 변분 문제의 허용함수 가운데 $\mathfrak{J}_M(y) = k$인 것 전체의 집합을 $\mathscr{Y}_k$라 하자. $\mathscr{Y}_k$에서 $\mathfrak{J}_L$을 가장 작게 하는 함수를 찾는 문제를 **적분 제약이 있는 변분 문제**라 한다.

**정상과 비정상.** $y_0 \in \mathscr{Y}_k$가 $M$의 오일러–라그랑주 방정식의 적분 꼴을 만족하지 않으면 $y_0$이 이 제약에 대해 **정상**(normal)이라 하고, 만족하면 **비정상**(abnormal)이라 한다.

다음이 성립한다.

1. (승수 정리) $y_0$이 $\mathscr{Y}_k$에서 $\mathfrak{J}_L$의 약한 극소이고 정상이면, $y_0$이 라그랑지언 $L + \lambda M$의 적분 꼴을 만족하는 실수 $\lambda$가 정확히 하나 있다. 이 $\lambda$를 **라그랑주 승수**(Lagrange multiplier)라 한다.
2. (정상을 가정하지 않는 꼴) $y_0$이 $\mathscr{Y}_k$에서 $\mathfrak{J}_L$의 약한 극소이면, 둘 다 $0$은 아닌 실수 $\mu_0$, $\lambda$가 있어 $y_0$은 $\mu_0 L + \lambda M$의 적분 꼴을 만족한다. 정상이면 $\mu_0 = 1$로 둘 수 있고, 비정상이면 $\mu_0 = 0$, $\lambda = 1$로 둘 수 있다.
3. (충분조건) $\lambda$가 실수이고 $y_0 \in \mathscr{Y}_k$라 하자. $y_0$이 $L + \lambda M$, $a$, $b$, $A$, $B$의 변분 문제의 (엄격한) 전역 최소이면, $y_0$은 $\mathscr{Y}_k$에서 $\mathfrak{J}_L$의 (엄격한) 전역 최소이다. 여기에 더해 $\lambda \ge 0$이면, $\mathfrak{J}_M(y) \le k$인 허용함수 $y$ 전체의 집합에서도 그렇다. $L + \lambda M$이 $[a, b]$에서 $(y, p)$에 대해 [[convex-lagrangian-sufficiency|볼록]]하고 $y_0$이 $L + \lambda M$의 적분 꼴을 만족하면 이 가정이 성립한다.
4. (비정상이면 승수가 없을 수 있다) $\Omega = \mathbb{R}^3$, $L(x, y, p) = y$, $M(x, y, p) = \sqrt{1 + p^2}$, $a = 0$, $b = 1$, $A = B = 0$, $k = 1$이면 $\mathscr{Y}_1 = \{0\}$이다. 상수함수 $0$은 $\mathscr{Y}_1$에서 $\mathfrak{J}_L$의 전역 최소이고 비정상이며, $0$이 $L + \lambda M$의 적분 꼴을 만족하는 실수 $\lambda$는 없다.
:::

:::english
Let $L,M$ be Lagrangians on the same $\Omega$ and let $\mathscr{Y}_k$ be the set of admissible functions $y$ of the variational problem of $L$ on $[a,b]$ with end values $A,B$ satisfying $\mathfrak{J}_M(y)=k$. Call $y_0\in\mathscr{Y}_k$ **normal** if it does not satisfy the integral form of the Euler–Lagrange equation of $M$, and **abnormal** otherwise. (1) If $y_0$ is a weak minimum of $\mathfrak{J}_L$ in $\mathscr{Y}_k$ and is normal, there is exactly one real $\lambda$, the **Lagrange multiplier**, such that $y_0$ satisfies the integral form for $L+\lambda M$. (2) Without normality there are $\mu_0,\lambda$, not both zero, such that $y_0$ satisfies the integral form for $\mu_0L+\lambda M$. (3) If $y_0\in\mathscr{Y}_k$ is a (strict) global minimum of the variational problem of $L+\lambda M$ with the same end points, it is a (strict) global minimum of $\mathfrak{J}_L$ in $\mathscr{Y}_k$, and if $\lambda\ge0$ also among all admissible $y$ with $\mathfrak{J}_M(y)\le k$. The hypothesis holds if $L+\lambda M$ is convex in $(y,p)$ on $[a,b]$ and $y_0$ satisfies its integral form. (4) For $L=y$, $M=\sqrt{1+p^2}$ on $[0,1]$ with $A=B=0$, $k=1$, the only element of $\mathscr{Y}_1$ is $0$; it is an abnormal global minimum for which no $\lambda$ as in (1) exists.
:::

## 직관

길이가 정해진 줄로 가장 넓은 땅을 둘러싸는 문제에서는 줄의 모양을 아무렇게나 바꾸어 견줄 수 없습니다. 바꾼 모양도 길이가 같아야 합니다. 그래서 한 방향 $\eta$로만 움직이는 방법이 막힙니다. $y_0 + s\eta$의 길이는 대개 $k$에서 벗어나기 때문입니다.

방향을 하나 더 쓰면 됩니다. $\eta$로 $s$만큼 움직여 제약이 어긋나면, 다른 방향 $\theta$로 $t$만큼 움직여 되돌립니다. $\theta$가 제약의 값을 실제로 바꾸는 방향이면 이렇게 할 수 있고, 되돌리는 데 드는 $t$는 음함수 정리가 정해 줍니다. $\theta$로 되돌리는 동안 $\mathfrak{J}_L$이 변하는 비율과 $\mathfrak{J}_M$이 변하는 비율의 비가 승수입니다. 승수는 $\eta$와 무관하므로 모든 $\eta$에 대해 방정식 하나가 나옵니다.

되돌리는 방향이 하나도 없는 경우가 비정상입니다. $y_0$에서 제약의 값이 이미 극값이라 어느 쪽으로 움직여도 첫째 변화가 $0$일 때 생깁니다. (4)에서는 길이가 두 끝점 사이의 거리와 같도록 정해 두어 선분 말고는 견줄 함수가 없습니다. 그때 최소라는 조건은 $L$에 대해 아무것도 말해 주지 못합니다.

## 증명

:::idea
$\Phi_M(s, t) = \mathfrak{J}_M(y_0 + s\eta + t\theta)$에 음함수 정리를 써서 $\Phi_M(s, t(s)) = k$인 곡선을 얻고, 그 위에서 $\mathfrak{J}_L$을 미분한다.
:::

:::hint
$\delta\mathfrak{J}_M(y_0; \theta) \ne 0$인 $\theta$가 있다는 것이 정상이라는 가정이다.
:::

:::hint
$t'(0)$을 셈해 $\delta\mathfrak{J}_L(y_0; \eta) + t'(0)\,\delta\mathfrak{J}_L(y_0; \theta) = 0$에 넣고, $\eta$에 무관한 수를 찾아라.
:::

:::proof
"일차 (n)"은 [[first-variation|일차 변분]]의 번호이고 "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이다. $\alpha$, $\beta$가 실수이면 $\alpha L + \beta M$은 $\Omega$ 위의 라그랑지언이고, 일차 변분의 정의와 적분의 선형성에 의해 모든 $\eta$에서
$$
\begin{aligned}
&\delta\mathfrak{J}_{\alpha L + \beta M}(y_0; \eta) \\
&\ = \alpha\,\delta\mathfrak{J}_L(y_0; \eta) + \beta\,\delta\mathfrak{J}_M(y_0; \eta)
\end{aligned}
$$
이다.

**(1).** $y_0$은 정상이므로 E–L (2)에 의해 $\delta\mathfrak{J}_M(y_0; \theta) \ne 0$인 $\theta \in \mathsf{PC}^1_0[a, b]$가 있다. 하나를 고정하고
$$
\lambda = -\frac{\delta\mathfrak{J}_L(y_0; \theta)}{\delta\mathfrak{J}_M(y_0; \theta)}
$$
로 둔다. $\eta \in \mathsf{PC}^1_0[a, b]$라 하자. 일차 (4)를 $L$과 $M$에 쓰면 실수 $s_0 > 0$이 있어, $U = \{(s, t) : |s| < s_0,\ |t| < s_0\}$의 모든 $(s, t)$에서 $y_0 + s\eta + t\theta$는 $\Omega$ 안에 있고
$$
\begin{aligned}
\Phi_L(s, t) &= \mathfrak{J}_L(y_0 + s\eta + t\theta), \\
\Phi_M(s, t) &= \mathfrak{J}_M(y_0 + s\eta + t\theta)
\end{aligned}
$$
로 정한 두 함수는 $U$에서 연속미분가능하다. 끝값이 바뀌지 않으므로 이 함수들은 모두 허용함수이다.

$f = \Phi_M - k$로 두면 $f(0, 0) = 0$이고 $\partial_2 f(0, 0) = \delta\mathfrak{J}_M(y_0; \theta) \ne 0$이다. [[implicit-function-theorem|음함수 정리]]의 (1), (4)를 $n = m = 1$로 쓰면($\mathbb{R}^1$은 $\mathbb{R}$로 본다), $0$을 품는 열린구간 $J$와 연속미분가능한 $\tau : J \to \mathbb{R}$가 있어 $\tau(0) = 0$이고, 모든 $s \in J$에서 $(s, \tau(s)) \in U$, $\Phi_M(s, \tau(s)) = k$이며
$$
\tau'(0) = -\frac{\delta\mathfrak{J}_M(y_0; \eta)}{\delta\mathfrak{J}_M(y_0; \theta)}
$$
이다. 그러므로 $y_s = y_0 + s\eta + \tau(s)\theta$는 $\mathscr{Y}_k$에 든다. $\eta$, $\eta'$, $\theta$, $\theta'$은 유계이고 $\tau$는 $0$에서 연속이므로, $|s|$가 작으면 $y_s$와 $y_0$의 차와 기울기의 차는 약한 극소의 $\delta$보다 작고 $\Phi_L(0, 0) \le \Phi_L(s, \tau(s))$이다. $\Phi_L$은 $(0, 0)$에서 미분가능하고 그 벡터의 성분은 편도함수이므로([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]], [[jacobian-matrix|야코비 행렬]]의 (4)), [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 [[interior-extremum|극값을 갖는 점에서 미분계수는 0]]이라는 정리((3))에 의해
$$
\begin{aligned}
0 &= \delta\mathfrak{J}_L(y_0; \eta) + \tau'(0)\,\delta\mathfrak{J}_L(y_0; \theta) \\
&= \delta\mathfrak{J}_L(y_0; \eta) + \lambda\,\delta\mathfrak{J}_M(y_0; \eta)
\end{aligned}
$$
이다. $\lambda$는 $\eta$를 고르기 전에 정했으므로 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta\mathfrak{J}_{L + \lambda M}(y_0; \eta) = 0$이고, E–L (2)에 의해 $y_0$은 $L + \lambda M$의 적분 꼴을 만족한다.

$\lambda$와 $\lambda'$이 모두 그렇다고 하자. E–L (2)에 의해 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $(\lambda - \lambda')\,\delta\mathfrak{J}_M(y_0; \eta) = 0$이다. $\eta = \theta$를 넣으면 $\lambda = \lambda'$이다.

**(2).** 정상이면 (1)의 $\lambda$와 $\mu_0 = 1$이고, 비정상이면 정의에 의해 $\mu_0 = 0$, $\lambda = 1$이다.

**(3).** $y$가 허용함수이면 $\mathfrak{J}_L(y_0) + \lambda\,\mathfrak{J}_M(y_0) \le \mathfrak{J}_L(y) + \lambda\,\mathfrak{J}_M(y)$이다. $\mathfrak{J}_M(y) = k$이면 양쪽에서 $\lambda k$를 뺀다. $\lambda \ge 0$이고 $\mathfrak{J}_M(y) \le k$이면 오른쪽은 $\mathfrak{J}_L(y) + \lambda k$ 이하이므로 역시 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$이다. 엄격한 최소이면 $y \ne y_0$일 때 첫 부등식이 $<$이므로 결론도 $<$이다. 마지막 문장은 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 (2)이다.

**(4).** [[euler-lagrange-examples|오일러–라그랑주 방정식의 예]]의 (1)에 의해 끝값이 $0$인 함수 가운데 $\mathfrak{J}_M$이 가장 작은 것은 상수함수 $0$뿐이고 그 값은 $1$이다. 따라서 $\mathscr{Y}_1 = \{0\}$이고, $0$은 $\mathfrak{J}_L$의 전역 최소이다. 같은 번호에 의해 $0$은 $M$의 적분 꼴을 만족하므로 비정상이고, 모든 $\eta \in \mathsf{PC}^1_0[0, 1]$에서 $\delta\mathfrak{J}_M(0; \eta) = 0$이다. 그러면 모든 실수 $\lambda$에서
$$
\delta\mathfrak{J}_{L + \lambda M}(0; \eta) = \int_0^1 \eta
$$
이고, $\eta(x) = x(1 - x)$이면 이 값은 $\tfrac{1}{6}$이다. E–L (2)에 의해 $0$은 $L + \lambda M$의 적분 꼴을 만족하지 않는다.
:::

## 예시와 반례

:::example[적분값을 정한 문제]
$\Omega = \mathbb{R}^3$, $L = p^2$, $M = y^2$, $[0, 1]$, $A = 0$, $B = 1$이고 $k = \tfrac{1}{3}$이라 합시다. $y_0 = x$는 $\mathfrak{J}_M(y_0) = \tfrac{1}{3}$인 허용함수이고, $L = L + 0 \cdot M$의 변분 문제의 엄격한 전역 최소입니다. (3)에 의해 $\mathscr{Y}_{1/3}$에서도 엄격한 전역 최소이고 승수는 $0$입니다. 승수가 $0$이라는 것은 제약이 없어도 같은 함수가 최소라는 뜻입니다.
:::

:::example[(3)에서 부등식 제약]
$L = -y$, $M = p^2$, $[0, 1]$, $A = B = 0$, $k > 0$이라 합시다. $\lambda > 0$이면 $L + \lambda M = \lambda p^2 - y$는 볼록하고, 방정식 $2\lambda y'' = -1$의 허용인 해는 $y_0 = \dfrac{x(1 - x)}{4\lambda}$입니다. $\int_0^1 (y_0')^2 = \dfrac{1}{48\lambda^2}$이므로 $\lambda = \dfrac{1}{\sqrt{48k}}$로 두면 $y_0 \in \mathscr{Y}_k$입니다. (3)에 의해 $y_0$은 $\int_0^1 (y')^2 \le k$인 모든 허용함수 가운데 $\int_0^1 y$를 가장 크게 합니다.
:::

:::counterexample[적분 꼴을 만족해도 최소가 아닐 수 있다]
앞의 예시 '(3)에서 부등식 제약'에서 $\lambda = -\dfrac{1}{\sqrt{48k}}$로 두면 $y_1 = -y_0$도 $\mathscr{Y}_k$에 들고 $L + \lambda M$의 적분 꼴을 만족합니다. 그러나 $\int_0^1 (-y_1) = \int_0^1 y_0 > 0 > -\int_0^1 y_0$이므로 $y_1$은 최소가 아니고 오히려 $\mathfrak{J}_L$을 가장 크게 합니다. 승수 정리는 필요조건입니다. 이때 $L + \lambda M$은 볼록하지 않아 (3)을 쓸 수 없습니다.
:::

:::counterexample[제약이 없는 최소가 제약을 만족하지 않는 경우]
$L = p^2$, $M = y$, $[0, 1]$, $A = B = 0$, $k = 1$이라 합시다. 제약이 없는 최소는 상수함수 $0$이고, 이것은 $\int_0^1 y = 1$을 만족하지 않습니다. $y_0 = 6x(1 - x)$는 $\int_0^1 y_0 = 1$이고 $2y_0'' = -24$이므로 $\lambda = -24$로 $L + \lambda M$의 적분 꼴을 만족합니다. $L + \lambda M$은 볼록하므로 (3)에 의해 이 함수가 최소입니다.
:::

## 확인 질문

:::check[$M = y$인 제약에서 비정상인 함수가 있는가?]
없습니다. $M_y = 1$, $M_p = 0$이므로 적분 꼴은 $0 = c + (x - a)$가 되어 어떤 함수도 만족하지 않습니다. 따라서 $\int_a^b y = k$라는 제약에서는 모든 약한 극소에 승수가 하나씩 있습니다.
:::

:::check[(1)의 증명에서 $\theta$를 다르게 고르면 $\lambda$가 달라지는가?]
달라지지 않습니다. 어느 $\theta$로 만든 $\lambda$든 $L + \lambda M$의 적분 꼴을 만족하게 하고, 그런 수는 하나뿐임을 증명의 마지막에서 보였습니다.
:::

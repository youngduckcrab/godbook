---
title: 원판의 넓이
title_en: Area of a Disc
aliases: [원의 넓이, 원판의 부피, 원은 부피가 0 이다, 열린 원판의 넓이, area of a disk, πr²]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "중심이 p 이고 반지름이 r 인 닫힌 원판 C(p, r) 와 열린 원판 B(p, r) 는 조르당 가측이고 부피(넓이)가 πr² 이며, 원은 부피가 0 인 집합이다. 원판의 그린 정리를 ∂₁Q − ∂₂P = 1 인 P, Q 에 써서 넓이를 원 곡선을 따른 적분으로 바꾸어 구한다."
requires: [set, subset, function, set-operations, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, real-function-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuous-map, riemann-integral, partial-derivative, continuously-differentiable-map, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, simple-regions-in-the-plane, cosine-and-sine, trigonometric-values-and-pi-estimates, jordan-measurable-set-examples, circle-curve, green-theorem-on-a-disc]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.4, Exercise 10.6.5 (p.133); 10.6절 Green's theorem, Proposition 10.6.3 (p.129), Example 10.6.6 (p.132)"
    checked: original
    note: "출처 Exercise 10.6.4 는 원판 B(p, r) 의 경계를 양의 방향으로 두고 a) −y dx, b) x dy, c) (−y/2) dx + (x/2) dy 의 적분을 계산하게 한다. 이 항목의 (1)의 증명은 c) 와 같은 꼴(중심을 p 로 옮긴 −(y − p₂)/2 dx + (x − p₁)/2 dy)의 원 곡선을 따른 적분을 계산하고, 원판의 그린 정리로 그 값 πr² 이 원판의 부피임을 얻는다. 확인 질문 '(1)의 증명에서 $P(x, y) = -(y - p_2)/2$, $Q(x, y) = (x - p_1)/2$ 대신 $P = 0$, $Q(x, y) = x - p_1$로 하면 무엇이 달라지는가?'의 P = 0, Q = x − p₁ 은 b) 의 x dy 를 중심을 p 로 옮긴 꼴이다. 출처 Exercise 10.6.5 는 그린 정리로 세 꼭짓점이 주어진 삼각형의 넓이를 구하게 하며(앞 연습문제를 보라는 힌트와 함께), (1)의 증명과 같은 발상이다. 출처 Proposition 10.6.3 은 조각마다 매끄러운 경계를 갖는 유계 영역이 조르당 가측이라고 진술하고, 그 증명은 매끄러운 경로의 상이 null set 이라는 것을 보인다. (1), (3)의 조르당 가측은 그 결론을 원판에 쓴 것과 같고, (2)는 원에 대해 부피가 0 이라는 꼴로 진술한 것이다. 출처 Example 10.6.6 은 조화함수의 평균값 성질의 증명에서 닫힌 원판 C(p, r) 가 U 에 들어 있을 때 원판 D_r = B(p, r) 위의 적분을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Example 9.2.11과 10.6.6 직접 검색, 넓이 계산의 피적분함수 r²/2 재계산). 출처 메모 2건, 근거 인용 2건과 경계 경우의 설명 문장을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
원과 원 곡선 $c_{p,r}$는 [[circle-curve|원 곡선]]의 것이고, $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 주며, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 원주율 $\pi$는 [[cosine-and-sine|코사인과 사인]]의 것이다. 차집합 $A - B$는 [[set-operations|집합의 연산]]의 것이다.

$p = (p_1, p_2) \in \mathbb{R}^2$이고 $r$가 양수이며, "원"이 중심이 $p$이고 반지름이 $r$인 원이라 하자. 그러면 다음이 성립한다.

1. (닫힌 원판) $C(p, r)$는 조르당 가측이고 $\operatorname{vol}(C(p, r)) = \pi r^2$이다.
2. (원) 원은 부피가 $0$인 집합이다. 곧 조르당 가측이고 부피가 $0$이다.
3. (열린 원판) $B(p, r)$는 $C(p, r)$에서 원을 뺀 집합 $C(p, r) - \{x \in \mathbb{R}^2 : \lVert x - p \rVert = r\}$과 같고, 조르당 가측이며 $\operatorname{vol}(B(p, r)) = \pi r^2$이다.
:::

:::english
The circle and the circle curve $c_{p,r}$ are as in the entry on the circle curve; $\mathbb{R}^2$ carries the Euclidean metric, and $B(p, r)$, $C(p, r)$ are the open and closed balls. Sets of content zero, Jordan measurability and volume $\operatorname{vol}$ are as in their entries, and $\pi$ is as in the entry on cosine and sine.

Let $p = (p_1, p_2) \in \mathbb{R}^2$, let $r > 0$, and let "the circle" be the circle with center $p$ and radius $r$. Then:

1. (Closed disc) $C(p, r)$ is Jordan measurable and $\operatorname{vol}(C(p, r)) = \pi r^2$.
2. (Circle) The circle has content zero; that is, it is Jordan measurable with volume $0$.
3. (Open disc) $B(p, r)$ equals $C(p, r)$ minus the circle, $C(p, r) - \{x \in \mathbb{R}^2 : \lVert x - p \rVert = r\}$; it is Jordan measurable and $\operatorname{vol}(B(p, r)) = \pi r^2$.
:::

## 직관

넓이를 선적분으로 바꾸는 방법은 그린 정리에서 바로 나옵니다. $\partial_1 Q - \partial_2 P$가 어디서나 $1$이면 그린 정리의 오른쪽은 $1$을 적분한 것, 곧 넓이입니다. $P(x, y) = -(y - p_2)/2$, $Q(x, y) = (x - p_1)/2$가 그런 짝이고, 원 곡선 위에서 $x - p_1 = r\cos t$, $y - p_2 = r\sin t$이므로 왼쪽의 피적분함수는
$$
\frac{r^2}{2}\bigl((\sin t)^2 + (\cos t)^2\bigr) = \frac{r^2}{2}
$$
로 늘 같은 값입니다. 이것을 $0$에서 $2\pi$까지 적분하면 $\pi r^2$입니다. 원 곡선이 원을 한 바퀴 도는 데 걸리는 "시간" $2\pi$와, 중심에서 본 부채꼴이 시간마다 쓸고 가는 넓이 $r^2/2$의 곱이라고 볼 수 있습니다.

원은 네 호로 나뉘고, 각 호는 연속미분가능한 함수의 그래프여서 넓이가 없습니다. 그래서 원을 빼거나 더해도 넓이는 그대로이고, 열린 원판과 닫힌 원판의 넓이가 같습니다.

## 증명

:::idea
[[green-theorem-on-a-disc|원판의 그린 정리]]의 (2)를 $\partial_1 Q - \partial_2 P = 1$인 $P$, $Q$에 써서 오른쪽을 부피로, 왼쪽을 [[circle-curve|원 곡선]]의 (2)의 (iii)으로 $t$에 대한 적분으로 바꿉니다.
:::

:::hint
원이 부피가 $0$이라는 것은, 각 호의 상이 위 함수와 아래 함수가 같은 단순 영역이어서 부피가 $\int 0 = 0$이라는 것에서 나옵니다.
:::

:::proof
**1의 증명.** $x$에서의 값이 $-(x_2 - p_2)/2$, $(x_1 - p_1)/2$인 함수 $P, Q : \mathbb{R}^2 \to \mathbb{R}$를 잡는다. [[open-set-in-metric-space]]의 (1)에 의해 $\mathbb{R}^2$는 $\mathbb{R}^2$의 열린집합이고 $C(p, r) \subseteq \mathbb{R}^2$이다. [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i), (ii)와 (5)에 의해 $\mathbb{R}^2$의 모든 점에서 $\partial_1 P = 0$, $\partial_2 P = -1/2$, $\partial_1 Q = 1/2$, $\partial_2 Q = 0$이다. 이 네 함수는 상수함수이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $P$와 $Q$는 연속미분가능하다. 모든 점에서 $\partial_1 Q - \partial_2 P = 1/2 - (-1/2) = 1$이다.

[[green-theorem-on-a-disc|원판의 그린 정리]]의 (1)의 (iii)에 의해 $C(p, r)$는 조르당 가측이고, 같은 항목의 (2)에 의해
$$
\int_{c_{p,r}} P\,dx + Q\,dy = \int_{C(p, r)} 1
$$
이다. 오른쪽은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $1 \cdot \operatorname{vol}(C(p, r)) = \operatorname{vol}(C(p, r))$이다.

왼쪽: $c_{p,r} = \tilde{c}_{p,r}|_{[0, 2\pi]}$이므로 [[circle-curve|원 곡선]]의 (2)의 (iii)을 $U = \mathbb{R}^2$, $a = 0$, $b = 2\pi$에 쓰면 왼쪽은 $t$에서의 값이
$$
\begin{aligned}
&-r\,P(\tilde{c}_{p,r}(t))\sin t \\
&\quad + r\,Q(\tilde{c}_{p,r}(t))\cos t
\end{aligned}
$$
인 함수의 $0$에서 $2\pi$까지의 적분이다. $\tilde{c}_{p,r}(t) = (p_1 + r\cos t,\ p_2 + r\sin t)$이므로 $P(\tilde{c}_{p,r}(t)) = -(r\sin t)/2$, $Q(\tilde{c}_{p,r}(t)) = (r\cos t)/2$이고, 그 값은
$$
\begin{aligned}
&\frac{r^2}{2}(\sin t)(\sin t) + \frac{r^2}{2}(\cos t)(\cos t) \\
&\quad = \frac{r^2}{2}\bigl((\cos t)^2 + (\sin t)^2\bigr) = \frac{r^2}{2}
\end{aligned}
$$
이다([[power-of-a-real-number|실수의 거듭제곱]]의 (1), [[cosine-and-sine|코사인과 사인]]의 (4)). [[riemann-integral|리만 적분]]의 (5)에 의해 그 적분은 $(r^2/2)(2\pi - 0) = \pi r^2$이다. 따라서 $\operatorname{vol}(C(p, r)) = \pi r^2$이다.

**2의 증명.** 원 위의 점 $z$를 잡자. 원 곡선 (4)의 (vii)에 의해 $z$는 네 곡선 $\tilde{c}_{p,r}|_{[-\pi/4, \pi/4]}$, $\tilde{c}_{p,r}|_{[\pi/4, 3\pi/4]}$, $\tilde{c}_{p,r}|_{[3\pi/4, 5\pi/4]}$, $\tilde{c}_{p,r}|_{[5\pi/4, 7\pi/4]}$ 가운데 하나의 상에 있고, 같은 (4)의 (iv)에 의해 그 곡선은 $\xi_j \circ \nu_j$이므로 $z$는 $\xi_j$의 상에 있다($j \in \{1, 2, 3, 4\}$). 곧 원은 네 상 $\xi_1([p_2 - \rho, p_2 + \rho])$, $\xi_2([p_1 - \rho, p_1 + \rho])$, $\xi_3([p_2 - \rho, p_2 + \rho])$, $\xi_4([p_1 - \rho, p_1 + \rho])$의 합집합의 부분집합이다. 여기서 $\rho$, $w$, $\xi_j$, $\nu_j$는 원 곡선 (4)의 것이다.

각 상은 부피가 $0$이다. $\xi_1$의 상: 원판의 그린 정리의 (1)의 (ii)의 함수 $g_R$에 대하여
$$
\begin{aligned}
&(p_2 - \rho,\ p_2 + \rho, \\
&\qquad \{p_2 - \rho, p_2 + \rho\},\ g_R,\ g_R)
\end{aligned}
$$
는 가로 단순 영역의 자료이고(같은 (1)의 (ii)에 의해 $g_R$는 연속미분가능하며, $g_R(y) \le g_R(y)$이다), 그 영역은 $p_2 - \rho \le y \le p_2 + \rho$이고 $g_R(y) \le x \le g_R(y)$, 곧 $x = g_R(y)$인 점 $(x, y)$ 전체, 곧 $\xi_1$의 상이다($\xi_1(y) = (g_R(y), y)$). [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 이 집합은 조르당 가측이고 부피는 $\int_{p_2 - \rho}^{p_2 + \rho} (g_R - g_R)$, 곧 값이 $0$인 상수함수의 적분이므로 리만 적분의 (5)에 의해 $0$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $\xi_1$의 상은 부피가 $0$이다. $\xi_2$, $\xi_3$, $\xi_4$의 상도 원판의 그린 정리의 (1)의 (ii)의 $g_M$, $f_L$, $f_M$으로 같은 방법(세로 단순 영역은 위 함수와 아래 함수가 모두 $g_M$인 자료 등)으로 부피가 $0$이다.

[[set-of-content-zero|부피가 0 인 집합]]의 (2)의 (ii)에 의해 네 상의 합집합은 부피가 $0$이고, 같은 항목의 (1)의 (i)에 의해 원은 부피가 $0$이다. 조르당 가측 집합과 부피의 (3)에 의해 원은 조르당 가측이고 부피가 $0$이다.

**3의 증명.** $z = (x, y) \in \mathbb{R}^2$에 대하여 $X = x - p_1$, $Y = y - p_2$로 쓰자. 원판의 그린 정리의 (1)의 (i)에 의해 $z \in B(p, r)$인 것은 정확히 $X^2 + Y^2 < r^2$일 때이고, $z \in C(p, r)$이며 $z$가 원 위에 있지 않은 것은 정확히 $X^2 + Y^2 \le r^2$이고 $X^2 + Y^2 \ne r^2$일 때이다. [[order-properties-of-reals|실수의 순서]]의 삼분법에 의해 두 조건은 같으므로 $B(p, r) = C(p, r) - \{x \in \mathbb{R}^2 : \lVert x - p \rVert = r\}$이다. (1)과 (2)와 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (6)에 의해 $B(p, r)$는 조르당 가측이고 $\operatorname{vol}(B(p, r)) = \operatorname{vol}(C(p, r)) = \pi r^2$이다.
:::

## 예시와 반례

:::example[단위 원판의 넓이와 앞의 어림]
$p = 0_{\mathbb{R}^2}$, $r = 1$이면 (1)에 의해 $\operatorname{vol}(C(0_{\mathbb{R}^2}, 1)) = \pi$입니다. [[jordan-measurable-set-examples|조르당 가측 집합의 예]]의 (2)는 같은 원판의 부피를 원판 안에 든 정사각형과 원판을 품는 정사각형으로 $2$ 이상 $4$ 이하로 끼웠습니다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)의 $3 < \pi < 16/5$는 이 끼움 안에 듭니다. 또 같은 항목의 (2)에서 부피는 $\int_{-1}^{1} 2\sqrt{1 - s^2}\,ds$이므로, 이 항목에 의해 그 적분의 값은 $\pi$입니다.
:::

:::example[반지름을 두 배로 하면 넓이는 네 배]
$C(p, 2r)$의 넓이는 $\pi(2r)^2 = 4\pi r^2$이고 $C(p, r)$의 넓이의 $4$배입니다. 중심을 옮겨도 넓이는 그대로입니다: 넓이는 $p$에 따르지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $P(x, y) = -(y - p_2)/2$, $Q(x, y) = (x - p_1)/2$ 대신 $P = 0$, $Q(x, y) = x - p_1$로 하면 무엇이 달라지는가?]
$\partial_1 Q - \partial_2 P = 1 - 0 = 1$이므로 오른쪽은 그대로 $\operatorname{vol}(C(p, r))$입니다. 왼쪽의 피적분함수는 $r(r\cos t)\cos t = r^2(\cos t)^2$으로 상수가 아니어서, $\int_0^{2\pi} r^2(\cos t)^2\,dt$를 따로 계산해야 합니다. 그 값도 $\pi r^2$이어야 한다는 것이 (1)과 원판의 그린 정리에서 나옵니다. 두 함수의 평균인 $(-(y - p_2)/2, (x - p_1)/2)$를 쓰면 피적분함수가 상수 $r^2/2$가 되어 계산이 바로 끝납니다.
:::

:::check[원의 넓이는 얼마인가?]
$0$입니다((2)). "원의 넓이 $\pi r^2$"이라는 말의 원은 이 항목의 원판입니다. 이 사이트에서 원은 $\lVert x - p \rVert = r$인 점 전체이고, 원판은 $\le r$ 또는 $< r$인 점 전체입니다.
:::

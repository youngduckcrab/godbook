---
title: 극값곡선의 족이 만드는 장
title_en: Fields from a Family of Extremals
aliases: [극값곡선의 다발, 중심장, central field, embedding in a field, field from a one-parameter family]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 매개변수 하나로 움직이는 극값곡선의 족이 매개변수에 대해 순증가하면 그 그래프들이 평면의 열린집합을 한 겹으로 덮고 장이 됨을 증명한다. 한 점에서 나오는 족에서는 그 점에서 잰 범함수의 값이 장의 함수가 된다.
requires: [variational-functional, euler-lagrange-equation, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, field-of-extremals, interval, open-set-in-metric-space, oriented-integral, derivative-and-monotonicity, jacobian-matrix, determinant-and-invertibility, inverse-function-theorem, chain-rule-for-total-derivative, fundamental-theorem-of-calculus-second-form, leibniz-integral-rule]
proof: full
sources:
  - ref: botelho-central-fields
    loc: "§2 (pp.2–4), §3의 식 (9)–(13) (pp.8–10)"
    checked: original
    note: "출처는 독립변수가 여럿인 경우에 경계에서 값이 같은 정류함수의 족에서 기울기 함수를 정하고, 힐베르트 적분의 피적분함수가 닫힌 꼴임을 계산해 적분이 경로에 무관하다는 것을 얻는다. 이 항목은 닫힌 꼴의 정리를 쓰지 않고, 족을 따라 적분한 함수로 S 를 바로 정한 뒤 편도함수를 계산한다. 이것은 출처의 §3 에서 미지함수가 여럿일 때 쓰는 길과 가깝다. 출처는 족을 따라 적분한 함수를 정하고 그것을 미지함수의 값으로 미분해 L_p 를 얻는다. 독립변수가 하나이면 출처의 족은 (3)처럼 한 점에서 나오는 족이다."
  - ref: houchmandzadeh-hamilton-jacobi
    loc: "식 (6)–(8) (p.3)"
    checked: original
    note: "한 점에서 나온 작용의 두 편도함수가 L_p 와 L − pL_p 라는 계산을 견주었다. 출처는 끝점을 조금 움직이는 물리학의 논법을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이며, 장과 장의 곡선은 [[field-of-extremals|극값곡선의 장]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral|방향 있는 적분]]의 것이다. $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하다. $J$, $J_1$, $I$는 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고 $J_1 \subseteq J$이며, 함수 $Y : J \times I \to \mathbb{R}$가 다음을 만족한다고 하자.

- (가) $Y$와 $Y_x = \partial_1 Y$는 $J \times I$에서 [[continuously-differentiable-map|연속미분가능]]하다. $Y_\alpha = \partial_2 Y$, $Y_{x\alpha} = \partial_2 Y_x$로 쓴다.
- (나) $\alpha \in I$이고 $[c, d] \subseteq J$이면, $x$의 함수 $Y(x, \alpha)$를 $[c, d]$로 제한한 것은 $L$의 극값곡선이다.
- (다) 모든 $x \in J_1$과 $\alpha \in I$에서 $Y_\alpha(x, \alpha) > 0$이다.

$x_0 \in J$와 $\alpha_0 \in I$를 고정한다. $x_0$은 $J_1$에 들지 않아도 된다.
$$
\begin{aligned}
G = \{&(x, Y(x, \alpha)) : \\
&x \in J_1,\ \alpha \in I\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (한 겹으로 덮는다) $G$는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이고, $(x, y) \in G$마다 $Y(x, \alpha) = y$인 $\alpha \in I$가 정확히 하나 있다. 이것을 $\alpha(x, y)$로 쓰면 함수 $\alpha : G \to I$는 연속미분가능하다.
2. (장) $(x, y) \in G$에서 $\alpha = \alpha(x, y)$로 두고
   $$
   \begin{aligned}
   &p(x, y) = Y_x(x, \alpha), \\
   &S(x, y) = g(\alpha) \\
   &\ + \int_{x_0}^x L(t, Y(t, \alpha), Y_x(t, \alpha))\,dt
   \end{aligned}
   $$
   로 정한다. 여기서
   $$
   \begin{aligned}
   &g(\alpha) \\
   &= \int_{\alpha_0}^\alpha Y_\alpha(x_0, s) \\
   &\ \cdot L_p(x_0, Y(x_0, s), Y_x(x_0, s))\,ds
   \end{aligned}
   $$
   이다. $(p, S)$는 $G$ 위의 $L$의 장이다. $[c, d] \subseteq J_1$일 때 $[c, d]$ 위의 장의 곡선은 정확히 $\alpha \in I$에 대한 $Y(x, \alpha)$의 $[c, d]$로의 제한이다.
3. (한 점에서 나오는 족) 모든 $\alpha \in I$에서 $Y(x_0, \alpha)$가 같은 실수이면 $x_0 \notin J_1$이고 $g = 0$이다. 이때 $x \in J_1$이고 $x > x_0$이면
   $$
   \begin{aligned}
   &S(x, Y(x, \alpha)) \\
   &\quad = \mathfrak{J}_L\bigl(Y(\cdot, \alpha)|_{[x_0, x]}\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$, let $J,J_1,I$ be intervals without greatest or least elements, $J_1\subseteq J$, and let $Y:J\times I\to\mathbb{R}$ satisfy: (a) $Y$ and $Y_x=\partial_1Y$ are continuously differentiable; (b) for each $\alpha\in I$ and $[c,d]\subseteq J$, the restriction of $Y(\cdot,\alpha)$ to $[c,d]$ is an extremal of $L$; (c) $Y_\alpha=\partial_2Y>0$ on $J_1\times I$. Fix $x_0\in J$, $\alpha_0\in I$ and put $G=\{(x,Y(x,\alpha)):x\in J_1,\alpha\in I\}$. (1) $G$ is open in $\mathbb{R}^2$; for each $(x,y)\in G$ there is exactly one $\alpha=\alpha(x,y)\in I$ with $Y(x,\alpha)=y$, and $\alpha:G\to I$ is continuously differentiable. (2) With $\alpha=\alpha(x,y)$ let $p(x,y)=Y_x(x,\alpha)$ and $S(x,y)=g(\alpha)+\int_{x_0}^xL(t,Y(t,\alpha),Y_x(t,\alpha))\,dt$, where $g(\alpha)=\int_{\alpha_0}^\alpha L_p(x_0,Y(x_0,s),Y_x(x_0,s))Y_\alpha(x_0,s)\,ds$. Then $(p,S)$ is a field of extremals of $L$ on $G$, and for $[c,d]\subseteq J_1$ the curves of the field on $[c,d]$ are exactly the restrictions of the functions $Y(\cdot,\alpha)$, $\alpha\in I$. (3) If $Y(x_0,\alpha)$ is the same real number for all $\alpha\in I$, then $x_0\notin J_1$ and $g=0$, and for $x\in J_1$ with $x>x_0$ we have $S(x,Y(x,\alpha))=\mathfrak{J}_L(Y(\cdot,\alpha)|_{[x_0,x]})$.
:::

## 직관

장은 점마다 기울기 하나와 함수 $S$를 요구합니다. 극값곡선을 매개변수 $\alpha$로 늘어놓은 족이 있고 $\alpha$가 커질 때 곡선이 위로만 움직이면, 곡선들은 서로 만나지 않고 영역을 한 겹으로 덮습니다. 점 $(x, y)$를 지나는 곡선의 번호가 $\alpha(x, y)$이고, 그 곡선의 기울기가 $p(x, y)$입니다.

$S$는 곡선을 따라 $L$을 적분해 만듭니다. 어느 곡선 위에서든 $x$를 늘리면 $S$는 $L$의 비율로 늘어납니다. 곡선을 옆으로 바꿀 때의 변화는 끝점의 항으로만 나타납니다. 극값곡선에서 일차 변분이 끝점의 항 $L_p\,\eta$의 차인 것과 같은 까닭이고, 여기서 $\eta$의 자리에 $Y_\alpha$가 옵니다. $x_0$ 쪽의 끝점의 항을 지우려고 더해 둔 것이 $g(\alpha)$입니다.

모든 곡선이 한 점에서 나오면 $x_0$ 쪽의 항이 처음부터 $0$입니다. 이때 $S(x, y)$는 그 점에서 $(x, y)$까지 극값곡선을 따라간 범함수의 값입니다. 다만 출발점에서는 곡선들이 한데 모이므로 그 점은 $G$에 들지 않습니다.

## 증명

:::idea
$(x, \alpha)$를 $(x, Y(x, \alpha))$로 보내는 사상의 역으로 $p$와 $S$를 정한다. $S$를 $(x, \alpha)$의 함수로 옮겨 놓고 $\alpha$로 미분하면, 오일러–라그랑주 방정식 덕분에 적분 안의 식이 $L_pY_\alpha$의 $x$에 대한 도함수가 된다.
:::

:::hint
$x$를 고정하면 $Y(x, \alpha)$는 $\alpha$에 대해 순증가한다. 역사상의 미분가능성은 야코비 행렬식으로 확인하라.
:::

:::hint
$L_y Y_\alpha + L_p Y_{x\alpha}$는 무엇의 도함수인가?
:::

:::proof
$x \in J$이고 $\alpha \in I$일 때 $X(x, \alpha) = (x, Y(x, \alpha), Y_x(x, \alpha))$로 쓴다. (나)에 의해 $X(x, \alpha) \in \Omega$이고, (가)에 의해 $X : J \times I \to \Omega$는 연속미분가능하다. $J \times I$와 $J_1 \times I$는 $\mathbb{R}^2$의 열린집합이다.

**(1).** $\Psi(x, \alpha) = (x, Y(x, \alpha))$로 정한 $\Psi : J_1 \times I \to \mathbb{R}^2$는 연속미분가능하고 상은 $G$이다. $x \in J_1$을 고정하면 (다)와 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $Y(x, \alpha)$는 $\alpha$에 대해 순증가하므로 $\Psi$는 단사이다. 이것으로 $\alpha(x, y)$가 정해지고 $\Psi^{-1}(x, y) = (x, \alpha(x, y))$이다. [[jacobian-matrix|야코비 행렬]]
$$
\begin{pmatrix} 1 & 0 \\ Y_x & Y_\alpha \end{pmatrix}
$$
의 행렬식은 $Y_\alpha > 0$이므로 [[determinant-and-invertibility|행렬식과 가역성]]에 의해 전미분은 모든 점에서 가역이다. [[inverse-function-theorem|역함수 정리]]의 (1)에 의해 $J_1 \times I$의 점마다 그 점을 품는 열린집합 $V$가 있어 $\Psi(V)$가 열린집합이고 $\Psi|_V$의 역함수가 연속미분가능하다. $G$는 이런 $\Psi(V)$들의 합집합이므로 열린집합이다. $\Psi$가 단사이므로 $\Psi(V)$에서 $\Psi^{-1}$은 $\Psi|_V$의 역함수와 같다. 따라서 $\Psi^{-1}$과 그 둘째 성분 $\alpha$는 $G$에서 연속미분가능하다.

**(2).** $x \in J$, $\alpha \in I$에서
$$
\Sigma(x, \alpha) = g(\alpha) + \int_{x_0}^x L(X(t, \alpha))\,dt
$$
로 둔다. $(x, y) \in G$에서 $S(x, y) = \Sigma(x, \alpha(x, y))$이다.

*$\Sigma$의 편도함수.* $L(X(t, \alpha))$는 $t$의 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]의 (4)에 의해 $\partial_1\Sigma = L \circ X$이다. $\alpha$에 대한 편도함수를 구한다. [[chain-rule-for-total-derivative|연쇄법칙]]에 의해
$$
\begin{aligned}
&\partial_2(L \circ X) \\
&\quad = (L_y \circ X)\,Y_\alpha + (L_p \circ X)\,Y_{x\alpha}
\end{aligned}
$$
이고 이것은 $J \times I$에서 연속이다. $\partial_1 Y$, $\partial_2 Y$, $\partial_2\partial_1 Y$가 있고 연속이므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (1)에 의해 $\partial_1 Y_\alpha$가 있고 $\partial_1 Y_\alpha = Y_{x\alpha}$이다. (나)와 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 $\partial_1(L_p \circ X) = L_y \circ X$이다. 따라서
$$
\begin{aligned}
&\partial_2(L \circ X) \\
&\quad = \partial_1\bigl((L_p \circ X)\,Y_\alpha\bigr)
\end{aligned}
$$
이다. $x > x_0$이고 $\alpha \in I$라 하자. $\alpha$를 안쪽에 품는 닫힌구간 $[\alpha_1, \alpha_2] \subseteq I$를 잡아 $[x_0, x] \times [\alpha_1, \alpha_2]$에서 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)을 쓰면
$$
\begin{aligned}
&\partial_2\int_{x_0}^x L(X(t, \alpha))\,dt \\
&\quad = \int_{x_0}^x \partial_1\bigl((L_p \circ X)\,Y_\alpha\bigr)(t, \alpha)\,dt \\
&\quad = L_p(X(x, \alpha))\,Y_\alpha(x, \alpha) \\
&\qquad - L_p(X(x_0, \alpha))\,Y_\alpha(x_0, \alpha)
\end{aligned}
$$
이다. $x < x_0$이면 $[x, x_0]$에서 같은 계산을 하고 부호를 바꾸며, $x = x_0$이면 양쪽이 $0$이다. 기본정리의 (4)에 의해 $g'(\alpha) = L_p(X(x_0, \alpha))\,Y_\alpha(x_0, \alpha)$이므로
$$
\partial_2\Sigma = (L_p \circ X)\,Y_\alpha
$$
이다. 두 편도함수가 연속이므로 $\Sigma$는 연속미분가능하다.

*장.* (1)에 의해 $p$와 $S$는 연속미분가능한 함수의 합성이므로 연속미분가능하다. $(x, y) \in G$이고 $\alpha = \alpha(x, y)$이면 $(x, y, p(x, y)) = X(x, \alpha) \in \Omega$이다. $J_1 \times I$에서 $S(x, Y(x, \alpha)) = \Sigma(x, \alpha)$이다. $\alpha$로 미분하면 $\partial_2 S \cdot Y_\alpha = (L_p \circ X)\,Y_\alpha$이고 $Y_\alpha > 0$이므로
$$
\partial_2 S(x, y) = L_p(x, y, p(x, y))
$$
이다. $x$로 미분하면 $\partial_1 S + \partial_2 S \cdot Y_x = L \circ X$이므로
$$
\begin{aligned}
&\partial_1 S(x, y) = L(x, y, p(x, y)) \\
&\quad - p(x, y)\,L_p(x, y, p(x, y))
\end{aligned}
$$
이다. 따라서 $(p, S)$는 장이다.

*장의 곡선.* $[c, d] \subseteq J_1$이고 $\alpha \in I$이면 $Y(\cdot, \alpha)|_{[c, d]}$의 그래프는 $G$에 들고 도함수는 $Y_x(x, \alpha) = p(x, Y(x, \alpha))$이므로 장의 곡선이다. 거꾸로 $y : [c, d] \to \mathbb{R}$가 장의 곡선이면 $\alpha = \alpha(c, y(c))$로 둘 때 $Y(\cdot, \alpha)|_{[c, d]}$는 $c$에서 $y$와 값이 같은 장의 곡선이므로, [[field-of-extremals|극값곡선의 장]]의 (3)의 (iii)에 의해 $y$와 같다.

**(3).** 모든 $\alpha$에서 $Y_\alpha(x_0, \alpha) = 0$이므로 (다)에 의해 $x_0 \notin J_1$이고, $g$의 피적분함수가 $0$이므로 $g = 0$이다. $x > x_0$이면 $S(x, Y(x, \alpha)) = \Sigma(x, \alpha)$는 $[x_0, x]$에서의 $L(X(t, \alpha))$의 적분이다.
:::

## 예시와 반례

:::example[원점에서 나오는 직선]
$L = \tfrac{1}{2}p^2$이고 $Y(x, \alpha) = \alpha x$, $J = I = \mathbb{R}$, $x_0 = 0$이라 합시다. $Y_\alpha = x$이므로 $J_1 = (0, \infty)$로 잡으면 $G = \{(x, y) : x > 0\}$이고 $\alpha(x, y) = y/x$입니다. 따라서
$$
p(x, y) = \frac{y}{x}, \quad S(x, y) = \frac{y^2}{2x}
$$
입니다. $S(x, y)$는 $(0, 0)$에서 $(x, y)$까지의 선분에서 잰 $\mathfrak{J}_L$의 값입니다.
:::

:::example[꼭대기에서 나란히 출발하는 코사인]
$L = \tfrac{1}{2}(p^2 - y^2)$이고 $Y(x, \alpha) = \alpha\cos x$, $J = I = \mathbb{R}$, $x_0 = 0$이라 합시다. $Y_\alpha = \cos x$이므로 $J_1 = (-\tfrac{\pi}{2}, \tfrac{\pi}{2})$로 잡으면 $G = J_1 \times \mathbb{R}$입니다. $Y_x(0, \alpha) = 0$이므로 $L_p$가 $x_0$에서 $0$이고 $g = 0$입니다. $\alpha = y/\cos x$를 넣어 계산하면
$$
\begin{aligned}
p(x, y) &= -y\tan x, \\
S(x, y) &= -\tfrac{1}{2}y^2\tan x
\end{aligned}
$$
입니다.
:::

:::counterexample[다시 모이는 사인]
같은 $L$에서 $Y(x, \alpha) = \alpha\sin x$의 곡선들은 $x = 0$에서 한 점에 모였다가 $x = \pi$에서 다시 $(\pi, 0)$에 모입니다. $Y_\alpha = \sin x$는 $\pi$에서 $0$이므로 $\pi$를 넘어가는 $J_1$은 잡을 수 없습니다. $x = \pi$에서는 $y \ne 0$인 점을 지나는 곡선이 하나도 없고 $(\pi, 0)$은 모든 곡선이 지나갑니다.
:::

## 확인 질문

:::check[(다)에서 $Y_\alpha > 0$ 대신 $J_1 \times I$의 모든 점에서 $Y_\alpha < 0$이면 어떻게 하는가?]
$\alpha$를 $-\alpha$로 바꾸어 $\tilde{Y}(x, \alpha) = Y(x, -\alpha)$를 씁니다. 곡선들은 그대로이고 번호를 매기는 방향만 바뀝니다. 정리의 가정이 $\tilde{Y}$에서 성립합니다.
:::

:::check[$g(\alpha)$를 빼고 $S$를 정하면 무엇이 틀어지는가?]
$\partial_2\Sigma$에 $-L_p(X(x_0, \alpha))\,Y_\alpha(x_0, \alpha)$가 남아 $\partial_2 S = L_p$가 되지 않습니다. 예컨대 $L = \tfrac{1}{2}p^2$이고 $Y(x, \alpha) = x + \alpha$, $x_0 = 0$이면 $g$를 뺀 식은 $\tfrac{1}{2}x$인데 $\partial_2 S$는 $L_p = 1$이어야 합니다. $\alpha_0 = 0$으로 $g(\alpha) = \alpha$를 더하면 $\alpha = y - x$이므로 $S = y - \tfrac{1}{2}x$가 되어 맞습니다.
:::

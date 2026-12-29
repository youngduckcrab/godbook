---
title: 극값곡선의 족과 켤레점
title_en: Conjugate Points from a Family of Extremals
aliases: [극값곡선의 족으로 켤레점 찾기, 매개변수로 미분한 극값곡선, 야코비장, one-parameter family of extremals, Jacobi field from a family]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "34A30"]
level: undergrad
summary: 매개변수가 있는 극값곡선의 족을 매개변수로 미분하면 야코비 방정식의 해가 됨을 증명한다. 그래서 오일러–라그랑주 방정식의 해를 식으로 알면 야코비 방정식을 따로 풀지 않고 켤레점을 찾을 수 있다.
requires: [variational-functional, euler-lagrange-equation, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, second-variation, legendre-condition, jacobi-equation, conjugate-point, continuous-function-on-a-rectangle, leibniz-integral-rule, chain-rule-along-a-curve, continuous-partials-imply-differentiable, jacobian-matrix, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, linear-independence]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, Remark 3.8과 각주 1 (p.11), §6.2.3 (pp.16–17)"
    checked: original
    note: "출처는 상수 둘을 품은 일반해를 각 상수로 미분한 것이 야코비 방정식의 독립인 두 해라고 적고, 오일러–라그랑주 방정식을 상수로 미분하면 된다고 각주에서 설명한다. 이 항목은 방정식의 적분 꼴을 미분해 야코비 방정식을 얻으므로 족이 x 에 대해 두 번 미분가능하다고 가정하지 않는다. §6.2.3 은 이 방법으로 레인–엠덴 방정식의 해를 매개변수로 미분해 첫 영점을 구하는 예이다. (2)와 (4)의 증명은 이 항목에서 썼다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Jacobi 절 (pp.16–17)"
    checked: original
    note: "출처도 켤레점을 정하는 해를 극값곡선의 족을 매개변수로 미분한 것으로 적는다. 증명은 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$는 [[variational-functional|변분 문제와 범함수]]의 것이고, 계수 $P$, $R$, $T$는 [[second-variation|둘째 변분]]의 것이며, $a$의 켤레점과 해 $u_a$는 [[conjugate-point|켤레점]]의 것이다. 구간의 곱 위의 연속함수는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y : [a, b] \to \mathbb{R}$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고 [[legendre-condition|강한 르장드르 조건]]을 만족한다. "해"는 $y$를 따른 [[jacobi-equation|야코비 방정식]]의 $[a, b]$ 위의 해이다.

**극값곡선의 족.** $I$가 열린구간이고 $\alpha_0 \in I$라 하자. 함수 $Y : [a, b] \times I \to \mathbb{R}$가 다음을 모두 만족할 때 $Y$를 $\alpha_0$에서 $y$를 지나는 **극값곡선의 족**(family of extremals)이라 한다.

- 모든 $x \in [a, b]$에서 $Y(x, \alpha_0) = y(x)$이고, 모든 $\alpha \in I$에서 $x$의 함수 $Y(x, \alpha)$는 $L$의 극값곡선이다. 그 도함수를 $Y_x(x, \alpha)$로 쓴다.
- 모든 $x \in [a, b]$에서 $\alpha$의 함수 $Y(x, \alpha)$와 $Y_x(x, \alpha)$는 $I$에서 미분가능하다. 그 도함수를 $Y_\alpha(x, \alpha)$, $Y_{x\alpha}(x, \alpha)$로 쓴다.
- $Y$, $Y_x$, $Y_\alpha$, $Y_{x\alpha}$는 $[a, b] \times I$ 위의 연속함수이다.

다음이 성립한다.

1. (매개변수로 미분하기) $Y$가 $\alpha_0$에서 $y$를 지나는 극값곡선의 족이면, $u(x) = Y_\alpha(x, \alpha_0)$로 정한 함수 $u : [a, b] \to \mathbb{R}$는 해이고 $u'(x) = Y_{x\alpha}(x, \alpha_0)$이다.
2. (한 점에서 나오는 족) (1)에 더해 모든 $\alpha \in I$에서 $Y(a, \alpha) = y(a)$이고 $Y_{x\alpha}(a, \alpha_0) \ne 0$이라 하자. 그러면 $Y_\alpha(x, \alpha_0) = Y_{x\alpha}(a, \alpha_0)\,u_a(x)$이고, $a$의 켤레점은 정확히 $a < c \le b$이고 $Y_\alpha(c, \alpha_0) = 0$인 $c$이다.
3. (두 해로 찾기) $u$, $v$가 [[linear-independence|일차독립]]인 두 해이면, $a < c \le b$인 $c$가 $a$의 켤레점인 것은 정확히
   $$
   u(a)v(c) - v(a)u(c) = 0
   $$
   일 때이다.
4. ($L$에 $x$가 들어 있지 않은 경우) $\Omega$의 모든 점에서 $L_x = 0$이면 $y'$은 해이다. 여기에 더해 $y$가 상수함수가 아니고 $y'(a) = 0$이면, $a$의 켤레점은 정확히 $a < c \le b$이고 $y'(c) = 0$인 $c$이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y:[a,b]\to\mathbb{R}$ be an extremal of $L$ satisfying the strengthened Legendre condition. "Solution" means a solution on $[a,b]$ of the Jacobi equation along $y$. Let $I$ be an open interval and $\alpha_0\in I$. A function $Y:[a,b]\times I\to\mathbb{R}$ is a **family of extremals** through $y$ at $\alpha_0$ if $Y(\cdot,\alpha_0)=y$, each $Y(\cdot,\alpha)$ is an extremal of $L$ with derivative $Y_x(\cdot,\alpha)$, the functions $Y(x,\cdot)$ and $Y_x(x,\cdot)$ are differentiable on $I$ with derivatives $Y_\alpha$ and $Y_{x\alpha}$, and $Y,Y_x,Y_\alpha,Y_{x\alpha}$ are continuous on $[a,b]\times I$. (1) Then $u(x)=Y_\alpha(x,\alpha_0)$ is a solution, and $u'(x)=Y_{x\alpha}(x,\alpha_0)$. (2) If in addition $Y(a,\alpha)=y(a)$ for all $\alpha\in I$ and $Y_{x\alpha}(a,\alpha_0)\ne0$, then $Y_\alpha(\cdot,\alpha_0)=Y_{x\alpha}(a,\alpha_0)u_a$, and the conjugate points of $a$ are exactly the $c\in(a,b]$ with $Y_\alpha(c,\alpha_0)=0$. (3) If $u$, $v$ are linearly independent solutions, then $c\in(a,b]$ is a conjugate point of $a$ iff $u(a)v(c)-v(a)u(c)=0$. (4) If $L_x=0$ on $\Omega$, then $y'$ is a solution. If moreover $y$ is not constant and $y'(a)=0$, the conjugate points of $a$ are exactly the $c\in(a,b]$ with $y'(c)=0$.
:::

## 직관

분수대의 한 구멍에서 각도를 조금씩 달리해 나오는 물줄기들을 생각해 봅시다. 물줄기 하나하나가 극값곡선이고, 각도가 매개변수 $\alpha$입니다. 이웃한 두 물줄기의 간격은 $\alpha$로 미분한 $Y_\alpha$에 비례합니다. 이 간격이 다시 $0$이 되는 자리에서 이웃한 물줄기들이 일차까지 맞닿습니다. (2)는 그 자리가 켤레점이라고 말합니다.

(1)이 성립하는 까닭은 단순합니다. 모든 $\alpha$에서 같은 방정식이 성립하면 그 방정식을 $\alpha$로 미분한 식도 성립합니다. 오일러–라그랑주 방정식을 $\alpha$로 미분한 식이 야코비 방정식입니다. 원래 방정식은 선형이 아니어도, 미분한 방정식은 $u$에 대해 선형입니다.

(4)는 $x$축 방향으로 미는 족의 경우입니다. $L$에 $x$가 없으면 극값곡선을 옆으로 밀어도 극값곡선이고, 미는 거리로 미분한 것이 $y'$입니다.

## 증명

:::idea
극값곡선의 적분 꼴 $L_p = L_p|_{x=a} + \int_a^x L_y$를 매개변수로 미분한다. 왼쪽을 미분하면 $Z_u$이고 오른쪽 적분 안을 미분하면 $Ru' + Tu$이다.
:::

:::hint
$u = Y_\alpha$가 $x$에 대해 미분가능하다는 것부터 보여야 한다. $Y(x, \alpha) = Y(a, \alpha) + \int_a^x Y_x(t, \alpha)\,dt$를 $\alpha$로 미분하라.
:::

:::proof
**(1).** $\alpha_0$을 안에 품는 닫힌구간 $J \subseteq I$를 잡는다. 네 함수는 $[a, b] \times J$에서 연속이다. $a < x \le b$를 고정한다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해 모든 $\alpha \in J$에서 $Y(x, \alpha) = Y(a, \alpha) + \int_a^x Y_x(t, \alpha)\,dt$이다. [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)로 $\alpha_0$에서 미분하면
$$
u(x) = u(a) + \int_a^x Y_{x\alpha}(t, \alpha_0)\,dt
$$
이고, $x = a$에서도 성립한다. 피적분함수가 연속이므로 [[fundamental-theorem-of-calculus-second-form|기본정리의 둘째 꼴]]에 의해 $u$는 연속미분가능하고 $u'(x) = Y_{x\alpha}(x, \alpha_0)$이다.

$q(t, \alpha) = (t, Y(t, \alpha), Y_x(t, \alpha))$로 둔다. $q(t, \alpha) \in \Omega$이고, $t$를 고정하면 $\alpha$의 곡선으로서 미분가능하며 그 미분계수는 $(0, Y_\alpha(t, \alpha), Y_{x\alpha}(t, \alpha))$이다. $L$이 두 번 연속미분가능하므로 $L_y$와 $L_p$는 편도함수가 연속이고, 따라서 [[continuous-partials-imply-differentiable|미분가능]]하며 그 벡터의 성분은 편도함수이다([[jacobian-matrix|야코비 행렬]]의 (4)). [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해
$$
\begin{aligned}
\frac{\partial}{\partial\alpha}L_y(q) &= L_{yy}(q)\,Y_\alpha + L_{yp}(q)\,Y_{x\alpha}, \\
\frac{\partial}{\partial\alpha}L_p(q) &= L_{yp}(q)\,Y_\alpha + L_{pp}(q)\,Y_{x\alpha}
\end{aligned}
$$
이다. 오른쪽은 $[a, b] \times J$에서 연속이고, $\alpha = \alpha_0$에서 각각 $Tu + Ru'$과 $Ru + Pu' = Z_u$이다.

$Y(\cdot, \alpha)$는 극값곡선이므로 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 적분 꼴에 의해 모든 $x \in [a, b]$와 $\alpha \in J$에서
$$
\begin{aligned}
L_p(q(x, \alpha)) &= L_p(q(a, \alpha)) \\
&\quad + \int_a^x L_y(q(t, \alpha))\,dt
\end{aligned}
$$
이다. 라이프니츠 적분 규칙으로 $\alpha_0$에서 미분하면
$$
Z_u(x) = Z_u(a) + \int_a^x (Tu + Ru')
$$
이다. 피적분함수가 연속이므로 $Z_u$는 미분가능하고 $Z_u' = Ru' + Tu$이다. 곧 $u$는 해이다.

**(2).** $u(a) = Y_\alpha(a, \alpha_0)$은 상수함수의 미분계수이므로 $0$이고, $u'(a) = Y_{x\alpha}(a, \alpha_0) \ne 0$이다. [[jacobi-equation|야코비 방정식]]의 (1)의 (i)과 (ii)에 의해 $u = u'(a)\,u_a$이다. 따라서 $u$와 $u_a$의 영점은 같다.

**(3).** $w = u(a)v - v(a)u$는 야코비 방정식의 (1)의 (ii)에 의해 해이고 $w(a) = 0$이다. $w \ne 0$이다. $w = 0$이면 일차독립이므로 $u(a) = v(a) = 0$이고, 그러면 야코비 방정식의 (6)의 상수 $P(uv' - u'v)$가 $a$에서 $0$이 되어 $u$와 $v$가 일차종속이므로 모순이다. 그러므로 (2)에서와 같이 $w = w'(a)\,u_a$이고 $w'(a) \ne 0$이며, $u_a(c) = 0$인 것은 $w(c) = 0$인 것과 같다.

**(4).** [[legendre-condition|르장드르 조건]]의 (4)에 의해 $y$는 두 번 미분가능하고 $y''$은 연속이다. $L_x = 0$이므로 $\partial_2 L_x = \partial_3 L_x = 0$이고, 혼합 편도함수의 대칭에 의해 $\partial_1 L_y = \partial_1 L_p = 0$이다. $x$에서의 값이 $(x, y(x), y'(x))$인 곡선은 미분가능하므로 곡선을 따른 연쇄법칙에 의해 $f(x) = L_p(x, y(x), y'(x))$와 $g(x) = L_y(x, y(x), y'(x))$는 미분가능하고
$$
\begin{aligned}
f' &= Ry' + Py'' = Z_{y'}, \\
g' &= Ty' + Ry''
\end{aligned}
$$
이다. 오일러–라그랑주 방정식의 (5)에 의해 $f' = g$이므로 $Z_{y'} = g$는 미분가능하고 $Z_{y'}' = Ty' + R(y')'$이다. 곧 $y'$은 해이다.

$y$가 상수함수가 아니면 $y'$은 상수함수 $0$이 아니다. $y'(a) = 0$이면 야코비 방정식의 (1)의 (i)과 (ii)에 의해 $y' = y''(a)\,u_a$이고, $y' \ne 0$이므로 $y''(a) \ne 0$이다. 따라서 $y'$과 $u_a$의 영점은 같다.
:::

## 예시와 반례

:::example[한 점에서 던진 공]
$L = \tfrac{1}{2}p^2 - gy$ ($g > 0$)의 극값곡선은 $y'' = -g$를 만족하는 포물선입니다. $(0, 0)$에서 처음 기울기 $\alpha$로 나오는 족은 $Y(x, \alpha) = \alpha x - \tfrac{1}{2}gx^2$이고 $Y_\alpha = x$입니다. $x > 0$에서 $0$이 되지 않으므로 켤레점이 없습니다. 가로축이 시각이므로, 같은 시각에 이웃한 두 공의 높이의 차가 시각에 비례해 벌어진다는 뜻입니다.
:::

:::example[다시 멈추는 순간이 켤레점인 진자]
$L = \tfrac{1}{2}p^2 + \cos y$의 극값곡선은 진자의 방정식 $y'' = -\sin y$를 만족합니다. $L$에 $x$가 없으므로 (4)를 쓸 수 있습니다. $0 < y(0) < \pi$이고 $y'(0) = 0$이면 $0$의 켤레점은 $c > 0$이고 $y'(c) = 0$인 순간들, 곧 진자가 다시 멈추는 순간들입니다. 첫 켤레점은 반대편 끝에서 멈추는 순간입니다. 진폭이 커서 풀이를 식으로 적기 어려워도 켤레점의 뜻은 분명합니다.
:::

:::counterexample[한 점에서 나오지 않는 족]
$[0, \pi]$에서 $L = \tfrac{1}{2}(p^2 - y^2)$, $y = 0$, $Y(x, \alpha) = \alpha\cos x$라 합시다. $Y$는 극값곡선의 족이고 $Y_\alpha = \cos x$는 해입니다. 그 영점은 $\pi/2$이지만 $0$의 켤레점은 $\pi$입니다. $Y(0, \alpha) = \alpha$가 $\alpha$에 따라 달라지므로 (2)를 쓸 수 없습니다. (3)을 $u = \cos x$, $v = \sin x$로 쓰면 $\cos 0\,\sin c - \sin 0\,\cos c = \sin c$이므로 켤레점 $\pi$가 바로 나옵니다.
:::

## 확인 질문

:::check[$L = \sqrt{1 + p^2}$에서 $(0, 0)$을 지나는 직선의 족으로 무엇을 알 수 있는가?]
$Y(x, \alpha) = \alpha x$이고 $Y_\alpha = x$이므로 켤레점이 없습니다. 한 점에서 나온 서로 다른 두 직선은 다시 만나지 않는다는 사실과 맞습니다.
:::

:::check[(4)에서 $y$가 상수함수이면 무엇이 달라지는가?]
$y' = 0$은 상수함수 $0$인 해이므로 켤레점에 대해 아무것도 알려 주지 않습니다. 이때는 계수가 상수인 야코비 방정식을 직접 풀거나 다른 족을 씁니다.
:::

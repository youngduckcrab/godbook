---
written_by: Claude
status: reviewed
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 연습문제, source/exercises-chap6.ptx:110-153"
    note: "출처의 이 연습문제는 극좌표로 쓴 라플라스 방정식을 유도하고 $u(r, \\phi) = r^2 \\cos(2\\phi)$가 조화함수임을 보인 뒤 일반화하게 하며, $u$가 $r$에만 따를 때 언제 조화함수인지 묻는다. 문제 '원 위에서 맞춰 보는 $x_1^2 - x_2^2$의 평균'의 $x_1^2 - x_2^2$은 직교좌표로 쓴 $r^2\\cos(2\\phi)$이고, 문제 '삼차 조화다항식으로 구하는 삼각함수의 적분'의 $x_1^3 - 3x_1x_2^2$은 그 일반화의 $r^3\\cos(3\\phi)$에 해당한다. 문제 '한 반지름에서만 맞는 평균'의 함수는 $r$에만 따르는 함수이다. 이 문제들은 극좌표를 쓰지 않고 이계 편도함수로 직접 확인한다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    note: "문제 '정사각형에서 원판을 뺀 집합의 넓이를 선적분으로'에서 정사각형 둘레의 적분과 원을 따른 적분의 차를 그 사이의 영역 위의 적분으로 바꾸는 것은, 출처 Example 10.6.5(원점을 품는 직사각형과 그 안의 작은 원 사이의 영역을 네 조각으로 잘라 그린 정리를 쓰고, 회오리 벡터장의 두 적분이 같음을 얻는다)와 같은 방법이다. 출처는 회오리 벡터장만 다루고, 이 문제는 회전이 $2$인 항을 더해 차가 영역의 넓이의 두 배가 되게 한다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.6 (p.132)"
    note: "문제 '원 위에서 맞춰 보는 $x_1^2 - x_2^2$의 평균'과 '삼차 조화다항식으로 구하는 삼각함수의 적분'은 출처 Example 10.6.6 이 증명하는 평균값 성질(조화함수의 중심에서의 값은 원 위의 평균과 같다)을 구체적인 조화다항식에 쓰는 것이다."
added: 2026-12-03
---

:::exercise[원판 위의 $x^2 + y^2$의 적분을 원을 따라]
$r$를 양수라 하자.

1. $\int_0^{2\pi} (\cos t)^2\,dt = \int_0^{2\pi} (\sin t)^2\,dt = \pi$이고 $\int_0^{2\pi} (\cos t)^2(\sin t)^2\,dt = \tfrac{\pi}{4}$임을 보여라.
2. $P(x, y) = -x^2 y$, $Q(x, y) = xy^2$으로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$에 대하여 $\int_{c_{0,r}} P\,dx + Q\,dy$를 구하라. 여기서 $c_{0,r}$는 [[circle-curve|원 곡선]]의 $c_{p,r}$에서 $p = (0, 0)$으로 둔 것이다.
3. 닫힌 원판 $C((0, 0), r)$ 위의 적분 $\int_{C((0,0), r)} (x^2 + y^2)$를 구하라.
:::

:::solution
**1.** $c = \cos$, $s = \sin$으로 줄여 쓴다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), (6)에 의해 $F_1 = sc$, $F_2 = sc^3$, $F_3 = s^3c$는 미분가능한 함수이고
$$
\begin{aligned}
F_1' &= c^2 - s^2, \\
F_2' &= c^4 - 3s^2c^2, \\
F_3' &= 3s^2c^2 - s^4
\end{aligned}
$$
이다. 이 도함수들은 연속함수이므로 리만 적분가능하고, $\sin(2\pi) = \sin 0 = 0$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), [[cosine-and-sine|코사인과 사인]]의 (2))이므로 $F_1$, $F_2$, $F_3$은 $0$과 $2\pi$에서 값이 $0$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{gathered}
\int_0^{2\pi} c^2 = \int_0^{2\pi} s^2, \\
\int_0^{2\pi} c^4 = 3\int_0^{2\pi} s^2c^2 = \int_0^{2\pi} s^4
\end{gathered}
$$
이다. 코사인과 사인의 (4)에 의해 $c^2 + s^2 = 1$이므로 $\int_0^{2\pi} c^2 + \int_0^{2\pi} s^2 = 2\pi$이고, 따라서 둘 다 $\pi$이다. 또 $1 = (c^2 + s^2)^2 = c^4 + 2s^2c^2 + s^4$이므로
$$
2\pi = (3 + 2 + 3)\int_0^{2\pi} s^2c^2
$$
이고 $\int_0^{2\pi} s^2c^2 = \tfrac{\pi}{4}$이다. 적분의 합과 상수배는 [[linearity-of-the-integral|적분의 선형성]]의 (4)로 다뤘다.

**2.** $P$, $Q$는 연속이고, 둘을 성분으로 하는 사상은 $\mathbb{R}^2$ 위의 벡터장이다. 원 곡선의 (2)의 (iii)에 의해 적분은 $t$에서의 값이
$$
\begin{aligned}
&-r\,P(r\cos t, r\sin t)\sin t \\
&\quad + r\,Q(r\cos t, r\sin t)\cos t \\
&= r^4 c(t)^2 s(t)^2 + r^4 c(t)^2 s(t)^2
\end{aligned}
$$
인 함수의 $0$에서 $2\pi$까지의 적분이다. 1에 의해
$$
\int_{c_{0,r}} P\,dx + Q\,dy = 2r^4 \cdot \frac{\pi}{4} = \frac{\pi r^4}{2}
$$
이다.

**3.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $\partial_2 P = -x^2$, $\partial_1 Q = y^2$이고, $P$, $Q$의 편도함수는 모두 다항식이라 연속이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $P$, $Q$는 연속미분가능하다. $U = \mathbb{R}^2$으로 두고 [[green-theorem-on-a-disc|원판의 그린 정리]]의 (2)를 쓰면
$$
\begin{aligned}
&\int_{C((0,0), r)} (x^2 + y^2) \\
&= \int_{c_{0,r}} P\,dx + Q\,dy = \frac{\pi r^4}{2}
\end{aligned}
$$
이다.
:::

:::exercise[원 위에서 맞춰 보는 $x_1^2 - x_2^2$의 평균]
$u(x) = x_1^2 - x_2^2$으로 정한 $u : \mathbb{R}^2 \to \mathbb{R}$와 점 $p = (1, 2)$를 생각한다. $m_{u,p}$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 원 위의 평균이다.

1. $u$가 $\mathbb{R}^2$ 위의 조화함수임을 보이고, 평균값 성질로 모든 $r \ge 0$에서 $m_{u,p}(r)$을 구하라.
2. $m_{u,p}(r)$을 정의대로 계산해 1의 값과 맞춰 보라.
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $\partial_1 u = 2x_1$, $\partial_2 u = -2x_2$이고, 다시 쓰면 $\partial_1 \partial_1 u = 2$, $\partial_2 \partial_2 u = -2$, $\partial_1 \partial_2 u = \partial_2 \partial_1 u = 0$이다. $u$와 이 편도함수들은 모두 좌표 함수와 상수함수의 합과 곱이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, $u$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하고([[second-partial-derivatives|이계 편도함수]]의 정의), 모든 점에서 $\partial_1 \partial_1 u + \partial_2 \partial_2 u = 0$이다. 따라서 $u$는 조화함수이다. $r \ge 0$이면 $C(p, r) \subseteq \mathbb{R}^2$이므로 조화함수의 평균값 성질의 (3)에 의해
$$
m_{u,p}(r) = u(1, 2) = 1 - 4 = -3
$$
이다.

**2.** $c = \cos$, $s = \sin$으로 줄여 쓰면
$$
\begin{aligned}
&u(1 + r c(t),\ 2 + r s(t)) \\
&= -3 + 2r c(t) - 4r s(t) \\
&\quad + r^2 c(t)^2 - r^2 s(t)^2
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)을 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)의 $\sin' = \cos$, $(-\cos)' = \sin$에 쓰면, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\int_0^{2\pi} c = 0$, $\int_0^{2\pi} s = 0$이다. 1번 문제의 1에 의해 $\int_0^{2\pi} c^2 = \int_0^{2\pi} s^2 = \pi$이다. 따라서
$$
\begin{aligned}
m_{u,p}(r) &= \frac{1}{2\pi}\bigl(-6\pi + r^2\pi - r^2\pi\bigr) \\
&= -3
\end{aligned}
$$
이고 1의 값과 같다.
:::

:::exercise[원 위에서 중심의 값 이상인 조화함수]
$U$가 $\mathbb{R}^2$의 열린집합이고 $u$가 $U$ 위의 조화함수이며, $p = (p_1, p_2) \in U$이고 $R$가 $C(p, R) \subseteq U$인 양수라 하자. $0 < r \le R$이고, 중심이 $p$이고 반지름이 $r$인 원 위의 모든 점 $z$에서 $u(z) \ge u(p)$라 하자. 그 원 위의 모든 점 $z$에서 $u(z) = u(p)$임을 보여라.
:::

:::solution
$t \in [0, 2\pi]$에서의 값이
$$
\begin{aligned}
g(t) &= u(p_1 + r\cos t,\ p_2 + r\sin t) \\
&\quad - u(p)
\end{aligned}
$$
인 함수 $g : [0, 2\pi] \to \mathbb{R}$를 생각한다. [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (1)의 (i)에 의해 $g$는 연속함수이다. 점 $(p_1 + r\cos t, p_2 + r\sin t)$는 원 위에 있으므로(같은 (1)의 (i)) 가정에 의해 모든 $t$에서 $0 \le g(t)$이다. 평균값 성질의 (3)에 의해 $m_{u,p}(r) = u(p)$이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\int_0^{2\pi} g = 2\pi\,m_{u,p}(r) - 2\pi\,u(p) = 0
$$
이다. [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (1)의 (ii)에 의해 $[0, 2\pi]$의 모든 $t$에서 $g(t) = 0$이다.

이제 $z$가 원 위의 점이라 하자. [[circle-curve|원 곡선]]의 (1)의 (iii)에 의해 원은 $c_{p,r}$의 상이므로 $z = c_{p,r}(t)$인 $t \in [0, 2\pi]$가 있다. 따라서 $u(z) - u(p) = g(t) = 0$이다.
:::

:::exercise[삼차 조화다항식으로 구하는 삼각함수의 적분]
$u(x) = x_1^3 - 3x_1x_2^2$으로 정한 $u : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $u$가 $\mathbb{R}^2$ 위의 조화함수임을 보여라.
2. 모든 $r \ge 0$에서
   $$
   \begin{aligned}
   &\int_0^{2\pi} \bigl((1 + r\cos t)^3 \\
   &\quad - 3(1 + r\cos t) \\
   &\qquad \cdot (1 + r\sin t)^2\bigr)\,dt \\
   &= -4\pi
   \end{aligned}
   $$
   임을 보여라.
3. $\int_0^{2\pi} \bigl((\cos t)^3 - 3\cos t\,(\sin t)^2\bigr)\,dt = 0$임을 보여라.
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해
$$
\begin{aligned}
\partial_1 u &= 3x_1^2 - 3x_2^2, \\
\partial_2 u &= -6x_1x_2
\end{aligned}
$$
이고, 다시 쓰면 $\partial_1 \partial_1 u = 6x_1$, $\partial_2 \partial_2 u = -6x_1$, $\partial_2 \partial_1 u = -6x_2 = \partial_1 \partial_2 u$이다. $u$와 이 편도함수들은 모두 좌표 함수와 상수함수의 합과 곱이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, $u$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하고([[second-partial-derivatives|이계 편도함수]]의 정의), $\partial_1 \partial_1 u + \partial_2 \partial_2 u = 6x_1 - 6x_1 = 0$이다. 따라서 $u$는 조화함수이다.

**2.** $p = (1, 1)$이고 $r \ge 0$이면 $C(p, r) \subseteq \mathbb{R}^2$이다. 왼쪽의 피적분함수는 $u(1 + r\cos t, 1 + r\sin t)$이므로 왼쪽은 $2\pi\,m_{u,p}(r)$이다. [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)에 의해 $m_{u,p}(r) = u(1, 1) = 1 - 3 = -2$이므로 왼쪽은 $-4\pi$이다.

**3.** $p = (0, 0)$, $r = 1$로 두면 $u(\cos t, \sin t)$는 3의 피적분함수의 $t$에서의 값과 같다. 평균값 성질의 (3)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_0^{2\pi} \bigl((\cos t)^3 - 3\cos t\,(\sin t)^2\bigr)\,dt \\
&\quad = m_{u,(0,0)}(1) = u(0, 0) = 0
\end{aligned}
$$
이다.
:::

:::exercise[정사각형에서 원판을 뺀 집합의 넓이를 선적분으로]
[[vortex-vector-field|회오리 벡터장]] $F$와 원점을 뺀 평면 $U_0$에 대하여, $(x, y) \in U_0$에서
$$
G(x, y) = F(x, y) + (0,\ 2x)
$$
로 정한 $G : U_0 \to \mathbb{R}^2$를 생각한다. $0 < r < s$이고, $\Sigma_s$는 회오리 벡터장의 (3)의 정사각형 둘레, $E$와 $A$는 [[green-theorem-on-a-disc|원판의 그린 정리]]의 (3)에서 $p = (0, 0)$으로 둔 정사각형과 $A = E - B((0, 0), r)$이다.

1. $\int_{c_{0,r}} G = 2\pi + 2\pi r^2$이고 $\int_{\Sigma_s} G = 2\pi + 8s^2$임을 보여라.
2. 원판의 그린 정리의 (3)의 (ii)로 $\operatorname{vol}(A)$를 구하라.
3. 2의 값을 [[area-of-a-disc|원판의 넓이]]로 맞춰 보라.
:::

:::solution
$H(x, y) = (0, 2x)$로 정한 $H : \mathbb{R}^2 \to \mathbb{R}^2$를 쓴다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 $H$의 편도함수는 상수함수이고 $\partial_1 H_2 = 2$, $\partial_2 H_1 = 0$이며, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $H$는 연속미분가능하다.

**1.** [[circle-curve|원 곡선]]의 (2)의 (iii)에 의해 $\int_{c_{0,r}} H$는 $t$에서의 값이 $r \cdot 2r\cos t \cdot \cos t = 2r^2(\cos t)^2$인 함수의 $0$에서 $2\pi$까지의 적분이고, 1번 문제의 1에 의해 $2\pi r^2$이다. [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (1)에 의해 $\int_{c_{0,r}} F = 2\pi$이다. $G = F + H|_{U_0}$이므로 [[properties-of-line-integrals|선적분의 성질]]의 (1)과 (2)의 (ii), (iii)에 의해 $\int_{c_{0,r}} G = 2\pi + 2\pi r^2$이다.

$\Sigma_s$는 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 꺾은선 $\Pi$에서 $a = c = -s$, $b = d = s$로 둔 것이므로, (8)과 [[area-as-line-integral|선적분으로 구하는 넓이]]의 (3)에 의해 $\int_{\Sigma_s} x\,dy = \operatorname{vol}(E) = 4s^2$이다. 선적분의 성질의 (1)에 의해 $\int_{\Sigma_s} H = 2 \cdot 4s^2 = 8s^2$이다. 원을 도는 회오리 벡터장의 (2)에 의해 $\int_{\Sigma_s} F = 2\pi$이고, 같은 까닭으로 $\int_{\Sigma_s} G = 2\pi + 8s^2$이다.

**2.** $(0, 0) \in B((0, 0), r)$이므로 $(0, 0) \notin A$이고 $A \subseteq U_0$이다. 회오리 벡터장의 (1)에 의해 $F$의 성분은 $U_0$에서 연속미분가능하므로 $G$의 성분 $P = F_1$, $Q = F_2 + 2x$도 그렇다. 회오리 벡터장의 (2)에 의해 $U_0$에서 $\partial_1 F_2 = \partial_2 F_1$이므로
$$
\partial_1 Q - \partial_2 P = \partial_1 F_2 + 2 - \partial_2 F_1 = 2
$$
이다. 원판의 그린 정리의 (3)의 (iii)에 의해 그 (3)의 $\Pi$는 $\Sigma_s$이고, (3)의 (ii)와 1에 의해
$$
\begin{aligned}
\int_A 2 &= (2\pi + 8s^2) - (2\pi + 2\pi r^2) \\
&= 8s^2 - 2\pi r^2
\end{aligned}
$$
이다. (3)의 (i)에 의해 $A$는 조르당 가측이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\int_A 2 = 2\operatorname{vol}(A)$이고, 따라서 $\operatorname{vol}(A) = 4s^2 - \pi r^2$이다.

**3.** 원판의 넓이의 (3)에 의해 $B((0, 0), r)$는 조르당 가측이고 부피가 $\pi r^2$이다. $r < s$이므로 $\lVert z \rVert < r$인 $z$는 두 좌표의 절댓값이 $r$보다 작아 $E$에 들고, $B((0, 0), r) \subseteq E$이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (3)에 의해
$$
\operatorname{vol}(A) = \operatorname{vol}(E) - \pi r^2 = 4s^2 - \pi r^2
$$
이고 2의 값과 같다. 여기서 $\operatorname{vol}(E) = 4s^2$은 세로 단순 영역과 가로 단순 영역의 (2)로 얻는다.
:::

:::exercise[한 반지름에서만 맞는 평균]
$u(x) = (x_1^2 + x_2^2)^2 - (x_1^2 + x_2^2)$로 정한 $u : \mathbb{R}^2 \to \mathbb{R}$와 $p = (0, 0)$을 생각한다.

1. 모든 $r \ge 0$에서 $m_{u,p}(r) = r^4 - r^2$임을 보이고, $m_{u,p}(1) = u(p)$이지만 $m_{u,p}(\tfrac{1}{2}) \ne u(p)$임을 보여라.
2. $u$는 조화함수가 아님을 보여라.
3. $B((0, 0), 1)$의 모든 $x$에서 $u(x) \le u(0, 0)$임을 보이고, 이것이 최대 원리와 어긋나지 않는 까닭을 말하라.
:::

:::solution
**1.** [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(r\cos t)^2 + (r\sin t)^2 = r^2$이므로, 모든 $t$에서 $u(r\cos t, r\sin t) = r^4 - r^2$이다. 상수함수의 적분이므로 $m_{u,p}(r) = \tfrac{1}{2\pi} \cdot 2\pi(r^4 - r^2) = r^4 - r^2$이다. $u(p) = 0$이고 $m_{u,p}(1) = 0$이지만 $m_{u,p}(\tfrac{1}{2}) = \tfrac{1}{16} - \tfrac{1}{4} = -\tfrac{3}{16} \ne 0$이다.

**2.** $u = x_1^4 + 2x_1^2x_2^2 + x_2^4 - x_1^2 - x_2^2$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해
$$
\begin{aligned}
\partial_1 \partial_1 u &= 12x_1^2 + 4x_2^2 - 2, \\
\partial_2 \partial_2 u &= 4x_1^2 + 12x_2^2 - 2
\end{aligned}
$$
이고, 원점에서 둘의 합은 $-4 \ne 0$이다. 따라서 $u$는 조화함수가 아니다. 1과 함께 보면, 한 반지름 $r = 1$에서 $m_{u,p}(r) = u(p)$라는 것만으로는 조화함수라는 결론이 나오지 않는다. [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)은 조화함수에서 모든 반지름에 대해 등식을 주고, 1의 $r = \tfrac{1}{2}$처럼 등식이 깨지는 반지름이 하나라도 있으면 그 원판을 품는 열린집합 위에서 $u$는 조화함수가 아니다.

**3.** $x \in B((0, 0), 1)$이면 $q = x_1^2 + x_2^2$은 $0 \le q < 1$이므로 $u(x) = q(q - 1) \le 0 = u(0, 0)$이다. 그런데 $u$는 $B((0, 0), 1)$ 위에서 상수가 아니다($u(\tfrac{1}{2}, 0) = -\tfrac{3}{16}$). [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (2)의 (i)는 조화함수에 대한 정리이고, 2에 의해 $u$는 원점 근처의 어떤 열린집합 위에서도 조화함수가 아니므로 어긋나지 않는다.
:::

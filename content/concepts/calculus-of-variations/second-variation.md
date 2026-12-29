---
title: 둘째 변분
title_en: The Second Variation
aliases: [이차 변분, 제2변분, 둘째 변분의 어림, second variation]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 함수를 한 방향으로 움직일 때 범함수의 이계 도함수가 그 방향과 도함수에 대한 이차식의 적분임을 보인다. 이 적분이 음이 아닌 것은 약한 극소의 필요조건이고, 범함수의 값과 이차식의 차가 어느 크기인지를 고르게 어림한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, hessian-matrix, second-order-taylor-theorem-in-rn, compact-space, continuous-on-compact-is-uniformly-continuous, continuous-function-on-a-rectangle, leibniz-integral-rule, continuously-differentiable, regularity-of-extremals, k-times-continuously-differentiable, k-times-continuously-differentiable-curve]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "Theorem 2.6의 조건 (2c) (p.4), 식 (3)과 그 아래 문장 (p.6), §3 Conjugate points, Proposition 3.1 (p.8)"
    checked: original
    note: "출처는 식 (3)에서 둘째 변분을 1/2 없이 정하고, Proposition 3.1 의 식 (6)에서는 1/2 을 붙여 적는다. 이 항목은 식 (3)을 따른다. (5)의 부분적분한 꼴이 Proposition 3.1 이고, 출처의 Q 가 여기의 T − R′ 이다. 출처는 연속미분가능한 함수와 방향을 다루고, Proposition 3.1 에서는 끝점에서 0 인 방향만 쓴다. (3)과 견줄 것은 조건 (2c)와 p.6 의 문장이다. 출처는 가까운 두 함수에서 둘째 변분의 차가 방향의 노름의 제곱의 ε 배 이하라는 꼴로 적고, 계산은 싣지 않고 다른 책을 가리킨다. 이 항목은 노름 대신 η² + (η′)² 의 적분으로 어림한다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Legendre 절 (p.16)"
    checked: original
    note: "역사와 맥락의 근거이다."
  - ref: chua-variational-principles
    loc: "The second variation 절의 첫 소절과 Geodesics in the plane 예 (원고 1439–1490행)"
    checked: original
    note: "출처는 끝점에서 0 인 방향으로 함수를 움직여 이차 항까지 전개하고, 부분적분한 꼴의 적분을 1/2 없이 둘째 변분이라 부른다. 이 꼴이 (5)이다. 예시 '$L = \\sqrt{1 + p^2}$의 둘째 변분'은 이 자리의 예와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$, 꺾인 점, 한쪽 값, 조각마다 연속인 함수의 적분과 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 라그랑지언 $L$과 그 정의역 $\Omega$, $L_{pp} = \partial_3 L_p$, $L_{yp} = \partial_3 L_y$, $L_{yy} = \partial_2 L_y$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 약한 극소와 극대는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이며, $\delta\mathfrak{J}_L$은 [[first-variation|일차 변분]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

**둘째 변분의 계수.** $y$의 꺾인 점이 아닌 $x \in [a, b]$에서
$$
\begin{aligned}
P(x) &= L_{pp}(x, y(x), y'(x)), \\
R(x) &= L_{yp}(x, y(x), y'(x)), \\
T(x) &= L_{yy}(x, y(x), y'(x))
\end{aligned}
$$
로 두고, 이 셋을 $y$에서의 **둘째 변분의 계수**라 한다. 셋은 조각마다 연속인 함수이고 한쪽 값은 $P(c\pm) = L_{pp}(c, y(c), y'(c\pm))$처럼 얻는다. $y$가 연속미분가능하면 셋은 $[a, b]$ 위의 연속함수이다.

**둘째 변분.** $\eta$, $\theta \in \mathsf{PC}^1[a, b]$에 대하여
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \eta, \theta) \\
&\quad = \int_a^b \bigl(T\eta\theta + R(\eta\theta' + \eta'\theta) \\
&\qquad\qquad + P\eta'\theta'\bigr), \\
&\delta^2\mathfrak{J}_L(y; \eta) \\
&\quad = \delta^2\mathfrak{J}_L(y; \eta, \eta) \\
&\quad = \int_a^b \bigl(T\eta^2 + 2R\eta\eta' + P(\eta')^2\bigr)
\end{aligned}
$$
로 정하고, $\delta^2\mathfrak{J}_L(y; \eta)$를 $y$에서 $\eta$ 방향의 $\mathfrak{J}_L$의 **둘째 변분**(second variation)이라 한다.

다음이 성립한다.

1. (이차식) $\delta^2\mathfrak{J}_L(y; \eta, \theta)$는 $\eta$와 $\theta$ 각각에 대해 선형이고 둘을 맞바꾸어도 같다. 따라서 모든 실수 $s$에서
   $$
   \begin{aligned}
   &\delta^2\mathfrak{J}_L(y; \eta + s\theta) \\
   &\quad = \delta^2\mathfrak{J}_L(y; \eta) \\
   &\qquad + 2s\,\delta^2\mathfrak{J}_L(y; \eta, \theta) \\
   &\qquad + s^2\,\delta^2\mathfrak{J}_L(y; \theta)
   \end{aligned}
   $$
   이다.
2. (이계 도함수) $\eta \in \mathsf{PC}^1[a, b]$이면 실수 $s_0 > 0$이 있어, $|s| \le s_0$인 모든 $s$에서 $y + s\eta$는 $\Omega$ 안에 있고, $\varphi(s) = \mathfrak{J}_L(y + s\eta)$로 정한 $\varphi : [-s_0, s_0] \to \mathbb{R}$는 두 번 미분가능하며 $\varphi''$은 연속이고 $\varphi''(s) = \delta^2\mathfrak{J}_L(y + s\eta; \eta)$이다. 특히 $\varphi''(0) = \delta^2\mathfrak{J}_L(y; \eta)$이다.
3. (고른 어림) 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, 모든 $x$에서 $|\eta(x)| \le \delta$이고 유한 개의 점을 빼고 $|\eta'(x)| \le \delta$인 모든 $\eta \in \mathsf{PC}^1[a, b]$에서 $y + \eta$는 $\Omega$ 안에 있고
   $$
   \begin{aligned}
   &\Bigl|\,\mathfrak{J}_L(y + \eta) - \mathfrak{J}_L(y) \\
   &\quad - \delta\mathfrak{J}_L(y; \eta) - \tfrac{1}{2}\,\delta^2\mathfrak{J}_L(y; \eta)\Bigr| \\
   &\quad \le \varepsilon \int_a^b \bigl(\eta^2 + (\eta')^2\bigr)
   \end{aligned}
   $$
   이다.
4. (극소의 필요조건) $y$가 변분 문제의 약한 극소이면 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \eta) \ge 0$이다. $y$가 약한 극대이면 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \eta) \le 0$이다.
5. (부분적분한 꼴) $y$가 연속미분가능하고 $R$이 [[continuously-differentiable|연속미분가능]]하면, 모든 $\eta \in \mathsf{PC}^1[a, b]$에서
   $$
   \begin{aligned}
   &\delta^2\mathfrak{J}_L(y; \eta) \\
   &\quad = \int_a^b \bigl(P(\eta')^2 + (T - R')\eta^2\bigr) \\
   &\qquad + R(b)\eta(b)^2 - R(a)\eta(a)^2
   \end{aligned}
   $$
   이고, $\eta \in \mathsf{PC}^1_0[a, b]$이면 끝점의 두 항은 $0$이다. $L$이 [[k-times-continuously-differentiable|세 번 연속미분가능]]하고 $y$가 두 번 미분가능하며 $y''$이 연속이면 $R$은 연속미분가능하다.
6. (작은 구간) $a \le c < d \le b$이고 $\eta \in \mathsf{PC}^1_0[c, d]$이며, $\hat{\eta}$가 $[c, d]$에서 $\eta$이고 $[a, b]$의 나머지 점에서 $0$인 함수이면 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이고 $\delta^2\mathfrak{J}_L(y; \hat{\eta}) = \delta^2\mathfrak{J}_L(y|_{[c, d]}; \eta)$이다. 또 모든 $\theta \in \mathsf{PC}^1[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \hat{\eta}, \theta) = \delta^2\mathfrak{J}_L(y|_{[c, d]}; \eta, \theta|_{[c, d]})$이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y\in\mathsf{PC}^1[a,b]$ lie in $\Omega$. Put $P=L_{pp}$, $R=L_{yp}$, $T=L_{yy}$, evaluated at $(x,y(x),y'(x))$; these are piecewise continuous, and continuous if $y$ is continuously differentiable. The **second variation** is $\delta^2\mathfrak{J}_L(y;\eta)=\int_a^b(T\eta^2+2R\eta\eta'+P(\eta')^2)$, with associated bilinear form $\delta^2\mathfrak{J}_L(y;\eta,\theta)=\int_a^b(T\eta\theta+R(\eta\theta'+\eta'\theta)+P\eta'\theta')$. (1) The form is linear in each argument and symmetric, so $\delta^2\mathfrak{J}_L(y;\eta+s\theta)$ expands as a quadratic polynomial in $s$. (2) For small $|s|$, $\varphi(s)=\mathfrak{J}_L(y+s\eta)$ has a continuous second derivative $\varphi''(s)=\delta^2\mathfrak{J}_L(y+s\eta;\eta)$. (3) For every $\varepsilon>0$ there is $\delta>0$ such that if $|\eta|\le\delta$ everywhere and $|\eta'|\le\delta$ off a finite set, then $y+\eta$ lies in $\Omega$ and $|\mathfrak{J}_L(y+\eta)-\mathfrak{J}_L(y)-\delta\mathfrak{J}_L(y;\eta)-\frac12\delta^2\mathfrak{J}_L(y;\eta)|\le\varepsilon\int_a^b(\eta^2+(\eta')^2)$. (4) If $y$ is a weak minimum of the variational problem, then $\delta^2\mathfrak{J}_L(y;\eta)\ge0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$; for a weak maximum the inequality is reversed. (5) If $y$ and $R$ are continuously differentiable, then $\delta^2\mathfrak{J}_L(y;\eta)=\int_a^b(P(\eta')^2+(T-R')\eta^2)+[R\eta^2]_a^b$, and the boundary terms vanish for $\eta\in\mathsf{PC}^1_0[a,b]$. The function $R$ is continuously differentiable if $L$ is three times and $y$ is twice continuously differentiable. (6) If $\eta\in\mathsf{PC}^1_0[c,d]$ is extended by zero to $\hat\eta$ on $[a,b]$, then $\hat\eta\in\mathsf{PC}^1_0[a,b]$, $\delta^2\mathfrak{J}_L(y;\hat\eta)=\delta^2\mathfrak{J}_L(y|_{[c,d]};\eta)$, and likewise for the bilinear form with any $\theta\in\mathsf{PC}^1[a,b]$ restricted to $[c,d]$.
:::

## 직관

미분계수가 $0$인 점이 극소인지 알려면 이계 도함수를 봅니다. 범함수에서도 같습니다. $y$를 $\eta$ 방향으로 $s$만큼 움직인 값 $\varphi(s)$의 이계 도함수가 둘째 변분입니다. 이것은 $\eta$와 $\eta'$에 대한 이차식을 적분한 것입니다.

범함수의 그래프를 골짜기라고 생각하면, 일차 변분은 바닥에 서 있는지를 묻고 둘째 변분은 바닥이 어느 쪽으로 휘었는지를 묻습니다. 어느 방향으로도 아래로 휘지 않은 것이 극소의 필요조건 (4)입니다.

거꾸로 모든 방향에서 위로 휘었다고 극소라고 할 수는 없습니다. 방향이 무한히 많아서, 방향마다 휜 정도가 양수여도 그 정도가 얼마든지 작아질 수 있기 때문입니다. (3)은 이 문제를 다룰 준비입니다. 이차식으로 바꿀 때 생기는 오차를 $\int(\eta^2 + (\eta')^2)$과 견주어 재므로, 둘째 변분이 이 적분의 일정한 배수보다 크다는 것을 알면 오차를 이길 수 있습니다.

## 증명

:::idea
점 $x$를 고정하면 $L$에 넣는 점은 선분 위를 움직인다. 그 위에서 테일러 정리를 쓰고, 이계 편도함수의 고른 연속으로 오차를 $x$와 무관하게 만든 뒤 적분한다.
:::

:::hint
$(x, y(x), y'(x))$에서 $(x, y(x) + \eta(x), y'(x) + \eta'(x))$로 가는 선분 위에서 $L$은 한 변수 함수이다. 그 이계 도함수는 무엇인가?
:::

:::hint
(4)에서는 $\varphi'(0) = 0$이고 $\varphi$가 $0$에서 극소이다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "범함수 (n)"은 [[variational-functional|변분 문제와 범함수]]의 번호이다. 이계 편도함수는 연속이므로 범함수 (1)에 의해 $P$, $R$, $T$는 조각마다 연속이고 한쪽 값은 진술과 같다. $y$에 꺾인 점이 없으면 조각 (5)의 (ii)와 (1)의 (ii)에 의해 $[a, b]$의 모든 점에서 연속이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $L_{py} = L_{yp}$이다. (1)은 조각 (3)의 (ii)에서 나온다.

**선분 위의 이계 도함수.** $(x, u, q) \in \Omega$이고 $h$, $k$가 실수이며, 구간 $I$의 모든 $t$에서 $(x, u + th, q + tk) \in \Omega$라 하자. [[hessian-matrix|헤세 행렬]]의 (4)에 의해 $g(t) = L(x, u + th, q + tk)$는 두 번 미분가능하고
$$
\begin{aligned}
g' &= L_y h + L_p k, \\
g'' &= L_{yy}h^2 + 2L_{yp}hk + L_{pp}k^2
\end{aligned}
$$
이다. 편도함수는 $(x, u + th, q + tk)$에서의 값이다. 이것을 (가)라 부른다.

**(2).** 일차 변분의 (3)의 $s_0$을 잡으면 $\varphi'(s) = \delta\mathfrak{J}_L(y + s\eta; \eta)$이다. 조각 (5)의 (v)에 의해 $y$와 $\eta$가 모두 조각마다 연속미분가능해지는 분할이 있다. 그 $i$번째 작은 구간 $I_i = [x_{i-1}, x_i]$로 제한한 두 함수를 $y_i$, $\eta_i$라 하면 둘은 연속미분가능하다. $x \in I_i$, $|s| \le s_0$에 대하여 $q(x, s) = (x, y_i(x) + s\eta_i(x), y_i'(x) + s\eta_i'(x))$로 둔다. 작은 구간의 끝점에서 $y_i'$과 $\eta_i'$은 한쪽 값이므로, $y + s\eta$가 $\Omega$ 안에 있다는 데서 $q(x, s) \in \Omega$이다. 함수
$$
\begin{aligned}
F_i(x, s) &= L_y(q(x, s))\,\eta_i(x) \\
&\quad + L_p(q(x, s))\,\eta_i'(x), \\
E_i(x, s) &= L_{yy}(q(x, s))\,\eta_i(x)^2 \\
&\quad + 2L_{yp}(q(x, s))\,\eta_i(x)\eta_i'(x) \\
&\quad + L_{pp}(q(x, s))\,\eta_i'(x)^2
\end{aligned}
$$
는 [[continuous-function-on-a-rectangle|닫힌 직사각형]] $I_i \times [-s_0, s_0]$에서 연속이고, (가)에 의해 $s$에 대한 $F_i$의 미분계수는 $E_i$이다. 따라서 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)과 (2)에 의해 $\int_{I_i} F_i(x, s)\,dx$는 $s$에 대해 연속미분가능하고 그 도함수는 $\int_{I_i} E_i(x, s)\,dx$이다. $i$에 대해 더하면 조각 (3)의 (i)에 의해 왼쪽은 $\varphi'(s)$이고 오른쪽은 $\delta^2\mathfrak{J}_L(y + s\eta; \eta)$이다.

**(3).** 범함수 (2)의 여유 $\rho$와 콤팩트 집합 $K \subseteq \Omega$를 잡는다. $K$는 $\Omega$의 콤팩트 부분집합이므로([[compact-space|콤팩트 공간]]의 (4)) [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수의 고른 연속]]의 (2)를 $L_{yy}$, $L_{yp}$, $L_{pp}$에 써서, $K$의 두 점의 거리가 $\delta_0$보다 작으면 세 함수의 값의 차가 각각 $\varepsilon$보다 작은 $\delta_0 > 0$을 잡는다. $\delta$를 $\rho$와 $\delta_0/3$ 가운데 크지 않은 쪽으로 둔다.

$\eta$가 (3)의 가정을 만족하면 범함수 (2)의 (ii)에 의해 $y + \eta$는 $\Omega$ 안에 있다. 유한 개의 점을 뺀 $x$를 고정하고 $h = \eta(x)$, $k = \eta'(x)$로 두자. $0 \le t \le 1$이면 $q_t = (x, y(x) + th, y'(x) + tk)$는 범함수 (2)의 (i)에 의해 $K$에 들고, $q_0$과의 거리는 $|h| + |k| \le 2\delta < \delta_0$ 이하이다. (가)의 $g$에 [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)을 쓰면 $g(1) = g(0) + g'(0) + \tfrac{1}{2}g''(\tau)$인 $\tau \in (0, 1)$이 있다. 그러므로
$$
\begin{aligned}
&\bigl|g(1) - g(0) - g'(0) - \tfrac{1}{2}g''(0)\bigr| \\
&\quad = \tfrac{1}{2}\,\bigl|g''(\tau) - g''(0)\bigr| \\
&\quad \le \tfrac{\varepsilon}{2}\bigl(h^2 + 2|hk| + k^2\bigr) \\
&\quad \le \varepsilon(h^2 + k^2)
\end{aligned}
$$
이다. 마지막 부등식은 $2|hk| \le h^2 + k^2$이다. 이것을 조각 (3)의 (iii)과 (iv)로 적분하면 (3)이다.

**(4).** $y$가 약한 극소이고 $\eta \in \mathsf{PC}^1_0[a, b]$라 하자. 일차 변분의 (5)의 (iii)에 의해 $\delta\mathfrak{J}_L(y; \eta) = 0$이다. $\varepsilon > 0$에 대하여 (3)의 $\delta$를 잡는다. 조각 (1)의 (ii)와 (5)의 (iv)에 의해 $\eta$와 $\eta'$은 유계이므로, $s > 0$이 작으면 $s\eta$는 (3)의 가정을 만족하고 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (3)의 (iii)에 의해 $\mathfrak{J}_L(y) \le \mathfrak{J}_L(y + s\eta)$이다. (3)을 $s\eta$에 쓰면
$$
\begin{aligned}
0 &\le \mathfrak{J}_L(y + s\eta) - \mathfrak{J}_L(y) \\
&\le \frac{s^2}{2}\,\delta^2\mathfrak{J}_L(y; \eta) \\
&\quad + \varepsilon s^2 \int_a^b \bigl(\eta^2 + (\eta')^2\bigr)
\end{aligned}
$$
이다. $s^2$으로 나누면 $\delta^2\mathfrak{J}_L(y; \eta) \ge -2\varepsilon\int_a^b (\eta^2 + (\eta')^2)$이고, $\varepsilon > 0$은 마음대로 잡을 수 있으므로 $\delta^2\mathfrak{J}_L(y; \eta) \ge 0$이다. 약한 극대이면 $-L$에 대한 약한 극소이고 $\delta^2\mathfrak{J}_{-L} = -\delta^2\mathfrak{J}_L$이다.

**(5).** 조각 (8)에 의해 $R\eta^2 \in \mathsf{PC}^1[a, b]$이고 유한 개의 점을 빼고 $(R\eta^2)' = R'\eta^2 + 2R\eta\eta'$이다. 조각 (6)으로 적분하면
$$
\begin{aligned}
&\int_a^b 2R\eta\eta' \\
&\quad = R(b)\eta(b)^2 - R(a)\eta(a)^2 \\
&\qquad - \int_a^b R'\eta^2
\end{aligned}
$$
이고, 이것을 정의에 넣는다. $L$이 세 번 연속미분가능하면 $L_{yp}$는 연속미분가능하고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)), $y''$이 연속이면 $x$에서의 값이 $(x, y(x), y'(x))$인 곡선은 [[k-times-continuously-differentiable-curve|연속미분가능]]하다. 그러므로 [[regularity-of-extremals|극값곡선의 정칙성]]의 (4)에 의해 $R$은 연속미분가능하다.

**(6).** 조각 (9)의 (iii)에 의해 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이다. $[c, d]$ 밖에서는 유한 개의 점을 빼고 $\hat{\eta} = \hat{\eta}' = 0$이므로 두 피적분함수는 거기서 $0$이고, $[c, d]$에서는 유한 개의 점을 빼고 $y|_{[c, d]}$와 $\eta$로 만든 것과 같다. 조각 (3)의 (ii)와 (iii)을 쓴다.
:::

## 예시와 반례

:::example[$L = \sqrt{1 + p^2}$의 둘째 변분]
$L_{yy} = L_{yp} = 0$이고 $L_p = p/\sqrt{1 + p^2}$, $L_{pp} = (1 + p^2)^{-3/2}$입니다. 기울기가 $m$인 선분에서 $P = (1 + m^2)^{-3/2}$이므로 둘째 변분은 $(1 + m^2)^{-3/2}\int_a^b (\eta')^2$입니다. $\mathsf{PC}^1_0[a, b]$의 $0$이 아닌 모든 $\eta$에서 양수입니다. 선분이 가파를수록 계수가 작습니다. 같은 높이만큼 흔들어도 이미 가파른 선분은 덜 길어집니다.
:::

:::example[$L = p^2 + 2xyp$에서 부분적분한 꼴]
$T = 0$, $R(x) = 2x$, $P = 2$이고 이 셋은 $y$에 무관합니다. $R' = 2$이므로 (5)에 의해 $\eta \in \mathsf{PC}^1_0[a, b]$에서 둘째 변분은 $\int_a^b (2(\eta')^2 - 2\eta^2)$입니다. $T = 0$이어도 부분적분한 꼴에는 $\eta^2$의 항이 생깁니다.
:::

:::counterexample[둘째 변분이 $0$ 이상이지만 약한 극소가 아닌 함수]
$[0, 1]$, $A = B = 0$, $L = p^3$이고 $y = 0$이라 합시다. $L_{pp} = 6p$는 $p = 0$에서 $0$이므로 모든 $\eta$에서 둘째 변분은 $0$입니다. $\eta$를 $[0, \tfrac{1}{3}]$에서 기울기 $2$, $[\tfrac{1}{3}, 1]$에서 기울기 $-1$로 잡으면 $\int_0^1 (\eta')^3 = \tfrac{8}{3} - \tfrac{2}{3} = 2$이므로 $s < 0$에서 $\mathfrak{J}_L(s\eta) = 2s^3 < 0$입니다. (4)의 역은 성립하지 않습니다.
:::

## 역사와 맥락

르장드르는 1786년 파리 아카데미에 낸 글에서 극값곡선이 최소를 주는지 최대를 주는지를 가리는 문제를 다루었고, 테일러 정리에서 실마리를 얻어 둘째 변분을 살폈습니다.

## 확인 질문

:::check[$L = \tfrac{1}{2}p^2 - \cos y$이고 $y$가 상수함수 $0$이면 둘째 변분은 무엇인가?]
$L_{yy} = \cos y$이므로 $T = 1$이고 $R = 0$, $P = 1$입니다. 둘째 변분은 $\int_a^b (\eta^2 + (\eta')^2)$입니다. $y$가 상수함수 $\pi$이면 $T = -1$이 되어 $\int_a^b ((\eta')^2 - \eta^2)$입니다.
:::

:::check[$L$이 $(u, q)$에 대해 이차식이면 (3)의 오차는 얼마인가?]
$0$입니다. $x$를 고정하면 $L$은 이차식이므로 이계 편도함수가 $(u, q)$에 무관하고, 테일러 정리의 $g''(\tau)$가 $g''(0)$과 같습니다. 이때는 $\eta$가 작지 않아도 등식 $\mathfrak{J}_L(y + \eta) = \mathfrak{J}_L(y) + \delta\mathfrak{J}_L(y; \eta) + \tfrac{1}{2}\delta^2\mathfrak{J}_L(y; \eta)$가 $y + \eta$가 $\Omega$ 안에 있는 한 성립합니다.
:::

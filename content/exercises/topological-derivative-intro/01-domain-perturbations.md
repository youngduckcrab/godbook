---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[정사각형을 돌리는 방향으로 밀기]
$G = \{x \in \mathbb{R}^2 : -1 \le x_1 \le 1,\ -1 \le x_2 \le 1\}$이고, $V$는 $G$를 품는 어떤 열린집합에서 $V(x) = (-x_2, x_1)$인 변형장이라 하자. $F(x) = x_1^3x_2$이고 $|t|\,M_V < 1$이라 하자.

1. $T_t(G)$의 넓이를 구하라.
2. $t$의 함수 $\int_{T_t(G)} F$의 $0$에서의 미분계수를 구하라.
3. $\int_{T_t(G)} F$를 $t$의 식으로 구해 2의 답을 확인하라.
4. $G$를 원판 $C(0, 1)$로 바꾸면 2의 답은 얼마인가? 두 답이 다른 까닭을 경계에서 $V$의 방향으로 설명하라.
:::

:::solution
이런 변형장은 [[examples-of-domain-derivatives|영역 적분의 미분의 예]]의 (1)에 의해 있다. $B$를 첫째 행이 $(0, -1)$, 둘째 행이 $(1, 0)$인 행렬이라 하면 $G$의 둘레에서 $V(x) = Bx$이고 $\operatorname{tr} B = 0$이다.

**1.** $G$에서 $\operatorname{div} V = 0$이고 $\det\,[DV] = \det B = 1$이므로, [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 (2)에 의해 $G$에서 $\delta(t) = 1 + t^2$이다. [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (2)에 값이 $1$인 상수함수를 넣으면
$$
\begin{aligned}
\operatorname{vol}(T_t(G)) &= (1 + t^2)\operatorname{vol}(G) \\
&= 4(1 + t^2)
\end{aligned}
$$
이다.

**2.** $\operatorname{grad} F(x) = (3x_1^2x_2,\ x_1^3)$이므로 $\langle \operatorname{grad} F(x), Bx \rangle = x_1^4 - 3x_1^2x_2^2$이다. 영역 적분의 미분의 예의 (1)에 의해 미분계수는 이 함수의 $G$ 위의 적분이고, 반복 적분으로 구하면([[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4))
$$
\begin{aligned}
&\int_G (x_1^4 - 3x_1^2x_2^2)\,dx \\
&\quad = \frac25 \cdot 2 - 3 \cdot \frac23 \cdot \frac23 = -\frac{8}{15}
\end{aligned}
$$
이다.

**3.** $G$의 점에서 $T_t(x) = (x_1 - tx_2,\ x_2 + tx_1)$이므로, 영역 적분의 미분의 (2)에 의해
$$
\begin{aligned}
&\int_{T_t(G)} F = (1 + t^2) \\
&\quad \cdot \int_G (x_1 - tx_2)^3(x_2 + tx_1)\,dx
\end{aligned}
$$
이다. 적분할 식을 펼치면
$$
\begin{aligned}
&x_1^3x_2 + t(x_1^4 - 3x_1^2x_2^2) \\
&\ + 3t^2(x_1x_2^3 - x_1^3x_2) \\
&\ + t^3(3x_1^2x_2^2 - x_2^4) - t^4x_1x_2^3
\end{aligned}
$$
이다. $x_1$의 홀수 거듭제곱이 든 항의 적분은 $0$이고, $t$의 계수의 적분은 $-\frac{8}{15}$, $t^3$의 계수의 적분은 $\frac43 - \frac45 = \frac{8}{15}$이다. 따라서
$$
\begin{aligned}
\int_{T_t(G)} F &= -\frac{8}{15}(1 + t^2)(t - t^3) \\
&= -\frac{8}{15}(t - t^5)
\end{aligned}
$$
이다. $0$에서의 미분계수는 $-\frac{8}{15}$이고 2의 답과 같다.

**4.** 영역 적분의 미분의 예의 (5)에 의해 $0$이다. 원판의 경계의 점 $x$에서 $V(x) = (-x_2, x_1)$은 $x$와 수직이다. 곧 경계의 점은 처음에 경계를 따라 움직이고, 바깥으로 나가거나 안으로 들어오는 빠르기는 $0$이다. 정사각형에서는 그렇지 않다. 예를 들어 오른쪽 변의 점 $(1, x_2)$에서 $V$의 바깥쪽 성분은 $-x_2$이므로, 변의 아래쪽 절반은 나가고 위쪽 절반은 들어온다. 나간 곳과 들어온 곳의 $F$의 값이 다르므로 적분이 바뀐다.
:::

:::exercise[차수가 정해진 함수의 원판 위의 적분]
$k$가 $0$ 이상인 실수이고, 연속미분가능한 함수 $F : \mathbb{R}^2 \to \mathbb{R}$가 모든 $x \in \mathbb{R}^2$와 모든 양수 $s$에서 $F(sx) = s^kF(x)$를 만족한다고 하자.

1. 모든 $x$에서 $\langle \operatorname{grad} F(x), x \rangle = kF(x)$임을 보여라.
2. 원판을 늘리는 변형장으로 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{C(0, 1)} F \\
   &\ = \frac{1}{k + 2}\int_0^{2\pi} F(\cos\theta, \sin\theta)\,d\theta
   \end{aligned}
   $$
3. $\int_{C(0, 1)} x_1^4x_2^2\,dx$를 구하라.
:::

:::solution
**1.** $x$를 고정하고 $s$의 함수 $F(sx) = s^kF(x)$를 $s = 1$에서 미분한다. 왼쪽의 미분계수는 $\langle \operatorname{grad} F(x), x \rangle$이고 오른쪽의 미분계수는 $kF(x)$이다.

**2.** $G = C(0, 1)$이고 $V$는 $G$를 품는 어떤 열린집합에서 $V(x) = x$인 변형장이라 하자. $t$의 함수 $\int_{T_t(G)} F$의 $0$에서의 미분계수를 $D$라 하고 두 가지로 구한다. $\operatorname{div} V = 2$이므로 [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (2)와 1에 의해
$$
\begin{aligned}
D &= \int_G \bigl(2F(x) + \langle \operatorname{grad} F(x), x \rangle\bigr)\,dx \\
&= (k + 2)\int_G F
\end{aligned}
$$
이다. 한편 [[examples-of-domain-derivatives|영역 적분의 미분의 예]]의 (2)의 (ii)에서 $R = 1$로 두면 $D = \int_0^{2\pi} F(\cos\theta, \sin\theta)\,d\theta$이다. $k + 2 > 0$이므로 나누면 된다.

**3.** $F(x) = x_1^4x_2^2$은 $k = 6$으로 가정을 만족한다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
&\cos^4\theta\sin^2\theta \\
&\ = \tfrac14\sin^2 2\theta \cdot \tfrac12(1 + \cos 2\theta) \\
&\ = \tfrac{1}{16}(1 - \cos 4\theta) \\
&\quad + \tfrac18\sin^2 2\theta\cos 2\theta
\end{aligned}
$$
이다. 마지막 항은 $\frac{1}{48}\sin^3 2\theta$의 도함수이므로 $0$에서 $2\pi$까지의 적분은 $\frac{\pi}{8}$이다. 따라서 구하는 값은 $\frac18 \cdot \frac{\pi}{8} = \frac{\pi}{64}$이다.
:::

:::exercise[넓이를 지키며 바깥으로 옮기는 고리]
$0 < r < R$이고 $G = \{x \in \mathbb{R}^2 : r \le \lVert x \rVert \le R\}$이라 하자. 실수 $\alpha$, $\beta$에 대하여, 변형장 $V$가 바깥 원의 모든 점에서 $V(x) = \frac{\alpha}{R}x$, 안쪽 원의 모든 점에서 $V(x) = \frac{\beta}{r}x$를 만족한다고 하자. 곧 바깥 원은 빠르기 $\alpha$로, 안쪽 원은 빠르기 $\beta$로 반지름 방향으로 움직인다.

1. 이런 변형장이 있음을 보여라.
2. 넓이 $\operatorname{vol}(T_t(G))$의 $0$에서의 미분계수가 $0$인 것은 정확히 $\alpha R = \beta r$일 때임을 보여라.
3. $\varphi : [0, \infty) \to \mathbb{R}$이고 $F(x) = \varphi(\lVert x \rVert)$가 $\mathbb{R}^2$에서 연속미분가능하다고 하자. $\alpha R = \beta r$일 때 $\int_{T_t(G)} F$의 $0$에서의 미분계수를 구하라.
4. $\alpha R = \beta r$이고 $\alpha > 0$이면, $\int_{T_t(G)} \lVert x \rVert^2\,dx$는 $0$에 가까운 양수 $t$에서 $\int_G \lVert x \rVert^2\,dx$보다 큼을 보여라.
:::

:::solution
**1.** $\rho = \frac12(r + R)$라 하자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)로 $C(0, r)$에서 $1$이고 $B(0, \rho)$ 밖에서 $0$인 매끄러운 함수 $\chi_1$과, $C(0, R)$에서 $1$이고 $B(0, R + 1)$ 밖에서 $0$인 매끄러운 함수 $\chi_2$를 잡고
$$
\begin{aligned}
V(x) = {}&\chi_1(x)\,\frac{\beta}{r}\,x \\
&+ (1 - \chi_1(x))\chi_2(x)\,\frac{\alpha}{R}\,x
\end{aligned}
$$
로 둔다. $V$는 연속미분가능하고 $C(0, R + 1)$ 밖에서 영벡터이므로 변형장이다. 안쪽 원에서는 $\chi_1 = 1$이므로 $V(x) = \frac{\beta}{r}x$이고, 바깥 원에서는 $\chi_1 = 0$, $\chi_2 = 1$이므로 $V(x) = \frac{\alpha}{R}x$이다.

**2.** $y(\theta) = (\cos\theta, \sin\theta)$로 쓰면 $\langle V(Ry(\theta)), y(\theta) \rangle = \alpha$이고 $\langle V(ry(\theta)), y(\theta) \rangle = \beta$이다. [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (4)의 (iii)에 의해 $\int_{T_t(G)} F$의 미분계수는
$$
\begin{aligned}
D = {}&\alpha R\int_0^{2\pi} F(Ry(\theta))\,d\theta \\
&- \beta r\int_0^{2\pi} F(ry(\theta))\,d\theta
\end{aligned}
$$
이다. $F = 1$이면 이것은 넓이의 미분계수이고 그 값은 $2\pi(\alpha R - \beta r)$이다.

**3.** $F(Ry(\theta)) = \varphi(R)$이고 $F(ry(\theta)) = \varphi(r)$이므로 $D = 2\pi(\alpha R\varphi(R) - \beta r\varphi(r))$이다. $\alpha R = \beta r$을 넣으면
$$
D = 2\pi\alpha R\,\bigl(\varphi(R) - \varphi(r)\bigr)
$$
이다.

**4.** $\varphi(\rho) = \rho^2$이면 $D = 2\pi\alpha R(R^2 - r^2) > 0$이다. $I(t) = \int_{T_t(G)} \lVert x \rVert^2\,dx$로 쓰면 $(I(t) - I(0))/t$가 양수 $D$로 수렴하므로, $0$에 가까운 모든 $t \ne 0$에서 이 몫은 양수이다. 따라서 $0$에 가까운 양수 $t$에서 $I(t) > I(0)$이다. 넓이는 일차로는 바뀌지 않지만 재료가 원점에서 멀어졌다.
:::

:::exercise[무게중심이 움직이는 빠르기]
$G \subseteq \mathbb{R}^n$이 콤팩트이고 조르당 가측이며 $\operatorname{vol}(G) > 0$이라 하자. $G$의 무게중심 $c(G)$를 $k$번째 성분이 $\operatorname{vol}(G)^{-1}\int_G x_k\,dx$인 점으로 정하고 $c = c(G)$로 쓴다.

1. 변형장 $V$에 대하여 $|t|\,M_V < 1$이면 $\operatorname{vol}(T_t(G)) > 0$이고, $c(T_t(G))$의 $k$번째 성분의 $0$에서의 미분계수는
   $$
   \begin{aligned}
   &\frac{1}{\operatorname{vol}(G)}\int_G \bigl(V_k(x) \\
   &\qquad + (x_k - c_k)\operatorname{div} V(x)\bigr)\,dx
   \end{aligned}
   $$
   임을 보여라. $V_k$는 $V$의 $k$번째 성분이다.
2. $G$를 품는 어떤 열린집합에서 $V(x) = Bx + b$이면($B$는 $n \times n$ 행렬, $b \in \mathbb{R}^n$) 1의 벡터는 $V(c)$임을 보여라.
3. $n = 2$, $G = C(0, 1)$이고 $G$를 품는 어떤 열린집합에서 $V(x) = (x_1^2, 0)$일 때 1의 벡터를 구하고 $V(c)$와 견주어라.
:::

:::solution
**1.** $\operatorname{vol}(T_t(G)) = \int_G \delta(t)$이고 $\delta(t)$는 콤팩트 집합 $G$에서 연속인 양의 함수이므로 양수 $m$이 있어 $G$에서 $\delta(t) \ge m$이다([[derivative-of-a-domain-integral|영역 적분의 미분]]의 (2), [[domain-perturbation|영역의 섭동]]의 (1)의 (iii)). 따라서 이 부피는 $m\operatorname{vol}(G) > 0$ 이상이다.

$x$에서의 값이 $x_k$인 함수를 $F$라 하면 $\operatorname{div}(FV) = x_k\operatorname{div} V + V_k$이다. 영역 적분의 미분의 (2)와 (5)에 의해 분자 $\int_{T_t(G)} F$와 분모 $\operatorname{vol}(T_t(G))$는 $0$에서 미분가능하고, 미분계수는 각각 $\int_G (x_k\operatorname{div} V + V_k)$와 $\int_G \operatorname{div} V$이다. $t = 0$에서 분자는 $c_k\operatorname{vol}(G)$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해 몫의 미분계수는
$$
\begin{aligned}
&\frac{1}{\operatorname{vol}(G)}\int_G (x_k\operatorname{div} V + V_k) \\
&\quad - \frac{c_k}{\operatorname{vol}(G)}\int_G \operatorname{div} V
\end{aligned}
$$
이다. 이것이 적힌 식이다.

**2.** $G$에서 $\operatorname{div} V$는 상수 $\operatorname{tr} B$이고, $c$의 정의에 의해 $\int_G (x_k - c_k)\,dx = 0$이므로 둘째 항은 사라진다. 첫째 항은 $V_k(x) = \sum_j B_{kj}x_j + b_k$의 평균이므로 $\sum_j B_{kj}c_j + b_k = V_k(c)$이다.

**3.** 원판의 무게중심은 원점이다. $x$를 $(-x_1, x_2)$로, 또 $(x_1, -x_2)$로 바꾸어도 원판은 그대로이기 때문이다. $\operatorname{div} V = 2x_1$이므로 첫째 성분은
$$
\frac{1}{\pi}\int_G (x_1^2 + x_1 \cdot 2x_1)\,dx = \frac{3}{\pi}\int_G x_1^2\,dx
$$
이다. [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $\int_G x_1^2\,dx = \int_0^1 \rho^3\,d\rho \cdot \int_0^{2\pi} \cos^2\theta\,d\theta = \frac{\pi}{4}$이므로 첫째 성분은 $\frac34$이다. 둘째 성분은 $\frac{1}{\pi}\int_G 2x_1x_2\,dx = 0$이다. 구하는 벡터는 $(\frac34, 0)$이다.

한편 $V(c) = V(0)$은 영벡터이다. 무게중심의 자리에 있던 점은 움직이지 않지만 무게중심은 움직인다. 2의 결론은 아핀이 아닌 변형장에서는 성립하지 않을 수 있다.
:::

:::exercise[행렬식의 적분과 경계]
$G \subseteq \mathbb{R}^2$이 콤팩트이고 조르당 가측이라 하자.

1. $V$가 변형장이고 $|t|\,M_V < 1$이면
   $$
   \begin{aligned}
   &\operatorname{vol}(T_t(G)) \\
   &\ = \operatorname{vol}(G) + t\int_G \operatorname{div} V \\
   &\quad + t^2\int_G \det\,[DV]
   \end{aligned}
   $$
   임을 보여라.
2. $V$, $W$가 변형장이고 $\partial G$의 모든 점에서 $V(x) = W(x)$이면
   $$
   \int_G \det\,[DV] = \int_G \det\,[DW]
   $$
   임을 보여라.
3. $G = C(0, 1)$이고, $G$를 품는 어떤 열린집합에서 변형장 $V$의 값이
   $$
   \begin{aligned}
   V(x) = \bigl(&x_1 + x_2(1 - \lVert x \rVert^2), \\
   &x_2 - 2x_1(1 - \lVert x \rVert^2)\bigr)
   \end{aligned}
   $$
   일 때 $\int_G \det\,[DV]$를 구하라.
:::

:::solution
**1.** [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (2)에 의해 $\operatorname{vol}(T_t(G)) = \int_G \delta(t)$이다. [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 (2)에 의해 $\delta(t) = 1 + t\operatorname{div} V + t^2\det\,[DV]$이므로 적분하면 된다.

**2.** $T_t^V$와 $T_t^W$를 견준다. $t$는 $|t|\,M_V < 1$이고 $|t|\,M_W < 1$인 수이다. $U = \operatorname{Int} G$로 두자. $G$는 닫힌집합이므로 $G = U \cup \partial G$이고, $\overline{U} \subseteq G$에서 $\partial U = \overline{U} - U \subseteq \partial G$이다. 따라서 $\partial U$에서 $V = W$이고, [[domain-perturbation|영역의 섭동]]의 (3)에 의해 $T_t^V(U) = T_t^W(U)$이다. $\partial G$의 점 $x$에서는 $T_t^V(x) = x + tV(x) = T_t^W(x)$이므로 $T_t^V(\partial G) = T_t^W(\partial G)$이다. 합하면 $T_t^V(G) = T_t^W(G)$이다.

두 집합의 넓이를 1로 적어 빼면, $0$에 가까운 모든 $t$에서
$$
\begin{aligned}
0 = {}&t\int_G (\operatorname{div} V - \operatorname{div} W) \\
&+ t^2\int_G \bigl(\det\,[DV] - \det\,[DW]\bigr)
\end{aligned}
$$
이다. 오른쪽은 $t$의 다항식이고 $0$의 둘레에서 늘 $0$이므로 두 계수가 모두 $0$이다.

**3.** 단위원에서 $V(x) = x$이다. $G$를 품는 어떤 열린집합에서 $W(x) = x$인 변형장 $W$가 있다([[examples-of-domain-derivatives|영역 적분의 미분의 예]]의 (1)). $G$에서 $\det\,[DW] = 1$이므로 2에 의해 구하는 값은 $\operatorname{vol}(G) = \pi$이다. $V$의 행렬식을 직접 적분하지 않아도 된다.
:::

:::exercise[미분동형이 되는 범위]
$n = 1$이라 하자. 연속미분가능한 함수 $g : \mathbb{R} \to \mathbb{R}$는 $x \le 0$과 $x \ge 3$에서 $0$이고, 그 도함수는
$$
g'(x) = \begin{cases}
4x & (0 \le x \le \tfrac12) \\
4(1 - x) & (\tfrac12 \le x \le 1) \\
1 - x & (1 \le x \le 2) \\
x - 3 & (2 \le x \le 3)
\end{cases}
$$
이다. $V(xe_1) = g(x)e_1$로 둔다.

1. 이런 $g$가 있음을 확인하고 $M_V$를 구하라.
2. $T_t$가 $\mathbb{R}^1$에서 $\mathbb{R}^1$으로의 연속미분가능한 미분동형인 실수 $t$를 모두 구하라.
3. "$T_t$가 연속미분가능한 미분동형이면 $|t|\,M_V < 1$이다"는 참인가?
:::

:::solution
**1.** 적힌 함수는 이은 자리에서 값이 맞고 $0$과 $3$에서 $0$이므로, 구간 밖에서 $0$으로 두면 $\mathbb{R}$에서 연속이다. $g$를 $0$부터의 적분으로 정하면 연속미분가능하고 $x \le 0$에서 $0$이다. $[0, 1]$ 위의 적분은 밑변이 $1$, 높이가 $2$인 삼각형의 넓이 $1$이고, $[1, 3]$ 위의 적분은 밑변이 $2$, 높이가 $1$인 삼각형의 넓이에 음의 부호를 붙인 $-1$이므로 $x \ge 3$에서도 $g(x) = 0$이다. $|g'|$의 최댓값은 $g'(\frac12) = 2$이므로 $M_V = 2$이다.

**2.** $\varphi(x) = x + tg(x)$로 쓰면 $T_t(xe_1) = \varphi(x)e_1$이고 $\varphi'(x) = 1 + tg'(x)$이다. $g'$이 갖는 값은 $-1$ 이상 $2$ 이하이고 $g'(2) = -1$, $g'(\frac12) = 2$이다. 그러므로 모든 $x$에서 $\varphi'(x) > 0$인 것은 정확히 $1 - t > 0$이고 $1 + 2t > 0$일 때, 곧 $-\frac12 < t < 1$일 때이다.

$-\frac12 < t < 1$이라 하자. $\varphi$는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이므로 단사이다. $[0, 3]$의 밖에서 $\varphi(x) = x$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 전사이다. $DT_t$가 모든 점에서 가역이므로 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (ii)에 의해 $T_t$는 연속미분가능한 미분동형이다.

$t = 1$이면 $\varphi'(2) = 0$이고 $t = -\frac12$이면 $\varphi'(\frac12) = 0$이다. 미분동형의 전미분은 가역이어야 하므로(같은 항목의 (1)) 미분동형이 아니다.

$t > 1$이면 $\varphi'(2) < 0$이고, $t < -\frac12$이면 $\varphi'(\frac12) < 0$이다. 그 점을 $p$라 하면 $0 < a < p < b < 3$이고 $\varphi(a) > \varphi(b)$인 $a$, $b$가 있다. $\varphi(0) = 0$, $\varphi(3) = 3$이다. $\varphi(a) \le 3$이면 $\varphi(b) < \varphi(a) \le \varphi(3)$이므로 값 $\varphi(a)$를 갖는 점이 $[b, 3]$에도 있다. $\varphi(a) > 3$이면 $\varphi(0) < 3 < \varphi(a)$이므로 값 $3$을 갖는 점이 $(0, a)$에 있고, $3$에서도 값이 $3$이다. 어느 경우에나 $\varphi$는 단사가 아니다.

따라서 답은 $-\frac12 < t < 1$이다.

**3.** 거짓이다. $|t|\,M_V < 1$은 $|t| < \frac12$이라는 뜻인데, 예를 들어 $t = \frac34$에서도 $T_t$는 미분동형이다. $M_V$는 $V$가 늘리는 정도와 줄이는 정도를 가리지 않고 재므로, 이 조건은 충분하지만 필요하지는 않다.
:::

:::exercise[가장 오른쪽 점의 자리]
$\mathcal{A}$를 $\mathbb{R}^2$의 공집합이 아닌 유계 열린집합 전체의 집합이라 하고, $\Omega \in \mathcal{A}$에서 $J(\Omega) = \sup\,\{x_1 : x \in \Omega\}$로 둔다.

1. $|t|\,M_V < 1$이면 $J(T_t(\Omega))$는 $x \in \overline{\Omega}$에서 $x_1 + tV_1(x)$가 갖는 가장 큰 값임을 보여라. $V_1$은 $V$의 첫째 성분이다.
2. $\Omega = B(0, 1)$이면 모든 변형장 $V$에서 $\mathrm{d}J(\Omega)[V]$가 있고 그 값은 $V_1(e_1)$임을 보여라.
3. $\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $\overline{\Omega}$를 품는 어떤 열린집합에서 $V(x) = (x_2, 0)$이라 하자. $\mathrm{d}J(\Omega)[V]$가 없음을 보여라. 2의 증명에서 무엇이 무너지는가?
:::

:::solution
**1.** [[domain-perturbation|영역의 섭동]]의 (2)의 (i)에 의해 $\overline{T_t(\Omega)} = T_t(\overline{\Omega})$이다. 좌표를 주는 함수는 연속이므로 $T_t(\Omega)$에서의 상한은 폐포에서의 상한과 같다. $\overline{\Omega}$는 콤팩트이고 공집합이 아니므로 연속함수 $x_1 + tV_1(x)$는 거기서 최댓값을 갖는다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). 이 최댓값이 $T_t(\overline{\Omega})$에서의 첫째 좌표의 상한이다.

**2.** $J(\Omega) = 1$이다. $S$를 $\lVert V(x) \rVert$의 최댓값이라 하고, $t$마다 $\overline{\Omega} = C(0, 1)$에서 $x_1 + tV_1(x)$가 최댓값을 갖는 점을 아무 점이나 $x$라 하자. $e_1 \in C(0, 1)$에서의 값과 견주면
$$
x_1 + tV_1(x) \ge 1 + tV_1(e_1)
$$
이므로 $x_1 \ge 1 - 2|t|S$이다. $\lVert x \rVert \le 1$이므로
$$
\begin{aligned}
\lVert x - e_1 \rVert^2 &= \lVert x \rVert^2 - 2x_1 + 1 \\
&\le 2 - 2x_1 \le 4|t|S
\end{aligned}
$$
이다. 곧 최댓값을 갖는 점은 모두 $e_1$에서 $2\sqrt{|t|S}$ 안에 있다.

또 $x_1 \le 1$이므로
$$
\begin{aligned}
tV_1(e_1) &\le J(T_t(\Omega)) - 1 \\
&\le tV_1(x)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&|J(T_t(\Omega)) - 1 - tV_1(e_1)| \\
&\quad \le |t|\,|V_1(x) - V_1(e_1)|
\end{aligned}
$$
이다. $V_1$은 $e_1$에서 연속이므로, 모든 양수 $\varepsilon$에 대하여 양수 $\eta$가 있어 $\lVert x - e_1 \rVert < \eta$이면 $|V_1(x) - V_1(e_1)| \le \varepsilon$이다. $2\sqrt{|t|S} < \eta$인 모든 $t$에서 위의 오른쪽은 $\varepsilon|t|$ 이하이다. 이것이 $\mathrm{d}J(\Omega)[V] = V_1(e_1)$이라는 뜻이다.

**3.** $J(\Omega) = 1$이고, 1에 의해 $0$에 가까운 $t$에서 $J(T_t(\Omega))$는 $0 \le x_1 \le 1$, $0 \le x_2 \le 1$에서 $x_1 + tx_2$의 최댓값이다. 이 값은 $t \ge 0$이면 $1 + t$, $t < 0$이면 $1$이다. 몫 $(J(T_t(\Omega)) - 1)/t$는 $t > 0$에서 $1$이고 $t < 0$에서 $0$이므로 극한이 없다.

2에서는 $t = 0$일 때 최댓값을 갖는 점이 $e_1$ 하나뿐이어서 작은 $t$의 최댓값을 갖는 점이 모두 그 가까이에 있었다. 정사각형에서는 오른쪽 변의 모든 점이 $x_1$의 최댓값을 갖는다. 그래서 $t$의 부호에 따라 변의 위 끝이나 아래 끝이 뽑히고, 그 두 점에서 $V_1$의 값이 다르다.
:::

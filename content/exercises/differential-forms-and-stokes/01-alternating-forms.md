---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[ℝ⁴ 의 쐐기곱의 계수와 값]
$\mathbb{R}^4$에서
$$
\begin{aligned}
\alpha &= dx_1 - 2\,dx_3, \\
\beta &= dx_1 \wedge dx_2 + 3\,dx_2 \wedge dx_4 \\
&\quad + dx_3 \wedge dx_4
\end{aligned}
$$
라 하자.

1. $\alpha \wedge \beta$를 $dx_I$들의 일차결합으로 적어라.
2. $v_1 = (1, 0, 1, 0)$, $v_2 = (0, 1, 0, 1)$, $v_3 = (1, 1, 0, 0)$일 때 $(\alpha \wedge \beta)(v_1, v_2, v_3)$을 두 가지 방법으로 구하라. 하나는 1의 식을 쓰고, 다른 하나는 $\alpha$와 $\beta$의 값만 쓴다.
:::

:::solution
**1.** [[wedge-product|쐐기곱]]의 (4)로 펼치고 (7)의 (i)로 $dx_I$의 곱을 정리한다. 번호가 겹치는 곱은 $0$이므로 남는 것은
$$
\begin{aligned}
&dx_1 \wedge 3\,dx_2 \wedge dx_4, \\
&dx_1 \wedge dx_3 \wedge dx_4, \\
&-2\,dx_3 \wedge dx_1 \wedge dx_2, \\
&-6\,dx_3 \wedge dx_2 \wedge dx_4
\end{aligned}
$$
이다. 역전의 수는 $\operatorname{inv}(\{3\}, \{1, 2\}) = 2$, $\operatorname{inv}(\{3\}, \{2, 4\}) = 1$이고 앞의 두 곱에서는 $0$이다. 따라서
$$
\begin{aligned}
\alpha \wedge \beta
&= -2\,dx_1 \wedge dx_2 \wedge dx_3 \\
&\quad + 3\,dx_1 \wedge dx_2 \wedge dx_4 \\
&\quad + dx_1 \wedge dx_3 \wedge dx_4 \\
&\quad + 6\,dx_2 \wedge dx_3 \wedge dx_4
\end{aligned}
$$
이다.

**2.** *1의 식으로.* [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (1)과 (2)에 의해, $I = \{i_1 < i_2 < i_3\}$이면 $dx_I(v_1, v_2, v_3)$은 $q$번째 열이 $v_q$인 $4 \times 3$ 행렬에서 $i_1$, $i_2$, $i_3$번째 행만 남긴 행렬의 행렬식이다. 그 행렬은
$$
\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
이고, $I$가 $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$일 때의 행렬식은 차례로 $-1$, $-1$, $1$, $1$이다. 따라서 값은
$$
(-2)(-1) + 3(-1) + 1 + 6 = 6
$$
이다.

*$\alpha$와 $\beta$의 값으로.* 쐐기곱의 (6)의 (ii)에 의해
$$
\begin{aligned}
&(\alpha \wedge \beta)(v_1, v_2, v_3) \\
&\quad = \alpha(v_1)\,\beta(v_2, v_3) \\
&\qquad - \alpha(v_2)\,\beta(v_1, v_3) \\
&\qquad + \alpha(v_3)\,\beta(v_1, v_2)
\end{aligned}
$$
이다. $\alpha(v_1) = 1 - 2 = -1$, $\alpha(v_2) = 0$, $\alpha(v_3) = 1$이다. 쐐기곱의 (6)의 (i)에 의해 $(dx_i \wedge dx_j)(v, w) = v_iw_j - w_iv_j$이므로
$$
\begin{aligned}
\beta(v_2, v_3) &= -1 + 3 \cdot (-1) + 0 = -4, \\
\beta(v_1, v_2) &= 1 + 3 \cdot 0 + 1 = 2
\end{aligned}
$$
이다. 값은 $(-1)(-4) - 0 + 1 \cdot 2 = 6$이고, 앞의 값과 같다.
:::

:::exercise[평면을 공간에 넣는 사상으로 당기기]
선형사상 $T : \mathbb{R}^2 \to \mathbb{R}^3$이 $T(y) = (y_1 + 2y_2,\ -y_1 + y_2,\ 3y_1)$로 정해져 있다. $\mathbb{R}^2$의 형식은 $dy_1$, $dy_2$로 쓴다.

1. $\alpha = 2\,dx_1 \wedge dx_2 - dx_1 \wedge dx_3 + dx_2 \wedge dx_3$일 때 $T^*\alpha$를 구하라.
2. $T^*\alpha = 0$인 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^3)$를 모두 구하라.
3. $a \in \mathbb{R}^3$이고 $T^*({\operatorname{fl}_a}) = 0$이면 $a \in \operatorname{Ran} T$임을 2로 보여라.
:::

:::solution
**1.** [[pullback-of-an-alternating-form|교대형식의 당김]]의 (4)의 첫째 식에 의해
$$
\begin{aligned}
T^*dx_1 &= dy_1 + 2\,dy_2, \\
T^*dx_2 &= -dy_1 + dy_2, \\
T^*dx_3 &= 3\,dy_1
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 $T^*(dx_i \wedge dx_j) = T^*dx_i \wedge T^*dx_j$이고, $dy_1 \wedge dy_1 = dy_2 \wedge dy_2 = 0$, $dy_2 \wedge dy_1 = -dy_1 \wedge dy_2$([[wedge-product-properties|쐐기곱의 성질]]의 (2), (3))이므로
$$
\begin{aligned}
T^*(dx_1 \wedge dx_2) &= 3\,dy_1 \wedge dy_2, \\
T^*(dx_1 \wedge dx_3) &= -6\,dy_1 \wedge dy_2, \\
T^*(dx_2 \wedge dx_3) &= -3\,dy_1 \wedge dy_2
\end{aligned}
$$
이다. 당김은 일차결합을 지키므로(교대형식의 당김의 (1)의 (ii))
$$
\begin{aligned}
T^*\alpha &= (2 \cdot 3 + 6 - 3)\,dy_1 \wedge dy_2 \\
&= 9\,dy_1 \wedge dy_2
\end{aligned}
$$
이다.

**2.** [[basis-of-alternating-forms|교대형식의 기저]]의 (5)에 의해 $\alpha$는 실수 $p$, $q$, $r$로 $p\,dx_1 \wedge dx_2 + q\,dx_1 \wedge dx_3 + r\,dx_2 \wedge dx_3$ 꼴로 꼭 한 가지로 쓰인다. 1의 계산에 의해
$$
T^*\alpha = 3(p - 2q - r)\,dy_1 \wedge dy_2
$$
이고 $dy_1 \wedge dy_2 \ne 0$이다. 따라서 $T^*\alpha = 0$인 것은 정확히 $r = p - 2q$일 때이고, 그런 $\alpha$는 정확히
$$
\begin{aligned}
&p\,(dx_1 \wedge dx_2 + dx_2 \wedge dx_3) \\
&\quad + q\,(dx_1 \wedge dx_3 - 2\,dx_2 \wedge dx_3)
\end{aligned}
$$
($p$, $q$는 실수)이다.

**3.** [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (i)에 의해 ${\operatorname{fl}_a}$는 $p = a_3$, $q = -a_2$, $r = a_1$인 $\alpha$이다. 2에 의해 $a_1 = a_3 + 2a_2$, 곧
$$
a = (2a_2 + a_3,\ a_2,\ a_3)
$$
이다. $y_1 = \tfrac{1}{3}a_3$, $y_2 = a_2 + \tfrac{1}{3}a_3$으로 두면 $y_1 + 2y_2 = 2a_2 + a_3$, $-y_1 + y_2 = a_2$, $3y_1 = a_3$이므로 $T(y) = a$이다. 따라서 $a \in \operatorname{Ran} T$이다.
:::

:::exercise[매개변수가 든 세 벡터와 코시–비네 공식]
실수 $t$에 대하여 $\mathbb{R}^4$의 벡터
$$
\begin{gathered}
b_1 = (1, 0, 1, 0), \quad b_2 = (0, 1, 0, 1), \\
b_3 = (t, 1, 0, 0)
\end{gathered}
$$
을 차례로 열로 갖는 $4 \times 3$ 행렬을 $B$라 하자.

1. $\det(B^TB)$를 $t$의 식으로 구하라.
2. 열 $b_1, b_2, b_3$이 모든 $t$에서 일차독립임을 보이고, $\det(B^TB)$의 가장 작은 값을 구하라.
:::

:::solution
**1.** $B$에서 한 행을 지운 네 개의 $3 \times 3$ 행렬의 행렬식을 구한다. 남긴 행의 번호의 집합이 $I$일 때 [[cauchy-binet-formula|코시–비네 공식]]의 $B^I$의 행렬식은
$$
\begin{aligned}
\det B^{\{1, 2, 3\}} &= -t, \\
\det B^{\{1, 2, 4\}} &= -1, \\
\det B^{\{1, 3, 4\}} &= t, \\
\det B^{\{2, 3, 4\}} &= 1
\end{aligned}
$$
이다. 그 항목의 (3)에 의해
$$
\begin{aligned}
\det(B^TB) &= t^2 + 1 + t^2 + 1 \\
&= 2t^2 + 2
\end{aligned}
$$
이다. 직접 곱해 보아도
$$
B^TB = \begin{pmatrix} 2 & 0 & t \\ 0 & 2 & 1 \\ t & 1 & t^2 + 1 \end{pmatrix}
$$
의 행렬식은 $2\bigl(2(t^2 + 1) - 1\bigr) + t(0 - 2t) = 2t^2 + 2$이다.

**2.** 모든 $t$에서 $2t^2 + 2 \ge 2 > 0$이다. 코시–비네 공식의 (3)에 의해 $B$의 열이 일차종속이면 $\det(B^TB) = 0$이어야 하므로, 열은 모든 $t$에서 일차독립이다. $t = 0$에서 값이 $2$이므로 가장 작은 값은 $2$이다.
:::

:::exercise[1-교대형식과 곱해 0 이 되는 교대형식]
$n$과 $k$가 자연수이고 $\xi \in \operatorname{Alt}^1(\mathbb{R}^n)$, $\xi \ne 0$이며 $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이라 하자.

1. $\xi(u) = 1$인 $u \in \mathbb{R}^n$이 있음을 보이고, 그런 $u$에서
   $$
   \alpha = u \lrcorner (\xi \wedge \alpha) + \xi \wedge (u \lrcorner \alpha)
   $$
   임을 보여라.
2. $\xi \wedge \alpha = 0$인 것은 정확히 $\alpha = \xi \wedge \beta$인 $\beta \in \operatorname{Alt}^{k-1}(\mathbb{R}^n)$이 있을 때임을 보여라.
:::

:::solution
**1.** $\xi \ne 0$이므로 $\xi(w) \ne 0$인 $w \in \mathbb{R}^n$이 있다. $\xi$는 선형사상이므로([[alternating-form|교대형식]]의 (6)) $u = \xi(w)^{-1}w$로 두면 $\xi(u) = 1$이다.

$\xi$는 $1$-교대형식이고 $\alpha$는 $k \ge 1$인 $k$-교대형식이므로 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)의 (i)을 쓸 수 있다. $u \lrcorner \xi = \xi(u) = 1$이므로
$$
\begin{aligned}
u \lrcorner (\xi \wedge \alpha)
&= (u \lrcorner \xi) \wedge \alpha - \xi \wedge (u \lrcorner \alpha) \\
&= \alpha - \xi \wedge (u \lrcorner \alpha)
\end{aligned}
$$
이다. 둘째 등호는 $0$-교대형식과의 곱이 실수배라는 것([[wedge-product|쐐기곱]]의 (5))이다. $\xi \wedge (u \lrcorner \alpha)$를 옮기면 된다.

**2.** $\xi \wedge \alpha = 0$이면 1에서 $\alpha = \xi \wedge (u \lrcorner \alpha)$이고, $u \lrcorner \alpha \in \operatorname{Alt}^{k-1}(\mathbb{R}^n)$이므로(같은 항목의 (1)) $\beta = u \lrcorner \alpha$로 두면 된다.

거꾸로 $\alpha = \xi \wedge \beta$이면 [[wedge-product-properties|쐐기곱의 성질]]의 (1)과 (3)에 의해
$$
\begin{aligned}
\xi \wedge \alpha &= (\xi \wedge \xi) \wedge \beta \\
&= 0 \wedge \beta = 0
\end{aligned}
$$
이다. $\xi \wedge \xi = 0$은 $1$이 홀수라는 데서 나온다.
:::

:::exercise[1-교대형식 둘의 곱인지 제곱으로 판정하기]
$n$이 자연수이고 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^n)$이라 하자.

1. $u \in \mathbb{R}^n$이면 $u \lrcorner (\alpha \wedge \alpha) = 2\,(u \lrcorner \alpha) \wedge \alpha$임을 보여라.
2. $\alpha = \xi \wedge \eta$인 $\xi, \eta \in \operatorname{Alt}^1(\mathbb{R}^n)$이 있는 것은 정확히 $\alpha \wedge \alpha = 0$일 때임을 보여라.
3. $n \le 3$이면 $\operatorname{Alt}^2(\mathbb{R}^n)$의 모든 원소가 $1$-교대형식 둘의 곱임을 보여라.
:::

:::solution
**1.** [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)의 (i)을 $k = l = 2$에 쓰면
$$
\begin{aligned}
u \lrcorner (\alpha \wedge \alpha)
&= (u \lrcorner \alpha) \wedge \alpha \\
&\quad + \alpha \wedge (u \lrcorner \alpha)
\end{aligned}
$$
이다. $\alpha$가 $2$-교대형식이므로 [[wedge-product-properties|쐐기곱의 성질]]의 (2)에 의해 $\alpha \wedge (u \lrcorner \alpha) = (u \lrcorner \alpha) \wedge \alpha$이다.

**2.** *곱이면 제곱이 $0$이다.* $\alpha = \xi \wedge \eta$이면 쐐기곱의 성질의 (5)에 의해 $\alpha \wedge \alpha = \xi \wedge \eta \wedge \xi \wedge \eta$이고, 같은 $1$-교대형식이 두 번 나오므로 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (3)의 (ii)에 의해 $0$이다.

*제곱이 $0$이면 곱이다.* $\alpha = 0$이면 $\xi = \eta = 0$으로 둔다. $\alpha \ne 0$이면 $\alpha(u, w) \ne 0$인 $u, w \in \mathbb{R}^n$이 있다. $\xi = u \lrcorner \alpha$로 두면 $\xi \in \operatorname{Alt}^1(\mathbb{R}^n)$이고 $\xi(w) = \alpha(u, w) \ne 0$이므로 $\xi \ne 0$이다. 1에 의해
$$
2\,\xi \wedge \alpha = u \lrcorner (\alpha \wedge \alpha) = 0
$$
이므로 $\xi \wedge \alpha = 0$이다. 앞 문제 '1-교대형식과 곱해 0 이 되는 교대형식'의 2를 $k = 2$에 쓰면 $\alpha = \xi \wedge \eta$인 $\eta \in \operatorname{Alt}^1(\mathbb{R}^n)$이 있다.

**3.** $n \le 3$이면 $2 + 2 > n$이므로 [[wedge-product|쐐기곱]]의 (2)에 의해 $\alpha \wedge \alpha = 0$이다. 2를 쓰면 된다.
:::

:::exercise[1-교대형식 둘의 곱으로 나누기]
1. $\mathbb{R}^3$에서
   $$
   \begin{aligned}
   \alpha &= dx_1 \wedge dx_2 + 2\,dx_1 \wedge dx_3 \\
   &\quad + 3\,dx_2 \wedge dx_3
   \end{aligned}
   $$
   을 $1$-교대형식 둘의 곱으로 적어라.
2. 실수 $t$에 대하여 $\mathbb{R}^4$에서
   $$
   \begin{aligned}
   \alpha_t &= dx_1 \wedge dx_2 + t\,dx_1 \wedge dx_3 \\
   &\quad + dx_2 \wedge dx_4 + 2\,dx_3 \wedge dx_4
   \end{aligned}
   $$
   라 하자. $\alpha_t$가 $1$-교대형식 둘의 곱인 $t$를 모두 구하고, 그때 그런 곱을 하나 적어라.
:::

:::solution
앞의 두 문제의 풀이를 그대로 따른다. $\xi = u \lrcorner \alpha \ne 0$이고 $\xi(w) = 1$이며 $\xi \wedge \alpha = 0$이면 $\alpha = \xi \wedge (w \lrcorner \alpha)$이다('1-교대형식과 곱해 0 이 되는 교대형식'의 1). 끼워 넣기의 계산에는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)의 (i)에서 나오는 $u \lrcorner (dx_i \wedge dx_j) = u_i\,dx_j - u_j\,dx_i$를 쓴다.

**1.** $\alpha \wedge \alpha = 0$이다(앞 문제의 3). $u = e_1$이면 $\xi = e_1 \lrcorner \alpha = dx_2 + 2\,dx_3$이고, 앞 문제의 1에 의해 $\xi \wedge \alpha = 0$이다. $w = e_2$이면 $\xi(e_2) = 1$이고 $e_2 \lrcorner \alpha = -dx_1 + 3\,dx_3$이다. 따라서
$$
\alpha = (dx_2 + 2\,dx_3) \wedge (-dx_1 + 3\,dx_3)
$$
이다. 펼치면 $dx_1 \wedge dx_2 + 3\,dx_2 \wedge dx_3 + 2\,dx_1 \wedge dx_3$이 되어 맞다.

**2.** $\omega = dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4$라 하자. $\alpha_t \wedge \alpha_t$를 펼치면 번호가 겹치지 않는 항만 남고([[wedge-product|쐐기곱]]의 (7)의 (i)), $2$-교대형식끼리는 순서를 바꾸어도 같으므로([[wedge-product-properties|쐐기곱의 성질]]의 (2))
$$
\begin{aligned}
&\alpha_t \wedge \alpha_t \\
&\ = 4\,(dx_1 \wedge dx_2) \wedge (dx_3 \wedge dx_4) \\
&\quad + 2t\,(dx_1 \wedge dx_3) \wedge (dx_2 \wedge dx_4) \\
&\ = (4 - 2t)\,\omega
\end{aligned}
$$
이다. 둘째 곱의 부호는 $\operatorname{inv}(\{1, 3\}, \{2, 4\}) = 1$이어서 $-1$이다. $\omega \ne 0$이므로 앞 문제의 2에 의해 $\alpha_t$가 $1$-교대형식 둘의 곱인 것은 정확히 $t = 2$일 때이다.

$t = 2$일 때 $\xi = e_1 \lrcorner \alpha_2 = dx_2 + 2\,dx_3$, $\xi(e_2) = 1$, $e_2 \lrcorner \alpha_2 = -dx_1 + dx_4$이므로
$$
\alpha_2 = (dx_2 + 2\,dx_3) \wedge (-dx_1 + dx_4)
$$
이다. 펼치면 $dx_1 \wedge dx_2 + dx_2 \wedge dx_4 + 2\,dx_1 \wedge dx_3 + 2\,dx_3 \wedge dx_4$가 되어 맞다.
:::

:::exercise[곱 두 개의 합으로 쓸 수 없는 2-교대형식]
$\mathbb{R}^6$에서
$$
\begin{aligned}
\omega &= dx_1 \wedge dx_2 + dx_3 \wedge dx_4 \\
&\quad + dx_5 \wedge dx_6
\end{aligned}
$$
이라 하자.

1. $\omega \wedge \omega \wedge \omega = 6\,dx_1 \wedge \cdots \wedge dx_6$임을 보여라.
2. $\xi_1, \eta_1, \xi_2, \eta_2 \in \operatorname{Alt}^1(\mathbb{R}^6)$을 어떻게 잡아도 $\omega = \xi_1 \wedge \eta_1 + \xi_2 \wedge \eta_2$가 아님을 보여라.
:::

:::solution
[[wedge-product-properties|쐐기곱의 성질]]의 (2)에 의해 $2$-교대형식끼리의 쐐기곱은 순서를 바꾸어도 같고, (1)에 의해 묶는 방법에 무관하다. 또 $\xi, \eta \in \operatorname{Alt}^1(\mathbb{R}^6)$이면 $(\xi \wedge \eta) \wedge (\xi \wedge \eta) = 0$이다. 같은 $1$-교대형식이 두 번 나오는 곱이기 때문이다([[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (3)의 (ii)).

**1.** $\gamma_1 = dx_1 \wedge dx_2$, $\gamma_2 = dx_3 \wedge dx_4$, $\gamma_3 = dx_5 \wedge dx_6$이라 하자. $\gamma_i \wedge \gamma_i = 0$이므로
$$
\begin{aligned}
\omega \wedge \omega
&= 2\,\gamma_1 \wedge \gamma_2 + 2\,\gamma_1 \wedge \gamma_3 \\
&\quad + 2\,\gamma_2 \wedge \gamma_3
\end{aligned}
$$
이다. 여기에 $\omega = \gamma_1 + \gamma_2 + \gamma_3$을 곱하면 각 항에서 빠진 $\gamma_i$를 곱한 것만 남으므로
$$
\begin{aligned}
\omega \wedge \omega \wedge \omega
&= (2 + 2 + 2)\,\gamma_1 \wedge \gamma_2 \wedge \gamma_3 \\
&= 6\,dx_1 \wedge \cdots \wedge dx_6
\end{aligned}
$$
이다. 마지막 등호는 쐐기곱의 성질의 (5)이다.

**2.** $\omega = \sigma + \tau$, $\sigma = \xi_1 \wedge \eta_1$, $\tau = \xi_2 \wedge \eta_2$라 하자. $\sigma \wedge \sigma = 0$, $\tau \wedge \tau = 0$이므로 $\omega \wedge \omega = 2\,\sigma \wedge \tau$이고
$$
\begin{aligned}
&\omega \wedge \omega \wedge \omega \\
&\ = 2\,\sigma \wedge \tau \wedge \sigma + 2\,\sigma \wedge \tau \wedge \tau \\
&\ = 2\,(\sigma \wedge \sigma) \wedge \tau \\
&\qquad + 2\,\sigma \wedge (\tau \wedge \tau) = 0
\end{aligned}
$$
이다. 그러나 [[basis-of-alternating-forms|교대형식의 기저]]의 (5)에 의해 $dx_1 \wedge \cdots \wedge dx_6 \ne 0$이므로 1과 어긋난다.
:::

:::exercise[교대형식에 관한 틀린 주장 셋]
다음 주장은 모두 거짓이다. 각각 반례를 들어라.

1. $n$이 자연수이고 $\omega, \alpha \in \operatorname{Alt}^2(\mathbb{R}^n)$, $\omega \ne 0$, $\omega \wedge \alpha = 0$이면 $\alpha = \omega \wedge \beta$인 $\beta \in \operatorname{Alt}^0(\mathbb{R}^n)$이 있다.
2. $T : \mathbb{R}^2 \to \mathbb{R}^3$이 단사인 선형사상이고 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^3)$, $T^*\alpha = 0$이면 $\alpha = 0$이다.
3. $\alpha, \beta \in \operatorname{Alt}^1(\mathbb{R}^3)$, $u \in \mathbb{R}^3$이고 $u \lrcorner (\alpha \wedge \beta) = 0$이면 $\alpha(u) = 0$이고 $\beta(u) = 0$이다.
:::

:::solution
**1.** $n = 4$, $\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$, $\alpha = dx_1 \wedge dx_3$으로 둔다. $\alpha$는 $\omega$의 두 항 모두와 번호가 겹치므로 [[wedge-product|쐐기곱]]의 (7)의 (i)에 의해 $\omega \wedge \alpha = 0$이다. $\beta$가 $0$-교대형식, 곧 실수이면 쐐기곱의 (5)에 의해 $\omega \wedge \beta = \beta\omega$이고 그 $dx_1 \wedge dx_3$의 계수는 $0$이다. $\alpha$의 그 계수는 $1$이므로 [[basis-of-alternating-forms|교대형식의 기저]]의 (5)에 의해 $\alpha \ne \omega \wedge \beta$이다. $\omega$가 $0$이 아닌 $1$-교대형식일 때는 '1-교대형식과 곱해 0 이 되는 교대형식'의 2가 이런 $\beta$를 준다.

**2.** $T(y) = (y_1, y_2, 0)$, $\alpha = dx_1 \wedge dx_3$으로 둔다. $T(y) = 0$이면 $y = 0$이므로 $T$는 단사이다. [[pullback-of-an-alternating-form|교대형식의 당김]]의 (4)에 의해 $T^*dx_3 = 0$이므로, (2)에 의해 $T^*\alpha = T^*dx_1 \wedge 0 = 0$이다. 그러나 $\alpha \ne 0$이다.

**3.** $\alpha = \beta = dx_1$, $u = e_1$로 둔다. [[wedge-product-properties|쐐기곱의 성질]]의 (3)에 의해 $\alpha \wedge \beta = 0$이므로 $u \lrcorner (\alpha \wedge \beta) = 0$이지만 $\alpha(u) = 1 \ne 0$이다.

$\alpha$, $\beta$가 일차독립이라는 가정을 더하면 3은 참이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)의 (i)에 의해 $u \lrcorner (\alpha \wedge \beta) = \alpha(u)\,\beta - \beta(u)\,\alpha$이므로, 이것이 $0$이면 두 계수가 모두 $0$이다.
:::

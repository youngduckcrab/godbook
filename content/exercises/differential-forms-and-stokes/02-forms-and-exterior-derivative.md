---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[ℝ⁴ 의 2-형식을 두 번 외미분하기]
$\mathbb{R}^4$에서
$$
\begin{aligned}
\omega &= x_1x_4\,dx_2 \wedge dx_3 \\
&\quad - x_2x_3\,dx_1 \wedge dx_4
\end{aligned}
$$
라 하자. $d\omega$를 $dx_I$들로 적고, $d(d\omega) = 0$임을 계산으로 확인하라.
:::

:::solution
[[exterior-derivative|외미분]]의 정의에 의해
$$
\begin{aligned}
d\omega &= (x_4\,dx_1 + x_1\,dx_4) \\
&\qquad \wedge dx_2 \wedge dx_3 \\
&\quad - (x_3\,dx_2 + x_2\,dx_3) \\
&\qquad \wedge dx_1 \wedge dx_4
\end{aligned}
$$
이다. [[wedge-product|쐐기곱]]의 (7)의 (i)로 번호를 크기순으로 늘어놓는다. $\operatorname{inv}(\{4\}, \{2, 3\}) = 2$이고 $\operatorname{inv}(\{2\}, \{1, 4\}) = \operatorname{inv}(\{3\}, \{1, 4\}) = 1$이므로
$$
\begin{aligned}
d\omega &= x_4\,dx_1 \wedge dx_2 \wedge dx_3 \\
&\quad + x_3\,dx_1 \wedge dx_2 \wedge dx_4 \\
&\quad + x_2\,dx_1 \wedge dx_3 \wedge dx_4 \\
&\quad + x_1\,dx_2 \wedge dx_3 \wedge dx_4
\end{aligned}
$$
이다.

한 번 더 외미분하면, 네 항에서 차례로
$$
\begin{aligned}
&dx_4 \wedge dx_1 \wedge dx_2 \wedge dx_3, \\
&dx_3 \wedge dx_1 \wedge dx_2 \wedge dx_4, \\
&dx_2 \wedge dx_1 \wedge dx_3 \wedge dx_4, \\
&dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4
\end{aligned}
$$
가 나온다. 첫째 자리의 번호보다 작은 번호의 개수가 차례로 $3$, $2$, $1$, $0$이므로 이들은 $dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4$의 $-1$, $1$, $-1$, $1$배이다. 합은 $0$이고, [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (2)와 맞는다.
:::

:::exercise[당긴 뒤 외미분하기와 외미분한 뒤 당기기]
$\varphi : \mathbb{R}^3 \to \mathbb{R}^3$이 $\varphi(y) = (y_1y_2,\ y_2y_3,\ y_3y_1)$이고 $\omega = x_3\,dx_1 \wedge dx_2$라 하자. $\varphi^*\omega$, $d(\varphi^*\omega)$, $\varphi^*(d\omega)$를 각각 따로 계산하고, 뒤의 둘이 같은지 확인하라.
:::

:::solution
*$\varphi^*\omega$.* [[pullback-of-a-form|형식의 당김]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\varphi^*\omega
&= y_1y_3\,(y_2\,dy_1 + y_1\,dy_2) \\
&\qquad \wedge (y_3\,dy_2 + y_2\,dy_3) \\
&= y_1y_2y_3^2\,dy_1 \wedge dy_2 \\
&\quad + y_1y_2^2y_3\,dy_1 \wedge dy_3 \\
&\quad + y_1^2y_2y_3\,dy_2 \wedge dy_3
\end{aligned}
$$
이다.

*$d(\varphi^*\omega)$.* [[exterior-derivative|외미분]]의 (2)의 (ii)에 의해 $dy_1 \wedge dy_2 \wedge dy_3$의 계수는
$$
\begin{aligned}
&\partial_1(y_1^2y_2y_3) - \partial_2(y_1y_2^2y_3) \\
&\qquad + \partial_3(y_1y_2y_3^2) \\
&\quad = 2y_1y_2y_3 - 2y_1y_2y_3 + 2y_1y_2y_3 \\
&\quad = 2y_1y_2y_3
\end{aligned}
$$
이다.

*$\varphi^*(d\omega)$.* $d\omega = dx_3 \wedge dx_1 \wedge dx_2 = dx_1 \wedge dx_2 \wedge dx_3$이다. 형식의 당김의 (5)에 의해 $\varphi^*(d\omega) = \det[D\varphi]\,dy_1 \wedge dy_2 \wedge dy_3$이고
$$
\begin{aligned}
&\det[D\varphi(y)] \\
&\ = \det \begin{pmatrix} y_2 & y_1 & 0 \\ 0 & y_3 & y_2 \\ y_3 & 0 & y_1 \end{pmatrix} \\
&\ = y_2 \cdot y_3y_1 - y_1(0 - y_2y_3) \\
&\ = 2y_1y_2y_3
\end{aligned}
$$
이다. 따라서 $d(\varphi^*\omega) = \varphi^*(d\omega) = 2y_1y_2y_3\,dy_1 \wedge dy_2 \wedge dy_3$이다. $\varphi$의 성분은 다항식이어서 두 번 연속미분가능하므로 이것은 [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)와 맞는다.
:::

:::exercise[함수배한 그래디언트의 컬]
$U$가 $\mathbb{R}^3$의 열린집합이고 $g, h : U \to \mathbb{R}$라 하자.

1. $g$가 연속미분가능하고 $h$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &\operatorname{curl}(g\operatorname{grad} h) \\
   &\quad = \operatorname{grad} g \times \operatorname{grad} h
   \end{aligned}
   $$
   임을 $1$-형식 $g\,dh$를 외미분해 보여라.
2. $g$와 $h$가 모두 두 번 연속미분가능하면 $\operatorname{div}(\operatorname{grad} g \times \operatorname{grad} h) = 0$임을 형식으로 보여라.
3. $\mathbb{R}^3$에서 $g(x) = x_1x_2$, $h(x) = x_1 + x_3^2$일 때 1의 오른쪽을 구하고 2를 확인하라.
:::

:::solution
[[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (2)에 의해 $dg = {\operatorname{wk}_{\operatorname{grad} g}}$, $dh = {\operatorname{wk}_{\operatorname{grad} h}}$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (iii)을 점마다 쓰면
$$
dg \wedge dh = {\operatorname{fl}_{\operatorname{grad} g \times \operatorname{grad} h}} \qquad (*)
$$
이다.

**1.** $h$가 두 번 연속미분가능하므로 $g\,dh$는 연속미분가능하고, [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (4)를 $k = 1$에 쓰면 $d(g\,dh) = dg \wedge dh$이다. 한편 $g\,dh = {\operatorname{wk}_{g\operatorname{grad} h}}$이므로(벡터장과 형식의 (1)의 (iii)) 벡터장과 형식의 (4)에 의해 $d(g\,dh) = {\operatorname{fl}_{\operatorname{curl}(g\operatorname{grad} h)}}$이다. $(*)$와 견주면 두 벡터장의 유량 형식이 같고, 유량 형식은 벡터장을 하나로 정하므로(벡터장과 형식의 (1)의 (i)) 두 벡터장이 같다.

**2.** $g$와 $h$가 두 번 연속미분가능하므로 $dg$와 $dh$는 연속미분가능하고 $d(dg) = 0$, $d(dh) = 0$이다(외미분의 규칙의 (2)). 외미분의 규칙의 (1)에 의해
$$
\begin{aligned}
d(dg \wedge dh) &= d(dg) \wedge dh \\
&\quad - dg \wedge d(dh) = 0
\end{aligned}
$$
이다. $(*)$와 벡터장과 형식의 (3)에 의해 왼쪽은 $\operatorname{div}(\operatorname{grad} g \times \operatorname{grad} h)\,dx_1 \wedge dx_2 \wedge dx_3$이므로 그 계수가 $0$이다.

**3.** $\operatorname{grad} g = (x_2, x_1, 0)$, $\operatorname{grad} h = (1, 0, 2x_3)$이므로
$$
\begin{aligned}
&\operatorname{grad} g \times \operatorname{grad} h \\
&\quad = (2x_1x_3,\ -2x_2x_3,\ -x_1)
\end{aligned}
$$
이다. 발산은 $2x_3 - 2x_3 + 0 = 0$이다.
:::

:::exercise[함수들 사이의 관계와 외미분의 곱]
$n$이 자연수, $U$가 $\mathbb{R}^n$의 열린집합이고 $g_1, \dots, g_n : U \to \mathbb{R}$가 연속미분가능하다고 하자. $x$에서의 값이 $(g_1(x), \dots, g_n(x))$인 사상을 $\varphi : U \to \mathbb{R}^n$이라 하자.

1. $V$가 $\varphi(U) \subseteq V$인 $\mathbb{R}^n$의 열린집합이고 $\Phi : V \to \mathbb{R}$가 연속미분가능하며, 모든 $x \in U$에서 $\Phi(\varphi(x)) = 0$이고 $\operatorname{grad}\Phi(\varphi(x)) \ne 0$이면 $dg_1 \wedge \cdots \wedge dg_n = 0$임을 보여라.
2. $\mathbb{R}^3$에서 $s_1 = x_1 + x_2 + x_3$, $s_2 = x_1^2 + x_2^2 + x_3^2$, $s_3 = x_1^3 + x_2^3 + x_3^3$, $q = x_1x_2 + x_2x_3 + x_3x_1$이라 하자. $ds_1 \wedge ds_2 \wedge dq$와 $ds_1 \wedge ds_2 \wedge ds_3$을 구하라.
3. $(0, 1, 2)$를 원소로 갖는 어느 열린집합 $U$에서도 $s_1$, $s_2$, $s_3$은 1의 $\Phi$를 갖지 않음을 설명하라.
:::

:::solution
**1.** [[pullback-of-a-form|형식의 당김]]의 (3)의 (i)에 의해 $\varphi^*(d\Phi) = d(\Phi \circ \varphi)$이고, $\Phi \circ \varphi$는 상수함수 $0$이므로 이것은 $0$이다. 한편 $d\Phi = \sum_{i=1}^{n} (\partial_i\Phi)\,dx_i$이므로 같은 항목의 (3)의 (ii)에 의해 모든 $x \in U$에서
$$
\begin{aligned}
\sum_{i=1}^{n} \partial_i\Phi(\varphi(x))\,dg_i(x) &= \varphi^*(d\Phi)(x) \\
&= 0
\end{aligned}
$$
이다. $\operatorname{grad}\Phi(\varphi(x)) \ne 0$이므로 계수 가운데 $0$이 아닌 것이 있고, 따라서 $dg_1(x), \dots, dg_n(x)$는 [[linear-independence|일차종속]]이다. [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (5)에 의해 그 쐐기곱은 $0$이다. $x$는 $U$의 아무 점이었다.

**2.** *$ds_1 \wedge ds_2 \wedge dq$.* $s_1^2 = s_2 + 2q$이다. $\Phi(z) = z_1^2 - z_2 - 2z_3$으로 두면 모든 $x$에서 $\Phi(s_1(x), s_2(x), q(x)) = 0$이고 $\operatorname{grad}\Phi(z) = (2z_1, -1, -2)$는 어디서도 $0$이 아니다. 1에 의해 $ds_1 \wedge ds_2 \wedge dq = 0$이다.

*$ds_1 \wedge ds_2 \wedge ds_3$.* 세 외미분의 계수를 행으로 놓으면 1-교대형식의 쐐기곱과 행렬식의 (4)에 의해 $dx_1 \wedge dx_2 \wedge dx_3$의 계수는
$$
\begin{aligned}
&\det \begin{pmatrix} 1 & 1 & 1 \\ 2x_1 & 2x_2 & 2x_3 \\ 3x_1^2 & 3x_2^2 & 3x_3^2 \end{pmatrix} \\
&\quad = 6(x_2 - x_1)(x_3 - x_1) \\
&\qquad\qquad \cdot (x_3 - x_2)
\end{aligned}
$$
이다. 둘째와 셋째 열에서 첫째 열을 빼면 값은 $2(x_2 - x_1) \cdot 3(x_3^2 - x_1^2) - 2(x_3 - x_1) \cdot 3(x_2^2 - x_1^2)$이고, $6(x_2 - x_1)(x_3 - x_1)$을 묶어 내면 $(x_3 + x_1) - (x_2 + x_1) = x_3 - x_2$가 남는다.

**3.** 그런 $\Phi$가 있으면 1에 의해 $U$의 모든 점에서 $ds_1 \wedge ds_2 \wedge ds_3 = 0$이어야 한다. 그러나 $(0, 1, 2) \in U$에서 2의 계수는 $6 \cdot 1 \cdot 2 \cdot 1 = 12 \ne 0$이다.
:::

:::exercise[함수를 곱해 함수의 외미분으로 만들기]
$U$가 $\mathbb{R}^3$의 열린집합이고 $\alpha$가 $U$ 위의 연속미분가능한 $1$-형식이라 하자.

1. $f : U \to \mathbb{R}$가 연속미분가능하면 $(f\alpha) \wedge d(f\alpha) = f^2\,\alpha \wedge d\alpha$임을 보여라.
2. $f : U \to \mathbb{R}$가 연속미분가능하고 $U$의 모든 점에서 $f \ne 0$이며, 두 번 연속미분가능한 $g : U \to \mathbb{R}$가 있어 $f\alpha = dg$이면 $\alpha \wedge d\alpha = 0$임을 보여라.
3. $\alpha = x_2\,dx_1 + x_3\,dx_2 + x_1\,dx_3$은 공집합이 아닌 어느 열린집합 $U$ 위에서도 2의 $f$, $g$를 갖지 않음을 보여라.
4. $\{x \in \mathbb{R}^3 : x_3 \ne 0\}$ 위에서 $\beta = x_2x_3\,dx_1 + x_1x_3\,dx_2 + 2x_1x_2\,dx_3$에 대하여 2의 $f$, $g$를 하나 찾아라.
:::

:::solution
**1.** [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)에 의해 $d(f\alpha) = df \wedge \alpha + f\,d\alpha$이다. 따라서
$$
\begin{aligned}
&(f\alpha) \wedge d(f\alpha) \\
&\quad = f\,\alpha \wedge df \wedge \alpha + f^2\,\alpha \wedge d\alpha
\end{aligned}
$$
이다. 첫 항에는 $1$-형식 $\alpha$가 두 번 나오므로 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (3)의 (ii)를 점마다 쓰면 $0$이다.

**2.** 외미분의 규칙의 (2)에 의해 $d(f\alpha) = d(dg) = 0$이다. 1에 의해 $f^2\,\alpha \wedge d\alpha = 0$이고 $f^2$은 어디서도 $0$이 아니므로 $\alpha \wedge d\alpha = 0$이다.

**3.** [[exterior-derivative|외미분]]의 정의에 의해
$$
\begin{aligned}
d\alpha &= dx_2 \wedge dx_1 + dx_3 \wedge dx_2 \\
&\quad + dx_1 \wedge dx_3
\end{aligned}
$$
이다. $\alpha$의 각 항과 곱해 남는 것은
$$
\begin{aligned}
&x_2\,dx_1 \wedge dx_3 \wedge dx_2, \\
&x_3\,dx_2 \wedge dx_1 \wedge dx_3, \\
&x_1\,dx_3 \wedge dx_2 \wedge dx_1
\end{aligned}
$$
이고, 세 순서는 모두 $(1, 2, 3)$에서 두 자리를 한 번 맞바꾼 것이므로
$$
\begin{aligned}
\alpha \wedge d\alpha &= -(x_1 + x_2 + x_3) \\
&\qquad \cdot dx_1 \wedge dx_2 \wedge dx_3
\end{aligned}
$$
이다. $f$, $g$가 있으면 2에 의해 $U$의 모든 점에서 $x_1 + x_2 + x_3 = 0$이어야 한다. 그러나 $x \in U$이면 $U$가 열린집합이므로 충분히 작은 $t > 0$에서 $x + te_1 \in U$이고, 두 점의 세 좌표의 합은 $t$만큼 다르므로 둘 다 $0$일 수 없다.

**4.** $f(x) = x_3$, $g(x) = x_1x_2x_3^2$으로 두면 $f$는 이 열린집합에서 $0$이 아니고
$$
\begin{aligned}
dg &= x_2x_3^2\,dx_1 + x_1x_3^2\,dx_2 \\
&\quad + 2x_1x_2x_3\,dx_3 = f\beta
\end{aligned}
$$
이다.
:::

:::exercise[2-형식을 그대로 두는 사상]
$a, b : \mathbb{R}^2 \to \mathbb{R}$가 연속미분가능하고, $\varphi : \mathbb{R}^4 \to \mathbb{R}^4$가
$$
\begin{aligned}
\varphi(y) = (&y_1,\ y_2,\ y_3 + a(y_1, y_2), \\
&y_4 + b(y_1, y_2))
\end{aligned}
$$
라 하자. $\omega = dx_1 \wedge dx_3 + dx_2 \wedge dx_4$이다.

1. $\varphi^*\omega = dy_1 \wedge dy_3 + dy_2 \wedge dy_4$인 것은 정확히 $\mathbb{R}^2$에서 $\partial_2a = \partial_1b$일 때임을 보여라.
2. $h : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고 $a = \partial_1h$, $b = \partial_2h$이면 1의 조건이 성립함을 보여라.
3. $a$, $b$가 무엇이든 $\varphi^*(\omega \wedge \omega) = 2\,dy_1 \wedge dy_3 \wedge dy_2 \wedge dy_4$임을 보여라.
:::

:::solution
**1.** 아래에서 $\partial_ia$, $\partial_ib$는 $(y_1, y_2)$에서의 값이다. [[pullback-of-a-form|형식의 당김]]의 (3)의 (i)에 의해
$$
\begin{aligned}
\varphi^*(dx_1) &= dy_1, \qquad \varphi^*(dx_2) = dy_2, \\
\varphi^*(dx_3) &= dy_3 + \partial_1a\,dy_1 + \partial_2a\,dy_2, \\
\varphi^*(dx_4) &= dy_4 + \partial_1b\,dy_1 + \partial_2b\,dy_2
\end{aligned}
$$
이다. 같은 항목의 (2)로 곱하고 $dy_i \wedge dy_i = 0$, $dy_2 \wedge dy_1 = -dy_1 \wedge dy_2$를 쓰면
$$
\begin{aligned}
\varphi^*\omega &= dy_1 \wedge dy_3 + dy_2 \wedge dy_4 \\
&\quad + (\partial_2a - \partial_1b)\,dy_1 \wedge dy_2
\end{aligned}
$$
이다. 형식은 계수함수로 정해지므로([[differential-form|미분형식]]의 (1)의 (i)) $\varphi^*\omega = dy_1 \wedge dy_3 + dy_2 \wedge dy_4$인 것은 정확히 $\partial_2a - \partial_1b = 0$일 때이다.

**2.** $\partial_2a = \partial_2\partial_1h$이고 $\partial_1b = \partial_1\partial_2h$이다. $h$가 두 번 연속미분가능하므로 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (2)에 의해 $d(dh) = 0$이고, (3)에 의해 두 함수가 같다.

**3.** $c = \partial_2a - \partial_1b$, $\sigma = dy_1 \wedge dy_3 + dy_2 \wedge dy_4$로 쓰면 $\varphi^*\omega = \sigma + c\,dy_1 \wedge dy_2$이다. 형식의 당김의 (2)에 의해 $\varphi^*(\omega \wedge \omega) = \varphi^*\omega \wedge \varphi^*\omega$이고, $2$-형식끼리는 순서를 바꾸어도 같으므로
$$
\begin{aligned}
&\varphi^*(\omega \wedge \omega) \\
&\ = \sigma \wedge \sigma + 2c\,\sigma \wedge dy_1 \wedge dy_2 \\
&\qquad + c^2\,dy_1 \wedge dy_2 \wedge dy_1 \wedge dy_2
\end{aligned}
$$
이다. $\sigma$의 두 항은 각각 $dy_1$과 $dy_2$를 가지므로 둘째 항은 $0$이고, 셋째 항도 $0$이다. $\sigma \wedge \sigma$에서는 서로 다른 두 항의 곱만 두 번 남으므로 $2\,dy_1 \wedge dy_3 \wedge dy_2 \wedge dy_4$이다.

$\varphi^*\omega$는 달라질 수 있어도 $\omega \wedge \omega$의 당김은 늘 같은 꼴이다. 뒤의 것은 형식의 당김의 (5)로 보면 모든 $y$에서 $\det[D\varphi(y)] = 1$이라는 말과 같다.
:::

:::exercise[외미분에 관한 틀린 주장 셋]
다음 주장은 모두 거짓이다. 각각 반례를 들어라.

1. $\alpha$, $\beta$가 $\mathbb{R}^3$ 위의 연속미분가능한 $1$-형식이고 모든 점에서 $d\alpha \wedge \beta \ne 0$, $\alpha \wedge d\beta \ne 0$이면 $d(\alpha \wedge \beta) \ne 0$이다.
2. $\alpha$가 $\mathbb{R}^3$ 위의 연속미분가능한 $1$-형식이고 $\alpha \wedge d\alpha = 0$이면 $d\alpha = 0$이다.
3. $\varphi : \mathbb{R}^1 \to \mathbb{R}^2$가 두 번 연속미분가능한 단사이고 $\omega$가 $\mathbb{R}^2$ 위의 연속미분가능한 $1$-형식이며 $d(\varphi^*\omega) = 0$이면 $d\omega = 0$이다.
:::

:::solution
**1.** $\alpha = \beta = x_1\,dx_2 + dx_3$으로 둔다. $d\alpha = dx_1 \wedge dx_2$이므로([[exterior-derivative|외미분]]의 (6)) $d\alpha \wedge \beta$와 $\alpha \wedge d\beta$는 모두 $dx_1 \wedge dx_2 \wedge dx_3$이고 어디서도 $0$이 아니다. 그러나 $\alpha \wedge \alpha = 0$이므로([[wedge-product-properties|쐐기곱의 성질]]의 (3)) $d(\alpha \wedge \beta) = 0$이다. [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)에서 두 항의 부호가 서로 달라 지워진 것이다.

**2.** $\alpha = x_1\,dx_2$로 둔다. $d\alpha = dx_1 \wedge dx_2 \ne 0$이지만, $\alpha \wedge d\alpha = x_1\,dx_2 \wedge dx_1 \wedge dx_2$에는 $dx_2$가 두 번 나오므로 $0$이다.

**3.** $y \in \mathbb{R}^1$의 좌표를 $y_1$이라 하고 $\varphi(y) = (y_1, 0)$, $\omega = x_1\,dx_2$로 둔다. $\varphi$는 단사인 선형사상이어서 두 번 연속미분가능하다. $\varphi^*\omega$는 $\mathbb{R}^1$ 위의 연속미분가능한 $1$-형식이므로 외미분의 (4)에 의해 $d(\varphi^*\omega) = 0$이다. 그러나 $d\omega = dx_1 \wedge dx_2 \ne 0$이다.

거꾸로 $d\omega = 0$이면 $d(\varphi^*\omega) = 0$이라는 것은 [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (3)의 (i)이다.
:::

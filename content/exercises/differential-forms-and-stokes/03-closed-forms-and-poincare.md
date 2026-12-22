---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-calculus-online
    loc: "16.5 Divergence and Curl, Exercise 16.5.9 — 문제 '이차인 벡터장의 두 벡터 퍼텐셜'의 벡터장은 이 연습문제가 다루는 꼴(각 성분이 자기 번호의 변수를 갖지 않는 벡터장)의 하나이다"
  - ref: sadun-differential-forms
    loc: "5. de Rham Cohomology, 3절의 Exercise 3, p.37 — 발산이 0 인 벡터장을 컬로 쓰는 것(문제 '이차인 벡터장의 두 벡터 퍼텐셜'과 '좌표축을 뺀 공간의 벡터 퍼텐셜')"
added: 2026-12-22
---

:::exercise[닫힌 형식이 되는 계수와 퍼텐셜]
실수 $a$, $b$에 대하여 $\mathbb{R}^3$ 위의 $1$-형식
$$
\begin{aligned}
\omega &= (a\,x_1x_2 + x_3^2)\,dx_1 \\
&\quad + (x_1^2 + b\,x_2x_3)\,dx_2 \\
&\quad + (2x_1x_3 + x_2^2)\,dx_3
\end{aligned}
$$
을 생각하자.

1. $\omega$가 닫힌 형식인 $a$, $b$를 모두 구하라.
2. 그때 $\omega = dg$이고 $g(0) = 0$인 함수 $g : \mathbb{R}^3 \to \mathbb{R}$를 구하라.
:::

:::solution
**1.** [[exterior-derivative|외미분]]의 (2)의 (iii)에 의해 $d\omega$의 계수는
$$
\begin{aligned}
\partial_1\omega_2 - \partial_2\omega_1 &= (2 - a)x_1, \\
\partial_1\omega_3 - \partial_3\omega_1 &= 2x_3 - 2x_3 = 0, \\
\partial_2\omega_3 - \partial_3\omega_2 &= (2 - b)x_2
\end{aligned}
$$
이다. 이들이 모든 점에서 $0$인 것은 정확히 $a = 2$이고 $b = 2$일 때이다.

**2.** $a = b = 2$일 때 $\omega$는 닫힌 $1$-형식이고 $\mathbb{R}^3$은 $0$에 대해 별 모양이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)) [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에 의해 $g = \operatorname{K}_0\omega$가 $dg = \omega$를 만족하고, (1)의 (i)에 의해 $g(0) = 0$이다. $\omega$의 계수는 모두 $\omega(tx) = t^2\omega(x)$를 만족하므로 [[closed-form-examples|닫힌 형식과 완전 형식의 예]]의 (1)을 $m = 2$, $k = 1$에 쓰면
$$
\begin{aligned}
g(x) &= \tfrac{1}{3}\,\omega(x)(x) \\
&= \tfrac{1}{3}\bigl((2x_1^2x_2 + x_1x_3^2) \\
&\qquad + (x_1^2x_2 + 2x_2^2x_3) \\
&\qquad + (2x_1x_3^2 + x_2^2x_3)\bigr) \\
&= x_1^2x_2 + x_2^2x_3 + x_1x_3^2
\end{aligned}
$$
이다. 편미분하면 $2x_1x_2 + x_3^2$, $x_1^2 + 2x_2x_3$, $x_2^2 + 2x_1x_3$이 되어 맞다. $dg' = \omega$이고 $g'(0) = 0$인 함수 $g'$은 이 $g$뿐이다. $g' - g$는 닫힌 $0$-형식이고 $\mathbb{R}^3$은 연결 부분집합이므로(ℝⁿ 의 별 모양 열린집합의 (2)) [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (6)에 의해 $g' - g$는 상수이고, 그 $0$에서의 값이 $0$이다.
:::

:::exercise[기준점이 원점이 아닐 때의 K]
$\mathbb{R}^3$에서 $\omega = x_3\,dx_1 \wedge dx_2$, $p = (0, 0, 1)$이라 하자. $\operatorname{K}_p\omega$와 $\operatorname{K}_p(d\omega)$를 구하고, $d(\operatorname{K}_p\omega) + \operatorname{K}_p(d\omega) = \omega$임을 계산으로 확인하라.
:::

:::solution
[[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 정의를 쓴다. $x_t = (1 - t)p + tx$의 셋째 좌표는 $1 + t(x_3 - 1)$이고 $x - p = (x_1, x_2, x_3 - 1)$이다.

*$\operatorname{K}_p\omega$.* $(x - p) \lrcorner (dx_1 \wedge dx_2) = x_1\,dx_2 - x_2\,dx_1$이고, $k = 2$이므로 피적분함수에 곱하는 $t^{k-1}$은 $t$이다.
$$
\begin{aligned}
&\int_0^1 t\,\bigl(1 + t(x_3 - 1)\bigr)\,dt \\
&\quad = \frac{1}{2} + \frac{x_3 - 1}{3} = \frac{2x_3 + 1}{6}
\end{aligned}
$$
이므로
$$
\operatorname{K}_p\omega = \frac{2x_3 + 1}{6}\,(x_1\,dx_2 - x_2\,dx_1)
$$
이다. [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)에 의해
$$
\begin{aligned}
d(\operatorname{K}_p\omega)
&= \frac{1}{3}\,dx_3 \wedge (x_1\,dx_2 - x_2\,dx_1) \\
&\quad + \frac{2x_3 + 1}{3}\,dx_1 \wedge dx_2
\end{aligned}
$$
이다.

*$\operatorname{K}_p(d\omega)$.* $d\omega = dx_3 \wedge dx_1 \wedge dx_2 = dx_1 \wedge dx_2 \wedge dx_3$은 상수 $3$-형식이므로 [[closed-form-examples|닫힌 형식과 완전 형식의 예]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{K}_p(d\omega) \\
&\ = \tfrac{1}{3}\,(x - p) \lrcorner (dx_1 \wedge dx_2 \wedge dx_3) \\
&\ = \tfrac{1}{3}\bigl(x_1\,dx_2 \wedge dx_3 \\
&\qquad + x_2\,dx_3 \wedge dx_1 \\
&\qquad + (x_3 - 1)\,dx_1 \wedge dx_2\bigr)
\end{aligned}
$$
이다([[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (i)).

*합.* $d(\operatorname{K}_p\omega)$의 첫 줄은 $\tfrac{1}{3}(-x_1\,dx_2 \wedge dx_3 - x_2\,dx_3 \wedge dx_1)$이므로 $\operatorname{K}_p(d\omega)$의 앞 두 항과 지워지고, $dx_1 \wedge dx_2$의 계수는
$$
\frac{2x_3 + 1}{3} + \frac{x_3 - 1}{3} = x_3
$$
이다. 합은 $\omega$이고, 푸앵카레 보조정리의 (2)의 (i)과 맞는다.
:::

:::exercise[이차인 벡터장의 두 벡터 퍼텐셜]
$\mathbb{R}^3$에서 $F(x) = (x_2^2,\ x_3^2,\ x_1^2)$이라 하자.

1. $\operatorname{div} F = 0$임을 확인하고, $\operatorname{K}_0({\operatorname{fl}_F}) = {\operatorname{wk}_A}$인 벡터 퍼텐셜 $A$를 구하라.
2. $B(x) = \tfrac{1}{3}(x_3^3,\ x_1^3,\ x_2^3)$도 $F$의 벡터 퍼텐셜임을 확인하라.
3. $A - B = \operatorname{grad} g$인 $g : \mathbb{R}^3 \to \mathbb{R}$를 하나 구하라.
:::

:::solution
**1.** $F_i$는 $x_i$를 갖지 않으므로 $\operatorname{div} F = 0$이다. $F(tx) = t^2F(x)$이므로 [[closed-form-examples|닫힌 형식과 완전 형식의 예]]의 (1)을 $m = 2$, $k = 2$에 쓰고 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (iv)를 쓰면
$$
\begin{aligned}
\operatorname{K}_0({\operatorname{fl}_F}) &= \tfrac{1}{4}\,x \lrcorner {\operatorname{fl}_F} \\
&= \tfrac{1}{4}\,{\operatorname{wk}_{F \times x}}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
A(x) &= \tfrac{1}{4}\,F(x) \times x \\
&= \tfrac{1}{4}\bigl(x_3^3 - x_1^2x_2, \\
&\qquad\ x_1^3 - x_2^2x_3, \\
&\qquad\ x_2^3 - x_3^2x_1\bigr)
\end{aligned}
$$
이고, [[vector-potential|벡터 퍼텐셜]]의 (3)의 (i)과 (iii)에 의해 $A$는 $F$의 벡터 퍼텐셜이다. 실제로 $\operatorname{curl} A$의 첫째 성분은 $\tfrac{1}{4}(3x_2^2 + x_2^2) = x_2^2$이고, 나머지 성분도 번호를 차례로 옮기면 같다.

**2.** $\operatorname{curl} B$의 성분은 차례로
$$
\begin{aligned}
\partial_2B_3 - \partial_3B_2 &= x_2^2, \\
\partial_3B_1 - \partial_1B_3 &= x_3^2, \\
\partial_1B_2 - \partial_2B_1 &= x_1^2
\end{aligned}
$$
이다.

**3.** 벡터 퍼텐셜의 (4)의 (ii)에 의해 그런 $g$가 있다. $A - B$의 첫째 성분은
$$
\begin{aligned}
&\tfrac{1}{4}x_3^3 - \tfrac{1}{4}x_1^2x_2 - \tfrac{1}{3}x_3^3 \\
&\quad = -\tfrac{1}{12}\,(3x_1^2x_2 + x_3^3)
\end{aligned}
$$
이다. 이것은 $x_1$에 대해
$$
g(x) = -\tfrac{1}{12}\,(x_1^3x_2 + x_2^3x_3 + x_3^3x_1)
$$
을 편미분한 것이다. $A$, $B$, $g$는 모두 번호를 $1$, $2$, $3$, $1$로 차례로 옮기는 것에 대해 같은 꼴이므로 둘째와 셋째 성분에서도 같다. 예를 들어 둘째 성분은 $\tfrac{1}{4}x_1^3 - \tfrac{1}{4}x_2^2x_3 - \tfrac{1}{3}x_1^3 = -\tfrac{1}{12}(x_1^3 + 3x_2^2x_3) = \partial_2g(x)$이다.
:::

:::exercise[K 를 두 번 쓰기]
$U$가 점 $p \in U$에 대해 별 모양인 $\mathbb{R}^n$의 열린집합이고 $k \ge 2$이며 $\omega$가 $U$ 위의 연속인 $k$-형식이라 하자.

1. $\operatorname{K}_p(\operatorname{K}_p\omega) = 0$임을 보여라.
2. $\omega$가 닫힌 형식이라 하자. $U$ 위의 연속미분가능한 $(k - 1)$-형식 $\eta$ 가운데 $d\eta = \omega$이고 $\operatorname{K}_p\eta = 0$인 것은 $\operatorname{K}_p\omega$ 하나뿐임을 보여라.
:::

:::solution
**1.** [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (1)에 의해 $\operatorname{K}_p\omega$는 연속인 $(k - 1)$-형식이고 $k - 1 \ge 1$이므로 $\operatorname{K}_p(\operatorname{K}_p\omega)$가 정의된다. $x \in U$, $s \in [0, 1]$, $v_3, \dots, v_k \in \mathbb{R}^n$이라 하고($k = 2$이면 $v_3, \dots, v_k$는 없다) $z = x_s = (1 - s)p + sx$로 쓰면 $z - p = s(x - p)$이다. 정의에 의해
$$
\begin{aligned}
&(\operatorname{K}_p\omega)(z)(x - p, v_3, \dots, v_k) \\
&\ = \int_0^1 t^{k-1} \\
&\quad \cdot \omega(z_t)(s(x - p), x - p, \\
&\qquad\qquad v_3, \dots, v_k)\,dt
\end{aligned}
$$
이다. 피적분함수의 첫째 자리와 둘째 자리의 벡터는 일차종속이므로 [[alternating-form|교대형식]]의 (5)의 (iii)에 의해 피적분함수는 모든 $t$에서 $0$이다. 따라서 모든 $s$에서 위의 값이 $0$이고, 이것에 $s^{k-2}$을 곱해 적분한 $\operatorname{K}_p(\operatorname{K}_p\omega)(x)(v_3, \dots, v_k)$도 $0$이다.

**2.** $\operatorname{K}_p\omega$는 푸앵카레 보조정리의 (1)의 (ii)에 의해 연속미분가능하고, (3)에 의해 $d(\operatorname{K}_p\omega) = \omega$이며, 1에 의해 $\operatorname{K}_p(\operatorname{K}_p\omega) = 0$이다. 곧 조건을 만족한다.

거꾸로 $\eta$가 조건을 만족한다고 하자. $\eta$는 연속미분가능한 $(k - 1)$-형식이고 $k - 1 \ge 1$이므로 푸앵카레 보조정리의 (2)의 (i)을 $\eta$에 쓸 수 있고
$$
\begin{aligned}
\eta &= d(\operatorname{K}_p\eta) + \operatorname{K}_p(d\eta) \\
&= 0 + \operatorname{K}_p\omega
\end{aligned}
$$
이다.
:::

:::exercise[좌표축을 뺀 공간의 벡터 퍼텐셜]
$V_3 = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 \ne 0\}$ 위의 $1$-형식 $\vartheta_3$은 [[closed-form-examples|닫힌 형식과 완전 형식의 예]]의 (5)의 것이고, $V_3$에서
$$
F(x) = \frac{1}{x_1^2 + x_2^2}\,(x_1, x_2, 0)
$$
이라 하자.

1. $\vartheta_3 \wedge dx_3 = {\operatorname{fl}_F}$임을 보여라.
2. $\vartheta_3 \wedge dx_3$은 $V_3$ 위의 완전 형식임을 보이고, $F$의 벡터 퍼텐셜을 하나 구하라.
3. $V_3$에서 $\vartheta_3$은 완전 형식이 아닌데도 2가 성립하는 까닭을 말하라.
:::

:::solution
**1.** $\vartheta_3 = {\operatorname{wk}_E}$, $dx_3 = {\operatorname{wk}_{e_3}}$이다. 여기서 $E(x) = (x_1^2 + x_2^2)^{-1}(-x_2, x_1, 0)$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (iii)을 점마다 쓰면 $\vartheta_3 \wedge dx_3 = {\operatorname{fl}_{E \times e_3}}$이고, $(-x_2, x_1, 0) \times (0, 0, 1) = (x_1, x_2, 0)$이므로 $E \times e_3 = F$이다.

**2.** $\vartheta_3$은 닫힌 $1$-형식이고, 셋째 좌표 함수 $x_3$은 연속미분가능하며 그 외미분이 $dx_3$이다. [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (2)의 (iii)에 의해 $\vartheta_3 \wedge dx_3$은 완전 형식이고
$$
\vartheta_3 \wedge dx_3 = d(-x_3\,\vartheta_3)
$$
이다. $-x_3\,\vartheta_3 = {\operatorname{wk}_A}$인 벡터장은
$$
A(x) = \frac{x_3}{x_1^2 + x_2^2}\,(x_2, -x_1, 0)
$$
이고, $d({\operatorname{wk}_A}) = {\operatorname{fl}_F}$이므로 [[vector-potential|벡터 퍼텐셜]]의 (1)의 (i)에 의해 $A$는 $F$의 벡터 퍼텐셜이다. 직접 계산해도 $\partial_2A_3 - \partial_3A_2 = x_1(x_1^2 + x_2^2)^{-1}$, $\partial_3A_1 - \partial_1A_3 = x_2(x_1^2 + x_2^2)^{-1}$이고, 셋째 성분은 $d\vartheta_3 = 0$이므로 $0$이다.

**3.** 닫힌 형식과 완전 형식의 (2)의 (iii)은 두 인수 가운데 하나가 완전 형식이고 나머지 하나가 닫힌 형식이기만 하면 된다. 여기서는 $dx_3$이 완전 형식이고, $\vartheta_3$은 닫힌 형식이라는 것만 쓰였다.
:::

:::exercise[원점을 뺀 평면의 네 계수 1-형식]
$U_0 = \mathbb{R}^2 - \{0\}$이고 $a$, $b$, $c$, $e$가 실수일 때, $U_0$ 위의 $1$-형식
$$
\begin{aligned}
\omega &= \frac{1}{x_1^2 + x_2^2} \\
&\quad \cdot \bigl((ax_1 + bx_2)\,dx_1 \\
&\qquad + (cx_1 + ex_2)\,dx_2\bigr)
\end{aligned}
$$
를 생각하자.

1. $\omega$가 닫힌 형식인 것은 정확히 $a = e$이고 $b = -c$일 때임을 보여라.
2. $\omega$가 $U_0$ 위의 완전 형식인 것은 정확히 $a = e$이고 $b = c = 0$일 때임을 보여라.
:::

:::solution
**1.** $q = x_1^2 + x_2^2$로 쓴다. $U_0$에서 $q \ne 0$이고 $\omega$의 계수는 다항식을 $q$로 나눈 것이므로 $\omega$는 연속미분가능하다. [[exterior-derivative|외미분]]의 (2)의 (iii)에 의해 $d\omega$의 $dx_1 \wedge dx_2$의 계수는
$$
\begin{aligned}
&\partial_1\omega_2 - \partial_2\omega_1 \\
&\ = q^{-2}\bigl(cq - 2x_1(cx_1 + ex_2) \\
&\qquad\quad - bq + 2x_2(ax_1 + bx_2)\bigr) \\
&\ = q^{-2}\bigl(-(b + c)(x_1^2 - x_2^2) \\
&\qquad\quad + 2(a - e)x_1x_2\bigr)
\end{aligned}
$$
이다. $a = e$이고 $b = -c$이면 모든 점에서 $0$이다. 거꾸로 모든 점에서 $0$이면, $(1, 0)$에서의 값 $-(b + c)$가 $0$이고 $(1, 1)$에서의 값 $\tfrac{1}{4} \cdot 2(a - e)$도 $0$이다.

**2.** $\omega$는 연속미분가능하므로, 완전 형식이면 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (5)의 (iii)에 의해 닫힌 형식이다. 따라서 1의 조건 $a = e$, $b = -c$가 성립하는 경우만 보면 된다. 이때 분자는
$$
\begin{aligned}
&a(x_1\,dx_1 + x_2\,dx_2) \\
&\quad + c(-x_2\,dx_1 + x_1\,dx_2)
\end{aligned}
$$
이므로 각 형식 $\vartheta$와 [[closed-form-examples|닫힌 형식과 완전 형식의 예]]의 (4)의 $\rho$로 $\omega = c\,\vartheta + a\,\rho$이다. 그 항목의 (4)에 의해 이것이 $U_0$ 위의 완전 형식인 것은 정확히 $c = 0$일 때이고, $b = -c$이므로 $b = c = 0$일 때이다.
:::

:::exercise[두 바퀴 도는 사상을 안쪽까지 넓힐 수 있는가]
$U_0 = \mathbb{R}^2 - \{0\}$이고 $\vartheta$는 [[angle-form-is-not-exact|각 형식]]이다. $\varphi : U_0 \to \mathbb{R}^2$를
$$
\varphi(y) = (y_1^2 - y_2^2,\ 2y_1y_2)
$$
로 정한다. 당김의 결과도 $y_1$, $y_2$를 좌표로 하는 $U_0$ 위의 형식이고, $\vartheta$를 그 좌표로 쓰면 $(y_1^2 + y_2^2)^{-1}(-y_2\,dy_1 + y_1\,dy_2)$이다.

1. $\varphi(U_0) \subseteq U_0$이고 $\varphi^*\vartheta = 2\,\vartheta$임을 보여라.
2. $R > 0$이라 하자. $\Psi(\mathbb{R}^2) \subseteq U_0$이고, $\lVert y \rVert > R$인 모든 $y$에서 $\Psi(y) = \varphi(y)$인 두 번 연속미분가능한 사상 $\Psi : \mathbb{R}^2 \to \mathbb{R}^2$는 없음을 보여라.
:::

:::solution
**1.** $q = y_1^2 + y_2^2$로 쓰면 $\varphi_1^2 + \varphi_2^2 = (y_1^2 - y_2^2)^2 + 4y_1^2y_2^2 = q^2$이고, $y \in U_0$이면 이것은 $0$이 아니므로 $\varphi(y) \in U_0$이다. [[pullback-of-a-form|형식의 당김]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\varphi^*\vartheta &= q^{-2}\,(-\varphi_2\,d\varphi_1 + \varphi_1\,d\varphi_2), \\
d\varphi_1 &= 2y_1\,dy_1 - 2y_2\,dy_2, \\
d\varphi_2 &= 2y_2\,dy_1 + 2y_1\,dy_2
\end{aligned}
$$
이다. 괄호 안의 $dy_1$의 계수는
$$
\begin{aligned}
&-4y_1^2y_2 + 2y_2(y_1^2 - y_2^2) \\
&\quad = -2y_2(y_1^2 + y_2^2) = -2y_2q
\end{aligned}
$$
이고 $dy_2$의 계수는
$$
\begin{aligned}
&4y_1y_2^2 + 2y_1(y_1^2 - y_2^2) \\
&\quad = 2y_1(y_1^2 + y_2^2) = 2y_1q
\end{aligned}
$$
이다. 따라서 $\varphi^*\vartheta = 2q^{-1}(-y_2\,dy_1 + y_1\,dy_2) = 2\,\vartheta$이다.

**2.** 그런 $\Psi$가 있다고 하자. $\vartheta$는 $U_0$ 위의 닫힌 형식이고(각 형식은 완전 형식이 아니다의 (1)) $\Psi$는 두 번 연속미분가능하므로, [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (4)의 (i)에 의해 $\Psi^*\vartheta$는 $\mathbb{R}^2$ 위의 닫힌 $1$-형식이다. $\mathbb{R}^2$는 별 모양 열린집합이므로 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에 의해 $\Psi^*\vartheta$는 $\mathbb{R}^2$ 위의 완전 형식이다.

$V = \{y \in \mathbb{R}^2 : \lVert y \rVert > R\}$은 닫힌 공의 여집합이어서 열린집합이고, $R > 0$이므로 $U_0$의 부분집합이며, $\Psi|_V = \varphi|_V$이다. 형식의 당김의 (4)의 (iii)과 1에 의해
$$
\begin{aligned}
(\Psi^*\vartheta)|_V &= (\varphi|_V)^*\vartheta \\
&= (\varphi^*\vartheta)|_V = 2\,\vartheta|_V
\end{aligned}
$$
이다. 완전 형식의 제한은 완전 형식이므로(닫힌 형식과 완전 형식의 (4)의 (ii)) $2\,\vartheta|_V$가 $V$ 위의 완전 형식이고, 그 $\tfrac{1}{2}$배인 $\vartheta|_V$도 그렇다(같은 항목의 (2)의 (i)). 그러나 원 $\{y \in \mathbb{R}^2 : \lVert y \rVert = R + 1\}$은 $V$의 부분집합이므로 각 형식은 완전 형식이 아니다의 (2)의 (i)에 의해 $\vartheta|_V$는 $V$ 위의 완전 형식이 아니다. 모순이다.
:::

:::exercise[완전 형식에 관한 틀린 주장 셋]
다음 주장은 모두 거짓이다. 각각 반례를 들어라. $U_0 = \mathbb{R}^2 - \{0\}$이다.

1. $\omega$와 $\omega'$이 $U_0$ 위의 닫힌 $1$-형식이고 둘 다 $U_0$ 위의 완전 형식이 아니면, $\omega + \omega'$도 $U_0$ 위의 완전 형식이 아니다.
2. $\alpha$가 $\mathbb{R}^2$ 위의 완전 $1$-형식이고 $f : \mathbb{R}^2 \to \mathbb{R}$가 연속미분가능하면 $f\alpha$는 $\mathbb{R}^2$ 위의 완전 형식이다.
3. $\alpha$가 $\mathbb{R}^2$ 위의 완전 $1$-형식이고 모든 점에서 $\alpha(x) \ne 0$이며, $f : \mathbb{R}^2 \to \mathbb{R}$가 연속미분가능하고 $f\alpha$도 $\mathbb{R}^2$ 위의 완전 형식이면, $f$는 상수함수이다.
:::

:::solution
$\vartheta$는 [[angle-form-is-not-exact|각 형식]]이다.

**1.** $\omega = \vartheta$, $\omega' = -\vartheta + dx_1$로 둔다. $\vartheta$와 $dx_1$은 닫힌 형식이므로 $\omega'$도 닫힌 형식이다([[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (2)의 (i)). $x_1$은 $U_0$ 위의 연속미분가능한 함수이므로, 각 형식은 완전 형식이 아니다의 (5)를 $c = 1$, $g = 0$과 $c = -1$, $g = x_1$에 쓰면 둘 다 완전 형식이 아니다. 그러나 $\omega + \omega' = dx_1$은 완전 형식이다.

**2.** $\alpha = d(x_1x_2) = x_2\,dx_1 + x_1\,dx_2$, $f(x) = x_1$로 둔다. $f\alpha = x_1x_2\,dx_1 + x_1^2\,dx_2$는 연속미분가능하고
$$
\begin{aligned}
d(f\alpha) &= df \wedge \alpha \\
&= x_1\,dx_1 \wedge dx_2 \ne 0
\end{aligned}
$$
이다([[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)과 (2)). $f\alpha$가 완전 형식이면 닫힌 형식과 완전 형식의 (5)의 (iii)에 의해 닫힌 형식이어야 하므로, $f\alpha$는 완전 형식이 아니다.

닫힌 형식과 완전 형식의 (2)의 (iii)은 완전 형식에 **닫힌** 형식을 곱할 때의 것이다. 이 $f$는 닫힌 $0$-형식이 아니다.

**3.** $\alpha = dx_1$, $f(x) = x_1$로 둔다. $\alpha$는 함수 $x_1$의 외미분이고 어디서도 $0$이 아니다. $f\alpha = x_1\,dx_1 = d\bigl(\tfrac{1}{2}x_1^2\bigr)$도 완전 형식이지만 $f$는 상수함수가 아니다. 여기서는 $df \wedge \alpha = dx_1 \wedge dx_1 = 0$이어서 2와 같은 일이 생기지 않는다.
:::

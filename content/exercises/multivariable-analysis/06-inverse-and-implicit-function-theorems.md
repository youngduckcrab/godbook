---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, 연습문제 6.4.1, trench_real_analysis.tex:30867–30902 — 문제 '매개변수가 든 2 × 4 행렬의 연립방정식'과 같은 종류의 물음(선형 연립방정식을 뒤 미지수에 대해 풀기). 출처는 매개변수 없이 해를 구하게 한다"
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, 연습문제 6.4.4–6.4.6, trench_real_analysis.tex:30934–30958 — 문제 '지수함수가 든 식으로 정해지는 함수의 편도함수'와 같은 종류의 계산(식 하나로 정해지는 두 변수 함수의 편도함수를 한 점에서 구하기). 출처 6.4.6 (a)의 식에는 ue^u 가 든다"
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Theorem 6.3.3, trench_real_analysis.tex:28915–28926 — 문제 '단사이고 전미분이 모든 점에서 가역인 사상의 역'과 같은 내용(regular 인 사상의 상이 열려 있고 역이 연속미분가능하며 G′(U) = (F′(X))⁻¹). 출처는 이 정리를 콤팩트한 구면 위의 최솟값으로 증명한다"
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, 8.5.1소절 Implicit function theorem 의 첫 문단 (p.54) — 문제 '음함수 정리로 얻는 국소 역함수'와 같은 발상(역함수 정리를 식 x − f(y) = 0 을 y 에 대해 푸는 음함수 정리의 경우로 보기). 출처는 이것을 문장으로만 말한다"
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Theorem 8.5.1 의 증명 (p.52) — 문제 '항등사상에 가까운 사상의 역'의 2와 같은 발상(사상 x + A⁻¹(y − f(x)) 가 축소 사상이 되어 그 고정점이 f(x) = y 의 해가 된다). 출처는 이것을 한 점 둘레의 공 위에서 쓴다"
added: 2026-12-02
---

:::exercise[매개변수가 든 2 × 4 행렬의 연립방정식]
실수 $c$에 대하여 행렬이
$$
M_c = \begin{pmatrix} 1 & 0 & 1 & c \\ 0 & 1 & c & 1 \end{pmatrix}
$$
인 선형사상 $A = T_{M_c} \in L(\mathbb{R}^4, \mathbb{R}^2)$를 생각하고, $n = m = 2$로 두어 [[linear-implicit-function-theorem|선형 음함수 정리]]의 $A_x$, $A_y$, $\widehat{A}$를 쓴다.

1. 모든 $x \in \mathbb{R}^2$에서 $A(x \frown y) = 0_{\mathbb{R}^2}$인 $y \in \mathbb{R}^2$가 정확히 하나 있게 하는 $c$를 모두 구하라.
2. $c = 2$일 때, 모든 $x$에서 $A(x \frown Bx) = 0_{\mathbb{R}^2}$인 선형사상 $B$의 행렬 $[B]$를 구하라.
3. $c = 2$일 때, 모든 $u, v \in \mathbb{R}^2$에서 $\widehat{A}^{-1}(u \frown v)$의 네 성분을 $u_1$, $u_2$, $v_1$, $v_2$로 나타내라.
:::

:::solution
이어 붙인 벡터는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이고, $T_{M_c}$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 사상이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[A] = M_c$이다. 선형 음함수 정리의 (1)에 의해 $[A_x]$의 두 열은 $M_c$의 첫째·둘째 열 $e_1$, $e_2$이므로 $[A_x] = I_2$이고, 선형사상의 행렬의 (1)과 행렬과 벡터의 곱의 (3)에 의해 $A_x$는 $\mathbb{R}^2$ 위의 항등함수 $i_{\mathbb{R}^2}$이다. 같은 (1)에 의해 $[A_y]$의 두 열은 $(1, c)$와 $(c, 1)$이므로, 행렬과 벡터의 곱의 (1)에 의해 모든 $k \in \mathbb{R}^2$에서
$$
A_y k = (k_1 + ck_2,\ ck_1 + k_2)
$$
이다. 선형 음함수 정리의 (1)에 의해 $A(x \frown y) = x + A_y y$이다.

**1.** 답은 $c \ne 1$이고 $c \ne -1$인 모든 실수 $c$이다.

$c^2 \ne 1$이라 하자. $A_y k = 0_{\mathbb{R}^2}$이면 $k_1 = -ck_2$이고, 이것을 둘째 성분에 넣으면 $(1 - c^2)k_2 = 0$이므로 $k_2 = 0$이고 $k_1 = 0$이다. 따라서 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에서 (다)가 (가)를 주어 $A_y$는 가역이고, 선형 음함수 정리의 (2)에 의해 모든 $x$에서 $A(x \frown y) = 0_{\mathbb{R}^2}$인 $y$가 정확히 하나 있다.

$c = 1$이면 $k = (-1, 1)$에서 $A_y k = (-1 + 1,\ -1 + 1) = 0_{\mathbb{R}^2}$이고, $c = -1$이면 $k = (1, 1)$에서 $A_y k = (1 - 1,\ -1 + 1) = 0_{\mathbb{R}^2}$이다. 어느 경우든 $k \ne 0_{\mathbb{R}^2}$이고, $x = 0_{\mathbb{R}^2}$에서 $A(0_{\mathbb{R}^2} \frown k) = 0_{\mathbb{R}^2} + A_y k = 0_{\mathbb{R}^2}$이며 $A(0_{\mathbb{R}^2} \frown 0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$이다. 곧 $x = 0_{\mathbb{R}^2}$에서 해 $y$가 둘 이상이므로 $c = \pm 1$은 조건을 만족하지 않는다.

**2.** $c = 2$이면 1에 의해 $A_y$가 가역이고, 선형 음함수 정리의 (2)에 의해 $B = (-1)(A_y^{-1} \circ A_x) = (-1)A_y^{-1}$가 $A(x \frown Bx) = 0_{\mathbb{R}^2}$을 만족하는 선형사상이며, 모든 $x$에서 해는 $Bx$ 하나뿐이므로 이런 $B$는 이것 하나이다. $A_y^{-1}$을 구한다. $w \in \mathbb{R}^2$에서의 값이
$$
Sw = \Bigl(\tfrac{1}{3}(-w_1 + 2w_2),\ \tfrac{1}{3}(2w_1 - w_2)\Bigr)
$$
인 함수 $S : \mathbb{R}^2 \to \mathbb{R}^2$에 대하여 $A_y(Sw)$의 첫째 성분은 $\tfrac{1}{3}(-w_1 + 2w_2) + \tfrac{2}{3}(2w_1 - w_2) = w_1$, 둘째 성분은 $\tfrac{2}{3}(-w_1 + 2w_2) + \tfrac{1}{3}(2w_1 - w_2) = w_2$이다. 곧 $A_y \circ S = i_{\mathbb{R}^2}$이고, 왼쪽에 $A_y^{-1}$을 합성하면 $S = A_y^{-1}$이다. 따라서
$$
Bx = \Bigl(\tfrac{1}{3}(x_1 - 2x_2),\ \tfrac{1}{3}(-2x_1 + x_2)\Bigr)
$$
이고, $Be_1$, $Be_2$가 그 열이므로
$$
[B] = \begin{pmatrix} \tfrac{1}{3} & -\tfrac{2}{3} \\ -\tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix}
$$
이다. 검산하면 $x = (3, 0)$에서 $Bx = (1, -2)$이고 $A(3, 0, 1, -2) = (3 + 1 - 4,\ 0 + 2 - 2) = (0, 0)$이다.

**3.** 선형 음함수 정리의 (3)에 의해 $\widehat{A}$는 가역이고 $\widehat{A}^{-1}(u \frown v) = u \frown A_y^{-1}(v - A_x u) = u \frown S(v - u)$이다. 2의 $S$의 식에 $w = v - u$를 넣으면
$$
\begin{aligned}
&\widehat{A}^{-1}(u \frown v) = \Bigl(u_1,\ u_2, \\
&\quad \tfrac{1}{3}(u_1 - 2u_2 - v_1 + 2v_2), \\
&\quad \tfrac{1}{3}(-2u_1 + u_2 + 2v_1 - v_2)\Bigr)
\end{aligned}
$$
이다. $v = 0_{\mathbb{R}^2}$로 두면 뒤 두 성분은 2의 $Bu$와 같다.
:::

:::exercise[지수함수가 든 식으로 정해지는 함수의 편도함수]
$n = 2$, $m = 1$이고 $f(z) = \bigl(\exp(z_3) + z_1 z_3 + z_2 - 1\bigr)e_1$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^1$을 생각한다. 실수 $a$에 대하여 $p_a = (a, 0) \in \mathbb{R}^2$, $q = 0_{\mathbb{R}^1}$로 둔다. $e_1$은 $\mathbb{R}^1$의 표준기저이다.

1. $f$가 연속미분가능함을 보이고, 모든 $z \in \mathbb{R}^3$에서 $\partial_1 f_1(z)$, $\partial_2 f_1(z)$, $\partial_3 f_1(z)$를 구하라.
2. 모든 $a$에서 $f(p_a \frown q) = 0_{\mathbb{R}^1}$임을 보이고, $p = p_a$로 [[implicit-function-theorem|음함수 정리]]의 가정이 성립하는 $a$를 모두 구하라.
3. 2의 $a$에서 음함수 정리의 (1)이 주는 $W$, $W'$, $g$에 대하여 $\partial_1 g_1(p_a)$와 $\partial_2 g_1(p_a)$를 구하라. 또 $x_2 = 0$인 모든 $x \in W$에서 $g(x) = 0_{\mathbb{R}^1}$임을 보여라.
:::

:::solution
편도함수와 그 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 연속미분가능의 규칙은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 것이다. $c_k : \mathbb{R}^3 \to \mathbb{R}$는 $k$번째 좌표 함수, 곧 $c_k(z) = z_k$이다.

**1.** $\varphi(z) = \exp(z_3) + z_1 z_3 + z_2 - 1$로 정한 실숫값 함수 $\varphi : \mathbb{R}^3 \to \mathbb{R}$를 생각한다. [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (1)을 $n = 3$, $k = 3$에 쓰면 $z$에서의 값이 $\exp(z_3)$인 $\varepsilon_3$은 연속미분가능하고, 모든 $z$에서 $\partial_3 \varepsilon_3(z) = \exp(z_3)$, $\partial_1 \varepsilon_3(z) = \partial_2 \varepsilon_3(z) = 0$이다. 규칙의 (1)에 의해 $c_1$, $c_2$, $c_3$과 값이 $-1$인 상수함수는 연속미분가능하고, (4)에 의해 $c_1 c_3$이, (3)에 의해 $\varphi = \varepsilon_3 + c_1 c_3 + c_2 + (-1)$이 연속미분가능하다. [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 실숫값 함수 $\varphi$가 연속미분가능하다는 것은 $\varphi e_1 = f$가 연속미분가능하다는 것이므로 $f$는 연속미분가능하다. $f$의 첫째 성분 함수는 $f_1 = \varphi$이다.

편도함수의 (5)의 합과 곱의 규칙과 (6)의 (i), (ii)에 의해 모든 $z$에서
$$
\begin{aligned}
\partial_1 f_1(z) &= 0 + (1 \cdot z_3 + z_1 \cdot 0) \\
&\quad + 0 = z_3, \\
\partial_2 f_1(z) &= 0 + (0 \cdot z_3 + z_1 \cdot 0) \\
&\quad + 1 = 1, \\
\partial_3 f_1(z) &= \exp(z_3) + (0 \cdot z_3 + z_1 \cdot 1) \\
&\quad + 0 = \exp(z_3) + z_1
\end{aligned}
$$
이다.

**2.** [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)에 의해 $p_a \frown q = (a, 0, 0)$이고, [[exponential-function|지수함수]]의 (1)의 $\exp(0) = 1$에 의해 $f(p_a \frown q) = (1 + 0 + 0 - 1)e_1 = 0_{\mathbb{R}^1}$이다. $\mathbb{R}^3$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고 1에 의해 $f$는 연속미분가능하므로, 음함수 정리의 가정 가운데 남은 것은 $A = Df(p_a \frown q)$의 $A_y$가 가역이라는 것이다. 음함수 정리의 (4)에 의해 이것은 정확히 $\partial_3 f_1(p_a \frown q) = \exp(0) + a = 1 + a \ne 0$일 때이다. 따라서 답은 $a \ne -1$인 모든 실수 $a$이다.

**3.** $a \ne -1$이라 하고 $z = p_a \frown g(p_a) = p_a \frown q = (a, 0, 0)$으로 두면, 음함수 정리의 (4)에 의해
$$
\begin{aligned}
\partial_1 g_1(p_a) &= -0 \cdot (1 + a)^{-1} = 0, \\
\partial_2 g_1(p_a) &= -1 \cdot (1 + a)^{-1} = -\frac{1}{1 + a}
\end{aligned}
$$
이다.

$x \in W$이고 $x_2 = 0$이라 하자. $x \frown 0_{\mathbb{R}^1} = (x_1, 0, 0)$이므로 $f(x \frown 0_{\mathbb{R}^1}) = (\exp(0) + x_1 \cdot 0 + 0 - 1)e_1 = 0_{\mathbb{R}^1}$이다. 음함수 정리의 (1)에 의해 $q = 0_{\mathbb{R}^1} \in W'$이므로, 같은 (1)의 "$y \in W'$이 $f(x \frown y) = 0_{\mathbb{R}^1}$을 만족하면 $y = g(x)$"를 $y = 0_{\mathbb{R}^1}$에 쓰면 $g(x) = 0_{\mathbb{R}^1}$이다. $x_2 = 0$인 $W$의 점에서 $g$가 늘 $0_{\mathbb{R}^1}$이라는 것은 앞에서 구한 $\partial_1 g_1(p_a) = 0$과 맞는다.
:::

:::exercise[단사이고 전미분이 모든 점에서 가역인 사상의 역]
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 연속미분가능한 단사이고 $U$의 모든 점 $x$에서 $Df(x)$가 가역이다.

1. $f(U)$가 열린집합임을 보여라.
2. $x \in U$에서의 값이 $f(x)$인 함수 $U \to f(U)$의 역함수를 $h : f(U) \to U$라 하자. $h$를 $f(U)$에서 $\mathbb{R}^n$으로의 사상으로 보면 연속미분가능하고, 모든 $y \in f(U)$에서 $Dh(y) = \bigl(Df(h(y))\bigr)^{-1}$임을 보여라.
:::

:::solution
**1.** [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]의 (1)을 $O = U$에 쓰면 $f(U)$는 열린집합이다.

**2.** $f$가 단사이므로 $x$에서의 값이 $f(x)$인 함수 $U \to f(U)$는 전단사이고, $h$는 모든 $y \in f(U)$에서 $h(y) \in U$이고 $f(h(y)) = y$를 만족하는 하나뿐인 점이다.

*한 점의 둘레에서 국소 역과 같다.* $y_0 \in f(U)$이고 $x_0 = h(y_0)$이라 하자. $f$는 연속미분가능하고 $Df(x_0)$가 가역이므로, [[inverse-function-theorem|다변수 역함수 정리]]의 (1)을 $p = x_0$에 쓰면 $x_0 \in V \subseteq U$이고 $W = f(V)$인 $\mathbb{R}^n$의 열린집합 $V$, $W$와 역함수 $g : W \to V$가 있다. $V \subseteq U$이므로 $W = f(V) \subseteq f(U)$이고, $y_0 = f(x_0) \in W$이다. $y \in W$이면 $g(y) \in V \subseteq U$이고 $f(g(y)) = y$이므로, 앞 문단의 유일성에 의해 $h(y) = g(y)$이다. 곧 $h$와 $g$는 $W$ 위에서 같다.

*미분가능과 전미분.* $y \in W$이면 [[total-derivative|전미분]]의 (4)의 (ii)를 정의역 $f(U)$의 사상 $h$, 점 $y$, 열린집합 $W$(그 항목의 $V$와 $W$를 모두 이 $W$로), $k = g$에 쓸 수 있다. 다변수 역함수 정리의 (1)에 의해 $g$는 $y$에서 미분가능하므로 $h$도 $y$에서 미분가능하고
$$
\begin{aligned}
Dh(y) &= Dg(y) = \bigl(Df(g(y))\bigr)^{-1} \\
&= \bigl(Df(h(y))\bigr)^{-1}
\end{aligned}
$$
이다. $y_0$은 $f(U)$의 아무 점이었고 $y_0 \in W$이므로, $h$는 $f(U)$에서 미분가능하고 모든 $y \in f(U)$에서 위 식이 성립한다.

*전미분의 연속.* $L(\mathbb{R}^n, \mathbb{R}^n)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 거리 $d_{\mathrm{op}}$를 준다. $y_0$과 앞의 $W$, $g$를 다시 쓰고, 양수 $\varepsilon$을 정한다. 다변수 역함수 정리의 (1)에 의해 $g$는 연속미분가능하므로 $Dg : W \to L(\mathbb{R}^n, \mathbb{R}^n)$은 $y_0$에서 연속이고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 $\lVert y - y_0 \rVert < \delta_1$인 모든 $y \in W$에서 $d_{\mathrm{op}}(Dg(y), Dg(y_0)) < \varepsilon$인 양수 $\delta_1$이 있다. $W$는 열린집합이므로 $B(y_0, \delta_2) \subseteq W$인 양수 $\delta_2$가 있다([[open-set-in-metric-space]]의 정의). $\delta$를 $\delta_1$과 $\delta_2$ 가운데 작은 것으로 두자. $y \in f(U)$이고 $\lVert y - y_0 \rVert < \delta$이면 $y \in B(y_0, \delta_2) \subseteq W$이므로 앞 문단에 의해 $Dh(y) = Dg(y)$, $Dh(y_0) = Dg(y_0)$이고
$$
\begin{aligned}
&d_{\mathrm{op}}(Dh(y), Dh(y_0)) \\
&\quad = d_{\mathrm{op}}(Dg(y), Dg(y_0)) < \varepsilon
\end{aligned}
$$
이다. 다시 거리공간의 연속의 (1)에 의해 $Dh : f(U) \to L(\mathbb{R}^n, \mathbb{R}^n)$은 $y_0$에서 연속이고, $y_0$은 $f(U)$의 아무 점이었으므로 $Dh$는 연속이다. 1에 의해 $f(U)$는 열린집합이므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $h$는 연속미분가능하다.
:::

:::exercise[음함수 정리로 얻는 국소 역함수]
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 연속미분가능하고 $p \in U$에서 $Df(p)$가 가역이다. $\widetilde{U} = \{x \frown y : x \in \mathbb{R}^n,\ y \in U\}$로 두고, $F(x \frown y) = f(y) - x$로 정한 $F : \widetilde{U} \to \mathbb{R}^n$을 생각한다. 이 문제에서는 [[inverse-function-theorem|다변수 역함수 정리]]를 쓰지 않는다.

1. $\widetilde{U}$가 $\mathbb{R}^{2n}$의 열린집합이고 $F$가 연속미분가능함을 보이고, $z = x \frown y \in \widetilde{U}$에서 [[linear-implicit-function-theorem|선형 음함수 정리]]의 두 부분이 $DF(z)_x = (-1)i_{\mathbb{R}^n}$, $DF(z)_y = Df(y)$임을 보여라.
2. [[implicit-function-theorem|음함수 정리]]를 써서, $f(p) \in W$, $p \in W' \subseteq U$인 $\mathbb{R}^n$의 열린집합 $W$, $W'$과 연속미분가능한 $g : W \to \mathbb{R}^n$이 있어 모든 $x \in W$에서 $g(x) \in W'$, $f(g(x)) = x$이고 $g(f(p)) = p$, $Dg(f(p)) = Df(p)^{-1}$임을 보여라.
3. 2의 $W$, $W'$, $g$에 대하여 $V = \{y \in W' : f(y) \in W\}$로 두면, $f$를 $V$로 제한한 함수는 단사이고 $f(V) = W$임을 보여라.
:::

:::solution
이어 붙인 벡터와 그 번호 "이어 붙이기 (i)" 등은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이고, 규칙의 번호는 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 것이다. 이어 붙이기 (i)에 의해 $\mathbb{R}^{2n}$의 원소는 하나뿐인 방법으로 $x \frown y$로 쓰이므로 $F$는 함수로 잘 정해진다.

**1.** 규칙의 (2)의 선형사상 $P_1, P_2 : \mathbb{R}^{2n} \to \mathbb{R}^n$은 $P_1(x \frown y) = x$, $P_2(x \frown y) = y$이고, 같은 (2)에 의해 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이다. 이어 붙이기 (i)에 의해 $\widetilde{U} = \{z \in \mathbb{R}^{2n} : P_2(z) \in U\}$이고, $U$가 열린집합이므로 [[continuous-map|위상공간 사이의 연속함수]]의 정의에 의해 $\widetilde{U}$는 열린집합이다.

$P_1$, $P_2$를 $\widetilde{U}$로 제한한 사상은 규칙의 (2)에 의해 연속미분가능하고, 규칙의 (1)에 의해 모든 점에서 전미분이 차례로 $P_1$, $P_2$이다. $z \in \widetilde{U}$이면 $P_2(z) \in U$이므로, 규칙의 (6)을 $P_2|_{\widetilde{U}}$와 $f$에 쓰면 $z$에서의 값이 $f(P_2(z))$인 사상 $\widetilde{U} \to \mathbb{R}^n$은 연속미분가능하고 그 전미분은 $Df(P_2(z)) \circ P_2$이다. $F(z) = f(P_2(z)) + (-1)P_1(z)$이므로 규칙의 (3)에 의해 $F$는 연속미분가능하고, [[differentiation-rules-in-rn|전미분의 규칙]]의 (1)에 의해 $z = x \frown y$에서 $DF(z) = Df(y) \circ P_2 + (-1)P_1$이다. 선형 음함수 정리의 두 부분의 정의에 의해 $h, k \in \mathbb{R}^n$에서
$$
\begin{aligned}
DF(z)_x h &= DF(z)(h \frown 0_{\mathbb{R}^n}) \\
&= Df(y)0_{\mathbb{R}^n} - h \\
&= -h, \\
DF(z)_y k &= DF(z)(0_{\mathbb{R}^n} \frown k) \\
&= Df(y)k - 0_{\mathbb{R}^n} \\
&= Df(y)k
\end{aligned}
$$
이다. 선형사상은 $0_{\mathbb{R}^n}$을 $0_{\mathbb{R}^n}$으로 보낸다는 것을 썼다. 곧 $DF(z)_x = (-1)i_{\mathbb{R}^n}$이고 $DF(z)_y = Df(y)$이다.

**2.** 음함수 정리를 $m = n$과 열린집합 $\widetilde{U} \subseteq \mathbb{R}^{n+n}$, 연속미분가능한 $F$, 그 항목의 $p$, $q$로 $f(p)$, $p$를 두어 쓴다. $p \in U$이므로 $f(p) \frown p \in \widetilde{U}$이고, $F(f(p) \frown p) = f(p) - f(p) = 0_{\mathbb{R}^n}$이며, $A = DF(f(p) \frown p)$의 $A_y = Df(p)$는 1에 의해 가역이다. 따라서 음함수 정리의 (1)에 의해 $f(p) \in W$, $p \in W'$인 $\mathbb{R}^n$의 열린집합 $W$, $W'$과 연속미분가능한 $g : W \to \mathbb{R}^n$이 있어 다음이 성립한다. $\{x \frown y : x \in W,\ y \in W'\} \subseteq \widetilde{U}$이고, 모든 $x \in W$에서 $g(x) \in W'$이고 $F(x \frown g(x)) = 0_{\mathbb{R}^n}$이며, $y \in W'$이 $F(x \frown y) = 0_{\mathbb{R}^n}$을 만족하면 $y = g(x)$이고, $g(f(p)) = p$이다.

$y \in W'$이면 $f(p) \frown y \in \widetilde{U}$이므로 이어 붙이기 (i)의 유일성에 의해 $y \in U$이다. 곧 $W' \subseteq U$이다. $x \in W$이면 $F(x \frown g(x)) = f(g(x)) - x = 0_{\mathbb{R}^n}$이므로 $f(g(x)) = x$이다. 음함수 정리의 (2)와 1에 의해
$$
\begin{aligned}
&Dg(f(p)) \\
&\quad = (-1)\bigl(Df(p)^{-1} \circ (-1)i_{\mathbb{R}^n}\bigr) \\
&\quad = Df(p)^{-1}
\end{aligned}
$$
이다. 둘째 등호는 $Df(p)^{-1}$의 선형성에서 모든 $u$에서 $Df(p)^{-1}((-1)u) = (-1)Df(p)^{-1}u$라는 것이다.

**3.** $W' \subseteq U$이므로 $V \subseteq U$이고 $V$의 점에서 $f$의 값이 있다. $y, y' \in V$이고 $f(y) = f(y') = x$라 하자. $V$의 정의에 의해 $x \in W$이고 $y, y' \in W'$이며, $F(x \frown y) = f(y) - x = 0_{\mathbb{R}^n}$이고 $F(x \frown y') = 0_{\mathbb{R}^n}$이므로, 2의 유일성에 의해 $y = g(x) = y'$이다. 따라서 $f$를 $V$로 제한한 함수는 단사이다.

$V$의 정의에 의해 $f(V) \subseteq W$이다. 거꾸로 $x \in W$이면 2에 의해 $g(x) \in W'$이고 $f(g(x)) = x \in W$이므로 $g(x) \in V$이고 $x = f(g(x)) \in f(V)$이다. 따라서 $f(V) = W$이다.
:::

:::exercise[항등사상에 가까운 사상의 역]
$n$은 자연수이고 $f : \mathbb{R}^n \to \mathbb{R}^n$은 연속미분가능하며, 모든 $x \in \mathbb{R}^n$에서 $\lVert Df(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \tfrac{1}{2}$이다.

1. 모든 $x, x' \in \mathbb{R}^n$에서 $\lVert x - x' \rVert \le 2\lVert f(x) - f(x') \rVert$임을 보이고, $f$가 단사임을 보여라.
2. $f$가 전사임을 보여라.
3. $f$의 역함수 $h : \mathbb{R}^n \to \mathbb{R}^n$이 연속미분가능하고, 모든 $y$에서 $Dh(y) = \bigl(Df(h(y))\bigr)^{-1}$이며 $\lVert Dh(y) \rVert_{\mathrm{op}} \le 2$임을 보여라.
:::

:::solution
$\mathbb{R}^n$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고, [[convex-set|볼록집합]]의 (2)의 (i)에 의해 볼록이다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]는 $d(x, x') = \lVert x - x' \rVert$이다.

**1.** [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)를 $U = A = \mathbb{R}^n$, $T = i_{\mathbb{R}^n}$, $M = \tfrac{1}{2}$, 두 점 $p = x'$, $q = x$에 쓰면
$$
\begin{aligned}
&\lVert f(x) - f(x') - (x - x') \rVert \\
&\quad \le \tfrac{1}{2}\lVert x - x' \rVert
\end{aligned}
$$
이다. 왼쪽 노름 안의 벡터를 $r$로 두면 $x - x' = (f(x) - f(x')) - r$이므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 $\lVert -r \rVert = \lVert r \rVert$에 의해
$$
\begin{aligned}
\lVert x - x' \rVert &\le \lVert f(x) - f(x') \rVert + \lVert r \rVert \\
&\le \lVert f(x) - f(x') \rVert \\
&\quad + \tfrac{1}{2}\lVert x - x' \rVert
\end{aligned}
$$
이므로 $\tfrac{1}{2}\lVert x - x' \rVert \le \lVert f(x) - f(x') \rVert$이고, 양변에 $2$를 곱하면 구하는 부등식이다. $f(x) = f(x')$이면 $\lVert x - x' \rVert \le 0$이므로 $x = x'$이다. 따라서 $f$는 단사이다.

**2.** $y \in \mathbb{R}^n$을 정하고 $\psi(x) = x - f(x) + y$로 정한 $\psi : \mathbb{R}^n \to \mathbb{R}^n$을 생각한다. $x, x' \in \mathbb{R}^n$이면 $\psi(x) - \psi(x') = -\bigl(f(x) - f(x') - (x - x')\bigr)$이므로 1의 첫 부등식에 의해
$$
d(\psi(x), \psi(x')) \le \tfrac{1}{2}\, d(x, x')
$$
이다. 곧 $\psi$는 [[contraction-mapping|축소 사상과 고정점]]의 축소 상수 $\tfrac{1}{2}$의 축소 사상이다. [[convergence-and-completeness-of-rn|ℝⁿ 의 수렴과 완비성]]의 (4)에 의해 $(\mathbb{R}^n, d)$는 완비이고 $0_{\mathbb{R}^n}$을 원소로 가지므로 공집합이 아니다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $\psi(x) = x$인 $x$가 있고, 이 식은 $y - f(x) = 0_{\mathbb{R}^n}$, 곧 $f(x) = y$이다. 따라서 $f$는 전사이다.

**3.** $x \in \mathbb{R}^n$이라 하자. [[operator-norm|선형사상의 연산자 노름]]의 (4)에 의해 $\lVert i_{\mathbb{R}^n} \rVert_{\mathrm{op}} = 1$이고 $i_{\mathbb{R}^n}^{-1} = i_{\mathbb{R}^n}$이다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2)에 의해 $\lVert i_{\mathbb{R}^n} - Df(x) \rVert_{\mathrm{op}} = \lVert Df(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \tfrac{1}{2} = 1/(2\lVert i_{\mathbb{R}^n}^{-1} \rVert_{\mathrm{op}})$이므로, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)의 "특히"를 $A = i_{\mathbb{R}^n}$, $B = Df(x)$에 쓰면 $Df(x)$는 가역이고 $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2$이다.

따라서 $f$는 열린집합 $\mathbb{R}^n$ 위의 연속미분가능한 단사(1)이고 모든 점에서 전미분이 가역이므로, 문제 3을 $U = \mathbb{R}^n$에 쓸 수 있다. 2에 의해 $f(\mathbb{R}^n) = \mathbb{R}^n$이므로 문제 3의 $h$는 $f$의 역함수 $\mathbb{R}^n \to \mathbb{R}^n$이고, $h$는 연속미분가능하며 모든 $y$에서 $Dh(y) = \bigl(Df(h(y))\bigr)^{-1}$이다. 앞 문단을 $x = h(y)$에 쓰면 $\lVert Dh(y) \rVert_{\mathrm{op}} \le 2$이다. 이것은 1의 부등식에서 $x = h(y)$, $x' = h(y')$으로 둔 $\lVert h(y) - h(y') \rVert \le 2\lVert y - y' \rVert$와 같은 상수이다.
:::

:::exercise[음함수 정리에서 W′ 을 ℝ¹ 전체로 잡을 수 없는 예]
$n = m = 1$이고 $f(z) = (z_2^2 - z_1)e_1$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^1$을 생각한다. $e_1$은 $\mathbb{R}^1$의 표준기저, 곧 $1$에서의 값이 $1$인 원소이다.

1. $p = q = e_1$에서 [[implicit-function-theorem|음함수 정리]]의 가정이 성립함을 보이고, (1)이 주는 $g$에 대하여 $\partial_1 g_1(p)$를 구하라.
2. $p$를 품는 $\mathbb{R}^1$의 열린집합 $W$와 함수 $g : W \to \mathbb{R}^1$로서 "모든 $x \in W$와, $f(x \frown y) = 0_{\mathbb{R}^1}$인 모든 $y \in \mathbb{R}^1$에서 $y = g(x)$"를 만족하는 것은 없음을 보여라. 곧 음함수 정리의 (1)의 결론에서 $W'$을 $\mathbb{R}^1$ 전체로 잡을 수 없다.
3. 1에서 음함수 정리의 (1)이 주는 $W'$은 어느 것이든 $-e_1$을 원소로 갖지 않음을 보여라. 또 $p = e_1$, $q = -e_1$에서도 음함수 정리의 가정이 성립함을 보이고, 그때 (1)이 주는 함수 $\tilde{g}$에 대하여 $\partial_1 \tilde{g}_1(p)$를 구하라.
:::

:::solution
편도함수와 그 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. $c_1$, $c_2 : \mathbb{R}^2 \to \mathbb{R}$는 좌표 함수이다.

**1.** $\varphi = c_2 c_2 + (-1)c_1$, 곧 $\varphi(z) = z_2^2 - z_1$로 두면 $f = \varphi e_1$이고 $f_1 = \varphi$이다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)에 의해 $\varphi$는 연속미분가능하므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $f$는 연속미분가능하다. 편도함수의 (5)와 (6)의 (ii)에 의해 모든 $z$에서
$$
\begin{aligned}
\partial_1 f_1(z) &= 0 \cdot z_2 + z_2 \cdot 0 + (-1) \cdot 1 \\
&= -1, \\
\partial_2 f_1(z) &= 1 \cdot z_2 + z_2 \cdot 1 + (-1) \cdot 0 \\
&= 2z_2
\end{aligned}
$$
이다. $p \frown q = (1, 1)$에서 $f(p \frown q) = (1 - 1)e_1 = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(p \frown q) = 2 \ne 0$이므로, 음함수 정리의 (4)에 의해 $Df(p \frown q)$의 $y$ 부분이 가역이다. $\mathbb{R}^2$는 열린집합이므로 가정이 모두 성립하고, (4)의 식에 의해
$$
\partial_1 g_1(p) = -(-1) \cdot 2^{-1} = \tfrac{1}{2}
$$
이다.

**2.** 그런 $W$와 $g$가 있다고 하자. $x = p = e_1 \in W$에서 $y = e_1$과 $y = -e_1$은 $p \frown e_1 = (1, 1)$, $p \frown (-e_1) = (1, -1)$이므로 $f(p \frown e_1) = (1 - 1)e_1 = 0_{\mathbb{R}^1}$, $f(p \frown (-e_1)) = ((-1)^2 - 1)e_1 = 0_{\mathbb{R}^1}$을 만족하고, 가정에 의해 $e_1 = g(p) = -e_1$이다. 그런데 두 원소의 $1$에서의 값 $1$과 $-1$이 다르므로 이것은 맞지 않는다. 따라서 그런 $W$와 $g$는 없다.

**3.** 1의 $W$, $W'$, $g$에 대하여 $-e_1 \in W'$이라 하자. $p \in W$이고 2에서 본 것처럼 $f(p \frown (-e_1)) = 0_{\mathbb{R}^1}$이므로, 음함수 정리의 (1)의 유일성에 의해 $-e_1 = g(p)$이다. 그런데 같은 (1)에 의해 $g(p) = q = e_1$이므로 2와 같이 맞지 않는다. 따라서 $-e_1 \notin W'$이다.

$p = e_1$, $q = -e_1$이면 $f(p \frown q) = 0_{\mathbb{R}^1}$이고 $\partial_2 f_1(1, -1) = -2 \ne 0$이므로 1과 같은 이유로 음함수 정리의 가정이 성립하고, (4)에 의해
$$
\partial_1 \tilde{g}_1(p) = -(-1) \cdot (-2)^{-1} = -\tfrac{1}{2}
$$
이다. $\tilde{g}(p) = -e_1$이고 $g(p) = e_1$이므로 $g$와 $\tilde{g}$는 같은 점 $p$에서 다른 값을 갖는 두 함수이다. 음함수 정리가 해를 하나로 정하는 것은 $W'$ 안에서뿐이다.
:::

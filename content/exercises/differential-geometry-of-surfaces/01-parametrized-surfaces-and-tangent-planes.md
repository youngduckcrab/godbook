---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, A Tangent plane, 9.4 Exercise, p.83, first-order.tex:53–56"
    note: "문제 '접평면에 e₃ 이 들어 있는 점 근처의 그래프 꼴'의 3은 출처 Exercise 9.4 의 한 방향(접평면이 수직이면 그 점 근처가 z = f(x, y) 꼴의 그래프가 아니다)을 매개 곡면 하나에서 직접 보이는 것이다. 출처는 곡면 Σ 에 대한 동치를 묻고, 이 문제는 사상 (p₁, p₁p₂, p₂²) 의 한 점에서 그래프 꼴로 쓸 수 있는 좌표 평면과 쓸 수 없는 좌표 평면을 가르고 높이 함수를 식으로 구한다."
added: 2026-12-20
---

:::exercise[사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면]
$\mathbf{x}(p) = (p_1,\ p_1p_2,\ p_2^2)$로 정한 사상 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$을 생각한다.

1. $\mathbf{x}$가 모든 $k$에서 $k$번 연속미분가능함을 보이고, $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$를 구하라. 이 외적이 $0_{\mathbb{R}^3}$인 점은 원점뿐임을 보이고, $U_0 = \mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$로 둘 때 $\mathbf{x}|_{U_0}$이 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면임을 보여라.
2. $\mathbf{y} = \mathbf{x}|_{U_0}$으로 두자. $p = (1, 1)$에서 $\nu_{\mathbf{y}}(p)$를 구하고, $\mathbf{y}$의 $p$에서의 아핀 접평면이 $\{y \in \mathbb{R}^3 : 2y_1 - 2y_2 + y_3 = 1\}$임을 보여라.
3. $\mathbf{y}((0, 1)) = \mathbf{y}((0, -1))$임을 보여라. 곧 $\mathbf{y}$는 단사가 아니다.
:::

:::solution
**1.** 세 성분 함수 $p_1$, $p_1p_2$, $p_2^2$은 좌표 함수의 곱이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능하다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱과 합의 규칙과 (6)의 (ii)로 성분마다 편미분하면
$$
\begin{aligned}
\partial_1 \mathbf{x}(p) &= (1,\ p_2,\ 0), \\
\partial_2 \mathbf{x}(p) &= (0,\ p_1,\ 2p_2)
\end{aligned}
$$
이다. [[cross-product|외적]]의 정의에 의해
$$
\begin{aligned}
&\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
&\quad = (p_2 \cdot 2p_2 - 0 \cdot p_1,\ \\
&\qquad 0 \cdot 0 - 1 \cdot 2p_2, \\
&\qquad 1 \cdot p_1 - p_2 \cdot 0) \\
&\quad = (2p_2^2,\ -2p_2,\ p_1)
\end{aligned}
$$
이다. 이것이 $0_{\mathbb{R}^3}$이면 둘째 성분에서 $p_2 = 0$, 셋째 성분에서 $p_1 = 0$이므로 $p = 0_{\mathbb{R}^2}$이고, 거꾸로 $p = 0_{\mathbb{R}^2}$이면 세 성분이 모두 $0$이다. 따라서 [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (ii)의 집합 $U_0$은 정확히 $\mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$이고, 같은 번호에 의해 $\mathbf{x}|_{U_0}$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. $\mathbf{x}$ 자신은 원점에서 외적이 $0$이므로 $\mathbb{R}^2$ 위의 정칙 매개 곡면이 아니다.

**2.** 정칙 매개 곡면의 (3)의 (i)에 의해 $\mathbf{y}$의 편도함수는 $\mathbf{x}$의 것과 같으므로 $n = \partial_1 \mathbf{y}(p) \times \partial_2 \mathbf{y}(p) = (2, -2, 1)$이고 $\lVert n \rVert = \sqrt{4 + 4 + 1} = 3$이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해
$$
\nu_{\mathbf{y}}(p) = \Bigl(\frac{2}{3},\ -\frac{2}{3},\ \frac{1}{3}\Bigr)
$$
이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (3)에 의해 $T_p\mathbf{y} = \{w \in \mathbb{R}^3 : \langle w, n \rangle = 0\}$이다. 아핀 접평면의 정의에 의해 $y$가 아핀 접평면에 속하는 것은 정확히 $y - \mathbf{y}(p) \in T_p\mathbf{y}$일 때, 곧 $\langle y - \mathbf{y}(p), n \rangle = 0$일 때이다. $\mathbf{y}(p) = (1, 1, 1)$이고 $\langle \mathbf{y}(p), n \rangle = 2 - 2 + 1 = 1$이므로 이 조건은 $2y_1 - 2y_2 + y_3 = 1$이다.

**3.** 정의에 넣으면 $\mathbf{y}((0, 1)) = (0,\ 0,\ 1)$이고 $\mathbf{y}((0, -1)) = (0,\ 0,\ (-1)^2) = (0, 0, 1)$이다. 두 점 $(0, 1)$과 $(0, -1)$은 모두 $U_0$에 있고 서로 다르다.
:::

:::exercise[생성 곡선 (1 + t², t) 의 회전면]
$\alpha(t) = (1 + t^2,\ t)$로 정한 $\alpha : \mathbb{R} \to \mathbb{R}^2$와 그 [[surface-of-revolution|회전면]] $\mathbf{x} = \mathbf{x}_\alpha$를 생각한다.

1. $\alpha$가 회전면의 정의의 조건을 모든 $k$에서 만족함을 보이고, $\nu_{\mathbf{x}}(p)$를 $p_1$, $p_2$의 식으로 구하라.
2. $\mathbf{x}$의 상이 $\{y \in \mathbb{R}^3 : y_1^2 + y_2^2 = (1 + y_3^2)^2\}$임을 보여라.
3. $e_3 = (0, 0, 1) \in T_p\mathbf{x}$인 것은 정확히 $p_1 = 0$일 때임을 보여라.
4. $p = (1/2,\ 0)$에서 $\mathbf{x}$의 아핀 접평면이 $\{y \in \mathbb{R}^3 : y_3 = y_1 - 3/4\}$임을 보여라.
:::

:::solution
**1.** 성분 $1 + t^2$과 $t$는 다항식이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 (3)에 의해 모든 $k$에서 $k$번 연속미분가능하고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의에 의해 $\alpha$는 모든 $k$에서 $k$번 연속미분가능한 곡선이다. $\alpha'(t) = (2t,\ 1) \ne 0_{\mathbb{R}^2}$이므로 $\alpha$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 뜻으로 정칙 곡선이고, $\alpha_1(t) = 1 + t^2 \ge 1 > 0$이다. $I = \mathbb{R}$은 구간이면서 열린집합이므로 회전면의 정의의 조건이 모두 성립하고 $U_I = \mathbb{R}^2$이다. $\lVert \alpha'(p_1) \rVert = \sqrt{1 + 4p_1^2}$이므로 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (vi)에 의해
$$
\begin{aligned}
&\nu_{\mathbf{x}}(p) = \frac{1}{\sqrt{1 + 4p_1^2}} \\
&\qquad \cdot (-\cos p_2,\ -\sin p_2,\ 2p_1)
\end{aligned}
$$
이다.

**2.** 회전면의 (4)에 의해 $y$가 상에 속하는 것은 정확히 $(\sqrt{y_1^2 + y_2^2},\ y_3) \in \alpha(\mathbb{R})$일 때, 곧 $\sqrt{y_1^2 + y_2^2} = 1 + t^2$이고 $y_3 = t$인 실수 $t$가 있을 때이다. 그런 $t$는 $y_3$일 수밖에 없으므로 이 조건은 $\sqrt{y_1^2 + y_2^2} = 1 + y_3^2$이다. 이것이 성립하면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 양변을 제곱해 $y_1^2 + y_2^2 = (1 + y_3^2)^2$을 얻는다. 거꾸로 이것이 성립하면 $1 + y_3^2 \ge 0$이므로 같은 항목의 (2)의 $\sqrt{aa} = a$에 의해 $\sqrt{y_1^2 + y_2^2} = \sqrt{(1 + y_3^2)^2} = 1 + y_3^2$이다.

**3.** 접평면과 단위 법벡터의 (1)에 의해 $T_p\mathbf{x} = \{\nu_{\mathbf{x}}(p)\}^\perp$이므로, $e_3 \in T_p\mathbf{x}$인 것은 정확히 $\langle e_3, \nu_{\mathbf{x}}(p) \rangle = 0$일 때이다. 1에 의해 이 내적은 $2p_1/\sqrt{1 + 4p_1^2}$이고, 분모가 양수이므로 이것이 $0$인 것은 정확히 $p_1 = 0$일 때이다. 곧 접평면이 $e_3$을 품는 점은 가장 가는 위선 $p_1 = 0$ 위의 점뿐이다.

**4.** $p = (1/2, 0)$에서 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이므로 $\mathbf{x}(p) = (5/4,\ 0,\ 1/2)$이고, 1에 의해 $\nu = \nu_{\mathbf{x}}(p) = 2^{-1/2}(-1,\ 0,\ 1)$이다. [[tangent-plane-of-parametrized-surface|접평면]]의 아핀 접평면의 정의와 단위 법벡터의 (1)에 의해 $y$가 아핀 접평면에 속하는 것은 정확히 $\langle y - \mathbf{x}(p), \nu \rangle = 0$일 때, 곧
$$
-(y_1 - 5/4) + (y_3 - 1/2) = 0
$$
일 때이다. 이것은 $y_3 = y_1 - 3/4$이다.
:::

:::exercise[야코비 행렬식이 −1 인 매개변수 바꾸기]
$\varphi(q) = (q_2,\ q_1 + q_2^2)$, $\psi(p) = (p_2 - p_1^2,\ p_1)$로 정한 $\varphi, \psi : \mathbb{R}^2 \to \mathbb{R}^2$를 생각한다.

1. $\varphi$가 모든 $k$에서 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 $k$번 연속미분가능한 미분동형이고 그 역함수가 $\psi$이며, 모든 $q$에서 $\det\,[D\varphi(q)] = -1$임을 보여라.
2. $k$가 자연수이고 $U$가 $\mathbb{R}^2$의 열린집합이며 $\mathbf{x} : U \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이라 하자. $V = \psi(U)$로 두면 $V$는 열린집합이고 $\varphi$를 $V$로 제한한 것은 $V$에서 $U$로의 $k$번 연속미분가능한 미분동형이며, $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi|_V$가 모든 $q \in V$에서 $T_q\tilde{\mathbf{x}} = T_{\varphi(q)}\mathbf{x}$, $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\varphi(q))$를 만족함을 보여라.
3. $\mathbf{x}$가 문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 $\mathbf{y} : U_0 \to \mathbb{R}^3$일 때 $V = U_0$임을 보이고, $q = (0, 1)$에서 $\nu_{\tilde{\mathbf{x}}}(q)$를 $\tilde{\mathbf{x}}$의 편도함수로 직접 계산해 2와 맞는지 확인하라.
:::

:::solution
**1.** $\varphi(\psi(p)) = (p_1,\ (p_2 - p_1^2) + p_1^2) = p$이고 $\psi(\varphi(q)) = ((q_1 + q_2^2) - q_2^2,\ q_2) = q$이다. 앞의 것에서 $\varphi(q) = \varphi(q')$이면 $q = \psi(\varphi(q)) = \psi(\varphi(q')) = q'$이므로 $\varphi$는 단사이고, 뒤의 것에서 모든 $p$가 $\varphi(\psi(p))$로 상에 들어 있으므로 전사이다. 곧 $\varphi$는 [[injective-surjective-bijective|전단사]]이고, $(p, q) \in \varphi^{-1}$인 것은 정확히 $\varphi(q) = p$, 곧 $q = \psi(p)$일 때이므로 [[inverse-function|역관계와 역함수]]의 역함수는 $\psi$이다. 두 사상의 성분은 좌표 함수의 곱과 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 성분마다 편미분하면 [[jacobian-matrix|야코비 행렬]]은
$$
[D\varphi(q)] = \begin{pmatrix} 0 & 1 \\ 1 & 2q_2 \end{pmatrix}
$$
이고 그 행렬식은 $0 \cdot 2q_2 - 1 \cdot 1 = -1 \ne 0$이므로 $D\varphi(q)$는 가역이다. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (ii)에 의해 $\varphi$는 모든 $k$에서 $k$번 연속미분가능한 미분동형이다.

**2.** 미분동형의 (3)의 (ii)에 의해 $\psi = \varphi^{-1}$도 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 $k$번 연속미분가능한 미분동형이고, (3)의 (iv)를 $\psi$와 열린집합 $U$에 쓰면 $V = \psi(U)$는 열린집합이다. 또 (3)의 (iv)를 $\varphi$와 $V$에 쓰면 $q \in V$에서의 값이 $\varphi(q)$인 함수 $V \to \varphi(V)$는 $k$번 연속미분가능한 미분동형이고, $\varphi(V) = \varphi(\psi(U)) = U$이다. 따라서 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (ii)에 의해 $\tilde{\mathbf{x}}$는 $V$ 위의 $k$번 연속미분가능한 정칙 매개 곡면이고, (3)에 의해 $T_q\tilde{\mathbf{x}} = T_{\varphi(q)}\mathbf{x}$이다. 1에 의해 $\det\,[D\varphi(q)] = -1 < 0$이므로 (4)에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\varphi(q))$이다.

**3.** $\psi(0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$이고 $\psi$는 전단사이므로 $\psi(\mathbb{R}^2 - \{0\}) = \mathbb{R}^2 - \{\psi(0)\} = \mathbb{R}^2 - \{0\}$, 곧 $V = U_0$이다. 이때
$$
\tilde{\mathbf{x}}(q) = \bigl(q_2,\ q_2(q_1 + q_2^2),\ (q_1 + q_2^2)^2\bigr)
$$
이고, 성분마다 편미분하면
$$
\begin{aligned}
\partial_1 \tilde{\mathbf{x}}(q) &= \bigl(0,\ q_2,\ 2(q_1 + q_2^2)\bigr), \\
\partial_2 \tilde{\mathbf{x}}(q) &= \bigl(1,\ q_1 + 3q_2^2, \\
&\qquad 4q_2(q_1 + q_2^2)\bigr)
\end{aligned}
$$
이다. $q = (0, 1)$에서 $\partial_1 \tilde{\mathbf{x}}(q) = (0, 1, 2)$, $\partial_2 \tilde{\mathbf{x}}(q) = (1, 3, 4)$이고 [[cross-product|외적]]의 정의에 의해 그 외적은 $(1 \cdot 4 - 2 \cdot 3,\ 2 \cdot 1 - 0 \cdot 4,\ 0 \cdot 3 - 1 \cdot 1) = (-2, 2, -1)$이다. 노름이 $3$이므로 단위 법벡터의 정의에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = (-2/3,\ 2/3,\ -1/3)$이다. 한편 $\varphi(q) = (1, 1)$이고 문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 2에서 $\nu_{\mathbf{y}}((1, 1)) = (2/3,\ -2/3,\ 1/3)$이므로 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{y}}(\varphi(q))$이다. 2와 맞는다.
:::

:::exercise[접평면에 e₃ 이 들어 있는 점 근처의 그래프 꼴]
문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 $\mathbf{y} : U_0 \to \mathbb{R}^3$과 $p = (0, 1)$을 생각한다. $n = \partial_1 \mathbf{y}(p) \times \partial_2 \mathbf{y}(p)$로 둔다.

1. $n$을 구하고, [[local-graph-form-of-a-surface|매개 곡면의 국소 그래프 꼴]]의 (2)를 쓸 수 있는 $l \in \{1, 2, 3\}$을 모두 찾아라. $e_3 \in T_p\mathbf{y}$임을 보여라.
2. $l = 1$, $O = \{q \in U_0 : q_2 > 0\}$으로 그 항목의 (2)를 써서 얻는 $V$, $W$, $h$를 생각하자. $W$의 모든 점 $w$에서 $w_2 > 0$이고 $h(w) = w_1/\sqrt{w_2}$임을 보여라.
3. $p \in V' \subseteq U_0$인 열린집합 $V'$을 아무것이나 잡아도, $\mathbf{y}(V')$은 $\{y \in \mathbb{R}^3 : (y_1, y_2) \in W',\ y_3 = h'((y_1, y_2))\}$ 꼴(여기서 $W' \subseteq \mathbb{R}^2$이고 $h' : W' \to \mathbb{R}$는 함수)의 집합이 될 수 없음을 보여라.
:::

:::solution
**1.** 문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 1에서 외적은 $(2p_2^2, -2p_2, p_1)$이므로 $n = (2, -2, 0)$이다. [[local-graph-form-of-a-surface|매개 곡면의 국소 그래프 꼴]]의 (2)의 가정은 $n_l \ne 0$이므로, 쓸 수 있는 $l$은 정확히 $1$과 $2$이다. $n_3 = 0$이므로 그 항목의 (1)의 (iii)에 의해 $e_3 \in T_p\mathbf{y}$이다.

**2.** $O$는 $U_0$과 열린 반평면 $\{q : q_2 > 0\}$의 교집합이므로 열린집합이고 $p \in O$이다. $l = 1$이면 $(s, t) = (2, 3)$이므로 국소 그래프 꼴의 (2)의 (i)의 $\varphi : V \to W$는 $\varphi(q) = (\mathbf{y}_2(q), \mathbf{y}_3(q)) = (q_1q_2,\ q_2^2)$이고, 이것은 전단사이다. $w \in W$를 잡고 $q = \varphi^{-1}(w) \in V$로 두면 $V \subseteq O$이므로 $q_2 > 0$이고 $w = (q_1q_2,\ q_2^2)$이다. 따라서 $w_2 = q_2^2 > 0$이고, $q_2 > 0$이고 $q_2q_2 = w_2$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $q_2 = \sqrt{w_2}$, 그러면 $q_1 = w_1/q_2 = w_1/\sqrt{w_2}$이다. 그 항목의 (2)의 (ii)에 의해 $\mathbf{y}(\varphi^{-1}(w))$의 $l = 1$에서의 값이 $h(w)$이므로
$$
h(w) = \mathbf{y}_1(q) = q_1 = \frac{w_1}{\sqrt{w_2}}
$$
이다.

**3.** $V'$이 열린집합이고 $p = (0, 1) \in V'$이므로 $B(p, \rho) \subseteq V'$인 양수 $\rho$가 있고, $\varepsilon = \rho/2$로 두면 $(0,\ 1 + \varepsilon) \in V'$이다. 두 점의 상은 $\mathbf{y}(p) = (0, 0, 1)$과 $\mathbf{y}((0, 1 + \varepsilon)) = (0,\ 0,\ (1 + \varepsilon)^2)$이고, $(1 + \varepsilon)^2 > 1$이므로 서로 다르다. 그런데 주어진 꼴의 집합에서는 $(y_1, y_2)$가 같은 두 점의 셋째 성분이 둘 다 $h'((y_1, y_2))$로 같다. 두 상은 $(y_1, y_2) = (0, 0)$이 같고 셋째 성분이 다르므로 $\mathbf{y}(V')$은 그런 꼴의 집합이 아니다. 1의 $n_3 = 0$, 곧 $e_3 \in T_p\mathbf{y}$인 점에서는 $l = 3$의 그래프 꼴이 실제로 깨진다.
:::

:::exercise[단위 법벡터는 상의 점의 함수가 아님을 보여라]
$U = \{p \in \mathbb{R}^2 : -1 < p_2 < 1\}$로 두고, $R(p) = 2 + p_2\cos(p_1/2)$로 쓰며
$$
\begin{aligned}
\mathbf{x}(p) = \bigl(&R(p)\cos p_1,\ R(p)\sin p_1, \\
&p_2\sin(p_1/2)\bigr)
\end{aligned}
$$
로 정한 $\mathbf{x} : U \to \mathbb{R}^3$을 생각한다.

1. $C = \cos(p_1/2)$, $S = \sin(p_1/2)$, $c = \cos p_1$, $s = \sin p_1$, $R = R(p)$로 쓸 때
   $$
   \begin{aligned}
   &\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \\
   &\quad = \bigl(RcS - \tfrac{1}{2}p_2 s, \\
   &\qquad RsS + \tfrac{1}{2}p_2 c,\ -RC\bigr)
   \end{aligned}
   $$
   이고 그 노름의 제곱이 $R^2 + p_2^2/4$임을 보여라. 이로부터 $\mathbf{x}$가 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면임을 보여라.
2. 모든 $p \in U$에서 $(p_1 + 2\pi,\ -p_2) \in U$이고 $\mathbf{x}((p_1 + 2\pi, -p_2)) = \mathbf{x}(p)$, $\nu_{\mathbf{x}}((p_1 + 2\pi, -p_2)) = -\nu_{\mathbf{x}}(p)$임을 보여라.
3. 모든 $p \in U$에서 $\nu_{\mathbf{x}}(p) = N(\mathbf{x}(p))$인 함수 $N : \mathbf{x}(U) \to \mathbb{R}^3$은 없음을 보여라.
:::

:::solution
**1.** 성분 함수는 $\cos$, $\sin$과 좌표 함수의 상수배를 합성한 것들의 곱과 합이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 $\cos$, $\sin$은 무한 번 미분가능하므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능하다. 같은 항목의 (1)의 도함수 $\cos' = -\sin$, $\sin' = \cos$와 [[chain-rule|연쇄법칙]]으로 성분마다 편미분하면, $\partial_1 R = -\tfrac{1}{2}p_2 S$, $\partial_2 R = C$이므로
$$
\begin{aligned}
a &= \partial_1 \mathbf{x}(p) \\
&= \bigl(-\tfrac{1}{2}p_2 S c - R s,\ -\tfrac{1}{2}p_2 S s + R c, \\
&\qquad \tfrac{1}{2}p_2 C\bigr), \\
b &= \partial_2 \mathbf{x}(p) = (Cc,\ Cs,\ S)
\end{aligned}
$$
이다. [[cross-product|외적]]의 정의에 의해 $a \times b$의 첫째 성분은
$$
\begin{aligned}
&\bigl(-\tfrac{1}{2}p_2 S s + R c\bigr)S - \tfrac{1}{2}p_2 C \cdot Cs \\
&= RcS - \tfrac{1}{2}p_2 s(S^2 + C^2) \\
&= RcS - \tfrac{1}{2}p_2 s
\end{aligned}
$$
이고, 둘째 성분은
$$
\begin{aligned}
&\tfrac{1}{2}p_2 C \cdot Cc - \bigl(-\tfrac{1}{2}p_2 S c - R s\bigr)S \\
&= \tfrac{1}{2}p_2 c(C^2 + S^2) + RsS \\
&= RsS + \tfrac{1}{2}p_2 c
\end{aligned}
$$
이며, 셋째 성분은
$$
\begin{aligned}
&\bigl(-\tfrac{1}{2}p_2 S c - R s\bigr)Cs \\
&\quad - \bigl(-\tfrac{1}{2}p_2 S s + R c\bigr)Cc \\
&= -RC(s^2 + c^2) = -RC
\end{aligned}
$$
이다. 여기서 [[cosine-and-sine|코사인과 사인]]의 (4)의 $C^2 + S^2 = 1$, $c^2 + s^2 = 1$을 썼다. 노름의 제곱을 전개하면 첫째와 둘째 성분의 엇갈린 항은 $-RcSp_2s + RsSp_2c = 0$으로 지워지므로
$$
\begin{aligned}
&R^2S^2(c^2 + s^2) + \tfrac{1}{4}p_2^2(s^2 + c^2) \\
&\quad + R^2C^2 \\
&\quad = R^2 + \tfrac{1}{4}p_2^2
\end{aligned}
$$
이다. 코사인과 사인의 (4)에 의해 $|C| \le 1$이고 $|p_2| < 1$이므로 $R \ge 2 - |p_2| > 1$이어서 이 값은 양수이다. 따라서 외적은 $0_{\mathbb{R}^3}$이 아니고 $\mathbf{x}$는 [[regular-parametrized-surface|정칙 매개 곡면]]이다.

**2.** $|-p_2| = |p_2| < 1$이므로 $(p_1 + 2\pi, -p_2) \in U$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\cos(p_1 + 2\pi) = c$, $\sin(p_1 + 2\pi) = s$, $\cos(p_1/2 + \pi) = -C$, $\sin(p_1/2 + \pi) = -S$이다. $p' = (p_1 + 2\pi, -p_2)$에서 이 값들을 1의 기호로 쓰면 $C' = -C$, $S' = -S$, $c' = c$, $s' = s$, $p_2' = -p_2$이고, $R(p') = 2 + (-p_2)(-C) = R$이다. 따라서 $\mathbf{x}(p')$의 셋째 성분은 $(-p_2)(-S) = p_2S$이고 앞의 두 성분도 같으므로 $\mathbf{x}(p') = \mathbf{x}(p)$이다. 1의 외적에 넣으면 셋 모두 부호가 바뀐다. 예컨대 첫째 성분은 $R c (-S) - \tfrac{1}{2}(-p_2)s = -(RcS - \tfrac{1}{2}p_2s)$이고, 셋째 성분은 $-R(-C) = RC$이다. 노름은 1에 의해 $p_2^2$에만 기대므로 같다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해 $\nu_{\mathbf{x}}(p') = -\nu_{\mathbf{x}}(p)$이다.

**3.** 그런 $N$이 있다고 하자. 2를 $p = (0, 0)$에 쓰면 $\mathbf{x}((2\pi, 0)) = \mathbf{x}((0, 0))$이므로
$$
\begin{aligned}
\nu_{\mathbf{x}}((2\pi, 0)) &= N(\mathbf{x}((2\pi, 0))) \\
&= N(\mathbf{x}((0, 0))) \\
&= \nu_{\mathbf{x}}((0, 0))
\end{aligned}
$$
이다. 2에 의해 왼쪽은 $-\nu_{\mathbf{x}}((0, 0))$이므로 $\nu_{\mathbf{x}}((0, 0)) = 0_{\mathbb{R}^3}$이 되어, 단위 법벡터의 (1)의 $\lVert \nu_{\mathbf{x}}((0, 0)) \rVert = 1$에 어긋난다. 실제로 1에서 $p = (0, 0)$이면 $C = 1$, $S = 0$, $c = 1$, $s = 0$, $R = 2$이므로 외적은 $(0, 0, -2)$이고 $\nu_{\mathbf{x}}((0, 0)) = (0, 0, -1)$, $\nu_{\mathbf{x}}((2\pi, 0)) = (0, 0, 1)$이다. 두 매개변수의 상은 같은 점 $(2, 0, 0)$이다. 단위 법벡터는 상의 점이 아니라 매개변수 영역의 점에 붙는다.
:::

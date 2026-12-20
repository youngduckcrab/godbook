---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Exercises 2.1 의 7, 9, p.42"
    note: "문제 '넓이와 E 가 같아도 길이를 지키지 않는 두 평면'의 발상(넓이를 지키는 것만으로는 길이를 지키지 않는다)은 출처 Exercises 2.1 의 9(람베르트 사영은 넓이를 지키지만 등거리도 등각도 아니다)와 7(넓이를 지키고 등각이면 국소 등거리)과 같은 쪽의 물음이다. 이 문제는 평면과 층밀림 평면이라는 일차 사상 하나로 보인다."
added: 2026-12-20
---

:::exercise[사상 (p₁, p₁p₂, p₂²) 의 제1 기본 형식]
1단원 연습문제의 문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 정칙 매개 곡면 $\mathbf{y} : U_0 \to \mathbb{R}^3$, $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$를 생각한다.

1. $E_{\mathbf{y}}$, $F_{\mathbf{y}}$, $G_{\mathbf{y}}$를 구하고, 모든 $p \in U_0$에서 $E_{\mathbf{y}}(p)G_{\mathbf{y}}(p) - F_{\mathbf{y}}(p)^2 = \lVert \partial_1 \mathbf{y}(p) \times \partial_2 \mathbf{y}(p) \rVert^2$임을 직접 확인하라.
2. $p = (1, 1)$에서 두 좌표 방향 사이의 각 $\angle(\partial_1 \mathbf{y}(p), \partial_2 \mathbf{y}(p))$의 코사인을 구하라.
3. $F_{\mathbf{y}}(p) = 0$인 점 $p \in U_0$을 모두 찾고, $\mathbf{y}$가 직교 매개화가 아님을 보여라.
:::

:::solution
**1.** 1단원 연습문제의 그 문제의 풀이에서 $\partial_1 \mathbf{y}(p) = (1, p_2, 0)$, $\partial_2 \mathbf{y}(p) = (0, p_1, 2p_2)$이고 외적은 $(2p_2^2, -2p_2, p_1)$이다. [[first-fundamental-form|제1 기본 형식]]의 정의에 의해
$$
\begin{aligned}
E_{\mathbf{y}}(p) &= 1 + p_2^2, \\
F_{\mathbf{y}}(p) &= p_1p_2, \\
G_{\mathbf{y}}(p) &= p_1^2 + 4p_2^2
\end{aligned}
$$
이다. 그러면
$$
\begin{aligned}
&E_{\mathbf{y}}G_{\mathbf{y}} - F_{\mathbf{y}}^2 \\
&\quad = p_1^2 + 4p_2^2 + p_1^2p_2^2 + 4p_2^4 - p_1^2p_2^2 \\
&\quad = 4p_2^4 + 4p_2^2 + p_1^2
\end{aligned}
$$
이고, 외적의 노름의 제곱 $(2p_2^2)^2 + (-2p_2)^2 + p_1^2$도 같은 식이다. 이것은 제1 기본 형식의 (3)의 등식 $EG - F^2 = \lVert \partial_1 \mathbf{y} \times \partial_2 \mathbf{y} \rVert^2$를 이 예에서 확인한 것이다.

**2.** $p = (1, 1)$이면 $E = 2$, $F = 1$, $G = 5$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (2)에 의해
$$
\begin{aligned}
\cos \angle\bigl(\partial_1 \mathbf{y}(p),\ \partial_2 \mathbf{y}(p)\bigr) &= \frac{1}{\sqrt{2 \cdot 5}} \\
&= \frac{1}{\sqrt{10}}
\end{aligned}
$$
이다.

**3.** $F_{\mathbf{y}}(p) = p_1p_2 = 0$인 것은 정확히 $p_1 = 0$이거나 $p_2 = 0$일 때이다. 따라서 $F_{\mathbf{y}}$가 $0$인 점은 두 좌표축에서 원점을 뺀 것이다. 2의 점 $(1, 1) \in U_0$에서 $F_{\mathbf{y}} = 1 \ne 0$이므로 $\mathbf{y}$는 직교 매개화의 정의를 만족하지 않는다. 각과 직교 매개화의 (3)의 (i)로 말하면, 좌표 방향이 수직인 점은 두 좌표축 위의 점뿐이다.
:::

:::exercise[현수면 위에서 경선과 같은 각을 이루는 곡선]
$\alpha(t) = (\cosh t,\ t)$의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, 곧 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (ii)의 현수면 $\mathbf{x}(p) = (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1)$을 생각한다. $a > 0$이고 $c(t) = (t, t)$로 정한 곡선 $c : [0, a] \to \mathbb{R}^2$를 생각한다.

1. $\ell(\mathbf{x} \circ c) = \sqrt{2}\sinh a$임을 보여라.
2. 모든 $t \in [0, a]$에서 $\mathbf{x} \circ c$의 속도 $(\mathbf{x} \circ c)'(t)$와 그 점을 지나는 경선의 속도 $\partial_1 \mathbf{x}(c(t))$ 사이의 각의 코사인이 $1/\sqrt{2}$임을 보여라.
:::

:::solution
**1.** 각과 직교 매개화의 (5)의 (ii)에 의해 $\mathbf{x}$는 $U_{\mathbb{R}} = \mathbb{R}^2$ 위의 등각 매개화이고 $E_{\mathbf{x}}(p) = G_{\mathbf{x}}(p) = (\cosh p_1)^2$, $F_{\mathbf{x}}(p) = 0$이다. $c(t) = 0_{\mathbb{R}^2} + t(e_1 + e_2)$이고 $U_{\mathbb{R}} = \mathbb{R}^2$이다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (3)의 (ii)를 $p = 0$, $v = e_1 + e_2$, $h = a$로 쓰면 근호 안은 $c(t)$에서의 $E + 2F + G = 2(\cosh t)^2$이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $\cosh t \ge 1 > 0$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2(\cosh t)^2} = \sqrt{2}\cosh t$이다. 쌍곡코사인과 쌍곡사인의 (4)에 의해 $\sinh' = \cosh$이고 $\cosh$는 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리 (첫째 꼴)]]의 (2)와 쌍곡코사인과 쌍곡사인의 (1)의 $\sinh 0 = 0$에 의해
$$
\begin{aligned}
\ell(\mathbf{x} \circ c) &= \sqrt{2}\int_0^a \cosh t\,dt \\
&= \sqrt{2}\sinh a
\end{aligned}
$$
이다.

**2.** $t \in [0, a]$, $p = c(t)$로 두자. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i), (iv)에 의해 $c$는 미분가능하고 $c'(t) = (1, 1)$이다. 곡선 $d(s) = p + se_1$도 같은 번호에 의해 $s = 0$에서 미분가능하고 $d(0) = p$, $d'(0) = e_1$이며 $\mathbf{x} \circ d$는 $p$를 지나는 경선을 다시 매긴 것이다. 각과 직교 매개화의 (2)를 $h = c'(t) = (1, 1)$, $h' = e_1$로 쓰면 $\mathbf{I}_{\mathbf{x}}(p) = E\,I_2$($E = (\cosh t)^2$)이므로
$$
\begin{aligned}
&\cos \angle\bigl((\mathbf{x} \circ c)'(t),\ \partial_1 \mathbf{x}(p)\bigr) \\
&\quad = \frac{E \cdot 1}{\sqrt{2E \cdot E}} = \frac{1}{\sqrt{2}}
\end{aligned}
$$
이다. 여기서 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $(\mathbf{x} \circ c)'(t) = D\mathbf{x}(p)(1, 1)$이고, [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_1 \mathbf{x}(p) = D\mathbf{x}(p)e_1$이다. 곧 이 각은 $t$에 기대지 않는다. 같은 계산은 등각 매개화라면 어느 곡면에서도 같은 값을 준다. 각과 직교 매개화의 (4)에 의해 각이 매개변수 평면의 $(1, 1)$과 $e_1$ 사이의 각과 같기 때문이다.
:::

:::exercise[포물선을 돌린 회전면의 띠의 넓이]
$I = \{t \in \mathbb{R} : t > 0\}$이고 $\alpha(t) = (t,\ t^2/2)$로 정한 $\alpha : I \to \mathbb{R}^2$를 생각한다. $0 < b_1 < b_2$, $c$가 실수이고 $T = \{p \in \mathbb{R}^2 : b_1 \le p_1 \le b_2,\ c \le p_2 \le c + 2\pi\}$라 하자.

1. $\alpha$의 회전면 $\mathbf{x}_\alpha$가 정의되고 $E_{\mathbf{x}_\alpha}(p) = 1 + p_1^2$, $F_{\mathbf{x}_\alpha}(p) = 0$, $G_{\mathbf{x}_\alpha}(p) = p_1^2$임을 보여라.
2. 아래 등식을 보이고, $b_1 = \sqrt{3}$, $b_2 = 2\sqrt{2}$일 때의 값을 구하라.
   $$
   \begin{aligned}
   &\operatorname{Area}(\mathbf{x}_\alpha; T) \\
   &\quad = \frac{2\pi}{3}\Bigl((1 + b_2^2)^{3/2} \\
   &\qquad - (1 + b_1^2)^{3/2}\Bigr)
   \end{aligned}
   $$
:::

:::solution
**1.** $I$는 구간이면서 열린집합이다. 성분 $t$와 $t^2/2$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 (3)에 의해 모든 $k$에서 $k$번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의에 의해 $\alpha$는 그런 곡선이고, $\alpha'(t) = (1, t) \ne 0_{\mathbb{R}^2}$이므로 정칙 곡선이며, $I$ 위에서 $\alpha_1(t) = t > 0$이다. 따라서 [[surface-of-revolution|회전면]]의 정의의 조건이 모두 성립한다. $\lVert \alpha'(p_1) \rVert^2 = 1 + p_1^2$, $\alpha_1(p_1)^2 = p_1^2$이므로 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 보이려는 식이 나온다.

**2.** $[b_1, b_2] \subseteq I$이므로 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (6)에 의해
$$
\operatorname{Area}(\mathbf{x}_\alpha; T) = 2\pi\int_{b_1}^{b_2} s\sqrt{1 + s^2}\,ds
$$
이다. $u(s) = (1 + s^2)^{3/2}/3$로 두자. $1 + s^2 > 0$이고 $1 + s^2$은 모든 $k$에서 $k$번 연속미분가능하므로 실함수의 고계 도함수의 규칙의 (6)에 의해 $u$는 미분가능하고
$$
\begin{aligned}
u'(s) &= \frac{1}{3} \cdot \frac{3}{2}(1 + s^2)^{1/2} \cdot 2s \\
&= s\sqrt{1 + s^2}
\end{aligned}
$$
이며 이것은 연속이다. 여기서 $(1 + s^2)^{1/2} = \sqrt{1 + s^2}$은 같은 번호의 마지막 문장이 쓰는 일치이다. [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리 (첫째 꼴)]]의 (2)에 의해 적분은 $u(b_2) - u(b_1)$이고, $2\pi$를 곱하면 보이려는 식이다. $b_1 = \sqrt{3}$이면 $(1 + 3)^{3/2} = 8$이고, $b_2 = 2\sqrt{2}$이면 $(1 + 8)^{3/2} = 27$이므로 넓이는 $(2\pi/3)(27 - 8) = 38\pi/3$이다.
:::

:::exercise[등각 매개화에 일차 사상을 합성하기]
$U$가 공집합이 아닌 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 등각 매개화라 하자. $A$가 가역인 $2 \times 2$ 행렬이고 $\varphi_A(q) = Aq$로 정한 $\varphi_A : \mathbb{R}^2 \to \mathbb{R}^2$에 대하여 $V = \{q \in \mathbb{R}^2 : Aq \in U\}$로 둔다.

1. $V$가 공집합이 아닌 열린집합이고, $\tilde{\mathbf{x}}(q) = \mathbf{x}(Aq)$로 정한 $\tilde{\mathbf{x}} : V \to \mathbb{R}^3$이 정칙 매개 곡면이며 모든 $q \in V$에서 $\mathbf{I}_{\tilde{\mathbf{x}}}(q) = E_{\mathbf{x}}(Aq)\,A^TA$임을 보여라.
2. $\tilde{\mathbf{x}}$가 등각 매개화인 것은 정확히 $A^TA = \lambda I_2$인 양수 $\lambda$가 있을 때임을 보여라.
3. $A = \begin{pmatrix} 3 & -4 \\ 4 & 3 \end{pmatrix}$이면 $\tilde{\mathbf{x}}$가 등각 매개화이고, $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$이면 직교 매개화이지만 등각 매개화가 아님을 보여라.
4. 1–2에서 $U$가 공집합이 아니라는 가정을 빼면 2의 "정확히 … 일 때"가 거짓이 됨을 보여라.
:::

:::solution
**1.** [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (4)에 의해 $\varphi_A$와 $\varphi_{A^{-1}}$은 모든 $k$에서 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 $k$번 연속미분가능한 미분동형이다. $q \in V$인 것은 정확히 $Aq \in U$, 곧 $q = A^{-1}(Aq) \in \varphi_{A^{-1}}(U)$일 때이므로 $V = \varphi_{A^{-1}}(U)$이고, 같은 항목의 (3)의 (iv)에 의해 $V$는 열린집합이다. $U$의 원소 $u$가 있으면 $A^{-1}u \in V$이므로 $V$는 공집합이 아니다. $\varphi_A$의 야코비 행렬은 모든 점에서 $A$이고(같은 항목의 (4)) $\det A \ne 0$이므로, [[transformation-of-first-fundamental-form|제1 기본 형식의 변환]]의 머리말의 가정이 $\varphi = \varphi_A|_V$로 성립해 $\tilde{\mathbf{x}}$는 정칙 매개 곡면이다. 그 항목의 (1)에 의해
$$
\mathbf{I}_{\tilde{\mathbf{x}}}(q) = A^T\,\mathbf{I}_{\mathbf{x}}(Aq)\,A
$$
이다. $\mathbf{x}$가 등각 매개화이므로 $\mathbf{I}_{\mathbf{x}}(Aq) = E_{\mathbf{x}}(Aq)I_2$이고, 오른쪽은 $E_{\mathbf{x}}(Aq)A^TA$이다.

**2.** $A^TA$의 성분을 $m_{ij}$로 쓰자. $A$의 첫째 열을 $a_1$, 둘째 열을 $a_2$라 하면 $m_{11} = \lVert a_1 \rVert^2$, $m_{12} = m_{21} = \langle a_1, a_2 \rangle$, $m_{22} = \lVert a_2 \rVert^2$이다. 1에 의해 $E_{\tilde{\mathbf{x}}}(q) = E_{\mathbf{x}}(Aq)m_{11}$, $F_{\tilde{\mathbf{x}}}(q) = E_{\mathbf{x}}(Aq)m_{12}$, $G_{\tilde{\mathbf{x}}}(q) = E_{\mathbf{x}}(Aq)m_{22}$이다.

$A^TA = \lambda I_2$이면 모든 $q$에서 $F_{\tilde{\mathbf{x}}}(q) = 0$이고 $E_{\tilde{\mathbf{x}}}(q) = G_{\tilde{\mathbf{x}}}(q) = \lambda E_{\mathbf{x}}(Aq)$이므로 $\tilde{\mathbf{x}}$는 등각 매개화이다.

거꾸로 $\tilde{\mathbf{x}}$가 등각 매개화라 하자. 1에 의해 $V$에 점 $q$가 있고, [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $E_{\mathbf{x}}(Aq) > 0$이다. $F_{\tilde{\mathbf{x}}}(q) = 0$에서 $m_{12} = 0$, $E_{\tilde{\mathbf{x}}}(q) = G_{\tilde{\mathbf{x}}}(q)$에서 $m_{11} = m_{22}$이다. $A$가 가역이므로 $a_1 \ne 0_{\mathbb{R}^2}$이어서 $\lambda = m_{11} > 0$이고 $A^TA = \lambda I_2$이다.

**3.** 첫째 $A$에서 $a_1 = (3, 4)$, $a_2 = (-4, 3)$이므로 $\lVert a_1 \rVert^2 = \lVert a_2 \rVert^2 = 25$, $\langle a_1, a_2 \rangle = -12 + 12 = 0$이고 $\det A = 9 + 16 = 25 \ne 0$이다. 곧 $A^TA = 25I_2$이므로 2에 의해 등각 매개화이다. 둘째 $A$에서 $A^TA$는 대각성분이 $1$, $4$인 대각행렬이므로 1에 의해 $F_{\tilde{\mathbf{x}}} = 0$이어서 직교 매개화이지만, $1 \ne 4$이므로 2에 의해 등각 매개화가 아니다. 이때 $G_{\tilde{\mathbf{x}}} = 4E_{\tilde{\mathbf{x}}}$이다.

**4.** $U = \emptyset$이면 $\mathbf{x}$는 공집합 위의 사상이고 정칙 매개 곡면이며 등각 매개화이다(조건이 원소마다 묻는 것이기 때문이다). 이때 $V = \emptyset$이고, 어떤 가역 $A$에서도 $\tilde{\mathbf{x}}$는 등각 매개화이다. 3의 둘째 $A$는 $A^TA = \lambda I_2$를 만족하지 않으므로 2의 "⇒" 방향이 깨진다. 2의 증명에서 $V$의 점 $q$를 하나 쓴 곳이 이 가정이 쓰이는 곳이다.
:::

:::exercise[넓이와 E 가 같아도 길이를 지키지 않는 두 평면]
$\mathbf{q}(p) = (p_1, p_2, 0)$과 $\tilde{\mathbf{q}}(p) = (p_1 + p_2,\ p_2,\ 0)$으로 정한 $\mathbf{q}, \tilde{\mathbf{q}} : \mathbb{R}^2 \to \mathbb{R}^3$을 생각한다.

1. 둘이 모두 정칙 매개 곡면이고 $E_{\mathbf{q}} = E_{\tilde{\mathbf{q}}} = 1$, $F_{\mathbf{q}} = 0$, $F_{\tilde{\mathbf{q}}} = 1$, $G_{\mathbf{q}} = 1$, $G_{\tilde{\mathbf{q}}} = 2$임을 보여라.
2. 콤팩트하고 조르당 가측인 모든 $S \subseteq \mathbb{R}^2$에서 $\operatorname{Area}(\mathbf{q}; S) = \operatorname{Area}(\tilde{\mathbf{q}}; S)$임을 보여라.
3. $c(t) = (0, t)$로 정한 $c : [0, 1] \to \mathbb{R}^2$에서 $\ell(\mathbf{q} \circ c) = 1$, $\ell(\tilde{\mathbf{q}} \circ c) = \sqrt{2}$임을 보이고, $\mathbf{q}$와 $\tilde{\mathbf{q}}$가 곡선의 길이를 지키며 대응하지 않음을 보여라.
:::

:::solution
**1.** 두 사상의 성분은 좌표 함수의 합이나 상수이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 편미분하면 $\partial_1 \mathbf{q} = (1, 0, 0)$, $\partial_2 \mathbf{q} = (0, 1, 0)$, $\partial_1 \tilde{\mathbf{q}} = (1, 0, 0)$, $\partial_2 \tilde{\mathbf{q}} = (1, 1, 0)$이다. [[cross-product|외적]]의 정의에 의해 두 외적은 모두 $(0, 0, 1) \ne 0_{\mathbb{R}^3}$이므로 둘 다 [[regular-parametrized-surface|정칙 매개 곡면]]이다. [[first-fundamental-form|제1 기본 형식]]의 정의에 넣으면 $\tilde{\mathbf{q}}$에서 $E = 1$, $F = \langle (1, 0, 0), (1, 1, 0) \rangle = 1$, $G = 2$이고, $\mathbf{q}$에서 $E = G = 1$, $F = 0$이다.

**2.** 두 매개 곡면 모두 모든 점에서 $EG - F^2 = 1$이다($\tilde{\mathbf{q}}$에서 $2 - 1 = 1$). [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 정의에 의해 두 넓이는 모두 값이 $1$인 함수의 $S$ 위의 적분이므로 같다. 같은 항목의 (7)의 (i)에 의해 그 값은 $\operatorname{vol}(S)$이다.

**3.** $c$는 $c(t) = 0 + te_2$이므로 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (3)의 (ii)를 $v = e_2$, $h = 1$로 쓸 수 있고, 근호 안은 $G$이다. 따라서 $\ell(\mathbf{q} \circ c) = \int_0^1 1\,dt = 1$, $\ell(\tilde{\mathbf{q}} \circ c) = \int_0^1 \sqrt{2}\,dt = \sqrt{2}$이다. 값이 다르므로 [[length-preserving-maps-and-first-fundamental-form|곡선의 길이를 지키는 대응과 제1 기본 형식]]의 정의를 만족하지 않는다. 그 항목의 (1)로 보면, 1에서 $G$가 다르므로 (가)가 거짓이고 따라서 (나)도 거짓이다.

2와 1은 넓이와 $E$가 같다는 것만으로는 그 항목의 (1)의 (가)가 성립하지 않는다는 것을 보여 준다. 넓이 요소 $EG - F^2$은 같아도 $F$와 $G$가 각각 같지는 않다.
:::

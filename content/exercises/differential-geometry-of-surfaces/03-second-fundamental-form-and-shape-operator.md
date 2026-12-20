---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Exercises 2.2 의 2(a), 3(c)(d), p.53; 7, p.54"
    note: "문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'은 출처 Exercises 2.2 의 2(a)(모양 연산자의 행렬이 I⁻¹II 임을 보여라)의 식을 한 점에서 계산하는 것이다. 문제 '제1 기본 형식이 같고 제2 기본 형식이 다른 현수면과 나선면'은 출처 3(c)(d)(나선면과 현수면의 II, H, K 를 구하라)와 같은 두 곡면을 쓴다. 문제 '제2 기본 형식을 행렬식으로 쓰기'의 따름(∂₁∂₁x 가 0 이면 det Shape ≤ 0)은 출처 7(선직면의 K ≤ 0)과 같은 발상이다."
added: 2026-12-20
---

:::exercise[사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬]
1단원 연습문제의 문제 '사상 (p₁, p₁p₂, p₂²) 의 정칙인 점과 접평면'의 정칙 매개 곡면 $\mathbf{y} : U_0 \to \mathbb{R}^3$, $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$를 생각하고, $w(p) = \sqrt{p_1^2 + 4p_2^2 + 4p_2^4}$로 쓴다.

1. $L_{\mathbf{y}}(p) = 0$, $M_{\mathbf{y}}(p) = -2p_2/w(p)$, $N_{\mathbf{y}}(p) = 2p_1/w(p)$임을 보여라.
2. $p = (1, 1)$에서 $[\operatorname{Shape}_{\mathbf{y}}(p)]_{\mathcal{B}_p}$를 구하라.
3. 2의 행렬로 바인가르텐 방정식이 주는 $\partial_1 \nu_{\mathbf{y}}(p)$와, $\nu_{\mathbf{y}}$를 직접 편미분한 $\partial_1 \nu_{\mathbf{y}}(p)$가 같음을 확인하라.
4. 2의 행렬이 대칭행렬이 아님을 보이고, 이것이 [[shape-operator-is-self-adjoint|모양 연산자는 자기수반이다]]의 (2)와 어긋나지 않는 까닭을 설명하라.
:::

:::solution
**1.** 2단원 연습문제의 같은 곡면의 계산과 1단원 연습문제의 풀이에서 $\partial_1 \mathbf{y}(p) = (1, p_2, 0)$, $\partial_2 \mathbf{y}(p) = (0, p_1, 2p_2)$, 외적 $n = (2p_2^2, -2p_2, p_1)$이고, $\lVert n \rVert^2 = 4p_2^4 + 4p_2^2 + p_1^2$이므로 $\lVert n \rVert = w(p)$이다. 한 번 더 편미분하면
$$
\begin{aligned}
\partial_1 \partial_1 \mathbf{y}(p) &= (0, 0, 0), \\
\partial_2 \partial_1 \mathbf{y}(p) &= (0, 1, 0), \\
\partial_2 \partial_2 \mathbf{y}(p) &= (0, 0, 2)
\end{aligned}
$$
이다. [[second-fundamental-form|제2 기본 형식]]의 정의와 $\nu_{\mathbf{y}}(p) = n/w(p)$에 의해 $L_{\mathbf{y}}(p) = 0$, $M_{\mathbf{y}}(p) = -2p_2/w(p)$, $N_{\mathbf{y}}(p) = 2p_1/w(p)$이다.

**2.** $p = (1, 1)$이면 $w(p) = 3$이므로 $L = 0$, $M = -2/3$, $N = 2/3$이고, 2단원 연습문제의 그 계산에서 $E = 2$, $F = 1$, $G = 5$, $\Delta = EG - F^2 = 9$이다. $\mathbf{y}$는 모든 $k$에서 $k$번 연속미분가능하므로 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (1)과 (2)를 쓸 수 있고
$$
\begin{aligned}
9a_{1,1} &= GL - FM = 2/3, \\
9a_{1,2} &= GM - FN = -4, \\
9a_{2,1} &= EM - FL = -4/3, \\
9a_{2,2} &= EN - FM = 2
\end{aligned}
$$
이다. 따라서
$$
[\operatorname{Shape}_{\mathbf{y}}(p)]_{\mathcal{B}_p} = \begin{pmatrix} 2/27 & -4/9 \\ -4/27 & 2/9 \end{pmatrix}
$$
이다.

**3.** 모양 연산자의 행렬의 (3)에 의해
$$
\begin{aligned}
\partial_1 \nu_{\mathbf{y}}(p) &= -\tfrac{2}{27}(1, 1, 0) + \tfrac{4}{27}(0, 1, 2) \\
&= \bigl(-\tfrac{2}{27},\ \tfrac{2}{27},\ \tfrac{8}{27}\bigr)
\end{aligned}
$$
이다. 직접 편미분하자. $\nu_{\mathbf{y}} = n/w$이고 $\partial_1 n = (0, 0, 1)$이며, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)의 $\sqrt{f}$의 미분계수를 $p_1$에 대한 함수에 쓰면 $\partial_1 w = p_1/w$이다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 규칙으로
$$
\partial_1 \nu_{\mathbf{y}}(p) = \frac{\partial_1 n(p)}{w(p)} - \frac{p_1}{w(p)^3}\,n(p)
$$
이고, $p = (1, 1)$에서 $(0, 0, 1)/3 - (2, -2, 1)/27 = (-2/27,\ 2/27,\ 8/27)$이다. 두 값이 같다.

**4.** $(1, 2)$ 성분 $-4/9$와 $(2, 1)$ 성분 $-4/27$이 다르므로 대칭이 아니다. 모양 연산자는 자기수반이다의 (2)는 정규직교 기저에 관한 행렬이 대칭이라는 것이다. $\mathcal{B}_p = (\partial_1 \mathbf{y}(p), \partial_2 \mathbf{y}(p))$는 $F = 1 \ne 0$이므로 직교하지도 않고, 그 진술의 대상이 아니다. 실제로 그 항목의 (1)이 말하는 자기수반은 모양 연산자의 행렬의 (1)의 $\mathbf{I}_{\mathbf{y}}(p)A = \mathbf{II}_{\mathbf{y}}(p)$가 대칭이라는 꼴로 나타난다. 여기서 $\mathbf{I}A$는
$$
\begin{aligned}
&\begin{pmatrix} 2 & 1 \\ 1 & 5 \end{pmatrix}\begin{pmatrix} 2/27 & -4/9 \\ -4/27 & 2/9 \end{pmatrix} \\
&\quad = \begin{pmatrix} 0 & -2/3 \\ -2/3 & 2/3 \end{pmatrix}
\end{aligned}
$$
이고 이것은 대칭이며 1의 $\mathbf{II}$와 같다.
:::

:::exercise[생성 곡선 (1 + t², t) 의 회전면의 제2 기본 형식]
1단원 연습문제의 문제 '생성 곡선 (1 + t², t) 의 회전면'의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, $\alpha(t) = (1 + t^2, t)$를 생각한다.

1. 다음 등식을 보여라.
   $$
   \begin{aligned}
   L_{\mathbf{x}}(p) &= \frac{-2}{\sqrt{1 + 4p_1^2}}, \\
   M_{\mathbf{x}}(p) &= 0, \\
   N_{\mathbf{x}}(p) &= \frac{1 + p_1^2}{\sqrt{1 + 4p_1^2}}
   \end{aligned}
   $$
2. 모든 $p$에서 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p}$가 대각행렬임을 보이고 그 대각성분을 구하라.
3. 모든 $p$에서 $\det \operatorname{Shape}_{\mathbf{x}}(p) < 0$임을 보여라.
:::

:::solution
**1.** [[surface-of-revolution|회전면]]의 (1)에 의해 $\partial_1 \mathbf{x}(p) = (2p_1\cos p_2,\ 2p_1\sin p_2,\ 1)$, $\partial_2 \mathbf{x}(p) = (-(1 + p_1^2)\sin p_2,\ (1 + p_1^2)\cos p_2,\ 0)$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)로 한 번 더 편미분하면
$$
\begin{aligned}
\partial_1 \partial_1 \mathbf{x}(p) &= (2\cos p_2,\ 2\sin p_2,\ 0), \\
\partial_2 \partial_1 \mathbf{x}(p) &= (-2p_1\sin p_2,\ \\
&\qquad 2p_1\cos p_2,\ 0), \\
\partial_2 \partial_2 \mathbf{x}(p) &= \bigl(-(1 + p_1^2)\cos p_2, \\
&\qquad -(1 + p_1^2)\sin p_2,\ 0\bigr)
\end{aligned}
$$
이다. 1단원 연습문제의 그 문제의 1에서 $\nu_{\mathbf{x}}(p) = (1 + 4p_1^2)^{-1/2}(-\cos p_2, -\sin p_2, 2p_1)$이다. [[second-fundamental-form|제2 기본 형식]]의 정의에 넣고 [[cosine-and-sine|코사인과 사인]]의 (4)의 $\cos^2 + \sin^2 = 1$을 쓰면
$$
\begin{aligned}
&L = \frac{-2\cos^2 p_2 - 2\sin^2 p_2}{\sqrt{1 + 4p_1^2}} \\
&\quad = \frac{-2}{\sqrt{1 + 4p_1^2}}, \\
&M \\
&= \frac{2p_1(\sin p_2\cos p_2 - \cos p_2\sin p_2)}{\sqrt{1 + 4p_1^2}} \\
&\quad = 0, \\
&N = \frac{(1 + p_1^2)(\cos^2 p_2 + \sin^2 p_2)}{\sqrt{1 + 4p_1^2}}
\end{aligned}
$$
이고 마지막은 보이려는 $N$이다.

**2.** [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $F_{\mathbf{x}} = 0$, $E_{\mathbf{x}}(p) = 1 + 4p_1^2$, $G_{\mathbf{x}}(p) = (1 + p_1^2)^2$이다. 1에서 $M = 0$이고 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능하므로 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (6)의 (iii)에 의해 그 행렬은 대각성분이
$$
\begin{aligned}
\frac{L}{E} &= \frac{-2}{(1 + 4p_1^2)^{3/2}}, \\
\frac{N}{G} &= \frac{1}{(1 + p_1^2)\sqrt{1 + 4p_1^2}}
\end{aligned}
$$
인 대각행렬이다. 모양 연산자의 행렬의 (3)으로 말하면 $\partial_1 \nu_{\mathbf{x}}(p) = -(L/E)\,\partial_1 \mathbf{x}(p)$, $\partial_2 \nu_{\mathbf{x}}(p) = -(N/G)\,\partial_2 \mathbf{x}(p)$이다.

**3.** 모양 연산자의 행렬의 (4)에 의해 $\det \operatorname{Shape}_{\mathbf{x}}(p)$의 부호는 $LN - M^2 = LN$의 부호와 같다. 1에서 $L < 0 < N$이므로 $LN < 0$이다.
:::

:::exercise[제2 기본 형식을 행렬식으로 쓰기]
$U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이라 하자.

1. 모든 $p \in U$와 $i, j \in \{1, 2\}$에서 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이
   $$
   \frac{\det\bigl[\partial_1 \mathbf{x}(p)\ \ \partial_2 \mathbf{x}(p)\ \ \partial_i \partial_j \mathbf{x}(p)\bigr]}{\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert}
   $$
   임을 보여라. 여기서 $[a\ b\ c]$는 열이 $a$, $b$, $c$인 $3 \times 3$ 행렬이다.
2. 모든 $p \in U$에서 $\partial_1 \partial_1 \mathbf{x}(p) = 0_{\mathbb{R}^3}$이면, 모든 $p$에서 $\det \operatorname{Shape}_{\mathbf{x}}(p) = -M_{\mathbf{x}}(p)^2/\Delta(p) \le 0$임을 보여라. 여기서 $\Delta = E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2$이다.
3. 1단원 연습문제의 곡면 $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$가 2의 가정을 만족함을 보이고, 1의 식으로 $p = (1, 1)$에서 $N_{\mathbf{y}}(p)$를 다시 구하라.
:::

:::solution
**1.** [[second-fundamental-form|제2 기본 형식]]의 (2)에 의해 $(i, j)$ 성분은 $\langle \partial_i \partial_j \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$이다. $n = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 두면 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해 $\nu_{\mathbf{x}}(p) = n/\lVert n \rVert$이므로 이 성분은 $\langle n, \partial_i \partial_j \mathbf{x}(p) \rangle / \lVert n \rVert$이다. [[cross-product|외적]]의 (2)에 의해 $\langle a \times b, c \rangle = \det[a\ b\ c]$이므로 분자는 보이려는 행렬식이다.

**2.** 정의에 의해 $L_{\mathbf{x}}(p) = \langle \partial_1 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle = 0$이다. [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (4)에 의해
$$
\det \operatorname{Shape}_{\mathbf{x}}(p) = \frac{LN - M^2}{\Delta} = \frac{-M^2}{\Delta}
$$
이고, [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $\Delta > 0$이므로 이 값은 $0$ 이하이다. 등호는 $M_{\mathbf{x}}(p) = 0$일 때 성립한다.

**3.** 앞 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 1에서 $\partial_1 \partial_1 \mathbf{y}(p) = 0_{\mathbb{R}^3}$이다. $p = (1, 1)$에서
$$
\begin{aligned}
\det\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 2 & 2 \end{pmatrix} &= 1 \cdot (1 \cdot 2 - 0 \cdot 2) \\
&= 2
\end{aligned}
$$
이고 외적의 노름은 $3$이므로 $N_{\mathbf{y}}(p) = 2/3$이다. 이것은 그 문제의 1의 $2p_1/w(p) = 2/3$과 같다. 2에 의해 $\det \operatorname{Shape}_{\mathbf{y}}(p) = -(2/3)^2/9 = -4/81$이다.
:::

:::exercise[야코비 행렬식이 −1 인 매개변수 바꾸기와 제2 기본 형식]
1단원 연습문제의 문제 '야코비 행렬식이 −1 인 매개변수 바꾸기'의 $\varphi(q) = (q_2,\ q_1 + q_2^2)$와 $\tilde{\mathbf{y}} = \mathbf{y} \circ \varphi|_{U_0}$, $q = (0, 1)$을 생각한다. 여기서 $\mathbf{y}(p) = (p_1, p_1p_2, p_2^2)$이고, 그 문제의 3에서 $V = U_0$이다.

1. 매개변수 바꾸기의 변환식으로 $\mathbf{II}_{\tilde{\mathbf{y}}}(q)$를 구하라.
2. $L_{\tilde{\mathbf{y}}}(q)$를 $\tilde{\mathbf{y}}$의 이계 편도함수와 단위 법벡터로 직접 구해 1과 맞는지 확인하라.
3. $\operatorname{Shape}_{\tilde{\mathbf{y}}}(q)$의 행렬식과 대각합을 $\operatorname{Shape}_{\mathbf{y}}(\varphi(q))$의 것과 비교하라.
:::

:::solution
**1.** 1단원 연습문제의 그 문제의 1에 의해 $\varphi$는 모든 $k$에서 $k$번 연속미분가능한 미분동형이고 $J = [D\varphi(q)] = \begin{pmatrix} 0 & 1 \\ 1 & 2q_2 \end{pmatrix}$, $\det J = -1$이므로 $\varepsilon = -1$이다. $q = (0, 1)$이면 $\varphi(q) = (1, 1)$, $J = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$이다. 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 2에서 $\mathbf{II}_{\mathbf{y}}((1, 1)) = \begin{pmatrix} 0 & -2/3 \\ -2/3 & 2/3 \end{pmatrix}$이다. [[second-fundamental-form-under-change-of-parameters|매개변수를 바꿀 때의 제2 기본 형식]]의 (2)에 의해
$$
\begin{aligned}
\mathbf{II}_{\tilde{\mathbf{y}}}(q) &= -J^T\,\mathbf{II}_{\mathbf{y}}((1, 1))\,J \\
&= -\begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} -2/3 & -4/3 \\ 2/3 & 2/3 \end{pmatrix} \\
&= -\begin{pmatrix} 2/3 & 2/3 \\ 2/3 & 0 \end{pmatrix}
\end{aligned}
$$
이다. 곧 $L_{\tilde{\mathbf{y}}}(q) = -2/3$, $M_{\tilde{\mathbf{y}}}(q) = -2/3$, $N_{\tilde{\mathbf{y}}}(q) = 0$이다.

**2.** 1단원 연습문제의 그 문제의 3에서 $\partial_1 \tilde{\mathbf{y}}(q) = (0,\ q_2,\ 2(q_1 + q_2^2))$이고 $\nu_{\tilde{\mathbf{y}}}((0, 1)) = (-2/3,\ 2/3,\ -1/3)$이다. 한 번 더 $q_1$로 편미분하면 $\partial_1 \partial_1 \tilde{\mathbf{y}}(q) = (0, 0, 2)$이다. 제2 기본 형식의 정의에 의해 $L_{\tilde{\mathbf{y}}}((0, 1)) = 2 \cdot (-1/3) = -2/3$이고 1과 같다.

**3.** 매개변수를 바꿀 때의 제2 기본 형식의 (4)에 의해 $\det \operatorname{Shape}_{\tilde{\mathbf{y}}}(q) = \det \operatorname{Shape}_{\mathbf{y}}(\varphi(q))$이고 대각합은 $\varepsilon = -1$배이다. 문제 '사상 (p₁, p₁p₂, p₂²) 의 모양 연산자의 행렬'의 2의 행렬에서 $\det = (2/27)(2/9) - (-4/9)(-4/27) = 4/243 - 16/243 = -4/81$이고 $\operatorname{tr} = 2/27 + 6/27 = 8/27$이므로, $\det \operatorname{Shape}_{\tilde{\mathbf{y}}}(q) = -4/81$, $\operatorname{tr} \operatorname{Shape}_{\tilde{\mathbf{y}}}(q) = -8/27$이다.

1의 값으로 직접 확인하자. 1단원 연습문제의 그 문제의 3의 편도함수에서 $q = (0, 1)$일 때 $\tilde{E} = 5$, $\tilde{F} = \langle (0, 1, 2), (1, 3, 4) \rangle = 11$, $\tilde{G} = 26$이고 $\tilde{\Delta} = 130 - 121 = 9$이다. [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (4)에 의해
$$
\begin{aligned}
\det &= \frac{(-2/3) \cdot 0 - (-2/3)^2}{9} \\
&= -\frac{4}{81}, \\
\operatorname{tr} &= \bigl(5 \cdot 0 - 2 \cdot 11 \cdot (-2/3) \\
&\qquad + 26 \cdot (-2/3)\bigr)/9 \\
&= \frac{44/3 - 52/3}{9} = -\frac{8}{27}
\end{aligned}
$$
이다. 매개변수를 바꾸면 법벡터가 뒤집혀 대각합의 부호가 바뀌고, 행렬식은 그대로이다.
:::

:::exercise[제1 기본 형식이 같고 제2 기본 형식이 다른 현수면과 나선면]
[[examples-of-first-fundamental-form|제1 기본 형식의 예]]의 (2)의 현수면 $\mathbf{k}(p) = (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1)$과 $\mathbf{y}(p) = (\sinh p_1 \cos p_2,\ \sinh p_1 \sin p_2,\ p_2)$를 생각한다. 그 항목의 (2)의 (iii)에 의해 모든 $p$에서 $\mathbf{I}_{\mathbf{k}}(p) = \mathbf{I}_{\mathbf{y}}(p)$이다.

1. 모든 $p \in \mathbb{R}^2$에서 $\mathbf{II}_{\mathbf{k}}(p) = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$, $\mathbf{II}_{\mathbf{y}}(p) = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$임을 보여라.
2. 1로부터, 정의역이 같은 두 정칙 매개 곡면의 제1 기본 형식이 모든 점에서 같아도 제2 기본 형식은 어느 점에서도 같지 않을 수 있음을 보여라.
3. 두 모양 연산자의 행렬식은 모든 점에서 같음을 보여라.
:::

:::solution
**1.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)의 $\cosh' = \sinh$, $\sinh' = \cosh$와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)로 성분마다 편미분한다. 이 풀이에서 $c = \cos p_2$, $s = \sin p_2$, $\mathrm{ch} = \cosh p_1$, $\mathrm{sh} = \sinh p_1$로 쓴다.

$\mathbf{k}$에서 $\partial_1 \mathbf{k} = (\mathrm{sh}\,c,\ \mathrm{sh}\,s,\ 1)$, $\partial_2 \mathbf{k} = (-\mathrm{ch}\,s,\ \mathrm{ch}\,c,\ 0)$이고, [[cross-product|외적]]의 정의와 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 외적은 $(-\mathrm{ch}\,c,\ -\mathrm{ch}\,s,\ \mathrm{sh}\,\mathrm{ch})$이다. 그 노름의 제곱은 $\mathrm{ch}^2(1 + \mathrm{sh}^2) = \mathrm{ch}^4$이므로(쌍곡코사인과 쌍곡사인의 (2)) $\nu_{\mathbf{k}}(p) = (-c,\ -s,\ \mathrm{sh})/\mathrm{ch}$이다. 이계 편도함수는
$$
\begin{aligned}
\partial_1 \partial_1 \mathbf{k} &= (\mathrm{ch}\,c,\ \mathrm{ch}\,s,\ 0), \\
\partial_2 \partial_1 \mathbf{k} &= (-\mathrm{sh}\,s,\ \mathrm{sh}\,c,\ 0), \\
\partial_2 \partial_2 \mathbf{k} &= (-\mathrm{ch}\,c,\ -\mathrm{ch}\,s,\ 0)
\end{aligned}
$$
이므로 [[second-fundamental-form|제2 기본 형식]]의 정의에 의해 $L = -(c^2 + s^2) = -1$, $M = (\mathrm{sh}\,sc - \mathrm{sh}\,cs)/\mathrm{ch} = 0$, $N = c^2 + s^2 = 1$이다.

$\mathbf{y}$에서 $\partial_1 \mathbf{y} = (\mathrm{ch}\,c,\ \mathrm{ch}\,s,\ 0)$, $\partial_2 \mathbf{y} = (-\mathrm{sh}\,s,\ \mathrm{sh}\,c,\ 1)$이고 외적은 $(\mathrm{ch}\,s,\ -\mathrm{ch}\,c,\ \mathrm{ch}\,\mathrm{sh})$이다. 노름은 마찬가지로 $\mathrm{ch}^2$이므로 $\nu_{\mathbf{y}}(p) = (s,\ -c,\ \mathrm{sh})/\mathrm{ch}$이다. 이계 편도함수는
$$
\begin{aligned}
\partial_1 \partial_1 \mathbf{y} &= (\mathrm{sh}\,c,\ \mathrm{sh}\,s,\ 0), \\
\partial_2 \partial_1 \mathbf{y} &= (-\mathrm{ch}\,s,\ \mathrm{ch}\,c,\ 0), \\
\partial_2 \partial_2 \mathbf{y} &= (-\mathrm{sh}\,c,\ -\mathrm{sh}\,s,\ 0)
\end{aligned}
$$
이므로 $L = (\mathrm{sh}\,cs - \mathrm{sh}\,sc)/\mathrm{ch} = 0$, $M = (-s^2 - c^2) = -1$, $N = (-\mathrm{sh}\,cs + \mathrm{sh}\,sc)/\mathrm{ch} = 0$이다.

**2.** 두 매개 곡면은 모두 $\mathbb{R}^2$ 위에서 정의되고 제1 기본 형식이 같다. 1의 두 행렬은 $(1, 1)$ 성분이 $-1$과 $0$으로 다르므로 어느 점에서도 같지 않다. 따라서 제2 기본 형식은 제1 기본 형식만으로 정해지지 않는다.

**3.** [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (4)에 의해 행렬식은 $(LN - M^2)/\Delta$이고 두 곡면에서 $\Delta = \mathrm{ch}^4$로 같다. 분자는 $\mathbf{k}$에서 $(-1)(1) - 0 = -1$, $\mathbf{y}$에서 $0 - (-1)^2 = -1$이므로 두 행렬식은 모두 $-1/(\cosh p_1)^4$이다. 대각합은 두 곡면 모두 $(E \cdot N - 2F \cdot M + G \cdot L)/\Delta = 0$이다($\mathbf{k}$에서 $E = G$, $L = -N$이고 $\mathbf{y}$에서 $L = N = 0$, $F = 0$).
:::

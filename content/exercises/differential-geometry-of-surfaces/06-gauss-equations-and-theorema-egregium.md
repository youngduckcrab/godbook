---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 2, p.64"
    note: "문제 '회전 포물면의 크리스토펠 기호와 가우스 방정식'은 출처 연습문제 2 와 발상이 겹친다. 출처는 (d)에서 단위 속력 생성 곡선의 회전면의 크리스토펠 기호를 구하고 가우스 방정식이 성립함을 확인하게 하고, 이 문제는 단위 속력이 아닌 생성 곡선 (s, s²) 의 회전면에서 같은 일을 한다."
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 5, p.64"
    note: "문제 '유사구의 등각 매개화'는 출처 연습문제 5 가 보이게 하는 등각 매개화의 가우스 곡률 공식 K = −(1/(2λ))∇²(ln λ) 를 한 회전면에 쓰는 계산이다."
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 12, p.65"
    note: "문제 '현수면과 유사구 사이의 대응'은 출처 연습문제 12 와 같은 주제(가우스 곡률과 제1 기본 형식의 관계, 국소적으로 길이를 지키는 대응이 없다는 것)를 다룬다. 출처는 가우스 곡률이 같은데 제1 기본 형식이 다른 두 매개화를 주고, 이 문제는 가우스 곡률이 다르다는 것으로 어떤 매개변수 바꾸기로도 대응이 없음을 보이게 한다."
added: 2026-12-20
---

:::exercise[회전 포물면의 크리스토펠 기호와 가우스 방정식]
$I = \{s \in \mathbb{R} : s > 0\}$ 위의 $\alpha(s) = (s,\ s^2)$의 회전면을 $\mathbf{x} = \mathbf{x}_\alpha$라 하자. 곧 $p_1 > 0$에서 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ p_1^2)$이다.

1. 모든 $p \in U_I$에서 여섯 크리스토펠 기호를 구하라.
2. $p = (1, 0)$에서 세 이계 편도함수를 직접 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$, $\nu_{\mathbf{x}}(p)$로 나타내어 1의 값을 확인하고, 그 점의 $L$, $M$, $N$을 읽어라.
3. 가우스 방정식으로 모든 $p \in U_I$에서 $K_{\mathbf{x}}(p) = 4/(1 + 4p_1^2)^2$임을 보여라.
:::

:::solution
$\alpha$는 성분이 다항함수이고 $\alpha'(s) = (1, 2s) \ne 0_{\mathbb{R}^2}$, $\alpha_1(s) = s > 0$이므로 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다.

**1.** $\alpha_1' = 1$, $\alpha''(s) = (0, 2)$, $\lVert \alpha'(s) \rVert^2 = 1 + 4s^2$, $\langle \alpha'(s), \alpha''(s) \rangle = 4s$이므로 [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호를 제1 기본 형식으로 쓰기]]의 (5)에 의해
$$
\begin{aligned}
\Gamma^{\mathbf{x},1}_{11}(p) &= \frac{4p_1}{1 + 4p_1^2}, \\
\Gamma^{\mathbf{x},2}_{12}(p) &= \frac{1}{p_1}, \\
\Gamma^{\mathbf{x},1}_{22}(p) &= -\frac{p_1}{1 + 4p_1^2}
\end{aligned}
$$
이고 $\Gamma^{\mathbf{x},2}_{11} = \Gamma^{\mathbf{x},1}_{12} = \Gamma^{\mathbf{x},2}_{22} = 0$이다.

**2.** 성분마다 편미분하면
$$
\begin{aligned}
\partial_1 \mathbf{x}(p) &= (\cos p_2,\ \sin p_2,\ 2p_1), \\
\partial_2 \mathbf{x}(p) &= (-p_1 \sin p_2,\ p_1 \cos p_2, \\
&\qquad 0), \\
\partial_1 \partial_1 \mathbf{x}(p) &= (0,\ 0,\ 2), \\
\partial_1 \partial_2 \mathbf{x}(p) &= (-\sin p_2,\ \cos p_2,\ 0), \\
\partial_2 \partial_2 \mathbf{x}(p) &= (-p_1 \cos p_2,\ -p_1 \sin p_2, \\
&\qquad 0)
\end{aligned}
$$
이다. $p = (1, 0)$에서 $\partial_1 \mathbf{x} = (1, 0, 2)$, $\partial_2 \mathbf{x} = (0, 1, 0)$이고 둘의 외적은 $(-2, 0, 1)$이므로 단위 법벡터의 정의에 의해 $\nu_{\mathbf{x}}(p) = 5^{-1/2}(-2, 0, 1)$이다. 그러면
$$
\begin{aligned}
(0, 0, 2) &= \tfrac{4}{5}(1, 0, 2) \\
&\quad + \tfrac{2}{\sqrt{5}} \cdot \tfrac{(-2, 0, 1)}{\sqrt{5}}, \\
(0, 1, 0) &= 1 \cdot (0, 1, 0), \\
(-1, 0, 0) &= -\tfrac{1}{5}(1, 0, 2) \\
&\quad + \tfrac{2}{\sqrt{5}} \cdot \tfrac{(-2, 0, 1)}{\sqrt{5}}
\end{aligned}
$$
이다(성분마다 더해 보면 된다). [[christoffel-symbols|크리스토펠 기호]]의 (1)의 유일성에 의해 $p$에서 $\Gamma^1_{11} = 4/5$, $\Gamma^2_{11} = 0$, $\Gamma^1_{12} = 0$, $\Gamma^2_{12} = 1$, $\Gamma^1_{22} = -1/5$, $\Gamma^2_{22} = 0$이고 $L = 2/\sqrt{5}$, $M = 0$, $N = 2/\sqrt{5}$이다. 1의 식에 $p_1 = 1$을 넣은 값 $4/5$, $1$, $-1/5$와 같다.

**3.** [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $E_{\mathbf{x}}(p) = 1 + 4p_1^2 > 0$이다. 1에서 $\Gamma^2_{11}$, $\Gamma^1_{12}$, $\Gamma^2_{22}$가 $0$이고 $\Gamma^2_{12} = 1/p_1$은 $p_2$에 기대지 않으며 $\partial_1 \Gamma^2_{12}(p) = -1/p_1^2$이다. [[gauss-and-codazzi-equations|가우스 방정식과 코다치 방정식]]의 (3)에 의해
$$
\begin{aligned}
&E_{\mathbf{x}}(p)\,K_{\mathbf{x}}(p) \\
&\quad = 0 + \frac{1}{p_1^2} + \frac{4p_1}{1 + 4p_1^2} \cdot \frac{1}{p_1} \\
&\qquad + 0 - 0 - \frac{1}{p_1^2} \\
&\quad = \frac{4}{1 + 4p_1^2}
\end{aligned}
$$
이고, $E_{\mathbf{x}}(p) = 1 + 4p_1^2$로 나누면 $K_{\mathbf{x}}(p) = 4/(1 + 4p_1^2)^2$이다. 이 값은 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (2)의 그래프 매개화 포물면의 점 $(p_1 \cos p_2, p_1 \sin p_2)$에서의 가우스 곡률 $4/(1 + 4\rho^2)^2$($\rho = p_1$)과 같다.
:::

:::exercise[유사구의 등각 매개화]
$J = \{u \in \mathbb{R} : u > 1\}$ 위의 곡선 $\beta : J \to \mathbb{R}^2$를
$$
\begin{aligned}
\beta(u) = \Bigl(&\frac{1}{u}, \\
&\ln\bigl(u + \sqrt{u^2 - 1}\bigr) \\
&\quad - \frac{\sqrt{u^2 - 1}}{u}\Bigr)
\end{aligned}
$$
로 정하고 $\mathbf{z} = \mathbf{x}_\beta$를 그 회전면이라 하자.

1. $\beta$가 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\lVert \beta'(u) \rVert = 1/u$임을 보여라.
2. $\mathbf{z}$가 등각 매개화이고 $E_{\mathbf{z}}(p) = G_{\mathbf{z}}(p) = p_1^{-2}$임을 보이고, 등각 매개화의 가우스 곡률 공식으로 $K_{\mathbf{z}} = -1$임을 보여라.
3. $t > 0$이면 $\beta(\cosh t)$가 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (5)의 생성 곡선 $\alpha$의 $t$에서의 값과 같음을 보여라.
:::

:::solution
**1.** $u > 1$이면 $u^2 - 1 > 0$이고 $u + \sqrt{u^2 - 1} > 0$이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (4), (6)에 의해 $u^{-1}$과 $(u^2 - 1)^{1/2}$은 모든 $k$에서 $k$번 연속미분가능하고, [[natural-logarithm|자연로그]]의 (2)에 의해 $\ln'(y) = y^{-1}$이므로 실함수의 고계 도함수의 규칙의 (1)의 (ii)와 (4)에 의해 $\ln$도 모든 $k$에서 $k$번 연속미분가능하다. 같은 항목의 (2), (3), (5)에 의해 $\beta$의 두 성분은 모든 $k$에서 $k$번 연속미분가능하다. 도함수는
$$
\begin{aligned}
&\frac{d}{du}\ln\bigl(u + \sqrt{u^2 - 1}\bigr) \\
&\quad = \frac{1 + u(u^2 - 1)^{-1/2}}{u + \sqrt{u^2 - 1}} = \frac{1}{\sqrt{u^2 - 1}}, \\
&\frac{d}{du}\frac{\sqrt{u^2 - 1}}{u} \\
&\quad = \frac{u^2(u^2 - 1)^{-1/2} - (u^2 - 1)^{1/2}}{u^2} \\
&\quad = \frac{1}{u^2\sqrt{u^2 - 1}}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\beta'(u) &= \Bigl(-\frac{1}{u^2},\ \frac{1}{\sqrt{u^2 - 1}} \\
&\qquad - \frac{1}{u^2\sqrt{u^2 - 1}}\Bigr) \\
&= \Bigl(-\frac{1}{u^2},\ \frac{\sqrt{u^2 - 1}}{u^2}\Bigr)
\end{aligned}
$$
이고 $\lVert \beta'(u) \rVert^2 = (1 + u^2 - 1)/u^4 = u^{-2}$이다. 특히 $\beta'(u) \ne 0_{\mathbb{R}^2}$이다.

**2.** $\beta_1(u) = 1/u > 0$이므로 회전면이 정의되고, [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $F_{\mathbf{z}} = 0$, $E_{\mathbf{z}}(p) = \lVert \beta'(p_1) \rVert^2 = p_1^{-2}$, $G_{\mathbf{z}}(p) = \beta_1(p_1)^2 = p_1^{-2}$이다. 따라서 $\mathbf{z}$는 등각 매개화이고 $\lambda(p) = p_1^{-2}$이다. [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{z}$는 $3$번 연속미분가능한 정칙 매개 곡면이다. $\ln \lambda(p) = -2\ln p_1$이므로 $\partial_1 \partial_1 (\ln \circ \lambda)(p) = 2p_1^{-2}$이고 $\partial_2 \partial_2 (\ln \circ \lambda)(p) = 0$이다. [[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (3)에 의해
$$
K_{\mathbf{z}}(p) = -\frac{p_1^2}{2} \cdot \frac{2}{p_1^2} = -1
$$
이다.

**3.** $t > 0$이면 $\cosh t > 1$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)) $\cosh t \in J$이다. 같은 항목의 (2)에 의해 $\cosh^2 t - 1 = \sinh^2 t$이고, (3)의 (ii)에 의해 $\sinh t > 0$이므로 $\sqrt{\cosh^2 t - 1} = \sinh t$이다. 또 (2)에 의해 $\cosh t + \sinh t = \exp(t)$이므로 $\ln(\cosh t + \sinh t) = t$이다. 따라서
$$
\beta(\cosh t) = \Bigl(\frac{1}{\cosh t},\ t - \frac{\sinh t}{\cosh t}\Bigr)
$$
이고, 이것은 가우스 곡률의 예의 (5)의 $\alpha(t)$이다. 그 항목이 주는 $K = -1$과 2의 값이 맞는다. 2는 같은 생성 곡선을 다른 매개변수로 돌린 회전면에서 등각 매개화의 공식 하나로 $-1$을 얻은 것이다.
:::

:::exercise[E = 1, G = exp(2p₁) 인 직교 매개화]
$U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 매개 곡면이며, 모든 $q \in U$에서
$$
\begin{gathered}
E_{\mathbf{x}}(q) = 1, \quad F_{\mathbf{x}}(q) = 0, \\
G_{\mathbf{x}}(q) = \exp(2q_1)
\end{gathered}
$$
이라 하자.

1. 모든 $p \in U$에서 $K_{\mathbf{x}}(p) = -1$임을 보여라.
2. 모든 $p \in U$에서 $L_{\mathbf{x}}(p)N_{\mathbf{x}}(p) - M_{\mathbf{x}}(p)^2 = -\exp(2p_1)$임을 보이고, $\mathbf{x}$에 배꼽점이 없음을 보여라.
:::

:::solution
**1.** $\sqrt{E_{\mathbf{x}}}$는 상수함수 $1$이고, $\sqrt{G_{\mathbf{x}}(q)} = \exp(q_1)$이다. [[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (2)에 의해
$$
\begin{aligned}
&K_{\mathbf{x}}(p)\exp(p_1) \\
&\quad = -\partial_2\Bigl(\frac{\partial_2 \sqrt{E_{\mathbf{x}}}}{\sqrt{G_{\mathbf{x}}}}\Bigr)(p) \\
&\qquad - \partial_1\Bigl(\frac{\partial_1 \sqrt{G_{\mathbf{x}}}}{\sqrt{E_{\mathbf{x}}}}\Bigr)(p) \\
&\quad = -0 - \partial_1 \exp(p_1) = -\exp(p_1)
\end{aligned}
$$
이다. 첫 항은 $\partial_2 \sqrt{E_{\mathbf{x}}} = 0$이어서 $0$이고, 둘째 항은 $\partial_1 \sqrt{G_{\mathbf{x}}}(q) = \exp(q_1)$에서 온다. $\exp(p_1) > 0$으로 나누면 $K_{\mathbf{x}}(p) = -1$이다.

**2.** [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 의해
$$
K_{\mathbf{x}}(p) = \frac{LN - M^2}{EG - F^2}
$$
이고($p$에서의 값), $EG - F^2 = \exp(2p_1)$이므로 $LN - M^2 = -\exp(2p_1)$이다. $p$가 배꼽점이면 [[principal-curvatures|주곡률과 주방향]]의 정의에 의해 $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$이고, 가우스 곡률과 평균 곡률의 (1)에 의해 $K_{\mathbf{x}}(p) = k_{\mathbf{x},1}(p)^2 \ge 0$이다. 이것은 $K_{\mathbf{x}}(p) = -1$과 어긋나므로 배꼽점이 없다. $L$, $M$, $N$은 주어지지 않았지만 $E$, $F$, $G$만으로 $LN - M^2$의 부호가 정해진다.
:::

:::exercise[현수면과 유사구 사이의 대응]
$\mathbf{k}$를 [[examples-of-theorema-egregium|빼어난 정리의 예]]의 (2)의 현수면 $\mathbf{k}(p) = (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1)$이라 하고, $\mathbf{x} : U_I \to \mathbb{R}^3$을 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (5)의 유사구라 하자. $V \subseteq U_I$가 공집합이 아닌 열린집합이고, $\varphi : V \to \mathbb{R}^2$가 $3$번 연속미분가능하며 모든 $q \in V$에서 $\det\,[D\varphi(q)] \ne 0$이라 하자.

$\mathbf{k} \circ \varphi : V \to \mathbb{R}^3$과 $\mathbf{x}|_V$가 곡선의 길이를 지키며 대응하지 않음을 보여라.
:::

:::solution
[[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (i)에 의해 $\mathbf{k} \circ \varphi$는 정칙 매개 곡면이고, 두 사상이 $3$번 연속미분가능하므로 합성도 $3$번 연속미분가능하다. $\mathbf{x}|_V$도 $3$번 연속미분가능한 정칙 매개 곡면이다. 두 매개 곡면이 곡선의 길이를 지키며 대응한다고 하자. [[theorema-egregium|가우스의 빼어난 정리]]의 (2)에 의해 모든 $q \in V$에서 $K_{\mathbf{k} \circ \varphi}(q) = K_{\mathbf{x}|_V}(q)$이다.

[[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (1)의 (iii)과 빼어난 정리의 예의 (2)에 의해
$$
\begin{aligned}
K_{\mathbf{k} \circ \varphi}(q) &= K_{\mathbf{k}}(\varphi(q)) \\
&= -\frac{1}{\cosh^4 \varphi_1(q)}
\end{aligned}
$$
이고, 같은 항목의 (3)과 가우스 곡률의 예의 (5)에 의해 $K_{\mathbf{x}|_V}(q) = K_{\mathbf{x}}(q) = -1$이다. 따라서 모든 $q \in V$에서 $\cosh^4 \varphi_1(q) = 1$이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $\cosh \varphi_1(q) \ge 1$이므로 $\cosh \varphi_1(q) = 1$이고, 같은 번호에 의해 $\varphi_1(q) = 0$이다.

곧 $\varphi_1$은 열린집합 $V$ 위의 상수함수 $0$이므로 모든 $q \in V$에서 $\partial_1 \varphi_1(q) = \partial_2 \varphi_1(q) = 0$이다. 그러면 $[D\varphi(q)]$의 첫째 행이 영벡터이므로 $\det\,[D\varphi(q)] = 0$이고, $V$가 공집합이 아니므로 이것은 가정과 어긋난다. 따라서 두 매개 곡면은 곡선의 길이를 지키며 대응하지 않는다. 같은 현수면 $\mathbf{k}$가 빼어난 정리의 예의 (2)의 나선면과는 곡선의 길이를 지키며 대응한다는 것과 비교된다. 유사구는 가우스 곡률이 늘 $-1$이고, 현수면의 가우스 곡률은 $p_1 = 0$인 점에서만 $-1$이다.
:::

:::exercise[크리스토펠 기호가 같고 가우스 곡률이 다른 두 포물면]
$\mathbf{y}$를 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (2)의 포물면 $\mathbf{y}(p) = (p_1,\ p_2,\ p_1^2 + p_2^2)$이라 하고 $\tilde{\mathbf{y}} = 2\mathbf{y}$로 두자.

1. 모든 $p \in \mathbb{R}^2$와 $i, j, k \in \{1, 2\}$에서 $\Gamma^{\tilde{\mathbf{y}},k}_{ij}(p) = \Gamma^{\mathbf{y},k}_{ij}(p)$임을 보여라.
2. $K_{\mathbf{y}}(0_{\mathbb{R}^2}) = 4$이고 $K_{\tilde{\mathbf{y}}}(0_{\mathbb{R}^2}) = 1$임을 보여라.
3. [[gauss-and-codazzi-equations|가우스 방정식과 코다치 방정식]]의 (3)에서 무엇이 두 값을 다르게 만드는지 설명하라. 곧 크리스토펠 기호와 그 편도함수만으로는 가우스 곡률이 정해지지 않는다.
:::

:::solution
**1.** $\mathbf{y}$는 성분이 다항함수인 그래프 매개화이므로 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. [[christoffel-symbols|크리스토펠 기호]]의 (5)의 (iii)에 $a = 2$, $b = 0_{\mathbb{R}^3}$을 넣으면 된다.

**2.** 가우스 곡률의 예의 (2)에 $\rho = 0$을 넣으면 $K_{\mathbf{y}}(0_{\mathbb{R}^2}) = 4$이다. [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (5)의 (iii)에 의해 $K_{\tilde{\mathbf{y}}}(0_{\mathbb{R}^2}) = 2^{-2} \cdot 4 = 1$이다.

**3.** 가우스 방정식과 코다치 방정식의 (3)은
$$
K = \frac{1}{E}\,B
$$
꼴이고, 괄호 안의 수 $B$는 $p$에서의 크리스토펠 기호의 값과 그 편도함수로만 이루어진다. 1에 의해 두 매개 곡면의 크리스토펠 기호는 모든 점에서 같은 함수이므로 편도함수도 같고, 따라서 $B$는 두 곡면에서 같다. 다른 것은 $E$이다. $\partial_1 \tilde{\mathbf{y}}(0) = 2(1, 0, 0)$이므로 $E_{\tilde{\mathbf{y}}}(0) = 4 = 4E_{\mathbf{y}}(0)$이고, 그래서 $K_{\tilde{\mathbf{y}}}(0) = K_{\mathbf{y}}(0)/4$이다. 실제로 $B = E_{\mathbf{y}}(0)K_{\mathbf{y}}(0) = 1 \cdot 4 = 4$이고 $E_{\tilde{\mathbf{y}}}(0)K_{\tilde{\mathbf{y}}}(0) = 4 \cdot 1 = 4$로 같다. 빼어난 정리가 "$E$, $F$, $G$가 $K$를 정한다"고 말할 때, 크리스토펠 기호뿐 아니라 $E$ 자체도 쓰인다.
:::

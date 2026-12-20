---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Exercises 3.1 의 1, p.89"
    note: "문제 '현수면의 위선의 측지 곡률'은 출처 연습문제 1 (c) (현수면의 위선 u = u₀ 을 한 바퀴 도는 홀로노미)와 같은 곡선을 다룬다. 출처는 홀로노미를 묻고, 이 문제는 측지 곡률과 전체 측지 곡률을 구한다."
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Exercises 3.1 의 9, p.90"
    note: "문제 '현수면 띠의 넓이로 하는 어림'은 출처 연습문제 9 (유사구에서 경계 원의 측지 곡률로 가우스–보네 공식에서 ∬K dA 를 구하고 넓이를 직접 구해 비교하기)처럼 경계의 전체 측지 곡률과 넓이를 함께 쓴다."
added: 2026-12-20
---

이 연습문제들에서 $\mathbf{k}$는 $\alpha(s) = (\cosh s,\ s)$로 정한 $\alpha : \mathbb{R} \to \mathbb{R}^2$의 회전면 $\mathbf{x}_\alpha$, 곧 현수면
$$
\mathbf{k}(p) = (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2,\ p_1)
$$
이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)–(4)에 의해 $\alpha$는 모든 $k$에서 $k$번 연속미분가능하고 $\alpha'(s) = (\sinh s, 1)$, $\lVert \alpha'(s) \rVert = \cosh s$, $\alpha_1(s) = \cosh s > 0$, $\alpha_1'(s) = \sinh s$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (ii)에 의해 $\mathbf{k}$는 직교 매개화이고 $E_{\mathbf{k}}(p) = G_{\mathbf{k}}(p) = (\cosh p_1)^2$이다.

:::exercise[현수면의 위선의 측지 곡률]
$u_0$이 실수이고 $d(s) = (u_0, s)$로 정한 $d : [0, 2\pi] \to \mathbb{R}^2$를 생각하자.

1. $\kappa_{\mathrm{g}}^{\mathbf{k}}[d]$와 $\operatorname{tgc}^{\mathbf{k}}[d]$를 구하라.
2. 모든 $u_0$에서 $|\kappa_{\mathrm{g}}^{\mathbf{k}}[d](s)| \le 1/2$이고, 등호는 정확히 $u_0 = \ln(1 + \sqrt{2})$이거나 $u_0 = -\ln(1 + \sqrt{2})$일 때임을 보여라.
3. 모든 $u_0$에서 $|\operatorname{tgc}^{\mathbf{k}}[d]| < 2\pi$임을 보여라.
:::

:::solution
**1.** [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (2)에 의해 모든 $s$에서
$$
\begin{aligned}
\kappa_{\mathrm{g}}^{\mathbf{k}}[d](s) &= \frac{\alpha_1'(u_0)}{\alpha_1(u_0)\lVert \alpha'(u_0) \rVert} \\
&= \frac{\sinh u_0}{(\cosh u_0)^2}
\end{aligned}
$$
이다. 곡면 위 곡선의 예의 (1)의 (iii)에 의해 $\mathbf{k} \circ d$의 속력은 $\sqrt{G_{\mathbf{k}}(d(s))} = \cosh u_0$이므로, [[total-geodesic-curvature|전체 측지 곡률]]의 정의에 의해
$$
\begin{aligned}
\operatorname{tgc}^{\mathbf{k}}[d] &= \int_0^{2\pi} \frac{\sinh u_0}{(\cosh u_0)^2} \cosh u_0\,ds \\
&= 2\pi\,\frac{\sinh u_0}{\cosh u_0}
\end{aligned}
$$
이다. 이것은 [[gauss-bonnet-examples|좌표 직사각형의 가우스–보네 공식의 예]]의 (1)의 $\operatorname{tgc}^{\mathbf{x}}[\beta_2]$에 $b_1 = u_0$, $b_2 - a_2 = 2\pi$를 넣은 것과 같다.

**2.** $x = \sinh u_0$로 두면 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)에 의해 $(\cosh u_0)^2 = 1 + x^2 > 0$이고
$$
\begin{aligned}
(1 + x^2) - 2x &= (x - 1)^2 \ge 0, \\
(1 + x^2) + 2x &= (x + 1)^2 \ge 0
\end{aligned}
$$
이다. 따라서 $-(1 + x^2) \le 2x \le 1 + x^2$, 곧 $|\kappa_{\mathrm{g}}^{\mathbf{k}}[d](s)| = |x|/(1 + x^2) \le 1/2$이다. 등호는 정확히 $x = 1$이거나 $x = -1$일 때이다. 쌍곡코사인과 쌍곡사인의 (6)에 의해 $\sinh u_0 = 1$인 것은 정확히 $u_0 = \ln(1 + \sqrt{2})$일 때이고, $\sinh u_0 = -1$인 것은 정확히 $u_0 = \ln(-1 + \sqrt{2})$일 때이다. $(\sqrt{2} - 1)(\sqrt{2} + 1) = 1$이므로 $\ln(\sqrt{2} - 1) = -\ln(1 + \sqrt{2})$이다.

**3.** 쌍곡코사인과 쌍곡사인의 (3)의 (iii)에 의해 $|\sinh u_0| < \cosh u_0$이므로 $|\operatorname{tgc}^{\mathbf{k}}[d]| = 2\pi |\sinh u_0|/\cosh u_0 < 2\pi$이다.

허리의 원($u_0 = 0$)에서는 측지 곡률과 전체 측지 곡률이 모두 $0$이다. 허리에서 멀어지면 측지 곡률의 크기는 $|u_0| = \ln(1 + \sqrt{2})$까지 커졌다가 다시 줄어들지만, 전체 측지 곡률의 크기는 $|u_0|$와 함께 커지며 $2\pi$를 넘지 않는다. 위선은 길어지고 덜 휘지만 그 곱이 계속 커지는 것이다.
:::

:::exercise[수배한 곡면의 좌표 직사각형]
$U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 직교 매개화이며, $T \subseteq U$가 $\mathbf{x}$의 좌표 직사각형이고 $\beta_1, \dots, \beta_4$가 그 네 변이라 하자. $a$가 $0$이 아닌 실수이고 $w \in \mathbb{R}^3$일 때 $\tilde{\mathbf{x}} = a\mathbf{x} + w$로 두자. $\tilde{\mathbf{x}}$에 대한 [[local-gauss-bonnet-for-coordinate-rectangles|좌표 직사각형의 가우스–보네 공식]]의 (2)의 식은 $\mathbf{x}$에 대한 식과 항마다 같음을 보여라. 곧
$$
\begin{aligned}
&\int_T K_{\tilde{\mathbf{x}}}(p)\sqrt{E_{\tilde{\mathbf{x}}}(p)G_{\tilde{\mathbf{x}}}(p)}\,dp \\
&\quad = \int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp
\end{aligned}
$$
이고 $m = 1, 2, 3, 4$에서 $\operatorname{tgc}^{\tilde{\mathbf{x}}}[\beta_m] = \operatorname{tgc}^{\mathbf{x}}[\beta_m]$이다.
:::

:::solution
$\tilde{\mathbf{x}}$의 성분은 $\mathbf{x}$의 성분의 상수배에 상수를 더한 것이므로 $3$번 연속미분가능하고, [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)에 의해 정칙 매개 곡면이며, [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (iii)에 의해 직교 매개화이다. 정의역이 $U$ 그대로이므로 $T$는 $\tilde{\mathbf{x}}$의 좌표 직사각형이기도 하고 네 변도 같다.

[[first-fundamental-form|제1 기본 형식]]의 (6)의 (iii)에 의해 $E_{\tilde{\mathbf{x}}} = a^2E_{\mathbf{x}}$, $G_{\tilde{\mathbf{x}}} = a^2G_{\mathbf{x}}$이므로 $\sqrt{E_{\tilde{\mathbf{x}}}G_{\tilde{\mathbf{x}}}} = \sqrt{a^4E_{\mathbf{x}}G_{\mathbf{x}}} = a^2\sqrt{E_{\mathbf{x}}G_{\mathbf{x}}}$이다. [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (5)의 (iii)에 의해 $K_{\tilde{\mathbf{x}}} = a^{-2}K_{\mathbf{x}}$이다. 따라서 모든 $p \in U$에서
$$
\begin{aligned}
&K_{\tilde{\mathbf{x}}}(p)\sqrt{E_{\tilde{\mathbf{x}}}(p)G_{\tilde{\mathbf{x}}}(p)} \\
&\quad = a^{-2}K_{\mathbf{x}}(p) \cdot a^2\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)} \\
&\quad = K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}
\end{aligned}
$$
이다. 피적분함수가 같으므로 첫 항이 같다. 네 변의 전체 측지 곡률이 같다는 것은 [[total-geodesic-curvature|전체 측지 곡률]]의 (5)의 (iii)이다.

가우스 곡률은 $a^{-2}$배, 넓이 요소는 $a^2$배가 되어 서로 지운다. 반지름 $r$인 구면의 띠를 생각하면, 곡면을 키울수록 가우스 곡률은 줄지만 같은 좌표 직사각형의 넓이가 그만큼 늘어서 첫 항이 그대로이다.
:::

:::exercise[나선면의 좌표 직사각형]
$b$가 $0$이 아닌 실수이고 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ bp_2)$가 나선면이라 하자. $a_1 < b_1$, $a_2 < b_2$인 실수에 대하여 $T = \{p : a_1 \le p_1 \le b_1,\ a_2 \le p_2 \le b_2\}$로 두자.

1. $\mathbf{x}$는 직교 매개화이고 $E_{\mathbf{x}}(p) = 1$, $G_{\mathbf{x}}(p) = b^2 + p_1^2$임을 보이고, $T$의 네 변의 전체 측지 곡률을 구하라.
2. 가우스–보네 공식으로
   $$
   \begin{aligned}
   &\int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp \\
   &\quad = -(b_2 - a_2)\Bigl(\frac{b_1}{\sqrt{b^2 + b_1^2}} \\
   &\qquad - \frac{a_1}{\sqrt{b^2 + a_1^2}}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. 2의 값은 $-2(b_2 - a_2)$보다 크고 $0$보다 작음을 보여라. $a_1$, $b_1$을 아무리 멀리 잡아도 이 어림은 그대로이다.
:::

:::solution
**1.** [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)에 의해 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. 성분마다 편미분하면 $\partial_1 \mathbf{x}(p) = (\cos p_2,\ \sin p_2,\ 0)$, $\partial_2 \mathbf{x}(p) = (-p_1 \sin p_2,\ p_1 \cos p_2,\ b)$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해
$$
\begin{aligned}
E_{\mathbf{x}}(p) &= (\cos p_2)^2 + (\sin p_2)^2 = 1, \\
F_{\mathbf{x}}(p) &= -p_1 \cos p_2 \sin p_2 \\
&\quad + p_1 \sin p_2 \cos p_2 = 0, \\
G_{\mathbf{x}}(p) &= p_1^2 + b^2
\end{aligned}
$$
이다. 따라서 $\mathbf{x}$는 직교 매개화이고, $T \subseteq \mathbb{R}^2$는 좌표 직사각형이다. [[local-gauss-bonnet-for-coordinate-rectangles|좌표 직사각형의 가우스–보네 공식]]의 $P$, $Q$는
$$
\begin{aligned}
P(p) &= \frac{\partial_2 E_{\mathbf{x}}(p)}{2\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}} = 0, \\
Q(p) &= \frac{2p_1}{2\sqrt{b^2 + p_1^2}} = \frac{p_1}{\sqrt{b^2 + p_1^2}}
\end{aligned}
$$
이므로 그 항목의 (1)에 의해
$$
\begin{aligned}
\operatorname{tgc}^{\mathbf{x}}[\beta_1] &= \operatorname{tgc}^{\mathbf{x}}[\beta_3] = 0, \\
\operatorname{tgc}^{\mathbf{x}}[\beta_2] &= (b_2 - a_2)\frac{b_1}{\sqrt{b^2 + b_1^2}}, \\
\operatorname{tgc}^{\mathbf{x}}[\beta_4] &= -(b_2 - a_2)\frac{a_1}{\sqrt{b^2 + a_1^2}}
\end{aligned}
$$
이다.

**2.** 좌표 직사각형의 가우스–보네 공식의 (2)에 의해 첫 항은 네 변의 전체 측지 곡률의 합에 $-1$을 곱한 것이고, 1의 값을 넣으면 문제의 식이다.

**3.** $h(s) = s/\sqrt{b^2 + s^2}$로 두자. $b \ne 0$이므로 $s^2 < b^2 + s^2$이고 $|h(s)| < 1$이다. 따라서 $h(b_1) - h(a_1) < 2$이고 2의 값은 $-2(b_2 - a_2)$보다 크다. 또 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해
$$
\begin{aligned}
h'(s) &= \frac{1}{\sqrt{b^2 + s^2}} - \frac{s^2}{(b^2 + s^2)^{3/2}} \\
&= \frac{b^2}{(b^2 + s^2)^{3/2}} > 0
\end{aligned}
$$
이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $h$는 순증가이고 $h(b_1) - h(a_1) > 0$이어서 2의 값은 음수이다. 음수라는 것은 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (v)에 의해 $K_{\mathbf{x}}(p) = -b^2(b^2 + p_1^2)^{-2} < 0$인 것과 맞는다([[gauss-bonnet-consequences|좌표 직사각형의 가우스–보네 공식의 따름]]의 (2)의 (ii)).

나선면의 넓이는 $T$를 넓힐수록 한없이 커지지만, 가우스 곡률이 축에서 멀어질수록 빨리 작아져서 첫 항은 높이 방향의 폭 $b_2 - a_2$의 $2$배를 넘지 못한다.
:::

:::exercise[현수면 띠의 넓이로 하는 어림]
$a_1 < b_1$, $a_2 < b_2$이고 $T = \{p : a_1 \le p_1 \le b_1,\ a_2 \le p_2 \le b_2\}$를 현수면 $\mathbf{k}$의 좌표 직사각형으로 보자.

1. $T$의 모든 점에서 $K_{\mathbf{k}} \ge -1$임을 보이고, [[gauss-bonnet-consequences|좌표 직사각형의 가우스–보네 공식의 따름]]의 (1)의 (i)로
   $$
   \begin{aligned}
   &\frac{\sinh b_1}{\cosh b_1} - \frac{\sinh a_1}{\cosh a_1} \\
   &\quad \le \int_{a_1}^{b_1} (\cosh s)^2\,ds
   \end{aligned}
   $$
   를 얻어라.
2. 1의 부등식을 가우스–보네 공식 없이 직접 보여라.
:::

:::solution
**1.** [[examples-of-theorema-egregium|빼어난 정리의 예]]의 (2)에 의해 $K_{\mathbf{k}}(p) = -1/(\cosh p_1)^4$이고, [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $(\cosh p_1)^4 \ge 1$이므로 $K_{\mathbf{k}}(p) \ge -1$이다.

$\mathbf{k}$는 $3$번 연속미분가능한 직교 매개화이다. [[gauss-bonnet-examples|좌표 직사각형의 가우스–보네 공식의 예]]의 (1)에 의해 첫 항은
$$
(b_2 - a_2)\Bigl(\frac{\sinh a_1}{\cosh a_1} - \frac{\sinh b_1}{\cosh b_1}\Bigr)
$$
이고, [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (6)에 의해
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{k}; T) \\
&\quad = (b_2 - a_2)\int_{a_1}^{b_1} (\cosh s)^2\,ds
\end{aligned}
$$
이다. 좌표 직사각형의 가우스–보네 공식의 따름의 (1)의 (i)을 $m = -1$로 쓰면 $-\operatorname{Area}(\mathbf{k}; T)$는 첫 항 이하이다. 두 식을 넣고 양수 $b_2 - a_2$로 나누어 정리하면 문제의 부등식이다.

**2.** $f(s) = \sinh s/\cosh s$로 두면 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)와 쌍곡코사인과 쌍곡사인의 (2), (4)에 의해
$$
\begin{aligned}
f'(s) &= \frac{(\cosh s)^2 - (\sinh s)^2}{(\cosh s)^2} \\
&= \frac{1}{(\cosh s)^2}
\end{aligned}
$$
이다. $f'$은 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $f(b_1) - f(a_1) = \int_{a_1}^{b_1} (\cosh s)^{-2}\,ds$이다. 쌍곡코사인과 쌍곡사인의 (3)의 (i)에 의해 $(\cosh s)^{-2} \le 1 \le (\cosh s)^2$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
\int_{a_1}^{b_1} \frac{ds}{(\cosh s)^2} \le \int_{a_1}^{b_1} (\cosh s)^2\,ds
$$
이고, 이것이 1의 부등식이다.

두 풀이를 견주면, 1의 첫 항은 $-(b_2 - a_2)\int_{a_1}^{b_1}(\cosh s)^{-2}\,ds$와 같다. 실제로 넓이 요소 $(\cosh s)^2$에 가우스 곡률 $-(\cosh s)^{-4}$을 곱한 것이 $-(\cosh s)^{-2}$이고, 따름의 (1)의 (i)은 이것을 $-1 \cdot (\cosh s)^2$ 이상으로 어림한 것이다.
:::

:::exercise[전체 측지 곡률이 0 인 물결 곡선]
$\mathbf{z}(p) = (p_1,\ p_2,\ 0)$으로 정한 평면 $\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$과 $c(t) = (t,\ \sin t)$로 정한 $c : [0, 2\pi] \to \mathbb{R}^2$를 생각하자.

1. $\kappa_{\mathrm{g}}^{\mathbf{z}}[c](t) = -\sin t/\bigl(1 + (\cos t)^2\bigr)^{3/2}$임을 보여라.
2. $\operatorname{tgc}^{\mathbf{z}}[c] = 0$임을 보여라.
3. 어떤 $2$번 연속미분가능한 가역 다시 매기기 $g$로도 $c \circ g$가 $\mathbf{z}$의 측지선이 되지 않음을 보여라. 곧 전체 측지 곡률이 $0$이어도 측지선을 다시 매긴 곡선일 필요는 없다.
:::

:::solution
**1.** $\mathbf{z}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면에서 세 벡터를 차례로 $0_{\mathbb{R}^3}$, $e_1$, $e_2$로 둔 것이고, $\partial_1 \mathbf{z} \times \partial_2 \mathbf{z} = e_1 \times e_2 = e_3$([[cross-product|외적]]의 (8))이므로 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해 $\nu_{\mathbf{z}} = (0, 0, 1)$이다. $\gamma = \mathbf{z} \circ c$이면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\gamma'(t) = (1,\ \cos t,\ 0)$, $\gamma''(t) = (0,\ -\sin t,\ 0)$이다. $c'(t) = (1, \cos t) \ne 0_{\mathbb{R}^2}$이므로 $c$는 $2$번 연속미분가능한 정칙 곡선이고 $\lVert \gamma'(t) \rVert = \sqrt{1 + (\cos t)^2}$이다. 셋째 행으로 전개하면
$$
\det
\begin{bmatrix}
0 & 1 & 0 \\
0 & \cos t & -\sin t \\
1 & 0 & 0
\end{bmatrix}
= -\sin t
$$
이므로 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (4)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{z}}[c](t)\bigl(1 + (\cos t)^2\bigr)^{3/2} = -\sin t$이다.

**2.** $g(t) = \kappa_{\mathrm{g}}^{\mathbf{z}}[c](t)\lVert \gamma'(t) \rVert = -\sin t/\bigl(1 + (\cos t)^2\bigr)$로 두면 $g$는 $\mathbb{R}$ 위의 연속함수이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin(t + \pi) = -\sin t$, $\cos(t + \pi) = -\cos t$이므로 $g(t + \pi) = -g(t)$이다. [[change-of-variables|치환적분]]의 (3)을 $m = 1$, $k = \pi$로 쓰면
$$
\int_\pi^{2\pi} g = \int_0^\pi g(x + \pi)\,dx = -\int_0^\pi g
$$
이고, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)에 의해
$$
\operatorname{tgc}^{\mathbf{z}}[c] = \int_0^\pi g + \int_\pi^{2\pi} g = 0
$$
이다.

**3.** [[definition-of-pi|원주율]]의 (1)과 (3)의 (ii)에 의해 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로 $\kappa_{\mathrm{g}}^{\mathbf{z}}[c](\pi/2) = -1 \ne 0$이다. $c \circ g$가 $\mathbf{z}$의 측지선인 $2$번 연속미분가능한 가역 다시 매기기 $g$가 있다면 [[geodesic-curvature-zero-iff-geodesic|측지 곡률이 0 인 것과 측지선]]의 (3)의 (다)가 성립하고, 그 (가)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{z}}[c]$가 늘 $0$이어야 하므로 어긋난다.

곡선은 $(0, \pi)$에서 측지 곡률이 음수여서 오른쪽으로 휘고, $(\pi, 2\pi)$에서 양수여서 왼쪽으로 휘며, 두 몫이 지워진다. 전체 측지 곡률이 $0$이라는 것만으로는 측지선을 다시 매긴 곡선인지 알 수 없다.
:::

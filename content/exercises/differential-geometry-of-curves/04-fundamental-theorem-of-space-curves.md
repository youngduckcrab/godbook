---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Exercise 5.15, p.53, torsion-new.tex:411–417"
    note: "문제 '곡률과 열률이 상수인 곡선은 언제 주기 곡선인가'는 출처 Exercise 5.15(속력, 곡률, 열률이 상수인 ℝ 위의 곡선은 알맞은 좌표에서 나선이고 원으로 퇴화할 수 있다)의 결론을 쓴다. 출처는 주기성을 묻지 않는다."
added: 2026-12-16
---

:::exercise[두 나선을 겹치는 강체 운동 구하기]
나선 $\gamma_1 = \mathfrak{h}_{1,1}$, 곧 $\gamma_1(t) = (\cos t,\ \sin t,\ t)$와 $t$에서의 값이 $\gamma_2(t) = (t,\ \cos t,\ 1 + \sin t)$인 곡선 $\gamma_2 : \mathbb{R} \to \mathbb{R}^3$을 생각한다.

1. $\gamma_2$가 $3$번 연속미분가능한 정칙 곡선이고, 모든 $t$에서 속력이 $\sqrt{2}$, 곡률과 열률이 모두 $1/2$임을 보여라. $\gamma_1$도 그렇다.
2. $F_{\gamma_1}(0)$과 $F_{\gamma_2}(0)$을 구하고, [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (ii)의 식으로 $Q$와 고유 강체 운동 $f$를 구하라. $\gamma_2 = f \circ \gamma_1$임을 직접 확인하라.
3. $g$가 강체 운동이고 $\gamma_2 = g \circ \gamma_1$이면 $g = f$임을 보여라.
:::

:::solution
**1.** 성분이 모든 $k$에서 $k$번 연속미분가능하다는 것은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에서 온다. 같은 항목의 (1)에 의해
$$
\begin{aligned}
\gamma_2'(t) &= (1,\ -\sin t,\ \cos t), \\
\gamma_2''(t) &= (0,\ -\cos t,\ -\sin t), \\
\gamma_2'''(t) &= (0,\ \sin t,\ -\cos t)
\end{aligned}
$$
이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert \gamma_2'(t) \rVert = \sqrt{2}$이므로 $\gamma_2$는 정칙 곡선이다. [[cross-product|외적]]의 정의에 의해
$$
\begin{aligned}
\gamma_2' \times \gamma_2'' &= \bigl(\sin^2 t + \cos^2 t, \\
&\qquad \sin t,\ -\cos t\bigr) \\
&= (1,\ \sin t,\ -\cos t)
\end{aligned}
$$
이고 그 노름은 $\sqrt{2}$이다. [[torsion-of-a-curve|열률]]의 (2)에 의해 $\kappa_{\gamma_2}(t) = \sqrt{2}/(\sqrt{2})^3 = 1/2$이다. [[cross-product|외적]]의 (2)에 의해 $\det[\gamma_2' \; \gamma_2'' \; \gamma_2'''] = \sin^2 t + \cos^2 t = 1$이므로, [[torsion-of-a-curve|열률]]의 (3)에 의해 $\tau_{\gamma_2}(t) = 1/2$이다.

$\gamma_1$은 [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)에서 $a = b = 1$, $c = \sqrt{2}$인 경우이므로, 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률은 $a/c^2 = 1/2$, 열률은 $b/c^2 = 1/2$이다. 속력은 $\lVert (-\sin t, \cos t, 1) \rVert = \sqrt{2}$이다.

**2.** [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)에 $t = 0$을 넣으면
$$
\begin{aligned}
\mathbf{t}_{\gamma_1}(0) &= \tfrac{1}{\sqrt{2}}(0, 1, 1), \\
\mathbf{n}_{\gamma_1}(0) &= (-1, 0, 0), \\
\mathbf{b}_{\gamma_1}(0) &= \tfrac{1}{\sqrt{2}}(0, -1, 1)
\end{aligned}
$$
이다. $\gamma_2$에서는 $\mathbf{t}_{\gamma_2}(0) = \tfrac{1}{\sqrt{2}}\gamma_2'(0) = \tfrac{1}{\sqrt{2}}(1, 0, 1)$이고, [[torsion-of-a-curve|열률]]의 (3)과 1에 의해 $\mathbf{b}_{\gamma_2}(0) = \tfrac{1}{\sqrt{2}}(1, 0, -1)$이다. [[frenet-frame|프레네 틀]]의 (1)의 $\mathbf{b} \times \mathbf{t} = \mathbf{n}$에 의해
$$
\begin{aligned}
\mathbf{n}_{\gamma_2}(0) &= \tfrac{1}{2}(1, 0, -1) \times (1, 0, 1) \\
&= (0, -1, 0)
\end{aligned}
$$
이다. 따라서 열을 차례로 적으면
$$
\begin{aligned}
F_{\gamma_1}(0) &= \begin{pmatrix} 0 & -1 & 0 \\ \tfrac{1}{\sqrt{2}} & 0 & -\tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & 0 & \tfrac{1}{\sqrt{2}} \end{pmatrix}, \\
F_{\gamma_2}(0) &= \begin{pmatrix} \tfrac{1}{\sqrt{2}} & 0 & \tfrac{1}{\sqrt{2}} \\ 0 & -1 & 0 \\ \tfrac{1}{\sqrt{2}} & 0 & -\tfrac{1}{\sqrt{2}} \end{pmatrix}
\end{aligned}
$$
이다. 1에 의해 두 곡선은 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 가정을 만족한다. 그 (ii)의 $Q = F_{\gamma_2}(0)F_{\gamma_1}(0)^T$를 계산하면
$$
Q = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
이고, 곧 $Q(x_1, x_2, x_3) = (x_3, x_1, x_2)$이다. $\gamma_2(0) - Q\gamma_1(0) = (0, 1, 1) - (0, 1, 0) = (0, 0, 1)$이므로
$$
f(x) = Qx + (0, 0, 1)
$$
이다. 직접 확인하면 $f(\gamma_1(t)) = (t, \cos t, \sin t) + (0, 0, 1) = \gamma_2(t)$이다.

**3.** 1에 의해 $\tau_{\gamma_1}(0) = 1/2 \ne 0$이므로, [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (iii)에 의해 $\gamma_2 = g \circ \gamma_1$인 강체 운동 $g$는 2의 $f$뿐이다.
:::

:::exercise[곡률이 짝함수이고 열률이 홀함수인 곡선]
$\gamma : \mathbb{R} \to \mathbb{R}^3$이 $3$번 연속미분가능한 단위 속력 곡선이고 모든 $s$에서 $0 < \kappa_\gamma(s)$이며,
$$
\kappa_\gamma(-s) = \kappa_\gamma(s), \quad \tau_\gamma(-s) = -\tau_\gamma(s)
$$
라 하자.

1. 직교행렬 부분의 행렬식이 $-1$인 강체 운동 $g$로서 모든 $s$에서 $\gamma(-s) = g(\gamma(s))$인 것이 있음을 보여라. 특히 $g(\gamma(0)) = \gamma(0)$이다.
2. 열률에 대한 가정을 "모든 $s$에서 $\tau_\gamma(-s) = \tau_\gamma(s)$"로 바꾸면, 고유 강체 운동 $g$로서 모든 $s$에서 $\gamma(-s) = g(\gamma(s))$인 것이 있음을 보여라.
:::

:::solution
**1.** $h(s) = -s$로 정한 $h : \mathbb{R} \to \mathbb{R}$는 전단사이고, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하며 $h' = -1 \ne 0$이므로, [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 뜻으로 방향을 뒤집는 $3$번 연속미분가능한 가역 다시 매기기이다. 같은 항목의 (2)의 (i)에 의해 $\gamma \circ h$는 $3$번 연속미분가능한 정칙 곡선이고 속력은 $|h'| \cdot 1 = 1$이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (1)과 [[torsion-of-a-curve|열률]]의 (5)에 의해
$$
\begin{aligned}
\kappa_{\gamma \circ h}(s) &= \kappa_\gamma(-s), \\
\tau_{\gamma \circ h}(s) &= \tau_\gamma(-s)
\end{aligned}
$$
이다.

$D = [e_1 \; e_2 \; -e_3]$, 곧 $D(x_1, x_2, x_3) = (x_1, x_2, -x_3)$로 두자. 열이 정규직교이므로 $D$는 직교행렬이고, [[cross-product|외적]]의 (2), (8)과 (1)의 (i)에 의해 $\det D = \langle e_1 \times e_2, -e_3 \rangle = -1$이다. $D^T = D$이고 $DD = I_3$이다. $\eta = D(\gamma \circ h)$, 곧 $\eta(s) = D\gamma(-s)$로 두면 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)에 의해 $\eta$는 $3$번 연속미분가능한 단위 속력 곡선이고, [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (2)와 [[torsion-of-a-curve|열률]]의 (6)에 의해
$$
\begin{aligned}
\kappa_\eta(s) &= \kappa_\gamma(-s) = \kappa_\gamma(s) > 0, \\
\tau_\eta(s) &= (\det D)\,\tau_\gamma(-s) = \tau_\gamma(s)
\end{aligned}
$$
이다. [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (ii)를 $\gamma_1 = \gamma$, $\gamma_2 = \eta$에 쓰면 고유 강체 운동 $f$로서 $\eta = f \circ \gamma$인 것이 있다. 곧 모든 $s$에서 $D\gamma(-s) = f(\gamma(s))$이고, 양변에 $D$를 곱하면
$$
\gamma(-s) = D f(\gamma(s))
$$
이다. $g(x) = Df(x)$로 두면 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (4)의 (i)에 의해 $g$는 강체 운동이고 그 직교행렬 부분의 행렬식은 $\det D \cdot 1 = -1$이다. $s = 0$을 넣으면 $g(\gamma(0)) = \gamma(0)$이다.

**2.** 이번에는 $\eta = \gamma \circ h$로 둔다($D$를 쓰지 않는다). 1의 첫 문단에 의해 $\eta$는 $3$번 연속미분가능한 단위 속력 곡선이고 $\kappa_\eta(s) = \kappa_\gamma(-s) = \kappa_\gamma(s)$, $\tau_\eta(s) = \tau_\gamma(-s) = \tau_\gamma(s)$이다. [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (ii)에 의해 고유 강체 운동 $g$로서 모든 $s$에서 $\gamma(-s) = g(\gamma(s))$인 것이 있다.

두 경우의 차이는 방향을 뒤집는 다시 매기기가 열률의 부호를 바꾸지 않는다는 데서 온다. 열률의 부호를 바꾸려면 행렬식이 $-1$인 강체 운동, 곧 거울에 비추는 것이 필요하다.
:::

:::exercise[곡률과 열률이 상수인 곡선은 언제 주기 곡선인가]
$\kappa_0$이 양수, $\tau_0$이 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^3$이 $3$번 연속미분가능한 단위 속력 곡선이며 모든 $s$에서 $\kappa_\gamma(s) = \kappa_0$, $\tau_\gamma(s) = \tau_0$이라 하자.

1. 어떤 양수 $L$에 대해 $\gamma$가 $L$-주기 곡선이면 $\tau_0 = 0$임을 보여라.
2. $\tau_0 = 0$이면 $\gamma$가 단순 $(2\pi/\kappa_0)$-주기 곡선임을 보여라.
:::

:::solution
[[constant-curvature-and-torsion|곡률과 열률이 상수인 곡선]]의 $a$, $b$, $c$, $\beta$를 쓴다. 곧 $a = \kappa_0/(\kappa_0^2 + \tau_0^2)$, $b = \tau_0/(\kappa_0^2 + \tau_0^2)$, $c = \sqrt{a^2 + b^2}$이고 $\beta(u) = \mathfrak{h}_{a,b}(u/c)$이다. 그 항목의 (1)에 의해 고유 강체 운동 $f$로서 모든 $s$에서 $\gamma(s) = f(\beta(s))$인 것이 있다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $f$는 단사이다.

**1.** 모든 $s$에서 $f(\beta(s + L)) = \gamma(s + L) = \gamma(s) = f(\beta(s))$이므로 $\beta(s + L) = \beta(s)$이다. $\beta$의 셋째 성분은 $b \cdot (u/c)$이므로 $b(s + L)/c = bs/c$, 곧 $bL/c = 0$이다. $L > 0$, $c > 0$이므로 $b = 0$이고, $\kappa_0^2 + \tau_0^2 > 0$이므로 $\tau_0 = b(\kappa_0^2 + \tau_0^2) = 0$이다.

**2.** $L = 2\pi/\kappa_0$으로 두자. [[constant-curvature-and-torsion|곡률과 열률이 상수인 곡선]]의 (3)에 의해 $\beta(u) = \kappa_0^{-1}\bigl(\cos(\kappa_0 u),\ \sin(\kappa_0 u),\ 0\bigr)$이다. $\kappa_0(u + L) = \kappa_0 u + 2\pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\beta(u + L) = \beta(u)$이고, 따라서 $\gamma(s + L) = f(\beta(s + L)) = \gamma(s)$이다. 곧 $\gamma$는 $L$-주기 곡선이다.

$0 \le s < t < L$이고 $\gamma(s) = \gamma(t)$라 하자. $f$가 단사이므로 $\beta(s) = \beta(t)$이고, $\cos(\kappa_0 s) = \cos(\kappa_0 t)$, $\sin(\kappa_0 s) = \sin(\kappa_0 t)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\kappa_0 t - \kappa_0 s \in 2\pi\mathbb{Z}$인데, $0 < \kappa_0(t - s) < \kappa_0 L = 2\pi$이므로 그럴 수 없다. 따라서 $\gamma$는 [[periodic-curve|주기 곡선]]의 뜻으로 단순 $L$-주기 곡선이다.

열률이 $0$이 아니면 $\gamma$는 나선을 옮긴 것이어서 축 방향으로 늘 같은 빠르기로 나아가므로 같은 점으로 돌아오지 않는다. 1은 그것을 셋째 성분으로 확인한 것이다.
:::

:::exercise[열률이 곡률의 −1 배인 곡선]
$t$에서의 값이 $\gamma(t) = \bigl(\exp(t),\ \exp(-t),\ \sqrt{2}\,t\bigr)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$을 생각한다. $q(t) = \exp(t) + \exp(-t)$로 쓴다.

1. $\gamma$가 $3$번 연속미분가능한 정칙 곡선이고 속력이 $q(t)$임을 보여라.
2. $\kappa_\gamma(t) = \sqrt{2}/q(t)^2$이고 $\tau_\gamma(t) = -\kappa_\gamma(t)$임을 보여라.
3. [[lancret-theorem|랑크레 정리]]의 (3)으로 $\gamma$의 축 방향 $w$를 하나 구하고, 모든 $t$에서 $\langle \mathbf{t}_\gamma(t), w \rangle = -1/\sqrt{2}$임을 직접 확인하라.
:::

:::solution
$E = \exp(t)$, $F = \exp(-t)$로 줄여 쓴다. [[exponential-function|지수함수]]의 (5)에 의해 $EF = 1$이고, 같은 항목의 (1)에 의해 $E, F > 0$이다.

**1.** [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄 법칙]]에 의해 $\exp(t)$와 $\exp(-t)$의 도함수는 차례로 $\exp(t)$, $-\exp(-t)$이고, 이를 거듭하면 두 함수는 모든 $k$에서 $k$번 연속미분가능하다. 따라서
$$
\begin{aligned}
\gamma'(t) &= (E,\ -F,\ \sqrt{2}), \\
\gamma''(t) &= (E,\ F,\ 0), \\
\gamma'''(t) &= (E,\ -F,\ 0)
\end{aligned}
$$
이다. $\lVert \gamma'(t) \rVert^2 = E^2 + F^2 + 2 = E^2 + 2EF + F^2 = (E + F)^2$이고 $E + F > 0$이므로 $\lVert \gamma'(t) \rVert = q(t) > 0$이다.

**2.** [[cross-product|외적]]의 정의에 의해
$$
\begin{aligned}
\gamma' \times \gamma'' &= \bigl(-\sqrt{2}F,\ \sqrt{2}E, \\
&\qquad EF + FE\bigr) \\
&= \bigl(-\sqrt{2}F,\ \sqrt{2}E,\ 2\bigr)
\end{aligned}
$$
이고, 그 노름의 제곱은 $2F^2 + 2E^2 + 4 = 2q^2$이다. [[torsion-of-a-curve|열률]]의 (2)에 의해 $\kappa_\gamma = \sqrt{2}\,q/q^3 = \sqrt{2}/q^2 > 0$이다. [[cross-product|외적]]의 (2)에 의해
$$
\begin{aligned}
&\det[\gamma' \; \gamma'' \; \gamma'''] \\
&= -\sqrt{2}FE - \sqrt{2}EF + 0 = -2\sqrt{2}
\end{aligned}
$$
이므로, [[torsion-of-a-curve|열률]]의 (3)에 의해 $\tau_\gamma = -2\sqrt{2}/(2q^2) = -\sqrt{2}/q^2 = -\kappa_\gamma$이다.

**3.** 2에 의해 [[lancret-theorem|랑크레 정리]]의 (3)을 $\lambda = -1$로 쓸 수 있고 $m = 1/\sqrt{2}$이다. [[torsion-of-a-curve|열률]]의 (3)과 2에 의해
$$
\begin{aligned}
\mathbf{t}_\gamma &= \frac{(E,\ -F,\ \sqrt{2})}{E + F}, \\
\mathbf{b}_\gamma &= \frac{(-\sqrt{2}F,\ \sqrt{2}E,\ 2)}{\sqrt{2}(E + F)} \\
&= \frac{(-F,\ E,\ \sqrt{2})}{E + F}
\end{aligned}
$$
이므로
$$
\begin{aligned}
-\mathbf{t}_\gamma + \mathbf{b}_\gamma &= \frac{(-E - F,\ F + E,\ 0)}{E + F} \\
&= (-1,\ 1,\ 0)
\end{aligned}
$$
이고 $w = m(-\mathbf{t}_\gamma + \mathbf{b}_\gamma) = \tfrac{1}{\sqrt{2}}(-1, 1, 0)$이다. 직접 계산하면
$$
\langle \mathbf{t}_\gamma(t), w \rangle = \frac{-E - F}{\sqrt{2}(E + F)} = -\frac{1}{\sqrt{2}}
$$
이고, 이것은 랑크레 정리의 (3)의 $m\lambda = -1/\sqrt{2}$와 같다. 같은 방법으로 $\langle \mathbf{b}_\gamma(t), w \rangle = 1/\sqrt{2} = m$이다.

$-w = \tfrac{1}{\sqrt{2}}(1, -1, 0)$도 축 방향이고 그때 내적은 $1/\sqrt{2}$이다. 곧 $\gamma$의 접선은 방향 $(1, -1, 0)$과 늘 같은 각을 이룬다.
:::

:::exercise[주법벡터의 조건을 뺄 수 없는 까닭]
나선 $\gamma = \mathfrak{h}_{1,1}$과 $t$에서의 값이 $\eta(t) = (2 - \cos t,\ t,\ \sin t)$인 곡선 $\eta : \mathbb{R} \to \mathbb{R}^3$을 생각한다.

1. $Q = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$와 $f(x) = Qx + (2, 0, 0)$에 대하여 $f$가 고유 강체 운동이고 $\eta = f \circ \gamma$임을 보여라.
2. $\eta$와 $\gamma$의 속력, 곡률, 열률이 모든 $t$에서 같고, $\eta(0) = \gamma(0)$, $\mathbf{t}_\eta(0) = \mathbf{t}_\gamma(0)$이지만 $\mathbf{n}_\eta(0) = -\mathbf{n}_\gamma(0)$임을 보여라.
3. $\eta \ne \gamma$임을 보이고, [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (i)에서 주법벡터에 대한 가정을 뺄 수 없음을 설명하라.
:::

:::solution
**1.** $Q$의 열 $(-1, 0, 0)$, $(0, 0, 1)$, $(0, 1, 0)$은 정규직교이므로 $Q$는 직교행렬이다. 첫째 열로 전개하면 $\det Q = (-1)(0 \cdot 0 - 1 \cdot 1) = 1$이다. 따라서 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 정의에 의해 $f$는 고유 강체 운동이다. $Q(x_1, x_2, x_3) = (-x_1, x_3, x_2)$이므로
$$
\begin{aligned}
f(\gamma(t)) &= (-\cos t,\ t,\ \sin t) \\
&\quad + (2, 0, 0) \\
&= \eta(t)
\end{aligned}
$$
이다.

**2.** [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)($a = b = 1$, $c = \sqrt{2}$)에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률과 열률은 늘 $1/2 > 0$이며, $\mathbf{t}_\gamma(0) = \tfrac{1}{\sqrt{2}}(0, 1, 1)$, $\mathbf{n}_\gamma(0) = (-1, 0, 0)$이다. 1과 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (3)에 의해 $\eta = f \circ \gamma$는 $3$번 연속미분가능한 정칙 곡선이고 곡률이 늘 양수이며, 모든 $t$에서 속력, 곡률, 열률이 $\gamma$의 것과 같다.

$\eta(0) = (2 - 1, 0, 0) = (1, 0, 0) = \gamma(0)$이다. [[frenet-frame|프레네 틀]]의 (6)에 의해
$$
\begin{aligned}
\mathbf{t}_\eta(0) &= Q\,\mathbf{t}_\gamma(0) = \tfrac{1}{\sqrt{2}}(0, 1, 1) \\
&= \mathbf{t}_\gamma(0), \\
\mathbf{n}_\eta(0) &= Q\,\mathbf{n}_\gamma(0) = (1, 0, 0) \\
&= -\mathbf{n}_\gamma(0)
\end{aligned}
$$
이다.

**3.** $\eta(\pi) = (2 - \cos \pi,\ \pi,\ \sin \pi) = (3, \pi, 0)$이고 $\gamma(\pi) = (\cos \pi, \sin \pi, \pi) = (-1, 0, \pi)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $\eta \ne \gamma$이다.

2에 의해 $\gamma_1 = \gamma$, $\gamma_2 = \eta$는 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 가정을 모두 만족하고, $s_0 = 0$에서 점과 단위 접벡터가 같다. 그런데 $\gamma_1 \ne \gamma_2$이다. 따라서 (2)의 (i)의 결론은 "점과 단위 접벡터가 같다"만으로는 나오지 않고, 주법벡터가 같다는 가정이 필요하다. 이 예의 $f$는 $\gamma(0)$을 지나고 $\mathbf{t}_\gamma(0)$ 방향인 직선 $\{(1, x, x) : x \in \mathbb{R}\}$의 점을 모두 고정하고 그 직선을 축으로 반 바퀴 돌리는 운동이다. 접선은 그대로 두고 주법벡터를 뒤집는다.
:::

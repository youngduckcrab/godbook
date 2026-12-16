---
title: 평면 곡선의 기본정리
title_en: Fundamental Theorem of Plane Curves
aliases: [평면 곡선론의 기본정리, 부호 곡률로 정해지는 평면 곡선, fundamental theorem of plane curves, fundamental theorem of the local theory of plane curves]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "구간 위의 연속인 실함수 ρ 가 주어지면 부호 곡률이 ρ 인 단위 속력 평면 곡선이 있고, 한 점에서의 위치와 단위 접벡터를 정하면 그런 곡선은 하나뿐이다. 그래서 속력과 부호 곡률이 같은 두 평면 곡선은 고유 강체 운동 꼭 하나로 겹쳐진다. 곡선은 ρ 를 적분한 각으로 단위 접벡터를 만들고 그것을 다시 적분해 얻는다."
requires: [function-composition, interval, real-number-arithmetic, real-function-space, standard-inner-product, norm-in-inner-product-space, matrix-vector-product, orthogonal-matrix, orthogonal-matrices-2x2, continuous-function, derivative, chain-rule, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-second-form, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, integral-of-vector-valued-function, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, arc-length-parametrization-of-regular-curve, rigid-motion-of-rn, periodicity-of-trigonometric-functions, circle-curve, plane-and-complex-plane, signed-curvature, angle-function-of-plane-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, B Fundamental theorem of plane curves, Theorem 6.2 와 그 증명, p.55–56, plane-curves.tex:101–157; A Definitions, p.54, plane-curves.tex:35–36"
    checked: original
    note: "출처 Theorem 6.2 는 구간 위의 매끄러운 실함수 k 에 대하여 부호 곡률이 k 인 매끄러운 단위 속력 곡선이 있고 그것이 방향을 지키는 평면의 등거리 사상을 빼고 하나로 정해진다고 진술한다. 출처의 있음 증명은 θ(s) = ∫_{s₀}^s k, t(s) = (cos θ(s), sin θ(s)), γ(s) = ∫_{s₀}^s t 로 곡선을 만들고 γ″ = k·n 을 계산하는 것이고, (1)이 같은 길이다. 이 항목은 k 를 매끄러운 함수 대신 연속함수로 두고, 시작점 p 와 시작 각 θ₀ 을 진술에 넣었다. 출처의 유일성 증명은 등거리 사상으로 두 곡선의 시작점과 프레네 틀을 맞춘 뒤 (γ_i, t_i, n_i) 가 같은 상미분방정식계의 해라는 데서 상미분방정식의 해의 유일성(A.29)을 쓴다. 이 항목의 (2)의 (i)은 상미분방정식 대신 두 각 함수의 도함수가 같으므로 차가 상수라는 것으로 증명하고, (2)의 (ii)는 맞추는 고유 강체 운동을 각의 차로 직접 적으며 그것이 하나뿐이라는 것도 진술한다. 출처는 이 정리가 공간 곡선의 기본정리(Theorem 5.14)의 특별한 경우라고 적는다(p.55). 확인 질문 '$\\gamma(t) = (t, t^2)$와 $\\eta(t) = (t, -t^2)$($t \\in \\mathbb{R}$)를 겹치는 고유 강체 운동이 있는가?'가 쓰는 사실은 출처 A절(p.54)의 'If we reverse the parametrization of the curve or change the orientation of the plane, then the signed curvature changes its sign'(plane-curves.tex:35–36)과 같다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 표준내적과 노름, 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 구간은 [[interval]]의 것이다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이며, $\mathbb{R}^2$ 값 함수의 적분 $\int_{s_0}^{s}$는 [[integral-of-vector-valued-function|ℝⁿ 값 함수의 적분]], 실함수의 방향 있는 적분은 [[oriented-integral|방향 있는 적분]]의 것이다. 정칙 곡선, 속력과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 것이다. 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 각 함수는 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 것이고, 강체 운동, 고유 강체 운동과 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다.

아래에서 $I$는 구간이다.

1. (있음) $\rho : I \to \mathbb{R}$가 연속함수이고 $s_0 \in I$, $p \in \mathbb{R}^2$이며 $\theta_0$이 실수라 하자. $s \in I$에서의 값이
   $$
   \begin{aligned}
   \theta(s) &= \theta_0 + \int_{s_0}^{s} \rho, \\
   E(s) &= \bigl(\cos\theta(s),\ \sin\theta(s)\bigr), \\
   \beta(s) &= p + \int_{s_0}^{s} E
   \end{aligned}
   $$
   인 함수 $\theta : I \to \mathbb{R}$와 곡선 $E$, $\beta : I \to \mathbb{R}^2$를 두면 다음이 성립한다.
   - (i) $\beta$는 $2$번 연속미분가능한 단위 속력 곡선이고, 따라서 정칙 곡선이다. $\beta' = \mathbf{t}_\beta = E$이고 $\beta'' = \rho\, J E$이다.
   - (ii) $\beta(s_0) = p$이고 $\beta'(s_0) = (\cos\theta_0, \sin\theta_0)$이다.
   - (iii) 모든 $s \in I$에서 $k_\beta(s) = \rho(s)$이다.
   - (iv) $\theta$는 $\beta$의 각 함수이고 $\theta(s_0) = \theta_0$이다.
   - (v) $m$이 $0$ 이상인 정수이고 $\rho$가 $m$번 연속미분가능하면 $\beta$는 $m + 2$번 연속미분가능하다.
2. (유일성) $\gamma_1$, $\gamma_2 : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이고, 모든 $s \in I$에서 $\lVert \gamma_1'(s) \rVert = \lVert \gamma_2'(s) \rVert$이며 $k_{\gamma_1}(s) = k_{\gamma_2}(s)$라 하자.
   - (i) 어떤 $s_0 \in I$에서 $\gamma_1(s_0) = \gamma_2(s_0)$이고 $\mathbf{t}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_2}(s_0)$이면 $\gamma_1 = \gamma_2$이다.
   - (ii) 고유 강체 운동 $f$로서 $\gamma_2 = f \circ \gamma_1$인 것이 정확히 하나 있다. $\theta_1$, $\theta_2$가 각각 $\gamma_1$, $\gamma_2$의 각 함수이고 $s_0 \in I$이며 $\alpha = \theta_2(s_0) - \theta_1(s_0)$이면, 그 $f$는 모든 $x$에서 $f(x) = Qx + \gamma_2(s_0) - Q\gamma_1(s_0)$이다. 여기서 $Q$는 아래 행렬이다.
     $$
     Q = \begin{pmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{pmatrix}
     $$
3. (역방향) $\gamma : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이고 $f$가 고유 강체 운동이면, $f \circ \gamma$는 $2$번 연속미분가능한 정칙 곡선이고 모든 점에서 속력과 부호 곡률이 $\gamma$의 것과 같다.
4. (단위 속력 곡선) 특히 부호 곡률이 같은 두 $2$번 연속미분가능한 단위 속력 곡선 $I \to \mathbb{R}^2$는 고유 강체 운동 꼭 하나로 겹쳐지고, 연속함수 $\rho : I \to \mathbb{R}$마다 부호 곡률이 $\rho$인 $2$번 연속미분가능한 단위 속력 곡선이 있다.
:::

:::english
Let $I$ be an interval.

1. (Existence) For a continuous $\rho : I \to \mathbb{R}$, $s_0 \in I$, $p \in \mathbb{R}^2$ and a real $\theta_0$, put $\theta(s) = \theta_0 + \int_{s_0}^s \rho$, $E(s) = (\cos\theta(s), \sin\theta(s))$ and $\beta(s) = p + \int_{s_0}^s E$. Then $\beta$ is a twice continuously differentiable unit-speed curve with $\beta' = \mathbf{t}_\beta = E$, $\beta'' = \rho\, JE$, $\beta(s_0) = p$, $\beta'(s_0) = (\cos\theta_0, \sin\theta_0)$ and $k_\beta = \rho$; $\theta$ is an angle function of $\beta$; and if $\rho$ is $m$ times continuously differentiable, $\beta$ is $m + 2$ times continuously differentiable.
2. (Uniqueness) Let $\gamma_1, \gamma_2 : I \to \mathbb{R}^2$ be twice continuously differentiable regular curves with the same speed and the same signed curvature at every point.
   - (i) If $\gamma_1(s_0) = \gamma_2(s_0)$ and $\mathbf{t}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_2}(s_0)$ for some $s_0$, then $\gamma_1 = \gamma_2$.
   - (ii) There is exactly one proper rigid motion $f$ with $\gamma_2 = f \circ \gamma_1$; with angle functions $\theta_1, \theta_2$ and $\alpha = \theta_2(s_0) - \theta_1(s_0)$, it is $f(x) = Qx + \gamma_2(s_0) - Q\gamma_1(s_0)$ where $Q$ is the rotation by $\alpha$.
3. Conversely, a proper rigid motion preserves speed and signed curvature.
4. In particular, two twice continuously differentiable unit-speed plane curves with the same signed curvature differ by exactly one proper rigid motion, and every continuous function on $I$ is the signed curvature of such a curve.
:::

## 직관

부호 곡률은 단위 길이를 갈 때마다 진행 방향이 왼쪽으로 몇 라디안 도는지를 알려 줍니다. 그러니 출발점과 처음 방향을 정하고 부호 곡률을 따라 핸들을 꺾으며 단위 속력으로 달리면 길이 하나로 정해집니다. 증명이 바로 이 일을 합니다. 부호 곡률을 적분하면 진행 방향의 각 $\theta$가 나오고, 그 방향의 단위벡터를 적분하면 위치가 나옵니다.

출발점과 처음 방향을 바꾸는 것은 평면을 평행이동하고 돌리는 것과 같으므로, 같은 부호 곡률을 갖는 곡선들은 고유 강체 운동만큼만 다릅니다. 거울에 비추는 것은 부호 곡률의 부호를 바꾸므로([[signed-curvature|부호 곡률]]의 (5)) 여기에 들지 않습니다. 곡률 $\kappa$만으로는 이렇게 되지 않습니다. 곡률은 어느 쪽으로 도는지를 잊어버리므로, 곡률이 $0$이 되는 점에서 왼쪽 돌기와 오른쪽 돌기를 바꿔 붙인 곡선들을 구별하지 못합니다.

## 증명

:::idea
있음: $\theta' = \rho$이고 $E' = \rho JE$이므로 $\beta'' = \rho J\beta'$이고, 단위 속력 곡선에서 부호 곡률은 $\langle J\beta', \beta'' \rangle$이다. 유일성: 두 곡선의 각 함수는 도함수가 같으므로 차가 상수이고, 그 상수만큼 돌린 뒤 평행이동하면 단위 접벡터와 한 점이 맞아 곡선 전체가 맞는다.
:::

:::proof
"평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], "곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "부호 곡률 (n)"은 [[signed-curvature|부호 곡률]], "각 함수 (n)"은 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 번호이다.

**(1).** $m$을 $\rho$가 $m$번 연속미분가능한 $0$ 이상의 정수라 하자($\rho$는 연속이므로 규칙 (1)의 (i)에 의해 $m = 0$은 늘 된다). [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리(둘째 꼴)]]의 (4), (6)에 의해 $\theta$는 연속미분가능하고 $\theta' = \rho$, $\theta(s_0) = \theta_0$이므로, 규칙 (1)의 (ii)에 의해 $\theta$는 $m + 1$번 연속미분가능하다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)와 규칙 (1)의 (iv)에 의해 $\cos$와 $\sin$은 모든 $k$에서 $k$번 연속미분가능하므로, 규칙 (5)에 의해 $\cos \circ \theta$와 $\sin \circ \theta$는 $m + 1$번 연속미분가능하고, 정의에 의해 곡선 $E$는 $m + 1$번 연속미분가능하다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄법칙]]에 의해 $(\cos \circ \theta)' = -\theta' \sin \circ \theta$, $(\sin \circ \theta)' = \theta' \cos \circ \theta$이므로, 평면 (7)에 의해
$$
\begin{aligned}
E'(s) &= \rho(s)\bigl(-\sin\theta(s),\ \cos\theta(s)\bigr) \\
&= \rho(s)\, J E(s)
\end{aligned}
$$
이다. 곡선 (4)의 (ii)에 의해 $\beta$는 $m + 2$번 연속미분가능하고 $\beta' = E$, $\beta(s_0) = p$이다. 이것으로 (v)와 (ii)의 첫째 식이 나오고, $m = 0$에서 $\beta$는 $2$번 연속미분가능하다.

[[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert E(s) \rVert^2 = \cos^2\theta(s) + \sin^2\theta(s) = 1$이므로 $\beta$는 단위 속력 곡선이고, [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (3)의 (i)에 의해 정칙 곡선이며 $\mathbf{t}_\beta = \beta' = E$이다. 곡선 (1)의 (ii)에 의해 $\beta'' = (\beta')' = E' = \rho JE$이다. 이것으로 (i)이 나오고, $\beta'(s_0) = E(s_0) = (\cos\theta_0, \sin\theta_0)$이다.

(iii): 부호 곡률 (2)의 (v)와 (2)의 (i)에 의해 $k_\beta(s) = \det M_\beta(s) = \langle J\beta'(s), \beta''(s) \rangle = \rho(s)\langle JE(s), JE(s) \rangle$이고, 평면 (5)의 (iv)에 의해 $\langle JE(s), JE(s) \rangle = \lVert E(s) \rVert^2 = 1$이다.

(iv): $\theta$는 연속이고 $\mathbf{t}_\beta = E = (\cos\theta, \sin\theta)$이다.

**(2)의 (i).** $\theta_1$을 $\gamma_1$의 각 함수라 하자(각 함수 (2)의 (i)). $\mathbf{t}_{\gamma_2}(s_0) = \mathbf{t}_{\gamma_1}(s_0) = (\cos\theta_1(s_0), \sin\theta_1(s_0))$이므로, 각 함수 (2)의 (i)에 의해 $\gamma_2$의 각 함수 $\theta_2$로서 $\theta_2(s_0) = \theta_1(s_0)$인 것이 있다. 각 함수 (4)의 (i)과 가정에 의해 모든 $s$에서
$$
\begin{aligned}
\theta_1'(s) &= \lVert \gamma_1'(s) \rVert\, k_{\gamma_1}(s) \\
&= \lVert \gamma_2'(s) \rVert\, k_{\gamma_2}(s) = \theta_2'(s)
\end{aligned}
$$
이므로, [[derivative-and-monotonicity|도함수와 단조성]]의 (2)에 의해 $\theta_2 - \theta_1$은 상수함수이고 $s_0$에서의 값이 $0$이므로 $\theta_1 = \theta_2$이다. 따라서 $\mathbf{t}_{\gamma_1} = \mathbf{t}_{\gamma_2}$이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)과 속력이 같다는 가정에 의해 $\gamma_1' = \lVert \gamma_1' \rVert\,\mathbf{t}_{\gamma_1} = \gamma_2'$이다. 곡선 (2)의 (i), (iv)에 의해 $\gamma_2 - \gamma_1$은 연속미분가능하고 그 도함수는 모든 점에서 $0_{\mathbb{R}^2}$이므로, 곡선 (4)의 (i)에 의해 $\gamma_2 - \gamma_1$은 값이 하나인 곡선이고 $s_0$에서의 값이 $0_{\mathbb{R}^2}$이다. 따라서 $\gamma_1 = \gamma_2$이다.

**(2)의 (ii), 있음.** 각 함수 (2)의 (i)에 의해 $\theta_1$, $\theta_2$가 있다. $Q$는 [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 $a = \cos\alpha$, $b = \sin\alpha$인 첫째 꼴이고 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $a^2 + b^2 = 1$이므로, 같은 항목의 (1), (2)에 의해 행렬식이 $1$인 직교행렬이다. 따라서 $f(x) = Qx + c$($c = \gamma_2(s_0) - Q\gamma_1(s_0)$)는 고유 강체 운동이다. $\eta = f \circ \gamma_1$로 두자. (3)에 의해 $\eta$는 $2$번 연속미분가능한 정칙 곡선이고 속력과 부호 곡률이 $\gamma_1$의 것, 곧 $\gamma_2$의 것과 같다. $\eta(s_0) = Q\gamma_1(s_0) + c = \gamma_2(s_0)$이다. 각 함수 (7)의 (ii)에 의해 $\theta_1 + \alpha$는 $\eta$의 각 함수이므로
$$
\begin{aligned}
\mathbf{t}_\eta(s_0) &= \bigl(\cos(\theta_1(s_0) + \alpha), \\
&\qquad \sin(\theta_1(s_0) + \alpha)\bigr) \\
&= \bigl(\cos\theta_2(s_0),\ \sin\theta_2(s_0)\bigr) \\
&= \mathbf{t}_{\gamma_2}(s_0)
\end{aligned}
$$
이다. (2)의 (i)을 $\eta$와 $\gamma_2$에 쓰면 $\eta = \gamma_2$이다.

**(2)의 (ii), 하나뿐임.** $f(x) = Qx + c$와 $g(x) = Px + d$가 둘 다 고유 강체 운동이고 $f \circ \gamma_1 = g \circ \gamma_1 = \gamma_2$라 하자. $w = \mathbf{t}_{\gamma_1}(s_0)$로 두면 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)에 의해 $Qw = \mathbf{t}_{\gamma_2}(s_0) = Pw$이다. $\det Q = \det P = 1$이므로 부호 곡률 (5)의 (i)에 의해 $Q(Jw) = J(Qw) = J(Pw) = P(Jw)$이다. $\lVert w \rVert = 1$이므로 평면 (6)의 (ii)에 의해 모든 $x \in \mathbb{R}^2$는 $x = \langle x, w \rangle w + \langle x, Jw \rangle Jw$이고, 행렬과 벡터의 곱의 선형성으로 $Qx = Px$이다. 또 $Q\gamma_1(s_0) + c = \gamma_2(s_0) = P\gamma_1(s_0) + d$에서 $c = d$이다. 따라서 모든 $x$에서 $f(x) = g(x)$이다.

**(3).** [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)와 부호 곡률 (5)의 (iii)이다.

**(4).** 단위 속력 곡선은 정칙 곡선이고 속력이 모두 $1$이므로 (2)의 (ii)가 적용된다. 뒤의 문장은 (1)이다. $\blacksquare$
:::

## 예시와 반례

:::example[부호 곡률이 시간에 비례하는 곡선]
$I = \mathbb{R}$, $\rho(s) = s$, $s_0 = 0$, $p = 0_{\mathbb{R}^2}$, $\theta_0 = 0$으로 두면 (1)에서 $\theta(s) = s^2/2$이고
$$
\beta(s) = \left(\int_0^s \cos\frac{t^2}{2}\,dt,\ \int_0^s \sin\frac{t^2}{2}\,dt\right)
$$
입니다. 이 곡선은 원점에서 가로축 방향으로 출발해 부호 곡률이 시간에 비례하여 커지고, $s > 0$ 쪽에서는 점점 왼쪽으로 세게 돌며 감겨 들어가고 $s < 0$ 쪽에서는 오른쪽으로 감겨 들어갑니다. 성분의 적분은 알려진 함수로 적히지 않지만, (1)은 곡선이 있다는 것과 그 부호 곡률이 정확히 $s$라는 것을 보장합니다. $\rho$가 모든 $k$에서 $k$번 연속미분가능하므로 (1)의 (v)에 의해 $\beta$도 그렇습니다.
:::

:::counterexample[속력이 다르면 부호 곡률이 같아도 겹쳐지지 않는다]
원 곡선 $\gamma_1(t) = \tilde{c}_{0,1}(t)$와 $\gamma_2(t) = \tilde{c}_{0,1}(2t)$([[circle-curve|원 곡선]], 여기서 $0$은 $0_{\mathbb{R}^2}$)는 같은 단위원을 그리고, [[signed-curvature|부호 곡률]]의 (6)의 (i)과 (4)에 의해 부호 곡률이 둘 다 늘 $1$입니다. 그러나 속력은 $1$과 $2$이고, 강체 운동은 속력을 바꾸지 않으므로([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)) $\gamma_2 = f \circ \gamma_1$인 강체 운동 $f$는 없습니다. 그래서 (2)는 속력이 같다는 가정을 두고, (4)는 단위 속력 곡선끼리 비교합니다. 두 곡선은 상은 같지만 매개화된 곡선으로서는 서로 겹쳐지지 않습니다.
:::

## 확인 질문

:::check[$\gamma(t) = (t, t^2)$와 $\eta(t) = (t, -t^2)$($t \in \mathbb{R}$)를 겹치는 고유 강체 운동이 있는가?]
없습니다. [[signed-curvature|부호 곡률]]의 예시 '그래프의 부호 곡률'의 식에 의해 $k_\gamma(t) = 2(1 + 4t^2)^{-3/2}$이고 $k_\eta(t) = -2(1 + 4t^2)^{-3/2}$입니다. 고유 강체 운동은 부호 곡률을 바꾸지 않으므로((3)) $\eta = f \circ \gamma$인 고유 강체 운동 $f$는 없습니다. 두 곡선은 가로축에 대한 뒤집기, 곧 행렬식이 $-1$인 직교행렬로 겹쳐지고, 그 뒤집기는 부호 곡률의 부호를 바꿉니다.
:::

:::check[(1)에서 $\theta_0$을 $\theta_0 + 2\pi$로 바꾸면 곡선 $\beta$가 달라지는가?]
달라지지 않습니다. $\theta$가 모든 점에서 $2\pi$만큼 커지지만 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $E$는 그대로이고, 따라서 $\beta = p + \int_{s_0} E$도 그대로입니다. $\theta_0$을 $2\pi$의 정수배가 아닌 만큼 바꾸면 처음 방향이 돌아가므로, $\beta$는 $p$를 중심으로 그만큼 돌린 곡선이 됩니다.
:::

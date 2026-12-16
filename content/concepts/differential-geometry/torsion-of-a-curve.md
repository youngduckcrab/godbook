---
title: 열률
title_en: Torsion of a Curve
aliases: [곡선의 열률, 비틀림, torsion, 열률의 공식]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "곡률이 늘 양수인 ℝ³ 의 3번 연속미분가능한 정칙 곡선 γ 의 열률을 τ_γ = ⟨𝐧_γ′, 𝐛_γ⟩/‖γ′‖ 로 정의한다. 곡률과 열률은 외적으로 κ_γ = ‖γ′ × γ″‖/‖γ′‖³, τ_γ = det[γ′ γ″ γ‴]/‖γ′ × γ″‖² 로 계산되고, 열률은 가역 다시 매기기에서 그대로이며 강체 운동 f(x) = Qx + c 로 옮기면 det Q 가 곱해진다."
requires: [interval, real-valued-function, real-number-arithmetic, square-root-exists, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-vector-product, orthogonal-matrix, determinant, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, curvature-formula, rigid-motion-of-rn, curvature-under-reparametrization-and-rigid-motion, cross-product, examples-of-regular-curves, frenet-frame]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, B Torsion, p.48, torsion-new.tex:54–81; C Frenet formulas, Exercise 5.5, p.49, torsion-new.tex:172–181; F Fundamental theorem of space curves, Theorem 5.14 의 증명, p.52, torsion-new.tex:405–407; Semisolutions 5.1, 5.5, p.190, sol-new.tex:683–713, 732–734; 3 Curvature, C Tangent indicatrix, Exercise 3.5, p.30, curve-curvature-new.tex:86–102"
    checked: original
    note: "출처 5B(p.48)는 smooth 단위 속력 공간 곡선의 프레네 틀 t, n, b 로 τ(s) = ⟨n′(s), b(s)⟩ 를 s 에서의 torsion 이라 부르고, κ(s₀) ≠ 0 이면 그 근처에서 프레네 틀이 정의되고 smooth 하게 변하므로 τ(s₀) 가 정의된다고 적는다. 이 항목은 단위 속력을 가정하지 않고 ⟨𝐧_γ′, 𝐛_γ⟩ 를 속력으로 나눠 정의하며, 단위 속력이면 출처의 것과 같다는 것을 (1)에, 다시 매기기에서 그대로라는 것을 (5)에 둔다. 출처 Exercise 5.5(p.49)는 smooth 공간 곡선에서 b = γ′×γ″/|γ′×γ″| 와 τ = ⟨γ′×γ″, γ‴⟩/|γ′×γ″|² 를 보이라는 연습문제이고, 이 항목의 (3)이 그 두 식이다. 해답 쪽(p.190)은 b 가 γ′, γ″ 이 펼치는 평면에 수직인 단위벡터이므로 부호를 빼고 b 와 같고 부호를 확인하면 된다고만 적는다. 출처 Exercise 3.5(b)(p.30)는 smooth 공간 곡선의 곡률 κ = |γ″×γ′|/|γ′|³ 를 보이라는 연습문제이고, 이 항목의 (2)가 같은 식이다(출처는 외적의 순서를 γ″×γ′ 로 쓴다). 출처 5B 의 Exercise 5.1(p.48)은 나선의 곡률과 열률을 구하는 연습문제이고, 예시 '나선의 열률을 두 길로'와 같은 대상이다. 해답 쪽(p.190)은 κ ≡ a/(a²+b²), τ ≡ b/(a²+b²) 를 적으며, a = 2, b = 1 이면 그 예시의 값 2/5, 1/5 이다. 해답 쪽(p.190)은 b 가 음수인 경우를 포함한 반평면 a > 0 전체에서 (a, b) 를 다루며, 예시 '거울에 비친 나선'의 𝔥_{2,−1} 이 b < 0 인 경우이다. 출처는 Theorem 5.14 의 증명에서 isometry 를 적용해 두 곡선의 프레네 틀이 한 시각에서 같다고 가정한다(p.52, torsion-new.tex:405–407). 이 항목의 (6)은 그 걸음에서 열률이 어떻게 되는지를 진술한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 하나와 loc 범위 셋을 고치고, 읽는 순서를 어기던 4단원 항목 의존을 뺌"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $j$계 도함수 $\gamma^{(j)}$, $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. $\gamma$가 $3$번 연속미분가능하면 $\gamma^{(3)}$을 $\gamma'''$으로도 쓴다. 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 강체 운동과 고유 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 외적 $x \times y$, 곡선의 외적과 행렬 $[u \; v \; w]$는 [[cross-product|외적]]의 것이고, 행렬식은 [[determinant|행렬식]]의 것이며, 주법벡터 $\mathbf{n}_\gamma$와 종법벡터 $\mathbf{b}_\gamma$는 [[frenet-frame|프레네 틀]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 아래에서 $I$는 구간이다.

**열률.** $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자. [[frenet-frame|프레네 틀]]의 (3)에 의해 $\mathbf{n}_\gamma$는 연속미분가능한 곡선이다. 실함수 $\tau_\gamma : I \to \mathbb{R}$를
$$
\tau_\gamma(t) = \frac{\langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle}{\lVert \gamma'(t) \rVert}
$$
로 정하고 $\gamma$의 **열률**(torsion)이라 한다. $\tau_\gamma(t)$를 $\gamma$의 $t$에서의 열률이라 한다. 기호 $\tau_\gamma$의 아래첨자는 빼지 않는다. 곡률이 $0$인 점이 있는 곡선에는 이 기호를 쓰지 않는다.

다음이 성립한다. (2)를 뺀 번호에서 $\gamma : I \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$이다.

1. (단위 속력 곡선) $\gamma$가 단위 속력 곡선이면 모든 $t \in I$에서 $\tau_\gamma(t) = \langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle$이다.
2. (외적으로 쓴 곡률) $\gamma : I \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 곡선이면(곡률에 대한 가정은 없다), 모든 $t \in I$에서
   $$
   \lVert \gamma'(t) \times \gamma''(t) \rVert = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t)
   $$
   이다. 따라서 $\kappa_\gamma(t) = \lVert \gamma'(t) \times \gamma''(t) \rVert / \lVert \gamma'(t) \rVert^3$이고, $\kappa_\gamma(t) = 0$인 것은 정확히 $\gamma'(t) \times \gamma''(t) = 0_{\mathbb{R}^3}$일 때이다.
3. (외적으로 쓴 종법벡터와 열률) 모든 $t \in I$에서
   $$
   \begin{aligned}
   &\gamma'(t) \times \gamma''(t) \\
   &\quad = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t)\,\mathbf{b}_\gamma(t), \\
   &\langle \gamma'''(t), \mathbf{b}_\gamma(t) \rangle \\
   &\quad = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t)\,\tau_\gamma(t)
   \end{aligned}
   $$
   이다. 따라서 $\gamma'(t) \times \gamma''(t) \ne 0_{\mathbb{R}^3}$이고
   $$
   \begin{aligned}
   \mathbf{b}_\gamma(t) &= \frac{\gamma'(t) \times \gamma''(t)}{\lVert \gamma'(t) \times \gamma''(t) \rVert}, \\
   \tau_\gamma(t) &= \frac{\det [\gamma'(t) \; \gamma''(t) \; \gamma'''(t)]}{\lVert \gamma'(t) \times \gamma''(t) \rVert^2}
   \end{aligned}
   $$
   이다. 첫째 식의 오른쪽은 $\lVert \gamma'(t) \times \gamma''(t) \rVert^{-1}(\gamma'(t) \times \gamma''(t))$이다.
4. (연속과 차수) $k$가 $3$ 이상인 정수이고 $\gamma$가 $k$번 연속미분가능하면 $\tau_\gamma$는 $k - 3$번 연속미분가능하다. 특히 $\tau_\gamma$는 연속함수이다.
5. (다시 매기기) $K$가 구간이고 $h : K \to I$가 $3$번 연속미분가능한 가역 다시 매기기이면, $h$가 방향을 지키든 뒤집든 모든 $s \in K$에서 $\tau_{\gamma \circ h}(s) = \tau_\gamma(h(s))$이다. ($\gamma \circ h$에 열률이 정의된다는 것은 [[frenet-frame|프레네 틀]]의 (5)이다.)
6. (강체 운동) $Q$가 $3 \times 3$ 직교행렬이고 $c \in \mathbb{R}^3$이며 $f(x) = Qx + c$인 강체 운동 $f : \mathbb{R}^3 \to \mathbb{R}^3$을 생각하자. 그러면 모든 $t \in I$에서 $\tau_{f \circ \gamma}(t) = (\det Q)\,\tau_\gamma(t)$이다. ($f \circ \gamma$에 열률이 정의된다는 것은 [[frenet-frame|프레네 틀]]의 (6)이다.) 특히 $f$가 고유 강체 운동이면 $\tau_{f \circ \gamma} = \tau_\gamma$이다.
:::

:::english
Intervals are as in the analysis course, and $\mathbb{R}^3$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$. Curves and their derivatives, $k$ times continuously differentiable curves, the $j$-th derivative $\gamma^{(j)}$ and $\gamma''$ are as in the earlier items; if $\gamma$ is $3$ times continuously differentiable we also write $\gamma'''$ for $\gamma^{(3)}$. Regular curves, the unit tangent $\mathbf{t}_\gamma$, the curvature $\kappa_\gamma$, invertible reparametrizations, unit-speed curves, rigid motions, the cross product, the matrix $[u \; v \; w]$, the determinant, the principal normal $\mathbf{n}_\gamma$ and the binormal $\mathbf{b}_\gamma$ are as in the earlier items. Below, $I$ is an interval.

**Torsion.** Let $\gamma : I \to \mathbb{R}^3$ be a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$. Then $\mathbf{n}_\gamma$ is continuously differentiable. The real function $\tau_\gamma : I \to \mathbb{R}$ given by
$$
\tau_\gamma(t) = \frac{\langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle}{\lVert \gamma'(t) \rVert}
$$
is called the **torsion** of $\gamma$, and $\tau_\gamma(t)$ the torsion of $\gamma$ at $t$. The subscript of $\tau_\gamma$ is never dropped, and the symbol is not used for curves whose curvature vanishes somewhere.

The following hold. In every item except (2), $\gamma : I \to \mathbb{R}^3$ is a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$.

1. (Unit-speed curves) If $\gamma$ is a unit-speed curve, then $\tau_\gamma(t) = \langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle$ for every $t \in I$.
2. (Curvature via the cross product) If $\gamma : I \to \mathbb{R}^3$ is a $2$ times continuously differentiable regular curve (no assumption on the curvature), then for every $t \in I$
   $$
   \lVert \gamma'(t) \times \gamma''(t) \rVert = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t).
   $$
   Hence $\kappa_\gamma(t) = \lVert \gamma'(t) \times \gamma''(t) \rVert / \lVert \gamma'(t) \rVert^3$, and $\kappa_\gamma(t) = 0$ exactly when $\gamma'(t) \times \gamma''(t) = 0_{\mathbb{R}^3}$.
3. (Binormal and torsion via the cross product) For every $t \in I$
   $$
   \begin{aligned}
   &\gamma'(t) \times \gamma''(t) \\
   &\quad = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t)\,\mathbf{b}_\gamma(t), \\
   &\langle \gamma'''(t), \mathbf{b}_\gamma(t) \rangle \\
   &\quad = \lVert \gamma'(t) \rVert^3\,\kappa_\gamma(t)\,\tau_\gamma(t).
   \end{aligned}
   $$
   Hence $\gamma'(t) \times \gamma''(t) \ne 0_{\mathbb{R}^3}$ and
   $$
   \begin{aligned}
   \mathbf{b}_\gamma(t) &= \frac{\gamma'(t) \times \gamma''(t)}{\lVert \gamma'(t) \times \gamma''(t) \rVert}, \\
   \tau_\gamma(t) &= \frac{\det [\gamma'(t) \; \gamma''(t) \; \gamma'''(t)]}{\lVert \gamma'(t) \times \gamma''(t) \rVert^2}.
   \end{aligned}
   $$
4. (Continuity and order) If $k$ is an integer with $k \ge 3$ and $\gamma$ is $k$ times continuously differentiable, then $\tau_\gamma$ is $k - 3$ times continuously differentiable. In particular, $\tau_\gamma$ is continuous.
5. (Reparametrization) If $K$ is an interval and $h : K \to I$ is a $3$ times continuously differentiable invertible reparametrization, then, whether $h$ preserves or reverses orientation, $\tau_{\gamma \circ h}(s) = \tau_\gamma(h(s))$ for every $s \in K$.
6. (Rigid motions) Let $Q$ be a $3 \times 3$ orthogonal matrix, $c \in \mathbb{R}^3$, and $f(x) = Qx + c$. Then $\tau_{f \circ \gamma}(t) = (\det Q)\,\tau_\gamma(t)$ for every $t \in I$. In particular, if $f$ is a proper rigid motion, then $\tau_{f \circ \gamma} = \tau_\gamma$.
:::

## 직관

종법벡터 $\mathbf{b}_\gamma$는 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$가 펼치는 평면에 수직인 단위벡터입니다. 곡선이 한 평면 안에서만 휘면 그 평면이 바뀌지 않으므로 $\mathbf{b}_\gamma$도 바뀌지 않고, 곡선이 그 평면을 벗어나며 비틀리면 $\mathbf{b}_\gamma$가 돌기 시작합니다. 열률은 이 비틀림을 재는 수입니다. 정의에서는 $\mathbf{n}_\gamma$가 $\mathbf{b}_\gamma$ 쪽으로 기우는 빠르기 $\langle \mathbf{n}_\gamma', \mathbf{b}_\gamma \rangle$로 잽니다.

곡률을 $\lVert \mathbf{t}_\gamma' \rVert$를 속력으로 나눠 정의한 것처럼, 열률도 속력으로 나눕니다. 그래서 같은 곡선을 두 배 빠르게 지나도 열률은 같습니다((5)). 곡선을 거꾸로 지나면 $\mathbf{n}_\gamma$는 그대로이고 $\mathbf{b}_\gamma$와 시간의 방향이 함께 뒤집혀 두 부호가 서로 지워지므로, 열률은 방향을 뒤집어도 그대로입니다. 반대로 거울에 비추면 $\mathbf{b}_\gamma$만 부호가 바뀌므로 열률의 부호가 바뀝니다((6)). 오른나사처럼 감긴 나선과 왼나사처럼 감긴 나선은 열률의 부호로 구별됩니다.

## 증명

:::idea
(2)는 라그랑주 항등식과 외적 없이 쓴 곡률의 공식을 맞대는 것이다. (3)은 가속도를 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$로 나눈 식 $\gamma'' = \lVert \gamma' \rVert'\mathbf{t}_\gamma + \lVert \gamma' \rVert^2\kappa_\gamma\mathbf{n}_\gamma$에 $\gamma'$을 외적하고, 이 식을 한 번 더 미분해 $\mathbf{b}_\gamma$와 내적한다. $\mathbf{b}_\gamma$에 수직이 아닌 항은 $\mathbf{n}_\gamma'$이 들어간 항 하나뿐이다. (5)와 (6)은 정의의 분자와 분모가 각각 어떻게 바뀌는지를 [[frenet-frame|프레네 틀]]의 (5), (6)에서 읽는다.
:::

:::hint
(3)의 둘째 식에서 $\gamma'''$을 $\mathbf{t}_\gamma$, $\mathbf{t}_\gamma'$, $\mathbf{n}_\gamma$, $\mathbf{n}_\gamma'$의 일차결합으로 쓰면, $\mathbf{b}_\gamma$와의 내적이 $0$이 아닌 것은 $\mathbf{n}_\gamma'$의 항뿐입니다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호, "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호, "곡률 (n)"은 [[curvature-of-a-curve|곡선의 곡률]]의 번호, "외적 (n)"은 [[cross-product|외적]]의 번호, "틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다. 이 증명에서 $v(t) = \lVert \gamma'(t) \rVert$로 쓴다(이 증명 안에서만 쓰는 글자이다). 정칙 (1)의 (i)에 의해 모든 $t$에서 $0 < v(t)$이다.

**(1).** 단위 속력 곡선이면 $v(t) = 1$이므로 정의에서 바로 나온다.

**(2).** 외적 (4)(라그랑주 항등식)에 의해 $\lVert \gamma'(t) \times \gamma''(t) \rVert^2 = \lVert \gamma'(t) \rVert^2\lVert \gamma''(t) \rVert^2 - \langle \gamma'(t), \gamma''(t) \rangle^2$이고, [[curvature-formula|곡률의 공식]]의 (1)에 의해 오른쪽은 $\kappa_\gamma(t)^2\,v(t)^6 = (v(t)^3\kappa_\gamma(t))^2$이다. 곡률 (1)의 (i)에 의해 $0 \le \kappa_\gamma(t)$이므로 $0 \le v(t)^3\kappa_\gamma(t)$이고, 노름도 $0$ 이상이다. $0$ 이상인 두 실수의 제곱이 같으면 두 수가 같으므로([[square-root-exists|제곱근]]의 유일성) $\lVert \gamma'(t) \times \gamma''(t) \rVert = v(t)^3\kappa_\gamma(t)$이다. $0 < v(t)^3$이므로 양변을 나누면 $\kappa_\gamma(t)$의 식이 나오고, $\kappa_\gamma(t) = 0$인 것은 정확히 $\lVert \gamma'(t) \times \gamma''(t) \rVert = 0$일 때, 곧 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $\gamma'(t) \times \gamma''(t) = 0_{\mathbb{R}^3}$일 때이다.

**(3).** 정칙 (1)의 (i)에 의해 $\gamma'(t) = v(t)\,\mathbf{t}_\gamma(t)$이고, 틀 (2)의 (i)에 의해 $\gamma''(t) = v'(t)\,\mathbf{t}_\gamma(t) + v(t)^2\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이다(틀 (2)의 (i)이 $v = \lVert \gamma' \rVert$의 미분가능을 준다). 외적 (1)의 (i), (ii)와 틀 (1)의 $\mathbf{t}_\gamma \times \mathbf{n}_\gamma = \mathbf{b}_\gamma$에 의해
$$
\begin{aligned}
&\gamma'(t) \times \gamma''(t) \\
&\quad = v(t)v'(t)\,(\mathbf{t}_\gamma(t) \times \mathbf{t}_\gamma(t)) \\
&\qquad + v(t)^3\kappa_\gamma(t)\,(\mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t)) \\
&\quad = v(t)^3\kappa_\gamma(t)\,\mathbf{b}_\gamma(t)
\end{aligned}
$$
이다. 이것이 첫째 식이다.

둘째 식을 보자. 정칙 (2)의 (i)에 의해 $v$는 $2$번 연속미분가능하므로 $v'$은 미분가능하다(규칙 (1)의 (ii)). 곡률 (5)의 (iii)에 의해 $\kappa_\gamma$는 $1$번 연속미분가능하므로 [[real-valued-function|실함수]]의 곱의 미분법(규칙 (3))에 의해 $u = v^2\kappa_\gamma$도 미분가능하다(글자 $u$는 이 문단에서만 쓴다). 틀 (3)에 의해 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$는 미분가능하다. 곡선 (1)의 (ii)에 의해 $\gamma''$은 미분가능하고 $(\gamma'')' = \gamma'''$이므로, 위의 $\gamma''$의 식을 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)으로 미분하면
$$
\begin{aligned}
\gamma'''(t) ={}& v''(t)\,\mathbf{t}_\gamma(t) + v'(t)\,\mathbf{t}_\gamma'(t) \\
&+ u'(t)\,\mathbf{n}_\gamma(t) + u(t)\,\mathbf{n}_\gamma'(t)
\end{aligned}
$$
이다. 틀 (1)에 의해 $\langle \mathbf{t}_\gamma(t), \mathbf{b}_\gamma(t) \rangle = \langle \mathbf{n}_\gamma(t), \mathbf{b}_\gamma(t) \rangle = 0$이고, 틀 (2)의 (i)에 의해 $\langle \mathbf{t}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle = 0$이며, 열률의 정의에 의해 $\langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle = v(t)\,\tau_\gamma(t)$이다. 내적의 선형성으로 $\langle \gamma'''(t), \mathbf{b}_\gamma(t) \rangle = u(t)\,v(t)\,\tau_\gamma(t) = v(t)^3\kappa_\gamma(t)\,\tau_\gamma(t)$이다.

첫째 식과 틀 (1)의 $\lVert \mathbf{b}_\gamma(t) \rVert = 1$에 의해 $\lVert \gamma'(t) \times \gamma''(t) \rVert = v(t)^3\kappa_\gamma(t) > 0$이므로 $\gamma'(t) \times \gamma''(t) \ne 0_{\mathbb{R}^3}$이고, 첫째 식을 이 양수로 나누면 $\mathbf{b}_\gamma(t)$의 식이 나온다. 외적 (2)에 의해
$$
\begin{aligned}
&\det [\gamma'(t) \; \gamma''(t) \; \gamma'''(t)] \\
&\quad = \langle \gamma'(t) \times \gamma''(t), \gamma'''(t) \rangle \\
&\quad = v(t)^3\kappa_\gamma(t)\,\langle \mathbf{b}_\gamma(t), \gamma'''(t) \rangle \\
&\quad = v(t)^6\kappa_\gamma(t)^2\,\tau_\gamma(t)
\end{aligned}
$$
이고, $\lVert \gamma'(t) \times \gamma''(t) \rVert^2 = v(t)^6\kappa_\gamma(t)^2 > 0$으로 나누면 $\tau_\gamma(t)$의 식이 나온다.

**(4).** 곡선 (1)의 (ii)에 의해 $\gamma'$은 $k - 1$번 연속미분가능하고, 같은 번호를 $\gamma'$에 쓰면 $(\gamma')' = \gamma''$은 $k - 2$번 연속미분가능하며, 다시 $\gamma''$에 쓰면 $(\gamma'')' = \gamma'''$은 $k - 3$번 연속미분가능하다(같은 번호의 $(\gamma^{(j)})' = \gamma^{(j+1)}$). 곡선 (1)의 (iii)에 의해 $\gamma'$은 $k - 2$번 연속미분가능하다. 곡선의 $k - 2$번 연속미분가능의 정의와 규칙의 머리말의 실함수의 $k - 2$번 연속미분가능의 정의에 의해, $\gamma'$과 $\gamma''$의 모든 성분 함수는 $k - 2$번 미분가능하고 $k - 2$계 도함수가 연속함수이다. 외적 (7)의 (v)에 의해 $\gamma' \times \gamma''$의 모든 성분 함수도 그렇고, 두 정의를 거꾸로 읽으면 곡선 $\gamma' \times \gamma''$은 $k - 2$번, 따라서(곡선 (1)의 (iii)) $k - 3$번 연속미분가능하다. 곡선 (2)의 (ii)에 의해 실함수 $\langle \gamma' \times \gamma'', \gamma''' \rangle$와 $\langle \gamma' \times \gamma'', \gamma' \times \gamma'' \rangle$은 $k - 3$번 연속미분가능하고, (3)에 의해 뒤의 것은 값이 늘 양수이다. (3)과 외적 (2)에 의해 $\tau_\gamma$는 앞의 것을 뒤의 것으로 나눈 몫이므로 규칙 (4)에 의해 $k - 3$번 연속미분가능하다. $k = 3$이면 규칙 (1)의 (i)에 의해 이것은 $\tau_\gamma$가 연속이라는 것이다. $k > 3$이어도 규칙 (1)의 (iii)에 의해 $\tau_\gamma$는 $0$번 연속미분가능, 곧 연속이다.

**(5).** $h$가 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$로 둔다. 틀 (5)에 의해 $\mathbf{n}_{\gamma \circ h} = \mathbf{n}_\gamma \circ h$이고 $\mathbf{b}_{\gamma \circ h}(s) = \varepsilon\,\mathbf{b}_\gamma(h(s))$이다. 틀 (3)에 의해 $\mathbf{n}_\gamma$는 $1$번 연속미분가능하고 규칙 (1)의 (iii)에 의해 $h$도 $1$번 연속미분가능하므로, 곡선 (3)에 의해 $\mathbf{n}_{\gamma \circ h}'(s) = h'(s)\,\mathbf{n}_\gamma'(h(s))$이다. [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)에 의해 $\lVert (\gamma \circ h)'(s) \rVert = |h'(s)|\,v(h(s))$이다. 따라서
$$
\begin{aligned}
&\tau_{\gamma \circ h}(s) \\
&\quad = \frac{\langle h'(s)\,\mathbf{n}_\gamma'(h(s)), \varepsilon\,\mathbf{b}_\gamma(h(s)) \rangle}{|h'(s)|\,v(h(s))} \\
&\quad = \frac{\varepsilon\,h'(s)}{|h'(s)|}\,\tau_\gamma(h(s))
\end{aligned}
$$
이다. 방향을 지키는 것의 정의에 의해 $\varepsilon = 1$이면 $0 < h'(s)$이므로 $\varepsilon h'(s) = |h'(s)|$이고, $\varepsilon = -1$이면 $h'(s) < 0$이므로 $\varepsilon h'(s) = -h'(s) = |h'(s)|$이다. 어느 경우든 분수는 $1$이다.

**(6).** 틀 (6)에 의해 $\mathbf{n}_{f \circ \gamma} = Q\mathbf{n}_\gamma$이고 $\mathbf{b}_{f \circ \gamma} = (\det Q)\,Q\mathbf{b}_\gamma$이다. $x$를 $Qx$로 보내는 함수는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 선형사상이므로, 곡선 (2)의 (iv)($w = 0_{\mathbb{R}^3}$)에 의해 $(Q\mathbf{n}_\gamma)'(t) = Q\,\mathbf{n}_\gamma'(t)$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)에 의해 $\lVert (f \circ \gamma)'(t) \rVert = v(t)$이고, 같은 항목의 (3)에 의해 $\langle Qx, Qy \rangle = \langle x, y \rangle$이므로
$$
\begin{aligned}
\tau_{f \circ \gamma}(t) &= \frac{\langle Q\,\mathbf{n}_\gamma'(t), (\det Q)\,Q\,\mathbf{b}_\gamma(t) \rangle}{v(t)} \\
&= (\det Q)\,\tau_\gamma(t)
\end{aligned}
$$
이다. 고유 강체 운동이면 $\det Q = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[나선의 열률을 두 길로]
[[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 나선 $\mathfrak{h}_{2,1}(t) = (2\cos t,\ 2\sin t,\ t)$를 $\mathfrak{h}$로 줄여 씁니다. 정의로 계산하면, [[frenet-frame|프레네 틀]]의 예시 '나선을 따라 도는 틀'의 $\mathbf{n}_{\mathfrak{h}}(t) = (-\cos t, -\sin t, 0)$에서 $\mathbf{n}_{\mathfrak{h}}'(t) = (\sin t, -\cos t, 0)$이고 $\mathbf{b}_{\mathfrak{h}}(t) = 5^{-1/2}(\sin t, -\cos t, 2)$이므로 $\langle \mathbf{n}_{\mathfrak{h}}'(t), \mathbf{b}_{\mathfrak{h}}(t) \rangle = 5^{-1/2}$, 속력 $\sqrt{5}$로 나누면 $\tau_{\mathfrak{h}}(t) = 1/5$입니다.

(3)의 공식으로 계산하면, $\mathfrak{h}'(t) = (-2\sin t, 2\cos t, 1)$, $\mathfrak{h}''(t) = (-2\cos t, -2\sin t, 0)$, $\mathfrak{h}'''(t) = (2\sin t, -2\cos t, 0)$이고 $\mathfrak{h}'(t) \times \mathfrak{h}''(t) = (2\sin t,\ -2\cos t,\ 4)$입니다. 그 노름의 제곱은 $4 + 16 = 20$이고 $\det[\mathfrak{h}' \; \mathfrak{h}'' \; \mathfrak{h}'''] = \langle (2\sin t, -2\cos t, 4), (2\sin t, -2\cos t, 0) \rangle = 4$이므로 $\tau_{\mathfrak{h}}(t) = 4/20 = 1/5$로 같습니다. 곡률은 (2)에 의해 $\sqrt{20}/(\sqrt{5})^3 = 2/5$입니다.
:::

:::example[거울에 비친 나선]
$R$을 대각성분이 $1, 1, -1$인 대각행렬이라 하면 $R$은 직교행렬이고 $\det R = -1$입니다. 위의 $\mathfrak{h}$를 강체 운동 $f(x) = Rx$로 옮긴 곡선은 $(2\cos t,\ 2\sin t,\ -t)$, 곧 나선 $\mathfrak{h}_{2,-1}$이고, (6)에 의해 그 열률은 $-1/5$입니다. (3)의 공식으로 직접 계산해도 $\mathfrak{h}_{2,-1}'(t) \times \mathfrak{h}_{2,-1}''(t) = (-2\sin t,\ 2\cos t,\ 4)$, 행렬식 $-4$이므로 $-4/20 = -1/5$입니다. 곡률은 [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서의 곡률]]의 (2)에 의해 그대로 $2/5$입니다.
:::

:::counterexample[곡률이 0 인 점에서는 공식의 분모가 0 이다]
$\gamma(t) = (t,\ t^3,\ 0)$ ($t \in \mathbb{R}$)이면 $\gamma'(t) \times \gamma''(t) = (1, 3t^2, 0) \times (0, 6t, 0) = (0, 0, 6t)$이고 $t = 0$에서 $0_{\mathbb{R}^3}$입니다. (2)에 의해 $\kappa_\gamma(0) = 0$이고, (3)의 두 식은 분모가 $0$이어서 $t = 0$에서 아무것도 정하지 않습니다. 이 곡선에는 $\mathbb{R}$ 위에서 열률이 정의되지 않습니다. $(0, \infty)$로 제한한 곡선에는 정의되고, $\gamma''' = (0, 6, 0)$이어서 $\det[\gamma' \; \gamma'' \; \gamma'''] = 0$이므로 그 열률은 늘 $0$입니다.
:::

## 확인 질문

:::check[$\eta(s) = \mathfrak{h}_{2,1}(2s)$에서 $\langle \mathbf{n}_\eta'(s), \mathbf{b}_\eta(s) \rangle$와 $\tau_\eta(s)$는?]
$h(s) = 2s$는 방향을 지키는 가역 다시 매기기이므로 [[frenet-frame|프레네 틀]]의 (5)에 의해 $\mathbf{n}_\eta(s) = \mathbf{n}_{\mathfrak{h}}(2s)$, $\mathbf{b}_\eta(s) = \mathbf{b}_{\mathfrak{h}}(2s)$이고, $\mathbf{n}_\eta'(s) = 2\,\mathbf{n}_{\mathfrak{h}}'(2s)$입니다. 그래서 $\langle \mathbf{n}_\eta'(s), \mathbf{b}_\eta(s) \rangle = 2 \cdot 5^{-1/2}$로 두 배가 되지만, $\eta$의 속력도 $2\sqrt{5}$로 두 배이므로 $\tau_\eta(s) = 1/5$입니다. (5)가 말하는 그대로입니다.
:::

:::check[방향을 뒤집으면 종법벡터의 부호가 바뀌는데 왜 열률의 부호는 그대로인가?]
(5)의 증명에서 $\mathbf{b}_\gamma$에서 나온 $\varepsilon$과, $\mathbf{n}_{\gamma \circ h}'$에 붙는 $h'$의 부호가 함께 바뀌어 곱 $\varepsilon h'$은 늘 양수 $|h'|$이기 때문입니다. 주법벡터 자체는 방향을 뒤집어도 그대로이지만, 그것을 매개변수로 미분한 $\mathbf{n}_{\gamma \circ h}'$은 시간의 방향이 바뀌어 부호가 바뀝니다.
:::

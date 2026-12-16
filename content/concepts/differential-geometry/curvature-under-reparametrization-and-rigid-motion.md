---
title: 다시 매기기와 강체 운동에서 곡률
title_en: Curvature under Reparametrization and Rigid Motion
aliases: [곡률의 불변성, 곡률은 매개화에 무관하다, 확대한 곡선의 곡률, invariance of curvature, curvature of a scaled curve]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "2번 연속미분가능한 정칙 곡선 γ 를 2번 연속미분가능한 가역 다시 매기기 h 로 다시 매기면 κ_{γ∘h} = κ_γ∘h 이다. 방향을 지키든 뒤집든 그렇다. 강체 운동 f 로 옮기면 직교행렬 부분의 행렬식이 1 이든 −1 이든 κ_{f∘γ} = κ_γ 이다. 0 이 아닌 실수 λ 를 곱하면 곡률은 1/|λ| 배가 된다."
requires: [interval, real-number-arithmetic, absolute-value, real-power, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, matrix, matrix-vector-product, transpose, orthogonal-matrix, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, circle-curve, curvature-of-a-curve, curvature-formula, rigid-motion-of-rn]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, B Curvature, Exercise 3.3, p.29, curve-curvature-new.tex:42–49; C Tangent indicatrix, p.29–30, curve-curvature-new.tex:70–79; Semisolutions 3.3, p.188, sol-new.tex:403–405"
    checked: original
    note: "출처 Exercise 3.3 은 smooth 단순 공간 곡선 γ 와 λ > 0 에 대하여 γ_λ(t) = λ·γ(t) 의 곡률이 κ(λ·p)_{γ_λ} = κ(p)_γ/λ 임을 보이라고 하고, 풀이 힌트(Semisolutions 3.3, p.188)는 α(t) := γ_λ(t/λ) 가 단위 속력 매개화라는 것을 보고 연쇄법칙을 두 번 쓰라고 한다. 이 항목의 (3)은 λ ≠ 0 인 실수로 넓힌 같은 진술이고, 증명은 단위 접벡터로 직접 한다. 예 '반지름 r 인 원을 단위원에서 얻기'는 그 진술을 단위원과 λ = r 에 쓰는 것으로, 같은 발상이다. 출처 C Tangent indicatrix 는 일반 매개화의 곡률 κ(t) = |tan′(t)|/|γ′(t)| 를 호의 길이 매개화 s(t) 와 연쇄법칙으로 얻는다. 그 계산이 이 항목의 (1)이 말하는, 곡률이 매개화에 무관하다는 것과 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기와 다시 매긴 곡선은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^n$은 $2$번 연속미분가능한 정칙 곡선이다.

1. (다시 매기기) $K$가 구간이고 $h : K \to I$가 $2$번 연속미분가능한 가역 다시 매기기이면, $\gamma \circ h$는 $2$번 연속미분가능한 정칙 곡선이고 모든 $s \in K$에서
   $$
   \kappa_{\gamma \circ h}(s) = \kappa_\gamma(h(s))
   $$
   이다. $h$가 방향을 지키든 뒤집든 그렇다.
2. (강체 운동) $f : \mathbb{R}^n \to \mathbb{R}^n$이 강체 운동이면 $f \circ \gamma$는 $2$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $\kappa_{f \circ \gamma}(t) = \kappa_\gamma(t)$이다. $f$의 직교행렬 부분의 행렬식이 $1$이든 $-1$이든 그렇다. (1)과 함께 쓰면 $K$, $h$가 (1)과 같을 때 모든 $s \in K$에서 $\kappa_{f \circ \gamma \circ h}(s) = \kappa_\gamma(h(s))$이다.
3. (상수배) $\lambda$가 $0$이 아닌 실수이면 곡선 $\lambda\gamma$는 $2$번 연속미분가능한 정칙 곡선이고, 모든 $t \in I$에서
   $$
   \begin{gathered}
   \mathbf{t}_{\lambda\gamma}(t) = \frac{\lambda}{|\lambda|}\,\mathbf{t}_\gamma(t), \\
   \kappa_{\lambda\gamma}(t) = \frac{\kappa_\gamma(t)}{|\lambda|}
   \end{gathered}
   $$
   이다.
:::

:::english
Let $\gamma : I \to \mathbb{R}^n$ be a twice continuously differentiable regular curve.

1. (Reparametrization) For a twice continuously differentiable invertible reparametrization $h$, orientation preserving or reversing, $\kappa_{\gamma \circ h} = \kappa_\gamma \circ h$.
2. (Rigid motions) For every rigid motion $f$, proper or not, $\kappa_{f \circ \gamma} = \kappa_\gamma$; combined with (1), $\kappa_{f \circ \gamma \circ h} = \kappa_\gamma \circ h$.
3. (Scaling) For a real $\lambda \ne 0$, $\mathbf{t}_{\lambda\gamma} = (\lambda/|\lambda|)\mathbf{t}_\gamma$ and $\kappa_{\lambda\gamma} = \kappa_\gamma / |\lambda|$.
:::

## 직관

곡률은 곡선이 그리는 모양의 성질이어야 합니다. 같은 길을 다른 빠르기로 지나거나 거꾸로 지나도, 그 길이 휘는 정도는 같아야 합니다((1)). 길을 통째로 돌리거나 옮기거나 거울에 비추어도 휘는 정도는 같습니다((2)). 거울에 비추면 왼쪽으로 휘던 것이 오른쪽으로 휘지만, 곡률은 휘는 방향이 아니라 크기만 재기 때문입니다.

크기를 바꾸면 사정이 다릅니다. 곡선을 $\lambda$배로 늘이면 같은 방향의 변화가 $|\lambda|$배 긴 길에 퍼지므로, 길이 한 단위당 방향이 바뀌는 양은 $1/|\lambda|$배가 됩니다((3)). 반지름 $r$인 원의 곡률이 $1/r$인 것이 그 예입니다.

## 증명

:::idea
(1)은 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (4)의 마지막 식이 곧 곡률의 등식이다. (2)는 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)에서 속력과 $\mathbf{t}'$이 $Q$만큼 돌아갈 뿐이고 $Q$가 노름을 지킨다는 것이다. (3)은 단위 접벡터가 부호만 바뀌고 속력이 $|\lambda|$배가 된다는 계산이다.
:::

:::proof
**(1).** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)을 $k = 2$로 쓰면 $\gamma \circ h$는 $2$번 연속미분가능한 정칙 곡선이므로 $\kappa_{\gamma \circ h}$가 정의된다. 같은 항목의 (4)에 의해 모든 $s \in K$에서
$$
\frac{\lVert \mathbf{t}_{\gamma \circ h}'(s) \rVert}{\lVert (\gamma \circ h)'(s) \rVert} = \frac{\lVert \mathbf{t}_\gamma'(h(s)) \rVert}{\lVert \gamma'(h(s)) \rVert}
$$
이고, 왼쪽은 $\kappa_{\gamma \circ h}(s)$, 오른쪽은 $\kappa_\gamma(h(s))$이다. 그 항목의 (4)는 $h$가 방향을 지키는지 뒤집는지를 가정하지 않는다.

**(2).** $f(x) = Qx + c$라 하자. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)를 $k = 2$로 쓰면 $f \circ \gamma$는 $2$번 연속미분가능한 정칙 곡선이고 $\lVert (f \circ \gamma)'(t) \rVert = \lVert \gamma'(t) \rVert$이며, 같은 번호의 (iii)에 의해 $\mathbf{t}_{f \circ \gamma}'(t) = Q\,\mathbf{t}_\gamma'(t)$이다. 같은 항목의 (3)에 의해 $\lVert Q\,\mathbf{t}_\gamma'(t) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert$이므로 두 곡률은 같은 몫이다. 이 계산은 $\det Q$를 쓰지 않는다. 마지막 문장은 (1)이 말하는 $\gamma \circ h$에 지금의 등식을 쓴 것이다: $\kappa_{f \circ (\gamma \circ h)}(s) = \kappa_{\gamma \circ h}(s) = \kappa_\gamma(h(s))$이고, $f \circ (\gamma \circ h) = (f \circ \gamma) \circ h$이다.

**(3).** $\sigma = \lambda/|\lambda|$로 두자(이 증명 안에서만 쓰는 글자이다). $\lambda > 0$이면 $\sigma = 1$, $\lambda < 0$이면 $\sigma = -1$이고, 어느 경우든 $|\sigma| = 1$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $\lambda\gamma$는 $2$번 연속미분가능하고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $(\lambda\gamma)'(t) = \lambda\gamma'(t)$이다. [[norm-in-inner-product-space|노름]]의 (3)에 의해 $\lVert \lambda\gamma'(t) \rVert = |\lambda|\,\lVert \gamma'(t) \rVert > 0$이므로 $\lambda\gamma$는 정칙 곡선이고
$$
\mathbf{t}_{\lambda\gamma}(t) = \frac{\lambda\gamma'(t)}{|\lambda|\,\lVert \gamma'(t) \rVert} = \sigma\,\mathbf{t}_\gamma(t)
$$
이다. $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해 미분가능하므로 다시 곡선의 미분과 평균값 부등식의 (3)에 의해 $\mathbf{t}_{\lambda\gamma}'(t) = \sigma\,\mathbf{t}_\gamma'(t)$이고, 노름의 (3)에 의해 $\lVert \mathbf{t}_{\lambda\gamma}'(t) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert$이다. 따라서
$$
\kappa_{\lambda\gamma}(t) = \frac{\lVert \mathbf{t}_\gamma'(t) \rVert}{|\lambda|\,\lVert \gamma'(t) \rVert} = \frac{\kappa_\gamma(t)}{|\lambda|}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[반지름 r 인 원을 단위원에서 얻기]
$\gamma(t) = (\cos t, \sin t)$ ($t \in \mathbb{R}$)는 [[circle-curve|원 곡선]]의 $\tilde{c}_{0,1}$이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (ii)에 의해 모든 $k$에서 $k$번 연속미분가능하며 속력이 늘 $1$인 정칙 곡선이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\gamma''(t) = (-\cos t, -\sin t)$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 그 노름은 $1$이므로 [[curvature-of-a-curve|곡선의 곡률]]의 (2)에 의해 $\kappa_\gamma(t) = 1$이다. $p \in \mathbb{R}^2$이고 $r$가 양수이면 원 곡선 $\tilde{c}_{p,r}(t) = p + r\gamma(t)$는 $r\gamma$를 $x$에서의 값이 $x + p$인 평행이동으로 옮긴 곡선이고, 이 평행이동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (i)에 의해 강체 운동이다. (3)과 (2)에 의해 $\kappa_{\tilde{c}_{p,r}}(t) = 1/r$이다. [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (6)에 의해 $s$에서의 값이 $-2s$인 함수 $\mathbb{R} \to \mathbb{R}$는 방향을 뒤집는 가역 다시 매기기이고, 이것으로 다시 매긴 곡선 $\tilde{c}_{p,r}(-2s)$는 원을 두 배 빠르게 거꾸로 돌지만, (1)에 의해 곡률은 여전히 $1/r$이다.
:::

:::counterexample[가로로 두 배 늘인 원은 곡률이 바뀐다]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$로 단위원 $\gamma(t) = (\cos t, \sin t)$를 옮긴 곡선 $\eta(t) = A\gamma(t) = (2\cos t, \sin t)$를 보자. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i), (iv)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 $\eta$는 $2$번 연속미분가능하고 $\eta'(t) = (-2\sin t, \cos t)$, $\eta''(t) = (-2\cos t, -\sin t)$이다. $\lVert \eta'(t) \rVert^2 = 4\sin^2 t + \cos^2 t = 1 + 3\sin^2 t \ge 1$이므로 $\eta$는 정칙 곡선이고, [[curvature-formula|곡률의 공식]]의 (4)의 행렬식은 $2\sin^2 t + 2\cos^2 t = 2$이므로 $\kappa_\eta(t) = 2/(4\sin^2 t + \cos^2 t)^{3/2}$이다. $t = 0$에서 $2$이고, [[definition-of-pi|원주율의 정의]]의 (1)과 (3)의 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$에 의해 $t = \pi/2$에서 $2/8 = 1/4$이어서 $\kappa_\gamma = 1$과 다르다. $A$는 $A^TA \ne I_2$여서 직교행렬이 아니고, $x$에서의 값이 $Ax$인 함수는 (2)의 가정을 만족하지 않는다.
:::

## 확인 질문

:::check[$\lambda = -1$일 때 (3)과 (2)는 어떻게 맞는가?]
(3)에 의해 $\kappa_{-\gamma} = \kappa_\gamma/|-1| = \kappa_\gamma$이다. 한편 $x$에서의 값이 $-x$인 함수는 직교행렬 부분이 $-I_n$인 강체 운동이므로 (2)도 같은 것을 말한다. 단위 접벡터는 $\mathbf{t}_{-\gamma} = -\mathbf{t}_\gamma$로 부호가 바뀌지만 곡률은 바뀌지 않는다.
:::

:::check[(1)에서 $h$가 가역 다시 매기기가 아니라 도함수가 $0$이 되는 점이 있는 전단사이면?]
그러면 $\gamma \circ h$가 정칙 곡선이 아닐 수 있고, 곡률이 정의되지 않는다. 예를 들어 $h(s) = s^3$ ($s \in \mathbb{R}$)이고 $\gamma(t) = (t, 0)$이면 $(\gamma \circ h)'(0) = 3 \cdot 0^2 \cdot (1, 0) = (0, 0)$이다.
:::

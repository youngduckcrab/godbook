---
title: 부호 곡률
title_en: Signed Curvature
aliases: [평면 곡선의 부호 곡률, 평면 곡선의 프레네 공식, signed curvature, signed curvature of a plane curve, Frenet formulas for plane curves]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ² 의 2번 연속미분가능한 정칙 곡선 γ 의 부호 곡률 k_γ 를 열이 γ′, γ″ 인 행렬의 행렬식을 속력의 세제곱으로 나눈 값으로 정의한다. 그 절댓값은 곡률이고, 단위 접벡터의 도함수는 속력과 부호 곡률을 곱한 수만큼 직각 회전한 단위 접벡터 J𝐭_γ 방향을 향한다. 방향을 뒤집는 다시 매기기와 행렬식이 −1 인 직교행렬은 부호를 바꾸고, 고유 강체 운동은 부호 곡률을 바꾸지 않는다."
requires: [interval, real-number-arithmetic, absolute-value, real-power, real-function-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-vector-product, determinant, orthogonal-matrix, orthogonal-matrices-2x2, cosine-and-sine, derivatives-of-cosine-and-sine, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, rules-for-higher-derivatives-of-real-functions, regular-curve, regular-reparametrization, curvature-of-a-curve, curvature-formula, rigid-motion-of-rn, circle-curve, examples-of-regular-curves, examples-of-curvature, plane-and-complex-plane]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, A Definitions, p.54–55, plane-curves.tex:10–77; 3 Curvature, C Tangent indicatrix, Exercise 3.6, p.30, curve-curvature-new.tex:105–110"
    checked: original
    note: "출처는 매끄러운 단위 속력 평면 곡선 γ 에서 t(s) = γ′(s) 를 시계 반대 방향으로 π/2 돌린 벡터를 n(s) 로 두고, t′(s) = k(s)·n(s) 인 실수 k(s) 를 부호 곡률로 정의한다(식 ➊). 이어 κ(s) = |k(s)| 이고, γ 가 왼쪽으로 돌면 k(s) > 0 이며, 매개화를 뒤집거나 평면의 방향을 바꾸면 부호 곡률의 부호가 바뀐다고 적고(plane-curves.tex:35–36), n′(s) = −k(s)·t(s)(식 ➋)를 얻어 두 식을 평면 곡선의 프레네 공식이라 부른다. 이 항목은 단위 속력을 요구하지 않고 2번 연속미분가능한 아무 정칙 곡선에서 행렬식 det M_γ 를 속력의 세제곱으로 나눈 값으로 정의하며, (2)의 (v)에서 단위 속력이면 출처의 정의와 같은 식이 됨을 보인다. 출처의 n 은 이 항목의 J𝐭_γ 이다. (2)의 (ii), (iii)은 출처의 ➊, ➋에 속력을 곱한 꼴이고, (4)와 (5)는 출처의 'If we reverse the parametrization of the curve or change the orientation of the plane, then the signed curvature changes its sign'(p.54)를 증명과 함께 진술한 것이다. 반례 '같은 원이라도 도는 방향에 따라 부호가 다르다'와 확인 질문 '$\\gamma(t) = (t, t^2)$를 가로축에 대해 뒤집은 곡선 $(t, -t^2)$의 $t = 0$에서의 부호 곡률은 무엇인가?'는 출처의 이 문장을 곡선 하나에서 본 것이다. 예시 '그래프의 부호 곡률'의 식은 출처 Exercise 3.6(p.30)이 그래프 y = f(x) 의 곡률을 |f″(x)|/(1 + f′(x)²)^{3/2} 으로 구하게 하는 것에서 절댓값을 뗀 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이며, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수, 성분 함수 $\gamma_1$, $\gamma_2$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이고, 행렬 $M_\gamma(t)$는 [[curvature-formula|곡률의 공식]]의 (4)의 것, 곧 첫째 열이 $\gamma'(t)$이고 둘째 열이 $\gamma''(t)$인 $2 \times 2$ 행렬이다. 가역 다시 매기기와 "방향을 지킨다", "방향을 뒤집는다"는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이고, 강체 운동, 고유 강체 운동과 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이고 $\det$는 [[determinant|행렬식]]이다. 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 원 곡선의 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이다.

아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이며 $t \in I$이다.

**부호 곡률.** $t \in I$에서의 값이
$$
\begin{aligned}
k_\gamma(t) &= \frac{\det M_\gamma(t)}{\lVert \gamma'(t) \rVert^3} \\
&= \frac{\gamma_1'(t)\,\gamma_2''(t) - \gamma_2'(t)\,\gamma_1''(t)}{\lVert \gamma'(t) \rVert^3}
\end{aligned}
$$
인 실함수 $k_\gamma : I \to \mathbb{R}$를 $\gamma$의 **부호 곡률**(signed curvature)이라 하고, $k_\gamma(t)$를 $\gamma$의 $t$에서의 부호 곡률이라 한다. 두 식이 같다는 것은 [[curvature-formula|곡률의 공식]]의 (4)이고, $\gamma$가 정칙 곡선이므로 분모는 양수이다. 부호 곡률은 $\mathbb{R}^2$의 $2$번 연속미분가능한 정칙 곡선에만 정의한다. 기호 $k_\gamma$에는 늘 곡선의 아래첨자를 붙인다.

다음이 성립한다.

1. (곡률과의 관계) $|k_\gamma(t)| = \kappa_\gamma(t)$이다. 따라서 $k_\gamma(t) = 0$인 것은 정확히 $\kappa_\gamma(t) = 0$일 때이다.
2. (평면 곡선의 프레네 공식)
   - (i) $\det M_\gamma(t) = \langle J\gamma'(t), \gamma''(t) \rangle$이고
     $$
     k_\gamma(t) = \frac{\langle J\mathbf{t}_\gamma(t), \gamma''(t) \rangle}{\lVert \gamma'(t) \rVert^2}
     $$
     이다.
   - (ii) $\mathbf{t}_\gamma$는 $1$번 연속미분가능하고
     $$
     \mathbf{t}_\gamma'(t) = \lVert \gamma'(t) \rVert\, k_\gamma(t)\, J\mathbf{t}_\gamma(t)
     $$
     이다. 따라서 $\langle J\mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = \lVert \gamma'(t) \rVert\, k_\gamma(t)$이다.
   - (iii) 곡선 $J \circ \mathbf{t}_\gamma : I \to \mathbb{R}^2$는 $1$번 연속미분가능하고
     $$
     \begin{aligned}
     &(J \circ \mathbf{t}_\gamma)'(t) \\
     &\quad = -\lVert \gamma'(t) \rVert\, k_\gamma(t)\, \mathbf{t}_\gamma(t)
     \end{aligned}
     $$
     이다.
   - (iv) 실함수 $\lVert \gamma' \rVert$는 미분가능하고
     $$
     \begin{aligned}
     \gamma''(t) &= \lVert \gamma' \rVert'(t)\, \mathbf{t}_\gamma(t) \\
     &\quad + \lVert \gamma'(t) \rVert^2 \\
     &\qquad \cdot k_\gamma(t)\, J\mathbf{t}_\gamma(t)
     \end{aligned}
     $$
     이다.
   - (v) (단위 속력) 모든 $t \in I$에서 $\lVert \gamma'(t) \rVert = 1$이면 $\mathbf{t}_\gamma = \gamma'$이고, 모든 $t \in I$에서 $\mathbf{t}_\gamma'(t) = \gamma''(t) = k_\gamma(t)\, J\gamma'(t)$이며 $(J \circ \mathbf{t}_\gamma)'(t) = -k_\gamma(t)\, \gamma'(t)$이고 $k_\gamma(t) = \det M_\gamma(t)$이다.
3. (부호 곡률의 미분가능성) $m$이 $2$ 이상인 정수이고 $\gamma$가 $m$번 연속미분가능하면 $k_\gamma$는 $m - 2$번 연속미분가능하다. 특히 $k_\gamma$는 연속함수이다.
4. (다시 매기기) $K$가 구간이고 $h : K \to I$가 $2$번 연속미분가능한 가역 다시 매기기라 하자. 그러면 $\gamma \circ h : K \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이고, $h$가 방향을 지키면 모든 $s \in K$에서 $k_{\gamma \circ h}(s) = k_\gamma(h(s))$이며, $h$가 방향을 뒤집으면 모든 $s \in K$에서 $k_{\gamma \circ h}(s) = -k_\gamma(h(s))$이다.
5. (직교행렬과 강체 운동) $Q$가 $2 \times 2$ 직교행렬이라 하자.
   - (i) 모든 $x \in \mathbb{R}^2$에서 $Q(Jx) = (\det Q)\, J(Qx)$이다. 곧 $\det Q = 1$이면 $Q(Jx) = J(Qx)$이고, $\det Q = -1$이면 $Q(Jx) = -J(Qx)$이다.
   - (ii) 모든 $x$, $y \in \mathbb{R}^2$에서 $\langle J(Qx), Qy \rangle = (\det Q) \langle Jx, y \rangle$이다.
   - (iii) $f$가 직교행렬 부분이 $Q$인 강체 운동이면 $f \circ \gamma$는 $2$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $k_{f \circ \gamma}(t) = (\det Q)\, k_\gamma(t)$이다. 따라서 $f$가 고유 강체 운동이면 $k_{f \circ \gamma} = k_\gamma$이고, 그렇지 않으면 $k_{f \circ \gamma} = -k_\gamma$이다.
6. (원과 직선)
   - (i) $p \in \mathbb{R}^2$이고 $r$가 양수이면 $\tilde{c}_{p,r}$는 $2$번 연속미분가능한 정칙 곡선이고 모든 실수 $t$에서 $k_{\tilde{c}_{p,r}}(t) = 1/r$이다. 실수 $t$에서의 값이 $\tilde{c}_{p,r}(-t)$인 곡선 $\mathbb{R} \to \mathbb{R}^2$도 $2$번 연속미분가능한 정칙 곡선이고 그 부호 곡률은 모든 실수에서 $-1/r$이다.
   - (ii) $p$, $w \in \mathbb{R}^2$이고 $w \ne 0_{\mathbb{R}^2}$이면, $t \in I$에서의 값이 $p + tw$인 곡선 $I \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이고 그 부호 곡률은 모든 점에서 $0$이다.
:::

:::english
Let $I$ be an interval and $\gamma : I \to \mathbb{R}^2$ a twice continuously differentiable regular curve, and let $t \in I$. The **signed curvature** of $\gamma$ is the real function $k_\gamma : I \to \mathbb{R}$ given by
$$
\begin{aligned}
k_\gamma(t) &= \frac{\det M_\gamma(t)}{\lVert \gamma'(t) \rVert^3} \\
&= \frac{\gamma_1'(t)\,\gamma_2''(t) - \gamma_2'(t)\,\gamma_1''(t)}{\lVert \gamma'(t) \rVert^3},
\end{aligned}
$$
where $M_\gamma(t)$ is the $2 \times 2$ matrix with columns $\gamma'(t)$, $\gamma''(t)$. It is defined only for twice continuously differentiable regular curves in $\mathbb{R}^2$, and $k_\gamma$ always carries the subscript.

1. (Relation to curvature) $|k_\gamma(t)| = \kappa_\gamma(t)$; hence $k_\gamma(t) = 0$ if and only if $\kappa_\gamma(t) = 0$.
2. (Frenet formulas for plane curves)
   - (i) $\det M_\gamma(t) = \langle J\gamma'(t), \gamma''(t) \rangle$ and $k_\gamma(t) = \langle J\mathbf{t}_\gamma(t), \gamma''(t) \rangle / \lVert \gamma'(t) \rVert^2$.
   - (ii) $\mathbf{t}_\gamma$ is once continuously differentiable and $\mathbf{t}_\gamma' = \lVert \gamma' \rVert\, k_\gamma\, J\mathbf{t}_\gamma$; hence $\langle J\mathbf{t}_\gamma, \mathbf{t}_\gamma' \rangle = \lVert \gamma' \rVert\, k_\gamma$.
   - (iii) The curve $J \circ \mathbf{t}_\gamma$ is once continuously differentiable and $(J \circ \mathbf{t}_\gamma)' = -\lVert \gamma' \rVert\, k_\gamma\, \mathbf{t}_\gamma$.
   - (iv) The real function $\lVert \gamma' \rVert$ is differentiable and $\gamma'' = \lVert \gamma' \rVert'\, \mathbf{t}_\gamma + \lVert \gamma' \rVert^2 k_\gamma\, J\mathbf{t}_\gamma$.
   - (v) (Unit speed) If $\lVert \gamma' \rVert = 1$ everywhere, then $\mathbf{t}_\gamma = \gamma'$, $\mathbf{t}_\gamma' = \gamma'' = k_\gamma\, J\gamma'$, $(J \circ \mathbf{t}_\gamma)' = -k_\gamma\, \gamma'$ and $k_\gamma = \det M_\gamma$.
3. (Differentiability of the signed curvature) If $m \ge 2$ is an integer and $\gamma$ is $m$ times continuously differentiable, then $k_\gamma$ is $m - 2$ times continuously differentiable; in particular $k_\gamma$ is continuous.
4. (Reparametrization) If $K$ is an interval and $h : K \to I$ is a twice continuously differentiable invertible reparametrization, then $\gamma \circ h$ is a twice continuously differentiable regular curve, and $k_{\gamma \circ h} = k_\gamma \circ h$ if $h$ preserves orientation, while $k_{\gamma \circ h} = -k_\gamma \circ h$ if $h$ reverses orientation.
5. (Orthogonal matrices and rigid motions) Let $Q$ be a $2 \times 2$ orthogonal matrix.
   - (i) $Q(Jx) = (\det Q)\, J(Qx)$ for all $x \in \mathbb{R}^2$.
   - (ii) $\langle J(Qx), Qy \rangle = (\det Q) \langle Jx, y \rangle$ for all $x, y \in \mathbb{R}^2$.
   - (iii) If $f$ is a rigid motion with orthogonal part $Q$, then $f \circ \gamma$ is a twice continuously differentiable regular curve and $k_{f \circ \gamma} = (\det Q)\, k_\gamma$. Thus proper rigid motions preserve the signed curvature and the others change its sign.
6. (Circles and lines)
   - (i) For $p \in \mathbb{R}^2$ and $r > 0$, $\tilde{c}_{p,r}$ is a twice continuously differentiable regular curve with $k_{\tilde{c}_{p,r}} = 1/r$ everywhere; the curve $t \mapsto \tilde{c}_{p,r}(-t)$ is also one, with signed curvature $-1/r$ everywhere.
   - (ii) For $p, w \in \mathbb{R}^2$ with $w \ne 0$, the curve $t \mapsto p + tw$ on $I$ is a twice continuously differentiable regular curve with signed curvature $0$ everywhere.
:::

## 직관

곡률은 곡선이 얼마나 휘는지를 재지만 어느 쪽으로 휘는지는 말하지 않습니다. 평면에서는 진행 방향을 시계 반대 방향으로 직각만큼 돌린 쪽, 곧 $J\mathbf{t}_\gamma$ 쪽을 "왼쪽"으로 정할 수 있으므로, 휘는 크기에 왼쪽이면 $+$, 오른쪽이면 $-$를 붙일 수 있습니다. 그것이 부호 곡률입니다. 차를 몰 때 핸들을 왼쪽으로 꺾은 정도가 양수, 오른쪽으로 꺾은 정도가 음수인 것과 같습니다. 핸들이 가운데에 있는 순간, 곧 곡률이 $0$인 점에서도 부호 곡률은 그대로 $0$으로 정해집니다.

행렬식 $\det M_\gamma(t)$는 속도 $\gamma'$과 가속도 $\gamma''$이 이루는 평행사변형의 부호 있는 넓이이고, (2)의 (i)에 의해 가속도에서 왼쪽 방향 $J\gamma'$ 성분을 읽은 것입니다. 가속도의 진행 방향 성분은 속력의 변화일 뿐 휘는 것과 상관이 없으므로 이 행렬식에 들어가지 않습니다. 같은 길을 거꾸로 달리면 왼쪽과 오른쪽이 바뀌므로 부호가 바뀌고((4)), 평면을 거울에 비추어도 왼쪽과 오른쪽이 바뀝니다((5)). 회전과 평행이동은 왼쪽을 왼쪽으로 보냅니다.

## 예시와 반례

:::example[그래프의 부호 곡률]
$u : I \to \mathbb{R}$가 $2$번 연속미분가능하고 $\beta(x) = (x, u(x))$라 하자. [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (i)에 의해 $\beta$는 $2$번 연속미분가능한 정칙 곡선이고 $\beta'(x) = (1, u'(x))$이며, 성분마다 한 번 더 미분하면 $\beta''(x) = (0, u''(x))$이다. 정의의 식에 넣으면
$$
\begin{aligned}
k_\beta(x) &= \frac{1 \cdot u''(x) - u'(x) \cdot 0}{\bigl(1 + u'(x)^2\bigr)^{3/2}} \\
&= \frac{u''(x)}{\bigl(1 + u'(x)^2\bigr)^{3/2}}
\end{aligned}
$$
이다. 왼쪽에서 오른쪽으로 그래프를 따라가므로, 그래프가 위로 볼록하게 휘는 곳($u'' < 0$)에서는 오른쪽으로 돌고 부호 곡률이 음수이며, 아래로 볼록한 곳($u'' > 0$)에서는 왼쪽으로 돌고 양수입니다. 예를 들어 $u(x) = x^3$이면 $k_\beta(x) = 6x(1 + 9x^4)^{-3/2}$이고, $x < 0$에서 음수, $x > 0$에서 양수이며 $x = 0$에서 부호가 바뀝니다.
:::

:::counterexample[같은 원이라도 도는 방향에 따라 부호가 다르다]
반지름이 $2$인 원을 $\tilde{c}_{0,2}$처럼 시계 반대 방향으로 돌면 (6)의 (i)에 의해 부호 곡률은 늘 $1/2$이고, $t$에서 $\tilde{c}_{0,2}(-t)$로 시계 방향으로 돌면 늘 $-1/2$입니다. 두 곡선의 상은 같은 원이고 곡률은 둘 다 $1/2$입니다. 부호 곡률은 곡선의 상만으로 정해지지 않고 지나가는 방향에 따라 달라집니다. 여기서 $0$은 $0_{\mathbb{R}^2}$입니다.
:::

## 증명

:::idea
(2)의 (i)은 직각 회전의 내적이 행렬식이라는 것이고, 나머지는 단위 접벡터의 도함수 공식을 정규직교 기저 $\mathbf{t}_\gamma$, $J\mathbf{t}_\gamma$로 전개한 것이다. (4)와 (5)는 $\langle J\gamma', \gamma'' \rangle$이 다시 매기기와 직교행렬에서 어떻게 바뀌는지 계산한다.
:::

:::proof
"정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호, "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호, "곡률 공식 (n)"은 [[curvature-formula|곡률의 공식]]의 번호이다. $t$를 고정하고 $v = \lVert \gamma'(t) \rVert$, $\mathbf{t} = \mathbf{t}_\gamma(t)$로 쓴다(이 증명 안에서만 쓰는 글자이다). 정칙 (1)의 (i)에 의해 $0 < v$, $\lVert \mathbf{t} \rVert = 1$, $\gamma'(t) = v\mathbf{t}$이다.

**(1).** 곡률 공식 (4)에 의해 $\kappa_\gamma(t) = |\det M_\gamma(t)|/v^3$이다. $0 < v^3$이므로 [[absolute-value]]의 곱의 성질에 의해 $|k_\gamma(t)| = |\det M_\gamma(t)|/v^3 = \kappa_\gamma(t)$이다. 실수의 절댓값이 $0$인 것은 정확히 그 수가 $0$일 때이므로 둘째 문장이 따른다.

**(2)의 (i).** 평면 (5)의 (v)를 $x = \gamma'(t)$, $y = \gamma''(t)$에 쓰면 $\langle J\gamma'(t), \gamma''(t) \rangle$은 첫째 열이 $\gamma'(t)$, 둘째 열이 $\gamma''(t)$인 행렬의 행렬식, 곧 $\det M_\gamma(t)$이다. 평면 (5)의 (i)에 의해 $J$는 선형사상이므로 $J\gamma'(t) = J(v\mathbf{t}) = vJ\mathbf{t}$이고, $\det M_\gamma(t) = v\langle J\mathbf{t}, \gamma''(t) \rangle$이다. 양변을 $v^3$으로 나누면 둘째 식이다.

**(2)의 (ii).** 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 연속미분가능하고, 정칙 (2)의 (ii)에 의해
$$
\mathbf{t}_\gamma'(t) = v^{-1}\bigl(\gamma''(t) - \langle \mathbf{t}, \gamma''(t) \rangle \mathbf{t}\bigr)
$$
이며 $\langle \mathbf{t}, \mathbf{t}_\gamma'(t) \rangle = 0$이다. 평면 (5)의 (iv)에 의해 $\langle J\mathbf{t}, \mathbf{t} \rangle = 0$이므로, 내적의 선형성으로
$$
\begin{aligned}
\langle J\mathbf{t}, \mathbf{t}_\gamma'(t) \rangle &= v^{-1}\langle J\mathbf{t}, \gamma''(t) \rangle \\
&= v\,k_\gamma(t)
\end{aligned}
$$
이다. 마지막 등호는 (2)의 (i)의 둘째 식이다. $\lVert \mathbf{t} \rVert = 1$이므로 평면 (6)의 (ii)를 $u = \mathbf{t}$, $x = \mathbf{t}_\gamma'(t)$에 쓰면
$$
\begin{aligned}
\mathbf{t}_\gamma'(t) &= \langle \mathbf{t}_\gamma'(t), \mathbf{t} \rangle \mathbf{t} + \langle \mathbf{t}_\gamma'(t), J\mathbf{t} \rangle J\mathbf{t} \\
&= 0 \cdot \mathbf{t} + v\,k_\gamma(t)\, J\mathbf{t}
\end{aligned}
$$
이다. 마지막 문장은 위에서 보였다.

**(2)의 (iii).** 평면 (8)의 (ii)를 연속미분가능한 곡선 $\mathbf{t}_\gamma$에 쓰면 $J \circ \mathbf{t}_\gamma$는 연속미분가능하고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (i)에 의해 $1$번 연속미분가능하다. 그 도함수는 $(J \circ \mathbf{t}_\gamma)'(t) = J(\mathbf{t}_\gamma'(t))$이다. (2)의 (ii)와 $J$의 선형성, 평면 (5)의 (iii)의 $J(J\mathbf{t}) = -\mathbf{t}$에 의해 이것은 $v\,k_\gamma(t)\, J(J\mathbf{t}) = -v\,k_\gamma(t)\,\mathbf{t}$이다.

**(2)의 (iv).** 곡률 공식 (2)에 의해 $\lVert \gamma' \rVert$는 미분가능하고 $\gamma''(t) = \lVert \gamma' \rVert'(t)\,\mathbf{t} + v\,\mathbf{t}_\gamma'(t)$이다. 둘째 항에 (2)의 (ii)를 넣으면 $v \cdot v\,k_\gamma(t)\,J\mathbf{t}$이다.

**(2)의 (v).** 모든 점에서 $v = 1$이면 정칙 (1)의 (iii)에 의해 $\mathbf{t}_\gamma = \gamma'$이다. 따라서 $\mathbf{t}_\gamma' = (\gamma')' = \gamma''$이고([[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)), (2)의 (ii), (iii)에서 $v = 1$로 두면 나머지 두 식이다. 정의에서 분모가 $1$이므로 $k_\gamma(t) = \det M_\gamma(t)$이다.

**(3).** $\gamma$가 $m$번 연속미분가능하면 정의에 의해 성분 함수 $\gamma_1$, $\gamma_2$가 $m$번 연속미분가능하다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]](아래 "규칙 (n)")의 (1)의 (ii)에 의해 $\gamma_i'$은 $m - 1$번, $\gamma_i'' = (\gamma_i')'$은 $m - 2$번 연속미분가능하고, 규칙 (1)의 (iii)에 의해 $\gamma_i'$도 $m - 2$번 연속미분가능하다. 규칙 (3)과 (2)에 의해 $\det M_\gamma = \gamma_1'\gamma_2'' - \gamma_2'\gamma_1''$은 $m - 2$번 연속미분가능하다. 정칙 (2)의 (i)에 의해 $\lVert \gamma' \rVert$는 $m - 1$번 연속미분가능하고 값이 양수이므로, 규칙 (6)을 지수 $-3$에 쓰면 $t$에서의 값이 $\lVert \gamma'(t) \rVert^{-3}$인 함수는 $m - 1$번, 따라서 규칙 (1)의 (iii)에 의해 $m - 2$번 연속미분가능하다. 규칙 (3)에 의해 그 곱 $k_\gamma$는 $m - 2$번 연속미분가능하고, 규칙 (1)의 (iii)과 (i)에 의해 연속함수이다.

**(4).** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)에 의해 $\gamma \circ h$는 $2$번 연속미분가능한 정칙 곡선이다. $s \in K$를 고정하고 $a = h'(s)$, $b = h''(s)$, $x = \gamma'(h(s))$, $y = \gamma''(h(s))$로 쓰면, 같은 항목의 (2)의 (i)과 (4)에 의해 $(\gamma \circ h)'(s) = ax$, $(\gamma \circ h)''(s) = bx + a^2 y$이고 $\lVert (\gamma \circ h)'(s) \rVert = |a|\,\lVert x \rVert$이다. (2)의 (i), $J$의 선형성, 평면 (5)의 (iv)의 $\langle Jx, x \rangle = 0$에 의해
$$
\begin{aligned}
\det M_{\gamma \circ h}(s) &= \langle J(ax), bx + a^2 y \rangle \\
&= ab\langle Jx, x \rangle + a^3 \langle Jx, y \rangle \\
&= a^3 \det M_\gamma(h(s))
\end{aligned}
$$
이다. 따라서 $k_{\gamma \circ h}(s) = a^3 \det M_\gamma(h(s)) / (|a|^3 \lVert x \rVert^3) = (a/|a|)^3 k_\gamma(h(s))$이다. $h$가 방향을 지키면 $0 < a$이므로 $a/|a| = 1$이고, 방향을 뒤집으면 $a < 0$이므로 $a/|a| = -1$이다.

**(5)의 (i).** [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (1), (2)에 의해 $a^2 + b^2 = 1$인 실수 $a$, $b$가 있어 $Q$는 $\det Q = 1$인 첫째 꼴 $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$이거나 $\det Q = -1$인 둘째 꼴 $\begin{pmatrix} a & b \\ b & -a \end{pmatrix}$이다. $x = (x_1, x_2)$라 하자. [[matrix-vector-product|행렬과 벡터의 곱]]으로 계산하면 첫째 꼴에서
$$
\begin{aligned}
Q(Jx) &= Q(-x_2, x_1) \\
&= (-ax_2 - bx_1, -bx_2 + ax_1), \\
J(Qx) &= J(ax_1 - bx_2, bx_1 + ax_2) \\
&= (-bx_1 - ax_2, ax_1 - bx_2)
\end{aligned}
$$
이므로 둘은 같고, 둘째 꼴에서
$$
\begin{aligned}
Q(Jx) &= (-ax_2 + bx_1, -bx_2 - ax_1), \\
J(Qx) &= J(ax_1 + bx_2, bx_1 - ax_2) \\
&= (-bx_1 + ax_2, ax_1 + bx_2)
\end{aligned}
$$
이므로 $Q(Jx) = -J(Qx)$이다.

**(5)의 (ii).** $\det Q$는 $1$이거나 $-1$이므로 $(\det Q)^2 = 1$이고, (i)의 양변에 $\det Q$를 곱하면 $J(Qx) = (\det Q)\, Q(Jx)$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 직교행렬은 내적을 보존하므로($c = 0_{\mathbb{R}^2}$로 둔 강체 운동에 쓴다) $\langle J(Qx), Qy \rangle = (\det Q)\langle Q(Jx), Qy \rangle = (\det Q)\langle Jx, y \rangle$이다.

**(5)의 (iii).** [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (i), (ii)에 의해 $f \circ \gamma$는 $2$번 연속미분가능한 정칙 곡선이고 $(f \circ \gamma)' = Q\gamma'$, $(f \circ \gamma)'' = Q\gamma''$, $\lVert (f \circ \gamma)' \rVert = \lVert \gamma' \rVert$이다. (2)의 (i)과 (5)의 (ii)에 의해 $\det M_{f \circ \gamma}(t) = \langle J(Q\gamma'(t)), Q\gamma''(t) \rangle = (\det Q)\det M_\gamma(t)$이고, 같은 분모로 나누면 된다.

**(6)의 (i).** [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}$는 $2$번 연속미분가능한 정칙 곡선이고, [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$, $\lVert \tilde{c}_{p,r}'(t) \rVert = r$이다. 성분마다 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 한 번 더 미분하면 $\tilde{c}_{p,r}''(t) = (-r\cos t, -r\sin t)$이다. 따라서 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해
$$
\begin{aligned}
\det M_{\tilde{c}_{p,r}}(t) &= (-r\sin t)(-r\sin t) \\
&\quad - (r\cos t)(-r\cos t) \\
&= r^2
\end{aligned}
$$
이고 $k_{\tilde{c}_{p,r}}(t) = r^2/r^3 = 1/r$이다. $h(t) = -t$로 정한 $h : \mathbb{R} \to \mathbb{R}$는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (1)의 둘째 문장에 의해 $2$번 연속미분가능한 가역 다시 매기기이고(모든 $t$에서 $h'(t) = -1$, $h(\mathbb{R}) = \mathbb{R}$), 방향을 뒤집는다. 둘째 곡선은 $\tilde{c}_{p,r} \circ h$이므로 (4)에 의해 부호 곡률은 $-k_{\tilde{c}_{p,r}}(-t) = -1/r$이다.

**(6)의 (ii).** [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 이 곡선은 $2$번 연속미분가능하고, 같은 항목의 (2)의 (iv)에 의해 도함수는 값이 $w$인 상수 곡선이며, 상수 곡선의 도함수는 $0_{\mathbb{R}^2}$이다. $w \ne 0_{\mathbb{R}^2}$이므로 정칙 곡선이고, $M$의 둘째 열이 $0_{\mathbb{R}^2}$이므로 행렬식은 $w_1 \cdot 0 - w_2 \cdot 0 = 0$이다. $\blacksquare$
:::

## 확인 질문

:::check[곡선 $\gamma$를 원점에 대해 대칭으로 옮긴 곡선 $-\gamma$의 부호 곡률은 무엇인가?]
$-\gamma$는 직교행렬 부분이 $-I_2$인 강체 운동 $f(x) = -x$로 옮긴 곡선이고, [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (ii)에 의해 $\det(-I_2) = (-1)^2 = 1$입니다. 따라서 (5)의 (iii)에 의해 $k_{-\gamma} = k_\gamma$입니다. 원점에 대한 대칭은 평면에서 반바퀴 회전이므로 왼쪽과 오른쪽을 바꾸지 않습니다. 정의의 식에서도 분자의 두 곱이 모두 $(-1)^2$배가 되어 같은 값이 나옵니다.
:::

:::check[$\gamma(t) = (t, t^2)$를 가로축에 대해 뒤집은 곡선 $(t, -t^2)$의 $t = 0$에서의 부호 곡률은 무엇인가?]
$-2$입니다. 예시 '그래프의 부호 곡률'의 식에 $u(t) = -t^2$을 넣으면 $u'(0) = 0$, $u''(0) = -2$이므로 $k = -2/1 = -2$입니다. 뒤집기 전의 곡선은 $u''(0) = 2$이므로 $2$이고, 가로축에 대한 뒤집기는 직교행렬 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$(행렬식 $-1$)로 옮기는 것이므로 (5)의 (iii)대로 부호가 바뀝니다.
:::

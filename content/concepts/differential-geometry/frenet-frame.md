---
title: 프레네 틀
title_en: Frenet Frame
aliases: [주법벡터, 종법벡터, 프레네 틀, Frenet frame, principal normal vector, binormal vector, TNB frame]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "곡률이 늘 양수인 ℝ³ 의 3번 연속미분가능한 정칙 곡선 γ 에서, 단위 접벡터의 도함수를 정규화한 주법벡터 𝐧_γ 와 외적 𝐭_γ × 𝐧_γ 인 종법벡터 𝐛_γ 를 정하고, 세 벡터를 열로 둔 행렬 F_γ 를 프레네 틀이라 한다. 세 벡터는 점마다 양의 방향 정규직교 기저이고 𝐭_γ′ = ‖γ′‖κ_γ𝐧_γ 이다. 가역 다시 매기기에서 𝐧_γ 는 그대로이고 방향을 뒤집으면 𝐭_γ 와 𝐛_γ 의 부호가 바뀌며, 강체 운동 f(x) = Qx + c 로 옮기면 𝐭_γ 와 𝐧_γ 에는 Q 가, 𝐛_γ 에는 (det Q)Q 가 곱해진다."
requires: [interval, real-valued-function, real-number-arithmetic, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, matrix, matrix-vector-product, matrix-product, orthogonal-matrix, curves-and-mean-value-inequality, matrix-valued-functions, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, curvature-formula, rigid-motion-of-rn, curvature-under-reparametrization-and-rigid-motion, cross-product, positively-oriented-orthonormal-basis, cosine-and-sine, examples-of-regular-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, A Frenet frame, pp.47–48, torsion-new.tex:11–53; B Torsion, p.48, torsion-new.tex:62–67; Exercise 5.1, p.48, torsion-new.tex:76–81; F Fundamental theorem of space curves, Theorem 5.14 의 증명, p.52, torsion-new.tex:405–407; Semisolutions 5.1, p.190, sol-new.tex:683–713; 3 Curvature, A Acceleration of a unit-speed curve, Proposition 3.1, p.28, curve-curvature-new.tex:15–30; 1 Definitions, D Smooth curves, Exercise 1.7, p.13, curves.tex:220–222"
    checked: original
    note: "출처 5A(p.47)는 smooth 공간 곡선을 일반성을 잃지 않고 호의 길이 매개화로 두고, 곡률이 0 이 아닌 시각 s 에서 normal vector n(s) = γ″(s)/|γ″(s)| 를 정하며 t′(s) = γ″(s) = κ(s)·n(s) 라고 적는다. Proposition 3.1 에 의해 n ⊥ t 이므로 b(s) = t(s) × n(s) 가 단위벡터이고, 세 벡터 t(s), n(s), b(s) 가 'oriented orthonormal basis' 이며 이것을 Frenet frame 이라 부른다고 적는다(p.47). 출처는 oriented orthonormal basis 를 정의하지 않는다. 이 항목은 그것을 ℝ³ 의 양의 방향 정규직교 기저의 행렬식 1 로 읽어 (1)에서 증명한다. 출처는 t, n, b 를 tangent, normal, binormal 벡터라 하고, 프레네 틀은 κ(s) ≠ 0 일 때만 정의된다고 적는다(p.48). 이 항목은 단위 속력을 가정하지 않고 𝐧_γ 를 𝐭_γ′ 의 정규화로 정의하며, 단위 속력이면 출처의 것과 같다는 것을 (2)의 (ii)로 둔다. 출처는 세 벡터가 정의역에서 smooth 하게 변한다고 'Clearly' 로 적는다(p.48, 5B). 이 항목은 3번 연속미분가능한 곡선에서 그 차수를 (3)으로 증명한다. 출처는 5A 에서 호의 길이 매개화를 일반성을 잃지 않고 가정하고(p.47), Theorem 5.14 의 증명에서 공간의 isometry 를 적용해 두 곡선의 프레네 틀이 한 시각에서 같다고 가정할 수 있다고 적는다(p.52, torsion-new.tex:405–407). 이 항목의 (5)와 (6)은 그 두 걸음이 쓰는 사실을 진술한 것이다. 출처는 5A 에서 t, n 이 펼치고 b 에 수직인 평면을 osculating plane 이라 부른다(p.48). 출처는 n 과 b 를 normal, binormal 이라 부른다. 이 항목은 평면 곡선의 단위 법벡터와 구별하려고 𝐧_γ 를 '주법벡터'로 부른다. 출처 Exercise 5.1(p.48)의 해답 쪽(p.190)은 helix γ_{a,b} 의 프레네 틀을 tan = (−a·sin t, a·cos t, b)/√(a²+b²), n = (−cos t, −sin t, 0), b = (b·sin t, −b·cos t, a)/√(a²+b²) 로 적는다. 예 '나선을 따라 도는 틀'은 a = 2, b = 1 에서 같은 계산이다. 반례 '곡률이 한 점에서 0 인 공간 곡선'의 처음 두 성분 (t, t³) 은 출처 Exercise 1.7(p.13)이 다루는 삼차 포물선 y = x³ 이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 하나와 loc 범위 셋을 고치고, 읽는 순서를 어기던 4단원 항목 의존을 뺌"
updated: 2027-01-01
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 가역 다시 매기기와 "방향을 지키는", "방향을 뒤집는"은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 강체 운동, 고유 강체 운동과 곡선 $Q\gamma + c$는 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 외적 $x \times y$, 곡선의 외적과 열이 차례로 $u$, $v$, $w$인 행렬 $[u \; v \; w]$는 [[cross-product|외적]]의 것이고, 양의 방향 정규직교 기저는 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]], 직교행렬은 [[orthogonal-matrix|직교행렬]], 행렬의 곱은 [[matrix-product|행렬의 곱]]의 것이다. 행렬값 함수와 그 열 함수, 연속미분가능, 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이고, 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 아래에서 $I$는 구간이다.

**주법벡터와 종법벡터.** $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자. 그러면 [[curvature-of-a-curve|곡선의 곡률]]의 (1)의 (i)에 의해 모든 $t \in I$에서 $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t) > 0$이다. 곡선 $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma : I \to \mathbb{R}^3$을
$$
\begin{aligned}
\mathbf{n}_\gamma(t) &= \frac{\mathbf{t}_\gamma'(t)}{\lVert \mathbf{t}_\gamma'(t) \rVert}, \\
\mathbf{b}_\gamma(t) &= \mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t)
\end{aligned}
$$
로 정하고, $\mathbf{n}_\gamma$를 $\gamma$의 **주법벡터**(principal normal vector), $\mathbf{b}_\gamma$를 $\gamma$의 **종법벡터**(binormal vector)라 한다. 첫째 식의 오른쪽은 $\lVert \mathbf{t}_\gamma'(t) \rVert^{-1}\mathbf{t}_\gamma'(t)$이다.

**프레네 틀.** 위의 $\gamma$와 $t \in I$에 대하여 열이 차례로 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$인 $3 \times 3$ 행렬
$$
F_\gamma(t) = [\mathbf{t}_\gamma(t) \; \mathbf{n}_\gamma(t) \; \mathbf{b}_\gamma(t)]
$$
를 $\gamma$의 $t$에서의 **프레네 틀**(Frenet frame)이라 하고, $t$에서의 값이 $F_\gamma(t)$인 행렬값 함수 $F_\gamma : I \to M_{3 \times 3}$도 $\gamma$의 프레네 틀이라 한다. $F_\gamma$의 첫째, 둘째, 셋째 열 함수는 $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$이다. 기호 $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$, $F_\gamma$의 아래첨자는 빼지 않는다. 곡률이 $0$인 점이 있는 곡선에는 이 세 기호를 쓰지 않는다.

다음이 성립한다. 아래에서 $\gamma : I \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$이다.

1. (양의 방향 정규직교 기저) 모든 $t \in I$에서 $\mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t), \mathbf{b}_\gamma(t)$는 $\mathbb{R}^3$의 양의 방향 정규직교 기저이다. 곧 $F_\gamma(t)$는 직교행렬이고 $\det F_\gamma(t) = 1$이다. 또 모든 $t \in I$에서 (아래 여섯 식은 $t$에서의 값의 등식이다)
   $$
   \begin{gathered}
   \mathbf{t}_\gamma \times \mathbf{n}_\gamma = \mathbf{b}_\gamma, \quad
   \mathbf{n}_\gamma \times \mathbf{t}_\gamma = -\mathbf{b}_\gamma, \\
   \mathbf{n}_\gamma \times \mathbf{b}_\gamma = \mathbf{t}_\gamma, \quad
   \mathbf{b}_\gamma \times \mathbf{n}_\gamma = -\mathbf{t}_\gamma, \\
   \mathbf{b}_\gamma \times \mathbf{t}_\gamma = \mathbf{n}_\gamma, \quad
   \mathbf{t}_\gamma \times \mathbf{b}_\gamma = -\mathbf{n}_\gamma
   \end{gathered}
   $$
   이고, 모든 $x \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   x ={}& \langle x, \mathbf{t}_\gamma(t) \rangle\,\mathbf{t}_\gamma(t) \\
   &+ \langle x, \mathbf{n}_\gamma(t) \rangle\,\mathbf{n}_\gamma(t) \\
   &+ \langle x, \mathbf{b}_\gamma(t) \rangle\,\mathbf{b}_\gamma(t)
   \end{aligned}
   $$
   이다.
2. (단위 접벡터의 도함수)
   - (i) 모든 $t \in I$에서 $\mathbf{t}_\gamma'(t) = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이다. 따라서 $\langle \mathbf{t}_\gamma'(t), \mathbf{n}_\gamma(t) \rangle = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$이고 $\langle \mathbf{t}_\gamma'(t), \mathbf{t}_\gamma(t) \rangle = \langle \mathbf{t}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle = 0$이다. 또 실함수 $\lVert \gamma' \rVert$는 미분가능하고
     $$
     \begin{aligned}
     &\gamma''(t) = \lVert \gamma' \rVert'(t)\,\mathbf{t}_\gamma(t) \\
     &\quad + \lVert \gamma'(t) \rVert^2 \kappa_\gamma(t)\,\mathbf{n}_\gamma(t)
     \end{aligned}
     $$
     이다.
   - (ii) $\gamma$가 단위 속력 곡선이면 모든 $t \in I$에서 $\mathbf{t}_\gamma(t) = \gamma'(t)$, $\mathbf{t}_\gamma'(t) = \gamma''(t) = \kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이고 $\mathbf{n}_\gamma(t) = \lVert \gamma''(t) \rVert^{-1}\gamma''(t)$이다.
3. (차수) $k$가 $3$ 이상인 정수이고 $\gamma$가 $k$번 연속미분가능하면, $\mathbf{t}_\gamma$는 $k - 1$번 연속미분가능한 곡선이고 $\mathbf{n}_\gamma$와 $\mathbf{b}_\gamma$는 $k - 2$번 연속미분가능한 곡선이다. 특히 ($k = 3$에서) $\mathbf{t}_\gamma$는 $2$번, $\mathbf{n}_\gamma$와 $\mathbf{b}_\gamma$는 $1$번 연속미분가능하다. 프레네 틀 $F_\gamma$는 연속미분가능한 행렬값 함수이고, 모든 $t \in I$에서
   $$
   F_\gamma'(t) = [\mathbf{t}_\gamma'(t) \; \mathbf{n}_\gamma'(t) \; \mathbf{b}_\gamma'(t)]
   $$
   이다.
4. (부분 구간) $J$가 구간이고 $J \subseteq I$이면 $\gamma|_J$는 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in J$에서 $0 < \kappa_{\gamma|_J}(t)$이며, $\mathbf{n}_{\gamma|_J} = \mathbf{n}_\gamma|_J$, $\mathbf{b}_{\gamma|_J} = \mathbf{b}_\gamma|_J$, $F_{\gamma|_J} = F_\gamma|_J$이다.
5. (다시 매기기) $K$가 구간이고 $h : K \to I$가 $3$번 연속미분가능한 가역 다시 매기기라 하자. $h$가 방향을 지키면 $\varepsilon = 1$, 방향을 뒤집으면 $\varepsilon = -1$로 둔다. 그러면 $\gamma \circ h$는 $3$번 연속미분가능한 정칙 곡선이고, 모든 $s \in K$에서 $\kappa_{\gamma \circ h}(s) = \kappa_\gamma(h(s)) > 0$이며
   $$
   \begin{aligned}
   \mathbf{t}_{\gamma \circ h}(s) &= \varepsilon\,\mathbf{t}_\gamma(h(s)), \\
   \mathbf{n}_{\gamma \circ h}(s) &= \mathbf{n}_\gamma(h(s)), \\
   \mathbf{b}_{\gamma \circ h}(s) &= \varepsilon\,\mathbf{b}_\gamma(h(s))
   \end{aligned}
   $$
   이다. 특히 $h$가 방향을 지키면 $F_{\gamma \circ h} = F_\gamma \circ h$이다.
6. (강체 운동) $Q$가 $3 \times 3$ 직교행렬이고 $c \in \mathbb{R}^3$이며 $f(x) = Qx + c$인 강체 운동 $f : \mathbb{R}^3 \to \mathbb{R}^3$을 생각하자. 그러면 $f \circ \gamma = Q\gamma + c$는 $3$번 연속미분가능한 정칙 곡선이고, 모든 $t \in I$에서 $\kappa_{f \circ \gamma}(t) = \kappa_\gamma(t) > 0$이며
   $$
   \begin{aligned}
   \mathbf{t}_{f \circ \gamma}(t) &= Q\,\mathbf{t}_\gamma(t), \\
   \mathbf{n}_{f \circ \gamma}(t) &= Q\,\mathbf{n}_\gamma(t), \\
   \mathbf{b}_{f \circ \gamma}(t) &= (\det Q)\,Q\,\mathbf{b}_\gamma(t)
   \end{aligned}
   $$
   이다. 특히 $f$가 고유 강체 운동, 곧 $\det Q = 1$이면 모든 $t \in I$에서 $F_{f \circ \gamma}(t) = Q\,F_\gamma(t)$이다.
:::

:::english
Intervals are as in the analysis course, and $\mathbb{R}^3$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$. Curves and their derivatives, $k$ times continuously differentiable curves and $\gamma''$, regular curves, the speed $\lVert \gamma' \rVert$ and the unit tangent vector $\mathbf{t}_\gamma$, the curvature $\kappa_\gamma$, invertible reparametrizations and "orientation preserving/reversing", unit-speed curves, rigid motions, proper rigid motions and the curve $Q\gamma + c$ are as in the earlier items of this course. The cross product $x \times y$, the cross product of curves, the matrix $[u \; v \; w]$ with columns $u$, $v$, $w$, positively oriented orthonormal bases, orthogonal matrices and matrix products are as in the earlier items. Matrix-valued functions, their column functions, continuous differentiability and derivatives are as in the item on matrix-valued functions, and $k$ times continuous differentiability of real functions is as in the item on the rules for higher derivatives. Below, $I$ is an interval.

**Principal normal and binormal.** Let $\gamma : I \to \mathbb{R}^3$ be a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$. Then $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t) > 0$ for all $t \in I$. Define curves $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma : I \to \mathbb{R}^3$ by
$$
\begin{aligned}
\mathbf{n}_\gamma(t) &= \frac{\mathbf{t}_\gamma'(t)}{\lVert \mathbf{t}_\gamma'(t) \rVert}, \\
\mathbf{b}_\gamma(t) &= \mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t).
\end{aligned}
$$
$\mathbf{n}_\gamma$ is called the **principal normal vector** of $\gamma$ and $\mathbf{b}_\gamma$ the **binormal vector** of $\gamma$. The right-hand side of the first formula means $\lVert \mathbf{t}_\gamma'(t) \rVert^{-1}\mathbf{t}_\gamma'(t)$.

**Frenet frame.** For such $\gamma$ and $t \in I$, the $3 \times 3$ matrix
$$
F_\gamma(t) = [\mathbf{t}_\gamma(t) \; \mathbf{n}_\gamma(t) \; \mathbf{b}_\gamma(t)]
$$
with columns $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$ in this order is called the **Frenet frame** of $\gamma$ at $t$, and the matrix-valued function $F_\gamma : I \to M_{3 \times 3}$ with value $F_\gamma(t)$ at $t$ is also called the Frenet frame of $\gamma$. The first, second and third column functions of $F_\gamma$ are $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$. The subscripts of $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$, $F_\gamma$ are never dropped. These three symbols are not used for curves whose curvature vanishes somewhere.

The following hold, where $\gamma : I \to \mathbb{R}^3$ is a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$.

1. (Positively oriented orthonormal basis) For every $t \in I$, $\mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t), \mathbf{b}_\gamma(t)$ is a positively oriented orthonormal basis of $\mathbb{R}^3$; that is, $F_\gamma(t)$ is an orthogonal matrix and $\det F_\gamma(t) = 1$. Moreover, for every $t \in I$ (the six formulas below are equalities of values at $t$)
   $$
   \begin{gathered}
   \mathbf{t}_\gamma \times \mathbf{n}_\gamma = \mathbf{b}_\gamma, \quad
   \mathbf{n}_\gamma \times \mathbf{t}_\gamma = -\mathbf{b}_\gamma, \\
   \mathbf{n}_\gamma \times \mathbf{b}_\gamma = \mathbf{t}_\gamma, \quad
   \mathbf{b}_\gamma \times \mathbf{n}_\gamma = -\mathbf{t}_\gamma, \\
   \mathbf{b}_\gamma \times \mathbf{t}_\gamma = \mathbf{n}_\gamma, \quad
   \mathbf{t}_\gamma \times \mathbf{b}_\gamma = -\mathbf{n}_\gamma,
   \end{gathered}
   $$
   and for every $x \in \mathbb{R}^3$
   $$
   \begin{aligned}
   x ={}& \langle x, \mathbf{t}_\gamma(t) \rangle\,\mathbf{t}_\gamma(t) \\
   &+ \langle x, \mathbf{n}_\gamma(t) \rangle\,\mathbf{n}_\gamma(t) \\
   &+ \langle x, \mathbf{b}_\gamma(t) \rangle\,\mathbf{b}_\gamma(t).
   \end{aligned}
   $$
2. (Derivative of the unit tangent)
   - (i) For every $t \in I$, $\mathbf{t}_\gamma'(t) = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$. Hence $\langle \mathbf{t}_\gamma'(t), \mathbf{n}_\gamma(t) \rangle = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$ and $\langle \mathbf{t}_\gamma'(t), \mathbf{t}_\gamma(t) \rangle = \langle \mathbf{t}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle = 0$. Moreover, the real function $\lVert \gamma' \rVert$ is differentiable and
     $$
     \begin{aligned}
     &\gamma''(t) = \lVert \gamma' \rVert'(t)\,\mathbf{t}_\gamma(t) \\
     &\quad + \lVert \gamma'(t) \rVert^2 \kappa_\gamma(t)\,\mathbf{n}_\gamma(t).
     \end{aligned}
     $$
   - (ii) If $\gamma$ is a unit-speed curve, then for every $t \in I$ we have $\mathbf{t}_\gamma(t) = \gamma'(t)$, $\mathbf{t}_\gamma'(t) = \gamma''(t) = \kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$ and $\mathbf{n}_\gamma(t) = \lVert \gamma''(t) \rVert^{-1}\gamma''(t)$.
3. (Order of differentiability) If $k$ is an integer with $k \ge 3$ and $\gamma$ is $k$ times continuously differentiable, then $\mathbf{t}_\gamma$ is a $k - 1$ times continuously differentiable curve, and $\mathbf{n}_\gamma$ and $\mathbf{b}_\gamma$ are $k - 2$ times continuously differentiable curves. In particular (for $k = 3$), $\mathbf{t}_\gamma$ is $2$ times and $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$ are $1$ time continuously differentiable. The Frenet frame $F_\gamma$ is a continuously differentiable matrix-valued function, and for every $t \in I$
   $$
   F_\gamma'(t) = [\mathbf{t}_\gamma'(t) \; \mathbf{n}_\gamma'(t) \; \mathbf{b}_\gamma'(t)].
   $$
4. (Subintervals) If $J$ is an interval with $J \subseteq I$, then $\gamma|_J$ is a $3$ times continuously differentiable regular curve with $0 < \kappa_{\gamma|_J}(t)$ for all $t \in J$, and $\mathbf{n}_{\gamma|_J} = \mathbf{n}_\gamma|_J$, $\mathbf{b}_{\gamma|_J} = \mathbf{b}_\gamma|_J$, $F_{\gamma|_J} = F_\gamma|_J$.
5. (Reparametrization) Let $K$ be an interval and $h : K \to I$ a $3$ times continuously differentiable invertible reparametrization. Put $\varepsilon = 1$ if $h$ preserves orientation and $\varepsilon = -1$ if it reverses orientation. Then $\gamma \circ h$ is a $3$ times continuously differentiable regular curve, $\kappa_{\gamma \circ h}(s) = \kappa_\gamma(h(s)) > 0$ for every $s \in K$, and
   $$
   \begin{aligned}
   \mathbf{t}_{\gamma \circ h}(s) &= \varepsilon\,\mathbf{t}_\gamma(h(s)), \\
   \mathbf{n}_{\gamma \circ h}(s) &= \mathbf{n}_\gamma(h(s)), \\
   \mathbf{b}_{\gamma \circ h}(s) &= \varepsilon\,\mathbf{b}_\gamma(h(s)).
   \end{aligned}
   $$
   In particular, if $h$ preserves orientation, then $F_{\gamma \circ h} = F_\gamma \circ h$.
6. (Rigid motions) Let $Q$ be a $3 \times 3$ orthogonal matrix, $c \in \mathbb{R}^3$, and consider the rigid motion $f : \mathbb{R}^3 \to \mathbb{R}^3$ with $f(x) = Qx + c$. Then $f \circ \gamma = Q\gamma + c$ is a $3$ times continuously differentiable regular curve, $\kappa_{f \circ \gamma}(t) = \kappa_\gamma(t) > 0$ for every $t \in I$, and
   $$
   \begin{aligned}
   \mathbf{t}_{f \circ \gamma}(t) &= Q\,\mathbf{t}_\gamma(t), \\
   \mathbf{n}_{f \circ \gamma}(t) &= Q\,\mathbf{n}_\gamma(t), \\
   \mathbf{b}_{f \circ \gamma}(t) &= (\det Q)\,Q\,\mathbf{b}_\gamma(t).
   \end{aligned}
   $$
   In particular, if $f$ is a proper rigid motion, that is, $\det Q = 1$, then $F_{f \circ \gamma}(t) = Q\,F_\gamma(t)$ for every $t \in I$.
:::

## 직관

곡선을 따라 움직이는 점에 서 있다고 생각해 봅시다. 앞을 가리키는 것이 단위 접벡터 $\mathbf{t}_\gamma$이고, 그 방향이 바뀌어 가는 쪽, 곧 곡선이 휘어 들어가는 안쪽을 가리키는 것이 주법벡터 $\mathbf{n}_\gamma$입니다. 이 둘에 수직인 셋째 방향을 외적으로 정한 것이 종법벡터 $\mathbf{b}_\gamma$입니다. 비유에서 "앞"은 $\mathbf{t}_\gamma$의 정의 $\gamma'/\lVert \gamma' \rVert$에, "휘어 들어가는 쪽"은 $\mathbf{t}_\gamma'$의 방향에 해당합니다. 곡선이 그 점에서 휘지 않으면(곡률이 $0$이면) 휘어 들어가는 쪽이 없어서 $\mathbf{n}_\gamma$를 정할 수 없습니다. 그래서 곡률이 늘 양수인 곡선에서만 프레네 틀을 둡니다.

세 벡터는 점마다 양의 방향 정규직교 기저입니다((1)). $\mathbf{t}_\gamma$가 단위벡터라서 그 도함수가 $\mathbf{t}_\gamma$에 수직이므로 $\mathbf{n}_\gamma \perp \mathbf{t}_\gamma$이고, 외적이 두 정규직교 벡터를 양의 방향 기저로 채우기 때문입니다. 곡선을 거꾸로 지나면 앞이 뒤가 되어 $\mathbf{t}_\gamma$의 부호가 바뀌지만, 휘어 들어가는 쪽은 그대로이므로 $\mathbf{n}_\gamma$는 바뀌지 않고, 그래서 $\mathbf{b}_\gamma = \mathbf{t}_\gamma \times \mathbf{n}_\gamma$의 부호가 바뀝니다((5)). 거울에 비추면($\det Q = -1$) $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$는 거울상으로 옮겨지지만, 거울상의 외적은 외적의 거울상과 부호가 반대이므로 $\mathbf{b}_\gamma$에는 $-Q$가 곱해집니다((6)).

:::figure{name="frenet-frame" alt="나선 위의 한 점에서 나가는 세 화살. 파랑 t는 곡선을 따라 앞으로, 주황 n은 나선의 축 쪽으로 수평하게, 초록 b는 둘에 수직으로 향한다."}
아래 첫 예시의 나선 $\mathfrak{h}(t) = (2\cos t,\ 2\sin t,\ t)$에서 $t$를 바꾸면 틀 $\mathbf{t}$, $\mathbf{n}$, $\mathbf{b}$가 함께 돕니다. $\varepsilon = -1$로 바꾸면 같은 점을 거꾸로 지나는 곡선의 틀이 되어, (5)대로 $\mathbf{t}$와 $\mathbf{b}$만 뒤집힙니다. 화살은 길이를 $1.6$배로 늘여 그렸습니다.
:::

## 증명

:::idea
(1)은 $\mathbf{t}_\gamma$가 단위벡터라서 $\mathbf{t}_\gamma' \perp \mathbf{t}_\gamma$라는 것과, 정규직교 열 $u, v$에 $u \times v$를 붙이면 양의 방향 정규직교 기저가 된다는 것에서 나온다. (3)은 정규화와 외적이 미분 차수를 지킨다는 규칙을 쓴다. (5)와 (6)은 단위 접벡터와 그 도함수가 다시 매기기와 강체 운동에서 어떻게 바뀌는지를 앞 단원의 항목에서 읽고, 외적이 직교행렬과 어떻게 바뀌는지를 더한다.
:::

:::hint
(5)에서 $\mathbf{t}_{\gamma \circ h}'(s) = |h'(s)|\,\mathbf{t}_\gamma'(h(s))$입니다. 양수 $|h'(s)|$는 정규화하면 사라집니다.
:::

:::hint
(6)의 종법벡터에는 [[cross-product|외적]]의 (6)의 $Qx \times Qy = (\det Q)\,Q(x \times y)$를 씁니다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호, "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호, "곡률 (n)"은 [[curvature-of-a-curve|곡선의 곡률]]의 번호, "외적 (n)"은 [[cross-product|외적]]의 번호, "방향 (n)"은 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다. 이 증명에서 $v(t) = \lVert \gamma'(t) \rVert$로 쓴다(이 증명 안에서만 쓰는 글자이다). 정칙 (1)의 (i)에 의해 모든 $t$에서 $0 < v(t)$이고, 머리말에서 본 것처럼 $0 < \lVert \mathbf{t}_\gamma'(t) \rVert = v(t)\kappa_\gamma(t)$이다.

**(1).** $t \in I$를 잡는다. 정칙 (1)의 (i)에 의해 $\mathbf{t}_\gamma(t)$는 단위벡터이고, $\mathbf{t}_\gamma'(t) \ne 0_{\mathbb{R}^3}$이므로 노름 (4)에 의해 그 정규화 $\mathbf{n}_\gamma(t)$도 단위벡터이다. 정칙 (2)의 (ii)($2 \le 3$)에 의해 $\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = 0$이므로, 내적의 선형성([[inner-product-space|내적]]의 조건)에 의해 $\langle \mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t) \rangle = \lVert \mathbf{t}_\gamma'(t) \rVert^{-1} \cdot 0 = 0$이다. 따라서 길이 $2$인 열 $\mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t)$는 [[orthonormal-list|정규직교 열]]이고, 방향 (3)에 의해 $\mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t), \mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t)$, 곧 $\mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t), \mathbf{b}_\gamma(t)$는 양의 방향 정규직교 기저이다. 방향 (1)에 의해 $F_\gamma(t) = [\mathbf{t}_\gamma(t) \; \mathbf{n}_\gamma(t) \; \mathbf{b}_\gamma(t)]$는 직교행렬이고, 양의 방향의 정의에 의해 $\det F_\gamma(t) = 1$이다. 여섯 외적은 방향 (4)를 $u, v, w = \mathbf{t}_\gamma(t), \mathbf{n}_\gamma(t), \mathbf{b}_\gamma(t)$에 쓴 것이고, 마지막 식은 [[orthonormal-basis|정규직교 기저]]의 (2)를 이 기저와 $x$에 쓴 것이다.

**(2).** (i) $\mathbf{n}_\gamma$의 정의의 양변에 $\lVert \mathbf{t}_\gamma'(t) \rVert = v(t)\kappa_\gamma(t)$를 곱하면 $\mathbf{t}_\gamma'(t) = v(t)\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이다. 이 식과 (1)의 정규직교성 $\langle \mathbf{n}_\gamma, \mathbf{n}_\gamma \rangle = 1$, $\langle \mathbf{n}_\gamma, \mathbf{t}_\gamma \rangle = \langle \mathbf{n}_\gamma, \mathbf{b}_\gamma \rangle = 0$에서 세 내적이 나온다. [[curvature-formula|곡률의 공식]]의 (2)에 의해 $\lVert \gamma' \rVert$는 미분가능하고 $\gamma''(t) = \lVert \gamma' \rVert'(t)\,\mathbf{t}_\gamma(t) + v(t)\,\mathbf{t}_\gamma'(t)$이며, 둘째 항에 방금 얻은 식을 넣으면 $v(t)^2\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이다.

(ii) $\gamma$가 단위 속력 곡선이면 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (3)의 (i)에 의해 $\mathbf{t}_\gamma = \gamma'$이다. 곡률 (2)에 의해 $\mathbf{t}_\gamma'(t) = \gamma''(t)$이고, (i)과 $v(t) = 1$에 의해 이것은 $\kappa_\gamma(t)\,\mathbf{n}_\gamma(t)$이다. 따라서 $\lVert \gamma''(t) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert$이고 $\mathbf{n}_\gamma$의 정의에서 $\mathbf{n}_\gamma(t) = \lVert \gamma''(t) \rVert^{-1}\gamma''(t)$이다.

**(3).** 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $k - 1$번 연속미분가능하고, $k - 1 = (k - 2) + 1$이므로 곡선 (1)의 (ii)에 의해 $\mathbf{t}_\gamma'$은 $k - 2$번 연속미분가능한 곡선이다. 모든 $t$에서 $\mathbf{t}_\gamma'(t) \ne 0_{\mathbb{R}^3}$이므로 곡선 (2)의 (iii)에 의해 실함수 $\lVert \mathbf{t}_\gamma' \rVert$는 $k - 2$번 연속미분가능하고 값이 늘 양수이며, 규칙 (4)에 의해 그 역수 $w$, 곧 $t$에서의 값이 $\lVert \mathbf{t}_\gamma'(t) \rVert^{-1}$인 실함수도 $k - 2$번 연속미분가능하다. 곡선 (2)의 (i)에 의해 $\mathbf{n}_\gamma = w\,\mathbf{t}_\gamma'$은 $k - 2$번 연속미분가능하다.

$\mathbf{b}_\gamma = \mathbf{t}_\gamma \times \mathbf{n}_\gamma$를 보자. 곡선 (1)의 (iii)에 의해 $\mathbf{t}_\gamma$는 $k - 2$번 연속미분가능하다. 곡선의 $k - 2$번 연속미분가능의 정의에 의해 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$의 모든 성분 함수는 $k - 2$번 연속미분가능한 실함수이고, 실함수의 $k - 2$번 연속미분가능의 정의(규칙의 머리말)에 의해 이것은 "$k - 2$번 미분가능하고 $k - 2$계 도함수가 연속함수"라는 것이다. 외적 (7)의 (v)를 $k - 2$로 쓰면 $\mathbf{b}_\gamma$의 모든 성분 함수도 $k - 2$번 미분가능하고 $k - 2$계 도함수가 연속함수이다. 같은 두 정의를 거꾸로 읽으면 $\mathbf{b}_\gamma$는 $k - 2$번 연속미분가능한 곡선이다.

$k \ge 3$이므로 곡선 (1)의 (iii)에 의해 $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$는 $1$번 연속미분가능하고, 곡선 (1)의 (i)에 의해 연속미분가능하다. [[matrix-valued-functions|행렬값 함수]]의 정의에서 $F_\gamma$의 $(j, m)$ 성분 함수는 $F_\gamma$의 $m$번째 열 함수의 $j$번째 성분 함수이므로 모두 연속미분가능하고, $F_\gamma$는 연속미분가능한 행렬값 함수이다. 같은 항목의 (4)의 (i)에 의해 $F_\gamma'(t)$의 $m$번째 열은 $m$번째 열 함수의 미분계수이므로 $F_\gamma'(t) = [\mathbf{t}_\gamma'(t) \; \mathbf{n}_\gamma'(t) \; \mathbf{b}_\gamma'(t)]$이다([[matrix|행렬]]의 (3)).

**(4).** 정칙 (1)의 (ii)에 의해 $\gamma|_J$는 $3$번 연속미분가능한 정칙 곡선이고 $\mathbf{t}_{\gamma|_J} = \mathbf{t}_\gamma|_J$이며, 곡률 (1)의 (ii)에 의해 $\kappa_{\gamma|_J} = \kappa_\gamma|_J$이므로 값이 늘 양수이다. (3)에 의해 $\mathbf{t}_\gamma$는 $2$번 연속미분가능하므로 곡선 (1)의 (iv)에 의해 $(\mathbf{t}_\gamma|_J)' = \mathbf{t}_\gamma'|_J$이다. 따라서 $t \in J$에서 $\mathbf{n}_{\gamma|_J}(t)$와 $\mathbf{n}_\gamma(t)$는 같은 벡터의 정규화이고, $\mathbf{b}$와 $F$는 그 둘과 $\mathbf{t}$로 정해지므로 같다.

**(5).** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)에 의해 $\gamma \circ h$는 $3$번 연속미분가능한 정칙 곡선이고 $\lVert (\gamma \circ h)'(s) \rVert = |h'(s)|\,v(h(s))$이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서의 곡률]]의 (1)에 의해 $\kappa_{\gamma \circ h}(s) = \kappa_\gamma(h(s)) > 0$이다. 같은 다시 매기기 항목의 (2)의 (ii)에 의해 $\mathbf{t}_{\gamma \circ h}(s) = \varepsilon\,\mathbf{t}_\gamma(h(s))$이고, (4)에 의해 $\mathbf{t}_{\gamma \circ h}'(s) = |h'(s)|\,\mathbf{t}_\gamma'(h(s))$이다. 같은 항목의 정의 (iii)에 의해 $h'(s) \ne 0$이므로 $0 < |h'(s)|$이고, 노름 (3)에 의해 $\lVert \mathbf{t}_{\gamma \circ h}'(s) \rVert = |h'(s)|\,\lVert \mathbf{t}_\gamma'(h(s)) \rVert$이다. 따라서
$$
\begin{aligned}
\mathbf{n}_{\gamma \circ h}(s) &= \frac{|h'(s)|\,\mathbf{t}_\gamma'(h(s))}{|h'(s)|\,\lVert \mathbf{t}_\gamma'(h(s)) \rVert} \\
&= \mathbf{n}_\gamma(h(s))
\end{aligned}
$$
이다. 외적 (1)의 (i)에 의해 $\mathbf{b}_{\gamma \circ h}(s) = (\varepsilon\,\mathbf{t}_\gamma(h(s))) \times \mathbf{n}_\gamma(h(s)) = \varepsilon\,\mathbf{b}_\gamma(h(s))$이다. $h$가 방향을 지키면 $\varepsilon = 1$이므로 세 열이 모두 같고 [[matrix|행렬]]의 (3)에 의해 $F_{\gamma \circ h}(s) = F_\gamma(h(s))$이다.

**(6).** [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (i), (ii), (iii)에 의해 $f \circ \gamma$는 $3$번 연속미분가능한 정칙 곡선이고 $\mathbf{t}_{f \circ \gamma}(t) = Q\,\mathbf{t}_\gamma(t)$, $\mathbf{t}_{f \circ \gamma}'(t) = Q\,\mathbf{t}_\gamma'(t)$이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서의 곡률]]의 (2)에 의해 $\kappa_{f \circ \gamma}(t) = \kappa_\gamma(t) > 0$이다. 강체 운동의 (3)에 의해 $\lVert Q\,\mathbf{t}_\gamma'(t) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert$이므로, [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)($Q(\alpha x) = \alpha(Qx)$)에 의해
$$
\begin{aligned}
\mathbf{n}_{f \circ \gamma}(t) &= \lVert \mathbf{t}_\gamma'(t) \rVert^{-1}\,Q\,\mathbf{t}_\gamma'(t) \\
&= Q\,\mathbf{n}_\gamma(t)
\end{aligned}
$$
이다. 외적 (6)에 의해 $\mathbf{b}_{f \circ \gamma}(t) = Q\,\mathbf{t}_\gamma(t) \times Q\,\mathbf{n}_\gamma(t) = (\det Q)\,Q(\mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t)) = (\det Q)\,Q\,\mathbf{b}_\gamma(t)$이다. $\det Q = 1$이면 세 열은 $Q\,\mathbf{t}_\gamma(t)$, $Q\,\mathbf{n}_\gamma(t)$, $Q\,\mathbf{b}_\gamma(t)$이고, [[matrix-product|행렬의 곱]]의 정의에 의해 $Q\,F_\gamma(t)$의 $m$번째 열은 $Q$와 $F_\gamma(t)$의 $m$번째 열의 곱이므로 [[matrix|행렬]]의 (3)에 의해 $F_{f \circ \gamma}(t) = Q\,F_\gamma(t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[나선을 따라 도는 틀]
$\mathfrak{h}(t) = (2\cos t,\ 2\sin t,\ t)$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 나선 $\mathfrak{h}_{2,1}$이고, 그 항목의 (2)의 (i)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이며 속력은 늘 $\sqrt{5}$, $\mathbf{t}_{\mathfrak{h}}(t) = 5^{-1/2}(-2\sin t,\ 2\cos t,\ 1)$입니다. 이것을 미분하면 $\mathbf{t}_{\mathfrak{h}}'(t) = 5^{-1/2}(-2\cos t,\ -2\sin t,\ 0)$이고 $\lVert \mathbf{t}_{\mathfrak{h}}'(t) \rVert = 2/\sqrt{5} > 0$이므로, 곡률 $\kappa_{\mathfrak{h}} = (2/\sqrt{5})/\sqrt{5} = 2/5$는 늘 양수입니다. 정규화하면
$$
\begin{aligned}
\mathbf{n}_{\mathfrak{h}}(t) &= (-\cos t,\ -\sin t,\ 0), \\
\mathbf{b}_{\mathfrak{h}}(t) &= 5^{-1/2}(\sin t,\ -\cos t,\ 2)
\end{aligned}
$$
입니다. 둘째 식은 [[cross-product|외적]]의 정의로 $(-2\sin t, 2\cos t, 1) \times (-\cos t, -\sin t, 0) = (\sin t,\ -\cos t,\ 2\sin^2 t + 2\cos^2 t)$를 계산하고 [[cosine-and-sine|코사인과 사인]]의 (4)의 $\cos^2 t + \sin^2 t = 1$을 쓴 것입니다. 주법벡터는 늘 나선의 축($z$축) 쪽을 수평으로 가리키고, 종법벡터의 $z$ 성분은 늘 $2/\sqrt{5}$입니다.
:::

:::example[거꾸로 지난 나선]
위의 $\mathfrak{h}$를 $h(s) = -s$로 다시 매긴 곡선 $\eta(s) = \mathfrak{h}(-s) = (2\cos s,\ -2\sin s,\ -s)$를 생각합시다. [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (6)에 의해 $h$는 방향을 뒤집는 가역 다시 매기기이므로 (5)에서 $\varepsilon = -1$이고, $\mathbf{n}_\eta(s) = \mathbf{n}_{\mathfrak{h}}(-s) = (-\cos s,\ \sin s,\ 0)$, $\mathbf{b}_\eta(s) = -\mathbf{b}_{\mathfrak{h}}(-s) = 5^{-1/2}(\sin s,\ \cos s,\ -2)$입니다. $\eta'(s) = (-2\sin s,\ -2\cos s,\ -1)$에서 직접 $\mathbf{t}_\eta$, $\mathbf{t}_\eta'$을 계산해도 같은 값이 나옵니다. 종법벡터의 $z$ 성분이 $2/\sqrt{5}$에서 $-2/\sqrt{5}$로 바뀌었습니다.
:::

:::counterexample[곡률이 한 점에서 0 인 공간 곡선]
$\gamma(t) = (t,\ t^3,\ 0)$ ($t \in \mathbb{R}$)은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\gamma'(t) = (1, 3t^2, 0)$, $\gamma''(t) = (0, 6t, 0)$입니다. $\gamma''(0) = 0_{\mathbb{R}^3} = 0 \cdot \gamma'(0)$이므로 [[curvature-of-a-curve|곡선의 곡률]]의 (4)에 의해 $\kappa_\gamma(0) = 0$이고, $\mathbb{R}$ 위의 $\gamma$에는 주법벡터와 프레네 틀이 정의되지 않습니다. 구간 $(0, \infty)$와 $(-\infty, 0)$으로 제한하면 곡률이 양수이고(같은 (4)), $\mathbf{n}$은 $t > 0$에서 $(-3t^2, 1, 0)/\sqrt{1 + 9t^4}$, $t < 0$에서 $(3t^2, -1, 0)/\sqrt{1 + 9t^4}$입니다. 그래서 $t$가 오른쪽에서 $0$에 가까워지면 $\mathbf{n}$은 $(0, 1, 0)$에, 왼쪽에서 가까워지면 $(0, -1, 0)$에 가까워지고, 두 조각의 주법벡터를 $t = 0$까지 이어 붙여 연속인 곡선을 만들 수 없습니다.
:::

## 확인 질문

:::check[단위 속력 곡선에서 주법벡터는 가속도와 어떤 관계인가?]
(2)의 (ii)에 의해 $\mathbf{n}_\gamma = \gamma''/\lVert \gamma'' \rVert$, 곧 가속도를 정규화한 것입니다. 곡률이 늘 양수라는 가정에서 [[curvature-of-a-curve|곡선의 곡률]]의 (2)에 의해 $\lVert \gamma'' \rVert = \kappa_\gamma > 0$이므로 정규화할 수 있습니다.
:::

:::check[$\det Q = -1$인 강체 운동으로 옮기면 프레네 틀은 $Q F_\gamma$인가?]
아닙니다. (6)에 의해 $\mathbf{t}$와 $\mathbf{n}$에는 $Q$가 곱해지지만 $\mathbf{b}_{f \circ \gamma} = -Q\,\mathbf{b}_\gamma$이므로, 셋째 열이 $Q F_\gamma$의 셋째 열 $Q\,\mathbf{b}_\gamma$와 부호가 반대입니다. 실제로 $\det(Q F_\gamma(t)) = \det Q \cdot \det F_\gamma(t) = -1$이어서 $Q F_\gamma(t)$는 (1)이 말하는 프레네 틀이 될 수 없습니다.
:::

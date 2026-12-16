---
title: 프레네–세레 공식
title_en: Frenet–Serret Formulas
aliases: [프레네 공식, 프레네-세레 공식, Frenet formulas, Frenet–Serret formulas]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "곡률이 늘 양수인 ℝ³ 의 3번 연속미분가능한 정칙 곡선에서, 속력을 v 라 하면 𝐭′ = vκ𝐧, 𝐧′ = −vκ𝐭 + vτ𝐛, 𝐛′ = −vτ𝐧 이다. 행렬로 쓰면 프레네 틀 F_γ 는 F_γ′ = F_γK_γ 를 만족하고, K_γ 는 곡률과 열률과 속력으로 정해지며 값의 전치가 늘 그 값의 −1 배인 연속인 행렬값 함수이다."
requires: [interval, real-valued-function, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-product, transpose, curves-and-mean-value-inequality, matrix-valued-functions, k-times-continuously-differentiable-curve, regular-curve, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, curvature-under-reparametrization-and-rigid-motion, cross-product, frenet-frame, torsion-of-a-curve, examples-of-regular-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, C Frenet formulas, pp.48–49, torsion-new.tex:84–150; Exercise 5.2, p.49, torsion-new.tex:154–157; B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; Semisolutions 5.1, p.190, sol-new.tex:683–713"
    checked: original
    note: "출처 5C(pp.48–49)는 단위 속력 곡선에서 t′ = κ·n 을 다시 적고, n′ = −κ·t + τ·b 를 정규직교성과 세 내적 ⟨n′, t⟩ = −κ, ⟨n′, n⟩ = 0, ⟨n′, b⟩ = τ 로 보이며, b′ = −τ·n 은 b 와의 세 내적으로 보인다. 세 식을 Frenet formulas 라 부르고, 열벡터 (t, n, b) 에 행이 차례로 (0, κ, 0), (−κ, 0, τ), (0, −τ, 0) 인 행렬을 왼쪽에서 곱하는 한 식으로 적는다. 이 항목의 (2)는 세 벡터를 열로 둔 F_γ 에 K_γ 를 오른쪽에서 곱하는 꼴이고, 출처의 행렬은 이 항목의 K_γ 를 속력 1 에서 전치한 것이다. 단위 속력에서 세 식을 적은 (3)이 출처의 세 식이다. 이 항목은 단위 속력을 가정하지 않고 각 식에 속력 v 를 곱한 꼴로 진술한다. 𝐛′ 의 식은 출처 Exercise 5.2(p.49)가 b = t × n 을 미분해 이끌어 보라고 하는 길로 증명한다. 출처는 b′ = −τ·n 이 osculating plane 이 도는 빠르기를 열률이 잰다는 것을 보여 준다고 적는다(p.49). 예시 '나선의 프레네–세레 공식'의 나선은 출처 Exercise 5.1(p.48)의 나선과 같은 꼴이고, 그 해답 쪽(p.190)이 적는 κ ≡ a/(a²+b²), τ ≡ b/(a²+b²) 에 a = 2, b = 1 을 넣으면 그 예시의 곡률 2/5 와 열률 1/5 이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 하나와 loc 범위 셋을 고치고, 읽는 순서를 어기던 4단원 항목 의존을 뺌"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $3$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 주법벡터 $\mathbf{n}_\gamma$, 종법벡터 $\mathbf{b}_\gamma$, 프레네 틀 $F_\gamma$는 [[frenet-frame|프레네 틀]]의 것이고, 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]]의 것이다. 행렬과 그 스칼라배는 [[matrix|행렬]], 행렬의 곱은 [[matrix-product|행렬의 곱]], 전치행렬 $A^T$는 [[transpose|전치행렬]]의 것이다. 행렬값 함수와 그 연속, 미분가능, 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이다.

$I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자. $t \in I$에서의 값이
$$
\begin{aligned}
&K_\gamma(t) = \lVert \gamma'(t) \rVert \\
&\quad \cdot \begin{pmatrix} 0 & -\kappa_\gamma(t) & 0 \\ \kappa_\gamma(t) & 0 & -\tau_\gamma(t) \\ 0 & \tau_\gamma(t) & 0 \end{pmatrix}
\end{aligned}
$$
인 행렬값 함수 $K_\gamma : I \to M_{3 \times 3}$을 생각한다(오른쪽은 실수 $\lVert \gamma'(t) \rVert$와 행렬의 스칼라배이다). 기호 $K_\gamma$의 아래첨자는 빼지 않는다. 그러면 다음이 성립한다.

1. (프레네–세레 공식) 모든 $t \in I$에서, $v = \lVert \gamma'(t) \rVert$, $\kappa = \kappa_\gamma(t)$, $\tau = \tau_\gamma(t)$로 줄여 쓰면
   $$
   \begin{aligned}
   \mathbf{t}_\gamma'(t) &= v\kappa\,\mathbf{n}_\gamma(t), \\
   \mathbf{n}_\gamma'(t) &= -v\kappa\,\mathbf{t}_\gamma(t) + v\tau\,\mathbf{b}_\gamma(t), \\
   \mathbf{b}_\gamma'(t) &= -v\tau\,\mathbf{n}_\gamma(t)
   \end{aligned}
   $$
   이다. 글자 $v$, $\kappa$, $\tau$는 이 번호 안에서만 이렇게 쓴다.
2. (행렬 꼴) $K_\gamma$는 연속인 행렬값 함수이고, 모든 $t \in I$에서 $K_\gamma(t)^T = -K_\gamma(t)$이다. 프레네 틀 $F_\gamma$는 모든 $t \in I$에서
   $$
   F_\gamma'(t) = F_\gamma(t)\,K_\gamma(t)
   $$
   를 만족한다.
3. (단위 속력 곡선) $\gamma$가 단위 속력 곡선이면 모든 $t \in I$에서 $\mathbf{t}_\gamma' = \kappa_\gamma\mathbf{n}_\gamma$, $\mathbf{n}_\gamma' = -\kappa_\gamma\mathbf{t}_\gamma + \tau_\gamma\mathbf{b}_\gamma$, $\mathbf{b}_\gamma' = -\tau_\gamma\mathbf{n}_\gamma$이다(세 식은 $t$에서의 값의 등식이다).
:::

:::english
Notation is as in the earlier items: the standard inner product and norm on $\mathbb{R}^3$, curves and derivatives, $3$ times continuously differentiable regular curves, the unit tangent $\mathbf{t}_\gamma$, unit-speed curves, the curvature $\kappa_\gamma$, the principal normal $\mathbf{n}_\gamma$, the binormal $\mathbf{b}_\gamma$, the Frenet frame $F_\gamma$, the torsion $\tau_\gamma$, matrices, scalar multiples and products of matrices, the transpose $A^T$, and matrix-valued functions.

Let $I$ be an interval and $\gamma : I \to \mathbb{R}^3$ a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$. Consider the matrix-valued function $K_\gamma : I \to M_{3 \times 3}$ whose value at $t \in I$ is
$$
\begin{aligned}
&K_\gamma(t) = \lVert \gamma'(t) \rVert \\
&\quad \cdot \begin{pmatrix} 0 & -\kappa_\gamma(t) & 0 \\ \kappa_\gamma(t) & 0 & -\tau_\gamma(t) \\ 0 & \tau_\gamma(t) & 0 \end{pmatrix}.
\end{aligned}
$$
The subscript of $K_\gamma$ is never dropped. Then the following hold.

1. (Frenet–Serret formulas) For every $t \in I$, writing $v = \lVert \gamma'(t) \rVert$, $\kappa = \kappa_\gamma(t)$, $\tau = \tau_\gamma(t)$,
   $$
   \begin{aligned}
   \mathbf{t}_\gamma'(t) &= v\kappa\,\mathbf{n}_\gamma(t), \\
   \mathbf{n}_\gamma'(t) &= -v\kappa\,\mathbf{t}_\gamma(t) + v\tau\,\mathbf{b}_\gamma(t), \\
   \mathbf{b}_\gamma'(t) &= -v\tau\,\mathbf{n}_\gamma(t).
   \end{aligned}
   $$
2. (Matrix form) $K_\gamma$ is a continuous matrix-valued function and $K_\gamma(t)^T = -K_\gamma(t)$ for every $t \in I$. The Frenet frame satisfies $F_\gamma'(t) = F_\gamma(t)\,K_\gamma(t)$ for every $t \in I$.
3. (Unit-speed curves) If $\gamma$ is a unit-speed curve, then $\mathbf{t}_\gamma' = \kappa_\gamma\mathbf{n}_\gamma$, $\mathbf{n}_\gamma' = -\kappa_\gamma\mathbf{t}_\gamma + \tau_\gamma\mathbf{b}_\gamma$, $\mathbf{b}_\gamma' = -\tau_\gamma\mathbf{n}_\gamma$ at every $t \in I$.
:::

## 직관

프레네 틀은 곡선을 따라 움직이는 정규직교 기저이므로, 그 세 벡터의 도함수를 다시 그 기저로 나타낼 수 있습니다. 나타낸 계수를 늘어놓은 행렬이 $K_\gamma$입니다. 기저가 늘 정규직교라는 조건이 이 행렬을 전치하면 $-1$배가 되는 행렬로 만듭니다(4단원에서 이런 행렬을 반대칭행렬이라 부릅니다). $\langle \mathbf{t}_\gamma, \mathbf{n}_\gamma \rangle = 0$을 미분하면 "$\mathbf{n}_\gamma'$의 $\mathbf{t}_\gamma$ 성분"이 "$\mathbf{t}_\gamma'$의 $\mathbf{n}_\gamma$ 성분"의 부호를 바꾼 것이 되고, 단위벡터의 도함수는 자기 자신에 수직이어서 대각성분이 $0$이 됩니다.

이런 행렬은 대각선 위쪽의 세 성분 $(1, 2)$, $(1, 3)$, $(2, 3)$으로 정해집니다. $K_\gamma$에서는 $(1, 2)$ 성분을 곡률이, $(2, 3)$ 성분을 열률이 정합니다(속력을 곱하고 부호를 바꾼 것). 나머지 $(1, 3)$ 성분이 $0$인 것은 $\mathbf{t}_\gamma'$이 $\mathbf{n}_\gamma$ 방향만 갖도록 $\mathbf{n}_\gamma$를 정했기 때문입니다. 그래서 곡률과 열률이라는 두 함수만으로 틀이 어떻게 도는지가 모두 정해집니다. 이것은 미분방정식의 유일성과 함께, 곡률과 열률이 같은 두 단위 속력 곡선은 고유 강체 운동으로 서로 옮겨진다는 다음 단원의 정리로 이어집니다.

## 증명

:::idea
각 도함수를 정규직교 기저 $\mathbf{t}_\gamma, \mathbf{n}_\gamma, \mathbf{b}_\gamma$로 전개하고, 계수를 정규직교성을 미분해 구한다. $\mathbf{b}_\gamma'$은 $\mathbf{b}_\gamma = \mathbf{t}_\gamma \times \mathbf{n}_\gamma$를 외적의 곱의 법칙으로 미분한다. 행렬 꼴은 $F_\gamma K_\gamma$의 열을 셈하면 (1)의 세 식이 된다는 것이다.
:::

:::hint
$F_\gamma(t)K_\gamma(t)$의 $m$번째 열은 $K_\gamma(t)$의 $m$번째 열의 세 성분을 계수로 한 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$의 일차결합입니다.
:::

:::proof
"틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호이다. $t \in I$를 잡고 (1)의 줄임 $v$, $\kappa$, $\tau$를 증명 전체에서 쓴다. 틀 (3)에 의해 $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$는 미분가능하다.

**(1).** 첫째 식은 틀 (2)의 (i)이다.

둘째 식. 틀 (1)의 마지막 식을 $x = \mathbf{n}_\gamma'(t)$에 쓰면 $\mathbf{n}_\gamma'(t)$는 세 내적 $\langle \mathbf{n}_\gamma'(t), \mathbf{t}_\gamma(t) \rangle$, $\langle \mathbf{n}_\gamma'(t), \mathbf{n}_\gamma(t) \rangle$, $\langle \mathbf{n}_\gamma'(t), \mathbf{b}_\gamma(t) \rangle$을 계수로 한 일차결합이다. 틀 (1)에 의해 $\mathbf{n}_\gamma$의 값은 늘 단위벡터이므로 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (3)에 의해 둘째 내적은 $0$이다. 셋째 내적은 [[torsion-of-a-curve|열률]]의 정의에 의해 $v\tau$이다. 첫째 내적을 보자. 틀 (1)에 의해 실함수 $\langle \mathbf{t}_\gamma, \mathbf{n}_\gamma \rangle$은 늘 $0$인 상수함수이므로 도함수가 $0$이고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 그 도함수는 $\langle \mathbf{t}_\gamma', \mathbf{n}_\gamma \rangle + \langle \mathbf{t}_\gamma, \mathbf{n}_\gamma' \rangle$이다. 틀 (2)의 (i)에 의해 $\langle \mathbf{t}_\gamma'(t), \mathbf{n}_\gamma(t) \rangle = v\kappa$이므로 $\langle \mathbf{n}_\gamma'(t), \mathbf{t}_\gamma(t) \rangle = -v\kappa$이다.

셋째 식. [[cross-product|외적]]의 (7)의 (iii)과 (1)의 (i), (ii), 그리고 앞의 두 식에 의해
$$
\begin{aligned}
&\mathbf{b}_\gamma'(t) \\
&\quad = \mathbf{t}_\gamma'(t) \times \mathbf{n}_\gamma(t) + \mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma'(t) \\
&\quad = v\kappa\,(\mathbf{n}_\gamma(t) \times \mathbf{n}_\gamma(t)) \\
&\qquad - v\kappa\,(\mathbf{t}_\gamma(t) \times \mathbf{t}_\gamma(t)) \\
&\qquad + v\tau\,(\mathbf{t}_\gamma(t) \times \mathbf{b}_\gamma(t))
\end{aligned}
$$
이다. 앞의 두 외적은 $0_{\mathbb{R}^3}$이고, 틀 (1)에 의해 $\mathbf{t}_\gamma(t) \times \mathbf{b}_\gamma(t) = -\mathbf{n}_\gamma(t)$이므로 $\mathbf{b}_\gamma'(t) = -v\tau\,\mathbf{n}_\gamma(t)$이다.

**(2).** $K_\gamma$의 성분 함수는 $0$이거나, 속력 $\lVert \gamma' \rVert$와 $\pm\kappa_\gamma$ 또는 $\pm\tau_\gamma$의 곱이다. 속력은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해, $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 (5)의 (ii)에 의해, $\tau_\gamma$는 [[torsion-of-a-curve|열률]]의 (4)에 의해 연속이므로 성분 함수는 모두 연속이고, [[matrix-valued-functions|행렬값 함수]]의 정의에 의해 $K_\gamma$는 연속이다. $K_\gamma(t)$의 $(j, m)$ 성분과 $(m, j)$ 성분은 부호만 다르고 대각성분은 $0$이므로, [[transpose|전치행렬]]의 정의에 의해 $K_\gamma(t)^T = -K_\gamma(t)$이다.

[[matrix-product|행렬의 곱]]의 정의에 의해 $F_\gamma(t)K_\gamma(t)$의 $m$번째 열은 $F_\gamma(t)$와 $K_\gamma(t)$의 $m$번째 열의 곱이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 그것은 $K_\gamma(t)$의 $m$번째 열의 첫째, 둘째, 셋째 성분을 계수로 한 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$의 일차결합이다. 세 열을 차례로 셈하면
$$
\begin{aligned}
&0\,\mathbf{t}_\gamma + v\kappa\,\mathbf{n}_\gamma + 0\,\mathbf{b}_\gamma, \\
&-v\kappa\,\mathbf{t}_\gamma + 0\,\mathbf{n}_\gamma + v\tau\,\mathbf{b}_\gamma, \\
&0\,\mathbf{t}_\gamma - v\tau\,\mathbf{n}_\gamma + 0\,\mathbf{b}_\gamma
\end{aligned}
$$
($t$에서의 값)이고, (1)에 의해 이것은 차례로 $\mathbf{t}_\gamma'(t)$, $\mathbf{n}_\gamma'(t)$, $\mathbf{b}_\gamma'(t)$이다. 틀 (3)에 의해 $F_\gamma$는 미분가능하고 $F_\gamma'(t)$의 세 열도 이 셋이므로, [[matrix|행렬]]의 (3)에 의해 $F_\gamma'(t) = F_\gamma(t)K_\gamma(t)$이다.

**(3).** 속력이 $1$이므로 (1)에서 바로 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[나선의 프레네–세레 공식]
$\mathfrak{h}(t) = (2\cos t,\ 2\sin t,\ t)$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 나선 $\mathfrak{h}_{2,1}$이고, 속력은 $\sqrt{5}$, [[frenet-frame|프레네 틀]]과 [[torsion-of-a-curve|열률]]의 예시에서 $\kappa_{\mathfrak{h}} = 2/5$, $\tau_{\mathfrak{h}} = 1/5$입니다. 그래서 $v\kappa = 2/\sqrt{5}$, $v\tau = 1/\sqrt{5}$입니다. $\mathbf{n}_{\mathfrak{h}}(t) = (-\cos t, -\sin t, 0)$을 미분하면 $(\sin t, -\cos t, 0)$이고, 공식의 오른쪽은
$$
\begin{aligned}
&-\tfrac{2}{\sqrt{5}} \cdot \tfrac{1}{\sqrt{5}}(-2\sin t,\ 2\cos t,\ 1) \\
&+ \tfrac{1}{\sqrt{5}} \cdot \tfrac{1}{\sqrt{5}}(\sin t,\ -\cos t,\ 2) \\
&= (\sin t,\ -\cos t,\ 0)
\end{aligned}
$$
이어서 같습니다. $\mathbf{b}_{\mathfrak{h}}(t) = 5^{-1/2}(\sin t, -\cos t, 2)$를 미분하면 $5^{-1/2}(\cos t, \sin t, 0) = -\tfrac{1}{\sqrt{5}}\mathbf{n}_{\mathfrak{h}}(t)$이고, 이것이 셋째 식 $\mathbf{b}' = -v\tau\,\mathbf{n}$입니다.
:::

:::counterexample[속력을 곱하지 않은 식은 단위 속력이 아닐 때 틀린다]
같은 나선에서 속력을 빼고 $\mathbf{t}_{\mathfrak{h}}' = \kappa_{\mathfrak{h}}\mathbf{n}_{\mathfrak{h}}$라고 쓰면, 오른쪽의 노름은 $2/5$이지만 왼쪽 $\mathbf{t}_{\mathfrak{h}}'(t) = 5^{-1/2}(-2\cos t, -2\sin t, 0)$의 노름은 $2/\sqrt{5}$입니다. $\sqrt{5} \ne 1$이므로 두 쪽이 다릅니다. 곡률과 열률은 단위 길이마다의 양이고 매개변수 $t$로 미분하면 단위 시간마다의 양이 되므로, 그 사이에 속력이 곱해집니다. $s$에서의 값이 $\mathfrak{h}(s/\sqrt{5})$인 속력 $1$의 곡선으로 다시 매기면 (3)의 꼴이 맞습니다.
:::

## 확인 질문

:::check[$K_\gamma(t)$의 $(1, 3)$ 성분이 $0$인 까닭은?]
$(1, 3)$ 성분은 $\mathbf{b}_\gamma'(t)$의 $\mathbf{t}_\gamma(t)$ 성분이고 $(3, 1)$ 성분은 $\mathbf{t}_\gamma'(t)$의 $\mathbf{b}_\gamma(t)$ 성분입니다. [[frenet-frame|프레네 틀]]의 (2)의 (i)에 의해 $\mathbf{t}_\gamma'$은 $\mathbf{n}_\gamma$ 방향뿐이므로 뒤의 것이 $0$입니다. 앞의 것은 $\langle \mathbf{b}_\gamma'(t), \mathbf{t}_\gamma(t) \rangle$이고, $\langle \mathbf{b}_\gamma, \mathbf{t}_\gamma \rangle = 0$을 미분하면 이것은 $-\langle \mathbf{b}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = 0$입니다. 두 성분이 부호만 다른 것은 기저가 정규직교이기 때문입니다.
:::

:::check[나선 $\mathfrak{h}_{2,1}$을 단위 속력으로 다시 매기면 $K_\gamma$는 어떻게 바뀌는가?]
$\beta(s) = \mathfrak{h}_{2,1}(s/\sqrt{5})$이면 속력은 $1$이고, 곡률과 열률은 다시 매기기에서 그대로이므로([[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서의 곡률]]의 (1), [[torsion-of-a-curve|열률]]의 (5)) 늘 $2/5$, $1/5$입니다. 그래서 $K_\beta$의 $(2, 1)$ 성분은 $2/5$, $(3, 2)$ 성분은 $1/5$이고, $K_{\mathfrak{h}}$의 같은 성분 $2/\sqrt{5}$, $1/\sqrt{5}$를 속력 $\sqrt{5}$로 나눈 값입니다.
:::

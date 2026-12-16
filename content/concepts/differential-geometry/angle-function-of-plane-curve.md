---
title: 평면 곡선의 각 함수
title_en: Angle Function of a Plane Curve
aliases: [각 함수, 접선의 각, 연속 편각, angle function, tangent angle, continuous argument]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ² 의 연속미분가능한 정칙 곡선에서 단위 접벡터가 (cos θ, sin θ) 가 되는 연속인 실함수 θ 를 각 함수라 한다. 각 함수는 원 위의 경로의 들어올림으로 언제나 있고 2π 의 정수배를 빼고 하나로 정해진다. 곡선이 2번 연속미분가능하면 각 함수는 연속미분가능하고 그 도함수는 속력과 부호 곡률의 곱이므로, 부호 곡률이 양수이면 각 함수는 순증가한다."
requires: [function-composition, interval, real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, standard-inner-product, norm-in-inner-product-space, matrix-vector-product, orthogonal-matrices-2x2, limit-of-a-function, continuous-function, derivative, derivative-rules, continuously-differentiable, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, derivative-of-complex-valued-function, principal-logarithm, primitive-and-path-integral, subspace-topology, continuous-map, subspace-and-continuity, continuity-agrees-with-analysis, connected-space, connected-subsets-of-reals, circle-from-interval, covering-map, exponential-covering-of-circle, path-lifting, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, rigid-motion-of-rn, circle-curve, plane-and-complex-plane, signed-curvature]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, B Fundamental theorem of plane curves, 정리 6.2 의 증명과 그 뒤 문단, Corollary 6.3, p.55–56, plane-curves.tex:111–172; C Total signed curvature, p.57, plane-curves.tex:175–190; D Osculating circle, Proposition 6.8 의 증명, p.60, plane-curves.tex:372–388"
    checked: original
    note: "출처는 매끄러운 단위 속력 평면 곡선 γ 에서 γ′(s) = (cos θ(s), sin θ(s)) 인 연속함수 θ 를 γ 의 continuous argument 라 부르고(p.56), 정리 6.2 의 증명에서 θ(s) = ∫k 로 만든 곡선이 이 조건을 만족한다는 것을 보인 뒤 Corollary 6.3 으로 '매끄러운 단위 속력 평면 곡선에는 continuous argument 가 있고 θ′ = k 이다'를 적는다. 출처는 이것을 '정리의 증명이 다음을 함의한다'는 문장으로만 정당화한다. 이 항목은 단위 속력을 요구하지 않고 연속미분가능한 정칙 곡선에서 각 함수를 정의하며, 있음과 유일성은 호모토피와 기본군 강의의 들어올림으로, 미분가능성은 주 로그로 국소적으로 적은 식으로 증명한다. (4)의 θ′ = ‖γ′‖k_γ 는 단위 속력이면 출처 Corollary 6.3 의 θ′ = k 이다. 출처 C절(p.57)의 전부호곡률 Ψ(γ) = ∫k 가 θ(b) − θ(a) 와 같다는 식은 (4)의 적분 꼴을 단위 속력 곡선의 닫힌구간에 쓴 것이다. 출처는 이름 continuous argument 를 쓰고, 이 강의는 복소수 강의의 편각(argument)과 겹치지 않게 '각 함수'라 부른다. 예시 '원의 각 함수'에서 원의 각 함수가 시간의 일차식이라는 것은 출처 Proposition 6.8 의 증명(p.60)이 부호 곡률이 상수 k 인 곡선의 continuous argument 를 θ(s) = k·s 로 적는 것(plane-curves.tex:376–378)과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 사상 $\varpi : \mathbb{R}^2 \to \mathbb{C}$, 직각 회전 $J$, 원 $\mathbb{T}$, 함수 $e : \mathbb{R} \to \mathbb{T}$($e(t) = \exp(2\pi i t)$)는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. 구간은 [[interval]]의 것이고, 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이며, 정칙 곡선, 속력 $\lVert \gamma' \rVert$, 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]]의 것이다. $e$를 통한 들어올림은 [[covering-map|피복 사상]]의 것이고, 구간에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을 준다. 단조증가, 순증가, 단조감소, 순감소는 [[derivative-and-monotonicity|도함수와 단조성]]의 것이고, 방향 있는 적분은 [[oriented-integral|방향 있는 적분]]의 것이다. 가역 다시 매기기와 방향은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다.

아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^2$는 연속미분가능한 정칙 곡선이다.

**각 함수.** 연속인 실함수 $\theta : I \to \mathbb{R}$로서 모든 $t \in I$에서
$$
\mathbf{t}_\gamma(t) = \bigl(\cos\theta(t),\ \sin\theta(t)\bigr)
$$
인 것을 $\gamma$의 **각 함수**(angle function)라 한다. 각 함수는 $\gamma$ 하나에 여럿 있을 수 있고, $\theta$는 그 가운데 하나를 부르는 이름이다. 아래에서 $u = \varpi \circ \mathbf{t}_\gamma$로 쓴다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (iii)에 의해 $u$는 $I$에서 $\mathbb{T}$로의 연속함수이다.

다음이 성립한다.

1. (들어올림과의 관계) 함수 $\theta : I \to \mathbb{R}$가 $\gamma$의 각 함수인 것은 정확히 $t$에서의 값이 $\theta(t)/(2\pi)$인 함수 $I \to \mathbb{R}$가 $u$의 $e$를 통한 들어올림일 때이다. 실수 $\phi$와 $t \in I$에 대하여 $\mathbf{t}_\gamma(t) = (\cos\phi, \sin\phi)$인 것은 정확히 $u(t) = \exp(i\phi) = e(\phi/(2\pi))$일 때이다.
2. (있고, $2\pi$의 정수배를 빼고 하나뿐이다)
   - (i) $t_0 \in I$이고 실수 $\theta_0$이 $\mathbf{t}_\gamma(t_0) = (\cos\theta_0, \sin\theta_0)$을 만족하면, $\gamma$의 각 함수 $\theta$로서 $\theta(t_0) = \theta_0$인 것이 정확히 하나 있다. 그런 $\theta_0$은 언제나 있다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)). 따라서 $\gamma$에는 각 함수가 있다.
   - (ii) $\theta_1$, $\theta_2$가 $\gamma$의 각 함수이면 정수 $m$이 있어 모든 $t \in I$에서 $\theta_2(t) = \theta_1(t) + 2\pi m$이다. 이 $m$은 하나뿐이다.
   - (iii) $\theta$가 $\gamma$의 각 함수이고 $m$이 정수이면 $t$에서의 값이 $\theta(t) + 2\pi m$인 함수도 $\gamma$의 각 함수이다.
3. (부분구간) $K$가 구간이고 $K \subseteq I$이면 정칙 곡선 $\gamma|_K$에 대하여 $\mathbf{t}_{\gamma|_K} = \mathbf{t}_\gamma|_K$이고, $\gamma$의 각 함수의 $K$로의 제한은 $\gamma|_K$의 각 함수이다. 거꾸로 $\varphi$가 $\gamma|_K$의 각 함수이면 $\gamma$의 각 함수 $\theta$로서 $\theta|_K = \varphi$인 것이 정확히 하나 있다.
4. (미분) $\gamma$가 $2$번 연속미분가능하고 $\theta$가 $\gamma$의 각 함수라 하자.
   - (i) $\theta$는 연속미분가능하고, 모든 $t \in I$에서
     $$
     \begin{aligned}
     \theta'(t) &= \langle J\mathbf{t}_\gamma(t),\ \mathbf{t}_\gamma'(t) \rangle \\
     &= \lVert \gamma'(t) \rVert\, k_\gamma(t)
     \end{aligned}
     $$
     이다.
   - (ii) $m$이 $2$ 이상인 정수이고 $\gamma$가 $m$번 연속미분가능하면 $\theta$는 $m - 1$번 연속미분가능하다.
   - (iii) $I$의 모든 원소 $t_0$, $t$에서
     $$
     \theta(t) = \theta(t_0) + \int_{t_0}^{t} \lVert \gamma' \rVert\, k_\gamma
     $$
     이다. 여기서 $\lVert \gamma' \rVert\, k_\gamma$는 $s$에서의 값이 $\lVert \gamma'(s) \rVert\, k_\gamma(s)$인 연속함수이다.
5. (각으로 쓴 내적) $\theta$가 $\gamma$의 각 함수이고 $t \in I$이며 $\alpha$가 실수이고 $w = (\cos\alpha, \sin\alpha)$라 하자. 그러면 $J\mathbf{t}_\gamma(t) = \bigl(-\sin\theta(t),\ \cos\theta(t)\bigr)$이고
   $$
   \begin{aligned}
   \langle \mathbf{t}_\gamma(t), w \rangle &= \cos\bigl(\theta(t) - \alpha\bigr), \\
   \langle J\mathbf{t}_\gamma(t), w \rangle &= -\sin\bigl(\theta(t) - \alpha\bigr), \\
   \langle \gamma'(t), w \rangle &= \lVert \gamma'(t) \rVert \\
   &\quad \cdot \cos\bigl(\theta(t) - \alpha\bigr)
   \end{aligned}
   $$
   이다.
6. (부호 곡률의 부호와 단조성) $\gamma$가 $2$번 연속미분가능하고 $\theta$가 $\gamma$의 각 함수라 하자.
   - (i) 모든 $t \in I$에서 $0 < k_\gamma(t)$이면 $\theta$는 순증가이다. 모든 $t \in I$에서 $k_\gamma(t) < 0$이면 $\theta$는 순감소이다.
   - (ii) $\theta$가 단조증가인 것은 정확히 모든 $t \in I$에서 $0 \le k_\gamma(t)$일 때이고, $\theta$가 단조감소인 것은 정확히 모든 $t \in I$에서 $k_\gamma(t) \le 0$일 때이다.
   - (iii) $\theta$가 상수함수인 것은 정확히 모든 $t \in I$에서 $k_\gamma(t) = 0$일 때이다.
7. (다시 매기기와 강체 운동) $\theta$가 $\gamma$의 각 함수라 하자.
   - (i) $K$가 구간이고 $h : K \to I$가 $1$번 연속미분가능한 가역 다시 매기기라 하자. $h$가 방향을 지키면 $s$에서의 값이 $\theta(h(s))$인 함수 $K \to \mathbb{R}$가 $\gamma \circ h$의 각 함수이고, $h$가 방향을 뒤집으면 $s$에서의 값이 $\theta(h(s)) + \pi$인 함수가 $\gamma \circ h$의 각 함수이다.
   - (ii) $f$가 직교행렬 부분이 $Q$인 강체 운동이라 하자. [[orthogonal-matrices-2x2|2 × 2 직교행렬]]과 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)에 의해 실수 $\alpha$가 있어 $Q$는 $a = \cos\alpha$, $b = \sin\alpha$의 첫째 꼴이거나 둘째 꼴이다. $Q$가 첫째 꼴($\det Q = 1$)이면 $t$에서의 값이 $\theta(t) + \alpha$인 함수가 $f \circ \gamma$의 각 함수이고, 둘째 꼴($\det Q = -1$)이면 $t$에서의 값이 $\alpha - \theta(t)$인 함수가 $f \circ \gamma$의 각 함수이다.
:::

:::english
Let $I$ be an interval and $\gamma : I \to \mathbb{R}^2$ a continuously differentiable regular curve. An **angle function** of $\gamma$ is a continuous real function $\theta : I \to \mathbb{R}$ with $\mathbf{t}_\gamma(t) = (\cos\theta(t), \sin\theta(t))$ for all $t \in I$. Write $u = \varpi \circ \mathbf{t}_\gamma : I \to \mathbb{T}$.

1. $\theta$ is an angle function exactly when $\theta / (2\pi)$ is a lift of $u$ through $e(t) = \exp(2\pi i t)$.
2. (Existence and uniqueness up to $2\pi\mathbb{Z}$) For $t_0 \in I$ and $\theta_0$ with $\mathbf{t}_\gamma(t_0) = (\cos\theta_0, \sin\theta_0)$ there is exactly one angle function with $\theta(t_0) = \theta_0$. Two angle functions differ by a constant $2\pi m$ with a unique integer $m$, and adding $2\pi m$ to an angle function gives an angle function.
3. (Subintervals) Restrictions of angle functions are angle functions of the restricted curve, and every angle function on a subinterval extends uniquely to an angle function on $I$.
4. (Derivative) If $\gamma$ is twice continuously differentiable, every angle function is continuously differentiable with $\theta' = \langle J\mathbf{t}_\gamma, \mathbf{t}_\gamma' \rangle = \lVert \gamma' \rVert\, k_\gamma$; if $\gamma$ is $m$ times continuously differentiable ($m \ge 2$), $\theta$ is $m - 1$ times continuously differentiable; and $\theta(t) = \theta(t_0) + \int_{t_0}^t \lVert \gamma' \rVert\, k_\gamma$.
5. For $w = (\cos\alpha, \sin\alpha)$: $J\mathbf{t}_\gamma = (-\sin\theta, \cos\theta)$, $\langle \mathbf{t}_\gamma, w \rangle = \cos(\theta - \alpha)$, $\langle J\mathbf{t}_\gamma, w \rangle = -\sin(\theta - \alpha)$ and $\langle \gamma', w \rangle = \lVert \gamma' \rVert \cos(\theta - \alpha)$.
6. (Sign of the signed curvature) For twice continuously differentiable $\gamma$: if $k_\gamma > 0$ everywhere then $\theta$ is strictly increasing, and if $k_\gamma < 0$ everywhere then strictly decreasing; $\theta$ is increasing exactly when $k_\gamma \ge 0$, decreasing exactly when $k_\gamma \le 0$, and constant exactly when $k_\gamma = 0$.
7. (Reparametrization and rigid motions) Under an orientation-preserving invertible reparametrization $h$ the function $\theta \circ h$ is an angle function of $\gamma \circ h$; under an orientation-reversing one, $\theta \circ h + \pi$ is. If the orthogonal part of a rigid motion $f$ is the rotation with first column $(\cos\alpha, \sin\alpha)$, then $\theta + \alpha$ is an angle function of $f \circ \gamma$; if it is the reflection with first column $(\cos\alpha, \sin\alpha)$, then $\alpha - \theta$ is.
:::

## 직관

곡선을 따라 달리는 사람의 진행 방향은 매 순간 단위벡터 $\mathbf{t}_\gamma(t)$이고, 그 방향을 각 $\theta$로 적으면 $\mathbf{t}_\gamma = (\cos\theta, \sin\theta)$입니다. 각은 $2\pi$의 정수배를 빼고만 정해지므로, 순간마다 아무렇게나 고르면 각이 $2\pi$씩 튈 수 있습니다. 각 함수는 각을 끊기지 않게 골라 이어 붙인 것입니다. 한 바퀴를 돌면 각은 처음으로 돌아가지 않고 $2\pi$만큼 늘어나 있습니다. 이 "이어 붙인 각"이 바로 원 $\mathbb{T}$ 위의 경로 $u$를 실수로 들어 올린 것이고, 그래서 있음과 유일성은 호모토피와 기본군 강의의 들어올림에서 옵니다.

각이 변하는 빠르기는 방향이 도는 빠르기, 곧 휘는 정도입니다. 다만 곡률은 단위 길이당 도는 각이고 $\theta'$은 단위 시간당 도는 각이므로, 속력을 곱해 $\theta' = \lVert \gamma' \rVert\, k_\gamma$가 됩니다. 왼쪽으로 돌면(부호 곡률이 양수이면) 각이 늘고, 오른쪽으로 돌면 줍니다. 부호 곡률이 늘 양수인 곡선은 각이 한 번도 뒤로 가지 않으므로 방향이 늘 한쪽으로만 돕니다((6)). 같은 길을 거꾸로 달리면 진행 방향이 반대가 되어 각에 $\pi$가 더해지고, 거울에 비추면 각의 방향이 뒤집힙니다((7)).

## 증명

:::idea
각 함수를 $2\pi$로 나눈 것은 원 위의 경로 $u$의 들어올림이다. 닫힌구간 위에서는 들어올림이 있고, 일반 구간에서는 $t_0$와 $t$를 품는 닫힌구간 위의 들어올림의 값으로 정한다. 미분가능성은 국소적인 성질이므로, 한 점 근처에서 $u$가 원의 한 점 $-u(s)$를 피한다는 것을 써서 각 함수를 주 로그로 직접 적고 미분한다.
:::

:::hint
(4)에서는 $s$ 근처에서 $\langle \mathbf{t}_\gamma(r), \mathbf{t}_\gamma(s) \rangle > 0$인 구간 $K$를 잡는다. 그러면 $g(r) = \overline{u(s)}\,u(r)$의 실수부가 양수이므로 $\operatorname{Log} g(r)$이 정해지고, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 $\psi_\tau$($\tau = \theta(s)/2\pi$)와 각 함수가 $K$ 위에서 정수 상수만큼만 다르다.
:::

:::hint
(4)에서 $\overline{u}\,\varpi(\mathbf{t}_\gamma')$의 허수부가 $\langle J\mathbf{t}_\gamma, \mathbf{t}_\gamma' \rangle$이라는 것은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (5)의 (v)이다.
:::

:::proof
"평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], "피복 (n)"은 [[exponential-covering-of-circle|e 는 피복 사상이다]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]], "부호 곡률 (n)"은 [[signed-curvature|부호 곡률]]의 번호이다. 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 연속이고 정칙 (1)의 (i)에 의해 노름이 $1$이므로, 평면 (3)의 (iii)에 의해 $u : I \to \mathbb{T}$는 연속이다. [[connected-subsets-of-reals|ℝ 의 연결 부분집합]]의 (2)에 의해 구간은 연결공간이다. 이 증명에서 $\ell$, $\lambda$, $g$, $K$, $\tau$, $n$은 그 자리에서만 쓰는 글자이다.

**(1).** 실수 $\phi$에 대하여 평면 (7)에 의해 $\varpi(\cos\phi, \sin\phi) = \exp(i\phi) = e(\phi/(2\pi))$이고, 평면 (1)에 의해 $\varpi$는 단사이므로 $\mathbf{t}_\gamma(t) = (\cos\phi, \sin\phi)$인 것은 정확히 $u(t) = e(\phi/(2\pi))$일 때이다. 이것이 둘째 문장이다. 함수 $\theta$가 연속인 것은 정확히 $\theta/(2\pi)$가 연속일 때이고([[continuous-function]]의 상수배), 둘째 문장을 모든 $t$에 쓰면 $\mathbf{t}_\gamma = (\cos\theta, \sin\theta)$인 것은 정확히 $e \circ (\theta/(2\pi)) = u$일 때이다. 들어올림의 정의([[covering-map|피복 사상]])와 맞추면 첫째 문장이다. 구간 위의 실함수의 연속은 [[continuity-agrees-with-analysis|해석학 입문의 연속과의 일치]]의 (3)에 의해 위상의 뜻의 연속과 같다.

**(2)의 (ii)와 (iii).** (1)에 의해 $\theta_1/(2\pi)$와 $\theta_2/(2\pi)$는 연결공간 $I$ 위의 같은 $u$의 들어올림이므로, 피복 (3)의 (ii)에 의해 정수 $m$이 있어 $\theta_2/(2\pi) = \theta_1/(2\pi) + m$이고, $I \ne \emptyset$이므로 $m$은 하나뿐이다. (iii)은 피복 (2)와 (1)이다.

**(2)의 (i), 닫힌구간.** 먼저 $p < q$이고 $[p, q] \subseteq I$이며 $t_0 \in [p, q]$일 때, 연속함수 $\ell : [p, q] \to \mathbb{R}$로서 $e \circ \ell = u|_{[p,q]}$이고 $\ell(t_0) = \theta_0/(2\pi)$인 것이 정확히 하나 있음을 보인다. $x \in [0, 1]$에서의 값이 $\lambda(x) = u(p + x(q - p))$인 $\lambda : [0, 1] \to \mathbb{T}$는 연속함수의 합성이므로 연속 경로이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $e(y') = \lambda(0)$인 실수 $y'$이 있고, [[path-lifting|경로의 들어올림]]의 (1)에 의해 $\lambda$의 들어올림 $\tilde\lambda$로서 $\tilde\lambda(0) = y'$인 것이 있다. $t \in [p, q]$에서의 값이 $\tilde\lambda\bigl((t - p)/(q - p)\bigr)$인 함수 $\ell_1$은 연속이고 $e \circ \ell_1 = u|_{[p,q]}$이다. 가정과 (1)에 의해 $u(t_0) = e(\theta_0/(2\pi))$이므로 $e(\ell_1(t_0)) = e(\theta_0/(2\pi))$이고, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $n = \theta_0/(2\pi) - \ell_1(t_0)$은 정수이다. 피복 (2)에 의해 $\ell = \ell_1 + n$은 들어올림이고 $\ell(t_0) = \theta_0/(2\pi)$이다. $[p, q]$는 연결공간이므로 피복 (3)의 (iii)에 의해 그런 $\ell$은 하나뿐이다. 이 $\ell$을 $\ell_{[p,q]}$로 쓴다.

**어긋나지 않음.** $[p, q]$와 $[p', q']$이 둘 다 위의 조건을 만족하고 $t$가 두 구간에 모두 들면 $\ell_{[p,q]}(t) = \ell_{[p',q']}(t)$이다. 실제로 $C = [p, q] \cap [p', q']$은 $t_0$를 원소로 갖고, $C$의 두 원소 사이의 실수는 두 구간 모두에 들므로 $C$는 사이의 점을 모두 가지며, [[connected-subsets-of-reals|ℝ 의 연결 부분집합]]의 (1)에 의해 연결 부분집합이다. 두 함수를 $C$로 제한한 것은 둘 다 $u|_C$의 들어올림이고 $t_0$에서 같으므로 피복 (3)의 (iii)에 의해 $C$ 위에서 같다.

**(2)의 (i), 일반 구간.** $t \in I$마다 $t_0$와 $t$를 원소로 갖고 $p < q$인 닫힌구간 $[p, q] \subseteq I$가 있다. $t \ne t_0$이면 둘 가운데 작은 것과 큰 것을 잡고, $t = t_0$이면 $I$에 $t_0$와 다른 원소 $x$가 있으므로 $t_0$와 $x$로 잡는다. [[interval]]의 (4)에 의해 이 닫힌구간은 $I$의 부분집합이다. $\theta(t) = 2\pi\,\ell_{[p,q]}(t)$로 정하면 위의 문단에 의해 $[p, q]$의 선택과 상관없이 정해진다. 그러면 모든 $t$에서 $e(\theta(t)/(2\pi)) = u(t)$이고 $\theta(t_0) = \theta_0$이다.

$\theta$가 연속임을 보인다. $t \in I$를 고정한다. $I$의 원소 가운데 $t$보다 작은 것이 있으면 그 하나를 $x_-$, 없으면 $x_- = t$로 두고, $t$보다 큰 것이 있으면 그 하나를 $x_+$, 없으면 $x_+ = t$로 둔다. $x_- = x_+ = t$이면 $I = \{t\}$가 되어 구간이 아니므로 $x_- < x_+$이다. $p = \min(x_-, t_0)$, $q = \max(x_+, t_0)$로 두면 $p < q$이고 $[p, q] \subseteq I$이며 $t$, $t_0 \in [p, q]$이다. 양수 $\delta$를, $p < t$이면 $\delta \le t - p$가 되게, $t < q$이면 $\delta \le q - t$가 되게 잡는다(둘 다 해당하면 작은 쪽, 하나도 해당하지 않을 수는 없다). 그러면 $A = \{x \in I : |x - t| < \delta\}$의 원소 $x$는 $[p, q]$에 든다. $x < t$이면 $t$보다 작은 $I$의 원소가 있으므로 $p \le x_- < t$이고 $t - x < \delta \le t - p$에서 $p < x$이며, $t < x$인 경우도 같고, $x = t$이면 당연하다. $\theta|_{[p,q]} = 2\pi\,\ell_{[p,q]}$는 연속이므로 [[continuous-function]]의 (5)에 의해 $\theta|_A$는 $t$에서 연속이고, 같은 항목의 (6)에 의해 $\theta$는 $t$에서 연속이다. 따라서 $\theta$는 연속이고, (1)에 의해 $\gamma$의 각 함수이다.

유일성: $\theta$와 $\hat\theta$가 둘 다 각 함수이고 $t_0$에서 $\theta_0$이면, (2)의 (ii)의 정수 $m$은 $t_0$에서 $2\pi m = 0$이므로 $0$이다.

**(3).** 정칙 (1)의 (ii)에 의해 $\gamma|_K$는 연속미분가능한 정칙 곡선이고 그 도함수는 $\gamma'|_K$이므로 $\mathbf{t}_{\gamma|_K} = \mathbf{t}_\gamma|_K$이다. 연속함수의 제한은 연속이므로([[continuous-function]]의 (5)) 첫째 문장이 따른다. 거꾸로 $\varphi$가 $\gamma|_K$의 각 함수이면 $r \in K$를 하나 잡아 (2)의 (i)을 $t_0 = r$, $\theta_0 = \varphi(r)$에 쓴 $\theta$를 잡는다. $\theta|_K$와 $\varphi$는 $\gamma|_K$의 각 함수이고 $r$에서 같으므로, 구간 $K$에 (2)의 (i)의 유일성을 쓰면 $\theta|_K = \varphi$이다. $\theta|_K = \varphi$인 $\gamma$의 각 함수는 $r$에서 $\varphi(r)$이므로 (2)의 (i)에 의해 하나뿐이다.

**(4)의 (i).** $s \in I$를 고정하고 $\tau = \theta(s)/(2\pi)$로 두면 (1)에 의해 $e(\tau) = u(s)$이다.

*근방 $K$.* 실함수 $\langle \mathbf{t}_\gamma, \mathbf{t}_\gamma(s) \rangle : I \to \mathbb{R}$는 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (ii)에 의해 연속이고 $s$에서의 값이 $1$이므로, [[continuous-function]]의 (7)에 의해 양수 $\delta$가 있어 $K = \{r \in I : |r - s| < \delta\}$의 모든 원소 $r$에서 $0 < \langle \mathbf{t}_\gamma(r), \mathbf{t}_\gamma(s) \rangle$이다. $K$는 구간이다. $K$의 두 원소 사이의 실수는 $I$에 들고([[interval]]의 정의) $s$와의 거리가 $\delta$보다 작기 때문이고, $I$에 $s$와 다른 원소 $x$가 있으면 $s$와 $x$ 사이에서 $s$와의 거리가 $\delta$보다 작은 $s$ 아닌 실수 하나가 $K$에 들기 때문이다. 따라서 $K$는 연결공간이다.

*$K$ 위의 식.* $r \in K$에서의 값이 $g(r) = \overline{u(s)}\,u(r)$인 $g : K \to \mathbb{C}$를 둔다. 평면 (4)에 의해 $\operatorname{Re} g(r) = \langle \mathbf{t}_\gamma(s), \mathbf{t}_\gamma(r) \rangle > 0$이므로 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $g(r) \in \Omega$이다. [[modulus-of-complex-number]]의 (2)에 의해 $\overline{u(s)}\,u(s) = |u(s)|^2 = 1$이므로 $1/e(\tau) = \overline{u(s)}$이고 $g(r) = u(r)/e(\tau)$이다. 따라서 $u(r) \ne -e(\tau)$이고(그렇다면 $g(r) = -1 \notin \Omega$), $u(K) \subseteq U_{e(\tau)}$이다. 피복 (1)의 (ii)에 의해 $r \in K$에서의 값이
$$
\psi_\tau(u(r)) = \tau + \frac{\operatorname{Im} \operatorname{Log} g(r)}{2\pi}
$$
인 함수는 연속함수의 합성이고 $e \circ \psi_\tau \circ u|_K = u|_K$이므로 $u|_K$의 들어올림이다. (3)과 (1)에 의해 $\theta|_K/(2\pi)$도 $u|_K$의 들어올림이므로, 연결공간 $K$ 위에서 피복 (3)의 (ii)에 의해 정수 $n$이 있어 모든 $r \in K$에서
$$
\theta(r) = 2\pi(\tau + n) + \operatorname{Im} \operatorname{Log} g(r)
$$
이다.

*미분.* 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 연속미분가능하므로, 평면 (8)의 (i)에 의해 $u$는 미분가능하고 $u' = \varpi \circ \mathbf{t}_\gamma'$이다. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (2)와 (4)에 의해 $g$는 미분가능하고 $g'(r) = \overline{u(s)}\,\varpi(\mathbf{t}_\gamma'(r))$이다. [[principal-logarithm|주 로그]]의 (1)의 (ii), (2)에 의해 $\operatorname{Log}$는 열린집합 $\Omega$ 위의 정칙함수이고 $\operatorname{Log}'(z) = 1/z$이므로, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $\operatorname{Log} \circ g$는 미분가능하고
$$
\begin{aligned}
(\operatorname{Log} \circ g)'(r) &= \frac{g'(r)}{g(r)} = \frac{\varpi(\mathbf{t}_\gamma'(r))}{u(r)} \\
&= \overline{u(r)}\;\varpi(\mathbf{t}_\gamma'(r))
\end{aligned}
$$
이다. 마지막 등호는 $|u(r)| = 1$과 [[modulus-of-complex-number]]의 (2)이다. 미분가능의 정의에 의해 $\operatorname{Im}(\operatorname{Log} \circ g)$는 미분가능한 실함수이고 그 도함수는 위 값의 허수부이며, 평면 (5)의 (v)에 의해 그것은 $\langle J\mathbf{t}_\gamma(r), \mathbf{t}_\gamma'(r) \rangle$이다. 상수를 더해도 미분계수는 그대로이므로([[derivative-rules|미분법칙]]의 (2)와 [[derivative]]의 (1)) $\theta|_K$는 $s$에서 미분가능하고 $(\theta|_K)'(s) = \langle J\mathbf{t}_\gamma(s), \mathbf{t}_\gamma'(s) \rangle$이다.

*국소성.* $\theta$의 $s$에서의 차분몫 $I - \{s\} \to \mathbb{R}$를 $A = \{x \in I - \{s\} : |x - s| < \delta\} = K - \{s\}$로 제한한 것은 $\theta|_K$의 $s$에서의 차분몫이고, 그것은 $s$에서 $\langle J\mathbf{t}_\gamma(s), \mathbf{t}_\gamma'(s) \rangle$로 수렴한다. [[limit-of-a-function]]의 (8)에 의해 $\theta$의 차분몫도 그 값으로 수렴하므로 $\theta$는 $s$에서 미분가능하고 $\theta'(s) = \langle J\mathbf{t}_\gamma(s), \mathbf{t}_\gamma'(s) \rangle$이다. 부호 곡률 (2)의 (ii)에 의해 이것은 $\lVert \gamma'(s) \rVert\, k_\gamma(s)$이다.

$\lVert \gamma' \rVert$는 정칙 (2)의 (i)에 의해, $k_\gamma$는 부호 곡률 (3)에 의해 연속이므로 그 곱 $\theta'$은 연속이다. 따라서 $\theta$는 연속미분가능하다.

**(4)의 (ii).** $\gamma$가 $m$번 연속미분가능하면 정칙 (2)의 (i)에 의해 $\lVert \gamma' \rVert$는 $m - 1$번, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]](아래 "규칙 (n)")의 (1)의 (iii)에 의해 $m - 2$번 연속미분가능하고, 부호 곡률 (3)에 의해 $k_\gamma$는 $m - 2$번 연속미분가능하다. 규칙 (3)에 의해 $\theta' = \lVert \gamma' \rVert\, k_\gamma$는 $m - 2$번 연속미분가능하고, 규칙 (1)의 (ii)에 의해 $\theta$는 $m - 1$번 연속미분가능하다.

**(4)의 (iii).** $\theta$는 미분가능하고 $\theta'$은 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리(둘째 꼴)]]의 (4)에 의해 $\theta'$은 $I$의 어느 두 점 사이에서도 적분가능하고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리(첫째 꼴)]]의 (2)에 의해 $\int_{t_0}^t \theta' = \theta(t) - \theta(t_0)$이다.

**(5).** 평면 (7)에 의해 $J\mathbf{t}_\gamma(t) = J(\cos\theta(t), \sin\theta(t)) = (-\sin\theta(t), \cos\theta(t))$이다. $\theta(t)$를 $\theta$로 줄여 쓰면, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
\langle \mathbf{t}_\gamma(t), w \rangle &= \cos\theta\cos\alpha \\
&\quad + \sin\theta\sin\alpha \\
&= \cos(\theta - \alpha), \\
\langle J\mathbf{t}_\gamma(t), w \rangle &= -\sin\theta\cos\alpha \\
&\quad + \cos\theta\sin\alpha \\
&= -\sin(\theta - \alpha)
\end{aligned}
$$
이다. 정칙 (1)의 (i)에 의해 $\gamma'(t) = \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t)$이므로 마지막 식이 따른다.

**(6).** (4)의 (i)에 의해 $\theta$는 미분가능하고 $\theta' = \lVert \gamma' \rVert\, k_\gamma$이며, 정칙 곡선이므로 $0 < \lVert \gamma'(t) \rVert$이다. 따라서 $\theta'(t)$의 부호는 $k_\gamma(t)$의 부호와 같다(양수, $0$, 음수가 각각 맞선다). (i)은 [[derivative-and-monotonicity|도함수와 단조성]]의 (4), (ii)는 같은 항목의 (3)이다. (iii): 모든 점에서 $k_\gamma = 0$이면 $\theta' = 0$이고 같은 항목의 (1)에 의해 $\theta$는 상수함수이며, 거꾸로 $\theta$가 상수함수이면 [[derivative]]의 (1)에 의해 $\theta' = 0$이므로 $k_\gamma = 0$이다.

**(7)의 (i).** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i), (ii)에 의해 $\gamma \circ h$는 연속미분가능한 정칙 곡선이고, $h$가 방향을 지키면 $\mathbf{t}_{\gamma \circ h} = \mathbf{t}_\gamma \circ h$, 뒤집으면 $\mathbf{t}_{\gamma \circ h} = -\mathbf{t}_\gamma \circ h$이다. $h$는 연속이므로 $\theta \circ h$와 $\theta \circ h + \pi$는 연속이다. 앞의 경우는 곧바로 각 함수의 정의이고, 뒤의 경우는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $-(\cos x, \sin x) = (\cos(x + \pi), \sin(x + \pi))$이기 때문이다.

**(7)의 (ii).** [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (1)에 의해 $a^2 + b^2 = 1$인 $a$, $b$가 있어 $Q$는 첫째 꼴이거나 둘째 꼴이고, $\lVert (a, b) \rVert = 1$이므로 평면 (7)에 의해 $(a, b) = (\cos\alpha, \sin\alpha)$인 실수 $\alpha$가 있다. 같은 항목의 (2)에 의해 첫째 꼴인 것은 정확히 $\det Q = 1$일 때이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)에 의해 $f \circ \gamma$는 연속미분가능한 정칙 곡선이고 $\mathbf{t}_{f \circ \gamma} = Q\,\mathbf{t}_\gamma$이다. $\theta(t)$를 $\theta$로 줄여 쓰고 [[matrix-vector-product|행렬과 벡터의 곱]]으로 계산하면, 첫째 꼴에서 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
Q\,\mathbf{t}_\gamma(t) &= (\cos\alpha\cos\theta - \sin\alpha\sin\theta,\\
&\qquad \sin\alpha\cos\theta + \cos\alpha\sin\theta) \\
&= \bigl(\cos(\theta + \alpha),\ \sin(\theta + \alpha)\bigr)
\end{aligned}
$$
이고, 둘째 꼴에서 같은 항목의 (2)에 의해
$$
\begin{aligned}
Q\,\mathbf{t}_\gamma(t) &= (\cos\alpha\cos\theta + \sin\alpha\sin\theta,\\
&\qquad \sin\alpha\cos\theta - \cos\alpha\sin\theta) \\
&= \bigl(\cos(\alpha - \theta),\ \sin(\alpha - \theta)\bigr)
\end{aligned}
$$
이다. $\theta + \alpha$와 $\alpha - \theta$는 연속이므로 각각 $f \circ \gamma$의 각 함수이다. $\blacksquare$
:::

## 예시와 반례

:::example[원의 각 함수]
$p \in \mathbb{R}^2$, $r > 0$일 때 원 곡선 $\tilde{c}_{p,r}$([[circle-curve|원 곡선]])은 [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$이고 속력이 $r$이므로 $\mathbf{t}(t) = (-\sin t, \cos t)$입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 이것은 $(\cos(t + \pi/2), \sin(t + \pi/2))$이므로 $\theta(t) = t + \pi/2$가 각 함수입니다. 미분하면 $\theta' = 1$이고, [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 $\lVert \tilde{c}_{p,r}' \rVert\, k = r \cdot (1/r) = 1$이므로 (4)와 맞습니다. 다른 각 함수는 $t + \pi/2 + 2\pi m$ 꼴뿐입니다((2)의 (ii)). 시간 $2\pi$ 동안 원을 한 바퀴 돌면 각은 $\theta(2\pi) - \theta(0) = 2\pi$만큼 늘어나며, $\mathbf{t}$는 처음으로 돌아왔지만 각 함수는 처음 값으로 돌아오지 않습니다.
:::

:::counterexample[각을 순간마다 따로 고르면 끊긴다]
단위 접벡터가 $(\cos\phi, \sin\phi)$인 각 $\phi$ 가운데 $0 \le \phi < 2\pi$인 것을 순간마다 고르면 함수 $\phi$는 하나로 정해지지만 연속이 아닐 수 있습니다. 위의 원 $\tilde{c}_{p,r}$에서 $0 \le t < 2\pi$인 $t$마다 이렇게 고르면 $0 \le t < 3\pi/2$에서 $\phi(t) = t + \pi/2$이고 $3\pi/2 \le t < 2\pi$에서 $\phi(t) = t - 3\pi/2$이므로, $t = 3\pi/2$에서 값이 $2\pi$ 가까이에서 $0$으로 뜁니다. 그래서 이 $\phi$는 각 함수가 아닙니다. 각 함수는 이렇게 범위를 정해 두고 고르는 것이 아니라 끊기지 않게 이어 붙인 것이고, 그 값은 $[0, 2\pi)$를 벗어나 계속 늘어날 수 있습니다.
:::

## 역사와 맥락

Petrunin 의 교재는 단위 속력 평면 곡선에서 이 함수를 continuous argument 라 부르고, 평면 곡선의 기본정리의 증명에서 θ(s) = ∫k 로 만든 곡선이 이 조건을 만족한다는 데서 θ′ = k 를 얻습니다. 이 강의는 각 함수의 있음을 들어올림에서 먼저 얻으므로, 부호 곡률이 연속이기만 하면 되고 기본정리와 상관없이 쓸 수 있습니다.

## 확인 질문

:::check[각 함수가 있다는 증명에서 어디에 "선택"이 숨어 있지 않은가?]
닫힌구간 위의 들어올림은 출발점 하나만 정하면 하나뿐이므로((2)의 (i)의 닫힌구간 문단), 일반 구간의 점 $t$에서의 값은 "$t_0$와 $t$를 품는 아무 닫힌구간 위의 들어올림의 $t$에서의 값"으로 정해지고 그 구간을 고르는 방법에 따라 달라지지 않습니다(어긋나지 않음 문단). 그래서 무한히 많은 구간마다 무엇인가를 따로 고르는 일이 없습니다. 연속성을 보일 때 잡는 $x_-$, $x_+$, $\delta$는 한 점 $t$에서 하나씩만 잡습니다.
:::

:::check[$\gamma$가 $2$번 연속미분가능하고 모든 점에서 $k_\gamma > 0$이면, 두 시각 $t_1 < t_2$에서 $\mathbf{t}_\gamma(t_1) = \mathbf{t}_\gamma(t_2)$일 때 $\theta(t_2) - \theta(t_1)$에 대해 무엇을 말할 수 있는가?]
(1)에 의해 $e(\theta(t_1)/2\pi) = e(\theta(t_2)/2\pi)$이므로 $\theta(t_2) - \theta(t_1)$은 $2\pi$의 정수배이고, (6)의 (i)에 의해 $\theta$는 순증가이므로 양수입니다. 따라서 $\theta(t_2) - \theta(t_1)$은 $2\pi$, $4\pi$, … 가운데 하나입니다. 곧 방향이 처음과 같아지려면 적어도 한 바퀴를 다 돌아야 합니다.
:::

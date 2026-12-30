---
title: 매인 운동
title_en: Constrained Motion
aliases: [제약이 있는 운동, 구속력, 홀로노미 제약, 달랑베르의 원리, 다양체에 매인 운동, constrained motion, constraint force, holonomic constraint, d'Alembert's principle]
kind: definition
field: mechanics
msc: ["70F20", "70G45"]
level: undergrad
summary: 다양체 위에 머물며, 질량과 가속도의 곱에서 주어진 힘을 뺀 벡터가 늘 접공간에 수직인 곡선을 그 다양체에 매인 운동이라 정의한다. 그 벡터가 구속력이고 일을 하지 않으므로 에너지가 보존된다. 다양체가 열린집합이면 뉴턴 방정식이고, 주어진 힘이 없는 곡면 위의 질점이면 측지선이다.
requires: [standard-inner-product, smooth-manifold-in-rn, tangent-space-of-a-manifold, open-set-in-metric-space, positive-definite-matrix, continuously-differentiable-map, newton-equation-of-motion, interval, k-times-continuously-differentiable-curve, k-times-continuously-differentiable, subspace-topology, local-parametrization-of-a-manifold, geodesic-on-a-parametrized-surface, chain-rule-along-a-curve, self-adjoint-map, curves-and-mean-value-inequality, vector-fields-and-forms, derivative-and-monotonicity, curve-on-a-parametrized-surface]
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.4 소절, 식 (1.39) 뒤의 문단과 식 (1.40)–(1.43) (pp.35–36); 6.1절, 식 (6.10) 뒤의 상자 (p.110)"
    checked: original
    note: "출처는 진자를 예로 들어 제약을 라그랑주 승수로 라그랑지언에 넣고, 각을 좌표로 잡아 제약을 푸는 길과 견준다. 자유로운 질점의 방정식이 배위공간의 측지선 방정식이라는 것은 6.1절에 계량의 성분으로 적혀 있다. 이 항목은 승수나 좌표를 쓰지 않고 구속력이 접공간에 수직이라는 조건을 정의로 삼는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수이고 $\mathbb{R}^N$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름을 준다. $m$은 $0$ 이상인 정수이고 $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]]이며, $T_aM$은 $a \in M$에서의 [[tangent-space-of-a-manifold|접공간]]이다. $O$는 $M \subseteq O$인 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]]이고, $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이며, $F : O \frown \mathbb{R}^N \to \mathbb{R}^N$은 [[continuously-differentiable-map|연속미분가능한 사상]]이다. 상태공간 $O \frown \mathbb{R}^N$과 값 $F(a, b)$, 뉴턴 방정식은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다.

**매인 운동.** $I$가 [[interval|구간]]이고 $y : I \to \mathbb{R}^N$이 [[k-times-continuously-differentiable-curve|두 번 연속미분가능한 곡선]]이라 하자. 다음 둘이 성립하면 $y$를 질량 행렬이 $\mathsf{M}$, 힘이 $F$인 **$M$에 매인 운동**(motion constrained to $M$)이라 한다.

- (가) 모든 $t \in I$에서 $y(t) \in M$이다.
- (나) 모든 $t \in I$와 모든 $h \in T_{y(t)}M$에서
  $$
  \begin{aligned}
  &\langle \mathsf{M}y''(t) \\
  &\; - F(y(t), y'(t)),\ h \rangle = 0
  \end{aligned}
  $$
  이다.

이때 $t$에서의 값이 $\mathsf{M}y''(t) - F(y(t), y'(t))$인 곡선을 $y$의 **구속력**(constraint force)이라 한다. $t_0 \in I$이고 $y(t_0) = a$, $y'(t_0) = b$이면 $a \frown b$를 $y$의 $t_0$에서의 **처음 상태**라 한다. (나)는 정의의 조건이며, 실제 물체가 이 조건을 따른다는 주장이 아니다.

다음이 성립한다.

1. (속도는 접벡터) $y : I \to \mathbb{R}^N$이 연속이고 모든 $s \in I$에서 $y(s) \in M$이며 $t \in I$에서 미분가능하면 $y'(t) \in T_{y(t)}M$이다. $t$가 $I$의 끝점이어도 된다. 따라서 매인 운동의 처음 상태 $a \frown b$는 언제나 $a \in M$, $b \in T_aM$을 만족한다.
2. (에너지) $W : O \to \mathbb{R}$가 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고 $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$이 연속미분가능하며 $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$라 하자. $E(a, b) = \tfrac{1}{2}\langle \mathsf{M}b, b \rangle + W(a)$라 하면, 매인 운동 $y$에서 $t$에서의 값이 $E(y(t), y'(t))$인 함수는 미분가능하고 그 도함수의 $t$에서의 값은 $\langle G(y(t), y'(t)), y'(t) \rangle$이다.
   - (i) 모든 $a \in M$, $b \in T_aM$에서 $\langle G(a, b), b \rangle = 0$이면 $E(y(t), y'(t))$는 $t$에 무관하다. 특히 $G = 0$이면 그렇다.
   - (ii) 모든 $a \in M$, $b \in T_aM$에서 $\langle G(a, b), b \rangle \le 0$이면 $t$에서의 값이 $E(y(t), y'(t))$인 함수는 단조감소이다.
3. (양 끝의 차원) $m = N$이면 $M$은 열린집합이고, $y$가 $M$에 매인 운동인 것은 정확히 $y$가 $F$를 $M \frown \mathbb{R}^N$으로 제한한 힘의 뉴턴 방정식 $\mathsf{M}y'' = F(y, y')$의 해일 때이다. $m = 0$이면 매인 운동은 값이 $M$에 있는 상수 곡선이고, 그런 상수 곡선은 모두 매인 운동이다.
4. (제한과 시각 옮기기) $y : I \to \mathbb{R}^N$이 $M$에 매인 운동이라 하자. $I' \subseteq I$가 구간이면 $y|_{I'}$도 그렇고, $s$가 실수이면 $\{t + s : t \in I\}$ 위에서 $t$에서의 값이 $y(t - s)$인 곡선도 그렇다. $M'$이 $M$에서 [[subspace-topology|열린집합]]이면 $M'$은 $m$차원 다양체이고, 곡선이 $M'$에 매인 운동인 것은 정확히 값이 모두 $M'$에 있는 $M$에 매인 운동일 때이다.
5. (측지선) $N = 3$, $m = 2$, $\mathsf{M} = m_0I_3$($m_0 > 0$)이고 $F = 0$이라 하자. $\psi : U \to \mathbb{R}^3$이 $M$의 $2$차원 [[local-parametrization-of-a-manifold|국소 매개화]]이고 $c : I \to \mathbb{R}^2$가 값이 모두 $U$에 있는 두 번 연속미분가능한 곡선이면, $\psi \circ c$가 $M$에 매인 운동인 것은 정확히 $c$가 $\psi$의 [[geodesic-on-a-parametrized-surface|측지선]]일 때이다.
:::

:::english
Let $N$ be a natural number, $m \ge 0$ an integer, $M \subseteq \mathbb{R}^N$ a smooth manifold of dimension $m$ and $T_aM$ its tangent space at $a \in M$. Let $O \subseteq \mathbb{R}^N$ be open with $M \subseteq O$, let $\mathsf{M}$ be a positive definite symmetric $N \times N$ matrix and $F : O \frown \mathbb{R}^N \to \mathbb{R}^N$ continuously differentiable.

Constrained motion. A twice continuously differentiable curve $y : I \to \mathbb{R}^N$ on an interval $I$ is a motion constrained to $M$ with mass matrix $\mathsf{M}$ and force $F$ if

- (A) $y(t) \in M$ for all $t \in I$, and
- (B) $\langle \mathsf{M}y''(t) - F(y(t), y'(t)), h \rangle = 0$ for all $t \in I$ and all $h \in T_{y(t)}M$.

The curve $\mathsf{M}y'' - F(y, y')$ is then called the constraint force of $y$. If $y(t_0) = a$ and $y'(t_0) = b$, we call $a \frown b$ the initial state of $y$ at $t_0$. Condition (B) is part of a definition; it is not a claim that real bodies obey it.

The following hold.

1. (Velocities are tangent vectors) If $y : I \to \mathbb{R}^N$ is continuous with all values in $M$ and differentiable at $t \in I$ (possibly an end point of $I$), then $y'(t) \in T_{y(t)}M$. Hence every initial state $a \frown b$ of a constrained motion satisfies $a \in M$ and $b \in T_aM$.
2. (Energy) Let $W : O \to \mathbb{R}$ be twice continuously differentiable, $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$ continuously differentiable, $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$ and $E(a, b) = \tfrac{1}{2}\langle \mathsf{M}b, b \rangle + W(a)$. For a constrained motion $y$ the function $E(y(t), y'(t))$ is differentiable with derivative $\langle G(y(t), y'(t)), y'(t) \rangle$. (i) If $\langle G(a, b), b \rangle = 0$ for all $a \in M$, $b \in T_aM$, in particular if $G = 0$, then $E(y(t), y'(t))$ is independent of $t$. (ii) If $\langle G(a, b), b \rangle \le 0$ for all $a \in M$, $b \in T_aM$, then $E(y(t), y'(t))$ is a decreasing (not necessarily strictly) function of $t$.
3. (Extreme dimensions) If $m = N$, then $M$ is open and $y$ is a motion constrained to $M$ if and only if it solves Newton's equation $\mathsf{M}y'' = F(y, y')$ with $F$ restricted to $M \frown \mathbb{R}^N$. If $m = 0$, the constrained motions are exactly the constant curves with value in $M$.
4. (Restriction and time shift) Let $y : I \to \mathbb{R}^N$ be a motion constrained to $M$. Then so are $y|_{I'}$ for every interval $I' \subseteq I$ and, for real $s$, the curve with value $y(t - s)$ at $t$ on $\{t + s : t \in I\}$. If $M'$ is open in $M$, then $M'$ is a manifold of dimension $m$, and the motions constrained to $M'$ are exactly the motions constrained to $M$ with all values in $M'$.
5. (Geodesics) Let $N = 3$, $m = 2$, $\mathsf{M} = m_0I_3$ with $m_0 > 0$, and $F = 0$. If $\psi : U \to \mathbb{R}^3$ is a two-dimensional local parametrization of $M$ and $c : I \to \mathbb{R}^2$ is a twice continuously differentiable curve with values in $U$, then $\psi \circ c$ is a motion constrained to $M$ if and only if $c$ is a geodesic of $\psi$.
:::

## 직관

막대에 매달린 추는 원 위에서만 움직입니다. 추에 작용하는 힘은 중력만이 아닙니다. 막대가 추를 당기거나 밀어서 원 위에 붙들어 둡니다. 막대가 내는 힘의 크기는 미리 주어지지 않고, 추가 원을 벗어나지 않게 하는 만큼이라는 것만 압니다. 그래서 힘을 다 알고 방정식을 세우는 뉴턴의 방법을 그대로 쓸 수 없습니다.

이 항목은 모르는 힘에 대해 한 가지만 정합니다. 그 힘은 움직일 수 있는 방향에 수직이라는 것입니다. 마찰 없는 바닥이 물체를 떠받치는 힘이 바닥에 수직인 것과 같습니다. 그러면 모르는 힘은 $T_{y(t)}M$의 벡터와 내적하는 순간 사라지고, 남는 것이 (나)의 식입니다. $m$차원 다양체이면 시각마다 $m$개의 식을 얻고, 나머지 $N - m$개의 조건은 $y$가 $M$에 있다는 것이 줍니다.

이 조건을 물체가 따르는 원리라고 주장하지 않고 정의로 둡니다. 마찰이 있는 표면처럼 구속력이 접공간에 수직이 아닌 상황은, 접공간 방향의 몫을 주어진 힘 $F$에 넣지 않는 한 이 정의로 다룰 수 없습니다.

구속력이 속도에 수직이므로 에너지에 손을 대지 못합니다((2)). 주어진 힘이 아예 없으면 가속도가 곡면에 수직이라는 말만 남는데, 이것은 측지선의 정의와 같습니다((5)). 곡면에 매인 자유로운 질점은 곡면 위의 가장 곧은 길을 갑니다.

## 증명

:::idea
$M$을 펴는 미분동형 $\Phi$를 곡선에 합성하면 뒤쪽 성분이 늘 $0$인 곡선이 되고, 그 도함수의 뒤쪽 성분도 $0$이다. 이것이 속도가 접공간에 든다는 말이다. 나머지는 (나)에 $h = y'(t)$를 넣거나, 접공간이 $\mathbb{R}^N$ 전체이거나 $\{0\}$인 경우를 읽은 것이다.
:::

:::hint
(1)에서 $\Phi \circ y$의 $m$보다 뒤의 성분은 상수함수 $0$이다. 연쇄법칙으로 $(\Phi \circ y)'(t)$를 적으라.
:::

:::hint
(2)에서 $E(y, y')$의 도함수는 $\langle \mathsf{M}y'' + \operatorname{grad} W(y), y' \rangle$이다. (1)에 의해 $y'(t)$를 (나)의 $h$로 쓸 수 있다.
:::

:::proof
아래에서 "접공간 (n)"은 [[tangent-space-of-a-manifold|다양체의 접공간]]의 번호이다.

**(1)** $p = y(t)$라 하고 $\Phi : W_0 \to W_0'$을 $p$에서 $M$을 $m$차원으로 펴는 미분동형이라 하자. $y$가 연속이고 $W_0$이 $p$를 품는 열린집합이므로, 양수 $\delta$가 있어 $s \in I$이고 $|s - t| < \delta$이면 $y(s) \in W_0$이다. 이런 $s$ 전체의 집합 $I_0$은 $t$를 품는 구간이고, $t$에서의 미분은 $I_0$에서 해도 같다. $s \in I_0$이면 $y(s) \in W_0 \cap M$이므로 $\Phi(y(s)) \in E_m^N$, 곧 $m < j \le N$인 $j$에서 $\Phi(y(s))$의 $j$번째 성분은 $0$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $\Phi \circ y$는 $t$에서 미분가능하고 미분계수는 $D\Phi(p)y'(t)$이다. 상수함수의 미분계수는 $0$이므로 $D\Phi(p)y'(t) \in E_m^N$이다. 접공간 (1)에 의해 $y'(t) \in T_pM$이다.

**(2)** $\mathsf{M}$이 대칭이므로 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (2)와 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $\bigl(\tfrac{1}{2}\langle \mathsf{M}y', y' \rangle\bigr)' = \langle \mathsf{M}y'', y' \rangle$이고, 곡선을 따른 연쇄법칙의 (2)에 의해 $(W \circ y)' = \langle \operatorname{grad} W(y), y' \rangle$이다($\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다). 따라서 $E(y, y')$의 도함수는
$$
\begin{aligned}
&\langle \mathsf{M}y'' + \operatorname{grad} W(y), y' \rangle \\
&= \langle \mathsf{M}y'' - F(y, y'), y' \rangle \\
&\quad + \langle G(y, y'), y' \rangle
\end{aligned}
$$
이다. (1)에 의해 $y'(t) \in T_{y(t)}M$이므로 오른쪽 첫째 항은 (나)에 의해 $0$이다. (i)과 (ii)는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)과 (3)에서 나온다.

**(3)** $m = N$이면 매끄러운 다양체의 (1)의 (i)에 의해 $M$은 열린집합이고, 접공간 (5)에 의해 $T_aM = \mathbb{R}^N$이다. (나)는 $\mathsf{M}y'' - F(y, y')$이 자기 자신과 직교한다는 것을 포함하므로 $\mathsf{M}y'' = F(y, y')$과 같다. 뉴턴 방정식의 해는 뉴턴 방정식과 상태공간의 (1)의 (iii)에 의해 두 번 연속미분가능하다. $m = 0$이면 접공간 (5)에 의해 $T_aM = \{0\}$이므로 (나)는 언제나 성립하고, (1)에 의해 $y' = 0$이므로 $y$는 상수이다. 거꾸로 값이 $M$에 있는 상수 곡선은 (가)와 (나)를 만족한다.

**(4)** (가)와 (나)는 $t$마다의 조건이고 $F$는 시각에 의존하지 않으므로 앞의 두 가지는 정의에서 나온다. $M'$은 매끄러운 다양체의 (2)에 의해 $m$차원 다양체이고, 접공간 (5)에 의해 $a \in M'$이면 $T_aM' = T_aM$이다. 따라서 $M'$에 대한 (나)와 $M$에 대한 (나)는 같은 조건이다.

**(5)** $\psi$는 매끄럽고 접공간 (7)에 의해 정칙 매개 곡면이며, $\psi$의 $u$에서의 접평면은 $T_{\psi(u)}M$과 같다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\psi \circ c$는 두 번 연속미분가능하고 값이 $M$에 있다. (나)는 모든 $t$와 모든 $h \in T_{\psi(c(t))}M$에서 $m_0\langle (\psi \circ c)''(t), h \rangle = 0$이라는 것이고, $m_0 \ne 0$이므로 이것은 $c$가 $\psi$의 측지선이라는 정의와 같다.
:::

## 예시와 반례

:::example[원 위를 도는 자유로운 질점]
$N = 2$, $\mathsf{M} = m_0I_2$, $F = 0$이고 $M$이 반지름이 $a$이고 중심이 원점인 원이라 합시다. $y(t) = (a\cos\omega t, a\sin\omega t)$는 $y'' = -\omega^2y$를 만족하고, $y(t)$는 $y(t)$에서의 접선 방향과 직교하므로 $M$에 매인 운동입니다. 구속력은 $-m_0\omega^2y$로, 크기가 $m_0a\omega^2$이고 원의 중심을 향합니다. 주어진 힘은 $0$인데도 가속도가 $0$이 아닌 것은 구속력 때문입니다.
:::

:::counterexample[빠르기가 변하는 원운동]
위의 $M$과 $F = 0$에서 $y(t) = (a\cos t^2, a\sin t^2)$는 값이 모두 $M$에 있지만 매인 운동이 아닙니다. $\lVert y'(t) \rVert = 2a|t|$가 일정하지 않으므로 $W = 0$으로 둔 (2)에 어긋납니다. 어느 곡선이든 $\mathsf{M}y'' - F$를 "구속력"이라 부르면 뉴턴 방정식을 만족하는 것처럼 적을 수 있습니다. 정의의 내용은 그 벡터가 접공간에 수직이라는 데 있습니다.
:::

:::counterexample[접공간에 수직인 것과 자리벡터의 방향인 것]
구속력은 중심을 향하는 힘이라고 외우기 쉽지만, 그것은 원과 구면에서의 일입니다. $M = \{x \in \mathbb{R}^2 : x_2 = 1\}$이고 $\mathsf{M} = I_2$, $F(a, b) = (0, -1)$이면 $y(t) = (t, 1)$은 $y'' = 0$이고 구속력은 $(0, 1)$입니다. 접공간 $\{(s, 0) : s \in \mathbb{R}\}$에 수직이지만, $t \ne 0$이면 자리 $(t, 1)$의 방향이 아닙니다.
:::

## 확인 질문

:::check[$\mathsf{M}$이 $m_0I_N$이 아닐 때, 매인 운동의 가속도의 접공간 방향의 몫은 힘의 접공간 방향의 몫으로 정해지는가?]
접공간에 수직인 것은 $y''$에 관한 벡터가 아니라 $\mathsf{M}y'' - F$입니다. $F = 0$이라도 $\mathsf{M}y''$이 접공간에 수직이라는 것이고, $y''$ 자신은 수직이 아닐 수 있습니다. 질량이 서로 다른 두 질점이 막대로 이어진 경우처럼 $\mathsf{M}$이 상수배가 아니면, 표준내적으로 본 측지선과 매인 운동은 일반적으로 다릅니다.
:::

:::check[매인 운동의 처음 상태로 $a \in M$과 임의의 $b \in \mathbb{R}^N$을 줄 수 있는가?]
없습니다. (1)에 의해 처음 속도는 $T_aM$에 들어야 합니다. 원에 매인 질점에게 반지름 방향의 처음 속도를 주면 그 곡선은 처음 순간부터 원을 벗어납니다.
:::

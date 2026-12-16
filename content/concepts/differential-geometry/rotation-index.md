---
title: 회전 지수
title_en: Rotation Index
aliases: [접선의 회전 지수, 회전수, rotation index, tangent winding number, turning number]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ² 의 연속미분가능한 L-주기 정칙 곡선에서 각 함수가 한 주기 동안 늘어나는 양은 2π 의 정수배이고, 그 정수는 시작 시각과 각 함수에 따라 달라지지 않는다. 이 정수를 회전 지수라 한다. 곡선이 2번 연속미분가능하면 회전 지수의 2π 배는 한 주기에서 속력과 부호 곡률의 곱의 적분이다. 방향을 뒤집거나 거울에 비추면 회전 지수의 부호가 바뀌고, 부호 곡률이 늘 양수이면 회전 지수는 1 이상이다."
requires: [interval, intermediate-value-theorem, circle-curve, real-number-arithmetic, mathematical-induction, real-function-space, cosine-and-sine, periodicity-of-trigonometric-functions, continuous-function, connected-subsets-of-reals, circle-from-interval, covering-map, exponential-covering-of-circle, winding-number, modulus-of-complex-number, complex-field, oriented-integral, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, periodic-curve, rigid-motion-of-rn, orthogonal-matrices-2x2, plane-and-complex-plane, signed-curvature, angle-function-of-plane-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, p.57–58, plane-curves.tex:175–237; A Definitions, p.54, plane-curves.tex:35–36; 3 Curvature, F Convex curves, Proposition 3.17, p.33, curve-curvature-new.tex:278–291"
    checked: original
    note: "출처는 매끄러운 단위 속력 평면 곡선의 전부호곡률 Ψ(γ) = ∫k ds 를 정의하고, 정의역이 [a, b] 이면 Ψ(γ) = θ(b) − θ(a)(θ 는 continuous argument)라고 적으며(p.57), Proposition 6.5 에서 단순 닫힌 매끄러운 곡선의 전부호곡률이 ±2π 라고 진술한다(p.58). 출처는 이 수를 전부호곡률 Ψ 로 말한다. 이 항목의 회전 지수는 L-주기 정칙 곡선의 각 함수가 한 주기에 늘어나는 양을 2π 로 나눈 정수이고, (4)에 의해 단위 속력이면 한 주기에서의 출처의 전부호곡률을 2π 로 나눈 값이다. 출처가 'If we reverse the parametrization of the curve or change the orientation of the plane, then the signed curvature changes its sign'(p.54, plane-curves.tex:35–36)이라 적은 것에 맞추어, (6)은 회전 지수가 그때 부호를 바꾼다는 것을 진술한다. 확인 질문 '부호 곡률이 늘 양수인 $2$번 연속미분가능한 $L$-주기 정칙 곡선의 회전 지수가 $1$이면, 각 함수 $\\theta$에 대해 무엇을 말할 수 있는가?'의 결론은 출처 Proposition 3.17(p.33)이 닫힌 볼록 곡선의 tangent indicatrix 가 단조인 사상이라고 진술하는 것과 닮았다. 출처의 가정은 곡선의 볼록성이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 사상 $\varpi$, 원 $\mathbb{T}$와 함수 $e : \mathbb{R} \to \mathbb{T}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이고, 정칙 곡선, 속력과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 각 함수는 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 것이다. 감는 수 $W(\cdot, \cdot)$는 [[winding-number|감는 수]]의 것이고, 가역 다시 매기기와 방향은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 방향 있는 적분은 [[oriented-integral|방향 있는 적분]]의 것이다.

아래에서 $L$은 양의 실수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 $L$-주기 정칙 곡선이다.

**회전 지수.** 아래 (1)에 의해, $\gamma$의 각 함수 $\theta : \mathbb{R} \to \mathbb{R}$와 실수 $t$에 대하여 $\theta(t + L) - \theta(t) = 2\pi m$인 정수 $m$이 있고, 이 $m$은 $t$에도 $\theta$에도 따르지 않는다. 이 정수 $m$을 **주기 $L$에 대한 $\gamma$의 회전 지수**(rotation index)라 한다. 주기를 밝힐 필요가 없으면 $\gamma$의 회전 지수라고만 한다. 회전 지수에는 기호를 두지 않는다.

다음이 성립한다.

1. (잘 정의된다) $\theta$가 $\gamma$의 각 함수라 하자.
   - (i) 정수 $m$이 있어 모든 실수 $t$에서 $\theta(t + L) - \theta(t) = 2\pi m$이다.
   - (ii) $\hat\theta$가 $\gamma$의 다른 각 함수이면 모든 실수 $t$에서 $\hat\theta(t + L) - \hat\theta(t) = \theta(t + L) - \theta(t)$이다.
   - (iii) $m$이 $\gamma$의 회전 지수이면 모든 실수 $t$와 모든 정수 $j$에서 $\theta(t + jL) = \theta(t) + 2\pi jm$이다.
2. (한 주기로 제한한 곡선) $a$가 실수이고 $\varphi$가 정칙 곡선 $\gamma|_{[a, a + L]}$의 각 함수이면 $\varphi(a + L) - \varphi(a) = 2\pi m$이다. 여기서 $m$은 $\gamma$의 회전 지수이다.
3. (감는 수) $a$가 실수라 하자. $x \in [0, 1]$에서의 값이 각각
   $$
   \begin{aligned}
   \lambda_a(x) &= \varpi\bigl(\mathbf{t}_\gamma(a + xL)\bigr), \\
   \mu_a(x) &= \varpi\bigl(\gamma'(a + xL)\bigr)
   \end{aligned}
   $$
   인 함수 $\lambda_a : [0, 1] \to \mathbb{T}$, $\mu_a : [0, 1] \to \mathbb{C}$는 $\lambda_a(0) = \lambda_a(1)$, $\mu_a(0) = \mu_a(1)$인 연속 경로이고, $0$은 $\mu_a$의 상에 들지 않으며, $W(\lambda_a, 0) = W(\mu_a, 0) = m$이다.
4. (적분 꼴) $\gamma$가 $2$번 연속미분가능하면 모든 실수 $a$에서
   $$
   2\pi m = \int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma
   $$
   이다.
5. (주기의 배수) $j$가 자연수이면 $\gamma$는 $jL$-주기 정칙 곡선이고, 주기 $jL$에 대한 $\gamma$의 회전 지수는 $jm$이다.
6. (다시 매기기와 강체 운동)
   - (i) $L'$이 양의 실수이고 $h : \mathbb{R} \to \mathbb{R}$가 $1$번 연속미분가능한 가역 다시 매기기라 하자. 모든 실수 $t$에서 $h(t + L') = h(t) + L$이면 $h$는 방향을 지키고, $\gamma \circ h$는 연속미분가능한 $L'$-주기 정칙 곡선이며 주기 $L'$에 대한 회전 지수는 $m$이다. 모든 실수 $t$에서 $h(t + L') = h(t) - L$이면 $h$는 방향을 뒤집고, $\gamma \circ h$는 연속미분가능한 $L'$-주기 정칙 곡선이며 주기 $L'$에 대한 회전 지수는 $-m$이다.
   - (ii) 특히 실수 $c$에 대하여 $t$에서의 값이 $\gamma(t + c)$인 곡선의 주기 $L$에 대한 회전 지수는 $m$이고, $\gamma(-t)$인 곡선의 주기 $L$에 대한 회전 지수는 $-m$이며, 양수 $c$에 대하여 $\gamma(ct)$인 곡선의 주기 $L/c$에 대한 회전 지수는 $m$이다.
   - (iii) $f$가 직교행렬 부분이 $Q$인 강체 운동이면 $f \circ \gamma$는 연속미분가능한 $L$-주기 정칙 곡선이고, 주기 $L$에 대한 회전 지수는 $(\det Q)\,m$이다.
7. (부호 곡률의 부호) $\gamma$가 $2$번 연속미분가능하다고 하자. 모든 실수 $t$에서 $0 < k_\gamma(t)$이면 $1 \le m$이고, 모든 $t$에서 $k_\gamma(t) < 0$이면 $m \le -1$이다. 모든 $t$에서 $0 \le k_\gamma(t)$이면 $0 \le m$이고, 모든 $t$에서 $k_\gamma(t) \le 0$이면 $m \le 0$이다.

(2)–(7)에서 $m$은 주기 $L$에 대한 $\gamma$의 회전 지수이다.
:::

:::english
Let $L > 0$ and $\gamma : \mathbb{R} \to \mathbb{R}^2$ a continuously differentiable $L$-periodic regular curve. For any angle function $\theta$ of $\gamma$ there is an integer $m$ with $\theta(t + L) - \theta(t) = 2\pi m$ for all $t$, and $m$ depends neither on $t$ nor on $\theta$. It is called the **rotation index** of $\gamma$ with respect to the period $L$; no symbol is used for it.

1. It is well defined, and $\theta(t + jL) = \theta(t) + 2\pi jm$ for all integers $j$.
2. For any angle function $\varphi$ of the restriction to $[a, a + L]$, $\varphi(a + L) - \varphi(a) = 2\pi m$.
3. The closed paths $\lambda_a(x) = \varpi(\mathbf{t}_\gamma(a + xL))$ and $\mu_a(x) = \varpi(\gamma'(a + xL))$ on $[0, 1]$ have winding number $m$ about $0$.
4. If $\gamma$ is twice continuously differentiable, $2\pi m = \int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma$ for every $a$.
5. With respect to the period $jL$ the rotation index is $jm$.
6. An invertible continuously differentiable reparametrization $h$ with $h(t + L') = h(t) + L$ preserves orientation and keeps the index $m$ (for the period $L'$); one with $h(t + L') = h(t) - L$ reverses orientation and gives $-m$. In particular shifting keeps $m$, $t \mapsto \gamma(-t)$ gives $-m$, $t \mapsto \gamma(ct)$ ($c > 0$) keeps $m$ for the period $L/c$; a rigid motion with orthogonal part $Q$ multiplies the index by $\det Q$.
7. If $\gamma$ is twice continuously differentiable and $k_\gamma > 0$ everywhere, then $m \ge 1$; if $k_\gamma < 0$ everywhere, then $m \le -1$; $k_\gamma \ge 0$ gives $m \ge 0$ and $k_\gamma \le 0$ gives $m \le 0$.
:::

## 직관

같은 길을 되풀이해 도는 곡선을 한 주기 동안 따라가면 진행 방향은 처음 방향으로 돌아옵니다. 그 사이에 방향이 시계 반대 방향으로 모두 몇 바퀴를 돌았는지를 센 것이 회전 지수입니다. 각 함수는 끊기지 않게 이어 붙인 각이므로, 한 주기 뒤의 각과 처음 각의 차가 $2\pi$의 몇 배인지가 그 바퀴 수입니다. 시계 방향으로 돈 바퀴는 음수로 셉니다.

이 수는 어디서 세기 시작하든 같습니다. 시작 시각을 바꾸면 각의 차는 연속으로 변해야 하는데 $2\pi$의 정수배로만 변할 수 있으므로 바뀔 수 없기 때문입니다((1)). 같은 까닭으로 각 함수를 어떻게 골라도 같습니다. 단위 접벡터의 끝을 원 $\mathbb{T}$ 위에 찍으면 한 주기 동안 원 위의 닫힌 경로를 그리고, 회전 지수는 그 경로가 원점을 감는 수입니다((3)).

부호 곡률은 단위 길이당 방향이 도는 각이므로, 한 주기 동안 그것을 길이에 대해 모두 더하면 방향이 돈 전체 각 $2\pi m$이 됩니다((4)). 원을 한 바퀴 도는 곡선은 회전 지수가 $1$이고, 거꾸로 돌면 $-1$, 두 바퀴 돌면 $2$입니다. 이런 예는 [[examples-of-rotation-index|회전 지수의 예]]에서 계산합니다.

## 증명

:::proof
"각 함수 (n)"은 [[angle-function-of-plane-curve|평면 곡선의 각 함수]], "주기 (n)"은 [[periodic-curve|주기 곡선]], "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호이다. 각 함수 (2)의 (i)에 의해 $\gamma$에는 각 함수가 있다.

**(1)의 (i).** 주기 (2)에 의해 $\mathbf{t}_\gamma$는 $L$-주기 곡선이므로 모든 $t$에서
$$
\begin{aligned}
&\bigl(\cos\theta(t + L), \sin\theta(t + L)\bigr) \\
&\quad = \mathbf{t}_\gamma(t + L) = \mathbf{t}_\gamma(t) \\
&\quad = \bigl(\cos\theta(t), \sin\theta(t)\bigr)
\end{aligned}
$$
이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\theta(t + L) - \theta(t) \in 2\pi\mathbb{Z}$이다. $t$에서의 값이 $g(t) = (\theta(t + L) - \theta(t))/(2\pi)$인 함수 $g : \mathbb{R} \to \mathbb{R}$는 연속이고 값이 모두 정수이다. [[connected-subsets-of-reals|ℝ 의 연결 부분집합]]의 (3)에 의해 $\mathbb{R}$은 연결공간이므로, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (i)에 의해 $g$는 상수함수이다. 그 값을 $m$이라 하면 된다.

**(1)의 (ii).** 각 함수 (2)의 (ii)에 의해 정수 $n$이 있어 $\hat\theta = \theta + 2\pi n$이므로 $\hat\theta(t + L) - \hat\theta(t) = \theta(t + L) - \theta(t)$이다. (i)과 (ii)에 의해 회전 지수가 정해진다.

**(1)의 (iii).** $j \ge 0$이면 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로, $\theta(t + (j + 1)L) = \theta((t + jL) + L) = \theta(t + jL) + 2\pi m$에서 따른다. $j < 0$이면 $t' = t + jL$에 $-j \ge 0$을 쓰면 $\theta(t) = \theta(t' + (-j)L) = \theta(t') + 2\pi(-j)m$이므로 $\theta(t + jL) = \theta(t) + 2\pi jm$이다.

**(2).** 주기 (3)의 (i)에 의해 $\gamma|_{[a, a+L]}$은 연속미분가능한 정칙 곡선이다. 각 함수 (3)에 의해 $\gamma$의 각 함수 $\theta$로서 $\theta|_{[a, a+L]} = \varphi$인 것이 있고, $\varphi(a + L) - \varphi(a) = \theta(a + L) - \theta(a) = 2\pi m$이다.

**(3).** $\theta$를 $\gamma$의 각 함수라 하자. $x \in [0, 1]$에서의 값이 $\theta(a + xL)/(2\pi)$인 함수는 연속이고, 각 함수 (1)에 의해 $e$와 합성하면 $\lambda_a$이다. 따라서 $\lambda_a$는 연속이고 그 함수는 $\lambda_a$의 들어올림이며, $\mathbf{t}_\gamma$의 $L$-주기성에서 $\lambda_a(0) = \lambda_a(1)$이다. [[winding-number|감는 수]]의 (4)에 의해 $W(\lambda_a, 0) = (\theta(a + L) - \theta(a))/(2\pi) = m$이다.

$\mu_a$는 평면 (3)의 (ii)에 의해 연속이고, 주기 (2)에 의해 $\gamma'$이 $L$-주기이므로 $\mu_a(0) = \mu_a(1)$이다. 평면 (3)의 (i)에 의해 $|\mu_a(x)| = \lVert \gamma'(a + xL) \rVert > 0$이므로 $0$은 $\mu_a$의 상에 들지 않는다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 정의 $\mathbf{t}_\gamma = \lVert \gamma' \rVert^{-1}\gamma'$과 평면 (2)에 의해 $\varpi(\mathbf{t}_\gamma(t)) = \varpi(\gamma'(t)) / |\varpi(\gamma'(t))|$이므로, [[winding-number|감는 수]]의 정의의 $u_{\mu_a, 0}$은 $\lambda_a$이다. 따라서 $W(\mu_a, 0)$은 $\lambda_a$의 들어올림의 끝값의 차, 곧 $m$이다.

**(4).** 각 함수 (4)의 (iii)을 $t_0 = a$, $t = a + L$에 쓰면 $\int_a^{a+L} \lVert \gamma' \rVert\, k_\gamma = \theta(a + L) - \theta(a) = 2\pi m$이다.

**(5).** 주기 (1)의 (ii)에 의해 $\gamma$는 $jL$-주기 곡선이고, (1)의 (iii)에 의해 $\theta(t + jL) - \theta(t) = 2\pi(jm)$이다.

**(6)의 (i).** [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (7)에 의해 $h$의 도함수는 모든 점에서 양수이거나 모든 점에서 음수이고, 뒤의 경우 $h$는 순감소이다. $h(t + L') = h(t) + L$이면 $h(t) < h(t + L')$이므로 $h$는 순감소가 아니고, 따라서 모든 점에서 $0 < h'$, 곧 $h$는 방향을 지킨다. $h(t + L') = h(t) - L$이면 같은 논법으로 모든 점에서 $h' < 0$, 곧 $h$는 방향을 뒤집는다. 두 경우 모두 주기 (5)의 (i), (ii)에 의해 $\gamma \circ h$는 연속미분가능한 $L'$-주기 정칙 곡선이다. 방향을 지키면 각 함수 (7)의 (i)에 의해 $\theta \circ h$가 $\gamma \circ h$의 각 함수이고
$$
\begin{aligned}
&\theta(h(t + L')) - \theta(h(t)) \\
&\quad = \theta(h(t) + L) - \theta(h(t)) \\
&\quad = 2\pi m
\end{aligned}
$$
이다. 방향을 뒤집으면 $\theta \circ h + \pi$가 각 함수이고, 그 차는 $\theta(h(t) - L) - \theta(h(t)) = -2\pi m$이다((1)의 (iii)에서 $j = -1$).

**(6)의 (ii).** $t$에서의 값이 $t + c$, $-t$, $ct$인 함수 $h$는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (1)의 둘째 문장에 의해 $1$번 연속미분가능한 가역 다시 매기기이고(도함수가 각각 $1$, $-1$, $c$이고 상이 $\mathbb{R}$), 각각 $h(t + L) = h(t) + L$, $h(t + L) = h(t) - L$, $h(t + L/c) = h(t) + L$이다. (i)을 쓴다.

**(6)의 (iii).** [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (i), (ii)에 의해 $f \circ \gamma$는 연속미분가능한 정칙 곡선이고, 모든 $t$에서 $f(\gamma(t + L)) = f(\gamma(t))$이므로 $L$-주기 곡선이다. 각 함수 (7)의 (ii)의 $\alpha$를 잡으면, $\det Q = 1$일 때 $\theta + \alpha$가 각 함수이므로 한 주기의 증가는 $2\pi m$이고, $\det Q = -1$일 때 $\alpha - \theta$가 각 함수이므로 한 주기의 증가는 $-2\pi m$이다. [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (2)에 의해 $\det Q$는 이 두 값뿐이다.

**(7).** 각 함수 (6)의 (i)에 의해 $0 < k_\gamma$이면 $\theta$는 순증가이므로 $2\pi m = \theta(L) - \theta(0) > 0$이고, 정수이므로 $1 \le m$이다. $k_\gamma < 0$이면 같은 논법으로 $m \le -1$이다. 각 함수 (6)의 (ii)에 의해 $0 \le k_\gamma$이면 $\theta$는 단조증가이므로 $2\pi m = \theta(L) - \theta(0) \ge 0$이고, $k_\gamma \le 0$이면 $m \le 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원을 한 바퀴 도는 곡선]
원 곡선 $\tilde{c}_{p,r}$([[circle-curve|원 곡선]])은 [[periodic-curve|주기 곡선]]의 (7)에 의해 $2\pi$-주기 정칙 곡선이고, [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 예시 '원의 각 함수'에서 $\theta(t) = t + \pi/2$가 각 함수입니다. $\theta(t + 2\pi) - \theta(t) = 2\pi$이므로 주기 $2\pi$에 대한 회전 지수는 $1$입니다. 같은 곡선을 주기 $4\pi$로 보면 (5)에 의해 회전 지수는 $2$입니다. 회전 지수는 곡선만이 아니라 어느 주기로 보는지에 따라 정해지므로 주기를 밝혀 말합니다.
:::

:::counterexample[주기 곡선이 아니면 회전 지수를 말하지 않는다]
곡선 $\gamma(t) = (t, \sin t)$($t \in \mathbb{R}$)는 정칙 곡선이고 $\gamma'(t) = (1, \cos t)$이므로 단위 접벡터는 $2\pi$-주기입니다. 그래서 (1)의 (i)의 계산은 그대로 되어, 각 함수 $\theta$에 대해 $\theta(t + 2\pi) - \theta(t)$는 $t$에 따르지 않는 $2\pi$의 정수배입니다. 그러나 $\gamma(t + 2\pi) = \gamma(t) + (2\pi, 0)$이므로 $\gamma$ 자신은 어떤 양수 $L$에 대해서도 $L$-주기 곡선이 아니고(첫째 성분이 순증가), 이 강의는 이 곡선에 회전 지수를 정하지 않습니다. 회전 지수를 주기 곡선에만 두는 까닭은 6단원의 회전 지수 정리처럼 곡선이 닫혀 있다는 것을 쓰는 결과 때문입니다.
:::

## 확인 질문

:::check[$\gamma$가 $L$-주기 정칙 곡선이고 $2L$도 주기이다. 주기 $2L$에 대한 회전 지수가 $3$일 수 있는가?]
없습니다. 주기 $L$에 대한 회전 지수를 $m$이라 하면 (5)에 의해 주기 $2L$에 대한 회전 지수는 $2m$이고, 짝수입니다. 그래서 주기를 늘려 보면 회전 지수는 그 배수로만 바뀝니다.
:::

:::check[부호 곡률이 늘 양수인 $2$번 연속미분가능한 $L$-주기 정칙 곡선의 회전 지수가 $1$이면, 각 함수 $\theta$에 대해 무엇을 말할 수 있는가?]
각 함수 (6)의 (i)에 의해 $\theta$는 순증가이고, 정의에 의해 모든 $t$에서 $\theta(t + L) = \theta(t) + 2\pi$입니다. 그래서 한 주기 $[a, a + L)$ 동안 $\theta$는 길이 $2\pi$인 구간 $[\theta(a), \theta(a) + 2\pi)$를 한 번씩만 지나고, 단위 접벡터는 그 동안 각 방향을 정확히 한 번씩 가리킵니다. 한 번씩만이라는 것은 $\theta$가 단사라는 것과 [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (1)에서 나오고, 모든 방향을 가리킨다는 것은 [[intermediate-value-theorem|사잇값 정리]]에서 나옵니다.
:::

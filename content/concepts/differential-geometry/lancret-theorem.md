---
title: 랑크레 정리
title_en: Lancret's Theorem
aliases: [기울기가 일정한 곡선, 일정 기울기 곡선, 일반 나선, 열률과 곡률의 비가 일정한 곡선, Lancret theorem, curve of constant slope, generalized helix]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ³ 의 정칙 곡선의 단위 접벡터가 한 단위벡터 w 와 이루는 내적이 일정하면 기울기가 일정하다고 한다. 곡률이 늘 양수인 3번 연속미분가능한 정칙 곡선의 기울기가 일정한 것은 정확히 열률이 곡률의 상수배일 때이다. 그때 주법벡터는 w 에 늘 수직이고 종법벡터와 w 의 내적도 일정하며, 거꾸로 τ = λκ 이면 λ𝐭 + 𝐛 를 정규화한 것이 상수 벡터 w 이다."
requires: [interval, real-valued-function, real-number-arithmetic, square-root-exists, derivative, derivative-and-monotonicity, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, curvature-of-a-curve, cross-product, examples-of-regular-curves, frenet-frame, torsion-of-a-curve, frenet-serret-formulas, torsion-zero-iff-planar, examples-of-frenet-frame]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, D Curves of constant slope, Theorem 5.9, p.50, torsion-new.tex:204–214; Proof-guided exercise 5.10, p.50, torsion-new.tex:216–233; 해답 p.191, sol-new.tex:760–770; B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; Exercise 5.6, p.50, torsion-new.tex:183–185; C Frenet formulas, Exercise 5.3, p.49, torsion-new.tex:159–162"
    checked: original
    note: "출처 5D(p.50)는 smooth 공간 곡선의 velocity vector 가 한 고정된 방향과 일정한 각을 이룰 때 constant slope 를 갖는다고 정의하고, Theorem 5.9 에서 곡률이 늘 양수인 smooth 곡선이 constant slope 를 갖는 것은 정확히 비 τ/κ 가 상수일 때라고 진술한다. 이 항목은 각을 쓰지 않고 단위 접벡터와 단위벡터 w 의 내적이 일정한 것으로 정의하고, 곡선에는 3번 연속미분가능만 묻는다. 출처 Proof-guided exercise 5.10(p.50)의 (a)는 0 이 아닌 고정된 벡터 w 에 ⟨w, t⟩ 가 일정하면 ⟨w, n⟩ = 0 이고 ⟨w, b⟩ 가 일정하며 τ·⟨w, b⟩ − κ·⟨w, t⟩ = 0 이므로 τ/κ 가 일정하다는 길을, (b)는 τ/κ 가 일정하면 w = (τ/κ)·t + b 가 상수 벡터라는 길을 적는다. 이 항목의 (2)와 (3)이 그 두 길이고, (3)은 w 를 정규화해 단위벡터로 둔다. 해답 쪽(p.191)은 (a)에 ⟨w, t⟩² + ⟨w, b⟩² = ⟨w, w⟩ 를 보이고 쓰라고 적는다. 이 항목의 (2)에서는 이 등식으로 ⟨𝐛_γ, w⟩ 가 0 이 아님을 보이고, 그것으로 τ/κ 를 나눗셈으로 얻는다. 출처는 이 정리를 Michel Ange Lancret 가 증명했다고 적는다(p.50). 예시 '나선의 축 방향'은 출처 Exercise 5.1(p.48)의 나선 (a cos t, a sin t, bt) 를, 반례 '모멘트 곡선은 기울기가 일정하지 않다'는 출처 Exercise 5.6(p.50)이 곡률과 열률을 구하라는 moment curve (t, t², t³) 을 다룬다. 확인 질문 '곡률이 늘 양수인 평면 곡선의 축 방향은?'이 쓰는 사실(한 평면 위의 곡선은 열률이 늘 0)은 출처 Exercise 5.3(p.49)이 곡률이 0 이 되지 않는 곡선에서 보이라는 동치의 한 방향이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 존재와 유일성 증명을 통독했다"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 단위벡터는 [[norm-in-inner-product-space|노름]]의 것이다. $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 주법벡터 $\mathbf{n}_\gamma$와 종법벡터 $\mathbf{b}_\gamma$는 [[frenet-frame|프레네 틀]], 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]]의 것이다. 아래에서 $I$는 구간이다.

**기울기가 일정한 곡선.** $\gamma : I \to \mathbb{R}^3$이 $1$번 연속미분가능한 정칙 곡선이라 하자. 단위벡터 $w \in \mathbb{R}^3$와 실수 $\alpha$가 있어 모든 $t \in I$에서
$$
\langle \mathbf{t}_\gamma(t), w \rangle = \alpha
$$
일 때 $\gamma$의 **기울기가 일정하다**(has constant slope)고 한다. 이 $w$를 $\gamma$의 **축 방향**이라 부른다.

다음이 성립한다. 아래에서 $\gamma : I \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$이다.

1. (랑크레 정리) $\gamma$의 기울기가 일정한 것은 정확히 어떤 실수 $\lambda$가 있어 모든 $t \in I$에서 $\tau_\gamma(t) = \lambda\,\kappa_\gamma(t)$일 때이다.
2. (축 방향에서 비로) $w$가 단위벡터이고 $\alpha$가 실수이며 모든 $t \in I$에서 $\langle \mathbf{t}_\gamma(t), w \rangle = \alpha$라 하자. 그러면 모든 $t \in I$에서 $\langle \mathbf{n}_\gamma(t), w \rangle = 0$이고, $0$이 아닌 실수 $\mu$가 있어 모든 $t \in I$에서 $\langle \mathbf{b}_\gamma(t), w \rangle = \mu$이다. 또 $\alpha^2 + \mu^2 = 1$이고, 따라서 $-1 < \alpha < 1$이며, 모든 $t \in I$에서
   $$
   \tau_\gamma(t) = \frac{\alpha}{\mu}\,\kappa_\gamma(t)
   $$
   이다.
3. (비에서 축 방향) $\lambda$가 실수이고 모든 $t \in I$에서 $\tau_\gamma(t) = \lambda\,\kappa_\gamma(t)$라 하자. $m = 1/\sqrt{1 + \lambda^2}$로 두면, $t$에서의 값이 $m\bigl(\lambda\,\mathbf{t}_\gamma(t) + \mathbf{b}_\gamma(t)\bigr)$인 곡선은 값이 하나뿐이다. 그 값을 $w$라 하면 $w$는 단위벡터이고, 모든 $t \in I$에서
   $$
   \begin{aligned}
   \langle \mathbf{t}_\gamma(t), w \rangle &= m\lambda, \\
   \langle \mathbf{n}_\gamma(t), w \rangle &= 0, \\
   \langle \mathbf{b}_\gamma(t), w \rangle &= m
   \end{aligned}
   $$
   이다. 특히 $\gamma$의 기울기는 일정하다.
:::

:::english
Let $I$ be an interval. A once continuously differentiable regular curve $\gamma : I \to \mathbb{R}^3$ **has constant slope** if there are a unit vector $w$ (an axis direction) and a real number $\alpha$ with $\langle \mathbf{t}_\gamma(t), w \rangle = \alpha$ for all $t \in I$. Let $\gamma$ be a 3 times continuously differentiable regular curve with $\kappa_\gamma(t) > 0$ for all $t$.

1. (Lancret's theorem) $\gamma$ has constant slope if and only if $\tau_\gamma = \lambda\kappa_\gamma$ for some real number $\lambda$.
2. (From the axis to the ratio) If $w$ is a unit vector and $\langle \mathbf{t}_\gamma, w \rangle = \alpha$ is constant, then $\langle \mathbf{n}_\gamma, w \rangle = 0$, $\langle \mathbf{b}_\gamma, w \rangle = \mu$ is a nonzero constant, $\alpha^2 + \mu^2 = 1$ (so $-1 < \alpha < 1$), and $\tau_\gamma = (\alpha/\mu)\kappa_\gamma$.
3. (From the ratio to the axis) If $\tau_\gamma = \lambda\kappa_\gamma$ and $m = 1/\sqrt{1 + \lambda^2}$, then $m(\lambda\mathbf{t}_\gamma + \mathbf{b}_\gamma)$ is a constant unit vector $w$, with $\langle \mathbf{t}_\gamma, w \rangle = m\lambda$, $\langle \mathbf{n}_\gamma, w \rangle = 0$ and $\langle \mathbf{b}_\gamma, w \rangle = m$. In particular $\gamma$ has constant slope.
:::

## 직관

원기둥에 감긴 나선은 축과 늘 같은 각을 이루며 올라갑니다. 기울기가 일정한 곡선은 이것을 넓힌 것으로, 단위 접벡터가 한 방향 $w$와 이루는 내적만 일정하면 됩니다. $\langle \gamma', w \rangle = \alpha\lVert \gamma' \rVert$이므로, 이런 곡선은 나아간 길이의 $\alpha$배만큼 늘 $w$ 방향으로 올라갑니다($\alpha$가 음수이면 그만큼 내려갑니다). 계단을 오르듯 같은 기울기로 오르되, 옆으로는 어떻게 돌아도 좋습니다.

정리의 뜻은 이렇습니다. 단위 접벡터가 $w$와 이루는 내적이 일정하면, 단위 접벡터는 $w$ 쪽으로도 그 반대로도 기울지 않으므로 휘는 방향 $\mathbf{n}_\gamma$는 늘 $w$에 수직입니다((2)). 그러면 $w$는 늘 $\mathbf{t}_\gamma$와 $\mathbf{b}_\gamma$가 펼치는 평면 안에 있고, 그 평면 안에서 $w$가 차지하는 자리가 변하지 않아야 하므로 $\mathbf{t}_\gamma$가 도는 빠르기(곡률)와 $\mathbf{b}_\gamma$가 도는 빠르기(열률)의 비가 일정해야 합니다. 거꾸로 비가 일정하면 $\lambda\mathbf{t}_\gamma + \mathbf{b}_\gamma$에서 두 회전이 서로 지워져 이 벡터가 움직이지 않습니다((3)).

곡률이 늘 양수인 한 평면 위의 곡선은 열률이 $0$이므로([[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]의 (1)) $\lambda = 0$인 경우이고, 축 방향은 그 평면에 수직인 종법벡터입니다. 곡률과 열률이 모두 상수이면 비도 상수이므로, 나선은 기울기가 일정합니다. 그러나 기울기가 일정한 곡선의 곡률과 열률이 상수일 필요는 없습니다(아래 예시).

## 증명

:::idea
(2)는 $\langle \mathbf{t}_\gamma, w \rangle$, $\langle \mathbf{n}_\gamma, w \rangle$, $\langle \mathbf{b}_\gamma, w \rangle$를 차례로 미분해 프레네–세레 공식에 넣는다. $\langle \mathbf{b}_\gamma, w \rangle$가 $0$이 아니라는 것은 $w$를 프레네 틀로 펼쳐 얻는 $\alpha^2 + \mu^2 = 1$에서 나온다. (3)은 $\lambda\mathbf{t}_\gamma + \mathbf{b}_\gamma$를 미분하면 $0$이 된다는 것이다. (1)은 (2)와 (3)을 합친 것이다.
:::

:::hint
(2)에서 $\mu = 0$이라고 해 보세요. $\tau_\gamma\mu = \kappa_\gamma\alpha$에서 $\alpha = 0$이 되고, $\alpha^2 + \mu^2 = 1$과 어긋납니다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호, "틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "공식 (n)"은 [[frenet-serret-formulas|프레네–세레 공식]]의 번호이다. 이 증명에서 $v(t) = \lVert \gamma'(t) \rVert$로 쓴다(이 증명 안에서만 쓰는 글자이다). [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해 모든 $t$에서 $0 < v(t)$이므로 $0 < v(t)\kappa_\gamma(t)$이다.

*미분하는 방법.* 곡선 (2)의 (i)에 의해 값이 $w$인 상수 곡선은 모든 $k$에서 $k$번 연속미분가능하고, 그 성분 함수는 상수함수이므로 [[derivative|미분]]의 (1)에 의해 그 도함수는 늘 $0_{\mathbb{R}^3}$이다. 틀 (3)에 의해 $\mathbf{t}_\gamma$는 $2$번, $\mathbf{n}_\gamma$와 $\mathbf{b}_\gamma$는 $1$번 연속미분가능하다. 따라서 $\mathbf{x}$가 $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$ 가운데 하나이면 곡선 (2)의 (ii), (iv)에 의해 실함수 $\langle \mathbf{x}, w \rangle$는 미분가능하고 그 도함수는 $\langle \mathbf{x}', w \rangle$이다.

**(2).** 실함수 $\langle \mathbf{t}_\gamma, w \rangle$는 값이 늘 $\alpha$인 상수함수이므로 [[derivative|미분]]의 (1)에 의해 도함수가 늘 $0$이다. 위와 공식 (1)에 의해 모든 $t$에서
$$
0 = \langle \mathbf{t}_\gamma'(t), w \rangle = v(t)\kappa_\gamma(t)\,\langle \mathbf{n}_\gamma(t), w \rangle
$$
이고, $v(t)\kappa_\gamma(t) \ne 0$이므로 $\langle \mathbf{n}_\gamma(t), w \rangle = 0$이다.

다음으로 실함수 $\langle \mathbf{b}_\gamma, w \rangle$의 도함수는 공식 (1)에 의해 $\langle -v\tau_\gamma\mathbf{n}_\gamma, w \rangle = -v\tau_\gamma\langle \mathbf{n}_\gamma, w \rangle$, 곧 늘 $0$이다. [[derivative-and-monotonicity|도함수와 단조성]]의 (1)에 의해 이 함수는 상수함수이고, 그 값을 $\mu$라 하자.

틀 (1)의 펼침에 의해 모든 $t$에서
$$
\begin{aligned}
w &= \langle w, \mathbf{t}_\gamma(t) \rangle\,\mathbf{t}_\gamma(t) \\
&\quad + \langle w, \mathbf{n}_\gamma(t) \rangle\,\mathbf{n}_\gamma(t) \\
&\quad + \langle w, \mathbf{b}_\gamma(t) \rangle\,\mathbf{b}_\gamma(t) \\
&= \alpha\,\mathbf{t}_\gamma(t) + \mu\,\mathbf{b}_\gamma(t)
\end{aligned}
$$
이다. $\mathbf{t}_\gamma(t)$와 $\mathbf{b}_\gamma(t)$는 서로 수직인 단위벡터이므로(틀 (1)) [[inner-product-space|내적공간]]의 선형성에 의해 $1 = \langle w, w \rangle = \alpha^2 + \mu^2$이다.

실함수 $\langle \mathbf{n}_\gamma, w \rangle$는 늘 $0$이므로 그 도함수도 늘 $0$이고, 공식 (1)에 의해 모든 $t$에서
$$
\begin{aligned}
0 &= \langle \mathbf{n}_\gamma'(t), w \rangle \\
&= -v(t)\kappa_\gamma(t)\,\alpha + v(t)\tau_\gamma(t)\,\mu
\end{aligned}
$$
이다. $v(t) > 0$으로 나누면 $\tau_\gamma(t)\,\mu = \kappa_\gamma(t)\,\alpha$이다. $\mu = 0$이면 이 식에서 $\kappa_\gamma(t)\alpha = 0$이고 $\kappa_\gamma(t) > 0$이므로 $\alpha = 0$이 되어 $\alpha^2 + \mu^2 = 0 \ne 1$이다. 따라서 $\mu \ne 0$이고, 양변을 $\mu$로 나누면 $\tau_\gamma(t) = (\alpha/\mu)\kappa_\gamma(t)$이다. 또 $\alpha^2 = 1 - \mu^2 < 1$이므로 $-1 < \alpha < 1$이다.

**(3).** $\lambda^2 \ge 0$이므로 $1 + \lambda^2 > 0$이고 $m$은 양수이다. 곡선 (2)의 (i)에 의해 $\mathbf{z} = m(\lambda\mathbf{t}_\gamma + \mathbf{b}_\gamma)$는 $1$번 연속미분가능하고(글자 $\mathbf{z}$는 이 문단에서만 쓴다), 곡선 (2)의 (iv)와 공식 (1)에 의해 모든 $t$에서
$$
\begin{aligned}
\mathbf{z}'(t) &= m\bigl(\lambda v\kappa_\gamma\,\mathbf{n}_\gamma - v\tau_\gamma\,\mathbf{n}_\gamma\bigr)(t) \\
&= m\,v(t)\bigl(\lambda\kappa_\gamma(t) - \tau_\gamma(t)\bigr)\mathbf{n}_\gamma(t) \\
&= 0_{\mathbb{R}^3}
\end{aligned}
$$
이다. 곡선 (4)의 (i)에 의해 $\mathbf{z}$는 값이 하나뿐인 곡선이고, 그 값을 $w$라 하자. 아무 $t$에서 $w = m\lambda\,\mathbf{t}_\gamma(t) + m\,\mathbf{b}_\gamma(t)$이고 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$가 정규직교 기저이므로(틀 (1)), 내적의 선형성에 의해 $\langle \mathbf{t}_\gamma(t), w \rangle = m\lambda$, $\langle \mathbf{n}_\gamma(t), w \rangle = 0$, $\langle \mathbf{b}_\gamma(t), w \rangle = m$이고
$$
\langle w, w \rangle = m^2\lambda^2 + m^2 = \frac{\lambda^2 + 1}{1 + \lambda^2} = 1
$$
이다. 곧 $w$는 단위벡터이다. 첫째 식에 의해 $\gamma$의 기울기는 일정하다(축 방향 $w$, $\alpha = m\lambda$).

**(1).** $\gamma$의 기울기가 일정하면 정의의 $w$, $\alpha$에 (2)를 써서 $\lambda = \alpha/\mu$를 얻는다. 거꾸로 그런 $\lambda$가 있으면 (3)에 의해 기울기가 일정하다. $\blacksquare$
:::

## 예시와 반례

:::example[나선의 축 방향]
$a > 0$, $c = \sqrt{a^2 + b^2}$인 나선 $\mathfrak{h}_{a,b}$는 [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)에 의해 $\mathbf{t}_{\mathfrak{h}_{a,b}}(t) = c^{-1}(-a\sin t, a\cos t, b)$이므로 $\langle \mathbf{t}_{\mathfrak{h}_{a,b}}(t), e_3 \rangle = b/c$로 일정하고, 기울기가 일정합니다. 곡률과 열률은 $a/c^2$와 $b/c^2$이므로 비는 $\lambda = b/a$입니다. (3)으로 다시 구하면 $m = 1/\sqrt{1 + b^2/a^2} = a/c$이고
$$
\begin{aligned}
&m\bigl(\lambda\,\mathbf{t}_{\mathfrak{h}_{a,b}}(t) + \mathbf{b}_{\mathfrak{h}_{a,b}}(t)\bigr) \\
&\quad = \frac{b}{c^2}(-a\sin t,\ a\cos t,\ b) \\
&\qquad + \frac{a}{c^2}(b\sin t,\ -b\cos t,\ a) \\
&\quad = \Bigl(0,\ 0,\ \frac{b^2 + a^2}{c^2}\Bigr) = e_3
\end{aligned}
$$
로 축 방향은 원기둥의 축 $e_3$이고, $m\lambda = (a/c)(b/a) = b/c$로 위의 내적과 같습니다.
:::

:::example[곡률과 열률이 같은 곡선]
$\gamma(t) = (t,\ t^2,\ \tfrac{2}{3}t^3)$ ($t \in \mathbb{R}$)은 성분이 다항함수이므로 모든 $k$에서 $k$번 연속미분가능하고, $\gamma'(t) = (1, 2t, 2t^2)$, $\gamma''(t) = (0, 2, 4t)$, $\gamma'''(t) = (0, 0, 4)$입니다. $1 + 4t^2 + 4t^4 = (1 + 2t^2)^2$이므로 속력은 $1 + 2t^2$이고, $\gamma'(t) \times \gamma''(t) = (4t^2,\ -4t,\ 2)$의 노름은 $2(1 + 2t^2)$, $\det[\gamma' \; \gamma'' \; \gamma'''] = 8$입니다. [[torsion-of-a-curve|열률]]의 (2), (3)에 의해
$$
\kappa_\gamma(t) = \tau_\gamma(t) = \frac{2}{(1 + 2t^2)^2}
$$
이므로 $\lambda = 1$이고 기울기가 일정합니다. $m = 1/\sqrt{2}$이고, $\mathbf{t}_\gamma = (1, 2t, 2t^2)/(1 + 2t^2)$, $\mathbf{b}_\gamma = (2t^2, -2t, 1)/(1 + 2t^2)$에서 $\mathbf{t}_\gamma + \mathbf{b}_\gamma = (1, 0, 1)$이므로 축 방향은 $w = (1, 0, 1)/\sqrt{2}$이고 $\langle \mathbf{t}_\gamma(t), w \rangle = 1/\sqrt{2}$입니다. 곡률과 열률이 상수가 아니므로 이 곡선은 나선을 다시 매긴 것이 아니지만, 기울기는 일정합니다.
:::

:::counterexample[모멘트 곡선은 기울기가 일정하지 않다]
[[examples-of-frenet-frame|프레네 틀의 예]]의 (3)의 모멘트 곡선 $(t, t^2, t^3)$은 곡률이 늘 양수이고, $t = 0$에서 곡률 $2$, 열률 $3$이므로 비가 $3/2$이며, $t = 1$에서 곡률 $2\sqrt{19}/14^{3/2}$, 열률 $3/19$이므로 비가 $21\sqrt{14}/(19\sqrt{19})$, 곧 약 $0.949$입니다. 비가 일정하지 않으므로 (1)에 의해 이 곡선의 단위 접벡터와 내적이 일정한 단위벡터는 없습니다.
:::

## 역사와 맥락

이 정리는 랑크레(Michel Ange Lancret)의 것으로, 출처는 그의 1802년 논문 「Mémoire sur les courbes à double courbure」를 듭니다.

## 확인 질문

:::check[곡률이 늘 양수인 평면 곡선의 축 방향은?]
한 평면 위에 있는 곡선은 [[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]의 (1)에 의해 열률이 늘 $0$이므로 $\lambda = 0$이고, (3)에서 $m = 1$, $w = \mathbf{b}_\gamma(t)$이며 $\langle \mathbf{t}_\gamma(t), w \rangle = 0$입니다. 곧 종법벡터는 상수이고 단위 접벡터는 늘 그것에 수직입니다. 축 방향이 곡선이 놓인 평면에 수직인 방향인 것입니다.
:::

:::check[(2)에서 $w$를 $-w$로 바꾸면 $\alpha$, $\mu$, 비는 어떻게 되는가?]
$-w$도 단위벡터이고 $\langle \mathbf{t}_\gamma(t), -w \rangle = -\alpha$로 일정하므로 $-w$도 축 방향입니다. 이때 $\mu$는 $-\mu$로 바뀌고 비 $(-\alpha)/(-\mu) = \alpha/\mu$는 그대로입니다. 비 $\lambda$는 곡률과 열률만으로 정해지므로 축 방향을 어느 쪽으로 잡든 같아야 합니다.
:::

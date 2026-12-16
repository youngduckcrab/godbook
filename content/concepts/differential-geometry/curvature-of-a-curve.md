---
title: 곡선의 곡률
title_en: Curvature of a Curve
aliases: [곡률, 곡률 함수, curvature, curvature of a curve]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "γ 가 2번 연속미분가능한 정칙 곡선이면 t 에서의 곡률을 κ_γ(t) = ‖𝐭_γ′(t)‖/‖γ′(t)‖ 로 정의한다. 단위 속력 곡선이면 κ_γ = ‖γ″‖ 이고, 일반 곡선의 곡률은 단위 속력이 되게 다시 매긴 곡선의 가속도의 노름과 같다. 곡률이 0 인 것은 정확히 γ″ 이 γ′ 의 상수배일 때이다. γ 가 k번 연속미분가능하면 κ_γ 는 연속이고 κ_γ² 은 k − 2번 연속미분가능하며, κ_γ 가 어디서나 양수이면 κ_γ 도 k − 2번 연속미분가능하다."
requires: [interval, real-valued-function, real-number-arithmetic, absolute-value, triangle-inequality, power-of-a-real-number, real-power, continuous-function, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, unit-speed-curve-acceleration]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, B Curvature, p.29, curve-curvature-new.tex:32–36; C Tangent indicatrix, p.29–30, curve-curvature-new.tex:55–84; Exercise 3.6, p.30, curve-curvature-new.tex:105–110; Semisolutions 3.6, p.188, sol-new.tex:419–420; 1 Definitions, D Smooth curves, Exercise 1.7, p.13, curves.tex:220–222"
    checked: original
    note: "출처 3장 B Curvature(p.29)는 단위 속력인 smooth 공간 곡선 γ 의 시각 s 에서의 곡률을 가속도의 크기 |γ″(s)| 로 정의하고 κ(s) 또는 κ(s)_γ 로 쓴다. 이 항목의 (2)가 그 정의와 같은 값이다. 출처 C Tangent indicatrix(p.29–30)는 tangent indicatrix tan(t) = γ′(t)/|γ′(t)| 를 정하고, 단위 속력이면 κ(s) = |tan′(s)| = |γ″(s)| 이며 일반 매개화에서는 κ(t) = |tan′(t)|/|γ′(t)| 라고 적는다. 출처는 이 식을 호의 길이 매개화 s(t) 와 s′(t) = |γ′(t)| 로 얻는다. 이 항목은 이 식을 정의로 삼고, 호의 길이로 다시 매긴 곡선의 가속도의 크기와 같다는 것을 (3)으로 증명한다. 출처의 smooth 는 무한 번 미분가능하고 정칙인 것이고 대상은 공간 곡선이지만, 이 항목은 2번 연속미분가능한 정칙 곡선과 아무 n 의 ℝⁿ 에서 정의한다. 출처는 같은 절에서 |tan′| = κ·|γ′| 가 0 이 되지 않으면 tan 이 정칙이라고 적는다. (1)의 (i)의 등식이 그 식이다. 반례 '곡률이 한 점에서만 0 인 곡선'의 곡선 (t, t³) 은 출처 Exercise 1.7(p.13)이 다루는 삼차 포물선 y = x³ 과 같은 대상이다(출처는 smooth 이지만 regular 가 아닌 매개화를 찾으라고 한다). 출처 Exercise 3.6(p.30)은 그래프 y = f(x) 의 곡률이 |f″(x)|/(1 + f′(x)²)^{3/2} 임을 보이라고 하고, 해답 쪽(p.188)은 매개화 t ↦ (t, f(t)) 에 Exercise 3.5(a)를 쓰라고 적는다. 예 '포물선의 꼭대기에서 가장 크게 휜다'의 κ_β(x) = 2/(1 + 4x²)^{3/2} 와 반례 '곡률이 한 점에서만 0 인 곡선'의 κ_γ(t) = 6|t|/(1 + 9t⁴)^{3/2} 는 이 공식에 f(x) = x², f(t) = t³ 을 넣은 값과 같다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 실함수의 연속은 [[continuous-function|연속함수]]의 것이고, 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이고, 단위 속력 곡선과 $s_{\gamma, t_0}$은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 것이다. 아래에서 $I$는 구간이다.

**곡률.** $\gamma : I \to \mathbb{R}^n$이 $2$번 연속미분가능한 정칙 곡선이면 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 연속미분가능한 곡선이므로 도함수 $\mathbf{t}_\gamma'$이 있다. 이때 $t \in I$에서의 값이
$$
\kappa_\gamma(t) = \frac{\lVert \mathbf{t}_\gamma'(t) \rVert}{\lVert \gamma'(t) \rVert}
$$
인 실함수 $\kappa_\gamma : I \to \mathbb{R}$를 $\gamma$의 **곡률**(curvature)이라 하고, $\kappa_\gamma(t)$를 $t$에서의 곡률이라 한다. 분모는 정칙 곡선의 정의에 의해 $0$이 아니다. 기호 $\kappa_\gamma$의 아래첨자는 빼지 않는다.

다음이 성립한다. 아래에서 $\gamma : I \to \mathbb{R}^n$은 $2$번 연속미분가능한 정칙 곡선이다.

1. (기본)
   - (i) 모든 $t \in I$에서 $0 \le \kappa_\gamma(t)$이고 $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$이다.
   - (ii) $I_1$이 구간이고 $I_1 \subseteq I$이면 $\gamma|_{I_1}$는 $2$번 연속미분가능한 정칙 곡선이고 $\kappa_{\gamma|_{I_1}} = \kappa_\gamma|_{I_1}$이다.
2. (단위 속력 곡선) 모든 $t \in I$에서 $\lVert \gamma'(t) \rVert = 1$이면, 모든 $t \in I$에서 $\mathbf{t}_\gamma'(t) = \gamma''(t)$이고 $\kappa_\gamma(t) = \lVert \gamma''(t) \rVert$이다.
3. (단위 속력이 되게 다시 매긴 곡선) $K$가 구간이고 $g : K \to I$가 $2$번 연속미분가능한 가역 다시 매기기이며 $\eta = \gamma \circ g$가 단위 속력 곡선이라 하자. 그러면 $\eta$는 $2$번 연속미분가능한 정칙 곡선이고, 모든 $u \in K$에서
   $$
   \kappa_\gamma(g(u)) = \lVert \eta''(u) \rVert = \kappa_\eta(u)
   $$
   이다. 특히 $t_0 \in I$이고 $\beta = \gamma \circ s_{\gamma, t_0}^{-1}$이 $\gamma$를 $t_0$에서 호의 길이로 다시 매긴 곡선이면, 모든 $t \in I$에서 $\kappa_\gamma(t) = \lVert \beta''(s_{\gamma, t_0}(t)) \rVert$이다.
4. (곡률이 $0$인 점) $t \in I$에 대하여 다음 셋은 서로 같다.
   - (가) $\kappa_\gamma(t) = 0$이다.
   - (나) $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$이다.
   - (다) 어떤 실수 $\lambda$에 대해 $\gamma''(t) = \lambda\,\gamma'(t)$이다.
5. (연속과 차수) $2 \le k$이고 $\gamma$가 $k$번 연속미분가능하다고 하자.
   - (i) $t$에서의 값이 $\kappa_\gamma(t)^2$인 실함수 $I \to \mathbb{R}$는 $k - 2$번 연속미분가능하고, 모든 $t \in I$에서
     $$
     \kappa_\gamma(t)^2 = \frac{\langle \mathbf{t}_\gamma'(t), \mathbf{t}_\gamma'(t) \rangle}{\langle \gamma'(t), \gamma'(t) \rangle}
     $$
     이다.
   - (ii) $\kappa_\gamma$는 연속함수이다.
   - (iii) 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$이면 $\kappa_\gamma$는 $k - 2$번 연속미분가능하다.
:::

:::english
Let $I$ be an interval and give $\mathbb{R}^n$ the standard inner product and norm.

**Curvature.** If $\gamma : I \to \mathbb{R}^n$ is a twice continuously differentiable regular curve, its unit tangent $\mathbf{t}_\gamma$ is continuously differentiable, and the **curvature** of $\gamma$ is the real function $\kappa_\gamma(t) = \lVert \mathbf{t}_\gamma'(t) \rVert / \lVert \gamma'(t) \rVert$. The subscript of $\kappa_\gamma$ is never dropped.

Let $\gamma$ be a twice continuously differentiable regular curve.

1. (Basics) $\kappa_\gamma \ge 0$ and $\lVert \mathbf{t}_\gamma' \rVert = \lVert \gamma' \rVert \kappa_\gamma$; restricting to a subinterval restricts the curvature.
2. (Unit speed) If $\lVert \gamma' \rVert = 1$, then $\mathbf{t}_\gamma' = \gamma''$ and $\kappa_\gamma = \lVert \gamma'' \rVert$.
3. (Unit-speed reparametrizations) If $g$ is a twice continuously differentiable invertible reparametrization and $\eta = \gamma \circ g$ has unit speed, then $\kappa_\gamma(g(u)) = \lVert \eta''(u) \rVert = \kappa_\eta(u)$; in particular for the arc length reparametrization $\beta$, $\kappa_\gamma(t) = \lVert \beta''(s_{\gamma, t_0}(t)) \rVert$.
4. (Zero curvature) $\kappa_\gamma(t) = 0$ if and only if $\mathbf{t}_\gamma'(t) = 0$, if and only if $\gamma''(t)$ is a multiple of $\gamma'(t)$.
5. (Continuity and order) If $\gamma$ is $k \ge 2$ times continuously differentiable, then $\kappa_\gamma^2 = \langle \mathbf{t}_\gamma', \mathbf{t}_\gamma' \rangle / \langle \gamma', \gamma' \rangle$ is $k - 2$ times continuously differentiable, $\kappa_\gamma$ is continuous, and if $\kappa_\gamma > 0$ everywhere then $\kappa_\gamma$ is $k - 2$ times continuously differentiable.
:::

## 직관

곡선을 따라 움직이는 점의 진행 방향은 단위 접벡터 $\mathbf{t}_\gamma$입니다. 곡률은 그 방향이 얼마나 빨리 바뀌는지를 잽니다. 다만 같은 길을 두 배 빠르게 지나면 $\mathbf{t}_\gamma$도 두 배 빠르게 바뀌므로, 시간에 대한 변화율 $\lVert \mathbf{t}_\gamma' \rVert$를 그대로 쓰면 지나는 빠르기에 따라 값이 달라집니다. 그래서 속력 $\lVert \gamma' \rVert$로 나누어 "길이 한 단위를 지나는 동안 방향이 바뀌는 양"으로 만든 것이 곡률입니다. 속력이 늘 $1$이면 나눌 것이 없고 곡률은 가속도의 크기 $\lVert \gamma'' \rVert$입니다.

직선을 따라가면 방향이 바뀌지 않으므로 곡률은 $0$입니다. 거꾸로 한 점에서 곡률이 $0$이라는 것은 그 순간 가속도가 속도의 상수배(영벡터도 포함)라는 것, 곧 점이 빨라지거나 느려질 뿐 옆으로 휘지 않는다는 것입니다((4)). $\gamma$가 $3$번 연속미분가능하면 곡률의 제곱은 언제나 미분할 수 있지만, 곡률이 $0$인 점에서는 곡률 자체를 미분할 수 없을 수 있습니다((5)와 아래 반례).

## 증명

:::idea
(1)과 (4)는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (ii)의 식 $\mathbf{t}_\gamma' = (\gamma'' - \langle \mathbf{t}_\gamma, \gamma'' \rangle \mathbf{t}_\gamma)/\lVert \gamma' \rVert$에서 나온다. (2)와 (3)은 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (1), (2)를 정의에 맞춰 읽은 것이다. (5)는 $\kappa_\gamma^2$을 내적과 역수의 곱으로 쓰고 차수의 규칙을 쓴다. $\kappa_\gamma$의 연속은 $0 \le a$, $0 \le b$이면 $(a - b)^2 \le |a^2 - b^2|$이라는 부등식으로 $\kappa_\gamma^2$의 연속에서 얻는다.
:::

:::hint
(5)의 (ii): $\kappa_\gamma(s)$와 $\kappa_\gamma(t)$가 $\varepsilon$ 이상 떨어져 있으면 $\kappa_\gamma(s)^2$과 $\kappa_\gamma(t)^2$은 $\varepsilon^2$ 이상 떨어져 있다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호이고, "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호이며, "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다. 이 증명에서 $v(t) = \lVert \gamma'(t) \rVert$로 쓴다(이 증명 안에서만 쓰는 글자이다). 정칙 (1)의 (i)에 의해 모든 $t$에서 $0 < v(t)$이다.

**(1).** (i) [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 \le \lVert \mathbf{t}_\gamma'(t) \rVert$이고 $0 < v(t)$이므로 그 몫은 $0$ 이상이다. 정의의 양변에 $v(t)$를 곱하면 둘째 식이다.

(ii) 정칙 (1)의 (ii)에 의해 $\gamma|_{I_1}$는 $2$번 연속미분가능한 정칙 곡선이고 $\mathbf{t}_{\gamma|_{I_1}} = \mathbf{t}_\gamma|_{I_1}$이다. 곡선 (1)의 (iv)에 의해 $(\gamma|_{I_1})' = \gamma'|_{I_1}$이고, 같은 번호를 $1$번 연속미분가능한 곡선 $\mathbf{t}_\gamma$에 쓰면 $(\mathbf{t}_\gamma|_{I_1})' = \mathbf{t}_\gamma'|_{I_1}$이다. 따라서 $t \in I_1$에서 두 곡률은 같은 몫이다.

**(2).** [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (1)의 (ii)를 $\beta = \gamma$, 그 항목의 구간을 $I$로 쓰면 모든 $t$에서 $\gamma''(t) = \mathbf{t}_\gamma'(t)$이다. $v(t) = 1$이므로 $\kappa_\gamma(t) = \lVert \gamma''(t) \rVert$이다.

**(3).** [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (2)를 $k = 2$로 쓰면 $\eta$는 $2$번 연속미분가능한 정칙 곡선이고, $u \in K$, $t = g(u)$에서 $\lVert \eta''(u) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert / v(t) = \kappa_\gamma(t)$이다. $\eta$는 단위 속력이므로 이 항목의 (2)를 $\eta$에 쓰면 $\kappa_\eta(u) = \lVert \eta''(u) \rVert$이다. 마지막 문장은 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (3)에 의해 $g = s_{\gamma, t_0}^{-1}$이 (2)의 조건을 만족하는 경우이다. $t \in I$이면 $u = s_{\gamma, t_0}(t)$에서 $g(u) = t$이다.

**(4).** (가)와 (나): $v(t) > 0$이므로 $\kappa_\gamma(t) = 0$인 것은 정확히 $\lVert \mathbf{t}_\gamma'(t) \rVert = 0$일 때이고, [[norm-in-inner-product-space|노름]]의 (1)에 의해 정확히 $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$일 때이다.

(나)와 (다): $c = \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle$로 두면 정칙 (2)의 (ii)에 의해 $\mathbf{t}_\gamma'(t) = v(t)^{-1}\bigl(\gamma''(t) - c\,\mathbf{t}_\gamma(t)\bigr)$이다. $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$이면 $v(t)^{-1} \ne 0$이므로 $\gamma''(t) = c\,\mathbf{t}_\gamma(t) = \bigl(c\,v(t)^{-1}\bigr)\gamma'(t)$이고, $\lambda = c\,v(t)^{-1}$로 두면 (다)이다. 거꾸로 $\gamma''(t) = \lambda\gamma'(t)$이면 정칙 (1)의 (i)에 의해 $\gamma''(t) = \lambda v(t)\,\mathbf{t}_\gamma(t)$이고, $\lVert \mathbf{t}_\gamma(t) \rVert = 1$이므로 $c = \lambda v(t)\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma(t) \rangle = \lambda v(t)$이다. 따라서 $\gamma''(t) - c\,\mathbf{t}_\gamma(t) = 0_{\mathbb{R}^n}$이고 $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$이다.

**(5).** (i) 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $k - 1$번 연속미분가능한 곡선이고, $k - 1 = (k - 2) + 1$이므로 곡선 (1)의 (ii)에 의해 $\mathbf{t}_\gamma'$은 $k - 2$번 연속미분가능하다. 곡선 (2)의 (ii)에 의해 실함수 $\langle \mathbf{t}_\gamma', \mathbf{t}_\gamma' \rangle$은 $k - 2$번 연속미분가능하다. 정칙 (2)의 (i)에 의해 $t$에서의 값이 $v(t)^{-1}$인 실함수 $w$는 $k - 1$번 연속미분가능하고, 규칙 (1)의 (iii)에 의해 $k - 2$번 연속미분가능하다. 규칙 (3)에 의해 곱 $\langle \mathbf{t}_\gamma', \mathbf{t}_\gamma' \rangle\,w\,w$는 $k - 2$번 연속미분가능하다. [[norm-in-inner-product-space|노름]]의 (2)에 의해 $\lVert \mathbf{t}_\gamma'(t) \rVert^2 = \langle \mathbf{t}_\gamma'(t), \mathbf{t}_\gamma'(t) \rangle$, $v(t)^2 = \langle \gamma'(t), \gamma'(t) \rangle$이므로
$$
\begin{aligned}
\kappa_\gamma(t)^2 &= \lVert \mathbf{t}_\gamma'(t) \rVert^2\,w(t)\,w(t) \\
&= \frac{\langle \mathbf{t}_\gamma'(t), \mathbf{t}_\gamma'(t) \rangle}{\langle \gamma'(t), \gamma'(t) \rangle}
\end{aligned}
$$
이고, $t$에서의 값이 $\kappa_\gamma(t)^2$인 함수는 위의 곱과 같다.

(ii) $f(t) = \kappa_\gamma(t)^2$으로 두면 (i)과 규칙 (1)의 (iii)에 의해 $f$는 연속함수이다. 먼저 실수 $0 \le a$, $0 \le b$에 대하여 $(a - b)^2 \le |a^2 - b^2|$임을 보이자. $(a - b)^2 = |a - b|\,|a - b|$이고 [[triangle-inequality|삼각부등식]]의 (3)에 의해 $|a - b| \le |a| + |b| = a + b$이며 $0 \le a + b$이므로 $|a + b| = a + b$이고, [[absolute-value|절댓값]]의 (4)에 의해 $|a - b|(a + b) = |a - b|\,|a + b| = |(a - b)(a + b)| = |a^2 - b^2|$이므로 $(a - b)^2 \le |a^2 - b^2|$이다. 이제 $t \in I$와 양수 $\varepsilon$이 주어졌다고 하자. $f$가 $t$에서 연속이므로 양수 $\delta$가 있어, $s \in I$이고 $|s - t| < \delta$이면 $|f(s) - f(t)| < \varepsilon^2$이다. 그런 $s$에서 $|\kappa_\gamma(s) - \kappa_\gamma(t)| \ge \varepsilon$이라 하면, $0 \le \varepsilon \le |\kappa_\gamma(s) - \kappa_\gamma(t)|$이므로 $\varepsilon^2 \le (\kappa_\gamma(s) - \kappa_\gamma(t))^2 \le |f(s) - f(t)| < \varepsilon^2$이 되어 모순이다. 따라서 $|\kappa_\gamma(s) - \kappa_\gamma(t)| < \varepsilon$이고, $\kappa_\gamma$는 $t$에서 연속이다.

(iii) 모든 $t$에서 $0 < f(t)$이고 $f$는 (i)에 의해 $k - 2$번 연속미분가능하다. 규칙 (6)에 의해 $t$에서의 값이 $\sqrt{f(t)}$인 함수는 $k - 2$번 연속미분가능하고, (1)의 (i)에 의해 $0 \le \kappa_\gamma(t)$이므로 $\sqrt{f(t)} = \kappa_\gamma(t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[포물선의 꼭대기에서 가장 크게 휜다]
$\beta(x) = (x, x^2)$ ($x \in \mathbb{R}$)는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\beta'(x) = (1, 2x)$, $\beta''(x) = (0, 2)$, 속력은 $\sqrt{1 + 4x^2}$이다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (ii)의 둘째 식 $\mathbf{t}_\beta' = (\beta'' - \langle \mathbf{t}_\beta, \beta'' \rangle \mathbf{t}_\beta)/\lVert \beta' \rVert$과 $\langle \mathbf{t}_\beta(x), \beta''(x) \rangle = 4x/\sqrt{1 + 4x^2}$에서
$$
\begin{aligned}
&\lVert \mathbf{t}_\beta'(x) \rVert^2 \\
&= \frac{\lVert \beta''(x) \rVert^2 - \langle \mathbf{t}_\beta(x), \beta''(x) \rangle^2}{1 + 4x^2} \\
&= \frac{4 - \frac{16x^2}{1 + 4x^2}}{1 + 4x^2} = \frac{4}{(1 + 4x^2)^2}
\end{aligned}
$$
이다(첫 등호는 $\lVert \mathbf{t}_\beta \rVert = 1$로 전개한 것이다). 속력으로 나누면
$$
\kappa_\beta(x) = \frac{2}{(1 + 4x^2)^{3/2}}
$$
이다. 곡률은 $x = 0$에서 가장 큰 값 $2$를 갖고, $|x|$가 커지면 $0$에 가까워진다. 곡률은 어디서도 $0$이 아니다.
:::

:::counterexample[곡률이 한 점에서만 0 인 곡선]
$\gamma(t) = (t, t^3)$ ($t \in \mathbb{R}$)는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\gamma'(t) = (1, 3t^2)$, $\gamma''(t) = (0, 6t)$이다. $t = 0$에서 $\gamma''(0) = (0, 0) = 0\cdot\gamma'(0)$이므로 (4)에 의해 $\kappa_\gamma(0) = 0$이다. $t \ne 0$이면 $\gamma''(t)$의 첫 성분은 $0$이고 둘째 성분은 $0$이 아니므로, 첫 성분이 $1$인 $\gamma'(t)$의 상수배가 아니고 $\kappa_\gamma(t) \ne 0$이다. 이 곡선은 $t = 0$에서 곡률이 $0$이지만 $0$ 근처의 다른 모든 점에서는 곡률이 $0$이 아니다.

앞의 예시와 같은 전개로 $\lVert \mathbf{t}_\gamma'(t) \rVert^2 = (36t^2 - (18t^3)^2/(1 + 9t^4))/(1 + 9t^4) = 36t^2/(1 + 9t^4)^2$이므로 $\kappa_\gamma(t)^2 = 36t^2/(1 + 9t^4)^3$이고 $\kappa_\gamma(t) = 6|t|/(1 + 9t^4)^{3/2}$이다. $\kappa_\gamma(t)/t$는 $t > 0$에서 $6/(1 + 9t^4)^{3/2}$, $t < 0$에서 $-6/(1 + 9t^4)^{3/2}$이므로 $t$가 $0$으로 갈 때 오른쪽에서는 $6$, 왼쪽에서는 $-6$에 가까워지고, $\kappa_\gamma$는 $0$에서 미분가능하지 않다. 곡률의 제곱은 (5)의 (i)대로 모든 $k$에서 $k$번 연속미분가능하다. (5)의 (iii)에 $0 < \kappa_\gamma$라는 가정이 있는 까닭이다.
:::

## 확인 질문

:::check[$n = 1$이면 정칙 곡선의 곡률은 무엇인가?]
$\gamma : I \to \mathbb{R}^1$이 $2$번 연속미분가능한 정칙 곡선이면 $\gamma'(t)$와 $\gamma''(t)$는 $\{1\}$ 위의 함수이고, $\gamma'(t) \ne 0_{\mathbb{R}^1}$이므로 $a = \gamma'(t)(1) \ne 0$이다. $\lambda = \gamma''(t)(1)/a$로 두면 $\gamma''(t) = \lambda\gamma'(t)$이므로 (4)에 의해 모든 $t$에서 $\kappa_\gamma(t) = 0$이다.
:::

:::check[(3)에서 $g$가 방향을 뒤집으면 곡률의 값은 달라지는가?]
달라지지 않는다. (3)의 등식 $\kappa_\gamma(g(u)) = \lVert \eta''(u) \rVert$에는 $g$의 방향이 들어 있지 않고, [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (2)가 그 값이 방향과 무관하다고 말한다.
:::

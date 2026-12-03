---
title: 존재와 유일성의 예
title_en: Examples of Existence and Uniqueness
aliases: [연립 방정식의 존재와 유일성의 예, 회전 방정식의 해, examples of existence and uniqueness for systems]
kind: proposition
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "평면의 회전 방정식 x₁′ = x₂, x₂′ = −x₁ 에 피카르–린델뢰프 정리와 전역 존재 정리를 써 보고, x(0) = (1, 0) 의 해가 실수 전체에서 (cos t, −sin t) 하나뿐이며 모든 해의 노름이 일정하다는 것과 y″ = −y 의 해가 cos 하나라는 것을 보인다. 계수가 시각에 따라 자라는 x₁′ = 2t x₁, x₂′ = x₁ 의 해가 실수 전체에서 exp(t²) 와 그 적분으로 하나뿐이라는 것도 보인다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-valued-function, derivative, derivative-rules, chain-rule, exponential-function, oriented-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, cosine-and-sine, derivatives-of-cosine-and-sine, real-function-space, linear-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, operator-norm, lipschitz-map, continuity-of-maps-into-rn, curves-and-mean-value-inequality, integral-of-vector-valued-function, system-of-first-order-equations, higher-order-equation-as-system, lipschitz-in-the-state-variable, local-existence-for-systems, uniqueness-on-an-interval, global-existence-under-global-lipschitz]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.1.4소절 Autonomous systems and vector fields (p.124); 2.1절 Second-order linear ODEs 의 둘째 문단 (p.79); 8.4절 Example 8.4.2 와 그 뒤 문단 (pp.374–375); 1.3절 연습문제 1.3.101 (p.39)"
    checked: original
    note: "출처 3.1.4소절(p.124)은 자율 연립 방정식의 예로 x′ = 2y − x, y′ = x 를 들어 방향장과 해의 자취를 그린다. (1)의 회전 방정식도 자율 연립 방정식이다. (1)의 (iv)의 y″ = −y 는 출처 2.1절(p.79)이 해 cos(kx), sin(kx) 와 함께 드는 y″ + k²y = 0 에서 k = 1 인 방정식이다. 출처 8.4절 Example 8.4.2 와 그 뒤 문단(pp.374–375)은 선형 연립 x′ = y, y′ = −x 를 들어 원점을 중심으로 하는 모든 원이 그 닫힌 궤도라고 적으며, (1)과 (1)의 (iv)와 같은 회전 방정식이다. (2)의 첫 성분 x₁′ = 2tx₁ 은 출처 연습문제 1.3.101(p.39, y′ = 2xy)과 같은 방정식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.2절 Classification of differential equations, 연습문제 1.3 (v) (p.8)"
    checked: original
    note: "(1)의 방정식은 출처 연습문제 1.3 (v)(p.8)의 ẋ = −y, ẏ = x 와 부호만 다른 회전 방정식이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비엘레츠키 거리 어림의 적분 재계산, 선택 없이 해를 정하는 길). 자기 검토에서 위치 1건, 검색어 기록 1건, 거짓으로 읽힐 설명 문장 2건, 이름 겹침 1건을 고쳤다."
added: 2026-12-02
---

:::statement
연립 1계 미분방정식과 그 해, 초깃값 문제는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 피카르–린델뢰프 정리의 설정과 $h_*$는 [[local-existence-for-systems|연립 방정식의 피카르–린델뢰프 정리]]의 것이며, 조건 (띠)는 [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. 아래에서 $D = \mathbb{R} \times \mathbb{R}^2$이다.

1. (회전 방정식) $F(t, x) = (x_2, -x_1)$이라 하자.
   - (i) $F$는 연속이고 상태 변수에 대하여 $1$-립시츠이다.
   - (ii) $t_0 = 0$, $x_0 = (1, 0)$, $a = b = 1$로 피카르–린델뢰프 정리의 설정은 $L = 1$, $M = 2$로 성립하고, $h_* = \tfrac{1}{3}$이다.
   - (iii) 초깃값 문제 $x' = F(t, x)$, $x(0) = (1, 0)$의 $\mathbb{R}$ 위의 해는 정확히 하나이고, 그것은 $\varphi(t) = (\cos t, -\sin t)$이다.
   - (iv) 어떤 구간 $I'$ 위의 해 $\psi$이든 $\lVert \psi(t) \rVert$는 $t$에 따라 바뀌지 않는다.
   - (v) $y'' = -y$, $y(0) = 1$, $y'(0) = 0$의 $\mathbb{R}$ 위의 해는 $\cos$ 하나이다.
2. (계수가 자라는 일차 연립) $F(t, x) = (2tx_1,\ x_1)$이라 하자.
   - (i) $F$는 연속이고 (띠)를 $I = \mathbb{R}$에서 만족하지만, $D$ 전체에서 상태 변수에 대하여 립시츠는 아니다.
   - (ii) 초깃값 문제 $x' = F(t, x)$, $x(0) = (1, 0)$의 $\mathbb{R}$ 위의 해는 정확히 하나이고, 그것은
     $$
     \begin{aligned}
     \varphi(t) = \Bigl(&\exp(t^2), \\
     &\int_0^t \exp(s^2)\,ds\Bigr)
     \end{aligned}
     $$
     이다.
:::

:::english
Systems of first-order differential equations, their solutions and initial value problems are those of the entry on systems of first-order differential equations, the setting of the Picard–Lindelöf theorem and $h_*$ are those of the entry on the Picard–Lindelöf theorem for systems, and the condition (띠) is that of the entry on existence on the whole interval under a global Lipschitz condition. $\cos$ and $\sin$ are those of the entry on cosine and sine. Throughout, $D = \mathbb{R} \times \mathbb{R}^2$.

1. (The rotation equation) Let $F(t, x) = (x_2, -x_1)$.
   - (i) $F$ is continuous and $1$-Lipschitz in the state variable.
   - (ii) With $t_0 = 0$, $x_0 = (1, 0)$, $a = b = 1$, the setting of the Picard–Lindelöf theorem holds with $L = 1$, $M = 2$, and $h_* = \tfrac{1}{3}$.
   - (iii) The initial value problem $x' = F(t, x)$, $x(0) = (1, 0)$ has exactly one solution on $\mathbb{R}$, namely $\varphi(t) = (\cos t, -\sin t)$.
   - (iv) For a solution $\psi$ on any interval $I'$, $\lVert \psi(t) \rVert$ does not depend on $t$.
   - (v) The only solution on $\mathbb{R}$ of $y'' = -y$, $y(0) = 1$, $y'(0) = 0$ is $\cos$.
2. (A linear system with growing coefficient) Let $F(t, x) = (2tx_1,\ x_1)$.
   - (i) $F$ is continuous and satisfies (띠) with $I = \mathbb{R}$, but it is not Lipschitz in the state variable on all of $D$.
   - (ii) The initial value problem $x' = F(t, x)$, $x(0) = (1, 0)$ has exactly one solution on $\mathbb{R}$, namely
     $$
     \begin{aligned}
     \varphi(t) = \Bigl(&\exp(t^2), \\
     &\int_0^t \exp(s^2)\,ds\Bigr).
     \end{aligned}
     $$
:::

## 직관

회전 방정식 $x_1' = x_2$, $x_2' = -x_1$은 점이 늘 자기 위치에 수직인 방향으로 움직인다는 말입니다. 그래서 원점에서의 거리가 바뀌지 않고((1)의 (iv)), 점은 원을 돕니다. 피카르–린델뢰프 정리는 처음 상자 안에서 $[-\tfrac{1}{3}, \tfrac{1}{3}]$ 동안의 해만 보장하지만, 이 방정식은 상태에 대하여 전역 립시츠이므로 전역 존재 정리가 $\mathbb{R}$ 전체의 해를 줍니다. 그 해를 찾는 것은 정리가 아니라 우리 몫이고, $(\cos t, -\sin t)$가 맞는지 대입해 보면 유일성이 그것이 유일한 해임을 알려 줍니다.

(2)의 방정식은 첫 식의 계수 $2t$가 시각에 따라 한없이 자라서 $D$ 전체에서는 하나의 립시츠 상수가 없습니다. 그래도 닫힌구간마다는 상수가 있으므로 해가 실수 전체에서 있습니다. 둘째 성분은 $\exp(s^2)$의 적분이고, 이 사이트에는 이것을 더 간단한 식으로 쓰는 도구가 없지만 해로서 정해지는 데는 문제가 없습니다.

## 증명

:::idea
(1)과 (2)는 모두 아핀 꼴 $F(t, x) = A(t)x$이므로 상태 변수에 대한 립시츠 조건의 (7)로 상수를 얻고, 후보 해를 대입해 해임을 확인한 뒤 전역 존재 정리의 유일성으로 유일한 해임을 얻는다. (1)의 (iv)는 $\langle \psi, \psi \rangle$의 도함수가 $0$이라는 것이다.
:::

:::hint
(1)에서 $A(z) = (z_2, -z_1)$은 노름을 보존합니다. 그래서 $\lVert A \rVert_{\mathrm{op}} = 1$입니다.
:::

:::proof
"립시츠 (n)"은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 번호, "연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "전역 (n)"은 [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 번호이다. $(t, x)$를 $x_1$, $x_2$, $t$로 보내는 함수는 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))과 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))의 합성이라 연속이다.

**(1)의 (i).** 성분 $x_2$, $-x_1$은 위 문단과 ℝᵐ 값 함수의 연속의 (2)에 의해 연속이고, 같은 항목의 (1)에 의해 $F$는 연속이다. $A(z) = (z_2, -z_1)$로 정한 $A : \mathbb{R}^2 \to \mathbb{R}^2$는 성분마다 일차이므로 [[linear-map|선형사상]]이고, [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert Az \rVert^2 = z_2z_2 + z_1z_1 = \lVert z \rVert^2$이므로 $\lVert Az \rVert = \lVert z \rVert$이다. [[operator-norm|연산자 노름]]의 (4)에 의해 $\lVert A \rVert_{\mathrm{op}} = 1$이고, $F(t, x) = Ax$이므로 립시츠 (7)을 $K = 1$로 쓰면 $F$는 $D$ 위에서 상태 변수에 대하여 $1$-립시츠이다.

**(1)의 (ii).** $R = [-1, 1] \times C((1, 0), 1) \subseteq D$이다. (i)과 립시츠 (1)에 의해 $F$는 $R$ 위에서 $1$-립시츠이다. $(t, x) \in R$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 $\lVert x \rVert \le \lVert x - (1, 0) \rVert + \lVert (1, 0) \rVert \le 2$이고 $\lVert F(t, x) \rVert = \lVert Ax \rVert = \lVert x \rVert \le 2$이다. 그래서 $M = 2 > 0$으로 설정이 성립하고, $h_* = \min\{1,\ 1 \cdot (2 + 1 \cdot 1)^{-1}\} = \tfrac{1}{3}$이다.

**(1)의 (iii).** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos$와 $\sin$은 미분가능하고 $\cos' = -\sin$, $\sin' = \cos$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 $-\sin$의 도함수는 $-\cos$이다. 그래서 $\varphi$는 $\mathbb{R}$에서 미분가능하고 모든 $t$에서 $\varphi_1'(t) = -\sin t = \varphi_2(t)$, $\varphi_2'(t) = -\cos t = -\varphi_1(t)$이다. 연립 (1)에 의해 $\varphi$는 $\mathbb{R}$ 위에서 $x' = F(t, x)$의 해이고, [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\varphi(0) = (1, 0)$이다. (i)에 의해 $F$는 $D$ 전체에서 $1$-립시츠이므로 전역 (1)에 의해 조건 (띠)가 성립하고, 전역 (3)에 의해 $\mathbb{R}$ 위의 해는 하나뿐이다.

**(1)의 (iv).** $\psi$를 구간 $I'$ 위의 해라 하자. 곡선 (3)에 의해 $\langle \psi, \psi \rangle$는 미분가능하고 모든 $t$에서
$$
\begin{aligned}
&\langle \psi, \psi \rangle'(t) = 2\langle \psi(t), \psi'(t) \rangle \\
&\quad = 2\bigl(\psi_1(t)\psi_2(t) \\
&\qquad - \psi_2(t)\psi_1(t)\bigr) = 0
\end{aligned}
$$
이다([[inner-product-space|내적과 내적공간]]의 조건 (i)과 [[standard-inner-product|표준내적]]의 정의). 도함수가 연속인 $0$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)와 [[oriented-integral]]의 (4)에 의해 $I'$의 모든 $t$, $t'$에서 $\langle \psi(t), \psi(t) \rangle - \langle \psi(t'), \psi(t') \rangle = 0$이다. 노름의 (2)에 의해 $\lVert \psi(t) \rVert = \lVert \psi(t') \rVert$이다.

**(1)의 (v).** $H(t, x) = -x_1$로 두면 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 $F_H$는 $(x_2, -x_1)$, 곧 이 $F$이다. 같은 항목의 (3)에 의해 $y'' = -y$, $y(0) = 1$, $y'(0) = 0$의 $\mathbb{R}$ 위의 해 $f$와 연립 초깃값 문제 $x(0) = (1, 0)$의 해 $\Phi_f$가 하나씩 맞고, (iii)에 의해 연립 문제의 해는 $\varphi$ 하나뿐이므로 $n$계 문제의 해도 하나뿐이며 그것은 $\varphi_1 = \cos$이다.

**(2)의 (i).** 성분 $2tx_1$과 $x_1$은 첫 문단의 함수들의 곱과 상수배이므로 ℝᵐ 값 함수의 연속의 (2)에 의해 연속이고, 따라서 $F$는 연속이다. $t$마다 $A(t)z = (2tz_1, z_1)$로 정한 $A(t) \in L(\mathbb{R}^2, \mathbb{R}^2)$를 두면 $F(t, x) = A(t)x$이다. $[A(t)]$의 성분은 $2t$, $0$, $1$, $0$이므로, $a < b$이면 $[a, b]$의 $t$에서 성분의 절댓값은 $c = \max\{2|a|, 2|b|, 1\}$ 이하이고 [[operator-norm|연산자 노름]]의 (5)의 (iii)에 의해 $\lVert A(t) \rVert_{\mathrm{op}} \le 4c$이다. 립시츠 (7)에 의해 $F$는 $[a, b] \times \mathbb{R}^2$ 위에서 $4c$-립시츠이다. $D$ 전체에서 $L$-립시츠인 $L$이 있다고 하면, $t = L + 1$, $x = e_1$, $y = 0_{\mathbb{R}^2}$에서 $\lVert F(t, x) - F(t, y) \rVert = \lVert (2t, 1) \rVert \ge 2t > L = L\lVert x - y \rVert$이어서 어긋난다(노름의 (8)과 [[order-properties-of-reals|실수의 순서의 성질]]).

**(2)의 (ii).** $u(t) = tt$로 두면 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 곱의 법칙과 [[derivative]]의 (1)에 의해 $u' (t) = 2t$이고, [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄법칙]]의 (2)에 의해 $\varphi_1 = \exp \circ u$는 미분가능하며 $\varphi_1'(t) = \exp(tt)\,2t = 2t\varphi_1(t)$이다. $\varphi_1$은 미분가능하므로 연속이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)와 (6)에 의해 $\varphi_2(t) = \int_0^t \varphi_1$은 미분가능하며 $\varphi_2' = \varphi_1$, $\varphi_2(0) = 0$이다. 지수함수의 (1)에 의해 $\varphi_1(0) = \exp(0) = 1$이다. 연립 (1)에 의해 $\varphi$는 $\mathbb{R}$ 위의 초깃값 문제의 해이고, (i)과 전역 (3)에 의해 하나뿐이다. $\blacksquare$
:::

## 예시와 반례

:::example[회전 방정식에서 상자의 크기를 바꾸면]
(1)의 방정식에서 $a = 2$, $b = 3$으로 잡아 봅시다. $R = [-2, 2] \times C((1, 0), 3)$에서 $\lVert x \rVert \le 4$이므로 $M = 4$, $L = 1$이고 $h_* = \min\{2,\ 3\,(4 + 3)^{-1}\} = \tfrac{3}{7}$입니다. $\tfrac{3}{7} > \tfrac{1}{3}$이므로 상자를 키우면 이 경우에는 보장되는 구간이 조금 넓어지지만, $F$는 같은 시각의 두 점에서 $\lVert F(t, x) - F(t, y) \rVert = \lVert x - y \rVert$이므로 $R$ 위의 립시츠 상수 $L$은 $1$보다 작을 수 없고, 어떻게 잡아도 $h_* \le b\,(M + Lb)^{-1} < b\,(Lb)^{-1} \le 1$입니다. 실수 전체의 해를 얻으려면 전역 존재 정리가 필요합니다.
:::

:::counterexample[(띠)가 깨져도 해가 실수 전체에서 있는 방정식]
$F(t, x) = (x_2x_2,\ 0)$이라 합시다. 같은 시각의 두 점 $(0, (0, s))$, $(0, (0, s + 1))$에서 $\lVert F(0, (0, s + 1)) - F(0, (0, s)) \rVert = 2s + 1$이고 상태의 거리는 $1$이므로, $[0, 1] \times \mathbb{R}^2$에서 통하는 립시츠 상수가 없고 (띠)가 깨집니다.

그래도 모든 초깃값 $x(0) = (p, q)$에 대하여 $\varphi(t) = (p + qqt,\ q)$는 $\mathbb{R}$ 위의 해입니다. $\varphi_1' = qq = \varphi_2\varphi_2$이고 $\varphi_2' = 0$이기 때문입니다. (띠)는 전역 존재의 충분조건이지 필요조건이 아닙니다.
:::

## 확인 질문

:::check[(1)의 회전 방정식에서 $x(0) = (0, 2)$인 해는 무엇이고, 그 노름은 얼마인가?]
$\psi(t) = (2\sin t,\ 2\cos t)$입니다. $\psi_1' = 2\cos t = \psi_2$, $\psi_2' = -2\sin t = -\psi_1$이고 $\psi(0) = (0, 2)$이므로 해이고, 전역 존재 정리의 (3)에 의해 $\mathbb{R}$ 위의 해는 이것뿐입니다. (1)의 (iv)에 의해 노름은 늘 $\lVert (0, 2) \rVert = 2$이고, 실제로 $4(\sin t)^2 + 4(\cos t)^2 = 4$입니다.
:::

:::check[(2)의 방정식에서 $x(0) = (0, 5)$인 해는 무엇인가?]
$\psi(t) = (0, 5)$인 상수 곡선입니다. $\psi_1' = 0 = 2t \cdot 0$이고 $\psi_2' = 0 = \psi_1$이므로 해이고, (2)의 (i)과 전역 존재 정리의 (3)에 의해 $\mathbb{R}$ 위의 해는 이것뿐입니다.
:::

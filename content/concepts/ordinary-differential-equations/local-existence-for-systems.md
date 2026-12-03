---
title: 연립 방정식의 피카르–린델뢰프 정리
title_en: The Picard–Lindelöf Theorem for Systems
aliases: [연립 방정식의 국소 존재와 유일성, 연립 방정식의 피카르 정리, 피카르–린델뢰프 정리, Picard–Lindelöf theorem, local existence and uniqueness for systems]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "F 가 연속이고 시각의 닫힌구간과 닫힌 공의 곱 R = [t₀ − a, t₀ + a] × C(x₀, b) 위에서 상태 변수에 대하여 L-립시츠이며 ‖F‖ ≤ M 이면, h(M + Lb) ≤ b 인 h 로 [t₀ − h, t₀ + h] 위에서 초깃값 문제 x′ = F(t, x), x(t₀) = x₀ 의 해가 정확히 하나 있다. 피카르 사상이 닫힌 공 위의 축소 사상이라는 것으로 증명하고, t₀ 을 품는 더 작은 구간 위의 해는 모두 R 에 머물며 그 해의 제한이라는 것, 정의역이 열려 있고 국소 립시츠이면 모든 점에서 이렇게 된다는 것, n = 1 에서 거리공간과 완비성 강의의 피카르 정리와 맞는다는 것을 진술한다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, least-upper-bound-property, upper-bound-and-supremum, interval, real-valued-function, recursion-theorem, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space-examples, continuous-map, continuity-in-metric-spaces, lipschitz-map, contraction-mapping, banach-fixed-point-theorem, bounded-maps-and-uniform-metric, space-of-continuous-maps, euclidean-metric-on-rn, convergence-and-completeness-of-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, curves-and-mean-value-inequality, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation, picard-operator, picard-theorem, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, operator-norm, linear-map]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.2절 The basic existence and uniqueness result, 식 (2.13)–(2.20)과 Theorem 2.2 (Picard–Lindelöf), pp.36–38; 1.2절 연습문제 1.3 (v) (p.8); 2.2절 연습문제 2.9 (p.42)"
    checked: original
    note: "이름 '피카르–린델뢰프'는 출처 Theorem 2.2(p.38)의 것이다. 출처는 U ⊆ ℝ^{n+1} 의 열린집합 위의 f 에서 V = [t₀, t₀ + T] × B_δ(x₀) ⊂ U 를 잡고 M = max|f|, T₀ = min{T, δ/M} 로 두어, 해가 [t₀, t₀ + T₀] 에서 있고 B_δ(x₀) 에 머문다고 진술한다(왼쪽 [t₀ − T, t₀] 도 같다고 적는다). 증명(pp.36–38)은 t₀ = 0, t ≥ 0 으로 줄이고 C([0, T₀], ℝⁿ) 의 닫힌 공 위에서 피카르 사상 (2.13)이 축소임을 보이는데, 출처는 이 증명에 T₀ < L⁻¹ 이 더 필요하고 그 조건은 다음 절에서 없앤다고 적는다(p.38). 이 항목은 닫힌 공 C(x₀, b) 를 쓰고, 축소를 얻으려고 h(M + Lb) ≤ b 를 가정하며(그러면 Lh < 1 이 저절로 나온다, (1)), t₀ 의 양쪽을 방향 있는 적분으로 한꺼번에 다룬다. 해가 상자에 머문다는 출처의 'remains in B_δ(x₀)' 는 이 항목의 (3)이고, 이 항목은 그것을 t₀ 을 품는 모든 작은 구간 위의 모든 해에 대해 상한 논법으로 증명하며, (4)의 유일성은 그 위에서 고른 거리의 상한 하나로 보인다. 출처는 국소 립시츠를 정의역의 콤팩트 부분집합마다 립시츠인 것으로 정하고(2.18), 이 사이트의 lipschitz-in-the-state-variable 의 정의가 그것이다. 출처 연습문제 1.3 (v)(p.8, ẋ = −y, ẏ = x)는 예시 '시각에 따라 세기가 바뀌는 평면의 회전 방정식'과 같은 회전 방정식이다. 출처 연습문제 2.9(p.42)는 주어진 방정식에서 T₀ 을 구하라고 하며, 확인 질문 '$a = 2$, $b = 3$, $L = 2$, $M = 4$이면 (1)의 $h_*$는 얼마인가?'와 같은 종류의 계산이다."
  - ref: lebl-diffyqs
    loc: "3.1.5소절 Picard's theorem, Theorem 3.1.1 (p.125)"
    checked: original
    note: "출처 Theorem 3.1.1(p.125)은 각 F_j 가 연속이고 ∂F_j/∂x_k 가 (x₁⁰, …, x_n⁰, t₀) 근처에서 있고 연속이면 초기 조건을 만족하는 해가 적어도 짧은 구간에서 있고 하나뿐이라고 증명 없이 진술한다. 이 항목은 편도함수의 연속 대신 상태 변수에 대한 립시츠 조건을 가정한다."
  - ref: lebl-basic-analysis
    loc: "7.6.2절 Picard's theorem, Theorem 7.6.3 (p.298); 6.3.4절 연습문제 6.3.8 (p.253)"
    checked: original
    note: "출처 Theorem 7.6.3(p.298)은 한 변수 방정식에서 h = min{α, α/(M + Lα)} 로 두고 바나흐 고정점 정리로 증명한다. 이 사이트의 picard-operator 와 picard-theorem 이 그것이고, 이 항목은 시각의 반지름 a 와 상태의 반지름 b 를 따로 두어 그 증명을 ℝⁿ 값 곡선으로 옮겼다. (6)이 a = b = α 일 때 두 정리가 같은 해를 준다는 것이다. 출처 연습문제 6.3.8 (a)(p.253)는 주어진 방정식에서 α, M, L, h 를 구하라고 하며, 확인 질문 '$a = 2$, $b = 3$, $L = 2$, $M = 4$이면 (1)의 $h_*$는 얼마인가?'와 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비엘레츠키 거리 어림의 적분 재계산, 선택 없이 해를 정하는 길). 자기 검토에서 위치 1건, 검색어 기록 1건, 거짓으로 읽힐 설명 문장 2건, 이름 겹침 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R} \times \mathbb{R}^n$의 거리, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해, 적분방정식은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 곡선의 적분은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이고, 상태 변수에 대한 $L$-립시츠와 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 상수 사상 $\kappa_y$와 고른 거리 $d_\infty$는 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 것이고, $C_b(I_0, \mathbb{R}^n)$과 그 닫힌 공은 [[space-of-continuous-maps|유계인 연속 사상의 공간]]의 것이며, 축소 사상과 고정점은 [[contraction-mapping|축소 사상과 고정점]]의 것이다. $C(x_0, b)$는 $\mathbb{R}^n$의 닫힌 공이다.

**설정.** (1)–(4)에서는 다음을 가정한다.

- $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $F : D \to \mathbb{R}^n$는 연속이다.
- $t_0$은 실수, $x_0 \in \mathbb{R}^n$이고, $a$, $b$는 양의 실수이며, $R = [t_0 - a, t_0 + a] \times C(x_0, b) \subseteq D$이다.
- $0 \le L$인 실수 $L$에 대하여 $F$는 $R$ 위에서 상태 변수에 대하여 $L$-립시츠이다.
- $M$은 $0 < M$인 실수이고, $R$의 모든 점에서 $\lVert F(t, x) \rVert \le M$이다. (이런 $M$이 있다는 것은 연립 1계 미분방정식의 (5)이다. 거기서 얻은 수에 $1$을 더하면 양수가 된다.)
- $h$는 실수이고 $0 < h \le a$이며 $h\,(M + Lb) \le b$이다.

$I_0 = [t_0 - h, t_0 + h]$로 두고, 아래의 "초깃값 문제"는 늘 $x' = F(t, x)$, $x(t_0) = x_0$이다.

1. ($h$를 잡는 법) $h_* = \min\{a, b\,(M + Lb)^{-1}\}$는 $0 < h_* \le a$이고 $h_*(M + Lb) \le b$이다. $h$가 위의 두 조건을 만족하고 $0 < h' \le h$이면 $h'$도 그렇다. 위의 두 조건을 만족하는 $h$에서 $hM \le b$이고 $0 \le Lh < 1$이다.
2. (피카르 사상) $Z$를 $(C_b(I_0, \mathbb{R}^n), d_\infty)$에서 중심이 $\kappa_{x_0}$이고 반지름이 $b$인 닫힌 공이라 하고, $Z$에도 $d_\infty$를 준다. $Z$의 원소는 정확히 연속 곡선 $\varphi : I_0 \to \mathbb{R}^n$ 가운데 모든 $t \in I_0$에서 $\lVert \varphi(t) - x_0 \rVert \le b$인 것이고, $\kappa_{x_0} \in Z$이며 $(Z, d_\infty)$는 완비이다. $\varphi \in Z$이면 모든 $t \in I_0$에서 $(t, \varphi(t)) \in R$이고,
   $$
   (T\varphi)(t) = x_0 + \int_{t_0}^{t} F(s, \varphi(s))\,ds
   $$
   로 정한 곡선 $T\varphi : I_0 \to \mathbb{R}^n$은 $Z$에 든다. $\varphi$를 $T\varphi$로 보내는 사상 $T : Z \to Z$는 축소 상수 $Lh$의 축소 사상이다. $\varphi \in Z$가 $T$의 고정점인 것은 정확히 $\varphi$가 $I_0$ 위에서 초깃값 문제의 해일 때이다. $T$를 이 설정의 **피카르 사상**이라 부른다.
3. (해는 $R$에 머문다) $I'$이 구간이고 $t_0 \in I' \subseteq I_0$이며 $\psi$가 $I'$ 위에서 초깃값 문제의 해이면, 모든 $t \in I'$에서
   $$
   \lVert \psi(t) - x_0 \rVert \le M\,|t - t_0| \le b
   $$
   이고 $(t, \psi(t)) \in R$이다.
4. (존재와 유일성) $I_0$ 위에서 초깃값 문제의 해가 정확히 하나 있다. 이것을 $\varphi$라 하면 $\varphi$는 $T$의 하나뿐인 고정점이고, 연속미분가능하며, 모든 $t \in I_0$에서 $\lVert \varphi(t) - x_0 \rVert \le M\,|t - t_0|$이다. 또 $I'$이 구간이고 $t_0 \in I' \subseteq I_0$이면, $I'$ 위의 해는 정확히 하나이고 그것은 제한 $\varphi|_{I'}$이다.
5. (국소 립시츠인 경우) $D$가 $\mathbb{R} \times \mathbb{R}^n$의 열린집합이고, $F : D \to \mathbb{R}^n$가 연속이며 상태 변수에 대하여 국소 립시츠라 하자. 그러면 $D$의 모든 점 $(t_0, x_0)$에 대하여 양수 $r$, $0 \le L$인 $L$, $0 < M$인 $M$이 있어 $a = b = r$로 위의 설정이 성립한다. 따라서 $I_0 = [t_0 - h, t_0 + h]$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해가 정확히 하나 있는 양수 $h$가 있고, $t_0$을 품고 $I_0$에 포함된 구간 위의 해는 그 해의 제한뿐이다.
6. ($n = 1$과 거리공간과 완비성 강의의 피카르 정리) $I$, $J$, $F : I \times J \to \mathbb{R}$, $L$, $M$, $x_0$, $y_0$, $\alpha$, $h$가 [[picard-operator|피카르 사상]]의 설정을 만족하고, $\check{D}$, $\check{F}$, $\check{f}$가 연립 1계 미분방정식의 (4)의 것이라 하자. 그러면 $\check{F}$, $t_0 = x_0$, 상태 $y_0e_1$, $a = b = \alpha$, 같은 $L$, $M$, $h$는 위의 설정을 만족하고, 그 $R$는 $[x_0 - \alpha, x_0 + \alpha] \times C(y_0e_1, \alpha) \subseteq \check{D}$이다. $f$가 [[picard-theorem|피카르의 존재와 유일성 정리]]의 (2)의 해이면, 초깃값 문제 $x' = \check{F}(t, x)$, $x(x_0) = y_0e_1$의 $I_0$ 위의 해는 $\check{f}$이다.
:::

:::english
$n$ is a natural number, and the metric on $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations and their solutions, initial value problems and their solutions, and integral equations are those of the entry on systems of first-order differential equations. Integrals of curves are those of the entry on the integral of a vector-valued function, and $L$-Lipschitz and locally Lipschitz in the state variable are those of the entry on the Lipschitz condition in the state variable. Constant maps $\kappa_y$ and the uniform metric $d_\infty$ are those of the entry on bounded maps and the uniform metric, $C_b(I_0, \mathbb{R}^n)$ and its closed balls are those of the entry on spaces of bounded continuous maps, and contractions and fixed points are those of the entry on contraction mappings. $C(x_0, b)$ is a closed ball of $\mathbb{R}^n$.

**Setting.** In (1)–(4) we assume the following.

- $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and $F : D \to \mathbb{R}^n$ is continuous.
- $t_0$ is a real number, $x_0 \in \mathbb{R}^n$, $a$, $b$ are positive real numbers, and $R = [t_0 - a, t_0 + a] \times C(x_0, b) \subseteq D$.
- For a real number $L$ with $0 \le L$, $F$ is $L$-Lipschitz in the state variable on $R$.
- $M$ is a real number with $0 < M$ and $\lVert F(t, x) \rVert \le M$ at every point of $R$. (Such an $M$ exists by item (5) of the entry on systems of first-order differential equations; adding $1$ to the number obtained there makes it positive.)
- $h$ is a real number with $0 < h \le a$ and $h\,(M + Lb) \le b$.

Put $I_0 = [t_0 - h, t_0 + h]$; "the initial value problem" below always means $x' = F(t, x)$, $x(t_0) = x_0$.

1. (Choosing $h$) $h_* = \min\{a, b\,(M + Lb)^{-1}\}$ satisfies $0 < h_* \le a$ and $h_*(M + Lb) \le b$. If $h$ satisfies the two conditions above and $0 < h' \le h$, so does $h'$. Every $h$ satisfying the two conditions has $hM \le b$ and $0 \le Lh < 1$.
2. (The Picard operator) Let $Z$ be the closed ball of $(C_b(I_0, \mathbb{R}^n), d_\infty)$ with center $\kappa_{x_0}$ and radius $b$, also with the metric $d_\infty$. The elements of $Z$ are exactly the continuous curves $\varphi : I_0 \to \mathbb{R}^n$ with $\lVert \varphi(t) - x_0 \rVert \le b$ for every $t \in I_0$, $\kappa_{x_0} \in Z$, and $(Z, d_\infty)$ is complete. If $\varphi \in Z$, then $(t, \varphi(t)) \in R$ for every $t \in I_0$, and the curve $T\varphi : I_0 \to \mathbb{R}^n$ defined by
   $$
   (T\varphi)(t) = x_0 + \int_{t_0}^{t} F(s, \varphi(s))\,ds
   $$
   lies in $Z$. The map $T : Z \to Z$ sending $\varphi$ to $T\varphi$ is a contraction with contraction constant $Lh$. An element $\varphi \in Z$ is a fixed point of $T$ exactly when $\varphi$ is a solution of the initial value problem on $I_0$. $T$ is called the **Picard operator** of this setting.
3. (Solutions stay in $R$) If $I'$ is an interval with $t_0 \in I' \subseteq I_0$ and $\psi$ is a solution of the initial value problem on $I'$, then for every $t \in I'$
   $$
   \lVert \psi(t) - x_0 \rVert \le M\,|t - t_0| \le b
   $$
   and $(t, \psi(t)) \in R$.
4. (Existence and uniqueness) The initial value problem has exactly one solution on $I_0$. Calling it $\varphi$, $\varphi$ is the unique fixed point of $T$, it is continuously differentiable, and $\lVert \varphi(t) - x_0 \rVert \le M\,|t - t_0|$ for every $t \in I_0$. Moreover, if $I'$ is an interval with $t_0 \in I' \subseteq I_0$, the solution on $I'$ is unique and it is the restriction $\varphi|_{I'}$.
5. (The locally Lipschitz case) Let $D$ be an open set of $\mathbb{R} \times \mathbb{R}^n$ and let $F : D \to \mathbb{R}^n$ be continuous and locally Lipschitz in the state variable. Then for every point $(t_0, x_0)$ of $D$ there are a positive $r$, an $L$ with $0 \le L$ and an $M$ with $0 < M$ for which the setting above holds with $a = b = r$. Hence there is a positive $h$ such that the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ has exactly one solution on $I_0 = [t_0 - h, t_0 + h]$, and the solutions on intervals containing $t_0$ and contained in $I_0$ are only its restrictions.
6. ($n = 1$ and Picard's theorem of the course on metric spaces and completeness) Let $I$, $J$, $F : I \times J \to \mathbb{R}$, $L$, $M$, $x_0$, $y_0$, $\alpha$, $h$ satisfy the setting of the entry on the Picard operator, and let $\check{D}$, $\check{F}$, $\check{f}$ be those of item (4) of the entry on systems of first-order differential equations. Then $\check{F}$, $t_0 = x_0$, the state $y_0e_1$, $a = b = \alpha$ and the same $L$, $M$, $h$ satisfy the setting above, and its $R$ is $[x_0 - \alpha, x_0 + \alpha] \times C(y_0e_1, \alpha) \subseteq \check{D}$. If $f$ is the solution of item (2) of Picard's existence and uniqueness theorem, then the solution on $I_0$ of the initial value problem $x' = \check{F}(t, x)$, $x(x_0) = y_0e_1$ is $\check{f}$.
:::

## 직관

해를 찾는 일은 적분방정식 $\varphi(t) = x_0 + \int_{t_0}^{t} F(s, \varphi(s))\,ds$를 만족하는 연속 곡선을 찾는 일입니다. 오른쪽은 곡선 $\varphi$를 넣으면 새 곡선이 나오는 규칙 $T$이고, 해는 $T\varphi = \varphi$인 곡선, 곧 $T$의 고정점입니다. 그래서 곡선들의 완비 거리공간을 잡고 $T$가 그 위의 축소 사상임을 보이면 바나흐 고정점 정리가 해를 줍니다. 이 증명은 거리공간과 완비성 강의의 [[picard-operator|피카르 사상]]과 같은 길을 값이 $\mathbb{R}^n$에 있는 곡선에서 다시 걷는 것이고, 절댓값 대신 노름과 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 노름 어림을 씁니다.

$h$의 조건은 두 가지 일을 합니다. $hM \le b$는 속력이 $M$ 이하인 점이 시간 $h$ 동안 $x_0$에서 $b$보다 멀리 가지 못한다는 것이고, 그래서 곡선들이 $F$가 정해지고 어림이 통하는 $R$를 떠나지 않습니다((2)). $Lh < 1$은 두 곡선의 차이가 $T$를 거치며 $Lh$배로 줄어든다는 것이고, 이것이 축소입니다. 조건 $h(M + Lb) \le b$ 하나가 둘을 함께 줍니다((1)).

(3)은 해가 $R$를 떠날 수 없다는 것입니다. 해가 처음으로 $C(x_0, b)$의 경계에 닿는 때까지는 속력이 $M$ 이하이므로 시간 $h$ 안에는 경계에 닿지 못합니다. "처음으로 닿는 때"는 실수의 상한으로 잡습니다. 이 덕분에 유일성 (4)는 "값이 $C(x_0, b)$에 드는 해 가운데"라는 단서 없이, $t_0$을 품는 $I_0$ 안의 모든 구간 위의 모든 해에 대해 성립합니다.

## 증명

:::idea
(2)는 [[picard-operator|피카르 사상]]의 계산을 노름과 곡선의 적분으로 옮긴 것이다. (3)은 "$\lVert \psi(u) - x_0 \rVert \le b$가 $|u - t_0| \le s$인 모든 $u$에서 성립하는 $s$"의 상한을 잡아 그것이 $h$보다 작으면 조금 더 늘릴 수 있음을 보인다. (4)의 유일성은 두 해의 차의 노름의 상한 $m$이 $m \le Lh\,m$을 만족한다는 것이다.
:::

:::hint
$\varphi, \psi \in Z$이면 $(T\varphi)(t) - (T\psi)(t) = \int_{t_0}^{t} \bigl(F(s, \varphi(s)) - F(s, \psi(s))\bigr)\,ds$이고, 피적분 곡선의 노름은 $L\,d_\infty(\varphi, \psi)$ 이하입니다.
:::

:::hint
(3)에서 상한 $s_*$까지는 해가 $R$에 있으므로 $\lVert \psi(u) - x_0 \rVert \le M s_*$입니다. $s_* < h$이면 이것은 $b$보다 작습니다.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호, "고른 거리 (n)"은 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 번호, "연속 사상 공간 (n)"은 [[space-of-continuous-maps|유계인 연속 사상의 공간]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호이다. 실수의 계산과 부등식은 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]로 한다.

**(1).** $a > 0$이고 $b > 0$이며 $M + Lb \ge M > 0$이므로 $b\,(M + Lb)^{-1} > 0$이고 $h_* > 0$이다. $h_* \le a$이고 $h_* \le b\,(M + Lb)^{-1}$이므로 $h_*(M + Lb) \le b$이다. $0 < h' \le h$이면 $h' \le a$이고 $h'(M + Lb) \le h(M + Lb) \le b$이다. 두 조건을 만족하는 $h$에서 $0 \le hLb$이므로 $hM \le hM + hLb \le b$이다. 또 $0 < hM$이므로 $hLb = h(M + Lb) - hM \le b - hM < b$이고, 양변을 $b > 0$으로 나누면 $Lh < 1$이다. $0 \le Lh$는 $0 \le L$, $0 < h$에서 나온다.

**(2).** 상수 사상 $\kappa_{x_0}$은 연속이고(ℝᵐ 값 함수의 연속의 (3)) 유계이므로 $C_b(I_0, \mathbb{R}^n)$에 든다. [[convergence-and-completeness-of-rn|ℝⁿ 의 수렴과 완비성]]의 (4)에 의해 $\mathbb{R}^n$은 완비이므로, 연속 사상 공간 (5)를 $g = \kappa_{x_0}$, $r = b$에 쓰면 $Z$의 원소에 대한 설명과 $(Z, d_\infty)$의 완비가 나온다. 거리 $d_Y(\varphi(t), x_0) = \lVert \varphi(t) - x_0 \rVert$이다. $\kappa_{x_0}$은 모든 $t$에서 거리 $0 \le b$이므로 $Z$에 든다.

$\varphi \in Z$이고 $t \in I_0$이면 $h \le a$이므로 $t \in [t_0 - a, t_0 + a]$이고 $\varphi(t) \in C(x_0, b)$이므로 $(t, \varphi(t)) \in R \subseteq D$이다. $\varphi$가 연속이므로 연립 (2)의 (i)에 의해 $t$에서의 값이 $F(t, \varphi(t))$인 곡선 $G_\varphi : I_0 \to \mathbb{R}^n$은 연속이고, 적분 (5)의 (i)에 의해 $t$에서의 값이 $\int_{t_0}^{t} G_\varphi$인 곡선은 연속미분가능하며 $t_0$에서 $0_{\mathbb{R}^n}$이다. 그래서 $T\varphi$가 정해지고 곡선 (2)와 연속미분가능의 정의에 의해 연속이다. 모든 $s \in I_0$에서 $\lVert G_\varphi(s) \rVert \le M$이므로 적분 (7)과 (1)에 의해
$$
\begin{aligned}
&\lVert (T\varphi)(t) - x_0 \rVert \\
&\quad = \Bigl\lVert \int_{t_0}^{t} G_\varphi \Bigr\rVert \\
&\quad \le M\,|t - t_0| \le Mh \le b
\end{aligned}
$$
이다. $I_0$는 콤팩트이므로 연속 사상 공간 (3)에 의해 $T\varphi$는 유계이고, 위 부등식과 연속 사상 공간 (5)에 의해 $T\varphi \in Z$이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 사상 $T : Z \to Z$가 있다.

축소: $\varphi, \psi \in Z$이고 $t \in I_0$이라 하자. 적분 (3)에 의해 $(T\varphi)(t) - (T\psi)(t) = \int_{t_0}^{t} (G_\varphi - G_\psi)$이다. $s \in I_0$이면 $(s, \varphi(s))$와 $(s, \psi(s))$는 $R$의 같은 시각의 두 점이므로 상태 변수에 대한 립시츠 조건과 고른 거리 (2)의 (i)에 의해
$$
\begin{aligned}
&\lVert G_\varphi(s) - G_\psi(s) \rVert \\
&\quad \le L\lVert \varphi(s) - \psi(s) \rVert \\
&\quad \le L\,d_\infty(\varphi, \psi)
\end{aligned}
$$
이다. $G_\varphi - G_\psi$는 연속이므로(ℝᵐ 값 함수의 연속의 (3)) 적분 (7)에 의해 $\lVert (T\varphi)(t) - (T\psi)(t) \rVert \le L\,d_\infty(\varphi, \psi)\,|t - t_0| \le Lh\,d_\infty(\varphi, \psi)$이고, 고른 거리 (2)의 (ii)에 의해 $d_\infty(T\varphi, T\psi) \le Lh\,d_\infty(\varphi, \psi)$이다. (1)에 의해 $0 \le Lh < 1$이므로 [[lipschitz-map|립시츠 사상]]과 [[contraction-mapping|축소 사상]]의 정의에 의해 $T$는 축소 상수 $Lh$의 축소 사상이다.

고정점과 해: $\varphi \in Z$이면 $\varphi$는 연속이고 연립 1계 미분방정식의 조건 (a)를 만족한다($(t, \varphi(t)) \in R \subseteq D$). 연립 (2)의 (ii)에 의해 $\varphi$가 $I_0$ 위의 해인 것은 정확히 모든 $t \in I_0$에서 $\varphi(t) = (T\varphi)(t)$, 곧 $T\varphi = \varphi$일 때이다.

**(3).** $\psi$는 곡선 (2)에 의해 연속이다. $\psi(t_0) = x_0$이다. 오른쪽과 왼쪽을 거리 $|u - t_0|$로 함께 다룬다. 실수 $s$ 가운데 $0 \le s$이고 $|u - t_0| \le s$인 모든 $u \in I'$에서 $\lVert \psi(u) - x_0 \rVert \le b$인 것 전체의 집합을 $N$이라 하자. 먼저 모든 $u \in I'$에서 $\lVert \psi(u) - x_0 \rVert \le b$임을 귀류법으로 보인다. 그렇지 않은 $u_1 \in I'$이 있다고 하고 $s_1 = |u_1 - t_0|$이라 하자. $\psi(t_0) = x_0$이므로 $u_1 \ne t_0$이고 $0 < s_1$이며, $u_1 \in I_0$이므로 $s_1 \le h$이다. $N$의 원소 $s$는 $s_1 \le s$일 수 없으므로 $s < s_1$이다. $0 \in N$이므로 $N$은 공집합이 아니고 위로 유계이며, [[least-upper-bound-property|최소상계 성질]]에 의해 상한 $s_* = \sup N$이 있고 $0 \le s_* \le s_1$이다([[upper-bound-and-supremum|상계와 상한]]).

*(가) $s_* \in N$.* $u \in I'$이고 $|u - t_0| < s_*$이면 상한의 정의에 의해 $|u - t_0| < s$인 $s \in N$이 있으므로 $\lVert \psi(u) - x_0 \rVert \le b$이다. $|u - t_0| = s_*$인 $u \in I'$를 보자. $s_* = 0$이면 $u = t_0$이고 거리는 $0 \le b$이다. $s_* > 0$이고 $\lVert \psi(u) - x_0 \rVert > b$라고 하면, $v$를 $\lVert \psi(v) - x_0 \rVert$로 보내는 함수는 ℝᵐ 값 함수의 연속의 (3)에 의해 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta$가 있어 $v \in I'$, $|v - u| < \delta$이면 $\lVert \psi(v) - x_0 \rVert > b$이다. $\varepsilon = \tfrac{1}{2}\min\{\delta, s_*\}$로 두고 $v = u - \varepsilon$($u > t_0$일 때)이나 $v = u + \varepsilon$($u < t_0$일 때)을 잡으면, $v$는 $t_0$과 $u$ 사이에 있어 $I'$에 들고([[interval]]의 정의) $|v - t_0| = s_* - \varepsilon < s_*$이며 $|v - u| < \delta$이다. 앞의 두 문장이 서로 어긋나므로 $\lVert \psi(u) - x_0 \rVert \le b$이다. 따라서 $s_* \in N$이고, $s_1 \notin N$이므로 $s_* < s_1 \le h$이다.

*(나) $|u - t_0| \le s_*$인 곳의 어림.* $u \in I'$이고 $|u - t_0| \le s_*$라 하자. $t_0$과 $u$ 사이의 모든 $v$는 $I'$에 들고 $|v - t_0| \le s_*$이므로 (가)에 의해 $\psi(v) \in C(x_0, b)$이고, $v \in I_0$이므로 $(v, \psi(v)) \in R$이며 $\lVert F(v, \psi(v)) \rVert \le M$이다. 연립 (2)의 (ii)의 적분방정식과 적분 (7)에 의해 $\lVert \psi(u) - x_0 \rVert \le M\,|u - t_0| \le M s_*$이다. $s_* < h$이고 $0 < M$이므로 $M s_* < Mh \le b$이다.

*(다) 어긋남.* $q = b - M s_*$로 두면 $0 < q$이다. $u_1$이 $t_0$의 오른쪽이면 $t_0 + s_*$가, 왼쪽이면 $t_0 - s_*$가 $t_0$과 $u_1$ 사이에 있어 $I'$에 든다. $t_0 + s_*$와 $t_0 - s_*$ 가운데 $I'$에 드는 것 하나하나를 $u$라 하면, $\psi$가 $u$에서 연속이므로 $v \in I'$, $|v - u| < \delta_u$이면 $\lVert \psi(v) - \psi(u) \rVert < q$인 양수 $\delta_u$가 있다. 이런 $u$는 많아야 둘이므로 그 $\delta_u$들과 $s_1 - s_*$의 최솟값 $\delta > 0$이 정해진다. $s_* + \delta/2 \in N$임을 보이자. $v \in I'$이고 $|v - t_0| \le s_* + \delta/2$라 하자. $|v - t_0| \le s_*$이면 (가)에 의해 거리가 $b$ 이하이다. $s_* < |v - t_0|$이면, $v$가 $t_0$의 오른쪽일 때 $u = t_0 + s_*$, 왼쪽일 때 $u = t_0 - s_*$로 두면 $u$는 $t_0$과 $v$ 사이에 있어 $I'$에 들고 $|v - u| = |v - t_0| - s_* \le \delta/2 < \delta_u$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]과 (나)에 의해
$$
\begin{aligned}
&\lVert \psi(v) - x_0 \rVert \\
&\quad \le \lVert \psi(v) - \psi(u) \rVert \\
&\qquad + \lVert \psi(u) - x_0 \rVert \\
&\quad < q + M s_* = b
\end{aligned}
$$
이다. 따라서 $s_* + \delta/2 \in N$인데 이것은 상한 $s_*$보다 크다. 이 어긋남으로 모든 $u \in I'$에서 $\lVert \psi(u) - x_0 \rVert \le b$이다.

그러면 모든 $s \ge 0$이 $N$에 든다. (나)의 논법을 $s_*$ 대신 임의의 $t \in I'$에 쓰면($t_0$과 $t$ 사이의 $v$에서 $(v, \psi(v)) \in R$이고 $\lVert F(v, \psi(v)) \rVert \le M$) $\lVert \psi(t) - x_0 \rVert \le M\,|t - t_0| \le Mh \le b$이고 $(t, \psi(t)) \in R$이다.

**(4).** (2)와 [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $Z$ 위의 $T$는 고정점을 정확히 하나 갖고, (2)에 의해 그것은 $I_0$ 위의 해이다. 이것을 $\varphi$라 하자. 연립 (2)의 (iii)에 의해 $\varphi$는 연속미분가능하고, (3)을 $I' = I_0$에 쓰면 어림이 나온다.

$I'$이 구간이고 $t_0 \in I' \subseteq I_0$이라 하자. 연립 (3)의 (i)에 의해 $\varphi|_{I'}$은 $I'$ 위의 해이다. $\psi$가 $I'$ 위의 해라 하자. (3)에 의해 $\psi$와 $\varphi|_{I'}$의 값은 모두 $C(x_0, b)$에 들므로 모든 $u \in I'$에서 $\lVert \psi(u) - \varphi(u) \rVert \le 2b$이다. 그래서 실수의 집합 $\{\lVert \psi(u) - \varphi(u) \rVert : u \in I'\}$는 공집합이 아니고 위로 유계이며 상한 $m \ge 0$을 갖는다. $u \in I'$이면 연립 (2)의 (ii)의 두 적분방정식과 적분 (3)에 의해
$$
\begin{aligned}
&\psi(u) - \varphi(u) \\
&\quad = \int_{t_0}^{u} \bigl(F(v, \psi(v)) \\
&\qquad\quad - F(v, \varphi(v))\bigr)\,dv
\end{aligned}
$$
이고, $t_0$과 $u$ 사이의 $v$에서 두 점 $(v, \psi(v))$, $(v, \varphi(v))$는 (3)에 의해 $R$의 같은 시각의 두 점이므로 피적분 곡선의 노름은 $L\lVert \psi(v) - \varphi(v) \rVert \le Lm$ 이하이다. 피적분 곡선은 연립 (2)의 (i)에 의해 연속이므로 적분 (7)에 의해 $\lVert \psi(u) - \varphi(u) \rVert \le Lm\,|u - t_0| \le Lh\,m$이다. $Lh\,m$이 집합의 상계이므로 $m \le Lh\,m$이고 $(1 - Lh)m \le 0$이다. (1)에 의해 $1 - Lh > 0$이므로 $m \le 0$이고, $0 \le m$과 함께 $m = 0$이다. 따라서 $\psi = \varphi|_{I'}$이다. $I' = I_0$이면 이것이 $I_0$ 위의 해의 유일성이다.

**(5).** [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (5)의 (i)에 의해 양수 $r$가 있어 $C((t_0, x_0), r) = [t_0 - r, t_0 + r] \times C(x_0, r)$는 $D$의 콤팩트 부분집합이고 $F$는 그 위에서 상태 변수에 대하여 어떤 $L \ge 0$으로 $L$-립시츠이다. 연립 (5)에 의해 그 위에서 $\lVert F \rVert \le M_0$인 $M_0 \ge 0$이 있고, $M = M_0 + 1 > 0$으로 두면 설정이 $a = b = r$로 성립한다. (1)의 $h_*$에 (4)를 쓰면 나머지가 나온다.

**(6).** [[picard-operator|피카르 사상]]의 설정에 의해 $\alpha > 0$, $[x_0 - \alpha, x_0 + \alpha] \subseteq I$, $[y_0 - \alpha, y_0 + \alpha] \subseteq J$, $0 < M$, $0 < h \le \alpha$, $h(M + L\alpha) \le \alpha$이다. [[rn-identifications-and-concatenation|ℝ 과 ℝ¹ 의 옮기기]]의 (2)에 의해 $\mathbb{R}^1$의 원소 $x$는 $x = x_1e_1$이고 $\lVert x - y_0e_1 \rVert = |x_1 - y_0|$이므로, $C(y_0e_1, \alpha) = \{ye_1 : |y - y_0| \le \alpha\}$이다. 그래서 $R = [x_0 - \alpha, x_0 + \alpha] \times C(y_0e_1, \alpha)$의 점은 $t \in I$, $y \in J$인 $(t, ye_1)$이고 $R \subseteq \check{D}$이다. 연립 (4)의 (i)에 의해 $\check{F}$는 연속이다. 상태 변수에 대한 립시츠 조건의 (2)와 (1)에 의해 $\check{F}$는 $R$ 위에서 상태 변수에 대하여 $L$-립시츠이다. $R$의 점에서 $\lVert \check{F}(t, ye_1) \rVert = |F(t, y)| \le M$이다. $h$의 두 조건은 $a = b = \alpha$에서 같은 식이다. 끝으로 $f$는 피카르 정리의 (2)에 의해 $I_0$ 위에서 $y' = F(x, y)$, $y(x_0) = y_0$의 해이므로, 연립 (4)의 (ii)에 의해 $\check{f}$는 $I_0$ 위에서 $x' = \check{F}(t, x)$, $x(x_0) = y_0e_1$의 해이고, (4)의 유일성에 의해 그 해이다. $\blacksquare$
:::

## 예시와 반례

:::example[시각에 따라 세기가 바뀌는 평면의 회전 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (tx_2,\ -tx_1)$, $t_0 = 0$, $x_0 = (3, 4)$라 합시다. $A_0 \in L(\mathbb{R}^2, \mathbb{R}^2)$를 $A_0(z) = (z_2, -z_1)$로 두면 $F(t, x) = tA_0(x)$이고, [[norm-in-inner-product-space|노름]]의 (8)과 (3)에 의해 $\lVert tA_0z \rVert = |t|\lVert z \rVert$이므로 [[operator-norm|연산자 노름]]의 (2)에 의해 $\lVert tA_0 \rVert_{\mathrm{op}} \le |t|$입니다. [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (7)에 의해 $F$는 $R = [-1, 1] \times C(x_0, 1)$ 위에서 $1$-립시츠입니다. $R$의 점에서는 노름의 삼각부등식에 의해 $\lVert x \rVert \le \lVert x_0 \rVert + 1 = 6$이므로 $\lVert F(t, x) \rVert = |t|\lVert x \rVert \le 6$이고, $M = 6$으로 잡을 수 있습니다.

$a = b = 1$, $L = 1$, $M = 6$이면 (1)의 $h_* = \min\{1, (6 + 1)^{-1}\} = \tfrac{1}{7}$입니다. 그래서 정리는 $[-\tfrac{1}{7}, \tfrac{1}{7}]$ 위에서 해가 정확히 하나 있고 그 해가 $\lVert \varphi(t) - (3, 4) \rVert \le 6|t|$를 만족한다고 말합니다. $F$가 ℝ 전체에서 연속이고 $\lVert x \rVert$가 커질수록 $M$도 커지므로, 이 정리 하나로는 해가 얼마나 넓은 구간에서 있는지 알 수 없습니다.
:::

:::counterexample[$h(M + Lb) \le b$를 빼고 $h$를 키우면 상자를 벗어나는 예]
$n = 1$, $D = \mathbb{R} \times \mathbb{R}^1$, $F(t, x) = e_1$(상수), $t_0 = 0$, $x_0 = 0_{\mathbb{R}^1}$, $a = 2$, $b = 1$이라 합시다. $F$는 상태 변수에 대하여 $0$-립시츠이고 $M = 1$로 잡을 수 있으므로 $h_* = \min\{2, 1\} = 1$입니다. $\mathbb{R}$ 위의 해는 연립 1계 미분방정식의 (2)의 (ii)에 의해 $\varphi(t) = te_1$입니다.

$h = \tfrac{3}{2}$는 $h \le a$를 만족하지만 $h(M + Lb) = \tfrac{3}{2} > 1 = b$입니다. 실제로 $\lVert \varphi(\tfrac{3}{2}) - x_0 \rVert = \tfrac{3}{2} > b$이므로, $[-\tfrac{3}{2}, \tfrac{3}{2}]$ 위에서는 (3)의 결론 "해는 $R$에 머문다"가 깨집니다. 해 자체는 이 구간에서도 있지만, $R$ 밖의 $F$에 대해 아는 것이 없는 상황이라면 증명은 그 구간을 다룰 수 없습니다.
:::

## 확인 질문

:::check[$a = 2$, $b = 3$, $L = 2$, $M = 4$이면 (1)의 $h_*$는 얼마인가?]
$h_* = \min\{2,\ 3\,(4 + 2 \cdot 3)^{-1}\} = \min\{2, \tfrac{3}{10}\} = \tfrac{3}{10}$입니다. 이때 $Lh_* = \tfrac{3}{5} < 1$이고 $Mh_* = \tfrac{6}{5} \le 3$으로 (1)이 말하는 두 부등식이 맞습니다.
:::

:::check[(4)의 해 $\varphi$를 $t_0$을 품는 더 작은 구간 $[t_0, t_0 + h/2]$로 제한한 것 말고 그 구간 위의 다른 해가 있을 수 있는가?]
없습니다. $[t_0, t_0 + h/2]$는 $t_0$을 품고 $I_0$에 포함된 구간이므로 (4)의 끝 문장에 의해 그 위의 해는 $\varphi$의 제한뿐입니다. 그 해의 값이 미리 $C(x_0, b)$에 든다고 가정할 필요도 없습니다((3)).
:::

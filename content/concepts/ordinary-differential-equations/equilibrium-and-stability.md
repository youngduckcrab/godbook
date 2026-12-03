---
title: 평형점과 점근 안정
title_en: Equilibrium Points and Asymptotic Stability
aliases: [평형점, 평형해, 안정, 점근 안정, 불안정, 자율 연립 방정식, 리아푸노프 안정, equilibrium point, equilibrium solution, critical point, fixed point, stable, asymptotically stable, unstable, Lyapunov stability, autonomous system]
kind: definition
field: ordinary-differential-equations
msc: ["34D20", "34A34"]
level: undergrad
summary: "오른쪽 변이 시각에 기대지 않는 연립 방정식 x′ = f(x) 를 자율 연립 방정식이라 하고, f(p) = 0 인 점 p 를 평형점이라 한다. 가까이에서 출발한 해가 앞으로 모든 시각에서 p 가까이에 머물면 안정, 거기에 더해 어느 거리 안에서 출발한 해가 모두 p 로 수렴하면 점근 안정이라 한다. 최대 해가 있다는 것, 시각을 옮겨도 같은 해라는 것, 평형점과 상수 해의 대응, 한 변수 방정식으로 옮기는 법을 보이고, 선형사상의 방정식에서는 원점의 안정이 모든 해의 유계로, 점근 안정이 모든 해가 원점으로 수렴하는 것으로 줄어든다는 것을 증명한다."
requires: [set, subset, function, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, maximum-of-finite-set, real-valued-function, continuous-function, derivative, derivative-rules, chain-rule, mean-value-theorem, continuously-differentiable, limit-at-infinity, real-function-space, standard-basis, linear-map, matrix-of-a-linear-map, norm-in-inner-product-space, euclidean-metric-on-rn, operator-norm, rn-identifications-and-concatenation, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, continuity-agrees-with-analysis, composition-of-continuous-maps, lipschitz-map, compact-space, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, continuous-function-on-a-rectangle, exponential-function, curves-and-mean-value-inequality, initial-value-problem-and-integral-equation, system-of-first-order-equations, lipschitz-in-the-state-variable, uniqueness-on-an-interval, global-existence-under-global-lipschitz, maximal-solution]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, 정의와 Example 들 (pp.198–199), 식 (6.28)과 그 앞뒤 문단 (p.199); 3.2절 Linear autonomous first-order systems, Theorem 3.4 뒤 문단 (p.71); 6.2절 The flow of an autonomous equation, 식 (6.7) (p.188)과 fixed point 의 정의 (p.190); 6.3절 Orbits and invariant sets (p.192); 3.2절 의 sink·saddle 문단 (pp.68–69); 1.3절 First order autonomous equations, 식 (1.20) 뒤 문단 (p.9); Problem 1.8 (p.8); 2.6절 Extensibility of solutions, Problem 2.19 (p.54)"
    checked: original
    note: "출처 6.5절(p.198)은 자율 방정식 ẋ = f(x) 의 fixed point x₀ 가 (Liapunov) stable 이라는 것을 'x₀ 의 모든 근방 U 에 대하여 근방 V ⊆ U 가 있어 V 에서 출발한 해가 t ≥ 0 에서 U 에 머문다'로, unstable 을 stable 이 아닌 것으로, asymptotically stable 을 stable 이고 x₀ 의 어느 근방 U 에서 출발한 해가 t → ∞ 에서 x₀ 로 수렴하는 것(6.26)으로 정의하며, (6.26)만으로는 stable 이 따라 나오지 않는다고 적고 Problem 6.16 으로 미룬다. 이 항목은 근방 대신 ε 과 δ 의 공으로 같은 꼴을 정의한다. 출처 6.2절(p.188)은 f ∈ C^k (k ≥ 1)과 열린집합 M ⊆ ℝⁿ 을 가정하고, 이 항목은 f 가 연속이고 U 의 콤팩트 부분집합마다 립시츠라는 가정만 둔다. 출처는 f(x₀) = 0 인 점을 fixed point 라 부르고(p.190), 6.3절(p.192)에서 궤도가 한 점인 점을 'fixed point (also singular, stationary, or equilibrium point)'라 부른다. 출처 3.2절(p.71)은 선형 방정식 ẋ = Ax 를 '모든 해가 유계이면 stable, 모든 해가 0 으로 수렴하면 asymptotically stable'이라 부르고, 6.5절의 Example(p.199)에서 이것이 6.5절의 정의와 맞는다고 적는다. (5)의 (ii), (iii)은 이 일치를 선형사상 하나에 대해 증명한 것이다. 출처 6.5절의 Example(p.198)은 ℝ¹ 의 ẋ = ax 의 원점이 a ≤ 0 일 때 정확히 stable 이라 적는다. 반례 '모든 점이 평형점인 방정식'은 a = 0 인 경우를 ℝⁿ 에서 본 것이다. 출처 p.199 의 Example 은 원점이 stable 인 것을 고윳값의 실수부가 0 이하이고 실수부가 0 인 고윳값의 두 중복도가 같은 것으로 판정하며, 확인 질문 '$n = 2$이고 $f(x) = (0, -x_2)$일 때 원점은 안정인가, 점근 안정인가?'는 고윳값 0 이 있는 그런 경우이다. 출처 3.2절(pp.68–69)은 평면의 선형 방정식에서 두 고윳값의 실수부가 음수이면 원점을 sink, 고윳값의 부호가 다르면 saddle 이라 부르고, saddle 에서는 초깃값이 음의 고윳값의 고유공간에 있을 때만 해가 줄어든다고 적는다. 예시 '좌표마다 줄어드는 평면의 방정식'은 sink 의 한 경우이고, 반례 '한 좌표는 줄고 한 좌표는 늘어나는 방정식'은 saddle 의 한 경우로 같은 관찰을 한다. 출처 6.5절의 식 (6.28)(p.199)은 n = 1 에서 평형점 근처의 부호 조건으로 stable 과 asymptotically stable 을 판정하고 'not hard to see'라 적는다. 출처 1.3절(p.9)과 Problem 1.8(p.8), Problem 2.19(p.54)는 자율 방정식의 해를 시각으로 옮겨도 해라는 것을 적거나 묻는다. (2)는 최대 해에 대한 같은 꼴의 사실이다. 출처의 상태 공간은 ℝⁿ 의 열린집합이다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations (pp.51–54); 3.1.4 소절 Autonomous systems and vector fields (p.124); 3.5절 Two-dimensional systems and their vector fields, Case 2, Case 3 (pp.147–148), Table 3.1 (p.150); 8.1.1 소절 Autonomous systems and phase plane analysis (pp.352–353); 8.2.2 소절 Stability and classification of isolated critical points 의 stable·asymptotically stable 정의와 Table 8.1 (pp.357–358)"
    checked: original
    note: "출처 1.6절(p.51)은 x′ = f(x) 꼴을 autonomous 라 부르고, f(A) = 0 인 상수 해 x = A 를 equilibrium solution, A 를 critical point 라 부른다. 같은 쪽에서 출처는 '초깃값을 조금 바꿔도 t → ∞ 에서 x(t) → A' 인 critical point 를 stable 이라 부르는데, 이 말은 끌어당긴다는 뜻이고 이 항목의 '점근 안정'에 가깝다. 같은 쪽에서 출처는 stable 이 아닌 것을 unstable 이라 하고, 각주(p.53–54)에서 한쪽에서만 끌어당기는 점을 semistable 이라 부른다. 출처 8.2.2 소절(pp.357–358)은 평면의 자율 연립 방정식의 critical point 에 대해 주어진 거리 ε 과 그보다 작을 수 있는 반지름으로 stable 을, 거기에 수렴을 더해 asymptotically stable 을 정의하며, 이것은 이 항목의 정의와 같은 꼴이다. 출처 Table 8.1(p.358)은 almost linear system 의 고립된 critical point 에서 야코비 행렬의 고윳값이 실수이고 부호가 다르면 unstable(saddle), 둘 다 음수이면 asymptotically stable(sink)이라 적는다. 출처 3.5절(pp.147–148)은 고윳값이 −1, −2 인 위삼각행렬을 sink, 고윳값이 1, −2 인 위삼각행렬을 saddle point 의 예로 그리고, Table 3.1(p.150)에 평면의 선형 방정식의 모양을 정리한다. 예시 '좌표마다 줄어드는 평면의 방정식'은 sink 와, 반례 '한 좌표는 줄고 한 좌표는 늘어나는 방정식'은 saddle 과 같은 발상이다. 출처 3.1.4 소절(p.124)은 자율 연립 방정식을 정의한다. 출처 8.1.1 소절(pp.352–353)은 평면의 자율 연립 방정식에서 오른쪽 변이 0 인 점을 critical point 라 부르고, critical point 에는 상수인 equilibrium solution 이 있어 equilibria 라고도 부른다고 적는다. (3)의 (a)와 (b)가 같다는 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Teschl (6.28) 원문 대조, 점근 안정·불안정 판정의 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$과 그 노름 $\lVert \cdot \rVert$, 유클리드 거리, $\mathbb{R} \times \mathbb{R}^n$의 거리 $d$, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이고, 최대 해와 최대 구간은 [[maximal-solution|최대 해]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 콤팩트 부분집합은 [[compact-space]]의 것이다. 위로 유계는 [[upper-bound-and-supremum]]의 것이다.

**자율 연립 방정식.** $U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 함수라 하자. $(t, x) \in \mathbb{R} \times U$에서의 값이 $f(x)$인 함수를 $F_f : \mathbb{R} \times U \to \mathbb{R}^n$이라 하자. 연립 1계 미분방정식 $x' = F_f(t, x)$를
$$
x' = f(x)
$$
로 쓰고, $f$로 정한 **자율 연립 방정식**(autonomous system)이라 한다. 그 해, 초깃값 문제 $x' = f(x)$, $x(t_0) = x_0$과 그 해, 최대 해는 $x' = F_f(t, x)$의 것이다.

아래에서 $f$는 다음 가정을 만족한다: $f$는 연속이고, $U$의 모든 콤팩트 부분집합 $K$에 대하여 $0 \le L$인 실수 $L$이 있어 $K$의 모든 원소 $x$, $y$에서 $\lVert f(x) - f(y) \rVert \le L \lVert x - y \rVert$이다. 이것을 이 항목의 **가정**이라 부른다. 아래 (1)에 의해 $x_0 \in U$이면 초깃값 문제 $x' = f(x)$, $x(0) = x_0$의 최대 해가 있다. 그것을 $\varphi_{x_0}$, 그 최대 구간을 $I_{x_0}$으로 쓴다. 어느 방정식의 것인지 밝혀야 할 때는 "$x' = f(x)$의 $\varphi_{x_0}$"처럼 말한다.

**평형점.** $p \in U$가 $x' = f(x)$의 **평형점**(equilibrium point)이라는 것은 정확히 $f(p) = 0$일 때이다.

**해가 $p$로 수렴한다.** $x_0$, $p \in U$라 하자. "$\varphi_{x_0}(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 것은 정확히 $I_{x_0}$이 위로 유계가 아니고, 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어 $t \in I_{x_0}$이고 $K < t$인 모든 $t$에서 $\lVert \varphi_{x_0}(t) - p \rVert < \varepsilon$일 때이다. 곧 $t$에서의 값이 $\lVert \varphi_{x_0}(t) - p \rVert$인 실함수 $I_{x_0} \to \mathbb{R}$가 [[limit-at-infinity|무한대에서의 극한]]의 뜻으로 $\infty$에서 $0$으로 수렴할 때이다.

**안정과 점근 안정.** $p$가 $x' = f(x)$의 평형점이라 하자.

- (a) $p$가 **안정**(stable)이라는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\delta$가 있어, $\lVert x_0 - p \rVert < \delta$인 모든 $x_0 \in U$에서 $0 \le t$인 모든 실수 $t$가 $I_{x_0}$에 들고 그 모든 $t$에서 $\lVert \varphi_{x_0}(t) - p \rVert < \varepsilon$일 때이다.
- (b) $p$가 **점근 안정**(asymptotically stable)이라는 것은 정확히 $p$가 안정이고, 양의 실수 $\eta$가 있어 $\lVert x_0 - p \rVert < \eta$인 모든 $x_0 \in U$에서 $\varphi_{x_0}(t)$가 $t$가 $\infty$로 갈 때 $p$로 수렴할 때이다.
- (c) $p$가 **불안정**(unstable)이라는 것은 정확히 $p$가 안정이 아닐 때이다.

"안정"은 이 뜻으로만 쓰고, 군의 작용의 안정자(stabilizer)와는 관계가 없다.

다음이 성립한다.

1. (최대 해) $\mathbb{R} \times U$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이고, $F_f$는 연속이며 상태 변수에 대하여 국소 립시츠이다. 따라서 $t_0$이 실수이고 $x_0 \in U$이면 초깃값 문제 $x' = f(x)$, $x(t_0) = x_0$의 최대 해가 정확히 하나 있고, 그 최대 구간은 최댓값도 최솟값도 갖지 않는다. $x_0 \in U$이면 $0 \in I_{x_0}$이고 모든 $t \in I_{x_0}$에서 $\varphi_{x_0}(t) \in U$이며, $0 \le t$인 모든 실수 $t$가 $I_{x_0}$에 드는 것은 정확히 $I_{x_0}$이 위로 유계가 아닐 때이다.
2. (시각 옮기기) $t_0$이 실수이고 $x_0 \in U$라 하자. $I_{x_0} + t_0 = \{s + t_0 : s \in I_{x_0}\}$은 구간이고, $t$에서의 값이 $\varphi_{x_0}(t - t_0)$인 곡선 $I_{x_0} + t_0 \to \mathbb{R}^n$은 초깃값 문제 $x' = f(x)$, $x(t_0) = x_0$의 최대 해이다.
3. (평형점과 상수 해) $p \in U$이면 다음 셋은 서로 같은 말이다.
   - (a) $p$는 평형점이다.
   - (b) 모든 실수 $t$에서의 값이 $p$인 곡선 $\mathbb{R} \to \mathbb{R}^n$은 $\mathbb{R}$ 위에서 $x' = f(x)$의 해이다.
   - (c) $I_p = \mathbb{R}$이고 모든 실수 $t$에서 $\varphi_p(t) = p$이다.
4. ($n = 1$과 한 변수 방정식) $J$가 최댓값도 최솟값도 갖지 않는 구간이고, $g : J \to \mathbb{R}$가 연속함수이며, $a < b$이고 $[a, b] \subseteq J$인 모든 실수 $a$, $b$에 대하여 $0 \le L$인 실수 $L$이 있어 $[a, b]$의 모든 원소 $y$, $z$에서 $|g(y) - g(z)| \le L|y - z|$라 하자. $U_J = \{ye_1 : y \in J\} \subseteq \mathbb{R}^1$이라 하고, $x \in U_J$에서의 값이 $g(x_1)e_1$인 함수를 $f_g : U_J \to \mathbb{R}^1$이라 하자. 아래에서 $x' = f_g(x)$의 $\varphi_{x_0}$과 $I_{x_0}$을 쓴다.
   - (i) $U_J$는 $\mathbb{R}^1$의 열린집합이고 $f_g$는 이 항목의 가정을 만족한다. 또 $(t, y) \in \mathbb{R} \times J$에서의 값이 $g(y)$인 함수 $G$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 뜻으로 연속이고, 연립 1계 미분방정식과 그 해의 (4)의 $\check{G}$(그 항목의 $I$, $J$, $F$를 $\mathbb{R}$, $J$, $G$로 쓴 것)는 $F_{f_g}$와 같다.
   - (ii) $y_0 \in J$이면 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 초깃값 문제 $y' = G(x, y)$, $y(0) = y_0$(이것을 $y' = g(y)$, $y(0) = y_0$으로 쓴다)의 최대 해(최대 해의 (5)의 뜻)가 있다. 그것을 $u_{y_0}$, 그 정의역을 $I_{y_0}$으로 쓰면 $I_{y_0} = I_{y_0e_1}$이고 모든 $t \in I_{y_0}$에서 $\varphi_{y_0e_1}(t) = u_{y_0}(t)e_1$이다. 또 $u_{y_0}$은 미분가능하고, 모든 $t \in I_{y_0}$에서 $u_{y_0}(t) \in J$, $u_{y_0}'(t) = g(u_{y_0}(t))$이며, $u_{y_0}(0) = y_0$이다.
   - (iii) $c \in J$이면 다음 셋은 서로 같은 말이다: $g(c) = 0$이다; $ce_1$은 $x' = f_g(x)$의 평형점이다; $I_c = \mathbb{R}$이고 모든 실수 $t$에서 $u_c(t) = c$이다. 이때 $c$를 $y' = g(y)$의 **평형점**이라 하고, $ce_1$이 $x' = f_g(x)$의 평형점으로서 안정, 점근 안정, 불안정일 때 $c$를 $y' = g(y)$의 평형점으로서 각각 그렇다고 한다.
   - (iv) $c$가 $y' = g(y)$의 평형점이라 하자. $c$가 안정인 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\delta$가 있어, $|y_0 - c| < \delta$인 모든 $y_0 \in J$에서 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 들고 그 모든 $t$에서 $|u_{y_0}(t) - c| < \varepsilon$일 때이다. $c$가 점근 안정인 것은 정확히 $c$가 안정이고, 양의 실수 $\eta$가 있어 $|y_0 - c| < \eta$인 모든 $y_0 \in J$에서 $I_{y_0}$이 위로 유계가 아니고 실함수 $u_{y_0}$이 $\infty$에서 $c$로 수렴할 때이다.
   - (v) $g$가 $J$ 위에서 [[continuously-differentiable|연속미분가능]]하면 $g$는 (4)의 첫 문장의 립시츠 조건을 만족한다.
5. (선형사상의 방정식) $T \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $U = \mathbb{R}^n$, 모든 $x$에서 $f(x) = Tx$라 하자. 그러면 $f$는 이 항목의 가정을 만족하고, 모든 $x_0 \in \mathbb{R}^n$에서 $I_{x_0} = \mathbb{R}$이며, $0$은 평형점이다.
   - (i) (해의 일차결합) $x_0$, $y_0 \in \mathbb{R}^n$이고 $a$, $b$가 실수이면 모든 실수 $t$에서 $\varphi_{ax_0 + by_0}(t) = a\varphi_{x_0}(t) + b\varphi_{y_0}(t)$이다.
   - (ii) (안정) $0$이 안정인 것은 정확히 모든 $x_0 \in \mathbb{R}^n$에 대하여 실수 $M$이 있어 $0 \le t$인 모든 실수 $t$에서 $\lVert \varphi_{x_0}(t) \rVert \le M$일 때이다.
   - (iii) (점근 안정) $0$이 점근 안정인 것은 정확히 모든 $x_0 \in \mathbb{R}^n$에서 $\varphi_{x_0}(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴할 때이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$ with its norm $\lVert \cdot \rVert$, the Euclidean metric, the metric $d$ on $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations. Local Lipschitz continuity in the state variable is that of the entry on the Lipschitz condition in the state variable, and maximal solutions and maximal intervals are those of the entry on maximal solutions. Open sets, compact subsets and "bounded above" are those of the respective entries.

**Autonomous systems.** Let $U$ be an open set of $\mathbb{R}^n$ and $f : U \to \mathbb{R}^n$ a function. Let $F_f : \mathbb{R} \times U \to \mathbb{R}^n$ be the function whose value at $(t, x) \in \mathbb{R} \times U$ is $f(x)$. The system of first-order differential equations $x' = F_f(t, x)$ is written $x' = f(x)$ and called the **autonomous system** given by $f$. Its solutions, the initial value problem $x' = f(x)$, $x(t_0) = x_0$ and its solutions, and maximal solutions are those of $x' = F_f(t, x)$.

Throughout, $f$ satisfies the following hypothesis: $f$ is continuous, and for every compact subset $K$ of $U$ there is a real number $L$ with $0 \le L$ such that $\lVert f(x) - f(y) \rVert \le L \lVert x - y \rVert$ for all elements $x$, $y$ of $K$. We call this the **hypothesis** of this entry. By (1) below, if $x_0 \in U$ then the initial value problem $x' = f(x)$, $x(0) = x_0$ has a maximal solution; we write it $\varphi_{x_0}$ and its maximal interval $I_{x_0}$. When the equation must be named, we say "the $\varphi_{x_0}$ of $x' = f(x)$".

**Equilibrium points.** A point $p \in U$ is an **equilibrium point** of $x' = f(x)$ exactly when $f(p) = 0$.

**A solution converges to $p$.** Let $x_0$, $p \in U$. "$\varphi_{x_0}(t)$ converges to $p$ as $t$ goes to $\infty$" means exactly that $I_{x_0}$ is not bounded above and for every positive real number $\varepsilon$ there is a real number $K$ such that $\lVert \varphi_{x_0}(t) - p \rVert < \varepsilon$ for every $t \in I_{x_0}$ with $K < t$. That is, the real-valued function $I_{x_0} \to \mathbb{R}$ whose value at $t$ is $\lVert \varphi_{x_0}(t) - p \rVert$ converges to $0$ at $\infty$ in the sense of the entry on limits at infinity.

**Stability and asymptotic stability.** Let $p$ be an equilibrium point of $x' = f(x)$.

- (a) $p$ is **stable** exactly when for every positive real number $\varepsilon$ there is a positive real number $\delta$ such that for every $x_0 \in U$ with $\lVert x_0 - p \rVert < \delta$, every real number $t$ with $0 \le t$ lies in $I_{x_0}$ and $\lVert \varphi_{x_0}(t) - p \rVert < \varepsilon$ for all those $t$.
- (b) $p$ is **asymptotically stable** exactly when $p$ is stable and there is a positive real number $\eta$ such that for every $x_0 \in U$ with $\lVert x_0 - p \rVert < \eta$, $\varphi_{x_0}(t)$ converges to $p$ as $t$ goes to $\infty$.
- (c) $p$ is **unstable** exactly when $p$ is not stable.

"Stable" is used only in this sense and has nothing to do with stabilizers of group actions.

The following hold.

1. (Maximal solutions) $\mathbb{R} \times U$ is an open set of $(\mathbb{R} \times \mathbb{R}^n, d)$, and $F_f$ is continuous and locally Lipschitz in the state variable. Hence if $t_0$ is a real number and $x_0 \in U$, the initial value problem $x' = f(x)$, $x(t_0) = x_0$ has exactly one maximal solution, and its maximal interval has neither a maximum nor a minimum. If $x_0 \in U$ then $0 \in I_{x_0}$, $\varphi_{x_0}(t) \in U$ for every $t \in I_{x_0}$, and every real number $t$ with $0 \le t$ lies in $I_{x_0}$ exactly when $I_{x_0}$ is not bounded above.
2. (Shifting time) Let $t_0$ be a real number and $x_0 \in U$. Then $I_{x_0} + t_0 = \{s + t_0 : s \in I_{x_0}\}$ is an interval, and the curve $I_{x_0} + t_0 \to \mathbb{R}^n$ whose value at $t$ is $\varphi_{x_0}(t - t_0)$ is the maximal solution of the initial value problem $x' = f(x)$, $x(t_0) = x_0$.
3. (Equilibrium points and constant solutions) If $p \in U$, the following three are equivalent.
   - (a) $p$ is an equilibrium point.
   - (b) The curve $\mathbb{R} \to \mathbb{R}^n$ whose value at every real number $t$ is $p$ is a solution of $x' = f(x)$ on $\mathbb{R}$.
   - (c) $I_p = \mathbb{R}$ and $\varphi_p(t) = p$ for every real number $t$.
4. (The case $n = 1$ and scalar equations) Let $J$ be an interval with neither a maximum nor a minimum, and $g : J \to \mathbb{R}$ a continuous function such that for all real numbers $a$, $b$ with $a < b$ and $[a, b] \subseteq J$ there is a real number $L$ with $0 \le L$ and $|g(y) - g(z)| \le L|y - z|$ for all elements $y$, $z$ of $[a, b]$. Let $U_J = \{ye_1 : y \in J\} \subseteq \mathbb{R}^1$, and let $f_g : U_J \to \mathbb{R}^1$ be the function whose value at $x \in U_J$ is $g(x_1)e_1$. Below, $\varphi_{x_0}$ and $I_{x_0}$ are those of $x' = f_g(x)$.
   - (i) $U_J$ is an open set of $\mathbb{R}^1$ and $f_g$ satisfies the hypothesis of this entry. Moreover, the function $G$ whose value at $(t, y) \in \mathbb{R} \times J$ is $g(y)$ is continuous in the sense of the entry on continuous functions on a rectangle, and $\check{G}$ of item (4) of the entry on systems of first-order differential equations (with that entry's $I$, $J$, $F$ written $\mathbb{R}$, $J$, $G$) equals $F_{f_g}$.
   - (ii) If $y_0 \in J$, then the initial value problem $y' = G(x, y)$, $y(0) = y_0$ of the entry on initial value problems and integral equations (written $y' = g(y)$, $y(0) = y_0$) has a maximal solution (in the sense of item (5) of the entry on maximal solutions). Writing it $u_{y_0}$ and its domain $I_{y_0}$, we have $I_{y_0} = I_{y_0e_1}$ and $\varphi_{y_0e_1}(t) = u_{y_0}(t)e_1$ for every $t \in I_{y_0}$. Also $u_{y_0}$ is differentiable, $u_{y_0}(t) \in J$ and $u_{y_0}'(t) = g(u_{y_0}(t))$ for every $t \in I_{y_0}$, and $u_{y_0}(0) = y_0$.
   - (iii) If $c \in J$, the following three are equivalent: $g(c) = 0$; $ce_1$ is an equilibrium point of $x' = f_g(x)$; $I_c = \mathbb{R}$ and $u_c(t) = c$ for every real number $t$. Then $c$ is called an **equilibrium point** of $y' = g(y)$, and $c$ is called stable, asymptotically stable or unstable as an equilibrium point of $y' = g(y)$ when $ce_1$ is so as an equilibrium point of $x' = f_g(x)$.
   - (iv) Let $c$ be an equilibrium point of $y' = g(y)$. Then $c$ is stable exactly when for every positive real number $\varepsilon$ there is a positive real number $\delta$ such that for every $y_0 \in J$ with $|y_0 - c| < \delta$, every real number $t$ with $0 \le t$ lies in $I_{y_0}$ and $|u_{y_0}(t) - c| < \varepsilon$ for all those $t$. And $c$ is asymptotically stable exactly when $c$ is stable and there is a positive real number $\eta$ such that for every $y_0 \in J$ with $|y_0 - c| < \eta$, $I_{y_0}$ is not bounded above and the real-valued function $u_{y_0}$ converges to $c$ at $\infty$.
   - (v) If $g$ is continuously differentiable on $J$, then $g$ satisfies the Lipschitz condition of the first sentence of (4).
5. (Equations given by a linear map) Let $T \in L(\mathbb{R}^n, \mathbb{R}^n)$, $U = \mathbb{R}^n$, and $f(x) = Tx$ for all $x$. Then $f$ satisfies the hypothesis of this entry, $I_{x_0} = \mathbb{R}$ for every $x_0 \in \mathbb{R}^n$, and $0$ is an equilibrium point.
   - (i) (Linear combinations of solutions) If $x_0$, $y_0 \in \mathbb{R}^n$ and $a$, $b$ are real numbers, then $\varphi_{ax_0 + by_0}(t) = a\varphi_{x_0}(t) + b\varphi_{y_0}(t)$ for every real number $t$.
   - (ii) (Stability) $0$ is stable exactly when for every $x_0 \in \mathbb{R}^n$ there is a real number $M$ with $\lVert \varphi_{x_0}(t) \rVert \le M$ for every real number $t$ with $0 \le t$.
   - (iii) (Asymptotic stability) $0$ is asymptotically stable exactly when for every $x_0 \in \mathbb{R}^n$, $\varphi_{x_0}(t)$ converges to $0$ as $t$ goes to $\infty$.
:::

## 직관

오른쪽 변에 시각이 들어 있지 않은 방정식 $x' = f(x)$에서는 "지금 어디에 있는가"만이 앞으로의 움직임을 정합니다. 그래서 같은 점에서 출발한 해는 언제 출발했든 같은 길을 같은 빠르기로 갑니다. (2)가 이것을 말하고, 이 때문에 안정을 정의할 때 출발 시각을 $0$ 하나로 두어도 잃는 것이 없습니다.

$f(p) = 0$인 점 $p$에서는 속도가 $0$이므로, $p$에서 출발한 해는 영원히 $p$에 머뭅니다((3)). 이런 점을 평형점이라 합니다. 평형점 가까이에서 출발한 해가 어떻게 되는지가 안정성의 물음입니다. 그릇 바닥에 놓인 구슬을 조금 밀면 바닥 가까이에서 맴돌거나(안정) 바닥으로 되돌아옵니다(점근 안정). 엎어 놓은 그릇 꼭대기에 놓인 구슬은 아무리 조금 밀어도 멀리 굴러갑니다(불안정). 비유가 맞지 않는 곳은, 구슬은 2계 방정식(위치와 속도)으로 움직이므로 위치만으로는 상태가 정해지지 않는다는 것입니다. 이 항목의 상태는 $x$ 하나뿐입니다.

정의 (a)에서 $\delta$는 $\varepsilon$에 따라 고릅니다. "가까이에서 출발하면 가까이에 머문다"를 $\varepsilon$과 $\delta$로 쓴 것이고, 연속의 정의와 같은 모양입니다. 다만 "머문다"는 앞으로의 모든 시각 $0 \le t$에 대한 말이므로, 그 해가 모든 $t \ge 0$에서 있어야 합니다. 점근 안정은 여기에 "결국 $p$로 돌아온다"를 더한 것입니다. 수렴만 하고 머무르지 않는 경우(멀리 돌았다가 돌아오는 해)를 빼려고 안정을 함께 요구합니다.

$f$가 선형사상 $T$이면 해가 모두 $\mathbb{R}$ 위에서 있고, 해의 일차결합이 해입니다((5)의 (i)). 그래서 해를 늘이고 줄이는 것만으로 "원점 가까이"와 "아무 데나"를 오갈 수 있고, 원점의 안정은 모든 해가 앞쪽으로 유계라는 것과, 점근 안정은 모든 해가 원점으로 수렴한다는 것과 같아집니다. 이 줄임은 해의 일차결합을 쓰므로 $f$가 선형사상일 때의 사실입니다.

## 성질의 증명

:::proof
아래에서 "곡선 (3)"처럼 쓴 것은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "연립 (4)"는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "최대 해 (2)"는 [[maximal-solution|최대 해]]의 번호, "연산자 노름 (2)"는 [[operator-norm|연산자 노름]]의 번호이다.

**(1)** $(t, x) \in \mathbb{R} \times U$라 하자. $U$가 열려 있으므로 $\mathbb{R}^n$의 열린 공 $B(x, r)$가 $U$에 드는 양수 $r$가 있다. $d((t, x), (s, y)) < r$이면 $d$의 정의에 의해 $\lVert x - y \rVert \le d((t, x), (s, y)) < r$이므로 $y \in U$, $(s, y) \in \mathbb{R} \times U$이다. 따라서 $\mathbb{R} \times U$는 열린집합이다. $(t, x)$를 $x$로 보내는 사상 $\pi : \mathbb{R} \times U \to U$는 같은 부등식 $\lVert x - y \rVert \le d((t, x), (s, y))$에 의해 $1$-립시츠이므로 연속이고([[lipschitz-map|립시츠 사상]]의 (3)), $F_f = f \circ \pi$이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F_f$는 연속이다. $K$가 $\mathbb{R} \times U$의 콤팩트 부분집합이면 $\pi(K)$는 [[continuous-image-of-compact|콤팩트 집합의 연속인 상]]의 (1)에 의해 $U$의 콤팩트 부분집합이다. 가정에서 $\pi(K)$에 대한 $L$을 얻는다. $K$의 같은 시각의 두 점 $(t, x)$, $(t, y)$에서 $x$, $y \in \pi(K)$이므로
$$
\begin{aligned}
&\lVert F_f(t, x) - F_f(t, y) \rVert \\
&\quad = \lVert f(x) - f(y) \rVert \le L \lVert x - y \rVert
\end{aligned}
$$
이다. 따라서 $F_f$는 상태 변수에 대하여 국소 립시츠이다. $(t_0, x_0) \in \mathbb{R} \times U$이므로 최대 해 (1), (3)에 의해 최대 해가 정확히 하나 있고 최대 구간은 최댓값도 최솟값도 갖지 않는다. $t_0 = 0$이면 초깃값 문제의 해의 정의에 의해 $0 \in I_{x_0}$이고, 해의 조건 (a)에 의해 $(t, \varphi_{x_0}(t)) \in \mathbb{R} \times U$, 곧 $\varphi_{x_0}(t) \in U$이다. $I_{x_0}$이 위로 유계가 아니면 최대 해 (3)의 (i)에 의해 $0 \le t$인 모든 $t$가 $I_{x_0}$에 든다. $I_{x_0}$이 상계 $\beta$를 가지면 $0 \le |\beta| + 1$이고 $\beta < |\beta| + 1$이므로 $|\beta| + 1 \notin I_{x_0}$이다.

**(2)** $I_{x_0}$의 서로 다른 두 원소 $s$, $s'$에 대하여 $s + t_0 \ne s' + t_0$이고, $s + t_0 < y < s' + t_0$이면 $s < y - t_0 < s'$이므로 $y - t_0 \in I_{x_0}$, $y \in I_{x_0} + t_0$이다. 따라서 $I_{x_0} + t_0$은 구간이다. 그 위의 곡선 $\psi(t) = \varphi_{x_0}(t - t_0)$을 보자. $t$에서의 값이 $t - t_0$인 함수 $I_{x_0} + t_0 \to I_{x_0}$은 미분가능하고 도함수가 $1$이므로([[derivative-rules|미분법칙]]), [[chain-rule|연쇄법칙]]에 의해 모든 $k$에서 $\psi_k$는 미분가능하고 $\psi_k'(t) = (\varphi_{x_0})_k'(t - t_0)$이다. 따라서 $\psi'(t) = \varphi_{x_0}'(t - t_0) = f(\varphi_{x_0}(t - t_0)) = F_f(t, \psi(t))$이고, $\psi(t) \in U$, $\psi(t_0) = \varphi_{x_0}(0) = x_0$이다. 곧 $\psi$는 초깃값 문제 $x' = f(x)$, $x(t_0) = x_0$의 해이다. 구간 $I'$ 위의 같은 초깃값 문제의 해 $\chi$가 있으면, 같은 계산으로 $t$에서의 값이 $\chi(t + t_0)$인 곡선은 구간 $I' - t_0 = \{s - t_0 : s \in I'\}$ 위에서 $x' = f(x)$, $x(0) = x_0$의 해이므로 최대 해 (2)에 의해 $I' - t_0 \subseteq I_{x_0}$, 곧 $I' \subseteq I_{x_0} + t_0$이다. 따라서 $\psi$는 최대 해이다.

**(3)** (a)이면 상수 곡선 $\gamma(t) = p$는 곡선 (4)에 의해 미분가능하고 $\gamma'(t) = 0 = f(p) = F_f(t, \gamma(t))$이며 $(t, p) \in \mathbb{R} \times U$이므로 (b)이다. (b)이면 $\gamma$는 $\mathbb{R}$ 위에서 초깃값 문제 $x' = f(x)$, $x(0) = p$의 해이므로 최대 해 (2)에 의해 $\mathbb{R} \subseteq I_p$이고 $\gamma = \varphi_p|_{\mathbb{R}} = \varphi_p$이다. 이것이 (c)이다. (c)이면 곡선 (4)에 의해 $0 = \varphi_p'(0) = f(\varphi_p(0)) = f(p)$이므로 (a)이다.

**(4)의 (i)** [[rn-identifications-and-concatenation|ℝⁿ 의 동일시와 이어 붙이기]]의 (2)에 의해 $\mathbb{R}^1$의 모든 원소는 $x = x_1e_1$이고 $\lVert ye_1 - ze_1 \rVert = |y - z|$이다. $y \in J$이면 $J$에 최댓값도 최솟값도 없으므로 $a < y < b$인 $a$, $b \in J$가 있다. $r = \min\{y - a, b - y\}$라 하면 $0 < r$이고, $|z - y| < r$이면 $a < z < b$이므로 $z \in J$이다. 따라서 $\lVert z - ye_1 \rVert < r$인 $z \in \mathbb{R}^1$은 $|z_1 - y| < r$이므로 $z = z_1e_1 \in U_J$이고, $U_J$는 열린집합이다. $x$를 $x_1$로 보내는 사상 $U_J \to J$와 $y$를 $ye_1$로 보내는 사상 $\mathbb{R} \to \mathbb{R}^1$은 거리를 보존하므로 연속이고, $g$는 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (2), (3)에 의해 위상의 뜻으로 연속이므로, 셋의 합성 $f_g$는 연속이다. $K$가 $U_J$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $L = 0$이 맞다. $K \ne \emptyset$이면 $K_1 = \{x_1 : x \in K\}$는 콤팩트 집합의 연속인 상의 (1)에 의해 $J$의 콤팩트 부분집합이고, $K_1$ 위의 항등함수는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 $K_1$은 최솟값 $m$과 최댓값 $m'$을 갖는다. $m < m'$이면 [[interval|구간]]의 (4)에 의해 $[m, m'] \subseteq J$이고, 가정에서 $[m, m']$에 대한 $L$을 얻는다. $m = m'$이면 $K_1$의 원소가 하나이므로 $K$도 원소가 하나이고, $L = 0$으로 둔다. 어느 경우든 $x$, $z \in K$에서
$$
\begin{aligned}
&\lVert f_g(x) - f_g(z) \rVert = |g(x_1) - g(z_1)| \\
&\quad \le L|x_1 - z_1| = L\lVert x - z \rVert
\end{aligned}
$$
이다. 따라서 $f_g$는 이 항목의 가정을 만족한다. $\mathbb{R}$과 $J$는 구간이고([[interval]]의 (2)) $g$가 연속이므로 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)에 의해 $G$는 연속이다. 연립 (4)에서 $\check{D} = \{(t, ye_1) : t \in \mathbb{R},\ y \in J\} = \mathbb{R} \times U_J$이고, $(t, x) \in \check{D}$에서 $\check{G}(t, x) = G(t, x_1)e_1 = g(x_1)e_1 = f_g(x) = F_{f_g}(t, x)$이다.

**(4)의 (ii)** (i)과 (1)에 의해 $\check{G} = F_{f_g}$는 상태 변수에 대하여 국소 립시츠이고, $y_0e_1 \in U_J$이므로 초깃값 문제 $x' = \check{G}(t, x)$, $x(0) = y_0e_1$은 구간 $I_{y_0e_1}$ 위의 해 $\varphi_{y_0e_1}$을 갖는다. 연립 (4)의 (iii)에 의해 한 변수 초깃값 문제 $y' = G(x, y)$, $y(0) = y_0$도 해를 가지므로, 최대 해 (5)에 의해 한 변수 문제의 최대 해 $u_{y_0}$이 있고 $\check{u}_{y_0}$은 $x' = \check{G}(t, x)$, $x(0) = y_0e_1$의 최대 해이다. 최대 해는 하나뿐이므로(최대 해 (1)) $\check{u}_{y_0} = \varphi_{y_0e_1}$이고, 두 함수의 정의역이 같아 $I_{y_0} = I_{y_0e_1}$, $\varphi_{y_0e_1}(t) = u_{y_0}(t)e_1$이다. 나머지는 $u_{y_0}$이 한 변수 초깃값 문제의 해라는 것([[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 정의)과 $G(t, y) = g(y)$이다.

**(4)의 (iii)** $f_g(ce_1) = g(c)e_1$이고 $ye_1 = 0$인 것은 정확히 $y = 0$일 때이므로 $g(c) = 0$인 것은 정확히 $ce_1$이 평형점일 때이다. (3)에 의해 이것은 $I_{ce_1} = \mathbb{R}$이고 $\varphi_{ce_1}$이 값이 $ce_1$인 상수일 때와 같고, (ii)에 의해 이것은 $I_c = \mathbb{R}$이고 $u_c(t) = c$일 때와 같다.

**(4)의 (iv)** $U_J$의 원소는 $y_0 \in J$에 대한 $y_0e_1$이고, $\lVert y_0e_1 - ce_1 \rVert = |y_0 - c|$, (ii)에 의해 $\lVert \varphi_{y_0e_1}(t) - ce_1 \rVert = |u_{y_0}(t) - c|$이며 $I_{y_0e_1} = I_{y_0}$이다. 이것을 안정과 점근 안정의 정의, 해가 $p$로 수렴한다는 정의에 넣으면 (iv)의 문장이 된다. 수렴에 대해서는 [[limit-at-infinity|무한대에서의 극한]]의 정의를 $S = I_{y_0}$에 쓴 것과 글자 그대로 같다.

**(4)의 (v)** $a < b$, $[a, b] \subseteq J$라 하자. $g'$은 연속이므로 $[a, b]$로의 제한도 연속이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (3)에 의해 $[a, b]$ 위의 $g'$의 최댓값 $m'$과 최솟값 $m$이 있다. $L = \max\{|m|, |m'|\}$이라 하면 $[a, b]$에서 $|g'| \le L$이다. $y < z$인 $y$, $z \in [a, b]$에서 [[mean-value-theorem|평균값 정리]]에 의해 $g(z) - g(y) = g'(\xi)(z - y)$인 $\xi \in (y, z)$가 있으므로 $|g(y) - g(z)| \le L|y - z|$이다. $y = z$이면 양쪽이 $0$이다.

**(5)** 연산자 노름 (2)에 의해 $T$는 연속이고 $\lVert T \rVert_{\mathrm{op}}$-립시츠이므로 $f$는 가정을 만족한다($L = \lVert T \rVert_{\mathrm{op}}$). [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (7)을 $S = \mathbb{R}$, 모든 $t$에서 $A(t) = T$, $b(t) = 0$, $K = \lVert T \rVert_{\mathrm{op}}$로 쓰면 $F_f$는 $\mathbb{R} \times \mathbb{R}^n$ 전체에서 상태 변수에 대하여 $\lVert T \rVert_{\mathrm{op}}$-립시츠이다. $F_f$는 (1)에 의해 연속이므로 [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 (1), (3)을 $I = \mathbb{R}$에 쓰면 초깃값 문제 $x' = f(x)$, $x(0) = x_0$은 $\mathbb{R}$ 위의 해를 갖고, 최대 해 (2)에 의해 $\mathbb{R} \subseteq I_{x_0}$, 곧 $I_{x_0} = \mathbb{R}$이다. $T0 = 0$이므로 $0$은 평형점이다.

(i) $\psi = a\varphi_{x_0} + b\varphi_{y_0}$이라 하면 곡선 (3)에 의해 $\psi$는 미분가능하고, $T$가 선형이므로
$$
\begin{aligned}
\psi'(t) &= aT\varphi_{x_0}(t) + bT\varphi_{y_0}(t) \\
&= T\psi(t)
\end{aligned}
$$
이며 $\psi(0) = ax_0 + by_0$이다. 최대 해 (2)에 의해 $\psi = \varphi_{ax_0 + by_0}$이다.

따라서 실수 $t$마다 $x_0$을 $\varphi_{x_0}(t)$로 보내는 함수 $\Gamma_t : \mathbb{R}^n \to \mathbb{R}^n$은 선형사상이다. (ii)와 (iii)의 증명에서 이것을 쓴다.

(ii) $0$이 안정이라 하자. 정의 (a)를 $\varepsilon = 1$에 쓴 $\delta$를 잡는다. $x_0 = 0$이면 (3)에 의해 $\varphi_0 = 0$이므로 $M = 0$이면 된다. $x_0 \ne 0$이면 $s = \delta / (2\lVert x_0 \rVert)$라 하자. $\lVert sx_0 \rVert = \delta/2 < \delta$이므로 $0 \le t$에서 $\lVert \varphi_{sx_0}(t) \rVert < 1$이고, (i)에 의해 $\varphi_{sx_0} = s\varphi_{x_0}$이므로 $\lVert \varphi_{x_0}(t) \rVert < s^{-1} = 2\lVert x_0 \rVert / \delta$이다. 거꾸로, 모든 해가 앞쪽으로 유계라 하자. $k \in \{1, \dots, n\}$마다 $0 \le t$에서 $\lVert \varphi_{e_k}(t) \rVert \le M_k$인 실수 $M_k$가 있고, 유한집합 $\{M_1, \dots, M_n\}$의 최댓값을 $c$라 하자([[maximum-of-finite-set|유한집합의 최댓값]]의 (1)). $0 \le \lVert \varphi_{e_1}(0) \rVert \le c$이다. $0 \le t$이면 연산자 노름 (5)의 (i)에 의해 모든 $j$, $k$에서 $|[\Gamma_t]_{j,k}| \le \lVert \Gamma_t e_k \rVert = \lVert \varphi_{e_k}(t) \rVert \le c$이므로, 같은 항목의 (5)의 (iii)에 의해 $\lVert \Gamma_t \rVert_{\mathrm{op}} \le n^2c$이고, 연산자 노름 (2)에 의해 모든 $x_0$에서 $\lVert \varphi_{x_0}(t) \rVert \le n^2c\lVert x_0 \rVert$이다. 양수 $\varepsilon$에 대하여 $\delta = \varepsilon / (n^2c + 1)$이라 하면, $\lVert x_0 \rVert < \delta$이고 $0 \le t$일 때
$$
\begin{aligned}
\lVert \varphi_{x_0}(t) \rVert &\le n^2c\,\delta \\
&= \frac{n^2c}{n^2c + 1}\,\varepsilon < \varepsilon
\end{aligned}
$$
이다. $I_{x_0} = \mathbb{R}$이므로 $0 \le t$인 모든 $t$가 $I_{x_0}$에 든다. 따라서 $0$은 안정이다.

(iii) $0$이 점근 안정이고 $\eta$가 정의 (b)의 것이라 하자. $x_0 = 0$이면 $\varphi_0 = 0$이 $0$으로 수렴한다. $x_0 \ne 0$이면 $s = \eta / (2\lVert x_0 \rVert)$에 대하여 $\lVert sx_0 \rVert < \eta$이므로 $\varphi_{sx_0}$이 $0$으로 수렴한다. 양수 $\varepsilon$에 대하여 $\varepsilon s$에 맞는 $K$를 잡으면 $K < t$에서 $\lVert \varphi_{x_0}(t) \rVert = s^{-1}\lVert \varphi_{sx_0}(t) \rVert < \varepsilon$이다($\varphi_{sx_0} = s\varphi_{x_0}$는 (i)). $I_{x_0} = \mathbb{R}$은 위로 유계가 아니므로 $\varphi_{x_0}$은 $0$으로 수렴한다. 거꾸로, 모든 해가 $0$으로 수렴한다고 하자. $x_0$을 하나 고정하고 $\varepsilon = 1$에 맞는 $K$를 잡아 $K' = \max\{K, 1\}$이라 하자. $t$에서의 값이 $\lVert \varphi_{x_0}(t) \rVert$인 함수는 곡선 (2), [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (3)($p = 0$), 연속함수의 합성의 (1)에 의해 연속이므로, 해석학 입문의 연속과 같다의 (3)과 콤팩트 공간 위의 최대·최소 정리의 (3)에 의해 $[0, K']$ 위에서 최댓값 $m$을 갖는다. 그러면 $0 \le t$인 모든 $t$에서 $\lVert \varphi_{x_0}(t) \rVert \le \max\{m, 1\}$이다. 따라서 모든 해가 앞쪽으로 유계이고, (ii)에 의해 $0$은 안정이다. $\eta = 1$로 두면 정의 (b)의 수렴은 가정이다. 따라서 $0$은 점근 안정이다.
:::

## 예시와 반례

:::example[좌표마다 줄어드는 평면의 방정식]
$n = 2$, $U = \mathbb{R}^2$이고 $f(x) = (-x_1, -3x_2)$라 합시다. $f$는 선형사상이므로 (5)가 적용되고, 평형점은 $(-x_1, -3x_2) = (0, 0)$인 $x = 0$ 하나입니다. $x_0 = (a, b)$이면 $\varphi(t) = (a\exp(-t), b\exp(-3t))$는 곡선의 미분이 성분별이라는 것, [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄법칙]]에 의해 $\varphi'(t) = (-a\exp(-t), -3b\exp(-3t)) = f(\varphi(t))$이고 $\varphi(0) = (a, b)$이므로, 최대 해 (2)에 의해 $\varphi_{x_0} = \varphi$입니다. $0 \le t$이면 지수함수의 (1), (2)에 의해 $0 < \exp(-3t) \le \exp(-t) \le 1$이므로
$$
\begin{aligned}
\lVert \varphi_{x_0}(t) \rVert^2 &= a^2\exp(-2t) \\
&\quad + b^2\exp(-6t) \\
&\le \exp(-2t)\lVert x_0 \rVert^2
\end{aligned}
$$
이고 $\lVert \varphi_{x_0}(t) \rVert \le \exp(-t)\lVert x_0 \rVert \le \lVert x_0 \rVert$입니다. 모든 해가 앞쪽으로 유계입니다. 또 양수 $\varepsilon$이 주어지면 지수함수의 (4)에 의해 실수 $K$가 있어 $x < K$이면 $\exp(x) < \varepsilon(\lVert x_0 \rVert + 1)^{-1}$이므로, $-K < t$이면 $\lVert \varphi_{x_0}(t) \rVert \le \exp(-t)\lVert x_0 \rVert < \varepsilon$입니다. 따라서 모든 해가 $0$으로 수렴합니다. (5)의 (iii)에 의해 원점은 점근 안정입니다. 정의 (a)의 $\delta$는 $\varepsilon$ 자신으로 잡을 수 있습니다.
:::

:::counterexample[모든 점이 평형점인 방정식]
$U = \mathbb{R}^n$이고 $f(x) = 0$이라 합시다. 모든 점이 평형점이고, (3)에 의해 모든 해는 상수 $\varphi_{x_0}(t) = x_0$입니다. 원점은 안정입니다. $\lVert x_0 \rVert < \varepsilon$이면 $\lVert \varphi_{x_0}(t) \rVert = \lVert x_0 \rVert < \varepsilon$이므로 $\delta = \varepsilon$이면 됩니다. 그러나 점근 안정은 아닙니다. 어떤 양수 $\eta$를 잡아도 $x_0 = (\eta/2)e_1$에서 출발한 해는 늘 $\lVert x_0 \rVert = \eta/2$만큼 떨어져 있어 $0$으로 수렴하지 않습니다. 안정은 점근 안정보다 약한 조건입니다.
:::

:::counterexample[한 좌표는 줄고 한 좌표는 늘어나는 방정식]
$n = 2$, $U = \mathbb{R}^2$, $f(x) = (-x_1, 2x_2)$라 합시다. 위 예시와 같은 계산으로 $x_0 = (a, b)$의 해는 $\varphi_{x_0}(t) = (a\exp(-t), b\exp(2t))$입니다. $b \ne 0$이면 $\lVert \varphi_{x_0}(t) \rVert \ge |b|\exp(2t)$이고, [[exponential-function|지수함수]]의 (4)에 의해 $\exp(2t)$는 $0 \le t$인 $t$에서 얼마든지 커지므로 이 해는 앞쪽으로 유계가 아니고, (5)의 (ii)에 의해 원점은 불안정입니다. 원점에 아무리 가까운 $(0, b)$에서 출발해도 해는 멀어집니다. 첫째 좌표축 위에서 출발한 해 $(a\exp(-t), 0)$만은 원점으로 수렴하므로, 원점 가까이에서 출발한 해 가운데 원점으로 수렴하는 것이 있다는 것만으로는 안정이 따라 나오지 않습니다.
:::

## 확인 질문

:::check[$n = 2$이고 $f(x) = (x_1, 0)$일 때 평형점은 무엇인가? 선형사상의 방정식의 평형점은 원점뿐인가?]
$f(x) = 0$인 것은 정확히 $x_1 = 0$일 때이므로 평형점은 $(0, y)$ 꼴의 점 전체, 곧 둘째 좌표축 전체입니다. 선형사상 $T$의 평형점은 $Tx = 0$인 $x$, 곧 $T$의 핵의 원소 전체이고, 원점뿐인 것은 정확히 핵이 $\{0\}$일 때입니다.
:::

:::check[$n = 2$이고 $f(x) = (0, -x_2)$일 때 원점은 안정인가, 점근 안정인가?]
$x_0 = (a, b)$의 해는 $\varphi_{x_0}(t) = (a, b\exp(-t))$입니다. $0 \le t$에서 $\lVert \varphi_{x_0}(t) \rVert \le \lVert x_0 \rVert$이므로 모든 해가 앞쪽으로 유계이고, (5)의 (ii)에 의해 원점은 안정입니다. 그러나 $a \ne 0$이면 해는 $(a, 0)$으로 수렴하고 $\lVert \varphi_{x_0}(t) \rVert \ge |a|$이므로 $0$으로 수렴하지 않습니다. (5)의 (iii)에 의해 원점은 점근 안정이 아닙니다.
:::

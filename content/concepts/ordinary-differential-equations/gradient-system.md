---
title: 그래디언트계
title_en: Gradient Systems
aliases: [그래디언트 흐름, 기울기계, gradient system, gradient flow, steepest descent, negative gradient flow]
kind: theorem
field: ordinary-differential-equations
msc: ["34D05", "37C10", "34C05"]
level: undergrad
proof: full
summary: "함수가 가장 빨리 줄어드는 방향으로 움직이는 방정식을 다룬다. 해를 따라 함수는 줄기만 하므로 주기해가 없고, 해가 끝없이 되찾아오는 점은 모두 평형점이다. 평형점이 점근 안정일 조건을 함수의 엄격한 극소로 적고, 평형점에서 전미분의 고윳값이 모두 실수임을 증명한다."
requires: [set, subset, function, finite-set, derivatives-of-cosine-and-sine, fundamental-theorem-of-calculus-second-form, real-number-arithmetic, real-order-axioms, order-properties-of-reals, injective-surjective-bijective, derivative-and-monotonicity, limit-at-infinity, limits-of-monotone-functions, real-function-space, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, continuous-map, continuity-in-metric-spaces, compact-space, partial-derivative, second-partial-derivatives, hessian-matrix, local-extremum-and-partial-derivatives, second-derivative-test-in-rn, total-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-maps-are-locally-lipschitz, vector-fields-and-forms, matrix, eigenvalue-and-eigenvector, self-adjoint-map, eigenvalues-of-complex-self-adjoint-map, eigenvalues-of-complexified-real-matrix, complex-number, complex-roots-of-characteristic-polynomial, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lyapunov-stability-theorem]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, Problem 6.19 (Gradient systems) (p.203)"
    checked: original
    note: "출처 Problem 6.19 는 f(x) = −grad V(x) 꼴의 방정식을 'a gradient system' 이라 하고, V 의 리 도함수를 계산해 고정점의 안정성을 조사하라고 한다. (1)과 (5)이다. 풀이는 적혀 있지 않다."
  - ref: planetmath-dynamical-systems
    loc: "gradient system, 34A34-GradientSystem.tex:54–66"
    checked: original
    note: "출처는 무한 번 미분가능한 V : ℝⁿ → ℝ 의 gradient system 에 대하여 네 성질을 증명 없이 적는다: 평형점에서 선형화한 것의 고윳값이 실수이다((6)), x₀ 이 'an isolated minimum of V' 이면 점근 안정이다, 평형점이 아닌 해를 따라 V 는 순감소이고 준위 곡선에 수직이다((2)와 직관), 주기해가 없다((2)). 이 항목은 V 가 열린집합 위에서 두 번 연속미분가능하다고만 가정한다. 'isolated minimum' 은 엄격한 극소만을 뜻하는지 근방에 다른 평형점이 없다는 것까지 뜻하는지 적혀 있지 않으므로 (5)는 두 조건을 나누어 적는다. 반례 '엄격한 극소이지만 점근 안정이 아닌 평형점'의 평형점은 앞의 뜻으로만 고립되어 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이다. $V : U \to \mathbb{R}$는 [[second-partial-derivatives|이계 편도함수]]의 뜻으로 두 번 연속미분가능하고, $\operatorname{grad} V$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. 모든 $x \in U$에서
$$
f(x) = -\operatorname{grad} V(x)
$$
라 하고, 방정식 $x' = f(x)$를 $V$의 **그래디언트계**(gradient system)라 한다. 아래 (1)에 의해 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, 안정, 점근 안정, 해의 수렴은 그 항목의 것이고, 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. 엄격한 극소는 [[second-derivative-test-in-rn|다변수 이계 판정법]], 헤세 행렬 $\operatorname{Hess} V(p)$는 [[hessian-matrix|헤세 행렬]], 야코비 행렬 $[Df(p)]$는 [[jacobian-matrix|야코비 행렬]]의 것이고, 특성다항식의 복소수 근은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다. 아래에서 $x$, $p \in U$이다.

1. (해를 따른 도함수) $f$는 연속미분가능하고 $V_f(x) = -\lVert \operatorname{grad} V(x) \rVert^2 \le 0$이다. 다음 셋은 서로 같은 말이다: $x$는 평형점이다; $\operatorname{grad} V(x) = 0$이다; $V_f(x) = 0$이다.
2. (순감소) $x$가 평형점이 아니면 $t \in I_x$에서의 값이 $V(\varphi_x(t))$인 함수는 순감소이고 $\varphi_x$는 단사이다. 따라서 그래디언트계에는 주기해가 없다.
3. (ω-극한집합) $0 \le t$인 모든 실수 $t$가 $I_x$에 들면 $\omega_f(x)$의 모든 점은 평형점이다.
4. (평형점으로의 수렴) $K$가 $U$의 콤팩트 부분집합이고 $K$에 든 평형점이 유한 개이며, $0 \le t_1$인 $t_1 \in I_x$가 있어 $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. 그러면 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $K$에 든 한 평형점으로 수렴한다.
5. (엄격한 극소와 안정)
   - (i) $V$가 $p$에서 엄격한 극소이면 $p$는 평형점이고 안정이다.
   - (ii) $p$가 점근 안정인 평형점인 것은 정확히, $V$가 $p$에서 엄격한 극소이고 $0 < \lVert y - p \rVert < \eta$인 모든 $y \in U$가 평형점이 아닌 양수 $\eta$가 있을 때이다.
6. (전미분의 고윳값) $[Df(p)] = -\operatorname{Hess} V(p)$이고 이 행렬은 대칭행렬이다. 이 행렬의 특성다항식의 복소수 근은 모두 실수이다. 곧 모두 $[Df(p)]$의 고윳값인 실수를 복소수로 본 것이다.
:::

:::english
$n$ is a natural number and $U$ is an open subset of $\mathbb{R}^n$. $V : U \to \mathbb{R}$ is twice continuously differentiable in the sense of the entry on second-order partial derivatives, and $\operatorname{grad} V$ is that of the entry on vector fields and forms. For all $x \in U$ let
$$
f(x) = -\operatorname{grad} V(x),
$$
and call the equation $x' = f(x)$ the **gradient system** of $V$. By (1) below, $f$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, stability, asymptotic stability and convergence of solutions are those of that entry, periodic solutions are those of the entry on orbits and periodic solutions, $\omega_f(x)$ is that of the entry on the ω-limit set, and the derivative along solutions $V_f$ is that of the entry on derivatives along solutions and first integrals. Strict relative minima are those of the entry on the second derivative test, the Hessian matrix $\operatorname{Hess} V(p)$ is that of the entry on the Hessian matrix, the Jacobian matrix $[Df(p)]$ is that of the entry on the Jacobian matrix, and complex roots of the characteristic polynomial are those of the entry on them. Below, $x, p \in U$.

1. (Derivative along solutions) $f$ is continuously differentiable and $V_f(x) = -\lVert \operatorname{grad} V(x) \rVert^2 \le 0$. The following three are equivalent: $x$ is an equilibrium point; $\operatorname{grad} V(x) = 0$; $V_f(x) = 0$.
2. (Strict decrease) If $x$ is not an equilibrium point, then the function whose value at $t \in I_x$ is $V(\varphi_x(t))$ is strictly decreasing and $\varphi_x$ is injective. Hence a gradient system has no periodic solutions.
3. (ω-limit sets) If every real $t$ with $0 \le t$ belongs to $I_x$, then every point of $\omega_f(x)$ is an equilibrium point.
4. (Convergence to an equilibrium point) Let $K$ be a compact subset of $U$ that contains only finitely many equilibrium points, and suppose that there is $t_1 \in I_x$ with $0 \le t_1$ such that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$. Then $\varphi_x(t)$ converges, as $t$ tends to $\infty$, to one of the equilibrium points in $K$.
5. (Strict minima and stability)
   - (i) If $V$ has a strict relative minimum at $p$, then $p$ is an equilibrium point and is stable.
   - (ii) $p$ is an asymptotically stable equilibrium point exactly when $V$ has a strict relative minimum at $p$ and there is a positive $\eta$ such that no $y \in U$ with $0 < \lVert y - p \rVert < \eta$ is an equilibrium point.
6. (Eigenvalues of the total derivative) $[Df(p)] = -\operatorname{Hess} V(p)$, and this matrix is symmetric. All complex roots of the characteristic polynomial of this matrix are real; that is, each of them is a real eigenvalue of $[Df(p)]$ regarded as a complex number.
:::

## 직관

$V$의 그래프를 산과 골짜기가 있는 지형이라고 합시다. $\operatorname{grad} V(x)$는 가장 가파르게 올라가는 방향이므로 $-\operatorname{grad} V(x)$는 가장 가파르게 내려가는 방향입니다. 그래디언트계의 해는 매 순간 그 방향으로, 기울기만큼의 빠르기로 내려갑니다. 준위집합에 접하는 방향으로는 $V$가 변하지 않고 해는 그 방향에 수직으로 움직입니다.

내려가기만 하는 해는 떠난 곳으로 되돌아올 수 없습니다. 그래서 주기해가 없습니다. 해가 먼 뒤에 되풀이해 찾아오는 점이 있다면 그 점에서는 더 내려갈 수 없어야 하므로 평형점입니다. 해가 콤팩트 집합에 머물고 그 안의 평형점이 유한 개이면 해는 그 가운데 하나로 갑니다.

(5)의 (i)은 골짜기의 밑바닥 가까이에서 출발하면 밑바닥에서 멀어지지 못한다는 말입니다. 그런데 밑바닥이 엄격한 극소이더라도 그 옆 비탈에 평평한 턱이 얼마든지 가까이 있으면 해가 턱에서 멈출 수 있습니다. (ii)는 그런 턱이 없다는 조건까지 더하면 해가 밑바닥으로 간다는 것이고, 거꾸로 해가 모두 밑바닥으로 간다면 두 조건이 모두 성립한다는 것입니다.

(6)은 평형점에서의 전미분에 관한 말입니다. 상수계수 선형 연립 방정식에서 도는 움직임은 실수가 아닌 복소수 근에서 나오는데, 대칭행렬에는 그런 근이 없습니다.

## 증명

:::idea
$V$가 해를 따른 도함수가 $-\lVert f \rVert^2$인 함수이므로 앞의 세 항목을 $V$에 쓴다. (3)에서는 ω-극한집합의 점 하나가 $V(\varphi_x(t))$의 하계를 준다. (5)의 (ii)의 정방향은 $p$로 수렴하는 해를 따라 $V$가 $V(p)$로 내려온다는 것이다. (6)은 대칭행렬의 고윳값에 관한 사실이다.
:::

:::hint
(3)에서 $y \in \omega_f(x)$이면 해는 $y$ 가까이로 끝없이 되찾아온다. $V(\varphi_x(t))$가 $V(y)$보다 작아질 수 있는가?
:::

:::hint
(5)의 (ii)에서 $p$ 가까이의 $y \ne p$가 평형점이면 $\varphi_y$는 어디로 가는가? 평형점이 아니면 $V(y)$와 $V(p)$ 가운데 어느 쪽이 큰가?
:::

:::proof
"도함수 (n)"은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 번호이다.

**(1)** [[hessian-matrix|헤세 행렬]]의 (1)에 의해 $V$와 모든 $\partial_\ell V$는 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $\ell$번째 성분 함수가 $-\partial_\ell V$인 $f$는 연속미분가능하다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$는 평형점과 점근 안정의 가정을 만족한다. 정의에 의해
$$
\begin{aligned}
V_f(x) &= \langle \operatorname{grad} V(x), -\operatorname{grad} V(x) \rangle \\
&= -\lVert \operatorname{grad} V(x) \rVert^2
\end{aligned}
$$
이다. 노름이 $0$인 벡터는 $0$뿐이고 $f(x) = -\operatorname{grad} V(x)$이므로 세 말은 서로 같다.

**(2)** $x$가 평형점이 아니면 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 모든 $t \in I_x$에서 $\varphi_x(t)$는 평형점이 아니고, (1)에 의해 $V_f(\varphi_x(t)) < 0$이다. 도함수 (3)에 의해 $V(\varphi_x(t))$는 $I_x$에서 순감소이다. $s < t$이면 $V(\varphi_x(t)) < V(\varphi_x(s))$이므로 $\varphi_x(s) \ne \varphi_x(t)$이고 $\varphi_x$는 단사이다. $\varphi_x$가 주기해이면 $x$는 평형점이 아니고 $\varphi_x(T) = x = \varphi_x(0)$인 양수 $T \in I_x$가 있어 단사라는 것과 어긋난다.

**(3)** $y \in \omega_f(x)$라 하자. $0 \le t$에서의 값이 $V(\varphi_x(t))$인 함수는 도함수 (3)과 (1)에 의해 단조감소이다.

*$0 \le t$인 모든 $t$에서 $V(y) \le V(\varphi_x(t))$이다.* $V(\varphi_x(t_0)) < V(y)$인 $t_0 \ge 0$이 있다고 하고 $\varepsilon = V(y) - V(\varphi_x(t_0))$이라 하자. $V$가 $y$에서 연속이므로 양수 $\delta$가 있어 $\lVert z - y \rVert < \delta$인 $z \in U$에서 $|V(z) - V(y)| < \varepsilon$이다. ω-극한집합의 정의에 의해 $t_0 \le t$이고 $\lVert \varphi_x(t) - y \rVert < \delta$인 $t$가 있고, $V(\varphi_x(t)) > V(y) - \varepsilon = V(\varphi_x(t_0))$이어서 단조감소라는 것과 어긋난다.

따라서 $V(\varphi_x(t))$는 아래로 유계이고 [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 실수 $\ell$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (7)과 (3)에 의해 $\omega_f(x)$에서 $V$의 값은 $\ell$이고 $\omega_f(x)$는 불변이다. 그러므로 모든 $t \in I_y$에서 $V(\varphi_y(t)) = \ell$이고, 도함수 (1)에 의해 $V_f(y) = 0$이다. (1)에 의해 $y$는 평형점이다.

**(4)** [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1), (2)에 의해 $\omega_f(x)$가 정의되고 $\omega_f(x) \subseteq K$이다. (3)에 의해 그 점은 모두 평형점이므로 $\omega_f(x)$는 유한집합이고, 같은 항목의 (6)에 의해 $\varphi_x(t)$는 $\omega_f(x)$의 한 점인 평형점으로 수렴한다.

**(5)의 (i)** $V$가 $p$에서 엄격한 극소이면 [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (1)에 의해 극소이고, [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)에 의해 $\operatorname{grad} V(p) = 0$이므로 (1)에 의해 $p$는 평형점이다. $O = B(p, \delta) \subseteq U$이고 $x \ne p$인 모든 $x \in O$에서 $V(p) < V(x)$인 양수 $\delta$를 잡고, $x \in O$에서 $W(x) = V(x) - V(p)$라 하자. $W$는 연속미분가능하고 $\operatorname{grad} W = \operatorname{grad} V$이므로 $O$에서 $W_f = V_f \le 0$이다. 따라서 $W$는 $O$에서 $p$의 랴푸노프 함수이고, [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $p$는 안정이다.

**(5)의 (ii)** 두 조건이 성립한다고 하자. (i)의 $\delta$를 $\delta \le \eta$로 잡으면 $x \ne p$인 모든 $x \in O$는 평형점이 아니므로 (1)에 의해 $W_f(x) = V_f(x) < 0$이다. $W$는 강한 랴푸노프 함수이고, 랴푸노프의 안정 정리의 (2)에 의해 $p$는 점근 안정이다.

거꾸로 $p$가 점근 안정이라 하자. 양수 $\eta$가 있어 $\lVert y - p \rVert < \eta$인 모든 $y \in U$에서 $\varphi_y(t)$는 $p$로 수렴한다. $y \ne p$이고 $\lVert y - p \rVert < \eta$라 하자. $y$가 평형점이면 $\varphi_y$는 값이 $y$인 상수이므로 $p$로 수렴하지 않는다. 따라서 $y$는 평형점이 아니고, (2)에 의해 $V(\varphi_y(t))$는 순감소이다. $1 \le t$이면 $V(\varphi_y(t)) \le V(\varphi_y(1)) < V(\varphi_y(0)) = V(y)$이다. $V$가 $p$에서 연속이고 $\varphi_y(t)$가 $p$로 수렴하므로, 모든 양수 $\varepsilon$에 대하여 $V(p) < V(\varphi_y(t)) + \varepsilon \le V(\varphi_y(1)) + \varepsilon$인 $t \ge 1$이 있다. 따라서 $V(p) \le V(\varphi_y(1)) < V(y)$이다. 곧 $V$는 $p$에서 엄격한 극소이고 $0 < \lVert y - p \rVert < \eta$인 $y$는 평형점이 아니다.

**(6)** 야코비 행렬의 (2)에 의해 $[Df(p)]$의 $(\ell, m)$ 성분은 $\partial_m f_\ell(p) = -\partial_m \partial_\ell V(p)$이고, 이것은 $-\operatorname{Hess} V(p)$의 $(\ell, m)$ 성분이다. 헤세 행렬의 (2)와 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (5)에 의해 $A = -\operatorname{Hess} V(p)$는 대칭행렬이다. 복소수 $w$가 $A$의 특성다항식의 복소수 근이면 [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)에 의해 $w$는 $\iota(A)$의 고윳값이고, [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]의 (5)에 의해 $A$의 고윳값인 실수 $\lambda$가 있어 $w = \iota(\lambda)$이다.
:::

## 예시와 반례

:::example[골짜기가 둘인 함수]
$n = 2$, $U = \mathbb{R}^2$이고 $V(x) = (x_1^2 - 1)^2 + x_2^2$이라 합시다. $\operatorname{grad} V(x) = (4x_1(x_1^2 - 1),\ 2x_2)$이므로 방정식은 $x_1' = -4x_1(x_1^2 - 1)$, $x_2' = -2x_2$이고 평형점은 $(-1, 0)$, $(0, 0)$, $(1, 0)$의 셋입니다. $V(x) \le c$이면 $(x_1^2 - 1)^2 \le c$이고 $x_2^2 \le c$이므로 $\{y : V(y) \le V(x)\}$는 유계인 닫힌집합, 곧 콤팩트이고 해를 따른 도함수와 제일적분의 (4)에 의해 앞쪽 불변입니다. (4)에 의해 모든 해가 세 평형점 가운데 하나로 수렴합니다.

$(\pm 1, 0)$에서 $V$의 값은 $0$이고 다른 점에서는 양수이므로 두 점은 엄격한 극소이고, 평형점이 셋뿐이므로 (5)에 의해 점근 안정입니다. $(0, 0)$에서는 $0 < a < 1$일 때 $V(a, 0) = (1 - a^2)^2 < 1 = V(0, 0)$이므로 극소가 아니고, (5)에 의해 점근 안정이 아닙니다.
:::

:::example[한 변수의 그래디언트계]
$n = 1$이고 $V(x) = x_1^4/4 - x_1^2/2$이면 방정식은 $y' = y - y^3$입니다. $V$는 $-e_1$과 $e_1$에서 엄격한 극소이고 $0$에서 엄격한 극대입니다. 한 변수 방정식 $y' = g(y)$에서 $g$가 열린구간 위에서 연속미분가능하면 $-g$의 원시함수 $V$는 두 번 연속미분가능하고, 이 방정식은 $V$의 그래디언트계입니다. 두 변수에는 아래 반례처럼 그렇지 않은 방정식이 있습니다.
:::

:::counterexample[그래디언트계로 쓸 수 없는 방정식]
$f(x) = (-x_2, x_1)$은 어떤 두 번 연속미분가능한 $V : \mathbb{R}^2 \to \mathbb{R}$에 대해서도 $-\operatorname{grad} V$가 아닙니다. 원점이 아닌 점에서 출발한 해가 모두 주기해여서 (2)와 어긋나기 때문입니다. $[Df(0)]$의 성분은 차례로 $0$, $-1$, $1$, $0$이어서 대칭행렬이 아니라는 것으로도 알 수 있습니다((6)).
:::

:::counterexample[엄격한 극소이지만 점근 안정이 아닌 평형점]
$n = 1$이고 $y \in \mathbb{R}$에서 $g(0) = 0$, $y \ne 0$이면 $g(y) = y^5\sin^2(1/y)$라 합시다. $y \ne 0$에서 [[derivatives-of-cosine-and-sine|코사인과 사인의 미분]]에 의해
$$
\begin{aligned}
g'(y) &= 5y^4\sin^2(1/y) \\
&\quad - 2y^3\sin(1/y)\cos(1/y)
\end{aligned}
$$
이고 $|g(y)| \le |y|^5$이므로 $g'(0) = 0$이며, $g'$은 $0$에서도 연속입니다. $V(x) = \int_0^{x_1} g$로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]에 의해 $V$는 두 번 연속미분가능하고 그래디언트계는 $y' = -g(y)$입니다. $g$는 $0 < y$에서 $0$ 이상이고 $y < 0$에서 $0$ 이하이며, $g$의 값이 $0$이 아닌 점이 $0$의 양쪽에 얼마든지 가까이 있으므로 $y \ne 0$이면 $V(ye_1) > 0$입니다. 곧 $V$는 $0$에서 엄격한 극소이고 (5)의 (i)에 의해 $0$은 안정입니다. 그러나 자연수 $k$마다 $y = 1/(k\pi)$가 평형점이므로 (5)의 (ii)에 의해 $0$은 점근 안정이 아닙니다.
:::

## 확인 질문

:::check[(4)에서 콤팩트 집합에 머문다는 가정을 빼면 해가 어느 평형점으로도 수렴하지 않을 수 있는가?]
그렇습니다. $n = 1$, $U = \mathbb{R}^1$이고 $V(x) = -x_1$이면 $f$의 값은 언제나 $e_1$이고 평형점이 없습니다. $0$에서 출발한 해 $te_1$은 $0$ 이상인 모든 시각에서 있지만 수렴하지 않습니다. 이때 $\omega_f(0) = \emptyset$이므로 (3)은 성립합니다.
:::

:::check[$V$가 $p$에서 엄격한 극소가 아니면 $p$는 언제나 불안정한가?]
그렇지 않습니다. $V$가 상수함수이면 모든 점이 평형점이고 모든 해가 상수이므로 모든 점이 안정입니다. 어느 점도 엄격한 극소가 아닙니다. (5)의 (ii)가 말하는 것은 이때 점근 안정이 아니라는 것까지입니다.
:::

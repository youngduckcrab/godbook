---
title: 평면의 해밀턴계
title_en: Hamiltonian Systems in the Plane
aliases: [해밀토니안, 해밀턴 방정식, 보존계, Hamiltonian, Hamilton's equations, conservative system]
kind: theorem
field: ordinary-differential-equations
msc: ["37J25", "34D20", "34C05"]
level: undergrad
proof: full
summary: "두 변수 함수의 그래디언트를 직각으로 돌린 것을 오른쪽 변으로 하는 평면의 방정식에서 그 함수가 제일적분임을 보인다. 함수의 엄격한 극점은 안정인 평형점이고 점근 안정인 평형점은 없으며, 헤세 행렬의 행렬식의 부호로 안정과 불안정을 가른다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, open-ball, partial-derivative, continuously-differentiable-map, second-partial-derivatives, hessian-matrix, second-derivative-test-in-rn, jacobian-matrix, vector-fields-and-forms, matrix, matrix-vector-product, trace, determinant, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, derivative-along-solutions, lyapunov-stability-theorem, lyapunov-function-examples, gradient-system, exponential-function, linearization-at-an-equilibrium, planar-equilibrium-types]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, 식 (6.52), (6.53) (p.206); 8.3절 Hamiltonian mechanics (pp.239–241)"
    checked: original
    note: "출처는 H(p, q) 에 대하여 q̇ = ∂H/∂p, ṗ = −∂H/∂q 로 쓴다. 이 항목의 x₁, x₂ 는 출처의 q, p 이다. 8.3절은 여러 자유도에서 H 가 constant of motion 임을 계산하고(p.240), 해밀턴 벡터장의 발산이 0 이라는 것에서 부피가 보존된다고 적는다(p.241). 발산이 0 이라는 것이 (4)의 대각합이 0 이라는 것과 같은 계산이다. 6.7절의 Newton's equation 에 대한 물음 'a fixed point cannot be asymptotically stable (why?)'(p.204)가 (3)의 특별한 경우이다."
  - ref: lebl-diffyqs
    loc: "8.2.4 소절 Conservative equations (pp.361–362)"
    checked: original
    note: "출처는 x″ + f(x) = 0 꼴에서만 y²/2 + ∫f(x)dx 를 Hamiltonian 이라 부르고, 고윳값이 부호가 다른 두 실수이거나 순허수라서 평형점이 안장점이거나 안정한 중심점이고 sink 나 source 는 없다고 한다. (3)과 (4)의 특별한 경우이다. 출처는 f′(x) = 0 인 평형점을 이 분류에서 뺀다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $H : U \to \mathbb{R}$는 [[second-partial-derivatives|이계 편도함수]]의 뜻으로 두 번 연속미분가능하다. $x \in U$에서
$$
f(x) = \bigl(\partial_2 H(x),\ -\partial_1 H(x)\bigr)
$$
라 하고, 방정식 $x' = f(x)$를 $H$의 **해밀턴계**(Hamiltonian system), $H$를 그 **해밀토니안**(Hamiltonian)이라 한다. $f$는 연속미분가능하고 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다(아래 증명). 평형점, 안정, 점근 안정, 불안정은 그 항목의 것이고, 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 그래디언트 $\operatorname{grad} H$는 [[vector-fields-and-forms|벡터장과 형식]], 엄격한 극소와 엄격한 극대는 [[second-derivative-test-in-rn|다변수 이계 판정법]], 헤세 행렬 $\operatorname{Hess} H(p)$는 [[hessian-matrix|헤세 행렬]]의 것이다. $\operatorname{tr}$와 $\det$는 [[trace|대각합]]과 [[determinant|행렬식]]이고, 안장형과 "선형화가 중심형"은 [[planar-equilibrium-types|평면의 평형점의 종류]]의 것이다. 아래에서 $p \in U$이다. 다음이 성립한다.

1. (제일적분과 평형점) $H$는 $U$에서 $x' = f(x)$의 제일적분이다. $p$가 평형점인 것은 정확히 $\operatorname{grad} H(p) = 0$일 때이다.
2. (엄격한 극점) $H$가 $p$에서 엄격한 극소이거나 엄격한 극대이면 $p$는 안정인 평형점이다.
3. (점근 안정이 없다) $x' = f(x)$에는 점근 안정인 평형점이 없다.
4. (헤세 행렬로 하는 판정) $p$가 평형점이면 $\operatorname{tr}\,[Df(p)] = 0$이고
   $$
   \det\,[Df(p)] = \det \operatorname{Hess} H(p)
   $$
   이다. 따라서 다음이 성립한다.
   - (i) $\det \operatorname{Hess} H(p) < 0$이면 $p$는 안장형 평형점이고 불안정이다.
   - (ii) $0 < \det \operatorname{Hess} H(p)$이면 $p$는 안정이고, $p$에서의 선형화는 중심형이다.
5. (선형 방정식) $A$가 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분이 차례로 $a$, $b$, $c$, $d$인 $2 \times 2$ 실행렬이라 하자. $\mathbb{R}^2$ 위의 방정식 $x' = Ax$가 어떤 두 번 연속미분가능한 함수 $H : \mathbb{R}^2 \to \mathbb{R}$의 해밀턴계인 것은 정확히 $\operatorname{tr} A = 0$일 때이다. 이때 $x$에서의 값이
   $$
   \tfrac{1}{2}bx_2^2 + ax_1x_2 - \tfrac{1}{2}cx_1^2
   $$
   인 함수가 그런 $H$이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$ and let $H : U \to \mathbb{R}$ be twice continuously differentiable in the sense of the entry on second-order partial derivatives. For $x \in U$ put
$$
f(x) = \bigl(\partial_2 H(x),\ -\partial_1 H(x)\bigr).
$$
The equation $x' = f(x)$ is called the **Hamiltonian system** of $H$, and $H$ is called its **Hamiltonian**. $f$ is continuously differentiable and satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below). Equilibrium points, stability, asymptotic stability and instability are those of that entry, first integrals are those of the entry on derivatives along solutions and first integrals, the gradient $\operatorname{grad} H$ is that of the entry on vector fields and forms, strict relative minima and maxima are those of the entry on the second derivative test in several variables, and the Hessian matrix $\operatorname{Hess} H(p)$ is that of its entry. $\operatorname{tr}$ and $\det$ are the trace and the determinant, and saddles and "the linearization is a center" are those of the entry on types of planar equilibrium points. Below, $p \in U$. Then the following hold.

1. (First integral and equilibrium points) $H$ is a first integral of $x' = f(x)$ on $U$. The point $p$ is an equilibrium point exactly when $\operatorname{grad} H(p) = 0$.
2. (Strict extrema) If $H$ has a strict relative minimum or a strict relative maximum at $p$, then $p$ is a stable equilibrium point.
3. (No asymptotic stability) $x' = f(x)$ has no asymptotically stable equilibrium point.
4. (Test by the Hessian matrix) If $p$ is an equilibrium point, then $\operatorname{tr}\,[Df(p)] = 0$ and
   $$
   \det\,[Df(p)] = \det \operatorname{Hess} H(p).
   $$
   Hence the following hold.
   - (i) If $\det \operatorname{Hess} H(p) < 0$, then $p$ is a saddle and is unstable.
   - (ii) If $0 < \det \operatorname{Hess} H(p)$, then $p$ is stable, and the linearization at $p$ is a center.
5. (Linear equations) Let $A$ be the $2 \times 2$ real matrix whose $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ entries are $a$, $b$, $c$, $d$ in this order. The equation $x' = Ax$ on $\mathbb{R}^2$ is the Hamiltonian system of some twice continuously differentiable function $H : \mathbb{R}^2 \to \mathbb{R}$ exactly when $\operatorname{tr} A = 0$. In that case the function whose value at $x$ is
   $$
   \tfrac{1}{2}bx_2^2 + ax_1x_2 - \tfrac{1}{2}cx_1^2
   $$
   is such an $H$.
:::

## 직관

$\operatorname{grad} H(x)$는 $H$가 가장 가파르게 커지는 방향입니다. $f(x)$는 그것을 시계 방향으로 직각만큼 돌린 것이라서 $H$가 커지지도 작아지지도 않는 방향을 가리킵니다. $H$를 땅의 높이로 생각하면 해는 언제나 등고선을 따라 걷습니다. [[gradient-system|그래디언트계]]의 해가 가장 가파른 길로 내려가는 것과 직각으로 다른 모습입니다.

봉우리나 골짜기의 바닥 둘레에서는 등고선이 그 점을 에워싸므로 가까이에서 출발한 해가 멀리 벗어나지 못합니다. 고갯마루에서는 등고선이 바깥으로 뻗어 나가므로 가까이에서 출발해도 멀어지는 해가 있습니다. 어느 경우이든 높이가 다른 점에서 출발한 해는 $p$의 높이로 올 수 없으므로 가까운 해가 모두 $p$로 모여들 수는 없습니다.

## 증명

:::idea
$f$와 $\operatorname{grad} H$가 직교한다는 것에서 $H$가 제일적분이다. 안정은 $H - H(p)$나 그 $-1$배를 랴푸노프 함수로 써서, 점근 안정이 없다는 것은 제일적분이 근방에서 상수가 되어야 한다는 것에서 얻는다.
:::

:::hint
(3)에서 $H$가 $p$ 둘레의 작은 공에서 상수이면 그 공의 다른 점에서 출발한 해는 어떤 해인가?
:::

:::hint
(4)에서 $f$의 야코비 행렬의 네 성분을 $H$의 이계 편도함수로 쓰고, 섞인 이계 편도함수가 같다는 것을 써라.
:::

:::proof
**(공통)** [[hessian-matrix|헤세 행렬]]의 (1)에 의해 $H$와 $\partial_1 H$, $\partial_2 H$는 연속미분가능하므로 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

**(1)** $x \in U$에서
$$
\begin{aligned}
H_f(x) &= \partial_1 H(x)\,\partial_2 H(x) \\
&\quad + \partial_2 H(x)\bigl(-\partial_1 H(x)\bigr) = 0
\end{aligned}
$$
이다. $f(p) = 0$인 것은 두 편도함수가 $p$에서 모두 $0$일 때이다.

**(2)** $H$가 $p$에서 엄격한 극소이면 $\varepsilon = 1$, 엄격한 극대이면 $\varepsilon = -1$이라 하자. 어느 경우이든 $H$는 $p$에서 극값을 가지므로 다변수 이계 판정법의 (1)과 (3)에 의해 $\operatorname{grad} H(p) = 0$이고 $p$는 평형점이다. 양수 $\delta$를 $B(p, \delta) \subseteq U$이고 $0 < \lVert x - p \rVert < \delta$이면 $0 < \varepsilon(H(x) - H(p))$이도록 잡고, $O = B(p, \delta)$에서 $W(x) = \varepsilon(H(x) - H(p))$라 하자. $W(p) = 0$이고 $x \ne p$이면 $0 < W(x)$이며, (1)에 의해 $W_f = \varepsilon H_f = 0$이다. 따라서 $W$는 $O$에서 $p$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이고, 그 항목의 (1)에 의해 $p$는 안정이다.

**(3)** $p$가 점근 안정인 평형점이라 하자. 해를 따른 도함수와 제일적분의 (5)에 의해 $B(p, \delta) \subseteq U$이고 $H$가 $B(p, \delta)$에서 상수인 양수 $\delta$가 있다. 그러면 $B(p, \delta)$의 모든 점에서 $\operatorname{grad} H = 0$이므로 (1)에 의해 그 점이 모두 평형점이다. $x \in B(p, \delta)$, $x \ne p$이면 $x$에서 출발한 해는 값이 $x$인 상수해이고 $p$로 수렴하지 않는다. $p$에 얼마든지 가까운 이런 $x$가 있으므로 $p$가 점근 안정이라는 것과 어긋난다.

**(4)** $p$에서의 값으로 $r = \partial_1\partial_1 H(p)$, $s = \partial_2\partial_1 H(p)$, $w = \partial_2\partial_2 H(p)$라 하자. 헤세 행렬의 (2)에 의해 $\partial_1\partial_2 H(p) = s$이다. 따라서
$$
[Df(p)] = \begin{pmatrix} s & w \\ -r & -s \end{pmatrix}
$$
이고, 대각합은 $0$, 행렬식은 $rw - s^2 = \det \operatorname{Hess} H(p)$이다. 이 값이 음수이면 $p$는 안장형이고 평면의 평형점의 종류의 (2)의 (iii)에 의해 불안정이다. 양수이면 대각합이 $0$이므로 선형화는 중심형이다. 이때 $rw > s^2 \ge 0$이므로 $r \ne 0$이고, 다변수 이계 판정법의 (5)의 (i), (ii)에 의해 $H$는 $p$에서 $r > 0$이면 엄격한 극소, $r < 0$이면 엄격한 극대이다. (2)에 의해 $p$는 안정이다.

**(5)** $x' = Ax$의 오른쪽 변은 $(ax_1 + bx_2,\ cx_1 + dx_2)$이다. 이것이 $H$의 해밀턴계이면 $0$은 평형점이고 그 야코비 행렬은 $A$이므로 (4)에 의해 $\operatorname{tr} A = 0$이다. 거꾸로 $d = -a$라 하고 주어진 식의 함수를 $H$라 하면
$$
\begin{aligned}
\partial_2 H(x) &= bx_2 + ax_1, \\
-\partial_1 H(x) &= -ax_2 + cx_1 \\
&= cx_1 + dx_2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[고갯마루 $H(x) = x_1x_2$]
$H(x) = x_1x_2$의 해밀턴계는 $x_1' = x_1$, $x_2' = -x_2$이고 $x$에서 출발한 해는 $(x_1\exp(t),\ x_2\exp(-t))$입니다. $\det \operatorname{Hess} H(0) = -1$이므로 (4)의 (i)에 의해 $0$은 안장형이고 불안정입니다. $x_1 = 0$인 점에서 출발한 해는 $0$으로 수렴합니다. (3)은 모든 가까운 해가 함께 수렴하는 일이 없다는 말이지, 평형점으로 수렴하는 해가 하나도 없다는 말이 아닙니다.
:::

:::example[헤세 행렬의 행렬식이 $0$인 두 평형점]
$H(x) = x_1^4 + x_2^4$는 $0$에서 엄격한 극소이므로 (2)에 의해 $0$은 안정입니다. 이계 편도함수는 $0$에서 모두 $0$입니다. 한편 $H(x) = x_2^2/2 + x_1^3/3$의 해밀턴계는 $x_1' = x_2$, $x_2' = -x_1^2$이고, 역시 $\det \operatorname{Hess} H(0) = 0$입니다. $s$가 양수이고 $(-s, 0)$에서 출발한 해를 $(u, v)$라 하면 $0 < t$에서 $v' = -u^2 \le 0$, $v \le 0$이므로 $u \le -s$이고, 따라서 $v' \le -s^2$, $v \le -s^2t$입니다. 해가 $0$ 가까이에 머물지 못하므로 $0$은 불안정입니다. 행렬식이 $0$이면 (4)로는 어느 쪽인지 알 수 없습니다.
:::

:::counterexample[엄격하지 않은 극소]
$H(x) = x_1^2$은 $0$에서 최솟값을 갖지만 $x_1 = 0$인 모든 점에서 값이 $0$이므로 엄격한 극소가 아닙니다. 해밀턴계는 $x_1' = 0$, $x_2' = -2x_1$이고 $(s, 0)$에서 출발한 해는 $(s, -2st)$입니다. $s \ne 0$이면 해가 끝없이 멀어지므로 $0$은 불안정입니다. (2)에서 "엄격한"을 뺄 수 없습니다.
:::

## 확인 질문

:::check[감쇠 진동자 $x_1' = x_2$, $x_2' = -x_1 - kx_2$($k$는 양수)는 어떤 $H$의 해밀턴계인가?]
어떤 $H$의 해밀턴계도 아닙니다. 행렬의 대각합이 $-k \ne 0$이므로 (5)에 의해 그런 $H$가 없습니다. (3)으로도 알 수 있습니다. [[lyapunov-function-examples|랴푸노프 함수의 예]]의 (1)에 의해 $0$이 점근 안정인데, 해밀턴계에는 점근 안정인 평형점이 없습니다.
:::

:::check[평형점 $p$에서 $0 < \det \operatorname{Hess} H(p)$이면 $p$에 가까운 점에서 출발한 해가 $t$가 $\infty$로 갈 때 $p$로 수렴할 수 있는가?]
$p$ 자신에서 출발한 상수해가 아니면 수렴할 수 없습니다. (4)의 증명에서 $H$는 $p$에서 엄격한 극소이거나 엄격한 극대이므로, $p$에 충분히 가까운 다른 점 $x$에서 $H(x) \ne H(p)$입니다. 해가 $p$로 수렴하면 $H$가 연속이므로 해를 따라 변하지 않는 값 $H(x)$가 $H(p)$와 같아야 하는데, 그렇지 않습니다.
:::

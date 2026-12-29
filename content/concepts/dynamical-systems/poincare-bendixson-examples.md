---
title: 푸앵카레–벤딕손 정리의 예
title_en: Examples for the Poincaré–Bendixson Theorem
aliases: [하나뿐인 주기해의 궤도의 예, 경쟁하는 두 종의 방정식, 경쟁 방정식, 두 평형점과 두 궤도로 된 ω-극한집합, 반원판의 테두리로 다가가는 해, competing species, unique periodic orbit, heteroclinic cycle as a limit set]
kind: theorem
field: dynamical-systems
msc: ["34C25", "37E35", "34C05"]
level: undergrad
proof: full
summary: "푸앵카레–벤딕손 정리와 벤딕손–뒬락 판정법을 쓰는 세 방정식. 첫째 방정식에는 주기해의 궤도가 정확히 하나 있고 평형점이 아닌 모든 해가 그리로 다가간다. 둘째는 경쟁하는 두 종의 방정식이고 제1사분면에 주기해가 없다. 셋째 방정식에서는 반원판 안의 해의 ω-극한집합이 평형점 둘과 그 둘을 잇는 두 궤도로 된 테두리 전체이다."
requires: [set, subset, set-operations, function, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, infimum-exists, continuous-function, intermediate-value-theorem, derivative, derivative-and-monotonicity, exponential-function, square-root-exists, fundamental-theorem-of-calculus-second-form, limit-at-infinity, limits-of-monotone-functions, real-function-space, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, connected-space, extreme-value-theorem-for-compact-spaces, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, partial-derivative, local-extremum-and-partial-derivatives, vector-fields-and-forms, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, zero-derivative-on-a-region, simply-connected-space, plane-and-complex-plane, jordan-curve-theorem, equilibrium-and-stability, planar-equilibrium-types, derivative-along-solutions, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, lotka-volterra-system, transversal-segment, monotone-crossings, poincare-bendixson-theorem, generalized-poincare-bendixson-theorem, trapping-region, bendixson-dulac-criterion]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Theorem 7.16 뒤의 예와 Figure 7.9 (pp.224–225), ṙ = rf(r), θ̇ = 1 의 예 (p.226); 7.1절 Examples from ecology, 식 (7.3) (p.209), Theorem 7.1 (p.210), 식 (7.13)–(7.15) 와 Theorem 7.4 (pp.213–214), Problem 7.3 (p.214)"
    checked: original
    note: "출처는 일반형의 셋째 경우의 예로, 불변인 두 곡선으로 둘러싸인 영역에서 함수 H 의 값이 해를 따라 줄지 않는 벡터장을 들고, 평형점이 아닌 모든 궤도가 테두리로 다가간다는 것이 'straightforward to show' 라고 적는다. 그 테두리는 평형점 셋과 그것을 잇는 궤도로 되어 있다. (3)은 이것과 같은 종류의 결론을 다른 방정식에서 증명한 것이고, 테두리의 평형점은 둘이다. 출처 p.226 의 예는 극좌표로 풀리는 방정식 ẋ = −y + f(r)x, ẏ = x + f(r)y 이고, f 의 양수인 근마다 주기 궤도가 있다. (1)의 방정식은 f(r) 자리의 함수가 r 만의 함수가 아니다. 출처 7.1절은 경쟁하는 두 종을 ẋ = α(x, y)x, ẏ = β(x, y)y 에서 ∂α/∂y ≤ 0, ∂β/∂x ≤ 0 인 것으로 정한다. (2)에서 여섯 수가 양수인 경우가 여기에 든다. 출처 Theorem 7.4 는 ∂f/∂y < 0, ∂g/∂x < 0 인 방정식 ẋ = f(x, y), ẏ = g(x, y) 의 모든 궤도가 평형점이나 정의역의 경계점(∞ 를 넣어)으로 다가간다는 것이고, 여섯 수가 양수이면 (2)의 결론이 이것에서도 나온다. 출처의 증명은 속도 벡터의 부호가 많아야 한 번 바뀐다는 것이다. 반례 '스스로를 억제하는 항이 없는 두 종'의 방정식은 출처의 식 (7.3)이고, 모든 궤도가 닫혀 있다는 것은 Theorem 7.1 이다. 출처 Problem 7.3 은 포식자와 먹이의 방정식 (7.7)을 x = exp(q), y = exp(p) 로 옮기고 벤딕손 판정법을 써서 주기 궤도가 없음을 보이라고 한다. (2)의 증명은 옮기지 않고 1/(x₁x₂) 를 곱한다."
  - ref: afp-poincare-bendixson
    loc: "cx, cy, trapC, c_has_periodic_orbit, c_has_limit_cycle, Examples.thy:14–15, 52, 140–141, 165–166"
    checked: original
    note: "이 원본의 첫 예는 x′ = −y + x(1 − x² − y²), y′ = x + y(1 − x² − y²) 이고, 반지름 1/2, 2 인 두 원 사이의 고리에 주기 궤도와 극한 순환이 있음을 보인다. (1)의 방정식은 이것의 식에서 도는 방향과 y² 의 계수를 바꾼 꼴이고, 고리를 쓰는 방법이 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$가 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$가 [[continuously-differentiable-map|연속미분가능]]하면 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)). 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$와 평형점, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 평형점과 점근 안정의 것이고, 궤도, 주기해, 가장 작은 주기는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]], "주기해의 궤도"는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 것이다. 그 안쪽 $\operatorname{ins}$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)의 것이고, 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. $e_1 = (1, 0)$이다. 다음이 성립한다.

1. (하나뿐인 주기해의 궤도) $x \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   f_1(x) &= x_2 + (1 - x_1^2 - 2x_2^2)x_1, \\
   f_2(x) &= -x_1 + (1 - x_1^2 - 2x_2^2)x_2
   \end{aligned}
   $$
   라 하자.
   - (i) 평형점은 $0$뿐이고, $x' = f(x)$의 주기해의 궤도는 정확히 하나이다. 그것을 $O$라 하면 $0 \in \operatorname{ins}(O)$이고, 모든 $z \in O$에서 $\tfrac{1}{\sqrt{2}} \le \lVert z \rVert \le 1$이다.
   - (ii) $x \ne 0$인 모든 $x \in \mathbb{R}^2$에서 $\omega_f(x)$가 정의되고 $\omega_f(x) = O$이다.
   - (iii) $y \in O$이면 $\varphi_y$의 가장 작은 주기는 $2\pi$이다.
2. (경쟁하는 두 종) $a$, $b$, $c$, $d$, $e$, $h$가 실수이고 $0 \le b$, $0 \le h$이며 $b$와 $h$ 가운데 적어도 하나는 $0$이 아니라 하자. 제1사분면 $\{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$에서
   $$
   \begin{aligned}
   f_1(x) &= (a - bx_1 - cx_2)x_1, \\
   f_2(x) &= (d - ex_1 - hx_2)x_2
   \end{aligned}
   $$
   라 하면, 제1사분면에서 $x' = f(x)$의 주기해는 없다. 여섯 수가 모두 양수일 때 이 방정식은 서로 경쟁하는 두 종의 수를 나타내는 방정식으로 쓰인다.
3. (두 평형점과 두 궤도로 된 ω-극한집합) $x \in \mathbb{R}^2$에서 $w(x) = x_2(1 - \lVert x \rVert^2)$이라 하고
   $$
   \begin{aligned}
   f(x) &= J\operatorname{grad} w(x) \\
   &\quad - w(x)\operatorname{grad} w(x)
   \end{aligned}
   $$
   라 하자. $\operatorname{grad} w$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. 또
   $$
   \begin{aligned}
   K &= \{x : 0 \le x_2,\ \lVert x \rVert \le 1\}, \\
   D &= \{x : 0 < x_2,\ \lVert x \rVert < 1\}, \\
   \Lambda_0 &= \{x : x_2 = 0,\ \lVert x \rVert < 1\}, \\
   \Lambda_1 &= \{x : 0 < x_2,\ \lVert x \rVert = 1\}
   \end{aligned}
   $$
   이라 하고 $L = K - D$라 하자. $q = (0, \tfrac{1}{\sqrt{3}})$으로 둔다.
   - (i) $K$는 콤팩트이고 $K$, $D$, $L$은 불변이다. $L$은 $\{e_1\}$, $\{-e_1\}$, $\Lambda_0$, $\Lambda_1$의 합집합이고 이 넷은 둘씩 서로소이다. $K$에 드는 평형점은 $e_1$, $-e_1$, $q$의 셋이고 $q \in D$이다.
   - (ii) $\Lambda_0$과 $\Lambda_1$은 각각 궤도이다. $t$가 $\infty$로 갈 때, $y \in \Lambda_0$이면 $\varphi_y(t)$는 $-e_1$로, $\varphi_y(-t)$는 $e_1$로 수렴하고, $y \in \Lambda_1$이면 $\varphi_y(t)$는 $e_1$로, $\varphi_y(-t)$는 $-e_1$로 수렴한다.
   - (iii) $x \in D$이고 $x \ne q$이면 $\omega_f(x) = L$이다. 따라서 $\omega_f(x)$는 [[generalized-poincare-bendixson-theorem|푸앵카레–벤딕손 정리의 일반형]]의 (2)의 (다)의 경우이고, $K$의 점에서 출발한 해 가운데 주기해는 없다.
:::

:::english
If $U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ is continuously differentiable, then $f$ satisfies the assumption of the entry on equilibrium points and asymptotic stability (part (4) of the entry on local Lipschitz continuity of continuously differentiable maps). The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of the entry on equilibrium points and asymptotic stability; orbits, periodic solutions and minimal periods are those of the entry on orbits, invariance is that of the entry on invariant sets, $\omega_f(x)$ is that of the entry on the ω-limit set, and "the orbit of a periodic solution" is that of the Poincaré–Bendixson theorem. Its inside $\operatorname{ins}$ is that of part (7) of the Jordan curve theorem, and the rotation by a right angle $J$ is that of the entry on $\mathbb{R}^2$ and $\mathbb{C}$. We put $e_1 = (1, 0)$. The following hold.

1. (A unique orbit of a periodic solution) For $x \in \mathbb{R}^2$ let
   $$
   \begin{aligned}
   f_1(x) &= x_2 + (1 - x_1^2 - 2x_2^2)x_1, \\
   f_2(x) &= -x_1 + (1 - x_1^2 - 2x_2^2)x_2.
   \end{aligned}
   $$
   - (i) The only equilibrium point is $0$, and $x' = f(x)$ has exactly one orbit of a periodic solution. If $O$ is that orbit, then $0 \in \operatorname{ins}(O)$, and $\tfrac{1}{\sqrt{2}} \le \lVert z \rVert \le 1$ for all $z \in O$.
   - (ii) For every $x \in \mathbb{R}^2$ with $x \ne 0$, $\omega_f(x)$ is defined and $\omega_f(x) = O$.
   - (iii) If $y \in O$, then the minimal period of $\varphi_y$ is $2\pi$.
2. (Two competing species) Let $a$, $b$, $c$, $d$, $e$, $h$ be real numbers with $0 \le b$ and $0 \le h$, at least one of $b$ and $h$ being nonzero. If
   $$
   \begin{aligned}
   f_1(x) &= (a - bx_1 - cx_2)x_1, \\
   f_2(x) &= (d - ex_1 - hx_2)x_2
   \end{aligned}
   $$
   on the first quadrant $\{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$, then $x' = f(x)$ has no periodic solution in the first quadrant. When all six numbers are positive, this equation is used as an equation for the numbers of two species competing with each other.
3. (An ω-limit set made of two equilibrium points and two orbits) For $x \in \mathbb{R}^2$ let $w(x) = x_2(1 - \lVert x \rVert^2)$ and let
   $$
   \begin{aligned}
   f(x) &= J\operatorname{grad} w(x) \\
   &\quad - w(x)\operatorname{grad} w(x).
   \end{aligned}
   $$
   Here $\operatorname{grad} w$ is that of the entry on vector fields and forms. Let also
   $$
   \begin{aligned}
   K &= \{x : 0 \le x_2,\ \lVert x \rVert \le 1\}, \\
   D &= \{x : 0 < x_2,\ \lVert x \rVert < 1\}, \\
   \Lambda_0 &= \{x : x_2 = 0,\ \lVert x \rVert < 1\}, \\
   \Lambda_1 &= \{x : 0 < x_2,\ \lVert x \rVert = 1\}
   \end{aligned}
   $$
   and $L = K - D$. Put $q = (0, \tfrac{1}{\sqrt{3}})$.
   - (i) $K$ is compact, and $K$, $D$, $L$ are invariant. $L$ is the union of $\{e_1\}$, $\{-e_1\}$, $\Lambda_0$ and $\Lambda_1$, and these four are pairwise disjoint. The equilibrium points in $K$ are the three points $e_1$, $-e_1$, $q$, and $q \in D$.
   - (ii) Each of $\Lambda_0$ and $\Lambda_1$ is an orbit. As $t$ tends to $\infty$, if $y \in \Lambda_0$ then $\varphi_y(t)$ converges to $-e_1$ and $\varphi_y(-t)$ to $e_1$, and if $y \in \Lambda_1$ then $\varphi_y(t)$ converges to $e_1$ and $\varphi_y(-t)$ to $-e_1$.
   - (iii) If $x \in D$ and $x \ne q$, then $\omega_f(x) = L$. Hence $\omega_f(x)$ is in case (c) of part (2) of the general form, and no solution starting at a point of $K$ is a periodic solution.
:::

## 직관

푸앵카레–벤딕손 정리는 해의 식을 몰라도 해가 결국 어디로 가는지 말해 줍니다. 세 방정식에서 그 모습을 하나씩 봅니다.

(1)의 방정식에서 해는 원점 둘레를 시계 방향으로 돕니다. 원점에 가까우면 $1 - x_1^2 - 2x_2^2$이 양수이므로 해가 밖으로 밀려나고, 멀면 음수이므로 안으로 당겨집니다. 그래서 고리에 갇히고, 고리 안에 주기해의 궤도가 있습니다. 하지만 그런 궤도가 여럿일 수도 있지 않을까요? 여기에서 벤딕손–뒬락 판정법이 나섭니다. 원점을 뺀 평면에는 구멍이 점 하나뿐이므로 궤도는 많아야 하나입니다. 있다는 것과 많아야 하나라는 것을 서로 다른 정리가 맡습니다. 궤도의 모양은 식으로 알지 못하지만, 도는 빠르기가 어디서나 같으므로 한 바퀴에 걸리는 시간은 $2\pi$입니다.

(2)는 뒬락 함수를 찾는 문제입니다. $1/(x_1x_2)$를 곱하면 제1사분면에서 발산이 음수가 됩니다. 두 종의 수가 언제까지나 주기적으로 오르내리는 일은 이 방정식에서는 일어나지 않습니다.

(3)은 ω-극한집합이 점 하나도 아니고 주기해의 궤도도 아닌 경우입니다. 벡터장 $J\operatorname{grad} w$만 있으면 해는 $w$의 값이 일정한 곳을 돕니다. 여기에 $w$를 조금씩 줄이는 항을 보태면 해는 돌면서 $w = 0$인 반원판의 테두리로 밀려납니다. 테두리의 두 모서리 $e_1$과 $-e_1$은 평형점이라서 테두리 위의 해는 한 바퀴를 돌지 못하고 모서리로 다가가기만 합니다. 그러나 안쪽의 해는 모서리에 닿지 않고 그 곁을 지나 끝없이 돌기 때문에 테두리의 모든 점에 되풀이해 다가갑니다.

## 증명

:::idea
(1)은 [[trapping-region|해를 가두는 영역과 주기해]]의 고리와 [[bendixson-dulac-criterion|벤딕손–뒬락 판정법]]의 (4)를 함께 쓴다. 주기는 해를 회전과 양수배로 나누어 얻는다. (3)에서는 $w$가 해를 따라 줄어들므로 ω-극한집합이 테두리에 들고, 두 모서리 가까이에서 해가 테두리에서 멀어지므로 모서리 하나로 수렴할 수 없다. 테두리의 한 궤도가 들면, 해가 선분 $x_1 = 0$을 양쪽 방향으로 번갈아 지나야 하므로 다른 궤도도 든다.
:::

:::hint
(1)에서 $f(x) = g(x)x - Jx$로 쓰면 $\langle f(x), x \rangle$와 $\langle f(x), Jx \rangle$는 얼마인가?
:::

:::hint
(3)에서 $w$의 해를 따른 도함수는 $-w(x)\lVert \operatorname{grad} w(x) \rVert^2$이다. $f_2(x)$는 $x_2$로 나누어떨어진다.
:::

:::hint
(3)의 (iii)에서 $0 \in \omega_f(x)$라 하자. $0$ 가까이에서 해는 왼쪽으로 지나간다. 다시 왼쪽으로 지나가려면 그 사이에 오른쪽으로 지나가야 한다. $x_1 = 0$인 어느 곳에서 해가 오른쪽으로 지나가는가?
:::

:::proof
세 $f$의 성분은 좌표 함수의 다항식이므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]에 의해 연속미분가능하다.

**(1)의 (i)과 (ii)** $g(x) = 1 - x_1^2 - 2x_2^2$이라 하면 $f(x) = g(x)x - Jx$이고, $\langle Jx, x \rangle = 0$이므로
$$
\begin{aligned}
\langle f(x), x \rangle &= g(x)\lVert x \rVert^2, \\
\langle f(x), Jx \rangle &= -\lVert x \rVert^2
\end{aligned}
$$
이다. 둘째 식에 의해 $x \ne 0$이면 $f(x) \ne 0$이고, $f(0) = 0$이므로 평형점은 $0$뿐이다. 또
$$
1 - 2\lVert x \rVert^2 \le g(x) \le 1 - \lVert x \rVert^2
$$
이다. 따라서 $0 < r_1 < \tfrac{1}{\sqrt{2}}$, $1 < r_2$이면 $\lVert x \rVert = r_1$에서 $0 < \langle f(x), x \rangle$이고 $\lVert x \rVert = r_2$에서 $\langle f(x), x \rangle < 0$이다. 고리 $r_1 \le \lVert x \rVert \le r_2$에는 평형점이 없으므로 해를 가두는 영역과 주기해의 (3)에 의해, 이 고리의 모든 점 $x$에서 $\omega_f(x)$는 고리에 포함되는 주기해의 궤도이다. $x \ne 0$이면 이런 $r_1$, $r_2$를 $r_1 \le \lVert x \rVert \le r_2$가 되도록 잡을 수 있다. 따라서 $\omega_f(x)$는 정의되고 주기해의 궤도이다.

주기해의 궤도가 많아야 하나임을 보인다. $U' = \mathbb{R}^2 - \{0\}$이라 하자. $x' = f(x)$의 주기해는 평형점 $0$에 닿지 않으므로 그 궤도는 $U'$에 포함되고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (ii)에 의해 $f$를 $U'$으로 제한한 방정식의 주기해의 궤도이기도 하다. $x \in U'$에서 $B(x) = \lVert x \rVert^{-2}$이라 하자. $k = 1, 2$에서 $\partial_k B(x) = -2x_k\lVert x \rVert^{-4}$이므로
$$
\begin{aligned}
&\partial_1(Bf_1)(x) + \partial_2(Bf_2)(x) \\
&\; = -2\lVert x \rVert^{-4}\langle x, f(x) \rangle \\
&\quad + \lVert x \rVert^{-2}\bigl(\partial_1 f_1(x) + \partial_2 f_2(x)\bigr)
\end{aligned}
$$
이다. 첫 항은 $-2\lVert x \rVert^{-2}g(x)$이고, $\partial_1 f_1(x) + \partial_2 f_2(x) = 2g(x) - 2x_1^2 - 4x_2^2$이다. 더하면
$$
-\frac{2x_1^2 + 4x_2^2}{\lVert x \rVert^2} < 0
$$
이다. $\varpi(\mathbb{R}^2) = \mathbb{C}$는 단일연결 영역이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii), [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) 벤딕손–뒬락 판정법의 (4)를 $V = \mathbb{R}^2$, $a = 0$으로 쓸 수 있다. 주기해의 궤도는 많아야 하나이고, 그것을 $O$라 하면 $0 \in \operatorname{ins}(O)$이다. 앞 단락에 의해 주기해의 궤도가 있으므로 정확히 하나이고, $x \ne 0$이면 $\omega_f(x) = O$이다.

$0 < r_1 < \tfrac{1}{\sqrt{2}}$, $1 < r_2$인 모든 $r_1$, $r_2$에서 고리 $r_1 \le \lVert x \rVert \le r_2$는 주기해의 궤도를 품고, 그것은 $O$이다. 따라서 $z \in O$이면 $\tfrac{1}{\sqrt{2}} \le \lVert z \rVert \le 1$이다.

**(1)의 (iii)** $y \in O$라 하고, 실수 $t$에 대하여
$$
\begin{aligned}
G(t) &= \int_0^t g(\varphi_y(s))\,ds, \\
\chi(t) &= \exp(-G(t))\,\varphi_y(t)
\end{aligned}
$$
라 하자. $G'(t) = g(\varphi_y(t))$이므로([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)) $\varphi_y'(t) = g(\varphi_y(t))\varphi_y(t) - J\varphi_y(t)$에서 $\chi'(t) = -J\chi(t)$이고 $\chi(0) = y$이다. 자율 연립 방정식의 흐름의 (6)과 (8)의 (i)에 의해 $\chi(t)$는 $x' = Jx$의 $y$에서 출발한 해의 $-t$에서의 값이다. 그러므로 [[flow-examples|흐름의 예]]의 (5)에 의해 $\lVert \chi(t) \rVert = \lVert y \rVert$이고, $\chi(t) = y$인 것은 정확히 $t \in 2\pi\mathbb{Z}$일 때이다.

$\beta = \exp(G(2\pi)) > 0$이라 하면 $\varphi_y(2\pi) = \beta y$이다. $\beta = 1$임을 보인다. $u = \lVert y \rVert^{-1}y$, $\nu = -Ju$라 하면 $\nu$는 단위벡터이고 $J\nu = u$이다.
$$
\begin{aligned}
p &= \tfrac{1}{2}(1 + \beta)y, \\
r &= \tfrac{1}{2}\max\{1, \beta\}\lVert y \rVert
\end{aligned}
$$
라 하고 $\Sigma = \{p + sJ\nu : -r \le s \le r\}$라 하자. $r < \lVert p \rVert$이므로 $\Sigma$의 점은 모두 양수 $\lambda$에 대한 $\lambda u$ 꼴이고, 거기에서
$$
\begin{aligned}
&\langle f(\lambda u), \nu \rangle \\
&\quad = \langle g(\lambda u)\lambda u - \lambda Ju,\, -Ju \rangle \\
&\quad = \lambda > 0
\end{aligned}
$$
이다. 따라서 $\Sigma$는 [[transversal-segment|횡단 선분]]이다. $\lVert y - p \rVert = \lVert \beta y - p \rVert = \tfrac{1}{2}|1 - \beta|\lVert y \rVert < r$이므로 $y$와 $\beta y$는 모두 $\Sigma$의 점이고, 둘 다 $O$의 점이다. $\varphi_y$는 주기해이므로 [[monotone-crossings|횡단 선분을 지나는 차례]]의 (2)의 (ii)에 의해 $O$는 $\Sigma$와 많아야 한 점에서 만난다. 그러므로 $\beta y = y$이고 $\beta = 1$이다.

따라서 $2\pi$는 $\varphi_y$의 주기이다. $T$가 $\varphi_y$의 주기이면 $\chi(T) = \exp(-G(T))y$이고 $\lVert \chi(T) \rVert = \lVert y \rVert$이므로 $\exp(-G(T)) = 1$, $\chi(T) = y$이고 $T \in 2\pi\mathbb{Z}$이다. 그러므로 가장 작은 주기는 $2\pi$이다.

**(2)** 제1사분면은 볼록한 열린집합이다. 거기에서 $B(x) = 1/(x_1x_2)$이라 하면
$$
\begin{aligned}
B(x)f_1(x) &= \frac{a}{x_2} - \frac{bx_1}{x_2} - c, \\
B(x)f_2(x) &= \frac{d}{x_1} - e - \frac{hx_2}{x_1}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\partial_1(Bf_1)(x) + \partial_2(Bf_2)(x) \\
&\quad = -\frac{b}{x_2} - \frac{h}{x_1} < 0
\end{aligned}
$$
이다. 벤딕손–뒬락 판정법의 (3)에 의해 주기해가 없다.

**(3)의 준비** $\sigma(x) = 1 - \lVert x \rVert^2$이라 하면 $w(x) = x_2\sigma(x)$이고
$$
\begin{aligned}
\partial_1 w(x) &= -2x_1x_2, \\
\partial_2 w(x) &= 1 - x_1^2 - 3x_2^2, \\
f_1(x) &= -\partial_2 w(x) - w(x)\,\partial_1 w(x), \\
f_2(x) &= \partial_1 w(x) - w(x)\,\partial_2 w(x)
\end{aligned}
$$
이다. $\langle J\operatorname{grad} w(x), \operatorname{grad} w(x) \rangle = 0$이므로
$$
\begin{aligned}
w_f(x) &= -w(x)\lVert \operatorname{grad} w(x) \rVert^2, \\
\lVert f(x) \rVert^2 &= (1 + w(x)^2)\lVert \operatorname{grad} w(x) \rVert^2
\end{aligned}
$$
이다. $w_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. 또
$$
\begin{aligned}
m(x) &= -2x_1 - \sigma(x)\,\partial_2 w(x), \\
n(x) &= 2x_1 + 2x_2\langle x, \operatorname{grad} w(x) \rangle
\end{aligned}
$$
이라 하면 $f_2(x) = x_2m(x)$이다. $\langle x, J\operatorname{grad} w(x) \rangle = -x_1\partial_2 w(x) + x_2\partial_1 w(x) = -x_1\sigma(x)$이므로 해를 따른 $\sigma$의 도함수는
$$
\begin{aligned}
\sigma_f(x) &= -2\langle x, f(x) \rangle \\
&= 2x_1\sigma(x) \\
&\quad + 2w(x)\langle x, \operatorname{grad} w(x) \rangle \\
&= \sigma(x)n(x)
\end{aligned}
$$
이다. 따라서 $x \in \mathbb{R}^2$와 $t \in I_x$에서 $\varphi_x(t)$의 둘째 값은 $x_2\exp\bigl(\int_0^t m(\varphi_x(s))\,ds\bigr)$이고 $\sigma(\varphi_x(t)) = \sigma(x)\exp\bigl(\int_0^t n(\varphi_x(s))\,ds\bigr)$이다. 두 경우 모두 왼쪽에 지수 부분의 역수를 곱한 것의 도함수가 $0$이기 때문이다. 그러므로 해를 따라 $x_2$의 부호와 $\sigma(x)$의 부호는 바뀌지 않는다. (다음에서 "부호"는 양수, $0$, 음수의 셋이다.)

**(3)의 (i)** $K = \{x : 0 \le x_2,\ 0 \le \sigma(x)\}$는 닫혀 있고 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $D = \{x : 0 < x_2,\ 0 < \sigma(x)\}$이고, 부호가 바뀌지 않으므로 $K$와 $D$, 그리고 $L = K - D$는 불변이다. $L$은 $x_2 = 0$이고 $\lVert x \rVert \le 1$인 점과 $0 < x_2$이고 $\lVert x \rVert = 1$인 점 전체이다. 앞의 것은 $\{e_1\}$, $\{-e_1\}$, $\Lambda_0$으로 나뉘고 뒤의 것은 $\Lambda_1$이다. 준비의 $\lVert f(x) \rVert^2$의 식에 의해 $x$가 평형점인 것은 정확히 $\operatorname{grad} w(x) = 0$, 곧 $x_1x_2 = 0$이고 $x_1^2 + 3x_2^2 = 1$일 때이다. 이런 점은 $e_1$, $-e_1$, $q$, $-q$이고, $K$에 드는 것은 앞의 셋이다. $\lVert q \rVert < 1$이므로 $q \in D$이다.

**(3)의 (ii)** $K$는 콤팩트 불변집합이므로 $y \in K$이면 $I_y = \mathbb{R}$이다([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)). $x_2$와 $\sigma(x)$의 부호가 바뀌지 않고 해는 평형점에 닿지 않으므로 $\Lambda_0$과 $\Lambda_1$은 불변이다. $w$는 두 집합에서 $0$이므로 $f_1(x) = x_1^2 + 3x_2^2 - 1$이고, 이 값은
$$
\begin{aligned}
x \in \Lambda_0 &\text{이면 } x_1^2 - 1 < 0, \\
x \in \Lambda_1 &\text{이면 } 2x_2^2 > 0
\end{aligned}
$$
이다. 두 집합의 점은 첫째 값으로 정해지고(둘째 값은 각각 $0$과 $\sqrt{1 - x_1^2}$이다), 첫째 값은 $(-1, 1)$의 모든 수이다.

$y \in \Lambda_0$이라 하자. $\varphi_y(t)$의 첫째 값은 순감소이고 $-1$보다 크므로 $t$가 $\infty$로 갈 때 어떤 실수 $\ell$로 수렴하고([[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)), $-1 \le \ell < 1$이다. 따라서 $\varphi_y(t)$는 $(\ell, 0) \in K$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $(\ell, 0)$은 평형점이므로 $\ell = -1$이다. $x' = -f(x)$에 같은 논법을 쓰면, 첫째 값이 순증가이므로 $\varphi_y(-t)$는 $e_1$로 수렴한다. 첫째 값은 연속이고 $1$과 $-1$에 얼마든지 가까운 값을 가지므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $(-1, 1)$의 모든 값을 가진다. 그러므로 $y$의 궤도는 $\Lambda_0$이다. $y \in \Lambda_1$이면 첫째 값이 순증가이므로 극한이 $\ell$일 때 $-1 < \ell \le 1$이고 $\varphi_y(t)$는 $(\ell, \sqrt{1 - \ell^2}) \in L$로 수렴한다. 이것은 $L$의 평형점이므로 $e_1$이다. 나머지도 같다.

**(3)의 (iii): $\omega_f(x) \subseteq L$** $x \in D$이고 $x \ne q$라 하자. $\omega = \omega_f(x)$라 하면 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]에 의해 $\omega$는 $K$에 포함되는 공집합이 아닌 콤팩트 집합이다. $D$에서 $w$는 양수이므로 $w(\varphi_x(t))$는 단조감소이고 양수이다. 그러므로 $t$가 $\infty$로 갈 때 어떤 실수 $\ell \ge 0$으로 수렴하고, ω-극한집합의 (7)에 의해 $\omega$의 모든 점에서 $w$의 값은 $\ell$이다.

$0 < \ell$이라 하자. $y \in \omega$이면 $\omega$가 불변이므로 모든 $t$에서 $w(\varphi_y(t)) = \ell$이고, 미분하면 $0 = w_f(y) = -\ell\lVert \operatorname{grad} w(y) \rVert^2$이다. 그러면 $\operatorname{grad} w(y) = 0$이고 $w(y) \ne 0$이므로 $y = q$이다. 따라서 $w(q) = \ell \le w(x)$이다. 그런데 $w$는 콤팩트 집합 $K$에서 최댓값을 갖고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)), $w(q) > 0$이고 $L$에서 $w = 0$이므로 최댓값을 갖는 점은 열린집합 $D$에 든다. 거기에서 $\operatorname{grad} w = 0$이므로([[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)) 그 점은 $q$뿐이다. 그러므로 $x \ne q$에서 $w(x) < w(q)$이다. 모순이다. 따라서 $\ell = 0$이고, $\omega \subseteq \{z \in K : w(z) = 0\} = L$이다.

**(3)의 (iii): 평형점이 아닌 점이 있다** $\omega$의 점이 모두 평형점이라 하자. $\omega \subseteq \{e_1, -e_1\}$이므로 콤팩트 집합에 머무는 해의 ω-극한집합의 (6)에 의해 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $e_1$이나 $-e_1$로 수렴한다. $m(-e_1) = 2$, $n(e_1) = 2$이고 $m$, $n$은 연속이다.

- $-e_1$로 수렴한다고 하자. 어떤 시각부터 $m(\varphi_x(t)) > 0$이므로 $\varphi_x(t)$의 둘째 값은 양수이면서 그 시각부터 순증가이다. 이것은 둘째 값이 $0$으로 수렴한다는 것과 어긋난다.
- $e_1$로 수렴한다고 하자. 어떤 시각부터 $n(\varphi_x(t)) > 0$이므로 $\sigma(\varphi_x(t))$는 양수이면서 그 시각부터 순증가이다. 이것은 $\sigma(\varphi_x(t))$가 $\sigma(e_1) = 0$으로 수렴한다는 것과 어긋난다.

따라서 $\omega$는 $\Lambda_0$이나 $\Lambda_1$의 점을 품는다. $\omega$는 불변이므로 (ii)에 의해 그 집합 전체를 품고, 닫혀 있으므로 $e_1$과 $-e_1$도 품는다.

**(3)의 (iii): 두 궤도가 모두 든다** $h$가 실수이면 $f_1(0, h) = 3h^2 - 1$이다. $S_- = \{(0, h) : 0 \le h \le \tfrac{1}{\sqrt{3}}\}$, $S_+ = \{(0, h) : \tfrac{1}{\sqrt{3}} \le h \le 1\}$이라 하자. 둘은 콤팩트이고 $S_- \cap L = \{(0, 0)\}$, $S_+ \cap L = \{(0, 1)\}$이다. $\varphi_x(t)$의 첫째 값을 $\alpha(t)$라 하자. $\alpha(t) = 0$이면 $\varphi_x(t) \in S_- \cup S_+$이고, $\alpha'(t) > 0$이면 $\varphi_x(t) \in S_+$, $\alpha'(t) < 0$이면 $\varphi_x(t) \in S_-$이며, $\alpha'(t) = 0$이면 $\varphi_x(t) = q$인데 $x \ne q$이므로 이런 일은 없다.

$\Lambda_0 \subseteq \omega$라 하자. $(0, 0) \in \omega$이고 $\langle f(0, 0), -e_1 \rangle = 1 > 0$이므로 $(0, 0)$을 중심으로 하고 방향이 $-e_1$인 횡단 선분이 있다(횡단 선분의 (2)의 (i)). 이것은 직선 $x_1 = 0$에 포함된다. 같은 항목의 (5)에 의해, 아무 $T \ge 0$에 대해서도 $T < t$이고 $\alpha(t) = 0$이며 $\lVert \varphi_x(t) \rVert < \tfrac{1}{\sqrt{3}}$인 $t$가 있다. 그런 두 시각 $t_1 < t_2$를 $T < t_1$이도록 잡자. 두 시각에서 $\alpha' < 0$이므로 $t_1$보다 조금 큰 시각에서 $\alpha < 0$이고 $t_2$보다 조금 작은 시각에서 $\alpha > 0$이다. $t_1 < t < t_2$이고 $\alpha(t) \ge 0$인 $t$ 전체의 하한을 $t^*$라 하면 $t_1 < t^* < t_2$이고, $\alpha$가 연속이므로 $\alpha(t^*) = 0$이며 $t_1 < t < t^*$에서 $\alpha(t) < 0$이다. 따라서 $\alpha'(t^*) \ge 0$이고, $0$일 수 없으므로 양수이다. 그러므로 $\varphi_x(t^*) \in S_+$이다. 곧 $\varphi_x(t) \in S_+$인 $t$가 아무 $T$ 뒤에도 있다. $\omega \cap S_+ = \emptyset$이면 $\omega$는 열린집합 $\mathbb{R}^2 - S_+$에 포함되므로 콤팩트 집합에 머무는 해의 ω-극한집합의 (3)의 (i)에 의해 어떤 시각부터 $\varphi_x(t) \notin S_+$이다. 모순이다. 따라서 $\omega \cap S_+ \ne \emptyset$이고, $\omega \subseteq L$이므로 $(0, 1) \in \omega$이다. $(0, 1) \in \Lambda_1$이므로 $\Lambda_1 \subseteq \omega$이다.

$\Lambda_1 \subseteq \omega$라 하자. $(0, 1) \in \omega$이고 $\langle f(0, 1), e_1 \rangle = 2 > 0$이다. 방향이 $e_1$인 횡단 선분으로 같은 논법을 쓴다. 아무 $T$ 뒤에도 $\alpha(t) = 0$이고 $\varphi_x(t)$의 둘째 값이 $\tfrac{1}{\sqrt{3}}$보다 큰 시각이 있고, 그런 두 시각 사이에 $\alpha = 0$이고 $\alpha' < 0$인 시각이 있다. 그 시각에 $\varphi_x(t) \in S_-$이므로 $\omega \cap S_- \ne \emptyset$이고 $(0, 0) \in \omega$, $\Lambda_0 \subseteq \omega$이다.

어느 경우에나 $\omega$는 $\Lambda_0$, $\Lambda_1$, $e_1$, $-e_1$을 모두 품으므로 $\omega = L$이다.

$L$에는 평형점 $e_1$과 평형점이 아닌 점 $0$이 있으므로 푸앵카레–벤딕손 정리의 일반형의 (2)의 (다)의 경우이다. $K$의 점 $y$에서 출발한 해가 주기해라 하자. $y \in D$이면 $y \ne q$이고, ω-극한집합의 (6)에 의해 $\omega_f(y)$는 $y$의 궤도이므로 $D$에 포함된다. 이것은 $\omega_f(y) = L$과 어긋난다. $y \in L$이면 $y \in \Lambda_0 \cup \Lambda_1$이고 (ii)에 의해 $\varphi_y(t)$가 평형점으로 수렴하므로 $\omega_f(y)$는 그 평형점 하나이고 $y$의 궤도가 아니다. 이것도 어긋난다.
:::

## 예시와 반례

:::example[제1사분면의 평형점이 하나인 두 종]
(2)에서 $a = 3$, $b = 1$, $c = 2$, $d = 2$, $e = 1$, $h = 1$로 둡시다. 제1사분면의 평형점은 $3 - x_1 - 2x_2 = 0$과 $2 - x_1 - x_2 = 0$을 풀어 얻는 $(1, 1)$ 하나입니다. 거기에서 $f$의 야코비 행렬은
$$
\begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}
$$
이고 행렬식이 $-1$이므로 $(1, 1)$은 [[planar-equilibrium-types|안장형 평형점]]입니다. (2)에 의해 $(1, 1)$ 둘레를 도는 주기해는 없습니다.
:::

:::counterexample[스스로를 억제하는 항이 없는 두 종]
(2)에서 $b = h = 0$이면 결론이 깨질 수 있습니다. $\alpha$가 양수이고 $a = c = 1$, $d = e = -\alpha$이면 $f(x) = ((1 - x_2)x_1,\ \alpha(x_1 - 1)x_2)$이고, 이것은 [[lotka-volterra-system|로트카–볼테라 방정식]]입니다. 그 항목의 (5)에 의해 제1사분면에서 $(1, 1)$이 아닌 점에서 출발한 해는 모두 주기해입니다. 이때 $1/(x_1x_2)$를 곱한 벡터장의 발산은 $0$이어서, 이 함수로는 벤딕손–뒬락 판정법을 쓸 수 없습니다.
:::

:::counterexample[줄이는 항을 뺀 벡터장]
(3)에서 $f$ 대신 $J\operatorname{grad} w$를 씁시다. $\langle J\operatorname{grad} w, \operatorname{grad} w \rangle = 0$이므로 $w$는 제일적분입니다. 해를 따라 $x_2$의 도함수는 $-2x_1x_2$이고 $\sigma$의 도함수는 $2x_1\sigma$이므로 이때에도 $K$와 $D$는 불변입니다. $x \in D$이면 ω-극한집합의 모든 점에서 $w$의 값은 $w(x) > 0$입니다. $L$에서는 $w = 0$이므로 ω-극한집합은 $L$과 만나지 않습니다. 해가 테두리로 다가가는 것은 $-w\operatorname{grad} w$라는 항 때문입니다.
:::

## 확인 질문

:::check[(1)의 주기해의 궤도 $O$는 원점이 중심인 원인가?]
아닙니다. $O$가 원 $\lVert x \rVert = r$이라 합시다. $\varphi_y$를 따라 $\lVert \varphi_y(t) \rVert^2$이 상수이므로 그 도함수 $2\langle f(x), x \rangle = 2g(x)r^2$이 $O$의 모든 점에서 $0$이어야 합니다. 곧 원 위에서 $x_1^2 + 2x_2^2 = 1$이어야 합니다. 그런데 $(r, 0)$에서는 $r^2 = 1$이고 $(0, r)$에서는 $2r^2 = 1$이므로 둘이 함께 성립할 수 없습니다.
:::

:::check[(3)에서 $x \in D$이고 $x \ne q$일 때, 시각을 거꾸로 돌리면 해는 어디로 가는가?]
$q$로 수렴합니다. $x' = -f(x)$를 따라 $w$의 도함수는 $w\lVert \operatorname{grad} w \rVert^2 \ge 0$이므로 $w$의 값은 커지고, $K$에서 유계이므로 어떤 $\ell \ge w(x) > 0$으로 수렴합니다. (iii)의 첫 부분과 같은 논법으로, 이 방정식에 대한 $x$의 ω-극한집합의 점은 모두 $\operatorname{grad} w = 0$이고 $w = \ell > 0$인 점이므로 $q$뿐입니다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (5)에 의해 $\varphi_x(-t)$는 $q$로 수렴합니다.
:::

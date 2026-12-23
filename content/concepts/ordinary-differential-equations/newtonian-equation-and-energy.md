---
title: 한 변수 뉴턴 방정식과 에너지
title_en: Newton's Equation in One Variable and Energy
aliases: [보존 방정식, 에너지 보존, 퍼텐셜 우물, 마찰이 있는 뉴턴 방정식, conservative equation, conservation of energy, potential well]
kind: theorem
field: ordinary-differential-equations
msc: ["34C25", "34D20", "70H05"]
level: undergrad
proof: full
summary: "힘이 자리만의 함수인 2계 방정식에서 에너지가 제일적분임을 보이고, 에너지로 해의 모습을 읽는다. 퍼텐셜의 엄격한 극소는 안정인 평형점이고, 퍼텐셜 우물 안에서 낮은 에너지로 출발한 해는 주기해이며, 속도에 비례하는 마찰을 더하면 그 해들이 모두 우물 바닥으로 수렴한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, interval, continuous-function, derivative, higher-derivative, derivative-and-monotonicity, intermediate-value-theorem, interior-extremum, second-derivative-test, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, open-ball, continuous-map, compact-space, heine-borel-in-rn, curves-and-mean-value-inequality, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, jacobian-matrix, higher-order-equation-as-system, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, planar-equilibrium-types, periodic-solutions-around-a-minimum]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, 식 (6.42)–(6.46), Theorem 6.16 (pp.203–204), Problem 6.23 (p.206), Problem 6.25, 6.27 (p.207); 7.3절 The Poincaré–Bendixson theorem, U(x) = x²(x² − 1) 의 예 (p.225); 8.1절 Attracting sets, 식 (8.12)의 예 (p.233); 9.2절 Stable and unstable manifolds, Problem 9.5 (Duffing equation) (p.261)"
    checked: original
    note: "에너지의 보존 (6.46)이 (1)이고 Theorem 6.16 이 (1)의 평형점과 (2)의 (i)이다. 그 정리는 'a fixed point is stable if U(x) has a local minimum there' 라고 적는데, U 가 상수이면 모든 점이 극소이지만 해가 일정한 속도로 멀어지므로 안정이 아니다('평평한 퍼텐셜'). 이 항목은 엄격한 극소를 가정한다. 점근 안정이 될 수 없다는 (2)의 (ii)는 출처가 'why?' 와 함께 묻는 것이다. Problem 6.27 은 η(x) > 0 인 마찰에서 주기해가 없다는 것과 극소가 점근 안정이라는 것을 보이라고 하고, (4)의 (i)과 (iii)에 해당한다. Problem 6.25 는 |x| 가 ∞ 로 갈 때 U(x) 가 ∞ 로 가면 모든 해가 주기적임을 보이라고 한다. '두 우물 사이의 언덕 높이'의 W 는 그 조건을 만족하고, 거기 든 해는 이 항목의 뜻의 주기해가 아니다. p.225 는 모양이 같은 퍼텐셜에서 이런 해를 쌍곡코사인으로 적는다. 식 (8.12)와 Problem 9.5 의 ẍ = −δẋ + x − x³ 은 그 W 에 마찰을 더한 방정식이고, p.233 은 δ > 0 일 때 (±1, 0)이 sink, (0, 0)이 saddle 이라고 적는다. (2)의 (iii)과 (4)의 (iii)에 해당한다. Problem 6.23 은 U(x) = x²/2 − x³/3 을 조사하라고 한다. 극소와 극대를 하나씩 갖는 퍼텐셜이다."
  - ref: lebl-diffyqs
    loc: "8.2.4 소절 Conservative equations, Example 8.2.4 (pp.361–362); 8.2.5 소절 Exercises, Exercise 8.2.2, 8.2.103 (p.363)"
    checked: original
    note: "x″ + f(x) = 0 을 conservative equation 이라 하고 x′ = y, y′ = −f(x) 로 옮긴다. f 가 이 항목의 W′ 이다. y²/2 + ∫f(x)dx 가 해를 따라 변하지 않음을 연쇄법칙으로 얻고 Hamiltonian 이나 energy 라 부른다. 평형점의 야코비 행렬을 계산해 f′(x) < 0 이면 불안정한 안장점, f′(x) > 0 이면 안정한 중심점이라고 한다. (2)의 (iii)이 앞의 경우이다. Example 8.2.4 는 f(x) = x − x² 에서 원점 둘레의 궤적이 닫힌 곡선임을 그림으로 확인하고 (3)의 상황에 해당한다. Exercise 8.2.103 은 x″ + x³ = 0 의 평형점을 분류하라는 문제이고, 확인 질문 '$W(s) = s^2/2$일 때 (3)의 주기는 $c$에 따라 달라지는가?'의 둘째 방정식과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$P$는 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고, 실함수 $W : P \to \mathbb{R}$는 $2$번 미분가능하며 이계도함수가 연속이다([[higher-derivative|고계 도함수]]). 2계 방정식
$$
y'' = -W'(y)
$$
를 $W$를 **퍼텐셜**(potential)로 하는 **뉴턴 방정식**(Newton's equation)이라 한다. 구간 $I'$ 위의 해란 $2$번 미분가능하고 모든 $t \in I'$에서 $y(t) \in P$, $y''(t) = -W'(y(t))$인 실함수 $y : I' \to \mathbb{R}$이다. $U = \{x \in \mathbb{R}^2 : x_1 \in P\}$라 하고 $x \in U$에서
$$
\begin{aligned}
f(x) &= \bigl(x_2,\ -W'(x_1)\bigr), \\
E(x) &= \tfrac{1}{2}x_2^2 + W(x_1)
\end{aligned}
$$
로 정한다. 함수 $E$를 **에너지**(energy)라 한다. $U$는 $\mathbb{R}^2$의 열린집합이고 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다(아래 증명). 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 안정, 점근 안정, 해의 수렴은 그 항목의 것이고, 궤도와 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 제일적분과 해를 따른 도함수는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], $P$ 위의 실함수의 엄격한 극소는 [[second-derivative-test|이계도함수 판정법]]의 것이다. 다음이 성립한다.

1. (에너지의 보존) 실함수 $y : I' \to \mathbb{R}$가 뉴턴 방정식의 해인 것은 정확히 $y$가 미분가능하고 곡선 $(y, y')$이 $I'$ 위에서 $x' = f(x)$의 해일 때이다. $E$는 $U$에서 $x' = f(x)$의 제일적분이다. 따라서 $y$가 해이면 $y'(t)^2/2 + W(y(t))$는 $t$에 무관하다. $x \in U$가 평형점인 것은 정확히 $x_2 = 0$이고 $W'(x_1) = 0$일 때이다.
2. (평형점의 안정성)
   - (i) $W$가 $p \in P$에서 엄격한 극소이면 $(p, 0)$은 안정인 평형점이다.
   - (ii) 점근 안정인 평형점은 없다.
   - (iii) $p \in P$이고 $W'(p) = 0$, $W''(p) < 0$이면 $(p, 0)$은 [[planar-equilibrium-types|안장형 평형점]]이고 불안정이다.
3. (퍼텐셜 우물) $p_-$, $p$, $p_+ \in P$이고 $p_- < p < p_+$이며, $p_- < s < p_+$이고 $s \ne p$인 모든 $s$에서 $0 < (s - p)W'(s)$라 하자. 실수 $c$가
   $$
   \begin{gathered}
   W(p) < c, \\
   c < W(p_-), \quad c < W(p_+)
   \end{gathered}
   $$
   를 만족하면, $p_- < x_1 < p_+$이고 $E(x) = c$인 모든 $x \in \mathbb{R}^2$에서 $I_x = \mathbb{R}$이고 $\varphi_x$는 주기해이며, $x$의 궤도는 $\{z \in \mathbb{R}^2 : p_- < z_1 < p_+,\ E(z) = c\}$이다.
4. (마찰) $k$가 양수이고 $x \in U$에서 $\tilde{f}(x) = (x_2,\ -W'(x_1) - kx_2)$라 하자. 방정식 $x' = \tilde{f}(x)$는 $y'' = -W'(y) - ky'$을 옮긴 것이고 평형점은 $x' = f(x)$와 같다. 이 방정식의 해를 따른 $E$의 도함수의 $x$에서의 값은 $-kx_2^2$이다.
   - (i) $x' = \tilde{f}(x)$에는 주기해가 없다.
   - (ii) (3)의 가정 아래, $p_- < x_1 < p_+$이고 $E(x) \le c$인 모든 $x$에서, $x$에서 출발한 $x' = \tilde{f}(x)$의 최대 해는 $0$ 이상인 모든 시각에서 있고 $t$가 $\infty$로 갈 때 $(p, 0)$으로 수렴한다.
   - (iii) $W$가 $p \in P$에서 엄격한 극소이고, 양수 $\eta$가 있어 $s \in P$이고 $0 < |s - p| < \eta$인 모든 $s$에서 $W'(s) \ne 0$이면, $(p, 0)$은 $x' = \tilde{f}(x)$의 점근 안정인 평형점이다.
:::

:::english
Let $P$ be an interval that has neither a maximum nor a minimum, and let the real function $W : P \to \mathbb{R}$ be twice differentiable with continuous second derivative. The second-order equation
$$
y'' = -W'(y)
$$
is called **Newton's equation** with **potential** $W$. A solution on an interval $I'$ is a twice differentiable real function $y : I' \to \mathbb{R}$ with $y(t) \in P$ and $y''(t) = -W'(y(t))$ for all $t \in I'$. Let $U = \{x \in \mathbb{R}^2 : x_1 \in P\}$, and for $x \in U$ put
$$
\begin{aligned}
f(x) &= \bigl(x_2,\ -W'(x_1)\bigr), \\
E(x) &= \tfrac{1}{2}x_2^2 + W(x_1).
\end{aligned}
$$
The function $E$ is called the **energy**. $U$ is an open subset of $\mathbb{R}^2$, and $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below). The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, stability, asymptotic stability and convergence of solutions are those of that entry; orbits and periodic solutions are those of the entry on orbits and periodic solutions, first integrals and derivatives along solutions are those of the entry on derivatives along solutions and first integrals, and strict relative minima of real functions on $P$ are those of the entry on the second derivative test. Then the following hold.

1. (Conservation of energy) A real function $y : I' \to \mathbb{R}$ is a solution of Newton's equation exactly when $y$ is differentiable and the curve $(y, y')$ is a solution of $x' = f(x)$ on $I'$. $E$ is a first integral of $x' = f(x)$ on $U$. Hence if $y$ is a solution, then $y'(t)^2/2 + W(y(t))$ does not depend on $t$. A point $x \in U$ is an equilibrium point exactly when $x_2 = 0$ and $W'(x_1) = 0$.
2. (Stability of equilibrium points)
   - (i) If $W$ has a strict relative minimum at $p \in P$, then $(p, 0)$ is a stable equilibrium point.
   - (ii) There is no asymptotically stable equilibrium point.
   - (iii) If $p \in P$, $W'(p) = 0$ and $W''(p) < 0$, then $(p, 0)$ is a saddle and is unstable.
3. (Potential well) Let $p_-$, $p$, $p_+ \in P$ with $p_- < p < p_+$, and suppose that $0 < (s - p)W'(s)$ for every $s$ with $p_- < s < p_+$ and $s \ne p$. If a real number $c$ satisfies
   $$
   \begin{gathered}
   W(p) < c, \\
   c < W(p_-), \quad c < W(p_+),
   \end{gathered}
   $$
   then for every $x \in \mathbb{R}^2$ with $p_- < x_1 < p_+$ and $E(x) = c$ we have $I_x = \mathbb{R}$, $\varphi_x$ is a periodic solution, and the orbit of $x$ is $\{z \in \mathbb{R}^2 : p_- < z_1 < p_+,\ E(z) = c\}$.
4. (Friction) Let $k$ be positive and put $\tilde{f}(x) = (x_2,\ -W'(x_1) - kx_2)$ for $x \in U$. The equation $x' = \tilde{f}(x)$ is the translation of $y'' = -W'(y) - ky'$ and has the same equilibrium points as $x' = f(x)$. The derivative of $E$ along solutions of this equation has the value $-kx_2^2$ at $x$.
   - (i) $x' = \tilde{f}(x)$ has no periodic solutions.
   - (ii) Under the hypotheses of (3), for every $x$ with $p_- < x_1 < p_+$ and $E(x) \le c$, the maximal solution of $x' = \tilde{f}(x)$ starting at $x$ exists at all times that are at least $0$ and converges to $(p, 0)$ as $t$ tends to $\infty$.
   - (iii) If $W$ has a strict relative minimum at $p \in P$ and there is a positive $\eta$ such that $W'(s) \ne 0$ for every $s \in P$ with $0 < |s - p| < \eta$, then $(p, 0)$ is an asymptotically stable equilibrium point of $x' = \tilde{f}(x)$.
:::

## 직관

직선 위를 움직이는 물체의 자리가 $y$이고 질량이 $1$이면 $y''$은 받는 힘입니다. 힘이 자리만으로 정해지면 그것을 어떤 함수 $W$의 도함수에 음의 부호를 붙인 것으로 쓸 수 있고, 물체는 $W$가 낮아지는 쪽으로 밀립니다. $W$의 그래프 모양으로 만든 골짜기에서 굴러다니는 구슬을 떠올리면 됩니다. $x_2^2/2$는 움직임이 갖는 에너지이고 $W(x_1)$은 자리가 갖는 에너지이며, 한쪽이 늘면 다른 쪽이 그만큼 줍니다.

에너지가 $c$인 해는 $W(x_1) \le c$인 자리에만 있을 수 있습니다. $x_2^2/2$이 음수가 될 수 없기 때문입니다. (3)의 가정은 $p$를 바닥으로 하는 골짜기의 양쪽 벽이 $c$보다 높이 올라간다는 말입니다. 구슬은 한쪽 벽을 높이 $c$까지 올라갔다가 되돌아 내려와 반대쪽 벽을 같은 높이까지 올라가기를 되풀이합니다. 증명은 이 그림 대신 [[periodic-solutions-around-a-minimum|극소점을 도는 주기해]]의 보조정리를 씁니다. $E$가 $x_2$의 함수와 $x_1$의 함수의 합이기 때문에 바로 쓸 수 있습니다.

마찰을 더하면 움직이는 동안 에너지가 줄어듭니다. 멈추는 순간에는 줄지 않지만, 바닥이 아닌 곳에서는 멈춘 채로 있을 수 없습니다. 그래서 에너지는 바닥의 값까지 내려갑니다.

## 증명

:::idea
(1)은 직접 미분한다. (3)은 $(x_2, x_1 - p)$를 새 좌표로 잡아 극소점을 도는 주기해의 보조정리로 옮긴다. (4)는 우물 안에서 에너지가 $c$ 이하인 점들이 콤팩트한 앞쪽 불변집합을 이룬다는 것을 보이고 라살의 불변 원리를 쓴다.
:::

:::hint
(3)에서 $F(s) = s^2/2$, $G(s) = W(p + s) - W(p)$로 두면 $E(x) - W(p) = F(x_2) + G(x_1 - p)$이다.
:::

:::hint
(4)에서 둘째 좌표가 늘 $0$인 해의 둘째 식을 써 보라.
:::

:::proof
**(공통)** $P$는 최댓값도 최솟값도 없는 구간이므로 열린집합이고, 첫째 좌표 함수는 연속이므로 $U$는 열린집합이다. $W'$은 도함수가 연속이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $f$, $\tilde{f}$, $E$는 연속미분가능하고 $\partial_1 E(x) = W'(x_1)$, $\partial_2 E(x) = x_2$이다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$와 $\tilde{f}$는 평형점과 점근 안정의 가정을 만족한다.

**(1)** 첫 문장은 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 (1), (2)를 $n = 2$, $D = \mathbb{R} \times U$, $H(t, x) = -W'(x_1)$로 쓴 것이다. $x \in U$에서
$$
\begin{aligned}
E_f(x) &= W'(x_1)x_2 \\
&\quad + x_2(-W'(x_1)) = 0
\end{aligned}
$$
이므로 $E$는 제일적분이고, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)와 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (i)에 의해 셋째 문장을 얻는다. 마지막 문장은 $f(x) = 0$을 푼 것이다.

**(2)** (i) $W$가 $p$에서 엄격한 극소이면 [[second-derivative-test|이계도함수 판정법]]의 (1)에 의해 극소이고, $P$는 최댓값도 최솟값도 없으므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $W'(p) = 0$이다. 양수 $\delta$를 $|s - p| < \delta$이면 $s \in P$이고, 여기에 더해 $s \ne p$이면 $W(p) < W(s)$이도록 잡는다. $O = B((p, 0), \delta)$라 하고 $x \in O$에서 $V(x) = E(x) - W(p)$라 하자. $V(p, 0) = 0$이고 $V_f = 0$이다. $x \in O$이고 $x \ne (p, 0)$이면 $x_1 \ne p$이거나 $x_2 \ne 0$이고, 어느 경우이든 $0 < V(x)$이다. 따라서 $V$는 $O$에서 $(p, 0)$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이고, 그 항목의 (1)에 의해 $(p, 0)$은 안정이다.

(ii) $(p, 0)$이 점근 안정인 평형점이라 하면 해를 따른 도함수와 제일적분의 (5)에 의해 $E$는 $(p, 0)$을 중심으로 하는 어떤 열린 공에서 상수이다. 그런데 $r \ne 0$이면 $E(p, r) - E(p, 0) = r^2/2 \ne 0$이므로 모순이다.

(iii) $f$의 $(p, 0)$에서의 [[jacobian-matrix|야코비 행렬]]은
$$
\begin{pmatrix} 0 & 1 \\ -W''(p) & 0 \end{pmatrix}
$$
이고 그 행렬식은 $W''(p) < 0$이다. 따라서 $(p, 0)$은 안장형이고, [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (iii)에 의해 불안정이다.

**(우물의 벽)** (3)의 가정을 두자. $W$는 $p_-$와 $p_+$에서 연속이고 $c < W(p_-)$, $c < W(p_+)$이므로
$$
\begin{gathered}
p_- < q_- < p < q_+ < p_+, \\
c < W(q_-), \quad c < W(q_+)
\end{gathered}
$$
인 $q_-$, $q_+$가 있다. 또 $W'$의 부호에서 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)와 $W$의 연속에 의해 $W$는 $p_- < s \le p$에서 순감소이고 $p \le s < p_+$에서 순증가이다.

**(3)** 극소점을 도는 주기해의 보조정리에서 $P$를 $\mathbb{R}$로, $Q$를 열린구간 $(p_- - p,\ p_+ - p)$로, $F(s) = s^2/2$, $G(s) = W(p + s) - W(p)$로 둔다. $s \ne 0$이면 $sF'(s) = s^2 > 0$이고, 가정에 의해 $sG'(s) = sW'(p + s) > 0$이다. 준위를 $c' = c - W(p) > 0$으로 하면 $F(\pm\sqrt{2c'}) = c'$이고 $G(q_- - p) > c'$, $G(q_+ - p) > c'$이므로 보조정리의 가정이 성립한다. 보조정리의 방정식은
$$
z_1' = -W'(p + z_2), \quad z_2' = z_1
$$
이다. $z : \mathbb{R} \to \mathbb{R}^2$이 그 해이면 $t$에서의 값이 $(p + z_2(t),\ z_1(t))$인 곡선은 $\mathbb{R}$ 위에서 $x' = f(x)$의 해이다.

$p_- < x_1 < p_+$이고 $E(x) = c$라 하자. $\hat{x} = (x_2,\ x_1 - p)$에 대하여 $F(x_2) + G(x_1 - p) = E(x) - W(p) = c'$이므로 $\hat{x}$에서 출발한 보조정리의 방정식의 해 $z$는 $\mathbb{R}$ 위의 주기해이다. 자율 연립 방정식의 흐름의 (8)의 (i)에 의해 $I_x = \mathbb{R}$이고 $\varphi_x(t) = (p + z_2(t),\ z_1(t))$이다. $z$의 주기는 $\varphi_x$의 주기이고, $c \ne W(p)$이므로 $x \ne (p, 0)$이며, $p_- < x_1 < p_+$에서 $W'(x_1) = 0$인 것은 $x_1 = p$뿐이므로 $x$는 평형점이 아니다. 따라서 $\varphi_x$는 주기해이다. 보조정리에 의해 $z$의 궤도는 $F(z_1) + G(z_2) = c'$인 점 전체이고, 이것을 옮기면 $x$의 궤도에 관한 식을 얻는다.

**(4)** $\tilde{f}(x) = 0$인 것은 $x_2 = 0$이고 $W'(x_1) = 0$일 때이므로 평형점은 같다. $y'' = -W'(y) - ky'$을 옮긴 것이라는 말은 (1)에서와 같다. 해를 따른 $E$의 도함수는
$$
\begin{aligned}
&W'(x_1)x_2 + x_2(-W'(x_1) - kx_2) \\
&\quad = -kx_2^2
\end{aligned}
$$
이다. 아래에서 $x$에서 출발한 $x' = \tilde{f}(x)$의 최대 해를 $\psi_x$로 쓴다.

(i) $\psi_x$가 주기해이고 $T$가 그 주기라 하자. $t$에서의 값이 $E(\psi_x(t))$인 함수는 단조감소이고 $0$과 $T$에서 값이 같으므로 $[0, T]$에서 상수이다. 그 도함수가 $0$이므로 $[0, T]$에서 $\psi_x$의 둘째 좌표는 $0$이고, 둘째 식을 $t = 0$에서 쓰면 $W'(x_1) = 0$이다. $x$는 평형점이 되어 주기해의 정의와 어긋난다.

(ii) $O = \{z \in \mathbb{R}^2 : p_- < z_1 < p_+\}$, $K = \{z \in O : E(z) \le c\}$라 하자. $z \in K$이면 $W(z_1) \le c$이므로 우물의 벽에서 본 단조성에 의해 $q_- < z_1 < q_+$이고, $W(p) \le W(z_1)$이므로 $z_2^2 \le 2(c - W(p))$이다. $M = \sqrt{2(c - W(p))}$라 하면 $K$는 닫힌 유계집합
$$
\begin{aligned}
B = \{&z \in \mathbb{R}^2 : q_- \le z_1 \le q_+, \\
&|z_2| \le M\} \subseteq O
\end{aligned}
$$
에서 연속함수 $E$의 값이 $c$ 이하인 점의 집합이므로 닫힌 유계집합이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. 먼저 $\tilde{f}$를 $O$로 제한한 방정식을 보자. 이 방정식의 정의역 $O$는 앞쪽 불변이고 해를 따른 $E$의 도함수는 $0$ 이하이므로, 해를 따른 도함수와 제일적분의 (4)의 (i)에 의해 $K$는 이 방정식에 대하여 앞쪽 불변이다. $K$가 콤팩트이므로 $x \in K$에서 출발한 이 방정식의 최대 해는 $0$ 이상인 모든 시각에서 있고 $K$에 머문다([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)). 자율 연립 방정식의 흐름의 (8)의 (ii)에 의해 이 해는 $\psi_x$를 제한한 것이므로, $0 \le t$이면 $\psi_x(t)$가 정의되고 $K$에 든다.

[[lasalle-invariance-principle|라살의 불변 원리]]의 (1)을 $V = E$, $t_1 = 0$으로 쓰면 $\omega$-극한집합 $\omega_{\tilde{f}}(x)$는 $K$에 포함된 공집합이 아닌 불변집합이고 그 모든 점에서 둘째 좌표가 $0$이다. $z$가 그 점이면 불변이므로 $\psi_z$의 둘째 좌표는 늘 $0$이고, 둘째 식을 $t = 0$에서 쓰면 $W'(z_1) = 0$이다. $p_- < z_1 < p_+$이므로 $z_1 = p$이다. 따라서 $\omega_{\tilde{f}}(x) = \{(p, 0)\}$이고, [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (5)에 의해 $\psi_x(t)$는 $(p, 0)$으로 수렴한다.

(iii) (2)의 (i)에서와 같이 $W'(p) = 0$이고, 그 증명의 $V$는 $V_{\tilde{f}}(x) = -kx_2^2 \le 0$이므로 $x' = \tilde{f}(x)$에 대해서도 $(p, 0)$의 랴푸노프 함수이다. 따라서 $(p, 0)$은 안정이다. $\eta$를 줄여 $|s - p| < \eta$이면 $s \in P$이고, $0 < |s - p| < \eta$이면 $W(p) < W(s)$라 해도 된다. $W'$은 연속이고 $p < s < p + \eta$에서 $0$이 아니므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 거기서 부호가 한 가지이다. 음수이면 $W$가 $p \le s < p + \eta$에서 순감소가 되어 $W(p) < W(s)$와 어긋나므로 양수이다. 같은 방법으로 $p - \eta < s < p$에서는 음수이다. $p_- = p - \eta/2$, $p_+ = p + \eta/2$로 두고 $W(p)$보다 크고 $W(p_-)$, $W(p_+)$보다 작은 $c$를 잡으면 (3)의 가정이 성립한다. $E$는 연속이고 $E(p, 0) = W(p) < c$이므로 $(p, 0)$에 충분히 가까운 모든 $x$에서 $p_- < x_1 < p_+$이고 $E(x) \le c$이다. (ii)에 의해 이런 $x$에서 출발한 해는 $(p, 0)$으로 수렴한다.
:::

## 예시와 반례

:::example[반직선 위의 퍼텐셜 $W(s) = s + 1/s$]
$P$가 양수 전체의 집합이고 $W(s) = s + 1/s$이면 방정식은 $y'' = 1/y^2 - 1$입니다. $W'(s) = 1 - 1/s^2$이므로 $W'(s) = 0$인 것은 $s = 1$뿐이고, 모든 $s \ne 1$에서 $0 < (s - 1)W'(s)$입니다. $c$가 $W(1) = 2$보다 크면 $p_- = 1/c$, $p_+ = c$에 대하여 $W(p_-) = W(p_+) = c + 1/c > c$입니다. 에너지가 $c$이면 $x_1 \le W(x_1) \le c$이고 $1/x_1 \le c$이며, $W(p_\pm) > c$이므로 $1/c < x_1 < c$입니다. 따라서 (3)에 의해 평형점 $(1, 0)$에 머무는 해를 빼면 모든 해가 주기해입니다. 해가 유한한 시간 안에 $0$에 부딪히는 일도 없습니다.
:::

:::counterexample[평평한 퍼텐셜]
$P = \mathbb{R}$이고 $W = 0$이면 $W$는 모든 점에서 극소이지만 엄격한 극소가 아닙니다. 방정식 $y'' = 0$의 해는 $y(t) = y(0) + y'(0)t$이므로, $(p, 0)$에 아무리 가까운 $(p, r)$에서 출발해도 $r \ne 0$이면 해가 끝없이 멀어집니다. 그래서 $(p, 0)$은 안정이 아닙니다. (2)의 (i)에서 "엄격한"을 뺄 수 없습니다.
:::

:::counterexample[두 우물 사이의 언덕 높이]
$P = \mathbb{R}$, $W(s) = s^4/4 - s^2/2$라 합시다. $W'(s) = s(s - 1)(s + 1)$이므로 $p = 1$, $p_- = 0$, $p_+ = 2$는 (3)의 부호 조건을 만족합니다. $c = 0$은 $W(1) = -1/4$보다 크고 $W(2) = 2$보다 작지만 $W(0) = 0$보다 작지 않고 같습니다. $x = (\sqrt{2}, 0)$은 $E(x) = 0$인 점인데, 여기서 출발한 해는 주기해가 아닙니다. 해의 첫째 좌표가 어느 시각에 $0$이면 에너지가 $0$이므로 둘째 좌표도 $0$이 되어 평형점 $(0, 0)$에 닿는데, 그런 일은 없습니다. 따라서 첫째 좌표는 늘 양수입니다. 주기해라면 첫째 좌표는 최솟값과 최댓값을 갖고, 그 시각에 둘째 좌표가 $0$이므로 $W(x_1) = 0$, 곧 $x_1 = \sqrt{2}$입니다. 최솟값과 최댓값이 같으면 첫째 좌표가 상수이고 $x$가 평형점이어야 하지만 $W'(\sqrt{2}) \ne 0$입니다. (3)에서 $c < W(p_-)$를 $c \le W(p_-)$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$y : \mathbb{R} \to \mathbb{R}$가 뉴턴 방정식의 해이면 $t$에서의 값이 $y(-t)$인 함수도 해인가? 마찰이 있으면 어떤가?]
$w(t) = y(-t)$이면 $w'(t) = -y'(-t)$이고 $w''(t) = y''(-t) = -W'(w(t))$이므로 해입니다. 마찰이 있으면 $w''(t) = -W'(w(t)) + kw'(t)$가 되어 마찰의 부호가 뒤집힌 방정식의 해입니다. 마찰이 없는 방정식에서 시간을 거꾸로 돌려도 해가 된다는 것은 (2)의 (ii)와도 어울립니다. 모든 가까운 해가 평형점으로 모여든다면, 시간을 거꾸로 돌린 해는 평형점에서 멀어질 것이기 때문입니다.
:::

:::check[$W(s) = s^2/2$일 때 (3)의 주기는 $c$에 따라 달라지는가?]
달라지지 않습니다. 방정식은 $y'' = -y$이고 해는 $y(t) = y(0)\cos t + y'(0)\sin t$이므로 $0$이 아닌 모든 해의 가장 작은 주기가 $2\pi$입니다. $W(s) = s^4/4$이면 다릅니다. $y$가 $y'' = -y^3$의 해이고 $\lambda$가 양수이면 $t$에서의 값이 $\lambda y(\lambda t)$인 함수도 해이므로, 크기를 $\lambda$배로 키운 해의 주기는 $1/\lambda$배입니다. (3)은 주기가 있다는 것만 말하고 그 길이는 말하지 않습니다.
:::

---
title: 경쟁하는 두 종의 해의 수렴
title_en: Convergence in a Two-Species Competition Model
aliases: [경쟁 로트카-볼테라 방정식, 두 종의 경쟁 모형, 경쟁계의 단조성, competitive Lotka-Volterra equations, two-species competition model]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34C12", "34D05"]
level: undergrad
proof: full
summary: "서로의 한 개체당 성장률을 낮추는 두 종의 방정식에서, 두 종의 수가 음이 아닌 모든 해가 유계이고 어느 시각부터 좌표마다 단조이며 따라서 평형점으로 수렴한다는 것을 증명한다. 한 종이 늘고 다른 종이 줄기 시작하면 그 방향이 다시 바뀌지 않는다는 것이 열쇠이다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, upper-bound-and-supremum, infimum-exists, derivative, derivative-and-monotonicity, intermediate-value-theorem, limit-at-infinity, limits-of-monotone-functions, continuity-of-maps-into-rn, open-set-in-metric-space, compact-space, heine-borel-in-rn, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, first-order-linear-equation, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, lotka-volterra-system, population-equation-in-product-form]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 식 (7.15)–(7.18), Theorem 7.4 와 그 증명 (pp.213–214), Problem 7.6 (p.215), Theorem 7.1 (p.210)"
    checked: original
    note: "방정식은 Problem 7.6 의 것이다. 출처의 문자로 x₁ = λx, x₂ = μy 라 하면 a = 1/μ, b = 1/λ, ρ = α 이다. 출처의 Theorem 7.4 는 서로 경쟁하거나 협력하는 일반 평면 방정식에서 모든 궤도가 평형점이나 경계점(∞ 포함)으로 수렴한다는 것이고, 정리 뒤에 성장에 한계가 있으면 모든 해가 평형점으로 수렴한다고 덧붙인다. (2)의 (i)은 출처 증명의 첫 단계이고, 변화율의 부호가 한번 정해지면 유지된다는 생각도 출처의 것이다. 출처는 협력하는 경우에 변화율이 0 이 되는 순간의 둘째 도함수를 보고, 이 항목은 경쟁하는 경우에 적분인자를 곱한 두 함수의 식으로 증명한다. 식 (7.18)의 엄격한 부등호는 두 축 위에서 성립하지 않으므로 축 위의 해는 따로 다룬다. 반례 '$b$가 음수인 경우' 가 쓰는 주기해는 출처의 Theorem 7.1 에 있다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 빠진 유계 가정, 출처 메모 한 문장을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$a$, $b$, $\rho$는 양수이다. $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
f_1(x) &= x_1(1 - x_1 - ax_2), \\
f_2(x) &= \rho x_2(1 - x_2 - bx_1)
\end{aligned}
$$
이고 $f(x) = (f_1(x), f_2(x))$라 하자. $x' = f(x)$를 **두 종의 경쟁 방정식**(two-species competition equations)이라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이다. $\varphi_x = (u, v)$로 쓴다. 제1사분면 $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$는 [[lotka-volterra-system|로트카–볼테라 방정식]]의 것이고, $Q = \{x \in \mathbb{R}^2 : 0 \le x_1,\ 0 \le x_2\}$라 하자. 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이고, 단조증가, 단조감소, 순증가, 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 다음이 성립한다.

1. (유계) $D$와 $Q$, 그리고 두 축 $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$은 불변이다. $x \in Q$이면 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 그 모든 $t$에서
   $$
   \begin{aligned}
   0 &\le u(t) \le \max\{1, x_1\}, \\
   0 &\le v(t) \le \max\{1, x_2\}
   \end{aligned}
   $$
   이다.
2. (단조) $x \in D$이고 $x$는 평형점이 아니라 하자.
   - (i) $t_0 \in I_x$이고 $v'(t_0) \le 0 \le u'(t_0)$이면, $t_0 < t$인 모든 $t \in I_x$에서 $v'(t) < 0 < u'(t)$이다. $u'(t_0) \le 0 \le v'(t_0)$이면, $t_0 < t$인 모든 $t \in I_x$에서 $u'(t) < 0 < v'(t)$이다.
   - (ii) $0 \le T$인 실수 $T$가 있어, $T \le t$인 실수 전체에서 $u$는 순증가이거나 순감소이고 $v$도 순증가이거나 순감소이다.
3. (수렴) $x \in Q$이면 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $Q$에 든 평형점으로 수렴한다. 따라서 $x \in Q$이면 $\varphi_x$는 주기해가 아니다.
:::

:::english
Let $a$, $b$, $\rho$ be positive. For $x \in \mathbb{R}^2$ put
$$
\begin{aligned}
f_1(x) &= x_1(1 - x_1 - ax_2), \\
f_2(x) &= \rho x_2(1 - x_2 - bx_1)
\end{aligned}
$$
and $f(x) = (f_1(x), f_2(x))$. We call $x' = f(x)$ the **two-species competition equations**. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry. We write $\varphi_x = (u, v)$. The open first quadrant $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$ is that of the entry on the Lotka–Volterra system, and we put $Q = \{x \in \mathbb{R}^2 : 0 \le x_1,\ 0 \le x_2\}$. Invariance is that of the entry on invariant sets of an autonomous system, periodic solutions are those of the entry on orbits and periodic solutions, and increasing, decreasing, strictly increasing and strictly decreasing are those of the entry on derivatives and monotonicity. Then the following hold.

1. (Boundedness) $D$, $Q$ and the two axes $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$ are invariant. If $x \in Q$, then every real $t$ with $0 \le t$ belongs to $I_x$, and for all those $t$
   $$
   \begin{aligned}
   0 &\le u(t) \le \max\{1, x_1\}, \\
   0 &\le v(t) \le \max\{1, x_2\}.
   \end{aligned}
   $$
2. (Monotonicity) Let $x \in D$ and suppose that $x$ is not an equilibrium point.
   - (i) If $t_0 \in I_x$ and $v'(t_0) \le 0 \le u'(t_0)$, then $v'(t) < 0 < u'(t)$ for every $t \in I_x$ with $t_0 < t$. If $u'(t_0) \le 0 \le v'(t_0)$, then $u'(t) < 0 < v'(t)$ for every $t \in I_x$ with $t_0 < t$.
   - (ii) There is a real $T$ with $0 \le T$ such that, on the set of all real $t$ with $T \le t$, $u$ is strictly increasing or strictly decreasing, and so is $v$.
3. (Convergence) If $x \in Q$, then $\varphi_x(t)$ converges, as $t$ tends to $\infty$, to an equilibrium point in $Q$. Hence for $x \in Q$, $\varphi_x$ is not a periodic solution.
:::

## 직관

혼자 있으면 두 종은 각각 [[logistic-growth-equation|로지스틱 방정식]]을 따라 $1$로 갑니다. 함께 있으면 상대의 수만큼 성장률이 깎입니다. $a$는 둘째 종이 첫째 종을 누르는 세기이고 $b$는 첫째 종이 둘째 종을 누르는 세기이며, $\rho$는 둘째 종이 첫째 종보다 얼마나 빨리 변하는지를 나타냅니다.

첫째 종이 늘고 둘째 종이 주는 순간을 생각해 봅시다. 둘째 종이 줄면 첫째 종은 덜 눌리므로 계속 늘기 좋아지고, 첫째 종이 늘면 둘째 종은 더 눌리므로 계속 줄기 좋아집니다. 한번 이렇게 갈라지면 두 변화가 서로를 밀어 주어 방향이 뒤집히지 않습니다. 이것이 (2)의 (i)입니다. 갈라지는 순간이 끝내 오지 않는다면 두 종이 늘 함께 늘거나 늘 함께 준다는 뜻이고, 이때도 방향은 바뀌지 않습니다.

어느 쪽이든 나중에는 두 수가 각각 한 방향으로만 움직입니다. 유계인 채로 한 방향으로 움직이는 수는 수렴하고, 해가 수렴하는 곳은 평형점뿐입니다. 먹고 먹히는 두 종에서는 한쪽의 증가가 다른 쪽을 늘리므로 이 밀어 주기가 일어나지 않고, 그래서 [[lotka-volterra-system|로트카–볼테라 방정식]]의 해는 빙빙 돌 수 있습니다.

## 증명

:::idea
두 변화율 $u'$, $v'$이 만족하는 선형 방정식을 쓰고 적분인자를 곱하면, $u'$과 $-v'$에 양수를 곱한 두 함수가 서로의 도함수의 부호를 정한다. 둘 다 $0$ 이상인 순간이 있으면 그 뒤로 둘 다 양수이다.
:::

:::hint
$w_1 = u'$, $w_2 = v'$이라 하고 방정식을 한 번 더 미분해 보라. $w_1'$의 식에서 $w_2$의 계수의 부호는 무엇인가?
:::

:::hint
$0 \le t$에서 $u'$과 $v'$의 부호가 한 번도 어긋나지 않고 둘 다 $0$이 되는 일도 없다면, 두 함수는 $0$이 될 수 있는가?
:::

:::proof
**(공통)** $f$의 성분은 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 가정을 만족한다. 두 식은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 곱 꼴이고 한 개체당 성장률은 $1 - x_1 - ax_2$와 $\rho(1 - x_2 - bx_1)$이다.

**(1)** 불변은 성장률이 곱해진 방정식의 (1)이다. $x \in Q$라 하고 $c = \max\{1, x_1\}$이라 하자. $0 < t_2$이고 $c < u(t_2)$인 $t_2 \in I_x$가 있다고 하자. $0 \le t \le t_2$이고 $u(t) \le c$인 $t$ 전체의 집합은 $0$을 품는다. 그 상한을 $s$라 하면 $u$가 연속이므로 $u(s) \le c$이고 $s < t_2$이며, $s < t \le t_2$에서 $c < u(t)$이다. 이런 $t$에서 $1 < u(t)$이고 $0 \le v(t)$이므로 $u'(t) = u(t)(1 - u(t) - av(t)) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $u$는 $s < t \le t_2$에서 순감소이므로, 그런 $t$에서 $u(t_2) \le u(t)$이고, $t$를 $s$로 보내면 연속성에 의해 $u(t_2) \le u(s) \le c$이다. 모순이다. 따라서 $0 \le t$인 모든 $t \in I_x$에서 $u(t) \le c$이다. $v$도 같다. 이때 해는 콤팩트 집합 $\{y \in Q : y_1 \le \max\{1, x_1\},\ y_2 \le \max\{1, x_2\}\}$에 머물므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

**(변화율의 식)** $x \in Q$라 하고 $w_1 = u'$, $w_2 = v'$이라 하자. $u' = u - u^2 - auv$와 $v' = \rho(v - v^2 - buv)$의 오른쪽은 미분가능하므로 $w_1$, $w_2$도 미분가능하고
$$
\begin{aligned}
w_1' &= (1 - 2u - av)w_1 - au\,w_2, \\
w_2' &= \rho(1 - 2v - bu)w_2 - \rho bv\,w_1
\end{aligned}
$$
이다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (1)에 의해, $1 - 2u - av$와 $\rho(1 - 2v - bu)$의 적분인자를 각각 $\mu_1$, $\mu_2$라 하면 둘은 $I_x$에서 양수이고 $(\mu_1w_1)' = -\mu_1au\,w_2$, $(\mu_2w_2)' = -\mu_2\rho bv\,w_1$이다. $P = \mu_1w_1$, $R = -\mu_2w_2$라 하면
$$
\begin{aligned}
P' &= k_1R, & k_1 &= \frac{au\mu_1}{\mu_2}, \\
R' &= k_2P, & k_2 &= \frac{\rho bv\mu_2}{\mu_1}
\end{aligned}
$$
이다. $P$의 부호는 $u'$의 부호와 같고, $R$의 부호는 $v'$의 부호와 반대이다. $x \in D$이면 $k_1$과 $k_2$는 양수이다.

**(2)** (i) $x \in D$가 평형점이 아니고 $t_0 \in I_x$에서 $0 \le P(t_0)$, $0 \le R(t_0)$이라 하자. 둘 다 $0$이면 $f(\varphi_x(t_0)) = 0$이므로 $\varphi_x(t_0)$이 평형점이고, [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 $x$가 평형점이 되어 모순이다. 그러므로 둘 가운데 하나는 양수이다. $P$와 $R$의 식은 서로 바꾸어도 같은 꼴이므로 $0 < P(t_0)$이라 해도 된다.

$t_0 < t$이고 $P(t) \le 0$인 $t \in I_x$가 있다고 하고 그 하한을 $\tau$라 하자. $P$는 연속이므로 $P(\tau) \le 0$이고 $t_0 < \tau$이며, $t_0 \le t < \tau$에서 $0 < P(t)$이다. 이 구간에서 $0 < R'$이므로 $R$는 순증가이고 $0 \le R(t)$이다. 그러면 $0 \le P'(t)$이므로 $P$는 이 구간에서 단조증가이고, 연속성에 의해 $P(t_0) \le P(\tau)$이다. $0 < P(t_0)$이므로 모순이다. 따라서 $t_0 \le t$인 모든 $t \in I_x$에서 $0 < P(t)$이고, 거기서 $0 < R'$이므로 $t_0 < t$이면 $0 \le R(t_0) < R(t)$이다. 곧 $t_0 < t$이면 $v'(t) < 0 < u'(t)$이다.

$u'(t_0) \le 0 \le v'(t_0)$인 경우에는 $-P$와 $-R$가 같은 두 식을 만족하므로 같은 논법을 $-P$, $-R$에 쓴다.

(ii) (i)의 조건을 만족하는 $t_0$이 $0 \le t_0$인 실수 가운데 있으면 $T = t_0 + 1$로 둔다. $T \le t$에서 $u'$과 $v'$은 부호가 정해져 있고 $0$이 아니므로 도함수와 증가·감소의 (4)를 쓴다. 그런 $t_0$이 없다고 하자. $0 \le t$에서 $u'(t)$나 $v'(t)$가 $0$이거나 둘의 부호가 반대이면 $t$가 그런 $t_0$이 되므로, 모든 $0 \le t$에서 $u'(t)$와 $v'(t)$는 $0$이 아니고 부호가 같다. $u'$은 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $0 \le t$에서 부호가 바뀌지 않고, $v'$도 그렇다. $T = 0$으로 두면 된다.

**(3)** 먼저 $x \in Q$이면 어느 시각부터 $u$와 $v$가 각각 단조증가이거나 단조감소임을 보인다. $x$가 평형점이면 둘 다 상수이다. $x \in D$가 평형점이 아니면 (2)의 (ii)이다. $x_2 = 0$이면 (1)에 의해 $v = 0$이고 $w_1' = (1 - 2u)w_1$이므로, 1계 선형 방정식과 적분인자의 (4)의 (iii)에 의해 $u'$은 늘 $0$이거나 늘 양수이거나 늘 음수이다. $x_1 = 0$이면 $v'$이 그렇다.

$u$와 $v$는 (1)에 의해 유계이므로 [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 각각 실수 $p_1$, $p_2$로 수렴한다. $0 \le u$, $0 \le v$이므로 $p = (p_1, p_2) \in Q$이고, $\lVert \varphi_x(t) - p \rVert \le |u(t) - p_1| + |v(t) - p_2|$이므로 $\varphi_x(t)$는 $p$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $p$는 평형점이고 $\omega_f(x) = \{p\}$이다. $\varphi_x$가 주기해이면 같은 항목의 (6)에 의해 $\omega_f(x)$는 $x$를 품는 궤도이므로 $x = p$가 평형점이 되어, 주기해의 정의와 어긋난다.
:::

## 예시와 반례

:::example[수용력과 성장률이 다른 두 종]
양수 $r_1$, $r_2$, $k_{11}$, $k_{12}$, $k_{21}$, $k_{22}$로 쓴 방정식
$$
\begin{aligned}
y_1' &= y_1(r_1 - k_{11}y_1 - k_{12}y_2), \\
y_2' &= y_2(r_2 - k_{21}y_1 - k_{22}y_2)
\end{aligned}
$$
도 단위를 바꾸면 이 항목의 방정식입니다. $z_1 = k_{11}y_1/r_1$, $z_2 = k_{22}y_2/r_2$로 두고 시간을 $r_1$배로 재면
$$
\begin{aligned}
a &= \frac{k_{12}r_2}{k_{22}r_1}, \\
b &= \frac{k_{21}r_1}{k_{11}r_2}, \\
\rho &= \frac{r_2}{r_1}
\end{aligned}
$$
인 방정식이 됩니다. 첫 식을 확인하면, $r_1$로 나눈 $y_1$의 성장률이 $1 - k_{11}y_1/r_1 - k_{12}y_2/r_1 = 1 - z_1 - az_2$입니다. 그래서 여섯 수 대신 세 수만 보아도 됩니다.
:::

:::example[늘다가 주는 종]
$a = 1/2$, $b = 2$이고 $x = (1/10, 1/10)$이라 합시다. $u'(0) = \frac{1}{10}\bigl(1 - \frac{3}{20}\bigr)$과 $v'(0) = \frac{\rho}{10}\bigl(1 - \frac{3}{10}\bigr)$은 모두 양수이므로 처음에는 두 종이 함께 늡니다. 그러나 $v$가 끝까지 단조증가일 수는 없습니다. 그렇다면 해가 수렴하는 평형점 $p$에서 $1/10 \le p_2$입니다. 두 좌표가 양수인 평형점은 $1 = p_1 + p_2/2$이고 $1 = p_2 + 2p_1$이어야 하는데, 첫 식의 두 배가 둘째 식과 어긋나므로 없습니다. 그러면 $p = (0, 1)$인데, 거기서 첫째 종의 성장률이 $1 - 1/2$로 양수이므로 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (3)의 (ii)에 의해 $p$로 수렴할 수 없습니다. 따라서 둘째 종은 어느 시각부터 줄어듭니다. (2)의 (ii)에 "어느 시각부터"가 필요한 까닭입니다.
:::

:::counterexample[$b$가 음수인 경우]
$b < 0$이면 첫째 종이 늘 때 둘째 종의 성장률이 커지므로 두 종은 더는 서로 경쟁하지 않습니다. 이때 증명의 $k_2$는 음수가 되어 $R' = k_2P$의 부호가 뒤집히고, 부호가 유지된다는 논법이 통하지 않습니다. 실제로 첫째 종이 둘째 종의 먹이인 [[lotka-volterra-system|로트카–볼테라 방정식]]에서는, 그 항목의 (5)에 의해 평형점이 아닌 $D$의 점에서 출발한 해가 모두 주기해여서 어느 시각부터도 단조가 아닙니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $u'(t_0) = 0$이고 $v'(t_0) < 0$이면 바로 뒤에 $u$는 어떻게 되는가?]
늘어납니다. $t_0 < t$인 모든 $t$에서 $u'(t)$는 양수입니다. $t_0$에서 $u$의 변화율은 $0$이지만, 둘째 종이 줄고 있어 첫째 종을 누르는 힘이 약해지는 중이기 때문입니다. 식으로는 $w_1'(t_0) = -au(t_0)w_2(t_0)$가 양수입니다.
:::

:::check[(3)은 해가 어느 평형점으로 가는지도 말해 주는가?]
말해 주지 않습니다. 평형점은 여럿일 수 있습니다. $(0, 0)$, $(1, 0)$, $(0, 1)$은 $a$, $b$와 상관없이 늘 평형점입니다. 어느 것으로 가는지는 $a$와 $b$가 $1$보다 큰지 작은지를 따로 살펴야 알 수 있습니다.
:::

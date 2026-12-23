---
title: 매개변수에 따라 바뀌는 평형점
title_en: Equilibrium Points Depending on a Parameter
aliases: [매개변수와 평형점의 개수, 평형점이 생기고 사라지는 방정식, 안정이 맞바뀌는 방정식, bifurcation examples, saddle-node, transcritical, pitchfork, "y' = mu + y^2", "y' = mu y - y^3"]
kind: theorem
field: ordinary-differential-equations
msc: ["34C23", "34D20"]
level: undergrad
proof: full
summary: "실수 하나가 매개변수로 든 한 변수 방정식 셋에서, 그 수가 0 을 지날 때 평형점의 개수와 안정성이 어떻게 바뀌는지를 부호만 따져 모두 구한다. 어느 점에서 출발한 해가 어디로 가는지도 함께 정하고, 평형점이 사라진 방정식의 해가 유한한 시각에 끝난다는 것을 보인다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, interval, upper-bound-and-supremum, derivative, derivative-rules, derivative-and-monotonicity, continuously-differentiable, function-diverges-to-infinity, equilibrium-and-stability, autonomous-scalar-equation, stability-examples, asymptotic-stability-by-linearization, instability-by-linearization]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, 식 (6.31)–(6.33)과 그 뒤의 문장, Problem 6.17 (p.200); 1.3절 First order autonomous equations, Problem 1.9 의 (iii) (p.11); 1.5절 Qualitative analysis of first-order equations, 식 (1.62)의 예 (pp.20–21), Lemma 1.1 (p.21)"
    checked: original
    note: "(1), (2), (3)의 방정식은 차례로 식 (6.33) ẋ = μ + x², (6.32) ẋ = μx − x², (6.31) ẋ = μx − x³ 이다. 출처는 평형점의 개수와 안정성을 말하고 saddle-node bifurcation, transcritical bifurcation, pitchfork bifurcation 이라는 이름을 적으며, 증명은 Problem 6.17 로 넘긴다. 출처는 (6.32)에 대해 'has two stable fixed points for μ ≠ 0 which collide and exchange stability at μ = 0' 라고 적는다. (2)의 (i)에서 보듯 μ ≠ 0 일 때 두 평형점 가운데 하나는 점근 안정이고 하나는 불안정이다. 출처는 음함수 정리에 의해 평형점의 개수는 오른쪽 변의 x 에 대한 편도함수가 0 인 평형점에서만 바뀔 수 있다고 적는다. (4)는 세 방정식에서 그 도함수의 값을 적은 것이다. 예시 '일정하게 덜어 내는 로지스틱 방정식'은 식 (1.62) ẋ = (1 − x)x − h 와 같은 종류이다. 출처는 h 가 1/4 보다 작을 때, 같을 때, 클 때로 나누어 해가 어디로 가는지 말한다. Problem 1.9 의 (iii)도 ẋ = x(1 − x) − c 를 풀라고 한다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 수확이 있는 로지스틱 방정식과 Exercise 1.6.2 (pp.53–54); 1.6.1 소절 Exercises, Exercise 1.6.6 (p.55), 1.6.103, 1.6.104 (p.56); 8.2.5 소절 Exercises, Exercise 8.2.104 (p.363)"
    checked: original
    note: "출처는 x′ = kx(M − x) − h 에서 h 를 키우면 평형점이 둘에서 하나로, 다시 없는 것으로 바뀌는 것을 k = 0.1, M = 8 에서 h = 1, 1.6, 2 로 보인다. 예시 '일정하게 덜어 내는 로지스틱 방정식'과 같은 종류이다. Exercise 1.6.6 은 수에 비례해 수확하는 방정식을 묻고, 이것은 (2)의 방정식에 양수를 곱한 꼴이다. Exercise 1.6.103 은 수확 대신 일정하게 더해 주는 x′ = kx(M − x) + A 를 묻는다. Exercise 1.6.104 는 x′ = (x − α)(x − β), α < β 의 평형점을 분류하라고 한다. (1)의 (i)은 α = −β 인 경우이다. Exercise 8.2.104 는 한 변수 방정식의 평형점의 안정성을 도함수의 부호로 읽는 문제이고 (4)가 쓰는 판정과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mu$는 실수이다. 한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$, 평형점과 그 점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이고, $u^+_{y_0}$과 $\omega_{y_0}$은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 것이다. 아래에서 $J = \mathbb{R}$이고, $g$는 모두 그 (4)의 가정을 만족한다. "$u_{y_0}$이 $c$로 수렴한다"는 것은 $0$ 이상인 모든 실수가 $I_{y_0}$에 들고 $u_{y_0}$이 $\infty$에서 $c$로 수렴한다는 뜻이다.

1. ($y' = \mu + y^2$) 모든 실수 $y$에서 $g(y) = \mu + y^2$이라 하자.
   - (i) $\mu < 0$이면 평형점은 $-\sqrt{-\mu}$와 $\sqrt{-\mu}$ 둘이다. $-\sqrt{-\mu}$는 점근 안정이고 $\sqrt{-\mu}$는 불안정이다. $y_0 < \sqrt{-\mu}$이면 $u_{y_0}$은 $-\sqrt{-\mu}$로 수렴한다.
   - (ii) $\mu = 0$이면 평형점은 $0$ 하나이고 불안정이다. $y_0 \le 0$이면 $u_{y_0}$은 $0$으로 수렴한다.
   - (iii) $0 < \mu$이면 평형점이 없다.
   - (iv) (유한한 시각에 끝나는 해) $\mu < 0$이고 $\sqrt{-\mu} < y_0$이거나, $\mu = 0$이고 $0 < y_0$이거나, $0 < \mu$이면, $I_{y_0}$은 위로 유계이고 $u^+_{y_0}$은 $\omega_{y_0}$에서 $\infty$로 발산한다.
2. ($y' = \mu y - y^2$) 모든 실수 $y$에서 $g(y) = \mu y - y^2$이라 하자.
   - (i) $\mu \ne 0$이면 평형점은 $0$과 $\mu$ 둘이다. 둘 가운데 큰 것을 $p$, 작은 것을 $m$이라 하면 $p$는 점근 안정이고 $m$은 불안정이다. 곧 $0 < \mu$이면 $\mu$가 점근 안정이고 $0$이 불안정이며, $\mu < 0$이면 $0$이 점근 안정이고 $\mu$가 불안정이다. $m < y_0$이면 $u_{y_0}$은 $p$로 수렴하고, $y_0 < m$이면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다.
   - (ii) $\mu = 0$이면 평형점은 $0$ 하나이고 불안정이다. $0 \le y_0$이면 $u_{y_0}$은 $0$으로 수렴하고, $y_0 < 0$이면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다.
3. ($y' = \mu y - y^3$) 모든 실수 $y$에서 $g(y) = \mu y - y^3$이라 하자.
   - (i) $\mu \le 0$이면 평형점은 $0$ 하나이고 점근 안정이다. 모든 실수 $y_0$에서 $u_{y_0}$은 $0$으로 수렴한다.
   - (ii) $0 < \mu$이면 평형점은 $0$, $\sqrt{\mu}$, $-\sqrt{\mu}$ 셋이다. $0$은 불안정이고 $\sqrt{\mu}$와 $-\sqrt{\mu}$는 점근 안정이다. $0 < y_0$이면 $u_{y_0}$은 $\sqrt{\mu}$로, $y_0 < 0$이면 $-\sqrt{\mu}$로 수렴한다.
4. (평형점에서의 도함수) (1), (2), (3)의 어느 $g$에서나 다음이 성립한다. $\mu \ne 0$이면 모든 평형점 $c$에서 $g'(c) \ne 0$이고, $c$가 점근 안정인 것은 정확히 $g'(c) < 0$일 때이며 불안정인 것은 정확히 $0 < g'(c)$일 때이다. $\mu = 0$이면 $0$은 평형점이고 $g'(0) = 0$이다.
:::

:::english
Let $\mu$ be a real number. The scalar autonomous equation $y' = g(y)$ with its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$, equilibrium points, asymptotic stability and instability are those of (4) of the entry on equilibrium points and asymptotic stability, and $u^+_{y_0}$ and $\omega_{y_0}$ are those of the entry on monotonicity and limits of solutions of an autonomous equation. Below $J = \mathbb{R}$, and every $g$ satisfies the assumption of that (4). "$u_{y_0}$ converges to $c$" means that every real number $t \ge 0$ belongs to $I_{y_0}$ and $u_{y_0}$ converges to $c$ at $\infty$.

1. ($y' = \mu + y^2$) Let $g(y) = \mu + y^2$ for all real $y$.
   - (i) If $\mu < 0$, there are two equilibrium points, $-\sqrt{-\mu}$ and $\sqrt{-\mu}$. The point $-\sqrt{-\mu}$ is asymptotically stable and $\sqrt{-\mu}$ is unstable. If $y_0 < \sqrt{-\mu}$, then $u_{y_0}$ converges to $-\sqrt{-\mu}$.
   - (ii) If $\mu = 0$, the only equilibrium point is $0$, and it is unstable. If $y_0 \le 0$, then $u_{y_0}$ converges to $0$.
   - (iii) If $\mu > 0$, there is no equilibrium point.
   - (iv) (Solutions that end in finite time) If $\mu < 0$ and $y_0 > \sqrt{-\mu}$, or $\mu = 0$ and $y_0 > 0$, or $\mu > 0$, then $I_{y_0}$ is bounded above and $u^+_{y_0}$ diverges to $\infty$ at $\omega_{y_0}$.
2. ($y' = \mu y - y^2$) Let $g(y) = \mu y - y^2$ for all real $y$.
   - (i) If $\mu \ne 0$, there are two equilibrium points, $0$ and $\mu$. Let $p$ be the larger and $m$ the smaller of the two. Then $p$ is asymptotically stable and $m$ is unstable. That is, if $\mu > 0$, then $\mu$ is asymptotically stable and $0$ is unstable; if $\mu < 0$, then $0$ is asymptotically stable and $\mu$ is unstable. If $m < y_0$, then $u_{y_0}$ converges to $p$; if $y_0 < m$, then $u^+_{y_0}$ diverges to $-\infty$ at $\omega_{y_0}$.
   - (ii) If $\mu = 0$, the only equilibrium point is $0$, and it is unstable. If $y_0 \ge 0$, then $u_{y_0}$ converges to $0$; if $y_0 < 0$, then $u^+_{y_0}$ diverges to $-\infty$ at $\omega_{y_0}$.
3. ($y' = \mu y - y^3$) Let $g(y) = \mu y - y^3$ for all real $y$.
   - (i) If $\mu \le 0$, the only equilibrium point is $0$, and it is asymptotically stable. For every real $y_0$, $u_{y_0}$ converges to $0$.
   - (ii) If $\mu > 0$, there are three equilibrium points, $0$, $\sqrt{\mu}$ and $-\sqrt{\mu}$. The point $0$ is unstable, and $\sqrt{\mu}$ and $-\sqrt{\mu}$ are asymptotically stable. If $y_0 > 0$, then $u_{y_0}$ converges to $\sqrt{\mu}$; if $y_0 < 0$, it converges to $-\sqrt{\mu}$.
4. (The derivative at the equilibrium points) For each $g$ in (1), (2), (3) the following holds. If $\mu \ne 0$, then $g'(c) \ne 0$ at every equilibrium point $c$; moreover $c$ is asymptotically stable exactly when $g'(c) < 0$, and unstable exactly when $g'(c) > 0$. If $\mu = 0$, then $0$ is an equilibrium point and $g'(0) = 0$.
:::

## 직관

방정식에 든 수 $\mu$를 조금씩 바꾸면서 그때마다 평형점과 안정성을 살펴봅시다. $\mu$는 한 해를 따라가는 동안에는 바뀌지 않습니다. $\mu$마다 방정식이 하나씩 있는 것입니다. 세 방정식 모두 $\mu$가 양수인 동안에는, 또 음수인 동안에는 평형점의 자리만 옮겨 갈 뿐 개수와 안정성은 그대로입니다. 달라지는 것은 $\mu$가 $0$을 지날 때입니다.

- (1)에서는 다가오는 두 평형점이 $\mu = 0$에서 하나로 겹쳤다가 사라집니다. 가로축을 $y$로 하는 그래프로 보면, 포물선 $\mu + y^2$이 가로축을 두 번 자르다가, 한 번 닿았다가, 떨어지는 것입니다.
- (2)에서는 평형점 $0$과 $\mu$가 $\mu = 0$에서 스쳐 지나가면서 안정을 맞바꿉니다. 언제나 큰 쪽이 점근 안정입니다.
- (3)에서는 점근 안정이던 $0$이 불안정으로 바뀌면서, 양쪽에 점근 안정인 평형점이 하나씩 새로 생깁니다. $0$에 머물던 상태가 조금 흔들리면 이제는 두 곳 가운데 한 곳으로 갑니다.

매개변수가 어떤 값을 지날 때 이렇게 그림이 달라지는 것을 책에서는 갈림(bifurcation)이라 부르고, 세 꼴에 차례로 saddle-node, transcritical, pitchfork라는 이름을 붙입니다. 이 강의는 갈림을 따로 정의하지 않고 세 방정식에 관한 사실만 증명합니다.

(4)는 선형화와의 관계입니다. $g'(c) \ne 0$인 평형점의 안정성은 선형화로 정해집니다. 그림이 바뀌는 $\mu = 0$은 바로 선형화가 답을 주지 않는 때입니다.

(1)의 (iv)는 평형점이 사라진 뒤에 무슨 일이 일어나는지를 말합니다. $0 < \mu$이면 $\mu$가 아무리 작아도 해를 붙잡아 둘 곳이 없습니다. 음수에서 출발한 해는 $0$ 근처를 $\mu$쯤 되는 빠르기로 지나간 뒤, 유한한 시각에 한없이 커집니다.

## 증명

:::idea
$g$를 인수분해해 부호를 읽으면 자율 방정식의 해의 단조성과 극한이 나머지를 준다. (1)의 (iv)만 따로 셈이 필요하다. 해가 커지면 $u' \ge \kappa u^2$인 양수 $\kappa$가 있어 $1/u$이 일정한 빠르기 이상으로 줄고, 유한한 시각에 $0$ 이하가 되어야 한다.
:::

:::hint
$\mu < 0$이면 $\mu + y^2 = (y - a)(y + a)$, $a = \sqrt{-\mu}$이다.
:::

:::hint
(1)의 (iv)에서 $I_{y_0}$이 위로 유계가 아니라고 하고 $v = 1/u_{y_0}$의 도함수를 어림하라. $0 < \mu$이면 먼저 $u_{y_0}$이 양수가 되는 시각을 찾는다.
:::

:::proof
"단조 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호이다. 세 $g$는 다항식이므로 [[continuously-differentiable|연속미분가능]]하고([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]) 평형점과 점근 안정의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다. 같은 (4)의 (iii)에 의해 평형점은 $g(c) = 0$인 $c$이고, 평형점 $c$에서 출발한 해 $u_c$는 값이 $c$인 상수함수이다. 그러므로 $u_c$는 $c$로 수렴한다. 아래에서는 평형점이 아닌 $y_0$만 다룬다.

**(1)의 (i)** $a = \sqrt{-\mu}$라 하면 $0 < a$이고 $g(y) = (y - a)(y + a)$이다. 평형점은 $-a$와 $a$이고, $y < -a$이거나 $a < y$이면 $0 < g(y)$, $-a < y < a$이면 $g(y) < 0$이다. 단조 (5)를 $c = -a$, $r = 2a$에 쓰면 $-a$는 점근 안정이다. 단조 (6)의 (i)을 $c = a$에 쓰면 $a$는 불안정이다. $y_0 < -a$이면 $0 < g(y_0)$이고 $y_0$보다 큰 근 가운데 가장 작은 것이 $-a$이므로 단조 (2)에 의해, $-a < y_0 < a$이면 $g(y_0) < 0$이고 $y_0$보다 작은 근은 $-a$뿐이므로 단조 (4)의 (i)에 의해 $u_{y_0}$은 $-a$로 수렴한다.

**(1)의 (ii)** $g(y) = y^2$이므로 평형점은 $0$뿐이고 $y \ne 0$이면 $0 < g(y)$이다. 단조 (6)의 (i)에 의해 $0$은 불안정이고, $y_0 < 0$이면 단조 (2)에 의해 $u_{y_0}$은 $0$으로 수렴한다.

**(1)의 (iii)** 모든 $y$에서 $0 < \mu \le \mu + y^2$이다.

**(1)의 (iv)** $u = u_{y_0}$이라 하자. 세 경우 모두 $0 < g(y_0)$이고, $y_0$보다 큰 근이 없다. $I_{y_0}$이 위로 유계가 아니라고 하자. 그러면 $0$ 이상인 모든 실수가 $I_{y_0}$에 든다. 먼저 다음을 만족하는 실수 $t_1 \ge 0$과 양수 $\kappa$를 찾는다.
$$
\begin{aligned}
&t_1 \le t \text{이면 } 0 < u(t), \\
&\qquad \kappa\,u(t)^2 \le u'(t)
\end{aligned}
$$

- $\mu < 0$이면 $a = \sqrt{-\mu}$에 대하여 $a < y_0$이다. $t_1 = 0$, $\kappa = 1 - a^2/y_0^2$이라 하면 $0 < \kappa$이다. $0 \le t$이면 단조 (3)의 (ii)에 의해 $y_0 \le u(t)$이므로 $a^2 \le (a^2/y_0^2)u(t)^2$이고, $u'(t) = u(t)^2 - a^2 \ge \kappa u(t)^2$이다.
- $\mu = 0$이면 $t_1 = 0$, $\kappa = 1$이다. $0 \le t$이면 $0 < y_0 \le u(t)$이고 $u'(t) = u(t)^2$이다.
- $0 < \mu$이면 $u'(t) = \mu + u(t)^2 \ge \mu$이므로 $t$에서의 값이 $u(t) - \mu t$인 함수는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이고, $0 \le t$이면 $u(t) \ge y_0 + \mu t$이다. $0 \le t_1$이고 $0 < y_0 + \mu t_1$인 $t_1$을 잡고 $\kappa = 1$로 둔다. $t_1 \le t$이면 $0 < u(t)$이고 $u'(t) \ge u(t)^2$이다.

$t_1 \le t$에서 $v(t) = 1/u(t)$라 하면 $0 < v(t)$이고, 역수의 미분법에 의해 $v'(t) = -u'(t)/u(t)^2 \le -\kappa$이다. $v(t) + \kappa t$는 단조감소이므로
$$
v(t) \le v(t_1) - \kappa(t - t_1)
$$
이다. $t = t_1 + v(t_1)/\kappa$이면 오른쪽 변이 $0$이어서 $0 < v(t)$와 어긋난다. 따라서 $I_{y_0}$은 위로 유계이다. $J = \mathbb{R}$은 위로 유계가 아니므로 단조 (3)의 (iii)에 의해 $u^+_{y_0}$은 $\omega_{y_0}$에서 $\infty$로 발산한다.

**(2)의 (i)** $g(y) = -y(y - \mu) = -(y - m)(y - p)$이다. 평형점은 $m$과 $p$이고, $m < y < p$이면 $0 < g(y)$, $y < m$이거나 $p < y$이면 $g(y) < 0$이다. 단조 (5)를 $c = p$, $r = p - m$에 쓰면 $p$는 점근 안정이고, 단조 (6)의 (i)을 $c = m$에 쓰면 $m$은 불안정이다. $m < y_0 < p$이면 $y_0$보다 큰 근은 $p$뿐이므로 단조 (2)에 의해, $p < y_0$이면 $y_0$보다 작은 근 가운데 가장 큰 것이 $p$이므로 단조 (4)의 (i)에 의해 $u_{y_0}$은 $p$로 수렴한다. $y_0 < m$이면 $y_0$보다 작은 근이 없고 $\mathbb{R}$은 아래로 유계가 아니므로 단조 (4)의 (ii)에 의해 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다. $0 < \mu$이면 $m = 0$, $p = \mu$이고, $\mu < 0$이면 $m = \mu$, $p = 0$이다.

**(2)의 (ii)** $g(y) = -y^2$이므로 평형점은 $0$뿐이고 $y \ne 0$이면 $g(y) < 0$이다. 단조 (6)의 (ii)에 의해 $0$은 불안정이다. $0 < y_0$이면 단조 (4)의 (i)에 의해 $u_{y_0}$은 $0$으로 수렴하고, $y_0 < 0$이면 단조 (4)의 (ii)에 의해 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다.

**(3)의 (i)** $g(y) = -y(y^2 - \mu)$이고, $\mu \le 0$이고 $y \ne 0$이면 $0 < y^2 - \mu$이다. 따라서 평형점은 $0$뿐이고, $y < 0$이면 $0 < g(y)$, $0 < y$이면 $g(y) < 0$이다. $y_0 \ne 0$이라 하자. 단조 (5)를 $c = 0$, $r = |y_0| + 1$에 쓰면 $0$은 점근 안정이고 $u_{y_0}$은 $0$으로 수렴한다.

**(3)의 (ii)** $b = \sqrt{\mu}$라 하면 $0 < b$이고 $g(y) = -y(y - b)(y + b)$이다. 평형점은 $0$, $b$, $-b$이고, $y < -b$이거나 $0 < y < b$이면 $0 < g(y)$, $-b < y < 0$이거나 $b < y$이면 $g(y) < 0$이다. 단조 (6)의 (i)에 의해 $0$은 불안정이고, 단조 (5)를 $c = b$와 $c = -b$, $r = b$에 쓰면 $b$와 $-b$는 점근 안정이다. $0 < y_0 < b$이면 단조 (2)에 의해, $b < y_0$이면 단조 (4)의 (i)에 의해 $u_{y_0}$은 $b$로 수렴한다. $y_0 < -b$이면 단조 (2)에 의해, $-b < y_0 < 0$이면 단조 (4)의 (i)에 의해 $-b$로 수렴한다.

**(4)** (1)에서 $g'(y) = 2y$이므로 $g'(-a) = -2a < 0 < 2a = g'(a)$이다. $0 < \mu$이면 평형점이 없다. (2)에서 $g'(y) = \mu - 2y$이므로 $g'(0) = \mu$, $g'(\mu) = -\mu$이다. (3)에서 $g'(y) = \mu - 3y^2$이므로 $g'(0) = \mu$이고, $0 < \mu$이면 $g'(b) = g'(-b) = -2\mu$이다. $\mu \ne 0$이면 이 값들은 $0$이 아니다. $g'(c) < 0$이면 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (3)에 의해 $c$는 점근 안정이고, $0 < g'(c)$이면 [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (4)에 의해 불안정이다. 점근 안정이면서 불안정일 수는 없으므로 두 역도 성립한다. $\mu = 0$이면 세 $g$ 모두 $g(0) = 0$이고 $g'(0) = 0$이다.
:::

## 예시와 반례

:::example[일정하게 덜어 내는 로지스틱 방정식]
$h$가 실수이고 $g(y) = y(2 - y) - h$라 합시다. [[stability-examples|안정성의 예]]의 (1)의 방정식에서 늘 $h$의 빠르기로 덜어 내는 것입니다. $g(y) = (1 - h) - (y - 1)^2$이므로, $y$가 해이면 $z = 1 - y$는 $z' = (h - 1) + z^2$을 만족합니다. (1)에서 $\mu = h - 1$인 방정식입니다.

$h < 1$이면 평형점은 $1 + \sqrt{1 - h}$와 $1 - \sqrt{1 - h}$이고, $z$에서 작은 쪽이던 앞의 것이 점근 안정입니다. $h = 3/4$이면 $3/2$과 $1/2$이고, $1/2$보다 큰 데서 출발한 해는 $3/2$로 갑니다. $h = 1$이면 평형점은 $1$ 하나이고 불안정입니다. $1 < h$이면 평형점이 없고, 어디서 출발하든 해는 유한한 시각에 $-\infty$로 발산합니다. 덜어 내는 빠르기를 $1$ 위로 조금만 올려도 $1$ 근처에 있던 값이 버티지 못합니다.
:::

:::counterexample[도함수가 0 이 되어도 평형점의 개수가 그대로인 방정식]
$g(y) = \mu + y^3$이라 합시다. $y^3$은 순증가이고 모든 실수를 값으로 가지므로 평형점은 어느 $\mu$에서나 정확히 하나입니다. $g$는 평형점의 오른쪽에서 양수이므로 그 평형점은 언제나 불안정입니다. $\mu = 0$일 때 평형점 $0$에서 $g'(0) = 0$이지만 개수도 안정성도 바뀌지 않습니다. 세 방정식에서는 그림이 바뀌는 자리에서 $g'(c) = 0$이었지만, 거꾸로 $g'(c) = 0$이라고 해서 그림이 바뀌는 것은 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $\mu = 1/4$이고 $y_0 = 1/10$이면 해는 어디로 가는가? $\mu = -1/4$이면 어떤가?]
$\mu = 1/4$이면 $\sqrt{\mu} = 1/2$이고 $0 < 1/10 < 1/2$이므로 해는 순증가하면서 $1/2$로 수렴합니다. $\mu = -1/4$이면 순감소하면서 $0$으로 수렴합니다. $y_0 = 0$이면 두 경우 모두 $0$에 머뭅니다. $0$이 불안정이어도 $0$에서 정확히 출발한 해는 움직이지 않습니다.
:::

:::check[$y' = \mu y + y^3$에서는 $\mu$가 $0$을 지날 때 무슨 일이 일어나는가?]
$g(y) = y(\mu + y^2)$입니다. $\mu < 0$이면 $a = \sqrt{-\mu}$에 대하여 평형점은 $0$, $a$, $-a$이고, $0 < y < a$에서 $g(y) < 0$, $-a < y < 0$에서 $0 < g(y)$이므로 $0$은 점근 안정입니다. $a < y$에서 $0 < g(y)$이고 $y < -a$에서 $g(y) < 0$이므로 $a$와 $-a$는 불안정입니다. $0 \le \mu$이면 평형점은 $0$뿐이고 불안정입니다. $\mu$가 커지며 $0$에 다가갈 때 불안정한 두 평형점이 $0$으로 모여들고, $\mu = 0$이 되면 $0$의 점근 안정이 사라집니다. (3)과 달리 옮겨 갈 점근 안정인 평형점이 가까이에 없습니다.
:::

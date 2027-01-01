---
title: 진자의 방정식
title_en: The Pendulum Equation
aliases: [진자, 수학적 진자, 마찰이 있는 진자, 분리선, mathematical pendulum, damped pendulum, separatrix]
kind: theorem
field: ordinary-differential-equations
msc: ["34C25", "34C37", "34D20"]
level: undergrad
proof: full
summary: "방정식 y″ = −sin y 의 모든 해를 에너지로 나누어 읽는다. 에너지가 2보다 작으면 왔다 갔다 하는 주기해, 2보다 크면 한 방향으로 끝없이 도는 해, 2이면 꼭대기로 다가가지만 닿지 않는 해이고, 마찰을 더하면 에너지가 2보다 작은 해가 모두 맨 아래로 수렴한다."
requires: [set, subset, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, interval, derivative, derivative-and-monotonicity, intermediate-value-theorem, second-derivative-test, limit-at-infinity, limits-of-monotone-functions, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, real-function-space, norm-in-inner-product-space, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, omega-limit-set, planar-equilibrium-types, newtonian-equation-and-energy]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, 식 (6.48) (pp.204–205), Problem 6.22 (p.206), Problem 6.26 (p.207); 9.2절 Stable and unstable manifolds, Problem 9.4, 9.7 (p.261)"
    checked: original
    note: "퍼텐셜 1 − cos(x) 를 쓰고 에너지 E 가 0 < E < 2, E = 2, E > 2 인 세 경우로 나누는 것이 같다. 출처는 x 를 2π 를 법으로 보고 준위집합의 모양으로 말한다. E < 2 이면 준위집합이 원과 위상동형이고, E = 2 이면 평형점과 닫히지 않은 두 궤도이고 separatrix 라 하며, E > 2 이면 x 를 2π 를 법으로 볼 때 닫힌 궤도라고 한다. 이 항목은 x 를 실수 그대로 두므로 마지막 경우를 (3)처럼 적는다. Problem 6.22 는 E = 2 일 때 x = 0 에서 x = π 까지 걸리는 시간을 묻고, 확인 질문 '에너지가 $2$이고 $(0, 2)$에서 출발한 해는 유한한 시각에 $(\\pi, 0)$에 이르는가?'와 겹친다. Problem 6.26 은 마찰이 있을 때 에너지로 (0, 0)이 점근 안정임을 보이라고 하고, (5)와 겹친다. Problem 9.4 는 같은 방정식의 원점에서의 선형화와 안정성을 묻고, Problem 9.7 은 선형화로 평형점의 안정성을 정하고 두 평형점을 잇는 궤도를 찾으라고 한다. (2)와 (4)이다."
  - ref: lebl-diffyqs
    loc: "8.2.5 소절 Exercises, Exercise 8.2.2 (p.363); 8.3.1 소절 Pendulum (pp.364–367); 8.3.3 소절 Exercises, Exercise 8.3.1, 8.3.4 (p.371), Exercise 8.3.5, 8.3.101 (p.372)"
    checked: original
    note: "길이와 중력 상수가 든 꼴 θ″ + (g/L)sin θ = 0 을 다룬다. g/L = 1 이면 이 항목의 방정식이다. 해를 따라 변하지 않는 양으로 ω²/2 − (g/L)cos θ 를 든다(p.365). g/L = 1 이면 이 항목의 에너지에서 1 을 뺀 것이다. 야코비 행렬로 짝수 배의 평형점은 안정한 중심점, 홀수 배의 평형점은 불안정한 안장점이라고 하고, 주기를 이상적분으로 쓴 뒤 처음 각이 π 에 가까워지면 주기가 끝없이 커진다고 적는다. '흔들리는 폭과 주기'는 이 말을 수로 본 것이다. Exercise 8.3.5 는 맨 아래에서 준 속도가 얼마보다 크면 계속 도는지, 정확히 그 속도이면 어떻게 되는지를 묻고, (3)과 (4)의 경우이다. Exercise 8.3.4 는 한 바퀴 도는 시간을 적분으로 쓰라고 하고, (3)의 T 에 해당한다. Exercise 8.3.1 과 8.3.101 은 마찰이 작을 때와 클 때 평형점을 분류하라고 한다. Exercise 8.2.2 의 b)는 θ″ + sin θ = 0 의 평형점을 찾아 분류하는 문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]에서 $P = \mathbb{R}$, $W(s) = 1 - \cos s$로 둔 방정식 $y'' = -\sin y$를 **진자의 방정식**(pendulum equation)이라 한다. $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
f(x) &= (x_2,\ -\sin x_1), \\
E(x) &= \tfrac{1}{2}x_2^2 + 1 - \cos x_1
\end{aligned}
$$
이다. $x' = f(x)$의 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 안정, 점근 안정, 불안정, "$t$가 $\infty$로 갈 때 수렴한다"는 말은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이고, 궤도와 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다. $E$는 해를 따라 변하지 않는다. 다음이 성립한다.

1. (모든 시각과 대칭) 모든 $x$에서 $I_x = \mathbb{R}$이다. $m$이 정수이면 모든 $t$에서 $\varphi_{x + (2\pi m, 0)}(t) = \varphi_x(t) + (2\pi m, 0)$이고, $\varphi_{-x}(t) = -\varphi_x(t)$이다.
2. (평형점) 평형점은 정수 $m$에 대한 $(m\pi, 0)$ 전체이다. $m$이 짝수이면 $(m\pi, 0)$은 안정이지만 점근 안정이 아니고, $m$이 홀수이면 안장형이고 불안정이다.
3. (에너지가 $2$가 아닐 때) $c = E(x)$라 하자.
   - (i) $0 < c < 2$이고 $-\pi < x_1 < \pi$이면 $\varphi_x$는 주기해이고, 그 궤도는 $\{z \in \mathbb{R}^2 : -\pi < z_1 < \pi,\ E(z) = c\}$이다.
   - (ii) $2 < c$이고 $0 < x_2$라 하고 $\varphi_x = (u, v)$로 쓰자. 모든 $t$에서 $v(t) \ge \sqrt{2(c - 2)}$이고 $u : \mathbb{R} \to \mathbb{R}$는 순증가인 전단사이다. 또 양수 $T$가 있어 모든 $t$에서 $u(t + T) = u(t) + 2\pi$이고 $v(t + T) = v(t)$이다.
4. (에너지가 $2$일 때) $E(x) = 2$, $-\pi < x_1 < \pi$, $0 < x_2$라 하고 $\varphi_x = (u, v)$로 쓰자. 모든 $t$에서 $-\pi < u(t) < \pi$이고
   $$
   v(t) = 2\cos\frac{u(t)}{2} > 0
   $$
   이다. $u$는 순증가이고, $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $(\pi, 0)$으로 수렴하며, $u$와 $v$는 $-\infty$에서 각각 $-\pi$와 $0$으로 수렴한다.
5. (마찰) $k$가 양수이고 $\tilde{f}(x) = (x_2,\ -\sin x_1 - kx_2)$라 하자. $(0, 0)$은 $x' = \tilde{f}(x)$의 점근 안정인 평형점이고, $-\pi < x_1 < \pi$이고 $E(x) < 2$인 모든 $x$에서 출발한 이 방정식의 최대 해는 $t$가 $\infty$로 갈 때 $(0, 0)$으로 수렴한다.
:::

:::english
$\cos$ and $\sin$ are those of the entry on cosine and sine, and $\pi$ is that of its entry. The equation $y'' = -\sin y$, obtained from the entry on Newton's equation in one variable and energy by taking $P = \mathbb{R}$ and $W(s) = 1 - \cos s$, is called the **pendulum equation**. For $x \in \mathbb{R}^2$ we have
$$
\begin{aligned}
f(x) &= (x_2,\ -\sin x_1), \\
E(x) &= \tfrac{1}{2}x_2^2 + 1 - \cos x_1.
\end{aligned}
$$
The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ of $x' = f(x)$, equilibrium points, stability, asymptotic stability, instability and the phrase "converges as $t$ tends to $\infty$" are those of the entry on equilibrium points and asymptotic stability, and orbits and periodic solutions are those of the entry on orbits and periodic solutions. $E$ does not change along solutions. Then the following hold.

1. (All times, and symmetry) $I_x = \mathbb{R}$ for every $x$. If $m$ is an integer, then $\varphi_{x + (2\pi m, 0)}(t) = \varphi_x(t) + (2\pi m, 0)$ for all $t$, and $\varphi_{-x}(t) = -\varphi_x(t)$.
2. (Equilibrium points) The equilibrium points are exactly the points $(m\pi, 0)$ with $m$ an integer. If $m$ is even, $(m\pi, 0)$ is stable but not asymptotically stable; if $m$ is odd, it is a saddle and is unstable.
3. (When the energy is not $2$) Let $c = E(x)$.
   - (i) If $0 < c < 2$ and $-\pi < x_1 < \pi$, then $\varphi_x$ is a periodic solution and its orbit is $\{z \in \mathbb{R}^2 : -\pi < z_1 < \pi,\ E(z) = c\}$.
   - (ii) Let $2 < c$ and $0 < x_2$, and write $\varphi_x = (u, v)$. Then $v(t) \ge \sqrt{2(c - 2)}$ for all $t$, and $u : \mathbb{R} \to \mathbb{R}$ is a strictly increasing bijection. Moreover there is a positive $T$ such that $u(t + T) = u(t) + 2\pi$ and $v(t + T) = v(t)$ for all $t$.
4. (When the energy is $2$) Let $E(x) = 2$, $-\pi < x_1 < \pi$ and $0 < x_2$, and write $\varphi_x = (u, v)$. Then for all $t$ we have $-\pi < u(t) < \pi$ and
   $$
   v(t) = 2\cos\frac{u(t)}{2} > 0.
   $$
   $u$ is strictly increasing, $\varphi_x(t)$ converges to $(\pi, 0)$ as $t$ tends to $\infty$, and $u$ and $v$ converge at $-\infty$ to $-\pi$ and $0$ respectively.
5. (Friction) Let $k$ be positive and $\tilde{f}(x) = (x_2,\ -\sin x_1 - kx_2)$. Then $(0, 0)$ is an asymptotically stable equilibrium point of $x' = \tilde{f}(x)$, and for every $x$ with $-\pi < x_1 < \pi$ and $E(x) < 2$, the maximal solution of this equation starting at $x$ converges to $(0, 0)$ as $t$ tends to $\infty$.
:::

## 직관

단단하고 가벼운 막대 끝에 추를 매달고, 막대가 똑바로 아래로 늘어진 자리에서 잰 각을 $y$라 하면, 단위를 알맞게 잡을 때 $y'' = -\sin y$를 얻습니다. $x_1$은 각이고 $x_2$는 각이 변하는 빠르기입니다. 각을 실수로 두었으므로 $x_1$과 $x_1 + 2\pi$는 같은 자리를 가리키지만 다른 값입니다. 한 바퀴 돌 때마다 $x_1$이 $2\pi$씩 커집니다.

퍼텐셜 $1 - \cos x_1$은 맨 아래에서 $0$이고 맨 위에서 $2$입니다. 그래서 $2$가 갈림길입니다. 에너지가 $2$보다 작으면 꼭대기에 오를 수 없어 왔다 갔다 하고, $2$보다 크면 꼭대기를 지나고도 빠르기가 남아 같은 방향으로 계속 돕니다. 정확히 $2$이면 꼭대기로 다가가면서 점점 느려집니다. 꼭대기는 평형점이므로 유한한 시각에 거기에 닿을 수는 없습니다. (3)과 (4)에 적지 않은 자리, 곧 $x_1$이 다른 범위에 있거나 $x_2$가 음수인 점에서 출발한 해는 (1)의 두 대칭으로 옮겨 읽습니다.

작은 각에서 $\sin y$를 $y$로 바꾼 $y'' = -y$는 처음 자리와 상관없이 주기가 $2\pi$입니다. 이 어림은 (3)의 (i)의 해와 비슷한 모습을 주지만, 꼭대기를 넘는 해나 꼭대기로 다가가는 해는 보여 주지 못합니다.

:::figure{name="pendulum-equation" alt="위 그림은 가로축이 각, 세로축이 각속도인 평면이다. 회색 에너지 준위선과 점선 분리선 위에, 각이 0이고 각속도가 1.4인 점에서 출발한 파란 닫힌 궤도가 원점을 돈다. 아래 그림의 진자는 맨 아래에서 양쪽으로 같은 각만큼 흔들린다."}
$(0, b)$에서 출발한 해입니다. 회색 선은 마찰이 없을 때의 에너지 $E$의 준위선이고, 점선은 에너지가 $2$인 준위선입니다. 마찰 $k$를 $0$으로 두고 $b$를 $2$의 앞뒤로 움직이면 닫힌 궤도가 점선을 거쳐 한 방향으로 도는 해로 바뀝니다. $k$를 키우면 점선 안쪽의 해는 $(0, 0)$으로 감겨 듭니다.
:::

## 증명

:::idea
(3)의 (i)과 (5)는 앞 항목의 퍼텐셜 우물을 $p = 0$, $p_\pm = \pm\pi$로 쓴 것이다. 나머지는 에너지의 식에서 $v^2$을 $u$로 써서 $v$의 부호가 변하지 않음을 보이고, $u$가 단조라는 것에서 끌어낸다.
:::

:::hint
$E(\varphi_x(t)) = c$를 $v(t)^2$에 관해 풀어라. $2 < c$일 때 $v(t)^2$은 얼마 이상인가?
:::

:::hint
(4)에서 $u$는 순증가이고 유계이므로 극한이 있다. 해가 한 점으로 수렴하면 그 점은 어떤 점인가?
:::

:::proof
$W(s) = 1 - \cos s$이면 $W'(s) = \sin s$, $W''(s) = \cos s$이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)). $W''$은 연속이므로 앞 항목을 쓸 수 있고, 그 (1)에 의해 $E$는 제일적분이다.

*$0 < s < \pi$이면 $0 < \sin s$이다.* [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin$은 $0$과 $\pi$ 사이에서 $0$이 되지 않고 $\sin(\pi/2) = 1$이므로 [[intermediate-value-theorem|사잇값 정리]]에서 나온다. $\sin(-s) = -\sin s$이므로 $0 < |s| < \pi$이면
$$
0 < sW'(s)
$$
이다. 또 $W(0) = 0$이고 $W(\pi) = W(-\pi) = 2$이다.

**(1)** $|\sin x_1| \le 1$이므로 $\lVert f(x) \rVert \le |x_2| + 1 \le 1 + \lVert x \rVert$이고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (5)의 (iii)에 의해 $I_x = \mathbb{R}$이다. $\sin(s + 2\pi m) = \sin s$이고 $\sin(-s) = -\sin s$이므로 $f(z + (2\pi m, 0)) = f(z)$이고 $f(-z) = -f(z)$이다. 따라서 $t$에서의 값이 $\varphi_x(t) + (2\pi m, 0)$인 곡선과 $-\varphi_x(t)$인 곡선은 해이고, 같은 항목의 (8)의 (i)을 $t_1 = 0$으로 쓰면 등식을 얻는다.

**(2)** 앞 항목의 (1)에 의해 평형점은 $x_2 = 0$이고 $\sin x_1 = 0$인 점이고, 삼각함수의 주기성의 (5)에 의해 $x_1 \in \pi\mathbb{Z}$이다. $W''(m\pi) = \cos m\pi$는 $m$이 짝수이면 $1$, 홀수이면 $-1$이다. $m$이 짝수이면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $W$는 $m\pi$에서 엄격한 극소이므로 앞 항목의 (2)의 (i)에 의해 안정이고, (ii)에 의해 점근 안정이 아니다. $m$이 홀수이면 그 (iii)에 의해 안장형이고 불안정이다.

**(3)** (i) 앞 항목의 (3)에서 $p = 0$, $p_- = -\pi$, $p_+ = \pi$로 둔 것이다.

(ii) $E(\varphi_x(t)) = c$이고 $\cos u(t) \ge -1$이므로
$$
\begin{aligned}
v(t)^2 &= 2(c - 1 + \cos u(t)) \\
&\ge 2(c - 2) > 0
\end{aligned}
$$
이다. $v$는 연속이고 $0$이 되지 않으며 $v(0) = x_2 > 0$이므로 사잇값 정리에 의해 늘 양수이고, $v(t) \ge \sqrt{2(c - 2)}$이다. $r = \sqrt{2(c - 2)}$라 하면 $u' = v \ge r$이므로 $u$는 순증가이고 $u(t) - rt$는 단조증가이다. 따라서 $u$는 위로도 아래로도 유계가 아니고, 사잇값 정리에 의해 전사이다.

$u(T) = x_1 + 2\pi$인 $T$를 잡으면 $u$가 순증가이므로 $0 < T$이다. $\cos u(T) = \cos x_1$이므로 $v(T)^2 = x_2^2$이고, 둘 다 양수이므로 $v(T) = x_2$이다. 곧 $\varphi_x(T) = x + (2\pi, 0)$이다. 흐름의 (2)와 (1)에 의해
$$
\begin{aligned}
\varphi_x(t + T) &= \varphi_{x + (2\pi, 0)}(t) \\
&= \varphi_x(t) + (2\pi, 0)
\end{aligned}
$$
이다.

**(4)** $x_2 > 0$이므로 $x$는 평형점이 아니다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $1 + \cos u = 2(\cos(u/2))^2$이므로
$$
\begin{aligned}
v(t)^2 &= 2(1 + \cos u(t)) \\
&= 4\Bigl(\cos\frac{u(t)}{2}\Bigr)^2
\end{aligned}
$$
이다. $v(t) = 0$이면 $\cos u(t) = -1$이고 $\sin u(t) = 0$이므로 $\varphi_x(t)$는 평형점인데, [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 그럴 수 없다. $v$는 연속이고 $v(0) > 0$이므로 늘 양수이다. $u(t) = \pi$이거나 $u(t) = -\pi$이면 위의 식에서 $v(t) = 0$이므로 그런 $t$는 없고, $-\pi < u(0) < \pi$이므로 사잇값 정리에 의해 늘 $-\pi < u(t) < \pi$이다. 이때 $|u(t)/2| < \pi/2$이므로 $\cos(u(t)/2) > 0$이고 $v(t) = 2\cos(u(t)/2)$이다.

$u' = v > 0$이므로 $u$는 순증가이고 유계이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $u$는 $\infty$에서 어떤 실수 $\ell$로 수렴하고 $-\pi < \ell \le \pi$이다. 코사인과 사인의 도함수의 (3)에 의해
$$
\begin{aligned}
&\Bigl| v(t) - 2\cos\frac{\ell}{2} \Bigr| \\
&\quad \le |u(t) - \ell|
\end{aligned}
$$
이므로 $\varphi_x(t)$는 $q = (\ell,\ 2\cos(\ell/2))$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $q$는 평형점이고 $\cos(\ell/2) = 0$이다. $-\pi/2 < \ell/2 \le \pi/2$이므로 $\ell = \pi$이고 $q = (\pi, 0)$이다.

$t$에서의 값이 $(-u(-t),\ v(-t))$인 곡선을 $(w, z)$라 하면 $w'(t) = u'(-t) = z(t)$이고
$$
\begin{aligned}
z'(t) &= -v'(-t) = \sin u(-t) \\
&= -\sin w(t)
\end{aligned}
$$
이므로 해이다. $t = 0$에서의 값 $(-x_1, x_2)$도 (4)의 가정을 만족하므로 $w$와 $z$는 $\infty$에서 $\pi$와 $0$으로 수렴한다. 곧 $u$와 $v$는 $-\infty$에서 $-\pi$와 $0$으로 수렴한다.

**(5)** $-\pi < x_1 < \pi$이고 $E(x) < 2$라 하자. $E(x) \le c$이고 $0 < c < 2$인 $c$를 잡으면 $W(0) < c$이고 $c < W(\pm\pi)$이므로, 앞 항목의 (4)의 (ii)에서 $p = 0$, $p_\pm = \pm\pi$로 두어 수렴을 얻는다. $W$는 $0$에서 엄격한 극소이고 $0 < |s| < \pi$에서 $W'(s) \ne 0$이므로 같은 (4)의 (iii)에 의해 $(0, 0)$은 점근 안정이다.
:::

## 예시와 반례

:::example[흔들리는 폭과 주기]
$(a, 0)$에서 출발한 해, 곧 각 $a$까지 들어 올려 가만히 놓은 진자를 봅시다. $0 < a < \pi$이면 에너지는 $1 - \cos a$이고 $2$보다 작으므로 해는 주기해입니다. 가장 작은 주기를 수치로 계산하면 $a = 0.5$일 때 약 $6.38$, $a = 1.5$일 때 약 $7.30$, $a = 3$일 때 약 $16.16$입니다. 폭이 작을 때는 $y'' = -y$의 주기 $2\pi \approx 6.28$에 가깝고, 꼭대기 가까이에서 놓으면 훨씬 길어집니다.
:::

:::example[맨 아래에서 밀어 준 진자]
$(0, b)$에서 출발하면 에너지는 $b^2/2$입니다. $0 < b < 2$이면 $b^2/2 < 2$이므로 왔다 갔다 하는 주기해이고, $b = 2$이면 꼭대기로 다가가는 해이고, $b > 2$이면 끝없이 도는 해입니다. $b = 2$에서 $b$를 아무리 조금 바꾸어도 먼 뒤의 모습은 전혀 달라집니다.
:::

:::counterexample[에너지가 $2$인 마찰 있는 진자]
(5)에서 $E(x) < 2$를 $E(x) \le 2$로, 각의 범위를 $-\pi < x_1 \le \pi$로 넓히면 결론이 성립하지 않습니다. $x = (\pi, 0)$은 에너지가 $2$인 평형점이라서, 마찰이 있어도 거기서 출발한 해는 $(0, 0)$으로 가지 않고 그 자리에 머뭅니다.
:::

:::counterexample[각을 실수로 볼 때의 도는 해]
(3)의 (ii)의 해는 $T$마다 같은 자리, 같은 빠르기로 돌아오지만 $\varphi_x(t + T) = \varphi_x(t) + (2\pi, 0)$이므로 이 항목의 뜻의 주기해가 아닙니다. 첫째 좌표가 순증가이기 때문입니다. 각을 $2\pi$의 정수배만큼 다른 것끼리 같다고 보면 이 해도 닫힌 궤도를 돕니다.
:::

## 확인 질문

:::check[에너지가 $2$이고 $(0, 2)$에서 출발한 해는 유한한 시각에 $(\pi, 0)$에 이르는가?]
이르지 않습니다. $(\pi, 0)$은 평형점이고, 평형점이 아닌 점에서 출발한 해는 어느 시각에도 평형점에 닿지 않습니다. (4)는 $t$가 $\infty$로 갈 때 얼마든지 가까워진다는 말입니다.
:::

:::check[$k$가 양수이고 $E(x) < 2$이면, $x_1$이 $-\pi$와 $\pi$ 사이에 있지 않더라도 $x$에서 출발한 마찰 있는 진자의 해는 수렴하는가?]
수렴합니다. $E(x) < 2$이면 $\cos x_1 \ne -1$이므로 $x_1$은 $\pi$의 홀수 배가 아닙니다. 따라서 $-\pi < x_1 - 2\pi m < \pi$인 정수 $m$이 있습니다. $\tilde{f}$도 첫째 좌표를 $2\pi m$만큼 옮기는 것에 대하여 변하지 않으므로, 해는 (5)에 의해 $(2\pi m, 0)$으로 수렴합니다. 어느 평형점으로 가는지는 $x_1$이 정합니다.
:::

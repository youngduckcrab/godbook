---
title: 극소점을 도는 주기해
title_en: Periodic Solutions around a Minimum
aliases: [우물 보조정리, 분리된 해밀토니안의 닫힌 준위 곡선, 닫힌 궤도의 판정, potential well lemma, closed level curves, closed orbits around a minimum]
kind: lemma
field: ordinary-differential-equations
msc: ["34C25", "37J46"]
level: undergrad
proof: full
summary: "두 좌표의 함수를 하나씩 더한 꼴의 함수가 원점에서 가장 작고 원점에서 멀어질수록 커지면, 그 함수가 정하는 방정식의 해는 원점 둘레를 한 바퀴 돌아 제자리로 온다는 보조정리이다. 준위집합이 콤팩트라는 것과 도는 빠르기가 양수 아래로 떨어지지 않는다는 것으로 증명하고, 궤도가 준위집합 전체임을 보인다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, square-root-exists, derivative, higher-derivative, derivative-and-monotonicity, intermediate-value-theorem, oriented-integral, fundamental-theorem-of-calculus-second-form, exponential-function, complex-number, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, unit-circle-parametrization, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, continuous-map, continuity-of-maps-into-rn, compact-space, heine-borel-in-rn, curves-and-mean-value-inequality, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, derivative-along-solutions]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension (p.205), Problem 6.23 (p.206); 7.1절 Examples from ecology, Theorem 7.1과 그 앞 문단 (p.210); 8.4절 Completely integrable Hamiltonian systems (p.244)"
    checked: original
    note: "출처는 이 보조정리가 쓰이는 두 방정식에서 준위집합의 모양으로 말한다. p.205 는 진자에서 0 < E < 2 인 준위집합이 원과 위상동형이고 평형점을 품지 않으므로 'it is a regular periodic orbit' 라고 하고, p.210 은 f(x) = x − 1 − log(x) 가 볼록하고 양쪽에서 ∞ 로 가므로 'the level sets are compact and each orbit is periodic surrounding the fixed point (1, 1)' 이라고 한다. p.244 는 U 의 극소점이 에너지로 정해지는 주기 궤도로 둘러싸인다고 적고 (8.71)에서 주기를 적분으로 쓴다. Problem 6.23 의 퍼텐셜 x²/2 − x³/3 은 둘째 확인 질문의 F 와 같다. 두 함수의 합으로 쓴 이 항목의 진술과, 도는 각을 적분으로 정해 한 바퀴를 찾는 증명은 이 사이트가 썼다."
  - ref: lebl-diffyqs
    loc: "8.2.4 소절 Conservative equations, Example 8.2.4 (p.362); 8.2.5 소절 Exercises, Exercise 8.2.103 (p.363)"
    checked: original
    note: "Example 8.2.4 의 x″ + x − x² = 0 은 에너지가 y²/2 + x²/2 − x³/3 이고, 둘째 확인 질문의 두 함수와 같다. 출처는 원점 가까이의 궤적이 닫힌 곡선이라는 것을 식을 그려서 본다. Exercise 8.2.103 의 x″ + x³ = 0 은 선형화로 다룰 수 없는 평형점의 예이고, 두 함수를 모두 s⁴/4 로 둔 '크게 돌수록 짧은 주기'와 묻는 것이 비슷하다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$P$와 $Q$는 $0$을 품고 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고, 실함수 $F : P \to \mathbb{R}$와 $G : Q \to \mathbb{R}$는 $2$번 미분가능하며 이계도함수가 연속이다([[higher-derivative|고계 도함수]]). $F(0) = G(0) = 0$이고 다음이 성립한다고 하자.

- $s \ne 0$인 모든 $s \in P$에서 $0 < sF'(s)$이다.
- $s \ne 0$인 모든 $s \in Q$에서 $0 < sG'(s)$이다.

곧 $F$와 $G$의 도함수는 $0$의 오른쪽에서 양수이고 왼쪽에서 음수이다. $U = \{x \in \mathbb{R}^2 : x_1 \in P,\ x_2 \in Q\}$라 하고, $x \in U$에서
$$
\begin{aligned}
H(x) &= F(x_1) + G(x_2), \\
f(x) &= \bigl(-G'(x_2),\ F'(x_1)\bigr)
\end{aligned}
$$
로 정한다. $U$는 $\mathbb{R}^2$의 열린집합이고 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다(아래 증명). $x' = f(x)$의 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점은 그 항목의 것이고, 궤도, 주기, 주기해, 가장 작은 주기는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다.

$c$가 양수이고, $p_- < 0 < p_+$인 $p_-$, $p_+ \in P$와 $q_- < 0 < q_+$인 $q_-$, $q_+ \in Q$가 있어 네 수
$$
F(p_-),\ F(p_+),\ G(q_-),\ G(q_+)
$$
가 모두 $c$ 이상이라 하자. $S_c = \{x \in U : H(x) = c\}$로 둔다. 다음이 성립한다.

1. (준위집합) $0$은 $x' = f(x)$의 하나뿐인 평형점이고 $H$는 $U$에서 제일적분이다. $S_c$는 $0$을 품지 않는, 공집합이 아닌 콤팩트 불변집합이고, 모든 $x \in S_c$에서 $p_- \le x_1 \le p_+$이고 $q_- \le x_2 \le q_+$이다.
2. (주기해) 모든 $x \in S_c$에서 $I_x = \mathbb{R}$이고 $\varphi_x$는 주기해이며, $x$의 궤도는 $S_c$이다.
3. (한 바퀴) $x \in S_c$라 하고 실수 $t$에 대하여
   $$
   \Theta(t) = \int_0^t \kappa(\varphi_x(s))\,ds
   $$
   라 하자. 여기서 $y \in U$, $y \ne 0$에서
   $$
   \kappa(y) = \frac{y_1F'(y_1) + y_2G'(y_2)}{y_1^2 + y_2^2}
   $$
   이다. 그러면 $\Theta : \mathbb{R} \to \mathbb{R}$는 순증가인 전단사이고, 모든 실수 $t$에서 값이 양수인 함수 $g : \mathbb{R} \to \mathbb{R}$가 있어 $a = g(t)\cos\Theta(t)$, $b = g(t)\sin\Theta(t)$로 쓰면
   $$
   \varphi_x(t) = (ax_1 - bx_2,\ bx_1 + ax_2)
   $$
   이다. $\varphi_x$의 가장 작은 주기는 $\Theta(T) = 2\pi$인 하나뿐인 수 $T$이다.
4. (낮은 준위) 양수 $c_0$이 있어, $0 < c \le c_0$인 모든 $c$에서 위의 $p_-$, $p_+$, $q_-$, $q_+$가 있다. 또 양수 $\delta$가 있어, $0 < \lVert x \rVert < \delta$인 모든 $x \in \mathbb{R}^2$에서 $x \in U$이고 $\varphi_x$는 주기해이다.
:::

:::english
Let $P$ and $Q$ be intervals that contain $0$ and have neither a maximum nor a minimum, and let the real functions $F : P \to \mathbb{R}$ and $G : Q \to \mathbb{R}$ be twice differentiable with continuous second derivatives. Suppose that $F(0) = G(0) = 0$ and that the following hold.

- $0 < sF'(s)$ for every $s \in P$ with $s \ne 0$.
- $0 < sG'(s)$ for every $s \in Q$ with $s \ne 0$.

That is, the derivatives of $F$ and $G$ are positive to the right of $0$ and negative to the left of $0$. Let $U = \{x \in \mathbb{R}^2 : x_1 \in P,\ x_2 \in Q\}$, and for $x \in U$ put
$$
\begin{aligned}
H(x) &= F(x_1) + G(x_2), \\
f(x) &= \bigl(-G'(x_2),\ F'(x_1)\bigr).
\end{aligned}
$$
$U$ is an open subset of $\mathbb{R}^2$ and $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below). The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ of $x' = f(x)$ and equilibrium points are those of that entry; orbits, periods, periodic solutions and minimal periods are those of the entry on orbits and periodic solutions, invariant sets are those of the entry on invariant sets of an autonomous system, and first integrals are those of the entry on derivatives along solutions and first integrals.

Let $c$ be positive and suppose that there are $p_-$, $p_+ \in P$ with $p_- < 0 < p_+$ and $q_-$, $q_+ \in Q$ with $q_- < 0 < q_+$ such that the four numbers
$$
F(p_-),\ F(p_+),\ G(q_-),\ G(q_+)
$$
are all at least $c$. Put $S_c = \{x \in U : H(x) = c\}$. Then the following hold.

1. (Level set) $0$ is the only equilibrium point of $x' = f(x)$, and $H$ is a first integral on $U$. $S_c$ is a nonempty compact invariant set that does not contain $0$, and $p_- \le x_1 \le p_+$ and $q_- \le x_2 \le q_+$ for every $x \in S_c$.
2. (Periodic solutions) For every $x \in S_c$, $I_x = \mathbb{R}$, $\varphi_x$ is a periodic solution, and the orbit of $x$ is $S_c$.
3. (One turn) Let $x \in S_c$ and for real $t$ put
   $$
   \Theta(t) = \int_0^t \kappa(\varphi_x(s))\,ds.
   $$
   Here, for $y \in U$ with $y \ne 0$,
   $$
   \kappa(y) = \frac{y_1F'(y_1) + y_2G'(y_2)}{y_1^2 + y_2^2}.
   $$
   Then $\Theta : \mathbb{R} \to \mathbb{R}$ is a strictly increasing bijection, and there is a function $g : \mathbb{R} \to \mathbb{R}$ with positive values at all real $t$ such that, writing $a = g(t)\cos\Theta(t)$ and $b = g(t)\sin\Theta(t)$,
   $$
   \varphi_x(t) = (ax_1 - bx_2,\ bx_1 + ax_2).
   $$
   The minimal period of $\varphi_x$ is the unique number $T$ with $\Theta(T) = 2\pi$.
4. (Low levels) There is a positive $c_0$ such that $p_-$, $p_+$, $q_-$, $q_+$ as above exist for every $c$ with $0 < c \le c_0$. There is also a positive $\delta$ such that for every $x \in \mathbb{R}^2$ with $0 < \lVert x \rVert < \delta$ we have $x \in U$ and $\varphi_x$ is a periodic solution.
:::

## 직관

$H$의 그래프를 그릇으로 생각하면 원점이 바닥이고, 원점에서 어느 쪽으로 가도 올라갑니다. 해는 $H$의 값을 바꾸지 않으므로 그릇 안쪽 벽의 한 높이를 따라 움직입니다. $p_-$, $p_+$, $q_-$, $q_+$에 관한 조건은 높이 $c$에서 그릇의 벽이 네 방향 모두 끊기지 않고 서 있다는 말입니다. 벽이 $c$보다 낮은 방향이 있으면 해는 그쪽으로 빠져나갈 수 있습니다.

높이가 같은 점들이 닫힌 곡선을 이룬다는 것은 그림으로는 분명해 보입니다. 그러나 해가 그 곡선을 끝까지 돌아 처음 자리로 돌아온다는 것은 따로 증명해야 합니다. 도중에 점점 느려져 어느 점으로 다가가기만 할 수도 있기 때문입니다. $\kappa$는 원점에서 본 방향이 도는 빠르기입니다. $S_c$는 콤팩트이고 원점을 품지 않으므로 $\kappa$는 $S_c$에서 어떤 양수보다 작아지지 않습니다. 그래서 해는 멈추지 않고 시계 반대 방향으로 돌고, 유한한 시간 안에 한 바퀴를 채웁니다.

한 바퀴를 돈 해는 처음과 같은 방향에 있습니다. 그 방향의 반직선 위에서 $H$는 원점에서 멀어질수록 커지므로 높이가 $c$인 점은 하나뿐입니다. 따라서 해는 방향만이 아니라 자리까지 처음으로 돌아옵니다.

## 증명

:::idea
제일적분 $H$로 해를 콤팩트 집합 $S_c$에 가두고, 원점에서 본 각이 도는 빠르기 $\kappa$를 적분해 각의 함수 $\Theta$를 만든다. $\Theta$가 $2\pi$가 되는 시각에 해는 처음과 같은 반직선 위에 있고, 반직선 위에서 $H$가 순증가이므로 처음 자리에 있다.
:::

:::hint
$x \in S_c$에서 $p_+ < x_1$이면 $F(x_1)$과 $c$ 가운데 무엇이 더 큰가?
:::

:::hint
해 $(u, v)$에 대하여 $u' = \rho u - \kappa v$, $v' = \rho v + \kappa u$인 실수 $\rho$, $\kappa$를 구해 보라. 그런 다음 해를 각 $\Theta(t)$만큼 거꾸로 돌린 곡선을 미분하라.
:::

:::hint
$x$와 $\lambda x$가 모두 $S_c$에 들고 $0 < \lambda$이면, $s$에서의 값이 $H(sx)$인 함수를 $1$과 $\lambda$ 사이에서 미분하라.
:::

:::proof
**준비.** $P$와 $Q$는 최댓값도 최솟값도 없는 구간이므로 $\mathbb{R}$의 열린집합이고 좌표 함수는 연속이므로 $U$는 $\mathbb{R}^2$의 열린집합이다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $H$는 $2$번, $f$는 $1$번 연속미분가능하고
$$
\begin{aligned}
\partial_1 H(x) &= F'(x_1), \\
\partial_2 H(x) &= G'(x_2)
\end{aligned}
$$
이다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$는 평형점과 점근 안정의 가정을 만족한다.

$F'$은 연속이고 $0$의 오른쪽에서 양수, 왼쪽에서 음수이므로 $F'(0) = 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)와 $F$의 연속에 의해 $F$는 $P$의 $0$ 이상인 부분에서 순증가이고 $0$ 이하인 부분에서 순감소이다. $F(0) = 0$이므로 $s \ne 0$이면 $0 < F(s)$이다. $G$도 같다.

**(1)** $f(x) = 0$인 것은 $F'(x_1) = G'(x_2) = 0$일 때이고, 가정에 의해 이것은 $x = 0$일 때뿐이다. 또
$$
\begin{aligned}
H_f(x) &= F'(x_1)\bigl(-G'(x_2)\bigr) \\
&\quad + G'(x_2)F'(x_1) = 0
\end{aligned}
$$
이므로 $H$는 제일적분이고, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (4)의 (ii)에 의해($A = O = U$) $S_c$는 불변이다. $H(0) = 0 < c$이므로 $0 \notin S_c$이다. $F(0) < c \le F(p_+)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2), (3)에 의해 $F(s) = c$인 $s \in [0, p_+]$가 있고, $(s, 0) \in S_c$이다.

$x \in S_c$라 하자. $p_+ < x_1$이면 $c \le F(p_+) < F(x_1)$이고 $0 \le G(x_2)$이므로 $c < H(x)$가 되어 모순이다. 같은 방법으로 $x_1 < p_-$, $q_+ < x_2$, $x_2 < q_-$도 모순이다. 따라서 $S_c$는
$$
\begin{aligned}
B = \{&x \in \mathbb{R}^2 : p_- \le x_1 \le p_+, \\
&q_- \le x_2 \le q_+\}
\end{aligned}
$$
에 포함된다. $p_-$, $p_+ \in P$이고 $q_-$, $q_+ \in Q$이므로 $B \subseteq U$이다. $B$는 $\mathbb{R}^2$에서 닫힌 유계집합이고 $H$는 $B$에서 연속이므로 $S_c = \{x \in B : H(x) = c\}$도 $\mathbb{R}^2$에서 닫힌 유계집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $S_c$는 콤팩트이다.

**(3)의 앞부분.** $x \in S_c$라 하자. [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 $I_x = \mathbb{R}$이고 모든 실수 $t$에서 $\varphi_x(t) \in S_c$이다. $\varphi_x(t) = (u(t), v(t))$로 쓰면 $u' = -G'(v)$, $v' = F'(u)$이고 $u^2 + v^2$은 $0$이 되지 않는다. 다음 두 함수는 $\mathbb{R}$ 위의 연속함수이다.
$$
\rho = \frac{uu' + vv'}{u^2 + v^2}, \quad \mu = \frac{uv' - vu'}{u^2 + v^2}
$$
방정식을 넣으면 $\mu(t) = \kappa(\varphi_x(t))$이다. 분모를 없애 확인하면
$$
u' = \rho u - \mu v, \quad v' = \rho v + \mu u
$$
이다. $\Theta(t) = \int_0^t \mu$이고, $g(t) = \exp\bigl(\int_0^t \rho\bigr)$이라 하면 $g$의 값은 양수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\Theta' = \mu$이고 $g' = \rho g$이다. $C = \cos\Theta$, $S = \sin\Theta$로 줄여 쓰면 $C' = -\mu S$, $S' = \mu C$이다. 해를 거꾸로 돌린 두 함수
$$
\alpha = uC + vS, \quad \beta = -uS + vC
$$
를 미분하면
$$
\begin{aligned}
\alpha' &= (\rho u - \mu v)C + (\rho v + \mu u)S \\
&\quad - \mu uS + \mu vC = \rho\alpha, \\
\beta' &= -(\rho u - \mu v)S + (\rho v + \mu u)C \\
&\quad - \mu uC - \mu vS = \rho\beta
\end{aligned}
$$
이다. 따라서 $(\alpha/g)' = (\rho\alpha g - \alpha\rho g)/g^2 = 0$이고 $(\beta/g)' = 0$이다. $\Theta(0) = 0$, $g(0) = 1$이므로 $\alpha(0) = x_1$, $\beta(0) = x_2$이고, $\alpha = gx_1$, $\beta = gx_2$이다. $C^2 + S^2 = 1$이므로 $u = \alpha C - \beta S$, $v = \alpha S + \beta C$이고
$$
\begin{aligned}
u &= g(x_1C - x_2S), \\
v &= g(x_1S + x_2C)
\end{aligned}
$$
이다. 이것이 (3)의 식이다.

$\kappa$는 $S_c$에서 연속이고, $S_c$의 점은 $0$이 아니므로 가정에 의해 $\kappa$의 값은 양수이다. $S_c$는 공집합이 아닌 콤팩트 집합이므로 하이네–보렐 정리 항목의 (4)에 의해 $\kappa$는 $S_c$에서 최솟값 $m$을 갖고 $0 < m$이다. 모든 $t$에서 $\Theta'(t) \ge m$이므로 $\Theta$는 순증가이고, $\Theta(t) - mt$는 단조증가이다. $\Theta(0) = 0$이므로 $0 \le t$이면 $mt \le \Theta(t)$이고 $t \le 0$이면 $\Theta(t) \le mt$이다. 사잇값 정리에 의해 $\Theta$는 전사이고, 순증가이므로 전단사이다.

**반직선 위의 점.** $z \in S_c$, $0 < \lambda$이고 $\lambda z \in S_c$이면 $\lambda = 1$임을 보인다. $\lambda \ne 1$이라 하고 $1$과 $\lambda$를 두 끝으로 하는 닫힌구간을 $K$라 하자. $s \in K$이면 $sz_1$은 $z_1$과 $\lambda z_1$ 사이에 있으므로 구간 $P$에 들고, 같은 까닭으로 $sz_2 \in Q$이다. $h(s) = H(sz)$로 정한 $h : K \to \mathbb{R}$는 미분가능하고
$$
\begin{aligned}
sh'(s) &= sz_1F'(sz_1) \\
&\quad + sz_2G'(sz_2)
\end{aligned}
$$
이다. $s > 0$이고 $sz \ne 0$이므로 오른쪽은 양수이고 $0 < h'(s)$이다. $h$가 순증가이므로 $h(1) \ne h(\lambda)$인데 두 값은 모두 $c$이다. 모순이다.

**(2)와 (3)의 나머지.** $T$를 $\Theta(T) = 2\pi$인 하나뿐인 수라 하자. $\Theta(0) = 0$이고 $\Theta$는 순증가이므로 $0 < T$이다. $\cos 2\pi = 1$, $\sin 2\pi = 0$이므로 위의 식에서 $\varphi_x(T) = g(T)x$이다. $x$와 $g(T)x$가 모두 $S_c$에 들므로 $g(T) = 1$이고 $\varphi_x(T) = x$이다. $x$는 평형점이 아니므로 $\varphi_x$는 주기해이고 $T$는 그 주기이다.

$0 < t < T$이고 $\varphi_x(t) = x$라 하자. $C = \cos\Theta(t)$, $S = \sin\Theta(t)$라 하면
$$
\begin{aligned}
g(t)(x_1C - x_2S) &= x_1, \\
g(t)(x_1S + x_2C) &= x_2
\end{aligned}
$$
이다. 첫 식에 $x_1$, 둘째 식에 $x_2$를 곱해 더하면 $g(t)C = 1$이고, 둘째 식에 $x_1$을 곱한 것에서 첫 식에 $x_2$를 곱한 것을 빼면 $g(t)S = 0$이다($\lVert x \rVert^2 \ne 0$으로 나누었다). 따라서 $S = 0$이고 $C > 0$이며, $C^2 + S^2 = 1$이므로 $C = 1$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\Theta(t)$는 $2\pi$의 정수배인데 $0 < \Theta(t) < 2\pi$이므로 모순이다. 따라서 $T$는 가장 작은 주기이다.

$S_c$는 불변이므로 $x$의 궤도는 $S_c$에 포함된다. 거꾸로 $z \in S_c$라 하고
$$
\begin{aligned}
p &= \frac{x_1z_1 + x_2z_2}{\lVert x \rVert\,\lVert z \rVert}, \\
q &= \frac{x_1z_2 - x_2z_1}{\lVert x \rVert\,\lVert z \rVert}
\end{aligned}
$$
라 하자. 분자의 제곱의 합은 $(x_1^2 + x_2^2)(z_1^2 + z_2^2)$이므로 $p^2 + q^2 = 1$이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1), (4)와 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\cos\theta = p$, $\sin\theta = q$인 실수 $\theta$가 있다. $\Theta$는 전사이므로 $\Theta(t) = \theta$인 $t$가 있다. (3)의 식에 넣으면
$$
\begin{aligned}
x_1p - x_2q &= \frac{\lVert x \rVert}{\lVert z \rVert}\,z_1, \\
x_1q + x_2p &= \frac{\lVert x \rVert}{\lVert z \rVert}\,z_2
\end{aligned}
$$
이므로 $\varphi_x(t) = \lambda z$이고 $\lambda = g(t)\lVert x \rVert / \lVert z \rVert > 0$이다. $z$와 $\lambda z$가 모두 $S_c$에 들므로 $\lambda = 1$이고 $\varphi_x(t) = z$이다. 따라서 $x$의 궤도는 $S_c$이다.

**(4)** $P$와 $Q$에는 $0$보다 작은 원소와 큰 원소가 있다. $p_- < 0 < p_+$와 $q_- < 0 < q_+$를 하나씩 잡고, 양수 $F(p_-)$, $F(p_+)$, $G(q_-)$, $G(q_+)$ 가운데 가장 작은 것을 $c_0$이라 하면 첫 문장이 성립한다. $H$는 $0$에서 연속이고 $H(0) = 0$이며 $U$는 열린집합이므로, 양수 $\delta$가 있어 $\lVert x \rVert < \delta$이면 $x \in U$이고 $H(x) < c_0$이다. $0 < \lVert x \rVert < \delta$이면 $0 < H(x) < c_0$이므로 $c = H(x)$로 (2)를 쓴다.
:::

## 예시와 반례

:::example[원 위를 도는 해]
$P = Q = \mathbb{R}$이고 $F(s) = G(s) = s^2/2$이면 방정식은 $x_1' = -x_2$, $x_2' = x_1$입니다. $F$와 $G$는 양쪽으로 끝없이 커지므로 모든 양수 $c$에서 (1)–(3)이 성립하고, $S_c$는 반지름 $\sqrt{2c}$인 원입니다. $\kappa$는 늘 $1$이므로 $\Theta(t) = t$이고 가장 작은 주기는 모든 $c$에서 $2\pi$입니다.
:::

:::example[크게 돌수록 짧은 주기]
$F(s) = G(s) = s^4/4$이면 방정식은 $x_1' = -x_2^3$, $x_2' = x_1^3$이고, 역시 모든 양수 $c$에서 (2)가 성립합니다. $\lambda$가 양수이면 $t$에서의 값이 $\lambda\varphi_x(\lambda^2t)$인 곡선의 도함수는 $\lambda^3f(\varphi_x(\lambda^2t)) = f(\lambda\varphi_x(\lambda^2t))$이므로, 이 곡선은 $\lambda x$에서 출발한 해입니다. 따라서 $\varphi_x$의 가장 작은 주기가 $T$이면 $\varphi_{\lambda x}$의 가장 작은 주기는 $T/\lambda^2$입니다. 이 방정식은 원점에서 $f$의 편도함수가 모두 $0$이라서, 원점의 야코비 행렬만 보아서는 해가 도는지 알 수 없습니다.
:::

:::counterexample[벽이 준위보다 낮은 방향이 있는 방정식]
$P = Q = \mathbb{R}$, $F(s) = s^2/2$, $G(s) = 1 - 1/(1 + s^2)$라 합시다. $sG'(s) = 2s^2/(1 + s^2)^2$이므로 $F$와 $G$는 도함수의 부호 조건을 만족합니다. 그런데 $G$의 값은 늘 $1$보다 작으므로 $c = 2$에서는 $q_-$, $q_+$를 잡을 수 없습니다. $x = (2, 0)$에서 출발한 해 $(u, v)$는 $H = 2$를 지키므로 $u^2/2 = 2 - G(v) > 1$이고 $u$는 $0$이 되지 않습니다. $u(0) = 2$이므로 $u > \sqrt{2}$이고 $v' = u > \sqrt{2}$입니다. 둘째 좌표가 순증가이므로 이 해는 제자리로 돌아오지 않습니다.
:::

## 확인 질문

:::check[증명에서 $S_c$가 $0$을 품지 않는다는 것은 어디에 쓰였는가?]
$\kappa$가 $S_c$에서 정의되고 양수인 최솟값을 갖는다는 곳에 쓰였습니다. $c = 0$이면 $S_0 = \{0\}$이고, 그 위의 해는 평형점에 머무는 상수해입니다. 이때는 원점에서 본 방향이 없고 $\Theta$를 정할 수 없습니다.
:::

:::check[$F$와 $G$의 도함수에 관한 가정을 "$F$와 $G$가 $0$에서 엄격한 극소이다"로 약하게 바꾸어도 (2)가 성립하는가?]
성립하지 않습니다. $G(s) = s^2/2$이고 $F(s) = s^2/2 - s^3/3$이면 $F'(s) = s(1 - s)$이므로 $F$는 $0$에서 엄격한 극소이지만 $1 < s$에서 $sF'(s) < 0$입니다. $(1, 0)$은 원점이 아닌 평형점이고 $H(1, 0) = 1/6$이므로, 준위 $1/6$의 점에서 출발한 해가 모두 주기해인 것은 아닙니다. (4)처럼 원점 가까이만 보면, $P$를 $1$보다 작은 수들의 구간으로 줄여 보조정리를 쓸 수 있습니다.
:::

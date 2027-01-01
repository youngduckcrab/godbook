---
title: 로트카–볼테라 방정식
title_en: The Lotka–Volterra System
aliases: [포식자와 먹이의 방정식, 포식자–피식자 모형, 볼테라 원리, 로트카-볼테라 방정식, predator-prey equations, Volterra principle, Lotka–Volterra equations]
kind: theorem
field: ordinary-differential-equations
msc: ["34C25", "34D20", "92D25"]
level: undergrad
proof: full
summary: "두 생물의 수에서 온 평면의 방정식에서, 두 좌표가 모두 양수인 해는 하나뿐인 평형점을 빼면 모두 주기해임을 증명한다. 로그로 쓴 제일적분의 준위집합이 궤도 하나이고, 한 주기 동안의 평균은 궤도와 상관없이 평형점의 좌표이다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-second-form, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, open-ball, curves-and-mean-value-inequality, partial-derivative, jacobian-matrix, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, derivative-along-solutions, lyapunov-stability-theorem, planar-equilibrium-types, periodic-solutions-around-a-minimum]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 Examples from ecology, 식 (7.1)–(7.6), Theorem 7.1 (pp.209–210), Problem 7.2, 7.3 (p.214)"
    checked: original
    note: "방정식 (7.3)과 함수 L(x, y) = f(y) + αf(x), f(x) = x − 1 − log(x) (7.6)이 이 항목의 것과 같다. 출처는 dy/dx 의 식을 변수분리로 풀어 L 을 얻고, 준위집합이 콤팩트이므로 모든 궤도가 주기적이라고 한다. 이 항목은 L 이 제일적분임을 바로 미분해 확인하고, 주기해라는 것은 로그 좌표에서 극소점을 도는 주기해의 보조정리로 증명한다. Problem 7.3 이 이 로그 좌표로 옮기면 해밀턴계가 됨을 보이라고 하고, Problem 7.2(Volterra principle)가 (6)의 두 평균이고 로그를 한 주기 적분하라는 힌트를 준다. (7.4)는 두 축 위의 해의 식이다. 일반 꼴 (7.1), (7.2)를 (7.3)으로 옮기는 축척은 출처가 'Scaling x, y, and t' 라고만 적고, (7)의 식은 계산해 넣은 것이다."
  - ref: lebl-diffyqs
    loc: "8.3.2 소절 Predator-prey or Lotka–Volterra systems (pp.368–371); 8.3.3 소절 Exercises, Exercise 8.3.3 (p.371), Exercise 8.3.102, 8.3.103 (p.372)"
    checked: original
    note: "일반 꼴 x′ = (a − by)x, y′ = (cx − d)y 를 쓰고, 해를 따라 변하지 않는 양으로 y^a x^d e^{−cx−by} 를 든다. 이것은 (7)로 옮긴 L 에 음수를 곱하고 상수를 더한 것의 지수함수이다. 출처는 (0, 0)에서의 야코비 행렬의 고윳값이 a 와 −d 라서 안장점이라고 하고, 다른 평형점은 고윳값이 순허수라서 선형화만으로는 정할 수 없다고 한 뒤 이 양으로 안정임을 말한다. Exercise 8.3.3 은 이 양이 평형점에서 최대임을 보이라는 문제로 (3)과 겹친다. Exercise 8.3.102 는 둘째 식에서 상수 h 를 빼는 방정식이고, '두 좌표를 같은 비율로 덜어 내기'는 두 좌표에 비례하는 양을 빼는 것이라 다르지만 묻는 것이 비슷하다. Exercise 8.3.103 은 포식자가 죽지 않는 x′ = (a − by)x, y′ = cxy 에서 해를 따라 변하지 않는 양을 써서 먼 뒤의 모습을 말하라고 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$\ln$은 [[natural-logarithm|자연로그]], $\exp$는 [[exponential-function|지수함수]]의 것이다. $\alpha$는 양수이고, $x \in \mathbb{R}^2$에 대하여
$$
f(x) = \bigl((1 - x_2)x_1,\ \alpha(x_1 - 1)x_2\bigr)
$$
라 하자. 방정식 $x' = f(x)$를 **로트카–볼테라 방정식**(Lotka–Volterra system)이라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 안정, 점근 안정, 불안정은 그 항목의 것이다. 궤도, 주기, 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다.
$$
D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}
$$
를 제1사분면이라 부른다. 양수 $a$와 $0 < s$인 실수 $s$에 대하여
$$
h_a(s) = s - a - a\ln\frac{s}{a}
$$
라 하고, $x \in D$에서 $L(x) = \alpha h_1(x_1) + h_1(x_2)$라 하자. 다음이 성립한다.

1. (함수 $h_a$) $a$가 양수라 하자.
   - (i) $h_a(a) = 0$이고, $h_a$는 $0 < s \le a$에서 순감소, $a \le s$에서 순증가이다. 따라서 $s \ne a$이면 $0 < h_a(s)$이다.
   - (ii) $M$이 $0$ 이상인 실수이면 $0 < s_- < a < s_+$인 $s_-$, $s_+$가 있어, $h_a(s) \le M$인 모든 양수 $s$에서 $s_- < s < s_+$이다.
2. (불변집합) 모든 $x \in \mathbb{R}^2$와 $t \in I_x$에서 $\varphi_x(t) = (u(t), v(t))$로 쓰면
   $$
   \begin{aligned}
   u(t) &= x_1\exp\Bigl(\int_0^t (1 - v)\Bigr), \\
   v(t) &= x_2\exp\Bigl(\int_0^t \alpha(u - 1)\Bigr)
   \end{aligned}
   $$
   이다. 따라서 $D$와 두 축 $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$은 모두 불변이다. 축 위에서는 $\varphi_{(a, 0)}(t) = (a\exp(t), 0)$, $\varphi_{(0, a)}(t) = (0, a\exp(-\alpha t))$이다($a$는 실수). 평형점은 $(0, 0)$과 $(1, 1)$뿐이다.
3. (제일적분) $L$은 $D$에서 제일적분이고, 모든 $x \in D$에서 $0 \le L(x)$이며 $L(x) = 0$인 것은 정확히 $x = (1, 1)$일 때이다.
4. (평형점의 안정성) $(1, 1)$은 안정이지만 점근 안정이 아니고, $(1, 1)$에서의 선형화는 [[planar-equilibrium-types|중심형]]이다. $(0, 0)$은 안장형 평형점이고 불안정이다.
5. (주기해) $x \in D$이고 $x \ne (1, 1)$이면 $I_x = \mathbb{R}$이고 $\varphi_x$는 주기해이며, $x$의 궤도는 $\{y \in D : L(y) = L(x)\}$이다.
6. (한 주기의 평균) (5)에서 $T$가 $\varphi_x$의 주기이고 $\varphi_x = (u, v)$이면
   $$
   \frac{1}{T}\int_0^T u = \frac{1}{T}\int_0^T v = 1
   $$
   이다.
7. (일반 꼴) $A$, $B$, $C$, $E$가 양수이고 $I'$이 구간이며 $y : I' \to \mathbb{R}^2$이 미분가능한 곡선이라 하자. $J = \{At : t \in I'\}$이라 하고 $\tau \in J$에서의 값이
   $$
   \begin{aligned}
   z(\tau) = \Bigl(&\frac{C}{E}\,y_1(\tau/A), \\
   &\frac{B}{A}\,y_2(\tau/A)\Bigr)
   \end{aligned}
   $$
   인 곡선 $z : J \to \mathbb{R}^2$을 생각하자. $y$가 $I'$ 위에서
   $$
   \begin{aligned}
   y_1' &= (A - By_2)y_1, \\
   y_2' &= (Cy_1 - E)y_2
   \end{aligned}
   $$
   의 해인 것은 정확히 $z$가 $J$ 위에서 $\alpha = E/A$인 $x' = f(x)$의 해일 때이다.
:::

:::english
$\ln$ is the natural logarithm and $\exp$ is the exponential function of their entries. Let $\alpha$ be positive, and for $x \in \mathbb{R}^2$ put
$$
f(x) = \bigl((1 - x_2)x_1,\ \alpha(x_1 - 1)x_2\bigr).
$$
The equation $x' = f(x)$ is called the **Lotka–Volterra system**. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, stability, asymptotic stability and instability are those of that entry. Orbits, periods and periodic solutions are those of the entry on orbits and periodic solutions, invariant sets are those of the entry on invariant sets of an autonomous system, and first integrals are those of the entry on derivatives along solutions and first integrals. We call
$$
D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}
$$
the open first quadrant. For positive $a$ and real $s$ with $0 < s$ put
$$
h_a(s) = s - a - a\ln\frac{s}{a},
$$
and for $x \in D$ put $L(x) = \alpha h_1(x_1) + h_1(x_2)$. Then the following hold.

1. (The function $h_a$) Let $a$ be positive.
   - (i) $h_a(a) = 0$, and $h_a$ is strictly decreasing on $0 < s \le a$ and strictly increasing on $a \le s$. Hence $0 < h_a(s)$ if $s \ne a$.
   - (ii) If $M$ is a real number with $0 \le M$, then there are $s_-$, $s_+$ with $0 < s_- < a < s_+$ such that $s_- < s < s_+$ for every positive $s$ with $h_a(s) \le M$.
2. (Invariant sets) For every $x \in \mathbb{R}^2$ and $t \in I_x$, writing $\varphi_x(t) = (u(t), v(t))$, we have
   $$
   \begin{aligned}
   u(t) &= x_1\exp\Bigl(\int_0^t (1 - v)\Bigr), \\
   v(t) &= x_2\exp\Bigl(\int_0^t \alpha(u - 1)\Bigr).
   \end{aligned}
   $$
   Hence $D$ and the two axes $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$ are all invariant. On the axes, $\varphi_{(a, 0)}(t) = (a\exp(t), 0)$ and $\varphi_{(0, a)}(t) = (0, a\exp(-\alpha t))$ for real $a$. The only equilibrium points are $(0, 0)$ and $(1, 1)$.
3. (First integral) $L$ is a first integral on $D$, $0 \le L(x)$ for every $x \in D$, and $L(x) = 0$ exactly when $x = (1, 1)$.
4. (Stability of the equilibrium points) $(1, 1)$ is stable but not asymptotically stable, and the linearization at $(1, 1)$ is a center. $(0, 0)$ is a saddle and is unstable.
5. (Periodic solutions) If $x \in D$ and $x \ne (1, 1)$, then $I_x = \mathbb{R}$, $\varphi_x$ is a periodic solution, and the orbit of $x$ is $\{y \in D : L(y) = L(x)\}$.
6. (Averages over a period) If, in (5), $T$ is a period of $\varphi_x$ and $\varphi_x = (u, v)$, then
   $$
   \frac{1}{T}\int_0^T u = \frac{1}{T}\int_0^T v = 1.
   $$
7. (General form) Let $A$, $B$, $C$, $E$ be positive, let $I'$ be an interval and let $y : I' \to \mathbb{R}^2$ be a differentiable curve. Put $J = \{At : t \in I'\}$ and consider the curve $z : J \to \mathbb{R}^2$ whose value at $\tau \in J$ is
   $$
   \begin{aligned}
   z(\tau) = \Bigl(&\frac{C}{E}\,y_1(\tau/A), \\
   &\frac{B}{A}\,y_2(\tau/A)\Bigr).
   \end{aligned}
   $$
   Then $y$ is a solution on $I'$ of
   $$
   \begin{aligned}
   y_1' &= (A - By_2)y_1, \\
   y_2' &= (Cy_1 - E)y_2
   \end{aligned}
   $$
   exactly when $z$ is a solution on $J$ of $x' = f(x)$ with $\alpha = E/A$.
:::

## 직관

$x_1$을 먹이가 되는 생물의 수, $x_2$를 그것을 먹는 생물의 수라고 생각하면 방정식의 꼴이 나옵니다. 포식자가 없으면 먹이는 자기 수에 비례해 늘고, 먹이가 없으면 포식자는 자기 수에 비례해 줍니다. 두 생물이 만나는 횟수는 두 수의 곱에 비례한다고 보고, 만날 때마다 먹이는 줄고 포식자는 늡니다. 이 이야기는 방정식을 떠올리는 동기일 뿐이고, 아래의 정리는 이 식으로 정한 방정식에 관한 것입니다.

$x_1$과 $x_2$가 $1$보다 큰지 작은지로 제1사분면을 네 조각으로 나누면, 먹이가 많을 때 포식자가 늘고, 포식자가 많아지면 먹이가 줄고, 먹이가 적어지면 포식자가 줄고, 포식자가 적어지면 다시 먹이가 늡니다. 그래서 해는 $(1, 1)$ 둘레를 시계 반대 방향으로 돕니다. 이것만으로는 해가 안쪽으로 감겨 드는지, 바깥으로 벌어지는지, 제자리로 돌아오는지 알 수 없습니다. 제일적분 $L$이 그 답을 줍니다. $L$의 값이 변하지 않으므로 한 바퀴 돈 해는 떠난 자리로 돌아올 수밖에 없습니다.

식 $x_1' = (1 - x_2)x_1$을 $x_1$로 나누면 왼쪽은 $\ln x_1$의 도함수입니다. 그래서 로그를 좌표로 쓰면 $L$이 한 좌표의 함수 두 개의 합이 되고, [[periodic-solutions-around-a-minimum|극소점을 도는 주기해]]의 보조정리를 바로 쓸 수 있습니다. (6)의 평균도 같은 데서 나옵니다. 한 주기 뒤에 $\ln x_1$이 처음 값으로 돌아오려면 그 도함수 $1 - x_2$의 적분이 $0$이어야 합니다.

:::figure{name="lotka-volterra-system" alt="α가 2일 때 제1사분면의 닫힌 궤도들이 점 (1, 1)을 둘러싼다. (2, 1)을 지나는 초록 궤도는 시계 반대 방향으로 돈다. 아래에는 그 해의 두 좌표가 시각에 따라 1의 위아래를 오르내리는 그래프가 있다."}
$(s, 1)$에서 출발한 해의 궤도(초록)와 그 두 좌표 $u$, $v$의 그래프입니다. 회색은 다른 점에서 출발한 해의 궤도입니다. $s$를 $1$에서 멀리 하면 궤도가 커지고 모양이 찌그러지지만 언제나 닫혀 있습니다. 처음 값 $\alpha = 2$, $s = 2$가 아래 예시이고, 주기 $T$는 수치로 어림한 것입니다.
:::

## 증명

:::idea
각 좌표가 스스로에 비례하는 빠르기로 변한다는 것에서 (2)를 얻는다. 제1사분면에서는 로그 좌표로 옮겨 극소점을 도는 주기해의 보조정리를 쓰고, 평균은 로그의 도함수를 한 주기 적분해 얻는다.
:::

:::hint
$s = a\exp(p)$로 쓰면 $h_a(s) = a(\exp(p) - 1 - p)$이다. $p$가 아주 작은 음수일 때와 큰 양수일 때 이 값이 얼마나 큰가?
:::

:::hint
$p = \ln x_1$, $q = \ln x_2$라 하고 $p'$과 $q'$을 $p$, $q$로 써 보라.
:::

:::proof
**(공통)** $f$의 두 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

**(1)** $h_a(a) = 0$이고 $h_a'(s) = 1 - a/s$는 $0 < s < a$에서 음수, $a < s$에서 양수이다. $h_a$는 연속이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 (i)이 성립한다.

(ii) $s = a\exp(p)$이면 $\ln(s/a) = p$이므로 $h_a(s) = a(\exp(p) - 1 - p)$이다. $r = 1 + M/a$라 하고 $s_- = a\exp(-r)$, $s_+ = a\exp(2r)$로 둔다. $0 < r$이므로 $0 < s_- < a < s_+$이다. 먼저
$$
h_a(s_-) = a\exp(-r) + M > M
$$
이다. 또 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3), (4)에 의해 $\exp(2r) = \exp(r)^2 \ge (1 + r)^2$이므로
$$
\begin{aligned}
h_a(s_+) &\ge a\bigl((1 + r)^2 - 1 - 2r\bigr) \\
&= ar^2 \ge ar > M
\end{aligned}
$$
이다($1 \le r$이다). (i)의 단조성에 의해 $0 < s \le s_-$이면 $M < h_a(s)$이고 $s_+ \le s$이면 $M < h_a(s)$이다.

**(2)** $w(t) = \exp\bigl(-\int_0^t (1 - v)\bigr)$라 하면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $w' = -(1 - v)w$이고
$$
\begin{aligned}
(uw)' &= (1 - v)uw \\
&\quad - u(1 - v)w = 0
\end{aligned}
$$
이다. $u(0)w(0) = x_1$이므로 첫 식을 얻는다. 둘째 식도 같다. 지수함수의 값은 양수이므로 $u(t)$의 부호는 $x_1$의 부호와 같고 $v(t)$의 부호는 $x_2$의 부호와 같다. 따라서 세 집합은 불변이다. $x = (a, 0)$이면 $v = 0$이므로 $u(t) = a\exp(t)$이고, 이 식은 모든 실수 $t$에서 해를 주므로 $I_x = \mathbb{R}$이다. $x = (0, a)$이면 $u = 0$이므로 $v(t) = a\exp(-\alpha t)$이다. $f(x) = 0$이고 $x_1 = 0$이면 $-\alpha x_2 = 0$이므로 $x = (0, 0)$이고, $x_1 \ne 0$이면 $x_2 = 1$이므로 $\alpha(x_1 - 1) = 0$이 되어 $x = (1, 1)$이다.

**(3)** $D$는 $\mathbb{R}^2$의 열린집합이고, k번 연속미분가능한 사상의 규칙의 (6)에 의해 $L$은 $D$에서 연속미분가능하며 $\partial_1 L(x) = \alpha(1 - 1/x_1)$, $\partial_2 L(x) = 1 - 1/x_2$이다. 따라서
$$
\begin{aligned}
L_f(x) &= \alpha(x_1 - 1)(1 - x_2) \\
&\quad + (x_2 - 1)\alpha(x_1 - 1) = 0
\end{aligned}
$$
이다. 나머지는 (1)의 (i)에서 나온다.

**(4)** (3)에 의해 $L$은 $D$에서 $(1, 1)$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이므로 그 항목의 (1)에 의해 $(1, 1)$은 안정이다. $(1, 1)$이 점근 안정이면 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (5)에 의해 $L$이 $(1, 1)$을 중심으로 하는 어떤 열린 공에서 상수인데, 이것은 (3)과 어긋난다.

$f$의 $(1, 1)$과 $(0, 0)$에서의 [[jacobian-matrix|야코비 행렬]]은 차례로
$$
\begin{pmatrix} 0 & -1 \\ \alpha & 0 \end{pmatrix}, \quad \begin{pmatrix} 1 & 0 \\ 0 & -\alpha \end{pmatrix}
$$
이다. 앞의 것은 대각합이 $0$이고 행렬식이 $\alpha > 0$이므로 $(1, 1)$에서의 선형화는 중심형이다. 뒤의 것은 행렬식이 $-\alpha < 0$이므로 $(0, 0)$은 안장형이고, [[planar-equilibrium-types|평면의 평형점의 종류]]의 (2)의 (iii)에 의해 불안정이다.

**(5)** $P = Q = \mathbb{R}$이고 $F(s) = \alpha(\exp(s) - 1 - s)$, $G(s) = \exp(s) - 1 - s$라 하자. $F$와 $G$는 $2$번 미분가능하고 이계도함수가 연속이며 $F(0) = G(0) = 0$이다. $F'(s) = \alpha(\exp(s) - 1)$, $G'(s) = \exp(s) - 1$의 부호는 $s$의 부호와 같으므로 $s \ne 0$이면 $0 < sF'(s)$, $0 < sG'(s)$이다. 극소점을 도는 주기해의 $H$와 방정식은
$$
\begin{aligned}
H(p) &= F(p_1) + G(p_2), \\
p_1' &= 1 - \exp(p_2), \\
p_2' &= \alpha(\exp(p_1) - 1)
\end{aligned}
$$
이다. $c$가 양수이면 $G(s) = h_1(\exp(s))$, $F(s) = \alpha h_1(\exp(s))$이므로 (1)의 (ii)를 $a = 1$, $M = c + c/\alpha$로 쓰고 $s_-$, $s_+$의 로그를 잡으면, $F$와 $G$의 값이 모두 $c$ 이상인 음수와 양수를 얻는다. 따라서 그 보조정리의 (1)–(3)이 모든 양수 $c$에서 성립한다.

$x \in D$, $x \ne (1, 1)$이라 하고 $\hat{x} = (\ln x_1, \ln x_2)$, $c = L(x)$라 하자. $\alpha h_1(x_1) = F(\ln x_1)$이고 $h_1(x_2) = G(\ln x_2)$이므로 $H(\hat{x}) = L(x) = c > 0$이다. $\psi = (\psi_1, \psi_2) : \mathbb{R} \to \mathbb{R}^2$을 위 방정식의 $\hat{x}$에서 출발한 최대 해라 하고 $u = \exp(\psi_1)$, $v = \exp(\psi_2)$라 하자. $u' = u\psi_1' = u(1 - v)$이고 $v' = v\psi_2' = \alpha v(u - 1)$이므로 $(u, v)$는 $\mathbb{R}$ 위에서 $x' = f(x)$의 해이고 $t = 0$에서의 값은 $x$이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (i)에 의해 $I_x = \mathbb{R}$이고 $\varphi_x = (u, v)$이다. $T$가 $\psi$의 주기이면 $\varphi_x(T) = x$이고 $x$는 평형점이 아니므로 $\varphi_x$는 주기해이다.

$\psi$의 궤도는 $\{p \in \mathbb{R}^2 : H(p) = c\}$이다. $p$에서의 값이 $(\exp(p_1), \exp(p_2))$인 함수는 $\mathbb{R}^2$에서 $D$로 가는 전단사이고 $L(\exp(p_1), \exp(p_2)) = H(p)$이므로, $x$의 궤도는 $\{y \in D : L(y) = c\}$이다.

**(6)** $x \in D$이므로 (2)에 의해 $u$와 $v$의 값은 양수이고 (2)의 식의 로그를 $t = T$에서 쓰면
$$
\begin{aligned}
\ln u(T) - \ln x_1 &= \int_0^T (1 - v), \\
\ln v(T) - \ln x_2 &= \alpha\int_0^T (u - 1)
\end{aligned}
$$
이다. $\varphi_x(T) = x$이므로 왼쪽은 모두 $0$이고, $\int_0^T v = T$이고 $\int_0^T u = T$이다.

**(7)** $\tau \in J$, $t = \tau/A$라 하자. $\alpha = E/A$이면
$$
\begin{gathered}
z_1'(\tau) = \frac{C}{EA}\,y_1'(t), \\
\begin{aligned}
&(1 - z_2(\tau))z_1(\tau) \\
&\quad = \frac{C}{EA}\,(A - By_2(t))y_1(t)
\end{aligned}
\end{gathered}
$$
이고
$$
\begin{gathered}
z_2'(\tau) = \frac{B}{A^2}\,y_2'(t), \\
\begin{aligned}
&\alpha(z_1(\tau) - 1)z_2(\tau) \\
&\quad = \frac{B}{A^2}\,(Cy_1(t) - E)y_2(t)
\end{aligned}
\end{gathered}
$$
이다. $C/(EA)$와 $B/A^2$은 양수이므로, 각 묶음에서 왼쪽 두 값이 같은 것은 정확히 오른쪽 두 값이 같을 때이다.
:::

## 예시와 반례

:::example[$\alpha = 2$이고 $(2, 1)$에서 출발한 해]
$L(2, 1) = 2(1 - \ln 2)$이고 약 $0.614$입니다. $x$의 궤도 위에서 $h_1(x_2) \ge 0$이므로 $h_1(x_1) \le 1 - \ln 2 = h_1(2)$이고, 첫째 좌표의 최댓값은 $2$입니다. 최솟값은 $h_1(s) = h_1(2)$인 $1$보다 작은 $s$이고 약 $0.406$입니다. 수치로 계산하면 가장 작은 주기는 약 $4.79$이고 둘째 좌표는 약 $0.258$과 $2.550$ 사이를 오갑니다. 두 좌표의 최댓값과 최솟값의 한가운데는 $1$이 아니지만, (6)에 의해 한 주기의 평균은 정확히 $1$입니다.
:::

:::example[두 좌표를 같은 비율로 덜어 내기]
(7)의 방정식에서 두 식에 각각 $-\varepsilon y_1$, $-\varepsilon y_2$를 더하면 $y_1' = (A - \varepsilon - By_2)y_1$, $y_2' = (Cy_1 - E - \varepsilon)y_2$입니다. $0 < \varepsilon < A$이면 $A$와 $E$를 $A - \varepsilon$과 $E + \varepsilon$으로 바꾼 같은 꼴의 방정식입니다. (6)을 (7)로 옮기면 제1사분면의 주기해의 한 주기 평균은 $y_1$이 $E/C$에서 $(E + \varepsilon)/C$로 커지고 $y_2$가 $A/B$에서 $(A - \varepsilon)/B$로 작아집니다. 두 좌표를 똑같은 비율로 덜어 냈는데 첫째 좌표의 평균은 오히려 커집니다.
:::

:::counterexample[제1사분면 밖에서 출발한 해]
(5)에서 $x \in D$라는 가정을 빼면 결론이 성립하지 않습니다. $x = (1, 0)$에서 출발한 해는 $(\exp(t), 0)$이고, $x = (0, 1)$에서 출발한 해는 $(0, \exp(-\alpha t))$라서 $t$가 커지면 $(0, 0)$으로 갑니다. $x = (-1, 1)$에서 출발한 해 $(u, v)$는 (2)에 의해 $u < 0 < v$를 지키므로 $v' = \alpha(u - 1)v < 0$이고, 둘째 좌표가 순감소이므로 제자리로 돌아오지 않습니다.
:::

## 확인 질문

:::check[$x \in D$, $x \ne (1, 1)$이고 $T$가 $\varphi_x = (u, v)$의 주기일 때 곱 $uv$의 한 주기 평균은 얼마인가?]
역시 $1$입니다. $u' = u - uv$를 $0$에서 $T$까지 적분하면 왼쪽은 $u(T) - u(0) = 0$이므로 $\int_0^T uv = \int_0^T u = T$입니다. 두 함수의 평균의 곱과 곱의 평균은 일반적으로 다르지만 여기서는 같습니다.
:::

:::check[$(1, 1)$에 아주 가까이에서 출발한 해는 $t$가 $\infty$로 갈 때 $(1, 1)$로 수렴하는가?]
$(1, 1)$ 자신에서 출발한 상수해가 아니면 수렴하지 않습니다. $L$의 값이 처음 값 $L(x) > 0$을 지키는데, $(1, 1)$로 수렴한다면 $L$이 연속이므로 $L$의 값이 $0$으로 가야 하기 때문입니다. 안정이라는 것은 해가 멀리 벗어나지 않는다는 말일 뿐입니다. $(1, 1)$에서의 선형화가 중심형이라는 것만으로는 이 물음에 답할 수 없습니다.
:::

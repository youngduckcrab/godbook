---
title: 로지스틱 방정식과 그 해
title_en: The Logistic Equation and Its Solutions
aliases: [로지스틱 성장, 로지스틱 미분방정식, 환경 수용력, logistic growth, logistic differential equation, carrying capacity]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34A05", "34C11"]
level: undergrad
summary: 성장률 r 과 환경 수용력 K 가 든 로지스틱 방정식의 모든 해를 식으로 구하고, 그 해가 어느 시각까지 있는지 정한다. 양수에서 출발한 해는 K 로 수렴하고, 성장의 빠르기는 해가 K/2 를 지나는 순간 가장 크다. 시간과 크기의 단위를 바꾸면 r 과 K 를 모두 1 로 둘 수 있다.
requires: [real-number-arithmetic, order-properties-of-reals, interval, unbounded-interval-notation, derivative, derivative-and-monotonicity, laws-of-exponential-function, laws-of-logarithm, equilibrium-and-stability, exponential-function, natural-logarithm, function-diverges-to-infinity, chain-rule, continuously-differentiable, derivative-rules, maximal-solution, differentiable-implies-continuous, continuous-function, limits-of-exponential-logarithm-and-powers, limit-laws-at-infinity, autonomous-scalar-equation, maximal-solution-examples, logistic-map]
sources:
  - ref: baez-biamonte-stochastic-mechanics
    loc: "6.2절 The rate equation (pp.63–65)"
    checked: original
    note: "출처는 로지스틱 방정식을 계수 k, Q 로 쓰고 변수분리와 부분분수로 풀어 Q/(1 + A exp(−kt)), A = (Q − P₀)/P₀ 을 얻는다. Q 를 'carrying capacity' 라 부른다. (1)의 식에서 분자와 분모를 y₀ 으로 나누면 출처의 식이고, 나누지 않은 꼴은 y₀ = 0 에서도 쓸 수 있다. 출처는 A = 0, A < 0, A > 0 의 세 경우를 그림으로 설명하고, 이것이 (2)의 수렴에 해당한다. (1)은 식을 대입으로 확인하고 최대 구간까지 정한다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절의 Problem 1.15 (p.12), Problem 1.16 (pp.12–13)"
    checked: original
    note: "출처 Problem 1.15 는 성장률 κ 와 상한 N_max 가 든 같은 방정식을 0 < N₀ < N_max 에서 풀고 t → ∞ 에서의 움직임을 말하라고 한다. (1)과 (2)가 그 답을 모든 초깃값에서 적은 것이다. (4)의 단위 바꾸기는 출처 Problem 1.16 이 수확이 있는 방정식에 쓰는 것과 같다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations (pp.51–52)"
    checked: original
    note: "출처는 방정식을 x′ = kx(M − x) 로 쓴다. 출처의 kM 이 이 항목의 r, M 이 K 이다. 출처는 x′ = 0.1x(5 − x) 의 기울기장에서 평형점 둘과 해의 극한을 읽고, 음수에서 출발한 해가 모든 시각에 있지 않다는 것은 방정식을 풀어야 보인다고 적는다. (1)의 셋째 경우가 그 계산이다."
  - ref: luis-rodrigues-discrete-population
    loc: "4.5절 Quadratic model (p.15)"
    checked: original
    note: "반례 '한 걸음씩 세면 수렴하지 않을 수 있다' 의 규칙 x + rx(1 − x) 는 출처의 사상 x(1 + μ(1 − x)) 와 같다(출처의 μ 가 r). 출처는 0 < μ ≤ 2 일 때 1 이 전역 점근 안정이라고 적고, 반례는 r = 3 을 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$, 평형점과 그 점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이고, $c^-$, $c^+$에서의 발산은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

$r$와 $K$가 양의 실수일 때, 모든 실수 $y$에서 $g(y) = ry\left(1 - \dfrac{y}{K}\right)$로 정한 $g : \mathbb{R} \to \mathbb{R}$의 방정식
$$
y' = ry\Bigl(1 - \frac{y}{K}\Bigr)
$$
를 **로지스틱 방정식**(logistic equation)이라 하고, $r$를 **성장률**(growth rate), $K$를 **환경 수용력**(carrying capacity)이라 한다. $y_0$은 실수이다. $y_0 < 0$이거나 $K < y_0$이면 $0 < 1 - K/y_0$이므로
$$
t^* = \frac1r \ln\Bigl(1 - \frac{K}{y_0}\Bigr)
$$
로 둔다.

1. (해의 식) 최대 구간 $I_{y_0}$은 $0 \le y_0 \le K$이면 $\mathbb{R}$이고, $K < y_0$이면 $t^* < 0$이고 $(t^*, \infty)$이며, $y_0 < 0$이면 $0 < t^*$이고 $(-\infty, t^*)$이다. $I_{y_0}$의 모든 원소 $t$에서 $0 < y_0 + (K - y_0)\exp(-rt)$이고
   $$
   \begin{aligned}
   &u_{y_0}(t) \\
   &\quad = \frac{Ky_0}{y_0 + (K - y_0)\exp(-rt)}
   \end{aligned}
   $$
   이다. $K < y_0$이면 $u_{y_0}$은 $(t^*)^+$에서 $\infty$로 발산하고, $y_0 < 0$이면 $(t^*)^-$에서 $-\infty$로 발산한다.
2. (극한과 안정) 평형점은 $0$과 $K$ 둘이다. $0 < y_0$이면 $u_{y_0}(t)$는 $t$가 $\infty$로 갈 때 $K$로 수렴한다. $0$은 불안정이고 $K$는 점근 안정이다.
3. (가장 빠른 성장) $0 < y_0 < K$라 하고 $t_0 = \dfrac1r \ln \dfrac{K - y_0}{y_0}$이라 하자. $u_{y_0}$은 순증가이고 $u_{y_0}(t_0) = \dfrac K2$이다. 도함수 $u_{y_0}'$은 $(-\infty, t_0]$에서 순증가하고 $[t_0, \infty)$에서 순감소하며, 그 최댓값은 $u_{y_0}'(t_0) = \dfrac{rK}{4}$이다.
4. (단위 바꾸기) $w_{y_0/K}$를 $w' = w(1 - w)$, $w(0) = y_0/K$의 최대 해라 하자. 실수 $s$가 $w_{y_0/K}$의 최대 구간에 드는 것은 정확히 $s/r \in I_{y_0}$일 때이고, 그때 $w_{y_0/K}(s) = \dfrac{u_{y_0}(s/r)}{K}$이다.
:::

:::english
The scalar autonomous equation $y' = g(y)$ and its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$, equilibrium points and their asymptotic stability and instability are as in (4) of the entry on equilibria and asymptotic stability. The functions $\exp$ and $\ln$ are those of the entries on the exponential function and the natural logarithm, and divergence at $c^-$ and $c^+$ is as in the entry on functions diverging to infinity.

For positive real numbers $r$ and $K$, define $g : \mathbb{R} \to \mathbb{R}$ by $g(y) = ry\left(1 - \dfrac{y}{K}\right)$ for every real number $y$. The equation
$$
y' = ry\Bigl(1 - \frac{y}{K}\Bigr)
$$
is called the **logistic equation**, $r$ is called the **growth rate**, and $K$ is called the **carrying capacity**. Let $y_0$ be a real number. If $y_0 < 0$ or $K < y_0$, then $0 < 1 - K/y_0$, and we put
$$
t^* = \frac1r \ln\Bigl(1 - \frac{K}{y_0}\Bigr).
$$

1. (Formula for the solution) The maximal interval $I_{y_0}$ is $\mathbb{R}$ if $0 \le y_0 \le K$; if $K < y_0$, then $t^* < 0$ and it is $(t^*, \infty)$; if $y_0 < 0$, then $0 < t^*$ and it is $(-\infty, t^*)$. For every $t \in I_{y_0}$ we have $0 < y_0 + (K - y_0)\exp(-rt)$ and
   $$
   \begin{aligned}
   &u_{y_0}(t) \\
   &\quad = \frac{Ky_0}{y_0 + (K - y_0)\exp(-rt)}.
   \end{aligned}
   $$
   If $K < y_0$, then $u_{y_0}$ diverges to $\infty$ at $(t^*)^+$, and if $y_0 < 0$, then it diverges to $-\infty$ at $(t^*)^-$.
2. (Limits and stability) The equilibrium points are $0$ and $K$. If $0 < y_0$, then $u_{y_0}(t)$ converges to $K$ as $t$ tends to $\infty$. The point $0$ is unstable and $K$ is asymptotically stable.
3. (Fastest growth) Let $0 < y_0 < K$ and $t_0 = \dfrac1r \ln \dfrac{K - y_0}{y_0}$. Then $u_{y_0}$ is strictly increasing and $u_{y_0}(t_0) = \dfrac K2$. The derivative $u_{y_0}'$ is strictly increasing on $(-\infty, t_0]$ and strictly decreasing on $[t_0, \infty)$, and its maximum value is $u_{y_0}'(t_0) = \dfrac{rK}{4}$.
4. (Change of units) Let $w_{y_0/K}$ be the maximal solution of $w' = w(1 - w)$, $w(0) = y_0/K$. A real number $s$ belongs to the maximal interval of $w_{y_0/K}$ exactly when $s/r \in I_{y_0}$, and then $w_{y_0/K}(s) = \dfrac{u_{y_0}(s/r)}{K}$.
:::

## 직관

어떤 종의 수 $y$가 늘어나는 빠르기를 생각해 봅시다. 자리와 먹이가 넉넉하면 빠르기는 지금의 수에 비례한다고 두는 것이 가장 간단한 가정이고, 그러면 $y' = ry$입니다. 이 해는 끝없이 커집니다. 로지스틱 방정식은 여기에 $1 - y/K$를 곱합니다. $y$가 $0$에 가까우면 이 몫이 $1$에 가까워 $y' = ry$와 비슷하고, $y$가 $K$에 다가가면 $0$에 가까워져 성장이 멎습니다. $y$가 $K$보다 크면 음수가 되어 줄어듭니다. 이것은 식을 고르는 이유를 말한 것이고, 실제 생물이 이 식을 따른다는 주장은 아닙니다.

식을 푸는 요령은 역수입니다. $y \ne 0$일 때 $v = 1/y$라 하면 $v' = -y'/y^2 = -r(v - 1/K)$가 되어, $v$와 $1/K$의 차이가 $\exp(-rt)$에 비례해 줄어듭니다. 이것을 다시 뒤집은 것이 (1)의 식입니다. 시각이 지나면 $\exp(-rt)$가 사라지고 $Ky_0/y_0 = K$만 남습니다.

$K$보다 큰 데서 출발한 해를 과거로 거슬러 가거나 음수에서 출발한 해를 앞으로 따라가면, 분모가 $0$이 되는 시각 $t^*$를 만납니다. 해는 그 시각을 넘어가지 못합니다.

$0$과 $K$ 사이에서 출발한 해의 그래프는 누운 S 모양입니다. 빠르기 $g(y)$는 $y$의 이차함수이고 꼭짓점이 $y = K/2$에 있으므로, 해가 $K/2$를 지나는 순간에 가장 빨리 늘고 그 뒤로는 점점 느려집니다.

이름이 비슷한 [[logistic-map|로지스틱 사상]]은 한 걸음씩 세는 다른 대상입니다. 둘을 섞으면 안 되는 까닭은 아래 반례에서 봅니다.

## 증명

:::idea
식을 대입해 해라는 것을 확인하고, 분모가 양수인 구간을 구한다. 구간이 끝나는 시각에서는 해가 이어질 수 없다는 것을 보인다. (3)은 도함수를 $K/2$와의 차이의 제곱으로 쓰면 바로 나온다.
:::

:::hint
분모를 $D(t)$라 하면 $D'(t) = -r\bigl(D(t) - y_0\bigr)$이다.
:::

:::hint
$u_{y_0}$의 최대 구간에 $t^*$가 든다고 하고, $u_{y_0}(t)D(t) = Ky_0$이라는 등식이 $t^*$에서 어떻게 되는지 본다.
:::

:::proof
$D(t) = y_0 + (K - y_0)\exp(-rt)$라 하자. $D(0) = K$이고, [[chain-rule|연쇄 법칙]]과 [[exponential-function|지수함수의 미분]]에 의해
$$
\begin{aligned}
D'(t) &= -r(K - y_0)\exp(-rt) \\
&= -r\bigl(D(t) - y_0\bigr)
\end{aligned}
$$
이다. $g$는 다항식이므로 [[continuously-differentiable|연속미분가능]]하고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다.

**(1) 분모의 부호.** $I$를 (1)에 적은 구간이라 하자. $I$의 모든 원소 $t$에서 $0 < D(t)$임을 보인다. $\exp$의 값은 양수이다. $y_0 = 0$이면 $D(t) = K\exp(-rt) > 0$이고, $0 < y_0 \le K$이면 $D(t) \ge y_0 > 0$이다.

$y_0 < 0$이거나 $K < y_0$이라 하자. $1 - K/y_0 = (y_0 - K)/y_0$이므로 $\exp(-rt^*) = y_0/(y_0 - K)$이고, 따라서 $D(t^*) = y_0 - y_0 = 0$이다. $K < y_0$이면 $0 < 1 - K/y_0 < 1$이므로 $t^* < 0$이다. 이때 $K - y_0 < 0$이고 $\exp(-rt)$는 $t$의 순감소함수이므로 $D$는 순증가이고, $0 < D(t)$인 것은 정확히 $t^* < t$일 때이다. $y_0 < 0$이면 $1 < 1 - K/y_0$이므로 $0 < t^*$이다. 이때 $0 < K - y_0$이므로 $D$는 순감소이고, $0 < D(t)$인 것은 정확히 $t < t^*$일 때이다. 어느 경우든 $0 \in I$이다.

**(1) 해라는 것.** $t \in I$에서 $\varphi(t) = Ky_0/D(t)$라 하면 $\varphi(0) = y_0$이고, [[derivative-rules|미분법의 규칙]]에 의해
$$
\begin{aligned}
\varphi'(t) &= -\frac{Ky_0D'(t)}{D(t)^2} \\
&= \frac{rKy_0\bigl(D(t) - y_0\bigr)}{D(t)^2} \\
&= r\,\frac{Ky_0}{D(t)}\Bigl(1 - \frac{y_0}{D(t)}\Bigr) \\
&= r\varphi(t)\Bigl(1 - \frac{\varphi(t)}{K}\Bigr)
\end{aligned}
$$
이다. 따라서 $\varphi$는 $I$ 위에서 초깃값 문제 $y' = g(y)$, $y(0) = y_0$의 해이고, [[maximal-solution|최대 해]]의 (5)에 의해 $I \subseteq I_{y_0}$이며 $I$에서 $u_{y_0} = \varphi$이다.

**(1) 최대 구간.** $I = \mathbb{R}$이면 $I_{y_0} = \mathbb{R}$이다. $K < y_0$이거나 $y_0 < 0$이라 하고 $t^* \in I_{y_0}$이라고 하자. $u_{y_0}$은 미분가능하므로 연속이고([[differentiable-implies-continuous|미분가능한 함수의 연속]]), $I_{y_0}$의 원소 $t$에서의 값이 $h(t) = u_{y_0}(t)D(t) - Ky_0$인 함수도 연속이다. $h(t^*) = -Ky_0 \ne 0$이므로 [[continuous-function|연속함수]]의 (7)에 의해 $t^*$에 충분히 가까운 $I_{y_0}$의 모든 점에서 $h(t) \ne 0$이다. 그런데 $I$에는 $t^*$에 얼마든지 가까운 점이 있고 $I$에서 $h(t) = 0$이므로 모순이다. 따라서 $t^* \notin I_{y_0}$이다. $I_{y_0}$은 $0$을 원소로 갖는 구간이므로, $K < y_0$이면 그 원소는 모두 $t^*$보다 크고 $y_0 < 0$이면 모두 $t^*$보다 작다. 곧 $I_{y_0} = I$이다.

**(1) 발산.** $D$는 연속이고 $D(t^*) = 0$이며 $I$에서 양수이다. [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (ii)에 의해 $1/D$는 $I$의 끝 $t^*$에서, 곧 $K < y_0$이면 $(t^*)^+$에서, $y_0 < 0$이면 $(t^*)^-$에서 $\infty$로 발산한다. $u_{y_0} = Ky_0 \cdot (1/D)$이므로 같은 항목의 (9)의 (ii)에 의해 $0 < y_0$이면 $\infty$로, $y_0 < 0$이면 $-\infty$로 발산한다.

**(2)** $g(y) = 0$인 것은 정확히 $y = 0$이거나 $y = K$일 때이다. $0 < y_0$이면 (1)에 의해 $0$ 이상인 모든 실수가 $I_{y_0}$에 든다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $\exp(-rt)$는 $\infty$에서 $0$으로 수렴하므로 $D$는 $y_0 \ne 0$으로 수렴하고, [[limit-laws-at-infinity|무한대에서의 극한의 계산]]의 (2)에 의해 $u_{y_0}$은 $Ky_0/y_0 = K$로 수렴한다.

$0 < y < K$이면 $0 < g(y)$이고, $K < y$이면 $g(y) < 0$이다. [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (5)를 $c = K$, 반지름 $K$로 쓰면 $K$는 점근 안정이고, 그 (6)의 (i)을 $c = 0$, 반지름 $K$로 쓰면 $0$은 불안정이다.

**(3)** $u = u_{y_0}$이라 하자. (1)에 의해 $I_{y_0} = \mathbb{R}$이다. $0 < K - y_0$이므로 $D$는 순감소이고 양수이며, $Ky_0 > 0$이므로 $u$는 순증가이다. $u(t) = K/2$인 것은 $D(t) = 2y_0$인 것과 같고, 이것은 $\exp(-rt) = y_0/(K - y_0)$, 곧 $t = t_0$인 것과 같다. 또 모든 $t$에서
$$
\begin{aligned}
u'(t) &= ru(t)\Bigl(1 - \frac{u(t)}{K}\Bigr) \\
&= \frac{rK}{4} - \frac rK\Bigl(u(t) - \frac K2\Bigr)^2
\end{aligned}
$$
이다. $t \le t_0$에서 $u(t) - K/2$는 $0$ 이하이고 순증가하므로 그 제곱은 순감소하고, $u'$은 순증가한다. $t_0 \le t$에서 $u(t) - K/2$는 $0$ 이상이고 순증가하므로 그 제곱도 순증가하고, $u'$은 순감소한다. $u'(t_0) = rK/4$이고 다른 시각에서는 $u'$의 값이 이보다 작다.

**(4)** $q = y_0/K$라 하자. $w' = w(1 - w)$는 $r = 1$, $K = 1$인 로지스틱 방정식이므로 (1)을 쓸 수 있다. $0 \le q \le 1$인 것은 $0 \le y_0 \le K$인 것과 같고, 그때 두 최대 구간은 모두 $\mathbb{R}$이다. 그 밖의 경우 $q$의 부호와 $y_0$의 부호가 같고, $q$에 대한 (1)의 끝점은 $\ln(1 - 1/q) = \ln(1 - K/y_0) = rt^*$이다. $0 < r$이므로 $s$가 $w_q$의 최대 구간에 드는 것은 정확히 $s/r \in I_{y_0}$일 때이다. 이때
$$
\begin{aligned}
&w_q(s) = \frac{q}{q + (1 - q)\exp(-s)} \\
&\quad = \frac{y_0}{y_0 + (K - y_0)\exp(-s)} \\
&\quad = \frac{u_{y_0}(s/r)}{K}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[r = 1/2, K = 100 인 해]
수는 만든 것입니다. $r = \frac12$, $K = 100$, $y_0 = 20$이면
$$
\begin{aligned}
u_{20}(t) &= \frac{2000}{20 + 80\exp(-t/2)} \\
&= \frac{100}{1 + 4\exp(-t/2)}
\end{aligned}
$$
입니다. $t_0 = 2\ln 4 = 4\ln 2$는 약 $2.77$이고, 그때 $u_{20}(t_0) = \frac{100}{1 + 1} = 50$입니다. 그 순간의 빠르기는 $\frac{rK}{4} = 12.5$이고, 처음의 빠르기 $g(20) = \frac12 \cdot 20 \cdot \frac45 = 8$보다 큽니다.
:::

:::example[유한한 시각에 끝나는 해]
$y_0 = 2K$이면 $t^* = \frac1r\ln\frac12 = -\frac{\ln 2}{r}$이고, $t > t^*$에서 $u_{2K}(t) = \dfrac{2K}{2 - \exp(-rt)}$입니다. 앞으로는 모든 시각에 있고 $K$로 내려가지만, 과거로는 $\frac{\ln 2}{r}$만큼만 거슬러 갈 수 있습니다. $y_0 = -K$이면 $t^* = \frac{\ln 2}{r}$이고 해는 그 시각에 다가가며 $-\infty$로 갑니다. $r = K = 1$일 때 이것은 [[maximal-solution-examples|최대 해의 예]]의 (2)입니다. 음수인 해는 개체수로 읽지 않습니다.
:::

:::counterexample[한 걸음씩 세면 수렴하지 않을 수 있다]
미분방정식 $y' = ry(1 - y)$($K = 1$) 대신, 시각이 $1$ 늘 때마다 $x$를 $x + rx(1 - x)$로 바꾸는 규칙을 생각해 봅시다. $x = \frac{1 + r}{r}z$라 하면 새 값은
$$
\begin{aligned}
&\frac{(1 + r)^2}{r}z - \frac{(1 + r)^2}{r}z^2 \\
&\quad = \frac{1 + r}{r}\cdot(1 + r)z(1 - z)
\end{aligned}
$$
이므로, $z$는 매개변수가 $\mu = 1 + r$인 [[logistic-map|로지스틱 사상]]을 따릅니다. $r = 3$이면 $\mu = 4$이고, $z = \frac{5 + \sqrt5}{8}$에서 시작하면 다음 값은 $4 \cdot \frac{5 + \sqrt5}{8} \cdot \frac{3 - \sqrt5}{8} = \frac{5 - \sqrt5}{8}$, 그다음 값은 다시 $\frac{5 + \sqrt5}{8}$입니다. 두 값을 영원히 오가므로 수렴하지 않습니다. 로지스틱 방정식에서는 (2)에 의해 $r$가 아무리 커도 양수에서 출발한 해가 모두 $K$로 수렴합니다. 도함수를 한 걸음의 차이로 바꾸면 (2)가 남지 않을 수 있습니다.
:::

## 확인 질문

:::check[y₀ 이 K/2 이상이면 성장의 빠르기는 어떻게 변할까요?]
$\frac K2 \le y_0 < K$이면 $\frac{K - y_0}{y_0} \le 1$이므로 $t_0 \le 0$입니다. (3)에 의해 $0 \le t$에서 빠르기 $u_{y_0}'$은 처음부터 순감소합니다. 해는 계속 늘지만 점점 느리게 늡니다. 처음에 $K/2$보다 작을 때에만 빠르기가 커지는 시기가 앞에 있습니다.
:::

:::check[r 만 두 배로 바꾸면 해는 어떻게 달라질까요?]
(1)의 식에서 $r$는 $rt$의 꼴로만 들어 있습니다. 그래서 $r$를 $2r$로 바꾼 해의 시각 $t$에서의 값은 원래 해의 시각 $2t$에서의 값입니다. 지나는 값과 극한 $K$는 그대로이고 두 배 빨리 지나갑니다. 가장 큰 빠르기 $\frac{rK}{4}$도 두 배가 됩니다.
:::

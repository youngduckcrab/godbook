---
title: 수확이 있는 로지스틱 방정식
title_en: The Logistic Equation with Harvesting
aliases: [일정량 수확, 비례 수확, 최대 지속 생산량, constant-rate harvesting, proportional harvesting, maximum sustainable yield]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34C11", "34C23"]
level: undergrad
summary: 로지스틱 방정식에서 일정한 양 h 를 계속 덜어 내면 h 가 rK/4 를 넘는 순간 평형점이 없어지고 양수에서 출발한 모든 해가 유한한 시각에 0 에 닿는다. 지금의 크기에 비례해 덜어 내면 모든 양의 해가 한 점으로 수렴하고, 그때 덜어 내는 양의 최댓값도 rK/4 이다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, interval, differentiable-implies-continuous, derivative-rules, equilibrium-and-stability, continuously-differentiable, autonomous-scalar-equation, derivative-and-monotonicity, intermediate-value-theorem, logistic-growth-equation]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절의 Problem 1.16 (pp.12–13); 1.5절 Qualitative analysis of first-order equations, (1.62) 와 그 뒤의 논의 (pp.20–21)"
    checked: original
    note: "출처는 단위를 바꾸어 x′ = (1 − x)x − h 로 만든 뒤 0 < h < 1/4 에서 영점 둘과 해의 극한을 부호로 읽고, h = 1/4 와 h > 1/4 를 이어서 말한다. (1)–(3)은 r 과 K 를 남긴 꼴이다. 출처는 아래쪽 해가 −∞ 로 간다고 적고, 이 항목은 그 해가 유한한 시각에 0 에 닿는다는 것을 증명한다. Problem 1.16 은 가장 큰 수확률로 무엇을 권하겠느냐고 묻는다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 수확이 있는 로지스틱 방정식 (pp.53–54), Exercise 1.6.2 (p.53), Exercise 1.6.6 (p.55)"
    checked: original
    note: "출처는 x′ = kx(M − x) − h 의 평형점 A, B 를 근의 공식으로 구하고, 둘이 다를 때, 같을 때, 실수가 아닐 때를 기울기장으로 설명한다. 이 항목의 rK/4 는 출처의 기호로 kM²/4 이다. Exercise 1.6.6 은 크기에 비례해 덜어 내는 방정식이 kM > h 이면 여전히 로지스틱임을 보이고 kM < h 일 때를 묻는다. (4)에서 극한을 말하는 문장이 그 답이고, h = kM 인 경우를 더했다. 예시 'r = 1, K = 10 에서 덜어 내는 양을 바꾸어 보기' 는 출처가 k = 0.1, M = 8 에서 h 를 1, 1.6, 2 로 바꾸며 세 경우를 보이는 것과 같은 발상이고, Exercise 1.6.2 도 세 경우의 그림을 그리게 한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$, 평형점과 그 점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이다. $r$와 $K$는 양의 실수이고 $y_0$은 실수이다. $0 < y_0$일 때 $u_{y_0}$이 **유한한 시각에 $0$에 닿는다**는 것은 정확히, $0 < T$인 $T \in I_{y_0}$이 있어 $u_{y_0}(T) = 0$이고 $0 \le t < T$인 모든 $t$에서 $0 < u_{y_0}(t)$일 때이다.

(1)–(3)에서는 $0$ 이상인 실수 $h$에 대하여 $g(y) = ry\left(1 - \dfrac yK\right) - h$인 방정식
$$
y' = ry\Bigl(1 - \frac yK\Bigr) - h
$$
를 생각한다(일정량 수확).

1. ($h < rK/4$) $0 \le h < \dfrac{rK}{4}$이면 평형점은
   $$
   \begin{aligned}
   y_- &= \frac K2\Bigl(1 - \sqrt{1 - \tfrac{4h}{rK}}\Bigr), \\
   y_+ &= \frac K2\Bigl(1 + \sqrt{1 - \tfrac{4h}{rK}}\Bigr)
   \end{aligned}
   $$
   둘이고 $0 \le y_- < \frac K2 < y_+ \le K$이다. $y_+$는 점근 안정이고 $y_-$는 불안정이다. $y_- < y_0$이면 $u_{y_0}(t)$는 $t$가 $\infty$로 갈 때 $y_+$로 수렴한다. $0 < h$이고 $0 < y_0 < y_-$이면 $u_{y_0}$은 유한한 시각에 $0$에 닿는다.
2. ($h = rK/4$) $h = \dfrac{rK}{4}$이면 평형점은 $\dfrac K2$ 하나이고 불안정이다. $\dfrac K2 \le y_0$이면 $u_{y_0}(t)$는 $t$가 $\infty$로 갈 때 $\dfrac K2$로 수렴하고, $0 < y_0 < \dfrac K2$이면 $u_{y_0}$은 유한한 시각에 $0$에 닿는다.
3. ($h > rK/4$) $\dfrac{rK}{4} < h$이면 평형점이 없고, $0 < y_0$인 모든 $y_0$에서 $u_{y_0}$은 유한한 시각에 $0$에 닿는다.
4. (비례 수확) $0$ 이상인 실수 $E$에 대하여 방정식
   $$
   y' = ry\Bigl(1 - \frac yK\Bigr) - Ey
   $$
   를 생각하고 $0 < y_0$이라 하자. $t$가 $\infty$로 갈 때 $u_{y_0}(t)$는 $E < r$이면 $K\left(1 - \dfrac Er\right)$로, $r \le E$이면 $0$으로 수렴한다. $0 \le E < r$일 때 극한에서의 수확량 $EK\left(1 - \dfrac Er\right)$의 최댓값은 $\dfrac{rK}{4}$이고, 이 값을 갖는 것은 정확히 $E = \dfrac r2$일 때이다.
:::

:::english
The scalar autonomous equation $y' = g(y)$ and its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$, equilibrium points and their asymptotic stability and instability are as in (4) of the entry on equilibria and asymptotic stability. Let $r$ and $K$ be positive real numbers and $y_0$ a real number. For $0 < y_0$, we say that $u_{y_0}$ **reaches $0$ in finite time** exactly when there is $T \in I_{y_0}$ with $0 < T$ such that $u_{y_0}(T) = 0$ and $0 < u_{y_0}(t)$ for every $t$ with $0 \le t < T$.

In (1)–(3), for a real number $h$ that is at least $0$, we consider the equation with $g(y) = ry\left(1 - \dfrac yK\right) - h$,
$$
y' = ry\Bigl(1 - \frac yK\Bigr) - h
$$
(constant-rate harvesting).

1. ($h < rK/4$) If $0 \le h < \dfrac{rK}{4}$, then the equilibrium points are
   $$
   \begin{aligned}
   y_- &= \frac K2\Bigl(1 - \sqrt{1 - \tfrac{4h}{rK}}\Bigr), \\
   y_+ &= \frac K2\Bigl(1 + \sqrt{1 - \tfrac{4h}{rK}}\Bigr),
   \end{aligned}
   $$
   and $0 \le y_- < \frac K2 < y_+ \le K$. The point $y_+$ is asymptotically stable and $y_-$ is unstable. If $y_- < y_0$, then $u_{y_0}(t)$ converges to $y_+$ as $t$ tends to $\infty$. If $0 < h$ and $0 < y_0 < y_-$, then $u_{y_0}$ reaches $0$ in finite time.
2. ($h = rK/4$) If $h = \dfrac{rK}{4}$, then the only equilibrium point is $\dfrac K2$, and it is unstable. If $\dfrac K2 \le y_0$, then $u_{y_0}(t)$ converges to $\dfrac K2$ as $t$ tends to $\infty$, and if $0 < y_0 < \dfrac K2$, then $u_{y_0}$ reaches $0$ in finite time.
3. ($h > rK/4$) If $\dfrac{rK}{4} < h$, then there is no equilibrium point, and for every $y_0$ with $0 < y_0$ the solution $u_{y_0}$ reaches $0$ in finite time.
4. (Proportional harvesting) For a real number $E$ that is at least $0$, consider the equation
   $$
   y' = ry\Bigl(1 - \frac yK\Bigr) - Ey
   $$
   and let $0 < y_0$. As $t$ tends to $\infty$, $u_{y_0}(t)$ converges to $K\left(1 - \dfrac Er\right)$ if $E < r$ and to $0$ if $r \le E$. For $0 \le E < r$, the maximum value of the harvest at the limit, $EK\left(1 - \dfrac Er\right)$, is $\dfrac{rK}{4}$, and this value is attained exactly when $E = \dfrac r2$.
:::

## 직관

[[logistic-growth-equation|로지스틱 방정식]]의 오른쪽 변 $ry(1 - y/K)$의 그래프는 $0$과 $K$에서 $0$이고 가운데 $K/2$에서 높이가 $rK/4$인 산입니다. 일정한 양 $h$를 덜어 내면 산 전체가 $h$만큼 내려앉습니다. $h$가 산의 높이보다 작으면 산이 여전히 가로축을 두 번 지나므로 평형점이 둘 있고, 오른쪽 것이 끌어당깁니다. $h$가 커지면 두 평형점이 서로 다가와 $h = rK/4$에서 한 점으로 만나고, 더 커지면 사라집니다. 그때는 오른쪽 변이 어디서나 음수이므로 어디서 출발하든 줄어듭니다. $r = K = 2$인 경우는 [[one-parameter-equilibria|매개변수에 따라 바뀌는 평형점]]의 예시에서 다른 방법으로 보았습니다.

줄어드는 해가 $0$에 "유한한 시각에" 닿는 것은, 지나가는 구간에서 오른쪽 변이 늘 어떤 정해진 음수 이하이기 때문입니다. 빠르기가 $0$에 가까워지는 평형점 근처라면 한없이 느려질 수 있지만, 출발점과 $0$ 사이에는 평형점이 없습니다.

지금의 크기에 비례해 덜어 내면 이야기가 다릅니다. $ry(1 - y/K) - Ey$는 $(r - E)y - ry^2/K$이므로 $E < r$이면 여전히 로지스틱 방정식이고, 성장률과 환경 수용력만 작아집니다. 양의 평형점이 점점 내려가다가 $E = r$에서 $0$과 만납니다.

두 방식 모두 $rK/4$라는 같은 수가 나옵니다. 산의 높이가 곧 평형을 지키며 덜어 낼 수 있는 가장 큰 양이기 때문입니다. 이 수를 최대 지속 생산량이라 부르기도 합니다. 여기서는 이 방정식에 대한 계산값의 이름일 뿐이고, 실제로 얼마를 거두어야 하는지에 대한 말이 아닙니다.

## 증명

:::idea
오른쪽 변을 완전제곱으로 써서 부호를 읽는다. 유한한 시각에 $0$에 닿는다는 것은, 출발점과 $0$ 사이에서 오른쪽 변이 어떤 음수 이하라는 것에서 나온다.
:::

:::hint
$ry\left(1 - \frac yK\right) - h = \left(\frac{rK}{4} - h\right) - \frac rK\left(y - \frac K2\right)^2$이다.
:::

:::hint
$0 \le y \le y_0$에서 $g(y) \le -m < 0$이면, 해는 시각 $y_0/m$까지 양수로 남아 있을 수 없다.
:::

:::proof
모든 $g$는 다항식이므로 [[continuously-differentiable|연속미분가능]]하고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다. "단조 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호이다. 평형점에서 출발한 해는 상수함수이므로 그 평형점으로 수렴한다. 일정량 수확에서는 전개하여
$$
\begin{aligned}
g(y) &= \Bigl(\frac{rK}{4} - h\Bigr) \\
&\quad - \frac rK\Bigl(y - \frac K2\Bigr)^2
\end{aligned}
$$
임을 안다. 이 등식을 ($\ast$)라 한다.

**(가) 유한한 시각에 $0$에 닿는 조건.** $0 < y_0$이고 양수 $m$이 있어 $0 \le y \le y_0$인 모든 $y$에서 $g(y) \le -m$이면, $u = u_{y_0}$은 유한한 시각에 $0$에 닿는다.

$g(y_0) < 0$이므로 단조 (4)의 (i), (ii)에 의해, $y_0$보다 작은 평형점이 있든 없든 $0 \le t$인 모든 $t \in I_{y_0}$에서 $u(t) \le y_0$이고 $u$는 거기에서 순감소한다. $0 \le t$인 모든 $t \in I_{y_0}$에서 $0 < u(t)$라고 하자. 그러면 그런 $t$에서 $u(t) \in [0, y_0]$이므로 단조 (1)의 (iv)에 의해 $I_{y_0}$은 위로 유계가 아니고, $0$ 이상인 모든 실수가 $I_{y_0}$에 든다. 그 $t$에서 $u'(t) = g(u(t)) \le -m$이므로 $u(t) + mt$는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조감소이고, $u(t) \le y_0 - mt$이다. $t = y_0/m$이면 $u(t) \le 0$이 되어 모순이다.

따라서 $0 < t_1$이고 $u(t_1) \le 0$인 $t_1 \in I_{y_0}$이 있다. $u(0) = y_0 > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $0 < T \le t_1$이고 $u(T) = 0$인 $T$가 있다. $u$가 순감소하므로 $0 \le t < T$이면 $u(t) > u(T) = 0$이다.

**(1)** $s = \sqrt{1 - \frac{4h}{rK}}$라 하면 $0 < s \le 1$이고 $\frac{rK}{4} - h = \frac rK\left(\frac{K}{2}s\right)^2$이다. ($\ast$)에서
$$
g(y) = -\frac rK(y - y_-)(y - y_+)
$$
이다. 따라서 평형점은 $y_-$, $y_+$ 둘이고, $0 < s \le 1$에서 $0 \le y_- < \frac K2 < y_+ \le K$이다. $y_- < y < y_+$이면 $0 < g(y)$이고, $y < y_-$이거나 $y_+ < y$이면 $g(y) < 0$이다. 단조 (5)를 $c = y_+$, 반지름 $y_+ - y_-$로 쓰면 $y_+$는 점근 안정이고, 단조 (6)의 (i)을 $c = y_-$로 쓰면 $y_-$는 불안정이다. $y_- < y_0 < y_+$이면 단조 (2)에 의해, $y_+ < y_0$이면 단조 (4)의 (i)에 의해 $u_{y_0}$은 $y_+$로 수렴한다.

$0 < h$이고 $0 < y_0 < y_-$라 하자. $y \le \frac K2$에서 $\left(y - \frac K2\right)^2$은 순감소하므로 ($\ast$)에 의해 $g$는 $[0, y_0]$에서 순증가한다. 따라서 $0 \le y \le y_0$이면 $g(y) \le g(y_0) < 0$이고, $m = -g(y_0)$으로 (가)를 쓴다.

**(2)** ($\ast$)에서 $g(y) = -\frac rK\left(y - \frac K2\right)^2$이므로 평형점은 $\frac K2$뿐이고 다른 점에서 $g(y) < 0$이다. 단조 (6)의 (ii)에 의해 $\frac K2$은 불안정이다. $\frac K2 < y_0$이면 단조 (4)의 (i)에 의해 $u_{y_0}$은 $\frac K2$로 수렴한다. $0 < y_0 < \frac K2$이면 (1)에서처럼 $g$가 $[0, y_0]$에서 순증가하므로 $m = -g(y_0) > 0$으로 (가)를 쓴다.

**(3)** ($\ast$)에 의해 모든 실수 $y$에서 $g(y) \le \frac{rK}{4} - h < 0$이다. 평형점이 없고, $m = h - \frac{rK}{4}$로 (가)를 쓴다.

**(4)** $g(y) = (r - E)y - \frac rKy^2$이다. $E < r$라 하고 $r_1 = r - E$, $K_1 = K\left(1 - \frac Er\right)$라 하면 둘은 양수이고 $\frac{r_1}{K_1} = \frac rK$이므로 $g(y) = r_1y\left(1 - \frac{y}{K_1}\right)$이다. [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 (2)에 의해 $u_{y_0}$은 $K_1$로 수렴한다.

$r \le E$이면 $0 < y$인 모든 $y$에서 $g(y) \le -\frac rKy^2 < 0$이고 $g(0) = 0$이다. 따라서 $y_0$보다 작은 평형점 가운데 가장 큰 것은 $0$이고, 단조 (4)의 (i)에 의해 $u_{y_0}$은 $0$으로 수렴한다.

끝으로 전개하여
$$
EK\Bigl(1 - \frac Er\Bigr) = \frac{rK}{4} - \frac Kr\Bigl(E - \frac r2\Bigr)^2
$$
임을 안다. $\frac Kr > 0$이므로 이 값은 $\frac{rK}{4}$ 이하이고 같은 것은 정확히 $E = \frac r2$일 때이며, $0 \le \frac r2 < r$이다.
:::

## 예시와 반례

:::example[r = 1, K = 10 에서 덜어 내는 양을 바꾸어 보기]
수는 만든 것입니다. $\frac{rK}{4} = 2.5$입니다.

- $h = 1.6$이면 $\sqrt{1 - 0.64} = 0.6$이므로 $y_- = 2$, $y_+ = 8$입니다. $3$에서 출발한 해는 $8$로 갑니다. $1$에서 출발한 해는 $g(1) = 0.9 - 1.6 = -0.7$이므로, 증명의 (가)에서처럼 늦어도 시각 $\frac{1}{0.7}$, 곧 약 $1.43$에는 $0$에 닿습니다.
- $h = 2.5$이면 평형점은 $5$뿐입니다. $5$에서는 머물지만 $4.9$에서 출발하면 $0$에 닿습니다.
- $h = 2.6$이면 모든 $y$에서 $g(y) \le -0.1$입니다. $10$에서 출발해도 늦어도 시각 $100$에는 $0$에 닿습니다.
:::

:::example[두 방식의 같은 최댓값과 다른 안정]
두 방식 모두 수확량 $\frac{rK}{4}$에서 평형점은 $\frac K2$입니다. 비례 수확에서 $E = \frac r2$이면 $K\left(1 - \frac Er\right) = \frac K2$이기 때문입니다. 그러나 일정량 수확에서 $\frac K2$은 (2)에 의해 불안정이고, 비례 수확에서는 [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 (2)에 의해 점근 안정입니다. 비례 수확에서는 크기가 줄면 덜어 내는 양도 함께 줄기 때문입니다.
:::

:::counterexample[평형점이 0 까지 내려간 뒤에 사라지는 것이 아니다]
덜어 내는 양을 조금씩 늘리면 끌어당기는 평형점도 조금씩 내려가 $0$에 이르고 나서야 없어진다고 짐작하기 쉽습니다. 비례 수확에서는 그렇습니다. 일정량 수확에서는 그렇지 않습니다. $h < \frac{rK}{4}$인 동안 $y_+ > \frac K2$이므로 끌어당기는 평형점은 언제나 $\frac K2$보다 위에 있습니다. 그런데 $h$가 $\frac{rK}{4}$를 조금이라도 넘으면 (3)에 의해 양수에서 출발한 모든 해가 $0$에 닿습니다.
:::

## 확인 질문

:::check[(1)에서 h = 0 이면 마지막 문장은 왜 빠질까요?]
$h = 0$이면 $y_- = 0$이므로 $0 < y_0 < y_-$인 $y_0$이 없습니다. 이때 방정식은 로지스틱 방정식이고, $0 < y_0$인 모든 해가 $y_+ = K$로 갑니다.
:::

:::check[비례 수확에서 E 가 r 이상이면 해가 유한한 시각에 0 에 닿을까요?]
닿지 않습니다. 이때 $0$은 평형점이고, [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (1)의 (ii)에 의해 $0 < y_0$에서 출발한 해는 언제나 양수입니다. $0$으로 수렴하기만 합니다. 일정량 수확에서는 $0 < h$이면 $g(0) = -h < 0$이어서 $0$이 평형점이 아니고, 그래서 지나갈 수 있습니다.
:::

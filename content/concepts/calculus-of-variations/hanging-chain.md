---
title: 매달린 사슬
title_en: The Hanging Chain
aliases: [현수선 문제, 사슬의 모양, 처진 줄의 모양, hanging chain, catenary as a hanging chain]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49J05"]
level: undergrad
summary: 두 점 사이에 매달린 길이가 정해진 사슬의 위치에너지를 단위 속력 곡선들 사이에서 견주면, 가장 작은 것은 정확히 하나이고 그 모양은 현수선이다. 두 점을 잇고 길이가 주어진 현수선이 정확히 하나라는 것을 먼저 보이고, 부분적분과 코시–슈바르츠 부등식으로 최소를 증명한다. 그래프가 아닌 곡선과도 견준다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, continuous-function, intermediate-value-theorem, derivative, derivative-rules, derivative-and-monotonicity, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, cauchy-schwarz-inequality, length-of-a-curve, piecewise-c1-function, variational-functional, catenaries-through-two-points]
proof: full
sources:
  - ref: hollwieser-altarawneh-catenary
    loc: "I절의 마지막 문단 (p.2), III절의 첫 문단 (p.4)"
    checked: original
    note: "앞의 자리는 끝점과 길이가 같은 다른 곡선을 돌린 회전면이 현수면보다 넓다고 증명 없이 적는다. (3)과 같은 양을 길이를 고정하고 견주는 말이다. 뒤의 자리에서 출처는 매달린 사슬이 무게중심이 가장 낮은 모양이라는 것을 받아들이고 최소 회전면과 같은 꼴의 문제라고 적는다. 이 항목은 길이를 고정한 문제를 직접 풀어 증명한다."
  - ref: teschl-ode-dynamical-systems
    loc: "Problem 1.25 (p.19)"
    checked: original
    note: "매달린 사슬의 모양이 만족하는 방정식 y'' = a√(1 + y'²)을 풀라는 문제이다. (2)의 함수는 a = 1/c 인 이 방정식을 만족한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\operatorname{arsinh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이고, $\mathsf{PC}^1[a, b]$와 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $d > 0$이고 $e$는 실수이며 $\Lambda > \sqrt{d^2 + e^2}$이다. $\Lambda$는 사슬의 길이이고, 사슬의 두 끝은 $(0, 0)$과 $(d, e)$에 매달려 있다. 여기서 $y$좌표는 위로 갈수록 크다.

**사슬.** $x$, $y \in \mathsf{PC}^1[0, \Lambda]$이고 $(x(0), y(0)) = (0, 0)$, $(x(\Lambda), y(\Lambda)) = (d, e)$이며 유한 개의 점을 빼고 $x'(s)^2 + y'(s)^2 = 1$인 쌍 $(x, y)$ 전체의 집합을 $\mathscr{K}$라 한다. $s$는 한 끝에서 잰 사슬의 길이이다. $(x, y) \in \mathscr{K}$에 대하여
$$
V(x, y) = \int_0^\Lambda y(s)\,ds
$$
로 둔다. 밀도가 고른 사슬의 위치에너지는 $V$의 양수배이다.

다음이 성립한다.

1. (수 $t$) $\dfrac{\sinh t}{t} = \dfrac{\sqrt{\Lambda^2 - e^2}}{d}$인 $t > 0$이 정확히 하나 있다. 이 $t$로
   $$
   c = \frac{d}{2t}
   $$
   를 정한다.
2. (길이가 $\Lambda$인 현수선) $c' > 0$과 실수 $x_0$, $k$에 대하여 $Y(x) = c'\cosh\bigl((x - x_0)/c'\bigr) + k$로 정한 $Y : [0, d] \to \mathbb{R}$ 가운데 $Y(0) = 0$, $Y(d) = e$이고 그래프의 길이가 $\Lambda$인 것은 정확히 하나이고, 그 $c'$은 (1)의 $c$이다. 이 $Y$의 $x_0$, $k$를 쓰고 $s_1 = c\sinh(x_0/c)$로 두면
   $$
   \begin{aligned}
   \bar{x}(s) &= x_0 + c\operatorname{arsinh}\frac{s - s_1}{c}, \\
   \bar{y}(s) &= \sqrt{c^2 + (s - s_1)^2} + k
   \end{aligned}
   $$
   로 정한 $(\bar{x}, \bar{y})$는 $\mathscr{K}$에 들고, 모든 $s \in [0, \Lambda]$에서 $\bar{y}(s) = Y(\bar{x}(s))$이다.
3. (사슬의 모양) 모든 $(x, y) \in \mathscr{K}$에서 $V(\bar{x}, \bar{y}) \le V(x, y)$이고, 등호는 $(x, y) = (\bar{x}, \bar{y})$일 때만 성립한다.
:::

:::english
Let $d>0$ and $\Lambda>\sqrt{d^2+e^2}$. Consider all pairs $x,y\in\mathsf{PC}^1[0,\Lambda]$ with $x'^2+y'^2=1$ off a finite set that go from $(0,0)$ to $(d,e)$, and put $V(x,y)=\int_0^\Lambda y\,ds$. There is a unique $t>0$ with $\sinh t/t=\sqrt{\Lambda^2-e^2}/d$. With $c=d/(2t)$ there is exactly one curve $Y=c\cosh((x-x_0)/c)+k$ through the two points with length $\Lambda$, and its arc-length parametrization is $\bar x=x_0+c\operatorname{arsinh}((s-s_1)/c)$, $\bar y=\sqrt{c^2+(s-s_1)^2}+k$, where $s_1=c\sinh(x_0/c)$. It is the unique minimizer of $V$. The competing curves need not be graphs.
:::

## 직관

사슬은 위치에너지가 가장 작은 모양으로 멈춥니다. 고른 사슬의 위치에너지는 무게중심의 높이에 비례하므로, 길이를 바꾸지 않고 무게중심을 가장 낮추는 문제입니다. 가운데 한 점을 더 내리려면 양쪽을 팽팽하게 당겨야 하고, 그러면 낮은 곳에 놓이는 사슬이 줄어듭니다. 그 균형이 현수선입니다.

변수로 $x$ 대신 사슬을 따라 잰 길이 $s$를 쓰면 길이가 정해졌다는 조건이 정의역 $[0, \Lambda]$에 들어가 버립니다. 남는 조건은 점마다 속도가 단위벡터라는 것과, 가로로 간 거리의 합이 $d$라는 것입니다.

[[catenaries-through-two-points|두 점을 지나는 현수선]]에서는 현수선이 $c\cosh((x - x_0)/c)$ 꼴이었습니다. 여기서는 위아래로 옮기는 수 $k$가 하나 더 있습니다. 사슬의 높이를 어디서 재든 모양은 같기 때문입니다. 그 대신 길이가 정해져 있어, 두 점을 지나는 현수선이 늘 하나입니다.

## 증명

:::idea
$(s - s_1)/c$의 도함수가 $1/c$이라는 것을 써서 $\int(y - \bar{y})$를 부분적분하면 두 곡선의 단위 속도만 남는다. 두 단위벡터의 내적이 $1$ 이하라는 것이 전부이다.
:::

:::hint
$Y(0) = 0$, $Y(d) = e$에서 얻는 식과 길이의 식을 덧셈 공식으로 정리하고 $\Lambda^2 - e^2$을 계산해 보라.
:::

:::hint
$P(s) = (s - s_1)/c$로 두면 $\bar{y}' = P\,\bar{x}'$이다.
:::

:::proof
"쌍곡 (n)"은 쌍곡코사인과 쌍곡사인의 번호, "조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다.

**(1).** $t > 0$에서 $\sinh t/t$의 도함수는 $(t\cosh t - \sinh t)/t^2$이다. 분자는 $t = 0$에서 $0$이고 도함수가 $t\sinh t > 0$이므로 양수이고, $\sinh t/t$는 순증가이다. $\sinh$의 $0$에서의 미분계수가 $1$이므로 $t$가 $0$에 가까우면 $\sinh t/t$는 $1$에 가깝다. 또 $\exp(t) \ge (1 + t/2)^2 = 1 + t + t^2/4$이고 $\exp(-t) \le 1$이므로 $\sinh t/t \ge 1/2 + t/8$이어서 얼마든지 큰 값을 갖는다. $\Lambda^2 - e^2 > d^2$이므로 $\sqrt{\Lambda^2 - e^2}/d > 1$이고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $t$가 정확히 하나 있다.

**(2).** $c' > 0$, $x_0$, $k$에 대하여 $\tau = d/(2c')$, $\mu = (d - 2x_0)/(2c')$로 두면 $(d - x_0)/c' = \mu + \tau$이고 $-x_0/c' = \mu - \tau$이다. 쌍곡 (5)에 의해
$$
\begin{aligned}
Y(d) - Y(0) &= c'\cosh(\mu + \tau) \\
&\quad - c'\cosh(\mu - \tau) \\
&= 2c'\sinh\mu\sinh\tau
\end{aligned}
$$
이다. $Y'(x) = \sinh\bigl((x - x_0)/c'\bigr)$이고 $\sqrt{1 + (Y')^2} = \cosh\bigl((x - x_0)/c'\bigr)$이므로 [[variational-functional|변분 문제와 범함수]]의 (6)에 의해 그래프의 길이는
$$
\begin{aligned}
&c'\sinh(\mu + \tau) - c'\sinh(\mu - \tau) \\
&\quad = 2c'\cosh\mu\sinh\tau
\end{aligned}
$$
이다. 따라서 $Y$가 조건을 만족하는 것은 정확히 다음 셋이 성립할 때이다.
$$
\begin{aligned}
2c'\sinh\tau\sinh\mu &= e, \\
2c'\sinh\tau\cosh\mu &= \Lambda, \\
k &= -c'\cosh(x_0/c')
\end{aligned}
$$
앞의 두 식이 성립하면 제곱해 빼서 $2c'\sinh\tau = \sqrt{\Lambda^2 - e^2}$을 얻고, $2c' = d/\tau$이므로 $\sinh\tau/\tau = \sqrt{\Lambda^2 - e^2}/d$이다. (1)에 의해 $\tau = t$, $c' = c$이고, $\mu$는 첫 식의 $\sinh\mu$로 정해지며(쌍곡 (6)) $x_0$과 $k$도 정해진다. 거꾸로 $\tau = t$, $c' = c$로 두고 첫 식으로 $\mu$를 정하면 $(2c\sinh t\cosh\mu)^2 = \Lambda^2 - e^2 + e^2 = \Lambda^2$이고 $\cosh\mu > 0$이므로 둘째 식도 성립한다. 그러므로 그런 $Y$는 정확히 하나이다.

$P(s) = (s - s_1)/c$로 쓰자. $\operatorname{arsinh}$의 도함수에 의해
$$
\begin{aligned}
\bar{x}' &= \frac{1}{\sqrt{1 + P^2}}, \\
\bar{y}' &= \frac{P}{\sqrt{1 + P^2}}
\end{aligned}
$$
이므로 $(\bar{x}')^2 + (\bar{y}')^2 = 1$이다. $P(0) = -\sinh(x_0/c)$이므로 $\bar{x}(0) = x_0 - x_0 = 0$이다. 길이의 식에서 $\Lambda = c\sinh\bigl((d - x_0)/c\bigr) + s_1$이므로 $P(\Lambda) = \sinh\bigl((d - x_0)/c\bigr)$이고 $\bar{x}(\Lambda) = d$이다. $P(s) = \sinh\bigl((\bar{x}(s) - x_0)/c\bigr)$이므로 $\bar{y}(s) = c\sqrt{1 + P(s)^2} + k = Y(\bar{x}(s))$이다. 특히 $\bar{y}(0) = 0$, $\bar{y}(\Lambda) = e$이고 $(\bar{x}, \bar{y}) \in \mathscr{K}$이다.

**(3).** $(x, y) \in \mathscr{K}$라 하자. $P' = 1/c$이고 $y - \bar{y}$는 두 끝에서 $0$이므로 조각 (10)에 의해
$$
\begin{aligned}
&V(x, y) - V(\bar{x}, \bar{y}) \\
&\quad = c\int_0^\Lambda P'\,(y - \bar{y}) \\
&\quad = -c\int_0^\Lambda P\,(y' - \bar{y}')
\end{aligned}
$$
이다. $P = \bar{y}'/\bar{x}'$이고 $\bar{x}' > 0$이다. $(x', y')$과 $(\bar{x}', \bar{y}')$은 유한 개의 점을 빼고 단위벡터이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $x'\bar{x}' + y'\bar{y}' \le 1$이다. 따라서
$$
\begin{aligned}
-P(y' - \bar{y}') &= \frac{(\bar{y}')^2 - y'\bar{y}'}{\bar{x}'} \\
&\ge \frac{(\bar{y}')^2 - 1 + x'\bar{x}'}{\bar{x}'} \\
&= x' - \bar{x}'
\end{aligned}
$$
이다. 마지막 등식은 $1 - (\bar{y}')^2 = (\bar{x}')^2$에서 나온다. 적분하면 $\int_0^\Lambda (x' - \bar{x}') = d - d = 0$이므로 $V(x, y) \ge V(\bar{x}, \bar{y})$이다.

등호가 성립하면 조각 (4)에 의해 유한 개의 점을 빼고 $x'\bar{x}' + y'\bar{y}' = 1$이다. 두 단위벡터의 차의 노름의 제곱은 $2 - 2(x'\bar{x}' + y'\bar{y}') = 0$이므로 $x' = \bar{x}'$, $y' = \bar{y}'$이다. 두 곡선의 출발점이 같으므로 조각 (6)에 의해 $(x, y) = (\bar{x}, \bar{y})$이다.
:::

## 예시와 반례

:::example[높이가 같은 두 점]
$d = 2$, $e = 0$, $\Lambda = 2\sinh 1 \approx 2.350$이라 합시다. $\sinh t/t = \sinh 1$이므로 $t = 1$이고 $c = 1$입니다. $\mu = 0$이므로 $x_0 = 1$이고 $Y(x) = \cosh(x - 1) - \cosh 1$입니다. 가운데가 $\cosh 1 - 1 \approx 0.543$만큼 처집니다.
:::

:::example[꺾은 막대와 견주기]
앞의 예에서 같은 길이의 사슬을 가운데 한 점만 당겨 두 선분으로 만들면 깊이는 $\sqrt{(\sinh 1)^2 - 1} \approx 0.617$이고 $V = -\Lambda \cdot 0.617/2 \approx -0.725$입니다. 현수선에서는 $V = 1 - \frac{1}{2}\sinh 2 \approx -0.813$입니다. 가장 낮은 점은 꺾은 쪽이 더 낮지만, 무게중심은 현수선이 더 낮습니다.
:::

:::counterexample[두 끝이 같은 연직선 위에 있을 때]
$d = 0$, $e = 0$이면 $c$를 정하는 식이 뜻을 잃습니다. 이때 단위 속력 곡선은 모든 $s$에서 $y(s) \ge -s$이고 $y(s) \ge -(\Lambda - s)$이므로 $V \ge -\Lambda^2/4$이고, 곧장 내려갔다가 되돌아오는 접힌 사슬에서만 등호가 성립합니다. 이 모양은 현수선이 아닙니다. 그래서 $d > 0$을 가정합니다.
:::

## 확인 질문

:::check[팽팽한 사슬]
$\Lambda = \sqrt{d^2 + e^2}$이면 $\mathscr{K}$에는 어떤 곡선이 있습니까?

---

두 점 사이의 거리와 길이가 같으므로 선분을 단위 속력으로 달리는 곡선 하나뿐입니다. 견줄 것이 없어 최소는 분명하지만, 그것은 현수선이 아닙니다.
:::

:::check[더 긴 사슬]
$d$와 $e$를 그대로 두고 $\Lambda$를 늘리면 $c$는 커집니까, 작아집니까?

---

$\sqrt{\Lambda^2 - e^2}/d$가 커지고 $\sinh t/t$가 순증가이므로 $t$가 커집니다. $c = d/(2t)$이므로 $c$는 작아집니다. $c$가 작을수록 바닥이 더 급하게 휩니다.
:::

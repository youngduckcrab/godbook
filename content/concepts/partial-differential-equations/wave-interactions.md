---
title: 파의 만남을 따라가는 방법
title_en: Following the Interactions of Waves
aliases: [파의 상호작용, 충격파의 합쳐짐, 충격파와 희박파의 만남, wave interactions, shock merging, shock rarefaction interaction]
kind: method
field: partial-differential-equations
msc: ["35L67", "35L65"]
level: grad
summary: 계단 모양의 초깃값에서 나온 충격파와 희박파가 만날 때마다 해를 이어 가는 절차이다. 도약마다 리만 문제를 풀고, 이웃한 파가 처음 만나는 시각을 구하고, 만난 자리에서 새 리만 문제나 충격파의 경로에 대한 상미분방정식을 푼다. 유량함수가 볼록하거나 오목할 때 쓴다.
requires: [integrable-functions-continuous-in-time, entropy-solution, rankine-hugoniot-condition, entropy-condition-for-shocks, l1-contraction-for-entropy-solutions, riemann-problem-with-convex-flux, higher-derivative]
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb 칸 32–36"
    checked: original
    note: "출처는 충격파 둘이 합쳐지는 것과 충격파가 희박파와 만나는 것을 그림으로 보이고 말로 설명한다. 절차와 성질 (가), (나), (다)의 식과 확인은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Rarefaction Waves 와 Shock Waves (612–792행), Asymptotic Behaviour (1462–1479행)"
    checked: original
    note: "1단계에서 쓰는 두 종류의 파와 충격파의 빠르기의 식을 견주었다. Asymptotic Behaviour 의 정리는 유량함수의 이계도함수가 양수이고 초깃값이 유계 구간 밖에서 0 이면 해의 절댓값의 상한에 시각의 제곱근을 곱한 것이 상수로 수렴한다는 것을 증명 없이 적는다. (다)의 상한 √(2/t) 는 이것의 한 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_\infty$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. 충격파와 희박파는 [[riemann-problem-with-convex-flux|볼록 유량의 리만 문제]]의 두 해 $S$, $R$이고, 그 문제의 원점을 점 $(x_0, t_0)$으로 옮긴 것도 그렇게 부른다.

**쓸 수 있는 때.** 초깃값 $f$가 유한 개의 점 $p_1 < \cdots < p_n$에서만 뛰고 그 사이에서 상수이며, 유량함수 $F$가 [[higher-derivative|두 번 연속미분가능]]하고 $f$의 값을 모두 담는 닫힌구간에서 $F'' > 0$이거나 그 구간에서 $F'' < 0$일 때이다.

**절차.**

1. (도약마다) 각 $(p_i, 0)$에서 양쪽 값의 리만 문제를 풀어 충격파나 희박파를 놓는다. 파와 파 사이에는 상수를 둔다.
2. (처음 만나는 시각) 이웃한 두 파에서 마주 보는 가장자리의 식을 같게 놓아 만나는 시각을 구한다. 그 가운데 가장 이른 시각 $t_1$까지는 1단계의 해를 쓴다. 만나는 쌍이 없으면 끝난다.
3. (만난 자리에서)
   - 충격파와 충격파가 만나면 가운데 상태가 사라진다. 만난 점에서 바깥의 두 값으로 새 리만 문제를 푼다.
   - 충격파와 희박파가 만나면 충격파가 부채꼴 안으로 들어간다. 왼쪽 값 $u^-$와 오른쪽 값 $u^+$를 $(\gamma, t)$의 식으로 적고 상미분방정식
     $$
     \gamma'(t) = \frac{F(u^+) - F(u^-)}{u^+ - u^-}
     $$
     을 만난 점을 초깃값으로 하여 푼다. 충격파가 부채꼴의 반대쪽 가장자리에 닿으면 다시 두 상수 사이의 충격파가 된다.
4. (확인) 이어 붙인 함수가 곡선 밖에서 방정식을 만족하는지, 곡선마다 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]이 성립하는지, 도약의 방향이 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]에 맞는지 본다.
5. (되풀이) 새 파와 그 이웃으로 2단계부터 다시 한다.

**안 되는 때.** 초깃값이 상수 조각으로 되어 있지 않을 때, $F$가 볼록하지도 오목하지도 않아 1단계의 식을 쓸 수 없을 때, 3단계의 상미분방정식이 식으로 풀리지 않을 때이다.

이 절차는 다음 성질을 가진다.

- (가) (두 충격파는 하나로 합쳐진다) $a > b > c$이고 $[c, a]$에서 $F'' > 0$이며 $p < q$라 하자. 초깃값이 $x < p$에서 $a$, $p \le x < q$에서 $b$, $x \ge q$에서 $c$라 하고
  $$
  \begin{gathered}
  s_1 = \frac{F(a) - F(b)}{a - b}, \\
  s_2 = \frac{F(b) - F(c)}{b - c}, \\
  s_3 = \frac{F(a) - F(c)}{a - c}
  \end{gathered}
  $$
  로 둔다. $s_1 > s_3 > s_2$이고, 두 충격파는 시각 $t_1 = \frac{q - p}{s_1 - s_2}$에 자리 $x_1 = p + s_1t_1$에서 만난다. $t < t_1$에서는 두 충격파 $x = p + s_1t$, $x = q + s_2t$를 가지고 $t \ge t_1$에서는 $x < x_1 + s_3(t - t_1)$일 때 $a$, 나머지에서 $c$인 함수가 이 초깃값의 엔트로피 해이다.
- (나) (부채꼴과 상수 사이의 충격파) $F(s) = \frac{1}{2}s^2$이고 $x_0$, $t_0$, $c$, $K$가 실수이며 $K \ne 0$이라 하자. 곡선
  $$
  \begin{aligned}
  \gamma(t) &= x_0 + c(t - t_0) \\
  &\quad + K\sqrt{t - t_0}
  \end{aligned}
  $$
  의 $t > t_0$인 점에서 부채꼴의 값 $\frac{\gamma(t) - x_0}{t - t_0}$과 상수 $c$의 평균은 $\gamma'(t)$이다. 부채꼴이 곡선의 왼쪽에 있으면 올레이닉 조건은 $K > 0$일 때, 오른쪽에 있으면 $K < 0$일 때 성립한다.
- (다) (덩어리) $F(s) = \frac{1}{2}s^2$이고 초깃값이 $0 \le x < 1$에서 $1$, 나머지에서 $0$이라 하자. $(x, 0)$에서 이 초깃값이고, $0 < t \le 2$에서
  $$
  u(x, t) = \begin{cases} \dfrac{x}{t} & (0 \le x < t) \\ 1 & (t \le x < 1 + \tfrac{t}{2}) \\ 0 & (\text{나머지}) \end{cases}
  $$
  이며, $t > 2$에서
  $$
  u(x, t) = \begin{cases} \dfrac{x}{t} & (0 \le x < \sqrt{2t}) \\ 0 & (\text{나머지}) \end{cases}
  $$
  인 함수 $u$는 이 초깃값의 $E_\infty$ 위의 엔트로피 해이다. 모든 $t \ge 0$에서 $\int_{\mathbb{R}} u(x, t)\,dx = 1$이고, $t \ge 2$에서 $u(\cdot, t)$의 상한은 $\sqrt{2/t}$이다.
:::

:::english
$E_\infty$ is that of the item on bounded functions continuous in time, and entropy solutions are those of the item on entropy pairs and entropy solutions. Shocks and rarefactions are the two solutions $S$, $R$ of the item on the Riemann problem for a convex flux; the same names are used when the origin of that problem is moved to a point $(x_0, t_0)$.

**When it applies.** The initial value $f$ jumps only at finitely many points $p_1 < \cdots < p_n$ and is constant between them, and the flux function $F$ is twice continuously differentiable with $F'' > 0$, or with $F'' < 0$, on a closed interval containing all values of $f$.

**Procedure.**

1. (At each jump) At each $(p_i, 0)$ solve the Riemann problem with the two neighbouring values and place the resulting shock or rarefaction. Between waves put constants.
2. (The first meeting time) Equate the formulas for the facing edges of two neighbouring waves to find when they meet. Use the solution of step 1 up to the earliest such time $t_1$. If no pair meets, stop.
3. (At the meeting point)
   - When two shocks meet, the middle state disappears. Solve a new Riemann problem at the meeting point with the two outer values.
   - When a shock meets a rarefaction, the shock enters the fan. Write the left value $u^-$ and the right value $u^+$ as expressions in $(\gamma, t)$ and solve the ordinary differential equation
     $$
     \gamma'(t) = \frac{F(u^+) - F(u^-)}{u^+ - u^-}
     $$
     with the meeting point as initial value. When the shock reaches the opposite edge of the fan it becomes again a shock between two constants.
4. (Check) Verify that the glued function satisfies the equation off the curves, that the Rankine–Hugoniot condition holds on each curve, and that the direction of each jump agrees with the entropy condition for shocks.
5. (Repeat) Return to step 2 with the new waves and their neighbours.

**When it fails.** When the initial value does not consist of constant pieces, when $F$ is neither convex nor concave so that the formulas of step 1 are not available, or when the ordinary differential equation of step 3 cannot be solved by a formula.

The procedure has the following properties.

- (a) (Two shocks merge into one) Let $a > b > c$, $F'' > 0$ on $[c, a]$ and $p < q$. Let the initial value be $a$ for $x < p$, $b$ for $p \le x < q$ and $c$ for $x \ge q$, and put
  $$
  \begin{gathered}
  s_1 = \frac{F(a) - F(b)}{a - b}, \\
  s_2 = \frac{F(b) - F(c)}{b - c}, \\
  s_3 = \frac{F(a) - F(c)}{a - c}.
  \end{gathered}
  $$
  Then $s_1 > s_3 > s_2$, and the two shocks meet at time $t_1 = \frac{q - p}{s_1 - s_2}$ at $x_1 = p + s_1t_1$. The function that has the two shocks $x = p + s_1t$, $x = q + s_2t$ for $t < t_1$, and for $t \ge t_1$ equals $a$ when $x < x_1 + s_3(t - t_1)$ and $c$ elsewhere, is the entropy solution with this initial value.
- (b) (A shock between a fan and a constant) Let $F(s) = \frac{1}{2}s^2$ and let $x_0$, $t_0$, $c$, $K$ be real with $K \ne 0$. At the points $t > t_0$ of the curve
  $$
  \begin{aligned}
  \gamma(t) &= x_0 + c(t - t_0) \\
  &\quad + K\sqrt{t - t_0}
  \end{aligned}
  $$
  the mean of the fan value $\frac{\gamma(t) - x_0}{t - t_0}$ and the constant $c$ is $\gamma'(t)$. If the fan lies to the left of the curve, the Oleinik condition holds when $K > 0$; if it lies to the right, when $K < 0$.
- (c) (A block) Let $F(s) = \frac{1}{2}s^2$ and let the initial value be $1$ for $0 \le x < 1$ and $0$ elsewhere. Let $u$ be this initial value at $(x, 0)$, let
  $$
  u(x, t) = \begin{cases} \dfrac{x}{t} & (0 \le x < t) \\ 1 & (t \le x < 1 + \tfrac{t}{2}) \\ 0 & (\text{elsewhere}) \end{cases}
  $$
  for $0 < t \le 2$, and
  $$
  u(x, t) = \begin{cases} \dfrac{x}{t} & (0 \le x < \sqrt{2t}) \\ 0 & (\text{elsewhere}) \end{cases}
  $$
  for $t > 2$. Then $u$ is the entropy solution on $E_\infty$ with this initial value. For every $t \ge 0$ we have $\int_{\mathbb{R}} u(x, t)\,dx = 1$, and for $t \ge 2$ the supremum of $u(\cdot, t)$ is $\sqrt{2/t}$.
:::

## 직관

초깃값이 여러 번 뛰어도 처음 얼마 동안은 도약끼리 서로를 모릅니다. 신호가 유한한 빠르기로 가기 때문입니다. 그동안은 도약마다 따로 푼 리만 문제의 해를 옆으로 늘어놓으면 됩니다. 이웃한 파가 만나는 순간에 비로소 새로 풀 것이 생깁니다.

충격파 둘이 만나면 가운데 상태의 폭이 $0$이 되므로 남는 것은 바깥의 두 값뿐이고, 그것은 다시 리만 문제입니다. 충격파가 부채꼴로 들어가면 한쪽 값이 자리마다 다릅니다. 그래서 충격파의 빠르기가 순간마다 바뀌고 경로가 휘어집니다. 그 경로를 정하는 것은 여전히 랭킨–위고니오 조건 하나입니다.

희박파 둘은 만나지 않습니다. $F'' > 0$일 때 값이 $a < b < c$로 올라가면 왼쪽 부채의 오른쪽 가장자리와 오른쪽 부채의 왼쪽 가장자리가 모두 빠르기 $F'(b)$로 나란히 갑니다.

:::figure{name="wave-interactions" alt="위 그림은 x–t 평면에서 0에서 나온 충격파가 1에서 나온 부채꼴 안으로 들어가 휘어지며 나아가는 모습이다. 아래 그림은 시각 5의 해의 그래프로, 1에서 떨어진 뒤 비스듬히 올라 0.5가 된다."}
버거스 방정식에서 초깃값이 $x < 0$이면 $1$, $0 \le x < 1$이면 $0$, $x \ge 1$이면 $b$인 해입니다. 위는 $(x, t)$ 평면의 충격파(굵은 선)와 희박파(부채꼴), 아래는 시각 $t$의 그래프입니다. $b = \frac{1}{2}$은 아래의 둘째 예시이고, $b < 0$으로 바꾸면 (가)처럼 두 충격파가 하나로 합쳐집니다. $b = 1$이면 충격파는 부채꼴의 반대쪽 가장자리에 닿지 못합니다.
:::

## 왜 올바른가

4단계의 확인이 통과하면 그 함수는 엔트로피 해이고, [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)에 의해 그것 하나뿐입니다. 1–3단계는 후보를 찾는 길이고, 옳다는 근거는 4단계가 줍니다. 아래에서 "RH"는 랭킨–위고니오 조건의 번호이고 "충격파"는 충격파의 엔트로피 조건의 번호입니다. 세 성질에 나오는 함수는 모두 유계이고, 유한 개의 곡선 밖에서 연속이며 $t > 0$이면 연속미분가능합니다. 또 끝점을 뺀 곡선의 점에서 양쪽으로 연속으로 늘어나므로 RH (1)의 (ii)에 의해 조각마다 매끄럽습니다. 곡선의 끝점이 곡선점일 때에는, 그 점의 양쪽 값과 빠르기가 같은 곡선에서 가까운 점들의 값과 빠르기의 극한이므로 두 조건이 끝점까지 넘어갑니다.

**(가).** $s_3$은 $s_1$과 $s_2$를 길이 $a - b$와 $b - c$로 가중평균한 값입니다. [[riemann-problem-with-convex-flux|볼록 유량의 리만 문제]]의 (1)을 두 도약에 쓰면 $s_1 > F'(b) > s_2$입니다. 따라서 $s_1 > s_3 > s_2$입니다. $p + s_1t = q + s_2t$를 풀면 $t_1$을 얻습니다. 세 곡선은 모두 선분이나 반직선이고 그 밖에서 함수는 국소적으로 상수입니다. 도약은 $a$에서 $b$, $b$에서 $c$, $a$에서 $c$로 모두 내려가고 빠르기는 $s_1$, $s_2$, $s_3$이므로 RH (2)와 충격파 (4), (1)에 의해 엔트로피 해입니다.

**(나).** $\theta = t - t_0$이라 하면 부채꼴의 값은 $c + K/\sqrt{\theta}$이고
$$
\begin{aligned}
&\frac{1}{2}\Bigl(c + \frac{K}{\sqrt{\theta}} + c\Bigr) \\
&\quad = c + \frac{K}{2\sqrt{\theta}} = \gamma'(t)
\end{aligned}
$$
입니다. 이 꼴을 찾으려면 $y = \gamma - x_0 - c\theta$로 두면 됩니다. $\gamma' = \frac{1}{2}\bigl(\frac{\gamma - x_0}{\theta} + c\bigr)$은 $y' = \frac{y}{2\theta}$가 되고, 변수를 나누면 $y = K\sqrt{\theta}$입니다. 상수 $K$는 만난 점에서 정합니다. 버거스 방정식에서 올레이닉 조건은 왼쪽 값이 오른쪽 값보다 크다는 것이므로(충격파 (4)), 부채꼴이 왼쪽이면 $K/\sqrt{\theta} > 0$, 오른쪽이면 $K/\sqrt{\theta} < 0$이어야 합니다.

**(다).** 곡선은 $x = 0$($t \ge 0$), $x = t$($0 \le t \le 2$), $x = 1 + \frac{t}{2}$($0 \le t \le 2$), $x = \sqrt{2t}$($t \ge 2$)이고 모두 유한 개의 점에서만 만납니다. $t = 2$에서 가운데 셋은 점 $(2, 2)$에 모입니다. 부채꼴 안에서 $\partial_2u + u\,\partial_1u = -\frac{x}{t^2} + \frac{x}{t}\cdot\frac{1}{t} = 0$입니다. $x = 0$과 $x = t$에서는 도약이 $0$입니다. $x = 1 + \frac{t}{2}$에서는 $1$에서 $0$으로 내려가고 빠르기가 $\frac{1}{2}$입니다. $x = \sqrt{2t}$는 (나)에서 $x_0 = t_0 = c = 0$, $K = \sqrt{2}$인 경우입니다. RH (2)와 충격파 (4), (1)에 의해 $u$는 엔트로피 해입니다. 적분은 $0 < t \le 2$에서 $\frac{t}{2} + \bigl(1 + \frac{t}{2} - t\bigr) = 1$이고 $t \ge 2$에서 $\frac{(\sqrt{2t})^2}{2t} = 1$입니다. 상한은 $\frac{\sqrt{2t}}{t} = \sqrt{2/t}$입니다.

## 예시와 반례

:::example[두 충격파가 합쳐지는 문제]
버거스 방정식에서 초깃값이 $x < 0$이면 $2$, $0 \le x < 1$이면 $1$, $x \ge 1$이면 $0$이라 합시다.

**1단계.** 두 도약이 모두 내려가므로 충격파 둘입니다. 빠르기는 $\frac{2 + 1}{2} = \frac{3}{2}$과 $\frac{1 + 0}{2} = \frac{1}{2}$이고 경로는 $x = \frac{3}{2}t$와 $x = 1 + \frac{1}{2}t$입니다.

**2단계.** $\frac{3}{2}t = 1 + \frac{1}{2}t$에서 $t_1 = 1$, $x_1 = \frac{3}{2}$입니다.

**3단계.** 바깥의 두 값은 $2$와 $0$이므로 빠르기 $1$인 충격파 하나가 남습니다. 경로는 $x = \frac{3}{2} + (t - 1) = t + \frac{1}{2}$입니다.

**4단계.** (가)에 의해 이 함수가 엔트로피 해입니다. 충격파가 하나뿐이므로 더 만날 것이 없습니다.
:::

:::example[처음부터 끝까지: 충격파가 부채꼴을 지나간다]
버거스 방정식에서 초깃값이 $x < 0$이면 $1$, $0 \le x < 1$이면 $0$, $x \ge 1$이면 $\frac{1}{2}$이라 합시다.

**1단계.** $x = 0$에서는 $1$에서 $0$으로 내려가므로 빠르기 $\frac{1}{2}$의 충격파입니다. $x = 1$에서는 $0$에서 $\frac{1}{2}$로 올라가므로 희박파 $\frac{x - 1}{t}$이고, $1 \le x \le 1 + \frac{t}{2}$를 차지합니다.

**2단계.** 마주 보는 가장자리는 $x = \frac{t}{2}$와 $x = 1$입니다. $t_1 = 2$에 $x_1 = 1$에서 만납니다.

**3단계.** 왼쪽 값은 상수 $1$이고 오른쪽은 $(1, 0)$에서 나온 부채꼴입니다. (나)에서 $x_0 = 1$, $t_0 = 0$, $c = 1$이므로 $\gamma(t) = 1 + t + K\sqrt{t}$이고, $\gamma(2) = 1$에서 $K = -\sqrt{2}$입니다. 경로는
$$
\gamma(t) = 1 + t - \sqrt{2t}
$$
입니다. 부채꼴이 오른쪽에 있고 $K < 0$이므로 도약의 방향이 맞습니다.

**다시 2단계.** 부채꼴의 오른쪽 가장자리 $x = 1 + \frac{t}{2}$에 닿는 것은 $\frac{t}{2} = \sqrt{2t}$, 곧 $t = 8$이고 자리는 $x = 5$입니다. 그때 오른쪽 값은 $\frac{5 - 1}{8} = \frac{1}{2}$입니다.

**다시 3단계.** $t \ge 8$에서는 $1$과 $\frac{1}{2}$ 사이의 충격파이고 빠르기가 $\frac{3}{4}$이므로 $x = 5 + \frac{3}{4}(t - 8)$입니다. $\gamma'(8) = 1 - \frac{\sqrt{2}}{2\sqrt{8}} = \frac{3}{4}$이어서 경로가 매끄럽게 이어집니다.

**4단계.** 부채꼴의 두 가장자리에서는 도약이 $0$이고, 충격파에서는 왼쪽 값 $1$이 늘 더 큽니다.
:::

:::counterexample[파를 겹쳐 더하면 해가 아니다]
첫 예시의 두 충격파를 만난 뒤에도 그대로 통과시켜 봅시다. $x < \frac{3}{2}t$에서 $1$이고 나머지에서 $0$인 함수와, $x < 1 + \frac{1}{2}t$에서 $1$이고 나머지에서 $0$인 함수의 합을 $v$라 합니다. $0 \le t < 1$에서는 맞는 해입니다. $t > 1$이면 $x = 1 + \frac{1}{2}t$가 더 왼쪽에 있으므로 거기서 값이 $2$에서 $1$로 떨어지는데, 빠르기는 $\frac{1}{2}$이고 필요한 값은 $\frac{3}{2}$입니다. 랭킨–위고니오 조건이 깨지므로 약한 해가 아닙니다. 선형 방정식의 파는 겹쳐 지나가지만 여기서는 그럴 수 없습니다.
:::

## 확인 질문

:::check[(다)의 해에서 높이가 $\frac{1}{10}$ 이하가 되는 것은 언제부터이고, 그때 덩어리는 얼마나 넓은가?]
$\sqrt{2/t} \le \frac{1}{10}$은 $t \ge 200$입니다. $t = 200$일 때 덩어리는 $0 \le x < \sqrt{400} = 20$을 차지합니다. 밑변이 $20$이고 높이가 $\frac{1}{10}$인 삼각형이므로 넓이는 여전히 $1$입니다.
:::

:::check[(다)에서 왼쪽 가장자리 $x = 0$이 움직이지 않는 까닭은 무엇인가?]
왼쪽의 값이 $0$이고 부채꼴의 왼쪽 가장자리의 빠르기는 $F'(0) = 0$이기 때문입니다. 초깃값 전체에 상수 $c$를 더하면 바탕이 빠르기 $c$로 움직입니다. $v(x, t) = u(x - ct, t) + c$가 그 해이고 가장자리는 $x = ct$가 됩니다.
:::

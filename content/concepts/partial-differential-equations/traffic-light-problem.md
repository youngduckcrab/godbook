---
title: 신호등 문제
title_en: The Traffic Light Problem
aliases: [신호등과 교통 흐름, 빨간불 뒤의 줄, traffic light problem, red light and green light in the LWR model, queue at a traffic light]
kind: proposition
field: partial-differential-equations
msc: ["35L65", "35L67", "90B20"]
level: grad
summary: 일정한 밀도로 흐르던 길의 신호등이 잠시 빨간불이었다가 파란불로 바뀌는 문제를 끝까지 푼다. 빨간불 동안 양쪽으로 가는 두 충격파, 파란불 뒤의 희박파, 희박파가 두 충격파를 따라잡은 뒤의 경로를 모두 식으로 구하고, 줄이 신호등을 완전히 빠져나가는 시각과 그런 시각이 없는 경우를 가린다.
requires: [conservation-law, integrable-functions-continuous-in-time, entropy-solution, riemann-problem-with-convex-flux, weak-solution-of-a-conservation-law, continuously-differentiable, entropy-condition-for-shocks, rankine-hugoniot-condition, l1-contraction-for-entropy-solutions]
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow.ipynb, The LWR model 칸 5–9, Example: Traffic jam 칸 10–12, Speed of a shock wave 칸 13–19, Example: green light 칸 20–24, Entropy condition 칸 25–26"
    checked: original
    note: "유량함수 ρ(1 − ρ)의 모형, 밀도가 1 인 곳에 뒤에서 차가 올 때의 충격파의 빠르기 −ρ_ℓ, 파란불이 켜질 때의 희박파를 가져왔다. 앞이 막힌 까닭의 하나로 빨간불을 든다(칸 10). 파란불의 앞이 비어 있을 때의 해(칸 21)는 −t < x < t 에서 (1 − x/t)/2 이고, (3)에서 희박파가 두 충격파에 닿기 전의 가운데 부분과 같다. 출처의 두 예는 도약이 하나인 리만 문제이다. 빨간불과 파란불을 잇고 충격파와 희박파의 만남을 따라간 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F(\rho) = \rho(1 - \rho)$이다. 곧 [[conservation-law|보존법칙]] $\partial_2\rho + \partial_1(F(\rho)) = 0$은 가장 큰 밀도와 가장 큰 빠르기를 $1$로 잡은 교통 흐름의 모형이고, 밀도가 $\rho$인 곳의 차는 빠르기 $1 - \rho$로 오른쪽으로 간다. $E_\infty$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. $0 < \rho_0 < 1$, $T > 0$이고 $q = F(\rho_0) = \rho_0(1 - \rho_0)$로 둔다.

**문제.** 신호등은 $x = 0$에 있고 시각 $0$의 밀도는 어디서나 $\rho_0$이다. $0 \le t \le T$는 빨간불, $t > T$는 파란불이다.

- (빨간불의 조건) 신호등의 바로 왼쪽에는 차가 가득 차 밀도가 $1$이고, 바로 오른쪽은 비어 밀도가 $0$이라고 본다. 그래서 $0 \le t \le T$에서, $x < 0$인 곳의 밀도는 왼쪽 값이 $\rho_0$, 오른쪽 값이 $1$인 [[riemann-problem-with-convex-flux|리만 문제]]의 해의 $x < 0$인 부분으로, $x \ge 0$인 곳의 밀도는 왼쪽 값이 $0$, 오른쪽 값이 $\rho_0$인 리만 문제의 해의 $x \ge 0$인 부분으로 정한다. 두 해는 그 항목의 충격파 $S$로 잡는다.
- (파란불의 조건) $t \ge T$에서는 시각 $T$의 밀도를 초깃값으로 하는 $F$의 엔트로피 해이다.

파란불이 켜진 뒤의 시각을 $s = t - T$로 쓰고
$$
s_- = \frac{\rho_0T}{1 - \rho_0}, \qquad s_+ = \frac{(1 - \rho_0)T}{\rho_0}
$$
로 둔다. 다음이 성립한다.

1. (빨간불) $0 \le t \le T$에서 밀도는
   $$
   \begin{aligned}
   &\rho(x, t) = \\
   &\ \begin{cases} \rho_0 & (x < -\rho_0t) \\ 1 & (-\rho_0t \le x < 0) \\ 0 & (0 \le x < (1 - \rho_0)t) \\ \rho_0 & (x \ge (1 - \rho_0)t) \end{cases}
   \end{aligned}
   $$
   이다. 신호등의 양쪽에서 유량은 $F(1) = F(0) = 0$이고, $\int_{\mathbb{R}} (\rho(x, t) - \rho_0)\,dx = 0$이다. $E_T$에서 이 $\rho$는 초깃값이 $\rho_0$인 $F$의 [[weak-solution-of-a-conservation-law|약한 해]]이지만 엔트로피 해는 아니다.
2. (**두 충격파의 경로**) $s \ge 0$에서 $\beta(s)$와 $\alpha(s)$를 다음과 같이 정한다.
   - $s \le s_-$이면 $\beta(s) = -\rho_0(T + s)$, $s > s_-$이면 $\beta(s) = (1 - 2\rho_0)s - 2\sqrt{qTs}$이다.
   - $s \le s_+$이면 $\alpha(s) = (1 - \rho_0)(T + s)$, $s > s_+$이면 $\alpha(s) = (1 - 2\rho_0)s + 2\sqrt{qTs}$이다.

   $\beta$와 $\alpha$는 $[0, \infty)$에서 연속이고 $(0, \infty)$에서 [[continuously-differentiable|연속미분가능]]하며 $\beta < \alpha$이다. $s \le s_-$이면 $\beta(s) \le -s$, $s > s_-$이면 $\beta(s) > -s$이고, $s \le s_+$이면 $\alpha(s) \ge s$, $s > s_+$이면 $\alpha(s) < s$이다.
3. (**파란불**) $s \ge 0$에서 $r(x, s)$를 다음과 같이 정한다.
   - $x < \beta(s)$이거나 $x \ge \alpha(s)$이면 $\rho_0$이다.
   - $\beta(s) \le x < -s$이면 $1$이다.
   - $\beta(s) \le x < \alpha(s)$이고 $-s \le x < s$이면 $\frac12\bigl(1 - \frac xs\bigr)$이다.
   - $s \le x < \alpha(s)$이면 $0$이다.

   $r$은 초깃값이 $r(x, 0) = \rho(x, T)$인 $E_\infty$ 위의 $F$의 엔트로피 해이다. 따라서 $t \ge T$의 밀도는 $r(x, t - T)$와 거의 같다.
4. (**줄이 신호등을 빠져나가는 시각**) $\rho_0 \ne \frac12$일 때
   $$
   s^* = \frac{4qT}{(1 - 2\rho_0)^2}
   $$
   로 둔다.
   - (i) $\rho_0 < \frac12$이면 $s^* > s_-$이고, $\beta(s)$는 $0 < s < s^*$에서 음수, $s = s^*$에서 $0$, $s > s^*$에서 양수이다. $\beta$의 최솟값은 $-\dfrac{qT}{1 - 2\rho_0}$이고 $s = \frac14s^*$에서만 이 값을 가진다.
   - (ii) $\rho_0 \ge \frac12$이면 모든 $s \ge 0$에서 $\beta(s) < 0$이고 $s \to \infty$일 때 $\beta(s) \to -\infty$이다. 곧 줄의 끝은 신호등을 지나지 못한다.
   - (iii) 신호등 자리의 유량은 $\rho_0 \ne \frac12$이면 $0 < s < s^*$에서 $F(r(0, s)) = \frac14$, $s > s^*$에서 $q$이고, $\rho_0 = \frac12$이면 모든 $s > 0$에서 $\frac14 = q$이다. $\rho_0 \ne \frac12$일 때 $\bigl(\tfrac14 - q\bigr)s^* = qT$이다. 곧 빨간불 동안 지나가지 못한 양이 시각 $s^*$에 꼭 메워진다.
5. (남는 흔적) $s \ge \max(s_-, s_+)$이면
   $$
   \sup_{x \in \mathbb{R}} |r(x, s) - \rho_0| = \sqrt{\frac{qT}{s}}
   $$
   이다.
:::

:::english
Let $F(\rho) = \rho(1 - \rho)$: the conservation law $\partial_2\rho + \partial_1(F(\rho)) = 0$ is the model of traffic flow with the largest density and the largest speed normalized to $1$, and cars at density $\rho$ move to the right with speed $1 - \rho$. The domain $E_\infty$, almost equality and entropy solutions are as in the entries on bounded functions continuous in time and on entropy solutions. Let $0 < \rho_0 < 1$, $T > 0$ and $q = F(\rho_0) = \rho_0(1 - \rho_0)$.

**Problem.** The light is at $x = 0$ and the density at time $0$ is $\rho_0$ everywhere. The light is red for $0 \le t \le T$ and green for $t > T$.

- (Red light) Just to the left of the light the road is full, with density $1$, and just to the right it is empty, with density $0$. So for $0 \le t \le T$ the density at $x < 0$ is defined as the part in $x < 0$ of the solution of the Riemann problem with left value $\rho_0$ and right value $1$, and the density at $x \ge 0$ as the part in $x \ge 0$ of the solution of the Riemann problem with left value $0$ and right value $\rho_0$. Both solutions are taken to be the shocks $S$ of that entry.
- (Green light) For $t \ge T$ the density is an entropy solution for $F$ whose initial value is the density at time $T$.

Write $s = t - T$ for the time after the light turns green, and put $s_- = \rho_0T/(1 - \rho_0)$ and $s_+ = (1 - \rho_0)T/\rho_0$. The following hold.

1. (Red light) For $0 \le t \le T$ the density is $\rho_0$ for $x < -\rho_0t$, $1$ for $-\rho_0t \le x < 0$, $0$ for $0 \le x < (1 - \rho_0)t$ and $\rho_0$ for $x \ge (1 - \rho_0)t$. On both sides of the light the flux is $F(1) = F(0) = 0$, and $\int_{\mathbb{R}} (\rho(x, t) - \rho_0)\,dx = 0$. On $E_T$ this $\rho$ is a weak solution for $F$ with initial value $\rho_0$, but not an entropy solution.
2. (The paths of the two shocks) For $s \ge 0$ let $\beta(s) = -\rho_0(T + s)$ if $s \le s_-$ and $\beta(s) = (1 - 2\rho_0)s - 2\sqrt{qTs}$ if $s > s_-$; let $\alpha(s) = (1 - \rho_0)(T + s)$ if $s \le s_+$ and $\alpha(s) = (1 - 2\rho_0)s + 2\sqrt{qTs}$ if $s > s_+$. Then $\beta$ and $\alpha$ are continuous on $[0, \infty)$ and continuously differentiable on $(0, \infty)$, and $\beta < \alpha$. If $s \le s_-$ then $\beta(s) \le -s$, and if $s > s_-$ then $\beta(s) > -s$; if $s \le s_+$ then $\alpha(s) \ge s$, and if $s > s_+$ then $\alpha(s) < s$.
3. (Green light) For $s \ge 0$ define $r(x, s)$ to be $\rho_0$ if $x < \beta(s)$ or $x \ge \alpha(s)$, $1$ if $\beta(s) \le x < -s$, $\frac12(1 - \frac{x}{s})$ if $-s \le x < s$ and $\beta(s) \le x < \alpha(s)$, and $0$ if $s \le x < \alpha(s)$. Then $r$ is an entropy solution for $F$ on $E_\infty$ with initial value $r(x, 0) = \rho(x, T)$. Hence the density for $t \ge T$ is almost equal to $r(x, t - T)$.
4. (When the queue has passed the light) For $\rho_0 \ne \frac12$ put $s^* = 4qT/(1 - 2\rho_0)^2$.
   - (i) If $\rho_0 < \frac12$, then $s^* > s_-$, and $\beta(s)$ is negative for $0 < s < s^*$, zero at $s = s^*$ and positive for $s > s^*$. The minimum of $\beta$ is $-qT/(1 - 2\rho_0)$, attained only at $s = \frac14s^*$.
   - (ii) If $\rho_0 \ge \frac12$, then $\beta(s) < 0$ for all $s \ge 0$ and $\beta(s) \to -\infty$ as $s \to \infty$: the tail of the queue never passes the light.
   - (iii) The flux at the light is, if $\rho_0 \ne \frac12$, equal to $F(r(0, s)) = \frac14$ for $0 < s < s^*$ and to $q$ for $s > s^*$; if $\rho_0 = \frac12$ it is $\frac14 = q$ for all $s > 0$. If $\rho_0 \ne \frac12$, then $(\frac14 - q)s^* = qT$: the amount that could not pass during the red light is exactly made up at time $s^*$.
5. (What remains) If $s \ge \max(s_-, s_+)$, then $\sup_{x \in \mathbb{R}} |r(x, s) - \rho_0| = \sqrt{qT/s}$.
:::

## 직관

빨간불이 켜지면 두 가지 소식이 길을 따라 퍼집니다. 뒤로는 "앞이 막혔다"는 소식이 줄의 끝과 함께 가고, 앞으로는 "뒤에서 오는 차가 없다"는 소식이 마지막으로 신호를 지난 차와 함께 갑니다. 앞쪽 충격파의 빠르기가 $1 - \rho_0$인 것은 그 차의 빠르기가 바로 $1 - \rho_0$이기 때문입니다. 뒤쪽의 빠르기 $\rho_0$은 차가 쌓이는 속도입니다.

파란불이 켜지면 셋째 소식이 나갑니다. 맨 앞의 차가 떠나고 그 뒤의 차가 차례로 움직이며 줄이 풀립니다. 풀림은 뒤로 빠르기 $1$로 가므로 빠르기 $\rho_0$으로 물러나는 줄의 끝을 반드시 따라잡습니다. 따라잡힌 뒤에는 멈춘 차가 없습니다. 그러나 느리게 가는 빽빽한 무리가 남아 있고, 그 뒤끝 $\beta$가 아직 신호등의 왼쪽에 있습니다.

(4)의 시각은 미분방정식 없이 셈만으로도 나옵니다. 빨간불 동안 평소라면 지나갔을 $qT$가 밀렸습니다. 파란불 뒤에는 길이 낼 수 있는 최대 유량 $\frac14$로 차가 나가므로 평소보다 단위 시간마다 $\frac14 - q$만큼 더 나갑니다. 밀린 양을 이 여유로 나누면 $s^*$입니다. $\rho_0$이 $\frac12$에 가까우면 여유가 거의 없어 $s^*$이 아주 커집니다.

$\rho_0 > \frac12$이면 평소의 유량이 이미 $\frac14$보다 작은데도 줄의 끝은 신호등을 지나지 못합니다. 빽빽한 길에서는 밀도의 흔들림 자체가 뒤로 가기 때문입니다. 이때에는 앞쪽 충격파 $\alpha$가 $s^*$에 신호등을 거꾸로 지나 뒤로 갑니다. 막힌 곳을 이미 지난 차가 한참 뒤의 정체를 만난다는 경험과 같은 현상입니다.

## 증명

:::idea
만나는 파가 셋뿐이므로 해의 꼴을 먼저 짐작할 수 있습니다. 줄의 끝과 빈 길의 끝, 두 충격파 사이에 희박파가 퍼지고, 희박파가 충격파에 닿은 뒤에는 충격파의 경로가 상미분방정식을 따릅니다. 이 방정식은 이차식 유량에서 식으로 풀립니다. 식을 얻었으면 조각마다 매끄러운 함수의 판정으로 엔트로피 해임을 확인하고, 유일성으로 그것이 답이라고 말합니다.
:::

:::hint
$F$의 그래프에서 두 점 $(a, F(a))$, $(b, F(b))$를 잇는 현의 기울기는 $1 - a - b$입니다. 희박파의 값 $\frac12(1 - \frac xs)$와 $\rho_0$을 넣어 보십시오.
:::

:::hint
$\beta(s) = cs - K\sqrt{s}$ 꼴이면 $\beta(s)/s$와 $\beta'(s)$가 모두 $c$와 $1/\sqrt{s}$로 적힙니다.
:::

:::hint
$F$는 오목합니다. 어느 쪽으로 뛰는 도약이 허용되는지 먼저 정하고, $x = 0$에서 $1$이 $0$으로 뛰는 빨간불의 도약을 거기에 비추어 보십시오.
:::

:::proof
$a \ne b$이면 $F(a) - F(b) = (a - b)(1 - a - b)$이므로 $F$의 그래프의 두 점을 잇는 현의 기울기는 $1 - a - b$이다. $F'' = -2 < 0$이므로 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 (4)에 의해, 왼쪽 값이 오른쪽 값보다 작은 도약에서는 올레이닉 조건이 성립하고 왼쪽 값이 더 큰 도약에서는 성립하지 않는다. $c = 1 - 2\rho_0$으로 둔다.

**(1)의 증명.** 볼록 유량의 리만 문제의 (4)를 $F'' < 0$인 경우로 쓴다. 왼쪽 값 $\rho_0$, 오른쪽 값 $1$의 충격파의 빠르기는 $1 - \rho_0 - 1 = -\rho_0$이고, 왼쪽 값 $0$, 오른쪽 값 $\rho_0$의 충격파의 빠르기는 $1 - \rho_0$이다. 앞의 해의 $x < 0$인 부분과 뒤의 해의 $x \ge 0$인 부분을 적으면 (1)의 식이다. 적분은 $(1 - \rho_0)\rho_0t - \rho_0(1 - \rho_0)t = 0$이다.

$E_T$에서 세 직선 $x = -\rho_0t$, $x = 0$, $x = (1 - \rho_0)t$($0 \le t < T$)는 $(0, 0)$에서만 만난다. 이 직선들 밖에서 $\rho$는 국소적으로 상수이고 직선의 양쪽에서도 상수이므로, [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (1)의 (ii)에 의해 $\rho$는 세 직선의 합집합 밖에서 조각마다 매끄럽다. 세 직선에서 현의 기울기는 차례로 $-\rho_0$, $1 - 1 - 0 = 0$, $1 - \rho_0$이고 모두 직선의 빠르기와 같다. 그 항목의 (2)에 의해 $\rho$는 약한 해이고, $\rho(x, 0) = \rho_0$이다. 직선 $x = 0$에서는 $1$에서 $0$으로 내려가므로 올레이닉 조건이 깨진다. 충격파의 엔트로피 조건의 (1)에 의해 $\rho$는 엔트로피 해가 아니다.

**(2)의 증명.** $\sqrt{qTs_-} = \rho_0T = (1 - \rho_0)s_-$이고 $\sqrt{qTs_+} = (1 - \rho_0)T = \rho_0s_+$이다.

$s = s_-$에서 첫 식은 $-\rho_0\bigl(T + s_-\bigr) = -\frac{\rho_0T}{1 - \rho_0} = -s_-$이고 둘째 식은 $(1 - 2\rho_0)s_- - 2(1 - \rho_0)s_- = -s_-$이다. 도함수는 첫 식에서 $-\rho_0$, 둘째 식에서 $c - \sqrt{qT/s_-} = (1 - 2\rho_0) - (1 - \rho_0) = -\rho_0$이다. 따라서 $\beta$는 연속이고 $(0, \infty)$에서 연속미분가능하다. 같은 계산으로 $\alpha(s_+) = s_+$이고 도함수는 양쪽 식에서 모두 $1 - \rho_0$이다.

$s \le s_-$이면 $\beta(s) + s = (1 - \rho_0)s - \rho_0T \le 0$이다. $s > s_-$이면
$$
\begin{aligned}
&\beta(s) + s \\
&\ = 2\sqrt{s}\,\bigl((1 - \rho_0)\sqrt{s} - \sqrt{qT}\bigr)
\end{aligned}
$$
이고 $(1 - \rho_0)\sqrt{s_-} = \sqrt{qT}$이므로 이 값은 양수이다. $s \le s_+$이면 $\alpha(s) - s = (1 - \rho_0)T - \rho_0s \ge 0$이고, $s > s_+$이면 $\alpha(s) - s = 2\sqrt{s}\,(\sqrt{qT} - \rho_0\sqrt{s}) < 0$이다.

$\beta < \alpha$를 보인다. $s \le s_-$이면 $\beta(s) < cs$이다. $-\rho_0(T + s) - cs = -\rho_0T - (1 - \rho_0)s < 0$이기 때문이다. $s > s_-$이면 둘째 식에서 $\beta(s) < cs$이다. 마찬가지로 $s \le s_+$이면 $\alpha(s) - cs = (1 - \rho_0)T + \rho_0s > 0$이고 $s > s_+$이면 둘째 식에서 $\alpha(s) > cs$이다.

**(3)의 증명.** $0 < s$이고 $-s \le x < s$일 때 $p(x, s) = \frac12(1 - \frac xs)$로 쓴다. $s = 0$이면 정의의 둘째 경우는 $-\rho_0T \le x < 0$, 넷째 경우는 $0 \le x < (1 - \rho_0)T$이고 셋째 경우의 조건을 만족하는 $x$는 없으므로 $r(x, 0) = \rho(x, T)$이다.

곡선 $x = \beta(s)$와 $x = \alpha(s)$($s \ge 0$), $x = -s$($0 \le s \le s_-$), $x = s$($0 \le s \le s_+$)를 생각한다. (2)에 의해 이들은 $(0, 0)$, $(-s_-, s_-)$, $(s_+, s_+)$에서만 만난다. $Z$를 네 곡선의 합집합이라 하자. $E_\infty - Z$의 점의 가까이에서 $r$은 상수이거나 $p$와 같으므로 연속이고, $s > 0$이면 연속미분가능하다. $r$의 값은 $[0, 1]$에 든다. 만나는 점을 뺀 곡선의 점에서는 양쪽에서 연속으로 늘어난다. 따라서 랭킨–위고니오 조건의 (1)의 (ii)에 의해 $r$은 $Z$ 밖에서 조각마다 매끄럽다.

$p$가 나오는 곳에서는
$$
\begin{aligned}
&\partial_2p + (1 - 2p)\,\partial_1p \\
&\quad = \frac{x}{2s^2} + \frac xs\cdot\Bigl(-\frac{1}{2s}\Bigr) = 0
\end{aligned}
$$
이고, 나머지에서는 $r$이 국소적으로 상수이다. 그러므로 $Z$ 밖에서 방정식이 성립한다.

곡선점에서 두 조건을 확인한다.

- $x = -s$의 양쪽 값은 모두 $1$이고 $x = s$의 양쪽 값은 모두 $0$이다. 도약이 $0$이므로 두 조건이 모두 성립한다.
- $x = \beta(s)$, $0 < s < s_-$: 왼쪽 값은 $\rho_0$, 오른쪽 값은 $1$이다. 현의 기울기는 $-\rho_0 = \beta'(s)$이고 $\rho_0 < 1$이다.
- $x = \beta(s)$, $s > s_-$: 왼쪽 값은 $\rho_0$이고 오른쪽 값은
  $$
  \begin{aligned}
  &p(\beta(s), s) \\
  &\ = \frac12\Bigl(1 - c + 2\sqrt{\frac{qT}{s}}\Bigr) \\
  &\ = \rho_0 + \sqrt{\frac{qT}{s}}
  \end{aligned}
  $$
  이다. 현의 기울기는 $1 - 2\rho_0 - \sqrt{qT/s} = \beta'(s)$이고 왼쪽 값이 더 작다.
- $x = \alpha(s)$, $0 < s < s_+$: 왼쪽 값은 $0$, 오른쪽 값은 $\rho_0$이다. 현의 기울기는 $1 - \rho_0 = \alpha'(s)$이고 $0 < \rho_0$이다.
- $x = \alpha(s)$, $s > s_+$: 왼쪽 값은 $p(\alpha(s), s) = \rho_0 - \sqrt{qT/s}$, 오른쪽 값은 $\rho_0$이다. 현의 기울기는 $1 - 2\rho_0 + \sqrt{qT/s} = \alpha'(s)$이고 왼쪽 값이 더 작다.

랭킨–위고니오 조건의 (2)에 의해 $r$은 약한 해이다. 도약이 $0$이 아닌 곡선점에서는 모두 왼쪽 값이 더 작으므로 올레이닉 조건이 성립하고, 충격파의 엔트로피 조건의 (1)에 의해 $r$은 엔트로피 해이다. $t \ge T$의 밀도를 $T$만큼 옮긴 함수와 $r$은 초깃값이 같은 두 엔트로피 해이므로 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)에 의해 거의 같다.

**(4)의 증명.** (i) $0 < c < 1 - \rho_0$이다. $s \le s_-$이면 $\beta(s) < 0$이고 $\beta$는 순감소한다. $s > s_-$에서는
$$
\beta(s) = \sqrt{s}\,\bigl(c\sqrt{s} - 2\sqrt{qT}\bigr)
$$
이므로 부호는 $s$와 $s^*$의 대소로 정해진다. $\frac14s^* = \frac{qT}{c^2} > \frac{qT}{(1 - \rho_0)^2} = s_-$이므로 $s^* > s_-$이고 부호에 대한 주장을 얻는다. 또 $s > s_-$에서
$$
\beta(s) = \frac1c\bigl(c\sqrt{s} - \sqrt{qT}\bigr)^2 - \frac{qT}{c}
$$
이므로 $[s_-, \frac14s^*]$에서 순감소, $[\frac14s^*, \infty)$에서 순증가하고 $s = \frac14s^*$에서의 값은 $-\frac{qT}{c}$이다.

(ii) $c \le 0$이므로 $s > s_-$에서 $\beta(s) \le -2\sqrt{qTs}$이고, $s \le s_-$에서 $\beta(s) = -\rho_0(T + s) < 0$이다.

(iii) $s > 0$이면 $-s \le 0 < s$이므로, $\beta(s) \le 0 < \alpha(s)$이면 $r(0, s) = p(0, s) = \frac12$이고 아니면 $r(0, s) = \rho_0$이다. $c \ge 0$이면 $\alpha(s) > cs \ge 0$이다. 그래서 $\rho_0 < \frac12$일 때 주장은 (i)에서 나온다. $\rho_0 = \frac12$이면 (ii)에 의해 언제나 $r(0, s) = \frac12$이고 $q = \frac14$이다. $\rho_0 > \frac12$이면 (ii)에 의해 $\beta(s) < 0$이다. $s \le s_+$이면 $\alpha(s) > 0$이고, $s > s_+$이면 $\alpha(s) = \sqrt{s}\,(2\sqrt{qT} - |c|\sqrt{s})$의 부호는 $s^* - s$의 부호와 같다. $\alpha(s_+) = s_+ > 0$이므로 $s^* > s_+$이다. 따라서 $0 < s < s^*$에서 $\alpha(s) > 0$, $s > s^*$에서 $\alpha(s) < 0$이다. 끝으로 $\frac14 - q = \frac14(1 - 2\rho_0)^2$이므로 $(\frac14 - q)s^* = qT$이다.

**(5)의 증명.** $s \ge s_-$이고 $s \ge s_+$이면 (2)에 의해 $-s \le \beta(s) < \alpha(s) \le s$이고, $[\beta(s), \alpha(s))$에서 $r = p$, 그 밖에서 $r = \rho_0$이다. $p$는 $x$에 대하여 순감소하고 연속이며, (3)의 계산에서 $\beta(s)$에서의 값은 $\rho_0 + \sqrt{qT/s}$, $x$가 $\alpha(s)$로 갈 때의 극한은 $\rho_0 - \sqrt{qT/s}$이다. $s = s_-$나 $s = s_+$일 때에도 $\beta$, $\alpha$의 둘째 식이 맞으므로 같다.
:::

## 예시와 반례

:::example[일 분짜리 빨간불]
가장 큰 빠르기가 초속 $15$ m이고 밀도가 꽉 찬 길의 $\frac15$이며 빨간불이 $60$초라고 합시다. 시간을 초로 재고 거리의 단위를 $15$ m로 잡으면 $\rho_0 = \frac15$, $T = 60$, $q = \frac{4}{25}$입니다.

1. 빨간불이 끝날 때 줄의 끝은 $x = -12$, 곧 신호등에서 $180$ m 뒤입니다.
2. $s_- = \frac{1/5}{4/5} \cdot 60 = 15$입니다. 파란불이 켜지고 $15$초 뒤에 마지막으로 멈춘 차까지 움직입니다. 그 자리는 $225$ m 뒤입니다.
3. $s^* = \dfrac{4 \cdot \frac{4}{25} \cdot 60}{\frac{9}{25}} = \frac{320}{3}$이므로 약 $107$초 뒤에 무리의 뒤끝이 신호등을 지납니다.
4. 뒤끝이 가장 멀리 물러난 것은 $\frac14s^* \approx 27$초 뒤이고 그 자리는 $x = -\frac{9.6}{0.6} = -16$, 곧 $240$ m 뒤입니다.

빨간불이 $60$초여도 길이 평소로 돌아오는 데는 파란불이 $107$초 필요합니다. 검산으로 밀린 양은 $qT = 9.6$이고 파란불의 여유는 $\frac14 - \frac4{25} = \frac9{100}$이므로 $9.6 \div 0.09 = \frac{320}{3}$입니다.
:::

:::example[밀도가 꼭 반일 때]
$\rho_0 = \frac12$이면 $q = \frac14$이고 $s_- = s_+ = T$입니다. $s > T$에서 $\beta(s) = -\sqrt{Ts}$, $\alpha(s) = \sqrt{Ts}$이므로 흔적은 신호등을 가운데에 두고 양쪽으로 똑같이 퍼집니다. 이 길은 평소에도 최대 유량으로 흐르고 있어 밀린 차를 메울 여유가 없습니다. 밀도의 차이는 (5)에 따라 $\frac12\sqrt{T/s}$로 줄어들지만 신호등을 지난 차의 부족분 $\frac14T$는 끝내 그대로 남습니다.
:::

:::counterexample[신호등이 없어도 방정식이 차를 세운다는 생각]
(1)의 함수는 초깃값이 상수 $\rho_0$인 약한 해입니다. 같은 초깃값에 상수함수 $\rho_0$도 약한 해입니다. 그러니 방정식과 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]만 보아서는 아무 신호도 없는 길에서 차가 저절로 멈추는 일을 막을 수 없습니다. 둘 가운데 엔트로피 해는 상수함수입니다. $x = 0$에서 $1$이 $0$으로 뛰는 도약은 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]을 어기고, 그대로 두면 곧바로 희박파로 풀립니다. 빨간불은 이 도약을 바깥에서 붙들고 있는 조건이고, 파란불은 그 손을 놓는 것입니다.
:::

## 확인 질문

:::check[빨간불 $T$와 파란불 $G$가 번갈아 켜지고 멀리 뒤에서 밀도 $\rho_0 < \frac12$로 차가 온다. 주기마다 밀린 차가 모두 빠져나가려면 $G$가 얼마나 길어야 하는가?]
한 빨간불에 밀린 양은 $qT$이고, 파란불 동안의 여유는 단위 시간마다 $\frac14 - q$입니다. 따라서 $G \ge s^* = \frac{4qT}{(1 - 2\rho_0)^2}$이면 됩니다. 이 조건을 고쳐 쓰면 $q(T + G) \le \frac14G$입니다. 한 주기 동안 오는 차가 파란불 동안 최대로 나갈 수 있는 차보다 많지 않다는 뜻입니다. $\rho_0 = \frac15$이면 $G \ge \frac{16}{9}T$입니다.
:::

:::check[$\rho_0 = \frac14$이다. 줄의 맨 앞에서 출발한 차는 언제까지 빠르기 $1$로 달리는가?]
맨 앞의 차는 밀도가 $0$인 곳의 왼쪽 끝 $x = s$를 따라갑니다. 이 빈 곳은 $s_+ = \frac{3/4}{1/4}T = 3T$에 사라집니다. 그때의 자리는 $x = 3T$입니다. 거기서 밀도가 $\frac14$인 무리를 만나고 빠르기는 $\frac34$로 줄어듭니다.
:::

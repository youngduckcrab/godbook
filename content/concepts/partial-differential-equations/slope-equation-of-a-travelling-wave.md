---
title: 진행파의 기울기 방정식
title_en: The Slope Equation of a Travelling Wave
aliases: [진행파의 위상평면 방법, 기울기로 차수 낮추기, 진행파의 쏘기, phase plane method for travelling waves, slope equation, first-order reduction of travelling waves]
kind: method
field: partial-differential-equations
msc: ["35C07", "34C37", "34C10"]
level: grad
summary: 단조로운 진행파에서 기울기의 크기를 높이의 함수로 보면 1계 방정식 하나가 된다. 양 끝에서 0인 양의 해가 진행파와 하나씩 맞는다. 낮은 쪽과 높은 쪽 끝에서 출발하는 해가 하나씩 있고 빠르기에 따라 단조롭고 연속으로 변한다는 것을 증명하여, 진행파가 있는 빠르기를 찾는 일을 두 곡선을 견주는 일로 바꾼다.
requires: [travelling-wave-of-reaction-diffusion, derivative-of-inverse-function, derivative-and-monotonicity, mean-value-theorem, maximal-solution, maximal-solution-leaves-compact-sets, uniqueness-on-an-interval, continuous-dependence-on-initial-values, lipschitz-in-the-state-variable, continuously-differentiable-maps-are-locally-lipschitz, autonomous-scalar-equation, equilibrium-and-stability, lipschitz-continuity, natural-logarithm]
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.3)과 그 뒤의 문단 (p.2)"
    checked: original
    note: "출처는 진행파의 방정식 (1.3)을 적고, 진행파가 있는 빠르기에 관한 결과를 증명 없이 적으며 문헌을 가리킨다. 기울기의 크기를 높이의 함수로 보는 이 방법의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$는 $[0, 1]$을 포함하는 열린구간이고 $f : J \to \mathbb{R}$는 연속미분가능하며 $f(0) = f(1) = 0$이다. $F(u) = \int_0^u f$, $L = \max_{[0, 1]}|f'|$로 쓴다. 진행파는 [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 것이고 $c$는 실수이다. 이 항목에서 $u$는 높이를 나타내는 변수이다. 구간 위에서 양수이고 연속미분가능한 $p$에 대한 방정식
$$
p' = c - \frac{f(u)}{p}
$$
를 빠르기 $c$의 **기울기 방정식**이라 한다. $p(0+)$, $p(1-)$는 $u$가 $0$에 오른쪽에서, $1$에 왼쪽에서 다가갈 때의 극한이다.

- **쓸 수 있는 때.** 한 변수의 방정식 $\varphi'' + c\varphi' + f(\varphi) = 0$에서 단조로운 해를 찾을 때. 첫 적분으로 미지함수가 하나로 줄어드는 연립방정식에도 (5)의 꼴로 쓴다.
- **첫째 단계.** $p(u)$를 높이 $u$에서의 내려가는 기울기 $-\varphi'$으로 두고 기울기 방정식을 적는다((1)).
- **둘째 단계.** $f \le 0$인 낮은 쪽에서는 $0$에서 출발하는 해 $P_c$를, $f > 0$인 높은 쪽에서는 $1$에서 끝나는 해 $Q_c$를 잡는다((2), (3)).
- **셋째 단계.** 두 해가 만나는지, 또는 $Q_c$가 $0$까지 가서 $0$이 되는지를 본다. $c$를 늘리면 $P_c$는 커지고 $Q_c$는 작아지므로 경계가 되는 $c$가 있다.
- **넷째 단계.** $c$의 크기를 어림하려면 부등식 $w' \le c - f/w$를 만족하는 쉬운 함수 $w$와 견준다((4)). $0$ 가까이에서 가능한 기울기는 이차방정식으로 정해진다((5)).
- **다섯째 단계.** 모양이 필요하면 $z = -\int \frac{du}{p(u)}$로 되돌린다.
- **안 되는 때.** 해가 단조롭지 않으면 $-\varphi'$은 높이의 함수가 아니다. 미지함수가 둘 이상 남는 연립방정식에도 그대로는 쓸 수 없다.

다음이 성립한다.

1. (**진행파와 기울기**) $\varphi$가 빠르기 $c$의 진행파이면, $p(u) = -\varphi'(\varphi^{-1}(u))$는 $(0, 1)$에서 양수이고 연속미분가능하며 기울기 방정식을 만족하고 $p(0+) = p(1-) = 0$이다. 거꾸로 $(0, 1)$에서 이런 $p$가 있고 $0 < u_0 < 1$이면, $\varphi(0) = u_0$이고 $-\varphi' = p(\varphi)$인 빠르기 $c$의 진행파 $\varphi$가 정확히 하나 있다. 따라서 같은 $p$를 주는 두 진행파는 서로 옮긴 것이다.
2. (**$0$에서 출발하는 해**) $0 < a < 1$이고 $[0, a]$에서 $f \le 0$이며, $c > 0$이거나, $c = 0$이고 $(0, a)$에서 $f < 0$이라 하자.
   - (i) $(0, a]$에서 기울기 방정식을 만족하고 $P_c(0+) = 0$인 양의 함수 $P_c$가 정확히 하나 있다.
   - (ii) $0 < u \le a$에서 $cu \le P_c(u) \le (c + \sqrt L)u$이고 $-2F(u) \le P_c(u)^2$이다. $[0, a]$에서 $f = 0$이면 $P_c(u) = cu$이고, $c = 0$이면 $P_0(u) = \sqrt{-2F(u)}$이다.
   - (iii) $c$와 $c'$이 모두 위의 가정을 만족하고 $c < c'$이면 $0 < u \le a$에서 $0 < P_{c'}(u) - P_c(u) \le (c' - c)u$이다.
3. (**$1$에서 끝나는 해**) $0 \le b < 1$이고 $(b, 1)$에서 $f > 0$이라 하자. $c$는 아무 실수여도 된다.
   - (i) $(b, 1)$에서 기울기 방정식을 만족하고 $Q_c(1-) = 0$인 양의 함수 $Q_c$가 정확히 하나 있다. 극한 $Q_c(b+)$가 있고 $0$ 이상이다. $b > 0$이고 $Q_c(b+) > 0$이면 $Q_c$는 $b$를 지나 왼쪽으로, 양수인 동안 기울기 방정식의 해로 하나뿐인 방법으로 이어진다.
   - (ii) $\eta = (1 + |c| + L)^{-1}$이면 $b < u < 1$에서 $\eta f(u) \le Q_c(u) \le (|c| + \sqrt L)(1 - u)$이다. 또 $Q_0(u) = \sqrt{2(F(1) - F(u))}$이다.
   - (iii) $c < c'$이면 $b < u < 1$에서 $0 < Q_c(u) - Q_{c'}(u) \le (c' - c)(1 - u)$이다.
4. (**견주기**) $I$는 구간이고 $A, g : I \to \mathbb{R}$는 연속이며, $p$, $w$는 $I$에서 양수이고 연속미분가능하고 $p' = A - g/p$이다. $u_0 \in I$라 하자.
   - (i) $I$에서 $w' \le A - g/w$라 하자. $w(u_0) \le p(u_0)$이면 $u \ge u_0$인 모든 $u \in I$에서 $w \le p$이고, $w(u_0) \ge p(u_0)$이면 $u \le u_0$인 모든 $u \in I$에서 $w \ge p$이다.
   - (ii) $I$에서 $w' \ge A - g/w$라 하자. $w(u_0) \ge p(u_0)$이면 $u \ge u_0$인 모든 $u \in I$에서 $w \ge p$이고, $w(u_0) \le p(u_0)$이면 $u \le u_0$인 모든 $u \in I$에서 $w \le p$이다.
   - (iii) $I = (\alpha, \beta]$이고 $g \le 0$, $w' \ge A - g/w$, $p(\alpha+) = 0$이면 $I$에서 $w \ge p$이다.
   - (iv) $I = (\alpha, \beta)$이고 $g \ge 0$, $w' \le A - g/w$, $p(\beta-) = 0$이면 $I$에서 $w \ge p$이다.
5. (**일반 꼴과 $0$에서의 기울기**) $b > 0$이고 $A, g : [0, b] \to \mathbb{R}$는 연속이며 $g(0) = 0$이다.
   - (i) $g$가 연속미분가능하고 $(0, b)$에서 $g > 0$이며 $g(b) = 0$이라 하자. $(0, b)$에서 $p' = A - g/p$를 만족하고 $p(b-) = 0$인 양의 함수 $p$가 정확히 하나 있고, 극한 $p(0+)$가 있으며 $0$ 이상이다.
   - (ii) $A_0 = A(0) > 0$이고 $u \to 0+$일 때 $g(u)/u \to g_0$이라 하자. $(0, b)$에서 $p' = A - g/p$이고 $p(0+) = 0$인 양의 함수 $p$가 있으면 $A_0^2 \ge 4g_0$이다. 이때 $\kappa_- \le \kappa_+$를 $\kappa^2 - A_0\kappa + g_0 = 0$의 두 근이라 하면, 모든 $\varepsilon > 0$에 대하여 $0$ 가까이의 $u > 0$에서 $p(u) < (\kappa_+ + \varepsilon)u$이다.
   - (iii) (ii)에서 $g_0 > 0$이면 $u \to 0+$일 때 $p(u)/u$는 $\kappa_-$나 $\kappa_+$로 수렴한다.
:::

:::english
Let $J$ be an open interval containing $[0, 1]$ and $f : J \to \mathbb{R}$ continuously differentiable with $f(0) = f(1) = 0$. Write $F(u) = \int_0^u f$ and $L = \max_{[0, 1]}|f'|$. Travelling waves are as defined earlier and $c$ is real. Here $u$ denotes the height variable. For a positive continuously differentiable $p$ on an interval, $p' = c - f(u)/p$ is called the **slope equation** with speed $c$. $p(0+)$ and $p(1-)$ denote the one-sided limits.

- **When to use.** To find monotone solutions of the single equation $\varphi'' + c\varphi' + f(\varphi) = 0$; also, in the form of (5), for systems which a first integral reduces to one unknown.
- **Step 1.** Let $p(u)$ be the descending slope $-\varphi'$ at height $u$ and write the slope equation (1).
- **Step 2.** On the low side, where $f \le 0$, take the solution $P_c$ starting from $0$; on the high side, where $f > 0$, take the solution $Q_c$ ending at $1$ ((2), (3)).
- **Step 3.** See whether the two meet, or whether $Q_c$ reaches $0$ with value $0$. As $c$ increases, $P_c$ increases and $Q_c$ decreases, so there is a borderline $c$.
- **Step 4.** To estimate $c$, compare with a simple $w$ satisfying $w' \le c - f/w$ (4). The possible slopes near $0$ are given by a quadratic equation (5).
- **Step 5.** If the profile is needed, go back by $z = -\int du/p(u)$.
- **Where it fails.** If the solution is not monotone, $-\varphi'$ is not a function of the height. It does not apply as it stands to systems in which two or more unknowns remain.

The following hold.

1. (**Waves and slopes**) If $\varphi$ is a travelling wave with speed $c$, then $p(u) = -\varphi'(\varphi^{-1}(u))$ is positive and continuously differentiable on $(0, 1)$, satisfies the slope equation, and $p(0+) = p(1-) = 0$. Conversely, if such a $p$ exists on $(0, 1)$ and $0 < u_0 < 1$, there is exactly one travelling wave $\varphi$ with speed $c$ such that $\varphi(0) = u_0$ and $-\varphi' = p(\varphi)$. Hence two waves giving the same $p$ are shifts of each other.
2. (**The solution starting from $0$**) Let $0 < a < 1$, $f \le 0$ on $[0, a]$, and either $c > 0$, or $c = 0$ and $f < 0$ on $(0, a)$. (i) There is exactly one positive $P_c$ on $(0, a]$ satisfying the slope equation with $P_c(0+) = 0$. (ii) For $0 < u \le a$, $cu \le P_c(u) \le (c + \sqrt L)u$ and $-2F(u) \le P_c(u)^2$. If $f = 0$ on $[0, a]$ then $P_c(u) = cu$, and if $c = 0$ then $P_0(u) = \sqrt{-2F(u)}$. (iii) If $c$ and $c'$ both satisfy the assumption and $c < c'$, then $0 < P_{c'}(u) - P_c(u) \le (c' - c)u$ for $0 < u \le a$.
3. (**The solution ending at $1$**) Let $0 \le b < 1$ and $f > 0$ on $(b, 1)$; $c$ may be any real number. (i) There is exactly one positive $Q_c$ on $(b, 1)$ satisfying the slope equation with $Q_c(1-) = 0$. The limit $Q_c(b+)$ exists and is $\ge 0$. If $b > 0$ and $Q_c(b+) > 0$, then $Q_c$ continues past $b$ to the left, in a unique way, as a solution of the slope equation as long as it is positive. (ii) With $\eta = (1 + |c| + L)^{-1}$, $\eta f(u) \le Q_c(u) \le (|c| + \sqrt L)(1 - u)$ for $b < u < 1$. Also $Q_0(u) = \sqrt{2(F(1) - F(u))}$. (iii) If $c < c'$, then $0 < Q_c(u) - Q_{c'}(u) \le (c' - c)(1 - u)$ for $b < u < 1$.
4. (**Comparison**) Let $I$ be an interval, $A, g : I \to \mathbb{R}$ continuous, $p$, $w$ positive and continuously differentiable on $I$, $p' = A - g/p$, and $u_0 \in I$. (i) Suppose $w' \le A - g/w$ on $I$. If $w(u_0) \le p(u_0)$, then $w \le p$ for all $u \ge u_0$ in $I$; if $w(u_0) \ge p(u_0)$, then $w \ge p$ for all $u \le u_0$ in $I$. (ii) Suppose $w' \ge A - g/w$ on $I$. If $w(u_0) \ge p(u_0)$, then $w \ge p$ for all $u \ge u_0$ in $I$; if $w(u_0) \le p(u_0)$, then $w \le p$ for all $u \le u_0$ in $I$. (iii) If $I = (\alpha, \beta]$, $g \le 0$, $w' \ge A - g/w$ and $p(\alpha+) = 0$, then $w \ge p$ on $I$. (iv) If $I = (\alpha, \beta)$, $g \ge 0$, $w' \le A - g/w$ and $p(\beta-) = 0$, then $w \ge p$ on $I$.
5. (**General form and the slope at $0$**) Let $b > 0$ and let $A, g : [0, b] \to \mathbb{R}$ be continuous with $g(0) = 0$. (i) Suppose $g$ is continuously differentiable, $g > 0$ on $(0, b)$ and $g(b) = 0$. There is exactly one positive $p$ on $(0, b)$ with $p' = A - g/p$ and $p(b-) = 0$; the limit $p(0+)$ exists and is $\ge 0$. (ii) Let $A_0 = A(0) > 0$ and $g(u)/u \to g_0$ as $u \to 0+$. If there is a positive $p$ on $(0, b)$ with $p' = A - g/p$ and $p(0+) = 0$, then $A_0^2 \ge 4g_0$. In that case, with $\kappa_- \le \kappa_+$ the two roots of $\kappa^2 - A_0\kappa + g_0 = 0$, for every $\varepsilon > 0$ one has $p(u) < (\kappa_+ + \varepsilon)u$ for $u > 0$ near $0$. (iii) If $g_0 > 0$ in (ii), then $p(u)/u$ converges to $\kappa_-$ or to $\kappa_+$ as $u \to 0+$.
:::

## 직관

산길을 내려가는 사람을 생각합시다. 걸은 거리마다 높이를 적는 대신, 높이마다 그곳의 비탈이 얼마나 가파른지를 적을 수 있습니다. 내려가기만 하는 길이라면 높이 하나에 비탈이 하나씩 정해지므로 두 기록은 같은 정보를 담습니다. 출발점을 어디로 잡았는지만 잊힙니다. 진행파에서 걸은 거리는 $z$, 높이는 $\varphi$, 비탈은 $p = -\varphi'$입니다.

이렇게 바꾸면 이로운 점이 둘 있습니다. 2계 방정식이 1계 방정식이 되고, $z$가 온 직선을 움직이던 것이 $u$가 $(0, 1)$만 움직이게 됩니다. 1계 방정식의 두 해는 만나지 않으므로 해들이 위아래로 줄을 섭니다. 그래서 "빠르기를 조금 늘리면 어떻게 되는가"를 크기의 순서로 답할 수 있습니다.

기울기 방정식은 $p$가 $0$이 되는 끝에서 분모가 $0$이라 보통의 존재 정리를 바로 쓸 수 없습니다. 그래도 $f$의 부호가 도와줍니다. $f \le 0$인 곳에서는 오른쪽으로 갈수록, $f \ge 0$인 곳에서는 왼쪽으로 갈수록 두 해 사이의 간격이 늘지 않습니다. 끝에서 간격이 $0$인 두 해는 그래서 같습니다. 부호가 반대인 쪽, 곧 단안정 반응항의 $0$에서는 이 논증이 통하지 않고 $0$에서 출발하는 해가 여럿일 수 있습니다.

$0$ 가까이에서 $p \approx \kappa u$라고 놓으면 $\kappa = c - f'(0)/\kappa$입니다. 이것이 (5)의 이차방정식입니다. 근이 실수가 아니면 $0$으로 들어가는 단조로운 길이 없습니다.

:::figure{name="slope-equation-of-a-travelling-wave" alt="높이 u와 기울기 p의 평면이다. 1에서 나온 곡선이 위쪽을 지나 왼쪽으로 가서 u가 0인 축에 양의 높이로 닿는다. 그 뒤의 점선은 원점 둘레를 감아 들어간다. 배경의 작은 화살표는 움직이는 방향이다."}
$f(u) = u(1 - u)$일 때 $u = \varphi$, $p = -\varphi'$의 평면입니다. 화살표는 $z$가 커지는 방향이고, 파란 곡선이 (3)의 $b = 0$인 $Q_c$입니다. $c < 2$이면 $Q_c$는 기울기를 가진 채 $u = 0$에 닿고, 그 뒤의 점선은 음수인 높이를 지나므로 진행파가 아닙니다. $c$를 $2$ 이상으로 키우면 (5)의 이차방정식이 실근을 갖고, $Q_c$가 $0$으로 들어가 진행파가 됩니다. 곡선은 수치로 푼 것입니다.
:::

## 왜 올바른가

:::idea
끝점 $0$이나 $1$에서 값이 $\varepsilon > 0$인 해는 보통의 존재 정리로 있다. $\varepsilon$을 줄이면 이 해들은 순서대로 내려오고, 아래에서 받치는 함수가 있어 $0$으로 주저앉지 않는다. 그 극한이 $P_c$와 $Q_c$이다. 나머지는 두 해의 차가 만족하는 1계 선형 방정식의 부호에서 나온다.
:::

:::hint
$p_1' = A - g/p_1$, $p_2' = A - g/p_2$이면 $d = p_2 - p_1$은 $d' = \dfrac{g}{p_1p_2}\,d$를 만족합니다.
:::

:::hint
(3)에서 $w = \eta f$는 $\eta$가 작으면 $w' > c - f/w$를 만족합니다. 이것으로 해를 아래에서 받치세요.
:::

:::hint
(5)에서는 $\rho = p/u$의 방정식 $u\rho' = A - \dfrac{g(u)/u}{\rho} - \rho$를 쓰고 $u$를 $0$으로 보내세요.
:::

:::proof
기울기 방정식과 그 일반 꼴 $p' = A(u) - g(u)/p$는 $A$, $g$가 열린구간 $I_0$에서 연속일 때 $I_0 \times (0, \infty)$ 위의 한 변수 방정식이다. 오른쪽은 연속이고, 콤팩트 집합에서는 $p$가 어떤 양수 $m$ 이상이므로
$$
\Bigl|\frac{g}{p} - \frac{g}{q}\Bigr| \le \frac{|g|}{m^2}\,|p - q|
$$
에 의해 [[lipschitz-in-the-state-variable|상태 변수에 대하여 국소 립시츠]]이다. 그러므로 [[maximal-solution|최대 해]]의 (3), (5), [[maximal-solution-leaves-compact-sets|콤팩트 집합을 벗어난다는 정리]], [[uniqueness-on-an-interval|유일성]]의 (3), [[continuous-dependence-on-initial-values|초깃값에 대한 연속 의존성]]의 (4)를 쓸 수 있다. $A$나 $g$가 닫힌구간에서만 주어져 있으면 끝값을 상수로 늘여 쓴다. [[mean-value-theorem|평균값 정리]]와 $f(0) = f(1) = 0$에서 $[0, 1]$에서 $|f(u)| \le Lu$이고 $|f(u)| \le L(1 - u)$이다.

**(4).** $d = w - p$라 하고 $u_0$을 밑점으로 하는 $\dfrac{g}{wp}$의 원시함수를 $G$라 하자.

(i) $d' \le -\dfrac gw + \dfrac gp = \dfrac{g}{wp}\,d$이므로 $(d e^{-G})' \le 0$이고 $de^{-G}$은 [[derivative-and-monotonicity|단조감소]]이다. $d(u_0) \le 0$이면 $u \ge u_0$에서 $d \le 0$이고, $d(u_0) \ge 0$이면 $u \le u_0$에서 $d \ge 0$이다. (ii)는 부등호가 모두 반대이다.

(iii) $d' \ge \dfrac{g}{wp}\,d$이다. 어떤 $u_1$에서 $d(u_1) < 0$이라 하자. (ii)에 의해 $u \le u_1$에서 $d \le 0$이므로 그곳에서 $d' \ge \tfrac{g}{wp}d \ge 0$이고 $d(u) \le d(u_1) < 0$이다. 그런데 $d > -p$이고 $u \to \alpha+$일 때 $p(u) \to 0$이므로 모순이다.

(iv) $d' \le \dfrac{g}{wp}\,d$이다. $d(u_1) < 0$이면 (i)에 의해 $u \ge u_1$에서 $d \le 0$이므로 $d' \le 0$이고 $d(u) \le d(u_1) < 0$이다. $d > -p$이고 $u \to \beta-$일 때 $p(u) \to 0$이므로 모순이다.

**(1).** $\varphi$가 진행파라 하자. $\varphi : \mathbb{R} \to (0, 1)$은 순감소인 전단사이고 $\varphi' \ne 0$이므로 역함수는 연속미분가능하다([[derivative-of-inverse-function|역함수의 미분]]의 (2)). 따라서 $p = -\varphi' \circ \varphi^{-1}$은 양수이고 연속미분가능하다. $p(\varphi) = -\varphi'$을 미분하면 $p'(\varphi)\varphi' = -\varphi'' = c\varphi' + f(\varphi)$이고, $\varphi' = -p(\varphi)$로 나누면 기울기 방정식이다. $u \to 0+$이면 $\varphi^{-1}(u) \to \infty$, $u \to 1-$이면 $\varphi^{-1}(u) \to -\infty$이므로, 진행파의 (1)에 의해 $p(0+) = p(1-) = 0$이다.

거꾸로 $p$가 주어졌다고 하자. $y' = -p(y)$, $y(0) = u_0$의 $(0, 1)$에서의 최대 해를 $\varphi$라 하자. $\varphi' < 0$이다. [[autonomous-scalar-equation|한 변수 자율 방정식]]의 (4)의 (ii)에 의해 $\varphi$는 최대 구간의 오른쪽 끝에서 $0$으로 가고, 변수의 부호를 바꾼 방정식에 (3)의 (iii)을 쓰면 왼쪽 끝에서 $1$로 간다. $\varphi'' = -p'(\varphi)\varphi' = p'(\varphi)p(\varphi) = cp(\varphi) - f(\varphi)$이므로 $\varphi'' + c\varphi' + f(\varphi) = 0$이다. 최대 구간이 $\mathbb{R}$임을 보이면 된다. $X = (\varphi, \varphi')$은 $J \times \mathbb{R}$ 위의 연립방정식
$$
\begin{aligned}
X_1' &= X_2, \\
X_2' &= -cX_2 - f(X_1)
\end{aligned}
$$
의 해이다. 오른쪽은 연속미분가능하므로 [[continuously-differentiable-maps-are-locally-lipschitz|국소 립시츠]]이다. 최대 구간의 오른쪽 끝이 실수 $\beta$라 하자. $p(0+) = 0$이므로 $p$는 $(0, u_0]$에서 유계이고, $z \to \beta-$일 때 $X(z) \to (0, 0)$이며 $[0, \beta)$에서 $X$는 $J \times \mathbb{R}$의 콤팩트 집합에 머문다. 그러므로 연립방정식의 해로서 $X$는 $\beta$를 넘어 이어지고 $X(\beta) = (0, 0)$이다. $f(0) = 0$이므로 $(0, 0)$은 [[equilibrium-and-stability|평형점]]이고, 유일성에 의해 $X$는 상수 $(0, 0)$이다. 이것은 $\varphi(0) = u_0 > 0$과 어긋난다. 왼쪽 끝이 실수이면 $p(1-) = 0$과 평형점 $(1, 0)$으로 같은 모순을 얻는다. 그러므로 $\varphi$는 진행파이다. 조건을 만족하는 진행파는 모두 $y' = -p(y)$, $y(0) = u_0$의 해이므로 하나뿐이다. $\varphi_1$, $\varphi_2$가 같은 $p$를 주면 $\varphi_2(s) = \varphi_1(0)$인 $s$를 잡아 $\varphi_2(z + s) = \varphi_1(z)$를 얻는다.

**(2)의 (i), (ii).** $\varepsilon > 0$마다 $p(0) = \varepsilon$인 해를 $p_\varepsilon$이라 하자. $[0, a]$에서 $p' = c - f/p \ge 0$이므로 $p_\varepsilon \ge \varepsilon$이고, $p_\varepsilon' \le c + \varepsilon^{-1}\max_{[0, a]}|f|$이다. 따라서 해는 콤팩트 집합에 머물고 $[0, a]$ 전체에서 정해진다. 유일성에 의해 서로 다른 두 해의 그래프는 만나지 않으므로 $\varepsilon < \varepsilon'$이면 $p_\varepsilon < p_{\varepsilon'}$이다. $p_\varepsilon' \ge c$이고 $(p_\varepsilon^2)' = 2cp_\varepsilon - 2f \ge -2f$이므로
$$
p_\varepsilon(u) \ge \ell(u) = \max\bigl\{cu, \sqrt{-2F(u)}\bigr\}
$$
이다. 가정에 의해 $\ell$은 $(0, a]$에서 연속이고 양수이다. $P(u) = \inf_{\varepsilon > 0} p_\varepsilon(u)$라 하면 $P \ge \ell$이고 $P(u) = \lim_{\varepsilon \to 0} p_\varepsilon(u)$이다.

$P$가 해임을 보이자. $a$에서의 값이 $P(a) > 0$인 최대 해를 $p_*$라 하자. $[\delta, a]$가 $p_*$의 최대 구간에 들면 $p_\varepsilon(a) \to p_*(a)$와 연속 의존성에 의해 $[\delta, a]$에서 $p_\varepsilon \to p_*$이고, 따라서 $p_* = P$이다. 그러므로 $p_*$의 최대 구간과 $(0, a]$가 겹치는 곳에서 $\ell \le p_* \le p_1$이다. 최대 구간의 왼쪽 끝이 양수 $\alpha_0$이면 $p_*$의 그래프는 콤팩트 집합 $[\alpha_0, a] \times [\min_{[\alpha_0, a]}\ell, \max p_1]$에 머물러 모순이다. 따라서 $p_*$는 $(0, a]$ 전체에서 정해지고 $P = p_*$는 해이다. 모든 $\varepsilon$에서 $P \le p_\varepsilon$이고 $p_\varepsilon(u) \to \varepsilon$($u \to 0$)이므로 $P(0+) = 0$이다. $P_c = P$로 둔다.

두 함수가 (i)의 조건을 만족하면 하나를 $p$, 다른 하나를 $w$로 하여 (4)의 (iii)을 두 번 쓴다. 둘은 같다.

아래쪽 어림은 $P \ge \ell$이다. $\kappa = c + \sqrt L$은 양수이다($c = 0$이면 $(0, a)$에서 $f < 0$이므로 $L > 0$이다). $w = \kappa u$라 하자. $\kappa^2 = c\kappa + \sqrt L\,\kappa \ge c\kappa + L$이므로 $c - \dfrac{f}{w} \le c + \dfrac L\kappa \le \kappa = w'$이고, (4)의 (iii)에 의해 $P_c \le \kappa u$이다. $f = 0$일 때의 $cu$와 $c = 0$일 때의 $\sqrt{-2F}$는 (i)의 조건을 만족한다. 뒤의 것은 $pp' = -f$이기 때문이다.

**(2)의 (iii).** $d = P_{c'} - P_c$라 하면
$$
d' = (c' - c) + \frac{f}{P_cP_{c'}}\,d
$$
이다. $d(u_1) \le 0$이라 하자. $d \le 0$인 곳에서는 $d' \ge c' - c > 0$이므로, $u_1$에서 왼쪽으로 가면 $d$는 계속 음수이고 $d(u) \le d(u_1) - (c' - c)(u_1 - u)$이다. $u \to 0+$이면 $d \to 0$이므로 모순이다. 따라서 $d > 0$이고, $f \le 0$이므로 $d' \le c' - c$이다. $d(0+) = 0$이므로 $d \le (c' - c)u$이다.

**(3)의 (i)과 (5)의 (i).** 둘을 함께 증명한다. $0 \le \alpha < \beta$이고 $A$는 $[\alpha, \beta]$에서 연속, $g$는 $[\alpha, \beta]$에서 연속미분가능하며 $(\alpha, \beta)$에서 $g > 0$이고 $g(\beta) = 0$이라 하자. (3)은 $[b, 1]$, $A = c$, $g = f$이고 (5)는 $[0, b]$이다. $N = \max|A|$, $L_g = \max|g'|$, $\eta = (1 + N + L_g)^{-1}$이라 하자. $\eta \le 1$이므로 $\eta^{-1} > N + \eta L_g$이고, $w = \eta g$는 $(\alpha, \beta)$에서
$$
w' \ge -\eta L_g > N - \eta^{-1} \ge A - \frac gw
$$
를 만족한다.

$\varepsilon > 0$마다 $p(\beta) = \varepsilon$인 해를 $p_\varepsilon$이라 하고 왼쪽으로 잇자. $p_\varepsilon > \eta g$가 계속 성립한다. 아니라면 왼쪽으로 가며 처음 같아지는 점 $u_1 \in (\alpha, \beta)$에서 $p_\varepsilon - \eta g$의 미분계수는 $0$ 이상이지만, 그 값은 $A - \eta^{-1} - \eta g' < 0$이다. 또 $p_\varepsilon \ge 1$인 곳에서 $|p_\varepsilon'| \le N + \max g$이므로 $p_\varepsilon \le 1 + \varepsilon + (N + \max g)(\beta - \alpha)$이다. 그러므로 $\alpha$보다 큰 $\alpha'$마다, 해가 $[\alpha', \beta]$에서 콤팩트 집합을 벗어나지 못하고($\beta$ 가까이에서는 연속성으로, 그 왼쪽에서는 $\eta g$로 아래에서 받친다) $p_\varepsilon$은 $(\alpha, \beta]$에서 정해진다. $\varepsilon$에 대하여 순증가이므로 $Q(u) = \inf_\varepsilon p_\varepsilon(u) = \lim_{\varepsilon \to 0} p_\varepsilon(u)$는 $\eta g$ 이상이고 $(\alpha, \beta)$에서 양수이다.

$\alpha$와 $\beta$의 중점에서 $Q$와 값이 같은 최대 해를 잡으면, (2)에서와 같이 연속 의존성에 의해 그 해는 최대 구간에서 $Q$와 같다. $\eta g \le Q \le p_1$이므로 최대 구간은 $(\alpha, \beta)$ 전체이고 $Q$는 해이다. $Q \le p_\varepsilon$이고 $p_\varepsilon(\beta) = \varepsilon$이므로 $Q(\beta-) = 0$이다. 유일성은 (4)의 (iv)를 두 번 쓰면 나온다. $Q$는 유계이고 $(Q^2)' = 2AQ - 2g$도 유계이므로 $Q^2$은 [[lipschitz-continuity|립시츠 연속]]이고 $\alpha$에서 극한이 있다. 따라서 $Q(\alpha+) \ge 0$이 있다.

(3)에서 $b > 0$이고 $q = Q_c(b+) > 0$이면 $Q_c$는 $b$ 가까이에서 콤팩트 집합에 머물므로 $b$를 넘어 이어지고, $b$에서의 값은 $q$이다. 유일하다는 것은 해의 유일성이다.

**(3)의 (ii), (iii).** 아래쪽 어림은 $N = |c|$, $L_g \le L$인 위의 것이다($\eta$를 줄여도 $\eta f$는 작아질 뿐이다). $\kappa = |c| + \sqrt L$, $w = \kappa(1 - u)$라 하자. $f$는 $0$이 아니므로 $L > 0$이고 $\kappa > 0$이다. $f \le L(1 - u)$이므로 $c - \dfrac fw \ge c - \dfrac L\kappa$이고, $\kappa^2 + c\kappa \ge \kappa^2 - |c|\kappa = \sqrt L\,\kappa \ge L$이므로 이것은 $-\kappa = w'$ 이상이다. (4)의 (iv)에 의해 $Q_c \le w$이다. $\sqrt{2(F(1) - F)}$는 양수이고 $pp' = -f$를 만족하며 $1$에서 $0$이므로 $Q_0$이다.

$d = Q_c - Q_{c'}$이면 $d' = -(c' - c) + \dfrac{f}{Q_cQ_{c'}}\,d$이다. $d(u_1) \le 0$이면 오른쪽으로 가며 $d' \le -(c' - c)$이므로 $d(u) \le d(u_1) - (c' - c)(u - u_1)$이고, $d(1-) = 0$과 어긋난다. 따라서 $d > 0$이고 $d' \ge -(c' - c)$이다. $d(1-) = 0$이므로 $d(u) \le (c' - c)(1 - u)$이다.

**(5)의 (ii).** $\rho(u) = p(u)/u$라 하면 $\rho > 0$이고
$$
u\rho' = A(u) - \frac{g(u)/u}{\rho} - \rho
$$
이다.

$A_0^2 < 4g_0$이라 하자. 그러면 $g_0 > 0$이고 $A_0 < 2\sqrt{g_0}$이므로, 양수 $\delta$와 $u_1$이 있어 $0 < u \le u_1$에서 $g > 0$이고 $A(u) - 2\sqrt{g(u)/u} \le -\delta$이다. $x + y \ge 2\sqrt{xy}$이므로 그곳에서 $u\rho' \le -\delta$이고 $\rho(u) \ge \rho(u_1) + \delta\ln(u_1/u)$이다($\ln$은 [[natural-logarithm|자연로그]]이다). $u \to 0+$이면 $\rho \to \infty$이다. 한편 $p' = A - g/p \le \max A$이고 $p(0+) = 0$이므로 $\rho \le \max A$이다. 모순이다.

$A_0^2 \ge 4g_0$이고 $\varepsilon > 0$이라 하자. $A_0 > 0$이므로 $\kappa_+ > 0$이다. $\rho \ge \kappa_+ + \varepsilon$이면
$$
\begin{aligned}
&A_0 - \frac{g_0}{\rho} - \rho \\
&\ = -\frac{(\rho - \kappa_-)(\rho - \kappa_+)}{\rho}
\end{aligned}
$$
이고, $\kappa_- \ge 0$이면 $\tfrac{\rho - \kappa_-}{\rho} \ge \tfrac{\varepsilon}{\kappa_+ + \varepsilon}$, $\kappa_- < 0$이면 $\tfrac{\rho - \kappa_-}{\rho} > 1$이므로 이 값은 어떤 양수 $\delta$에 대하여 $-2\delta$ 이하이다. $\rho$가 $\kappa_+ + \varepsilon$ 이상인 곳에서 $A(u) - A_0$과 $(g(u)/u - g_0)/\rho$는 $u \to 0$일 때 고르게 $0$으로 가므로, $u_1$이 있어 $0 < u \le u_1$이고 $\rho(u) \ge \kappa_+ + \varepsilon$이면 $u\rho'(u) \le -\delta$이다. 이런 $u_2 \le u_1$이 하나라도 있다고 하자. $u_2$에서 왼쪽으로 가면 $\rho$는 늘어나므로 $(0, u_2]$에서 계속 $\rho \ge \kappa_+ + \varepsilon$이고, 앞과 같이 $\rho \to \infty$이다. 그러나 $p' = A - \tfrac{g(u)/u}{\rho}$는 $(0, u_2]$에서 어떤 상수 이하이고 $p(0+) = 0$이므로 $\rho$는 유계이다. 모순이다. 따라서 $0 < u \le u_1$에서 $\rho < \kappa_+ + \varepsilon$이다.

**(5)의 (iii).** $g_0 > 0$이면 두 근의 합과 곱이 양수이므로 $0 < \kappa_- \le \kappa_+$이다. $h(\rho) = -(\rho - \kappa_-)(\rho - \kappa_+)/\rho$라 하자. $0 < \varepsilon < \kappa_-$라 하자.

먼저 $0$ 가까이에서 $\rho \ge \kappa_- - \varepsilon$이다. $0 < \rho \le \kappa_- - \varepsilon$에서 $h(\rho) \le -\varepsilon^2/\rho$이다. $u\rho' - h(\rho) = (A(u) - A_0) - (g(u)/u - g_0)/\rho$이고 $1 \le \kappa_-/\rho$이므로, $u_1$이 있어 $0 < u \le u_1$이고 $\rho(u) \le \kappa_- - \varepsilon$이면 $u\rho' \le -\tfrac{\varepsilon^2}{2\rho} \le -\tfrac{\varepsilon^2}{2\kappa_-}$이다. 그런 곳에서 왼쪽으로 가면 $\rho$는 늘고, 로그의 빠르기로 늘기 때문에 언젠가 $\kappa_- - \varepsilon$에 이른다. $\rho = \kappa_- - \varepsilon$인 점에서는 $\rho' < 0$이므로 그 왼쪽에서 다시 그 아래로 내려가지 못한다.

$\kappa_- = \kappa_+$이면 이것과 (ii)로 끝난다. $\kappa_- < \kappa_+$이고 $2\varepsilon < \kappa_+ - \kappa_-$라 하자. $[\kappa_- + \varepsilon, \kappa_+ - \varepsilon]$에서 $h$는 연속이고 양수이므로, 양수 $\delta$와 $u_1$이 있어 $0 < u \le u_1$이고 $\rho(u)$가 이 구간에 들면 $u\rho' \ge \delta$이다. 어떤 $u_2 \le u_1$에서 $\rho(u_2) \le \kappa_+ - \varepsilon$이면, 왼쪽으로 갈 때 $\rho$는 이 구간 안에서 줄어 언젠가 $\kappa_- + \varepsilon$ 이하가 되고, $\rho = \kappa_- + \varepsilon$인 점에서 $\rho' > 0$이므로 다시 올라가지 못한다. 그러므로 $0$ 가까이에서 늘 $\rho > \kappa_+ - \varepsilon$이거나 늘 $\rho \le \kappa_- + \varepsilon$이다. 앞의 것이 모든 작은 $\varepsilon$에서 성립하면 (ii)와 함께 $\rho \to \kappa_+$이다. 어떤 $\varepsilon_0$에서 뒤의 것이 성립하면 $\varepsilon \le \varepsilon_0$인 모든 $\varepsilon$에서도 뒤의 것이 성립하므로($\kappa_- + \varepsilon_0 < \kappa_+ - \varepsilon_0 \le \kappa_+ - \varepsilon$이다) $\rho \to \kappa_-$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 서 있는 진행파]
$f(u) = u(1 - u)(u - \tfrac12)$, $c = 0$이라 합시다. $f$는 $(0, \tfrac12)$에서 음수, $(\tfrac12, 1)$에서 양수입니다. 첫째 단계의 방정식은 $pp' = -f$입니다. $F(u) = -\tfrac14u^2(1 - u)^2$이고(미분하면 $-\tfrac12u(1 - u)(1 - 2u) = f(u)$입니다) $F(1) = 0$입니다.

둘째 단계에서 (2)와 (3)의 (ii)가 두 해를 바로 줍니다. $P_0(u) = \sqrt{-2F(u)} = \tfrac{1}{\sqrt2}u(1 - u)$이고 $Q_0(u) = \sqrt{2(F(1) - F(u))}$도 같은 식입니다. 셋째 단계에서 둘은 $u = \tfrac12$에서 만나므로 이어 붙인 $p(u) = \tfrac{1}{\sqrt2}u(1 - u)$가 $(0, 1)$ 전체의 해입니다.

다섯째 단계에서 $z = -\sqrt2\int_{1/2}^{\varphi} \frac{du}{u(1 - u)} = -\sqrt2\ln\frac{\varphi}{1 - \varphi}$이므로
$$
\varphi(z) = \frac{1}{1 + e^{z/\sqrt2}}
$$
입니다. $\varphi(0) = \tfrac12$인 서 있는 진행파는 이것 하나입니다.
:::

:::example[기울기가 곧은 곳의 꼬리]
$[0, a]$에서 $f = 0$이고 $c > 0$이면 $P_c(u) = cu$입니다. 진행파가 있다면 높이가 $a$보다 낮은 곳에서 $\varphi' = -c\varphi$이므로, $\varphi(z_1) = a$인 $z_1$의 오른쪽에서 정확히 $\varphi(z) = ae^{-c(z - z_1)}$입니다. 반응이 없는 곳에서 확산이 미리 퍼뜨려 놓은 양이 빠르기 $c$로 다가오는 경계와 맞물린 모양입니다.
:::

:::counterexample[0으로 들어가는 길이 없는 빠르기]
$f(u) = u(1 - u)$이고 $c = 1$이면 $A_0 = 1$, $g_0 = f'(0) = 1$이므로 $A_0^2 = 1 < 4$입니다. (5)의 (ii)에 의해 $0$ 가까이에서 양수이면서 $p(0+) = 0$인 해는 없습니다. $Q_1$은 $(0, 1)$ 전체에서 양수이지만 $Q_1(0+) > 0$입니다. 기울기를 가진 채로 높이 $0$에 부딪히므로 진행파가 아닙니다.
:::

:::counterexample[반응이 0인 구간에서 빠르기 0]
$[0, a]$에서 $f = 0$이고 $c = 0$이면 기울기 방정식은 $p' = 0$입니다. 해는 상수뿐이므로 $p(0+) = 0$인 양의 해가 없습니다. (2)에서 $c = 0$일 때 $(0, a)$에서 $f < 0$을 따로 요구한 까닭입니다.
:::

## 확인 질문

:::check[단안정인 f, 곧 (0, 1)에서 f가 양수인 경우에 f′(0) = 1이고 c = 3인 진행파가 있다면 0에서 가능한 기울기 p(u)/u의 극한은 무엇인가?]
(5)의 이차방정식은 $\kappa^2 - 3\kappa + 1 = 0$이므로 $\tfrac{3 - \sqrt5}{2} \approx 0.382$나 $\tfrac{3 + \sqrt5}{2} \approx 2.618$입니다. 둘의 곱은 $1$입니다.
:::

:::check[Q_c를 구할 때 c가 음수여도 되는데 P_c에서는 c가 0 이상이어야 하는 까닭은 무엇인가?]
$Q_c$는 $f > 0$인 곳을 왼쪽으로 가며 받치는 함수 $\eta f$가 어떤 $c$에서도 있습니다. $P_c$는 $f \le 0$인 곳에서 아래를 $cu$와 $\sqrt{-2F}$로 받쳤고, 앞의 것은 $c > 0$일 때만 쓸모가 있습니다. $[0, a]$에서 $f = 0$이고 $c < 0$이면 $p' = c$라서 $0$에서 양수로 올라가는 해가 정말로 없습니다. 음수인 빠르기는 진행파의 (3)으로 뒤집어 다룹니다.
:::

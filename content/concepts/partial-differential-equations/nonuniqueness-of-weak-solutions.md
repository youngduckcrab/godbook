---
title: 약한 해가 유일하지 않은 예
title_en: Examples of Nonuniqueness of Weak Solutions
aliases: [팽창 충격파, 희박파, 약한 해의 비유일성, nonuniqueness of weak solutions, expansion shock, rarefaction wave]
kind: proposition
field: partial-differential-equations
msc: ["35L65", "35L67", "35D30"]
level: grad
summary: 버거스 방정식의 초깃값 문제에서 초깃값이 같은 약한 해를 여럿 만든다. 초깃값이 0 이어도 0 이 아닌 약한 해가 한없이 많다. 또 연속미분가능한 해에서는 같은 방정식도 무엇을 보존하는 꼴로 적느냐에 따라 충격파의 속도가 다르다는 것을 계산한다.
requires: [conservation-law, burgers-equation, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, rankine-hugoniot-condition, continuously-differentiable-rules]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Rankine-Hugoniot 절의 예 eggNonEquiv, shock_waves.tex:504–535; 존재와 유일성의 예, shock_waves.tex:537–611"
    checked: original
    note: "(2)의 두 해와 (3)의 발상을 확인한 곳이다. 출처의 eggNonEquiv 는 버거스 방정식에 u 를 곱해 v = u²/2 의 보존법칙을 만들고 충격파의 속도가 다르다는 것을 보인다. 여기서는 v = u² 으로 두어 유량함수의 계수가 다르다. 548–607행의 예는 (2)의 두 해 말고도 0 부터 r 까지는 희박파, r 에서 1 까지는 계단인 해의 족(0 ≤ r ≤ 1)을 적는다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers 노트북, An unphysical weak solution 절, 칸 22"
    checked: original
    note: "(2)의 팽창 충격파가 약한 해이지만 물리적이지 않다고 설명한 곳이다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 19.2 뒤의 문단 (인쇄 p.125)"
    checked: original
    note: "비선형인 경우에는 약한 해가 하나뿐이 아니고 그래서 엔트로피 조건을 둔다고 말한다. (1)의 세 계단으로 된 함수와 (4)의 계산은 이 사이트에서 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F(s) = \frac{1}{2}s^2$이라 하자. 곧 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1\bigl(\frac{1}{2}u^2\bigr) = 0$은 버거스 방정식이다. 약한 해는 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 것이고, $E_\infty = \{(x, t) \in \mathbb{R}^2 : 0 \le t\}$이며, 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다.

1. (영함수에서 나오는 해) 양수 $\alpha$에 대하여 $u_\alpha : E_\infty \to \mathbb{R}$를
   $$
   u_\alpha(x, t) = \begin{cases} -\alpha & (\tfrac{-\alpha t}{2} < x < 0) \\ \alpha & (0 < x < \tfrac{\alpha t}{2}) \\ 0 & (\text{나머지}) \end{cases}
   $$
   로 정한다. $u_\alpha$는 초깃값이 영함수인 $E_\infty$ 위의 약한 해이다. 영함수도 그렇고, $u_\alpha$들과 영함수 가운데 어느 둘도 거의 같지 않다.
2. (팽창 충격파와 희박파) $f$가 $x \le 0$에서 $0$, $x > 0$에서 $1$인 함수라 하자. $E_\infty$에서 $w_1$은 $x \le t/2$이면 $0$, $x > t/2$이면 $1$인 함수이고, $w_2$는 $t = 0$에서 $f$와 같고 $t > 0$에서
   $$
   w_2(x, t) = \begin{cases} 0 & (x \le 0) \\ \dfrac{x}{t} & (0 < x < t) \\ 1 & (x \ge t) \end{cases}
   $$
   인 함수라 하자. $w_1$과 $w_2$는 모두 초깃값이 $f$인 $E_\infty$ 위의 약한 해이고, 둘은 거의 같지 않다. $w_1$을 **팽창 충격파**(expansion shock), $w_2$를 **희박파**(rarefaction wave)라 한다.
3. (**보존하는 양이 다르면 충격파도 다르다**) $H(s) = \frac{2}{3}|s|^{3/2}$이라 하고 둘째 보존법칙 $\partial_2 v + \partial_1(H(v)) = 0$을 생각한다.
   - (i) $G \subseteq \mathbb{R}^2$가 열린집합이고 $u : G \to \mathbb{R}$가 연속미분가능하며 모든 값이 양수라 하자. $u$가 $G$에서 버거스 방정식의 고전적 해인 것은 정확히 $u^2$이 $G$에서 둘째 보존법칙의 고전적 해일 때이다.
   - (ii) $a$, $b$가 $0$ 이상인 서로 다른 실수이고 $\lambda$가 실수라 하자. $x < \lambda t$이면 $a$, $x \ge \lambda t$이면 $b$인 함수 $u : E_\infty \to \mathbb{R}$가 버거스 방정식의 약한 해인 것은 정확히 $\lambda = \frac{a + b}{2}$일 때이고, $u^2$이 둘째 보존법칙의 약한 해인 것은 정확히
     $$
     \lambda = \frac{2(a^2 + ab + b^2)}{3(a + b)}
     $$
     일 때이다. 둘째 수에서 첫째 수를 뺀 값은 $\frac{(a - b)^2}{6(a + b)} > 0$이다. 따라서 두 조건을 함께 만족하는 $\lambda$는 없다. $a = 1$, $b = 0$이면 두 수는 $\frac{1}{2}$과 $\frac{2}{3}$이다.
4. (에너지가 늘어난다) 모든 $t \ge 0$에서
   $$
   \begin{gathered}
   \int_{\mathbb{R}} u_\alpha(x, t)\,dx = 0, \\
   \int_{\mathbb{R}} \frac{u_\alpha(x, t)^2}{2}\,dx = \frac{\alpha^3 t}{2}
   \end{gathered}
   $$
   이다.
:::

:::english
Let $F(s) = \frac{1}{2}s^2$, so that the conservation law $\partial_2 u + \partial_1\bigl(\frac{1}{2}u^2\bigr) = 0$ is Burgers' equation. Weak solutions are as in the entry on weak solutions of a conservation law, $E_\infty = \{(x, t) \in \mathbb{R}^2 : 0 \le t\}$, and the term almost equal is as in the entry on bounded functions continuous in time.

1. (Solutions arising from the zero function) For a positive number $\alpha$ define $u_\alpha : E_\infty \to \mathbb{R}$ by
   $$
   u_\alpha(x, t) = \begin{cases} -\alpha & (\tfrac{-\alpha t}{2} < x < 0) \\ \alpha & (0 < x < \tfrac{\alpha t}{2}) \\ 0 & (\text{otherwise}). \end{cases}
   $$
   Then $u_\alpha$ is a weak solution on $E_\infty$ whose initial value is the zero function. So is the zero function, and no two of the functions $u_\alpha$ and the zero function are almost equal.
2. (Expansion shock and rarefaction wave) Let $f$ be the function equal to $0$ for $x \le 0$ and to $1$ for $x > 0$. On $E_\infty$ let $w_1$ be the function equal to $0$ for $x \le t/2$ and to $1$ for $x > t/2$, and let $w_2$ be the function that equals $f$ at $t = 0$ and for $t > 0$
   $$
   w_2(x, t) = \begin{cases} 0 & (x \le 0) \\ \dfrac{x}{t} & (0 < x < t) \\ 1 & (x \ge t). \end{cases}
   $$
   Both $w_1$ and $w_2$ are weak solutions on $E_\infty$ with initial value $f$, and they are not almost equal. We call $w_1$ an **expansion shock** and $w_2$ a **rarefaction wave**.
3. (**Different conserved quantities, different shocks**) Let $H(s) = \frac{2}{3}|s|^{3/2}$ and consider the second conservation law $\partial_2 v + \partial_1(H(v)) = 0$.
   - (i) Let $G \subseteq \mathbb{R}^2$ be open and let $u : G \to \mathbb{R}$ be continuously differentiable with positive values. Then $u$ is a classical solution of Burgers' equation on $G$ exactly when $u^2$ is a classical solution of the second conservation law on $G$.
   - (ii) Let $a$, $b$ be distinct nonnegative real numbers and $\lambda$ a real number. The function $u : E_\infty \to \mathbb{R}$ equal to $a$ for $x < \lambda t$ and to $b$ for $x \ge \lambda t$ is a weak solution of Burgers' equation exactly when $\lambda = \frac{a + b}{2}$, and $u^2$ is a weak solution of the second conservation law exactly when
     $$
     \lambda = \frac{2(a^2 + ab + b^2)}{3(a + b)}.
     $$
     The second number minus the first is $\frac{(a - b)^2}{6(a + b)} > 0$. Hence no $\lambda$ satisfies both conditions. For $a = 1$, $b = 0$ the two numbers are $\frac{1}{2}$ and $\frac{2}{3}$.
4. (The energy grows) For all $t \ge 0$
   $$
   \begin{gathered}
   \int_{\mathbb{R}} u_\alpha(x, t)\,dx = 0, \\
   \int_{\mathbb{R}} \frac{u_\alpha(x, t)^2}{2}\,dx = \frac{\alpha^3 t}{2}.
   \end{gathered}
   $$
:::

## 직관

약한 해의 조건은 양의 계산만 맞추라고 합니다. 계단이 움직이는 빠르기는 정해 주지만, 계단이 생겨도 되는지는 묻지 않습니다. 그래서 아무것도 없던 곳에서 계단 셋이 갑자기 솟아나도 계산만 맞으면 막을 수 없습니다. (1)의 $u_\alpha$가 그렇습니다. 가운데에서 왼쪽은 $-\alpha$, 오른쪽은 $\alpha$로 갈라지고 더한 양은 $0$으로 남습니다.

(2)에서는 뒤가 $0$, 앞이 $1$이라 앞이 더 빨리 달아납니다. 벌어지는 틈을 메우는 방법이 둘입니다. 틈 한가운데에 계단을 그대로 두는 것이 $w_1$이고, $0$과 $1$ 사이의 값을 부채처럼 펴서 메우는 것이 $w_2$입니다. $w_1$의 계단에서는 특성직선이 계단에서 양쪽으로 나오므로, 계단 위의 값이 초깃값에서 온 것이 아닙니다.

(4)는 $u_\alpha$가 이상한 까닭을 수로 보여 줍니다. 먼 곳에서 $0$인 연속미분가능한 해에서는 보존되는 에너지가 여기서는 저절로 늘어납니다. 물리적인 해를 고르는 조건은 이런 일을 금지하는 꼴로 적게 되고, 그것이 다음 단원의 주제입니다.

(3)은 다른 종류의 경고입니다. 식을 변형해 얻은 방정식은 연속미분가능한 해에서는 같지만, 뛰는 해에서는 다른 방정식입니다. 무엇이 정말로 보존되는지를 먼저 정해야 합니다.

## 증명

:::idea
모두 조각마다 상수이거나 $x/t$인 함수이므로 랭킨–위고니오 조건으로 확인한다. 뛰는 곡선마다 현의 기울기를 계산하면 된다.
:::

:::hint
버거스 방정식에서 $a$와 $b$ 사이의 현의 기울기는 $\frac{1}{2}(a^2 - b^2)/(a - b) = \frac{a + b}{2}$이다.
:::

:::proof
"조건 (1)"은 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 번호이다. 아래의 함수는 모두 유계이고, $Z$는 원점에서 나오는 유한 개의 반직선 $x = \lambda t$($t \ge 0$)의 합집합이며 서로 다른 반직선은 원점에서만 만난다. 원점은 $G_\infty$의 점이 아니므로 모서리점이 없다. 반직선들이 나누는 영역마다 함수는 상수이거나 $x/t$이므로 조건 (1)의 (ii)에 의해 $Z$ 밖에서 조각마다 매끄럽다. 서로 다른 두 값 $a$(왼쪽), $b$(오른쪽) 사이의 도약에서 버거스 방정식의 현의 기울기는 $\frac{a + b}{2}$이다.

**(1).** $Z$는 세 반직선 $x = -\frac{\alpha t}{2}$, $x = 0$, $x = \frac{\alpha t}{2}$의 합집합이다. 도약은 차례로 $0$에서 $-\alpha$로, $-\alpha$에서 $\alpha$로, $\alpha$에서 $0$으로이고, 현의 기울기는 $-\frac{\alpha}{2}$, $0$, $\frac{\alpha}{2}$로 반직선의 빠르기와 같다. $Z$ 밖에서 $u_\alpha$는 상수이다. 조건 (2)에 의해 약한 해이고, $t = 0$에서는 부등식을 만족하는 $x$가 없으므로 초깃값은 영함수이다. 영함수는 분명히 약한 해이다. $0 < \alpha < \alpha'$이면 $t > 0$일 때 $0 < x < \frac{\alpha t}{2}$에서 $u_\alpha$, $u_{\alpha'}$, 영함수의 값이 서로 다른 상수이므로 어느 둘도 거의 같지 않다.

**(2).** $w_1$의 $Z$는 $x = \frac{t}{2}$이고 현의 기울기는 $\frac{0 + 1}{2}$이다. $w_2$의 $Z$는 $x = 0$과 $x = t$이고, 두 곳에서 도약은 $0$이므로 조건 (3)에 의해 확인할 것이 없다. $0 < x < t$에서 $\partial_2 w_2 + w_2\,\partial_1 w_2 = -\frac{x}{t^2} + \frac{x}{t} \cdot \frac{1}{t} = 0$이다. 둘 다 조건 (2)에 의해 약한 해이고 초깃값은 $f$이다. $t > 0$이면 $0 < x < \frac{t}{2}$에서 $w_1 = 0 < w_2$이므로 둘은 거의 같지 않다.

**(3).** (i) $v = u^2$이라 하자. $u > 0$이므로 $H(v) = \frac{2}{3}u^3$이고, $v$와 $H(v)$는 연속미분가능하며
$$
\begin{aligned}
&\partial_2 v + \partial_1(H(v)) \\
&\quad = 2u\,\partial_2 u + 2u^2\,\partial_1 u \\
&\quad = 2u(\partial_2 u + u\,\partial_1 u)
\end{aligned}
$$
이다. $2u \ne 0$이므로 한쪽이 $0$인 것과 다른 쪽이 $0$인 것은 같다.

(ii) $u$의 $Z$는 $x = \lambda t$이다. $u$는 $Z$ 밖에서 상수이므로 조건 (2)와 (3)에 의해 $u$가 약한 해인 것은 정확히 $\lambda$가 현의 기울기 $\frac{a + b}{2}$일 때이다. $u^2$은 $a^2$에서 $b^2$으로 뛰고 $H(a^2) = \frac{2}{3}a^3$, $H(b^2) = \frac{2}{3}b^3$이므로, 둘째 보존법칙에서는 현의 기울기가
$$
\begin{aligned}
&\frac{2}{3} \cdot \frac{a^3 - b^3}{a^2 - b^2} \\
&\quad = \frac{2(a^2 + ab + b^2)}{3(a + b)}
\end{aligned}
$$
이다($a \ne b$이고 $a, b \ge 0$이므로 $a + b > 0$). 두 수의 차이의 분자는 $6(a + b)$로 통분하면 $4(a^2 + ab + b^2) - 3(a + b)^2 = (a - b)^2$이다.

**(4).** 시각 $t$에 $u_\alpha$는 길이가 $\frac{\alpha t}{2}$인 구간에서 $-\alpha$, 같은 길이의 구간에서 $\alpha$이고 다른 점에서 $0$이다. 따라서 적분은 $0$이고, $\frac{1}{2}u_\alpha^2$의 적분은 $\frac{\alpha^2}{2} \cdot \alpha t$이다.
:::

## 예시와 반례

:::example[시각 $s$까지 기다렸다가 갈라지는 해]
영함수는 시각 $s > 0$에도 영함수이므로, $t < s$에서는 $0$이고 $t \ge s$에서는 $u_\alpha(x, t - s)$인 함수도 초깃값이 $0$인 약한 해입니다. 약한 해는 시각을 이어 붙일 수 있기 때문입니다. 그래서 어느 시각까지의 값을 모두 알아도 그 뒤가 정해지지 않습니다.
:::

:::example[앞이 느린 계단]
초깃값이 $x < 0$에서 $1$, $x \ge 0$에서 $0$이면 $x = t/2$를 따라 뛰는 계단이 약한 해입니다. 이번에는 뒤의 값이 앞의 값을 따라잡으므로 특성직선이 양쪽에서 계단으로 들어옵니다. 그러나 이 초깃값에서도 약한 해는 하나가 아닙니다. 값이 $0$인 곳의 점 $(5, 0)$에서 $u_\alpha$와 같은 세 계단이 솟아나게 하고, 큰 계단 $x = t/2$가 그 가운데 가장 왼쪽의 계단 $x = 5 - \alpha t/2$에 닿기 전까지, 곧 $E_T$($T = \frac{10}{1 + \alpha}$)에서만 보면 그것도 약한 해입니다.
:::

:::counterexample[유량함수가 일차식이면 이렇게 만들 수 없다]
$F(s) = cs$이면 계단의 빠르기는 높이에 상관없이 모두 $c$입니다. $x = 0$에서 나온 두 계단이 벌어질 수 없으므로 $u_\alpha$와 같은 구성이 되지 않습니다. 위의 예들은 유량함수가 굽어 있어서 계단의 높이마다 빠르기가 다르다는 것을 씁니다.
:::

## 확인 질문

:::check[$u_\alpha$의 가운데 계단의 빠르기가 $0$인 까닭은 무엇인가?]
왼쪽의 값 $-\alpha$와 오른쪽의 값 $\alpha$에서 유량 $\frac{1}{2}s^2$이 같기 때문입니다. 유량의 도약이 $0$이고 값의 도약은 $2\alpha \ne 0$이므로 빠르기는 $0$입니다.
:::

:::check[(3)의 (i)에서 $u$의 값이 양수라는 조건을 빼면 어떻게 되는가?]
$u < 0$인 곳에서는 $v = u^2$이면 $H(v) = \frac{2}{3}|u|^3 = -\frac{2}{3}u^3$이므로 $\partial_2 v + \partial_1(H(v)) = 2u(\partial_2 u - u\,\partial_1 u)$입니다. 곧 $u$가 아니라 $-u$가 버거스 방정식을 만족해야 합니다. $v$는 $u$의 부호를 잊으므로 두 방정식은 더 이상 같지 않습니다.
:::

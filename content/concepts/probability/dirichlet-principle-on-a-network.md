---
title: 회로망의 디리클레 원리
title_en: Dirichlet Principle on a Network
aliases: [유효 전도도의 최솟값 표현, Dirichlet principle on a network, dual Thomson principle]
kind: theorem
field: probability
msc: ["31C20", "94C05", "60J45"]
level: undergrad
summary: 회로망에서 두 집합에서의 값을 정한 함수 가운데 에너지가 가장 작은 것은 그 사이에서 조화인 함수 하나뿐이라는 것을 증명한다. 에너지의 넘치는 몫은 조화인 함수와의 차의 에너지와 정확히 같다. 특히 유효 전도도는 한 집합에서 1, 다른 집합에서 0 인 함수의 에너지의 최솟값이다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, energy-on-a-network, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.5 Currents minimize energy dissipation, Exercise 1.3.11 (p.50), Exercise 1.3.12 (p.51)"
    checked: original
    note: "출처의 Exercise 1.3.11 은 a 에서 1, b 에서 0 인 함수 u 가운데 (u_x − u_y)²C_xy 를 모든 x, y 에 걸쳐 더한 것의 절반을 전압이 가장 작게 한다는 것을 보이라는 문제이고, 이 원리가 'Dirichlet Principle' 로 알려져 있지만 이것도 Thomson 이 찾은 것이라고 적는다. 출처가 연습문제로 두므로 증명은 이 사이트가 썼다. 길은 출처 p.50 의 Thomson's Principle 증명에서 흐름을 함수로 바꾼 것과 같다. (2)의 등호 조건과 (1)의 등식은 문제의 진술에 없다. 예시 '한 점의 값을 이웃의 평균으로 바꾸기'는 Exercise 1.3.12(p.51)가 말하는, 이웃의 평균으로 바꾸면 에너지가 줄기만 한다는 것의 보기이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망과 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 가정 (F), 전압 $u_{A,B}$, $\operatorname{Ceff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, $B$에서 상수인 함수의 에너지 $\operatorname{En}$은 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 것이다. $(V, c)$, $A$, $B$가 (F)를 만족한다고 하고 $D = V - (A \cup B)$, $u = u_{A,B}$로 쓴다. $\alpha$, $\beta$는 실수이고, $f : V \to \mathbb{R}$는 $A$에서 값이 $\alpha$, $B$에서 값이 $\beta$인 함수이다. $D$에서의 값은 아무 실수여도 된다. $v = \beta + (\alpha - \beta) u$라 하자. $v$는 $A$에서 $\alpha$, $B$에서 $\beta$이고 $D$에서 조화인 하나뿐인 함수이다.

1. (넘치는 몫)
   $$
   \begin{aligned}
   \operatorname{En}(f) &= (\alpha - \beta)^2 \operatorname{Ceff}(A, B) \\
   &\quad + \operatorname{En}(f - v)
   \end{aligned}
   $$
   이다.
2. (디리클레 원리) $\operatorname{En}(f) \ge (\alpha - \beta)^2 \operatorname{Ceff}(A, B)$이고, 등호가 성립하는 것은 정확히 $f$가 $D$에서 조화일 때, 곧 $f = v$일 때이다.
3. (유효 전도도) $A$에서 $1$, $B$에서 $0$인 함수 $V \to \mathbb{R}$의 에너지 가운데 가장 작은 것은 $\operatorname{Ceff}(A, B)$이고, 에너지가 그 값인 함수는 $u$뿐이다.
:::

:::english
Networks and connected networks are as in the entry on networks and conductances, and "harmonic on $D$" is as in the entry on harmonic functions on a network. Assumption (F), the voltage $u_{A,B}$ and $\operatorname{Ceff}$ are as in the entry on effective conductance, and the energy $\operatorname{En}$ of a function constant on $B$ is as in the entry on the energy of functions and flows. Let $(V, c)$, $A$, $B$ satisfy (F) and write $D = V - (A \cup B)$ and $u = u_{A,B}$. Let $\alpha$, $\beta$ be real numbers and let $f : V \to \mathbb{R}$ be a function with the value $\alpha$ on $A$ and the value $\beta$ on $B$. Its values on $D$ may be any real numbers. Put $v = \beta + (\alpha - \beta) u$. This is the only function that is $\alpha$ on $A$, $\beta$ on $B$ and harmonic on $D$.

1. (The excess)
   $$
   \begin{aligned}
   \operatorname{En}(f) &= (\alpha - \beta)^2 \operatorname{Ceff}(A, B) \\
   &\quad + \operatorname{En}(f - v).
   \end{aligned}
   $$
2. (Dirichlet principle) $\operatorname{En}(f) \ge (\alpha - \beta)^2 \operatorname{Ceff}(A, B)$, with equality exactly when $f$ is harmonic on $D$, that is, when $f = v$.
3. (Effective conductance) The smallest energy of a function $V \to \mathbb{R}$ that is $1$ on $A$ and $0$ on $B$ is $\operatorname{Ceff}(A, B)$, and $u$ is the only function with that energy.
:::

## 직관

$A$의 값을 $1$, $B$의 값을 $0$으로 묶어 두고 사이의 점들의 값을 마음대로 정한다고 합시다. 이웃한 두 점의 값이 크게 다르면 그 변의 몫 $c(x, y)(f(x) - f(y))^2$이 커집니다. 한 점의 값만 움직일 때 그 점에 닿는 변들의 몫의 합은 값에 관한 이차식이고, 값이 이웃에서의 값의 평균(전도도로 무게를 준 것)일 때 가장 작습니다. 모든 점이 이웃의 평균인 함수가 조화함수이므로, 가장 작은 에너지를 주는 함수로 전압이 나오는 것은 자연스럽습니다.

(1)은 피타고라스 정리와 같은 꼴입니다. 전압과, 전압에서 벗어난 부분 $f - v$를 곱해 더한 것이 $0$이라서 에너지가 두 조각으로 나뉩니다. 이 합이 $0$이 되는 까닭은 $f - v$가 $A$와 $B$에서 $0$이고, 나머지 점에서는 전압이 정하는 전류의 나가는 양이 $0$이기 때문입니다. 연결 회로망이라는 가정은 등호를 따질 때 쓰입니다. 에너지가 $0$인 함수가 상수뿐이어야 $f = v$를 얻습니다.

쓰임새는 부등식 쪽에 있습니다. 전압을 구하지 못해도 $A$에서 $1$, $B$에서 $0$인 함수를 아무것이나 하나 만들면 유효 전도도를 위에서 누를 수 있습니다. 편미분방정식에서 디리클레 원리라 부르는 것은 열린집합 위의 함수의 적분에 관한 다른 정리이고, 이 항목의 증명은 그것을 쓰지 않습니다.

## 증명

:::idea
$f$를 $v$와 $g = f - v$로 나누어 제곱을 전개한다. $g$는 $A \cup B$에서 $0$이고 $D$에서 $\mathrm{L}_c v = 0$이므로, 부분합 공식에 의해 섞인 항의 합이 사라진다.
:::

:::hint
$(f(x) - f(y))^2$을 $v$의 차와 $g$의 차로 전개하고, 가운데 항에 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (2)를 쓸 수 있는지 봅니다.
:::

:::proof
$K = V - B$라 하자. $v$에 관한 말은 유효 전도도와 유효저항의 (4)이다.

**(1)의 증명.** $g = f - v$로 두면 $g$는 $A \cup B$에서 $0$이다. $(x, y) \in \mathbf{E}(K)$에서
$$
\begin{aligned}
&\bigl(f(x) - f(y)\bigr)^2 \\
&\quad = \bigl(v(x) - v(y)\bigr)^2 \\
&\qquad + 2 \bigl(g(x) - g(y)\bigr)\bigl(v(x) - v(y)\bigr) \\
&\qquad + \bigl(g(x) - g(y)\bigr)^2
\end{aligned}
$$
이다. 양변에 $c(x, y)$를 곱해 $\mathbf{E}(K)$에서 더하고 $\frac{1}{2}$을 곱하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)), 첫 항은 $\operatorname{En}(v)$, 마지막 항은 $\operatorname{En}(g)$가 된다. $g$는 $V - K = B$에서 $0$이므로 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (2)에 의해 가운데 항은
$$
2 \sum_{x \in K} g(x)\, \mathrm{L}_c v(x)
$$
이다. $x \in A$이면 $g(x) = 0$이고 $x \in D$이면 $\mathrm{L}_c v(x) = 0$이므로 이 수는 $0$이다. 함수의 에너지와 흐름의 에너지의 (2)와 (5)에 의해 $\operatorname{En}(v) = (\alpha - \beta)^2 \operatorname{En}(u) = (\alpha - \beta)^2 \operatorname{Ceff}(A, B)$이다.

**(2)의 증명.** 같은 항목의 (2)에 의해 $\operatorname{En}(f - v) \ge 0$이고, $0$인 것은 정확히 $f - v$가 상수일 때이다. $f - v$는 공집합이 아닌 집합 $B$에서 $0$이므로 이것은 $f = v$와 같은 말이다. $f$가 $D$에서 조화인 것도 $v$가 하나뿐이라는 것에 의해 $f = v$와 같은 말이다.

**(3)의 증명.** (2)에서 $\alpha = 1$, $\beta = 0$으로 둔 것이다. 이때 $v = u$이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 두 값을 어림잡기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $A = \{1\}$, $B = \{3\}$이면 $u(2) = \frac{2}{3}$, $u(4) = \frac{1}{4}$이고 $\operatorname{Ceff}(1, 3) = \frac{17}{12}$입니다. $f(1) = 1$, $f(3) = 0$, $f(2) = f(4) = \frac{1}{2}$로 어림잡으면 $\operatorname{En}(f) = \frac{1}{4}(2 + 1 + 3 + 1) = \frac{7}{4}$입니다. 차 $f - u$는 $2$에서 $-\frac{1}{6}$, $4$에서 $\frac{1}{4}$이고 그 에너지는 $\frac{3}{36} + \frac{4}{16} = \frac{1}{3}$입니다. $\frac{17}{12} + \frac{1}{3} = \frac{7}{4}$이므로 (1)과 맞습니다.
:::

:::example[한 점의 값을 이웃의 평균으로 바꾸기]
앞 예의 $f$에서 점 $4$의 값만 이웃의 평균 $\frac{1 \cdot 1 + 3 \cdot 0}{4} = \frac{1}{4}$로 바꾸면 에너지는 $\frac{3}{4} + \frac{9}{16} + \frac{3}{16} = \frac{3}{2}$으로 줄어듭니다. 이어서 점 $2$의 값도 평균 $\frac{2 \cdot 1 + 1 \cdot 0}{3} = \frac{2}{3}$로 바꾸면 전압이 되어 $\frac{17}{12}$에 이릅니다. 두 점이 이웃이 아니라서 두 번 만에 끝났습니다.
:::

:::counterexample[떨어진 덩어리가 있을 때의 등호]
점 $1$, $2$, $3$에서 $c(1, 2) = c(2, 1) = 1$, $c(3, 3) = 1$이고 나머지가 $0$이라 합시다. $A = \{1\}$, $B = \{2\}$이고 $f(1) = 1$, $f(2) = 0$이면 $f(3)$이 무엇이든 제곱의 합은 $1$입니다. 연결 회로망이 아니면 가장 작은 값을 주는 함수가 하나뿐이라는 말이 깨집니다.
:::

## 확인 질문

:::check[$D = \emptyset$ 이면 (3)은 무엇을 말하는가?]
$A$에서 $1$, $B$에서 $0$인 함수가 하나뿐이므로 고를 것이 없습니다. 그 함수의 에너지, 곧 $A$의 점과 $B$의 점 사이의 전도도를 모두 더한 것이 $\operatorname{Ceff}(A, B)$입니다.
:::

:::check[$A$ 에서 $1$, $B$ 에서 $0$ 인 함수의 에너지로 유효저항을 위에서 누를 수 있는가?]
없습니다. (3)이 주는 것은 $\operatorname{Ceff}(A, B) \le \operatorname{En}(f)$, 곧 $\operatorname{Reff}(A, B) \ge \frac{1}{\operatorname{En}(f)}$입니다. 함수는 유효저항의 아래쪽 어림만 줍니다. 앞의 네 점 회로망에서 $f$가 주는 것은 $\operatorname{Reff}(1, 3) \ge \frac{4}{7}$이고 실제 값은 $\frac{12}{17}$입니다.
:::

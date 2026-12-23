---
title: 톰슨 원리
title_en: Thomson's Principle
aliases: [톰슨의 원리, 유효저항의 최솟값 표현, Thomson's principle, Thomson principle]
kind: theorem
field: probability
msc: ["31C20", "05C21", "94C05"]
level: undergrad
summary: 회로망의 두 집합 사이를 지나는 단위 흐름 가운데 에너지가 가장 작은 것은 전류이고 그 에너지가 유효저항이라는 것을 증명한다. 넘치는 에너지는 전류와의 차인 세기 0 의 흐름의 에너지와 정확히 같다. 디리클레 원리와 함께 쓰면 함수 하나와 흐름 하나로 유효저항을 아래와 위에서 끼울 수 있다.
requires: [weighted-network, greens-identity-on-a-network, effective-conductance, energy-on-a-network, dirichlet-principle-on-a-network, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.5 Currents minimize energy dissipation, Thomson's Principle (p.49–50); 2.4.6 Solving the type problem by flows: a variant of the cutting method (p.110–111)"
    checked: original
    note: "출처 p.50 의 Thomson's Principle 은 키르히호프의 법칙이 정하는 a 에서 b 로의 단위 흐름이 모든 단위 흐름 가운데 에너지를 가장 작게 한다는 것이고, 증명은 차 d = j − i 가 세기 0 인 흐름이라 섞인 항이 Conservation of Energy 로 사라진다는 것이다. (1)의 증명은 같은 길이고, 세기가 1 이 아닌 흐름과 (F)를 만족하는 A, B 로 넓혀 적었다. p.49 는 이 값이 다른 어떤 단위 흐름의 에너지보다 작다고 말하고, p.50 의 증명은 작지 않다는 부등식까지 적는다. (2)의 등호 조건은 이것을 정확히 적은 것이다. p.49–50 은 전압을 어림으로 구한 네 점 회로에서 어림 전류의 에너지가 실제 값보다 조금 크다는 것을 수치로 보인다. p.110 은 단위 흐름의 에너지가 유효저항의 위쪽 어림이 된다는 쓰임을 적고, p.111 은 무한한 회로망에서 0 과 무한대 사이의 유효저항이 0 에서 무한대로 가는 아무 단위 흐름의 에너지보다 크지 않다는 정리를 (2)의 부등식을 유한한 부분에 써서 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
가정 (F), 전압 $u_{A,B}$, $\operatorname{Ceff}$, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, $\mathbf{E}(K)$는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이다. $A$에서 $B$로의 흐름과 그 세기, 단위 흐름, 단위 전류, 에너지 $\operatorname{En}$은 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 것이고, 단순 경로는 [[weighted-network|회로망과 전도도]]의 것이다. $(V, c)$, $A$, $B$가 (F)를 만족한다고 하고 $D = V - (A \cup B)$, $R = \operatorname{Reff}(A, B)$로 쓴다. $i(x, y) = c(x, y)(u_{A,B}(x) - u_{A,B}(y))$는 전압이 정하는 전류이고, $R\,i$는 단위 전류이다. $\theta$는 $A$에서 $B$로의 세기 $s$인 흐름이다.

1. (넘치는 몫) $\theta - sR\,i$는 $A$에서 $B$로의 세기 $0$인 흐름이고
   $$
   \operatorname{En}(\theta) = s^2 R + \operatorname{En}(\theta - sR\,i)
   $$
   이다.
2. (톰슨 원리) $\operatorname{En}(\theta) \ge s^2 R$이고, 등호가 성립하는 것은 정확히 모든 $(x, y) \in \mathbf{E}(V - B)$에서 $\theta(x, y) = sR\,i(x, y)$일 때이다. 특히 $A$에서 $B$로의 단위 흐름의 에너지 가운데 가장 작은 것은 $\operatorname{Reff}(A, B)$이다.
3. (함수와 흐름으로 끼우기) $f : V \to \mathbb{R}$가 $A$에서 $1$, $B$에서 $0$인 함수이고 $\theta$가 $A$에서 $B$로의 단위 흐름이면 $\operatorname{En}(f) > 0$이고
   $$
   \frac{1}{\operatorname{En}(f)} \le \operatorname{Reff}(A, B) \le \operatorname{En}(\theta)
   $$
   이다.
4. (단순 경로) $n \ge 1$이고 $\omega$가 $\omega(0) \in A$, $\omega(n) \in B$이며 $1 \le h < n$에서 $\omega(h) \in D$인 $n$걸음 단순 경로이면
   $$
   \begin{aligned}
   &\operatorname{Reff}(A, B) \\
   &\quad \le \sum_{h=1}^{n} \frac{1}{c(\omega(h - 1), \omega(h))}
   \end{aligned}
   $$
   이다.
:::

:::english
Assumption (F), the voltage $u_{A,B}$, $\operatorname{Ceff}$ and $\operatorname{Reff}$ are as in the entry on effective conductance, and $\mathbf{E}(K)$ is as in the entry on summation by parts on a network. Flows from $A$ to $B$, their strength, unit flows, the unit current flow and the energy $\operatorname{En}$ are as in the entry on the energy of functions and flows, and simple paths are as in the entry on networks and conductances. Let $(V, c)$, $A$, $B$ satisfy (F) and write $D = V - (A \cup B)$ and $R = \operatorname{Reff}(A, B)$. Let $i(x, y) = c(x, y)(u_{A,B}(x) - u_{A,B}(y))$ be the current determined by the voltage, so that $R\,i$ is the unit current flow. Let $\theta$ be a flow from $A$ to $B$ of strength $s$.

1. (The excess) $\theta - sR\,i$ is a flow from $A$ to $B$ of strength $0$, and
   $$
   \operatorname{En}(\theta) = s^2 R + \operatorname{En}(\theta - sR\,i).
   $$
2. (Thomson's principle) $\operatorname{En}(\theta) \ge s^2 R$, with equality exactly when $\theta(x, y) = sR\,i(x, y)$ for all $(x, y) \in \mathbf{E}(V - B)$. In particular, the smallest energy of a unit flow from $A$ to $B$ is $\operatorname{Reff}(A, B)$.
3. (Bounds from a function and a flow) If $f : V \to \mathbb{R}$ is $1$ on $A$ and $0$ on $B$, and $\theta$ is a unit flow from $A$ to $B$, then $\operatorname{En}(f) > 0$ and
   $$
   \frac{1}{\operatorname{En}(f)} \le \operatorname{Reff}(A, B) \le \operatorname{En}(\theta).
   $$
4. (Simple paths) If $n \ge 1$ and $\omega$ is an $n$-step simple path with $\omega(0) \in A$, $\omega(n) \in B$ and $\omega(h) \in D$ for $1 \le h < n$, then
   $$
   \begin{aligned}
   &\operatorname{Reff}(A, B) \\
   &\quad \le \sum_{h=1}^{n} \frac{1}{c(\omega(h - 1), \omega(h))}.
   \end{aligned}
   $$
:::

## 직관

$A$에서 $B$로 모두 $1$만큼 보내되, 변마다 보낸 양의 제곱에 저항을 곱한 만큼 값이 든다고 합시다. 한 길로 몰아 보내면 제곱 때문에 값이 커지고, 저항이 큰 길로 많이 보내도 손해입니다. 가장 적게 드는 방법은 전류가 갈라지는 대로 보내는 것이고, 그때 드는 값이 유효저항입니다.

전류를 가려내는 것은 전위입니다. 전류에서는 $\theta(x, y)/c(x, y)$가 어떤 함수의 차 $u(x) - u(y)$입니다. 다른 단위 흐름은 단위 전류에 세기 $0$인 흐름을 더한 것이고, 세기 $0$인 흐름을 전위차와 곱해 더하면 에너지 보존에 의해 $0$입니다. 그래서 더한 흐름의 에너지만큼 넘칩니다. $D$에서 나가는 양이 $0$이라는 조건이 쓰이는 곳도 여기입니다.

[[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]와 짝을 이룹니다. 함수는 유효저항을 아래에서, 흐름은 위에서 누릅니다. 두 어림이 만나면 그 값이 유효저항이고, 만나지 않아도 그 사이에 있다는 것을 압니다. 연립방정식을 풀지 않고 유효저항을 끼울 수 있다는 것이 이 짝의 쓸모입니다.

등호의 조건은 $\mathbf{E}(V - B)$에서만 말합니다. $B$의 두 점 사이에서 흐르는 양은 에너지에 들어가지 않으므로, 거기서 다르더라도 에너지는 가장 작을 수 있습니다.

## 증명

:::idea
$\theta$에서 세기가 같은 전류를 빼면 세기 $0$인 흐름이 남는다. 에너지를 전개했을 때 섞인 항은 이 흐름과 전압의 차를 곱해 더한 것이라 에너지 보존에 의해 $0$이다.
:::

:::hint
$\eta = \theta - sR\,i$로 두고 $\theta^2 / c$를 전개합니다. $c(x, y) > 0$이면 $i(x, y)/c(x, y)$는 무엇입니까?
:::

:::proof
$u = u_{A,B}$, $K = V - B$로 쓰고, [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]를 앞 항목이라 부른다.

**(1)의 증명.** $\eta = \theta - sR\,i$라 하자. 앞 항목의 (5)에 의해 $i$는 세기 $\operatorname{Ceff}(A, B)$인 흐름이므로, 앞 항목의 (3)의 (i)에 의해 $\eta$는 흐름이고 세기는 $s - sR \operatorname{Ceff}(A, B) = 0$이다. $(x, y) \in \mathbf{E}(K)$이면 $c(x, y) > 0$이고 $\theta = sR\,i + \eta$이므로
$$
\begin{aligned}
&\frac{\theta(x, y)^2}{c(x, y)} \\
&\ = s^2 R^2\, \frac{i(x, y)^2}{c(x, y)} \\
&\qquad + 2sR\, \eta(x, y) \\
&\qquad\qquad \cdot \bigl(u(x) - u(y)\bigr) \\
&\qquad + \frac{\eta(x, y)^2}{c(x, y)}
\end{aligned}
$$
이다. $\mathbf{E}(K)$에서 더하고 $\frac{1}{2}$을 곱하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)), 앞 항목의 (5)에 의해 첫 항은 $s^2 R^2 \operatorname{Ceff}(A, B) = s^2 R$이고, 마지막 항은 $\operatorname{En}(\eta)$이다. $u$는 $A$에서 $1$, $B$에서 $0$이고 $\eta$의 세기는 $0$이므로 앞 항목의 (4)에 의해 가운데 항은 $2sR \cdot (1 - 0) \cdot 0 = 0$이다.

**(2)의 증명.** 앞 항목의 (3)의 (ii)에 의해 $\operatorname{En}(\eta) \ge 0$이고, $0$인 것은 정확히 $\mathbf{E}(K)$에서 $\eta = 0$일 때이다. (1)에 의해 부등식과 등호의 조건을 얻는다. 단위 전류는 단위 흐름이고 에너지가 $R$이므로 $R$은 단위 흐름의 에너지 가운데 가장 작다.

**(3)의 증명.** [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (3)에 의해 $\operatorname{En}(f) \ge \operatorname{Ceff}(A, B) > 0$이다. 역수를 잡으면 왼쪽 부등식이고, 오른쪽은 (2)에서 $s = 1$로 둔 것이다.

**(4)의 증명.** 앞 항목의 (6)의 단위 흐름 $\theta_\omega$에 (2)를 쓴다.
:::

## 예시와 반례

:::example[네 점 회로망을 양쪽에서 끼우기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $A = \{1\}$, $B = \{3\}$이라 합시다. 두 줄로 $\frac{1}{2}$씩 보내는 단위 흐름의 에너지는 $\frac{1}{4}\bigl(\frac{1}{2} + 1 + 1 + \frac{1}{3}\bigr) = \frac{17}{24}$입니다. $f(1) = 1$, $f(2) = \frac{2}{3}$, $f(4) = \frac{1}{3}$, $f(3) = 0$인 함수의 에너지는 $\frac{2 + 4 + 3 + 4}{9} = \frac{13}{9}$입니다. 따라서 $\frac{9}{13} \le \operatorname{Reff}(1, 3) \le \frac{17}{24}$, 곧 $0.692$와 $0.709$ 사이입니다. 실제 값은 $\frac{12}{17}$이고, 흐름의 에너지는 이보다 $\frac{1}{408}$만큼 큽니다.
:::

:::example[둘러선 점들에서 두 길로 보내기]
전도도가 모두 $1$이고 $n$개의 점이 둘러선 회로망($n \ge 3$)에서, 한쪽으로 $m$걸음, 다른 쪽으로 $n - m$걸음 떨어진 두 점 $a$, $b$를 잡습니다($1 \le m \le n - 1$). $m$걸음인 쪽으로 $t$, 반대쪽으로 $1 - t$를 보내는 단위 흐름의 에너지는 $m t^2 + (n - m)(1 - t)^2$이고, $t = \frac{n - m}{n}$일 때 가장 작은 값 $\frac{m(n - m)}{n}$을 갖습니다. 단위 흐름은 이 꼴뿐이므로 이것이 유효저항입니다.
:::

:::counterexample[나가는 양의 조건을 버린 함수]
전도도가 모두 $1$인 구간 회로망 $\{0, 1, 2\}$에서 $A = \{0\}$, $B = \{2\}$이면 $\operatorname{Reff}(0, 2) = 2$입니다. $\theta(0, 1) = 1$, $\theta(1, 0) = -1$이고 나머지가 $0$인 반대칭 함수는 $0$에서 나가는 양이 $1$이고 제곱의 합이 $1$이지만, 점 $1$에서 나가는 양이 $-1$이라 흐름이 아닙니다. $D$에서 나가는 양이 $0$이라는 조건이 없으면 (2)의 부등식이 깨집니다.
:::

## 확인 질문

:::check[(4)에서 등호가 성립하면 단위 전류는 어떤 모양인가?]
(2)에 의해 $\mathbf{E}(V - B)$에서 단위 전류가 $\theta_\omega$와 같습니다. 곧 전류가 경로 $\omega$의 변으로만 흐릅니다. 구간 회로망의 양 끝 사이에서 그렇습니다. 경로 밖으로 매달린 점이 있어도 그쪽으로 전류가 흐르지 않으면 등호가 성립합니다.
:::

:::check[단위 흐름 $\theta$, $\eta$ 의 평균 $\frac{1}{2}(\theta + \eta)$ 의 에너지는 두 에너지의 평균보다 클 수 있는가?]
없습니다. 평균도 단위 흐름이고, 순서쌍마다 $\bigl(\frac{p + q}{2}\bigr)^2 \le \frac{p^2 + q^2}{2}$입니다. 두 변의 차가 $\frac{(p - q)^2}{4}$이기 때문입니다. $\mathbf{E}(V - B)$에서 $\theta$와 $\eta$가 다르면 평균의 에너지가 정말로 더 작습니다. 이것으로도 에너지가 가장 작은 단위 흐름이 $\mathbf{E}(V - B)$에서 하나뿐이라는 것을 볼 수 있습니다.
:::

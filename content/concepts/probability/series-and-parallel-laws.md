---
title: 직렬과 병렬
title_en: Series and Parallel Laws
aliases: [직렬 연결, 병렬 연결, 저항의 합성, series law, parallel law, resistors in series and parallel]
kind: proposition
field: probability
msc: ["31C20", "94C05"]
level: undergrad
summary: 두 점에서만 만나는 두 회로망을 붙이면 유효 전도도가 더해지고, 한 점에서만 만나는 두 회로망을 거쳐 가면 유효저항이 더해진다는 것을 증명한다. 한 점에 매달린 부분은 유효저항에 영향을 주지 않고, 이웃이 둘뿐인 점은 도선 하나로 바꿀 수 있다.
requires: [weighted-network, harmonic-function-on-a-network, effective-conductance, eliminating-a-vertex-of-a-network, function, set-operations, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability, Figure 21, Figure 22 (p.43), 정육면체의 계산 (p.44–45)"
    checked: original
    note: "출처 p.43 은 직렬로 이은 두 저항은 저항의 합인 저항 하나로, 병렬로 이은 두 저항은 전도도의 합인 저항 하나로 바꿀 수 있다는 것을 전기 회로에 관한 중요한 사실이라 부르고 증명 없이 쓴다. (4)가 직렬, 점이 둘뿐인 회로망을 붙이는 (1)이 병렬에 해당한다. p.44–45 는 이 두 규칙을 되풀이해 정육면체의 이웃한 두 점 사이의 회로를 저항 하나로 줄인다. 이 항목은 저항 하나 대신 아무 유한한 연결 회로망 둘을 붙이는 꼴로 진술하고, 두 전압을 이어 붙여 증명한다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric, Theorem 3 과 그 증명 (p.6)"
    checked: original
    note: "Theorem 3 의 증명은 두 점을 잇는 변 하나와 나머지 그래프를 병렬로 이은 두 저항으로 보고 변을 지운 뒤의 유효저항을 구한다. 확인 질문의 첫째가 (1)을 같은 방법으로 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, 가정 (F), 전압 $u_{a,b}$, 유효 전도도 $\operatorname{Ceff}$, 유효저항 $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다.

**두 회로망을 붙이기.** (1)–(3)에서 $(V_1, c_1)$과 $(V_2, c_2)$는 유한한 연결 회로망이고 $V = V_1 \cup V_2$이다. $i = 1, 2$에 대하여 $x$, $y$가 함께 $V_i$에 들면 $\tilde{c}_i(x, y) = c_i(x, y)$, 아니면 $\tilde{c}_i(x, y) = 0$으로 두고
$$
c(x, y) = \tilde{c}_1(x, y) + \tilde{c}_2(x, y)
$$
로 정한다. $V_1 \cap V_2 \ne \emptyset$이면 $(V, c)$는 유한한 연결 회로망이다. 이것을 두 회로망을 **붙인 회로망**이라 하고, $\operatorname{Ceff}_i$, $\operatorname{Reff}_i$는 $(V_i, c_i)$에서의 값을, $\operatorname{Ceff}$, $\operatorname{Reff}$는 $(V, c)$에서의 값을 뜻한다. 다음이 성립한다.

1. (병렬) $V_1 \cap V_2 = \{a, b\}$이고 $a \ne b$이면
   $$
   \begin{aligned}
   &\operatorname{Ceff}(a, b) \\
   &\ = \operatorname{Ceff}_1(a, b) + \operatorname{Ceff}_2(a, b)
   \end{aligned}
   $$
   이다. 특히 유한한 연결 회로망에서 $c(a, b)$와 $c(b, a)$를 $\gamma \ge 0$만큼 늘리면 $a$와 $b$ 사이의 유효 전도도는 $\gamma$만큼 늘어난다.
2. (직렬) $V_1 \cap V_2 = \{m\}$이고 $a \in V_1 - \{m\}$, $b \in V_2 - \{m\}$이면
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\ = \operatorname{Reff}_1(a, m) + \operatorname{Reff}_2(m, b)
   \end{aligned}
   $$
   이고 $u_{a,b}(m) = \dfrac{\operatorname{Reff}_2(m, b)}{\operatorname{Reff}(a, b)}$이다.
3. (매달린 부분) $V_1 \cap V_2 = \{m\}$이고 $a, b \in V_1$, $a \ne b$이면 $\operatorname{Reff}(a, b) = \operatorname{Reff}_1(a, b)$이다. 전압 $u_{a,b}$는 $V_1$에서 $(V_1, c_1)$의 전압과 같고 $V_2$에서 상수이다. $a = m$이거나 $b = m$이어도 된다.
4. (이웃이 둘뿐인 점) $(V, c)$가 연결 회로망이고($V$는 무한집합이어도 된다) $z \in V$이며, $z$가 아닌 $z$의 이웃이 정확히 서로 다른 두 점 $x$, $y$라 하자. $z$에 고리가 있어도 된다. $V' = V - \{z\}$에서, $x$와 $y$ 사이의 전도도만
   $$
   \begin{aligned}
   &c''(x, y) = c''(y, x) \\
   &\quad = c(x, y) \\
   &\qquad + \frac{1}{\frac{1}{c(x, z)} + \frac{1}{c(z, y)}}
   \end{aligned}
   $$
   로 바꾸고 나머지는 $c'' = c$로 두면 $(V', c'')$은 연결 회로망이다. $(V, c)$, $A$, $B$가 (F)를 만족하고 $z \notin A \cup B$이면 $(V', c'')$, $A$, $B$도 (F)를 만족하고 $A$와 $B$ 사이의 유효 전도도는 두 회로망에서 같다.
:::

:::english
Networks, loops and connected networks are as in the entry on networks and conductances, and assumption (F), the voltage $u_{a,b}$, the effective conductance $\operatorname{Ceff}$ and the effective resistance $\operatorname{Reff}$ are as in the entry on effective conductance and effective resistance.

**Joining two networks.** In (1)–(3), $(V_1, c_1)$ and $(V_2, c_2)$ are finite connected networks and $V = V_1 \cup V_2$. For $i = 1, 2$ put $\tilde{c}_i(x, y) = c_i(x, y)$ if $x$ and $y$ are both in $V_i$ and $\tilde{c}_i(x, y) = 0$ otherwise, and define
$$
c(x, y) = \tilde{c}_1(x, y) + \tilde{c}_2(x, y).
$$
If $V_1 \cap V_2 \ne \emptyset$, then $(V, c)$ is a finite connected network. It is called the network obtained by **joining** the two networks. $\operatorname{Ceff}_i$, $\operatorname{Reff}_i$ denote values in $(V_i, c_i)$, and $\operatorname{Ceff}$, $\operatorname{Reff}$ denote values in $(V, c)$. The following hold.

1. (Parallel) If $V_1 \cap V_2 = \{a, b\}$ and $a \ne b$, then
   $$
   \begin{aligned}
   &\operatorname{Ceff}(a, b) \\
   &\ = \operatorname{Ceff}_1(a, b) + \operatorname{Ceff}_2(a, b).
   \end{aligned}
   $$
   In particular, if $c(a, b)$ and $c(b, a)$ are increased by $\gamma \ge 0$ in a finite connected network, the effective conductance between $a$ and $b$ increases by $\gamma$.
2. (Series) If $V_1 \cap V_2 = \{m\}$, $a \in V_1 - \{m\}$ and $b \in V_2 - \{m\}$, then
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\ = \operatorname{Reff}_1(a, m) + \operatorname{Reff}_2(m, b)
   \end{aligned}
   $$
   and $u_{a,b}(m) = \dfrac{\operatorname{Reff}_2(m, b)}{\operatorname{Reff}(a, b)}$.
3. (Dangling part) If $V_1 \cap V_2 = \{m\}$, $a, b \in V_1$ and $a \ne b$, then $\operatorname{Reff}(a, b) = \operatorname{Reff}_1(a, b)$. The voltage $u_{a,b}$ agrees on $V_1$ with the voltage of $(V_1, c_1)$ and is constant on $V_2$. The cases $a = m$ and $b = m$ are allowed.
4. (A point with only two neighbours) Let $(V, c)$ be a connected network ($V$ may be infinite), let $z \in V$, and suppose that the neighbours of $z$ other than $z$ are exactly two distinct points $x$, $y$. The point $z$ may have a loop. On $V' = V - \{z\}$ change only the conductance between $x$ and $y$, to
   $$
   \begin{aligned}
   &c''(x, y) = c''(y, x) \\
   &\quad = c(x, y) \\
   &\qquad + \frac{1}{\frac{1}{c(x, z)} + \frac{1}{c(z, y)}},
   \end{aligned}
   $$
   and put $c'' = c$ elsewhere. Then $(V', c'')$ is a connected network. If $(V, c)$, $A$, $B$ satisfy (F) and $z \notin A \cup B$, then $(V', c'')$, $A$, $B$ also satisfy (F), and the effective conductance between $A$ and $B$ is the same in the two networks.
:::

## 직관

병렬은 갈라졌다가 다시 만나는 두 길입니다. 양 끝의 전위가 같으므로 두 길은 서로를 모르고 각자의 전류를 나르고, 전류의 합이 더해집니다. 그래서 전도도가 더해집니다.

직렬은 목 $m$ 하나를 반드시 지나는 길입니다. 앞쪽을 지난 전류가 모두 뒤쪽을 지나므로 전류가 같고, 전위차가 더해집니다. 그래서 저항이 더해집니다. $m$의 전위는 전체 전위차를 두 저항의 비로 나눈 자리에 있습니다.

매달린 부분에는 전류가 흐르지 않습니다. 들어가면 같은 목으로 나와야 하므로 결국 흐르지 않는 것과 같고, 그 안의 전위는 목의 전위와 같습니다. 걷기는 매달린 부분에서 시간을 보낼 수 있지만, 어디에 먼저 닿는지는 바뀌지 않습니다.

## 증명

:::idea
두 회로망의 전압을 알맞게 늘리고 옮겨 만나는 점에서 값이 같게 이어 붙인다. 붙인 함수의 $\mathrm{L}_c$는 두 회로망의 $\mathrm{L}$의 합이므로, 안쪽에서 조화인지와 전류의 합을 바로 읽을 수 있다. (4)는 점 지우기에서 생기는 고리를 버린 것이다.
:::

:::hint
(2)에서는 $b$에서 $0$, $m$에서 $\operatorname{Reff}_2(m, b)$, $a$에서 두 저항의 합이 되는 함수를 만듭니다. 그러면 흐르는 전류의 합이 $1$입니다.
:::

:::proof
**붙인 회로망.** $c$는 $0$ 이상이고 대칭이며, $x \in V_i$이면 $(V_i, c_i)$에서의 이웃은 $c$에서도 이웃이다. $V$가 유한집합이므로 $(V, c)$는 회로망이다. $(V_i, c_i)$의 경로는 $(V, c)$의 경로이므로, 같은 $V_i$에 드는 두 점 사이에는 경로가 있고, 그렇지 않은 두 점은 $V_1 \cap V_2$의 점을 거쳐 이을 수 있다(회로망과 전도도의 (2)의 (i)). 그래서 연결 회로망이다. $v : V \to \mathbb{R}$이고 $v_i = v|_{V_i}$라 하면 회로망과 전도도의 (1)의 (ii)에 의해 $\mathrm{L}_c v(x)$는 $V$ 위의 합 $\sum_{y \in V} c(x, y)(v(x) - v(y))$이다. $x \in V_i$이면 $\sum_{y \in V} \tilde{c}_i(x, y)(v(x) - v(y)) = \mathrm{L}_{c_i} v_i(x)$이고, $x \notin V_i$이면 $0$이다. 따라서
$$
\mathrm{L}_c v(x) = \sum_{i \,:\, x \in V_i} \mathrm{L}_{c_i} v_i(x)
$$
이다. 합은 $x \in V_i$인 $i \in \{1, 2\}$에 걸친 것이다. 이 등식을 아래에서 붙임 식이라 부른다.

**(1)의 증명.** $u_i$를 $(V_i, c_i)$에서 $a$와 $b$ 사이의 전압이라 하자. 둘 다 $a$에서 $1$, $b$에서 $0$이므로 $V_i$에서 $u_i$와 같은 $u : V \to \mathbb{R}$가 정해진다. $a$, $b$가 아닌 점은 $V_1$, $V_2$ 가운데 하나에만 들므로 붙임 식에 의해 $u$는 거기서 조화이다. 곧 $u = u_{a,b}$이고, 붙임 식에 의해 $\mathrm{L}_c u(a) = \mathrm{L}_{c_1} u_1(a) + \mathrm{L}_{c_2} u_2(a)$이다. 뒤의 말은 $\gamma > 0$일 때 $V_2 = \{a, b\}$, $c_2(a, b) = c_2(b, a) = \gamma$, 나머지 $0$인 회로망을 붙인 것이고, 이때 $\operatorname{Ceff}_2(a, b) = \gamma(1 - 0) = \gamma$이다. $\gamma = 0$이면 바뀌는 것이 없다.

**(2)의 증명.** $R_1 = \operatorname{Reff}_1(a, m)$, $R_2 = \operatorname{Reff}_2(m, b)$로 쓰고, $u_1$을 $(V_1, c_1)$에서 $a$와 $m$ 사이의 전압, $u_2$를 $(V_2, c_2)$에서 $m$과 $b$ 사이의 전압이라 하자. $V_1$에서 $R_2 + R_1 u_1$, $V_2$에서 $R_2 u_2$인 함수 $v$는 $m$에서 두 값이 $R_2$로 같으므로 정해진다. $a$, $b$, $m$이 아닌 점에서는 붙임 식에 의해 조화이다. $m$에서는 유효 전도도와 유효저항의 (3), (4)에 의해
$$
\begin{aligned}
\mathrm{L}_c v(m) &= R_1\, \mathrm{L}_{c_1} u_1(m) \\
&\quad + R_2\, \mathrm{L}_{c_2} u_2(m) \\
&= -\frac{R_1}{R_1} + \frac{R_2}{R_2} = 0
\end{aligned}
$$
이다. $v(a) = R_1 + R_2$, $v(b) = 0$이고 $\mathrm{L}_c v(a) = R_1\, \mathrm{L}_{c_1} u_1(a) = 1$이므로 유효 전도도와 유효저항의 (4)에 의해 $1 = (R_1 + R_2) \operatorname{Ceff}(a, b)$이고 $v = (R_1 + R_2) u_{a,b}$이다. $m$에서의 값이 마지막 식이다.

**(3)의 증명.** $u_1$을 $(V_1, c_1)$에서 $a$와 $b$ 사이의 전압이라 하고, $V_1$에서 $u_1$, $V_2$에서 상수 $u_1(m)$인 함수를 $u$라 하자. $V_2$에서 상수이므로 $V_2$에서 $\mathrm{L}_{c_2}$의 값은 $0$이고, 붙임 식에 의해 $x \in V_1$에서 $\mathrm{L}_c u(x) = \mathrm{L}_{c_1} u_1(x)$, $x \in V_2 - \{m\}$에서 $\mathrm{L}_c u(x) = 0$이다. 따라서 $u = u_{a,b}$이고 $\operatorname{Ceff}(a, b) = \mathrm{L}_{c_1} u_1(a) = \operatorname{Ceff}_1(a, b)$이다.

**(4)의 증명.** $(V', c')$을 $z$를 지운 회로망이라 하자. $\kappa = c(z, x) + c(z, y)$이고, $s, t \in V'$이 서로 다르면 $c(s, z)\, c(z, t) \ne 0$인 것은 $\{s, t\} = \{x, y\}$일 때뿐이다. 이때
$$
\begin{aligned}
c'(x, y) - c(x, y) &= \frac{c(x, z)\, c(z, y)}{c(x, z) + c(z, y)} \\
&= \frac{1}{\frac{1}{c(x, z)} + \frac{1}{c(z, y)}}
\end{aligned}
$$
이다. 따라서 서로 다른 두 점에서 $c'' = c'$이고 고리의 전도도만 다르다. $x \ne y$이므로 $V'$은 두 점 이상이고, [[eliminating-a-vertex-of-a-network|꼭짓점 하나 지우기]]의 (1), (3)에 의해 $(V', c')$은 연결 회로망이고 유효 전도도가 같다. 유효 전도도와 유효저항의 (5)의 (i)을 $(V', c')$에 쓰면 $(V', c'')$은 연결 회로망이고($\{x\}$와 $V' - \{x\}$가 $(V', c')$에서 (F)를 만족한다), $A$와 $B$ 사이의 유효 전도도도 같다.
:::

## 예시와 반례

:::example[네 점 회로망에서 1 과 3 사이를 붙여 셈하기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망은 $\{1, 2, 3\}$과 $\{1, 4, 3\}$ 위의 두 줄을 $1$과 $3$에서 붙인 것입니다. 앞줄의 저항은 $\frac{1}{2} + 1 = \frac{3}{2}$, 뒷줄의 저항은 $1 + \frac{1}{3} = \frac{4}{3}$입니다. 두 전도도를 더하면 $\frac{2}{3} + \frac{3}{4} = \frac{17}{12}$이고 유효저항은 $\frac{12}{17}$입니다. $3$의 고리는 어느 줄에 두어도 됩니다.
:::

:::example[꼬리가 달린 삼각형]
전도도가 모두 $1$인 삼각형 $\{1, 2, 3\}$의 점 $3$에 점 $4$를 전도도 $5$로 잇습니다. $\operatorname{Reff}(1, 2)$는 (3)에 의해 삼각형에서의 값과 같고, 병렬로 셈하면 $\frac{1}{1 + \frac{1}{2}} = \frac{2}{3}$입니다. $\operatorname{Reff}(1, 4)$는 (2)에 의해 $\frac{2}{3} + \frac{1}{5} = \frac{13}{15}$입니다.
:::

:::counterexample[이웃이 셋인 점에 직렬의 식을 쓰려 할 때]
중심 $z$에 점 $1$, $2$, $3$이 전도도 $1$로 붙은 회로망에서 $z$를 지우며 $1$과 $2$ 사이에만 $\frac{1}{1 + 1} = \frac{1}{2}$을 놓으면 $3$이 떨어져 나갑니다. $1$과 $3$ 사이의 유효저항 $2$를 말할 수 없게 됩니다. (4)는 $z$가 아닌 이웃이 정확히 둘일 때의 말입니다.
:::

## 확인 질문

:::check[이웃한 두 점 $a$, $b$ 사이의 전도도 $\gamma$ 를 $0$ 으로 바꾸어도 연결 회로망이면, 새 유효저항은 얼마인가?]
바꾼 회로망의 유효저항을 $R'$, 원래 것을 $R$이라 하면 (1)에 의해 $\frac{1}{R} = \frac{1}{R'} + \gamma$입니다. 따라서 $R' = \frac{R}{1 - \gamma R}$입니다. $\frac{1}{R'} > 0$이므로 이때 $\gamma R < 1$입니다.
:::

:::check[(2)에서 $m$ 의 전압이 $\frac{1}{2}$ 이 되는 것은 언제인가?]
$\operatorname{Reff}_1(a, m) = \operatorname{Reff}_2(m, b)$일 때입니다. $m$에서 출발한 걷기가 $b$보다 $a$에 먼저 닿을 확률이 $\frac{1}{2}$이라는 뜻이고, 두 쪽의 모양은 달라도 유효저항만 같으면 됩니다.
:::

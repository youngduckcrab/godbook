---
title: 유효저항의 계산 예
title_en: Examples of Effective Resistance
aliases: [유효저항의 예, 정육면체의 유효저항, 휘트스톤 다리, 사다리 회로망, examples of effective resistance, resistance of the cube, Wheatstone bridge, ladder network]
kind: proposition
field: probability
msc: ["31C20", "94C05", "05C12"]
level: undergrad
summary: 한 줄로 이어진 회로망, 원처럼 둘러선 회로망, 모든 점이 서로 이웃인 회로망, 정육면체, 다리가 걸친 네 점 회로망, 사다리에서 두 점 사이의 유효저항을 구한다. 전압을 짐작해 조화함수인지 확인하는 방법과 직렬·병렬로 줄이는 방법, 두 가지를 쓴다.
requires: [weighted-network, examples-of-networks, harmonic-function-on-a-network, hitting-probability-in-a-network, effective-conductance, escape-probability-and-effective-conductance, series-and-parallel-laws, function, set-operations, cartesian-product, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, square-root-exists, geometric-sequence-limit, limit-of-sum-and-product, squeeze-lemma]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability (p.42–46), Exercise 1.3.7, Exercise 1.3.9 (p.46), Figure 27 (p.47); 1.4.1, Exercise 1.4.3 (p.54); 1.4.2, Exercise 1.4.6 (p.60)"
    checked: original
    note: "p.44–46 은 정육면체의 이웃한 두 점 사이의 유효저항 7/12 를, 대칭으로 전압이 같은 점을 한 점으로 모은 뒤 직렬과 병렬로 줄여 얻는다. (4)는 전압의 값을 모두 적어 조화함수인지 확인하는 방법으로 같은 값을 얻고 나머지 두 경우를 더한다. Exercise 1.3.7(p.46)은 정육면체의 한 면에서 마주 보는 두 점 사이의 벗어날 확률을 묻는데 첫째 예시의 둘째 값이 그 답이다. Exercise 1.3.9(p.46)의 사다리는 Figure 27(p.47)에서 보듯 한쪽 레일에만 저항이 있고 칸마다 저항이 절반으로 줄며, R_1 = 2, R_{n+1} = (2 + 2R_n)/(2 + R_n) 에서 극한 √2 를 얻는다. (6)은 저항이 모두 1 인 다른 사다리이지만 점화식을 세워 극한을 구하는 길이 같다. Exercise 1.4.3(p.54)은 네 점으로 줄인 회로망을 휘트스톤 다리라 부르고, Exercise 1.4.6(p.60)은 전압이 같은 두 점 사이의 전도도를 바꾸어도 벗어날 확률이 그대로라는 것을 묻는데 (5)의 (i)이 그 예이다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric, Corollary 2 와 그 증명 (p.6), Theorem 4 뒤의 예 (p.7)"
    checked: original
    note: "Corollary 2 의 증명은 모든 점이 서로 이웃인 그래프 K_n 에서 이웃한 두 점 사이의 유효저항이 2/n 이라는 것을 쓴다. (3)이 이것이다. 같은 증명은 점이 n 개인 순환 그래프에서 이웃한 두 점 사이의 유효저항이 (n − 1)/n 이라고도 적으며, (2)에서 m = 1 인 경우이다. p.7 은 정칙이고 변이 대칭으로 옮겨지는 그래프에서 이웃한 두 점의 유효저항이 (|V| − 1)/|E| 라고 하는데, 정육면체에 쓰면 (4)의 첫 값 7/12 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망과 연결 회로망은 [[weighted-network|회로망과 전도도]], 줄 회로망은 [[examples-of-networks|회로망의 예]]의 (2)의 것이고, 전압 $u_{a,b}$, $\operatorname{Ceff}$, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. 전도도를 적을 때 $c(x, y)$를 정하면 $c(y, x)$도 같은 값으로 정한 것이고, 말하지 않은 쌍의 전도도는 $0$이다. 아래의 회로망은 모두 유한한 연결 회로망이다. 유한 합은 [[finite-sum-of-reals]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

1. (한 줄) $M$이 자연수이고 $(\{0, \dots, M\}, c)$가 전도도 $\gamma_0, \dots, \gamma_{M-1}$의 구간 회로망이며 $0 \le j < k \le M$이면
   $$
   \operatorname{Reff}(j, k) = \sum_{i=j+1}^{k} \frac{1}{\gamma_{i-1}}
   $$
   이다. 특히 전도도가 모두 $1$이면 $\operatorname{Reff}(j, k) = k - j$이다.
2. (둘러선 점들) $n \ge 3$이고 $V = \{0, \dots, n - 1\}$이며, $0 \le i \le n - 2$에서 $c(i, i + 1) = 1$이고 $c(n - 1, 0) = 1$이라 하자. $0 \le j < k \le n - 1$이고 $m = k - j$이면
   $$
   \operatorname{Reff}(j, k) = \frac{m(n - m)}{n}
   $$
   이다.
3. (모두가 이웃) $n \ge 2$이고 $V$의 원소가 $n$개이며 서로 다른 모든 $x, y \in V$에서 $c(x, y) = 1$이면, 서로 다른 모든 $a, b \in V$에서 $\operatorname{Reff}(a, b) = \dfrac{2}{n}$이다.
4. (정육면체) $V$가 $\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 전체의 집합이고, 값이 다른 자리가 정확히 하나인 $x$, $y$에서 $c(x, y) = 1$이라 하자. $a$, $b$의 값이 다른 자리가 $1$개, $2$개, $3$개이면 $\operatorname{Reff}(a, b)$는 차례로 $\dfrac{7}{12}$, $\dfrac{3}{4}$, $\dfrac{5}{6}$이다.
5. (다리) $V = \{a, x, y, b\}$는 네 점이고 $\alpha, \beta, \gamma, \delta$는 양의 실수, $\varepsilon \ge 0$이며
   $$
   \begin{gathered}
   c(a, x) = \alpha, \quad c(a, y) = \beta, \\
   c(x, b) = \gamma, \quad c(y, b) = \delta, \\
   c(x, y) = \varepsilon
   \end{gathered}
   $$
   이라 하자.
   - (i) (균형) $u_{a,b}(x) = u_{a,b}(y)$이면 $\alpha\delta = \beta\gamma$이다. 거꾸로 $\alpha\delta = \beta\gamma$이면 $u_{a,b}(x) = u_{a,b}(y) = \dfrac{\alpha}{\alpha + \gamma}$이고
     $$
     \operatorname{Ceff}(a, b) = \frac{\alpha\gamma}{\alpha + \gamma} + \frac{\beta\delta}{\beta + \delta}
     $$
     이다. 이 값들은 $\varepsilon$과 무관하다.
   - (ii) $\alpha = \delta = \varepsilon = 1$, $\beta = \gamma = 2$이면 $u_{a,b}(x) = \frac{2}{5}$, $u_{a,b}(y) = \frac{3}{5}$이고 $\operatorname{Reff}(a, b) = \dfrac{5}{7}$이다.
6. (사다리) $0$ 이상인 정수 $n$에 대하여 $V_n = \{0, \dots, n\} \times \{0, 1\}$이고, $0 \le i \le n$에서 $c((i, 0), (i, 1)) = 1$, $0 \le i < n$이고 $s \in \{0, 1\}$일 때 $c((i, s), (i + 1, s)) = 1$이라 하자. 이 회로망에서 $r_n = \operatorname{Reff}((0, 0), (0, 1))$로 두면 $r_0 = 1$이고
   $$
   r_{n+1} = \frac{2 + r_n}{3 + r_n}
   $$
   이다. 또 $0 < r_n - (\sqrt{3} - 1) \le \dfrac{1}{9^n}$이다. 따라서 $r_n$은 $\sqrt{3} - 1$로 수렴한다. 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]에서 정한 $0$부터 번호가 붙은 실수열의 극한이다.
:::

:::english
Networks and connected networks are as in the entry on networks and conductances, line networks are as in (2) of the entry on examples of networks, and the voltage $u_{a,b}$, $\operatorname{Ceff}$ and $\operatorname{Reff}$ are as in the entry on effective conductance and effective resistance. When $c(x, y)$ is specified, $c(y, x)$ is given the same value, and pairs not mentioned have conductance $0$. All the networks below are finite connected networks. Finite sums and square roots are as in the entries on them.

1. (A line) If $M$ is a natural number, $(\{0, \dots, M\}, c)$ is the interval network with conductances $\gamma_0, \dots, \gamma_{M-1}$, and $0 \le j < k \le M$, then
   $$
   \operatorname{Reff}(j, k) = \sum_{i=j+1}^{k} \frac{1}{\gamma_{i-1}}.
   $$
   In particular, if all the conductances are $1$, then $\operatorname{Reff}(j, k) = k - j$.
2. (Points in a ring) Let $n \ge 3$ and $V = \{0, \dots, n - 1\}$, with $c(i, i + 1) = 1$ for $0 \le i \le n - 2$ and $c(n - 1, 0) = 1$. If $0 \le j < k \le n - 1$ and $m = k - j$, then
   $$
   \operatorname{Reff}(j, k) = \frac{m(n - m)}{n}.
   $$
3. (All points neighbours) If $n \ge 2$, $V$ has $n$ elements and $c(x, y) = 1$ for all distinct $x, y \in V$, then $\operatorname{Reff}(a, b) = \dfrac{2}{n}$ for all distinct $a, b \in V$.
4. (The cube) Let $V$ be the set of all functions from $\{1, 2, 3\}$ to $\{0, 1\}$, and let $c(x, y) = 1$ when $x$ and $y$ differ in exactly one place. If $a$ and $b$ differ in $1$, $2$ or $3$ places, then $\operatorname{Reff}(a, b)$ is $\dfrac{7}{12}$, $\dfrac{3}{4}$ or $\dfrac{5}{6}$, respectively.
5. (A bridge) Let $V = \{a, x, y, b\}$ consist of four points, let $\alpha, \beta, \gamma, \delta$ be positive real numbers and $\varepsilon \ge 0$, and let
   $$
   \begin{gathered}
   c(a, x) = \alpha, \quad c(a, y) = \beta, \\
   c(x, b) = \gamma, \quad c(y, b) = \delta, \\
   c(x, y) = \varepsilon.
   \end{gathered}
   $$
   - (i) (Balance) If $u_{a,b}(x) = u_{a,b}(y)$, then $\alpha\delta = \beta\gamma$. Conversely, if $\alpha\delta = \beta\gamma$, then $u_{a,b}(x) = u_{a,b}(y) = \dfrac{\alpha}{\alpha + \gamma}$ and
     $$
     \operatorname{Ceff}(a, b) = \frac{\alpha\gamma}{\alpha + \gamma} + \frac{\beta\delta}{\beta + \delta}.
     $$
     These values do not depend on $\varepsilon$.
   - (ii) If $\alpha = \delta = \varepsilon = 1$ and $\beta = \gamma = 2$, then $u_{a,b}(x) = \frac{2}{5}$, $u_{a,b}(y) = \frac{3}{5}$ and $\operatorname{Reff}(a, b) = \dfrac{5}{7}$.
6. (Ladders) For a nonnegative integer $n$ let $V_n = \{0, \dots, n\} \times \{0, 1\}$, with $c((i, 0), (i, 1)) = 1$ for $0 \le i \le n$ and $c((i, s), (i + 1, s)) = 1$ for $0 \le i < n$ and $s \in \{0, 1\}$. If $r_n = \operatorname{Reff}((0, 0), (0, 1))$ in this network, then $r_0 = 1$ and
   $$
   r_{n+1} = \frac{2 + r_n}{3 + r_n}.
   $$
   Moreover $0 < r_n - (\sqrt{3} - 1) \le \dfrac{1}{9^n}$. Hence $r_n$ converges to $\sqrt{3} - 1$. The limit is that of a real sequence indexed from $0$, as defined in the entry on exit probabilities and the Dirichlet problem on a network.
:::

## 직관

유효저항을 구하는 길은 크게 둘입니다. 하나는 전압을 짐작해 적고, 양 끝이 아닌 점마다 이웃의 가중평균과 같은지 확인하는 것입니다. 전압은 하나뿐이므로 확인만 되면 그것이 답입니다. 모든 점이 서로 이웃인 회로망에서는 양 끝을 뺀 점이 모두 똑같은 처지라 전압이 $\frac{1}{2}$일 수밖에 없고, 정육면체에서도 대칭이 미지수의 개수를 줄여 줍니다.

다른 하나는 직렬과 병렬로 줄이는 것입니다. 둘러선 점들에서는 두 갈래 길이 나란하고, 사다리에서는 첫 칸을 떼어 내면 한 칸 짧은 사다리가 남습니다.

사다리를 길게 이어도 저항은 $0$으로 가지 않습니다. 멀리 있는 칸은 두 레일의 저항을 거쳐야 닿으므로 거의 도움이 되지 않습니다. 네모 칸을 셋만 이어도 값이 $\sqrt{3} - 1 = 0.7320\cdots$에 아주 가깝습니다.

다리는 직렬과 병렬만으로 줄일 수 없는 회로망입니다. 다만 두 가운데 점의 전압이 같으면 다리에는 전류가 흐르지 않고, 다리를 떼어 내도 됩니다.

## 증명

:::idea
(3), (4), (5)는 전압을 적고 확인한다. (1), (2), (6)은 직렬과 병렬, 또는 한 줄에서의 직접 계산이다.
:::

:::hint
(6)에서는 $0$번 칸의 가로대를 뺀 회로망을 변 하나, 짧은 사다리, 변 하나를 차례로 직렬로 붙인 것으로 봅니다.
:::

:::proof
전압은 양 끝의 값과, 나머지 점에서 조화라는 것으로 하나로 정해진다. $V$에 양 끝만 남으면 조화 조건은 없다.

**(1)의 증명.** $R = \sum_{i=j+1}^{k} \frac{1}{\gamma_{i-1}}$이라 하자. $l \le j$이면 $v(l) = 1$, $l \ge k$이면 $v(l) = 0$, $j \le l \le k$이면
$$
v(l) = 1 - \frac{1}{R} \sum_{i=j+1}^{l} \frac{1}{\gamma_{i-1}}
$$
로 둔다. $l = j$에서 빈 합은 $0$이고 $l = k$에서 합은 $R$이므로 겹치는 곳에서 값이 맞는다. $j \le l < k$이면 $\gamma_l\,(v(l) - v(l + 1)) = \frac{1}{R}$이고, 그 밖의 이웃한 두 점에서는 $v$의 값이 같다. $j < l < k$이면 $\mathrm{L}_c v(l) = \frac{1}{R} - \frac{1}{R} = 0$이고, $l < j$이거나 $l > k$이면 $\mathrm{L}_c v(l) = 0$이다. 따라서 $v = u_{j,k}$이고 $\operatorname{Ceff}(j, k) = \mathrm{L}_c v(j) = \frac{1}{R}$이다.

**(2)의 증명.** $V_1 = \{i : j \le i \le k\}$, $V_2 = \{i \in V : i \le j \text{이거나 } i \ge k\}$라 하자. $V_1$에는 $i$와 $i + 1$($j \le i < k$) 사이의 전도도 $m$개를, $V_2$에는 나머지 $n - m$개를 준다. 둘은 점의 이름을 바꾸면 전도도가 모두 $1$인 구간 $\{0, \dots, m\}$과 $\{0, \dots, n - m\}$의 회로망이고, $j$와 $k$는 양 끝에 놓인다. $V_2$에서는 $k, k + 1, \dots, n - 1, 0, 1, \dots, j$의 차례로 이름을 붙인다. $V_1 \cap V_2 = \{j, k\}$이고 붙인 회로망이 주어진 것이다. (1)과 [[series-and-parallel-laws|직렬과 병렬]]의 (1)에 의해 $\operatorname{Ceff}(j, k) = \frac{1}{m} + \frac{1}{n - m} = \frac{n}{m(n - m)}$이다. 이름을 바꾸어도 유효 전도도가 같다는 것은 유효 전도도와 유효저항의 (7)이다.

**(3)의 증명.** $v(a) = 1$, $v(b) = 0$, 나머지에서 $v = \frac{1}{2}$로 둔다. $x \ne a, b$이면 $\mathrm{L}_c v(x) = \left(\frac{1}{2} - 1\right) + \left(\frac{1}{2} - 0\right) = 0$이므로 $v = u_{a,b}$이다. $\operatorname{Ceff}(a, b) = \mathrm{L}_c v(a) = 1 + (n - 2) \cdot \frac{1}{2} = \frac{n}{2}$이다.

**(4)의 증명.** $x \in V$를 세 값을 차례로 적어 $000$, $100$처럼 쓴다. 연결인 것은 값이 다른 자리를 하나씩 바꾸면 되기 때문이다. 한 자리의 값을 $0$과 $1$ 사이에서 맞바꾸는 것과 세 자리의 순서를 바꾸는 것은 전도도를 바꾸지 않는 전단사이다. 이것들을 이어 $a$를 $000$으로, $b$를 $100$, $110$, $111$ 가운데 하나로 옮길 수 있으므로, 유효 전도도와 유효저항의 (7)에 의해 $a = 000$이고 $b$가 이 셋 가운데 하나인 경우만 보면 된다. 전압의 값은 다음과 같다.

- $b = 100$: $010$과 $001$에서 $\frac{9}{14}$, $011$에서 $\frac{4}{7}$, $110$과 $101$에서 $\frac{5}{14}$, $111$에서 $\frac{3}{7}$.
- $b = 110$: $001$에서 $\frac{2}{3}$, $100$, $010$, $101$, $011$에서 $\frac{1}{2}$, $111$에서 $\frac{1}{3}$.
- $b = 111$: $100$, $010$, $001$에서 $\frac{3}{5}$, $110$, $101$, $011$에서 $\frac{2}{5}$.

점마다 이웃이 셋이고 전도도가 $1$이므로, 조화라는 것은 값의 세 배가 이웃의 값의 합이라는 것이다. $b = 100$이면
$$
\begin{aligned}
010,\ 001 &: \tfrac{27}{14} = 1 + \tfrac{4}{7} + \tfrac{5}{14}, \\
011 &: \tfrac{12}{7} = \tfrac{9}{14} + \tfrac{9}{14} + \tfrac{3}{7}, \\
110,\ 101 &: \tfrac{15}{14} = 0 + \tfrac{9}{14} + \tfrac{3}{7}, \\
111 &: \tfrac{9}{7} = \tfrac{4}{7} + \tfrac{5}{14} + \tfrac{5}{14}
\end{aligned}
$$
이고, $b = 110$이면
$$
\begin{aligned}
001 &: 2 = 1 + \tfrac{1}{2} + \tfrac{1}{2}, \\
100,\ 010 &: \tfrac{3}{2} = 1 + 0 + \tfrac{1}{2}, \\
101,\ 011 &: \tfrac{3}{2} = \tfrac{2}{3} + \tfrac{1}{2} + \tfrac{1}{3}, \\
111 &: 1 = 0 + \tfrac{1}{2} + \tfrac{1}{2}
\end{aligned}
$$
이며, $b = 111$이면 $\frac{9}{5} = 1 + \frac{2}{5} + \frac{2}{5}$와 $\frac{6}{5} = 0 + \frac{3}{5} + \frac{3}{5}$이다. 유효 전도도는 $3$에서 $000$의 이웃의 값의 합을 뺀 것이므로 차례로
$$
\begin{aligned}
3 - \left(0 + \tfrac{9}{14} + \tfrac{9}{14}\right) &= \tfrac{12}{7}, \\
3 - \left(\tfrac{1}{2} + \tfrac{1}{2} + \tfrac{2}{3}\right) &= \tfrac{4}{3}, \\
3 - 3 \cdot \tfrac{3}{5} &= \tfrac{6}{5}
\end{aligned}
$$
이다.

**(5)의 증명.** $u = u_{a,b}$로 쓴다. $x$와 $y$에서 조화라는 것은
$$
\begin{aligned}
&\alpha(u(x) - 1) + \gamma u(x) \\
&\qquad + \varepsilon(u(x) - u(y)) = 0, \\
&\beta(u(y) - 1) + \delta u(y) \\
&\qquad + \varepsilon(u(y) - u(x)) = 0
\end{aligned}
$$
이다. (i) $u(x) = u(y) = s$이면 $s = \frac{\alpha}{\alpha + \gamma} = \frac{\beta}{\beta + \delta}$이고, 양변에 두 분모를 곱하면 $\alpha\delta = \beta\gamma$이다. 거꾸로 $\alpha\delta = \beta\gamma$이면 $\frac{\alpha}{\alpha + \gamma} = \frac{\beta}{\beta + \delta}$이고, 두 점의 값을 이 수로 두면 두 식이 성립하므로 이것이 전압이다. $\operatorname{Ceff}(a, b) = \alpha(1 - u(x)) + \beta(1 - u(y))$이고 $1 - u(x) = \frac{\gamma}{\alpha + \gamma}$, $1 - u(y) = \frac{\delta}{\beta + \delta}$이다. (ii) $u(x) = \frac{2}{5}$, $u(y) = \frac{3}{5}$이면 첫 식은 $-\frac{3}{5} + \frac{4}{5} - \frac{1}{5} = 0$, 둘째 식은 $-\frac{4}{5} + \frac{3}{5} + \frac{1}{5} = 0$이다. $\operatorname{Ceff}(a, b) = \frac{3}{5} + 2 \cdot \frac{2}{5} = \frac{7}{5}$이다.

**(6)의 증명.** $n = 0$이면 점이 둘이고 전도도가 $1$이므로 $r_0 = 1$이다. $V_{n+1}$에서 첫째 성분이 $1$ 이상인 점들과 그 사이의 전도도는, 첫째 성분에 $1$을 더하는 이름 바꾸기에 의해 $V_n$의 회로망이다. 여기에 두 점 $(0, 0)$, $(1, 0)$과 전도도 $1$로 된 회로망을 $(1, 0)$에서 붙이면, 직렬과 병렬의 (2)에 의해 $(0, 0)$과 $(1, 1)$ 사이의 유효저항은 $1 + r_n$이다. 다시 두 점 $(1, 1)$, $(0, 1)$과 전도도 $1$로 된 회로망을 $(1, 1)$에서 붙이면 $(0, 0)$과 $(0, 1)$ 사이의 유효저항은 $2 + r_n$이다. 마지막으로 $c((0, 0), (0, 1))$을 $0$에서 $1$로 늘리면 $V_{n+1}$의 회로망이고, 직렬과 병렬의 (1)에 의해
$$
\frac{1}{r_{n+1}} = \frac{1}{2 + r_n} + 1 = \frac{3 + r_n}{2 + r_n}
$$
이다.

$\rho = \sqrt{3} - 1$이라 하자. $\rho^2 + 2\rho = (\rho + 1)^2 - 1 = 2$이므로 $\rho(3 + \rho) = 2 + \rho$이고 $\rho > 0$이다. $\frac{2 + r}{3 + r} = 1 - \frac{1}{3 + r}$이므로
$$
\begin{aligned}
r_{n+1} - \rho &= \frac{1}{3 + \rho} - \frac{1}{3 + r_n} \\
&= \frac{r_n - \rho}{(3 + \rho)(3 + r_n)}
\end{aligned}
$$
이다. $r_0 - \rho = 2 - \sqrt{3}$이고 $1 < \sqrt{3} < 2$이므로 $0 < r_0 - \rho \le 1$이다. $0 < r_n - \rho \le \frac{1}{9^n}$이면 분모가 $9$보다 크므로 $0 < r_{n+1} - \rho \le \frac{1}{9^{n+1}}$이다. 귀납법으로 모든 $n$에서 성립한다. $\frac{1}{9^{n-1}} = 9 \cdot \left(\frac{1}{9}\right)^n$은 [[geometric-sequence-limit]]의 (1)과 [[limit-of-sum-and-product]]의 (5)에 의해 $0$으로 수렴하므로, [[squeeze-lemma]]의 (1)에 의해 $r_n$은 $\rho$로 수렴한다.
:::

## 예시와 반례

:::example[정육면체에서 돌아오기 전에 닿을 확률]
정육면체에서는 모든 점의 전도도의 합이 $3$입니다. [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)에 의해, $a$에서 출발해 $a$로 돌아오기 전에 $b$에 닿을 확률은 유효 전도도를 $3$으로 나눈 것입니다. $b$가 이웃이면 $\frac{4}{7}$, 한 면에서 마주 보는 점이면 $\frac{4}{9}$, 정육면체에서 마주 보는 점이면 $\frac{2}{5}$입니다.
:::

:::example[사다리의 처음 몇 값]
$r_0 = 1$, $r_1 = \frac{3}{4}$, $r_2 = \frac{11}{15}$, $r_3 = \frac{41}{56}$, $r_4 = \frac{153}{209}$입니다. $r_1$은 네 점이 둘러선 회로망에서 이웃한 두 점 사이의 저항이므로 (2)의 $\frac{1 \cdot 3}{4}$과 같습니다. $r_3 = 0.73214\cdots$는 $\sqrt{3} - 1 = 0.73205\cdots$와 $0.0001$도 차이 나지 않습니다.
:::

:::counterexample[유효저항이 걸음 수에 비례하지 않는 경우]
전도도가 모두 $1$인 한 줄에서는 유효저항이 걸음 수 $k - j$와 같습니다. 정육면체에서는 걸음 수가 $1$, $2$, $3$으로 늘 때 유효저항이 $\frac{7}{12}$, $\frac{9}{12}$, $\frac{10}{12}$로 조금씩만 늡니다. 멀리 갈수록 나란한 길이 많아지기 때문입니다.
:::

:::counterexample[균형이 아닌 다리에서 다리를 떼어 낼 때]
(5)의 (ii)에서 다리를 떼어 $\varepsilon = 0$으로 두면 두 줄이 나란하고, 줄마다 저항이 $1 + \frac{1}{2} = \frac{3}{2}$이므로 유효저항은 $\frac{3}{4}$입니다. 다리가 있을 때의 $\frac{5}{7}$보다 큽니다. 가운데 두 점의 전압이 $\frac{2}{5}$와 $\frac{3}{5}$으로 달라 다리에 전류가 흐르고 있었습니다.
:::

## 확인 질문

:::check[둘러선 $n$ 개의 점에서 유효저항이 가장 큰 두 점은 어디인가?]
$m(n - m)$이 가장 클 때이므로 $m$이 $\frac{n}{2}$에 가장 가까울 때, 곧 서로 가장 멀리 있을 때입니다. $n$이 짝수이면 최댓값은 $\frac{n}{4}$입니다. $n = 4$이면 이웃 사이는 $\frac{3}{4}$, 마주 보는 점 사이는 $1$입니다.
:::

:::check[(3)에서 $n = 2$ 와 $n = 3$ 은 앞의 어느 경우와 맞는가?]
$n = 2$이면 점 둘을 전도도 $1$로 이은 것이라 (1)의 $M = 1$과 같고 유효저항은 $1$입니다. $n = 3$이면 (2)의 $n = 3$과 같은 회로망이고 두 식 모두 $\frac{2}{3}$입니다.
:::

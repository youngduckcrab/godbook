---
title: 유효 전도도와 유효저항
title_en: Effective Conductance and Effective Resistance
aliases: [유효 전도도, 유효저항, 유효 저항, 전압, 등가저항, effective conductance, effective resistance, voltage]
kind: definition
field: probability
msc: ["31C20", "60J45", "94C05"]
level: undergrad
summary: 연결 회로망의 유한집합 A 에서 1, 집합 B 에서 0 이고 그 사이에서 조화인 전압을 정하고, A 에서 나가는 전류의 합을 유효 전도도, 그 역수를 유효저항이라 정의한다. 유효 전도도가 전압차의 제곱의 합과 같아 양수라는 것, A 와 B 를 맞바꾸어도 같다는 것, 전압을 늘리면 전류가 비례한다는 것, 고리가 영향을 주지 않는다는 것을 증명한다.
requires: [weighted-network, harmonic-function-on-a-network, hitting-probability-in-a-network, greens-identity-on-a-network, function, set-operations, injective-surjective-bijective, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.2 (p.34–37); 1.3.4 Effective resistance and the escape probability (p.42–43); 1.3.5 (p.48–50); 1.4.3 (p.61–62)"
    checked: original
    note: "출처 1.3.2(p.34–37)는 연결 그래프의 두 점 a, b 에 v_a = 1, v_b = 0 을 정하고, 옴의 법칙과 키르히호프의 전류 법칙에서 나머지 점의 전압이 조화라는 것과 a 에 b 보다 먼저 닿을 확률과 같다는 것을 얻는다. 1.3.4(p.42)는 a 로 흘러드는 전류 i_a 에 대하여 R_eff = v_a / i_a, C_eff = 1/R_eff 로 정의하고, 전압을 상수배하면 전류도 같은 상수배가 되므로 비가 전압에 달려 있지 않다고 한다. (4)가 그것이다. 이 항목은 물리 법칙에서 출발하지 않고 조화인 함수로 전압을 정의하며, 두 점 대신 유한집합 A 와 나머지가 유한한 집합 B 로 적어 점이 무한히 많은 회로망도 담는다. (2)의 등식은 1.3.5(p.49)에서 에너지 보존으로 얻는 v_a i_a = ½Σ i²R 에 전압 1 을 넣은 것과 같은 말이다. 1.4.3(p.61)은 두 점 r, s 에 고리를 더해도 a 에서 b 로 벗어날 확률이 바뀌지 않는다고 말하는데, (5)의 (i)이 이것을 유효 전도도로 적은 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(x)$, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$와 "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $h^D_A$는 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]], $\mathbf{E}(K)$와 전류는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이다.

**가정 (F).** 이 강의에서 "$(V, c)$, $A$, $B$가 (F)를 만족한다"는 것은 $(V, c)$가 연결 회로망이고, $A$와 $B$가 $V$의 공집합이 아닌 서로소인 부분집합이며, $A$와 $V - (A \cup B)$가 유한집합이라는 것이다. $D = V - (A \cup B)$로 쓴다. $D = \emptyset$이어도 된다. $V$가 유한집합이면 유한하다는 조건은 저절로 성립하고, $V$가 무한집합이면 $B$는 무한집합이다.

**전압.** (F) 아래에서, $A$에서 값이 $1$이고 $B$에서 값이 $0$이며 $D$에서 조화인 함수 $V \to \mathbb{R}$가 처음 벗어나는 점의 확률의 (2)에 의해 꼭 하나 있고, 그것은 $h^D_A$이다. 이 함수를 $A$와 $B$ 사이의 **전압**(voltage)이라 하고 $u_{A,B}$로 쓴다.

**유효 전도도와 유효저항.** $A$의 점들에서 나가는 전류의 합
$$
\operatorname{Ceff}(A, B) = \sum_{x \in A} \mathrm{L}_c u_{A,B}(x)
$$
를 $A$와 $B$ 사이의 **유효 전도도**(effective conductance)라 한다. 아래 (2)에 의해 이 수는 양수이고, 그 역수
$$
\operatorname{Reff}(A, B) = \frac{1}{\operatorname{Ceff}(A, B)}
$$
을 $A$와 $B$ 사이의 **유효저항**(effective resistance)이라 한다. $a$와 $b$가 $V$의 서로 다른 점이고 $V$가 유한집합이면 $u_{\{a\},\{b\}}$, $\operatorname{Ceff}(\{a\}, \{b\})$, $\operatorname{Reff}(\{a\}, \{b\})$를 $u_{a,b}$, $\operatorname{Ceff}(a, b)$, $\operatorname{Reff}(a, b)$로 쓴다. 회로망을 밝혀야 할 때는 "$(V, c)$에서"라고 적는다.

다음이 성립한다. 아래에서 $(V, c)$, $A$, $B$는 (F)를 만족하고 $u = u_{A,B}$이다.

1. (전압의 값) 모든 $x \in V$에서 $0 \le u(x) \le 1$이다. 모든 $x \in A$에서 $\mathrm{L}_c u(x) \ge 0$이고, 모든 $x \in B$에서 $\mathrm{L}_c u(x) \le 0$이다.
2. (제곱의 합) $V - B$는 유한집합이고
   $$
   \begin{aligned}
   &\operatorname{Ceff}(A, B) \\
   &\ = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} c(x, y) \\
   &\qquad\qquad \cdot \bigl(u(x) - u(y)\bigr)^2
   \end{aligned}
   $$
   이며, 이 수는 양수이다.
3. (맞바꾸기) $V$가 유한집합이면 $(V, c)$, $B$, $A$도 (F)를 만족하고 $u_{B,A} = 1 - u_{A,B}$, $\operatorname{Ceff}(B, A) = \operatorname{Ceff}(A, B)$이며
   $$
   \sum_{x \in B} \mathrm{L}_c u(x) = -\operatorname{Ceff}(A, B)
   $$
   이다.
4. (전압과 전류의 비례) $\alpha$, $\beta$가 실수이면, $A$에서 값이 $\alpha$, $B$에서 값이 $\beta$이고 $D$에서 조화인 함수 $v : V \to \mathbb{R}$는 $v = \beta + (\alpha - \beta)u$ 하나뿐이고
   $$
   \sum_{x \in A} \mathrm{L}_c v(x) = (\alpha - \beta) \operatorname{Ceff}(A, B)
   $$
   이다.
5. (영향을 주지 않는 전도도)
   - (i) $c'(x, y) = c(x, y)$ ($x \ne y$)이고 $c'(x, x) \ge 0$인 함수 $c' : V \times V \to \mathbb{R}$에 대하여 $(V, c')$은 연결 회로망이고, $V$ 위의 모든 실숫값 함수 $v$에서 $\mathrm{L}_{c'} v = \mathrm{L}_c v$이다. 따라서 $(V, c')$에서도 $A$와 $B$ 사이의 전압은 $u$이고 유효 전도도는 같다.
   - (ii) $(V, c')$이 연결 회로망이고, $x \ne y$이며 $x$, $y$가 함께 $B$에 들지는 않는 모든 $x, y \in V$에서 $c'(x, y) = c(x, y)$이면, $(V, c')$에서도 $A$와 $B$ 사이의 전압은 $u$이고 유효 전도도는 같다.
6. (전도도의 상수배) $\kappa$가 양의 실수이면 $(V, \kappa c)$는 연결 회로망이고, 거기서 $A$와 $B$ 사이의 전압은 $u$, 유효 전도도는 $\kappa \operatorname{Ceff}(A, B)$이다.
7. (점의 이름 바꾸기) $\varphi : V \to V'$이 전단사이고 $(V', c')$이 회로망과 전도도의 (6)의 것, 곧 $c'(\varphi(x), \varphi(y)) = c(x, y)$인 회로망이면, $(V', c')$, $\varphi(A)$, $\varphi(B)$는 (F)를 만족하고 그 전압 $u'$은 모든 $x \in V$에서 $u'(\varphi(x)) = u(x)$이며 유효 전도도는 $\operatorname{Ceff}(A, B)$이다. 특히 $V' = V$, $c' = c$이고 $\varphi(A) = A$, $\varphi(B) = B$이면 모든 $x$에서 $u(\varphi(x)) = u(x)$이다.
:::

:::english
Networks, $\operatorname{nb}(x)$, loops and connected networks are as in the entry on networks and conductances, and $\mathrm{L}_c$ and "harmonic on $D$" are as in the entry on harmonic functions on a network. The function $h^D_A$ is as in the entry on exit probabilities and the Dirichlet problem on a network, and $\mathbf{E}(K)$ and currents are as in the entry on summation by parts on a network.

**Assumption (F).** In this course, "$(V, c)$, $A$, $B$ satisfy (F)" means that $(V, c)$ is a connected network, $A$ and $B$ are nonempty disjoint subsets of $V$, and $A$ and $V - (A \cup B)$ are finite. Write $D = V - (A \cup B)$. The case $D = \emptyset$ is allowed. If $V$ is finite, the finiteness conditions hold automatically, and if $V$ is infinite, then $B$ is infinite.

**Voltage.** Under (F), by (2) of the entry on exit probabilities there is exactly one function $V \to \mathbb{R}$ that has the value $1$ on $A$ and the value $0$ on $B$ and is harmonic on $D$, namely $h^D_A$. This function is called the **voltage** between $A$ and $B$ and is written $u_{A,B}$.

**Effective conductance and effective resistance.** The total current out of the points of $A$,
$$
\operatorname{Ceff}(A, B) = \sum_{x \in A} \mathrm{L}_c u_{A,B}(x),
$$
is called the **effective conductance** between $A$ and $B$. By (2) below this number is positive, and its reciprocal
$$
\operatorname{Reff}(A, B) = \frac{1}{\operatorname{Ceff}(A, B)}
$$
is called the **effective resistance** between $A$ and $B$. If $a$ and $b$ are distinct points of $V$ and $V$ is finite, we write $u_{a,b}$, $\operatorname{Ceff}(a, b)$, $\operatorname{Reff}(a, b)$ for $u_{\{a\},\{b\}}$, $\operatorname{Ceff}(\{a\}, \{b\})$, $\operatorname{Reff}(\{a\}, \{b\})$. When the network has to be specified, we say "in $(V, c)$".

The following hold. Below, $(V, c)$, $A$, $B$ satisfy (F) and $u = u_{A,B}$.

1. (Values of the voltage) $0 \le u(x) \le 1$ for every $x \in V$. Moreover $\mathrm{L}_c u(x) \ge 0$ for every $x \in A$, and $\mathrm{L}_c u(x) \le 0$ for every $x \in B$.
2. (Sum of squares) The set $V - B$ is finite,
   $$
   \begin{aligned}
   &\operatorname{Ceff}(A, B) \\
   &\ = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} c(x, y) \\
   &\qquad\qquad \cdot \bigl(u(x) - u(y)\bigr)^2,
   \end{aligned}
   $$
   and this number is positive.
3. (Interchange) If $V$ is finite, then $(V, c)$, $B$, $A$ also satisfy (F), $u_{B,A} = 1 - u_{A,B}$, $\operatorname{Ceff}(B, A) = \operatorname{Ceff}(A, B)$, and
   $$
   \sum_{x \in B} \mathrm{L}_c u(x) = -\operatorname{Ceff}(A, B).
   $$
4. (Current is proportional to voltage) Let $\alpha$, $\beta$ be real numbers. The only function $v : V \to \mathbb{R}$ that has the value $\alpha$ on $A$ and the value $\beta$ on $B$ and is harmonic on $D$ is $v = \beta + (\alpha - \beta)u$, and
   $$
   \sum_{x \in A} \mathrm{L}_c v(x) = (\alpha - \beta) \operatorname{Ceff}(A, B).
   $$
5. (Conductances without influence)
   - (i) Let $c' : V \times V \to \mathbb{R}$ be a function with $c'(x, y) = c(x, y)$ for $x \ne y$ and $c'(x, x) \ge 0$. Then $(V, c')$ is a connected network and $\mathrm{L}_{c'} v = \mathrm{L}_c v$ for every real-valued function $v$ on $V$. Hence in $(V, c')$ too the voltage between $A$ and $B$ is $u$, and the effective conductance is the same.
   - (ii) If $(V, c')$ is a connected network and $c'(x, y) = c(x, y)$ for all $x, y \in V$ with $x \ne y$ that are not both in $B$, then in $(V, c')$ too the voltage between $A$ and $B$ is $u$, and the effective conductance is the same.
6. (Multiples of the conductance) If $\kappa$ is a positive real number, then $(V, \kappa c)$ is a connected network in which the voltage between $A$ and $B$ is $u$ and the effective conductance is $\kappa \operatorname{Ceff}(A, B)$.
7. (Renaming the points) Let $\varphi : V \to V'$ be a bijection and let $(V', c')$ be the network of (6) of the entry on networks and conductances, that is, $c'(\varphi(x), \varphi(y)) = c(x, y)$. Then $(V', c')$, $\varphi(A)$, $\varphi(B)$ satisfy (F), their voltage $u'$ satisfies $u'(\varphi(x)) = u(x)$ for every $x \in V$, and their effective conductance is $\operatorname{Ceff}(A, B)$. In particular, if $V' = V$, $c' = c$, $\varphi(A) = A$ and $\varphi(B) = B$, then $u(\varphi(x)) = u(x)$ for every $x$.
:::

## 직관

회로망 전체를 상자에 넣고 $A$와 $B$로만 단자를 뽑았다고 합시다. $A$의 전위를 $1$, $B$의 전위를 $0$으로 붙들면 안쪽 점의 전위는 들어온 전류가 모두 나간다는 조건으로 정해집니다. 이때 $A$에서 흘러 나가는 전류가 $\operatorname{Ceff}(A, B)$입니다. 상자 밖에서 보면 상자는 전도도가 $\operatorname{Ceff}(A, B)$인 도선 하나와 구별되지 않습니다. (4)가 그 뜻입니다. 전위차를 $\alpha - \beta$로 바꾸면 전류도 그만큼 곱해집니다.

걷기로 읽으면 전압 $u(x)$는 $x$에서 출발해 $B$보다 $A$에 먼저 닿을 확률입니다. $A$와 $B$의 점에서는 시각 $0$에 이미 닿은 것으로 보므로 $1$과 $0$입니다.

고리는 유효 전도도에 영향을 주지 않습니다. 자기 자신으로 돌아오는 도선의 양 끝은 전위가 같아서 전류가 흐르지 않기 때문입니다. $B$ 안의 두 점을 잇는 도선도 마찬가지입니다.

$V$가 무한집합일 때 $A$와 $D$가 유한하다고 한 것은, 전압이 하나로 정해지고 전류의 합이 유한 합이 되게 하려는 것입니다. 큰 유한집합 밖을 모두 $B$로 삼는 경우가 여기에 듭니다. 이때는 $A$와 $B$를 맞바꿀 수 없습니다.

## 성질의 증명

:::hint
(2)에는 부분합 공식의 (2)를 $K = V - B$와 두 함수 모두 $u$인 경우로 씁니다. (3)–(7)은 전압이 하나뿐이라는 것을 되풀이해 씁니다. 조건을 만족하는 함수를 하나 찾으면 그것이 전압입니다.
:::

:::proof
$A \ne \emptyset$이므로 $D$는 $V$와 다른 유한집합이고, $A \subseteq V - D$이며 $V - (D \cup A) = B$이다. 따라서 처음 벗어나는 점의 확률의 (2)를 $E = A$로 쓸 수 있고, 전압의 정의는 옳다. $V$가 무한집합이면 유한집합 $A \cup D$는 $V$와 다르고, $B$가 유한집합이면 $V = (A \cup D) \cup B$가 유한집합이 되므로 $B$는 무한집합이다.

**(1)의 증명.** 첫 문장은 처음 벗어나는 점의 확률의 (1)의 (i), (iii)이다. $x \in A$이면 $u(x) = 1$이므로 $\mathrm{L}_c u(x) = \sum_{y \in \operatorname{nb}(x)} c(x, y)(1 - u(y))$의 항이 모두 $0$ 이상이다. $x \in B$이면 $u(x) = 0$이므로 항이 모두 $0$ 이하이다.

**(2)의 증명.** $K = V - B = A \cup D$는 유한집합이고 $u$는 $V - K = B$에서 $0$이다. 부분합 공식의 (2)를 두 함수가 모두 $u$인 경우로 쓰면, 제곱의 합의 절반은
$$
\begin{aligned}
&\sum_{x \in K} u(x)\, \mathrm{L}_c u(x) \\
&\ = \sum_{x \in A} \mathrm{L}_c u(x) + \sum_{x \in D} u(x) \cdot 0
\end{aligned}
$$
이고 이것은 $\operatorname{Ceff}(A, B)$이다. 항이 모두 $0$ 이상이므로 $0$ 이상이다. $0$이라 하면 모든 항이 $0$이므로, $(x, y) \in \mathbf{E}(K)$이면 $c(x, y) > 0$에서 $u(x) = u(y)$이다. $A' = \{x \in V : u(x) = 1\}$은 $A$를 포함하고 $B$와 서로소이므로 $\emptyset$도 $V$도 아니다. 회로망과 전도도의 (4)에 의해 $x \in A'$과 그 이웃 $y \notin A'$이 있다. $x \notin B$이므로 $(x, y) \in \mathbf{E}(K)$이고 $u(y) = u(x) = 1$이다. 이것은 $y \notin A'$에 어긋난다.

**(3)의 증명.** (F)의 조건은 $V$가 유한집합이면 $A$와 $B$에 대해 대칭이다. $1 - u$는 $B$에서 $1$, $A$에서 $0$이고 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (2)에 의해 $D$에서 조화이며 $\mathrm{L}_c(1 - u) = -\mathrm{L}_c u$이다. 따라서 $u_{B,A} = 1 - u$이고 $\operatorname{Ceff}(B, A) = -\sum_{x \in B} \mathrm{L}_c u(x)$이다. 부분합 공식의 (4)에 의해 $\mathrm{L}_c u$를 $V$ 전체에서 더하면 $0$이고 $D$에서는 $\mathrm{L}_c u = 0$이므로, $-\sum_{x \in B} \mathrm{L}_c u(x) = \sum_{x \in A} \mathrm{L}_c u(x)$이다.

**(4)의 증명.** $\beta + (\alpha - \beta)u$는 $A$에서 $\alpha$, $B$에서 $\beta$이고 회로망 위의 조화함수의 (2)에 의해 $D$에서 조화이며 $\mathrm{L}_c$의 값은 $(\alpha - \beta)\mathrm{L}_c u$이다. $V - D$에서의 값이 정해진 $D$에서 조화인 함수는 처음 벗어나는 점의 확률의 (4)에 의해 하나뿐이다.

**(5)의 증명.** (i) $A$와 $B$가 서로소이고 공집합이 아니므로 $V$는 두 점 이상이다. $c'$은 $0$ 이상이고 대칭이다. $x \in V$에 대하여 회로망과 전도도의 (4)에 의해 $x$가 아닌 이웃이 있으므로, $c'(x, y) > 0$인 $y$의 집합은 공집합이 아니고, $\operatorname{nb}(x) \cup \{x\}$의 부분집합이라 유한집합이다. 그래서 $(V, c')$은 회로망이다. $(V, c)$의 두 점 사이의 단순 경로는 이웃한 두 시각의 값이 서로 다르므로 $(V, c')$의 경로이기도 하고, 회로망과 전도도의 (2)의 (ii)에 의해 $(V, c')$은 연결 회로망이다. $\mathrm{L}_{c'} v(x)$와 $\mathrm{L}_c v(x)$에서 $y = x$인 항은 $0$이고 나머지 항은 같으므로 둘은 같다. 따라서 $u$는 $(V, c')$에서도 전압이고 유효 전도도의 정의의 합이 같다.

(ii) $x \in V - B$이면 $y \ne x$인 모든 $y$에서 $c'(x, y) = c(x, y)$이므로 (i)과 같이 $\mathrm{L}_{c'} u(x) = \mathrm{L}_c u(x)$이다. $A \cup D = V - B$이므로 $u$는 $(V, c')$에서 $D$에서 조화이고, $A$에서의 합도 같다.

**(6)의 증명.** $\kappa c$의 이웃과 경로는 $c$의 것과 같고 $\mathrm{L}_{\kappa c} v = \kappa\, \mathrm{L}_c v$이다. 따라서 $u$는 $(V, \kappa c)$에서도 전압이고 합은 $\kappa$배가 된다.

**(7)의 증명.** $(V', c')$은 회로망과 전도도의 (6)에 의해 연결 회로망이고, $\varphi$가 전단사이므로 나머지 조건도 옮겨진다. $u'(\varphi(x)) = u(x)$로 정한 $u' : V' \to \mathbb{R}$에 대하여 $\operatorname{nb}(\varphi(x)) = \varphi(\operatorname{nb}(x))$와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해 $\mathrm{L}_{c'} u'(\varphi(x)) = \mathrm{L}_c u(x)$이다. 따라서 $u'$은 $\varphi(A)$와 $\varphi(B)$ 사이의 전압이고, $\varphi(A)$에서의 합은 $\operatorname{Ceff}(A, B)$이다. $V' = V$, $c' = c$이고 $\varphi$가 $A$와 $B$를 각각 자기 자신으로 보내면 전압이 하나뿐이므로 $u' = u$이다.
:::

## 예시와 반례

:::example[점이 둘뿐인 회로망]
$V = \{1, 2\}$이고 $c(1, 2) = c(2, 1) = \gamma > 0$이면 $D = \emptyset$이고 전압은 $u_{1,2}(1) = 1$, $u_{1,2}(2) = 0$입니다. $\operatorname{Ceff}(1, 2) = \gamma(1 - 0) = \gamma$이고 $\operatorname{Reff}(1, 2) = \frac{1}{\gamma}$입니다. $c(1, 1)$이나 $c(2, 2)$가 양수이어도 값은 그대로입니다. 도선 하나의 유효저항은 그 저항입니다.
:::

:::example[네 점 회로망에서 1 과 3 사이]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $u = u_{1,3}$은 $u(2) = \frac{2}{3}$, $u(4) = \frac{1}{4}$입니다. $\operatorname{Ceff}(1, 3) = 2 \cdot \frac{1}{3} + 1 \cdot \frac{3}{4} = \frac{17}{12}$이고 $\operatorname{Reff}(1, 3) = \frac{12}{17}$입니다. (2)로 셈해도 $2 \cdot \frac{1}{9} + 1 \cdot \frac{4}{9} + 3 \cdot \frac{1}{16} + 1 \cdot \frac{9}{16} = \frac{17}{12}$입니다.
:::

:::example[$D$ 가 공집합일 때]
같은 회로망에서 $A = \{1, 2\}$, $B = \{3, 4\}$이면 $D = \emptyset$이고 전압은 $A$에서 $1$, $B$에서 $0$입니다. $\operatorname{Ceff}(A, B)$는 $A$와 $B$를 잇는 전도도의 합 $c(1, 4) + c(2, 3) = 2$입니다. $c(1, 2) = 2$와 $c(3, 4) = 3$은 나타나지 않습니다.
:::

:::counterexample[연결이 아닌 회로망의 떨어진 두 점]
$V = \{1, 2, 3, 4\}$에서 $c(1, 2) = c(3, 4) = 1$(대칭이고 나머지는 $0$)이고 $A = \{1\}$, $B = \{3\}$이라 합시다. $1$에서 $1$, $3$에서 $0$이고 $\{2, 4\}$에서 조화인 함수는 $u(2) = 1$, $u(4) = 0$인 것 하나입니다. 이때 $\mathrm{L}_c u(1) = 0$이라 (2)의 양수라는 결론이 깨지고 유효저항을 정할 수 없습니다. $A$에서 $B$로 전류가 갈 길이 없는 경우입니다.
:::

## 확인 질문

:::check[$V$ 가 무한집합이면 왜 $\operatorname{Ceff}(B, A)$ 를 말하지 않는가?]
(F)는 첫째 자리의 집합이 유한하다고 요구합니다. $V$가 무한집합이고 $A$와 $D$가 유한하면 $B$는 무한집합이므로 $B$, $A$는 (F)를 만족하지 않습니다. $\operatorname{Ceff}(A, B)$ 하나만 정해 두고 씁니다.
:::

:::check[$A$ 의 전위를 $5$, $B$ 의 전위를 $2$ 로 두면 $A$ 에서 나가는 전류의 합은 얼마인가?]
(4)에 의해 $(5 - 2)\operatorname{Ceff}(A, B) = 3 \operatorname{Ceff}(A, B)$입니다. 전위 자체가 아니라 전위차만 중요합니다. 두 전위가 같으면 전류의 합은 $0$이고, 함수 자체가 상수입니다.
:::

---
title: 함수의 에너지와 흐름의 에너지
title_en: Energy of Functions and Flows on a Network
aliases: [회로망의 에너지, 흐름의 세기, 단위 흐름, 단위 전류, energy on a network, flow on a network, unit flow, unit current flow, energy dissipation]
kind: definition
field: probability
msc: ["31C20", "05C21", "94C05"]
level: undergrad
summary: 회로망에서 한 집합 위에서 상수인 함수의 에너지와, 두 집합 사이를 지나는 흐름의 세기와 에너지를 정의한다. 에너지가 0 인 함수는 상수뿐이라는 것, 흐름을 전위차와 곱해 더하면 세기에 양 끝의 전위차를 곱한 것이 된다는 것, 전압의 에너지와 전류의 에너지가 모두 유효 전도도라는 것, 단순 경로를 따르는 단위 흐름의 에너지가 저항의 합이라는 것을 증명한다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, set-operations, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, well-ordering-principle, sum-over-a-finite-set]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.5 Currents minimize energy dissipation (p.48–49), Exercise 1.3.11 (p.50)"
    checked: original
    note: "출처 p.48 은 전류 i 의 에너지 E 를 i_xy² R_xy 를 모든 x, y 에 걸쳐 더한 것의 절반으로 정하고, 두 점 a, b 를 빼고 나가는 합이 0 이며 이웃하지 않은 두 점에서 0 인 반대칭 함수 j 를 a 에서 b 로의 'flow' 라 한다. p.49 는 Conservation of Energy 를 증명한 뒤 전압에 써서 v_a i_a 가 에너지와 같다고 하고, j_a = 1 인 흐름을 'unit flow', 전류로 얻는 단위 흐름을 'unit current flow' 라 부르며 그 에너지가 R_eff 라고 적는다. (4)와 (5)가 그것이다. 이 항목은 두 점 대신 (F)를 만족하는 A, B 로 적고, B 가 무한집합일 수 있으므로 V − B 에 닿는 순서쌍만 더한다. 그래서 B 안의 변에 놓인 흐름은 에너지에 세지 않는다. 함수의 에너지는 출처 Exercise 1.3.11(p.50)의 식과 같다. 흐름이 b 에서 나가는 양이 −j_a 라는 것은 p.48 에 있고 (3)의 (iii)이 그것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 단순 경로는 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$와 "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $\mathbf{E}(K)$, $(V, c)$ 위의 반대칭 함수, 나가는 양 $\operatorname{net}_\theta$와 전류는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이고, 가정 (F), 전압 $u_{A,B}$, $\operatorname{Ceff}$, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. $(V, c)$, $A$, $B$가 (F)를 만족한다고 하고 $D = V - (A \cup B)$로 쓴다. $V - B = A \cup D$는 유한집합이므로 $\mathbf{E}(V - B)$도 유한집합이다. $V$는 무한집합이어도 되고 $D = \emptyset$이어도 된다.

**함수의 에너지.** $f : V \to \mathbb{R}$가 $B$에서 상수인 함수일 때
$$
\begin{aligned}
&\operatorname{En}(f) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} c(x, y) \\
&\qquad\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
\end{aligned}
$$
을 $f$의 **에너지**(energy)라 한다. $B$에서 상수가 아닌 함수에는 에너지를 정하지 않는다.

**흐름.** $(V, c)$ 위의 반대칭 함수 $\theta$가 모든 $x \in D$에서 $\operatorname{net}_\theta(x) = 0$일 때 $\theta$를 $A$에서 $B$로의 **흐름**(flow)이라 하고, 실수 $\sum_{x \in A} \operatorname{net}_\theta(x)$를 그 **세기**(strength)라 한다. 세기가 $1$인 흐름을 **단위 흐름**(unit flow)이라 한다. 흐름 $\theta$의 **에너지**를
$$
\operatorname{En}(\theta) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} \frac{\theta(x, y)^2}{c(x, y)}
$$
으로 정한다. $\mathbf{E}(V - B)$의 순서쌍에서 $c(x, y) > 0$이므로 뜻이 있다. $B$의 두 점 사이에서는 흐름이 $0$이 아니어도 되지만 그 값은 에너지에 세지 않는다. 미분방정식의 해가 정하는 흐름과는 다른 대상이다. 회로망이나 집합을 밝혀야 할 때는 "$(V, c)$에서", "$B$에 대한 에너지"라고 적는다.

다음이 성립한다. 아래에서 $f$는 $B$에서 상수인 함수 $V \to \mathbb{R}$, $\theta$와 $\eta$는 $A$에서 $B$로의 흐름, $\alpha$, $\beta$, $\lambda$는 실수이고 $u = u_{A,B}$이다.

1. (더하는 범위) $L$이 $V - B \subseteq L \subseteq V$인 유한집합이면
   $$
   \begin{aligned}
   &\operatorname{En}(f) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(L)} c(x, y) \\
   &\qquad\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
   \end{aligned}
   $$
   이다. 따라서 $(V, c)$, $A'$, $B'$도 (F)를 만족하고 $f$가 $B$에서도 $B'$에서도 상수이면, $B$에 대한 $f$의 에너지와 $B'$에 대한 $f$의 에너지는 같다.
2. (함수의 에너지) $\operatorname{En}(f) \ge 0$이고, $\operatorname{En}(f) = 0$인 것은 정확히 $f$가 $V$에서 상수일 때이다. 또 $\operatorname{En}(\beta + \lambda f) = \lambda^2 \operatorname{En}(f)$이다.
3. (흐름)
   - (i) $\lambda\theta + \eta$는 $A$에서 $B$로의 흐름이고, 그 세기는 $\theta$의 세기의 $\lambda$배와 $\eta$의 세기의 합이다.
   - (ii) $\operatorname{En}(\theta) \ge 0$이고, $\operatorname{En}(\theta) = 0$인 것은 정확히 모든 $(x, y) \in \mathbf{E}(V - B)$에서 $\theta(x, y) = 0$일 때이다. 또 $\operatorname{En}(\lambda\theta) = \lambda^2 \operatorname{En}(\theta)$이다.
   - (iii) $V$가 유한집합이고 $\theta$의 세기가 $s$이면 $\sum_{x \in B} \operatorname{net}_\theta(x) = -s$이고, $-\theta$는 $B$에서 $A$로의 세기 $s$인 흐름이다.
4. (에너지 보존) $w : V \to \mathbb{R}$가 $A$에서 값이 $\alpha$, $B$에서 값이 $\beta$인 함수이고 $\theta$의 세기가 $s$이면
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} \theta(x, y) \\
   &\qquad\qquad \cdot \bigl(w(x) - w(y)\bigr) \\
   &\quad = (\alpha - \beta)\, s
   \end{aligned}
   $$
   이다. $w$가 $D$에서 조화일 필요는 없다.
5. (전압이 정하는 전류) $u$가 정하는 전류 $i(x, y) = c(x, y)(u(x) - u(y))$는 $A$에서 $B$로의 세기 $\operatorname{Ceff}(A, B)$인 흐름이고
   $$
   \operatorname{En}(i) = \operatorname{En}(u) = \operatorname{Ceff}(A, B)
   $$
   이다. $\operatorname{Reff}(A, B)\, i$는 단위 흐름이고 그 에너지는 $\operatorname{Reff}(A, B)$이다. 이것을 $A$에서 $B$로의 **단위 전류**(unit current flow)라 한다.
6. (단순 경로를 따르는 흐름) $n \ge 1$이고 $\omega$가 $\omega(0) \in A$, $\omega(n) \in B$이며 $1 \le h < n$인 모든 $h$에서 $\omega(h) \in D$인 $n$걸음 단순 경로라 하자. 이런 단순 경로는 있다. $1 \le h \le n$인 $h$마다 $\theta_\omega(\omega(h - 1), \omega(h)) = 1$, $\theta_\omega(\omega(h), \omega(h - 1)) = -1$로 두고 나머지 순서쌍에서 $0$으로 두면, $\theta_\omega$는 $A$에서 $B$로의 단위 흐름이고
   $$
   \operatorname{En}(\theta_\omega) = \sum_{h=1}^{n} \frac{1}{c(\omega(h - 1), \omega(h))}
   $$
   이다.
:::

:::english
Networks and simple paths are as in the entry on networks and conductances, and $\mathrm{L}_c$ and "harmonic on $D$" are as in the entry on harmonic functions on a network. The set $\mathbf{E}(K)$, antisymmetric functions on $(V, c)$, the net flow $\operatorname{net}_\theta$ out of a point and currents are as in the entry on summation by parts on a network; assumption (F), the voltage $u_{A,B}$, $\operatorname{Ceff}$ and $\operatorname{Reff}$ are as in the entry on effective conductance. Let $(V, c)$, $A$, $B$ satisfy (F) and write $D = V - (A \cup B)$. Since $V - B = A \cup D$ is finite, $\mathbf{E}(V - B)$ is finite. The set $V$ may be infinite, and $D = \emptyset$ is allowed.

**Energy of a function.** If $f : V \to \mathbb{R}$ is constant on $B$, the number
$$
\begin{aligned}
&\operatorname{En}(f) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} c(x, y) \\
&\qquad\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
\end{aligned}
$$
is called the **energy** of $f$. No energy is assigned to functions that are not constant on $B$.

**Flows.** An antisymmetric function $\theta$ on $(V, c)$ with $\operatorname{net}_\theta(x) = 0$ for every $x \in D$ is called a **flow** from $A$ to $B$, and the real number $\sum_{x \in A} \operatorname{net}_\theta(x)$ is its **strength**. A flow of strength $1$ is a **unit flow**. The **energy** of a flow $\theta$ is
$$
\operatorname{En}(\theta) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} \frac{\theta(x, y)^2}{c(x, y)}.
$$
This makes sense because $c(x, y) > 0$ for the pairs in $\mathbf{E}(V - B)$. A flow may be nonzero between two points of $B$, but such values do not count in the energy. This is a different object from the flow determined by the solutions of a differential equation. When the network or the sets have to be specified, we write "in $(V, c)$" or "energy with respect to $B$".

The following hold. Below, $f$ is a function $V \to \mathbb{R}$ constant on $B$, $\theta$ and $\eta$ are flows from $A$ to $B$, $\alpha$, $\beta$, $\lambda$ are real numbers, and $u = u_{A,B}$.

1. (Range of summation) If $L$ is a finite set with $V - B \subseteq L \subseteq V$, then
   $$
   \begin{aligned}
   &\operatorname{En}(f) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(L)} c(x, y) \\
   &\qquad\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2.
   \end{aligned}
   $$
   Hence if $(V, c)$, $A'$, $B'$ also satisfy (F) and $f$ is constant on $B$ and constant on $B'$, then the energies of $f$ with respect to $B$ and with respect to $B'$ are equal.
2. (Energy of a function) $\operatorname{En}(f) \ge 0$, and $\operatorname{En}(f) = 0$ exactly when $f$ is constant on $V$. Moreover $\operatorname{En}(\beta + \lambda f) = \lambda^2 \operatorname{En}(f)$.
3. (Flows)
   - (i) $\lambda\theta + \eta$ is a flow from $A$ to $B$, and its strength is $\lambda$ times the strength of $\theta$ plus the strength of $\eta$.
   - (ii) $\operatorname{En}(\theta) \ge 0$, and $\operatorname{En}(\theta) = 0$ exactly when $\theta(x, y) = 0$ for all $(x, y) \in \mathbf{E}(V - B)$. Moreover $\operatorname{En}(\lambda\theta) = \lambda^2 \operatorname{En}(\theta)$.
   - (iii) If $V$ is finite and $\theta$ has strength $s$, then $\sum_{x \in B} \operatorname{net}_\theta(x) = -s$, and $-\theta$ is a flow of strength $s$ from $B$ to $A$.
4. (Conservation of energy) If $w : V \to \mathbb{R}$ has the value $\alpha$ on $A$ and the value $\beta$ on $B$, and $\theta$ has strength $s$, then
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V - B)} \theta(x, y) \\
   &\qquad\qquad \cdot \bigl(w(x) - w(y)\bigr) \\
   &\quad = (\alpha - \beta)\, s.
   \end{aligned}
   $$
   The function $w$ need not be harmonic on $D$.
5. (The current determined by the voltage) The current $i(x, y) = c(x, y)(u(x) - u(y))$ determined by $u$ is a flow from $A$ to $B$ of strength $\operatorname{Ceff}(A, B)$, and
   $$
   \operatorname{En}(i) = \operatorname{En}(u) = \operatorname{Ceff}(A, B).
   $$
   The function $\operatorname{Reff}(A, B)\, i$ is a unit flow with energy $\operatorname{Reff}(A, B)$. It is called the **unit current flow** from $A$ to $B$.
6. (The flow along a simple path) Let $n \ge 1$ and let $\omega$ be an $n$-step simple path with $\omega(0) \in A$, $\omega(n) \in B$ and $\omega(h) \in D$ for all $1 \le h < n$. Such a simple path exists. Put $\theta_\omega(\omega(h - 1), \omega(h)) = 1$ and $\theta_\omega(\omega(h), \omega(h - 1)) = -1$ for $1 \le h \le n$, and $\theta_\omega = 0$ at all other ordered pairs. Then $\theta_\omega$ is a unit flow from $A$ to $B$ and
   $$
   \operatorname{En}(\theta_\omega) = \sum_{h=1}^{n} \frac{1}{c(\omega(h - 1), \omega(h))}.
   $$
:::

## 직관

회로망의 두 이웃 사이에 전위차 $d$가 걸리면 전도도 $c$인 변에 전류 $cd$가 흐르고, 둘을 곱한 $cd^2$이 그 변의 몫입니다. 전류 $\theta$로 적으면 같은 양이 $\theta^2/c$입니다. 에너지는 이 몫을 변마다 한 번씩 더한 것입니다. 순서쌍으로 더하면 서로 다른 두 이웃이 두 번 나오므로 $\frac{1}{2}$을 곱합니다. 고리에서는 전위차도 흐름도 $0$이라 몫이 없습니다.

함수의 에너지와 흐름의 에너지는 서로 다른 것을 재려고 만든 수입니다. 함수에는 점마다 값이 있을 뿐 나가는 양이 $0$이라는 조건이 없고, 흐름에는 나가는 양의 조건이 있을 뿐 어떤 함수의 차로 적힌다는 조건이 없습니다. 두 조건을 함께 만족하는 것이 전압이 정하는 전류이고, 이때 두 에너지가 같은 수 $\operatorname{Ceff}(A, B)$가 됩니다.

(4)는 이 둘을 잇는 등식입니다. 흐름이 $A$에서 $s$만큼 나와 $B$로 들어가면, 어느 길로 갈라져 가든 전위가 $\alpha$에서 $\beta$로 내려가므로 변마다의 몫을 모두 더하면 $(\alpha - \beta)s$입니다. 중간의 점에서 $w$의 값이 무엇이든 들어온 만큼 나가므로 서로 지워집니다. $D$에서 나가는 양이 $0$이라는 가정이 쓰이는 곳이 여기입니다.

$V$가 무한집합이어도 더하는 순서쌍은 유한 개입니다. $B$의 두 점 사이에서는 전위차가 $0$이므로 함수의 에너지에서는 버린 것이 없습니다. 흐름은 $B$ 안에서도 돌 수 있지만, $A$에서 $B$까지 가는 데 드는 양만 재려고 세지 않습니다.

## 성질의 증명

:::proof
$K = V - B$로 쓴다. 유한집합 위의 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 부등식의 계산은 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**(1)의 증명.** $\mathbf{E}(K) \subseteq \mathbf{E}(L)$이다. $(x, y) \in \mathbf{E}(L) - \mathbf{E}(K)$이면 $x, y \in B$이므로 $f(x) - f(y) = 0$이고, 그 항은 $0$이다. 유한집합 위의 합의 (5)의 (iii)에 의해 두 합은 같다. 뒤의 말은 $L = (V - B) \cup (V - B')$으로 두고 $B$와 $B'$에 각각 쓴 것이다.

**(2)의 증명.** 항이 모두 $0$ 이상이므로 $\operatorname{En}(f) \ge 0$이다. $f$가 상수이면 항이 모두 $0$이다. $f$가 상수가 아니라 하고, $B$에서의 값을 $\beta_0$이라 하자. $S = \{x \in V : f(x) \ne \beta_0\}$은 공집합이 아니고 $K$의 부분집합이며, $B \ne \emptyset$이므로 $S \ne V$이다. 회로망과 전도도의 (4)에 의해 $\partial S \ne \emptyset$이므로 $c(x, y) > 0$인 $x \in S$, $y \in V - S$가 있다. $x \in K$이므로 $(x, y) \in \mathbf{E}(K)$이고 $f(x) \ne \beta_0 = f(y)$이므로 그 항은 양수이다. 유한집합 위의 합의 (5)의 (iii)에 의해 $\operatorname{En}(f) > 0$이다. $\beta + \lambda f$의 두 점에서의 차는 $\lambda(f(x) - f(y))$이므로 마지막 식을 얻는다.

**(3)의 증명.** (i) 반대칭이라는 것과 $c(x, y) = 0$이면 값이 $0$이라는 것은 일차결합에서 유지되고, 유한집합 위의 합의 (4)의 (i)에 의해 모든 $x$에서 $\operatorname{net}_{\lambda\theta + \eta}(x) = \lambda \operatorname{net}_\theta(x) + \operatorname{net}_\eta(x)$이다. $D$에서 이 값은 $0$이고, $A$에서 더하면 세기에 관한 말이다. (ii) 항 $\theta(x, y)^2 / c(x, y)$는 $0$ 이상이고, $0$인 것은 정확히 $\theta(x, y) = 0$일 때이다. 항이 모두 $0$ 이상인 합이 $0$인 것은 정확히 항이 모두 $0$일 때이다. (iii) 부분합 공식의 (4)에 의해 $\sum_{x \in V} \operatorname{net}_\theta(x) = 0$이고, $A$, $D$, $B$로 나누어 더하면 $s + 0 + \sum_{x \in B} \operatorname{net}_\theta(x) = 0$이다. $V$가 유한집합이면 $(V, c)$, $B$, $A$도 (F)를 만족하고 그때의 $D$는 같으므로, 뒤의 말이 따라 나온다.

**(4)의 증명.** $w - \beta$는 $V - K = B$에서 $0$이므로 부분합 공식의 (1)을 쓸 수 있다. $w - \beta$와 $w$의 두 점에서의 차는 같으므로 왼쪽은
$$
\begin{aligned}
&\sum_{x \in K} (w(x) - \beta) \operatorname{net}_\theta(x) \\
&\quad = \sum_{x \in A} (\alpha - \beta) \operatorname{net}_\theta(x) \\
&\qquad + \sum_{x \in D} (w(x) - \beta) \cdot 0
\end{aligned}
$$
이고, 이것은 $(\alpha - \beta)s$이다.

**(5)의 증명.** $i$는 $(V, c)$ 위의 반대칭 함수이고 $\operatorname{net}_i = \mathrm{L}_c u$이다. $u$는 $D$에서 조화이므로 $i$는 흐름이고, 세기는 $\sum_{x \in A} \mathrm{L}_c u(x) = \operatorname{Ceff}(A, B)$이다. $(x, y) \in \mathbf{E}(K)$에서 $i(x, y)^2 / c(x, y) = c(x, y)(u(x) - u(y))^2$이므로 $\operatorname{En}(i) = \operatorname{En}(u)$이고, 유효 전도도와 유효저항의 (2)에 의해 이 수는 $\operatorname{Ceff}(A, B)$이다. $R = \operatorname{Reff}(A, B)$라 하면 (3)에 의해 $Ri$의 세기는 $R \operatorname{Ceff}(A, B) = 1$이고 에너지는 $R^2 \operatorname{Ceff}(A, B) = R$이다.

**(6)의 증명.** 먼저 그런 단순 경로가 있음을 보인다. $(V, c)$가 연결 회로망이고 $A$, $B$가 공집합이 아니므로 $A$의 점에서 $B$의 점으로 가는 $n$걸음 경로가 있는 $0$ 이상인 정수 $n$이 있다. 그 가운데 가장 작은 것을 $n$이라 하고([[well-ordering-principle]]) 그런 $n$걸음 경로 $\omega$를 하나 잡자. $A \cap B = \emptyset$이므로 $n \ge 1$이다. 회로망과 전도도의 (2)의 (ii)에 의해 $\omega(0)$에서 $\omega(n)$으로 가는 $k$걸음 단순 경로($k \le n$)가 있고, $n$이 가장 작으므로 $k = n$이다. $\omega$를 이 단순 경로로 바꾼다. $1 \le h < n$이고 $\omega(h) \in A$이면 $h$번째부터의 부분이 $n - h$걸음 경로이고, $\omega(h) \in B$이면 $h$번째까지의 부분이 $h$걸음 경로여서 $n$이 가장 작다는 것과 어긋난다. 그래서 $\omega(h) \in D$이다.

이제 $\omega$가 진술의 조건을 만족하는 단순 경로라 하자. $\omega$가 단사이므로 순서쌍 $(\omega(h - 1), \omega(h))$는 $h$가 다르면 다르다. 또 $(\omega(h - 1), \omega(h)) = (\omega(k), \omega(k - 1))$이면 $h - 1 = k$이고 $h = k - 1$이 되어 모순이다. 따라서 $\theta_\omega$는 잘 정해지고 반대칭이며, 값이 $0$이 아닌 순서쌍에서 $c > 0$이다. 경로가 지나지 않는 점에서 나가는 양은 $0$이다. $1 \le h < n$이면 $\omega(h)$에서 $0$이 아닌 값은 $\omega(h + 1)$로의 $1$과 $\omega(h - 1)$로의 $-1$뿐이므로 $\operatorname{net}(\omega(h)) = 0$이다. $\omega(0)$에서 나가는 양은 $1$이고, $A$의 다른 점은 경로가 지나지 않는다. 따라서 $\theta_\omega$는 단위 흐름이다. $1 \le h \le n$에서 $\omega(h - 1) \in A \cup D = K$이므로 두 방향의 순서쌍은 모두 $\mathbf{E}(K)$에 들고, 에너지는 $\frac{1}{2} \cdot 2 \sum_{h=1}^{n} \frac{1}{c(\omega(h-1), \omega(h))}$이다.
:::

## 예시와 반례

:::example[네 점 회로망의 전압과 반씩 나눈 흐름]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $A = \{1\}$, $B = \{3\}$이라 합시다. 전압은 $u(2) = \frac{2}{3}$, $u(4) = \frac{1}{4}$이고 전류는 $1 \to 2 \to 3$으로 $\frac{2}{3}$, $1 \to 4 \to 3$으로 $\frac{3}{4}$입니다. 에너지는
$$
\begin{aligned}
&\tfrac{2}{9} + \tfrac{4}{9} + \tfrac{9}{16} + \tfrac{3}{16} \\
&\quad = \tfrac{2}{3} + \tfrac{3}{4} = \tfrac{17}{12}
\end{aligned}
$$
로 세기와 같습니다. 두 줄로 $\frac{1}{2}$씩 보내는 단위 흐름의 에너지는 $\frac{1}{4}\bigl(\frac{1}{2} + 1 + 1 + \frac{1}{3}\bigr) = \frac{17}{24}$입니다. $3$의 고리는 어느 셈에도 나오지 않습니다.
:::

:::example[한 줄의 단위 흐름]
전도도가 $\gamma_0, \dots, \gamma_{M-1}$인 구간 회로망 $\{0, \dots, M\}$에서 $A = \{0\}$, $B = \{M\}$이면 $0$에서 $M$으로의 단위 흐름은 (6)의 것 하나뿐입니다. 안쪽 점에서 나가는 양이 $0$이면 이웃한 변의 값이 차례로 같기 때문입니다. 그 에너지는 저항의 합입니다.
:::

:::counterexample[세기가 0 인데 0 이 아닌 흐름]
전도도가 모두 $1$이고 네 점 $1, 2, 3, 4$가 $1$–$2$–$3$–$4$–$1$로 둘러선 회로망에서 $A = \{1\}$, $B = \{3\}$이라 합시다. 이 차례대로 도는 방향에 $1$, 거꾸로 $-1$을 두면 모든 점에서 나가는 양이 $0$이므로 세기 $0$인 흐름이고, 에너지는 $4$입니다. 흐름의 세기가 $0$이라고 해서 흐름이 $0$인 것은 아닙니다.
:::

:::counterexample[B 에서 상수가 아닌 함수의 제곱의 합]
전도도가 모두 $1$인 구간 회로망 $\{0, 1, 2\}$에서 $A = \{0\}$, $B = \{1, 2\}$이고 $f(0) = 1$, $f(1) = 0$, $f(2) = 5$라 합시다. $\mathbf{E}(V - B)$ 위에서 더하면 $1$이고 $\mathbf{E}(V)$ 위에서 더하면 $1 + 25 = 26$입니다. $f$가 $B$에서 상수가 아니면 (1)의 합은 더하는 범위에 따라 달라집니다.
:::

## 확인 질문

:::check[$B$ 에서 $D$ 로 들어왔다가 다시 $B$ 로 나가는 흐름은 에너지에 세는가?]
셉니다. $D$의 점과 $B$의 점 사이의 순서쌍은 $\mathbf{E}(V - B)$에 듭니다. 세지 않는 것은 두 점이 모두 $B$에 드는 순서쌍뿐입니다. 예를 들어 $D$의 점 $x$가 $B$의 두 점 $y$, $z$와 이웃일 때 $y$에서 $x$로 $1$, $x$에서 $z$로 $1$이 가는 흐름은 세기가 $0$이고 에너지가 $\frac{1}{c(x, y)} + \frac{1}{c(x, z)}$입니다.
:::

:::check[$D = \emptyset$ 이면 어떤 반대칭 함수가 $A$ 에서 $B$ 로의 흐름인가?]
$(V, c)$ 위의 반대칭 함수는 모두 흐름입니다. 나가는 양이 $0$이어야 하는 점이 없기 때문입니다. 그래도 (4)는 그대로 성립합니다. $A$의 두 점 사이에서는 $w$의 차가 $0$이므로, 왼쪽에는 $A$에서 $B$로 건너가는 양에 $\alpha - \beta$를 곱한 것만 남습니다.
:::

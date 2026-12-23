---
title: 유효저항은 거리이다
title_en: Effective Resistance Is a Metric
aliases: [저항 거리, 유효저항의 삼각부등식, resistance distance, resistance metric, triangle inequality for effective resistance]
kind: theorem
field: probability
msc: ["31C20", "05C12", "94C05"]
level: undergrad
summary: 유한한 연결 회로망에서 두 점 사이의 유효저항이 거리의 조건을 만족한다는 것을 증명한다. 단위 전류의 전위를 유효저항 셋으로 적는 공식을 얻고, 삼각부등식이 등식이 되는 것은 가운데 점을 반드시 지나야 할 때라는 것과, 유효저항이 경로를 따라 저항을 더한 것 이하라는 것을 보인다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, effective-resistance-examples, unit-current-potential, thomson-principle, metric-space, function, set-operations, real-number-arithmetic, order-properties-of-reals, mathematical-induction, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability (p.42–45)"
    checked: original
    note: "두 점 사이의 유효저항의 정의(p.42)와, 직렬로 이은 두 저항을 합으로 바꾸는 규칙(p.43)의 근거이다. (3)의 등식은 직렬 규칙이 성립하는 경우를 모두 가려낸 것이다. 증명은 이 사이트가 단위 전류의 전위로 적었다. 예시 '정육면체의 세 거리'의 첫 값 7/12 는 p.44–45 가 셈하는 이웃한 두 점 사이의 유효저항이다."
  - ref: markowsky-palacios-sum-rules-for-effective-resistances
    loc: "3 Foster's Theorems and electric resistance on infinite graphs - a summary of the literature (p.6)"
    checked: original
    note: "출처 p.6 은 나무에서 이웃한 두 점 사이의 유효저항이 1 인 것을 전기가 흐를 길이 하나뿐이라는 말로 설명한다. '나무에서 유효저항은 무엇인가?' 가 유한한 나무에서 이것을 담는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, 저항, $n$걸음 경로, 단순 경로, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. 단위 전류의 전위 $\varphi_{a,b}$와 $\operatorname{Reff}(a, a) = 0$이라는 약속은 [[unit-current-potential|단위 전류의 전위]]의 것이고, 거리공간은 [[metric-space|거리공간]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자. 경로 $\omega$가 점 $x$를 **지난다**는 것은 $\omega(h) = x$인 $h$가 있다는 것이다. 다음이 성립한다.

1. (거리) $(V, \operatorname{Reff})$는 거리공간이다. 곧 모든 $a, b, x \in V$에서 $\operatorname{Reff}(a, b) \ge 0$이고, $\operatorname{Reff}(a, b) = 0$인 것은 정확히 $a = b$일 때이며, $\operatorname{Reff}(a, b) = \operatorname{Reff}(b, a)$이고
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\quad \le \operatorname{Reff}(a, x) + \operatorname{Reff}(x, b)
   \end{aligned}
   $$
   이다.
2. (전위를 유효저항으로) 모든 $a, b, x \in V$에서
   $$
   \begin{aligned}
   &\varphi_{a,b}(x) \\
   &\ = \tfrac{1}{2}\bigl(\operatorname{Reff}(a, b) + \operatorname{Reff}(b, x) \\
   &\qquad\quad - \operatorname{Reff}(a, x)\bigr)
   \end{aligned}
   $$
   이다.
3. (등호가 성립할 때) $a$, $b$, $x$가 서로 다른 세 점이면, $\operatorname{Reff}(a, b) = \operatorname{Reff}(a, x) + \operatorname{Reff}(x, b)$인 것은 정확히 $a$에서 $b$로 가는 모든 단순 경로가 $x$를 지날 때이다.
4. (경로의 저항) $x \ne y$이고 $c(x, y) > 0$이면 $\operatorname{Reff}(x, y) \le \dfrac{1}{c(x, y)}$이다. $\omega$가 $a$에서 $b$로 가는 $n$걸음 단순 경로이면
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\quad \le \sum_{h \in \{1, \dots, n\}} \frac{1}{c(\omega(h - 1), \omega(h))}
   \end{aligned}
   $$
   이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.
:::

:::english
Networks $(V, c)$, resistances, $n$-step paths, simple paths and connected networks are as in the entry on networks and conductances, and $\operatorname{Reff}(a, b)$ is as in the entry on effective conductance and effective resistance. The potential $\varphi_{a,b}$ of a unit current and the convention $\operatorname{Reff}(a, a) = 0$ are as in the entry on the potential of a unit current, and metric spaces are as in the entry on metric spaces. Let $(V, c)$ be a connected network with $V$ finite. A path $\omega$ **passes through** a point $x$ when $\omega(h) = x$ for some $h$. The following hold.

1. (Metric) $(V, \operatorname{Reff})$ is a metric space. That is, for all $a, b, x \in V$ we have $\operatorname{Reff}(a, b) \ge 0$, $\operatorname{Reff}(a, b) = 0$ exactly when $a = b$, $\operatorname{Reff}(a, b) = \operatorname{Reff}(b, a)$, and
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\quad \le \operatorname{Reff}(a, x) + \operatorname{Reff}(x, b).
   \end{aligned}
   $$
2. (The potential in terms of effective resistances) For all $a, b, x \in V$
   $$
   \begin{aligned}
   &\varphi_{a,b}(x) \\
   &\ = \tfrac{1}{2}\bigl(\operatorname{Reff}(a, b) + \operatorname{Reff}(b, x) \\
   &\qquad\quad - \operatorname{Reff}(a, x)\bigr).
   \end{aligned}
   $$
3. (The case of equality) If $a$, $b$, $x$ are three distinct points, then $\operatorname{Reff}(a, b) = \operatorname{Reff}(a, x) + \operatorname{Reff}(x, b)$ exactly when every simple path from $a$ to $b$ passes through $x$.
4. (Resistance along a path) If $x \ne y$ and $c(x, y) > 0$, then $\operatorname{Reff}(x, y) \le \dfrac{1}{c(x, y)}$. If $\omega$ is an $n$-step simple path from $a$ to $b$, then
   $$
   \begin{aligned}
   &\operatorname{Reff}(a, b) \\
   &\quad \le \sum_{h \in \{1, \dots, n\}} \frac{1}{c(\omega(h - 1), \omega(h))}.
   \end{aligned}
   $$
   Sums over finite sets are as in the entry on sums over a finite set.
:::

## 직관

$a$에서 $b$로 전류 $1$을 보내는 일은 $a$에서 $x$로 보내는 일과 $x$에서 $b$로 보내는 일을 겹친 것입니다. 앞의 전류에서 전위차가 가장 큰 쌍은 전류가 솟는 $a$와 빠지는 $x$이므로, 그 전류에서 $a$와 $b$의 전위차는 $\operatorname{Reff}(a, x)$를 넘지 못합니다. 뒤의 전류에서도 마찬가지이고, 둘을 더하면 삼각부등식입니다.

등호가 성립하려면 앞의 전류에서 $b$의 전위가 $x$와 똑같이 가장 낮아야 합니다. $b$에서 $x$를 거치지 않고 $a$로 갈 길이 있으면 그 길을 타고 전류가 조금이라도 흘러 $b$의 전위가 $x$보다 높아집니다. 그래서 $x$가 $a$와 $b$ 사이의 길목일 때에만 등호가 성립합니다.

보통의 거리에서 경로의 길이를 재면 가장 짧은 길 하나만 중요합니다. 유효저항은 나란한 길이 많을수록 작아지는 거리입니다. (4)는 길 하나만 남겨도 유효저항이 그 길의 저항의 합보다 크지 않다는 말입니다. [[thomson-principle|톰슨 원리]]의 (4)를 유한한 회로망의 두 점에 쓴 것과 같은 부등식인데, 여기서는 에너지 대신 삼각부등식으로 얻습니다.

## 증명

:::idea
단위 전류의 전위의 중첩에서 $a$와 $b$에서의 값을 견주면 삼각부등식이 나오고, $a$와 $x$에서의 값을 견준 뒤 상반성을 쓰면 (2)가 나온다. (2)에 의해 등호는 $\varphi_{a,x}(b) = 0$이라는 말이 된다.
:::

:::hint
(3)에서 한쪽은 전위를 직접 만들어 유일성으로 확인하고, 다른 쪽은 최솟값 $0$을 갖는 점에서 조화이면 이웃에서도 $0$이라는 것을 씁니다.
:::

:::proof
$R = \operatorname{Reff}$로 쓰고, [[unit-current-potential|단위 전류의 전위]]를 이 증명에서 '전위 항목'이라 부른다.

**(1)의 증명.** $a \ne b$이면 $R(a, b)$는 양수의 역수이므로 양수이고, $R(a, a) = 0$이다. 대칭은 전위 항목의 (4)이다. 전위 항목의 (4)에서 $d = x$로 두면 $\varphi_{a,b}$와 $\varphi_{a,x} + \varphi_{x,b}$는 상수만큼 다르므로, $a$에서의 값에서 $b$에서의 값을 빼면
$$
\begin{aligned}
R(a, b) &= \bigl(\varphi_{a,x}(a) - \varphi_{a,x}(b)\bigr) \\
&\quad + \bigl(\varphi_{x,b}(a) - \varphi_{x,b}(b)\bigr)
\end{aligned}
$$
이다. 전위 항목의 (2)에 의해 첫 괄호는 $R(a, x)$ 이하이고 둘째 괄호는 $R(x, b)$ 이하이다. 그러므로 [[metric-space|거리공간]]의 네 조건이 성립한다.

**(2)의 증명.** 전위 항목의 (4)의 같은 식에서 $a$에서의 값에서 $x$에서의 값을 빼면
$$
\begin{aligned}
&R(a, b) - \varphi_{a,b}(x) \\
&\quad = R(a, x) + \varphi_{x,b}(a) - R(x, b)
\end{aligned}
$$
이다. 전위 항목의 (5)에 의해 $\varphi_{x,b}(a) = \varphi_{a,b}(x)$이므로 $2\varphi_{a,b}(x) = R(a, b) + R(x, b) - R(a, x)$이다.

**(4)의 증명.** $x \ne y$이고 $c(x, y) > 0$이라 하자. 전위 항목의 (2)에 의해 $\varphi_{x,y}(x) = R(x, y)$는 $\varphi_{x,y}$의 최댓값이므로 $\mathrm{L}_c \varphi_{x,y}(x)$의 합의 항은 모두 $0$ 이상이다. 그 가운데 $y$의 항만 남기면
$$
\begin{aligned}
1 &= \mathrm{L}_c \varphi_{x,y}(x) \\
&\ge c(x, y)\bigl(R(x, y) - 0\bigr)
\end{aligned}
$$
이다. $\omega$가 단순 경로이면 $1 \le h \le n$에서 $\omega(h - 1) \ne \omega(h)$이고 $c(\omega(h - 1), \omega(h)) > 0$이다. (1)의 삼각부등식을 써서 $m$에 대한 귀납법으로 $R(a, \omega(m)) \le \sum_{h \in \{1, \dots, m\}} \frac{1}{c(\omega(h - 1), \omega(h))}$을 얻는다. $m = 0$이면 $R(a, a) = 0$이고 빈 합도 $0$이다. $m = n$일 때가 구하는 부등식이다.

**(3)의 증명.** $a$, $b$, $x$가 서로 다르다고 하자. (2)를 $\varphi_{a,x}$에 쓰면 $2\varphi_{a,x}(b) = R(a, x) + R(x, b) - R(a, b)$이다. 따라서 등식이 성립하는 것은 정확히 $\varphi_{a,x}(b) = 0$일 때이다.

*모든 단순 경로가 $x$를 지날 때.* $V' = V - \{x\}$ 위에서 $y \ne z$이면 $c'(y, z) = c(y, z)$, $c'(y, y) = 1$로 두면 $(V', c')$은 회로망이다. $(V', c')$에서 $a$로부터 가는 경로가 있는 점 전체를 $W$라 하자. $a \in W$이고 $x \notin W$이다. $b \in W$이면 [[weighted-network|회로망과 전도도]]의 (2)의 (ii)에 의해 $(V', c')$에 $a$에서 $b$로 가는 단순 경로가 있다. 이웃한 두 값이 서로 다르므로 이것은 $(V, c)$의 단순 경로이고 $x$를 지나지 않아 가정과 어긋난다. 그러므로 $b \notin W$이다. $W$의 점의 이웃은 $W \cup \{x\}$에 든다.

$W$에서 $g = \varphi_{a,x}$이고 $V - W$에서 $g = 0$인 함수 $g$를 생각하자. $\varphi_{a,x}(x) = 0$이므로 $g$와 $\varphi_{a,x}$는 $W \cup \{x\}$에서 같다. $y \in W$이면 $y$와 그 이웃이 모두 $W \cup \{x\}$에 들므로 $\mathrm{L}_c g(y) = \mathrm{L}_c \varphi_{a,x}(y) = [y = a]$이다. $y \notin W$이고 $y \ne x$이면 $y$의 이웃은 $W$에 들지 않으므로 $\mathrm{L}_c g(y) = 0$이다. [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (4)에 의해 모든 점에서의 $\mathrm{L}_c g$의 합이 $0$이므로 $\mathrm{L}_c g(x) = -1$이다. $g(x) = 0$이므로 전위 항목의 (1)의 (ii)에 의해 $g = \varphi_{a,x}$이고, $\varphi_{a,x}(b) = g(b) = 0$이다.

*$x$를 지나지 않는 단순 경로가 있을 때.* $a$에서 $b$로 가는 그런 단순 경로를 거꾸로 읽은 것을 $\omega$라 하자. $\omega$는 $b$에서 $a$로 가는 $n$걸음 단순 경로이고 $x$를 지나지 않는다. $\varphi_{a,x}(b) = 0$이라 가정하고, $0 \le h \le n$인 모든 $h$에서 $\varphi_{a,x}(\omega(h)) = 0$임을 귀납법으로 보인다. $h = 0$이면 가정이다. $h < n$이고 $\varphi_{a,x}(\omega(h)) = 0$이라 하자. $z = \omega(h)$는 $a$도 $x$도 아니므로
$$
\begin{aligned}
0 &= \mathrm{L}_c \varphi_{a,x}(z) \\
&= -\sum_{y \in \operatorname{nb}(z)} c(z, y)\, \varphi_{a,x}(y)
\end{aligned}
$$
이다. $\varphi_{a,x} \ge 0$이므로 유한집합 위의 합의 (5)의 (iii)에 의해 항마다 $0$이고, $z$의 이웃인 $\omega(h + 1)$에서도 값이 $0$이다. $h = n$에서 $\varphi_{a,x}(a) = 0$인데, 이 값은 $R(a, x) > 0$이므로 모순이다. 따라서 $\varphi_{a,x}(b) \ne 0$이고 등식은 성립하지 않는다.
:::

## 예시와 반례

:::example[정육면체의 세 거리]
[[effective-resistance-examples|유효저항의 계산 예]]의 (4)에서 정육면체의 유효저항은 걸음 수가 $1$, $2$, $3$일 때 $\frac{7}{12}$, $\frac{9}{12}$, $\frac{10}{12}$입니다. 이웃을 두 번 거치면 $\frac{14}{12}$이므로 삼각부등식 $\frac{9}{12} \le \frac{14}{12}$이 넉넉하게 성립합니다. 이웃한 두 점의 유효저항 $\frac{7}{12}$은 둘을 잇는 저항 $1$보다 작습니다.
:::

:::example[삼각형에 점 하나를 매단 회로망에서 등호]
$V = \{1, 2, 3, 4\}$이고 $c(1, 2) = c(2, 3) = c(1, 3) = c(3, 4) = 1$이며 대칭이고 나머지는 $0$이라 합시다. $1$에서 $4$로 가려면 $3$을 지나야 하므로 $\operatorname{Reff}(1, 4) = \operatorname{Reff}(1, 3) + \operatorname{Reff}(3, 4) = \frac{2}{3} + 1 = \frac{5}{3}$입니다. $1$에서 $3$으로는 $2$를 지나지 않고 갈 수 있고, $\operatorname{Reff}(1, 2) + \operatorname{Reff}(2, 3) = \frac{4}{3}$은 $\operatorname{Reff}(1, 3) = \frac{2}{3}$보다 큽니다.
:::

:::counterexample[저항 $1/c$ 자체는 삼각부등식을 만족하지 않는 삼각형]
$V = \{1, 2, 3\}$이고 $c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이며 대칭이라 합시다. 저항은 차례로 $1$, $\frac{1}{2}$, $\frac{1}{3}$이고 $1 > \frac{1}{2} + \frac{1}{3}$이므로, 두 점에 저항을 대응시킨 것은 거리가 아닙니다. 유효저항은 $\operatorname{Reff}(1, 2) = \frac{5}{11}$, $\operatorname{Reff}(2, 3) = \frac{4}{11}$, $\operatorname{Reff}(1, 3) = \frac{3}{11}$이고 가장 큰 $\frac{5}{11}$도 나머지 둘의 합 $\frac{7}{11}$보다 작습니다.
:::

## 확인 질문

:::check[나무에서 유효저항은 무엇인가?]
변마다 전도도가 $1$인 유한한 나무에서는 두 점을 잇는 단순 경로가 하나뿐입니다. 이웃한 $x$, $y$에서는 $\varphi_{x,y}$가 변 $\{x, y\}$를 지웠을 때 $x$ 쪽에서 $1$, $y$ 쪽에서 $0$인 함수라 유효저항이 $1$입니다. (3)을 경로를 따라 되풀이해 쓰면 두 점 사이의 유효저항은 그 경로의 걸음 수입니다.
:::

:::check[점이 둘뿐인 회로망에서 (1)–(4)는 무엇을 말하는가?]
$V = \{a, b\}$이면 $\operatorname{Reff}(a, b) = \frac{1}{c(a, b)}$이고 (4)의 부등식은 등식입니다. 삼각부등식은 세 점 가운데 둘이 같을 때뿐이라 새로운 말이 없고, (3)은 서로 다른 세 점이 없어 따질 것이 없습니다.
:::

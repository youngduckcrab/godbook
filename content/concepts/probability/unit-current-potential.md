---
title: 단위 전류의 전위
title_en: The Potential of a Unit Current
aliases: [두 점 사이의 단위 전류, 전위의 상반성, 회로망 위의 푸아송 문제, unit current potential, unit current flow, reciprocity of potentials, Poisson problem on a network]
kind: definition
field: probability
msc: ["31C20", "94C05", "60J45"]
level: undergrad
summary: 유한한 연결 회로망의 두 점에서 하나로는 크기 1 인 전류가 나가고 다른 하나로는 들어오게 하는 전위가, 들어오는 점의 값을 0 으로 정하면 꼭 하나 있다는 것을 증명하고 이름을 붙인다. 출발점에서의 값이 유효저항이고, 전위들은 중간 점을 거쳐 더해지며, 두 쌍의 역할을 맞바꾸어도 전위차가 같다. 나가는 양을 점마다 정해 준 문제의 해를 모두 이 전위로 적는다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, voltage-and-expected-visits, energy-on-a-network, function, real-number-arithmetic, order-properties-of-reals, mathematical-induction, sum-over-a-finite-set]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.3 Probabilistic interpretation of current (p.39–40); 1.3.5 Currents minimize energy dissipation (p.49); 1.2.2, Exercise 1.2.1 (p.14); 1.3.4 (p.42)"
    checked: original
    note: "출처 p.40 은 전압 1 을 건 회로의 전류를 흘러드는 전류의 양으로 나누면 a 에서 b 로의 'unit current flow' 를 얻고 그 비례상수가 유효저항이라고 적으며, p.49 는 a 로 들어가는 전류가 1 이 되도록 v_a 를 맞춘 전류를 같은 이름으로 부른다. (1)의 (ii)에서 전압에 유효저항을 곱하는 것이 이것이고, (2)의 첫 식은 p.42 의 R_eff = v_a/i_a 를 i_a = 1 에 쓴 것이다. Exercise 1.2.1(p.14)은 조화함수의 일차결합이 조화함수라는 것을 'superposition principle' 이라 부른다. (4)는 이것을 나가는 양이 정해진 전위에 쓴 꼴이다. 출처의 전류는 a 와 b 가 서로 다를 때이고, 이 항목은 a = b 도 담는다. (4)–(6)의 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, 이웃, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $\operatorname{net}_\theta(x)$와 함수가 정하는 전류는 [[greens-identity-on-a-network|회로망의 부분합 공식]], 전압 $u_{a,b}$와 $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. $[x = a]$는 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]에서처럼 $x = a$이면 $1$, 아니면 $0$인 실수이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자.

**단위 전류의 전위.** $a, b \in V$라 하자. $a = b$여도 된다. 모든 $x \in V$에서
$$
\mathrm{L}_c \varphi(x) = [x = a] - [x = b]
$$
이고 $\varphi(b) = 0$인 함수 $\varphi : V \to \mathbb{R}$가 아래 (1)에 의해 꼭 하나 있다. 이 함수를 $a$**에서** $b$**로의 단위 전류의 전위**(potential of the unit current from $a$ to $b$)라 하고 $\varphi_{a,b}$로 쓴다. $\varphi_{a,b}$가 정하는 전류
$$
\begin{aligned}
&\theta_{a,b}(x, y) \\
&\quad = c(x, y)\bigl(\varphi_{a,b}(x) - \varphi_{a,b}(y)\bigr)
\end{aligned}
$$
는 아래 (3)에 의해 $a$에서 나가는 양이 $1$이고 $b$에서 나가는 양이 $-1$이며($a \ne b$일 때) 다른 점에서 나가는 양이 $0$이다. 이름은 여기에서 온다.

**같은 점 사이의 유효저항.** 유효 전도도와 유효저항에서 $\operatorname{Reff}(a, b)$는 서로 다른 두 점에만 정했다. 이제부터 유한한 연결 회로망의 모든 점 $a$에서 $\operatorname{Reff}(a, a) = 0$으로 둔다. $\operatorname{Ceff}(a, a)$는 정하지 않는다.

다음이 성립한다. 아래에서 $a$, $b$, $d$, $x$, $y$는 $V$의 점이고, 서로 같아도 된다.

1. (존재와 유일성)
   - (i) $g : V \to \mathbb{R}$이고 모든 $x \in V$에서 $\mathrm{L}_c g(x) = 0$이면 $g$는 상수함수이다. 따라서 $v, w : V \to \mathbb{R}$이고 $V$의 모든 점에서 $\mathrm{L}_c v = \mathrm{L}_c w$이면 $v - w$는 상수함수이다.
   - (ii) 위의 조건을 만족하는 함수 $\varphi_{a,b}$가 꼭 하나 있다. $a \ne b$이면 $\varphi_{a,b} = \operatorname{Reff}(a, b)\, u_{a,b}$이고, $a = b$이면 $\varphi_{a,b} = 0$이다.
   - (iii) $v : V \to \mathbb{R}$이고 모든 $x \in V$에서 $\mathrm{L}_c v(x) = [x = a] - [x = b]$이면, 모든 $x$에서 $v(x) = \varphi_{a,b}(x) + v(b)$이다. 특히 $v(a) - v(b) = \operatorname{Reff}(a, b)$이다.
2. (양 끝의 값과 범위) $\varphi_{a,b}(a) = \operatorname{Reff}(a, b)$이고 $\varphi_{a,b}(b) = 0$이다. 모든 $x$에서
   $$
   0 \le \varphi_{a,b}(x) \le \operatorname{Reff}(a, b)
   $$
   이다.
3. (나가는 양) $\theta_{a,b}$는 $(V, c)$ 위의 반대칭 함수이고, 모든 $x$에서 $\operatorname{net}_{\theta_{a,b}}(x) = [x = a] - [x = b]$이다. $a \ne b$이면 $\theta_{a,b}$는 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 (5)에서 $A = \{a\}$, $B = \{b\}$로 둔 단위 전류이다.
4. (중첩) 모든 $x$에서
   $$
   \begin{aligned}
   \varphi_{a,b}(x) &= \varphi_{a,d}(x) + \varphi_{d,b}(x) \\
   &\qquad - \varphi_{a,d}(b)
   \end{aligned}
   $$
   이다. 특히 $\varphi_{b,a}(x) = \operatorname{Reff}(a, b) - \varphi_{a,b}(x)$이고 $\operatorname{Reff}(b, a) = \operatorname{Reff}(a, b)$이다.
5. (상반성)
   $$
   \begin{aligned}
   &\varphi_{a,b}(x) - \varphi_{a,b}(y) \\
   &\quad = \varphi_{x,y}(a) - \varphi_{x,y}(b)
   \end{aligned}
   $$
   이다. 특히 $\varphi_{a,b}(x) = \varphi_{x,b}(a)$이다.
6. (푸아송 문제) $f : V \to \mathbb{R}$가 함수라 하자. $V$의 모든 점에서 $\mathrm{L}_c v = f$인 함수 $v : V \to \mathbb{R}$가 있는 것은 정확히 $\sum_{y \in V} f(y) = 0$일 때이다. $v$가 그런 함수이면 모든 $b$, $x$에서
   $$
   v(x) = v(b) + \sum_{y \in V} f(y)\, \varphi_{y,b}(x)
   $$
   이다.
:::

:::english
Networks $(V, c)$, neighbours and connected networks are as in the entry on networks and conductances, and $\mathrm{L}_c$ is as in the entry on harmonic functions on a network. The net flow $\operatorname{net}_\theta(x)$ and the current determined by a function are as in the entry on summation by parts on a network, and the voltage $u_{a,b}$ and $\operatorname{Reff}(a, b)$ are as in the entry on effective conductance and effective resistance. As in the entry on expected visits and voltage, $[x = a]$ is the real number $1$ if $x = a$ and $0$ otherwise. Sums over finite sets are as in the entry on sums over a finite set. Let $(V, c)$ be a connected network with $V$ finite.

**The potential of a unit current.** Let $a, b \in V$; the case $a = b$ is allowed. By (1) below there is exactly one function $\varphi : V \to \mathbb{R}$ with $\varphi(b) = 0$ and
$$
\mathrm{L}_c \varphi(x) = [x = a] - [x = b]
$$
for all $x \in V$. It is called the **potential of the unit current from $a$ to $b$** and written $\varphi_{a,b}$. The current determined by $\varphi_{a,b}$,
$$
\begin{aligned}
&\theta_{a,b}(x, y) \\
&\quad = c(x, y)\bigl(\varphi_{a,b}(x) - \varphi_{a,b}(y)\bigr),
\end{aligned}
$$
has, by (3) below and for $a \ne b$, net flow $1$ out of $a$, net flow $-1$ out of $b$ and net flow $0$ out of every other point. This is where the name comes from.

**Effective resistance from a point to itself.** In the entry on effective resistance, $\operatorname{Reff}(a, b)$ was defined only for two distinct points. From now on we put $\operatorname{Reff}(a, a) = 0$ for every point $a$ of a finite connected network. We do not define $\operatorname{Ceff}(a, a)$.

The following hold. Below, $a$, $b$, $d$, $x$, $y$ are points of $V$, not necessarily distinct.

1. (Existence and uniqueness)
   - (i) If $g : V \to \mathbb{R}$ and $\mathrm{L}_c g(x) = 0$ for all $x \in V$, then $g$ is constant. Hence if $v, w : V \to \mathbb{R}$ and $\mathrm{L}_c v = \mathrm{L}_c w$ at every point of $V$, then $v - w$ is constant.
   - (ii) There is exactly one function $\varphi_{a,b}$ satisfying the conditions above. If $a \ne b$, then $\varphi_{a,b} = \operatorname{Reff}(a, b)\, u_{a,b}$, and if $a = b$, then $\varphi_{a,b} = 0$.
   - (iii) If $v : V \to \mathbb{R}$ and $\mathrm{L}_c v(x) = [x = a] - [x = b]$ for all $x \in V$, then $v(x) = \varphi_{a,b}(x) + v(b)$ for all $x$. In particular $v(a) - v(b) = \operatorname{Reff}(a, b)$.
2. (Values at the ends and range) We have $\varphi_{a,b}(a) = \operatorname{Reff}(a, b)$ and $\varphi_{a,b}(b) = 0$. For all $x$
   $$
   0 \le \varphi_{a,b}(x) \le \operatorname{Reff}(a, b).
   $$
3. (Net flow) $\theta_{a,b}$ is an antisymmetric function on $(V, c)$ and $\operatorname{net}_{\theta_{a,b}}(x) = [x = a] - [x = b]$ for all $x$. If $a \ne b$, then $\theta_{a,b}$ is the unit current flow of (5) of the entry on the energy of functions and flows, with $A = \{a\}$ and $B = \{b\}$.
4. (Superposition) For all $x$
   $$
   \begin{aligned}
   \varphi_{a,b}(x) &= \varphi_{a,d}(x) + \varphi_{d,b}(x) \\
   &\qquad - \varphi_{a,d}(b).
   \end{aligned}
   $$
   In particular $\varphi_{b,a}(x) = \operatorname{Reff}(a, b) - \varphi_{a,b}(x)$ and $\operatorname{Reff}(b, a) = \operatorname{Reff}(a, b)$.
5. (Reciprocity)
   $$
   \begin{aligned}
   &\varphi_{a,b}(x) - \varphi_{a,b}(y) \\
   &\quad = \varphi_{x,y}(a) - \varphi_{x,y}(b).
   \end{aligned}
   $$
   In particular $\varphi_{a,b}(x) = \varphi_{x,b}(a)$.
6. (The Poisson problem) Let $f : V \to \mathbb{R}$ be a function. There is a function $v : V \to \mathbb{R}$ with $\mathrm{L}_c v = f$ at every point of $V$ exactly when $\sum_{y \in V} f(y) = 0$. If $v$ is such a function, then for all $b$, $x$
   $$
   v(x) = v(b) + \sum_{y \in V} f(y)\, \varphi_{y,b}(x).
   $$
:::

## 직관

앞에서는 두 점의 전위차를 $1$로 정해 놓고 흐르는 전류의 양을 재었습니다. 여기서는 거꾸로 합니다. $a$에 크기 $1$인 전류를 밀어 넣고 $b$에서 모두 빼내면서, 전위차가 얼마가 되는지를 봅니다. 그 전위차가 유효저항입니다. 전압의 그림을 유효저항만큼 늘린 것일 뿐이지만, 정해 놓은 것이 전위가 아니라 흐르는 양이어서 더하기에 좋습니다.

$a$에서 $d$로 $1$을 보내고 다시 $d$에서 $b$로 $1$을 보내면 $d$에서는 들어온 만큼 나가므로, 합치면 $a$에서 $b$로 $1$을 보낸 것과 같습니다. (4)는 이 말을 전위로 적은 것입니다. 전위는 어디를 $0$으로 정하느냐에 따라 상수만큼 달라지므로, $b$에서 $0$이 되도록 상수 하나를 빼 줍니다.

(5)는 전류를 보내는 두 점과 전위차를 재는 두 점을 맞바꾸어도 재는 값이 같다는 말입니다. 전도도가 $c(x, y) = c(y, x)$로 대칭이기 때문에 생기는 일입니다.

(6)은 점마다 밀어 넣을 양 $f(y)$를 마음대로 정한 경우입니다. 밀어 넣은 양을 모두 더해 $0$이 아니면 그런 전위는 없습니다. $0$이면 $y$마다 $f(y)$만큼을 $b$로 보내는 전류를 겹쳐 놓으면 되고, 이때 $b$에 모인 양이 저절로 $b$에서 정한 값과 맞습니다.

## 성질의 증명

:::idea
나가는 양이 모든 점에서 $0$인 전위는 이웃 사이의 차의 제곱을 더한 것이 $0$이므로 상수이다. 나머지는 양쪽의 $\mathrm{L}_c$를 견주어 이 유일성으로 얻고, 상반성은 부분합 공식의 대칭으로 얻는다.
:::

:::hint
(4)는 양변의 $\mathrm{L}_c$와 $b$에서의 값을 견줍니다. (5)는 부분합 공식의 대칭에 $\varphi_{x,y}$와 $\varphi_{a,b}$를 넣습니다.
:::

:::proof
$V$가 유한집합이므로 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (4)에 의해 그 (1)–(3)을 $K = V$로 $V$ 위의 모든 함수에 쓸 수 있다. $\mathrm{L}_c$가 선형이고 상수함수를 $0$으로 보낸다는 것은 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (2)이다.

**(1)의 증명.** (i) 부분합 공식의 (2)에서 $u = v = g$로 두면
$$
\begin{aligned}
&\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(V)} c(x, y)\bigl(g(x) - g(y)\bigr)^2 \\
&\quad = \sum_{x \in V} g(x)\, \mathrm{L}_c g(x) = 0
\end{aligned}
$$
이다. 왼쪽의 항은 모두 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 항마다 $0$이고, $c(x, y) > 0$이면 $g(x) = g(y)$이다. $x, y \in V$이면 $x$에서 $y$로 가는 $n$걸음 경로 $\omega$가 있는 $n$이 있고, $h$에 대한 귀납법으로 모든 $h$에서 $g(\omega(h)) = g(x)$이므로 $g(y) = g(x)$이다. 뒷말은 $g = v - w$에 쓴 것이다.

(ii) 조건을 만족하는 두 함수의 차는 (i)에 의해 상수이고 $b$에서 $0$이므로 $0$이다. 그러므로 많아야 하나이다. $a = b$이면 $0$인 함수가 조건을 만족한다. $a \ne b$라 하고 $u = u_{a,b}$로 쓴다. $V$가 유한집합이므로 $\{a\}$와 $\{b\}$는 가정 (F)를 만족한다. $\mathrm{L}_c u(a) = \operatorname{Ceff}(a, b)$는 유효 전도도의 정의이고, $\mathrm{L}_c u(b) = -\operatorname{Ceff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]]의 (3)이며, 다른 점에서는 $u$가 조화이므로 $\mathrm{L}_c u = 0$이다. 따라서 $\varphi = \operatorname{Reff}(a, b)\, u$이면 모든 $x$에서 $\mathrm{L}_c \varphi(x) = [x = a] - [x = b]$이고, $u(b) = 0$이므로 $\varphi(b) = 0$이다.

(iii) (i)에 의해 $v - \varphi_{a,b}$는 상수이고 $b$에서의 값이 $v(b)$이다. $x = a$로 두고 (2)의 첫 식을 쓰면 뒷말이 된다. (2)의 첫 식은 아래에서 (ii)만으로 증명한다.

**(2)의 증명.** $\varphi_{a,b}(b) = 0$은 정의이다. $a = b$이면 $\varphi_{a,b} = 0$이고 $\operatorname{Reff}(a, a) = 0$이다. $a \ne b$이면 $u_{a,b}(a) = 1$이고, 유효 전도도와 유효저항의 (1)에 의해 $0 \le u_{a,b} \le 1$이다. (1)의 (ii)의 식에 넣는다.

**(3)의 증명.** 함수가 정하는 전류는 반대칭 함수이고 나가는 양은 $\mathrm{L}_c \varphi_{a,b}(x)$이다. $a \ne b$이고 $u = u_{a,b}$이면 그 항목의 단위 전류의 $(x, y)$에서의 값은 $\operatorname{Reff}(a, b)\, c(x, y)(u(x) - u(y))$이고, (1)의 (ii)에 의해 이것은 모든 $(x, y) \in V \times V$에서 $\theta_{a,b}(x, y)$이다.

**(4)의 증명.** 오른쪽을 $w(x)$라 하자. $\mathrm{L}_c$의 선형성에 의해
$$
\begin{aligned}
&\mathrm{L}_c w(x) \\
&\ = [x = a] - [x = d] \\
&\qquad + [x = d] - [x = b] \\
&\ = [x = a] - [x = b]
\end{aligned}
$$
이고 $w(b) = \varphi_{a,d}(b) + 0 - \varphi_{a,d}(b) = 0$이다. (1)의 (ii)에 의해 $w = \varphi_{a,b}$이다. $a$, $b$, $d$를 차례로 $b$, $b$, $a$로 두면 $0 = \varphi_{b,a}(x) + \varphi_{a,b}(x) - \varphi_{b,a}(b)$이고, (2)에 의해 $\varphi_{b,a}(b) = \operatorname{Reff}(b, a)$이다. $x = a$에서 $0 = 0 + \operatorname{Reff}(a, b) - \operatorname{Reff}(b, a)$이므로 두 유효저항이 같고, 나머지 식이 따라 나온다.

**(5)의 증명.** 부분합 공식의 (3)에 의해
$$
\begin{aligned}
&\sum_{z \in V} \varphi_{x,y}(z)\, \mathrm{L}_c \varphi_{a,b}(z) \\
&\quad = \sum_{z \in V} \varphi_{a,b}(z)\, \mathrm{L}_c \varphi_{x,y}(z)
\end{aligned}
$$
이다. 왼쪽은 $\sum_{z} \varphi_{x,y}(z)\bigl([z = a] - [z = b]\bigr) = \varphi_{x,y}(a) - \varphi_{x,y}(b)$이고, 같은 까닭으로 오른쪽은 $\varphi_{a,b}(x) - \varphi_{a,b}(y)$이다. $y = b$로 두면 $\varphi_{a,b}(b) = \varphi_{x,b}(b) = 0$이므로 뒷말이 된다.

**(6)의 증명.** 그런 $v$가 있으면 부분합 공식의 (4)에 의해 $\sum_{y \in V} f(y) = \sum_{y \in V} \mathrm{L}_c v(y) = 0$이다. 거꾸로 $\sum_{y \in V} f(y) = 0$이라 하자. $V$는 공집합이 아니다. $b \in V$에 대하여 $w(x) = \sum_{y \in V} f(y)\, \varphi_{y,b}(x)$로 두면
$$
\begin{aligned}
&\mathrm{L}_c w(x) \\
&\ = \sum_{y \in V} f(y)\bigl([x = y] - [x = b]\bigr) \\
&\ = f(x) - [x = b] \sum_{y \in V} f(y) \\
&\ = f(x)
\end{aligned}
$$
이다. 첫 등호는 유한집합 위의 합의 (7)과 (4)의 (i)로 합의 순서를 바꾼 것이다. 그러므로 $w$가 그런 함수이다. $v$도 그런 함수이면 (1)의 (i)에 의해 $v - w$는 상수이고, $w(b) = 0$이므로 그 상수는 $v(b)$이다.
:::

## 예시와 반례

:::example[세 점이 한 줄로 이어진 회로망의 전위]
$V = \{1, 2, 3\}$이고 $c(1, 2) = c(2, 1) = 2$, $c(2, 3) = c(3, 2) = 1$이며 나머지는 $0$이라 합시다. $1$에서 $3$으로 전류 $1$을 보내면 두 자리를 차례로 지나므로 전위는 $\frac{1}{2}$만큼, 다시 $1$만큼 떨어집니다. 그래서 $\varphi_{1,3}$의 값은 $1$, $2$, $3$에서 차례로 $\frac{3}{2}$, $1$, $0$이고 $\operatorname{Reff}(1, 3) = \frac{3}{2}$입니다. $\varphi_{1,2}$의 값은 $\frac{1}{2}$, $0$, $0$이고 $\varphi_{2,3}$의 값은 $1$, $1$, $0$입니다. 둘을 더하면 $\varphi_{1,3}$이고, (4)에서 뺄 상수 $\varphi_{1,2}(3)$은 $0$입니다.
:::

:::example[삼각형에서 전류를 보내는 쌍과 재는 쌍을 맞바꾸기]
$V = \{1, 2, 3\}$이고 $c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이며 대칭이라 합시다. $\varphi_{1,2}$의 값은 $\frac{5}{11}$, $0$, $\frac{3}{11}$이고 $\varphi_{1,3}$의 값은 $\frac{3}{11}$, $\frac{1}{11}$, $0$입니다. $1$에서 $2$로 보내고 $1$과 $3$의 전위차를 재면 $\frac{5}{11} - \frac{3}{11} = \frac{2}{11}$이고, $1$에서 $3$으로 보내고 $1$과 $2$의 전위차를 재면 $\frac{3}{11} - \frac{1}{11} = \frac{2}{11}$로 같습니다.
:::

:::counterexample[이어지지 않은 두 조각 사이로는 보낼 수 없다]
$V = \{1, 2, 3, 4\}$이고 $c(1, 2) = c(3, 4) = 1$이며 대칭이고 나머지는 $0$이라 합시다. 연결 회로망이 아닙니다. 어떤 $v$를 잡아도 $\mathrm{L}_c v(1) + \mathrm{L}_c v(2) = 0$이므로, $1$에서 $1$이고 $3$에서 $-1$이며 다른 곳에서 $0$인 $\mathrm{L}_c v$는 없습니다. 유일성도 깨집니다. $1$, $2$에서 값이 $1$이고 $3$, $4$에서 값이 $0$인 함수는 상수가 아닌데 모든 점에서 $\mathrm{L}_c$가 $0$입니다.
:::

## 확인 질문

:::check[점이 하나뿐인 회로망에서 단위 전류의 전위는 무엇인가?]
$V = \{a\}$이면 $\varphi_{a,a}$ 하나뿐이고 값은 $0$입니다. 고리 $c(a, a) > 0$이 있지만 $\mathrm{L}_c$에는 나타나지 않습니다. (6)에서 $\sum f = 0$은 $f(a) = 0$이라는 말이고, 해는 상수함수 모두입니다.
:::

:::check[$a$ 와 $b$ 에서 전류를 $1$ 씩 밀어 넣고 $d$ 에서 $2$ 를 빼내는 전위는 어떻게 적는가?]
$f(x) = [x = a] + [x = b] - 2[x = d]$로 두면 합이 $0$이고, (6)에서 기준점을 $d$로 잡으면 $v = v(d) + \varphi_{a,d} + \varphi_{b,d}$입니다. $f(d)$가 곱해지는 $\varphi_{d,d}$는 $0$이라 나타나지 않습니다. $a = b$이거나 $a = d$여도 식은 그대로 맞습니다.
:::

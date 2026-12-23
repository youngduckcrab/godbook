---
title: 무한으로 벗어날 확률과 유효 전도도
title_en: Escape to Infinity and Effective Conductance
aliases: [무한과의 유효 전도도, 무한과의 유효저항, 무한으로 벗어날 확률, 되돌아옴의 전기적 판정, effective conductance to infinity, effective resistance to infinity, escape to infinity]
kind: theorem
field: probability
msc: ["60J45", "31C20", "60J10"]
level: undergrad
summary: 점이 무한히 많은 연결 회로망에서 점 o 와, o 를 품는 유한집합의 바깥 사이의 유효 전도도는 유한집합을 키우면 늘지 않으므로 극한이 있고, 그 극한은 유한집합을 키우는 방법에 따라 달라지지 않는다. 그 극한을 o 의 전도도의 합으로 나눈 것이 o 로 돌아오지 않을 확률이며, 되돌아오는 회로망인 것은 극한이 0 일 때라는 것을 증명한다.
requires: [weighted-network, path-space-of-a-network, hitting-probability-in-a-network, effective-conductance, escape-probability-and-effective-conductance, rayleigh-monotonicity, recurrent-network, renewal-equation-for-returns, sum-over-a-finite-set, series-indexed-from-zero, upper-bound-and-supremum, maximum-of-finite-set, limit-of-sum-and-product, limits-preserve-inequalities, monotone-convergence-theorem, squeeze-lemma, tail-of-a-sequence, well-ordering-principle, walk-on-an-interval, examples-of-networks]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.5 The escape probability as a limit of escape probabilities for finite graphs (p.68–69); 2.1.6 Electrical formulation of the type problem (p.69–70); 2.1.7 One Dimension is easy, but what about higher dimensions? (p.70–72), Exercise 2.1.4, 2.1.5 (p.72); 2.4.2 The type problem (p.102)"
    checked: original
    note: "출처 p.68–69 는 격자에서 원점과의 거리가 r 이하인 점들의 그래프 G^(r) 을 잡고, 원점으로 돌아오기 전에 거리 r 인 점에 닿을 확률 p_esc^(r) 이 r 이 커지면 줄며 그 극한이 원점으로 돌아오지 않을 확률이라고 한다. 이 등식의 증명은 그 자리에 적혀 있지 않다. (3)의 (i)이 그것을 부등식 두 개로 보인다. 출처의 G^(r) 은 거리 r 인 점에서 멈추고, 이 항목의 Ceff_r 은 거리가 r 보다 큰 점에서 멈추므로 번호가 하나 어긋난다. p.69–70 은 p_esc^(r) = 1/(2d R_eff^(r)) 과 원점에서 무한까지의 유효저항 R_eff = lim R_eff^(r) 에서 p_esc = 1/(2d R_eff) 을 얻고, recurrent 인 것은 무한까지의 저항이 무한대일 때라 한다. 이 항목은 무한대를 값으로 쓰지 않으려고 전도도의 극한이 0 인 것으로 적었다. p.102 는 같은 논법이 일반 무한 회로망에도 통한다고 적는다. (2)의 유한집합의 열은 출처의 거리로 정한 열을 넓힌 것이다. 예 '전도도가 모두 1 인 반직선'은 p.70 에서 무한한 한 줄의 저항이 무한대라고 말하는 것과 이어지고, 예 '전도도가 두 배씩 커지는 반직선'은 Exercise 2.1.5(p.72)의 저항이 1/2^n 인 직선의 오른쪽 절반이다. Exercise 2.1.4(p.72)는 거리 3 인 점들까지의 전압에서 R_eff^(3) 과 p_esc^(3) 을 구하는 문제로, (3)의 (i)의 가운데 수를 한 번 계산하는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 고리, $c_o$, $D_r(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, $p_n(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 가정 (F), $\operatorname{Ceff}$, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, $F_N(o)$, $F(o)$와 되돌아오는 회로망, 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이다. $0$부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이고, 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다.

$(V, c)$가 연결 회로망이고 **$V$가 무한집합**이며 $o \in V$라 하자. $D$가 $o \in D$인 $V$의 유한 부분집합이면 $V - D$는 무한집합이고, $(V, c)$, $\{o\}$, $V - D$는 (F)를 만족한다. 따라서 $\operatorname{Ceff}(\{o\}, V - D)$가 정해진다. $0$ 이상인 정수 $r$에 대하여 $D_r(o)$는 $o$를 품는 유한집합이다.
$$
\begin{aligned}
&\operatorname{Ceff}_r(o) \\
&\quad = \operatorname{Ceff}(\{o\}, V - D_r(o))
\end{aligned}
$$
로 쓴다. 아래 (1)에 의해 있는 극한
$$
\operatorname{Ceff}_\infty(o) = \lim_{r \to \infty} \operatorname{Ceff}_r(o)
$$
를 $o$와 **무한 사이의 유효 전도도**(effective conductance to infinity)라 한다. $\infty$는 기호의 일부이고 $V$의 점이 아니다. $\operatorname{Ceff}_\infty(o) > 0$이면
$$
\operatorname{Reff}_\infty(o) = \frac{1}{\operatorname{Ceff}_\infty(o)}
$$
로 쓰고 $o$와 **무한 사이의 유효저항**(effective resistance to infinity)이라 한다. $\operatorname{Ceff}_\infty(o) = 0$이면 이 기호를 쓰지 않는다. $V$가 유한집합이면 $D_r(o) = V$인 $r$이 있어 $V - D_r(o)$가 공집합이 되므로 이 수들을 정하지 않는다. 유한한 연결 회로망은 되돌아오는 회로망의 (4)에 의해 언제나 되돌아오는 회로망이다.

다음이 성립한다. 아래에서 $D$, $D'$은 $o$를 품는 $V$의 유한 부분집합이다.

1. (극한이 있다)
   - (i) $D \subseteq D'$이면
     $$
     \begin{aligned}
     &\operatorname{Ceff}(\{o\}, V - D') \\
     &\ \le \operatorname{Ceff}(\{o\}, V - D) \le c_o
     \end{aligned}
     $$
     이다. 특히 $0 < \operatorname{Ceff}_{r+1}(o) \le \operatorname{Ceff}_r(o)$이므로 $\operatorname{Ceff}_\infty(o)$가 있고 $0 \le \operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}_r(o) \le c_o$이다.
   - (ii) 모든 $D$에서 $\operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}(\{o\}, V - D)$이다. 곧 $\operatorname{Ceff}_\infty(o)$는 $o$를 품는 유한 부분집합 $D$ 전체에서 얻은 수 $\operatorname{Ceff}(\{o\}, V - D)$의 집합의 하한이다.
2. (유한집합을 키우는 방법에 따르지 않는다) $0$ 이상인 정수 $n$마다 $V$의 유한 부분집합 $D_n$이 정해져 있고, $o \in D_0$이며 모든 $n$에서 $D_n \subseteq D_{n+1}$이고, 모든 $x \in V$에 대하여 $x \in D_n$인 $n$이 있다고 하자. 그러면
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \operatorname{Ceff}(\{o\}, V - D_n) \\
   &\quad = \operatorname{Ceff}_\infty(o)
   \end{aligned}
   $$
   이다.
3. (돌아오지 않을 확률)
   - (i) 모든 $D$에서 $1 - \dfrac{\operatorname{Ceff}(\{o\}, V - D)}{c_o} \le F(o)$이고, $0$ 이상인 모든 정수 $r$에서
     $$
     \begin{aligned}
     F_{r+1}(o) &\le 1 - \frac{\operatorname{Ceff}_r(o)}{c_o} \\
     &\le F(o)
     \end{aligned}
     $$
     이다.
   - (ii)
     $$
     1 - F(o) = \frac{\operatorname{Ceff}_\infty(o)}{c_o}
     $$
     이다. $1 - F(o)$를 $o$에서 **무한으로 벗어날 확률**이라고도 한다. 이것은 $N$걸음 안에 $o$로 돌아오지 않을 확률 $1 - F_N(o)$의 극한이다.
   - (iii) 다음 넷은 서로 동치이다: $(V, c)$가 되돌아오는 회로망이다. 모든 $x \in V$에서 $\operatorname{Ceff}_\infty(x) = 0$이다. $\operatorname{Ceff}_\infty(o) = 0$이다. 모든 실수 $M$에 대하여 $\operatorname{Reff}(\{o\}, V - D) \ge M$인 $D$가 있다.
4. (되돌아오지 않을 때) $(V, c)$가 되돌아오지 않는 회로망이면 모든 $x \in V$에서 $\operatorname{Ceff}_\infty(x) > 0$이고, 모든 $D$에서 $\operatorname{Reff}(\{o\}, V - D) \le \operatorname{Reff}_\infty(o)$이다. (2)의 유한집합의 열에서 $\lim_{n \to \infty} \operatorname{Reff}(\{o\}, V - D_n) = \operatorname{Reff}_\infty(o)$이다. 또
   $$
   \begin{gathered}
   1 - F(o) = \frac{1}{c_o \operatorname{Reff}_\infty(o)}, \\
   \sum_{n=0}^{\infty} p_n(o, o) = c_o \operatorname{Reff}_\infty(o)
   \end{gathered}
   $$
   이다.
5. (고리, 상수배, 이름)
   - (i) $c'(x, y) = c(x, y)$ ($x \ne y$)이고 $c'(x, x) \ge 0$인 함수 $c' : V \times V \to \mathbb{R}$에 대하여 $(V, c')$은 연결 회로망이고 $\operatorname{Ceff}_\infty(o)$는 $(V, c)$에서와 같다. 따라서 고리를 더하거나 빼도 되돌아오는 회로망인지는 바뀌지 않는다.
   - (ii) $\kappa$가 양의 실수이면 $(V, \kappa c)$에서 $o$와 무한 사이의 유효 전도도는 $\kappa \operatorname{Ceff}_\infty(o)$이다.
   - (iii) $\varphi : V \to V'$과 $(V', c')$이 회로망과 전도도의 (6)의 것이면 $(V', c')$에서 $\varphi(o)$와 무한 사이의 유효 전도도는 $\operatorname{Ceff}_\infty(o)$이다.
:::

:::english
Networks, connected networks, loops, $c_o$ and $D_r(o)$ are those of the entry on networks and conductances, and $p_n(x, y)$ is that of the entry on walks and path spaces on a network. Assumption (F), $\operatorname{Ceff}$ and $\operatorname{Reff}$ are those of the entry on effective conductance and effective resistance, and $F_N(o)$, $F(o)$, recurrent networks and transient networks are those of the entry on recurrent networks. Limits of real sequences indexed from $0$ are those of the entry on the first exit point and the Dirichlet problem, and series are those of the entry on sums of sequences indexed from $0$.

Let $(V, c)$ be a connected network with **$V$ infinite**, and let $o \in V$. If $D$ is a finite subset of $V$ with $o \in D$, then $V - D$ is infinite and $(V, c)$, $\{o\}$, $V - D$ satisfy (F), so $\operatorname{Ceff}(\{o\}, V - D)$ is defined. For an integer $r \ge 0$ the set $D_r(o)$ is a finite set containing $o$; write
$$
\begin{aligned}
&\operatorname{Ceff}_r(o) \\
&\quad = \operatorname{Ceff}(\{o\}, V - D_r(o)).
\end{aligned}
$$
The limit
$$
\operatorname{Ceff}_\infty(o) = \lim_{r \to \infty} \operatorname{Ceff}_r(o),
$$
which exists by (1), is called the **effective conductance between $o$ and infinity**. The symbol $\infty$ is part of the notation, not a point of $V$. If $\operatorname{Ceff}_\infty(o) > 0$, write
$$
\operatorname{Reff}_\infty(o) = \frac{1}{\operatorname{Ceff}_\infty(o)}
$$
and call it the **effective resistance between $o$ and infinity**. If $\operatorname{Ceff}_\infty(o) = 0$, this symbol is not used. If $V$ is finite, then $D_r(o) = V$ for some $r$ and $V - D_r(o)$ is empty, so these numbers are not defined; a finite connected network is always recurrent by (4) of the entry on recurrent networks.

The following hold. Below, $D$ and $D'$ are finite subsets of $V$ containing $o$.

1. (The limit exists)
   - (i) If $D \subseteq D'$, then
     $$
     \begin{aligned}
     &\operatorname{Ceff}(\{o\}, V - D') \\
     &\ \le \operatorname{Ceff}(\{o\}, V - D) \le c_o.
     \end{aligned}
     $$
     In particular $0 < \operatorname{Ceff}_{r+1}(o) \le \operatorname{Ceff}_r(o)$, so $\operatorname{Ceff}_\infty(o)$ exists and $0 \le \operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}_r(o) \le c_o$.
   - (ii) For every $D$, $\operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}(\{o\}, V - D)$. That is, $\operatorname{Ceff}_\infty(o)$ is the infimum of the set of the numbers $\operatorname{Ceff}(\{o\}, V - D)$ over all finite subsets $D$ containing $o$.
2. (Independence of the exhaustion) For each integer $n \ge 0$ let $D_n$ be a finite subset of $V$ such that $o \in D_0$, $D_n \subseteq D_{n+1}$ for all $n$, and every $x \in V$ lies in some $D_n$. Then
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \operatorname{Ceff}(\{o\}, V - D_n) \\
   &\quad = \operatorname{Ceff}_\infty(o).
   \end{aligned}
   $$
3. (The probability of not returning)
   - (i) For every $D$, $1 - \dfrac{\operatorname{Ceff}(\{o\}, V - D)}{c_o} \le F(o)$, and for every integer $r \ge 0$
     $$
     \begin{aligned}
     F_{r+1}(o) &\le 1 - \frac{\operatorname{Ceff}_r(o)}{c_o} \\
     &\le F(o).
     \end{aligned}
     $$
   - (ii)
     $$
     1 - F(o) = \frac{\operatorname{Ceff}_\infty(o)}{c_o}.
     $$
     The number $1 - F(o)$ is also called the probability of **escaping from $o$ to infinity**. It is the limit of the probability $1 - F_N(o)$ of not returning to $o$ within $N$ steps.
   - (iii) The following four are equivalent: $(V, c)$ is a recurrent network; $\operatorname{Ceff}_\infty(x) = 0$ for every $x \in V$; $\operatorname{Ceff}_\infty(o) = 0$; for every real $M$ there is $D$ with $\operatorname{Reff}(\{o\}, V - D) \ge M$.
4. (The transient case) If $(V, c)$ is a transient network, then $\operatorname{Ceff}_\infty(x) > 0$ for every $x \in V$, and $\operatorname{Reff}(\{o\}, V - D) \le \operatorname{Reff}_\infty(o)$ for every $D$. For a sequence of finite sets as in (2), $\lim_{n \to \infty} \operatorname{Reff}(\{o\}, V - D_n) = \operatorname{Reff}_\infty(o)$. Moreover
   $$
   \begin{gathered}
   1 - F(o) = \frac{1}{c_o \operatorname{Reff}_\infty(o)}, \\
   \sum_{n=0}^{\infty} p_n(o, o) = c_o \operatorname{Reff}_\infty(o).
   \end{gathered}
   $$
5. (Loops, scaling, renaming)
   - (i) If $c' : V \times V \to \mathbb{R}$ satisfies $c'(x, y) = c(x, y)$ for $x \ne y$ and $c'(x, x) \ge 0$, then $(V, c')$ is a connected network and $\operatorname{Ceff}_\infty(o)$ is the same as in $(V, c)$. Hence adding or removing loops does not change whether the network is recurrent.
   - (ii) If $\kappa$ is a positive real, the effective conductance between $o$ and infinity in $(V, \kappa c)$ is $\kappa \operatorname{Ceff}_\infty(o)$.
   - (iii) If $\varphi : V \to V'$ and $(V', c')$ are as in (6) of the entry on networks and conductances, the effective conductance between $\varphi(o)$ and infinity in $(V', c')$ is $\operatorname{Ceff}_\infty(o)$.
:::

## 직관

$o$를 품는 커다란 유한집합 $D$를 잡고 그 바깥을 모두 전위 $0$으로 묶습니다. $o$에 전위 $1$을 걸면 전류가 흐르는데, 그 양을 $c_o$로 나눈 것이 $o$로 돌아오기 전에 $D$를 벗어날 확률입니다. $D$를 키우면 전위 $0$인 곳이 멀어져 전류가 줄거나 그대로입니다. 줄기만 하고 음수가 되지 않으니 어떤 값으로 다가갑니다.

이 극한이 정말 "돌아오지 않을 확률"인지는 따로 보아야 합니다. $D$를 벗어난 걷기도 나중에 돌아올 수 있기 때문입니다. (3)의 (i)은 두 쪽에서 누릅니다. $D$를 벗어나기 전에 돌아온 걷기는 어쨌든 돌아온 것이므로 그 확률은 $F(o)$ 이하입니다. 거꾸로 $r + 1$걸음 안에 돌아왔다면 그동안 거리 $r$보다 멀리 가지 못했으므로 $D_r(o)$를 벗어나기 전에 돌아온 것입니다. $r$을 키우면 두 쪽이 만납니다.

(2)는 유한집합을 어떤 모양으로 키워도 된다는 뜻입니다. 격자라면 마름모꼴로 키우든 정사각형으로 키우든 같은 수가 나옵니다. 계산하기 편한 모양을 골라 쓸 수 있습니다.

## 증명

:::idea
유한집합을 키우면 $o$와 바깥 사이의 유효 전도도가 줄어든다는 단조성으로 극한을 얻는다. 거리 $r$ 안에서 재는 돌아올 확률을 $B$를 보지 않는 돌아올 확률 $F_N(o)$과 양쪽에서 견준다.
:::

:::hint
$D \subseteq D'$이면 $V - D' \subseteq V - D$입니다. [[rayleigh-monotonicity|레일리의 단조성]]의 (3)을 $\{o\}$와 이 두 집합에 써 봅니다.
:::

:::hint
$B = V - D_r(o)$로 두고 [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (6)을 $N = r + 1$에 써 봅니다. $B$는 $D_{N-1}(o)$와 만나지 않습니다.
:::

:::proof
**(F)를 만족한다는 것.** $V$가 무한집합이고 $D$가 유한집합이므로 $V - D$는 무한집합이다. $\{o\}$와 $V - D$는 공집합이 아니고 서로소이며, $\{o\}$와 $V - (\{o\} \cup (V - D)) = D - \{o\}$는 유한집합이다. $D_r(o)$가 유한집합이고 $o$를 품는다는 것은 회로망과 전도도의 (2)의 (iii)이다.

**(1)의 증명.** (i) $V - D' \subseteq V - D$이고 $\{o\} \cap (V - D) = \emptyset$이므로 레일리의 단조성의 (3)을 $A = A' = \{o\}$, $B = V - D'$, $B' = V - D$로 쓰면 왼쪽 부등식이다. 오른쪽은 벗어날 확률과 유효 전도도의 (2)이다. $D_r(o) \subseteq D_{r+1}(o)$이고 유효 전도도는 양수이므로 $(\operatorname{Ceff}_r(o))_{r \ge 0}$은 양수인 항의 단조감소인 수열이다. [[monotone-convergence-theorem]]의 (2)에 의해 극한이 있고 모든 항 이하이며, [[limits-preserve-inequalities]]의 (3)에 의해 $0$ 이상이다.

(ii) 회로망과 전도도의 (3)에 의해 $D \subseteq D_r(o)$인 $r$이 있다. (i)에 의해 $\operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}_r(o) \le \operatorname{Ceff}(\{o\}, V - D)$이다. 따라서 $\operatorname{Ceff}_\infty(o)$는 그 집합의 하계이다. $b$가 하계이면 모든 $r$에서 $b \le \operatorname{Ceff}_r(o)$이므로 $b \le \operatorname{Ceff}_\infty(o)$이다. 곧 하한이다([[upper-bound-and-supremum|상계와 상한]]의 정의).

**(2)의 증명.** $r$이 $0$ 이상인 정수라 하자. $x \in D_r(o)$마다 $x \in D_n$인 가장 작은 $n$을 $n(x)$라 하고([[well-ordering-principle|정렬 원리]]의 (3)), 유한집합 $\{n(x) : x \in D_r(o)\}$의 최댓값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1))을 $K$라 하자. $n \ge K$이면 $D_r(o) \subseteq D_n$이므로 (1)에 의해
$$
\begin{aligned}
&\operatorname{Ceff}_\infty(o) \\
&\quad \le \operatorname{Ceff}(\{o\}, V - D_n) \\
&\quad \le \operatorname{Ceff}_r(o)
\end{aligned}
$$
이다. $\varepsilon > 0$이면 $\operatorname{Ceff}_r(o) < \operatorname{Ceff}_\infty(o) + \varepsilon$인 $r$이 있고, 그 $r$의 $K$ 이상인 모든 $n$에서 $\operatorname{Ceff}(\{o\}, V - D_n)$과 $\operatorname{Ceff}_\infty(o)$의 차가 $\varepsilon$보다 작다.

**(3)의 증명.** (i) $B = V - D$라 하자. 벗어날 확률과 유효 전도도의 (6)에 의해 모든 자연수 $N$에서 $\operatorname{ret}_N(o, B) \le F_N(o) \le F(o)$이다. $N$을 키우면 $\operatorname{ret}(o, B) \le F(o)$이다. 같은 항목의 (2)와 (3)에 의해
$$
\operatorname{ret}(o, B) = 1 - \frac{\operatorname{Ceff}(\{o\}, B)}{c_o}
$$
이므로 첫 부등식을 얻는다. $D = D_r(o)$라 하고 $N = r + 1$로 두자. $B \cap D_{N-1}(o) = \emptyset$이므로 (6)의 등호가 성립하여 $F_{r+1}(o) = \operatorname{ret}_{r+1}(o, B)$이고, (3)에 의해 이것은 $1 - \operatorname{esc}(o, B) = 1 - \frac{\operatorname{Ceff}_r(o)}{c_o}$ 이하이다.

(ii) (i)의 둘째 식에서 $r$을 키운다. 왼쪽은 [[tail-of-a-sequence]]의 (2)에 의해 $F(o)$로 수렴하고 오른쪽은 $F(o)$이므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 가운데도 $F(o)$로 수렴한다. [[limit-of-sum-and-product]]의 (5)에 의해 가운데의 극한은 $1 - \frac{\operatorname{Ceff}_\infty(o)}{c_o}$이다. $1 - F_N(o)$의 극한이 $1 - F(o)$인 것도 같은 (5)이다.

(iii) (ii)에 의해 각 $x \in V$에서 $\operatorname{Ceff}_\infty(x) = 0$인 것은 정확히 $F(x) = 1$일 때이다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)의 (i)에 의해 이것은 정확히 $(V, c)$가 되돌아오는 회로망일 때이고 $x$에 따라 달라지지 않는다. 앞의 셋이 동치이다. $\operatorname{Ceff}_\infty(o) = 0$이고 $M$이 실수라 하자. $M \le 0$이면 유효저항이 양수이므로 $D = \{o\}$로 충분하다. $M > 0$이면 $\operatorname{Ceff}_r(o) \le \frac{1}{M}$인 $r$이 있고 $D = D_r(o)$에서 $\operatorname{Reff}(\{o\}, V - D) \ge M$이다. 거꾸로 넷째를 가정하면 모든 양의 실수 $M$에 대하여 $\operatorname{Ceff}(\{o\}, V - D) \le \frac{1}{M}$인 $D$가 있으므로 (1)의 (ii)에 의해 $0 \le \operatorname{Ceff}_\infty(o) \le \frac{1}{M}$이고, 따라서 $\operatorname{Ceff}_\infty(o) = 0$이다.

**(4)의 증명.** (3)의 (iii)에 의해 어느 점 $x$에서도 $\operatorname{Ceff}_\infty(x) \ne 0$이고, 이 수는 $0$ 이상이므로 양수이다. (1)의 (ii)에서 역수를 잡으면 유효저항의 부등식을 얻는다. 유효저항의 극한은 (2)와 [[limit-of-sum-and-product]]의 (4)이다. 첫 등식은 (3)의 (ii)이다. $F(o) < 1$이므로 돌아올 확률의 갱신 등식의 (3)에 의해 급수의 합은 $\frac{1}{1 - F(o)} = c_o \operatorname{Reff}_\infty(o)$이다.

**(5)의 증명.** (i) 유효 전도도와 유효저항의 (5)의 (i)에 의해 $(V, c')$은 연결 회로망이고, 모든 $D$에서 $\operatorname{Ceff}(\{o\}, V - D)$는 두 회로망에서 같다. (1)의 (ii)에 의해 하한도 같다. 둘째 문장은 (3)의 (iii)이다. (ii) 같은 항목의 (6)에 의해 모든 $r$에서 $\operatorname{Ceff}_r(o)$가 $\kappa$배가 된다. $D_r(o)$는 바뀌지 않는다. (iii) 회로망과 전도도의 (6)에 의해 $n$걸음 경로가 $n$걸음 경로로 옮겨지므로 $(V', c')$의 $D_r(\varphi(o))$는 $\varphi(D_r(o))$이다. 유효 전도도와 유효저항의 (7)에 의해 모든 $r$에서 $\operatorname{Ceff}_r$가 같다.
:::

## 예시와 반례

:::example[전도도가 모두 1 인 반직선]
$0$ 이상인 정수 전체에서 $c(k, k + 1) = 1$이라 합시다. $D_r(0) = \{0, \dots, r\}$이고, [[walk-on-an-interval|구간 위의 걷기]]의 (2)를 $M = r + 1$에 쓰면 전압은 $u(k) = 1 - \frac{k}{r + 1}$ ($0 \le k \le r + 1$)입니다. $0$에서 나가는 전류는 $u(0) - u(1)$이므로 $\operatorname{Ceff}_r(0) = \frac{1}{r + 1}$이고 $\operatorname{Ceff}_\infty(0) = 0$입니다. 되돌아오는 회로망입니다.
:::

:::example[전도도가 두 배씩 커지는 반직선]
$c(k, k + 1) = 2^k$이면 같은 계산에서 $\operatorname{Reff}(\{0\}, V - D_r(0)) = \sum_{k=0}^{r} 2^{-k} = 2 - 2^{-r}$입니다. $\operatorname{Reff}_\infty(0) = 2$이고 $c_0 = 1$이므로 $1 - F(0) = \frac{1}{2}$, $\sum_{n=0}^{\infty} p_n(0, 0) = 2$입니다. (3)의 (i)을 $r = 3$에서 보면 $F_4(0) = \frac{1}{3} + \frac{2}{27} = \frac{11}{27}$이고 $1 - \operatorname{Ceff}_3(0) = 1 - \frac{8}{15} = \frac{7}{15}$이므로 $\frac{11}{27} \le \frac{7}{15} \le \frac{1}{2}$입니다.
:::

:::example[출발점에 따라 다른 유효저항]
같은 회로망에서 $o = 1$로 잡읍시다. $D = \{0, \dots, m\}$ ($m \ge 1$)이면 점 $0$은 $1$에만 이어져 있어 전위가 $1$이고, 전류는 오른쪽으로만 흐릅니다. $\operatorname{Reff}(\{1\}, V - D) = \sum_{k=1}^{m} 2^{-k} = 1 - 2^{-m}$이므로 $\operatorname{Reff}_\infty(1) = 1$입니다. $c_1 = 3$이므로 $1 - F(1) = \frac{1}{3}$입니다. 되돌아오는지는 점에 따라 달라지지 않지만 $\operatorname{Ceff}_\infty$와 돌아올 확률의 값은 달라집니다.
:::

:::counterexample[합집합이 V 가 아닌 유한집합의 열]
$V = \mathbb{Z}$이고 이웃한 두 정수 사이의 전도도가 모두 $1$이라 합시다. $D_n = \{0, \dots, n\}$은 (2)의 조건 가운데 모든 점을 품게 된다는 것만 어깁니다. $0$에서 왼쪽으로는 곧바로 $-1$에 닿고 오른쪽으로는 $n + 1$걸음을 가야 하므로 $\operatorname{Ceff}(\{0\}, V - D_n) = 1 + \frac{1}{n + 1}$이고, 극한은 $1$입니다. 그러나 $\{-r, \dots, r\}$로 재면 $\operatorname{Ceff}_r(0) = \frac{2}{r + 1}$이므로 $\operatorname{Ceff}_\infty(0) = 0$입니다.
:::

## 확인 질문

:::check[(3)의 (i)에서 $r = 0$ 이면 무엇을 말하는가?]
$D_0(o) = \{o\}$이고 바깥이 모두 전위 $0$이므로 $\operatorname{Ceff}_0(o) = c_o - c(o, o)$입니다. 가운데 수는 $\frac{c(o, o)}{c_o} = p(o, o)$이고 이것은 $F_1(o)$와 같습니다. 한 걸음 만에 돌아오는 길은 고리뿐입니다. 고리가 없으면 $0 \le 0 \le F(o)$입니다.
:::

:::check[$o$ 에 전도도 $s > 0$ 인 고리를 달면 $\operatorname{Ceff}_\infty(o)$ 와 $F(o)$ 는 어떻게 되는가?]
$\operatorname{Ceff}_\infty(o)$는 (5)에 의해 그대로이고 $c_o$만 $c_o + s$가 됩니다. 그래서 $1 - F(o) = \frac{\operatorname{Ceff}_\infty(o)}{c_o + s}$입니다. 되돌아오지 않는 회로망이면 $F(o)$가 커지지만 $1$이 되지는 않고, 되돌아오는 회로망이면 $F(o) = 1$ 그대로입니다.
:::

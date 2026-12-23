---
title: 벗어날 확률과 유효 전도도
title_en: Escape Probability and Effective Conductance
aliases: [벗어날 확률, 탈출 확률, 회로망의 탈출 확률, escape probability, escape probability and effective conductance]
kind: theorem
field: probability
msc: ["60J45", "31C20", "60J10"]
level: undergrad
summary: 점 a 에서 출발한 걷기가 a 로 돌아오기 전에 집합 B 에 닿을 확률의 극한은 a 와 B 사이의 유효 전도도를 a 의 전도도의 합으로 나눈 것이라는 것을 증명한다. 먼저 a 로 돌아올 확률은 1 에서 그것을 뺀 값이고, 유한한 회로망에서는 두 점 사이의 벗어날 확률이 방향을 바꾸어도 점의 전도도를 곱하면 같다.
requires: [weighted-network, path-space-of-a-network, harmonic-function-on-a-network, hitting-probability-in-a-network, effective-conductance, function, set-operations, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, sequence, limit-of-sequence, tail-of-a-sequence, limit-of-sum-and-product, limits-preserve-inequalities, monotone-convergence-theorem]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability (p.42), 정육면체의 계산 (p.46), Exercise 1.3.7 (p.46); 1.4.2 (p.55–56), Exercise 1.4.4 (p.60); 2.1.5 (p.68–69)"
    checked: original
    note: "출처 p.42 는 a 와 b 사이에 전압 1 을 걸었을 때 흘러드는 전류 i_a 를 C_a(1 − Σ P_ay v_y) 로 적고 괄호 안이 a 에서 출발해 a 로 돌아오기 전에 b 에 닿을 확률 p_esc 라는 것에서 C_eff = C_a p_esc 를 얻는다. (2)의 증명은 이 계산이고, 언젠가라는 말을 N 걸음 안의 확률의 극한으로 바꾸고 b 하나 대신 집합 B 로 적었다. 1.4.2(p.55–56)는 b 보다 a 에 먼저 닿을 확률 v_x 로 p_esc = 1 − Σ P_ax v_x 를 적는데, (3)과 (4)의 끝 식을 합친 것이다. p.46 은 정육면체의 이웃한 두 점에서 p_esc = 4/7 을 얻고, Exercise 1.3.7(p.46)은 한 면에서 마주 보는 점까지의 같은 확률을 묻는다. 2.1.5(p.68–69)는 격자의 원점에서 거리 r 인 점들에 원점으로 돌아오기 전에 닿을 확률을 쓴다. Exercise 1.4.4(p.60)는 C_a p_esc 는 a 에 붙은 전도도가 커지면 커지지만 p_esc 자체는 줄 수도 있다는 예를 묻는데, 반례의 고리를 단 회로망이 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(x)$, $c_x$, $D_r(a)$는 [[weighted-network|회로망과 전도도]], 경로 공간 $\operatorname{Pa}_N(x)$, 확률 $\mathrm{P}^x_N$, $p(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 가정 (F), 전압 $u_{A,B}$, 유효 전도도 $\operatorname{Ceff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, 0부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다.

$a \in V$이고 $(V, c)$, $\{a\}$, $B$가 (F)를 만족한다고 하자. $D = V - (\{a\} \cup B)$는 유한집합이다. $V$는 무한집합이어도 된다. $0$ 이상인 정수 $N$에 대하여

- $\omega(t) \in B$이고 $1 \le j < t$인 모든 $j$에서 $\omega(j) \in D$인 $1 \le t \le N$이 있는 $\omega \in \operatorname{Pa}_N(a)$ 전체의 집합의 확률을 $\operatorname{esc}_N(a, B)$,
- $\omega(t) = a$이고 $1 \le j < t$인 모든 $j$에서 $\omega(j) \in D$인 $1 \le t \le N$이 있는 $\omega \in \operatorname{Pa}_N(a)$ 전체의 집합의 확률을 $\operatorname{ret}_N(a, B)$

로 쓴다. 확률은 모두 $\mathrm{P}^a_N$이다. 곧 $\operatorname{esc}_N(a, B)$는 $N$걸음 안에, $a$로 돌아오기 전에 $B$에 닿을 확률이고, $\operatorname{ret}_N(a, B)$는 $N$걸음 안에, $B$에 닿기 전에 $a$로 돌아올 확률이다. 시각 $0$에 $a$에 있는 것은 돌아온 것으로 세지 않고, $a$의 고리를 따라 한 걸음에 $a$로 오는 것은 돌아온 것으로 센다. 다음이 성립한다.

1. ($N$걸음 안의 확률)
   - (i) $\operatorname{esc}_0(a, B) = \operatorname{ret}_0(a, B) = 0$이다. $N \ge 0$이면 $\operatorname{esc}_N(a, B) \le \operatorname{esc}_{N+1}(a, B)$, $\operatorname{ret}_N(a, B) \le \operatorname{ret}_{N+1}(a, B)$이고 $\operatorname{esc}_N(a, B) + \operatorname{ret}_N(a, B) \le 1$이다.
   - (ii) 두 수열은 수렴한다. 그 극한
     $$
     \begin{aligned}
     &\operatorname{esc}(a, B) \\
     &\quad = \lim_{N \to \infty} \operatorname{esc}_N(a, B), \\
     &\operatorname{ret}(a, B) \\
     &\quad = \lim_{N \to \infty} \operatorname{ret}_N(a, B)
     \end{aligned}
     $$
     를 $a$에서 $B$로 **벗어날 확률**(escape probability)과 $B$에 닿기 전에 $a$로 **돌아올 확률**이라 한다. 모든 $N$에서 $\operatorname{esc}_N(a, B) \le \operatorname{esc}(a, B)$이고 $\operatorname{ret}_N(a, B) \le \operatorname{ret}(a, B)$이다.
2. (벗어날 확률)
   $$
   \operatorname{esc}(a, B) = \frac{\operatorname{Ceff}(\{a\}, B)}{c_a}
   $$
   이다. 특히 $0 < \operatorname{esc}(a, B) \le 1$이고 $\operatorname{Ceff}(\{a\}, B) \le c_a$이다.
3. (돌아올 확률) $\operatorname{ret}(a, B) = 1 - \operatorname{esc}(a, B)$이고 $0 \le \operatorname{ret}(a, B) < 1$이다. 따라서 모든 $N$에서 $\operatorname{ret}_N(a, B) \le 1 - \operatorname{esc}(a, B)$이다.
4. (전압) $x \in V$에서 $u_{\{a\},B}(x)$는 $x$에서 출발한 걷기가 $D$를 처음 벗어난 점이 $a$일 확률 $h^D_{\{a\}}(x)$이다. 곧 $B$보다 $a$에 먼저 닿을 확률이다. 또
   $$
   \begin{aligned}
   &\operatorname{ret}(a, B) \\
   &\quad = \sum_{y \in \operatorname{nb}(a)} p(a, y)\, u_{\{a\},B}(y)
   \end{aligned}
   $$
   이다.
5. (방향 바꾸기) $V$가 유한집합이고 $b \in V$, $b \ne a$이면
   $$
   c_a \operatorname{esc}(a, \{b\}) = c_b \operatorname{esc}(b, \{a\})
   $$
   이다.
6. ($B$를 보지 않고 돌아올 확률과의 비교) $N \ge 1$이고 $F$가 $\omega(t) = a$인 $1 \le t \le N$이 있는 $\omega \in \operatorname{Pa}_N(a)$ 전체의 집합이면 $\operatorname{ret}_N(a, B) \le \mathrm{P}^a_N(F)$이다. $B \cap D_{N-1}(a) = \emptyset$이면 등호가 성립한다.
:::

:::english
Networks, $\operatorname{nb}(x)$, $c_x$ and $D_r(a)$ are as in the entry on networks and conductances; the path space $\operatorname{Pa}_N(x)$, the probability $\mathrm{P}^x_N$ and $p(x, y)$ are as in the entry on random walk on a network and its path spaces. Assumption (F), the voltage $u_{A,B}$ and the effective conductance $\operatorname{Ceff}$ are as in the entry on effective conductance and effective resistance, and limits of real sequences indexed from $0$ are as in the entry on exit probabilities and the Dirichlet problem on a network.

Let $a \in V$ and suppose that $(V, c)$, $\{a\}$, $B$ satisfy (F). The set $D = V - (\{a\} \cup B)$ is finite. The set $V$ may be infinite. For a nonnegative integer $N$ write

- $\operatorname{esc}_N(a, B)$ for the probability of the set of all $\omega \in \operatorname{Pa}_N(a)$ for which there is $1 \le t \le N$ with $\omega(t) \in B$ and $\omega(j) \in D$ for every $1 \le j < t$,
- $\operatorname{ret}_N(a, B)$ for the probability of the set of all $\omega \in \operatorname{Pa}_N(a)$ for which there is $1 \le t \le N$ with $\omega(t) = a$ and $\omega(j) \in D$ for every $1 \le j < t$.

Both probabilities are $\mathrm{P}^a_N$. Thus $\operatorname{esc}_N(a, B)$ is the probability of reaching $B$ within $N$ steps before returning to $a$, and $\operatorname{ret}_N(a, B)$ is the probability of returning to $a$ within $N$ steps before reaching $B$. Being at $a$ at time $0$ does not count as a return, while coming to $a$ in one step along a loop at $a$ does. The following hold.

1. (Probabilities within $N$ steps)
   - (i) $\operatorname{esc}_0(a, B) = \operatorname{ret}_0(a, B) = 0$. For $N \ge 0$ we have $\operatorname{esc}_N(a, B) \le \operatorname{esc}_{N+1}(a, B)$, $\operatorname{ret}_N(a, B) \le \operatorname{ret}_{N+1}(a, B)$ and $\operatorname{esc}_N(a, B) + \operatorname{ret}_N(a, B) \le 1$.
   - (ii) Both sequences converge. Their limits
     $$
     \begin{aligned}
     &\operatorname{esc}(a, B) \\
     &\quad = \lim_{N \to \infty} \operatorname{esc}_N(a, B), \\
     &\operatorname{ret}(a, B) \\
     &\quad = \lim_{N \to \infty} \operatorname{ret}_N(a, B)
     \end{aligned}
     $$
     are called the **escape probability** from $a$ to $B$ and the probability of **returning** to $a$ before reaching $B$. For every $N$, $\operatorname{esc}_N(a, B) \le \operatorname{esc}(a, B)$ and $\operatorname{ret}_N(a, B) \le \operatorname{ret}(a, B)$.
2. (Escape probability)
   $$
   \operatorname{esc}(a, B) = \frac{\operatorname{Ceff}(\{a\}, B)}{c_a}.
   $$
   In particular $0 < \operatorname{esc}(a, B) \le 1$ and $\operatorname{Ceff}(\{a\}, B) \le c_a$.
3. (Return probability) $\operatorname{ret}(a, B) = 1 - \operatorname{esc}(a, B)$ and $0 \le \operatorname{ret}(a, B) < 1$. Hence $\operatorname{ret}_N(a, B) \le 1 - \operatorname{esc}(a, B)$ for every $N$.
4. (Voltage) For $x \in V$, $u_{\{a\},B}(x)$ is the probability $h^D_{\{a\}}(x)$ that the first point outside $D$ is $a$ for the walk started at $x$, that is, the probability of reaching $a$ before $B$. Moreover
   $$
   \begin{aligned}
   &\operatorname{ret}(a, B) \\
   &\quad = \sum_{y \in \operatorname{nb}(a)} p(a, y)\, u_{\{a\},B}(y).
   \end{aligned}
   $$
5. (Reversing the direction) If $V$ is finite and $b \in V$, $b \ne a$, then
   $$
   c_a \operatorname{esc}(a, \{b\}) = c_b \operatorname{esc}(b, \{a\}).
   $$
6. (Comparison with returns regardless of $B$) Let $N \ge 1$ and let $F$ be the set of all $\omega \in \operatorname{Pa}_N(a)$ for which there is $1 \le t \le N$ with $\omega(t) = a$. Then $\operatorname{ret}_N(a, B) \le \mathrm{P}^a_N(F)$, with equality if $B \cap D_{N-1}(a) = \emptyset$.
:::

## 직관

$a$에 전위 $1$, $B$에 전위 $0$을 걸면 전류는 $a$에서 이웃 $y$로 $c(a, y)(1 - u(y))$만큼 흐릅니다. $1 - u(y)$는 $y$에서 출발한 걷기가 $a$보다 $B$에 먼저 닿을 확률입니다. $c(a, y)$를 $c_a$로 나누면 첫걸음에 $y$로 갈 확률이 됩니다. 그러니 전류를 $c_a$로 나눈 것은 첫걸음마다 그 뒤에 벗어날 확률을 평균한 것이고, 이것이 $a$에서 출발해 돌아오지 않고 $B$에 닿을 확률입니다.

(5)는 눈에 띄는 대칭입니다. $a$에서 $b$로 벗어날 확률과 $b$에서 $a$로 벗어날 확률은 다를 수 있지만, 각각에 출발점의 전도도의 합을 곱하면 같은 유효 전도도가 됩니다.

확률은 유한한 시각까지만 말합니다. 벗어날 확률은 "$N$걸음 안에 벗어날 확률"의 극한이고, 그 값이 $\operatorname{esc}(a, B)$라는 것은 $N$을 키우면 그 확률이 이 수에 얼마든지 가까워진다는 뜻입니다.

## 증명

:::idea
첫걸음을 $y$로 옮긴 뒤에는 $y$에서 출발한 걷기가 $D$를 처음 벗어난 점이 $B$에 드는지 $a$인지를 보면 된다. 그 확률의 극한은 이미 전압으로 알고 있다.
:::

:::hint
$y \in \operatorname{nb}(a)$이고 $\eta \in \operatorname{Pa}_N(y)$일 때 $\operatorname{pre}_a \eta$가 $\operatorname{esc}_{N+1}$의 사건에 드는 조건을 $\eta$로 적어 봅니다. $y \in B$이거나 $y = a$인 경우도 같은 말로 담깁니다.
:::

:::proof
$h^D_{E,N}$과 $h^D_E$는 처음 벗어나는 점의 확률의 것이다. $V - D = \{a\} \cup B$이다. $u = u_{\{a\},B}$로 쓴다.

**첫걸음으로 나누기.** $N \ge 0$이라 하자. $y \in \operatorname{nb}(a)$이고 $\eta \in \operatorname{Pa}_N(y)$이면 $\operatorname{pre}_a \eta$의 시각 $t \ge 1$의 값은 $\eta(t - 1)$이다. 따라서 $\operatorname{pre}_a \eta$가 $\operatorname{esc}_{N+1}(a, B)$의 사건에 드는 것은 정확히, $\eta(s) \in B$이고 $0 \le i < s$인 모든 $i$에서 $\eta(i) \in D$인 $0 \le s \le N$이 있을 때이다. 이것은 $h^D_{B,N}(y)$를 정하는 사건이다. $\operatorname{ret}$에서는 $B$ 대신 $\{a\}$를 쓴다. 걷기의 (3)에 의해
$$
\begin{aligned}
&\operatorname{esc}_{N+1}(a, B) \\
&\quad = \sum_{y \in \operatorname{nb}(a)} p(a, y)\, h^D_{B,N}(y), \\
&\operatorname{ret}_{N+1}(a, B) \\
&\quad = \sum_{y \in \operatorname{nb}(a)} p(a, y)\, h^D_{\{a\},N}(y)
\end{aligned}
$$
이다.

**(1)의 증명.** (i) $N = 0$이면 $1 \le t \le N$인 $t$가 없으므로 두 사건은 공집합이다. $\omega \in \operatorname{Pa}_{N+1}(a)$의 $\{0, \dots, N\}$으로의 제한이 시각 $N$까지의 사건에 들면 $\omega$는 시각 $N + 1$까지의 사건에 든다. 걷기의 (2)에 의해 두 수열은 단조증가이다. $\omega$가 두 사건 가운데 하나에 들면 그 조건의 $t$는 $\omega(t) \in \{a\} \cup B$인 $1$ 이상의 $t$ 가운데 가장 작은 것이므로 하나로 정해지고, $a \notin B$이므로 $\omega$가 두 사건에 함께 들 수 없다. 그래서 두 확률의 합은 $1$ 이하이다. (ii) [[monotone-convergence-theorem]]의 (1)이다.

**(4)의 증명.** 첫 문장은 전압의 정의에 있는 $u = h^D_{\{a\}}$이다. 첫걸음의 둘째 식에서 $N$을 키운다. 왼쪽은 [[tail-of-a-sequence]]의 (2)에 의해 $\operatorname{ret}(a, B)$로, 오른쪽은 유한 합이므로 [[limit-of-sum-and-product]]의 (1), (5)에 의해 $\sum_{y \in \operatorname{nb}(a)} p(a, y)\, u(y)$로 수렴한다.

**(2)와 (3)의 증명.** 같은 방법으로 첫 식에서 $\operatorname{esc}(a, B) = \sum_{y \in \operatorname{nb}(a)} p(a, y)\, h^D_B(y)$이다. 처음 벗어나는 점의 확률의 (3)에 의해 $h^D_B = 1 - h^D_{\{a\}} = 1 - u$이다. $u(a) = 1$이고 $c_a\, p(a, y) = c(a, y)$이므로
$$
\begin{aligned}
&c_a \operatorname{esc}(a, B) \\
&\quad = \sum_{y \in \operatorname{nb}(a)} c(a, y)\bigl(u(a) - u(y)\bigr) \\
&\quad = \mathrm{L}_c u(a) = \operatorname{Ceff}(\{a\}, B)
\end{aligned}
$$
이다. 유효 전도도와 유효저항의 (2)에 의해 이 수는 양수이다. 확률의 극한이므로 $\operatorname{esc}(a, B) \le 1$이다([[limits-preserve-inequalities]]의 (3)). 또 $\sum_{y \in \operatorname{nb}(a)} p(a, y) = 1$이므로 (4)의 식과 더하면 $\operatorname{esc}(a, B) + \operatorname{ret}(a, B) = 1$이다. (3)의 나머지는 $0 < \operatorname{esc}(a, B) \le 1$과 (1)의 (ii)에서 따른다.

**(5)의 증명.** $V$가 유한집합이면 $(V, c)$, $\{a\}$, $\{b\}$와 $(V, c)$, $\{b\}$, $\{a\}$가 모두 (F)를 만족한다. (2)에 의해 왼쪽은 $\operatorname{Ceff}(a, b)$, 오른쪽은 $\operatorname{Ceff}(b, a)$이고, 둘은 유효 전도도와 유효저항의 (3)에 의해 같다.

**(6)의 증명.** $\operatorname{ret}_N(a, B)$의 사건은 $F$의 부분집합이다. $B \cap D_{N-1}(a) = \emptyset$이고 $\omega \in F$라 하자. $\omega(t) = a$인 $1 \le t \le N$ 가운데 가장 작은 것을 $t$라 한다([[well-ordering-principle|정렬 원리]]의 (3)). $1 \le j < t$이면 $\omega(j) \ne a$이고, 걷기의 (1)의 (ii)에 의해 $\omega(j) \in D_j(a) \subseteq D_{N-1}(a)$이므로 $\omega(j) \notin B$이다. 곧 $\omega(j) \in D$이고, $\omega$는 $\operatorname{ret}_N(a, B)$의 사건에 든다.
:::

## 예시와 반례

:::example[네 점 회로망에서 1 과 2]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $a = 1$, $B = \{2\}$라 합시다. 전압은 $u(3) = \frac{3}{7}$, $u(4) = \frac{4}{7}$이고 $\operatorname{Ceff}(1, 2) = 2 + \frac{3}{7} = \frac{17}{7}$입니다. $c_1 = 3$이므로 $\operatorname{esc}(1, \{2\}) = \frac{17}{21}$, $\operatorname{ret}(1, \{2\}) = \frac{4}{21}$입니다. $N = 1, 2, 3, 4$에서 $\operatorname{esc}_N$은 $\frac{2}{3}, \frac{2}{3}, \frac{43}{60}, \frac{109}{150}$이고 $\operatorname{ret}_N$은 $0, \frac{1}{12}, \frac{1}{12}, \frac{29}{240}$입니다.
:::

:::example[방향에 따라 다른 확률]
같은 회로망에서 $\operatorname{Ceff}(1, 3) = \frac{17}{12}$이고 $c_1 = 3$, $c_3 = 5$이므로 $\operatorname{esc}(1, \{3\}) = \frac{17}{36}$, $\operatorname{esc}(3, \{1\}) = \frac{17}{60}$입니다. 확률은 다르지만 $3 \cdot \frac{17}{36} = 5 \cdot \frac{17}{60} = \frac{17}{12}$입니다. $3$에서는 고리를 따라 제자리로 오는 것도 돌아온 것으로 셉니다.
:::

:::counterexample[유효 전도도는 같은데 벗어날 확률이 다른 두 회로망]
$V = \{1, 2\}$, $c(1, 2) = c(2, 1) = 1$이고 $c(1, 1) = s \ge 0$, $c(2, 2) = 0$이라 합시다. $s$가 무엇이든 $\operatorname{Ceff}(1, 2) = 1$입니다. 그러나 $c_1 = 1 + s$이므로 $\operatorname{esc}(1, \{2\}) = \frac{1}{1 + s}$입니다. $s = 0$이면 $1$이고 $s = 1$이면 $\frac{1}{2}$입니다. 전도도를 더했는데 벗어날 확률은 줄었습니다. $\operatorname{esc}$를 견줄 때는 $c_a$가 함께 바뀌는지 보아야 합니다.
:::

## 확인 질문

:::check[$\operatorname{esc}(a, B) = 1$ 이 되는 것은 언제인가?]
$\operatorname{ret}(a, B) = 0$일 때이고, (4)의 식에 의해 $a$의 모든 이웃 $y$에서 $u_{\{a\},B}(y) = 0$일 때입니다. 그러면 $a$에 고리가 없고($u(a) = 1$이므로), 이웃에서 $B$를 피해 $a$로 돌아올 길이 없습니다. 그런데 이웃 $y$에서 $a$로는 한 걸음에 갈 수 있으므로 $y \in D$이면 $u(y) > 0$입니다. 따라서 $a$의 이웃이 모두 $B$에 들 때, 그리고 그때에만 그렇습니다.
:::

:::check[$\operatorname{esc}_N(a, B) + \operatorname{ret}_N(a, B)$ 가 $1$ 보다 작을 때 모자란 만큼은 무엇인가?]
$N$걸음 동안 시각 $1$부터 $N$까지 줄곧 $D$에 머물 확률입니다. $D$가 유한집합이므로 $N$이 커지면 $0$으로 갑니다. $N = 0$이면 모자란 만큼은 $1$입니다.
:::

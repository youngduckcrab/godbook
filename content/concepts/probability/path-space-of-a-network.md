---
title: 회로망 위의 걷기와 경로 공간
title_en: Random Walk on a Network and Its Path Spaces
aliases: [회로망 위의 무작위 걷기, 회로망 위의 랜덤워크, 전이확률, n걸음 경로 공간, random walk on a network, path space of a network, transition probability]
kind: definition
field: probability
msc: ["60J10", "60G50", "05C81"]
level: undergrad
summary: 지금 있는 점에서 전도도에 비례하는 확률로 이웃을 골라 옮겨 가는 걷기를 정의한다. 점이 무한히 많아도 n걸음 경로는 유한 개라서 유한한 확률공간이 되고, 앞부분만 보기, 첫걸음으로 나누기, 시각 a 에서 자르기, 거꾸로 읽기를 증명한 뒤 유한한 회로망에서 마르코프 연쇄 강의의 경로 공간과 같다는 것을 보인다.
requires: [weighted-network, examples-of-networks, set-operations, function, function-composition, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, adding-or-removing-an-element, mathematical-induction, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, discrete-probability-space, expectation, stochastic-matrix, matrix-power-as-path-sum, power-of-linear-map, path-space-of-a-transition-matrix]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.2.6, 전이행렬의 거듭제곱 (p.25); 1.3.1 General resistor networks and reversible Markov chains (p.31–33), Exercise 1.3.3 (p.34); 2.1.1 Random walks on lattices (p.64); 2.3.2 Simple random walk in one dimension (p.94); 2.4.1 Random walks on infinite networks (p.101)"
    checked: original
    note: "출처는 유한한 연결 그래프 G 위의 무작위 걷기를 P_xy = C_xy/C_x 를 성분으로 하는 전이행렬 P 의 마르코프 연쇄로 정한다(p.31). 이 항목의 p(x, y) 는 그 P_xy 이다. 출처는 무한한 격자의 걷기도 꼭짓점에서 나가는 2d 개의 변을 저마다 1/(2d) 의 확률로 고르는 것으로 말하고(p.64) 확률공간을 따로 적지 않는다. 2.4.1(p.101)은 차수가 유계인 무한한 연결 회로망에서도 P_xy = C_xy/C_x 로 걷기를 정하고 C_x P_xy = C_xy = C_yx = C_y P_yx 를 적는데, (1)의 (i)의 끝 식이 이것이다. 이 항목은 유한한 시각까지의 경로로 된 확률공간만 쓴다. (6)의 등식은 출처 p.32 의 C_x P_xy = C_xy = C_yx = C_y P_yx 를 경로를 따라 되풀이한 것이다. 출처는 네 점의 예에서 a c b d 와 d b c a 의 확률이 w 에서 출발할 때 1/84 로 같다는 것을 계산하고(p.32–33) 일반으로 'probabilities for sequences in the correct order of time are the same as those with time reversed' 라고 한다. Exercise 1.3.3(p.34)은 한 바퀴 도는 경로를 두 방향으로 돌 확률이 같음을 보이라는 문제이고, 이것은 (6)의 (i)에서 처음과 끝이 같은 경우이다. (7)의 끝에서 말하는 거듭제곱의 성분은 출처 p.25 에도 있다. 예시 '직선 위의 공정한 걷기'가 다루는, 짝수 걸음 뒤에 출발점에 있을 확률은 2.3.2(p.94)가 2n 개에서 n 개를 고르는 방법의 수를 2^{2n} 으로 나눈 것으로 적는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.1절 Introduction, Theorem 11.1 (p.407)"
    checked: original
    note: "Theorem 11.1 은 유한한 상태의 연쇄에서 n 걸음 뒤에 s_j 에 있을 확률이 P^n 의 성분이라는 정리이고, (7)의 p_n(i, j) = (P^n)_{i,j} 와 같은 말이다."
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "3 A brief account of Markov chains and processes, 식 (6), (7) (p.4)"
    checked: original
    note: "식 (6)은 유한한 상태공간의 연쇄에서 경로의 확률에 다음 걸음의 확률을 곱해 한 걸음 긴 경로의 확률을 얻는 것이고, 식 (7)은 앞의 n₁ 걸음과 뒤의 n₂ 걸음으로 나눈 경로의 확률이 두 확률의 곱이라는 것이다. (4)의 (i)의 식이 회로망의 걷기에서 식 (7)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $n$걸음 경로, $D_r(x)$는 [[weighted-network|회로망과 전도도]]의 것이다. 실수의 열의 곱과 빈 곱 $1$은 [[finite-product-of-reals|실수의 유한 곱]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 제한 $\omega|_X$는 [[adding-or-removing-an-element]], 합성은 [[function-composition]]의 것이다. 이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]], 확률변수의 기댓값은 [[expectation|기댓값]]의 것이다. 아래에서 $(V, c)$는 회로망이고 $x, y \in V$이며 $n$은 $0$ 이상인 정수이다. 연결 회로망이라고 가정하지 않는다.

**전이확률.** $c_x > 0$이므로
$$
p(x, y) = \frac{c(x, y)}{c_x}
$$
로 정하고, $x$에서 $y$로 가는 **전이확률**(transition probability)이라 한다. 곧 지금 있는 점 $x$에서 이웃을 전도도에 비례하는 확률로 골라 옮겨 간다. 고리가 있으면 $x$에 머무는 것도 한 걸음이다. 이 자료가 정하는 걷기를 $(V, c)$ **위의 무작위 걷기**(random walk on the network)라 한다.

**경로 공간.** $x$에서 시작하는 $n$걸음 경로 $\omega : \{0, \dots, n\} \to V$, $\omega(0) = x$ 전체의 집합을 $\operatorname{Pa}_n(x)$로 쓴다. $\omega \in \operatorname{Pa}_n(x)$에 대하여
$$
\begin{aligned}
&m^x_n(\omega) = p(\omega(0), \omega(1)) \\
&\quad \cdots p(\omega(n - 1), \omega(n))
\end{aligned}
$$
로 정한다. 오른쪽은 $h$번째 항이 $p(\omega(h - 1), \omega(h))$인 길이 $n$인 열의 곱이고, $n = 0$이면 $1$이다. 아래 (1)에 의해 $(\operatorname{Pa}_n(x), m^x_n)$은 이산 확률공간이다. 이것을 $x$에서 출발하는 걷기의 **$n$걸음 경로 공간**이라 하고, 그 확률을 $\mathrm{P}^x_n$, 기댓값을 $\mathbb{E}^x_n$으로 쓴다. 확률은 이렇게 유한한 시각 $n$까지의 경로에만 준다.

**경로를 다루는 기호.** $0 \le a \le n$이고 $\omega$가 $n$걸음 경로일 때, $0 \le h \le n - a$에서의 값이 $\omega(a + h)$인 $(n - a)$걸음 경로를 $\operatorname{sh}_a \omega$로, $0 \le h \le n$에서의 값이 $\omega(n - h)$인 $n$걸음 경로를 $\operatorname{rev} \omega$로 쓴다. $y \in \operatorname{nb}(x)$이고 $\eta \in \operatorname{Pa}_n(y)$이면, $0$에서의 값이 $x$이고 $1 \le h \le n + 1$에서의 값이 $\eta(h - 1)$인 $(n + 1)$걸음 경로를 $\operatorname{pre}_x \eta$로 쓴다.

다음이 성립한다.

1. (확률공간)
   - (i) $p(x, y) \ge 0$이고, $p(x, y) > 0$인 것은 정확히 $y \in \operatorname{nb}(x)$일 때이며, $\sum_{y \in \operatorname{nb}(x)} p(x, y) = 1$이다. 또 $c_x\, p(x, y) = c(x, y) = c_y\, p(y, x)$이다.
   - (ii) $\operatorname{Pa}_n(x)$는 공집합이 아닌 유한집합이고, 그 모든 원소 $\omega$에서 $m^x_n(\omega) > 0$이며 $\sum_{\omega \in \operatorname{Pa}_n(x)} m^x_n(\omega) = 1$이다. $0 \le h \le n$이면 $\omega(h) \in D_h(x)$이다.
2. (앞부분만 보기) $N \ge n$이고 $E \subseteq \operatorname{Pa}_n(x)$이면
   $$
   \begin{aligned}
   &\mathrm{P}^x_N(\{\omega \in \operatorname{Pa}_N(x) : \\
   &\qquad \omega|_{\{0, \dots, n\}} \in E\}) \\
   &\quad = \mathrm{P}^x_n(E)
   \end{aligned}
   $$
   이다. 곧 시각 $n$까지의 값으로 정해지는 사건의 확률은 그것을 어느 $N \ge n$의 경로 공간에서 재어도 같다.
3. (첫걸음) $E \subseteq \operatorname{Pa}_{n+1}(x)$이면
   $$
   \begin{aligned}
   &\mathrm{P}^x_{n+1}(E) = \sum_{y \in \operatorname{nb}(x)} p(x, y) \\
   &\quad \cdot \mathrm{P}^y_n(\{\eta \in \operatorname{Pa}_n(y) : \\
   &\qquad\quad \operatorname{pre}_x \eta \in E\})
   \end{aligned}
   $$
   이다.
4. (시각 $a$에서 자르기) $a$, $b$가 $0$ 이상인 정수라 하자.
   - (i) $\omega$를 $(\omega|_{\{0, \dots, a\}}, \operatorname{sh}_a \omega)$로 보내는 함수는 $\operatorname{Pa}_{a+b}(x)$에서, $\alpha \in \operatorname{Pa}_a(x)$이고 $\beta \in \operatorname{Pa}_b(\alpha(a))$인 순서쌍 $(\alpha, \beta)$ 전체의 집합으로의 전단사이다. $\omega(a) = z$이면
     $$
     \begin{aligned}
     &m^x_{a+b}(\omega) \\
     &\ = m^x_a(\omega|_{\{0, \dots, a\}}) \\
     &\quad \cdot m^z_b(\operatorname{sh}_a \omega)
     \end{aligned}
     $$
     이다.
   - (ii) $E \subseteq \operatorname{Pa}_a(x)$이고 $z \in D_a(x)$마다 $F_z \subseteq \operatorname{Pa}_b(z)$가 정해져 있으면, $\omega|_{\{0, \dots, a\}} \in E$이고 $\operatorname{sh}_a \omega \in F_{\omega(a)}$인 $\omega \in \operatorname{Pa}_{a+b}(x)$ 전체의 집합 $G$에 대하여
     $$
     \begin{aligned}
     &\mathrm{P}^x_{a+b}(G) \\
     &\quad = \sum_{z \in D_a(x)} \mathrm{P}^x_a(E_z)\, \mathrm{P}^z_b(F_z), \\
     &E_z = \{\alpha \in E : \alpha(a) = z\}
     \end{aligned}
     $$
     이다.
5. ($n$걸음 뒤에 있는 곳) $p_n(x, y) = \mathrm{P}^x_n(\{\omega \in \operatorname{Pa}_n(x) : \omega(n) = y\})$로 쓴다.
   - (i) $p_0(x, x) = 1$이고 $y \ne x$이면 $p_0(x, y) = 0$이다. $p_1(x, y) = p(x, y)$이다. $p_n(x, y) > 0$인 것은 정확히 $x$에서 $y$로 가는 $n$걸음 경로가 있을 때이다. 특히 $y \notin D_n(x)$이면 $p_n(x, y) = 0$이다.
   - (ii) $\sum_{y \in D_n(x)} p_n(x, y) = 1$이다. $f : V \to \mathbb{R}$가 함수이면
     $$
     \begin{aligned}
     &\mathbb{E}^x_n(f(\omega(n))) \\
     &\quad = \sum_{y \in D_n(x)} p_n(x, y) f(y)
     \end{aligned}
     $$
     이다. 왼쪽은 $\omega$에서의 값이 $f(\omega(n))$인 확률변수의 기댓값이다.
   - (iii) $m$이 $0$ 이상인 정수이면
     $$
     \begin{aligned}
     &p_{m+n}(x, y) \\
     &\ = \sum_{z \in D_m(x)} p_m(x, z)\, p_n(z, y)
     \end{aligned}
     $$
     이다.
6. (거꾸로 읽기)
   - (i) $\omega \in \operatorname{Pa}_n(x)$이고 $\omega(n) = y$이면 $\operatorname{rev} \omega \in \operatorname{Pa}_n(y)$이고 $c_x\, m^x_n(\omega) = c_y\, m^y_n(\operatorname{rev} \omega)$이다.
   - (ii) $E \subseteq \operatorname{Pa}_n(x)$의 모든 원소 $\omega$가 $\omega(n) = y$를 만족하면 $c_x\, \mathrm{P}^x_n(E) = c_y\, \mathrm{P}^y_n(\{\operatorname{rev} \omega : \omega \in E\})$이다. 특히 $c_x\, p_n(x, y) = c_y\, p_n(y, x)$이다.
7. (유한한 회로망과 전이행렬) $r$이 자연수이고 $V = \{1, \dots, r\}$이라 하자. $(i, j)$ 성분이 $p(i, j)$인 $r \times r$ 행렬 $P$는 [[stochastic-matrix|전이행렬]]이다. $\Omega_n$, $m_{i,n}$, $P_{i,n}$을 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이라 하면
   $$
   \begin{aligned}
   &\operatorname{Pa}_n(i) \\
   &\quad = \{\omega \in \Omega_n : m_{i,n}(\omega) > 0\}
   \end{aligned}
   $$
   이고 그 원소 $\omega$에서 $m^i_n(\omega) = m_{i,n}(\omega)$이다. 따라서 모든 $E \subseteq \Omega_n$에서 $P_{i,n}(E) = \mathrm{P}^i_n(E \cap \operatorname{Pa}_n(i))$이고, $p_n(i, j)$는 [[power-of-linear-map|거듭제곱]] $P^n$의 $(i, j)$ 성분이다.
8. (점의 이름 바꾸기) $\varphi : V \to V'$과 $(V', c')$이 회로망과 전도도의 (6)의 것이고 $p'$이 $(V', c')$의 전이확률이면 $p'(\varphi(x), \varphi(y)) = p(x, y)$이다. $\omega$를 $\varphi \circ \omega$로 보내는 함수는 $\operatorname{Pa}_n(x)$에서 $(V', c')$의 $\operatorname{Pa}_n(\varphi(x))$로의 전단사이고 $m^x_n(\omega) = m^{\varphi(x)}_n(\varphi \circ \omega)$이다.
:::

:::english
A network $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $n$-step paths and $D_r(x)$ are as in the entry on networks and conductances. The product of a finite sequence of real numbers and the empty product $1$ are as in the entry on finite products of real numbers, sums over a finite set are as in the entry on such sums, the restriction $\omega|_X$ is as in the entry on adding or removing an element, and composition is as in the entry on composition of functions. Discrete probability spaces, events and probabilities are as in the entry on discrete probability spaces, and the expected value of a random variable is as in the entry on expected values. Below, $(V, c)$ is a network, $x, y \in V$, and $n$ is a nonnegative integer. We do not assume that the network is connected.

**Transition probabilities.** Since $c_x > 0$ we may put
$$
p(x, y) = \frac{c(x, y)}{c_x}
$$
and call it the **transition probability** from $x$ to $y$. That is, from the current point $x$ one moves to a neighbour chosen with probability proportional to the conductance. If there is a loop, staying at $x$ is also a step. The walk determined by these data is called the **random walk on** $(V, c)$.

**Path spaces.** We write $\operatorname{Pa}_n(x)$ for the set of all $n$-step paths $\omega : \{0, \dots, n\} \to V$ starting at $x$, that is, with $\omega(0) = x$. For $\omega \in \operatorname{Pa}_n(x)$ we put
$$
\begin{aligned}
&m^x_n(\omega) = p(\omega(0), \omega(1)) \\
&\quad \cdots p(\omega(n - 1), \omega(n)).
\end{aligned}
$$
The right side is the product of the sequence of length $n$ whose $h$th term is $p(\omega(h - 1), \omega(h))$, and it is $1$ for $n = 0$. By (1) below, $(\operatorname{Pa}_n(x), m^x_n)$ is a discrete probability space. We call it the **$n$-step path space** of the walk started at $x$, and write $\mathrm{P}^x_n$ for its probability and $\mathbb{E}^x_n$ for its expected value. Probabilities are thus given only to paths up to a finite time $n$.

**Notation for paths.** If $0 \le a \le n$ and $\omega$ is an $n$-step path, we write $\operatorname{sh}_a \omega$ for the $(n - a)$-step path whose value at $0 \le h \le n - a$ is $\omega(a + h)$, and $\operatorname{rev} \omega$ for the $n$-step path whose value at $0 \le h \le n$ is $\omega(n - h)$. If $y \in \operatorname{nb}(x)$ and $\eta \in \operatorname{Pa}_n(y)$, we write $\operatorname{pre}_x \eta$ for the $(n + 1)$-step path whose value at $0$ is $x$ and whose value at $1 \le h \le n + 1$ is $\eta(h - 1)$.

The following hold.

1. (Probability space)
   - (i) $p(x, y) \ge 0$, with $p(x, y) > 0$ exactly when $y \in \operatorname{nb}(x)$, and $\sum_{y \in \operatorname{nb}(x)} p(x, y) = 1$. Moreover $c_x\, p(x, y) = c(x, y) = c_y\, p(y, x)$.
   - (ii) $\operatorname{Pa}_n(x)$ is a nonempty finite set, $m^x_n(\omega) > 0$ for each of its elements $\omega$, and $\sum_{\omega \in \operatorname{Pa}_n(x)} m^x_n(\omega) = 1$. If $0 \le h \le n$, then $\omega(h) \in D_h(x)$.
2. (Looking only at an initial part) If $N \ge n$ and $E \subseteq \operatorname{Pa}_n(x)$, then
   $$
   \begin{aligned}
   &\mathrm{P}^x_N(\{\omega \in \operatorname{Pa}_N(x) : \\
   &\qquad \omega|_{\{0, \dots, n\}} \in E\}) \\
   &\quad = \mathrm{P}^x_n(E).
   \end{aligned}
   $$
   That is, the probability of an event determined by the values up to time $n$ is the same in the path space of every $N \ge n$.
3. (First step) If $E \subseteq \operatorname{Pa}_{n+1}(x)$, then
   $$
   \begin{aligned}
   &\mathrm{P}^x_{n+1}(E) = \sum_{y \in \operatorname{nb}(x)} p(x, y) \\
   &\quad \cdot \mathrm{P}^y_n(\{\eta \in \operatorname{Pa}_n(y) : \\
   &\qquad\quad \operatorname{pre}_x \eta \in E\}).
   \end{aligned}
   $$
4. (Cutting at time $a$) Let $a$, $b$ be nonnegative integers.
   - (i) The function sending $\omega$ to $(\omega|_{\{0, \dots, a\}}, \operatorname{sh}_a \omega)$ is a bijection from $\operatorname{Pa}_{a+b}(x)$ to the set of all ordered pairs $(\alpha, \beta)$ with $\alpha \in \operatorname{Pa}_a(x)$ and $\beta \in \operatorname{Pa}_b(\alpha(a))$. If $\omega(a) = z$, then
     $$
     \begin{aligned}
     &m^x_{a+b}(\omega) \\
     &\ = m^x_a(\omega|_{\{0, \dots, a\}}) \\
     &\quad \cdot m^z_b(\operatorname{sh}_a \omega).
     \end{aligned}
     $$
   - (ii) Let $E \subseteq \operatorname{Pa}_a(x)$ and let a set $F_z \subseteq \operatorname{Pa}_b(z)$ be given for each $z \in D_a(x)$. For the set $G$ of all $\omega \in \operatorname{Pa}_{a+b}(x)$ with $\omega|_{\{0, \dots, a\}} \in E$ and $\operatorname{sh}_a \omega \in F_{\omega(a)}$ we have
     $$
     \begin{aligned}
     &\mathrm{P}^x_{a+b}(G) \\
     &\quad = \sum_{z \in D_a(x)} \mathrm{P}^x_a(E_z)\, \mathrm{P}^z_b(F_z), \\
     &E_z = \{\alpha \in E : \alpha(a) = z\}.
     \end{aligned}
     $$
5. (Where the walk is after $n$ steps) We write $p_n(x, y) = \mathrm{P}^x_n(\{\omega \in \operatorname{Pa}_n(x) : \omega(n) = y\})$.
   - (i) $p_0(x, x) = 1$, and $p_0(x, y) = 0$ if $y \ne x$. $p_1(x, y) = p(x, y)$. We have $p_n(x, y) > 0$ exactly when there is an $n$-step path from $x$ to $y$. In particular $p_n(x, y) = 0$ if $y \notin D_n(x)$.
   - (ii) $\sum_{y \in D_n(x)} p_n(x, y) = 1$. If $f : V \to \mathbb{R}$ is a function, then
     $$
     \begin{aligned}
     &\mathbb{E}^x_n(f(\omega(n))) \\
     &\quad = \sum_{y \in D_n(x)} p_n(x, y) f(y).
     \end{aligned}
     $$
     The left side is the expected value of the random variable whose value at $\omega$ is $f(\omega(n))$.
   - (iii) If $m$ is a nonnegative integer, then
     $$
     \begin{aligned}
     &p_{m+n}(x, y) \\
     &\ = \sum_{z \in D_m(x)} p_m(x, z)\, p_n(z, y).
     \end{aligned}
     $$
6. (Reading backwards)
   - (i) If $\omega \in \operatorname{Pa}_n(x)$ and $\omega(n) = y$, then $\operatorname{rev} \omega \in \operatorname{Pa}_n(y)$ and $c_x\, m^x_n(\omega) = c_y\, m^y_n(\operatorname{rev} \omega)$.
   - (ii) If every element $\omega$ of $E \subseteq \operatorname{Pa}_n(x)$ satisfies $\omega(n) = y$, then $c_x\, \mathrm{P}^x_n(E) = c_y\, \mathrm{P}^y_n(\{\operatorname{rev} \omega : \omega \in E\})$. In particular $c_x\, p_n(x, y) = c_y\, p_n(y, x)$.
7. (Finite networks and transition matrices) Let $r$ be a natural number and $V = \{1, \dots, r\}$. The $r \times r$ matrix $P$ whose $(i, j)$ entry is $p(i, j)$ is a transition matrix. With $\Omega_n$, $m_{i,n}$, $P_{i,n}$ as in the entry on path spaces up to a finite time, we have
   $$
   \begin{aligned}
   &\operatorname{Pa}_n(i) \\
   &\quad = \{\omega \in \Omega_n : m_{i,n}(\omega) > 0\},
   \end{aligned}
   $$
   and $m^i_n(\omega) = m_{i,n}(\omega)$ for its elements $\omega$. Hence $P_{i,n}(E) = \mathrm{P}^i_n(E \cap \operatorname{Pa}_n(i))$ for every $E \subseteq \Omega_n$, and $p_n(i, j)$ is the $(i, j)$ entry of the power $P^n$.
8. (Renaming the points) If $\varphi : V \to V'$ and $(V', c')$ are as in (6) of the entry on networks and conductances and $p'$ is the transition probability of $(V', c')$, then $p'(\varphi(x), \varphi(y)) = p(x, y)$. The function sending $\omega$ to $\varphi \circ \omega$ is a bijection from $\operatorname{Pa}_n(x)$ to the set $\operatorname{Pa}_n(\varphi(x))$ of $(V', c')$, and $m^x_n(\omega) = m^{\varphi(x)}_n(\varphi \circ \omega)$.
:::

## 직관

네거리에 선 사람이 길의 폭에 비례하는 확률로 다음 길을 고른다고 생각하면 됩니다. 폭이 두 배인 길은 두 배 자주 고릅니다. 지나온 길은 기억하지 않으므로, 한 경로를 걸을 확률은 걸음마다의 확률을 곱한 것입니다.

점이 무한히 많은 회로망에서도 $n$걸음 안에 갈 수 있는 곳은 유한 개이고 그 경로도 유한 개입니다. 그래서 "처음 $n$걸음"에 관한 확률은 모두 유한 합으로 계산됩니다. $n$을 키워도 앞부분에 관한 확률은 달라지지 않습니다((2)). 이 강의가 "언젠가"라는 말을 쓸 때는 "$n$걸음 안에"의 확률이 $n$이 커질 때 갖는 극한을 말합니다.

(3)은 첫걸음을 어디로 떼었는지로 나누는 것이고, (4)는 시각 $a$에 멈춰 서서 지나온 길과 남은 길을 나누는 것입니다. 어디에 서 있는지만 알면 남은 길의 확률은 지나온 길과 상관없이 정해집니다.

(6)은 전도도가 대칭이라는 것에서 나옵니다. 한 걸음에서 $c_x\, p(x, y) = c(x, y)$는 $x$와 $y$를 맞바꾸어도 같습니다. 경로를 따라 이것을 되풀이하면, 경로를 거꾸로 걸을 확률은 처음 점과 끝 점의 $c$의 비만큼만 다릅니다.

## 성질의 증명

:::idea
(1)과 (2)는 마지막 걸음을 떼어 내는 귀납, (3)과 (5)의 (iii)은 (4)의 특별한 경우이다. (6)은 한 걸음의 등식 $c_x\, p(x, y) = c_y\, p(y, x)$를 경로를 따라 옮기는 귀납이다. (7)은 두 정의를 나란히 놓는 것이다.
:::

:::proof
회로망에 관한 사실은 [[weighted-network|회로망과 전도도]]의 번호로, 합은 유한집합 위의 합의 번호로, 곱은 실수의 유한 곱의 번호로 인용한다. 유한한 표본공간의 확률은 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 유한 합이다.

**(1)의 증명.** (i) $c_x > 0$이므로 앞의 두 말은 정의에서 바로 나온다. 합은 합의 (4)의 (i)에 의해 $\frac{1}{c_x} \sum_{y \in \operatorname{nb}(x)} c(x, y) = 1$이다. $c_x\, p(x, y) = c(x, y) = c(y, x) = c_y\, p(y, x)$이다.

(ii) $\omega(h)$는 $\{0, \dots, h\}$로의 제한이 $x$에서 $\omega(h)$로 가는 $h$걸음 경로이므로 $D_h(x)$의 원소이다. $m^x_n(\omega)$는 (i)에 의해 양수인 항의 곱이므로 양수이다(곱의 (1)과 귀납법). 나머지는 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $\operatorname{Pa}_0(x)$의 원소는 $0$을 $x$로 보내는 함수 하나이고 그 값은 $1$이다. $n$에서 성립한다고 하자. $\eta$를 $(\eta|_{\{0, \dots, n\}}, \eta(n + 1))$로 보내는 함수는 $\operatorname{Pa}_{n+1}(x)$에서 $\{(\alpha, y) : \alpha \in \operatorname{Pa}_n(x),\ y \in \operatorname{nb}(\alpha(n))\}$으로의 전단사이다. 이 집합은 유한집합 $\operatorname{Pa}_n(x) \times D_{n+1}(x)$의 부분집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1), 합의 (7)) $\operatorname{Pa}_{n+1}(x)$는 유한집합이고, $\operatorname{nb}(\alpha(n)) \ne \emptyset$이므로 공집합이 아니다. 곱의 (1)에 의해 $\eta|_{\{0, \dots, n\}} = \alpha$, $\eta(n + 1) = y$이면
$$
m^x_{n+1}(\eta) = m^x_n(\alpha)\, p(\alpha(n), y)
$$
이다. $\alpha$마다의 조각으로 나누어 더하면(합의 (6), (3)) (i)에 의해
$$
\begin{aligned}
&\sum_{\eta|_{\{0, \dots, n\}} = \alpha} m^x_{n+1}(\eta) \\
&\quad = m^x_n(\alpha) \sum_{y \in \operatorname{nb}(\alpha(n))} p(\alpha(n), y) \\
&\quad = m^x_n(\alpha) \qquad (\ast)
\end{aligned}
$$
이고, 전체의 합은 $\sum_{\alpha \in \operatorname{Pa}_n(x)} m^x_n(\alpha) = 1$이다.

**(2)의 증명.** $N$에 대한 귀납법으로 보인다. $N = n$이면 두 사건이 같다. $N$에서 성립한다고 하고 $E_N = \{\omega \in \operatorname{Pa}_N(x) : \omega|_{\{0, \dots, n\}} \in E\}$로 두자. $\eta \in \operatorname{Pa}_{N+1}(x)$에서 $\eta|_{\{0, \dots, n\}} \in E$인 것은 정확히 $\eta|_{\{0, \dots, N\}} \in E_N$일 때이므로, $E_N$의 원소마다의 조각에 $(\ast)$를 써서 $\mathrm{P}^x_{N+1}(E_{N+1}) = \mathrm{P}^x_N(E_N) = \mathrm{P}^x_n(E)$이다.

**(4)의 증명.** (i) $\omega \in \operatorname{Pa}_{a+b}(x)$이면 $\omega|_{\{0, \dots, a\}} \in \operatorname{Pa}_a(x)$이고 $\operatorname{sh}_a \omega \in \operatorname{Pa}_b(\omega(a))$이다. 거꾸로 진술의 순서쌍 $(\alpha, \beta)$에 대하여 $\alpha(a) = \beta(0)$이므로 회로망과 전도도의 (2)의 (i)에 의해 $\alpha$와 $\beta$를 이은 $(a + b)$걸음 경로가 있고, 이것이 $(\alpha, \beta)$로 가는 하나뿐인 원소이다. 곱의 등식은 곱의 (2)이다.

(ii) $G$를 $\omega|_{\{0, \dots, a\}}$의 값 $\alpha \in E$로 조각내면(합의 (6)), (i)에 의해 $\alpha$의 조각은 $F_{\alpha(a)}$와 전단사로 짝지어지므로 그 위의 합은 $m^x_a(\alpha)\, \mathrm{P}^{\alpha(a)}_b(F_{\alpha(a)})$이다. 이것을 $\alpha \in E$에 대해 더할 때 $\alpha(a) = z \in D_a(x)$로 다시 조각내면 진술의 식이 된다.

**(3)의 증명.** (4)의 (ii)에서 $a = 1$, $b = n$, $E = \operatorname{Pa}_1(x)$로, $F_y = \{\eta \in \operatorname{Pa}_n(y) : \operatorname{pre}_x \eta \in E'\}$($y \in \operatorname{nb}(x)$. 여기서 $E'$은 (3)의 진술의 $E$), $y \in D_1(x) - \operatorname{nb}(x)$에서 $F_y = \emptyset$으로 둔다. $\omega \in \operatorname{Pa}_{n+1}(x)$이면 $\omega = \operatorname{pre}_x(\operatorname{sh}_1 \omega)$이고 $\omega(1) \in \operatorname{nb}(x)$이므로 $G = E'$이다. $\operatorname{Pa}_1(x)$에서 시각 $1$의 값이 $y$인 원소는 $y \in \operatorname{nb}(x)$일 때 하나이고 그 값은 $p(x, y)$이다. $D_1(x) = \{x\} \cup \partial\{x\}$는 $\operatorname{nb}(x)$를 포함하고(회로망과 전도도의 (2)의 (iii)), $\operatorname{nb}(x)$ 밖의 항은 $0$이다.

**(5)의 증명.** (i) $n = 0$과 $n = 1$의 값은 정의와 (3)의 증명의 끝에서 나온다. $m^x_n > 0$이므로 $p_n(x, y) > 0$인 것은 정확히 $\omega(n) = y$인 $\omega \in \operatorname{Pa}_n(x)$가 있을 때이다. 그런 $\omega$가 있으면 $y \in D_n(x)$이다.

(ii) 기댓값의 (3)의 (iii)에 의해 왼쪽은 $\sum_{\omega \in \operatorname{Pa}_n(x)} f(\omega(n))\, m^x_n(\omega)$이다. $\omega(n) = y \in D_n(x)$로 조각내면 오른쪽이 된다(합의 (6), (4)의 (i)). $f = 1$로 두면 첫 식이다.

(iii) (4)의 (ii)에서 $a = m$, $b = n$, $E = \operatorname{Pa}_m(x)$, $F_z = \{\beta \in \operatorname{Pa}_n(z) : \beta(n) = y\}$로 둔 것이다.

**(6)의 증명.** (i) $\operatorname{rev} \omega \in \operatorname{Pa}_n(y)$는 회로망과 전도도의 (2)의 (i)이다. 등식은 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $x = y$이고 양변이 $c_x$이다. $\eta \in \operatorname{Pa}_{n+1}(x)$이고 $\alpha = \eta|_{\{0, \dots, n\}}$, $z = \eta(n)$, $y = \eta(n + 1)$이라 하자. 귀납 가정 $c_x\, m^x_n(\alpha) = c_z\, m^z_n(\operatorname{rev} \alpha)$와 (1)의 (i)에 의해
$$
\begin{aligned}
c_x\, m^x_{n+1}(\eta) &= c_x\, m^x_n(\alpha)\, p(z, y) \\
&= c_z\, p(z, y)\, m^z_n(\operatorname{rev} \alpha) \\
&= c_y\, p(y, z)\, m^z_n(\operatorname{rev} \alpha)
\end{aligned}
$$
이다. $\operatorname{rev} \eta = \operatorname{pre}_y(\operatorname{rev} \alpha)$이므로 (4)의 (i)($a = 1$)에 의해 마지막 값은 $c_y\, m^y_{n+1}(\operatorname{rev} \eta)$이다.

(ii) $\operatorname{rev}(\operatorname{rev} \omega) = \omega$이므로 $\operatorname{rev}$는 $E$에서 $\{\operatorname{rev} \omega : \omega \in E\}$로의 전단사이다. (i)의 등식을 $\omega \in E$에 대해 더한다(합의 (3)). $E = \{\omega \in \operatorname{Pa}_n(x) : \omega(n) = y\}$이면 $\{\operatorname{rev} \omega : \omega \in E\} = \{\eta \in \operatorname{Pa}_n(y) : \eta(n) = x\}$이다.

**(7)의 증명.** (1)의 (i)과 합의 (5)의 (iii), (2)의 (ii)에 의해 $P$의 성분은 $0$ 이상이고 행의 합은 $1$이므로 $P$는 전이행렬이다. 유한 시각의 경로 공간의 (1)의 (iii)에 의해 $\omega \in \Omega_n$에서 $m_{i,n}(\omega)$는 $\omega(0) = i$이면 $\omega$를 따른 $P$의 곱이고 $\omega(0) \ne i$이면 $0$이다. $0$ 이상인 항의 곱이 양수인 것은 정확히 모든 항이 양수일 때이므로(곱의 (5)), $m_{i,n}(\omega) > 0$인 것은 정확히 $\omega(0) = i$이고 모든 $h$에서 $p(\omega(h - 1), \omega(h)) > 0$일 때, 곧 $\omega \in \operatorname{Pa}_n(i)$일 때이다. 이때 두 값은 같은 열의 곱이다. $m_{i,n}(\omega) = 0$인 항은 합을 바꾸지 않으므로 확률의 등식이 따르고, 유한 시각의 경로 공간의 (5)에 의해 $p_n(i, j)$는 $P^n$의 $(i, j)$ 성분이다.

**(8)의 증명.** 회로망과 전도도의 (6)에 의해 $c'_{\varphi(x)} = c_x$이므로 첫 등식이 나오고, 같은 번호에 의해 $\varphi \circ \omega$는 $\varphi(x)$에서 시작하는 $n$걸음 경로이며 모든 그런 경로가 이 꼴이다. $m$의 등식은 항마다의 등식이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 두 걸음]
$V = \{1, 2, 3, 4\}$, $c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $c_1 = 3$, $c_2 = 3$, $c_3 = 5$, $c_4 = 4$입니다. $\operatorname{Pa}_2(1)$의 원소는 값이 차례로
$$
\begin{gathered}
1, 2, 1 \quad 1, 2, 3 \\
1, 4, 1 \quad 1, 4, 3
\end{gathered}
$$
인 네 경로이고 확률은 $\tfrac{4}{9}$, $\tfrac{2}{9}$, $\tfrac{1}{12}$, $\tfrac{1}{4}$로 합이 $1$입니다. 따라서 $p_2(1, 1) = \tfrac{19}{36}$, $p_2(1, 3) = \tfrac{17}{36}$입니다. 거꾸로 $p_2(3, 1) = \tfrac{1}{5} \cdot \tfrac{2}{3} + \tfrac{3}{5} \cdot \tfrac{1}{4} = \tfrac{17}{60}$이고, $c_1\, p_2(1, 3) = c_3\, p_2(3, 1) = \tfrac{17}{12}$로 (6)과 맞습니다.
:::

:::example[직선 위의 공정한 걷기]
전도도가 모두 $1$인 직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $p(k, k + 1) = p(k, k - 1) = \tfrac{1}{2}$입니다. $\operatorname{Pa}_n(0)$의 원소는 $2^n$개이고 모두 확률이 $2^{-n}$입니다. $p_2(0, 0) = \tfrac{1}{2}$, $p_4(0, 0) = \tfrac{6}{16} = \tfrac{3}{8}$이고 $n$이 홀수이면 $p_n(0, 0) = 0$입니다.
:::

:::counterexample[전이확률 자체는 대칭이 아닌 두 점]
위의 네 점 회로망에서 $p(1, 4) = \tfrac{1}{3}$이지만 $p(4, 1) = \tfrac{1}{4}$입니다. 대칭인 것은 전도도 $c(1, 4)$이고, 전이확률은 $c_1 = 3$과 $c_4 = 4$로 나눈 만큼 다릅니다. (6)의 등식에서 $c_x$와 $c_y$를 빼면 거짓이 됩니다. 모든 점의 $c_x$가 같은 회로망에서는 $p_n(x, y) = p_n(y, x)$입니다.
:::

## 확인 질문

:::check[$n = 0$ 일 때 (4)와 (5)는 무엇을 말하는가?]
$\operatorname{Pa}_0(x)$는 $x$에 가만히 있는 경로 하나이고 그 확률은 $1$입니다. (4)에서 $a = 0$이면 $\omega|_{\{0\}}$은 이 경로이고 $\operatorname{sh}_0 \omega = \omega$이므로 등식은 $m^x_b(\omega) = 1 \cdot m^x_b(\omega)$입니다. (5)의 (iii)에서 $m = 0$이면 합은 $z = x$인 항 하나이고 $p_n(x, y) = p_n(x, y)$가 됩니다.
:::

:::check[언젠가 $x$ 로 돌아온다는 사건은 어느 경로 공간의 사건인가?]
어느 $\operatorname{Pa}_n(x)$의 사건도 아닙니다. $\operatorname{Pa}_n(x)$의 원소는 시각 $n$에서 끝나므로 그 뒤의 일을 말할 수 없습니다. "$n$걸음 안에 돌아온다"는 $\operatorname{Pa}_n(x)$의 사건이고, (2)에 의해 그 확률은 더 긴 경로 공간에서 재어도 같습니다. $n$을 키우면 이 확률은 줄지 않고 $1$ 이하이므로 극한이 있으며, 그 극한이 "언젠가 돌아올 확률"의 뜻이 됩니다.
:::

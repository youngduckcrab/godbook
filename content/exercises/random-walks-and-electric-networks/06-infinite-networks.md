---
written_by: Claude
status: reviewed
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.3.1, Exercise 2.3.1 (p.94)"
added: 2026-12-23
---

:::exercise[전도도가 세 수의 곱인 반직선]
$0$ 이상인 정수 전체 위의 반직선 회로망에서 $\gamma_k = (k + 1)(k + 2)(k + 3)$이라 하자.

1. $\operatorname{Reff}_\infty(0)$과 $F(0)$을 구하라.
2. $k$가 $0$ 이상인 정수일 때 $\operatorname{hit}(k, 0)$을 구하라.
3. (2)의 답이 $F(0)$의 첫걸음 식을 만족하는지 확인하라.
:::

:::solution
**(1)** $r_k = \frac{1}{2(k + 1)(k + 2)}$로 두면
$$
\begin{aligned}
r_k - r_{k+1} &= \frac{(k + 3) - (k + 1)}{2(k + 1)(k + 2)(k + 3)} \\
&= \frac{1}{\gamma_k}
\end{aligned}
$$
이다. $k = 0, \dots, r$에서 더하면 $r_0 - r_{r+1}$이고, $r$이 커질 때 $r_0 = \frac{1}{4}$로 수렴한다. [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (1)에 의해 이 회로망은 되돌아오지 않는 회로망이고 $\operatorname{Reff}_\infty(0) = \frac{1}{4}$이다. $\gamma_0 = 6$이므로 $1 - F(0) = \frac{1}{6 \cdot 1/4} = \frac{2}{3}$이고 $F(0) = \frac{1}{3}$이다.

**(2)** $R_k = \sum_{i=1}^{k} \frac{1}{\gamma_{i-1}} = \frac{1}{4} - r_k$이고 $(R_k)$는 $\frac{1}{4}$로 수렴한다. [[walk-on-an-interval|구간 위의 걷기]]의 (4)의 (ii)와 (iii)에 의해
$$
\begin{aligned}
\operatorname{hit}(k, 0) &= 1 - 4R_k = 4 r_k \\
&= \frac{2}{(k + 1)(k + 2)}
\end{aligned}
$$
이다. $k = 0$이면 $1$이다.

**(3)** $0$의 이웃은 $1$뿐이므로 [[recurrent-network|되돌아오는 회로망]]의 (1)의 (iii)에 의해 $F(0) = \operatorname{hit}(1, 0)$이다. (2)에서 $\operatorname{hit}(1, 0) = \frac{2}{2 \cdot 3} = \frac{1}{3}$이고 (1)과 같다.
:::

:::exercise[평면 격자에서 여섯 걸음 안에 돌아올 확률]
$\mathbb{Z}^2$에서 시각 $2$, $4$, $6$에 처음 원점으로 돌아올 확률 $f_2(0)$, $f_4(0)$, $f_6(0)$과 $F_6(0)$을 구하라.
:::

:::solution
[[lattice-walks-in-dimension-one-and-two|1차원과 2차원 격자의 걷기]]의 (4)에 의해 홀수 시각에 원점에 있을 확률은 $0$이고
$$
\begin{gathered}
p_2(0, 0) = \Bigl(\frac{2}{4}\Bigr)^2 = \frac{1}{4}, \\
p_4(0, 0) = \Bigl(\frac{6}{16}\Bigr)^2 = \frac{9}{64}, \\
p_6(0, 0) = \Bigl(\frac{20}{64}\Bigr)^2 = \frac{25}{256}
\end{gathered}
$$
이다. $n$이 홀수이면 $0 \le f_n(0) \le p_n(0, 0) = 0$이다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (1)에서 $p_0(0, 0) = 1$이므로 차례로 푼다.
$$
\begin{aligned}
f_2(0) &= \frac{1}{4}, \\
f_4(0) &= \frac{9}{64} - \frac{1}{4} \cdot \frac{1}{4} = \frac{5}{64}, \\
f_6(0) &= \frac{25}{256} - \frac{1}{4} \cdot \frac{9}{64} \\
&\quad - \frac{5}{64} \cdot \frac{1}{4} = \frac{11}{256}
\end{aligned}
$$
[[recurrent-network|되돌아오는 회로망]]의 (1)의 (i)에 의해
$$
F_6(0) = \frac{64 + 20 + 11}{256} = \frac{95}{256}
$$
이고 약 $0.371$이다. [[polya-theorem|폴리아 정리]]의 (1)에 의해 $F(0) = 1$이지만 여섯 걸음 안에 돌아올 확률은 아직 절반에 못 미친다.
:::

:::exercise[닿을 확률과 방문 횟수]
$(V, c)$는 연결 회로망이고 $x, y, z, o \in V$이다.

1. $\operatorname{hit}(x, z) \ge \operatorname{hit}(x, y) \operatorname{hit}(y, z)$임을 증명하라.
2. $(V, c)$가 되돌아오지 않는 회로망이면
   $$
   \sum_{n=0}^{\infty} p_n(x, o) = \frac{\operatorname{hit}(x, o)}{1 - F(o)}
   $$
   임을 증명하라.
3. 되돌아오지 않는 회로망에서 $N$걸음 동안 $o$를 방문하는 횟수의 기댓값의 극한은 $o$에서 출발할 때 가장 큼을 보여라. 시각 $0$도 센다.
:::

:::solution
**준비.** $0$ 이상인 정수 $k$에 대하여, $x$에서 출발한 걷기가 시각 $k$에 처음 $y$에 있을 확률을 $q_k(x, y)$로 쓴다. 곧 $\omega(k) = y$이고 $0 \le t < k$인 모든 $t$에서 $\omega(t) \ne y$일 확률이다. $N$걸음 안에 $y$에 닿는 경로는 처음 닿는 시각으로 나뉘므로, [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (2)에 의해 $\operatorname{hit}_N(x, y) = \sum_{k=0}^{N} q_k(x, y)$이다.

**(1)** $N$, $M$을 $0$ 이상인 정수라 하자. $0 \le k \le N$마다 "시각 $k$에 처음 $y$에 있고, 그 뒤 $N + M - k$걸음 안에 $z$에 닿는다"는 사건을 생각한다. 회로망 위의 걷기와 경로 공간의 (4)의 (ii)에 의해 그 확률은 $q_k(x, y) \operatorname{hit}_{N+M-k}(y, z)$이고, $N + M - k \ge M$이므로 이 수는 $q_k(x, y) \operatorname{hit}_M(y, z)$ 이상이다. 이 사건들은 서로소이고 모두 $N + M$걸음 안에 $z$에 닿는 사건에 들어 있다. 더하면
$$
\begin{aligned}
&\operatorname{hit}_{N+M}(x, z) \\
&\quad \ge \operatorname{hit}_N(x, y) \operatorname{hit}_M(y, z)
\end{aligned}
$$
이다. 왼쪽은 $\operatorname{hit}(x, z)$ 이하이므로, $N$과 $M$을 차례로 키우면 된다.

**(2)** 시각 $n$에 $o$에 있는 경로를 처음 $o$에 있던 시각 $k$로 나누면, 같은 (4)의 (ii)에 의해
$$
p_n(x, o) = \sum_{k=0}^{n} q_k(x, o)\, p_{n-k}(o, o)
$$
이다. $0 \le n \le N$에서 더하고 $k$마다 모으면, $G_N(o) = \sum_{n=0}^{N} p_n(o, o)$에 대하여
$$
\begin{aligned}
&\sum_{n=0}^{N} p_n(x, o) \\
&\quad = \sum_{k=0}^{N} q_k(x, o)\, G_{N-k}(o)
\end{aligned}
$$
이다. $(G_N(o))$은 줄지 않고, [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (3)과 (5)의 (i)에 의해 $G = \frac{1}{1 - F(o)}$로 수렴한다. 따라서 위의 합은 $\operatorname{hit}_N(x, o)\, G \le \operatorname{hit}(x, o)\, G$ 이하이다. 또 $0 \le K \le N$이면 $k \le K$인 항만 남겨
$$
\begin{aligned}
&\sum_{n=0}^{N} p_n(x, o) \\
&\quad \ge \operatorname{hit}_K(x, o)\, G_{N-K}(o)
\end{aligned}
$$
이다. 왼쪽은 $N$에 대하여 줄지 않고 위로 유계이므로 수렴한다. $K$를 고정하고 $N$을 키우면 그 극한은 $\operatorname{hit}_K(x, o)\, G$ 이상이고, $K$를 키우면 $\operatorname{hit}(x, o)\, G$ 이상이다.

**(3)** 돌아올 확률의 갱신 등식의 (4)에 의해 방문 횟수의 기댓값은 $\sum_{n=0}^{N} p_n(x, o)$이다. (2)에 의해 극한은 $\frac{\operatorname{hit}(x, o)}{1 - F(o)}$이고, $\operatorname{hit}(x, o) \le 1 = \operatorname{hit}(o, o)$이므로 $x = o$일 때 가장 크다. $\operatorname{hit}(x, o) = 1$인 다른 점이 있으면 거기서도 같은 값이다.
:::

:::exercise[한 점에서 만나는 두 무한 회로망]
$(V, c)$는 회로망이고 $V = V_1 \cup V_2$, $V_1 \cap V_2 = \{o\}$이며 $V_1$, $V_2$는 무한집합이다. $x \in V_1 - \{o\}$이고 $y \in V_2 - \{o\}$이면 $c(x, y) = 0$이다. $o$에 고리는 없다. $c$를 $V_i \times V_i$로 제한한 $c_i$로 만든 $(V_i, c_i)$는 연결 회로망이라 하자($i = 1, 2$). $(V_i, c_i)$에서의 값은 위첨자 $i$를 붙여 $\operatorname{Ceff}^i_\infty(o)$, $F^i(o)$, $c^i_o$로 쓴다.

1. $\operatorname{Ceff}_\infty(o) = \operatorname{Ceff}^1_\infty(o) + \operatorname{Ceff}^2_\infty(o)$임을 증명하라.
2. $F(o)$를 $F^1(o)$, $F^2(o)$, $c^1_o$, $c^2_o$로 나타내라. $(V, c)$가 되돌아오는 회로망인 것은 정확히 언제인가?
3. $\mathbb{Z}^2$의 원점과 $\mathsf{T}_{2,2}$의 점 $\emptyset$을 한 점으로 붙인 회로망에서 그 점으로 돌아올 확률을 구하라.
:::

:::solution
$V_1$과 $V_2$의 모든 점이 $o$와 경로로 이어지므로 $(V, c)$도 연결 회로망이다.

**(1)** $D$를 $o \in D$인 $V$의 유한 부분집합이라 하고 $D_i = D \cap V_i$로 둔다. $u$를 $(V, c)$에서 $\{o\}$와 $V - D$ 사이의 전압이라 하자. $x \in D_i - \{o\}$이면 $x$의 이웃은 모두 $V_i$에 있고 전도도는 $c_i$의 것이다. 그래서 $u$를 $V_i$로 제한한 함수 $u_i$는 $D_i - \{o\}$에서 $(V_i, c_i)$에 관하여 조화이고, $o$에서 $1$, $V_i - D_i$에서 $0$이다. [[effective-conductance|유효 전도도와 유효저항]]의 전압의 유일성에 의해 $u_i$는 $(V_i, c_i)$에서 $\{o\}$와 $V_i - D_i$ 사이의 전압이다. $o$의 이웃은 $V_1 - \{o\}$의 것과 $V_2 - \{o\}$의 것으로 나뉘므로
$$
\begin{aligned}
&\operatorname{Ceff}(\{o\}, V - D) \\
&\ = \mathrm{L}_c u(o) \\
&\ = \mathrm{L}_{c_1} u_1(o) + \mathrm{L}_{c_2} u_2(o) \\
&\ = \operatorname{Ceff}^1(\{o\}, V_1 - D_1) \\
&\qquad + \operatorname{Ceff}^2(\{o\}, V_2 - D_2)
\end{aligned}
$$
이다. $D = D_n(o)$로 두고 $n$을 키운다. $D_n(o) \cap V_i$는 $o$를 품는 유한집합이고 $n$이 커질 때 줄지 않으며, $V_i$의 모든 점이 어떤 $n$에서 여기에 든다. [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 (2)를 세 회로망에 쓰면 등식을 얻는다.

**(2)** $c_o = c^1_o + c^2_o$이다. 무한으로 벗어날 확률과 유효 전도도의 (3)의 (ii)에 의해 $c_o(1 - F(o)) = \operatorname{Ceff}_\infty(o)$이고 두 조각에서도 같다. (1)에 넣어 정리하면
$$
F(o) = \frac{c^1_o F^1(o) + c^2_o F^2(o)}{c^1_o + c^2_o}
$$
이다. 곧 두 확률을 $c^1_o$, $c^2_o$의 비로 평균한 것이다. $c^1_o$, $c^2_o > 0$이고 두 확률이 $1$ 이하이므로, $F(o) = 1$인 것은 정확히 $F^1(o) = F^2(o) = 1$일 때이다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)의 (i)에 의해, $(V, c)$가 되돌아오는 회로망인 것은 정확히 두 조각이 모두 되돌아오는 회로망일 때이다.

**(3)** $\mathbb{Z}^2$에서 $c^1_o = 4$이고 [[lattice-walks-in-dimension-one-and-two|1차원과 2차원 격자의 걷기]]의 (2)에 의해 $F^1(o) = 1$이다. $\mathsf{T}_{2,2}$에서 $c^2_o = 2$이고 [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (2)에 의해 $F^2(o) = \frac{1}{2}$이다. 따라서 확률은 $\frac{4 \cdot 1 + 2 \cdot 1/2}{6} = \frac{5}{6}$이다.
:::

:::exercise[멀수록 전도도가 커지는 사분면]
$P$를 $x(1) \ge 0$, $x(2) \ge 0$인 $x \in \mathbb{Z}^2$ 전체의 집합이라 하자. $x \in P$이고 $i \in \{1, 2\}$일 때 $x$와 $x + e_i$ 사이의 전도도를 $\|x\|_1 + 1$로 두고, 나머지 쌍의 전도도는 $0$으로 둔다. 또 $n = \|x\|_1$에 대하여
$$
\begin{aligned}
\theta(x, x + e_i) &= \frac{x(i) + 1}{(n + 1)(n + 2)}, \\
\theta(x + e_i, x) &= -\theta(x, x + e_i)
\end{aligned}
$$
로 두고 나머지 순서쌍에서 $\theta = 0$으로 둔다.

1. $\theta$가 $0$에서 무한으로 가는 단위 흐름임을 보여라.
2. $\theta$의 에너지가 $1$ 이하임을 보이고, $1 - F(0) \ge \frac{1}{2}$임을 증명하라.
3. 전도도를 모두 $1$로 바꾸면 되돌아오는 회로망이 됨을 보여라.
:::

:::solution
**(1)** $\theta$는 정한 방법에 의해 반대칭 함수이다. $\|x\|_1 = n$이면 $x$에서 바깥으로 가는 두 값의 합은
$$
\frac{x(1) + x(2) + 2}{(n + 1)(n + 2)} = \frac{1}{n + 1}
$$
이다. $x = 0$이면 다른 이웃이 없으므로 $\operatorname{net}_\theta(0) = 1$이다. $n \ge 1$이면 $x(i) \ge 1$인 $i$마다 $x - e_i$에서 들어오는 값이 $\frac{x(i)}{n(n + 1)}$이고, $x(i) = 0$이면 이 식의 값도 $0$이다. 들어오는 값의 합은 $\frac{x(1) + x(2)}{n(n + 1)} = \frac{1}{n + 1}$이므로 $\operatorname{net}_\theta(x) = 0$이다.

**(2)** $\|x\|_1 = n$인 $x$에서 바깥으로 가는 변들을 본다. $x$가 이런 점 $n + 1$개를 움직일 때 $x(1)$과 $x(2)$는 각각 $0, \dots, n$을 한 번씩 갖는다. 전도도는 모두 $n + 1$이므로 이 변들의 에너지는
$$
\begin{aligned}
&\frac{2}{(n + 1)^3 (n + 2)^2} \sum_{j=1}^{n+1} j^2 \\
&\ = \frac{2n + 3}{3(n + 1)^2 (n + 2)} \\
&\ = \frac{1}{3} \Bigl( \frac{1}{(n + 1)^2} \\
&\qquad\quad + \frac{1}{(n + 1)(n + 2)} \Bigr)
\end{aligned}
$$
이다. $0 \le n \le N$에서 더한다. 망원 합으로
$$
\begin{gathered}
\sum_{n=0}^{N} \frac{1}{(n + 1)(n + 2)} \le 1, \\
\sum_{n=0}^{N} \frac{1}{(n + 1)^2} \le 1 + \sum_{n=1}^{N} \frac{1}{n(n + 1)} \\
\le 2
\end{gathered}
$$
이므로 합은 $\frac{1}{3}(2 + 1) = 1$ 이하이다. $P$의 유한 부분집합 $K$는 $\|x\|_1 \le N$인 점들의 집합에 들고, $K$의 점이 끝점인 변은 $\|x\|_1 \le N$인 $x$에서 바깥으로 가는 변이다. 따라서 모든 $K$에서 $\operatorname{En}_K(\theta) \le 1$이다.

이 회로망은 연결 회로망이고 $c_0 = 2$이다. [[flow-to-infinity|무한으로 가는 흐름]]의 (2)에서 $H = 1$로 두면 되돌아오지 않는 회로망이고 $1 - F(0) \ge \frac{1}{2 \cdot 1}$이다.

**(3)** 전도도를 $1$로 바꾼 것을 $(P, b)$라 하자. $P$의 서로 다른 두 점에서 $b$의 값은 $\mathbb{Z}^2$의 전도도와 같다. $\mathbb{Z}^2$은 되돌아오는 회로망이므로([[polya-theorem|폴리아 정리]]의 (1)) [[comparison-of-infinite-networks|무한 회로망의 비교]]의 (2)에 의해 $(P, b)$도 되돌아오는 회로망이다. 두 회로망에서 이어진 쌍은 같지만, 전도도의 비가 위로 유계가 아니어서 무한 회로망의 비교의 (3)을 쓸 수 없다.
:::

:::exercise[깊이마다 전도도가 달라지는 나무]
$a$, $b$는 자연수이고 $\beta$는 양의 실수이다. 나무 $\mathsf{T}_{a,b}$에서 깊이가 $k$인 점과 그 끝에 자연수 하나를 덧붙인 점 사이의 전도도를 $1$ 대신 $\beta^k$으로 바꾼 회로망을 생각하자.

1. $\emptyset$과 깊이가 $r$보다 큰 점들 사이의 유효저항이
   $$
   S_{r+1} = \sum_{k=0}^{r} \frac{1}{a (b\beta)^k}
   $$
   임을 증명하라.
2. 이 회로망이 되돌아오는 회로망인 것은 정확히 $b\beta \le 1$일 때이고, $b\beta > 1$이면 $F(\emptyset) = \frac{1}{b\beta}$임을 증명하라.
3. $\emptyset$이 아닌 점에서 깊이가 줄어드는 쪽으로 갈 확률을 구하고 (2)를 이 확률로 다시 말하라. 점마다 갈래가 둘인데도 되돌아오는 예를 들어라.
:::

:::solution
**(1)** $S_0 = 0$, $S_n = \sum_{k=0}^{n-1} \frac{1}{a(b\beta)^k}$으로 쓴다. 깊이가 $r$ 이하인 점 전체는 $D_r(\emptyset)$이다. $|t| \le r + 1$이면 $u(t) = 1 - \frac{S_{|t|}}{S_{r+1}}$, $|t| > r + 1$이면 $u(t) = 0$으로 둔다. $u(\emptyset) = 1$이고 깊이가 $r$보다 큰 점에서 $u = 0$이다.

$1 \le |t| = n \le r$인 $t$에서 조화임을 본다. 깊이가 $n - 1$인 이웃은 하나이고 전도도는 $\beta^{n-1}$이며, 깊이가 $n + 1$인 이웃은 $b$개이고 전도도는 $\beta^n$이다. $u$는 깊이가 $n - 1$에서 $n$으로 갈 때 $\frac{1}{a(b\beta)^{n-1} S_{r+1}}$, $n$에서 $n + 1$로 갈 때 $\frac{1}{a(b\beta)^n S_{r+1}}$만큼 줄어든다. 그래서 $t$로 들어오는 전류와 $t$에서 깊은 쪽으로 나가는 전류는
$$
\begin{gathered}
\frac{\beta^{n-1}}{a(b\beta)^{n-1} S_{r+1}} = \frac{1}{a\, b^{n-1} S_{r+1}}, \\
\frac{b\, \beta^n}{a(b\beta)^n S_{r+1}} = \frac{1}{a\, b^{n-1} S_{r+1}}
\end{gathered}
$$
로 같다. 따라서 $u$는 $\{\emptyset\}$과 깊이가 $r$보다 큰 점들 사이의 전압이다. $\emptyset$에서 나가는 전류는 이웃이 $a$개이고 전도도가 $1$이므로 $a \cdot \frac{1}{a S_{r+1}} = \frac{1}{S_{r+1}}$이고, 이것이 유효 전도도이다.

**(2)** $b\beta \le 1$이면 $S_{r+1} \ge \frac{r + 1}{a}$이므로 유효저항이 위로 유계가 아니고, [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 (3)의 (iii)에 의해 되돌아오는 회로망이다. $b\beta > 1$이면 $S_{r+1}$은 등비급수의 합
$$
\begin{aligned}
\operatorname{Reff}_\infty(\emptyset) &= \frac{1}{a} \cdot \frac{1}{1 - \frac{1}{b\beta}} \\
&= \frac{b\beta}{a(b\beta - 1)}
\end{aligned}
$$
로 수렴한다. 유효 전도도의 극한이 양수이므로 되돌아오지 않는 회로망이다. $c_\emptyset = a$이고, 같은 항목의 (4)에 의해 $1 - F(\emptyset) = \frac{b\beta - 1}{b\beta}$이므로 $F(\emptyset) = \frac{1}{b\beta}$이다.

**(3)** 깊이가 $n \ge 1$인 점에서 깊이가 줄어드는 쪽으로 갈 확률은
$$
\frac{\beta^{n-1}}{\beta^{n-1} + b\, \beta^n} = \frac{1}{1 + b\beta}
$$
이고 $n$에 따라 달라지지 않는다. $b\beta \le 1$은 이 확률이 $\frac{1}{2}$ 이상이라는 것과 같다. 곧 되돌아오는 것은 정확히 얕은 쪽으로 갈 확률이 절반 이상일 때이다. $a = b = 2$이고 $\beta = \frac{1}{2}$이면 점마다 갈래가 둘이지만 $b\beta = 1$이므로 되돌아온다. 전도도가 모두 $1$인 $\mathsf{T}_{2,2}$는 되돌아오지 않는다. 깊어질수록 전도도가 $0$에 가까워져서, [[comparison-of-infinite-networks|무한 회로망의 비교]]의 (3)의 $\alpha$로 쓸 양수가 없다.
:::

:::exercise[되돌아오는 두 회로망의 전도도를 더하기]
같은 점들 위의 두 되돌아오는 회로망의 전도도를 더하면 되돌아오는 회로망이 되는가? $0$ 이상인 정수 전체 위의 두 반직선 회로망
$$
\begin{gathered}
\gamma_k = \begin{cases} 2^k & (k\text{는 짝수}) \\ 1 & (k\text{는 홀수}), \end{cases} \\
\gamma'_k = \begin{cases} 1 & (k\text{는 짝수}) \\ 2^k & (k\text{는 홀수}) \end{cases}
\end{gathered}
$$
으로 답하고, 전도도를 더한 회로망에서 $F(0) \le \frac{3}{4}$임을 보여라.
:::

:::solution
되돌아오지 않게 될 수 있다. $k$에서의 값이 $\frac{1}{\gamma_k}$인 급수에는 $1$이 끝없이 나오므로 이 급수는 발산하고, $\frac{1}{\gamma'_k}$의 급수도 그렇다. [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (1)에 의해 두 회로망은 모두 되돌아오는 회로망이다.

전도도를 더하면 모든 $k$에서 $\gamma_k + \gamma'_k = 2^k + 1$이다. $\frac{1}{2^k + 1} < \frac{1}{2^k}$이므로 역수의 급수는 수렴하고 합은 $2$ 이하이다. 같은 (1)에 의해 이 회로망은 되돌아오지 않는 회로망이고 $\operatorname{Reff}_\infty(0) \le 2$이다. $0$과 $1$ 사이의 전도도는 $1 + 1 = 2$이므로
$$
1 - F(0) = \frac{1}{2 \operatorname{Reff}_\infty(0)} \ge \frac{1}{4}
$$
이다.

두 회로망은 저마다 저항이 $1$인 변을 끝없이 많이 갖고 있어서 되돌아온다. 그런 변의 자리가 서로 어긋나 있어서, 더하면 저항이 큰 자리가 하나도 남지 않는다.
:::

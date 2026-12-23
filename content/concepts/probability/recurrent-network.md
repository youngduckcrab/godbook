---
title: 되돌아오는 회로망
title_en: Recurrent and Transient Networks
aliases: [되돌아오는 회로망, 되돌아오지 않는 회로망, 재귀성, 재귀적인 걷기, 일시적인 걷기, 점으로 돌아올 확률, 처음 돌아오는 시각의 확률, recurrent network, transient network, recurrence, transience, return probability]
kind: definition
field: probability
msc: ["60J10", "60J45", "05C81"]
level: undergrad
summary: 회로망의 점 o 에서 출발한 걷기가 N 걸음 안에 o 로 돌아올 확률의 극한이 1 일 때 o 로 되돌아온다고 정의하고, 모든 점으로 되돌아오는 연결 회로망을 되돌아오는 회로망이라 한다. 유한한 연결 회로망은 되돌아오는 회로망이고, o 로 되돌아오면 어느 점에서 출발해도 o 에 닿을 확률의 극한이 1 이다.
requires: [weighted-network, path-space-of-a-network, hitting-probability-in-a-network, finite-networks-and-reversible-chains, first-hitting-path-space, mean-first-passage-and-recurrence-times, sum-over-a-finite-set, tail-of-a-sequence, limit-of-sum-and-product, limits-preserve-inequalities, monotone-convergence-theorem, well-ordering-principle, mathematical-induction, walk-on-an-interval, examples-of-networks]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.2 The question of recurrence (p.65, p.67); 2.1.3 Polya's original question (p.67), Exercise 2.1.1 (p.67); 2.1.7, Exercise 2.1.5, 2.1.6 (p.72); 2.3.2, Exercise 2.3.3 (p.95); 2.4.2 The type problem (p.102)"
    checked: original
    note: "출처 p.65 는 출발점으로 돌아오는 것이 확실하면 걷기를 recurrent, 돌아오지 않을 확률이 양수이면 transient 라 하고, 돌아오지 않을 확률을 p_esc 로 쓴다. p.102 는 무한 회로망의 걷기에 같은 말을 쓴다. 출처는 확률을 재는 공간을 따로 적지 않는다. 이 항목은 N 걸음 안에 돌아올 확률의 극한으로 정의했다. 출처 p.67 은 모든 점을 지난다는 폴리아의 정의와 출발점으로 돌아온다는 정의가 같다고 하면서 돌아올 때마다 목표 점에 닿을 기회가 있다는 논법을 말로 적고, Exercise 2.1.1(p.67)은 그 논법을 엄밀하게 쓰라고 한다. (3)이 이 연습문제와 이어지고, 증명은 이웃의 확률을 평균하는 다른 길이다. 예 '전도도가 두 배씩 커지는 반직선'은 Exercise 2.1.5(p.72)의 저항이 1/2^n 인 직선에서 오른쪽 절반만 남긴 것이고, Exercise 2.1.6(p.72)은 0 이상인 정수 위의 걷기가 언제 recurrent 인지를 묻는다. Exercise 2.3.3(p.95)은 오른쪽으로 갈 확률 p 가 1/2 보다 큰 직선 위의 걷기에서 0 에 닿을 확률이 x < 0 이면 1, x ≥ 0 이면 (q/p)^x 임을 보이고 transient 임을 보이라고 한다. 한쪽 이웃에서만 닿을 확률이 1 이라는 것이 반례 '이웃 하나에서만 닿을 확률이 1 인 점'과 같은 현상이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, Example 12.1 (p.475–476)"
    checked: original
    note: "출처 p.475 는 언젠가 돌아온다는 말을 조심해야 한다면서 무한히 긴 걷기의 집합 대신 길이 n 의 걷기만 쓰고, 시각 n 까지 처음 돌아왔을 확률 w_n 의 극한 w_* 를 언젠가 돌아올 확률로 정한다. F_N(o)의 극한으로 F(o)를 정한 것은 이 방법을 회로망에 옮긴 것이다. p.476 의 w_2n = f_2 + f_4 + … + f_2n 은 (1)의 (i)의 등식과 같은 것이다."
  - ref: novak-polya-random-walk-theorem
    loc: "1 Introduction (p.1)"
    checked: original
    note: "출처 p.1 은 처음 자리로 돌아올 확률이 1 인 걷기를 recurrent, 그렇지 않은 걷기를 transient 라 한다. 처음 자리에 있는 것은 돌아온 것으로 세지 않는다(2절, p.1)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $\operatorname{nb}(x)$, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$, $p(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. $0$부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다. $(V, c)$는 회로망이고 $o, x \in V$라 하자. $V$는 유한집합이어도 되고 무한집합이어도 된다. (3) 앞에서는 연결 회로망이라고 가정하지 않는다.

**돌아올 확률.** 자연수 $n$에 대하여 $\omega(n) = o$이고 $1 \le t < n$인 모든 $t$에서 $\omega(t) \ne o$인 $\omega \in \operatorname{Pa}_n(o)$ 전체의 집합의 확률 $\mathrm{P}^o_n$을 $f_n(o)$로 쓰고, $o$에서 출발한 걷기가 **시각 $n$에 처음 $o$로 돌아올 확률**이라 한다. $0$ 이상인 정수 $N$에 대하여
$$
\begin{aligned}
&F_N(o) = \mathrm{P}^o_N(\{\omega : \omega(t) = o\text{인} \\
&\qquad 1 \le t \le N\text{이 있다}\})
\end{aligned}
$$
로 쓴다. 곧 **$N$걸음 안에 $o$로 돌아올 확률**이다. 시각 $0$에 $o$에 있는 것은 돌아온 것으로 세지 않고, $o$의 고리를 따라 한 걸음에 $o$로 오는 것은 돌아온 것으로 센다. 아래 (1)에 의해 있는 극한
$$
F(o) = \lim_{N \to \infty} F_N(o)
$$
를 **$o$로 돌아올 확률**이라 한다.

**닿을 확률.** $0$ 이상인 정수 $N$에 대하여
$$
\begin{aligned}
&\operatorname{hit}_N(x, o) = \mathrm{P}^x_N(\{\omega : \omega(t) = o\text{인} \\
&\qquad 0 \le t \le N\text{이 있다}\}), \\
&\operatorname{hit}(x, o) = \lim_{N \to \infty} \operatorname{hit}_N(x, o)
\end{aligned}
$$
로 쓰고, $x$에서 출발한 걷기가 **$o$에 닿을 확률**이라 한다. 여기서는 시각 $0$도 센다.

**되돌아온다.** $F(o) = 1$일 때 $(V, c)$ 위의 무작위 걷기가 **$o$로 되돌아온다**고 한다. $(V, c)$가 연결 회로망이고 모든 점으로 되돌아올 때 $(V, c)$를 **되돌아오는 회로망**(recurrent network)이라 하고, 연결 회로망이지만 되돌아오는 회로망이 아닌 것을 **되돌아오지 않는 회로망**(transient network)이라 한다. recurrent를 "재귀적", transient를 "일시적"이라 옮기기도 한다. 이 정의의 확률은 모두 유한한 시각까지의 경로 공간에서 잰 확률의 극한이다. 끝없이 긴 경로의 집합에는 확률을 정하지 않으며, "확률 $1$로 되돌아온다"는 말은 $F(o) = 1$이라는 뜻이다.

다음이 성립한다.

1. (정해진다)
   - (i) $F_0(o) = 0$이고, 모든 $N$에서 $F_N(o) = \sum_{n=1}^{N} f_n(o)$이다. $0 \le F_N(o) \le F_{N+1}(o) \le 1$이므로 $F(o)$가 있고 $F_N(o) \le F(o) \le 1$이다.
   - (ii) $\operatorname{hit}_N(o, o) = \operatorname{hit}(o, o) = 1$이고, $x \ne o$이면 $\operatorname{hit}_0(x, o) = 0$이다. $0 \le \operatorname{hit}_N(x, o) \le \operatorname{hit}_{N+1}(x, o) \le 1$이므로 $\operatorname{hit}(x, o)$가 있고 $\operatorname{hit}_N(x, o) \le \operatorname{hit}(x, o) \le 1$이다.
   - (iii) (첫걸음) $x \ne o$이면
     $$
     \begin{aligned}
     &\operatorname{hit}_{N+1}(x, o) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y) \operatorname{hit}_N(y, o), \\
     &\operatorname{hit}(x, o) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y) \operatorname{hit}(y, o)
     \end{aligned}
     $$
     이고,
     $$
     \begin{aligned}
     &F_{N+1}(o) \\
     &\ = \sum_{y \in \operatorname{nb}(o)} p(o, y) \operatorname{hit}_N(y, o), \\
     &F(o) \\
     &\ = \sum_{y \in \operatorname{nb}(o)} p(o, y) \operatorname{hit}(y, o)
     \end{aligned}
     $$
     이다.
2. (정하는 자료) $f_n$, $F_N$, $F$, $\operatorname{hit}_N$, $\operatorname{hit}$는 전이확률만으로 정해진다. 따라서 양의 실수 $\kappa$에 대하여 $(V, \kappa c)$에서도 같은 값이다. $\varphi : V \to V'$과 $(V', c')$이 회로망과 전도도의 (6)의 것이면 $(V', c')$에서 $\varphi(o)$로 돌아올 확률은 $F(o)$이고 $\varphi(x)$에서 $\varphi(o)$에 닿을 확률은 $\operatorname{hit}(x, o)$이다.
3. (되돌아오면 어디서나 닿는다) $(V, c)$가 연결 회로망이면 다음 셋은 서로 동치이다.
   - (i) $o$로 되돌아온다.
   - (ii) $o$의 모든 이웃 $y$에서 $\operatorname{hit}(y, o) = 1$이다.
   - (iii) 모든 $x \in V$에서 $\operatorname{hit}(x, o) = 1$이다.
4. (유한한 회로망) $(V, c)$가 연결 회로망이고 $V$가 유한집합이면 $(V, c)$는 되돌아오는 회로망이고, 모든 $x, o \in V$에서 $\operatorname{hit}(x, o) = 1$이다. $V = \{o\}$이면 $F_1(o) = 1$이다.
5. (첫 도달 경로 공간과의 일치) $r$이 자연수이고 $V = \{1, \dots, r\}$이며 $P$가 회로망 위의 걷기와 경로 공간의 (7)의 전이행렬이라 하자. $j \in V$이고 $N$이 자연수이면, [[first-hitting-path-space|첫 도달 경로 공간]]의 기호로
   $$
   F_N(j) = \sum_{\zeta \in \mathcal{H}_j^{\{j\}}(N)} m_j^{\{j\}}(\zeta)
   $$
   이다. $(V, c)$가 연결 회로망이면 $(\mathcal{H}_j^{\{j\}}, m_j^{\{j\}})$는 이산 확률공간이고 모든 자연수 $N$에서
   $$
   \begin{aligned}
   F_N(j) &= P_j^{\{j\}}(T \le N), \\
   f_N(j) &= P_j^{\{j\}}(T = N)
   \end{aligned}
   $$
   이다.
:::

:::english
The network $(V, c)$, $\operatorname{nb}(x)$, loops and connected networks are those of the entry on networks and conductances, and $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$, $p(x, y)$ are those of the entry on walks and path spaces on a network. Limits of real sequences indexed from $0$ are those of the entry on the first exit point and the Dirichlet problem. Let $(V, c)$ be a network and $o, x \in V$. The set $V$ may be finite or infinite. Before (3), connectedness is not assumed.

**Return probabilities.** For a natural number $n$, let $f_n(o)$ be the probability under $\mathrm{P}^o_n$ of the set of all $\omega \in \operatorname{Pa}_n(o)$ with $\omega(n) = o$ and $\omega(t) \ne o$ for all $1 \le t < n$; it is the probability that the walk from $o$ **returns to $o$ for the first time at time $n$**. For an integer $N \ge 0$ let
$$
\begin{aligned}
&F_N(o) = \mathrm{P}^o_N(\{\omega : \omega(t) = o \\
&\qquad \text{for some } 1 \le t \le N\}),
\end{aligned}
$$
the probability of **returning to $o$ within $N$ steps**. Being at $o$ at time $0$ does not count as a return; a step along a loop at $o$ does. The limit
$$
F(o) = \lim_{N \to \infty} F_N(o),
$$
which exists by (1), is called the **return probability** of $o$.

**Hitting probabilities.** For an integer $N \ge 0$ let
$$
\begin{aligned}
&\operatorname{hit}_N(x, o) = \mathrm{P}^x_N(\{\omega : \omega(t) = o \\
&\qquad \text{for some } 0 \le t \le N\}), \\
&\operatorname{hit}(x, o) = \lim_{N \to \infty} \operatorname{hit}_N(x, o),
\end{aligned}
$$
the probability that the walk from $x$ **hits $o$**. Here time $0$ counts.

**Recurrence.** If $F(o) = 1$, the random walk on $(V, c)$ is said to be **recurrent at $o$**. A connected network that is recurrent at every point is a **recurrent network**; a connected network that is not recurrent is a **transient network**. All probabilities in this definition are limits of probabilities measured in path spaces up to a finite time. No probability is assigned to sets of infinite paths, and "returns with probability $1$" means $F(o) = 1$.

The following hold.

1. (Well defined)
   - (i) $F_0(o) = 0$ and $F_N(o) = \sum_{n=1}^{N} f_n(o)$ for all $N$. Since $0 \le F_N(o) \le F_{N+1}(o) \le 1$, the limit $F(o)$ exists and $F_N(o) \le F(o) \le 1$.
   - (ii) $\operatorname{hit}_N(o, o) = \operatorname{hit}(o, o) = 1$, and $\operatorname{hit}_0(x, o) = 0$ if $x \ne o$. Since $0 \le \operatorname{hit}_N(x, o) \le \operatorname{hit}_{N+1}(x, o) \le 1$, the limit $\operatorname{hit}(x, o)$ exists and $\operatorname{hit}_N(x, o) \le \operatorname{hit}(x, o) \le 1$.
   - (iii) (First step) If $x \ne o$, then
     $$
     \begin{aligned}
     &\operatorname{hit}_{N+1}(x, o) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y) \operatorname{hit}_N(y, o), \\
     &\operatorname{hit}(x, o) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y) \operatorname{hit}(y, o),
     \end{aligned}
     $$
     and
     $$
     \begin{aligned}
     &F_{N+1}(o) \\
     &\ = \sum_{y \in \operatorname{nb}(o)} p(o, y) \operatorname{hit}_N(y, o), \\
     &F(o) \\
     &\ = \sum_{y \in \operatorname{nb}(o)} p(o, y) \operatorname{hit}(y, o).
     \end{aligned}
     $$
2. (What they depend on) $f_n$, $F_N$, $F$, $\operatorname{hit}_N$ and $\operatorname{hit}$ are determined by the transition probabilities alone. Hence they are the same in $(V, \kappa c)$ for every positive real $\kappa$. If $\varphi : V \to V'$ and $(V', c')$ are as in (6) of the entry on networks and conductances, then in $(V', c')$ the return probability of $\varphi(o)$ is $F(o)$ and the probability of hitting $\varphi(o)$ from $\varphi(x)$ is $\operatorname{hit}(x, o)$.
3. (Recurrence means hitting from everywhere) If $(V, c)$ is connected, the following three are equivalent.
   - (i) The walk is recurrent at $o$.
   - (ii) $\operatorname{hit}(y, o) = 1$ for every neighbour $y$ of $o$.
   - (iii) $\operatorname{hit}(x, o) = 1$ for every $x \in V$.
4. (Finite networks) If $(V, c)$ is connected and $V$ is finite, then $(V, c)$ is a recurrent network and $\operatorname{hit}(x, o) = 1$ for all $x, o \in V$. If $V = \{o\}$, then $F_1(o) = 1$.
5. (Agreement with first-hitting path spaces) Let $r$ be a natural number, $V = \{1, \dots, r\}$, and let $P$ be the transition matrix of (7) of the entry on walks and path spaces on a network. If $j \in V$ and $N$ is a natural number, then in the notation of the entry on first-hitting path spaces
   $$
   F_N(j) = \sum_{\zeta \in \mathcal{H}_j^{\{j\}}(N)} m_j^{\{j\}}(\zeta).
   $$
   If $(V, c)$ is connected, then $(\mathcal{H}_j^{\{j\}}, m_j^{\{j\}})$ is a discrete probability space and for all natural numbers $N$
   $$
   \begin{aligned}
   F_N(j) &= P_j^{\{j\}}(T \le N), \\
   f_N(j) &= P_j^{\{j\}}(T = N).
   \end{aligned}
   $$
:::

## 직관

"언젠가 돌아온다"는 말에는 끝이 없습니다. 그런데 우리가 확률을 매긴 것은 정해진 걸음 수까지의 경로뿐입니다. 그래서 $N$걸음 안에 돌아올 확률을 먼저 재고, $N$을 키울 때 그 값이 어디로 가는지 봅니다. 걸음을 더 허락하면 돌아올 기회가 줄지 않으므로 이 값은 오르기만 하고, $1$을 넘지 못하니 극한이 있습니다. 그 극한이 $1$이면 되돌아온다고 합니다.

점이 유한 개이고 이어져 있으면 걷는 사람은 달아날 곳이 없습니다. 점이 무한히 많으면 사정이 다릅니다. 멀리 갈수록 바깥으로 가는 길이 넓어지는 회로망에서는 돌아올 확률의 극한이 $1$보다 작을 수 있습니다.

(3)은 한 점의 일이 모든 점으로 퍼진다는 뜻입니다. $1$ 이하인 수들의 평균이 $1$이면 그 수들은 모두 $1$이어야 합니다. $F(o) = 1$은 이웃들의 닿을 확률의 평균이 $1$이라는 말이니 이웃에서는 모두 $1$이고, 이웃의 이웃에서도 그렇고, 이렇게 이어진 점을 모두 지나갑니다.

## 성질의 증명

:::proof
회로망 위의 걷기와 경로 공간을 "걷기"로 줄여 부른다.

**(1)의 (i).** $N = 0$이면 $1 \le t \le 0$인 $t$가 없으므로 $F_0(o) = 0$이고, 빈 합도 $0$이다. $N \ge 1$이라 하자. $F_N(o)$를 정하는 사건의 원소 $\omega$에는 $\omega(t) = o$인 $1 \le t \le N$ 가운데 가장 작은 것이 있다([[well-ordering-principle|정렬 원리]]의 (3)). 그것이 $n$인 $\omega$ 전체는, $\{0, \dots, n\}$으로의 제한이 $f_n(o)$를 정하는 사건에 드는 $\omega \in \operatorname{Pa}_N(o)$ 전체이고, 걷기의 (2)에 의해 그 확률은 $f_n(o)$이다. $n = 1, \dots, N$에서 이 집합들은 서로소이고 합집합이 $F_N(o)$의 사건이므로 등식이 성립한다. $f_n(o) \ge 0$이므로 $F_N(o)$는 $N$에 대해 단조증가이고, 확률이므로 $1$ 이하이다. [[monotone-convergence-theorem]]의 (1)에 의해 극한이 있고 $F_N(o) \le F(o)$이며, [[limits-preserve-inequalities]]의 (3)에 의해 $F(o) \le 1$이다.

**(1)의 (ii).** $\omega \in \operatorname{Pa}_N(x)$이면 $\omega(0) = x$이다. 따라서 $x = o$이면 사건은 $\operatorname{Pa}_N(o)$ 전체이고, $x \ne o$이고 $N = 0$이면 사건은 공집합이다. $\{0, \dots, N\}$으로의 제한이 $\operatorname{hit}_N(x, o)$의 사건에 드는 $\omega \in \operatorname{Pa}_{N+1}(x)$는 $\operatorname{hit}_{N+1}(x, o)$의 사건에 들므로 걷기의 (2)에 의해 단조증가이다. 나머지는 (i)과 같다.

**(1)의 (iii).** $y \in \operatorname{nb}(x)$이고 $\eta \in \operatorname{Pa}_N(y)$이면 $\operatorname{pre}_x \eta$의 시각 $t \ge 1$에서의 값은 $\eta(t - 1)$이다. 따라서 $\operatorname{pre}_x \eta$가 시각 $1$부터 $N + 1$ 사이에 $o$에 있는 것은 정확히 $\eta$가 시각 $0$부터 $N$ 사이에 $o$에 있을 때이고, 이것은 $\operatorname{hit}_N(y, o)$를 정하는 사건이다. $x \ne o$이면 $\operatorname{hit}_{N+1}(x, o)$의 사건에서 시각 $0$은 빼도 된다. $x = o$이면 시각 $1$부터 본 것이 $F_{N+1}(o)$의 사건이다. 걷기의 (3)에 의해 $N$에서의 두 식을 얻는다. $\operatorname{nb}(x)$는 유한집합이므로 $N$을 키우면 [[limit-of-sum-and-product]]의 (1), (5)와 [[tail-of-a-sequence]]의 (2)에 의해 극한의 식을 얻는다.

**(2)의 증명.** $\operatorname{Pa}_n(x)$는 걷기의 (1)의 (i)에 의해 $p(\omega(h - 1), \omega(h)) > 0$인 열의 집합이고 $m^x_n$은 전이확률의 곱이므로, 모든 값이 전이확률로 정해진다. $(V, \kappa c)$의 전이확률은 $\frac{\kappa c(x, y)}{\kappa c_x} = p(x, y)$이다. 이름을 바꾸는 경우는 걷기의 (8)이다. $\varphi$가 단사이므로 $\omega(t) = o$인 것은 정확히 $\varphi(\omega(t)) = \varphi(o)$일 때이다.

**(3)의 증명.** 먼저 다음 (가)를 보인다. (가) $z \in V$이고 $\sum_{y \in \operatorname{nb}(z)} p(z, y) \operatorname{hit}(y, o) = 1$이면 모든 $y \in \operatorname{nb}(z)$에서 $\operatorname{hit}(y, o) = 1$이다. 걷기의 (1)의 (i)에 의해 $\sum_{y \in \operatorname{nb}(z)} p(z, y) = 1$이므로 $\sum_{y \in \operatorname{nb}(z)} p(z, y)(1 - \operatorname{hit}(y, o)) = 0$이다. 모든 항이 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 각 항은 합 이하이고 따라서 $0$이다. $p(z, y) > 0$이므로 $\operatorname{hit}(y, o) = 1$이다.

(i)을 가정하면 (1)의 (iii)의 마지막 식과 (가)에서 (ii)를 얻는다. (ii)를 가정하면 같은 식에서 $F(o) = \sum_{y \in \operatorname{nb}(o)} p(o, y) = 1$이다. (iii)에서 (ii)는 분명하다. (ii)를 가정하고 (iii)을 보이자. $S = \{x \in V : \operatorname{hit}(x, o) = 1\}$이라 하면 $o \in S$이다. $x \in S$이면 $\operatorname{nb}(x) \subseteq S$이다. $x = o$이면 이것은 (ii)이고, $x \ne o$이면 (1)의 (iii)의 둘째 식과 (가)에서 따른다. $x \in V$라 하자. 연결 회로망이므로 $o$에서 $x$로 가는 $n$걸음 경로 $\omega$가 있다. $\omega(0) = o \in S$이고 $\omega(h - 1) \in S$이면 $\omega(h) \in \operatorname{nb}(\omega(h - 1)) \subseteq S$이므로 [[mathematical-induction|수학적 귀납법]]에 의해 $x = \omega(n) \in S$이다.

**(4)의 증명.** $V = \{o\}$이면 회로망과 전도도의 (1)의 (i)에 의해 $\operatorname{nb}(o) = \{o\}$이고 $p(o, o) = 1$이므로, (1)의 (iii)에서 $F_1(o) = p(o, o) \operatorname{hit}_0(o, o) = 1$이다. $F_1(o) \le F(o) \le 1$이므로 $F(o) = 1$이다. $V$가 두 점 이상이라 하고 $D = V - \{o\}$로 둔다. $D$는 $V$가 아닌 유한 부분집합이고 $V - D = \{o\}$이다. $\omega \in \operatorname{Pa}_N(x)$가 $\operatorname{hit}_N(x, o)$의 사건에 들면, $\omega(t) = o$인 가장 작은 $t$에서 $0 \le j < t$인 모든 $j$에 대해 $\omega(j) \in D$이므로 $\omega$는 $h^D_{V-D,N}(x)$의 사건에 든다. 거꾸로도 분명하다. 따라서 $\operatorname{hit}_N(x, o) = h^D_{V-D,N}(x)$이고, 처음 벗어나는 점의 확률과 디리클레 문제의 (3)에 의해 $\operatorname{hit}(x, o) = h^D_{V-D}(x) = 1$이다. (3)에 의해 $o$로 되돌아온다. $o$는 아무 점이므로 되돌아오는 회로망이다.

**(5)의 증명.** $A = \{j\}$로 둔다. 걷기의 (7)에 의해 $F_N(j)$는 $\omega(h) = j$인 $1 \le h \le N$이 있는 $\omega \in \Omega_N$ 전체의 확률 $P_{j,N}$이다. 첫 도달 경로 공간의 (3)의 (ii)가 첫 등식이다. $(V, c)$가 연결 회로망이면 [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (2)에 의해 $P$는 에르고딕 연쇄이고, [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (1)에 의해 이산 확률공간이다. $\mathcal{H}_j^{\{j\}}(N)$은 $T \le N$인 원소 전체이므로 둘째 식을 얻는다. (1)의 (i)에 의해 $f_N(j) = F_N(j) - F_{N-1}(j)$이고, 이것은 $T \le N$이면서 $T \le N - 1$이 아닌 원소의 확률이다. $N = 1$이면 $F_0(j) = 0$이고 $T \ge 1$이다.
:::

## 예시와 반례

:::example[고리가 있는 두 점]
$V = \{1, 2\}$, $c(1, 1) = c(1, 2) = c(2, 1) = 1$, $c(2, 2) = 2$라 합시다. $1$에서는 확률 $\frac{1}{2}$로 고리를 따라 곧바로 돌아오고, $\frac{1}{2}$로 $2$에 갑니다. $2$에서는 확률 $\frac{2}{3}$로 머뭅니다. $N \ge 1$걸음 안에 돌아오지 못하는 것은 $2$로 간 뒤 $N - 1$걸음을 내리 머물 때뿐이므로 $F_N(1) = 1 - \frac{1}{2}\left(\frac{2}{3}\right)^{N-1}$입니다. 모든 $N$에서 $1$보다 작지만 극한은 $1$이므로 되돌아옵니다.
:::

:::example[전도도가 두 배씩 커지는 반직선]
$c(k, k + 1) = 2^k$ ($k \ge 0$)인 반직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $0$의 이웃은 $1$뿐이므로 $F(0) = \operatorname{hit}(1, 0)$입니다. [[walk-on-an-interval|구간 위의 걷기]]의 (4)에서 $R_k = \sum_{i=1}^{k} 2^{-(i-1)} = 2 - 2^{1-k}$는 $2$로 수렴하고 $R_1 = 1$이므로 $\operatorname{hit}(1, 0) = 1 - \frac{1}{2} = \frac{1}{2}$입니다. $F(0) = \frac{1}{2}$이고, 되돌아오지 않는 회로망입니다. 같은 자리에서 전도도가 모두 $1$이면 $R_k = k$가 위로 유계가 아니므로 $\operatorname{hit}(1, 0) = 1$이고 $0$으로 되돌아옵니다.
:::

:::counterexample[이웃 하나에서만 닿을 확률이 1 인 점]
(3)의 (ii)는 모든 이웃을 봅니다. 앞의 전도도가 $2^k$인 반직선에서 $o = 1$이라 합시다. $0$에서는 첫걸음에 반드시 $1$로 가므로 $\operatorname{hit}(0, 1) = 1$입니다. 그러나 다른 이웃 $2$에서는 구간 위의 걷기의 (4)를 점 $1$에서 시작하는 반직선에 쓰면 저항의 합이 $\sum_{i \ge 1} 2^{-i} = 1$이고 첫 저항이 $\frac{1}{2}$이므로 $\operatorname{hit}(2, 1) = \frac{1}{2}$입니다. $c_1 = 3$이므로 $F(1) = \frac{1}{3} \cdot 1 + \frac{2}{3} \cdot \frac{1}{2} = \frac{2}{3}$입니다.
:::

:::counterexample[이어지지 않은 두 조각]
앞의 전도도가 $2^k$인 반직선에 고리만 있는 점 $\ast$를 하나 더해 $V = \{0, 1, 2, \dots\} \cup \{\ast\}$로 둡시다. $F(\ast) = 1$이지만 $F(0) = \frac{1}{2}$이고, $\operatorname{hit}(0, \ast) = 0$입니다. 연결 회로망이 아니면 점마다 답이 다를 수 있고 (3)도 성립하지 않습니다.
:::

## 확인 질문

:::check[유한한 연결 회로망에서 $F_N(o) = 1$ 인 자연수 $N$ 이 언제나 있는가?]
아닙니다. 예시의 고리가 있는 두 점에서는 모든 $N$에서 $F_N(1) < 1$입니다. (4)가 말하는 것은 극한이 $1$이라는 것입니다. 점이 하나이면 $F_1(o) = 1$이고, 고리가 없는 두 점짜리 연결 회로망이면 $F_2(o) = 1$입니다.
:::

:::check[$o$ 에 고리를 하나 더 달면 $F(o)$ 는 어떻게 되는가?]
고리의 전도도를 $s$만큼 키우면 $c_o$가 $c_o + s$가 되고, 다른 점에서 $o$에 닿을 확률은 $o$에 닿기 전의 걸음만으로 정해지므로 그대로입니다. (1)의 (iii)의 마지막 식을 $1$에서 빼면 $1 - F(o) = \sum_{y \in \operatorname{nb}(o)} p(o, y)(1 - \operatorname{hit}(y, o))$이고 $y = o$인 항은 $0$이므로, $1 - F(o)$는 $\frac{c_o}{c_o + s}$배가 됩니다. $F(o)$는 줄지 않고, $F(o) = 1$인지 아닌지는 바뀌지 않습니다.
:::

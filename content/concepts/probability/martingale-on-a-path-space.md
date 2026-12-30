---
title: 무한 시각의 마팅게일
title_en: Martingale on a Path Space
aliases: [경로 공간 위의 마팅게일, 상방 마팅게일, 하방 마팅게일, 우마팅게일, 열마팅게일, martingale, submartingale, supermartingale, martingale in discrete time, orthogonality of martingale increments]
kind: definition
field: probability
msc: ["60G42"]
level: undergrad
summary: "시각이 0, 1, 2, … 로 끝없이 이어지는 경로 공간 위에 마팅게일, 하방 마팅게일, 상방 마팅게일을 정한다. 시각 N 까지 자르면 유한 시각의 마팅게일과 같다는 것을 보이고, 판돈 걸기, 볼록한 함수와의 관계, 증분의 직교를 옮겨 오며, 연쇄의 함수와 독립인 좌표의 합·곱에서 마팅게일을 얻는다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, independent-coordinates-and-transfer, markov-chain-on-countable-states, finite-martingale, expectation-of-product-of-independent, absolutely-summable-function, indicator-function, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 1절, Definition 1.3 (p.95), Example 1.4 (p.95–96), Proposition 1.7 (p.96), 2절, Definition 2.1, Remark 2.2, Example 2.3, Proposition 2.4, Corollary 2.5 (p.101)"
    checked: original
    note: "출처는 늘어나는 시그마대수의 열과 조건부 기댓값으로 마팅게일(Definition 1.3)과 하방·상방 마팅게일(Definition 2.1)을 정한다. 이 항목은 시각 n 까지의 좌표만 역사로 쓰고, 조건부 기댓값 대신 [u] 위의 기댓값을 비교한다. (4)는 Corollary 2.5 에 해당한다. 출처는 Proposition 2.4 의 볼록함수에서 끌어내고, 이 항목은 양의 부분을 직접 견주고 절댓값과 제곱은 유한 시각의 결과를 옮긴다. (7)의 합은 Example 1.4 를 평균이 0 이 아닌 경우로 고친 것이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Example 2.4.7 (p.33), 6.7절, Definition 6.7.1 (p.93), Example 6.7.3 (p.94), Theorem 6.7.5 의 증명 (p.95–96)"
    checked: original
    note: "Example 6.7.3 은 Pψ = ψ 이면 ψ(X_n) 이 마팅게일이라는 것이고, (6)은 이것을 시각마다 다른 함수와 부등식까지 넓힌 것이다. (5)의 등식은 Theorem 6.7.5 의 증명 안에서 쓰인다. 예시 '두 배씩 거는 내기'는 Example 2.4.7 의 X_{n+1} = 2B_{n+1}X_n 과 같은 대상이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1절, Example 6.15 (p.241), Example 6.16 (p.241–242)"
    checked: original
    note: "출처는 다음 판 뒤의 조건부 기댓값이 지금 가진 돈과 같은 내기를 공정하다고 하고 martingale 이라고도 부른다. 예시 '공정한 걷기와 그 제곱'의 걷기와, 반례 '확률을 바꾸면 달라지는 성질'에서 앞면의 확률이 1/2 보다 작은 경우가 Example 6.15 에 있다. Example 6.16 은 사고파는 규칙을 정해 두어도 기댓값이 유리해지지 않는다는 이야기이고, (3)의 (ii)와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간, 좌표, $[u]$, $F$로 정해지는 집합, 일관된 족은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, $F$의 함수와 기댓값 $\mathbb{E}$는 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 것이다. $S$는 공집합이 아닌 가산집합이고, 시각의 집합은 $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$이며, $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C} = \mathcal{C}_{\mathbb{Z}_{\ge 0},S}$이다. 좌표는 $X_0, X_1, \dots$이고, $P$는 $\mathcal{C}$ 위의 확률이며 $(\pi_F)$는 $P$를 정하는 일관된 족이다. $\{0, \dots, n\}$은 $0$ 이상 $n$ 이하인 정수의 집합이다. $m$, $n$, $N$은 $0$ 이상인 정수이다. 실수 $z$에 대하여 $z^+ = \max\{z, 0\}$으로 쓴다.

**마팅게일.** 함수 $M_n : \Omega \to \mathbb{R}$의 열 $(M_n)_{n \ge 0}$이 다음 셋을 만족하면 $P$에 대한 **마팅게일**(martingale)이라 한다.

- (a) 모든 $n$에서 $M_n$은 $\{0, \dots, n\}$의 함수이다.
- (b) 모든 $n$에서 $M_n$은 적분가능하다.
- (c) 모든 $n$과 모든 $u : \{0, \dots, n\} \to S$에서
  $$
  \mathbb{E}(M_{n+1}\,\chi_{[u]}) = \mathbb{E}(M_n\,\chi_{[u]})
  $$
  이다.

(c)의 등호를 $\ge$로 바꾼 셋을 만족하면 **하방 마팅게일**(submartingale), $\le$로 바꾼 셋을 만족하면 **상방 마팅게일**(supermartingale)이라 한다. $(M_n)$이 상방 마팅게일인 것은 정확히 $(-M_n)$이 하방 마팅게일일 때이고, 마팅게일인 것은 정확히 하방 마팅게일이면서 상방 마팅게일일 때이다.

다음이 성립한다.

1. (유한 시각의 마팅게일과의 관계) (a)를 만족하는 열 $(M_n)$에서 $M_n(x) = g_n(x|_{\{0, \dots, n\}})$이라 하고, $0 \le n \le N$일 때 $w \in S^{\{0, \dots, N\}}$에서의 값이 $g_n(w|_{\{0, \dots, n\}})$인 함수를 $g_{N,n}$이라 하자. $(M_n)$이 마팅게일인 것은 정확히 모든 $N$에서 $g_{N,0}, \dots, g_{N,N}$이 이산 확률공간 $(S^{\{0, \dots, N\}}, \pi_{\{0, \dots, N\}})$ 위에서 좌표들을 역사의 자료로 하는 [[finite-martingale|유한 시각의 마팅게일]]일 때이다. 하방 마팅게일도 그 항목의 하방 마팅게일과 같은 방법으로 대응한다.
2. (시각과 곱) $m \le n$이고 $Y : \Omega \to \mathbb{R}$가 $\{0, \dots, m\}$의 함수이며 유계라 하자. $(M_n)$이 마팅게일이면 $\mathbb{E}(M_n Y) = \mathbb{E}(M_m Y)$이다. $Y \ge 0$이면, 하방 마팅게일에서 $\mathbb{E}(M_n Y) \ge \mathbb{E}(M_m Y)$이고 상방 마팅게일에서 $\mathbb{E}(M_n Y) \le \mathbb{E}(M_m Y)$이다. 특히 $\mathbb{E}(M_n)$은 $n$이 커질 때 마팅게일이면 일정하고, 하방 마팅게일이면 줄지 않으며, 상방 마팅게일이면 늘지 않는다.
3. (일차결합과 판돈)
   - (i) 상수함수의 열 $M_n = c$는 마팅게일이다. $(M_n)$, $(M'_n)$이 마팅게일이고 $c$가 실수이면 $(cM_n + M'_n)$도 마팅게일이다. 하방 마팅게일과 상방 마팅게일에서는 $c \ge 0$일 때 같은 말이 성립한다.
   - (ii) 자연수 $s$마다 $\{0, \dots, s-1\}$의 함수이고 유계인 $B_s : \Omega \to \mathbb{R}$가 정해져 있다고 하고
     $$
     \begin{aligned}
     &G_n = M_0 \\
     &\quad + \sum_{s=1}^{n} B_s\,(M_s - M_{s-1})
     \end{aligned}
     $$
     로 두자. $(M_n)$이 마팅게일이면 $(G_n)$도 마팅게일이다. 모든 $B_s \ge 0$이면, $(M_n)$이 하방(상방) 마팅게일일 때 $(G_n)$도 하방(상방) 마팅게일이다.
4. (양의 부분, 절댓값, 제곱) $(M_n)$이 하방 마팅게일이고 $a$가 실수이면 $((M_n - a)^+)$는 하방 마팅게일이다. $(M_n)$이 마팅게일이면 $(|M_n|)$은 하방 마팅게일이고, 이에 더해 모든 $M_n^2$이 적분가능하면 $(M_n^2)$도 하방 마팅게일이다.
5. (증분의 직교) $(M_n)$이 마팅게일이고 모든 $M_n^2$이 적분가능하며 $m \le n$이라 하자. $M_m M_n$은 적분가능하고 $\mathbb{E}(M_m M_n) = \mathbb{E}(M_m^2)$이다. 따라서
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((M_n - M_m)^2\bigr) \\
   &\quad = \mathbb{E}(M_n^2) - \mathbb{E}(M_m^2) \\
   &\quad = \sum_{k=m}^{n-1} \mathbb{E}\bigl((M_{k+1} - M_k)^2\bigr)
   \end{aligned}
   $$
   이다.
6. (연쇄의 함수) $P$가 처음 분포가 $\nu$이고 전이함수가 $p$인 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 확률 $P_\nu$라 하고, 함수 $h_n : S \to \mathbb{R}$($n \ge 0$)에 대하여 모든 $h_n(X_n)$이 적분가능하다고 하자. $P_\nu(X_n = i) > 0$이면 $\sum_{j \in S} p(i, j)\,|h_{n+1}(j)| < \infty$이다. $(h_n(X_n))$이 마팅게일인 것은 정확히 $P_\nu(X_n = i) > 0$인 모든 $n$과 $i$에서
   $$
   \sum_{j \in S} p(i, j)\,h_{n+1}(j) = h_n(i)
   $$
   일 때이다. 등호를 $\ge$, $\le$로 바꾸면 하방 마팅게일, 상방 마팅게일의 판정이 된다. 특히 $h$가 모든 $h(X_n)$이 적분가능하고 모든 $i$에서 $\sum_{j \in S} p(i,j)\,|h(j)| < \infty$, $\sum_{j \in S} p(i, j)\,h(j) = h(i)$인 함수이면 $(h(X_n))$은 마팅게일이다.
7. (독립인 좌표) $P$가 이산 확률공간들 $(S, \rho_t)$가 정하는, 좌표가 서로 독립인 확률이라 하자([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)). 자연수 $n$마다 함수 $f_n : S \to \mathbb{R}$가 정해져 있고 $\xi_n = f_n(X_n)$이 적분가능하다고 하자.
   - (i) $Y : \Omega \to \mathbb{R}$가 $\{0, \dots, n-1\}$의 함수이고 적분가능하면 $\xi_n Y$는 적분가능하고 $\mathbb{E}(\xi_n Y) = \mathbb{E}(\xi_n)\,\mathbb{E}(Y)$이다.
   - (ii) $c$가 실수이면 $M_n = c + \sum_{k=1}^{n} (\xi_k - \mathbb{E}(\xi_k))$로 정한 $(M_n)$은 마팅게일이다.
   - (iii) 모든 $n$에서 $\mathbb{E}(\xi_n) = 1$이면 $M_0 = 1$, $M_n = \xi_1 \cdots \xi_n$으로 정한 $(M_n)$은 마팅게일이다.
:::

:::english
Path space, coordinates, $[u]$, sets determined by $F$ and consistent families are as in the entry on path space over countably many times; functions of $F$ and the expectation $\mathbb{E}$ are as in the entry on expectation on a path space. $S$ is a nonempty countable set, the set of times is $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$, $\Omega = S^{\mathbb{Z}_{\ge 0}}$ and $\mathcal{C} = \mathcal{C}_{\mathbb{Z}_{\ge 0},S}$. The coordinates are $X_0, X_1, \dots$, $P$ is a probability on $\mathcal{C}$, and $(\pi_F)$ is the consistent family determining $P$. $\{0, \dots, n\}$ is the set of integers from $0$ to $n$. $m$, $n$, $N$ are nonnegative integers. For a real number $z$ we write $z^+ = \max\{z, 0\}$.

**Martingale.** A sequence $(M_n)_{n \ge 0}$ of functions $M_n : \Omega \to \mathbb{R}$ is a **martingale** with respect to $P$ if it satisfies the following three conditions.

- (a) For every $n$, $M_n$ is a function of $\{0, \dots, n\}$.
- (b) For every $n$, $M_n$ is integrable.
- (c) For every $n$ and every $u : \{0, \dots, n\} \to S$,
  $$
  \mathbb{E}(M_{n+1}\,\chi_{[u]}) = \mathbb{E}(M_n\,\chi_{[u]}).
  $$

If the three conditions hold with $\ge$ in place of the equality in (c), the sequence is a **submartingale**; with $\le$, a **supermartingale**. $(M_n)$ is a supermartingale exactly when $(-M_n)$ is a submartingale, and a martingale exactly when it is both a submartingale and a supermartingale.

The following hold.

1. (Relation to finite-time martingales) For a sequence $(M_n)$ satisfying (a) let $M_n(x) = g_n(x|_{\{0, \dots, n\}})$, and for $0 \le n \le N$ let $g_{N,n}$ be the function whose value at $w \in S^{\{0, \dots, N\}}$ is $g_n(w|_{\{0, \dots, n\}})$. Then $(M_n)$ is a martingale exactly when, for every $N$, $g_{N,0}, \dots, g_{N,N}$ is a finite-time martingale on the discrete probability space $(S^{\{0, \dots, N\}}, \pi_{\{0, \dots, N\}})$ with the coordinates as the history data. Submartingales correspond in the same way to the submartingales of that entry.
2. (Times and products) Let $m \le n$ and let $Y : \Omega \to \mathbb{R}$ be a bounded function of $\{0, \dots, m\}$. If $(M_n)$ is a martingale, then $\mathbb{E}(M_n Y) = \mathbb{E}(M_m Y)$. If $Y \ge 0$, then $\mathbb{E}(M_n Y) \ge \mathbb{E}(M_m Y)$ for a submartingale and $\mathbb{E}(M_n Y) \le \mathbb{E}(M_m Y)$ for a supermartingale. In particular, as $n$ grows, $\mathbb{E}(M_n)$ is constant for a martingale, does not decrease for a submartingale, and does not increase for a supermartingale.
3. (Linear combinations and stakes)
   - (i) The constant sequence $M_n = c$ is a martingale. If $(M_n)$, $(M'_n)$ are martingales and $c$ is a real number, then $(cM_n + M'_n)$ is a martingale. For submartingales and for supermartingales the same holds when $c \ge 0$.
   - (ii) Let a bounded function $B_s : \Omega \to \mathbb{R}$ of $\{0, \dots, s-1\}$ be given for each natural number $s$, and put
     $$
     \begin{aligned}
     &G_n = M_0 \\
     &\quad + \sum_{s=1}^{n} B_s\,(M_s - M_{s-1}).
     \end{aligned}
     $$
     If $(M_n)$ is a martingale, so is $(G_n)$. If all $B_s \ge 0$ and $(M_n)$ is a submartingale (supermartingale), then $(G_n)$ is a submartingale (supermartingale).
4. (Positive part, absolute value, square) If $(M_n)$ is a submartingale and $a$ is a real number, then $((M_n - a)^+)$ is a submartingale. If $(M_n)$ is a martingale, then $(|M_n|)$ is a submartingale, and if moreover every $M_n^2$ is integrable, then $(M_n^2)$ is a submartingale.
5. (Orthogonality of increments) Let $(M_n)$ be a martingale with every $M_n^2$ integrable, and let $m \le n$. Then $M_m M_n$ is integrable and $\mathbb{E}(M_m M_n) = \mathbb{E}(M_m^2)$. Hence
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((M_n - M_m)^2\bigr) \\
   &\quad = \mathbb{E}(M_n^2) - \mathbb{E}(M_m^2) \\
   &\quad = \sum_{k=m}^{n-1} \mathbb{E}\bigl((M_{k+1} - M_k)^2\bigr).
   \end{aligned}
   $$
6. (Functions of a chain) Let $P$ be the probability $P_\nu$ of the Markov chain on countably many states with initial distribution $\nu$ and transition function $p$, and let $h_n : S \to \mathbb{R}$ ($n \ge 0$) be functions such that every $h_n(X_n)$ is integrable. If $P_\nu(X_n = i) > 0$, then $\sum_{j \in S} p(i, j)\,|h_{n+1}(j)| < \infty$. $(h_n(X_n))$ is a martingale exactly when
   $$
   \sum_{j \in S} p(i, j)\,h_{n+1}(j) = h_n(i)
   $$
   for all $n$ and $i$ with $P_\nu(X_n = i) > 0$. Replacing the equality by $\ge$ or $\le$ gives the criteria for submartingales and supermartingales. In particular, if $h$ is a function such that every $h(X_n)$ is integrable and $\sum_{j \in S} p(i,j)\,|h(j)| < \infty$, $\sum_{j \in S} p(i, j)\,h(j) = h(i)$ for every $i$, then $(h(X_n))$ is a martingale.
7. (Independent coordinates) Let $P$ be the probability with independent coordinates determined by discrete probability spaces $(S, \rho_t)$ (part (1) of the entry on independent coordinates and transfer). For each natural number $n$ let a function $f_n : S \to \mathbb{R}$ be given such that $\xi_n = f_n(X_n)$ is integrable.
   - (i) If $Y : \Omega \to \mathbb{R}$ is an integrable function of $\{0, \dots, n-1\}$, then $\xi_n Y$ is integrable and $\mathbb{E}(\xi_n Y) = \mathbb{E}(\xi_n)\,\mathbb{E}(Y)$.
   - (ii) If $c$ is a real number, then $M_n = c + \sum_{k=1}^{n} (\xi_k - \mathbb{E}(\xi_k))$ defines a martingale $(M_n)$.
   - (iii) If $\mathbb{E}(\xi_n) = 1$ for every $n$, then $M_0 = 1$, $M_n = \xi_1 \cdots \xi_n$ defines a martingale $(M_n)$.
:::

## 직관

마팅게일은 공정한 내기에서 한 사람이 가진 돈을 적은 것입니다. 지금까지의 일이 $u$로 정해졌다고 할 때 다음 판이 끝난 뒤의 돈의 평균이 지금의 돈과 같습니다. (c)는 이 말을 확률로 나누지 않고 적은 것입니다. $[u]$ 위에서 $M_n$은 상수이므로 오른쪽은 그 상수에 $P([u])$를 곱한 값이고, $P([u]) > 0$이면 양변을 $P([u])$로 나누어 "평균이 지금의 값과 같다"를 얻습니다. $P([u]) = 0$이면 양변이 모두 $0$이므로 따로 말할 것이 없습니다.

[[finite-martingale|유한 시각의 마팅게일]]과 다른 점은 내기가 끝나는 시각 $N$을 미리 정하지 않는 것뿐입니다. (1)은 시각 $N$까지만 보면 두 정의가 같다는 말입니다. 그래서 유한한 시각에 관한 사실은 새로 증명하지 않고 가져옵니다. 새로 할 수 있게 되는 것은 $n$을 끝없이 키웠을 때의 물음입니다. 언젠가 멈추는 내기의 평균은 어떻게 되는지, 가진 돈은 어떤 값으로 다가가는지를 물을 수 있습니다.

이름의 방향은 헷갈리기 쉽습니다. 하방 마팅게일은 평균이 늘어나는 쪽이고 상방 마팅게일은 평균이 줄어드는 쪽입니다. 지금의 값이 앞날의 평균보다 아래에 있으면 하방, 위에 있으면 상방이라고 기억하면 됩니다. 카지노에서 내기를 하는 손님의 돈은 상방 마팅게일입니다.

(5)는 피타고라스 정리와 닮았습니다. 서로 겹치지 않는 시각의 증분을 곱해 평균을 내면 $0$이므로, 증분의 제곱의 평균을 모두 더하면 전체의 제곱의 평균이 됩니다. 서로 독립이 아니어도 분산을 더할 수 있다는 뜻입니다. (6)과 (7)은 마팅게일을 만드는 두 가지 길입니다. 연쇄에서는 한 걸음 뒤의 평균이 자기 자신인 함수를 찾으면 되고(회로망에서는 [[harmonic-functions-and-martingales|조화함수와 마팅게일]]에서 유한한 시각까지 본 것입니다), 독립인 좌표에서는 평균을 뺀 것을 더하거나 평균이 $1$인 것을 곱하면 됩니다.

## 증명

:::idea
$M_n$과 $M_{n+1}\chi_{[u]}$는 모두 유한한 시각의 함수이므로 그 기댓값은 $S^{\{0, \dots, N\}}$ 위의 이산 확률공간에서 셈한 것과 같다. 이것으로 (1)을 얻으면 (2), (3)과 (4)의 절댓값, 제곱은 유한 시각의 결과를 옮긴 것이다. (5)에서는 $M_m$이 유계가 아닐 수 있어 (2)를 그대로 쓰지 못하므로, 시각 $m$까지의 역사로 나누어 $M_m$을 조각마다 상수로 만든다. (6)과 (7)은 (c)의 왼쪽을 직접 셈한다.
:::

:::hint
$w \in S^{\{0, \dots, N\}}$ 가운데 $\{0, \dots, n\}$으로 제한한 것이 $u$인 것 전체의 집합은 유한 시각의 마팅게일에서 쓰는 사건 $\{Z_{\le n} = u\}$이다.
:::

:::hint
(5)에서 $[u]$ 위의 $M_m$의 값을 $c_u$라 하면 $\mathbb{E}(M_m M_n \chi_{[u]}) = c_u\,\mathbb{E}(M_n \chi_{[u]})$이다. 여기에 (2)를 쓴다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 번호를 "기댓값의 (n)"으로, [[finite-martingale|유한 시각의 마팅게일]]의 번호를 "유한 마팅게일의 (n)"으로 인용한다. 정의 바로 뒤의 두 문장은 $-1$을 곱하면 (c)의 부등호의 방향이 바뀐다는 것과, 두 부등식이 함께 성립하는 것이 등식이라는 데서 나온다.

**(1)** $Z_t(w) = w(t)$를 역사의 자료로 두면 $Z_{\le n}(w) = w|_{\{0, \dots, n\}}$이다. 따라서 $g_{N,n}$은 시각 $n$까지로 정해진다. $M_n(x) = g_{N,n}(x|_{\{0, \dots, N\}})$이므로 기댓값의 (1)의 (i)에 의해 $M_n$이 적분가능한 것은 정확히 $g_{N,n}$의 기댓값이 있을 때이다. $n < N$이고 $u \in S^{\{0, \dots, n\}}$일 때 $A = \{Z_{\le n} = u\}$로 두면 $\chi_{[u]}(x) = \chi_A(x|_{\{0, \dots, N\}})$이므로, 같은 곳에 의해 $\mathbb{E}(M_{n+1}\chi_{[u]})$와 $\mathbb{E}(M_n\chi_{[u]})$는 각각 $S^{\{0, \dots, N\}}$ 위의 $g_{N,n+1}\chi_A$와 $g_{N,n}\chi_A$의 기댓값이다. 그러므로 $(M_n)$의 (b), (c)를 시각 $N$까지만 쓴 것은 $g_{N,0}, \dots, g_{N,N}$이 유한 시각의 마팅게일이라는 말과 같다. (b), (c)가 모든 시각에서 성립하는 것은 모든 $N$에서 시각 $N$까지 성립하는 것이다. 하방 마팅게일에서는 등호를 $\ge$로 바꾼다.

**(2)** $N = n$으로 두고 (1)로 옮긴 다음 유한 마팅게일의 (3)의 (i), (ii)를 쓴다. $Y(x) = y(x|_{\{0, \dots, n\}})$이면 $y$는 시각 $m$까지로 정해지고 유계이다($\Omega$에서 $S^{\{0, \dots, n\}}$으로의 제한은 전사이므로 $y$의 값은 모두 $Y$의 값이다). 상방 마팅게일은 $(-M_n)$에 하방 마팅게일의 결과를 쓴다. 마지막 문장은 $Y = 1$로 둔 것이다.

**(3)** (i)은 (1)과 유한 마팅게일의 (6)에서, (ii)는 (1)과 유한 마팅게일의 (4)에서 나온다. 상방 마팅게일에서는 $(-M_n)$에 하방 마팅게일의 결과를 쓴다. 이때 $-M_n$에서 만든 (ii)의 열은 $-G_n$이다.

**(4)** $(M_n)$이 하방 마팅게일이라 하자. $(M_n - a)^+$는 $\{0, \dots, n\}$의 함수이고 $0 \le (M_n - a)^+ \le |M_n| + |a|$이므로 적분가능하다. $u : \{0, \dots, n\} \to S$이고 $[u]$ 위의 $M_n$의 값을 $c$라 하면
$$
\begin{aligned}
&\mathbb{E}\bigl((M_{n+1} - a)^+ \chi_{[u]}\bigr) \\
&\quad \ge \mathbb{E}\bigl((M_{n+1} - a)\chi_{[u]}\bigr) \\
&\quad \ge \mathbb{E}\bigl((M_n - a)\chi_{[u]}\bigr) \\
&\quad = (c - a)\,P([u])
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이기도 하므로 $(c - a)^+ P([u]) = \mathbb{E}\bigl((M_n - a)^+ \chi_{[u]}\bigr)$ 이상이다. 마팅게일의 절댓값과 제곱에 관한 말은 (1)과 유한 마팅게일의 (5)에서 나온다.

**(5)** $|M_m M_n| \le M_m^2 + M_n^2$이므로 유한 시각의 함수 $M_m M_n$은 적분가능하다. $u : \{0, \dots, m\} \to S$에 대하여 $[u]$ 위의 $M_m$의 값을 $c_u$라 하면, (2)에 의해
$$
\begin{aligned}
\mathbb{E}(M_m M_n \chi_{[u]}) &= c_u\,\mathbb{E}(M_n \chi_{[u]}) \\
&= c_u\,\mathbb{E}(M_m \chi_{[u]}) \\
&= \mathbb{E}(M_m^2 \chi_{[u]})
\end{aligned}
$$
이다. 기댓값의 (4)에 의해 모든 $u$에 걸쳐 더하면 $\mathbb{E}(M_m M_n) = \mathbb{E}(M_m^2)$이다. $(M_n - M_m)^2 = M_n^2 - 2M_m M_n + M_m^2$의 기댓값을 셈하면 첫째 등식을 얻는다. $m$, $n$을 $k$, $k + 1$로 둔 첫째 등식을 $k = m, \dots, n - 1$에서 더하면 이웃한 항이 지워져 둘째 등식을 얻는다($m = n$이면 둘 다 $0$이다).

**(6)** $h_{n+1}(X_{n+1})$은 $\{0, \dots, n+1\}$의 함수이다. $u : \{0, \dots, n\} \to S$이고 $u(n) = i$이면 $[u]$는 $v|_{\{0, \dots, n\}} = u$인 $v : \{0, \dots, n+1\} \to S$의 $[v]$들로 나뉘고, $v(n+1) = j$일 때 $P_\nu([v]) = P_\nu([u])\,p(i, j)$이다. 기댓값의 (1)의 (i)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
&\mathbb{E}(|h_{n+1}(X_{n+1})|\,\chi_{[u]}) \\
&\quad = P_\nu([u]) \sum_{j \in S} p(i, j)\,|h_{n+1}(j)|
\end{aligned}
$$
이고 왼쪽은 유한하다. $P_\nu(X_n = i) > 0$이면 $\{X_n = i\}$는 $u(n) = i$인 $[u]$들의 합집합이므로 $P_\nu([u]) > 0$인 그런 $u$가 있고, 오른쪽의 합은 유한하다. $P_\nu([u]) > 0$일 때 절댓값 없이 같은 셈을 하면
$$
\begin{aligned}
&\mathbb{E}(h_{n+1}(X_{n+1})\,\chi_{[u]}) \\
&\quad = P_\nu([u]) \sum_{j \in S} p(i, j)\,h_{n+1}(j), \\
&\mathbb{E}(h_n(X_n)\,\chi_{[u]}) = P_\nu([u])\,h_n(i)
\end{aligned}
$$
이다. $P_\nu([u]) = 0$이면 (c)의 양변이 $0$이므로, (c)는 $P_\nu([u]) > 0$인 모든 $u$에서 $i = u(n)$에 대하여 진술의 등식이 성립한다는 것과 같다. 이런 $i$는 정확히 $P_\nu(X_n = i) > 0$인 $i$이다. 부등호일 때에도 같다. 마지막 문장은 모든 $n$에서 $h_n = h$로 둔 것이다.

**(7)** (i) $\xi_n$은 $\{n\}$의 함수이고 $Y$는 $\{0, \dots, n-1\}$의 함수이므로 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)의 (ii)에 의해 서로 독립이다. 기댓값의 (3)의 (ii)와 (1)의 (i)로 $(S^{\{0, \dots, n\}}, \pi_{\{0, \dots, n\}})$에 옮겨 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)를 쓴다.

(ii) $M_n$은 $\{0, \dots, n\}$의 함수이고 적분가능하다. $u : \{0, \dots, n\} \to S$이면 $M_{n+1} - M_n = \xi_{n+1} - \mathbb{E}(\xi_{n+1})$이므로 (i)을 $Y = \chi_{[u]}$에 쓰면
$$
\begin{aligned}
&\mathbb{E}\bigl((M_{n+1} - M_n)\chi_{[u]}\bigr) \\
&\quad = \mathbb{E}(\xi_{n+1})P([u]) \\
&\qquad - \mathbb{E}(\xi_{n+1})P([u]) = 0
\end{aligned}
$$
이다.

(iii) $n$에 대한 귀납법으로 $M_n$이 $\{0, \dots, n\}$의 적분가능한 함수임을 얻는다. $M_{n+1} = \xi_{n+1} M_n$이므로 (i)이 귀납의 한 걸음이다. $u : \{0, \dots, n\} \to S$이면 $Y = M_n \chi_{[u]}$에 (i)을 써서 $\mathbb{E}(M_{n+1}\chi_{[u]}) = \mathbb{E}(\xi_{n+1})\,\mathbb{E}(M_n\chi_{[u]}) = \mathbb{E}(M_n\chi_{[u]})$이다.
:::

## 예시와 반례

:::example[공정한 걷기와 그 제곱]
$S = \{1, -1\}$이고 좌표가 서로 독립이며 모든 자연수 $t$에서 $P(X_t = 1) = P(X_t = -1) = \tfrac{1}{2}$이라 하자. $S_n = X_1 + \dots + X_n$($S_0 = 0$)은 (7)의 (ii)에 의해 마팅게일이다. $S_n^2 - n$도 마팅게일이다. $[u]$ 위에서 $S_n$은 상수 $c_u$이고 $S_{n+1}^2 - S_n^2 = 2S_n X_{n+1} + 1$이므로, (7)의 (i)에 의해 $\mathbb{E}\bigl((S_{n+1}^2 - S_n^2)\chi_{[u]}\bigr) = 2c_u \cdot 0 \cdot P([u]) + P([u])$이다. 이것은 $n$이 $1$ 늘어난 만큼과 맞는다. $\mathbb{E}(S_n) = 0$이고 $\mathbb{E}(S_n^2) = n$이다. (5)로 셈해도 증분의 제곱이 언제나 $1$이므로 $\mathbb{E}(S_n^2) = n$이다.
:::

:::example[두 배씩 거는 내기]
위와 같은 동전에서 $\xi_n$을 $X_n = 1$이면 $2$, $X_n = -1$이면 $0$으로 두자. $\mathbb{E}(\xi_n) = 1$이므로 (7)의 (iii)에 의해 $M_n = \xi_1 \cdots \xi_n$은 마팅게일이다. $M_n$은 처음 $n$번이 모두 앞면이면 $2^n$, 아니면 $0$이다. 평균은 언제나 $1$인데, $M_n \ne 0$일 확률은 $(\tfrac{1}{2})^n$이다.
:::

:::counterexample[평균은 일정하지만 공정하지 않은 열]
같은 동전에서 $M_0 = 0$이고 $n \ge 1$이면 $M_n = nX_1$이라 하자. $M_n$은 $\{0, \dots, n\}$의 함수이고 모든 $n$에서 $\mathbb{E}(M_n) = 0$이다. 그러나 $u(1) = 1$인 $u : \{0, 1\} \to S$에서 $\mathbb{E}(M_2\chi_{[u]}) = 2P([u])$이고 $\mathbb{E}(M_1\chi_{[u]}) = P([u])$이다. $P(X_1 = 1) > 0$이므로 이런 $u$ 가운데 $P([u]) > 0$인 것이 있고, $(M_n)$은 마팅게일이 아니다. 첫 판의 결과를 알고 나면 다음 값의 평균이 지금의 값과 다르다.
:::

:::counterexample[확률을 바꾸면 달라지는 성질]
같은 $S_n = X_1 + \dots + X_n$을 $P(X_t = 1) = \tfrac{1}{3}$, $P(X_t = -1) = \tfrac{2}{3}$인 독립인 좌표에서 보자. $\mathbb{E}(X_{n+1}) = -\tfrac{1}{3}$이므로 $\mathbb{E}\bigl((S_{n+1} - S_n)\chi_{[u]}\bigr) = -\tfrac{1}{3}P([u])$이다. 이 확률에 대하여 $(S_n)$은 상방 마팅게일이고 마팅게일이 아니다. 마팅게일이라는 것은 함수의 열만의 성질이 아니라 함수의 열과 확률이 함께 갖는 성질이다.
:::

## 확인 질문

:::check[$(M_n)$이 상방 마팅게일이고 모든 $n$에서 $\mathbb{E}(M_n) = \mathbb{E}(M_0)$이면 마팅게일인가?]
그렇다. $n$을 정하면 모든 $u$에서 $\mathbb{E}\bigl((M_n - M_{n+1})\chi_{[u]}\bigr) \ge 0$이다. 이 값들을 $u : \{0, \dots, n\} \to S$ 전체에 걸쳐 더하면 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (4)에 의해 $\mathbb{E}(M_n) - \mathbb{E}(M_{n+1}) = 0$이다. $0$ 이상인 값들의 합이 $0$이므로 값은 모두 $0$이다.
:::

:::check[(3)의 (ii)에서 $B_s$가 $\{0, \dots, s\}$의 함수이기만 하면 왜 안 되는가?]
결과를 보고 나서 돈을 거는 것이 되기 때문이다. 공정한 걷기 $S_n$에서 $B_s = X_s$로 두면 $G_n = \sum_{s=1}^{n} X_s^2 = n$이다. 이것은 $\mathbb{E}(G_n) = n$이므로 마팅게일이 아니다.
:::

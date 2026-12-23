---
title: 돌아올 확률의 갱신 등식
title_en: The Renewal Equation for Returns
aliases: [갱신 등식, 돌아올 확률의 갱신 등식, 재귀성의 급수 판정, 방문 횟수의 기댓값과 되돌아옴, renewal equation, renewal equation for returns, recurrence criterion by expected number of visits]
kind: theorem
field: probability
msc: ["60J10", "60K05", "05C81"]
level: undergrad
summary: 시각 n 에 출발점 o 에 있을 확률은 처음 돌아온 시각 k 로 나누어 더한 것과 같다는 등식을 증명한다. 여기서 o 로 되돌아오는 것은 시각 n 에 o 에 있을 확률의 급수가 발산할 때이고, 수렴하면 그 합은 1 에서 돌아올 확률을 뺀 수의 역수라는 것과, 연결 회로망에서 되돌아오는지는 점에 따라 달라지지 않는다는 것을 얻는다.
requires: [weighted-network, path-space-of-a-network, recurrent-network, hitting-probability-in-a-network, voltage-and-expected-visits, series-indexed-from-zero, sum-over-a-finite-set, expectation, limit-of-sum-and-product, limits-preserve-inequalities, well-ordering-principle]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, Theorem 12.2 (p.473), Theorem 12.3 (p.474–475), Example 12.1 (p.475–476), Example 12.2 (p.476–477)"
    checked: original
    note: "출처의 Theorem 12.2(p.473)는 정수 위의 대칭인 걷기에서 u_{2n} = f_0 u_{2n} + f_2 u_{2n−2} + … + f_{2n} u_0 를 경로를 처음 돌아온 시각으로 나누어 세어 증명한다. (1)은 같은 논법을 회로망의 경로 공간에서 한 것이다. 출처는 이 등식을 생성함수의 등식으로 바꾸어 f_{2m} 을 구한다(Theorem 12.3). Example 12.2(p.476–477)는 같은 등식을 m 차원으로 넓히고(식 12.2), 원점에 있을 확률의 합 u 가 유한하면 언젠가 돌아올 확률이 (u − 1)/u, 무한대이면 1 이라는 것을 생성함수의 x → 1 극한으로 얻는다. (3)과 같은 결론이다."
  - ref: novak-polya-random-walk-theorem
    loc: "2 Loop decomposition (p.1–3)"
    checked: original
    note: "출처 p.2 는 격자에서 q_n = Σ_{k=0}^{n} p_k q_{n−k} (n ≥ 1, p_0 = 0)를 제자리로 돌아오는 경로를 쪼개어 얻고, 생성함수의 등식 P(z)Q(z) = Q(z) − 1 과 아벨의 극한 정리로 돌아올 확률을 1 − 1/lim Q(z) 로 적어 recurrent 와 transient 를 가른다. (3)은 같은 결론이고, 이 항목은 생성함수 대신 유한 합의 두 부등식 (2)를 쓴다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.3.1 Recurrence is equivalent to an infinite expected number of returns (p.93–94), Exercise 2.3.1 (p.94); 2.4.2 The type problem, Exercise 2.4.1 (p.102)"
    checked: original
    note: "출처 p.93 은 돌아올 확률을 u 라 하고, 출발할 때를 세어 원점에 정확히 k 번 있을 확률을 u^k(1 − u) 로 적지만 바로 아래의 기댓값의 급수에서는 k u^{k−1}(1 − u) 를 더한다. 출발할 때를 세면 뒤의 지수가 맞다. 출처 p.93–94 는 이렇게 원점에 있는 횟수의 기댓값 m = 1/(1 − u) 를 얻고, m = Σ u_n 이므로 Σ u_n 이 발산하면 recurrent, 수렴하면 transient 라 한다. (3)과 (4)가 이 내용이다. Exercise 2.3.1(p.94)은 x 에서 출발해 y 를 찾는 횟수의 기댓값 N_xy 가 유한한 것이 정확히 transient 일 때라는 것을 묻고, Exercise 2.4.1(p.102)은 recurrent 인지가 기준점에 따라 달라지지 않는다는 것을 묻는다. (5)가 두 연습문제의 내용이다."
  - ref: kochetkov-polya-theorem
    loc: "2. The one-dimensional case (p.1–2); 3. The two-dimensional case (p.2)"
    checked: original
    note: "출처는 고리(loop, 원점에서 시작해 원점에서 끝나는 걷기)를 처음 돌아올 때까지의 고리와 나머지로 끊어 생성함수의 등식 B(t) = P(t)B(t) + 1 을 얻는다. (1)과 같은 발상이다. 거기서 돌아올 확률이 1 − 1/lim b(x) (x → 1)라 하고, 2차원에서도 같은 길을 쓴다. (3)의 등식에 대응한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, $D_m(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$, $\mathbb{E}^x_n$과 $p_n(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. $f_n(o)$, $F_N(o)$, $F(o)$와 "$o$로 되돌아온다", 되돌아오는 회로망, 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이고, $0$부터 번호가 붙은 수열의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 그런 수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다. $(V, c)$는 회로망이고 $o, x, y \in V$라 하자. $V$는 유한집합이어도 되고 무한집합이어도 된다. $0$ 이상인 정수 $N$에 대하여
$$
G_N(o) = \sum_{n=0}^{N} p_n(o, o)
$$
로 쓴다. 아래첨자가 집합인 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 $G_D(x, y)$와는 다른 수이다. 다음이 성립한다. (1)–(4)에서는 연결 회로망이라고 가정하지 않는다.

1. (갱신 등식) $n$이 자연수이면
   $$
   p_n(o, o) = \sum_{k=1}^{n} f_k(o)\, p_{n-k}(o, o)
   $$
   이다.
2. (두 부등식) $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{gathered}
   G_N(o)\bigl(1 - F_N(o)\bigr) \le 1, \\
   G_{2N}(o) \ge 1 + F_N(o)\, G_N(o)
   \end{gathered}
   $$
   이다.
3. (급수로 하는 판정) $o$로 되돌아오는 것은 정확히 $n$에서의 값이 $p_n(o, o)$인 급수가 발산할 때이다. $F(o) < 1$이면 이 급수는 수렴하고
   $$
   \sum_{n=0}^{\infty} p_n(o, o) = \frac{1}{1 - F(o)}
   $$
   이다.
4. (방문 횟수의 기댓값) $\omega \in \operatorname{Pa}_N(x)$에 대하여 $\omega(n) = y$인 $0 \le n \le N$의 개수를 $W_N(\omega)$라 하면
   $$
   \mathbb{E}^x_N(W_N) = \sum_{n=0}^{N} p_n(x, y)
   $$
   이다. 특히 $x = y = o$이면 이 기댓값은 $G_N(o)$이고 출발할 때의 한 번을 센 것이다.
5. (점에 따르지 않는다) $(V, c)$가 연결 회로망이라 하자.
   - (i) 어떤 한 점으로 되돌아오면 모든 점으로 되돌아온다. 따라서 되돌아오는 회로망인 것은 정확히 $F(o) = 1$일 때이고, 되돌아오지 않는 회로망인 것은 정확히 $F(o) < 1$일 때이며, 이것은 $o$를 어느 점으로 잡아도 같다.
   - (ii) 되돌아오는 회로망이면 모든 $x$, $y$에서 $n$에서의 값이 $p_n(x, y)$인 급수가 발산하고, 되돌아오지 않는 회로망이면 모든 $x$, $y$에서 이 급수가 수렴한다.
:::

:::english
Networks, connected networks and $D_m(o)$ are those of the entry on networks and conductances, and $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$, $\mathbb{E}^x_n$, $p_n(x, y)$ are those of the entry on walks and path spaces on a network. The numbers $f_n(o)$, $F_N(o)$, $F(o)$, "recurrent at $o$", recurrent networks and transient networks are those of the entry on recurrent networks. Series indexed from $0$ are those of the entry on sums of sequences indexed from $0$, and limits of such sequences are those of the entry on the first exit point and the Dirichlet problem. Let $(V, c)$ be a network and $o, x, y \in V$; the set $V$ may be finite or infinite. For an integer $N \ge 0$ write
$$
G_N(o) = \sum_{n=0}^{N} p_n(o, o).
$$
This is not the number $G_D(x, y)$, whose subscript is a set, of the entry on voltages and expected numbers of visits. The following hold. In (1)–(4) connectedness is not assumed.

1. (Renewal equation) If $n$ is a natural number, then
   $$
   p_n(o, o) = \sum_{k=1}^{n} f_k(o)\, p_{n-k}(o, o).
   $$
2. (Two inequalities) For every integer $N \ge 0$,
   $$
   \begin{gathered}
   G_N(o)\bigl(1 - F_N(o)\bigr) \le 1, \\
   G_{2N}(o) \ge 1 + F_N(o)\, G_N(o).
   \end{gathered}
   $$
3. (Series criterion) The walk is recurrent at $o$ if and only if the series with value $p_n(o, o)$ at $n$ diverges. If $F(o) < 1$, the series converges and
   $$
   \sum_{n=0}^{\infty} p_n(o, o) = \frac{1}{1 - F(o)}.
   $$
4. (Expected number of visits) For $\omega \in \operatorname{Pa}_N(x)$ let $W_N(\omega)$ be the number of $0 \le n \le N$ with $\omega(n) = y$. Then
   $$
   \mathbb{E}^x_N(W_N) = \sum_{n=0}^{N} p_n(x, y).
   $$
   In particular, for $x = y = o$ this expected value is $G_N(o)$, and it counts the visit at the start.
5. (Independence of the point) Let $(V, c)$ be connected.
   - (i) If the walk is recurrent at some point, it is recurrent at every point. Hence $(V, c)$ is a recurrent network if and only if $F(o) = 1$, and a transient network if and only if $F(o) < 1$, whichever point $o$ is.
   - (ii) If $(V, c)$ is a recurrent network, the series with value $p_n(x, y)$ at $n$ diverges for all $x$, $y$; if it is a transient network, this series converges for all $x$, $y$.
:::

## 직관

시각 $n$에 출발점에 있는 경로는 그 전에 이미 돌아온 적이 있거나 바로 그때 처음 돌아온 것입니다. 처음 돌아온 시각을 $k$라 하면, 그 뒤의 $n - k$걸음은 다시 $o$에서 새로 시작한 걷기와 다를 바가 없습니다. 그래서 "$k$에 처음 돌아올 확률" 곱하기 "$n - k$걸음 뒤에 다시 $o$에 있을 확률"을 $k$마다 더하면 됩니다.

(3)은 이렇게 읽을 수 있습니다. 돌아올 확률이 $F$이면 한 번 돌아온 뒤에 또 돌아올 확률도 $F$입니다. 출발할 때의 한 번, 돌아온 한 번, 두 번, …을 더하면 $1 + F + F^2 + \cdots$이고, $F < 1$이면 $\frac{1}{1 - F}$입니다. $F = 1$이면 더할수록 끝없이 커집니다. 증명은 이 무한한 합 대신 (2)의 두 부등식으로 $N$걸음까지의 횟수를 위아래에서 누릅니다.

(5)는 판정을 아무 점에서나 해도 된다는 뜻입니다. 두 점 사이를 오가는 길이 하나씩 있으면, 한 점에 머무는 횟수가 끝없이 늘 때 다른 점에서도 일정한 비율만큼은 늘어납니다.

## 증명

:::idea
시각 $n$에 $o$에 있는 경로를 처음 돌아온 시각 $k$에서 자른다. 이것을 $n$에 대해 더하면 $G_N$과 $F_N$ 사이의 두 부등식이 나오고, $N$을 키우면 판정이 된다.
:::

:::hint
$n \le N$에서 (1)을 모두 더하고, 더하는 차례를 바꾸어 $k$마다 모읍니다. $f_k(o)$에 곱해지는 것은 $G_{N-k}(o)$입니다. 끝 번호가 $N$일 때와 $2N$일 때 이것을 $G_N(o)$와 견줍니다.
:::

:::hint
(5)에서는 $o$에서 $x$로 가는 $k$걸음, $x$에서 $x$로 가는 $n$걸음, $x$에서 $o$로 가는 $k$걸음을 이은 경로만 세어 $p_{k+n+k}(o, o)$를 아래에서 누릅니다.
:::

:::proof
회로망 위의 걷기와 경로 공간을 "걷기"로 줄여 부른다.

**(1)의 증명.** $\omega(n) = o$인 $\omega \in \operatorname{Pa}_n(o)$ 전체의 집합을 $B_n$이라 하면 그 확률이 $p_n(o, o)$이다. $n \ge 1$이므로 $\omega \in B_n$에는 $\omega(t) = o$인 $1 \le t \le n$ 가운데 가장 작은 것이 있다([[well-ordering-principle|정렬 원리]]의 (3)). 그것이 $k$인 $\omega$ 전체의 집합을 $B_{n,k}$라 하자. $E$를 $f_k(o)$를 정하는 $\operatorname{Pa}_k(o)$의 사건이라 하면, $B_{n,k}$는 $\omega|_{\{0, \dots, k\}} \in E$이고 $(\operatorname{sh}_k \omega)(n - k) = o$인 $\omega$ 전체이다. $E$의 원소는 모두 시각 $k$에 $o$에 있으므로, 걷기의 (4)의 (ii)를 $a = k$, $b = n - k$로 쓰면 $z = o$인 항만 남아 $\mathrm{P}^o_n(B_{n,k}) = f_k(o)\, p_{n-k}(o, o)$이다. $B_n$은 서로소인 $B_{n,1}, \dots, B_{n,n}$의 합집합이다.

**(2)의 증명.** $L$이 $0$ 이상인 정수라 하자. $p_0(o, o) = 1$과 (1)에 의해
$$
\begin{aligned}
&G_L(o) \\
&\ = 1 + \sum_{n=1}^{L} \sum_{k=1}^{n} f_k(o)\, p_{n-k}(o, o)
\end{aligned}
$$
이다. 오른쪽은 $1 \le k \le n \le L$인 정수의 순서쌍 $(n, k)$ 전체의 유한집합 위의 합이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 이것을 $n$으로 나누어 더해도, $k$로 나누어 더해도 같다. $k$를 정하면 $n - k$는 $0$부터 $L - k$까지이므로
$$
G_L(o) = 1 + \sum_{k=1}^{L} f_k(o)\, G_{L-k}(o)
$$
이다. $p_n(o, o) \ge 0$이므로 $G_N(o)$는 $N$에 대해 단조증가이다. $L = N$으로 두면 $G_{N-k}(o) \le G_N(o)$이고 되돌아오는 회로망의 (1)의 (i)에 의해 $\sum_{k=1}^{N} f_k(o) = F_N(o)$이므로 $G_N(o) \le 1 + F_N(o)\, G_N(o)$이다. 이것이 첫 부등식이다. $L = 2N$으로 두고 $k \le N$인 항만 남기면, 버린 항은 $0$ 이상이고 $k \le N$에서 $2N - k \ge N$이므로 $G_{2N}(o) \ge 1 + F_N(o)\, G_N(o)$이다. $N = 0$이면 두 식은 모두 $1$과 $1$의 비교이다.

**(3)의 증명.** $F(o) < 1$이라 하자. $F_N(o) \le F(o)$이므로 (2)의 첫 부등식에서 모든 $N$에 대해 $G_N(o) \le \frac{1}{1 - F(o)}$이다. 0부터 번호가 붙은 수열의 합의 (10)의 (ii)에 의해 급수는 수렴한다.

급수가 수렴한다고 하고 그 합을 $G$라 하자. 모든 $N$에서 $G \ge G_{2N}(o) \ge 1 + F_N(o)\, G_N(o)$이다. $N$을 키우면 [[limit-of-sum-and-product]]의 (3), (5)와 [[limits-preserve-inequalities]]의 (3)에 의해 $G \ge 1 + F(o)\, G$, 곧 $G(1 - F(o)) \ge 1$이다. 따라서 $F(o) < 1$이고 $G \ge \frac{1}{1 - F(o)}$이다. 첫 문단에 의해 $G \le \frac{1}{1 - F(o)}$이기도 하므로 등식이 성립한다. 두 문단을 합하면 급수가 수렴하는 것은 정확히 $F(o) < 1$일 때이고, $F(o) \le 1$이므로 발산하는 것은 정확히 $F(o) = 1$일 때이다.

**(4)의 증명.** $\operatorname{Pa}_N(x)$는 유한집합이다. $\omega \in \operatorname{Pa}_N(x)$와 $0 \le n \le N$에 대하여 $\omega(n) = y$이면 $1$, 아니면 $0$인 수를 $\chi_n(\omega)$라 하면 $W_N(\omega) = \sum_{n=0}^{N} \chi_n(\omega)$이다. [[expectation|기댓값]]의 (3)의 (iii)과 유한집합 위의 합의 (7)에 의해 $\mathbb{E}^x_N(W_N)$은 $\sum_{\omega} \chi_n(\omega)\, m^x_N(\omega)$를 $n$에 대해 더한 것이다. 이것은 $\omega(n) = y$인 $\omega \in \operatorname{Pa}_N(x)$ 전체의 확률이고, 걷기의 (2)에 의해 $p_n(x, y)$이다.

**(5)의 증명.** 먼저 $k$, $n$, $l$이 $0$ 이상인 정수이고 $x, x', y, y' \in V$이면
$$
\begin{aligned}
&p_{k+n+l}(x', y') \\
&\ \ge p_k(x', x)\, p_n(x, y)\, p_l(y, y')
\end{aligned}
$$
임을 보인다. 걷기의 (5)의 (iii)에 의해 $p_{k+m}(x', y') = \sum_{z \in D_k(x')} p_k(x', z)\, p_m(z, y')$이고 모든 항이 $0$ 이상이다. $x \in D_k(x')$이면 $z = x$인 항만 남기고, $x \notin D_k(x')$이면 $p_k(x', x) = 0$이므로, 어느 경우에나 $p_{k+m}(x', y') \ge p_k(x', x)\, p_m(x, y')$이다. $m = n + l$로 두고 $p_{n+l}(x, y')$에 같은 부등식을 한 번 더 쓰면 된다.

$x, y, x', y' \in V$라 하자. 연결 회로망이므로 $x'$에서 $x$로 가는 $k$걸음 경로와 $y$에서 $y'$으로 가는 $l$걸음 경로가 있고, 걷기의 (5)의 (i)에 의해 $\delta = p_k(x', x)\, p_l(y, y') > 0$이다. 이 부등식을 $n = 0, \dots, N$에서 더하고 빠진 항이 $0$ 이상인 것을 쓰면
$$
\delta \sum_{n=0}^{N} p_n(x, y) \le \sum_{n=0}^{k+N+l} p_n(x', y')
$$
이다. $p_n(x', y')$의 급수가 수렴하면 오른쪽은 그 합 이하이므로 0부터 번호가 붙은 수열의 합의 (10)의 (ii)에 의해 $p_n(x, y)$의 급수도 수렴한다. $x$, $y$, $x'$, $y'$은 아무 점이므로, 이 급수는 모든 순서쌍에서 수렴하거나 모든 순서쌍에서 발산한다. 순서쌍 $(o, o)$에 (3)을 쓰면, 모든 순서쌍에서 발산하는 것은 정확히 $o$로 되돌아올 때이고 이것이 $o$가 어느 점이든 성립한다. (i)과 (ii)가 따른다.
:::

## 예시와 반례

:::example[전도도가 두 배씩 커지는 반직선에서 처음 몇 항]
$c(k, k + 1) = 2^k$인 반직선 회로망에서 $o = 0$이라 합시다. $0$에서는 언제나 $1$로 가고, $k \ge 1$에서는 확률 $\frac{2}{3}$로 $k + 1$, $\frac{1}{3}$로 $k - 1$에 갑니다. 홀수 시각에는 $0$에 있을 수 없습니다. $f_2 = \frac{1}{3}$이고, 시각 $4$에 처음 돌아오는 경로는 $0, 1, 2, 1, 0$뿐이므로 $f_4 = \frac{2}{3} \cdot \frac{1}{3} \cdot \frac{1}{3} = \frac{2}{27}$입니다. 갱신 등식은 $p_4 = f_2\, p_2 + f_4\, p_0 = \frac{1}{9} + \frac{2}{27} = \frac{5}{27}$을 줍니다. 돌아올 확률은 $F(0) = \operatorname{hit}(1, 0) = \frac{1}{2}$이므로 $p_n(0, 0)$을 모두 더하면 $2$입니다. $n \le 4$까지의 합은 $1 + \frac{1}{3} + \frac{5}{27} = \frac{41}{27}$입니다.
:::

:::example[한 점과 두 점]
고리만 있는 한 점에서는 $f_1 = 1$이고 모든 $n$에서 $p_n = 1$이므로 $G_N = N + 1$입니다. 고리가 없는 두 점짜리 연결 회로망에서는 $f_2 = 1$이고, $p_n(o, o)$는 $n$이 짝수일 때 $1$, 홀수일 때 $0$입니다. 두 급수 모두 발산합니다. $p_n(o, o)$가 $0$이 되는 $n$이 끝없이 많아도 되돌아올 수 있습니다.
:::

:::counterexample[이어지지 않은 회로망의 두 급수]
앞의 반직선에 고리만 있는 점 $\ast$를 더해 한 회로망으로 봅시다. $p_n(\ast, \ast) = 1$의 급수는 발산하지만 $p_n(0, 0)$의 급수는 $2$로 수렴합니다. (5)의 증명은 두 점을 잇는 경로를 씁니다. 여기서는 $\ast$와 $0$을 잇는 경로가 없습니다.
:::

## 확인 질문

:::check[$F(o) = \frac{9}{10}$ 이면 $o$ 에 있는 횟수의 기댓값은 $N$ 을 키울 때 어디로 가는가?]
(4)에 의해 기댓값은 $G_N(o)$이고 (3)에 의해 $\frac{1}{1 - 9/10} = 10$으로 갑니다. 출발할 때를 센 값이므로, 돌아온 횟수만 세면 $9$로 갑니다.
:::

:::check[(2)의 첫 부등식에서 등호가 성립하는 예가 있는가?]
$N = 0$이면 $G_0(o) = 1$, $F_0(o) = 0$이므로 언제나 등호입니다. $N = 1$이면 $q = p(o, o)$로 두었을 때 왼쪽은 $(1 + q)(1 - q) = 1 - q^2$이므로 $o$에 고리가 없을 때, 그리고 그때에만 등호입니다.
:::

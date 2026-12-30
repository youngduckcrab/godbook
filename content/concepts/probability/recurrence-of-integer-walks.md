---
title: 정수 위의 걷기의 되돌아옴
title_en: Recurrence of Walks on the Integers
aliases: [치우친 걷기의 되돌아옴, 정수 위의 걷기가 떠나는 방향, 격자 위의 걷기와 무한히 자주, recurrence of the simple random walk, biased random walk, transience of the biased walk, simple random walk drifts to infinity]
kind: theorem
field: probability
msc: ["60G50", "60J10"]
level: undergrad
summary: "정수 위에서 오른쪽으로 a, 왼쪽으로 1 − a 의 확률로 한 칸씩 가는 걷기가 한 점에서 다른 점에 닿을 확률과 출발점으로 돌아올 확률을 구한다. a 가 1/2 일 때에만 되돌아오고 그때에도 돌아오는 시간의 평균은 무한하며, 치우친 걷기는 거의 확실히 한쪽으로 끝없이 떠난다. 폴리아 정리를 무한히 자주 찾는다는 말로 옮긴다."
requires: [recurrence-of-irreducible-chains, communicating-classes, number-of-visits-to-a-state, recurrent-and-transient-states, strong-markov-property, examples-of-countable-markov-chains, markov-chain-on-countable-states, events-with-determined-probability, simple-walk-on-integers, first-return-of-simple-walk, sum-of-nonnegative-terms-over-a-set, polya-theorem, recurrent-network, examples-of-networks, weighted-network, operations-on-countable-sets, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Example 3.4 (p.134), Theorem 3.11 (p.136–137), Example 3.12 (p.137)"
    checked: original
    note: "Theorem 3.11 은 걸음이 서로 독립이고 분포가 같으며 평균 m 이 있는 정수 위의 걷기가 m ≠ 0 이면 되돌아오지 않고 m = 0 이면 되돌아온다는 것을 큰 수의 법칙으로 증명한다. (2)의 판정은 걸음이 1 이거나 −1 인 경우이고 m = 2a − 1 이다. 이 항목은 닿을 확률을 이차방정식으로 직접 구해 같은 결론과 확률의 값을 함께 얻는다. Example 3.4 는 좌표마다 한꺼번에 한 칸씩 움직이는 걷기를 다루는데 (5)의 격자의 걷기와는 다른 걷기이고, 시각 2k 에 원점에 있을 확률이 (1/(πk)) 의 d/2 제곱처럼 줄어든다는 식에서 d ≥ 2 이면 되돌아오지 않는다고 적는다. 그 식의 합은 d = 2 이면 발산하고 d ≥ 3 이면 수렴한다. 예시 '두 칸씩 가는 걷기' 는 Example 3.12 의 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:828–854 (Random walks)"
    checked: original
    note: "출처는 0 < p < 1 인 걷기의 모든 상태가 한 류이고 p ≠ 1/2 이면 되돌아오지 않으며 p = 1/2 이면 되돌아오지만 기다리는 시간의 평균이 무한하다고, 앞 장의 결과를 가리키며 설명한다. (2)와 (3)이다."
  - ref: berglund-processus-aleatoires
    loc: "2.3절, Corollaire 2.3.4 (p.39–40); 2.4절, Théorème 2.4.6 (p.44); 2.6절, Exercice 2.1 (p.47)"
    checked: original
    note: "Z^d 위의 대칭인 걷기가 d = 1, 2 이면 되돌아오고 d ≥ 3 이면 되돌아오지 않는다는 것이다. 출처는 원점에 있을 확률을 어림해 급수로 판정하고, 이 항목의 (5)는 앞의 강의에서 증명한 폴리아 정리를 옮긴다. Théorème 2.4.6 은 d = 1, 2 인 대칭 걷기가 영으로 되돌아온다는 것이고, Exercice 2.1 은 d = 1 에서 i ≠ 0 인 점에 처음 닿는 시각의 분포를 구해 그 기댓값이 무한함을 끌어내게 한다. d = 1 인 경우가 (3)과 대응한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1절 Random Walks in Euclidean Space, Example 12.1 (pp.475–476), Example 12.2 (pp.476–478)"
    checked: original
    note: "Example 12.1 은 정수 위의 공정한 걷기가 원점으로 돌아올 확률이 1 이라는 것을 처음 돌아오는 시각의 생성함수로 구한다. (2)에서 a = 1/2 인 경우이다. Example 12.2 는 같은 물음을 여러 차원의 걷기로 넓혀 평면에서는 1, 공간에서는 1 보다 작다는 것을 말한다. (5)와 대응한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수, $p_n$, $P_\nu$, $P_i$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 첫 도달 시각 $T_j$는 [[strong-markov-property|강한 마르코프 성질]], $F(i, j)$, $G(i, j)$, 평균 귀환 시각 $m_i$와 영으로 되돌아온다는 것은 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 방문 횟수 $V_j$는 [[number-of-visits-to-a-state|상태를 방문하는 횟수]], 기약은 [[communicating-classes|서로 오가는 상태의 류]]의 것이다. $0 \le a \le 1$, $b = 1 - a$이고, (1)–(4)에서 $p$는 [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (3)의 정수 위의 걷기, 곧 $p(i, i + 1) = a$, $p(i, i - 1) = b$이고 나머지가 $0$인 $S = \mathbb{Z}$ 위의 전이함수이다. $\nu$는 처음 분포이다.

다음이 성립한다.

1. (다른 점에 닿을 확률) $i \in \mathbb{Z}$이고 $k$가 자연수이면
   $$
   \begin{aligned}
   &F(i + k, i) \\
   &\ = \begin{cases} 1 & (a \le \tfrac{1}{2}), \\ (b/a)^k & (a > \tfrac{1}{2}), \end{cases} \\
   &F(i - k, i) \\
   &\ = \begin{cases} (a/b)^k & (a < \tfrac{1}{2}), \\ 1 & (a \ge \tfrac{1}{2}) \end{cases}
   \end{aligned}
   $$
   이다.
2. (돌아올 확률) 모든 $i \in \mathbb{Z}$에서
   $$
   F(i, i) = 1 - |2a - 1|
   $$
   이다. 따라서 $a = \tfrac{1}{2}$이면 모든 상태가 되돌아오고, $a \ne \tfrac{1}{2}$이면 어느 상태도 되돌아오지 않으며 $G(i, i) = \dfrac{1}{|2a - 1|}$이다. 이 연쇄가 기약인 것은 정확히 $0 < a < 1$일 때이다.
3. (공정한 걷기) $a = \tfrac{1}{2}$이면 $P_\nu$에 대하여 거의 확실히 모든 정수를 무한히 자주 찾는다. 그러나 모든 $i$에서 $m_i = \infty$이다. 곧 모든 상태가 영으로 되돌아온다.
4. (치우친 걷기는 떠난다) $a > \tfrac{1}{2}$이면 $P_\nu$에 대하여 거의 확실히, 모든 자연수 $M$에 대하여 $N$이 있어 $n \ge N$이면 $X_n \ge M$이다. $a < \tfrac{1}{2}$이면 $X_n \ge M$을 $X_n \le -M$으로 바꾸어 성립한다.
5. (격자 위의 걷기) $d$가 자연수이고 $p$가 [[examples-of-networks|회로망의 예]]의 (3)의 $d$차원 격자 $\mathbb{Z}^d$ 위의 걷기의 전이함수라 하자. $\|x\|_1$은 좌표의 절댓값의 합이다. $\mathbb{Z}^d$는 가산이고 $p$는 기약이다.
   - (i) $d \le 2$이면 $P_\nu$에 대하여 거의 확실히 $\mathbb{Z}^d$의 모든 점을 무한히 자주 찾는다.
   - (ii) $d \ge 3$이면 $P_\nu$에 대하여 거의 확실히, 모든 자연수 $M$에 대하여 $N$이 있어 $n \ge N$이면 $\|X_n\|_1 \ge M$이다.
:::

:::english
Transition functions, $p_n$, $P_\nu$, $P_i$ and $X_n$ are as in the entry on Markov chains on countably many states, the first hitting time $T_j$ as in the entry on the strong Markov property, $F(i, j)$, $G(i, j)$, the mean recurrence time $m_i$ and null recurrence as in the entry on recurrent and transient states, the number of visits $V_j$ as in the entry on the number of visits to a state, and irreducibility as in the entry on communicating classes. Let $0 \le a \le 1$ and $b = 1 - a$. In (1)–(4), $p$ is the walk on the integers in (3) of the entry on examples of Markov chains on countable state spaces, that is, the transition function on $S = \mathbb{Z}$ with $p(i, i + 1) = a$, $p(i, i - 1) = b$ and all other values $0$. The initial distribution is $\nu$.

The following hold.

1. (Probability of hitting another point) For $i \in \mathbb{Z}$ and natural numbers $k$,
   $$
   \begin{aligned}
   &F(i + k, i) \\
   &\ = \begin{cases} 1 & (a \le \tfrac{1}{2}), \\ (b/a)^k & (a > \tfrac{1}{2}), \end{cases} \\
   &F(i - k, i) \\
   &\ = \begin{cases} (a/b)^k & (a < \tfrac{1}{2}), \\ 1 & (a \ge \tfrac{1}{2}). \end{cases}
   \end{aligned}
   $$
2. (Probability of return) For every $i \in \mathbb{Z}$,
   $$
   F(i, i) = 1 - |2a - 1|.
   $$
   Hence all states are recurrent if $a = \tfrac{1}{2}$, and if $a \ne \tfrac{1}{2}$ all states are transient and $G(i, i) = \dfrac{1}{|2a - 1|}$. The chain is irreducible if and only if $0 < a < 1$.
3. (The fair walk) If $a = \tfrac{1}{2}$, then with respect to $P_\nu$ almost surely every integer is visited infinitely often. However, $m_i = \infty$ for every $i$; that is, all states are null recurrent.
4. (Biased walks leave) If $a > \tfrac{1}{2}$, then with respect to $P_\nu$, almost surely for every natural number $M$ there is an $N$ such that $X_n \ge M$ for $n \ge N$. If $a < \tfrac{1}{2}$, the same holds with $X_n \ge M$ replaced by $X_n \le -M$.
5. (Walks on the lattice) Let $d$ be a natural number and $p$ the transition function of the walk on the $d$-dimensional lattice $\mathbb{Z}^d$, and let $\|x\|_1$ be the sum of the absolute values of the coordinates. The set $\mathbb{Z}^d$ is countable and $p$ is irreducible.
   - (i) If $d \le 2$, then with respect to $P_\nu$ almost surely every point of $\mathbb{Z}^d$ is visited infinitely often.
   - (ii) If $d \ge 3$, then with respect to $P_\nu$, almost surely for every natural number $M$ there is an $N$ such that $\|X_n\|_1 \ge M$ for $n \ge N$.
:::

## 직관

공정한 동전으로 한 칸씩 움직이면 어디든 끝없이 다시 찾습니다. 조금이라도 치우친 동전이면 그렇지 않습니다. 오른쪽으로 갈 확률이 $0.51$이면 출발점으로 돌아올 확률은 $1 - 0.02 = 0.98$입니다. 백 번 가운데 아흔여덟 번은 돌아온다는 말이지만, 돌아올 때마다 다시 $0.02$의 확률로 영영 떠나므로 끝내는 오른쪽으로 떠나 버립니다.

왼쪽 이웃에 닿을 확률 $\theta$는 첫걸음으로 셈합니다. 왼쪽으로 가면 바로 닿고, 오른쪽으로 가면 이제 두 칸을 내려와야 합니다. 두 칸을 내려오는 것은 한 칸 내려오기를 이어서 두 번 하는 것이므로 확률은 $\theta^2$이고, $\theta = b + a\theta^2$입니다. 이 이차방정식의 근은 $1$과 $b/a$입니다. $a > \tfrac{1}{2}$일 때 어느 근이 답인지는 방정식만으로 알 수 없고, 유한한 시각까지의 확률이 $0$에서 시작해 근을 넘지 못하고 커진다는 것을 보아야 합니다. 작은 근이 답입니다.

$F(k, 0)$의 값은 [[walk-on-an-interval|구간 위의 걷기]]의 (4)의 (iv)에서 반직선 회로망으로 얻은 수와 같습니다. 돈이 $k$인 사람이 끝없이 도박을 할 때 언젠가 파산할 확률로 읽을 수 있습니다.

공정한 걷기에서 돌아오는 시간의 평균이 무한하다는 것은 언뜻 이상해 보입니다. 절반은 두 걸음 만에 돌아옵니다. 그러나 멀리 나간 드문 경로가 돌아오는 데 매우 오래 걸려 평균을 끝없이 끌어올립니다.

## 증명

:::idea
한 칸 내려올 확률의 이차방정식을 강한 마르코프 성질로 세우고, 시각 $N$까지의 확률이 작은 근을 넘지 못함을 귀납법으로 보인다. 나머지는 앞 항목들의 판정에 이 값을 넣는다.
:::

:::hint
$a > \tfrac{1}{2}$이면 $g_N = P_1(T_0 \le N)$에 대하여 $g_{N+1} \le b + a\,g_N^2$이다. $g_N \le b/a$이면 $g_{N+1}$은 어떤가?
:::

:::hint
(3)의 $m_0 = \infty$는 $P_0(T_0 > 2m) = p_{2m}(0, 0)$이라는 등식과 $G(0, 0) = \infty$를 견주어 얻는다.
:::

:::proof
[[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 번호를 "예의 (n)", [[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)"으로 인용한다. $p(i + c, j + c) = p(i, j)$이므로 경로의 모든 값에 정수 $c$를 더해도 유한한 경로의 확률이 같고, 따라서 $F(i + c, j + c) = F(i, j)$, $m_{i+c} = m_i$이다. 경로의 부호를 바꾸면 $a$와 $b$가 바뀐다. $P_\nu$에 대하여 거의 확실히 모든 걸음 $X_{n+1} - X_n$은 $1$이거나 $-1$이다. 전이확률이 $0$인 걸음의 사건이 가산 개이기 때문이다.

**(1)** $\theta = F(1, 0)$이라 하자. $k \ge 2$이고 걸음이 모두 $1$이거나 $-1$인 경로가 $k$에서 출발해 $0$에 닿으면 그 전에 $k - 1$에 닿는다. 그러므로 확률이 $0$인 집합을 빼면 $\{T_0 < \infty\}$는 $T_{k-1} < \infty$이고 그 뒤의 경로에서 $T_0 < \infty$인 사건이고, 멈춤의 (3)의 (i)에 의해 $F(k, 0) = F(k, k - 1)\,F(k - 1, 0) = \theta\,F(k - 1, 0)$이다. 귀납법으로 $F(k, 0) = \theta^k$이다. 판정의 (1)의 (ii)에 $D = \{0\}$, $i = 1$을 넣으면
$$
\theta = b + a\,F(2, 0) = b + a\,\theta^2
$$
이고, $a + b = 1$이므로 이것은 $(\theta - 1)(a\theta - b) = 0$이다. $a = 0$이면 $b = 1$이고 $\theta = 1$이다. $0 < a \le \tfrac{1}{2}$이면 $\tfrac{b}{a} \ge 1$이고 $\theta \le 1$이므로 $\theta = 1$이다.

$a > \tfrac{1}{2}$라 하고 $g_N = P_1(T_0 \le N)$으로 두자. $g_0 = 0$이다. $2$에서 출발해 시각 $N$까지 $0$에 닿으려면 $T_1 \le N$이고 그 뒤의 경로에서 $T_0 \le N$이어야 하므로, 멈춤의 (3)의 (i)에 의해($A = \{T_1 \le N\}$) $P_2(T_0 \le N) \le P_2(T_1 \le N)\,P_1(T_0 \le N) = g_N^2$이다. 판정의 (1)의 (i)에 의해 $g_{N+1} = b + a\,P_2(T_0 \le N) \le b + a\,g_N^2$이다. $g_N \le \tfrac{b}{a}$이면
$$
g_{N+1} \le b + \frac{b^2}{a} = \frac{b(a + b)}{a} = \frac{b}{a}
$$
이므로 귀납법으로 모든 $N$에서 $g_N \le \tfrac{b}{a}$이고 $\theta \le \tfrac{b}{a} < 1$이다. 방정식의 근이므로 $\theta = \tfrac{b}{a}$이다. 둘째 식은 부호를 바꾸어 얻는다.

**(2)** 판정의 (1)의 (ii)에 의해 $F(0, 0) = a\,F(1, 0) + b\,F(-1, 0)$이다. $a > \tfrac{1}{2}$이면 이것은 $b + b = 2b = 1 - (2a - 1)$이고, $a < \tfrac{1}{2}$이면 $a + a = 2a = 1 - (1 - 2a)$이며, $a = \tfrac{1}{2}$이면 $1$이다. $G$의 값은 판정의 (3)의 (ii)이다. $0 < a < 1$이면 이웃한 두 정수 사이를 양쪽으로 갈 수 있으므로 기약이다. $a = 0$이면 $0$에서 $1$로, $a = 1$이면 $0$에서 $-1$로 갈 수 없다.

**(3)** 앞부분은 (2)와 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]]의 (2)이다. 예의 (3)의 (ii)에 의해 $P_0$에 대하여 처음 $2m$걸음의 열은 저마다 확률이 $2^{-2m}$이다. 따라서 $P_0(T_0 > 2m)$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 $\mathsf{W}_{2m}$에서 $1 \le t \le 2m$인 모든 $t$에 대해 $s_t \ne 0$일 확률이고, [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 (2)의 (i)에 의해 $u_{2m}$이다($m = 0$이면 둘 다 $1$이다). 예의 (3)의 (i)에 의해 $u_{2m} = p_{2m}(0, 0)$이고 $n$이 홀수이면 $p_n(0, 0) = 0$이므로
$$
\begin{aligned}
m_0 &\ge \sum_{m=0}^{\infty} P_0(T_0 > 2m) \\
&= \sum_{m=0}^{\infty} p_{2m}(0, 0) = G(0, 0)
\end{aligned}
$$
이다. $0$은 되돌아오는 상태이므로 $G(0, 0) = \infty$이다. $m_i = m_0$이다.

**(4)** $a > \tfrac{1}{2}$라 하자. 모든 상태가 되돌아오지 않으므로 [[number-of-visits-to-a-state|상태를 방문하는 횟수]]의 (5)에 의해 거의 확실히 모든 $M$에 대하여 언젠가부터 $|X_n| \ge M$이다. 걸음이 모두 $1$이거나 $-1$이면 $X_n$은 $0$을 지나지 않고 부호를 바꿀 수 없으므로, 이런 경로는 (가) 진술의 조건을 만족하거나 (나) 모든 $M$에 대하여 언젠가부터 $X_n \le -M$이다. (나)인 경로의 집합이 $P_\nu$-영집합임을 보이면 된다. $X_0 = i$이고 (나)이면 $k > -i$인 모든 자연수 $k$에서 $T_{-k} < \infty$이므로, (나)인 경로는
$$
E_i = \{X_0 = i\} \cap \bigcap_{k > -i} \{T_{-k} < \infty\}
$$
들의 합집합에 든다. 여기서 $k$는 자연수이다. $E_i$들의 급수 표현의 족은 [[number-of-visits-to-a-state|상태를 방문하는 횟수]]의 (1)의 족과 $\mathcal{C}$의 원소 $\{X_0 = i\}$들에서 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iv)로 정해진다. $k > -i$이면 $-k$는 $i$보다 $i + k$만큼 왼쪽에 있으므로, 멈춤의 (3)의 (i)을 상수 $0$인 멈춤 시각에 쓰면 (1)에 의해
$$
\begin{aligned}
P_\nu(E_i) &\le \nu(i)\,F(i, -k) \\
&= \nu(i)\Bigl(\frac{b}{a}\Bigr)^{i+k}
\end{aligned}
$$
이다. 오른쪽은 $k$가 커질 때 $0$으로 수렴하므로 $P_\nu(E_i) = 0$이고, 가산 개의 합집합의 확률도 $0$이다. $a < \tfrac{1}{2}$이면 부호를 바꾼다.

**(5)** $\mathbb{Z}^d$는 $\{1, \dots, d\}$에서 가산집합 $\mathbb{Z}$로의 함수 전체의 집합이므로 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)의 (iii)). 격자는 연결 회로망이므로([[examples-of-networks|회로망의 예]]의 (3)의 (i)) [[communicating-classes|서로 오가는 상태의 류]]의 (6)의 (ii)에 의해 $p$는 기약이다. [[polya-theorem|폴리아 정리]]의 (1)과 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]]의 (5)의 (ii)에 의해 $p$는 $d \le 2$이면 되돌아오는 연쇄이고 $d \ge 3$이면 되돌아오지 않는 연쇄이다. (i)은 그 항목의 (2)이다. (ii)는 그 항목의 (3)의 (i)을 유한집합 $\{x : \|x\|_1 < M\}$에 쓴 것이다. 이 집합의 원소의 좌표는 모두 $-M$과 $M$ 사이의 정수이므로 유한집합이다.
:::

## 예시와 반례

:::example[오른쪽으로 갈 확률이 3 분의 2 인 걷기]
$a = \tfrac{2}{3}$이면 $\tfrac{b}{a} = \tfrac{1}{2}$입니다. $3$에서 출발해 언젠가 $0$에 닿을 확률은 $\tfrac{1}{8}$이고, $-3$에서 출발하면 $1$입니다. $0$으로 돌아올 확률은 $1 - \tfrac{1}{3} = \tfrac{2}{3}$이고, $0$에 있는 횟수의 평균은 출발할 때를 세어 $G(0, 0) = 3$입니다. 첫걸음으로 확인하면 $\tfrac{2}{3} \cdot \tfrac{1}{2} + \tfrac{1}{3} \cdot 1 = \tfrac{2}{3}$입니다.
:::

:::example[두 칸씩 가는 걷기]
$\mathbb{Z}$ 위에서 $\tfrac{1}{2}$씩의 확률로 두 칸 오른쪽이나 두 칸 왼쪽으로 가는 걷기는 짝수끼리, 홀수끼리만 오갑니다. 류가 둘이고, 저마다 한 칸씩 가는 공정한 걷기를 두 배로 늘인 것이므로 모든 상태가 되돌아옵니다. $0$에서 출발하면 모든 짝수를 무한히 자주 찾지만 $1$은 한 번도 찾지 않습니다. 기약이 아니기 때문입니다.
:::

:::counterexample[평면과 공간의 차이]
차원을 올려도 되돌아올 것이라는 추측은 $d = 3$에서 깨집니다. (5)에 의해 $\mathbb{Z}^2$의 걷기는 거의 확실히 모든 점을 무한히 자주 찾지만, $\mathbb{Z}^3$의 걷기는 거의 확실히 어떤 유한집합이든 언젠가 떠나 다시 들어오지 않습니다. 두 걷기 모두 치우치지 않았으므로, 되돌아오지 않는 까닭이 늘 치우침에 있는 것은 아닙니다.
:::

## 확인 질문

:::check[$a = \tfrac{3}{4}$인 걷기가 $0$에서 출발해 $0$으로 정확히 한 번 돌아올 확률은?]
$F(0, 0) = 1 - \tfrac{1}{2} = \tfrac{1}{2}$입니다. 한 번 이상 돌아올 확률은 $\tfrac{1}{2}$, 두 번 이상은 $\tfrac{1}{4}$이므로 정확히 한 번은 $\tfrac{1}{4}$입니다.
:::

:::check[$a = 1$일 때 (1)과 (2)는 무엇을 말하는가?]
언제나 오른쪽으로 한 칸 가는 연쇄입니다. $b/a = 0$이므로 왼쪽에 있는 점에 닿을 확률은 $0$이고, 오른쪽에 있는 점에 닿을 확률은 $1$이며, $F(i, i) = 1 - 1 = 0$입니다. $G(i, i) = 1$은 출발할 때의 한 번입니다.
:::

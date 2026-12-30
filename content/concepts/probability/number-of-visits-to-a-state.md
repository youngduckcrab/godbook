---
title: 상태를 방문하는 횟수
title_en: Number of Visits to a State
aliases: [방문 횟수, 무한히 자주 되돌아온다, 방문 횟수의 분포, 되돌아옴의 이분법, number of visits, infinitely many returns, return theorem]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "가산 상태의 연쇄가 한 상태를 찾는 횟수의 분포를 구한다. r 번 이상 찾을 확률은 처음 닿을 확률에 돌아올 확률을 r − 1 번 곱한 것이고, 되돌아오는 상태는 한 번 닿으면 거의 확실히 무한히 자주, 되돌아오지 않는 상태는 거의 확실히 유한 번만 찾는다. 모든 상태에 함께 통하는 하나의 영집합도 얻는다."
requires: [recurrent-and-transient-states, strong-markov-property, markov-chain-on-countable-states, events-with-determined-probability, expectation-on-a-path-space, integral-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, series-indexed-from-zero]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Proposition 3.1 (p.133)"
    checked: original
    note: "출처는 N_x 를 시각 0 부터 센 횟수로 두고, 강한 마르코프 성질로 P_x[N_x ≥ k] = P_x[H_x < ∞]^{k−1} 을 얻어 되돌아올 확률이 1 이면 횟수가 거의 확실히 무한, 1 보다 작으면 거의 확실히 유한이라는 것을 증명한다. 출처의 횟수는 이 항목의 V_x 에 1 을 더한 것이다. 되돌아오지 않는 경우의 기댓값을 출처는 1/P_x[H_x < ∞] 로 적는데, 바로 앞의 등비급수의 합은 1/(1 − P_x[H_x < ∞]) 이다. (3)의 (ii)에서 i = j 로 두고 1 을 더한 값은 뒤의 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:368 (Return Theorem), source/06-Classification.Rmd:444 (Recurrence Criterion), source/06-Classification.Rmd:861–878 (Gambler's ruin), source/06-Classification.Rmd:880–892 (Deterministically monotone Markov chain)"
    checked: original
    note: "Return Theorem 은 i 에서 출발한 연쇄가 i 로 무한히 자주 돌아오거나, 돌아온 횟수가 기하분포를 따른다는 것이고, (1)과 (2)에서 i = j 인 경우이다. 출처는 첫째 경우와 둘째 경우의 증명을 강한 마르코프 성질에 기대어 말로 설명한다. 뒤의 정리의 증명은 횟수의 기댓값이 n 단계 뒤에 제자리에 있을 확률의 합이라는 것을 쓰면서 기댓값과 무한 합의 차례를 바꾸는 것은 엄밀하게 증명하지 않았다고 적는다. (3)의 (i)이 그 등식이다. 예시 '두 끝에서 멈추는 걷기'는 Gambler's ruin 에서 a = 2 이고 이길 확률이 1/2 인 경우이고, 반례 '무한집합은 떠나지 않을 수 있다'의 연쇄는 Deterministically monotone Markov chain 과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, $P_\nu$, $P_i$, $\mathbb{E}_i$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, $T_j$와 $r$번째 도달 시각 $T_j^{(r)}$은 [[strong-markov-property|강한 마르코프 성질]]의 것이며, $F(i, j)$, $G(i, j)$와 되돌아오는 상태는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 것이다. 거의 확실히와 확률이 정해지는 사건, 사건의 급수 표현의 족은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $\nu$는 $S$ 위의 분포, $i, j \in S$이고 $r$은 자연수이다. 거듭제곱에서 $0^0 = 1$로 둔다.

**방문 횟수.** 경로 $x$에 대하여 $X_n(x) = j$인 자연수 $n$의 개수를 $V_j(x) \in \{0, 1, 2, \dots\} \cup \{\infty\}$로 쓰고 $j$의 **방문 횟수**(number of visits)라 한다. 시각 $0$에 $j$에 있는 것은 세지 않는다. 집합 $A$에 닿기 전까지만 시각 $0$부터 세는 [[expected-number-of-visits|방문 횟수의 기댓값과 근본 행렬]]의 $V_y$와는 다른 수이다. $V_j(x) = \infty$이면 $x$가 $j$를 **무한히 자주** 찾는다고 한다.

다음이 성립한다.

1. (방문 횟수의 분포) $\{V_j \ge r\} = \{T_j^{(r)} < \infty\}$이고 이 사건의 확률은 정해지며
   $$
   P_i(V_j \ge r) = F(i, j)\,F(j, j)^{r-1}
   $$
   이다. $(j, r) \in S \times \mathbb{N}$에 대한 사건 $\{V_j \ge r\}$들과 $j \in S$에 대한 사건 $\{V_j = \infty\}$들의 급수 표현의 족이 정해진다.
2. (무한히 자주이거나 유한 번)
   - (i) $j$가 되돌아오는 상태이면 $P_\nu(V_j = \infty) = P_\nu(T_j < \infty)$이다. 특히 $P_i(V_j = \infty) = F(i, j)$이고 $P_j(V_j = \infty) = 1$이다.
   - (ii) $j$가 되돌아오지 않는 상태이면 $P_\nu(V_j = \infty) = 0$이다.
   - (iii) $P_j(V_j = \infty)$는 $1$이거나 $0$이고, $1$인 것은 정확히 $j$가 되돌아오는 상태일 때이다.
3. (방문 횟수의 평균)
   - (i) $[0, \infty]$에서
     $$
     \begin{aligned}
     &\sum_{r=1}^{\infty} P_i(V_j \ge r) \\
     &\quad = \sum_{n=1}^{\infty} p_n(i, j)
     \end{aligned}
     $$
     이다.
   - (ii) $j$가 되돌아오지 않는 상태이면, $V_j$가 유한한 곳에서 $V_j$, 다른 곳에서 $0$인 함수는 $P_i$에 대하여 적분가능하고 기댓값이 $\dfrac{F(i, j)}{1 - F(j, j)}$이다. 이것은 (i)의 두 합과 같다.
4. (모든 상태를 한꺼번에) $P_\nu$에 대하여 거의 확실히, 모든 $j \in S$에서 다음이 함께 성립한다: $j$가 되돌아오지 않는 상태이면 $V_j < \infty$이고, $j$가 되돌아오는 상태이면 $V_j = 0$이거나 $V_j = \infty$이다.
5. (유한집합을 떠난다) $P_\nu$에 대하여 거의 확실히, 되돌아오지 않는 상태로만 된 모든 유한집합 $D \subseteq S$에 대하여 $N$이 있어 $n \ge N$이면 $X_n \notin D$이다.
:::

:::english
The transition function $p$, $p_n$, $P_\nu$, $P_i$, $\mathbb{E}_i$ and $X_n$ are as in the entry on Markov chains on countably many states, $T_j$ and the times $T_j^{(r)}$ of the $r$-th hit as in the entry on the strong Markov property, and $F(i, j)$, $G(i, j)$ and recurrent states as in the entry on recurrent and transient states. Almost surely, events with determined probability and families of series representations of events are as in the entry on events with determined probability. $S$ is a nonempty countable set, $p$ is a transition function on $S$, $\nu$ is a distribution on $S$, $i, j \in S$, and $r$ is a natural number. In powers we put $0^0 = 1$.

**Number of visits.** For a path $x$ we write $V_j(x) \in \{0, 1, 2, \dots\} \cup \{\infty\}$ for the number of natural numbers $n$ with $X_n(x) = j$ and call it the **number of visits** to $j$. Being at $j$ at time $0$ is not counted. This differs from the number $V_y$ in the entry on the expected number of visits, which counts from time $0$ and only until a set $A$ is hit. If $V_j(x) = \infty$, we say that $x$ visits $j$ **infinitely often**.

The following hold.

1. (Distribution of the number of visits) $\{V_j \ge r\} = \{T_j^{(r)} < \infty\}$, the probability of this event is determined, and
   $$
   P_i(V_j \ge r) = F(i, j)\,F(j, j)^{r-1}.
   $$
   Families of series representations of the events $\{V_j \ge r\}$ for $(j, r) \in S \times \mathbb{N}$ and of the events $\{V_j = \infty\}$ for $j \in S$ are determined.
2. (Infinitely often or finitely often)
   - (i) If $j$ is recurrent, then $P_\nu(V_j = \infty) = P_\nu(T_j < \infty)$. In particular $P_i(V_j = \infty) = F(i, j)$ and $P_j(V_j = \infty) = 1$.
   - (ii) If $j$ is transient, then $P_\nu(V_j = \infty) = 0$.
   - (iii) $P_j(V_j = \infty)$ is $1$ or $0$, and it is $1$ if and only if $j$ is recurrent.
3. (Mean number of visits)
   - (i) In $[0, \infty]$,
     $$
     \begin{aligned}
     &\sum_{r=1}^{\infty} P_i(V_j \ge r) \\
     &\quad = \sum_{n=1}^{\infty} p_n(i, j).
     \end{aligned}
     $$
   - (ii) If $j$ is transient, the function equal to $V_j$ where $V_j$ is finite and to $0$ elsewhere is integrable with respect to $P_i$ with expectation $\dfrac{F(i, j)}{1 - F(j, j)}$. This equals both sums in (i).
4. (All states at once) With respect to $P_\nu$, almost surely the following hold together for all $j \in S$: if $j$ is transient, then $V_j < \infty$; if $j$ is recurrent, then $V_j = 0$ or $V_j = \infty$.
5. (Leaving finite sets) With respect to $P_\nu$, almost surely, for every finite set $D \subseteq S$ consisting of transient states there is an $N$ such that $X_n \notin D$ for $n \ge N$.
:::

## 직관

앞면이 나올 확률이 $F$인 동전을 뒷면이 나올 때까지 던진다고 합시다. 상태 $j$에 있는 연쇄는 떠날 때마다 이런 동전을 던지는 것과 같습니다. 앞면이면 언젠가 돌아오고, 뒷면이면 영영 돌아오지 않습니다. 돌아올 때마다 새로 시작하므로 던지기는 서로 독립이고 확률도 같습니다. $F = 1$이면 뒷면이 나오지 않으므로 끝없이 돌아오고, $F < 1$이면 언젠가 뒷면이 나와 방문은 유한 번으로 끝납니다. 중간은 없습니다. "무한히 자주 돌아올 확률이 절반"인 상태는 없습니다.

다른 상태 $i$에서 출발하면 먼저 $j$에 닿아야 하므로 처음 한 번에만 $F(i, j)$를 곱합니다. 닿기만 하면 그 뒤의 이야기는 같습니다.

(4)는 순서에 관한 주의입니다. (2)는 상태 하나를 정했을 때 예외인 경로의 확률이 $0$이라고 말합니다. 상태가 무한히 많으면 예외인 경로를 모두 모은 것도 확률이 $0$인지 따로 확인해야 합니다. 상태가 가산 개이고 예외마다 덮는 방법이 식으로 정해져 있으므로 그렇습니다.

## 증명

:::idea
$r$번째 방문 뒤에는 연쇄가 $j$에서 새로 시작하므로 한 번 더 찾을 때마다 $F(j, j)$가 곱해진다. 무한히 자주 찾는 사건은 줄어드는 사건들의 교집합이다.
:::

:::hint
[[strong-markov-property|강한 마르코프 성질]]의 (4)의 (i)을 $\sigma = \tau = T_j$로 쓴다.
:::

:::hint
(3)의 (i)의 오른쪽은 $\{X_n = j\}$의 확률의 합이다. [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 (3)과 등비급수로 두 쪽을 견준다.
:::

:::proof
[[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다.

**(1)** 멈춤의 (1)의 (iv)에 의해 $T_j^{(r)}(x) < \infty$인 것은 $X_n(x) = j$인 자연수 $n$이 $r$개 이상 있을 때이다. $T_j$가 유한한 경로에서는 언제나 $X_{T_j} = j$이므로 멈춤의 (4)를 $\nu = \delta_i$, $\sigma = \tau = T_j$, $A = B_l = \Omega$로 쓸 수 있다. 이때 $\sigma_{r-1} = T_j^{(r)}$이고
$$
\begin{aligned}
&P_i(T_j^{(r)} < \infty) \\
&\quad = P_i(T_j < \infty)\,P_j(T_j < \infty)^{r-1}
\end{aligned}
$$
이다. $\{T_j^{(r)} < \infty\}$들의 급수 표현의 족은 멈춤의 (2)의 (iii)이 식으로 준다. $\{V_j = \infty\} = \bigcap_{r=1}^{\infty} \{V_j \ge r\}$이므로 사건의 (4)의 (iv)에 의해 $j \in S$에 대한 이 사건들의 족도 정해진다. 이 족들은 모든 $P_\nu$에 대하여 그러하다.

**(2)** 멈춤의 (4)의 (i)을 $P_\nu$에 쓰면 $P_\nu(V_j \ge r) = P_\nu(T_j < \infty)\,F(j, j)^{r-1}$이다. 사건 $\{V_j \ge r\}$은 $r$에 대하여 감소하므로 사건의 (4)의 (i)에 의해 $P_\nu(V_j = \infty)$는 이 수들의 극한이다. $F(j, j) = 1$이면 $P_\nu(T_j < \infty)$이고, $F(j, j) < 1$이면 $0$이다. 이것이 (i)과 (ii)이다. $\nu = \delta_j$로 두면 (iii)이 나온다.

**(3)** (i) $F(i, j) = 0$이면 왼쪽은 $0$이고, 모든 $n \ge 1$에서 $p_n(i, j) \le F(i, j) = 0$이므로 오른쪽도 $0$이다. $F(i, j) > 0$이라 하자. (1)에 의해 왼쪽은 $F(i, j) \sum_{r=1}^{\infty} F(j, j)^{r-1}$이고, 이것은 $F(j, j) < 1$이면 $\frac{F(i, j)}{1 - F(j, j)}$, $F(j, j) = 1$이면 $\infty$이다([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)). 판정의 (3)의 (ii)에 의해 두 경우 모두 $F(i, j)\,G(j, j)$이다. 판정의 (3)의 (i)에 의해 $\sum_{n=1}^{\infty} p_n(i, j) = F(i, j)\,G(j, j)$이다($i \ne j$이면 $p_0(i, j) = 0$이고, $i = j$이면 $G(j, j) = 1 + F(j, j)\,G(j, j)$에서 $n = 0$인 항이 $1$이다. $G(j, j) = \infty$이면 $i = j$일 때 두 쪽이 모두 $\infty$이다).

(ii) (2)의 (ii)에 의해 거의 확실히 $V_j < \infty$이고, 이런 경로에서 $V_j(x) = \sum_{n=1}^{\infty} \chi_{\{X_n = j\}}(x)$이다. 단순함수 $\chi_{\{X_n = j\}}$의 $\lVert \cdot \rVert_1$은 $p_n(i, j)$이고 그 합은 (i)에 의해 $\frac{F(i, j)}{1 - F(j, j)}$로 유한하다. 그러므로 이들은 진술의 함수의 급수 표현이고, 적분하면 기댓값이 나온다.

**(4)** $j \in S$마다 $E_j$를, $j$가 되돌아오지 않는 상태이면 $\{V_j = \infty\}$, 되돌아오는 상태이면 $\{V_j \ge 1\} - \{V_j = \infty\}$라 하자. (2)에 의해 모든 $j$에서 $P_\nu(E_j) = 0$이다. $\{V_j = \infty\} \subseteq \{V_j \ge 1\}$이므로 뒤의 집합의 지시함수는 두 지시함수의 차이고, (1)의 족과 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (ii)에 의해 $(E_j)_{j \in S}$의 급수 표현의 족이 정해진다. $S$는 가산이므로 사건의 (4)의 (ii)에 의해 $\bigcup_{j \in S} E_j$의 확률은 $0$이다($S$가 유한집합이면 빈자리를 공집합으로 채운다). 이 집합 밖의 경로가 진술의 조건을 모두 만족한다.

**(5)** (4)의 조건을 만족하는 경로에서 $D$의 원소마다 방문은 유한 번이고 $D$는 유한집합이므로 $X_n \in D$인 $n$은 유한 개이다.
:::

## 예시와 반례

:::example[절반의 확률로 돌아오는 상태]
$F(j, j) = \tfrac{1}{2}$이면 $j$에서 출발해 정확히 $r$번 돌아올 확률은 $(\tfrac{1}{2})^r - (\tfrac{1}{2})^{r+1} = (\tfrac{1}{2})^{r+1}$입니다. 한 번도 돌아오지 않을 확률이 $\tfrac{1}{2}$, 한 번이 $\tfrac{1}{4}$, 두 번이 $\tfrac{1}{8}$이고, 평균은 (3)의 (ii)에서 $\dfrac{1/2}{1 - 1/2} = 1$번입니다. 출발할 때까지 세면 $2$번이고 이것이 $G(j, j)$입니다.
:::

:::example[두 끝에서 멈추는 걷기]
$S = \{0, 1, 2\}$이고 $p(1, 0) = p(1, 2) = \tfrac{1}{2}$, $p(0, 0) = p(2, 2) = 1$이라 합시다. $0$과 $2$는 되돌아오는 상태이고 $1$은 되돌아오지 않는 상태입니다. $1$에서 출발하면 $P_1(V_0 = \infty) = F(1, 0) = \tfrac{1}{2}$입니다. (4)에 따라 거의 모든 경로에서 $V_0$과 $V_2$는 $0$이거나 $\infty$이고, 이 연쇄에서는 둘 가운데 정확히 하나가 $\infty$입니다.
:::

:::counterexample[무한집합은 떠나지 않을 수 있다]
(5)에서 $D$가 유한집합이라는 가정을 빼면 결론이 깨질 수 있습니다. $S = \mathbb{Z}_{\ge 0}$이고 언제나 오른쪽으로 한 칸 가는 연쇄 $p(n, n + 1) = 1$에서는 모든 상태가 되돌아오지 않는 상태입니다. 상태마다 많아야 한 번 찾지만, 짝수 전체의 집합은 끝없이 찾습니다.
:::

## 확인 질문

:::check[$P_i(V_j = \infty) = \tfrac{1}{3}$이 될 수 있는가?]
$i \ne j$이면 될 수 있습니다. $j$가 되돌아오는 상태이고 $F(i, j) = \tfrac{1}{3}$이면 (2)의 (i)에 의해 그렇습니다. $i = j$이면 (2)의 (iii)에 의해 될 수 없습니다.
:::

:::check[방문 횟수의 평균이 무한하면 방문 횟수가 무한할 확률이 양수라고 말할 수 있는가?]
연쇄의 상태를 찾는 횟수에서는 그렇습니다. $\sum_{n=1}^{\infty} p_n(i, j) = \infty$이면 (3)의 (i)과 (1)에 의해 $F(i, j) > 0$이고 $F(j, j) = 1$이므로 $P_i(V_j = \infty) = F(i, j) > 0$입니다. $0$ 이상인 정수를 값으로 하는 아무 확률변수에나 통하는 말은 아닙니다. 값이 $n$일 확률이 $\tfrac{1}{n(n+1)}$($n \ge 1$)이면 값은 언제나 유한하지만 평균은 $\sum_{n=1}^{\infty} \tfrac{1}{n+1} = \infty$입니다.
:::

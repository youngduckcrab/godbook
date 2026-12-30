---
title: 되돌아오는 상태와 그 판정
title_en: Recurrent and Transient States
aliases: [되돌아오는 상태, 되돌아오지 않는 상태, 재귀적 상태, 일시적 상태, 첫 귀환 등식, 평균 귀환 시각, 양으로 되돌아오는 상태, 영으로 되돌아오는 상태, recurrent state, persistent state, transient state, positive recurrent, null recurrent, mean recurrence time, first return decomposition]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "가산 상태의 연쇄가 어떤 상태로 언젠가 돌아올 확률이 1 인지로 상태를 둘로 나눈다. 처음 돌아온 시각으로 나눈 등식에서 n 단계 뒤에 제자리에 있을 확률의 합이 무한한지로 판정하는 법을 얻고, 돌아오는 데 걸리는 시간의 평균을 꼬리의 합으로 정해 그 뜻을 밝히며, 회로망의 걷기와 상태가 유한 개인 연쇄에서 배운 것과 같다는 것을 보인다."
requires: [strong-markov-property, markov-chain-on-countable-states, events-with-determined-probability, expectation-on-a-path-space, integral-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, terms-of-convergent-series-tend-to-zero, series-indexed-from-zero, examples-of-countable-markov-chains, recurrent-network, renewal-equation-for-returns, ergodic-and-regular-chains, first-hitting-path-space, mean-first-passage-and-recurrence-times, expectation, first-return-of-simple-walk]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.2절, Definition 4.2.1, 4.2.2 (p.53), Theorem 4.2.3 (p.54), Corollary 4.2.4, 4.2.5, Definition 4.2.6, 4.2.7 (p.55)"
    checked: original
    note: "출처는 되돌아오는 상태를 persistent 또는 recurrent, 아닌 것을 transient 라 하고, 첫 도달 시각으로 나누어 p_n(i, j)를 f_ij(k)와 p_{n−k}(j, j)의 곱의 합으로 적고, 거기서 생성함수 사이의 등식을 얻은 뒤 아벨의 정리로 s 를 1 로 보내 급수 판정을 증명한다. 증명의 첫 등식이 (2)이고, 이 항목은 생성함수 대신 유한 합의 부등식과 0 이상인 항의 합으로 (3)과 (4)를 증명한다. (5)는 Corollary 4.2.5 이다. 평균 귀환 시각은 출처에서 기댓값 E[τ_j | X_0 = j] 이고 transient 이면 무한이라고 적는다. 이 항목은 꼬리의 확률의 합으로 정하고 (6)에서 그 뜻을 증명한다. null 과 positive 의 구별은 Definition 4.2.7 의 것이다. 예시 '성공의 이어짐'에서 올라갈 확률이 모두 같은 경우는 Example 4.1.7 (p.53)의 연쇄이다."
  - ref: berglund-processus-aleatoires
    loc: "2.3절, Définition 2.3.1 (p.37), Proposition 2.3.2 (p.38), Théorème 2.3.3 (p.38–39), Corollaire 2.3.4 (p.39–40); 2.4절, Définition 2.4.4 (p.44); 2.6절, Exercice 2.2 (p.47–48)"
    checked: original
    note: "Proposition 2.3.2 는 (2)의 등식이고 출처는 renouvellement(갱신) 방정식이라 부른다. Théorème 2.3.3 은 되돌아오는 것과 제자리에 있을 확률의 합이 무한한 것의 동치이다. 되돌아오면 무한하다는 쪽은 S = 1 + S 에서, 거꾸로는 멱급수에서 s 를 1 로 보내 얻는다. (3)의 앞부분은 출처와 같은 셈이고, 뒤쪽은 유한 합의 부등식으로 바꾸었다. 양으로, 영으로 되돌아오는 상태의 구별은 Définition 2.4.4 에 있다. 예시 '성공의 이어짐'에서 올라갈 확률이 모두 같은 경우는 0 으로 처음 돌아오는 시각의 분포와 0 이 양으로 되돌아온다는 것을 묻는 Exercice 2.2 의 연쇄이다. 반례 '(5)의 역'의 공정한 걷기는 Corollaire 2.3.4 에서 d = 1 인 경우와 같은 대상이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Definition 3.2, Proposition 3.3 (p.133–134)"
    checked: original
    note: "출처의 U(x, y)는 x 에서 출발해 시각 0 부터 세어 y 를 찾는 횟수의 기댓값이고 G(i, j)와 같은 수이다. Proposition 3.3 의 (ii)와 (iii)이 각각 (4)와 (3)의 (i)에 해당한다. (ii)의 증명은 출처에서 연습문제로 남긴다."
  - ref: afp-markov-chains-and-martingales
    loc: "Markov_Models/Classifying_Markov_Chain_States.thy:389 (p_eq_sum_p_f), Markov_Models/Classifying_Markov_Chain_States.thy:595 (recurrent_iff_G_infinite)"
    checked: original
    note: "앞의 보조정리는 (2)의 등식을 처음 닿는 시각을 0 부터 세는 꼴로 적은 것이고, 뒤의 보조정리는 (4)이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:303–345 (Transience and recurrence), source/06-Classification.Rmd:443–446 (Recurrence Criterion)"
    checked: original
    note: "출처는 첫 방문 시각으로 recurrent, positive recurrent, null recurrent, transient 를 정한다. Recurrence Criterion 이 (4)이고, 출처는 Return Theorem 과 횟수의 기댓값으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, $P_\nu$, $P_i$, $\mathbb{E}_\nu$, $X_n$, $\mathcal{C}$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, 경로 공간 위의 멈춤 시각과 첫 도달 시각 $T_D$, $T_j$는 [[strong-markov-property|강한 마르코프 성질]]의 것이다. $[0, \infty]$에서의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]], 곱과 순서는 [[extended-nonnegative-reals]]의 것이며 $0 \cdot \infty = 0$이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $i, j \in S$이다. $T_j \ge 1$이므로 시각 $0$에 $j$에 있는 것은 도달로 세지 않는다.

**처음 도달할 확률.** 자연수 $n$에 대하여
$$
\begin{gathered}
f_n(i, j) = P_i(T_j = n), \\
F(i, j) = P_i(T_j < \infty) = \sum_{n=1}^{\infty} f_n(i, j), \\
G(i, j) = \sum_{n=0}^{\infty} p_n(i, j)
\end{gathered}
$$
로 쓴다. $f_n(i, j)$와 $F(i, j)$는 $0$ 이상 $1$ 이하인 실수이고 $G(i, j) \in [0, \infty]$이다. $F(i, i)$는 $i$에서 출발해 언젠가 $i$로 돌아올 확률이다.

**되돌아오는 상태.** $F(i, i) = 1$이면 $i$를 **되돌아오는 상태**(recurrent state), $F(i, i) < 1$이면 **되돌아오지 않는 상태**(transient state)라 한다. recurrent를 "재귀적", transient를 "일시적"이라 옮기기도 한다. [[absorbing-chain|흡수 연쇄]]의 "일시 상태"는 흡수 연쇄에서만 쓰는 말로, 흡수 상태가 아닌 상태를 이른다.

**기다림의 평균.** 경로 공간 위의 멈춤 시각 $\tau$와 분포 $\nu$에 대하여
$$
m_\nu(\tau) = \sum_{n=0}^{\infty} P_\nu(\tau > n) \in [0, \infty]
$$
로 쓰고 $\tau$의 **평균**이라 한다. $\{\tau > n\}$은 $\mathcal{C}$의 원소이다. $\nu = \delta_i$이면 $m_i(\tau)$로 쓴다. $m_i = m_i(T_i)$를 $i$의 **평균 귀환 시각**(mean recurrence time)이라 한다. 되돌아오는 상태 $i$는 $m_i < \infty$이면 **양으로 되돌아온다**(positive recurrent)고 하고, $m_i = \infty$이면 **영으로 되돌아온다**(null recurrent)고 한다. 확률공간의 질량 함수도 $m$으로 쓰지만 여기서 $m$에는 분포나 상태가 아래첨자로 붙는다.

다음이 성립한다.

1. (첫걸음으로 나누기) $D \subseteq S$이고 $n \ge 0$이라 하자.
   - (i) $P_i(T_D > n + 1) = \sum_{k \in S - D} p(i, k)\,P_k(T_D > n)$이다.
   - (ii)
     $$
     \begin{aligned}
     &P_i(T_D < \infty) \\
     &\ = \sum_{k \in D} p(i, k) \\
     &\ \ + \sum_{k \in S - D} p(i, k) \\
     &\qquad\quad \cdot P_k(T_D < \infty)
     \end{aligned}
     $$
     이고 $m_i(T_D) = 1 + \sum_{k \in S - D} p(i, k)\,m_k(T_D)$이다.
2. (첫 귀환 등식) $n$이 자연수이면
   $$
   p_n(i, j) = \sum_{k=1}^{n} f_k(i, j)\,p_{n-k}(j, j)
   $$
   이다.
3. (합의 등식)
   - (i) $i \ne j$이면 $G(i, j) = F(i, j)\,G(j, j)$이고, $G(j, j) = 1 + F(j, j)\,G(j, j)$이다. 특히 언제나 $G(i, j) \le G(j, j)$이다.
   - (ii) $F(j, j) < 1$이면 $G(j, j) = \dfrac{1}{1 - F(j, j)}$이고, $F(j, j) = 1$이면 $G(j, j) = \infty$이다.
4. (급수로 하는 판정) $j$가 되돌아오는 상태인 것은 정확히 $\sum_{n=0}^{\infty} p_n(j, j) = \infty$일 때이다.
5. (되돌아오지 않는 상태) $j$가 되돌아오지 않는 상태이면 모든 $i \in S$에서 $G(i, j) < \infty$이고 $\lim_{n \to \infty} p_n(i, j) = 0$이다.
6. (기다림의 평균의 뜻)
   - (i) 멈춤 시각 $\tau$에 대하여, $P_\nu(\tau < \infty) = 1$이면 $m_\nu(\tau) = \sum_{n=1}^{\infty} n\,P_\nu(\tau = n)$이고, $P_\nu(\tau < \infty) < 1$이면 $m_\nu(\tau) = \infty$이다. $m_\nu(\tau) < \infty$이면, $\tau$가 유한한 곳에서 $\tau$, 다른 곳에서 $0$인 함수는 $P_\nu$에 대하여 적분가능하고 기댓값이 $m_\nu(\tau)$이다.
   - (ii) $i$가 되돌아오는 상태이면 $m_i = \sum_{n=1}^{\infty} n\,f_n(i, i)$이고, 되돌아오지 않는 상태이면 $m_i = \infty$이다. 따라서 $m_i < \infty$이면 $i$는 되돌아오는 상태이다.
   - (iii) $m_i \ge 1$이고, 등호는 정확히 $p(i, i) = 1$일 때 성립한다.
7. (앞의 강의와의 일치)
   - (i) $(V, c)$가 $V$가 가산집합인 회로망이고 $p$가 [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (5)의 전이함수라 하자. [[recurrent-network|되돌아오는 회로망]]의 기호로 $o \in V$에서 $f_n(o) = f_n(o, o)$, $F(o) = F(o, o)$이고, $x \ne o$이면 $\operatorname{hit}(x, o) = F(x, o)$이다. 따라서 "$o$로 되돌아온다"는 것은 $o$가 되돌아오는 상태라는 것이고, $(V, c)$가 되돌아오는 회로망인 것은 정확히 연결 회로망이고 모든 점이 되돌아오는 상태일 때이다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (1)과 (3)은 (2)와 (3), (4)에서 $i = j = o$인 경우이다.
   - (ii) $S = \{1, \dots, r\}$이고 $p$가 [[ergodic-and-regular-chains|에르고딕 연쇄]]의 전이행렬에서 나온 것이면 모든 상태가 양으로 되돌아오고, $m_j$는 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 평균 귀환 시간 $\rho_j$와 같다.
:::

:::english
The transition function $p$, $p_n$, $P_\nu$, $P_i$, $\mathbb{E}_\nu$, $X_n$ and $\mathcal{C}$ are as in the entry on Markov chains on countably many states, and stopping times on the path space and the first hitting times $T_D$, $T_j$ as in the entry on the strong Markov property. Sums in $[0, \infty]$ are as in the entry on sums of nonnegative terms over a set, and products and order as in the entry on the extended nonnegative reals, with $0 \cdot \infty = 0$. $S$ is a nonempty countable set, $p$ is a transition function on $S$, and $i, j \in S$. Since $T_j \ge 1$, being at $j$ at time $0$ does not count as a hit.

**Probabilities of the first hit.** For natural numbers $n$ we write
$$
\begin{gathered}
f_n(i, j) = P_i(T_j = n), \\
F(i, j) = P_i(T_j < \infty) = \sum_{n=1}^{\infty} f_n(i, j), \\
G(i, j) = \sum_{n=0}^{\infty} p_n(i, j).
\end{gathered}
$$
The numbers $f_n(i, j)$ and $F(i, j)$ are real numbers between $0$ and $1$, and $G(i, j) \in [0, \infty]$. $F(i, i)$ is the probability that the chain started at $i$ ever returns to $i$.

**Recurrent states.** The state $i$ is called **recurrent** if $F(i, i) = 1$ and **transient** if $F(i, i) < 1$. The phrase "transient state" in the entry on absorbing chains is used only for absorbing chains and means a state that is not absorbing.

**Means of waiting times.** For a stopping time $\tau$ on the path space and a distribution $\nu$ we write
$$
m_\nu(\tau) = \sum_{n=0}^{\infty} P_\nu(\tau > n) \in [0, \infty]
$$
and call it the **mean** of $\tau$. The set $\{\tau > n\}$ is an element of $\mathcal{C}$. If $\nu = \delta_i$ we write $m_i(\tau)$. The number $m_i = m_i(T_i)$ is called the **mean recurrence time** of $i$. A recurrent state $i$ is called **positive recurrent** if $m_i < \infty$ and **null recurrent** if $m_i = \infty$. The mass function of a probability space is also written $m$, but here $m$ carries a distribution or a state as a subscript.

The following hold.

1. (Splitting by the first step) Let $D \subseteq S$ and $n \ge 0$.
   - (i) $P_i(T_D > n + 1) = \sum_{k \in S - D} p(i, k)\,P_k(T_D > n)$.
   - (ii) We have
     $$
     \begin{aligned}
     &P_i(T_D < \infty) \\
     &\ = \sum_{k \in D} p(i, k) \\
     &\ \ + \sum_{k \in S - D} p(i, k) \\
     &\qquad\quad \cdot P_k(T_D < \infty)
     \end{aligned}
     $$
     and $m_i(T_D) = 1 + \sum_{k \in S - D} p(i, k)\,m_k(T_D)$.
2. (First return equation) For natural numbers $n$,
   $$
   p_n(i, j) = \sum_{k=1}^{n} f_k(i, j)\,p_{n-k}(j, j).
   $$
3. (Equations for the sums)
   - (i) If $i \ne j$, then $G(i, j) = F(i, j)\,G(j, j)$; and $G(j, j) = 1 + F(j, j)\,G(j, j)$. In particular, always $G(i, j) \le G(j, j)$.
   - (ii) If $F(j, j) < 1$, then $G(j, j) = \dfrac{1}{1 - F(j, j)}$; if $F(j, j) = 1$, then $G(j, j) = \infty$.
4. (Criterion by a series) $j$ is recurrent if and only if $\sum_{n=0}^{\infty} p_n(j, j) = \infty$.
5. (Transient states) If $j$ is transient, then $G(i, j) < \infty$ and $\lim_{n \to \infty} p_n(i, j) = 0$ for every $i \in S$.
6. (Meaning of the mean of a waiting time)
   - (i) For a stopping time $\tau$: if $P_\nu(\tau < \infty) = 1$, then $m_\nu(\tau) = \sum_{n=1}^{\infty} n\,P_\nu(\tau = n)$; if $P_\nu(\tau < \infty) < 1$, then $m_\nu(\tau) = \infty$. If $m_\nu(\tau) < \infty$, the function equal to $\tau$ where $\tau$ is finite and to $0$ elsewhere is integrable with respect to $P_\nu$ with expectation $m_\nu(\tau)$.
   - (ii) If $i$ is recurrent, then $m_i = \sum_{n=1}^{\infty} n\,f_n(i, i)$; if $i$ is transient, then $m_i = \infty$. Hence $i$ is recurrent if $m_i < \infty$.
   - (iii) $m_i \ge 1$, with equality if and only if $p(i, i) = 1$.
7. (Agreement with earlier courses)
   - (i) Let $(V, c)$ be a network with $V$ countable and $p$ the transition function in (5) of the entry on examples of Markov chains on countable state spaces. In the notation of the entry on recurrent networks, $f_n(o) = f_n(o, o)$ and $F(o) = F(o, o)$ for $o \in V$, and $\operatorname{hit}(x, o) = F(x, o)$ if $x \ne o$. Hence "the walk returns to $o$" means that $o$ is a recurrent state, and $(V, c)$ is a recurrent network if and only if it is a connected network and all its points are recurrent states. Parts (1) and (3) of the entry on the renewal equation for returns are the case $i = j = o$ of (2) and of (3), (4).
   - (ii) If $S = \{1, \dots, r\}$ and $p$ comes from the transition matrix of an ergodic chain, then all states are positive recurrent, and $m_j$ equals the mean recurrence time $\rho_j$ of the entry on mean first passage and recurrence times.
:::

## 직관

상태 $j$에서 출발한 연쇄가 언젠가 $j$로 돌아오는지를 묻습니다. 돌아올 확률 $F(j, j)$를 직접 셈하려면 처음 돌아온 시각을 알아야 해서 번거롭습니다. 반면 시각 $n$에 $j$에 있을 확률 $p_n(j, j)$는 전이확률을 곱하고 더해 얻습니다. (4)는 다루기 쉬운 수들의 합이 무한한지만 보면 된다고 말합니다.

두 수를 잇는 것이 첫 귀환 등식입니다. 시각 $n$에 $j$에 있으려면 그 전이나 바로 그때 처음으로 $j$에 닿았어야 합니다. 처음 닿은 시각이 $k$이면 그 뒤로 $n - k$걸음 만에 $j$에 있으면 됩니다. 모든 $n$에 걸쳐 더하면 $G(j, j)$는 출발할 때의 한 번에, 돌아왔을 때 다시 시작하는 $G(j, j)$를 돌아올 확률만큼 더한 것이 됩니다. 돌아올 확률이 $1$이면 $G = 1 + G$이고, 유한한 수는 이 등식을 만족할 수 없습니다.

돌아온다는 것과 빨리 돌아온다는 것은 다릅니다. 언젠가 돌아올 확률이 $1$이어도 돌아오는 데 걸리는 시간의 평균은 무한할 수 있습니다. 평균을 $P_i(T_i > n)$들의 합으로 정한 까닭은 $T_i$의 값이 $\infty$일 수도 있고 유한한 시각 몇 개로 정해지지도 않기 때문입니다. 꼬리의 합은 언제나 뜻이 있고, 평균이 유한할 때에는 보통의 기댓값입니다. 앞면이 처음 나올 때까지 던진 횟수의 평균을 "첫째 던지기를 할 확률, 둘째 던지기를 할 확률, 셋째 던지기를 할 확률"을 더해 구하는 것과 같은 방법입니다.

[[kac-lemma|카츠의 보조정리]]도 귀환 시각의 평균을 다룹니다. 거기서는 확률을 보존하는 변환이 집합으로 돌아오는 시각을 그 집합 위에서 평균하고, 여기서는 상태 하나에서 출발한 연쇄의 시각을 평균합니다.

## 증명

:::idea
첫 귀환 등식을 모든 $n$에 걸쳐 더해 $G$와 $F$의 등식을 얻는다. $F(j, j) < 1$일 때 $G(j, j)$가 유한하다는 것만은 $N$까지의 유한 합에서 먼저 확인한다.
:::

:::hint
$G_N = \sum_{n=0}^{N} p_n(j, j)$로 두고 (2)를 $1 \le n \le N$에 걸쳐 더하면 $G_N \le 1 + F(j, j)\,G_N$이다.
:::

:::hint
(6)에서는 $n < k$인 쌍 $(n, k)$에 걸친 $P_\nu(\tau = k)$의 합을 두 차례로 더한다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)", [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (n)"으로 인용한다. $F(i, j) = \sum_{n=1}^{\infty} f_n(i, j)$는 멈춤의 (2)의 (iii)이다. $\{\tau > n\}$은 $\{\tau \le n\}$의 여집합이므로 멈춤의 (1)의 (i)에 의해 $\mathcal{C}$의 원소이다.

**(1)** (i) $T_D > n + 1$인 것은 $X_1 \notin D$이고 이동한 경로 $\operatorname{sh}_1(x)$에서 $T_D > n$인 것이다. $P_i(X_1 = k) = p(i, k)$이므로 연쇄의 (4)의 (v)를 $m = 1$, $A = \{X_1 \notin D\}$로 쓰면 등식이 나온다.

(ii) $T_D < \infty$인 것은 $X_1 \in D$이거나, $X_1 \notin D$이고 $\operatorname{sh}_1(x)$에서 $T_D < \infty$인 것이다. $\{T_D < \infty\} = \bigcup_{n=1}^{\infty} \{T_D = n\}$이므로 연쇄의 (4)의 (v)를 다시 쓸 수 있다. 둘째 등식은 $P_i(T_D > 0) = 1$과 (i)의 등식을 $n \ge 0$에 걸쳐 더하고 합의 (9)로 차례를 바꾼 것이다.

**(2)** $n \ge 1$이고 $X_n = j$이면 $1 \le T_j \le n$이다. $\{T_j = k\}$는 $\{0, \dots, k\}$로 정해지고 $\{X_k = j\}$에 들므로 연쇄의 (4)의 (i)에 의해
$$
\begin{aligned}
&p_n(i, j) = \sum_{k=1}^{n} P_i(T_j = k, X_n = j) \\
&\ = \sum_{k=1}^{n} P_i(T_j = k)\,P_j(X_{n-k} = j)
\end{aligned}
$$
이다.

**(3)** (i) (2)를 $n \ge 1$에 걸쳐 더한다. $n = k + l$로 쓰면 $(k, l)$은 $k \ge 1$, $l \ge 0$인 모든 쌍을 한 번씩 지나므로 합의 (7), (9)에 의해
$$
\begin{aligned}
&\sum_{n=1}^{\infty} p_n(i, j) \\
&\quad = \sum_{k=1}^{\infty} f_k(i, j) \sum_{l=0}^{\infty} p_l(j, j) \\
&\quad = F(i, j)\,G(j, j)
\end{aligned}
$$
이다. $p_0(i, j)$는 $i \ne j$이면 $0$, $i = j$이면 $1$이므로 두 등식이 나온다. $F(i, j) \le 1$이므로 $G(i, j) \le G(j, j)$이다.

(ii) $F(j, j) = 1$이면 $G(j, j) = 1 + G(j, j)$이고, 이것을 만족하는 실수는 없으므로 $G(j, j) = \infty$이다. $F(j, j) < 1$이라 하고 $G_N = \sum_{n=0}^{N} p_n(j, j)$로 두자. (2)를 $1 \le n \le N$에 걸쳐 더하면
$$
\begin{aligned}
G_N &= 1 + \sum_{k=1}^{N} f_k(j, j) \sum_{l=0}^{N-k} p_l(j, j) \\
&\le 1 + F(j, j)\,G_N
\end{aligned}
$$
이다. $G_N$은 실수이므로 $G_N \le \frac{1}{1 - F(j, j)}$이고, $N$에 대한 상한을 취하면 $G(j, j)$는 실수이다. 이제 (i)의 등식 $G(j, j) = 1 + F(j, j)\,G(j, j)$를 풀면 된다.

**(4)** (3)의 (ii)이다.

**(5)** (3)에 의해 $G(i, j) \le G(j, j) < \infty$이다. 수렴하는 급수의 항은 $0$으로 수렴한다([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)).

**(6)** (i) $P_\nu(\tau < \infty) = q < 1$이면 모든 $n$에서 $P_\nu(\tau > n) \ge 1 - q > 0$이므로 합은 $\infty$이다. $q = 1$이면 $\sum_{k=0}^{\infty} P_\nu(\tau = k) = 1$이므로 $P_\nu(\tau > n) = \sum_{k=n+1}^{\infty} P_\nu(\tau = k)$이고, 합의 (9)에 의해
$$
\begin{aligned}
m_\nu(\tau) &= \sum_{n=0}^{\infty} \sum_{k=n+1}^{\infty} P_\nu(\tau = k) \\
&= \sum_{k=1}^{\infty} k\,P_\nu(\tau = k)
\end{aligned}
$$
이다($k$를 정하면 $0 \le n < k$인 $n$은 $k$개이다). $m_\nu(\tau) < \infty$이면 $q = 1$이고, 단순함수 $\varphi_n = \chi_{\{\tau > n - 1\}}$($n \ge 1$)의 $\lVert \varphi_n \rVert_1$의 합은 $m_\nu(\tau)$로 유한하며, $\tau(x) < \infty$인 모든 $x$에서 $\sum_{n=1}^{\infty} \varphi_n(x) = \tau(x)$이다. 그러므로 $(\varphi_n)$은 진술의 함수의 급수 표현이고 적분하면 기댓값이 나온다.

(ii) (i)에서 $\nu = \delta_i$, $\tau = T_i$로 둔 것이다.

(iii) $P_i(T_i > 0) = 1$이고 $P_i(T_i > 1) = 1 - p(i, i)$이므로 $m_i \ge 1 + (1 - p(i, i))$이다. $p(i, i) = 1$이면 $n \ge 1$에서 $P_i(T_i > n) = 0$이므로 $m_i = 1$이다.

**(7)** (i) $f_n(o)$는 $\{T_o = n\}$을 $\operatorname{Pa}_n(o)$에서 잰 확률이므로 [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (5)에 의해 $f_n(o, o)$이다. 같은 항목에 의해 $F(o) = P_o\bigl(\bigcup_{n \ge 1} \{X_n = o\}\bigr) = F(o, o)$이고, $x \ne o$이면 $P_x(X_0 = o) = 0$이므로 $\operatorname{hit}(x, o) = P_x\bigl(\bigcup_{n \ge 0} \{X_n = o\}\bigr) = F(x, o)$이다. 나머지는 정의를 옮긴 것이다.

(ii) $\{j\}$의 [[first-hitting-path-space|첫 도달 경로 공간]] $(\mathcal{H}_j^{\{j\}}, m_j^{\{j\}})$에서 길이가 $\ell$인 원소 $(\ell, \eta)$는 $\{T_j = \ell\}$을 정하는 $\eta : \{0, \dots, \ell\} \to S$ 가운데 $\eta(0) = j$인 것이고, 그 질량은 전이확률의 곱 $P_j([\eta])$이다. 따라서 길이가 $\ell$인 원소의 질량의 합은 $f_\ell(j, j)$이다. $p$가 에르고딕 연쇄의 것이면 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (1)에 의해 이것은 이산 확률공간이므로 $F(j, j) = \sum_{\ell=1}^{\infty} f_\ell(j, j) = 1$이고, 도달 시각의 기댓값 $\rho_j$는 실수이며 길이마다 묶으면(합의 (8)) $\sum_{\ell=1}^{\infty} \ell\,f_\ell(j, j)$이다. (6)의 (ii)에 의해 이 수는 $m_j$이다.
:::

## 예시와 반례

:::example[성공의 이어짐]
[[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (4)의 연쇄에서 $0$에서 출발해 시각 $n$까지 $0$으로 돌아오지 않는 것은 $n$번 이어서 올라간 것이므로 $P_0(T_0 > n) = a_0 a_1 \cdots a_{n-1}$입니다. 세 경우를 견주어 봅시다.

- $a_n = \tfrac{1}{2}$이면 $P_0(T_0 > n) = (\tfrac{1}{2})^n$입니다. $0$은 되돌아오는 상태이고 $m_0 = 2$입니다.
- $a_n = \tfrac{n+1}{n+2}$이면 $P_0(T_0 > n) = \tfrac{1}{n+1}$입니다. 이 수는 $0$으로 수렴하므로 $0$은 되돌아오는 상태이지만, $m_0 = 1 + \tfrac{1}{2} + \tfrac{1}{3} + \cdots = \infty$입니다. 영으로 되돌아오는 상태입니다.
- $a_n = 1 - \tfrac{1}{(n+2)^2}$이면 $P_0(T_0 > n)$은 $\tfrac{1}{2}$로 수렴합니다. $F(0, 0) = \tfrac{1}{2}$이므로 $0$은 되돌아오지 않는 상태이고 $G(0, 0) = 2$, $m_0 = \infty$입니다.
:::

:::example[들렀다 오는 상태가 하나인 연쇄]
$S = \{0, 1\}$이고 $p(0, 0) = p(0, 1) = \tfrac{1}{2}$, $p(1, 0) = 1$이면 $f_1(0, 0) = f_2(0, 0) = \tfrac{1}{2}$이고 $m_0 = \tfrac{3}{2}$입니다. 첫 귀환 등식은 $n \ge 2$에서 $p_n(0, 0) = \tfrac{1}{2} p_{n-1}(0, 0) + \tfrac{1}{2} p_{n-2}(0, 0)$이 되고, $p_0(0, 0) = 1$, $p_1(0, 0) = \tfrac{1}{2}$에서 시작하면 $\tfrac{3}{4}, \tfrac{5}{8}, \tfrac{11}{16}$이 이어집니다. 이 값은 $\tfrac{2}{3}$에 가까워지므로 합은 무한하고, (4)의 판정과 맞습니다.
:::

:::counterexample[(5)의 역]
$p_n(j, j)$가 $0$으로 수렴한다고 해서 $j$가 되돌아오지 않는 상태인 것은 아닙니다. 정수 위에서 왼쪽과 오른쪽으로 $\tfrac{1}{2}$씩 가는 걷기에서 $p_{2m}(0, 0) = u_{2m}$이고, [[first-return-of-simple-walk|단순 걷기가 처음 0 으로 돌아오는 시각]]의 (4)에 의해 $2m$걸음 안에 돌아올 확률은 $1 - u_{2m}$이며 $1$로 수렴합니다. 그러므로 $u_{2m}$은 $0$으로 수렴하지만 $0$은 되돌아오는 상태입니다. 판정에 쓰이는 것은 항의 극한이 아니라 합입니다.
:::

## 확인 질문

:::check[$p(j, j) > 0$이면 $j$는 되돌아오는 상태인가?]
아닙니다. $S = \{0, 1\}$이고 $p(0, 0) = p(0, 1) = \tfrac{1}{2}$, $p(1, 1) = 1$이면 $0$에서 출발해 $1$로 간 연쇄는 돌아오지 못하므로 $F(0, 0) = \tfrac{1}{2}$입니다. $p_n(0, 0) = (\tfrac{1}{2})^n$이고 그 합 $G(0, 0) = 2$는 (3)의 (ii)와 맞습니다.
:::

:::check[$F(0, 0) = \tfrac{3}{4}$이고 $F(1, 0) = \tfrac{1}{2}$이면 $G(1, 0)$은?]
$G(0, 0) = \dfrac{1}{1 - 3/4} = 4$이고 $G(1, 0) = F(1, 0)\,G(0, 0) = 2$입니다. $1$에서 출발한 연쇄는 $0$에 닿을 확률이 절반이고, 닿으면 그때부터 평균 네 번 $0$에 있습니다.
:::

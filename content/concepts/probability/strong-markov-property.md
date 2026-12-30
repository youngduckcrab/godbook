---
title: 강한 마르코프 성질
title_en: Strong Markov Property
aliases: [경로 공간 위의 멈춤 시각, 멈춤 시각에서 다시 시작하기, 소풍의 독립, stopping time on a path space, strong Markov property, regeneration at a stopping time]
kind: theorem
field: probability
msc: ["60J10", "60G40"]
level: undergrad
summary: "그 시각까지의 경로만 보고 멈출지를 정하는 멈춤 시각을 끝없는 경로 위에서 정하고, 멈춤 시각에 어떤 상태에 있으면 그 뒤의 경로는 그 상태에서 새로 출발한 연쇄이며 멈추기 전과 독립이라는 것을 증명한다. 같은 상태로 되풀이해 돌아올 때 돌아오는 사이의 토막들의 확률이 곱으로 나누어진다는 것도 보인다."
requires: [markov-chain-on-countable-states, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, null-sets-for-a-set-algebra, integral-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, optional-stopping-theorem, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 2절, Remark 2.9 (p.132), Theorem 2.10 (p.132), Corollary 2.11 (p.133)"
    checked: original
    note: "Theorem 2.10 은 멈춤 시각 T 와 0 이상인 가측함수 F, G 에 대하여 T 가 유한한 곳에서 F 와 T 뒤의 경로의 함수 G 의 곱의 기댓값을 적은 것이고, T = n 인 곳마다 마르코프 성질을 쓰고 n 에 걸쳐 더해 증명한다. (3)의 증명도 이 길이다. 이 항목은 F 를 시각 τ 까지로 정해지는 집합의 지시함수로 두고, 멈춘 자리의 상태 j 를 먼저 정한다. 증명의 식 가운데 'E_n[1_{T=n} E_{X_n}[G]]'  는 출발점 x 의 기댓값과 F 를 넣어 E_x[1_{T=n} F E_{X_n}[G]] 로 읽는다. Corollary 2.11 은 멈춘 자리가 거의 확실히 한 점이면 그 뒤의 경로가 앞과 독립이라는 것이고 (3)의 (iv)에 해당한다. (4)는 이것을 되풀이한 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:310–318 (방문 시각 T_j(n)의 정의), source/06-Classification.Rmd:361–366 (강한 마르코프 성질), source/06-Classification.Rmd:385–404 (Return Theorem 의 증명)"
    checked: original
    note: "출처는 상태 j 를 첫째, 둘째, 셋째로 찾는 시각을 차례로 정하고, 강한 마르코프 성질이 과거를 지워 돌아올 때마다 과정이 처음부터 새로 시작한다고 설명한다. 강한 마르코프 성질 자체는 증명하지 않고 쓴다고 적는다. (1)의 (iv)가 그 시각들이고, (4)가 그 설명에 해당하는 등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, 연쇄의 확률 $P_\nu$와 $P_j$, 기댓값 $\mathbb{E}_\nu$, 좌표 $X_n$, 경로의 집합 $\Omega = S^{\mathbb{Z}_{\ge 0}}$, 집합대수 $\mathcal{C}$, 이동 $\operatorname{sh}_m$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이다. $\{0, \dots, n\}$으로 정해지는 집합은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 확률이 정해지는 사건과 사건의 급수 표현의 족은 [[events-with-determined-probability|확률이 정해지는 사건]], 적분가능은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $\nu$는 $S$ 위의 분포이고 $j \in S$이다. $n + \infty = \infty$로 읽는다.

**경로 공간 위의 멈춤 시각.** 함수 $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$가 "$0$ 이상인 모든 정수 $n$에서 $\{\tau = n\}$은 $\{0, \dots, n\}$으로 정해지는 집합이다"를 만족하면 $\tau$를 **경로 공간 위의 멈춤 시각**(stopping time)이라 하고, 이 항목에서는 줄여서 멈춤 시각이라 한다. 값이 $\infty$인 것은 끝내 멈추지 않는다는 뜻이다. $\tau(x) < \infty$이면
$$
\begin{aligned}
X_\tau(x) &= x(\tau(x)), \\
\operatorname{sh}_\tau(x) &= \operatorname{sh}_{\tau(x)}(x)
\end{aligned}
$$
로 쓴다. 앞의 것은 멈춘 자리의 상태, 뒤의 것은 멈춘 뒤의 경로이다. 이 둘이 나오는 조건은 $\tau < \infty$인 경로에 대해서만 말한다.

**시각 $\tau$까지로 정해지는 집합.** $A \subseteq \Omega$이고 $0$ 이상인 모든 정수 $n$에서 $A \cap \{\tau = n\}$이 $\{0, \dots, n\}$으로 정해지는 집합이면 $A$가 **시각 $\tau$까지로 정해진다**고 한다.

다음이 성립한다. $\sigma$, $\tau$는 멈춤 시각이다.

1. (멈춤 시각의 보기)
   - (i) 함수 $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$가 멈춤 시각인 것은 정확히 모든 $n \ge 0$에서 $\{\tau \le n\}$이 $\{0, \dots, n\}$으로 정해지는 집합일 때이다. $0$ 이상인 정수나 $\infty$를 값으로 하는 상수함수, $\min\{\sigma, \tau\}$, $\max\{\sigma, \tau\}$는 멈춤 시각이다.
   - (ii) $D \subseteq S$에 대하여 $X_n \in D$인 자연수 $n$ 가운데 가장 작은 것을, 없으면 $\infty$를 값으로 하는 함수 $T_D$는 멈춤 시각이다. $T_D$를 $D$의 **첫 도달 시각**이라 한다. 시각 $0$은 세지 않으므로 $T_D \ge 1$이다. $D = \{j\}$이면 $T_j$로 쓴다.
   - (iii) (이어 붙이기) $\sigma(x) < \infty$이면 $\rho(x) = \sigma(x) + \tau(\operatorname{sh}_\sigma(x))$, 아니면 $\rho(x) = \infty$로 정한 $\rho$는 멈춤 시각이다. $\rho$를 $\sigma + \tau \circ \operatorname{sh}_\sigma$로 쓴다. $\rho < \infty$이면 $X_\rho = X_\tau \circ \operatorname{sh}_\sigma$이다.
   - (iv) ($r$번째 도달) $T_D^{(1)} = T_D$, $T_D^{(r+1)} = T_D^{(r)} + T_D \circ \operatorname{sh}_{T_D^{(r)}}$로 정한 $T_D^{(r)}$은 멈춤 시각이고, 값은 $X_n \in D$인 자연수 $n$ 가운데 $r$번째로 작은 것(그런 $n$이 $r$개보다 적으면 $\infty$)이다.
2. (시각 $\tau$까지로 정해지는 집합)
   - (i) $\Omega$, $\{\tau = n\}$, $\{\tau < \infty\}$, $\{\tau < \infty, X_\tau = j\}$는 시각 $\tau$까지로 정해진다. $A$, $A'$이 그러하면 $\Omega - A$, $A \cup A'$, $A \cap A'$도 그러하다. 모든 경로에서 $\sigma \le \tau$이면 시각 $\sigma$까지로 정해지는 집합은 시각 $\tau$까지로도 정해진다.
   - (ii) $A$가 시각 $\sigma$까지로, $B$가 시각 $\tau$까지로 정해지면 $A \cap \{\sigma < \infty, \operatorname{sh}_\sigma \in B\}$는 시각 $\sigma + \tau \circ \operatorname{sh}_\sigma$까지로 정해진다.
   - (iii) $A$가 시각 $\tau$까지로 정해지면 $A \cap \{\tau < \infty\}$의 확률은 $P_\nu$에 대하여 정해지고 $\sum_{n=0}^{\infty} P_\nu(A \cap \{\tau = n\})$이다. $J$가 집합이고 $k \in J$마다 멈춤 시각 $\tau_k$와 시각 $\tau_k$까지로 정해지는 $A_k$가 정해져 있으면, 지시함수 $\chi_{A_k \cap \{\tau_k = n\}}$($n = 0, 1, \dots$)들은 $(A_k \cap \{\tau_k < \infty\})_{k \in J}$의 급수 표현의 족이다.
3. (강한 마르코프 성질) $A$가 시각 $\tau$까지로 정해지는 집합이라 하고 $A_j = A \cap \{\tau < \infty, X_\tau = j\}$로 쓰자.
   - (i) $E \subseteq \Omega$의 확률이 $P_j$에 대하여 정해지면 $A_j \cap \{\operatorname{sh}_\tau \in E\}$의 확률은 $P_\nu$에 대하여 정해지고
     $$
     \begin{aligned}
     &P_\nu(A_j \cap \{\operatorname{sh}_\tau \in E\}) \\
     &\quad = P_\nu(A_j)\,P_j(E)
     \end{aligned}
     $$
     이다. 특히 $E$가 $P_j$-영집합이면 $A_j \cap \{\operatorname{sh}_\tau \in E\}$는 $P_\nu$-영집합이다.
   - (ii) $f : \Omega \to \mathbb{R}$가 $P_j$에 대하여 적분가능하면, $A_j$에서 값이 $f(\operatorname{sh}_\tau(x))$이고 다른 곳에서 $0$인 함수는 $P_\nu$에 대하여 적분가능하고 그 기댓값은 $P_\nu(A_j)\,\mathbb{E}_j(f)$이다.
   - (iii) (멈춘 자리로 나누기) 자연수 $a$, $b$마다 $B_{a,b} \in \mathcal{C}$이고 $E$가 $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} B_{a,b}$이거나 $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} B_{a,b}$이면 $A \cap \{\tau < \infty, \operatorname{sh}_\tau \in E\}$의 확률은 $P_\nu$에 대하여 정해지고
     $$
     \begin{aligned}
     &P_\nu(A \cap \{\tau < \infty, \operatorname{sh}_\tau \in E\}) \\
     &\quad = \sum_{i \in S} P_\nu(A_i)\,P_i(E)
     \end{aligned}
     $$
     이다. $E \in \mathcal{C}$이거나, $E$가 멈춤 시각 $\sigma$와 시각 $\sigma$까지로 정해지는 $B$에 대하여 $B \cap \{\sigma < \infty\}$이면 이 조건을 만족한다.
   - (iv) (앞과 뒤의 독립) $P_\nu(\tau < \infty) = 1$이고 거의 확실히 $X_\tau = j$이며 $E$의 확률이 $P_j$에 대하여 정해지면, $P_\nu(\operatorname{sh}_\tau \in E) = P_j(E)$이고
     $$
     \begin{aligned}
     &P_\nu(A \cap \{\operatorname{sh}_\tau \in E\}) \\
     &\quad = P_\nu(A)\,P_\nu(\operatorname{sh}_\tau \in E)
     \end{aligned}
     $$
     이다.
4. (되풀이) $P_\nu(\sigma < \infty, X_\sigma \ne j) = 0$이고 $P_j(\tau < \infty, X_\tau \ne j) = 0$이라 하자. $\sigma_0 = \sigma$, $\sigma_{r+1} = \sigma_r + \tau \circ \operatorname{sh}_{\sigma_r}$로 두고, $A$가 시각 $\sigma$까지로, $B_1, B_2, \dots$이 시각 $\tau$까지로 정해진다고 하자. $r \ge 0$에 대하여
   $$
   \begin{aligned}
   &A^{(r)} = \{x \in A : \sigma_r(x) < \infty, \\
   &\quad 1 \le l \le r \text{이면 } \operatorname{sh}_{\sigma_{l-1}}(x) \in B_l\}
   \end{aligned}
   $$
   로 둔다.
   - (i) $A^{(r)}$은 시각 $\sigma_r$까지로 정해지고, $P_\nu(\sigma_r < \infty, X_{\sigma_r} \ne j) = 0$이며
     $$
     \begin{aligned}
     &P_\nu(A^{(r)}) \\
     &\ = P_\nu(A \cap \{\sigma < \infty\}) \\
     &\quad \cdot \prod_{l=1}^{r} P_j(B_l \cap \{\tau < \infty\})
     \end{aligned}
     $$
     이다. $r = 0$이면 빈 곱은 $1$이다. $E$의 확률이 $P_j$에 대하여 정해지면 $P_\nu(A^{(r)} \cap \{\operatorname{sh}_{\sigma_r} \in E\}) = P_\nu(A^{(r)})\,P_j(E)$이다.
   - (ii) (간격의 독립) $P_j(\tau < \infty) = 1$이고 $P_\nu(\sigma < \infty) = 1$이면 거의 확실히 모든 $\sigma_r$이 유한하고, $l$번째 간격 $\sigma_l - \sigma_{l-1}$에 대하여
     $$
     \begin{aligned}
     &P_\nu(\sigma_l - \sigma_{l-1} = n_l, \\
     &\qquad 1 \le l \le r) \\
     &\quad = \prod_{l=1}^{r} P_j(\tau = n_l)
     \end{aligned}
     $$
     이다. 여기서 $n_1, \dots, n_r$은 $0$ 이상인 정수이다.
:::

:::english
The transition function $p$, the probabilities $P_\nu$ and $P_j$ of the chain, the expectation $\mathbb{E}_\nu$, the coordinates $X_n$, the set of paths $\Omega = S^{\mathbb{Z}_{\ge 0}}$, the set algebra $\mathcal{C}$ and the shift $\operatorname{sh}_m$ are as in the entry on Markov chains on countably many states. Sets determined by $\{0, \dots, n\}$ are as in the entry on path space over countably many times, events with determined probability and families of series representations of events as in the entry on events with determined probability, and integrability as in the entry on integrable functions on an algebra of sets. $S$ is a nonempty countable set, $p$ is a transition function on $S$, $\nu$ is a distribution on $S$, and $j \in S$. We read $n + \infty = \infty$.

**Stopping times on the path space.** A function $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$ such that for every integer $n \ge 0$ the set $\{\tau = n\}$ is determined by $\{0, \dots, n\}$ is called a **stopping time** on the path space, or in this entry simply a stopping time. The value $\infty$ means that we never stop. If $\tau(x) < \infty$, we write
$$
\begin{aligned}
X_\tau(x) &= x(\tau(x)), \\
\operatorname{sh}_\tau(x) &= \operatorname{sh}_{\tau(x)}(x)
\end{aligned}
$$
for the state at which we stop and the path after stopping. Conditions involving these two are stated only for paths with $\tau < \infty$.

**Sets determined by time $\tau$.** If $A \subseteq \Omega$ and for every integer $n \ge 0$ the set $A \cap \{\tau = n\}$ is determined by $\{0, \dots, n\}$, we say that $A$ is **determined by time $\tau$**.

The following hold, where $\sigma$, $\tau$ are stopping times.

1. (Examples of stopping times)
   - (i) A function $\tau : \Omega \to \mathbb{Z}_{\ge 0} \cup \{\infty\}$ is a stopping time if and only if $\{\tau \le n\}$ is determined by $\{0, \dots, n\}$ for every $n \ge 0$. Constant functions with value a nonnegative integer or $\infty$, and $\min\{\sigma, \tau\}$, $\max\{\sigma, \tau\}$, are stopping times.
   - (ii) For $D \subseteq S$, the function $T_D$ whose value is the least natural number $n$ with $X_n \in D$, or $\infty$ if there is none, is a stopping time. $T_D$ is called the **first hitting time** of $D$. Time $0$ is not counted, so $T_D \ge 1$. If $D = \{j\}$ we write $T_j$.
   - (iii) (Concatenation) The function $\rho$ with $\rho(x) = \sigma(x) + \tau(\operatorname{sh}_\sigma(x))$ if $\sigma(x) < \infty$ and $\rho(x) = \infty$ otherwise is a stopping time. We write it $\sigma + \tau \circ \operatorname{sh}_\sigma$. If $\rho < \infty$, then $X_\rho = X_\tau \circ \operatorname{sh}_\sigma$.
   - (iv) (The $r$-th hit) The functions $T_D^{(r)}$ given by $T_D^{(1)} = T_D$ and $T_D^{(r+1)} = T_D^{(r)} + T_D \circ \operatorname{sh}_{T_D^{(r)}}$ are stopping times, and the value of $T_D^{(r)}$ is the $r$-th smallest natural number $n$ with $X_n \in D$ ($\infty$ if there are fewer than $r$ such $n$).
2. (Sets determined by time $\tau$)
   - (i) $\Omega$, $\{\tau = n\}$, $\{\tau < \infty\}$ and $\{\tau < \infty, X_\tau = j\}$ are determined by time $\tau$. If $A$ and $A'$ are, so are $\Omega - A$, $A \cup A'$ and $A \cap A'$. If $\sigma \le \tau$ on every path, a set determined by time $\sigma$ is also determined by time $\tau$.
   - (ii) If $A$ is determined by time $\sigma$ and $B$ by time $\tau$, then $A \cap \{\sigma < \infty, \operatorname{sh}_\sigma \in B\}$ is determined by time $\sigma + \tau \circ \operatorname{sh}_\sigma$.
   - (iii) If $A$ is determined by time $\tau$, the probability of $A \cap \{\tau < \infty\}$ is determined with respect to $P_\nu$ and equals $\sum_{n=0}^{\infty} P_\nu(A \cap \{\tau = n\})$. If $J$ is a set and for each $k \in J$ a stopping time $\tau_k$ and a set $A_k$ determined by time $\tau_k$ are given, then the indicator functions $\chi_{A_k \cap \{\tau_k = n\}}$ ($n = 0, 1, \dots$) form a family of series representations of $(A_k \cap \{\tau_k < \infty\})_{k \in J}$.
3. (Strong Markov property) Let $A$ be determined by time $\tau$ and write $A_j = A \cap \{\tau < \infty, X_\tau = j\}$.
   - (i) If the probability of $E \subseteq \Omega$ is determined with respect to $P_j$, then the probability of $A_j \cap \{\operatorname{sh}_\tau \in E\}$ is determined with respect to $P_\nu$ and
     $$
     \begin{aligned}
     &P_\nu(A_j \cap \{\operatorname{sh}_\tau \in E\}) \\
     &\quad = P_\nu(A_j)\,P_j(E).
     \end{aligned}
     $$
     In particular, if $E$ is a $P_j$-null set, $A_j \cap \{\operatorname{sh}_\tau \in E\}$ is a $P_\nu$-null set.
   - (ii) If $f : \Omega \to \mathbb{R}$ is integrable with respect to $P_j$, the function equal to $f(\operatorname{sh}_\tau(x))$ on $A_j$ and to $0$ elsewhere is integrable with respect to $P_\nu$, with expectation $P_\nu(A_j)\,\mathbb{E}_j(f)$.
   - (iii) (Splitting by the state at which we stop) If $B_{a,b} \in \mathcal{C}$ for all natural numbers $a$, $b$ and $E$ is $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} B_{a,b}$ or $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} B_{a,b}$, then the probability of $A \cap \{\tau < \infty, \operatorname{sh}_\tau \in E\}$ is determined with respect to $P_\nu$ and
     $$
     \begin{aligned}
     &P_\nu(A \cap \{\tau < \infty, \operatorname{sh}_\tau \in E\}) \\
     &\quad = \sum_{i \in S} P_\nu(A_i)\,P_i(E).
     \end{aligned}
     $$
     The condition holds if $E \in \mathcal{C}$, or if $E = B \cap \{\sigma < \infty\}$ for a stopping time $\sigma$ and a set $B$ determined by time $\sigma$.
   - (iv) (Independence of before and after) If $P_\nu(\tau < \infty) = 1$, almost surely $X_\tau = j$, and the probability of $E$ is determined with respect to $P_j$, then $P_\nu(\operatorname{sh}_\tau \in E) = P_j(E)$ and
     $$
     \begin{aligned}
     &P_\nu(A \cap \{\operatorname{sh}_\tau \in E\}) \\
     &\quad = P_\nu(A)\,P_\nu(\operatorname{sh}_\tau \in E).
     \end{aligned}
     $$
4. (Repetition) Let $P_\nu(\sigma < \infty, X_\sigma \ne j) = 0$ and $P_j(\tau < \infty, X_\tau \ne j) = 0$. Put $\sigma_0 = \sigma$, $\sigma_{r+1} = \sigma_r + \tau \circ \operatorname{sh}_{\sigma_r}$, and let $A$ be determined by time $\sigma$ and $B_1, B_2, \dots$ by time $\tau$. For $r \ge 0$ put
   $$
   \begin{aligned}
   &A^{(r)} = \{x \in A : \sigma_r(x) < \infty, \\
   &\quad \operatorname{sh}_{\sigma_{l-1}}(x) \in B_l \text{ for } 1 \le l \le r\}.
   \end{aligned}
   $$
   - (i) $A^{(r)}$ is determined by time $\sigma_r$, $P_\nu(\sigma_r < \infty, X_{\sigma_r} \ne j) = 0$, and
     $$
     \begin{aligned}
     &P_\nu(A^{(r)}) \\
     &\ = P_\nu(A \cap \{\sigma < \infty\}) \\
     &\quad \cdot \prod_{l=1}^{r} P_j(B_l \cap \{\tau < \infty\}),
     \end{aligned}
     $$
     where the empty product for $r = 0$ is $1$. If the probability of $E$ is determined with respect to $P_j$, then $P_\nu(A^{(r)} \cap \{\operatorname{sh}_{\sigma_r} \in E\}) = P_\nu(A^{(r)})\,P_j(E)$.
   - (ii) (Independence of the gaps) If $P_j(\tau < \infty) = 1$ and $P_\nu(\sigma < \infty) = 1$, then almost surely all $\sigma_r$ are finite, and for the $l$-th gap $\sigma_l - \sigma_{l-1}$
     $$
     \begin{aligned}
     &P_\nu(\sigma_l - \sigma_{l-1} = n_l, \\
     &\qquad 1 \le l \le r) \\
     &\quad = \prod_{l=1}^{r} P_j(\tau = n_l),
     \end{aligned}
     $$
     where $n_1, \dots, n_r$ are nonnegative integers.
:::

## 직관

마르코프 성질은 "시각 $10$에 상태 $j$에 있으면 그 뒤는 $j$에서 새로 출발한 연쇄와 같다"고 말합니다. 그런데 실제로 쓰고 싶은 문장은 대개 "처음으로 $j$에 닿은 때부터는 $j$에서 새로 출발한 연쇄와 같다"입니다. 처음 닿는 시각은 경로마다 다르므로 정해진 시각의 마르코프 성질을 그대로 넣을 수 없습니다.

해결은 시각의 값으로 나누는 것입니다. 처음 닿은 시각이 $1$인 경로, $2$인 경로, $3$인 경로로 나누면 저마다 정해진 시각이 되고, 거기서 마르코프 성질을 쓴 다음 모두 더하면 됩니다. 이것이 되려면 "처음 닿은 시각이 $n$이다"를 시각 $n$까지만 보고 알 수 있어야 합니다. 그 조건이 멈춤 시각의 정의입니다. 유한한 시각 $N$에서 끝나는 확률공간의 멈춤 시각은 [[optional-stopping-theorem|선택적 멈춤 정리]]에서 배웠습니다. 여기서는 끝없는 경로 위에서 정하므로 끝내 멈추지 않는 $\infty$도 값으로 둡니다.

(4)는 같은 상태로 돌아올 때마다 새로 시작한다는 말을 등식으로 적은 것입니다. 상태 $j$로 돌아오는 사이의 토막 하나를 소풍이라고 생각하면, 소풍마다의 모양은 서로 독립이고 확률도 같습니다. 끝없이 이어지는 연쇄가 독립인 토막들을 이어 붙인 것이 되므로, 독립인 확률변수에 관한 정리를 연쇄에 쓸 수 있습니다.

## 증명

:::idea
$\{\tau = n\}$마다 시각 $n$의 마르코프 성질을 쓰고 $n$에 걸쳐 더한다. 되풀이하는 (4)는 앞에서 만든 집합이 다시 멈춤 시각까지로 정해진다는 것을 확인하며 한 토막씩 떼어 낸다.
:::

:::hint
$\sigma + \tau \circ \operatorname{sh}_\sigma = n$인 경로를 $\sigma$의 값 $k \le n$으로 나누면, $\{\sigma = k\}$는 $\{0, \dots, k\}$로, $\operatorname{sh}_k(x) \in \{\tau = n - k\}$는 $\{k, \dots, n\}$으로 정해진다.
:::

:::hint
(3)의 (ii)에서 $f$의 급수 표현 하나를 정해 두면, $n$마다 쓸 급수 표현이 그것을 이동하고 지시함수를 곱한 것으로 한꺼번에 정해진다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 번호를 "기댓값의 (n)", [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다. $F_n = \{0, \dots, n\}$으로 쓴다. $F_n$으로 정해지는 집합들은 여집합, 유한 합집합, 유한 교집합에 닫혀 있고, $m \le n$이면 $F_m$으로 정해지는 집합은 $F_n$으로도 정해진다([[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 (1)의 (i), (ii)). 또 $B$가 $F_m$으로 정해지면 $\operatorname{sh}_k^{-1}(B)$는 $\{k, \dots, k + m\}$으로, 따라서 $F_{k+m}$으로 정해진다. 이 네 가지를 (가)로 부른다.

**(1)** (i) $\{\tau \le n\} = \bigcup_{m=0}^{n} \{\tau = m\}$이고 $\{\tau = n\} = \{\tau \le n\} - \{\tau \le n - 1\}$이므로($n = 0$이면 뒤의 집합은 공집합) (가)에서 동치가 나온다. 상수함수에서 $\{\tau \le n\}$은 $\Omega$이거나 $\emptyset$이다. $\{\min\{\sigma, \tau\} \le n\} = \{\sigma \le n\} \cup \{\tau \le n\}$, $\{\max\{\sigma, \tau\} \le n\} = \{\sigma \le n\} \cap \{\tau \le n\}$이다.

(ii) $\{T_D \le n\}$은 $1 \le m \le n$이고 $x(m) \in D$인 $m$이 있는 경로의 집합이므로 $F_n$으로 정해진다.

(iii) $\rho(x) = n$인 것은 $\sigma(x) = k$이고 $\tau(\operatorname{sh}_k(x)) = n - k$인 $0 \le k \le n$이 있을 때이다. 따라서
$$
\begin{aligned}
&\{\rho = n\} = \bigcup_{k=0}^{n} \bigl( \{\sigma = k\} \\
&\quad \cap \operatorname{sh}_k^{-1}(\{\tau = n - k\}) \bigr)
\end{aligned}
$$
이고 (가)에 의해 $F_n$으로 정해진다. $\sigma(x) = k$이고 $\tau(\operatorname{sh}_k(x)) = l$이면 $X_\rho(x) = x(k + l) = \operatorname{sh}_k(x)(l)$이다.

(iv) 앞부분은 (iii)과 귀납법이다. $r$번째로 작은 것이 $k$이면 $k$보다 큰 첫 $n$은 $k + T_D(\operatorname{sh}_k(x))$이고, $k$가 없으면 그 다음도 없다.

**(2)** (i) $\Omega \cap \{\tau = n\} = \{\tau = n\}$이다. $\{\tau = m\} \cap \{\tau = n\}$은 $m = n$이면 $\{\tau = n\}$이고 아니면 공집합이다. $\{\tau < \infty\} \cap \{\tau = n\} = \{\tau = n\}$이고, $\{\tau < \infty, X_\tau = j\} \cap \{\tau = n\} = \{\tau = n\} \cap \{X_n = j\}$이다. $(\Omega - A) \cap \{\tau = n\} = \{\tau = n\} - (A \cap \{\tau = n\})$이고, 합집합과 교집합은 $\{\tau = n\}$과의 교집합을 저마다 취한 것의 합집합과 교집합이다. $\sigma \le \tau$이고 $A$가 시각 $\sigma$까지로 정해지면
$$
\begin{aligned}
&A \cap \{\tau = n\} \\
&\ = \bigcup_{k=0}^{n} \bigl( (A \cap \{\sigma = k\}) \cap \{\tau = n\} \bigr)
\end{aligned}
$$
이다. 모두 (가)에서 나온다.

(ii) $\rho = \sigma + \tau \circ \operatorname{sh}_\sigma$라 하면 이 집합과 $\{\rho = n\}$의 교집합은 $(A \cap \{\sigma = k\}) \cap \operatorname{sh}_k^{-1}(B \cap \{\tau = n - k\})$($0 \le k \le n$)의 합집합이다.

(iii) 모든 $x \in \Omega$와 $k \in J$에서
$$
\begin{aligned}
&\chi_{A_k \cap \{\tau_k < \infty\}}(x) \\
&\quad = \sum_{n=0}^{\infty} \chi_{A_k \cap \{\tau_k = n\}}(x)
\end{aligned}
$$
이다. 오른쪽에서 $0$이 아닌 항은 많아야 하나이다. 단순함수 $\chi_{A_k \cap \{\tau_k = n\}}$들은 서로소인 집합의 지시함수이므로 $\lVert \cdot \rVert_1$의 합은 $\sum_{n=0}^{\infty} P_\nu(A_k \cap \{\tau_k = n\}) \le 1$이다. 따라서 이들은 급수 표현의 족이고(예외인 경로가 없다), 적분하면 확률의 등식이 나온다.

**(3)** (ii) $C_n = A \cap \{\tau = n\} \cap \{X_n = j\}$로 두면 $C_n$은 $F_n$으로 정해지고 $\{X_n = j\}$에 들며, $A_j$는 서로소인 $C_n$($n \ge 0$)들의 합집합이다. (2)의 (iii)에 의해 $\sum_{n=0}^{\infty} P_\nu(C_n) = P_\nu(A_j)$이다. $f$의 $P_j$에 대한 급수 표현 $(\varphi_l)$과, 예외인 경로의 집합 $E_0 = \{x : f(x) = \sum_{l=1}^{\infty} \varphi_l(x) \text{가 아니다}\}$의 $P_j$-영 덮개열 $(D_k)$를 하나씩 정해 둔다. $f_n = (f \circ \operatorname{sh}_n)\chi_{C_n}$으로 두면 연쇄의 (4)의 (iii)에 의해 $((\varphi_l \circ \operatorname{sh}_n)\chi_{C_n})_l$은 $P_\nu$에 대한 $f_n$의 급수 표현이고, $|f|$에 쓰면 $\lVert f_n \rVert_1 = P_\nu(C_n)\,\mathbb{E}_j(|f|)$이다.

이 표현들이 하나의 족임을 확인한다. $n$번째 표현이 어긋나는 경로는 $C_n \cap \operatorname{sh}_n^{-1}(E_0)$에 들고, 연쇄의 (4)의 (i)에 의해 $P_\nu(C_n \cap \operatorname{sh}_n^{-1}(D_k)) = P_\nu(C_n)\,P_j(D_k)$이므로 집합 $C_n \cap \operatorname{sh}_n^{-1}(D_k)$($k = 1, 2, \dots$)는 그 $P_\nu$-영 덮개열이다. $n$마다의 덮개열이 이렇게 식으로 정해져 있으므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)에 의해 예외인 경로를 모두 모은 집합도 $P_\nu$-영집합이다.

$\sum_{n=0}^{\infty} \lVert f_n \rVert_1 = P_\nu(A_j)\,\mathbb{E}_j(|f|) < \infty$이고, 진술의 함수는 모든 경로에서 $\sum_{n=0}^{\infty} f_n$이다. 기댓값의 (5)의 (iii)에 의해($K$의 원소가 하나인 경우) 그 함수는 적분가능하고 기댓값은 $\sum_{n=0}^{\infty} \mathbb{E}_\nu(f_n) = \sum_{n=0}^{\infty} P_\nu(C_n)\,\mathbb{E}_j(f) = P_\nu(A_j)\,\mathbb{E}_j(f)$이다.

(i) (ii)에서 $f = \chi_E$로 둔다.

(iii) $E \in \mathcal{C}$이면 모든 $B_{a,b}$를 $E$로 둔다. $E = B \cap \{\sigma < \infty\}$이면 $E = \bigcup_{n=0}^{\infty} (B \cap \{\sigma = n\})$이므로 모든 $a$에서 $B_{a,b} = B \cap \{\sigma = b - 1\}$로 둔다. 이제 $C_n' = A \cap \{\tau = n\}$이라 하자. $C_n' \cap \operatorname{sh}_n^{-1}(E)$는 $\mathcal{C}$의 원소 $C_n' \cap \operatorname{sh}_n^{-1}(B_{a,b})$들로 $E$와 같은 꼴로 만든 집합이다. $\mathcal{C}$의 원소들에는 저절로 급수 표현의 족이 있으므로 사건의 (4)의 (iv)를 두 번 쓰면 $(C_n' \cap \operatorname{sh}_n^{-1}(E))_{n \ge 0}$의 급수 표현의 족이 정해진다. 이 집합들은 서로소이고 합집합은 $A \cap \{\tau < \infty, \operatorname{sh}_\tau \in E\}$이므로, 사건의 (4)의 (ii)와 연쇄의 (4)의 (v)에 의해 그 확률은
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \sum_{i \in S} P_\nu(C_n' \cap \{X_n = i\})\,P_i(E) \\
&\quad = \sum_{i \in S} P_\nu(A_i)\,P_i(E)
\end{aligned}
$$
이다. 등호는 $0$ 이상인 항의 합의 차례를 바꾸고([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)) (2)의 (iii)을 쓴 것이다.

(iv) $A$와 $A_j$는 확률이 $0$인 집합만큼만 다르다. $A$는 확률이 정해지고, (i)에 의해 $P_\nu(A \cap \{\operatorname{sh}_\tau \in E\}) = P_\nu(A)\,P_j(E)$이다. $A = \Omega$로 두면 $P_\nu(\operatorname{sh}_\tau \in E) = P_j(E)$이다.

**(4)** (i) $r$에 대한 귀납법이다. $r = 0$이면 $A^{(0)} = A \cap \{\sigma < \infty\}$이고 (2)의 (i)에서 나온다. $r$에서 성립한다고 하자. $\sigma_{r+1}(x) < \infty$인 것은 정확히 $\sigma_r(x) < \infty$이고 $\tau(\operatorname{sh}_{\sigma_r}(x)) < \infty$일 때이므로, $B = B_{r+1} \cap \{\tau < \infty\}$로 두면
$$
A^{(r+1)} = A^{(r)} \cap \{\sigma_r < \infty, \operatorname{sh}_{\sigma_r} \in B\}
$$
이다. (2)의 (ii)에 의해 $A^{(r+1)}$은 시각 $\sigma_{r+1}$까지로 정해진다. $A^{(r)}$에서 $X_{\sigma_r} \ne j$인 부분의 확률은 $0$이므로 (3)의 (i)에 의해 $P_\nu(A^{(r+1)}) = P_\nu(A^{(r)})\,P_j(B)$이다. 또 $\sigma_{r+1} < \infty$이고 $X_{\sigma_{r+1}} \ne j$인 경로는 $X_{\sigma_r} \ne j$이거나, $X_{\sigma_r} = j$이고 $\operatorname{sh}_{\sigma_r}(x)$가 $\{\tau < \infty, X_\tau \ne j\}$에 든다. 앞의 것의 확률은 귀납 가정에 의해, 뒤의 것의 확률은 (3)의 (i)에 의해 $0$이다. 마지막 등식은 $A^{(r)}$과 $\sigma_r$에 (3)의 (i)을 쓴 것이다.

(ii) (i)에서 $A = B_l = \Omega$로 두면 모든 $r$에서 $P_\nu(\sigma_r < \infty) = 1$이다. 집합 $\{\sigma_r < \infty\}$($r \ge 0$)에는 (2)의 (iii)의 급수 표현의 족이 있으므로 사건의 (4)의 (i)에 의해 거의 확실히 모든 $\sigma_r$이 유한하다. $\sigma_{l-1} < \infty$일 때 $\sigma_l - \sigma_{l-1} = n_l$인 것은 $\operatorname{sh}_{\sigma_{l-1}}(x) \in \{\tau = n_l\}$인 것이므로, $B_l = \{\tau = n_l\}$로 두면 등식이 나온다.
:::

## 예시와 반례

:::example[돌아오는 간격이 1 이거나 2 인 연쇄]
$S = \{0, 1\}$이고 $p(0, 0) = p(0, 1) = \tfrac{1}{2}$, $p(1, 0) = 1$이라 합시다. $0$에서 출발하면 바로 $0$에 머물거나 $1$에 들렀다가 돌아오므로 $P_0(T_0 = 1) = P_0(T_0 = 2) = \tfrac{1}{2}$입니다. (4)의 (ii)를 $\sigma = 0$, $\tau = T_0$으로 쓰면 처음 세 간격이 차례로 $1$, $2$, $1$일 확률은 $\tfrac{1}{8}$입니다. 이것은 경로가 $0, 0, 1, 0, 0$으로 시작한다는 것이고, 전이확률의 곱 $\tfrac{1}{2} \cdot \tfrac{1}{2} \cdot 1 \cdot \tfrac{1}{2}$과 같습니다.
:::

:::example[처음 닿은 뒤부터 새로 세기]
$i \ne j$이고 $i$에서 $j$에 닿을 확률이 $\tfrac{1}{3}$, $j$에서 출발해 $j$로 다시 돌아올 확률이 $\tfrac{1}{2}$이라 합시다. $i$에서 출발해 $j$를 두 번 이상 찾을 확률은 (4)의 (i)을 $\sigma = \tau = T_j$, $r = 1$로 쓰면 $\tfrac{1}{3} \cdot \tfrac{1}{2} = \tfrac{1}{6}$입니다. $j$에 언제 닿았는지는 답에 들어오지 않습니다.
:::

:::counterexample[마지막으로 떠나는 시각에서는 새로 시작하지 않는다]
$S = \{0, 1\}$이고 $p(0, 0) = p(0, 1) = \tfrac{1}{2}$, $p(1, 1) = 1$이라 합시다. $0$에서 출발하면 언젠가 $1$로 옮겨 가 다시 돌아오지 않습니다. $0$에 있는 마지막 시각을 $\lambda$라 하면 거의 확실히 $\lambda < \infty$이고 $X_\lambda = 0$입니다. $\lambda$ 바로 다음 상태는 언제나 $1$인데, $0$에서 새로 출발한 연쇄가 한 걸음 뒤에 $1$에 있을 확률은 $\tfrac{1}{2}$입니다. 그러므로 (3)의 등식은 $\lambda$에서 성립하지 않습니다. $\lambda = n$인지는 시각 $n + 1$의 상태까지 보아야 알 수 있어서 $\lambda$는 멈춤 시각이 아닙니다.
:::

## 확인 질문

:::check[$T_D - 1$, 곧 $D$에 처음 닿기 바로 앞의 시각은 언제나 멈춤 시각인가?]
아닙니다. $T_D - 1 = n$인지를 알려면 시각 $n + 1$의 상태가 $D$에 드는지 보아야 합니다. 반대로 $T_D + 1$은 멈춤 시각입니다. $\{T_D + 1 = n\} = \{T_D = n - 1\}$이고 이것은 시각 $n - 1$까지로 정해지기 때문입니다.
:::

:::check[(3)의 (iv)에서 거의 확실히 $X_\tau = j$라는 가정은 왜 필요한가?]
멈춘 자리가 여럿이면 앞의 경로가 멈춘 자리를 통해 뒤의 경로에 영향을 줍니다. 예를 들어 $\tau$가 상수 $1$이고 $p$가 움직이지 않는 연쇄이며 처음 분포가 $0$과 $1$에 $\tfrac{1}{2}$씩 있으면, 처음 상태가 $0$이라는 사건과 멈춘 뒤의 상태가 $0$이라는 사건은 같은 사건이라 독립이 아닙니다. 멈춘 자리를 $j$로 묶어 두고 보면 (i)의 등식은 그래도 성립합니다.
:::

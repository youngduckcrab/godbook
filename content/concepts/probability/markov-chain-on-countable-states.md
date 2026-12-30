---
title: 가산 상태의 마르코프 연쇄
title_en: Markov Chain on Countably Many States
aliases: [전이함수, 연쇄의 확률, 이동, 경로 공간의 마르코프 성질, 채프먼–콜모고로프 등식, transition function, Markov property, Chapman–Kolmogorov equation, shift, Markov chain on a countable state space]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: "가산집합 위의 전이함수와 처음 분포로 모든 시각을 함께 담은 마르코프 연쇄의 확률을 경로 공간 위에 정한다. 채프먼–콜모고로프 등식, 시각 n 의 분포와 기댓값, 끝없이 많은 시각에 기대는 사건과 함수까지 쓰는 마르코프 성질을 증명하고, 상태가 유한 개인 연쇄와의 일치를 밝힌다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, integral-on-a-set-algebra, null-sets-for-a-set-algebra, discrete-probability-space, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, finite-product-of-reals, path-space-of-a-transition-matrix, stochastic-matrix, power-of-linear-map, operations-on-countable-sets, mathematical-induction]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.1절, Definition 4.1.1 (p.51), Definition 4.1.2 (p.51), Definition 4.1.3 (p.52), Theorem 4.1.4 (p.52), Lemma 4.1.5 (p.52)"
    checked: original
    note: "출처는 상태가 가산 개인 이산 시각의 마르코프 과정을 마르코프 연쇄라 하고, 조건부 확률로 한 단계 전이행렬 p(i, j) 와 n 단계 전이행렬 p_n(i, j) 를 정한다. Theorem 4.1.4 는 채프먼–콜모고로프 등식, Lemma 4.1.5 는 시각 n 의 분포가 처음 분포와 전이행렬의 곱이라는 것이다. 이 항목은 p 를 먼저 두고 p_n 을 식으로 정한 다음 그것이 확률 P_i(X_n = j) 와 같다는 것을 증명한다. 조건이 되는 사건의 확률이 0 인 경우를 따로 다루지 않아도 되도록 조건부 확률 대신 곱의 꼴로 적는다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 1절, Definition 1.1 (p.127), Proposition 1.4 (p.127–128), 2절 The Canonical Markov chain, Theorem 2.3 (p.131), Remark 2.4, 2.5, 2.6 (p.131), Theorem 2.7 (p.131–132)"
    checked: original
    note: "Proposition 1.4 는 경로의 확률이 처음 분포와 전이행렬의 값들의 곱이라는 것이 마르코프 연쇄와 같은 조건임을 보인다. 이 항목은 이 곱의 꼴로 연쇄의 확률을 정한다. Theorem 2.3 은 상태의 무한 열의 공간 위에 좌표의 열이 연쇄가 되는 확률측도가 하나 있다는 것이고, Remark 2.5 는 처음 상태로 나눈 합, Theorem 2.7 은 이동을 쓴 마르코프 성질이다. (4)의 (i)과 (iv)는 Theorem 2.7 에서 앞쪽 함수를 시각 m 까지로 정해지는 집합의 지시함수로 둔 것에 해당한다. 출처는 단조류 정리로 넓히고, 이 항목은 급수 표현으로 넓힌다. (7)은 Remark 2.6 에 해당한다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/05-Markov-chains.Rmd:6 (The Markov property), source/05-Markov-chains.Rmd:296 (Deterministic functions of Markov chains do not need to be Markov chains), source/05-Markov-chains.Rmd:417 (Chapman-Kolmogorov equations)"
    checked: original
    note: "경로의 확률을 처음 분포와 전이확률의 곱으로 적고(60–76행), 채프먼–콜모고로프 등식을 설명한다. 뒤의 것이 (2)이다. 296행의 소절은 걷기 X_n 을 3 으로 나눈 몫이 마르코프 연쇄가 아님을 보인다. 반례 '두 번의 결과를 더한 과정'은 다른 열의 함수가 마르코프 연쇄가 아니라는 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, 좌표, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$, 일관된 족이 정하는 확률은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 기댓값과 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 것이며, 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P$-영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], 적분가능은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 합 $\sum_{j \in S}$는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. $S$는 공집합이 아닌 가산집합이고, $\{0, \dots, n\}$은 $0$ 이상 $n$ 이하인 정수의 집합이다.

**전이함수.** 함수 $p : S \times S \to \mathbb{R}$의 값이 모두 $0$ 이상이고 모든 $i \in S$에서 $\sum_{j \in S} p(i, j) = 1$일 때 $p$를 $S$ 위의 **전이함수**(transition function)라 한다. $p(i, j)$를 상태 $i$에서 $j$로 가는 **전이확률**이라 한다. $0$ 이상인 정수 $n$에 대하여 $p_n : S \times S \to \mathbb{R}$을
$$
\begin{gathered}
p_0(i, i) = 1, \quad p_0(i, j) = 0 \ (i \ne j), \\
p_{n+1}(i, j) = \sum_{k \in S} p_n(i, k)\,p(k, j)
\end{gathered}
$$
로 정하고 $n$단계 전이확률이라 한다. $S$ 위의 **분포**는 $(S, \nu)$가 이산 확률공간인 함수 $\nu$이다. 분포 $\nu$와 함수 $f : S \to \mathbb{R}$에 대하여
$$
\begin{aligned}
(\nu p)(j) &= \sum_{i \in S} \nu(i)\,p(i, j), \\
(pf)(i) &= \sum_{j \in S} p(i, j)\,f(j)
\end{aligned}
$$
로 쓴다. $(pf)(i)$는 $f$의 값이 모두 $0$ 이상이거나 오른쪽의 함수가 절대합가능할 때에만 쓴다. $p_n$에 대해서도 같다. 상태 $i$에서 값이 $1$인 분포를 $\delta_i$로 쓴다.

**연쇄의 확률.** 시각의 집합을 $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$으로 하고 $\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C} = \mathcal{C}_{\mathbb{Z}_{\ge 0},S}$로 쓴다. 좌표는 $X_0, X_1, \dots$이다. $n \ge 0$과 $u : \{0, \dots, n\} \to S$에 대하여
$$
\begin{aligned}
&\pi_{\nu,n}(u) = \nu(u(0))\,p(u(0), u(1)) \\
&\quad \cdots p(u(n-1), u(n))
\end{aligned}
$$
로 둔다. 아래 (1)에 의해 모든 $n$과 $u$에서 $P_\nu([u]) = \pi_{\nu,n}(u)$인 $\mathcal{C}$ 위의 확률 $P_\nu$가 정확히 하나 있다. $P_\nu$를 처음 분포가 $\nu$이고 전이함수가 $p$인 **마르코프 연쇄**(Markov chain)**의 확률**이라 하고, 그 기댓값을 $\mathbb{E}_\nu$로 쓴다. $\nu = \delta_i$이면 $P_i$, $\mathbb{E}_i$로 쓴다.

**이동.** $m \ge 0$과 $x \in \Omega$에 대하여 $\operatorname{sh}_m(x)(t) = x(m + t)$로 $\operatorname{sh}_m : \Omega \to \Omega$를 정하고 시각 $m$으로의 **이동**(shift)이라 한다.

다음이 성립한다. $m$, $n$은 $0$ 이상인 정수이고 $i$, $j$는 상태이다.

1. (정해진다) $p_n$은 전이함수이고 $p_1 = p$이다. $P_\nu$는 위와 같이 정확히 하나 있다. $P_\nu(X_0 = i) = \nu(i)$이다. $\nu$가 분포이면 $\nu p_n$도 분포이다.
2. (채프먼–콜모고로프 등식) $p_{m+n}(i, j) = \sum_{k \in S} p_m(i, k)\,p_n(k, j)$이고 $\nu p_{m+n} = (\nu p_m)p_n$이다.
3. (시각 $n$의 상태)
   - (i) $P_\nu(X_n = j) = (\nu p_n)(j)$이고 $P_i(X_n = j) = p_n(i, j)$이다. $p_n(i, j)$는 $u(0) = i$, $u(n) = j$인 $u : \{0, \dots, n\} \to S$ 전체에 걸친 $p(u(0), u(1)) \cdots p(u(n-1), u(n))$의 합이다.
   - (ii) $f : S \to \mathbb{R}$에 대하여 $f(X_n)$이 $P_\nu$에 대하여 적분가능한 것은 정확히 $\sum_{j \in S} (\nu p_n)(j)\,|f(j)| < \infty$일 때이고, 이때 $\mathbb{E}_\nu(f(X_n)) = \sum_{j \in S} (\nu p_n)(j)\,f(j)$이다. 특히 $\mathbb{E}_i(f(X_n)) = (p_n f)(i)$이다. $f$의 값이 모두 $0$ 이상이면 이 등식들은 $[0, \infty]$에서 언제나 성립한다.
4. (마르코프 성질) $A$가 $\{0, \dots, m\}$으로 정해지는 집합이라 하고, 상태 $j$에 대하여 $A_j = A \cap \{X_m = j\}$로 쓰자. (i)–(iii)에서는 $A \subseteq \{X_m = i\}$라 한다.
   - (i) 모든 $B \in \mathcal{C}$에서 $P_\nu(A \cap \operatorname{sh}_m^{-1}(B)) = P_\nu(A)\,P_i(B)$이다.
   - (ii) $E$가 $P_i$-영집합이면 $A \cap \operatorname{sh}_m^{-1}(E)$는 $P_\nu$-영집합이다. $E$의 확률이 $P_i$에 대하여 정해지면 $A \cap \operatorname{sh}_m^{-1}(E)$의 확률은 $P_\nu$에 대하여 정해지고 $P_\nu(A)\,P_i(E)$이다.
   - (iii) $f : \Omega \to \mathbb{R}$가 $P_i$에 대하여 적분가능하면 $(f \circ \operatorname{sh}_m)\chi_A$는 $P_\nu$에 대하여 적분가능하고 $\mathbb{E}_\nu\bigl((f \circ \operatorname{sh}_m)\chi_A\bigr) = P_\nu(A)\,\mathbb{E}_i(f)$이다. $(\varphi_l)$이 $P_i$에 대한 $f$의 급수 표현이면 $((\varphi_l \circ \operatorname{sh}_m)\chi_A)$는 $P_\nu$에 대한 급수 표현이다.
   - (iv) (시각 $m$의 상태로 나누기) $A$가 $\{X_m = i\}$의 부분집합이라고 하지 않는다. $f$가 $P_\nu(A_j) > 0$인 모든 $j$에서 $P_j$에 대하여 적분가능하고 $(f \circ \operatorname{sh}_m)\chi_A$가 $P_\nu$에 대하여 적분가능하면
     $$
     \begin{aligned}
     &\mathbb{E}_\nu\bigl((f \circ \operatorname{sh}_m)\chi_A\bigr) \\
     &\quad = \sum_{j \in S} P_\nu(A_j)\,\mathbb{E}_j(f)
     \end{aligned}
     $$
     이다. $P_\nu(A_j) = 0$인 $j$의 항은 $0$으로 둔다.
   - (v) $A_{a,b} \in \mathcal{C}$($a, b \in \mathbb{N}$)이고 $E$가 $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} A_{a,b}$이거나 $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} A_{a,b}$이면, $E$와 $\operatorname{sh}_m^{-1}(E)$의 확률은 모든 $P_\nu$에 대하여 정해지고
     $$
     \begin{aligned}
     &P_\nu(A \cap \operatorname{sh}_m^{-1}(E)) \\
     &\quad = \sum_{j \in S} P_\nu(A_j)\,P_j(E)
     \end{aligned}
     $$
     이다.
5. (처음 상태로 나누기)
   - (i) 모든 $B \in \mathcal{C}$에서 $P_\nu(B) = \sum_{i \in S} \nu(i)\,P_i(B)$이다.
   - (ii) $E$가 $P_\nu$-영집합이고 $\nu(i) > 0$이면 $E$는 $P_i$-영집합이다. $f$가 $P_\nu$에 대하여 적분가능하면 $\nu(i) > 0$인 모든 $i$에서 $P_i$에 대하여 적분가능하고 $\mathbb{E}_\nu(f) = \sum_{i \in S,\ \nu(i) > 0} \nu(i)\,\mathbb{E}_i(f)$이다.
   - (iii) 모든 $B \in \mathcal{C}$에서 $P_\nu(\operatorname{sh}_m^{-1}(B)) = P_{\nu p_m}(B)$이다. $E$가 $P_{\nu p_m}$-영집합이면 $\operatorname{sh}_m^{-1}(E)$는 $P_\nu$-영집합이다.
6. (상태가 유한 개일 때) $S = \{1, \dots, r\}$이라 하자. $(i, j)$ 성분이 $p(i, j)$인 행렬 $P$는 [[stochastic-matrix|전이행렬]]이고 모든 $r \times r$ 전이행렬이 이렇게 나온다. $u_i = \nu(i)$인 확률벡터를 $u$라 하면, $E \subseteq S^{\{0, \dots, n\}}$에서 $P_\nu([E]_{\{0, \dots, n\}})$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 $P_{u,n}(E)$이고 $p_n(i, j)$는 [[power-of-linear-map|행렬의 거듭제곱]] $P^n$의 $(i, j)$ 성분이다.
7. (다른 경로 공간에서 나타난 연쇄) $T_0$이 가산집합, $S_0$이 공집합이 아닌 가산집합이고 $P$가 $\mathcal{C}_{T_0,S_0}$ 위의 확률이라 하자. 함수 $Y_n : S_0^{T_0} \to S$($n \ge 0$)에 대하여 사건 $\{Y_n = a\}$들($n \ge 0$, $a \in S$)의 급수 표현의 족이 주어져 있고, 모든 $n$과 $u : \{0, \dots, n\} \to S$에서
   $$
   \begin{aligned}
   &P(Y_0 = u(0), \dots, Y_n = u(n)) \\
   &\quad = \pi_{\nu,n}(u)
   \end{aligned}
   $$
   이면 $(Y_n)_{n \ge 0}$을 처음 분포가 $\nu$이고 전이함수가 $p$인 **마르코프 연쇄**라 한다. 이때 $\Phi(x)(n) = Y_n(x)$로 정한 $\Phi : S_0^{T_0} \to \Omega$는 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (3)의 가정을 $P' = P_\nu$로 만족한다. 따라서 $P_\nu$에 대한 확률, 기댓값, 거의 확실히 성립하는 조건은 $\Phi$로 $P$에 옮겨진다. 특히 $P_\nu$에서 좌표의 열 $(X_n)$은 이런 연쇄이다.
:::

:::english
The path space $S^T$, coordinates, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$ and the probability determined by a consistent family are as in the entry on path space over countably many times; expectations and families of series representations as in the entry on expectation on a path space; and events with determined probability as in the entry on events with determined probability. $P$-null sets are as in the entry on null sets of a set-algebra probability space, integrability as in the entry on integrable functions on an algebra of sets, discrete probability spaces as in the entry on discrete probability spaces, and sums $\sum_{j \in S}$ as in the entries on sums of nonnegative terms over a set and on absolutely summable functions. $S$ is a nonempty countable set, and $\{0, \dots, n\}$ is the set of integers from $0$ to $n$.

**Transition functions.** A function $p : S \times S \to \mathbb{R}$ all of whose values are at least $0$ and with $\sum_{j \in S} p(i, j) = 1$ for every $i \in S$ is called a **transition function** on $S$. $p(i, j)$ is called the **transition probability** from state $i$ to $j$. For integers $n \ge 0$ define $p_n : S \times S \to \mathbb{R}$ by
$$
\begin{gathered}
p_0(i, i) = 1, \quad p_0(i, j) = 0 \ (i \ne j), \\
p_{n+1}(i, j) = \sum_{k \in S} p_n(i, k)\,p(k, j)
\end{gathered}
$$
and call them the $n$-step transition probabilities. A **distribution** on $S$ is a function $\nu$ such that $(S, \nu)$ is a discrete probability space. For a distribution $\nu$ and a function $f : S \to \mathbb{R}$ write
$$
\begin{aligned}
(\nu p)(j) &= \sum_{i \in S} \nu(i)\,p(i, j), \\
(pf)(i) &= \sum_{j \in S} p(i, j)\,f(j).
\end{aligned}
$$
$(pf)(i)$ is written only when all values of $f$ are at least $0$ or the function on the right is absolutely summable. The same applies to $p_n$. The distribution with value $1$ at the state $i$ is written $\delta_i$.

**The probability of the chain.** Let the set of times be $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$ and write $\Omega = S^{\mathbb{Z}_{\ge 0}}$ and $\mathcal{C} = \mathcal{C}_{\mathbb{Z}_{\ge 0},S}$. The coordinates are $X_0, X_1, \dots$. For $n \ge 0$ and $u : \{0, \dots, n\} \to S$ put
$$
\begin{aligned}
&\pi_{\nu,n}(u) = \nu(u(0))\,p(u(0), u(1)) \\
&\quad \cdots p(u(n-1), u(n)).
\end{aligned}
$$
By (1) below there is exactly one probability $P_\nu$ on $\mathcal{C}$ with $P_\nu([u]) = \pi_{\nu,n}(u)$ for all $n$ and $u$. $P_\nu$ is called the **probability of the Markov chain** with initial distribution $\nu$ and transition function $p$, and its expectation is written $\mathbb{E}_\nu$. For $\nu = \delta_i$ we write $P_i$ and $\mathbb{E}_i$.

**Shift.** For $m \ge 0$ and $x \in \Omega$ define $\operatorname{sh}_m : \Omega \to \Omega$ by $\operatorname{sh}_m(x)(t) = x(m + t)$ and call it the **shift** to time $m$.

The following hold. $m$, $n$ are integers at least $0$ and $i$, $j$ are states.

1. (Existence) $p_n$ is a transition function and $p_1 = p$. There is exactly one $P_\nu$ as above. $P_\nu(X_0 = i) = \nu(i)$. If $\nu$ is a distribution, so is $\nu p_n$.
2. (Chapman–Kolmogorov equation) $p_{m+n}(i, j) = \sum_{k \in S} p_m(i, k)\,p_n(k, j)$ and $\nu p_{m+n} = (\nu p_m)p_n$.
3. (The state at time $n$)
   - (i) $P_\nu(X_n = j) = (\nu p_n)(j)$ and $P_i(X_n = j) = p_n(i, j)$. $p_n(i, j)$ is the sum of $p(u(0), u(1)) \cdots p(u(n-1), u(n))$ over all $u : \{0, \dots, n\} \to S$ with $u(0) = i$, $u(n) = j$.
   - (ii) For $f : S \to \mathbb{R}$, $f(X_n)$ is integrable with respect to $P_\nu$ if and only if $\sum_{j \in S} (\nu p_n)(j)\,|f(j)| < \infty$, and then $\mathbb{E}_\nu(f(X_n)) = \sum_{j \in S} (\nu p_n)(j)\,f(j)$. In particular $\mathbb{E}_i(f(X_n)) = (p_n f)(i)$. If all values of $f$ are at least $0$, these equalities always hold in $[0, \infty]$.
4. (Markov property) Let $A$ be a set determined by $\{0, \dots, m\}$, and write $A_j = A \cap \{X_m = j\}$ for a state $j$. In (i)–(iii) let $A \subseteq \{X_m = i\}$.
   - (i) $P_\nu(A \cap \operatorname{sh}_m^{-1}(B)) = P_\nu(A)\,P_i(B)$ for every $B \in \mathcal{C}$.
   - (ii) If $E$ is a $P_i$-null set, then $A \cap \operatorname{sh}_m^{-1}(E)$ is a $P_\nu$-null set. If the probability of $E$ is determined with respect to $P_i$, then that of $A \cap \operatorname{sh}_m^{-1}(E)$ is determined with respect to $P_\nu$ and equals $P_\nu(A)\,P_i(E)$.
   - (iii) If $f : \Omega \to \mathbb{R}$ is integrable with respect to $P_i$, then $(f \circ \operatorname{sh}_m)\chi_A$ is integrable with respect to $P_\nu$ and $\mathbb{E}_\nu\bigl((f \circ \operatorname{sh}_m)\chi_A\bigr) = P_\nu(A)\,\mathbb{E}_i(f)$. If $(\varphi_l)$ is a series representation of $f$ with respect to $P_i$, then $((\varphi_l \circ \operatorname{sh}_m)\chi_A)$ is a series representation with respect to $P_\nu$.
   - (iv) (Splitting by the state at time $m$) Here $A$ is not assumed to be a subset of $\{X_m = i\}$. If $f$ is integrable with respect to $P_j$ for every $j$ with $P_\nu(A_j) > 0$, and $(f \circ \operatorname{sh}_m)\chi_A$ is integrable with respect to $P_\nu$, then
     $$
     \begin{aligned}
     &\mathbb{E}_\nu\bigl((f \circ \operatorname{sh}_m)\chi_A\bigr) \\
     &\quad = \sum_{j \in S} P_\nu(A_j)\,\mathbb{E}_j(f).
     \end{aligned}
     $$
     The terms with $P_\nu(A_j) = 0$ are taken to be $0$.
   - (v) If $A_{a,b} \in \mathcal{C}$ ($a, b \in \mathbb{N}$) and $E$ is $\bigcap_{a=1}^{\infty} \bigcup_{b=1}^{\infty} A_{a,b}$ or $\bigcup_{a=1}^{\infty} \bigcap_{b=1}^{\infty} A_{a,b}$, then the probabilities of $E$ and $\operatorname{sh}_m^{-1}(E)$ are determined with respect to every $P_\nu$ and
     $$
     \begin{aligned}
     &P_\nu(A \cap \operatorname{sh}_m^{-1}(E)) \\
     &\quad = \sum_{j \in S} P_\nu(A_j)\,P_j(E).
     \end{aligned}
     $$
5. (Splitting by the initial state)
   - (i) $P_\nu(B) = \sum_{i \in S} \nu(i)\,P_i(B)$ for every $B \in \mathcal{C}$.
   - (ii) If $E$ is a $P_\nu$-null set and $\nu(i) > 0$, then $E$ is a $P_i$-null set. If $f$ is integrable with respect to $P_\nu$, then it is integrable with respect to $P_i$ for every $i$ with $\nu(i) > 0$, and $\mathbb{E}_\nu(f) = \sum_{i \in S,\ \nu(i) > 0} \nu(i)\,\mathbb{E}_i(f)$.
   - (iii) $P_\nu(\operatorname{sh}_m^{-1}(B)) = P_{\nu p_m}(B)$ for every $B \in \mathcal{C}$. If $E$ is a $P_{\nu p_m}$-null set, then $\operatorname{sh}_m^{-1}(E)$ is a $P_\nu$-null set.
6. (Finitely many states) Let $S = \{1, \dots, r\}$. The matrix $P$ with $(i, j)$ entry $p(i, j)$ is a transition matrix, and every $r \times r$ transition matrix arises in this way. If $u$ is the probability vector with $u_i = \nu(i)$, then for $E \subseteq S^{\{0, \dots, n\}}$ the number $P_\nu([E]_{\{0, \dots, n\}})$ is the $P_{u,n}(E)$ of the entry on the path space of a transition matrix, and $p_n(i, j)$ is the $(i, j)$ entry of the matrix power $P^n$.
7. (Chains appearing on other path spaces) Let $T_0$ be a countable set, $S_0$ a nonempty countable set, and $P$ a probability on $\mathcal{C}_{T_0,S_0}$. Let $Y_n : S_0^{T_0} \to S$ ($n \ge 0$) be functions such that a family of series representations of the events $\{Y_n = a\}$ ($n \ge 0$, $a \in S$) is given and, for all $n$ and $u : \{0, \dots, n\} \to S$,
   $$
   \begin{aligned}
   &P(Y_0 = u(0), \dots, Y_n = u(n)) \\
   &\quad = \pi_{\nu,n}(u).
   \end{aligned}
   $$
   Then $(Y_n)_{n \ge 0}$ is called a **Markov chain** with initial distribution $\nu$ and transition function $p$. In this case the function $\Phi : S_0^{T_0} \to \Omega$, $\Phi(x)(n) = Y_n(x)$, satisfies the hypotheses of (3) of the entry on independent coordinates and maps that transfer probability, with $P' = P_\nu$. Hence probabilities, expectations and conditions holding almost surely with respect to $P_\nu$ are transferred to $P$ by $\Phi$. In particular, under $P_\nu$ the sequence of coordinates $(X_n)$ is such a chain.
:::

## 직관

말이 놓인 칸이 상태이고, 칸마다 다음 칸을 고르는 주사위가 하나씩 놓여 있는 놀이를 생각해 봅시다. $p(i, \cdot)$는 $i$번 칸에 놓인 주사위입니다. 말이 어떤 길로 이 칸에 왔는지는 주사위가 기억하지 않습니다. 이것이 마르코프 연쇄입니다.

상태가 유한 개인 연쇄는 앞의 강의에서 행렬로 다루었습니다. 그때는 시각 $n$까지의 경로만 한 공간에 담았으므로 "언젠가 돌아온다"거나 "끝없이 여러 번 들른다"를 하나의 사건으로 말할 수 없었습니다. 이제는 모든 시각을 담은 공간이 있고, 상태가 무한히 많아도 됩니다. 정의에 들어가는 것은 여전히 유한한 경로의 확률, 곧 주사위의 확률의 곱뿐입니다.

마르코프 성질 (4)는 "지금 $i$에 있다는 것을 알면, 앞으로의 일은 $i$에서 새로 시작한 것과 같다"는 말입니다. 조건부 확률로 쓰는 대신 곱으로 적었으므로 조건이 되는 사건의 확률이 $0$일 때에도 뜻이 있습니다. "앞으로의 일"에는 끝없이 먼 앞날에 관한 사건도 들어갑니다.

## 증명

:::idea
유한한 경로에서는 확률이 곱이므로, 시각 $m$에서 경로를 자르면 앞부분의 곱과 뒷부분의 곱으로 나뉜다. $\mathcal{C}$의 원소에서 이 등식을 얻은 뒤, 영집합은 덮개열로, 적분가능한 함수는 급수 표현으로 넓힌다.
:::

:::hint
(4)의 (i)에서 $B$가 $\{0, \dots, n\}$으로 정해지면 $A \cap \operatorname{sh}_m^{-1}(B)$는 $\{0, \dots, m + n\}$으로 정해진다. 그 원소가 되는 유한한 경로를 시각 $m$에서 잘라 보자.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)"으로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]], [[absolutely-summable-function|절대합가능한 함수와 그 합]], [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호를 "합의 (n)", "절대합의 (n)", "적분의 (n)"으로 인용한다. $F_n = \{0, \dots, n\}$으로 쓴다. $\mathcal{C}$의 원소는 모두 어떤 $n$에 대하여 $F_n$으로 정해진다.

**(1)** $p_0$이 전이함수인 것은 분명하고, $p_n$이 전이함수이면 합의 (9)와 (4)에 의해 $\sum_{j \in S} p_{n+1}(i, j) = \sum_{k \in S} p_n(i, k) \sum_{j \in S} p(k, j) = 1$이다. $p_1(i, j) = \sum_{k \in S} p_0(i, k)\,p(k, j) = p(i, j)$이다. $\sum_{u \in S^{F_0}} \pi_{\nu,0}(u) = \sum_{i \in S} \nu(i) = 1$이고, $v \in S^{F_{n+1}}$이 $v|_{F_n} = u$, $v(n+1) = j$이면 $\pi_{\nu,n+1}(v) = \pi_{\nu,n}(u)\,p(u(n), j)$이므로([[finite-product-of-reals|실수의 유한 곱]]의 (1))
$$
\begin{aligned}
&\sum_{v|_{F_n} = u} \pi_{\nu,n+1}(v) \\
&\ = \pi_{\nu,n}(u) \sum_{j \in S} p(u(n), j) = \pi_{\nu,n}(u)
\end{aligned}
$$
이다. 합의 (8)에 의해 $\pi_{\nu,n}$의 합은 모든 $n$에서 $1$이다. 경로 공간의 (3)의 (ii), (iii)과 (2)에 의해 $P_\nu$가 정확히 하나 있다. $n = 0$으로 두면 $P_\nu(X_0 = i) = \nu(i)$이다. $\sum_{j \in S} (\nu p_n)(j) = \sum_{i \in S} \nu(i) \sum_{j \in S} p_n(i, j) = 1$이다.

**(2)** $n$에 대한 귀납법으로 보인다. $n = 0$이면 $p_0$의 정의에서 분명하다. $n$에서 성립하면 합의 (4)와 (9)에 의해
$$
\begin{aligned}
&p_{m+n+1}(i, j) = \sum_{l \in S} p_{m+n}(i, l)\,p(l, j) \\
&\quad = \sum_{k \in S} p_m(i, k) \sum_{l \in S} p_n(k, l)\,p(l, j)
\end{aligned}
$$
이고 안쪽 합은 $p_{n+1}(k, j)$이다. 둘째 등식도 합의 차례를 바꾸어 얻는다.

**(3)** (i) $P_\nu(X_n = j)$는 $u(n) = j$인 $u \in S^{F_n}$에 걸친 $\pi_{\nu,n}(u)$의 합이다. $n = 0$이면 $\nu(j)$이고, $n + 1$에서는 $v(n) = k$와 $v|_{F_n}$에 따라 나누면(합의 (8)) $\sum_{k \in S} P_\nu(X_n = k)\,p(k, j)$이므로, 귀납법으로 $(\nu p_n)(j)$이다. $\nu = \delta_i$이면 $(\delta_i p_n)(j) = p_n(i, j)$이고 $u(0) \ne i$인 항은 $0$이다. (ii) $X_n$은 유한 시각의 함수이고 (1)에 의해 $(S, \nu p_n)$은 이산 확률공간이므로 기댓값의 (3)의 (iii)이다. $f \ge 0$일 때에는 기댓값의 (1)의 (i)의 등식을 $X_n$의 값에 따라 나누어 얻는다.

**(4)** (i) $A = [W]_{F_m}$, $B = [V]_{F_n}$이라 하자. $w \in S^{F_{m+n}}$의 앞부분 $\alpha = w|_{F_m}$과 $\beta(t) = w(m + t)$($0 \le t \le n$)를 대응시키면, $w$ 전체에서 $\alpha(m) = \beta(0)$인 순서쌍 $(\alpha, \beta)$ 전체로의 전단사이다. $\alpha(m) = \beta(0) = i$이면 곱을 시각 $m$에서 잘라(실수의 유한 곱의 (2))
$$
\pi_{\nu,m+n}(w) = \pi_{\nu,m}(\alpha)\,\pi_{\delta_i,n}(\beta)
$$
이다. $A \cap \operatorname{sh}_m^{-1}(B)$는 $\alpha \in W$이고 $\beta \in V$인 $w$로 정해지고, $W$의 원소 $\alpha$는 모두 $\alpha(m) = i$이며, $\beta(0) \ne i$이면 $\pi_{\delta_i,n}(\beta) = 0$이다. 따라서 합의 (9)에 의해
$$
\begin{aligned}
&P_\nu(A \cap \operatorname{sh}_m^{-1}(B)) \\
&\quad = \sum_{\alpha \in W} \pi_{\nu,m}(\alpha) \sum_{\beta \in V} \pi_{\delta_i,n}(\beta)
\end{aligned}
$$
이고 이것은 $P_\nu(A)\,P_i(B)$이다.

(ii) $(B_n)$이 $E$의 $P_i$-영 덮개열이면 $(A \cap \operatorname{sh}_m^{-1}(B_n))$은 $\mathcal{C}$의 원소로 된 집합열이고 확률의 합은 $P_\nu(A) \sum_{n=1}^{\infty} P_i(B_n) < \infty$이며, $x \in A$이고 $\operatorname{sh}_m(x) \in E$이면 $x$는 끝없이 많은 항에 든다. 따라서 첫 문장이 성립한다. 둘째 문장은 $f = \chi_E$로 둔 (iii)이다.

(iii) $\varphi$가 $\mathcal{C}$-단순함수이면 $(\varphi \circ \operatorname{sh}_m)\chi_A$도 단순함수이고(경로 공간의 (4)), $\varphi$를 $\{\varphi = c\}$의 지시함수의 일차결합으로 적어 (i)을 쓰면 $\mathbb{E}_\nu((\varphi \circ \operatorname{sh}_m)\chi_A) = P_\nu(A)\,\mathbb{E}_i(\varphi)$이다. $|\varphi|$에 쓰면 크기는 $P_\nu(A)\,\lVert \varphi \rVert_1$이다(오른쪽은 $P_i$에 대한 것이다). $f$의 급수 표현 $(\varphi_l)$에 대하여 등식 $f(y) = \sum_{l=1}^{\infty} \varphi_l(y)$가 거짓인 $y$의 집합은 $P_i$-영집합이므로 (ii)의 첫 문장에 의해 $P_\nu$-거의 모든 $x$에서 $f(\operatorname{sh}_m(x))\chi_A(x) = \sum_{l=1}^{\infty} \varphi_l(\operatorname{sh}_m(x))\chi_A(x)$이다. 따라서 이것이 급수 표현이고, 항별로 더하면 등식을 얻는다.

(iv) 기댓값의 (4)를 $F = \{m\}$에 쓰면 왼쪽은 $\mathbb{E}_\nu((f \circ \operatorname{sh}_m)\chi_{A_j})$들의 합이다. $P_\nu(A_j) > 0$이면 $A_j$에 쓴 (iii)에 의해 그 항은 $P_\nu(A_j)\,\mathbb{E}_j(f)$이고, 확률이 $0$이면 함수가 거의 어디서나 $0$이므로 항이 $0$이다.

(v) $\operatorname{sh}_m^{-1}(A_{a,b}) \in \mathcal{C}$이고 역상은 합집합과 교집합을 지키므로 사건의 (3)의 (iii)에 의해 두 확률이 모든 $P_\nu$에 대하여 정해진다. $f = \chi_E$로 (iv)를 쓴다.

**(5)** (i) $B = [V]_{F_n}$이면 $\pi_{\nu,n}(u) = \sum_{i \in S} \nu(i)\,\pi_{\delta_i,n}(u)$이므로 합의 (9)에서 나온다. (ii) $\nu(i)\,P_i(B) \le P_\nu(B)$이므로 $E$의 $P_\nu$-영 덮개열은 $\nu(i) > 0$이면 $P_i$-영 덮개열이다. $(\varphi_l)$이 $P_\nu$에 대한 $f$의 급수 표현이면 (i)에 의해 단순함수 $\varphi$에서 $\mathbb{E}_\nu(\varphi) = \sum_{\nu(i) > 0} \nu(i)\,\mathbb{E}_i(\varphi)$이고, $|\varphi_l|$에 써서 더하면 합의 (9)에 의해
$$
\begin{aligned}
&\sum_{\nu(i) > 0} \nu(i) \sum_{l=1}^{\infty} \mathbb{E}_i(|\varphi_l|) \\
&\quad = \sum_{l=1}^{\infty} \mathbb{E}_\nu(|\varphi_l|) < \infty
\end{aligned}
$$
이다. 따라서 $\nu(i) > 0$이면 $\sum_{l=1}^{\infty} \mathbb{E}_i(|\varphi_l|) < \infty$이고 $(\varphi_l)$은 $P_i$에 대한 $f$의 급수 표현이다. 절대합의 (8)로 합의 차례를 바꾸면 등식이 나온다. (iii) $\Omega$는 $\{X_m = i\}$들로 나뉘므로 (4)의 (i)과 사건의 (3)의 (i)에 의해 $P_\nu(\operatorname{sh}_m^{-1}(B)) = \sum_{i \in S} (\nu p_m)(i)\,P_i(B)$이고 (i)에 의해 $P_{\nu p_m}(B)$이다. 영집합은 덮개열을 되돌린다.

**(6)** 전이행렬의 조건은 전이함수의 조건과 같다. $\pi_{\nu,n}$은 유한 시각의 경로 공간의 $m_{u,n}$이므로 첫 등식이 나온다. $P^{n+1} = P^n P$의 $(i, j)$ 성분은 $\sum_{k=1}^{r} (P^n)_{i,k}\,p(k, j)$이고 $P^0$은 단위행렬이므로 귀납법으로 $p_n(i, j) = (P^n)_{i,j}$이다.

**(7)** (3)의 조건 (a)는 가정에 있고, (b)는 $F'_n = F_n$으로 둔 확률의 등식이다. 좌표의 열에서는 $\Phi$가 항등함수이고 $\{X_n = a\} \in \mathcal{C}$이다.
:::

## 예시와 반례

:::example[한 번 닿으면 머무는 상태]
$S = \{0, 1\}$, $p(0, 1) = p(0, 0) = \tfrac{1}{2}$, $p(1, 1) = 1$이라 합시다. $P_0(X_n = 0) = (\tfrac{1}{2})^n$이고 $p_n(0, 1) = 1 - (\tfrac{1}{2})^n$입니다. "언젠가 $1$에 닿는다"는 늘어나는 사건 $\{X_n = 1\}$들의 합집합이므로 $P_0$에 대한 확률이 $1$입니다. 시각을 유한 개로 끊은 공간에서는 $1 - (\tfrac{1}{2})^n$이라고만 말할 수 있었습니다.
:::

:::example[마르코프 성질로 셈하기]
같은 연쇄에서 $A = \{X_2 = 0\}$이고 $B = \{X_3 = 1\}$이라 합시다. "시각 $2$에 $0$에 있고 시각 $5$에 $1$에 있다"는 $A \cap \operatorname{sh}_2^{-1}(B)$이고 (4)의 (i)에 의해 확률은 $\tfrac{1}{4} \cdot (1 - \tfrac{1}{8}) = \tfrac{7}{32}$입니다.
:::

:::counterexample[두 번의 결과를 더한 과정]
공정한 동전을 끝없이 던지는 공간에서 앞면을 $1$, 뒷면을 $0$이라 하고 $Y_n$을 $n + 1$번째와 $n + 2$번째 결과의 합이라 합시다($n \ge 0$). 이 열이 처음 분포 $\nu$와 전이함수 $p$의 마르코프 연쇄라고 해 봅시다. $Y_0 = 2$, $Y_1 = 1$인 것은 처음 세 결과가 $1, 1, 0$일 때이고 확률이 $\tfrac{1}{8}$입니다. 이때 $Y_2 \le 1$이므로 $\nu(2)\,p(2, 1)\,p(1, 2) = 0$이고, $\nu(2)\,p(2, 1) = \tfrac{1}{8}$이므로 $p(1, 2) = 0$입니다. 그런데 처음 네 결과가 $0, 0, 1, 1$이면 $Y_0 = 0$, $Y_1 = 1$, $Y_2 = 2$이므로 $\nu(0)\,p(0, 1)\,p(1, 2) = \tfrac{1}{16}$이어야 합니다. 둘은 함께 성립할 수 없으므로 $(Y_n)$은 마르코프 연쇄가 아닙니다.
:::

## 확인 질문

:::check[(4)의 (i)에서 $P_\nu(A) = 0$이면 무엇을 말하는가?]
양쪽이 모두 $0$입니다. $A$ 안에서 시작하는 앞날에 관한 등식은 뜻을 잃지 않습니다. 조건부 확률 $P_\nu(\operatorname{sh}_m^{-1}(B) \mid A)$로 적었다면 이 경우를 빼야 합니다.
:::

:::check[$P_\nu$-영집합이면 모든 $i$에서 $P_i$-영집합인가?]
아닙니다. $\nu(i) > 0$인 $i$에서만 그렇습니다((5)의 (ii)). $\nu = \delta_1$이면 $\{X_0 = 2\}$는 $P_1$-영집합이지만 $P_2(X_0 = 2) = 1$입니다($1$과 $2$가 서로 다른 상태일 때).
:::

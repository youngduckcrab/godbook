---
title: 확률의 포함배제 원리
title_en: Inclusion-Exclusion Principle for Probability
aliases: [확률의 포함-배제 원리, 확률의 포함과 배제의 원리, inclusion-exclusion formula for probability]
kind: theorem
field: probability
msc: ["60C05"]
level: undergrad
summary: 이산 확률공간의 사건 A₁, …, Aₙ 에 대하여, 어느 사건도 일어나지 않을 확률과 적어도 하나가 일어날 확률을 첨자의 부분집합 J 마다의 교집합의 확률에 부호 (−1)^|J| 를 붙여 더한 것으로 나타낸다. 교집합의 확률이 고른 사건의 개수에만 기대는 경우와 세 사건의 꼴을 함께 다룬다.
requires: [set, subset, set-operations, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, family-of-sets, real-number-arithmetic, absolute-value, finite-sum-of-reals, series-indexed-from-zero, sum-over-a-finite-set, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, properties-of-probability, uniform-distribution, number-of-functions, number-of-subsets-of-given-size, inclusion-exclusion-principle]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.2절 Combinations, 소절 Inclusion-Exclusion Principle, Theorem 3.8 과 그 증명 (p.104–105), 소절 Binomial Expansion 의 Corollary 3.1 (p.103–104), 소절 Hat Check Problem, Example 3.12 (p.105), 연습문제 34 (p.118); 1.2절 Discrete Probability Distributions, Theorem 1.4 (p.24), 연습문제 19 (p.37); 1.1절 Simulation of Discrete Probabilities, Example 1.3 (p.4–5)
    checked: original
    note: "출처 Theorem 3.8(p.104)은 사건의 유한집합 {A1, …, An} 에 대하여 P(A1 ∪ ⋯ ∪ An) 을 Σ P(Ai) − Σ_{i<j} P(Ai ∩ Aj) + Σ_{i<j<k} P(Ai ∩ Aj ∩ Ak) − ⋯ 로 적는 합집합의 꼴이고, 이 항목의 (2)와 같은 내용을 첨자의 부분집합 위의 합으로 적은 것이다. 이 항목은 사건을 집합이 아니라 함수 A 로 받아 같은 사건이 여러 번 나오는 것을 허락한다. 어느 사건도 일어나지 않을 확률의 꼴 (1)은 출처 3.2절 연습문제 34(p.118)가 n 명의 선수 사진을 모두 모을 확률을 1 − C(n, 1)((n − 1)/n)^m + C(n, 2)((n − 2)/n)^m − ⋯ 로 쓰는 꼴이다. 출처의 증명(p.104–105)은 결과 ω 가 정확히 k 개의 사건에 들 때 오른쪽에서 ω 의 확률이 C(k, 1) − C(k, 2) + ⋯ 번 더해진다고 세고 0 = (1 − 1)^k 으로 그 수가 1 임을 보인다. 이 항목은 같은 셈인 조합론의 포함배제 원리 (1)의 점별 꼴에 m(ω) 를 곱하고, 결과에 대한 합과 첨자 집합에 대한 합의 순서를 절대합가능한 함수의 곱집합 위의 합(푸비니)으로 바꾼다. 두 사건의 꼴은 출처 Theorem 1.4(p.24)이고 이 사이트에서는 확률의 성질 (4)이며, 세 사건의 꼴 (4)는 출처 1.2절 연습문제 19(p.37)이다. 교집합의 확률이 고른 사건의 개수에만 기대는 (3)의 상황은 출처 Example 3.12(p.105)의 모자 문제가 P(Ai) = 1/n, P(Ai ∩ Aj) = 1/(n(n − 1)) 로 쓰는 상황과 같다. 예 '세 종류의 쿠폰을 다섯 번 받을 때 모든 종류가 나올 확률'은 연습문제 34 의 n = 3, m = 5 인 경우와 같은 계산이다. 반례 '주사위 네 번에서 첫째 항만 쓴 어림'의 사건은 출처 Example 1.3(p.4)의 드 메레의 첫째 내기(주사위 네 번에 6 이 적어도 한 번)와 같고, 출처는 그 확률을 p.4–5 에서 여사건으로 1 − (5/6)^4 = .518 이라 계산한다. 확인 질문 '모든 $A_i$가 같은 사건 $A$이면 (3)의 둘째 식은 무엇을 말하는가? ($n \\ge 1$)'이 얻는 Σ_{j=1}^{n} (−1)^{j−1} C(n, j) = 1 은 출처 Theorem 3.8 의 증명(p.104–105)이 0 = (1 − 1)^k 에서 얻는 등식과 같고, 출처 Corollary 3.1(p.103–104)은 파스칼 삼각형의 n 번째 줄의 교대합이 0 이라는 같은 사실을 진술한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(생일 문제 p₂₂, p₂₃ 재계산, Grinstead–Snell p.106 의 'first n terms' 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이다. 집합족의 합집합 $\bigcup$, 교집합 $\bigcap$와 식으로 정한 집합족은 [[family-of-sets|집합족]]의 것이고, 아래의 합집합과 교집합은 모두 $\Omega$의 집합족으로 본 것이다(빈 집합족의 교집합은 $\Omega$이다). 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이다. 이항계수 $C(n, j)$, $\mathscr{P}_j(\cdot)$와 정수 구간 $\{0, \dots, n\}$은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]가 쓰는 것이다. 부호 $(-1)^{|J|}$, $(-1)^{|J| - 1}$, $(-1)^j$, $(-1)^{j-1}$은 [[inclusion-exclusion-principle|포함배제 원리]]의 진술이 쓰는 $0$ 이상인 지수의 정수의 거듭제곱이고, 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 본다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, $\sum_{j=0}^{n}$은 [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합, $\sum_{j=1}^{n}$은 [[finite-sum-of-reals]]의 것이다.

**기호.** $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, $n$이 $0$ 이상인 정수이고 $A : \{1, \dots, n\} \to \mathscr{P}(\Omega)$가 함수라 하자. $A(i)$를 $A_i$로 쓴다. 곧 $A_1, \dots, A_n$은 사건이고, 같은 사건이 여러 번 나와도 된다. $J \subseteq \{1, \dots, n\}$마다
$$
A_J = \bigcap \{A_j : j \in J\}
$$
로 두고
$$
U = \bigcup \{A_i : i \in \{1, \dots, n\}\}
$$
로 둔다. [[family-of-sets|집합족]]의 (9)에 의해 $\omega \in A_J$인 것은 정확히 $\omega \in \Omega$이고 모든 $j \in J$에서 $\omega \in A_j$일 때이고, $\omega \in U$인 것은 정확히 $\omega \in A_i$인 $i \in \{1, \dots, n\}$이 있을 때이다. 따라서 $A_J$와 $U$는 [[inclusion-exclusion-principle|포함배제 원리]]에서 $X = \Omega$로 둔 $A_J$, $U$와 같은 집합이다. 특히 $A_\emptyset = \Omega$이고, $n = 0$이면 $U = \emptyset$이다. 첨자 집합 전체를 $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$로, 공집합이 아닌 첨자 집합 전체를 $\mathcal{Q}'_n = \mathcal{Q}_n - \{\emptyset\}$로 쓴다. $\mathcal{Q}_n$은 유한집합이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)). 기호 $A_J$, $U$, $\mathcal{Q}_n$, $\mathcal{Q}'_n$은 이 항목 안에서 쓰는 이름이다.

다음이 성립한다.

1. (어느 사건도 일어나지 않을 확률)
   $$
   \begin{aligned}
   &P(\Omega - U) \\
   &\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, P(A_J)
   \end{aligned}
   $$
   이다.
2. (적어도 하나가 일어날 확률)
   $$
   \begin{aligned}
   &P(U) \\
   &\quad = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, P(A_J)
   \end{aligned}
   $$
   이다.
3. (교집합의 확률이 고른 사건의 개수에만 기댈 때) $p : \{0, \dots, n\} \to \mathbb{R}$가 함수이고 모든 $J \subseteq \{1, \dots, n\}$에서 $P(A_J) = p(|J|)$라 하자. $p(j)$를 $p_j$로 쓰면 $p_0 = 1$이고
   $$
   \begin{aligned}
   &P(\Omega - U) \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, p_j, \\
   &P(U) \\
   &\quad = \sum_{j=1}^{n} (-1)^{j-1}\, C(n, j)\, p_j
   \end{aligned}
   $$
   이다.
4. (세 사건) $B_1$, $B_2$, $B_3$이 사건이면
   $$
   \begin{aligned}
   &P(B_1 \cup B_2 \cup B_3) \\
   &\quad = P(B_1) + P(B_2) + P(B_3) \\
   &\qquad - P(B_1 \cap B_2) \\
   &\qquad - P(B_1 \cap B_3) \\
   &\qquad - P(B_2 \cap B_3) \\
   &\qquad + P(B_1 \cap B_2 \cap B_3)
   \end{aligned}
   $$
   이다. 두 사건의 꼴 $P(B_1 \cup B_2) = P(B_1) + P(B_2) - P(B_1 \cap B_2)$는 [[properties-of-probability|확률의 성질]]의 (4)이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces. Unions $\bigcup$ and intersections $\bigcap$ of families of sets, and families given by a formula, are as in the entry on families of sets; all unions and intersections below are taken for families of subsets of $\Omega$ (the intersection of the empty family is $\Omega$). The function $c_S$ is as in (5) of the entry on the number of functions. The binomial coefficient $C(n, j)$, $\mathscr{P}_j(\cdot)$, and the integer interval $\{0, \dots, n\}$ are as used in the entry on the number of subsets of a given size. The signs $(-1)^{|J|}$, $(-1)^{|J| - 1}$, $(-1)^j$, $(-1)^{j-1}$ are the integer powers with nonnegative exponent used in the statement of the inclusion-exclusion principle, and integers are regarded as real numbers by (K7). Sums $\sum_{x \in A}$ over finite sets are as in the entry on sums over a finite set; $\sum_{j=0}^{n}$ is the sum of terms defined on a range from the entry on series indexed from zero, and $\sum_{j=1}^{n}$ is as in the entry on finite sums of reals.

**Notation.** Let $(\Omega, m)$ be a discrete probability space with probability $P$, let $n$ be an integer with $n \ge 0$, and let $A : \{1, \dots, n\} \to \mathscr{P}(\Omega)$ be a function. Write $A_i$ for $A(i)$. Thus $A_1, \dots, A_n$ are events, and the same event may occur several times. For $J \subseteq \{1, \dots, n\}$ put
$$
A_J = \bigcap \{A_j : j \in J\}
$$
and put
$$
U = \bigcup \{A_i : i \in \{1, \dots, n\}\}.
$$
By (9) of the entry on families of sets, $\omega \in A_J$ exactly when $\omega \in \Omega$ and $\omega \in A_j$ for every $j \in J$, and $\omega \in U$ exactly when $\omega \in A_i$ for some $i \in \{1, \dots, n\}$. Hence $A_J$ and $U$ are the same sets as $A_J$ and $U$ in the inclusion-exclusion principle with $X = \Omega$. In particular $A_\emptyset = \Omega$, and $U = \emptyset$ if $n = 0$. Write $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$ for the set of all index sets and $\mathcal{Q}'_n = \mathcal{Q}_n - \{\emptyset\}$ for the set of nonempty index sets. The set $\mathcal{Q}_n$ is finite (by (5)(ii) of the entry on the number of functions). The symbols $A_J$, $U$, $\mathcal{Q}_n$, $\mathcal{Q}'_n$ are names used only in this entry.

The following hold.

1. (Probability that none of the events occurs)
   $$
   \begin{aligned}
   &P(\Omega - U) \\
   &\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, P(A_J).
   \end{aligned}
   $$
2. (Probability that at least one of the events occurs)
   $$
   \begin{aligned}
   &P(U) \\
   &\quad = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, P(A_J).
   \end{aligned}
   $$
3. (When the probability of an intersection depends only on the number of chosen events) Let $p : \{0, \dots, n\} \to \mathbb{R}$ be a function with $P(A_J) = p(|J|)$ for every $J \subseteq \{1, \dots, n\}$. Writing $p_j$ for $p(j)$, we have $p_0 = 1$ and
   $$
   \begin{aligned}
   &P(\Omega - U) \\
   &\quad = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, p_j, \\
   &P(U) \\
   &\quad = \sum_{j=1}^{n} (-1)^{j-1}\, C(n, j)\, p_j.
   \end{aligned}
   $$
4. (Three events) If $B_1$, $B_2$, $B_3$ are events, then
   $$
   \begin{aligned}
   &P(B_1 \cup B_2 \cup B_3) \\
   &\quad = P(B_1) + P(B_2) + P(B_3) \\
   &\qquad - P(B_1 \cap B_2) \\
   &\qquad - P(B_1 \cap B_3) \\
   &\qquad - P(B_2 \cap B_3) \\
   &\qquad + P(B_1 \cap B_2 \cap B_3).
   \end{aligned}
   $$
   The two-event form $P(B_1 \cup B_2) = P(B_1) + P(B_2) - P(B_1 \cap B_2)$ is (4) of the entry on properties of probability.
:::

## 직관

사건이 둘이면 $P(E \cup F) = P(E) + P(F) - P(E \cap F)$입니다. $P(E) + P(F)$에서 $E \cap F$의 결과는 두 번 더해졌으니 한 번 빼는 것입니다. 사건이 셋 이상이면 "더하고, 둘씩 겹친 것을 빼고, 셋씩 겹친 것을 더하고, …"를 마지막까지 계속합니다.

이것이 맞는 까닭은 결과 하나씩 보면 드러납니다. 결과 $\omega$가 정확히 $r$개의 첨자 $i$에서 $\omega \in A_i$라 하면, (2)의 오른쪽에서 $\omega$의 질량 $m(\omega)$는 첨자 하나짜리 교집합에서 $r$번 더해지고, 둘짜리에서 $C(r, 2)$번 빠지고, 셋짜리에서 $C(r, 3)$번 더해지는 식으로 모두 $C(r, 1) - C(r, 2) + C(r, 3) - \cdots$번 셈에 들어갑니다. 이 수는 $r \ge 1$이면 $1$이고 $r = 0$이면 $0$입니다. 곧 오른쪽은 $U$에 든 결과의 질량을 정확히 한 번씩 더한 것입니다. 이 셈은 [[inclusion-exclusion-principle|포함배제 원리]]의 (1)의 점별 꼴 그대로이고, 확률은 질량의 합이므로 그 점별 꼴에 $m(\omega)$를 곱해 모든 결과에 대해 더하면 됩니다. $\Omega$가 무한집합이어도 첨자 집합은 유한하므로, 결과에 대한 합과 첨자 집합에 대한 합의 순서를 바꿀 수 있습니다.

(3)은 어느 사건들을 골랐는지가 아니라 몇 개를 골랐는지만이 교집합의 확률을 정하는 경우입니다. 그때는 크기가 $j$인 첨자 집합 $C(n, j)$개의 항이 모두 같아 한데 묶입니다.

## 증명

:::idea
조합론의 포함배제 원리의 점별 꼴에 질량 $m(\omega)$를 곱하면, 첨자 집합과 결과의 쌍 위의 함수가 하나 생긴다. 그 함수를 먼저 결과에 대해 더하면 오른쪽이, 먼저 첨자 집합에 대해 더하면 왼쪽이 나온다. 이 순서 바꾸기는 절대합가능한 함수의 곱집합 위의 합으로 정당화한다.
:::

:::hint
사건 $E$에 대하여 $\omega$에서의 값이 $c_E(\omega)\, m(\omega)$인 함수의 $\Omega$ 위의 합은 $P(E)$이다.
:::

:::hint
첨자 집합이 유한하므로, 첨자 집합 위의 합을 먼저 하든 결과 위의 합을 먼저 하든 그 함수의 절댓값의 합은 실수이다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (3)"처럼, [[absolutely-summable-function]]의 번호를 "절대합의 (8)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "유한 합의 (4)"처럼, [[inclusion-exclusion-principle|포함배제 원리]]의 번호를 "포함배제의 (1)"처럼 쓴다. 값이 $0$ 이상인 실숫값 함수는 $[0, \infty)$에 값을 갖는 함수로 보아 음 아닌 합을 쓴다([[discrete-probability-space|이산 확률공간]]의 진술).

**보조 사실.** 사건 $E$마다, $\omega \in \Omega$에서의 값이 $c_E(\omega)\, m(\omega)$인 함수는 $\Omega$ 위에서 절대합가능하고
$$
\sum_{\omega \in \Omega} c_E(\omega)\, m(\omega) = P(E)
$$
이다. 실제로 이 함수의 값은 $0$ 이상이고, $E$에서는 $m(\omega)$, $\Omega - E$에서는 $0$이다. 음 아닌 합의 (3)에 의해 그 합은 $E$ 위의 합 $\sum_{\omega \in E} m(\omega) = P(E)$와 같고, 이것은 이산 확률공간의 (1)에 의해 실수이다. 따라서 절대합의 (1)의 (ii)에 의해 이 함수는 절대합가능하고 두 합은 같은 실수이다.

**1의 증명.** $\mathcal{Q}_n \times \Omega$ 위의 실숫값 함수 $w$를
$$
w(J, \omega) = (-1)^{|J|}\, c_{A_J}(\omega)\, m(\omega)
$$
로 정하자. $J \in \mathcal{Q}_n$을 하나 정하면, [[absolute-value|절댓값]]의 곱의 성질과 $c_{A_J}(\omega)\, m(\omega) \ge 0$에 의해 $|w(J, \omega)| = \bigl|(-1)^{|J|}\bigr|\, c_{A_J}(\omega)\, m(\omega)$이다. 음 아닌 합의 (4)(상수배)와 보조 사실에 의해 $\sum_{\omega \in \Omega} |w(J, \omega)| = \bigl|(-1)^{|J|}\bigr|\, P(A_J)$이고 이것은 실수이다. $\mathcal{Q}_n$은 유한집합이므로, 음 아닌 합의 (1)의 (i)에 의해 $J$에서의 값이 이 실수인 함수의 $\mathcal{Q}_n$ 위의 합은 실수이다. 곧
$$
\sum_{J \in \mathcal{Q}_n} \sum_{\omega \in \Omega} |w(J, \omega)| < \infty
$$
이다. 따라서 절대합의 (8)에 의해 $w$는 $\mathcal{Q}_n \times \Omega$ 위에서 절대합가능하고, 아래의 안쪽 합들이 모두 정해지며
$$
\begin{aligned}
&\sum_{J \in \mathcal{Q}_n} \sum_{\omega \in \Omega} w(J, \omega) \\
&\quad = \sum_{\omega \in \Omega} \sum_{J \in \mathcal{Q}_n} w(J, \omega)
\end{aligned}
$$
이다.

왼쪽: $J$마다 절대합의 (3)과 보조 사실($E = A_J$)에 의해 $\sum_{\omega \in \Omega} w(J, \omega) = (-1)^{|J|}\, P(A_J)$이다. $\mathcal{Q}_n$은 유한집합이므로 절대합의 (1)의 (i)에 의해 바깥 합은 유한집합 위의 합 $\sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, P(A_J)$이다.

오른쪽: $\omega$마다 안쪽 합은 유한집합 $\mathcal{Q}_n$ 위의 합이고(절대합의 (1)의 (i)), 유한 합의 (4)의 (i)과 포함배제의 (1)의 (ii)($X = \Omega$)에 의해
$$
\begin{aligned}
&\sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, c_{A_J}(\omega)\, m(\omega) \\
&\quad = m(\omega) \sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, c_{A_J}(\omega) \\
&\quad = m(\omega)\, c_{\Omega - U}(\omega)
\end{aligned}
$$
이다. 보조 사실($E = \Omega - U$)에 의해 바깥 합은 $P(\Omega - U)$이다. 두 쪽을 맞추면 (1)이다.

**2의 증명.** $\mathcal{Q}_n$ 대신 $\mathcal{Q}'_n$을, $w$ 대신 $w'(J, \omega) = (-1)^{|J| - 1}\, c_{A_J}(\omega)\, m(\omega)$를 두고 1의 증명을 그대로 되풀이한다. $\mathcal{Q}'_n \subseteq \mathcal{Q}_n$은 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 (1)), 마지막 단계에서 포함배제의 (1)의 (ii) 대신 (1)의 (iii)을 쓰면 안쪽 합이 $m(\omega)\, c_U(\omega)$가 되어 바깥 합이 $P(U)$이다. $n = 0$이면 $\mathcal{Q}'_0 = \emptyset$이어서 양변이 모두 $0$이다(유한 합의 (1)의 (ii), $P(\emptyset) = 0$).

**3의 증명.** $p_0 = p(|\emptyset|) = P(A_\emptyset) = P(\Omega) = 1$이다(이산 확률공간의 (1)). $J \in \mathcal{Q}_n$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le |J| \le n$이므로, $J$에 $|J|$를 대응시키는 함수 $\mathcal{Q}_n \to \{0, \dots, n\}$이 있다. $j \in \{0, \dots, n\}$ 위의 조각은 $\{J \in \mathcal{Q}_n : |J| = j\} = \mathscr{P}_j(\{1, \dots, n\})$이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소를 $C(n, j)$개 갖는다. 그 조각 위에서 $(-1)^{|J|}\, P(A_J)$는 늘 $(-1)^j\, p_j$이다. 유한 합의 (6)과 (4)의 (iv)에 의해
$$
\begin{aligned}
&\sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, P(A_J) \\
&\quad = \sum_{j \in \{0, \dots, n\}} C(n, j)\, (-1)^j\, p_j
\end{aligned}
$$
이다. 절대합의 (1)의 (i)과 (9)의 (iv)에 의해 오른쪽은 $\sum_{j=0}^{n} (-1)^j\, C(n, j)\, p_j$이고, (1)에 의해 첫 등식이 나온다. 둘째 등식도 같다. $J \in \mathcal{Q}'_n$이면 $|J| \ne 0$이므로 $|J| \in \{1, \dots, n\}$이고, 같은 방식으로 $\sum_{J \in \mathcal{Q}'_n} (-1)^{|J|-1}\, P(A_J) = \sum_{j \in \{1, \dots, n\}} (-1)^{j-1}\, C(n, j)\, p_j$이며, 유한 합의 (2)의 (i)에 의해 이것은 $\sum_{j=1}^{n} (-1)^{j-1}\, C(n, j)\, p_j$이다. (2)를 쓰면 둘째 등식이 나온다.

**4의 증명.** [[properties-of-probability|확률의 성질]]의 (4)를 "성질의 (4)"라 쓴다. 성질의 (4)를 두 사건 $B_1 \cup B_2$와 $B_3$에 쓰면
$$
\begin{aligned}
&P(B_1 \cup B_2 \cup B_3) \\
&\quad = P(B_1 \cup B_2) + P(B_3) \\
&\qquad - P\bigl((B_1 \cup B_2) \cap B_3\bigr)
\end{aligned}
$$
이다. [[set-operations|집합 연산]]의 분배법칙에 의해 $(B_1 \cup B_2) \cap B_3 = (B_1 \cap B_3) \cup (B_2 \cap B_3)$이고, $(B_1 \cap B_3) \cap (B_2 \cap B_3) = B_1 \cap B_2 \cap B_3$이다. 성질의 (4)를 다시 두 사건 $B_1 \cap B_3$, $B_2 \cap B_3$에 쓰면
$$
\begin{aligned}
&P\bigl((B_1 \cup B_2) \cap B_3\bigr) \\
&\quad = P(B_1 \cap B_3) + P(B_2 \cap B_3) \\
&\qquad - P(B_1 \cap B_2 \cap B_3)
\end{aligned}
$$
이다. 이것과 성질의 (4)의 $P(B_1 \cup B_2) = P(B_1) + P(B_2) - P(B_1 \cap B_2)$를 첫 식에 넣으면 (4)이다.
:::

## 예시와 반례

:::example[세 종류의 쿠폰을 다섯 번 받을 때 모든 종류가 나올 확률]
상자를 하나 살 때마다 세 종류의 쿠폰 $1$, $2$, $3$ 가운데 하나가 들어 있고, 다섯 상자의 결과를 함수 $g : \{1, \dots, 5\} \to \{1, 2, 3\}$으로 적어 이런 함수 전체의 집합 $\Omega$ 위에 균등 확률공간을 둡니다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\Omega$는 원소를 $3^5 = 243$개 갖습니다.

$i \in \{1, 2, 3\}$마다 $A_i = \{g \in \Omega : \text{모든 } x\text{에서 } g(x) \ne i\}$("쿠폰 $i$가 나오지 않는다")로 둡니다. $J \subseteq \{1, 2, 3\}$이고 $|J| = j$이면 $A_J$는 값이 모두 $\{1, 2, 3\} - J$에 드는 함수 전체이고, 그 항목의 (4)(모든 자리의 집합이 $\{1, 2, 3\} - J$)에 의해 원소를 $(3 - j)^5$개 갖습니다. 이 수는 $j = 0, 1, 2, 3$에서 $243$, $32$, $1$, $0$이므로, [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(A_J)$는 $|J|$에만 기대고 $p_j = (3 - j)^5 / 243$입니다. 모든 종류가 나오는 사건은 $\Omega - U$이므로 (3)에 의해
$$
\begin{aligned}
&P(\Omega - U) \\
&\quad = 1 - 3 \cdot \frac{32}{243} + 3 \cdot \frac{1}{243} - 0 \\
&\quad = \frac{150}{243} = \frac{50}{81}
\end{aligned}
$$
이고 약 $0.617$입니다. 다섯 번 받아도 한 종류 이상을 놓칠 확률이 $31/81$, 약 $0.383$입니다.
:::

:::counterexample[주사위 네 번에서 첫째 항만 쓴 어림]
주사위를 네 번 던진 결과를 함수 $g : \{1, \dots, 4\} \to \{1, \dots, 6\}$으로 적고, 이런 함수 전체(원소 $6^4 = 1296$개) 위에 균등 확률공간을 둡니다. $A_i = \{g : g(i) = 6\}$이라 하면 "$6$이 적어도 한 번 나온다"는 $U$입니다. $|J| = j$이면 $A_J$는 $J$의 자리에서 값이 $6$인 함수 전체이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 원소를 $6^{4 - j}$개 가지므로 $p_j = 6^{4-j}/1296$, 곧 $j = 0, \dots, 4$에서 $1$, $1/6$, $1/36$, $1/216$, $1/1296$입니다. (3)에 의해
$$
\begin{aligned}
P(U) &= 4 \cdot \frac{1}{6} - 6 \cdot \frac{1}{36} \\
&\qquad + 4 \cdot \frac{1}{216} - \frac{1}{1296} \\
&= \frac{864 - 216 + 24 - 1}{1296} \\
&= \frac{671}{1296}
\end{aligned}
$$
이고 약 $0.518$입니다. 첫째 항 $\sum P(A_i) = 4/6 = 2/3$에서 멈추면 약 $0.149$만큼 큰 값을 얻습니다. 첫째 항은 [[properties-of-probability|확률의 성질]]의 (7)의 (i)에 의해 늘 $P(U)$ 이상이지만 같지는 않을 수 있고, 같은 방식으로 일곱 번 던지면 첫째 항이 $7/6$이 되어 확률조차 아닙니다.
:::

## 확인 질문

:::check[모든 $A_i$가 같은 사건 $A$이면 (3)의 둘째 식은 무엇을 말하는가? ($n \ge 1$)]
공집합이 아닌 $J$에서 $A_J = A$이고([[family-of-sets|집합족]]의 (9)) $U = A$이므로, $j \ge 1$에서 $p_j = P(A)$로 (3)을 쓸 수 있습니다. 둘째 식은 $P(A) = \sum_{j=1}^{n} (-1)^{j-1}\, C(n, j)\, P(A)$가 되고, $P(A) > 0$이면 양변을 $P(A)$로 나누어 $\sum_{j=1}^{n} (-1)^{j-1}\, C(n, j) = 1$을 얻습니다. 예컨대 $n = 3$이면 $3 - 3 + 1 = 1$입니다. 사건을 함수 $A$로 받았기 때문에 같은 사건이 $n$번 나오는 것도 이 항목의 진술에 듭니다.
:::

:::check[(4)에서 $B_1 \subseteq B_2 \subseteq B_3$이면 오른쪽은 무엇이 되는가?]
$B_1 \cap B_2 = B_1 \cap B_3 = B_1$, $B_2 \cap B_3 = B_2$, $B_1 \cap B_2 \cap B_3 = B_1$이므로 오른쪽은 $P(B_1) + P(B_2) + P(B_3) - P(B_1) - P(B_1) - P(B_2) + P(B_1) = P(B_3)$입니다. 왼쪽의 합집합도 $B_3$이므로 맞습니다.
:::

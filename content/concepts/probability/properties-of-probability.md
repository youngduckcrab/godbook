---
title: 확률의 기본 성질
title_en: Basic Properties of Probability
aliases: [확률의 가법성, 여사건의 확률, 합집합의 어림, 확률의 연속성, additivity of probability, complement rule, union bound, continuity of probability]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 이산 확률공간의 확률에 대하여 포함된 사건과의 차와 단조성, 여사건의 확률, 서로소인 사건들의 유한 가법성과 가산 가법성, 두 사건의 합집합과 교집합의 관계, 분할 공식, 합집합의 어림, 증가하는 사건열과 감소하는 사건열에서 확률이 수렴한다는 것, 확률이 1 인 사건의 판정을 증명한다.
requires: [set-operations, function, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sequence, limit-of-sequence, limit-of-sum-and-product, series-and-partial-sums, sum-of-a-series, finite-sum-of-reals, power-of-a-real-number, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sequence-of-sets, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Properties 의 Theorem 1.1 (p.22), Theorem 1.2, Theorem 1.3 (p.23), Corollary 1.1, Theorem 1.4 (p.24); 소절 Infinite Sample Spaces 와 Example 1.13 (p.29); Example 1.11 (p.26); 역사 (p.31); 1.2절 연습문제 10 (p.36), 16 (p.36–37), 18 (p.37), 28 (p.39); 1.1절 Simulation of Discrete Probabilities, Example 1.3 (p.4–5); 7.1절 Sums of Discrete Random Variables, 소절 Convolutions (p.285)
    checked: original
    note: "(1)의 단조성, (2), (3)의 두 사건 꼴은 출처 Theorem 1.1(p.22)의 3, 5, 4 이고 (3)의 N 개의 꼴은 Theorem 1.2(p.23)이며, (4)의 앞 두 등식은 Corollary 1.1 과 Theorem 1.4(p.24), (6)의 (i)은 Theorem 1.3(p.23)이다. (4)의 마지막 부등식과 (7)의 (i)은 1.2절 연습문제 18(p.37)의 (b)와 (a)이다. 출처는 이 정리들을 유한 표본공간에서 진술하고 p.29 에서 'Theorem 1.1 is still true, as are its extensions Theorems 1.2 and 1.4' 라고 가산 무한 표본공간으로 넓힌다. 출처의 증명은 Σ 의 항을 하나씩 세는 설명('every element ω of A ∪ B lies either in A … or in B', 'm(ω) occurs exactly once on each side')이고, 이 항목은 sum-of-nonnegative-terms-over-a-set 의 서로소인 합집합과 조각으로 나누어 더하기로 증명한다. 가산 가법성 (5), 가산판의 분할 공식 (6)의 (ii)와 합집합의 어림 (7)의 (ii), 연속성 (8)은 출처에서 명제로 찾지 못했다(검색어 'countabl', 'additiv', 'continuity', 'increasing sequence', 'decreasing sequence', 'union of' 로 책 전체를 찾았고, 1.2절의 연습문제 1–31 을 처음부터 읽었다). 가장 가까운 것은 1.2절 연습문제 28 의 (c)(p.39)로, 자연수의 집합에 '확률'을 극한 밀도로 주면 모든 양의 정수의 집합의 확률이 각 정수의 확률의 합과 다르다는 것을 보이게 하고 그 정의가 만족스럽지 않다고 적는다. 또 출처 7.1절의 소절 Convolutions(p.285)는 명제로 진술하지 않고 계산에서, 정수 k 마다의 서로소인 사건 (X = k) and (Y = z − k) 의 합집합의 확률을 그 확률들의 급수 Σ_{k=−∞}^{∞} 로 쓴다. 확인 질문 '$P(E) = 0.6$, $P(F) = 0.7$이면 $E$와 $F$가 함께 일어날 확률은 적어도 얼마인가?'는 1.2절 연습문제 10(p.36)과 16(p.36–37)과 같은 발상(두 사건의 확률로 교집합의 확률을 어림)이다. 예시 '주사위 두 번에서 적어도 한 번 6'의 표본공간은 출처 Example 1.11(p.26)의 두 주사위와 같고, 사건 '적어도 한 번 6'은 1.2절 역사(p.31)의 드 메레의 내기 '네 번 굴려 적어도 한 번 6'과 같은 종류이며, 1.1절 Example 1.3(p.4–5)도 같은 내기를 다루고 그 확률을 1 − (5/6)^4 로 적는다. 반례 '감소하는 사건열의 교집합이 공집합이어도 각 사건의 확률은 양수일 수 있다'의 질량 m(n) = (1/2)ⁿ 은 출처 Example 1.13(p.29)의 질량과 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(가산 가법성이 출처에 명제로 없다는 메모를 원문 대조). 자기 검토에서 틀린 출처 메모 3건과 범위가 넓던 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이다. 집합열, 서로소, 증가한다, 감소한다, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$, $\bigcap_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이다. 급수의 수렴과 합의 기호 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series]]의 것이고, $[0, \infty]$의 원소열의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 것이다.

다음이 성립한다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률이고, $E$, $F$는 사건이며, $(A_n)$은 $\Omega$의 집합열(모든 항이 사건)이다. $N$은 $0$ 이상인 정수이다.

1. (차와 단조성) $E \subseteq F$이면 $P(F - E) = P(F) - P(E)$이고 $P(E) \le P(F)$이다.
2. (여사건) $P(\Omega - E) = 1 - P(E)$이다.
3. (유한 가법성) $E \cap F = \emptyset$이면 $P(E \cup F) = P(E) + P(F)$이다. $1 \le n \le N$, $1 \le k \le N$, $n \ne k$인 모든 정수 $n$, $k$에서 $A_n \cap A_k = \emptyset$이면
   $$
   P\Bigl( \bigcup_{n=1}^{N} A_n \Bigr) = \sum_{n=1}^{N} P(A_n)
   $$
   이다.
4. (두 사건)
   $$
   \begin{aligned}
   &P(E) = P(E \cap F) + P(E - F), \\
   &P(E \cup F) \\
   &\quad = P(E) + P(F) - P(E \cap F)
   \end{aligned}
   $$
   이다. 따라서 $P(E \cup F) \le P(E) + P(F)$이고 $P(E \cap F) \ge P(E) + P(F) - 1$이다.
5. (가산 가법성) $(A_n)$이 서로소이면 $n$번째 항이 $P(A_n)$인 수열의 급수는 수렴하고
   $$
   P\Bigl( \bigcup_{n=1}^{\infty} A_n \Bigr) = \sum_{n=1}^{\infty} P(A_n)
   $$
   이다.
6. (분할 공식)
   - (i) $1 \le n \le N$, $1 \le k \le N$, $n \ne k$인 모든 $n$, $k$에서 $A_n \cap A_k = \emptyset$이고 $\bigcup_{n=1}^{N} A_n = \Omega$이면 $P(E) = \sum_{n=1}^{N} P(E \cap A_n)$이다.
   - (ii) $(A_n)$이 서로소이고 $\bigcup_{n=1}^{\infty} A_n = \Omega$이면, $n$번째 항이 $P(E \cap A_n)$인 수열의 급수는 수렴하고 $P(E) = \sum_{n=1}^{\infty} P(E \cap A_n)$이다.
7. (합집합의 어림)
   - (i) $P\bigl( \bigcup_{n=1}^{N} A_n \bigr) \le \sum_{n=1}^{N} P(A_n)$이다.
   - (ii) $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigr) \le \sum_{n=1}^{\infty} P(A_n)$이다. 여기서 오른쪽은 $n$번째 항이 $P(A_n)$인 $[0, \infty]$의 원소열의 합이고 $\infty$일 수 있다. 특히 $n$번째 항이 $P(A_n)$인 수열의 급수가 수렴하면 왼쪽은 그 급수의 합 이하이다.
8. (증가하는 사건열과 감소하는 사건열)
   - (i) $(A_n)$이 증가하면 $n$번째 항이 $P(A_n)$인 수열은 단조증가이고 $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigr)$로 수렴한다.
   - (ii) $(A_n)$이 감소하면 $n$번째 항이 $P(A_n)$인 수열은 단조감소이고 $P\bigl( \bigcap_{n=1}^{\infty} A_n \bigr)$로 수렴한다. 이 교집합은 $\Omega$의 집합열로 본 교집합이다.
9. (확률이 $1$인 사건) $P(E) = 1$인 것은 정확히 모든 $\omega \in \Omega - E$에서 $m(\omega) = 0$일 때이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces. Sequences of sets, disjointness, increasing, decreasing, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$, $\bigcap_{n=1}^{\infty} A_n$ are as in the entry on sequences of sets. Convergence of series and the symbol $\sum_{n=1}^{\infty}$ are as in the entry on the sum of a series, and sums of sequences in $[0, \infty]$ as in the entry on sums in $[0, \infty]$.

The following hold. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $E$, $F$ events, and $(A_n)$ a sequence of subsets of $\Omega$ (all terms events). $N \ge 0$ is an integer.

1. (Differences and monotonicity) If $E \subseteq F$, then $P(F - E) = P(F) - P(E)$ and $P(E) \le P(F)$.
2. (Complements) $P(\Omega - E) = 1 - P(E)$.
3. (Finite additivity) If $E \cap F = \emptyset$, then $P(E \cup F) = P(E) + P(F)$. If $A_n \cap A_k = \emptyset$ for all integers $1 \le n, k \le N$ with $n \ne k$, then
   $$
   P\Bigl( \bigcup_{n=1}^{N} A_n \Bigr) = \sum_{n=1}^{N} P(A_n).
   $$
4. (Two events)
   $$
   \begin{aligned}
   &P(E) = P(E \cap F) + P(E - F), \\
   &P(E \cup F) \\
   &\quad = P(E) + P(F) - P(E \cap F).
   \end{aligned}
   $$
   Hence $P(E \cup F) \le P(E) + P(F)$ and $P(E \cap F) \ge P(E) + P(F) - 1$.
5. (Countable additivity) If $(A_n)$ is pairwise disjoint, then the series of the sequence with $n$-th term $P(A_n)$ converges and
   $$
   P\Bigl( \bigcup_{n=1}^{\infty} A_n \Bigr) = \sum_{n=1}^{\infty} P(A_n).
   $$
6. (Partition formulas)
   - (i) If $A_n \cap A_k = \emptyset$ for all $1 \le n, k \le N$ with $n \ne k$ and $\bigcup_{n=1}^{N} A_n = \Omega$, then $P(E) = \sum_{n=1}^{N} P(E \cap A_n)$.
   - (ii) If $(A_n)$ is pairwise disjoint and $\bigcup_{n=1}^{\infty} A_n = \Omega$, then the series of the sequence with $n$-th term $P(E \cap A_n)$ converges and $P(E) = \sum_{n=1}^{\infty} P(E \cap A_n)$.
7. (Union bounds)
   - (i) $P\bigl( \bigcup_{n=1}^{N} A_n \bigr) \le \sum_{n=1}^{N} P(A_n)$.
   - (ii) $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigr) \le \sum_{n=1}^{\infty} P(A_n)$, where the right side is the sum of the sequence in $[0, \infty]$ with $n$-th term $P(A_n)$ and may be $\infty$. In particular, if the series of the sequence with $n$-th term $P(A_n)$ converges, the left side is at most the sum of that series.
8. (Increasing and decreasing sequences of events)
   - (i) If $(A_n)$ is increasing, then the sequence with $n$-th term $P(A_n)$ is increasing and converges to $P\bigl( \bigcup_{n=1}^{\infty} A_n \bigr)$.
   - (ii) If $(A_n)$ is decreasing, then the sequence with $n$-th term $P(A_n)$ is decreasing and converges to $P\bigl( \bigcap_{n=1}^{\infty} A_n \bigr)$, the intersection taken for $(A_n)$ as a sequence of subsets of $\Omega$.
9. (Events of probability one) $P(E) = 1$ exactly when $m(\omega) = 0$ for all $\omega \in \Omega - E$.
:::

## 직관

확률은 사건에 든 결과의 질량을 모두 더한 것이므로, 질량을 더하는 일의 성질이 그대로 확률의 성질이 됩니다. 겹치지 않는 두 사건을 합치면 질량이 그대로 더해지고((3)), 사건 밖의 질량은 전체 $1$에서 사건의 질량을 뺀 것입니다((2)). 겹치는 두 사건을 더하면 겹친 부분의 질량이 두 번 세어지므로 한 번 빼야 합니다((4)).

물을 여러 컵에 나누어 붓는 일에 견줄 수 있습니다. 컵들이 서로 다른 물을 담고 있으면(사건이 서로소이면) 컵에 든 물의 양을 모두 더한 것이 전체 양이고, 컵이 끝없이 많아도 그렇습니다((5)). 같은 물을 두 컵이 나누어 가질 수 있다면, 컵마다 잰 양의 합은 전체 양보다 클 수 있습니다((7)). 이 비유에서 컵의 물은 사건의 결과들에 붙인 질량의 합에 해당합니다.

사건이 점점 커지는 열에서는 확률도 점점 커져 합집합의 확률에 다가가고, 점점 작아지는 열에서는 교집합의 확률에 다가갑니다((8)). 이 성질은 가산 가법성에서 나옵니다. 증가하는 열을 "새로 더해진 부분"들의 서로소인 열로 바꾸면, $A_N$의 확률은 그 열의 처음 $N$개의 확률의 합, 곧 급수의 부분합이 됩니다.

## 증명

:::idea
모든 확률은 질량의 합이므로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 서로소인 합집합과 조각으로 나누어 더하기를 쓴다. 가산 가법성은 결과마다 그것이 든 사건의 번호를 정해 주는 함수로 조각을 나누고, 연속성은 가산 가법성과 급수의 부분합으로 얻는다.
:::

:::hint
$E \subseteq F$이면 $F$는 서로소인 $E$와 $F - E$의 합집합이다. 확률은 모두 실수이므로 이 등식에서 뺄셈을 할 수 있다.
:::

:::hint
$(A_n)$이 서로소이면 합집합의 원소 $\omega$마다 $\omega \in A_n$인 $n$이 하나뿐이다. 이 $n$을 $\omega$에서의 값으로 하는 함수로 합집합을 조각 $A_n$들로 나눈다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (6)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (1)"처럼, [[sequence-of-sets|집합열 항목]]의 번호를 "집합열의 (3)"처럼 쓴다. 확률공간의 (1)에 의해 모든 확률은 $0$ 이상 $1$ 이하의 실수이고, 실수인 $[0, \infty]$의 원소의 덧셈은 실수의 덧셈이다([[extended-nonnegative-reals]]의 덧셈의 정의). 사건 $G$의 확률은 $m$의 $G$로의 제한의 합이다.

**3의 증명.** $E \cap F = \emptyset$이면 음 아닌 합의 (6)에 의해 $P(E \cup F) = P(E) + P(F)$이다. 둘째 문장은 $N$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)이다. $N = 0$이면 집합열의 (3)에 의해 $\bigcup_{n=1}^{0} A_n = \emptyset$이므로 왼쪽은 확률공간의 (1)에 의해 $0$이고 오른쪽은 빈 합 $0$이다. $N + 1$개의 항이 가정을 만족하면 처음 $N$개도 만족하므로 귀납 가정을 쓸 수 있다. 집합열의 (1)에 의해 $\omega \in \bigcup_{n=1}^{N} A_n$이면 $\omega \in A_n$인 $n \le N$이 있고 $A_n \cap A_{N+1} = \emptyset$이므로 $\omega \notin A_{N+1}$이다. 곧 $\bigcup_{n=1}^{N} A_n$과 $A_{N+1}$은 서로소이다. 집합열의 (3), 첫째 문장, 귀납 가정, [[finite-sum-of-reals]]의 (3)에 의해
$$
\begin{aligned}
&P\Bigl( \bigcup_{n=1}^{N+1} A_n \Bigr) \\
&\quad = P\Bigl( \bigcup_{n=1}^{N} A_n \Bigr) + P(A_{N+1}) \\
&\quad = \sum_{n=1}^{N} P(A_n) + P(A_{N+1}) \\
&\quad = \sum_{n=1}^{N+1} P(A_n)
\end{aligned}
$$
이다. 여기서 $\sum_{n=1}^{N} P(A_n)$은 $n$번째 항이 $P(A_n)$인 수열([[sequence]]의 (1))의 유한 합이다.

**1의 증명.** $E \subseteq F$이면 [[set-operations|집합의 연산]]의 정의에 의해 $E$와 $F - E$는 서로소이고 합집합이 $F$이므로 (3)에 의해 $P(F) = P(E) + P(F - E)$이다. 세 수가 실수이므로 $P(F - E) = P(F) - P(E)$이고, $0 \le P(F - E)$이므로 [[order-properties-of-reals|순서의 성질]]의 (3)의 (i)에 의해 $P(E) \le P(F)$이다.

**2의 증명.** (1)을 $F = \Omega$에 쓰고 $P(\Omega) = 1$(확률공간의 (1))을 넣는다.

**4의 증명.** $E \cap F$와 $E - F$는 서로소이고 합집합이 $E$이므로 (3)에 의해 첫 등식이 나온다. $F$와 $E - F$는 서로소이고 합집합이 $E \cup F$이므로 (3)과 첫 등식에 의해 $P(E \cup F) = P(F) + P(E - F) = P(F) + P(E) - P(E \cap F)$이다. $0 \le P(E \cap F)$이므로 $P(E \cup F) \le P(E) + P(F)$이다. $P(E \cup F) \le 1$(확률공간의 (1))을 둘째 등식에 넣으면 $P(E) + P(F) - P(E \cap F) \le 1$이고, 옮겨 쓰면 마지막 부등식이 나온다.

**5의 증명.** $U = \bigcup_{n=1}^{\infty} A_n$이라 하자. $\omega \in U$이면 집합열의 (1)에 의해 $\omega \in A_n$인 자연수 $n$이 있고, $(A_n)$이 서로소이므로 그런 $n$은 하나뿐이다. 그 $n$을 $\omega$에서의 값으로 하는 함수 $p : U \to \mathbb{N}$을 정한다(값이 하나로 정해지므로 고르는 일이 없다). 자연수 $n$에서 $\{\omega \in U : p(\omega) = n\} = A_n$이다: $\omega \in A_n$이면 $\omega \in U$이고 유일성에 의해 $p(\omega) = n$이며, 거꾸로 $p(\omega) = n$이면 $p$의 정의에 의해 $\omega \in A_n$이다. 음 아닌 합의 (8)을 $I = \mathbb{N}$, 이 $p$에 쓰면
$$
P(U) = \sum_{n \in \mathbb{N}} \sum_{\omega \in A_n} m(\omega) = \sum_{n \in \mathbb{N}} P(A_n)
$$
이다. 모든 $P(A_n)$은 $0$ 이상인 실수이고 $P(U)$는 실수이므로, 음 아닌 합의 (10)의 (ii)에 의해 $n$번째 항이 $P(A_n)$인 수열의 급수는 수렴하고 그 합이 $P(U)$이다.

**6의 증명.** 집합열의 (5)에 의해 $E \cap \bigcup_{n \in T} A_n = \bigcup_{n \in T} (E \cap A_n)$이다($T = \{1, \dots, N\}$ 또는 $\mathbb{N}$). 가정에 의해 왼쪽은 $E \cap \Omega = E$이다. $n$번째 항이 $E \cap A_n$인 집합열은 $E \cap A_n \subseteq A_n$이므로 같은 범위에서 서로소이다. (i)은 (3), (ii)는 (5)를 이 집합열에 쓴 것이다.

**7의 증명.** (i) $N$에 대한 귀납법이다. $N = 0$이면 양쪽이 $0$이다. $N$에서 성립하면 집합열의 (3), (4)의 셋째 문장, 귀납 가정, [[order-properties-of-reals|순서의 성질]]의 (2)의 (i), [[finite-sum-of-reals]]의 (3)에 의해
$$
\begin{aligned}
&P\Bigl( \bigcup_{n=1}^{N+1} A_n \Bigr) \\
&\quad \le P\Bigl( \bigcup_{n=1}^{N} A_n \Bigr) + P(A_{N+1}) \\
&\quad \le \sum_{n=1}^{N+1} P(A_n)
\end{aligned}
$$
이다.

(ii) 집합열의 (7)의 집합열 $(E_n)$, 곧 $n$번째 항이 $A_n - \bigcup_{i=1}^{n-1} A_i$인 집합열은 서로소이고 $E_n \subseteq A_n$이며 $\bigcup_{n=1}^{\infty} E_n = \bigcup_{n=1}^{\infty} A_n$이다. (5)에 의해 $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr)$은 $n$번째 항이 $P(E_n)$인 수열의 급수의 합이고, [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (3)의 (i)에 의해 그것은 $n$번째 항이 $P(E_n)$인 $[0, \infty]$의 원소열의 합이다. (1)에 의해 $P(E_n) \le P(A_n)$이므로 같은 항목의 (5)의 비교에 의해 이 합은 $\sum_{n=1}^{\infty} P(A_n)$ 이하이다. 마지막 문장은 같은 항목의 (3)의 (i)에 의해 급수가 수렴할 때 두 합이 같기 때문이다.

**8의 증명.** (i) 단조증가는 (1)이다. $(E_n)$을 (7)의 (ii)의 증명의 집합열이라 하자. 그것은 서로소이고, 집합열의 (7)의 (iii)과 (6)에 의해 모든 자연수 $N$에서 $\bigcup_{n=1}^{N} E_n = \bigcup_{n=1}^{N} A_n = A_N$이며 $\bigcup_{n=1}^{\infty} E_n = \bigcup_{n=1}^{\infty} A_n$이다. (3)에 의해 $P(A_N) = \sum_{n=1}^{N} P(E_n)$이므로, $(P(A_N))$은 $n$번째 항이 $P(E_n)$인 수열의 부분합 수열이다. (5)에 의해 이 급수는 수렴하고 합이 $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr)$이므로, [[sum-of-a-series]]의 (1)에 의해 부분합 수열 $(P(A_N))$은 그 수로 수렴한다.

(ii) $(A_n)$이 감소하면 $n$번째 항이 $\Omega - A_n$인 집합열은 증가한다($A_{n+1} \subseteq A_n$이면 $\Omega - A_n \subseteq \Omega - A_{n+1}$). (2)와 (1)에 의해 $P(A_{n+1}) \le P(A_n)$이다. (i)에 의해 $(P(\Omega - A_n))$은 $P\bigl(\bigcup_{n=1}^{\infty} (\Omega - A_n)\bigr)$로 수렴하고, 집합열의 (4)(드 모르간)에 의해 이 합집합은 $\Omega - \bigcap_{n=1}^{\infty} A_n$이다. (2)에 의해 $P(A_n) = 1 - P(\Omega - A_n)$이므로 [[limit-of-sum-and-product]]의 (5)(상수배와 상수 더하기)에 의해 $(P(A_n))$은 $1 - P\bigl(\Omega - \bigcap_{n=1}^{\infty} A_n\bigr)$로 수렴하고, (2)에 의해 이것은 $P\bigl(\bigcap_{n=1}^{\infty} A_n\bigr)$이다.

**9의 증명.** (2)에 의해 $P(E) = 1$인 것은 정확히 $P(\Omega - E) = 0$일 때이고, 확률공간의 (2)에 의해 그것은 정확히 모든 $\omega \in \Omega - E$에서 $m(\omega) = 0$일 때이다.
:::

## 예시와 반례

:::example[주사위 두 번에서 적어도 한 번 6]
$D = \{1, \dots, 6\}$, $\Omega = D \times D$이고 $m$이 모든 값에서 $1/36$인 이산 확률공간을 생각합니다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $\Omega$는 원소가 $36$개이고, 유한집합 위의 합의 (4)의 (iv)와 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 합이 $1$인 확률 질량 함수입니다). $E = \{6\} \times D$(첫째 성분이 $6$), $F = D \times \{6\}$(둘째 성분이 $6$)라 하면 유한집합 위의 합의 (7)에 의해 둘 다 원소가 $6$개이고 그 (4)의 (iv)에 의해 $P(E) = P(F) = 6/36$이며, $E \cap F = \{(6, 6)\}$이므로 $P(E \cap F) = 1/36$입니다. (4)에 의해 적어도 한 번 6 이 나올 확률은
$$
P(E \cup F) = \frac{6}{36} + \frac{6}{36} - \frac{1}{36} = \frac{11}{36}
$$
이고, (2)에 의해 한 번도 나오지 않을 확률은 $25/36$입니다.
:::

:::counterexample[서로소가 아니면 확률의 합이 합집합의 확률보다 클 수 있다]
위의 예에서 $P(E) + P(F) = 12/36$이지만 $P(E \cup F) = 11/36$입니다. 두 사건에 함께 든 결과 $(6, 6)$의 질량이 두 번 더해졌기 때문입니다. 그래서 (3)의 가법성은 서로소일 때만 말하고, 서로소가 아닐 때는 (7)의 어림만 성립합니다. 겹친 결과의 질량이 $0$이면 같을 수도 있습니다.
:::

:::counterexample[감소하는 사건열의 교집합이 공집합이어도 각 사건의 확률은 양수일 수 있다]
$\Omega = \mathbb{N}$, $m(n) = (1/2)^n$이라 합니다([[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)와 [[sum-of-a-series]]의 (6)의 (iii)에 의해 합이 $1$). $A_k = \{n \in \mathbb{N} : k \le n\}$은 감소하고 교집합은 공집합입니다. 그러나 $P(A_k)$는 집합 위의 0 이상인 항의 합의 (10)의 (i), [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (7)의 (iii)(첨자열 $j + k - 1$)과 (3)의 (iii), [[sum-of-a-series]]의 (6)의 (iii)에 의해 $\sum_{n=k}^{\infty} (1/2)^n = (1/2)^k / (1 - 1/2) = (1/2)^{k-1}$이고, 모든 $k$에서 양수입니다. (8)의 (ii)가 말하는 대로 이 값들은 $P(\emptyset) = 0$으로 수렴할 뿐, 어느 $k$에서도 $0$이 되지 않습니다.
:::

## 확인 질문

:::check[$P(E) = 0.6$, $P(F) = 0.7$이면 $E$와 $F$가 함께 일어날 확률은 적어도 얼마인가?]
$0.3$입니다. (4)의 마지막 부등식에 의해 $P(E \cap F) \ge 0.6 + 0.7 - 1 = 0.3$입니다. 이 값은 이를 수 있습니다: $\Omega = \{1, 2, 3\}$, $m(1) = 0.3$, $m(2) = 0.3$, $m(3) = 0.4$, $E = \{1, 2\}$, $F = \{2, 3\}$이면 $P(E) = 0.6$, $P(F) = 0.7$, $P(E \cap F) = m(2) = 0.3$입니다.
:::

:::check[$(A_n)$이 증가하면 $P(A_n) < P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr)$이 모든 $n$에서 성립하는가?]
그렇지 않을 수 있습니다. 모든 $n$에서 $A_n = \Omega$이면 $(A_n)$은 증가하고 모든 확률이 $1$로 같습니다. (8)의 (i)과 (1)이 말하는 것은 $P(A_n) \le P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr)$와 수렴뿐입니다.
:::

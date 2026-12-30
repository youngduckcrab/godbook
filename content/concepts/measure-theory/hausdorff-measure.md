---
title: 하우스도르프 측도
title_en: Hausdorff Measure
aliases: [s차원 하우스도르프 측도, s-지름값, δ-덮개열, Hausdorff measure, s-dimensional Hausdorff measure, delta-cover]
kind: definition
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "거리공간의 집합을 지름이 작은 집합들의 열로 덮고 지름의 s제곱을 더해 하한을 잡은 뒤, 덮개를 끝없이 잘게 하여 얻는 값을 s차원 하우스도르프 측도라 한다. 지수를 키우면 값이 무한대에서 0 으로 한 번에 바뀐다는 것, 지수 0 에서는 원소의 개수가 된다는 것, 값이 0 인지는 덮개의 크기를 묻지 않고 판정할 수 있다는 것을 보인다."
requires: [set, subset, function, number-of-elements-is-unique, finite-set, adding-or-removing-an-element, well-ordering-principle, subset-of-finite-set, image-of-finite-set, sum-over-a-finite-set, order-properties-of-reals, real-power, geometric-sequence-limit, maximum-of-finite-set, countably-infinite-set, rationals-are-countable, metric-space, metric-space-examples, compact-metric-closed-and-bounded, diameter, closed-set, interior-and-closure, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals]
sources:
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.1절의 정의 문단과 Definition 4, Remark 2 (p.15); 3.2절 Proposition 4 와 그 증명 (p.18–19); 3.3절 Proposition 7 i) (p.20–21)"
    checked: original
    note: "출처는 지름이 ε 이하인 집합들로 된 가산 덮개 전체에서 지름의 s제곱의 합의 하한 H^s_ε(A) 를 잡고 ε → 0 의 극한을 H^s(A) 로 정하며, 덮는 집합의 지름은 ε 이하이고 정규화 상수를 곱하지 않는다. 이 항목도 같다. 출처는 정의 앞에서 s > 0 이라 두고 Proposition 4 i)에서 H^0 을 쓴다. 이 항목은 덮개를 집합열로 두고, 공집합인 항과 s = 0 인 경우의 값을 지름값으로 정했다. (2)의 (i)은 출처 Remark 2, (4)의 (ii)는 Proposition 7 i), (5)는 Proposition 4 i)의 내용이다. 출처의 극한은 이 항목의 상한과 같고((2)), 출처도 Remark 2 에서 그렇게 적는다. 예시 '단위 구간을 고르게 덮기'의 s = 1 인 계산은 Proposition 4 ii)의 증명의 앞부분과 같다."
  - ref: semmes-hausdorff-measure
    loc: "2절 (2.4) 앞의 s = 0 의 약속 (p.5), 3절 (3.1)–(3.4) (p.5–6), 7절 (7.5) 아래 문단 (p.8), 10절 (10.7) 아래 문단과 (10.9) 아래 문단 (p.11–12), 11절 (11.1)–(11.16) (p.12–14)"
    checked: original
    note: "출처는 공집합이면 (diam E)^0 = 0, 공집합이 아니고 유계이면 (diam E)^0 = 1 로 약속하고(p.5), 이 항목의 지름값의 약속은 이것과 같다. 출처는 10절에서 지름이 δ 보다 작은 집합으로 덮고 이 항목은 δ 이하인 집합으로 덮는다. δ 에 관한 상한을 잡으면 같은 값이 된다. (3)은 출처 (11.5), (4)는 (11.16)과 그 아래 문단, (5)는 11절에서 H^0 이 셈측도와 같다고 적은 문장, (6)의 (iii)은 3절, 7절, 10절에서 닫힌집합 덮개로 줄여도 같다고 적은 것, (7)은 10절에서 한 δ 에서 0 이면 모든 δ 에서 0 이라고 적은 것과 (11.11)에 해당한다."
  - ref: michelucci-hausdorff-examples
    loc: "Definition 2.2 (p.3), Definition 2.3, Lemma 2.3 의 1 (p.4), Definition A.1 (p.13–14)"
    checked: original
    note: "Definition 2.2 와 2.3 은 ℝⁿ 의 집합을 지름이 δ 이하인 집합들로 덮어 합의 하한을 잡고 δ → 0 의 극한으로 측도를 정한다. 이 항목의 정의와 같은 방법이다. Lemma 2.3 의 1 은 (4)의 (ii)와 (iii)이고 증명은 적지 않는다. Definition A.1 은 지름의 절반의 s제곱에 상수 α(s)를 곱해 더하는 정의이고, 이 항목은 그런 상수를 곱하지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간과 그 예(보통 거리, 이산 거리, 부분공간 거리)는 [[metric-space]], [[metric-space-examples]]의 것이고, 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이며, 지름 $\operatorname{diam}$은 [[diameter]]의 것이다. 공집합은 유계이고, 지름은 공집합이 아닌 유계 집합에만 정해져 있다. $[0, \infty]$와 그 순서, 곱셈, 상한과 하한은 [[extended-nonnegative-reals]]의 것이고, 원소열의 합 $\sum_{i=1}^{\infty}$는 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 집합열은 [[sequence-of-sets|집합열]]의 것이고, 양수의 실수 거듭제곱은 [[real-power]]의 것이다. 아래에서 $(X, d)$는 거리공간이고, $E$, $F$는 $X$의 부분집합이며, $s$, $t$는 $0$ 이상인 실수, $\delta$는 양의 실수이다.

**지름값.** $U$가 $X$의 유계 부분집합일 때 실수 $\operatorname{dm}_s(U)$를 다음과 같이 정하고, 이것을 $U$의 **$s$-지름값**($s$-diameter value)이라 한다.

- $U = \emptyset$이면 $\operatorname{dm}_s(U) = 0$이다.
- $U \ne \emptyset$이고 $s = 0$이면 $\operatorname{dm}_s(U) = 1$이다.
- $U \ne \emptyset$이고 $0 < s$이며 $\operatorname{diam} U = 0$이면 $\operatorname{dm}_s(U) = 0$이다.
- $U \ne \emptyset$이고 $0 < s$이며 $0 < \operatorname{diam} U$이면 $\operatorname{dm}_s(U) = (\operatorname{diam} U)^s$이다.

실수 거듭제곱은 밑이 양수일 때만 정해져 있으므로 나머지 경우를 따로 정한 것이다.

**δ-덮개열.** $X$의 집합열 $(U_i)$가 $E$의 **$\delta$-덮개열**($\delta$-cover)인 것은 정확히 $E \subseteq \bigcup_{i=1}^{\infty} U_i$이고, 모든 자연수 $i$에서 $U_i$가 유계이며 $U_i \ne \emptyset$이면 $\operatorname{diam} U_i \le \delta$일 때이다. 공집합인 항이 있어도 된다. 그래서 유한 개의 집합 $U_1, \dots, U_N$으로 덮는 것은 $N < i$인 $i$에서 $U_i = \emptyset$으로 둔 $\delta$-덮개열로 보고, 이때 지름값의 합은 $\sum_{i=1}^{N} \operatorname{dm}_s(U_i)$이다.

**하우스도르프 측도.** $E$의 모든 $\delta$-덮개열 $(U_i)$에 대한 합 $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i)$ 전체의 집합의 $[0, \infty]$에서의 하한을
$$
\begin{aligned}
&\mathscr{H}^s_\delta(E) = \inf \Bigl\{ \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) : \\
&\quad (U_i)\text{는 } E\text{의 } \delta\text{-덮개열} \Bigr\}
\end{aligned}
$$
로 쓰고,
$$
\begin{aligned}
&\mathscr{H}^s(E) = \sup\{\mathscr{H}^s_\delta(E) : \\
&\quad \delta \in \mathbb{R},\ 0 < \delta\}
\end{aligned}
$$
를 $E$의 **$s$차원 하우스도르프 측도**($s$-dimensional Hausdorff measure)라 한다. 둘 다 $[0, \infty]$의 원소이다. $\delta$-덮개열이 하나도 없으면 $\inf \emptyset = \infty$이므로 $\mathscr{H}^s_\delta(E) = \infty$이다. 앞에 상수를 곱해 부피와 맞추는 책도 있으나 이 강의는 곱하지 않는다.

다음이 성립한다.

1. (지름값의 성질) $U$, $V$가 $X$의 유계 부분집합이라 하자.
   - (i) $0 \le \operatorname{dm}_s(U)$이다. $\operatorname{dm}_s(U) = 0$인 것은 정확히 $U = \emptyset$이거나, $0 < s$이고 $U$가 한 점 집합일 때이다.
   - (ii) $V \subseteq U$이면 $\operatorname{dm}_s(V) \le \operatorname{dm}_s(U)$이다. 또 $\overline{U}$는 유계이고 $\operatorname{dm}_s(\overline{U}) = \operatorname{dm}_s(U)$이다.
   - (iii) $U \ne \emptyset$이고 양의 실수 $c$가 $\operatorname{diam} U \le c$를 만족하면 $\operatorname{dm}_s(U) \le c^s$이다.
   - (iv) $s < t$이고, $U = \emptyset$이거나 $\operatorname{diam} U \le \delta$이면 $\operatorname{dm}_t(U) \le \delta^{t-s} \operatorname{dm}_s(U)$이다.
   - (v) $0 < s$이고 $U \ne \emptyset$이며 양의 실수 $\varepsilon$에 대하여 $\operatorname{dm}_s(U) < \varepsilon$이면 $\operatorname{diam} U < \varepsilon^{1/s}$이다.
2. (눈금 $\delta$)
   - (i) $0 < \delta \le \delta'$이면 $\mathscr{H}^s_{\delta'}(E) \le \mathscr{H}^s_\delta(E) \le \mathscr{H}^s(E)$이다.
   - (ii) $k$번째 항이 $\mathscr{H}^s_{(1/2)^k}(E)$인 원소열은 단조증가이고 그 극한은 $\mathscr{H}^s(E)$이다.
   - (iii) $\delta_0$이 양의 실수이고 $a \in [0, \infty]$라 하자. $0 < \delta \le \delta_0$인 모든 $\delta$에서 $\mathscr{H}^s_\delta(E) \le a$이면 $\mathscr{H}^s(E) \le a$이다.
3. (단조성과 공집합) $E \subseteq F$이면 $\mathscr{H}^s_\delta(E) \le \mathscr{H}^s_\delta(F)$이고 $\mathscr{H}^s(E) \le \mathscr{H}^s(F)$이다. 또 $\mathscr{H}^s_\delta(\emptyset) = \mathscr{H}^s(\emptyset) = 0$이다.
4. (지수의 비교) $s < t$라 하자.
   - (i) $\mathscr{H}^t_\delta(E) \le \delta^{t-s} \mathscr{H}^s_\delta(E)$이다.
   - (ii) $\mathscr{H}^s(E) < \infty$이면 $\mathscr{H}^t(E) = 0$이다.
   - (iii) $0 < \mathscr{H}^t(E)$이면 $\mathscr{H}^s(E) = \infty$이다.
5. (지수 $0$) $E$가 유한집합이면 $\mathscr{H}^0(E) = |E|$이고, $E$가 무한집합이면 $\mathscr{H}^0(E) = \infty$이다.
6. (덮는 집합을 제한하기)
   - (i) 모든 항이 $E$의 부분집합인 $\delta$-덮개열만으로 하한을 잡아도 $\mathscr{H}^s_\delta(E)$이다.
   - (ii) $E \subseteq Y \subseteq X$이고 $Y$에 부분공간 거리를 주면, $E$를 $Y$의 부분집합으로 보고 정한 $\mathscr{H}^s_\delta(E)$와 $\mathscr{H}^s(E)$는 $X$의 부분집합으로 보고 정한 것과 같다.
   - (iii) 모든 항이 $X$의 닫힌집합인 $\delta$-덮개열만으로 하한을 잡아도 $\mathscr{H}^s_\delta(E)$이다.
7. (값이 $0$인 집합) 다음 셋은 서로 같은 말이다.
   - (a) $\mathscr{H}^s(E) = 0$이다.
   - (b) 모든 양의 실수 $\varepsilon$에 대하여, 모든 항이 유계이고 $E \subseteq \bigcup_{i=1}^{\infty} U_i$이며 $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) < \varepsilon$인 $X$의 집합열 $(U_i)$가 있다.
   - (c) $\mathscr{H}^s_\delta(E) = 0$인 양의 실수 $\delta$가 있다.
8. (덮개열이 없는 경우) $d$가 $X$ 위의 이산 거리이고 $E$가 가산이 아니면, $0$ 이상인 모든 실수 $s$에서 $\mathscr{H}^s(E) = \infty$이다.
:::

:::english
Metric spaces and their examples (the standard metric, the discrete metric, subspace metrics) are as in the entries on metric spaces and their examples, bounded sets are as in the entry on boundedness and compactness in metric spaces, and the diameter $\operatorname{diam}$ is as in the entry on diameters. The empty set is bounded, and the diameter is defined only for nonempty bounded sets. The set $[0, \infty]$ with its order, multiplication, suprema and infima is as in the entry on extended nonnegative real numbers, and the sum $\sum_{i=1}^{\infty}$ of a sequence of its elements is as in the entry on sums in $[0, \infty]$. Sequences of sets are as in the entry on sequences of sets, and real powers of positive numbers are as in the entry on real powers. Below, $(X, d)$ is a metric space, $E$ and $F$ are subsets of $X$, $s$ and $t$ are real numbers $\ge 0$, and $\delta$ is a positive real number.

**Diameter values.** For a bounded subset $U$ of $X$ we define a real number $\operatorname{dm}_s(U)$, called the **$s$-diameter value** of $U$, as follows.

- If $U = \emptyset$, then $\operatorname{dm}_s(U) = 0$.
- If $U \ne \emptyset$ and $s = 0$, then $\operatorname{dm}_s(U) = 1$.
- If $U \ne \emptyset$, $0 < s$ and $\operatorname{diam} U = 0$, then $\operatorname{dm}_s(U) = 0$.
- If $U \ne \emptyset$, $0 < s$ and $0 < \operatorname{diam} U$, then $\operatorname{dm}_s(U) = (\operatorname{diam} U)^s$.

Real powers are defined only for positive bases, which is why the remaining cases are listed separately.

**δ-covers.** A sequence $(U_i)$ of subsets of $X$ is a **$\delta$-cover** of $E$ exactly when $E \subseteq \bigcup_{i=1}^{\infty} U_i$ and, for every natural number $i$, the set $U_i$ is bounded and $\operatorname{diam} U_i \le \delta$ if $U_i \ne \emptyset$. Empty terms are allowed. A covering by finitely many sets $U_1, \dots, U_N$ is therefore regarded as the $\delta$-cover with $U_i = \emptyset$ for $N < i$, and its sum of diameter values is $\sum_{i=1}^{N} \operatorname{dm}_s(U_i)$.

**Hausdorff measure.** The infimum in $[0, \infty]$ of the set of all sums $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i)$ over the $\delta$-covers $(U_i)$ of $E$ is written
$$
\begin{aligned}
&\mathscr{H}^s_\delta(E) = \inf \Bigl\{ \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) : \\
&\quad (U_i)\text{ is a } \delta\text{-cover of } E \Bigr\},
\end{aligned}
$$
and
$$
\begin{aligned}
&\mathscr{H}^s(E) = \sup\{\mathscr{H}^s_\delta(E) : \\
&\quad \delta \in \mathbb{R},\ 0 < \delta\}
\end{aligned}
$$
is called the **$s$-dimensional Hausdorff measure** of $E$. Both are elements of $[0, \infty]$. If there is no $\delta$-cover at all, then $\mathscr{H}^s_\delta(E) = \infty$ because $\inf \emptyset = \infty$. Some books multiply by a constant to match volume; this course does not.

The following hold.

1. (Properties of diameter values) Let $U$ and $V$ be bounded subsets of $X$.
   - (i) $0 \le \operatorname{dm}_s(U)$. Moreover $\operatorname{dm}_s(U) = 0$ exactly when $U = \emptyset$, or $0 < s$ and $U$ is a one-point set.
   - (ii) If $V \subseteq U$, then $\operatorname{dm}_s(V) \le \operatorname{dm}_s(U)$. Also $\overline{U}$ is bounded and $\operatorname{dm}_s(\overline{U}) = \operatorname{dm}_s(U)$.
   - (iii) If $U \ne \emptyset$ and a positive real number $c$ satisfies $\operatorname{diam} U \le c$, then $\operatorname{dm}_s(U) \le c^s$.
   - (iv) If $s < t$, and $U = \emptyset$ or $\operatorname{diam} U \le \delta$, then $\operatorname{dm}_t(U) \le \delta^{t-s} \operatorname{dm}_s(U)$.
   - (v) If $0 < s$, $U \ne \emptyset$ and $\operatorname{dm}_s(U) < \varepsilon$ for a positive real number $\varepsilon$, then $\operatorname{diam} U < \varepsilon^{1/s}$.
2. (The scale $\delta$)
   - (i) If $0 < \delta \le \delta'$, then $\mathscr{H}^s_{\delta'}(E) \le \mathscr{H}^s_\delta(E) \le \mathscr{H}^s(E)$.
   - (ii) The sequence whose $k$th term is $\mathscr{H}^s_{(1/2)^k}(E)$ is increasing, and its limit is $\mathscr{H}^s(E)$.
   - (iii) Let $\delta_0$ be a positive real number and $a \in [0, \infty]$. If $\mathscr{H}^s_\delta(E) \le a$ for every $\delta$ with $0 < \delta \le \delta_0$, then $\mathscr{H}^s(E) \le a$.
3. (Monotonicity and the empty set) If $E \subseteq F$, then $\mathscr{H}^s_\delta(E) \le \mathscr{H}^s_\delta(F)$ and $\mathscr{H}^s(E) \le \mathscr{H}^s(F)$. Also $\mathscr{H}^s_\delta(\emptyset) = \mathscr{H}^s(\emptyset) = 0$.
4. (Comparing exponents) Let $s < t$.
   - (i) $\mathscr{H}^t_\delta(E) \le \delta^{t-s} \mathscr{H}^s_\delta(E)$.
   - (ii) If $\mathscr{H}^s(E) < \infty$, then $\mathscr{H}^t(E) = 0$.
   - (iii) If $0 < \mathscr{H}^t(E)$, then $\mathscr{H}^s(E) = \infty$.
5. (Exponent $0$) If $E$ is finite, then $\mathscr{H}^0(E) = |E|$; if $E$ is infinite, then $\mathscr{H}^0(E) = \infty$.
6. (Restricting the covering sets)
   - (i) Taking the infimum only over $\delta$-covers all of whose terms are subsets of $E$ still gives $\mathscr{H}^s_\delta(E)$.
   - (ii) If $E \subseteq Y \subseteq X$ and $Y$ carries the subspace metric, then $\mathscr{H}^s_\delta(E)$ and $\mathscr{H}^s(E)$ computed with $E$ as a subset of $Y$ equal those computed with $E$ as a subset of $X$.
   - (iii) Taking the infimum only over $\delta$-covers all of whose terms are closed sets of $X$ still gives $\mathscr{H}^s_\delta(E)$.
7. (Sets of value $0$) The following are equivalent.
   - (a) $\mathscr{H}^s(E) = 0$.
   - (b) For every positive real number $\varepsilon$ there is a sequence $(U_i)$ of bounded subsets of $X$ with $E \subseteq \bigcup_{i=1}^{\infty} U_i$ and $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) < \varepsilon$.
   - (c) There is a positive real number $\delta$ with $\mathscr{H}^s_\delta(E) = 0$.
8. (When there is no cover) If $d$ is the discrete metric on $X$ and $E$ is not countable, then $\mathscr{H}^s(E) = \infty$ for every real number $s \ge 0$.
:::

## 직관

구부러진 철사의 길이를 잰다고 생각해 봅시다. 철사를 작은 원판으로 차례차례 덮고 원판의 지름을 모두 더하면 길이와 비슷한 값이 나옵니다. 넓이를 재고 싶으면 지름의 제곱을 더하면 됩니다. 하우스도르프 측도는 이 지수를 $1$이나 $2$로 못 박지 않고 $0$ 이상인 아무 실수 $s$로 둔 것입니다. 덮는 방법은 많으므로 가장 아끼는 쪽, 곧 하한을 잡습니다.

왜 $\delta$를 두고 상한까지 잡을까요? 큰 집합 하나로 한꺼번에 덮으면 집합의 잔 모양을 보지 못합니다. 지름이 $\delta$ 이하인 것만 쓰게 하면 덮개가 모양을 따라가야 하고, $\delta$를 줄일수록 쓸 수 있는 덮개가 줄어 하한은 커지거나 그대로입니다((2)). 그 끝의 값이 $\mathscr{H}^s(E)$입니다.

지수 $s$를 바꾸면 값이 극단적으로 변합니다. 지름이 작은 집합에서 지수를 조금 키우면 지름값이 $\delta$의 양의 거듭제곱을 곱한 것 이하로 줄어듭니다((1)의 (iv)). 덮개를 잘게 할수록 이 비율이 $0$으로 가므로, 어떤 지수에서 값이 유한하면 그보다 큰 지수에서는 모두 $0$이고, 어떤 지수에서 값이 양수이면 그보다 작은 지수에서는 모두 $\infty$입니다((4)). 그래서 값이 $0$도 $\infty$도 아닌 지수는 많아야 하나입니다. 길이를 가진 선분에 넓이를 물으면 $0$이고, 넓이를 가진 판에 길이를 물으면 $\infty$라는 것과 같은 일입니다.

값이 $0$인지만 알고 싶을 때는 $\delta$를 걱정하지 않아도 됩니다((7)). $0 < s$일 때 지름값의 합이 작으면 지름 하나하나도 작을 수밖에 없기 때문입니다.

## 성질의 증명

:::proof
"확장 (n)"은 [[extended-nonnegative-reals]]의 번호, "합 (n)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호, "지름 (n)"은 [[diameter]]의 번호, "거듭제곱 (n)"은 [[real-power]]의 번호이다. 다음을 되풀이해 쓴다. $a$가 실수이고 $\mathscr{H}^s_\delta(E) < a$이면 확장 (5)의 (v)에 의해 $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) < a$인 $E$의 $\delta$-덮개열 $(U_i)$가 있다. 또 $E$의 모든 $\delta$-덮개열에서 $\mathscr{H}^s_\delta(E)$는 지름값의 합 이하이다.

**(1).** (i) 네 경우의 값은 $0$, $1$, $0$과 양수 $(\operatorname{diam} U)^s$이고(거듭제곱 (4)의 (i)), 값이 $0$인 것은 첫째와 셋째 경우이다. 공집합이 아닌 유계 집합의 지름이 $0$인 것은 지름 (3)에 의해 정확히 한 점 집합일 때이다.

(ii) $V = \emptyset$이면 왼쪽이 $0$이고 (i)에 의해 성립한다. $V \ne \emptyset$이면 $U \ne \emptyset$이다. $s = 0$이면 두 값이 모두 $1$이다. $0 < s$라 하자. $\operatorname{diam} V = 0$이면 $\operatorname{dm}_s(V) = 0$이다. $0 < \operatorname{diam} V$이면 지름 (4)에 의해 $\operatorname{diam} V \le \operatorname{diam} U$이고, 거듭제곱 (6)의 (ii)에 의해 $(\operatorname{diam} V)^s \le (\operatorname{diam} U)^s$이다. 폐포에 대해서는, $U = \emptyset$이면 [[interior-and-closure]]의 (8)에 의해 $\overline{U} = \emptyset$이다. $U \ne \emptyset$이면 지름 (6)에 의해 $\overline{U}$는 공집합이 아니고 유계이며 지름이 $U$와 같으므로 지름값도 같다.

(iii) $s = 0$이면 $1 = c^0$이다. $0 < s$이고 $\operatorname{diam} U = 0$이면 $0 < c^s$이고, $0 < \operatorname{diam} U$이면 거듭제곱 (6)의 (ii)에 의해 $(\operatorname{diam} U)^s \le c^s$이다.

(iv) $U = \emptyset$이면 양쪽이 $0$이다. $U \ne \emptyset$이라 하자. $s = 0$이면 $\operatorname{dm}_0(U) = 1$이고 (iii)에 의해 $\operatorname{dm}_t(U) \le \delta^t$이다. $0 < s$이고 $\operatorname{diam} U = 0$이면 양쪽이 $0$이다. $0 < s$이고 $c = \operatorname{diam} U$가 양수이면 거듭제곱 (4)의 (ii)와 (6)의 (ii)에 의해 $c^t = c^{t-s} c^s \le \delta^{t-s} c^s$이다.

(v) $\operatorname{diam} U = 0$이면 $0 < \varepsilon^{1/s}$이므로 성립한다. $c = \operatorname{diam} U$가 양수이면 $c^s < \varepsilon$이고, 거듭제곱 (6)의 (ii)를 지수 $1/s$에 쓰고 (4)의 (iii)을 쓰면 $c = (c^s)^{1/s} < \varepsilon^{1/s}$이다.

**(2).** (i) $E$의 $\delta$-덮개열은 $E$의 $\delta'$-덮개열이기도 하므로 확장 (5)의 (vi)에 의해 $\mathscr{H}^s_{\delta'}(E) \le \mathscr{H}^s_\delta(E)$이다. 둘째 부등식은 상한의 정의이다.

(ii) $(1/2)^{k+1} \le (1/2)^k$이므로 (i)에 의해 단조증가이고, 그 극한은 항들의 상한이다. 이 상한은 $\mathscr{H}^s(E)$ 이하이다. 거꾸로 $\delta$가 양의 실수이면 [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 $(1/2)^k \le \delta$인 자연수 $k$가 있고, (i)에 의해 $\mathscr{H}^s_\delta(E) \le \mathscr{H}^s_{(1/2)^k}(E)$이다. 확장 (5)의 (vi)에 의해 $\mathscr{H}^s(E)$는 그 상한 이하이다.

(iii) $\delta$가 양의 실수이면 $\delta' = \min\{\delta, \delta_0\}$은 $0 < \delta' \le \delta_0$이고, (i)에 의해 $\mathscr{H}^s_\delta(E) \le \mathscr{H}^s_{\delta'}(E) \le a$이다. 따라서 $a$는 $\mathscr{H}^s_\delta(E)$ 전체의 상계이다.

**(3).** $F$의 $\delta$-덮개열은 $E$의 $\delta$-덮개열이므로 확장 (5)의 (vi)에 의해 첫째 부등식이 성립하고, 모든 $\delta$에서 $\mathscr{H}^s_\delta(E) \le \mathscr{H}^s_\delta(F) \le \mathscr{H}^s(F)$이므로 둘째도 성립한다. 모든 항이 $\emptyset$인 집합열은 $\emptyset$의 $\delta$-덮개열이고 지름값의 합은 $0$이다.

**(4).** (i) $\mathscr{H}^s_\delta(E) = \infty$이면 $0 < \delta^{t-s}$이므로 오른쪽이 $\infty$이다. $\mathscr{H}^s_\delta(E)$가 실수이면, $\mathscr{H}^s_\delta(E) < a$인 실수 $a$마다 합이 $a$보다 작은 $\delta$-덮개열 $(U_i)$가 있고, (1)의 (iv)와 합 (5)에 의해
$$
\begin{aligned}
\mathscr{H}^t_\delta(E) &\le \sum_{i=1}^{\infty} \operatorname{dm}_t(U_i) \\
&\le \delta^{t-s} \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) \\
&\le \delta^{t-s} a
\end{aligned}
$$
이다. $\mathscr{H}^s_\delta(E)$보다 큰 모든 실수 $a$에서 성립하므로 $\mathscr{H}^t_\delta(E) \le \delta^{t-s} \mathscr{H}^s_\delta(E)$이다.

(ii) $a = \mathscr{H}^s(E)$를 실수라 하고 $\delta$와 $\varepsilon$을 양의 실수라 하자. $\eta = \min\bigl\{\delta,\ (\varepsilon/(a+1))^{1/(t-s)}\bigr\}$로 두면 $0 < \eta \le \delta$이고, 거듭제곱 (4)의 (iii)과 (6)의 (ii)에 의해 $\eta^{t-s} \le \varepsilon/(a+1)$이다. (2)의 (i)과 이 번호의 (i)에 의해
$$
\begin{aligned}
\mathscr{H}^t_\delta(E) &\le \mathscr{H}^t_\eta(E) \le \eta^{t-s} \mathscr{H}^s_\eta(E) \\
&\le \frac{\varepsilon a}{a+1} \le \varepsilon
\end{aligned}
$$
이다. $\varepsilon$이 임의이므로 [[order-properties-of-reals]]의 (9)에 의해 $\mathscr{H}^t_\delta(E) = 0$이고, $\delta$가 임의이므로 $\mathscr{H}^t(E) = 0$이다. (iii)은 (ii)의 대우이다.

**(5).** $(U_i)$가 $E$의 $\delta$-덮개열이고 $A = \{i \in \mathbb{N} : U_i \ne \emptyset\}$이면, $\operatorname{dm}_0(U_i)$는 $i \in A$일 때 $1$이고 아니면 $0$이므로 합 (7)의 (iv)에 의해 $\sum_{i=1}^{\infty} \operatorname{dm}_0(U_i)$는 $A$가 유한집합이면 $|A|$, 무한집합이면 $\infty$이다.

먼저 다음을 보인다. $G$가 $E$의 유한 부분집합이고 $m = |G|$이면 $m \le \mathscr{H}^0(E)$이다. $m = 0$이면 분명하다. $1 \le m$이라 하자. $G$에 서로 다른 두 점이 있으면 그런 두 점 사이의 거리 전체의 집합은 유한집합 $G \times G$의 부분집합의 상이므로([[sum-over-a-finite-set]]의 7과 [[image-of-finite-set]]의 1) 양수로 된 공집합이 아닌 유한집합이고, [[maximum-of-finite-set]]의 1과 5에 의해 양수인 최솟값 $\eta$를 갖고, 없으면 $\eta = 1$로 둔다. $\delta = \eta/2$로 두고 $(U_i)$를 $E$의 $\delta$-덮개열, $A$를 위와 같은 집합이라 하자. $x \in G$에 $x \in U_i$인 가장 작은 자연수 $i$를 짝지으면([[well-ordering-principle]]의 2) $G$에서 $A$로의 함수가 된다. 서로 다른 $x, y \in G$가 같은 $i$에 짝지어지면 지름 (2)의 (ii)에 의해 $\eta \le d(x, y) \le \operatorname{diam} U_i \le \delta < \eta$가 되어 어긋나므로 이 함수는 단사이다. 따라서 $A$가 유한집합이면 [[number-of-elements-is-unique]]의 3에 의해 $m \le |A|$이고, 어느 경우에나 $m \le \sum_{i=1}^{\infty} \operatorname{dm}_0(U_i)$이다. 하한을 잡으면 $m \le \mathscr{H}^0_\delta(E) \le \mathscr{H}^0(E)$이다.

$E$가 원소를 $m$개 갖는 유한집합이면 $G = E$로 하여 $m \le \mathscr{H}^0(E)$이다. 거꾸로 전단사 $h : \{1, \dots, m\} \to E$를 잡고 $i \le m$이면 $U_i = \{h(i)\}$, $m < i$이면 $U_i = \emptyset$으로 두면, 지름 (3)에 의해 모든 $\delta$에서 이것은 $E$의 $\delta$-덮개열이고 지름값의 합은 합 (4)에 의해 $m$이다. 따라서 $\mathscr{H}^0(E) \le m$이다.

$E$가 무한집합이면 $0$ 이상인 모든 정수 $m$에 대하여 원소를 $m$개 갖는 $E$의 부분집합이 있다. $m = 0$이면 $\emptyset$이고, $G \subseteq E$가 원소를 $m$개 가지면 $E$는 유한집합이 아니므로 $G \ne E$이고, $x \in E - G$에 대하여 [[adding-or-removing-an-element]]의 (a)에 의해 $G \cup \{x\}$는 원소를 $m + 1$개 갖는다. 그래서 모든 $m$에서 $m \le \mathscr{H}^0(E)$이고, $\mathscr{H}^0(E)$는 실수일 수 없으므로 $\infty$이다.

**(6).** (i) $(U_i)$가 $E$의 $\delta$-덮개열이면 $i$번째 항이 $U_i \cap E$인 집합열도 지름 (4)에 의해 $E$의 $\delta$-덮개열이고, 모든 항이 $E$의 부분집합이며, (1)의 (ii)와 합 (5)에 의해 지름값의 합이 원래의 합 이하이다. 그러므로 제한한 쪽의 하한은 $\mathscr{H}^s_\delta(E)$ 이하이고, 제한한 쪽의 합은 모두 원래 합들의 집합에 들므로 반대 부등식도 성립한다.

(ii) $Y$의 공집합이 아닌 부분집합 $S$의 두 점 사이의 거리는 $Y$에서 재나 $X$에서 재나 같으므로, 지름 (1)에 의해 $S$가 유계인 것도 그 지름도 두 공간에서 같다. 따라서 모든 항이 $E$의 부분집합인 $\delta$-덮개열과 그 지름값의 합은 두 공간에서 같고, (i)에 의해 $\mathscr{H}^s_\delta(E)$가 같다. 모든 $\delta$에서 같으므로 $\mathscr{H}^s(E)$도 같다.

(iii) $(U_i)$가 $E$의 $\delta$-덮개열이면 $i$번째 항이 $\overline{U_i}$인 집합열은 [[interior-and-closure]]의 (1)과 지름 (6)에 의해 닫힌집합으로 된 $E$의 $\delta$-덮개열이고, (1)의 (ii)에 의해 지름값의 합이 같다. 나머지는 (i)과 같다.

**(7).** (a)이면 $\mathscr{H}^s_1(E) \le \mathscr{H}^s(E) = 0$이므로 (c)이다. (c)이면 양의 실수 $\varepsilon$마다 $\mathscr{H}^s_\delta(E) < \varepsilon$이므로 합이 $\varepsilon$보다 작은 $\delta$-덮개열이 있고 (b)이다. (b)라 하자. $s = 0$이면 $\varepsilon = 1$로 하여 얻은 집합열의 모든 항에서 합 (2)에 의해 $\operatorname{dm}_0(U_i) < 1$이므로 $U_i = \emptyset$이고, $E = \emptyset$이다. (3)에 의해 (a)이다. $0 < s$라 하고 $\delta$, $\varepsilon$을 양의 실수라 하자. $\varepsilon' = \min\{\varepsilon, \delta^s\}$에 대하여 (b)의 집합열 $(U_i)$를 잡으면, $U_i \ne \emptyset$인 모든 $i$에서 $\operatorname{dm}_s(U_i) < \delta^s$이므로 (1)의 (v)에 의해 $\operatorname{diam} U_i < (\delta^s)^{1/s} = \delta$이다. 곧 $(U_i)$는 $E$의 $\delta$-덮개열이고 $\mathscr{H}^s_\delta(E) < \varepsilon$이다. $\varepsilon$과 $\delta$가 임의이므로 $\mathscr{H}^s(E) = 0$이다.

**(8).** $E$는 가산이 아니므로 공집합이 아니다. $x_0 \in E$를 하나 잡는다. $E$의 $\frac{1}{2}$-덮개열 $(U_i)$가 있다고 하자. 지름 (8)에 의해 서로 다른 두 점을 가진 집합의 지름은 $1$이므로 $U_i$는 공집합이거나 한 점 집합이다. $U_i = \{x\}$이고 $x \in E$이면 $e(i) = x$, 그 밖의 $i$에서는 $e(i) = x_0$으로 정한 함수 $e : \mathbb{N} \to E$는 전사이고, [[rationals-are-countable|유리수의 가산성]]의 (1)의 (iv)에 의해 $E$는 가산이 되어 어긋난다. 따라서 $E$의 $\frac{1}{2}$-덮개열은 없고 $\infty = \mathscr{H}^s_{1/2}(E) \le \mathscr{H}^s(E)$이다.
:::

## 예시와 반례

:::example[두 점의 집합과 눈금]
$\mathbb{R}$에서 $E = \{0, 1\}$이고 $s = 0$이라 합시다. $\delta = 1$이면 $E$ 자신이 지름 $1$인 집합이므로 집합 하나로 덮을 수 있고, $E$는 공집합이 아니어서 덮개열에는 공집합이 아닌 항이 적어도 하나 있으므로 $\mathscr{H}^0_1(E) = 1$입니다. $\delta < 1$이면 지름이 $\delta$ 이하인 집합은 두 점을 함께 가질 수 없어 적어도 두 집합이 필요하고, $\{0\}$과 $\{1\}$로 덮으면 되므로 $\mathscr{H}^0_\delta(E) = 2$입니다. 상한은 (5)가 말하는 대로 원소의 개수 $2$입니다. 큰 눈금에서는 두 점이 하나로 보이다가 눈금을 줄이면 갈라집니다.
:::

:::example[단위 구간을 고르게 덮기]
$m$이 자연수일 때 $[0, 1]$을 길이 $1/m$인 닫힌구간 $m$개로 덮으면 $0 < s$에서 지름값의 합은 $m \cdot (1/m)^s = m^{1-s}$입니다. $s = 1$이면 $m$에 상관없이 $1$이므로 $\mathscr{H}^1([0, 1]) \le 1$입니다. $s = 2$이면 합이 $1/m$이라 (7)에 의해 $\mathscr{H}^2([0, 1]) = 0$입니다. $s = 1/2$이면 이 덮개들의 합은 $\sqrt{m}$으로 끝없이 커집니다. 다만 이것은 한 가지 덮개의 합일 뿐이라, 이 계산만으로 $\mathscr{H}^{1/2}([0, 1]) = \infty$라고 말할 수는 없습니다.
:::

:::counterexample[눈금을 줄이지 않고 한 번만 잰 값]
상한을 잡지 않고 $\mathscr{H}^s_1$만 쓰면 떨어진 두 집합의 값이 더해지지 않을 수 있습니다. 위의 $E = \{0, 1\}$에서 $\mathscr{H}^0_1(\{0\}) = \mathscr{H}^0_1(\{1\}) = 1$인데 $\mathscr{H}^0_1(\{0, 1\}) = 1$입니다. $\mathscr{H}^0$으로는 $1 + 1 = 2$가 맞습니다.
:::

## 확인 질문

:::check[$\mathscr{H}^2(E) = 3$이면 $\mathscr{H}^1(E)$와 $\mathscr{H}^3(E)$는 얼마인가?]
$\mathscr{H}^1(E) = \infty$이고 $\mathscr{H}^3(E) = 0$입니다. $0 < \mathscr{H}^2(E)$이므로 (4)의 (iii)을 $s = 1$, $t = 2$에 쓰면 앞의 것이고, $\mathscr{H}^2(E) < \infty$이므로 (4)의 (ii)를 $s = 2$, $t = 3$에 쓰면 뒤의 것입니다.
:::

:::check[$s = 0$일 때 공집합의 지름값도 $1$로 정하면 무엇이 달라지는가?]
$\delta$-덮개열은 끝없이 이어지는 열이므로, 모든 항의 지름값이 $1$이 되어 합이 늘 $\infty$가 됩니다. 그러면 유한집합에서도 $\mathscr{H}^0$의 값이 $\infty$가 되어 (5)가 깨집니다. 남는 자리를 공집합으로 채워도 합이 늘지 않게 하려고 공집합의 지름값을 $0$으로 정합니다.
:::

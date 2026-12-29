---
title: 집합대수와 그 위의 확률
title_en: Algebras of Sets and Probabilities on Them
aliases: [집합대수, 집합대수 위의 확률, 집합대수 확률공간, algebra of sets, field of sets, probability on an algebra of sets]
kind: definition
field: measure-theory
msc: ["28A05", "28A10", "60A10"]
level: undergrad
summary: "여집합과 두 집합의 합집합에 닫힌 집합족을 집합대수라 하고, 그 위에서 전체의 값이 1 이며 합집합이 집합대수에 드는 서로소인 집합열에서 가산 가법적인 함수를 확률이라 정의해, 유한 가법성과 단조성, 덮는 집합열의 확률의 합이 작지 않다는 것, 단조인 집합열의 연속성, 유한 가법적인 함수가 확률인지의 판정을 증명한다."
requires: [set, subset, set-operations, power-set, family-of-sets, sequence-of-sets, finite-set, sum-over-a-finite-set, extended-nonnegative-reals, series-in-extended-nonnegative-reals, limit-of-sequence, sigma-algebra, measure, real-number-arithmetic, order-properties-of-reals, mathematical-induction, monotone-convergence-theorem, limits-preserve-inequalities, limit-of-sum-and-product, subset-of-finite-set, natural-numbers-are-infinite]
sources:
  - ref: mathlib4-ergodic-theory
    loc: "IsSetAlgebra (MeasureTheory/SetAlgebra.lean:60), univ_mem (:68), inter_mem (:72), sdiff_mem (:78), biUnion_mem (:90), biInter_mem (:94); addContent_mono (MeasureTheory/Measure/AddContent.lean:289), addContent_union_le (:551), addContent_iUnion_eq_sum_of_tendsto_zero (:594), tendsto_atTop_addContent_iUnion_of_addContent_iUnion_eq_tsum (:625), isSigmaSubadditive_of_addContent_iUnion_eq_tsum (:642)"
    checked: original
    note: "출처의 IsSetAlgebra 는 공집합을 담고 여집합과 두 집합의 합집합에 닫혀 있다는 세 조건이다. 이 항목은 공집합 대신 X 를 담는다고 두었고, 여집합을 취하면 같은 정의이다. (1)의 교집합, 차집합, 유한 합집합과 유한 교집합은 출처의 inter_mem, sdiff_mem, biUnion_mem, biInter_mem 에 해당한다. (4)에서 (b)가 (a)를 준다는 것은 출처의 addContent_iUnion_eq_sum_of_tendsto_zero 와 같다. 출처는 집합환(IsSetRing) 위의 [0, ∞] 값 함수로서 모든 값이 ∞ 가 아닌 것을 다루고, 합집합에서 앞의 유한 개를 뺀 집합열에 가정을 쓴다. 이 항목도 같은 길로 증명한다."
  - ref: planetmath-ergodic-theory
    loc: "Hahn-Kolmogorov theorem, 28A10-HahnKolmogorovTheorem.tex:48–53"
    checked: original
    note: "출처는 집합대수 위의 유한 가법적 함수로서, 합집합이 그 집합대수에 드는 서로소인 집합족에서 가산 가법적인 것을 가정으로 둔다. 이 항목의 (SP2)는 그 조건이다. 출처의 결론(그 집합대수가 생성하는 σ-대수 위의 측도로 넓혀진다)은 이 항목이 쓰지도 증명하지도 않는다."
  - ref: neri-finitely-additive-ergodic
    loc: 2절 첫머리 (p.5)
    checked: original
    note: "출처는 집합 Ω, 부분집합들의 집합대수, 그 위의 유한 가법적 확률을 고정하고 이론을 편다. 이 항목은 여기에 (SP2)의 가산 가법성을 더한 것을 확률이라 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합과 부분집합, 두 집합의 합집합·교집합·차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이고, $\mathscr{P}(X)$는 [[power-set]], 집합족과 그 합집합·교집합은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이다. 집합열, 서로소인 집합열, 증가하는 집합열과 감소하는 집합열, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$, $\bigcap_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이다. 유한집합은 [[finite-set]]의 것이고, 유한집합 위의 합 $\sum_{j \in J}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $[0, \infty]$와 그 원소열의 합 $\sum_{n=1}^{\infty}$은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]와 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이고, 실수열의 수렴과 극한은 [[limit-of-sequence|수열의 극한]]의 것이다. 아래에서 $X$는 집합이다.

**집합대수.** $X$의 집합족 $\mathcal{A}$, 곧 $\mathcal{A} \subseteq \mathscr{P}(X)$인 집합 $\mathcal{A}$가 $X$ 위의 **집합대수**(algebra of sets)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (SA1) $X \in \mathcal{A}$이다.
- (SA2) $A \in \mathcal{A}$이면 $X - A \in \mathcal{A}$이다.
- (SA3) $A$, $B$가 $\mathcal{A}$의 원소이면 $A \cup B \in \mathcal{A}$이다.

모든 항이 $\mathcal{A}$의 원소인 $X$의 집합열을 **$\mathcal{A}$의 원소로 된 집합열**이라 한다. 그 합집합 $\bigcup_{n=1}^{\infty} A_n$은 $\mathcal{A}$의 원소일 수도 있고 아닐 수도 있다.

**집합대수 위의 확률.** $\mathcal{A}$가 $X$ 위의 집합대수라 하자. $\mathcal{A}$의 모든 원소에서 값이 $0$ 이상 $1$ 이하인 실수인 함수 $\mu : \mathcal{A} \to \mathbb{R}$가 $\mathcal{A}$ 위의 **확률**(probability)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (SP1) $\mu(X) = 1$이다.
- (SP2) $(A_n)$이 $\mathcal{A}$의 원소로 된 서로소인 집합열이고 $\bigcup_{n=1}^{\infty} A_n \in \mathcal{A}$이면
  $$
  \mu\Bigl( \bigcup_{n=1}^{\infty} A_n \Bigr) = \sum_{n=1}^{\infty} \mu(A_n)
  $$
  이다. 오른쪽은 $[0, \infty]$의 원소열의 합이다.

이때 세 쌍 $(X, \mathcal{A}, \mu)$를 **집합대수 확률공간**이라 하고, $\mu(A)$를 $A$의 확률이라 한다. (SP2)는 합집합이 $\mathcal{A}$의 원소가 아닌 집합열에 대해서는 아무것도 요구하지 않는다.

다음이 성립한다. (1)에서 $\mathcal{A}$는 $X$ 위의 집합대수이고, (2), (3)에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이다.

1. (집합의 연산) $A$, $B$는 $\mathcal{A}$의 원소이다.
   - (i) $\emptyset \in \mathcal{A}$이고, $A \cap B$, $A - B$는 $\mathcal{A}$의 원소이다.
   - (ii) $J$가 유한집합이고 $J$의 원소 $j$마다 $\mathcal{A}$의 원소 $A_j$가 정해져 있으면, $\bigcup \{A_j : j \in J\}$와 $\bigcap \{A_j : j \in J\}$는 $\mathcal{A}$의 원소이다. 교집합은 $X$의 집합족으로 본 것이다($J = \emptyset$이면 각각 $\emptyset$, $X$이다).
   - (iii) $(A_n)$이 $\mathcal{A}$의 원소로 된 집합열이면, $0$ 이상인 모든 정수 $N$에서 $\bigcup_{n=1}^{N} A_n \in \mathcal{A}$이고 $\bigcap_{n=1}^{N} A_n \in \mathcal{A}$이다. $n$번째 항이 $A_n - \bigcup_{i=1}^{n-1} A_i$인 집합열은 $\mathcal{A}$의 원소로 된 서로소인 집합열이고, 그 합집합은 $\bigcup_{n=1}^{\infty} A_n$이다.
2. (유한 가법성과 단조성) $A$, $B$는 $\mathcal{A}$의 원소이다.
   - (i) $\mu(\emptyset) = 0$이다. 따라서 $X \ne \emptyset$이다.
   - (ii) $J$가 유한집합이고 $J$의 원소 $j$마다 $\mathcal{A}$의 원소 $A_j$가 정해져 있으며, $j \ne j'$이면 $A_j \cap A_{j'} = \emptyset$이라 하자. 그러면 $\mu\bigl(\bigcup \{A_j : j \in J\}\bigr) = \sum_{j \in J} \mu(A_j)$이다. 특히 $A \cap B = \emptyset$이면 $\mu(A \cup B) = \mu(A) + \mu(B)$이다.
   - (iii) $A \subseteq B$이면 $\mu(B - A) = \mu(B) - \mu(A)$이고 $\mu(A) \le \mu(B)$이다. 특히 $\mu(X - A) = 1 - \mu(A)$이다.
   - (iv) $\mu(A \cup B) + \mu(A \cap B) = \mu(A) + \mu(B)$이다. 따라서 $\mu(A \cup B) \le \mu(A) + \mu(B)$이다.
   - (v) $J$가 유한집합이고 $J$의 원소 $j$마다 $\mathcal{A}$의 원소 $A_j$가 정해져 있으면(서로소가 아니어도 된다) $\mu\bigl(\bigcup \{A_j : j \in J\}\bigr) \le \sum_{j \in J} \mu(A_j)$이다.
3. (덮기와 연속성) $A \in \mathcal{A}$이고 $(A_n)$은 $\mathcal{A}$의 원소로 된 집합열이다. $\bigcup_{n=1}^{\infty} A_n$이 $\mathcal{A}$의 원소라고는 가정하지 않는다.
   - (i) (덮기) $A \subseteq \bigcup_{n=1}^{\infty} A_n$이면 $[0, \infty]$에서 $\mu(A) \le \sum_{n=1}^{\infty} \mu(A_n)$이다.
   - (ii) (증가하는 열) $(A_n)$이 증가하면 실수열 $(\mu(A_n))$은 단조증가하고 수렴한다. $A \subseteq \bigcup_{n=1}^{\infty} A_n$이면 $\mu(A) \le \lim_{n \to \infty} \mu(A_n)$이고, $A = \bigcup_{n=1}^{\infty} A_n$이면 등호가 성립한다. 특히 $\bigcup_{n=1}^{\infty} A_n = X$이면 $\mu(A_n)$은 $1$로 수렴한다.
   - (iii) (감소하는 열) $(A_n)$이 감소하고 $A = \bigcap_{n=1}^{\infty} A_n$이면 $\mu(A_n)$은 $\mu(A)$로 수렴한다. 특히 $\bigcap_{n=1}^{\infty} A_n = \emptyset$이면 $\mu(A_n)$은 $0$으로 수렴한다.
   - (iv) (안에 든 서로소인 열) $(A_n)$이 서로소이고 모든 자연수 $n$에서 $A_n \subseteq A$이면 $\sum_{n=1}^{\infty} \mu(A_n) \le \mu(A)$이다. 특히 서로소이면 $\sum_{n=1}^{\infty} \mu(A_n) \le 1$이다.
4. (판정) $\mathcal{A}$가 $X$ 위의 집합대수이고, 함수 $\nu : \mathcal{A} \to \mathbb{R}$가 $\nu(X) = 1$, 모든 $A \in \mathcal{A}$에서 $\nu(A) \ge 0$, 그리고 $A \cap B = \emptyset$인 $\mathcal{A}$의 모든 원소 $A$, $B$에서 $\nu(A \cup B) = \nu(A) + \nu(B)$를 만족한다고 하자. 다음 둘은 서로 같은 말이다.
   - (a) $\nu$는 $\mathcal{A}$ 위의 확률이다.
   - (b) $(A_n)$이 $\mathcal{A}$의 원소로 된 감소하는 집합열이고 $\bigcap_{n=1}^{\infty} A_n = \emptyset$이면, $\nu(A_n)$은 $0$으로 수렴한다.
5. ([[sigma-algebra|σ-대수]]와 측도공간, 작은 집합대수)
   - (i) $X$ 위의 σ-대수는 $X$ 위의 집합대수이다. $(X, \mathcal{M}, \mu)$가 $\mu(X) = 1$인 [[measure|측도공간]]이면 $\mu$의 값은 모두 $0$ 이상 $1$ 이하인 실수이고, $(X, \mathcal{M}, \mu)$는 집합대수 확률공간이다.
   - (ii) 거꾸로 $(X, \mathcal{A}, \mu)$가 집합대수 확률공간이고 $\mathcal{A}$가 σ-대수이면, $(X, \mathcal{A}, \mu)$는 $\mu(X) = 1$인 측도공간이다.
   - (iii) $(X, \mathcal{A}, \mu)$가 집합대수 확률공간이고 $X$ 위의 집합대수 $\mathcal{A}'$이 $\mathcal{A}' \subseteq \mathcal{A}$를 만족하면, $\mu$를 $\mathcal{A}'$으로 제한한 함수는 $\mathcal{A}'$ 위의 확률이다.
:::

:::english
Sets and subsets, and the union, intersection and difference of two sets, are as in the entries on sets, subsets and set operations; $\mathscr{P}(X)$ is the power set, and families of sets with their unions and intersections are as in the entry on families of sets. Sequences of sets, pairwise disjoint sequences, increasing and decreasing sequences, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$ and $\bigcap_{n=1}^{\infty} A_n$ are as in the entry on sequences of sets. Finite sets are as in the entry on finite sets, and sums $\sum_{j \in J}$ over a finite set are as in the entry on sums over a finite set. $[0, \infty]$ and the sum $\sum_{n=1}^{\infty}$ of a sequence of its elements are as in the entries on the extended nonnegative reals and on series in them, and convergence and limits of real sequences are as in the entry on limits of sequences. Below, $X$ is a set.

**Algebras of sets.** A family $\mathcal{A}$ of subsets of $X$, that is, a set $\mathcal{A} \subseteq \mathscr{P}(X)$, is an **algebra of sets** on $X$ if and only if the following three conditions all hold.

- (SA1) $X \in \mathcal{A}$.
- (SA2) If $A \in \mathcal{A}$, then $X - A \in \mathcal{A}$.
- (SA3) If $A$ and $B$ are elements of $\mathcal{A}$, then $A \cup B \in \mathcal{A}$.

A sequence of subsets of $X$ all of whose terms are elements of $\mathcal{A}$ is called a **sequence of elements of $\mathcal{A}$**. Its union $\bigcup_{n=1}^{\infty} A_n$ may or may not be an element of $\mathcal{A}$.

**Probabilities on an algebra of sets.** Let $\mathcal{A}$ be an algebra of sets on $X$. A function $\mu : \mathcal{A} \to \mathbb{R}$ whose value at every element of $\mathcal{A}$ is a real number between $0$ and $1$ inclusive is a **probability** on $\mathcal{A}$ if and only if the following two conditions hold.

- (SP1) $\mu(X) = 1$.
- (SP2) If $(A_n)$ is a pairwise disjoint sequence of elements of $\mathcal{A}$ and $\bigcup_{n=1}^{\infty} A_n \in \mathcal{A}$, then
  $$
  \mu\Bigl( \bigcup_{n=1}^{\infty} A_n \Bigr) = \sum_{n=1}^{\infty} \mu(A_n).
  $$
  The right-hand side is the sum of a sequence of elements of $[0, \infty]$.

In this case the triple $(X, \mathcal{A}, \mu)$ is called a **set-algebra probability space**, and $\mu(A)$ is called the probability of $A$. (SP2) requires nothing of sequences whose union is not an element of $\mathcal{A}$.

The following hold. In (1), $\mathcal{A}$ is an algebra of sets on $X$; in (2) and (3), $(X, \mathcal{A}, \mu)$ is a set-algebra probability space.

1. (Set operations) Let $A$, $B$ be elements of $\mathcal{A}$.
   - (i) $\emptyset \in \mathcal{A}$, and $A \cap B$ and $A - B$ are elements of $\mathcal{A}$.
   - (ii) If $J$ is a finite set and an element $A_j$ of $\mathcal{A}$ is given for each element $j$ of $J$, then $\bigcup \{A_j : j \in J\}$ and $\bigcap \{A_j : j \in J\}$ are elements of $\mathcal{A}$. The intersection is that of a family of subsets of $X$ (if $J = \emptyset$, these are $\emptyset$ and $X$ respectively).
   - (iii) If $(A_n)$ is a sequence of elements of $\mathcal{A}$, then $\bigcup_{n=1}^{N} A_n \in \mathcal{A}$ and $\bigcap_{n=1}^{N} A_n \in \mathcal{A}$ for every integer $N \ge 0$. The sequence whose $n$-th term is $A_n - \bigcup_{i=1}^{n-1} A_i$ is a pairwise disjoint sequence of elements of $\mathcal{A}$, and its union is $\bigcup_{n=1}^{\infty} A_n$.
2. (Finite additivity and monotonicity) Let $A$, $B$ be elements of $\mathcal{A}$.
   - (i) $\mu(\emptyset) = 0$. Hence $X \ne \emptyset$.
   - (ii) Let $J$ be a finite set, let an element $A_j$ of $\mathcal{A}$ be given for each element $j$ of $J$, and suppose $A_j \cap A_{j'} = \emptyset$ whenever $j \ne j'$. Then $\mu\bigl(\bigcup \{A_j : j \in J\}\bigr) = \sum_{j \in J} \mu(A_j)$. In particular, if $A \cap B = \emptyset$, then $\mu(A \cup B) = \mu(A) + \mu(B)$.
   - (iii) If $A \subseteq B$, then $\mu(B - A) = \mu(B) - \mu(A)$ and $\mu(A) \le \mu(B)$. In particular $\mu(X - A) = 1 - \mu(A)$.
   - (iv) $\mu(A \cup B) + \mu(A \cap B) = \mu(A) + \mu(B)$. Hence $\mu(A \cup B) \le \mu(A) + \mu(B)$.
   - (v) If $J$ is a finite set and an element $A_j$ of $\mathcal{A}$ is given for each element $j$ of $J$ (not necessarily pairwise disjoint), then $\mu\bigl(\bigcup \{A_j : j \in J\}\bigr) \le \sum_{j \in J} \mu(A_j)$.
3. (Covering and continuity) Let $A \in \mathcal{A}$ and let $(A_n)$ be a sequence of elements of $\mathcal{A}$. It is not assumed that $\bigcup_{n=1}^{\infty} A_n$ is an element of $\mathcal{A}$.
   - (i) (Covering) If $A \subseteq \bigcup_{n=1}^{\infty} A_n$, then $\mu(A) \le \sum_{n=1}^{\infty} \mu(A_n)$ in $[0, \infty]$.
   - (ii) (Increasing sequences) If $(A_n)$ is increasing, then the real sequence $(\mu(A_n))$ is monotone increasing and convergent. If $A \subseteq \bigcup_{n=1}^{\infty} A_n$, then $\mu(A) \le \lim_{n \to \infty} \mu(A_n)$, and if $A = \bigcup_{n=1}^{\infty} A_n$, then equality holds. In particular, if $\bigcup_{n=1}^{\infty} A_n = X$, then $\mu(A_n)$ converges to $1$.
   - (iii) (Decreasing sequences) If $(A_n)$ is decreasing and $A = \bigcap_{n=1}^{\infty} A_n$, then $\mu(A_n)$ converges to $\mu(A)$. In particular, if $\bigcap_{n=1}^{\infty} A_n = \emptyset$, then $\mu(A_n)$ converges to $0$.
   - (iv) (Disjoint sequences inside a set) If $(A_n)$ is pairwise disjoint and $A_n \subseteq A$ for every natural number $n$, then $\sum_{n=1}^{\infty} \mu(A_n) \le \mu(A)$. In particular, $\sum_{n=1}^{\infty} \mu(A_n) \le 1$ whenever the sequence is pairwise disjoint.
4. (Criterion) Let $\mathcal{A}$ be an algebra of sets on $X$, and let a function $\nu : \mathcal{A} \to \mathbb{R}$ satisfy $\nu(X) = 1$, $\nu(A) \ge 0$ for every $A \in \mathcal{A}$, and $\nu(A \cup B) = \nu(A) + \nu(B)$ for all elements $A$, $B$ of $\mathcal{A}$ with $A \cap B = \emptyset$. The following two are equivalent.
   - (a) $\nu$ is a probability on $\mathcal{A}$.
   - (b) If $(A_n)$ is a decreasing sequence of elements of $\mathcal{A}$ with $\bigcap_{n=1}^{\infty} A_n = \emptyset$, then $\nu(A_n)$ converges to $0$.
5. (σ-algebras and measure spaces, smaller algebras)
   - (i) A σ-algebra on $X$ is an algebra of sets on $X$. If $(X, \mathcal{M}, \mu)$ is a measure space with $\mu(X) = 1$, then all values of $\mu$ are real numbers between $0$ and $1$ inclusive, and $(X, \mathcal{M}, \mu)$ is a set-algebra probability space.
   - (ii) Conversely, if $(X, \mathcal{A}, \mu)$ is a set-algebra probability space and $\mathcal{A}$ is a σ-algebra, then $(X, \mathcal{A}, \mu)$ is a measure space with $\mu(X) = 1$.
   - (iii) If $(X, \mathcal{A}, \mu)$ is a set-algebra probability space and an algebra of sets $\mathcal{A}'$ on $X$ satisfies $\mathcal{A}' \subseteq \mathcal{A}$, then the restriction of $\mu$ to $\mathcal{A}'$ is a probability on $\mathcal{A}'$.
:::

## 직관

확률을 값으로 갖는 집합을 처음부터 많이 모아 두지 않아도 됩니다. $[0, 1)$에서라면 구간 몇 개를 이어 붙인 집합들의 길이만 알고 시작할 수 있습니다. 이런 집합들은 여집합과 두 집합의 합집합을 취해도 다시 같은 꼴이므로 집합대수를 이룹니다. 가산 개를 합치면 그 꼴을 벗어나기도 하지만, 정의는 그것을 막지 않습니다.

그 대신 (SP2)는 "합집합이 마침 집합대수 안에 들었을 때"에만 가산 가법성을 요구합니다. 요구가 적어 보이지만 이것으로 (3)의 덮기 부등식이 나옵니다. 큰 천 조각 $A$를 작은 조각 $A_1, A_2, \dots$로 덮었다면, 작은 조각들의 넓이의 합은 큰 조각의 넓이보다 작지 않다는 것입니다. 작은 조각들을 모두 합친 모양에 넓이가 정해져 있지 않아도, 덮이는 $A$에 넓이가 정해져 있으면 됩니다.

(4)는 확률인지를 확인하는 도구입니다. 서로소인 집합열마다 무한 합을 계산하는 대신, 줄어들어 텅 비는 집합열의 값이 $0$으로 가는지만 보면 됩니다.

## 성질의 증명

:::proof
집합열의 성질은 [[sequence-of-sets|집합열]]의 번호로, $[0, \infty]$의 원소열의 합의 성질은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호로, 유한집합 위의 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**(1)** (i) $\emptyset = X - X$이므로 (SA1)과 (SA2)에 의해 $\emptyset \in \mathcal{A}$이다. $A$와 $B$는 $X$의 부분집합이므로
$$
\begin{aligned}
X - (A \cap B) &= (X - A) \\
&\quad \cup (X - B), \\
A - B &= A \cap (X - B)
\end{aligned}
$$
이다. 첫째 등식은 드 모르간 법칙([[family-of-sets|집합족]]의 (5))이다. (SA2)와 (SA3)에 의해 $X - (A \cap B)$는 $\mathcal{A}$의 원소이고, 그 여집합 $A \cap B$도 그렇다. 둘째 등식에서 $A - B$도 $\mathcal{A}$의 원소이다.

(iii)의 첫 문장. 합집합은 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 0$이면 $\emptyset$이고 (i)에 의해 $\mathcal{A}$의 원소이다. $\bigcup_{n=1}^{N} A_n \in \mathcal{A}$이면 집합열의 (3)과 (SA3)에 의해 $\bigcup_{n=1}^{N+1} A_n \in \mathcal{A}$이다. 집합열의 (4)에 의해 $\bigcap_{n=1}^{N} A_n = X - \bigcup_{n=1}^{N} (X - A_n)$이므로 교집합도 $\mathcal{A}$의 원소이다.

(iii)의 둘째 문장. $A_n - \bigcup_{i=1}^{n-1} A_i$는 첫 문장과 (i)에 의해 $\mathcal{A}$의 원소이고, 서로소라는 것과 합집합은 집합열의 (7)이다.

(ii) $J$의 원소의 개수를 $N$이라 하면 전단사 $h : \{1, \dots, N\} \to J$가 있다([[finite-set]]). $1 \le n \le N$이면 $B_n = A_{h(n)}$, $N < n$이면 $B_n = \emptyset$으로 둔 집합열 $(B_n)$은 $\mathcal{A}$의 원소로 된 집합열이고 $\bigcup \{A_j : j \in J\} = \bigcup_{n=1}^{N} B_n$, $\bigcap \{A_j : j \in J\} = \bigcap_{n=1}^{N} B_n$이다. (iii)의 첫 문장에 의해 둘 다 $\mathcal{A}$의 원소이다.

**(2)** (i) 모든 항이 $\emptyset$인 집합열은 $\mathcal{A}$의 원소로 된 서로소인 집합열이고 합집합이 $\emptyset \in \mathcal{A}$이다. (SP2)에 의해 $\mu(\emptyset) = \sum_{n=1}^{\infty} \mu(\emptyset)$이고, 합의 (2)에 의해 이 값은 부분합 $\sum_{n=1}^{2} \mu(\emptyset) = 2\mu(\emptyset)$ 이상이다. 따라서 $\mu(\emptyset) \le 0$이고, $\mu(\emptyset) \ge 0$이므로 $\mu(\emptyset) = 0$이다. $X = \emptyset$이면 (SP1)에 의해 $\mu(\emptyset) = 1$이 되어 어긋난다.

(ii) (1)의 (ii)의 증명의 $N$, $h$, $(B_n)$을 쓴다. $h$가 단사이므로 $(B_n)$은 서로소이고, 그 합집합 $\bigcup \{A_j : j \in J\}$는 $\mathcal{A}$의 원소이다. $n > N$이면 $\mu(B_n) = 0$이므로 (SP2)와 합의 (4)에 의해
$$
\begin{aligned}
\mu\Bigl(\bigcup \{A_j : j \in J\}\Bigr) &= \sum_{n=1}^{\infty} \mu(B_n) \\
&= \sum_{n=1}^{N} \mu(A_{h(n)})
\end{aligned}
$$
이고, 유한집합 위의 합의 정의에 의해 이것은 $\sum_{j \in J} \mu(A_j)$이다. 끝 문장은 $J = \{1, 2\}$, $A_1 = A$, $A_2 = B$인 경우이다.

(iii) $B = A \cup (B - A)$이고 두 집합은 서로소이므로 (ii)에 의해 $\mu(B) = \mu(A) + \mu(B - A)$이다. 옮기면 등식이고, $\mu(B - A) \ge 0$이므로 부등식이다. $B = X$로 두면 (SP1)에 의해 끝 등식이다.

(iv) $A \cup B = A \cup (B - A)$이고 $B - A = B - (A \cap B)$이므로, (ii)와 (iii)에 의해 $\mu(A \cup B) = \mu(A) + \mu(B) - \mu(A \cap B)$이다. $\mu(A \cap B) \ge 0$이므로 부등식이 나온다.

(v) 다시 $N$, $h$, $(B_n)$을 쓰고 $E_n = B_n - \bigcup_{i=1}^{n-1} B_i$라 하자. 집합열의 (7)에 의해 $E_n \subseteq B_n$이고 $E_1, \dots, E_N$은 서로소이며 그 합집합은 $\bigcup_{n=1}^{N} B_n$이다. (ii), (iii)과 유한집합 위의 합의 (4)의 (ii)에 의해
$$
\begin{aligned}
\mu\Bigl(\bigcup_{n=1}^{N} B_n\Bigr) &= \sum_{n=1}^{N} \mu(E_n) \\
&\le \sum_{n=1}^{N} \mu(B_n) = \sum_{j \in J} \mu(A_j)
\end{aligned}
$$
이다.

**(3)** 준비. $B_n = A \cap A_n$, $E_n = B_n - \bigcup_{i=1}^{n-1} B_i$로 두자. (1)에 의해 $(B_n)$과 $(E_n)$은 $\mathcal{A}$의 원소로 된 집합열이고, 집합열의 (7)에 의해 $(E_n)$은 서로소이며 $E_n \subseteq B_n \subseteq A_n$이다. $A \subseteq \bigcup_{n=1}^{\infty} A_n$이면 집합열의 (5)와 (7)에 의해
$$
\bigcup_{n=1}^{\infty} E_n = \bigcup_{n=1}^{\infty} (A \cap A_n) = A
$$
이고, 이것은 $\mathcal{A}$의 원소이므로 (SP2)에 의해 $\mu(A) = \sum_{n=1}^{\infty} \mu(E_n)$이다.

(i) (2)의 (iii)에 의해 $\mu(E_n) \le \mu(A_n)$이므로 합의 (5)에 의해 $\mu(A) = \sum_{n=1}^{\infty} \mu(E_n) \le \sum_{n=1}^{\infty} \mu(A_n)$이다.

(ii) (2)의 (iii)에 의해 $\mu(A_n) \le \mu(A_{n+1}) \le 1$이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 $(\mu(A_n))$은 수렴한다. $A \subseteq \bigcup_{n=1}^{\infty} A_n$이라 하자. $(B_n)$도 증가하므로 집합열의 (6)과 (7)에 의해 $\bigcup_{n=1}^{N} E_n = B_N$이고, (2)의 (ii)에 의해 $\sum_{n=1}^{N} \mu(E_n) = \mu(B_N) \le \mu(A_N)$이다. $\sum_{n=1}^{\infty} \mu(E_n) = \mu(A)$는 실수이므로 합의 (3)에 의해 왼쪽의 부분합은 $N$이 커질 때 $\mu(A)$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (1)에 의해 $\mu(A) \le \lim_{n \to \infty} \mu(A_n)$이다. $A = \bigcup_{n=1}^{\infty} A_n$이면 모든 $n$에서 $\mu(A_n) \le \mu(A)$이므로 같은 항목의 (3)에 의해 반대쪽 부등식도 성립한다. $A = X$로 두면 끝 문장이다.

(iii) $n$번째 항이 $X - A_n$인 집합열은 증가하고, 집합열의 (4)에 의해 그 합집합은 $X - A \in \mathcal{A}$이다. (ii)와 (2)의 (iii)에 의해 $1 - \mu(A_n)$은 $1 - \mu(A)$로 수렴하므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 $\mu(A_n)$은 $\mu(A)$로 수렴한다. 특히의 경우는 $A = \emptyset$이고 $\mu(\emptyset) = 0$이다.

(iv) 자연수 $N$에서 (2)의 (ii)와 (iii)에 의해 $\sum_{n=1}^{N} \mu(A_n) = \mu\bigl(\bigcup_{n=1}^{N} A_n\bigr) \le \mu(A)$이다. 곧 $\mu(A)$는 부분합들의 상계이고, 무한 합은 부분합들의 상한이므로 $\sum_{n=1}^{\infty} \mu(A_n) \le \mu(A)$이다. $A = X$로 두면 끝 문장이다.

**(4)** (a)이면 (b)인 것은 (3)의 (iii)이다. (b)를 가정하자. $\nu(\emptyset) = \nu(\emptyset \cup \emptyset) = \nu(\emptyset) + \nu(\emptyset)$이므로 $\nu(\emptyset) = 0$이다. $A \in \mathcal{A}$이면 $1 = \nu(X) = \nu(A) + \nu(X - A) \ge \nu(A)$이므로 $\nu$의 값은 $0$ 이상 $1$ 이하이다.

$(A_n)$이 $\mathcal{A}$의 원소로 된 서로소인 집합열이고 $A = \bigcup_{n=1}^{\infty} A_n \in \mathcal{A}$라 하자. $0$ 이상인 정수 $N$에 대하여
$$
\nu\Bigl(\bigcup_{n=1}^{N} A_n\Bigr) = \sum_{n=1}^{N} \nu(A_n)
$$
이다. $N = 0$이면 양쪽이 $0$이고, $N$에서 성립하면 집합열의 (3)과 $\bigl(\bigcup_{n=1}^{N} A_n\bigr) \cap A_{N+1} = \emptyset$에서 $N + 1$일 때가 나온다. 이제 $C_N = A - \bigcup_{n=1}^{N} A_n$이라 하자. (1)에 의해 $C_N \in \mathcal{A}$이고, 집합열의 (3)에 의해 $(C_N)$은 감소하며, $A$의 모든 원소는 어떤 $A_n$의 원소이므로 $\bigcap_{N=1}^{\infty} C_N = \emptyset$이다. $A$는 서로소인 $\bigcup_{n=1}^{N} A_n$과 $C_N$의 합집합이므로
$$
\sum_{n=1}^{N} \nu(A_n) = \nu(A) - \nu(C_N)
$$
이고, (b)에 의해 오른쪽은 $\nu(A)$로 수렴한다. 곧 $(\nu(A_n))$의 급수는 수렴하고 그 합은 $\nu(A)$이며, 합의 (3)에 의해 이것은 $[0, \infty]$의 합과 같다. 따라서 (SP2)가 성립하고, (SP1)은 가정이다.

**(5)** (i) σ-대수의 (σ1), (σ2)는 (SA1), (SA2)이고, (SA3)은 [[sigma-algebra|σ-대수와 가측공간]]의 (1)이다. $A \in \mathcal{M}$이면 [[measure|측도]]의 (2)에 의해 $0 \le \mu(A) \le \mu(X) = 1$이므로 $\mu(A)$는 실수이다. (SP1)은 가정이고 (SP2)는 측도의 (M2)이다.

(ii) (M1)은 (2)의 (i)이다. $\mathcal{A}$가 σ-대수이면 $\mathcal{A}$의 원소로 된 집합열의 합집합은 언제나 $\mathcal{A}$의 원소이므로 (M2)는 (SP2)이다.

(iii) $\mathcal{A}'$의 원소로 된 서로소인 집합열의 합집합이 $\mathcal{A}'$의 원소이면, 그것은 $\mathcal{A}$의 원소로 된 집합열이고 합집합이 $\mathcal{A}$의 원소이므로 (SP2)를 $\mathcal{A}$에서 쓰면 된다. (SA1)에 의해 $X \in \mathcal{A}'$이므로 (SP1)도 성립한다.
:::

## 예시와 반례

:::example[주사위 한 번]
$X = \{1, 2, 3, 4, 5, 6\}$, $\mathcal{A} = \mathscr{P}(X)$, $\mu(A) = |A|/6$이라 합시다. $\mathcal{A}$는 집합대수이고, $\mu(X) = 1$이며, 서로소인 두 집합의 원소의 개수는 더해지므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)) (4)의 가정이 성립합니다.

(b)를 확인합시다. $(A_n)$이 감소하고 교집합이 공집합이면, $X$의 원소 $x$마다 $x \notin A_n$인 가장 작은 번호 $n_x$가 있습니다. $n$이 여섯 수 $n_1, \dots, n_6$ 이상이면 $A_n = \emptyset$이고 $\mu(A_n) = 0$입니다. 따라서 $\mu$는 확률입니다. 예를 들어 짝수의 집합 $A = \{2, 4, 6\}$과 $B = \{1, 2, 3\}$에서 $\mu(A \cup B) + \mu(A \cap B) = \tfrac{5}{6} + \tfrac{1}{6}$이고 $\mu(A) + \mu(B) = \tfrac{1}{2} + \tfrac{1}{2}$이어서 (2)의 (iv)와 맞습니다.
:::

:::example[가장 작은 집합대수]
$X$가 공집합이 아니면 $\{\emptyset, X\}$는 집합대수이고, 그 위의 확률은 $\mu(\emptyset) = 0$, $\mu(X) = 1$인 것 하나뿐입니다. 이 $\mu$가 확률이라는 것은 (4)로 확인됩니다. 이 집합대수에서 감소하는 집합열의 교집합이 공집합이면 어떤 항이 $\emptyset$이고, 그 뒤의 항도 모두 $\emptyset$입니다. $X$가 원소를 둘 이상 갖더라도 이 공간에서는 $X$의 원소 하나로 된 집합에 확률이 정해지지 않습니다.
:::

:::counterexample[유한 가법적이지만 확률이 아닌 함수]
$X = \mathbb{N}$이라 하고, 유한집합이거나 $\mathbb{N} - A$가 유한집합인 $A \subseteq \mathbb{N}$ 전체를 $\mathcal{A}$라 합시다. 두 유한집합의 합집합은 유한집합이고 유한집합의 부분집합은 유한집합이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iv), [[subset-of-finite-set]]) $\mathcal{A}$는 집합대수입니다. $\mathbb{N}$이 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)) $A$와 $\mathbb{N} - A$가 함께 유한집합일 수는 없습니다. 그래서 $A$가 유한집합이면 $\nu(A) = 0$, $\mathbb{N} - A$가 유한집합이면 $\nu(A) = 1$로 정할 수 있습니다.

여집합이 유한집합인 두 집합은 서로소일 수 없습니다. 서로소이면 두 여집합의 합집합이 $\mathbb{N}$이 되기 때문입니다. 따라서 $\nu$는 (4)의 가정을 만족합니다. 그러나 $A_n = \mathbb{N} - \{1, \dots, n\}$은 감소하고 교집합이 공집합인데 모든 $n$에서 $\nu(A_n) = 1$이므로, (4)에 의해 $\nu$는 확률이 아닙니다. 서로소인 집합열 $\{1\}, \{2\}, \{3\}, \dots$에서 직접 보아도 합집합의 값은 $1$이고 값의 합은 $0$입니다.
:::

## 확인 질문

:::check[$\mathcal{A}$의 원소로 된 서로소인 집합열의 합집합이 $\mathcal{A}$의 원소가 아니면, 그 확률의 합에 대해 무엇을 말할 수 있는가?]
(SP2)는 쓸 수 없습니다. 그래도 (3)의 (iv)에 의해 합은 $1$ 이하이고, 그 집합들을 모두 담는 $A \in \mathcal{A}$가 있으면 $\mu(A)$ 이하입니다. 또 (3)의 (i)에 의해, 합집합에 담기는 $B \in \mathcal{A}$가 있으면 합은 $\mu(B)$ 이상입니다. 합집합 자체의 확률은 정해져 있지 않지만, 안과 밖의 $\mathcal{A}$의 원소로 합을 어림할 수 있습니다.
:::

:::check[$\mu(A) = 1$이면 $A = X$인가?]
그렇지 않을 수 있습니다. $X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $1 \in A$이면 $\mu(A) = 1$, $1 \notin A$이면 $\mu(A) = 0$이라 정하면, 이것은 주사위의 예시와 같은 방법으로 확률이고 $\mu(\{1\}) = 1$입니다. (2)의 (iii)이 말하는 것은 $\mu(A) = 1$이면 $\mu(X - A) = 0$이라는 것까지입니다.
:::

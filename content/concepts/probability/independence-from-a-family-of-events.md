---
title: 사건들의 모임 전체와 독립인 사건
title_en: Independence from a Family of Events
aliases: [모임 전체와 독립, mutually independent of a family of events, independence from a family of events]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 사건 A 가 유한 개의 사건 B_i 들의 모임 전체와 독립이라는 것을, 그 가운데 아무것이나 몇 개를 골라 "고른 사건이 하나도 일어나지 않는다"는 사건과 A 가 늘 독립이라는 뜻으로 정의한다. 여러 사건의 서로 독립과의 관계, 겹치지 않는 좌표로 정해지는 사건은 이런 뜻으로 독립이라는 것을 보인다.
requires: [discrete-probability-space, independent-events, mutually-independent-events, finite-set, family-of-sets, joint-distribution, indicator-function, independence-of-grouped-variables, number-of-functions, uniform-distribution, independent-random-variables, properties-of-probability, mathematical-induction, finite-product-of-reals, sum-over-a-finite-set]
sources:
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: 2.1절, Definition 2.2, 2.3 (p. 2); 3.1절, 정의 mutual-indep-events 와 lemma mutual-indep-ev-set-all (p. 4)
    checked: original
    note: "출처 Definition 2.3(p. 2)은 사건 A 가 사건들의 집합 E 와 mutually independent 라는 것을, E 의 모든 부분집합 F 에서 P(A ∩ (⋂F)) = P(A)P(⋂F) 인 것으로 정의한다. 이 항목의 (2)의 (ii)가 그 꼴이고, 이 항목은 여사건으로 쓴 꼴을 정의로 삼아 둘이 같음을 증명한다. 출처 p. 4 는 사건을 번호로 가리키는 정의를 쓰고, 사건들의 집합이 독립인 것은 정확히 각 사건이 나머지 사건들의 집합과 mutually independent 일 때라고 적는다. (3)의 (i)과 (ii)가 그것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: The Lovász Local Lemma, source/s_kitchensink_lovasz-local.ptx:13–18
    checked: original
    note: "출처 13–18행은 유한한 사건족 ℱ 의 사건 E 와 부분족 𝒩 에 대해, 𝒩 과 만나지 않는 부분족 𝒢 마다 'P(E|∏_{F∈𝒢} F̄) = P(E)' 라는 조건부 확률의 등식으로 '𝒩 에 들지 않는 어느 사건과도 독립'이라는 말을 정한다. 이 항목은 여사건의 교집합을 쓰는 것은 같고, 확률이 0 인 사건으로 나누지 않도록 곱의 등식으로 적는다. 사건을 집합족의 원소가 아니라 번호로 가리키므로 같은 사건이 여러 번호를 가져도 된다."
  - ref: afp-ramsey-and-random-graphs
    loc: thys/Lovasz_Local/Indep_Events.thy:823, 908, 1003, 1009, 1033–1035
    checked: original
    note: "출처는 여사건 없이 쓴 조건을 정의로 두고(1033–1035행), 부분으로 줄이기(823행), 사건 하나인 경우(908행), 여사건으로 바꾸기(1003행), 모든 사건이 나머지와 이런 뜻으로 독립이면 독립인 사건의 모임이라는 것(1009행)을 형식 증명한다. 차례로 이 항목의 (1)의 (ii)와 (iii), (2), (3)에 해당한다."
  - ref: alam-lovasz-local-lemma
    loc: 2절 The Lemma (p. 2)
    checked: original
    note: "출처 p. 2 는 유한 개의 사건이 mutually independent 라는 것을, 각 사건이 나머지 사건들의 Boolean combination 과 늘 독립인 것으로 정의한다. 이 항목의 (3)의 (ii)는 나머지 사건들의 여사건의 교집합만 보는 조건이고, 여러 사건의 독립의 정의와 같음을 증명한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 연습문제 7 (p. 151)
    checked: original
    note: "반례 '하나씩은 독립이지만 모임 전체와는 독립이 아닌 사건'의 세 사건(동전을 두 번 던져 첫째가 앞면, 둘째가 앞면, 두 결과가 같음)은 출처 연습문제 7 의 것과 같다. 출처의 (b)는 두 결과가 같다는 사건이 다른 둘과 각각 독립이지만 그 둘의 교집합과는 독립이 아님을 보이라고 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 두 사건의 독립은 [[independent-events|두 사건의 독립]], 사건의 열의 서로 독립은 [[mutually-independent-events|여러 사건의 독립]]의 것이다. 유한집합은 [[finite-set]], 집합족의 교집합과 빈 집합족은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**번호 붙은 사건의 모임.** $I$를 유한집합이라 하자. $i \in I$마다 사건 $B_i$가 정해져 있을 때, 곧 함수 $I \to \mathscr{P}(\Omega)$가 있을 때 이것을 $I$로 번호 붙은 **사건의 모임**이라 하고 $(B_i)_{i \in I}$로 쓴다. 번호가 다른 두 사건이 같은 집합이어도 된다. $T \subseteq I$이면 $\bigcap_{i \in T} B_i$는 $\Omega$의 집합족 $\{B_i : i \in T\}$의 교집합이고, $T = \emptyset$이면 $\Omega$이다.

**모임 전체와 독립.** $A$를 사건, $(B_i)_{i \in I}$를 사건의 모임이라 하자. $A$가 $(B_i)_{i \in I}$ **전체와 독립**(mutually independent of the family)인 것은 정확히 모든 $T \subseteq I$에서
$$
\begin{aligned}
&P\Bigl(A \cap \bigcap_{i \in T}(\Omega - B_i)\Bigr) \\
&\quad = P(A)\,P\Bigl(\bigcap_{i \in T}(\Omega - B_i)\Bigr)
\end{aligned}
$$
일 때이다. $\bigcap_{i \in T}(\Omega - B_i)$는 $T$의 번호를 가진 사건이 하나도 일어나지 않는다는 사건이다. $B_i$들 사이의 독립에 대해서는 아무것도 요구하지 않는다.

**좌표로 정해지는 사건.** $n$을 자연수, $W$를 집합이라 하고 $X_1, \dots, X_n : \Omega \to W$를 함수, $\vec{X}$를 그 결합 함수([[joint-distribution|결합분포와 주변분포]])라 하자. $F$는 $\{1, \dots, n\}$에서 $W$로의 함수 전체의 집합이다. $J \subseteq \{1, \dots, n\}$일 때, 사건 $E$가 $X_1, \dots, X_n$의 **$J$의 좌표로 정해진다**는 것은 정확히 다음을 만족하는 $G \subseteq F$가 있을 때이다. $E = \{\vec{X} \in G\}$이고, 모든 $i \in J$에서 $g(i) = g'(i)$인 모든 $g, g' \in F$에서 $g \in G$인 것과 $g' \in G$인 것이 같다. 둘째 조건은 $G$의 [[indicator-function|지시함수]] $\chi_G : F \to \mathbb{R}$가 [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 뜻으로 $J$의 좌표로 정해진다는 것과 같은 말이다.

**부분집합 위의 값으로 정해지는 사건.** $V$를 유한집합, $C$를 공집합이 아닌 유한집합이라 하고, $V$에서 $C$로의 함수 전체의 집합 $C^V$([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]])를 표본공간으로 하는 균등 확률공간([[uniform-distribution|균등 분포]])을 생각하자. $K \subseteq V$일 때, 사건 $E \subseteq C^V$가 **$K$ 위의 값으로 정해진다**는 것은 정확히, 모든 $v \in K$에서 $h(v) = h'(v)$인 모든 $h, h' \in C^V$에서 $h \in E$인 것과 $h' \in E$인 것이 같을 때이다.

다음이 성립한다. 아래에서 $A$는 사건이고 $(B_i)_{i \in I}$는 유한집합 $I$로 번호 붙은 사건의 모임이다.

1. (작은 경우와 줄이기)
   - (i) $I = \emptyset$이면 모든 사건은 $(B_i)_{i \in I}$ 전체와 독립이다. $P(A) = 0$이거나 $P(A) = 1$이면 $A$는 모든 사건의 모임 전체와 독립이다.
   - (ii) $A$가 $(B_i)_{i \in I}$ 전체와 독립이고 $I' \subseteq I$이면 $A$는 $(B_i)_{i \in I'}$ 전체와 독립이다.
   - (iii) $I = \{i\}$이면 $A$가 $(B_i)_{i \in I}$ 전체와 독립인 것은 정확히 $A$와 $B_i$가 독립일 때이다. 따라서 (ii)에 의해 $A$가 모임 전체와 독립이면 $A$는 모든 $B_i$와 독립이다.
2. (여사건 없이 쓴 조건) 다음 셋은 서로 같다.
   - (i) $A$는 $(B_i)_{i \in I}$ 전체와 독립이다.
   - (ii) 모든 $T \subseteq I$에서 $P\bigl(A \cap \bigcap_{i \in T} B_i\bigr) = P(A)\,P\bigl(\bigcap_{i \in T} B_i\bigr)$이다.
   - (iii) 모든 $D \subseteq T \subseteq I$에서, $i \in D$이면 $C_i = \Omega - B_i$, $i \in T - D$이면 $C_i = B_i$로 두면 $P\bigl(A \cap \bigcap_{i \in T} C_i\bigr) = P(A)\,P\bigl(\bigcap_{i \in T} C_i\bigr)$이다.
3. (서로 독립과의 관계) $n$이 자연수이고 $A_1, \dots, A_n$이 길이 $n$인 사건의 열이면 다음 셋은 서로 같다.
   - (i) $A_1, \dots, A_n$은 서로 독립이다.
   - (ii) 모든 $k \in \{1, \dots, n\}$에서 $A_k$는 나머지 사건의 모임 $(A_j)_{j \in \{1, \dots, n\} - \{k\}}$ 전체와 독립이다.
   - (iii) 모든 $k \in \{1, \dots, n\}$에서 $A_k$는 앞의 사건의 모임 $(A_j)_{j \in \{1, \dots, k-1\}}$ 전체와 독립이다.
4. (겹치지 않는 좌표) $X_1, \dots, X_n$은 위와 같다.
   - (i) $i \in J \subseteq \{1, \dots, n\}$이고 $B \subseteq W$이면 $\{X_i \in B\}$는 $J$의 좌표로 정해진다. $E$가 $J$의 좌표로 정해지고 $J \subseteq J'$이면 $E$는 $J'$의 좌표로도 정해진다.
   - (ii) $E$가 $J$의 좌표로 정해지면 $\Omega - E$도 그렇다. $T$가 유한집합이고 $i \in T$마다 사건 $E_i$가 $J_i$의 좌표로 정해지면, $\bigcap_{i \in T} E_i$와 $\bigcup_{i \in T} E_i$는 모든 $J_i$의 합집합의 좌표로 정해진다.
   - (iii) $X_1, \dots, X_n$이 [[independent-random-variables|서로 독립]]이라 하자. $A$가 $J$의 좌표로 정해지고, $i \in I$마다 $B_i$가 $J_i$의 좌표로 정해지며 $J \cap J_i = \emptyset$이면, $A$는 $(B_i)_{i \in I}$ 전체와 독립이다.
5. (겹치지 않는 부분집합 위의 값) $V$, $C$와 균등 확률공간 $C^V$는 위와 같다.
   - (i) $E$가 $K$ 위의 값으로 정해지고 $K \subseteq K'$이면 $E$는 $K'$ 위의 값으로도 정해진다. (4)의 (ii)는 "$J$의 좌표로"를 "$K$ 위의 값으로"로 바꾸어도 성립한다.
   - (ii) $A$가 $K$ 위의 값으로 정해지고, $i \in I$마다 $B_i$가 $K_i$ 위의 값으로 정해지며 $K \cap K_i = \emptyset$이면, $A$는 $(B_i)_{i \in I}$ 전체와 독립이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces; independence of two events and mutual independence of a sequence of events are as in the entries on them. Finite sets are as in the entry on finite sets, and the intersection of a family of sets and the empty family are as in the entry on families of sets. Below, $(\Omega, m)$ is a discrete probability space and $P$ is its probability.

**Indexed families of events.** Let $I$ be a finite set. If an event $B_i$ is given for each $i \in I$, that is, if a function $I \to \mathscr{P}(\Omega)$ is given, we call it a **family of events** indexed by $I$ and write $(B_i)_{i \in I}$. Two events with different indices may be the same set. If $T \subseteq I$, then $\bigcap_{i \in T} B_i$ is the intersection of the family $\{B_i : i \in T\}$ of subsets of $\Omega$, and it is $\Omega$ if $T = \emptyset$.

**Independence from a family.** Let $A$ be an event and $(B_i)_{i \in I}$ a family of events. $A$ is **mutually independent of the family** $(B_i)_{i \in I}$ exactly when for every $T \subseteq I$
$$
\begin{aligned}
&P\Bigl(A \cap \bigcap_{i \in T}(\Omega - B_i)\Bigr) \\
&\quad = P(A)\,P\Bigl(\bigcap_{i \in T}(\Omega - B_i)\Bigr).
\end{aligned}
$$
The event $\bigcap_{i \in T}(\Omega - B_i)$ says that none of the events with index in $T$ occurs. Nothing is required about independence among the $B_i$.

**Events determined by coordinates.** Let $n$ be a natural number, $W$ a set, $X_1, \dots, X_n : \Omega \to W$ functions, and $\vec{X}$ their joint function (as in the entry on joint and marginal distributions). $F$ is the set of all functions from $\{1, \dots, n\}$ to $W$. For $J \subseteq \{1, \dots, n\}$, an event $E$ is **determined by the coordinates in $J$** of $X_1, \dots, X_n$ exactly when there is $G \subseteq F$ with the following property: $E = \{\vec{X} \in G\}$, and for all $g, g' \in F$ with $g(i) = g'(i)$ for every $i \in J$, $g \in G$ is equivalent to $g' \in G$. The second condition says the same as that the indicator function $\chi_G : F \to \mathbb{R}$ of $G$ depends only on the coordinates in $J$ in the sense of the entry on independence of grouped random variables.

**Events determined by the values on a subset.** Let $V$ be a finite set and $C$ a nonempty finite set, and consider the uniform probability space whose sample space is the set $C^V$ of all functions from $V$ to $C$. For $K \subseteq V$, an event $E \subseteq C^V$ is **determined by the values on $K$** exactly when for all $h, h' \in C^V$ with $h(v) = h'(v)$ for every $v \in K$, $h \in E$ is equivalent to $h' \in E$.

The following hold. Below, $A$ is an event and $(B_i)_{i \in I}$ is a family of events indexed by a finite set $I$.

1. (Small cases and restriction)
   - (i) If $I = \emptyset$, every event is mutually independent of the family $(B_i)_{i \in I}$. If $P(A) = 0$ or $P(A) = 1$, then $A$ is mutually independent of every family of events.
   - (ii) If $A$ is mutually independent of $(B_i)_{i \in I}$ and $I' \subseteq I$, then $A$ is mutually independent of $(B_i)_{i \in I'}$.
   - (iii) If $I = \{i\}$, then $A$ is mutually independent of $(B_i)_{i \in I}$ exactly when $A$ and $B_i$ are independent. Hence by (ii), if $A$ is mutually independent of a family, then $A$ is independent of every $B_i$.
2. (The condition without complements) The following three are equivalent.
   - (i) $A$ is mutually independent of $(B_i)_{i \in I}$.
   - (ii) $P\bigl(A \cap \bigcap_{i \in T} B_i\bigr) = P(A)\,P\bigl(\bigcap_{i \in T} B_i\bigr)$ for every $T \subseteq I$.
   - (iii) For all $D \subseteq T \subseteq I$, if $C_i = \Omega - B_i$ for $i \in D$ and $C_i = B_i$ for $i \in T - D$, then $P\bigl(A \cap \bigcap_{i \in T} C_i\bigr) = P(A)\,P\bigl(\bigcap_{i \in T} C_i\bigr)$.
3. (Relation to mutual independence) If $n$ is a natural number and $A_1, \dots, A_n$ is a sequence of events of length $n$, the following three are equivalent.
   - (i) $A_1, \dots, A_n$ are mutually independent.
   - (ii) For every $k \in \{1, \dots, n\}$, $A_k$ is mutually independent of the family $(A_j)_{j \in \{1, \dots, n\} - \{k\}}$ of the remaining events.
   - (iii) For every $k \in \{1, \dots, n\}$, $A_k$ is mutually independent of the family $(A_j)_{j \in \{1, \dots, k-1\}}$ of the preceding events.
4. (Disjoint coordinates) $X_1, \dots, X_n$ are as above.
   - (i) If $i \in J \subseteq \{1, \dots, n\}$ and $B \subseteq W$, then $\{X_i \in B\}$ is determined by the coordinates in $J$. If $E$ is determined by the coordinates in $J$ and $J \subseteq J'$, then $E$ is also determined by the coordinates in $J'$.
   - (ii) If $E$ is determined by the coordinates in $J$, so is $\Omega - E$. If $T$ is a finite set and for each $i \in T$ an event $E_i$ is determined by the coordinates in $J_i$, then $\bigcap_{i \in T} E_i$ and $\bigcup_{i \in T} E_i$ are determined by the coordinates in the union of all $J_i$.
   - (iii) Suppose $X_1, \dots, X_n$ are mutually independent. If $A$ is determined by the coordinates in $J$, and for each $i \in I$ the event $B_i$ is determined by the coordinates in $J_i$ with $J \cap J_i = \emptyset$, then $A$ is mutually independent of $(B_i)_{i \in I}$.
5. (Values on disjoint subsets) $V$, $C$, and the uniform probability space $C^V$ are as above.
   - (i) If $E$ is determined by the values on $K$ and $K \subseteq K'$, then $E$ is also determined by the values on $K'$. Part (ii) of (4) remains true with "by the coordinates in $J$" replaced by "by the values on $K$".
   - (ii) If $A$ is determined by the values on $K$, and for each $i \in I$ the event $B_i$ is determined by the values on $K_i$ with $K \cap K_i = \emptyset$, then $A$ is mutually independent of $(B_i)_{i \in I}$.
:::

## 직관

내일 우리 동네에 비가 올지를 묻고 있다고 합시다. 먼 나라의 주사위 던지기 결과를 하나 들어도, 여러 개를 한꺼번에 들어도 비가 올 확률은 바뀌지 않습니다. 이처럼 다른 사건들의 소식을 아무리 모아 들어도 $A$의 확률이 그대로인 것이 "모임 전체와 독립"입니다. 주사위 결과들끼리 서로 얽혀 있는지는 상관이 없습니다.

하나씩 들었을 때 바뀌지 않는다는 것만으로는 모자랍니다. 소식 하나하나는 쓸모가 없어도 둘을 맞추어 보면 $A$를 알게 되는 일이 있습니다(아래의 반례). 그래서 정의는 모임의 모든 부분을 봅니다.

실제로 이 성질을 확인할 때는 확률을 계산하지 않는 편이 쉽습니다. 동전을 여러 번 던졌을 때 $A$가 1, 2번째 동전만으로 정해지고 $B_i$들이 다른 동전들로 정해지면, (4)와 (5)에 의해 곧바로 $A$는 $B_i$들의 모임 전체와 독립입니다.

## 성질의 증명

:::proof
[[properties-of-probability|확률의 기본 성질]]의 번호를 "기본 성질의 (1)"처럼 쓴다. $T \subseteq I$에 대하여 $N_T = \bigcap_{i \in T}(\Omega - B_i)$로 쓴다.

**1의 증명.** (i) $I = \emptyset$이면 $T = \emptyset$뿐이고 양변이 $P(A)$이다. $P(A) = 0$이면 기본 성질의 (1)에 의해 양변이 $0$이다. $P(A) = 1$이면 사건 $E$마다 기본 성질의 (4)에 의해 $P(E) = P(E \cap A) + P(E - A)$이고, $E - A \subseteq \Omega - A$이므로 $P(E - A) \le 1 - P(A) = 0$이다. 그래서 $P(A \cap E) = P(E) = P(A)\,P(E)$이다. (ii) $T \subseteq I'$이면 $T \subseteq I$이다. (iii) $T = \emptyset$의 등식은 늘 성립하므로 조건은 $P(A \cap (\Omega - B_i)) = P(A)\,P(\Omega - B_i)$ 하나이다. 기본 성질의 (4)와 (2)에 의해 왼쪽은 $P(A) - P(A \cap B_i)$이고 오른쪽은 $P(A) - P(A)\,P(B_i)$이므로, 이것은 $P(A \cap B_i) = P(A)\,P(B_i)$와 같은 조건이다.

**2의 증명.** (iii)에서 $D = T$로 두면 (i)이고 $D = \emptyset$으로 두면 (ii)이다. (ii)를 가정하고 (iii)을 $|D|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $|D| = 0$이면 (ii)이다. $|D| = r$일 때 참이라 하고 $|D| = r + 1$이라 하자. $i_0 \in D$를 하나 잡고 $E = \bigcap_{i \in T - \{i_0\}} C_i$로 두면 $\bigcap_{i \in T} C_i = E \cap (\Omega - B_{i_0}) = E - B_{i_0}$이다. $D$를 $D - \{i_0\}$으로 바꾼 귀납 가정을 $T - \{i_0\}$과 $T$에 쓰면
$$
\begin{aligned}
P(A \cap E) &= P(A)\,P(E), \\
P(A \cap E \cap B_{i_0}) &= P(A)\,P(E \cap B_{i_0})
\end{aligned}
$$
이다. 두 식을 빼고 기본 성질의 (4)를 쓰면 $P(A \cap (E - B_{i_0})) = P(A)\,P(E - B_{i_0})$이다. 끝으로 (i)을 가정하면, 모임 $(\Omega - B_i)_{i \in I}$가 (ii)를 만족하므로 방금 보인 것에 의해 이 모임이 (iii)을 만족한다. $\Omega - (\Omega - B_i) = B_i$이므로 $D = T$로 두면 $(B_i)_{i \in I}$에 대한 (ii)이다.

**3의 증명.** (i)을 가정하고 $k$와 $T \subseteq \{1, \dots, n\} - \{k\}$를 잡자. $T \cup \{k\}$의 원소를 작은 것부터 늘어놓아 $j_1 < \cdots < j_r$라 하고 $j_t = k$라 하자. 서로 독립의 정의와 [[finite-product-of-reals|실수의 유한 곱]]의 (6)에 의해 $P\bigl(A_k \cap \bigcap_{j \in T} A_j\bigr)$는 $P(A_k)$에 나머지 $P(A_{j_s})$($s \ne t$)를 차례로 늘어놓은 열의 곱을 곱한 것이다. 나머지 번호도 증가하는 열이고 $T$의 원소를 늘어놓은 것이므로, 서로 독립의 정의에 의해 그 곱은 $P\bigl(\bigcap_{j \in T} A_j\bigr)$이다($T = \emptyset$이면 둘 다 $1$이다). (2)에 의해 (ii)가 성립한다. (ii)이면 (1)의 (ii)에 의해 (iii)이다.

(iii)을 가정하자. 증가하는 번호의 열 $j_1 < \cdots < j_r$에서 $P\bigl(\bigcap_{s=1}^{r} A_{j_s}\bigr) = P(A_{j_1}) \cdots P(A_{j_r})$임을 $r \ge 0$에 대한 귀납법으로 보인다. $r = 0$이면 양변이 $1$이다. $r - 1$에서 참이고 $r \ge 1$이라 하자. $k = j_r$, $T = \{j_1, \dots, j_{r-1}\}$로 두면 $T \subseteq \{1, \dots, k - 1\}$이므로 (2)에 의해 왼쪽은 $P(A_{j_r})\,P\bigl(\bigcap_{s=1}^{r-1} A_{j_s}\bigr)$이고, 귀납 가정과 실수의 유한 곱의 (1)에 의해 이것은 오른쪽과 같다.

**4의 증명.** (i) $G = \{g \in F : g(i) \in B\}$로 두면 된다. $J'$에서 같은 두 함수는 $J$에서도 같으므로 같은 $G$가 둘째 문장을 보인다. (ii) $E$를 주는 $G$에 대하여 $F - G$가 $\Omega - E$를 준다. 교집합은 $|T|$에 대한 귀납법으로 보인다. $T = \emptyset$이면 교집합은 $\Omega$이고 $G = F$로 둔다. $E = \{\vec{X} \in G\}$가 $J$의 좌표로, $E' = \{\vec{X} \in G'\}$이 $J'$의 좌표로 정해지면 $E \cap E' = \{\vec{X} \in G \cap G'\}$이고, $J \cup J'$에서 같은 두 함수는 $G$에 드는지도 $G'$에 드는지도 같으므로 $E \cap E'$은 $J \cup J'$의 좌표로 정해진다. 번호 하나를 떼어 내고 이것을 쓰면 귀납 단계가 끝난다. 합집합은 여사건의 교집합의 여사건이다([[family-of-sets|집합족의 합집합과 교집합]]의 (5)).

(iii) $T \subseteq I$라 하고 $K = \bigcup_{i \in T} J_i$로 두자. (ii)에 의해 $N_T$는 $K$의 좌표로 정해지고, $J \cap K = \emptyset$이다. $A = \{\vec{X} \in G\}$, $N_T = \{\vec{X} \in G'\}$이라 하면 지시함수 $\chi_G$와 $\chi_{G'}$은 각각 $J$와 $K$의 좌표로 정해지는 함수이다. 나누어 묶은 확률변수의 독립의 (3)에 의해 $\chi_G(\vec{X})$와 $\chi_{G'}(\vec{X})$는 독립이고, [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)에 의해 두 함수가 모두 $1$인 확률은 각각이 $1$인 확률의 곱이다. 곧 $P(A \cap N_T) = P(A)\,P(N_T)$이다.

**5의 증명.** (i) $K'$ 위에서 같은 두 함수는 $K$ 위에서도 같다. 여집합은 정의에서 바로 나오고, 교집합과 합집합은 두 함수가 모든 $K_i$ 위에서 같으면 각 $E_i$에 함께 들거나 함께 들지 않는다는 데서 나온다.

(ii) $T \subseteq I$라 하고 $K' = \bigcup_{i \in T} K_i$로 두자. (i)에 의해 $N_T$는 $K'$ 위의 값으로 정해지고 $K \cap K' = \emptyset$이다. $L = V - (K \cup K')$으로 두면 $V$는 서로소인 $K$, $K'$, $L$의 합집합이다. $h$에 세 제한 $h|_K$, $h|_{K'}$, $h|_L$의 짝을 대응시키는 함수는 $C^V$에서 $(C^K \times C^{K'}) \times C^L$로의 전단사이다. 세 함수를 합치면 $V$ 위의 함수 하나가 되기 때문이다. $U = \{h|_K : h \in A\}$라 하자. $A$가 $K$ 위의 값으로 정해지므로 $h \in A$인 것은 정확히 $h|_K \in U$일 때이다. 마찬가지로 $U' = \{h|_{K'} : h \in N_T\}$이라 하면 $h \in N_T$인 것은 정확히 $h|_{K'} \in U'$일 때이다. $\alpha = |C^K|$, $\beta = |C^{K'}|$, $\gamma = |C^L|$로 두면 $C \ne \emptyset$이므로 세 수는 양수이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해
$$
\begin{aligned}
|C^V| &= \alpha\beta\gamma, \\
|A| &= |U|\,\beta\gamma, \\
|N_T| &= \alpha\,|U'|\,\gamma, \\
|A \cap N_T| &= |U|\,|U'|\,\gamma
\end{aligned}
$$
이다. 따라서 $|A \cap N_T|\,|C^V| = |A|\,|N_T|$이고, 양변을 $|C^V|^2$으로 나누면 [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(A \cap N_T) = P(A)\,P(N_T)$이다.
:::

## 예시와 반례

:::example[네 칸을 세 색으로 칠하기]
$V = \{1, 2, 3, 4\}$, $C = \{1, 2, 3\}$이라 하고 $V$에서 $C$로의 함수 $81$개 위의 균등 확률공간을 봅시다. $A$를 $h(1) = h(2)$인 사건, $B_1$을 $h(3) = h(4)$인 사건, $B_2$를 $h(3) = 1$인 사건이라 합시다. $A$는 $\{1, 2\}$ 위의 값으로, $B_1$과 $B_2$는 $\{3, 4\}$ 위의 값으로 정해지므로 (5)의 (ii)에 의해 $A$는 두 사건의 모임 전체와 독립입니다. 직접 세어 보면 $P(A) = 1/3$이고, $B_1$과 $B_2$가 모두 일어나지 않을 확률은 $h(3)$이 $2$나 $3$이고 $h(4) \ne h(3)$일 확률 $4/9$이며, $A$까지 일어날 확률은 $4/27$입니다.
:::

:::example[모임 안의 사건들은 얽혀 있어도 된다]
공정한 동전 두 개를 던져 $A$를 첫째가 앞면인 사건, $B_1$과 $B_2$를 모두 둘째가 앞면인 사건이라 합시다. $A$는 두 사건의 모임 전체와 독립입니다. 그런데 $P(B_1 \cap B_2) = 1/2$이고 $P(B_1)\,P(B_2) = 1/4$이므로 $B_1$과 $B_2$는 독립이 아니고, $A, B_1, B_2$는 서로 독립이 아닙니다. 사건 하나가 나머지의 모임 전체와 독립이라는 것만으로는 세 사건의 서로 독립을 얻지 못합니다. (3)의 (ii)는 모든 사건에 대한 조건입니다.
:::

:::counterexample[하나씩은 독립이지만 모임 전체와는 독립이 아닌 사건]
공정한 동전 두 개를 던져 $A$를 두 동전의 면이 같은 사건, $B_1$을 첫째가 앞면인 사건, $B_2$를 둘째가 앞면인 사건이라 합시다. $P(A \cap B_1) = 1/4 = P(A)\,P(B_1)$이고 $B_2$도 마찬가지이므로 $A$는 $B_1$과도, $B_2$와도 독립입니다. 그러나 두 동전이 모두 뒷면인 사건은 $A$에 들어 있으므로 $P(A \cap (\Omega - B_1) \cap (\Omega - B_2)) = 1/4$이고, $P(A)\,P((\Omega - B_1) \cap (\Omega - B_2)) = 1/8$입니다. $A$는 두 사건의 모임 전체와 독립이 아닙니다.
:::

## 확인 질문

:::check[$A$가 사건 $A$ 하나로 된 모임 전체와 독립인 것은 언제인가?]
(1)의 (iii)에 의해 $A$와 $A$가 독립일 때, 곧 $P(A) = P(A)^2$일 때입니다. 이것은 $P(A)$가 $0$이거나 $1$인 것과 같습니다.
:::

:::check[두 사건이 정해지는 좌표가 겹치면 두 사건은 독립이 아닌가?]
그렇게 말할 수 없습니다. 세 칸을 세 색으로 칠할 때 $h(1) = h(2)$인 사건과 $h(2) = h(3)$인 사건은 둘 다 $h(2)$를 쓰지만, 확률이 각각 $1/3$이고 둘 다 일어날 확률이 $3/27 = 1/9$이므로 독립입니다. (4)와 (5)는 좌표가 겹치지 않으면 독립이라는 한 방향만 말합니다.
:::

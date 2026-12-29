---
title: 매트로이드의 랭크 함수
title_en: Rank Function of a Matroid
aliases: [매트로이드의 랭크 함수, 랭크 함수, 랭크 함수의 준모듈러 부등식, 매트로이드의 랭크 공리, rank function of a matroid, submodularity of the rank function, submodular inequality]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드의 바탕 집합의 부분집합 A 에 대하여 A 안의 독립집합의 가장 큰 크기를 A 의 랭크라 한다. 랭크 함수는 크기 이하이고, 단조이고, 합집합과 교집합에 관한 준모듈러 부등식을 만족한다. 거꾸로 이 세 조건을 만족하는 정수값 함수는 정확히 한 매트로이드의 랭크 함수이다.
requires: [set, subset, set-operations, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, disjoint-union-count, prime-number, well-ordering-principle, mathematical-induction, matroid, bases-of-a-matroid]
proof: full
sources:
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 An introduction to matroids, Definition 8.4 (a), p.71, Lemma 8.6 과 증명, p.72–73, Lemma 8.8 과 증명, p.73–74"
    checked: original
    note: "Definition 8.4 (a)는 부분집합 T 의 랭크를 T 안의 독립집합의 가장 큰 크기로 정한다. Lemma 8.6 은 독립집합의 랭크가 크기와 같다는 것으로 (1)의 (ii)의 한쪽이고, Lemma 8.8 은 T 안의 독립집합을 T 안에서 크기 r(T) 까지 늘릴 수 있다는 것으로 (1)의 (i)이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, 랭크의 정의, p.111; Proposition 7.2.2 의 2 (R1)–(R3), p.112"
    checked: original
    note: "Proposition 7.2.2 의 2 는 함수가 매트로이드의 랭크 함수일 조건을 (2)의 (i), (ii), (iii)과 같은 셋으로 적는다. 증명 없이 진술만 적혀 있으며, (4)의 증명은 이 책의 것이 아니다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, Definition 3.1, p.7; Section 4, Example 4.1, p.9"
    checked: original
    note: "매트로이드를 정수값 랭크 함수로 정의하는 조건으로 (2)의 (i), (ii), (iii)을 적는다. (4)는 이 정의와 독립집합으로 하는 정의가 같은 대상을 준다는 것이다. Example 4.1 은 균등 매트로이드를 랭크 함수 min(|S|, d + 1) 로 정한다. 예시 '균등 매트로이드의 랭크 함수'의 값과 같다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Matroid.thy:413–638 (랭크. rank_of_mono 465, rank_of_insert_le 478, rank_of_Un_Int_le 519, rank_of_Un_absorbI 576, indep_iff_rank_of 620)"
    checked: original
    note: "rank_of_Un_Int_le 의 증명은 교집합 안의 가장 큰 독립집합을 합집합 안에서 늘려 크기를 세는 것으로 (2)의 (iii)의 증명과 같은 논법이다. rank_of_Un_absorbI 는 (3)과 같은 진술이다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Axioms/Rank.lean:224–230 (FinsetRankMatroid 의 조건), 236–257 (단조와 크기 이하), 259–314 (독립집합의 조건), 317 (매트로이드), 333 (랭크 함수가 처음 함수와 같음)"
    checked: original
    note: "유한한 부분집합에서 정한 함수의 조건에서 매트로이드를 만들고 그 랭크 함수가 처음 함수임을 보인다. (4)에 해당하는 형식 증명이되 조건의 꼴이 다르다. 공집합의 값이 0 이고 원소 하나의 값이 1 이하이며, 원소 둘을 더할 때의 준모듈러 부등식이 성립하고, 바탕 집합 밖의 원소의 값이 0 이라는 것을 가정하며, (2)의 (i), (ii)에 해당하는 것은 여기서 끌어낸다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합의 모임 $\mathscr{I}_M$과 조건 (ㄱ), (ㄴ), (ㄷ), 독립과 종속은 [[matroid]]의 것이고, 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]]의 것이다. [[set|집합]]과 [[subset|부분집합]], $\mathscr{P}(E)$는 [[power-set]], $A \cup B$, $A \cap B$, $A - B$는 [[set-operations|집합의 연산]], [[finite-set|유한집합]]의 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이고, "크기"는 원소의 개수를 뜻한다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**랭크 함수.** $A \subseteq E$이면 $\emptyset$은 $A$의 부분집합인 독립집합이고, $A$의 부분집합의 크기는 $|A|$ 이하이다. 따라서 $A$의 부분집합인 독립집합의 크기 가운데 가장 큰 정수가 있다. 이것을 $r_M(A)$로 쓰고 $A$의 **랭크**(rank)라 한다. [[function|함수]] $r_M : \mathscr{P}(E) \to \mathbb{Z}$를 $M$의 **랭크 함수**(rank function)라 한다.

다음이 성립한다.

1. (랭크와 독립집합) $A \subseteq E$라 하자.
   - (i) $A$의 부분집합인 독립집합 $I$마다 $I \subseteq J \subseteq A$이고 $|J| = r_M(A)$인 독립집합 $J$가 있다. 따라서 $A$의 부분집합인 독립집합 $J$에 대하여, $|J| = r_M(A)$인 것은 정확히 $J \cup \{e\}$가 독립인 $e \in A - J$가 없을 때이다.
   - (ii) $A$가 독립인 것은 정확히 $r_M(A) = |A|$일 때이다.
   - (iii) $r_M(E) = r(M)$이다. $A$가 $M$의 기저를 품는 것은 정확히 $r_M(A) = r_M(E)$일 때이다.
   - (iv) $r_M(A)$는 $M$의 기저 $B$에 대한 $|A \cap B|$ 가운데 가장 큰 정수이다.
2. (랭크 함수의 성질) $A, B \subseteq E$이고 $e \in E$라 하자.
   - (i) $0 \le r_M(A) \le |A|$이다.
   - (ii) $A \subseteq B$이면 $r_M(A) \le r_M(B)$이다.
   - (iii) (준모듈러 부등식) $r_M(A \cup B) + r_M(A \cap B) \le r_M(A) + r_M(B)$이다.
   - (iv) $r_M(A) \le r_M(A \cup \{e\}) \le r_M(A) + 1$이다.
3. (하나씩 더해 변하지 않으면 한꺼번에 더해도 변하지 않는다) $E$가 유한집합이고 $r : \mathscr{P}(E) \to \mathbb{Z}$가 (2)의 (ii)와 (iii)에서 $r_M$을 $r$로 바꾼 두 조건을 만족한다고 하자. $A, S \subseteq E$이고 모든 $e \in S$에서 $r(A \cup \{e\}) = r(A)$이면 $r(A \cup S) = r(A)$이다. 특히 $r = r_M$일 때 성립한다.
4. (랭크의 조건이 매트로이드를 정한다) $E$가 유한집합이고 $r : \mathscr{P}(E) \to \mathbb{Z}$가 (2)의 (i), (ii), (iii)에서 $r_M$을 $r$로 바꾼 세 조건을 모든 $A, B \subseteq E$에서 만족한다고 하자. 그러면 $r_M = r$인 $E$ 위의 매트로이드 $M$이 정확히 하나 있고, $\mathscr{I}_M = \{A \in \mathscr{P}(E) : r(A) = |A|\}$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z8), (L1)–(L3), 그리고 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets, the collection $\mathscr{I}_M$ of independent sets with conditions (ㄱ), (ㄴ), (ㄷ), and the words independent and dependent are as in the entry on matroids, and bases and $r(M)$ are as in the entry on bases of a matroid. Sets and subsets are as in their entries, $\mathscr{P}(E)$ is the power set, $A \cup B$, $A \cap B$, $A - B$ are the set operations and $|A|$ is the number of elements of a finite set, and "size" means the number of elements. Below, $M$ is a matroid and $E$ is its ground set.

**Rank function.** If $A \subseteq E$, then $\emptyset$ is an independent subset of $A$, and every subset of $A$ has size at most $|A|$. Hence there is a greatest integer among the sizes of the independent subsets of $A$. It is written $r_M(A)$ and called the **rank** of $A$. The function $r_M : \mathscr{P}(E) \to \mathbb{Z}$ is called the **rank function** of $M$.

The following hold.

1. (Rank and independent sets) Let $A \subseteq E$.
   - (i) For every independent subset $I$ of $A$ there is an independent set $J$ with $I \subseteq J \subseteq A$ and $|J| = r_M(A)$. Hence, for an independent subset $J$ of $A$, we have $|J| = r_M(A)$ exactly when there is no $e \in A - J$ for which $J \cup \{e\}$ is independent.
   - (ii) $A$ is independent exactly when $r_M(A) = |A|$.
   - (iii) $r_M(E) = r(M)$. The set $A$ contains a basis of $M$ exactly when $r_M(A) = r_M(E)$.
   - (iv) $r_M(A)$ is the greatest integer among the numbers $|A \cap B|$ for the bases $B$ of $M$.
2. (Properties of the rank function) Let $A, B \subseteq E$ and $e \in E$.
   - (i) $0 \le r_M(A) \le |A|$.
   - (ii) If $A \subseteq B$, then $r_M(A) \le r_M(B)$.
   - (iii) (Submodular inequality) $r_M(A \cup B) + r_M(A \cap B) \le r_M(A) + r_M(B)$.
   - (iv) $r_M(A) \le r_M(A \cup \{e\}) \le r_M(A) + 1$.
3. (If adding one element at a time changes nothing, adding them all at once changes nothing) Let $E$ be a finite set, and suppose that $r : \mathscr{P}(E) \to \mathbb{Z}$ satisfies the two conditions obtained from (ii) and (iii) of (2) by replacing $r_M$ by $r$. If $A, S \subseteq E$ and $r(A \cup \{e\}) = r(A)$ for every $e \in S$, then $r(A \cup S) = r(A)$. In particular this holds for $r = r_M$.
4. (The rank conditions determine a matroid) Let $E$ be a finite set, and suppose that $r : \mathscr{P}(E) \to \mathbb{Z}$ satisfies, for all $A, B \subseteq E$, the three conditions obtained from (i), (ii), (iii) of (2) by replacing $r_M$ by $r$. Then there is exactly one matroid $M$ on $E$ with $r_M = r$, and $\mathscr{I}_M = \{A \in \mathscr{P}(E) : r(A) = |A|\}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z8), (L1)–(L3), and its part 4 (the greatest element of a set of integers that is bounded above).
:::

## 직관

벡터의 모임 $A$가 생성하는 부분공간의 차원은 $A$에서 고를 수 있는 일차독립인 벡터의 최대 개수입니다. 랭크는 이 수를 매트로이드로 옮긴 것입니다. 독립인지 아닌지는 예와 아니요의 두 값뿐이지만 랭크는 $A$가 독립에서 얼마나 떨어져 있는지까지 수로 말해 줍니다. $|A| - r_M(A)$는 $A$에서 원소를 적어도 몇 개 버려야 독립이 되는가입니다.

준모듈러 부등식은 차원의 식 $\dim(U + W) + \dim(U \cap W) = \dim U + \dim W$를 떠올리게 합니다. 등호가 아니라 부등호인 까닭은, 두 모임의 교집합이 생성하는 부분공간이 두 부분공간의 교집합보다 작을 수 있기 때문입니다. 이 부등식은 "이미 가진 것이 많을수록 새 원소가 보태는 것이 적다"는 뜻으로도 읽힙니다. $A \subseteq B$이고 $e \notin B$일 때 $B$와 $A \cup \{e\}$에 부등식을 쓰면 $r_M(B \cup \{e\}) - r_M(B) \le r_M(A \cup \{e\}) - r_M(A)$가 됩니다.

(3)은 그 끝의 경우입니다. $S$의 원소가 하나씩으로는 아무것도 보태지 못하면 모두 모여도 보태지 못합니다. (4)의 증명과 폐포의 성질이 여기에 기댑니다.

## 증명

:::idea
(1)은 매트로이드 항목의 늘리기를 $A$ 안에서 쓴다. 준모듈러 부등식은 $A \cap B$ 안의 가장 큰 독립집합을 $A \cup B$ 안에서 가장 크게 늘린 독립집합 하나로 네 랭크를 모두 비교한다. (3)은 $S$의 크기에 관한 귀납이고, (4)는 (3)으로 (ㄷ)과 $r_M = r$을 얻는다.
:::

:::hint
(2)의 (iii)에서 $A \cap B$ 안의 가장 큰 독립집합 $I$를 $A \cup B$ 안에서 늘려 $J$를 얻었다면, $J \cap (A \cap B)$는 $I$보다 커질 수 없습니다.
:::

:::hint
(4)에서 $r(I) = |I|$이고 $I \cup \{e\}$가 모임에 없으면 $r(I \cup \{e\})$가 될 수 있는 값은 하나뿐입니다.
:::

:::proof
**(1)의 증명.** (i): 정의에 의해 $J_0 \subseteq A$이고 $|J_0| = r_M(A)$인 독립집합 $J_0$이 있고, $|I| \le |J_0|$이다. [[matroid|매트로이드]]의 (1)에 의해 $I \subseteq J \subseteq I \cup J_0 \subseteq A$이고 $|J| = |J_0|$인 독립집합 $J$가 있다. 둘째 문장: $J$가 $A$의 부분집합인 독립집합이라 하자. $|J| = r_M(A)$이고 $e \in A - J$이면 $J \cup \{e\}$는 크기가 $r_M(A) + 1$인 $A$의 부분집합이므로 독립이 아니다. $|J| < r_M(A)$이면 첫 문장에 의해 $J \subseteq J' \subseteq A$이고 $|J'| = r_M(A)$인 독립집합 $J'$이 있고, $e \in J' - J$에 대하여 $J \cup \{e\} \subseteq J'$은 (ㄴ)에 의해 독립이다.

(ii): $A$가 독립이면 $A$ 자신이 $A$의 부분집합인 독립집합이고 $A$의 부분집합의 크기는 $|A|$ 이하이므로 $r_M(A) = |A|$이다. $r_M(A) = |A|$이면 크기가 $|A|$인 $A$의 부분집합 가운데 독립인 것이 있고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 그것은 $A$이다.

(iii): [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (ii)에 의해 독립집합의 크기는 $r(M)$ 이하이고 기저의 크기는 $r(M)$이므로 $r_M(E) = r(M)$이다. $A$가 기저 $B$를 품으면 $r(M) = |B| \le r_M(A)$이고, $A$의 부분집합인 독립집합의 크기도 $r(M)$ 이하이므로 $r_M(A) = r(M)$이다. $r_M(A) = r(M)$이면 크기가 $r(M)$인 독립집합이 $A$ 안에 있고, 같은 (ii)에 의해 그것은 기저이다.

(iv): $B$가 기저이면 $A \cap B$는 $A$의 부분집합인 독립집합이므로 $|A \cap B| \le r_M(A)$이다. $I \subseteq A$이고 $|I| = r_M(A)$인 독립집합 $I$를 품는 기저 $B$가 있고(매트로이드의 기저의 (1)의 (i)), $I \subseteq A \cap B$이므로 $r_M(A) \le |A \cap B|$이다. 따라서 이 $B$에서 두 수가 같다.

**(2)의 증명.** (i)은 정의에서 나온다. (ii): $A \subseteq B$이면 $A$의 부분집합인 독립집합은 $B$의 부분집합이다.

(iii): $I \subseteq A \cap B$이고 $|I| = r_M(A \cap B)$인 독립집합 $I$를 잡는다. (1)의 (i)에 의해 $I \subseteq J \subseteq A \cup B$이고 $|J| = r_M(A \cup B)$인 독립집합 $J$가 있다. $J \cap (A \cap B)$는 $I$를 품고, $A \cap B$의 부분집합인 독립집합이므로 크기가 $|I|$ 이하이다. 따라서 $|J \cap (A \cap B)| = r_M(A \cap B)$이다. $J \cap A$와 $J \cap B$의 합집합은 $J$이고 교집합은 $J \cap (A \cap B)$이므로 [[disjoint-union-count]]의 (3)에 의해
$$
\begin{aligned}
&|J \cap A| + |J \cap B| \\
&\quad = |J| + |J \cap (A \cap B)| \\
&\quad = r_M(A \cup B) + r_M(A \cap B)
\end{aligned}
$$
이다. $J \cap A$와 $J \cap B$는 독립이므로 $|J \cap A| \le r_M(A)$이고 $|J \cap B| \le r_M(B)$이다. 두 부등식을 더하면 된다.

(iv): 왼쪽 부등식은 (ii)이다. $I \subseteq A \cup \{e\}$이고 $|I| = r_M(A \cup \{e\})$인 독립집합 $I$를 잡으면, $I - \{e\}$는 $A$의 부분집합인 독립집합이고 크기가 $|I| - 1$ 이상이므로 $|I| - 1 \le r_M(A)$이다.

**(3)의 증명.** $|S|$에 관한 [[mathematical-induction]]을 쓴다. $|S| = 0$이면 $A \cup S = A$이다. $k \ge 0$이고 크기가 $k$인 집합에서 성립한다고 하자. $|S| = k + 1$이면 $e \in S$를 하나 잡고 $S' = S - \{e\}$로 둔다. $S'$에 귀납 가정을 쓰면 $r(A \cup S') = r(A)$이다. $X = A \cup S'$, $Y = A \cup \{e\}$로 두면 $X \cup Y = A \cup S$이고, $e \notin S'$이므로 $X \cap Y = A \cup (S' \cap \{e\}) = A$이다. (iii)의 조건에 의해
$$
\begin{aligned}
&r(A \cup S) + r(A) \\
&\quad \le r(A \cup S') + r(A \cup \{e\}) \\
&\quad = r(A) + r(A)
\end{aligned}
$$
이므로 $r(A \cup S) \le r(A)$이다. (ii)의 조건에 의해 $r(A) \le r(A \cup S)$이므로 두 값은 같다. $r_M$은 (2)에 의해 두 조건을 만족한다.

**(4)의 증명.** $\mathscr{I} = \{A \in \mathscr{P}(E) : r(A) = |A|\}$라 하자. (i)의 조건에 의해 $0 \le r(\emptyset) \le 0$이므로 $r(\emptyset) = 0$이다.

*첫째, $(E, \mathscr{I})$는 매트로이드이다.* $r(\emptyset) = 0 = |\emptyset|$이므로 (ㄱ)이 성립한다. (ㄴ): $I \in \mathscr{I}$이고 $J \subseteq I$라 하자. $J$와 $I - J$에 (iii)의 조건을 쓰면
$$
\begin{aligned}
|I| &= r(I) + r(\emptyset) \\
&\le r(J) + r(I - J)
\end{aligned}
$$
이다. $r(J) < |J|$라고 가정하면 $r(I - J) \le |I - J|$이므로 오른쪽은 $|J| + |I - J| = |I|$보다 작아 모순이다. $r(J) \le |J|$이므로 $r(J) = |J|$이고 $J \in \mathscr{I}$이다.

다음을 먼저 보인다.

- $I \in \mathscr{I}$, $e \in E - I$이고 $I \cup \{e\} \notin \mathscr{I}$이면 $r(I \cup \{e\}) = r(I)$이다. ($*$)

$|I| = r(I) \le r(I \cup \{e\}) \le |I \cup \{e\}| = |I| + 1$이고 $r(I \cup \{e\}) \ne |I| + 1$이므로 $r(I \cup \{e\}) < |I| + 1$이다. (Z1)에 의해 $r(I \cup \{e\}) \le |I|$이고, 따라서 $r(I \cup \{e\}) = |I| = r(I)$이다.

(ㄷ): $I, J \in \mathscr{I}$이고 $|I| < |J|$인데 $I \cup \{e\} \in \mathscr{I}$인 $e \in J - I$가 없다고 가정하자. ($*$)에 의해 모든 $e \in J - I$에서 $r(I \cup \{e\}) = r(I)$이므로, (3)을 $S = J - I$에 쓰면 $r(I \cup J) = r(I) = |I|$이다. 그런데 $|I| < |J| = r(J) \le r(I \cup J)$이므로 모순이다. 따라서 $M = (E, \mathscr{I})$는 매트로이드이다.

*둘째, $r_M = r$이다.* $A \subseteq E$라 하고 $I \subseteq A$, $|I| = r_M(A)$인 $I \in \mathscr{I}$를 잡는다. (1)의 (i)에 의해 $I \cup \{e\} \in \mathscr{I}$인 $e \in A - I$는 없으므로, ($*$)에 의해 모든 $e \in A - I$에서 $r(I \cup \{e\}) = r(I)$이다. (3)에 의해 $r(A) = r(I \cup (A - I)) = r(I) = |I| = r_M(A)$이다.

*셋째, 하나뿐이다.* $N$이 $r_N = r$인 $E$ 위의 매트로이드이면 (1)의 (ii)에 의해 $\mathscr{I}_N = \{A \in \mathscr{P}(E) : r(A) = |A|\} = \mathscr{I}$이므로 $N = M$이다.
:::

## 예시와 반례

:::example[균등 매트로이드의 랭크 함수]
$U_{k,n}$에서 $A$의 랭크는 $|A|$와 $k$ 가운데 크지 않은 쪽입니다. $|A| \le k$이면 $A$가 독립이고, $|A| \ge k$이면 $A$ 안에 크기 $k$인 독립집합이 있고 그보다 큰 것은 없습니다. $U_{2,4}$에서 $A = \{1, 2\}$, $B = \{3, 4\}$로 두면 준모듈러 부등식의 왼쪽은 $2 + 0$, 오른쪽은 $2 + 2$여서 등호가 성립하지 않습니다.
:::

:::example[두 묶음에서 하나씩 고르는 매트로이드의 랭크]
$E = \{1, 2, 3, 4\}$이고 기저가 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$인 매트로이드에서 $A$의 랭크는 $\{1, 2\}$와 $\{3, 4\}$ 가운데 $A$와 만나는 묶음의 개수입니다. $r_M(\{1, 2\}) = 1$이고 $r_M(\{1, 2, 3\}) = 2$입니다. $A = \{1\}$에 $2$를 더해도 랭크는 $1$ 그대로이고 $3$을 더하면 $2$가 됩니다.
:::

:::counterexample[준모듈러 부등식이 없는 함수]
$E = \{1, 2, 3\}$이고, $r(A)$가 $|A| \le 1$이면 $|A|$, $A = \{1, 2\}$이면 $2$, $\{1, 3\}$과 $\{2, 3\}$에서는 $1$, $E$에서는 $2$라 합시다. (2)의 (i)과 (ii)의 조건은 성립합니다. 그러나 $A = \{1, 3\}$, $B = \{2, 3\}$이면 $r(A \cup B) + r(A \cap B) = 2 + 1 = 3$이고 $r(A) + r(B) = 2$여서 (iii)의 조건이 성립하지 않습니다. $r(A) = |A|$인 부분집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$이고, $\{3\}$을 $\{1, 2\}$의 원소로 늘릴 수 없으므로 매트로이드가 아닙니다.
:::

:::counterexample[하나씩 늘지 않는 함수]
$E = \{1\}$이고 $r(\emptyset) = 0$, $r(\{1\}) = 2$라 합시다. (2)의 (ii)와 (iii)의 조건은 성립하지만 $r(\{1\}) \le 1$이 아니므로 (i)의 조건이 깨집니다. 따라서 이 $r$은 어떤 매트로이드의 랭크 함수도 아닙니다.
:::

## 확인 질문

:::check[$r_M(A) = 0$인 $A$는 어떤 집합인가?]
$A$의 부분집합 가운데 독립인 것이 $\emptyset$뿐인 집합입니다. 곧 모든 $e \in A$에서 $\{e\}$가 종속인 집합입니다. 하나라도 $\{e\}$가 독립이면 랭크가 $1$ 이상이기 때문입니다. $A = \emptyset$도 여기에 들어갑니다.
:::

:::check[랭크가 $2$이고 크기가 $5$인 집합에서 원소를 하나 빼면 랭크는 얼마가 될 수 있는가?]
$1$이나 $2$입니다. (2)의 (iv)를 $A - \{e\}$에 쓰면 $r_M(A - \{e\}) \le 2 \le r_M(A - \{e\}) + 1$이기 때문입니다. $U_{2,5}$에서는 $2$이고, 독립집합이 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{1, 5\}$와 그 부분집합인 매트로이드에서 $1$을 빼면 $1$입니다.
:::

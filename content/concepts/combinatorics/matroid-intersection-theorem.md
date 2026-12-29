---
title: 매트로이드 교집합 정리
title_en: Matroid Intersection Theorem
aliases: [매트로이드 교집합 정리, 에드먼즈의 매트로이드 교집합 정리, 공통 독립집합, matroid intersection theorem, Edmonds' matroid intersection theorem, common independent set]
kind: theorem
field: combinatorics
msc: ["05B35", "90C27"]
level: undergrad
summary: 같은 집합 위의 두 매트로이드에서 모두 독립인 집합의 크기의 최댓값은, 바탕 집합을 둘로 나누어 한쪽의 첫째 랭크와 다른 쪽의 둘째 랭크를 더한 값의 최솟값과 같다. 한 원소를 삭제한 것과 축약한 것에 귀납 가정을 쓰고 준모듈러 부등식으로 합쳐 증명한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, matroid, rank-function-of-a-matroid, loops-and-parallel-elements, minors-of-a-matroid]
proof: full
sources:
  - ref: nelson-matroid-lean
    loc: "Matroid/Intersection.lean:19 (ncard_le_rk_add_rk), 26 (등호일 때의 기저), 41 (exists_common_ind_aux), 100 (exists_common_ind), 142 (matroid_intersection_minmax)"
    checked: original
    note: "(1)과 (2)의 형식 증명이다. 바탕 집합의 크기에 관한 귀납으로 삭제와 축약에 귀납 가정을 쓰는 길이며 이 항목의 증명도 같은 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립은 [[matroid]], 랭크 $r_M$과 준모듈러 부등식은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 삭제 $M - A$와 축약 $M/A$는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다.

$M_1$과 $M_2$는 바탕 집합이 같은 두 매트로이드이고 $E$는 그 바탕 집합이다. $r_1 = r_{M_1}$, $r_2 = r_{M_2}$로 쓴다.

**공통 독립집합.** $I \subseteq E$가 $M_1$에서도 독립이고 $M_2$에서도 독립이면 $I$를 $M_1$과 $M_2$의 **공통 독립집합**(common independent set)이라 한다. $\emptyset$은 언제나 공통 독립집합이다. 공통 독립집합 전체의 모임은 매트로이드의 독립집합의 모임이 아닐 수 있다.

다음이 성립한다.

1. (한쪽 부등식) $I$가 공통 독립집합이고 $A \subseteq E$이면
   $$
   |I| \le r_1(A) + r_2(E - A)
   $$
   이다.
2. (매트로이드 교집합 정리) $|I| = r_1(A) + r_2(E - A)$인 공통 독립집합 $I$와 $A \subseteq E$가 있다. 따라서 공통 독립집합의 크기의 가장 큰 값은 $A$가 $E$의 부분집합 전체를 움직일 때 $r_1(A) + r_2(E - A)$의 가장 작은 값과 같다.
3. (등호가 성립하는 쌍) $I$가 공통 독립집합이고 $A \subseteq E$이며 $|I| = r_1(A) + r_2(E - A)$라 하자. 그러면 모든 공통 독립집합 $J$에서 $|J| \le |I|$이고, 모든 $A' \subseteq E$에서 $r_1(A) + r_2(E - A) \le r_1(A') + r_2(E - A')$이다. 또 $|I \cap A| = r_1(A)$이고 $|I - A| = r_2(E - A)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)과 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets and independent sets are as in the entry on matroids; the rank $r_M$ and the submodular inequality, loops, the deletion $M - A$ and the contraction $M/A$ are as in their entries. The number of elements of a finite set $A$ is written $|A|$.

Let $M_1$ and $M_2$ be two matroids with the same ground set, and let $E$ be that ground set. We write $r_1 = r_{M_1}$ and $r_2 = r_{M_2}$.

**Common independent sets.** If $I \subseteq E$ is independent in $M_1$ and also independent in $M_2$, we call $I$ a **common independent set** of $M_1$ and $M_2$. $\emptyset$ is always a common independent set. The collection of all common independent sets need not be the collection of independent sets of a matroid.

The following hold.

1. (One inequality) If $I$ is a common independent set and $A \subseteq E$, then
   $$
   |I| \le r_1(A) + r_2(E - A).
   $$
2. (Matroid intersection theorem) There are a common independent set $I$ and $A \subseteq E$ with $|I| = r_1(A) + r_2(E - A)$. Hence the largest size of a common independent set is equal to the smallest value of $r_1(A) + r_2(E - A)$ as $A$ ranges over all subsets of $E$.
3. (Pairs with equality) Let $I$ be a common independent set and $A \subseteq E$ with $|I| = r_1(A) + r_2(E - A)$. Then $|J| \le |I|$ for every common independent set $J$, and $r_1(A) + r_2(E - A) \le r_1(A') + r_2(E - A')$ for every $A' \subseteq E$. Moreover, $|I \cap A| = r_1(A)$ and $|I - A| = r_2(E - A)$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and also items 3 (least element of a set of integers bounded below) and 4 (greatest element of a set of integers bounded above) of that entry.
:::

## 직관

규칙이 하나이면 욕심껏 고르면 됩니다. 규칙이 둘이면 이야기가 달라집니다. 두 규칙을 모두 지키는 선택 가운데 더 늘릴 수 없는 것이라도 가장 큰 것이 아닐 수 있습니다. 이분 그래프의 매칭이 그런 예입니다. 왼쪽 꼭짓점마다 변을 하나까지, 오른쪽 꼭짓점마다 변을 하나까지라는 두 규칙이 저마다 매트로이드이고, 둘을 모두 지키는 것이 매칭입니다.

그래도 가장 큰 것인지 확인하는 방법은 있습니다. 바탕 집합을 $A$와 $E - A$로 나눕니다. 첫째 규칙 때문에 $A$에서는 $r_1(A)$개까지만 고를 수 있고, 둘째 규칙 때문에 $E - A$에서는 $r_2(E - A)$개까지만 고를 수 있습니다. 그러므로 합이 상한입니다. 어떤 나눔에서 상한과 크기가 맞으면 더 볼 것이 없습니다. 정리는 그런 나눔이 언제나 있다고 말합니다.

증명은 원소 하나를 두고 두 갈래를 봅니다. 그 원소를 쓰지 않는 경우와 반드시 쓰는 경우입니다. 두 경우에서 모두 $k$개를 고르지 못한다면, 각 경우에 고르지 못하게 막는 나눔이 하나씩 있습니다. 준모듈러 부등식은 그 두 나눔을 섞어 새로운 두 나눔을 만드는데, 그 값의 합이 너무 작아서 $k$가 상한의 최솟값이라는 것에 어긋납니다.

## 증명

:::idea
$|E|$에 관한 귀납이다. 두 매트로이드에서 모두 고리가 아닌 $e$가 있으면 $M_1 - \{e\}$, $M_2 - \{e\}$와 $M_1/\{e\}$, $M_2/\{e\}$에 귀납 가정을 쓴다. 크기가 $k$인 공통 독립집합이 없다면 두 쌍에서 나온 부등식의 합이 $2k - 1$ 이하인데, 준모듈러 부등식을 쓰면 $2k$ 이상이다.
:::

:::hint
모든 원소가 $M_1$의 고리이거나 $M_2$의 고리이면 어떤 $A$를 잡아야 합니까?
:::

:::hint
$A_1$과 $A_2$가 $e$를 포함하지 않는 $E$의 부분집합일 때, $E - (A_1 \cup \{e\})$와 $E - A_2$의 합집합과 교집합을 $E$에서의 여집합으로 적어 보십시오.
:::

:::proof
**(1)의 증명.** $I \cap A$는 $A$의 부분집합인 $M_1$의 독립집합이고 $I - A$는 $E - A$의 부분집합인 $M_2$의 독립집합이다. 따라서 $|I| = |I \cap A| + |I - A| \le r_1(A) + r_2(E - A)$이다.

**(3)의 증명.** $J$가 공통 독립집합이면 (1)에 의해 $|J| \le r_1(A) + r_2(E - A) = |I|$이다. $A' \subseteq E$이면 (1)에 의해 $r_1(A) + r_2(E - A) = |I| \le r_1(A') + r_2(E - A')$이다. 또 $|I \cap A| \le r_1(A)$이고 $|I - A| \le r_2(E - A)$인데 왼쪽의 합과 오른쪽의 합이 같으므로 두 부등식은 모두 등식이다.

**(2)의 증명.** 첫 문장을 보이면 둘째 문장은 (3)에서 나온다. $|E|$에 관한 [[mathematical-induction|귀납법]]을 쓴다. 바탕 집합의 크기가 $|E|$보다 작은 모든 쌍에서 첫 문장이 성립한다고 하자. $r_1(A) + r_2(E - A)$ ($A \subseteq E$)의 가장 작은 값을 $k$라 한다. 크기가 $k$ 이상인 공통 독립집합이 있으면 (1)에 의해 그 크기는 정확히 $k$이므로 첫 문장이 성립한다.

*첫째 경우: 모든 $e \in E$가 $M_1$의 고리이거나 $M_2$의 고리이다($E = \emptyset$인 경우를 포함한다).* $A$를 $M_1$의 고리 전체의 집합이라 하자. $A$의 부분집합인 $M_1$의 독립집합은 $\emptyset$뿐이므로 $r_1(A) = 0$이다. $E - A$의 원소는 모두 $M_2$의 고리이므로 $r_2(E - A) = 0$이다. $I = \emptyset$으로 두면 등식이 성립한다.

*둘째 경우: $M_1$의 고리도 아니고 $M_2$의 고리도 아닌 $e \in E$가 있다.* $E' = E - \{e\}$라 하자. 크기가 $k$ 이상인 공통 독립집합이 없다고 가정하고 모순을 얻는다.

$M_1 - \{e\}$와 $M_2 - \{e\}$의 공통 독립집합은 $M_1$과 $M_2$의 공통 독립집합이므로 크기가 $k - 1$ 이하이다. 귀납 가정과, 제한의 랭크가 처음의 랭크와 같다는 것([[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (1)의 (i))에 의해
$$
r_1(A_1) + r_2(E' - A_1) \le k - 1
$$
인 $A_1 \subseteq E'$이 있다.

$I'$이 $M_1/\{e\}$와 $M_2/\{e\}$의 공통 독립집합이면, $e$가 두 매트로이드에서 모두 고리가 아니므로 같은 항목의 (2)의 (i)에 의해 $I' \cup \{e\}$는 $M_1$과 $M_2$의 공통 독립집합이다. 따라서 $|I'| + 1 \le k - 1$이다. 귀납 가정에 의해 $M_1/\{e\}$에서 $A_2$의 랭크와 $M_2/\{e\}$에서 $E' - A_2$의 랭크의 합이 $k - 2$ 이하인 $A_2 \subseteq E'$이 있다. $A_0 = A_2 \cup \{e\}$라 하면 $(E' - A_2) \cup \{e\} = E - A_2$이고 $r_1(\{e\}) = r_2(\{e\}) = 1$이므로, 축약의 랭크의 정의에 의해
$$
\begin{aligned}
&\bigl(r_1(A_0) - 1\bigr) \\
&\quad + \bigl(r_2(E - A_2) - 1\bigr) \le k - 2
\end{aligned}
$$
이다. 곧 $r_1(A_0) + r_2(E - A_2) \le k$이다. 두 부등식을 더하면
$$
\begin{aligned}
&r_1(A_1) + r_1(A_0) \\
&\quad + r_2(E' - A_1) + r_2(E - A_2) \\
&\quad \le 2k - 1 \qquad (*)
\end{aligned}
$$
이다.

이제 왼쪽을 아래에서 어림한다. $P = A_1 \cap A_2$, $Q = A_1 \cup A_2 \cup \{e\}$라 하자. $e \notin A_1$이므로 $A_1 \cap A_0 = P$이고, $A_1 \cup A_0 = Q$이다. 준모듈러 부등식에 의해
$$
r_1(A_1) + r_1(A_0) \ge r_1(P) + r_1(Q)
$$
이다. $E' - A_1 = E - (A_1 \cup \{e\})$이므로, $e \notin A_2$를 써서
$$
\begin{aligned}
&(E' - A_1) \cup (E - A_2) \\
&\quad = E - \bigl((A_1 \cup \{e\}) \cap A_2\bigr) \\
&\quad = E - P, \\
&(E' - A_1) \cap (E - A_2) \\
&\quad = E - (A_1 \cup \{e\} \cup A_2) \\
&\quad = E - Q
\end{aligned}
$$
이다. 준모듈러 부등식에 의해
$$
\begin{aligned}
&r_2(E' - A_1) + r_2(E - A_2) \\
&\quad \ge r_2(E - P) + r_2(E - Q)
\end{aligned}
$$
이다. 두 부등식을 더하면 $(*)$의 왼쪽은
$$
\begin{aligned}
&\bigl(r_1(P) + r_2(E - P)\bigr) \\
&\quad + \bigl(r_1(Q) + r_2(E - Q)\bigr)
\end{aligned}
$$
이상이고, $k$가 가장 작은 값이므로 이것은 $2k$ 이상이다. $(*)$에 모순이다. 따라서 크기가 $k$ 이상인 공통 독립집합이 있다.
:::

## 예시와 반례

:::example[두 분할 매트로이드]
$E = \{1, 2, 3\}$이라 하고, $M_1$에서는 $\{1, 2\}$에서 많아야 하나와 $\{3\}$에서 많아야 하나를 고른 것이, $M_2$에서는 $\{2, 3\}$에서 많아야 하나와 $\{1\}$에서 많아야 하나를 고른 것이 독립이라 합시다. 공통 독립집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 3\}$이고 가장 큰 크기는 $2$입니다. $A = E$이면 $r_1(E) + r_2(\emptyset) = 2$이므로 상한과 맞습니다.
:::

:::counterexample[공통 독립집합의 모임은 매트로이드가 아닐 수 있다]
위의 예에서 $\{2\}$와 $\{1, 3\}$은 공통 독립집합이지만 $\{1, 2\}$는 $M_1$에서, $\{2, 3\}$은 $M_2$에서 종속입니다. 그래서 $\{2\}$를 $\{1, 3\}$의 원소로 늘릴 수 없고 매트로이드의 조건 (ㄷ)이 깨집니다. $\{2\}$는 더 늘릴 수 없지만 가장 큰 공통 독립집합은 아닙니다.
:::

:::counterexample[두 매트로이드의 랭크의 작은 쪽이 답은 아니다]
$E = \{1, 2, 3, 4\}$이고 $M_1$의 기저는 $\{1, 2\}$ 하나, $M_2$의 기저는 $\{3, 4\}$ 하나라 합시다. 두 매트로이드의 랭크는 모두 $2$이지만 공통 독립집합은 $\emptyset$뿐입니다. $A = \{3, 4\}$로 두면 $r_1(A) = 0$이고 $r_2(E - A) = r_2(\{1, 2\}) = 0$이므로 상한도 $0$입니다.
:::

## 확인 질문

:::check[$M_1 = M_2$이면 정리는 무엇을 말하는가?]
공통 독립집합은 $M_1$의 독립집합이므로 가장 큰 크기는 $r_1(E)$입니다. $A = E$일 때 상한이 $r_1(E) + r_1(\emptyset) = r_1(E)$이므로 맞습니다. 다른 $A$에서 $r_1(A) + r_1(E - A) \ge r_1(E)$라는 것은 준모듈러 부등식입니다.
:::

:::check[증명의 둘째 경우에서 $e$가 $M_2$의 고리이면 어디가 막히는가?]
$M_2/\{e\}$에서 독립인 $I'$에 $e$를 더한 것이 $M_2$에서 독립이 아닙니다. 또 $r_2(\{e\}) = 0$이므로 축약의 랭크에서 $1$을 뺄 수 없습니다.
:::

---
title: 쌍대 매트로이드
title_en: Dual Matroid
aliases: [쌍대 매트로이드, 매트로이드의 쌍대, 직교 매트로이드, dual matroid, matroid duality, orthogonal matroid, corank function]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드의 기저의 여집합 전체는 다시 어떤 매트로이드의 기저 전체이다. 이 매트로이드를 쌍대 매트로이드라 한다. 쌍대의 쌍대는 처음 매트로이드이고, 쌍대의 랭크 함수는 처음의 랭크 함수로 적힌다. 고리와 쌍대고리는 쌍대에서 서로 바뀐다.
requires: [set, subset, set-operations, power-set, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, matroid, bases-of-a-matroid, rank-function-of-a-matroid, loops-and-parallel-elements]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.4 Basic constructions, Proposition/Definition 7.4.1, Proposition 7.4.2 와 그 뒤의 문장, p.115"
    checked: original
    note: "기저의 여집합으로 쌍대를 정하고, 쌍대의 쌍대가 처음 매트로이드이며 고리가 쌍대의 쌍대고리라고 적는다. 증명은 없다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "5.3 Duality, Definition 5.4 와 그 뒤의 문단, p.17; Section 4, Example 4.8, p.13"
    checked: original
    note: "쌍대를 (3)의 랭크 함수로 정하고 기저가 여집합임을 뒤에 적는다. 이 항목은 거꾸로 기저로 정하고 랭크 함수를 얻는다. 균등 매트로이드의 쌍대와, 고리와 쌍대고리가 바뀐다는 것도 그 문단에 있다. Example 4.8 은 생성 숲의 여집합을 기저로 하는 매트로이드를 다룬다. 예시 '삼각형의 쌍대'가 그 한 경우이다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Dual.lean:119 (dual_indep_iff_exists), 144 (setOfPred_dual_isBase_eq), 153 (dual_dual); Mathlib/Combinatorics/Matroid/Constructions.lean:144, 147 (자유 매트로이드의 쌍대); Mathlib/Combinatorics/Matroid/Loop.lean:502, 506 (고리와 쌍대고리)"
    checked: original
    note: "쌍대의 독립집합을 어떤 기저와 만나지 않는 집합으로 정하고, 기저가 여집합이라는 것과 쌍대의 쌍대가 처음 매트로이드라는 것을 형식 증명한다. (1)의 독립집합의 조건이 이것이다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.4"
    checked: original
    note: "기저의 여집합으로 쌍대를 정하고 쌍대고리를 쌍대의 고리로 정한다. 평면그래프의 매트로이드의 쌍대가 쌍대 그래프의 매트로이드라는 것을 그림의 예와 함께 적는다. 증명은 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립, 균등 매트로이드 $U_{k,n}$, 자유 매트로이드, 동형은 [[matroid]]의 것이고, 기저, 기저 전체의 집합 $\mathscr{B}_M$과 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리와 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**쌍대 매트로이드.** $E$ 위의 매트로이드로서 기저 전체의 집합이 $\{E - B : B \in \mathscr{B}_M\}$인 것을 $M$의 **쌍대 매트로이드**(dual matroid)라 하고 $M^{*}$로 쓴다. 아래 (1)에 의해 이런 매트로이드는 정확히 하나 있다. 벡터공간의 쌍대공간 $V^{\vee}$와 다른 것이다.

다음이 성립한다. 아래에서 $A \subseteq E$이다.

1. (있고 하나뿐이다) $\mathscr{B}_N = \{E - B : B \in \mathscr{B}_M\}$인 $E$ 위의 매트로이드 $N$이 정확히 하나 있다. 다음 조건은 서로 같다: $A$가 $M^{*}$에서 독립이다. $A \cap B = \emptyset$인 $M$의 기저 $B$가 있다. $r_M(E - A) = r_M(E)$이다.
2. (쌍대의 쌍대) $(M^{*})^{*} = M$이다.
3. (쌍대의 랭크)
   $$
   \begin{aligned}
   r_{M^{*}}(A) &= |A| - r_M(E) \\
   &\quad + r_M(E - A)
   \end{aligned}
   $$
   이다. 특히 $r(M) + r(M^{*}) = |E|$이다.
4. (예와 고리)
   - (i) $0 \le k \le n$이면 $U_{k,n}^{*} = U_{n-k,n}$이다. $E$ 위의 자유 매트로이드의 쌍대는 독립집합이 $\emptyset$뿐인 매트로이드이다.
   - (ii) $e \in E$가 $M$의 고리인 것은 정확히 $M^{*}$의 쌍대고리일 때이고, $M$의 쌍대고리인 것은 정확히 $M^{*}$의 고리일 때이다.
5. (동형) $\varphi$가 $M$에서 매트로이드 $N$으로의 동형이면 $\varphi$는 $M^{*}$에서 $N^{*}$로의 동형이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, independent sets, the uniform matroids $U_{k,n}$, free matroids and isomorphisms are as in the entry on matroids; bases, the set $\mathscr{B}_M$ of all bases and $r(M)$, the rank $r_M$, loops and coloops are as in their entries. $A - B$ is the set difference, and the number of elements of a finite set $A$ is written $|A|$. Below, $M$ is a matroid and $E$ is its ground set.

**Dual matroid.** The matroid on $E$ whose set of all bases is $\{E - B : B \in \mathscr{B}_M\}$ is called the **dual matroid** of $M$ and is written $M^{*}$. By (1) below there is exactly one such matroid. It is different from the dual space $V^{\vee}$ of a vector space.

The following hold. Below, $A \subseteq E$.

1. (Existence and uniqueness) There is exactly one matroid $N$ on $E$ with $\mathscr{B}_N = \{E - B : B \in \mathscr{B}_M\}$. The following conditions are equivalent: $A$ is independent in $M^{*}$. There is a basis $B$ of $M$ with $A \cap B = \emptyset$. $r_M(E - A) = r_M(E)$.
2. (The dual of the dual) $(M^{*})^{*} = M$.
3. (Rank of the dual)
   $$
   \begin{aligned}
   r_{M^{*}}(A) &= |A| - r_M(E) \\
   &\quad + r_M(E - A)
   \end{aligned}.
   $$
   In particular, $r(M) + r(M^{*}) = |E|$.
4. (Examples and loops)
   - (i) If $0 \le k \le n$, then $U_{k,n}^{*} = U_{n-k,n}$. The dual of the free matroid on $E$ is the matroid whose only independent set is $\emptyset$.
   - (ii) $e \in E$ is a loop of $M$ exactly when it is a coloop of $M^{*}$, and a coloop of $M$ exactly when it is a loop of $M^{*}$.
5. (Isomorphisms) If $\varphi$ is an isomorphism from $M$ to a matroid $N$, then $\varphi$ is an isomorphism from $M^{*}$ to $N^{*}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

기저를 고르는 일은 무엇을 남길지 정하는 일이면서 무엇을 버릴지 정하는 일이기도 합니다. 쌍대 매트로이드는 버리는 쪽을 보는 것입니다. 연결 그래프에서 생성나무를 고를 때, 남기는 변 대신 지우는 변의 모임을 보면 "이 변들을 지워도 그래프가 이어져 있다"는 것이 독립입니다.

랭크의 식은 이렇게 읽습니다. $A$를 되도록 많이 버리고 싶습니다. $A$에서 꼭 남겨야 하는 원소의 개수는 $E - A$만으로 채우지 못하는 랭크 $r_M(E) - r_M(E - A)$입니다. 버릴 수 있는 최대 개수는 $|A|$에서 이것을 뺀 것입니다.

쌍대가 언제나 다시 매트로이드이고 두 번 하면 제자리로 돌아온다는 것이 이 이론의 편리한 점입니다. 매트로이드에 관한 정리는 모두 쌍대에도 성립하므로, 정리 하나를 증명하면 기저의 여집합으로 옮긴 정리를 덤으로 얻습니다. 그래프에서는 매트로이드 $M(G)$의 쌍대가 다시 그래프에서 나온다는 보장이 없습니다. 그래서 쌍대는 그래프가 아니라 매트로이드에서 이야기합니다.

## 증명

:::idea
기저의 교환 조건을 여집합으로 옮기면 "반대쪽의 교환"이 된다. 이것은 이미 증명한 사실이므로 여집합의 모임도 기저의 조건을 만족한다. 랭크는 기저 $B$를 바꾸어 가며 $|A \cap (E - B)|$를 가장 크게 하는 문제이다.
:::

:::hint
$x \in (E - B_1) - (E - B_2)$는 $x$가 $B_1$과 $B_2$ 가운데 어디에 있다는 말입니까?
:::

:::hint
$|A \cap (E - B)|$를 $|A|$, $r_M(E)$, $|(E - A) \cap B|$로 적어 보십시오.
:::

:::proof
**(1)의 증명.** $\mathscr{B}' = \{E - B : B \in \mathscr{B}_M\}$이라 하자. $\mathscr{B}_M \ne \emptyset$이므로 $\mathscr{B}' \ne \emptyset$이다. $B_1, B_2 \in \mathscr{B}_M$이고 $x \in (E - B_1) - (E - B_2)$라 하자. 곧 $x \in B_2 - B_1$이다. [[bases-of-a-matroid|매트로이드의 기저]]의 (3)을 $B_2$, $B_1$의 차례로 쓰면 $(B_1 - \{y\}) \cup \{x\} \in \mathscr{B}_M$인 $y \in B_1 - B_2$가 있다. 이 기저의 여집합은
$$
\bigl((E - B_1) - \{x\}\bigr) \cup \{y\}
$$
이고 $y \in (E - B_2) - (E - B_1)$이다. 따라서 $\mathscr{B}'$은 같은 항목의 (4)의 교환 조건을 만족하고, 그 (4)에 의해 $\mathscr{B}_N = \mathscr{B}'$인 매트로이드 $N$이 정확히 하나 있다.

같은 (4)에 의해 $A$가 $M^{*}$에서 독립인 것은 $A \subseteq E - B$, 곧 $A \cap B = \emptyset$인 $B \in \mathscr{B}_M$이 있는 것과 같다. 이것은 $E - A$가 $M$의 기저를 품는 것이고, [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (iii)에 의해 $r_M(E - A) = r_M(E)$와 같다.

**(2)의 증명.** $E - (E - B) = B$이므로 $(M^{*})^{*}$의 기저 전체의 집합은 $\mathscr{B}_M$이다. 기저 전체의 집합이 같은 두 매트로이드는 같다([[bases-of-a-matroid|매트로이드의 기저]]의 (4)).

**(3)의 증명.** $B \in \mathscr{B}_M$이라 하자. $A \cap (E - B) = A - (A \cap B)$이고 $A \cap B = B - ((E - A) \cap B)$이므로 [[disjoint-union-count]]의 (2)에 의해
$$
\begin{aligned}
&|A \cap (E - B)| \\
&\quad = |A| - |A \cap B| \\
&\quad = |A| - r_M(E) + |(E - A) \cap B|
\end{aligned}
$$
이다. 여기서 $|B| = r(M) = r_M(E)$를 썼다. [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (iv)에 의해 왼쪽의 가장 큰 값은 $r_{M^{*}}(A)$이고, $|(E - A) \cap B|$의 가장 큰 값은 $r_M(E - A)$이다. 나머지 항은 $B$에 따라 달라지지 않으므로 식이 성립한다. $A = E$로 두면 $r_{M^{*}}(E) = |E| - r_M(E) + r_M(\emptyset) = |E| - r_M(E)$이다.

**(4)의 증명.** (i): $U_{k,n}$의 기저는 크기가 $k$인 부분집합 전부이고, 그 여집합은 크기가 $n - k$인 부분집합 전부이다. 이것은 $U_{n-k,n}$의 기저 전체의 집합이다. 자유 매트로이드의 기저는 $E$ 하나이므로 쌍대의 기저는 $\emptyset$ 하나이다.

(ii): $e$가 $M$의 고리인 것은 $e$가 $M$의 어느 기저에도 속하지 않는 것이고([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (1)), 이것은 $e$가 $M^{*}$의 모든 기저 $E - B$에 속하는 것이다. 곧 $e$가 $M^{*}$의 쌍대고리인 것이다. 이것을 $M^{*}$에 쓰면 (2)에 의해 둘째 말이 나온다.

**(5)의 증명.** $F$를 $N$의 바탕 집합이라 하자. 전단사 $\varphi$가 독립집합과 독립집합을 짝지으므로 기저와 기저를 짝짓고, $\varphi(E - B) = F - \varphi(B)$이다. 따라서 $\varphi$는 $M^{*}$의 기저와 $N^{*}$의 기저를 짝짓는다. 독립집합은 기저의 부분집합이므로 $\varphi$는 $M^{*}$에서 $N^{*}$로의 동형이다.
:::

## 예시와 반례

:::example[두 묶음에서 하나씩 고르는 매트로이드]
$E = \{1, 2, 3, 4\}$이고 기저가 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$인 매트로이드의 쌍대는 기저가 차례로 $\{2, 4\}$, $\{2, 3\}$, $\{1, 4\}$, $\{1, 3\}$입니다. 쌍대가 자기 자신과 같습니다. $U_{2,4}$도 그렇습니다.
:::

:::example[삼각형의 쌍대]
$K_3$의 그래프 매트로이드는 $U_{2,3}$과 동형이므로 쌍대는 $U_{1,3}$과 동형입니다. 기저는 변 하나짜리 셋입니다. 삼각형에서 변을 하나 지워도 이어져 있지만 둘을 지우면 끊어진다는 말입니다. $U_{1,3}$에서는 세 원소가 서로 평행하므로, 이것은 고리와 겹친 변이 없는 그래프에서는 나오지 않는 매트로이드입니다.
:::

:::counterexample[쌍대에서 독립은 여집합이 독립이라는 말이 아니다]
$U_{1,3}$에서 $A = \{1\}$이면 $E - A = \{2, 3\}$은 $U_{1,3}$에서 종속이지만 $A$는 쌍대 $U_{2,3}$에서 독립입니다. 쌍대에서 독립인 조건은 여집합이 독립이라는 것이 아니라 여집합이 기저를 품는다는 것입니다.
:::

## 확인 질문

:::check[$r_{M^{*}}(A) = 0$인 $A$는 어떤 집합인가?]
$|A| = r_M(E) - r_M(E - A)$인 집합입니다. $M^{*}$의 고리로만 이루어진 집합이므로 (4)의 (ii)에 의해 $M$의 쌍대고리로만 이루어진 집합입니다.
:::

:::check[$|E|$가 홀수이면 $M^{*} = M$일 수 있는가?]
없습니다. $M^{*} = M$이면 (3)에 의해 $2\,r(M) = |E|$이므로 $|E|$는 짝수입니다.
:::

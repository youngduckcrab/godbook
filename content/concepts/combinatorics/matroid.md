---
title: 매트로이드
title_en: Matroids
aliases: [매트로이드, 매트로이드의 독립집합, 매트로이드의 종속집합, 균등 매트로이드, 자유 매트로이드, 매트로이드의 동형, matroid, independent set of a matroid, uniform matroid]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 유한집합 E 와 E 의 부분집합들의 모임이 세 조건(공집합을 품는다, 부분집합으로 내려간다, 작은 것은 큰 것의 원소를 받아 늘어난다)을 만족하면 매트로이드라 하고, 그 모임의 원소를 독립집합이라 한다. 독립집합은 크기가 자기 이상인 다른 독립집합의 원소를 받아 그 크기까지 늘어난다. 원소가 k 개 이하인 부분집합의 모임은 매트로이드이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, image-and-preimage, image-of-finite-set, preimage-and-set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 An introduction to matroids, Definition 8.3, p.70–71"
    checked: original
    note: "Definition 8.3 은 유한집합 E 와 E 의 부분집합들의 모임의 쌍으로 매트로이드를 정하고 세 조건을 이 항목의 (ㄱ), (ㄴ), (ㄷ)과 같은 순서로 적는다. 셋째 조건은 원소의 개수가 |S| < |T| 인 두 독립집합에서 T − S 의 원소 하나를 S 에 더할 수 있다는 것으로, (ㄷ)과 같다. 71쪽은 셋째 조건 대신 모든 T ⊆ E 에서 T 의 부분집합인 독립집합 가운데 극대인 것의 크기가 같다는 조건을 써도 같다고 적는다. 반례 '더 늘릴 수 없는 것들의 크기가 같아도 모자란다'는 그 조건을 T = E 에서만 요구하면 모자란다는 것을 보인다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, (I1)–(I3), p.111, 동형의 정의, p.113; 7.3 Examples 의 첫 예(균등 매트로이드), p.113"
    checked: original
    note: "(I1), (I2), (I3)은 이 항목의 (ㄱ), (ㄴ), (ㄷ)과 같은 조건이다. 균등 매트로이드를 원소가 n 개인 집합에서 크기 k 의 부분집합 전체를 기저로 하는 것으로 적고 n ≥ k ≥ 1 로 둔다. 이 항목은 k = 0 도 허락하고, 크기가 k 이하인 부분집합 전체를 독립집합의 모임으로 적는다. 이 책은 동형을 기저의 모임으로 정하고(p.113), 이 항목은 독립집합의 모임으로 정한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, Definition 3.2, p.7, Definition 3.7, p.9; Section 4, Example 4.1, p.9–10"
    checked: original
    note: "Definition 3.7 은 독립집합의 조건을 적으면서 셋째 조건을 원소의 개수가 하나 차이 나는 두 독립집합에서만 요구한다. 큰 쪽에서 원소를 덜어 내면 이 항목의 (ㄷ)과 같은 조건이 된다. Definition 3.2 는 랭크 함수를 보존하는 전단사로 동형을 정한다. 첫째 조건은 독립집합의 모임이 공집합이 아니라는 것이고, 둘째 조건과 함께 쓰면 (ㄱ)과 같다. Example 4.1 은 균등 매트로이드이며, 예시 '균등 매트로이드 $U_{2,4}$'의 매트로이드가 원소가 둘인 체 위의 벡터들로는 나타나지 않는다고 적는다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Indep_System.thy:32–39 (locale indep_system); Matroids/Matroid.thy:31–45 (locale matroid 와 보조정리 augment)"
    checked: original
    note: "indep_system 은 바탕 집합이 유한하다는 것과 (ㄱ), (ㄴ)에 해당하는 조건을, matroid 는 원소의 개수가 하나 차이 나는 두 독립집합의 조건을 둔다. 이어지는 보조정리 augment 가 (ㄷ)의 꼴을 끌어낸다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 부분집합, 합집합과 차집합 $A - B$는 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이고, $\mathscr{P}(E)$는 [[power-set]]이다. 유한집합은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 "크기"는 원소의 개수를 뜻한다. 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) 여기 나오는 집합의 크기는 모두 정해진다.

**매트로이드.** $E$가 유한집합이고 $\mathscr{I} \subseteq \mathscr{P}(E)$라 하자. 쌍 $M = (E, \mathscr{I})$가 **매트로이드**(matroid)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (ㄱ) $\emptyset \in \mathscr{I}$이다.
- (ㄴ) $J \in \mathscr{I}$이고 $I \subseteq J$이면 $I \in \mathscr{I}$이다.
- (ㄷ) $I, J \in \mathscr{I}$이고 $|I| < |J|$이면, $I \cup \{e\} \in \mathscr{I}$인 $e \in J - I$가 있다.

이때 $E$를 $M$의 **바탕 집합**(ground set)이라 하고, $M$을 $E$ 위의 매트로이드라 하며, $\mathscr{I}$를 $\mathscr{I}_M$으로도 쓴다. $\mathscr{I}_M$의 원소를 $M$의 **독립집합**(independent set)이라 하고, $E$의 부분집합 가운데 독립집합이 아닌 것을 $M$의 **종속집합**(dependent set)이라 한다. 부분집합이 독립집합이면 "독립이다", 종속집합이면 "종속이다"라고도 한다. 이것은 확률에서 말하는 사건의 독립과 다른 뜻이다.

**동형.** $M$, $N$이 매트로이드이고 바탕 집합이 각각 $E$, $F$라 하자. [[injective-surjective-bijective|전단사]] $\varphi : E \to F$가 $M$에서 $N$으로의 **동형**(isomorphism)인 것은 정확히 모든 $A \subseteq E$에 대하여 $A \in \mathscr{I}_M$인 것과 [[image-and-preimage|상]] $\varphi(A)$가 $\mathscr{I}_N$에 속하는 것이 같은 조건일 때이다. 이런 $\varphi$가 있으면 $M$과 $N$이 **동형이다**라고 한다.

다음이 성립한다.

1. (늘리기) $I$, $J$가 매트로이드 $M$의 독립집합이고 $|I| \le |J|$이면, $I \subseteq I' \subseteq I \cup J$이고 $|I'| = |J|$인 $M$의 독립집합 $I'$이 있다.
2. (균등 매트로이드) $E$가 유한집합이고 $k$가 $0 \le k \le |E|$인 정수이면, $\{A \in \mathscr{P}(E) : |A| \le k\}$를 독립집합의 모임으로 하는 $E$ 위의 매트로이드가 있다. $n$이 $0$ 이상인 정수이고 $E = \{1, \dots, n\}$일 때 이 매트로이드를 $U_{k,n}$으로 쓰고 **균등 매트로이드**(uniform matroid)라 한다. 아래 첨자가 둘인 이 기호는 유니터리군의 기호와 관계가 없다.
3. (양 끝의 경우) $E$가 유한집합이면 $(E, \mathscr{P}(E))$와 $(E, \{\emptyset\})$은 매트로이드이다. 앞의 것을 $E$ 위의 **자유 매트로이드**(free matroid)라 한다.
4. (동형의 기본 성질)
   - (i) 매트로이드 $M$의 바탕 집합 위의 항등함수는 $M$에서 $M$으로의 동형이다. 동형의 역함수는 동형이고, 두 동형의 합성은 동형이다.
   - (ii) $M$이 $E$ 위의 매트로이드이고 $\varphi : E \to F$가 전단사이면, $\varphi$가 $M$에서 $N$으로의 동형이 되는 $F$ 위의 매트로이드 $N$이 정확히 하나 있고, $\mathscr{I}_N = \{K \in \mathscr{P}(F) : \varphi^{-1}(K) \in \mathscr{I}_M\}$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Sets, subsets, unions and differences $A - B$ are as in the entries on sets, subsets and set operations, and $\mathscr{P}(E)$ is the power set. Finite sets are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on its uniqueness. Below, "size" means the number of elements. Since a subset of a finite set is finite (part (1) of the entry on subsets of a finite set), the size of every set occurring here is defined.

**Matroid.** Let $E$ be a finite set and $\mathscr{I} \subseteq \mathscr{P}(E)$. The pair $M = (E, \mathscr{I})$ is a **matroid** exactly when all three of the following conditions hold.

- (ㄱ) $\emptyset \in \mathscr{I}$.
- (ㄴ) If $J \in \mathscr{I}$ and $I \subseteq J$, then $I \in \mathscr{I}$.
- (ㄷ) If $I, J \in \mathscr{I}$ and $|I| < |J|$, then there is $e \in J - I$ with $I \cup \{e\} \in \mathscr{I}$.

Then $E$ is called the **ground set** of $M$, $M$ is called a matroid on $E$, and $\mathscr{I}$ is also written $\mathscr{I}_M$. The elements of $\mathscr{I}_M$ are called the **independent sets** of $M$, and the subsets of $E$ that are not independent are called the **dependent sets** of $M$. We also say that a subset "is independent" or "is dependent". This is a different notion from the independence of events in probability.

**Isomorphism.** Let $M$ and $N$ be matroids with ground sets $E$ and $F$. A bijection $\varphi : E \to F$ is an **isomorphism** from $M$ to $N$ exactly when, for every $A \subseteq E$, the condition $A \in \mathscr{I}_M$ is equivalent to the condition that the image $\varphi(A)$ belongs to $\mathscr{I}_N$. If such a $\varphi$ exists, $M$ and $N$ are said to be **isomorphic**.

The following hold.

1. (Extension) If $I$ and $J$ are independent sets of a matroid $M$ with $|I| \le |J|$, then there is an independent set $I'$ of $M$ with $I \subseteq I' \subseteq I \cup J$ and $|I'| = |J|$.
2. (Uniform matroids) If $E$ is a finite set and $k$ is an integer with $0 \le k \le |E|$, then there is a matroid on $E$ whose collection of independent sets is $\{A \in \mathscr{P}(E) : |A| \le k\}$. When $n$ is an integer that is at least $0$ and $E = \{1, \dots, n\}$, this matroid is written $U_{k,n}$ and called a **uniform matroid**. This symbol with two subscripts is unrelated to the symbol for the unitary group.
3. (The two extreme cases) If $E$ is a finite set, then $(E, \mathscr{P}(E))$ and $(E, \{\emptyset\})$ are matroids. The former is called the **free matroid** on $E$.
4. (Basic properties of isomorphisms)
   - (i) The identity function on the ground set of a matroid $M$ is an isomorphism from $M$ to $M$. The inverse of an isomorphism is an isomorphism, and the composition of two isomorphisms is an isomorphism.
   - (ii) If $M$ is a matroid on $E$ and $\varphi : E \to F$ is a bijection, then there is exactly one matroid $N$ on $F$ for which $\varphi$ is an isomorphism from $M$ to $N$, and $\mathscr{I}_N = \{K \in \mathscr{P}(F) : \varphi^{-1}(K) \in \mathscr{I}_M\}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and its part 4 (the greatest element of a set of integers that is bounded above).
:::

## 직관

벡터 몇 개가 일차독립이라는 말에서 벡터를 지우고 "어떤 모임이 독립인가"만 남겼다고 생각해 보세요. 일차독립인 벡터의 일부도 일차독립이고, 일차독립인 벡터 두 개와 세 개가 있으면 세 개 가운데 하나는 두 개가 생성하는 부분공간 밖에 있으므로 두 개에 더할 수 있습니다. 매트로이드는 이 두 사실을 조건으로 삼습니다. (ㄴ)은 덜어 내도 독립이라는 것, (ㄷ)은 작은 쪽이 큰 쪽의 원소를 받아 늘어난다는 것입니다. (ㄱ)은 (ㄴ)이 성립할 때 독립집합이 하나는 있다는 것과 같습니다. 하나라도 있으면 그 부분집합인 공집합도 독립이기 때문입니다.

(ㄷ)이 핵심입니다. (ㄱ)과 (ㄴ)만으로는 더 늘릴 수 없는 독립집합의 크기가 들쭉날쭉할 수 있습니다. (ㄷ)이 있으면 가장 큰 크기에 못 미친 독립집합은 언제나 더 늘어납니다. 그래서 독립을 지키며 원소를 하나씩 더해 가면 어떤 순서로 더하더라도 가장 큰 크기에 이릅니다. (1)은 (ㄷ)을 되풀이한 것으로, 한 번에 하나씩이 아니라 $J$의 크기까지 단번에 늘리는 꼴입니다. 늘릴 때 쓰는 원소가 모두 $J$에서 온다는 것까지 함께 말해 줍니다.

동형은 원소의 이름만 바꾼 것입니다. 어느 부분집합이 독립인가로 정해지는 성질은 동형인 두 매트로이드에서 같습니다.

## 증명

:::idea
늘리기는 $I$와 $I \cup J$ 사이에 있고 크기가 $|J|$ 이하인 독립집합 가운데 가장 큰 것을 잡으면 된다. 균등 매트로이드의 (ㄷ)은 크기가 작은 집합이 큰 집합을 품을 수 없다는 것뿐이다. 동형에 관한 사실은 전단사가 부분집합의 크기와 포함을 보존한다는 데서 나온다.
:::

:::hint
(1)에서 가장 큰 독립집합의 크기가 $|J|$보다 작다면 (ㄷ)을 한 번 더 쓸 수 있습니다.
:::

:::proof
**(1)의 증명.** $I \subseteq K \subseteq I \cup J$이고 $|K| \le |J|$인 독립집합 $K$를 생각한다. $K = I$가 그런 집합이고, 그런 $K$의 크기는 모두 $|J|$ 이하이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 크기가 가장 큰 $K$가 있다. 그것을 $I'$이라 하자. $|I'| < |J|$라고 가정하면 (ㄷ)에 의해 $I' \cup \{e\}$가 독립인 $e \in J - I'$이 있다. $I \subseteq I' \cup \{e\} \subseteq I \cup J$이고, $e \notin I'$이므로 [[adding-or-removing-an-element]]의 (a)와 (Z1)에 의해 $|I' \cup \{e\}| = |I'| + 1 \le |J|$이다. 이것은 $I'$의 크기가 가장 크다는 것과 모순이다. 따라서 $|I'| = |J|$이다.

**(2)의 증명.** $\mathscr{I} = \{A \in \mathscr{P}(E) : |A| \le k\}$라 하자. $|\emptyset| = 0 \le k$이므로 (ㄱ)이 성립한다. $I \subseteq J$이고 $|J| \le k$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|I| \le |J| \le k$이므로 (ㄴ)이 성립한다. $I, J \in \mathscr{I}$이고 $|I| < |J|$라 하자. $J \subseteq I$이면 $|J| \le |I|$가 되어 (L1)에 어긋나므로 $e \in J - I$가 있다. $e \notin I$이므로 $|I \cup \{e\}| = |I| + 1 \le |J| \le k$이고 $I \cup \{e\} \in \mathscr{I}$이다. 따라서 (ㄷ)도 성립한다.

**(3)의 증명.** (2)에서 $k = |E|$로 두면 $E$의 모든 부분집합의 크기가 $|E|$ 이하이므로 모임은 $\mathscr{P}(E)$이다. $k = 0$으로 두면 크기가 $0$인 집합은 $\emptyset$뿐이므로([[finite-set]]의 (F2)) 모임은 $\{\emptyset\}$이다.

**(4)의 증명.** (i): 항등함수에 의한 $A$의 상은 $A$이므로 항등함수는 동형이다. $\varphi : E \to F$가 $M$에서 $N$으로의 동형이고 $\psi : F \to E$가 그 [[inverse-function|역함수]]라 하자. $\psi$는 [[finite-set]]의 (F3)에 의해 전단사이다. $K \subseteq F$이고 $A = \psi(K)$이면 $\varphi(A) = K$이므로($\varphi \circ \psi$가 $F$ 위의 항등함수이다) $\psi(K) \in \mathscr{I}_M$인 것과 $K \in \mathscr{I}_N$인 것은 같은 조건이다. 곧 $\psi$는 $N$에서 $M$으로의 동형이다. $\varphi$가 $M$에서 $N$으로의 동형이고 $\theta$가 $N$에서 매트로이드 $L$로의 동형이라 하자. [[function-composition|합성]] $\theta \circ \varphi$는 전단사이고([[composition-preserves-injectivity-and-surjectivity|단사와 전사의 합성]]) $(\theta \circ \varphi)(A) = \theta(\varphi(A))$이다([[preimage-and-set-operations]]의 (4)). $A \in \mathscr{I}_M$, $\varphi(A) \in \mathscr{I}_N$, $\theta(\varphi(A)) \in \mathscr{I}_L$은 서로 같은 조건이므로 $\theta \circ \varphi$는 동형이다.

(ii): $\varphi$는 전단사이므로 $F$도 유한집합이다([[finite-set]]의 (F4)). 또 $K \subseteq F$이면 $\varphi(\varphi^{-1}(K)) = K$이고 $A \subseteq E$이면 $\varphi^{-1}(\varphi(A)) = A$이다. $\varphi$가 $M$에서 $N$으로의 동형이면 모든 $K \subseteq F$에서 $K = \varphi(\varphi^{-1}(K))$가 $N$의 독립집합인 것은 정확히 $\varphi^{-1}(K) \in \mathscr{I}_M$일 때이다. 따라서 $\mathscr{I}_N$은 진술에 적은 모임일 수밖에 없고, 그런 $N$은 많아야 하나이다.

$\mathscr{K} = \{K \in \mathscr{P}(F) : \varphi^{-1}(K) \in \mathscr{I}_M\}$에 대하여 $(F, \mathscr{K})$가 매트로이드임을 보인다. $\varphi^{-1}(\emptyset) = \emptyset$이므로 (ㄱ)이 성립한다. $K \subseteq K'$이면 $\varphi^{-1}(K) \subseteq \varphi^{-1}(K')$이므로 $M$의 (ㄴ)에서 (ㄴ)이 나온다. $K, K' \in \mathscr{K}$이고 $|K| < |K'|$라 하자. $I = \varphi^{-1}(K)$, $J = \varphi^{-1}(K')$으로 두면 $\varphi(I) = K$, $\varphi(J) = K'$이고 $\varphi$가 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|I| = |K| < |K'| = |J|$이다. $M$의 (ㄷ)에 의해 $I \cup \{e\} \in \mathscr{I}_M$인 $e \in J - I$가 있다. $\varphi(e) \in K'$이고, $\varphi(e) \in K$이면 $e \in I$가 되므로 $\varphi(e) \notin K$이다. $\varphi$가 단사이므로 $\varphi^{-1}(K \cup \{\varphi(e)\}) = I \cup \{e\}$이고 $K \cup \{\varphi(e)\} \in \mathscr{K}$이다. 따라서 (ㄷ)이 성립하고 $N = (F, \mathscr{K})$는 매트로이드이다. $A \subseteq E$이면 $\varphi^{-1}(\varphi(A)) = A$이므로 $\varphi(A) \in \mathscr{K}$인 것은 정확히 $A \in \mathscr{I}_M$일 때이고, $\varphi$는 $M$에서 $N$으로의 동형이다.
:::

## 예시와 반례

:::example[원소가 둘인 집합 위의 매트로이드]
$E = \{1, 2\}$ 위의 매트로이드는 모두 다섯입니다. 독립집합의 모임을 적으면 $\{\emptyset\}$, $\{\emptyset, \{1\}\}$, $\{\emptyset, \{2\}\}$, $\{\emptyset, \{1\}, \{2\}\}$, $\mathscr{P}(E)$입니다. (ㄱ)과 (ㄴ)을 만족하는 모임이 이 다섯뿐이고, 다섯 모두 (ㄷ)도 만족합니다. 이 모임들에서는 크기가 다른 두 독립집합 가운데 작은 쪽이 언제나 큰 쪽의 부분집합이기 때문입니다. 둘째와 셋째는 $1$과 $2$를 맞바꾸는 전단사로 동형이므로, 동형인 것을 하나로 세면 넷입니다.
:::

:::example[균등 매트로이드 $U_{2,4}$]
$E = \{1, 2, 3, 4\}$에서 크기가 $2$ 이하인 부분집합이 독립집합입니다. 공집합 하나, 한 원소 집합 넷, 두 원소 집합 여섯으로 모두 $11$개입니다. $I = \{1\}$, $J = \{2, 3\}$이면 (ㄷ)의 $e$로 $2$와 $3$ 어느 것이나 됩니다. $I = \{1\}$, $J = \{1, 3\}$이면 $J - I = \{3\}$이므로 $e = 3$뿐입니다.
:::

:::counterexample[원소가 셋인 집합에서 막히는 모임]
$E = \{1, 2, 3\}$이고 $\mathscr{I} = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}\}$라 합시다. (ㄱ)과 (ㄴ)은 성립합니다. 그러나 $I = \{3\}$, $J = \{1, 2\}$이면 $\{1, 3\}$도 $\{2, 3\}$도 $\mathscr{I}$에 없으므로 (ㄷ)이 성립하지 않습니다. 그래서 매트로이드가 아닙니다.
:::

:::counterexample[더 늘릴 수 없는 것들의 크기가 같아도 모자란다]
$E = \{1, 2, 3, 4\}$이고 $\mathscr{I}$가 $\{1, 2\}$의 부분집합과 $\{3, 4\}$의 부분집합 전체라 합시다. 더 늘릴 수 없는 것은 $\{1, 2\}$와 $\{3, 4\}$이고 둘의 크기는 같습니다. 그래도 $I = \{1\}$, $J = \{3, 4\}$에서 (ㄷ)이 성립하지 않습니다. $\{1, 3\}$과 $\{1, 4\}$가 $\mathscr{I}$에 없기 때문입니다.
:::

## 확인 질문

:::check[바탕 집합이 공집합인 매트로이드는 몇 개인가?]
하나입니다. $\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 $\mathscr{I}$는 $\emptyset$이거나 $\{\emptyset\}$인데, (ㄱ)에 의해 $\{\emptyset\}$이어야 합니다. 이때 (3)의 두 매트로이드는 같은 것이고, 이것이 $U_{0,0}$입니다.
:::

:::check[독립집합이 공집합, {1}, {2}, {3}, {1, 2}, {1, 3} 인 모임은 매트로이드인가?]
그렇습니다. (ㄱ)과 (ㄴ)은 바로 보입니다. (ㄷ)은 $|I| = 1$, $|J| = 2$이고 $I \nsubseteq J$인 경우만 보면 됩니다($I \subseteq J$인 경우에는 $J - I$의 원소를 더한 집합도 $J$의 부분집합이어서 독립입니다). $I = \{3\}$, $J = \{1, 2\}$이면 $e = 1$, $I = \{2\}$, $J = \{1, 3\}$이면 $e = 1$이 됩니다.
:::

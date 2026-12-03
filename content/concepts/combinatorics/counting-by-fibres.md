---
title: 섬유로 나누어 세기 (덧셈 원리)
title_en: Counting by Fibres (Sum Principle)
aliases: [올로 나누어 세기, 덧셈 원리, 합의 법칙, 서로소인 여러 집합의 합집합의 원소의 개수, sum principle, counting by fibres, addition principle for several sets]
kind: theorem
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 함수 p 가 집합 A 에서 유한집합 I 로 가면, A 가 유한집합인 것은 정확히 모든 섬유 p⁻¹({i}) 가 유한집합일 때이고, 그때 A 의 원소의 개수는 섬유의 원소의 개수를 I 위에서 더한 것이다. 섬유가 모두 원소를 m 개 가지면 |A| = |I|·m 이고, 서로소인 유한 개의 유한집합의 합집합의 원소의 개수는 각 집합의 원소의 개수의 합이다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, natural-numbers-are-infinite, disjoint-union-count, partition-into-equal-blocks, order-of-symmetric-group, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, sum-over-a-finite-set]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.2 Combining Outcomes, Principle 3.2.3, source/sec_counting-combine-outcomes.ptx:251–259 과 그 뒤 문단 261–269; 3.3 Non-Disjoint Outcomes, 첫 문단 source/sec_counting-non-disjoint.ptx:73–75, Principle 3.3.2, 223–237; 3.6 Combinatorial Proofs, Example 3.6.6 의 풀이 source/sec_counting-proofs.ptx:388; 5.2 Functions, 소절 Image and Inverse Image, source/sec_structures-functions.ptx:881–912; 3.2 Combining Outcomes, Additional Exercises 2번의 힌트, source/exercises/counting-combine-outcomes.ptx:56–60"
    checked: original
    note: "출처의 Principle 3.2.3(Sum Principle)은 '사건 A 의 결과가 m 개이고 사건 B 의 결과가 n 개이며 둘이 서로소이면 \"A 또는 B\" 의 결과는 m + n 개'라는 두 사건의 꼴이고, 뒤 문단(261–269)은 서로소를 '두 사건이 함께 일어날 수 없다'로 설명한다. Principle 3.3.2(Sum Principle (with sets))는 같은 것을 두 집합 A ∩ B = ∅ 의 |A ∪ B| = |A| + |B| 로 다시 적는다. 3.3절 첫 문단(73–75)은 3.2절의 덧셈 원리를 '서로소인 결과의 두 (또는 그보다 많은) 집합을 합치는 방법'이라고 부른다. 두 Principle 블록에는 증명이 붙어 있지 않다. 이 항목은 조각이 여러 개인 꼴을 함수의 섬유로 진술하고((2)), 첨수가 붙은 집합들의 꼴((4))은 함수 I → 𝒫(X) 로 적어 증명한다. 5.2절의 소절(881–912)은 역상 f⁻¹(B) 를 정의하고 f⁻¹({y}) 를 'y 의 complete inverse image' 라 부르며 f⁻¹(y) 로 줄여 쓴다. 이 항목의 섬유가 그 집합이다. '섬유'(fibre, fiber)라는 이름은 출처에 나오지 않는다. Example 3.6.6 의 풀이(388)는 피자를 토핑의 개수로 '서로소인 무리'로 나누어 더하는데, 이것은 부분집합을 원소의 개수라는 함수의 섬유로 나눈 것이다. 예시 '양의 약수의 개수로 나누기'가 적는 6 의 양의 약수 1, 2, 3, 6 은 3.2절 Additional Exercises 2번의 힌트(56–60)가 든 6 의 약수 네 개와 같은 대상이다. 반례 '세 집합이 쌍마다 겹치는 경우'는 3.2절의 뒤 문단(261–269)이 빨간 카드 26 장과 그림 카드 12 장을 더한 38 이 '빨간 카드이거나 그림 카드'인 카드의 수가 아닌 까닭을 둘 다인 카드 6 장으로 설명하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(섬유 이름을 위상수학 2 와 맞춘 것, requires 대조). 자기 검토에서 메모의 부정 주장 4건, 블록 제목 1건, 근거 없던 예시 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(X)$, 함수, 역상 $p^{-1}(Y)$는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 유한집합 $I$ 위의 합 $\sum_{i \in I}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이고 정수끼리의 합과 곱은 정수로서 계산하든 실수로서 계산하든 같으므로, 원소의 개수를 그 합의 항으로 쓴다.

**섬유.** $p : A \to I$가 함수이고 $i \in I$일 때 $A$의 부분집합
$$
p^{-1}(\{i\}) = \{x \in A : p(x) = i\}
$$
를 $p$의 $i$ 위의 **섬유**(fibre)라 한다. 섬유는 공집합일 수 있다.

다음이 성립한다. 아래에서 $A$는 집합이고 $p : A \to I$는 함수이다.

1. (섬유의 기본 성질)
   - (i) $i, j \in I$이고 $i \ne j$이면 $p^{-1}(\{i\}) \cap p^{-1}(\{j\}) = \emptyset$이다.
   - (ii) $A$의 모든 원소 $x$는 $p(x)$ 위의 섬유 $p^{-1}(\{p(x)\})$에 속한다.
   - (iii) $A$가 유한집합이면 모든 $i \in I$에서 $p^{-1}(\{i\})$는 유한집합이다.
2. (섬유로 나누어 세기) $I$가 유한집합이라 하자. $A$가 유한집합인 것은 정확히 모든 $i \in I$에서 $p^{-1}(\{i\})$가 유한집합일 때이고, 그때
   $$
   |A| = \sum_{i \in I} \bigl|p^{-1}(\{i\})\bigr|
   $$
   이다. 오른쪽은 $i$에서의 값이 $|p^{-1}(\{i\})|$인 함수 $I \to \mathbb{R}$의 합이다.
3. (섬유의 크기가 같을 때) $I$가 유한집합이고 $m \ge 0$이 정수이며 모든 $i \in I$에서 $p^{-1}(\{i\})$가 원소를 $m$개 가지면, $A$는 유한집합이고 $|A| = |I| \cdot m$이다.
4. (서로소인 유한 개의 집합의 합집합) $X$가 집합이고 $I$가 유한집합이며 $B : I \to \mathscr{P}(X)$가 함수라 하자. $B(i)$를 $B_i$로 쓰고
   $$
   \begin{aligned}
   U = \{x \in X : {}&x \in B_i\text{인 } i \in I \\
   &\text{가 있다}\}
   \end{aligned}
   $$
   로 둔다. $i, j \in I$이고 $i \ne j$이면 $B_i \cap B_j = \emptyset$이고, 모든 $i \in I$에서 $B_i$가 유한집합이라 하자. 그러면 $U$는 유한집합이고
   $$
   |U| = \sum_{i \in I} |B_i|
   $$
   이다. 특히 $m \ge 0$이 정수이고 모든 $B_i$가 원소를 $m$개 가지면 $|U| = |I| \cdot m$이다.

증명과 확인 질문에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z7)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, unions and differences, the power set $\mathscr{P}(X)$, functions and the preimage $p^{-1}(Y)$ are as in the entries on sets, subsets, set operations, power sets, functions and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The sum $\sum_{i \in I}$ over a finite set $I$ is that of the entry on sums over finite sets. By (K7) of the entry on real-number arithmetic, integers are real numbers and sums and products of integers are the same whether computed as integers or as real numbers, so we use numbers of elements as terms of such sums.

**Fibres.** If $p : A \to I$ is a function and $i \in I$, the subset
$$
p^{-1}(\{i\}) = \{x \in A : p(x) = i\}
$$
of $A$ is called the **fibre** of $p$ over $i$. A fibre may be empty.

The following hold. Below, $A$ is a set and $p : A \to I$ is a function.

1. (Basic properties of fibres)
   - (i) If $i, j \in I$ and $i \ne j$, then $p^{-1}(\{i\}) \cap p^{-1}(\{j\}) = \emptyset$.
   - (ii) Every element $x$ of $A$ belongs to the fibre $p^{-1}(\{p(x)\})$ over $p(x)$.
   - (iii) If $A$ is a finite set, then $p^{-1}(\{i\})$ is a finite set for every $i \in I$.
2. (Counting by fibres) Let $I$ be a finite set. Then $A$ is a finite set exactly when $p^{-1}(\{i\})$ is a finite set for every $i \in I$, and in that case
   $$
   |A| = \sum_{i \in I} \bigl|p^{-1}(\{i\})\bigr|.
   $$
   The right-hand side is the sum of the function $I \to \mathbb{R}$ whose value at $i$ is $|p^{-1}(\{i\})|$.
3. (Fibres of equal size) If $I$ is a finite set, $m \ge 0$ is an integer and $p^{-1}(\{i\})$ has $m$ elements for every $i \in I$, then $A$ is a finite set and $|A| = |I| \cdot m$.
4. (Union of finitely many disjoint sets) Let $X$ be a set, $I$ a finite set and $B : I \to \mathscr{P}(X)$ a function. Write $B_i$ for $B(i)$ and put
   $$
   \begin{aligned}
   U = \{x \in X : {}&\text{there is } i \in I \\
   &\text{with } x \in B_i\}.
   \end{aligned}
   $$
   Suppose $B_i \cap B_j = \emptyset$ whenever $i, j \in I$ and $i \ne j$, and that $B_i$ is a finite set for every $i \in I$. Then $U$ is a finite set and
   $$
   |U| = \sum_{i \in I} |B_i|.
   $$
   In particular, if $m \ge 0$ is an integer and every $B_i$ has $m$ elements, then $|U| = |I| \cdot m$.

In the proof and the check questions we use the accepted laws of integer arithmetic and (Z7) from the entry on the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

한 반의 학생들을 생일이 든 달에 따라 열두 무리로 나누면, 학생마다 정확히 한 무리에 들어갑니다. 그래서 반의 학생 수는 열두 무리의 학생 수를 모두 더한 것입니다. 학생이 한 명도 없는 달이 있어도 그 무리의 수 $0$을 더할 뿐이라 상관없습니다. 학생에게 생일의 달을 대응시키는 함수가 $p$이고, 달 $i$에 태어난 학생 전체가 $i$ 위의 섬유입니다.

(1)의 (i)과 (ii)가 "정확히 한 무리에"를 말합니다. 함숫값은 하나뿐이므로 두 섬유에 함께 드는 원소가 없고, 원소 $x$는 자기 값 $p(x)$ 위의 섬유에 듭니다. (2)는 이 나눔으로 개수를 셉니다. 무리의 수 $I$가 유한해야 한다는 가정은 빼면 안 됩니다. 무리가 끝없이 많으면 무리마다 학생이 한 명뿐이어도 전체가 유한하지 않을 수 있습니다(아래 반례).

(3)은 모든 무리의 크기가 같을 때 덧셈을 곱셈으로 바꾼 것이고, (4)는 서로 겹치지 않는 집합 여러 개를 합친 집합을 셀 때 쓰는 꼴입니다. 원소마다 그 원소가 속한 집합의 번호를 대응시키면 (2)의 함수가 됩니다. 위상수학 2 의 몫위상 항목도 함수 $q$의 $q^{-1}(\{y\})$를 같은 이름 섬유로 부릅니다.

## 증명

:::idea
섬유를 하나씩 떼어 내며 $|I|$에 대한 귀납법으로 $A$가 유한집합임을 보이고, 개수의 등식은 [[sum-over-a-finite-set|유한집합 위의 합]]의 서로소인 조각으로 나누어 더하기를 상수함수 $1$에 쓴다.
:::

:::hint
$I$에서 원소 $j$ 하나를 빼면, $j$ 위의 섬유를 뺀 $A$의 부분집합에서 $I - \{j\}$로 가는 함수가 생기고 그 섬유는 원래의 섬유와 같습니다.
:::

:::hint
(4)에서는 $U$의 원소 $x$마다 $x \in B_i$인 $i$가 하나뿐이라는 것을 먼저 보이고, $x$에 그 $i$를 대응시키는 함수의 섬유가 $B_i$임을 확인하세요.
:::

:::proof
**(1)의 증명.** (i) $x \in p^{-1}(\{i\}) \cap p^{-1}(\{j\})$인 $x$가 있으면 $p(x) = i$이고 $p(x) = j$이다. 함숫값은 하나로 정해지므로([[function]]) $i = j$이고, 이것은 $i \ne j$에 어긋난다. 따라서 교집합에는 원소가 없다.

(ii) $p(x) \in I$이고 $p(x) = p(x)$이므로 $x \in \{y \in A : p(y) = p(x)\} = p^{-1}(\{p(x)\})$이다.

(iii) $p^{-1}(\{i\}) \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다.

**(2)의 증명.** 모든 섬유가 유한집합이면 $A$가 유한집합임을 먼저 보인다. 거꾸로 $A$가 유한집합이면 모든 섬유가 유한집합이라는 것은 (1)의 (iii)이다.

정수 $n \ge 0$에 대하여 명제 $Q(n)$을 "원소를 $n$개 갖는 모든 집합 $I$, 모든 집합 $A$, 모든 섬유가 유한집합인 모든 함수 $p : A \to I$에 대하여 $A$는 유한집합이다"로 정하고, 시작점이 $0$인 [[mathematical-induction]]으로 보인다.

*기초 단계.* $I$가 원소를 $0$개 가지면 [[finite-set]]의 (F2)에 의해 $I = \emptyset$이다. $A$에 원소 $x$가 있으면 $p(x) \in I = \emptyset$이 되어 모순이므로, $A$에는 원소가 없고 $A = \emptyset$이다. (F2)에 의해 $\emptyset$은 원소를 $0$개 가지므로 유한집합이다.

*귀납 단계.* $k \ge 0$인 정수 $k$에서 $Q(k)$가 참이라 하자. $I$가 원소를 $k + 1$개 갖고 $p : A \to I$의 모든 섬유가 유한집합이라 하자. 전단사 $g : \{1, \dots, k+1\} \to I$가 있고 (F1)에 의해 $k + 1 \in \{1, \dots, k+1\}$이므로 $j = g(k+1)$은 $I$의 원소이다. $I' = I - \{j\}$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $I'$은 원소를 $k$개 갖는다.

$A' = \{x \in A : p(x) \ne j\}$로 둔다. $x \in A'$이면 $p(x) \in I$이고 $p(x) \ne j$이므로 $p(x) \in I'$이다. 따라서 $p$의 $A'$으로의 제한(같은 항목의 제한)의 값은 모두 $I'$에 들고, [[function]]의 "공역은 선언하기 나름이다"에 의해 이 제한은 함수 $p' : A' \to I'$이며 $x \in A'$에서 $p'(x) = p(x)$이다. $i \in I'$이면
$$
p'^{-1}(\{i\}) = p^{-1}(\{i\})
$$
이다. 왼쪽의 원소 $x$는 $x \in A' \subseteq A$이고 $p(x) = i$이다. 거꾸로 $x \in A$이고 $p(x) = i$이면 $i \in I'$이어서 $i \ne j$이므로 $p(x) \ne j$, 곧 $x \in A'$이고 $p'(x) = i$이다. 그러므로 $p'$의 섬유는 모두 유한집합이고, 귀납 가정 $Q(k)$에 의해 $A'$은 유한집합이다.

$A = A' \cup p^{-1}(\{j\})$이고 $A' \cap p^{-1}(\{j\}) = \emptyset$이다. $x \in A$이면 $p(x) = j$이거나 $p(x) \ne j$이므로 $x$는 둘 가운데 한쪽에 들고, 두 집합 모두 $A$의 부분집합이다. $A'$의 원소는 $p(x) \ne j$이므로 $p^{-1}(\{j\})$에 들지 않는다. $p^{-1}(\{j\})$는 가정에 의해 유한집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $A$는 유한집합이다. 따라서 $Q(k + 1)$이 참이다.

귀납법의 원리에 의해 모든 정수 $n \ge 0$에서 $Q(n)$이 참이다. $I$가 유한집합이면 $I$는 원소를 $|I|$개 가지므로 $Q(|I|)$에서 $A$가 유한집합이다.

*개수의 등식.* 이제 $A$가 유한집합이다. $A$ 위에서 값이 늘 $1$인 함수를 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 $J = I$와 이 $p$로 쓰면($A_i = p^{-1}(\{i\})$이다)
$$
\sum_{x \in A} 1 = \sum_{i \in I} \sum_{x \in p^{-1}(\{i\})} 1
$$
이다. 같은 항목의 (4)의 (iv)에 의해 왼쪽은 $|A|$이고, 각 $i \in I$에서 섬유 $p^{-1}(\{i\})$는 (1)의 (iii)에 의해 유한집합이므로 $\sum_{x \in p^{-1}(\{i\})} 1 = |p^{-1}(\{i\})|$이다. 따라서 오른쪽의 바깥 합은 $i$에서의 값이 $|p^{-1}(\{i\})|$인 함수의 합이고, 두 함수가 모든 $i$에서 같은 값을 가지므로 같은 함수이다([[function]]의 함수의 같음). 그러므로 $|A| = \sum_{i \in I} |p^{-1}(\{i\})|$이다.

**(3)의 증명.** 섬유가 모두 원소를 $m$개 가지므로 유한집합이고, (2)에 의해 $A$는 유한집합이며 $|A| = \sum_{i \in I} |p^{-1}(\{i\})|$이다. 오른쪽의 항은 모든 $i$에서 $m$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 합은 $|I| \cdot m$이다. (K7)에 의해 이 곱은 정수의 곱과 같으므로 정수의 등식 $|A| = |I| \cdot m$을 얻는다.

**(4)의 증명.** $x \in U$라 하자. $U$의 정의에 의해 $x \in B_i$인 $i \in I$가 있다. $x \in B_i$이고 $x \in B_{i'}$이며 $i \ne i'$이면 $x \in B_i \cap B_{i'} = \emptyset$이 되어 모순이므로, $x \in B_i$인 $i \in I$는 정확히 하나이다. [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에 의해, $x \in U$에 그 하나뿐인 $i$를 대응시키는 함수 $p : U \to I$가 있다. 따라서 $x \in U$이면 $x \in B_{p(x)}$이다.

$i \in I$이면 $p^{-1}(\{i\}) = B_i$이다. $x \in p^{-1}(\{i\})$이면 $x \in B_{p(x)} = B_i$이다. 거꾸로 $x \in B_i$이면 $B_i \in \mathscr{P}(X)$이므로 $B_i \subseteq X$이어서 $x \in X$이고, $x \in B_i$이므로 $x \in U$이며, $x$가 속하는 $B_{i'}$의 첨자 $i'$은 하나뿐이므로 $p(x) = i$이다.

그러므로 $p$의 섬유는 $B_i$들이고 모두 유한집합이다. (2)를 $U$와 $p$에 쓰면 $U$는 유한집합이고 $|U| = \sum_{i \in I} |B_i|$이다. 모든 $B_i$가 원소를 $m$개 가지면 (3)에 의해 $|U| = |I| \cdot m$이다. $\blacksquare$
:::

## 예시와 반례

:::example[양의 약수의 개수로 나누기]
$A = \{1, 2, 3, 4, 5, 6\}$, $I = \{1, 2, 3, 4, 5\}$로 두고, $x \in A$에 $x$의 양의 약수([[prime-number|소수]]의 정의에 쓰인 말)의 개수를 대응시킵니다. $1$의 양의 약수는 $1$, $2$는 $1, 2$, $3$은 $1, 3$, $4$는 $1, 2, 4$, $5$는 $1, 5$, $6$은 $1, 2, 3, 6$이므로 값은 차례로 $1, 2, 2, 3, 2, 4$이고 모두 $I$에 들어, 함수 $p : A \to I$가 정해집니다. 섬유는
$$
\begin{aligned}
&p^{-1}(\{1\}) = \{1\}, \\
&p^{-1}(\{2\}) = \{2, 3, 5\}, \\
&p^{-1}(\{3\}) = \{4\}, \\
&p^{-1}(\{4\}) = \{6\}, \\
&p^{-1}(\{5\}) = \emptyset
\end{aligned}
$$
이고 원소의 개수는 $1, 3, 1, 1, 0$입니다. (2)에 의해 $|A| = 1 + 3 + 1 + 1 + 0 = 6$이며, 실제로 $A = \{1, \dots, 6\}$은 [[finite-set]]의 (F2)에 의해 원소를 $6$개 갖습니다. 값 $5$를 갖는 원소가 없어 $5$ 위의 섬유는 공집합이지만, 합에 $0$을 더할 뿐입니다.
:::

:::counterexample[항등함수 ℕ → ℕ 의 섬유]
$p : \mathbb{N} \to \mathbb{N}$을 $p(x) = x$로 두면, 모든 $i \in \mathbb{N}$에서 섬유 $p^{-1}(\{i\}) = \{i\}$는 원소를 $1$개 갖는 유한집합입니다. 그러나 정의역 $\mathbb{N}$은 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]에 의해 유한집합이 아닙니다. 이 $p$에서는 (2)의 가정 가운데 "$I$가 유한집합"만 성립하지 않고($I = \mathbb{N}$), (2)의 결론 "$A$는 유한집합"도 성립하지 않습니다.
:::

:::counterexample[세 집합이 쌍마다 겹치는 경우]
$X = \{1, 2, 3\}$, $I = \{1, 2, 3\}$으로 두고 $B_1 = \{1, 2\}$, $B_2 = \{2, 3\}$, $B_3 = \{1, 3\}$이라 합시다. 세 집합은 모두 원소를 $2$개 가지므로 $|B_1| + |B_2| + |B_3| = 6$이지만, $U = \{1, 2, 3\}$은 원소를 $3$개 갖습니다. $B_1 \cap B_2 = \{2\}$처럼 어느 두 집합도 서로소가 아니어서 (4)의 가정이 성립하지 않고, $U$의 원소가 모두 두 집합에 한 번씩 세어졌습니다.
:::

:::remark[다른 항목과의 관계]
$I$가 원소를 $2$개 갖는 경우의 (4)는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)과 같은 내용이고, 위 증명은 그 (1)을 귀납 단계에서 씁니다. (3)과 같은 꼴로, 분할의 조각이 $k$개이고 모두 원소를 $m$개 가지면 원소가 $km$개라는 것이 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (7)과 [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)에 있습니다. 분할의 조각은 공집합이 아니므로 그 두 진술은 빈 조각을 다루지 않습니다. 이 항목의 섬유는 공집합일 수 있고 $m = 0$도 허락합니다.
:::

## 확인 질문

:::check[원소가 7개인 집합 $A$에서 $\{0, 1\}$로 가는 함수 $p$의 $0$ 위의 섬유가 원소를 3개 가지면, $1$ 위의 섬유는 원소를 몇 개 갖는가?]
(1)의 (iii)에 의해 두 섬유는 유한집합이고, (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 원소가 둘인 집합 위의 합((5)의 (i)과 (1)의 (iii)으로 $\{0\} \cup \{1\}$ 위의 합을 나눈 것)에 의해 $7 = 3 + |p^{-1}(\{1\})|$입니다. 양변에서 $3$을 빼면 $|p^{-1}(\{1\})| = 4$입니다.
:::

:::check[원소가 4개인 집합 $I$로 가는 함수 $p : A \to I$의 섬유가 모두 원소를 5개 가지면 $A$는 원소를 몇 개 갖는가? 섬유가 모두 공집합이면 어떤가?]
(3)에 의해 $A$는 유한집합이고 $|A| = 4 \cdot 5 = 20$입니다. 섬유가 모두 공집합이면 (3)을 $m = 0$으로 써서 $|A| = 4 \cdot 0 = 0$이고, [[finite-set]]의 (F2)에 의해 $A = \emptyset$입니다. 실제로 $A$의 원소 $x$는 (1)의 (ii)에 의해 섬유 $p^{-1}(\{p(x)\})$에 들어야 하므로, 섬유가 모두 비어 있으면 $A$에는 원소가 없습니다.
:::

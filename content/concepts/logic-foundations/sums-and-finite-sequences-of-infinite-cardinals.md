---
title: 무한 기수의 합과 곱과 유한열
title_en: "Sums, Products and Finite Sequences of Infinite Cardinals"
aliases: [기수의 합과 곱, 유한 부분집합 전체의 크기, cardinal addition and multiplication]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬할 수 있는 무한집합과 그보다 크지 않은 집합의 합집합과 곱집합이 큰 쪽과 크기가 같다는 것, 작은 부분집합을 빼도 크기가 그대로라는 것, 유한열 전체와 유한 부분집합 전체가 원래 집합과 크기가 같다는 것을 증명한다."
requires: [comparing-cardinalities, equal-cardinality, well-ordered-set, initial-ordinals, finite-set, number-of-functions, self-pairing-set, square-of-an-infinite-well-orderable-set, consequences-of-cantor-bernstein, subset-of-finite-set, comparability-of-well-orderable-sets, cardinality-of-products-and-function-sets, disjoint-union-count, canonical-order-on-pairs, nested-hartogs-sets, strictly-order-preserving-maps-on-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Simplifying Addition and Multiplication 절의 정리 cardplustimesmax, content/set-theory/card-arithmetic/simp.tex:102–124"
    checked: original
    note: "출처는 0 이 아니고 하나 이상이 무한인 두 기수의 합과 곱이 둘 가운데 큰 쪽이라고 적는다. (1), (2), (3)이 이에 대응한다."
  - ref: open-logic-project-text
    loc: "Some Simplification with Cardinal Exponentiation 절의 명제, content/set-theory/card-arithmetic/expotough.tex:76–84"
    checked: original
    note: "출처는 a 가 무한이고 n 이 자연수일 때 a 의 n 제곱이 a 라고 적는다. 출처의 자연수는 0 을 포함하는데 n = 0 이면 a⁰ = 1 이어서 그 등식이 성립하지 않는다. (6)의 첫 부분은 1 이상인 n 에서 말한다."
  - ref: mathlib4-set-theory
    loc: "add_eq_max, add_lt_of_lt, mul_lt_of_lt, mul_eq_max_of_aleph0_le_left, mk_list_eq_mk, mk_finset_of_infinite, mk_sdiff_eq_left, SetTheory/Cardinal/Arithmetic.lean:249, 281, 110, 122, 734, 772, 850"
    checked: original
    note: "출처의 정리는 무한집합 모두에 대하여 말한다. 여기서는 정렬할 수 있다는 가정을 진술에 두었다. 차례로 (1), (4), (4), (2), (6), (7), (5)에 대응한다."
  - ref: stacks-project-sets
    loc: "Cardinality 절(태그 000D), sets.tex:164–170"
    checked: original
    note: "출처는 두 무한 기수의 합과 곱이 모두 둘 가운데 큰 쪽이라고 증명 없이 적는다. (3)에서 두 집합이 모두 무한한 경우이다."
  - ref: open-logic-project-text
    loc: "Pairing Functions and Codes 절의 연습문제, content/sets-functions-relations/size-of-sets/pairing.tex:86–89"
    checked: original
    note: "출처는 가산 무한집합의 유한 부분집합 전체가 가산임을 보이라고 한다. (7)에서 W 가 가산 무한인 경우이고, 예시 '자연수의 유한 부분집합'과 겹친다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $\operatorname{card}_X(A)$는 [[initial-ordinals|초기 서수와 기수]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set|유한집합과 원소의 개수]]의 것이고, $W^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수]]의 진술에서 정한 $\{1, \dots, n\}$에서 $W$로의 함수 전체, 곧 $W$의 원소의 길이 $n$인 열 전체의 집합이다. 다음이 성립한다.

1. (합집합) $A$가 정렬할 수 있는 무한집합이고 $|B| \le |A|$이면, $B$와 $A \cup B$를 정렬할 수 있고 $|A \cup B| = |A|$이다. $A$와 $B$가 서로소가 아니어도 된다.
2. (곱집합) $A$가 정렬할 수 있는 무한집합이고 $B \ne \emptyset$, $|B| \le |A|$이면 $|A \times B| = |A|$이다.
3. (둘 가운데 큰 쪽) $A$와 $B$를 정렬할 수 있고 적어도 하나가 무한집합이며 $|A| \le |X|$, $|B| \le |X|$라 하자. $\operatorname{card}_X(A \cup B)$는 $\operatorname{card}_X(A)$와 $\operatorname{card}_X(B)$ 가운데 큰 쪽이다. $A \ne \emptyset$이고 $B \ne \emptyset$이면 $\operatorname{card}_X(A \times B)$도 그렇다.
4. (작은 것끼리) $C$가 정렬할 수 있는 무한집합이고 $|A| < |C|$, $|B| < |C|$이면 $|A \cup B| < |C|$이고 $|A \times B| < |C|$이다.
5. (작은 부분집합을 빼기) $A$가 정렬할 수 있는 무한집합이고 $B \subseteq A$, $|B| < |A|$이면 $|A - B| = |A|$이다.
6. (유한열) $W$가 정렬할 수 있는 무한집합이면 모든 자연수 $n$에서 $|W^{\{1, \dots, n\}}| = |W|$이고 $|W^{<\omega}| = |W|$이다. 여기서 $W^{<\omega}$는 [[self-pairing-set|짝지을 수 있는 집합]]에서 정한, $W$의 원소의 유한열 전체의 집합이다.
7. (유한 부분집합) $W$가 정렬할 수 있는 무한집합이면 $W$의 유한 부분집합 전체의 집합은 $W$와 크기가 같다.
:::

:::english
The notations for sizes are those of the entries on comparing cardinalities and on equal cardinality; well-orderability is that of the entry on well-ordered sets, and $\operatorname{card}_X(A)$ is that of the entry on initial ordinals. $W^{\{1, \dots, n\}}$ is the set of all functions from $\{1, \dots, n\}$ to $W$, that is, of all sequences of length $n$ of elements of $W$. The following hold.

1. (Unions) If $A$ is an infinite well-orderable set and $|B| \le |A|$, then $B$ and $A \cup B$ are well-orderable and $|A \cup B| = |A|$. The sets $A$ and $B$ need not be disjoint.
2. (Products) If $A$ is an infinite well-orderable set, $B \ne \emptyset$ and $|B| \le |A|$, then $|A \times B| = |A|$.
3. (The larger of the two) Let $A$ and $B$ be well-orderable, at least one of them infinite, with $|A| \le |X|$ and $|B| \le |X|$. Then $\operatorname{card}_X(A \cup B)$ is the larger of $\operatorname{card}_X(A)$ and $\operatorname{card}_X(B)$. If $A \ne \emptyset$ and $B \ne \emptyset$, so is $\operatorname{card}_X(A \times B)$.
4. (Two smaller sets) If $C$ is an infinite well-orderable set, $|A| < |C|$ and $|B| < |C|$, then $|A \cup B| < |C|$ and $|A \times B| < |C|$.
5. (Removing a smaller subset) If $A$ is an infinite well-orderable set, $B \subseteq A$ and $|B| < |A|$, then $|A - B| = |A|$.
6. (Finite sequences) If $W$ is an infinite well-orderable set, then $|W^{\{1, \dots, n\}}| = |W|$ for every natural number $n$, and $|W^{<\omega}| = |W|$, where $W^{<\omega}$ is the set of all finite sequences of elements of $W$ from the entry on self-pairing sets.
7. (Finite subsets) If $W$ is an infinite well-orderable set, then the set of all finite subsets of $W$ has the same size as $W$.
:::

## 직관

유한한 세계에서는 두 집합을 합치면 개수가 더해지고, 순서쌍을 만들면 개수가 곱해집니다. 정렬할 수 있는 무한집합에서는 $W \times W$가 $W$보다 커지지 않으므로 이런 연산이 모두 큰 쪽에 흡수됩니다. $A$보다 크지 않은 $B$를 $A$에 합치거나 $A$와 곱해도 결과는 $A \times A$ 안에 들어가고, $A \times A$는 다시 $A$에 들어갑니다.

작은 것을 빼는 일도 마찬가지입니다. $A$에서 $A$보다 작은 부분집합 $B$를 떼어 냈는데 남은 것도 $A$보다 작다면, 작은 것 둘을 합쳐 $A$가 되었다는 말입니다. 합집합의 크기는 둘 가운데 큰 쪽이므로 그럴 수 없습니다.

곱을 몇 번 되풀이해도 크기가 그대로이므로 길이가 정해진 열도, 길이를 정하지 않은 유한열도 $W$보다 많지 않습니다. 유한 부분집합은 원소를 작은 것부터 늘어놓아 열로 바꾸면 됩니다. $W$가 정렬되어 있어서 늘어놓는 방법을 고를 필요가 없습니다.

## 증명

:::idea
정렬할 수 있는 무한집합은 짝지을 수 있는 집합이므로, 짝지을 수 있는 집합에 관한 사실을 그대로 쓸 수 있습니다. (4)와 (5)는 둘 가운데 큰 쪽이 정해진다는 것, 곧 정렬할 수 있는 두 집합의 크기를 비교할 수 있다는 것에서 나옵니다.
:::

:::proof
아래에서 "제곱 (n)"은 [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]], "짝 (n)"은 [[self-pairing-set|짝지을 수 있는 집합]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "따름 (n)"은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름정리]]의 번호이다. 제곱 (2)에 의해 정렬할 수 있는 무한집합은 짝지을 수 있는 집합이고, 특히 $\mathbb{N}$에서 그 집합으로의 단사가 있다. $|A| \le |B|$이고 $B$를 정렬할 수 있으면 $A$도 정렬할 수 있다([[well-ordered-set|정렬집합]]의 (5)의 (iv)). $|A| \le |B|$이고 $B$가 유한집합이면 $A$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

**1의 증명.** $|A| \le |A|$, $|B| \le |A|$이므로 짝 (3)의 (ii)에 의해 $|A \cup B| \le |A|$이다. $A \subseteq A \cup B$이므로 $|A| \le |A \cup B|$이고, 따름 (1)에 의해 $|A \cup B| = |A|$이다. $B$와 $A \cup B$는 크기가 $|A|$ 이하이므로 정렬할 수 있다.

**2의 증명.** 짝 (3)의 (i)에 의해 $|A \times B| \le |A|$이다. $b \in B$를 하나 잡으면 $a$에 $(a, b)$를 대응시키는 함수는 $A$에서 $A \times B$로의 단사이므로 $|A| \le |A \times B|$이다.

**3의 증명.** [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (2)에 의해 $|B| \le |A|$이거나 $|A| \le |B|$이다. $|A \times B| = |B \times A|$이므로([[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (2)) $A$와 $B$의 이름을 바꾸어 $|B| \le |A|$라 해도 된다. $A$가 유한집합이면 $B$도 유한집합이므로 $A$는 무한집합이다. 기수 (3)의 (ii)에 의해 $\operatorname{card}_X(B) \preceq \operatorname{card}_X(A)$이다. (1)에 의해 $A \cup B$는 정렬할 수 있고 $|A \cup B| = |A| \le |X|$이므로 기수 (3)의 (i)에 의해 $\operatorname{card}_X(A \cup B) = \operatorname{card}_X(A)$이다. $B \ne \emptyset$이면 (2)에 의해 $|A \times B| = |A|$이고 같은 까닭으로 $\operatorname{card}_X(A \times B) = \operatorname{card}_X(A)$이다.

**4의 증명.** $A$와 $B$는 크기가 $|C|$ 이하이므로 정렬할 수 있다. (3)에서처럼 $|B| \le |A|$라 해도 된다. $A$가 무한집합이면 (1)에 의해 $|A \cup B| = |A|$이고 짝 (3)의 (i)에 의해 $|A \times B| \le |A|$이므로, $|A| < |C|$와 따름 (4)의 (ii)에 의해 두 집합 모두 $C$보다 작다. $A$가 유한집합이면 $B$도 유한집합이고, $A \cup B$는 유한집합이다([[disjoint-union-count|합집합의 원소의 개수]]의 (3)). $A \times B \subseteq (A \cup B) \times (A \cup B)$이므로 [[canonical-order-on-pairs|순서쌍의 정준 순서]]의 (5)에 의해 $A \times B$도 유한집합이다. 원소를 $n$개 갖는 집합 $F$는 $|F| = |\{1, \dots, n\}| \le |\mathbb{N}| \le |C|$이고, $C$가 무한집합이므로 $|F| \ne |C|$이다. 따라서 $|F| < |C|$이다.

**5의 증명.** $A - B \subseteq A$이므로 $|A - B| \le |A|$이다. $|A - B| \ne |A|$이면 $|A - B| < |A|$이고 $|B| < |A|$이므로, $C = A$로 둔 (4)에 의해 $|A| = |(A - B) \cup B| < |A|$가 되어 모순이다.

**6의 증명.** $W$는 짝지을 수 있는 집합이므로 짝 (2)에 의해 $|W^{<\omega}| = |W|$이다. $n$이 자연수이면 $n \ge 1$이므로, $x \in W$에 모든 값이 $x$인 길이 $n$인 열을 대응시키는 함수는 $W$에서 $W^{\{1, \dots, n\}}$으로의 단사이다. $W^{\{1, \dots, n\}} \subseteq W^{<\omega}$이므로 $|W| \le |W^{\{1, \dots, n\}}| \le |W^{<\omega}| = |W|$이고, 따름 (1)에 의해 등호가 성립한다.

**7의 증명.** $W$의 유한 부분집합 전체의 집합을 $\mathcal{F}$라 하고 $W$ 위의 정렬 순서 $\preceq$를 하나 잡는다. $F \in \mathcal{F}$가 원소를 $n$개 가지면 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (5)에 의해 $(\{1, \dots, n\}, \le)$에서 $(F, \preceq)$로의 순서동형사상이 있고, [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합에서 엄격하게 순서를 지키는 함수]]의 (3)에 의해 그것은 하나뿐이다. 이것을 $W$로의 함수로 본 열을 $s_F \in W^{<\omega}$라 하자. $s_F$의 상이 $F$이므로 $F$에 $s_F$를 대응시키는 함수는 단사이고, (6)에 의해 $|\mathcal{F}| \le |W|$이다. $x$에 $\{x\}$를 대응시키는 함수는 $W$에서 $\mathcal{F}$로의 단사이다.
:::

## 예시와 반례

:::example[가산 서수에서 가산 개를 빼기]
$B$가 $H(\mathbb{N})$의 가산 부분집합이면 $|B| \le |\mathbb{N}| < |H(\mathbb{N})|$이므로 (5)에 의해 $|H(\mathbb{N}) - B| = |H(\mathbb{N})|$입니다. 예를 들어 유한 서수를 모두 빼도 크기가 바뀌지 않습니다.
:::

:::example[자연수의 유한 부분집합]
$W = \mathbb{N}$이면 (7)에 의해 $\mathbb{N}$의 유한 부분집합 전체는 가산 무한입니다. $\{5, 2, 9\}$에 대응하는 열은 작은 것부터 늘어놓은 $(2, 5, 9)$입니다. $\mathbb{N}$의 부분집합 전체는 비가산이므로, "유한"이라는 조건을 빼면 결론이 달라집니다.
:::

:::counterexample[같은 크기의 부분집합을 뺀 경우]
(5)에서 $|B| < |A|$를 $|B| \le |A|$로 바꾸면 성립하지 않습니다. $A = B = \mathbb{N}$이면 $A - B = \emptyset$입니다. $A = \mathbb{N}$이고 $B = \{n \in \mathbb{N} : n \ge 4\}$이면 $|B| = |A|$이고 $A - B$는 원소가 셋입니다. $B$가 짝수 전체이면 $A - B$는 홀수 전체여서 $|A - B| = |A|$입니다. $B$의 크기가 $A$와 같을 때에는 크기만으로 $A - B$의 크기가 정해지지 않습니다.
:::

:::counterexample[공집합과 길이 $0$인 열]
(2)에서 $B = \emptyset$이면 $A \times B = \emptyset$이므로 $|A \times B| = |A|$가 아닙니다. (6)의 첫 부분에서 $n = 0$으로 두면 $W^{\emptyset}$은 원소가 하나뿐이므로 $W$와 크기가 다릅니다.
:::

## 확인 질문

:::check[(1)에서 $A$가 유한집합이면 무엇이 달라지는가?]
$A = \{1\}$, $B = \{2\}$이면 $|B| \le |A|$이지만 $A \cup B$는 원소가 둘입니다. 증명에서는 $A \times A$가 $A$로 단사로 들어간다는 것과 $|\mathbb{N}| \le |A|$라는 것이 쓰였고, 둘 다 무한하다는 가정에서 나왔습니다.
:::

:::check[(7)의 증명에서 $W$를 정렬할 수 있다는 것은 두 번 쓰였다. 어디인가?]
$|W^{<\omega}| = |W|$를 얻을 때와, 유한 부분집합 $F$마다 원소를 늘어놓는 열을 하나로 정할 때입니다. 유한집합의 원소를 늘어놓는 방법은 여러 가지이므로, 정렬 $\preceq$를 하나 정해 두지 않으면 $F$마다 하나씩 골라야 합니다.
:::

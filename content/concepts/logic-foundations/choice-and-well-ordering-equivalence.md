---
title: 선택 공리와 정렬 정리의 동치
title_en: Equivalence of the Axiom of Choice and the Well-Ordering Theorem
aliases: [선택 공리와 정렬 정리, 선택함수와 정렬의 동치, 선택 공리의 동치 명제, axiom of choice and well-ordering theorem, equivalents of the axiom of choice]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: intro
proof: full
summary: "집합 하나에 대하여 선택함수가 있다는 것, 정렬할 수 있다는 것, 하르톡스 정렬집합 H(X) 와 크기를 비교할 수 있다는 것이 서로 같음을 증명하고, 선택함수가 있는 두 집합의 크기를 비교할 수 있고 그 곱과 합집합에도 선택함수가 있음을 보인다. 따름으로 선택 공리, 모든 집합을 정렬할 수 있다는 문장, 모든 두 집합의 크기를 비교할 수 있다는 문장, 모든 전사가 오른쪽 역을 갖는다는 문장이 서로 같다는 것을 보인다. 이 사이트는 이 문장들 가운데 어느 것도 받아들이지 않는다."
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, comparing-cardinalities, well-ordering-principle, well-ordered-set, lexicographic-and-ordered-sum, well-orders-of-products-and-sums, comparability-of-well-orderable-sets, well-orders-on-subsets, hartogs-theorem, comparability-implies-well-orderability, choice-function, section-of-a-surjection, well-order-gives-choice-function, zermelo-well-ordering-theorem]
sources:
  - ref: open-logic-project-text
    loc: "The Well-Ordering Problem 절, Theorem thmwochoice, content/set-theory/choice/wellorderingproblem.tex:36–46, 78–79; Comparability and Hartogs' Lemma 절, 항목 equivwo 와 equivcompare 를 갖는 정리, content/set-theory/choice/hartogs.tex:49–56; Enumerations and Enumerable Sets 절, content/sets-functions-relations/size-of-sets/enumerability-alt.tex:104–114"
    checked: original
    note: "출처는 ZF 에서 정렬 공리와 선택 공리가 같다는 정리를 진술하고(wellorderingproblem.tex:38–40) 두 방향을 증명한 뒤(42–76), '정렬 공리와 선택 공리는 함께 서거나 함께 넘어진다'고 적는다(78–79). 출처의 정렬 공리는 'Every set can be well-ordered.'(cardinals/cardsasords.tex:36–38)이다. 출처는 따로 hartogs.tex:49–56 에서 정렬 공리와 '모든 A, B 에 대하여 A ≼ B 이거나 B ≼ A' 가 같다는 정리를 진술한다. 이 항목의 (4)의 (가), (나), (다)가 이 두 정리를 함께 적은 것이다. 이 항목은 이것을 집합 하나에 대한 (1)에서 끌어내며, 출처가 공리 전체에 대해 증명하는 동치를 집합마다의 동치로 먼저 적는다. 예 '정수와 자연수의 곱'에서 정수를 0, 1, −1, 2, −2, … 의 차례로 세우는 것은 출처가 정수를 0, −1, 1, −2, 2, … 로 열거하는 것(enumerability-alt.tex:104–114)과 같은 발상이고 부호의 차례만 다르다."
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, AC4, sep-ac.txt:142–146; 4. Mathematical Applications of the Axiom of Choice, sep-ac.txt:573–581"
    checked: original
    note: "출처는 선택 공리의 응용 가운데 여럿이 선택 공리와 형식적으로 같다는 것이 증명되었다고 적고(573–575), 그 첫째로 'The Well-Ordering Theorem (Zermelo 1904, 1908). Every set can be well-ordered.' 을 들며, 체르멜로의 증명 뒤 둘이 같다는 것이 곧 알려졌다고 적는다(577–581). 이 항목의 (4)의 (가)와 (나)가 이 동치이다. (4)의 (라)는 출처의 'AC4: Any surjective function has a right inverse.'이고, 출처는 AC4 가 관계의 꼴인 AC3 과 보통의 집합론에서 동치라고 적는다(142–146)."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 선택함수의 개수(3원소 24, 4원소 20736)와 정렬에서 온 것의 개수 재계산, OL·SEP 위치 대조."
added: 2026-12-15
---

:::statement
$|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]]의 표기이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $H(X)$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]와 [[hartogs-theorem|하르톡스 정리]]의 것이다. 선택함수와 선택 공리는 [[choice-function|선택함수]], 오른쪽 역은 [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 것이다. 다음이 성립한다.

1. (집합 하나에서) $X$가 집합이면 다음 넷은 서로 같다.
   - (가) $X$에 선택함수가 있다.
   - (나) $X$를 정렬할 수 있다.
   - (다) $|X| \le |H(X)|$이다.
   - (라) $|X| \le |H(X)|$이거나 $|H(X)| \le |X|$이다.
2. (두 집합의 크기) 집합 $A$와 $B$에 둘 다 선택함수가 있으면 $|A| \le |B|$이거나 $|B| \le |A|$이다.
3. (곱과 합집합) 집합 $A$와 $B$에 둘 다 선택함수가 있으면 곱집합 $A \times B$에 선택함수가 있다. $A$와 $B$가 같은 집합 $Z$의 부분집합이면 합집합 $A \cup B$에도 선택함수가 있다.
4. (전역 꼴) 다음 네 문장은 서로 같다. 곧 어느 하나를 받아들이면 나머지를 모두 증명할 수 있다.
   - (가) 선택 공리: 모든 집합에 선택함수가 있다.
   - (나) 모든 집합을 정렬할 수 있다.
   - (다) 모든 집합 $A$, $B$에 대하여 $|A| \le |B|$이거나 $|B| \le |A|$이다.
   - (라) 모든 집합 $A$, $B$와 모든 전사 $g : B \to A$에 대하여 $g$는 오른쪽 역을 갖는다.

   이 사이트는 네 문장 가운데 어느 것도 받아들이지 않는다.
:::

:::english
1. For a set $X$ the following are equivalent: (a) $X$ has a choice function; (b) $X$ is well-orderable; (c) $|X| \le |H(X)|$; (d) $|X| \le |H(X)|$ or $|H(X)| \le |X|$.
2. If two sets $A$ and $B$ both have choice functions, then $|A| \le |B|$ or $|B| \le |A|$.
3. If $A$ and $B$ both have choice functions, so does $A \times B$; if moreover $A, B \subseteq Z$ for a set $Z$, so does $A \cup B$.
4. (Global form) The following are equivalent, that is, any one of them proves the others: (a) the axiom of choice: every set has a choice function; (b) every set is well-orderable; (c) for all sets $A$, $B$, $|A| \le |B|$ or $|B| \le |A|$; (d) every surjection has a right inverse. This site accepts none of them.
:::

## 직관

(1)은 이 단원과 앞 단원의 세 결과를 집합 하나에 대해 한데 모은 것입니다. 정렬이 있으면 가장 작은 원소를 골라 선택함수가 생기고, 선택함수가 있으면 체르멜로의 방법으로 원소를 하나씩 꺼내 정렬이 생기며, 정렬할 수 있는 것은 하르톡스 정렬집합 $H(X)$와 크기를 비교할 수 있는 것과 같습니다. 세 가지는 같은 집합에 대해 같은 힘을 가진 서로 다른 말입니다.

(2)와 (3)은 그 쓸모입니다. 선택함수를 정렬로 바꾸면, 정렬집합에서 할 수 있는 일, 곧 두 정렬을 견주거나 사전식으로 곱하거나 이어 붙이는 일을 선택함수가 있는 집합에서 할 수 있습니다. 정렬을 거치지 않고 두 선택함수만으로 $A \times B$의 선택함수를 만들려 하면, 공집합이 아닌 $E \subseteq A \times B$에서 첫 성분을 고른 뒤 그 첫 성분에 대한 둘째 성분들의 집합에서 다시 고르면 됩니다. 정렬로 바꾸어 보이는 것은 이것을 이미 있는 진술로 줄이는 방법입니다.

(4)는 (1)을 모든 집합에 대해 말한 것입니다. "모든 집합을 정렬할 수 있다"는 체르멜로가 선택 공리로 증명한 정리의 결론이고, 집합마다의 꼴인 [[zermelo-well-ordering-theorem|체르멜로의 정렬 정리]]와 달리 이 사이트는 이것을 증명하지 않습니다. 이 사이트에서 증명하는 것은 네 문장이 함께 성립하거나 함께 성립하지 않는다는 것뿐입니다. 이 문장은 정수론 입문의 [[well-ordering-principle|정렬 원리]]와 이름이 닮았지만 다른 것입니다. 정렬 원리는 $\mathbb{N}$의 공집합이 아닌 부분집합이 최소 원소를 갖는다는 정리이고, 이 강의의 말로는 $(\mathbb{N}, \le)$가 정렬집합이라는 것입니다.

## 증명

:::proof
아래에서 "정렬선택 (n)"은 [[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]], "체르멜로 (n)"은 [[zermelo-well-ordering-theorem|체르멜로의 정렬 정리]], "비교가능 (n)"은 [[comparability-implies-well-orderability|크기 비교 가능성과 정렬]]의 번호이다.

**1의 증명.** (가)에서 (나)는 체르멜로 (1)이고, (나)에서 (가)는 정렬선택 (1)이다. (나), (다), (라)가 서로 같다는 것은 비교가능 (1)이다.

**2의 증명.** (1)에 의해 $A$와 $B$를 둘 다 정렬할 수 있으므로, [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (2)에 의해 $|A| \le |B|$이거나 $|B| \le |A|$이다.

**3의 증명.** (1)에 의해 $A$ 위의 정렬 순서 $\preceq_A$와 $B$ 위의 정렬 순서 $\preceq_B$가 있다. [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)에 의해 $(A \times B, \preceq_{\mathrm{lex}})$는 정렬집합이므로 $A \times B$를 정렬할 수 있고, (1)에 의해 $A \times B$에 선택함수가 있다.

$A, B \subseteq Z$라 하고 $Z \times \{0, 1\}$의 부분집합 $U = (A \times \{0\}) \cup (B \times \{1\})$를 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 꼬리표를 붙인 합집합이라 하자. [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (2)에 의해 $(U, \preceq_{\mathrm{sum}})$은 정렬집합이다. 함수 $h : A \cup B \to U$를 $z \in A$이면 $h(z) = (z, 0)$, $z \in B - A$이면 $h(z) = (z, 1)$로 정한다. $A \cup B$의 원소는 $A$와 $B - A$ 가운데 정확히 한쪽에 속하므로 $h$는 함수이다. $h(z) = h(z')$이면 두 순서쌍의 첫 성분이 같으므로 $z = z'$이고, 따라서 $h$는 단사이다. 곧 $|A \cup B| \le |U|$이고, 정렬선택 (3)에 의해 $A \cup B$에 선택함수가 있다.

**4의 증명.** (가)를 받아들이면 모든 집합 $X$에 선택함수가 있으므로 (1)에 의해 $X$를 정렬할 수 있다. 곧 (나)가 성립한다. (나)를 받아들이면 모든 집합 $X$를 정렬할 수 있으므로 정렬선택 (1)에 의해 $X$에 선택함수가 있다. 곧 (가)가 성립한다. (나)와 (다)가 서로 같다는 것은 비교가능 (3)이고, (가)와 (라)가 서로 같다는 것은 [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 (6)이다.
:::

## 예시와 반례

:::example[정수와 자연수의 곱]
$\mathbb{Z}$와 $\mathbb{N}$에는 둘 다 $\mathbb{N}$으로의 단사가 있으므로 [[choice-function|선택함수]]의 (4)에 의해 선택함수가 있고, (3)에 의해 $\mathbb{Z} \times \mathbb{N}$에도 선택함수가 있습니다. 증명을 따라가 봅시다. $f : \mathbb{Z} \to \mathbb{N}$을 $n \ge 1$이면 $f(n) = 2n$, $n \le 0$이면 $f(n) = 1 - 2n$으로 정하면 $f$는 단사이고, [[well-ordered-set|정렬집합]]의 (5)의 (ii)에 의해 "$f(x) \le f(y)$"로 정한 관계 $R_f$가 $\mathbb{Z}$ 위의 정렬 순서입니다. 이 순서에서 정수는 $0, 1, -1, 2, -2, \dots$의 차례로 섭니다. $\mathbb{N}$은 보통의 순서로 정렬하고, 공집합이 아닌 $E \subseteq \mathbb{Z} \times \mathbb{N}$에서 사전식 순서의 최소 원소를 고릅니다. 그 첫 성분은 $E$의 원소들의 첫 성분 가운데 이 차례로 가장 앞선 정수이고, 둘째 성분은 그 첫 성분을 갖는 $E$의 원소들의 둘째 성분 가운데 가장 작은 자연수입니다. 예를 들어 $E = \{(-1, 1), (1, 5), (1, 3)\}$에서는 $(1, 3)$을 고릅니다.
:::

## 확인 질문

:::check[(3)에서 $A$와 $B$가 같은 집합의 부분집합이라는 가정은 왜 있는가?]
합집합 $A \cup B$를 만들기 위해서입니다. 이 사이트는 이미 있는 집합 안에서 조건으로 고른 부분집합으로 집합을 만들고, 공통 상위 집합이 없는 두 집합의 합집합은 만들지 않습니다. 같은 집합 $Z$의 부분집합이면 $A \cup B = \{z \in Z : z \in A \text{ 또는 } z \in B\}$로 만들 수 있습니다. 곱집합 $A \times B$는 곱으로 만들어지므로 이 가정이 필요 없습니다. 증명에서 쓰는 꼬리표를 붙인 합집합 $(A \times \{0\}) \cup (B \times \{1\})$도 이 가정 아래에서는 $Z \times \{0, 1\}$의 부분집합입니다.
:::

:::check[(1)의 (가)와 (나)가 같다면 선택 공리를 받아들이지 않고 모든 집합을 정렬할 수 있는가?]
그렇게 말할 수 없습니다. (1)은 집합 하나에서 "선택함수가 있으면 정렬할 수 있고, 정렬할 수 있으면 선택함수가 있다"고 말할 뿐, 어느 쪽이 성립하는지는 말하지 않습니다. (1)을 쓰려면 그 집합에 선택함수나 정렬 순서가 있다는 것을 따로 보여야 합니다. 이를테면 $\mathbb{N}$으로의 단사가 있는 집합에는 [[choice-function|선택함수]]의 (4)로 선택함수가 있고, $H(X)$는 [[hartogs-theorem|하르톡스 정리]]의 (1)로 정렬되어 있습니다.
:::

---
title: 정렬할 수 있는 두 집합의 크기 비교
title_en: Comparability of Well-Orderable Sets
aliases: [정렬할 수 있는 집합의 크기 비교, 정렬집합의 크기 비교, 크기의 비교 가능성, comparability of well-orderable sets, well-orderable sets are comparable]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
proof: full
summary: 정렬할 수 있는 두 집합 A, B 는 |A| ≤ |B| 이거나 |B| ≤ |A| 이고, 따라서 |A| < |B|, |A| = |B|, |B| < |A| 가운데 정확히 하나가 성립한다는 것을 정렬집합의 비교 정리로 직접 증명하고, 단사 A → B 가 있으면 B 의 정렬을 A 로 당겨 와 B 와 순서동형이거나 B 보다 짧은 정렬을 얻는다는 것, 크기가 같은 두 정렬집합이 순서동형이 아닐 수 있다는 것을 보인다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, inverse-function, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, properties-of-cardinality-comparison, cantor-bernstein-theorem, prime-number, well-ordering-principle, natural-numbers-are-infinite, partial-order, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, comparison-of-well-ordered-sets, well-orders-of-products-and-sums]
sources:
  - ref: open-logic-project-text
    loc: "Comparability and Hartogs' Lemma 절, content/set-theory/choice/hartogs.tex:49–74; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–62"
    checked: original
    note: "출처는 ZF 에서 '정렬 공리'와 '모든 집합 A, B 에서 |A| ≤ |B| 이거나 |B| ≤ |A|'가 서로 같다는 정리를 진술하고(hartogs.tex:49–56), 앞 방향을 A, B 의 정렬을 서수 α, β 와의 순서동형으로 옮긴 뒤 α ⊆ β 이거나 β ⊆ α 라는 것으로 증명한다(hartogs.tex:59–66). 이 항목의 (2)는 이 앞 방향의 증명이 정렬할 수 있다는 가정만 쓴다는 점을 진술로 한 것이고, 서수 대신 comparison-of-well-ordered-sets 의 비교 정리로 직접 증명한다. 뒤 방향의 증명에서 출처는 단사 f : A → β 로 A 위의 순서 {(a, b) ∈ A × A : f(a) ∈ f(b)} 를 정해 A 를 정렬하고(hartogs.tex:67–74), 이 항목의 (3)은 같은 발상(단사로 정렬을 당겨 오기)을 서수가 아닌 정렬집합 B 에 대해 쓴 것이다. 출처의 정리 가운데 뒤 방향은 하르톡스 보조정리(hartogs.tex:12–14)를 쓰며 이 항목은 다루지 않는다. 출처 idea.tex:21–62 는 자연수를 보통의 순서, 0 을 맨 뒤로 옮긴 순서, 짝수 뒤에 홀수를 둔 순서로 늘어놓고 '같은 대상을 근본적으로 다른 방식으로 늘어놓았다'(idea.tex:35–37)고 적는다. 이 항목의 (4)와 예시 '짝수와 홀수를 나눈 두 줄'이 같은 순서들(이 사이트는 1 부터 세므로 맨 뒤로 보내는 수가 1)을 쓴다."
  - ref: open-logic-project-text
    loc: "Cardinals as Ordinals 절, content/set-theory/cardinals/cardsasords.tex:18–22"
    checked: original
    note: "출처는 'A 를 정렬할 수 있다'를 'A 를 정렬하는 관계가 있다'는 뜻으로 쓴다고 설명한다. 이 항목의 가정 '정렬할 수 있다'는 well-ordered-set 의 정의이며 같은 뜻이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$|A| \le |B|$, $|A| < |B|$는 [[comparing-cardinalities|크기의 비교]], $|A| = |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 표기이고, 정렬집합, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. 다음이 성립한다.

1. (순서에서 크기로) $(A, \preceq_A)$와 $(B, \preceq_B)$가 정렬집합이라 하자.
   - (i) 둘이 순서동형이면 $|A| = |B|$이다.
   - (ii) $A$가 $B$보다 짧으면 $|A| \le |B|$이다.
   - (iii) $(A, \preceq_A)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수가 있으면 $|A| \le |B|$이다.
2. (크기의 비교) 집합 $A$와 $B$를 둘 다 정렬할 수 있으면 $|A| \le |B|$이거나 $|B| \le |A|$이다. 따라서 $|A| < |B|$, $|A| = |B|$, $|B| < |A|$ 가운데 정확히 하나가 성립한다.
3. (크기를 순서로) $A$가 집합이고 $(B, \preceq_B)$가 정렬집합이며 $|A| \le |B|$이면, $A$ 위의 정렬 순서 $R$가 있어 $(A, R)$은 $(B, \preceq_B)$와 순서동형이거나 $B$보다 짧다. 단사 $f : A \to B$를 하나 잡으면 $R = \{(x, y) \in A \times A : f(x) \preceq_B f(y)\}$로 둘 수 있다.
4. (크기가 같아도) [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (ii)의 정렬 $\preceq_1$($1$을 맨 뒤로 보낸 순서)에 대하여, $(\mathbb{N}, \le)$와 $(\mathbb{N}, \preceq_1)$은 같은 집합 위의 정렬이어서 $|\mathbb{N}| = |\mathbb{N}|$이지만 순서동형이 아니고, $(\mathbb{N}, \le)$가 $(\mathbb{N}, \preceq_1)$보다 짧다. 따라서 (1)의 (ii)에서 "$|A| \le |B|$"를 "$|A| < |B|$"로 바꾼 문장은 성립하지 않는다.
:::

:::english
The notations $|A| \le |B|$ and $|A| < |B|$ are as in comparing cardinalities, $|A| = |B|$ is as in equal cardinality, well-ordered and well-orderable sets are as in well-ordered sets, and "shorter" is as in the comparison theorem for well-ordered sets. Then:

1. (From order to size) Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be well-ordered sets.
   - (i) If they are order-isomorphic, then $|A| = |B|$.
   - (ii) If $A$ is shorter than $B$, then $|A| \le |B|$.
   - (iii) If there is a strictly order-preserving map from $(A, \preceq_A)$ to $(B, \preceq_B)$, then $|A| \le |B|$.
2. (Comparing sizes) If the sets $A$ and $B$ are both well-orderable, then $|A| \le |B|$ or $|B| \le |A|$. Hence exactly one of $|A| < |B|$, $|A| = |B|$, $|B| < |A|$ holds.
3. (From size to order) If $A$ is a set, $(B, \preceq_B)$ is a well-ordered set, and $|A| \le |B|$, then there is a well-order $R$ on $A$ such that $(A, R)$ is order-isomorphic to $(B, \preceq_B)$ or shorter than $B$. Given an injection $f : A \to B$, one may take $R = \{(x, y) \in A \times A : f(x) \preceq_B f(y)\}$.
4. (Equal size is not enough) For the well-order $\preceq_1$ (moving $1$ to the end) of (4)(ii) of well-orders on lexicographic products and ordered sums, $(\mathbb{N}, \le)$ and $(\mathbb{N}, \preceq_1)$ are well-orders on the same set, so $|\mathbb{N}| = |\mathbb{N}|$, yet they are not order-isomorphic and $(\mathbb{N}, \le)$ is shorter than $(\mathbb{N}, \preceq_1)$. Hence the sentence obtained from (1)(ii) by replacing "$|A| \le |B|$" with "$|A| < |B|$" is false.
:::

## 직관

두 집합의 크기를 비교한다는 것은 한쪽에서 다른 쪽으로 가는 단사를 찾는 일입니다. 아무 집합에서는 그런 단사를 어느 방향으로든 찾을 수 있다는 보장이 이 사이트의 도구로는 없습니다. 그런데 두 집합을 정렬할 수 있으면, 두 줄을 맨 앞부터 하나씩 맞대어 보면 됩니다. 비교 정리에 의해 한 줄이 다른 줄과 끝까지 맞거나, 한 줄이 먼저 끝나 다른 줄의 앞부분과 맞습니다. 어느 경우든 맞댄 짝이 단사이므로 크기가 비교됩니다((2)).

거꾸로 $A$에서 $B$로의 단사가 있으면 $B$의 정렬을 $A$로 당겨 와서 $A$를 정렬할 수 있고, 그렇게 얻은 줄은 $B$의 부분집합과 같은 모양이므로 $B$보다 길 수 없습니다((3)).

다만 "짧다"는 크기보다 섬세한 비교입니다. $(\mathbb{N}, \le)$ 뒤에 원소 하나를 붙인 줄은 $(\mathbb{N}, \le)$보다 길지만, 두 줄에 놓인 집합의 크기는 같습니다((4)).

## 증명

:::idea
(1)은 순서동형사상과 엄격하게 순서를 지키는 함수가 단사라는 것입니다. (2)는 비교 정리의 세 경우를 (1)로 옮기고, "정확히 하나"는 칸토어–베른슈타인 정리로 얻습니다. (3)은 정렬을 당겨 온 뒤 비교 정리의 (5)를 씁니다.
:::

:::proof
아래에서 "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "크기 (n)"은 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 번호이다.

**1의 증명.** (i) 순서동형사상은 정의에 의해 전단사이므로 $|A| = |B|$이다. (ii) $A$가 $B$보다 짧으면 순서동형사상 $g : A \to B_{\prec_B b}$가 있다. $g$는 전단사이고 $B_{\prec_B b} \subseteq B$이므로, 같은 집합 $g$를 $A$에서 $B$로의 함수로 본 것은 단사이다. 따라서 $|A| \le |B|$이다. (iii) 정렬 순서는 전순서이므로 동형 (1)의 (iii)에 의해 엄격하게 순서를 지키는 함수 $A \to B$는 단사이다.

**2의 증명.** $A$ 위의 정렬 순서 $\preceq_A$와 $B$ 위의 정렬 순서 $\preceq_B$를 하나씩 잡는다. 비교 (1)에 의해 (가), (나), (다) 가운데 하나가 성립한다. (가)이면 (1)의 (i)과 크기 (1)에 의해 $|A| \le |B|$이다. (나)이면 (1)의 (ii)에 의해 $|A| \le |B|$이다. (다)이면 (1)의 (ii)를 $A$와 $B$를 바꾸어 써서 $|B| \le |A|$이다.

"정확히 하나": 적어도 하나가 성립함을 보인다. $|A| \le |B|$이면 크기 (8)의 (ii)에 의해 $|A| < |B|$이거나 $|A| = |B|$이다. $|B| \le |A|$이면 같은 까닭으로 $|B| < |A|$이거나 $|B| = |A|$이고, 뒤의 것이면 [[equal-cardinality-is-an-equivalence|크기가 같다는 관계의 반사·대칭·추이]]의 대칭에 의해 $|A| = |B|$이다. 둘 이상이 함께 성립하지 않음을 보인다. $|A| < |B|$는 정의에 의해 $|A| \ne |B|$를 품으므로 $|A| = |B|$와 함께 성립하지 않는다. 같은 까닭과 대칭에 의해 $|B| < |A|$와 $|A| = |B|$도 함께 성립하지 않는다. $|A| < |B|$와 $|B| < |A|$가 함께 성립하면 $|A| \le |B|$이고 $|B| \le |A|$이므로 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|A| = |B|$인데, 이것은 $|A| < |B|$에 어긋난다.

**3의 증명.** 단사 $f : A \to B$를 하나 잡는다. 정렬 (5)의 (ii)에 의해 $R = \{(x, y) \in A \times A : f(x) \preceq_B f(y)\}$는 $A$ 위의 정렬 순서이고, $f$를 상으로의 함수 $f : A \to f(A)$로 본 것은 $(A, R)$에서 $(f(A), \preceq_B)$로의 순서동형사상이다. $f(A) \subseteq B$이므로 비교 (5)의 마지막 문장에 의해 $(f(A), \preceq_B)$는 $(B, \preceq_B)$와 순서동형이거나 $B$보다 짧다. 앞의 경우 동형 (5)의 추이에 의해 $(A, R)$은 $(B, \preceq_B)$와 순서동형이다. 뒤의 경우 비교 (4)의 (ii)를 $(A, R)$과 $(f(A), \preceq_B)$, $(B, \preceq_B)$와 그 자신에 써서 $(A, R)$은 $B$보다 짧다.

**4의 증명.** 아래의 정수에 관한 사실은 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)이다. [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)에 의해 $(\mathbb{N}, \le)$와 $(\mathbb{N}, \preceq_1)$은 정렬집합이고 순서동형이 아니다. 항등함수는 전단사이므로 $|\mathbb{N}| = |\mathbb{N}|$이다.

$(\mathbb{N}, \le)$가 $(\mathbb{N}, \preceq_1)$보다 짧음을 보인다. $\preceq_1$의 정의에 의해 $x \prec_1 1$인 것은 정확히 $x \ne 1$일 때이므로 $\mathbb{N}_{\prec_1 1} = \mathbb{N} - \{1\}$이고, 이 집합 위에서 $\preceq_1$은 $\le$와 같다. 함수 $s : \mathbb{N} \to \mathbb{N} - \{1\}$을 $s(n) = n + 1$로 둔다. $n \in \mathbb{N}$이면 (Z1)에 의해 $1 \le n$이고 (L3)과 (Z6)에 의해 $1 < n + 1$이므로 $n + 1 \in \mathbb{N} - \{1\}$이다. $m \in \mathbb{N} - \{1\}$이면 [[well-ordered-set|정렬집합]]의 (7)의 (i)의 증명에서처럼 $m - 1 \in \mathbb{N}$이고 $s(m - 1) = m$이므로 $s$는 전사이다. $x < y$이면 (Z7)에 의해 $x + 1 < y + 1$이다. 정렬 (7)의 (i)에 의해 $\le$는 전순서이므로, 동형 (3)의 (ii)에 의해 $s$는 $(\mathbb{N}, \le)$에서 $(\mathbb{N} - \{1\}, \le) = (\mathbb{N}_{\prec_1 1}, \preceq_1)$로의 순서동형사상이다.

마지막 문장: $A = (\mathbb{N}, \le)$, $B = (\mathbb{N}, \preceq_1)$은 $A$가 $B$보다 짧지만 $|A| = |B|$이어서 $|A| < |B|$가 아니다.
:::

## 예시와 반례

:::example[짝수와 홀수를 나눈 두 줄]
[[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 $(\mathbb{N}, \preceq_2)$(짝수 뒤에 홀수)와 $(\mathbb{N}, \preceq_1)$($1$을 맨 뒤로)를 맞대어 봅시다. $(\mathbb{N}, \preceq_1)$의 원소는 앞에서부터 $2, 3, 4, \dots$ 다음에 $1$의 차례이고, $(\mathbb{N}, \preceq_2)$의 원소는 $2, 4, 6, \dots$ 다음에 $1, 3, 5, \dots$의 차례입니다. 함수 $h : \mathbb{N} \to \mathbb{N}$을 $m \ne 1$이면 $h(m) = 2(m - 1)$, $h(1) = 1$로 두면, $h$는 $2, 3, 4, \dots$를 $2, 4, 6, \dots$에 차례대로 보내고 맨 뒤의 $1$을 $1$에 보냅니다. $h$의 상은 짝수 전체에 $1$을 더한 집합 $\{x \in \mathbb{N} : x \preceq_2 1\}$이고, $(\mathbb{N}, \preceq_2)$에서 $1$의 다음 원소가 $3$이므로 이 집합은 $\mathbb{N}_{\prec_2 3}$입니다(정렬집합의 (6)의 (i)). $h$는 $(\mathbb{N}, \preceq_1)$에서 $(\mathbb{N}_{\prec_2 3}, \preceq_2)$로의 순서동형사상이므로 $(\mathbb{N}, \preceq_1)$은 $(\mathbb{N}, \preceq_2)$보다 짧습니다. 그래도 두 정렬은 같은 집합 위에 있으므로 크기는 같습니다.
:::

## 확인 질문

:::check[정렬집합 $(A, \preceq_A)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수가 있고 $(B, \preceq_B)$에서 $(A, \preceq_A)$로의 엄격하게 순서를 지키는 함수도 있으면, 두 정렬집합은 순서동형인가?]
그렇습니다. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (5)에 의해 첫째 함수가 있으면 $B$가 $A$보다 짧지 않고, 둘째 함수가 있으면 $A$가 $B$보다 짧지 않습니다. 비교 정리의 (4)의 (iv)의 세 경우 가운데 남는 것은 순서동형뿐입니다. 크기만 보면 (1)의 (iii)과 칸토어–베른슈타인 정리로 $|A| = |B|$까지만 알 수 있고, 순서동형이라는 것은 비교 정리가 주는 더 강한 결론입니다.
:::

:::check[(2)의 증명은 $A$와 $B$를 정렬하는 순서를 하나씩 잡는다. 이 잡기는 선택 공리를 쓰는가?]
쓰지 않습니다. "정렬할 수 있다"는 정렬 순서가 있다는 가정이고, 두 집합에 대해 하나씩, 곧 두 번 잡는 것은 "그런 것이 있다"는 문장에서 그런 것 하나에 이름을 붙이는 보통의 논리 단계입니다. 이 강의에서 선택 공리는 모든 집합에 선택함수, 곧 공집합이 아닌 부분집합마다 그 원소 하나를 내놓는 함수가 있다는 명제의 이름이고, 이 증명은 그런 함수를 쓰지 않습니다.
:::

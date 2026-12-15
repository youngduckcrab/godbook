---
title: 사전식 순서와 이어 붙인 순서
title_en: Lexicographic Order and Ordered Sum
aliases: [사전식 순서, 이어 붙인 순서, 순서합, 꼬리표를 붙인 합집합, lexicographic order, lexicographic product, ordered sum, disjoint sum]
kind: definition
field: logic-foundations
msc: ["06A05", "06A06"]
level: intro
summary: 두 부분순서집합에서 곱집합 위의 사전식 순서와, 꼬리표 0, 1 로 서로소로 만든 합집합 위에 앞의 것 뒤에 뒤의 것을 이어 붙인 순서를 정의하고, 둘 다 부분순서이며 두 순서가 전순서이면 전순서라는 것, 각 줄과 앞부분·뒷부분이 원래 순서와 순서동형이라는 것, 앞부분이 시작 마디라는 것을 증명한다.
requires: [set, subset, set-operations, cartesian-product, power-set, function, injective-surjective-bijective, well-ordering-principle, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Addition 절, content/set-theory/ord-arithmetic/addition.tex:20–28 (disjoint sum, tags 0 and 1), 30–48 (reverse lexicographic ordering, 서수의 합), 57–66 (Lemma ordsumlessiswo); Ordinal Multiplication 절, content/set-theory/ord-arithmetic/multiplication.tex:14–33 (서수의 곱); Ordinal Exponentiation 절, content/set-theory/ord-arithmetic/exponentiation.tex:21–26 (Potter 인용)"
    checked: original
    note: "출처는 A 와 B 의 'disjoint sum' 을 A ⊔ B = (A × {0}) ∪ (B × {1}) 로 정의하고, 0 과 1 을 어느 것이 어디서 왔는지 기억하는 'arbitrary tags' 라 부른다(addition.tex:20–28). 이 항목의 꼬리표를 붙인 합집합은 이 집합과 같다. 출처는 이 사이트가 정의하지 않는 서수들의 순서쌍에 '⟨α₁, α₂⟩ 가 ⟨β₁, β₂⟩ 보다 작은 것은 α₂ ∈ β₂ 이거나, α₂ = β₂ 이고 α₁ ∈ β₁ 일 때' 로 순서를 주고, 둘째 성분부터 비교하므로 'reverse lexicographic' 이라 부른다(addition.tex:30–42). 서수의 합은 α ⊔ β 에 이 순서를 준 것의 순서형이다(addition.tex:43–48). 꼬리표를 둘째 성분에 두었으므로 출처의 이 순서는 꼬리표를 먼저 비교하고 같으면 첫째 성분을 비교하는 것이고, 이 항목의 이어 붙인 순서의 엄격한 꼴((5))과 같은 규칙이다. 출처 Lemma ordsumlessiswo 는 α ⊔ β 위의 이 순서가 정렬이라고 진술하고 증명은 'Obviously ... connected' 로 시작한다(addition.tex:57–66). 출처의 서수의 곱은 α × β 에 같은 reverse lexicographic 순서를 준 것이고 출처는 이것을 'β 의 각 원소를 α 의 사본으로 바꾸는 것' 이라 설명한다(multiplication.tex:14–22). 이 항목의 사전식 순서는 첫째 성분부터 비교하므로, 출처의 α × β 위의 순서는 두 성분을 맞바꾸면 이 항목의 β × α 위의 사전식 순서의 엄격한 꼴과 같은 규칙이다. 출처는 꼬리표를 붙인 합집합은 아무 두 집합 A, B 에 정의하지만, 그 위의 순서와 곱집합 위의 순서는 서수에서만 정의한다(검색어 lexicographic, rlexless, ordered sum, ordered product, pairs 로 content 전체를 찾았다). 'ordered sum' 과 'ordered product' 라는 이름은 출처의 Ordinal Exponentiation 절이 인용한 Potter 의 글(exponentiation.tex:21–26)에 나온다. 이 항목은 두 순서를 일반 부분순서집합에서 정의한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
곱집합과 순서쌍의 같음은 [[cartesian-product|곱집합]]의 것이고, 부분순서, 엄격한 부분, 제한한 순서, 전순서는 [[partial-order|부분순서와 전순서]], 최대 원소와 엄격한 상계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]], 순서를 지키는 함수와 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. $0$과 $1$은 정수이고 $0 \ne 1$이다([[well-ordering-principle|정렬 원리]]의 (L3)).

$(A, \preceq_A)$와 $(B, \preceq_B)$를 부분순서집합이라 하고 $\prec_A$, $\prec_B$를 각각의 엄격한 부분이라 하자.

- $A \times B$ 위의 관계 $\preceq_{\mathrm{lex}}$를, $(a, b), (a', b') \in A \times B$에 대하여 $(a, b) \preceq_{\mathrm{lex}} (a', b')$인 것이 정확히 "$a \prec_A a'$이거나, $a = a'$이고 $b \preceq_B b'$"일 때로 정한다. 이것을 $A \times B$ 위의 **사전식 순서**(lexicographic order)라 하고, 그 엄격한 부분을 $\prec_{\mathrm{lex}}$로 쓴다.
- $(A \times \{0\}) \cup (B \times \{1\})$을 $A$와 $B$의 **꼬리표를 붙인 합집합**이라 한다. 그 위의 관계 $\preceq_{\mathrm{sum}}$을, $(x, i), (y, j) \in (A \times \{0\}) \cup (B \times \{1\})$에 대하여 $(x, i) \preceq_{\mathrm{sum}} (y, j)$인 것이 정확히 다음 셋 가운데 하나가 성립할 때로 정한다.
  - $i = j = 0$이고 $x \preceq_A y$이다.
  - $i = j = 1$이고 $x \preceq_B y$이다.
  - $i = 0$이고 $j = 1$이다.

  이것을 $(A, \preceq_A)$ 뒤에 $(B, \preceq_B)$를 **이어 붙인 순서**(ordered sum)라 하고, 그 엄격한 부분을 $\prec_{\mathrm{sum}}$으로 쓴다. 함수 $u_0 : A \to (A \times \{0\}) \cup (B \times \{1\})$과 $u_1 : B \to (A \times \{0\}) \cup (B \times \{1\})$을 $u_0(a) = (a, 0)$, $u_1(b) = (b, 1)$로 정한다.

다음이 성립한다. 아래에서 $U = (A \times \{0\}) \cup (B \times \{1\})$이다.

1. (사전식 순서는 부분순서) $\preceq_{\mathrm{lex}}$는 $A \times B$ 위의 부분순서이다. $(a, b) \prec_{\mathrm{lex}} (a', b')$인 것은 정확히 "$a \prec_A a'$이거나, $a = a'$이고 $b \prec_B b'$"일 때이다. $(a, b) \preceq_{\mathrm{lex}} (a', b')$이면 $a \preceq_A a'$이다.
2. (사전식 순서와 전순서)
   - (i) $\preceq_A$와 $\preceq_B$가 전순서이면 $\preceq_{\mathrm{lex}}$는 전순서이다.
   - (ii) $\preceq_{\mathrm{lex}}$가 전순서이고 $B \ne \emptyset$이면 $\preceq_A$는 전순서이다. $\preceq_{\mathrm{lex}}$가 전순서이고 $A \ne \emptyset$이면 $\preceq_B$는 전순서이다.
3. (사전식 순서의 줄)
   - (i) $a \in A$이면 $s_a(b) = (a, b)$로 정한 함수 $s_a : B \to \{a\} \times B$는 $(B, \preceq_B)$에서 $\preceq_{\mathrm{lex}}$를 $\{a\} \times B$로 제한한 부분순서집합 $(\{a\} \times B, \preceq_{\mathrm{lex}})$로의 순서동형사상이다.
   - (ii) $a \prec_A a'$이면 모든 $b, b' \in B$에서 $(a, b) \prec_{\mathrm{lex}} (a', b')$이다.
   - (iii) $p(a, b) = a$로 정한 함수 $p : A \times B \to A$는 $(A \times B, \preceq_{\mathrm{lex}})$에서 $(A, \preceq_A)$로의 순서를 지키는 함수이다.
4. (꼬리표) $(A \times \{0\}) \cap (B \times \{1\}) = \emptyset$이다. $U$의 원소는 $x \in A$인 $(x, 0)$이거나 $x \in B$인 $(x, 1)$이고, 둘 가운데 정확히 하나이다. $u_0$과 $u_1$은 단사이고 그 상은 각각 $A \times \{0\}$과 $B \times \{1\}$이다.
5. (이어 붙인 순서는 부분순서) $\preceq_{\mathrm{sum}}$은 $U$ 위의 부분순서이다. $(x, i) \prec_{\mathrm{sum}} (y, j)$인 것은 정확히 "$i = j = 0$이고 $x \prec_A y$"이거나 "$i = j = 1$이고 $x \prec_B y$"이거나 "$i = 0$이고 $j = 1$"일 때이다. $\preceq_{\mathrm{sum}}$이 전순서인 것은 정확히 $\preceq_A$와 $\preceq_B$가 둘 다 전순서일 때이다.
6. (앞부분과 뒷부분)
   - (i) $u_0$은 $(A, \preceq_A)$에서 $\preceq_{\mathrm{sum}}$을 $A \times \{0\}$으로 제한한 부분순서집합 $(A \times \{0\}, \preceq_{\mathrm{sum}})$로의 순서동형사상이고, $u_1$은 $(B, \preceq_B)$에서 $(B \times \{1\}, \preceq_{\mathrm{sum}})$로의 순서동형사상이다.
   - (ii) $a \in A$, $b \in B$이면 $(a, 0) \prec_{\mathrm{sum}} (b, 1)$이다. 따라서 $B \times \{1\}$의 원소는 모두 $A \times \{0\}$의 엄격한 상계이다.
   - (iii) $A \times \{0\}$은 $U$의 시작 마디이다.
   - (iv) $a \in A$이면 $(a, 0)$보다 엄격하게 작은 $U$의 원소 전체의 집합은 $\{x \in A : x \prec_A a\} \times \{0\}$이다. $b \in B$이면 $(b, 1)$보다 엄격하게 작은 $U$의 원소 전체의 집합은 $(A \times \{0\}) \cup (\{y \in B : y \prec_B b\} \times \{1\})$이다.
7. (빈 집합과 원소 하나)
   - (i) $B = \emptyset$이면 $U = A \times \{0\}$이고 $u_0$은 $(A, \preceq_A)$에서 $(U, \preceq_{\mathrm{sum}})$으로의 순서동형사상이다. $A = \emptyset$이면 $U = B \times \{1\}$이고 $u_1$은 $(B, \preceq_B)$에서 $(U, \preceq_{\mathrm{sum}})$으로의 순서동형사상이다.
   - (ii) $B = \{b\}$이면 $(b, 1)$은 $(U, \preceq_{\mathrm{sum}})$의 최대 원소이고 $A \times \{0\}$의 엄격한 상계이며, $(b, 1)$보다 엄격하게 작은 $U$의 원소 전체의 집합은 $A \times \{0\}$이다.
:::

:::english
Cartesian products and equality of ordered pairs are as in the Cartesian-product entry; partial orders, strict parts, restricted orders, and total orders are as in the entry on partial orders; greatest elements and strict upper bounds as in the entry on bounds; initial segments as in the entry on chains; order-preserving maps and order isomorphisms as in the entry on order-preserving maps. Here $0$ and $1$ are integers and $0 \ne 1$ ((L3) of the well-ordering principle).

Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be partially ordered sets with strict parts $\prec_A$ and $\prec_B$.

- Define the relation $\preceq_{\mathrm{lex}}$ on $A \times B$ by declaring, for $(a, b), (a', b') \in A \times B$, that $(a, b) \preceq_{\mathrm{lex}} (a', b')$ exactly when "$a \prec_A a'$, or $a = a'$ and $b \preceq_B b'$". This is the **lexicographic order** on $A \times B$; its strict part is written $\prec_{\mathrm{lex}}$.
- The set $(A \times \{0\}) \cup (B \times \{1\})$ is called the **tagged union** of $A$ and $B$. Define the relation $\preceq_{\mathrm{sum}}$ on it by declaring, for $(x, i), (y, j)$ in it, that $(x, i) \preceq_{\mathrm{sum}} (y, j)$ exactly when one of the following holds:
  - $i = j = 0$ and $x \preceq_A y$;
  - $i = j = 1$ and $x \preceq_B y$;
  - $i = 0$ and $j = 1$.

  This is the **ordered sum** of $(A, \preceq_A)$ followed by $(B, \preceq_B)$; its strict part is written $\prec_{\mathrm{sum}}$. Define functions $u_0 : A \to (A \times \{0\}) \cup (B \times \{1\})$ and $u_1 : B \to (A \times \{0\}) \cup (B \times \{1\})$ by $u_0(a) = (a, 0)$ and $u_1(b) = (b, 1)$.

The following hold, where $U = (A \times \{0\}) \cup (B \times \{1\})$.

1. (The lexicographic order is a partial order) $\preceq_{\mathrm{lex}}$ is a partial order on $A \times B$. We have $(a, b) \prec_{\mathrm{lex}} (a', b')$ exactly when "$a \prec_A a'$, or $a = a'$ and $b \prec_B b'$". If $(a, b) \preceq_{\mathrm{lex}} (a', b')$, then $a \preceq_A a'$.
2. (Lexicographic order and total orders)
   - (i) If $\preceq_A$ and $\preceq_B$ are total, then $\preceq_{\mathrm{lex}}$ is total.
   - (ii) If $\preceq_{\mathrm{lex}}$ is total and $B \ne \emptyset$, then $\preceq_A$ is total. If $\preceq_{\mathrm{lex}}$ is total and $A \ne \emptyset$, then $\preceq_B$ is total.
3. (Rows of the lexicographic order)
   - (i) For $a \in A$, the function $s_a : B \to \{a\} \times B$ given by $s_a(b) = (a, b)$ is an order isomorphism from $(B, \preceq_B)$ to $(\{a\} \times B, \preceq_{\mathrm{lex}})$, the restriction of $\preceq_{\mathrm{lex}}$ to $\{a\} \times B$.
   - (ii) If $a \prec_A a'$, then $(a, b) \prec_{\mathrm{lex}} (a', b')$ for all $b, b' \in B$.
   - (iii) The function $p : A \times B \to A$ given by $p(a, b) = a$ is an order-preserving map from $(A \times B, \preceq_{\mathrm{lex}})$ to $(A, \preceq_A)$.
4. (Tags) $(A \times \{0\}) \cap (B \times \{1\}) = \emptyset$. Every element of $U$ is $(x, 0)$ with $x \in A$ or $(x, 1)$ with $x \in B$, and exactly one of the two. The maps $u_0$ and $u_1$ are injective with images $A \times \{0\}$ and $B \times \{1\}$.
5. (The ordered sum is a partial order) $\preceq_{\mathrm{sum}}$ is a partial order on $U$. We have $(x, i) \prec_{\mathrm{sum}} (y, j)$ exactly when "$i = j = 0$ and $x \prec_A y$", or "$i = j = 1$ and $x \prec_B y$", or "$i = 0$ and $j = 1$". $\preceq_{\mathrm{sum}}$ is total exactly when $\preceq_A$ and $\preceq_B$ are both total.
6. (Front and back parts)
   - (i) $u_0$ is an order isomorphism from $(A, \preceq_A)$ to $(A \times \{0\}, \preceq_{\mathrm{sum}})$, the restriction of $\preceq_{\mathrm{sum}}$ to $A \times \{0\}$, and $u_1$ is an order isomorphism from $(B, \preceq_B)$ to $(B \times \{1\}, \preceq_{\mathrm{sum}})$.
   - (ii) If $a \in A$ and $b \in B$, then $(a, 0) \prec_{\mathrm{sum}} (b, 1)$. Hence every element of $B \times \{1\}$ is a strict upper bound of $A \times \{0\}$.
   - (iii) $A \times \{0\}$ is an initial segment of $U$.
   - (iv) If $a \in A$, the set of elements of $U$ strictly below $(a, 0)$ is $\{x \in A : x \prec_A a\} \times \{0\}$. If $b \in B$, the set of elements of $U$ strictly below $(b, 1)$ is $(A \times \{0\}) \cup (\{y \in B : y \prec_B b\} \times \{1\})$.
7. (Empty sets and one element)
   - (i) If $B = \emptyset$, then $U = A \times \{0\}$ and $u_0$ is an order isomorphism from $(A, \preceq_A)$ to $(U, \preceq_{\mathrm{sum}})$. If $A = \emptyset$, then $U = B \times \{1\}$ and $u_1$ is an order isomorphism from $(B, \preceq_B)$ to $(U, \preceq_{\mathrm{sum}})$.
   - (ii) If $B = \{b\}$, then $(b, 1)$ is the greatest element of $(U, \preceq_{\mathrm{sum}})$ and a strict upper bound of $A \times \{0\}$, and the set of elements of $U$ strictly below $(b, 1)$ is $A \times \{0\}$.
:::

## 직관

사전식 순서는 사전에서 두 글자 낱말을 늘어놓는 방법입니다. 첫 글자로 먼저 비교하고, 첫 글자가 같을 때만 둘째 글자를 봅니다. $A$의 원소마다 $B$를 한 줄씩 늘어놓고, 그 줄들을 $A$의 순서대로 쌓은 모양입니다((3)).

이어 붙인 순서는 $A$를 먼저 늘어놓고 그 뒤에 $B$를 늘어놓는 것입니다. 다만 $A$와 $B$가 원소를 함께 가질 수 있으므로 그냥 $A \cup B$에 순서를 주면 같은 원소가 앞에도 뒤에도 있어야 하는 일이 생깁니다. 그래서 $A$의 원소에는 꼬리표 $0$을, $B$의 원소에는 꼬리표 $1$을 붙여 서로 다른 원소로 만듭니다((4)). 꼬리표로 앞뒤를 먼저 정하고, 같은 꼬리표끼리는 원래 순서로 비교합니다.

(2)의 (ii)에 공집합이 아니라는 가정이 붙는 것은, 예컨대 $B = \emptyset$이면 $A \times B = \emptyset$이 되어 $A$의 순서에 대해 아무것도 알려 주지 않기 때문입니다. 이어 붙인 순서에는 이런 가정이 필요 없습니다. $A$의 두 원소는 꼬리표 $0$을 붙인 채로 그대로 $U$ 안에 있기 때문입니다.

## 증명

:::idea
모든 진술은 정의의 경우를 나눠 [[partial-order|부분순서와 전순서]]의 (1)과 (3)을 쓰는 것으로 나옵니다. 사전식 순서에서는 첫째 성분이 같은지 엄격하게 작은지로, 이어 붙인 순서에서는 꼬리표가 같은지 다른지로 경우를 나눕니다. 꼬리표가 다르면 그 순서쌍들이 다르다는 것은 $0 \ne 1$과 순서쌍의 같음에서 나옵니다.
:::

:::hint
$\preceq_{\mathrm{sum}}$의 추이성에서는 먼저 "$(x, i) \preceq_{\mathrm{sum}} (y, j)$이면 $i = 1$이고 $j = 0$인 일은 없다"를 확인해 보세요. 그러면 세 원소의 꼬리표가 가질 수 있는 모양이 몇 가지로 줄어듭니다.
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호이다. $(x, i) = (y, j)$인 것은 정확히 $x = y$이고 $i = j$일 때라는 순서쌍의 같음을 거듭 쓴다.

**1의 증명.** 반사성: $a = a$이고 $b \preceq_B b$이므로 $(a, b) \preceq_{\mathrm{lex}} (a, b)$이다.

반대칭성: $(a, b) \preceq_{\mathrm{lex}} (a', b')$이고 $(a', b') \preceq_{\mathrm{lex}} (a, b)$라 하자. $a \prec_A a'$이면 둘째 관계에서 $a' \prec_A a$이거나 $a' = a$인데, 순서 (1)의 (iii)에 의해 $a \prec_A a'$와 $a' \preceq_A a$는 함께 성립하지 않으므로 둘 다 불가능하다. 같은 까닭으로 $a' \prec_A a$도 아니다. 따라서 두 관계 모두 둘째 경우이고 $a = a'$, $b \preceq_B b'$, $b' \preceq_B b$이므로 $b = b'$이다.

추이성: $(a, b) \preceq_{\mathrm{lex}} (a', b')$이고 $(a', b') \preceq_{\mathrm{lex}} (a'', b'')$이라 하자. 두 관계에서 $a \preceq_A a'$, $a' \preceq_A a''$이다(순서 (1)의 (i)). $a \prec_A a'$이거나 $a' \prec_A a''$이면 순서 (1)의 (iv)에 의해 $a \prec_A a''$이므로 $(a, b) \preceq_{\mathrm{lex}} (a'', b'')$이다. 그렇지 않으면 $a = a' = a''$이고 $b \preceq_B b' \preceq_B b''$이므로 $b \preceq_B b''$이다.

엄격한 부분: $a \prec_A a'$이면 $a \ne a'$이므로 $(a, b) \ne (a', b')$이고 $(a, b) \preceq_{\mathrm{lex}} (a', b')$이다. $a = a'$이고 $b \prec_B b'$이면 $b \ne b'$이므로 역시 $(a, b) \prec_{\mathrm{lex}} (a', b')$이다. 거꾸로 $(a, b) \prec_{\mathrm{lex}} (a', b')$이면, $a \prec_A a'$이거나, $a = a'$이고 $b \preceq_B b'$인데 이때 $(a, b) \ne (a', b')$이므로 $b \ne b'$, 곧 $b \prec_B b'$이다.

마지막 문장은 두 경우 모두 $a \preceq_A a'$이라는 것(순서 (1)의 (i))이다.

**2의 증명.** (i) $(a, b), (a', b') \in A \times B$라 하자. $a \ne a'$이면 순서 (3)에 의해 $a \prec_A a'$이거나 $a' \prec_A a$이므로 두 쌍은 비교 가능하다. $a = a'$이면 $b \preceq_B b'$이거나 $b' \preceq_B b$이므로 역시 비교 가능하다.

(ii) $B \ne \emptyset$이라 하고 $b \in B$를 잡는다. $a, a' \in A$이면 $(a, b)$와 $(a', b)$가 비교 가능하다. $(a, b) \preceq_{\mathrm{lex}} (a', b)$이면 (1)에 의해 $a \preceq_A a'$이고, $(a', b) \preceq_{\mathrm{lex}} (a, b)$이면 $a' \preceq_A a$이다. $A \ne \emptyset$이고 $a \in A$를 잡으면, $b, b' \in B$에서 $(a, b)$와 $(a, b')$이 비교 가능하다. $a \prec_A a$는 성립하지 않으므로 $(a, b) \preceq_{\mathrm{lex}} (a, b')$은 $b \preceq_B b'$과 같고 반대쪽도 같다.

**3의 증명.** (i) $s_a(b) = s_a(b')$이면 $(a, b) = (a, b')$이므로 $b = b'$이다. $\{a\} \times B$의 원소는 $(a, b)$ 꼴이므로 $s_a$는 전사이다. 따라서 $s_a$는 전단사이다. $a \prec_A a$는 성립하지 않으므로 $(a, b) \preceq_{\mathrm{lex}} (a, b')$인 것은 정확히 $b \preceq_B b'$일 때이고, 순서 (4)에 의해 이것은 제한한 순서에서도 같다.

(ii) $a \prec_A a'$이면 $a \ne a'$이므로 (1)의 엄격한 부분의 첫째 경우이다.

(iii) (1)의 마지막 문장이다.

**4의 증명.** $(x, i)$가 두 집합에 모두 속하면 $i = 0$이고 $i = 1$이어서 $0 \ne 1$에 어긋난다. $U$의 원소는 합집합의 정의에 의해 $A \times \{0\}$이나 $B \times \{1\}$에 속하고, 방금 본 대로 둘 가운데 하나에만 속한다. $u_0(a) = u_0(a')$이면 $(a, 0) = (a', 0)$이므로 $a = a'$이고, $u_1$도 같다. 상이 $A \times \{0\}$, $B \times \{1\}$인 것은 정의에서 바로 나온다.

**5의 증명.** 정의의 세 경우를 차례로 (가), (나), (다)라 하자. (4)에 의해 $(x, 0) \in U$이면 $x \in A$이고 $(x, 1) \in U$이면 $x \in B$이므로 (가)와 (나)의 비교는 뜻이 있다. 또 $(x, i) \preceq_{\mathrm{sum}} (y, j)$이면 세 경우 모두에서 "$i = 1$이고 $j = 0$"이 아니다.

반사성: $(x, 0)$에는 (가), $(x, 1)$에는 (나)가 성립한다.

반대칭성: $(x, i) \preceq_{\mathrm{sum}} (y, j)$이고 $(y, j) \preceq_{\mathrm{sum}} (x, i)$라 하자. 앞 문단에 의해 "$i = 1, j = 0$"도 "$j = 1, i = 0$"도 아니므로 $i = j$이다. $i = j = 0$이면 두 관계가 모두 (가)이므로 $x \preceq_A y$, $y \preceq_A x$이고 $x = y$이다. $i = j = 1$이면 (나)로 같다.

추이성: $(x, i) \preceq_{\mathrm{sum}} (y, j) \preceq_{\mathrm{sum}} (z, k)$라 하자. $i = 0$이고 $k = 1$이면 (다)에 의해 $(x, i) \preceq_{\mathrm{sum}} (z, k)$이다. $i = 1$이면 $j = 1$이고 그러면 $k = 1$이다. $k = 0$이면 $j = 0$이고 그러면 $i = 0$이다. 따라서 남은 경우는 $i = j = k$이고, 이때 $\preceq_A$나 $\preceq_B$의 추이성으로 (가)나 (나)가 나온다.

엄격한 부분: (다)의 경우는 $i \ne j$이므로 두 쌍이 다르다. (가)의 경우 두 쌍이 다른 것은 정확히 $x \ne y$일 때이므로 "$x \preceq_A y$이고 다르다"는 $x \prec_A y$와 같다. (나)도 같다.

전순서: $\preceq_A$와 $\preceq_B$가 전순서라 하고 $(x, i), (y, j) \in U$라 하자. $i \ne j$이면 하나는 $0$이고 다른 하나는 $1$이므로 (다)에 의해 비교 가능하다. $i = j = 0$이면 $x, y \in A$가 비교 가능하므로 (가)에 의해, $i = j = 1$이면 (나)에 의해 비교 가능하다. 거꾸로 $\preceq_{\mathrm{sum}}$이 전순서이고 $x, y \in A$이면 $(x, 0)$과 $(y, 0)$이 비교 가능한데, 꼬리표가 둘 다 $0$이므로 (나), (다)는 성립하지 않고 (가)에 의해 $x \preceq_A y$이거나 $y \preceq_A x$이다. $B$도 같다.

**6의 증명.** (i) (4)에 의해 $u_0$은 $A$에서 $A \times \{0\}$으로의 전단사이다. $a, a' \in A$에서 $(a, 0) \preceq_{\mathrm{sum}} (a', 0)$이 성립하는 경우는 (가)뿐이므로 이것은 정확히 $a \preceq_A a'$일 때이고, 순서 (4)에 의해 제한한 순서에서도 같다. $u_1$도 (나)로 같다.

(ii) (다)에 의해 $(a, 0) \preceq_{\mathrm{sum}} (b, 1)$이고 $0 \ne 1$이므로 두 쌍은 다르다.

(iii) $A \times \{0\} \subseteq U$이다. $w \in U$, $(a, 0) \in A \times \{0\}$이고 $w \preceq_{\mathrm{sum}} (a, 0)$이라 하자. $w = (y, j)$로 쓰면 5의 증명의 첫 문단에 의해 $j = 1$일 수 없으므로 $j = 0$이고 $w \in A \times \{0\}$이다.

(iv) $w = (y, j) \prec_{\mathrm{sum}} (a, 0)$이면 (iii)의 논법으로 $j = 0$이고 (5)에 의해 $y \prec_A a$이다. 거꾸로 $y \prec_A a$이면 (5)에 의해 $(y, 0) \prec_{\mathrm{sum}} (a, 0)$이다. $w = (y, j) \prec_{\mathrm{sum}} (b, 1)$이면 (5)에 의해 $j = 0$이거나, $j = 1$이고 $y \prec_B b$이다. 거꾸로 $A \times \{0\}$의 원소는 (ii)에 의해, $y \prec_B b$인 $(y, 1)$은 (5)에 의해 $(b, 1)$보다 엄격하게 작다.

**7의 증명.** (i) $B = \emptyset$이면 $B \times \{1\} = \emptyset$이므로 $U = A \times \{0\}$이고, (6)의 (i)의 제한한 순서는 순서 (4)에 의해 $\preceq_{\mathrm{sum}}$ 자신이다. $A = \emptyset$도 같다.

(ii) $U$의 원소는 $(a, 0)$ ($a \in A$)이거나 $(b, 1)$이다. 앞의 것은 (6)의 (ii)에 의해 $(a, 0) \prec_{\mathrm{sum}} (b, 1)$이고, 뒤의 것은 반사성에 의해 $(b, 1) \preceq_{\mathrm{sum}} (b, 1)$이다. 따라서 $(b, 1)$은 최대 원소이고, (6)의 (ii)에 의해 $A \times \{0\}$의 엄격한 상계이다. 마지막 등식은 (6)의 (iv)에서 $\{y \in B : y \prec_B b\} = \emptyset$인 경우이다($b \prec_B b$는 성립하지 않는다).
:::

## 예시와 반례

:::example[$\{1, 2\} \times \{1, 2, 3\}$의 사전식 순서]
$A = \{1, 2\}$, $B = \{1, 2, 3\}$에 정수의 $\le$를 제한한 순서를 주면 둘 다 전순서이므로 (2)의 (i)에 의해 사전식 순서는 전순서이고, 여섯 원소는
$$
\begin{aligned}
&(1, 1) \prec_{\mathrm{lex}} (1, 2) \prec_{\mathrm{lex}} (1, 3) \\
&\prec_{\mathrm{lex}} (2, 1) \prec_{\mathrm{lex}} (2, 2) \prec_{\mathrm{lex}} (2, 3)
\end{aligned}
$$
으로 늘어섭니다. 앞의 셋이 $1$의 줄 $\{1\} \times B$이고 (3)의 (ii)에 의해 뒤의 줄 $\{2\} \times B$의 모든 원소보다 작습니다. 한편 둘째 성분을 먼저 비교하는 규칙으로 늘어놓으면 $(1, 1), (2, 1), (1, 2), (2, 2), (1, 3), (2, 3)$의 차례가 됩니다. 이것은 두 성분을 맞바꾼 $B \times A$의 사전식 순서와 같은 모양입니다.
:::

:::example[$\{1, 2\}$ 뒤에 $\{1, 2\}$를 이어 붙인 순서]
$A = B = \{1, 2\}$에 정수의 $\le$를 제한한 순서를 줍니다. 꼬리표를 붙인 합집합은 $U = \{(1, 0), (2, 0), (1, 1), (2, 1)\}$이고 원소가 넷입니다. $A \cup B = \{1, 2\}$는 원소가 둘뿐이므로, 같은 집합을 두 번 이어 붙이려면 꼬리표가 필요합니다. 정의에 의해
$$
\begin{aligned}
&(1, 0) \prec_{\mathrm{sum}} (2, 0) \\
&\prec_{\mathrm{sum}} (1, 1) \prec_{\mathrm{sum}} (2, 1)
\end{aligned}
$$
이고 (5)에 의해 전순서입니다. $B$의 $1$에 꼬리표를 붙인 $(1, 1)$은 $A$의 $2$에 꼬리표를 붙인 $(2, 0)$보다 뒤에 있습니다. (6)의 (iii)에 의해 앞의 둘 $\{(1, 0), (2, 0)\}$은 $U$의 시작 마디입니다.
:::

:::counterexample[$\{1, 2\}$에 두 순서를 꼬리표 없이 이어 붙이려 할 때]
$(A, \preceq_A) = (\{1, 2\}, \le)$ 뒤에 거꾸로 된 순서 $(B, \preceq_B) = (\{1, 2\}, \ge)$를 꼬리표 없이 $A \cup B = \{1, 2\}$ 위에서 이어 붙여 봅시다. "$A$의 순서와 $B$의 순서를 지키고, $A$의 원소는 $B$의 원소보다 앞에 둔다"를 그대로 관계로 적으면 $R = {\preceq_A} \cup {\preceq_B} \cup (A \times B)$입니다. 그러면 $1 \le 2$이므로 $(1, 2) \in R$이고, $2 \in A$, $1 \in B$이므로 $(2, 1) \in A \times B \subseteq R$입니다. $1 \ne 2$이므로 $R$은 반대칭적이 아니고 부분순서가 아닙니다. 꼬리표를 붙이면 $(2, 0) \prec_{\mathrm{sum}} (1, 1)$이고 $(1, 0) \prec_{\mathrm{sum}} (2, 0)$이어서 이런 충돌이 생기지 않습니다.
:::

:::counterexample[$(\mathscr{P}(\{1, 2\}), \subseteq)$와 $(\{1\}, \le)$의 사전식 순서]
$A = \mathscr{P}(\{1, 2\})$에 $\subseteq$를, $B = \{1\}$에 $\le$를 줍니다. $(\{1\}, 1)$과 $(\{2\}, 1)$을 비교하려면 $\{1\} \subseteq \{2\}$이고 $\{1\} \ne \{2\}$이거나, $\{1\} = \{2\}$이어야 하는데(반대쪽도 같다) 어느 것도 성립하지 않습니다. 곧 이 사전식 순서는 전순서가 아닙니다. 이것은 (2)의 (ii)가 말하는 것과 맞습니다. $B \ne \emptyset$이고 $A$가 전순서가 아니면 사전식 순서도 전순서가 아닙니다.
:::

## 확인 질문

:::check[$\preceq_B$가 전순서가 아닌데도 $A \times B$의 사전식 순서가 전순서일 수 있는가?]
있습니다. $A = \emptyset$이면 $A \times B = \emptyset$이고, 공집합 위의 부분순서는 비교할 두 원소가 없으므로 전순서입니다. 그래서 (2)의 (ii)의 둘째 문장에는 $A \ne \emptyset$이 필요합니다. $A \ne \emptyset$이면 (2)의 (ii)에 의해 그런 일은 없습니다.
:::

:::check[$(\mathbb{Z}, \le)$ 뒤에 $(\mathbb{Z}, \le)$를 이어 붙인 순서에서 $\mathbb{Z} \times \{0\}$은 위로 유계인가? 상한을 갖는가?]
(6)의 (ii)에 의해 $B \times \{1\} = \mathbb{Z} \times \{1\}$의 원소는 모두 $\mathbb{Z} \times \{0\}$의 상계이므로 위로 유계입니다. $(x, 0)$ 꼴의 원소는 상계가 아닙니다. $(x + 1, 0)$이 $\mathbb{Z} \times \{0\}$에 속하고 $(x, 0)$보다 엄격하게 크기 때문입니다. 따라서 상계 전체는 $\mathbb{Z} \times \{1\}$이고, 이것은 최소 원소를 갖지 않습니다($(y, 1)$보다 $(y - 1, 1)$이 엄격하게 작습니다). 그래서 상한은 없습니다.
:::

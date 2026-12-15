---
title: 정렬집합의 비교 정리
title_en: Comparison Theorem for Well-Ordered Sets
aliases: [정렬집합의 비교, 비교 정리, 짧다, 보다 짧다, comparison of well-orderings, well-orderings are comparable, shorter well-ordering]
kind: theorem
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 두 정렬집합 A, B 에 대해 "A 와 B 가 순서동형이다", "A 가 어떤 B_{≺b} 와 순서동형이다", "B 가 어떤 A_{≺a} 와 순서동형이다" 가운데 정확히 하나가 성립한다는 비교 정리를 분리 공리만으로 증명하고, "A 가 B 보다 짧다"를 정의해 비반사·추이·삼분법과 순서동형으로 바꾸어 넣기를 진술하며, 엄격하게 순서를 지키는 함수가 있으면 B 가 A 보다 짧지 않다는 것을 보인다.
requires: [set, subset, cartesian-product, function, function-composition, injective-surjective-bijective, image-and-preimage, inverse-function, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, strictly-order-preserving-maps-on-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Order-Isomorphisms 절, content/set-theory/ordinals/iso.tex:116–136 (Lemma lemordsegments), 138–162 (Theorem thm:woalwayscomparable); Ordinals as Order-Types 절, Corollary ordtypesworklikeyouwant, content/set-theory/ordinals/ordtype.tex:56–62"
    checked: original
    note: "출처는 '두 정렬 가운데 하나는 다른 것의 (진부분이 아닐 수도 있는) 시작 마디와 순서동형이다'를 진술하고(iso.tex:138–141), 분리 공리로 f = {(a, b) ∈ A × B : ⟨A_a, <_a⟩ 와 ⟨B_b, ⋖_b⟩ 가 순서동형} 을 정한 뒤, Lemma lemordsegments(iso.tex:116–136)로 f 가 순서동형사상임을, Lemma wellordinitialsegment 로 dom f 와 ran f 가 시작 마디임을 보이고, 둘 다 진부분이면 A − dom f 와 B − ran f 의 최소 원소 a, b 에 대해 (a, b) ∈ f 가 되어 모순이라는 것으로 증명한다(iso.tex:143–161). 이 항목의 (2)와 (1)의 존재 부분은 이 증명을 같은 길로 적은 것이다. 출처는 Lemma lemordsegments 의 오른쪽에서 왼쪽 방향을 'similar' 로 남기는데, 이 항목은 a_1 ≺ a_2 이면 b_1 ≺ b_2 인 방향과, ran f 가 시작 마디라는 것을 h⁻¹ 로 직접 보여 그 방향을 쓰지 않는다. (1)의 '정확히 하나'는 출처의 정리 진술에는 없는 부분이고, 이 항목은 strictly-order-preserving-maps-on-well-ordered-sets 의 (2)와 (5)로 증명한다. 출처는 서수를 정의한 뒤 순서형에 대해 'ordtype(A, <) ∈ ordtype(B, ⋖) 인 것은 정확히 어떤 b ∈ B 에 대해 ⟨A, <⟩ 가 ⟨B_b, ⋖_b⟩ 와 순서동형일 때'라고 적는다(ordtype.tex:56–62). 이 항목의 '짧다'는 이 오른쪽 조건을 서수 없이 이름 붙인 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$(A, \preceq_A)$와 $(B, \preceq_B)$를 [[well-ordered-set|정렬집합]]이라 하고 $\prec_A$, $\prec_B$를 각각의 엄격한 부분이라 하자. $A_{\prec_A a}$, $B_{\prec_B b}$와 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, $A$나 $B$의 부분집합에는 늘 제한한 순서를 준다. 순서동형사상과 "순서동형이다"는 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다.

**짧다.** $(A, \preceq_A)$가 $(B, \preceq_B)$**보다 짧다**는 것은 정확히 $(A, \preceq_A)$와 $(B_{\prec_B b}, \preceq_B)$가 순서동형인 $b \in B$가 있을 때이다. 순서가 분명하면 "$A$가 $B$보다 짧다"고 줄여 말한다. 이것은 두 정렬집합 사이의 성질을 말하는 낱말이고, 모든 정렬집합을 원소로 하는 집합 위의 관계로 쓰지 않는다.

다음이 성립한다.

1. (비교 정리) 다음 셋 가운데 정확히 하나가 성립한다.
   - (가) $(A, \preceq_A)$와 $(B, \preceq_B)$가 순서동형이다.
   - (나) $(A, \preceq_A)$와 $(B_{\prec_B b}, \preceq_B)$가 순서동형인 $b \in B$가 있다. 곧 $A$가 $B$보다 짧다.
   - (다) $(B, \preceq_B)$와 $(A_{\prec_A a}, \preceq_A)$가 순서동형인 $a \in A$가 있다. 곧 $B$가 $A$보다 짧다.

   (나)의 $b$와 (다)의 $a$는 있으면 하나뿐이다. (가)에서 $A$에서 $B$로의 순서동형사상, (나)에서 $A$에서 $B_{\prec_B b}$로의 순서동형사상, (다)에서 $B$에서 $A_{\prec_A a}$로의 순서동형사상은 각각 하나뿐이다.
2. (비교하는 함수) [[set|집합]]의 조건으로 정한 부분집합
   $$
   \begin{aligned}
   f = \{&(a, b) \in A \times B : \\
   &(A_{\prec_A a}, \preceq_A) \text{와} \\
   &(B_{\prec_B b}, \preceq_B) \text{가 순서동형}\}
   \end{aligned}
   $$
   을 생각하자. $D = \{a \in A : (a, b) \in f \text{인 } b \in B \text{가 있다}\}$라 하면 $f$는 $D$에서 $B$로의 함수이고, $D$는 $A$의 시작 마디, 상 $f(D)$는 $B$의 시작 마디이며, $f : D \to f(D)$는 $(D, \preceq_A)$에서 $(f(D), \preceq_B)$로의 순서동형사상이다. 또 $D = A$이거나 $f(D) = B$이다.
3. (시작 마디로 가는 순서동형사상) $(A, \preceq_A)$가 $B$의 어떤 시작 마디와 순서동형인 것은 정확히 (가)나 (나)가 성립할 때이다. $A$가 $B$보다 짧은 것은 정확히 $(A, \preceq_A)$가 $B$의 어떤 진부분 시작 마디와 순서동형일 때이다.
4. (짧다의 성질) $(C, \preceq_C)$, $(A', \preceq_{A'})$, $(B', \preceq_{B'})$도 정렬집합이라 하자.
   - (i) (비반사) $A$는 $A$보다 짧지 않다.
   - (ii) (바꾸어 넣기) $(A, \preceq_A)$와 $(A', \preceq_{A'})$가 순서동형이고 $(B, \preceq_B)$와 $(B', \preceq_{B'})$가 순서동형이면, $A$가 $B$보다 짧은 것은 정확히 $A'$이 $B'$보다 짧을 때이다.
   - (iii) (추이) $A$가 $B$보다 짧고 $B$가 $C$보다 짧으면 $A$는 $C$보다 짧다.
   - (iv) (삼분법) "$(A, \preceq_A)$와 $(B, \preceq_B)$가 순서동형이다", "$A$가 $B$보다 짧다", "$B$가 $A$보다 짧다" 가운데 정확히 하나가 성립한다.
   - (v) (시작 마디) $b \in B$이면 $B_{\prec_B b}$는 $B$보다 짧다. $b, b' \in B$이고 $b \prec_B b'$이면 $B_{\prec_B b}$는 $B_{\prec_B b'}$보다 짧다.
5. (엄격하게 순서를 지키는 함수) $(A, \preceq_A)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수가 있는 것은 정확히 "$(A, \preceq_A)$와 $(B, \preceq_B)$가 순서동형이거나 $A$가 $B$보다 짧을 때", 곧 $B$가 $A$보다 짧지 않을 때이다. 특히 $S \subseteq B$이면 $(S, \preceq_B)$는 $(B, \preceq_B)$와 순서동형이거나 $B$보다 짧다.
:::

:::english
Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be well-ordered sets with strict parts $\prec_A$ and $\prec_B$. The sets $A_{\prec_A a}$, $B_{\prec_B b}$ and initial segments are as for chains and initial segments, and subsets of $A$ or $B$ always carry the restricted order. Order isomorphisms and "order-isomorphic" are as defined earlier.

**Shorter.** $(A, \preceq_A)$ is **shorter than** $(B, \preceq_B)$ exactly when there is $b \in B$ such that $(A, \preceq_A)$ and $(B_{\prec_B b}, \preceq_B)$ are order-isomorphic. When the orders are clear we say "$A$ is shorter than $B$". This word describes a property of two well-ordered sets; it is not used as a relation on a set whose elements are all well-ordered sets.

The following hold.

1. (Comparison theorem) Exactly one of the following holds:
   - (a) $(A, \preceq_A)$ and $(B, \preceq_B)$ are order-isomorphic;
   - (b) there is $b \in B$ such that $(A, \preceq_A)$ and $(B_{\prec_B b}, \preceq_B)$ are order-isomorphic, i.e. $A$ is shorter than $B$;
   - (c) there is $a \in A$ such that $(B, \preceq_B)$ and $(A_{\prec_A a}, \preceq_A)$ are order-isomorphic, i.e. $B$ is shorter than $A$.

   The $b$ in (b) and the $a$ in (c) are unique when they exist. The order isomorphism from $A$ to $B$ in (a), from $A$ to $B_{\prec_B b}$ in (b), and from $B$ to $A_{\prec_A a}$ in (c) is in each case unique.
2. (The comparing function) Consider the subset defined by a condition
   $$
   \begin{aligned}
   f = \{&(a, b) \in A \times B : \\
   &(A_{\prec_A a}, \preceq_A) \text{ and} \\
   &(B_{\prec_B b}, \preceq_B) \\
   &\text{are order-isomorphic}\}.
   \end{aligned}
   $$
   Let $D = \{a \in A : (a, b) \in f \text{ for some } b \in B\}$. Then $f$ is a function from $D$ to $B$, $D$ is an initial segment of $A$, the image $f(D)$ is an initial segment of $B$, and $f : D \to f(D)$ is an order isomorphism from $(D, \preceq_A)$ to $(f(D), \preceq_B)$. Moreover, $D = A$ or $f(D) = B$.
3. (Order isomorphisms onto initial segments) $(A, \preceq_A)$ is order-isomorphic to some initial segment of $B$ exactly when (a) or (b) holds. $A$ is shorter than $B$ exactly when $(A, \preceq_A)$ is order-isomorphic to some proper initial segment of $B$.
4. (Properties of "shorter") Let $(C, \preceq_C)$, $(A', \preceq_{A'})$, $(B', \preceq_{B'})$ also be well-ordered sets.
   - (i) (Irreflexivity) $A$ is not shorter than $A$.
   - (ii) (Substitution) If $(A, \preceq_A)$ and $(A', \preceq_{A'})$ are order-isomorphic and $(B, \preceq_B)$ and $(B', \preceq_{B'})$ are order-isomorphic, then $A$ is shorter than $B$ exactly when $A'$ is shorter than $B'$.
   - (iii) (Transitivity) If $A$ is shorter than $B$ and $B$ is shorter than $C$, then $A$ is shorter than $C$.
   - (iv) (Trichotomy) Exactly one of "$(A, \preceq_A)$ and $(B, \preceq_B)$ are order-isomorphic", "$A$ is shorter than $B$", "$B$ is shorter than $A$" holds.
   - (v) (Initial segments) For $b \in B$, $B_{\prec_B b}$ is shorter than $B$. For $b, b' \in B$ with $b \prec_B b'$, $B_{\prec_B b}$ is shorter than $B_{\prec_B b'}$.
5. (Strictly order-preserving maps) There is a strictly order-preserving map from $(A, \preceq_A)$ to $(B, \preceq_B)$ exactly when "$(A, \preceq_A)$ and $(B, \preceq_B)$ are order-isomorphic or $A$ is shorter than $B$", that is, exactly when $B$ is not shorter than $A$. In particular, if $S \subseteq B$, then $(S, \preceq_B)$ is order-isomorphic to $(B, \preceq_B)$ or shorter than $B$.
:::

## 직관

두 정렬집합을 맨 앞부터 하나씩 짝지어 나간다고 생각해 봅시다. $A$의 맨 앞과 $B$의 맨 앞, 그다음끼리, 끝없이 이어지는 원소들 뒤의 극한 원소끼리도 짝을 짓습니다. 어느 한쪽이 먼저 바닥나면 짝짓기가 끝납니다. $A$가 먼저 바닥나면 $A$는 $B$의 앞부분 $B_{\prec b}$와 순서동형이고, $B$가 먼저 바닥나면 그 반대이며, 동시에 바닥나면 $A$와 $B$가 순서동형입니다. 비교 정리 (1)은 이 세 경우가 전부이고 겹치지 않는다는 것입니다.

"하나씩 짝지어 나간다"는 원소를 차례로 고르는 일처럼 들리지만, 증명은 아무것도 고르지 않습니다. $a$와 $b$를 짝지을지는 "$a$ 앞의 부분과 $b$ 앞의 부분이 순서동형인가"라는 조건 하나로 정해지므로, 짝 전체 $f$를 분리 공리로 한꺼번에 정할 수 있습니다((2)). 두 부분이 순서동형인지는 함수를 고르지 않아도 참이거나 거짓인 문장이고, 순서동형사상이 있다면 하나뿐이라는 것([[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (3))이 짝이 하나로 정해지게 합니다.

"짧다"는 수의 $<$처럼 움직입니다. 자기보다 짧지 않고, 짧은 것보다 짧은 것은 짧으며, 두 정렬집합은 순서동형이거나 한쪽이 짧습니다((4)). 다만 "짧다"는 "순서동형이다"를 같은 것으로 보았을 때의 비교이므로, $A$와 $B$가 순서동형이어도 $A = B$일 필요는 없습니다.

## 증명

:::idea
(2)에서 $f$가 함수이고 순서를 지킨다는 것은 모두 "순서동형인 두 시작 마디는 같다"는 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (6)에서 나옵니다. $D$와 $f(D)$가 둘 다 진부분 시작 마디라면 그 바깥의 첫 원소 $a$, $b$가 다시 짝이 되어야 하므로 모순입니다. (1)의 "정확히 하나"는 같은 항목의 (2), 곧 정렬집합은 자기의 진부분 시작 마디와 순서동형이 아니라는 것으로 보입니다.
:::

:::hint
(2)에서 $(a_1, b_1), (a_2, b_2) \in f$이고 $a_1 \prec_A a_2$라 하세요. 순서동형사상 $h : A_{\prec_A a_2} \to B_{\prec_B b_2}$를 $A_{\prec_A a_1}$에 제한하면 어디로 가는 순서동형사상이 될까요?
:::

:::proof
아래에서 "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "마디 (n)"은 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 번호, "엄격 (n)"은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 번호이다. "순서동형이다"가 반사적·대칭적·추이적이라는 것은 동형 (5)이고, 이것을 따로 밝히지 않고 쓴다. 정렬집합의 시작 마디에 제한한 순서는 마디 (4)에 의해 정렬집합이다.

**2의 증명.** *$f$는 함수이고 단사이다.* $(a, b), (a, b') \in f$이면 $(B_{\prec_B b}, \preceq_B)$와 $(B_{\prec_B b'}, \preceq_B)$가 모두 $(A_{\prec_A a}, \preceq_A)$와 순서동형이므로 서로 순서동형이고, 엄격 (6)의 (i)에 의해 $b = b'$이다. 따라서 $f$는 $D$에서 $B$로의 [[function|함수]]이다. 같은 까닭으로 $(a, b), (a', b) \in f$이면 엄격 (6)의 (i)을 $A$에 써서 $a = a'$이므로 $f$는 단사이다.

*짝의 아래쪽.* $a_2 \in D$이고 $b_2 = f(a_2)$이며 $a_1 \prec_A a_2$라 하자. $h$를 $(A_{\prec_A a_2}, \preceq_A)$에서 $(B_{\prec_B b_2}, \preceq_B)$로의 순서동형사상이라 하자. $a_1 \in A_{\prec_A a_2}$이고 마디 (4)의 (ii)에 의해 $(A_{\prec_A a_2})_{\prec_A a_1} = A_{\prec_A a_1}$이다. 엄격 (5)의 (i)과 (iii)을 정렬집합 $(A_{\prec_A a_2}, \preceq_A)$, $(B_{\prec_B b_2}, \preceq_B)$와 $h$에 쓰면, $h$를 $A_{\prec_A a_1}$에 제한한 것은 $A_{\prec_A a_1}$에서 $(B_{\prec_B b_2})_{\prec_B h(a_1)}$로의 순서동형사상이고, $h(a_1) \in B_{\prec_B b_2}$이므로 마디 (4)의 (ii)에 의해 이 집합은 $B_{\prec_B h(a_1)}$이다. 따라서 $(a_1, h(a_1)) \in f$이다. 정리하면 다음이 성립한다.

(★) $a_2 \in D$이고 $h$가 $A_{\prec_A a_2}$에서 $B_{\prec_B f(a_2)}$로의 순서동형사상이면, $a_1 \prec_A a_2$인 모든 $a_1$에서 $a_1 \in D$이고 $f(a_1) = h(a_1) \prec_B f(a_2)$이다.

*$D$는 시작 마디이고 $f$는 엄격하게 순서를 지킨다.* $x \in A$, $a_2 \in D$, $x \preceq_A a_2$이면 $x = a_2 \in D$이거나 $x \prec_A a_2$이어서 (★)에 의해 $x \in D$이다. 따라서 $D$는 $A$의 시작 마디이다. $a_1, a_2 \in D$이고 $a_1 \prec_A a_2$이면 (★)에 의해 $f(a_1) \prec_B f(a_2)$이다.

*$f(D)$는 시작 마디이다.* $y \in B$, $b_2 \in f(D)$, $y \preceq_B b_2$라 하자. $y = b_2$이면 $y \in f(D)$이다. $y \prec_B b_2$이면 $b_2 = f(a_2)$인 $a_2 \in D$와 순서동형사상 $h : A_{\prec_A a_2} \to B_{\prec_B b_2}$가 있고, $y \in B_{\prec_B b_2}$이므로 $h$가 전사여서 $y = h(a_1)$인 $a_1 \in A_{\prec_A a_2}$가 있다. (★)에 의해 $y = h(a_1) = f(a_1) \in f(D)$이다.

*순서동형.* $\preceq_A$가 전순서이고 $f : D \to B$가 엄격하게 순서를 지키므로 동형 (3)의 (i)에 의해 $f : D \to f(D)$는 $(D, \preceq_A)$에서 $(f(D), \preceq_B)$로의 순서동형사상이다.

*$D = A$이거나 $f(D) = B$이다.* 둘 다 아니라고 하자. 마디 (1)에 의해 $D = A_{\prec_A a}$, $f(D) = B_{\prec_B b}$인 $a \in A$, $b \in B$가 있다. 그러면 $f : D \to f(D)$가 $(A_{\prec_A a}, \preceq_A)$에서 $(B_{\prec_B b}, \preceq_B)$로의 순서동형사상이므로 $f$의 정의에 의해 $(a, b) \in f$이고 $a \in D = A_{\prec_A a}$인데, 이는 사슬 (3)의 $a \notin A_{\prec_A a}$에 어긋난다.

**1의 증명.** *적어도 하나.* (2)의 $f$와 $D$에서 $D = A$이면 $f$는 $(A, \preceq_A)$에서 $B$의 시작 마디 $f(D)$로의 순서동형사상이고, 마디 (1)에 의해 $f(D) = B$이면 (가), $f(D) = B_{\prec_B b}$이면 (나)가 성립한다. $f(D) = B$이면 동형 (4)의 (iii)에 의해 $f^{-1}$은 $(B, \preceq_B)$에서 $(D, \preceq_A)$로의 순서동형사상이고, 마찬가지로 (가)나 (다)가 성립한다.

*많아야 하나.* (가)와 (나)가 함께 성립하면 $(B, \preceq_B)$가 $(B_{\prec_B b}, \preceq_B)$와 순서동형이 되어 엄격 (2)에 어긋난다. (가)와 (다)도 같은 까닭으로 함께 성립하지 않는다. (나)와 (다)가 함께 성립한다고 하자. $g$를 $(B, \preceq_B)$에서 $(A_{\prec_A a}, \preceq_A)$로의 순서동형사상이라 하면, $g$를 $A$로 가는 함수로 본 것은 엄격하게 순서를 지키고 그 상 $A_{\prec_A a}$는 $A$의 시작 마디이므로, 엄격 (5)의 (i)에 의해 $g$를 $B_{\prec_B b}$에 제한한 것은 $B_{\prec_B b}$에서 $A_{\prec_A g(b)}$로의 순서동형사상이다. 따라서 $(A, \preceq_A)$는 $(B_{\prec_B b}, \preceq_B)$와, 그래서 $(A_{\prec_A g(b)}, \preceq_A)$와 순서동형이 되어 엄격 (2)에 어긋난다.

*하나뿐인 것.* (나)의 $b$, $b'$이 둘 다 있으면 $B_{\prec_B b}$와 $B_{\prec_B b'}$이 $A$와 순서동형이므로 서로 순서동형이고, 엄격 (6)의 (i)에 의해 $b = b'$이다. (다)의 $a$도 같다. 순서동형사상이 하나뿐인 것은 엄격 (3)을 (가)에서는 $(A, \preceq_A)$와 $(B, \preceq_B)$에, (나)에서는 $(A, \preceq_A)$와 정렬집합 $(B_{\prec_B b}, \preceq_B)$에, (다)에서는 $(B, \preceq_B)$와 $(A_{\prec_A a}, \preceq_A)$에 쓴 것이다.

**3의 증명.** 마디 (1)에 의해 $B$의 시작 마디는 $B$이거나 어떤 $B_{\prec_B b}$이고, 진부분 시작 마디는 정확히 $B_{\prec_B b}$ 꼴의 집합이다. 이것을 "짧다"의 정의와 (가), (나)에 맞춰 읽은 것이다.

**4의 증명.** (i) $A$가 $A$보다 짧으면 $(A, \preceq_A)$가 어떤 $(A_{\prec_A a}, \preceq_A)$와 순서동형이 되어 엄격 (2)에 어긋난다.

(ii) $A$가 $B$보다 짧아서 $(A, \preceq_A)$가 $(B_{\prec_B b}, \preceq_B)$와 순서동형이라 하고, $\varphi$를 $(B, \preceq_B)$에서 $(B', \preceq_{B'})$로의 순서동형사상이라 하자. 엄격 (5)의 (i)과 (iii)에 의해 $\varphi$를 $B_{\prec_B b}$에 제한한 것은 $B_{\prec_B b}$에서 $B'_{\prec_{B'} \varphi(b)}$로의 순서동형사상이다. 따라서 $(A', \preceq_{A'})$는 $(A, \preceq_A)$, $(B_{\prec_B b}, \preceq_B)$를 거쳐 $(B'_{\prec_{B'} \varphi(b)}, \preceq_{B'})$와 순서동형이고, $A'$은 $B'$보다 짧다. 반대 방향은 $A$와 $A'$, $B$와 $B'$의 구실을 바꾼 것이다.

(iii) $(A, \preceq_A)$가 $(B_{\prec_B b}, \preceq_B)$와 순서동형이고 $\psi$가 $(B, \preceq_B)$에서 $(C_{\prec_C c}, \preceq_C)$로의 순서동형사상이라 하자. $\psi$를 $C$로 가는 함수로 본 것은 엄격하게 순서를 지키고 그 상 $C_{\prec_C c}$는 $C$의 시작 마디이므로, 엄격 (5)의 (i)에 의해 $\psi$를 $B_{\prec_B b}$에 제한한 것은 $B_{\prec_B b}$에서 $C_{\prec_C \psi(b)}$로의 순서동형사상이다. 따라서 $(A, \preceq_A)$는 $(C_{\prec_C \psi(b)}, \preceq_C)$와 순서동형이고 $A$는 $C$보다 짧다.

(iv) (1)을 "짧다"로 읽은 것이다.

(v) $(B_{\prec_B b}, \preceq_B)$는 동형 (4)의 (i)의 항등함수로 자기 자신과 순서동형이므로 $B_{\prec_B b}$는 $B$보다 짧다. $b \prec_B b'$이면 $b \in B_{\prec_B b'}$이고 마디 (4)의 (ii)에 의해 $(B_{\prec_B b'})_{\prec_B b} = B_{\prec_B b}$이므로, 같은 까닭으로 $B_{\prec_B b}$는 정렬집합 $(B_{\prec_B b'}, \preceq_B)$보다 짧다.

**5의 증명.** $g : A \to B$가 엄격하게 순서를 지키는데 $B$가 $A$보다 짧다고 하자. $h$를 $(B, \preceq_B)$에서 $(A_{\prec_A a}, \preceq_A)$로의 순서동형사상이라 하면, 동형 (4)의 (ii)에 의해 합성 $h \circ g$는 $(A, \preceq_A)$에서 $(A_{\prec_A a}, \preceq_A)$로의 엄격하게 순서를 지키는 함수이고, 사슬 (3)에 의해 $A_{\prec_A a}$는 진부분 시작 마디이므로 엄격 (2)에 어긋난다. 따라서 $B$는 $A$보다 짧지 않고, (4)의 (iv)에 의해 $(A, \preceq_A)$와 $(B, \preceq_B)$가 순서동형이거나 $A$가 $B$보다 짧다. 거꾸로 순서동형사상 $A \to B$나 $A \to B_{\prec_B b}$가 있으면, 그것을 $B$로 가는 함수로 본 것은 엄격하게 순서를 지키는 함수이다(동형 (2)와, $B_{\prec_B b}$의 순서가 $\preceq_B$의 제한이라는 것).

마지막 문장: $S \subseteq B$이면 $\{(x, x) : x \in S\}$는 $(S, \preceq_B)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수이다. 정렬 (4)에 의해 $(S, \preceq_B)$는 정렬집합이므로 앞의 것을 쓴다.
:::

## 예시와 반례

:::example[자연수와 그 부분집합]
$(\mathbb{N}, \le)$와 짝수인 자연수 전체 $E$에 $\le$를 제한한 정렬집합 $(E, \le)$를 비교합니다. $n$을 $2n$으로 보내는 함수는 $(\mathbb{N}, \le)$에서 $(E, \le)$로의 전단사이고 $m < n$인 것은 정확히 $2m < 2n$일 때이므로 순서동형사상입니다. 그래서 (가)가 성립하고 (4)의 (iv)에 의해 어느 쪽도 다른 쪽보다 짧지 않습니다. (5)의 마지막 문장이 말하는 대로, $E$는 $\mathbb{N}$의 부분집합이지만 $\mathbb{N}$보다 짧지 않을 수 있습니다. 반면 $\{1, 2, 3\}$은 $\mathbb{N}_{< 4}$ 자신이므로 (4)의 (v)에 의해 $\mathbb{N}$보다 짧습니다.
:::

:::counterexample[정수와 자연수]
(1)에서 둘 다 정렬집합이라는 가정은 뺄 수 없습니다. $(\mathbb{Z}, \le)$와 $(\mathbb{N}, \le)$를 봅시다.

- (가)는 성립하지 않습니다. 순서동형사상은 최소 원소를 옮기는데([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (ii)), $\mathbb{N}$에는 최소 원소 $1$이 있고 $\mathbb{Z}$에는 최소 원소가 없습니다([[well-ordered-set|정렬집합]]의 (7)의 (ii)).
- (나)도 성립하지 않습니다. $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$은 $n = 1$이면 공집합이라 $\mathbb{Z}$로의 전단사가 없고, $n \ne 1$이면 최소 원소 $1$을 가지므로 같은 까닭으로 $\mathbb{Z}$와 순서동형이 아닙니다.
- (다)의 꼴, 곧 $(\mathbb{N}, \le)$가 어떤 $\mathbb{Z}_{< a}$와 순서동형인 것도 성립하지 않습니다. $\mathbb{Z}_{< a}$는 $a - 1$을 최대 원소로 갖는데($x < a$이면 [[prime-number]]의 (Z1)에 의해 $x + 1 \le a$, 곧 $x \le a - 1$), $(\mathbb{N}, \le)$에는 최대 원소가 없습니다.

세 경우가 모두 깨지므로 정렬되지 않은 전순서집합 사이에서는 비교 정리의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$(\{1, 2\}, \le)$와 $(\{5, 7, 9\}, \le)$ 가운데 어느 쪽이 짧은가?]
$\{1, 2\}$가 짧습니다. $1$을 $5$로, $2$를 $7$로 보내는 함수는 $(\{1, 2\}, \le)$에서 $\{5, 7, 9\}_{< 9} = \{5, 7\}$로의 순서동형사상이므로 (나)가 성립합니다. (1)의 "정확히 하나"에 의해 두 집합은 순서동형이 아니고 $\{5, 7, 9\}$는 $\{1, 2\}$보다 짧지 않습니다.
:::

:::check[$A$가 $B$보다 짧으면 $|A| \le |B|$인가?]
그렇습니다. $A$에서 $B_{\prec_B b}$로의 순서동형사상을 $B$로 가는 함수로 보면 단사이므로 [[comparing-cardinalities|크기의 비교]]의 뜻으로 $|A| \le |B|$입니다.
:::

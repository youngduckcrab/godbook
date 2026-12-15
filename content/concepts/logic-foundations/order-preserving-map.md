---
title: 순서를 지키는 함수와 순서동형
title_en: Order-Preserving Maps and Order Isomorphisms
aliases: [순서를 지키는 함수, 엄격하게 순서를 지키는 함수, 순서동형사상, 순서동형, order-preserving map, monotone map, strictly order-preserving map, order isomorphism, order-isomorphic]
kind: definition
field: logic-foundations
msc: ["06A06"]
level: intro
summary: 부분순서집합 사이의 함수가 순서를 지키는 것, 엄격하게 순서를 지키는 것, 순서동형사상인 것을 정의하고, 세 조건의 관계, 전순서집합에서 엄격하게 순서를 지키는 함수는 상으로의 순서동형사상이라는 것, 항등·합성·역함수, 순서동형이 상계·최대 원소·상한·사슬·시작 마디를 옮긴다는 것, 이미 있는 순증가·단조증가와의 일치를 증명한다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, function-composition, composition-preserves-injectivity-and-surjectivity, image-and-preimage, adding-or-removing-an-element, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, prime-number, well-ordering-principle, recursion-theorem, derivative-and-monotonicity]
sources:
  - ref: open-logic-project-text
    loc: "Isomorphism 절, content/sets-functions-relations/functions/isomorphic-functions.tex:26–40 (isomorphism of ⟨X, R⟩ and ⟨Y, S⟩, 예 f(x) = 7 − x); Order-Isomorphisms 절, content/set-theory/ordinals/iso.tex:11–18 (order-isomorphism), 25–38 (Lemma isoscompose, Corollary ordisoisequiv), 95–111 (Lemma wellordinitialsegment)"
    checked: original
    note: "출처의 Isomorphism 절은 관계 R 을 가진 집합 X 와 관계 S 를 가진 집합 Y 사이의 전단사 f 가 '모든 x₁, x₂ ∈ X 에서 ⟨x₁, x₂⟩ ∈ R iff ⟨f(x₁), f(x₂)⟩ ∈ S' 이면 isomorphism 이라 한다(isomorphic-functions.tex:26–33). 이 항목의 순서동형사상은 R, S 가 부분순서일 때의 이 정의와 같다. 같은 절의 예(isomorphic-functions.tex:35–40)는 f(x) = 7 − x 가 ⟨{1, 2, 3}, <⟩ 에서 ⟨{4, 5, 6}, >⟩ 로의 isomorphism 이라고 적는다. 확인 질문 '$f(x) = -x$는 $(\\mathbb{Z}, \\le)$에서 $(\\mathbb{Z}, \\le)$로의 순서를 지키는 함수인가?' 의 둘째 부분은 이 예와 같은 발상(뒤집는 함수가 거꾸로 된 순서로의 순서동형사상)이다. 출처의 Order-Isomorphisms 절은 정렬집합 ⟨A, <⟩, ⟨B, ⋖⟩ 사이의 전단사 f 가 'x < y iff f(x) ⋖ f(y)' 를 만족하면 order-isomorphism 이라 하고, 그런 f 가 있으면 두 정렬집합이 order-isomorphic 이라 한다(iso.tex:11–18). 이 항목은 등호를 넣은 꼴로 정의하고, 엄격한 꼴과 같다는 것을 (2)에서 증명한다. 출처는 순서동형에 기호를 붙이지만 이 항목은 기호를 두지 않는다. (4)의 (ii) 가운데 순서동형사상의 합성은 출처 Lemma isoscompose(iso.tex:25–35)와 같고, 출처는 증명을 연습문제로 남긴다. 출처 Corollary ordisoisequiv(iso.tex:36–38)는 order-isomorphic 이 'an equivalence relation' 이라고 적는다. 이 항목의 (5)는 같은 세 성질을 적고 동치관계라 부르지 않는다. (6)의 (i)과 (iv)의 둘째 문장은 출처 Lemma wellordinitialsegment(iso.tex:95–111: 정렬집합 사이의 순서동형 f 와 a ∈ A 에서 f|_{A_a} 는 A_a 에서 B_{f(a)} 로의 순서동형)를 일반 부분순서집합으로 넓힌 것이다. 순서를 지키는 함수와 엄격하게 순서를 지키는 함수는 출처의 sets-functions-relations 와 set-theory 부분에 정의로 없다(검색어 preserv, increasing, monoton, isotone, embedding 으로 두 부분 전체를 찾았다. arithmetization/cauchy.tex:218 은 'monotonically decreasing' 을 정의 없이 쓴다). '순서를 지키는 함수', '엄격하게 순서를 지키는 함수', '순서동형사상' 은 이 사이트가 붙인 이름이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$(P, \preceq_1)$과 $(Q, \preceq_2)$를 [[partial-order|부분순서집합]]이라 하고 $\prec_1$, $\prec_2$를 각각의 엄격한 부분이라 하자. $f : P \to Q$가 [[function|함수]]일 때 다음을 정의한다.

- $f$가 **순서를 지키는 함수**(order-preserving map)인 것은 정확히 모든 $x, y \in P$에 대하여 $x \preceq_1 y$이면 $f(x) \preceq_2 f(y)$일 때이다.
- $f$가 **엄격하게 순서를 지키는 함수**(strictly order-preserving map)인 것은 정확히 모든 $x, y \in P$에 대하여 $x \prec_1 y$이면 $f(x) \prec_2 f(y)$일 때이다.
- $f$가 **순서동형사상**(order isomorphism)인 것은 정확히 $f$가 [[injective-surjective-bijective|전단사]]이고 모든 $x, y \in P$에 대하여 $x \preceq_1 y$인 것이 정확히 $f(x) \preceq_2 f(y)$일 때이다.
- $(P, \preceq_1)$과 $(Q, \preceq_2)$가 **순서동형이다**(order-isomorphic)는 것은 정확히 $(P, \preceq_1)$에서 $(Q, \preceq_2)$로의 순서동형사상이 있을 때이다.

이 세 이름은 늘 어느 두 부분순서집합 사이의 함수인지와 함께 말한다. 같은 집합에 다른 순서를 주면 같은 함수가 순서를 지키는지가 달라질 수 있다. 다음이 성립한다. (5)에서 $(R, \preceq_3)$도 부분순서집합이다.

1. (세 조건의 관계)
   - (i) 엄격하게 순서를 지키는 함수는 순서를 지키는 함수이다.
   - (ii) 순서를 지키는 함수가 [[injective-surjective-bijective|단사]]이면 엄격하게 순서를 지키는 함수이다.
   - (iii) $\preceq_1$이 전순서이고 $f$가 엄격하게 순서를 지키는 함수이면 $f$는 단사이고, 모든 $x, y \in P$에 대하여 $x \preceq_1 y$인 것은 정확히 $f(x) \preceq_2 f(y)$일 때이며, $x \prec_1 y$인 것은 정확히 $f(x) \prec_2 f(y)$일 때이다.
2. (순서동형사상의 판정) $f : P \to Q$가 전단사이면 다음 셋은 서로 같다.
   - (a) $f$는 순서동형사상이다.
   - (b) $f$와 [[inverse-function|역함수]] $f^{-1} : Q \to P$가 모두 순서를 지키는 함수이다.
   - (c) 모든 $x, y \in P$에 대하여 $x \prec_1 y$인 것은 정확히 $f(x) \prec_2 f(y)$일 때이다.
3. (전순서집합에서) $\preceq_1$이 전순서이고 $f$가 엄격하게 순서를 지키는 함수라 하자.
   - (i) $f$를 상 $f(P)$로의 함수 $f : P \to f(P)$로 보면, 이것은 $(P, \preceq_1)$에서 제한한 순서 $(f(P), \preceq_2)$([[partial-order|부분순서와 전순서]]의 (4))로의 순서동형사상이다.
   - (ii) $f$가 전사이기도 하면 $f$는 $(P, \preceq_1)$에서 $(Q, \preceq_2)$로의 순서동형사상이다.
4. (항등함수, 합성, 역함수)
   - (i) 항등함수 $i_P$는 $(P, \preceq_1)$에서 $(P, \preceq_1)$로의 순서동형사상이다.
   - (ii) $f : P \to Q$와 $g : Q \to R$가 모두 순서를 지키는 함수이면 [[function-composition|합성]] $g \circ f : P \to R$도 그렇다. "순서를 지키는"을 "엄격하게 순서를 지키는"이나 "순서동형사상인"으로 바꾼 문장도 성립한다.
   - (iii) $f$가 순서동형사상이면 $f^{-1} : Q \to P$는 $(Q, \preceq_2)$에서 $(P, \preceq_1)$로의 순서동형사상이다.
5. ("순서동형이다"의 세 성질) $(P, \preceq_1)$은 $(P, \preceq_1)$과 순서동형이다. $(P, \preceq_1)$이 $(Q, \preceq_2)$와 순서동형이면 $(Q, \preceq_2)$는 $(P, \preceq_1)$과 순서동형이다. $(P, \preceq_1)$이 $(Q, \preceq_2)$와, $(Q, \preceq_2)$가 $(R, \preceq_3)$과 순서동형이면 $(P, \preceq_1)$은 $(R, \preceq_3)$과 순서동형이다.
6. (순서동형사상이 옮기는 것) $f$가 $(P, \preceq_1)$에서 $(Q, \preceq_2)$로의 순서동형사상이고 $E \subseteq P$라 하자. 상계, 엄격한 상계, 최대 원소, 극대 원소, 상한과 그 하계 쪽 낱말은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이고, 사슬과 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다.
   - (i) 제한 $f|_E$를 $E$에서 [[image-and-preimage|상]] $f(E)$로의 함수로 보면, 이것은 제한한 순서 $(E, \preceq_1)$에서 $(f(E), \preceq_2)$로의 순서동형사상이다.
   - (ii) $u \in P$가 $E$의 상계(하계, 엄격한 상계, 엄격한 하계)인 것은 정확히 $f(u)$가 $f(E)$의 상계(하계, 엄격한 상계, 엄격한 하계)일 때이다. $m \in P$가 $E$의 최대 원소(최소 원소, 극대 원소, 극소 원소, 상한, 하한)인 것은 정확히 $f(m)$이 $f(E)$의 최대 원소(최소 원소, 극대 원소, 극소 원소, 상한, 하한)일 때이다. $E$가 위로(아래로) 유계인 것은 정확히 $f(E)$가 위로(아래로) 유계일 때이다.
   - (iii) $E$가 $(P, \preceq_1)$의 사슬인 것은 정확히 $f(E)$가 $(Q, \preceq_2)$의 사슬일 때이다.
   - (iv) $S \subseteq C \subseteq P$이면 $S$가 $C$의 시작 마디인 것은 정확히 $f(S)$가 $f(C)$의 시작 마디일 때이다. $C \subseteq P$이고 $a \in P$이면 $f(C_{\prec_1 a}) = f(C)_{\prec_2 f(a)}$이고 $f(C_{\preceq_1 a}) = f(C)_{\preceq_2 f(a)}$이다.
   - (v) $\preceq_1$이 전순서인 것은 정확히 $\preceq_2$가 전순서일 때이다.
7. (이미 있는 낱말과의 일치)
   - (i) 함수 $f : \mathbb{N} \to \mathbb{N}$이 [[recursion-theorem|재귀 정리]]의 (4)의 뜻으로 순증가인 것은 정확히 $f$가 $(\mathbb{N}, \le)$에서 $(\mathbb{N}, \le)$로의 엄격하게 순서를 지키는 함수일 때이다.
   - (ii) $S \subseteq \mathbb{R}$이고 $f : S \to \mathbb{R}$이면, $f$가 [[derivative-and-monotonicity|미분과 단조성]]의 뜻으로 단조증가(순증가)인 것은 정확히 $f$가 제한한 순서 $(S, \le)$에서 $(\mathbb{R}, \le)$로의 순서를 지키는 함수(엄격하게 순서를 지키는 함수)일 때이고, 단조감소(순감소)인 것은 정확히 $(S, \le)$에서 거꾸로 된 순서 $(\mathbb{R}, \ge)$로의 순서를 지키는 함수(엄격하게 순서를 지키는 함수)일 때이다.
:::

:::english
Let $(P, \preceq_1)$ and $(Q, \preceq_2)$ be partially ordered sets with strict parts $\prec_1$ and $\prec_2$. For a function $f : P \to Q$ we define:

- $f$ is an **order-preserving map** exactly when $x \preceq_1 y$ implies $f(x) \preceq_2 f(y)$ for all $x, y \in P$.
- $f$ is a **strictly order-preserving map** exactly when $x \prec_1 y$ implies $f(x) \prec_2 f(y)$ for all $x, y \in P$.
- $f$ is an **order isomorphism** exactly when $f$ is bijective and, for all $x, y \in P$, $x \preceq_1 y$ exactly when $f(x) \preceq_2 f(y)$.
- $(P, \preceq_1)$ and $(Q, \preceq_2)$ are **order-isomorphic** exactly when there is an order isomorphism from $(P, \preceq_1)$ to $(Q, \preceq_2)$.

These names always refer to a function between two specified partially ordered sets; giving the same set a different order can change whether the same function preserves order. The following hold. In (5), $(R, \preceq_3)$ is also a partially ordered set.

1. (Relations among the three conditions)
   - (i) A strictly order-preserving map is order-preserving.
   - (ii) An injective order-preserving map is strictly order-preserving.
   - (iii) If $\preceq_1$ is a total order and $f$ is strictly order-preserving, then $f$ is injective, and for all $x, y \in P$, $x \preceq_1 y$ exactly when $f(x) \preceq_2 f(y)$, and $x \prec_1 y$ exactly when $f(x) \prec_2 f(y)$.
2. (Criteria for order isomorphisms) If $f : P \to Q$ is bijective, the following are equivalent:
   - (a) $f$ is an order isomorphism;
   - (b) $f$ and its inverse function $f^{-1} : Q \to P$ are both order-preserving;
   - (c) for all $x, y \in P$, $x \prec_1 y$ exactly when $f(x) \prec_2 f(y)$.
3. (On totally ordered sets) Let $\preceq_1$ be a total order and $f$ strictly order-preserving.
   - (i) Regarded as a function $f : P \to f(P)$ onto its image, $f$ is an order isomorphism from $(P, \preceq_1)$ to the restricted order $(f(P), \preceq_2)$.
   - (ii) If $f$ is also surjective, then $f$ is an order isomorphism from $(P, \preceq_1)$ to $(Q, \preceq_2)$.
4. (Identity, composition, inverse)
   - (i) The identity function $i_P$ is an order isomorphism from $(P, \preceq_1)$ to itself.
   - (ii) If $f : P \to Q$ and $g : Q \to R$ are both order-preserving, so is the composition $g \circ f : P \to R$. The same holds with "order-preserving" replaced by "strictly order-preserving" or by "an order isomorphism".
   - (iii) If $f$ is an order isomorphism, then $f^{-1} : Q \to P$ is an order isomorphism from $(Q, \preceq_2)$ to $(P, \preceq_1)$.
5. (Three properties of being order-isomorphic) $(P, \preceq_1)$ is order-isomorphic to itself. If $(P, \preceq_1)$ is order-isomorphic to $(Q, \preceq_2)$, then $(Q, \preceq_2)$ is order-isomorphic to $(P, \preceq_1)$. If $(P, \preceq_1)$ is order-isomorphic to $(Q, \preceq_2)$ and $(Q, \preceq_2)$ to $(R, \preceq_3)$, then $(P, \preceq_1)$ is order-isomorphic to $(R, \preceq_3)$.
6. (What order isomorphisms carry over) Let $f$ be an order isomorphism from $(P, \preceq_1)$ to $(Q, \preceq_2)$ and $E \subseteq P$.
   - (i) The restriction $f|_E$, regarded as a function from $E$ onto the image $f(E)$, is an order isomorphism from the restricted order $(E, \preceq_1)$ to $(f(E), \preceq_2)$.
   - (ii) $u \in P$ is an upper bound (lower bound, strict upper bound, strict lower bound) of $E$ exactly when $f(u)$ is one of $f(E)$. $m \in P$ is a greatest element (least element, maximal element, minimal element, supremum, infimum) of $E$ exactly when $f(m)$ is one of $f(E)$. $E$ is bounded above (below) exactly when $f(E)$ is.
   - (iii) $E$ is a chain of $(P, \preceq_1)$ exactly when $f(E)$ is a chain of $(Q, \preceq_2)$.
   - (iv) If $S \subseteq C \subseteq P$, then $S$ is an initial segment of $C$ exactly when $f(S)$ is an initial segment of $f(C)$. If $C \subseteq P$ and $a \in P$, then $f(C_{\prec_1 a}) = f(C)_{\prec_2 f(a)}$ and $f(C_{\preceq_1 a}) = f(C)_{\preceq_2 f(a)}$.
   - (v) $\preceq_1$ is a total order exactly when $\preceq_2$ is.
7. (Agreement with existing terms)
   - (i) A function $f : \mathbb{N} \to \mathbb{N}$ is strictly increasing in the sense of the recursion theorem entry exactly when it is a strictly order-preserving map from $(\mathbb{N}, \le)$ to $(\mathbb{N}, \le)$.
   - (ii) If $S \subseteq \mathbb{R}$ and $f : S \to \mathbb{R}$, then $f$ is increasing (strictly increasing) in the sense of the entry on derivatives and monotonicity exactly when it is an order-preserving (strictly order-preserving) map from the restricted order $(S, \le)$ to $(\mathbb{R}, \le)$, and decreasing (strictly decreasing) exactly when it is an order-preserving (strictly order-preserving) map from $(S, \le)$ to the reverse order $(\mathbb{R}, \ge)$.
:::

## 직관

순서를 지키는 함수는 "앞에 있던 것은 옮긴 뒤에도 앞에(또는 같은 자리에) 있다"는 함수입니다. 서로 다른 두 원소를 한 원소로 겹쳐 보내도 되므로, 순서를 지키는 함수가 앞뒤의 차이를 지울 수는 있습니다. 엄격하게 순서를 지키는 함수는 앞뒤가 정해진 두 원소를 같은 곳으로 보내지 않습니다.

순서동형사상은 원소의 이름만 바꾸고 순서는 그대로 두는 함수입니다. 두 부분순서집합이 순서동형이면, 순서만으로 말할 수 있는 성질(최대 원소가 있다, 사슬이다, 상한이 있다 등)은 한쪽에서 성립할 때 다른 쪽에서도 성립합니다((6)). 그래서 두 부분순서집합이 순서동형이 아님을 보일 때는 그런 성질 하나가 한쪽에만 있음을 보이면 됩니다(확인 질문 '$(\mathbb{N}, \le)$와 $(\mathbb{Z}, \le)$는 순서동형인가?').

전단사이고 순서를 지키는 것만으로는 순서동형사상이 되지 않습니다. 원래 비교할 수 없던 두 원소가 옮긴 뒤 비교 가능해질 수 있기 때문입니다(반례 '역함수가 순서를 지키지 않는 전단사'). 정의역이 전순서집합이면 비교할 수 없는 두 원소가 없으므로 이런 일이 생기지 않습니다((3)).

(5)는 "순서동형이다"가 반사적, 대칭적, 추이적인 것처럼 행동한다는 말입니다. 다만 모든 부분순서집합을 한데 모은 모임은 집합으로 다루지 않으므로, 이것을 어떤 집합 위의 동치관계라고 부르지는 않고 세 성질로 적습니다.

## 증명

:::idea
(1)과 (2)는 $\prec$의 정의 "$\preceq$이고 같지 않다"와 단사성을 맞춰 보는 것이고, 전순서의 삼분법이 (1)의 (iii)의 핵심입니다. (6)은 $Q$의 원소가 모두 $f(x)$ 꼴이고, $\preceq_2$에 관한 조건이 $f$를 거치면 $\preceq_1$에 관한 같은 조건이 된다는 것을 정의마다 확인하는 것입니다.
:::

:::hint
(1)의 (iii)에서 $f(x) \preceq_2 f(y)$인데 $x \preceq_1 y$가 아니라고 해 보세요. 전순서이므로 $y \prec_1 x$이고, 그러면 $f(y)$와 $f(x)$ 사이에 무엇이 성립하나요?
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호이다.

**1의 증명.** (i) $f$가 엄격하게 순서를 지키고 $x \preceq_1 y$라 하자. 순서 (1)의 (i)에 의해 $x \prec_1 y$이거나 $x = y$이다. 앞의 경우 $f(x) \prec_2 f(y)$이므로 $f(x) \preceq_2 f(y)$이고, 뒤의 경우 $f(x) = f(y)$이므로 반사성에 의해 $f(x) \preceq_2 f(y)$이다.

(ii) $f$가 순서를 지키는 단사이고 $x \prec_1 y$라 하자. $x \preceq_1 y$이므로 $f(x) \preceq_2 f(y)$이고, $x \ne y$이므로 단사성에 의해 $f(x) \ne f(y)$이다. 따라서 $f(x) \prec_2 f(y)$이다.

(iii) $\preceq_1$이 전순서이고 $f$가 엄격하게 순서를 지킨다고 하자. $x \ne y$이면 순서 (3)의 삼분법에 의해 $x \prec_1 y$이거나 $y \prec_1 x$이므로 $f(x) \prec_2 f(y)$이거나 $f(y) \prec_2 f(x)$이고, 어느 경우에도 $f(x) \ne f(y)$이다. 따라서 $f$는 단사이다. $x \preceq_1 y$이면 (i)에 의해 $f(x) \preceq_2 f(y)$이다. 거꾸로 $f(x) \preceq_2 f(y)$이고 $x \preceq_1 y$가 아니라고 하면, 순서 (3)의 (ii)에 의해 $y \prec_1 x$이므로 $f(y) \prec_2 f(x)$이다. 이것은 $f(x) \preceq_2 f(y)$와 함께 순서 (1)의 (iii)에 어긋난다. 따라서 $x \preceq_1 y$이다. $\prec$에 대한 문장은 방금 보인 것과 단사성에 의해, "$x \preceq_1 y$이고 $x \ne y$"가 "$f(x) \preceq_2 f(y)$이고 $f(x) \ne f(y)$"와 같은 것에서 나온다.

**2의 증명.** $f$가 전단사이므로 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $f^{-1} : Q \to P$가 있고, [[inverse-function|역관계와 역함수]]의 두 등식에 의해 모든 $x \in P$에서 $f^{-1}(f(x)) = x$, 모든 $u \in Q$에서 $f(f^{-1}(u)) = u$이다.

(a)⇒(b): $f$가 순서를 지키는 것은 정의에서 바로 나온다. $u, v \in Q$이고 $u \preceq_2 v$라 하자. $x = f^{-1}(u)$, $y = f^{-1}(v)$로 두면 $f(x) = u \preceq_2 v = f(y)$이므로 (a)에 의해 $x \preceq_1 y$, 곧 $f^{-1}(u) \preceq_1 f^{-1}(v)$이다.

(b)⇒(a): $x \preceq_1 y$이면 $f$가 순서를 지키므로 $f(x) \preceq_2 f(y)$이다. 거꾸로 $f(x) \preceq_2 f(y)$이면 $f^{-1}$이 순서를 지키므로 $x = f^{-1}(f(x)) \preceq_1 f^{-1}(f(y)) = y$이다.

(a)⇒(c): $x \prec_1 y$는 "$x \preceq_1 y$이고 $x \ne y$"이고, (a)와 $f$의 단사성에 의해 이것은 "$f(x) \preceq_2 f(y)$이고 $f(x) \ne f(y)$", 곧 $f(x) \prec_2 f(y)$와 같다.

(c)⇒(a): 순서 (1)의 (i)에 의해 $x \preceq_1 y$는 "$x \prec_1 y$이거나 $x = y$"이고, (c)와 $f$의 단사성에 의해 이것은 "$f(x) \prec_2 f(y)$이거나 $f(x) = f(y)$", 곧 $f(x) \preceq_2 f(y)$와 같다.

**3의 증명.** (i) [[image-and-preimage|상]] $f(P)$는 $Q$의 부분집합이고 모든 $x \in P$에서 $f(x) \in f(P)$이므로, [[function]]의 진술에 의해 같은 집합 $f$는 $P$에서 $f(P)$로의 함수이기도 하다. 이 함수는 상의 정의에 의해 전사이고 (1)의 (iii)에 의해 단사이므로 전단사이다. 순서 (4)에 의해 $f(P)$의 두 원소 사이의 제한한 순서는 $\preceq_2$와 같으므로, (1)의 (iii)의 "$x \preceq_1 y$인 것은 정확히 $f(x) \preceq_2 f(y)$일 때"가 곧 순서동형사상의 조건이다.

(ii) $f$가 전사이면 $f(P) = Q$이고, 제한한 순서 $(Q, \preceq_2)$는 $\preceq_2$ 자신이므로 (i)이 곧 (ii)이다.

**4의 증명.** (i) $i_P$는 전단사이고 $i_P(x) = x$이므로 $x \preceq_1 y$인 것은 $i_P(x) \preceq_1 i_P(y)$인 것과 같다.

(ii) [[function-composition|합성]]의 정의에 의해 $(g \circ f)(x) = g(f(x))$이다. $f$와 $g$가 순서를 지키고 $x \preceq_1 y$이면 $f(x) \preceq_2 f(y)$이고 $g(f(x)) \preceq_3 g(f(y))$이다. "엄격하게"도 같은 방법으로 $\prec$를 따라간다. $f$와 $g$가 순서동형사상이면 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3번에 의해 $g \circ f$는 전단사이고, $x \preceq_1 y$인 것은 정확히 $f(x) \preceq_2 f(y)$일 때이며 이것은 정확히 $g(f(x)) \preceq_3 g(f(y))$일 때이다.

(iii) $f^{-1}$은 전단사이다. $f^{-1}(u) = f^{-1}(v)$이면 $u = f(f^{-1}(u)) = f(f^{-1}(v)) = v$이므로 단사이고, $x \in P$이면 $x = f^{-1}(f(x))$이므로 전사이다. $f^{-1}$의 역함수는 $f$이다(역관계를 두 번 잡으면 원래의 관계이다). (2)에 의해 $f$와 $f^{-1}$은 모두 순서를 지키므로, 같은 (2)를 $f^{-1}$에 쓰면 $f^{-1}$은 순서동형사상이다.

**5의 증명.** 세 문장은 차례로 (4)의 (i), (iii), (ii)이다.

**6의 증명.** $f$는 단사이므로 $x \in P$에 대하여 $f(x) \in f(E)$인 것은 정확히 $x \in E$일 때이다($f(x) = f(e)$인 $e \in E$가 있으면 $x = e$이다). 또 $Q$의 원소는 모두 $f(x)$ 꼴이고 $f(E)$의 원소는 모두 $f(x)$($x \in E$) 꼴이다. (2)에 의해 $x \preceq_1 y$와 $f(x) \preceq_2 f(y)$, $x \prec_1 y$와 $f(x) \prec_2 f(y)$는 같다.

(i) [[adding-or-removing-an-element|함수의 제한]]에 의해 $f|_E$는 $E$에서 $Q$로의 단사이고 $f|_E(x) = f(x)$이다. 값이 모두 $f(E)$에 있으므로 $E$에서 $f(E)$로의 함수이기도 하고, 상의 정의에 의해 전사이므로 전단사이다. 순서 (4)에 의해 두 제한한 순서는 $\preceq_1$, $\preceq_2$와 같으므로 $f$의 조건이 그대로 $f|_E$의 조건이 된다.

(ii) $u$가 $E$의 상계인 것은 "모든 $x \in E$에서 $x \preceq_1 u$"이고, 이것은 "모든 $x \in E$에서 $f(x) \preceq_2 f(u)$", 곧 "$f(E)$의 모든 원소 $v$에서 $v \preceq_2 f(u)$"와 같다. 엄격한 상계는 $\prec$로 같은 방법이다. 최대 원소는 "$m \in E$이고 $m$이 상계"이므로 첫 문단과 방금 보인 것에 의해 "$f(m) \in f(E)$이고 $f(m)$이 상계"와 같다. 극대 원소는 "$m \in E$이고 $m \prec_1 x$인 $x \in E$가 없다"이고, $f(E)$의 원소가 모두 $f(x)$($x \in E$) 꼴이므로 "$f(m) \in f(E)$이고 $f(m) \prec_2 v$인 $v \in f(E)$가 없다"와 같다. 상한은 "$s$가 상계이고 모든 상계 $b \in P$에서 $s \preceq_1 b$"이다. $Q$의 원소는 모두 $f(b)$ 꼴이고 $b$가 상계인 것은 $f(b)$가 상계인 것과 같으므로, 이것은 "$f(s)$가 $f(E)$의 상계이고 $f(E)$의 모든 상계 $b' \in Q$에서 $f(s) \preceq_2 b'$"과 같다. 위로 유계는 "상계인 $u \in P$가 있다"이고, $Q$의 원소가 모두 $f(u)$ 꼴이므로 "$f(E)$의 상계인 $Q$의 원소가 있다"와 같다.

하계 쪽 문장은 위 문장들을 거꾸로 된 순서에 쓴 것이다. $x \succeq_1 y$인 것은 정확히 $f(x) \succeq_2 f(y)$일 때이므로 $f$는 $(P, \succeq_1)$에서 $(Q, \succeq_2)$로의 순서동형사상이고, 유계 (1)에 의해 하계, 엄격한 하계, 최소 원소, 극소 원소, 하한, 아래로 유계는 거꾸로 된 순서에서의 상계 쪽 낱말이다.

(iii) $E$의 두 원소 $x$, $y$가 $\preceq_1$로 비교 가능한 것은 (2)에 의해 $f(x)$, $f(y)$가 $\preceq_2$로 비교 가능한 것과 같고, $f(E)$의 두 원소는 모두 이런 꼴이다.

(iv) $f(S) \subseteq f(C)$이다. $S$가 $C$의 시작 마디라 하자. $v \in f(C)$, $w \in f(S)$이고 $v \preceq_2 w$이면 $v = f(x)$, $w = f(y)$인 $x \in C$, $y \in S$가 있고(첫 문단), $f(x) \preceq_2 f(y)$이므로 $x \preceq_1 y$, 따라서 $x \in S$이고 $v \in f(S)$이다. 거꾸로 $f(S)$가 $f(C)$의 시작 마디라 하자. $x \in C$, $y \in S$이고 $x \preceq_1 y$이면 $f(x) \in f(C)$, $f(y) \in f(S)$이고 $f(x) \preceq_2 f(y)$이므로 $f(x) \in f(S)$이고, 첫 문단에 의해 $x \in S$이다. 둘째 문장: $v \in Q$에 대하여, $v \in f(C_{\prec_1 a})$인 것은 정확히 $v = f(x)$이고 $x \in C$, $x \prec_1 a$인 $x$가 있을 때이고, $v \in f(C)_{\prec_2 f(a)}$인 것은 정확히 $v = f(x)$이고 $x \in C$, $f(x) \prec_2 f(a)$인 $x$가 있을 때이다. 두 조건은 (2)의 (c)에 의해 같다. $\preceq$에 대해서도 같다.

(v) $E = P$에 (iii)을 쓰고 $f(P) = Q$($f$는 전사)를 쓰면, $P$가 사슬인 것은 정확히 $Q$가 사슬일 때이다. 사슬 (1)의 (ii)에 의해 이것이 곧 (v)이다.

**7의 증명.** (i) 순서 (6)의 (i)에 의해 $(\mathbb{N}, \le)$의 엄격한 부분은 $<$이므로, 엄격하게 순서를 지키는 조건 "$n < m$이면 $f(n) < f(m)$"은 [[recursion-theorem|재귀 정리]]의 (4)의 순증가의 정의와 글자 그대로 같다.

(ii) 순서 (6)의 (ii)와 (4)에 의해 $(S, \le)$와 $(\mathbb{R}, \le)$의 엄격한 부분은 $<$이고, 순서 (5)에 의해 $(\mathbb{R}, \ge)$에서 $a \ge b$는 $b \le a$, 그 엄격한 부분 $a > b$는 $b < a$이다. 순증가와 순감소는 이것으로 정의를 나란히 놓으면 된다. 단조증가 "$x < y$이면 $f(x) \le f(y)$"와 순서를 지키는 조건 "$x \le y$이면 $f(x) \le f(y)$"를 비교하자. 뒤의 것이 성립하면 $x < y$일 때 $x \le y$이므로 앞의 것이 성립한다. 앞의 것이 성립하고 $x \le y$이면 $x < y$이거나 $x = y$이고, 앞의 경우는 가정에서, 뒤의 경우는 $f(x) = f(y)$와 반사성에서 $f(x) \le f(y)$이다. 단조감소는 $\le$를 $\ge$로 바꾼 같은 논법이다.
:::

## 예시와 반례

:::example[정수를 두 배 하기]
$f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = 2x$를 $(\mathbb{Z}, \le)$에서 $(\mathbb{Z}, \le)$로의 함수로 봅시다. $x < y$이면 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $x + x < y + x$이고 $x + y < y + y$이며, (Z6)에 의해 $2x = x + x < y + y = 2y$입니다. 따라서 $f$는 엄격하게 순서를 지키는 함수이고, $(\mathbb{Z}, \le)$는 전순서집합이므로 (3)의 (i)에 의해 $(\mathbb{Z}, \le)$는 짝수 전체의 집합 $f(\mathbb{Z}) = \{2x : x \in \mathbb{Z}\}$에 $\le$를 제한한 순서와 순서동형입니다.

$f(\mathbb{Z})$는 $\mathbb{Z}$와 같지 않습니다. $1 \notin f(\mathbb{Z})$인데, $x \le 0$이면 방금 보인 것에 의해 $2x \le 2 \cdot 0 = 0 < 1$이고, $x \ge 1$이면 $2x \ge 2 \cdot 1 = 2 > 1$이기 때문입니다($x \le 0$이 아니면 (Z5)에 의해 $0 < x$이고 [[prime-number|소수]]의 (Z1)에 의해 $1 \le x$입니다). 부분순서집합이 자신의 진부분집합과 순서동형일 수 있습니다.
:::

:::example[여집합으로 보내기]
$X$가 집합이고 $c : \mathscr{P}(X) \to \mathscr{P}(X)$를 $c(A) = X - A$로 정합시다. $A, B \subseteq X$이면 $A \subseteq B$인 것은 정확히 $X - B \subseteq X - A$일 때입니다. $A \subseteq B$이고 $x \in X - B$이면 $x \notin B$이므로 $x \notin A$이고, 거꾸로 $X - B \subseteq X - A$이고 $x \in A$인데 $x \notin B$라고 하면 $x \in X - B \subseteq X - A$가 되어 $x \notin A$에 어긋나기 때문입니다. 또 $A \subseteq X$이면 대상 $x$가 $X - (X - A)$의 원소인 것은 "$x \in X$이고 $x \in A$"인 것, 곧 $x \in A$인 것이므로 $c(c(A)) = A$이고, $c$는 전단사입니다. 따라서 $c$는 $(\mathscr{P}(X), \subseteq)$에서 거꾸로 된 순서 $(\mathscr{P}(X), \supseteq)$로의 순서동형사상입니다.

(6)의 (ii)로 [[family-of-sets|집합족]]의 드 모르간 법칙이 다시 나옵니다. $\mathcal{A} \subseteq \mathscr{P}(X)$이면 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (ii)에 의해 $\bigcup \mathcal{A}$는 $(\mathscr{P}(X), \subseteq)$에서 $\mathcal{A}$의 상한이므로, $X - \bigcup \mathcal{A}$는 $(\mathscr{P}(X), \supseteq)$에서 상 $c(\mathcal{A}) = \{X - A : A \in \mathcal{A}\}$의 상한, 곧 같은 항목의 (1)에 의해 $(\mathscr{P}(X), \subseteq)$에서 $c(\mathcal{A})$의 하한입니다. 같은 항목의 (10)의 (ii)와 하한의 유일성((2))에 의해 이 하한은 $\bigcap c(\mathcal{A})$이므로 $X - \bigcup \mathcal{A} = \bigcap \{X - A : A \in \mathcal{A}\}$입니다.
:::

:::counterexample[역함수가 순서를 지키지 않는 전단사]
$P = Q = \{1, 2\}$이고 $\preceq_1 = \{(1, 1), (2, 2)\}$, $\preceq_2$는 정수의 $\le$를 $\{1, 2\}$로 제한한 순서라 합시다. 항등함수 $f(x) = x$는 전단사이고, $x \preceq_1 y$이면 $x = y$이므로 $f(x) \preceq_2 f(y)$여서 순서를 지키는 함수입니다. 그러나 $f(1) \preceq_2 f(2)$인데 $1 \preceq_1 2$가 아니므로 순서동형사상이 아니고, 역함수는 순서를 지키지 않습니다. (3)의 (ii)에서 $\preceq_1$이 전순서라는 가정을 뺄 수 없고, (2)의 (b)에서 $f^{-1}$에 대한 조건을 뺄 수 없습니다.
:::

:::counterexample[엄격하게 순서를 지키지만 단사가 아닌 함수]
$P = \{1, 2\}$에 $\preceq_1 = \{(1, 1), (2, 2)\}$를 주고 $Q = \{0\}$에 하나뿐인 부분순서 $\{(0, 0)\}$을 줍시다. 상수함수 $f(1) = f(2) = 0$은 단사가 아닙니다. 그런데 $P$에는 $x \prec_1 y$인 쌍이 없으므로 "$x \prec_1 y$이면 $f(x) \prec_2 f(y)$"는 저절로 성립하고, $f$는 엄격하게 순서를 지키는 함수입니다. (1)의 (iii)에서 $\preceq_1$이 전순서라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$(\mathbb{N}, \le)$와 $(\mathbb{Z}, \le)$는 순서동형인가?]
아닙니다. 자연수는 양의 정수이므로 모두 $1$ 이상이고([[prime-number|소수]]의 (Z1)) $1$은 $\mathbb{N}$의 최소 원소입니다. 순서동형사상 $f : \mathbb{N} \to \mathbb{Z}$가 있다면 (6)의 (ii)에 의해 $f(1)$은 $f(\mathbb{N}) = \mathbb{Z}$의 최소 원소여야 합니다. 그러나 정수 $a$마다 $a - 1 < a$이고 $a - 1$은 정수이므로([[well-ordering-principle|정렬 원리]]의 (L3)) $\mathbb{Z}$에는 최소 원소가 없습니다.
:::

:::check[$f(x) = -x$는 $(\mathbb{Z}, \le)$에서 $(\mathbb{Z}, \le)$로의 순서를 지키는 함수인가?]
아닙니다. $0 \le 1$이지만 $f(0) = 0 \le -1 = f(1)$은 거짓입니다. 그러나 $f$는 $(\mathbb{Z}, \le)$에서 거꾸로 된 순서 $(\mathbb{Z}, \ge)$로의 순서동형사상입니다. $-(-x) = x$이므로 $f$는 전단사이고, (Z7)에 의해 양변에 $-x - y$를 더하면 $x \le y$인 것은 정확히 $-y \le -x$, 곧 $-x \ge -y$일 때입니다.
:::

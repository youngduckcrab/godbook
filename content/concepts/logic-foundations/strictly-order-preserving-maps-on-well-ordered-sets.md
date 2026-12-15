---
title: 정렬집합 위의 엄격하게 순서를 지키는 함수
title_en: Strictly Order-Preserving Maps on Well-Ordered Sets
aliases: [엄격하게 순서를 지키는 함수, 순서동형사상의 유일성, 진부분 시작 마디와 순서동형이 아니다, 자기 순서동형사상, strictly increasing self-map of a well-ordered set, uniqueness of order isomorphisms]
kind: theorem
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 정렬집합 V 의 시작 마디에서 V 로 가는 엄격하게 순서를 지키는 함수 f 는 모든 a 에서 a ⪯ f(a) 를 만족한다는 것과, 그 따름으로 정렬집합은 자기의 진부분 시작 마디와 순서동형이 아니라는 것, 상이 시작 마디인 엄격하게 순서를 지키는 함수와 순서동형사상은 있으면 하나뿐이라는 것, 자기 순서동형사상은 항등함수뿐이라는 것, 그런 함수가 시작 마디를 시작 마디로 보낸다는 것, 순서동형인 두 시작 마디는 같다는 것을 증명한다.
requires: [set, subset, function, function-composition, even-and-odd, prime-number, injective-surjective-bijective, image-and-preimage, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, recursion-theorem, real-number-arithmetic, order-properties-of-reals, well-ordered-set, transfinite-induction, initial-segments-of-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Order-Isomorphisms 절, content/set-theory/ordinals/iso.tex:39–58 (Proposition ordisounique), 72–90 (Lemma wellordnotinitial), 95–111 (Lemma wellordinitialsegment), 116–136 (Lemma lemordsegments)"
    checked: original
    note: "출처는 순서동형인 두 정렬 사이의 동형은 하나뿐임(iso.tex:39–58, 귀납 명제 propwoinduction 으로 f(a) 와 g(a) 아래의 원소가 같다는 것을 보인다), 정렬 ⟨A, <⟩ 는 진부분 시작 마디 ⟨A_a, <_a⟩ 와 순서동형이 아님(iso.tex:72–90, b ≠ f(b) 인 가장 작은 b 를 잡는다), 동형 f 를 A_a 에 제한하면 A_a 에서 B_{f(a)} 로의 동형임(iso.tex:95–111), A_{a_1} ≅ B_{b_1}, A_{a_2} ≅ B_{b_2} 이면 a_1 < a_2 ⇔ b_1 < b_2 임(iso.tex:116–136)을 증명한다. 이 항목은 이것들을 (1)의 'a ⪯ f(a)' 하나에서 끌어낸다. (2)는 출처의 Lemma wellordnotinitial 을 동형이 아니라 엄격하게 순서를 지키는 함수로 넓힌 꼴이고, (3)은 Proposition ordisounique 를 상이 시작 마디인 엄격하게 순서를 지키는 함수로 넓힌 꼴이며, 증명은 '가장 작은 반례'와 세 경우로 나누는 길이다. (5)의 f(U_{≺a}) = V_{≺f(a)} 와 제한이 순서동형사상이라는 것은 출처의 Lemma wellordinitialsegment 에 해당하고, (6)의 'V_{≺a} 와 V_{≺b} 가 순서동형이면 a = b' 는 출처의 Lemma lemordsegments 의 증명에서 Lemma wellordnotinitial 로 b_1 = f(a_1) 을 얻는 단계에 해당한다. 첫째 확인 질문은 Lemma wellordnotinitial 의 결론을 원소 셋인 정렬집합에 쓴 경우이고, 둘째 확인 질문의 '하나뿐'은 Proposition ordisounique 와 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$(U, \preceq_1)$과 $(V, \preceq_2)$를 [[well-ordered-set|정렬집합]]이라 하고 $\prec_1$, $\prec_2$를 각각의 엄격한 부분이라 하자. 엄격하게 순서를 지키는 함수와 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이고, 시작 마디와 $V_{\prec_2 b}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다. $V$의 부분집합에는 늘 $\preceq_2$를 제한한 순서를 준다. 다음이 성립한다.

1. ($a \preceq f(a)$) $W$가 $V$의 시작 마디이고 $f : W \to V$가 $(W, \preceq_2)$에서 $(V, \preceq_2)$로의 엄격하게 순서를 지키는 함수이면, 모든 $a \in W$에 대하여 $a \preceq_2 f(a)$이다. 특히 $f : V \to V$가 엄격하게 순서를 지키는 함수이면 모든 $a \in V$에서 $a \preceq_2 f(a)$이다.
2. (진부분 시작 마디로) $S$가 $V$의 진부분 시작 마디이면 $(V, \preceq_2)$에서 $(S, \preceq_2)$로의 엄격하게 순서를 지키는 함수는 없다. 특히 $a \in V$이면 $(V, \preceq_2)$는 $(V_{\prec_2 a}, \preceq_2)$와 순서동형이 아니다.
3. (유일성) $f, g : U \to V$가 엄격하게 순서를 지키는 함수이고 상 $f(U)$와 $g(U)$가 모두 $V$의 시작 마디이면 $f = g$이다. 특히 $(U, \preceq_1)$에서 $(V, \preceq_2)$로의 순서동형사상은 있으면 하나뿐이다.
4. (자기 함수) $f : V \to V$가 엄격하게 순서를 지키는 함수이고 $f(V)$가 $V$의 시작 마디이면 $f$는 항등함수 $i_V$이다. 특히 $(V, \preceq_2)$에서 $(V, \preceq_2)$로의 순서동형사상은 $i_V$뿐이다.
5. (시작 마디를 시작 마디로) $f : U \to V$가 엄격하게 순서를 지키는 함수이고 $f(U)$가 $V$의 시작 마디라 하자.
   - (i) $a \in U$이면 $f(U_{\prec_1 a}) = V_{\prec_2 f(a)}$이고, 제한 $f|_{U_{\prec_1 a}}$를 $U_{\prec_1 a}$에서 $V_{\prec_2 f(a)}$로의 함수로 보면 이것은 순서동형사상이다.
   - (ii) $S$가 $U$의 시작 마디이면 $f(S)$는 $V$의 시작 마디이고, 제한 $f|_S$를 $S$에서 $f(S)$로의 함수로 보면 이것은 순서동형사상이다.
   - (iii) $f$가 $(U, \preceq_1)$에서 $(V, \preceq_2)$로의 순서동형사상이면 이 가정이 성립한다.
6. (순서동형인 시작 마디) $S$와 $T$가 $V$의 시작 마디이고 $(S, \preceq_2)$와 $(T, \preceq_2)$가 순서동형이면 $S = T$이다. 따라서 다음이 성립한다.
   - (i) $a, b \in V$이면 $(V_{\prec_2 a}, \preceq_2)$와 $(V_{\prec_2 b}, \preceq_2)$가 순서동형인 것은 정확히 $a = b$일 때이다.
   - (ii) $(U, \preceq_1)$과 순서동형인 $V$의 시작 마디는 있으면 하나뿐이다.
7. (자연수에서) $f : \mathbb{N} \to \mathbb{N}$이 [[recursion-theorem|재귀 정리]]의 (4)의 뜻으로 순증가이면 모든 자연수 $n$에서 $n \le f(n)$이다.
:::

:::english
Let $(U, \preceq_1)$ and $(V, \preceq_2)$ be well-ordered sets with strict parts $\prec_1$ and $\prec_2$. Strictly order-preserving maps and order isomorphisms are as defined earlier, and initial segments and $V_{\prec_2 b}$ are as for chains and initial segments. Subsets of $V$ always carry the restriction of $\preceq_2$. Then:

1. ($a \preceq f(a)$) If $W$ is an initial segment of $V$ and $f : W \to V$ is a strictly order-preserving map from $(W, \preceq_2)$ to $(V, \preceq_2)$, then $a \preceq_2 f(a)$ for every $a \in W$. In particular, if $f : V \to V$ is strictly order-preserving, then $a \preceq_2 f(a)$ for every $a \in V$.
2. (Into proper initial segments) If $S$ is a proper initial segment of $V$, there is no strictly order-preserving map from $(V, \preceq_2)$ to $(S, \preceq_2)$. In particular, for $a \in V$, $(V, \preceq_2)$ is not order-isomorphic to $(V_{\prec_2 a}, \preceq_2)$.
3. (Uniqueness) If $f, g : U \to V$ are strictly order-preserving and the images $f(U)$ and $g(U)$ are both initial segments of $V$, then $f = g$. In particular, there is at most one order isomorphism from $(U, \preceq_1)$ to $(V, \preceq_2)$.
4. (Self-maps) If $f : V \to V$ is strictly order-preserving and $f(V)$ is an initial segment of $V$, then $f$ is the identity map $i_V$. In particular, the only order isomorphism from $(V, \preceq_2)$ to itself is $i_V$.
5. (Initial segments to initial segments) Let $f : U \to V$ be strictly order-preserving with $f(U)$ an initial segment of $V$.
   - (i) For $a \in U$, $f(U_{\prec_1 a}) = V_{\prec_2 f(a)}$, and the restriction $f|_{U_{\prec_1 a}}$, regarded as a map from $U_{\prec_1 a}$ to $V_{\prec_2 f(a)}$, is an order isomorphism.
   - (ii) If $S$ is an initial segment of $U$, then $f(S)$ is an initial segment of $V$, and the restriction $f|_S$, regarded as a map from $S$ to $f(S)$, is an order isomorphism.
   - (iii) If $f$ is an order isomorphism from $(U, \preceq_1)$ to $(V, \preceq_2)$, these hypotheses hold.
6. (Order-isomorphic initial segments) If $S$ and $T$ are initial segments of $V$ and $(S, \preceq_2)$ and $(T, \preceq_2)$ are order-isomorphic, then $S = T$. Consequently:
   - (i) for $a, b \in V$, $(V_{\prec_2 a}, \preceq_2)$ and $(V_{\prec_2 b}, \preceq_2)$ are order-isomorphic exactly when $a = b$;
   - (ii) there is at most one initial segment of $V$ that is order-isomorphic to $(U, \preceq_1)$.
7. (On the natural numbers) If $f : \mathbb{N} \to \mathbb{N}$ is strictly increasing in the sense of (4) of the recursion theorem, then $n \le f(n)$ for every natural number $n$.
:::

## 직관

정렬집합의 원소를 엄격하게 순서를 지키며 자기 안으로 보내면, 어떤 원소도 앞으로 끌려오지 않습니다((1)). 앞으로 끌려온 원소가 있다면 그런 원소 가운데 맨 앞의 $a$가 있고, $f(a)$는 $a$보다 앞이므로 $f(a)$ 자신은 끌려오지 않은 원소입니다. 그런데 $f(a) \prec a$를 $f$로 보내면 $f(f(a)) \prec f(a)$가 되어 $f(a)$도 끌려온 원소가 됩니다. 이 모순이 증명의 전부입니다.

$a \preceq f(a)$가 있으면 나머지는 짧습니다. 정렬집합을 자기의 진부분 시작 마디 $V_{\prec a}$ 안으로 엄격하게 순서를 지키며 보낼 수는 없습니다. $a$의 상 $f(a)$가 $a$보다 앞에 놓이게 되기 때문입니다((2)). 음의 실수 전체처럼 정렬되지 않은 전순서에서는 이것이 깨질 수 있습니다(반례 '음의 실수 전체에서 1 빼기').

또 두 정렬집합 사이의 순서동형사상은 있으면 하나뿐입니다((3)). 순서를 지키며 "빈틈 없이" 맞추는 방법은 맨 앞끼리, 그다음끼리 맞추는 것 하나밖에 없다는 뜻입니다. 여기서 "빈틈 없이"가 상이 시작 마디라는 가정입니다. 이 가정이 없으면 자연수를 두 배로 보내는 함수처럼 항등함수가 아닌 엄격하게 순서를 지키는 자기 함수도 있습니다(예시 '두 배로 보내는 함수').

## 증명

:::idea
(1)은 [[transfinite-induction|초한 귀납법]]의 가장 작은 반례 꼴로, 직관에서 말한 대로 증명합니다. (2)는 (1)에 $f(a) \prec a$를 넣어 모순을 냅니다. (3)은 $f$와 $g$가 처음 갈라지는 원소 $a$에서, 작은 쪽 값이 다른 함수의 값이기도 하다는 것(상이 시작 마디)을 써서 세 경우로 나눕니다. (6)은 두 시작 마디가 비교 가능하다는 것과 (2)로 끝납니다.
:::

:::hint
(3)에서 $f(a) \prec_2 g(a)$이면 $g(U)$가 시작 마디이므로 $f(a) = g(b)$인 $b \in U$가 있습니다. $b$와 $a$를 비교해 보세요.
:::

:::proof
아래에서 "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "귀납 (n)"은 [[transfinite-induction|초한 귀납법]]의 번호, "마디 (n)"은 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 번호이다. $\preceq_1$, $\preceq_2$와 그 제한은 전순서이므로 동형 (1)의 (iii)과 (3)을 쓸 수 있다.

**1의 증명.** 정렬 (4)에 의해 $(W, \preceq_2)$는 정렬집합이다. $Q = \{a \in W : a \preceq_2 f(a)\}$로 두고 $Q \ne W$라고 하자. 귀납 (2)를 $(W, \preceq_2)$에 쓰면 $a = \min(W - Q)$가 있고 $W_{\prec_2 a} \subseteq Q$, $a \notin Q$이다. $a \notin Q$이고 $\preceq_2$가 전순서이므로 순서 (3)의 (ii)에 의해 $f(a) \prec_2 a$이다. $a \in W$이고 $W$가 $V$의 시작 마디이므로 $f(a) \in W$이고, 따라서 $f(a) \in W_{\prec_2 a} \subseteq Q$, 곧 $f(a) \preceq_2 f(f(a))$이다. 한편 $f(a) \prec_2 a$이고 $f$가 엄격하게 순서를 지키므로 $f(f(a)) \prec_2 f(a)$이다. 두 식은 순서 (1)의 (iii)에 어긋난다. 따라서 $Q = W$이다. 사슬 (3)에 의해 $V$는 $V$의 시작 마디이므로 마지막 문장은 $W = V$인 경우이다.

**2의 증명.** 그런 함수 $f : V \to S$가 있다고 하자. 마디 (1)에 의해 $S = V_{\prec_2 a}$인 $a \in V$가 있다. $f$를 $V$로 가는 함수로 보아도 같은 순서쌍의 집합이고 $S$의 순서는 $\preceq_2$의 제한이므로, $f : V \to V$는 엄격하게 순서를 지키는 함수이다. (1)에 의해 $a \preceq_2 f(a)$인데, $f(a) \in S = V_{\prec_2 a}$이므로 $f(a) \prec_2 a$이고, 이는 순서 (1)의 (iii)에 어긋난다. 순서동형사상은 동형 (2)에 의해 엄격하게 순서를 지키는 함수이고, 사슬 (3)에 의해 $V_{\prec_2 a}$는 진부분 시작 마디이므로 마지막 문장이 따른다.

**3의 증명.** $Q = \{a \in U : f(a) = g(a)\}$로 두고 $Q \ne U$라고 하자. 귀납 (2)에 의해 $a = \min(U - Q)$가 있고, $b \prec_1 a$이면 $f(b) = g(b)$이며, $f(a) \ne g(a)$이다. $\preceq_2$가 전순서이므로 $f(a) \prec_2 g(a)$이거나 $g(a) \prec_2 f(a)$이다. 두 경우에서 $f$와 $g$의 구실을 바꾸면 같으므로 $f(a) \prec_2 g(a)$인 경우를 본다.

$g(a) \in g(U)$이고 $f(a) \preceq_2 g(a)$이며 $g(U)$가 $V$의 시작 마디이므로 $f(a) \in g(U)$이고, $f(a) = g(b)$인 $b \in U$가 있다. $\preceq_1$이 전순서이므로 다음 셋 가운데 하나이다.

- $b \prec_1 a$이면 $g(b) = f(b)$이므로 $f(a) = f(b)$이고, 동형 (1)의 (iii)에 의해 $f$가 단사이므로 $a = b$가 되어 $b \prec_1 a$에 어긋난다.
- $b = a$이면 $f(a) = g(a)$가 되어 어긋난다.
- $a \prec_1 b$이면 $g(a) \prec_2 g(b) = f(a)$이고, 이는 $f(a) \prec_2 g(a)$와 함께 순서 (1)의 (iii)에 어긋난다.

따라서 $Q = U$이고, 모든 $a \in U$에서 $f(a) = g(a)$이므로 [[function|함수]]로서 $f = g$이다. 순서동형사상은 엄격하게 순서를 지키는 함수이고(동형 (2)), 전사이므로 그 상 $V$는 $V$의 시작 마디이다(사슬 (3)). 따라서 순서동형사상이 둘 있으면 같다.

**4의 증명.** 동형 (4)의 (i)에 의해 $i_V$는 순서동형사상이므로 엄격하게 순서를 지키는 함수이고, 그 상 $V$는 시작 마디이다. (3)을 $U = V$, $g = i_V$에 쓰면 $f = i_V$이다. 마지막 문장은 순서동형사상의 상이 $V$이기 때문이다.

**5의 증명.** 동형 (3)의 (i)에 의해 $f$를 상으로의 함수 $f : U \to f(U)$로 보면 $(U, \preceq_1)$에서 $(f(U), \preceq_2)$로의 순서동형사상이다.

(i) 동형 (6)의 (iv)를 이 순서동형사상과 $C = U$에 쓰면 $f(U_{\prec_1 a}) = f(U)_{\prec_2 f(a)}$이다. $f(a) \in f(U)$이고 $f(U)$가 $V$의 시작 마디이므로 마디 (4)의 (ii)에 의해 $f(U)_{\prec_2 f(a)} = V_{\prec_2 f(a)}$이다. 동형 (6)의 (i)을 $E = U_{\prec_1 a}$에 쓰면 제한이 $U_{\prec_1 a}$에서 $f(U_{\prec_1 a}) = V_{\prec_2 f(a)}$로의 순서동형사상이다.

(ii) 동형 (6)의 (iv)를 $S \subseteq U \subseteq U$에 쓰면 $f(S)$는 $f(U)$의 시작 마디이고, 사슬 (4)의 (i)에 의해 $V$의 시작 마디이다. 제한에 관한 것은 동형 (6)의 (i)이다.

(iii) 순서동형사상은 엄격하게 순서를 지키는 함수이고, 그 상 $V$는 $V$의 시작 마디이다.

**6의 증명.** 사슬 (1)의 (ii)에 의해 $V$는 사슬이므로 사슬 (6)에 의해 $S \subseteq T$이거나 $T \subseteq S$이다. 동형 (4)의 (iii)에 의해 "순서동형이다"는 대칭이므로 $S \subseteq T$인 경우를 보면 된다. $h : T \to S$를 $(T, \preceq_2)$에서 $(S, \preceq_2)$로의 순서동형사상이라 하자. 마디 (4)에 의해 $(T, \preceq_2)$는 정렬집합이고, $S \subseteq T$인 $V$의 시작 마디 $S$는 마디 (4)의 (i)에 의해 $(T, \preceq_2)$의 시작 마디이다. $S \ne T$라고 하면 $S$는 $(T, \preceq_2)$의 진부분 시작 마디이고, $h$는 $(T, \preceq_2)$에서 $(S, \preceq_2)$로의 엄격하게 순서를 지키는 함수가 되어 (2)를 정렬집합 $(T, \preceq_2)$에 쓴 것에 어긋난다. 따라서 $S = T$이다.

(i) 사슬 (3)에 의해 $V_{\prec_2 a}$와 $V_{\prec_2 b}$는 시작 마디이다. 순서동형이면 방금 보인 것에 의해 $V_{\prec_2 a} = V_{\prec_2 b}$이고, 마디 (2)에 의해 $a = b$이다. $a = b$이면 동형 (5)에 의해 순서동형이다.

(ii) $(U, \preceq_1)$이 시작 마디 $S$, $T$와 모두 순서동형이면 동형 (5)에 의해 $(S, \preceq_2)$와 $(T, \preceq_2)$가 순서동형이고, 방금 보인 것에 의해 $S = T$이다.

**7의 증명.** 동형 (7)의 (i)에 의해 $f$는 $(\mathbb{N}, \le)$에서 $(\mathbb{N}, \le)$로의 엄격하게 순서를 지키는 함수이고, 정렬 (7)의 (i)에 의해 $(\mathbb{N}, \le)$는 정렬집합이다. (1)에 의해 모든 $n$에서 $n \le f(n)$이다.
:::

## 예시와 반례

:::example[두 배로 보내는 함수]
$f : \mathbb{N} \to \mathbb{N}$, $f(n) = 2n$은 $m < n$이면 $2m < 2n$이므로 엄격하게 순서를 지키는 함수이고, (1)과 맞게 모든 $n$에서 $n \le 2n$입니다($0 < n$이므로 $n + 0 < n + n$). 그러나 $f$는 항등함수가 아닙니다($f(1) = 2$). (4)와 어긋나지 않는 까닭은 상 $f(\mathbb{N})$이 짝수인 자연수 전체로서 $\mathbb{N}$의 시작 마디가 아니기 때문입니다. $2 \in f(\mathbb{N})$이고 $1 \le 2$인데 $1$은 홀수라 $f(\mathbb{N})$에 속하지 않습니다. (3)과 (4)에서 상이 시작 마디라는 가정은 뺄 수 없습니다.
:::

:::counterexample[음의 실수 전체에서 1 빼기]
(1)과 (2)에서 정렬집합이라는 가정은 뺄 수 없습니다. $P = \{x \in \mathbb{R} : x < 0\}$에 실수의 $\le$를 제한한 전순서를 주고 $f(x) = x - 1$로 둡니다. 아래의 부등식은 [[order-properties-of-reals|실수의 순서에 관한 성질]]의 번호입니다.

$x < 0$이면 (2)의 (ii)로 양변에 $-1$을 더해 $x - 1 < -1$이므로 $f$는 $P$에서 $P_{< -1} = \{y \in P : y < -1\}$로 가는 함수입니다. $y < -1$이면 $y + 1 < 0$이므로 $y + 1 \in P$이고 $f(y + 1) = y$이어서 $f$는 $P_{< -1}$로의 전사이며, (2)의 (ii)에 의해 $x < y$인 것은 정확히 $x - 1 < y - 1$일 때이므로 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)의 (c)에 의해 $f$는 $(P, \le)$에서 $(P_{< -1}, \le)$로의 순서동형사상입니다. $-1 \in P$이므로 $P_{< -1}$은 진부분 시작 마디이고, (2)의 결론이 깨집니다. 또 모든 $x$에서 $f(x) < x$이므로 (1)의 결론도 깨집니다. 실제로 $P$의 부분집합 $P$ 자신은 최소 원소를 갖지 않아서(모든 $x \in P$에서 $x - 1 \in P$이고 $x - 1 < x$) $P$는 정렬집합이 아닙니다.
:::

:::counterexample[비교할 수 없는 두 원소]
(4)의 "자기 순서동형사상은 항등함수뿐"은 정렬이 아닌 부분순서에서 깨질 수 있습니다. 원소가 둘인 집합 $\{p, q\}$($p \ne q$)에 부분순서 $\{(p, p), (q, q)\}$를 주면 $p$와 $q$는 비교할 수 없습니다. $p$와 $q$를 맞바꾸는 함수 $s$는 전단사이고, $x \preceq y$인 것은 정확히 $x = y$일 때이며 이는 정확히 $s(x) = s(y)$일 때이므로 순서동형사상입니다. 그런데 $s(p) = q \ne p$이므로 $s \ne i_{\{p, q\}}$입니다.
:::

## 확인 질문

:::check[$\{1, 2, 3\}$에 $\le$를 준 정렬집합에서 $\{1, 2\}$로 가는 엄격하게 순서를 지키는 함수가 있는가?]
없습니다. $\{1, 2\} = W_{< 3}$은 $W = \{1, 2, 3\}$의 진부분 시작 마디이므로 (2)에 의해 그런 함수는 없습니다.
:::

:::check[$(\mathbb{N}, \le)$에서 $\mathbb{N} - \{1\}$(제한한 순서)로 가는 순서동형사상은 몇 개인가?]
하나입니다. $n$을 $n + 1$로 보내는 함수가 순서동형사상이고([[prime-number]]의 (Z1)에 의해 $2$ 이상인 자연수 $m$은 $m - 1$의 상입니다), $\mathbb{N} - \{1\}$은 [[well-ordered-set|정렬집합]]의 (4)에 의해 정렬집합이므로 (3)에 의해 순서동형사상은 하나뿐입니다. $\mathbb{N} - \{1\}$이 $\mathbb{N}$의 시작 마디가 아니므로 (2)와 어긋나지 않습니다.
:::

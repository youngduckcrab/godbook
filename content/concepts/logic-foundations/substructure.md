---
title: 부분구조와 매장
title_en: Substructures and embeddings
aliases: [구조의 매장, 생성하는 부분구조, 품는 구조, substructure, embedding of structures, generated substructure]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 큰 구조의 해석을 그대로 물려받는 작은 구조인 부분구조와, 해석을 지키며 다른 구조 안으로 들어가는 단사인 매장을 정의한다. 정의역이 되는 부분집합은 항 기호의 해석에 닫힌 것이고, 매장의 상은 부분구조이다. 부분집합이 생성하는 부분구조를 항의 값으로 적고, 가산집합이 생성하는 부분구조가 가산임을 보인다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, string-of-symbols, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, formulas-of-countable-language-are-countable, operations-on-countable-sets, countably-infinite-set, function-composition, injective-surjective-bijective, image-and-preimage, orders-and-graphs-as-structures, formula-with-parameters, partial-order, graph, subgraph, power-set, finite-preimages-lemma]
sources:
  - ref: open-logic-project-text
    loc: "Substructures 절, Definition defn:substructure 와 Remark rem:substructure, content/model-theory/basics/substructures.tex:19–45"
    checked: original
    note: "출처의 정의(19–37행)는 같은 언어의 두 구조 M, M' 에 대해, 정의역이 부분집합이고 상수, 함수, 관계의 해석이 M 의 정의역 위에서 같다는 네 조건으로 부분구조를 정한다. 이 항목의 정의와 같은 내용이고, 상수 기호를 0자리 항 기호로 다루어 조건을 둘로 적었다. 출처는 M' 을 M 의 extension 이라 부른다. 이 사이트에서 '확장'은 해석을 더하는 expansion 의 뜻이므로, 이 항목은 '부분구조로 갖는다'고 적는다. Remark(39–45행)는 상수와 함수 기호가 없는 언어에서 정의역의 모든 부분집합 N 이 부분구조를 정한다고 적고 N 이 공집합이 아니라는 조건은 적지 않는다. 이 항목의 (1)의 (iii)은 공집합이 아닌 부분집합에 대한 진술이다."
  - ref: zambella-creche-model-theory
    loc: "Preliminaries and notation 장, Substructures 절, Definition sottostrutturadef, Lemma strutturagenerata, Example ex_substructure, preliminaries.tex:195–239; Theories and elementarity 장, Embeddings and isomorphisms 절, Definition isomorfismodef, elementarity.tex:637–656, Definition def_homomorphism, elementarity.tex:729–737"
    checked: original
    note: "출처의 Definition sottostrutturadef(200–207행)가 부분구조의 정의이고, 211–219행은 함수의 해석에 닫힌 부분집합 A 가 정의역인 부분구조가 하나뿐임을 적는다((1)). 222행은 A 가 생성하는 부분구조를 A 를 품는 부분구조 전체의 교집합으로 정하고, Lemma strutturagenerata(224–235행)는 그것이 항의 값 전체이고 단계마다 해석의 값을 더해 가는 합집합이기도 하다는 것을 증명 없이 진술한다. 이 항목의 (5)는 유한 개의 원소와 가산집합의 경우에 항의 값으로 바로 적고 증명한다. 매장의 정의(637–648행)는 이 항목과 같고, 전사인 매장을 동형사상이라 부른다. 645행은 M 이 N 의 부분구조인 것이 항등함수가 매장이라는 것과 같다고 적는다((2)의 (i)). 656행이 항의 값에 관한 식이다((4)). Example ex_substructure(237–239행)는 군의 언어에서 부분구조가 부분군이라는 예이다. 예시 '정수의 덧셈에서 언어에 따라 달라지는 부분구조'와 확인 질문 '부분구조라는 말은 언어에 따라 달라지는가?'가 같은 점을 다룬다. Definition def_homomorphism 은 관계에서 한쪽 방향만 요구하는 homomorphism 을 정한다('only one implication is required'). 예시 '단사이고 관계를 한쪽으로만 지키는 함수'와 닿는다."
  - ref: mathlib4-model-theory
    loc: "Hom, Embedding, Basic.lean:174–191, 196–204; Substructure, closure, coe_closure_eq_range_term_realize, Set.Countable.substructure_closure, closure_eq_of_isRelational, Embedding.equivRange, Substructures.lean:96–100, 231–234, 269–279, 314–316, 323–327, 932–940"
    checked: original
    note: "출처의 Substructure 는 함수 기호의 해석에 닫힌 부분집합이고 공집합도 허락한다. coe_closure_eq_range_term_realize 는 생성하는 부분구조가 항의 값 전체라는 것이고, Set.Countable.substructure_closure 는 언어의 함수 기호가 가산 개이면 가산집합이 생성하는 부분구조가 가산이라는 것이다((5)의 (ii), (iii)). closure_eq_of_isRelational 은 함수 기호가 없으면 닫힘이 자기 자신이라는 것이고, equivRange 는 매장이 상과의 동형을 준다는 것이다((2)의 (iii)). Hom 은 관계를 한쪽 방향으로만 지키는 함수이다. 예시 '단사이고 관계를 한쪽으로만 지키는 함수'는 이런 함수이지만 매장이 아니다."
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity, p. 7"
    checked: original
    note: "출처는 함수와 상수가 없는 relational structure 에서는 모든 부분집합이 induced substructure 를 갖고, 일반적으로 부분구조는 상수를 품고 함수에 닫혀 있어야 한다고 적는다. (1)의 (i), (iii)과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘, 항 기호, 관계 기호, 자리수는 [[first-order-language|1차 언어]]의 것이고, $M$-항과 $\mathrm{Trm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\operatorname{FV}(t)$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 기호열, $\langle \dots \rangle$, $\varepsilon$은 [[string-of-symbols|기호열]]의 것이고, 구조, 정의역, 해석과 $D^{\{1, \dots, k\}}$는 [[structure-for-a-language|L-구조]]의 것이다. 할당과 항의 값 $t^{\mathfrak{M}}[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이고, 축소 $\mathfrak{M}|_{M_0}$은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이며, 옮긴 열 $h \circ w$와 동형사상은 [[isomorphic-structures|구조의 동형]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 합성, 단사와 전사, 상 $h(D)$는 [[function-composition|함수의 합성]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 아래에서 $M$은 어휘이고, $\mathfrak{M} = (D, I)$, $\mathfrak{M}' = (D', I')$, $\mathfrak{M}'' = (D'', I'')$은 $M$-구조이다.

**부분구조.** $M$-구조 $\mathfrak{K} = (B, J)$가 다음 세 조건을 만족하면 $\mathfrak{K}$를 $\mathfrak{M}$의 **부분구조**(substructure)라 하고, $\mathfrak{M}$이 $\mathfrak{K}$를 부분구조로 갖는다고 한다.

- $B \subseteq D$이다.
- (a) $M$의 모든 $k$자리 항 기호 $f$와 모든 $w \in B^{\{1, \dots, k\}}$에서 $J(f)(w) = I(f)(w)$이다.
- (b) $M$의 모든 $k$자리 관계 기호 $R$과 모든 $w \in B^{\{1, \dots, k\}}$에서 $w \in J(R)$인 것은 정확히 $w \in I(R)$일 때이다.

**닫혀 있다.** 부분집합 $B \subseteq D$가 **$\mathfrak{M}$의 항 기호에 대해 닫혀 있다**는 것은, $M$의 모든 $k$자리 항 기호 $f$와 모든 $w \in B^{\{1, \dots, k\}}$에서 $I(f)(w) \in B$라는 것이다. $k = 0$이면 이 조건은 $c^{\mathfrak{M}} \in B$이다.

**매장.** 단사 $h : D \to D'$이 다음 두 조건을 만족하면 $h$를 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 **매장**(embedding)이라 한다.

- (a) $M$의 모든 $k$자리 항 기호 $f$와 모든 $w \in D^{\{1, \dots, k\}}$에서 $h(I(f)(w)) = I'(f)(h \circ w)$이다.
- (b) $M$의 모든 $k$자리 관계 기호 $R$과 모든 $w \in D^{\{1, \dots, k\}}$에서 $w \in R^{\mathfrak{M}}$인 것은 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때이다.

두 조건은 구조의 동형의 (a), (b)와 글자 그대로 같고, 전사일 것을 요구하지 않는 점만 다르다. 수체의 매장처럼 같은 낱말을 쓰는 다른 정의가 있으므로, 구별해야 할 때는 **구조의 매장**이라 한다.

**$n$-항.** $n \ge 0$이 정수이고 $M$-항 $t$가 $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$을 만족하면 $t$를 **$n$-항**이라 한다. $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $D$의 원소의 길이 $n$인 열일 때, $1 \le i \le n$인 모든 $i$에서 $s(x_i) = a_i$인 할당 $s$의 $t^{\mathfrak{M}}[s]$를 $t^{\mathfrak{M}}[\vec{a}]$로 쓴다. 이 값은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 그런 $s$를 어떻게 잡아도 같다.

다음이 성립한다.

1. (정의역이 부분구조를 정한다) $B$가 $D$의 공집합이 아닌 부분집합이라 하자.
   - (i) 정의역이 $B$인 $\mathfrak{M}$의 부분구조가 있는 것은 정확히 $B$가 $\mathfrak{M}$의 항 기호에 대해 닫혀 있을 때이다.
   - (ii) 그때 정의역이 $B$인 부분구조는 하나뿐이다. 이것을 $\mathfrak{M}[B]$로 쓴다. $\mathfrak{M}[D] = \mathfrak{M}$이다. 이 기호는 상수 하나의 해석을 바꾼 $\mathfrak{M}[b/c]$와 다른 것이다.
   - (iii) $M$에 항 기호가 없으면 $D$의 공집합이 아닌 모든 부분집합은 부분구조의 정의역이다.
2. (매장)
   - (i) $\mathfrak{K}$가 정의역 $B$가 $D$의 부분집합인 $M$-구조이면, $\mathfrak{K}$가 $\mathfrak{M}$의 부분구조인 것은 정확히 $b$에 $b$를 대응시키는 함수 $B \to D$가 $\mathfrak{K}$에서 $\mathfrak{M}$으로의 매장일 때이다.
   - (ii) 동형사상은 정확히 전사인 매장이다. $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로, $h'$이 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 매장이면 $h' \circ h$는 $\mathfrak{M}$에서 $\mathfrak{M}''$으로의 매장이다. 거꾸로 $h : D \to D'$이 함수이고 $h'$과 $h' \circ h$가 매장이면 $h$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이다.
   - (iii) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이면 $h(D)$는 $\mathfrak{M}'$의 항 기호에 대해 닫혀 있고, $h$를 $D$에서 $h(D)$로의 함수로 보면 $\mathfrak{M}$에서 $\mathfrak{M}'[h(D)]$로의 동형사상이다. 거꾸로 $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$의 어떤 부분구조로의 동형사상이면, $h$를 $D'$으로의 함수로 본 것은 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이다.
3. (부분구조의 부분구조) $\mathfrak{K}$가 $\mathfrak{M}$의 부분구조이고 $\mathfrak{M}$이 $\mathfrak{M}'$의 부분구조이면 $\mathfrak{K}$는 $\mathfrak{M}'$의 부분구조이다. $\mathfrak{K}$와 $\mathfrak{M}$이 모두 $\mathfrak{M}'$의 부분구조이고 $\mathfrak{K}$의 정의역이 $\mathfrak{M}$의 정의역의 부분집합이면 $\mathfrak{K}$는 $\mathfrak{M}$의 부분구조이다.
4. (항의 값) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이고 $s$가 $D$ 위의 할당이면, 모든 $M$-항 $t$에서 $h(t^{\mathfrak{M}}[s]) = t^{\mathfrak{M}'}[h \circ s]$이다. 특히 $\mathfrak{K}$가 $\mathfrak{M}$의 부분구조이고 $s$가 $\mathfrak{K}$의 정의역 $B$ 위의 할당이면 $t^{\mathfrak{K}}[s] = t^{\mathfrak{M}}[s]$이고, 이것은 $B$의 원소이다.
5. (생성하는 부분구조) $S \subseteq D$이고, $S \ne \emptyset$이거나 $M$에 $0$자리 항 기호가 있다고 하자.
   - (i) $S$를 포함하고 $\mathfrak{M}$의 항 기호에 대해 닫힌 $D$의 부분집합 가운데 가장 작은 것 $B$가 있고, $B$는 공집합이 아니다. $\mathfrak{M}[B]$를 $S$가 **생성하는 부분구조**(substructure generated by $S$)라 한다. $S$를 정의역의 부분집합으로 갖는 $\mathfrak{M}$의 모든 부분구조의 정의역은 $B$를 포함한다.
   - (ii) $n \ge 0$이고 $S = \{a_1, \dots, a_n\}$이면 $B = \{t^{\mathfrak{M}}[a_1, \dots, a_n] : t \text{는 } n\text{-항}\}$이다. 이때 $\mathfrak{M}[B]$를 열 $\langle a_1, \dots, a_n \rangle$이 생성하는 부분구조라고도 한다.
   - (iii) $S \ne \emptyset$이고 $e : \mathbb{N} \to S$가 전사이면 $B = \{t^{\mathfrak{M}}[s] : t \in \mathrm{Trm}_M\}$이다. 여기서 $s$는 모든 $n$에서 $s(x_n) = e(n)$인 할당이다. $S$가 가산이면 $B$는 가산이다.
   - (iv) $M$에 항 기호가 없으면 $B = S$이다.
6. (순서와 그래프) $L_<$-구조와 $L_{\mathrm{gr}}$-구조로 보는 것은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이다.
   - (i) $(D, \preceq)$가 전순서집합이고 $\mathfrak{M}$이 이것을 $L_<$-구조로 본 것이면, $\mathfrak{M}$의 부분구조는 정확히, $D$의 공집합이 아닌 부분집합 $B$에 제한한 순서를 준 전순서집합 $(B, \preceq)$를 $L_<$-구조로 본 것이다.
   - (ii) $V$가 공집합이 아닌 집합이고 $E \subseteq \mathscr{P}(V)$의 모든 원소가 원소를 $2$개 가지며 $\mathfrak{M}$이 $(V, E)$가 주는 $L_{\mathrm{gr}}$-구조이면, $\mathfrak{M}$의 부분구조는 정확히, $V$의 공집합이 아닌 부분집합 $S$에 대하여 $(S, \{e \in E : e \subseteq S\})$가 주는 구조이다. $(V, E)$가 [[graph|그래프]]이면 이 쌍은 [[subgraph|유도 부분그래프]] $G[S]$이다.
7. (품는 구조로 바꾸기) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이면, $\mathfrak{M}$을 부분구조로 갖는 $M$-구조 $\mathfrak{M}''$과 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 동형사상 $g$로서 모든 $a \in D$에서 $g(h(a)) = a$인 것이 있다.
8. (축소) $M_0 \subseteq M$이 어휘라 하자. $\mathfrak{K}$가 $\mathfrak{M}$의 부분구조이면 $\mathfrak{K}|_{M_0}$은 $\mathfrak{M}|_{M_0}$의 부분구조이고, $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이면 $h$는 $\mathfrak{M}|_{M_0}$에서 $\mathfrak{M}'|_{M_0}$으로의 매장이다.
:::

:::english
Let $M$ be a vocabulary and let $\mathfrak{M} = (D, I)$, $\mathfrak{M}' = (D', I')$, $\mathfrak{M}'' = (D'', I'')$ be $M$-structures.

**Substructures.** An $M$-structure $\mathfrak{K} = (B, J)$ is a **substructure** of $\mathfrak{M}$ if $B \subseteq D$ and (a) $J(f)(w) = I(f)(w)$ for every $k$-ary term symbol $f$ of $M$ and every $w \in B^{\{1, \dots, k\}}$; (b) for every $k$-ary relation symbol $R$ of $M$ and every $w \in B^{\{1, \dots, k\}}$, $w \in J(R)$ if and only if $w \in I(R)$.

**Closed subsets.** A subset $B \subseteq D$ is **closed under the term symbols of $\mathfrak{M}$** if $I(f)(w) \in B$ for every $k$-ary term symbol $f$ of $M$ and every $w \in B^{\{1, \dots, k\}}$. For $k = 0$ this says $c^{\mathfrak{M}} \in B$.

**Embeddings.** An injective function $h : D \to D'$ is an **embedding** of $\mathfrak{M}$ into $\mathfrak{M}'$ if (a) $h(I(f)(w)) = I'(f)(h \circ w)$ for every $k$-ary term symbol $f$ and every $w \in D^{\{1, \dots, k\}}$; (b) $w \in R^{\mathfrak{M}}$ if and only if $h \circ w \in R^{\mathfrak{M}'}$ for every $k$-ary relation symbol $R$ and every $w \in D^{\{1, \dots, k\}}$. These are the conditions (a), (b) for isomorphisms, without surjectivity.

**$n$-terms.** An $M$-term $t$ with $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$ is an **$n$-term**. For a sequence $\vec{a}$ in $D$ of length $n$, $t^{\mathfrak{M}}[\vec{a}]$ is $t^{\mathfrak{M}}[s]$ for any assignment $s$ with $s(x_i) = a_i$ for $1 \le i \le n$; it does not depend on $s$.

The following hold.

1. (The domain determines the substructure) Let $B$ be a nonempty subset of $D$.
   - (i) There is a substructure of $\mathfrak{M}$ with domain $B$ if and only if $B$ is closed under the term symbols of $\mathfrak{M}$.
   - (ii) In that case there is exactly one, written $\mathfrak{M}[B]$; and $\mathfrak{M}[D] = \mathfrak{M}$. This is not to be confused with $\mathfrak{M}[b/c]$.
   - (iii) If $M$ has no term symbols, every nonempty subset of $D$ is the domain of a substructure.
2. (Embeddings)
   - (i) If $\mathfrak{K}$ is an $M$-structure with domain $B \subseteq D$, then $\mathfrak{K}$ is a substructure of $\mathfrak{M}$ if and only if the function $B \to D$ sending $b$ to $b$ is an embedding of $\mathfrak{K}$ into $\mathfrak{M}$.
   - (ii) Isomorphisms are exactly the surjective embeddings. If $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$ and $h'$ one of $\mathfrak{M}'$ into $\mathfrak{M}''$, then $h' \circ h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}''$. Conversely, if $h : D \to D'$ is a function and $h'$ and $h' \circ h$ are embeddings, then $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$.
   - (iii) If $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$, then $h(D)$ is closed under the term symbols of $\mathfrak{M}'$ and $h$, as a function onto $h(D)$, is an isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'[h(D)]$. Conversely, an isomorphism from $\mathfrak{M}$ to a substructure of $\mathfrak{M}'$ is, as a function into $D'$, an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$.
3. (Substructures of substructures) If $\mathfrak{K}$ is a substructure of $\mathfrak{M}$ and $\mathfrak{M}$ one of $\mathfrak{M}'$, then $\mathfrak{K}$ is a substructure of $\mathfrak{M}'$. If $\mathfrak{K}$ and $\mathfrak{M}$ are both substructures of $\mathfrak{M}'$ and the domain of $\mathfrak{K}$ is contained in that of $\mathfrak{M}$, then $\mathfrak{K}$ is a substructure of $\mathfrak{M}$.
4. (Values of terms) If $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$ and $s$ an assignment on $D$, then $h(t^{\mathfrak{M}}[s]) = t^{\mathfrak{M}'}[h \circ s]$ for every $M$-term $t$. In particular, if $\mathfrak{K}$ is a substructure of $\mathfrak{M}$ and $s$ an assignment on its domain $B$, then $t^{\mathfrak{K}}[s] = t^{\mathfrak{M}}[s]$, and this is an element of $B$.
5. (Generated substructures) Let $S \subseteq D$, and suppose that $S \ne \emptyset$ or that $M$ has a $0$-ary term symbol.
   - (i) Among the subsets of $D$ that contain $S$ and are closed under the term symbols of $\mathfrak{M}$ there is a smallest one, $B$, and it is nonempty. $\mathfrak{M}[B]$ is called the **substructure generated by $S$**. The domain of every substructure of $\mathfrak{M}$ whose domain contains $S$ contains $B$.
   - (ii) If $n \ge 0$ and $S = \{a_1, \dots, a_n\}$, then $B$ is the set of all $t^{\mathfrak{M}}[a_1, \dots, a_n]$ with $t$ an $n$-term. We then also speak of the substructure generated by the sequence $\langle a_1, \dots, a_n \rangle$.
   - (iii) If $S \ne \emptyset$ and $e : \mathbb{N} \to S$ is surjective, then $B = \{t^{\mathfrak{M}}[s] : t \in \mathrm{Trm}_M\}$, where $s(x_n) = e(n)$ for all $n$. If $S$ is countable, so is $B$.
   - (iv) If $M$ has no term symbols, then $B = S$.
6. (Orders and graphs)
   - (i) If $(D, \preceq)$ is a totally ordered set and $\mathfrak{M}$ is it viewed as an $L_<$-structure, then the substructures of $\mathfrak{M}$ are exactly the totally ordered sets $(B, \preceq)$, for $B$ a nonempty subset of $D$ with the restricted order, viewed as $L_<$-structures.
   - (ii) If $V$ is a nonempty set, every element of $E \subseteq \mathscr{P}(V)$ has exactly two elements, and $\mathfrak{M}$ is the $L_{\mathrm{gr}}$-structure given by $(V, E)$, then the substructures of $\mathfrak{M}$ are exactly those given by $(S, \{e \in E : e \subseteq S\})$ for $S$ a nonempty subset of $V$. If $(V, E)$ is a graph, this pair is the induced subgraph $G[S]$.
7. (Passing to a containing structure) If $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$, there are an $M$-structure $\mathfrak{M}''$ having $\mathfrak{M}$ as a substructure and an isomorphism $g$ from $\mathfrak{M}'$ to $\mathfrak{M}''$ with $g(h(a)) = a$ for all $a \in D$.
8. (Reducts) Let $M_0 \subseteq M$ be a vocabulary. If $\mathfrak{K}$ is a substructure of $\mathfrak{M}$, then $\mathfrak{K}|_{M_0}$ is a substructure of $\mathfrak{M}|_{M_0}$; if $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$, it is an embedding of $\mathfrak{M}|_{M_0}$ into $\mathfrak{M}'|_{M_0}$.
:::

## 직관

부분구조는 큰 구조의 정의역에서 일부만 남기고, 남은 원소들 사이의 일은 하나도 바꾸지 않은 것입니다. 관계는 남은 원소에 대해 전과 똑같이 성립하거나 성립하지 않습니다. 함수의 값도 전과 같아야 하는데, 그 값이 버린 원소이면 남은 것만으로는 구조가 되지 않습니다. 그래서 정의역이 될 수 있는 부분집합은 함수의 값과 상수를 모두 품는 것뿐입니다.

매장은 이름만 바꾼 부분구조라고 볼 수 있습니다. (2)의 (iii)이 그 말이고, (7)은 거꾸로 이름을 되돌려 정말로 부분집합이 되게 할 수 있다는 것입니다. 그래서 뒤의 증명에서는 다루기 쉬운 쪽을 골라 씁니다.

(5)는 원소 몇 개에서 시작해 함수의 값을 계속 더해 가면 무엇이 되는지를 말합니다. 더해지는 원소는 모두 처음 원소들을 항에 넣은 값입니다. 항은 가산 개뿐이므로 가산 개에서 시작하면 가산 개로 끝납니다.

## 성질의 증명

:::proof
$B \subseteq D$이면 $B$ 위의 길이 $k$인 기호열은 $D$ 위의 길이 $k$인 기호열이다([[string-of-symbols|기호열]]의 (9)). 그래서 정의의 조건들은 뜻이 있다.

**(1)** $\mathfrak{K} = (B, J)$가 부분구조이면 $w \in B^{\{1, \dots, k\}}$에서 $I(f)(w) = J(f)(w) \in B$이므로 $B$는 닫혀 있다. 거꾸로 $B$가 닫혀 있다고 하자. $k$자리 항 기호 $f$에서 $J(f)$를 $w \in B^{\{1, \dots, k\}}$에서의 값이 $I(f)(w)$인 $B^{\{1, \dots, k\}}$에서 $B$로의 함수로, $k$자리 관계 기호 $R$에서 $J(R)$를 $I(R) \cap B^{\{1, \dots, k\}}$로 정하면 $(B, J)$는 $M$-구조이고 (a), (b)를 만족한다. 부분구조의 해석은 (a), (b)에 의해 모든 기호에서 이 값이어야 하므로, [[structure-for-a-language|L-구조]]의 (2)에 의해 하나뿐이다. $\mathfrak{M}$은 정의역이 $D$인 $\mathfrak{M}$의 부분구조이므로 $\mathfrak{M}[D] = \mathfrak{M}$이다. (iii)은 항 기호가 없으면 닫혀 있다는 조건이 비어 있기 때문이다.

**(2)** (i) 그 함수를 $i$라 하면 $i$는 단사이고 $w \in B^{\{1, \dots, k\}}$에서 $i \circ w = w$이다. 그래서 매장의 (a), (b)는 부분구조의 (a), (b)와 같은 조건이다.

(ii) 첫 문장은 정의에서 나온다. $h$, $h'$이 매장이면 $h' \circ h$는 단사이고
$$
\begin{gathered}
h'(h(I(f)(w))) = h'(I'(f)(h \circ w)) \\
= I''(f)(h' \circ h \circ w)
\end{gathered}
$$
이며, $w \in I(R)$, $h \circ w \in I'(R)$, $h' \circ h \circ w \in I''(R)$는 서로 같은 조건이다. 거꾸로 $h'$과 $h' \circ h$가 매장이라 하자. $h(a) = h(b)$이면 $h'(h(a)) = h'(h(b))$이므로 $a = b$이다. 또
$$
\begin{gathered}
h'(h(I(f)(w))) = I''(f)(h' \circ h \circ w) \\
= h'(I'(f)(h \circ w))
\end{gathered}
$$
이고 $h'$이 단사이므로 $h(I(f)(w)) = I'(f)(h \circ w)$이다. $w \in I(R)$와 $h' \circ (h \circ w) \in I''(R)$는 같은 조건이고, 뒤의 것은 $h \circ w \in I'(R)$와 같은 조건이다.

(iii) $v$가 $h(D)$ 위의 길이 $k$인 기호열이면, $v(i) = h(w(i))$인 $w(i) \in D$가 $h$가 단사이므로 하나씩 정해지고 $v = h \circ w$이다. 매장의 (a)에 의해 $I'(f)(v) = h(I(f)(w)) \in h(D)$이므로 $h(D)$는 닫혀 있고, $D \ne \emptyset$이므로 공집합이 아니다. $\mathfrak{M}'[h(D)]$의 해석은 $h(D)$ 위에서 $I'$과 같으므로 $h : D \to h(D)$는 동형사상의 두 조건을 만족하는 전단사이다. 거꾸로는 동형사상이 매장이라는 것과 (i), (ii)의 합성이다.

**(3)** (2)의 (i)에 의해 첫 문장은 (2)의 (ii)의 합성에서, 둘째 문장은 (2)의 (ii)의 셋째 문장에서 나온다.

**(4)** $t$에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))이다. $t = \langle x \rangle$이면 양쪽은 $h(s(x))$이다. $t = f t_1 \dots t_k$이고 $w = \langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle$이면, 귀납 가정에 의해 $h \circ w = \langle t_1^{\mathfrak{M}'}[h \circ s], \dots, t_k^{\mathfrak{M}'}[h \circ s] \rangle$이고 [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)과 매장의 (a)에 의해
$$
\begin{gathered}
h(t^{\mathfrak{M}}[s]) = h(I(f)(w)) \\
= I'(f)(h \circ w) = t^{\mathfrak{M}'}[h \circ s]
\end{gathered}
$$
이다($k = 0$이면 $w = \varepsilon$이다). 둘째 문장은 이것을 (2)의 (i)의 매장에 쓴 것이다. $\mathfrak{K}$에서의 값은 $B$의 원소이다.

**(5)** 다음을 먼저 보인다. $C$가 닫힌 부분집합이고 $S \subseteq C$이며, $s$가 $D$ 위의 할당이고 $M$-항 $t$의 모든 $x \in \operatorname{FV}(t)$에서 $s(x) \in S$이면
$$
t^{\mathfrak{M}}[s] \in C \qquad (\ast)
$$
이다. $t = \langle x \rangle$이면 값은 $s(x) \in S \subseteq C$이고, $t = f t_1 \dots t_k$이면 $\operatorname{FV}(t_i) \subseteq \operatorname{FV}(t)$이므로 귀납 가정에 의해 $t_i^{\mathfrak{M}}[s] \in C$이고 $C$가 닫혀 있으므로 $t^{\mathfrak{M}}[s] \in C$이다.

(i) $S$를 포함하고 닫힌 $D$의 부분집합 전체를 생각하자. $D$ 자신이 여기에 들어 있다. 이 집합들의 교집합을 $B$라 하면 $S \subseteq B$이고, $w \in B^{\{1, \dots, k\}}$이면 $w$는 그 집합 $C$마다 $C$ 위의 기호열이어서 $I(f)(w) \in C$이므로 $I(f)(w) \in B$이다. 곧 $B$는 닫혀 있고, 가장 작다. $S \ne \emptyset$이면 $B \ne \emptyset$이고, $M$에 $0$자리 항 기호 $c$가 있으면 $c^{\mathfrak{M}} \in B$이다. 끝 문장은 부분구조의 정의역이 (1)의 (i)에 의해 닫혀 있기 때문이다.

(ii) 오른쪽 집합을 $B_1$이라 하고 $s(x_i) = a_i$ ($1 \le i \le n$)인 할당 $s$를 하나 고정하자. $n$-항 $t$에서 $t^{\mathfrak{M}}[\vec{a}] = t^{\mathfrak{M}}[s]$이다. $(\ast)$에 의해 $B_1 \subseteq B$이다. $x_i^{\mathfrak{M}}[s] = a_i$이므로 $S \subseteq B_1$이다. $w \in B_1^{\{1, \dots, k\}}$이면 $w(i) = t_i^{\mathfrak{M}}[s]$인 $n$-항의 열 $t_1, \dots, t_k$가 있고([[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)), $f t_1 \dots t_k$도 $n$-항이며 그 값은 $I(f)(w)$이다. 곧 $B_1$은 닫혀 있으므로 $B \subseteq B_1$이다.

(iii) (ii)의 증명에서 "$n$-항"을 "$M$-항"으로 바꾸고, $s(x_n) = e(n)$인 할당 하나를 쓰면 된다. 모든 변수에서 $s$의 값이 $S$에 들므로 $(\ast)$를 쓸 수 있고, $e$가 전사이므로 $S$의 모든 원소는 어떤 $x_n^{\mathfrak{M}}[s]$이다. $S$가 공집합이 아닌 가산집합이면 전사 $e : \mathbb{N} \to S$가 있다. $S$가 가산 무한이면 전단사가 있고, 원소를 $m$개 갖는 유한집합이면($m \ge 1$) 전단사 $u : \{1, \dots, m\} \to S$를 잡아 $n \le m$이면 $u(n)$, $n > m$이면 $u(1)$을 값으로 한다. $\mathrm{Trm}_M$은 가산이고([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (1)) $B$는 $t$에 $t^{\mathfrak{M}}[s]$를 대응시키는 함수의 상이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i)에 의해 가산이다. $S = \emptyset$이면 (ii)에서 $n = 0$으로 두어 같은 결론을 얻는다.

(iv) 항 기호가 없으면 $S$ 자신이 닫혀 있다.

**(6)** 두 언어에 항 기호가 없으므로 (1)의 (iii)에 의해 부분구조는 공집합이 아닌 부분집합 $B$마다 하나씩 있고, 관계 기호의 해석은 $\mathfrak{M}$의 해석에서 $B$ 위의 길이 $2$인 열만 남긴 것이다. (i)에서 남는 것은 $a, b \in B$이고 $a \prec b$인 $\langle a, b \rangle$들이고, 제한한 순서의 엄격한 부분은 $\prec$를 $B$에 제한한 것이다([[partial-order|부분순서와 전순서]]). (ii)에서 남는 것은 $u, v \in S$이고 $\{u, v\} \in E$인 $\langle u, v \rangle$들이고, $u, v \in S$인 것은 정확히 $\{u, v\} \subseteq S$일 때이다. 그래프에서 끝 문장은 유도 부분그래프의 정의이다.

**(7)** $Y = D' - h(D)$로 두자. $D$의 원소와 겹치지 않는 이름을 $Y$의 원소에 붙이려고
$$
\begin{aligned}
p = \{&d \in D : \\
&d = (q, y) \text{이고 } d \notin q \text{인} \\
&q \subseteq D,\ y \in Y \text{가 있다}\}
\end{aligned}
$$
로 둔다. $y \in Y$이면 $(p, y) \notin D$이다. $d = (p, y) \in D$라 하면, 순서쌍의 첫째 성분은 하나로 정해지므로 $d \in p$인 것은 정확히 $d \notin p$일 때가 되어 모순이기 때문이다. $E = D \cup \{(p, y) : y \in Y\}$로 두고, $a \in D$에서 $g(h(a)) = a$, $y \in Y$에서 $g(y) = (p, y)$로 정한다. $h$가 단사이고 $D'$은 $h(D)$와 $Y$로 나뉘므로 $g : D' \to E$는 뜻이 있고, 앞에서 본 것에 의해 전단사이다. [[isomorphic-structures|구조의 동형]]의 (5)에 의해 $g$가 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 동형사상이 되는, 정의역이 $E$인 $M$-구조 $\mathfrak{M}''$이 있다. (2)의 (ii)에 의해 $g \circ h$는 $\mathfrak{M}$에서 $\mathfrak{M}''$으로의 매장이고, $a \in D$에 $a$를 대응시키는 함수이므로 (2)의 (i)에 의해 $\mathfrak{M}$은 $\mathfrak{M}''$의 부분구조이다.

**(8)** 축소는 해석을 $M_0$의 기호에 제한한 것이므로, $M$의 모든 기호에서 성립하는 (a), (b)는 $M_0$의 모든 기호에서 성립한다.
:::

## 예시와 반례

:::example[정수의 덧셈에서 언어에 따라 달라지는 부분구조]
정의역이 $\mathbb{Z}$이고 두 자리 함수 기호 하나를 덧셈으로 해석한 구조를 봅시다. 부분구조의 정의역은 덧셈에 닫힌 공집합이 아닌 부분집합입니다. $\{1\}$이 생성하는 부분구조의 정의역은 양의 정수 전체이고, $0$도 $-1$도 들지 않습니다. 상수 기호 하나와 한 자리 함수 기호 하나를 더해 각각 $0$과 부호 바꾸기로 해석하면, $\{1\}$이 생성하는 부분구조의 정의역은 $\mathbb{Z}$ 전체가 됩니다. 이 언어에서 부분구조의 정의역은 $\mathbb{Z}$의 부분군과 같습니다.
:::

:::counterexample[닫혀 있지 않은 부분집합]
산술의 표준 모형 $\mathfrak{N}$에서 짝수 전체의 집합은 $0$을 품고 덧셈과 곱셈에 닫혀 있지만, 함수 기호 $\dot{s}$의 해석이 $0$을 $1$로 보내므로 $\mathfrak{N}$의 항 기호에 대해 닫혀 있지 않습니다. 이 언어에서 $\mathfrak{N}$의 부분구조는 $\mathfrak{N}$ 하나뿐입니다. 부분구조의 정의역은 $0$과, 원소 $n$마다 $n + 1$을 품어야 하기 때문입니다.
:::

:::counterexample[부분그래프이지만 부분구조가 아닌 것]
꼭짓점이 $1, 2, 3$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$인 그래프에서 변 $\{1, 3\}$을 지운 그래프는 부분그래프이지만, $L_{\mathrm{gr}}$-구조로 보면 부분구조가 아닙니다. $\langle 1, 3 \rangle$이 큰 구조의 관계에는 들고 작은 구조의 관계에는 들지 않기 때문입니다. 꼭짓점 집합이 같은 부분구조는 처음 그래프 자신뿐입니다.
:::

:::example[단사이고 관계를 한쪽으로만 지키는 함수]
$D = D' = \{1, 2\}$이고, $1$자리 관계 기호 $R$ 하나로 된 언어에서 $R$을 $\mathfrak{M}$에서는 $\emptyset$으로, $\mathfrak{M}'$에서는 $\{\langle 1 \rangle\}$로 해석합시다. 항등함수는 단사이고 "$w \in R^{\mathfrak{M}}$이면 $h \circ w \in R^{\mathfrak{M}'}$"을 만족하지만, $\langle 1 \rangle \in R^{\mathfrak{M}'}$이고 $\langle 1 \rangle \notin R^{\mathfrak{M}}$이므로 매장이 아닙니다.
:::

## 확인 질문

:::check[상수 기호가 없는 언어에서 공집합이 생성하는 부분구조를 정하지 않은 까닭은 무엇인가?]
$0$자리 항 기호가 없으면 공집합은 항 기호에 대해 닫혀 있습니다. 자리수가 $1$ 이상인 항 기호의 조건은 공집합 위의 길이 $1$ 이상인 기호열이 없으므로 비어 있기 때문입니다. 그래서 가장 작은 닫힌 부분집합은 공집합인데, 구조의 정의역은 공집합이 아니어야 하므로 부분구조가 되지 않습니다. $0$자리 항 기호가 있으면 그 해석이 들어가므로 이런 일이 없습니다.
:::

:::check[부분구조라는 말은 언어에 따라 달라지는가?]
그렇습니다. (8)에 의해 언어를 줄이면 부분구조는 여전히 부분구조이지만, 언어를 줄인 뒤에 부분구조인 것이 처음 언어에서는 아닐 수 있습니다. 위의 정수의 덧셈에서 양의 정수 전체는 덧셈 기호만 있는 언어에서는 부분구조의 정의역이고, $0$을 가리키는 상수 기호를 더한 언어에서는 아닙니다.
:::

:::check[(5)의 (iii)에서 할당 하나로 $B$의 모든 원소를 얻을 수 있는 까닭은 무엇인가?]
항마다 할당을 따로 잡으면, $f t_1 \dots t_k$의 값을 만들 때 $t_1, \dots, t_k$에 쓴 할당들이 서로 달라 변수의 번호를 다시 매겨야 합니다. $S$의 모든 원소를 값으로 갖는 할당 $s$ 하나를 미리 고정하면, 같은 $s$에서 $f t_1 \dots t_k$의 값이 바로 $f$의 해석을 $t_1, \dots, t_k$의 값에 쓴 것이 됩니다. 변수가 무한히 많고 $S$가 가산이어서 이런 할당이 있습니다.
:::

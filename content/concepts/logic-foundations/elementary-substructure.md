---
title: 초등 부분구조와 초등 매장
title_en: Elementary substructures and elementary embeddings
aliases: [초등 부분구조, 초등 매장, elementary substructure, elementary embedding]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 작은 구조의 원소를 넣은 모든 논리식의 참이 큰 구조에서와 같을 때 작은 구조를 초등 부분구조라 하고, 같은 성질을 갖는 함수를 초등 매장이라 한다. 초등 부분구조는 초등 동치인 부분구조보다 강한 조건이며, 합성과 소거를 허락한다. 가산 구조를 초등 부분구조로 갖는 더 큰 가산 구조가 있음을 보인다.
requires: [substructure, quantifier-free-formulas-and-embeddings, diagram-method, formula-with-parameters, theory-and-elementary-equivalence, first-order-language, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, countably-infinite-set, operations-on-countable-sets, finite-set, function-composition, injective-surjective-bijective, orders-and-graphs-as-structures]
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Elementary equivalence 절, Definition def_el_sub 와 그 뒤, elementarity.tex:212–261, 단순군의 예, elementarity.tex:263–277, 연습문제, elementarity.tex:284–292; Embeddings and isomorphisms 절, Example expl_ordini_elem, elementarity.tex:710–721; Compactness theorem(s) 장, Compactness for types 절, Compactness Theorem for types, compactness.tex:135–153, Upward Löwenheim-Skolem Theorem, compactness.tex:157–165; Types and morphisms 장, Morphisms 절, 연습문제 ex_elmap, types.tex:645–647"
    checked: original
    note: "출처의 Definition def_el_sub 는 M 의 원소를 넣은 문장의 참이 두 구조에서 같을 때 M 을 N 의 초등 부분구조라 하고, 이어지는 Lemma eqelsubstructure(218–233행)가 '부분구조'라는 말이 맞는 까닭을 증명한다. 이 항목의 (1)이 그 자리에 있다. 255–260행은 초등 부분구조인 것과 큰 구조가 Th(M/M)의 모형인 것이 같다고 적는다((6)). 289–292행의 연습문제 ex_finite_elemenrary 는 초등 부분구조에서 정의된 집합이 유한하면 큰 구조에서 정의된 집합과 같다는 것이고, 식을 x = x 로 두면 (5)가 된다. Example expl_ordini_elem 은 순서로 본 구간 [0, 1] 과 [0, 2] 가 동형이고 앞의 것이 부분구조이지만 초등 부분구조는 아니라는 예이다. 반례 '짝수의 순서'가 같은 발상을 다른 대상으로 쓴다. Compactness Theorem for types 는 아무 무한 구조에서 유한하게 만족시킬 수 있는 타입에 대한 것이고, (7)은 가산 구조에 대한 것이다. Upward Löwenheim-Skolem Theorem 은 모든 무한 구조가 얼마든지 큰 구조의 초등 부분구조라는 것이고, (7)의 (ii)는 그 가운데 가산인 경우이다. ex_elmap 은 초등 매장의 상이 초등 부분구조이고 그 상으로의 동형사상임을 보이라고 한다. (2)의 (iii)이다. 263–277행은 단순군의 초등 부분구조인 부분군이 단순군이라는 예이다."
  - ref: mathlib4-model-theory
    loc: "ElementaryEmbedding, ElementaryMaps.lean:41–53, map_sentence, elementarilyEquivalent, comp, Equiv.toElementaryEmbedding, ElementaryMaps.lean:95–102, 180–184, 293–295; IsElementary, ElementarySubstructure, theory_model_iff, ElementarySubstructures.lean:38–50, 90–92, 109–111"
    checked: original
    note: "출처의 ElementaryEmbedding 은 모든 논리식의 실현을 지키는 함수이고, IsElementary 는 부분구조의 포함이 그런 함수라는 것이다. theory_model_iff 는 초등 부분구조가 이론의 모형인 것과 큰 구조가 모형인 것이 같다는 것이다((2)의 (i)). ElementaryMaps.lean 의 elementarilyEquivalent 는 초등 매장이 있으면 초등 동치라는 것이고((2)의 (i)), comp 는 초등 매장의 합성((3)), Equiv.toElementaryEmbedding 은 동형사상이 초등 매장이라는 것((2)의 (ii))이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘, 언어, 매개 상수, $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 축소와 확장은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이고, 옮긴 열 $h \circ \vec{a}$와 동형사상은 [[isomorphic-structures|구조의 동형]]의 것이다. $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론과 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, 부분구조, 매장, $\mathfrak{M}[B]$는 [[substructure|부분구조와 매장]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $M$은 어휘이고, $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$은 정의역이 차례로 $D$, $D'$, $D''$인 $M$-구조이다.

**초등 매장.** 함수 $h : D \to D'$이, 모든 정수 $n \ge 0$과 $n$-논리식인 모든 $M$-논리식 $A$와 $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서
$$
\begin{gathered}
\mathfrak{M} \models A[\vec{a}] \text{인 것은 정확히} \\
\mathfrak{M}' \models A[h \circ \vec{a}] \text{일 때}
\end{gathered}
$$
이면 $h$를 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 **초등 매장**(elementary embedding)이라 한다.

**초등 부분구조.** $\mathfrak{K}$가 정의역 $B$가 $D$의 부분집합인 $M$-구조이고, 모든 정수 $n \ge 0$과 $n$-논리식인 모든 $M$-논리식 $A$와 $B$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{K} \models A[\vec{a}]$인 것이 정확히 $\mathfrak{M} \models A[\vec{a}]$일 때이면, $\mathfrak{K}$를 $\mathfrak{M}$의 **초등 부분구조**(elementary substructure)라 한다. 이 관계에 기호를 따로 두지 않고 늘 낱말로 적는다.

다음이 성립한다.

1. (저절로 부분구조이다) 초등 매장은 매장이고, 초등 부분구조는 부분구조이다. $\mathfrak{K}$의 정의역 $B$가 $D$의 부분집합이면, $\mathfrak{K}$가 $\mathfrak{M}$의 초등 부분구조인 것은 정확히 $b$에 $b$를 대응시키는 함수 $B \to D$가 초등 매장일 때이다. $h$가 초등 매장이면 $D$ 위의 모든 할당 $s$와 모든 $M$-논리식 $A$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ s]$일 때이다.
2. (초등 동치와 동형)
   - (i) $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 초등 매장이 있으면 $\mathfrak{M} \equiv \mathfrak{M}'$이다. 특히 초등 부분구조는 큰 구조와 초등 동치이고, 한쪽이 $M$-문장의 집합 $T$의 모형이면 다른 쪽도 그러하다.
   - (ii) 동형사상은 초등 매장이고, $\mathfrak{M}$은 $\mathfrak{M}$의 초등 부분구조이다.
   - (iii) 함수 $h : D \to D'$이 초등 매장인 것은 정확히, $h$가 매장이고 $\mathfrak{M}'[h(D)]$가 $\mathfrak{M}'$의 초등 부분구조일 때이다.
3. (합성과 소거) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의, $h'$이 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 초등 매장이면 $h' \circ h$는 초등 매장이다. $h : D \to D'$이 함수이고 $h'$과 $h' \circ h$가 초등 매장이면 $h$는 초등 매장이다. 특히 초등 부분구조의 초등 부분구조는 초등 부분구조이고, $\mathfrak{K}$와 $\mathfrak{M}$이 모두 $\mathfrak{M}'$의 초등 부분구조이고 $\mathfrak{K}$의 정의역이 $\mathfrak{M}$의 정의역의 부분집합이면 $\mathfrak{K}$는 $\mathfrak{M}$의 초등 부분구조이다.
4. (초등 동치인 부분구조로는 모자라다) $\mathfrak{M}$의 부분구조로서 $\mathfrak{M}$과 동형이고, 따라서 초등 동치이지만 초등 부분구조가 아닌 것이 있는 $L_<$-구조 $\mathfrak{M}$이 있다.
5. (유한한 정의역) $\mathfrak{K}$가 $\mathfrak{M}$의 초등 부분구조이고 두 정의역 가운데 적어도 하나가 유한집합이면 $\mathfrak{K} = \mathfrak{M}$이다.
6. (이름으로 적기) $L$이 언어이고 $\mathfrak{M}$, $\mathfrak{M}'$이 $L$-구조이며 $e : \mathbb{N} \to D$가 전사, $h : D \to D'$이 함수라 하자. $\mathfrak{a}_n$을 $\mathfrak{M}$에서 $e(n)$으로, $\mathfrak{M}'$에서 $h(e(n))$으로 해석한 $L(\mathfrak{a})$로의 확장을 $\mathfrak{M}_e$, $\mathfrak{M}'_{h \circ e}$라 하면, $h$가 초등 매장인 것은 정확히 $\mathfrak{M}_e \equiv \mathfrak{M}'_{h \circ e}$일 때이다.
7. (초등 부분구조로 갖는 가산 구조) $L$이 언어이고 $\mathfrak{M}$이 정의역 $D$가 가산인 $L$-구조이며 $e : \mathbb{N} \to D$가 전사라 하자.
   - (i) $m \ge 0$이고 $\Phi$가 $m$-논리식인 $L(\mathfrak{a})$-논리식의 집합이며, 모든 유한 부분집합 $\Phi_0 \subseteq \Phi$에 대하여 $D$의 원소의 길이 $m$인 열로서 $\mathfrak{M}_e$에서 $\Phi_0$의 모든 원소를 만족시키는 것이 있다고 하자. 그러면 $\mathfrak{M}$을 초등 부분구조로 갖고 정의역이 가산인 $L$-구조 $\mathfrak{M}^+$와 그 정의역의 원소의 길이 $m$인 열 $\vec{c}$로서, $\mathfrak{a}_n$을 $e(n)$으로 해석한 $\mathfrak{M}^+$의 확장에서 $\vec{c}$가 $\Phi$의 모든 원소를 만족시키는 것이 있다.
   - (ii) $D$가 가산 무한이면, $\mathfrak{M}$을 초등 부분구조로 갖고 정의역이 가산이며 $D$와 다른 $L$-구조가 있다.
8. (축소) $M_0 \subseteq M$이 어휘이고 $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 초등 매장이면 $h$는 $\mathfrak{M}|_{M_0}$에서 $\mathfrak{M}'|_{M_0}$으로의 초등 매장이다. 초등 부분구조의 $M_0$으로의 축소는 큰 구조의 축소의 초등 부분구조이다.
:::

:::english
Let $M$ be a vocabulary and let $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$ be $M$-structures with domains $D$, $D'$, $D''$.

**Elementary embeddings.** A function $h : D \to D'$ is an **elementary embedding** of $\mathfrak{M}$ into $\mathfrak{M}'$ if for all integers $n \ge 0$, all $M$-formulas $A$ that are $n$-formulas and all sequences $\vec{a}$ in $D$ of length $n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$.

**Elementary substructures.** An $M$-structure $\mathfrak{K}$ with domain $B \subseteq D$ is an **elementary substructure** of $\mathfrak{M}$ if for all $n \ge 0$, all $n$-formulas $A$ and all sequences $\vec{a}$ in $B$ of length $n$, $\mathfrak{K} \models A[\vec{a}]$ if and only if $\mathfrak{M} \models A[\vec{a}]$. We introduce no symbol for this relation.

The following hold.

1. (They are substructures) Elementary embeddings are embeddings and elementary substructures are substructures. If the domain $B$ of $\mathfrak{K}$ is a subset of $D$, then $\mathfrak{K}$ is an elementary substructure of $\mathfrak{M}$ if and only if the function $B \to D$ sending $b$ to $b$ is an elementary embedding. If $h$ is an elementary embedding, then for every assignment $s$ on $D$ and every $M$-formula $A$, $\mathfrak{M} \models A[s]$ if and only if $\mathfrak{M}' \models A[h \circ s]$.
2. (Elementary equivalence and isomorphism)
   - (i) If there is an elementary embedding of $\mathfrak{M}$ into $\mathfrak{M}'$, then $\mathfrak{M} \equiv \mathfrak{M}'$. In particular an elementary substructure is elementarily equivalent to the larger structure, and if one of them is a model of a set $T$ of $M$-sentences, so is the other.
   - (ii) Isomorphisms are elementary embeddings, and $\mathfrak{M}$ is an elementary substructure of $\mathfrak{M}$.
   - (iii) A function $h : D \to D'$ is an elementary embedding if and only if $h$ is an embedding and $\mathfrak{M}'[h(D)]$ is an elementary substructure of $\mathfrak{M}'$.
3. (Composition and cancellation) If $h$ is an elementary embedding of $\mathfrak{M}$ into $\mathfrak{M}'$ and $h'$ one of $\mathfrak{M}'$ into $\mathfrak{M}''$, then so is $h' \circ h$. If $h : D \to D'$ is a function and $h'$ and $h' \circ h$ are elementary embeddings, then so is $h$. In particular, an elementary substructure of an elementary substructure is an elementary substructure, and if $\mathfrak{K}$ and $\mathfrak{M}$ are both elementary substructures of $\mathfrak{M}'$ and the domain of $\mathfrak{K}$ is contained in that of $\mathfrak{M}$, then $\mathfrak{K}$ is an elementary substructure of $\mathfrak{M}$.
4. (Being an elementarily equivalent substructure is not enough) There is an $L_<$-structure $\mathfrak{M}$ with a substructure that is isomorphic to $\mathfrak{M}$, hence elementarily equivalent to it, but is not an elementary substructure.
5. (Finite domains) If $\mathfrak{K}$ is an elementary substructure of $\mathfrak{M}$ and at least one of the two domains is finite, then $\mathfrak{K} = \mathfrak{M}$.
6. (In terms of names) Let $L$ be a language, $\mathfrak{M}$, $\mathfrak{M}'$ $L$-structures, $e : \mathbb{N} \to D$ a surjection and $h : D \to D'$ a function. Let $\mathfrak{M}_e$ and $\mathfrak{M}'_{h \circ e}$ be the expansions to $L(\mathfrak{a})$ in which $\mathfrak{a}_n$ is interpreted by $e(n)$ and by $h(e(n))$. Then $h$ is an elementary embedding if and only if $\mathfrak{M}_e \equiv \mathfrak{M}'_{h \circ e}$.
7. (Countable structures containing a given one as an elementary substructure) Let $L$ be a language, $\mathfrak{M}$ an $L$-structure with countable domain $D$ and $e : \mathbb{N} \to D$ a surjection.
   - (i) Let $m \ge 0$ and let $\Phi$ be a set of $L(\mathfrak{a})$-formulas that are $m$-formulas such that for every finite $\Phi_0 \subseteq \Phi$ some sequence in $D$ of length $m$ satisfies all elements of $\Phi_0$ in $\mathfrak{M}_e$. Then there are an $L$-structure $\mathfrak{M}^+$ with countable domain having $\mathfrak{M}$ as an elementary substructure and a sequence $\vec{c}$ of length $m$ in its domain that satisfies all elements of $\Phi$ in the expansion of $\mathfrak{M}^+$ interpreting $\mathfrak{a}_n$ by $e(n)$.
   - (ii) If $D$ is countably infinite, there is an $L$-structure with countable domain different from $D$ that has $\mathfrak{M}$ as an elementary substructure.
8. (Reducts) If $M_0 \subseteq M$ is a vocabulary and $h$ is an elementary embedding of $\mathfrak{M}$ into $\mathfrak{M}'$, then $h$ is an elementary embedding of $\mathfrak{M}|_{M_0}$ into $\mathfrak{M}'|_{M_0}$. The reduct to $M_0$ of an elementary substructure is an elementary substructure of the reduct of the larger structure.
:::

## 직관

부분구조는 양화사 없는 논리식의 참만 큰 구조와 맞춥니다. 초등 부분구조는 양화사가 있는 논리식까지 모두 맞춥니다. 작은 구조에 사는 사람이 자기 세계의 원소들에 대해 1차 논리로 무엇을 말하든, 큰 구조에서 같은 말을 한 것과 참과 거짓이 같다는 뜻입니다.

초등 동치와 견주어 봅시다. 초등 동치는 문장, 곧 원소를 하나도 넣지 않은 논리식만 봅니다. 초등 부분구조는 작은 구조의 원소를 넣은 논리식도 봅니다. 그래서 두 구조가 전체로는 똑같이 생겼더라도, 작은 구조의 어떤 원소가 큰 구조 안에서 놓인 자리가 달라지면 초등 부분구조가 아닙니다. (4)의 예가 그렇습니다.

(3)의 소거는 자주 쓰입니다. 두 구조가 같은 큰 구조의 초등 부분구조라면, 큰 구조를 거쳐서 둘을 서로 견줄 수 있습니다.

## 성질의 증명

:::proof
**(1)** 초등 매장은 원자 논리식인 $n$-논리식의 만족을 양쪽으로 지키므로 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (3)에 의해 매장이다. $B \subseteq D$이고 $i : B \to D$가 $i(b) = b$이면 $i \circ \vec{a} = \vec{a}$이므로 초등 부분구조의 조건은 $i$가 초등 매장이라는 조건과 같고, [[substructure|부분구조와 매장]]의 (2)의 (i)에 의해 초등 부분구조는 부분구조이다. 셋째 문장은 [[formula-with-parameters|원소를 넣은 논리식]]의 (1)에서 나온다. $A$가 $n$-논리식인 $n$을 잡으면 $\mathfrak{M} \models A[s]$는 $\mathfrak{M} \models A[s(x_1), \dots, s(x_n)]$과 같은 조건이고, $\mathfrak{M}'$에서도 그러하다.

**(2)** (i) $n = 0$일 때의 조건이다(원소를 넣은 논리식의 (4)의 (i)). (ii) 원소를 넣은 논리식의 (9)의 (ii)이다. $\mathfrak{M}$에 대해서는 항등함수를 쓴다.

(iii) $h$가 매장이면 부분구조와 매장의 (2)의 (iii)에 의해 $h$는 $\mathfrak{M}$에서 $\mathfrak{K} = \mathfrak{M}'[h(D)]$로의 동형사상이다. $D$의 원소의 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$와 $\mathfrak{K} \models A[h \circ \vec{a}]$는 (ii)에 의해 같은 조건이다. $h(D)$의 원소의 길이 $n$인 열은 모두 $h \circ \vec{a}$ 꼴이므로($h$가 단사여서 $\vec{a}$는 하나로 정해진다), $h$가 초등 매장이라는 것은 $h(D)$의 원소의 모든 열에서 $\mathfrak{K}$와 $\mathfrak{M}'$의 만족이 같다는 것과 같다.

**(3)** 앞 문장에서는 $\mathfrak{M} \models A[\vec{a}]$, $\mathfrak{M}' \models A[h \circ \vec{a}]$, $\mathfrak{M}'' \models A[h' \circ h \circ \vec{a}]$가 차례로 같은 조건이다. 둘째 문장에서는 첫째 것과 셋째 것이 같은 조건이고, $h'$이 초등 매장이므로 둘째 것과 셋째 것이 같은 조건이다. 끝 문장은 포함 함수들에 쓴 것이다.

**(4)** $\mathfrak{M} = (\mathbb{Z}_{\ge 0}, <)$이고 $\mathfrak{K}$가 짝수 전체 $B$가 정의역인 부분구조라 하자. $k$를 $2k$로 보내는 함수는 $\mathfrak{M}$에서 $\mathfrak{K}$로의 동형사상이다. $A = \exists x_3\, (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2)$에서 $\mathfrak{M} \models A[0, 2]$이고 $\mathfrak{K} \not\models A[0, 2]$이다.

**(5)** (2)의 (i)과 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (6)의 (i)에 의해, 한 정의역이 원소를 $n$개 가지면 다른 정의역도 그렇다. $B \subseteq D$이고 둘이 모두 원소를 $n$개 가지므로 $B = D$이고([[finite-set]]), 부분구조와 매장의 (1)의 (ii)에 의해 $\mathfrak{K} = \mathfrak{M}[D] = \mathfrak{M}$이다.

**(6)** $\mathfrak{M}'_{h \circ e}$에서 $\mathfrak{a}_n$의 해석은 $h(e(n))$이고 $L$로의 축소는 $\mathfrak{M}'$이다. [[diagram-method|도표 방법]]의 (2)에 의해 $\mathfrak{M}'_{h \circ e} \models \operatorname{Th}(\mathfrak{M}_e)$인 것은 정확히, 모든 $n$에서 $e(n)$을 $h(e(n))$으로 보내는 초등 매장이 있을 때이다. $e$가 전사이므로 그런 함수는 $h$뿐이다. $\mathfrak{M}'_{h \circ e} \models \operatorname{Th}(\mathfrak{M}_e)$는 $\mathfrak{M}_e \equiv \mathfrak{M}'_{h \circ e}$와 같은 조건이다(이론과 초등 동치의 (2)).

**(7)** (i) 도표 방법의 (4)가 주는 가산 구조 $\mathfrak{B}$와 열 $\vec{b}$를 잡자. 도표 방법의 (2)에 의해, $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$인 $\mathfrak{M}$에서 $\mathfrak{B}|_L$로의 초등 매장 $h$가 있고 $h$는 매장이다. 부분구조와 매장의 (7)에 의해, $\mathfrak{M}$을 부분구조로 갖는 $L$-구조 $\mathfrak{M}^+$와 $\mathfrak{B}|_L$에서 $\mathfrak{M}^+$로의 동형사상 $g$로서 모든 $a \in D$에서 $g(h(a)) = a$인 것이 있다. $\mathfrak{M}^+$의 정의역은 $\mathfrak{B}$의 정의역과 전단사로 대응하므로 가산이다. $g \circ h$는 (2)의 (ii)와 (3)에 의해 초등 매장이고 포함 함수이므로, (1)에 의해 $\mathfrak{M}$은 $\mathfrak{M}^+$의 초등 부분구조이다. 또 $g(\mathfrak{a}_n^{\mathfrak{B}}) = g(h(e(n))) = e(n)$이므로 $g$는 $\mathfrak{B}$에서 $\mathfrak{a}_n$을 $e(n)$으로 해석한 $\mathfrak{M}^+$의 확장으로의 동형사상이다. $\vec{c} = g \circ \vec{b}$로 두면 원소를 넣은 논리식의 (9)의 (ii)에 의해 $\vec{c}$는 $\Phi$의 모든 원소를 만족시킨다.

(ii) $\Phi = \{\neg\, x_1 \doteq \mathfrak{a}_n : n \in \mathbb{N}\}$, $m = 1$로 두자. $\Phi$의 유한 부분집합에 나오는 $\mathfrak{a}_n$은 유한 개이므로, 무한집합 $D$에는 그것들이 가리키는 원소가 아닌 원소가 있고, 그 원소는 그 유한 부분집합의 모든 원소를 만족시킨다. (i)이 주는 $c$는 어느 $e(n)$과도 다르므로 $D$의 원소가 아니다.

**(8)** $M_0$-논리식은 $M$-논리식이고, 그 만족은 축소에서나 원래 구조에서나 같다(원소를 넣은 논리식의 (9)의 (i)).
:::

## 예시와 반례

:::counterexample[짝수의 순서]
(4)의 증명에 쓴 $\mathfrak{M} = (\mathbb{Z}_{\ge 0}, <)$와 짝수 전체의 부분구조 $\mathfrak{K}$에서, 문장은 하나도 다르지 않습니다. 다른 것은 $0$과 $2$를 넣은 논리식입니다. $\mathfrak{K}$에서 $2$는 $0$의 바로 다음 원소이고 $\mathfrak{M}$에서는 아닙니다. 부분구조를 $\{k : k \ge 1\}$로 바꾸어도 비슷한 일이 생깁니다. $1$은 부분구조의 최소 원소이지만 $\mathfrak{M}$의 최소 원소가 아닙니다.
:::

:::example[자연수의 순서를 초등 부분구조로 갖는 것]
$\mathfrak{M} = (\mathbb{Z}_{\ge 0}, <)$에 (7)의 (ii)를 쓰면, $\mathfrak{M}$을 초등 부분구조로 갖고 $\mathbb{Z}_{\ge 0}$ 밖의 원소 $c$가 있는 가산 전순서 $\mathfrak{M}^+$를 얻습니다. 정수 $k \ge 0$마다 "$x_1$의 바로 다음 원소가 $x_2$이다"가 $\langle k, k + 1 \rangle$에서 성립하므로 $\mathfrak{M}^+$에서도 $k$와 $k + 1$ 사이에는 원소가 없습니다. $0$은 $\mathfrak{M}^+$에서도 최소 원소입니다. 그래서 $c$는 모든 $k$보다 큽니다. 새 원소가 모두 옛 원소의 뒤에 놓입니다.
:::

:::counterexample[정수의 순서와 음이 아닌 정수의 순서]
$(\mathbb{Z}_{\ge 0}, <)$는 $(\mathbb{Z}, <)$의 부분구조이지만 초등 부분구조가 아닙니다. 문장 $\forall x_1 \exists x_2\, x_2 \mathrel{\dot{<}} x_1$이 큰 구조에서 참이고 작은 구조에서 거짓이므로 두 구조는 초등 동치도 아닙니다.
:::

## 확인 질문

:::check[초등 부분구조의 정의에서 $n = 0$인 경우만 요구하면 무엇이 되는가?]
$0$-논리식은 문장이므로 $\mathfrak{K} \equiv \mathfrak{M}$이라는 조건만 남습니다. 정의역이 $D$의 부분집합이면서 $\mathfrak{M}$과 초등 동치인 구조는 부분구조조차 아닐 수 있습니다. 예컨대 정의역이 $\{0, 1\}$인 $L_<$-구조 둘에서 하나는 $0 < 1$, 다른 하나는 $1 < 0$으로 해석하면 둘은 동형이므로 초등 동치이지만, 어느 쪽도 다른 쪽의 부분구조가 아닙니다.
:::

:::check[(3)에서 $h$와 $h' \circ h$가 초등 매장이면 $h'$도 초등 매장인가?]
그렇다고 할 수 없습니다. 두 가정은 $h'$에 대해 $h(D)$의 원소에서의 조건만 주고, $D' - h(D)$의 원소에 대해서는 아무 말도 하지 않기 때문입니다. 예컨대 위의 $\mathfrak{M}^+$를 $\mathfrak{M}'$과 $\mathfrak{M}''$으로 두고 $h$를 $\mathfrak{M} = (\mathbb{Z}_{\ge 0}, <)$의 포함 함수라 합시다. 모든 $k \in \mathbb{Z}_{\ge 0}$를 그대로 두고 나머지 원소를 모두 $0$으로 보내는 함수 $h'$에서 $h' \circ h = h$는 초등 매장이지만, $h'$은 단사가 아니므로 초등 매장이 아닙니다.
:::

:::check[(5)에서 두 정의역이 모두 무한하면 왜 결론을 낼 수 없는가?]
초등 동치는 무한한 정의역의 크기를 정하지 않고, 무한집합은 자신과 다른 부분집합을 같은 크기로 가질 수 있기 때문입니다. 실제로 (7)의 (ii)는 가산 무한인 모든 구조가 자신과 다른 구조의 초등 부분구조가 된다는 것입니다.
:::

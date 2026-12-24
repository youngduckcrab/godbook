---
title: 부분 동형사상
title_en: Partial isomorphism
aliases: [유한 부분 동형사상, 왔다 갔다 하기 조건, partial isomorphism, finite partial isomorphism, back-and-forth property]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 한 구조의 정의역의 일부에서만 정의되고 원자 논리식의 참을 양쪽으로 지키는 부분함수를 부분 동형사상이라 한다. 열 하나로 확인하는 방법, 제한과 역과 합성, 생성하는 부분구조 사이의 동형사상과의 관계를 증명하고, 부분 동형사상을 원소 하나씩 넓힐 수 있다는 왔다 갔다 하기 조건을 정한다.
requires: [quantifier-free-formulas-and-embeddings, substructure, formula-with-parameters, orders-and-graphs-as-structures, isomorphic-structures, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, extension-order-on-partial-functions, chain-and-initial-segment, family-of-sets, partial-order, order-preserving-map, inverse-function, image-and-preimage, function-composition, adding-or-removing-an-element, finite-set, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, 첫째 Definition 과 그 뒤의 문장, Definition defn:partialisom, Remark, content/model-theory/basics/partial-iso.tex:12–50, 102–107, 관계 I_n 의 정의, partial-iso.tex:143–158"
    checked: original
    note: "출처의 첫째 Definition(12–31행)은 부분 동형사상을 정의역이 유한한 부분함수로서 단사이고, 상수의 값이 정의역에 들면 상수의 값으로 보내고, 정의역의 원소에서 술어를 양쪽으로 지키고, 정의역의 원소 a_1, …, a_n 에서 p(f(a_1, …, a_n)) = f(p(a_1), …, p(a_n)) 인 것으로 정한다. 마지막 조건은 함수 값에서도 p 가 정의되어 있다고 읽히는 꼴이다. 33–34행은 빈 함수가 언제나 어떤 두 구조 사이의 부분 동형사상이라고 적는다. 이 항목은 원자 논리식을 양쪽으로 지킨다는 것으로 정하고 정의역이 무한해도 되게 한다. 항 기호가 없는 언어이면 (3)의 (i)에 의해 정의역이 유한한 것끼리는 출처의 정의와 같고, 상수가 있으면 (6)의 (i)처럼 빈 함수가 부분 동형사상이 아닐 수 있다. 102–107행의 Remark 는 함수 기호가 있을 때는 a_1, …, a_n 과 b_1, …, b_n 이 생성하는 부분구조 사이의 동형사상을 생각해야 한다고 적는데, 이 항목의 (7)이 그 관계이다. Definition defn:partialisom 은 앞으로(Forth)와 뒤로(Back)의 두 조건을 이 항목과 같은 꼴로 적고, 공집합이 아닌 그런 집합이 있을 때 두 구조가 partially isomorphic 이라 한다. 143–158행의 정의에서 I_0 은 길이가 같은 두 열이 같은 원자 논리식을 만족시킨다는 것이다. (1)의 (ii)의 오른쪽 조건과 같다."
  - ref: mathlib4-model-theory
    loc: "PartialEquiv, PartialEquiv.symm, FGEquiv, IsExtensionPair, isExtensionPair_iff_cod, PartialEquiv.lean:54–61, 74–78, 376–381, 425–431"
    checked: original
    note: "출처의 PartialEquiv 는 두 부분구조와 그 사이의 동형사상의 세 쌍이고, FGEquiv 는 정의역이 유한 생성인 것이다. (7)의 넓힌 사상 쪽을 정의로 삼은 것이다. IsExtensionPair 는 유한 생성인 모든 부분 동형사상을 원소 하나를 더 품게 넓힐 수 있다는 조건이고, 이 항목의 앞으로 조건을 그런 사상 전체의 집합에 쓴 것이다. isExtensionPair_iff_cod 는 역을 잡아 앞으로 조건을 뒤로 조건으로 바꾸는 것으로 (8)의 (i)에 대응한다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, 부분 동형사상의 판정, relational.tex:58–62, Random graphs 절, relational.tex:237–239; Types and morphisms 장, Morphisms 절, Definition defpreservaveritas, Remark rem_extension_homo, Remark rmk_characteristic, types.tex:515–558, 583–589"
    checked: original
    note: "출처는 순서의 언어에서 단사 k 가 부분 동형사상인 것은 M ⊨ a<b 와 N ⊨ ka<kb 가 서로 같을 때이고, 두 구조가 전순서이면 한 방향으로 충분하다고 적는다. (3)의 (ii)이다. 그래프의 언어에서의 판정은 (3)의 (iii)이다. types.tex:538–543 은 원자 논리식과 그 부정의 참을 지키는 부분함수를 partial embedding 또는 partial isomorphism 이라 하고, 정의역 전체에서 정의되면 매장, 거기에 전사이면 동형사상이라고 적는다. 이 항목의 정의와 (5)이다. Remark rem_extension_homo(545–558행)는 생성하는 부분구조 사이의 동형사상으로 넓어지고 그것이 하나뿐이라는 것으로 (7)이다. Remark rmk_characteristic(583–589행)는 빈 함수의 경우에 조건이 문장의 참만 말하게 되고, 그래도 뻔하지 않은 요구일 수 있다고 적는다. (6)의 (i)이다."
  - ref: cameron-random-graph
    loc: "1.1 Introduction, Fact 2 의 증명, p. 2"
    checked: original
    note: "출처는 그래프의 유한한 꼭짓점 집합에서 정의되고 유도 부분그래프의 동형사상인 함수를 꼭짓점 하나를 더 품게 넓힌다. (3)의 (iii)의 부분 동형사상과 앞으로 조건에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘, 항 기호, 관계 기호는 [[first-order-language|1차 언어]]의 것이고, 원자 $M$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, 옮긴 열 $h \circ \vec{a}$와 동형사상은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다. 양화사 없는 논리식은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이고, 매장과 부분집합이 생성하는 부분구조는 [[substructure|부분구조와 매장]]의 것이다. 부분함수, $\operatorname{Par}(X, Y)$, $\operatorname{dom} h$와 확장은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이고, 상 $h(E)$는 [[image-and-preimage|상과 역상]], 제한 $h|_E$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]], 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 아래에서 $M$은 어휘이고, $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$은 정의역이 차례로 $D$, $D'$, $D''$인 $M$-구조이며, $n$은 $0$ 이상인 정수이다. $h \in \operatorname{Par}(D, D')$이고 $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $\operatorname{dom} h$의 원소의 열이면 $h \circ \vec{a} = \langle h(a_1), \dots, h(a_n) \rangle$이다.

**부분 동형사상.** $h \in \operatorname{Par}(D, D')$이, 모든 $n \ge 0$과 $n$-논리식인 모든 원자 $M$-논리식 $A$와 $\operatorname{dom} h$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서
$$
\begin{gathered}
\mathfrak{M} \models A[\vec{a}] \text{인 것은 정확히} \\
\mathfrak{M}' \models A[h \circ \vec{a}] \text{일 때}
\end{gathered}
$$
이면 $h$를 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 **부분 동형사상**(partial isomorphism)이라 한다. $\operatorname{dom} h$가 유한집합이면 **유한 부분 동형사상**이라 한다.

**왔다 갔다 하기 조건.** $\mathcal{I}$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합이라 하자.

- $\mathcal{I}$가 **앞으로 조건**(forth property)을 만족한다는 것은, 모든 $h \in \mathcal{I}$와 $a \in D$에 대하여 $h$의 확장 $h' \in \mathcal{I}$로서 $a \in \operatorname{dom} h'$인 것이 있다는 것이다.
- $\mathcal{I}$가 **뒤로 조건**(back property)을 만족한다는 것은, 모든 $h \in \mathcal{I}$와 $b \in D'$에 대하여 $h$의 확장 $h' \in \mathcal{I}$로서 $b \in h'(\operatorname{dom} h')$인 것이 있다는 것이다.
- 둘을 모두 만족하면 $\mathcal{I}$가 **왔다 갔다 하기 조건**(back-and-forth property)을 만족한다고 한다.

다음이 성립한다.

1. (열 하나로 확인하기)
   - (i) $h \in \operatorname{Par}(D, D')$이고 $\operatorname{dom} h = \{a_1, \dots, a_n\}$이라 하자($a_1, \dots, a_n$에 되풀이가 있어도 되고, $n = 0$이면 $\operatorname{dom} h = \emptyset$이다). $\vec{a} = \langle a_1, \dots, a_n \rangle$으로 두면, $h$가 부분 동형사상인 것은 정확히 $\vec{a}$와 $h \circ \vec{a}$가 각각 $\mathfrak{M}$과 $\mathfrak{M}'$에서 같은 원자 $n$-논리식을 만족시킬 때이다.
   - (ii) $\vec{a}$가 $D$의, $\vec{b}$가 $D'$의 원소의 길이 $n$인 열이라 하자. $\{(a_1, b_1), \dots, (a_n, b_n)\}$이 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상인 것은 정확히 $\vec{a}$와 $\vec{b}$가 각각 $\mathfrak{M}$과 $\mathfrak{M}'$에서 같은 원자 $n$-논리식을 만족시킬 때이다.
2. (양화사 없는 논리식과 단사) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이면 $h$는 단사이고, 양화사 없는 모든 $n$-논리식 $A$와 $\operatorname{dom} h$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}]$일 때이다.
3. (항 기호가 없는 어휘) $M$에 항 기호가 없고 $h \in \operatorname{Par}(D, D')$이라 하자.
   - (i) $h$가 부분 동형사상인 것은 정확히, $h$가 단사이고 $M$의 모든 $k$자리 관계 기호 $R$과 $\operatorname{dom} h$의 원소의 길이 $k$인 모든 열 $w$에서 "$w \in R^{\mathfrak{M}}$인 것은 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때"가 성립할 때이다.
   - (ii) (순서) $\mathfrak{M}$과 $\mathfrak{M}'$이 전순서집합 $(D, \preceq)$와 $(D', \preceq')$를 $L_<$-구조로 본 것([[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]])이면, $h$가 부분 동형사상인 것은 정확히 $x \prec y$인 모든 $x, y \in \operatorname{dom} h$에서 $h(x) \prec' h(y)$일 때이다.
   - (iii) (그래프) $\mathfrak{M}$과 $\mathfrak{M}'$이 $T_{\mathrm{gr}}$의 모형이면, $h$가 부분 동형사상인 것은 정확히 $h$가 단사이고 모든 $u, v \in \operatorname{dom} h$에서 "$u$와 $v$가 $\mathfrak{M}$에서 인접하는 것은 정확히 $h(u)$와 $h(v)$가 $\mathfrak{M}'$에서 인접할 때"가 성립할 때이다.
4. (제한, 역, 합성, 합집합) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이라 하자((iv)에서는 $h \in \operatorname{Par}(D, D')$이기만 하면 된다).
   - (i) $E \subseteq \operatorname{dom} h$이면 $h|_E$는 부분 동형사상이다.
   - (ii) $h^{-1} = \{(b, a) : (a, b) \in h\}$는 $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 부분 동형사상이고 $\operatorname{dom} h^{-1} = h(\operatorname{dom} h)$이다.
   - (iii) $h'$이 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 부분 동형사상이고 $h(\operatorname{dom} h) \subseteq \operatorname{dom} h'$이면, $a$에 $h'(h(a))$를 대응시키는 $\operatorname{dom} h$ 위의 함수는 $\mathfrak{M}$에서 $\mathfrak{M}''$으로의 부분 동형사상이다.
   - (iv) $h$가 부분 동형사상인 것은 정확히 $\operatorname{dom} h$의 모든 유한 부분집합 $F$에서 $h|_F$가 부분 동형사상일 때이다.
   - (v) $\mathcal{C}$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상들의 공집합이 아닌 집합이고 $(\operatorname{Par}(D, D'), \subseteq)$의 [[chain-and-initial-segment|사슬]]이면, $\bigcup \mathcal{C}$는 부분 동형사상이다. 또 $\operatorname{dom} \bigcup \mathcal{C}$의 유한 부분집합 $F$마다 $F \subseteq \operatorname{dom} f$인 $f \in \mathcal{C}$가 있다.
5. (정의역 전체에서 정의된 것) $h \in \operatorname{Par}(D, D')$이고 $\operatorname{dom} h = D$라 하자. $h$가 부분 동형사상인 것은 정확히 $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장일 때이다. $h$가 부분 동형사상이고 $h(D) = D'$인 것은 정확히 $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상일 때이다.
6. (빈 부분함수)
   - (i) $\emptyset$이 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상인 것은 정확히 원자 $M$-논리식인 모든 $M$-문장 $A$에서 $\mathfrak{M} \models A$와 $\mathfrak{M}' \models A$가 서로 같을 때이다. $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이 하나라도 있으면 $\emptyset$도 부분 동형사상이다.
   - (ii) $M$에 $0$자리 항 기호가 없으면 $\emptyset$은 어떤 두 $M$-구조 사이에서도 부분 동형사상이다.
7. (생성하는 부분구조) $h \in \operatorname{Par}(D, D')$이고 $S = \operatorname{dom} h$가 유한집합이며, $S \ne \emptyset$이거나 $M$에 $0$자리 항 기호가 있다고 하자. $S$가 생성하는 $\mathfrak{M}$의 부분구조를 $\mathfrak{K}$, $h(S)$가 생성하는 $\mathfrak{M}'$의 부분구조를 $\mathfrak{K}'$이라 하면, $h$가 부분 동형사상인 것은 정확히 $\mathfrak{K}$에서 $\mathfrak{K}'$으로의 동형사상 $g$로서 $h \subseteq g$인 것이 있을 때이다. 그런 $g$는 많아야 하나이고, $g$도 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이다.
8. (왔다 갔다 하기 조건을 다루기) $\mathcal{I}$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합이라 하자.
   - (i) $\mathcal{I}$가 앞으로 조건을 만족하는 것은 정확히 $\{h^{-1} : h \in \mathcal{I}\}$가 $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 유한 부분 동형사상들의 집합으로서 뒤로 조건을 만족할 때이고, "앞으로"와 "뒤로"를 맞바꾼 문장도 성립한다.
   - (ii) $\mathcal{J} = \{h|_E : h \in \mathcal{I},\ E \subseteq \operatorname{dom} h\}$로 두자. $\mathcal{I}$가 앞으로 조건을 만족하면 $\mathcal{J}$도 그러하고, 모든 $h \in \mathcal{J}$와 $a \in D$에 대하여 $h \cup \{(a, b)\} \in \mathcal{J}$인 $b \in D'$이 있다. $\mathcal{I}$가 뒤로 조건을 만족하면 $\mathcal{J}$도 그러하고, 모든 $h \in \mathcal{J}$와 $b \in D'$에 대하여 $h \cup \{(a, b)\} \in \mathcal{J}$인 $a \in D$가 있다.
:::

:::english
Let $M$ be a vocabulary, let $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$ be $M$-structures with domains $D$, $D'$, $D''$, and let $n \ge 0$ be an integer. $\operatorname{Par}(D, D')$ is the set of partial functions from $D$ to $D'$. If $h \in \operatorname{Par}(D, D')$ and $\vec{a} = \langle a_1, \dots, a_n \rangle$ is a sequence in $\operatorname{dom} h$, then $h \circ \vec{a} = \langle h(a_1), \dots, h(a_n) \rangle$.

**Partial isomorphisms.** $h \in \operatorname{Par}(D, D')$ is a **partial isomorphism** from $\mathfrak{M}$ to $\mathfrak{M}'$ if for all $n \ge 0$, all atomic $M$-formulas $A$ that are $n$-formulas and all sequences $\vec{a}$ of length $n$ in $\operatorname{dom} h$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$. It is a **finite partial isomorphism** if $\operatorname{dom} h$ is finite.

**The back-and-forth property.** Let $\mathcal{I}$ be a set of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$.

- $\mathcal{I}$ has the **forth property** if for all $h \in \mathcal{I}$ and $a \in D$ there is an extension $h' \in \mathcal{I}$ of $h$ with $a \in \operatorname{dom} h'$.
- $\mathcal{I}$ has the **back property** if for all $h \in \mathcal{I}$ and $b \in D'$ there is an extension $h' \in \mathcal{I}$ of $h$ with $b \in h'(\operatorname{dom} h')$.
- If it has both, $\mathcal{I}$ has the **back-and-forth property**.

The following hold.

1. (One sequence suffices)
   - (i) Let $h \in \operatorname{Par}(D, D')$ and $\operatorname{dom} h = \{a_1, \dots, a_n\}$ (repetitions are allowed, and $\operatorname{dom} h = \emptyset$ if $n = 0$). With $\vec{a} = \langle a_1, \dots, a_n \rangle$, $h$ is a partial isomorphism if and only if $\vec{a}$ in $\mathfrak{M}$ and $h \circ \vec{a}$ in $\mathfrak{M}'$ satisfy the same atomic $n$-formulas.
   - (ii) Let $\vec{a}$ and $\vec{b}$ be sequences of length $n$ in $D$ and $D'$. Then $\{(a_1, b_1), \dots, (a_n, b_n)\}$ is a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$ if and only if $\vec{a}$ in $\mathfrak{M}$ and $\vec{b}$ in $\mathfrak{M}'$ satisfy the same atomic $n$-formulas.
2. (Quantifier-free formulas and injectivity) If $h$ is a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$, then $h$ is injective, and for every quantifier-free $n$-formula $A$ and every sequence $\vec{a}$ of length $n$ in $\operatorname{dom} h$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$.
3. (Vocabularies without term symbols) Let $M$ have no term symbols and let $h \in \operatorname{Par}(D, D')$.
   - (i) $h$ is a partial isomorphism if and only if $h$ is injective and, for every $k$-ary relation symbol $R$ of $M$ and every sequence $w$ of length $k$ in $\operatorname{dom} h$, $w \in R^{\mathfrak{M}}$ if and only if $h \circ w \in R^{\mathfrak{M}'}$.
   - (ii) (Orders) If $\mathfrak{M}$ and $\mathfrak{M}'$ are totally ordered sets $(D, \preceq)$ and $(D', \preceq')$ viewed as $L_<$-structures, then $h$ is a partial isomorphism if and only if $h(x) \prec' h(y)$ for all $x, y \in \operatorname{dom} h$ with $x \prec y$.
   - (iii) (Graphs) If $\mathfrak{M}$ and $\mathfrak{M}'$ are models of $T_{\mathrm{gr}}$, then $h$ is a partial isomorphism if and only if $h$ is injective and, for all $u, v \in \operatorname{dom} h$, $u$ and $v$ are adjacent in $\mathfrak{M}$ if and only if $h(u)$ and $h(v)$ are adjacent in $\mathfrak{M}'$.
4. (Restrictions, inverses, composites, unions) Let $h$ be a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$ (in (iv) it is enough that $h \in \operatorname{Par}(D, D')$).
   - (i) If $E \subseteq \operatorname{dom} h$, then $h|_E$ is a partial isomorphism.
   - (ii) $h^{-1} = \{(b, a) : (a, b) \in h\}$ is a partial isomorphism from $\mathfrak{M}'$ to $\mathfrak{M}$, and $\operatorname{dom} h^{-1} = h(\operatorname{dom} h)$.
   - (iii) If $h'$ is a partial isomorphism from $\mathfrak{M}'$ to $\mathfrak{M}''$ and $h(\operatorname{dom} h) \subseteq \operatorname{dom} h'$, then the function on $\operatorname{dom} h$ taking $a$ to $h'(h(a))$ is a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}''$.
   - (iv) $h$ is a partial isomorphism if and only if $h|_F$ is one for every finite subset $F$ of $\operatorname{dom} h$.
   - (v) If $\mathcal{C}$ is a nonempty set of partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$ that is a chain in $(\operatorname{Par}(D, D'), \subseteq)$, then $\bigcup \mathcal{C}$ is a partial isomorphism. Moreover, for every finite subset $F$ of $\operatorname{dom} \bigcup \mathcal{C}$ there is $f \in \mathcal{C}$ with $F \subseteq \operatorname{dom} f$.
5. (Those defined on the whole domain) Let $h \in \operatorname{Par}(D, D')$ and $\operatorname{dom} h = D$. Then $h$ is a partial isomorphism if and only if $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$. It is a partial isomorphism with $h(D) = D'$ if and only if $h$ is an isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$.
6. (The empty partial function)
   - (i) $\emptyset$ is a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$ if and only if for every $M$-sentence $A$ that is an atomic $M$-formula, $\mathfrak{M} \models A$ and $\mathfrak{M}' \models A$ are equivalent. If there is any partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$, then $\emptyset$ is one.
   - (ii) If $M$ has no $0$-ary term symbols, then $\emptyset$ is a partial isomorphism between any two $M$-structures.
7. (Generated substructures) Let $h \in \operatorname{Par}(D, D')$ with $S = \operatorname{dom} h$ finite, and suppose that $S \ne \emptyset$ or $M$ has a $0$-ary term symbol. Let $\mathfrak{K}$ be the substructure of $\mathfrak{M}$ generated by $S$ and $\mathfrak{K}'$ the substructure of $\mathfrak{M}'$ generated by $h(S)$. Then $h$ is a partial isomorphism if and only if there is an isomorphism $g$ from $\mathfrak{K}$ to $\mathfrak{K}'$ with $h \subseteq g$. There is at most one such $g$, and $g$ is itself a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$.
8. (Handling the back-and-forth property) Let $\mathcal{I}$ be a set of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$.
   - (i) $\mathcal{I}$ has the forth property if and only if $\{h^{-1} : h \in \mathcal{I}\}$, as a set of finite partial isomorphisms from $\mathfrak{M}'$ to $\mathfrak{M}$, has the back property; the statement with "forth" and "back" interchanged also holds.
   - (ii) Let $\mathcal{J} = \{h|_E : h \in \mathcal{I},\ E \subseteq \operatorname{dom} h\}$. If $\mathcal{I}$ has the forth property, so does $\mathcal{J}$, and for all $h \in \mathcal{J}$ and $a \in D$ there is $b \in D'$ with $h \cup \{(a, b)\} \in \mathcal{J}$. If $\mathcal{I}$ has the back property, so does $\mathcal{J}$, and for all $h \in \mathcal{J}$ and $b \in D'$ there is $a \in D$ with $h \cup \{(a, b)\} \in \mathcal{J}$.
:::

## 직관

동형사상을 만들려면 정의역의 모든 원소를 어디로 보낼지 정해야 합니다. 한꺼번에 정하기 어려우면 원소 몇 개만 먼저 보내 봅니다. 부분 동형사상은 지금까지 보낸 원소들에 관한 한 두 구조가 구별되지 않는다는 뜻입니다. "구별되지 않는다"는 말은 원자 논리식으로 잽니다.

항 기호가 없으면 확인할 것이 눈에 보이는 것뿐입니다. 순서에서는 앞뒤 관계를, 그래프에서는 인접한지를 지키면 됩니다. 항 기호가 있으면 다릅니다. 원소 $a$를 보내면 $f(a)$, $f(f(a))$를 어디로 보내야 하는지도 함께 정해집니다. $f(a)$가 아직 정의역에 없더라도 그렇습니다. (7)은 부분 동형사상이 생성하는 부분구조 사이의 동형사상을 이미 정하고 있다는 말입니다.

왔다 갔다 하기 조건은 사상 하나가 아니라 사상들의 집합에 관한 조건입니다. 집합 안의 어느 사상에서 출발하더라도, 왼쪽 원소를 하나 내밀든 오른쪽 원소를 하나 내밀든 그 원소의 짝을 찾아 집합 안에서 넓힐 수 있다는 것입니다. 넓힌 뒤에도 같은 집합 안에 있으므로 이 일을 몇 번이고 되풀이할 수 있습니다.

## 성질의 증명

:::proof
**(1)** (i) $h$가 부분 동형사상이면 정의를 열 $\vec{a}$에 쓰면 된다. 거꾸로 $\vec{a}$와 $h \circ \vec{a}$가 같은 원자 $n$-논리식을 만족시킨다고 하자. $m \ge 0$이고 $A$가 원자 $M$-논리식인 $m$-논리식이며 $w = \langle w_1, \dots, w_m \rangle$이 $\operatorname{dom} h$의 원소의 열이라 하자. $1 \le j \le m$마다 $a_i = w_j$인 가장 작은 $i \in \{1, \dots, n\}$을 $\sigma(j)$로 두면([[well-ordering-principle|정렬 원리]]) 함수 $\sigma : \{1, \dots, m\} \to \{1, \dots, n\}$이 정해진다($n = 0$이면 $\operatorname{dom} h = \emptyset$이므로 $m = 0$이고 $\sigma = \emptyset$이다). [[formula-with-parameters|원소를 넣은 논리식]]의 (6)의 (ii)와 (iii)에 의해 $A_\sigma$는 원자 $M$-논리식인 $n$-논리식이고, $\mathfrak{M} \models A_\sigma[\vec{a}]$인 것은 정확히 $\mathfrak{M} \models A[a_{\sigma(1)}, \dots, a_{\sigma(m)}]$, 곧 $\mathfrak{M} \models A[w]$일 때이다. 마찬가지로 $\mathfrak{M}' \models A_\sigma[h \circ \vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ w]$일 때이다. $A_\sigma$에 가정을 쓰면 $\mathfrak{M} \models A[w]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ w]$일 때이다.

(ii) $h = \{(a_1, b_1), \dots, (a_n, b_n)\}$으로 두자. $h$가 부분 동형사상이면 부분함수이므로 $h \circ \vec{a} = \vec{b}$이고, 정의에 의해 두 열은 같은 원자 $n$-논리식을 만족시킨다. 거꾸로 두 열이 같은 원자 $n$-논리식을 만족시킨다고 하자. $a_i = a_j$이면 $x_i \doteq x_j$가 $\vec{a}$에서 성립하므로 $\vec{b}$에서도 성립하고 $b_i = b_j$이다. [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 (1)에 의해 $h \in \operatorname{Par}(D, D')$이고 $\operatorname{dom} h = \{a_1, \dots, a_n\}$, $h \circ \vec{a} = \vec{b}$이므로 (i)에서 나온다.

**(2)** $x, y \in \operatorname{dom} h$이고 $h(x) = h(y)$이면 $\mathfrak{M}' \models (x_1 \doteq x_2)[h(x), h(y)]$이므로 $\mathfrak{M} \models (x_1 \doteq x_2)[x, y]$, 곧 $x = y$이다. 둘째 주장은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (5)의 (가)에서 (나)로 가는 것을 $\vec{a}$와 $h \circ \vec{a}$에 쓴 것이다.

**(3)** (i) $M$에 항 기호가 없으므로 [[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 $M$-항은 변수 하나로 된 것뿐이다. 그래서 $n$-논리식인 원자 $M$-논리식은 $\bot$이거나, $1$ 이상 $n$ 이하인 번호들에 대한 $x_i \doteq x_j$이거나 $R x_{i_1} \dots x_{i_k}$이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)에 의해 $\bot$은 어디에서도 성립하지 않고, $x_i \doteq x_j$가 $\vec{a}$에서 성립하는 것은 $a_i = a_j$일 때이며, $R x_{i_1} \dots x_{i_k}$가 $\vec{a}$에서 성립하는 것은 $\langle a_{i_1}, \dots, a_{i_k} \rangle \in R^{\mathfrak{M}}$일 때이다. $h$가 단사이면 $a_i = a_j$인 것은 정확히 $h(a_i) = h(a_j)$일 때이므로, 적은 조건에서 $h$가 부분 동형사상임이 나온다. 거꾸로 $h$가 부분 동형사상이면 (2)에 의해 단사이고, $R x_1 \dots x_k$에 정의를 쓰면 관계 기호에 관한 조건이 나온다.

(ii) $L_<$의 관계 기호는 $\dot{<}$ 하나이고 그 해석은 $\prec$와 $\prec'$이 주는 것이다. $h$가 부분 동형사상이면 (i)에 의해 조건이 성립한다. 거꾸로 조건이 성립한다고 하자. $\preceq$를 $\operatorname{dom} h$로 제한한 순서는 [[partial-order|부분순서와 전순서]]의 (4)에 의해 전순서이고 $h$는 그것에서 $(D', \preceq')$로의 엄격하게 순서를 지키는 함수이다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (1)의 (iii)에 의해 $h$는 단사이고 $x \prec y$인 것은 정확히 $h(x) \prec' h(y)$일 때이므로 (i)에서 나온다. (iii)은 (i)을 $\tilde{R}$에 쓴 것이다.

**(4)** (i) $\operatorname{dom} h|_E = E$의 원소의 열은 $\operatorname{dom} h$의 원소의 열이다.

(ii) (2)에 의해 $h$는 $\operatorname{dom} h$에서 $h(\operatorname{dom} h)$로의 전단사이므로 $h^{-1}$은 정의역이 $h(\operatorname{dom} h)$인 부분함수이다([[inverse-function|역관계와 역함수]]). $\vec{b}$가 $h(\operatorname{dom} h)$의 원소의 열이면 $\vec{a} = h^{-1} \circ \vec{b}$는 $\operatorname{dom} h$의 원소의 열이고 $h \circ \vec{a} = \vec{b}$이므로 $h$에 대한 조건이 그대로 $h^{-1}$에 대한 조건이다.

(iii) $\operatorname{dom} h$의 원소의 열 $\vec{a}$에서 $h$에 대한 조건을, 이어서 $\operatorname{dom} h'$의 원소의 열 $h \circ \vec{a}$에서 $h'$에 대한 조건을 쓴다.

(iv) 한 방향은 (i)이다. 거꾸로 $\vec{a}$가 $\operatorname{dom} h$의 원소의 길이 $n$인 열이면 $F = \{a_1, \dots, a_n\}$은 유한집합이고 $h \circ \vec{a} = h|_F \circ \vec{a}$이므로 $h|_F$에 대한 조건을 쓰면 된다.

(v) 부분함수의 확장 순서의 (6)에 의해 $\bigcup \mathcal{C} \in \operatorname{Par}(D, D')$이고 그 정의역은 $\bigcup \{\operatorname{dom} f : f \in \mathcal{C}\}$이며 $f \in \mathcal{C}$이면 $f \subseteq \bigcup \mathcal{C}$이다. 둘째 주장을 $F$의 원소의 개수에 대한 귀납법([[mathematical-induction|수학적 귀납법]])으로 보인다. $F = \emptyset$이면 $\mathcal{C}$의 아무 원소나 된다. $F = F_0 \cup \{x\}$이고 $F_0 \subseteq \operatorname{dom} f$인 $f \in \mathcal{C}$가 있다고 하자. $x \in \operatorname{dom} g$인 $g \in \mathcal{C}$가 있고, $\mathcal{C}$가 사슬이므로 $f \subseteq g$이거나 $g \subseteq f$이다. 앞의 경우 $F \subseteq \operatorname{dom} g$, 뒤의 경우 $F \subseteq \operatorname{dom} f$이다. 이제 유한집합 $F \subseteq \operatorname{dom} \bigcup \mathcal{C}$마다 $F \subseteq \operatorname{dom} f$인 $f \in \mathcal{C}$에서 $(\bigcup \mathcal{C})|_F = f|_F$이고 이것은 (i)에 의해 부분 동형사상이므로, (iv)에 의해 $\bigcup \mathcal{C}$는 부분 동형사상이다.

**(5)** $\operatorname{dom} h = D$이면 $h$는 $D$에서 $D'$으로의 함수이다. $h$가 부분 동형사상이면 양화사 없는 논리식과 매장의 (3)에 의해 매장이고, 매장이면 같은 항목의 (2)를 원자 논리식에 써서 부분 동형사상이다. 동형사상은 정확히 전사인 매장이므로([[substructure|부분구조와 매장]]의 (2)의 (ii)) 둘째 문장이 나온다.

**(6)** (i) $\emptyset$에 (1)의 (i)을 $n = 0$으로 쓴다. $0$-논리식은 문장이고, 문장 $A$에서 $\mathfrak{M} \models A[\varepsilon]$인 것은 정확히 $\mathfrak{M} \models A$일 때이다(원소를 넣은 논리식의 (4)의 (i)). 둘째 문장은 (4)의 (i)을 $E = \emptyset$에 쓴 것이다. (ii) $M$에 $0$자리 항 기호가 없으면 $\emptyset$이 닫힌 항을 만드는 규칙에 대해 닫혀 있으므로 항과 1차 논리식의 (5)에 의해 닫힌 $M$-항이 없다. $M$의 관계 기호의 자리수는 $1$ 이상이므로 원자 $M$-논리식인 문장은 $\bot$뿐이고, $\bot$은 어느 구조에서도 참이 아니다.

**(7)** $S = \{a_1, \dots, a_n\}$이 되게 $\vec{a}$를 잡고 $\vec{b} = h \circ \vec{a}$로 두자($S = \emptyset$이면 $n = 0$이다). (1)의 (i)에 의해 $h$가 부분 동형사상인 것은 정확히 $\vec{a}$와 $\vec{b}$가 같은 원자 $n$-논리식을 만족시킬 때이다. 양화사 없는 논리식과 매장의 (5)에 의해 이것은 $\mathfrak{K}$에서 $\mathfrak{K}'$으로의 동형사상 $g$로서 $g(a_i) = b_i$ ($1 \le i \le n$), 곧 $h \subseteq g$인 것이 있다는 것과 같고, 그런 $g$는 하나뿐이다. $\vec{c}$가 $\mathfrak{K}$의 정의역의 원소의 열이고 $A$가 원자 논리식이면, 양화사 없는 논리식과 매장의 (2)에 의해 $\mathfrak{M} \models A[\vec{c}]$인 것은 $\mathfrak{K} \models A[\vec{c}]$일 때이고, 원소를 넣은 논리식의 (9)의 (ii)에 의해 $\mathfrak{K}' \models A[g \circ \vec{c}]$일 때이며, 다시 양화사 없는 논리식과 매장의 (2)에 의해 $\mathfrak{M}' \models A[g \circ \vec{c}]$일 때이다. 그래서 $g$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이다.

**(8)** (i) (4)의 (ii)에 의해 $h^{-1}$들은 유한 부분 동형사상이고, $h \subseteq h'$인 것은 정확히 $h^{-1} \subseteq (h')^{-1}$일 때이며 $\operatorname{dom} h' = (h')^{-1}(\operatorname{dom} (h')^{-1})$이다. 두 조건을 이 말로 바꾸어 적으면 서로 같다. 맞바꾼 문장은 $(h^{-1})^{-1} = h$에서 나온다.

(ii) (4)의 (i)에 의해 $\mathcal{J}$의 원소는 유한 부분 동형사상이다. $h \in \mathcal{J}$라 하고 $f \in \mathcal{I}$, $E \subseteq \operatorname{dom} f$로 $h = f|_E$라 하자. $\mathcal{I}$가 앞으로 조건을 만족하고 $a \in D$이면 $f \subseteq f'$이고 $a \in \operatorname{dom} f'$인 $f' \in \mathcal{I}$가 있다. $b = f'(a)$로 두면 $h \cup \{(a, b)\} = f'|_{E \cup \{a\}} \in \mathcal{J}$이다. $\mathcal{I}$가 뒤로 조건을 만족하고 $b \in D'$이면 $f \subseteq f'$이고 $f'(a) = b$인 $f' \in \mathcal{I}$와 $a \in \operatorname{dom} f'$이 있고, 같은 식으로 $h \cup \{(a, b)\} \in \mathcal{J}$이다. 두 경우 모두 $h \cup \{(a, b)\}$가 $\mathcal{J}$의 조건이 요구하는 확장이다.
:::

## 예시와 반례

:::example[자연수의 순서 사이의 부분 동형사상]
$(\mathbb{N}, \le)$를 $L_<$-구조로 보면 (3)의 (ii)에 의해 $\{(1, 3), (2, 5)\}$는 $\mathfrak{M} = (\mathbb{N}, <)$에서 자신으로의 부분 동형사상입니다. $1 < 2$이고 $3 < 5$이기 때문입니다. $\{(1, 5), (2, 3)\}$은 $1 < 2$인데 $5 < 3$이 아니므로 부분 동형사상이 아닙니다. $\{(1, 3), (2, 3)\}$은 단사가 아니므로 부분 동형사상이 아닙니다.
:::

:::counterexample[자연수의 순서에서 유한 부분 동형사상 전체의 집합과 앞으로 조건]
$(\mathbb{N}, \le)$를 $L_<$-구조로 보고 $\mathcal{I}$를 자신으로의 유한 부분 동형사상 전체의 집합이라 합시다. $h = \{(2, 1)\}$은 $\mathcal{I}$의 원소입니다. $a = 1$로 $h$를 넓히려면 $1 < 2$이므로 $1$을 $1$보다 작은 자연수로 보내야 하는데 그런 자연수는 없습니다. 그래서 $\mathcal{I}$는 앞으로 조건을 만족하지 않습니다. $\mathcal{I}$를 항등함수의 유한 제한 전체로 줄이면 왔다 갔다 하기 조건을 만족합니다.
:::

:::counterexample[정의역 안에서는 함수 기호의 값이 보이지 않지만 부분 동형사상이 아닌 것]
어휘가 한 자리 함수 기호 $\dot{s}$ 하나이고 $\mathfrak{M}$의 정의역이 $\mathbb{Z}$, $\dot{s}^{\mathfrak{M}}(m) = m + 1$이라 합시다. $h = \{(0, 0), (2, 3)\}$의 정의역에는 $0 + 1$도 $2 + 1$도 들어 있지 않습니다. 그런데 $\dot{s}\dot{s} x_1 \doteq x_2$는 열 $\langle 0, 2 \rangle$에서 성립하고 $\langle 0, 3 \rangle$에서 성립하지 않으므로 $h$는 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 부분 동형사상이 아닙니다. $\{(0, 5)\}$는 부분 동형사상이고, $0$이 생성하는 부분구조의 정의역 $\{m \in \mathbb{Z} : m \ge 0\}$에서 $m$을 $m + 5$로 보내는 사상이 (7)의 $g$입니다.
:::

## 확인 질문

:::check[산술의 표준 모형과, 정의역이 $\{0\}$인 $L_A$-구조 사이에 부분 동형사상이 있는가?]
없습니다. 정의역이 $\{0\}$인 구조에서는 $\dot{s}\dot{0} \doteq \dot{0}$이 참이고, [[structure-for-a-language|L-구조]]의 (4)의 산술의 표준 모형에서는 $0 + 1 \ne 0$이므로 거짓입니다. 이 문장은 원자 논리식이므로 (6)의 (i)에 의해 $\emptyset$도 부분 동형사상이 아니고, 따라서 부분 동형사상이 하나도 없습니다.
:::

:::check[부분 동형사상들의 집합이 공집합이면 왔다 갔다 하기 조건은 어떻게 되는가?]
$\mathcal{I} = \emptyset$은 왔다 갔다 하기 조건을 만족합니다. 조건이 모두 "모든 $h \in \mathcal{I}$에 대하여"로 시작하기 때문입니다. 그래서 두 구조에 대해 무엇인가를 끌어내려면 $\mathcal{I}$에 원소가 있다는 것을 따로 밝혀야 합니다. 예컨대 원소의 개수가 다른 유한한 두 구조 사이에서도 $\emptyset$은 이 조건을 만족합니다.
:::

:::check[(4)의 (v)에서 $\mathcal{C} \ne \emptyset$이라는 가정은 왜 필요한가?]
$\mathcal{C} = \emptyset$이면 $\bigcup \mathcal{C} = \emptyset$이고, (6)의 (i)에서 보듯 $\emptyset$은 부분 동형사상이 아닐 수 있습니다. $F = \emptyset$을 품는 $f \in \mathcal{C}$도 없습니다.
:::

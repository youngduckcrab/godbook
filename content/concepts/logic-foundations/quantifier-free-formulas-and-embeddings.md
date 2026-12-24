---
title: 양화사 없는 논리식과 매장
title_en: Quantifier-free formulas and embeddings
aliases: [양화사 없는 논리식, 매장과 원자 논리식, quantifier-free formula, preservation under embeddings]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 양화사가 나오지 않는 논리식의 참은 부분구조와 큰 구조에서 같고, 원자 논리식을 지키는 함수는 매장이다. 존재 양화사를 앞에 붙인 것은 큰 구조로, 전칭 양화사를 앞에 붙인 것은 부분구조로 옮겨 간다. 두 열이 같은 원자 논리식을 만족하면 두 열이 생성하는 부분구조가 동형임을 증명한다.
requires: [substructure, formula-with-parameters, first-order-language, term-and-first-order-formula, free-variables-and-sentences, string-of-symbols, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, isomorphic-structures, function-composition, injective-surjective-bijective, mathematical-induction, orders-and-graphs-as-structures]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Embeddings and isomorphisms 절, 매장과 양화사 없는 논리식, elementarity.tex:650–667, 존재 논리식의 연습문제 dlorlkurb, elementarity.tex:754–762; Types and morphisms 장, Morphisms 절, Remark rem_extension_homo, Proposition presesis, Proposition presuniv, types.tex:538–558, 617–641"
    checked: original
    note: "출처 658–660행은 매장 h 와 양화사 없는 φ 에서 M ⊨ φ(a) 와 N ⊨ φ(ha) 가 같다는 것을 항의 값(656행)과 원자 논리식(652행)에서 귀납으로 얻고, 667행은 이것을 'the truth of quantifier-free formulas is preserved under sub- and superstructure' 라고 적는다. 이 항목의 (2)와 같은 길이다. 연습문제 dlorlkurb 는 존재 논리식이 매장을 따라 위로 간다는 것이고((4)의 (ii)), 이 항목은 증명을 싣는다. Proposition presesis 와 presuniv 는 정해진 논리식의 집합을 지키는 함수가 앞에 존재 양화사, 전칭 양화사를 붙인 것도 지키는 조건을 말한다. Remark rem_extension_homo 는 원자 논리식을 양쪽으로 지키는 부분함수가 생성하는 부분구조 사이의 동형사상으로 하나뿐인 방식으로 넓어지고 그 값이 k(t(a)) = t(ha) 라고 적는다. 이 항목의 (5)는 유한 개의 원소의 열에 대한 그 진술이고, 값이 잘 정해진다는 것까지 증명한다. types.tex:538–541 은 원자 논리식과 그 부정을 지키는 함수를 partial embedding 이라 하고, 정의역 전체에서 정의된 것은 매장이라고 적는다. (3)과 같은 내용이다."
  - ref: mathlib4-model-theory
    loc: "IsQF, IsUniversal, IsExistential, IsQF.realize_embedding, IsUniversal.realize_embedding, IsExistential.realize_embedding, Theory.IsUniversal.models_of_embedding, Substructure.models_of_isUniversal, Complexity.lean:68–73, 327–343, 373–406, 412–426; linearOrderTheory 의 IsUniversal 과 부분구조의 예, Order.lean:160–168"
    checked: original
    note: "출처의 IsQF 는 양화사 없는 논리식을 ⊥, 원자 논리식, 함의로 만드는 귀납적 정의이다(출처에서는 다른 연결사가 함의와 ⊥ 로 정의된다). IsQF.realize_embedding 이 (2), IsExistential.realize_embedding 과 IsUniversal.realize_embedding 이 (4)의 (ii), (iii)에 대응한다. Theory.IsUniversal.models_of_embedding 과 Substructure.models_of_isUniversal 은 앞에 전칭 양화사만 붙은 문장으로 이루어진 이론의 모형은 부분구조로 내려간다는 것이다((4)의 (iv)). Order.lean:164–168 은 전순서의 이론이 그런 이론이어서 부분구조도 그 모형이라는 것을 적는다. 예시 '부분구조로 내려가는 이론'과 같은 대상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘와 매개 상수는 [[first-order-language|1차 언어]]의 것이고, $M$-항, 원자 $M$-논리식, $M$-논리식, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, "나온다"와 이어 붙이기 $\frown$는 [[string-of-symbols|기호열]]의 것이다. 구조와 해석은 [[structure-for-a-language|L-구조]]의 것이고, 할당과 $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 유한 연언과 선언, 변수 바꾸기 $A_{\tau, m}$과 $A_\sigma$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이다. 옮긴 열 $h \circ \vec{a} = \langle h(a_1), \dots, h(a_n) \rangle$과 동형사상은 [[isomorphic-structures|구조의 동형]]의 것이고, 부분구조, 매장, 열이 생성하는 부분구조, $n$-항과 $t^{\mathfrak{M}}[\vec{a}]$는 [[substructure|부분구조와 매장]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M} = (D, I)$와 $\mathfrak{M}' = (D', I')$은 $M$-구조, $n$, $m$은 $0$ 이상인 정수이고 $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다.

**양화사 없는 논리식.** $\forall$과 $\exists$가 나오지 않는 $M$-논리식을 **양화사 없는 논리식**(quantifier-free formula)이라 한다.

**양화사를 앞에 붙이기.** $M$-논리식 $B$에 대하여 기호열 $\langle Q, x_{n+1} \rangle \frown \cdots \frown \langle Q, x_{n+m} \rangle \frown B$를 $Q x_{n+1} \cdots Q x_{n+m} B$로 쓴다. $m = 0$이면 이것은 $B$이다. $n = 0$이면 원소를 넣은 논리식의 닫기 $Q x_1 \cdots Q x_m B$와 같은 기호열이다.

다음이 성립한다.

1. (양화사 없는 논리식의 귀납) 원자 $M$-논리식은 양화사 없는 논리식이다. $\neg A$가 양화사 없는 논리식인 것은 정확히 $A$가 그러할 때이고, $(A \ast B)$가 그러한 것은 정확히 $A$와 $B$가 모두 그러할 때이며, $Q x A$는 양화사 없는 논리식이 아니다. 그래서 어떤 성질이 모든 원자 $M$-논리식에서 성립하고, $A$, $B$에서 성립하면 $\neg A$와 $(A \ast B)$에서도 성립하면(모든 $\ast$에서), 모든 양화사 없는 $M$-논리식에서 성립한다. 양화사 없는 논리식들의 유한 연언과 유한 선언, 양화사 없는 $A$의 $A_{\tau, m}$과 $A_\sigma$는 양화사 없는 논리식이다.
2. (매장은 지킨다) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이고 $A$가 양화사 없는 $M$-논리식이면, $D$ 위의 모든 할당 $s$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ s]$일 때이다. $A$가 $n$-논리식이면, $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}]$일 때이다. 특히 $\mathfrak{K}$가 $\mathfrak{M}$의 부분구조이고 $\vec{a}$가 $\mathfrak{K}$의 정의역의 원소의 열이면 $\mathfrak{K} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M} \models A[\vec{a}]$일 때이다.
3. (원자 논리식을 지키면 매장이다) $h : D \to D'$이 함수이고, 모든 $n$과, 원자 $M$-논리식인 모든 $n$-논리식 $A$와, $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$인 것이 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}]$일 때이면, $h$는 매장이다. 다음 세 꼴의 $A$에서만 이것을 알아도 된다.
   - $x_1 \doteq x_2$
   - $M$의 $k$자리 관계 기호 $R$의 $R x_1 \dots x_k$
   - $M$의 $k$자리 항 기호 $f$의 $f x_1 \dots x_k \doteq x_{k+1}$
4. (위로 가는 것과 아래로 가는 것) $B$가 $(n + m)$-논리식이라 하자.
   - (i) $Q x_{n+1} \cdots Q x_{n+m} B$는 $n$-논리식이다. $D$의 원소의 길이 $n$인 열 $\vec{a}$에서 $\mathfrak{M} \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[\vec{a}]$인 것은 정확히 $D$의 원소의 길이 $m$인 어떤 열 $\vec{b}$에서 $\mathfrak{M} \models B[\vec{a}, \vec{b}]$일 때이고, $\mathfrak{M} \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]$인 것은 정확히 그런 모든 $\vec{b}$에서 $\mathfrak{M} \models B[\vec{a}, \vec{b}]$일 때이다.

   아래 (ii)–(iv)에서 $B$는 양화사 없는 논리식이고 $h$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장이다.
   - (ii) $\mathfrak{M} \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[\vec{a}]$이면 $\mathfrak{M}' \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[h \circ \vec{a}]$이다.
   - (iii) $\mathfrak{M}' \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[h \circ \vec{a}]$이면 $\mathfrak{M} \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]$이다.
   - (iv) $T$가 $M$-문장의 집합이고 그 모든 원소가 어떤 $m \ge 0$과 양화사 없는 $m$-논리식 $B$의 $\forall x_1 \cdots \forall x_m B$이면, $T$의 모형의 부분구조는 $T$의 모형이고, $T$의 모형으로 매장되는 $M$-구조도 $T$의 모형이다.
5. (같은 원자 논리식을 만족하는 두 열) $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $D$의, $\vec{b} = \langle b_1, \dots, b_n \rangle$이 $D'$의 원소의 길이 $n$인 열이라 하자. 다음 (가)와 (나)는 동치이다.
   - (가) 원자 $M$-논리식인 모든 $n$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다.
   - (나) 양화사 없는 $M$-논리식인 모든 $n$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다.

   $n \ge 1$이거나 $M$에 $0$자리 항 기호가 있으면 다음도 이들과 동치이다.
   - (다) $\vec{a}$가 생성하는 $\mathfrak{M}$의 부분구조에서 $\vec{b}$가 생성하는 $\mathfrak{M}'$의 부분구조로의 동형사상 $g$로서, $1 \le i \le n$인 모든 $i$에서 $g(a_i) = b_i$인 것이 있다.

   (다)의 $g$는 하나뿐이고, 모든 $n$-항 $t$에서 $g(t^{\mathfrak{M}}[\vec{a}]) = t^{\mathfrak{M}'}[\vec{b}]$이다.
:::

:::english
Let $M$ be a vocabulary, $\mathfrak{M} = (D, I)$ and $\mathfrak{M}' = (D', I')$ $M$-structures, and $n, m \ge 0$ integers; $\ast$ is a binary connective and $Q$ is $\forall$ or $\exists$.

**Quantifier-free formulas.** An $M$-formula in which $\forall$ and $\exists$ do not occur is called **quantifier-free**.

**Prefixing quantifiers.** For an $M$-formula $B$ we write $Q x_{n+1} \cdots Q x_{n+m} B$ for the string $\langle Q, x_{n+1} \rangle \frown \cdots \frown \langle Q, x_{n+m} \rangle \frown B$. For $m = 0$ this is $B$; for $n = 0$ it is the closure $Q x_1 \cdots Q x_m B$ defined earlier.

The following hold.

1. (Induction on quantifier-free formulas) Atomic $M$-formulas are quantifier-free. $\neg A$ is quantifier-free if and only if $A$ is, $(A \ast B)$ if and only if $A$ and $B$ both are, and $Q x A$ never is. Hence a property that holds for all atomic $M$-formulas, and holds for $\neg A$ and $(A \ast B)$ (for every $\ast$) whenever it holds for $A$ and $B$, holds for all quantifier-free $M$-formulas. Finite conjunctions and disjunctions of quantifier-free formulas are quantifier-free, and so are $A_{\tau, m}$ and $A_\sigma$ for quantifier-free $A$.
2. (Embeddings preserve them) If $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$ and $A$ is a quantifier-free $M$-formula, then for every assignment $s$ on $D$, $\mathfrak{M} \models A[s]$ if and only if $\mathfrak{M}' \models A[h \circ s]$. If $A$ is an $n$-formula, then for every sequence $\vec{a}$ in $D$ of length $n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$. In particular, if $\mathfrak{K}$ is a substructure of $\mathfrak{M}$ and $\vec{a}$ is a sequence in the domain of $\mathfrak{K}$, then $\mathfrak{K} \models A[\vec{a}]$ if and only if $\mathfrak{M} \models A[\vec{a}]$.
3. (Preserving atomic formulas suffices) Let $h : D \to D'$ be a function such that for all $n$, all atomic $M$-formulas $A$ that are $n$-formulas and all sequences $\vec{a}$ in $D$ of length $n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$. Then $h$ is an embedding. It is enough to know this for $A$ of the three forms $x_1 \doteq x_2$; $R x_1 \dots x_k$ for a $k$-ary relation symbol $R$ of $M$; $f x_1 \dots x_k \doteq x_{k+1}$ for a $k$-ary term symbol $f$ of $M$.
4. (What goes up and what goes down) Let $B$ be an $(n + m)$-formula.
   - (i) $Q x_{n+1} \cdots Q x_{n+m} B$ is an $n$-formula. For a sequence $\vec{a}$ in $D$ of length $n$, $\mathfrak{M} \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[\vec{a}]$ if and only if $\mathfrak{M} \models B[\vec{a}, \vec{b}]$ for some sequence $\vec{b}$ in $D$ of length $m$, and $\mathfrak{M} \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]$ if and only if this holds for all such $\vec{b}$.

   In (ii)–(iv), $B$ is quantifier-free and $h$ is an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$.
   - (ii) If $\mathfrak{M} \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[\vec{a}]$, then $\mathfrak{M}' \models (\exists x_{n+1} \cdots \exists x_{n+m} B)[h \circ \vec{a}]$.
   - (iii) If $\mathfrak{M}' \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[h \circ \vec{a}]$, then $\mathfrak{M} \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]$.
   - (iv) If $T$ is a set of $M$-sentences each of which is $\forall x_1 \cdots \forall x_m B$ for some $m \ge 0$ and some quantifier-free $m$-formula $B$, then every substructure of a model of $T$ is a model of $T$, and so is every $M$-structure that embeds into a model of $T$.
5. (Two sequences satisfying the same atomic formulas) Let $\vec{a} = \langle a_1, \dots, a_n \rangle$ and $\vec{b} = \langle b_1, \dots, b_n \rangle$ be sequences of length $n$ in $D$ and in $D'$. The following (a) and (b) are equivalent.
   - (a) For every atomic $M$-formula $A$ that is an $n$-formula, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$.
   - (b) For every quantifier-free $M$-formula $A$ that is an $n$-formula, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$.

   If $n \ge 1$ or $M$ has a $0$-ary term symbol, the following is also equivalent to them.
   - (c) There is an isomorphism $g$ from the substructure of $\mathfrak{M}$ generated by $\vec{a}$ to the substructure of $\mathfrak{M}'$ generated by $\vec{b}$ with $g(a_i) = b_i$ for all $1 \le i \le n$.

   The $g$ in (c) is unique, and $g(t^{\mathfrak{M}}[\vec{a}]) = t^{\mathfrak{M}'}[\vec{b}]$ for every $n$-term $t$.
:::

## 직관

양화사가 없는 논리식은 넣은 원소와 그 원소들로 계산한 값만 봅니다. 그 원소들 사이의 관계와 함수의 값은 부분구조에서나 큰 구조에서나 같으므로 참과 거짓도 같습니다. 양화사가 들어가면 이야기가 달라집니다. "어떤 $x$가 있다"와 "모든 $x$에서"의 $x$는 정의역 전체를 돌고, 두 구조의 정의역은 다릅니다. 작은 구조에서 찾은 원소는 큰 구조에도 있으므로 "있다"는 위로 갑니다. 큰 구조의 모든 원소에서 성립하면 작은 구조의 모든 원소에서 성립하므로 "모든"은 아래로 갑니다.

(5)는 원소 몇 개가 구조 안에서 어떻게 놓여 있는지를 원자 논리식이 빠짐없이 적는다는 것입니다. 두 항의 값이 같은지까지 적혀 있으므로, 한쪽의 항의 값을 다른 쪽의 같은 항의 값으로 보내는 함수를 만들 수 있습니다. 이때 항이 들어간 원자 논리식을 빼면 안 됩니다.

## 증명

:::idea
(2)는 매장이 항의 값을 지킨다는 것에서 원자 논리식을 얻고 연결사로 넓히는 귀납이다. (3)은 매장의 조건 하나하나가 원자 논리식 하나로 적힌다는 것이다. (5)의 $g$는 $t^{\mathfrak{M}}[\vec{a}]$를 $t^{\mathfrak{M}'}[\vec{b}]$로 보내는 함수이고, 두 항의 값이 같다는 것도 원자 논리식이므로 잘 정해진다.
:::

:::hint
$h$가 매장이고 $R t_1 \dots t_k$가 원자 논리식일 때, $\mathfrak{M}'$에서 항 $t_i$의 값은 $\mathfrak{M}$에서의 값과 어떤 관계인가?
:::

:::hint
(5)에서 $t^{\mathfrak{M}}[\vec{a}] = u^{\mathfrak{M}}[\vec{a}]$라는 것을 원자 논리식 하나로 적어 보라.
:::

:::proof
**(1)** 원자 논리식에는 $\bot$, 관계 기호, $\doteq$와 $M$-항에 나오는 기호만 나오고, 항에는 변수와 항 기호만 나온다([[term-and-first-order-formula|항과 1차 논리식]]의 (3)). $\neg A$와 $(A \ast B)$는 기호 하나를 앞에 두고 $A$, 또는 $A$와 $B$를 이어 붙인 것이고 $\neg$, $\ast$는 양화사가 아니므로 둘째 문장이 성립한다. $Q x A$에는 $Q$가 나온다. 귀납의 원리는, 성질 $P$에 대하여 "$A$가 양화사 없는 논리식이면 $P$를 갖는다"는 성질에 논리식에 대한 귀납(같은 항목의 (2))을 쓴 것이다. $Q x A$에서는 할 일이 없고, $\neg A$나 $(A \ast B)$가 양화사 없는 논리식이면 $A$, $B$도 그러하므로 귀납 가정을 쓸 수 있다. $\top$과 $\bot$에는 양화사가 나오지 않으므로 유한 연언과 선언의 주장은 그 정의를 따라 길이에 대해 귀납하면 된다. 마지막은 [[formula-with-parameters|원소를 넣은 논리식]]의 (6)의 (iii)이다.

**(2)** 할당에 대한 문장을 (1)의 귀납으로 보인다(모든 $s$에서 한꺼번에). $\bot$은 어느 쪽에서도 만족되지 않는다. $w = \langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle$이라 하면 [[substructure|부분구조와 매장]]의 (4)에 의해 $h \circ w = \langle t_1^{\mathfrak{M}'}[h \circ s], \dots, t_k^{\mathfrak{M}'}[h \circ s] \rangle$이다. 그래서 $R t_1 \dots t_k$에서는 매장의 조건 (b)에 의해, $t_1 \doteq t_2$에서는 $h$가 단사이므로 양쪽이 같다([[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)). $\neg A$와 $(A \ast B)$에서는 만족이 $A$와 $B$의 만족으로 정해지는 방식이 두 구조에서 같으므로(같은 (2)의 (iii), (iv)) 귀납 가정에서 나온다. $A$가 $n$-논리식이고 $1 \le i \le n$에서 $s(x_i) = a_i$이면 $(h \circ s)(x_i) = h(a_i)$이므로 둘째 문장이 나온다. 셋째 문장은 [[substructure|부분구조와 매장]]의 (2)의 (i)의 매장에 쓴 것이다.

**(3)** 세 꼴에서 성립한다고 하자. $a, b \in D$에서 $\mathfrak{M} \models (x_1 \doteq x_2)[a, b]$인 것은 $a = b$일 때이고 $\mathfrak{M}' \models (x_1 \doteq x_2)[h(a), h(b)]$인 것은 $h(a) = h(b)$일 때이므로 $h$는 단사이다. 둘째 꼴은 $w \in D^{\{1, \dots, k\}}$에서 $w \in R^{\mathfrak{M}}$과 $h \circ w \in R^{\mathfrak{M}'}$이 같은 조건이라는 것, 곧 매장의 (b)이다. $w \in D^{\{1, \dots, k\}}$이고 $b = I(f)(w)$이면 $\mathfrak{M} \models (f x_1 \dots x_k \doteq x_{k+1})[w, b]$이므로 $\mathfrak{M}' \models (f x_1 \dots x_k \doteq x_{k+1})[h \circ w, h(b)]$, 곧 $I'(f)(h \circ w) = h(b) = h(I(f)(w))$이다. 이것이 매장의 (a)이다($k = 0$이면 $w = \varepsilon$이고 논리식은 $f \doteq x_1$이다).

**(4)** (i) $m$에 대한 귀납이다. $m = 0$이면 길이 $0$인 열은 $\varepsilon$ 하나이므로 할 말이 없다. $m$에서 성립한다고 하고 $B$가 $(n + m + 1)$-논리식이라 하자. $B_1 = Q x_{n+m+1} B$는 원소를 넣은 논리식의 (2)의 (ii)에 의해 $(n + m)$-논리식이고 $Q x_{n+1} \cdots Q x_{n+m+1} B = Q x_{n+1} \cdots Q x_{n+m} B_1$이다. $Q$가 $\exists$이면, 귀납 가정과 같은 (2)의 (ii)에 의해 이것이 $\vec{a}$에서 성립하는 것은 정확히 어떤 $\vec{b}$와 $b \in D$에서 $\mathfrak{M} \models B[\vec{a}, \vec{b}, b]$일 때이다. $\vec{b}$와 $b$를 주는 것은 길이 $m + 1$인 열 $\vec{b} \frown \langle b \rangle$를 주는 것과 같다. $\forall$에서는 "어떤"이 "모든"이 된다.

(ii) (i)에 의해 $\mathfrak{M} \models B[\vec{a}, \vec{b}]$인 $\vec{b}$가 있다. (2)에 의해 $\mathfrak{M}' \models B[h \circ \vec{a}, h \circ \vec{b}]$이고, $h \circ \vec{b}$는 $D'$의 원소의 길이 $m$인 열이므로 다시 (i)을 쓴다.

(iii) $\vec{b}$가 $D$의 원소의 길이 $m$인 열이면 (i)에 의해 $\mathfrak{M}' \models B[h \circ \vec{a}, h \circ \vec{b}]$이고 (2)에 의해 $\mathfrak{M} \models B[\vec{a}, \vec{b}]$이다.

(iv) 둘째 주장은 $n = 0$인 (iii)이다. 문장의 만족은 원소를 넣은 논리식의 (4)의 (i)에 의해 참과 같다. 부분구조는 부분구조와 매장의 (2)의 (i)에 의해 매장된다.

**(5)** (나)이면 (가)이다. (가)라 하자. $n$-논리식 $\neg A$와 $(A \ast B)$에서 $\operatorname{FV}(A)$와 $\operatorname{FV}(B)$는 전체의 $\operatorname{FV}$에 포함되므로 $A$, $B$도 $n$-논리식이다. 그래서 "$n$-논리식이면 두 열에서 만족이 같다"는 성질에 (1)의 귀납과 원소를 넣은 논리식의 (2)의 (i)을 쓰면 (나)가 나온다.

이제 $n \ge 1$이거나 $0$자리 항 기호가 있다고 하자. $\vec{a}$, $\vec{b}$가 생성하는 부분구조를 $\mathfrak{K}$, $\mathfrak{K}'$, 그 정의역을 $B$, $B'$이라 하면 부분구조와 매장의 (5)의 (ii)에 의해 $B$는 $n$-항 $t$의 $t^{\mathfrak{M}}[\vec{a}]$ 전체이고 $B'$은 $t^{\mathfrak{M}'}[\vec{b}]$ 전체이다.

(다)이면 (가)이다. $A$가 원자 논리식인 $n$-논리식이면, (2)를 부분구조 $\mathfrak{K}$, 동형사상 $g$, 부분구조 $\mathfrak{K}'$에 차례로 써서 $\mathfrak{M} \models A[\vec{a}]$, $\mathfrak{K} \models A[\vec{a}]$, $\mathfrak{K}' \models A[\vec{b}]$, $\mathfrak{M}' \models A[\vec{b}]$가 서로 같은 조건임을 얻는다. 또 부분구조와 매장의 (4)를 $\mathfrak{K}$, $g$, $\mathfrak{K}'$에 쓰면 $g(t^{\mathfrak{M}}[\vec{a}]) = t^{\mathfrak{M}'}[\vec{b}]$이고, $B$의 원소는 모두 $t^{\mathfrak{M}}[\vec{a}]$ 꼴이므로 $g$는 하나뿐이다.

(가)이면 (다)이다. $n$-항 $t$, $u$에서 $t \doteq u$는 원자 논리식인 $n$-논리식이므로, $t^{\mathfrak{M}}[\vec{a}] = u^{\mathfrak{M}}[\vec{a}]$인 것은 정확히 $t^{\mathfrak{M}'}[\vec{b}] = u^{\mathfrak{M}'}[\vec{b}]$일 때이다. 따라서 $g(t^{\mathfrak{M}}[\vec{a}]) = t^{\mathfrak{M}'}[\vec{b}]$로 정한 함수 $g : B \to B'$은 $t$를 어떻게 잡아도 값이 같아 뜻이 있고, 단사이며, 전사이다. $t = \langle x_i \rangle$에서 $g(a_i) = b_i$이다. $w \in B^{\{1, \dots, k\}}$이고 $w(j) = t_j^{\mathfrak{M}}[\vec{a}]$이면 $f t_1 \dots t_k$는 $n$-항이고
$$
\begin{gathered}
g(I(f)(w)) = g\bigl((f t_1 \dots t_k)^{\mathfrak{M}}[\vec{a}]\bigr) \\
= (f t_1 \dots t_k)^{\mathfrak{M}'}[\vec{b}] = I'(f)(g \circ w)
\end{gathered}
$$
이다. $R t_1 \dots t_k$는 원자 논리식인 $n$-논리식이므로 $w \in I(R)$인 것은 정확히 $g \circ w \in I'(R)$일 때이다. 두 부분구조의 해석은 $\mathfrak{M}$, $\mathfrak{M}'$의 해석을 $B$, $B'$에 제한한 것이므로 $g$는 동형사상이다.
:::

## 예시와 반례

:::example[산술의 표준 모형에서 2와 3을 가르는 원자 논리식]
$\mathfrak{M} = \mathfrak{M}' = \mathfrak{N}$, $n = 1$이고 $a_1 = 2$, $b_1 = 3$이라 합시다. 변수만 나오는 원자 논리식 $x_1 \mathrel{\dot{<}} x_1$과 $x_1 \doteq x_1$에서는 두 원소가 같게 행동합니다. 그런데 항이 들어간 원자 논리식 $\dot{s}\dot{s}\dot{0} \doteq x_1$은 $2$에서 성립하고 $3$에서 성립하지 않으므로 (5)의 (가)는 거짓입니다. 두 열이 생성하는 부분구조는 둘 다 $\mathfrak{N}$이지만 $2$를 $3$으로 보내는 동형사상은 없습니다. 언어를 $L_<$로 줄이면 사정이 달라져, $\{2\}$에서 $\{3\}$으로의 동형사상이 있습니다.
:::

:::counterexample[부분구조에서 성립하고 큰 구조에서 성립하지 않는 전칭 논리식]
$(\mathbb{Z}_{\ge 0}, <)$를 $L_<$-구조 $\mathfrak{M}$으로 보고 $\mathfrak{K}$를 $2$ 이상인 짝수 전체가 정의역인 부분구조라 합시다. $A = \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$은 $\mathfrak{K}$에서 $2$에 대해 성립합니다. $\mathfrak{M}$에서는 $0 < 2$이므로 성립하지 않습니다. 이 논리식의 부정과 논리적으로 같은 $\exists x_2\, x_2 \mathrel{\dot{<}} x_1$은 $\mathfrak{M}$에서 $2$에 대해 성립하고 $\mathfrak{K}$에서 성립하지 않습니다.
:::

:::example[부분구조로 내려가는 이론]
전순서의 이론 $T_{\mathrm{lin}}$과 그래프의 이론 $T_{\mathrm{gr}}$의 문장은 모두 전칭 양화사 뒤에 양화사 없는 논리식이 온 꼴입니다([[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]). 그래서 (4)의 (iv)에 의해 전순서의 부분구조는 전순서이고, 그래프로 본 구조의 부분구조도 그래프로 본 구조입니다. "최대 원소가 없다"는 문장 $\forall x_1 \exists x_2\, x_1 \mathrel{\dot{<}} x_2$는 $(\mathbb{Z}_{\ge 0}, <)$에서 참이지만 정의역이 $\{0, 1\}$인 부분구조에서는 거짓입니다. 이 문장은 (4)의 (iv)의 꼴이 아닙니다.
:::

## 확인 질문

:::check[(5)에서 $n = 0$이고 $M$에 $0$자리 항 기호가 없으면 (가)는 어떻게 되는가?]
$0$-논리식인 원자 논리식은 닫힌 항만으로 만든 것인데 닫힌 항이 하나도 없으므로 $\bot$뿐입니다. $\bot$은 어느 구조에서도 성립하지 않으므로 (가)는 어떤 두 구조에서도 참입니다. 빈 열이 생성하는 부분구조는 없으므로 (다)는 말할 수 없습니다.
:::

:::check[매장이 아닌 단사는 (2)를 만족하지 않을 수 있는가?]
그렇습니다. (3)에 의해 원자 논리식에서 모두 (2)의 결론이 성립하는 함수는 매장입니다. 그러므로 매장이 아닌 함수에서는 (3)에 적은 세 꼴의 원자 논리식 가운데 어떤 것과 어떤 열에서 두 구조의 만족이 다릅니다.
:::

:::check[(4)의 (ii)에서 $B$가 양화사 없는 논리식이라는 가정은 어디에 쓰이는가?]
작은 구조에서 찾은 $\vec{b}$에 대하여 $\mathfrak{M} \models B[\vec{a}, \vec{b}]$에서 $\mathfrak{M}' \models B[h \circ \vec{a}, h \circ \vec{b}]$로 갈 때 (2)를 씁니다. $B$에 전칭 양화사가 있으면 이 단계가 깨질 수 있습니다. 예컨대 $\exists x_1 \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$은 정의역이 $\{0\}$인 $L_<$-구조에서 참이고, 그것을 부분구조로 갖는 $(\mathbb{Z}, <)$에서 거짓입니다.
:::

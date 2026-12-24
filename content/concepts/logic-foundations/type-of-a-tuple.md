---
title: 타입
title_en: Types
aliases: [원소의 열의 타입, 완전 타입, n-타입, complete type, type of a tuple, realizing a type, omitting a type]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 구조의 원소 몇 개를 늘어놓은 열이 만족시키는 논리식을 모두 모은 집합을 그 열의 타입이라 한다. 이론의 모형에서 나오는 타입이 어떤 집합인지 콤팩트성으로 판정하고, 유한한 부분마다 실현할 수 있는 논리식의 집합이 어떤 타입에 들어간다는 것과 타입이 동형사상과 초등 매장으로 옮겨진다는 것을 보인다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, compactness-with-parameters, isomorphic-structures, elementary-substructure, tarski-vaught-test, partial-isomorphism, quantifier-elimination, countably-infinite-set, finite-set, formulas-of-countable-language-are-countable, well-ordering-principle, dense-linear-order-without-endpoints, orders-and-graphs-as-structures, nonstandard-model-of-arithmetic, least-upper-bound-property, order-preserving-map]
sources:
  - ref: zambella-creche-model-theory
    loc: "Compactness theorem(s) 장, Compactness for types 절, compactness.tex:85–109; Types and morphisms 장, Types as filters 절, Proposition prop_test_completezza 와 뒤의 정의, types.tex:386–414"
    checked: original
    note: "출처는 논리식의 집합을 모두 type 이라 부르고, 어떤 모형이 실현하는 것을 consistent 라 한다. 이 항목은 열이 만족시키는 논리식 전체의 집합만 타입이라 부르고, 나머지는 '논리식의 집합'이라 한다. Fact fact_compattezzatipi 는 이론을 따로 두지 않고 모형의 크기를 말하지 않은 (1)이다. 출처는 Δ 를 정해 두고 원소의 열의 Δ-type 을 정의하며, Δ 가 논리식 전체이면 이 항목의 열의 타입이다. 412–414행은 빈 열의 타입이 구조의 이론이라고 적는다((8)의 (i)). Proposition prop_test_completezza 는 극대인 타입을 논리식마다 그것이나 부정을 귀결로 갖는 것으로 판정한다. (2)는 '귀결로 갖는다'를 '원소로 갖는다'로 바꾼 꼴이다."
  - ref: mathlib4-model-theory
    loc: "CompleteType, mem_or_not_mem, not_mem_iff, nonempty_iff, typeOf, formula_mem_typeOf, realizedTypes, exists_modelType_is_realized_in, Types.lean:55–61, 89–90, 103–111, 157–161, 184–202, 230–251"
    checked: original
    note: "출처의 CompleteType 은 변수마다 상수를 더한 언어에서 T 를 포함하는 극대인 이론이다. 이 항목은 상수를 더하지 않고 논리식의 집합으로 정의한다. mem_or_not_mem 과 not_mem_iff 가 (2)의 한 방향, nonempty_iff 가 (3)의 끝 문장, exists_modelType_is_realized_in 이 타입마다 그것을 실현하는 모형이 있다는 것이다. 출처의 변수의 집합은 무한해도 된다."
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity 절, Theorem 4 앞의 문단과 Remark 2, p.9"
    checked: original
    note: "출처는 구조 하나를 정해 두고, 같은 논리식을 만족시키는 n개짜리 열들의 동치류를 n-type 이라 한다. Remark 2 는 일반적인 정의가 주어진 이론과 모순되지 않는 극대인 논리식 집합이라고 적는다. 이 항목은 뒤의 것에 가깝다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 논리식과 원자 논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 만족가능과 $T \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, $\forall x_1 \cdots \forall x_n A$, 유한 연언 $\bigwedge$, 변수 바꾸기 $A_\sigma$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론과 $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 유한집합은 [[finite-set|유한집합]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론, $n$은 $0$ 이상인 정수이고, 논리식은 $L$-논리식, 구조는 $L$-구조이다.

**실현과 생략.** $\Phi$가 $n$-논리식의 집합이고 $\mathfrak{M}$이 정의역이 $D$인 구조라 하자. $D$의 원소의 길이 $n$인 열 $\vec{a}$가 모든 $A \in \Phi$에서 $\mathfrak{M} \models A[\vec{a}]$를 만족하면, $\mathfrak{M}$에서 $\vec{a}$가 $\Phi$를 **실현한다**(realize)고 한다. 그런 열이 있으면 $\mathfrak{M}$이 $\Phi$를 실현한다고 하고, 없으면 $\mathfrak{M}$이 $\Phi$를 **생략한다**(omit)고 한다. $T$의 어떤 모형이 $\Phi$를 실현하면 $\Phi$가 **$T$에서 실현가능하다**고 한다. 이 말들은 $n$을 함께 정했을 때의 말이다.

**타입.** $\mathfrak{M}$이 정의역이 $D$인 구조이고 $\vec{a}$가 $D$의 원소의 길이 $n$인 열일 때
$$
\begin{aligned}
\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = \{&A : A \text{는 } n\text{-논리식이고} \\
&\mathfrak{M} \models A[\vec{a}]\}
\end{aligned}
$$
를 $\mathfrak{M}$에서 $\vec{a}$의 **타입**(type)이라 한다. $T$의 모형 $\mathfrak{M}$과 그 정의역의 원소의 길이 $n$인 열 $\vec{a}$의 $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$인 집합을 $T$의 **$n$-타입**이라 하고, 그 전체의 집합을 $\operatorname{Tp}_n(T)$로 쓴다. 문헌에서는 이것을 완전 타입(complete type)이라 부르고, 실현가능한 $\Phi$를 모두 타입이라 부르기도 한다.

다음이 성립한다. 아래에서 $\Phi$는 $n$-논리식의 집합이다.

1. (콤팩트성) $\Phi$의 유한 부분집합이 모두 $T$에서 실현가능하면, $\Phi$를 실현하고 정의역이 가산인 $T$의 모형이 있다. 특히 $T$에서 실현가능한 집합은 모두 정의역이 가산인 $T$의 모형이 실현한다.
2. (타입의 판정) $n$-논리식의 집합 $p$가 $T$의 $n$-타입인 것은 정확히, $p$가 $T$에서 실현가능하고 모든 $n$-논리식 $A$에서 $A \in p$이거나 $\neg A \in p$일 때이다. $p \in \operatorname{Tp}_n(T)$이면 다음이 성립한다.
   - (i) $n$-논리식 $A$마다 $A \in p$와 $\neg A \in p$ 가운데 정확히 하나가 성립한다.
   - (ii) $A_1, \dots, A_k \in p$($k \ge 0$)이고 $B$가 $T \models \forall x_1 \cdots \forall x_n (\bigwedge_{i=1}^{k} A_i \to B)$인 $n$-논리식이면 $B \in p$이다.
   - (iii) $\mathfrak{M}$이 $T$의 모형이고 $\vec{a}$가 $\mathfrak{M}$에서 $p$를 실현하면 $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = p$이다.
3. (타입으로 넓히기) $\Phi$가 $T$에서 실현가능한 것은 정확히 $\Phi \subseteq p$인 $p \in \operatorname{Tp}_n(T)$가 있을 때이다. $\operatorname{Tp}_n(T) \ne \emptyset$인 것은 정확히 $T$가 만족가능할 때이다.
4. (서로 다른 타입 가르기) $p, q \in \operatorname{Tp}_n(T)$이고 $p \subseteq q$이면 $p = q$이다. $k \ge 1$이고 $p, q_1, \dots, q_k \in \operatorname{Tp}_n(T)$이며 $p$가 어느 $q_i$와도 다르면, $A \in p$이고 $1 \le i \le k$인 모든 $i$에서 $\neg A \in q_i$인 $n$-논리식 $A$가 있다.
5. (사상과 타입) $\mathfrak{M}$, $\mathfrak{M}'$이 정의역이 $D$, $D'$인 구조라 하자. 함수 $h : D \to D'$이 [[elementary-substructure|초등 매장]]인 것은 정확히, $D$의 원소의 유한한 길이의 모든 열 $\vec{a}$에서 $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = \operatorname{tp}_{\mathfrak{M}'}(h \circ \vec{a})$일 때이다. 특히 [[isomorphic-structures|동형사상]]은 타입을 지키고, $\mathfrak{K}$가 $\mathfrak{M}$의 초등 부분구조이면 $\mathfrak{K}$의 정의역의 원소의 열의 타입은 $\mathfrak{K}$에서와 $\mathfrak{M}$에서 같다. 이때 $\mathfrak{M}$이 $\Phi$를 생략하면 $\mathfrak{K}$도 $\Phi$를 생략한다.
6. (자리 바꾸기) $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$이 함수이고, $\vec{b} = \langle b_1, \dots, b_m \rangle$과 $\vec{b}'$이 구조 $\mathfrak{M}$과 $\mathfrak{M}'$의 정의역의 원소의 길이 $m$인 열이며 $\operatorname{tp}_{\mathfrak{M}}(\vec{b}) = \operatorname{tp}_{\mathfrak{M}'}(\vec{b}')$이라 하자. 그러면 두 열 $\langle b_{\sigma(1)}, \dots, b_{\sigma(n)} \rangle$과 $\langle b'_{\sigma(1)}, \dots, b'_{\sigma(n)} \rangle$의 타입도 같다. 특히 $n \le m$이면 앞의 $n$개로 된 열의 타입이 같다.
7. (부분 동형사상) 구조 $\mathfrak{M}$, $\mathfrak{M}'$의 정의역의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{b}$가 $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = \operatorname{tp}_{\mathfrak{M}'}(\vec{b})$를 만족하면 $\{(a_1, b_1), \dots, (a_n, b_n)\}$은 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 [[partial-isomorphism|부분 동형사상]]이다. $T$가 [[quantifier-elimination|양화사를 제거하고]] $\mathfrak{M}$, $\mathfrak{M}'$이 $T$의 모형이면 거꾸로도 성립한다.
8. (문장)
   - (i) $\operatorname{tp}_{\mathfrak{M}}(\varepsilon) = \operatorname{Th}(\mathfrak{M})$이다. 곧 $\operatorname{Tp}_0(T)$는 $T$의 모형의 이론 전체의 집합이다. $T$가 만족가능하면, $T$가 [[theories-that-decide-every-sentence|모든 문장을 가르는]] 것은 정확히 $\operatorname{Tp}_0(T)$가 원소를 하나만 가질 때이다.
   - (ii) $T$가 모든 문장을 가르고 $\Phi$가 $T$에서 실현가능한 유한집합이면 $T$의 모든 모형이 $\Phi$를 실현한다.
   - (iii) $\mathfrak{M}$이 구조이면, $\Phi$가 $\operatorname{Th}(\mathfrak{M})$에서 실현가능한 것은 정확히 $\mathfrak{M}$이 $\Phi$의 모든 유한 부분집합을 실현할 때이다.
:::

:::english
Let $L$ be a language, $T$ an $L$-theory and $n \ge 0$ an integer. Formulas are $L$-formulas and structures are $L$-structures.

**Realizing and omitting.** Let $\Phi$ be a set of $n$-formulas and $\mathfrak{M}$ a structure with domain $D$. A sequence $\vec{a}$ of length $n$ in $D$ **realizes** $\Phi$ in $\mathfrak{M}$ if $\mathfrak{M} \models A[\vec{a}]$ for all $A \in \Phi$. If there is such a sequence, $\mathfrak{M}$ realizes $\Phi$; otherwise $\mathfrak{M}$ **omits** $\Phi$. If some model of $T$ realizes $\Phi$, then $\Phi$ is **realizable in $T$**. These notions are relative to $n$.

**Types.** For a structure $\mathfrak{M}$ with domain $D$ and a sequence $\vec{a}$ of length $n$ in $D$, the set $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$ of all $n$-formulas $A$ with $\mathfrak{M} \models A[\vec{a}]$ is the **type** of $\vec{a}$ in $\mathfrak{M}$. The sets $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$ with $\mathfrak{M}$ a model of $T$ and $\vec{a}$ a sequence of length $n$ in its domain are the **$n$-types** of $T$, and $\operatorname{Tp}_n(T)$ denotes the set of all of them. In the literature these are called complete types, and sometimes every realizable $\Phi$ is called a type.

The following hold, where $\Phi$ is a set of $n$-formulas.

1. (Compactness) If every finite subset of $\Phi$ is realizable in $T$, then $T$ has a model with countable domain that realizes $\Phi$. In particular every set realizable in $T$ is realized by a model of $T$ with countable domain.
2. (Recognizing types) A set $p$ of $n$-formulas is an $n$-type of $T$ if and only if $p$ is realizable in $T$ and for every $n$-formula $A$, $A \in p$ or $\neg A \in p$. If $p \in \operatorname{Tp}_n(T)$, then:
   - (i) for each $n$-formula $A$ exactly one of $A \in p$ and $\neg A \in p$ holds;
   - (ii) if $A_1, \dots, A_k \in p$ ($k \ge 0$) and $B$ is an $n$-formula with $T \models \forall x_1 \cdots \forall x_n (\bigwedge_{i=1}^{k} A_i \to B)$, then $B \in p$;
   - (iii) if $\mathfrak{M}$ is a model of $T$ and $\vec{a}$ realizes $p$ in $\mathfrak{M}$, then $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = p$.
3. (Extending to a type) $\Phi$ is realizable in $T$ if and only if $\Phi \subseteq p$ for some $p \in \operatorname{Tp}_n(T)$. The set $\operatorname{Tp}_n(T)$ is nonempty if and only if $T$ is satisfiable.
4. (Separating types) If $p, q \in \operatorname{Tp}_n(T)$ and $p \subseteq q$, then $p = q$. If $k \ge 1$, $p, q_1, \dots, q_k \in \operatorname{Tp}_n(T)$ and $p$ differs from every $q_i$, then there is an $n$-formula $A$ with $A \in p$ and $\neg A \in q_i$ for all $i$ with $1 \le i \le k$.
5. (Maps and types) Let $\mathfrak{M}$, $\mathfrak{M}'$ be structures with domains $D$, $D'$. A function $h : D \to D'$ is an elementary embedding if and only if $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = \operatorname{tp}_{\mathfrak{M}'}(h \circ \vec{a})$ for all sequences $\vec{a}$ of finite length in $D$. In particular isomorphisms preserve types, and if $\mathfrak{K}$ is an elementary substructure of $\mathfrak{M}$, then a sequence in the domain of $\mathfrak{K}$ has the same type in $\mathfrak{K}$ as in $\mathfrak{M}$. In that case, if $\mathfrak{M}$ omits $\Phi$, so does $\mathfrak{K}$.
6. (Changing places) Let $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$ be a function, let $\vec{b} = \langle b_1, \dots, b_m \rangle$ and $\vec{b}'$ be sequences of length $m$ in the domains of structures $\mathfrak{M}$ and $\mathfrak{M}'$, and suppose $\operatorname{tp}_{\mathfrak{M}}(\vec{b}) = \operatorname{tp}_{\mathfrak{M}'}(\vec{b}')$. Then the sequences $\langle b_{\sigma(1)}, \dots, b_{\sigma(n)} \rangle$ and $\langle b'_{\sigma(1)}, \dots, b'_{\sigma(n)} \rangle$ also have the same type. In particular, if $n \le m$, the sequences of the first $n$ entries have the same type.
7. (Partial isomorphisms) If sequences $\vec{a}$, $\vec{b}$ of length $n$ in the domains of structures $\mathfrak{M}$, $\mathfrak{M}'$ satisfy $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = \operatorname{tp}_{\mathfrak{M}'}(\vec{b})$, then $\{(a_1, b_1), \dots, (a_n, b_n)\}$ is a partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$. If $T$ has quantifier elimination and $\mathfrak{M}$, $\mathfrak{M}'$ are models of $T$, the converse holds as well.
8. (Sentences)
   - (i) $\operatorname{tp}_{\mathfrak{M}}(\varepsilon) = \operatorname{Th}(\mathfrak{M})$, so $\operatorname{Tp}_0(T)$ is the set of the theories of the models of $T$. If $T$ is satisfiable, then $T$ decides every sentence if and only if $\operatorname{Tp}_0(T)$ has exactly one element.
   - (ii) If $T$ decides every sentence and $\Phi$ is a finite set realizable in $T$, then every model of $T$ realizes $\Phi$.
   - (iii) For a structure $\mathfrak{M}$, $\Phi$ is realizable in $\operatorname{Th}(\mathfrak{M})$ if and only if $\mathfrak{M}$ realizes every finite subset of $\Phi$.
:::

## 직관

어떤 구조 안에 사는 원소를 1차 논리로 소개한다고 합시다. "이 원소보다 작은 원소가 있다", "이 원소의 바로 다음 원소가 있다"처럼 참인 말을 하나씩 적어 나가면 목록이 끝나지 않습니다. 타입은 그 목록 전체입니다. 원소 하나뿐 아니라 원소 몇 개를 차례대로 늘어놓은 열도 이렇게 소개할 수 있습니다.

타입이 같은 두 열은 1차 논리의 말로는 구별되지 않습니다. 두 열이 다른 구조에 있어도 됩니다. (7)은 타입이 같으면 원자 논리식도 똑같이 만족한다는 것이고, 양화사를 제거하는 이론에서는 원자 논리식만 비교해도 타입이 같은지 알 수 있다는 것입니다.

거꾸로 목록을 먼저 적고 그런 원소를 찾을 수도 있습니다. (1)은 목록의 유한한 토막마다 들어맞는 원소가 어느 모형엔가 있으면, 목록 전체에 들어맞는 원소가 있는 모형이 있다고 말합니다. 처음에 들여다보던 구조에 그런 원소가 있다는 말은 아닙니다. 그래서 같은 목록을 어떤 모형은 실현하고 어떤 모형은 생략하는 일이 생깁니다.

## 성질의 증명

:::proof
**(1)** $\Phi$의 유한 부분집합은 $T$의 어떤 모형이 실현하고, 그 모형은 $T$의 모든 유한 부분집합의 모형이다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (4)를 쓴다. 끝 문장에서, $\Phi$를 실현하는 열은 $\Phi$의 부분집합을 모두 실현하므로 가정이 성립한다.

**(2)** $p = \operatorname{tp}_{\mathfrak{M}}(\vec{a})$이고 $\mathfrak{M} \models T$라 하자. $\vec{a}$는 $p$를 실현한다. 원소를 넣은 논리식의 (2)의 (i)에 의해 $\mathfrak{M} \models A[\vec{a}]$와 $\mathfrak{M} \models (\neg A)[\vec{a}]$ 가운데 정확히 하나가 성립하므로 (i)이 성립한다. (ii)의 가정에서는 같은 항목의 (8)과 (4)의 (ii)에 의해 $\mathfrak{M} \models B[\vec{a}]$이다.

(iii) $\mathfrak{M}'$이 $T$의 모형이고 $\vec{a}'$이 $\mathfrak{M}'$에서 $p$를 실현하면 $p \subseteq \operatorname{tp}_{\mathfrak{M}'}(\vec{a}')$이다. $A$가 오른쪽의 원소이고 $p$의 원소가 아니면 (i)에 의해 $\neg A \in p$이고, 그러면 $A$와 $\neg A$가 모두 $\operatorname{tp}_{\mathfrak{M}'}(\vec{a}')$의 원소가 되어 (i)과 모순이다. 따라서 둘은 같다.

첫 문장의 역방향이 남았다. $p$가 $T$에서 실현가능하고 $n$-논리식마다 그것이나 그 부정을 원소로 가지면, $p$를 실현하는 $T$의 모형 $\mathfrak{M}'$과 열 $\vec{a}'$이 있다. (iii)의 논법은 $p$에 대해 "$A \in p$이거나 $\neg A \in p$"만 쓰므로 여기서도 $p = \operatorname{tp}_{\mathfrak{M}'}(\vec{a}')$이다.

**(3)** $T$의 모형 $\mathfrak{M}$에서 $\vec{a}$가 $\Phi$를 실현하면 $\Phi \subseteq \operatorname{tp}_{\mathfrak{M}}(\vec{a})$이다. 거꾸로 $\Phi \subseteq p$이면 $p$를 실현하는 열이 $\Phi$를 실현한다. $\Phi = \emptyset$으로 두자. 구조의 정의역은 공집합이 아니므로 그 원소의 길이 $n$인 열이 있고, 그 열은 $\emptyset$을 실현한다. 그래서 $\emptyset$이 $T$에서 실현가능한 것은 정확히 $T$의 모형이 있을 때이다.

**(4)** $p \subseteq q$라 하고 $T$의 모형 $\mathfrak{M}$에서 $\vec{a}$의 타입이 $q$라 하자. $\vec{a}$는 $p$를 실현하므로 (2)의 (iii)에 의해 $q = \operatorname{tp}_{\mathfrak{M}}(\vec{a}) = p$이다.

다음 문장에서는 앞에서 보인 것에 의해 $i$마다 $p \not\subseteq q_i$이므로, $p$의 원소이고 $q_i$의 원소가 아닌 논리식이 있다. [[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (3)의 전단사 $\mathbb{N} \to \mathrm{Frm}_L$을 하나 정해 두고, 그런 논리식 가운데 번호가 가장 작은 것을 $A_i$로 둔다([[well-ordering-principle|정렬 원리]]). $A = \bigwedge_{i=1}^{k} A_i$라 하면 (2)의 (ii)에 의해 $A \in p$이다. 만일 $\neg A \notin q_i$이면 (2)의 (i)에 의해 $A \in q_i$이고, (2)의 (ii)에 의해 $A_i \in q_i$가 되어 $A_i$를 잡은 것과 모순이다.

**(5)** $h \circ \vec{a}$의 타입과 $\vec{a}$의 타입이 같다는 것은 모든 $n$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것이 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}]$일 때라는 것이다. 모든 $n$과 모든 $\vec{a}$에 대해 말하면 이것이 초등 매장의 정의이다. 동형사상은 [[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)의 (ii)에 의해 초등 매장이고, 초등 부분구조의 포함 함수는 그 (1)에 의해 초등 매장이다. $\mathfrak{K}$에서 $\Phi$를 실현하는 열은 $\mathfrak{M}$에서도 $\Phi$를 실현한다.

**(6)** 원소를 넣은 논리식의 (6)의 (ii)에 의해, $n$-논리식 $A$가 $\langle b_{\sigma(1)}, \dots, b_{\sigma(n)} \rangle$의 타입의 원소인 것은 정확히 $A_\sigma \in \operatorname{tp}_{\mathfrak{M}}(\vec{b})$일 때이다. $\vec{b}'$에서도 그러하다. 끝 문장은 $\sigma(i) = i$인 경우이다.

**(7)** 타입이 같으면 원자 논리식인 $n$-논리식을 똑같이 만족하므로 [[partial-isomorphism|부분 동형사상]]의 (1)의 (ii)를 쓴다. 거꾸로는 같은 (1)의 (ii)와 [[quantifier-elimination|양화사 제거]]의 (4)에서 나온다.

**(8)** (i) $0$-논리식은 문장이고 원소를 넣은 논리식의 (4)의 (i)에 의해 $\mathfrak{M} \models A[\varepsilon]$인 것은 정확히 $\mathfrak{M} \models A$일 때이다. $T$가 만족가능하면 $\operatorname{Tp}_0(T) \ne \emptyset$이다. 원소가 하나뿐이라는 것은 $T$의 모형이 모두 초등 동치라는 것이고, [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2)에 의해 $T$가 모든 문장을 가른다는 것과 같다.

(ii) $\Phi$의 원소를 늘어놓아 $\Phi = \{A_1, \dots, A_k\}$라 하고 $C = \exists x_1 \cdots \exists x_n \bigwedge_{i=1}^{k} A_i$로 두자. 원소를 넣은 논리식의 (4)와 (8)에 의해, 구조가 $\Phi$를 실현하는 것은 정확히 $C$가 그 구조에서 참일 때이다. $T$의 어떤 모형에서 $C$가 참이고 $T$의 모형은 모두 초등 동치이므로 $C$는 $T$의 모든 모형에서 참이다.

(iii) $\Phi$가 $\operatorname{Th}(\mathfrak{M})$에서 실현가능하면 그 유한 부분집합도 그러하다. $\operatorname{Th}(\mathfrak{M})$은 모든 문장을 가르므로(모든 문장을 가르는 이론의 (5)) (ii)에 의해 $\mathfrak{M}$이 실현한다. 거꾸로 $\mathfrak{M}$이 $\Phi$의 모든 유한 부분집합을 실현하면 (1)을 $\operatorname{Th}(\mathfrak{M})$에 쓴다.
:::

## 예시와 반례

:::example[조밀 순서에서 원소 하나, 둘, 셋의 타입]
$T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 이론입니다. 그 (5)의 (ii)에 의해, $T_{\mathrm{dlo}}$의 두 모형에서 같은 순서로 놓인 두 열은 타입이 같습니다. 놓인 순서가 다르면 어떤 $x_i \mathrel{\dot{<}} x_j$의 참이 다르므로 타입도 다릅니다. 그래서 타입의 개수는 놓일 수 있는 순서의 개수입니다.

$\operatorname{Tp}_1(T_{\mathrm{dlo}})$의 원소는 하나입니다. 유리수 $0$과 $\frac{1}{3}$, 실수 $\sqrt{2}$의 타입이 모두 같습니다. $\operatorname{Tp}_2(T_{\mathrm{dlo}})$의 원소는 $a_1 \prec a_2$, $a_1 = a_2$, $a_2 \prec a_1$인 열의 타입 셋이고, $\operatorname{Tp}_3(T_{\mathrm{dlo}})$의 원소는 열세 개입니다. 셋이 모두 다른 순서가 $6$가지, 둘만 같은 것이 $6$가지, 모두 같은 것이 $1$가지입니다.
:::

:::example[산술의 표준 모형이 생략하는 집합]
$\underline{k}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항이고, $1$-논리식의 집합
$$
\Phi = \{\underline{k} \mathrel{\dot{<}} x_1 : k \in \mathbb{Z}_{\ge 0}\}
$$
을 봅시다. 산술의 표준 모형 $\mathfrak{N}$에서 $\Phi$의 유한 부분집합은 거기 나오는 $k$보다 모두 큰 수가 실현합니다. 모든 $k$보다 큰 수는 없으므로 $\mathfrak{N}$은 $\Phi$를 생략합니다. (8)의 (iii)에 의해 $\Phi$는 $\operatorname{Th}(\mathfrak{N})$에서 실현가능하고, (1)에 의해 가산 모형이 실현합니다. 그런 모형은 같은 항목의 (2)에 의해 $\mathfrak{N}$과 동형이 아닙니다.
:::

:::counterexample[원소마다 타입이 같아도 열의 타입은 다른 경우]
$(\mathbb{Q}, \le)$에서 $0$과 $1$의 타입은 같지만, 두 열 $\langle 0, 1 \rangle$과 $\langle 1, 0 \rangle$의 타입은 다릅니다. 앞의 것만 $x_1 \mathrel{\dot{<}} x_2$를 만족시킵니다. 열의 타입은 성분의 타입을 모은 것보다 많은 것을 담고 있습니다.
:::

:::counterexample[타입이 같지만 자기동형사상으로 옮길 수 없는 두 원소]
$D = \mathbb{R} - \{0\}$에 실수의 순서를 준 것은 끝점 없는 조밀 순서이므로([[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 (6)) $-1$과 $1$의 타입은 같습니다. 그런데 $H(-1) = 1$인 [[tarski-vaught-test|자기동형사상]] $H$는 없습니다. 있다면 $H$는 순서동형사상이고([[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)) $\{c \in D : c < -1\}$을 $\{c \in D : c < 1\}$로 순서를 지키며 옮깁니다.

앞의 집합에서는 공집합이 아니고 그 집합 안에 상계가 있는 부분집합마다 그 집합 안에 가장 작은 상계가 있습니다. 실수에서의 상한([[least-upper-bound-property|최소상계 성질]])이 그 상계 이하여서 $-1$보다 작기 때문입니다. 뒤의 집합에서 $\{c \in D : c < 0\}$은 $\frac{1}{2}$을 상계로 갖지만 가장 작은 상계가 없습니다. 음수는 상계가 아니고, $c$가 양수인 상계이면 $\frac{c}{2}$도 상계입니다. [[order-preserving-map|순서동형사상]]은 가장 작은 상계를 가장 작은 상계로 보내므로 모순입니다.
:::

## 확인 질문

:::check[$n$-논리식의 집합 $\Phi$를 $T$의 어떤 모형이 실현하면 $\Phi$는 $T$의 $n$-타입인가?]
일반적으로 아닙니다. (2)에 의해, 모든 $n$-논리식에 대해 그것이나 그 부정이 $\Phi$에 있어야 합니다. 예컨대 $T$가 만족가능하면 $\emptyset$은 실현가능하지만 타입이 아닙니다. $\Phi$는 (3)에 의해 어떤 $n$-타입의 부분집합입니다.
:::

:::check[$T$가 만족 불가능하면 $\operatorname{Tp}_n(T)$는 무엇인가?]
$T$의 모형이 없으므로 $\operatorname{Tp}_n(T) = \emptyset$입니다. 이때는 $\Phi = \emptyset$도 $T$에서 실현가능하지 않습니다.
:::

:::check[(8)의 (ii)에서 $\Phi$가 유한집합이라는 가정을 빼도 되는가?]
뺄 수 없습니다. $T = \operatorname{Th}(\mathfrak{N})$은 모든 문장을 가르고, 예시 "산술의 표준 모형이 생략하는 집합"의 $\Phi$는 $T$에서 실현가능하지만 $T$의 모형 $\mathfrak{N}$은 $\Phi$를 생략합니다. 증명에서 유한 연언을 만들 때 $\Phi$가 유한하다는 것을 씁니다.
:::

---
title: 도표 방법
title_en: The method of diagrams
aliases: [도표, 초등 도표, 구조의 도표, diagram of a structure, elementary diagram]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 가산 구조의 모든 원소에 매개 상수로 이름을 붙이고 참인 원자 문장과 그 부정을 모은 것이 도표이다. 도표의 모형은 그 구조가 매장되는 구조와 같고, 참인 문장을 모두 모은 초등 도표의 모형에는 모든 논리식을 지키며 들어간다. 콤팩트성과 함께 써서 가산 구조가 이론의 모형에 매장되는지를 유한 개의 조건으로 판정하고, 새 원소가 있는 더 큰 구조를 만든다.
requires: [substructure, quantifier-free-formulas-and-embeddings, formula-with-parameters, compactness-with-parameters, theory-and-elementary-equivalence, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, substitution-lemma, validity-and-entailment-first-order, countably-infinite-set, operations-on-countable-sets, finite-set, injective-surjective-bijective, orders-and-graphs-as-structures, partial-order, finite-preimages-lemma]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Compactness theorem(s) 장, Compactness for types 절, Lemma lem_el_diag 와 그 뒤의 문단, Compactness Theorem for types, compactness.tex:111–153, Upward Löwenheim-Skolem Theorem 과 연습문제 ex_fin_cons_in_M, compactness.tex:157–173; Types and morphisms 장, Types as filters 절, Notation note_tipi_diagramma, Remark rem_diagram, types.tex:460–482"
    checked: original
    note: "출처의 Elementary Diagram Method(119–124행)는 무한 모형 M 의 열거 c 와 그 타입 q(z) = tp_M(c)에 대해, q 를 실현하는 모든 모형 N 에 초등 매장 M → N 이 있다는 것이다. 이 항목의 (2)에 대응한다. 출처는 M 의 열거를 변수의 긴 열로 다루고, 126행에서 엄밀히는 초등 도표가 M 의 원소를 이름으로 더한 언어의 이론 Th(M/M)이라고 적는다. 이 항목은 가산 구조만 다루고 전사 e : ℕ → D 로 매개 상수에 원소를 짝지어, 언어를 새로 만들지 않고 문장의 집합으로 적는다. 원자 문장과 그 부정으로 된 도표 Diag(M)은 types.tex 의 471행에 있고, Remark rem_diagram(475–482행)은 두 구조에 함께 드는 집합 A 가 M 에서 생성하는 부분구조에 대해, N 이 그 도표의 모형인 것과 그 부분구조가 N 의 부분구조인 것이 같다고 적는다((1)). Compactness Theorem for types(135–138행)는 무한 모형 M 안에서 유한하게 만족시킬 수 있는 타입이 M 을 초등적으로 품는 어떤 구조에서 실현된다는 것이고, (4)가 그 가산판이다. 157–165행의 정리는 서로 다른 변수들에 대한 x_i ≠ x_j 전체를 만족시켜 무한 구조를 더 큰 구조에 초등적으로 넣는다. (5)와 같은 발상이다. 167–173행의 연습문제는 p(x)가 M 안에서 유한하게 만족된다는 것이 p(x) ∪ Th(M/M)이 유한하게 만족된다는 것과 같음을 보이라고 한다. (4)의 가정과 닿는다."
  - ref: mathlib4-model-theory
    loc: "elementaryDiagram, ElementaryEmbedding.ofModelsElementaryDiagram, ElementaryMaps.lean:214–239; exists_elementaryEmbedding_card_eq_of_ge, Satisfiability.lean:211–234"
    checked: original
    note: "출처의 elementaryDiagram 은 구조의 원소를 상수로 더한 언어에서 참인 문장 전체이고, ofModelsElementaryDiagram 은 그 모형으로 가는 초등 매장이다((2)). exists_elementaryEmbedding_card_eq_of_ge 는 무한 구조를 더 큰 크기의 구조로 초등 매장하는 정리이고, 초등 도표에 콤팩트성을 쓴다. 이 항목의 (5)는 같은 길로 가산인 구조를 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어, 매개 상수 $\mathfrak{a}_n$, $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, 원자 논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장과 $\mathrm{Sent}_{L(\mathfrak{a})}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 축소와 확장은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이고, 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론과 $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, 옮긴 열 $h \circ \vec{a}$는 [[isomorphic-structures|구조의 동형]]의 것이고, 매장과 생성하는 부분구조는 [[substructure|부분구조와 매장]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어, $\mathfrak{M} = (D, I)$는 $L$-구조이고 $e : \mathbb{N} \to D$는 [[injective-surjective-bijective|전사]]이다. 이런 $e$가 있는 것은 정확히 $D$가 가산일 때이다. $e$가 단사일 것은 요구하지 않는다.

**이름 붙인 구조.** 모든 자연수 $n$에서 매개 상수 $\mathfrak{a}_n$의 해석이 $e(n)$인, $\mathfrak{M}$의 $L(\mathfrak{a})$로의 확장을 $\mathfrak{M}_e$로 쓴다. $D$의 원소마다 적어도 하나의 이름이 있고, 이름이 여럿일 수 있다.

**도표.** $L(\mathfrak{a})$-문장의 집합
$$
\begin{aligned}
&\operatorname{Dg}(\mathfrak{M}, e) \\
&= \{A \in \operatorname{Th}(\mathfrak{M}_e) : \\
&\qquad A \text{는 원자 문장이거나} \\
&\qquad \text{원자 문장의 부정이다}\}
\end{aligned}
$$
를 $e$에 대한 $\mathfrak{M}$의 **도표**(diagram)라 하고, $\operatorname{Th}(\mathfrak{M}_e)$를 $e$에 대한 $\mathfrak{M}$의 **초등 도표**(elementary diagram)라 한다.

다음이 성립한다.

1. (도표의 모형은 매장이다) $\mathfrak{B}$가 정의역이 $E$인 $L(\mathfrak{a})$-구조이면 다음 둘은 동치이다.
   - (가) $\mathfrak{B} \models \operatorname{Dg}(\mathfrak{M}, e)$이다.
   - (나) $\mathfrak{M}$에서 $\mathfrak{B}|_L$로의 매장 $h$로서 모든 자연수 $n$에서 $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$인 것이 있다.

   그런 $h$는 하나뿐이고 그 상은 $\{\mathfrak{a}_n^{\mathfrak{B}} : n \in \mathbb{N}\}$이다.
2. (초등 도표의 모형) $\mathfrak{B}$가 (1)과 같으면 다음 둘은 동치이다.
   - (가) $\mathfrak{B} \models \operatorname{Th}(\mathfrak{M}_e)$이다.
   - (나) 함수 $h : D \to E$로서, 모든 자연수 $n$에서 $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$이고, 모든 $n \ge 0$과 $n$-논리식인 모든 $L$-논리식 $A$와 $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 "$\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{B}|_L \models A[h \circ \vec{a}]$일 때"인 것이 있다.

   (나)의 $h$는 (1)의 매장이다.
3. (이론의 모형에 매장하기) $T$가 $L$-이론이면 다음 셋은 동치이다.
   - (가) $T \cup \operatorname{Dg}(\mathfrak{M}, e)$의 유한 부분집합은 모두 만족가능하다.
   - (나) $\mathfrak{M}$은 정의역이 가산인 $T$의 어떤 모형에 매장된다.
   - (다) 모든 자연수 $n$에서, $\{e(1), \dots, e(n)\}$이 생성하는 $\mathfrak{M}$의 부분구조는 $T$의 어떤 모형에 매장된다. 모형은 $n$마다 달라도 된다.
4. (유한 부분마다 만족시킬 수 있는 조건) $m \ge 0$이고 $\Phi$가 $m$-논리식인 $L(\mathfrak{a})$-논리식의 집합이라 하자. 모든 유한 부분집합 $\Phi_0 \subseteq \Phi$에 대하여 $D$의 원소의 길이 $m$인 열로서 $\mathfrak{M}_e$에서 $\Phi_0$의 모든 원소를 만족시키는 것이 있다고 하자. 그러면 정의역이 가산인 $\operatorname{Th}(\mathfrak{M}_e)$의 모형 $\mathfrak{B}$와 그 정의역의 원소의 길이 $m$인 열 $\vec{c}$로서, 모든 $A \in \Phi$에서 $\mathfrak{B} \models A[\vec{c}]$인 것이 있다.
5. (새 원소) $D$가 무한집합이면, 정의역 $E$가 가산인 $\operatorname{Th}(\mathfrak{M}_e)$의 모형 $\mathfrak{B}$로서, (2)의 $h$의 상이 $E$가 아닌 것이 있다.

가산이라는 가정은 두 곳에 쓰인다. 매개 상수는 $\mathfrak{a}_1, \mathfrak{a}_2, \dots$뿐이므로, 모든 원소에 이름을 붙이려면 전사 $e : \mathbb{N} \to D$가 있어야 한다. 또 $L(\mathfrak{a})$가 가산이므로 1차 논리의 콤팩트성 정리를 쓸 수 있다.
:::

:::english
Let $L$ be a language, $\mathfrak{M} = (D, I)$ an $L$-structure and $e : \mathbb{N} \to D$ a surjection. Such an $e$ exists if and only if $D$ is countable. It is not required to be injective.

**Naming the elements.** $\mathfrak{M}_e$ is the expansion of $\mathfrak{M}$ to $L(\mathfrak{a})$ in which the parameter $\mathfrak{a}_n$ is interpreted by $e(n)$, for every natural number $n$. Every element of $D$ has at least one name, possibly several.

**Diagrams.** The set $\operatorname{Dg}(\mathfrak{M}, e)$ of all $A \in \operatorname{Th}(\mathfrak{M}_e)$ that are atomic sentences or negations of atomic sentences is the **diagram** of $\mathfrak{M}$ with respect to $e$; $\operatorname{Th}(\mathfrak{M}_e)$ is the **elementary diagram** of $\mathfrak{M}$ with respect to $e$.

The following hold.

1. (Models of the diagram are embeddings) Let $\mathfrak{B}$ be an $L(\mathfrak{a})$-structure with domain $E$. The following are equivalent.
   - (a) $\mathfrak{B} \models \operatorname{Dg}(\mathfrak{M}, e)$.
   - (b) There is an embedding $h$ of $\mathfrak{M}$ into $\mathfrak{B}|_L$ with $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$ for all natural numbers $n$.

   Such an $h$ is unique, and its image is $\{\mathfrak{a}_n^{\mathfrak{B}} : n \in \mathbb{N}\}$.
2. (Models of the elementary diagram) With $\mathfrak{B}$ as in (1), the following are equivalent.
   - (a) $\mathfrak{B} \models \operatorname{Th}(\mathfrak{M}_e)$.
   - (b) There is a function $h : D \to E$ with $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$ for all natural numbers $n$ such that for all $n \ge 0$, all $L$-formulas $A$ that are $n$-formulas and all sequences $\vec{a}$ in $D$ of length $n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{B}|_L \models A[h \circ \vec{a}]$.

   The $h$ in (b) is the embedding of (1).
3. (Embedding into models of a theory) For an $L$-theory $T$ the following are equivalent.
   - (a) Every finite subset of $T \cup \operatorname{Dg}(\mathfrak{M}, e)$ is satisfiable.
   - (b) $\mathfrak{M}$ embeds into some model of $T$ with countable domain.
   - (c) For every natural number $n$, the substructure of $\mathfrak{M}$ generated by $\{e(1), \dots, e(n)\}$ embeds into some model of $T$, which may depend on $n$.
4. (Conditions that are finitely satisfiable) Let $m \ge 0$ and let $\Phi$ be a set of $L(\mathfrak{a})$-formulas that are $m$-formulas. Suppose that for every finite $\Phi_0 \subseteq \Phi$ some sequence in $D$ of length $m$ satisfies all elements of $\Phi_0$ in $\mathfrak{M}_e$. Then there are a model $\mathfrak{B}$ of $\operatorname{Th}(\mathfrak{M}_e)$ with countable domain and a sequence $\vec{c}$ of length $m$ in its domain with $\mathfrak{B} \models A[\vec{c}]$ for all $A \in \Phi$.
5. (New elements) If $D$ is infinite, there is a model $\mathfrak{B}$ of $\operatorname{Th}(\mathfrak{M}_e)$ with countable domain $E$ such that the image of the $h$ of (2) is not $E$.

Countability is used in two places. The only parameters are $\mathfrak{a}_1, \mathfrak{a}_2, \dots$, so naming all elements requires a surjection $e : \mathbb{N} \to D$; and $L(\mathfrak{a})$ is countable, so the compactness theorem for first-order logic applies.
:::

## 직관

연산표를 생각하면 됩니다. 구조의 원소마다 이름을 붙이고, "이 이름과 저 이름을 곱하면 그 이름이다", "이 이름과 저 이름은 다르다" 같은 사실을 빠짐없이 적은 것이 도표입니다. 다른 구조가 이 문장들을 모두 참으로 만들면, 그 안에서 이름이 가리키는 원소들은 처음 구조와 똑같이 행동합니다. 이름이 같은 원소끼리 짝지은 것이 매장입니다.

도표에는 다르다는 말도 들어 있어야 합니다. 등식만 적으면 다른 원소가 하나로 합쳐질 수 있기 때문입니다. 그래서 원자 문장의 부정을 함께 모읍니다.

쓸모는 콤팩트성과 만날 때 나옵니다. "$\mathfrak{M}$을 품는 $T$의 모형이 있는가"는 구조를 찾는 물음인데, 도표를 쓰면 "이 문장들의 집합에 모형이 있는가"가 되고, 유한 개씩만 확인하면 됩니다. 유한 개의 문장에는 이름이 유한 개만 나오므로, 원소 유한 개가 생성하는 부분만 보면 되는 셈입니다. (3)이 이 말을 정확히 적은 것입니다.

## 증명

:::idea
(1)과 (2)는 이름 $\mathfrak{a}_n$을 대입한 문장의 참과 원소 $e(n)$을 넣은 논리식의 만족이 같다는 것이다. (3)은 콤팩트성 정리이다. (4)는 매개 상수의 자리를 비우는 단사로 언어를 옮긴 뒤 원소의 열에 대한 콤팩트성을 쓴다. (5)는 (4)를 "이름 붙은 어느 원소와도 다르다"는 조건에 쓴 것이다.
:::

:::hint
$\mathfrak{B}$가 도표의 모형일 때 $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$로 함수가 정해지려면 $e(m) = e(n)$에서 무엇이 따라야 하는가?
:::

:::hint
도표의 유한 부분집합에 나오는 매개 상수의 번호가 모두 $n$ 이하이면, 나머지 매개 상수는 어떻게 해석해도 되는가?
:::

:::proof
다음을 먼저 적어 둔다. $A$가 $n$-논리식인 $L$-논리식이고 $i_1, \dots, i_n \in \mathbb{N}$이면 $A^\ast = A(\mathfrak{a}_{i_1}/x_1) \cdots (\mathfrak{a}_{i_n}/x_n)$은 $L(\mathfrak{a})$-문장이고, 모든 $L(\mathfrak{a})$-구조 $\mathfrak{B}$에서
$$
\begin{gathered}
\mathfrak{B} \models A^\ast \text{인 것은 정확히} \\
\mathfrak{B}|_L \models A[\mathfrak{a}_{i_1}^{\mathfrak{B}}, \dots, \mathfrak{a}_{i_n}^{\mathfrak{B}}] \text{일 때}
\end{gathered} \qquad (\ast)
$$
이다([[formula-with-parameters|원소를 넣은 논리식]]의 (5)의 (i)과 (9)의 (i)). $A$가 원자 논리식이면 $A^\ast$도 원자 논리식이다([[substitution-of-closed-terms|닫힌 항의 대입]]의 정의). 특히 $\mathfrak{B} = \mathfrak{M}_e$이면 오른쪽은 $\mathfrak{M} \models A[e(i_1), \dots, e(i_n)]$이다.

또 다음도 쓴다. 모든 $L(\mathfrak{a})$-문장 $C$는, 거기에 나오는 매개 상수의 번호가 모두 $n$ 이하이면, 어떤 $L$-논리식인 $n$-논리식 $A$의 $A(\mathfrak{a}_1/x_1) \cdots (\mathfrak{a}_n/x_n)$과 모든 $L(\mathfrak{a})$-구조에서 참이 같다. 증명은 다음과 같다. $C$에 나오는 변수의 번호가 모두 $l$ 이하인 $l$을 잡고, $C$에 나오는 $\mathfrak{a}_i$를 모두 $x_{l+i}$로 바꾼 기호열을 $C'$이라 하자. 항과 논리식에 대한 귀납에 의해 $C'$은 $L$-논리식이고, $\operatorname{FV}(C') \subseteq \{x_{l+1}, \dots, x_{l+n}\}$이며, 할당 $s$가 $1 \le i \le n$에서 $s(x_{l+i}) = \mathfrak{a}_i^{\mathfrak{B}}$를 만족하면 $C$의 부분이 되는 항의 값과 논리식의 만족은 바꾸기 전과 후가 같다. $C$의 양화사는 번호가 $l$ 이하인 변수만 묶으므로 양화사의 단계에서 $s[b/x_j]$로 바꾸어도 $x_{l+1}, \dots, x_{l+n}$에서의 값은 그대로이기 때문이다. 이제 $i > l$이면 $\tau(i) = i - l$, $i \le l$이면 $\tau(i) = 1$인 함수 $\tau$로 $A = C'_{\tau, n}$을 잡으면, 원소를 넣은 논리식의 (6)의 (i)에 의해 $A$는 $n$-논리식이고 $\mathfrak{B}|_L \models A[\mathfrak{a}_1^{\mathfrak{B}}, \dots, \mathfrak{a}_n^{\mathfrak{B}}]$인 것은 정확히 $\mathfrak{B} \models C$일 때이다. 같은 (6)의 (iii)에 의해 $C$가 원자 문장이면 $A$도 원자 논리식이다. $(\ast)$에 의해 주장이 성립한다. 이 사실을 $(\ast\ast)$로 부른다.

**(1)** (나)이면 (가)이다. $C$가 원자 $L(\mathfrak{a})$-문장이라 하고 $(\ast\ast)$의 원자 논리식 $A$를 잡자. [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (2)에 의해 $\mathfrak{M} \models A[e(1), \dots, e(n)]$인 것은 정확히 $\mathfrak{B}|_L \models A[\mathfrak{a}_1^{\mathfrak{B}}, \dots, \mathfrak{a}_n^{\mathfrak{B}}]$일 때이다. 그래서 $C$의 참은 $\mathfrak{M}_e$와 $\mathfrak{B}$에서 같고 $\neg C$도 그러하다. $\operatorname{Dg}(\mathfrak{M}, e)$의 원소는 $\mathfrak{M}_e$에서 참이므로 $\mathfrak{B}$에서 참이다.

(가)라 하자. $C$가 원자 문장이면 $C$와 $\neg C$ 가운데 $\mathfrak{M}_e$에서 참인 것이 도표의 원소이므로, $C$의 참은 $\mathfrak{M}_e$와 $\mathfrak{B}$에서 같다. $e(m) = e(n)$인 것은 $\mathfrak{M}_e \models \mathfrak{a}_m \doteq \mathfrak{a}_n$일 때이고, 이것은 $\mathfrak{a}_m^{\mathfrak{B}} = \mathfrak{a}_n^{\mathfrak{B}}$일 때이다. $e$가 전사이므로 $h(e(n)) = \mathfrak{a}_n^{\mathfrak{B}}$로 함수 $h : D \to E$가 정해진다. $A$가 원자 논리식인 $n$-논리식이고 $\vec{a} = \langle e(i_1), \dots, e(i_n) \rangle$이면 $(\ast)$의 $A^\ast$가 원자 문장이므로, $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{B}|_L \models A[h \circ \vec{a}]$일 때이다. $D$의 원소의 열은 모두 이런 꼴이므로 양화사 없는 논리식과 매장의 (3)에 의해 $h$는 매장이다. $e$가 전사이므로 $h$는 조건으로 하나로 정해지고 상은 진술과 같다.

**(2)** (가)이면 모든 $L(\mathfrak{a})$-문장의 참이 $\mathfrak{M}_e$와 $\mathfrak{B}$에서 같다([[theory-and-elementary-equivalence|이론과 초등 동치]]의 (2)). 특히 $\mathfrak{B}$는 도표의 모형이므로 (1)의 $h$가 있고, 원자 논리식일 때와 같이 모든 $n$-논리식 $A$의 $A^\ast$에 $(\ast)$를 쓰면 (나)가 나온다. (나)이면, $\mathfrak{M}_e$에서 참인 $L(\mathfrak{a})$-문장 $C$마다 $(\ast\ast)$의 $A$에서 $\mathfrak{M} \models A[e(1), \dots, e(n)]$이므로 $\mathfrak{B}|_L \models A[\mathfrak{a}_1^{\mathfrak{B}}, \dots, \mathfrak{a}_n^{\mathfrak{B}}]$이고 $\mathfrak{B} \models C$이다. (나)의 $h$는 양화사 없는 논리식과 매장의 (3)에 의해 매장이고, (1)의 유일성에 의해 (1)의 매장이다.

**(3)** (나)이면 (다)이다. 부분구조를 매장한 것은 매장이기 때문이다([[substructure|부분구조와 매장]]의 (2)).

(다)이면 (가)이다. $\Delta$가 $T \cup \operatorname{Dg}(\mathfrak{M}, e)$의 유한 부분집합이라 하자. $\Delta$의 유한 개의 원소에 나오는 매개 상수의 번호가 모두 $n$ 이하인 자연수 $n$을 잡는다. $\mathfrak{K}$가 $\{e(1), \dots, e(n)\}$이 생성하는 $\mathfrak{M}$의 부분구조, $h$가 $\mathfrak{K}$에서 $T$의 모형 $\mathfrak{C}$로의 매장이라 하자. $i \le n$이면 $\mathfrak{a}_i$를 $h(e(i))$로, $i > n$이면 $\mathfrak{a}_i$를 $h(e(1))$로 해석하여 $\mathfrak{C}$를 확장한 $L(\mathfrak{a})$-구조를 $\mathfrak{B}$라 하자. $T$의 문장은 $\mathfrak{B}$에서 참이다(구조의 축소와 확장의 (2)의 (iii)). $\Delta$에 드는 도표의 원소는 원자 문장 $C$이거나 $\neg C$이고, $(\ast\ast)$의 원자 논리식 $A$에 대하여 양화사 없는 논리식과 매장의 (2)를 $\mathfrak{K}$의 $\mathfrak{M}$으로의 포함과 $h$에 쓰면
$$
\begin{gathered}
\mathfrak{M} \models A[e(1), \dots, e(n)], \\
\mathfrak{K} \models A[e(1), \dots, e(n)], \\
\mathfrak{C} \models A[h(e(1)), \dots, h(e(n))]
\end{gathered}
$$
은 서로 같은 조건이다. 곧 $C$의 참은 $\mathfrak{M}_e$와 $\mathfrak{B}$에서 같다. 그래서 $\mathfrak{B} \models \Delta$이다.

(가)이면 (나)이다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)를 어휘 $L(\mathfrak{a})$에 쓰면 $T \cup \operatorname{Dg}(\mathfrak{M}, e)$의 모형 $\mathfrak{B}$로서 정의역이 가산인 것이 있다. (1)에 의해 $\mathfrak{M}$은 $T$의 모형 $\mathfrak{B}|_L$에 매장된다.

**(4)** 매개 상수와 원소가 있는 콤팩트성의 (2)의 증명에서처럼
$$
\begin{gathered}
\rho(f^k_j) = f^k_{2j}, \quad \rho(R^k_j) = R^k_{2j}, \\
\rho(\mathfrak{a}_j) = f^0_{2j-1}
\end{gathered}
$$
로 $L(\mathfrak{a})$의 기호를 옮기는 단사 $\rho$를 정하고 $L_1 = \rho(L(\mathfrak{a}))$이라 하자. $L_1$은 함수 기호와 관계 기호의 집합이므로 언어이다. 같은 항목의 (1)의 (iii)에 의해 $\mathfrak{M}_e = (\mathfrak{M}_1)_\rho$인, 정의역이 $D$인 $L_1$-구조 $\mathfrak{M}_1$이 있다. $T_1 = \operatorname{Th}(\mathfrak{M}_e)^\rho$, $\Phi_1 = \{A^\rho : A \in \Phi\}$로 두자. 같은 (1)의 (i), (ii)에 의해 $T_1$은 $L_1$-이론이고 $\Phi_1$의 원소는 $m$-논리식인 $L_1$-논리식이며, $\mathfrak{M}_1 \models T_1$이다. $\Phi_1$의 유한 부분집합은 $\Phi$의 어떤 유한 부분집합 $\Phi_0$의 원소를 옮긴 것으로 이루어지므로([[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)), 가정이 주는 열이 $\mathfrak{M}_1$에서 그 모든 원소를 만족시킨다. 따라서 매개 상수와 원소가 있는 콤팩트성의 (4)를 $L_1$, $T_1$, $\Phi_1$에 쓸 수 있고, 정의역이 가산인 $T_1$의 모형 $\mathfrak{B}_1$과 $\Phi_1$의 모든 원소를 만족시키는 열 $\vec{c}$가 있다. $\mathfrak{B} = (\mathfrak{B}_1)_\rho$로 두면 같은 (1)의 (ii)에 의해 $\mathfrak{B} \models \operatorname{Th}(\mathfrak{M}_e)$이고 모든 $A \in \Phi$에서 $\mathfrak{B} \models A[\vec{c}]$이다.

**(5)** $m = 1$이고 $\Phi = \{\neg\, x_1 \doteq \mathfrak{a}_n : n \in \mathbb{N}\}$이라 하자. $\Phi$의 유한 부분집합에 나오는 매개 상수는 유한 개이고 $D$는 무한집합이므로, 그 매개 상수들이 $\mathfrak{M}_e$에서 가리키는 유한 개의 원소가 아닌 $d \in D$가 있다. 이 $d$는 그 유한 부분집합의 모든 원소를 만족시킨다. (4)가 주는 $\mathfrak{B}$와 $c$에서 $c$는 어느 $\mathfrak{a}_n^{\mathfrak{B}}$와도 다르고, (1)에 의해 $h$의 상은 $\{\mathfrak{a}_n^{\mathfrak{B}} : n \in \mathbb{N}\}$이다.

첫머리의 "이런 $e$가 있는 것은 정확히 $D$가 가산일 때"는, $e$가 있으면 $D = e(\mathbb{N})$이 가산이고([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i)), 공집합이 아닌 가산집합으로의 전사 $\mathbb{N} \to D$가 있다는 것(부분구조와 매장의 (5)의 (iii)의 증명)이다.
:::

## 예시와 반례

:::example[원소가 두 개인 순서의 도표]
$L = L_<$, $D = \{0, 1\}$에 보통의 순서를 주고 $e(1) = 0$, $n \ge 2$에서 $e(n) = 1$이라 합시다. 도표에는 $\mathfrak{a}_1 \mathrel{\dot{<}} \mathfrak{a}_2$, $\neg\, \mathfrak{a}_2 \mathrel{\dot{<}} \mathfrak{a}_1$, $\neg\, \mathfrak{a}_1 \doteq \mathfrak{a}_2$, $\mathfrak{a}_2 \doteq \mathfrak{a}_3$ 등이 듭니다. $e$가 단사가 아니어서 이름이 여럿인 원소가 있지만, 두 이름이 같은 원소를 가리킨다는 것도 도표에 적혀 있으므로 $h$가 잘 정해집니다. $(\mathbb{Z}, <)$에서 $\mathfrak{a}_1$을 $3$으로, 나머지 매개 상수를 모두 $7$로 해석하면 이 도표의 모형이고, $h(0) = 3$, $h(1) = 7$입니다.
:::

:::example[가산 순서집합을 전순서에 넣기]
$(D, \preceq)$가 공집합이 아닌 가산집합 위의 [[partial-order|부분순서]]이고, 그 엄격한 부분 $\prec$로 만든 $L_<$-구조가 $\mathfrak{M}$이라 합시다. 두 원소 $a$, $b$가 $a \ne b$이고 $a \prec b$도 $b \prec a$도 아니면, $\neg\, \mathfrak{a}_i \mathrel{\dot{<}} \mathfrak{a}_j$, $\neg\, \mathfrak{a}_j \mathrel{\dot{<}} \mathfrak{a}_i$, $\neg\, \mathfrak{a}_i \doteq \mathfrak{a}_j$가 모두 도표에 들므로($e(i) = a$, $e(j) = b$) $T_{\mathrm{lin}}$과 함께 만족시킬 수 없습니다. 견줄 수 없는 두 원소가 있으면 $\mathfrak{M}$은 전순서에 매장되지 않습니다. 도표에서 $\mathfrak{a}_i \mathrel{\dot{<}} \mathfrak{a}_j$ 꼴의 문장과 $\neg\, \mathfrak{a}_i \doteq \mathfrak{a}_j$ 꼴의 문장만 남기면, 순서를 지키는 단사로 전순서에 넣는 물음이 됩니다. 어떤 문장을 모으는지에 따라 얻는 함수가 달라집니다.
:::

:::example[정수의 순서를 품는 다른 가산 구조]
$\mathfrak{M} = (\mathbb{Z}, <)$에 (5)를 쓰면, 가산 구조 $\mathfrak{B}|_L$과 모든 $L_<$-논리식의 만족을 지키는 $h$로서 $h(\mathbb{Z})$ 밖의 원소 $c$가 있는 것을 얻습니다. $\mathfrak{B}|_L$은 전순서이고, "$x_1$과 $x_2$ 사이에 원소가 없다"도 지켜지므로 $h(k)$와 $h(k+1)$ 사이에는 아무 원소도 없습니다. 그래서 $c$는 모든 $h(k)$보다 크거나 모든 $h(k)$보다 작습니다. 큰 쪽이라면 $c$의 바로 앞 원소도 있고 그것 역시 모든 $h(k)$보다 큽니다.
:::

:::counterexample[도표의 모형이지만 초등 도표의 모형이 아닌 것]
$\mathfrak{M} = (\mathbb{Z}_{\ge 0}, <)$, $e(n) = n - 1$이라 하고, $(\mathbb{Z}, <)$에서 $\mathfrak{a}_n$을 $n - 1$로 해석한 구조를 $\mathfrak{B}$라 합시다. $\mathfrak{B}$는 도표의 모형입니다. 문장 $\forall x_1\, \neg\, x_1 \mathrel{\dot{<}} \mathfrak{a}_1$은 $\mathfrak{M}_e$에서 참이고 $\mathfrak{B}$에서 거짓이므로 $\mathfrak{B}$는 초등 도표의 모형이 아닙니다.
:::

## 확인 질문

:::check[$D$가 유한집합이면 (5)는 어떻게 되는가?]
$D$가 원소를 $k$개 가지면 "원소가 정확히 $k$개이다"라는 문장이 $\operatorname{Th}(\mathfrak{M}_e)$의 원소이므로, 그 모형의 정의역도 원소를 $k$개 갖습니다. $h$는 단사이므로 상은 모형의 정의역 전체입니다. 그래서 (5)의 결론은 거짓이고, 무한집합이라는 가정이 필요합니다.
:::

:::check[(3)의 (다)에서 부분구조마다 모형이 달라도 되는 까닭은 무엇인가?]
$T \cup \operatorname{Dg}(\mathfrak{M}, e)$의 유한 부분집합 하나를 만족시키는 데에는 모형 하나면 충분하고, 콤팩트성 정리의 가정은 유한 부분집합마다 모형이 있다는 것뿐이기 때문입니다. 이 모형들을 이어 붙이는 일은 하지 않습니다. 모두를 한꺼번에 만족시키는 모형은 콤팩트성 정리가 새로 줍니다.
:::

:::check[도표에서 원자 문장의 부정을 빼면 (1)의 (가)에서 (나)로 가는 증명의 어디가 깨지는가?]
$C$의 참이 두 구조에서 같다는 단계에서 $\mathfrak{M}_e$에서 거짓인 원자 문장 $C$가 $\mathfrak{B}$에서 거짓이라는 것을 알 수 없게 됩니다. 정의역이 $\{0\}$이고 관계 기호가 모두 $D^{\{1, \dots, k\}}$ 전체로 해석되는 구조에서 매개 상수를 모두 $0$으로 해석하면, 모든 원자 문장이 $\bot$을 빼고 참입니다. 이 구조는 어떤 $\mathfrak{M}$에서든 참인 원자 문장을 모두 참으로 만들지만, $D$의 원소가 둘 이상이면 $\mathfrak{M}$은 여기에 매장되지 않습니다.
:::

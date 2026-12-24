---
title: 원자 모형
title_en: Atomic models
aliases: [atomic model, countable atomic model, prime model]
kind: definition
field: logic-foundations
msc: ["03C15", "03C50"]
level: undergrad
summary: 원소의 열의 타입이 모두 고립되는 구조를 원자 모형이라 한다. 초등 동치인 가산 원자 모형은 서로 동형이고, 정의역에 번호나 정렬 순서를 줄 수 있는 모든 모형에 초등 매장된다. 가산 모형마다 초등 매장되는 구조는 가산 원자 모형뿐이라는 것과 원자 모형이 있기 위한 조건을 타입 생략 정리로 증명한다.
requires: [type-of-a-tuple, isolated-type, omitting-types-theorem, first-order-language, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, elementary-substructure, elementary-substructure-from-a-well-ordering, tarski-vaught-test, isomorphic-structures, partial-isomorphism, back-and-forth-theorem, extension-order-on-partial-functions, countably-infinite-set, operations-on-countable-sets, well-ordered-set, dense-linear-order-without-endpoints, cantor-theorem-on-countable-dense-orders, orders-and-graphs-as-structures, extension-axioms-for-graphs, rado-graph, nonstandard-model-of-arithmetic]
sources:
  - ref: zambella-creche-model-theory
    loc: "Countable models 장, Prime and atomic models 절, countable.tex:183–302; Countable categoricity 절의 Exercise ex_omega_cat_sat=atomic, countable.tex:376–382; Small theories 절, countable.tex:589–601"
    checked: original
    note: "출처는 매개변수의 집합 A 위에서 atomic 과 prime 을 정의한다. prime 은 A 를 포함하는 모든 모형에 A 를 고정하는 초등 매장이 있다는 것이다. 이 항목은 매개변수를 두지 않는다. Proposition prop_atomic_extension(235–245행)이 (2), Proposition prop_atomic_unique(250–256행)가 (3), 가산이고 atomic 인 것과 prime 인 것이 같다는 Proposition(258–275행)이 (4)와 (5), Proposition prop_idolated_type_dense(277–302행)가 (6)이다. 출처의 prime 은 모든 모형을 말하고, (4)는 정의역이 가산이거나 정렬할 수 있는 모형만 말한다. (6)에서 원자 모형을 얻는 방법이 다르다. 출처는 포화된 모형 안에서 고립된 원소를 하나씩 골라 모형을 만들고, 이 항목은 고립되지 않는 집합들을 한꺼번에 생략한다. 589–601행은 타입이 가산 개뿐인 이론에 원자 모형이 있다는 명제이고, (6)의 (다)에 해당하는 조건을 확인하여 증명한다. 376–382행의 연습문제는 가산 범주적인 것과, 포화되고 원자인 가산 모형이 있는 것이 같음을 보이라는 것이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, $n$-논리식은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, 이론, $\operatorname{Th}(\mathfrak{M})$, 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. $T$에서 실현가능, $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$, $\operatorname{Tp}_n(T)$는 [[type-of-a-tuple|타입]]의 것이고, $T$에서 고립된다는 말은 [[isolated-type|고립된 타입]]의 것이다. 동형사상은 [[isomorphic-structures|구조의 동형]], 자기동형사상은 [[tarski-vaught-test|타르스키–보트 판정]], 초등 매장은 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 정렬할 수 있다는 말은 [[well-ordered-set|정렬집합]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론이고, 논리식은 $L$-논리식, 구조는 $L$-구조이며, $\mathfrak{M}$, $\mathfrak{M}'$은 정의역이 $D$, $D'$인 구조이다.

**원자 모형.** 모든 정수 $n \ge 0$과 $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$가 $\operatorname{Th}(\mathfrak{M})$에서 고립될 때 $\mathfrak{M}$을 **원자 모형**(atomic model)이라 한다. 이 말은 원자 논리식과 관계가 없다.

다음이 성립한다.

1. (판정)
   - (i) $\mathfrak{M}$이 원자 모형인 것은 정확히, 모든 $n \ge 0$과 $D$의 원소의 길이 $n$인 모든 열 $\vec{a}$에 대하여 $\mathfrak{M} \models A[\vec{a}]$인 $n$-논리식 $A$로서 다음을 만족하는 것이 있을 때이다: $\mathfrak{M} \models B[\vec{a}]$인 모든 $n$-논리식 $B$에서 $\mathfrak{M} \models \forall x_1 \cdots \forall x_n (A \to B)$이다.
   - (ii) $T$가 모든 문장을 가르고 $\mathfrak{M}$이 $T$의 모형이면, $\mathfrak{M}$이 원자 모형인 것은 정확히 $D$의 원소의 유한한 길이의 모든 열의 타입이 $T$에서 고립될 때이다.
2. (원소 하나 더 옮기기) $\mathfrak{M}$이 원자 모형이고 $\mathfrak{M} \equiv \mathfrak{M}'$이며, $D$와 $D'$의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{a}'$의 타입이 $\mathfrak{M}$과 $\mathfrak{M}'$에서 같다고 하자. 그러면 모든 $b \in D$에 대하여 $\operatorname{tp}_{\mathfrak{M}}(\vec{a} \frown \langle b \rangle) = \operatorname{tp}_{\mathfrak{M}'}(\vec{a}' \frown \langle b' \rangle)$인 $b' \in D'$이 있다.
3. (하나뿐이다) $\mathfrak{M}$과 $\mathfrak{M}'$이 원자 모형이고 $D$, $D'$이 가산이며 $\mathfrak{M} \equiv \mathfrak{M}'$이면 둘은 동형이다. 더욱이 $D$와 $D'$의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{a}'$의 타입이 같으면, $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상 $H$로서 $H \circ \vec{a} = \vec{a}'$인 것이 있다. 특히 정의역이 가산인 원자 모형에서 타입이 같은 두 열은 어떤 자기동형사상이 한쪽을 다른 쪽으로 옮긴다.
4. (초등 매장) $\mathfrak{M}$이 원자 모형이고 $D$가 가산이며 $\mathfrak{M} \equiv \mathfrak{M}'$이라 하자. $D'$이 가산이거나 $D'$을 정렬할 수 있으면 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 초등 매장이 있다.
5. (모든 가산 모형에 들어가는 구조) 다음은 서로 동치이다.
   - (가) $\mathfrak{M}$은 원자 모형이고 $D$는 가산이다.
   - (나) 정의역이 가산이고 $\mathfrak{M}$과 초등 동치인 모든 구조 $\mathfrak{K}$에 대하여 $\mathfrak{M}$에서 $\mathfrak{K}$로의 초등 매장이 있다.
6. (있을 조건) $T$가 만족가능하고 모든 문장을 가르면 다음은 서로 동치이다.
   - (가) $T$의 모형인 원자 모형이 있다.
   - (나) $T$의 모형이고 정의역이 가산인 원자 모형이 있다.
   - (다) 모든 $n \ge 0$과, $\{A\}$가 $T$에서 실현가능한 모든 $n$-논리식 $A$에 대하여, $A$를 원소로 갖고 $T$에서 고립된 $p \in \operatorname{Tp}_n(T)$가 있다.
:::

:::english
Let $L$ be a language and $T$ an $L$-theory. Formulas are $L$-formulas, structures are $L$-structures, and $\mathfrak{M}$, $\mathfrak{M}'$ are structures with domains $D$, $D'$.

**Atomic models.** $\mathfrak{M}$ is an **atomic model** if for all integers $n \ge 0$ and all sequences $\vec{a}$ of length $n$ in $D$, $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$ is isolated in $\operatorname{Th}(\mathfrak{M})$. The term has nothing to do with atomic formulas.

The following hold.

1. (Criteria)
   - (i) $\mathfrak{M}$ is an atomic model if and only if for all $n \ge 0$ and all sequences $\vec{a}$ of length $n$ in $D$ there is an $n$-formula $A$ with $\mathfrak{M} \models A[\vec{a}]$ such that $\mathfrak{M} \models \forall x_1 \cdots \forall x_n (A \to B)$ for every $n$-formula $B$ with $\mathfrak{M} \models B[\vec{a}]$.
   - (ii) If $T$ decides every sentence and $\mathfrak{M}$ is a model of $T$, then $\mathfrak{M}$ is an atomic model if and only if the types of all sequences of finite length in $D$ are isolated in $T$.
2. (Moving one more element) Let $\mathfrak{M}$ be an atomic model, $\mathfrak{M} \equiv \mathfrak{M}'$, and let sequences $\vec{a}$, $\vec{a}'$ of length $n$ in $D$ and $D'$ have the same type in $\mathfrak{M}$ and $\mathfrak{M}'$. Then for every $b \in D$ there is $b' \in D'$ with $\operatorname{tp}_{\mathfrak{M}}(\vec{a} \frown \langle b \rangle) = \operatorname{tp}_{\mathfrak{M}'}(\vec{a}' \frown \langle b' \rangle)$.
3. (Uniqueness) If $\mathfrak{M}$ and $\mathfrak{M}'$ are atomic models, $D$ and $D'$ are countable and $\mathfrak{M} \equiv \mathfrak{M}'$, then they are isomorphic. Moreover, if sequences $\vec{a}$, $\vec{a}'$ of length $n$ in $D$ and $D'$ have the same type, there is an isomorphism $H$ from $\mathfrak{M}$ to $\mathfrak{M}'$ with $H \circ \vec{a} = \vec{a}'$. In particular, in an atomic model with countable domain, any two sequences of the same type are carried one to the other by an automorphism.
4. (Elementary embeddings) Let $\mathfrak{M}$ be an atomic model with $D$ countable and $\mathfrak{M} \equiv \mathfrak{M}'$. If $D'$ is countable or can be well-ordered, there is an elementary embedding of $\mathfrak{M}$ into $\mathfrak{M}'$.
5. (Structures that embed in every countable model) The following are equivalent.
   - (a) $\mathfrak{M}$ is an atomic model and $D$ is countable.
   - (b) For every structure $\mathfrak{K}$ with countable domain that is elementarily equivalent to $\mathfrak{M}$ there is an elementary embedding of $\mathfrak{M}$ into $\mathfrak{K}$.
6. (Existence) If $T$ is satisfiable and decides every sentence, the following are equivalent.
   - (a) $T$ has a model that is an atomic model.
   - (b) $T$ has a model that is an atomic model with countable domain.
   - (c) For all $n \ge 0$ and every $n$-formula $A$ such that $\{A\}$ is realizable in $T$, there is $p \in \operatorname{Tp}_n(T)$ that contains $A$ and is isolated in $T$.
:::

## 직관

모든 문장을 가르는 이론의 모형은 고립된 타입을 피할 수 없습니다. 원자 모형은 거기서 멈춘 모형입니다. 피할 수 없는 타입만 실현하고 다른 타입은 하나도 실현하지 않습니다.

이런 모형의 원소는 유한한 말로 소개됩니다. 어느 열이든 논리식 하나가 그 타입을 정하므로, 같은 문장이 참인 다른 구조로 원소를 옮길 때 그 논리식을 만족시키는 원소를 찾기만 하면 됩니다. 무한히 많은 조건을 한꺼번에 맞출 필요가 없습니다. (2)가 이 일을 하고, 이것을 되풀이하는 왔다 갔다 하기로 (3)과 (4)를 얻습니다.

(5)는 원자 모형을 바깥에서 본 것입니다. 가산 모형 어디에나 들어가는 구조는 모든 가산 모형에 공통으로 있는 타입만 가질 수 있고, 타입 생략 정리에 의해 그런 타입은 고립된 것뿐입니다.

## 성질의 증명

:::proof
**(1)** (i) $\operatorname{Th}(\mathfrak{M})$의 귀결인 문장은 정확히 $\mathfrak{M}$에서 참인 문장이다([[theory-and-elementary-equivalence|이론과 초등 동치]]의 (2)). $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$를 고립시키는 $A$는 [[isolated-type|고립된 타입]]의 (1)의 (나)에 의해 이 타입의 원소이고, $\mathfrak{M} \models A[\vec{a}]$이면 $\{A\}$는 $\operatorname{Th}(\mathfrak{M})$에서 실현가능하다. 그래서 (i)의 조건은 고립의 정의를 $\mathfrak{M}$에 대한 말로 옮긴 것이다. (ii)는 고립된 타입의 (6)이다.

**(2)** $E$가 $\operatorname{Th}(\mathfrak{M})$에서 $q = \operatorname{tp}_{\mathfrak{M}}(\vec{a} \frown \langle b \rangle)$를 고립시킨다고 하자. $E \in q$이므로 $\exists x_{n+1} E$는 $\vec{a}$의 타입의 원소이고, 따라서 $\vec{a}'$의 타입의 원소이다. 그래서 $\mathfrak{M}' \models E[\vec{a}', b']$인 $b' \in D'$이 있다. $\mathfrak{M}'$은 $\operatorname{Th}(\mathfrak{M})$의 모형이므로 $\vec{a}' \frown \langle b' \rangle$의 타입은 $E$를 원소로 갖는 $\operatorname{Th}(\mathfrak{M})$의 $(n+1)$-타입이고, 고립된 타입의 (1)의 (다)에 의해 $q$이다.

**(3)** $\mathcal{I}$를, $n \ge 0$이고 $D$와 $D'$의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{a}'$의 타입이 같은 $\{(a_1, a'_1), \dots, (a_n, a'_n)\}$ 전체의 집합이라 하자. [[type-of-a-tuple|타입]]의 (7)에 의해 $\mathcal{I}$의 원소는 [[partial-isomorphism|유한 부분 동형사상]]이다. $n = 0$일 때 두 열의 타입은 $\operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{M}')$이므로 $\emptyset \in \mathcal{I}$이다. $\mathcal{I}$의 원소와 $b \in D$가 주어지면 (2)의 $b'$을 써서 $(b, b')$을 더한 것이 $\mathcal{I}$의 원소이고, $b' \in D'$이 주어지면 $\mathfrak{M}$과 $\mathfrak{M}'$을 바꾼 (2)를 쓴다. 그래서 $\mathcal{I}$는 왔다 갔다 하기 조건을 만족한다. [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (3)에 의해 $\mathcal{I}$의 모든 원소가 동형사상으로 넓어진다. 끝 문장은 $\mathfrak{M} = \mathfrak{M}'$인 경우이다.

**(4)** $D'$이 가산이라 하자. (3)의 $\mathcal{I}$를 잡으면 $\emptyset \in \mathcal{I}$이고 $\mathcal{I}$는 앞으로 조건을 만족한다. 왔다 갔다 하기 정리의 (4)에 의해, $D$의 모든 유한 부분집합 $F$에 대하여 $F \subseteq \operatorname{dom} h$이고 $h \subseteq H$인 $h \in \mathcal{I}$가 있는 매장 $H : D \to D'$이 있다. $\operatorname{dom} h$와 $h \subseteq H$의 뜻은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. $\vec{a}$가 $D$의 원소의 길이 $n$인 열이라 하자. $F = \{a_1, \dots, a_n\}$에 대한 $h$를 잡고, $h = \{(c_1, c'_1), \dots, (c_m, c'_m)\}$이라 하자. 여기서 $\vec{c}$와 $\vec{c}'$의 타입은 같다. $i$마다 $a_i = c_{\sigma(i)}$인 가장 작은 $\sigma(i)$를 잡으면 $H(a_i) = c'_{\sigma(i)}$이다. 타입의 (6)에 의해 $\vec{a}$와 $H \circ \vec{a}$의 타입이 같고, 타입의 (5)에 의해 $H$는 초등 매장이다.

$D'$을 정렬할 수 있다고 하자. [[elementary-substructure-from-a-well-ordering|정렬이 주어진 구조의 초등 부분구조]]의 (3)을 $S = \emptyset$에 쓰면 정의역이 가산인 $\mathfrak{M}'$의 초등 부분구조 $\mathfrak{K}$가 있다. $\mathfrak{K} \equiv \mathfrak{M}' \equiv \mathfrak{M}$이므로 앞의 경우에 의해 $\mathfrak{M}$에서 $\mathfrak{K}$로의 초등 매장이 있고, 이것은 [[elementary-substructure|초등 부분구조와 초등 매장]]의 (3)에 의해 $\mathfrak{M}'$으로의 초등 매장이다.

**(5)** (가)⇒(나)는 (4)이다. (나)를 가정하자. 이론과 초등 동치의 (5)에 의해 정의역이 가산이고 $\mathfrak{M}$과 초등 동치인 구조가 있고, 그리로의 초등 매장은 단사이므로 $D$는 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)). $\mathfrak{M}$이 원자 모형이 아니라고 하면, $\operatorname{Th}(\mathfrak{M})$에서 고립되지 않는 $p = \operatorname{tp}_{\mathfrak{M}}(\vec{a})$가 있다. [[omitting-types-theorem|타입 생략 정리]]의 (1)에 의해 $p$를 생략하고 정의역이 가산인 $\operatorname{Th}(\mathfrak{M})$의 모형 $\mathfrak{K}$가 있고, (나)에 의해 초등 매장 $h$가 $\mathfrak{M}$에서 $\mathfrak{K}$로 있다. 그러면 타입의 (5)에 의해 $h \circ \vec{a}$가 $\mathfrak{K}$에서 $p$를 실현하므로 모순이다.

**(6)** (나)⇒(가)는 분명하다. (가)⇒(다). $\mathfrak{M}$이 $T$의 모형인 원자 모형이고 $\{A\}$가 $T$에서 실현가능하면, 타입의 (8)의 (ii)에 의해 $\mathfrak{M}$의 어떤 열 $\vec{a}$가 $A$를 만족시킨다. $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$가 (다)의 $p$이다((1)의 (ii)).

(다)⇒(나). 정수 $n \ge 0$마다 $\Phi_n$을, $T$의 어떤 $n$-타입을 $T$에서 고립시키는 $n$-논리식 $A$의 부정 $\neg A$ 전체의 집합이라 하자. $\Phi_n$은 $T$에서 고립되지 않는다. $G$가 고립시킨다고 하자. $\{G\}$는 실현가능하므로 (다)에 의해 $G \in p$이고 고립된 $p \in \operatorname{Tp}_n(T)$가 있다. $p$를 고립시키는 $A$를 잡으면 $\neg A \in \Phi_n$이므로 $T \models \forall x_1 \cdots \forall x_n (G \to \neg A)$이고, 타입의 (2)의 (ii)에 의해 $\neg A \in p$이다. 그런데 $A \in p$이므로 모순이다.

자연수 $k$에 $k - 1$과 $\Phi_{k-1}$을 대응시키는 함수에 타입 생략 정리의 (2)를 쓰면, 모든 $\Phi_n$을 생략하고 정의역이 가산인 $T$의 모형 $\mathfrak{M}$이 있다. $\vec{a}$가 그 정의역의 원소의 길이 $n$인 열이면 $\vec{a}$는 $\Phi_n$을 실현하지 않으므로, 어떤 $n$-타입 $p$를 고립시키는 어떤 $A$를 만족시킨다. 고립된 타입의 (1)의 (다)에 의해 $\vec{a}$의 타입은 $p$이고, 고립된다. (1)의 (ii)에 의해 $\mathfrak{M}$은 원자 모형이다.
:::

## 예시와 반례

:::example[끝점 없는 조밀 순서]
$T_{\mathrm{dlo}}$([[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]])의 모형은 모두 원자 모형입니다. 열 $\vec{a}$가 주어지면, $a_i \prec a_j$인 $(i, j)$에서 $x_i \mathrel{\dot{<}} x_j$, 그 밖의 $(i, j)$에서 $\neg\, x_i \mathrel{\dot{<}} x_j$를 모두 이은 유한 연언 $A$를 봅니다. $T_{\mathrm{dlo}}$의 모형에서 $A$를 만족시키는 열은 그 항목의 (5)의 (ii)에 의해 $\vec{a}$와 타입이 같습니다. $(\mathbb{Q}, \le)$는 정의역이 가산인 원자 모형입니다. $(\mathbb{R}, \le)$로의 초등 매장은 (4)를 쓰지 않아도 바로 보입니다. 모든 유리수를 그대로 보내는 함수가 놓인 순서를 지키고, 따라서 타입을 지키기 때문입니다.
:::

:::example[라도 그래프]
[[rado-graph|라도 그래프]]를 구조로 본 $\mathfrak{G}_{\mathrm{Ra}}$는 원자 모형입니다. $\mathfrak{M}$, $\mathfrak{M}'$이 $T_{\mathrm{rg}}$의 모형이고 $h$가 그 사이의 유한 부분 동형사상이라 합시다. $\mathfrak{M}$의 원소 $a \notin \operatorname{dom} h$에 대하여, $\operatorname{dom} h$의 원소 가운데 $a$와 인접한 것들의 $h$에 의한 상을 $U$, 인접하지 않은 것들의 상을 $W$라 하면 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (1)에 의해 $(U, W)$에 맞는 꼭짓점 $a'$이 있고, [[partial-isomorphism|부분 동형사상]]의 (3)의 (iii)에 의해 $h \cup \{(a, a')\}$도 부분 동형사상입니다. $\mathfrak{M}$과 $\mathfrak{M}'$을 바꾸어도 같으므로 유한 부분 동형사상 전체의 집합은 왔다 갔다 하기 조건을 만족합니다.

그래서 [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (1)에 의해, 같음과 인접이 똑같은 두 열은 타입이 같습니다. 라도 그래프의 (5)에 의해 $\mathfrak{G}_{\mathrm{Ra}}$는 $T_{\mathrm{rg}}$의 모형이고 $\operatorname{Th}(\mathfrak{G}_{\mathrm{Ra}})$의 모형도 그러하므로, 열 $\vec{a}$의 타입은 성분 사이의 같음과 인접을 적은 유한 연언이 고립시킵니다. (3)에 의해, 라도 그래프에서 원소가 같은 꼴로 이어진 두 열은 자기동형사상으로 옮겨집니다.
:::

:::example[산술의 표준 모형]
$\mathfrak{N}$은 원자 모형입니다. 열 $\langle k_1, \dots, k_n \rangle$의 타입은 $\bigwedge_{i=1}^{n} x_i \doteq \underline{k_i}$가 고립시킵니다. $\underline{k}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항입니다. (4)에 의해 $\mathfrak{N}$은 $\operatorname{Th}(\mathfrak{N})$의 모든 가산 모형에 초등 매장되고, (3)에 의해 정의역이 가산인 산술의 비표준 모형은 원자 모형이 아닙니다. 원자 모형이라면 $\mathfrak{N}$과 동형이어야 하기 때문입니다.
:::

:::counterexample[가산이 아닌 원자 모형 둘]
$(\mathbb{R}, \le)$와 $(\mathbb{R} - \{0\}, \le)$를 $L_<$-구조로 본 것은 $T_{\mathrm{dlo}}$의 모형이므로 초등 동치인 원자 모형이고 두 정의역 사이에 전단사가 있습니다. 그런데 [[cantor-theorem-on-countable-dense-orders|가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리]]의 (6)과 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)에 의해 둘은 동형이 아닙니다. (3)에서 가산이라는 가정을 빼면 결론이 거짓일 수 있습니다.
:::

## 확인 질문

:::check[정의역이 유한집합인 구조는 원자 모형인가?]
그렇습니다. $D$가 유한집합이면 길이 $n$인 열이 유한 개이고, [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (6)의 (ii)에 의해 $\operatorname{Th}(\mathfrak{M})$의 모형은 모두 $\mathfrak{M}$과 동형입니다. 그래서 $\operatorname{Tp}_n(\operatorname{Th}(\mathfrak{M}))$은 $\mathfrak{M}$에서 나오는 타입만 원소로 갖는 유한집합이고, [[isolated-type|고립된 타입]]의 (4)에 의해 그 원소는 모두 고립됩니다.
:::

:::check[원자 모형의 초등 부분구조는 원자 모형인가?]
그렇습니다. $\mathfrak{K}$가 $\mathfrak{M}$의 초등 부분구조이면 $\operatorname{Th}(\mathfrak{K}) = \operatorname{Th}(\mathfrak{M})$이고, [[type-of-a-tuple|타입]]의 (5)에 의해 $\mathfrak{K}$의 원소의 열의 타입은 $\mathfrak{M}$에서와 같으므로 고립됩니다.
:::

:::check[(4)에서 $D'$이 가산도 아니고 정렬할 수 있는지도 모르면 무엇을 말할 수 있는가?]
(4)는 그런 $\mathfrak{M}'$에 대해 아무 말도 하지 않습니다. (2)는 $D'$에 대한 가정 없이 성립하므로 $\mathfrak{M}$의 원소를 유한 개까지는 타입을 지키며 옮길 수 있습니다. 끝까지 이어 가려면 단계마다 $b'$ 하나를 정하는 규칙이 있어야 하고, 번호나 정렬 순서가 그 규칙을 줍니다.
:::

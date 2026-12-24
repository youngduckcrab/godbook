---
title: 가산 범주적 이론과 보트의 판정
title_en: Countably categorical theories and Vaught's test
aliases: [가산 범주성, 보트의 판정법, countably categorical theory, omega-categorical theory, aleph-zero categorical theory, Vaught's test, Łoś–Vaught test]
kind: theorem
field: logic-foundations
msc: ["03C35", "03C07"]
level: undergrad
summary: 정의역이 가산 무한인 모형이 있고 그런 모형이 모두 동형인 이론을 가산 범주적이라 한다. 모형이 모두 무한한 가산 범주적 이론은 모든 문장을 가른다. 끝점 없는 조밀 순서의 이론이 그 예이고, 그 귀결은 유리수의 순서에서 참인 문장이자 실수의 순서에서 참인 문장이다. 거꾸로는 성립하지 않는다.
requires: [theories-that-decide-every-sentence, cantor-theorem-on-countable-dense-orders, dense-linear-order-without-endpoints, theory-and-elementary-equivalence, sentences-about-size, first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, isomorphic-structures, orders-and-graphs-as-structures, countably-infinite-set, finite-set, equal-cardinality, nonstandard-model-of-arithmetic]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, λ-categorical 의 정의, Corollary corol_DLO_omegacat, Proposition thm_categorical->complete 와 그 증명, Exercise ex_dlo_notcategorical, Exercise VaughtEsempio3modelli, relational.tex:138–157, 177–179, 185–191"
    checked: original
    note: "출처는 크기가 λ 인 두 모형이 모두 동형인 이론을 λ-categorical 이라 하고, 유한한 모형이 없고 어떤 λ ≥ |L| 에서 λ-categorical 이면 이론이 완전하다고 적는다. 이 항목은 가산 무한인 경우만 다루고, 그런 모형이 하나 이상 있다는 것을 정의에 넣는다. 출처의 증명은 뢰벤하임–스콜렘 정리로 두 모형의 크기를 λ 로 맞춘다. (1)의 증명이 인용하는 '모든 문장을 가르는 이론'의 (3)이 가산인 경우의 그 논법이다. Corollary corol_DLO_omegacat 이 (3)의 (ii)이다. Exercise ex_dlo_notcategorical 은 비가산인 모든 λ 에서 T_dlo 가 λ-categorical 이 아님을 보이라고 하고, (6)은 그 가운데 정의역이 실수 전체와 크기가 같은 경우이다. Exercise VaughtEsempio3modelli 는 T_dlo 에 상수 c_i 와 c_i < c_{i+1} 을 더한 이론이 완전하지만 서로 동형이 아닌 가산 모형을 셋 갖는다는 것을 묻는다. (5)와 같은 발상을 다른 이론으로 보인다."
  - ref: mathlib4-model-theory
    loc: "Cardinal.Categorical, Categorical.isComplete, empty_theory_categorical, empty_infinite_Theory_isComplete, Satisfiability.lean:502–533, aleph0_categorical_dlo, dlo_isComplete, Order.lean:538–555"
    checked: original
    note: "출처의 Categorical 은 크기가 κ 인 모형이 모두 동형이라는 것만 말하고 그런 모형이 있다는 것은 요구하지 않는다. Categorical.isComplete 는 'The Łoś–Vaught Test' 라는 설명이 붙어 있고, 만족가능하고 모형이 모두 무한하다는 가정에서 이론이 완전하다고 한다. empty_infinite_Theory_isComplete 가 (3)의 (i), aleph0_categorical_dlo 와 dlo_isComplete 가 (3)의 (ii)이다. empty_theory_categorical 은 비논리 기호가 없는 언어의 모든 이론이 κ 마다 Categorical 이라고 한다. (2)의 예가 이 가운데 하나이다."
  - ref: open-logic-project-text
    loc: "Dense Linear Orders 절, 정리 뒤의 Remark, content/model-theory/basics/dlo.tex:69–84; Non-standard Models of Arithmetic 절, Theorem thm:non-std 와 증명, content/model-theory/basics/nonstandard-arithmetic.tex:35–64"
    checked: original
    note: "출처는 실수의 순서와 초등 동치인 가산 구조가 칸토어의 정리로 유리수의 순서와 동형이므로 두 순서가 초등 동치라고 하고, 왔다 갔다 하기 논법으로 직접 보일 수도 있다고 적는다. (4)에 두 순서가 나온다. nonstandard-arithmetic.tex 의 정리는 참인 산술에 표준 모형과 동형이 아닌 가산 모형이 있다는 것이고, (5)가 이것을 쓴다."
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity, p. 8"
    checked: original
    note: "출처는 구조 M 과 같은 1차 문장을 만족하는 가산 구조가 모두 M 과 동형일 때 M 을 ℵ_0-categorical 이라 한다. 이 항목의 말로는 M 의 이론에 대한 조건이다. 출처는 가산이라는 조건이 필요한 까닭으로 위 방향 뢰벤하임–스콜렘 정리를 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 문장과 $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 논리적 귀결 $T \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, 동형은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다. $L$-이론, $\operatorname{Th}(\mathfrak{M})$, 초등 동치는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. $\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것이고, $T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 것이며, 가산 무한은 [[countably-infinite-set|가산 무한 집합]], 유한집합과 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 아래에서 $L$은 언어이고 $T$는 $L$-이론이다.

**가산 범주적.** 정의역이 가산 무한인 $T$의 모형이 있고, 정의역이 가산 무한인 $T$의 두 모형이 언제나 동형일 때 $T$를 **가산 범주적**(countably categorical)이라 한다. 정의역이 유한집합이거나 비가산인 모형에 대해서는 아무것도 요구하지 않는다.

다음이 성립한다.

1. (보트의 판정)
   - (i) $T$가 가산 범주적이고 $T$의 모형의 정의역이 모두 무한집합이면 $T$는 모든 문장을 가른다.
   - (ii) $T$가 가산 범주적이면 $T \cup \Gamma_\infty$는 모든 문장을 가른다. 곧 정의역이 무한집합인 $T$의 모형은 모두 서로 초등 동치이다.
2. (유한한 모형이 있으면) $L = \emptyset$이면 $\emptyset$-이론 $\emptyset$은 가산 범주적이지만 모든 문장을 가르지 않는다.
3. (예)
   - (i) $L = \emptyset$이면 $\Gamma_\infty$는 가산 범주적이고 모든 문장을 가른다.
   - (ii) $T_{\mathrm{dlo}}$는 가산 범주적이고 모든 문장을 가른다.
4. (조밀 순서의 이론의 귀결) $\mathfrak{M}$이 $T_{\mathrm{dlo}}$의 모형이면 $\{A \in \mathrm{Sent}_{L_<} : T_{\mathrm{dlo}} \models A\} = \operatorname{Th}(\mathfrak{M})$이다. 특히 $L_<$-문장 $A$에 대하여 다음은 동치이다.
   - (가) $T_{\mathrm{dlo}} \models A$이다.
   - (나) $A$는 $(\mathbb{Q}, \le)$를 $L_<$-구조로 본 것에서 참이다.
   - (다) $A$는 $(\mathbb{R}, \le)$를 $L_<$-구조로 본 것에서 참이다.
5. (거꾸로는 거짓이다) 산술의 표준 모형 $\mathfrak{N}$([[structure-for-a-language|L-구조]]의 (4))의 이론 $\operatorname{Th}(\mathfrak{N})$은 모형의 정의역이 모두 무한집합이고 모든 문장을 가르지만 가산 범주적이 아니다.
6. (비가산인 모형) $T_{\mathrm{dlo}}$의 모형으로서, 정의역 사이에 전단사가 있지만 동형이 아닌 것이 둘 있다.
:::

:::english
Let $L$ be a language and $T$ an $L$-theory.

**Countably categorical.** $T$ is **countably categorical** if it has a model with countably infinite domain and any two models of $T$ with countably infinite domain are isomorphic. Nothing is required of models whose domain is finite or uncountable.

1. (Vaught's test)
   - (i) If $T$ is countably categorical and all models of $T$ have infinite domain, then $T$ decides every sentence.
   - (ii) If $T$ is countably categorical, then $T \cup \Gamma_\infty$ decides every sentence. In other words, all models of $T$ with infinite domain are elementarily equivalent to each other.
2. (With finite models) For $L = \emptyset$, the $\emptyset$-theory $\emptyset$ is countably categorical but does not decide every sentence.
3. (Examples)
   - (i) For $L = \emptyset$, $\Gamma_\infty$ is countably categorical and decides every sentence.
   - (ii) $T_{\mathrm{dlo}}$ is countably categorical and decides every sentence.
4. (The consequences of the theory of dense orders) If $\mathfrak{M}$ is a model of $T_{\mathrm{dlo}}$, then $\{A \in \mathrm{Sent}_{L_<} : T_{\mathrm{dlo}} \models A\} = \operatorname{Th}(\mathfrak{M})$. In particular, for an $L_<$-sentence $A$ the following are equivalent.
   - (a) $T_{\mathrm{dlo}} \models A$.
   - (b) $A$ is true in $(\mathbb{Q}, \le)$ viewed as an $L_<$-structure.
   - (c) $A$ is true in $(\mathbb{R}, \le)$ viewed as an $L_<$-structure.
5. (The converse is false) The theory $\operatorname{Th}(\mathfrak{N})$ of the standard model of arithmetic $\mathfrak{N}$ has only models with infinite domain and decides every sentence, but it is not countably categorical.
6. (Uncountable models) There are two models of $T_{\mathrm{dlo}}$ whose domains are in bijection but which are not isomorphic.
:::

## 직관

이론이 모든 문장을 가른다는 것을 도출을 찾아서 보이려면 문장마다 할 일이 있습니다. 보트의 판정은 문장을 하나도 들여다보지 않습니다. 모형끼리 견주기만 합니다. 어느 모형이든 초등 동치인 가산 모형이 있으므로 가산 모형만 보면 되고, 가산 모형이 모두 동형이면 참인 문장도 모두 같습니다.

(4)는 이 판정이 주는 이득입니다. $(\mathbb{R}, \le)$에서 어떤 $L_<$-문장이 참인지 알고 싶으면 $(\mathbb{Q}, \le)$에서 확인해도 되고, 끝점 없는 조밀 순서 가운데 가장 다루기 쉬운 것에서 확인해도 됩니다.

모형의 정의역이 무한하다는 조건은 빠뜨리기 쉽습니다. 가산 범주적이라는 말은 유한한 모형에 대해 아무 말도 하지 않는데, 원소의 개수는 문장으로 말할 수 있기 때문입니다.

## 증명

:::idea
(1)은 "모든 문장을 가르는 이론"의 (3)에 이미 들어 있다. 거기서는 가산 무한 모형이 모두 초등 동치인지 보면 되고, 동형이면 초등 동치이다. 나머지는 주어진 이론의 가산 무한 모형이 무엇인지 확인하는 일이다.
:::

:::hint
$T \cup \Gamma_\infty$의 모형은 $T$의 모형 가운데 어떤 것들인가?
:::

:::hint
비논리 기호가 없으면 두 구조 사이의 전단사가 지켜야 할 조건이 남아 있는가?
:::

:::hint
가르지만 가산 범주적이 아닌 이론을 찾으려면, 초등 동치이고 정의역이 가산 무한이면서 동형이 아닌 두 구조를 떠올려라.
:::

:::proof
**(1)** (i) $T$는 모형을 가지므로 만족가능하다. 정의역이 가산 무한인 $T$의 모형이 모두 서로 동형이고 $T$의 모형의 정의역이 모두 무한집합이므로, 모든 문장을 가르는 이론의 (3)의 (ii)에 의해 $T$는 모든 문장을 가른다.

(ii) 크기를 말하는 문장의 (8)에 의해 $T \cup \Gamma_\infty$의 모형은 정확히 정의역이 무한집합인 $T$의 모형이다. 그래서 정의역이 가산 무한인 모형은 $T$와 $T \cup \Gamma_\infty$에서 같고, $T \cup \Gamma_\infty$는 가산 범주적이며 모형의 정의역이 모두 무한집합이다. (i)에 의해 모든 문장을 가르고, 모든 문장을 가르는 이론의 (2)에 의해 그 모형은 모두 서로 초등 동치이다.

**(2)** 비논리 기호가 없으므로 $\emptyset$-구조는 공집합이 아닌 정의역 하나로 정해지고, 정의역 사이의 전단사는 모두 동형사상이다. 정의역이 $\mathbb{N}$인 구조가 있고, 정의역이 가산 무한인 두 구조에서는 $\mathbb{N}$에서 각 정의역으로의 전단사로 정의역 사이의 전단사를 얻으므로([[equal-cardinality|크기가 같은 집합]]) 둘은 동형이다. 따라서 $\emptyset$은 가산 범주적이다. 정의역이 $\{1\}$인 구조와 $\mathbb{N}$인 구조가 모두 모형이므로 모든 문장을 가르는 이론의 (6)에 의해 $\emptyset$은 모든 문장을 가르지 않는다.

**(3)** (i) (2)에 의해 $\emptyset$은 가산 범주적이고, $\Gamma_\infty = \emptyset \cup \Gamma_\infty$의 모형은 정의역이 무한집합인 $\emptyset$-구조이다. (1)의 (ii)의 증명에서 본 것처럼 $\Gamma_\infty$는 가산 범주적이고 모든 문장을 가른다.

(ii) 끝점 없는 조밀 순서의 (1)과 (6)의 (i)에 의해 $(\mathbb{Q}, \le)$를 $L_<$-구조로 본 것은 $T_{\mathrm{dlo}}$의 모형이고 정의역이 가산 무한이다. 정의역이 가산 무한인 두 모형은 [[cantor-theorem-on-countable-dense-orders|가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리]]의 (1)에 의해 순서동형인 두 순서를 구조로 본 것이고, [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)에 의해 동형이다. 끝점 없는 조밀 순서의 (2)의 (ii)에 의해 모형의 정의역은 모두 무한집합이므로 (1)의 (i)을 쓴다.

**(4)** $T_{\mathrm{dlo}}$는 만족가능하고 (3)의 (ii)에 의해 모든 문장을 가르므로, 등식은 모든 문장을 가르는 이론의 (2)에서 나온다. $(\mathbb{Q}, \le)$와 $(\mathbb{R}, \le)$는 끝점 없는 조밀 순서의 (6)의 (i)에 의해 모형이다.

**(5)** $\mathfrak{N}$의 정의역 $\mathbb{Z}_{\ge 0}$은 가산 무한이다. $\operatorname{Th}(\mathfrak{N})$의 모형은 $\mathfrak{N}$과 초등 동치이므로(이론과 초등 동치의 (2)) 정의역이 무한집합이다(같은 항목의 (6)의 (i)). $\operatorname{Th}(\mathfrak{N})$은 모든 문장을 가른다(모든 문장을 가르는 이론의 (5)). 이론과 초등 동치의 (4)에 의해 정의역이 가산 무한이고 $\mathfrak{N}$과 동형이 아닌 $\operatorname{Th}(\mathfrak{N})$의 모형이 있으므로 가산 범주적이 아니다.

**(6)** $(\mathbb{R}, \le)$와 $(\mathbb{R} - \{0\}, \le)$를 $L_<$-구조로 본 것이다. 가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리의 (6)과 순서와 그래프를 구조로 보기의 (3)에서 나온다.
:::

## 예시와 반례

:::example[실수에서 참인 문장을 유리수에서 확인하기]
"어느 두 원소 사이에도 서로 다른 두 원소가 있다"를 $L_<$-문장 $A$로 적으면
$$
\begin{aligned}
&\forall x_1 \forall x_2 \bigl(x_1 \mathrel{\dot{<}} x_2 \\
&\quad \to \exists x_3 \exists x_4 ((x_1 \mathrel{\dot{<}} x_3 \\
&\quad \land\ x_3 \mathrel{\dot{<}} x_4) \land x_4 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
$$
입니다. $a < b$인 유리수에서는 $\dfrac{2a + b}{3}$와 $\dfrac{a + 2b}{3}$가 사이에 있으므로 $A$는 $(\mathbb{Q}, \le)$에서 참입니다. (4)에 의해 $A$는 $T_{\mathrm{dlo}}$의 귀결이고 $(\mathbb{R}, \le)$에서도 참이며, 사전식 순서를 준 $\mathbb{Q} \times \mathbb{R}$처럼 나눗셈이 없는 끝점 없는 조밀 순서에서도 참입니다.
:::

:::counterexample[기호 하나를 더한 언어에서 본 무한의 이론]
$1$자리 관계 기호 $R$ 하나로 된 언어 $L = \{R\}$에서 $\Gamma_\infty$를 $L$-이론으로 봅시다. 정의역이 $\mathbb{N}$이고 $R$이 모든 원소에서 성립하는 구조와, 어느 원소에서도 성립하지 않는 구조는 둘 다 정의역이 가산 무한인 모형이지만, $\forall x_1 R x_1$의 참이 다르므로 동형이 아닙니다. $\Gamma_\infty$는 $\{R\}$-이론으로는 가산 범주적이 아닙니다. 가산 범주적인지는 이론을 어느 언어의 이론으로 보는지에 따라 달라집니다.
:::

:::counterexample[가산 무한 모형이 둘로 나뉘는 전순서의 이론]
$T_{\mathrm{lin}}$에는 정의역이 가산 무한인 모형 $(\mathbb{N}, \le)$와 $(\mathbb{Q}, \le)$가 있고 앞의 것에만 최소 원소가 있으므로 $T_{\mathrm{lin}}$은 가산 범주적이 아닙니다. "최소 원소가 있다"는 문장이 앞에서만 참이므로 $T_{\mathrm{lin}} \cup \Gamma_\infty$는 모든 문장을 가르지도 않습니다.
:::

## 확인 질문

:::check[$T$의 모형의 정의역이 모두 유한집합이면 $T$는 가산 범주적인가?]
아닙니다. 정의에 정의역이 가산 무한인 모형이 있다는 조건이 들어 있습니다. 만족 불가능한 이론도 같은 까닭으로 가산 범주적이 아닙니다.
:::

:::check[모든 문장을 가르고 정의역이 가산 무한인 모형을 갖는 이론의 가산 무한 모형이 모두 동형이라고 말할 수 있는가?]
말할 수 없습니다. (5)의 $\operatorname{Th}(\mathfrak{N})$이 그렇지 않은 예입니다. 가르는 이론의 모형은 모두 초등 동치이지만, 정의역이 무한하면 초등 동치에서 동형이 나오지 않습니다.
:::

:::check[(4)를 써서 "공집합이 아니고 위로 유계인 부분집합에 상한이 있다"가 $(\mathbb{Q}, \le)$에서도 성립한다고 할 수 있는가?]
할 수 없습니다. (4)는 $L_<$-문장에 대한 말이고, $L_<$-문장의 양화사는 정의역의 원소에 대해서만 말합니다. 부분집합에 대한 "모든"은 $L_<$-문장의 양화사가 아닙니다.
:::

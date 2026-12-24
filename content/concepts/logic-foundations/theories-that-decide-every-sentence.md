---
title: 모든 문장을 가르는 이론
title_en: Theories that decide every sentence
aliases: [완전한 이론 (모형론), complete theory, decides every sentence]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 이론이 모든 문장에 대해 그 문장이나 부정을 귀결로 가질 때 모든 문장을 가른다고 한다. 만족가능한 이론에서는 이것이 모형이 모두 서로 초등 동치라는 것과 같고, 가산 모형끼리만 견주어도 된다는 것을 증명한다. 정의역의 크기가 다른 유한 모형과 다른 모형을 함께 가지면 가르지 않는다.
requires: [theory-and-elementary-equivalence, first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, isomorphic-structures, sentences-about-size, validity-and-entailment-first-order, completeness-theorem, derivability-first-order, axiomatizable-theory, henkin-set, nonstandard-model-of-arithmetic, countably-infinite-set, finite-set, reduct-and-expansion-of-structures]
proof: full
sources:
  - ref: mathlib4-model-theory
    loc: "IsComplete, models_not_iff, eq_complete_theory, isComplete_iff_models_elementarily_equivalent, Satisfiability.lean:383–440; Cardinal.Categorical.isComplete, empty_infinite_Theory_isComplete, Satisfiability.lean:506–523, 528–533"
    checked: original
    note: "출처의 IsComplete(383–385행)는 만족가능하다는 것과, 모든 문장에서 그 문장이나 그 부정을 귀결로 갖는다는 것을 합쳐 정의한다. 이 항목의 '모든 문장을 가른다'는 뒤의 조건만이고, 만족가능하다는 것은 진술마다 따로 가정한다. eq_complete_theory(409–420행)는 그런 이론의 귀결 전체가 어느 모형의 이론과도 같다는 것이고 (2)의 (다)와 끝 문장에 대응한다. isComplete_iff_models_elementarily_equivalent(422–440행)는 (2)의 (가)와 (나)의 동치이다. Categorical.isComplete(506–523행)는 두 모형을 뢰벤하임–스콜렘 정리로 같은 크기의 모형으로 옮겨 견준다. (3)과 이어진다. 예시 '비논리 기호가 없는 언어에서 무한을 말하는 이론'은 empty_infinite_Theory_isComplete(528–533행)와 같은 대상이다."
  - ref: open-logic-project-text
    loc: "The Theory of a Structure 절, Th(M)이 완전하다는 Proposition 과 증명, Proposition prop:equiv 와 증명, content/model-theory/basics/theory-of-m.tex:29–49; Non-standard Models of Arithmetic 절, Theorem thm:non-std 와 증명, content/model-theory/basics/nonstandard-arithmetic.tex:35–64"
    checked: original
    note: "출처는 구조의 이론 Th(M)이 완전하다는 것을, 문장 A 마다 M ⊨ A 이거나 M ⊨ ¬A 라는 것에서 얻는다. (5)와 같은 내용이다. 반례 '모든 문장을 가르지만 가산 무한 모형이 모두 동형은 아닌 이론'은 nonstandard-arithmetic.tex 의 정리와 같은 대상이다. 출처는 참인 산술에 표준 모형과 동형이 아닌 가산 모형이 있음을 보인다."
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Completeness 절, Proposition fattoconsistenzasensolato, 연습문제, elementarity.tex:906–943, 1012–1025; Logical consequences 절, Example Tg, elementarity.tex:71–92, 무한집합의 이론의 예, elementarity.tex:169–171"
    checked: original
    note: "출처는 이론 T 의 논리적 귀결 전체가 maximally consistent 일 때 T 를 complete 라 정의하고(912행), 이것이 T 가 consistent 이면서 다음 가운데 하나를 만족하는 것과 각각 동치라고 적는다(934–943행). 모든 M ⊨ T 에서 T ⊢ Th(M)이다. 모든 문장 φ 에서 T ⊢ φ 이거나 T ⊢ ¬φ 이다. T 의 두 모형 M, N 은 늘 M ≡ N 이다. 증명은 독자에게 맡긴다(932행). 이 항목의 (2)가 그 동치 가운데 세 가지를 담는다. 1012–1017행의 연습문제는 complete 인 것이, 모든 문장 φ 에서 T ⊢ φ 와 T ⊢ ¬φ 가운데 하나만 성립하는 것과 동치임을 보이라고 한다((2)의 끝 문장과 확인 질문 '(2)의 끝 문장에서 $T$가 만족가능하다는 가정을 빼면 무엇이 달라지는가?'가 이것과 이어진다). 출처의 ⊢ 는 모든 모형에서의 귀결을 뜻한다. Example Tg 는 군의 이론이 교환법칙을 결정하지 못한다('does not decide')는 것을 가환군과 가환이 아닌 군으로 보인다. 확인 질문 '$T = \\emptyset$은 모든 문장을 가르는가?'와 같은 발상이다. 169–171행은 기호가 없는 언어에서 무한집합의 이론을 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 만족가능과 논리적 귀결 $T \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $L$-이론, $\operatorname{Th}(\mathfrak{M})$, 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, 도출 $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 유한집합과 무한집합은 [[finite-set|유한집합]]의 것이고, 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어이고 $T$, $T'$은 $L$-이론이며, 구조는 $L$-구조이다.

**모든 문장을 가른다.** 모든 $L$-문장 $A$에서 $T \models A$이거나 $T \models \neg A$일 때 $T$가 **모든 문장을 가른다**(decides every sentence)고 한다. 문헌에서는 이런 이론을 완전한 이론(complete theory)이라 부르며, 만족가능하다는 것을 정의에 넣기도 한다. 이 말은 [[henkin-set|헨킨 집합]]의 "완전한 집합"(문장이나 부정을 **원소**로 갖는 집합)과 다른 정의이다.

다음이 성립한다.

1. (도출로 말하기) $T$가 모든 문장을 가르는 것은 정확히 모든 $L$-문장 $A$에서 $T \vdash_L A$이거나 $T \vdash_L \neg A$일 때이다. 특히 $L = L_A$이면 이것은 [[axiomatizable-theory|공리화 가능한 문장 집합]]의 "모든 문장을 가른다"와 같은 뜻이다.
2. (모형으로 말하기) $T$가 만족가능하면 다음은 서로 동치이다.
   - (가) $T$는 모든 문장을 가른다.
   - (나) $T$의 모형은 모두 서로 초등 동치이다.
   - (다) $\{A \in \mathrm{Sent}_L : T \models A\} = \operatorname{Th}(\mathfrak{M})$인 $T$의 모형 $\mathfrak{M}$이 있다.

   이때 (다)의 등식은 $T$의 모든 모형 $\mathfrak{M}$에서 성립하고, $L$-문장 $A$마다 $T \models A$와 $T \models \neg A$ 가운데 정확히 하나가 성립한다.
3. (가산 모형만 보기) $T$가 만족가능하다고 하자.
   - (i) $T$가 모든 문장을 가르는 것은 정확히 정의역이 가산인 $T$의 모형이 모두 서로 초등 동치일 때이다.
   - (ii) $T$의 모형의 정의역이 모두 무한집합이면, $T$가 모든 문장을 가르는 것은 정확히 정의역이 가산 무한인 $T$의 모형이 모두 서로 초등 동치일 때이다. 특히 그런 모형이 모두 서로 동형이면 $T$는 모든 문장을 가른다.
4. (만족 불가능한 이론) $T$가 만족 불가능하면 $T$는 모든 문장을 가른다.
5. (구조의 이론) 모든 $L$-구조 $\mathfrak{M}$에서 $\operatorname{Th}(\mathfrak{M})$은 만족가능하고 모든 문장을 가른다.
6. (크기가 다른 모형) $T$가 모든 문장을 가르고, 자연수 $n$에서 정의역이 원소를 $n$개 갖는 $T$의 모형이 있으면, $T$의 모든 모형의 정의역이 원소를 $n$개 갖고 $T$의 모형은 모두 서로 동형이다. 따라서 $T$가 정의역이 유한집합인 모형 하나와, 정의역이 무한집합이거나 원소의 개수가 다른 모형 하나를 함께 가지면 $T$는 모든 문장을 가르지 않는다.
7. (더 큰 이론) $T$가 모든 문장을 가르고 $T \subseteq T'$이며 $T'$이 만족가능하면, 모든 $L$-문장 $A$에서 $T \models A$인 것은 정확히 $T' \models A$일 때이고, $T$와 $T'$은 같은 $L$-구조를 모형으로 갖는다.
:::

:::english
Let $L$ be a language and $T$, $T'$ be $L$-theories; structures are $L$-structures.

**Deciding every sentence.** $T$ **decides every sentence** if for every $L$-sentence $A$, $T \models A$ or $T \models \neg A$. In the literature such a theory is called a complete theory, and satisfiability is sometimes made part of the definition. This differs from the "complete sets" used in the definition of Henkin sets, which contain each sentence or its negation as an **element**.

The following hold.

1. (Via derivability) $T$ decides every sentence if and only if for every $L$-sentence $A$, $T \vdash_L A$ or $T \vdash_L \neg A$. In particular, for $L = L_A$ the notion agrees with the one used for sets of sentences of arithmetic.
2. (Via models) If $T$ is satisfiable, the following are equivalent.
   - (a) $T$ decides every sentence.
   - (b) All models of $T$ are elementarily equivalent to each other.
   - (c) There is a model $\mathfrak{M}$ of $T$ with $\{A \in \mathrm{Sent}_L : T \models A\} = \operatorname{Th}(\mathfrak{M})$.

   In this case the equality in (c) holds for every model $\mathfrak{M}$ of $T$, and for each $L$-sentence $A$ exactly one of $T \models A$, $T \models \neg A$ holds.
3. (Countable models suffice) Let $T$ be satisfiable.
   - (i) $T$ decides every sentence if and only if all models of $T$ with countable domain are elementarily equivalent to each other.
   - (ii) If all models of $T$ have infinite domains, then $T$ decides every sentence if and only if all models of $T$ with countably infinite domain are elementarily equivalent to each other. In particular, if all such models are isomorphic, $T$ decides every sentence.
4. (Unsatisfiable theories) If $T$ is unsatisfiable, then $T$ decides every sentence.
5. (Theories of structures) For every $L$-structure $\mathfrak{M}$, $\operatorname{Th}(\mathfrak{M})$ is satisfiable and decides every sentence.
6. (Models of different sizes) If $T$ decides every sentence and has a model whose domain has $n$ elements, $n$ a natural number, then the domains of all models of $T$ have $n$ elements and all models of $T$ are isomorphic. Hence, if $T$ has a model with finite domain together with a model whose domain is infinite or has a different number of elements, then $T$ does not decide every sentence.
7. (Larger theories) If $T$ decides every sentence, $T \subseteq T'$ and $T'$ is satisfiable, then for every $L$-sentence $A$, $T \models A$ if and only if $T' \models A$, and $T$ and $T'$ have the same $L$-structures as models.
:::

## 직관

이론은 문장의 목록이고, 목록이 짧으면 여러 가지 모형이 남습니다. 어떤 문장이 어떤 모형에서는 참이고 다른 모형에서는 거짓이면 이론은 그 문장에 대해 아무 말도 하지 않는 것입니다. 모든 문장을 가르는 이론은 그런 문장이 하나도 없는 이론입니다. 그래서 만족가능할 때 "모형끼리 문장으로 구별되지 않는다"와 같은 말이 됩니다. 모형끼리 동형이라는 뜻은 아닙니다.

(3)은 확인할 일을 줄여 줍니다. 어떤 모형이든 그것과 초등 동치인 가산 모형이 있으므로 가산 모형끼리만 견주면 충분합니다.

(6)은 가르지 않는다는 것을 바로 알게 해 줍니다. "원소가 정확히 $n$개이다"도 문장이기 때문입니다.

## 증명

:::idea
$T$의 모형 $\mathfrak{M}$에서 $T$의 귀결은 모두 참이다. $T$가 $A$를 가른다면 $\mathfrak{M}$에서 $A$가 참인지만 보아도 $T \models A$인지 알 수 있다. 이것을 모형 두 개에 쓰면 (2)이다. (3)은 모형마다 초등 동치인 가산 모형으로 바꾸는 것이다.
:::

:::hint
$\mathfrak{M}$이 $T$의 모형이고 $\mathfrak{M} \models A$인데 $T \models \neg A$일 수 있는가?
:::

:::hint
$\mathfrak{M} \models T$이고 $\mathfrak{M} \equiv \mathfrak{K}$이면 $\mathfrak{K} \models T$인가?
:::

:::proof
**(1)** [[completeness-theorem|완전성 정리]]의 (3)의 (i)에 의해 $T \models A$인 것은 정확히 $T \vdash_L A$일 때이고, $\neg A$에서도 같다. 공리화 가능한 문장 집합의 정의는 $\vdash_{L_A}$로 같은 조건을 적은 것이다.

**(2)** 먼저 다음을 적어 둔다. $T$가 모든 문장을 가르고 $\mathfrak{M}$이 $T$의 모형이면
$$
\begin{gathered}
\{A \in \mathrm{Sent}_L : T \models A\} \\
= \operatorname{Th}(\mathfrak{M})
\end{gathered} \qquad (\ast)
$$
이다. $T \models A$이면 $\mathfrak{M} \models A$이다. 거꾸로 $\mathfrak{M} \models A$이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \not\models \neg A$이므로 $T \models \neg A$가 아니고, 따라서 $T \models A$이다.

(가)이면 $T$의 두 모형 $\mathfrak{M}$, $\mathfrak{M}'$에서 $(\ast)$에 의해 $\operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{M}')$이므로 (나)이다. (나)라 하고, $T$가 만족가능하므로 모형 $\mathfrak{M}$을 하나 잡자. $T \models A$이면 $\mathfrak{M} \models A$이다. $\mathfrak{M} \models A$이면 (나)에 의해 $T$의 모든 모형에서 $A$가 참이므로 $T \models A$이다. 곧 (다)이다. (다)이면 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (2)에 의해 $L$-문장 $A$마다 $A$와 $\neg A$ 가운데 정확히 하나가 $\operatorname{Th}(\mathfrak{M})$의 원소이므로, $T \models A$와 $T \models \neg A$ 가운데 정확히 하나가 성립한다. 이것이 (가)이고, 끝 문장의 둘째 주장이다. 첫째 주장은 $(\ast)$이다.

**(3)** 두 경우 모두 왼쪽에서 오른쪽은 (2)의 (가)에서 (나)로 가는 것이다. 거꾸로를 보이자. $\mathfrak{M}$, $\mathfrak{M}'$이 $T$의 모형이라 하자. 이론과 초등 동치의 (5)에 의해 $\mathfrak{K} \equiv \mathfrak{M}$, $\mathfrak{K}' \equiv \mathfrak{M}'$이고 정의역이 가산인 $\mathfrak{K}$, $\mathfrak{K}'$이 있고, (ii)에서는 $\mathfrak{M}$, $\mathfrak{M}'$의 정의역이 무한집합이므로 정의역이 가산 무한인 것으로 잡을 수 있다. $T \subseteq \operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{K})$이므로 $\mathfrak{K} \models T$이고, 같은 까닭으로 $\mathfrak{K}' \models T$이다. 가정에 의해 $\mathfrak{K} \equiv \mathfrak{K}'$이고, 이론과 초등 동치의 (1)에 의해 $\mathfrak{M} \equiv \mathfrak{M}'$이다. (2)에 의해 $T$는 모든 문장을 가른다. (ii)의 끝 문장은 이론과 초등 동치의 (3)에서 나온다.

**(4)** [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (5)의 (iii)에 의해 $T$는 모든 $L$-문장을 귀결로 갖는다.

**(5)** $\mathfrak{M}$은 $\operatorname{Th}(\mathfrak{M})$의 모형이다. $L$-문장 $A$마다 $A$와 $\neg A$ 가운데 하나가 $\operatorname{Th}(\mathfrak{M})$의 원소이므로(이론과 초등 동치의 (2)) 귀결이기도 하다(타당, 만족가능, 논리적 귀결의 (3)의 (ii)).

**(6)** $T$는 모형을 가지므로 만족가능하고, (2)에 의해 $T$의 모형은 모두 서로 초등 동치이다. 정의역이 원소를 $n$개 갖는 모형이 있으므로 이론과 초등 동치의 (6)의 (i)에 의해 모든 모형의 정의역이 원소를 $n$개 갖고, 같은 (6)의 (ii)에 의해 모든 모형이 그 모형과 동형이다. [[isomorphic-structures|구조의 동형]]의 (1)에 의해 모형은 모두 서로 동형이다. 정의역은 공집합이 아니므로 유한한 정의역은 어떤 자연수 $n$에서 원소를 $n$개 갖고, 둘째 문장은 첫째 문장에서 나온다.

**(7)** $T \models A$이면 타당, 만족가능, 논리적 귀결의 (3)의 (iii)에 의해 $T' \models A$이다. 거꾸로 $T' \models A$인데 $T \models A$가 아니라 하자. $T$가 $A$를 가르므로 $T \models \neg A$이고 $T' \models \neg A$이다. $T'$의 모형을 하나 잡으면 거기서 $A$와 $\neg A$가 모두 참이 되어 모순이다. $T'$의 모형은 $T \subseteq T'$이므로 $T$의 모형이다. $\mathfrak{M}$이 $T$의 모형이고 $A \in T'$이면 $T' \models A$이므로 $T \models A$이고 $\mathfrak{M} \models A$이다. 곧 $\mathfrak{M} \models T'$이다.
:::

## 예시와 반례

:::example[비논리 기호가 없는 언어에서 무한을 말하는 이론]
$L = \emptyset$이고 $T$가 [[sentences-about-size|크기를 말하는 문장]]의 $\Gamma_\infty$라 합시다. $T$의 모형은 정의역이 무한집합인 $\emptyset$-구조입니다. 지켜야 할 기호가 없으므로 정의역이 가산 무한인 두 $\emptyset$-구조는 정의역 사이의 전단사로 동형입니다. (3)의 (ii)에 의해 $T$는 모든 문장을 가릅니다. 비논리 기호 없이 적은 문장마다, 정의역이 무한한 모든 구조에서 참이거나 그런 모든 구조에서 거짓이라는 뜻입니다.
:::

:::counterexample[언어에 기호를 하나 더하면 가르지 않는 이론]
같은 $\Gamma_\infty$를 $1$자리 관계 기호 $R$ 하나로 된 언어 $\{R\}$의 이론으로 봅시다. 정의역이 $\mathbb{N}$이고 $R$을 모든 $\langle a \rangle$의 집합으로 해석한 구조와, $R$을 $\emptyset$으로 해석한 구조는 모두 모형입니다. 문장 $\forall x_1 R x_1$은 앞에서 참이고 뒤에서 거짓이므로 $\Gamma_\infty$는 $\{R\}$-이론으로서는 모든 문장을 가르지 않습니다. "모든 문장"은 이론을 어느 언어의 이론으로 보는지에 따라 달라집니다.
:::

:::counterexample[모든 문장을 가르지만 가산 무한 모형이 모두 동형은 아닌 이론]
(5)에 의해 산술의 표준 모형의 이론 $\operatorname{Th}(\mathfrak{N})$은 모든 문장을 가릅니다. 그런데 이론과 초등 동치의 (4)에 의해 $\mathfrak{N}$과 초등 동치이고 정의역이 가산 무한이면서 $\mathfrak{N}$과 동형이 아닌 구조가 있고, 이것도 $\operatorname{Th}(\mathfrak{N})$의 모형입니다. (3)의 (ii)의 끝 문장의 역은 거짓입니다.
:::

## 확인 질문

:::check[$T = \emptyset$은 모든 문장을 가르는가?]
어느 언어에서도 가르지 않습니다. 모든 $L$-구조가 $\emptyset$의 모형이고, 정의역이 $\{1\}$인 $L$-구조와 정의역이 $\{1, 2\}$인 $L$-구조가 있으므로 (6)에 의해서입니다. 예컨대 $A_{\ge 2}$도 $\neg A_{\ge 2}$도 $\emptyset$의 귀결이 아닙니다.
:::

:::check[$L = \{R\}$이고 $R$이 $1$자리일 때 $T = \{A_{=1}\}$은 모든 문장을 가르는가?]
가르지 않습니다. 정의역이 $\{1\}$이고 $R$의 해석이 $\emptyset$인 구조와 $\{\langle 1 \rangle\}$인 구조가 모두 모형인데, $\forall x_1 R x_1$은 뒤에서만 참입니다. 모형의 원소의 개수가 모두 같아도 가르지 않을 수 있습니다.
:::

:::check[(2)의 끝 문장에서 $T$가 만족가능하다는 가정을 빼면 무엇이 달라지는가?]
$T$가 만족 불가능하면 (4)에 의해 $T$는 모든 문장을 가르지만, 모든 $A$에서 $T \models A$와 $T \models \neg A$가 둘 다 성립합니다. "정확히 하나"가 깨집니다.
:::

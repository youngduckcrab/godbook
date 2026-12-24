---
title: 이론과 초등 동치
title_en: Theories and elementary equivalence
aliases: [이론 (모형론), 구조의 이론, 기초적 동치, theory of a structure, elementarily equivalent structures]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 언어의 문장의 집합을 그 언어의 이론이라 하고, 한 구조에서 참인 문장 전체를 그 구조의 이론이라 하며, 이론이 같은 두 구조를 초등 동치라 한다. 동형이면 초등 동치이고 역은 거짓이지만 정의역이 유한하면 역도 성립한다는 것과, 모든 구조에 초등 동치인 가산 구조가 있다는 것을 증명한다.
requires: [formula-with-parameters, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, sentences-about-size, validity-and-entailment-first-order, downward-lowenheim-skolem-theorem, nonstandard-model-of-arithmetic, countably-infinite-set, string-of-symbols, finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, finite-preimages-lemma, reals-are-not-countably-infinite]
sources:
  - ref: open-logic-project-text
    loc: "Isomorphic Structures 절, Definition elementarily equivalent, Theorem 동형이면 기초적으로 동치, content/model-theory/basics/isomorphism.tex:26–33, 61–110; The Theory of a Structure 절, content/model-theory/basics/theory-of-m.tex:13–62; Non-standard Models of Arithmetic 절, Theorem thm:non-std 와 증명, content/model-theory/basics/nonstandard-arithmetic.tex:35–64"
    checked: original
    note: "출처의 정의(isomorphism.tex:26–33)는 같은 언어의 두 구조 M, M′ 이 모든 문장에서 참이 같을 때 elementarily equivalent 라 하고 M ≡ M′ 으로 쓴다. theory-of-m.tex:18–23 은 Th(M) = {A : M ⊨ A} 를 정의하고, 25–27행은 'theory' 를 논리적 귀결에 닫혀 있는지와 무관하게 문장의 집합에도 쓴다고 적는다. 이 항목의 '이론'이 그 뜻이다. Proposition prop:equiv(38–49행)는 N ⊨ Th(M)이면 M ≡ N 이라는 것이고 이 항목의 (2)와 같다. (3)은 isomorphism.tex 의 Theorem thm:isom(61–65행)이다. Remark(51–62행)는 (ℝ, <)와 초등 동치인 가산 구조를 뢰벤하임–스콜렘 정리에서 얻고 그것이 (ℝ, <)와 동형이 아니라고 적는다. (5)는 그것을 모든 구조에 대해 적은 것이고, 예시 '비논리 기호가 없는 언어의 무한 구조'도 같은 길로 가산 구조로 옮긴다. nonstandard-arithmetic.tex 의 정리는 표준 모형과 동형이 아니면서 참인 산술의 모형인 가산 구조가 있다는 것이고, (4)와 같은 내용이다."
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Logical consequences 절, elementarity.tex:31–66; Elementary equivalence 절, Definition def_el_eq, elementarity.tex:195–208, 235–253"
    checked: original
    note: "출처는 'A theory is a set T ⊆ L of sentences'(31행)로 이론을 문장의 집합으로 정하고, Th(M)을 M 에서 성립하는 문장의 집합(53행)으로 쓴다. 초등 동치의 정의(197–202행)는 모든 L-문장에서 참이 같은 것이고 기호는 M ≡ N 이다. 출처는 공통 부분집합 A 의 원소를 이름으로 더한 M ≡_A N 도 함께 정의한다. 235–237행은 두 구조가 초등 동치임을 보이기가 쉽지 않다('It is not easy to prove that two structures are elementary equivalent')고 적는다. 직관의 마지막 문단이 같은 점을 말한다."
  - ref: mathlib4-model-theory
    loc: "completeTheory, ElementarilyEquivalent, elementarilyEquivalent_iff, Semantics.lean:703–724; realize_iff_of_model_completeTheory, Semantics.lean:787–792"
    checked: original
    note: "출처는 구조의 completeTheory 를 그 구조가 만족하는 문장의 집합으로, 초등 동치를 두 completeTheory 의 같음으로 정의하고 기호 ≅[L] 을 쓴다. realize_iff_of_model_completeTheory 는 N 이 M 의 completeTheory 의 모형이면 두 구조에서 문장의 참이 같다는 것이고 (2)의 둘째 문장과 같다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1 Basic notions and examples, 식 (3)과 각주 1, p. 4"
    checked: original
    note: "출처는 꼭짓점이 유한 개인 그래프마다, 그 그래프와 동형인 그래프에서만 참인 문장을 적는다. 서로 다른 꼭짓점이 n 개 있고 이웃한 것과 이웃하지 않은 것이 정해진 대로이며 서로 다른 꼭짓점이 n + 1 개는 없다는 문장이다. (6)과 같은 발상이다. 각주 1은 유한한 경우와 무한한 경우가 다르다고 하면서, 똑같은 1차 문장을 만족하지만 동형이 아닌 가산 그래프가 있다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘와 언어는 [[first-order-language|1차 언어]]의 것이고, $M$-문장과 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 축소 $\mathfrak{M}'|_M$은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이고, 동형과 $\cong$는 [[isomorphic-structures|구조의 동형]]의 것이다. 논리적 귀결 $\Gamma \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set|유한집합]]의 것이며, 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $M$은 어휘이고, 언어 $L$이 주된 경우이다.

**이론.** 언어 $L$에 대하여 $\mathrm{Sent}_L$의 부분집합 $T$를 **$L$-이론**(theory), 줄여서 **이론**이라 한다. $T$가 논리적 귀결을 모두 원소로 가질 것도, 만족가능할 것도 요구하지 않는다. $\emptyset$도 이론이다.

**구조의 이론.** $M$-구조 $\mathfrak{M}$에 대하여
$$
\operatorname{Th}(\mathfrak{M}) = \{A \in \mathrm{Sent}_M : \mathfrak{M} \models A\}
$$
를 $\mathfrak{M}$의 **이론**이라 한다.

**초등 동치.** $M$-구조 $\mathfrak{M}$, $\mathfrak{M}'$이 $\operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{M}')$을 만족할 때, 곧 모든 $M$-문장 $A$에서 $\mathfrak{M} \models A$인 것이 정확히 $\mathfrak{M}' \models A$일 때, 두 구조가 **초등 동치**(elementarily equivalent)라 하고 $\mathfrak{M} \equiv \mathfrak{M}'$으로 쓴다. 정수의 합동이나 도형의 합동에도 기호 $\equiv$를 쓰지만, 양쪽이 구조이면 이 뜻이다. 초등 동치는 같은 어휘의 두 구조에 대해서만 말한다.

다음이 성립한다. 아래에서 $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$은 $M$-구조이다.

1. (동치관계의 세 성질) $\mathfrak{M} \equiv \mathfrak{M}$이다. $\mathfrak{M} \equiv \mathfrak{M}'$이면 $\mathfrak{M}' \equiv \mathfrak{M}$이고, $\mathfrak{M} \equiv \mathfrak{M}'$이고 $\mathfrak{M}' \equiv \mathfrak{M}''$이면 $\mathfrak{M} \equiv \mathfrak{M}''$이다.
2. (구조의 이론) $\mathfrak{M} \models \operatorname{Th}(\mathfrak{M})$이고, 모든 $M$-문장 $A$에서 $A$와 $\neg A$ 가운데 정확히 하나가 $\operatorname{Th}(\mathfrak{M})$의 원소이며, $\operatorname{Th}(\mathfrak{M}) \models A$인 것은 정확히 $A \in \operatorname{Th}(\mathfrak{M})$일 때이다. 또 $\mathfrak{M} \models \operatorname{Th}(\mathfrak{M}')$이기만 해도 $\mathfrak{M} \equiv \mathfrak{M}'$이다.
3. (동형이면 초등 동치) $\mathfrak{M} \cong \mathfrak{M}'$이면 $\mathfrak{M} \equiv \mathfrak{M}'$이다.
4. (역은 거짓이다) 산술의 표준 모형 $\mathfrak{N}$([[structure-for-a-language|L-구조]]의 (4))과 초등 동치이고 정의역이 가산 무한이며 $\mathfrak{N}$과 동형이 아닌 구조가 있다.
5. (초등 동치인 가산 구조) $L$이 언어이고 $\mathfrak{M}$이 $L$-구조이면, $\mathfrak{M} \equiv \mathfrak{K}$이고 정의역이 가산인 $L$-구조 $\mathfrak{K}$가 있다. $\mathfrak{M}$의 정의역이 무한집합이면 정의역이 가산 무한인 것으로 잡을 수 있다.
6. (유한한 정의역) $\mathfrak{M} \equiv \mathfrak{M}'$이고 자연수 $n$에서 $\mathfrak{M}$의 정의역이 원소를 $n$개 갖는다고 하자.
   - (i) $\mathfrak{M}'$의 정의역도 원소를 $n$개 갖는다. 따라서 초등 동치인 두 구조의 정의역은 둘 다 유한집합이거나 둘 다 무한집합이다.
   - (ii) $\mathfrak{M} \cong \mathfrak{M}'$이다.
7. (축소) $M_0 \subseteq M$이 어휘이면 $\operatorname{Th}(\mathfrak{M}|_{M_0}) = \operatorname{Th}(\mathfrak{M}) \cap \mathrm{Sent}_{M_0}$이다. 따라서 $\mathfrak{M} \equiv \mathfrak{M}'$이면 $\mathfrak{M}|_{M_0} \equiv \mathfrak{M}'|_{M_0}$이다.
:::

:::english
Let $M$ be a vocabulary; a language $L$ is the main case.

**Theories.** For a language $L$, a subset $T$ of $\mathrm{Sent}_L$ is called an **$L$-theory**. It is not required to be closed under logical consequence, nor to be satisfiable; $\emptyset$ is a theory.

**The theory of a structure.** For an $M$-structure $\mathfrak{M}$, the set $\operatorname{Th}(\mathfrak{M}) = \{A \in \mathrm{Sent}_M : \mathfrak{M} \models A\}$ is called the **theory** of $\mathfrak{M}$.

**Elementary equivalence.** $M$-structures $\mathfrak{M}$, $\mathfrak{M}'$ with $\operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{M}')$, that is, in which the same $M$-sentences are true, are called **elementarily equivalent**, written $\mathfrak{M} \equiv \mathfrak{M}'$. The symbol $\equiv$ is also used for congruences; between structures it has this meaning. Elementary equivalence is only defined for structures of the same vocabulary.

The following hold for $M$-structures $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$.

1. $\mathfrak{M} \equiv \mathfrak{M}$; if $\mathfrak{M} \equiv \mathfrak{M}'$ then $\mathfrak{M}' \equiv \mathfrak{M}$; if $\mathfrak{M} \equiv \mathfrak{M}'$ and $\mathfrak{M}' \equiv \mathfrak{M}''$ then $\mathfrak{M} \equiv \mathfrak{M}''$.
2. (The theory of a structure) $\mathfrak{M} \models \operatorname{Th}(\mathfrak{M})$; for every $M$-sentence $A$ exactly one of $A$, $\neg A$ is in $\operatorname{Th}(\mathfrak{M})$; and $\operatorname{Th}(\mathfrak{M}) \models A$ if and only if $A \in \operatorname{Th}(\mathfrak{M})$. Moreover $\mathfrak{M} \models \operatorname{Th}(\mathfrak{M}')$ alone already implies $\mathfrak{M} \equiv \mathfrak{M}'$.
3. (Isomorphic structures) If $\mathfrak{M} \cong \mathfrak{M}'$, then $\mathfrak{M} \equiv \mathfrak{M}'$.
4. (The converse fails) There is a structure with countably infinite domain that is elementarily equivalent, but not isomorphic, to the standard model of arithmetic $\mathfrak{N}$.
5. (Countable structures) If $L$ is a language and $\mathfrak{M}$ an $L$-structure, there is an $L$-structure $\mathfrak{K}$ with countable domain and $\mathfrak{M} \equiv \mathfrak{K}$. If the domain of $\mathfrak{M}$ is infinite, the domain of $\mathfrak{K}$ can be taken countably infinite.
6. (Finite domains) Let $\mathfrak{M} \equiv \mathfrak{M}'$ and let the domain of $\mathfrak{M}$ have $n$ elements, $n$ a natural number.
   - (i) The domain of $\mathfrak{M}'$ has $n$ elements too. Hence the domains of two elementarily equivalent structures are both finite or both infinite.
   - (ii) $\mathfrak{M} \cong \mathfrak{M}'$.
7. (Reducts) If $M_0 \subseteq M$ is a vocabulary, then $\operatorname{Th}(\mathfrak{M}|_{M_0}) = \operatorname{Th}(\mathfrak{M}) \cap \mathrm{Sent}_{M_0}$. Hence $\mathfrak{M} \equiv \mathfrak{M}'$ implies $\mathfrak{M}|_{M_0} \equiv \mathfrak{M}'|_{M_0}$.
:::

## 직관

이론은 "이런 문장들이 참이다"라고 적은 목록입니다. 목록이 먼저 있으면 그것을 모두 참으로 만드는 구조가 모형이고, 구조가 먼저 있으면 거기서 참인 문장을 모두 모은 것이 그 구조의 이론입니다.

초등 동치는 1차 논리의 문장으로는 두 구조를 구별하지 못한다는 뜻입니다. 동형은 두 구조가 원소의 이름만 다르다는 뜻이므로 더 강한 조건입니다. 정의역이 유한하면 두 조건이 같아집니다. 원소가 $n$개뿐이면 "서로 다른 $n$개의 원소가 있고 그것들이 기호들과 이런저런 관계에 있다"를 유한한 문장 하나로 적어, 맞지 않는 짝짓기를 모두 막을 수 있기 때문입니다. 정의역이 무한하면 원소를 모두 늘어놓는 문장을 적을 수 없습니다.

초등 동치임을 정의만으로 보이려면 문장마다 참을 견주어야 하는데, 문장은 무한히 많습니다. 그래서 동형을 거치거나 다른 정리를 쓰게 됩니다.

## 성질의 증명

:::proof
**(1)** $\equiv$는 집합 $\operatorname{Th}(\mathfrak{M})$, $\operatorname{Th}(\mathfrak{M}')$, $\operatorname{Th}(\mathfrak{M}'')$ 사이의 같음으로 정했으므로 같음의 세 성질에서 나온다.

**(2)** 첫 주장은 정의이다. $A$가 $M$-문장이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models A$와 $\mathfrak{M} \models \neg A$ 가운데 정확히 하나가 성립한다. $A \in \operatorname{Th}(\mathfrak{M})$이면 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (ii)에 의해 $\operatorname{Th}(\mathfrak{M}) \models A$이고, $\operatorname{Th}(\mathfrak{M}) \models A$이면 $\mathfrak{M}$이 $\operatorname{Th}(\mathfrak{M})$의 모형이므로 $\mathfrak{M} \models A$이다.

$\mathfrak{M} \models \operatorname{Th}(\mathfrak{M}')$이라 하자. $\operatorname{Th}(\mathfrak{M}') \subseteq \operatorname{Th}(\mathfrak{M})$이다. 거꾸로 $A \in \operatorname{Th}(\mathfrak{M})$인데 $A \notin \operatorname{Th}(\mathfrak{M}')$이면 앞에서 본 것에 의해 $\neg A \in \operatorname{Th}(\mathfrak{M}') \subseteq \operatorname{Th}(\mathfrak{M})$이 되어 $A$와 $\neg A$가 모두 $\operatorname{Th}(\mathfrak{M})$의 원소이다. 이것은 모순이다. 따라서 $\operatorname{Th}(\mathfrak{M}) = \operatorname{Th}(\mathfrak{M}')$이다.

**(3)** [[isomorphic-structures|구조의 동형]]의 (4)이다.

**(4)** [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (3)에 의해 정의역이 가산 무한인 산술의 비표준 모형 $\mathfrak{M}$이 있다. 비표준 모형의 정의에 의해 $\mathfrak{M} \models \operatorname{Th}(\mathfrak{N})$이고 $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아니다. (2)에 의해 $\mathfrak{M} \equiv \mathfrak{N}$이다.

**(5)** $\operatorname{Th}(\mathfrak{M})$은 $\mathfrak{M}$을 모형으로 가지므로 만족가능하다. [[downward-lowenheim-skolem-theorem|아래 방향 뢰벤하임–스콜렘 정리]]의 (1)에 의해 정의역이 가산인 $\operatorname{Th}(\mathfrak{M})$의 모형 $\mathfrak{K}$가 있고, $\mathfrak{M}$의 정의역이 무한집합이면 같은 정리의 (2)에 의해 정의역이 가산 무한인 것이 있다. (2)에 의해 $\mathfrak{K} \equiv \mathfrak{M}$이다.

**(6)** $\mathfrak{M}$, $\mathfrak{M}'$의 정의역을 $D$, $D'$이라 하자.

(i) [[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $A_{=n}$은 $M$-문장이고 (6)에 의해 $\mathfrak{M} \models A_{=n}$이다. 그래서 $\mathfrak{M}' \models A_{=n}$이고, 다시 같은 (6)에 의해 $D'$은 원소를 $n$개 갖는다. 정의역은 공집합이 아니므로 유한한 정의역은 어떤 자연수 $n$에서 원소를 $n$개 갖고, 둘째 문장은 $\mathfrak{M}$과 $\mathfrak{M}'$의 자리를 바꾸어 쓴 것까지 합한 것이다.

(ii) $\{1, \dots, n\}$에서 $D$로의 전단사를 하나 잡아 $i$에서의 값을 $a_i$라 하고 $\vec{a} = \langle a_1, \dots, a_n \rangle$으로 둔다. $\Lambda$를 다음 꼴의 [[formula-with-parameters|n-논리식]] 전체의 집합이라 하자.

- $M$의 $k$자리 관계 기호 $R$와 함수 $\iota : \{1, \dots, k\} \to \{1, \dots, n\}$에서 $R x_{\iota(1)} \dots x_{\iota(k)}$.
- $M$의 $k$자리 항 기호 $f$와 함수 $\iota : \{1, \dots, k\} \to \{1, \dots, n\}$, $1 \le j \le n$인 정수 $j$에서 $f x_{\iota(1)} \dots x_{\iota(k)} \doteq x_j$.

먼저 다음을 보인다. 전단사 $h : D \to D'$이 모든 $\lambda \in \Lambda$에서
$$
\begin{gathered}
\mathfrak{M} \models \lambda[\vec{a}] \text{인 것이 정확히} \\
\mathfrak{M}' \models \lambda[h(a_1), \dots, h(a_n)] \\
\text{일 때}
\end{gathered} \quad (\mathrm{E}_h)
$$
라는 조건을 만족하면 $h$는 동형사상이다. $w$가 $D$의 원소의 길이 $k$인 열이면 $D$의 원소는 모두 어떤 $a_i$이고 $a_1, \dots, a_n$은 서로 다르므로 $w = \langle a_{\iota(1)}, \dots, a_{\iota(k)} \rangle$인 함수 $\iota$가 하나 있다. $R$이 $k$자리 관계 기호이면 $w \in R^{\mathfrak{M}}$인 것은 정확히 $\mathfrak{M} \models (R x_{\iota(1)} \dots x_{\iota(k)})[\vec{a}]$일 때이고, 조건 $(\mathrm{E}_h)$에 의해 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때이다. $f$가 $k$자리 항 기호이면 $\mathfrak{M}$에서 $f$의 $w$에서의 값은 어떤 $a_j$이므로 $\mathfrak{M} \models (f x_{\iota(1)} \dots x_{\iota(k)} \doteq x_j)[\vec{a}]$이고, 조건 $(\mathrm{E}_h)$에 의해 $\mathfrak{M}'$에서 $f$의 $h \circ w$에서의 값은 $h(a_j)$이다. 이것은 구조의 동형의 정의의 (a)와 (b)이다.

이제 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이 없다고 하자. (i)에 의해 $D$와 $D'$은 모두 원소를 $n$개 갖는다. $D$에서 $D'$으로의 함수 전체의 집합은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한집합이고, 따라서 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $D$에서 $D'$으로의 전단사 전체의 집합도 유한집합이다. 그 전단사들을 $h_1, \dots, h_r$로 늘어놓자. 어느 $h_i$도 동형사상이 아니므로 $1 \le i \le r$마다 $h_i$가 $(\mathrm{E}_{h_i})$의 조건을 어기게 하는 $\lambda \in \Lambda$가 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해, 모든 $i$에서 $\lambda_i$가 그런 $\lambda$인 $\Lambda$의 원소의 열 $\lambda_1, \dots, \lambda_r$이 있다. $\mathfrak{M} \models \lambda_i[\vec{a}]$이면 $B_i = \lambda_i$로, 그렇지 않으면 $B_i = \neg \lambda_i$로 두면, 원소를 넣은 논리식의 (2)의 (i)에 의해 모든 $i$에서
$$
\begin{gathered}
\mathfrak{M} \models B_i[\vec{a}], \\
\mathfrak{M}' \not\models B_i[h_i(a_1), \dots, h_i(a_n)]
\end{gathered}
$$
이다. 크기를 말하는 문장의 $\mathrm{Dis}_n$을 써서
$$
\textstyle C = \bigl(\mathrm{Dis}_n \land \bigwedge_{i=1}^{r} B_i\bigr)
$$
로 두자. 크기를 말하는 문장의 (2)와 원소를 넣은 논리식의 (8)에 의해 $\mathfrak{M} \models C[\vec{a}]$이고, 원소를 넣은 논리식의 (4)의 (ii)에 의해 $M$-문장 $\exists x_1 \cdots \exists x_n C$는 $\mathfrak{M}$에서 참이다. $\mathfrak{M} \equiv \mathfrak{M}'$이므로 이 문장은 $\mathfrak{M}'$에서도 참이고, 같은 (4)의 (ii)에 의해 $\mathfrak{M}' \models C[b_1, \dots, b_n]$인 $b_1, \dots, b_n \in D'$이 있다. $\mathfrak{M}' \models \mathrm{Dis}_n[b_1, \dots, b_n]$이므로 $b_1, \dots, b_n$은 서로 다르다. 그래서 $h(a_i) = b_i$로 정한 함수 $h : D \to D'$은 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 그 상은 원소를 $n$개 갖는 $D'$의 부분집합이므로 유한집합의 부분집합의 2에 의해 $D'$과 같다. 곧 $h$는 전단사이고 어떤 $i$에서 $h = h_i$이다. 그런데 $\mathfrak{M}' \models B_i[b_1, \dots, b_n]$이므로 앞의 식과 모순이다.

**(7)** $\mathrm{Sent}_{M_0} \subseteq \mathrm{Sent}_M$이고([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)), $M_0$-문장의 참은 $\mathfrak{M}$과 $\mathfrak{M}|_{M_0}$에서 같으므로([[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (2)의 (iii)) 등식이 성립한다. 둘째 문장은 양변을 견준 것이다.
:::

## 예시와 반례

:::example[자연수의 순서와 정수의 순서]
$2$자리 관계 기호 하나로 된 언어 $L = \{\dot{<}\}$에서, 정의역이 $\mathbb{N}$인 구조와 정의역이 $\mathbb{Z}$인 구조를 $\dot{<}$를 보통의 $<$로 해석해 만듭시다. 두 정의역은 모두 가산 무한입니다. 문장 $\exists x_1 \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$은 "자기보다 작은 원소가 없는 원소가 있다"는 뜻이고, $\mathbb{N}$에서는 $1$ 때문에 참이며 $\mathbb{Z}$에서는 모든 $k$에 대해 $k - 1 < k$이므로 거짓입니다. 그래서 두 구조는 초등 동치가 아닙니다. 초등 동치가 아님을 보이는 데는 문장 하나면 충분합니다.
:::

:::example[비논리 기호가 없는 언어의 무한 구조]
공집합도 언어입니다. $\emptyset$-구조는 정의역만으로 정해지고, 지켜야 할 기호가 없으므로 정의역 사이의 전단사는 모두 동형사상입니다. 정의역이 $\mathbb{N}$인 $\emptyset$-구조 $\mathfrak{M}_1$과 정의역이 $\mathbb{R}$인 $\emptyset$-구조 $\mathfrak{M}_2$는 초등 동치입니다. (5)에 의해 $\mathfrak{M}_2 \equiv \mathfrak{K}$이고 정의역이 가산 무한인 $\mathfrak{K}$가 있고, 두 가산 무한 집합 사이에는 전단사가 있으므로 $\mathfrak{K} \cong \mathfrak{M}_1$이며, (3)과 (1)에 의해 $\mathfrak{M}_2 \equiv \mathfrak{M}_1$입니다. [[reals-are-not-countably-infinite|실수 집합은 가산 무한이 아니다]]에 의해 $\mathbb{N}$과 $\mathbb{R}$ 사이에는 전단사가 없으므로 이 둘은 동형이 아닙니다.
:::

:::counterexample[원소의 개수가 같아도 초등 동치가 아닌 두 유한 구조]
$1$자리 관계 기호 하나로 된 언어 $\{R\}$에서 정의역이 $\{1, 2\}$인 두 구조를 생각합시다. 하나는 $R$을 $\{\langle 1 \rangle\}$로, 다른 하나는 $\{\langle 1 \rangle, \langle 2 \rangle\}$로 해석합니다. 문장 $\forall x_1 R x_1$은 뒤의 구조에서만 참이므로 둘은 초등 동치가 아닙니다. (6)의 (i)은 초등 동치이면 원소의 개수가 같다는 것이고 그 역을 말하지 않습니다.
:::

## 확인 질문

:::check[$\{R\}$-구조의 정의역이 $\{1, 2\}$이고 $R$의 해석이 $\{\langle 1 \rangle\}$인 것과 $\{\langle 2 \rangle\}$인 것은 초등 동치인가?]
그렇습니다. $1$과 $2$를 맞바꾸는 함수가 동형사상이므로 (3)에 의해 초등 동치입니다.
:::

:::check[$\mathfrak{M} \models T$이고 $\mathfrak{M}' \models T$인 $L$-이론 $T$가 있으면 $\mathfrak{M} \equiv \mathfrak{M}'$인가?]
아닙니다. $T = \emptyset$이면 모든 $L$-구조가 $T$의 모형입니다. (2)가 요구하는 것은 한 구조가 다른 구조의 이론 **전체**의 모형이라는 것입니다.
:::

:::check[(6)의 (ii)의 증명에서 어휘 $M$이 유한집합이라는 것을 썼는가?]
쓰지 않았습니다. $D$와 $D'$ 사이의 전단사가 유한 개이고, 전단사마다 그것을 막는 논리식 하나씩만 모으면 되므로 $M$의 기호가 무한히 많아도 문장 하나에는 유한 개만 나옵니다.
:::

---
title: 아래 방향 뢰벤하임–스콜렘 정리
title_en: Downward Löwenheim–Skolem Theorem
aliases: [뢰벤하임–스콜렘 정리, 뢰벤하임-스콜렘 정리, 가산 모형의 존재, downward Löwenheim–Skolem theorem, Löwenheim–Skolem theorem]
kind: theorem
field: logic-foundations
msc: ["03C07", "03B10"]
level: undergrad
summary: 언어 L 의 문장의 집합 Γ 가 만족가능하면 Γ 는 정의역이 가산인 L-구조를 모형으로 갖고, 정의역이 무한인 모형을 가지면 정의역이 가산 무한인 모형을 갖는다. 이 강의의 판은 가산 언어에서 크기가 가산인 모형 하나가 있다는 것이고, 주어진 모형의 정의역의 부분집합을 정의역으로 하는 모형이나 다른 무한 크기의 모형을 말하지 않는다. 그래서 정의역이 비가산인 구조에서만 참인 문장의 집합은 없다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, satisfiable-implies-consistent, completeness-theorem, sentences-about-size, isomorphic-structures, countably-infinite-set, finite-set, natural-numbers-are-infinite, reals-and-power-set-of-naturals, composition-preserves-injectivity-and-surjectivity]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Löwenheim–Skolem Theorem 절, 머리글, Theorem thm:downward-ls 와 그 증명, Example Skolem's Paradox, content/first-order-logic/completeness/downward-ls.tex:10–61; Expressing the Size of Structures 절, A_{=n} 의 명제와 끝 문단, content/first-order-logic/models-theories/size-of-structures.tex:39–54, 63–70; Compactness and Löwenheim–Skolem Properties 절, Downward Löwenheim–Skolem property 의 정의, content/model-theory/lindstrom/ls-property.tex:23–26; The Löwenheim–Skolem Theorem Fails for Second-order Logic 절, content/second-order-logic/metatheory/loewenheim-skolem.tex:13–43"
    checked: original
    note: "출처의 Theorem thm:downward-ls(20–24행)는 'If Γ is consistent then it has an enumerable model, i.e., it is satisfiable in a structure whose domain is either finite or denumerable' 이고, 증명(26–31행)은 완전성 정리의 증명이 주는 구조의 정의역이 언어의 항의 집합보다 크지 않다는 것이다. 이 항목의 (1)은 가정을 '만족가능' 으로 적었고 증명은 이 사이트의 완전성 정리 (1)과 (3)의 (ii)이다. 머리글(12–18행)은 '이론이 무한 모형을 가지면 많아야 가산 무한인(at most denumerable) 모형도 갖는다' 고 적고, 그 결과로 비가산인 크기는 1차 문장이나 문장의 집합으로 표현할 수 없다고 적는다. 이 항목의 (2)는 무한 모형에서 가산 무한인 모형을 얻는 꼴이고, (3)은 머리글의 그 결과이다. size-of-structures.tex:63–70 도 '유한인 구조라는 성질과 비가산인 구조라는 성질은 문장의 무한집합으로도 표현할 수 없고 이것은 콤팩트성 정리와 뢰벤하임–스콜렘 정리에서 나온다' 고 적는다. 출처 33–46행은 같음이 없는 언어에서 가산 무한인 모형이 있다는 판이고, 이 항목은 그 판을 따로 두지 않는다. 출처 48–61행의 '스콜렘의 역설' 은 ZFC 의 모형이 비가산이라고 말해지는 집합을 원소로 가지면서 그 자신은 가산일 수 있다고 적는다. 반례 '원소가 정확히 셋인 모형만 갖는 문장'의 A_{=3} 은 출처 size-of-structures.tex:39–54 의 A_{=n}(정의역의 원소가 정확히 n 개일 때 참)을 n = 3 에 쓴 것과 같은 발상이다. 이 사이트의 A_{=n} 은 A_{≥n} ∧ ¬A_{≥n+1} 로 정의되어 출처의 식과 꼴이 다르다. 출처 model-theory/lindstrom/ls-property.tex:23–26 은 추상 논리의 아래 방향 뢰벤하임–스콜렘 성질을 '만족가능한 Γ 는 모두 가산(enumerable) 모형을 갖는다' 로 정의하고, 이것은 이 항목의 (1)과 같은 꼴이다. 출처 second-order-logic/metatheory/loewenheim-skolem.tex:13–21 은 아래 방향 뢰벤하임–스콜렘 정리를 '무한 모형을 갖는 문장의 집합은 가산 모형을 갖는다' 로 적고 완전성 정리의 증명이 만드는 모형이 가산이라는 것에서 나온다고 적는다. 같은 파일 25–43행은 2차 논리에서는 ¬Count 가 정확히 정의역이 비가산인 구조에서 참이어서, 무한 모형은 있지만 가산 모형은 없는 문장이 있다고 보인다. 이 항목의 (3)과 확인 질문 '정의역이 비가산인 구조만 모형으로 갖는, 만족가능한 $L$-문장의 집합이 있는가?'는 1차 논리에서 같은 물음을 다룬다."
  - ref: open-logic-project-text
    loc: "The Theory of a Structure 절, Proposition prop:equiv 의 증명과 Remark remark:R, content/model-theory/basics/theory-of-m.tex:43–62; Dense Linear Orders 절, 끝 Remark, content/model-theory/basics/dlo.tex:69–84"
    checked: original
    note: "예시 '실수의 순서와 같은 문장이 참인 가산 구조'는 출처의 Remark remark:R(theory-of-m.tex:51–62)과 같은 대상, 같은 발상이다. 출처는 2자리 술어 하나의 언어에서 ⟨ℝ, <⟩ 의 이론 Th(R) 이 뢰벤하임–스콜렘 정리로 가산 모형 S 를 갖고, R 과 S 는 같은 문장이 참이지만 동형이 아니라고 적는다. 출처는 동형이 아님을 따로 보이지 않고, 이 예시는 가산 무한 집합과 ℝ 사이의 전단사가 없다는 것으로 보인다. 두 구조에서 참인 문장이 같다는 논증(R 에서 거짓인 문장의 부정이 이론에 든다)은 출처 Proposition prop:equiv 의 증명(43–49행)과 같다. 출처 dlo.tex:69–84 은 그 가산 모형이 끝점 없는 조밀한 선형 순서여서 (ℚ, <) 와 동형이라고 이어서 적는다."
  - ref: sep-axiom-of-choice
    loc: "4. Mathematical Applications of the Axiom of Choice, Löwenheim-Skolem-Tarski Theorem, ac.txt:1138–1143"
    checked: original
    note: "줄 번호는 2021-12-10 판을 텍스트로 옮긴 ac.txt 의 것이다. 출처는 'Löwenheim-Skolem-Tarski Theorem (Löwenheim 1915, Skolem 1920, Tarski and Vaught 1957): a first-order sentence having a model of infinite cardinality κ also has a model of any infinite cardinality μ such that μ ≤ κ. This was proved equivalent to AC by Tarski.' 라고 적는다. 이 항목의 진술은 이것과 다르다. 언어가 가산이고, 크기가 가산 무한인 모형 하나가 있다는 것만 말하며, κ 보다 작은 다른 무한 크기의 모형이나 주어진 모형에 대한 관계를 말하지 않는다. 그래서 출처가 적는 선택 공리와의 동치는 이 항목의 진술에 관한 것이 아니다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 진술 끝의 증명 없는 주장을 (3)으로 올리고 설명 문장 7건과 출처 겹침 5건을 보완"
updated: 2026-12-16
---

:::statement
언어와 $\mathrm{Sent}_L$은 [[first-order-language|1차 언어]]와 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, $\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것이다. 무한집합은 [[finite-set]]의 것이고, 가산, 가산 무한, 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어이고 $\Gamma$는 $\mathrm{Sent}_L$의 부분집합이다. 1차 언어의 (3)에 의해 $L$은 가산이다.

1. (가산 모형) $\Gamma$가 만족가능하면 $\Gamma$는 정의역이 가산인 $L$-구조를 모형으로 갖는다.
2. (가산 무한 모형) $\Gamma$가 정의역이 무한집합인 모형을 가지면, $\Gamma$는 정의역이 가산 무한인 $L$-구조를 모형으로 갖는다.
3. (비가산은 말할 수 없다) $\Lambda \subseteq \mathrm{Sent}_L$이면, "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models \Lambda$인 것은 정확히 $\mathfrak{M}$의 정의역이 비가산일 때"인 $\Lambda$는 없다.

이 판은 가산 언어에서, 정의역이 가산인 모형 **하나**가 있다는 것만 말한다. (2)의 모형의 정의역이 주어진 무한 모형의 정의역의 부분집합이라는 것도, 주어진 모형보다 작은 다른 무한 크기의 모형이 있다는 것도 말하지 않는다.
:::

:::english
Let $L$ be a language (countable, as all languages in this course) and $\Gamma \subseteq \mathrm{Sent}_L$.

1. If $\Gamma$ is satisfiable, then $\Gamma$ has a model that is an $L$-structure with countable domain.
2. If $\Gamma$ has a model with infinite domain, then $\Gamma$ has a model that is an $L$-structure with countably infinite domain.
3. There is no $\Lambda \subseteq \mathrm{Sent}_L$ such that, for every $L$-structure $\mathfrak{M}$, $\mathfrak{M} \models \Lambda$ iff the domain of $\mathfrak{M}$ is uncountable.

This version only asserts that some model of countable size exists; it says nothing about submodels of a given model or about other infinite sizes.
:::

## 직관

[[completeness-theorem|완전성 정리]]가 만드는 모형의 정의역은 닫힌 항의 동치류 전체입니다. 언어가 가산이면 닫힌 항도 가산 개이므로 그 정의역은 가산입니다. (1)은 이 사실을 "만족가능하면"이라는 가정으로 다시 적은 것입니다. 원래 모형이 아무리 커도, $\Gamma$의 문장을 모두 참으로 만드는 가산 모형이 따로 있습니다.

(2)는 $\Gamma$에 "정의역이 무한하다"는 문장들 $\Gamma_\infty$를 더해서 얻습니다. $\Gamma \cup \Gamma_\infty$의 모형은 정확히 정의역이 무한한 $\Gamma$의 모형이므로, (1)이 주는 가산 모형은 무한이기도 해서 가산 무한입니다.

그래서 1차 문장의 집합으로는 정의역이 비가산인 구조만을 가려낼 수 없습니다((3)). 실수의 순서처럼 정의역이 비가산인 구조를 문장으로 아무리 많이 적어도, 그 문장들을 모두 참으로 만드는 가산 구조가 있습니다(예시 '실수의 순서와 같은 문장이 참인 가산 구조').

같은 이름으로 더 많은 것을 말하는 판도 있습니다. 예컨대 스탠퍼드 철학 백과사전의 선택 공리 항목은 "뢰벤하임–스콜렘–타르스키 정리"를, 크기가 무한 기수 $\kappa$인 모형을 갖는 1차 문장은 $\kappa$ 이하의 모든 무한 기수 크기의 모형을 갖는다는 것으로 적습니다. 이 강의는 가산 언어만 다루고 모형의 크기는 "가산"과 "가산 무한"만 말하며, 그런 판은 싣지 않습니다.

## 증명

:::idea
(1)은 만족가능에서 무모순을 얻고 완전성 정리를 쓴다. (2)는 $\Gamma \cup \Gamma_\infty$에 (1)을 쓴다. (3)은 정의역이 $\mathbb{R}$인 구조로 $\Lambda$가 만족가능함을 보이고 (1)을 쓴다.
:::

:::hint
(2)에서 "가산이고 무한이면 가산 무한"은 [[countably-infinite-set|가산 무한 집합]]의 정의(가산은 유한이거나 가산 무한)에서 바로 나온다.
:::

:::proof
**(1)** $\Gamma$가 만족가능하면 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $\Gamma$의 모형인 $L$-구조가 있고, [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 $\Gamma$는 무모순인 집합이다. [[completeness-theorem|완전성 정리]]의 (1)에 의해 $\Gamma$는 정의역이 가산인 $L$-구조를 모형으로 갖는다.

**(2)** $\mathfrak{M}$이 정의역 $D$가 무한집합인 $\Gamma$의 모형이라 하자. 타당, 만족가능, 논리적 귀결의 (1)에 의해 $\mathfrak{M}$은 $L$-구조로 잡을 수 있다. [[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $\Gamma_\infty \subseteq \mathrm{Sent}_L$이므로 $\Gamma \cup \Gamma_\infty \subseteq \mathrm{Sent}_L$이고, 같은 항목의 (8)에 의해 $\mathfrak{M} \models \Gamma_\infty$이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{M} \models \Gamma \cup \Gamma_\infty$이다. (1)에 의해 정의역 $D'$이 가산인 $L$-구조 $\mathfrak{M}'$으로서 $\mathfrak{M}' \models \Gamma \cup \Gamma_\infty$인 것이 있다. 만족은 자유변수의 값으로 정해진다의 (6)에 의해 $\mathfrak{M}' \models \Gamma$이고 $\mathfrak{M}' \models \Gamma_\infty$이며, 크기를 말하는 문장의 (8)에 의해 $D'$은 무한집합이다. $D'$은 가산, 곧 유한집합이거나 가산 무한이고 유한집합이 아니므로 가산 무한이다.

**(3)** 그런 $\Lambda$가 있다고 하자. $\mathbb{R}$은 공집합이 아니므로 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\mathbb{R}$인 $L$-구조 $\mathfrak{R}$이 있다. [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 의해 $\mathbb{R}$은 비가산이므로 $\mathfrak{R} \models \Lambda$이고, $\Lambda$는 만족가능하다. (1)에 의해 정의역이 가산인 $L$-구조 $\mathfrak{M}$으로서 $\mathfrak{M} \models \Lambda$인 것이 있다. $\Lambda$의 성질에 의해 $\mathfrak{M}$의 정의역은 비가산인데, [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 비가산인 집합은 유한집합도 가산 무한도 아니므로 가산이 아니다. 이것은 모순이다.
:::

## 예시와 반례

:::example[실수의 순서와 같은 문장이 참인 가산 구조]
$\dot{<} = R^2_1$을 [[structure-for-a-language|L-구조]]의 (4)의 두 자리 관계 기호라 하고 $L = \{\dot{<}\}$로 둡시다. 정의역이 $\mathbb{R}$이고 $\dot{<}$를 $\{\langle x, y \rangle : x, y \in \mathbb{R},\ x < y\}$로 해석하는 $L$-구조를 $\mathfrak{R}$이라 하고, $\mathfrak{R}$에서 참인 $L$-문장 전체를 $\Theta$라 합시다. $\mathfrak{R} \models \Theta$이고, [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (2)에 의해 $\mathbb{N} \subseteq \mathbb{R}$인 $\mathbb{R}$은 무한집합이므로, (2)에 의해 정의역 $D$가 가산 무한인 $L$-구조 $\mathfrak{M}$으로서 $\mathfrak{M} \models \Theta$인 것이 있습니다.

$\mathfrak{M}$에서 참인 $L$-문장은 정확히 $\mathfrak{R}$에서 참인 $L$-문장입니다. $\mathfrak{R}$에서 참인 문장은 $\Theta$의 원소라서 $\mathfrak{M}$에서 참이고, $\mathfrak{R}$에서 거짓인 문장 $A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\neg A \in \Theta$이므로 $\mathfrak{M}$에서 거짓입니다. 그런데도 $\mathfrak{M}$과 $\mathfrak{R}$은 [[isomorphic-structures|구조의 동형]]의 뜻으로 동형이 아닙니다. 동형사상 $h : D \to \mathbb{R}$이 있으면 전단사 $g : \mathbb{N} \to D$와의 합성 $h \circ g$가 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]에 의해 $\mathbb{N}$에서 $\mathbb{R}$로의 전단사가 되어, $\mathbb{R}$이 비가산이라는 것([[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4))과 어긋나기 때문입니다. 같은 문장이 참인 두 구조가 동형이 아닐 수 있습니다.
:::

:::counterexample[원소가 정확히 셋인 모형만 갖는 문장]
(2)에는 정의역이 무한한 모형이 있다는 가정이 필요합니다. $L = \emptyset$이고 $\Gamma = \{A_{=3}\}$이면([[sentences-about-size|크기를 말하는 문장]]의 $A_{=3}$), 같은 항목의 (6)에 의해 $\Gamma$의 모형은 정확히 정의역이 원소를 $3$개 갖는 유한집합인 구조입니다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1, 2, 3\}$인 구조가 있으므로 $\Gamma$는 만족가능하고 (1)의 결론이 성립하지만, 정의역이 가산 무한인 모형은 없습니다.
:::

## 확인 질문

:::check[정의역이 비가산인 구조만 모형으로 갖는, 만족가능한 $L$-문장의 집합이 있는가?]
없습니다. 만족가능한 $\Gamma \subseteq \mathrm{Sent}_L$은 (1)에 의해 정의역이 가산인 모형을 갖습니다. 만족 불가능한 집합은 모형이 없으므로 "모든 모형의 정의역이 비가산"이 공허하게 성립하는데, 그런 집합은 (3)이 말하는 $\Lambda$가 아닙니다. 정의역이 $\mathbb{R}$인 구조에서 거짓이기 때문입니다.
:::

:::check[(1)의 모형과 $\Gamma$의 처음 모형 사이에 어떤 관계가 있다고 말할 수 있는가?]
이 항목은 아무 관계도 말하지 않습니다. (1)은 $\Gamma$의 문장이 모두 참이라는 것만 같은 가산 모형이 있다는 것이고, 그 정의역이 처음 모형의 정의역의 부분집합이라거나 처음 모형과 같은 $L$-문장이 참이라는 것은 진술에 없습니다. 처음 모형에서 참인 $L$-문장 전체를 $\Gamma$로 잡으면 두 구조에서 참인 $L$-문장이 같아지고, 예시 '실수의 순서와 같은 문장이 참인 가산 구조'가 그렇게 했습니다.
:::

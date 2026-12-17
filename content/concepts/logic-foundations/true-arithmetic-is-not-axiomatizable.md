---
title: 𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다
title_en: True Arithmetic Is Not Axiomatizable
aliases: [참인 산술은 공리화 가능하지 않다, 참인 문장 전체는 공리화되지 않는다, true arithmetic, true arithmetic is not axiomatizable, TA is not axiomatizable]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 표준 모형 𝔑 에서 참인 문장만 모은 결정가능한 공리 집합은 어느 것이나, 참이지만 도출하지 못하고 부정도 도출하지 못하는 문장을 남긴다. 그래서 𝔑 에서 참인 산술의 문장 전체는 결정가능한 공리 집합의 정리 전체가 될 수 없고, 그 집합 자체도 결정가능하지 않다.
requires: [godel-first-incompleteness-theorem, omega-consistency, tarski-undefinability-theorem, axiomatizable-theory, robinson-arithmetic, structure-for-a-language, free-variables-and-sentences, derivability-first-order, satisfaction-depends-on-free-variables, decidable-set-and-relation, godel-numbering-of-strings, computably-enumerable-set]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Q has no Complete, Consistent, Axiomatizable Extensions 절, 정리 뒤의 설명, content/incompleteness/theories-computability/first-incompleteness.tex:26–43"
    checked: original
    note: "출처는 𝖰 의 완전하고 무모순이며 공리화 가능한 확장이 없다는 정리(14–18행) 뒤의 설명에서, 셋 가운데 하나를 버리면 나머지 둘은 가질 수 있다고 하며 'the set of true sentences of arithmetic is complete and consistent, but it is not computably axiomatized'(42–43행)라고 적는다. (2)는 이 문장의 마지막 부분이다. 출처는 그 정리를, 𝖰 의 무모순이고 결정가능한 확장이 없다는 것과 완전하고 공리화 가능한 이론은 결정가능하다는 것으로 증명하고(20–24행), 이 항목은 (1)을 괴델의 제1 불완전성 정리의 (4), (5)로 보인다."
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Definitions 절, true arithmetic 의 정의와 설명, content/incompleteness/introduction/definitions.tex:73–83, 155–167; Undecidability and Incompleteness 절, 연습문제, content/incompleteness/introduction/undecidability.tex:112–116"
    checked: original
    note: "출처는 표준 모형에서 참인 문장 전체를 TA 로 정의하고(73–78행) TA 가 이론이라는 것, 곧 TA 가 의미론적으로 함의하는 문장이 TA 의 원소라는 것을 적으며(81–83행), TA 는 모든 문장 A 에서 A 나 ¬A 를 함의하므로 complete 라고 설명한다(161–167행). (3)의 둘째 문장의 '모든 문장을 가른다'는 이것을 도출로 적은 것이다. 출처의 연습문제(undecidability.tex:112–116)는 TA 가 공리화 가능하지 않음을 보이라고 하며 'You may assume that TA represents all decidable properties.' 라고 덧붙이고, (2)와 같은 결론이다."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Consistent Extensions of Q are Undecidable 절, Corollary, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:75–81"
    checked: original
    note: "출처의 'True arithmetic is not decidable.'(79–81행)은 (3)의 첫 문장이다. 출처는 이것을 바로 앞의 정리 'Let T be any consistent theory that includes Q. Then T is not decidable.'(40–43행)의 따름정리로 두고, 이 항목은 괴델의 제1 불완전성 정리의 (4)로 얻는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(로서 정리의 n = 0 경우를 출처와 대조, 참인 산술의 두 따름을 괴델 (4)(5)에서 따라감)"
---

:::statement
$L_A$, 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 정리 전체 $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, 공리화 가능, "모든 문장을 가른다"는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, ω-무모순은 [[omega-consistency|ω-무모순]]의 것이며, 괴델 문장 $G_\Gamma$는 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

다음이 성립한다.

1. (참인 공리 집합은 참을 다 도출하지 못한다) $\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $\mathfrak{N} \models \Gamma$라 하자. 그러면 $\operatorname{Thm}(\Gamma)$는 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합의 부분집합이고, $\mathfrak{N}$에서 참이면서 $\Gamma \nvdash A$이고 $\Gamma \nvdash \neg A$인 $L_A$-문장 $A$가 있다. 예컨대 $\Gamma' = \Gamma \cup \mathsf{Q}$로 두면 $\Gamma'$은 결정가능하고 $\mathsf{Q} \subseteq \Gamma' \subseteq \mathrm{Sent}_{L_A}$이며, 괴델 문장 $G_{\Gamma'}$이 그런 $A$이다. 특히 $\operatorname{Thm}(\Gamma)$는 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합과 다르다.
2. (공리화 가능하지 않다) $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합은 공리화 가능하지 않다. 곧 $\operatorname{Thm}(\Gamma)$가 이 집합과 같은 결정가능한 $\Gamma \subseteq \mathrm{Sent}_{L_A}$는 없다.
3. (결정가능하지 않다) $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합은 결정가능하지 않다. 이 집합은 $\mathsf{Q}$를 품고, ω-무모순이며, 모든 문장을 가른다.
:::

:::english
(1) If $\Gamma$ is a decidable set of $L_A$-sentences true in $\mathfrak{N}$, then every theorem of $\Gamma$ is true, and some true sentence (for instance the Gödel sentence of $\Gamma \cup \mathsf{Q}$) is neither derivable nor refutable from $\Gamma$; so $\operatorname{Thm}(\Gamma)$ is not the set of all true sentences. (2) The set of $L_A$-sentences true in $\mathfrak{N}$ is not axiomatizable. (3) That set is not decidable, although it contains $\mathsf{Q}$, is ω-consistent and decides every sentence.
:::

## 직관

$\mathfrak{N}$에서 참인 문장 전체는 수에 대한 질문에 모두 답합니다. 문장마다 그것이나 그 부정이 참이기 때문입니다. 그런데 이 집합을 결정가능한 공리 집합에서 도출되는 것으로 얻을 수는 없습니다. 참인 문장만 공리로 고르면 그 공리 집합은 $\mathfrak{N}$을 모형으로 가지므로 ω-무모순이고, 거기에 $\mathsf{Q}$를 더해도 그렇습니다. 그러면 괴델의 제1 불완전성 정리가 참이지만 도출되지 않는 문장 $G_{\Gamma'}$을 내어 줍니다.

참인 문장 전체 자체를 공리 집합으로 쓰면 모든 참이 도출되지만, 그 집합은 결정가능하지 않습니다. 이것은 같은 정리를 참인 문장 전체에 거꾸로 쓴 것입니다. 이 집합은 결정가능이라는 조건 하나만 빼고 괴델의 제1 불완전성 정리의 모든 가정을 만족하는데 모든 문장을 가르기 때문입니다.

## 증명

:::idea
(1) $\Gamma$에 $\mathsf{Q}$를 더한 $\Gamma'$은 여전히 결정가능하고 $\mathfrak{N}$에서 참이므로 ω-무모순이다. 괴델의 제1 불완전성 정리의 (4), (5)가 $G_{\Gamma'}$을 준다. (2)는 (1)에서, (3)은 괴델의 제1 불완전성 정리의 (4)를 참인 문장 전체에 써서 얻는다.
:::

:::proof
아래에서 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합을 "참인 문장 전체"로 줄여 부른다.

**(1)** $\Gamma \vdash A$인 $L_A$-문장 $A$는 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N}$에서 참이므로 $\operatorname{Thm}(\Gamma)$는 참인 문장 전체의 부분집합이다.

$\Gamma' = \Gamma \cup \mathsf{Q}$가 결정가능하다는 것: [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 $\ulcorner \Gamma \urcorner$은 재귀 관계이고, $\mathsf{Q}$는 여덟 개의 문장의 집합이므로 같은 (4)에 의해 $\ulcorner \mathsf{Q} \urcorner$도 재귀 관계이다. $\ulcorner \Gamma' \urcorner = \ulcorner \Gamma \urcorner \cup \ulcorner \mathsf{Q} \urcorner$이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)에 의해 $\ulcorner \Gamma' \urcorner$은 재귀 관계이고, 같은 (4)에 의해 $\Gamma'$은 결정가능하다. 로빈슨 산술의 (1)에 의해 $\mathsf{Q} \subseteq \Gamma' \subseteq \mathrm{Sent}_{L_A}$이다.

로빈슨 산술의 (2)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{N} \models \Gamma'$이므로 [[omega-consistency|ω-무모순]]의 (2)에 의해 $\Gamma'$은 ω-무모순이고, 그 (1)에 의해 무모순이다. [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 (4)에 의해 $\Gamma' \nvdash G_{\Gamma'}$이고 $\Gamma' \nvdash \neg G_{\Gamma'}$이며, 그 (5)에 의해 $\mathfrak{N} \models G_{\Gamma'}$이다. $\Gamma \subseteq \Gamma'$이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)(단조)에 의해 $\Gamma \nvdash G_{\Gamma'}$이고 $\Gamma \nvdash \neg G_{\Gamma'}$이다. 그래서 $A = G_{\Gamma'}$은 참인 문장 전체의 원소이지만 $\operatorname{Thm}(\Gamma)$의 원소가 아니다.

**(2)** $\Gamma$가 결정가능하고 $\operatorname{Thm}(\Gamma)$가 참인 문장 전체와 같다고 하자. 결정가능한 공리 집합과 정리 전체의 (1)에 의해 $\Gamma \subseteq \operatorname{Thm}(\Gamma)$이므로 $\Gamma$의 원소는 모두 참이고, $\mathfrak{N} \models \Gamma$이다. 그러면 (1)에 의해 $\operatorname{Thm}(\Gamma)$는 참인 문장 전체와 달라서 가정과 어긋난다.

**(3)** 참인 문장 전체를 $\Gamma$로 쓰자. 로빈슨 산술의 (1), (2)에 의해 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고, ω-무모순의 (2)에 의해 $\Gamma$는 ω-무모순이다. $L_A$-문장 $A$마다 만족은 자유변수의 값으로 정해진다의 (4)(ii)에 의해 $A$와 $\neg A$ 가운데 하나는 $\mathfrak{N}$에서 참이므로 $\Gamma$의 원소이고, 도출 가능과 무모순의 (2)(반사)에 의해 $\Gamma$에서 도출된다. 그래서 $\Gamma$는 모든 문장을 가른다. $\Gamma$가 결정가능하다면 괴델의 제1 불완전성 정리의 (4)에 의해 $\Gamma$는 모든 문장을 가르지 않아야 하므로 어긋난다. 그래서 $\Gamma$는 결정가능하지 않다.
:::

## 예시와 반례

:::example[괴델 문장을 더해 가도 끝나지 않는다]
$\Gamma_0 = \mathsf{Q}$로 두면 $\mathfrak{N} \models \Gamma_0$이고, (1)에 의해 $G_{\mathsf{Q}}$는 $\mathfrak{N}$에서 참이지만 $\mathsf{Q}$에서 도출되지 않습니다. 그래서 $\Gamma_1 = \mathsf{Q} \cup \{G_{\mathsf{Q}}\}$는 $\mathsf{Q}$보다 많은 문장을 도출하고, 아홉 개의 참인 문장의 집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 결정가능하며 $\mathfrak{N} \models \Gamma_1$입니다. (1)을 $\Gamma_1$에 다시 쓰면($\Gamma_1 \cup \mathsf{Q} = \Gamma_1$) $G_{\Gamma_1}$이 $\mathfrak{N}$에서 참이지만 $\Gamma_1$에서 도출되지 않습니다. 괴델 문장을 이렇게 하나 더할 때마다 참인 문장만 모은 결정가능한 유한집합이 새로 생기지만, 그때마다 (1)이 다시 쓰이므로 어느 단계에서 멈추어도 그 정리 전체는 참인 문장 전체가 되지 않습니다.
:::

:::counterexample[참이라는 가정을 빼면 (1)의 결론이 거짓이 되는 집합]
$\Gamma = \mathsf{Q} \cup \{\bot\}$은 유한집합이므로 결정가능하지만 $\mathfrak{N} \not\models \bot$이므로 $\mathfrak{N} \models \Gamma$가 아닙니다. $\bot \in \Gamma$이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (1)과 (2)에 의해 $\operatorname{Thm}(\Gamma) = \mathrm{Sent}_{L_A}$이고, 참이면서 $\Gamma$에서 도출되지 않는 문장은 없습니다. 이 $\operatorname{Thm}(\Gamma)$는 참인 문장 전체를 품지만 $\bot$을 원소로 가지므로 그보다 큽니다. 그래서 (1)의 "$\operatorname{Thm}(\Gamma)$는 참인 문장 전체의 부분집합이다"와 "참이지만 도출되지 않는 문장이 있다"는 둘 다 $\mathfrak{N} \models \Gamma$를 가정해야 합니다.
:::

## 확인 질문

:::check[(2)에서 "결정가능한"을 빼면 어떻게 되는가?]
참인 문장 전체를 $\Gamma$로 두면 $\operatorname{Thm}(\Gamma)$는 참인 문장 전체와 같습니다. [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (1)에 의해 $\Gamma \subseteq \operatorname{Thm}(\Gamma)$이고, [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\Gamma$에서 도출되는 $L_A$-문장은 참이기 때문입니다. (3)에 의해 이 $\Gamma$는 결정가능하지 않으므로 (2)와 어긋나지 않습니다.
:::

:::check[(2)를 타르스키 정리로 보일 수 있는가?]
있습니다. 결정가능한 $\Gamma$에서 $\operatorname{Thm}(\Gamma)$가 참인 문장 전체와 같다면, [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$는 계산 가능 열거 집합이고, 이것은 참인 $L_A$-문장의 괴델 수 전체와 같습니다. [[tarski-undefinability-theorem|타르스키 정리]]의 (2)에 의해 그 집합은 계산 가능 열거 집합이 아니므로 어긋납니다. 이 길은 이 항목의 증명에서 $\mathsf{Q}$를 더하는 단계와 ω-무모순을 쓰지 않습니다(타르스키 정리의 증명은 대각화 보조정리를 씁니다). 대신 참이지만 도출되지 않는 문장을 적어 주지는 않습니다.
:::

---
title: 모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다
title_en: Complete Axiomatizable Theories Are Decidable
aliases: [공리화 가능한 집합의 결정가능성, 모든 문장을 가르는 공리 집합, complete axiomatizable theory is decidable, complete decidable theory]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D35", "03B25"]
level: undergrad
summary: 산술의 언어의 문장의 결정가능한 집합 Γ 가 모든 문장을 가르면, Γ 의 정리 전체의 괴델 수의 집합은 결정가능 집합이다. Γ 가 모순이면 정리 전체는 문장 전체이고, 무모순이면 정리 전체와 그 여집합이 둘 다 계산 가능 열거 집합이다. 여집합의 증인은 문장이 아닌 수이거나 부정의 도출의 부호이다.
requires: [axiomatizable-theory, decidable-iff-set-and-complement-ce, derivations-are-primitive-recursive, derivability-first-order, numeral-and-substitution-are-primitive-recursive, codes-of-terms-and-formulas-are-primitive-recursive, godel-numbering-of-strings, code-of-finite-sequence, decidable-set-and-relation, computably-enumerable-set, free-variables-and-sentences, structure-for-a-language, term-and-first-order-formula]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Axiomatizable Complete Theories are Decidable 절, content/incompleteness/theories-computability/complete-decidable.tex:13–37"
    checked: original
    note: "출처의 Lemma(16–19행)는 공리화 가능하고 complete 인 이론이 결정가능하다는 것이다. 증명(21–37행)은 이론이 모순이면 모든 문장에 '그렇다'고 답하고, 무모순이면 A 의 도출과 ¬A 의 도출을 함께 찾아 먼저 나오는 것으로 답한다고 설명하며, 둘째 길로 이론이 계산 가능 열거이므로 여집합이 계산 가능 열거임을 보이면 된다고 하고 'A ∈ T̄ iff ¬A ∈ T' 를 든다. 이 항목의 증명은 둘째 길을 따르되, 여집합에 문장이 아닌 수도 들어 있으므로 그 수를 따로 증인 관계에 넣었다. 출처는 이 동치를 논리식 A 에 대해 적지만, 이것은 A 가 문장일 때의 말이다. 반례 '모순인 Γ 에서 부정의 도출을 증인으로 쓰기' 가 보이는 것, 곧 모순인 경우를 따로 다루어야 한다는 것은 출처 증명이 22–24행에서 모순인 이론을 먼저 떼어 내는 것과 같은 점이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. =E 의 새 변수 상한과 기호 바꾸기 보조 사실, 모든 문장을 가르는 경우의 여집합 증인을 따라가 보고 OL fixed-point-lemma 를 원문으로"
updated: 2026-12-17
---

:::statement
정리 전체 $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, 모든 문장을 가른다는 것은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이며, $\operatorname{conc}$은 [[code-of-finite-sequence|유한열의 부호]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 산술의 언어이고 $\vdash$는 $\vdash_{L_A}$이다. $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고
$$
\Theta_\Gamma = \{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}
$$
로 둔다.

1. (결정가능) $\Gamma$가 결정가능하고 모든 문장을 가르면 $\Theta_\Gamma$는 결정가능 집합이다.
2. (모순인 경우) $\Gamma$가 모순인 집합이면 $\Theta_\Gamma = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고, 이것은 원시 재귀이다.
3. (여집합의 증인) $\Gamma$가 결정가능하고 무모순이며 모든 문장을 가른다고 하자. $a \notin \ulcorner \mathrm{Sent}_{L_A} \urcorner$이거나, $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{Prf}_\Gamma(d, \operatorname{conc}(7, a))$인 $\langle a, d \rangle$ 전체인 $2$자리 관계 $V_\Gamma$는 재귀 관계이고
   $$
   \mathbb{Z}_{\ge 0} - \Theta_\Gamma = \{a : \exists d\, V_\Gamma(a, d)\}
   $$
   이다. 여기서 $L_A$-문장 $A$에서 $\operatorname{conc}(7, \ulcorner A \urcorner) = \ulcorner \neg A \urcorner$이다.
4. (공리화 가능한 집합으로 말하기) $T \subseteq \mathrm{Sent}_{L_A}$가 공리화 가능하고 모든 $L_A$-문장 $A$에서 $A \in T$이거나 $\neg A \in T$이면 $\{\ulcorner A \urcorner : A \in T\}$는 결정가능 집합이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Sent}_{L_A}$ and $\Theta_\Gamma = \{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$.

1. If $\Gamma$ is decidable and decides every sentence, then $\Theta_\Gamma$ is a decidable set.
2. If $\Gamma$ is inconsistent, $\Theta_\Gamma = \ulcorner \mathrm{Sent}_{L_A} \urcorner$, which is primitive recursive.
3. If $\Gamma$ is decidable, consistent and decides every sentence, the relation $V_\Gamma(a, d)$: "$a$ is not the Gödel number of an $L_A$-sentence, or it is and $\operatorname{Prf}_\Gamma(d, \operatorname{conc}(7, a))$" is recursive and the complement of $\Theta_\Gamma$ is $\{a : \exists d\, V_\Gamma(a, d)\}$; here $\operatorname{conc}(7, \ulcorner A \urcorner) = \ulcorner \neg A \urcorner$.
4. If $T \subseteq \mathrm{Sent}_{L_A}$ is axiomatizable and contains $A$ or $\neg A$ for every $L_A$-sentence $A$, then the set of Gödel numbers of $T$ is decidable.
:::

:::idea
정리 전체는 이미 계산 가능 열거 집합이어서, 정리인 문장은 도출의 부호를 찾다 보면 언젠가 확인됩니다. 모든 문장을 가르는 무모순인 집합에서는 정리가 아닌 문장이 바로 부정이 정리인 문장이므로, 정리가 아니라는 것도 부정의 도출을 찾아 확인할 수 있습니다. 둘을 함께 찾으면 어느 쪽이든 끝이 나므로 결정가능합니다. 무모순이라는 가정은 "정리가 아니다"와 "부정이 정리이다"를 같게 만드는 곳에서만 쓰이고, 모순인 집합은 정리 전체가 문장 전체이므로 따로 처리합니다.
:::

:::proof
**(2)** 결정가능한 공리 집합과 정리 전체의 (2)에 의해 $\operatorname{Thm}(\Gamma) = \mathrm{Sent}_{L_A}$이므로 $\Theta_\Gamma = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고, [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 원시 재귀이다.

**(3)** $L_A$-문장 $A$에서 $\neg A$는 $L_A$-문장이고([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)), [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $\ulcorner \neg A \urcorner = \operatorname{conc}(7, \ulcorner A \urcorner)$이다.

$V_\Gamma$가 재귀 관계라는 것: $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 항과 논리식의 괴델 수는 원시 재귀로 판정된다의 (8)에 의해 원시 재귀이고, 결정가능한 공리 집합과 정리 전체의 (4)에 의해 $\ulcorner \Gamma \urcorner$이 재귀 관계이므로 도출의 부호는 원시 재귀로 판정된다의 (6)(iv), (7)에 의해 $\operatorname{Prf}_\Gamma$는 재귀 관계이다. $\operatorname{conc}$은 유한열의 부호의 (4)에 의해 원시 재귀이므로, $\langle a, d \rangle$에서의 값이 $d$인 함수와 $\operatorname{conc}(7, a)$인 함수를 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)으로 $\operatorname{Prf}_\Gamma$에 넣으면 재귀 관계이다. 같은 항목의 (1), (2)에 의해 $V_\Gamma$는 재귀 관계이다.

$\Theta_\Gamma \subseteq \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다. $a \notin \Theta_\Gamma$라 하자. $a \notin \ulcorner \mathrm{Sent}_{L_A} \urcorner$이면 모든 $d$에서 $V_\Gamma(a, d)$이다. $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이면 $a = \ulcorner A \urcorner$인 $L_A$-문장 $A$가 있고, $A \notin \operatorname{Thm}(\Gamma)$이므로 $\Gamma \vdash A$가 아니다. $\Gamma$가 모든 문장을 가르므로 $\Gamma \vdash \neg A$이고, 도출의 부호는 원시 재귀로 판정된다의 (7)을 $L_A$-문장 $\neg A$에 쓰면 $\operatorname{Prf}_\Gamma(d, \ulcorner \neg A \urcorner)$인 $d$가 있다. 이 $d$에서 $V_\Gamma(a, d)$이다.

거꾸로 $V_\Gamma(a, d)$라 하자. $a \notin \ulcorner \mathrm{Sent}_{L_A} \urcorner$이면 $a \notin \Theta_\Gamma$이다. 그렇지 않으면 $a = \ulcorner A \urcorner$인 $L_A$-문장 $A$가 있고 $\operatorname{Prf}_\Gamma(d, \ulcorner \neg A \urcorner)$이므로 같은 (7)에 의해 $\Gamma \vdash \neg A$이다. 결정가능한 공리 집합과 정리 전체의 (3)에 의해 $\Gamma \vdash A$가 아니므로 $A \notin \operatorname{Thm}(\Gamma)$이다. 괴델 수 매기기는 단사이므로(기호열의 괴델 수의 (2)(i)) $a = \ulcorner B \urcorner$인 기호열 $B$는 $A$ 하나뿐이고, 따라서 $a \notin \Theta_\Gamma$이다.

**(1)** $\Gamma$가 모순인 집합이면 (2)에 의해 $\Theta_\Gamma$는 원시 재귀이고, 재귀 관계와 결정가능 집합의 (1), (7)에 의해 결정가능 집합이다. $\Gamma$가 무모순이면 결정가능한 공리 집합과 정리 전체의 (5)에 의해 $\Theta_\Gamma$는 계산 가능 열거 집합이고, (3)과 [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $\mathbb{Z}_{\ge 0} - \Theta_\Gamma$도 계산 가능 열거 집합이다. [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\Theta_\Gamma$는 결정가능 집합이다.

**(4)** 공리화 가능의 정의에 의해 $T = \operatorname{Thm}(\Gamma)$인 결정가능한 $\Gamma$가 있다. 모든 $L_A$-문장 $A$에서 $A \in T$이면 $\Gamma \vdash A$이고 $\neg A \in T$이면 $\Gamma \vdash \neg A$이므로 $\Gamma$는 모든 문장을 가른다. $\{\ulcorner A \urcorner : A \in T\} = \Theta_\Gamma$이므로 (1)에 의해 결정가능 집합이다.
:::

:::example[⊥ 하나로 된 공리 집합의 정리 전체]
$\Gamma = \{\bot\}$은 결정가능하고 모순인 집합이다(결정가능한 공리 집합과 정리 전체의 예시 '⊥ 하나로 된 공리 집합'). (2)에 의해 $\Theta_{\{\bot\}} = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다. 예를 들어 $\ulcorner \bot \urcorner = 3$과 $\ulcorner \neg \bot \urcorner = \operatorname{conc}(7, 3) = 384$는 둘 다 $\Theta_{\{\bot\}}$의 원소이고, 문장의 괴델 수가 아닌 $0$은 원소가 아니다.
:::

:::counterexample[모순인 Γ 에서 부정의 도출을 증인으로 쓰기]
(3)의 $V_\Gamma$를 $\Gamma = \{\bot\}$에 그대로 만들어 보자. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\{\bot\} \vdash \bot$이고 (11)(i)에 의해 $\{\bot\} \vdash \neg \bot$이므로 도출의 부호는 원시 재귀로 판정된다의 (7)에 의해 $\operatorname{Prf}_{\{\bot\}}(d, 384)$인 $d$가 있고, $V_{\{\bot\}}(3, d)$이다. 그런데 위의 예시에서 $3 \in \Theta_{\{\bot\}}$이므로 $3$은 $\{a : \exists d\, V_{\{\bot\}}(a, d)\}$의 원소이면서 $\mathbb{Z}_{\ge 0} - \Theta_{\{\bot\}}$의 원소가 아니다. (3)의 등식은 무모순이라는 가정 없이는 이 $\Gamma$에서 성립하지 않고, 그래서 증명은 모순인 경우를 (2)로 따로 다룬다.
:::

:::check[무모순이고 모든 문장을 가르는 Γ 에서 V_Γ(0, d) 인 d 는 무엇인가?]
기호열의 괴델 수의 (2)(i)에 의해 $0$은 빈 기호열의 괴델 수일 뿐이고, [[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 논리식의 길이는 $1$ 이상이므로 $0 \notin \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다. 그래서 모든 $d$에서 $V_\Gamma(0, d)$이고, $0 \notin \Theta_\Gamma$이다.
:::

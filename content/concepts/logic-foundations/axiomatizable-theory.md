---
title: 결정가능한 공리 집합과 정리 전체
title_en: Axiomatizable Theories
aliases: [정리 전체, 공리화 가능, 결정가능한 문장 집합, 모든 문장을 가른다, Thm, axiomatizable theory, set of theorems, decidable set of axioms]
kind: definition
field: logic-foundations
msc: ["03F40", "03D35", "03B10"]
level: undergrad
summary: 산술의 언어의 문장의 집합 Γ 에서 도출되는 문장 전체를 Γ 의 정리 전체 Thm(Γ) 라 한다. 괴델 수의 집합이 결정가능한 Γ 를 결정가능하다 하고, 결정가능한 Γ 의 정리 전체인 문장 집합을 공리화 가능하다고 한다. 모든 문장 A 에서 A 나 ¬A 가 도출될 때 Γ 가 모든 문장을 가른다고 한다. Γ 가 결정가능하면 정리 전체의 괴델 수의 집합은 계산 가능 열거 집합이다. 증인은 도출의 부호이다.
requires: [derivations-are-primitive-recursive, derivability-first-order, identity-rules, decidable-set-and-relation, computably-enumerable-set, codes-of-terms-and-formulas-are-primitive-recursive, godel-numbering-of-strings, primitive-recursive-relation, basic-primitive-recursive-functions, free-variables-and-sentences, structure-for-a-language, finite-set, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Introduction 절과 Axiomatizable Theories 절, content/incompleteness/theories-computability/introduction.tex:31–34, computably-axiomatizable.tex:11–35"
    checked: original
    note: "출처는 이론을 도출에 대해 닫힌 문장 집합으로 정의하고(introduction.tex:31–34), 이론 T 가 계산 가능한 공리 집합 A 를 가져 T = {A : A ⊢ A} 이면 공리화 가능하다고 하며, 공리가 유한 개인 이론은 공리화 가능하다고 적는다(computably-axiomatizable.tex:13–18). 이 항목은 이론이라는 낱말 대신 문장의 집합 Γ 와 그 정리 전체 Thm(Γ) 를 따로 두고, 공리화 가능을 'Thm(Γ) 인 결정가능한 Γ 가 있다'로 정의했다. 출처의 Lemma(20–23행)는 공리화 가능한 이론이 계산 가능 열거라는 것이고, 증명(25–35행)은 '도출을 찾는다'와 '유한 개의 공리 B₁, …, B_k 에서 (B₁ ∧ ⋯ ∧ B_k) → A 의 도출이 있다'는 두 설명이다. 이 항목의 (4)는 판단의 맥락이 유한집합이므로 연언을 만들지 않고 Prf_Γ 를 증인 관계로 쓴다."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Axiomatizable Complete Theories are Decidable 절, content/incompleteness/theories-computability/complete-decidable.tex:13–14"
    checked: original
    note: "출처는 모든 문장 A 에서 A 나 ¬A 가 증명될 때 이론이 complete 라고 한다. 이 항목은 이 성질을 '모든 문장을 가른다'로 부른다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. =E 의 새 변수 상한과 기호 바꾸기 보조 사실, 모든 문장을 가르는 경우의 여집합 증인을 따라가 보고 OL fixed-point-lemma 를 원문으로"
updated: 2026-12-17
---

:::statement
$L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 산술의 언어이고, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\vdash_{L_A}$, 모순인 집합, 무모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 괴델 수 $\ulcorner s \urcorner$와 $\ulcorner Y \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이다. 재귀 관계와 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 계산 가능 열거 집합과 증인은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. 아래에서 $\Gamma$, $\Delta$는 $\mathrm{Sent}_{L_A}$의 부분집합이고, $\vdash$는 $\vdash_{L_A}$이다.

**정리 전체.** $L_A$-문장 $A$ 가운데 $\Gamma \vdash A$인 것 전체의 집합
$$
\operatorname{Thm}(\Gamma) = \{A \in \mathrm{Sent}_{L_A} : \Gamma \vdash A\}
$$
를 $\Gamma$의 **정리 전체**라 한다.

**결정가능한 문장 집합.** $\{\ulcorner A \urcorner : A \in \Gamma\}$가 결정가능 집합일 때 $\Gamma$가 **결정가능하다**(decidable)고 한다.

**공리화 가능.** $T \subseteq \mathrm{Sent}_{L_A}$가 **공리화 가능하다**(axiomatizable)는 것은 결정가능한 $\Gamma$로서 $T = \operatorname{Thm}(\Gamma)$인 것이 있다는 것이다.

**모든 문장을 가른다.** 모든 $L_A$-문장 $A$에서 $\Gamma \vdash A$이거나 $\Gamma \vdash \neg A$일 때 $\Gamma$가 **모든 문장을 가른다**고 한다.

다음이 성립한다.

1. (정리 전체) $\Gamma \subseteq \operatorname{Thm}(\Gamma)$이고, $\Gamma \subseteq \Delta$이면 $\operatorname{Thm}(\Gamma) \subseteq \operatorname{Thm}(\Delta)$이며, $\operatorname{Thm}(\operatorname{Thm}(\Gamma)) = \operatorname{Thm}(\Gamma)$이다.
2. (모순인 집합) 다음은 서로 동치이다. (가) $\Gamma$는 모순인 집합이다. (나) $\bot \in \operatorname{Thm}(\Gamma)$이다. (다) $\operatorname{Thm}(\Gamma) = \mathrm{Sent}_{L_A}$이다. 모순인 집합은 모든 문장을 가른다.
3. (무모순이고 모든 문장을 가르는 집합) $\Gamma$가 무모순이고 모든 문장을 가르면, 모든 $L_A$-문장 $A$에서 $\Gamma \vdash A$와 $\Gamma \vdash \neg A$ 가운데 정확히 하나가 성립한다.
4. (괴델 수로 말하기) $\Gamma$가 결정가능한 것은 정확히 $\ulcorner \Gamma \urcorner$이 재귀 관계일 때이다. $\Gamma$가 유한집합이면 $\ulcorner \Gamma \urcorner$은 원시 재귀 관계이고, 따라서 $\Gamma$는 결정가능하다. 특히 $\emptyset$은 결정가능하다.
5. (정리 전체는 계산 가능 열거) $\Gamma$가 결정가능하면, $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{Prf}_\Gamma(d, a)$인 $\langle a, d \rangle$ 전체인 $2$자리 관계 $W_\Gamma$는 재귀 관계이고
   $$
   \begin{aligned}
   &\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\} \\
   &= \{a : \exists d\, W_\Gamma(a, d)\}
   \end{aligned}
   $$
   이다. 따라서 이 집합은 계산 가능 열거 집합이고, 도출의 부호 $d$가 증인이다. $\ulcorner \Gamma \urcorner$이 원시 재귀이면 $W_\Gamma$도 원시 재귀이다. 특히 공리화 가능한 $T$에서 $\{\ulcorner A \urcorner : A \in T\}$는 계산 가능 열거 집합이다.
:::

:::english
Let $\Gamma, \Delta \subseteq \mathrm{Sent}_{L_A}$ and write $\vdash$ for $\vdash_{L_A}$. The **set of theorems** of $\Gamma$ is $\operatorname{Thm}(\Gamma) = \{A \in \mathrm{Sent}_{L_A} : \Gamma \vdash A\}$. $\Gamma$ is **decidable** if $\{\ulcorner A \urcorner : A \in \Gamma\}$ is a decidable set; $T \subseteq \mathrm{Sent}_{L_A}$ is **axiomatizable** if $T = \operatorname{Thm}(\Gamma)$ for some decidable $\Gamma$; $\Gamma$ **decides every sentence** if $\Gamma \vdash A$ or $\Gamma \vdash \neg A$ for every $L_A$-sentence $A$. Then:

1. $\Gamma \subseteq \operatorname{Thm}(\Gamma)$, $\operatorname{Thm}$ is monotone, and $\operatorname{Thm}(\operatorname{Thm}(\Gamma)) = \operatorname{Thm}(\Gamma)$.
2. $\Gamma$ is inconsistent iff $\bot \in \operatorname{Thm}(\Gamma)$ iff $\operatorname{Thm}(\Gamma) = \mathrm{Sent}_{L_A}$; an inconsistent set decides every sentence.
3. If $\Gamma$ is consistent and decides every sentence, exactly one of $\Gamma \vdash A$, $\Gamma \vdash \neg A$ holds.
4. $\Gamma$ is decidable iff $\ulcorner \Gamma \urcorner$ is a recursive relation; finite sets are decidable, with $\ulcorner \Gamma \urcorner$ primitive recursive.
5. If $\Gamma$ is decidable, the relation $W_\Gamma(a, d)$: "$a$ is the Gödel number of an $L_A$-sentence and $\operatorname{Prf}_\Gamma(d, a)$" is recursive, and the Gödel numbers of $\operatorname{Thm}(\Gamma)$ form the c.e. set $\{a : \exists d\, W_\Gamma(a, d)\}$; so axiomatizable sets of sentences have c.e. sets of Gödel numbers.
:::

:::idea
문장의 집합 $\Gamma$를 공리로 보면, 그 공리에서 도출되는 문장 전체가 $\Gamma$가 증명하는 것의 전부입니다. "공리인지 아닌지를 기계적으로 가릴 수 있다"를 괴델 수의 집합이 결정가능하다는 것으로 옮기면, 도출의 부호가 원시 재귀로 판정되므로 "도출의 부호 $d$가 있다"는 것이 정리라는 것과 같아집니다. 그래서 정리 전체는 도출의 부호를 증인으로 갖는 계산 가능 열거 집합입니다. 판단의 맥락은 처음부터 유한집합이므로, 공리 유한 개를 연언으로 묶어 조건문을 만들 필요가 없습니다.
:::

:::proof
**(1)** $A \in \Gamma$이면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\Gamma \vdash A$이다. 둘째는 같은 항목의 (3)이다. 셋째: 첫째에 의해 $\operatorname{Thm}(\Gamma) \subseteq \operatorname{Thm}(\operatorname{Thm}(\Gamma))$이다. $\operatorname{Thm}(\Gamma) \vdash A$이면, $\operatorname{Thm}(\Gamma)$의 모든 원소 $D$에서 $\Gamma \vdash D$이므로 같은 항목의 (5)에 의해 $\Gamma \vdash A$이다.

**(2)** (가)이면 같은 항목의 (11)(i)에 의해 모든 $L(\mathfrak{a})$-문장, 특히 모든 $L_A$-문장이 $\Gamma$에서 도출되므로 (다)이다. $\bot$은 $L_A$-문장이므로(자유롭게 나오는 변수와 문장의 (5)) (다)이면 (나)이고, (나)는 (가)의 정의이다. 모순인 집합은 모든 $A$에서 $\Gamma \vdash A$이므로 모든 문장을 가른다.

**(3)** 하나는 성립한다는 것이 가정이다. 둘 다 성립하면 도출 가능과 무모순의 (11)(i)의 (c)에 의해 $\Gamma$는 모순인 집합이다.

**(4)** 첫 문장은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)이다. $\Gamma$가 원소를 $n$개 가지면 [[finite-set|유한집합과 원소의 개수]]의 정의에 의해 전단사 $h : \{1, \dots, n\} \to \Gamma$가 있다. $\ulcorner \Gamma \urcorner(x)$는 "$x = \ulcorner h(1) \urcorner$이거나 … 이거나 $x = \ulcorner h(n) \urcorner$"와 같다. $n = 0$이면 이것은 공집합인 관계이고 그 특성함수는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)의 $\operatorname{Const}^1_0$이다. $n \ge 1$이면 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 $x = c$ 꼴의 관계가 원시 재귀이고(같은 항목의 (3)으로 $\operatorname{Const}^1_c$를 넣는다), (2)의 합집합을 $n$에 대한 [[mathematical-induction|귀납법]]으로 거듭 쓰면 원시 재귀이다. 원시 재귀 관계는 재귀 관계이다(재귀 관계와 결정가능 집합의 (1)).

**(5)** [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이다. (4)에 의해 $\ulcorner \Gamma \urcorner$이 재귀 관계이므로 도출의 부호는 원시 재귀로 판정된다의 (6)(iv), (7)에 의해 $\operatorname{Prf}_\Gamma$는 재귀 관계이고, 재귀 관계와 결정가능 집합의 (1), (2), (3)에 의해 $W_\Gamma$는 재귀 관계이다. $\ulcorner \Gamma \urcorner$이 원시 재귀이면 같은 (6)(iv)와 원시 재귀 관계의 (2), (3)에 의해 $W_\Gamma$는 원시 재귀이다.

$a = \ulcorner A \urcorner$이고 $A \in \operatorname{Thm}(\Gamma)$이면 $A$는 $L_A$-문장이고 $\Gamma \vdash A$이므로 도출의 부호는 원시 재귀로 판정된다의 (7)에 의해 $\operatorname{Prf}_\Gamma(d, a)$인 $d$가 있다. 거꾸로 $W_\Gamma(a, d)$이면 $a = \ulcorner A \urcorner$인 $L_A$-문장 $A$가 있고 같은 (7)에 의해 $\Gamma \vdash A$이다. 계산 가능 열거 집합의 정의는 $2$자리 재귀 관계의 증인이므로 $\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$는 계산 가능 열거 집합이다. $T$가 공리화 가능하면 $T = \operatorname{Thm}(\Gamma)$인 결정가능한 $\Gamma$에 이것을 쓴다.
:::

:::example[⊥ 하나로 된 공리 집합]
$\Gamma = \{\bot\}$은 유한집합이므로 (4)에 의해 결정가능하고, 도출 가능과 무모순의 (2)에 의해 $\Gamma \vdash \bot$이므로 모순인 집합이다. (2)에 의해 $\operatorname{Thm}(\{\bot\}) = \mathrm{Sent}_{L_A}$이고, 그 괴델 수의 집합 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이다. 이 집합은 모든 문장을 가르지만, $\bot$과 $\neg \bot$이 둘 다 도출되므로 (3)의 "정확히 하나"는 성립하지 않는다.
:::

:::counterexample[매개 상수가 나오는 결론]
[[identity-rules|같음 규칙]]의 (2)에 의해 $(\emptyset, \mathfrak{a}_1 \doteq \mathfrak{a}_1) \in \mathrm{Der}_{L_A}$이므로 도출 가능과 무모순의 (1)에 의해 $\emptyset \vdash_{L_A} \mathfrak{a}_1 \doteq \mathfrak{a}_1$이고, 도출의 부호는 원시 재귀로 판정된다의 (6)(ii)에 의해 $\operatorname{Prf}_\emptyset(d, \ulcorner \mathfrak{a}_1 \doteq \mathfrak{a}_1 \urcorner)$인 $d$가 있다. 그러나 매개 상수 $\mathfrak{a}_1$은 $L_A$의 기호가 아니어서 $\mathfrak{a}_1 \doteq \mathfrak{a}_1$은 $L_A$-문장이 아니므로 $\operatorname{Thm}(\emptyset)$의 원소가 아니다. $\operatorname{Prf}_\Gamma(d, a)$만으로는 $a$가 정리 전체의 괴델 수라고 할 수 없어서, (5)의 $W_\Gamma$는 $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$을 함께 요구한다.
:::

:::check[Thm(∅) 은 무엇이고, 그 괴델 수의 집합은 계산 가능 열거 집합인가?]
$\operatorname{Thm}(\emptyset)$은 $\vdash_{L_A} A$인 $L_A$-문장 $A$ 전체, 곧 도출 가능과 무모순의 정의에서 $L_A$의 정리인 $L_A$-문장 전체이다. $\emptyset$은 유한집합이므로 (4)에 의해 결정가능하고, (5)에 의해 그 괴델 수의 집합은 계산 가능 열거 집합이다.
:::

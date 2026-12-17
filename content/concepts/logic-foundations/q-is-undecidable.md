---
title: 𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다
title_en: Q Is Computably Enumerable but Undecidable
aliases: [𝖰 의 결정 불가능성, 로빈슨 산술의 결정 불가능성, 𝖰 는 모든 문장을 가르지 않는다, Q is undecidable, undecidability of Robinson arithmetic]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D35", "03B25"]
level: undergrad
summary: 로빈슨 산술 𝖰 의 정리 전체의 괴델 수의 집합은 도출의 부호를 증인으로 갖는 계산 가능 열거 집합이지만 결정가능 집합은 아니다. 그래서 그 여집합과, 𝖰 에서 도출되지 않는 문장의 괴델 수 전체는 계산 가능 열거 집합이 아니고, 𝖰 는 모든 문장을 가르지 않는다.
requires: [consistent-extensions-of-q-are-undecidable, complete-axiomatizable-theory-is-decidable, axiomatizable-theory, robinson-arithmetic, decidable-iff-set-and-complement-ce, computably-enumerable-set, decidable-set-and-relation, codes-of-terms-and-formulas-are-primitive-recursive, derivations-are-primitive-recursive, godel-numbering-of-strings, free-variables-and-sentences, structure-for-a-language, finite-set]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Q is c.e.-Complete 절, Theorem 과 증명, content/incompleteness/theories-computability/q-is-ce.tex:14–52"
    checked: original
    note: "출처의 Theorem(14–17행)은 Q 가 c.e. 이지만 결정가능하지 않고 완전 c.e. 집합이라는 것이다. c.e. 라는 것은 20–27행에서 Q = {y : ∃x Prf_Q(x, y)} 로 보인다. 결정가능하지 않다는 것은 클리니의 T 관계를 Q 에서 표현해 K ≤_m Q 를 보이는 29–51행의 길로 나온다. 이 항목은 완전 c.e. 집합과 ≤_m 을 다루지 않고, 결정가능하지 않다는 것을 Q 를 품는 무모순인 집합의 정리(같은 장 Consistent Extensions of Q are Undecidable 절, extensions-of-q-not-decidable.tex:40–43)의 Γ = Q 경우로 얻는다. 이 항목의 (3), 곧 여집합과 도출되지 않는 문장 전체가 c.e. 가 아니라는 것은 출처의 Theories and Computability 장에 진술로 나오지 않는다."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Q has no Complete, Consistent, Axiomatizable Extensions 절, Theorem thm:first-incompleteness 와 증명과 설명, content/incompleteness/theories-computability/first-incompleteness.tex:11–43"
    checked: original
    note: "출처의 Theorem(14–18행)은 Q 를 품고 complete, 무모순, 공리화 가능한 이론은 없다는 것이고, 증명(20–24행)은 Q 를 품는 무모순 결정가능 이론이 없다는 것과 'complete 이고 공리화 가능하면 결정가능'을 합친다. 설명(37–43행)은 Q 가 무모순이고 계산 가능하게 공리화되지만 complete 가 아니라고 적는다. 이 항목의 (4)는 같은 길을 Q 하나에 쓴 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(참인 산술의 따름정리에 증명이 없다는 출처 주장을 원문 대조, 모순인 Γ 의 경우)"
updated: 2026-12-17
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 정리 전체 $\operatorname{Thm}(\Gamma)$와 모든 문장을 가른다는 것은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이고, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이다. 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 계산 가능 열거 집합과 증인은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이고 $\vdash$는 $\vdash_{L_A}$이다.

1. (계산 가능 열거) $\Theta_{\mathsf{Q}}$는 계산 가능 열거 집합이다. $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{Prf}_{\mathsf{Q}}(d, a)$인 $\langle a, d \rangle$ 전체는 원시 재귀 관계이고, $\Theta_{\mathsf{Q}}$는 이 관계에서 증인을 갖는 $a$ 전체이다.
2. (결정가능하지 않다) $\Theta_{\mathsf{Q}}$는 결정가능 집합이 아니다.
3. (여집합) $\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}}$는 계산 가능 열거 집합이 아니다. $L_A$-문장 $A$ 가운데 $\mathsf{Q} \vdash A$가 아닌 것의 괴델 수 전체도 계산 가능 열거 집합이 아니다.
4. (모든 문장을 가르지 않는다) $\mathsf{Q} \vdash A$도 $\mathsf{Q} \vdash \neg A$도 아닌 $L_A$-문장 $A$가 있다.
:::

:::english
1. $\Theta_{\mathsf{Q}}$ is computably enumerable, with the primitive recursive witness relation "$a$ is the Gödel number of an $L_A$-sentence and $\operatorname{Prf}_{\mathsf{Q}}(d, a)$".
2. $\Theta_{\mathsf{Q}}$ is not decidable.
3. Neither the complement of $\Theta_{\mathsf{Q}}$ nor the set of Gödel numbers of $L_A$-sentences not derivable from $\mathsf{Q}$ is computably enumerable.
4. There is an $L_A$-sentence $A$ with neither $\mathsf{Q} \vdash A$ nor $\mathsf{Q} \vdash \neg A$.
:::

:::idea
$\mathsf{Q}$의 정리는 도출의 부호를 차례로 살펴 언젠가 찾을 수 있지만, 정리가 아닌 문장에 대해서는 이 찾기가 끝나지 않을 수 있습니다. (2)는 이 빈틈을 다른 방법으로도 메울 수 없다는 것입니다. 정리 전체와 그 여집합이 둘 다 계산 가능 열거이면 결정가능하므로, 여집합은 계산 가능 열거가 아닙니다. 또 $\mathsf{Q}$가 모든 문장을 가른다면 정리 전체가 결정가능해지므로, $\mathsf{Q}$가 가르지 못하는 문장이 있어야 합니다.
:::

:::proof
**(1)** $\mathsf{Q}$의 원소는 $\mathsf{Q}_1, \dots, \mathsf{Q}_8$이므로 $\mathsf{Q}$는 [[finite-set|유한집합과 원소의 개수]]의 뜻에서 유한집합이고, [[robinson-arithmetic|로빈슨 산술]]의 (1)에 의해 $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A}$이다. [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 $\ulcorner \mathsf{Q} \urcorner$은 원시 재귀 관계이고 $\mathsf{Q}$는 결정가능하다. 같은 항목의 (5)에 의해 그 증인 관계 $W_{\mathsf{Q}}$, 곧 진술의 관계는 원시 재귀이고 $\Theta_{\mathsf{Q}} = \{a : \exists d\, W_{\mathsf{Q}}(a, d)\}$는 계산 가능 열거 집합이다.

**(2)** 로빈슨 산술의 (4)에 의해 $\mathsf{Q}$는 무모순이다. [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)를 $\Gamma = \mathsf{Q}$에 쓰면 $\Theta_{\mathsf{Q}}$는 결정가능 집합이 아니다.

**(3)** $\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}}$가 계산 가능 열거 집합이라면, (1)과 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\Theta_{\mathsf{Q}}$는 결정가능 집합이다. 이것은 (2)와 어긋난다.

$\mathsf{Q} \vdash A$가 아닌 $L_A$-문장 $A$의 괴델 수 전체를 $N$이라 하자. 괴델 수 매기기는 단사이므로(기호열의 괴델 수의 (2)(i)) $N = \ulcorner \mathrm{Sent}_{L_A} \urcorner - \Theta_{\mathsf{Q}}$이고, $\Theta_{\mathsf{Q}} \subseteq \ulcorner \mathrm{Sent}_{L_A} \urcorner$이므로
$$
\begin{aligned}
&\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}} \\
&= (\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner) \cup N
\end{aligned}
$$
이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (7)에 의해 $\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner$은 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이다. $N$이 계산 가능 열거 집합이라면 같은 항목의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}}$도 계산 가능 열거 집합이 되어 위와 어긋난다.

**(4)** $\mathsf{Q}$가 모든 문장을 가른다면, (1)의 증명에서 본 것처럼 $\mathsf{Q}$는 결정가능하므로 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (1)에 의해 $\Theta_{\mathsf{Q}}$는 결정가능 집합이다. 이것은 (2)와 어긋난다. 그래서 $\mathsf{Q}$는 모든 문장을 가르지 않고, 모든 문장을 가른다는 것의 정의에 의해 $\mathsf{Q} \vdash A$도 $\mathsf{Q} \vdash \neg A$도 아닌 $L_A$-문장 $A$가 있다.
:::

:::example[𝖰 가 가르지 못하는 문장 하나]
(4)는 그런 문장이 있다는 것만 말한다. 하나를 밝혀 적으려면 다른 길이 필요하다. [[robinson-arithmetic|로빈슨 산술]]의 (6)은 $\mathfrak{N}$과 함께 $\mathsf{Q}$의 모형인 $L_A$-구조 $\mathfrak{K}$를 써서, $L_A$-문장 $\forall x\, \neg\, x \doteq \dot{s}\, x$가 $\mathfrak{N}$에서 참이고 $\mathfrak{K}$에서 거짓이므로 이 문장도 그 부정도 $\mathsf{Q}$에서 도출되지 않는다는 것을 보인다. 이 문장의 괴델 수는 $\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}}$에 들고, 그 부정의 괴델 수도 그렇다.
:::

:::counterexample[도출을 찾는 부분함수가 정의되지 않는 문장]
(1)의 증인 관계 $W_{\mathsf{Q}}$로 $\langle a \rangle$에서의 값이 $\mu d\, [W_{\mathsf{Q}}(a, d)]$인 부분함수를 만들면, [[computably-enumerable-set|계산 가능 열거 집합]]의 (3)에 의해 이것은 부분 재귀 함수이고 그 정의역은 $\{\langle a \rangle : a \in \Theta_{\mathsf{Q}}\}$이다. 위 예시의 문장 $A = \forall x\, \neg\, x \doteq \dot{s}\, x$에서 $\mathsf{Q} \vdash A$가 아니므로 이 부분함수는 $\ulcorner A \urcorner$에서 정의되지 않는다. 그래서 이 부분함수는 재귀 함수가 아니고, "도출을 찾아 보는 것"만으로는 $\Theta_{\mathsf{Q}}$를 결정하는 재귀 함수가 되지 않는다. (2)는 다른 어떤 재귀 함수로도 결정할 수 없다는 것이다.
:::

:::check[𝖰 ∪ {⊥} 의 정리 전체에 (3) 의 첫 문장이 성립하는가?]
성립하지 않는다. 결정가능한 공리 집합과 정리 전체의 (2)에 의해 $\Theta_{\mathsf{Q} \cup \{\bot\}} = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고, 그 여집합 $\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner$은 위 증명에서 본 것처럼 계산 가능 열거 집합이다. (3)은 $\mathsf{Q}$가 무모순이라는 것을 (2)를 거쳐 쓴다.
:::

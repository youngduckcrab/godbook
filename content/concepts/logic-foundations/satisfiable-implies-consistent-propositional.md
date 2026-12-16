---
title: 만족가능한 집합은 무모순이다
title_en: Satisfiable Sets Are Consistent
aliases: [만족가능하면 무모순, 명제 논리의 무모순성, 공집합의 무모순, satisfiable implies consistent, consistency of propositional logic]
kind: corollary
field: logic-foundations
msc: ["03B05", "03F03"]
level: undergrad
summary: 명제 논리의 자연연역에서 만족가능한 논리식의 집합은 무모순이다. 특히 공집합은 무모순이어서 ⊥ 은 정리가 아니고, Γ ∪ {¬A} 가 만족가능하면 Γ ⊬ A 이다.
requires: [soundness-of-propositional-natural-deduction, consistency-and-derivability, derivability-and-consistency, semantic-entailment, tautology-and-satisfiable-formula, truth-assignment, basic-derivations-propositional, structural-properties-of-derivability]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Soundness 절, Corollary cor:consistency-soundness, content/first-order-logic/natural-deduction/soundness.tex:296–312, 같은 절의 explain 문단 soundness.tex:15–31; Soundness of Propositional Logic 절, content/propositional-logic/syntax-and-semantics/soundness.tex:28–31"
    checked: original
    note: "first-order-logic/natural-deduction/soundness.tex 는 FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Corollary cor:consistency-soundness(296–299행)이고, 출처도 대우로, 건전성 정리와 '어떤 할당도 ⊥ 을 만족하지 않는다'로 증명한다(301–312행). 같은 절 첫머리의 explain 문단(15–31행)은 건전성의 결과로 '모순인 집합은 만족 불가능하다'(25행)를 든다. 명제 논리 장의 soundness.tex:28–31 은 공리 체계에 대해 같은 따름정리를 적고 'Hence, propositional logic is consistent' 를 덧붙이는데, (2)가 이 자연연역판이다. (3)은 (1)과 무모순과 도출 가능성의 관계 (3), (4)를 이은 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
만족가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이고, $\vdash$와 무모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합이고 $A$는 논리식이다.

1. $\Gamma$가 만족가능하면 $\Gamma$는 무모순인 집합이다. 같은 말로, 모순인 집합은 만족 불가능하다.
2. $\emptyset$은 무모순인 집합이다. 곧 $\nvdash \bot$이다.
3. $\Gamma \cup \{\neg A\}$가 만족가능하면 $\Gamma \nvdash A$이고, $\Gamma \cup \{A\}$가 만족가능하면 $\Gamma \nvdash \neg A$이다.
:::

:::english
1. If $\Gamma$ is satisfiable, then $\Gamma$ is consistent. Equivalently, an inconsistent set is unsatisfiable.
2. $\emptyset$ is consistent, that is, $\nvdash \bot$.
3. If $\Gamma \cup \{\neg A\}$ is satisfiable, then $\Gamma \nvdash A$; if $\Gamma \cup \{A\}$ is satisfiable, then $\Gamma \nvdash \neg A$.
:::

## 직관

어떤 할당이 $\Gamma$의 모든 원소를 참으로 만들면, 건전성 정리에 의해 $\Gamma$에서 도출되는 것도 그 할당에서 참입니다. 그런데 $\bot$은 어떤 할당에서도 거짓이므로 $\Gamma$에서 도출될 수 없습니다.

(2)는 자연연역이 아무것도 가정하지 않고는 $\bot$을 끌어내지 않는다는 것, 곧 체계 자체가 모순을 낳지 않는다는 것입니다. 무모순이라는 것은 "$\bot$으로 끝나는 도출이 없다"는 말이라 도출 하나를 들어 보이는 것으로는 확인되지 않습니다. 이 항목은 할당이라는 바깥의 잣대로 그것을 보입니다.

## 증명

:::proof
**(1)** 대우를 보인다. $\Gamma$가 모순인 집합, 곧 $\Gamma \vdash \bot$이면 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)에 의해 $\Gamma \models \bot$이고, [[semantic-entailment|논리적 귀결]]의 (7)의 (a)에서 (b)로 가는 부분에 의해 $\Gamma$는 만족 불가능하다.

**(2)** [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (4)의 (ii)에 의해 $\emptyset$은 만족가능하므로 (1)에 의해 무모순이다. 곧 $\emptyset \nvdash \bot$이다.

**(3)** $\Gamma \cup \{\neg A\}$가 만족가능하면 (1)에 의해 무모순이므로, [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (3)에 의해 $\Gamma \nvdash A$이다. $\Gamma \cup \{A\}$가 만족가능하면 (1)에 의해 무모순이므로, 같은 항목의 (4)에 의해 $\Gamma \nvdash \neg A$이다.
:::

## 예시와 반례

:::example[명제 변수 하나의 집합]
$\{p_1\}$은 무모순인 집합입니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)의 마지막 문장을 $S = \mathrm{PVar}$와 모든 명제 변수에서 값이 $T$인 함수 $g = \mathrm{PVar} \times \{T\}$에 쓰면 $v|_{\mathrm{PVar}} = g$인 할당 $v$가 있고, $v$의 정의역이 $\mathrm{PVar}$이므로 $v = g$입니다. 같은 항목의 (2)의 (ii)와 (3)에 의해 $v \models \{p_1\}$입니다. (1)에 의해 $\{p_1\}$은 무모순입니다. 같은 할당이 $\mathrm{PVar}$ 전체를 만족하므로 $\mathrm{PVar}$도 무모순인 집합입니다.
:::

:::example[한쪽만 무모순으로 남는 경우]
$\Gamma = \{p_1\}$, $A = p_1$이면 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (6)이 말하는 두 집합 가운데 $\Gamma \cup \{p_1\} = \{p_1\}$은 위의 예에 의해 무모순이고, $\Gamma \cup \{\neg p_1\} = \{p_1, \neg p_1\}$은 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (i)에 의해 모순인 집합입니다. 그래서 (6)의 "적어도 하나"는 이 경우 정확히 하나입니다.
:::

:::counterexample[원소마다 만족가능해도 모순일 수 있다]
(1)의 가정은 $\Gamma$ 전체를 만족하는 할당 하나입니다. 원소마다 그것을 만족하는 할당이 따로 있는 것으로는 부족합니다. $\{p_1, \neg p_1\}$의 원소 $p_1$은 모든 값이 $T$인 할당이, $\neg p_1$은 모든 값이 $F$인 할당이 만족하지만, 이 집합은 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (i)에 의해 모순인 집합이고, 그래서 (1)의 대우에 의해 만족 불가능합니다.
:::

## 확인 질문

:::check[$\{(p_1 \to p_2), p_1, \neg p_2\}$는 만족가능한가?]
아닙니다. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (3)의 (i)과 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (2)에 의해 이 집합에서 $p_2$가 도출되고, $\neg p_2$가 원소이므로 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (5)에 의해 모순인 집합입니다. (1)의 대우에 의해 만족 불가능합니다.
:::

:::check[$\{\neg p_n : n \in \mathbb{N}\} \nvdash p_4$인가?]
그렇습니다. 모든 명제 변수에서 값이 $F$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4))는 같은 항목의 (2)의 (ii)와 (iii)에 의해 모든 $\neg p_n$을 만족하고 $\neg p_4$도 만족합니다. 그래서 $\Gamma = \{\neg p_n : n \in \mathbb{N}\}$에 대해 $\Gamma \cup \{\neg p_4\} = \Gamma$가 만족가능하므로 (3)에 의해 $\Gamma \nvdash p_4$입니다.
:::

---
title: 완전한 무모순 집합
title_en: Complete Consistent Set
aliases: [완전한 집합, 완전한 무모순 집합 (명제 논리), complete set, complete consistent set]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: undergrad
summary: 명제 논리식의 집합 Γ 가 모든 논리식 A 에 대해 A 나 ¬A 를 원소로 가지면 완전하다고 한다. 완전한 무모순 집합은 도출되는 논리식을 모두 원소로 갖고, ¬A 를 가질 때와 A 를 갖지 않을 때가 같으며, 논리곱·논리합·조건문을 가질 때가 그 성분으로 정해진다. 할당 하나가 참으로 만드는 논리식 전체는 완전한 무모순 집합이다.
requires: [string-of-symbols, derivability-and-consistency, structural-properties-of-derivability, basic-derivations-propositional, consistency-and-derivability, satisfiable-implies-consistent-propositional, truth-assignment, tautology-and-satisfiable-formula, propositional-formula, set-operations, subset]
sources:
  - ref: open-logic-project-text
    loc: "Complete Consistent Sets of Sentences 절, Definition def:complete-set 과 Proposition prop:ccs, content/first-order-logic/completeness/complete-consistent-sets.tex:19–23, 34–51, 60–209; Completeness of Propositional Logic 절, Definition def:MaxCon 과 Lemma lem:truth, content/propositional-logic/syntax-and-semantics/completeness.tex:13–49, 84; Complete Σ-Consistent Sets 절, Proposition prop:ccs-properties, content/normal-modal-logic/completeness/complete-consistent-sets.tex:24–62; Maximally Consistent Sets of Sentences 절, Proposition prop:mcs, content/first-order-logic/completeness/maximally-consistent-sets.tex:14–72; Introduction 장의 Definitions 절, content/incompleteness/introduction/definitions.tex:160–172"
    checked: original
    note: "complete-consistent-sets.tex 는 FOL 태그를 끈 명제판을 읽었다(그 판에서 출처의 'sentence' 는 논리식이다). 정의는 출처 19–23행의 Definition def:complete-set 과 같다. (1)의 첫 문장과 (4)–(6)은 출처의 Proposition prop:ccs(60–76행)이고 증명의 길(prop:explicit-inc 와 연결사마다의 도출)도 같다. (2)는 같은 파일 34–51행의 설명 글이 'contains either A or its negation ¬A, but not both', '¬A ∈ Γ* iff A ∉ Γ*' 라고 적는다. 출처의 양상 논리 장의 Proposition prop:ccs-properties(normal-modal-logic/completeness/complete-consistent-sets.tex:38–62)는 완전한 Σ-무모순 집합(Σ 는 양상 논리의 체계로, 이 강의의 알파벳 Σ 와 다르다)에 대해 (1)(deductively closed), (3)의 '⊥ ∉ Γ', '⊤ ∈ Γ', (2), (4)–(6)을 한 목록으로 진술한다. 출처의 명제 논리 장 completeness.tex:13–18 은 '극대 무모순'(maximally consistent: 무모순이고, 그것을 포함하는 무모순 집합은 그것 자신뿐이다)을 정의하고 같은 성질(Truth Lemma 의 (1)–(3), 20–30행. 이 항목의 (2), (1), (6))을 진술하고 (1), (2)를 증명하며 (3)은 'Exercise'(43행)와 연습문제(51–53행)로 남기고, 47–49행은 (1)의 성질을 'deductively closed' 라 부른다. 1차 논리 장 maximally-consistent-sets.tex 의 Proposition prop:mcs(53–72행)의 둘째 항목 '극대 무모순이면 A ∈ Γ 이거나 ¬A ∈ Γ' 는 확인 질문 '더 늘릴 수 없는 무모순 집합은 완전한가? 곧 무모순인 $\\Gamma$가, $\\Gamma \\subseteq \\Delta$인 무모순 집합 $\\Delta$는 모두 $\\Gamma$ 자신이라는 성질을 가지면 완전한가?' 의 내용이다. 출처는 그 정의를 'Γ ⊊ Γ′ 이면 Γ′ 는 모순'(16–23행)으로 두고, '무모순인 Γ ∪ {A} 이면 A ∈ Γ' 라는 같은 뜻의 정의를 설명 글(25–35행)에 적는다. 이 항목의 (7)은 그 거꾸로, 곧 완전한 무모순 집합이 극대라는 것이고, 출처 completeness.tex:84 는 린덴바움 구성으로 얻은 Γ* 가 'maximal' 이라는 것을 증명할 단계의 목록에 적는다. (8)의 '할당 하나가 참으로 만드는 논리식 전체'는 출처 incompleteness/introduction/definitions.tex:160–172 가 표준 모형에서 참인 문장 전체 TA 를 complete 라고 하는 것과 같은 발상이다. 그곳의 complete 는 'Γ ⊨ A 이거나 Γ ⊨ ¬A' 로 정의한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식, $\mathrm{Frm}$, $\bot$, 줄임말 $\top$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash$, 무모순인 집합과 모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 할당과 $\models$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합이고 $A$, $B$는 논리식이다.

**완전한 집합.** 모든 논리식 $A$에 대하여 $A \in \Gamma$이거나 $\neg A \in \Gamma$일 때 $\Gamma$가 **완전하다**(complete)고 한다. 완전하고 무모순인 집합을 **완전한 무모순 집합**(complete consistent set)이라 한다.

이 "완전"은 논리식의 집합에 붙는 성질이다. 같은 단원 뒤의 "명제 논리의 완전성 정리"의 "완전성"(도출 가능성에 붙는 성질)과 다른 말이고, 실수의 완비성(completeness)과도 다른 말이다.

다음이 성립한다. (1)–(7)에서 $\Gamma$는 완전한 무모순 집합이다.

1. (도출되는 것은 원소이다) $\Gamma \vdash A$이면 $A \in \Gamma$이다. 따라서 $A \in \Gamma$인 것은 정확히 $\Gamma \vdash A$일 때이다.
2. (부정) $\neg A \in \Gamma$인 것은 정확히 $A \notin \Gamma$일 때이다. 곧 $A$와 $\neg A$ 가운데 정확히 하나가 $\Gamma$의 원소이다.
3. (거짓 상수) $\bot \notin \Gamma$이고 $\top \in \Gamma$이다.
4. (논리곱) $(A \land B) \in \Gamma$인 것은 정확히 $A \in \Gamma$이고 $B \in \Gamma$일 때이다.
5. (논리합) $(A \lor B) \in \Gamma$인 것은 정확히 $A \in \Gamma$이거나 $B \in \Gamma$일 때이다.
6. (조건문) $(A \to B) \in \Gamma$인 것은 정확히 $A \notin \Gamma$이거나 $B \in \Gamma$일 때이다.
7. (더 늘릴 수 없다) $\Delta$가 $\Gamma \subseteq \Delta \subseteq \mathrm{Frm}$인 무모순인 집합이면 $\Delta = \Gamma$이다.
8. (할당이 참으로 만드는 논리식 전체) $v$가 할당이면
   $$\Gamma_v = \{A \in \mathrm{Frm} : v \models A\}$$
   는 완전한 무모순 집합이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Frm}$ and let $A$, $B$ be formulas. The set $\Gamma$ is **complete** if for every formula $A$, either $A \in \Gamma$ or $\neg A \in \Gamma$. A set that is complete and consistent is a **complete consistent set**.

This "complete" is a property of sets of formulas. It is different from the "completeness" in the completeness theorem for propositional logic later in this unit (a property of derivability), and from the completeness of the real numbers.

In (1)–(7), let $\Gamma$ be a complete consistent set.

1. If $\Gamma \vdash A$, then $A \in \Gamma$. Hence $A \in \Gamma$ if and only if $\Gamma \vdash A$.
2. $\neg A \in \Gamma$ if and only if $A \notin \Gamma$; that is, exactly one of $A$ and $\neg A$ belongs to $\Gamma$.
3. $\bot \notin \Gamma$ and $\top \in \Gamma$.
4. $(A \land B) \in \Gamma$ if and only if $A \in \Gamma$ and $B \in \Gamma$.
5. $(A \lor B) \in \Gamma$ if and only if $A \in \Gamma$ or $B \in \Gamma$.
6. $(A \to B) \in \Gamma$ if and only if $A \notin \Gamma$ or $B \in \Gamma$.
7. If $\Delta$ is consistent and $\Gamma \subseteq \Delta \subseteq \mathrm{Frm}$, then $\Delta = \Gamma$.
8. If $v$ is a truth assignment, then
   $$\Gamma_v = \{A \in \mathrm{Frm} : v \models A\}$$
   is a complete consistent set.
:::

## 직관

완전한 집합은 모든 물음에 답하는 집합입니다. 논리식 $A$ 하나를 물으면 "$A$다"($A \in \Gamma$)나 "$A$가 아니다"($\neg A \in \Gamma$) 가운데 적어도 하나로 답합니다. 무모순이기도 하면 두 답을 한꺼번에 하지 않으므로, (2)처럼 정확히 하나로 답합니다.

비유하면 완전한 무모순 집합은 모든 칸이 채워진 답안지입니다. 칸마다 "참"이나 "거짓" 가운데 하나만 적혀 있고, 적힌 답끼리 어긋나지 않습니다. (4)–(6)은 이 답안지에서 $(A \land B)$의 칸이 $A$와 $B$의 칸으로 정해진다는 것이고, 이것은 진리표가 연결사의 진릿값을 정하는 방식과 같습니다. 그래서 명제 변수의 칸만 읽어 할당을 만들면 그 할당이 답안지 전체와 맞으리라 기대할 수 있습니다.

(8)은 그런 답안지가 실제로 있다는 것을 보여 줍니다. 할당 $v$ 하나를 정하고 $v$가 참으로 만드는 논리식을 모두 모으면 완전한 무모순 집합이 됩니다.

## 성질의 증명

:::proof
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k), "무모순 (k)"는 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (k), "도출 (k)"는 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (k)를 뜻한다. 유한 표기 $A_1, \dots, A_k \vdash B$는 $\{A_1, \dots, A_k\} \vdash B$이고, $\{A_1, \dots, A_k\} \subseteq \Gamma$이면 구조 (2)에 의해 $\Gamma \vdash B$이다. 이것을 "구조 (2)로 옮긴다"고 적는다. $\Gamma \cup \Gamma = \Gamma$는 [[set-operations|집합의 연산]]의 정의로 확인한다.

**(1)** $\Gamma \vdash A$라 하고 $A \notin \Gamma$라 가정하자. $\Gamma$가 완전하므로 $\neg A \in \Gamma$이고, 무모순 (5)에 의해 $\Gamma$는 모순인 집합이다. 이것은 $\Gamma$가 무모순이라는 데 어긋나므로 $A \in \Gamma$이다. 거꾸로 $A \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash A$이다.

**(2)** $\neg A \in \Gamma$이고 $A \in \Gamma$라 가정하자. 구조 (1)에 의해 $\Gamma \vdash A$이고, 무모순 (5)에 의해 $\Gamma$는 모순인 집합이 되어 어긋난다. 따라서 $\neg A \in \Gamma$이면 $A \notin \Gamma$이다. 거꾸로 $A \notin \Gamma$이면 $\Gamma$가 완전하므로 $\neg A \in \Gamma$이다.

**(3)** $\bot \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash \bot$이 되어 $\Gamma$가 무모순이라는 데 어긋나므로 $\bot \notin \Gamma$이다. 도출 (4)의 (v)에 의해 $\vdash \neg \bot$, 곧 $\emptyset \vdash \neg \bot$이고 $\emptyset \subseteq \Gamma$이므로 구조 (2)에 의해 $\Gamma \vdash \neg \bot$이다. (1)에 의해 $\top = \neg \bot \in \Gamma$이다.

**(4)** $(A \land B) \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash (A \land B)$이고, 구조 (6)의 (i)의 둘째 문장에 의해 $\Gamma \vdash A$, $\Gamma \vdash B$이므로 (1)에 의해 $A \in \Gamma$, $B \in \Gamma$이다. 거꾸로 $A, B \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash A$, $\Gamma \vdash B$이고, 구조 (6)의 (i)의 첫 문장에 의해 $\Gamma \cup \Gamma = \Gamma \vdash (A \land B)$이므로 (1)에 의해 $(A \land B) \in \Gamma$이다.

**(5)** $(A \lor B) \in \Gamma$라 하고 $A \notin \Gamma$, $B \notin \Gamma$라 가정하자. (2)에 의해 $\neg A, \neg B \in \Gamma$이다. 도출 (2)의 (v)에 의해 $(A \lor B), \neg A, \neg B \vdash \bot$이고, 이 세 논리식이 $\Gamma$의 원소이므로 구조 (2)로 옮기면 $\Gamma \vdash \bot$이 되어 어긋난다. 따라서 $A \in \Gamma$이거나 $B \in \Gamma$이다. 거꾸로 $A \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash A$이고 구조 (6)의 (ii)의 첫 문장에 의해 $\Gamma \vdash (A \lor B)$이므로 (1)에 의해 $(A \lor B) \in \Gamma$이다. $B \in \Gamma$일 때도 구조 (6)의 (ii)의 첫 문장의 뒤쪽 꼴($\Gamma \vdash B$이면 $\Gamma \vdash (A \lor B)$)로 같다.

**(6)** $(A \to B) \in \Gamma$라 하자. $A \notin \Gamma$이면 결론이 성립한다. $A \in \Gamma$이면 구조 (1)에 의해 $\Gamma \vdash (A \to B)$, $\Gamma \vdash A$이고, 구조 (6)의 (iii)의 둘째 문장에 의해 $\Gamma \cup \Gamma = \Gamma \vdash B$이므로 (1)에 의해 $B \in \Gamma$이다. 거꾸로, $A \notin \Gamma$이면 (2)에 의해 $\neg A \in \Gamma$이고, 도출 (3)의 (ii) $\neg A \vdash (A \to B)$를 구조 (2)로 옮기면 $\Gamma \vdash (A \to B)$이다. $B \in \Gamma$이면 도출 (3)의 (iii) $B \vdash (A \to B)$를 구조 (2)로 옮기면 $\Gamma \vdash (A \to B)$이다. 어느 경우에도 (1)에 의해 $(A \to B) \in \Gamma$이다.

**(7)** $\Gamma \subseteq \Delta$이므로 $\Delta \subseteq \Gamma$를 보이면 된다([[subset]]). $A \in \Delta$라 하고 $A \notin \Gamma$라 가정하자. $\Gamma$가 완전하므로 $\neg A \in \Gamma \subseteq \Delta$이다. 구조 (1)에 의해 $\Delta \vdash A$이고 $\neg A \in \Delta$이므로 무모순 (5)에 의해 $\Delta$는 모순인 집합이 되어 가정에 어긋난다. 따라서 $A \in \Gamma$이다.

**(8)** $\Gamma_v \subseteq \mathrm{Frm}$이다. 논리식 $A$마다 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 $v \models A$와 $v \models \neg A$ 가운데 하나가 성립하므로 $A \in \Gamma_v$이거나 $\neg A \in \Gamma_v$이다. 곧 $\Gamma_v$는 완전하다. 또 $\Gamma_v$의 모든 원소 $A$에서 $v \models A$이므로 $v \models \Gamma_v$이고, $\Gamma_v$는 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 뜻으로 만족가능하다. [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (1)에 의해 $\Gamma_v$는 무모순이다.
:::

## 예시와 반례

:::example[모든 명제 변수를 거짓으로 하는 할당]
모든 명제 변수에서 값이 $F$인 할당을 $v_0$이라 하면([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)), (8)에 의해 $\Gamma_{v_0}$은 완전한 무모순 집합입니다. 모든 자연수 $n$에서 $v_0 \not\models p_n$이므로 같은 항목의 (2)의 (ii), (iii)에 의해 $p_n \notin \Gamma_{v_0}$, $\neg p_n \in \Gamma_{v_0}$입니다. $(p_1 \to p_2)$는 $v_0 \not\models p_1$이므로 (2)의 (vi)에 의해 $\Gamma_{v_0}$의 원소이고, 이것은 (6)이 말하는 "$p_1 \notin \Gamma_{v_0}$"과 맞습니다. 반면 $(p_1 \lor p_2)$는 $p_1$, $p_2$가 둘 다 $\Gamma_{v_0}$에 없으므로 (5)에 의해 원소가 아니고, (2)에 의해 $\neg(p_1 \lor p_2) \in \Gamma_{v_0}$입니다.
:::

:::counterexample[명제 변수를 모두 담은 집합]
$\Gamma = \{\langle p_n \rangle : n \in \mathbb{N}\}$, 곧 원자 논리식 $p_1, p_2, p_3, \dots$ 전체는 무모순이지만 완전하지 않습니다. 모든 명제 변수에서 값이 $T$인 할당([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에서 $S = \mathrm{PVar}$, $g = \mathrm{PVar} \times \{T\}$로 둔 것)은 같은 항목의 (2)의 (ii)에 의해 $\Gamma$를 만족하므로 [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (1)에 의해 무모순입니다. 그러나 $\Gamma$의 원소는 모두 길이가 $1$인데 $(p_1 \land p_2)$의 길이는 $3$이고 $\neg (p_1 \land p_2)$의 길이는 $4$이므로([[propositional-formula|명제 논리식]]의 (3)), 길이가 다른 기호열은 같지 않아([[string-of-symbols|기호열]]의 (1)) 둘 다 $\Gamma$의 원소가 아닙니다. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (1)의 (iii)과 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (2)에 의해 $\Gamma \vdash (p_1 \land p_2)$이므로, (1)의 "도출되는 것은 원소이다"는 완전하지 않은 무모순 집합에서 깨질 수 있습니다.
:::

:::counterexample[완전하지만 모순인 집합]
$\mathrm{Frm}$ 자신은 모든 $A$와 $\neg A$를 원소로 가지므로 완전합니다. 그러나 $\bot \in \mathrm{Frm}$이고 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (1)에 의해 $\mathrm{Frm} \vdash \bot$이므로 모순인 집합입니다. 여기서는 $p_1$과 $\neg p_1$이 둘 다 원소이므로 (2)의 "정확히 하나"가 성립하지 않고, $\bot \in \mathrm{Frm}$이므로 (3)도 성립하지 않습니다. 반면 $\mathrm{Frm}$은 모든 논리식을 원소로 가지므로 (1)과 (4)–(6)의 양쪽 조건은 늘 참이 되어 그대로 성립합니다. (2)와 (3)에는 무모순이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[완전한 무모순 집합 $\Gamma$가 $(p_1 \to p_2)$와 $\neg p_2$를 원소로 가지면 $\neg p_1 \in \Gamma$인가?]
그렇습니다. (2)에 의해 $\neg p_2 \in \Gamma$이므로 $p_2 \notin \Gamma$입니다. (6)에 의해 $p_1 \notin \Gamma$이거나 $p_2 \in \Gamma$인데 뒤의 것이 아니므로 $p_1 \notin \Gamma$이고, 다시 (2)에 의해 $\neg p_1 \in \Gamma$입니다.
:::

:::check[더 늘릴 수 없는 무모순 집합은 완전한가? 곧 무모순인 $\Gamma$가, $\Gamma \subseteq \Delta$인 무모순 집합 $\Delta$는 모두 $\Gamma$ 자신이라는 성질을 가지면 완전한가?]
그렇습니다. 논리식 $A$를 잡으면 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (6)에 의해 $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$ 가운데 하나는 무모순입니다. 그 집합은 $\Gamma$를 포함하므로 가정에 의해 $\Gamma$와 같고, 따라서 $A \in \Gamma$이거나 $\neg A \in \Gamma$입니다. (7)과 함께 보면, 무모순인 집합이 완전한 것은 정확히 더 늘릴 수 없을 때입니다.
:::

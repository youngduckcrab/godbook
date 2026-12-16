---
title: 명제 논리의 완전성 정리
title_en: Completeness Theorem for Propositional Logic
aliases: [완전성 정리, 완전성 정리 (명제 논리), 괴델의 완전성 정리 (명제 논리), completeness theorem, completeness of propositional logic]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: undergrad
summary: 명제 논리에서 무모순인 집합은 만족가능하고, 논리적 귀결은 자연연역으로 도출된다. 건전성 정리와 합치면 무모순과 만족가능이 같고, Γ ⊢ A 와 Γ ⊨ A 가 같으며, 정리와 항진식이 같다. 증명은 린덴바움 보조정리로 완전한 무모순 집합으로 넓힌 뒤 진리 보조정리의 할당을 쓴다.
requires: [derivability-and-consistency, consistency-and-derivability, soundness-of-propositional-natural-deduction, satisfiable-implies-consistent-propositional, lindenbaum-lemma-propositional, truth-lemma-propositional, truth-assignment, tautology-and-satisfiable-formula, semantic-entailment, entailment-unsatisfiability-and-deduction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Completeness of Propositional Logic 절, Theorem thm:completeness 와 그 따름정리, content/propositional-logic/syntax-and-semantics/completeness.tex:54–103; The Completeness Theorem 절, Theorem thm:completeness 와 Corollary cor:completeness, content/first-order-logic/completeness/completeness-thm.tex:15–123; Introduction 절, content/first-order-logic/completeness/introduction.tex:15–47"
    checked: original
    note: "completeness-thm.tex 는 FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Theorem thm:completeness(19–23행)이고 증명의 길(린덴바움 보조정리, 진리 보조정리)도 같다(25–49행). (3)은 출처의 Corollary cor:completeness 'Completeness Theorem, Second Version'(51–55행)이고, 출처도 Γ ∪ {¬A} 의 만족 불가능과 prop:prov-incons(이 사이트의 무모순과 도출 가능성의 관계 (3))로 증명한다. 출처의 연습문제(83–96행)는 (3)에서 (1)을 이끌어 두 꼴이 동치임을 보이라고 한다. 명제 논리 장 completeness.tex:95–103 의 따름정리는 (3)을 Γ ⊬ A 에서 출발하는 대우로 증명하고, 이 항목의 증명도 그 꼴이다. 출처의 장 첫머리 introduction.tex:15–47 은 이 정리를 '귀결이면 도출된다'와 '무모순이면 만족가능하다'의 두 꼴로 소개한다. (2), (4), (5)는 건전성 정리와 합친 동치 꼴로 이 항목이 진술에 모은 것이고, (6)은 (4)의 대우를 할당으로 풀어 쓴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\vdash$, 정리, 무모순인 집합과 모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이고, 할당과 할당의 만족 $v \models A$, $v \models \Gamma$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 만족가능, 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이고, 논리적 귀결 $\Gamma \models A$는 [[semantic-entailment|논리적 귀결]]의 것이다. 완전한 무모순 집합과 할당 $v_\Gamma$는 [[truth-lemma-propositional|완전한 무모순 집합이 정하는 할당]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합이고 $A$는 논리식이다.

1. (무모순이면 만족가능) $\Gamma$가 무모순이면 $\Gamma \subseteq \Gamma^*$인 완전한 무모순 집합 $\Gamma^*$가 있고, 그런 $\Gamma^*$마다 $v_{\Gamma^*} \models \Gamma$이다. 특히 $\Gamma$는 만족가능하다.
2. (무모순과 만족가능) $\Gamma$가 무모순인 것은 정확히 $\Gamma$가 만족가능할 때이다.
3. (완전성 정리) $\Gamma \models A$이면 $\Gamma \vdash A$이다.
4. (도출과 귀결) $\Gamma \vdash A$인 것은 정확히 $\Gamma \models A$일 때이다.
5. (정리와 항진식) $\vdash A$인 것은 정확히 $A$가 항진식일 때이다.
6. (도출되지 않는 것) $\Gamma \nvdash A$인 것은 정확히 $v \models \Gamma$이고 $v \not\models A$인 할당 $v$가 있을 때이다.

여기의 "완전성"은 도출 가능성 $\vdash$가 논리적 귀결 $\models$를 모두 잡는다는 뜻이고, [[complete-consistent-set-propositional|완전한 무모순 집합]]의 "완전한 집합"(모든 $A$에 대해 $A$나 $\neg A$를 원소로 갖는 집합)과 다른 말이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Frm}$ and let $A$ be a formula.

1. If $\Gamma$ is consistent, then there is a complete consistent set $\Gamma^* \supseteq \Gamma$, and $v_{\Gamma^*} \models \Gamma$ for every such $\Gamma^*$. In particular $\Gamma$ is satisfiable.
2. $\Gamma$ is consistent if and only if it is satisfiable.
3. (Completeness theorem) If $\Gamma \models A$, then $\Gamma \vdash A$.
4. $\Gamma \vdash A$ if and only if $\Gamma \models A$.
5. $\vdash A$ if and only if $A$ is a tautology.
6. $\Gamma \nvdash A$ if and only if there is a truth assignment $v$ with $v \models \Gamma$ and $v \not\models A$.

Here "completeness" means that derivability $\vdash$ captures all of semantic consequence $\models$; it is different from a "complete set" in the sense of complete consistent sets.
:::

## 직관

3단원의 건전성 정리는 "도출되는 것은 참이다"였고, 완전성 정리는 "참인 것은 모두 도출된다"입니다. 둘을 합친 (4)로, 명제 논리에서는 기호를 다루는 규칙($\vdash$)과 진릿값으로 따지는 의미($\models$)가 같은 것을 잡습니다.

증명의 중심은 (1)입니다. 무모순인 집합 $\Gamma$가 있으면 린덴바움 보조정리로 모든 물음에 답하는 완전한 무모순 집합 $\Gamma^*$까지 넓히고, 그 답안지의 명제 변수 칸을 읽어 할당 $v_{\Gamma^*}$를 만듭니다. 진리 보조정리에 의해 이 할당은 $\Gamma^*$의 모든 원소를, 따라서 $\Gamma$의 모든 원소를 참으로 만듭니다.

(3)은 (1)을 귀류법의 틀로 옮긴 것입니다. $\Gamma$에서 $A$가 도출되지 않으면 $\Gamma \cup \{\neg A\}$가 무모순이고, (1)에 의해 그것을 만족하는 할당이 있으며, 그 할당은 $\Gamma$를 참으로, $A$를 거짓으로 만드는 반례가 됩니다. (6)은 이 반례가 도출이 없다는 것의 증거가 된다는 뜻이기도 합니다.

## 증명

:::idea
무모순인 집합은 린덴바움 보조정리로 완전한 무모순 집합으로 넓히고 진리 보조정리의 할당으로 만족시킨다. 귀결과 도출의 관계는 $\Gamma \cup \{\neg A\}$에 이것을 쓴 대우로 얻고, 건전성 정리와 합쳐 동치로 만든다.
:::

:::proof
**(1)** $\Gamma$가 무모순이면 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (4)에 의해 $\Gamma \subseteq \Gamma^*$인 완전한 무모순 집합 $\Gamma^*$가 있다. 그런 $\Gamma^*$에 대하여 [[truth-lemma-propositional|완전한 무모순 집합이 정하는 할당]]의 (3)에 의해 $v_{\Gamma^*} \models \Gamma^*$이고, $\Gamma \subseteq \Gamma^*$이므로 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (3)에 의해 $v_{\Gamma^*} \models \Gamma$이다. 따라서 $\Gamma$는 만족가능하다.

**(2)** 무모순이면 만족가능하다는 것은 (1)이고, 만족가능하면 무모순이라는 것은 [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (1)이다.

**(3)** 대우를 보인다. $\Gamma \nvdash A$라 하자. [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (3)에 의해 $\Gamma \vdash A$인 것은 정확히 $\Gamma \cup \{\neg A\}$가 모순인 집합일 때이므로, $\Gamma \cup \{\neg A\}$는 무모순이다. (1)에 의해 $\Gamma \cup \{\neg A\}$는 만족가능하고, [[entailment-unsatisfiability-and-deduction|귀결과 만족 불가능, 의미론적 연역 정리]]의 (4)에 의해 $\Gamma \not\models A$이다.

**(4)** $\Gamma \vdash A$이면 $\Gamma \models A$라는 것은 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)이고, 거꾸로는 (3)이다.

**(5)** $\vdash A$는 $\emptyset \vdash A$이고([[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 정리의 정의), (4)에 의해 이것은 정확히 $\emptyset \models A$일 때이며, [[semantic-entailment|논리적 귀결]]의 (2)에 의해 이것은 정확히 $A$가 항진식일 때이다.

**(6)** (4)에 의해 $\Gamma \nvdash A$인 것은 정확히 $\Gamma \not\models A$일 때이고, [[semantic-entailment|논리적 귀결]]의 (1)에 의해 이것은 정확히 $v \models \Gamma$이고 $v \not\models A$인 할당 $v$가 있을 때이다.
:::

## 예시와 반례

:::example[퍼스의 법칙은 정리이다]
$A = (((p_1 \to p_2) \to p_1) \to p_1)$은 항진식입니다. 할당 $v$에서 $v \models p_1$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)에 의해 $v \models A$입니다. $v \not\models p_1$이면 같은 (vi)에 의해 $v \models (p_1 \to p_2)$이고, 그래서 $v \not\models ((p_1 \to p_2) \to p_1)$이며, 다시 (vi)에 의해 $v \models A$입니다. (5)에 의해 $\vdash A$, 곧 $A$로 끝나는 빈 맥락의 도출이 있습니다. 완전성 정리는 도출을 실제로 적지 않고도 그것이 있음을 알려 줍니다.
:::

:::example[도출이 없다는 것을 할당으로 보이기]
$\{(p_1 \to p_2)\} \nvdash (p_2 \to p_1)$입니다. $v(p_1) = F$, $v(p_2) = T$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)로 얻습니다)는 같은 항목의 (2)의 (vi)에 의해 $v \models (p_1 \to p_2)$이고 $v \not\models (p_2 \to p_1)$이므로, (6)에 의해 도출이 없습니다. 이 방향은 건전성 정리만으로도 나옵니다. 완전성 정리가 더하는 것은, 도출이 없을 때는 늘 이런 할당이 있다는 거꾸로 방향입니다.
:::

:::counterexample[도출도 반박도 되지 않는 논리식]
$\Gamma = \{p_1\}$에서는 $\Gamma \nvdash p_2$이고 $\Gamma \nvdash \neg p_2$입니다. 모든 명제 변수에서 $T$인 할당은 $\Gamma$를 만족하고 $\neg p_2$를 만족하지 않으며, $v(p_1) = T$, $v(p_2) = F$인 할당은 $\Gamma$를 만족하고 $p_2$를 만족하지 않으므로, (6)에 의해 둘 다 도출되지 않습니다. 곧 이 $\Gamma$는 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 뜻으로도, "$A$나 $\neg A$가 도출된다"는 뜻으로도 완전하지 않습니다. 완전성 정리는 이런 집합에 대해서도 성립하고, 모든 논리식이 결정된다고 말하지 않습니다.
:::

## 확인 질문

:::check[만족 불가능한 집합 $\Gamma$에서는 모든 논리식이 도출되는가?]
그렇습니다. (2)에 의해 $\Gamma$는 모순인 집합이고, [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (1)에 의해 모순인 집합에서는 모든 논리식이 도출됩니다. (4)와 [[semantic-entailment|논리적 귀결]]의 (7)로 보아도 같습니다.
:::

:::check[$\{p_1, (p_1 \to p_2)\} \vdash p_2$를 도출을 적지 않고 보일 수 있는가?]
있습니다. $v \models p_1$이고 $v \models (p_1 \to p_2)$인 할당 $v$에서는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)에 의해 $v \models p_2$이므로 $\{p_1, (p_1 \to p_2)\} \models p_2$이고, (4)에 의해 $\{p_1, (p_1 \to p_2)\} \vdash p_2$입니다.
:::

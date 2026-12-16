---
title: 명제 논리의 건전성 정리
title_en: Soundness Theorem for Propositional Natural Deduction
aliases: [건전성 정리 (명제 논리), 자연연역의 건전성, soundness theorem, soundness of natural deduction]
kind: theorem
field: logic-foundations
msc: ["03B05", "03F03"]
level: undergrad
summary: 명제 논리의 자연연역에서 도출되는 판단 (Γ₀, A) 는 모두 Γ₀ ⊨ A 를 만족한다. 따라서 Γ ⊢ A 이면 Γ ⊨ A 이고, 정리는 모두 항진식이다.
requires: [natural-deduction-propositional, derivability-and-consistency, structural-properties-of-derivability, basic-derivations-propositional, truth-assignment, semantic-entailment, entailment-unsatisfiability-and-deduction, tautology-and-satisfiable-formula, set-operations, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Soundness 절, Theorem thm:soundness 와 Corollary cor:weak-soundness, content/first-order-logic/natural-deduction/soundness.tex:33–294; Soundness of Propositional Logic 절, content/propositional-logic/syntax-and-semantics/soundness.tex:13–31; Semantic Notions 절, Proposition prop:semanticalfacts, content/propositional-logic/syntax-and-semantics/semantic-notions.tex:45–60; Examples of Derivations 절의 연습문제, content/first-order-logic/natural-deduction/proving-things.tex:304"
    checked: original
    note: "first-order-logic/natural-deduction/soundness.tex 는 FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Theorem thm:soundness(33–37행)이고, 출처는 도출에 쓰인 추론의 개수에 대한 귀납으로 증명하며 마지막 추론에 따라 경우를 나눈다. 출처는 ⊥C(172행), ∨E(242행), ¬E(273행)의 경우를 'Exercise' 로 두고 285–289행의 연습문제(notFOL 태그. FOL 판은 279–283행)로 낸다. 이 항목은 Der 에 대한 귀납(자연연역의 (3))으로 열 가지 규칙을 모두 증명했다. (3)은 출처의 Corollary cor:weak-soundness 이다. 예 '파스의 법칙은 정리이고 항진식'의 중간 단계 {((p₁ → p₂) → p₁)} ⊢ p₁ 은 출처 proving-things.tex:304 의 연습문제 '(A → B) → A ⊢ A' 와 같은 꼴이다. 명제 논리 장의 soundness.tex:13–31 은 공리 체계에 대한 건전성이고, 그 증명은 전건 긍정의 근거로 prop:semanticalfacts 의 'third item' 을 인용하는데, 그 목록(semantic-notions.tex:45–60)에서 전건 긍정을 진술하는 것은 둘째 항목이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\mathrm{Der}$와 규칙의 이름은 [[natural-deduction-propositional|명제 논리의 자연연역]]의 것이고, $\vdash$와 정리는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이며, 논리적 귀결 $\models$는 [[semantic-entailment|논리적 귀결]]의 것이고, 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합이고 $A$는 논리식이다.

1. (판단의 건전성) $(\Gamma_0, A) \in \mathrm{Der}$이면 $\Gamma_0 \models A$이다.
2. (건전성 정리) $\Gamma \vdash A$이면 $\Gamma \models A$이다.
3. (정리는 항진식) $\vdash A$이면 $A$는 항진식이다.
:::

:::english
1. If $(\Gamma_0, A) \in \mathrm{Der}$, then $\Gamma_0 \models A$.
2. (Soundness) If $\Gamma \vdash A$, then $\Gamma \models A$.
3. If $\vdash A$, then $A$ is a tautology.
:::

## 직관

도출의 규칙은 하나하나가 "참을 지킨다"는 것을 확인하면 됩니다. 공리 $(\{A\}, A)$는 $A$를 가정하면 $A$가 참이라는 것이고, 논리곱 도입은 $A$와 $B$가 각각 그 가정에서 참이면 $(A \land B)$도 참이라는 것입니다. 가정을 버리는 규칙은 2단원의 의미론적 연역 정리와 "귀결과 만족 불가능"이 그대로 맞춰 줍니다. 예컨대 부정 도입은 "$\Gamma$에 $A$를 더한 것을 만족하는 할당이 없으면 $\Gamma$를 만족하는 할당은 $\neg A$를 만족한다"는 것입니다.

$\mathrm{Der}$가 규칙에 대해 닫힌 가장 작은 집합이므로, "공리가 성질을 갖고 규칙이 성질을 지킨다"를 보이면 도출되는 판단 전체가 그 성질을 갖습니다. 그 성질로 "맥락이 결론을 귀결한다"를 고른 것이 (1)입니다.

(2)는 도출로 얻은 것이 참과 어긋날 수 없다는 뜻이고, 그 대우는 어떤 논리식이 도출되지 않음을 보이는 방법이 됩니다. $\Gamma \models A$가 아님을 보이는 할당 하나를 들면 $\Gamma \vdash A$도 아닙니다.

## 증명

:::idea
[[natural-deduction-propositional|명제 논리의 자연연역]]의 (3)($\mathrm{Der}$에 대한 귀납)을 성질 "$\Gamma_0 \models A$"에 쓴다. 규칙마다 결론의 맥락은 전제의 맥락을 합치거나 버리는 가정을 뺀 것이므로, 귀결의 단조성으로 맥락을 맞춘 뒤 [[semantic-entailment|논리적 귀결]]의 연결사 성질과 [[entailment-unsatisfiability-and-deduction|귀결과 만족 불가능, 의미론적 연역 정리]]를 쓴다.
:::

:::hint
버리는 가정 $A$가 있는 규칙에서는 $(\Gamma - \{A\}) \cup \{A\} \supseteq \Gamma$를 쓴다. 전제의 귀결 $\Gamma \models B$를 단조성으로 $(\Gamma - \{A\}) \cup \{A\} \models B$로 옮기면 의미론적 연역 정리를 쓸 수 있다.
:::

:::proof
아래에서 "귀결 (k)"는 [[semantic-entailment|논리적 귀결]]의 (k)를, "만족 불가능 (k)"는 [[entailment-unsatisfiability-and-deduction|귀결과 만족 불가능, 의미론적 연역 정리]]의 (k)를 뜻한다. 집합의 포함은 [[set-operations|합집합, 교집합, 차집합]]과 [[subset]]의 정의로 확인한다. 특히 집합 $\Gamma$와 논리식 $A$에서 $\Gamma \subseteq (\Gamma - \{A\}) \cup \{A\}$이다. $\Gamma$의 원소는 $A$이거나 $A$가 아니어서 $\Gamma - \{A\}$의 원소이기 때문이다.

**(1)** 판단 $(\Gamma_0, A)$에 관한 성질 $P$를 "$\Gamma_0 \models A$"로 두고 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (3)을 쓴다.

(a) 공리 $(\{A\}, A)$는 귀결 (3)에 의해 $\{A\} \models A$이다.

(b) 규칙의 전제가 모두 $\mathrm{Der}$의 원소이고 $P$를 가진다고 하자. 열 가지 꼴마다 결론이 $P$를 가짐을 보인다. 아래에서 $\Gamma$, $\Delta$, $\Theta$는 전제의 맥락이다.

- $\land\mathrm{I}$: $\Gamma \models A$, $\Delta \models B$이다. 귀결 (4)에 의해 $\Gamma \cup \Delta \models A$, $\Gamma \cup \Delta \models B$이고, 귀결 (6)의 (i)에 의해 $\Gamma \cup \Delta \models (A \land B)$이다.
- $\land\mathrm{E}$: $\Gamma \models (A \land B)$이면 귀결 (6)의 (i)에 의해 $\Gamma \models A$이고 $\Gamma \models B$이다.
- $\lor\mathrm{I}$: $\Gamma \models A$이면 귀결 (6)의 (ii)에 의해 $\Gamma \models (A \lor B)$이다. $\Gamma \models B$이면 귀결 (6)의 (ii)를 $B$, $A$에 써서 $\Gamma \models (A \lor B)$이다.
- $\lor\mathrm{E}$: $\Gamma \models (A \lor B)$, $\Delta \models C$, $\Theta \models C$이고 결론의 맥락은 $\Sigma = \Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$이다. $\Gamma \subseteq \Sigma$이므로 귀결 (4)에 의해 $\Sigma \models (A \lor B)$이다. $\Delta \subseteq (\Delta - \{A\}) \cup \{A\} \subseteq \Sigma \cup \{A\}$이므로 귀결 (4)에 의해 $\Sigma \cup \{A\} \models C$이고, 같은 방법으로 $\Theta \subseteq \Sigma \cup \{B\}$이므로 $\Sigma \cup \{B\} \models C$이다. 귀결 (6)의 (iii)에 의해 $\Sigma \models C$이다.
- ${\to}\mathrm{I}$: $\Gamma \models B$이고 결론은 $(\Gamma - \{A\}, (A \to B))$이다. $\Gamma \subseteq (\Gamma - \{A\}) \cup \{A\}$이므로 귀결 (4)에 의해 $(\Gamma - \{A\}) \cup \{A\} \models B$이고, 만족 불가능 (3)에 의해 $\Gamma - \{A\} \models (A \to B)$이다.
- ${\to}\mathrm{E}$: $\Gamma \models (A \to B)$, $\Delta \models A$이다. 귀결 (4)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (6)의 (iv)에 의해 $\Gamma \cup \Delta \models B$이다.
- $\neg\mathrm{I}$: $\Gamma \models \bot$이고 결론은 $(\Gamma - \{A\}, \neg A)$이다. 귀결 (4)에 의해 $(\Gamma - \{A\}) \cup \{A\} \models \bot$이고, 만족 불가능 (2)의 (c)에서 (a)로 가는 부분에 의해 $\Gamma - \{A\} \models \neg A$이다.
- $\neg\mathrm{E}$: $\Gamma \models \neg A$, $\Delta \models A$이다. 귀결 (4)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (6)의 (v)에 의해 $\Gamma \cup \Delta \models \bot$이다.
- $\bot\mathrm{I}$: $\Gamma \models \bot$이면 귀결 (7)의 (a)에서 (c)로 가는 부분에 의해 $\Gamma \models A$이다.
- $\bot\mathrm{C}$: $\Gamma \models \bot$이고 결론은 $(\Gamma - \{\neg A\}, A)$이다. 귀결 (4)에 의해 $(\Gamma - \{\neg A\}) \cup \{\neg A\} \models \bot$이고, 만족 불가능 (1)의 (c)에서 (a)로 가는 부분에 의해 $\Gamma - \{\neg A\} \models A$이다.

(a)와 (b)가 성립하므로 $\mathrm{Der}$의 모든 원소가 $P$를 가진다.

**(2)** $\Gamma \vdash A$이면 $(\Gamma_0, A) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있다. (1)에 의해 $\Gamma_0 \models A$이고, $\Gamma_0 \subseteq \Gamma$이므로 귀결 (4)에 의해 $\Gamma \models A$이다.

**(3)** $\vdash A$는 $\emptyset \vdash A$이므로 (2)에 의해 $\emptyset \models A$이고, 귀결 (2)에 의해 $A$는 항진식이다.
:::

## 예시와 반례

:::example[도출되지 않는 논리식 하나]
$\{p_1\} \nvdash (p_1 \land p_2)$입니다. $p_1$에서 값이 $T$이고 다른 모든 명제 변수에서 값이 $F$인 할당 $v$를 잡습니다([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)로 $S = \{p_1\}$, $g(p_1) = T$에 모든 값이 $F$인 할당을 이어 붙인 것). 같은 항목의 (2)의 (ii)에 의해 $v \models p_1$이고 $v \not\models p_2$이므로 (2)의 (iv)에 의해 $v \not\models (p_1 \land p_2)$이며, (3)에 의해 $v \models \{p_1\}$입니다. [[semantic-entailment|논리적 귀결]]의 (1)에 의해 $\{p_1\} \not\models (p_1 \land p_2)$이고, 이 항목의 (2)의 대우에 의해 $\{p_1\} \nvdash (p_1 \land p_2)$입니다.
:::

:::example[파스의 법칙은 정리이고 항진식]
$\vdash (((p_1 \to p_2) \to p_1) \to p_1)$이므로 (3)에 의해 이 논리식은 항진식입니다. 아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)입니다. $\Gamma = \{((p_1 \to p_2) \to p_1), \neg p_1\}$이라 하면, 구조 (1)과 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{p_1\} \vdash \bot$이고, 구조 (6)의 (v)의 첫 문장으로 $\Gamma \cup \{p_1\} \vdash p_2$, 구조 (6)의 (iii)의 첫 문장으로 $\Gamma \vdash (p_1 \to p_2)$입니다. 구조 (1)과 (6)의 (iii)의 둘째 문장으로 $\Gamma \vdash p_1$이고, 구조 (1)과 (6)의 (iv)의 둘째 문장으로 $\Gamma \vdash \bot$입니다. $\Gamma = \{((p_1 \to p_2) \to p_1)\} \cup \{\neg p_1\}$이므로 구조 (6)의 (v)의 둘째 문장으로 $\{((p_1 \to p_2) \to p_1)\} \vdash p_1$이고, 구조 (6)의 (iii)의 첫 문장으로 $\emptyset \vdash (((p_1 \to p_2) \to p_1) \to p_1)$입니다.
:::

:::counterexample[가정을 만족하지 않는 할당으로는 도출 불가능을 보일 수 없다]
(2)의 대우로 $\Gamma \nvdash A$를 보이려면 $\Gamma$를 만족하면서 $A$를 만족하지 않는 할당이 있어야 합니다. $A$만 거짓으로 만드는 할당으로는 부족합니다. $\Gamma = \{p_1, \neg p_1\}$, $A = p_2$이면 모든 명제 변수에서 값이 $F$인 할당 $v$에서 $v \not\models p_2$이지만, [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (i)과 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (6)의 (v)의 첫 문장에 의해 $\Gamma \vdash p_2$입니다. 이 $v$는 $\neg p_1$을 만족하지만 $p_1$을 만족하지 않아 $\Gamma$를 만족하지 않습니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 어떤 할당도 $p_1$과 $\neg p_1$을 함께 만족하지 않으므로, 이 $\Gamma$에서는 그런 할당을 찾을 수 없습니다.
:::

## 확인 질문

:::check[$\vdash (p_1 \lor p_2)$인가?]
아닙니다. 모든 명제 변수에서 값이 $F$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4))에서 같은 항목의 (2)의 (ii)에 의해 $v \not\models p_1$, $v \not\models p_2$이므로 (2)의 (v)에 의해 $v \not\models (p_1 \lor p_2)$이고, $(p_1 \lor p_2)$는 항진식이 아닙니다. 이 항목의 (3)의 대우에 의해 $\nvdash (p_1 \lor p_2)$입니다.
:::

:::check[$(p_1 \to p_2), p_2 \vdash p_1$인가?]
아닙니다. $p_2$에서 값이 $T$이고 다른 모든 명제 변수에서 값이 $F$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4))에서 같은 항목의 (2)의 (ii)에 의해 $v \not\models p_1$, $v \models p_2$이고, (2)의 (vi)에 의해 $v \models (p_1 \to p_2)$입니다. 그래서 $v$는 $\{(p_1 \to p_2), p_2\}$를 만족하고 $p_1$을 만족하지 않으므로 [[semantic-entailment|논리적 귀결]]의 (1)에 의해 귀결이 아니고, 이 항목의 (2)의 대우에 의해 도출되지도 않습니다.
:::

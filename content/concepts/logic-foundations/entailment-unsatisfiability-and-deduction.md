---
title: 귀결과 만족 불가능, 의미론적 연역 정리
title_en: Entailment, Unsatisfiability and the Semantic Deduction Theorem
aliases: [의미론적 연역 정리, 귀결과 만족 불가능, semantic deduction theorem, entailment and unsatisfiability]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: intro
summary: Γ ⊨ A 인 것은 정확히 Γ ∪ {¬A} 가 만족 불가능할 때이고, Γ ⊨ ¬A 인 것은 정확히 Γ ∪ {A} 가 만족 불가능할 때이다. 또 Γ ⊨ (A → B) 인 것은 정확히 Γ ∪ {A} ⊨ B 일 때이다(의미론적 연역 정리).
proof: full
requires: [semantic-entailment, truth-assignment, tautology-and-satisfiable-formula, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "Semantic Notions 절(명제 논리), Proposition entails-unsat 과 Theorem Semantic Deduction Theorem, content/propositional-logic/syntax-and-semantics/semantic-notions.tex:70–94"
    checked: original
    note: "출처의 Proposition entails-unsat(70–73행)이 (1)의 앞 동치이고, Semantic Deduction Theorem(83–86행)이 (3)이다. 출처는 두 증명을 'Exercise' 로 남기고(75–77행, 88–90행) 연습문제로 둔다(79–81행, 92–94행). 출처의 1차 논리 장의 같은 이름의 절(content/first-order-logic/syntax-and-semantics/semantic-notions.tex)은 두 명제를 구조에 대해 증명하고(61–80행, 104–122행), 연습문제로 'Γ ∪ {A} ⊨ ⊥ iff Γ ⊨ ¬A' 를 둔다(82–90행, 이 항목의 (2)). 출처의 The Material Conditional 절(content/counterfactuals/introduction/material-conditional.tex:28–33)은 연역 정리의 한 방향 'If Γ, A ⊨ B then Γ ⊨ A → B' 를 적는다. 예시 '가정 하나를 조건문의 앞부분으로 옮기기'의 귀결 {p_1} ⊨ (p_2 → (p_1 ∧ p_2)) 는 출처가 자연연역으로 C ⊢ D → (C ∧ D) 꼴을 도출하는 예(Derivations 절, content/first-order-logic/natural-deduction/derivations.tex:80–96, Example 안)와 같은 꼴이다. 그 예시 끝의 항진식 (p_1 → (p_2 → (p_1 ∧ p_2))) 는 출처의 공리 체계의 공리 꼴 A → (B → (A ∧ B))(Axioms and Rules for the Propositional Connectives 절, content/first-order-logic/axiomatic-deduction/axioms-rules-propositional.tex:21)와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
논리적 귀결 $\Gamma \models A$는 [[semantic-entailment|논리적 귀결]]의 것이고, 할당과 만족은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이며, 만족가능, 만족 불가능, 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이다. 아래에서 $A$, $B$는 논리식이고 $\Gamma$는 $\mathrm{Frm}$의 부분집합이다. 다음이 성립한다.

1. (귀결과 만족 불가능) 다음 셋은 서로 동치이다. (a) $\Gamma \models A$. (b) $\Gamma \cup \{\neg A\}$는 만족 불가능하다. (c) $\Gamma \cup \{\neg A\} \models \bot$.
2. (부정의 귀결) 다음 셋은 서로 동치이다. (a) $\Gamma \models \neg A$. (b) $\Gamma \cup \{A\}$는 만족 불가능하다. (c) $\Gamma \cup \{A\} \models \bot$.
3. (의미론적 연역 정리) $\Gamma \models (A \to B)$인 것은 정확히 $\Gamma \cup \{A\} \models B$일 때이다.
4. (귀결이 아닌 것) $\Gamma \not\models A$인 것은 정확히 $\Gamma \cup \{\neg A\}$가 만족가능할 때이고, $\Gamma \not\models \neg A$인 것은 정확히 $\Gamma \cup \{A\}$가 만족가능할 때이다.
5. (가정이 없을 때) $\{A\} \models B$인 것은 정확히 $(A \to B)$가 항진식일 때이다.
:::

:::english
Semantic consequence $\Gamma \models A$ is as in "semantic entailment", assignments and satisfaction are as in "truth assignment and the truth value of a formula", and satisfiable, unsatisfiable and tautology are as in "tautologies and satisfiable formulas". Below, $A$, $B$ are formulas and $\Gamma$ is a subset of $\mathrm{Frm}$. The following hold.

1. (Consequence and unsatisfiability) The following are equivalent: (a) $\Gamma \models A$; (b) $\Gamma \cup \{\neg A\}$ is unsatisfiable; (c) $\Gamma \cup \{\neg A\} \models \bot$.
2. (Consequence of a negation) The following are equivalent: (a) $\Gamma \models \neg A$; (b) $\Gamma \cup \{A\}$ is unsatisfiable; (c) $\Gamma \cup \{A\} \models \bot$.
3. (Semantic deduction theorem) $\Gamma \models (A \to B)$ exactly when $\Gamma \cup \{A\} \models B$.
4. (Non-consequence) $\Gamma \not\models A$ exactly when $\Gamma \cup \{\neg A\}$ is satisfiable, and $\Gamma \not\models \neg A$ exactly when $\Gamma \cup \{A\}$ is satisfiable.
5. (No assumptions) $\{A\} \models B$ exactly when $(A \to B)$ is a tautology.
:::

## 직관

$\Gamma \models A$를 보이는 것은 "$\Gamma$가 모두 참인데 $A$가 거짓인 할당은 없다"를 보이는 것입니다. 이것을 "$\Gamma$와 $\neg A$를 함께 만족하는 할당은 없다"로 바꿔 말한 것이 (1)이고, 귀류법의 의미론적인 꼴입니다. 뒤 단원의 완전성 정리는 이 바꿔 말하기를 써서 "귀결이면 이끌어 낼 수 있다"를 "만족 불가능하면 모순이다"로 바꿉니다.

(3)은 "가정 $A$를 더해 $B$가 나오는 것"과 "$A$이면 $B$가 나오는 것"이 같다는 말입니다. 수학에서 "$A$이면 $B$"를 증명할 때 $A$를 가정하고 $B$를 이끌어 내는 것과 같은 모습입니다. 이 정리는 $\to$의 진리표에서 나옵니다. $A$를 만족하지 않는 할당에서는 $(A \to B)$가 저절로 참이므로, 따져야 하는 것은 $A$를 만족하는 할당뿐입니다.

## 증명

:::idea
모든 경우에 "$v \models \Gamma$인 할당 $v$"를 잡고, 만족의 조건으로 $v$가 $\neg A$, $A$, $(A \to B)$를 만족하는지를 $v \models A$, $v \models B$로 바꾼다.
:::

:::proof
아래에서 만족의 조건과 집합의 만족은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2), (3)이고, (7)은 [[semantic-entailment|논리적 귀결]]의 (7)이다.

**(1)** (a)이면 (b): $v \models \Gamma \cup \{\neg A\}$인 할당 $v$가 있다고 하자. 집합의 만족 (3)에 의해 $v \models \Gamma$이고 $v \models \neg A$이다. $\Gamma \models A$이므로 $v \models A$인데, 만족의 조건 (2)의 (iii)에 의해 $v \models A$와 $v \models \neg A$는 함께 성립하지 않는다. 그래서 그런 $v$는 없다. (b)이면 (a): $v \models \Gamma$라 하자. $v \not\models A$라면 (2)의 (iii)에 의해 $v \models \neg A$이고 (3)에 의해 $v \models \Gamma \cup \{\neg A\}$이어서 (b)에 어긋난다. 그래서 $v \models A$이다. (b)와 (c)가 동치인 것은 (7)을 $\Gamma \cup \{\neg A\}$에 쓴 것이다.

**(2)** (a)이면 (b): $v \models \Gamma \cup \{A\}$이면 $v \models \Gamma$이므로 $v \models \neg A$이고, (2)의 (iii)에 의해 $v \not\models A$이어서 어긋난다. (b)이면 (a): $v \models \Gamma$이고 $v \not\models \neg A$라면 (2)의 (iii)에 의해 $v \models A$이고 $v \models \Gamma \cup \{A\}$이어서 (b)에 어긋난다. (b)와 (c)가 동치인 것은 (7)을 $\Gamma \cup \{A\}$에 쓴 것이다.

**(3)** $\Gamma \models (A \to B)$라 하고 $v \models \Gamma \cup \{A\}$라 하자. 집합의 만족 (3)에 의해 $v \models \Gamma$, $v \models A$이므로 $v \models (A \to B)$이고, 만족의 조건 (2)의 (vi)에 의해 $v \not\models A$이거나 $v \models B$인데 앞의 것은 아니므로 $v \models B$이다. 거꾸로 $\Gamma \cup \{A\} \models B$라 하고 $v \models \Gamma$라 하자. $v \not\models A$이면 (2)의 (vi)에 의해 $v \models (A \to B)$이다. $v \models A$이면 (3)에 의해 $v \models \Gamma \cup \{A\}$이므로 $v \models B$이고, (2)의 (vi)에 의해 $v \models (A \to B)$이다.

**(4)** (1)과 (2)의 (a)와 (b)의 동치에서 양쪽을 부정한 것이다. 만족 불가능은 만족가능하지 않다는 것이기 때문이다.

**(5)** (3)을 $\Gamma = \emptyset$에 쓰면 $\emptyset \models (A \to B)$인 것은 정확히 $\emptyset \cup \{A\} = \{A\} \models B$일 때이다([[set-operations|합집합]]). [[semantic-entailment|논리적 귀결]]의 (2)에 의해 $\emptyset \models (A \to B)$는 $(A \to B)$가 항진식이라는 것이다.
:::

## 예시와 반례

:::example[가정 하나를 조건문의 앞부분으로 옮기기]
$\{p_1\} \models (p_2 \to (p_1 \land p_2))$입니다. (3)에 의해 $\{p_1\} \cup \{p_2\} = \{p_1, p_2\} \models (p_1 \land p_2)$를 보이면 되고, 이것은 [[semantic-entailment|논리적 귀결]]의 (3)과 (6)의 (i)에서 나옵니다. (3)을 한 번 더 쓰면 $\emptyset \models (p_1 \to (p_2 \to (p_1 \land p_2)))$, 곧 $(p_1 \to (p_2 \to (p_1 \land p_2)))$는 항진식입니다.
:::

:::example[만족 불가능으로 귀결을 보이기]
$\Gamma = \{(p_1 \lor p_2), (p_1 \to p_3), (p_2 \to p_3)\}$이면 $\Gamma \models p_3$입니다. (1)에 의해 $\Gamma \cup \{\neg p_3\}$이 만족 불가능하다는 것을 보이면 됩니다. 이 집합을 만족하는 할당 $v$가 있다면 $v \not\models p_3$이므로 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)에 의해 $v \not\models p_1$이고 $v \not\models p_2$입니다. 그러면 (2)의 (v)에 의해 $v \not\models (p_1 \lor p_2)$이어서 어긋납니다.
:::

:::counterexample[조건문을 귀결해도 뒷부분은 귀결되지 않는 예]
$\emptyset \models (p_1 \to p_1)$입니다. (3)에 의해 $\{p_1\} \models p_1$과 같기 때문입니다. 그러나 $p_1$에서 $F$인 할당이 $p_1$을 만족하지 않으므로 $\emptyset \not\models p_1$입니다. (3)에서 $A$를 가정 쪽으로 옮길 수는 있어도, $A$ 없이 $B$가 귀결되는 것은 아닙니다.
:::

## 확인 질문

:::check[$\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$가 둘 다 만족 불가능하면 $\Gamma$는 만족 불가능한가?]
그렇습니다. (2)에 의해 $\Gamma \models \neg A$이고 (1)에 의해 $\Gamma \models A$이므로, [[semantic-entailment|논리적 귀결]]의 (6)의 (v)에 의해 $\Gamma \models \bot$이고 같은 항목의 (7)에 의해 $\Gamma$는 만족 불가능합니다.
:::

:::check[$\{\neg A\}$가 만족 불가능하면 $A$는 항진식인가?]
그렇습니다. (1)을 $\Gamma = \emptyset$에 쓰면 $\emptyset \cup \{\neg A\} = \{\neg A\}$가 만족 불가능하므로 $\emptyset \models A$이고, [[semantic-entailment|논리적 귀결]]의 (2)에 의해 $A$는 항진식입니다.
:::

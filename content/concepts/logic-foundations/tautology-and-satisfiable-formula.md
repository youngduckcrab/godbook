---
title: 항진식과 만족가능한 논리식
title_en: Tautologies and Satisfiable Formulas
aliases: [항진식, 만족가능, 만족 불가능, 만족 불가능한 논리식, 만족가능한 집합, tautology, satisfiable, unsatisfiable]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 어떤 진릿값 할당이 만족하는 논리식을 만족가능하다고, 어느 할당도 만족하지 않는 논리식을 만족 불가능하다고, 모든 할당이 만족하는 논리식을 항진식이라 한다. 논리식의 집합도 그 모든 원소를 만족하는 할당이 있으면 만족가능하다고 한다.
requires: [truth-assignment, truth-value-depends-only-on-occurring-variables, propositional-formula, subset, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "Semantic Notions 절(명제 논리), 정의의 (1), (2), (5), content/propositional-logic/syntax-and-semantics/semantic-notions.tex:15–32; 같은 절, Proposition semanticalfacts 의 (3), content/propositional-logic/syntax-and-semantics/semantic-notions.tex:45–64"
    checked: original
    note: "출처의 정의 (1)(만족가능, 만족 불가능한 논리식), (2)(항진식), (5)(만족가능, 만족 불가능한 집합)를 따랐다(semantic-notions.tex:17–21, 27–30). 출처의 (3)(contingent, 만족가능하지만 항진식이 아닌 논리식)은 이름을 두지 않았다. 예시 '세 가지 경우의 논리식'은 논리식 넷마다 만족가능한지, 항진식인지, contingent 인지 가리라는 출처의 연습문제(semantic-notions.tex:34–43)와 같은 발상이다. 이 항목의 (4)의 셋째 문장은 출처의 Proposition semanticalfacts 의 (3) 'If Γ is satisfiable then every finite subset of Γ is also satisfiable'(52–53행)를 유한이 아닌 부분집합까지 넓힌 것이다. 출처는 그 증명을 'Exercise' 로 두고(62–64행) 연습문제로 낸다(66–68행). 출처의 다치 논리 장은 p ∨ ¬p 와 ¬(p ∧ ¬p) 를 고전 논리의 항진식('classical tautologies')이라 부른다(Łukasiewicz logic 절, content/many-valued-logic/three-valued-logics/lukasiewicz.tex:124–125). (3)의 (A ∨ ¬A) 는 출처가 자연연역으로 도출해 보이는 논리식이고(Examples of Derivations 절, 셋째 Example, content/first-order-logic/natural-deduction/proving-things.tex:178–265), (A ∧ ¬A) 의 부정을 도출하는 것은 같은 절의 연습문제(277–293행, 282행)이다. 반례 '원소마다 만족가능하지만 만족 불가능한 집합'의 집합은 출처가 적는 귀결 A, A → B ⊨ B(The Material Conditional 절, content/counterfactuals/introduction/material-conditional.tex:48)의 A, B 를 p_1, p_2 로 두고 결론의 부정을 더한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
할당, $\models$, 할당이 논리식의 집합을 만족한다는 것은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 아래에서 $A$는 논리식이고 $\Gamma$, $\Delta$는 $\mathrm{Frm}$의 부분집합이다.

**논리식.** $v \models A$인 할당 $v$가 있으면 $A$가 **만족가능하다**(satisfiable)고 한다. 만족가능하지 않은 논리식, 곧 모든 할당 $v$에서 $v \not\models A$인 $A$를 **만족 불가능한 논리식**(unsatisfiable formula)이라 한다. 모든 할당 $v$에서 $v \models A$이면 $A$를 **항진식**(tautology)이라 한다.

**논리식의 집합.** $v \models \Gamma$인 할당 $v$가 있으면 $\Gamma$가 **만족가능하다**고 하고, 그렇지 않으면 $\Gamma$가 **만족 불가능하다**고 한다.

다음이 성립한다.

1. (부정) $A$가 항진식인 것은 정확히 $\neg A$가 만족 불가능할 때이고, $A$가 만족 불가능한 것은 정확히 $\neg A$가 항진식일 때이다.
2. (항진식은 만족가능하다) 항진식은 만족가능하다. 그래서 항진식이면서 만족 불가능한 논리식은 없다.
3. (기본 예) $\top$은 항진식이고 $\bot$은 만족 불가능하다. 모든 논리식 $A$에서 $(A \lor \neg A)$는 항진식이고 $(A \land \neg A)$는 만족 불가능하다.
4. (집합의 만족가능)
   - (i) $A$가 만족가능한 것은 정확히 $\{A\}$가 만족가능할 때이다.
   - (ii) $\emptyset$은 만족가능하다.
   - (iii) $\Gamma \subseteq \Delta$이고 $\Delta$가 만족가능하면 $\Gamma$도 만족가능하다. 같은 말로, $\Gamma \subseteq \Delta$이고 $\Gamma$가 만족 불가능하면 $\Delta$도 만족 불가능하다.
   - (iv) 만족 불가능한 논리식을 원소로 갖는 집합은 만족 불가능하다. 특히 $\bot \in \Gamma$이면 $\Gamma$는 만족 불가능하다.
5. (두 집합의 합) $\Gamma \cup \Delta$가 만족가능하면 $\Gamma$와 $\Delta$가 둘 다 만족가능하다.
:::

:::english
Assignments, $\models$ and the satisfaction of a set of formulas by an assignment are as in "truth assignment and the truth value of a formula". Below, $A$ is a formula and $\Gamma$, $\Delta$ are subsets of $\mathrm{Frm}$.

**Formulas.** $A$ is **satisfiable** if there is an assignment $v$ with $v \models A$. A formula that is not satisfiable, that is, an $A$ with $v \not\models A$ for every assignment $v$, is an **unsatisfiable formula**. If $v \models A$ for every assignment $v$, then $A$ is a **tautology**.

**Sets of formulas.** $\Gamma$ is **satisfiable** if there is an assignment $v$ with $v \models \Gamma$, and **unsatisfiable** otherwise.

The following hold.

1. (Negation) $A$ is a tautology exactly when $\neg A$ is unsatisfiable, and $A$ is unsatisfiable exactly when $\neg A$ is a tautology.
2. (Tautologies are satisfiable) Every tautology is satisfiable. Hence no formula is both a tautology and unsatisfiable.
3. (Basic examples) $\top$ is a tautology and $\bot$ is unsatisfiable. For every formula $A$, $(A \lor \neg A)$ is a tautology and $(A \land \neg A)$ is unsatisfiable.
4. (Satisfiable sets)
   - (i) $A$ is satisfiable exactly when $\{A\}$ is satisfiable.
   - (ii) $\emptyset$ is satisfiable.
   - (iii) If $\Gamma \subseteq \Delta$ and $\Delta$ is satisfiable, then $\Gamma$ is satisfiable. Equivalently, if $\Gamma \subseteq \Delta$ and $\Gamma$ is unsatisfiable, then $\Delta$ is unsatisfiable.
   - (iv) A set having an unsatisfiable formula as an element is unsatisfiable. In particular, if $\bot \in \Gamma$, then $\Gamma$ is unsatisfiable.
5. (Unions) If $\Gamma \cup \Delta$ is satisfiable, then $\Gamma$ and $\Delta$ are both satisfiable.
:::

## 직관

할당을 세계가 놓일 수 있는 한 가지 모습이라고 생각하면, 만족가능한 논리식은 "그럴 수도 있는" 문장이고, 항진식은 "어떤 모습에서도 참인" 문장이며, 만족 불가능한 논리식은 "어떤 모습에서도 거짓인" 문장입니다. 이 비유에서 "모습"은 명제 변수 전체에 값을 주는 할당 하나이고, "그럴 수도 있다"는 정의의 "할당이 있다"에, "어떤 모습에서도"는 "모든 할당에서"에 해당합니다.

논리식의 집합이 만족가능하다는 것은 원소마다 만족가능하다는 것보다 강합니다. 한 할당이 모든 원소를 **함께** 만족해야 하기 때문입니다. 아래의 반례가 그 차이를 보여 줍니다.

## 성질의 증명

:::proof
아래에서 만족의 조건 (2)와 집합의 만족 (3), 할당이 있다는 것 (4)는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 번호이다.

**(1)** 만족의 조건 (2)의 (iii)에 의해 할당 $v$마다 $v \models A$인 것은 정확히 $v \not\models \neg A$일 때이다. 그래서 "모든 $v$에서 $v \models A$"는 "모든 $v$에서 $v \not\models \neg A$"와 같고, 둘째 문장도 같은 까닭으로 "모든 $v$에서 $v \not\models A$"가 "모든 $v$에서 $v \models \neg A$"와 같다.

**(2)** (4)에 의해 할당 $v_0$이 있다. $A$가 항진식이면 $v_0 \models A$이므로 $A$는 만족가능하다. 만족가능한 논리식은 정의에 의해 만족 불가능하지 않다.

**(3)** 만족의 조건 (2)의 (i)에 의해 모든 할당이 $\top$을 만족하고 어느 할당도 $\bot$을 만족하지 않는다. 할당 $v$에서 (2)의 (iii)에 의해 $v \models A$이거나 $v \models \neg A$이므로 (2)의 (v)에 의해 $v \models (A \lor \neg A)$이다. 같은 (iii)에 의해 $v \models A$와 $v \models \neg A$가 함께 성립하지 않으므로 (2)의 (iv)에 의해 $v \not\models (A \land \neg A)$이다.

**(4)** (i) 집합의 만족 (3)에 의해 할당 $v$마다 $v \models \{A\}$인 것은 정확히 $v \models A$일 때이다. (ii) (4)에 의해 할당이 있고, (3)에 의해 그 할당은 $\emptyset$을 만족한다. (iii) $v \models \Delta$이면 (3)에 의해 $v \models \Gamma$이다. 둘째 문장은 첫째 문장의 대우이다. (iv) $A \in \Gamma$이고 $A$가 만족 불가능하다고 하자. $v \models \Gamma$인 할당 $v$가 있다면 $v \models A$이어서 $A$가 만족가능하게 된다. 그래서 그런 $v$는 없다. $\bot$은 (3)에 의해 만족 불가능하다.

**(5)** $\Gamma \subseteq \Gamma \cup \Delta$이고 $\Delta \subseteq \Gamma \cup \Delta$이므로([[set-operations|합집합]]) (4)의 (iii)에 의해 둘 다 만족가능하다.
:::

## 예시와 반례

:::example[세 가지 경우의 논리식]
$G = ((p_1 \to p_2) \lor (p_2 \to p_1))$, $H = (p_1 \to (p_2 \land p_1))$라 합시다. $p_1$과 $p_2$의 값의 네 가지 짝마다 진릿값을 계산하면 다음과 같습니다.

| $p_1$ | $p_2$ | $G$ | $H$ |
|:---:|:---:|:---:|:---:|
| $T$ | $T$ | $T$ | $T$ |
| $T$ | $F$ | $T$ | $F$ |
| $F$ | $T$ | $T$ | $T$ |
| $F$ | $F$ | $T$ | $T$ |

[[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 명제 변수의 값으로 정해진다]]의 (1)에 의해 다른 명제 변수의 값은 진릿값을 바꾸지 않습니다. 그래서 $G$는 항진식이고, $H$는 만족가능하지만 항진식이 아닙니다. 또 $(p_3 \land \neg (p_3 \lor p_1))$은 만족 불가능합니다. 할당 $v$에서 $v \not\models p_3$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iv)에 의해 이 논리식을 만족하지 않고, $v \models p_3$이면 (2)의 (v)에 의해 $v \models (p_3 \lor p_1)$이어서 (iii)에 의해 $v \not\models \neg (p_3 \lor p_1)$이므로 역시 (iv)에 의해 만족하지 않기 때문입니다.
:::

:::counterexample[원소마다 만족가능하지만 만족 불가능한 집합]
$\Gamma = \{p_1, (p_1 \to p_2), \neg p_2\}$는 만족 불가능합니다. $v \models p_1$이고 $v \models (p_1 \to p_2)$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)에 의해 $v \models p_2$이므로 $v \not\models \neg p_2$이기 때문입니다. 그러나 원소 두 개로 된 부분집합은 모두 만족가능합니다. 같은 항목의 (4)로 값을 정한 할당을 쓰면, $p_1$, $p_2$에서 $T$인 할당은 $\{p_1, (p_1 \to p_2)\}$를, $p_1$에서 $T$이고 $p_2$에서 $F$인 할당은 $\{p_1, \neg p_2\}$를, $p_1$, $p_2$에서 $F$인 할당은 $\{(p_1 \to p_2), \neg p_2\}$를 만족합니다. 그래서 원소 하나하나도 만족가능합니다.
:::

## 확인 질문

:::check[$A$와 $\neg A$가 둘 다 만족가능한 논리식 $A$가 있는가?]
있습니다. $A = p_1$이면 $p_1$에서 $T$인 할당이 $p_1$을, $p_1$에서 $F$인 할당이 $\neg p_1$을 만족합니다. 그래서 (1)에 의해 $p_1$은 항진식도 아니고 만족 불가능하지도 않습니다.
:::

:::check[항진식만으로 된 집합 $\Gamma$는 만족가능한가?]
그렇습니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 할당 $v_0$이 있고, $\Gamma$의 원소는 모두 항진식이므로 $v_0$이 그 원소를 모두 만족하고, 그래서 $v_0 \models \Gamma$입니다. $\Gamma = \emptyset$이어도 마찬가지입니다.
:::

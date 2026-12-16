---
title: 논리적 귀결
title_en: Semantic Entailment
aliases: [논리적 귀결, 귀결, 의미론적 귀결, entailment, semantic consequence, "Γ ⊨ A"]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 논리식의 집합 Γ 를 만족하는 진릿값 할당이 모두 논리식 A 도 만족할 때 Γ ⊨ A 라 쓰고 A 를 Γ 의 논리적 귀결이라 한다. 항진식과의 관계, 가정, 단조성, 추이성, 연결사마다의 규칙, ⊥ 와 만족 불가능의 관계, 유한 집합에서 진리표로 하는 판정을 진술하고 증명한다.
requires: [truth-assignment, tautology-and-satisfiable-formula, tautology-is-decided-by-finitely-many-assignments, truth-value-depends-only-on-occurring-variables, subformula-and-occurring-variables, disjoint-union-count, finite-set, set-operations, subset]
sources:
  - ref: open-logic-project-text
    loc: "Semantic Notions 절(명제 논리), 정의의 (4), content/propositional-logic/syntax-and-semantics/semantic-notions.tex:15–32; 같은 절, Proposition semanticalfacts, content/propositional-logic/syntax-and-semantics/semantic-notions.tex:45–68"
    checked: original
    note: "출처의 정의 (4)(semantic-notions.tex:24–26)를 따랐다. 출처의 Proposition semanticalfacts(45–60행)의 (1)은 이 항목의 (2), (2)는 (6)의 (iv), (4) Monotonicity 는 (4), (5) Transitivity 는 (5)의 (i)이고, (3)(만족가능한 집합의 유한 부분집합)은 항진식과 만족가능한 논리식 항목의 (4)의 (iii)에 있다. 출처는 이 명제의 증명을 'Exercise' 로 남기고(62–64행) 증명을 연습문제로 둔다(66–68행). 출처의 1차 논리 장의 같은 이름의 절(content/first-order-logic/syntax-and-semantics/semantic-notions.tex)은 구조에 대해 단조성을 증명하고(92–102행), 연습문제로 'Γ ⊨ ⊥ iff Γ is unsatisfiable' 를 둔다(82–90행, 이 항목의 (7)). 같은 1차 논리 절의 명제(43–59행)는 문장이 타당한 것은 정확히 모든 Γ 에서 Γ ⊨ A 일 때라고 증명하는데, 이 항목의 (2)의 둘째 문장이 그 한 방향의 명제 논리판이다. 예시 '선언 하나를 지우는 귀결'은 출처의 자연연역 연습문제 'A ∨ B, ¬B ⊢ A'(Examples of Derivations 절, content/first-order-logic/natural-deduction/proving-things.tex:288)를 귀결로 옮긴 것과 같은 꼴이다. 반례 '조건문과 뒷부분에서 앞부분이 귀결되지 않는 예'의 가정은 출처의 The Material Conditional 절이 늘어놓는 귀결들(content/counterfactuals/introduction/material-conditional.tex:28–60)이 다루는 조건문과 그 뒷부분이다(40행의 B ⊨ A → B). 그 절의 'A, A → B ⊨ B'(48행)는 (6)의 (iv)에서 Γ = {A, A → B} 인 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
할당, $\overline{v}$, 할당이 논리식이나 논리식의 집합을 만족한다는 것($v \models A$, $v \models \Gamma$)은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, 항진식, 만족가능, 만족 불가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이다. 줄에서의 진릿값 $\overline{g}(A)$와 집합 $S_\Gamma$는 [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]의 것이다. 아래에서 $A$, $B$, $C$는 논리식이고 $\Gamma$, $\Delta$는 $\mathrm{Frm}$의 부분집합이다.

**논리적 귀결.** $v \models \Gamma$인 모든 할당 $v$에서 $v \models A$일 때 $\Gamma \models A$로 쓰고, $A$가 $\Gamma$의 **논리적 귀결**(semantic consequence)이라 하거나 $\Gamma$가 $A$를 **귀결한다**(entails)고 한다. 그렇지 않을 때 $\Gamma \not\models A$로 쓴다. $\Gamma \models A$는 "모든 할당 $v$에 대하여, $v \models \Gamma$이면 $v \models A$이다"라는 명제이다. 기호 $\models$는 할당의 만족에도 쓰지만, 왼쪽이 할당이면 그 뜻이고 왼쪽이 논리식의 집합이면 이 뜻이다.

다음이 성립한다.

1. (귀결이 아닌 것) $\Gamma \not\models A$인 것은 정확히 $v \models \Gamma$이고 $v \not\models A$인 할당 $v$가 있을 때이다.
2. (항진식) $\emptyset \models A$인 것은 정확히 $A$가 항진식일 때이다. $A$가 항진식이면 모든 $\Gamma$에서 $\Gamma \models A$이다.
3. (가정) $A \in \Gamma$이면 $\Gamma \models A$이다. 특히 $\{A\} \models A$이다.
4. (단조성) $\Gamma \subseteq \Delta$이고 $\Gamma \models A$이면 $\Delta \models A$이다. 특히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에서 $\Gamma_0 \models A$이면 $\Gamma \models A$이다.
5. (추이성)
   - (i) $\Gamma \models A$이고 $\Delta \cup \{A\} \models B$이면 $\Gamma \cup \Delta \models B$이다.
   - (ii) $\Delta$의 모든 원소 $B$에서 $\Gamma \models B$이고 $\Delta \models A$이면 $\Gamma \models A$이다.
6. (연결사)
   - (i) $\Gamma \models (A \land B)$인 것은 정확히 $\Gamma \models A$이고 $\Gamma \models B$일 때이다.
   - (ii) $\Gamma \models A$이면 $\Gamma \models (A \lor B)$이고 $\Gamma \models (B \lor A)$이다.
   - (iii) $\Gamma \models (A \lor B)$이고 $\Gamma \cup \{A\} \models C$이며 $\Gamma \cup \{B\} \models C$이면 $\Gamma \models C$이다.
   - (iv) $\Gamma \models A$이고 $\Gamma \models (A \to B)$이면 $\Gamma \models B$이다.
   - (v) $\Gamma \models A$이고 $\Gamma \models \neg A$이면 $\Gamma \models \bot$이다.
7. ($\bot$과 만족 불가능) 다음 셋은 서로 동치이다. (a) $\Gamma \models \bot$. (b) $\Gamma$는 만족 불가능하다. (c) 모든 논리식 $B$에서 $\Gamma \models B$이다.
8. (유한 집합의 판정) $\Gamma$가 유한집합이면 $S_\Gamma \cup \operatorname{PV}(A)$는 유한집합이다. $S$가 $S_\Gamma \cup \operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$인 집합이면, $\Gamma \models A$인 것은 정확히 다음이 성립할 때이다: 모든 $g \in \{T, F\}^S$에서, $\Gamma$의 모든 원소 $B$에서 $\overline{g}(B) = T$이면 $\overline{g}(A) = T$이다.
:::

:::english
Assignments, $\overline{v}$, and satisfaction of a formula or a set of formulas by an assignment ($v \models A$, $v \models \Gamma$) are as in "truth assignment and the truth value of a formula"; tautologies, satisfiable and unsatisfiable are as in "tautologies and satisfiable formulas". The truth value $\overline{g}(A)$ at a row and the set $S_\Gamma$ are as in "deciding by truth tables". Below, $A$, $B$, $C$ are formulas and $\Gamma$, $\Delta$ are subsets of $\mathrm{Frm}$.

**Semantic consequence.** If every assignment $v$ with $v \models \Gamma$ satisfies $A$, we write $\Gamma \models A$ and say that $A$ is a **semantic consequence** of $\Gamma$, or that $\Gamma$ **entails** $A$; otherwise we write $\Gamma \not\models A$. Thus $\Gamma \models A$ is the statement "for every assignment $v$, if $v \models \Gamma$ then $v \models A$". The symbol $\models$ is also used for satisfaction by an assignment; when the left side is an assignment it has that meaning, and when the left side is a set of formulas it has this meaning.

The following hold.

1. (Non-consequence) $\Gamma \not\models A$ exactly when some assignment $v$ has $v \models \Gamma$ and $v \not\models A$.
2. (Tautologies) $\emptyset \models A$ exactly when $A$ is a tautology. If $A$ is a tautology, then $\Gamma \models A$ for every $\Gamma$.
3. (Assumptions) If $A \in \Gamma$, then $\Gamma \models A$. In particular $\{A\} \models A$.
4. (Monotonicity) If $\Gamma \subseteq \Delta$ and $\Gamma \models A$, then $\Delta \models A$. In particular, if $\Gamma_0 \models A$ for some finite subset $\Gamma_0$ of $\Gamma$, then $\Gamma \models A$.
5. (Transitivity) (i) If $\Gamma \models A$ and $\Delta \cup \{A\} \models B$, then $\Gamma \cup \Delta \models B$. (ii) If $\Gamma \models B$ for every $B \in \Delta$ and $\Delta \models A$, then $\Gamma \models A$.
6. (Connectives) (i) $\Gamma \models (A \land B)$ exactly when $\Gamma \models A$ and $\Gamma \models B$. (ii) If $\Gamma \models A$, then $\Gamma \models (A \lor B)$ and $\Gamma \models (B \lor A)$. (iii) If $\Gamma \models (A \lor B)$, $\Gamma \cup \{A\} \models C$ and $\Gamma \cup \{B\} \models C$, then $\Gamma \models C$. (iv) If $\Gamma \models A$ and $\Gamma \models (A \to B)$, then $\Gamma \models B$. (v) If $\Gamma \models A$ and $\Gamma \models \neg A$, then $\Gamma \models \bot$.
7. ($\bot$ and unsatisfiability) The following are equivalent: (a) $\Gamma \models \bot$; (b) $\Gamma$ is unsatisfiable; (c) $\Gamma \models B$ for every formula $B$.
8. (Deciding finite sets) If $\Gamma$ is finite, then $S_\Gamma \cup \operatorname{PV}(A)$ is finite. If $S_\Gamma \cup \operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$, then $\Gamma \models A$ exactly when for every $g \in \{T, F\}^S$, if $\overline{g}(B) = T$ for every $B \in \Gamma$ then $\overline{g}(A) = T$.
:::

## 직관

$\Gamma \models A$는 "$\Gamma$의 논리식이 모두 참인 경우라면 어떤 경우든 $A$도 참이다"라는 뜻입니다. 여기서 "경우"는 할당 하나입니다. 수학의 증명에서 가정에서 결론으로 가는 것을, 진릿값만으로 따진 꼴입니다. 가정을 만족하는 할당 가운데 결론을 만족하지 않는 것이 하나라도 있으면 귀결이 아닙니다.

가정을 더하면 그 가정을 모두 만족하는 할당은 줄거나 그대로이므로 귀결은 늘거나 그대로입니다. 이것이 단조성 (4)입니다. 극단적으로 가정을 모두 만족하는 할당이 하나도 없으면 아무 논리식이나 귀결됩니다. 이것이 (7)이고, 증명 체계의 "모순에서는 무엇이든 나온다"에 해당합니다. 반대로 가정이 없으면($\Gamma = \emptyset$) 모든 할당이 가정을 만족하므로, 귀결되는 것은 항진식뿐입니다.

(3)–(7)과 다음 항목의 두 정리는 자연연역의 규칙들에 하나씩 대응하는 사실들입니다. 규칙으로 이끌어 낸 것이 늘 논리적 귀결이라는 건전성 정리는 이 사실들로 증명할 수 있습니다.

## 성질의 증명

:::proof
아래에서 만족의 조건과 집합의 만족은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2), (3)이고, 할당이 있다는 것과 값을 바꾼 할당은 같은 항목의 (4)이다.

**(1)** $\Gamma \models A$의 부정이다.

**(2)** 집합의 만족 (3)에 의해 모든 할당이 $\emptyset$을 만족하므로 $\emptyset \models A$는 "모든 할당 $v$에서 $v \models A$", 곧 $A$가 항진식이라는 것이다. $A$가 항진식이면 $v \models \Gamma$인 $v$도 $A$를 만족한다.

**(3)** $v \models \Gamma$이면 $\Gamma$의 원소 $A$에서 $v \models A$이다.

**(4)** $v \models \Delta$이면 집합의 만족 (3)에 의해 $v \models \Gamma$이고, $\Gamma \models A$이므로 $v \models A$이다. 둘째 문장은 첫째 문장의 $\Gamma$, $\Delta$ 자리에 $\Gamma_0$, $\Gamma$를 넣은 것이다.

**(5)** (i) $v \models \Gamma \cup \Delta$라 하자. 집합의 만족 (3)에 의해 $v \models \Gamma$이고 $v \models \Delta$이다. $\Gamma \models A$이므로 $v \models A$이고, 그래서 다시 (3)에 의해 $v \models \Delta \cup \{A\}$이다. $\Delta \cup \{A\} \models B$이므로 $v \models B$이다. (ii) $v \models \Gamma$이면 $\Delta$의 원소 $B$마다 $\Gamma \models B$이므로 $v \models B$이고, 그래서 $v \models \Delta$이다. $\Delta \models A$이므로 $v \models A$이다.

**(6)** $v \models \Gamma$인 할당 $v$를 잡는다. (i) 만족의 조건 (2)의 (iv)에 의해 $v \models (A \land B)$인 것은 정확히 $v \models A$이고 $v \models B$일 때이다. 그래서 $\Gamma \models (A \land B)$이면 $v \models A$, $v \models B$이고, 거꾸로 $\Gamma \models A$, $\Gamma \models B$이면 $v \models (A \land B)$이다. (ii) $v \models A$이므로 (2)의 (v)에 의해 $v \models (A \lor B)$, $v \models (B \lor A)$이다. (iii) $v \models (A \lor B)$이므로 (2)의 (v)에 의해 $v \models A$이거나 $v \models B$이다. $v \models A$이면 집합의 만족 (3)에 의해 $v \models \Gamma \cup \{A\}$이고 $\Gamma \cup \{A\} \models C$이므로 $v \models C$이다. $v \models B$일 때도 같다. (iv) $v \models A$이고 $v \models (A \to B)$이다. (2)의 (vi)에 의해 $v \not\models A$이거나 $v \models B$인데 앞의 것은 아니므로 $v \models B$이다. (v) $v \models A$이고 $v \models \neg A$인데, (2)의 (iii)에 의해 이 둘은 함께 성립하지 않는다. 그래서 $v \models \Gamma$인 할당 $v$는 없고, "$v \models \Gamma$이면 $v \models \bot$"은 모든 할당에서 참이다.

**(7)** (a)이면 (b): $v \models \Gamma$인 할당 $v$가 있다면 $v \models \bot$이어야 하는데, 만족의 조건 (2)의 (i)에 의해 $v \not\models \bot$이다. 그래서 그런 $v$가 없다. (b)이면 (c): $v \models \Gamma$인 할당이 없으므로 모든 $B$와 모든 할당 $v$에서 "$v \models \Gamma$이면 $v \models B$"가 참이다. (c)이면 (a): $B = \bot$으로 둔다.

**(8)** [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]의 (3)에 의해 $S_\Gamma$는 유한집합이고, [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 (5)에 의해 $\operatorname{PV}(A)$는 유한집합이므로, [[disjoint-union-count|합집합의 원소의 개수]]의 (3)에 의해 $S_\Gamma \cup \operatorname{PV}(A)$는 유한집합이다. 이제 $S_\Gamma \cup \operatorname{PV}(A) \subseteq S$라 하자. $\Gamma$의 원소 $B$마다 $\operatorname{PV}(B) \subseteq S_\Gamma \subseteq S$이고 $\operatorname{PV}(A) \subseteq S$이므로 $\overline{g}(B)$와 $\overline{g}(A)$가 정해진다. 또 $\overline{g}$의 정의에 의해, $v|_S = g$인 할당 $v$에서 $\overline{g}(B) = \overline{v}(B)$, $\overline{g}(A) = \overline{v}(A)$이다.

$\Gamma \models A$라 하고 $g \in \{T, F\}^S$가 $\Gamma$의 모든 원소 $B$에서 $\overline{g}(B) = T$라 하자. 값을 바꾼 할당으로 $v|_S = g$인 할당 $v$를 잡으면 모든 $B \in \Gamma$에서 $\overline{v}(B) = T$이므로 $v \models \Gamma$이고, 그래서 $v \models A$, 곧 $\overline{g}(A) = \overline{v}(A) = T$이다. 거꾸로 조건이 성립하고 $v \models \Gamma$라 하자. $g = v|_S$는 $\{T, F\}^S$의 원소이고, $v$ 자신이 $v|_S = g$인 할당이므로 모든 $B \in \Gamma$에서 $\overline{g}(B) = \overline{v}(B) = T$이다. 조건에 의해 $\overline{v}(A) = \overline{g}(A) = T$이다.
:::

## 예시와 반례

:::example[선언 하나를 지우는 귀결]
$\{(p_1 \lor p_2), \neg p_1\} \models p_2$입니다. $v \models (p_1 \lor p_2)$이고 $v \models \neg p_1$이면, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 $v \not\models p_1$이고 (2)의 (v)에 의해 $v \models p_2$입니다. (8)로 확인하면 $S = \{p_1, p_2\}$ 위의 네 줄 가운데 두 가정이 모두 $T$인 줄은 $p_1$이 $F$, $p_2$가 $T$인 한 줄뿐이고, 그 줄에서 $p_2$의 진릿값은 $T$입니다.
:::

:::counterexample[조건문과 뒷부분에서 앞부분이 귀결되지 않는 예]
$\{(p_1 \to p_2), p_2\} \not\models p_1$입니다. $p_1$에서 $F$, $p_2$에서 $T$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)로 있다)는 (2)의 (vi)에 의해 $(p_1 \to p_2)$를 만족하고 $p_2$를 만족하지만 $p_1$을 만족하지 않으므로, (1)에 의해 귀결이 아닙니다. (6)의 (iv)는 앞부분 $A$와 조건문에서 뒷부분 $B$를 얻는 것이고, 뒷부분과 조건문에서 앞부분을 얻는 것은 성립하지 않습니다.
:::

:::counterexample[$\Gamma \models A$도 $\Gamma \models \neg A$도 아닌 경우]
$\Gamma = \emptyset$, $A = p_1$이면 $p_1$에서 $F$인 할당이 $p_1$을 만족하지 않고 $p_1$에서 $T$인 할당이 $\neg p_1$을 만족하지 않으므로, $\emptyset \not\models p_1$이고 $\emptyset \not\models \neg p_1$입니다. 할당 하나에서는 $v \models A$와 $v \models \neg A$ 가운데 하나가 늘 성립하지만, 집합의 귀결에서는 둘 다 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\Gamma \models (A \lor B)$이면 $\Gamma \models A$이거나 $\Gamma \models B$인가?]
아닙니다. (2)와 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (3)에 의해 $\emptyset \models (p_1 \lor \neg p_1)$이지만, 위의 반례처럼 $\emptyset \not\models p_1$이고 $\emptyset \not\models \neg p_1$입니다. (6)의 (iii)처럼 두 경우를 나누어 따져야 합니다.
:::

:::check[$\Gamma = \{p_1, \neg p_1\}$일 때 $\Gamma \models p_7$인가?]
그렇습니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 $p_1$과 $\neg p_1$을 함께 만족하는 할당은 없으므로 $\Gamma$는 만족 불가능하고, (7)에 의해 $\Gamma$는 모든 논리식을 귀결합니다.
:::

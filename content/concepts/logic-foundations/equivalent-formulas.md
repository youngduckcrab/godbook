---
title: 논리식의 논리적 동치
title_en: Logically Equivalent Formulas
aliases: [논리적으로 동치인 논리식, 논리식의 동치, logically equivalent formulas, equivalent formulas]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 모든 진릿값 할당에서 진릿값이 같은 두 명제 논리식을 논리적으로 동치라 한다. 이것은 (A ↔ B) 가 항진식인 것, 서로를 귀결하는 것, 진리표의 모든 줄에서 값이 같은 것과 동치이고, 논리식 전체의 집합 위의 동치관계이며, 연결사와 귀결에서 서로 바꿔 쓸 수 있다. 수학의 언어의 명제의 논리적 동치와 같은 생각을 형식 논리식에 적용한 것이다.
requires: [truth-assignment, tautology-and-satisfiable-formula, tautology-is-decided-by-finitely-many-assignments, truth-value-depends-only-on-occurring-variables, semantic-entailment, propositional-formula, proposition, conditional-statement, subformula-and-occurring-variables, set-operations, cartesian-product, relation, equivalence-relation, logical-equivalence, de-morgan-laws-logic]
sources:
  - ref: open-logic-project-text
    loc: "The Material Conditional 절, content/counterfactuals/introduction/material-conditional.tex:28–60; Valuations and Satisfaction 절(명제 논리), content/propositional-logic/syntax-and-semantics/valuations-sat.tex:59–117"
    checked: original
    note: "출처의 명제 논리 장(content/propositional-logic/)에서 논리식의 논리적 동치의 정의를 찾지 못했다. 검색어는 'equivalen'(그 장에서는 syntax-and-semantics/formulas.tex:70 의 ↔ 의 이름 '(material) equivalence' 와 formation-sequences.tex:98 의 두 정의 방식이 같다는 문장만 나온다), 'logically equivalent', 'same truth value', 'interchang', 'substitution of' 이고, 그 장의 연습문제 열한 개(completeness.tex:51, preliminaries.tex:46, 54, 100, 114, semantic-notions.tex:34, 66, 79, 92, valuations-sat.tex:119, 193)도 모두 읽었다. 출처의 The Material Conditional 절은 'A → B and ¬A ∨ B are equivalent' 를 두 귀결 A → B ⊨ ¬A ∨ B, ¬A ∨ B ⊨ A → B 로 적고(34–37행), 조건문과 대우가 서로를 귀결한다는 것(57–60행)과 ¬(A → B) 와 A ∧ ¬B 가 서로를 귀결한다는 것(42–46행)도 적는다. 이 항목의 (1)의 (iii)이 이 꼴이고 (5)의 (ii)가 34–37행의 동치이다. 출처의 다치 논리 장(content/many-valued-logic/three-valued-logics/kleene.tex:43)은 조건문을 ¬A ∨ B 와 동치로 정의한다고 적는다('The conditional is defined as equivalent to ¬A ∨ B'). 1차 논리의 모형 이론 장(content/model-theory/basics/partial-iso.tex:124–128)은 'up to logical equivalence' 를 정의 없이 쓴다. (1)의 (iv)의 진리표는 출처가 연결사의 진리표(valuations-sat.tex:59–117)로 보이는 계산과 같다. (5)의 (ii)의 한 방향 (¬A ∨ B) → (A → B) 는 출처가 자연연역으로 도출하는 예(Examples of Derivations 절, content/first-order-logic/natural-deduction/proving-things.tex:53–176의 둘째 Example)이고, 다른 방향 A → B ⊢ ¬A ∨ B 는 같은 절의 연습문제(300행)이다. (5)의 (i)의 두 방향 A ⊢ ¬¬A, ⊢ ¬¬A → A 는 같은 절의 연습문제(273행, 301행)이다. (5)의 (iii), (iv)의 드모르간 꼴도 같은 절의 연습문제에 도출로 있다: ¬A ∨ ¬B ⊢ ¬(A ∧ B)(289행), ¬(A ∧ B) ⊢ ¬A ∨ ¬B(299행), ⊢ (¬A ∧ ¬B) → ¬(A ∨ B)(290행), ⊢ ¬(A ∨ B) → (¬A ∧ ¬B)(291행). 예시 '대우와 조건문'은 The Material Conditional 절이 조건문과 그 대우가 서로를 귀결한다고 적는 것(57–60행)과 같은 대상이다. (5)의 (vi)은 출처의 1차 논리 장에서 ¬A 를 A → ⊥ 의 줄임말로 두는 선택지(content/first-order-logic/syntax-and-semantics/terms-formulas.tex:137)와 같은 짝이고, 출처의 공리 체계의 공리 꼴 (A → ⊥) → ¬A(content/first-order-logic/axiomatic-deduction/axioms-rules-propositional.tex:31)가 그 한 방향이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
할당과 $\overline{v}$, 만족은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, 항진식과 만족가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이며, 줄에서의 진릿값 $\overline{g}(A)$는 [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]의 것이고, 논리적 귀결 $\Gamma \models A$는 [[semantic-entailment|논리적 귀결]]의 것이다. 아래에서 $A$, $A'$, $B$, $B'$, $C$는 논리식이고 $\Gamma$는 $\mathrm{Frm}$의 부분집합이며, $\ast$는 두 자리 연결사 $\land$, $\lor$, $\to$ 가운데 하나이다.

**논리적 동치.** 모든 할당 $v$에서 $\overline{v}(A) = \overline{v}(B)$일 때 $A$와 $B$가 **논리적으로 동치**(logically equivalent)라 한다. 이 관계에는 기호를 두지 않는다.

다음이 성립한다.

1. (같은 말들) 다음 넷은 서로 동치이다.
   - (i) $A$와 $B$가 논리적으로 동치이다.
   - (ii) $(A \leftrightarrow B)$가 항진식이다.
   - (iii) $\{A\} \models B$이고 $\{B\} \models A$이다.
   - (iv) $\operatorname{PV}(A) \cup \operatorname{PV}(B) \subseteq S \subseteq \mathrm{PVar}$인 집합 $S$가 있어, 모든 $g \in \{T, F\}^S$에서 $\overline{g}(A) = \overline{g}(B)$이다.

   또 (i)이 성립하면 $\operatorname{PV}(A) \cup \operatorname{PV}(B) \subseteq S \subseteq \mathrm{PVar}$인 모든 집합 $S$에서 (iv)의 등식이 모든 $g \in \{T, F\}^S$에서 성립한다.
2. (동치관계) $\mathrm{Frm} \times \mathrm{Frm}$의 부분집합 $\{(A, B) : A$와 $B$가 논리적으로 동치$\}$는 $\mathrm{Frm}$ 위의 [[equivalence-relation|동치관계]]이다.
3. (바꿔 쓰기) $A$와 $A'$이 논리적으로 동치이면, $A$가 항진식인 것은 정확히 $A'$이 항진식일 때이고, $A$가 만족가능한 것은 정확히 $A'$이 만족가능할 때이며, $\Gamma \models A$인 것은 정확히 $\Gamma \models A'$일 때이고, $\Gamma \cup \{A\} \models C$인 것은 정확히 $\Gamma \cup \{A'\} \models C$일 때이다.
4. (연결사와 함께) $A$와 $A'$이, $B$와 $B'$이 각각 논리적으로 동치이면 $\neg A$와 $\neg A'$이 논리적으로 동치이고 $(A \ast B)$와 $(A' \ast B')$이 논리적으로 동치이다.
5. (기본 동치) 다음 각 쌍의 두 논리식은 논리적으로 동치이다.
   - (i) $\neg \neg A$와 $A$
   - (ii) $(A \to B)$와 $(\neg A \lor B)$
   - (iii) $\neg (A \land B)$와 $(\neg A \lor \neg B)$
   - (iv) $\neg (A \lor B)$와 $(\neg A \land \neg B)$
   - (v) $(A \land B)$와 $(B \land A)$, 그리고 $(A \lor B)$와 $(B \lor A)$
   - (vi) $\neg A$와 $(A \to \bot)$
6. (수학의 언어의 논리적 동치와의 관계) [[logical-equivalence|논리적 동치]]는 [[proposition|명제]]를 연결사로 이어 만든 두 명제의 진릿값이 진리표의 모든 줄에서 일치한다는 것이고 $\equiv$로 쓴다. 이 항목의 정의는 같은 생각을 기호열인 논리식에 적용한 것이며, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 $N$, $M_\ast$의 표가 명제의 연결사의 진리표와 같으므로 (1)의 (iv)의 계산은 그 항목에서 진리표를 비교하는 계산과 같다. 논리식은 명제가 아니므로 이 항목은 두 관계를 잇는 정리를 두지 않고, 논리식에는 $\equiv$를 쓰지 않는다. (5)의 (iii), (iv)는 [[de-morgan-laws-logic|드모르간 법칙]]의 꼴이다.
:::

:::english
Assignments, $\overline{v}$ and satisfaction are as in "truth assignment and the truth value of a formula", tautologies and satisfiability as in "tautologies and satisfiable formulas", the truth value $\overline{g}(A)$ at a row as in "deciding by truth tables", and semantic consequence $\Gamma \models A$ as in "semantic entailment". Below, $A$, $A'$, $B$, $B'$, $C$ are formulas, $\Gamma$ is a subset of $\mathrm{Frm}$, and $\ast$ is one of $\land$, $\lor$, $\to$.

**Logical equivalence.** $A$ and $B$ are **logically equivalent** if $\overline{v}(A) = \overline{v}(B)$ for every assignment $v$. No symbol is used for this relation.

The following hold.

1. (Equivalent formulations) The following are equivalent: (i) $A$ and $B$ are logically equivalent; (ii) $(A \leftrightarrow B)$ is a tautology; (iii) $\{A\} \models B$ and $\{B\} \models A$; (iv) there is a set $S$ with $\operatorname{PV}(A) \cup \operatorname{PV}(B) \subseteq S \subseteq \mathrm{PVar}$ such that $\overline{g}(A) = \overline{g}(B)$ for every $g \in \{T, F\}^S$. Moreover, if (i) holds, the equality in (iv) holds for every such $S$ and every $g \in \{T, F\}^S$.
2. (Equivalence relation) The subset $\{(A, B) : A$ and $B$ are logically equivalent$\}$ of $\mathrm{Frm} \times \mathrm{Frm}$ is an equivalence relation on $\mathrm{Frm}$.
3. (Interchangeability) If $A$ and $A'$ are logically equivalent, then $A$ is a tautology exactly when $A'$ is, $A$ is satisfiable exactly when $A'$ is, $\Gamma \models A$ exactly when $\Gamma \models A'$, and $\Gamma \cup \{A\} \models C$ exactly when $\Gamma \cup \{A'\} \models C$.
4. (With connectives) If $A$, $A'$ are logically equivalent and $B$, $B'$ are logically equivalent, then $\neg A$, $\neg A'$ are logically equivalent and $(A \ast B)$, $(A' \ast B')$ are logically equivalent.
5. (Basic equivalences) In each of the following pairs the two formulas are logically equivalent: (i) $\neg\neg A$ and $A$; (ii) $(A \to B)$ and $(\neg A \lor B)$; (iii) $\neg(A \land B)$ and $(\neg A \lor \neg B)$; (iv) $\neg(A \lor B)$ and $(\neg A \land \neg B)$; (v) $(A \land B)$ and $(B \land A)$, and $(A \lor B)$ and $(B \lor A)$; (vi) $\neg A$ and $(A \to \bot)$.
6. (Relation to logical equivalence of statements) Logical equivalence in "the language of mathematics" says that two statements built from statements by connectives agree in every row of the truth table, written $\equiv$. The definition here applies the same idea to formulas, which are strings; since the tables of $N$ and $M_\ast$ are the truth tables of the connectives for statements, the computation in (1)(iv) is the same as comparing truth tables there. Formulas are not statements, so this entry states no theorem linking the two relations and does not use $\equiv$ for formulas. Items (iii) and (iv) of (5) have the form of De Morgan's laws.
:::

## 직관

두 논리식이 논리적으로 동치라는 것은 겉모양은 달라도 어떤 할당에서든 같은 진릿값을 갖는다는 것입니다. 진릿값만 보는 한 둘은 구별되지 않으므로, 항진식인지, 만족가능한지, 무엇을 귀결하는지에서 서로 바꿔 쓸 수 있습니다(3). 연결사로 더 큰 논리식을 만들 때도 바꿔 넣을 수 있습니다(4). 더 깊은 곳에 있는 부분을 바꿔 넣는 것은 다음 항목의 대입으로 다룹니다.

[[logical-equivalence|수학의 언어의 논리적 동치]]는 명제에 대한 같은 생각이었습니다. 거기서는 $P$, $Q$가 명제였고 진리표의 줄은 $P$, $Q$가 참인지 거짓인지의 경우였습니다. 여기서는 명제 변수가 그 자리에 오고, 줄은 [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]의 줄, 곧 명제 변수에 진릿값을 주는 함수입니다.

## 성질의 증명

:::proof
아래에서 만족의 조건과 할당이 있다는 것은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2), (4)이다. 진릿값은 $T$나 $F$이고 $T \ne F$이므로, 두 진릿값이 같다는 것은 "한쪽이 $T$인 것이 정확히 다른 쪽이 $T$일 때"와 같다. 그래서 $\overline{v}(A) = \overline{v}(B)$는 "$v \models A$인 것은 정확히 $v \models B$일 때"와 같다.

**(1)** (i)과 (ii): 만족의 조건 (2)의 (vii)에 의해 $v \models (A \leftrightarrow B)$인 것은 정확히 $\overline{v}(A) = \overline{v}(B)$일 때이다. 그래서 "모든 $v$에서 $\overline{v}(A) = \overline{v}(B)$"는 "모든 $v$에서 $v \models (A \leftrightarrow B)$"와 같다. (i)과 (iii): $\{A\} \models B$는 "모든 $v$에서 $v \models A$이면 $v \models B$"이고([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (3)에 의해 $v \models \{A\}$는 $v \models A$와 같다), $\{B\} \models A$는 그 반대 방향이다. 둘을 함께 쓰면 "모든 $v$에서 $v \models A$인 것은 정확히 $v \models B$일 때"이고, 이것은 (i)과 같다. (i)이면 (iv)와 마지막 문장: $\operatorname{PV}(A) \cup \operatorname{PV}(B) \subseteq S \subseteq \mathrm{PVar}$인 집합 $S$와 $g \in \{T, F\}^S$를 잡자. 할당이 있다는 것 (4)에 의해 $v|_S = g$인 할당 $v$가 있고, $\overline{g}$의 정의에 의해 $\overline{g}(A) = \overline{v}(A) = \overline{v}(B) = \overline{g}(B)$이다. $S = \operatorname{PV}(A) \cup \operatorname{PV}(B)$가 그런 집합이므로 (iv)가 성립한다. (iv)이면 (i): (iv)의 $S$와 할당 $v$를 잡고 $g = v|_S$로 두면 $v$ 자신이 $v|_S = g$인 할당이므로 $\overline{v}(A) = \overline{g}(A) = \overline{g}(B) = \overline{v}(B)$이다.

**(2)** 이 집합을 $R$이라 하면 [[cartesian-product|곱집합]] $\mathrm{Frm} \times \mathrm{Frm}$의 부분집합이므로 $\mathrm{Frm}$ 위의 [[relation|관계]]이다. 모든 $v$에서 $\overline{v}(A) = \overline{v}(A)$이므로 반사적이다. 모든 $v$에서 $\overline{v}(A) = \overline{v}(B)$이면 $\overline{v}(B) = \overline{v}(A)$이므로 대칭적이다. 모든 $v$에서 $\overline{v}(A) = \overline{v}(B)$이고 $\overline{v}(B) = \overline{v}(C)$이면 $\overline{v}(A) = \overline{v}(C)$이므로 추이적이다.

**(3)** 모든 할당 $v$에서 $v \models A$인 것은 정확히 $v \models A'$일 때이다. 그래서 "모든 $v$에서 $v \models A$"와 "모든 $v$에서 $v \models A'$"이 같고, "$v \models A$인 $v$가 있다"와 "$v \models A'$인 $v$가 있다"가 같으며, "$v \models \Gamma$인 모든 $v$에서 $v \models A$"와 "$v \models \Gamma$인 모든 $v$에서 $v \models A'$"이 같다. 마지막 문장은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (3)에 의해 $v \models \Gamma \cup \{A\}$인 것이 정확히 $v \models \Gamma \cup \{A'\}$일 때이므로 성립한다.

**(4)** 할당 $v$에서 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)에 의해
$$
\begin{aligned}
\overline{v}(\neg A) &= N\bigl(\overline{v}(A)\bigr) \\
&= N\bigl(\overline{v}(A')\bigr) = \overline{v}(\neg A'), \\
\overline{v}\bigl((A \ast B)\bigr) &= M_\ast\bigl(\overline{v}(A), \overline{v}(B)\bigr) \\
&= M_\ast\bigl(\overline{v}(A'), \overline{v}(B')\bigr) \\
&= \overline{v}\bigl((A' \ast B')\bigr)
\end{aligned}
$$
이다.

**(5)** 할당 $v$를 잡고 $a = \overline{v}(A)$, $b = \overline{v}(B)$라 하자. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)에 의해 각 줄의 두 논리식의 진릿값은 $a$, $b$와 $N$, $M_\ast$의 표로 정해진다. 각 쌍의 두 진릿값이 모든 $(a, b)$에서 같음을 보인다. (i) $N(N(T)) = N(F) = T$이고 $N(N(F)) = N(T) = F$이므로 $N(N(a)) = a$이다. (ii) $M_\to(a, b)$는 $(a, b) = (T, F)$일 때만 $F$이고, $M_\lor(N(a), b)$는 $N(a) = F$이고 $b = F$일 때, 곧 $(a, b) = (T, F)$일 때만 $F$이다. (iii) $N(M_\land(a, b))$는 $M_\land(a, b) = T$일 때, 곧 $a = b = T$일 때만 $F$이고, $M_\lor(N(a), N(b))$는 $N(a) = N(b) = F$일 때, 곧 $a = b = T$일 때만 $F$이다. (iv) $N(M_\lor(a, b))$는 $M_\lor(a, b) = F$일 때, 곧 $a = b = F$일 때만 $T$이고, $M_\land(N(a), N(b))$는 $N(a) = N(b) = T$일 때, 곧 $a = b = F$일 때만 $T$이다. (v) $M_\land$와 $M_\lor$의 표에서 $(T, F)$와 $(F, T)$ 줄의 값이 같으므로 $M_\land(a, b) = M_\land(b, a)$, $M_\lor(a, b) = M_\lor(b, a)$이다. (vi) $\overline{v}(\bot) = F$이므로 $(A \to \bot)$의 진릿값은 $M_\to(a, F)$이고, 이것은 $a = T$이면 $F$, $a = F$이면 $T$이어서 $N(a)$와 같다.
:::

## 예시와 반례

:::example[대우와 조건문]
$(p_1 \to p_2)$와 $(\neg p_2 \to \neg p_1)$은 논리적으로 동치입니다. (1)의 (iv)로 $S = \{p_1, p_2\}$ 위의 네 줄을 계산하면, 두 논리식 모두 $p_1$이 $T$, $p_2$가 $F$인 줄에서만 $F$이고 나머지 세 줄에서 $T$입니다. [[conditional-statement|조건문]]과 그 대우가 같은 진리표를 갖는 것과 같은 계산입니다.
:::

:::example[나오는 명제 변수가 다른 두 논리식]
$p_1$과 $(p_1 \land (p_2 \lor \neg p_2))$는 논리적으로 동치입니다. 할당 $v$에서 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (3)에 의해 $v \models (p_2 \lor \neg p_2)$이므로, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iv)에 의해 $v \models (p_1 \land (p_2 \lor \neg p_2))$인 것은 정확히 $v \models p_1$일 때입니다. 논리적으로 동치인 두 논리식에 나오는 명제 변수의 집합은 다를 수 있습니다.
:::

:::counterexample[한쪽 방향으로만 귀결하는 두 논리식]
$\{(p_1 \land p_2)\} \models p_1$이지만 $\{p_1\} \not\models (p_1 \land p_2)$입니다. $p_1$에서 $T$, $p_2$에서 $F$인 할당이 $p_1$을 만족하고 $(p_1 \land p_2)$를 만족하지 않기 때문입니다. 그래서 (1)의 (iii)에 의해 $(p_1 \land p_2)$와 $p_1$은 논리적으로 동치가 아닙니다. 논리적 동치는 두 방향의 귀결이 모두 있어야 합니다.
:::

## 확인 질문

:::check[항진식인 두 논리식은 논리적으로 동치인가?]
그렇습니다. 두 논리식 $A$, $B$가 항진식이면 모든 할당 $v$에서 $\overline{v}(A) = T = \overline{v}(B)$입니다. 같은 까닭으로 만족 불가능한 두 논리식도 논리적으로 동치입니다. 그러나 만족가능한 두 논리식은 동치가 아닐 수 있습니다. $p_1$과 $\neg p_1$이 그 예입니다.
:::

:::check[$(p_1 \to (p_2 \to p_3))$와 $((p_1 \land p_2) \to p_3)$은 논리적으로 동치인가?]
그렇습니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)을 두 번 쓰면, 할당 $v$가 $(p_1 \to (p_2 \to p_3))$을 만족하지 않는 것은 정확히 $v \models p_1$이고 $v \not\models (p_2 \to p_3)$일 때, 곧 $v \models p_1$, $v \models p_2$, $v \not\models p_3$일 때입니다. $((p_1 \land p_2) \to p_3)$을 만족하지 않는 것도 같은 (vi)과 (2)의 (iv)에 의해 정확히 그때입니다.
:::

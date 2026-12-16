---
title: 진릿값은 나오는 명제 변수의 값으로 정해진다
title_en: The Truth Value Depends Only on the Occurring Variables
aliases: [국소 결정성, 나오는 변수만 본다, local determination, coincidence lemma for propositional logic]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 두 진릿값 할당이 논리식에 나오는 명제 변수에서 같은 값을 가지면 그 논리식의 진릿값도 같다. 그래서 논리식의 진릿값은 나오는 유한 개의 명제 변수의 값만으로 정해지고, 명제 변수가 나오지 않는 논리식은 모든 할당에서 같은 진릿값을 갖는다.
requires: [truth-assignment, subformula-and-occurring-variables, propositional-formula, adding-or-removing-an-element, subset, set-operations]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Valuations and Satisfaction 절(명제 논리), Theorem Local Determination, content/propositional-logic/syntax-and-semantics/valuations-sat.tex:133–143"
    checked: original
    note: "출처의 Theorem Local Determination 이 (1)이다. 출처의 증명은 'By induction on A' 한 줄이고(141–143행), 정리의 가정은 'whenever p_n occurs in A' 로 적혀 있다(136–137행). 이 항목은 그 가정을 나오는 명제 변수의 집합 PV(A) 로 적고, PV(A) 의 재귀식으로 귀납의 각 경우를 썼다. (2)–(5)는 (1)에서 바로 따른다. 반례 '값이 같아도 나오는 변수에서 다를 수 있는 예'는 (1)의 역이 성립하지 않음을 보인다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
할당, $\overline{v}$, $\models$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, 논리식에 나오는 명제 변수의 집합 $\operatorname{PV}(A)$는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이다. 아래에서 $v$, $v_1$, $v_2$는 할당이고 $A$는 논리식이다.

1. (나오는 변수만 본다) 모든 $p \in \operatorname{PV}(A)$에서 $v_1(p) = v_2(p)$이면 $\overline{v_1}(A) = \overline{v_2}(A)$이다.
2. (만족) (1)의 가정 아래 $v_1 \models A$인 것은 정확히 $v_2 \models A$일 때이다.
3. (논리식의 집합) $\Gamma \subseteq \mathrm{Frm}$이고, $\Gamma$의 모든 원소 $B$와 모든 $p \in \operatorname{PV}(B)$에서 $v_1(p) = v_2(p)$이면, $v_1 \models \Gamma$인 것은 정확히 $v_2 \models \Gamma$일 때이다.
4. (명제 변수가 나오지 않는 논리식) $\operatorname{PV}(A) = \emptyset$이면 모든 할당 $v_1$, $v_2$에서 $\overline{v_1}(A) = \overline{v_2}(A)$이다. 그래서 그런 $A$는 모든 할당이 만족하거나, 어느 할당도 만족하지 않는다.
5. (일부 변수의 값으로 정해지는 값) $S$가 $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$인 집합이고 $g : S \to \{T, F\}$가 함수이면, $v|_S = g$인 할당 $v$가 있고, $v|_S = g$인 할당 $v$ 모두에서 $\overline{v}(A)$는 같은 값이다.
:::

:::english
Assignments, $\overline{v}$ and $\models$ are as in "truth assignment and the truth value of a formula", and the set $\operatorname{PV}(A)$ of propositional variables occurring in $A$ is as in "subformulas and occurring propositional variables". Below, $v$, $v_1$, $v_2$ are assignments and $A$ is a formula.

1. (Only the occurring variables matter) If $v_1(p) = v_2(p)$ for every $p \in \operatorname{PV}(A)$, then $\overline{v_1}(A) = \overline{v_2}(A)$.
2. (Satisfaction) Under the hypothesis of (1), $v_1 \models A$ exactly when $v_2 \models A$.
3. (Sets of formulas) If $\Gamma \subseteq \mathrm{Frm}$ and $v_1(p) = v_2(p)$ for every $B \in \Gamma$ and every $p \in \operatorname{PV}(B)$, then $v_1 \models \Gamma$ exactly when $v_2 \models \Gamma$.
4. (Formulas with no variables) If $\operatorname{PV}(A) = \emptyset$, then $\overline{v_1}(A) = \overline{v_2}(A)$ for all assignments $v_1$, $v_2$. Hence such an $A$ is satisfied by every assignment or by none.
5. (Values fixed by some variables) If $S$ is a set with $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$ and $g : S \to \{T, F\}$ is a function, then there is an assignment $v$ with $v|_S = g$, and $\overline{v}(A)$ is the same for all assignments $v$ with $v|_S = g$.
:::

## 직관

할당은 명제 변수 전체, 곧 무한히 많은 명제 변수에 값을 줍니다. 그러나 논리식 하나를 계산할 때 실제로 들여다보는 것은 그 논리식에 적힌 명제 변수뿐입니다. 진릿값은 안쪽부터 계산되고, 맨 안쪽의 원자 논리식 가운데 할당의 값을 읽는 것은 나오는 명제 변수뿐이기 때문입니다($\bot$의 값은 늘 $F$입니다).

회로의 비유로 말하면, 회로도에 그려지지 않은 스위치를 아무리 바꿔도 불이 켜지는지는 달라지지 않습니다. [[subformula-and-occurring-variables|나오는 명제 변수]]의 집합은 유한하므로, 논리식의 진릿값은 유한 개의 값만으로 정해집니다. 진리표로 진릿값을 살펴볼 수 있는 까닭이 이것입니다.

## 증명

:::idea
논리식에 대한 귀납법을 쓴다. $\operatorname{PV}$의 재귀식에 의해 부정이나 두 자리 연결사로 만든 논리식에 나오는 명제 변수는 재료에 나오는 명제 변수를 모은 것이다.
:::

:::hint
귀납으로 보일 성질에 "모든 할당 $v_1$, $v_2$에 대하여"를 넣는다. 그래야 재료에 귀납 가정을 쓸 때 같은 두 할당에 쓸 수 있다.
:::

:::hint
$(A \ast B)$에서는 $\operatorname{PV}(A) \subseteq \operatorname{PV}((A \ast B))$와 $\operatorname{PV}(B) \subseteq \operatorname{PV}((A \ast B))$를 쓴다.
:::

:::proof
**(1)** 기호열 $A$에 관한 성질 $P(A)$를 "$A$는 논리식이고, $\operatorname{PV}(A)$의 모든 원소에서 같은 값을 갖는 모든 할당 $v_1$, $v_2$에 대하여 $\overline{v_1}(A) = \overline{v_2}(A)$이다"로 두고 [[propositional-formula|명제 논리식]]의 (2)의 귀납법을 쓴다. 아래에서 (1)의 재귀식은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)이고, $\operatorname{PV}$의 등식은 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 $\operatorname{PV}$의 정의이다.

(a) 원자 논리식. 재귀식에 의해 $\overline{v_1}(\bot) = F = \overline{v_2}(\bot)$이다. $\operatorname{PV}(p_n) = \{p_n\}$이므로 가정에 의해 $v_1(p_n) = v_2(p_n)$이고, 재귀식에 의해 $\overline{v_1}(p_n) = v_1(p_n) = v_2(p_n) = \overline{v_2}(p_n)$이다.

(b) $A$가 $P$를 가지고 $v_1$, $v_2$가 $\operatorname{PV}(\neg A)$의 모든 원소에서 같다고 하자. $\operatorname{PV}(\neg A) = \operatorname{PV}(A)$이므로 귀납 가정에 의해 $\overline{v_1}(A) = \overline{v_2}(A)$이고, 재귀식에 의해 $\overline{v_1}(\neg A) = N(\overline{v_1}(A)) = N(\overline{v_2}(A)) = \overline{v_2}(\neg A)$이다.

(c) $A$, $B$가 $P$를 가지고 $v_1$, $v_2$가 $\operatorname{PV}((A \ast B))$의 모든 원소에서 같다고 하자. $\operatorname{PV}((A \ast B)) = \operatorname{PV}(A) \cup \operatorname{PV}(B)$이므로 [[set-operations|합집합]]의 정의에 의해 $\operatorname{PV}(A)$와 $\operatorname{PV}(B)$는 그 부분집합이고, $v_1$, $v_2$는 두 집합의 모든 원소에서 같다. 귀납 가정에 의해 $\overline{v_1}(A) = \overline{v_2}(A)$, $\overline{v_1}(B) = \overline{v_2}(B)$이고, 재귀식에 의해
$$
\begin{aligned}
\overline{v_1}\bigl((A \ast B)\bigr) &= M_\ast\bigl(\overline{v_1}(A), \overline{v_1}(B)\bigr) \\
&= M_\ast\bigl(\overline{v_2}(A), \overline{v_2}(B)\bigr) \\
&= \overline{v_2}\bigl((A \ast B)\bigr)
\end{aligned}
$$
이다.

그래서 모든 논리식이 $P$를 가진다.

**(2)** $v_1 \models A$는 $\overline{v_1}(A) = T$라는 뜻이고 (1)에 의해 $\overline{v_1}(A) = \overline{v_2}(A)$이다.

**(3)** $v_1 \models \Gamma$라 하고 $B \in \Gamma$를 잡자. 가정에 의해 $v_1$, $v_2$는 $\operatorname{PV}(B)$의 모든 원소에서 같으므로 (2)에 의해 $v_1 \models B$에서 $v_2 \models B$가 나온다. 그래서 $v_2 \models \Gamma$이다. $v_1$과 $v_2$를 바꾸어 같은 논증을 하면 역도 성립한다.

**(4)** $\operatorname{PV}(A)$에 원소가 없으므로 (1)의 가정은 어떤 $v_1$, $v_2$에서도 성립한다. 그래서 $\overline{v_1}(A) = \overline{v_2}(A)$이다. 한 할당 $v_0$을 잡으면([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 할당이 있다) $\overline{v_0}(A) = T$일 때 모든 할당이 $A$를 만족하고, $\overline{v_0}(A) = F$일 때 어느 할당도 $A$를 만족하지 않는다.

**(5)** 할당 $v$가 있다는 것은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)이다. $v_1|_S = g = v_2|_S$이면 [[adding-or-removing-an-element|제한]]의 정의에 의해 모든 $p \in S$에서 $v_1(p) = g(p) = v_2(p)$이다. $\operatorname{PV}(A) \subseteq S$이므로 $v_1$, $v_2$는 $\operatorname{PV}(A)$의 모든 원소에서 같고, (1)에 의해 $\overline{v_1}(A) = \overline{v_2}(A)$이다.
:::

## 예시와 반례

:::example[나오지 않는 변수에서만 다른 두 할당]
$A = (p_1 \land \neg p_3)$이면 $\operatorname{PV}(A) = \{p_1, p_3\}$입니다. 할당 $v_1$은 $p_1$, $p_2$에서 $T$, $p_3$에서 $F$, 그 밖의 명제 변수에서 $T$이고, 할당 $v_2$는 $p_1$에서 $T$, $p_2$와 $p_3$에서 $F$, 그 밖의 명제 변수에서 $F$라 합시다. 두 할당은 $p_2$를 비롯해 무한히 많은 명제 변수에서 다르지만 $p_1$, $p_3$에서는 같으므로 (1)에 의해 진릿값이 같습니다. 실제로 둘 다 $M_\land(T, N(F)) = M_\land(T, T) = T$입니다.
:::

:::example[명제 변수가 없는 논리식]
$B = \neg (\bot \to \bot)$이면 $\operatorname{PV}(B) = \emptyset$입니다. 어떤 할당에서든 $\overline{v}((\bot \to \bot)) = M_\to(F, F) = T$이고 $\overline{v}(B) = N(T) = F$입니다. 그래서 (4)대로 어느 할당도 $B$를 만족하지 않습니다.
:::

:::counterexample[값이 같아도 나오는 변수에서 다를 수 있는 예]
(1)의 역, 곧 "$\overline{v_1}(A) = \overline{v_2}(A)$이면 $v_1$, $v_2$는 $\operatorname{PV}(A)$에서 같다"는 성립하지 않습니다. $A = (p_1 \lor p_2)$이고 $v_1(p_1) = T$, $v_1(p_2) = F$, $v_2(p_1) = F$, $v_2(p_2) = T$이면 두 할당은 나오는 명제 변수 두 개에서 모두 다르지만 $\overline{v_1}(A) = M_\lor(T, F) = T$, $\overline{v_2}(A) = M_\lor(F, T) = T$입니다.
:::

## 확인 질문

:::check[논리식 $((p_1 \to p_2) \lor p_5)$의 진릿값을 정하려면 할당의 어느 값을 알면 되는가?]
$p_1$, $p_2$, $p_5$에서의 값입니다. $\operatorname{PV}$의 재귀식으로 계산하면 나오는 명제 변수의 집합이 $\{p_1, p_2\} \cup \{p_5\} = \{p_1, p_2, p_5\}$이고, (1)에 의해 이 세 값이 같은 할당들은 진릿값이 같습니다.
:::

:::check[두 할당이 무한히 많은 명제 변수에서 다르면서 어떤 논리식의 진릿값은 같을 수 있는가?]
있습니다. 모든 명제 변수에서 값이 $T$인 할당과, $p_1$에서만 $T$이고 나머지에서 $F$인 할당은 $p_1$이 아닌 모든 명제 변수에서 다르지만, $\operatorname{PV}(p_1) = \{p_1\}$에서는 같으므로 (1)에 의해 $p_1$의 진릿값이 둘 다 $T$입니다.
:::

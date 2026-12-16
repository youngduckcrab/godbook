---
title: 진리표로 하는 판정
title_en: Deciding Tautologies by Truth Tables
aliases: [진리표, 진리표 판정, 유한 개의 할당으로 판정하기, truth table, truth-table method, decidability of propositional logic]
kind: proposition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 논리식에 나오는 명제 변수를 모두 담는 유한집합 S 를 잡으면, 논리식이 항진식인지, 만족가능한지는 S 에서 {T, F} 로의 함수 2^|S| 개에서의 진릿값, 곧 진리표만 보면 정해진다. 논리식의 유한집합이 만족가능한지도 같은 방법으로 정해진다.
requires: [truth-assignment, truth-value-depends-only-on-occurring-variables, tautology-and-satisfiable-formula, subformula-and-occurring-variables, number-of-functions, adding-or-removing-an-element, finite-set, disjoint-union-count, number-of-elements-is-unique, mathematical-induction, set-operations, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Valuations and Satisfaction 절(명제 논리), 진리표의 설명 문단, content/propositional-logic/syntax-and-semantics/valuations-sat.tex:59–117; Filtrations 장 Introduction 절(정규 양상 논리), 첫 문단, content/normal-modal-logic/filtrations/introduction.tex:13–17"
    checked: original
    note: "출처의 명제 논리 장은 연결사마다 진리표를 보이고(valuations-sat.tex:59–117) 진리표를 그리는 연습문제를 둔다(119–131행). 출처는 양상 논리 장의 설명 문단(normal-modal-logic/filtrations/introduction.tex:13–17)에서, 명제 논리는 결정 가능하며 진리표를 만들어 논리식이 항진식인지 시험할 수 있고 논리식 하나의 진리표는 유한하다고 적는다. 이 항목은 그 판정을 (2), (3)으로 진술하고 증명했다. 진리표의 줄의 수 2^|S| 은 사이트의 함수의 개수 항목으로 셌다. (3)에서 유한 개의 논리식에 나오는 명제 변수를 모은 집합이 유한하다는 것은 원소의 개수에 대한 귀납으로 보였다. 예시 '세 명제 변수의 진리표'의 항진식은 출처가 적는 귀결 A → B, B → C ⊨ A → C(The Material Conditional 절, content/counterfactuals/introduction/material-conditional.tex:56)를 논리곱과 조건문으로 한 논리식에 담은 것이다. 예시 '더 큰 집합 위의 진리표'의 (p_1 ∨ ¬p_1) 은 출처가 자연연역으로 도출하는 A ∨ ¬A(Examples of Derivations 절, content/first-order-logic/natural-deduction/proving-things.tex:178–265)의 꼴이다. 확인 질문 '$\\Gamma = \\{(p_1 \\lor p_2), \\neg p_1, \\neg p_2\\}$는 만족가능한가?'의 집합은 출처가 증명론 쪽에서 모순인 집합으로 보이는 A ∨ B, ¬A, ¬B(Derivability and the Propositional Connectives 절, Proposition provability-lor (1), content/first-order-logic/natural-deduction/provability-propositional.tex:57–62)의 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
할당, $\overline{v}$, $\models$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, 항진식, 만족가능, 만족 불가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이며, $\operatorname{PV}(A)$는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이다. $B^A$와 원소의 개수 $|A|$는 [[number-of-functions|함수의 개수]], [[number-of-elements-is-unique]]의 것이다.

**줄에서의 진릿값.** $A$가 논리식이고 $S$가 $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$인 집합이며 $g \in \{T, F\}^S$라 하자. [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 명제 변수의 값으로 정해진다]]의 (5)에 의해 $v|_S = g$인 할당 $v$가 있고 그런 $v$ 모두에서 $\overline{v}(A)$가 같다. 이 값을 $g$에서 $A$의 **진릿값**이라 하고 $\overline{g}(A)$로 쓴다. $S = \mathrm{PVar}$이면 $g$는 할당이고 $\overline{g}(A)$는 할당 $g$에서의 진릿값과 같다. $g$에 $\overline{g}(A)$를 대응시키는 함수 $\{T, F\}^S \to \{T, F\}$를 $S$ 위의 $A$의 **진리표**(truth table)라 하고, $\{T, F\}^S$의 원소를 그 진리표의 **줄**이라 한다.

다음이 성립한다. 아래에서 $A$는 논리식이고 $S$는 $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$인 집합이다.

1. (줄의 개수) $S$가 유한집합이면 $\{T, F\}^S$는 유한집합이고 원소를 $2^{|S|}$개 갖는다. $\operatorname{PV}(A)$는 유한집합이므로 $\operatorname{PV}(A)$ 위의 $A$의 진리표는 줄이 $2^{|\operatorname{PV}(A)|}$개이다.
2. (논리식 하나의 판정)
   - (i) $A$가 항진식인 것은 정확히 모든 $g \in \{T, F\}^S$에서 $\overline{g}(A) = T$일 때이다.
   - (ii) $A$가 만족가능한 것은 정확히 $\overline{g}(A) = T$인 $g \in \{T, F\}^S$가 있을 때이다.
   - (iii) $A$가 만족 불가능한 것은 정확히 모든 $g \in \{T, F\}^S$에서 $\overline{g}(A) = F$일 때이다.
3. (논리식의 유한집합) $\Gamma$가 $\mathrm{Frm}$의 유한 부분집합이면, $\Gamma$의 어떤 원소 $B$에서 $p \in \operatorname{PV}(B)$인 명제 변수 $p$ 전체의 집합 $S_\Gamma$는 유한집합이다. $S$가 $S_\Gamma \subseteq S \subseteq \mathrm{PVar}$인 집합이면, $\Gamma$가 만족가능한 것은 정확히 $\Gamma$의 모든 원소 $B$에서 $\overline{g}(B) = T$인 $g \in \{T, F\}^S$가 있을 때이다.

$S$가 유한집합이면 (2), (3)의 조건은 $2^{|S|}$개의 줄에서 진릿값을 계산해 확인할 수 있다. 이것을 **진리표로 하는 판정**이라 한다.
:::

:::english
Assignments, $\overline{v}$ and $\models$ are as in "truth assignment and the truth value of a formula"; tautology, satisfiable and unsatisfiable are as in "tautologies and satisfiable formulas"; $\operatorname{PV}(A)$ is as in "subformulas and occurring propositional variables". $B^A$ and the number of elements $|A|$ are as in "number of functions" and "the number of elements is unique".

**Truth value at a row.** Let $A$ be a formula, $S$ a set with $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$, and $g \in \{T, F\}^S$. By (5) of "the truth value depends only on the occurring variables" there is an assignment $v$ with $v|_S = g$, and $\overline{v}(A)$ is the same for all such $v$. This value is the **truth value** of $A$ at $g$, written $\overline{g}(A)$. If $S = \mathrm{PVar}$, then $g$ is an assignment and $\overline{g}(A)$ is its truth value as an assignment. The function $\{T, F\}^S \to \{T, F\}$ sending $g$ to $\overline{g}(A)$ is the **truth table** of $A$ over $S$, and the elements of $\{T, F\}^S$ are its **rows**.

The following hold, where $A$ is a formula and $S$ is a set with $\operatorname{PV}(A) \subseteq S \subseteq \mathrm{PVar}$.

1. (Number of rows) If $S$ is finite, then $\{T, F\}^S$ is finite with $2^{|S|}$ elements. Since $\operatorname{PV}(A)$ is finite, the truth table of $A$ over $\operatorname{PV}(A)$ has $2^{|\operatorname{PV}(A)|}$ rows.
2. (Deciding one formula)
   - (i) $A$ is a tautology exactly when $\overline{g}(A) = T$ for every $g \in \{T, F\}^S$.
   - (ii) $A$ is satisfiable exactly when $\overline{g}(A) = T$ for some $g \in \{T, F\}^S$.
   - (iii) $A$ is unsatisfiable exactly when $\overline{g}(A) = F$ for every $g \in \{T, F\}^S$.
3. (Finite sets of formulas) If $\Gamma$ is a finite subset of $\mathrm{Frm}$, then the set $S_\Gamma$ of propositional variables $p$ with $p \in \operatorname{PV}(B)$ for some $B \in \Gamma$ is finite. If $S$ is a set with $S_\Gamma \subseteq S \subseteq \mathrm{PVar}$, then $\Gamma$ is satisfiable exactly when there is $g \in \{T, F\}^S$ with $\overline{g}(B) = T$ for every $B \in \Gamma$.

If $S$ is finite, the conditions in (2) and (3) can be checked by computing truth values at $2^{|S|}$ rows. This is called **deciding by truth tables**.
:::

## 직관

할당은 무한히 많은 명제 변수에 값을 주므로 할당 전체를 하나씩 살펴볼 수는 없습니다. 그러나 논리식의 진릿값은 나오는 명제 변수의 값으로만 정해지므로, 그 유한 개의 명제 변수에 값을 주는 방법만 모두 살피면 됩니다. 명제 변수가 $n$개이면 그 방법은 $2^n$가지이고, 이것이 진리표의 줄입니다.

열쇠 꾸러미에 비유하면, 자물쇠 하나를 여는 데 필요한 열쇠는 그 자물쇠에 맞는 몇 개뿐이어서 창고의 열쇠를 모두 시험할 필요가 없습니다. 자물쇠에 맞는 열쇠가 "나오는 명제 변수"이고, 그 열쇠들의 꽂는 방법 전체가 $\{T, F\}^{\operatorname{PV}(A)}$입니다.

## 증명

:::idea
할당 $v$를 $S$로 제한하면 줄 하나가 되고, 거꾸로 줄 하나는 할당으로 넓힐 수 있다. 진릿값은 이 대응에서 바뀌지 않는다.
:::

:::hint
(2)의 (i)에서 "모든 줄에서 $T$이면 항진식"을 보일 때는 할당 $v$를 잡고 $g = v|_S$로 둔다.
:::

:::hint
(3)의 $S_\Gamma$가 유한하다는 것은 $\Gamma$의 원소의 개수에 대한 귀납법으로 보인다. 원소를 하나 빼면 $S_\Gamma$는 작은 집합의 것과 $\operatorname{PV}$ 하나의 합집합이다.
:::

:::proof
아래에서 할당이 있다는 것과 값을 바꾼 할당은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)이다. 먼저 다음을 본다.

(가) 할당 $v$에 대하여 $g = v|_S$는 [[adding-or-removing-an-element|제한]]의 정의에 의해 $S$에서 $\{T, F\}$로의 함수, 곧 $\{T, F\}^S$의 원소이고, $\operatorname{PV}(A) \subseteq S$이면 $\overline{g}(A) = \overline{v}(A)$이다. $v$ 자신이 $v|_S = g$인 할당이므로 $\overline{g}(A)$의 정의에서 그 값이 $\overline{v}(A)$이기 때문이다.

**정의가 맞는 것.** $S = \mathrm{PVar}$이면 $v|_{\mathrm{PVar}} = g$인 할당은 $v = g$ 하나뿐이므로 $\overline{g}(A)$는 할당 $g$에서의 진릿값이다.

**(1)** [[number-of-functions|함수의 개수]]의 (3)에 의해 $\{T, F\}^S$는 유한집합이고 원소를 $|\{T, F\}|^{|S|}$개 갖는다. $T \ne F$이므로 $\{T, F\}$는 원소를 $2$개 갖는다. [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 (5)에 의해 $\operatorname{PV}(A)$는 유한집합이다.

**(2)** (i) $A$가 항진식이고 $g \in \{T, F\}^S$라 하자. $v|_S = g$인 할당 $v$를 잡으면 $v \models A$이므로 $\overline{g}(A) = \overline{v}(A) = T$이다. 거꾸로 모든 줄에서 $\overline{g}(A) = T$이고 $v$가 할당이면, (가)에 의해 $\overline{v}(A) = \overline{v|_S}(A) = T$이다. 그래서 $A$는 항진식이다. (ii) $v \models A$인 할당 $v$가 있으면 (가)에 의해 줄 $v|_S$에서 진릿값이 $T$이다. 거꾸로 $\overline{g}(A) = T$인 줄 $g$가 있으면 $v|_S = g$인 할당 $v$에서 $\overline{v}(A) = \overline{g}(A) = T$이다. (iii) 만족 불가능은 만족가능하지 않다는 것이므로 (ii)의 부정이다. 진릿값은 $T$나 $F$이므로 "$\overline{g}(A) = T$인 줄이 없다"는 "모든 줄에서 $\overline{g}(A) = F$"와 같다.

**(3)** $S_\Gamma$는 $\mathrm{PVar}$의 부분집합이다. 정수 $n \ge 0$에 대하여 "원소를 $n$개 갖는 $\mathrm{Frm}$의 부분집합 $\Gamma$마다 $S_\Gamma$가 유한집합이다"를 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 [[finite-set|유한집합]]의 정의에 의해 $\Gamma = \emptyset$이고 $S_\Gamma = \emptyset$이다. $\Gamma$가 원소를 $n + 1$개 갖고 $B \in \Gamma$이면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\Gamma' = \Gamma - \{B\}$는 원소를 $n$개 갖는다. $\Gamma = \Gamma' \cup \{B\}$이므로 $p \in S_\Gamma$인 것은 정확히 $p \in S_{\Gamma'}$이거나 $p \in \operatorname{PV}(B)$일 때이고, $S_\Gamma = S_{\Gamma'} \cup \operatorname{PV}(B)$이다. 귀납 가정에 의해 $S_{\Gamma'}$이, (1)의 증명에서 본 것처럼 $\operatorname{PV}(B)$가 유한집합이므로 [[disjoint-union-count|합집합의 원소의 개수]]의 (3)에 의해 $S_\Gamma$는 유한집합이다.

이제 $S_\Gamma \subseteq S$라 하자. $\Gamma$의 원소 $B$마다 $\operatorname{PV}(B) \subseteq S_\Gamma \subseteq S$이므로 $\overline{g}(B)$가 정해진다. $v \models \Gamma$인 할당 $v$가 있으면 $g = v|_S$에서 (가)에 의해 모든 $B \in \Gamma$에서 $\overline{g}(B) = \overline{v}(B) = T$이다. 거꾸로 그런 $g$가 있으면 $v|_S = g$인 할당 $v$에서 모든 $B \in \Gamma$에 대해 $\overline{v}(B) = \overline{g}(B) = T$이므로 $v \models \Gamma$이다.
:::

## 예시와 반례

:::example[세 명제 변수의 진리표]
$C = ((p_1 \to p_2) \land (p_2 \to p_3))$, $D = (C \to (p_1 \to p_3))$라 하면 $\operatorname{PV}(D) = \{p_1, p_2, p_3\}$이고 진리표의 줄은 $2^3 = 8$개입니다.

| $p_1$ | $p_2$ | $p_3$ | $C$ | $(p_1 \to p_3)$ | $D$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $T$ | $T$ | $T$ | $T$ | $T$ | $T$ |
| $T$ | $T$ | $F$ | $F$ | $F$ | $T$ |
| $T$ | $F$ | $T$ | $F$ | $T$ | $T$ |
| $T$ | $F$ | $F$ | $F$ | $F$ | $T$ |
| $F$ | $T$ | $T$ | $T$ | $T$ | $T$ |
| $F$ | $T$ | $F$ | $F$ | $T$ | $T$ |
| $F$ | $F$ | $T$ | $T$ | $T$ | $T$ |
| $F$ | $F$ | $F$ | $T$ | $T$ | $T$ |

모든 줄에서 $D$의 진릿값이 $T$이므로 (2)의 (i)에 의해 $D$는 항진식입니다.
:::

:::example[더 큰 집합 위의 진리표]
$A = (p_1 \lor \neg p_1)$이면 $\operatorname{PV}(A) = \{p_1\}$이고 진리표의 줄은 $2$개입니다. $S = \{p_1, p_2\}$ 위에서 보면 줄은 $4$개가 되지만, $p_2$의 값이 다른 두 줄마다 $A$의 진릿값이 같으므로 판정은 같습니다. (2)가 $\operatorname{PV}(A) \subseteq S$인 모든 $S$에서 성립한다는 것이 이것입니다.
:::

:::counterexample[한 줄에서만 F 인 논리식]
$E = ((p_1 \lor p_2) \lor p_3)$의 진리표는 $8$개의 줄 가운데 $p_1$, $p_2$, $p_3$이 모두 $F$인 한 줄에서만 $F$이고 나머지 $7$개의 줄에서 $T$입니다. 그래서 $E$는 항진식이 아닙니다. 줄을 일부만 계산해서는 항진식이라고 판정할 수 없고, (2)의 (i)대로 모든 줄을 보아야 합니다.
:::

## 확인 질문

:::check[명제 변수가 나오지 않는 논리식의 진리표는 줄이 몇 개인가?]
$1$개입니다. $\operatorname{PV}(A) = \emptyset$이면 [[number-of-functions|함수의 개수]]의 (1)에 의해 $\{T, F\}^{\emptyset} = \{\emptyset\}$이고, 이것은 $2^0 = 1$과 맞습니다. 그래서 그 한 줄의 진릿값이 $T$이면 항진식이고 $F$이면 만족 불가능합니다.
:::

:::check[$\Gamma = \{(p_1 \lor p_2), \neg p_1, \neg p_2\}$는 만족가능한가?]
아닙니다. $S_\Gamma = \{p_1, p_2\}$이고 줄은 $4$개입니다. $\neg p_1$과 $\neg p_2$가 함께 $T$인 줄은 $p_1$, $p_2$가 모두 $F$인 줄 하나뿐이고, 그 줄에서 $(p_1 \lor p_2)$의 진릿값은 $F$입니다. 그래서 (3)에 의해 $\Gamma$는 만족 불가능합니다.
:::

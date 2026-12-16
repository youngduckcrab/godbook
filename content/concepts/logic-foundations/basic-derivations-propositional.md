---
title: 명제 논리에서 자주 쓰는 도출
title_en: Basic Derivations in Propositional Logic
aliases: [기본 도출, 전건 긍정의 도출, 이중 부정의 도출, 배중률의 도출, 연결사의 도출 가능성, basic derivations, modus ponens (derivability), double negation (derivability), excluded middle (derivability)]
kind: proposition
field: logic-foundations
msc: ["03F03", "03B05"]
level: undergrad
summary: 명제 논리의 자연연역에서 연결사마다 자주 쓰는 도출 가능성을 모은다. 논리곱의 분해와 결합, 논리합과 부정에서의 선택, 전건 긍정, ¬A ⊢ A → B 와 B ⊢ A → B, A 와 ¬A 의 모순, 이중 부정의 도입과 제거, ⊢ ¬⊥, 배중률 ⊢ A ∨ ¬A, 그리고 부정된 논리합·조건문·논리곱의 도출이다.
requires: [structural-properties-of-derivability, derivability-and-consistency, natural-deduction-propositional, propositional-formula, set-operations, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Derivability and the Propositional Connectives 절, Proposition prop:provability-land, prop:provability-lor, prop:provability-lif, content/first-order-logic/natural-deduction/provability-propositional.tex:26–131; Examples of Derivations 절의 예와 연습문제, content/first-order-logic/natural-deduction/proving-things.tex:178–265, 267–308; Propositional Formulas 절의 줄임말 정의, content/propositional-logic/syntax-and-semantics/formulas.tex:140–142"
    checked: original
    note: "FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Proposition prop:provability-land(26–54행), (2)의 '{A} ⊢ (A ∨ B)', '{B} ⊢ (A ∨ B)'와 '{(A ∨ B), ¬A, ¬B} ⊢ ⊥'는 prop:provability-lor(57–93행. 출처는 마지막 것을 'A ∨ B, ¬A, ¬B is inconsistent' 로 적고 ∨E 의 두 가지에서 ¬E 를 쓴다), (3)은 prop:provability-lif(95–131행)이다. 출처는 이것들을 맥락이 정해진 나무로 하나씩 증명하고, 이 항목은 구조적 성질 (6)의 ⊢ 판으로 증명했다. (2)의 '{(A ∨ B), ¬B} ⊢ A'는 출처 proving-things.tex:288 의 연습문제 'A ∨ B, ¬B ⊢ A'이고, (4)의 '{A} ⊢ ¬¬A'는 273행의 연습문제, '{¬¬A} ⊢ A'는 301행의 연습문제 '⊢ ¬¬A → A'와 연역 정리로 이어진다. (5)는 출처 proving-things.tex:178–265 의 예 'A ∨ ¬A'와 같은 도출(¬(A ∨ ¬A)를 가정해 ¬A 를 얻고 ⊥C 로 버린다)이다. (6)의 '{A, ¬B} ⊢ ¬(A → B)'는 287행의 연습문제 'A ∧ ¬C ⊢ ¬(A → C)'와 같은 발상이고, '{¬A} ⊢ ¬(A ∧ B)'는 289행의 연습문제 '¬A ∨ ¬B ⊢ ¬(A ∧ B)'의 ∨E 한 가지이다. (6)의 '{¬A, ¬B} ⊢ ¬(A ∨ B)'는 290행의 연습문제 '⊢ (¬A ∧ ¬B) → ¬(A ∨ B)'와 같은 내용이다. 예 '대우의 도출'은 출처 283행의 연습문제 'B → A ⊢ ¬A → ¬B'와 같은 꼴이다. (4)의 '⊢ ¬⊥'는 출처의 명제 논리식 장 formulas.tex:140–142 가 prvFalse 태그 판에서 ⊤ 를 ¬⊥ 의 줄임말로 두는 자리에 나오는 논리식이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash$와 유한 표기 $A_1, \dots, A_k \vdash B$는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 아래에서 $A$, $B$는 논리식이다. 유한 표기에서 같은 논리식이 두 번 나오면(예: $A = B$일 때 $A, B \vdash C$) 집합으로서 한 번만 센다.

1. (논리곱)
   - (i) $(A \land B) \vdash A$
   - (ii) $(A \land B) \vdash B$
   - (iii) $A, B \vdash (A \land B)$
2. (논리합)
   - (i) $A \vdash (A \lor B)$
   - (ii) $B \vdash (A \lor B)$
   - (iii) $(A \lor B), \neg A \vdash B$
   - (iv) $(A \lor B), \neg B \vdash A$
   - (v) $(A \lor B), \neg A, \neg B \vdash \bot$
3. (조건문)
   - (i) $A, (A \to B) \vdash B$
   - (ii) $\neg A \vdash (A \to B)$
   - (iii) $B \vdash (A \to B)$
4. (부정과 거짓)
   - (i) $A, \neg A \vdash \bot$
   - (ii) $\bot \vdash A$
   - (iii) $A \vdash \neg \neg A$
   - (iv) $\neg \neg A \vdash A$
   - (v) $\vdash \neg \bot$
5. (배중률) $\vdash (A \lor \neg A)$.
6. (부정된 논리식)
   - (i) $\neg A, \neg B \vdash \neg (A \lor B)$
   - (ii) $A, \neg B \vdash \neg (A \to B)$
   - (iii) $\neg A \vdash \neg (A \land B)$
   - (iv) $\neg B \vdash \neg (A \land B)$
:::

:::english
For formulas $A$ and $B$:

1. $(A \land B) \vdash A$, $(A \land B) \vdash B$, $A, B \vdash (A \land B)$.
2. $A \vdash (A \lor B)$, $B \vdash (A \lor B)$, $(A \lor B), \neg A \vdash B$, $(A \lor B), \neg B \vdash A$, $(A \lor B), \neg A, \neg B \vdash \bot$.
3. $A, (A \to B) \vdash B$, $\neg A \vdash (A \to B)$, $B \vdash (A \to B)$.
4. $A, \neg A \vdash \bot$, $\bot \vdash A$, $A \vdash \neg \neg A$, $\neg \neg A \vdash A$, $\vdash \neg \bot$.
5. (Excluded middle) $\vdash (A \lor \neg A)$.
6. $\neg A, \neg B \vdash \neg (A \lor B)$, $A, \neg B \vdash \neg (A \to B)$, $\neg A \vdash \neg (A \land B)$, $\neg B \vdash \neg (A \land B)$.
:::

## 직관

이 목록은 연결사의 뜻을 도출로 적은 것입니다. "$A$이고 $B$"에서 $A$를 끌어내고, "$A$이거나 $B$"인데 $A$가 아니면 $B$이며, "$A$이면 $B$"와 $A$에서 $B$를 끌어냅니다. (3)의 $\neg A \vdash (A \to B)$와 $B \vdash (A \to B)$는 조건문의 참·거짓 표의 세 줄, 곧 전건이 거짓이거나 후건이 참인 줄을 도출로 옮긴 것입니다.

아래 증명에서 고전 귀류 규칙 $\bot\mathrm{C}$(구조적 성질의 (6)의 (v)의 둘째 문장)를 쓰는 곳은 (4)의 $\neg \neg A \vdash A$와 (5)의 배중률 둘뿐이고, 나머지는 $\bot\mathrm{C}$ 없이 얻습니다.

목록의 왼쪽은 모두 유한집합이지만, [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (2)와 (4)를 함께 쓰면 큰 집합에서도 쓸 수 있습니다. 예컨대 $A \in \Gamma$이고 $(A \to B) \in \Gamma$이면 $\Delta = \{A, (A \to B)\}$의 원소가 모두 $\Gamma$에서 도출되고 $\Delta \vdash B$이므로 $\Gamma \vdash B$입니다.

## 증명

:::idea
[[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (1)(반사)로 가정을 꺼내고, (6)의 규칙의 $\vdash$ 판을 차례로 쓴다. 가정을 버리는 규칙을 쓸 때는 맥락을 $\Gamma \cup \{A\}$ 꼴로 맞춘다.
:::

:::hint
$\vdash (A \lor \neg A)$는 $\{\neg (A \lor \neg A)\}$가 모순인 집합임을 보이고 $\bot\mathrm{C}$로 $\neg (A \lor \neg A)$를 버린다. 그러려면 먼저 이 가정에서 $\neg A$를 얻는다.
:::

:::proof
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)를 뜻한다. 유한 표기는 집합의 표기이므로, 예컨대 $(A \lor B), \neg A \vdash B$는 $\{(A \lor B), \neg A\} \vdash B$이다. 집합의 같음 $\{X\} \cup \{Y\} = \{X, Y\}$, $\Gamma \cup \Gamma = \Gamma$, $\emptyset \cup \Gamma = \Gamma$는 [[set-operations|합집합, 교집합, 차집합]]의 정의로 확인한다.

**(1)** (i), (ii): 구조 (1)에 의해 $\{(A \land B)\} \vdash (A \land B)$이므로 구조 (6)의 (i)의 둘째 문장에 의해 $\{(A \land B)\} \vdash A$이고 $\{(A \land B)\} \vdash B$이다. (iii): 구조 (1)에 의해 $\{A\} \vdash A$, $\{B\} \vdash B$이므로 구조 (6)의 (i)의 첫 문장에 의해 $\{A\} \cup \{B\} = \{A, B\} \vdash (A \land B)$이다.

**(2)** (i), (ii): 구조 (1)에 의해 $\{A\} \vdash A$이므로 구조 (6)의 (ii)에 의해 $\{A\} \vdash (A \lor B)$이고, 같은 방법으로 $\{B\} \vdash (A \lor B)$이다.

(iii): $\Gamma = \{(A \lor B), \neg A\}$로 두면 구조 (1)에 의해 $\Gamma \vdash (A \lor B)$이다. $\Delta = \{\neg A\}$로 두면 구조 (1)에 의해 $\Delta \cup \{A\} \vdash \neg A$이고 $\Delta \cup \{A\} \vdash A$이므로, 구조 (6)의 (iv)의 둘째 문장에 의해 $\Delta \cup \{A\} \vdash \bot$이고 구조 (6)의 (v)의 첫 문장에 의해 $\Delta \cup \{A\} \vdash B$이다. $\Theta = \emptyset$으로 두면 구조 (1)에 의해 $\Theta \cup \{B\} = \{B\} \vdash B$이다. 구조 (6)의 (ii)의 셋째 문장에 의해 $\Gamma \cup \Delta \cup \Theta \vdash B$이고, $\Gamma \cup \Delta \cup \Theta = \Gamma$이다.

(iv)는 (iii)에서 $A$와 $B$의 자리를 바꾸어 같은 방법으로 보인다. 곧 $\Gamma = \{(A \lor B), \neg B\}$, $\Delta = \emptyset$, $\Theta = \{\neg B\}$로 두면 $\Delta \cup \{A\} = \{A\} \vdash A$이고, $\Theta \cup \{B\} \vdash \bot$에서 $\Theta \cup \{B\} \vdash A$이므로 $\Gamma \vdash A$이다.

(v): $\Gamma' = \{(A \lor B), \neg A, \neg B\}$로 두면 (iii)과 구조 (2)에 의해 $\Gamma' \vdash B$이고, 구조 (1)에 의해 $\Gamma' \vdash \neg B$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma' \cup \Gamma' = \Gamma' \vdash \bot$이다.

**(3)** (i): 구조 (1)에 의해 $\{(A \to B)\} \vdash (A \to B)$, $\{A\} \vdash A$이므로 구조 (6)의 (iii)의 둘째 문장에 의해 $\{(A \to B)\} \cup \{A\} = \{A, (A \to B)\} \vdash B$이다.

(ii): 구조 (1)에 의해 $\{\neg A\} \cup \{A\} \vdash \neg A$, $\{\neg A\} \cup \{A\} \vdash A$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\{\neg A\} \cup \{A\} \vdash \bot$이고, 구조 (6)의 (v)의 첫 문장에 의해 $\{\neg A\} \cup \{A\} \vdash B$이다. 구조 (6)의 (iii)의 첫 문장에 의해 $\{\neg A\} \vdash (A \to B)$이다.

(iii): 구조 (1)에 의해 $\{B\} \cup \{A\} \vdash B$이므로 구조 (6)의 (iii)의 첫 문장에 의해 $\{B\} \vdash (A \to B)$이다.

**(4)** (i): 구조 (1)에 의해 $\{A, \neg A\} \vdash \neg A$, $\{A, \neg A\} \vdash A$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\{A, \neg A\} \vdash \bot$이다.

(ii): 구조 (1)에 의해 $\{\bot\} \vdash \bot$이므로 구조 (6)의 (v)의 첫 문장에 의해 $\{\bot\} \vdash A$이다.

(iii): (i)에 의해 $\{A\} \cup \{\neg A\} \vdash \bot$이므로, 구조 (6)의 (iv)의 첫 문장을 논리식 $\neg A$에 써서 $\{A\} \vdash \neg \neg A$이다.

(iv): 구조 (1)에 의해 $\{\neg \neg A\} \cup \{\neg A\} \vdash \neg \neg A$이고 $\{\neg \neg A\} \cup \{\neg A\} \vdash \neg A$이다. $\neg \neg A$는 논리식 $\neg A$의 부정이므로 구조 (6)의 (iv)의 둘째 문장을 $\neg A$에 써서 $\{\neg \neg A\} \cup \{\neg A\} \vdash \bot$이고, 구조 (6)의 (v)의 둘째 문장에 의해 $\{\neg \neg A\} \vdash A$이다.

(v): 구조 (1)에 의해 $\emptyset \cup \{\bot\} = \{\bot\} \vdash \bot$이므로 구조 (6)의 (iv)의 첫 문장을 논리식 $\bot$에 써서 $\emptyset \vdash \neg \bot$이다.

**(5)** $C = (A \lor \neg A)$로 두고 $\Gamma = \{\neg C\}$라 하자. 구조 (1)에 의해 $\Gamma \cup \{A\} \vdash A$이므로 구조 (6)의 (ii)에 의해 $\Gamma \cup \{A\} \vdash C$이고, 구조 (1)에 의해 $\Gamma \cup \{A\} \vdash \neg C$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{A\} \vdash \bot$이다. 구조 (6)의 (iv)의 첫 문장에 의해 $\Gamma \vdash \neg A$이다. 이제 구조 (6)의 (ii)에 의해 $\Gamma \vdash C$이고, 구조 (1)에 의해 $\Gamma \vdash \neg C$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이다. $\Gamma = \emptyset \cup \{\neg C\}$이므로 구조 (6)의 (v)의 둘째 문장에 의해 $\emptyset \vdash C$이다.

**(6)** (i): $\Gamma = \{\neg A, \neg B\}$로 두면 $\Gamma \cup \{(A \lor B)\} = \{(A \lor B), \neg A, \neg B\}$이므로 (2)의 (v)에 의해 $\Gamma \cup \{(A \lor B)\} \vdash \bot$이고, 구조 (6)의 (iv)의 첫 문장에 의해 $\Gamma \vdash \neg (A \lor B)$이다.

(ii): $\Gamma = \{A, \neg B\}$로 두면 $\{A, (A \to B)\} \subseteq \Gamma \cup \{(A \to B)\}$이므로 (3)의 (i)과 구조 (2)에 의해 $\Gamma \cup \{(A \to B)\} \vdash B$이다. 구조 (1)에 의해 $\Gamma \cup \{(A \to B)\} \vdash \neg B$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{(A \to B)\} \vdash \bot$이고, 구조 (6)의 (iv)의 첫 문장에 의해 $\Gamma \vdash \neg (A \to B)$이다.

(iii): $\{(A \land B)\} \subseteq \{\neg A\} \cup \{(A \land B)\}$이므로 (1)의 (i)과 구조 (2)에 의해 $\{\neg A\} \cup \{(A \land B)\} \vdash A$이다. 구조 (1)에 의해 $\{\neg A\} \cup \{(A \land B)\} \vdash \neg A$이므로 구조 (6)의 (iv)의 둘째 문장에 의해 $\{\neg A\} \cup \{(A \land B)\} \vdash \bot$이고, 구조 (6)의 (iv)의 첫 문장에 의해 $\{\neg A\} \vdash \neg (A \land B)$이다. (iv)는 (1)의 (ii)를 써서 같은 방법으로 보인다.
:::

## 예시와 반례

:::example[전건 긍정을 두 번]
$p_1, (p_1 \to p_2), (p_2 \to p_3) \vdash p_3$입니다. $\Gamma = \{p_1, (p_1 \to p_2), (p_2 \to p_3)\}$로 두면 $\{p_1, (p_1 \to p_2)\} \subseteq \Gamma$이므로 (3)의 (i)과 구조적 성질의 (2)에 의해 $\Gamma \vdash p_2$입니다. 이제 구조적 성질의 (3)(추이)을 $\Gamma$, $\Delta = \{(p_2 \to p_3)\}$, $p_2$, $p_3$에 쓰면, (3)의 (i)에 의해 $\Delta \cup \{p_2\} = \{p_2, (p_2 \to p_3)\} \vdash p_3$이므로 $\Gamma \cup \Delta = \Gamma \vdash p_3$입니다.
:::

:::example[대우의 도출]
$(p_1 \to p_2) \vdash (\neg p_2 \to \neg p_1)$입니다. $\Gamma = \{(p_1 \to p_2), \neg p_2, p_1\}$로 두면 (3)의 (i)과 구조적 성질의 (2)에 의해 $\Gamma \vdash p_2$이고, 구조적 성질의 (1)에 의해 $\Gamma \vdash \neg p_2$이므로 구조적 성질의 (6)의 (iv)에 의해 $\Gamma \vdash \bot$입니다. $\Gamma = \{(p_1 \to p_2), \neg p_2\} \cup \{p_1\}$이므로 구조적 성질의 (6)의 (iv)의 첫 문장으로 $\{(p_1 \to p_2), \neg p_2\} \vdash \neg p_1$이고, $\{(p_1 \to p_2), \neg p_2\} = \{(p_1 \to p_2)\} \cup \{\neg p_2\}$이므로 연역 정리(구조적 성질의 (7))로 $\{(p_1 \to p_2)\} \vdash (\neg p_2 \to \neg p_1)$입니다.
:::

:::counterexample[이중 부정 제거를 부정 도입으로 끝내려는 경우]
$\neg \neg p_1 \vdash p_1$을 (4)의 (iv)처럼 보이려다 마지막에 $\bot\mathrm{C}$ 대신 $\neg\mathrm{I}$를 쓰면 다른 결론이 나옵니다. $\{\neg \neg p_1\} \cup \{\neg p_1\} \vdash \bot$에 구조적 성질의 (6)의 (iv)의 첫 문장을 쓰면 버리는 가정은 $\neg p_1$이고 결론은 그 부정 $\neg \neg p_1$이어서, 얻는 것은 $\{\neg \neg p_1\} \vdash \neg \neg p_1$입니다. 이것은 구조적 성질의 (1)로 이미 아는 사실이고, 기호열 $\neg \neg p_1$의 첫째 기호는 $\neg$, $p_1$의 첫째 기호는 $p_1$이어서 두 논리식은 다릅니다. $\neg\mathrm{I}$의 결론은 늘 $\neg$로 시작하므로 $p_1$처럼 $\neg$로 시작하지 않는 결론은 $\neg\mathrm{I}$로 얻을 수 없습니다.
:::

## 확인 질문

:::check[$p_1, \neg p_1 \vdash p_7$인가?]
그렇습니다. (4)의 (i)에 의해 $\{p_1, \neg p_1\} \vdash \bot$이고, 구조적 성질의 (6)의 (v)의 첫 문장에 의해 $\{p_1, \neg p_1\} \vdash p_7$입니다.
:::

:::check[$(p_1 \land p_2) \vdash (p_2 \land p_1)$인가?]
그렇습니다. $\Gamma = \{(p_1 \land p_2)\}$로 두면 (1)의 (i), (ii)에 의해 $\Gamma \vdash p_1$, $\Gamma \vdash p_2$입니다. (1)의 (iii)에 의해 $\{p_2, p_1\} \vdash (p_2 \land p_1)$이고 $\{p_2, p_1\}$의 원소가 모두 $\Gamma$에서 도출되므로, 구조적 성질의 (4)에 의해 $\Gamma \vdash (p_2 \land p_1)$입니다.
:::

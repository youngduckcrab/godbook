---
title: 직관주의 논리에서 성립하는 부정의 법칙
title_en: Laws of Negation in Intuitionistic Logic
aliases: [직관주의 부정, 이중부정의 법칙, 세 겹 부정, 겹부정 벗기기, intuitionistic negation, triple negation, double negation of excluded middle]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "고전 귀류 규칙 없이도 성립하는 부정의 법칙을 모은다. A 에서 ¬¬A 가, ¬¬¬A 에서 ¬A 가 도출되고, 결론이 부정일 때는 ¬¬A 를 A 처럼 쓸 수 있다. ¬(A ∨ B) 와 ¬A ∧ ¬B 는 서로 도출되고, 배중률의 이중부정은 언제나 도출되며, 이중부정은 논리곱과 조건문을 지나간다."
requires: [intuitionistic-natural-deduction, propositional-formula, soundness-of-propositional-natural-deduction, semantic-entailment, truth-assignment]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Natural Deduction 절(intuitionistic logic), Examples of derivations, content/intuitionistic-logic/introduction/natural-deduction.tex:168–234; 같은 절의 연습문제, 같은 파일:248–259"
    checked: original
    note: "출처는 부정을 A → ⊥ 의 줄임말로 둔다. (1)이 두 꼴을 잇는다. 출처가 나무로 보이는 예 가운데 A → (¬A → ⊥)(169–180행), ¬(A ∧ ¬A)(199–212행), ¬¬(A ∨ ¬A)(214–233행)가 이 항목의 (2)(i), (6)(ii), (8)이고, 연습문제(248–259행) 1–5번이 (7)(i), (2)(ii), (9)(i)(ii), (5), (6)(i)이다. (4)는 (9)를 짧게 증명하려고 따로 적은 것이다."
  - ref: selinger-lambda-calculus
    loc: "6.11절 Classical logic vs. intuitionistic logic, p.69 의 A ∨ ¬A 의 도출"
    checked: original
    note: "출처는 귀류법의 규칙을 더한 체계에서 A ∨ ¬A 를 도출하는데, 마지막 걸음 전까지가 ¬(A ∨ ¬A) 에서 ⊥ 을 얻는 도출이다. (8)의 증명은 ¬(A ∨ ¬A) 에서 ¬A 와 ¬¬A 를 (5)(i)로 한꺼번에 얻는다."
  - ref: plfa
    loc: "Negation 장, Negation 절(¬¬-intro, ¬¬¬-elim, contraposition), src/plfa/part1/Negation.lagda.md:77–138; Exercise ⊎-dual-×, 241–260; Excluded middle is irrefutable 절(em-irrefutable), 306–357"
    checked: original
    note: "출처는 부정을 A → ⊥ 로 두고 항으로 증명한다. ¬¬-intro, ¬¬¬-elim, contraposition, em-irrefutable 이 (2)(i), (2)(ii), (3)(ii), (8)이다. Exercise ⊎-dual-× 의 앞 물음은 (5)의 두 방향이고, 뒤 물음은 ¬(A × B) 와 (¬A) ⊎ (¬B) 사이의 더 약한 관계를 묻는데 (6)(i)이 그 한 방향이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash_{\mathrm i}$와 그 유한 표기는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. $A$, $B$, $C$는 논리식이고 $\Gamma \subseteq \mathrm{Frm}$이다. 다음이 성립한다.

1. (부정과 조건문) $\neg A \vdash_{\mathrm i} (A \to \bot)$이고 $(A \to \bot) \vdash_{\mathrm i} \neg A$이다.
2. (겹친 부정)
   - (i) $A \vdash_{\mathrm i} \neg\neg A$
   - (ii) $\neg\neg\neg A \vdash_{\mathrm i} \neg A$
   - (iii) $\vdash_{\mathrm i} \neg\bot$이고 $\neg\neg\bot \vdash_{\mathrm i} \bot$
3. (대우)
   - (i) $\Gamma \cup \{A\} \vdash_{\mathrm i} B$이면 $\Gamma \cup \{\neg B\} \vdash_{\mathrm i} \neg A$이다.
   - (ii) $(A \to B) \vdash_{\mathrm i} (\neg B \to \neg A)$
4. (이중부정 벗기기) $\Gamma \vdash_{\mathrm i} \neg\neg A$이고 $\Gamma \cup \{A\} \vdash_{\mathrm i} \neg C$이면 $\Gamma \vdash_{\mathrm i} \neg C$이다.
5. (논리합의 부정)
   - (i) $\neg(A \lor B) \vdash_{\mathrm i} (\neg A \land \neg B)$
   - (ii) $(\neg A \land \neg B) \vdash_{\mathrm i} \neg(A \lor B)$
6. (논리곱의 부정)
   - (i) $(\neg A \lor \neg B) \vdash_{\mathrm i} \neg(A \land B)$
   - (ii) $\vdash_{\mathrm i} \neg(A \land \neg A)$
7. (조건문)
   - (i) $(\neg A \lor B) \vdash_{\mathrm i} (A \to B)$
   - (ii) $\neg A \vdash_{\mathrm i} (A \to B)$이고 $B \vdash_{\mathrm i} (A \to B)$이다.
8. (배중률의 이중부정) $\vdash_{\mathrm i} \neg\neg(A \lor \neg A)$
9. (이중부정과 연결사)
   - (i) $\neg\neg(A \land B) \vdash_{\mathrm i} (\neg\neg A \land \neg\neg B)$
   - (ii) $(\neg\neg A \land \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \land B)$
   - (iii) $\neg\neg(A \to B) \vdash_{\mathrm i} (\neg\neg A \to \neg\neg B)$
   - (iv) $(\neg\neg A \to \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \to B)$
   - (v) $(\neg\neg A \lor \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \lor B)$
:::

:::english
Let $A$, $B$, $C$ be formulas and let $\Gamma \subseteq \mathrm{Frm}$. The following hold.

1. (Negation and the conditional) $\neg A \vdash_{\mathrm i} (A \to \bot)$ and $(A \to \bot) \vdash_{\mathrm i} \neg A$.
2. (Iterated negation)
   - (i) $A \vdash_{\mathrm i} \neg\neg A$
   - (ii) $\neg\neg\neg A \vdash_{\mathrm i} \neg A$
   - (iii) $\vdash_{\mathrm i} \neg\bot$ and $\neg\neg\bot \vdash_{\mathrm i} \bot$
3. (Contraposition)
   - (i) If $\Gamma \cup \{A\} \vdash_{\mathrm i} B$, then $\Gamma \cup \{\neg B\} \vdash_{\mathrm i} \neg A$.
   - (ii) $(A \to B) \vdash_{\mathrm i} (\neg B \to \neg A)$
4. (Stripping a double negation) If $\Gamma \vdash_{\mathrm i} \neg\neg A$ and $\Gamma \cup \{A\} \vdash_{\mathrm i} \neg C$, then $\Gamma \vdash_{\mathrm i} \neg C$.
5. (Negated disjunction)
   - (i) $\neg(A \lor B) \vdash_{\mathrm i} (\neg A \land \neg B)$
   - (ii) $(\neg A \land \neg B) \vdash_{\mathrm i} \neg(A \lor B)$
6. (Negated conjunction)
   - (i) $(\neg A \lor \neg B) \vdash_{\mathrm i} \neg(A \land B)$
   - (ii) $\vdash_{\mathrm i} \neg(A \land \neg A)$
7. (Conditional)
   - (i) $(\neg A \lor B) \vdash_{\mathrm i} (A \to B)$
   - (ii) $\neg A \vdash_{\mathrm i} (A \to B)$ and $B \vdash_{\mathrm i} (A \to B)$.
8. (Double negation of excluded middle) $\vdash_{\mathrm i} \neg\neg(A \lor \neg A)$
9. (Double negation and the connectives)
   - (i) $\neg\neg(A \land B) \vdash_{\mathrm i} (\neg\neg A \land \neg\neg B)$
   - (ii) $(\neg\neg A \land \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \land B)$
   - (iii) $\neg\neg(A \to B) \vdash_{\mathrm i} (\neg\neg A \to \neg\neg B)$
   - (iv) $(\neg\neg A \to \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \to B)$
   - (v) $(\neg\neg A \lor \neg\neg B) \vdash_{\mathrm i} \neg\neg(A \lor B)$
:::

## 직관

$\neg\neg A$는 "$A$일 수 없다는 말은 틀렸다"입니다. 잃어버린 물건이 집 안에 없을 수는 없다는 것까지 확인했지만 아직 찾지는 못한 상태와 같습니다. $A$를 손에 쥔 것보다 약한 정보입니다. 그래서 (2)(i)처럼 $A$에서 $\neg\neg A$로 가는 것은 되지만, 거꾸로 가는 법칙은 이 목록에 없습니다.

그런데 결론이 부정이면 사정이 다릅니다. "$C$가 아니다"를 보일 때는 $C$를 가정하고 거짓에 이르기만 하면 되므로, 물건을 실제로 찾지 않아도 "없을 수 없다"만으로 충분합니다. 이것이 (4)입니다. $\neg\neg A$가 있고 결론이 부정이면 $A$가 있는 것처럼 논증해도 됩니다. $\neg\neg\neg A$에서 $\neg A$가 나오는 (2)(ii)도 같은 까닭으로 성립합니다.

(9)의 (i)–(iv)는 이중부정이 논리곱과 조건문의 안팎을 자유롭게 드나든다는 것입니다. 논리합에서는 (v)의 한 방향만 적었습니다. $A = p_1$, $B = \neg p_1$이면 (8)에 의해 $\neg\neg(A \lor B)$는 언제나 도출되는데, $(\neg\neg A \lor \neg\neg B)$는 둘 가운데 한쪽을 대라는 더 강한 요구입니다.

## 증명

:::idea
부정이 결론이면 $\neg\mathrm{I}$를, 가정에 부정이 있으면 $\neg\mathrm{E}$를 쓴다. (3)(i)과 (4)를 먼저 얻어 두면 이중부정이 나오는 나머지 법칙은 이 둘을 되풀이해 쓰는 것으로 끝난다.
:::

:::hint
(4)는 $\Gamma \cup \{A\} \cup \{C\}$에서 $\bot$을 얻은 뒤 먼저 $A$를 버려 $\neg A$를 만든다.
:::

:::hint
(9)(iv)는 $\neg(A \to B)$를 가정한다. (7)(ii)와 (3)(i)이 여기서 $\neg\neg A$와 $\neg B$를 준다.
:::

:::proof
"직관주의 (k)"는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (k)이다. 직관주의 (3)(i)의 반사와 (3)(ii)의 단조는 따로 적지 않고 쓴다. $\Gamma \vdash_{\mathrm i} \neg A$이고 $\Gamma \vdash_{\mathrm i} A$이면 $\Gamma \vdash_{\mathrm i} \bot$이라는 것은 직관주의 (4)(iv)의 둘째 문장에서 $\Delta = \Gamma$로 둔 것이다.

**(1)** $\{\neg A\} \cup \{A\} \vdash_{\mathrm i} \bot$이므로 직관주의 (4)(iii)에 의해 $\neg A \vdash_{\mathrm i} (A \to \bot)$이다. $\{(A \to \bot)\} \cup \{A\} \vdash_{\mathrm i} \bot$이므로 직관주의 (4)(iv)에 의해 $(A \to \bot) \vdash_{\mathrm i} \neg A$이다.

**(2)** (i) $\{A\} \cup \{\neg A\} \vdash_{\mathrm i} \bot$에서 $\neg A$를 버리면(직관주의 (4)(iv)) $A \vdash_{\mathrm i} \neg\neg A$이다.

(ii) (i)에 의해 $\{\neg\neg\neg A\} \cup \{A\} \vdash_{\mathrm i} \neg\neg A$이고 같은 집합에서 $\neg\neg\neg A$도 도출되므로 $\{\neg\neg\neg A\} \cup \{A\} \vdash_{\mathrm i} \bot$이다. $A$를 버리면 $\neg\neg\neg A \vdash_{\mathrm i} \neg A$이다.

(iii) $\emptyset \cup \{\bot\} \vdash_{\mathrm i} \bot$에서 $\bot$을 버리면 $\vdash_{\mathrm i} \neg\bot$이다. 따라서 $\neg\neg\bot$에서 $\neg\bot$과 $\neg\neg\bot$이 모두 도출되고 $\neg\neg\bot \vdash_{\mathrm i} \bot$이다.

**(3)** (i) $\Gamma \cup \{A\} \vdash_{\mathrm i} B$이면 $\Gamma \cup \{\neg B\} \cup \{A\}$에서 $B$와 $\neg B$가 도출되므로 $\bot$이 도출된다. $A$를 버리면 $\Gamma \cup \{\neg B\} \vdash_{\mathrm i} \neg A$이다.

(ii) 직관주의 (4)(iii)에 의해 $\{(A \to B)\} \cup \{A\} \vdash_{\mathrm i} B$이므로 (i)에 의해 $\{(A \to B)\} \cup \{\neg B\} \vdash_{\mathrm i} \neg A$이고, 직관주의 (4)(iii)에 의해 $(A \to B) \vdash_{\mathrm i} (\neg B \to \neg A)$이다.

**(4)** $\Gamma \cup \{C\} \cup \{A\}$에서 $\neg C$와 $C$가 도출되므로 $\bot$이 도출된다. $A$를 버리면 $\Gamma \cup \{C\} \vdash_{\mathrm i} \neg A$이다. 가정에 의해 $\Gamma \cup \{C\} \vdash_{\mathrm i} \neg\neg A$이므로 $\Gamma \cup \{C\} \vdash_{\mathrm i} \bot$이고, $C$를 버리면 $\Gamma \vdash_{\mathrm i} \neg C$이다.

**(5)** (i) $\{\neg(A \lor B)\} \cup \{A\}$에서 직관주의 (4)(ii)에 의해 $(A \lor B)$가 도출되므로 $\bot$이 도출되고, $A$를 버리면 $\neg(A \lor B) \vdash_{\mathrm i} \neg A$이다. $\{\neg(A \lor B)\} \cup \{B\}$에서도 $(A \lor B)$가, 따라서 $\bot$이 도출되므로 $\neg(A \lor B) \vdash_{\mathrm i} \neg B$이다. 직관주의 (4)(i)에 의해 $\neg(A \lor B) \vdash_{\mathrm i} (\neg A \land \neg B)$이다.

(ii) $\Gamma = \{(\neg A \land \neg B)\}$라 하면 직관주의 (4)(i)에 의해 $\Gamma \vdash_{\mathrm i} \neg A$, $\Gamma \vdash_{\mathrm i} \neg B$이다. 그래서 $\Gamma \cup \{A\} \vdash_{\mathrm i} \bot$, $\Gamma \cup \{B\} \vdash_{\mathrm i} \bot$이고, $\{(A \lor B)\} \vdash_{\mathrm i} (A \lor B)$와 함께 직관주의 (4)(ii)의 둘째 문장에 의해 $\Gamma \cup \{(A \lor B)\} \vdash_{\mathrm i} \bot$이다. $(A \lor B)$를 버린다.

**(6)** (i) $\Gamma = \{(A \land B)\}$라 하면 $\Gamma \vdash_{\mathrm i} A$, $\Gamma \vdash_{\mathrm i} B$이다. 그래서 $\Gamma \cup \{\neg A\} \vdash_{\mathrm i} \bot$, $\Gamma \cup \{\neg B\} \vdash_{\mathrm i} \bot$이고, 직관주의 (4)(ii)의 둘째 문장에 의해 $\{(\neg A \lor \neg B)\} \cup \Gamma \vdash_{\mathrm i} \bot$이다. $(A \land B)$를 버린다.

(ii) $\{(A \land \neg A)\}$에서 $A$와 $\neg A$가 도출되므로 $\bot$이 도출된다. $(A \land \neg A)$를 버린다.

**(7)** (ii) $\{\neg A\} \cup \{A\} \vdash_{\mathrm i} \bot$이므로 직관주의 (4)(v)에 의해 $\{\neg A\} \cup \{A\} \vdash_{\mathrm i} B$이고, 직관주의 (4)(iii)에 의해 $\neg A \vdash_{\mathrm i} (A \to B)$이다. $\{B\} \cup \{A\} \vdash_{\mathrm i} B$이므로 $B \vdash_{\mathrm i} (A \to B)$이다.

(i) (ii)의 두 도출과 $\{(\neg A \lor B)\} \vdash_{\mathrm i} (\neg A \lor B)$에 직관주의 (4)(ii)의 둘째 문장을 쓴다.

**(8)** (5)(i)을 $B = \neg A$로 쓰면 $\neg(A \lor \neg A) \vdash_{\mathrm i} (\neg A \land \neg\neg A)$이다. 직관주의 (4)(i)에 의해 $\neg(A \lor \neg A)$에서 $\neg A$와 $\neg\neg A$가 도출되고, 따라서 $\bot$이 도출된다. $\neg(A \lor \neg A)$를 버린다.

**(9)** (i) $\{(A \land B)\} \vdash_{\mathrm i} A$에 (3)(i)을 $\Gamma = \emptyset$으로 쓰면 $\{\neg A\} \vdash_{\mathrm i} \neg(A \land B)$이고, 여기에 다시 (3)(i)을 쓰면 $\{\neg\neg(A \land B)\} \vdash_{\mathrm i} \neg\neg A$이다. $\{(A \land B)\} \vdash_{\mathrm i} B$에서 시작하면 $\{\neg\neg(A \land B)\} \vdash_{\mathrm i} \neg\neg B$이다. 직관주의 (4)(i)으로 묶는다.

(ii) $\Gamma = \{(\neg\neg A \land \neg\neg B)\}$라 하면 $\Gamma \vdash_{\mathrm i} \neg\neg A$, $\Gamma \vdash_{\mathrm i} \neg\neg B$이다. $\Gamma \cup \{A\} \cup \{B\} \vdash_{\mathrm i} (A \land B)$이고 (2)(i)과 직관주의 (3)(iii)에 의해 $\Gamma \cup \{A\} \cup \{B\} \vdash_{\mathrm i} \neg\neg(A \land B)$이다. $\Gamma \cup \{A\} \vdash_{\mathrm i} \neg\neg B$이므로 (4)를 $C = \neg(A \land B)$로 써서 $\Gamma \cup \{A\} \vdash_{\mathrm i} \neg\neg(A \land B)$이고, $\Gamma \vdash_{\mathrm i} \neg\neg A$이므로 (4)를 다시 써서 $\Gamma \vdash_{\mathrm i} \neg\neg(A \land B)$이다.

(iii) $\Gamma = \{\neg\neg(A \to B), \neg\neg A\}$라 하면 $\Gamma \cup \{(A \to B)\} \cup \{A\} \vdash_{\mathrm i} B$이고 (2)(i)에 의해 여기서 $\neg\neg B$가 도출된다. (4)를 $C = \neg B$로 두 번 써서 먼저 $A$를, 다음에 $(A \to B)$를 가정에서 없애면 $\Gamma \vdash_{\mathrm i} \neg\neg B$이다. 직관주의 (4)(iii)으로 $\neg\neg A$를 버린다.

(iv) $\Gamma = \{(\neg\neg A \to \neg\neg B), \neg(A \to B)\}$라 하자. (7)(ii)의 $\{\neg A\} \vdash_{\mathrm i} (A \to B)$와 $\{B\} \vdash_{\mathrm i} (A \to B)$에 (3)(i)을 쓰면 $\{\neg(A \to B)\} \vdash_{\mathrm i} \neg\neg A$, $\{\neg(A \to B)\} \vdash_{\mathrm i} \neg B$이다. 그래서 $\Gamma \vdash_{\mathrm i} \neg\neg A$이고, 직관주의 (4)(iii)에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg B$이며, $\Gamma \vdash_{\mathrm i} \neg B$이므로 $\Gamma \vdash_{\mathrm i} \bot$이다. $\neg(A \to B)$를 버린다.

(v) $\{A\} \vdash_{\mathrm i} (A \lor B)$에 (3)(i)을 두 번 쓰면 $\{\neg\neg A\} \vdash_{\mathrm i} \neg\neg(A \lor B)$이고, $\{B\} \vdash_{\mathrm i} (A \lor B)$에 두 번 쓰면 $\{\neg\neg B\} \vdash_{\mathrm i} \neg\neg(A \lor B)$이다. 직관주의 (4)(ii)의 둘째 문장을 쓴다.
:::

## 예시와 반례

:::example[부정된 결론에서 이중부정 벗기기]
$\Gamma = \{\neg\neg p_1, (p_1 \to \neg p_2)\}$이면 $\Gamma \vdash_{\mathrm i} \neg p_2$입니다. $\Gamma \cup \{p_1\}$에서는 ${\to}\mathrm{E}$로 $\neg p_2$가 도출되고 $\Gamma \vdash_{\mathrm i} \neg\neg p_1$이므로 (4)를 $A = p_1$, $C = p_2$로 쓰면 됩니다. $\Gamma$에 $p_1$은 없지만, 결론 $\neg p_2$가 부정이라서 있는 것처럼 써도 되었습니다.
:::

:::example[이중부정 제거의 이중부정]
모든 논리식 $A$에서 $\vdash_{\mathrm i} \neg\neg(\neg\neg A \to A)$입니다. (2)(ii)를 $\neg A$에 쓰면 $\neg\neg\neg\neg A \vdash_{\mathrm i} \neg\neg A$이고, 연역 정리에 의해 $\vdash_{\mathrm i} (\neg\neg\neg\neg A \to \neg\neg A)$입니다. 이것은 (9)(iv)의 $A$ 자리에 $\neg\neg A$를, $B$ 자리에 $A$를 넣은 것의 가정이므로 결론 $\neg\neg(\neg\neg A \to A)$가 도출됩니다.
:::

:::counterexample[대우를 되돌리면 이중부정이 남는다]
$(\neg p_2 \to \neg p_1)$에서 $(p_1 \to p_2)$를 얻으려 해 봅시다. $p_1$과 $\neg p_2$를 함께 가정하면 $\neg p_1$이 도출되어 $\bot$에 이릅니다. $\neg p_2$를 버릴 때 $\neg\mathrm{I}$가 주는 것은 $p_2$가 아니라 $\neg\neg p_2$입니다. 그래서 이 길로 얻는 것은 $(\neg p_2 \to \neg p_1) \vdash_{\mathrm i} (p_1 \to \neg\neg p_2)$까지입니다. (3)(ii)를 거꾸로 읽은 문장은 이 항목의 목록에 없습니다.
:::

:::counterexample[조건문의 양쪽을 그대로 부정하는 실수]
$(p_1 \to p_2)$에서 $(\neg p_1 \to \neg p_2)$는 도출되지 않습니다. $p_2$에서만 값이 $T$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4))는 그 항목의 (2)에 의해 $(p_1 \to p_2)$와 $\neg p_1$을 만족하고 $\neg p_2$를 만족하지 않습니다. 그래서 $\{(p_1 \to p_2)\} \not\models (\neg p_1 \to \neg p_2)$이고([[semantic-entailment|논리적 귀결]]의 (1)), [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)에 의해 고전 논리에서도 도출되지 않습니다. 직관주의 자연연역의 (1)에 의해 직관주의로도 도출되지 않습니다. 대우는 두 쪽의 자리를 함께 바꿉니다.
:::

## 확인 질문

:::check[$(p_1 \to \neg p_2) \vdash_{\mathrm i} (p_2 \to \neg p_1)$인가?]
그렇습니다. $\{(p_1 \to \neg p_2), p_2\} \cup \{p_1\}$에서 $\neg p_2$와 $p_2$가 도출되므로 $\bot$이 도출됩니다. $p_1$을 버리면 $\neg p_1$이고, $p_2$를 버리면 $(p_2 \to \neg p_1)$입니다. 결론 쪽이 부정이어서 $\neg\mathrm{I}$만으로 끝났습니다.
:::

:::check[부정 기호가 다섯 개 겹친 $\neg\neg\neg\neg\neg p_1$에서 $\neg p_1$이 직관주의로 도출되는가?]
그렇습니다. (2)(ii)를 $A = \neg\neg p_1$에 쓰면 $\neg\neg\neg p_1$이 도출되고, $A = p_1$에 다시 쓰면 $\neg p_1$이 도출됩니다. 추이는 직관주의 자연연역의 (3)(iii)입니다.
:::

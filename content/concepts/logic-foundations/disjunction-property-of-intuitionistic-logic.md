---
title: 직관주의 논리의 논리합 성질
title_en: The Disjunction Property of Intuitionistic Logic
aliases: [논리합 성질, 배중률은 직관주의로 도출되지 않는다, disjunction property, excluded middle is not intuitionistically derivable]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "가정 없이 A ∨ B 가 직관주의로 도출되면 A 와 B 가운데 하나가 가정 없이 도출된다. 따라서 명제 변수의 배중률은 직관주의로 도출되지 않고, 대입을 거치면 이중부정 제거와 퍼스의 법칙도 도출되지 않는다."
requires: [intuitionistic-natural-deduction, intuitionistic-laws-of-negation, classical-principles-over-intuitionistic-logic, recursion-on-propositional-formulas, propositional-formula, uniform-substitution, soundness-of-propositional-natural-deduction, semantic-entailment, tautology-and-satisfiable-formula, truth-assignment, basic-derivations-propositional]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Completeness Theorem 절(intuitionistic logic)의 둘째 연습문제, content/intuitionistic-logic/soundness-completeness/completeness-thm.tex:36–41; Soundness of Natural Deduction 절의 둘째 연습문제, content/intuitionistic-logic/soundness-completeness/soundness-nd.tex:143–151; Intuitionistic Logic 절(beyond first-order logic)의 마지막 문단, content/first-order-logic/beyond/intuitionistic-logic.tex:220–222"
    checked: original
    note: "(1)은 출처의 연습문제이다. 출처는 완전성 정리를 쓰라고 하며, A 가 참이 아닌 모형과 B 가 참이 아닌 모형으로 새 모형을 만들라는 실마리를 준다. 이 항목의 증명은 모형을 쓰지 않고, 논리식마다 0 이나 1 을 정하는 재귀와 도출에 대한 귀납으로 한다. soundness-nd.tex 의 연습문제는 (¬¬A → A) → (A ∨ ¬A) 가 도출되지 않음을 보이라는 것을 담고 있고, (3)이 A = ¬p 인 경우로 그것을 준다. 확인 질문의 (p₁ → p₂) ∨ (p₂ → p₁)도 그 연습문제의 첫째 식이다. '드 모르간의 법칙 하나가 도출되지 않는 까닭'의 식은 beyond/intuitionistic-logic.tex 가 크립키 모형으로 반례를 찾아 보라고 하는 식이다."
  - ref: selinger-lambda-calculus
    loc: "6.11절 Classical logic vs. intuitionistic logic, p.68–69(A ∨ ¬A 의 도출이 없다는 설명), p.70(Exercise 32)"
    checked: original
    note: "출처는 일반적인 A 에서 A ∨ ¬A 의 도출이 없다고 적고, 아직 엄밀히 증명할 단계가 아니라며 유형이 비었는지에 기대는 비형식적인 설명을 준다. 퍼스의 법칙이 직관주의 논리에서 성립하지 않는다는 것은 Exercise 32 에 적혀 있다. (2)가 두 사실을 명제 변수의 경우로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. $A$, $B$는 논리식이고, $p$, $q$는 서로 다른 명제 변수이다.

1. (논리합 성질) $\vdash_{\mathrm i} (A \lor B)$인 것은 정확히 $\vdash_{\mathrm i} A$이거나 $\vdash_{\mathrm i} B$일 때이다.
2. (도출되지 않는 고전 논리의 법칙)
   - (i) $\nvdash_{\mathrm i} (p \lor \neg p)$
   - (ii) $\nvdash_{\mathrm i} (\neg p \lor \neg\neg p)$
   - (iii) $\nvdash_{\mathrm i} (\neg\neg p \to p)$
   - (iv) $\nvdash_{\mathrm i} (((p \to q) \to p) \to p)$
3. (논리식 하나의 이중부정 제거와 배중률) $\vdash_{\mathrm i} (\neg\neg\neg p \to \neg p)$이고, $(\neg\neg\neg p \to \neg p) \nvdash_{\mathrm i} (\neg p \lor \neg\neg p)$이다. 곧 $A = \neg p$이면 $(\neg\neg A \to A)$에서 $(A \lor \neg A)$가 직관주의로 도출되지 않는다.
:::

:::english
Let $A$, $B$ be formulas and let $p$, $q$ be distinct propositional variables.

1. (Disjunction property) $\vdash_{\mathrm i} (A \lor B)$ if and only if $\vdash_{\mathrm i} A$ or $\vdash_{\mathrm i} B$.
2. (Classical laws that are not derivable)
   - (i) $\nvdash_{\mathrm i} (p \lor \neg p)$
   - (ii) $\nvdash_{\mathrm i} (\neg p \lor \neg\neg p)$
   - (iii) $\nvdash_{\mathrm i} (\neg\neg p \to p)$
   - (iv) $\nvdash_{\mathrm i} (((p \to q) \to p) \to p)$
3. (Double negation elimination and excluded middle for a single formula) $\vdash_{\mathrm i} (\neg\neg\neg p \to \neg p)$, and $(\neg\neg\neg p \to \neg p) \nvdash_{\mathrm i} (\neg p \lor \neg\neg p)$. That is, for $A = \neg p$ the formula $(A \lor \neg A)$ is not intuitionistically derivable from $(\neg\neg A \to A)$.
:::

## 직관

직관주의로 "$A$이거나 $B$"를 증명하려면 둘 가운데 하나를 실제로 증명해야 한다는 것이 직관주의 논리의 출발점이었습니다. (1)은 그 요구가 실제로 지켜진다는 정리입니다. 규칙 $\lor\mathrm{I}$만 보면 당연해 보이지만, $(A \lor B)$는 다른 규칙으로도 나올 수 있습니다. 예를 들어 $(C \to (A \lor B))$와 $C$에 ${\to}\mathrm{E}$를 쓸 수 있습니다. 그런 길로 나온 $(A \lor B)$에도 어느 쪽인지가 숨어 있다는 것이 정리의 내용입니다.

증명은 논리식마다 "내용이 채워져 있는가"를 0과 1로 매깁니다. 논리합은 두 쪽 가운데 하나가 채워져 있어야 채워진 것으로 치고, 조건문은 도출되면서, 앞쪽이 채워져 있으면 뒤쪽도 채워져 있을 때 채워진 것으로 칩니다. 그러면 아홉 꼴의 규칙이 모두 채워진 것에서 채워진 것을 만든다는 것을 확인할 수 있습니다. 가정이 하나도 없으면 채워지지 않은 가정도 없으므로, 도출된 논리합은 채워져 있고, 채워진 쪽이 바로 도출되는 쪽입니다.

(2)는 여기서 한 걸음입니다. $p$도 $\neg p$도 도출되지 않으므로 $(p \lor \neg p)$도 도출되지 않습니다. (3)은 앞 항목에서 꼴 전체를 가정해야 했던 까닭을 보여 줍니다. 한 논리식에서는 이중부정 제거가 되면서 배중률은 되지 않을 수 있습니다.

## 증명

:::idea
함수 $s : \mathrm{Frm} \to \{0, 1\}$를 논리식에 대한 재귀로 정하되, 조건문과 부정에서는 그 논리식이 도출되는지도 함께 묻는다. $s(A) = 1$이면 $\vdash_{\mathrm i} A$이고, 거꾸로 맥락의 원소에서 $s$의 값이 모두 $1$인 도출되는 판단은 결론에서도 값이 $1$이다.
:::

:::hint
$\neg A$에는 "$\vdash_{\mathrm i} \neg A$이고 $s(A) = 0$"일 때 $1$을 준다. 그러면 $\neg\mathrm{E}$의 두 전제가 함께 $1$일 수 없다.
:::

:::hint
(2)(iii)은 $p$ 자리에 $(p \lor \neg p)$를 넣어 (2)(i)로 돌린다.
:::

:::proof
"직관주의 (k)"는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (k), "부정 (k)"는 [[intuitionistic-laws-of-negation|부정의 법칙]]의 (k)이다.

**함수 $s$.** [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (2)에 의해, 모든 논리식 $A$, $B$와 모든 $n \in \mathbb{N}$에서 다음을 만족하는 함수 $s : \mathrm{Frm} \to \{0, 1\}$가 정확히 하나 있다. 아래에서 "정확히 ~일 때 $1$"은 그렇지 않으면 $0$이라는 뜻이다.

- $s(\bot) = 0$, $s(p_n) = 0$이다.
- $s((A \land B))$는 정확히 $s(A) = 1$이고 $s(B) = 1$일 때 $1$이다.
- $s((A \lor B))$는 정확히 $s(A) = 1$이거나 $s(B) = 1$일 때 $1$이다.
- $s((A \to B))$는 정확히 $\vdash_{\mathrm i} (A \to B)$이고, "$s(A) = 1$이면 $s(B) = 1$"일 때 $1$이다.
- $s(\neg A)$는 정확히 $\vdash_{\mathrm i} \neg A$이고 $s(A) = 0$일 때 $1$이다.

조건문과 부정의 값은 $s(A)$, $s(B)$와 논리식 $A$, $B$로 정해지므로 재귀 (2)의 꼴이다.

**(가)** $s(A) = 1$이면 $\vdash_{\mathrm i} A$이다. 논리식에 대한 귀납([[propositional-formula|명제 논리식]]의 (2))으로 보인다. 원자 논리식에서는 $s$의 값이 $0$이므로 보일 것이 없다. $s((A \land B)) = 1$이면 귀납 가정에 의해 $\vdash_{\mathrm i} A$, $\vdash_{\mathrm i} B$이고 직관주의 (4)(i)에 의해 $\vdash_{\mathrm i} (A \land B)$이다. $s((A \lor B)) = 1$이면 귀납 가정에 의해 $\vdash_{\mathrm i} A$이거나 $\vdash_{\mathrm i} B$이고 직관주의 (4)(ii)에 의해 $\vdash_{\mathrm i} (A \lor B)$이다. $(A \to B)$와 $\neg A$에서는 $s$의 값이 $1$인 조건에 도출된다는 것이 들어 있다.

**(나)** $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$이고 $\Gamma_0$의 모든 원소 $D$에서 $s(D) = 1$이면 $s(A) = 1$이다. 판단 $(\Gamma_0, A)$에 관한 이 조건문을 성질 $P$로 두고 직관주의 (2)(ii)의 귀납을 쓴다. 집합의 모든 원소에서 $s$의 값이 $1$일 때 그 집합이 **채워졌다**고 하자. 공리 $(\{A\}, A)$에서는 $\{A\}$가 채워졌으면 $s(A) = 1$이다. 규칙의 전제가 $\mathrm{Der}_{\mathrm i}$의 원소이고 $P$를 가지며, 결론의 맥락이 채워졌다고 하자. 전제의 맥락을 $\Gamma$, $\Delta$, $\Theta$로 쓴다.

- $\land\mathrm{I}$: $\Gamma \cup \Delta$가 채워졌으므로 $\Gamma$와 $\Delta$가 채워졌고 $s(A) = s(B) = 1$이다. 따라서 $s((A \land B)) = 1$이다.
- $\land\mathrm{E}$: $\Gamma$가 채워졌으므로 $s((A \land B)) = 1$이고, 따라서 $s(A) = 1$이고 $s(B) = 1$이다.
- $\lor\mathrm{I}$: $\Gamma$가 채워졌으므로 $s(A) = 1$이거나(첫째 꼴) $s(B) = 1$이고(둘째 꼴), 어느 쪽이든 $s((A \lor B)) = 1$이다.
- $\lor\mathrm{E}$: $\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$가 채워졌다. $\Gamma$가 채워졌으므로 $s((A \lor B)) = 1$이고, $s(A) = 1$이거나 $s(B) = 1$이다. $s(A) = 1$이면 $\Delta \subseteq (\Delta - \{A\}) \cup \{A\}$가 채워졌으므로 둘째 전제에서 $s(C) = 1$이다. $s(B) = 1$이면 $\Theta \subseteq (\Theta - \{B\}) \cup \{B\}$가 채워졌으므로 셋째 전제에서 $s(C) = 1$이다.
- ${\to}\mathrm{I}$: $\Gamma - \{A\}$가 채워졌고 결론은 $(\Gamma - \{A\}, (A \to B)) \in \mathrm{Der}_{\mathrm i}$이다. (가)에 의해 $\Gamma - \{A\}$의 모든 원소가 $\emptyset$에서 직관주의로 도출되므로 직관주의 (2)(iii)과 (3)(iv)에 의해 $\vdash_{\mathrm i} (A \to B)$이다. 또 $s(A) = 1$이면 $\Gamma$가 채워졌으므로 전제에서 $s(B) = 1$이다. 따라서 $s((A \to B)) = 1$이다.
- ${\to}\mathrm{E}$: $\Gamma$와 $\Delta$가 채워졌으므로 $s((A \to B)) = 1$이고 $s(A) = 1$이다. $s$의 정의에 의해 $s(B) = 1$이다.
- $\neg\mathrm{I}$: $\Gamma - \{A\}$가 채워졌고 결론은 $(\Gamma - \{A\}, \neg A) \in \mathrm{Der}_{\mathrm i}$이다. (가)와 직관주의 (2)(iii), (3)(iv)에 의해 $\vdash_{\mathrm i} \neg A$이다. $s(A) = 1$이면 $\Gamma$가 채워졌으므로 전제에서 $s(\bot) = 1$인데 $s(\bot) = 0$이다. 그러므로 $s(A) = 0$이고 $s(\neg A) = 1$이다.
- $\neg\mathrm{E}$: $\Gamma$와 $\Delta$가 채워졌으면 $s(\neg A) = 1$이고 $s(A) = 1$인데, $s(\neg A) = 1$이면 $s(A) = 0$이다. 그러므로 $\Gamma \cup \Delta$는 채워질 수 없고, 결론은 $P$를 가진다.
- $\bot\mathrm{I}$: $\Gamma$가 채워졌으면 $s(\bot) = 1$인데 $s(\bot) = 0$이다. 그러므로 $\Gamma$는 채워질 수 없고, 결론은 $P$를 가진다.

**(1)** $\vdash_{\mathrm i} (A \lor B)$이면 직관주의 (2)(iii)에 의해 $(\emptyset, (A \lor B)) \in \mathrm{Der}_{\mathrm i}$이다. $\emptyset$은 채워졌으므로 (나)에 의해 $s((A \lor B)) = 1$이고, $s(A) = 1$이거나 $s(B) = 1$이다. (가)에 의해 $\vdash_{\mathrm i} A$이거나 $\vdash_{\mathrm i} B$이다. 거꾸로는 직관주의 (4)(ii)이다.

**(2)** 먼저 $\nvdash_{\mathrm i} p$, $\nvdash_{\mathrm i} \neg p$, $\nvdash_{\mathrm i} \neg\neg p$이다. 첫째는 직관주의 (6)이다. $\vdash_{\mathrm i} \neg p$이면 직관주의 (1)과 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (3)에 의해 $\neg p$가 [[tautology-and-satisfiable-formula|항진식]]인데, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 $p$에서 값이 $T$인 할당이 있고 그 항목의 (2)에 의해 이 할당은 $\neg p$를 만족하지 않는다. $\vdash_{\mathrm i} \neg\neg p$이면 같은 까닭으로 $\neg\neg p$가 항진식인데, $p$에서 값이 $F$인 할당은 $\neg p$를 만족하므로 $\neg\neg p$를 만족하지 않는다.

(i) $\nvdash_{\mathrm i} p$, $\nvdash_{\mathrm i} \neg p$이므로 (1)에 의해 $\nvdash_{\mathrm i} (p \lor \neg p)$이다.

(ii) $\nvdash_{\mathrm i} \neg p$, $\nvdash_{\mathrm i} \neg\neg p$이므로 (1)에 의해 $\nvdash_{\mathrm i} (\neg p \lor \neg\neg p)$이다.

(iii) $E = (p \lor \neg p)$라 하고 $\vdash_{\mathrm i} (\neg\neg p \to p)$라 하자. $p$를 $E$로 보내고 다른 명제 변수를 자신으로 보내는 대입을 쓰면 직관주의 (7)과 [[uniform-substitution|균일 대입과 대입 보조정리]]의 (1)에 의해 $\vdash_{\mathrm i} (\neg\neg E \to E)$이다. [[classical-principles-over-intuitionistic-logic|배중률, 이중부정 제거, 퍼스의 법칙]]의 (1)(ii)에 의해 $\vdash_{\mathrm i} E$가 되어 (i)과 어긋난다.

(iv) $\vdash_{\mathrm i} (((p \to q) \to p) \to p)$라 하자. $q$를 $\bot$으로 보내고 다른 명제 변수를 자신으로 보내는 대입을 쓰면, $p \ne q$이므로 $\vdash_{\mathrm i} (((p \to \bot) \to p) \to p)$이다. 같은 항목의 (1)(iii)에 의해 $\vdash_{\mathrm i} (\neg\neg p \to p)$가 되어 (iii)과 어긋난다.

**(3)** 부정 (2)(ii)와 직관주의 (5)에 의해 $\vdash_{\mathrm i} (\neg\neg\neg p \to \neg p)$이다. $(\neg\neg\neg p \to \neg p) \vdash_{\mathrm i} (\neg p \lor \neg\neg p)$이면 직관주의 (3)(iii)에 의해 $\vdash_{\mathrm i} (\neg p \lor \neg\neg p)$가 되어 (2)(ii)와 어긋난다.
:::

## 예시와 반례

:::example[정리인 논리합의 어느 쪽이 도출되는가]
$\vdash_{\mathrm i} ((p_1 \to p_1) \lor p_2)$입니다. $\{p_1\} \vdash_{\mathrm i} p_1$이므로 $\vdash_{\mathrm i} (p_1 \to p_1)$이고 $\lor\mathrm{I}$를 쓰면 됩니다. (1)이 말하는 대로 왼쪽이 도출되는 쪽이고, 오른쪽 $p_2$는 도출되지 않습니다. 이때 증명의 $s$는 $s((p_1 \to p_1)) = 1$, $s(p_2) = 0$입니다.
:::

:::example[드 모르간의 법칙 하나가 도출되지 않는 까닭]
$p \ne q$일 때 $E = (\neg(p \land q) \to (\neg p \lor \neg q))$도 직관주의로 도출되지 않습니다. $\vdash_{\mathrm i} E$라면 $q$를 $\neg p$로 보내는 대입으로 $\vdash_{\mathrm i} (\neg(p \land \neg p) \to (\neg p \lor \neg\neg p))$를 얻고, [[intuitionistic-laws-of-negation|부정의 법칙]]의 (6)(ii)에 의해 $\vdash_{\mathrm i} \neg(p \land \neg p)$이므로 $\vdash_{\mathrm i} (\neg p \lor \neg\neg p)$가 됩니다. 이것은 (2)(ii)와 어긋납니다.
:::

:::counterexample[가정이 있으면 어느 쪽도 도출되지 않을 수 있다]
$(p \lor q) \vdash_{\mathrm i} (p \lor q)$이지만 $(p \lor q) \nvdash_{\mathrm i} p$이고 $(p \lor q) \nvdash_{\mathrm i} q$입니다. $q$에서만 값이 $T$인 할당은 $(p \lor q)$를 만족하고 $p$를 만족하지 않으므로 [[semantic-entailment|논리적 귀결]]의 (1)과 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)에 의해 고전 논리에서도 $(p \lor q) \nvdash p$이고, $p$에서만 값이 $T$인 할당으로 $(p \lor q) \nvdash q$입니다. (1)의 증명에서 빈 맥락이라는 것은 맥락이 채워졌다고 말하는 데 쓰였습니다. 여기서는 $s((p \lor q)) = 0$입니다.
:::

:::counterexample[고전 논리에는 논리합 성질이 없다]
[[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (5)에 의해 $\vdash (p \lor \neg p)$이지만 $\nvdash p$이고 $\nvdash \neg p$입니다. 뒤의 둘은 (2)의 증명처럼 $p$에서 값이 $F$인 할당과 값이 $T$인 할당으로 보입니다. $\bot\mathrm{C}$는 (나)의 귀납에서 확인한 아홉 꼴에 들어 있지 않습니다.
:::

## 확인 질문

:::check[$\vdash_{\mathrm i} ((p_1 \to p_2) \lor (p_2 \to p_1))$인가?]
아닙니다. 그렇다면 (1)에 의해 $(p_1 \to p_2)$나 $(p_2 \to p_1)$이 직관주의로, 따라서 고전 논리에서 가정 없이 도출되고 항진식이 됩니다. 그런데 $p_1$에서만 값이 $T$인 할당은 앞의 것을, $p_2$에서만 값이 $T$인 할당은 뒤의 것을 만족하지 않습니다.
:::

:::check[$\vdash_{\mathrm i} (A \lor A)$이면 $\vdash_{\mathrm i} A$인가? 여기에 (1)이 필요한가?]
그렇지만 (1)은 필요하지 않습니다. $(A \lor A) \vdash_{\mathrm i} (A \lor A)$이고 두 경우 모두 $\{A\} \vdash_{\mathrm i} A$이므로 $\lor\mathrm{E}$로 $(A \lor A) \vdash_{\mathrm i} A$입니다. 추이에 의해 $\vdash_{\mathrm i} A$입니다. (1)의 힘은 두 쪽이 서로 다를 때 나옵니다.
:::

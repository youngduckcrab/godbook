---
title: 배중률, 이중부정 제거, 퍼스의 법칙
title_en: Excluded Middle, Double Negation Elimination and Peirce's Law
aliases: [직관주의 논리와 고전 논리의 차이, 퍼스의 법칙, 파스의 법칙, 배중률과 이중부정 제거의 동등성, law of excluded middle, double negation elimination, Peirce's law]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "직관주의 자연연역에 배중률의 꼴 A ∨ ¬A, 이중부정 제거의 꼴 ¬¬A → A, 퍼스의 법칙의 꼴 ((A → B) → A) → A 가운데 어느 하나를 모든 논리식에 대해 가정으로 더하면 고전 논리의 도출 가능성과 같아진다. 논리식 하나를 정했을 때 세 꼴이 어떻게 이어지는지도 함께 적는다."
requires: [intuitionistic-natural-deduction, intuitionistic-laws-of-negation, natural-deduction-propositional, derivability-and-consistency, structural-properties-of-derivability, basic-derivations-propositional, propositional-formula, set-operations, soundness-of-propositional-natural-deduction, semantic-entailment, truth-assignment, satisfiable-implies-consistent-propositional]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.11절 Classical logic vs. intuitionistic logic, p.69(귀류법의 규칙에서 A ∨ ¬A 를, A ∨ ¬A 에서 귀류법의 규칙을 얻는 두 도출), p.70(Exercise 32, 퍼스의 법칙에서 귀류법의 규칙을 얻는 도출, 절 끝의 요약)"
    checked: original
    note: "출처는 귀류법의 규칙, A ∨ ¬A, 퍼스의 법칙을 직관주의 논리에 더한 체계가 모두 고전 논리와 같다고 요약한다. 이 항목은 체계에 공리를 더하는 대신 그 꼴의 논리식 전체를 가정의 집합에 더하는 것으로 적었다. (2)의 (a)에서 (b)로 가는 증명의 ⊥C 의 경우가 출처 p.69 의 둘째 도출이고, (1)(iii)이 p.70 의 도출을 이중부정 제거의 꼴로 적은 것이다. 출처의 Exercise 32 는 귀류법의 규칙으로 퍼스의 법칙을 증명하라는 것이고, (1)(iv)는 그 도출에서 귀류법의 규칙이 쓰이는 곳을 ¬¬A → A 하나로 줄인 것이다."
  - ref: cslib-lean
    loc: "Cslib/Logics/Propositional/NaturalDeduction/Lemmas.lean:60–73(lem, peirce), 90–102(instIsClassicalLEM, instIsClassicalPeirce)"
    checked: original
    note: "출처는 이중부정 제거가 있는 이론에서 배중률과 퍼스의 법칙을 도출하고, 배중률이나 퍼스의 법칙을 공리로 둔 이론에서 이중부정 제거를 도출한다. (1)의 네 도출과 같은 방향들이다."
  - ref: open-logic-project-text
    loc: "Intuitionistic Logic 절(beyond first-order logic), 공리꼴의 동등성에 관한 정리와 그 뒤의 문장, content/first-order-logic/beyond/intuitionistic-logic.tex:114–126"
    checked: original
    note: "출처는 직관주의로 (¬A → ⊥) → A, A ∨ ¬A, ¬¬A → A 의 공리꼴이 동등하다고 진술하고 증명은 연습으로 남긴다. (1)(i)(ii)가 뒤의 두 꼴 사이의 도출이다."
  - ref: plfa
    loc: "Negation 장, Exercise Classical, src/plfa/part1/Negation.lagda.md:399–413"
    checked: original
    note: "출처의 연습문제는 배중률, 이중부정 제거, 퍼스의 법칙과 다른 두 원리를 모든 A, B 에 대한 진술로 두고 어느 하나가 나머지를 모두 준다는 것을 보이라고 한다. (2)의 (b), (c), (d)가 앞의 셋에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{Frm}$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash$는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이며, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. 논리식의 집합 셋을 다음과 같이 정한다.
$$
\begin{aligned}
\mathrm{LEM} &= \{(A \lor \neg A) : A \in \mathrm{Frm}\}, \\
\mathrm{DNE} &= \{(\neg\neg A \to A) : A \in \mathrm{Frm}\}, \\
\mathrm{PL} &= \{(((A \to B) \to A) \to A) \\
&\qquad : A, B \in \mathrm{Frm}\}
\end{aligned}
$$
이 집합들의 원소를 각각 **배중률**(law of excluded middle), **이중부정 제거**(double negation elimination), **퍼스의 법칙**(Peirce's law)의 꼴이라 한다. 다음이 성립한다.

1. (논리식을 정했을 때) $A$, $B$가 논리식이면 다음이 성립한다.
   - (i) $(A \lor \neg A) \vdash_{\mathrm i} (\neg\neg A \to A)$
   - (ii) $(\neg\neg(A \lor \neg A) \to (A \lor \neg A)) \vdash_{\mathrm i} (A \lor \neg A)$
   - (iii) $(((A \to \bot) \to A) \to A) \vdash_{\mathrm i} (\neg\neg A \to A)$
   - (iv) $(\neg\neg A \to A) \vdash_{\mathrm i} (((A \to B) \to A) \to A)$
2. (고전 논리와 같아진다) 모든 $\Gamma \subseteq \mathrm{Frm}$과 모든 논리식 $C$에서 다음 넷은 서로 동치이다.
   - (a) $\Gamma \vdash C$
   - (b) $\Gamma \cup \mathrm{LEM} \vdash_{\mathrm i} C$
   - (c) $\Gamma \cup \mathrm{DNE} \vdash_{\mathrm i} C$
   - (d) $\Gamma \cup \mathrm{PL} \vdash_{\mathrm i} C$
:::

:::english
Define three sets of formulas by
$$
\begin{aligned}
\mathrm{LEM} &= \{(A \lor \neg A) : A \in \mathrm{Frm}\}, \\
\mathrm{DNE} &= \{(\neg\neg A \to A) : A \in \mathrm{Frm}\}, \\
\mathrm{PL} &= \{(((A \to B) \to A) \to A) \\
&\qquad : A, B \in \mathrm{Frm}\}.
\end{aligned}
$$
Their elements are called instances of the **law of excluded middle**, of **double negation elimination**, and of **Peirce's law**, respectively. The following hold.

1. (For fixed formulas) If $A$ and $B$ are formulas, then:
   - (i) $(A \lor \neg A) \vdash_{\mathrm i} (\neg\neg A \to A)$
   - (ii) $(\neg\neg(A \lor \neg A) \to (A \lor \neg A)) \vdash_{\mathrm i} (A \lor \neg A)$
   - (iii) $(((A \to \bot) \to A) \to A) \vdash_{\mathrm i} (\neg\neg A \to A)$
   - (iv) $(\neg\neg A \to A) \vdash_{\mathrm i} (((A \to B) \to A) \to A)$
2. (They all give classical logic) For every $\Gamma \subseteq \mathrm{Frm}$ and every formula $C$, the following four are equivalent.
   - (a) $\Gamma \vdash C$
   - (b) $\Gamma \cup \mathrm{LEM} \vdash_{\mathrm i} C$
   - (c) $\Gamma \cup \mathrm{DNE} \vdash_{\mathrm i} C$
   - (d) $\Gamma \cup \mathrm{PL} \vdash_{\mathrm i} C$
:::

## 직관

고전 논리는 직관주의 논리에 무엇을 더한 것일까요? 정의대로라면 규칙 $\bot\mathrm{C}$ 하나입니다. 이 정리는 규칙을 더하는 대신 가정을 더해도 된다고 말합니다. 같은 문을 여는 열쇠가 세 개 있는 셈입니다. "모든 $A$에서 $A$이거나 $\neg A$", "모든 $A$에서 $\neg\neg A$이면 $A$", 그리고 꼴에 $\to$만 나오는 퍼스의 법칙입니다. 어느 열쇠를 가정으로 들고 있어도 직관주의의 아홉 꼴 규칙만으로 고전 논리의 도출을 모두 따라 할 수 있습니다.

비유의 열쇠는 논리식 하나가 아니라 꼴 전체입니다. (1)을 읽을 때 $A$가 무엇인지 눈여겨보아야 합니다. (1)(i)에서는 $A$의 배중률이 같은 $A$의 이중부정 제거를 줍니다. 그런데 (1)(ii)에서 $A$의 배중률을 얻으려고 쓴 것은 $A$의 이중부정 제거가 아니라 $(A \lor \neg A)$의 이중부정 제거입니다. (2)에서는 가정에 꼴 전체가 들어 있으므로 이 차이가 드러나지 않습니다.

퍼스의 법칙은 $\bot$이 없는 꼴이어서 낯섭니다. $B$ 자리에 $\bot$을 넣으면 $(A \to \bot)$이 $\neg A$와 같은 구실을 하고, 법칙은 "$\neg A$에서 $A$가 나오면 $A$이다"가 됩니다. $\neg A$라고 해 보아도 결국 $A$에 이르니 $A$라는 논증입니다.

## 증명

:::idea
(1)은 [[intuitionistic-laws-of-negation|부정의 법칙]]으로 하나씩 도출한다. (2)는 (a)에서 (b), (c), (d)를 거쳐 다시 (a)로 돈다. (a)에서 (b)로 가는 것만 $\mathrm{Der}$에 대한 귀납이고, 나머지는 가정을 바꿔 끼우는 것이다.
:::

:::hint
$\mathrm{Der}$의 규칙 열 가지 가운데 아홉은 직관주의 자연연역에도 있다. $\bot\mathrm{C}$로 $A$를 얻는 걸음은 $(A \lor \neg A)$로 경우를 나누어 흉내 낼 수 있다.
:::

:::hint
(1)(iv)에서는 $\neg A$를 가정해 본다. $\neg A$에서 $(A \to B)$가 도출된다.
:::

:::proof
"직관주의 (k)"는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (k), "부정 (k)"는 [[intuitionistic-laws-of-negation|부정의 법칙]]의 (k)이다. 반사와 단조(직관주의 (3)(i)(ii))는 따로 적지 않고 쓴다.

**(1)** (i) $\{\neg\neg A\} \cup \{A\} \vdash_{\mathrm i} A$이다. $\{\neg\neg A\} \cup \{\neg A\}$에서는 $\bot$이, 따라서 직관주의 (4)(v)에 의해 $A$가 도출된다. 직관주의 (4)(ii)의 둘째 문장에 의해 $\{(A \lor \neg A)\} \cup \{\neg\neg A\} \vdash_{\mathrm i} A$이고, $\neg\neg A$를 버리면(직관주의 (4)(iii)) 결론이 된다.

(ii) 부정 (8)에 의해 $\vdash_{\mathrm i} \neg\neg(A \lor \neg A)$이므로 직관주의 (4)(iii)의 둘째 문장을 쓴다.

(iii) 부정 (1)에 의해 $(A \to \bot) \vdash_{\mathrm i} \neg A$이므로 $\{\neg\neg A, (A \to \bot)\} \vdash_{\mathrm i} \bot$이고, 직관주의 (4)(v)에 의해 $\{\neg\neg A, (A \to \bot)\} \vdash_{\mathrm i} A$이다. $(A \to \bot)$을 버리면 $\neg\neg A \vdash_{\mathrm i} ((A \to \bot) \to A)$이다. 여기에 가정 $(((A \to \bot) \to A) \to A)$를 더하면 $A$가 도출되고, $\neg\neg A$를 버린다.

(iv) $\Gamma = \{(\neg\neg A \to A), ((A \to B) \to A)\}$라 하자. 부정 (7)(ii)에 의해 $\neg A \vdash_{\mathrm i} (A \to B)$이므로 $\Gamma \cup \{\neg A\} \vdash_{\mathrm i} A$이고, 따라서 $\Gamma \cup \{\neg A\} \vdash_{\mathrm i} \bot$이다. $\neg A$를 버리면 $\Gamma \vdash_{\mathrm i} \neg\neg A$이고, $(\neg\neg A \to A) \in \Gamma$이므로 $\Gamma \vdash_{\mathrm i} A$이다. $((A \to B) \to A)$를 버린다.

**(2)** (a)이면 (b)이다. $\Gamma \subseteq \mathrm{Frm}$에 대해 $\Gamma^{+} = \Gamma \cup \mathrm{LEM}$으로 쓴다. $(\Gamma \cup \Delta)^{+} = \Gamma^{+} \cup \Delta^{+}$이고, $\Gamma \subseteq (\Gamma - \{A\}) \cup \{A\}$이므로 $\Gamma^{+} \subseteq (\Gamma - \{A\})^{+} \cup \{A\}$이다. 이 포함을 (가)라 하자. 판단 $(\Gamma_0, A)$의 성질 "$\Gamma_0^{+} \vdash_{\mathrm i} A$"를 $P$로 두고 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (3)의 귀납을 쓴다. 공리 $(\{A\}, A)$는 $A \in \{A\}^{+}$이므로 $P$를 가진다. 규칙의 전제가 $P$를 가진다고 하고, 전제의 맥락을 $\Gamma$, $\Delta$, $\Theta$로 쓴다.

- $\land\mathrm{I}$: $\Gamma^{+} \vdash_{\mathrm i} A$, $\Delta^{+} \vdash_{\mathrm i} B$이므로 직관주의 (4)(i)에 의해 $(\Gamma \cup \Delta)^{+} \vdash_{\mathrm i} (A \land B)$이다.
- $\land\mathrm{E}$: $\Gamma^{+} \vdash_{\mathrm i} (A \land B)$이므로 직관주의 (4)(i)에 의해 $\Gamma^{+} \vdash_{\mathrm i} A$이고 $\Gamma^{+} \vdash_{\mathrm i} B$이다.
- $\lor\mathrm{I}$: $\Gamma^{+} \vdash_{\mathrm i} A$이거나 $\Gamma^{+} \vdash_{\mathrm i} B$이므로 직관주의 (4)(ii)에 의해 $\Gamma^{+} \vdash_{\mathrm i} (A \lor B)$이다.
- $\lor\mathrm{E}$: $\Gamma^{+} \vdash_{\mathrm i} (A \lor B)$이고, (가)에 의해 $(\Delta - \{A\})^{+} \cup \{A\} \vdash_{\mathrm i} C$, $(\Theta - \{B\})^{+} \cup \{B\} \vdash_{\mathrm i} C$이다. 직관주의 (4)(ii)에 의해 $\Gamma^{+} \cup (\Delta - \{A\})^{+} \cup (\Theta - \{B\})^{+} \vdash_{\mathrm i} C$이고, 이 집합은 결론의 맥락에 $\mathrm{LEM}$을 더한 것이다.
- ${\to}\mathrm{I}$: $\Gamma^{+} \vdash_{\mathrm i} B$이므로 (가)에 의해 $(\Gamma - \{A\})^{+} \cup \{A\} \vdash_{\mathrm i} B$이고, 직관주의 (4)(iii)에 의해 $(\Gamma - \{A\})^{+} \vdash_{\mathrm i} (A \to B)$이다.
- ${\to}\mathrm{E}$: $\Gamma^{+} \vdash_{\mathrm i} (A \to B)$, $\Delta^{+} \vdash_{\mathrm i} A$이므로 직관주의 (4)(iii)에 의해 $(\Gamma \cup \Delta)^{+} \vdash_{\mathrm i} B$이다.
- $\neg\mathrm{I}$: $\Gamma^{+} \vdash_{\mathrm i} \bot$이므로 (가)에 의해 $(\Gamma - \{A\})^{+} \cup \{A\} \vdash_{\mathrm i} \bot$이고, 직관주의 (4)(iv)에 의해 $(\Gamma - \{A\})^{+} \vdash_{\mathrm i} \neg A$이다.
- $\neg\mathrm{E}$: $\Gamma^{+} \vdash_{\mathrm i} \neg A$, $\Delta^{+} \vdash_{\mathrm i} A$이므로 직관주의 (4)(iv)에 의해 $(\Gamma \cup \Delta)^{+} \vdash_{\mathrm i} \bot$이다.
- $\bot\mathrm{I}$: $\Gamma^{+} \vdash_{\mathrm i} \bot$이므로 직관주의 (4)(v)에 의해 $\Gamma^{+} \vdash_{\mathrm i} A$이다.
- $\bot\mathrm{C}$: $\Gamma^{+} \vdash_{\mathrm i} \bot$이고 결론은 $(\Gamma - \{\neg A\}, A)$이다. $\Sigma = (\Gamma - \{\neg A\})^{+}$로 쓰자. (가)를 $\neg A$에 쓰면 $\Sigma \cup \{\neg A\} \vdash_{\mathrm i} \bot$이고 직관주의 (4)(v)에 의해 $\Sigma \cup \{\neg A\} \vdash_{\mathrm i} A$이다. $\Sigma \cup \{A\} \vdash_{\mathrm i} A$이고 $(A \lor \neg A) \in \mathrm{LEM} \subseteq \Sigma$이므로 직관주의 (4)(ii)의 둘째 문장에 의해 $\Sigma \vdash_{\mathrm i} A$이다.

따라서 $\mathrm{Der}$의 모든 원소가 $P$를 가진다. $\Gamma \vdash C$이면 $(\Gamma_0, C) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있어 $\Gamma_0^{+} \vdash_{\mathrm i} C$이고, $\Gamma_0^{+} \subseteq \Gamma^{+}$이므로 (b)이다.

(b)이면 (c)이다. $\Gamma$의 원소는 $\Gamma \cup \mathrm{DNE}$에서 도출된다. $\mathrm{LEM}$의 원소 $(A \lor \neg A)$는 $(\neg\neg(A \lor \neg A) \to (A \lor \neg A)) \in \mathrm{DNE}$이므로 (1)(ii)에 의해 $\Gamma \cup \mathrm{DNE}$에서 도출된다. 직관주의 (3)(iv)에 의해 $\Gamma \cup \mathrm{DNE} \vdash_{\mathrm i} C$이다.

(c)이면 (d)이다. $\mathrm{DNE}$의 원소 $(\neg\neg A \to A)$는 $(((A \to \bot) \to A) \to A) \in \mathrm{PL}$이므로 (1)(iii)에 의해 $\Gamma \cup \mathrm{PL}$에서 도출된다. $\Gamma$의 원소도 그러하므로 직관주의 (3)(iv)에 의해 $\Gamma \cup \mathrm{PL} \vdash_{\mathrm i} C$이다.

(d)이면 (a)이다. 직관주의 (1)에 의해 $\Gamma \cup \mathrm{PL} \vdash C$이다. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (5)에 의해 $\vdash (A \lor \neg A)$이고, (1)(i)과 (1)(iv)는 직관주의 (1)에 의해 고전 논리에서도 성립하므로, [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (3)을 두 번 쓰면 $\vdash (((A \to B) \to A) \to A)$이다. 그래서 $\Gamma \cup \mathrm{PL}$의 모든 원소가 $\Gamma$에서 (고전 논리로) 도출되고, 같은 항목의 (4)에 의해 $\Gamma \vdash C$이다.
:::

## 예시와 반례

:::example[배중률 하나로 충분한 고전 논리의 도출]
$E = \neg(p_1 \land p_2)$라 하면 $(p_1 \lor \neg p_1), E \vdash_{\mathrm i} (\neg p_1 \lor \neg p_2)$입니다. $\{E, p_1\} \cup \{p_2\}$에서는 $(p_1 \land p_2)$가, 따라서 $\bot$이 도출되므로 $\{E, p_1\} \vdash_{\mathrm i} \neg p_2$이고 $\{E, p_1\} \vdash_{\mathrm i} (\neg p_1 \lor \neg p_2)$입니다. $\{E, \neg p_1\}$에서는 $\lor\mathrm{I}$로 바로 $(\neg p_1 \lor \neg p_2)$가 도출됩니다. 두 경우를 $\lor\mathrm{E}$로 합칩니다. (2)는 $\mathrm{LEM}$ 전체를 가정에 더하지만, 이 도출이 쓴 배중률은 $p_1$의 것 하나입니다.
:::

:::example[가정 없이 얻는 이중부정 제거]
$A = \neg p_1$이면 $(\neg\neg A \to A)$는 $(\neg\neg\neg p_1 \to \neg p_1)$이고, [[intuitionistic-laws-of-negation|부정의 법칙]]의 (2)(ii)와 연역 정리에 의해 $\vdash_{\mathrm i} (\neg\neg A \to A)$입니다. $\mathrm{DNE}$의 원소 가운데 이런 것은 가정에 더할 필요가 없습니다. (1)(iv)와 합치면 모든 논리식 $B$에서 $\vdash_{\mathrm i} (((\neg p_1 \to B) \to \neg p_1) \to \neg p_1)$입니다.
:::

:::counterexample[이중부정 제거는 이중부정을 주지 않는다]
$(\neg\neg p_1 \to p_1)$을 가정했다고 해서 $\neg\neg p_1$이나 $p_1$이 도출되지는 않습니다. $p_1$에서 값이 $F$인 할당 $v$([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4))는 그 항목의 (2)에 의해 $(\neg\neg p_1 \to p_1)$을 만족하고 $\neg\neg p_1$과 $p_1$을 만족하지 않으므로, [[semantic-entailment|논리적 귀결]]의 (1)과 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)에 의해 고전 논리에서도 도출되지 않습니다. (1)(ii)에서 $(A \lor \neg A)$의 이중부정 제거가 쓸모 있었던 것은 그 앞쪽 $\neg\neg(A \lor \neg A)$가 이미 가정 없이 도출되기 때문입니다.
:::

## 확인 질문

:::check[$\mathrm{LEM} \vdash_{\mathrm i} \bot$인가?]
아닙니다. (2)를 $\Gamma = \emptyset$, $C = \bot$으로 쓰면 이것은 $\vdash \bot$과 같은데, [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (2)에 의해 $\nvdash \bot$입니다.
:::

:::check[$(p_1 \lor \neg p_1), (\neg p_1 \to p_1) \vdash_{\mathrm i} p_1$인가?]
그렇습니다. $p_1$을 더한 경우에는 $p_1$이 바로 도출되고, $\neg p_1$을 더한 경우에는 ${\to}\mathrm{E}$로 $p_1$이 도출됩니다. $\lor\mathrm{E}$로 합치면 됩니다. 쓴 것은 $p_1$의 배중률 하나입니다.
:::

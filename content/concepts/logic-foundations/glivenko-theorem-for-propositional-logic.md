---
title: 글리벤코의 정리 (명제 논리)
title_en: Glivenko's Theorem for Propositional Logic
aliases: [글리벤코 정리, 이중부정을 붙이면 고전 논리, Glivenko's theorem, double-negation translation]
kind: theorem
field: logic-foundations
msc: ["03B20", "03F03"]
level: undergrad
summary: "명제 논리에서 A 가 고전 논리로 도출되는 것은 정확히 ¬¬A 가 같은 가정에서 직관주의로 도출될 때이다. 따라서 결론이 부정이거나 거짓 상수이면 두 논리의 도출 가능성이 같고, 고전 논리에서 무모순인 것과 직관주의 논리에서 무모순인 것이 같다."
requires: [intuitionistic-natural-deduction, intuitionistic-laws-of-negation, disjunction-property-of-intuitionistic-logic, natural-deduction-propositional, derivability-and-consistency, structural-properties-of-derivability, basic-derivations-propositional, completeness-theorem-propositional, tautology-and-satisfiable-formula, truth-assignment, propositional-formula, set-operations]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Lindenbaum's Lemma 절(intuitionistic logic) 끝의 연습문제, content/intuitionistic-logic/soundness-completeness/lindenbaum.tex:136–140; Intuitionistic Logic 절(beyond first-order logic)의 이중부정 번역과 두 정리, content/first-order-logic/beyond/intuitionistic-logic.tex:135–179"
    checked: original
    note: "lindenbaum.tex 의 연습문제는 Γ 에서 ⊥ 이 직관주의로 도출되지 않으면 Γ 를 모두 참으로 하는 할당이 있음을 보이라는 것으로, (3)의 한 방향을 만족가능으로 적은 것이다. beyond/intuitionistic-logic.tex 는 논리식 안의 원자 논리식, ∨, ∃ 자리마다 이중부정을 붙이는 번역 A^N 을 정하고, Γ 에서 A 가 고전 논리로 도출되면 Γ^N 에서 A^N 이 직관주의로 도출된다고 증명 없이 진술한다. 이 항목의 (1)은 맨 앞에만 이중부정을 붙이고 가정은 그대로 두는 명제 논리의 꼴이다. 출처는 콜모고로프와 글리벤코가 명제 논리에서 이런 번역을 가지고 있었다고 적는다."
  - ref: plfa
    loc: "Negation 장, Intuitive and Classical logic 절, src/plfa/part1/Negation.lagda.md:286–295"
    checked: original
    note: "출처는 배중률을 공리로 더하면 두 논리가 같아진다는 것과, 콜모고로프가 고전 논리의 정리인 것과 번역이 직관주의 논리의 정리인 것이 같아지는 이중부정 번역을 주었다는 것을 역사로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{Frm}$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash$는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이며, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. $\Gamma \subseteq \mathrm{Frm}$이고 $A$는 논리식이다.

1. (글리벤코의 정리) $\Gamma \vdash A$인 것은 정확히 $\Gamma \vdash_{\mathrm i} \neg\neg A$일 때이다.
2. (결론이 부정인 경우) $\Gamma \vdash \neg A$인 것은 정확히 $\Gamma \vdash_{\mathrm i} \neg A$일 때이다.
3. (무모순) $\Gamma \vdash \bot$인 것은 정확히 $\Gamma \vdash_{\mathrm i} \bot$일 때이다. 곧 $\Gamma$가 무모순인 집합인 것은 정확히 $\Gamma \nvdash_{\mathrm i} \bot$일 때이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Frm}$ and let $A$ be a formula.

1. (Glivenko's theorem) $\Gamma \vdash A$ if and only if $\Gamma \vdash_{\mathrm i} \neg\neg A$.
2. (Negated conclusions) $\Gamma \vdash \neg A$ if and only if $\Gamma \vdash_{\mathrm i} \neg A$.
3. (Consistency) $\Gamma \vdash \bot$ if and only if $\Gamma \vdash_{\mathrm i} \bot$. That is, $\Gamma$ is a consistent set if and only if $\Gamma \nvdash_{\mathrm i} \bot$.
:::

## 직관

직관주의 논리는 고전 논리보다 도출되는 것이 적습니다. 그렇다면 고전 논리의 증명은 직관주의의 눈에는 쓸모없는 것일까요? (1)은 그렇지 않다고 말합니다. 고전 논리로 $A$를 증명한 사람은 직관주의의 눈으로 보아도 무언가를 증명했습니다. 다만 그것은 $A$가 아니라 $\neg\neg A$, 곧 "$A$가 틀렸을 수는 없다"입니다. 한 사람의 "$A$를 증명했다"를 다른 사람의 말로 옮기는 번역기가 맨 앞에 $\neg\neg$를 붙이는 것 하나로 된다는 뜻입니다.

비유의 번역은 결론에만 합니다. 가정 $\Gamma$는 손대지 않습니다. 또 결론이 이미 부정이면 번역할 것도 없습니다. $\neg\neg\neg A$는 $\neg A$와 서로 도출되므로 (2)가 나옵니다. "~가 아니다" 꼴의 결론에서는 귀류법을 마음껏 써도 직관주의로 증명한 셈입니다.

증명에서 눈여겨볼 규칙은 $\bot\mathrm{C}$입니다. $\neg A$를 가정해 $\bot$에 이르렀을 때 고전 논리는 $A$를 적고 직관주의 논리는 $\neg\neg A$를 적습니다. 정리가 말하는 번역이 바로 이 자리에서 일어나고, 나머지 규칙은 [[intuitionistic-laws-of-negation|부정의 법칙]]에 의해 이중부정을 그대로 실어 나릅니다.

## 증명

:::idea
$(\Gamma_0, A) \in \mathrm{Der}$이면 $\Gamma_0 \vdash_{\mathrm i} \neg\neg A$임을 $\mathrm{Der}$에 대한 귀납으로 보인다. 결론 $\neg\neg A$가 부정이므로, 전제에서 얻은 $\neg\neg B$의 이중부정을 [[intuitionistic-laws-of-negation|부정의 법칙]]의 (4)로 벗겨 쓸 수 있다.
:::

:::hint
$\lor\mathrm{E}$에서는 $(A \lor B)$를 가정에 더해 놓고 경우를 나눈 뒤, $\neg\neg(A \lor B)$로 그 가정을 없앤다.
:::

:::hint
${\to}\mathrm{I}$에서는 $A$를 더해 $\neg\neg B$를 얻은 것을 $(\neg\neg A \to \neg\neg B)$로 바꾼 다음 [[intuitionistic-laws-of-negation|부정의 법칙]]의 (9)(iv)를 쓴다.
:::

:::proof
"직관주의 (k)"는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (k), "부정 (k)"는 [[intuitionistic-laws-of-negation|부정의 법칙]]의 (k)이다. 반사와 단조(직관주의 (3)(i)(ii))는 따로 적지 않고 쓴다. 집합 $\Gamma$와 논리식 $D$에서 $\Gamma \subseteq (\Gamma - \{D\}) \cup \{D\}$이므로, $\Gamma \vdash_{\mathrm i} E$이면 $(\Gamma - \{D\}) \cup \{D\} \vdash_{\mathrm i} E$이다. 이것을 (가)라 하자.

**(1)** $\Gamma \vdash_{\mathrm i} \neg\neg A$이면 직관주의 (1)에 의해 $\Gamma \vdash \neg\neg A$이고, [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)(iv)와 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (3)에 의해 $\Gamma \vdash A$이다.

거꾸로 방향을 위해, 판단 $(\Gamma_0, A)$의 성질 "$\Gamma_0 \vdash_{\mathrm i} \neg\neg A$"를 $P$로 두고 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (3)의 귀납을 쓴다. 공리 $(\{A\}, A)$에서는 부정 (2)(i)에 의해 $\{A\} \vdash_{\mathrm i} \neg\neg A$이다. 규칙의 전제가 $P$를 가진다고 하고, 전제의 맥락을 $\Gamma$, $\Delta$, $\Theta$로, 결론의 맥락을 $\Sigma$로 쓴다.

- $\land\mathrm{I}$: $\Sigma = \Gamma \cup \Delta$이고 $\Sigma \vdash_{\mathrm i} \neg\neg A$, $\Sigma \vdash_{\mathrm i} \neg\neg B$이다. 직관주의 (4)(i)과 부정 (9)(ii)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg(A \land B)$이다.
- $\land\mathrm{E}$: $\Sigma = \Gamma \vdash_{\mathrm i} \neg\neg(A \land B)$이다. 부정 (9)(i)과 직관주의 (4)(i)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg A$이고 $\Sigma \vdash_{\mathrm i} \neg\neg B$이다.
- $\lor\mathrm{I}$: $\Sigma = \Gamma$이다. 첫째 꼴에서는 $\Sigma \vdash_{\mathrm i} \neg\neg A$이므로 직관주의 (4)(ii)에 의해 $\Sigma \vdash_{\mathrm i} (\neg\neg A \lor \neg\neg B)$이고, 둘째 꼴에서는 $\Sigma \vdash_{\mathrm i} \neg\neg B$이므로 역시 $\Sigma \vdash_{\mathrm i} (\neg\neg A \lor \neg\neg B)$이다. 부정 (9)(v)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg(A \lor B)$이다.
- $\lor\mathrm{E}$: $\Sigma = \Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$이고 $\Sigma \vdash_{\mathrm i} \neg\neg(A \lor B)$이다. (가)에 의해 $\Sigma \cup \{A\} \vdash_{\mathrm i} \neg\neg C$, $\Sigma \cup \{B\} \vdash_{\mathrm i} \neg\neg C$이므로 직관주의 (4)(ii)의 둘째 문장에 의해 $\Sigma \cup \{(A \lor B)\} \vdash_{\mathrm i} \neg\neg C$이다. $\neg\neg C$는 $\neg C$의 부정이므로 부정 (4)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg C$이다.
- ${\to}\mathrm{I}$: $\Sigma = \Gamma - \{A\}$이고 (가)에 의해 $\Sigma \cup \{A\} \vdash_{\mathrm i} \neg\neg B$이다. $\Sigma \cup \{\neg\neg A\}$에서 $\neg\neg A$가 도출되고 $\Sigma \cup \{\neg\neg A\} \cup \{A\}$에서 $\neg\neg B$가 도출되므로 부정 (4)에 의해 $\Sigma \cup \{\neg\neg A\} \vdash_{\mathrm i} \neg\neg B$이다. 직관주의 (4)(iii)에 의해 $\Sigma \vdash_{\mathrm i} (\neg\neg A \to \neg\neg B)$이고, 부정 (9)(iv)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg(A \to B)$이다.
- ${\to}\mathrm{E}$: $\Sigma = \Gamma \cup \Delta$이고 $\Sigma \vdash_{\mathrm i} \neg\neg(A \to B)$, $\Sigma \vdash_{\mathrm i} \neg\neg A$이다. 부정 (9)(iii)에 의해 $\Sigma \vdash_{\mathrm i} (\neg\neg A \to \neg\neg B)$이고 직관주의 (4)(iii)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg B$이다.
- $\neg\mathrm{I}$: $\Sigma = \Gamma - \{A\}$이고 (가)에 의해 $\Sigma \cup \{A\} \vdash_{\mathrm i} \neg\neg\bot$이다. 부정 (2)(iii)에 의해 $\Sigma \cup \{A\} \vdash_{\mathrm i} \bot$이므로 $\Sigma \vdash_{\mathrm i} \neg A$이고, 부정 (2)(i)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg\neg A$이다.
- $\neg\mathrm{E}$: $\Sigma = \Gamma \cup \Delta$이고 $\Sigma \vdash_{\mathrm i} \neg\neg\neg A$, $\Sigma \vdash_{\mathrm i} \neg\neg A$이다. 직관주의 (4)(iv)에 의해 $\Sigma \vdash_{\mathrm i} \bot$이고, 직관주의 (4)(v)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg\bot$이다.
- $\bot\mathrm{I}$: $\Sigma = \Gamma \vdash_{\mathrm i} \neg\neg\bot$이다. 부정 (2)(iii)에 의해 $\Sigma \vdash_{\mathrm i} \bot$이고 직관주의 (4)(v)에 의해 $\Sigma \vdash_{\mathrm i} \neg\neg A$이다.
- $\bot\mathrm{C}$: $\Sigma = \Gamma - \{\neg A\}$이고 (가)를 $\neg A$에 쓰면 $\Sigma \cup \{\neg A\} \vdash_{\mathrm i} \neg\neg\bot$이다. 부정 (2)(iii)에 의해 $\Sigma \cup \{\neg A\} \vdash_{\mathrm i} \bot$이고, $\neg A$를 버리면(직관주의 (4)(iv)) $\Sigma \vdash_{\mathrm i} \neg\neg A$이다.

따라서 $\mathrm{Der}$의 모든 원소가 $P$를 가진다. $\Gamma \vdash A$이면 $(\Gamma_0, A) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있고, $\Gamma_0 \vdash_{\mathrm i} \neg\neg A$이므로 단조에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg A$이다.

**(2)** $\Gamma \vdash \neg A$이면 (1)에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg\neg A$이고 부정 (2)(ii)에 의해 $\Gamma \vdash_{\mathrm i} \neg A$이다. 거꾸로는 직관주의 (1)이다.

**(3)** $\Gamma \vdash \bot$이면 (1)에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg\bot$이고 부정 (2)(iii)에 의해 $\Gamma \vdash_{\mathrm i} \bot$이다. 거꾸로는 직관주의 (1)이다. 둘째 문장은 무모순의 정의 $\Gamma \nvdash \bot$을 이 동치로 바꾼 것이다.
:::

## 예시와 반례

:::example[진리표로 직관주의의 도출을 얻기]
$E = ((p_1 \to p_2) \lor (p_2 \to p_1))$은 항진식입니다. 할당 $v$에서 $p_2$의 값이 $T$이면 $(p_1 \to p_2)$를, $F$이면 $(p_2 \to p_1)$을 만족하기 때문입니다([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)). [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (5)에 의해 $\vdash E$이고, (1)에 의해 $\vdash_{\mathrm i} \neg\neg E$입니다. 직관주의의 규칙으로 도출을 직접 찾지 않고 [[tautology-and-satisfiable-formula|항진식]]인지만 확인해 얻은 결론입니다.
:::

:::example[부정된 결론에서 경우 나누기]
$\Gamma = \{(p_1 \to \neg p_2), (\neg p_1 \to \neg p_2)\}$이면 $\Gamma \vdash_{\mathrm i} \neg p_2$입니다. 고전 논리에서는 $(p_1 \lor \neg p_1)$로 경우를 나누어 $\Gamma \vdash \neg p_2$를 얻고, 결론이 부정이므로 (2)를 쓰면 됩니다. 직관주의 논리의 정리가 아닌 배중률을 썼지만 결론은 직관주의로 도출됩니다.
:::

:::counterexample[결론의 이중부정은 뺄 수 없다]
$A = (p_1 \lor \neg p_1)$이면 $\vdash A$이고, (1)이 말하는 대로 $\vdash_{\mathrm i} \neg\neg A$입니다. 그러나 [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (2)(i)에 의해 $\nvdash_{\mathrm i} A$입니다. (2)는 결론이 $\neg$로 시작하는 논리식일 때만 이중부정을 없애 줍니다.
:::

:::counterexample[이중부정을 안쪽에 붙이면]
$\vdash (p_1 \lor \neg p_1)$에서 이중부정을 맨 앞이 아니라 명제 변수 앞에 붙이면 $(\neg\neg p_1 \lor \neg\neg\neg p_1)$입니다. 이것은 직관주의로 도출되지 않습니다. 도출된다면 [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (1)에 의해 $\vdash_{\mathrm i} \neg\neg p_1$이거나 $\vdash_{\mathrm i} \neg\neg\neg p_1$이고, 어느 쪽이든 고전 논리의 정리가 되어 $p_1$이나 $\neg p_1$이 항진식이어야 합니다.
:::

## 확인 질문

:::check[$\Gamma \vdash_{\mathrm i} A$는 아니지만 $\Gamma \vdash A$이면, $\Gamma \cup \{\neg A\}$는 직관주의 논리에서 무모순일 수 있는가?]
아닙니다. $\Gamma \vdash A$이면 (1)에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg A$이고, 따라서 $\Gamma \cup \{\neg A\} \vdash_{\mathrm i} \bot$입니다. 고전 논리의 정리인데 직관주의로 도출되지 않는 $A$라도, 그 부정을 가정하는 것은 직관주의 논리에서도 모순입니다.
:::

:::check[$\vdash_{\mathrm i} \neg A$인지를 진리표로 정할 수 있는가?]
그렇습니다. (2)에 의해 $\vdash_{\mathrm i} \neg A$는 $\vdash \neg A$와 같고, [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (5)에 의해 이것은 $\neg A$가 항진식이라는 것, 곧 모든 할당이 $A$를 만족하지 않는다는 것과 같습니다.
:::

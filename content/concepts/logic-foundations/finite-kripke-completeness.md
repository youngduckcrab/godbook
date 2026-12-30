---
title: 직관주의 명제 논리의 유한 완전성
title_en: Finite Completeness of Intuitionistic Propositional Logic
aliases: [직관주의 논리의 완전성 정리, 크립키 완전성, 유한 모형 성질, 직관주의 진리 보조정리, Kripke completeness, finite model property, intuitionistic truth lemma]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "Φ-세계를 세계로, 포함을 순서로 삼으면 유한한 크립키 모형이 되고, 거기서 Φ 의 논리식이 참인 것은 정확히 그 세계의 원소일 때이다. 그래서 가정이 유한 개일 때 직관주의로 도출되는 것은 모든 크립키 모형에서 귀결인 것과 같고, 도출되지 않으면 세계의 개수에 미리 정한 한계가 있는 유한한 모형에서 이미 드러난다."
requires: [kripke-model, soundness-for-kripke-models, prime-sets-of-formulas, intuitionistic-natural-deduction, propositional-formula, partial-order, subformula-and-occurring-variables, finite-set, well-ordering-principle, subset-of-finite-set, tautology-and-satisfiable-formula, truth-assignment]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Canonical Model 절(intuitionistic logic), content/intuitionistic-logic/soundness-completeness/canonical-model.tex:13–57; The Truth Lemma 절, content/intuitionistic-logic/soundness-completeness/truth-lemma.tex:16–70; The Completeness Theorem 절, content/intuitionistic-logic/soundness-completeness/completeness-thm.tex:13–28; Decidability 절의 유한한 모형에 관한 정리의 진술, content/intuitionistic-logic/soundness-completeness/decidability.tex:19–21"
    checked: original
    note: "출처는 자연수의 유한열을 세계로 하고 열마다 prime 인 집합을 붙인 무한한 모형을 쓰며, 진리 보조정리의 부정의 경우를 연습으로 남긴다. 이 항목은 Φ-세계 자신을 세계로, 포함을 순서로 삼아 모형이 처음부터 유한하고, 부정의 경우도 적었다. 출처의 유한한 모형에 관한 정리에서는 진술만 견주었고, 출처의 증명은 따르지 않았다. 출처의 완전성 정리는 가정의 집합이 무한해도 되고, 이 항목은 유한한 경우만 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이며, 크립키 모형, $\Vdash$는 [[kripke-model|크립키 모형]]의 것이다. "부분논리식에 대해 닫혀 있다", $\operatorname{Sub}[\Gamma]$, Φ-세계는 [[prime-sets-of-formulas|Φ-세계와 늘리기]]의 것이다. 세계의 집합이 유한집합인 크립키 모형을 **유한한** 크립키 모형이라 한다.

**Φ-세계의 모형.** $\Phi$가 부분논리식에 대해 닫힌 논리식의 유한집합일 때, Φ-세계 전체의 집합을 $W_\Phi$라 하고, 모든 명제 변수 $p$에서 $V_\Phi(p) = \{\Delta \in W_\Phi : p \in \Delta\}$로 두어
$$\mathcal{K}_\Phi = (W_\Phi, \subseteq, V_\Phi)$$
라 한다.

1. (진리 보조정리) $\mathcal{K}_\Phi$는 유한한 크립키 모형이고 세계의 개수는 $2^{|\Phi|}$ 이하이다. 모든 $B \in \Phi$와 모든 $\Delta \in W_\Phi$에서 $\mathcal{K}_\Phi, \Delta \Vdash B$인 것은 정확히 $B \in \Delta$일 때이다.
2. (유한한 반례 모형) $\Gamma$가 논리식의 유한집합이고 $\Gamma \nvdash_{\mathrm i} A$라 하자. $\Phi = \operatorname{Sub}[\Gamma \cup \{A\}]$이면 $\mathcal{K}_\Phi$의 어떤 세계 $\Delta$에서 $\Delta \Vdash \Gamma$이고 $\Delta \nVdash A$이다.
3. (유한 완전성) $\Gamma$가 논리식의 유한집합이고 $A$가 논리식이며 $\Phi = \operatorname{Sub}[\Gamma \cup \{A\}]$이면 다음 넷은 서로 동치이다.
   - (a) $\Gamma \vdash_{\mathrm i} A$
   - (b) $\Gamma \Vdash A$
   - (c) 모든 유한한 크립키 모형의 모든 세계 $w$에서, $w \Vdash \Gamma$이면 $w \Vdash A$이다.
   - (d) 세계의 개수가 $2^{|\Phi|}$ 이하인 모든 유한한 크립키 모형의 모든 세계 $w$에서, $w \Vdash \Gamma$이면 $w \Vdash A$이다.
:::

:::english
A Kripke model is called **finite** if its set of worlds is finite.

**The model of prime subsets.** Let $\Phi$ be a finite set of formulas closed under subformulas. Let $W_\Phi$ be the set of all prime subsets of $\Phi$, put $V_\Phi(p) = \{\Delta \in W_\Phi : p \in \Delta\}$ for every propositional variable $p$, and
$$\mathcal{K}_\Phi = (W_\Phi, \subseteq, V_\Phi).$$

1. (Truth lemma) $\mathcal{K}_\Phi$ is a finite Kripke model with at most $2^{|\Phi|}$ worlds. For all $B \in \Phi$ and all $\Delta \in W_\Phi$, we have $\mathcal{K}_\Phi, \Delta \Vdash B$ if and only if $B \in \Delta$.
2. (Finite countermodels) Let $\Gamma$ be a finite set of formulas with $\Gamma \nvdash_{\mathrm i} A$, and let $\Phi = \operatorname{Sub}[\Gamma \cup \{A\}]$. Then $\Delta \Vdash \Gamma$ and $\Delta \nVdash A$ for some world $\Delta$ of $\mathcal{K}_\Phi$.
3. (Finite completeness) If $\Gamma$ is a finite set of formulas, $A$ is a formula and $\Phi = \operatorname{Sub}[\Gamma \cup \{A\}]$, then the following four are equivalent.
   - (a) $\Gamma \vdash_{\mathrm i} A$
   - (b) $\Gamma \Vdash A$
   - (c) For every world $w$ of every finite Kripke model, $w \Vdash \Gamma$ implies $w \Vdash A$.
   - (d) For every world $w$ of every finite Kripke model with at most $2^{|\Phi|}$ worlds, $w \Vdash \Gamma$ implies $w \Vdash A$.
:::

## 직관

건전성은 반례 모형이 있으면 도출이 없다고 말합니다. 그렇다면 도출이 없을 때는 언제나 반례 모형이 있을까요? 없다면, 도출도 찾지 못하고 반례도 찾지 못한 채 영영 답을 모르는 논리식이 있을 수 있습니다. 완전성은 그런 틈이 없다고 말합니다.

반례 모형을 만드는 재료는 논리식뿐입니다. 앞 항목의 Φ-세계가 그대로 세계가 됩니다. 세계란 "여기서 참인 것의 목록"이니, 목록 자체를 세계로 삼는 것입니다. 목록이 늘어나는 것이 위로 올라가는 것이고, 명제 변수는 목록에 있을 때 참이라고 정합니다. 남은 일은 복잡한 논리식도 목록에 있을 때 정확히 참이 되는지 확인하는 것이고, 이것이 진리 보조정리입니다.

이 확인에서 어려운 쪽은 조건문과 부정입니다. $(B \to C)$가 목록에 없으면 $B$가 참이고 $C$가 참이 아닌 위의 세계를 실제로 내놓아야 합니다. Φ-세계와 늘리기의 (5)가 그런 세계를 만들어 줍니다.

(d)는 한계를 숫자로 줍니다. 논리식을 하나 정하면 살펴볼 모형의 크기가 미리 정해집니다. 세계의 이름은 결과를 바꾸지 않고, $\Gamma$와 $A$가 참인지는 거기에 나오는 유한 개의 명제 변수의 $V$에만 달려 있으므로, 원리로는 유한 번의 확인으로 직관주의로 도출되는지를 정할 수 있습니다. 비유하면 잃어버린 물건이 있을 만한 방의 수가 처음부터 정해져 있는 것입니다. 다만 $2^{|\Phi|}$은 금방 커지므로, 이 한계가 실제로 빠른 방법을 주는 것은 아닙니다.

## 증명

:::idea
(1)은 논리식에 대한 귀납이다. [[prime-sets-of-formulas|Φ-세계와 늘리기]]의 (2)가 논리곱, 논리합을 처리하고, (5)가 조건문과 부정에서 위의 세계를 내준다. (2)는 $\Gamma$를 Φ-세계로 늘린 것이고, (3)은 건전성과 (2)를 이어 놓은 것이다.
:::

:::hint
귀납으로 보일 성질은 "$B \in \Phi$이면 모든 Φ-세계 $\Delta$에서 $\Delta \Vdash B$와 $B \in \Delta$가 같다"이다. 위의 세계에서도 귀납 가정을 써야 하므로 $\Delta$를 고정하지 않는다.
:::

:::proof
"모형 (k)"는 [[kripke-model|크립키 모형]]의 (k), "세계 (k)"는 [[prime-sets-of-formulas|Φ-세계와 늘리기]]의 (k)이다.

**(1)** 세계 (4)에 의해 $W_\Phi$는 공집합이 아닌 유한집합이고 원소의 개수는 $2^{|\Phi|}$ 이하이다. [[partial-order|부분순서]]의 (6)(iii)에 의해 $(W_\Phi, \subseteq)$는 부분순서집합이다. $\Delta \in V_\Phi(p)$이고 $\Delta \subseteq \Delta'$이면 $p \in \Delta'$이므로 $\Delta' \in V_\Phi(p)$이다. 따라서 $\mathcal{K}_\Phi$는 크립키 모형이다.

논리식 $B$의 성질 "$B \in \Phi$이면, 모든 $\Delta \in W_\Phi$에서 $\Delta \Vdash B$인 것은 정확히 $B \in \Delta$일 때이다"를 논리식에 대한 귀납([[propositional-formula|명제 논리식]]의 (2))으로 보인다. $\Phi$가 부분논리식에 대해 닫혀 있으므로, 아래의 복합 논리식이 $\Phi$의 원소이면 그것을 이루는 $B$, $C$도 $\Phi$의 원소이고 귀납 가정의 결론을 쓸 수 있다.

- $\bot \in \Phi$일 때: 모형 (1)(i)에 의해 $\Delta \nVdash \bot$이고 세계 (2)(i)에 의해 $\bot \notin \Delta$이다.
- $p_n \in \Phi$일 때: $\Delta \Vdash p_n$은 $\Delta \in V_\Phi(p_n)$, 곧 $p_n \in \Delta$와 같다.
- $(B \land C) \in \Phi$일 때: 모형 (1)(ii)와 귀납 가정에 의해 $\Delta \Vdash (B \land C)$는 $B \in \Delta$이고 $C \in \Delta$라는 것과 같고, 세계 (2)(ii)에 의해 $(B \land C) \in \Delta$와 같다.
- $(B \lor C) \in \Phi$일 때: 모형 (1)(iii)과 귀납 가정에 의해 $\Delta \Vdash (B \lor C)$는 $B \in \Delta$이거나 $C \in \Delta$라는 것과 같고, 세계 (2)(iii)에 의해 $(B \lor C) \in \Delta$와 같다.
- $(B \to C) \in \Phi$일 때: $(B \to C) \in \Delta$라 하자. $\Delta \subseteq \Delta'$이고 $\Delta' \Vdash B$인 $\Delta' \in W_\Phi$에서 귀납 가정에 의해 $B \in \Delta'$이고, $(B \to C) \in \Delta'$이므로 세계 (2)(iv)에 의해 $C \in \Delta'$이며, 귀납 가정에 의해 $\Delta' \Vdash C$이다. 따라서 $\Delta \Vdash (B \to C)$이다. 거꾸로 $(B \to C) \notin \Delta$라 하자. 세계 (5)(i)에 의해 $\Delta \subseteq \Delta'$, $B \in \Delta'$, $C \notin \Delta'$인 $\Delta' \in W_\Phi$가 있고, 귀납 가정에 의해 $\Delta' \Vdash B$, $\Delta' \nVdash C$이다. 따라서 $\Delta \nVdash (B \to C)$이다.
- $\neg B \in \Phi$일 때: $\neg B \in \Delta$라 하자. $\Delta \subseteq \Delta'$인 $\Delta' \in W_\Phi$에서 $\neg B \in \Delta'$이므로 세계 (2)(iv)에 의해 $B \notin \Delta'$이고, 귀납 가정에 의해 $\Delta' \nVdash B$이다. 따라서 $\Delta \Vdash \neg B$이다. 거꾸로 $\neg B \notin \Delta$라 하자. 세계 (5)(ii)에 의해 $\Delta \subseteq \Delta'$이고 $B \in \Delta'$인 $\Delta' \in W_\Phi$가 있고, 귀납 가정에 의해 $\Delta' \Vdash B$이다. 따라서 $\Delta \nVdash \neg B$이다.

**(2)** $\Gamma \cup \{A\}$는 유한집합이므로 세계 (1)에 의해 $\Phi$는 부분논리식에 대해 닫힌 유한집합이고 $\Gamma \cup \{A\} \subseteq \Phi$이다. $\Gamma \nvdash_{\mathrm i} A$이므로 세계 (3)에 의해 $\Gamma \subseteq \Delta$이고 $\Delta \nvdash_{\mathrm i} A$인 $\Delta \in W_\Phi$가 있다. $\Gamma$의 원소는 $\Phi$와 $\Delta$의 원소이므로 (1)에 의해 $\Delta \Vdash \Gamma$이다. $\Delta \nvdash_{\mathrm i} A$이므로 세계 (2)(i)에 의해 $A \notin \Delta$이고, (1)에 의해 $\Delta \nVdash A$이다.

**(3)** (a)이면 (b)인 것은 [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)이다. (b)이면 (c)이고 (c)이면 (d)인 것은 살펴보는 모형이 줄어드는 것뿐이다. (d)이고 $\Gamma \nvdash_{\mathrm i} A$라 하면, (1)과 (2)에 의해 세계의 개수가 $2^{|\Phi|}$ 이하인 유한한 크립키 모형 $\mathcal{K}_\Phi$의 세계 $\Delta$에서 $\Delta \Vdash \Gamma$이고 $\Delta \nVdash A$가 되어 어긋난다. 따라서 (d)이면 (a)이다.
:::

## 예시와 반례

:::example[배중률의 모형을 정리가 만들어 준다]
$\Gamma = \emptyset$, $A = (p_1 \lor \neg p_1)$이면 $\Phi = \{p_1, \neg p_1, A\}$이고 Φ-세계는 $\emptyset$, $\{p_1, A\}$, $\{\neg p_1, A\}$ 셋입니다. $\emptyset$은 나머지 둘에 포함되고, 나머지 둘은 서로 포함되지 않습니다. $V_\Phi(p_1) = \{\{p_1, A\}\}$이므로 이것은 한 세계에서 두 갈래로 갈라지는 모형이고, $\emptyset \nVdash A$입니다. 세계가 둘인 모형으로도 배중률의 반례를 만들 수 있으므로, $\mathcal{K}_\Phi$가 가장 작은 반례 모형인 것은 아닙니다.
:::

:::example[유한한 모형만 보고 도출을 얻기]
$E$가 [[tautology-and-satisfiable-formula|항진식]]이면 $\vdash_{\mathrm i} \neg\neg E$입니다. (3)의 (c)를 확인합니다. 유한한 크립키 모형의 세계 $w$와 $w \preceq u$인 $u$를 잡습니다. $u$의 위에 있는 세계 $x$ 가운데 $x$의 위에 있는 세계의 개수가 가장 적은 것이 있고([[well-ordering-principle|정렬 원리]]의 3), 그것을 $u'$라 합시다. $u' \preceq y$이고 $u' \ne y$이면 $y$의 위에 있는 세계는 모두 $u'$의 위에 있지만 $u'$는 $y$의 위에 있지 않으므로 $y$ 쪽의 개수가 더 적어져([[subset-of-finite-set|유한집합의 부분집합]]의 2) 어긋납니다. 그래서 $u'$의 위에 있는 세계는 $u'$뿐이고, [[kripke-model|크립키 모형]]의 (5)와 (3)에 의해 $u'$에서의 참은 [[truth-assignment|할당]] 하나의 만족과 같으므로 $u' \Vdash E$입니다. [[kripke-model|크립키 모형]]의 (4)(ii)에 의해 $w \Vdash \neg\neg E$입니다. 유한하다는 것은 꼭대기 $u'$를 잡는 데 쓰였습니다.
:::

:::counterexample[세계의 개수를 하나로 줄이면]
(d)의 한계를 $1$로 바꾸면 (a)와 같지 않습니다. 세계가 하나인 모형에서는 [[kripke-model|크립키 모형]]의 (3)에 의해 모든 항진식이 참이므로 $(p_1 \lor \neg p_1)$도 참이지만, [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (3)(i)에 의해 이것은 직관주의로 도출되지 않습니다.
:::

:::counterexample[전순서인 모형만으로는 모자란다]
(c)의 "모든 유한한 크립키 모형"을 "순서가 전순서인 모든 유한한 크립키 모형"으로 바꾸어도 (a)와 같지 않습니다. $((p_1 \to p_2) \lor (p_2 \to p_1))$은 [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (4)(ii)에 의해 그런 모형의 모든 세계에서 참이지만, 같은 항목의 (3)(vii)에 의해 도출되지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $B \in \Phi$라는 조건을 빼면 어떻게 되는가?]
거짓이 됩니다. $\Phi = \{p_1\}$이면 Φ-세계는 $\emptyset$과 $\{p_1\}$이고, $\{p_1\} \Vdash (p_1 \land p_1)$이지만 $(p_1 \land p_1) \notin \{p_1\}$입니다. $\Phi$에 없는 명제 변수 $p_2$는 모든 Φ-세계에서 참이 아닌데, 이때는 원소도 아니어서 우연히 맞습니다.
:::

:::check[$\Gamma = \emptyset$, $A = \bot$일 때 (2)의 모형은 무엇인가?]
$\Phi = \{\bot\}$이고 부분집합은 $\emptyset$과 $\{\bot\}$입니다. $\{\bot\}$은 (무모순)을 만족하지 않으므로 Φ-세계는 $\emptyset$ 하나입니다. $\mathcal{K}_\Phi$는 세계가 하나이고 모든 명제 변수가 참이 아닌 모형이며, $\emptyset \nVdash \bot$입니다.
:::

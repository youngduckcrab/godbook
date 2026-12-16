---
title: 도출 가능성, 정리, 무모순
title_en: Derivability, Theorems, and Consistency
aliases: [도출 가능, 도출된다, 자연연역의 정리, 모순인 집합, 무모순인 집합, derivable, derivability, theorem of natural deduction, consistent, inconsistent]
kind: definition
field: logic-foundations
msc: ["03F03", "03B05"]
level: undergrad
summary: 명제 논리식의 집합 Γ 와 논리식 A 에 대해, Γ 의 어떤 유한 부분집합을 맥락으로 하는 판단 (Γ₀, A) 가 자연연역에서 도출될 때 A 가 Γ 에서 도출된다고 하고 Γ ⊢ A 로 쓴다. 공집합에서 도출되는 논리식을 정리, ⊥ 가 도출되는 집합을 모순인 집합, 그렇지 않은 집합을 무모순인 집합이라 한다.
requires: [natural-deduction-propositional, propositional-formula, finite-set, set, subset, countably-infinite-set, natural-numbers-are-infinite]
sources:
  - ref: open-logic-project-text
    loc: "Proof-Theoretic Notions 절, Definition Theorems, Definition Derivability, Definition Consistency, content/first-order-logic/natural-deduction/proof-theoretic-notions.tex:20–51; 같은 절의 유한집합 표기 문단, proof-theoretic-notions.tex:103; Derivations 절, Definition Derivation 의 마지막 문단, content/first-order-logic/natural-deduction/derivations.tex:39–42"
    checked: original
    note: "proof-theoretic-notions.tex 는 \\iftag{FOL} 로 1차판과 명제판이 갈리고, 이 항목은 FOL 태그를 끈 명제판을 읽었다(그 판에서 출처의 'sentence' 는 논리식이다). 출처는 Γ ⊢ A 를 '결론이 A 이고 모든 가정이 버려졌거나 Γ 에 드는 도출이 있다'로(39–45행), 정리를 '모든 가정이 버려진 도출이 있다'로(32–37행), 모순인 집합을 Γ ⊢ ⊥ 로(47–51행) 정의한다. 이 항목은 도출(출처의 나무)을 natural-deduction-propositional 의 도출되는 판단으로 바꾸어, '버려지지 않은 가정이 Γ 에 든다'를 '맥락이 Γ 의 유한 부분집합이다'로 적었다. 출처는 103행에서 Γ = {A₁, …, A_k} 일 때 Γ ⊢ B 를 A₁, …, A_k ⊢ B 로 줄여 쓴다고 적고, 이 항목의 유한 표기가 같은 줄임이다. (1)과 (2)는 이 항목이 정의에서 바로 끌어낸 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식, $\mathrm{Frm}$, $\bot$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, 판단, 맥락, $\mathrm{Der}$는 [[natural-deduction-propositional|명제 논리의 자연연역]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합(유한집합이 아니어도 된다)이고 $A$, $B$는 논리식이다.

**도출된다.** $\Gamma$의 유한 부분집합 $\Gamma_0$으로서 $(\Gamma_0, A) \in \mathrm{Der}$인 것이 있을 때 $A$가 $\Gamma$에서 **도출된다**(is derivable from $\Gamma$)고 하고 $\Gamma \vdash A$로 쓴다. 그런 $\Gamma_0$이 없으면 $\Gamma \nvdash A$로 쓴다.

**정리.** $\emptyset \vdash A$일 때 $A$를 (자연연역의) **정리**(theorem)라 하고 $\vdash A$로 쓴다. 이 "정리"는 논리식에 붙는 이름이고, 이 사이트의 항목 종류인 정리와 다른 말이다.

**유한 표기.** $k \ge 1$이고 $A_1, \dots, A_k$가 논리식일 때 $\{A_1, \dots, A_k\} \vdash B$를 $A_1, \dots, A_k \vdash B$로도 쓴다.

**무모순.** $\Gamma \vdash \bot$일 때 $\Gamma$를 **모순인 집합**(inconsistent set)이라 하고, $\Gamma \nvdash \bot$일 때 $\Gamma$를 **무모순인 집합**(consistent set)이라 한다. 이 "모순"은 논리식의 집합에 붙는 성질이고, [[proof-by-contradiction|귀류법]]에서 이끌어 내는 명제 $C \land (\lnot C)$를 부르는 이름과 다르다.

다음이 성립한다.

1. (도출되는 판단) $(\Gamma_0, A) \in \mathrm{Der}$이면 $\Gamma_0 \vdash A$이다.
2. (정리) $\vdash A$인 것은 정확히 $(\emptyset, A) \in \mathrm{Der}$일 때이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Frm}$ (not necessarily finite) and let $A$, $B$ be formulas. $A$ is **derivable from** $\Gamma$, written $\Gamma \vdash A$, if $(\Gamma_0, A) \in \mathrm{Der}$ for some finite subset $\Gamma_0$ of $\Gamma$; otherwise we write $\Gamma \nvdash A$. If $\emptyset \vdash A$, then $A$ is a **theorem** (of natural deduction), written $\vdash A$; this "theorem" is a name attached to formulas, not the kind of entry on this site. For $k \ge 1$ we also write $A_1, \dots, A_k \vdash B$ for $\{A_1, \dots, A_k\} \vdash B$. The set $\Gamma$ is **inconsistent** if $\Gamma \vdash \bot$ and **consistent** if $\Gamma \nvdash \bot$; this is a property of sets of formulas, different from the contradiction $C \land (\lnot C)$ reached in a proof by contradiction. Then:

1. If $(\Gamma_0, A) \in \mathrm{Der}$, then $\Gamma_0 \vdash A$.
2. $\vdash A$ if and only if $(\emptyset, A) \in \mathrm{Der}$.
:::

## 직관

판단 $(\Gamma_0, A)$의 맥락은 늘 유한집합이지만, 수학에서는 가정이 무한히 많은 상황도 다룹니다. 예컨대 명제 변수 전체 $\{p_1, p_2, \dots\}$를 한꺼번에 가정하는 경우가 그렇습니다. $\Gamma \vdash A$는 그런 $\Gamma$에서도 쓸 수 있도록, "$\Gamma$에서 유한 개의 가정을 골라 쓰는 도출이 있다"는 것을 말합니다. 한 번의 도출이 쓰는 가정은 유한 개이고, 나머지 가정은 쓰지 않아도 됩니다.

비유하면 $\Gamma$는 도서관의 책 전체이고 도출은 한 편의 보고서입니다. 보고서는 도서관에서 몇 권만 빌려 인용합니다. "$\Gamma$에서 도출된다"는 "이 도서관의 책만 인용해서 쓸 수 있는 보고서가 있다"는 뜻이고, 빌린 몇 권이 맥락 $\Gamma_0$입니다. 정리는 아무 책도 인용하지 않는 보고서이고, 모순인 집합은 그 책들로 $\bot$을 쓸 수 있는 도서관입니다.

무모순은 "$\bot$이 도출되지 않는다"는 부정 명제입니다. 어떤 집합이 모순이라는 것은 도출 하나를 보이면 되지만, 무모순이라는 것은 모든 도출을 살펴야 하므로 이 항목의 정의만으로는 보이기 어렵습니다.

## 성질의 증명

:::proof
**(1)** $\Gamma_0 \subseteq \Gamma_0$이고, [[natural-deduction-propositional|명제 논리의 자연연역]]의 (6)에 의해 $\Gamma_0$은 유한집합이다. 따라서 $\Gamma_0$ 자신이 정의의 유한 부분집합이 되어 $\Gamma_0 \vdash A$이다.

**(2)** $\emptyset$에는 원소가 없으므로 $\Gamma_0 \subseteq \emptyset$이면 $\Gamma_0$에도 원소가 없어 $\Gamma_0 = \emptyset$이다([[subset]], [[set]]). 따라서 $\emptyset \vdash A$인 것은 정확히 $(\emptyset, A) \in \mathrm{Der}$일 때이다($\emptyset$은 원소를 $0$개 갖는 유한집합이다. [[finite-set]]의 (F2)).
:::

## 예시와 반례

:::example[조건문 하나가 정리인 것]
$(\{p_1\}, p_1)$은 공리이고, 여기에 버리는 가정 $p_1$로 ${\to}\mathrm{I}$를 쓰면 $\{p_1\} - \{p_1\} = \emptyset$이므로 $(\emptyset, (p_1 \to p_1))$을 얻습니다. 이 두 판단의 목록은 도출이므로 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (5)에 의해 $(\emptyset, (p_1 \to p_1)) \in \mathrm{Der}$이고, (2)에 의해 $\vdash (p_1 \to p_1)$입니다.
:::

:::example[모순인 두 원소 집합]
$\Gamma = \{p_1, \neg p_1\}$은 모순인 집합입니다. 공리 $(\{\neg p_1\}, \neg p_1)$과 $(\{p_1\}, p_1)$에 $\neg\mathrm{E}$를 쓰면 $(\{\neg p_1\} \cup \{p_1\}, \bot) = (\{p_1, \neg p_1\}, \bot)$이 도출되므로, $\Gamma_0 = \Gamma$로 $\Gamma \vdash \bot$입니다. $\Gamma$를 부분집합으로 갖는 $\mathrm{Frm}$의 부분집합 $\Delta$도 같은 $\Gamma_0$을 써서 $\Delta \vdash \bot$이므로 모순인 집합입니다.
:::

:::counterexample[맥락이 될 수 없는 집합에서의 도출]
$\Gamma = \mathrm{Frm}$이면 $\Gamma \vdash p_1$입니다. $\Gamma_0 = \{p_1\}$은 $\mathrm{Frm}$의 유한 부분집합이고 $(\{p_1\}, p_1)$은 공리이기 때문입니다. 그러나 $(\mathrm{Frm}, p_1)$은 판단이 아니므로 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (6)에 의해 $\mathrm{Der}$의 원소가 아닙니다. [[propositional-formula|명제 논리식]]의 (4)에 의해 $\mathrm{Frm}$은 가산 무한이고, [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (3)에 의해 무한집합이어서 맥락이 될 수 없습니다. 그래서 "$\Gamma \vdash A$"를 "$(\Gamma, A) \in \mathrm{Der}$"로 바꿔 읽으면 틀립니다. $\Gamma$가 무한집합이면 뒤의 것은 늘 거짓입니다.
:::

## 확인 질문

:::check[$\{\bot\}$은 모순인 집합인가?]
그렇습니다. $(\{\bot\}, \bot)$은 공리이므로 $\mathrm{Der}$의 원소이고, $\Gamma_0 = \{\bot\}$으로 $\{\bot\} \vdash \bot$입니다.
:::

:::check[$\{p_2\} \vdash (p_1 \to p_1)$인가? 그때 쓰는 유한 부분집합은 무엇인가?]
그렇습니다. $(\emptyset, (p_1 \to p_1)) \in \mathrm{Der}$이고 $\emptyset$은 $\{p_2\}$의 유한 부분집합이므로 $\Gamma_0 = \emptyset$을 씁니다. $\Gamma \vdash A$는 $\Gamma$의 원소를 모두 쓸 것을 요구하지 않습니다.
:::

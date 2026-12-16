---
title: 도출 가능성의 구조적 성질
title_en: Structural Properties of Derivability
aliases: [도출 가능성의 반사성, 도출 가능성의 단조성, 도출 가능성의 추이성, 도출 가능성의 유한성, 도출의 콤팩트성, 연역 정리, 규칙의 도출 가능성 판, reflexivity of derivability, monotonicity of derivability, transitivity of derivability, finiteness of derivability, deduction theorem]
kind: proposition
field: logic-foundations
msc: ["03F03", "03B05"]
level: undergrad
summary: 명제 논리의 자연연역에서 도출 가능성 ⊢ 는 반사적이고(A ∈ Γ 이면 Γ ⊢ A) 단조이며 추이적이다. Γ ⊢ A 는 Γ 의 어떤 유한 부분집합에서 A 가 도출된다는 것과 같고, 그래서 모든 유한 부분집합이 무모순이면 Γ 도 무모순이다. 자연연역의 열 가지 규칙은 ⊢ 에 대해서도 그대로 성립하고, Γ ∪ {A} ⊢ B 와 Γ ⊢ A → B 는 같다(연역 정리).
requires: [derivability-and-consistency, natural-deduction-propositional, propositional-formula, finite-set, subset-of-finite-set, adding-or-removing-an-element, set-operations, subset, mathematical-induction, number-of-elements-is-unique, string-of-symbols]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Proof-Theoretic Notions 절, Proposition Reflexivity, Proposition Monotonicity, Proposition Transitivity 와 그 뒤의 두 문단, Proposition Compactness, content/first-order-logic/natural-deduction/proof-theoretic-notions.tex:53–108, 136–157; Rules of N2c and N2i 표, content/proof-theory/natural-deduction/rules-N2.tex:9–109; Derivability and the Propositional Connectives 절, content/first-order-logic/natural-deduction/provability-propositional.tex:26–131; Derivations 절의 예, content/first-order-logic/natural-deduction/derivations.tex:45–108; The Deduction Theorem 절(공리 체계), Theorem Deduction Theorem, content/first-order-logic/axiomatic-deduction/deduction-theorem.tex:49–52"
    checked: original
    note: "proof-theoretic-notions.tex 는 FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Proposition Reflexivity(53–61행), (2)는 Monotonicity(64–73행), (3)은 Transitivity(75–101행)이고, 출처도 (3)을 →I 다음 →E 로 증명한다(87–98행의 나무). (4)는 출처가 105–108행에서 'A₁, …, A_n ⊢ B 이고 모든 i 에서 Γ ⊢ A_i 이면 Γ ⊢ B' 라고 증명 없이 적는 것을 Δ 가 아무 집합인 꼴로 적고 원소의 개수에 대한 귀납으로 증명했다. (5)는 출처의 Proposition Compactness(136–157행)이다. 출처는 그 (1)을 '도출은 유한하므로 버려지지 않은 가정이 유한 개'로 증명하는데, 이 사이트에서는 맥락이 유한집합이라는 것이 판단의 정의에 들어 있어 (5)는 정의에서 바로 나온다. (6)은 N2 의 규칙 표(rules-N2.tex)의 각 규칙을 맥락 대신 도출 가능성으로 옮긴 것이고, 출처의 Proposition (provability-propositional.tex:26–131)은 이 규칙들의 맥락을 특정한 유한집합으로 둔 꼴(예: 'A ∧ B ⊢ A', 'A, A → B ⊢ B')을 진술한다. (7)은 출처가 공리 체계 장에서 'Deduction Theorem' 으로 진술하는 것(deduction-theorem.tex:49–52, 그 장의 도출 가능성에 대한 진술)과 같은 꼴이다. 출처의 자연연역 장(content/first-order-logic/natural-deduction/)에서 'deduction theorem', 'Deduction', '\\Proves !A \\lif !B' 로 찾으면 provability-propositional.tex:99 의 '¬A ⊢ A → B', 'B ⊢ A → B' 만 나온다. 예 '추이로 잇기'의 두 단계는 출처의 'A ∧ B ⊢ B'(provability-propositional.tex:28–29)와 버리는 가정 없이 쓰는 조건문 도입(derivations.tex:98–107)과 같은 발상이고, 예 '연역 정리를 두 번'의 둘째 단계 {p₁} ⊢ (p₂ → (p₁ ∧ p₂))는 출처 derivations.tex:89–94 의 'C ⊢ D → (C ∧ D)' 와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식, $\bot$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\mathrm{Der}$와 그 규칙의 이름($\land\mathrm{I}$ 등)은 [[natural-deduction-propositional|명제 논리의 자연연역]]의 것이며, $\vdash$, 무모순, 모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 아래에서 $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Frm}$의 부분집합(유한집합이 아니어도 된다)이고 $A$, $B$, $C$는 논리식이다.

1. (반사) $A \in \Gamma$이면 $\Gamma \vdash A$이다.
2. (단조) $\Gamma \subseteq \Delta$이고 $\Gamma \vdash A$이면 $\Delta \vdash A$이다.
3. (추이) $\Gamma \vdash A$이고 $\Delta \cup \{A\} \vdash B$이면 $\Gamma \cup \Delta \vdash B$이다. 특히 $\Gamma \vdash A$이고 $\Gamma \cup \{A\} \vdash B$이면 $\Gamma \vdash B$이다.
4. (여러 가정의 추이) $\Delta$의 모든 원소 $D$에 대해 $\Gamma \vdash D$이고 $\Delta \vdash B$이면 $\Gamma \vdash B$이다.
5. (유한성) $\Gamma \vdash A$인 것은 정확히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에 대해 $\Gamma_0 \vdash A$일 때이다. 따라서 $\Gamma$가 모순인 집합이면 $\Gamma$의 어떤 유한 부분집합이 모순인 집합이고, $\Gamma$의 유한 부분집합이 모두 무모순이면 $\Gamma$는 무모순이다.
6. (규칙의 $\vdash$ 판)
   - (i) ($\land$) $\Gamma \vdash A$이고 $\Delta \vdash B$이면 $\Gamma \cup \Delta \vdash (A \land B)$이다. $\Gamma \vdash (A \land B)$이면 $\Gamma \vdash A$이고 $\Gamma \vdash B$이다.
   - (ii) ($\lor$) $\Gamma \vdash A$이면 $\Gamma \vdash (A \lor B)$이고, $\Gamma \vdash B$이면 $\Gamma \vdash (A \lor B)$이다. $\Gamma \vdash (A \lor B)$, $\Delta \cup \{A\} \vdash C$, $\Theta \cup \{B\} \vdash C$이면 $\Gamma \cup \Delta \cup \Theta \vdash C$이다.
   - (iii) ($\to$) $\Gamma \cup \{A\} \vdash B$이면 $\Gamma \vdash (A \to B)$이다. $\Gamma \vdash (A \to B)$이고 $\Delta \vdash A$이면 $\Gamma \cup \Delta \vdash B$이다.
   - (iv) ($\neg$) $\Gamma \cup \{A\} \vdash \bot$이면 $\Gamma \vdash \neg A$이다. $\Gamma \vdash \neg A$이고 $\Delta \vdash A$이면 $\Gamma \cup \Delta \vdash \bot$이다.
   - (v) ($\bot$) $\Gamma \vdash \bot$이면 $\Gamma \vdash A$이다. $\Gamma \cup \{\neg A\} \vdash \bot$이면 $\Gamma \vdash A$이다.
7. (연역 정리) $\Gamma \cup \{A\} \vdash B$인 것은 정확히 $\Gamma \vdash (A \to B)$일 때이다.
:::

:::english
Let $\Gamma, \Delta, \Theta \subseteq \mathrm{Frm}$ (not necessarily finite) and let $A, B, C$ be formulas. Then:

1. (Reflexivity) If $A \in \Gamma$, then $\Gamma \vdash A$.
2. (Monotonicity) If $\Gamma \subseteq \Delta$ and $\Gamma \vdash A$, then $\Delta \vdash A$.
3. (Transitivity) If $\Gamma \vdash A$ and $\Delta \cup \{A\} \vdash B$, then $\Gamma \cup \Delta \vdash B$. In particular, if $\Gamma \vdash A$ and $\Gamma \cup \{A\} \vdash B$, then $\Gamma \vdash B$.
4. If $\Gamma \vdash D$ for every $D \in \Delta$ and $\Delta \vdash B$, then $\Gamma \vdash B$.
5. (Finiteness) $\Gamma \vdash A$ if and only if $\Gamma_0 \vdash A$ for some finite $\Gamma_0 \subseteq \Gamma$. Hence if $\Gamma$ is inconsistent, some finite subset of $\Gamma$ is inconsistent, and if every finite subset of $\Gamma$ is consistent, so is $\Gamma$.
6. (The rules for $\vdash$)
   - (i) If $\Gamma \vdash A$ and $\Delta \vdash B$, then $\Gamma \cup \Delta \vdash (A \land B)$. If $\Gamma \vdash (A \land B)$, then $\Gamma \vdash A$ and $\Gamma \vdash B$.
   - (ii) If $\Gamma \vdash A$ or $\Gamma \vdash B$, then $\Gamma \vdash (A \lor B)$. If $\Gamma \vdash (A \lor B)$, $\Delta \cup \{A\} \vdash C$ and $\Theta \cup \{B\} \vdash C$, then $\Gamma \cup \Delta \cup \Theta \vdash C$.
   - (iii) If $\Gamma \cup \{A\} \vdash B$, then $\Gamma \vdash (A \to B)$. If $\Gamma \vdash (A \to B)$ and $\Delta \vdash A$, then $\Gamma \cup \Delta \vdash B$.
   - (iv) If $\Gamma \cup \{A\} \vdash \bot$, then $\Gamma \vdash \neg A$. If $\Gamma \vdash \neg A$ and $\Delta \vdash A$, then $\Gamma \cup \Delta \vdash \bot$.
   - (v) If $\Gamma \vdash \bot$, then $\Gamma \vdash A$. If $\Gamma \cup \{\neg A\} \vdash \bot$, then $\Gamma \vdash A$.
7. (Deduction theorem) $\Gamma \cup \{A\} \vdash B$ if and only if $\Gamma \vdash (A \to B)$.
:::

## 직관

(1)–(3)은 "가정에서 결론을 끌어낸다"는 말이 마땅히 가져야 할 성질입니다. 가정한 것은 곧바로 결론이 되고, 가정을 늘려도 이미 끌어낸 결론은 그대로이며, 중간 결론 $A$를 끌어낸 뒤에는 그것을 다른 논증의 가정으로 써도 됩니다. 수학책이 앞에서 증명한 보조정리를 뒤의 증명에서 인용하는 것이 (3)입니다.

(5)는 한 번의 도출이 쓰는 가정이 유한 개라는 데서 나옵니다. 판단의 맥락이 처음부터 유한집합이므로 증명이라 할 만한 것도 없습니다. 그래도 이것은 무한집합의 무모순을 유한집합의 무모순으로 줄여 주는, 뒤에서 자주 쓰는 사실입니다.

(6)은 자연연역의 규칙을 맥락 대신 "어떤 유한 부분집합에서 도출된다"로 옮겨 적은 것입니다. 판단의 규칙은 맥락을 정확히 적어야 하지만, $\vdash$로 옮기면 맥락을 크게 잡아도 되므로 쓰기가 편합니다. 버리는 가정은 $\Gamma \cup \{A\}$ 꼴로 나타납니다. "$A$를 더해서 $B$가 도출되면 $A$ 없이 $(A \to B)$가 도출된다"는 것이 조건문 도입의 $\vdash$ 판이고, 그 역까지 붙인 것이 (7)의 연역 정리입니다.

## 증명

:::idea
판단의 맥락을 $\Gamma$의 유한 부분집합으로 잡고, 자연연역의 규칙을 그 맥락에 써서 나온 판단의 맥락이 다시 $\Gamma \cup \Delta$ 같은 집합의 유한 부분집합임을 확인한다.
:::

:::hint
(3)은 $\Delta \cup \{A\}$의 유한 부분집합 $\Delta_0$으로 된 판단 $(\Delta_0, B)$에서 $A$를 버려 $(A \to B)$를 만든 뒤, $(\Gamma_0, A)$와 함께 조건문 제거를 쓴다.
:::

:::hint
(4)는 $\Delta$의 유한 부분집합 $\Delta_0$에 대해 "$\Gamma \cup \Delta_0 \vdash B$이면 $\Gamma \vdash B$"를 $\Delta_0$의 원소의 개수에 대한 귀납으로 보인다. 원소 하나를 빼는 걸음에 (3)을 쓴다.
:::

:::proof
아래에서 [[natural-deduction-propositional|명제 논리의 자연연역]]을 "자연연역"으로, [[derivability-and-consistency|도출 가능성, 정리, 무모순]]을 "도출 가능성"으로 줄여 부른다. 자연연역의 (1)에 의해, 전제의 맥락이 유한집합이면 열 가지 규칙의 꼴은 모두 $R_{\mathrm{ND}}$의 원소이고, 자연연역의 (2)에 의해 전제가 모두 $\mathrm{Der}$의 원소이면 결론도 $\mathrm{Der}$의 원소이다. 아래에서 "규칙 ○○에 의해 $(\cdot, \cdot) \in \mathrm{Der}$"는 이 두 사실을 함께 쓴다는 뜻이다. 집합의 포함과 합집합·차집합의 계산은 [[set-operations|합집합, 교집합, 차집합]]과 [[subset]]의 정의로 한다.

**(1)** $A \in \Gamma$이면 $\{A\} \subseteq \Gamma$이고, $\{A\}$는 유한집합이며(자연연역의 (1)에 의해 $(\{A\}, A) \in \mathrm{Jdg}$), 공리 $(\{A\}, A)$는 자연연역의 (2)에 의해 $\mathrm{Der}$의 원소이다. 따라서 $\Gamma \vdash A$이다.

**(2)** $\Gamma \vdash A$이면 $(\Gamma_0, A) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있고, $\Gamma_0 \subseteq \Gamma \subseteq \Delta$이므로 $\Gamma_0$은 $\Delta$의 유한 부분집합이다. 따라서 $\Delta \vdash A$이다.

**(3)** $(\Gamma_0, A) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$과, $(\Delta_0, B) \in \mathrm{Der}$인 $\Delta \cup \{A\}$의 유한 부분집합 $\Delta_0$이 있다. 버리는 가정 $A$로 ${\to}\mathrm{I}$에 의해 $(\Delta_0 - \{A\}, (A \to B)) \in \mathrm{Der}$이고, 이것과 $(\Gamma_0, A)$에 ${\to}\mathrm{E}$를 써서 $((\Delta_0 - \{A\}) \cup \Gamma_0, B) \in \mathrm{Der}$이다. $\Delta_0$의 원소는 $\Delta$의 원소이거나 $A$이므로 $\Delta_0 - \{A\} \subseteq \Delta$이고, $\Gamma_0 \subseteq \Gamma$이므로 $(\Delta_0 - \{A\}) \cup \Gamma_0 \subseteq \Gamma \cup \Delta$이다. 이 맥락은 자연연역의 (6)에 의해 유한집합이므로 $\Gamma \cup \Delta \vdash B$이다. "특히"는 $\Delta = \Gamma$로 두면 $\Gamma \cup \Gamma = \Gamma$이기 때문이다.

**(4)** 먼저 다음을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다($k \ge 0$인 정수).

> ($Q_k$) $\Delta_0$이 원소를 $k$개 갖는 $\Delta$의 부분집합이고 $\Gamma \cup \Delta_0 \vdash B$이면 $\Gamma \vdash B$이다.

$k = 0$이면 [[finite-set]]의 (F2)에 의해 $\Delta_0 = \emptyset$이고 $\Gamma \cup \emptyset = \Gamma$이므로 $Q_0$이 성립한다. $Q_k$를 가정하고 $\Delta_0$이 원소를 $k + 1$개 갖는 $\Delta$의 부분집합이며 $\Gamma \cup \Delta_0 \vdash B$라 하자. $k + 1 \ge 1$이므로 $\Delta_0$은 공집합이 아니다. 공집합이라면 [[finite-set]]의 (F2)에 의해 원소를 $0$개 가지므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 1에 의해 $k + 1 = 0$이 되어 $k \ge 0$과 어긋나기 때문이다. 그래서 $\Delta_0$의 원소 $D$를 하나 잡을 수 있다. $\Delta_1 = \Delta_0 - \{D\}$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\Delta_1$은 원소를 $k$개 갖는 $\Delta$의 부분집합이고, $\Delta_0 = \Delta_1 \cup \{D\}$이다. 가정에 의해 $\Gamma \vdash D$이고 $(\Gamma \cup \Delta_1) \cup \{D\} = \Gamma \cup \Delta_0 \vdash B$이므로, (3)을 $\Gamma$, $\Gamma \cup \Delta_1$, $D$, $B$에 써서 $\Gamma \cup (\Gamma \cup \Delta_1) = \Gamma \cup \Delta_1 \vdash B$이다. $Q_k$에 의해 $\Gamma \vdash B$이다. 따라서 $Q_{k+1}$이 성립한다.

이제 $\Delta \vdash B$이면 $(\Delta_0, B) \in \mathrm{Der}$인 $\Delta$의 유한 부분집합 $\Delta_0$이 있다. $\Delta_0$은 어떤 정수 $k \ge 0$에 대해 원소를 $k$개 갖고([[finite-set]]의 정의), 도출 가능성의 (1)에 의해 $\Delta_0 \vdash B$이므로 (2)에 의해 $\Gamma \cup \Delta_0 \vdash B$이다. $Q_k$에 의해 $\Gamma \vdash B$이다.

**(5)** $\Gamma \vdash A$이면 $(\Gamma_0, A) \in \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있고, 도출 가능성의 (1)에 의해 $\Gamma_0 \vdash A$이다. 거꾸로 $\Gamma$의 유한 부분집합 $\Gamma_0$에 대해 $\Gamma_0 \vdash A$이면 (2)에 의해 $\Gamma \vdash A$이다. $A = \bot$으로 두면 첫째 "따라서"가 되고, 그 대우가 둘째 "따라서"이다.

**(6)** 각 경우에 전제의 $\vdash$가 주는 유한 부분집합을 $\Gamma_0 \subseteq \Gamma$, $\Delta_0$, $\Theta_0$으로 쓴다. 결론의 판단은 규칙에 의해 $\mathrm{Der}$의 원소이고, 그 맥락은 자연연역의 (6)에 의해 유한집합이므로, 맥락이 말한 집합의 부분집합임을 확인하면 된다.

- (i) $\Delta_0 \subseteq \Delta$로 $(\Gamma_0, A), (\Delta_0, B) \in \mathrm{Der}$이면 $\land\mathrm{I}$에 의해 $(\Gamma_0 \cup \Delta_0, (A \land B)) \in \mathrm{Der}$이고 $\Gamma_0 \cup \Delta_0 \subseteq \Gamma \cup \Delta$이다. $(\Gamma_0, (A \land B)) \in \mathrm{Der}$이면 $\land\mathrm{E}$의 두 꼴에 의해 $(\Gamma_0, A)$, $(\Gamma_0, B) \in \mathrm{Der}$이다.
- (ii) $(\Gamma_0, A) \in \mathrm{Der}$이면 $\lor\mathrm{I}$의 첫째 꼴에 의해 $(\Gamma_0, (A \lor B)) \in \mathrm{Der}$이고, $(\Gamma_0, B) \in \mathrm{Der}$이면 둘째 꼴에 의해 같다. 셋째 문장에서는 $(\Gamma_0, (A \lor B))$, $(\Delta_0, C)$, $(\Theta_0, C) \in \mathrm{Der}$이고 $\Delta_0 \subseteq \Delta \cup \{A\}$, $\Theta_0 \subseteq \Theta \cup \{B\}$이다. $\lor\mathrm{E}$에 의해 $(\Gamma_0 \cup (\Delta_0 - \{A\}) \cup (\Theta_0 - \{B\}), C) \in \mathrm{Der}$이고, $\Delta_0 - \{A\} \subseteq \Delta$, $\Theta_0 - \{B\} \subseteq \Theta$이므로 이 맥락은 $\Gamma \cup \Delta \cup \Theta$의 부분집합이다.
- (iii) $\Gamma_0 \subseteq \Gamma \cup \{A\}$로 $(\Gamma_0, B) \in \mathrm{Der}$이면 버리는 가정 $A$로 ${\to}\mathrm{I}$에 의해 $(\Gamma_0 - \{A\}, (A \to B)) \in \mathrm{Der}$이고 $\Gamma_0 - \{A\} \subseteq \Gamma$이다. 둘째 문장에서는 $(\Gamma_0, (A \to B))$, $(\Delta_0, A) \in \mathrm{Der}$이고 $\Delta_0 \subseteq \Delta$이므로 ${\to}\mathrm{E}$에 의해 $(\Gamma_0 \cup \Delta_0, B) \in \mathrm{Der}$이다.
- (iv) $\Gamma_0 \subseteq \Gamma \cup \{A\}$로 $(\Gamma_0, \bot) \in \mathrm{Der}$이면 버리는 가정 $A$로 $\neg\mathrm{I}$에 의해 $(\Gamma_0 - \{A\}, \neg A) \in \mathrm{Der}$이고 $\Gamma_0 - \{A\} \subseteq \Gamma$이다. 둘째 문장에서는 $(\Gamma_0, \neg A)$, $(\Delta_0, A) \in \mathrm{Der}$이고 $\Delta_0 \subseteq \Delta$이므로 $\neg\mathrm{E}$에 의해 $(\Gamma_0 \cup \Delta_0, \bot) \in \mathrm{Der}$이다.
- (v) $(\Gamma_0, \bot) \in \mathrm{Der}$이면 $\bot\mathrm{I}$에 의해 $(\Gamma_0, A) \in \mathrm{Der}$이다. $\Gamma_0 \subseteq \Gamma \cup \{\neg A\}$로 $(\Gamma_0, \bot) \in \mathrm{Der}$이면 버리는 가정 $\neg A$로 $\bot\mathrm{C}$에 의해 $(\Gamma_0 - \{\neg A\}, A) \in \mathrm{Der}$이고 $\Gamma_0 - \{\neg A\} \subseteq \Gamma$이다.

**(7)** $\Gamma \cup \{A\} \vdash B$이면 (6)의 (iii)의 첫 문장에 의해 $\Gamma \vdash (A \to B)$이다. 거꾸로 $\Gamma \vdash (A \to B)$이면, (1)에 의해 $\{A\} \vdash A$이므로 (6)의 (iii)의 둘째 문장을 $\Delta = \{A\}$로 써서 $\Gamma \cup \{A\} \vdash B$이다.
:::

## 예시와 반례

:::example[추이로 잇기]
$\{(p_1 \land p_2)\} \vdash (p_3 \to p_2)$입니다. (1)에 의해 $\{(p_1 \land p_2)\} \vdash (p_1 \land p_2)$이고 (6)의 (i)에 의해 $\{(p_1 \land p_2)\} \vdash p_2$입니다. 한편 (1)에 의해 $\{p_2, p_3\} \vdash p_2$이고, $\{p_2\} \cup \{p_3\} = \{p_2, p_3\}$이므로 (6)의 (iii)에 의해 $\{p_2\} \vdash (p_3 \to p_2)$입니다. 이제 (3)을 $\Gamma = \{(p_1 \land p_2)\}$, $\Delta = \emptyset$, $A = p_2$, $B = (p_3 \to p_2)$에 쓰면 $\emptyset \cup \{p_2\} = \{p_2\}$이므로 $\{(p_1 \land p_2)\} \cup \emptyset = \{(p_1 \land p_2)\} \vdash (p_3 \to p_2)$입니다.
:::

:::example[연역 정리를 두 번]
$\vdash (p_1 \to (p_2 \to (p_1 \land p_2)))$입니다. (1)에 의해 $\{p_1, p_2\} \vdash p_1$, $\{p_1, p_2\} \vdash p_2$이므로 (6)의 (i)에 의해 $\{p_1, p_2\} \vdash (p_1 \land p_2)$입니다. $\{p_1, p_2\} = \{p_1\} \cup \{p_2\}$이므로 (7)을 $\Gamma = \{p_1\}$, $A = p_2$에 써서 $\{p_1\} \vdash (p_2 \to (p_1 \land p_2))$이고, $\{p_1\} = \emptyset \cup \{p_1\}$이므로 (7)을 $\Gamma = \emptyset$, $A = p_1$에 다시 써서 $\emptyset \vdash (p_1 \to (p_2 \to (p_1 \land p_2)))$입니다.
:::

:::example[무한집합의 모순을 유한집합에서 찾기]
$\Gamma = \{p_n : n \in \mathbb{N}\} \cup \{\neg p_5\}$는 모순인 집합입니다. (1)에 의해 $\Gamma \vdash p_5$, $\Gamma \vdash \neg p_5$이므로 (6)의 (iv)에 의해 $\Gamma \cup \Gamma = \Gamma \vdash \bot$입니다. (5)가 말하는 모순인 유한 부분집합으로는 $\{p_5, \neg p_5\}$를 잡을 수 있습니다. 같은 논법으로 (1)과 (6)의 (iv)에 의해 $\{p_5, \neg p_5\} \vdash \bot$이기 때문입니다.
:::

:::counterexample[도출되는 논리식이 가정 가운데 없는 경우]
(1)의 역은 성립하지 않습니다. $\Gamma = \{(p_1 \land p_2)\}$이면 (1)과 (6)의 (i)에 의해 $\Gamma \vdash p_1$이지만 $p_1 \notin \Gamma$입니다. $\Gamma$의 원소는 $(p_1 \land p_2)$ 하나뿐인데, 기호열 $\land p_1 p_2$의 첫째 기호는 $\land$이고 $p_1$의 첫째 기호는 $p_1$이며 [[propositional-formula|명제 논리식]]에서 이 두 기호는 서로 다르므로, [[string-of-symbols|기호열]]의 (1)에 의해 두 기호열은 다릅니다. "$\Gamma$에서 도출된다"는 "$\Gamma$에 들어 있다"보다 넓습니다.
:::

## 확인 질문

:::check[$\Gamma$가 모순인 집합이면 $\Gamma \cup \{A\}$도 모순인 집합인가?]
그렇습니다. $\Gamma \vdash \bot$이고 $\Gamma \subseteq \Gamma \cup \{A\}$이므로 (2)에 의해 $\Gamma \cup \{A\} \vdash \bot$입니다.
:::

:::check[$\{p_1\} \vdash (p_1 \to p_1)$인가? 버리는 가정이 $\Gamma$에 들어 있어도 (6)의 (iii)을 쓸 수 있는가?]
그렇습니다. $\Gamma = \{p_1\}$, $A = B = p_1$로 두면 $\Gamma \cup \{A\} = \{p_1\}$이고 (1)에 의해 $\{p_1\} \vdash p_1$이므로, (6)의 (iii)의 첫 문장에 의해 $\{p_1\} \vdash (p_1 \to p_1)$입니다. 첫 문장은 $A \notin \Gamma$를 요구하지 않습니다.
:::

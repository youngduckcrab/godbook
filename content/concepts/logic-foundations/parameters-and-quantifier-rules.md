---
title: 매개 상수와 양화사 규칙
title_en: Parameters and the Quantifier Rules
aliases: [1차 논리의 판단, 연결사 규칙, 양화사 규칙, 고유 매개 상수, 고유 매개 상수 조건, 전칭 양화사 도입, 전칭 양화사 제거, 존재 양화사 도입, 존재 양화사 제거, quantifier rules, eigenvariable, eigenvariable condition]
kind: definition
field: logic-foundations
msc: ["03F03", "03B10"]
level: undergrad
summary: 언어 L 에 대해 L(𝔞)-문장의 유한집합과 L(𝔞)-문장의 순서쌍을 판단이라 하고, 명제 논리의 자연연역의 열 가지 규칙을 문장에 대해 다시 둔 연결사 규칙과, 닫힌 항을 넣는 전칭 양화사 제거·존재 양화사 도입, 맥락과 결론에 나오지 않는 매개 상수를 쓰는 전칭 양화사 도입·존재 양화사 제거의 네 양화사 규칙을 정의한다.
requires: [natural-deduction-propositional, closure-under-operations, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, recursion-on-terms-and-formulas, string-of-symbols, cartesian-product, power-set, set-operations, finite-set, subset-of-finite-set, disjoint-union-count, validity-and-entailment-first-order, structure-for-a-language, satisfaction-depends-on-free-variables]
sources:
  - ref: open-logic-project-text
    loc: "Quantifier Rules 절, Rules for ∀ 와 Rules for ∃ 와 그 뒤의 두 설명, content/first-order-logic/natural-deduction/quantifier-rules.tex:13–108; Natural Deduction with Sequents 절(증명론)의 규칙 표 Rules of N2c and N2i 와 그 캡션, content/proof-theory/natural-deduction/rules-N2.tex:9–107"
    checked: original
    note: "출처의 양화사 규칙(quantifier-rules.tex:15–50)은 ∀I(A(a) 에서 ∀xA(x)), ∀E(∀xA(x) 에서 A(t)), ∃I(A(t) 에서 ∃xA(x)), ∃E(∃xA(x) 와, 가정 [A(a)] 를 버리는 C 의 도출에서 C)이고, t 는 닫힌 항이다(27, 52행). 출처의 a 는 언어의 상수 기호이고 '역사적 까닭으로' eigenvariable 이라 부른다(31–34행). 이 항목의 a 는 언어 밖의 매개 상수이고(first-order-language), 이름은 '고유 매개 상수'로 옮겼다. 출처의 ∀I 조건은 'a 가 결론 ∀xA(x) 에도, 전제 A(a) 의 도출의 버려지지 않은 가정에도 나오지 않는다'(28–31행)이고, 이 항목의 '𝔞 가 Γ 에도 A 에도 나오지 않는다'는 같은 조건을 맥락으로 옮긴 것이다(𝔞 가 ∀xA 에 나오는 것은 정확히 A 에 나올 때이다 — (2)). 출처의 ∃E 조건은 'a 가 전제 ∃xA(x) 에도, 결론 C 에도, 두 전제의 도출의 버려지지 않은 가정(A(a) 를 빼고)에도 나오지 않는다'(52–56행)이다. 이 항목의 ∃E 는 첫째 전제의 맥락 Γ 에 대한 조건을 두지 않고 'A 에도, C 에도, Δ − {A(𝔞/x)} 에도 나오지 않는다'만 요구하므로 출처의 조건보다 약하다. 이 꼴로도 도출되는 판단은 논리적 귀결이라는 것은 이 단원의 1차 논리의 건전성 정리가 보인다. 증명론 부분의 N2 표(rules-N2.tex:71–90)는 같은 규칙을 순차로 적고, 그 캡션(102–107행)은 ∀I 와 ∃E 의 고유 매개 상수 조건을 'a 가 결론 순차에 나오지 않는다'로 적는다. 본문의 조건(quantifier-rules.tex:52–56)은 a 가 전제 ∃xA(x) 에도 나오지 않을 것을 요구한다. ∃E 의 결론 순차는 Γ₁, Γ₂ ⊢ C 이고 ∃xA(x) 를 담지 않으므로, 캡션의 조건만 글자 그대로 읽으면 이 요구가 빠진다. 그렇게 읽은 규칙은 건전하지 않다: P 가 두 자리 관계 기호일 때 Γ₁ = {∀z∃xP(x, z)} 에서 ∀E 로 ∃xP(x, a) 를 얻고, 가정 P(a, a) 에서 ∃I 로 ∃yP(y, y) 를 얻은 뒤 ∃E 를 쓰면, a 는 결론 순차 Γ₁ ⊢ ∃yP(y, y) 에 나오지 않지만, 정의역 {1, 2} 에서 P 를 {(1, 2), (2, 1)} 로 해석한 구조에서 ∀z∃xP(x, z) 는 참이고 ∃yP(y, y) 는 거짓이다. 본문의 조건으로는 이 걸음이 막힌다(a 가 ∃xP(x, a) 에 나온다). 이 항목의 조건도 a 가 A = P(x, a) 에 나오므로 막는다. 연결사 규칙 열 가지는 natural-deduction-propositional 의 규칙(rules-N2.tex:11–69, 92–100)을 문장에 대해 다시 둔 것이다. 출처는 양화사의 제거 규칙이 닫힌 항만 넣으므로 문장에서 도출되는 것은 문장이라고 적는다(quantifier-rules.tex:105–107). 이 항목은 판단의 맥락과 결론을 처음부터 문장으로 두고, 그 규칙의 결론이 다시 판단이라는 것을 (1)로 진술했다. 예 '한 전제에서 네 결론'은 출처가 P(t, t) 에서 ∃xP(t, x) 를 얻는 것이 바른 ∃I 라고 적는 대목(73–77행)과 같은 발상이고, 반례 '이름 붙인 것에서 전체로'는 출처가 P(a, a) 에서 ∀xP(a, x) 를 ∀I 로 얻을 수 없다고 적는 대목(78–82행)과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
언어, $L(\mathfrak{a})$, 변수, 매개 상수와 그 이름 붙이는 관례는 [[first-order-language|1차 언어]]의 것이고, 닫힌 항, $\mathrm{Frm}_M$, $\bot$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. "나온다"는 [[string-of-symbols|기호열]]의 것이고, 규칙과 $X^*$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. 아래에서 $L$은 언어이다.

**판단.** $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합 $\Gamma$와 $L(\mathfrak{a})$-문장 $A$의 순서쌍 $(\Gamma, A)$를 **$L$의 판단**(judgment)이라 하고, $\Gamma$를 그 판단의 **맥락**(context)이라 한다. $L$의 판단 전체의 집합을
$$
\begin{aligned}
\mathrm{Jdg}_L = \{&(\Gamma, A) \in \mathscr{P}(\mathrm{Sent}_{L(\mathfrak{a})}) \\
&\qquad \times \mathrm{Sent}_{L(\mathfrak{a})} : \\
&\Gamma \text{가 유한집합}\}
\end{aligned}
$$
로 쓴다. 맥락 $\{A\}$의 판단 $(\{A\}, A)$를 **공리**(axiom)라 하고, 그 전체의 집합을 $\mathrm{Ax}_L$로 쓴다.

**나오지 않는다.** 매개 상수 $\mathfrak{a}$가 문장의 집합 $\Gamma$의 어느 원소에도 나오지 않을 때 $\mathfrak{a}$가 $\Gamma$에 **나오지 않는다**고 한다.

**연결사 규칙.** $\mathrm{Jdg}_L$ 위의 규칙, 곧 $\mathrm{Jdg}_L^* \times \mathrm{Jdg}_L$의 원소 가운데 아래 열 가지 꼴 중 하나인 것 전체의 집합을 $R^L_{\mathrm{c}}$로 쓰고, 그 원소를 **연결사 규칙**이라 한다. "$J_1, \dots, J_k$에서 $J$"는 규칙 $(\langle J_1, \dots, J_k \rangle, J)$를 뜻하고, $J_1, \dots, J_k$를 전제, $J$를 결론이라 한다. 여기서 $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 아무 유한 부분집합, $A$, $B$, $C$는 아무 $L(\mathfrak{a})$-문장이다.

- ($\land\mathrm{I}$) $(\Gamma, A)$와 $(\Delta, B)$에서 $(\Gamma \cup \Delta, (A \land B))$.
- ($\land\mathrm{E}$) $(\Gamma, (A \land B))$에서 $(\Gamma, A)$. 또 $(\Gamma, (A \land B))$에서 $(\Gamma, B)$.
- ($\lor\mathrm{I}$) $(\Gamma, A)$에서 $(\Gamma, (A \lor B))$. 또 $(\Gamma, B)$에서 $(\Gamma, (A \lor B))$.
- ($\lor\mathrm{E}$) $(\Gamma, (A \lor B))$, $(\Delta, C)$, $(\Theta, C)$에서 $(\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\}), C)$.
- (${\to}\mathrm{I}$) $(\Gamma, B)$에서 $(\Gamma - \{A\}, (A \to B))$.
- (${\to}\mathrm{E}$) $(\Gamma, (A \to B))$와 $(\Delta, A)$에서 $(\Gamma \cup \Delta, B)$.
- ($\neg\mathrm{I}$) $(\Gamma, \bot)$에서 $(\Gamma - \{A\}, \neg A)$.
- ($\neg\mathrm{E}$) $(\Gamma, \neg A)$와 $(\Delta, A)$에서 $(\Gamma \cup \Delta, \bot)$.
- ($\bot\mathrm{I}$) $(\Gamma, \bot)$에서 $(\Gamma, A)$.
- ($\bot\mathrm{C}$) $(\Gamma, \bot)$에서 $(\Gamma - \{\neg A\}, A)$.

이 열 가지는 [[natural-deduction-propositional|명제 논리의 자연연역]]의 규칙과 같은 꼴이고 이름과 버리는 가정도 그 항목대로 부르지만, 명제 논리식 대신 $L(\mathfrak{a})$-문장에 대한 규칙이므로 $R_{\mathrm{ND}}$와 다른 집합이다.

**양화사 규칙.** $\mathrm{Jdg}_L$ 위의 규칙 가운데 아래 네 가지 꼴 중 하나인 것 전체의 집합을 $R^L_{\mathrm{q}}$로 쓰고, 그 원소를 **양화사 규칙**이라 한다. 여기서 $x$는 변수, $A$는 $\operatorname{FV}(A) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식, $t$는 닫힌 $L(\mathfrak{a})$-항, $\mathfrak{a}$는 매개 상수, $\Gamma$, $\Delta$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합, $C$는 $L(\mathfrak{a})$-문장이다.

- ($\forall\mathrm{I}$, 전칭 양화사 도입) $(\Gamma, A(\mathfrak{a}/x))$에서 $(\Gamma, \forall x A)$. 단 $\mathfrak{a}$가 $\Gamma$에도 $A$에도 나오지 않는다.
- ($\forall\mathrm{E}$, 전칭 양화사 제거) $(\Gamma, \forall x A)$에서 $(\Gamma, A(t/x))$.
- ($\exists\mathrm{I}$, 존재 양화사 도입) $(\Gamma, A(t/x))$에서 $(\Gamma, \exists x A)$.
- ($\exists\mathrm{E}$, 존재 양화사 제거) $(\Gamma, \exists x A)$와 $(\Delta, C)$에서 $(\Gamma \cup (\Delta - \{A(\mathfrak{a}/x)\}), C)$. 단 $\mathfrak{a}$가 $A$에도, $C$에도, $\Delta - \{A(\mathfrak{a}/x)\}$에도 나오지 않는다.

$\forall\mathrm{I}$와 $\exists\mathrm{E}$의 $\mathfrak{a}$를 그 규칙의 **고유 매개 상수**(eigenvariable)라 하고, "단" 뒤의 조건을 **고유 매개 상수 조건**이라 한다. $\exists\mathrm{E}$의 $A(\mathfrak{a}/x)$를 그 규칙이 버리는 가정이라 한다. 버리는 가정이 둘째 전제의 맥락에 없어도 규칙의 꼴에 맞는다.

다음이 성립한다.

1. (규칙의 결론도 판단이다) $\mathrm{Ax}_L \subseteq \mathrm{Jdg}_L$이다. 위 열네 가지 꼴에서 전제가 $\mathrm{Jdg}_L$의 원소이면 결론도 $\mathrm{Jdg}_L$의 원소이고, 따라서 각 꼴은 $R^L_{\mathrm{c}}$나 $R^L_{\mathrm{q}}$의 원소이다. 특히 $\operatorname{FV}(A) \subseteq \{x\}$이면 $\forall x A$, $\exists x A$, $A(t/x)$, $A(\mathfrak{a}/x)$는 $L(\mathfrak{a})$-문장이다.
2. (나오는 매개 상수) 매개 상수 $\mathfrak{a}$가 $\forall x A$나 $\exists x A$에 나오는 것은 정확히 $\mathfrak{a}$가 $A$에 나올 때이다. $\mathfrak{a}$가 $A$에 나오지 않으면, $\mathfrak{a}$가 $A(\mathfrak{a}/x)$에 나오는 것은 정확히 $x \in \operatorname{FV}(A)$일 때이다. $x \notin \operatorname{FV}(A)$이면 $A(t/x) = A$이고 $A(\mathfrak{a}/x) = A$이다.
3. (새 매개 상수는 있다) $\Gamma_0$이 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이면, 자연수 $N$으로서 $m \ge N$인 모든 $m$에서 $\mathfrak{a}_m$이 $\Gamma_0$에 나오지 않는 것이 있다. 특히 맥락 $\Gamma$와 $L(\mathfrak{a})$-문장 $B$, $C$에 대해 $\Gamma \cup \{B, C\}$에 나오지 않는 매개 상수가 있다.
:::

:::english
Let $L$ be a language. An **$L$-judgment** is a pair $(\Gamma, A)$ with $\Gamma$ a finite subset of $\mathrm{Sent}_{L(\mathfrak{a})}$ (the **context**) and $A \in \mathrm{Sent}_{L(\mathfrak{a})}$; $\mathrm{Jdg}_L$ is the set of $L$-judgments and $\mathrm{Ax}_L$ the set of **axioms** $(\{A\}, A)$. A parameter $\mathfrak{a}$ does not occur in a set $\Gamma$ of sentences if it occurs in no element of $\Gamma$. The **connective rules** $R^L_{\mathrm{c}}$ are the ten rules of propositional natural deduction ($\land\mathrm{I}$, $\land\mathrm{E}$, $\lor\mathrm{I}$, $\lor\mathrm{E}$, ${\to}\mathrm{I}$, ${\to}\mathrm{E}$, $\neg\mathrm{I}$, $\neg\mathrm{E}$, $\bot\mathrm{I}$, $\bot\mathrm{C}$) with $L(\mathfrak{a})$-sentences in place of propositional formulas; they form a set different from $R_{\mathrm{ND}}$. The **quantifier rules** $R^L_{\mathrm{q}}$ are, for a variable $x$, an $L(\mathfrak{a})$-formula $A$ with $\operatorname{FV}(A) \subseteq \{x\}$, a closed $L(\mathfrak{a})$-term $t$, a parameter $\mathfrak{a}$, finite $\Gamma, \Delta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ and an $L(\mathfrak{a})$-sentence $C$:

- ($\forall\mathrm{I}$) $(\Gamma, A(\mathfrak{a}/x))$ to $(\Gamma, \forall x A)$, provided $\mathfrak{a}$ occurs neither in $\Gamma$ nor in $A$;
- ($\forall\mathrm{E}$) $(\Gamma, \forall x A)$ to $(\Gamma, A(t/x))$;
- ($\exists\mathrm{I}$) $(\Gamma, A(t/x))$ to $(\Gamma, \exists x A)$;
- ($\exists\mathrm{E}$) $(\Gamma, \exists x A)$, $(\Delta, C)$ to $(\Gamma \cup (\Delta - \{A(\mathfrak{a}/x)\}), C)$, provided $\mathfrak{a}$ occurs neither in $A$, nor in $C$, nor in $\Delta - \{A(\mathfrak{a}/x)\}$.

The parameter $\mathfrak{a}$ in $\forall\mathrm{I}$ and $\exists\mathrm{E}$ is the **eigenvariable**, and the proviso is the **eigenvariable condition**. Then:

1. $\mathrm{Ax}_L \subseteq \mathrm{Jdg}_L$, and if the premises of any of the fourteen forms are judgments, so is the conclusion; in particular $\forall x A$, $\exists x A$, $A(t/x)$, $A(\mathfrak{a}/x)$ are $L(\mathfrak{a})$-sentences when $\operatorname{FV}(A) \subseteq \{x\}$.
2. $\mathfrak{a}$ occurs in $\forall x A$ or $\exists x A$ exactly when it occurs in $A$. If $\mathfrak{a}$ does not occur in $A$, it occurs in $A(\mathfrak{a}/x)$ exactly when $x \in \operatorname{FV}(A)$. If $x \notin \operatorname{FV}(A)$, then $A(t/x) = A$ and $A(\mathfrak{a}/x) = A$.
3. For every finite $\Gamma_0 \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ there is $N$ such that $\mathfrak{a}_m$ does not occur in $\Gamma_0$ for all $m \ge N$; in particular some parameter occurs in none of $\Gamma \cup \{B, C\}$.
:::

## 직관

1차 논리의 증명에서 "모든 $x$에 대해"를 보이는 방법은 늘 같습니다. "아무 원소나 하나 잡아 $\mathfrak{a}$라 하자"로 시작해 $\mathfrak{a}$에 대해 보이고, $\mathfrak{a}$에 대해 특별한 것을 가정하지 않았으므로 모든 원소에 대해 성립한다고 끝맺습니다. 전칭 양화사 도입은 이 마지막 걸음입니다. 고유 매개 상수 조건은 "$\mathfrak{a}$에 대해 특별한 것을 가정하지 않았다"를 기호로 적은 것입니다. $\mathfrak{a}$가 맥락 $\Gamma$에 나오면 $\mathfrak{a}$에 대한 가정을 쓴 것이고, $A$에 나오면 결론에서 $\mathfrak{a}$를 일부만 $x$로 바꾼 것이 됩니다.

존재 양화사 제거는 "그런 원소가 있다고 했으니 그것을 $\mathfrak{a}$라 하자"로 시작하는 증명입니다. $\mathfrak{a}$가 새 이름이어야 하므로 그 이름은 $C$를 이끄는 둘째 전제의 다른 가정과 $A$에 나오지 않아야 하고, 이름을 붙인 것은 증명 안에서만의 일이므로 결론 $C$에도 나오지 않아야 합니다. 반대로 전칭 양화사 제거와 존재 양화사 도입은 닫힌 항이면 무엇이든 넣을 수 있고 고유 매개 상수 조건이 없습니다. 모든 것에 대해 성립하면 이름 붙은 어느 것에 대해서도 성립하고, 이름 붙은 것 하나에 대해 성립하면 그런 것이 있습니다.

비유와 다른 점은 이름입니다. 공책의 증명에서는 "$\mathfrak{a}$라 하자"에서 $\mathfrak{a}$가 정의역의 원소를 가리키지만, 여기서 매개 상수는 언어 밖에 따로 마련해 둔 기호일 뿐 아무것도 가리키지 않습니다. 매개 상수가 무한히 많고 판단마다 나오는 기호는 유한하므로 (3)에 의해 새 이름은 언제든 있습니다.

## 성질의 증명

:::proof
**(1)** 문장 $A$에 대해 $\{A\}$는 원소가 $1$개인 유한집합이고([[finite-set]]의 정의, 함수 $\{(1, A)\}$) $\{A\} \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이므로 $(\{A\}, A) \in \mathrm{Jdg}_L$이다.

결론의 맥락: $\Gamma$, $\Delta$, $\Theta$가 유한집합이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $\Gamma \cup \Delta$가 유한집합이고, $\Gamma - \{A\}$, $\Gamma - \{\neg A\}$, $\Delta - \{A\}$, $\Theta - \{B\}$, $\Delta - \{A(\mathfrak{a}/x)\}$는 유한집합의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 서로소인 합집합의 원소의 개수의 (3)을 두 번 써서 $\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$와 $\Gamma \cup (\Delta - \{A(\mathfrak{a}/x)\})$도 유한집합이다. 이 맥락들은 모두 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이다([[set-operations|합집합, 교집합, 차집합]]).

결론의 문장: $A$, $B$가 $L(\mathfrak{a})$-문장이면 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\neg A$, $(A \land B)$, $(A \lor B)$, $(A \to B)$가 $L(\mathfrak{a})$-문장이고, 같은 항목의 (5)에 의해 $\bot$이 $L(\mathfrak{a})$-문장이다. $\operatorname{FV}(A) \subseteq \{x\}$이면 같은 항목의 (4)에 의해 $\forall x A$와 $\exists x A$가 $L(\mathfrak{a})$-문장이다. 닫힌 $L(\mathfrak{a})$-항 $t$에 대해 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (2)에 의해 $A(t/x)$는 $L(\mathfrak{a})$-논리식이고, 같은 항목의 (3)에 의해 $\operatorname{FV}(A(t/x)) = \operatorname{FV}(A) - \{x\} = \emptyset$이므로 $L(\mathfrak{a})$-문장이다. $\langle \mathfrak{a} \rangle$은 닫힌 $L(\mathfrak{a})$-항이므로([[term-and-first-order-formula|항과 1차 논리식]]의 (5)) $A(\mathfrak{a}/x)$도 $L(\mathfrak{a})$-문장이다. 그래서 열네 가지 꼴의 결론은 모두 $\mathrm{Jdg}_L$의 원소이고, 전제도 $\mathrm{Jdg}_L$의 원소이므로 전제를 늘어놓은 기호열은 $\mathrm{Jdg}_L^*$의 원소이다. 따라서 각 꼴은 $\mathrm{Jdg}_L^* \times \mathrm{Jdg}_L$의 원소로서 $R^L_{\mathrm{c}}$나 $R^L_{\mathrm{q}}$의 정의에 맞는다.

**(2)** $\forall x A = \langle \forall, x \rangle \frown A$이므로([[term-and-first-order-formula|항과 1차 논리식]]의 정의) [[string-of-symbols|기호열]]의 (6)에 의해 $\mathfrak{a}$가 $\forall x A$에 나오는 것은 정확히 $\mathfrak{a}$가 $\langle \forall, x \rangle$이나 $A$에 나올 때이다. [[first-order-language|1차 언어]]의 (1)에 의해 매개 상수는 논리 기호 $\forall$와도, 변수 $x$와도 다르므로 $\mathfrak{a}$는 $\langle \forall, x \rangle$에 나오지 않는다. $\exists x A$도 같다. 둘째 문장은 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (5)의 마지막 문장이다. 셋째 문장은 같은 항목의 (4)를 $t$와 $\langle \mathfrak{a} \rangle$에 쓴 것이다.

**(3)** $\mathrm{Sent}_{L(\mathfrak{a})}$의 원소는 기호열이므로 $\Gamma_0$은 $\Sigma^*$의 유한 부분집합이고, [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (7)이 그런 $N$을 준다. "특히": $\{B, C\}$는 원소가 $1$개나 $2$개인 유한집합이고, 서로소인 합집합의 원소의 개수의 (3)에 의해 $\Gamma \cup \{B, C\}$가 유한집합이므로, 앞 문장의 $N$으로 $\mathfrak{a}_N$이 그런 매개 상수이다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다. 화면 표기로 $\dot{P}\, t$를 $\dot{P}(t)$로 적습니다.

:::example[한 전제에서 네 결론]
$\Gamma = \{(\dot{P}(\mathfrak{a}_1) \land \dot{P}(\mathfrak{a}_1))\}$로 두면 판단 $(\Gamma, (\dot{P}(\mathfrak{a}_1) \land \dot{P}(\mathfrak{a}_1)))$은 공리입니다. 여기에 $\exists\mathrm{I}$를 $t = \mathfrak{a}_1$, $x = x_1$로 쓸 때 $A(\mathfrak{a}_1/x_1) = (\dot{P}(\mathfrak{a}_1) \land \dot{P}(\mathfrak{a}_1))$인 $A$는 넷입니다.

$$
\begin{gathered}
(\dot{P}(x_1) \land \dot{P}(x_1)),\ (\dot{P}(x_1) \land \dot{P}(\mathfrak{a}_1)), \\
(\dot{P}(\mathfrak{a}_1) \land \dot{P}(x_1)),\ (\dot{P}(\mathfrak{a}_1) \land \dot{P}(\mathfrak{a}_1))
\end{gathered}
$$

넷 모두 $\operatorname{FV}(A) \subseteq \{x_1\}$이고, 마지막 것은 $x_1$이 나오지 않으므로 (2)에 의해 $A(\mathfrak{a}_1/x_1) = A$입니다. 그래서 같은 전제에서 $\exists\mathrm{I}$로 결론 $(\Gamma, \exists x_1 A)$를 네 가지로 얻습니다. 존재 양화사 도입은 $t$가 나오는 자리를 모두 바꾸지 않아도 되고, 하나도 바꾸지 않아도 됩니다.
:::

:::example[가정 없이 전체로]
$A = (\dot{P}(x_1) \to \dot{P}(x_1))$로 두면 $A(\mathfrak{a}_1/x_1) = (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1))$입니다. 매개 상수 $\mathfrak{a}_1$은 공집합의 어느 원소에도 나오지 않고 $A$에도 나오지 않으므로

$$
\begin{aligned}
\bigl(&\langle (\emptyset, A(\mathfrak{a}_1/x_1)) \rangle, \\
&(\emptyset, \forall x_1 (\dot{P}(x_1) \to \dot{P}(x_1)))\bigr)
\end{aligned}
$$

은 $\forall\mathrm{I}$입니다. 전제 $(\emptyset, (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1)))$은 공리 $(\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1))$에 ${\to}\mathrm{I}$를 쓴 결론입니다.
:::

:::counterexample[이름 붙인 것에서 전체로]
$$
\begin{aligned}
\bigl(&\langle (\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1)) \rangle, \\
&(\{\dot{P}(\mathfrak{a}_1)\}, \forall x_1 \dot{P}(x_1))\bigr)
\end{aligned}
$$

이 쌍은 $R^L_{\mathrm{c}}$에도 $R^L_{\mathrm{q}}$에도 들지 않습니다. 전제가 하나인 꼴은 $\land\mathrm{E}$, $\lor\mathrm{I}$, ${\to}\mathrm{I}$, $\neg\mathrm{I}$, $\bot\mathrm{I}$, $\bot\mathrm{C}$와 양화사 규칙 셋입니다. 기호열로서 문장의 첫째 기호를 보면, 결론 $\forall x_1 \dot{P}(x_1)$의 첫째 기호가 $\forall$이므로 결론의 첫째 기호가 $\lor$, $\to$, $\neg$, $\exists$인 $\lor\mathrm{I}$, ${\to}\mathrm{I}$, $\neg\mathrm{I}$, $\exists\mathrm{I}$는 아니고, 전제 $\dot{P}(\mathfrak{a}_1) = \langle \dot{P}, \mathfrak{a}_1 \rangle$의 첫째 기호가 $\dot{P}$이므로 전제의 첫째 기호가 $\land$, $\bot$, $\bot$, $\forall$이어야 하는 $\land\mathrm{E}$, $\bot\mathrm{I}$, $\bot\mathrm{C}$, $\forall\mathrm{E}$도 아닙니다([[first-order-language|1차 언어]]의 (1)에 의해 관계 기호와 논리 기호는 다르다). 남은 것은 $\forall\mathrm{I}$인데, $\forall x A = \forall x_1 \dot{P}(x_1)$이면 둘째 기호와 나머지를 비교해 $x = x_1$, $A = \dot{P}(x_1)$이고, $A(\mathfrak{b}/x_1) = \dot{P}(\mathfrak{b})$가 $\dot{P}(\mathfrak{a}_1)$과 같은 매개 상수는 $\mathfrak{b} = \mathfrak{a}_1$뿐입니다. 이 $\mathfrak{a}_1$은 맥락 $\{\dot{P}(\mathfrak{a}_1)\}$에 나오므로 고유 매개 상수 조건이 깨집니다. 실제로 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 뜻으로 $\dot{P}(\mathfrak{a}_1)$에서 $\forall x_1 \dot{P}(x_1)$은 따르지 않습니다. 정의역 $\{1, 2\}$에서 $\dot{P}$를 $\{1\}$로, 매개 상수를 모두 $1$로 해석하면 앞의 것만 참입니다.
:::

:::counterexample[결론에 남은 이름]
판단 $(\{\exists x_1 \dot{P}(x_1)\}, \exists x_1 \dot{P}(x_1))$과 $(\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1))$은 둘 다 공리입니다. 여기에 버리는 가정 $\dot{P}(\mathfrak{a}_1)$로 $\exists\mathrm{E}$를 써서 $(\{\exists x_1 \dot{P}(x_1)\}, \dot{P}(\mathfrak{a}_1))$을 얻으려 하면, $A = \dot{P}(x_1)$, $C = \dot{P}(\mathfrak{a}_1)$이고 고유 매개 상수 $\mathfrak{a}_1$이 $C$에 나오므로 조건이 깨집니다. "그런 것을 $\mathfrak{a}_1$이라 하자"로 붙인 이름은 결론으로 가지고 나올 수 없습니다.
:::

## 확인 질문

:::check[판단 $(\emptyset, (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1)))$에 $\forall\mathrm{I}$를 써서 $(\emptyset, \forall x_1 (\dot{P}(\mathfrak{a}_1) \to \dot{P}(x_1)))$를 얻을 수 있는가?]
얻을 수 없습니다. 결론에서 $x = x_1$, $A = (\dot{P}(\mathfrak{a}_1) \to \dot{P}(x_1))$로 정해지고, $A(\mathfrak{b}/x_1) = (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{b}))$가 전제의 문장과 같으려면 $\mathfrak{b} = \mathfrak{a}_1$이어야 합니다. 그런데 $\mathfrak{a}_1$은 $A$에 나오므로 고유 매개 상수 조건이 깨집니다. 예 '가정 없이 전체로'와 견주면, 같은 전제에서 $\mathfrak{a}_1$을 모두 $x_1$으로 바꾼 결론은 얻고 일부만 바꾼 결론은 얻지 못합니다.
:::

:::check[$x$가 $A$에 자유롭게 나오지 않을 때 $\forall\mathrm{I}$는 무엇이 되는가?]
(2)에 의해 모든 매개 상수 $\mathfrak{b}$에서 $A(\mathfrak{b}/x) = A$이므로, $\forall\mathrm{I}$는 $(\Gamma, A)$에서 $(\Gamma, \forall x A)$입니다. 조건은 $\Gamma$에도 $A$에도 나오지 않는 $\mathfrak{b}$가 있다는 것이고, (3)에 의해 그런 $\mathfrak{b}$는 언제나 있습니다. 그래서 $A$가 문장이면 $(\Gamma, A)$에서 언제나 $(\Gamma, \forall x A)$를 얻습니다.
:::

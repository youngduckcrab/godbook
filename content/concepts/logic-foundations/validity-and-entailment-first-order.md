---
title: 타당, 만족가능, 논리적 귀결 (1차 논리)
title_en: Validity, Satisfiability and Entailment in First-Order Logic
aliases: [타당한 문장, 1차 논리의 논리적 귀결, 1차 논리의 만족가능, 의미론적 연역 정리 (1차 논리), valid sentence, logical truth, entailment, semantic consequence, satisfiable set of sentences]
kind: definition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 1차 문장이 모든 구조에서 참이면 타당하다 하고, 문장의 집합에 모형이 있으면 만족가능하다 하며, Γ 의 모든 모형에서 A 가 참이면 Γ ⊨ A 라 쓴다. 이 정의는 문장을 담는 어휘에 기대지 않고, 명제 논리와 겹치는 논리식에서는 명제 논리의 정의와 같은 답을 준다. 단조성, 추이성, 만족 불가능과의 관계, 의미론적 연역 정리, 연결사·양화사·같음 기호의 귀결을 진술한다.
requires: [reduct-and-expansion-of-structures, substitution-lemma, satisfaction-depends-on-free-variables, satisfaction-in-a-structure, structure-for-a-language, free-variables-and-sentences, substitution-of-closed-terms, term-and-first-order-formula, first-order-language, semantic-entailment, tautology-and-satisfiable-formula, truth-assignment, propositional-formula, subformula-and-occurring-variables, subset, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "Semantic Notions 절, 설명, Definition Validity, Definition Entailment, Definition Satisfiability, 명제 셋과 그 증명, 연습문제, Theorem Semantic Deduction Theorem, Proposition 닫힌 항과 양화사, content/first-order-logic/syntax-and-semantics/semantic-notions.tex:13–155; 같음 규칙의 건전성, content/first-order-logic/natural-deduction/soundness-identity.tex:13–45; 건전성 증명의 ∀I 경우, content/first-order-logic/natural-deduction/soundness.tex:175–203, 275; Rules for ∃ 뒤의 설명, content/first-order-logic/natural-deduction/quantifier-rules.tex:85–103; Structures 절의 빈 정의역에 관한 여담, content/first-order-logic/syntax-and-semantics/structures.tex:94–107"
    checked: original
    note: "출처의 Definition Validity, Entailment, Satisfiability(semantic-notions.tex:25–41)는 이 항목의 세 정의와 같고, 출처는 'for every structure M' 처럼 구조를 말한다. 이 항목은 문장을 담는 어휘 M 을 밝혀 M-구조로 정의하고 (1)에서 M 에 기대지 않음을 증명한다. 출처의 명제 'A 가 타당한 것은 모든 Γ 에서 Γ ⊨ A 일 때'(43–59)는 (4)이고, 출처는 역방향에 Γ = {⊤} 를 쓴다. 출처 Proposition entails-unsat(61–80)은 (5)의 (i)이고, 연습문제(82–90)의 세 문제 가운데 'Γ ⊨ ⊥ iff Γ is unsatisfiable'은 (5)의 (iii), 'Γ ∪ {A} ⊨ ⊥ iff Γ ⊨ ¬A'는 (5)의 (ii)와 (iii)을 합친 것, 'c 가 A 와 Γ 에 나오지 않으면 Γ ⊨ ∀xA iff Γ ⊨ A(c/x)'는 (8)의 (iii)과 (i)이다. 출처의 단조성 명제(92–102)는 (3)의 (iii), Theorem sem-deduction(105–122)은 (6)이고 증명의 길이 같다. 출처 Proposition quant-terms(124–151)는 A(t) ⊨ ∃xA(x) 와 ∀xA(x) ⊨ A(t) 이고 (8)의 (i)(ii)의 Γ 가 한 원소인 경우이다. (8)의 (iii)(iv)는 출처의 건전성 증명의 ∀I 경우(soundness.tex:175–203)와 같은 논법이고, 출처는 ∃E 경우를 'Exercise'로 둔다(soundness.tex:275). (9)의 같음에 관한 두 귀결은 출처의 같음 규칙의 건전성(soundness-identity.tex:13–45)의 =I, =E 경우와 같은 내용이다. 명제 논리와 겹치는 곳 (2)는 이 사이트의 명제 논리식이 1차 논리식이기도 하다는 정의에서 생기는 것이다. 예 '전칭에서 상수로, 상수에서 존재로'의 앞 두 귀결은 출처 Proposition quant-terms 에서 t = c 인 경우이고, 상수 없이도 ∀x_1 R(x_1) ⊨ ∃x_1 R(x_1) 이 정의역이 공집합이 아니어서 성립한다는 것은 출처 structures.tex:94–107 의 여담(빈 정의역을 막아 ∃x(A(x) ∨ ¬A(x)) 가 타당해진다)과 같은 발상이다. 반례 '존재에서 전칭으로'의 첫 문장은 출처가 고유변수 조건이 없으면 ∃xA(x) 에서 ∀xA(x) 가 도출된다고 보인 뒤 적는 ∃xA(x) ⊭ ∀xA(x)(quantifier-rules.tex:103)와 같은 내용이고, 가정에 c 가 나오면 (8)의 (iii)을 쓸 수 없다는 끝 문장은 그 대목(85–103행)이 조건이 건전성에 필요하다고 적는 것과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 매개 상수, 언어 $L$과 $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, $M$-논리식, $M$-문장, $\mathrm{Sent}_M$, 화면 표기와 줄임말은 [[term-and-first-order-formula|항과 1차 논리식]]과 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 구조는 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 축소와 확장, $\mathfrak{M}[b/c]$는 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이다. 아래에서 $M$, $M'$은 어휘이다.

**정의.** $\Gamma \subseteq \mathrm{Sent}_M$이고 $A \in \mathrm{Sent}_M$이라 하자.

- $\Gamma$의 모형인 $M$-구조가 있으면 $\Gamma$가 **$M$-구조로 만족가능하다**(satisfiable)고 하고, 그렇지 않으면 **$M$-구조로 만족 불가능하다**고 한다. $\{A\}$가 그러하면 $A$가 그러하다고 한다.
- 모든 $M$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models A$이면 $A$가 **$M$-구조에서 타당하다**(valid)고 한다.
- $\Gamma$의 모형인 모든 $M$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models A$이면 $\Gamma \models_M A$로 쓰고, $A$가 $\Gamma$의 **논리적 귀결**이라 한다. 그렇지 않으면 $\Gamma \not\models_M A$로 쓴다. $\Gamma \models_M A$는 "모든 $M$-구조 $\mathfrak{M}$에 대하여, $\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \models A$이다"라는 명제이다.

(1)에 의해 이 세 가지는 $\Gamma$와 $A$를 담는 어휘 $M$에 기대지 않으므로, 아래와 1차 논리의 다른 항목에서는 $M$을 빼고 "만족가능하다", "만족 불가능하다", "타당하다", $\Gamma \models A$로 쓴다. 이 "만족가능"과 "타당"은 1차 문장에 대한 것이고, [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 명제 논리식의 "만족가능"과 "항진식"과 다른 정의이다. 기호 $\models$는 [[semantic-entailment|논리적 귀결]]의 명제 논리의 $\Gamma \models A$에도 쓰는데, $\Gamma$와 $A$가 1차 문장이면 이 항목의 뜻으로 읽는다. 두 뜻으로 다 읽히는 경우에는 (2)에 의해 답이 같다.

다음이 성립한다. 아래에서 $\Gamma$, $\Delta$는 $M$-문장의 집합이고 $A$, $B$, $C$는 $M$-문장이다.

1. (어휘와 무관) $M \subseteq M'$이면, $\Gamma \models_M A$인 것은 정확히 $\Gamma \models_{M'} A$일 때이고, $\Gamma$가 $M$-구조로 만족가능한 것은 정확히 $M'$-구조로 만족가능할 때이며, $A$가 $M$-구조에서 타당한 것은 정확히 $M'$-구조에서 타당할 때이다. 특히 언어 $L$의 $L$-문장에 대해서는 $L$-구조로 정한 것과 $L(\mathfrak{a})$-구조로 정한 것이 같다.
2. (명제 논리와 겹치는 곳) 명제 변수가 나오지 않는 [[propositional-formula|명제 논리식]]은 모든 어휘 $M$의 $M$-문장이다. $\Gamma$와 $A$가 그런 논리식으로 이루어져 있으면, 명제 논리의 뜻으로 $\Gamma \models A$인 것은 정확히 이 항목의 뜻으로 $\Gamma \models A$일 때이다. 그런 $A$에서, $A$가 항진식인 것은 정확히 타당할 때이고, $A$가 명제 논리의 뜻으로 만족가능한 것은 정확히 이 항목의 뜻으로 만족가능할 때이다.
3. (기본 성질)
   - (i) $\Gamma \not\models A$인 것은 정확히 $\mathfrak{M} \models \Gamma$이고 $\mathfrak{M} \not\models A$인 구조 $\mathfrak{M}$이 있을 때이다.
   - (ii) $A \in \Gamma$이면 $\Gamma \models A$이다.
   - (iii) (단조성) $\Gamma \subseteq \Delta$이고 $\Gamma \models A$이면 $\Delta \models A$이다.
   - (iv) (추이성) $\Delta$의 모든 원소 $B$에서 $\Gamma \models B$이고 $\Delta \models A$이면 $\Gamma \models A$이다. 특히 $\Gamma \models A$이고 $\Gamma \cup \{A\} \models B$이면 $\Gamma \models B$이다.
4. (타당) $A$가 타당한 것은 정확히 $\emptyset \models A$일 때이고, 정확히 모든 $\Gamma$에서 $\Gamma \models A$일 때이다.
5. (만족 불가능)
   - (i) $\Gamma \models A$인 것은 정확히 $\Gamma \cup \{\neg A\}$가 만족 불가능할 때이다.
   - (ii) $\Gamma \models \neg A$인 것은 정확히 $\Gamma \cup \{A\}$가 만족 불가능할 때이다.
   - (iii) 다음 셋은 서로 동치이다. (a) $\Gamma \models \bot$. (b) $\Gamma$는 만족 불가능하다. (c) 모든 $M$-문장 $B$에서 $\Gamma \models B$이다.
6. (의미론적 연역 정리) $\Gamma \cup \{A\} \models B$인 것은 정확히 $\Gamma \models (A \to B)$일 때이다.
7. (연결사)
   - (i) $\Gamma \models (A \land B)$인 것은 정확히 $\Gamma \models A$이고 $\Gamma \models B$일 때이다.
   - (ii) $\Gamma \models A$이면 $\Gamma \models (A \lor B)$이고 $\Gamma \models (B \lor A)$이다.
   - (iii) $\Gamma \models (A \lor B)$이고 $\Gamma \cup \{A\} \models C$이며 $\Gamma \cup \{B\} \models C$이면 $\Gamma \models C$이다.
   - (iv) $\Gamma \models A$이고 $\Gamma \models (A \to B)$이면 $\Gamma \models B$이다.
   - (v) $\Gamma \models A$이고 $\Gamma \models \neg A$이면 $\Gamma \models \bot$이다.
   - (vi) $\Gamma \cup \{\neg A\} \models \bot$이면 $\Gamma \models A$이다.
8. (양화사) $x$가 변수이고 $E$가 $\operatorname{FV}(E) \subseteq \{x\}$인 $M$-논리식이며 $t$가 닫힌 $M$-항이라 하자. [[substitution-lemma|대입 보조정리]]의 (3)에 의해 $E(t/x)$는 $M$-문장이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)에 의해 $\forall x E$와 $\exists x E$도 $M$-문장이다.
   - (i) $\Gamma \models \forall x E$이면 $\Gamma \models E(t/x)$이다.
   - (ii) $\Gamma \models E(t/x)$이면 $\Gamma \models \exists x E$이다.
   - (iii) $c$가 $M$의 $0$자리 항 기호이고 $\Gamma$의 어느 원소에도, $E$에도 나오지 않으며 $\Gamma \models E(c/x)$이면 $\Gamma \models \forall x E$이다.
   - (iv) $c$가 $M$의 $0$자리 항 기호이고 $\Gamma$의 어느 원소에도, $E$에도, $B$에도 나오지 않으며 $\Gamma \models \exists x E$이고 $\Gamma \cup \{E(c/x)\} \models B$이면 $\Gamma \models B$이다.
9. (같음) $t_1$, $t_2$가 닫힌 $M$-항이고 $E$가 $\operatorname{FV}(E) \subseteq \{x\}$인 $M$-논리식이면 $\emptyset \models t_1 \doteq t_1$이고, $\Gamma \models t_1 \doteq t_2$이고 $\Gamma \models E(t_1/x)$이면 $\Gamma \models E(t_2/x)$이다.
:::

:::english
Let $\Gamma$ be a set of $M$-sentences and $A$ an $M$-sentence. $\Gamma$ is **satisfiable** if some $M$-structure is a model of $\Gamma$; $A$ is **valid** if it is true in every $M$-structure; and $\Gamma \models A$ ($A$ is **entailed** by $\Gamma$) if $A$ is true in every $M$-structure that is a model of $\Gamma$.

1. These notions do not depend on the vocabulary $M$ containing $\Gamma$ and $A$.
2. On propositional formulas without propositional variables, they agree with the propositional notions.
3. If $A \in \Gamma$ then $\Gamma \models A$; entailment is monotone and transitive.
4. $A$ is valid iff $\emptyset \models A$ iff $\Gamma \models A$ for all $\Gamma$.
5. $\Gamma \models A$ iff $\Gamma \cup \{\neg A\}$ is unsatisfiable; $\Gamma \models \neg A$ iff $\Gamma \cup \{A\}$ is unsatisfiable; $\Gamma \models \bot$ iff $\Gamma$ is unsatisfiable iff $\Gamma$ entails every sentence.
6. (Semantic deduction theorem) $\Gamma \cup \{A\} \models B$ iff $\Gamma \models A \to B$.
7. Entailment respects the connectives as in the propositional case.
8. For a closed term $t$: $\Gamma \models \forall x E$ implies $\Gamma \models E(t/x)$, and $\Gamma \models E(t/x)$ implies $\Gamma \models \exists x E$. If a constant $c$ occurs neither in $\Gamma$ nor in $E$, then $\Gamma \models E(c/x)$ implies $\Gamma \models \forall x E$; if also $c$ does not occur in $B$, then $\Gamma \models \exists x E$ and $\Gamma \cup \{E(c/x)\} \models B$ imply $\Gamma \models B$.
9. $\models t_1 \doteq t_1$, and $\Gamma \models t_1 \doteq t_2$ and $\Gamma \models E(t_1/x)$ imply $\Gamma \models E(t_2/x)$.
:::

## 직관

명제 논리에서는 논리식의 진릿값을 정하는 것이 진릿값 할당이었고, $\Gamma \models A$는 "모든 할당에서, $\Gamma$가 참이면 $A$도 참"이었습니다. 1차 논리에서는 그 자리에 구조가 옵니다. 문장의 참은 구조에서 정해지므로, $\Gamma \models A$는 "모든 구조에서, $\Gamma$가 참이면 $A$도 참"입니다. 정의의 모양이 같아서 (3)–(7)은 명제 논리의 것과 같은 진술이고 증명도 같습니다.

다른 점은 "모든 구조"가 집합이 아니라는 것입니다. 할당 전체는 집합 $\{T, F\}^{\mathrm{PVar}}$이었지만, 구조 전체를 모은 집합은 만들지 않습니다. $\Gamma \models A$는 "어떤 구조든"으로 시작하는 전칭 명제이고, 이 강의는 그 명제를 증명하거나(모든 구조에 대한 논법), 반례가 되는 구조 하나를 만들어 부정합니다.

(1)은 어휘를 바꿔도 답이 같다는 것입니다. 큰 어휘의 구조는 축소하면 작은 어휘의 구조가 되고, 작은 어휘의 구조는 확장하면 큰 어휘의 구조가 되며, 두 경우 모두 작은 어휘의 문장의 참이 그대로이기 때문입니다. 그래서 $L$-문장에 대한 귀결을 $L(\mathfrak{a})$-구조로 따져도 되고, 그 반대도 됩니다.

(8)의 (iii)은 "$c$에 대해 성립하면 모든 것에 대해 성립한다"는 수학의 흔한 논법입니다. "$c$를 아무 원소로 잡자"고 말할 수 있는 것은 $c$가 가정 $\Gamma$에 나오지 않아 $c$의 해석을 바꾸어도 $\Gamma$의 모형이 그대로 모형이기 때문입니다. $c$가 $\Gamma$에 나오면 이것이 깨질 수 있습니다(아래 반례).

## 성질의 증명

:::proof
아래에서 $\mathfrak{M}$의 정의역을 $D$로 쓴다.

**(1)** $\Gamma \models_M A$라 하고 $\mathfrak{M}'$이 $\Gamma$의 모형인 $M'$-구조라 하자. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (2)의 (iii)에 의해 $\mathfrak{M}'|_M$은 $\Gamma$의 모형인 $M$-구조이므로 $\mathfrak{M}'|_M \models A$이고, 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{M}' \models A$이다. 그래서 $\Gamma \models_{M'} A$이다. 거꾸로 $\Gamma \models_{M'} A$라 하고 $\mathfrak{M}$이 $\Gamma$의 모형인 $M$-구조라 하자. 정의역이 공집합이 아니므로 $a \in D$가 있고, 구조의 축소와 확장의 (4)에 의해 $\mathfrak{M}$의 $M'$으로의 확장 $\mathfrak{M}'$이 있다. 구조의 축소와 확장의 (2)의 (iii)에 의해 $\mathfrak{M}' \models \Gamma$이므로 $\mathfrak{M}' \models A$이고, 다시 같은 (iii)에 의해 $\mathfrak{M} \models A$이다. 만족가능은 같은 두 방향의 논법(축소와 확장)으로, 타당은 $\Gamma = \emptyset$인 경우이다([[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 모든 구조는 $\emptyset$의 모형이다). 마지막 문장은 $M = L$, $M' = L(\mathfrak{a})$인 경우이다.

**(2)** 명제 변수가 나오지 않는 명제 논리식을 이 증명에서 "닫힌 명제 논리식"이라 부른다. [[term-and-first-order-formula|항과 1차 논리식]]의 (6)에 의해 닫힌 명제 논리식은 모든 어휘 $M$의 $M$-논리식이다. [[propositional-formula|명제 논리식]]의 (3)에 의해 그 안에 나오는 기호는 $\bot$과 연결사뿐이므로 변수가 나오지 않고, [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (3)에 의해 $\operatorname{FV}$가 공집합, 곧 $M$-문장이다.

닫힌 명제 논리식 $A$에서, 명제 논리식에 대한 귀납법(명제 논리식의 (2))으로 다음 성질을 보인다: "$A$가 닫힌 명제 논리식이면, 모든 진릿값 할당 $v$와 모든 $M$-구조 $\mathfrak{M}$에서 $v \models A$인 것은 정확히 $\mathfrak{M} \models A$일 때이다." [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 $\operatorname{PV}$의 등식에 의해 $\operatorname{PV}(\neg B) = \operatorname{PV}(B)$이고 $\operatorname{PV}((B \ast C)) = \operatorname{PV}(B) \cup \operatorname{PV}(C)$이므로, $\neg B$나 $(B \ast C)$가 닫혀 있으면 $B$와 $C$도 닫혀 있다. 원자 논리식 가운데 닫힌 것은 $\bot$뿐이고, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (i)과 만족은 자유변수의 값으로 정해진다의 (4)의 (i)에 의해 양쪽 모두 성립하지 않는다. $\neg B$이면 진릿값 할당의 (2)의 (iii)과 만족은 자유변수의 값으로 정해진다의 (4)의 (ii)에 의해 두 조건이 각각 "$v \not\models B$", "$\mathfrak{M} \not\models B$"이고 귀납 가정에 의해 같다. 두 기호열 $\neg B$는 두 정의에서 같은 기호열 $\langle \neg \rangle \frown B$이다. $(B \ast C)$이면 진릿값 할당의 (2)의 (iv)–(vi)과 만족은 자유변수의 값으로 정해진다의 (4)의 (iii)에 의해 같은 모양의 조건이고 귀납 가정에 의해 같다.

진릿값 할당의 (4)에 의해 진릿값 할당이 있고, 구조의 축소와 확장의 (4)에 의해 $M$-구조가 있다(정의역 $\{1\}$). 그래서 닫힌 명제 논리식 $B$마다, "$B$가 참"이라는 명제를 할당 하나나 구조 하나에서 정하면, 그것은 모든 할당에서 $v \models B$인 것, 모든 구조에서 $\mathfrak{M} \models B$인 것과 같다. 명제 논리의 뜻의 $\Gamma \models A$는 [[semantic-entailment|논리적 귀결]]의 정의에 의해 "모든 할당 $v$에서, $\Gamma$의 모든 원소가 $v$에서 참이면 $A$가 $v$에서 참"이고, 위 성질에 의해 이것은 "$\Gamma$의 모든 원소가 참이면 $A$가 참"과 같으며, 이 항목의 뜻도 같은 까닭으로 이것과 같다. 항진식과 타당, 두 만족가능도 같은 논법이다.

**(3)** (i)은 정의의 부정이다. (ii) $\mathfrak{M} \models \Gamma$이면 $A \in \Gamma$이므로 $\mathfrak{M} \models A$이다. (iii) $\mathfrak{M} \models \Delta$이면 만족은 자유변수의 값으로 정해진다의 (6)에 의해 $\mathfrak{M} \models \Gamma$이므로 $\mathfrak{M} \models A$이다. (iv) $\mathfrak{M} \models \Gamma$이면 $\Delta$의 모든 원소 $B$에서 $\mathfrak{M} \models B$, 곧 $\mathfrak{M} \models \Delta$이므로 $\mathfrak{M} \models A$이다. 특별한 경우는 $\Delta = \Gamma \cup \{A\}$로 두고 (ii)를 쓴 것이다.

**(4)** 모든 구조가 $\emptyset$의 모형이므로 $\emptyset \models A$는 "모든 구조에서 $\mathfrak{M} \models A$"와 같다. $\emptyset \models A$이면 (3)의 (iii)에 의해 모든 $\Gamma$에서 $\Gamma \models A$이고, 거꾸로는 $\Gamma = \emptyset$을 넣으면 된다.

아래 (5)–(7)에서는 만족은 자유변수의 값으로 정해진다의 (4)와 (6)을 쓴다.

**(5)** (i) $\Gamma \models A$이고 $\mathfrak{M} \models \Gamma \cup \{\neg A\}$인 구조가 있다면 $\mathfrak{M} \models A$이고 $\mathfrak{M} \models \neg A$인데, (4)의 (ii)에 의해 둘 가운데 정확히 하나만 성립하므로 모순이다. 거꾸로 $\Gamma \cup \{\neg A\}$가 만족 불가능하고 $\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \not\models \neg A$이므로 $\mathfrak{M} \models A$이다. (ii) $\Gamma \models \neg A$인 것은 "$\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \not\models A$"이고, 이것은 정확히 $\mathfrak{M} \models \Gamma \cup \{A\}$인 구조가 없다는 것이다. (iii) $\mathfrak{M} \not\models \bot$이므로 $\Gamma \models \bot$은 $\Gamma$의 모형이 없다는 것과 같다. 모형이 없으면 "$\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \models B$"는 가정이 성립하는 구조가 없어 모든 $B$에서 참이다. (c)에서 $B = \bot$을 넣으면 (a)이다.

**(6)** $\Gamma \cup \{A\} \models B$이고 $\mathfrak{M} \models \Gamma$라 하자. $\mathfrak{M} \models A$이면 $\mathfrak{M} \models \Gamma \cup \{A\}$이므로 $\mathfrak{M} \models B$이다. 그래서 $\mathfrak{M} \not\models A$이거나 $\mathfrak{M} \models B$이고, (4)의 (iii)에 의해 $\mathfrak{M} \models (A \to B)$이다. 거꾸로 $\Gamma \models (A \to B)$이고 $\mathfrak{M} \models \Gamma \cup \{A\}$이면 $\mathfrak{M} \models (A \to B)$이고 $\mathfrak{M} \models A$이므로 $\mathfrak{M} \models B$이다.

**(7)** $\mathfrak{M} \models \Gamma$인 구조 $\mathfrak{M}$을 잡고 (4)의 (iii)을 쓴다. (i) $\mathfrak{M} \models (A \land B)$는 정확히 두 참이 함께 성립할 때이다. (ii) $\mathfrak{M} \models A$이면 두 논리합이 참이다. (iii) $\mathfrak{M} \models A$이거나 $\mathfrak{M} \models B$이고, 앞의 경우 $\mathfrak{M} \models \Gamma \cup \{A\}$이므로 $\mathfrak{M} \models C$이며 뒤의 경우도 같다. (iv) $\mathfrak{M} \models A$이고 $\mathfrak{M} \models (A \to B)$이므로 $\mathfrak{M} \models B$이다. (v) $\mathfrak{M} \models A$와 $\mathfrak{M} \models \neg A$가 함께 성립할 수 없으므로 $\Gamma$의 모형이 없고, (5)의 (iii)에서 나온다. (vi) (5)의 (iii)에 의해 $\Gamma \cup \{\neg A\}$가 만족 불가능하므로 (5)의 (i)에서 나온다.

**(8)** $\mathfrak{M} \models \Gamma$인 구조 $\mathfrak{M}$과 $D$ 위의 할당 $s$를 잡는다(할당은 [[satisfaction-in-a-structure|항의 값과 만족]]의 (4)에 의해 있다).

(i) $\mathfrak{M} \models \forall x E$이므로 [[substitution-lemma|대입 보조정리]]의 (4)에 의해 $\mathfrak{M} \models E(t/x)$이다. (ii)도 대입 보조정리의 (4)이다.

(iii) $b \in D$를 아무것이나 잡고 $\mathfrak{M}_b = \mathfrak{M}[b/c]$로 둔다. $c$가 $\Gamma$의 어느 원소에도 나오지 않으므로 구조의 축소와 확장의 (5)의 (iii)에 의해 $\mathfrak{M}_b \models \Gamma$이고, 가정에 의해 $\mathfrak{M}_b \models E(c/x)$이다. 같은 항목의 (5)의 (i)에 의해 $c^{\mathfrak{M}_b} = b$이고 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 닫힌 항 $\langle c \rangle$의 값도 $b$이므로, 대입 보조정리의 (3)에 의해 $\mathfrak{M}_b \models E[s[b/x]]$이다. $c$가 $E$에 나오지 않으므로 구조의 축소와 확장의 (5)의 (ii)에 의해 $\mathfrak{M} \models E[s[b/x]]$이다. $b$는 아무것이었으므로 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)에 의해 $\mathfrak{M} \models \forall x E$이다.

(iv) $\mathfrak{M} \models \exists x E$이므로 만족은 자유변수의 값으로 정해진다의 (5)의 (iii)에 의해 $\mathfrak{M} \models E[s[b/x]]$인 $b \in D$가 있다. $\mathfrak{M}_b = \mathfrak{M}[b/c]$로 두면 (iii)과 같은 까닭으로 $\mathfrak{M}_b \models \Gamma$이고, $c$가 $E$에 나오지 않으므로 $\mathfrak{M}_b \models E[s[b/x]]$이며, $c^{\mathfrak{M}_b} = b$이므로 대입 보조정리의 (3)에 의해 $\mathfrak{M}_b \models E(c/x)$이다. 그래서 $\mathfrak{M}_b \models \Gamma \cup \{E(c/x)\}$이고 가정에 의해 $\mathfrak{M}_b \models B$이다. $c$가 $B$에 나오지 않으므로 구조의 축소와 확장의 (5)의 (ii)와 만족은 자유변수의 값으로 정해진다의 (3)에 의해 $\mathfrak{M} \models B$이다.

**(9)** [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)에 의해 $\mathfrak{M} \models (t_1 \doteq t_1)[s]$인 것은 $t_1^{\mathfrak{M}}[s] = t_1^{\mathfrak{M}}[s]$일 때이므로 늘 성립하고, $t_1 \doteq t_1$은 문장이므로 모든 구조에서 참이다. 다음으로 $\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \models t_1 \doteq t_2$이므로 같은 이유로 $t_1^{\mathfrak{M}} = t_2^{\mathfrak{M}}$이고, $\mathfrak{M} \models E(t_1/x)$이므로 대입 보조정리의 (5)에 의해 $\mathfrak{M} \models E(t_2/x)$이다.
:::

## 예시와 반례

이 절에서 $R$은 한 자리 관계 기호 $R^1_1$, $c$는 상수 기호 $f^0_1$이고, 어휘는 $\{R, c\}$입니다.

:::example[같음 기호만 쓰는 타당한 문장]
$\forall x_1\, x_1 \doteq x_1$은 타당합니다. 어떤 구조 $\mathfrak{M}$과 할당 $s$에서도 $a \in D$마다 $s[a/x_1]$ 아래에서 $x_1$의 값이 $a$이고 $a = a$이기 때문입니다. 이 문장은 명제 논리식이 아니므로(변수와 $\forall$, $\doteq$가 나옵니다) 항진식인지를 물을 수 없습니다. 한편 $\exists x_1\, R(x_1)$을 $B$라 하면 $(B \lor \neg B)$도 타당합니다. 모든 구조에서 $B$와 $\neg B$ 가운데 하나가 참이기 때문이고, 이것은 명제 논리의 항진식 $(p_1 \lor \neg p_1)$의 $p_1$ 자리에 $B$를 넣은 꼴입니다.
:::

:::example[전칭에서 상수로, 상수에서 존재로]
(8)의 (i)과 (ii)에 의해 $\{\forall x_1\, R(x_1)\} \models R(c)$이고 $\{R(c)\} \models \exists x_1\, R(x_1)$이며, (3)의 (iv)에 의해 $\{\forall x_1\, R(x_1)\} \models \exists x_1\, R(x_1)$입니다. 마지막 귀결에는 상수 기호가 필요 없습니다. 어휘 $\{R\}$의 구조에서도 정의역이 공집합이 아니므로 $\forall x_1\, R(x_1)$이 참이면 정의역의 원소 하나가 $R$의 해석에 들고, $\exists x_1\, R(x_1)$이 참입니다. (1)에 의해 어휘 $\{R\}$로 따지든 $\{R, c\}$로 따지든 답이 같습니다.
:::

:::counterexample[존재에서 전칭으로]
$\{\exists x_1\, R(x_1)\} \not\models \forall x_1\, R(x_1)$입니다. 정의역이 $\{1, 2\}$이고 $R$을 $\{\langle 1 \rangle\}$로 해석하는 구조는 앞 문장의 모형이지만 뒤 문장은 거짓입니다($x_1$의 값이 $2$인 할당). 같은 구조에서 $c$를 $1$로 해석하면 $\{R(c)\} \models \forall x_1\, R(x_1)$도 성립하지 않음을 봅니다. (8)의 (iii)은 $c$가 가정에 나오지 않아야 합니다. 여기서 가정 $R(c)$에 $c$가 나옵니다.
:::

## 확인 질문

:::check[$\Gamma = \emptyset$ 은 만족가능한가?]
그렇습니다. 모든 구조가 $\emptyset$의 모형이고([[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)), 구조는 있습니다([[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)). 그래서 (5)의 (iii)에 의해 $\emptyset \not\models \bot$입니다.
:::

:::check[$\{\bot\} \models A$ 인가?]
모든 문장 $A$에서 그렇습니다. $\bot$은 어느 구조에서도 참이 아니므로 $\{\bot\}$은 만족 불가능하고, (5)의 (iii)에 의해 모든 문장을 귀결합니다. 명제 논리의 뜻으로 읽어도 $A$가 명제 변수가 없는 명제 논리식이면 (2)에 의해 같은 답입니다.
:::

:::check[(8)의 (iii)에서 $c$ 가 $E$ 에 나오면 어떻게 되는가?]
결론이 틀릴 수 있습니다. $E = (x_1 \doteq c)$이면 $E(c/x_1) = (c \doteq c)$이고 $\emptyset \models c \doteq c$이지만, 정의역이 $\{1, 2\}$인 구조에서 $\forall x_1\, x_1 \doteq c$는 거짓입니다($x_1$의 값을 $c$의 해석이 아닌 원소로 주는 할당).
:::

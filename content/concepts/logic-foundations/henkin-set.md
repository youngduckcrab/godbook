---
title: 헨킨 집합
title_en: Henkin Set
aliases: [헨킨 집합 (1차 논리), 증인을 갖는 완전한 무모순 집합, 완전한 무모순 집합 (1차 논리), saturated set, Henkin set, complete consistent set of sentences]
kind: definition
field: logic-foundations
msc: ["03B10", "03C07"]
level: undergrad
summary: L(𝔞)-문장의 집합 Γ 가 모든 문장 A 에 대해 A 나 ¬A 를 원소로 갖고 무모순이며, ∃xA 를 원소로 가지면 어떤 닫힌 항 t 로 A(t/x) 도 원소로 가질 때 Γ 를 헨킨 집합이라 한다. 완전한 무모순 집합은 도출되는 문장을 모두 원소로 갖고 연결사와 같음을 명제 논리처럼 다루며, 헨킨 집합에서는 ∀xA 와 ∃xA 를 갖는지가 닫힌 항의 대입으로 정해진다. 덮인 구조에서 참인 문장 전체는 헨킨 집합이다.
requires: [complete-consistent-set-propositional, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, derivability-first-order, basic-derivations-propositional, basic-derivations-with-quantifiers, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, reduct-and-expansion-of-structures, validity-and-entailment-first-order, satisfiable-implies-consistent, string-of-symbols, set-operations, subset]
sources:
  - ref: open-logic-project-text
    loc: "Complete Consistent Sets of Sentences 절, Definition def:complete-set 과 Proposition prop:ccs, content/first-order-logic/completeness/complete-consistent-sets.tex:19–23, 60–209; Henkin Expansion 절, Definition (Saturated set) 와 Proposition prop:saturated-instances, content/first-order-logic/completeness/henkin-expansions.tex:39–47, 160–211; Identity 절, Proposition prop:approx-equiv 와 그 증명, content/first-order-logic/completeness/identity.tex:35–80; Construction of a Model 절, 설명 글, content/first-order-logic/completeness/construction-of-model.tex:100–114"
    checked: original
    note: "complete-consistent-sets.tex 는 FOL 태그를 켠 판을 읽었다. 완전함의 정의는 출처 19–23행의 Definition def:complete-set('for any sentence A, either A ∈ Γ or ¬A ∈ Γ')이고, (1)의 첫 문장과 (4)–(6)은 출처의 Proposition prop:ccs(60–76행)이며 증명도 연결사마다의 도출을 쓰는 같은 길이다. 출처의 헨킨 조건은 Definition 'Saturated set'(henkin-expansions.tex:39–47)으로, 자유변수가 하나인 모든 논리식 A(x) 에 대해 상수 c 가 있어 (∃xA(x) → A(c)) ∈ Γ 라는 꼴이다. 이 항목의 정의는 그 대신 '∃xA ∈ Γ 이면 어떤 닫힌 항 t 로 A(t/x) ∈ Γ' 를 조건으로 두고, 완전함과 무모순을 정의에 함께 넣었다. (8)과 (9)는 출처의 Proposition prop:saturated-instances(160–168행)이고, 출처의 증명(170–211행)은 포화 조건의 문장 (∃x¬A(x) → ¬A(c)) 를 쓴다. 이 항목의 (8)의 증명은 ¬∀xE 에서 ∃x¬E 를 도출해 정의의 조건을 쓴다. 출처는 (8)의 증명 안의 한 도출을 'Exercise: give the derivation'(195–202행)으로 남긴다. (7)은 출처의 Identity 절 Proposition prop:approx-equiv(identity.tex:35–55)가 관계 ≈('t ≈ t′ iff t = t′ ∈ Γ*')의 성질로 진술하는 것을 원소의 말로 적은 것이고, 출처는 그 증명(57–80행)에서 진술을 다섯 가지 도출 가능성으로 줄인 뒤 각각의 도출은 적지 않고, 증명을 마저 쓰는 것을 문제 'Complete the proof of prop:approx-equiv'(82–84행)로 남긴다. 출처의 (4)와 (5)는 자리 하나만 바꾸고, 이 항목의 (7)의 (iv)와 (v)는 모든 자리를 한꺼번에 바꾼다. 예 '원소가 하나인 구조에서 참인 문장 전체'의 문장 ∀x∀y x≐y 는 출처의 Identity 절 끝 글(identity.tex:193–203)이 'a consistent sentence, but is satisfied only in structures with a domain that contains exactly one element' 라고 드는 문장이다. (10)의 덮인 구조는 출처의 Construction of a Model 절 설명 글(construction-of-model.tex:100–114)이 'M may not be covered' 라고 하며 양화 문장과 대입의 관계를 설명하는 데 쓰는 개념이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(증인 번호의 고르지 않는 정의, Γ ⊆ Sent_L 의 경계)"
updated: 2026-12-16
---

:::statement
언어, $L(\mathfrak{a})$, 매개 상수 $\mathfrak{a}_n$은 [[first-order-language|1차 언어]]의 것이고, 닫힌 항, $\doteq$, 화면 표기와 줄임말 $\top$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $\vdash_L$, 무모순인 집합, 모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 구조는 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 덮인 구조는 [[substitution-lemma|대입 보조정리]]의 (6)의 것이다. 아래에서 $L$은 언어이고 $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이다.

**완전한 집합.** 모든 $L(\mathfrak{a})$-문장 $A$에 대하여 $A \in \Gamma$이거나 $\neg A \in \Gamma$일 때 $\Gamma$가 **완전하다**(complete)고 한다. 완전하고 무모순인 $\Gamma$를 $L(\mathfrak{a})$-문장의 **완전한 무모순 집합**(complete consistent set)이라 한다.

**헨킨 집합.** $\Gamma$가 $L(\mathfrak{a})$-문장의 완전한 무모순 집합이고, 모든 변수 $x$와 $\operatorname{FV}(A) \subseteq \{x\}$인 모든 $L(\mathfrak{a})$-논리식 $A$에 대하여 $\exists x A \in \Gamma$이면 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $A(t/x) \in \Gamma$일 때, $\Gamma$를 ($L$의) **헨킨 집합**(Henkin set)이라 하고 그런 $t$를 $\exists x A$의 **증인**(witness)이라 한다.

이 "완전한 무모순 집합"은 $L(\mathfrak{a})$-문장의 집합에 붙는 말이고, [[complete-consistent-set-propositional|완전한 무모순 집합]]의 명제 논리식의 집합에 대한 정의와 다르다. 이 "완전"은 집합의 성질이므로, 도출 가능성에 붙는 "완전성 정리"의 "완전성"과도, 실수의 완비성(completeness)과도 다른 말이다.

다음이 성립한다. (1)–(7)에서 $\Gamma$는 $L(\mathfrak{a})$-문장의 완전한 무모순 집합이고, (8)과 (9)에서 $\Gamma$는 헨킨 집합이다. $A$, $B$는 $L(\mathfrak{a})$-문장, $s$, $t$, $u$, $s_1, \dots, s_k$, $t_1, \dots, t_k$는 닫힌 $L(\mathfrak{a})$-항, $x$는 변수, $E$는 $\operatorname{FV}(E) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식이다.

1. (도출되는 것은 원소이다) $\Gamma \vdash_L A$이면 $A \in \Gamma$이다. 따라서 $A \in \Gamma$인 것은 정확히 $\Gamma \vdash_L A$일 때이다.
2. (부정) $\neg A \in \Gamma$인 것은 정확히 $A \notin \Gamma$일 때이다. 곧 $A$와 $\neg A$ 가운데 정확히 하나가 $\Gamma$의 원소이다.
3. (거짓 상수) $\bot \notin \Gamma$이고 $\top \in \Gamma$이다.
4. (논리곱) $(A \land B) \in \Gamma$인 것은 정확히 $A \in \Gamma$이고 $B \in \Gamma$일 때이다.
5. (논리합) $(A \lor B) \in \Gamma$인 것은 정확히 $A \in \Gamma$이거나 $B \in \Gamma$일 때이다.
6. (조건문) $(A \to B) \in \Gamma$인 것은 정확히 $A \notin \Gamma$이거나 $B \in \Gamma$일 때이다.
7. (같음)
   - (i) $t \doteq t \in \Gamma$이다.
   - (ii) $s \doteq t \in \Gamma$이면 $t \doteq s \in \Gamma$이다.
   - (iii) $s \doteq t \in \Gamma$이고 $t \doteq u \in \Gamma$이면 $s \doteq u \in \Gamma$이다.
   - (iv) $f$가 $L(\mathfrak{a})$의 $k$자리 항 기호($k \ge 1$)이고 모든 $i \in \{1, \dots, k\}$에서 $s_i \doteq t_i \in \Gamma$이면 $f s_1 \dots s_k \doteq f t_1 \dots t_k \in \Gamma$이다.
   - (v) $R$이 $L$의 $k$자리 관계 기호($k \ge 0$)이고 모든 $i \in \{1, \dots, k\}$에서 $s_i \doteq t_i \in \Gamma$이며 $R s_1 \dots s_k \in \Gamma$이면 $R t_1 \dots t_k \in \Gamma$이다.
8. (전칭) $\forall x E \in \Gamma$인 것은 정확히 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $E(t/x) \in \Gamma$일 때이다.
9. (존재) $\exists x E \in \Gamma$인 것은 정확히 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $E(t/x) \in \Gamma$일 때이다.
10. (덮인 구조에서 참인 문장 전체) $\mathfrak{M}$이 덮인 $L(\mathfrak{a})$-구조이면
    $$
    \Gamma_{\mathfrak{M}} = \{A \in \mathrm{Sent}_{L(\mathfrak{a})} : \mathfrak{M} \models A\}
    $$
    는 헨킨 집합이다.
:::

:::english
Let $L$ be a language and $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$. The set $\Gamma$ is **complete** if for every $L(\mathfrak{a})$-sentence $A$, either $A \in \Gamma$ or $\neg A \in \Gamma$; a complete and consistent $\Gamma$ is a **complete consistent set** of $L(\mathfrak{a})$-sentences. The set $\Gamma$ is a **Henkin set** (for $L$) if it is a complete consistent set of $L(\mathfrak{a})$-sentences and, for every variable $x$ and every $L(\mathfrak{a})$-formula $A$ with $\operatorname{FV}(A) \subseteq \{x\}$, whenever $\exists x A \in \Gamma$ there is a closed $L(\mathfrak{a})$-term $t$ (a **witness**) with $A(t/x) \in \Gamma$.

This notion is about sets of $L(\mathfrak{a})$-sentences and differs from the propositional complete consistent sets; "complete" here is a property of sets, not the completeness of the completeness theorem nor the completeness of the reals.

In (1)–(7), $\Gamma$ is a complete consistent set of $L(\mathfrak{a})$-sentences; in (8) and (9), $\Gamma$ is a Henkin set. Here $A$, $B$ are $L(\mathfrak{a})$-sentences, $s, t, u, s_i, t_i$ closed $L(\mathfrak{a})$-terms, $x$ a variable, and $E$ an $L(\mathfrak{a})$-formula with $\operatorname{FV}(E) \subseteq \{x\}$.

1. If $\Gamma \vdash_L A$, then $A \in \Gamma$. Hence $A \in \Gamma$ iff $\Gamma \vdash_L A$.
2. $\neg A \in \Gamma$ iff $A \notin \Gamma$.
3. $\bot \notin \Gamma$ and $\top \in \Gamma$.
4. $(A \land B) \in \Gamma$ iff $A \in \Gamma$ and $B \in \Gamma$.
5. $(A \lor B) \in \Gamma$ iff $A \in \Gamma$ or $B \in \Gamma$.
6. $(A \to B) \in \Gamma$ iff $A \notin \Gamma$ or $B \in \Gamma$.
7. (i) $t \doteq t \in \Gamma$. (ii) If $s \doteq t \in \Gamma$, then $t \doteq s \in \Gamma$. (iii) If $s \doteq t \in \Gamma$ and $t \doteq u \in \Gamma$, then $s \doteq u \in \Gamma$. (iv) If $f$ is a $k$-place term symbol of $L(\mathfrak{a})$ ($k \ge 1$) and $s_i \doteq t_i \in \Gamma$ for all $i$, then $f s_1 \dots s_k \doteq f t_1 \dots t_k \in \Gamma$. (v) If $R$ is a $k$-place relation symbol of $L$ ($k \ge 0$), $s_i \doteq t_i \in \Gamma$ for all $i$, and $R s_1 \dots s_k \in \Gamma$, then $R t_1 \dots t_k \in \Gamma$.
8. $\forall x E \in \Gamma$ iff $E(t/x) \in \Gamma$ for every closed $L(\mathfrak{a})$-term $t$.
9. $\exists x E \in \Gamma$ iff $E(t/x) \in \Gamma$ for some closed $L(\mathfrak{a})$-term $t$.
10. If $\mathfrak{M}$ is a covered $L(\mathfrak{a})$-structure, then
    $$
    \Gamma_{\mathfrak{M}} = \{A \in \mathrm{Sent}_{L(\mathfrak{a})} : \mathfrak{M} \models A\}
    $$
    is a Henkin set.
:::

## 직관

완전성 정리의 증명은 무모순인 문장의 집합 하나에서 그것을 참으로 만드는 구조를 실제로 만드는 일입니다. 명제 논리에서는 [[complete-consistent-set-propositional|완전한 무모순 집합]]까지 넓힌 뒤 명제 변수의 칸만 읽어 할당을 만들었습니다. 1차 논리에서는 구조의 정의역을 무엇으로 할지부터 정해야 하는데, 이 강의는 닫힌 항 자신을 정의역의 원소로 씁니다. 그러면 "어떤 것이 $A$이다"라는 문장 $\exists x A$가 참이 되려면 그 "어떤 것"이 닫힌 항이어야 합니다.

헨킨 집합은 그 요구를 집합의 성질로 적은 것입니다. $\exists x A$를 원소로 가지면 "그것이 바로 $t$다"라는 $A(t/x)$도 원소로 가집니다. 증인을 늘 이름으로 불러 둔 답안지라고 할 수 있습니다.

(1)–(7)은 완전한 무모순 집합이면 성립하고, 명제 논리의 완전한 무모순 집합과 같은 이유로 성립합니다. 증인 조건이 쓰이는 것은 (8)과 (9)의 한 방향씩입니다. (9)의 "$\exists x E \in \Gamma$이면 증인이 있다"는 정의 그대로이고, (8)의 "모든 대입이 원소이면 $\forall x E$도 원소이다"는 $\forall x E$가 빠졌다고 하면 $\exists x \neg E$가 원소가 되고 그 증인 $t$에서 $\neg E(t/x)$가 원소가 되어 어긋난다는 것입니다. 아래 반례는 증인 조건이 없으면 (8)의 이 방향이 실제로 깨진다는 것을 보여 줍니다.

(10)은 헨킨 집합이 실제로 있다는 것을 보여 줍니다. 정의역의 모든 원소가 닫힌 항의 값인 구조에서 참인 문장을 모두 모으면 헨킨 집합이 됩니다. 거꾸로 무모순인 집합 하나에서 시작해 헨킨 집합을 만드는 것은 바로 다음 항목인 헨킨 확장 보조정리가 합니다.

## 성질의 증명

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를 뜻한다. "명제 도출 (k)"는 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (k)의 진술을 도출 (10)에 의해 $L(\mathfrak{a})$-문장과 $\vdash_L$로 읽은 것을 뜻한다. $\{A_1, \dots, A_k\} \subseteq \Gamma$이고 $A_1, \dots, A_k \vdash_L B$이면 도출 (3)에 의해 $\Gamma \vdash_L B$이다. 이것을 "도출 (3)으로 옮긴다"고 적는다. $\Gamma \cup \Gamma = \Gamma$는 [[set-operations|집합의 연산]]의 정의로 확인한다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\neg A$, $(A \ast B)$는 문장이고, 같은 항목의 (2)에 의해 닫힌 항으로 된 $t_1 \doteq t_2$와 $R t_1 \dots t_k$는 문장이다.

**(1)** $\Gamma \vdash_L A$라 하고 $A \notin \Gamma$라 가정하자. $\Gamma$가 완전하므로 $\neg A \in \Gamma$이고, 도출 (11)의 (v)에 의해 $\Gamma$는 모순인 집합이다. 이것은 $\Gamma$가 무모순이라는 데 어긋나므로 $A \in \Gamma$이다. 거꾸로 $A \in \Gamma$이면 도출 (2)에 의해 $\Gamma \vdash_L A$이다.

**(2)** $\neg A \in \Gamma$이고 $A \in \Gamma$라 가정하면 도출 (2)에 의해 $\Gamma \vdash_L A$이고, 도출 (11)의 (v)에 의해 $\Gamma$는 모순인 집합이 되어 어긋난다. 따라서 $\neg A \in \Gamma$이면 $A \notin \Gamma$이다. 거꾸로 $A \notin \Gamma$이면 $\Gamma$가 완전하므로 $\neg A \in \Gamma$이다.

**(3)** $\bot \in \Gamma$이면 도출 (2)에 의해 $\Gamma \vdash_L \bot$이 되어 어긋나므로 $\bot \notin \Gamma$이다. 명제 도출 (4)의 (v)에 의해 $\emptyset \vdash_L \neg \bot$이고, 도출 (3)에 의해 $\Gamma \vdash_L \neg \bot$이므로 (1)에 의해 $\top = \neg \bot \in \Gamma$이다.

**(4)** $(A \land B) \in \Gamma$이면 도출 (2)에 의해 $\Gamma \vdash_L (A \land B)$이고, 도출 (7)의 (i)의 둘째 문장에 의해 $\Gamma \vdash_L A$, $\Gamma \vdash_L B$이므로 (1)에 의해 $A, B \in \Gamma$이다. 거꾸로 $A, B \in \Gamma$이면 도출 (2)에 의해 $\Gamma \vdash_L A$, $\Gamma \vdash_L B$이고, 도출 (7)의 (i)의 첫 문장에 의해 $\Gamma = \Gamma \cup \Gamma \vdash_L (A \land B)$이므로 (1)에 의해 $(A \land B) \in \Gamma$이다.

**(5)** $(A \lor B) \in \Gamma$이고 $A \notin \Gamma$, $B \notin \Gamma$라 가정하자. (2)에 의해 $\neg A, \neg B \in \Gamma$이다. 명제 도출 (2)의 (v)에 의해 $(A \lor B), \neg A, \neg B \vdash_L \bot$이고, 이것을 도출 (3)으로 옮기면 $\Gamma \vdash_L \bot$이 되어 어긋난다. 따라서 $A \in \Gamma$이거나 $B \in \Gamma$이다. 거꾸로 $A \in \Gamma$이거나 $B \in \Gamma$이면 도출 (2)와 도출 (7)의 (ii)의 첫 문장에 의해 $\Gamma \vdash_L (A \lor B)$이므로 (1)에 의해 $(A \lor B) \in \Gamma$이다.

**(6)** $(A \to B) \in \Gamma$이고 $A \in \Gamma$이면 도출 (2)에 의해 $\Gamma \vdash_L (A \to B)$, $\Gamma \vdash_L A$이고, 도출 (7)의 (iii)의 둘째 문장에 의해 $\Gamma = \Gamma \cup \Gamma \vdash_L B$이므로 (1)에 의해 $B \in \Gamma$이다. 그래서 $(A \to B) \in \Gamma$이면 $A \notin \Gamma$이거나 $B \in \Gamma$이다. 거꾸로, $A \notin \Gamma$이면 (2)에 의해 $\neg A \in \Gamma$이고 명제 도출 (3)의 (ii) $\neg A \vdash_L (A \to B)$를 도출 (3)으로 옮기면 $\Gamma \vdash_L (A \to B)$이다. $B \in \Gamma$이면 명제 도출 (3)의 (iii) $B \vdash_L (A \to B)$를 도출 (3)으로 옮기면 $\Gamma \vdash_L (A \to B)$이다. 어느 경우에도 (1)에 의해 $(A \to B) \in \Gamma$이다.

**(7)** 원소인 문장은 도출 (2)에 의해 $\Gamma$에서 도출되고, 도출되는 문장은 (1)에 의해 원소이다. (i) 도출 (7)의 (viii)의 첫 문장에 의해 $\emptyset \vdash_L t \doteq t$이고, 도출 (3)에 의해 $\Gamma \vdash_L t \doteq t$이다. (ii)는 도출 (12)의 (i), (iii)은 도출 (12)의 (ii), (iv)는 도출 (12)의 (iii)에서 따른다. (v) 도출 (12)의 (iv)에 의해 $\Gamma \cup \{R s_1 \dots s_k\} \vdash_L R t_1 \dots t_k$이고, $R s_1 \dots s_k \in \Gamma$이므로 $\Gamma \cup \{R s_1 \dots s_k\} = \Gamma$이다.

**(8)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\forall x E$와 $\exists x \neg E$는 문장이고, [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)에 의해 $E(t/x)$는 문장이며, 대입의 정의에 의해 $(\neg E)(t/x) = \neg E(t/x)$이다. $\forall x E \in \Gamma$이면 도출 (2)와 도출 (7)의 (vi)의 둘째 문장에 의해 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\Gamma \vdash_L E(t/x)$이고, (1)에 의해 $E(t/x) \in \Gamma$이다.

거꾸로 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $E(t/x) \in \Gamma$라 하고 $\forall x E \notin \Gamma$라 가정하자. (2)에 의해 $\neg \forall x E \in \Gamma$이다. [[basic-derivations-with-quantifiers|양화사의 도출]]의 (1)의 (iv)에 의해 $\neg \forall x E \vdash_L \exists x \neg E$이고, 도출 (3)으로 옮기면 $\Gamma \vdash_L \exists x \neg E$이므로 (1)에 의해 $\exists x \neg E \in \Gamma$이다. $\operatorname{FV}(\neg E) = \operatorname{FV}(E) \subseteq \{x\}$이므로 헨킨 집합의 정의에 의해 닫힌 $L(\mathfrak{a})$-항 $t$로서 $(\neg E)(t/x) = \neg E(t/x) \in \Gamma$인 것이 있다. 그런데 가정에 의해 $E(t/x) \in \Gamma$이므로 (2)에 어긋난다. 따라서 $\forall x E \in \Gamma$이다.

**(9)** $\exists x E \in \Gamma$이면 헨킨 집합의 정의에 의해 $E(t/x) \in \Gamma$인 닫힌 항 $t$가 있다. 거꾸로 $E(t/x) \in \Gamma$이면 도출 (2)와 도출 (7)의 (vii)의 첫 문장에 의해 $\Gamma \vdash_L \exists x E$이고, (1)에 의해 $\exists x E \in \Gamma$이다.

**(10)** $\Gamma_{\mathfrak{M}}$은 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이다. 완전함: $L(\mathfrak{a})$-문장 $A$마다 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models A$이거나 $\mathfrak{M} \models \neg A$이고, $\neg A$는 문장이므로 $A \in \Gamma_{\mathfrak{M}}$이거나 $\neg A \in \Gamma_{\mathfrak{M}}$이다. 무모순: $\Gamma_{\mathfrak{M}}$의 모든 원소가 $\mathfrak{M}$에서 참이므로 $\mathfrak{M}$은 $\Gamma_{\mathfrak{M}}$의 모형인 $L(\mathfrak{a})$-구조이고, $\Gamma_{\mathfrak{M}}$은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 뜻으로 만족가능하다. [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (1)에 의해 $\Gamma_{\mathfrak{M}}$은 무모순이다. 증인: $\operatorname{FV}(A) \subseteq \{x\}$이고 $\exists x A \in \Gamma_{\mathfrak{M}}$이면 $\mathfrak{M} \models \exists x A$이다. $\mathfrak{M}$이 덮인 구조이므로 [[substitution-lemma|대입 보조정리]]의 (6)에 의해 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\mathfrak{M} \models A(t/x)$이고, $A(t/x)$는 문장이므로 $A(t/x) \in \Gamma_{\mathfrak{M}}$이다.
:::

## 예시와 반례

:::example[원소가 하나인 구조에서 참인 문장 전체]
$L = \emptyset$으로 둡니다. [[first-order-language|1차 언어]]의 (4)에 의해 $L(\mathfrak{a})$는 매개 상수 전체의 집합입니다. $D = \{0\}$이라 하면 [[structure-for-a-language|L-구조]]의 (3)에 의해 $(D, \emptyset)$은 $\emptyset$-구조이고, [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 이것을 모든 매개 상수를 $0$으로 해석하는 $L(\mathfrak{a})$-구조 $\mathfrak{M}$으로 확장할 수 있습니다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 $\langle \mathfrak{a}_1 \rangle^{\mathfrak{M}} = \mathfrak{a}_1^{\mathfrak{M}} = 0$이므로 $D$의 유일한 원소 $0$은 닫힌 항의 값이고, $\mathfrak{M}$은 덮인 구조입니다. (10)에 의해 $\Gamma_{\mathfrak{M}}$은 헨킨 집합입니다.

이 집합의 원소를 하나 봅시다. $x = x_1$, $y = x_2$라 하면 $D$의 원소가 하나뿐이므로 모든 할당 $s$에서 $s(x) = s(y)$이고, [[satisfaction-in-a-structure|항의 값과 만족]]의 정의에 의해 모든 할당이 $x \doteq y$를 만족시킵니다. 같은 정의의 $U_\forall$에 의해 모든 할당이 $\forall y\, x \doteq y$와 $\forall x \forall y\, x \doteq y$를 만족시키므로 $\forall x \forall y\, x \doteq y \in \Gamma_{\mathfrak{M}}$입니다. (8)을 두 번 쓰면 $\mathfrak{a}_1 \doteq \mathfrak{a}_2 \in \Gamma_{\mathfrak{M}}$이고, 실제로 두 항의 값은 둘 다 $0$입니다.
:::

:::counterexample[덮이지 않은 구조에서 참인 문장 전체]
(10)에는 덮인 구조라는 가정이 필요하고, (8)의 "모든 대입이 원소이면 전칭 문장도 원소이다"에는 증인 조건이 필요합니다. $L = \emptyset$, $D = \{0, 1\}$로 두고, 앞의 예와 같이 모든 매개 상수를 $0$으로 해석하는 $L(\mathfrak{a})$-구조 $\mathfrak{M}$을 잡습니다. (10)의 증명의 앞 두 부분은 덮인 구조라는 가정을 쓰지 않으므로 $\Gamma_{\mathfrak{M}}$은 완전한 무모순 집합입니다.

$L(\mathfrak{a})$의 항 기호는 매개 상수뿐이고 모두 $0$자리이므로, [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 닫힌 $L(\mathfrak{a})$-항은 정확히 $\langle \mathfrak{a}_n \rangle$ ($n \in \mathbb{N}$)입니다. 집합 $\{\langle \mathfrak{a}_n \rangle : n \in \mathbb{N}\}$은 닫힌 항이고 만드는 규칙에 대해 닫혀 있으므로, 가장 작은 닫힌 집합 $\mathrm{CTrm}_{L(\mathfrak{a})}$은 이 집합에 포함되기 때문입니다. 모든 닫힌 항의 값은 $0$입니다.

$E = (x \doteq \mathfrak{a}_1)$이라 하면 모든 $n$에서 $E(\mathfrak{a}_n/x) = (\mathfrak{a}_n \doteq \mathfrak{a}_1)$은 두 값이 $0$으로 같으므로 $\Gamma_{\mathfrak{M}}$의 원소입니다. 그러나 $x$의 값이 $1$인 할당은 $E$를 만족시키지 않으므로 $\mathfrak{M} \not\models \forall x E$, 곧 $\forall x E \notin \Gamma_{\mathfrak{M}}$입니다. (8)이 성립하지 않으므로 $\Gamma_{\mathfrak{M}}$은 헨킨 집합이 아닙니다. 실제로 $\exists x \neg E \in \Gamma_{\mathfrak{M}}$이지만 어떤 $n$에서도 $\neg(\mathfrak{a}_n \doteq \mathfrak{a}_1) \notin \Gamma_{\mathfrak{M}}$이어서 증인이 없습니다.
:::

## 확인 질문

:::check[헨킨 집합 $\Gamma$는 언어 $L$에 상관없이 $\exists x\, x \doteq x$를 원소로 갖는가? ($x$는 변수)]
그렇습니다. 닫힌 $L(\mathfrak{a})$-항 $\langle \mathfrak{a}_1 \rangle$에서 (7)의 (i)에 의해 $\mathfrak{a}_1 \doteq \mathfrak{a}_1 \in \Gamma$이고, 대입의 정의에 의해 이것은 $(x \doteq x)(\mathfrak{a}_1/x)$입니다. $\operatorname{FV}(x \doteq x) = \{x\}$이므로 (9)에 의해 $\exists x\, x \doteq x \in \Gamma$입니다. $L$에 상수 기호가 없어도 매개 상수가 닫힌 항을 줍니다.
:::

:::check[$L(\mathfrak{a})$-문장 전체의 집합 $\mathrm{Sent}_{L(\mathfrak{a})}$는 완전한가? 헨킨 집합인가?]
완전하지만 헨킨 집합은 아닙니다. 모든 문장 $A$에서 $A \in \mathrm{Sent}_{L(\mathfrak{a})}$이므로 완전합니다. 그러나 $\bot$이 원소이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\bot$이 도출되어 모순인 집합이고, 헨킨 집합은 무모순이어야 합니다. (3)의 "$\bot \notin \Gamma$"도 이 집합에서는 성립하지 않습니다.
:::

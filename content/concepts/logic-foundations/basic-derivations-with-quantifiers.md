---
title: 양화사의 도출
title_en: Basic Derivations with Quantifiers
aliases: [양화사의 기본 도출, 양화사와 부정, 양화사의 드 모르간 법칙, 헨킨 걸음, 증인 문장을 더해도 무모순, basic derivations with quantifiers, quantifier negation, Henkin step]
kind: proposition
field: logic-foundations
msc: ["03F03", "03B10"]
level: undergrad
summary: 1차 논리의 자연연역에서 ∀x¬A 와 ¬∃xA, ∃x¬A 와 ¬∀xA 가 서로 도출되고, ∀xA ⊢ ∃xA, 양화사와 ∧·∨ 의 분배, 공허한 양화가 성립한다. 또 Γ 가 무모순이고 매개 상수 𝔞 가 Γ 와 A 에 나오지 않으면 Γ ∪ {(∃xA → A(𝔞/x))} 도 무모순이다(헨킨 걸음).
requires: [derivability-first-order, parameters-and-quantifier-rules, basic-derivations-propositional, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, string-of-symbols, set-operations]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Derivations with Quantifiers 절, 세 Example 과 두 Problem, content/first-order-logic/natural-deduction/proving-things-quant.tex:13–253; Derivability and the Quantifiers 절, content/first-order-logic/natural-deduction/provability-quantifiers.tex:16–61; Henkin Expansion 절, Lemma lem:henkin 의 증명, content/first-order-logic/completeness/henkin-expansions.tex:70–147; Proposition prop:saturated-instances 의 증명, henkin-expansions.tex:170–211"
    checked: original
    note: "(1)의 (iii)은 출처의 첫 Example(proving-things-quant.tex:13–94, ∃x¬A(x) → ¬∀xA(x) 의 도출)이고, 이 항목의 증명도 출처처럼 ∀xA 를 가정해 ∃E 안에서 ∀E 와 ¬E 로 ⊥ 을 얻는다. (1)의 (i)과 (ii)는 출처의 Problem(230–243행)의 넷째와 다섯째 항목(∀x¬A(x) ⊢ ¬∃xA(x), ⊢ ¬∃xA(x) → ∀x¬A(x))이고, (1)의 (iv)는 다음 Problem(245–253행)의 첫째 항목(⊢ ¬∀xA(x) → ∃x¬A(x))이다. 출처는 그 Problem 의 세 항목이 모두 ⊥C 를 필요로 한다고 적는다(252행). 이 항목의 (1)(iv) 증명도 ¬¬ 제거와 ⊥C 를 쓴다. (3)의 (i) 둘째 진술과 (ii) 둘째 진술은 첫 Problem 의 첫째와 둘째 항목(⊢ (∀xA(x) ∧ ∀yB(y)) → ∀z(A(z) ∧ B(z)), ⊢ (∃xA(x) ∨ ∃yB(y)) → ∃z(A(z) ∨ B(z)))을 한 변수로 적은 것이고, (4)는 같은 Problem 의 셋째 항목(∀x(A(x) → B) ⊢ ∃yA(y) → B)이다. 둘째 Example(96–181행, ∃x(A(x) ∧ B(x)) 와 ∀x(B(x) → C(x, b)) 에서 ∃xC(x, b))은 ∃E 안에서 ∀E 와 →E 를 쓰는 도출이고, (4)의 증명도 ∃E 안에서 ∀E 와 →E 를 쓴다. provability-quantifiers.tex:16–19 는 완전성 정리가 이 절의 사실을 필요로 한다고 적는다. (6)은 출처의 Lemma lem:henkin(henkin-expansions.tex:70–74)의 증명 속 귀납 걸음(95–146행)을 따로 진술한 것이다. 출처의 D_n 은 ∃x_nA_n(x_n) → A_n(c_n) 이고(64–67행, prvEx 태그를 켠 판), 출처는 Γ_n ⊢ ¬D_n 에서 Γ_n ⊢ ∃x_nA_n(x_n) 과 Γ_n ⊢ ¬A_n(c_n) 을 함께 얻은 뒤(106–111행) 강한 일반화와 ∀x¬A ⊢ ¬∃xA(137–144행의 괄호)로 Γ_n 의 모순을 끌어낸다. 이 항목의 증명은 Γ ⊢ ¬A(𝔞/x) 만 얻고, Γ ⊢ ¬∃xA 에서 헨킨 문장 자체를 도출해 ¬D 와 부딪치게 한다. 예 '부정을 안으로'는 출처의 셋째 Example(183–228행, ∀xA(x) → ∃yB(y) 와 ¬∃yB(y) 에서 ¬∀xA(x))처럼 ¬I 로 끝나는 도출을 양화사 아래에서 쓰는 같은 발상이다. 예 '헨킨 문장에서 증인으로'의 걸음(헨킨 문장과 ∃xA 에서 A(c))은 출처 Proposition prop:saturated-instances 의 증명이 (∃xA(x) → A(c)) ∈ Γ 와 ∃xA(x) ∈ Γ 에서 A(c) 를 얻는 걸음(henkin-expansions.tex:173–179)과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
$\vdash_L$, 무모순, 모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 규칙의 이름과 "나오지 않는다"는 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이다. $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 아래에서 $L$은 언어, $x$는 변수, $A$, $B$는 $\operatorname{FV}(A) \subseteq \{x\}$, $\operatorname{FV}(B) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식, $C$는 $L(\mathfrak{a})$-문장, $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합(유한집합이 아니어도 된다)이다. 그러면 $\neg A$, $(A \land B)$, $(A \lor B)$, $(A \to C)$도 자유변수가 $\{x\}$의 부분집합인 $L(\mathfrak{a})$-논리식이고, 아래에 나오는 양화 문장과 대입한 것은 모두 $L(\mathfrak{a})$-문장이다.

1. (양화사와 부정)
   - (i) $\forall x \neg A \vdash_L \neg \exists x A$
   - (ii) $\neg \exists x A \vdash_L \forall x \neg A$
   - (iii) $\exists x \neg A \vdash_L \neg \forall x A$
   - (iv) $\neg \forall x A \vdash_L \exists x \neg A$
2. (전칭에서 존재로) $\forall x A \vdash_L \exists x A$
3. (논리곱, 논리합과 양화사)
   - (i) $\forall x (A \land B) \vdash_L (\forall x A \land \forall x B)$이고 $(\forall x A \land \forall x B) \vdash_L \forall x (A \land B)$이다.
   - (ii) $\exists x (A \lor B) \vdash_L (\exists x A \lor \exists x B)$이고 $(\exists x A \lor \exists x B) \vdash_L \exists x (A \lor B)$이다.
4. (조건문과 존재) $\forall x (A \to C) \vdash_L (\exists x A \to C)$
5. (공허한 양화) $x \notin \operatorname{FV}(A)$이면 $A$는 문장이고, $\forall x A \vdash_L A$, $A \vdash_L \forall x A$, $\exists x A \vdash_L A$, $A \vdash_L \exists x A$이다.
6. (헨킨 걸음) $\Gamma$가 무모순인 집합이고 매개 상수 $\mathfrak{a}$가 $\Gamma$에도 $A$에도 나오지 않으면 $\Gamma \cup \{(\exists x A \to A(\mathfrak{a}/x))\}$도 무모순인 집합이다.
:::

:::english
Let $L$ be a language, $x$ a variable, $A$, $B$ $L(\mathfrak{a})$-formulas with free variables among $\{x\}$, $C$ an $L(\mathfrak{a})$-sentence and $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$.

1. $\forall x \neg A \vdash_L \neg \exists x A$; $\neg \exists x A \vdash_L \forall x \neg A$; $\exists x \neg A \vdash_L \neg \forall x A$; $\neg \forall x A \vdash_L \exists x \neg A$.
2. $\forall x A \vdash_L \exists x A$.
3. $\forall x (A \land B)$ and $(\forall x A \land \forall x B)$ are interderivable, and so are $\exists x (A \lor B)$ and $(\exists x A \lor \exists x B)$.
4. $\forall x (A \to C) \vdash_L (\exists x A \to C)$.
5. If $x \notin \operatorname{FV}(A)$, then $A$ is a sentence and each of $\forall x A$, $\exists x A$ is interderivable with $A$.
6. (Henkin step) If $\Gamma$ is consistent and the parameter $\mathfrak{a}$ occurs neither in $\Gamma$ nor in $A$, then $\Gamma \cup \{(\exists x A \to A(\mathfrak{a}/x))\}$ is consistent.
:::

## 직관

(1)은 "모두 그렇지는 않다"와 "그렇지 않은 것이 있다", "그런 것이 없다"와 "모두 그렇지 않다"가 같은 말이라는 것입니다. 네 방향 가운데 (iv)만 귀류법($\bot\mathrm{C}$)을 씁니다. "모두 그렇지는 않다"에서 그렇지 않은 것 하나를 직접 만들어 내지는 못하고, "그런 것이 없다고 하면 모두 그렇게 되어 어긋난다"로 돌아가야 하기 때문입니다.

(2)는 정의역이 공집합이 아니라는 것의 문법판입니다. 닫힌 항이 늘 있으므로(매개 상수 $\mathfrak{a}_1$이 있다) 전칭 양화사를 지우고 다시 존재 양화사를 붙일 수 있습니다.

(6)은 8단원의 완전성 정리에서 쓰는 걸음입니다. "$A$인 것이 있으면 $\mathfrak{a}$가 그런 것이다"라는 문장을 더해도, $\mathfrak{a}$가 아직 아무 데도 쓰이지 않은 새 이름이면 모순이 생기지 않습니다. 이름이 이미 $\Gamma$에 쓰였으면 $\Gamma$가 그 이름에 대해 무언가를 말하고 있을 수 있어서, 그 말과 어긋날 수 있습니다.

## 증명

:::idea
(1)–(5)는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 규칙 판을 차례로 쓴다. 전칭 양화사 도입과 존재 양화사 제거를 쓸 때마다 그 자리의 문장들에 나오지 않는 매개 상수를 먼저 고른다. (6)은 귀류로, 더한 문장이 모순을 낳으면 $\Gamma \vdash_L \neg A(\mathfrak{a}/x)$가 되고, $\mathfrak{a}$가 새 이름이므로 전칭으로 넓혀 (1)의 (i)로 $\Gamma \vdash_L \neg \exists x A$를 얻는다. 그러면 더한 문장 자체가 $\Gamma$에서 도출되어 $\Gamma$가 모순이 된다.
:::

:::hint
(6)에서 $\Gamma \vdash_L \neg \exists x A$를 얻은 뒤에는, $\exists x A$를 가정하면 $\bot$이므로 아무 문장이나, 특히 $A(\mathfrak{a}/x)$가 도출된다는 것으로 $\Gamma \vdash_L (\exists x A \to A(\mathfrak{a}/x))$를 얻는다.
:::

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "규칙 항목 (k)"는 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (k)를 뜻한다. 다음 세 가지를 먼저 적어 둔다.

(가) [[term-and-first-order-formula|항과 1차 논리식]]의 정의에 의해 $\neg A = \langle \neg \rangle \frown A$, $(A \ast B) = \langle \ast \rangle \frown A \frown B$이고, 매개 상수는 [[first-order-language|1차 언어]]의 (1)에 의해 논리 기호가 아니다. 그래서 [[string-of-symbols|기호열]]의 (6)에 의해 매개 상수 $\mathfrak{a}$가 $\neg A$에 나오는 것은 정확히 $A$에 나올 때이고, $(A \ast B)$에 나오는 것은 정확히 $A$나 $B$에 나올 때이다. 규칙 항목 (2)에 의해 $\mathfrak{a}$가 $\forall x D$나 $\exists x D$에 나오는 것은 정확히 $D$에 나올 때이다.

(나) [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의에 의해 $\operatorname{FV}(\neg A) = \operatorname{FV}(A)$, $\operatorname{FV}((A \ast B)) = \operatorname{FV}(A) \cup \operatorname{FV}(B)$이고 $\operatorname{FV}(C) = \emptyset$이므로, 진술 앞의 논리식들은 자유변수가 $\{x\}$의 부분집합이다. 규칙 항목 (1)에 의해 그 양화 문장과 대입한 것은 문장이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의에 의해 닫힌 항 $t$에서 $(\neg A)(t/x) = \neg A(t/x)$, $(A \ast B)(t/x) = (A(t/x) \ast B(t/x))$이고, 같은 항목의 (4)에 의해 $C(t/x) = C$이다.

(다) 유한집합 $\Gamma_0 \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$가 주어지면 규칙 항목 (3)에 의해 $\Gamma_0$에 나오지 않는 매개 상수가 있다. 아래에서 "$\Gamma_0$에 나오지 않는 $\mathfrak{b}$를 고른다"는 이것을 쓴다는 뜻이다. $\mathfrak{b}$가 문장 $\forall x D$나 $\exists x D$에 나오지 않으면 (가)에 의해 $D$에도 나오지 않는다.

**(1)의 (i)** $\Gamma_1 = \{\forall x \neg A\}$에 나오지 않는 $\mathfrak{b}$를 고른다. (가)에 의해 $\mathfrak{b}$는 $\neg A$에도 $A$에도 나오지 않는다. 도출 (2)와 도출 (7)의 (vi)의 둘째 문장에 의해 $\Gamma_1 \vdash_L (\neg A)(\mathfrak{b}/x) = \neg A(\mathfrak{b}/x)$이고, 도출 (3)에 의해 $\Gamma_1 \cup \{A(\mathfrak{b}/x)\} \vdash_L \neg A(\mathfrak{b}/x)$이며, 도출 (2)에 의해 $\Gamma_1 \cup \{A(\mathfrak{b}/x)\} \vdash_L A(\mathfrak{b}/x)$이다. 도출 (7)의 (iv)의 둘째 문장에 의해 $\Gamma_1 \cup \{A(\mathfrak{b}/x)\} \vdash_L \bot$이다. 한편 도출 (2)에 의해 $\Gamma_1 \cup \{\exists x A\} \vdash_L \exists x A$이다. $\mathfrak{b}$는 $\Gamma_1$에도, $A$에도, $\bot$에도 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($E = A$, $\Delta = \Gamma_1$, $C = \bot$)에 의해 $\Gamma_1 \cup \{\exists x A\} \vdash_L \bot$이다. 도출 (7)의 (iv)의 첫 문장에 의해 $\Gamma_1 \vdash_L \neg \exists x A$이다.

**(1)의 (ii)** $\Gamma_2 = \{\neg \exists x A\}$에 나오지 않는 $\mathfrak{b}$를 고른다. (가)에 의해 $\mathfrak{b}$는 $A$에도 $\neg A$에도 나오지 않는다. 도출 (2)와 도출 (7)의 (vii)의 첫 문장($t = \mathfrak{b}$)에 의해 $\Gamma_2 \cup \{A(\mathfrak{b}/x)\} \vdash_L \exists x A$이고, 도출 (2)에 의해 $\Gamma_2 \cup \{A(\mathfrak{b}/x)\} \vdash_L \neg \exists x A$이므로 도출 (7)의 (iv)의 둘째 문장에 의해 $\Gamma_2 \cup \{A(\mathfrak{b}/x)\} \vdash_L \bot$이다. 도출 (7)의 (iv)의 첫 문장에 의해 $\Gamma_2 \vdash_L \neg A(\mathfrak{b}/x) = (\neg A)(\mathfrak{b}/x)$이다. $\mathfrak{b}$는 $\Gamma_2$에도 $\neg A$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장($E = \neg A$)에 의해 $\Gamma_2 \vdash_L \forall x \neg A$이다.

**(1)의 (iii)** $\Gamma_3 = \{\exists x \neg A\}$에 나오지 않는 $\mathfrak{b}$를 고른다. (가)에 의해 $\mathfrak{b}$는 $A$, $\neg A$, $\forall x A$에 나오지 않는다. $\Delta = \{\forall x A\}$로 두면 도출 (2)와 (7)의 (vi)의 둘째 문장에 의해 $\Delta \cup \{\neg A(\mathfrak{b}/x)\} \vdash_L A(\mathfrak{b}/x)$이고, 도출 (2)에 의해 $\Delta \cup \{\neg A(\mathfrak{b}/x)\} \vdash_L \neg A(\mathfrak{b}/x)$이므로 도출 (7)의 (iv)의 둘째 문장에 의해 $\Delta \cup \{(\neg A)(\mathfrak{b}/x)\} \vdash_L \bot$이다. 도출 (2)에 의해 $\Gamma_3 \cup \Delta \vdash_L \exists x \neg A$이고, $\mathfrak{b}$는 $\Delta$, $\neg A$, $\bot$에 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($E = \neg A$)에 의해 $\Gamma_3 \cup \Delta \vdash_L \bot$이다. 도출 (7)의 (iv)의 첫 문장에 의해 $\Gamma_3 \vdash_L \neg \forall x A$이다.

**(1)의 (iv)** $\Gamma_4 = \{\neg \forall x A\}$에 나오지 않는 $\mathfrak{b}$를 고른다. (가)에 의해 $\mathfrak{b}$는 $A$에 나오지 않으므로 $\neg \exists x \neg A$에도 나오지 않는다. $\Theta = \{\neg \exists x \neg A\}$라 하자. (1)의 (ii)를 $A$ 대신 $\neg A$에 쓰면(자유변수는 (나)에 의해 $\{x\}$의 부분집합이다) $\Theta \vdash_L \forall x \neg \neg A$이고, 도출 (7)의 (vi)의 둘째 문장에 의해 $\Theta \vdash_L (\neg \neg A)(\mathfrak{b}/x) = \neg \neg A(\mathfrak{b}/x)$이다. 도출 (10)에 의해 $\{\neg \neg A(\mathfrak{b}/x)\} \vdash_L A(\mathfrak{b}/x)$이므로([[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (iv)의 1차판) 도출 (4)($\Delta = \emptyset$)에 의해 $\Theta \vdash_L A(\mathfrak{b}/x)$이다. $\mathfrak{b}$는 $\Theta$에도 $A$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장에 의해 $\Theta \vdash_L \forall x A$이다. 도출 (3)에 의해 $\Gamma_4 \cup \Theta \vdash_L \forall x A$이고 도출 (2)에 의해 $\Gamma_4 \cup \Theta \vdash_L \neg \forall x A$이므로, 도출 (7)의 (iv)의 둘째 문장에 의해 $\Gamma_4 \cup \{\neg \exists x \neg A\} \vdash_L \bot$이다. 도출 (7)의 (v)의 둘째 문장에 의해 $\Gamma_4 \vdash_L \exists x \neg A$이다.

**(2)** $\mathfrak{a}_1$은 매개 상수이므로 [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $\langle \mathfrak{a}_1 \rangle$은 닫힌 $L(\mathfrak{a})$-항이다. 도출 (2)와 (7)의 (vi)의 둘째 문장에 의해 $\{\forall x A\} \vdash_L A(\mathfrak{a}_1/x)$이고, 도출 (7)의 (vii)의 첫 문장에 의해 $\{\forall x A\} \vdash_L \exists x A$이다.

**(3)의 (i)** 첫 진술: $\Gamma_5 = \{\forall x (A \land B)\}$에 나오지 않는 $\mathfrak{b}$를 고르면 (가)에 의해 $\mathfrak{b}$는 $A$에도 $B$에도 나오지 않는다. 도출 (2), (7)의 (vi)의 둘째 문장과 (나)에 의해 $\Gamma_5 \vdash_L (A \land B)(\mathfrak{b}/x) = (A(\mathfrak{b}/x) \land B(\mathfrak{b}/x))$이고, 도출 (7)의 (i)의 둘째 문장에 의해 $\Gamma_5 \vdash_L A(\mathfrak{b}/x)$, $\Gamma_5 \vdash_L B(\mathfrak{b}/x)$이다. 도출 (7)의 (vi)의 첫 문장에 의해 $\Gamma_5 \vdash_L \forall x A$, $\Gamma_5 \vdash_L \forall x B$이고, 도출 (7)의 (i)의 첫 문장에 의해 $\Gamma_5 = \Gamma_5 \cup \Gamma_5 \vdash_L (\forall x A \land \forall x B)$이다.

둘째 진술: $\Gamma_6 = \{(\forall x A \land \forall x B)\}$에 나오지 않는 $\mathfrak{b}$를 고르면 (가)에 의해 $\mathfrak{b}$는 $A$, $B$, $(A \land B)$에 나오지 않는다. 도출 (2)와 (7)의 (i)의 둘째 문장에 의해 $\Gamma_6 \vdash_L \forall x A$, $\Gamma_6 \vdash_L \forall x B$이고, 도출 (7)의 (vi)의 둘째 문장에 의해 $\Gamma_6 \vdash_L A(\mathfrak{b}/x)$, $\Gamma_6 \vdash_L B(\mathfrak{b}/x)$이다. 도출 (7)의 (i)의 첫 문장과 (나)에 의해 $\Gamma_6 \vdash_L (A \land B)(\mathfrak{b}/x)$이고, 도출 (7)의 (vi)의 첫 문장($E = (A \land B)$)에 의해 $\Gamma_6 \vdash_L \forall x (A \land B)$이다.

**(3)의 (ii)** 첫 진술: $\Gamma_7 = \{\exists x (A \lor B)\}$에 나오지 않는 $\mathfrak{b}$를 고르고 $D = (\exists x A \lor \exists x B)$라 하자. (가)에 의해 $\mathfrak{b}$는 $A$, $B$, $(A \lor B)$, $D$에 나오지 않는다. 도출 (2), (7)의 (vii)의 첫 문장, (7)의 (ii)의 첫 문장에 의해 $\{A(\mathfrak{b}/x)\} \vdash_L \exists x A$이고 $\{A(\mathfrak{b}/x)\} \vdash_L D$이다. 같은 방법으로 $\{B(\mathfrak{b}/x)\} \vdash_L D$이다. 도출 (2)에 의해 $\{(A(\mathfrak{b}/x) \lor B(\mathfrak{b}/x))\} \vdash_L (A(\mathfrak{b}/x) \lor B(\mathfrak{b}/x))$이므로 도출 (7)의 (ii)의 둘째 문장($\Delta = \Theta = \emptyset$)에 의해 $\{(A \lor B)(\mathfrak{b}/x)\} \vdash_L D$이다. 도출 (2)에 의해 $\Gamma_7 \vdash_L \exists x (A \lor B)$이고, $\mathfrak{b}$는 $\emptyset$에도, $(A \lor B)$에도, $D$에도 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($E = (A \lor B)$, $\Delta = \emptyset$)에 의해 $\Gamma_7 \vdash_L D$이다.

둘째 진술: $\Gamma_8 = \{(\exists x A \lor \exists x B)\}$에 나오지 않는 $\mathfrak{b}$를 고르고 $D' = \exists x (A \lor B)$라 하자. (가)에 의해 $\mathfrak{b}$는 $A$, $B$, $D'$에 나오지 않는다. 도출 (2), (7)의 (ii)의 첫 문장과 (나)에 의해 $\{A(\mathfrak{b}/x)\} \vdash_L (A \lor B)(\mathfrak{b}/x)$이고, 도출 (7)의 (vii)의 첫 문장에 의해 $\{A(\mathfrak{b}/x)\} \vdash_L D'$이다. 도출 (2)에 의해 $\{\exists x A\} \vdash_L \exists x A$이고, $\mathfrak{b}$는 $\emptyset$, $A$, $D'$에 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장에 의해 $\{\exists x A\} \vdash_L D'$이다. 같은 방법으로 $\{\exists x B\} \vdash_L D'$이다. 도출 (2)에 의해 $\Gamma_8 \vdash_L (\exists x A \lor \exists x B)$이므로 도출 (7)의 (ii)의 둘째 문장($\Delta = \Theta = \emptyset$)에 의해 $\Gamma_8 \vdash_L D'$이다.

**(4)** $\Gamma_9 = \{\forall x (A \to C)\}$에 나오지 않는 $\mathfrak{b}$를 고르면 (가)에 의해 $\mathfrak{b}$는 $A$에도 $C$에도 나오지 않는다. 도출 (2), (7)의 (vi)의 둘째 문장과 (나)에 의해 $\Gamma_9 \vdash_L (A \to C)(\mathfrak{b}/x) = (A(\mathfrak{b}/x) \to C)$이고, 도출 (3)과 (2), (7)의 (iii)의 둘째 문장에 의해 $\Gamma_9 \cup \{A(\mathfrak{b}/x)\} \vdash_L C$이다. 도출 (2)에 의해 $\Gamma_9 \cup \{\exists x A\} \vdash_L \exists x A$이고, $\mathfrak{b}$는 $\Gamma_9$, $A$, $C$에 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($\Delta = \Gamma_9$)에 의해 $\Gamma_9 \cup \{\exists x A\} \vdash_L C$이다. 도출 (7)의 (iii)의 첫 문장에 의해 $\Gamma_9 \vdash_L (\exists x A \to C)$이다.

**(5)** $\operatorname{FV}(A) \subseteq \{x\}$이고 $x \notin \operatorname{FV}(A)$이므로 $\operatorname{FV}(A) = \emptyset$이고 $A$는 문장이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 (4)에 의해 모든 닫힌 항 $t$에서 $A(t/x) = A$이다. 도출 (2)와 (7)의 (vi)의 둘째 문장($t = \mathfrak{a}_1$)에 의해 $\forall x A \vdash_L A$이고, 도출 (2)와 (7)의 (vii)의 첫 문장에 의해 $A \vdash_L \exists x A$이다. $\{A\}$에 나오지 않는 $\mathfrak{b}$를 고르면 도출 (2)에 의해 $\{A\} \vdash_L A = A(\mathfrak{b}/x)$이고, $\mathfrak{b}$는 $\{A\}$에도 $A$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장에 의해 $A \vdash_L \forall x A$이다. 같은 $\mathfrak{b}$로 도출 (2)에 의해 $\{A(\mathfrak{b}/x)\} = \{A\} \vdash_L A$이고 $\{\exists x A\} \vdash_L \exists x A$이며, $\mathfrak{b}$는 $\emptyset$에도, $A$에도 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($\Delta = \emptyset$, $C = A$)에 의해 $\exists x A \vdash_L A$이다.

**(6)** $H = (\exists x A \to A(\mathfrak{a}/x))$로 두고, $\Gamma \cup \{H\}$가 모순인 집합이라고 가정하자. 도출 (11)의 (iv)에 의해 $\Gamma \vdash_L \neg H$이다.

먼저 $\Gamma \vdash_L \neg A(\mathfrak{a}/x)$를 보인다. 도출 (2)에 의해 $\Gamma \cup \{A(\mathfrak{a}/x), \exists x A\} \vdash_L A(\mathfrak{a}/x)$이고, 도출 (7)의 (iii)의 첫 문장에 의해 $\Gamma \cup \{A(\mathfrak{a}/x)\} \vdash_L H$이다. 도출 (3)에 의해 $\Gamma \cup \{A(\mathfrak{a}/x)\} \vdash_L \neg H$이므로 도출 (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{A(\mathfrak{a}/x)\} \vdash_L \bot$이고, 도출 (7)의 (iv)의 첫 문장에 의해 $\Gamma \vdash_L \neg A(\mathfrak{a}/x) = (\neg A)(\mathfrak{a}/x)$이다.

$\mathfrak{a}$는 $\Gamma$에 나오지 않고, (가)에 의해 $\neg A$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장($E = \neg A$)에 의해 $\Gamma \vdash_L \forall x \neg A$이다. (1)의 (i)과 도출 (4)($\Delta = \emptyset$)에 의해 $\Gamma \vdash_L \neg \exists x A$이다. 그러면 도출 (3)과 (2), (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{\exists x A\} \vdash_L \bot$이고, 도출 (7)의 (v)의 첫 문장에 의해 $\Gamma \cup \{\exists x A\} \vdash_L A(\mathfrak{a}/x)$이며, 도출 (7)의 (iii)의 첫 문장에 의해 $\Gamma \vdash_L H$이다. $\Gamma \vdash_L \neg H$와 함께 도출 (7)의 (iv)의 둘째 문장에 의해 $\Gamma \vdash_L \bot$이 되어, $\Gamma$가 무모순이라는 가정과 어긋난다. 따라서 $\Gamma \cup \{H\}$는 무모순인 집합이다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다.

:::example[부정을 안으로]
$\neg \exists x_1 (\dot{P}(x_1) \land \dot{Q}(x_1)) \vdash_L \forall x_1 (\dot{P}(x_1) \to \neg \dot{Q}(x_1))$입니다. $\Gamma = \{\neg \exists x_1 (\dot{P}(x_1) \land \dot{Q}(x_1))\}$에는 매개 상수가 나오지 않습니다. (1)의 (ii)에 의해 $\Gamma \vdash_L \forall x_1 \neg (\dot{P}(x_1) \land \dot{Q}(x_1))$이고, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 (vi)의 둘째 문장으로 $\Gamma \vdash_L \neg (\dot{P}(\mathfrak{a}_1) \land \dot{Q}(\mathfrak{a}_1))$입니다. $\Gamma' = \Gamma \cup \{\dot{P}(\mathfrak{a}_1), \dot{Q}(\mathfrak{a}_1)\}$에서 같은 항목의 (2)와 (7)의 (i)로 $\Gamma' \vdash_L (\dot{P}(\mathfrak{a}_1) \land \dot{Q}(\mathfrak{a}_1))$이고, (3)과 (7)의 (iv)의 둘째 문장으로 $\Gamma' \vdash_L \bot$입니다. (7)의 (iv)의 첫 문장으로 $\Gamma \cup \{\dot{P}(\mathfrak{a}_1)\} \vdash_L \neg \dot{Q}(\mathfrak{a}_1)$, (7)의 (iii)의 첫 문장으로 $\Gamma \vdash_L (\dot{P}(\mathfrak{a}_1) \to \neg \dot{Q}(\mathfrak{a}_1))$입니다. 이것은 $(\dot{P}(x_1) \to \neg \dot{Q}(x_1))$의 $x_1$에 $\mathfrak{a}_1$을 대입한 것이고, $\mathfrak{a}_1$은 $\Gamma$에도 $(\dot{P}(x_1) \to \neg \dot{Q}(x_1))$에도 나오지 않으므로 (7)의 (vi)의 첫 문장으로 원하는 전칭 문장이 도출됩니다.
:::

:::example[헨킨 문장에서 증인으로]
$\Gamma = \{\exists x_1 \dot{P}(x_1)\}$과 $H = (\exists x_1 \dot{P}(x_1) \to \dot{P}(\mathfrak{a}_1))$에서 $\Gamma \cup \{H\} \vdash_L \dot{P}(\mathfrak{a}_1)$입니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)로 두 원소가 각각 도출되고, (7)의 (iii)의 둘째 문장이 $\dot{P}(\mathfrak{a}_1)$을 줍니다. $\mathfrak{a}_1$은 $\Gamma$에도 $\dot{P}(x_1)$에도 나오지 않으므로, (6)에 의해 $\Gamma$가 무모순이면 $\Gamma \cup \{H\}$도 무모순입니다. 증인의 이름 $\mathfrak{a}_1$을 붙인 뒤에도 모순이 생기지 않는다는 것이 이 걸음의 뜻입니다.
:::

:::counterexample[이미 쓰인 이름으로 만든 헨킨 문장]
(6)의 가정 "$\mathfrak{a}$가 $\Gamma$에 나오지 않는다"를 빼면 결론이 깨질 수 있습니다. $\Gamma = \{\neg \dot{P}(\mathfrak{a}_1), \exists x_1 \dot{P}(x_1)\}$이고 $H = (\exists x_1 \dot{P}(x_1) \to \dot{P}(\mathfrak{a}_1))$이라 하면, $\mathfrak{a}_1$은 $\dot{P}(x_1)$에는 나오지 않지만 $\Gamma$에 나옵니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)와 (7)의 (iii)의 둘째 문장으로 $\Gamma \cup \{H\} \vdash_L \dot{P}(\mathfrak{a}_1)$이고, (2)로 $\Gamma \cup \{H\} \vdash_L \neg \dot{P}(\mathfrak{a}_1)$이므로 (7)의 (iv)의 둘째 문장으로 $\Gamma \cup \{H\}$는 모순인 집합입니다. 한편 $\Gamma$ 자체는 무모순입니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 2 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조가 $\Gamma$의 모형이고, 모형이 있는 집합이 무모순이라는 것은 이 단원 뒤의 항목 "만족가능하면 무모순 (1차 논리)"가 보입니다. $\Gamma$는 $\mathfrak{a}_1$이 $\dot{P}$를 만족하지 않는다고 이미 말하고 있어서, $\mathfrak{a}_1$을 증인으로 고를 수 없습니다.
:::

## 확인 질문

:::check[(1)의 (iv)의 증명은 어디에서 고전 규칙을 쓰는가?]
두 곳입니다. $\neg \neg A(\mathfrak{b}/x)$에서 $A(\mathfrak{b}/x)$를 얻을 때 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (iv)의 1차판을 쓰고, 마지막에 $\Gamma_4 \cup \{\neg \exists x \neg A\} \vdash_L \bot$에서 $\exists x \neg A$를 얻을 때 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 (v)의 둘째 문장, 곧 $\bot\mathrm{C}$를 씁니다. 출처도 이 도출에 $\bot\mathrm{C}$가 필요하다고 적습니다.
:::

:::check[(6)에서 $\Gamma$가 모순인 집합이면 어떻게 되는가?]
$\Gamma \subseteq \Gamma \cup \{H\}$이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)에 의해 $\Gamma \cup \{H\}$도 모순인 집합입니다. (6)은 무모순인 $\Gamma$에 대해서만 말하므로 이 경우와 어긋나지 않습니다.
:::

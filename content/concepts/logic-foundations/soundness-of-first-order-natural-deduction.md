---
title: 1차 논리의 건전성 정리
title_en: Soundness Theorem for First-Order Natural Deduction
aliases: [건전성 정리 (1차 논리), 1차 논리의 건전성, 1차 자연연역의 건전성, soundness of first-order logic, soundness of first-order natural deduction]
kind: theorem
field: logic-foundations
msc: ["03B10", "03F03"]
level: undergrad
summary: 1차 논리의 자연연역에서 도출되는 판단 (Γ₀, A) 는 모두 Γ₀ ⊨ A 를 만족한다. 따라서 Γ ⊢_L A 이면 Γ ⊨ A 이고, 1차 논리의 정리는 모두 타당하다. 양화사 규칙은 고유 매개 상수 조건 덕분에, 같음 규칙은 같은 값의 닫힌 항을 바꿔 넣어도 참이 그대로라는 것 덕분에 참을 지킨다.
requires: [identity-rules, parameters-and-quantifier-rules, derivability-first-order, validity-and-entailment-first-order, satisfaction-depends-on-free-variables, satisfaction-in-a-structure, structure-for-a-language, reduct-and-expansion-of-structures, substitution-of-closed-terms, term-and-first-order-formula, free-variables-and-sentences, first-order-language, set-operations, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Soundness 절, Theorem thm:soundness 와 그 증명, Problem, Corollary cor:weak-soundness, content/first-order-logic/natural-deduction/soundness.tex:33–294; Soundness with Identity 절, content/first-order-logic/natural-deduction/soundness-identity.tex:13–45"
    checked: original
    note: "soundness.tex 는 FOL 태그를 켠 1차판을 읽었다. (2)는 출처의 Theorem thm:soundness(33–37행)이고, 출처는 도출에 쓰인 추론의 개수에 대한 귀납으로 증명하며(39–62행) 마지막 추론에 따라 경우를 나눈다. 출처가 증명하는 경우는 ¬I, ∧E, ∨I, →I, ⊥I, ∀I(175–203행), ∧I, →E 이고, ⊥C(172행), ∃I(205행), ∀E(207행), ∨E(242행), ¬E(273행), ∃E(275행)는 'Exercise' 로 두어 Problem(280–282행)으로 낸다. 이 항목은 같음 규칙의 자연연역에 대한 귀납(identity-rules 의 (3))으로 열일곱 가지 꼴을 모두 증명했다. 출처의 ∀I 경우는 구조 M 에서 a 의 해석만 s(x) 로 바꾼 M′ 을 직접 만들어 보이고, 이 항목은 같은 논법을 진술로 담은 validity-and-entailment-first-order 의 (8)(iii)을 인용했다. 출처의 ∃E 조건은 a 가 첫째 전제 ∃xA(x) 의 도출의 가정에도 나오지 않을 것을 요구하고(quantifier-rules.tex:52–56), 이 사이트의 ∃E 는 그 조건을 두지 않는다(parameters-and-quantifier-rules). 그래서 이 항목의 ∃E 경우는 첫째 전제의 맥락 Γ 에 𝔞 가 나오는 경우까지 다룬다. 같음 규칙의 건전성은 출처의 Proposition(soundness-identity.tex:13–15)이고, 출처의 증명(17–44행)은 =I 와 =E 의 첫째 꼴(t₁ = t₂ 와 A(t₁) 에서 A(t₂))만 다룬다. 이 항목은 =E 의 둘째 꼴을 대칭 t₂ ≐ t₁ 을 먼저 얻는 방법으로 다루었다. (3)은 출처의 Corollary cor:weak-soundness(291–294행)이다. 예 '전칭의 논리합과 논리합의 전칭'의 두 문장은 출처 proving-things-quant.tex:230–243 의 Problem 첫째 항목 ⊢ (∀xA(x) ∧ ∀yB(y)) → ∀z(A(z) ∧ B(z)) 에서 ∧ 를 ∨ 로 바꾼 꼴이고, 이 예는 ∨ 로 바꾸면 그 방향이 거꾸로만 도출된다는 것을 보인다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
$\mathrm{Der}_L$은 [[identity-rules|같음 규칙]]의 것이고, 규칙의 이름은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이며, $\vdash_L$과 정리는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 논리적 귀결 $\models$와 "타당하다"는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것을 어휘 $L(\mathfrak{a})$의 문장에 쓴 것이다. 아래에서 $L$은 언어, $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합(유한집합이 아니어도 된다), $A$는 $L(\mathfrak{a})$-문장이다.

1. (판단의 건전성) $(\Gamma_0, A) \in \mathrm{Der}_L$이면 $\Gamma_0 \models A$이다.
2. (건전성 정리) $\Gamma \vdash_L A$이면 $\Gamma \models A$이다. 곧 $\Gamma$의 모형인 모든 $L(\mathfrak{a})$-구조에서 $A$가 참이다.
3. (정리는 타당하다) $\vdash_L A$이면 $A$는 타당하다.
4. ($L$-문장) $\Gamma \subseteq \mathrm{Sent}_L$, $A \in \mathrm{Sent}_L$이고 $\Gamma \vdash_L A$이면, $\Gamma$의 모형인 모든 $L$-구조에서 $A$가 참이다.
:::

:::english
Let $L$ be a language, $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ and $A \in \mathrm{Sent}_{L(\mathfrak{a})}$.

1. If $(\Gamma_0, A) \in \mathrm{Der}_L$, then $\Gamma_0 \models A$.
2. (Soundness) If $\Gamma \vdash_L A$, then $\Gamma \models A$: $A$ is true in every $L(\mathfrak{a})$-structure that is a model of $\Gamma$.
3. If $\vdash_L A$, then $A$ is valid.
4. If $\Gamma \subseteq \mathrm{Sent}_L$, $A \in \mathrm{Sent}_L$ and $\Gamma \vdash_L A$, then $A$ is true in every $L$-structure that is a model of $\Gamma$.
:::

## 직관

명제 논리의 건전성 정리와 같이, 규칙 하나하나가 "맥락이 결론을 귀결한다"를 지킨다는 것을 보이면 도출되는 판단 전체가 그 성질을 갖습니다. 연결사 규칙 열 가지는 명제 논리와 같은 계산이고, 새로 따질 것은 양화사 규칙 넷과 같음 규칙 둘입니다.

전칭 양화사 도입에서 맥락 $\Gamma$의 모형 $\mathfrak{M}$이 $A(\mathfrak{a}/x)$를 참으로 만든다는 것만으로는 $\forall x A$가 참이 되지 않습니다. $\mathfrak{a}$가 가리키는 원소 하나에 대해 참일 뿐이기 때문입니다. 고유 매개 상수 조건이 이 틈을 메웁니다. $\mathfrak{a}$가 $\Gamma$와 $A$에 나오지 않으므로 $\mathfrak{a}$의 해석을 정의역의 아무 원소로 바꾸어도 $\Gamma$의 모형으로 남고, 그 구조에서 $A(\mathfrak{a}/x)$가 참이므로 그 원소에 대해 $A$가 성립합니다. 존재 양화사 제거도 같은 생각을 거꾸로 씁니다. 같음 제거는 값이 같은 닫힌 항을 바꿔 넣어도 참이 바뀌지 않는다는 것입니다.

(2)의 대우는 어떤 문장이 도출되지 않음을 보이는 방법입니다. $\Gamma$의 모형이면서 $A$가 거짓인 구조 하나를 들면 $\Gamma \nvdash_L A$입니다. 도출이 없다는 것을 도출을 늘어놓아서는 보일 수 없으므로, 이 방법이 문법 쪽의 질문에 의미론으로 답하는 길입니다.

## 증명

:::idea
[[identity-rules|같음 규칙]]의 (3)($\mathrm{Der}_L$에 대한 귀납)을 성질 "$\Gamma_0 \models A$"에 쓴다. 연결사 규칙은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3), (5), (6), (7)로, 양화사 규칙은 같은 항목의 (8)로, 같음 규칙은 (9)로 처리한다. 버리는 가정이나 고유 매개 상수가 있는 규칙에서는 먼저 단조성으로 맥락을 맞추고, (8)의 (iv)를 쓸 맥락은 고유 매개 상수가 나오지 않는 집합으로 따로 만든다.
:::

:::hint
존재 양화사 제거의 결론의 맥락은 $\Gamma \cup (\Delta - \{A(\mathfrak{a}/x)\})$인데, 고유 매개 상수 조건은 $\Gamma$에 대해 아무 말도 하지 않는다. 그래서 (8)의 (iv)를 $\Gamma$에 바로 쓰지 말고, $\Gamma^* = (\Delta - \{A(\mathfrak{a}/x)\}) \cup \{\exists x A\}$에 써서 $\Gamma^* \models C$를 얻은 뒤 추이성으로 $\Gamma$를 붙인다.
:::

:::proof
아래에서 "귀결 (k)"는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (k)를 뜻하고, 그 항목의 어휘 $M$은 $L(\mathfrak{a})$로 둔다. [[first-order-language|1차 언어]]에서 매개 상수는 $L(\mathfrak{a})$의 $0$자리 항 기호이므로, 귀결 (8)의 (iii), (iv)의 $c$에 매개 상수를 넣을 수 있다. 문장의 집합에 매개 상수가 "나오지 않는다"는 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 정의와 귀결 (8)의 "$\Gamma$의 어느 원소에도 나오지 않는다"가 같은 뜻이다. 집합의 포함은 [[set-operations|합집합, 교집합, 차집합]]과 [[subset]]의 정의로 확인한다. 특히 집합 $\Gamma$와 문장 $A$에서 $\Gamma \subseteq (\Gamma - \{A\}) \cup \{A\}$이다.

**(1)** 판단 $(\Gamma_0, A)$에 관한 성질 $P$를 "$\Gamma_0 \models A$"로 두고 [[identity-rules|같음 규칙]]의 (3)을 쓴다.

(a) 공리 $(\{A\}, A)$는 귀결 (3)의 (ii)에 의해 $\{A\} \models A$이다.

(b) $R^L_{\mathrm{ND}}$의 규칙의 전제가 모두 $\mathrm{Der}_L$의 원소이고 $P$를 가진다고 하자. 열일곱 가지 꼴마다 결론이 $P$를 가짐을 보인다. 아래에서 $\Gamma$, $\Delta$, $\Theta$는 전제의 맥락이다.

연결사 규칙.

- $\land\mathrm{I}$: $\Gamma \models A$, $\Delta \models B$이다. 귀결 (3)의 (iii)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (7)의 (i)에 의해 $\Gamma \cup \Delta \models (A \land B)$이다.
- $\land\mathrm{E}$: $\Gamma \models (A \land B)$이면 귀결 (7)의 (i)에 의해 $\Gamma \models A$이고 $\Gamma \models B$이다.
- $\lor\mathrm{I}$: $\Gamma \models A$이면 귀결 (7)의 (ii)에 의해 $\Gamma \models (A \lor B)$이다. $\Gamma \models B$이면 귀결 (7)의 (ii)의 둘째 결론을 $B$, $A$에 써서 $\Gamma \models (A \lor B)$이다.
- $\lor\mathrm{E}$: $\Gamma \models (A \lor B)$, $\Delta \models C$, $\Theta \models C$이고 결론의 맥락은 $\Sigma = \Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$이다. 귀결 (3)의 (iii)에 의해 $\Sigma \models (A \lor B)$이다. $\Delta \subseteq (\Delta - \{A\}) \cup \{A\} \subseteq \Sigma \cup \{A\}$이므로 $\Sigma \cup \{A\} \models C$이고, 같은 방법으로 $\Sigma \cup \{B\} \models C$이다. 귀결 (7)의 (iii)에 의해 $\Sigma \models C$이다.
- ${\to}\mathrm{I}$: $\Gamma \models B$이고 결론은 $(\Gamma - \{A\}, (A \to B))$이다. 귀결 (3)의 (iii)에 의해 $(\Gamma - \{A\}) \cup \{A\} \models B$이고, 귀결 (6)에 의해 $\Gamma - \{A\} \models (A \to B)$이다.
- ${\to}\mathrm{E}$: $\Gamma \models (A \to B)$, $\Delta \models A$이다. 귀결 (3)의 (iii)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (7)의 (iv)에 의해 $\Gamma \cup \Delta \models B$이다.
- $\neg\mathrm{I}$: $\Gamma \models \bot$이고 결론은 $(\Gamma - \{A\}, \neg A)$이다. 귀결 (3)의 (iii)에 의해 $(\Gamma - \{A\}) \cup \{A\} \models \bot$이고, 귀결 (5)의 (iii)의 (a)에서 (b)로 가는 부분에 의해 이 집합은 만족 불가능하며, 귀결 (5)의 (ii)에 의해 $\Gamma - \{A\} \models \neg A$이다.
- $\neg\mathrm{E}$: $\Gamma \models \neg A$, $\Delta \models A$이다. 귀결 (3)의 (iii)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (7)의 (v)에 의해 $\Gamma \cup \Delta \models \bot$이다.
- $\bot\mathrm{I}$: $\Gamma \models \bot$이면 귀결 (5)의 (iii)의 (a)에서 (c)로 가는 부분에 의해 $\Gamma \models A$이다.
- $\bot\mathrm{C}$: $\Gamma \models \bot$이고 결론은 $(\Gamma - \{\neg A\}, A)$이다. 귀결 (3)의 (iii)에 의해 $(\Gamma - \{\neg A\}) \cup \{\neg A\} \models \bot$이고, 귀결 (7)의 (vi)에 의해 $\Gamma - \{\neg A\} \models A$이다.

양화사 규칙. 아래에서 $x$, $A$, $t$, $\mathfrak{a}$는 규칙의 꼴의 것이고 $\operatorname{FV}(A) \subseteq \{x\}$이다.

- $\forall\mathrm{I}$: $\Gamma \models A(\mathfrak{a}/x)$이고, 고유 매개 상수 조건에 의해 $\mathfrak{a}$는 $\Gamma$에도 $A$에도 나오지 않는다. 귀결 (8)의 (iii)($c = \mathfrak{a}$, $E = A$)에 의해 $\Gamma \models \forall x A$이다.
- $\forall\mathrm{E}$: $\Gamma \models \forall x A$이면 귀결 (8)의 (i)에 의해 $\Gamma \models A(t/x)$이다.
- $\exists\mathrm{I}$: $\Gamma \models A(t/x)$이면 귀결 (8)의 (ii)에 의해 $\Gamma \models \exists x A$이다.
- $\exists\mathrm{E}$: $\Gamma \models \exists x A$, $\Delta \models C$이고, 결론은 $(\Gamma \cup \Delta', C)$이며 $\Delta' = \Delta - \{A(\mathfrak{a}/x)\}$이다. 고유 매개 상수 조건에 의해 $\mathfrak{a}$는 $A$에도, $C$에도, $\Delta'$에도 나오지 않는다. $\Gamma^* = \Delta' \cup \{\exists x A\}$로 둔다.
  - $\mathfrak{a}$는 $\Gamma^*$에 나오지 않는다. $\Delta'$에 나오지 않고, [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (2)에 의해 $\exists x A$에도 나오지 않기 때문이다.
  - $\exists x A \in \Gamma^*$이므로 귀결 (3)의 (ii)에 의해 $\Gamma^* \models \exists x A$이다.
  - $\Delta \subseteq \Delta' \cup \{A(\mathfrak{a}/x)\} \subseteq \Gamma^* \cup \{A(\mathfrak{a}/x)\}$이므로 귀결 (3)의 (iii)에 의해 $\Gamma^* \cup \{A(\mathfrak{a}/x)\} \models C$이다.
  - 귀결 (8)의 (iv)($c = \mathfrak{a}$, $E = A$, $B = C$, 맥락 $\Gamma^*$)에 의해 $\Gamma^* \models C$이다.
  - $\Sigma = \Gamma \cup \Delta'$의 귀결로 $\Gamma^*$의 원소가 모두 나온다. $\Delta'$의 원소는 $\Sigma$의 원소이므로 귀결 (3)의 (ii)에 의해, $\exists x A$는 $\Gamma \models \exists x A$와 $\Gamma \subseteq \Sigma$에서 귀결 (3)의 (iii)에 의해 그렇다. 귀결 (3)의 (iv)에 의해 $\Sigma \models C$이다.

  이 논법은 $\mathfrak{a}$가 첫째 전제의 맥락 $\Gamma$에 나오는 경우에도 그대로 성립한다. 귀결 (8)의 (iv)를 쓴 맥락은 $\Gamma$가 아니라 $\Gamma^*$이고, $\Gamma$는 마지막 걸음에서 "$\Gamma \models \exists x A$"를 통해서만 쓰였기 때문이다. 그래서 $\Gamma \cup \Delta'$의 모형 $\mathfrak{M}$에서 $\mathfrak{a}$의 해석이 $A$를 만족시키지 않는 원소여도 $\mathfrak{M} \models C$이다. $\mathfrak{M}$은 $\Gamma^*$의 모형이고 $\Gamma^* \models C$이기 때문이다.

같음 규칙. 아래에서 $t$, $t_1$, $t_2$는 닫힌 $L(\mathfrak{a})$-항, $x$와 $A$는 규칙의 꼴의 것이다.

- $=\mathrm{I}$: 결론 $(\emptyset, t \doteq t)$는 귀결 (9)의 첫 부분에 의해 $\emptyset \models t \doteq t$이다.
- $=\mathrm{E}$의 첫째 꼴: $\Gamma \models t_1 \doteq t_2$, $\Delta \models A(t_1/x)$이다. 귀결 (3)의 (iii)에 의해 둘 다 $\Gamma \cup \Delta$에서 성립하고, 귀결 (9)에 의해 $\Gamma \cup \Delta \models A(t_2/x)$이다.
- $=\mathrm{E}$의 둘째 꼴: $\Gamma \models t_1 \doteq t_2$, $\Delta \models A(t_2/x)$이다. 먼저 $\Gamma \models t_2 \doteq t_1$을 보인다. 논리식 $E = {\doteq}\, x\, t_1$(화면 표기 $x \doteq t_1$)은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $\operatorname{FV}(E) = \{x\} \cup \operatorname{FV}(t_1) = \{x\}$이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의와 (1)($t_1$은 닫힌 항이므로 $t_1(t/x) = t_1$)에 의해 $E(t_1/x) = (t_1 \doteq t_1)$, $E(t_2/x) = (t_2 \doteq t_1)$이다. 귀결 (9)의 첫 부분과 귀결 (3)의 (iii)에 의해 $\Gamma \models t_1 \doteq t_1$이므로 귀결 (9)에 의해 $\Gamma \models t_2 \doteq t_1$이다. 이제 귀결 (3)의 (iii)에 의해 $\Gamma \cup \Delta \models t_2 \doteq t_1$이고 $\Gamma \cup \Delta \models A(t_2/x)$이므로, 귀결 (9)를 $t_2$, $t_1$의 차례로 써서 $\Gamma \cup \Delta \models A(t_1/x)$이다.

(a)와 (b)가 성립하므로 $\mathrm{Der}_L$의 모든 원소가 $P$를 가진다.

**(2)** $\Gamma \vdash_L A$이면 $(\Gamma_0, A) \in \mathrm{Der}_L$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있다. (1)에 의해 $\Gamma_0 \models A$이고, 귀결 (3)의 (iii)에 의해 $\Gamma \models A$이다. 귀결의 정의에 의해 이것은 $\Gamma$의 모형인 모든 $L(\mathfrak{a})$-구조에서 $A$가 참이라는 것이다.

**(3)** $\vdash_L A$는 $\emptyset \vdash_L A$이므로 (2)에 의해 $\emptyset \models A$이고, 귀결 (4)에 의해 $A$는 타당하다.

**(4)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)에 의해 $\mathrm{Sent}_L \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이므로 (2)에 의해 $\Gamma \models_{L(\mathfrak{a})} A$이다. 귀결 (1)을 $L \subseteq L(\mathfrak{a})$에 쓰면 $\Gamma \models_L A$이고, 이것이 (4)의 말이다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다. 구조는 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)로 매개 상수를 모두 한 원소로 해석해 $L(\mathfrak{a})$-구조로 만든 것을 씁니다. 원자 문장의 참은 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1), (3)으로, 연결사와 양화 문장의 참은 같은 항목의 (4), (5)로 셉니다.

:::example[전칭의 논리합과 논리합의 전칭]
$\forall x_1 (\dot{P}(x_1) \lor \dot{Q}(x_1)) \nvdash_L (\forall x_1 \dot{P}(x_1) \lor \forall x_1 \dot{Q}(x_1))$입니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 1 \rangle\}$로, $\dot{Q}$를 $\{\langle 2 \rangle\}$로, 매개 상수를 모두 $1$로 해석한 구조 $\mathfrak{M}$에서, 할당 $s$와 $a = 1$이면 $\mathfrak{M} \models \dot{P}(x_1)[s[1/x_1]]$이고 $a = 2$이면 $\mathfrak{M} \models \dot{Q}(x_1)[s[2/x_1]]$이므로 앞의 문장은 참입니다. $a = 2$에서 $\dot{P}(x_1)$이, $a = 1$에서 $\dot{Q}(x_1)$이 만족되지 않으므로 $\forall x_1 \dot{P}(x_1)$과 $\forall x_1 \dot{Q}(x_1)$은 둘 다 거짓이고 뒤의 문장도 거짓입니다. (2)의 대우에 의해 도출되지 않습니다. 거꾸로 $(\forall x_1 \dot{P}(x_1) \lor \forall x_1 \dot{Q}(x_1)) \vdash_L \forall x_1 (\dot{P}(x_1) \lor \dot{Q}(x_1))$은 성립합니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)와 (7)의 (vi)의 둘째 문장, (7)의 (ii)의 첫 문장으로 $\{\forall x_1 \dot{P}(x_1)\} \vdash_L (\dot{P}(\mathfrak{a}_1) \lor \dot{Q}(\mathfrak{a}_1))$이고, $\mathfrak{a}_1$은 $\{\forall x_1 \dot{P}(x_1)\}$에도 $(\dot{P}(x_1) \lor \dot{Q}(x_1))$에도 나오지 않으므로 (7)의 (vi)의 첫 문장으로 $\{\forall x_1 \dot{P}(x_1)\} \vdash_L \forall x_1 (\dot{P}(x_1) \lor \dot{Q}(x_1))$입니다. $\dot{Q}$ 쪽도 같고, (7)의 (ii)의 둘째 문장으로 두 경우를 합칩니다. 그래서 $\lor$는 $\land$와 달리 전칭 양화사와 한쪽으로만 바뀝니다.
:::

:::example[맥락에 남은 고유 매개 상수]
공리 $(\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1))$에 $\exists\mathrm{I}$를 쓰면 $J_1 = (\{\dot{P}(\mathfrak{a}_1)\}, \exists x_1 \dot{P}(x_1))$이 도출됩니다. $J_1$을 첫째 전제와 둘째 전제로 함께 써서 고유 매개 상수 $\mathfrak{a}_1$로 $\exists\mathrm{E}$를 쓸 수 있습니다. $A = \dot{P}(x_1)$, $C = \exists x_1 \dot{P}(x_1)$, $\Delta = \{\dot{P}(\mathfrak{a}_1)\}$이면 $\Delta - \{A(\mathfrak{a}_1/x_1)\} = \emptyset$이고, $\mathfrak{a}_1$은 $A$에도 $C$에도 $\emptyset$에도 나오지 않습니다. 결론은 $(\{\dot{P}(\mathfrak{a}_1)\}, \exists x_1 \dot{P}(x_1))$이고, 첫째 전제의 맥락 $\{\dot{P}(\mathfrak{a}_1)\}$에는 고유 매개 상수 $\mathfrak{a}_1$이 나옵니다. 증명의 $\exists\mathrm{E}$ 경우에서 $\Gamma^* = \{\exists x_1 \dot{P}(x_1)\}$이고, $\Gamma^* \models \exists x_1 \dot{P}(x_1)$에 $\{\dot{P}(\mathfrak{a}_1)\} \models \exists x_1 \dot{P}(x_1)$을 이어 결론이 귀결임을 얻습니다.
:::

:::counterexample[고유 매개 상수 조건을 빼면 참을 지키지 못한다]
존재 양화사 제거에서 "$\mathfrak{a}$가 $C$에 나오지 않는다"를 빼면, 전제 $(\{\exists x_1 \dot{P}(x_1)\}, \exists x_1 \dot{P}(x_1))$과 공리 $(\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1))$에서 $(\{\exists x_1 \dot{P}(x_1)\}, \dot{P}(\mathfrak{a}_1))$을 얻게 됩니다. 두 전제는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (ii)에 의해 귀결이지만, 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 2 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조에서 $\exists x_1 \dot{P}(x_1)$은 참($a = 2$)이고 $\dot{P}(\mathfrak{a}_1)$은 거짓($\mathfrak{a}_1$의 값이 $1$)입니다. 그래서 그 걸음은 증명의 성질 $P$를 지키지 못합니다. 같은 구조와 (2)의 대우에 의해 $\{\exists x_1 \dot{P}(x_1)\} \nvdash_L \dot{P}(\mathfrak{a}_1)$입니다.
:::

## 확인 질문

:::check[$\{\dot{P}(\mathfrak{a}_1)\} \vdash_L \forall x_1 \dot{P}(x_1)$인가?]
아닙니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 1 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조에서 $\dot{P}(\mathfrak{a}_1)$은 참이고 $\forall x_1 \dot{P}(x_1)$은 $a = 2$에서 거짓입니다. (2)의 대우에 의해 도출되지 않습니다.
:::

:::check[(1)의 증명에서 $\forall\mathrm{I}$ 경우에 고유 매개 상수 조건의 두 부분은 각각 어디에 쓰이는가?]
둘 다 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (8)의 (iii)의 가정 "$c$가 $\Gamma$의 어느 원소에도, $E$에도 나오지 않는다"를 채우는 데 쓰입니다. 한쪽이 빠지면 그 가정이 성립하지 않아 (8)의 (iii)을 쓸 수 없습니다. 앞 질문의 $\{\dot{P}(\mathfrak{a}_1)\}$에서 $\forall x_1 \dot{P}(x_1)$로 가는 걸음은 앞부분이 깨진 경우이고, [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 첫째 확인 질문($(\emptyset, (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1)))$에서 $\forall x_1 (\dot{P}(\mathfrak{a}_1) \to \dot{P}(x_1))$로 가는 걸음)은 뒷부분이 깨진 경우입니다. 두 걸음 모두 참을 잃습니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 1 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조에서 뒤의 걸음의 전제 $(\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1))$은 참이고, 결론은 $a = 2$에서 $\dot{P}(\mathfrak{a}_1)$이 참이고 $\dot{P}(x_1)$이 만족되지 않아 거짓입니다.
:::

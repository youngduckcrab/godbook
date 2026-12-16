---
title: 완전성 정리
title_en: Completeness Theorem
aliases: [괴델의 완전성 정리, 1차 논리의 완전성 정리, 무모순이면 모형이 있다, 완전성 정리 (1차 논리), Gödel's completeness theorem, completeness theorem for first-order logic]
kind: theorem
field: logic-foundations
msc: ["03B10", "03C07"]
level: undergrad
summary: 언어 L 의 문장의 무모순 집합 Γ 는 정의역이 가산인 L-구조를 모형으로 갖는다. Γ 를 헨킨 집합으로 넓히고 그 몫 구조를 L 로 축소하면 된다. 그래서 L-문장 A 가 Γ 의 논리적 귀결이면 Γ ⊢_L A 이고(완전성 정리), 건전성 정리와 함께 Γ ⊢_L A 와 Γ ⊨ A, 무모순과 만족가능이 같은 말이 된다. 선택 공리를 쓰지 않는다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, derivability-first-order, soundness-of-first-order-natural-deduction, satisfiable-implies-consistent, henkin-set, henkin-extension-lemma, term-model, term-model-with-identity, countably-infinite-set, completeness-theorem-propositional]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Completeness Theorem 절, Theorem thm:completeness 와 그 증명, Corollary cor:completeness 와 그 증명, 문제, content/first-order-logic/completeness/completeness-thm.tex:19–88; The Löwenheim–Skolem Theorem 절, Theorem thm:downward-ls 의 증명, content/first-order-logic/completeness/downward-ls.tex:20–31; Identity 절, 끝 글, content/first-order-logic/completeness/identity.tex:193–203; The Löwenheim–Skolem Theorem 절의 설명, content/first-order-logic/completeness/downward-ls.tex:12–18; 도입 장 First-Order Logic 절의 설명, content/first-order-logic/introduction/first-order-logic.tex:45–86"
    checked: original
    note: "completeness-thm.tex 는 FOL 태그를 켠 판을 읽었다. (1)은 출처의 Theorem thm:completeness('If Γ is consistent, it is satisfiable', 19–23행)이고, 출처의 증명(25–49행)은 Lemma lem:henkin 으로 포화된 집합을 얻고 린덴바움 보조정리로 완전하게 넓힌 뒤, 같음이 없으면 항 구조에서, 있으면 몫 구조에서 진리 보조정리를 쓴다. 이 항목은 헨킨 확장 보조정리 하나로 헨킨 집합을 얻고 몫 구조만 쓴다. 출처의 모형은 상수를 더한 언어의 구조이고 출처의 증명에는 원래 언어로 축소하는 단계가 없다. 이 항목은 몫 구조를 L 로 축소해 L-구조인 모형을 얻는다. (1)의 정의역이 가산이라는 것은 출처의 완전성 정리의 진술에 없고, 출처는 Theorem thm:downward-ls 의 증명(downward-ls.tex:26–31)에서 완전성 정리의 증명이 주는 구조의 정의역이 'no larger than the set of the terms' 라고 적으며, Identity 절 끝 글(identity.tex:193–203)이 항 구조는 'always enumerable and infinite', 몫 구조는 'may be finite' 라고 적는다. (2)는 출처의 Corollary cor:completeness(51–55행)이고 증명(57–81행)도 Γ ∪ {¬A} 가 만족 불가능하므로 모순인 집합이라는 같은 길이다. 출처의 문제(83–88행)는 이 따름정리로 정리를 증명해 두 꼴이 동치임을 보이라고 한다. 예 '원소가 하나인 모형'의 문장 ∀x∀y x ≐ y 는 출처의 Identity 절 끝 글(identity.tex:199–202)이 무모순이지만 원소가 정확히 하나인 구조에서만 참인 문장으로 드는 것과 같다. 반례 '정의역이 가산이 아닌 모형도 갖는 집합'은 출처 downward-ls.tex:12–18 의 설명(비가산 구조에서 참인 문장의 집합은 가산 구조에서도 참이다)과 같은 발상이다. 예 '도출을 쓰지 않고 도출 가능성을 아는 경우'의 Γ ⊨ Qc 는 출처 도입 장(introduction/first-order-logic.tex:51–56)의 ∀x(A(x) → B(x)), ∃xA(x) ⊨ ∃xB(x) 와 같은 종류의 귀결이고, 같은 대목(75–86행)이 도출 가능과 귀결의 연결을 메타 논리로 증명해야 한다고 적는 것은 이 항목의 (2)에 해당한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(대표열이 있다는 귀납, 축소와 가산 정의역)"
updated: 2026-12-16
---

:::statement
언어와 $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, 문장과 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조, 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 축소 $\mathfrak{M}'|_M$은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 것이다. 만족가능, 만족 불가능, 타당, 논리적 귀결 $\Gamma \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, $\vdash_L$, 무모순인 집합, 모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 헨킨 집합은 [[henkin-set|헨킨 집합]]의 것이고, 몫 구조 $\mathfrak{Q}_\Gamma$와 그 정의역 $\mathrm{CTrm}_{L(\mathfrak{a})}/{\approx_\Gamma}$는 [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 것이며, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어, $\Gamma$는 $\mathrm{Sent}_L$의 부분집합, $A$는 $L$-문장이다.

1. (무모순이면 모형이 있다) $\Gamma$가 무모순인 집합이면 $\Gamma \subseteq \Gamma^*$인 헨킨 집합 $\Gamma^*$가 있다. 그런 $\Gamma^*$마다 $\mathfrak{Q}_{\Gamma^*}|_L$은 정의역이 가산인 $L$-구조이고 $\Gamma$의 모형이다. 특히 $\Gamma$는 정의역이 가산인 $L$-구조를 모형으로 갖는다.
2. (완전성 정리) $\Gamma \models A$이면 $\Gamma \vdash_L A$이다.
3. (도출과 귀결)
   - (i) $\Gamma \vdash_L A$인 것은 정확히 $\Gamma \models A$일 때이다.
   - (ii) $\Gamma$가 무모순인 것은 정확히 $\Gamma$가 만족가능할 때이다.
   - (iii) $\vdash_L A$인 것은 정확히 $A$가 타당할 때이다.
4. (도출되지 않는 것) $\Gamma \nvdash_L A$인 것은 정확히 정의역이 가산인 $L$-구조 $\mathfrak{M}$으로서 $\mathfrak{M} \models \Gamma$이고 $\mathfrak{M} \not\models A$인 것이 있을 때이다.

여기의 "완전성"은 도출 가능성 $\vdash_L$이 논리적 귀결 $\models$를 모두 잡는다는 뜻이다. [[henkin-set|헨킨 집합]]의 "완전한 집합"(모든 문장에 대해 그 문장이나 부정을 원소로 갖는 집합)과도, 실수의 완비성(completeness)과도 다른 말이다.
:::

:::english
Let $L$ be a language, $\Gamma \subseteq \mathrm{Sent}_L$ and $A$ an $L$-sentence.

1. If $\Gamma$ is consistent, then there is a Henkin set $\Gamma^* \supseteq \Gamma$, and for each such $\Gamma^*$ the reduct $\mathfrak{Q}_{\Gamma^*}|_L$ is an $L$-structure with countable domain that is a model of $\Gamma$. In particular, $\Gamma$ has a model that is an $L$-structure with countable domain.
2. (Completeness theorem) If $\Gamma \models A$, then $\Gamma \vdash_L A$.
3. $\Gamma \vdash_L A$ iff $\Gamma \models A$; $\Gamma$ is consistent iff it is satisfiable; $\vdash_L A$ iff $A$ is valid.
4. $\Gamma \nvdash_L A$ iff there is an $L$-structure $\mathfrak{M}$ with countable domain such that $\mathfrak{M} \models \Gamma$ and $\mathfrak{M} \not\models A$.
:::

## 직관

[[soundness-of-first-order-natural-deduction|1차 논리 자연연역의 건전성]]은 "도출할 수 있는 것은 모든 모형에서 참이다"였습니다. 완전성 정리는 그 반대 방향, "모든 모형에서 참인 것은 도출할 수 있다"입니다. 명제 논리에서는 [[completeness-theorem-propositional|명제 논리의 완전성 정리]]가 같은 말을 했고, 증명의 길도 같습니다. 도출되지 않는 문장이 있으면 그 부정을 더한 집합이 무모순이고, 무모순인 집합에는 모형이 있으므로 그 모형이 문장을 거짓으로 만드는 증거가 됩니다.

그래서 일의 중심은 (1), 곧 무모순인 집합의 모형을 실제로 만드는 것입니다. 이 단원의 앞 항목들이 그 재료입니다. [[henkin-extension-lemma|헨킨 확장 보조정리]]로 $\Gamma$를 모든 문장에 답하고 존재 문장마다 증인을 갖는 헨킨 집합으로 넓히고, [[term-model-with-identity|몫 구조]]로 닫힌 항을 같다고 말하는 것끼리 묶은 구조를 만들면, 진리 보조정리에 의해 그 구조에서 참인 문장이 정확히 헨킨 집합의 원소입니다. 이 구조는 매개 상수까지 해석하므로, 마지막에 $L$의 기호만 남기는 축소를 해 $L$-구조를 얻습니다.

정의역이 가산이라는 것은 덤으로 따라옵니다. 정의역의 원소가 모두 닫힌 항의 묶음이고 닫힌 항은 가산 개이기 때문입니다.

## 증명

:::idea
(1)은 헨킨 확장 보조정리로 헨킨 집합 $\Gamma^*$를 얻고, 몫 구조의 진리 보조정리로 $\mathfrak{Q}_{\Gamma^*} \models \Gamma^*$를 얻은 뒤 $L$로 축소한다. (2)는 $\Gamma \cup \{\neg A\}$가 무모순이면 (1)의 모형이 $\Gamma \models A$와 어긋나는 것으로 보인다. (3), (4)는 (1), (2)와 건전성 정리를 묶는다.
:::

:::hint
(1)에서 몫 구조는 $L(\mathfrak{a})$-구조이므로 $\Gamma \subseteq \mathrm{Sent}_L$의 참은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (2)의 (iii)으로 축소에 옮긴다. (2)에서 $\Gamma \vdash_L A$를 얻는 마지막 걸음은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)이다.
:::

:::proof
**(1)** $\Gamma$가 무모순이면 [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (3)에 의해 $\Gamma \subseteq \Gamma^*$인 헨킨 집합 $\Gamma^*$가 있다. 그런 $\Gamma^*$를 하나 잡는다. [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 (3)에 의해 $\mathfrak{Q}_{\Gamma^*}$는 $L(\mathfrak{a})$-구조이고, (6)에 의해 $\mathfrak{Q}_{\Gamma^*} \models \Gamma^*$이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{Q}_{\Gamma^*} \models \Gamma$이다. [[first-order-language|1차 언어]]의 (4)에 의해 $L \subseteq L(\mathfrak{a})$이므로 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (1)에 의해 $\mathfrak{Q}_{\Gamma^*}|_L$은 정의역이 $\mathrm{CTrm}_{L(\mathfrak{a})}/{\approx_{\Gamma^*}}$인 $L$-구조이고, $\Gamma$가 $L$-문장의 집합이므로 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{Q}_{\Gamma^*}|_L \models \Gamma$이다. 정의역이 가산이라는 것은 닫힌 항의 몫 구조와 진리 보조정리의 (7)이다.

**(2)** $\Gamma \models A$라 하자. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\neg A$는 $L$-문장이므로 $\Gamma \cup \{\neg A\} \subseteq \mathrm{Sent}_L$이다. $\Gamma \cup \{\neg A\}$가 무모순이라고 하자. (1)에 의해 $\mathfrak{M} \models \Gamma \cup \{\neg A\}$인 $L$-구조 $\mathfrak{M}$이 있다. 만족은 자유변수의 값으로 정해진다의 (6)에 의해 $\mathfrak{M} \models \Gamma$이고 $\mathfrak{M} \models \neg A$이며, 같은 항목의 (4)의 (ii)에 의해 $\mathfrak{M} \not\models A$이다. 그런데 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $\Gamma \models A$는 $\Gamma$의 모형인 모든 $L$-구조에서 $A$가 참이라는 뜻이므로 $\mathfrak{M} \models A$이어야 한다. 이것은 모순이므로 $\Gamma \cup \{\neg A\}$는 모순인 집합이고, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)에 의해 $\Gamma \vdash_L A$이다.

**(3)** (i) $\Gamma \vdash_L A$이면 [[soundness-of-first-order-natural-deduction|1차 논리 자연연역의 건전성]]의 (4)에 의해 $\Gamma$의 모형인 모든 $L$-구조에서 $A$가 참이고, 타당, 만족가능, 논리적 귀결의 (1)에 의해 이것은 $\Gamma \models A$이다. 거꾸로는 (2)이다.

(ii) $\Gamma$가 무모순이면 (1)에 의해 $\Gamma$의 모형인 $L$-구조가 있으므로 $\Gamma$는 만족가능하다. 거꾸로 $\Gamma$가 만족가능하면 타당, 만족가능, 논리적 귀결의 (1)에 의해 $\Gamma$의 모형인 $L$-구조가 있으므로, [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 $\Gamma$는 무모순이다.

(iii) (i)을 $\Gamma = \emptyset$에 쓰면 $\vdash_L A$인 것은 정확히 $\emptyset \models A$일 때이고, 타당, 만족가능, 논리적 귀결의 (4)에 의해 이것은 $A$가 타당하다는 것이다.

**(4)** $\Gamma \nvdash_L A$이면 1차 논리의 도출 가능과 무모순의 (11)의 (iii)에 의해 $\Gamma \cup \{\neg A\}$는 무모순이고, (1)에 의해 $\Gamma \cup \{\neg A\}$의 모형인, 정의역이 가산인 $L$-구조 $\mathfrak{M}$이 있다. (2)의 증명에서처럼 $\mathfrak{M} \models \Gamma$이고 $\mathfrak{M} \not\models A$이다. 거꾸로 그런 $\mathfrak{M}$이 있으면 $\Gamma$의 모형인 $L$-구조에서 $A$가 거짓이므로 타당, 만족가능, 논리적 귀결의 (1)에 의해 $\Gamma \not\models A$이고, (3)의 (i)에 의해 $\Gamma \nvdash_L A$이다.
:::

## 예시와 반례

:::example[도출을 쓰지 않고 도출 가능성을 아는 경우]
$L = \{c, P, Q\}$이고 $c$가 상수 기호, $P$, $Q$가 한 자리 관계 기호이며 $x = x_1$이라 합시다. $\Gamma = \{\forall x (P x \to Q x), P c\}$이면 $\Gamma \models Q c$입니다. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (ii)에 의해 $\Gamma \models \forall x (P x \to Q x)$이고 $\Gamma \models P c$입니다. 같은 항목의 (8)의 (i)을 $E = (P x \to Q x)$, $t = \langle c \rangle$에 쓰면 $\Gamma \models (P c \to Q c)$이므로, 같은 항목의 (7)의 (iv)에 의해 $\Gamma \models Q c$입니다. 그러면 (2)에 의해 $\Gamma \vdash_L Q c$입니다. 완전성 정리는 도출을 실제로 쓰지 않고도 도출이 있다는 것을 알려 줍니다. 물론 이 경우에는 전칭 제거와 조건문 제거로 도출을 직접 쓸 수도 있습니다.
:::

:::example[원소가 하나인 모형]
$L = \emptyset$, $x = x_1$, $y = x_2$이고 $\Gamma = \{\forall x \forall y\, x \doteq y\}$라 합시다. $\Gamma$는 정의역이 $\{0\}$인 구조에서 참이므로 [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 무모순입니다. (1)이 주는 모형 $\mathfrak{Q}_{\Gamma^*}|_L$의 정의역은, [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 예 '원소가 하나뿐인 몫 구조'의 계산에 의해 원소가 하나입니다. (1)의 "가산"에는 이처럼 유한집합이 들어갑니다.
:::

:::counterexample[정의역이 가산이 아닌 모형도 갖는 집합]
(1)은 정의역이 가산인 모형이 **있다**는 것이고, $\Gamma$의 모든 모형의 정의역이 가산이라는 것이 아닙니다. $L = \emptyset$이고 $\Gamma = \emptyset$이면 [[structure-for-a-language|L-구조]]의 (3)에 의해 $(\mathbb{R}, \emptyset)$은 $\emptyset$-구조이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 모든 구조가 $\emptyset$의 모형이므로 $(\mathbb{R}, \emptyset)$도 $\Gamma$의 모형입니다. 그 정의역 $\mathbb{R}$은 가산이 아닙니다. 한편 (1)이 주는 모형의 정의역은 가산입니다.
:::

## 확인 질문

:::check[(2)의 거꾸로, 곧 "$\Gamma \vdash_L A$이면 $\Gamma \models A$"는 어디서 오는가?]
완전성 정리가 아니라 [[soundness-of-first-order-natural-deduction|1차 논리 자연연역의 건전성]]의 (4)에서 옵니다. 두 정리를 합친 것이 (3)의 (i)입니다.
:::

:::check[$\Gamma$가 모순인 집합이면 (1)의 구성은 어디서 멈추는가?]
첫 걸음에서 멈춥니다. [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (3)은 무모순인 집합에만 쓸 수 있고, 헨킨 집합은 무모순이므로 모순인 집합을 포함하는 헨킨 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)에 의해 없습니다. 실제로 이때 $\Gamma$에는 모형이 없습니다([[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)).
:::

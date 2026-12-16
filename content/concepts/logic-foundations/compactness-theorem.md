---
title: 콤팩트성 정리 (1차 논리)
title_en: Compactness Theorem for First-Order Logic
aliases: [1차 논리의 콤팩트성 정리, 유한 만족가능 (1차 논리), compactness theorem for first-order logic, finitely satisfiable set of sentences]
kind: theorem
field: logic-foundations
msc: ["03C07", "03B10"]
level: undergrad
summary: 언어 L 의 문장의 집합 Γ 는 유한 부분집합이 모두 만족가능하면 만족가능하고, 이때 정의역이 가산인 L-구조를 모형으로 갖는다. 같은 말로 Γ 가 만족 불가능하면 어떤 유한 부분집합이 이미 만족 불가능하고, Γ ⊨ A 이면 어떤 유한 부분집합 Γ₀ 에서 Γ₀ ⊨ A 이다. 완전성 정리와 도출의 유한성에서 나온다. 명제 논리의 콤팩트성 정리와 다른 정리이고, 이 강의의 언어는 가산이다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, derivability-first-order, satisfiable-implies-consistent, completeness-theorem, sentences-about-size, lindenbaum-lemma-propositional, sequence-of-sets, finite-set, subset-of-finite-set, countably-infinite-set, compactness-theorem-propositional]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, 머리글과 정의 finitely satisfiable, Theorem thm:compactness 와 그 증명, 문제, content/first-order-logic/completeness/compactness.tex:13–82; A Direct Proof of the Compactness Theorem 절 머리글, content/first-order-logic/completeness/compactness-direct.tex:13–29; Overspill 절, Theorem overspill 의 증명, content/model-theory/basics/overspill.tex:17–26; Second-order Logic is not Compact 절, 머리글과 문제, content/second-order-logic/metatheory/compactness.tex:13–30, 64–68"
    checked: original
    note: "compactness.tex 는 FOL 태그를 켠 판을 읽었다. 출처의 정의(29–31행)는 'A set Γ of formulas is finitely satisfiable iff every finite Γ₀ ⊆ Γ is satisfiable' 로 논리식의 집합에 대해 적고, 이 항목은 L-문장의 집합에 대해 정의한다. 출처의 Theorem thm:compactness(33–42행)는 문장 Γ, A 에 대해 (1) 'Γ ⊨ A iff there is a finite Γ₀ ⊆ Γ such that Γ₀ ⊨ A', (2) 'Γ is satisfiable iff it is finitely satisfiable' 를 진술하고, 이 항목의 (3)과 (1)이다. 출처는 자기 번호 (2)만 증명한다(44–76행). 유한 부분집합이 만족가능하면 건전성으로 무모순이고, 도출의 유한성(proves-compact)으로 Γ 가 무모순이며, 완전성 정리로 만족가능하다는 길로, 이 항목의 (1)의 증명과 같다. 출처의 문제(78–82행)는 자기 번호 (1)의 증명을 'Prove (1) of thm:compactness' 로 남긴다. 이 항목의 (3)은 (2)와 Γ ∪ {¬A} 로 증명한다. (1)의 '정의역이 가산인 L-구조' 는 출처의 진술에 없고, 이 사이트의 완전성 정리 (1)에서 온다. 머리글(15–27행)은 무한 집합의 모순이 '무한히 많음에서만' 생기는 경우를 콤팩트성 정리가 없앤다고 설명하고, 귀결판도 있다고 적는다. 예시 '서로 다른 상수 기호가 무한히 많은 집합'의 유한 부분집합마다 모형을 만드는 길은 출처 169–196행의 예(Δ = {A_{≥n} : n ≥ 1})가 유한 부분집합에서 가장 큰 n 을 잡는 것과 같은 발상이다. 출처 compactness-direct.tex:15–29 는 완전성 정리를 거치지 않고, 완전성 정리의 증명에서 'consistent' 를 'finitely satisfiable' 로 바꾼 같은 방법으로 콤팩트성 정리를 직접 증명할 수 있다고 적는다. 이 항목은 그 길을 쓰지 않는다. 출처 second-order-logic/metatheory/compactness.tex:13–24 는 유한 만족가능을 문장의 집합에 대해 정의하고, 귀결판(이 항목의 (3))이 완전성 정리와, 도출이 Γ 의 문장을 유한 개만 쓴다는 것에서 바로 나온다고 적는다. 같은 파일 64–68행의 문제는 2차 논리에서 Γ ⊨ A 이지만 어떤 유한 부분집합 Γ₀ 에서도 Γ₀ ⊨ A 가 아닌 예를 들라고 한다. 예시 '서로 다른 상수 기호가 무한히 많은 집합'의 Γ 는 출처 overspill.tex:17–26 의 증명이 더하는 {c_i ≠ c_j : i ≠ j} 와 같은 꼴의 집합이고, 그 모형의 정의역이 모든 부등식을 만족시키므로 무한이라는 결론도 같다."
  - ref: sep-axiom-of-choice
    loc: "4. Mathematical Applications of the Axiom of Choice, Compactness Theorem for First-Order Logic 과 Completeness Theorem for First-Order Logic, ac.txt:1188–1200"
    checked: original
    note: "줄 번호는 2021-12-10 판을 텍스트로 옮긴 ac.txt 의 것이다. 출처는 1차 논리의 콤팩트성 정리를 'if every finite subset of a set of first-order sentences has a model, then the set has a model' 로 적고(Gödel 1930, Malcev 1937), Henkin 1954 가 이것이 BPI 와 동치임을 보였고 그래서 AC 보다 약하다고 적는다. 완전성 정리('each consistent set of first-order sentences has a model')에 대해서도 Henkin 1954 가 BPI 와 동치임을 보였다고 적고, 모형의 크기를 알맞게 정하면 그 주장이 AC 와 동치가 된다고 덧붙인다. 출처의 진술은 언어의 크기를 제한하지 않는다. 이 항목은 가산 언어만 다루고(1차 언어 (3)) 선택 공리를 쓰지 않으므로, 출처가 말하는 동치는 이 항목의 진술에 관한 것이 아니다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 진술 끝의 증명 없는 주장을 (3)으로 올리고 설명 문장 7건과 출처 겹침 5건을 보완"
updated: 2026-12-16
---

:::statement
언어와 $\mathrm{Sent}_L$은 [[first-order-language|1차 언어]]와 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 만족가능, 만족 불가능, 논리적 귀결 $\Gamma \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, 유한집합은 [[finite-set]]의 것이며, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어, $\Gamma$는 $\mathrm{Sent}_L$의 부분집합, $A$는 $L$-문장이다. 1차 언어의 (3)에 의해 $L$은 가산이고, 이 강의는 가산 언어만 다룬다.

**유한 만족가능.** $\Gamma$의 유한 부분집합이 모두 만족가능할 때 $\Gamma$가 **유한 만족가능하다**(finitely satisfiable)고 한다. 이것은 1차 문장의 집합에 대한 정의이고, [[compactness-theorem-propositional|명제 논리의 콤팩트성 정리]]의 명제 논리식의 집합에 대한 "유한 만족가능"과 다른 정의이다.

다음이 성립한다.

1. (콤팩트성 정리) $\Gamma$가 만족가능한 것은 정확히 $\Gamma$가 유한 만족가능할 때이다. 이때 $\Gamma$는 정의역이 가산인 $L$-구조를 모형으로 갖는다.
2. (만족 불가능) $\Gamma$가 만족 불가능한 것은 정확히 $\Gamma$의 어떤 유한 부분집합이 만족 불가능할 때이다.
3. (귀결) $\Gamma \models A$인 것은 정확히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에 대해 $\Gamma_0 \models A$일 때이다.

이 정리는 명제 논리의 콤팩트성 정리와 다른 정리이다. 그 정리는 명제 논리식의 집합과 진릿값 할당에 대한 것이고, 이 정리는 1차 문장의 집합과 구조에 대한 것이다.
:::

:::english
Let $L$ be a language (in this course every language is countable), $\Gamma \subseteq \mathrm{Sent}_L$ and $A$ an $L$-sentence. Call $\Gamma$ **finitely satisfiable** if every finite subset of $\Gamma$ is satisfiable.

1. (Compactness theorem) $\Gamma$ is satisfiable iff it is finitely satisfiable; in that case $\Gamma$ has a model that is an $L$-structure with countable domain.
2. $\Gamma$ is unsatisfiable iff some finite subset of $\Gamma$ is unsatisfiable.
3. $\Gamma \models A$ iff $\Gamma_0 \models A$ for some finite $\Gamma_0 \subseteq \Gamma$.
:::

## 직관

$\Gamma$의 모형은 $\Gamma$의 모든 문장을 한꺼번에 참으로 만드는 구조입니다. 유한 부분집합마다 모형이 있어도, 그 모형들은 유한 부분집합에 따라 서로 다를 수 있습니다. 그래서 "유한 개씩은 늘 맞출 수 있는데 전부는 못 맞추는" 집합이 있을 것 같아 보입니다. 콤팩트성 정리는 그런 집합이 없다고 말합니다.

증명은 모형을 직접 이어 붙이지 않고 도출을 거쳐 돌아갑니다. 유한 부분집합에 모형이 있으면 그 유한 부분집합은 무모순입니다([[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]). 도출은 늘 유한 개의 가정만 쓰므로, 유한 부분집합이 모두 무모순이면 $\Gamma$도 무모순입니다([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (6)). 그리고 [[completeness-theorem|완전성 정리]]가 무모순인 집합에 모형을 줍니다. 유한성은 도출 쪽에 있고, 완전성 정리가 그것을 모형 쪽으로 옮기는 셈입니다.

이 정리는 "모형이 있다"는 것만 알려 주고 모형이 어떻게 생겼는지는 거의 알려 주지 않습니다. 그래도 쓸모가 큰 까닭은, 원하는 성질을 문장의 무한집합으로 적어 두면 유한 개씩만 확인해서 그 성질을 가진 모형을 얻을 수 있기 때문입니다. 이 단원의 뒤 항목들이 그렇게 씁니다. 유한 부분집합은 늘 증가하는 집합열의 한 항에 들어간다는 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)이 그때마다 쓰입니다.

## 증명

:::idea
(1)은 유한 부분집합이 무모순이라는 것에서 도출의 유한성으로 $\Gamma$가 무모순임을 얻고 완전성 정리를 쓴다. (2)는 (1)을 뒤집은 것이다. (3)은 $\Gamma \models A$를 $\Gamma \cup \{\neg A\}$의 만족 불가능으로 바꿔 (2)를 쓴다.
:::

:::hint
(1)에서 유한 부분집합 $\Gamma_0$의 모형은 $L$-구조로 잡을 수 있다([[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)). (3)에서는 (2)가 주는 유한 부분집합에서 $\neg A$를 뺀 것을 $\Gamma_0$으로 잡는다.
:::

:::proof
**(1)** $\Gamma$가 만족가능하면 $\Gamma$의 모형 $\mathfrak{M}$이 있고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{M}$은 $\Gamma$의 모든 부분집합, 특히 모든 유한 부분집합의 모형이다. 그래서 $\Gamma$는 유한 만족가능하다.

거꾸로 $\Gamma$가 유한 만족가능하다고 하자. $\Gamma_0$이 $\Gamma$의 유한 부분집합이면 $\Gamma_0 \subseteq \mathrm{Sent}_L$은 만족가능하고, [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $\Gamma_0$의 모형인 $L$-구조가 있다. [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 $\Gamma_0$은 무모순인 집합이다. $\Gamma$의 유한 부분집합이 모두 무모순이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (6)에 의해 $\Gamma$는 무모순인 집합이다. [[completeness-theorem|완전성 정리]]의 (1)에 의해 $\Gamma$는 정의역이 가산인 $L$-구조를 모형으로 갖고, 특히 만족가능하다.

$\Gamma$가 만족가능하면 위에서 본 것처럼 유한 만족가능하고, 그래서 방금 본 것처럼 정의역이 가산인 $L$-구조를 모형으로 갖는다.

**(2)** (1)에 의해 $\Gamma$가 만족 불가능한 것은 정확히 $\Gamma$가 유한 만족가능하지 않을 때, 곧 $\Gamma$의 어떤 유한 부분집합이 만족 불가능할 때이다.

**(3)** $\Gamma_0 \subseteq \Gamma$가 유한집합이고 $\Gamma_0 \models A$이면 타당, 만족가능, 논리적 귀결의 (3)의 (iii)에 의해 $\Gamma \models A$이다.

거꾸로 $\Gamma \models A$라 하자. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $\neg A$는 $L$-문장이므로 $\Gamma \cup \{\neg A\} \subseteq \mathrm{Sent}_L$이다. 타당, 만족가능, 논리적 귀결의 (5)의 (i)에 의해 $\Gamma \cup \{\neg A\}$는 만족 불가능하고, (2)에 의해 그 유한 부분집합 $\Delta$로서 만족 불가능한 것이 있다. $\Gamma_0 = \Delta - \{\neg A\}$로 두면 $\Gamma_0 \subseteq \Gamma$이고, $\Gamma_0 \subseteq \Delta$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\Gamma_0$은 유한집합이다. $\Delta \subseteq \Gamma_0 \cup \{\neg A\}$이므로, $\Gamma_0 \cup \{\neg A\}$의 모형은 만족은 자유변수의 값으로 정해진다의 (6)에 의해 $\Delta$의 모형이다. $\Delta$에는 모형이 없으므로 $\Gamma_0 \cup \{\neg A\}$도 만족 불가능하고, 타당, 만족가능, 논리적 귀결의 (5)의 (i)에 의해 $\Gamma_0 \models A$이다.
:::

## 예시와 반례

:::example[서로 다른 상수 기호가 무한히 많은 집합]
자연수 $n$마다 $c_n = f^0_n$으로 두고 $L = \{c_n : n \in \mathbb{N}\}$이라 합시다. [[first-order-language|1차 언어]]의 (2)에 의해 $c_n$은 서로 다른 상수 기호이고, $L$은 언어입니다. 정수 $1 \le i < j$마다 $L$-문장 $\neg\, c_i \doteq c_j$를 두고, 그 전체를 $\Gamma$라 합시다.

자연수 $N$마다 $\Gamma_N = \{\neg\, c_i \doteq c_j : 1 \le i < j \le N\}$으로 두면 $(\Gamma_N)$은 $\mathrm{Sent}_L$의 증가하는 집합열이고 그 합집합은 $\Gamma$입니다. $\Gamma$의 유한 부분집합 $\Gamma_0$은 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 어떤 $\Gamma_N$에 들어갑니다. 정의역이 $\{1, \dots, N\}$이고 $i \le N$이면 $c_i$를 $i$로, $i > N$이면 $c_i$를 $1$로 해석하는 $L$-구조 $\mathfrak{M}_N$에서는 $1 \le i < j \le N$일 때 $c_i$와 $c_j$의 값 $i$, $j$가 다르므로, [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M}_N \models \Gamma_N$이고 $\mathfrak{M}_N \models \Gamma_0$입니다. 그래서 $\Gamma$는 유한 만족가능하고, (1)에 의해 정의역이 가산인 모형 $\mathfrak{M}$을 갖습니다.

$\mathfrak{M}_N$은 $\Gamma$의 모형이 아닙니다. $c_1$과 $c_{N+1}$의 값이 둘 다 $1$이기 때문입니다. 모형 $\mathfrak{M}$에서는 모든 $n$에서 $i$를 $c_i^{\mathfrak{M}}$으로 보내는 함수 $\{1, \dots, n\} \to D$가 단사이므로, [[sentences-about-size|크기를 말하는 문장]]의 (4)에 의해 $\mathfrak{M} \models A_{\ge n}$이고, 같은 항목의 (8)에 의해 정의역이 무한집합입니다. 유한 개씩 맞춘 모형들은 모두 유한하지만, 전부를 맞춘 모형은 무한합니다. 이 경우에는 정의역이 $\mathbb{N}$이고 $c_i$를 $i$로 해석하는 구조를 직접 적을 수도 있습니다.
:::

:::counterexample[귀결을 주지 않는 유한 부분집합]
(3)은 어떤 유한 부분집합 $\Gamma_0$이 있다는 것이고, 아무 유한 부분집합이나 된다는 것이 아닙니다. $L = \emptyset$이고 $\Gamma$가 [[sentences-about-size|크기를 말하는 문장]]의 $\Gamma_\infty$이면 $A_{\ge 3} \in \Gamma_\infty$이므로 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (ii)에 의해 $\Gamma_\infty \models A_{\ge 3}$이고, $\Gamma_0 = \{A_{\ge 3}\}$이 (3)의 유한 부분집합입니다. 한편 $\{A_{\ge 1}, A_{\ge 2}\}$는 $A_{\ge 3}$을 귀결하지 않습니다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1, 2\}$인 $\emptyset$-구조가 있고, 크기를 말하는 문장의 (4)와 (6)에 의해 그 구조에서 $A_{\ge 1}$, $A_{\ge 2}$는 참이고 $A_{\ge 3}$은 거짓이기 때문입니다.
:::

## 확인 질문

:::check[$\Gamma$가 유한집합이면 (1)은 무엇을 말하는가?]
$\Gamma$ 자신이 $\Gamma$의 유한 부분집합이므로 "유한 만족가능하면 만족가능하다"는 따로 할 일이 없습니다. 남는 내용은 만족가능하면 정의역이 가산인 $L$-구조를 모형으로 갖는다는 것이고, 이것은 [[completeness-theorem|완전성 정리]]와 [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]에서 바로 나옵니다.
:::

:::check[$A$가 타당하면 (3)의 $\Gamma_0$으로 무엇을 잡을 수 있는가?]
공집합을 잡을 수 있습니다. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (4)에 의해 $\emptyset \models A$이고, 공집합은 $\Gamma$의 유한 부분집합입니다.
:::

---
title: 제2 불완전성 정리
title_en: The Second Incompleteness Theorem
aliases: [괴델의 제2 불완전성 정리, 괴델의 둘째 불완전성 정리, 무모순성 문장, Gödel's second incompleteness theorem, second incompleteness theorem, consistency statement]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품는 무모순인 문장 집합 Γ 에서 논리식 Prv 가 도출가능성 조건 (P1)–(P3)을 만족하면, Γ 는 "⊥ 이 도출되지 않는다"를 말하는 문장 ¬Prv[⊥] 을 도출하지 않는다. 뢰브의 정리에 ⊥ 을 넣어 얻는다. 조건을 만족하는 Prv 가 주어졌을 때의 조건부 정리이다.
requires: [derivability-conditions, lob-theorem, mostowski-provability-formula, derivability-first-order, robinson-arithmetic, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, axiomatizable-theory, representable-function-and-relation, basic-facts-provable-in-q]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Second Incompleteness Theorem 절, Theorem second-incompleteness 와 Theorem second-incompleteness-gen, content/incompleteness/incompleteness-provability/second-incompleteness-thm.tex:13–103; Löb's Theorem 절, 정리 뒤 문단, content/incompleteness/incompleteness-provability/lob-thm.tex:121–127; The Derivability Conditions for PA 절, content/incompleteness/incompleteness-provability/provability-conditions.tex:55–62, 69–76; Models of Arithmetic 장, Introduction 절, content/model-theory/models-of-arithmetic/introduction.tex:55–70"
    checked: original
    note: "(1)은 출처의 Theorem second-incompleteness-gen(98–103행)이고, 증명은 출처가 Löb's Theorem 절에서 적는 짧은 증명(lob-thm.tex:121–127)이다. 출처의 일반형은 T 가 공리화된 이론이라고 가정하지만 이 항목은 그 가정을 쓰지 않는다. 출처는 앞에서 PA 에 대한 정리(20–24행)를 괴델 문장으로 증명한다(57–94행). 그 길은 이 강의에서 '뢰브 정리의 안쪽 꼴과 괴델 문장' 항목의 (3)이 다룬다. 출처의 무모순성 문장은 PA 에서는 ¬Prov(⌜0 = 1⌝)(16–17행)이고 유도에서는 ¬Prov(⌜⊥⌝)(82–83행)이다. 확인 질문 '⊥ 대신 0 = 1 을 말하는 문장으로 무모순성을 적으면 어떻게 되는가?'가 둘을 잇는다. PA 가 세 조건을 만족한다는 것을 출처는 증명하지 않고 'take it on faith'(provability-conditions.tex:60–61)라고 적는다. 출처는 Models of Arithmetic 장의 Introduction 에서 PA 가 Con_PA 도 ¬Con_PA 도 도출하지 않아 'either can be consistently added to PA'라고 적고, ¬Con_PA 를 더한 것의 모형은 모두 비표준이라고 설명한다(55–70행). (3)의 앞부분은 ¬Con 을 더하는 쪽에 해당한다. '역사와 맥락'의 괴델의 1931년 논문에 관한 말은 provability-conditions.tex 의 69–76행이다."
  - ref: kurahashi-rosser-provability
    loc: "2절, Definition 2.7, Theorem 2.9, p.5; Theorem 2.11, p.6"
    checked: original
    note: "Theorem 2.9 는 PA 를 품는 이론 T 와 D1, D2, D3 을 만족하는 Σ₁ 논리식에 대한 (1)이다. 출처의 무모순성 문장은 ¬Pr_T(⌜0 ≠ 0⌝)이다(Definition 2.7). 출처는 Gödel 의 논리식 Prov_T(x) 가 조건을 만족한다고 증명 없이 적고 Theorem 2.11 을 얻는다."
  - ref: sep-goedel-incompleteness
    loc: "3.1절 Preliminaries; 3.2절 Derivability Conditions; 4.3절 마지막 문단"
    checked: original
    note: "출처는 제2 정리가 증명가능성 논리식을 어떻게 적느냐에 기대는 정리라고 설명한다(3.1절). 3.1절은 무모순성 문장을 ¬Prov(⌜⊥⌝)로 적으면서, 산술의 이론에서는 ⊥ 로 0 = 1 을 잡는 것이 표준이라고 적는다. 뢰브의 정리에서 제2 정리가 쉽게 나온다는 것은 4.3절의 마지막 문단에 있다. '역사와 맥락'의 1939년 책과 1955년 논문은 3.2절에 있다."
  - ref: sep-logic-provability
    loc: "4.1절 Arithmetical soundness, 마지막 문단; 2.1절 Axioms and rules, GL 의 정리의 예"
    checked: original
    note: "출처는 뢰브의 정리의 A 에 ⊥ 을 넣으면 제2 불완전성 정리의 대우가 된다고 적는다. 2.1절은 모든 A, B 에서 □◇A → □B 가 GL 의 정리라고 적는다(◇A 는 ¬□¬A). 이것은 어떤 문장이 도출되지 않는다는 것이 도출되면 모든 문장이 도출된다는 말을 안쪽에서 적은 꼴이고, (2)와 이어진다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 결정가능한 문장 집합과 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\Gamma$는 무모순이며, $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식 $\operatorname{Prv}$가 $\Gamma$에서 도출가능성 조건을 만족한다고 하자. 다음이 성립한다.

1. (제2 불완전성 정리) $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$이다.
2. (도출되지 않는다는 말은 도출되지 않는다) 모든 $L_A$-문장 $A$에서 $\Gamma \nvdash \neg \operatorname{Prv}[A]$이다.
3. (모순을 말하는 문장을 더하기) $\Gamma' = \Gamma \cup \{\operatorname{Prv}[\bot]\}$은 무모순이고, 같은 $\operatorname{Prv}$가 $\Gamma'$에서도 도출가능성 조건을 만족하며, $\Gamma' \vdash \operatorname{Prv}[\bot]$이다.
4. (참이지만 도출되지 않는 경우) 더하여 $\Gamma$가 결정가능하고 $\operatorname{Prv} = \exists x_2\, P$이며 $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현하면, $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$이다. 곧 $\neg \operatorname{Prv}[\bot]$은 $\mathfrak{N}$에서 참이고 $\Gamma$에서 도출되지 않는다.
:::

:::english
Let $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$ be consistent and let $\operatorname{Prv}$ satisfy the derivability conditions (P1)–(P3) over $\Gamma$. (1) (Second incompleteness theorem) $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$. (2) $\Gamma \nvdash \neg \operatorname{Prv}[A]$ for every $L_A$-sentence $A$. (3) $\Gamma' = \Gamma \cup \{\operatorname{Prv}[\bot]\}$ is consistent, $\operatorname{Prv}$ satisfies the derivability conditions over $\Gamma'$ too, and $\Gamma' \vdash \operatorname{Prv}[\bot]$. (4) If moreover $\Gamma$ is decidable and $\operatorname{Prv} = \exists x_2\, P$ with $P$ representing $W_\Gamma$ in $\mathsf{Q}$, then $\neg \operatorname{Prv}[\bot]$ is true in $\mathfrak{N}$.
:::

## 직관

$\operatorname{Prv}[A]$를 "$A$는 $\Gamma$에서 도출된다"로 읽을 수 있을 때, $\neg \operatorname{Prv}[\bot]$은 "$\Gamma$는 무모순이다"를 산술의 문장으로 적은 것입니다. 정리는 $\Gamma$가 무모순이면 $\Gamma$가 이 문장을 도출하지 못한다고 말합니다. 뢰브의 정리를 이미 증명했으므로 할 일은 거의 없습니다. $\neg \operatorname{Prv}[\bot]$은 $\operatorname{Prv}[\bot] \to \bot$과 같은 말이고, 뢰브의 정리는 이 함의를 도출하는 것은 $\bot$을 도출할 때뿐이라고 말합니다.

이 정리는 **조건부 정리**입니다. 세 조건을 만족하는 $\operatorname{Prv}$가 주어졌을 때의 말이고, 조건을 빼면 결론도 보장되지 않습니다. [[mostowski-provability-formula|무모순성이 도출되는 논리식]]은 증명 관계를 정확히 표현하면서도 $\neg \operatorname{Prv}[\bot]$이 도출되는 논리식을 보여 줍니다. 그래서 어떤 공리 집합에 이 정리를 쓰려면 그 증명가능성 논리식이 (P2)와 (P3)을 만족한다는 것을 먼저 증명해야 합니다.

(2)는 $\bot$만의 일이 아니라는 것을 보입니다. 조건을 만족하는 $\operatorname{Prv}$라면 $\Gamma$는 어떤 문장에 대해서도 "이것은 도출되지 않는다"를 도출하지 못합니다. 도출되지 않는 문장이 하나라도 있다는 것이 이미 무모순이라는 말이기 때문입니다.

## 증명

:::idea
$\neg \operatorname{Prv}[\bot]$에서 $\operatorname{Prv}[\bot] \to \bot$을 얻고 뢰브의 정리에 $A = \bot$을 넣는다. (2)와 (3)에는 $\Gamma \vdash \bot \to A$에서 나오는 $\Gamma \vdash \operatorname{Prv}[\bot] \to \operatorname{Prv}[A]$를 쓴다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로 줄여 쓰고 그 번호를 그대로 쓴다.

**(1)** $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이라 하자. 도출 (2)와 (7)(iv)의 둘째 문장에 의해 $\Gamma \cup \{\operatorname{Prv}[\bot]\} \vdash \bot$이고, 도출 (7)(iii)의 첫 문장에 의해 $\Gamma \vdash \operatorname{Prv}[\bot] \to \bot$이다. $\bot$은 $L_A$-문장이므로([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (5)) [[lob-theorem|뢰브의 정리]]의 (1)에 의해 $\Gamma \vdash \bot$이다. 이것은 $\Gamma$가 무모순이라는 것과 어긋난다.

**(2)** 먼저 모든 $L_A$-문장 $A$에서
$$
\Gamma \vdash \operatorname{Prv}[\bot] \to \operatorname{Prv}[A]
$$
임을 보인다. 도출 (2)와 (7)(v)의 첫 문장에 의해 $\Gamma \cup \{\bot\} \vdash A$이고, 도출 (7)(iii)에 의해 $\Gamma \vdash \bot \to A$이다. [[derivability-conditions|도출가능성 조건]]의 (4)(i)에 의해 위의 함의가 도출된다.

이제 $\Gamma \vdash \neg \operatorname{Prv}[A]$라 하자. $\Gamma \cup \{\operatorname{Prv}[\bot]\}$은 $\operatorname{Prv}[A]$와 $\neg \operatorname{Prv}[A]$를 도출하므로 도출 (7)(iv)의 둘째 문장에 의해 $\bot$을 도출하고, 그 첫 문장에 의해 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이다. 이것은 (1)과 어긋난다.

**(3)** $\Gamma' \vdash \bot$이면 도출 (7)(iv)의 첫 문장에 의해 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이어서 (1)과 어긋나므로 $\Gamma'$은 무모순이다. 도출 (2)에 의해 $\Gamma' \vdash \operatorname{Prv}[\bot]$이다. (2)에서 보인 함의와 도출 (3), (7)(iii)에 의해 모든 $L_A$-문장 $A$에서 $\Gamma' \vdash \operatorname{Prv}[A]$이므로 $\Gamma'$에서 (P1)이 성립한다. (P2)와 (P3)의 문장은 $\Gamma$에서 도출되므로 도출 (3)에 의해 $\Gamma'$에서도 도출된다.

**(4)** $\Gamma \nvdash \bot$이므로 도출가능성 조건의 (3)에 의해 $\mathfrak{N} \not\models \operatorname{Prv}[\bot]$이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(ii)에 의해 $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$이다. 도출되지 않는다는 것은 (1)이다.
:::

:::remark[페아노 산술에 대해 말하지 않은 것]
널리 알려진 "페아노 산술은 자신의 무모순성을 증명하지 못한다"는 문장은 이 항목의 정리가 아니다. 이 정리에서 그 문장을 얻으려면 페아노 산술의 표준적인 증명가능성 논리식이 (P2)와 (P3)을 만족한다는 것을 증명해야 하는데, 이 사이트는 그것을 증명하지 않고 받아들이는 사실로 두지도 않는다. Open Logic Project 의 책도 페아노 산술이 세 조건을 만족한다는 것을 증명 없이 믿어 달라고 적고 이 정리를 페아노 산술에 쓴다.
:::

## 예시와 반례

:::example[조건은 만족하지만 무모순성을 말하지 않는 논리식]
[[derivability-conditions|도출가능성 조건]]의 (5)의 $\operatorname{Prv} = (x_1 \doteq x_1)$은 모든 $\Gamma$에서 조건을 만족합니다. $\Gamma$가 무모순이고 $\mathsf{Q} \subseteq \Gamma$이면 (1)에 의해 $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$인데, 이것은 $\neg\, \underline{3} \doteq \underline{3}$이 도출되지 않는다는 당연한 말입니다. 이 문장은 $\mathfrak{N}$에서 거짓이고, $\Gamma$가 무모순이라는 것을 말하지도 않습니다. (1)을 "무모순성을 도출하지 못한다"로 읽으려면 (4)처럼 $\operatorname{Prv}$가 정말로 $\Gamma$에서의 도출을 말한다는 것을 따로 알아야 합니다.
:::

:::counterexample[자기가 모순이라고 말하는 무모순인 집합]
(1)은 $\neg \operatorname{Prv}[\bot]$이 도출되지 않는다고만 말하고, $\operatorname{Prv}[\bot]$이 도출되지 않는다고는 말하지 않습니다. (3)의 $\Gamma'$은 무모순이고 같은 $\operatorname{Prv}$가 $\Gamma'$에서 조건을 만족하는데도 $\Gamma' \vdash \operatorname{Prv}[\bot]$입니다. 정리의 가정을 모두 만족하면서 $\operatorname{Prv}[\bot]$을 도출하는 예이므로, 가정만으로는 "$\Gamma$는 $\operatorname{Prv}[\bot]$도 도출하지 않는다"를 얻을 수 없습니다. $\operatorname{Prv}$가 $\Gamma$에서의 도출을 말하는 논리식이라 해도, 그 $\operatorname{Prv}$는 $\Gamma'$에서의 도출을 말하도록 만든 것이 아니라는 점에 주의합니다.
:::

## 역사와 맥락

괴델은 1931년 논문의 끝에서 이 정리의 증명을 개략으로만 적고 자세한 것은 뒤의 논문에 쓰겠다고 했지만 쓰지 않았다고 Open Logic Project 의 책은 적습니다. 스탠퍼드 철학 백과사전에 따르면 자세한 증명이 처음 실린 곳은 힐베르트와 베르나이스의 1939년 책이고, 지금 쓰는 간결한 조건의 목록은 뢰브의 1955년 논문에 나옵니다.

## 확인 질문

:::check[(1)에서 $\Gamma$가 결정가능하다는 가정이 필요한가?]
필요하지 않습니다. 증명은 뢰브의 정리만 쓰고, 뢰브의 정리는 $\mathsf{Q} \subseteq \Gamma$와 세 조건만 씁니다. 결정가능하다는 가정은 (4)처럼 $\operatorname{Prv}$를 증명 관계 $W_\Gamma$에서 만들어 "$\Gamma$에서 도출된다"를 뜻하게 할 때 쓰입니다.
:::

:::check[⊥ 대신 0 = 1 을 말하는 문장으로 무모순성을 적으면 어떻게 되는가?]
$F = (\dot{0} \doteq \dot{s}\, \dot{0})$이라 합시다. (2)에 $A = F$를 넣으면 $\Gamma \nvdash \neg \operatorname{Prv}[F]$입니다. 더 나아가 두 문장은 $\Gamma$에서 동치입니다. $\dot{0} = \underline{0}$이고 $\dot{s}\, \dot{0} = \underline{1}$이므로 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해 $\Gamma \vdash \neg F$이고, 그래서 $\Gamma \vdash F \leftrightarrow \bot$입니다. [[derivability-conditions|도출가능성 조건]]의 (4)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[F] \leftrightarrow \operatorname{Prv}[\bot]$입니다.
:::

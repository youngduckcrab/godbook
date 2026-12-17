---
title: 처치의 정리
title_en: Church's Theorem
aliases: [1차 논리의 결정 불가능성, 결정 문제는 풀리지 않는다, 타당한 문장 전체는 결정가능하지 않다, Church's theorem, undecidability of first-order logic, Entscheidungsproblem]
kind: theorem
field: logic-foundations
msc: ["03B25", "03D35", "03B10"]
level: undergrad
summary: "산술의 언어 L_A 에서 아무 가정 없이 도출되는 L_A-문장의 괴델 수 전체는 계산 가능 열거 집합이지만 결정가능 집합이 아니다. 빈 집합과 𝖰 의 합집합은 𝖰 이고 무모순이므로, 𝖰 와 함께 무모순인 집합의 정리 전체가 결정가능하지 않다는 정리를 빈 집합에 쓰면 된다. 완전성 정리에 의해 타당한 L_A-문장의 괴델 수 전체도, 만족가능한 L_A-문장의 괴델 수 전체도 결정가능 집합이 아니다."
requires: [theories-consistent-with-q-are-undecidable, complete-axiomatizable-theory-is-decidable, axiomatizable-theory, robinson-arithmetic, derivability-first-order, completeness-theorem, soundness-of-first-order-natural-deduction, validity-and-entailment-first-order, numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, decidable-set-and-relation, decidable-iff-set-and-complement-ce, computably-enumerable-set, partial-recursive-function, structure-for-a-language, satisfaction-depends-on-free-variables, q-is-undecidable]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Theories Consistent with Q are Undecidable 절, Corollary 와 증명, content/incompleteness/theories-computability/consis-with-q.tex:49–60"
    checked: original
    note: "출처의 Corollary(51–55행)는 산술의 언어의 1차 논리, 곧 1차 논리에서 증명되는 문장의 집합이 결정가능하지 않다는 것으로 (2)와 같은 내용이다. 증명(57–60행)은 1차 논리가 공집합의 귀결 전체이고 공집합은 Q 와 함께 무모순이라는 것으로, 이 항목의 (2)의 증명과 같은 길이다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Undecidability 절, Corollary 와 증명, content/incompleteness/representability-in-q/undecidability.tex:64–72"
    checked: original
    note: "출처의 Corollary 는 1차 논리가 결정가능하지 않다는 것이고, 증명은 Q ⊢ A 와 ⊢ T → A(T 는 Q 의 공리의 논리곱)가 같다는 것으로 Q 의 판정을 1차 논리의 판정으로 바꾼다. 확인 질문 '𝖰 ⊢ A 의 판정을 1차 논리의 정리 판정으로 바꿀 수 있는가?'가 이 길이다."
  - ref: open-logic-project-text
    loc: "Undecidability 장, The Decision Problem is Unsolvable 절, Theorem thm:decision-prob 과 Corollary cor:undecidable-sat 과 Theorem thm:valid-ce, content/turing-machines/undecidability/unsolvability-decision-problem.tex:10–89"
    checked: original
    note: "Theorem(12–18행)은 1차 문장이 타당한지를 판정하는 튜링 기계가 없다는 것이고, Corollary(39–41행)는 만족가능한지를 판정할 수 없다는 것이며, Theorem(70–77행)은 타당성이 semi-decidable 이라는 것이다. (4)와 (1)과 같은 내용이다. 출처의 증명은 튜링 기계의 정지 문제를 1차 문장으로 옮기는 길이다. 이 항목은 언어를 L_A 로 두고 𝖰 의 길로 증명한다."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Theories in which Q is Interpretable are Undecidable 절, Corollary, content/incompleteness/theories-computability/interpretability.tex:47–56"
    checked: original
    note: "Corollary(48–51행)는 두 자리 관계 기호가 있는 모든 언어의 1차 논리가 결정가능하지 않다는 것이고, 출처는 이것을 ZFC 의 언어로 Q 를 해석해서 얻는다고 설명한다. 이 항목은 L_A 의 경우만 진술한다."
  - ref: open-logic-project-text
    loc: "Biographies 장, Alonzo Church 절, content/history/biographies/alonzo-church.tex:33–36"
    checked: original
    note: "'Church's Theorem' 이라는 이름의 근거이다. 출처는 그것을 1차 논리식의 타당성의 결정 문제가 풀리지 않는다는 것이라고 적는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(분리 불가능성에 𝖰 의 무모순이 쓰이지 않음, 분리 집합 C 의 두 조건을 따라감)"
updated: 2026-12-17
---

:::statement
정리 전체 $\operatorname{Thm}(\Gamma)$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며, 타당과 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 산술의 언어이고, $\vdash$는 $\vdash_{L_A}$이다.

$\Gamma = \emptyset$이면 $\Theta_\emptyset = \{\ulcorner A \urcorner : A \in \mathrm{Sent}_{L_A},\ \vdash A\}$이다. 다음이 성립한다.

1. (계산 가능 열거) $\Theta_\emptyset$은 계산 가능 열거 집합이다.
2. (결정가능하지 않다) $\Theta_\emptyset$은 결정가능 집합이 아니다.
3. (여집합) $L_A$-문장 $A$ 가운데 $\vdash A$가 아닌 것의 괴델 수 전체는 계산 가능 열거 집합이 아니다.
4. (타당과 만족가능)
   - (i) $\Theta_\emptyset$은 타당한 $L_A$-문장의 괴델 수 전체와 같다. 따라서 타당한 $L_A$-문장의 괴델 수 전체는 결정가능 집합이 아니다.
   - (ii) 만족가능한 $L_A$-문장의 괴델 수 전체는 결정가능 집합이 아니다.
:::

:::english
Let $\Theta_\emptyset$ be the set of all $\ulcorner A \urcorner$ with $A \in \mathrm{Sent}_{L_A}$ and $\vdash A$.

1. $\Theta_\emptyset$ is computably enumerable.
2. $\Theta_\emptyset$ is not decidable.
3. The set of Gödel numbers of $L_A$-sentences $A$ with $\nvdash A$ is not computably enumerable.
4. $\Theta_\emptyset$ is the set of Gödel numbers of valid $L_A$-sentences, so validity is undecidable; the set of Gödel numbers of satisfiable $L_A$-sentences is not decidable either.
:::

:::idea
아무 가정 없이 도출되는 문장, 곧 모든 구조에서 참인 문장을 기계적으로 가려낼 수 있느냐는 물음이 결정 문제입니다. 답은 "없다"입니다. [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]는 $\Gamma$가 $\mathsf{Q}$를 품지 않아도 되었으므로, 아무것도 없는 $\Gamma = \emptyset$에 쓸 수 있습니다. $\emptyset \cup \mathsf{Q} = \mathsf{Q}$는 무모순이기 때문입니다. 다르게 보면, $\mathsf{Q} \vdash A$인지는 $\vdash (E_{\mathsf{Q}} \to A)$인지와 같으므로 1차 논리의 정리를 판정할 수 있다면 $\mathsf{Q}$의 정리도 판정할 수 있어야 합니다. 정리 전체는 결정가능하지 않지만 도출을 증인으로 하는 계산 가능 열거 집합입니다. 증인을 찾으면 "도출된다"는 답이 나오지만, 도출되지 않는 문장에서는 그런 증인이 없습니다.
:::

:::proof
**(1)** [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 $\emptyset$은 결정가능하고, 같은 항목의 (5)에 의해 $\Theta_\emptyset$은 계산 가능 열거 집합이다.

**(2)** $\emptyset \cup \mathsf{Q} = \mathsf{Q}$이고, [[robinson-arithmetic|로빈슨 산술]]의 (4)에 의해 $\mathsf{Q}$는 무모순이다. [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)를 $\Gamma = \emptyset$에 쓰면 $\Theta_\emptyset$은 결정가능 집합이 아니다.

**(3)** $\vdash A$가 아닌 $L_A$-문장 $A$의 괴델 수 전체를 $N$이라 하자. [[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)에 의해 괴델 수 매기기는 단사이고 $\Theta_\emptyset \subseteq \ulcorner \mathrm{Sent}_{L_A} \urcorner$이므로
$$
\begin{aligned}
&\mathbb{Z}_{\ge 0} - \Theta_\emptyset \\
&= (\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner) \cup N
\end{aligned}
$$
이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (7)에 의해 $\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner$은 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이다. $N$이 계산 가능 열거 집합이라면 같은 항목의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \Theta_\emptyset$도 계산 가능 열거 집합이고, (1)과 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\Theta_\emptyset$은 결정가능 집합이 되어 (2)와 어긋난다.

**(4)** (i) [[completeness-theorem|완전성 정리]]의 (3)(iii)을 $L = L_A$에 쓰면, $L_A$-문장 $A$에서 $\vdash A$인 것은 정확히 $A$가 타당할 때이다. 괴델 수 매기기가 단사이므로 두 집합은 같고, (2)에 의해 결정가능 집합이 아니다.

(ii) 만족가능한 $L_A$-문장의 괴델 수 전체를 $P$라 하자. $L_A$-문장 $A$에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)(iii)을 $\Gamma = \emptyset$에 쓰면 $\vdash A$인 것은 정확히 $\{\neg A\}$가 모순인 집합일 때이고, 완전성 정리의 (3)(ii)에 의해 이것은 정확히 $\{\neg A\}$, 곧 $\neg A$가 만족가능하지 않을 때이다. [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $\ulcorner \neg A \urcorner = \operatorname{conc}(7, \ulcorner A \urcorner)$이고 $\neg A$도 $L_A$-문장이므로
$$
\begin{aligned}
\Theta_\emptyset = \{a :\ &a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner, \\
&\operatorname{conc}(7, a) \notin P\}
\end{aligned}
$$
이다. $P$가 결정가능 집합이라면, $a$에서의 값이 $\operatorname{conc}(7, a)$인 $1$자리 함수는 같은 (1)에 의해 원시 재귀 함수이고 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 정의에 의해 재귀 함수이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7), (3)에 의해 $\operatorname{conc}(7, a) \in P$인 $a$ 전체는 결정가능 집합이고, 같은 항목의 (1), (2), (7)에 의해 그 여집합과 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$의 교집합인 $\Theta_\emptyset$도 결정가능 집합이 되어 (2)와 어긋난다.
:::

:::example[𝖰 의 공리 하나를 결론으로 하는 조건문]
$E_{\mathsf{Q}}$를 [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 것으로 두자. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\mathsf{Q} \vdash \mathsf{Q}_3$이므로, 그 항목의 (1)에 의해 $\vdash (E_{\mathsf{Q}} \to \mathsf{Q}_3)$이고 $\ulcorner (E_{\mathsf{Q}} \to \mathsf{Q}_3) \urcorner \in \Theta_\emptyset$이다. (4)(i)에 의해 $(E_{\mathsf{Q}} \to \mathsf{Q}_3)$은 타당하다. 모든 $L_A$-구조에서 $\mathsf{Q}$의 공리가 모두 참이면 $\mathsf{Q}_3$도 참이라는 뜻이다.
:::

:::counterexample[𝖰₃ 은 타당하지 않다]
$\Theta_\emptyset$과 $\Theta_{\mathsf{Q}}$는 같지 않다. 정의역이 $\{0, 1\}$이고 $\dot{0}$의 값이 $0$, $\dot{s}$, $\dot{+}$, $\dot{\times}$의 값이 늘 $0$인 함수, $\dot{<}$의 값이 공집합인 $L_A$-구조 $\mathfrak{M}$을 생각하자. $\mathsf{Q}_3 = \forall x\, (x \doteq \dot{0} \lor \exists y\, x \doteq \dot{s}\, y)$에서 $x$의 값이 $1$이면 $1 \ne 0$이고 $\dot{s}$의 값은 늘 $0$이므로 $\mathfrak{M} \not\models \mathsf{Q}_3$이다([[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]). 그래서 $\mathsf{Q}_3$은 타당하지 않고, [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (3)에 의해 $\vdash \mathsf{Q}_3$이 아니다. $\ulcorner \mathsf{Q}_3 \urcorner$은 $\Theta_{\mathsf{Q}}$에 들지만 $\Theta_\emptyset$에 들지 않는다. (2)는 $\mathsf{Q}$를 공리로 두지 않는 집합에 대한 것이고, 위 예시처럼 $\mathsf{Q}$의 공리는 조건문의 앞부분으로 들어간다.
:::

:::check[𝖰 ⊢ A 의 판정을 1차 논리의 정리 판정으로 바꿀 수 있는가?]
바꿀 수 있다. [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (1)에 의해 $L_A$-문장 $A$에서 $\mathsf{Q} \vdash A$인 것은 정확히 $\ulcorner (E_{\mathsf{Q}} \to A) \urcorner \in \Theta_\emptyset$일 때이다. 그래서 $\Theta_\emptyset$이 결정가능 집합이었다면, 그 항목의 (2)의 증명에서 $C$를 결정가능 집합으로 만든 것과 같이 $\Theta_{\mathsf{Q}}$도 결정가능 집합이 되었을 것이다. 이것은 [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (2)와 어긋나므로, (2)의 다른 증명이 된다.
:::

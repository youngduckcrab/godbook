---
title: 𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다
title_en: Theorems and Refutable Sentences of Q Are Computably Inseparable
aliases: [𝖰 의 계산 불가능 분리, 결정가능한 분리, 결정가능 집합으로 분리되지 않는다, computable inseparability of Q, computably inseparable]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D35", "03D25"]
level: undergrad
summary: "로빈슨 산술 𝖰 에서 도출되는 L_A-문장의 괴델 수 전체 Θ_𝖰 와 부정이 도출되는 L_A-문장의 괴델 수 전체 Θ^¬_𝖰 는 서로소이지만, Θ_𝖰 를 품고 Θ^¬_𝖰 와 만나지 않는 결정가능 집합은 없다. 그런 집합 C 가 있다면, 괴델 수 e 인 논리식의 x₁ 에 숫자항 y 를 넣은 문장의 괴델 수가 C 에 드는지를 묻는 관계가 보편 재귀 관계가 되기 때문이다. 𝖰 를 품는 모든 문장 집합에 대해서도 같다."
requires: [no-universal-recursive-relation, consistent-extensions-of-q-are-undecidable, complete-axiomatizable-theory-is-decidable, axiomatizable-theory, recursive-functions-are-representable-in-q, representable-function-and-relation, robinson-arithmetic, numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, derivability-first-order, decidable-set-and-relation, partial-recursive-function, primitive-recursive-function, basic-primitive-recursive-functions, free-variables-and-sentences, structure-for-a-language, nonstandard-model-of-arithmetic, basic-facts-provable-in-q, codes-of-terms-and-formulas-are-primitive-recursive, q-is-undecidable]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Sentences Provable and Refutable in Q are Computably Inseparable 절, 정의와 Lemma 와 증명, content/incompleteness/theories-computability/inseparability.tex:11–46"
    checked: original
    note: "출처는 15–17행에서 Q̄ 를 부정이 Q 에서 증명되는 문장 전체로 정의하고(이 항목의 Θ^¬_𝖰), 17–19행에서 서로소인 두 집합 A, B 가 computably inseparable 이라는 것을 A ⊆ C 이고 B ⊆ C 의 여집합인 계산 가능한 집합 C 가 없다는 것으로 정의한다. 이 항목의 '결정가능 집합으로 분리되지 않는다'와 같은 뜻이다. 출처의 Lemma(21–23행)는 (2)와 같은 내용이고, 증명(25–46행)은 R(x, y) 를 'x 가 논리식 D(u) 의 부호이고 D(ȳ) 가 C 에 든다'로 두어 보편 계산 가능 관계를 만든다. 이 항목의 관계 R_C 는 'x 가 논리식의 부호이다'라는 조건을 두지 않는다. 출처는 36, 41행에서 관계 S 에 숫자항을 넣어 'S(\\num n)' 이라 쓰는데, 이것은 S(n) 이다. 45행의 '#(!D_S(\\num u))' 는 표현하는 논리식 D_S(u) 자체의 부호여야 한다. 출처의 이 절에서 Q 는 여덟 공리에서 도출되는 문장 전체인 이론을 가리킨다(같은 장 introduction.tex:35–37)."
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, Rosser's Theorem 절, 연습문제, content/incompleteness/incompleteness-provability/rosser-thm.tex:124–134"
    checked: original
    note: "이 연습문제는 Q 의 무모순이고 공리화 가능한 확장 T 에서 증명되는 문장의 괴델 수 전체와 반박되는 문장의 괴델 수 전체가 computably inseparable 이라는 것을 증명하라고 한다. (3)과 같은 내용이다. (3)은 무모순과 공리화 가능을 가정하지 않는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(분리 불가능성에 𝖰 의 무모순이 쓰이지 않음, 분리 집합 C 의 두 조건을 따라감)"
updated: 2026-12-17
---

:::statement
정리 전체 $\operatorname{Thm}(\Gamma)$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma = \{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 괴델 수 $\ulcorner s \urcorner$와 기호의 부호 $\operatorname{sc}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이며, $\operatorname{num}$, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이다. 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. 결정가능 집합과 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 보편 재귀 관계와 $R_e$는 [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, $\vdash$는 $\vdash_{L_A}$이다. 아래에서 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이다.

**부정이 도출되는 문장.** $L_A$-문장 $A$ 가운데 $\Gamma \vdash \neg A$인 것의 괴델 수 전체를
$$
\begin{aligned}
\Theta^{\neg}_\Gamma = \{\ulcorner A \urcorner :\ &A \in \mathrm{Sent}_{L_A}, \\
&\Gamma \vdash \neg A\}
\end{aligned}
$$
로 쓴다.

**결정가능 집합으로 분리되지 않는다.** $X, Y \subseteq \mathbb{Z}_{\ge 0}$이라 하자. 결정가능 집합 $C$가 $X \subseteq C$이고 $C \cap Y = \emptyset$이면 $C$를 $X$와 $Y$의 **결정가능한 분리**라 한다. 결정가능한 분리가 없을 때 $X$와 $Y$는 **결정가능 집합으로 분리되지 않는다**(computably inseparable)고 한다.

다음이 성립한다.

1. (서로소) $\Gamma$가 무모순이면 $\Theta_\Gamma \cap \Theta^{\neg}_\Gamma = \emptyset$이다. 특히 $\Theta_{\mathsf{Q}} \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이다.
2. ($\mathsf{Q}$의 경우) $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$는 결정가능 집합으로 분리되지 않는다. 곧 $\Theta_{\mathsf{Q}} \subseteq C$인 결정가능 집합 $C$는 모두 $\Theta^{\neg}_{\mathsf{Q}}$의 원소를 품는다. 더 자세히, $C$가 결정가능 집합일 때 $\operatorname{Sb}(e, 12, \operatorname{num}(y)) \in C$인 $\langle e, y \rangle$ 전체인 $2$자리 관계를 $R_C$로 쓰면($12 = \operatorname{sc}(x_1)$) $R_C$는 재귀 관계이고, $C$가 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$의 결정가능한 분리라면 $R_C$는 보편 재귀 관계일 것이다.
3. ($\mathsf{Q}$를 품는 집합) $\mathsf{Q} \subseteq \Gamma$이면 $\Theta_{\mathsf{Q}} \subseteq \Theta_\Gamma$, $\Theta^{\neg}_{\mathsf{Q}} \subseteq \Theta^{\neg}_\Gamma$이고, $\Theta_\Gamma$와 $\Theta^{\neg}_\Gamma$는 결정가능 집합으로 분리되지 않는다.
:::

:::english
For $\Gamma \subseteq \mathrm{Sent}_{L_A}$ let $\Theta^{\neg}_\Gamma$ be the set of all $\ulcorner A \urcorner$ with $A \in \mathrm{Sent}_{L_A}$ and $\Gamma \vdash \neg A$. A decidable set $C$ with $X \subseteq C$ and $C \cap Y = \emptyset$ is a decidable separation of $X$ and $Y$; if there is none, $X$ and $Y$ are computably inseparable.

1. If $\Gamma$ is consistent, $\Theta_\Gamma \cap \Theta^{\neg}_\Gamma = \emptyset$.
2. $\Theta_{\mathsf{Q}}$ and $\Theta^{\neg}_{\mathsf{Q}}$ are computably inseparable: for a decidable $C$, the relation $R_C$ of all $\langle e, y \rangle$ with $\operatorname{Sb}(e, 12, \operatorname{num}(y)) \in C$ is recursive, and it would be universal if $C$ separated the two sets.
3. If $\mathsf{Q} \subseteq \Gamma$, then $\Theta_\Gamma$ and $\Theta^{\neg}_\Gamma$ are computably inseparable.
:::

:::idea
$\Theta_{\mathsf{Q}}$를 품고 $\Theta^{\neg}_{\mathsf{Q}}$와 만나지 않는 결정가능 집합 $C$가 있다고 해 봅시다. $C$는 $\mathsf{Q}$가 도출하는 문장은 모두 받아들이고, $\mathsf{Q}$가 부정을 도출하는 문장은 모두 거절하며, 그 밖의 문장은 아무렇게나 판정합니다. 결정가능 집합 $S$를 표현하는 논리식 $B$에서는 모든 $B(\underline{n})$이 앞의 두 경우 가운데 하나에 들기 때문에, $C$는 $B(\underline{n})$을 정확히 $n \in S$일 때 받아들입니다. 그래서 $C$로 만든 관계 $R_C$의 $\ulcorner B \urcorner$번째 줄은 $S$이고, $R_C$는 보편 재귀 관계가 됩니다. [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 논법에서 $\Theta_\Gamma$ 자리에 $C$를 둔 것이고, $\mathsf{Q}$가 무모순이라는 것은 쓰이지 않습니다. $\Theta_{\mathsf{Q}}$가 결정가능했다면 $\Theta_{\mathsf{Q}}$ 자신이 결정가능한 분리였을 것이므로, (2)는 [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (2)보다 강한 진술입니다.
:::

:::proof
**(1)** $\Gamma$가 무모순이고 $a \in \Theta_\Gamma \cap \Theta^{\neg}_\Gamma$라 하자. 괴델 수 매기기는 단사이므로([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)) $a = \ulcorner A \urcorner$인 $L_A$-문장 $A$가 하나 있고, $\Gamma \vdash A$이며 $\Gamma \vdash \neg A$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)(i)에 의해 $\Gamma$는 모순인 집합이고, 이것은 가정과 어긋난다. [[robinson-arithmetic|로빈슨 산술]]의 (1), (4)에 의해 $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A}$이고 $\mathsf{Q}$는 무모순이므로 $\Theta_{\mathsf{Q}} \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이다.

**(2)** $C$가 결정가능 집합이라 하자. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 $C$는 $1$자리 재귀 관계이다. [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)의 증명에서처럼, $\langle e, y \rangle$에서의 값이 $\operatorname{Sb}(e, 12, \operatorname{num}(y))$인 $2$자리 함수는 원시 재귀 함수이다($\operatorname{Proj}^2_1$, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)의 $\operatorname{Const}^2_{12}$, $\operatorname{num}$과 $\operatorname{Proj}^2_2$의 합성을 $\operatorname{Sb}$에 합성한 것이고, [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (2), (4)와 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해). 이 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 정의에 의해 재귀 함수이므로, 재귀 관계와 결정가능 집합의 (1), (3)에 의해 $R_C$는 $2$자리 재귀 관계이다.

이제 $C$가 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$의 결정가능한 분리라 하자. $S$가 결정가능 집합이면 재귀 관계와 결정가능 집합의 (7)에 의해 $S$는 $1$자리 재귀 관계이고, [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $S$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $B$가 있다. [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (1)(i)에 의해 $\operatorname{FV}(B) \subseteq \{x_1\}$이고 $B(\underline{n})$은 $L_A$-문장이며, 기호열의 괴델 수의 (1)(ii)와 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (2), (4)에 의해
$$
\operatorname{Sb}(\ulcorner B \urcorner, 12, \operatorname{num}(n)) = \ulcorner B(\underline{n}) \urcorner
$$
이다. 그래서 $R_C(\ulcorner B \urcorner, n)$인 것은 정확히 $\ulcorner B(\underline{n}) \urcorner \in C$일 때이다.

$S(n)$이면 재귀 함수는 𝖰 에서 표현가능하다의 (3)(ii)를 $\Gamma = \mathsf{Q}$에 써서 $\mathsf{Q} \vdash B(\underline{n})$이므로 $\ulcorner B(\underline{n}) \urcorner \in \Theta_{\mathsf{Q}} \subseteq C$이다. $S(n)$이 아니면 같은 (3)(ii)에 의해 $\mathsf{Q} \vdash \neg B(\underline{n})$이므로 $\ulcorner B(\underline{n}) \urcorner \in \Theta^{\neg}_{\mathsf{Q}}$이고, $C \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이므로 $\ulcorner B(\underline{n}) \urcorner \notin C$이다. 따라서 $S = (R_C)_{\ulcorner B \urcorner}$이다. 모든 결정가능 집합이 $R_C$의 줄이므로 $R_C$는 보편 재귀 관계이고, 이것은 [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 (2)와 어긋난다. 그래서 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$의 결정가능한 분리는 없다.

**(3)** $\mathsf{Q} \subseteq \Gamma$이면 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (1)에 의해 $\operatorname{Thm}(\mathsf{Q}) \subseteq \operatorname{Thm}(\Gamma)$이므로 $\Theta_{\mathsf{Q}} \subseteq \Theta_\Gamma$이다. $\mathsf{Q} \vdash \neg A$이면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)에 의해 $\Gamma \vdash \neg A$이므로 $\Theta^{\neg}_{\mathsf{Q}} \subseteq \Theta^{\neg}_\Gamma$이다. $C$가 $\Theta_\Gamma$와 $\Theta^{\neg}_\Gamma$의 결정가능한 분리라면 $\Theta_{\mathsf{Q}} \subseteq \Theta_\Gamma \subseteq C$이고 $C \cap \Theta^{\neg}_{\mathsf{Q}} \subseteq C \cap \Theta^{\neg}_\Gamma = \emptyset$이므로 $C$는 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$의 결정가능한 분리이다. 이것은 (2)와 어긋난다.
:::

:::example[문장 전체의 괴델 수의 집합]
$C = \ulcorner \mathrm{Sent}_{L_A} \urcorner$은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 원시 재귀이므로 결정가능 집합이고, $\Theta_{\mathsf{Q}} \subseteq C$이다. (2)대로 $C$는 $\Theta^{\neg}_{\mathsf{Q}}$의 원소를 품는다. 예를 들어 $A = \underline{0} \doteq \underline{1}$은 $L_A$-문장이고, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{0} \doteq \underline{1}$이므로 $\ulcorner A \urcorner \in C \cap \Theta^{\neg}_{\mathsf{Q}}$이다. 이 $C$는 $\mathsf{Q}$가 부정을 도출하는 문장까지 모두 받아들이므로 분리가 되지 못한다.
:::

:::counterexample[𝖰 의 공리와 그 부정은 분리된다]
$X = \{\ulcorner \mathsf{Q}_1 \urcorner, \dots, \ulcorner \mathsf{Q}_8 \urcorner\}$, $Y = \{\ulcorner \neg \mathsf{Q}_1 \urcorner, \dots, \ulcorner \neg \mathsf{Q}_8 \urcorner\}$로 두면 $X \subseteq \Theta_{\mathsf{Q}}$, $Y \subseteq \Theta^{\neg}_{\mathsf{Q}}$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\mathsf{Q} \vdash \mathsf{Q}_k$이고 $\{\neg \mathsf{Q}_k\} \vdash \neg \mathsf{Q}_k$이므로, 같은 항목의 (7)(iv)의 둘째 문장에 의해 $\mathsf{Q} \cup \{\neg \mathsf{Q}_k\} \vdash \bot$이고, (7)(iv)의 첫째 문장에 의해 $\mathsf{Q} \vdash \neg\neg \mathsf{Q}_k$이기 때문이다. $C = X$는 $\ulcorner \mathsf{Q} \urcorner$이고 $\mathsf{Q}$는 원소가 여덟 개인 유한집합이므로, [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 원시 재귀이고 결정가능 집합이고, (1)에 의해 $X \cap Y \subseteq \Theta_{\mathsf{Q}} \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이므로 $C \cap Y = \emptyset$이다. 그래서 $X$와 $Y$는 결정가능 집합으로 분리된다. (2)가 말하는 것은 정리 전체 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$ 전체에 대한 것이고, 그 일부분에 대해서는 성립하지 않을 수 있다.
:::

:::check[Θ_𝖰 와 Θ^¬_𝖰 가 결정가능 집합으로 분리되지 않는다는 것에서 Θ_𝖰 가 결정가능하지 않다는 것이 나오는가?]
나온다. $\Theta_{\mathsf{Q}}$가 결정가능 집합이라면 $C = \Theta_{\mathsf{Q}}$는 $\Theta_{\mathsf{Q}} \subseteq C$이고 (1)에 의해 $C \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이므로 결정가능한 분리가 되어 (2)와 어긋난다. 이 길은 [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (2)를 다시 얻는다.
:::

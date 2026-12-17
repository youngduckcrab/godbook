---
title: 𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다
title_en: Consistent Extensions of Q Are Undecidable
aliases: [𝖰 의 무모순 확장은 결정 불가능하다, 𝖰 를 품는 집합의 결정 불가능성, 𝔑 에서 참인 문장 전체는 결정가능하지 않다, consistent extensions of Q are undecidable, true arithmetic is undecidable]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D35", "03B25"]
level: undergrad
summary: 산술의 언어의 문장의 집합 Γ 가 로빈슨 산술 𝖰 를 품고 무모순이면, Γ 의 정리 전체의 괴델 수의 집합은 결정가능 집합이 아니다. 결정가능하다면, 괴델 수 e 인 논리식의 x₁ 에 숫자항 y 를 넣은 문장이 정리인지를 묻는 관계가 보편 재귀 관계가 되기 때문이다. 𝔑 에서 참인 문장 전체도 결정가능하지 않다.
requires: [no-universal-recursive-relation, complete-axiomatizable-theory-is-decidable, axiomatizable-theory, recursive-functions-are-representable-in-q, representable-function-and-relation, robinson-arithmetic, numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, derivability-first-order, decidable-set-and-relation, partial-recursive-function, primitive-recursive-function, satisfaction-depends-on-free-variables, nonstandard-model-of-arithmetic, bounded-quantifier-and-sigma1-formulas, free-variables-and-sentences, structure-for-a-language, basic-facts-provable-in-q, basic-primitive-recursive-functions, codes-of-terms-and-formulas-are-primitive-recursive]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Consistent Extensions of Q are Undecidable 절, Theorem 과 Corollary, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:40–81"
    checked: original
    note: "출처의 Theorem(40–43행)은 Q 를 품는 무모순인 이론은 결정가능하지 않다는 것이고, 증명(46–73행)은 R(x, y) 를 'x 가 논리식 D(u) 의 부호이고 T 가 D(ȳ) 를 증명한다'로 두어 보편 계산 가능 관계를 만든다. 이 항목의 관계 Ins_Γ 는 'x 가 논리식의 부호이다'라는 조건을 두지 않는다. 보편성에는 표현 논리식의 괴델 수에서의 값만 쓰이기 때문이다. 출처는 60, 65행에서 관계 S 에 숫자항을 넣어 'S(\\num n)' 이라 쓰는데, 이것은 S(n) 이다. Corollary(75–81행)는 𝔑 에서 참인 문장 전체(true arithmetic)가 결정가능하지 않다는 것이고 증명이 없다. 이 항목의 (3)이 그것을 증명한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(참인 산술의 따름정리에 증명이 없다는 출처 주장을 원문 대조, 모순인 Γ 의 경우)"
updated: 2026-12-17
---

:::statement
정리 전체 $\operatorname{Thm}(\Gamma)$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이다. 괴델 수 $\ulcorner s \urcorner$와 기호의 부호 $\operatorname{sc}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{num}$, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이다. 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이고, 숫자항을 넣기 $B(\underline{n})$과 $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. 결정가능 집합과 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 보편 재귀 관계와 $R_e$는 [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 것이다. $\mathfrak{N}$과 $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $\mathfrak{N} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\Theta_\Gamma = \{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. 아래에서 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고, $\vdash$는 $\vdash_{L_A}$이다. 또 $\operatorname{Sb}(e, 12, \operatorname{num}(y)) \in \Theta_\Gamma$인 $\langle e, y \rangle$ 전체인 $2$자리 관계를 $\operatorname{Ins}_\Gamma$로 쓴다. $12 = \operatorname{sc}(x_1)$이다.

1. (대입한 문장의 정리 여부) $\mathsf{Q} \subseteq \Gamma$이고 $\Gamma$가 무모순이라 하자. $L_A$-논리식 $B$가 $1$자리 관계 $S$를 $\mathsf{Q}$에서 표현하면, 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $S(n)$인 것은 정확히 $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$일 때이다. 따라서 모든 결정가능 집합 $S$에 대해 $S = (\operatorname{Ins}_\Gamma)_e$인 수 $e$가 있다.
2. (결정가능하지 않다) $\mathsf{Q} \subseteq \Gamma$이고 $\Gamma$가 무모순이면 $\Theta_\Gamma$는 결정가능 집합이 아니다. 같은 말로, $\mathsf{Q} \subseteq \Gamma$이고 $\Theta_\Gamma$가 결정가능 집합이면 $\Gamma$는 모순인 집합이다.
3. ($\mathfrak{N}$에서 참인 문장 전체) $\mathfrak{N} \models A$인 $L_A$-문장 $A$ 전체를 $\Gamma_{\mathfrak{N}}$으로 쓰면 $\operatorname{Thm}(\Gamma_{\mathfrak{N}}) = \Gamma_{\mathfrak{N}}$이고, $\{\ulcorner A \urcorner : A \in \Gamma_{\mathfrak{N}}\}$는 결정가능 집합이 아니다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Sent}_{L_A}$, $\Theta_\Gamma = \{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$, and let $\operatorname{Ins}_\Gamma(e, y)$ mean $\operatorname{Sb}(e, 12, \operatorname{num}(y)) \in \Theta_\Gamma$, where $12 = \operatorname{sc}(x_1)$.

1. If $\mathsf{Q} \subseteq \Gamma$, $\Gamma$ is consistent and $B$ represents the unary relation $S$ in $\mathsf{Q}$, then $S(n)$ iff $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$ for all $n$; hence every decidable set is of the form $(\operatorname{Ins}_\Gamma)_e$.
2. If $\mathsf{Q} \subseteq \Gamma$ and $\Gamma$ is consistent, then $\Theta_\Gamma$ is not decidable.
3. The set $\Gamma_{\mathfrak{N}}$ of $L_A$-sentences true in $\mathfrak{N}$ satisfies $\operatorname{Thm}(\Gamma_{\mathfrak{N}}) = \Gamma_{\mathfrak{N}}$, and its set of Gödel numbers is not decidable.
:::

:::idea
$\Theta_\Gamma$를 결정할 수 있다고 해 봅시다. 그러면 "괴델 수가 $e$인 논리식의 $x_1$에 숫자항 $\underline{y}$를 넣은 문장이 $\Gamma$의 정리인가"도 결정할 수 있습니다. 결정가능 집합 $S$는 $\mathsf{Q}$에서 표현되므로, 표현하는 논리식 $B$의 괴델 수 $e$에서 이 물음의 답은 정확히 "$y \in S$인가"입니다. $S$이면 $B(\underline{y})$가 도출되고, $S$가 아니면 $\neg B(\underline{y})$가 도출되어 무모순이므로 $B(\underline{y})$는 도출되지 않습니다. 그래서 이 관계는 모든 결정가능 집합을 한 줄씩 담는 보편 재귀 관계가 되는데, 그런 관계는 없습니다. 무모순이라는 가정은 "$\neg B(\underline{y})$가 도출되면 $B(\underline{y})$는 도출되지 않는다"에서만 쓰입니다.
:::

:::proof
**(1)** $S$를 표현하는 $B$는 $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식이고, $B(\underline{n}) = B(\underline{n}/x_1)$은 $L_A$-문장이다([[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 숫자항을 넣기와 (1)(i)). [[godel-numbering-of-strings|기호열의 괴델 수]]의 (1)(ii)에 의해 $\operatorname{sc}(x_1) = 12$이고, [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (2), (4)에 의해
$$
\operatorname{Sb}(\ulcorner B \urcorner, 12, \operatorname{num}(n)) = \ulcorner B(\underline{n}) \urcorner
$$
이다. 괴델 수 매기기는 단사이므로(기호열의 괴델 수의 (2)(i)) $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$인 것은 정확히 $B(\underline{n}) \in \operatorname{Thm}(\Gamma)$, 곧 $\Gamma \vdash B(\underline{n})$일 때이다.

$S(n)$이면 [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (3)(ii)에 의해 $\Gamma \vdash B(\underline{n})$이다. $S(n)$이 아니면 같은 (3)(ii)에 의해 $\Gamma \vdash \neg B(\underline{n})$이고, $\Gamma$가 무모순이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)(i)에 의해 $\Gamma \vdash B(\underline{n})$은 성립하지 않는다. 그래서 $S(n)$인 것은 정확히 $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$일 때이다.

$S$가 결정가능 집합이면 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 $S$는 $1$자리 재귀 관계이고, 재귀 함수는 𝖰 에서 표현가능하다의 (2)에 의해 $S$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $B$가 있다. $e = \ulcorner B \urcorner$에서 $S = (\operatorname{Ins}_\Gamma)_e$이다.

**(2)** $\Theta_\Gamma$가 결정가능 집합이라 하자. 재귀 관계와 결정가능 집합의 (7)에 의해 $\Theta_\Gamma$는 $1$자리 재귀 관계이다. $\operatorname{Sb}$, $\operatorname{num}$은 원시 재귀 함수이므로([[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (2), (4)) [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 정의에 의해 재귀 함수이고, $\langle e, y \rangle$에서의 값이 $\operatorname{Sb}(e, 12, \operatorname{num}(y))$인 $2$자리 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이다($\operatorname{Proj}^2_1$, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)의 $\operatorname{Const}^2_{12}$, $\operatorname{num}$과 $\operatorname{Proj}^2_2$의 합성을 $\operatorname{Sb}$에 합성한다). 재귀 관계와 결정가능 집합의 (1), (3)에 의해 $\operatorname{Ins}_\Gamma$는 $2$자리 재귀 관계이다. $\mathsf{Q} \subseteq \Gamma$이고 $\Gamma$가 무모순이면 (1)에 의해 $\operatorname{Ins}_\Gamma$는 보편 재귀 관계이고, 이것은 [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 (2)와 어긋난다. 그래서 $\Gamma$가 무모순이면 $\Theta_\Gamma$는 결정가능 집합이 아니다.

**(3)** $A \in \Gamma_{\mathfrak{N}}$이면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\Gamma_{\mathfrak{N}} \vdash A$이다. 거꾸로 $L_A$-문장 $A$에서 $\Gamma_{\mathfrak{N}} \vdash A$이면, $\mathfrak{N} \models \Gamma_{\mathfrak{N}}$이므로 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N} \models A$, 곧 $A \in \Gamma_{\mathfrak{N}}$이다. 그래서 $\operatorname{Thm}(\Gamma_{\mathfrak{N}}) = \Gamma_{\mathfrak{N}}$이다. 같은 항목의 (2)에 의해 $\mathsf{Q} \subseteq \Gamma_{\mathfrak{N}}$이고, (4)에 의해 $\Gamma_{\mathfrak{N}}$은 무모순이다. (2)에 의해 $\Theta_{\Gamma_{\mathfrak{N}}} = \{\ulcorner A \urcorner : A \in \Gamma_{\mathfrak{N}}\}$는 결정가능 집합이 아니다.
:::

:::example[0 하나로 된 집합을 표현하는 논리식]
$B = x_1 \doteq \dot{0}$은 $S = \{0\}$을 $\mathsf{Q}$에서 표현한다. $B(\underline{n}) = \underline{n} \doteq \dot{0}$이고, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)에 의해 $n = 0$이면 $\mathsf{Q} \vdash \underline{0} \doteq \dot{0}$, $n \ne 0$이면 $\mathsf{Q} \vdash \neg\, \underline{n} \doteq \dot{0}$이기 때문이다. 괴델 수는
$$
\begin{aligned}
\ulcorner B \urcorner &= 2^{2^{31} \cdot 25} \cdot 97, \\
\ulcorner B(\underline{0}) \urcorner &= 2^{2^{31} \cdot 97} \cdot 97
\end{aligned}
$$
이고, 이것이 $\operatorname{Sb}(\ulcorner B \urcorner, 12, \operatorname{num}(0))$이다. $\mathsf{Q} \subseteq \Gamma$인 무모순인 $\Gamma$에서 (1)에 의해 $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$인 것은 정확히 $n = 0$일 때이다.
:::

:::counterexample[⊥ 을 더한 𝖰]
$\Gamma = \mathsf{Q} \cup \{\bot\}$은 $\mathsf{Q}$를 품지만 모순인 집합이다. 결정가능한 공리 집합과 정리 전체의 (2)에 의해 $\operatorname{Thm}(\Gamma) = \mathrm{Sent}_{L_A}$이고, $\Theta_\Gamma = \ulcorner \mathrm{Sent}_{L_A} \urcorner$은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 원시 재귀이므로 결정가능 집합이다. 이 $\Gamma$에서 $\operatorname{Ins}_\Gamma(\ulcorner B \urcorner, n)$은 $B$가 $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식이면 모든 $n$에서 성립하므로, 위 예시의 $B$에서 $(\operatorname{Ins}_\Gamma)_{\ulcorner B \urcorner} = \mathbb{Z}_{\ge 0} \ne \{0\}$이다. (2)의 가정 "$\Gamma$는 무모순"을 빼면 결론도 없다.
:::

:::check[Γ 가 𝖰 를 품지 않으면 (2) 를 쓸 수 있는가?]
(2)는 $\mathsf{Q} \subseteq \Gamma$를 가정한다. 예를 들어 $\Gamma = \{\bot\}$이나 $\Gamma = \emptyset$에는 (2)를 쓸 수 없다. 증명에서 이 가정은 (1)이 인용하는 재귀 함수는 𝖰 에서 표현가능하다의 (3)(ii), 곧 "$\mathsf{Q}$에서 도출되는 것은 $\Gamma$에서도 도출된다"에서 쓰인다.
:::

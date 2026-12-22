---
title: 페아노 산술의 불완전성
title_en: Incompleteness of Peano Arithmetic
aliases: [페아노 산술은 모든 문장을 가르지 않는다, 페아노 산술의 결정 불가능성, incompleteness of PA, undecidability of PA]
kind: corollary
field: logic-foundations
msc: ["03F40", "03F30", "03D35"]
level: undergrad
summary: 페아노 산술은 로빈슨 산술을 품는 결정가능한 참인 공리 집합이므로 제1 불완전성 정리, 로서의 정리, 결정 불가능성이 모두 적용된다. 페아노 산술이 도출하지도 반박하지도 못하는 참인 문장이 있고, 공리를 결정가능하게 더 보태도 무모순인 한 그런 문장이 남으며, 정리 전체는 결정가능하지 않고 다대일로 완전하다.
requires: [peano-arithmetic, peano-arithmetic-is-axiomatizable-and-true, robinson-arithmetic, structure-for-a-language, free-variables-and-sentences, satisfaction-depends-on-free-variables, derivability-first-order, axiomatizable-theory, complete-axiomatizable-theory-is-decidable, godel-first-incompleteness-theorem, rosser-theorem, consistent-extensions-of-q-are-undecidable, true-arithmetic-is-not-axiomatizable, computably-enumerable-set, decidable-set-and-relation, many-one-complete-ce-set, theorems-of-q-are-many-one-complete, completeness-theorem, nonstandard-model-of-arithmetic, isomorphic-structures]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Definitions 절, content/incompleteness/introduction/definitions.tex:155–167, 192–199; 같은 장, Undecidability and Incompleteness 절, content/incompleteness/introduction/undecidability.tex:58–72; 같은 장, Overview of Incompleteness Results 절, content/incompleteness/introduction/overview.tex:77–82"
    checked: original
    note: "출처는 PA 가 산술의 참을 모두 증명하는지, 결정가능한지를 물음으로 내놓고 답이 모두 아니라고 예고하며(definitions.tex), Q 를 품는 이론 PA 도 결정가능하지 않다고 적는다(undecidability.tex 58–64행). 이 항목은 그 답을 앞의 정리들을 PA 에 써서 적은 것이다. 출처도 Q 가 재귀 함수와 재귀 관계를 모두 표현하므로 불완전성 정리를 Q 와 PA 에 쓸 수 있다고 적는다(overview.tex)."
  - ref: open-logic-project-text
    loc: "The First Incompleteness Theorem 절, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:107–112; Models of Arithmetic 장, Introduction 절, content/model-theory/models-of-arithmetic/introduction.tex:55–70"
    checked: original
    note: "예시 '괴델 문장이 거짓인 𝖯𝖠 의 모형' 는 앞의 곳의 문제(Q 에 괴델 문장의 부정을 더한 집합이 무모순이라는 것)와 같은 발상이다. 뒤의 곳은 PA 에 무모순성 문장의 부정을 더한 집합의 모형을 같은 까닭으로 든다. 이 항목은 무모순성 문장을 다루지 않고 괴델 문장으로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathsf{PA}$는 [[peano-arithmetic|페아노 산술]]의 것이고, $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이다. $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, "모든 문장을 가른다"는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. 괴델 문장 $G_\Gamma$는 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 것이고, 로서 문장 $R_\Gamma$는 [[rosser-theorem|로서의 정리]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

$\mathsf{PA}$는 결정가능하고 $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$이므로 $G_{\mathsf{PA}}$와 $R_{\mathsf{PA}}$를 만들 수 있다. 다음이 성립한다.

1. (괴델 문장과 로서 문장) $\mathsf{PA}$는 $G_{\mathsf{PA}}$, $\neg G_{\mathsf{PA}}$, $R_{\mathsf{PA}}$, $\neg R_{\mathsf{PA}}$ 가운데 어느 것도 도출하지 않는다. $\mathfrak{N} \models G_{\mathsf{PA}}$이고 $\mathfrak{N} \models R_{\mathsf{PA}}$이다. 그래서 $\mathsf{PA}$는 모든 문장을 가르지 않는다.
2. (공리를 더해도) $\Gamma$가 결정가능하고 $\mathsf{PA} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이며 무모순이면, $\Gamma$는 $R_\Gamma$도 $\neg R_\Gamma$도 도출하지 않고 $\mathfrak{N} \models R_\Gamma$이다.
3. (참인 문장 전체와의 비교) $\operatorname{Thm}(\mathsf{PA})$는 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합의 부분집합이고 그 집합과 같지 않다.
4. (정리 전체의 어려움) $\Theta_{\mathsf{PA}}$는 다대일로 완전한 계산 가능 열거 집합이고, 결정가능 집합이 아니다.
:::

:::english
Write $\vdash$ for $\vdash_{L_A}$. Since $\mathsf{PA}$ is decidable and $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$, the Gödel sentence $G_{\mathsf{PA}}$ and the Rosser sentence $R_{\mathsf{PA}}$ can be formed.

1. $\mathsf{PA}$ derives none of $G_{\mathsf{PA}}$, $\neg G_{\mathsf{PA}}$, $R_{\mathsf{PA}}$, $\neg R_{\mathsf{PA}}$. Both $\mathfrak{N} \models G_{\mathsf{PA}}$ and $\mathfrak{N} \models R_{\mathsf{PA}}$. Hence $\mathsf{PA}$ does not decide every sentence.
2. If $\Gamma$ is decidable and consistent and $\mathsf{PA} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$, then $\Gamma$ derives neither $R_\Gamma$ nor $\neg R_\Gamma$, and $\mathfrak{N} \models R_\Gamma$.
3. $\operatorname{Thm}(\mathsf{PA})$ is a subset of the set of all $L_A$-sentences true in $\mathfrak{N}$ and is different from it.
4. $\Theta_{\mathsf{PA}}$ is a many-one complete computably enumerable set and is not decidable.
:::

## 직관

$\mathsf{Q}$가 모든 문장을 가르지 못하는 것은 $\mathsf{Q}$가 약해서라고 생각할 수 있습니다. 실제로 $\mathsf{Q}$는 "어떤 수도 자기 자신의 다음 수가 아니다"조차 도출하지 못합니다. 귀납 공리를 모두 더하면 이런 빈틈은 메워집니다. 그런데도 (1)에 의해 $\mathsf{PA}$도 모든 문장을 가르지 못합니다. (2)는 무엇을 더 보태도 그렇다고 말합니다. 새는 곳을 막을 때마다 막은 뒤의 배에 맞춘 새 구멍이 생기는 것과 같습니다. $R_\Gamma$는 공리 집합 $\Gamma$마다 새로 만들어지는 문장입니다.

가정에서 뺄 수 없는 것이 "결정가능하다"와 "무모순이다"입니다. $\mathfrak{N}$에서 참인 문장을 모두 모은 집합은 $\mathsf{PA}$를 품고 모든 문장을 가르지만 결정가능하지 않습니다.

## 증명

:::idea
$\mathsf{PA}$가 앞 강의의 정리들의 가정을 모두 만족한다는 것을 확인하고 하나씩 인용한다. 새로 할 일은 없다.
:::

:::hint
제1 불완전성 정리, 로서의 정리, 결정 불가능성의 정리가 공리 집합에 요구하는 것을 적어 보세요. 그 가운데 귀납 공리가 있어야 성립하는 것이 있습니까?
:::

:::proof
[[peano-arithmetic|페아노 산술]]의 (2)에 의해 $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$이고, [[peano-arithmetic-is-axiomatizable-and-true|페아노 산술은 결정가능한 참인 공리 집합이다]]에 의해 $\mathfrak{N} \models \mathsf{PA}$이며 $\mathsf{PA}$는 무모순이고 ω-무모순이고 결정가능하다.

**(1)** [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 (4)와 (5)를 $\Gamma = \mathsf{PA}$에 쓰면 $G_{\mathsf{PA}}$에 대한 것이 나오고, [[rosser-theorem|로서의 정리]]의 (4)와 (5)를 쓰면 $R_{\mathsf{PA}}$에 대한 것이 나온다. 마지막 문장도 두 정리의 (4)이다.

**(2)** $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \Gamma$이므로 로서의 정리의 (4)와 (5)이다.

**(3)** [[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (1)을 $\Gamma = \mathsf{PA}$에 쓴다.

**(4)** $\mathsf{PA}$는 결정가능하고 $\mathfrak{N} \models \mathsf{PA}$이므로 [[theorems-of-q-are-many-one-complete|𝖰 의 정리 전체는 다대일로 완전하다]]의 (2)에 의해 $\Theta_{\mathsf{PA}}$는 다대일로 완전하다. $\mathsf{Q} \subseteq \mathsf{PA}$이고 $\mathsf{PA}$가 무모순이므로 [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)에 의해 $\Theta_{\mathsf{PA}}$는 결정가능 집합이 아니다.
:::

:::remark[$\operatorname{Prov}_{\mathsf{PA}}$에 대해 말하지 않은 것]
$G_{\mathsf{PA}}$를 만들 때 쓴 $\operatorname{Prov}_{\mathsf{PA}}$는 $W_{\mathsf{PA}}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식을 아무것이나 하나 잡아 만든 것이다. 위의 네 진술은 어떻게 잡아도 성립한다. $\mathsf{PA}$가 무모순이라는 것은 $\mathfrak{N}$이 $\mathsf{PA}$의 모형이라는 데서 얻었고, $\mathsf{PA}$ 안에서 $\operatorname{Prov}_{\mathsf{PA}}$에 관한 어떤 문장이 도출되는지는 이 항목이 다루지 않는다.
:::

## 예시와 반례

:::example[괴델 문장이 거짓인 𝖯𝖠 의 모형]
$\Delta = \mathsf{PA} \cup \{\neg G_{\mathsf{PA}}\}$로 둡니다. $\Delta$가 모순인 집합이라면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)에 의해 $\mathsf{PA} \vdash G_{\mathsf{PA}}$이어서 (1)과 어긋납니다. 그래서 $\Delta$는 무모순이고, [[completeness-theorem|완전성 정리]]의 (1)에 의해 정의역이 가산인 $L_A$-구조 $\mathfrak{M}$이 $\Delta$의 모형입니다. $\mathfrak{M}$에서는 귀납 공리가 모두 참이지만 $G_{\mathsf{PA}}$는 거짓입니다. $\mathfrak{N} \models G_{\mathsf{PA}}$이므로 $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아닙니다([[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 (4)). 이 $\mathfrak{M}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 정의에도 맞지 않습니다. 그 정의는 $\mathfrak{N}$에서 참인 문장을 모두 참으로 만들라고 하기 때문입니다.
:::

:::counterexample[결정가능하다는 가정을 뺀 (2)]
$\Gamma$를 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합으로 두면 $\mathsf{PA} \subseteq \Gamma$이고 $\Gamma$는 무모순이며, [[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (3)에 의해 모든 문장을 가릅니다. 같은 (3)에 의해 $\Gamma$는 결정가능하지 않으므로 (2)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[$\mathsf{PA} \cup \{G_{\mathsf{PA}}\}$는 $G_{\mathsf{PA}}$를 도출한다. 이 집합은 모든 문장을 가르는가?]
가르지 않습니다. $\Gamma = \mathsf{PA} \cup \{G_{\mathsf{PA}}\}$로 두면 $\ulcorner \Gamma \urcorner$은 결정가능한 것에 수 하나를 더한 것이라 결정가능하고, $\mathfrak{N} \models \Gamma$이므로 무모순입니다. (2)에 의해 이 $\Gamma$에 대해 새로 만든 문장 $R_\Gamma$를 $\Gamma$는 도출하지도 반박하지도 못합니다.
:::

:::check[(4)에서 결정가능하지 않은 것은 공리의 집합인가, 정리의 집합인가?]
정리의 집합 $\Theta_{\mathsf{PA}}$입니다. 공리의 집합 $\ulcorner \mathsf{PA} \urcorner$은 페아노 산술은 결정가능한 참인 공리 집합이다의 (3)에 의해 원시 재귀로 판정됩니다.
:::

---
title: 페아노 산술은 𝖰 보다 많은 문장을 도출한다
title_en: Peano Arithmetic Proves More Than Q
aliases: [𝖯𝖠 와 𝖰 의 비교, 귀납 공리는 𝖰 에서 도출되지 않는다, PA properly extends Q]
kind: proposition
field: logic-foundations
msc: ["03F30"]
level: undergrad
summary: 로빈슨 산술에서 도출되는 문장은 모두 페아노 산술에서 도출되고, "어떤 수도 자기 자신의 다음 수가 아니다"와 "어떤 수도 자기 자신보다 작지 않다"는 페아노 산술에서만 도출된다. 원소 하나를 더한 로빈슨 산술의 모형에서 귀납 공리 하나가 거짓이 되기 때문이다. 유계 양화사로 된 문장과 Σ₁ 문장에서는 두 공리 집합이 도출하는 것이 같다.
requires: [peano-arithmetic, arithmetic-in-peano-arithmetic, peano-arithmetic-is-axiomatizable-and-true, robinson-arithmetic, axiomatizable-theory, structure-for-a-language, satisfaction-depends-on-free-variables, derivability-first-order, bounded-quantifier-and-sigma1-formulas, true-sigma1-sentences-are-provable-in-q, soundness-of-first-order-natural-deduction, basic-derivations-with-quantifiers]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Models of Arithmetic 장, Models of PA 절, content/model-theory/models-of-arithmetic/models-of-pa.tex:17–27; 같은 장, Models of Q 절, content/model-theory/models-of-arithmetic/models-of-q.tex:16–22, 26–119, 121–131, 133–174"
    checked: original
    note: "출처는 표준이 아닌 원소가 하나뿐인 Q 의 모형 K 를 들고(이 사이트의 𝔎), 그런 간단한 구조는 PA 의 모형이 아니라고 적는다. 까닭으로 PA 가 ∀x x ≠ x′ 와 ∀x∀y (x + y) = (y + x) 를 증명한다는 것을 든다(models-of-pa.tex 24–27행). 출처는 K 에서 ∀x ¬ x < x 가 거짓이므로 이 문장이 Q 에서 증명되지 않는다는 것과(models-of-q.tex 115–118행), K 의 덧셈이 교환된다는 것을 적고(113–114행), 교환법칙이 거짓인 Q 의 모형으로 원소 둘을 더한 L 을 따로 든다(133–174행). 이 항목은 L 을 쓰지 않으며, 교환법칙이 Q 에서 도출되는지는 진술하지 않는다. 확인 질문 '𝔎 로 덧셈의 교환법칙이 𝖰 에서 도출되지 않는다는 것을 보일 수 있는가?' 의 답은 출처의 그 두 문장과 같은 내용이다. 다음 수 기호만 나오고 𝔑 에서 참이지만 K 에서 거짓인 문장을 찾으라는 출처의 문제(129–130행)에는 (1)과 (2)에서 쓰는 ∀x ¬ x ≐ ṡx 가 답이 된다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Introduction 절, content/incompleteness/representability-in-q/introduction.tex:46–50, 69–72"
    checked: original
    note: "출처는 Q 가 매우 약하다는 것과, 귀납꼴을 쓰면 Q 보다 훨씬 많은 것을 증명할 수 있다는 것을 말로 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathsf{PA}$, 귀납 공리와 $\operatorname{IndAx}(B, x, y)$는 [[peano-arithmetic|페아노 산술]]의 것이고, $\mathsf{Q}$와 $L_A$-구조 $\mathfrak{K}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이다($\mathfrak{K}$는 그 (6)의 것). $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\operatorname{Thm}(\Gamma)$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\vdash_{L_A}$는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며 $\vdash$로 줄여 쓴다. Δ₀ 문장과 Σ₁ 문장은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. $x = x_1$, $y = x_2$로 둔다.

1. (더 많은 문장) $\operatorname{Thm}(\mathsf{Q}) \subseteq \operatorname{Thm}(\mathsf{PA})$이다. $L_A$-문장 $\forall x\, \neg\, x \doteq \dot{s}\, x$와 $\forall x\, \neg\, x \mathrel{\dot{<}} x$는 $\operatorname{Thm}(\mathsf{PA})$의 원소이지만 $\operatorname{Thm}(\mathsf{Q})$의 원소가 아니다. 그래서 두 집합은 같지 않다.
2. ($\mathfrak{K}$에서 거짓인 귀납 공리) $\mathfrak{K} \models \mathsf{Q}$이지만 $\mathfrak{K} \not\models \mathsf{PA}$이다. 더 자세히, $B$가 $\neg\, x \doteq \dot{s}\, x$일 때 귀납 공리 $\operatorname{IndAx}(B, x, y)$는 $\mathfrak{K}$에서 거짓이다. 이 귀납 공리도 그 부정도 $\mathsf{Q}$에서 도출되지 않는다.
3. (Σ₁ 문장까지는 같다) $A$가 Δ₀ 문장이거나 Σ₁ 문장이면 $\mathsf{Q} \vdash A$, $\mathsf{PA} \vdash A$, $\mathfrak{N} \models A$는 서로 동치이다. $A$가 Δ₀ 문장이면 $\mathsf{Q} \vdash \neg A$, $\mathsf{PA} \vdash \neg A$, $\mathfrak{N} \not\models A$도 서로 동치이다.
:::

:::english
Write $\vdash$ for $\vdash_{L_A}$ and let $x = x_1$, $y = x_2$. Let $\mathfrak{K}$ be the model of $\mathsf{Q}$ on $\mathbb{Z}_{\ge 0} \cup \{-1\}$ from the entry on Robinson arithmetic.

1. $\operatorname{Thm}(\mathsf{Q}) \subseteq \operatorname{Thm}(\mathsf{PA})$. The $L_A$-sentences $\forall x\, \neg\, x \doteq \dot{s}\, x$ and $\forall x\, \neg\, x \mathrel{\dot{<}} x$ belong to $\operatorname{Thm}(\mathsf{PA})$ but not to $\operatorname{Thm}(\mathsf{Q})$, so the two sets are different.
2. $\mathfrak{K} \models \mathsf{Q}$ but $\mathfrak{K} \not\models \mathsf{PA}$. In detail, if $B$ is $\neg\, x \doteq \dot{s}\, x$, then the induction axiom $\operatorname{IndAx}(B, x, y)$ is false in $\mathfrak{K}$. Neither this induction axiom nor its negation is derivable from $\mathsf{Q}$.
3. If $A$ is a $\Delta_0$-sentence or a $\Sigma_1$-sentence, then $\mathsf{Q} \vdash A$, $\mathsf{PA} \vdash A$ and $\mathfrak{N} \models A$ are equivalent. If $A$ is a $\Delta_0$-sentence, then $\mathsf{Q} \vdash \neg A$, $\mathsf{PA} \vdash \neg A$ and $\mathfrak{N} \not\models A$ are also equivalent.
:::

## 직관

$\mathfrak{K}$는 $0, 1, 2, \dots$ 옆에 자기 자신이 다음 수인 원소 $-1$을 하나 놓은 구조입니다. 줄지어 선 도미노 옆에, 줄에 이어지지 않은 도미노 하나가 따로 서 있는 모양입니다. 줄의 첫 도미노를 밀어도 따로 선 것은 넘어지지 않습니다. $\mathsf{Q}$의 여덟 공리는 이런 외톨이를 막지 못합니다. 귀납 공리는 막습니다. "$x \ne x + 1$"이라는 논리식이 줄에 선 것과 외톨이를 갈라 놓기 때문입니다. $0$에서 참이고 다음 수로 옮겨 가는데도 $-1$에서는 거짓입니다.

차이가 드러나는 자리도 정해져 있습니다. 유한한 확인으로 끝나는 문장(Δ₀)과 "그런 수가 있다"는 문장(Σ₁)은 참이면 $\mathsf{Q}$에서 이미 도출되고, $\mathsf{PA}$는 참인 것만 도출하므로 더 얻는 것이 없습니다. (1)의 두 문장은 "모든 수에서"로 시작합니다.

## 증명

:::idea
(1)은 앞 항목의 도출과 로빈슨 산술의 모형 $\mathfrak{K}$를 합친 것이고, (2)는 [[peano-arithmetic|페아노 산술]]의 (3)의 집합 $X$를 $\mathfrak{K}$에서 계산한다. (3)은 $\mathsf{Q} \subseteq \mathsf{PA}$와 $\mathfrak{N} \models \mathsf{PA}$ 사이에 끼운다.
:::

:::hint
$\mathfrak{K}$에서 $a \ne \dot{s}^{\mathfrak{K}}(a)$인 원소 $a$ 전체는 어떤 집합입니까? $0$은 거기 있고, 다음 수를 취하는 데 대해 닫혀 있습니까?
:::

:::proof
**(1)** $\mathsf{Q} \subseteq \mathsf{PA}$이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (1)에 의해 $\operatorname{Thm}(\mathsf{Q}) \subseteq \operatorname{Thm}(\mathsf{PA})$이다. 두 문장은 [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]의 (4)와 (6)에 의해 $\mathsf{PA}$에서 도출되고, [[robinson-arithmetic|로빈슨 산술]]의 (6)에 의해 $\mathsf{Q}$에서 도출되지 않는다.

**(2)** $\mathfrak{K} \models \mathsf{Q}$는 로빈슨 산술의 (6)이다. $\operatorname{FV}(B) = \{x\}$이고 $x \ne y$이므로 $\operatorname{IndAx}(B, x, y)$는 $m = 0$인 귀납 공리이다. $\mathfrak{K}$의 정의역은 $K = \mathbb{Z}_{\ge 0} \cup \{-1\}$이고, $n \in \mathbb{Z}_{\ge 0}$에서 $\dot{s}^{\mathfrak{K}}(n) = n + 1 \ne n$이며 $\dot{s}^{\mathfrak{K}}(-1) = -1$이다. 그래서 어떤 할당 $s$에서든 페아노 산술의 (3)의 $X$는 $\mathbb{Z}_{\ge 0}$이다. $\dot{0}^{\mathfrak{K}} = 0 \in X$이고 $X$의 모든 원소 $n$에서 $n + 1 \in X$이지만 $-1 \notin X$이므로 $X \ne K$이다. 페아노 산술의 (4)에 의해 이 귀납 공리는 $\mathfrak{K}$에서 거짓이고, $\mathfrak{K} \not\models \mathsf{PA}$이다.

이 귀납 공리가 $\mathsf{Q}$에서 도출된다면 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\mathfrak{K}$에서 참이어야 하므로 어긋난다. [[peano-arithmetic-is-axiomatizable-and-true|페아노 산술은 결정가능한 참인 공리 집합이다]]의 (1)에 의해 이 귀납 공리는 $\mathfrak{N}$에서 참이므로, 로빈슨 산술의 (3)에 의해 그 부정도 $\mathsf{Q}$에서 도출되지 않는다.

**(3)** $A$가 Δ₀ 문장이거나 Σ₁ 문장이라 하자. $\mathsf{Q} \vdash A$이면 (1)에 의해 $\mathsf{PA} \vdash A$이다. $\mathsf{PA} \vdash A$이면 페아노 산술은 결정가능한 참인 공리 집합이다의 (1)에 의해 $\mathfrak{N} \models A$이다. $\mathfrak{N} \models A$이면 [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (1)(Δ₀ 문장)이나 (3)(Σ₁ 문장)에 의해 $\mathsf{Q} \vdash A$이다. $A$가 Δ₀ 문장이면 $\neg A$도 Δ₀ 문장이고(유계 양화사와 Δ₀·Σ₁ 논리식의 (6)), $\mathfrak{N} \models \neg A$인 것은 정확히 $\mathfrak{N} \not\models A$일 때이므로 앞의 것을 $\neg A$에 쓰면 된다.
:::

## 예시와 반례

:::example[구체적인 등식과 모든 수에 대한 등식]
$\underline{2} \mathbin{\dot{+}} \underline{3} \doteq \underline{3} \mathbin{\dot{+}} \underline{2}$는 원자 문장이므로 Δ₀ 문장이고 $\mathfrak{N}$에서 참입니다. (3)에 의해 $\mathsf{Q}$에서도 $\mathsf{PA}$에서도 도출됩니다. 모든 수에 대한 $\forall x \forall y\, (x \mathbin{\dot{+}} y) \doteq (y \mathbin{\dot{+}} x)$는 페아노 산술이 도출하는 덧셈과 순서의 사실의 (3)에 의해 $\mathsf{PA}$에서 도출됩니다. $\mathsf{Q}$에서 숫자항마다의 등식을 모두 얻는다고 해서 이 문장이 $\mathsf{Q}$에서 도출된다는 결론이 나오지는 않습니다.
:::

:::counterexample[Σ₁ 문장의 부정에서 갈라지는 두 공리 집합]
$A$가 $\exists x\, x \mathrel{\dot{<}} x$이면 $A$는 Σ₁ 문장이고 $\mathfrak{N}$에서 거짓입니다. [[basic-derivations-with-quantifiers|양화사의 도출]]의 (1)의 (i)에 의해 $\forall x\, \neg\, x \mathrel{\dot{<}} x$에서 $\neg A$가 도출되므로 $\mathsf{PA} \vdash \neg A$입니다. 그러나 $\mathsf{Q} \nvdash \neg A$입니다. 도출된다면 같은 (1)의 (ii)에 의해 $\mathsf{Q} \vdash \forall x\, \neg\, x \mathrel{\dot{<}} x$가 되어 (1)과 어긋납니다. (3)의 둘째 문장이 Δ₀ 문장만 말하는 까닭입니다.
:::

## 확인 질문

:::check[𝔎 로 덧셈의 교환법칙이 𝖰 에서 도출되지 않는다는 것을 보일 수 있는가?]
보일 수 없습니다. $\mathfrak{K}$의 덧셈은 $\mathbb{Z}_{\ge 0}$에서는 보통의 덧셈이고, 인자 가운데 하나가 $-1$이면 어느 쪽이든 $-1$이므로 교환됩니다. $\mathfrak{K}$에서 참인 문장에 대해서는 $\mathfrak{K}$가 아무것도 말해 주지 않습니다. 다른 모형이 필요합니다.
:::

:::check[$B$가 $x \doteq x$일 때의 귀납 공리는 $\mathfrak{K}$에서 참인가?]
참입니다. [[peano-arithmetic|페아노 산술]]의 (3)의 $X$가 $K$ 전체이므로 결론 $X = K$가 성립합니다. $\mathfrak{K}$에서 모든 귀납 공리가 거짓인 것은 아니고, $0$에서 시작해 다음 수로 옮겨 가면서 $-1$을 빠뜨리는 논리식에서만 거짓이 됩니다.
:::

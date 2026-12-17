---
title: 괴델의 제1 불완전성 정리
title_en: Gödel's First Incompleteness Theorem
aliases: [제1 불완전성 정리, 괴델 문장, 불완전성 정리, ω-무모순 판 불완전성 정리, Gödel's first incompleteness theorem, Gödel sentence, first incompleteness theorem]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품는 결정가능한 산술의 문장 집합 Γ 에서, 대각화 보조정리로 "나는 Γ 에서 도출되지 않는다"를 말하는 문장 G_Γ 를 만든다. Γ 가 무모순이면 Γ 는 G_Γ 를 도출하지 않고 G_Γ 는 표준 모형에서 참이며, Γ 가 ω-무모순이면 ¬G_Γ 도 도출하지 않는다. 그래서 ω-무모순이면 Γ 는 모든 문장을 가르지 않는다.
requires: [diagonal-lemma, omega-consistency, axiomatizable-theory, derivations-are-primitive-recursive, recursive-functions-are-representable-in-q, representable-function-and-relation, robinson-arithmetic, nonstandard-model-of-arithmetic, structure-for-a-language, godel-numbering-of-strings, substitution-of-closed-terms, free-variables-and-sentences, derivability-first-order, satisfaction-depends-on-free-variables, substitution-lemma, decidable-set-and-relation]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The First Incompleteness Theorem 절, Lemma cons-G-unprov, Lemma omega-cons-G-unref, Theorem first-incompleteness 와 그 증명들, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:13–126"
    checked: original
    note: "출처는 T 를 Q 의 공리를 품는 계산 가능하게 공리화된 이론으로 두고(13–17행), Prf_T 가 결정가능하므로 Q 에서 표현가능하다고 하며(40–42행), 그것을 표현하는 논리식 Prf_T(x, y) 로 Prov_T(y) = ∃x Prf_T(x, y) 를 정하고, 대각화 보조정리로 Q (and hence T) 가 G_T ↔ ¬Prov_T(⌜G_T⌝) 를 도출하는 G_T 를 잡는다(42–48행). 이 항목은 출처의 이론 T 대신 결정가능한 문장 집합 Γ 를 쓰고, 증명 관계를 axiomatizable-theory 의 (5)의 2자리 관계 W_Γ(문장의 괴델 수가 앞 자리)로 표현해 Prov_Γ 의 자유변수를 x₁ 로 둔다. (2)는 출처 Lemma cons-G-unprov(52–55행, 증명 57–67행), (3)은 Lemma omega-cons-G-unref(85–88행, 증명 90–105행), (4)는 Theorem first-incompleteness(114–117행 'Then T is not complete', 증명 120–126행)이다. 이 강의는 '완전하다' 대신 '모든 문장을 가른다'를 쓴다. 출처는 (3)의 증명에서 'If T is inconsistent, it is ω-inconsistent' 로 경우를 나누고(92–94행), 이 항목은 omega-consistency 의 (1)로 Γ 가 무모순임을 먼저 얻는다. 출처는 G_T 가 'says, in essence, “G_T is not derivable in T”'(49–50행)라고 적는다. (5)의 '무모순이면 G_Γ 는 𝔑 에서 참이다'는 이 문장을 𝔑 에서의 참으로 진술한 것이다. 반례 '𝖰 ∪ {¬G_𝖰} 는 무모순이지만 ω-무모순이 아니다'는 출처의 연습문제(107–112행)이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(ω-무모순 반례의 모형, 괴델 (5)의 참 방향)"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이다. 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이며, 결정가능한 문장 집합, 2자리 관계 $W_\Gamma$, "모든 문장을 가른다"는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. 대각 함수 $\operatorname{dg}$는 [[diagonal-function|대각 함수는 원시 재귀이다]]의 것이고, 대각화 보조정리의 $D$, $E$, $A$는 [[diagonal-lemma|대각화 보조정리]]의 것이며, ω-무모순은 [[omega-consistency|ω-무모순]]의 것이다. $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이고, $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

**괴델 문장.** $\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$라 하자. $W_\Gamma$는 재귀 관계이므로, $W_\Gamma$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식이 있다. 그런 논리식 $P_\Gamma$ 하나와 $\operatorname{dg}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $D$ 하나를 잡고
$$
\operatorname{Prov}_\Gamma = \exists x_2\, P_\Gamma
$$
로 둔다. 대각화 보조정리를 이 $D$와 $B = \neg \operatorname{Prov}_\Gamma$에 써서 얻는 문장 $A$를 $G_\Gamma$로 쓰고, $g = \ulcorner G_\Gamma \urcorner$로 둔다.

다음이 성립한다. 모두 $P_\Gamma$와 $D$를 어떻게 잡아도 성립한다.

1. (자기 지시) $\operatorname{FV}(\operatorname{Prov}_\Gamma) \subseteq \{x_1\}$이고, $G_\Gamma$는 $L_A$-문장이며
   $$
   \Gamma \vdash G_\Gamma \leftrightarrow \neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)
   $$
   이다. 또 $\operatorname{Prov}_\Gamma(\underline{g}/x_1) = \exists x_2\, P_\Gamma(\underline{g}/x_1)$이고, 모든 $d \in \mathbb{Z}_{\ge 0}$에서 $P_\Gamma(\underline{g}/x_1)(\underline{d}/x_2) = P_\Gamma(\underline{g}, \underline{d})$이다.
2. (도출되지 않는다) $\Gamma$가 무모순이면 $\Gamma \nvdash G_\Gamma$이다.
3. (부정도 도출되지 않는다) $\Gamma$가 ω-무모순이면 $\Gamma \nvdash \neg G_\Gamma$이다.
4. (제1 불완전성 정리) $\Gamma$가 ω-무모순이면 $\Gamma$는 $G_\Gamma$도 $\neg G_\Gamma$도 도출하지 않고, 따라서 모든 문장을 가르지 않는다.
5. (참) $\Gamma$가 무모순이면 $\mathfrak{N} \models G_\Gamma$이다.
:::

:::english
Let $\Gamma \supseteq \mathsf{Q}$ be a decidable set of $L_A$-sentences. Take a formula $P_\Gamma$ representing the recursive relation $W_\Gamma$ (with the Gödel number of the sentence in the first place) and a formula $D$ representing $\operatorname{dg}$, put $\operatorname{Prov}_\Gamma = \exists x_2\, P_\Gamma$, and let $G_\Gamma$ be the sentence of the diagonal lemma for $B = \neg \operatorname{Prov}_\Gamma$, with $g = \ulcorner G_\Gamma \urcorner$. (1) $\Gamma \vdash G_\Gamma \leftrightarrow \neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)$. (2) If $\Gamma$ is consistent, $\Gamma \nvdash G_\Gamma$. (3) If $\Gamma$ is ω-consistent, $\Gamma \nvdash \neg G_\Gamma$. (4) Hence an ω-consistent $\Gamma$ does not decide every sentence. (5) If $\Gamma$ is consistent, $G_\Gamma$ is true in $\mathfrak{N}$.
:::

## 직관

$\operatorname{Prov}_\Gamma(\underline{a}/x_1)$은 "괴델 수가 $a$인 문장의 $\Gamma$에서의 도출이 있다"를 말합니다. 대각화 보조정리로 만든 $G_\Gamma$는 $\Gamma$ 안에서 "$G_\Gamma$의 도출은 없다"와 동치입니다.

$\Gamma$가 $G_\Gamma$를 도출한다면 그 도출의 부호 $d$가 실제로 있고, $P_\Gamma$가 증명 관계를 표현하므로 $\Gamma$는 "$G_\Gamma$의 도출이 있다"도 도출합니다. 그러면 $\Gamma$는 $G_\Gamma$와 그 부정을 함께 도출하게 됩니다. 그래서 무모순이면 $G_\Gamma$는 도출되지 않고, 그것이 바로 $G_\Gamma$가 말하는 것이므로 $G_\Gamma$는 $\mathfrak{N}$에서 참입니다.

반대로 $\Gamma$가 $\neg G_\Gamma$를 도출하면 $\Gamma$는 "$G_\Gamma$의 도출이 있다", 곧 $\exists x_2\, P_\Gamma(\underline{g}/x_1)$을 도출합니다. 하지만 $G_\Gamma$의 도출은 실제로 없으므로 $\Gamma$는 수 $d$ 하나하나에 대해 "$d$는 $G_\Gamma$의 도출의 부호가 아니다"를 도출합니다. 이것은 모순이 아니지만 ω-무모순과 어긋납니다. 이 단계 때문에 (3)에는 무모순보다 강한 가정이 필요하고, 다음 항목인 로서의 정리가 이 가정을 무모순으로 줄입니다.

## 증명

:::idea
$P_\Gamma$가 $W_\Gamma$를 표현하므로, $\Gamma$가 $G_\Gamma$를 도출하는지가 $\Gamma$ 안의 문장 $P_\Gamma(\underline{g}, \underline{d})$와 $\neg P_\Gamma(\underline{g}, \underline{d})$의 도출로 옮겨진다. 여기에 대각화 보조정리의 동치를 쓴다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]를 "표현"으로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로 줄여 쓰고 그 번호를 그대로 쓴다.

**$P_\Gamma$가 있다는 것.** [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $W_\Gamma$는 재귀 관계이고, [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $\mathsf{Q}$에서 표현가능하다. $\operatorname{dg}$를 표현하는 $D$가 있다는 것은 [[diagonal-lemma|대각화 보조정리]]의 진술 머리말에 있다.

**(1)** 관계의 표현의 정의에 의해 $\operatorname{FV}(P_\Gamma) \subseteq \{x_1, x_2\}$이므로 $\operatorname{FV}(\operatorname{Prov}_\Gamma) \subseteq \{x_1\}$이고 $\operatorname{FV}(\neg \operatorname{Prov}_\Gamma) \subseteq \{x_1\}$이다. 대각화 보조정리의 (1)에 의해 $G_\Gamma$는 $L_A$-문장이고, 그 (3)과 대입의 정의 $(\neg C)(t/x) = \neg\, C(t/x)$에 의해 $\Gamma \vdash G_\Gamma \leftrightarrow \neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이다. $x_2 \ne x_1$이므로 대입의 정의에 의해 $\operatorname{Prov}_\Gamma(\underline{g}/x_1) = \exists x_2\, P_\Gamma(\underline{g}/x_1)$이고, 표현 (1)(i)($k = 1$, $t = \underline{d}$)에 의해 $P_\Gamma(\underline{g}/x_1)(\underline{d}/x_2) = P_\Gamma(\underline{g}, \underline{d})$이다.

아래에서 $C = P_\Gamma(\underline{g}/x_1)$로 쓴다. 표현 (1)(i)에 의해 $\operatorname{FV}(C) \subseteq \{x_2\}$이다.

**도출과 $W_\Gamma$.** $d \in \mathbb{Z}_{\ge 0}$에서 다음 셋은 서로 동치이다. (가) $\operatorname{Prf}_\Gamma(d, g)$. (나) $W_\Gamma(g, d)$. (다) $\mathsf{Q} \vdash P_\Gamma(\underline{g}, \underline{d})$. 또 (다)가 아니면 $\mathsf{Q} \vdash \neg P_\Gamma(\underline{g}, \underline{d})$이다. 실제로 $G_\Gamma$는 $L_A$-문장이므로 $g \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고, $W_\Gamma$의 정의에 의해 (가)와 (나)는 같다. (나)이면 관계의 표현의 정의에 의해 (다)이고, (나)가 아니면 $\mathsf{Q} \vdash \neg P_\Gamma(\underline{g}, \underline{d})$이다. 이때 (다)까지 성립하면 $\mathsf{Q}$가 모순인 집합이 되어 [[robinson-arithmetic|로빈슨 산술]]의 (4)와 어긋나므로 (다)는 (나)를 준다. 또 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 (7)에 의해 $\Gamma \vdash G_\Gamma$인 것은 정확히 (가)인 $d$가 있을 때이다.

**(2)** $\Gamma$가 무모순이고 $\Gamma \vdash G_\Gamma$라 하자. 앞 문단에 의해 $\mathsf{Q} \vdash P_\Gamma(\underline{g}, \underline{d})$인 $d$가 있다. 이것은 $C(\underline{d}/x_2)$이므로 도출 (7)(vii)의 첫 문장에 의해 $\mathsf{Q} \vdash \exists x_2\, C$, 곧 $\mathsf{Q} \vdash \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이고, 도출 (3)에 의해 $\Gamma$도 이것을 도출한다. 한편 (1)과 도출 (7)(i), (7)(iii)에 의해 $\Gamma \vdash \neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이다. 도출 (7)(iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이 되어 가정과 어긋난다.

**(3)** $\Gamma$가 ω-무모순이고 $\Gamma \vdash \neg G_\Gamma$라 하자. [[omega-consistency|ω-무모순]]의 (1)에 의해 $\Gamma$는 무모순이므로 (2)에 의해 $\Gamma \nvdash G_\Gamma$이다. 그래서 (가)인 $d$가 없고, 모든 $d$에서 (다)가 아니므로 $\mathsf{Q} \vdash \neg P_\Gamma(\underline{g}, \underline{d})$이며, 도출 (3)에 의해 $\Gamma \vdash \neg C(\underline{d}/x_2)$이다(대입의 정의에 의해 $(\neg C)(\underline{d}/x_2) = \neg\, C(\underline{d}/x_2)$이다).

한편 $\Delta = \Gamma \cup \{\neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)\}$로 두면 (1)과 도출 (7)(i), (2), (7)(iii)에 의해 $\Delta \vdash G_\Gamma$이고, 도출 (3)에 의해 $\Delta \vdash \neg G_\Gamma$이므로 도출 (7)(iv)의 둘째 문장에 의해 $\Delta \vdash \bot$이다. 도출 (7)(v)의 둘째 문장에 의해 $\Gamma \vdash \operatorname{Prov}_\Gamma(\underline{g}/x_1)$, 곧 $\Gamma \vdash \exists x_2\, C$이다.

그러면 $x = x_2$와 $C$가 ω-무모순의 정의의 (a), (b)를 함께 만족하므로 $\Gamma$가 ω-무모순이라는 것과 어긋난다.

**(4)** ω-무모순의 (1)에 의해 $\Gamma$는 무모순이므로 (2)와 (3)에 의해 $G_\Gamma$와 $\neg G_\Gamma$는 둘 다 $\Gamma$에서 도출되지 않는다. $G_\Gamma$는 $L_A$-문장이므로 $\Gamma$는 모든 문장을 가르지 않는다.

**(5)** $\Gamma$가 무모순이라 하자. (2)에 의해 (가)인 $d$가 없으므로 모든 $d$에서 $\mathsf{Q} \vdash \neg C(\underline{d}/x_2)$이고, 로빈슨 산술의 (3)에 의해 $\mathfrak{N} \not\models C(\underline{d}/x_2)$이다. $\mathfrak{N} \models \exists x_2\, C$였다면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)(iii)에 의해 어떤 $m \in \mathbb{Z}_{\ge 0}$과 할당 $s$에서 $\mathfrak{N} \models C[s[m/x_2]]$이고, [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)의 $\underline{m}^{\mathfrak{N}} = m$과 [[substitution-lemma|대입 보조정리]]의 (3)에 의해 $\mathfrak{N} \models C(\underline{m}/x_2)$이어서 어긋난다. 그래서 $\mathfrak{N} \not\models \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이고 만족은 자유변수의 값으로 정해진다의 (4)(ii)에 의해 $\mathfrak{N} \models \neg \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이다. 대각화 보조정리의 (4)에 의해 $\mathfrak{N} \models G_\Gamma$이다.
:::

## 예시와 반례

:::example[$\mathsf{Q}$ 자신]
$\mathsf{Q}$는 여덟 개의 문장의 집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 결정가능하고, [[omega-consistency|ω-무모순]]의 (2)에 의해 ω-무모순입니다. (4)와 (5)에 의해 $\mathsf{Q}$는 $G_{\mathsf{Q}}$도 $\neg G_{\mathsf{Q}}$도 도출하지 않고, $G_{\mathsf{Q}}$는 $\mathfrak{N}$에서 참입니다. $\mathsf{Q}$가 모든 문장을 가르지 않는다는 것은 [[robinson-arithmetic|로빈슨 산술]]의 (6)이 이미 문장 $\forall x\, \neg\, x \doteq \dot{s}\, x$로 보였지만, 이 정리는 $\mathsf{Q}$에 $\mathfrak{N}$에서 참인 문장을 결정가능하게 얼마나 더해도 같은 일이 남는다는 것을 줍니다.
:::

:::counterexample[𝖰 ∪ {¬G_𝖰} 는 무모순이지만 ω-무모순이 아니다]
$\Gamma = \mathsf{Q}$로 만든 $P_{\mathsf{Q}}$, $G_{\mathsf{Q}}$, $g = \ulcorner G_{\mathsf{Q}} \urcorner$, $C = P_{\mathsf{Q}}(\underline{g}/x_1)$를 쓰고 $\Delta = \mathsf{Q} \cup \{\neg G_{\mathsf{Q}}\}$로 둡니다. $\Delta$가 모순인 집합이라면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(v)의 둘째 문장에 의해 $\mathsf{Q} \vdash G_{\mathsf{Q}}$이어서 (2)와 어긋납니다. 그래서 $\Delta$는 무모순입니다. 한편 (1)에 의해 $\mathsf{Q} \vdash G_{\mathsf{Q}} \leftrightarrow \neg \exists x_2\, C$이고 $\Delta \vdash \neg G_{\mathsf{Q}}$이므로, (3)의 증명의 둘째 문단과 같은 논법으로 $\Delta \vdash \exists x_2\, C$입니다. 또 (2)에 의해 $\mathsf{Q} \nvdash G_{\mathsf{Q}}$이므로 증명의 문단 '도출과 $W_\Gamma$'($\Gamma = \mathsf{Q}$)에 의해 모든 $d$에서 $\mathsf{Q} \vdash \neg C(\underline{d}/x_2)$이고, $\Delta$도 이것을 도출합니다. 그래서 $\Delta$는 ω-무모순이 아닙니다. (2)는 무모순만 가정하므로 $\Delta$에도 쓰이지만, (3)과 (4)는 $\Delta$에 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)–(5)의 $G_\Gamma$는 $\Gamma$만으로 정해지는가?]
아닙니다. $W_\Gamma$를 표현하는 $P_\Gamma$와 $\operatorname{dg}$를 표현하는 $D$를 어떻게 잡느냐에 따라 다른 문장이 될 수 있습니다. 진술은 어떻게 잡아도 (1)–(5)가 성립한다고 말합니다. 그래서 "Γ 의 괴델 문장"은 그런 선택을 하나 한 뒤의 이름입니다.
:::

:::check[(5)에서 무모순 가정을 빼면 어떻게 되는가?]
$\Gamma$가 모순인 집합이면 $\Gamma$는 모든 문장을 도출하므로 $\Gamma \vdash G_\Gamma$이고, $G_\Gamma$의 도출의 부호 $d$가 있습니다. 그러면 $\mathsf{Q} \vdash C(\underline{d}/x_2)$이므로 $\mathfrak{N} \models \exists x_2\, C$, 곧 $\mathfrak{N} \models \operatorname{Prov}_\Gamma(\underline{g}/x_1)$이고, 대각화 보조정리의 (4)에 의해 $\mathfrak{N} \not\models G_\Gamma$입니다. 그래서 (5)의 결론은 거짓이 됩니다. 예컨대 $\Gamma = \mathsf{Q} \cup \{\bot\}$은 유한집합이라 결정가능하고 모순인 집합이므로, 이 $\Gamma$에서는 $G_\Gamma$가 $\mathfrak{N}$에서 거짓입니다.
:::

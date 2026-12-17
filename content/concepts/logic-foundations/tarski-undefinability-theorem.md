---
title: 타르스키 정리
title_en: Tarski's Undefinability Theorem
aliases: [타르스키의 진리 정의 불가능성 정리, 진리의 정의 불가능성, 산술의 진리는 산술에서 정의되지 않는다, Tarski's theorem, undefinability of truth]
kind: theorem
field: logic-foundations
msc: ["03F40", "03B10"]
level: undergrad
summary: 표준 모형 𝔑 에서 참인 산술의 문장의 괴델 수 전체는 𝔑 에서 정의가능하지 않다. 자유변수가 많아야 x₁ 인 논리식 B 마다, 대각화 보조정리로 "B 는 내 괴델 수를 가지지 않는다"를 말하는 문장을 만들면 그 문장이 참인 것과 B 가 그 괴델 수에서 참인 것이 엇갈린다. 따라서 그 집합은 계산 가능 열거 집합도 결정가능 집합도 아니다.
requires: [diagonal-lemma, diagonal-function, definable-relation-in-standard-model, representable-function-and-relation, structure-for-a-language, nonstandard-model-of-arithmetic, godel-numbering-of-strings, free-variables-and-sentences, substitution-of-closed-terms, satisfaction-depends-on-free-variables, computably-enumerable-set, decidable-set-and-relation, basic-facts-provable-in-q, robinson-arithmetic, axiomatizable-theory]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Undefinability of Truth 절, Theorem tarski 와 그 증명, 그 뒤의 설명, content/incompleteness/incompleteness-provability/tarski-thm.tex:78–115"
    checked: original
    note: "(1)의 첫 문장은 출처 Theorem tarski 'The set of true sentences of arithmetic is not definable in arithmetic.'(82–85행)이다. 출처의 증명(87–95행)은 D(x) 가 그 집합을 정의한다고 하고 대각화 보조정리로 Q ⊢ A ↔ ¬D(⌜A⌝) 인 A 를 잡아 'and hence N ⊨ A ↔ ¬D(⌜A⌝)' 로 모순을 얻는다(89–94행). 이 항목은 이 논법을 모든 논리식 B 에 대해 그 B 가 틀리는 문장을 적어 주는 꼴((1)의 둘째 문장)로 진술하고, 𝔑 에서의 참은 대각화 보조정리의 (4)로 얻는다. 출처는 78–80행에서 '𝖰 에서 도출되는 문장의 괴델 수 전체가 정의가능하다'는 앞 연습문제(73–76행)에 이어 참인 문장 전체에 같은 물음을 던진다. 예시 '𝖰 에서 도출되는 문장의 괴델 수 전체와 견주기'는 이 대비를 적은 것이다. 출처는 97–115행에서 타르스키가 이 분석을 'a more general philosophical notion of truth' 에 적용했다고 적고, 대각 함수를 표현할 만큼 강한 언어의 술어 T(x) 마다 'X if and only if not T(‘X’)' 인 문장을 만들 수 있다고 설명한다(107–109행)."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Consistent Extensions of Q are Undecidable 절, Corollary, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:75–81"
    checked: original
    note: "출처는 'true arithmetic' 을 표준 해석에서 참인 산술의 문장 전체로 두고 'True arithmetic is not decidable.'(79–81행)을 𝖰 를 품는 무모순 이론이 결정가능하지 않다는 정리의 따름으로 진술한다. (2)의 '결정가능 집합이 아니다'는 같은 결론을 (1)과 정의가능성으로 얻은 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(로서 정리의 n = 0 경우를 출처와 대조, 참인 산술의 두 따름을 괴델 (4)(5)에서 따라감)"
---

:::statement
$L_A$, $\mathbb{Z}_{\ge 0}$, 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\mathfrak{N}$에서 정의가능하다는 것은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이며, 대각 함수 $\operatorname{dg}$는 [[diagonal-function|대각 함수는 원시 재귀이다]]의 것이고, 대각화 보조정리의 $D$, $A$는 [[diagonal-lemma|대각화 보조정리]]의 것이며, 결정가능 집합과 계산 가능 열거 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]과 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다.

$\mathfrak{N}$에서 참인 $L_A$-문장의 괴델 수 전체의 집합
$$
\{\ulcorner A \urcorner : A \in \mathrm{Sent}_{L_A},\ \mathfrak{N} \models A\}
$$
에 대해 다음이 성립한다.

1. (타르스키 정리) 이 집합은 $\mathfrak{N}$에서 정의가능하지 않다. 더 자세히, $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식 $B$와 $\operatorname{dg}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $D$가 주어졌을 때, 대각화 보조정리를 $D$와 $\neg B$에 써서 얻는 문장 $A$와 $a = \ulcorner A \urcorner$에서 $\mathfrak{N} \models A$인 것은 정확히 $\mathfrak{N} \not\models B(\underline{a}/x_1)$일 때이다. 그래서 $B$는 수 $a$에서 이 집합을 잘못 정의한다.
2. (계산 가능하지 않다) 이 집합은 계산 가능 열거 집합이 아니고, 따라서 결정가능 집합도 아니다.
:::

:::english
Let $T$ be the set of Gödel numbers of $L_A$-sentences true in $\mathfrak{N}$. (1) (Tarski) $T$ is not definable in $\mathfrak{N}$: for every formula $B$ with free variables among $x_1$, the diagonal sentence $A$ for $\neg B$, with $a = \ulcorner A \urcorner$, is true in $\mathfrak{N}$ exactly when $B(\underline{a}/x_1)$ is not, so $B$ fails to define $T$ at $a$. (2) Hence $T$ is not computably enumerable, and in particular not decidable.
:::

## 직관

$B$가 "괴델 수가 $x_1$인 문장은 참이다"를 말한다고 해 봅시다. 대각화 보조정리는 "$B$는 내 괴델 수에서 거짓이다", 곧 "나는 참이 아니다"를 말하는 문장 $A$를 줍니다. $A$가 참이면 $A$가 말하는 대로 $B$는 $A$의 괴델 수에서 거짓이어야 하고, $A$가 거짓이면 $B$는 $A$의 괴델 수에서 참이어야 합니다. 어느 쪽이든 $B$는 $A$에서 틀립니다. 거짓말쟁이의 역설과 같은 꼴이지만 여기서는 역설이 아니라 "그런 $B$는 없다"는 정리가 됩니다.

[[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]가 "도출된다"를 말하는 논리식으로 "나는 도출되지 않는다"를 만든 것과 같은 논법인데, 여기서는 도출 대신 $\mathfrak{N}$에서의 참을 다룹니다. 도출되는 문장의 괴델 수 전체는 정의가능하므로, 둘을 견주면 "참"과 "도출된다"가 다르다는 것이 나옵니다.

## 증명

:::idea
$B$에 대각화 보조정리를 써서 $\mathfrak{N}$에서 "$A$가 참이다"와 "$B(\underline{a}/x_1)$이 거짓이다"가 같아지는 $A$를 얻는다. $B$가 그 집합을 정의한다면 "$B(\underline{a}/x_1)$이 참이다"는 "$A$가 참이다"와 같아야 하므로 어긋난다. (2)는 계산 가능 열거 집합이 정의가능하다는 것과 (1)이다.
:::

:::proof
**(1)** $B$가 $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식이면 $\operatorname{FV}(\neg B) \subseteq \{x_1\}$이고, $\operatorname{dg}$를 표현하는 $D$가 있다는 것은 [[diagonal-lemma|대각화 보조정리]]의 진술 머리말에 있다. 대각화 보조정리의 (1)에 의해 $A$는 $L_A$-문장이고, 그 (4)와 대입의 정의 $(\neg C)(t/x) = \neg\, C(t/x)$에 의해 $\mathfrak{N} \models A$인 것은 정확히 $\mathfrak{N} \models \neg\, B(\underline{a}/x_1)$일 때이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)에 의해 $B(\underline{a}/x_1)$은 $L_A$-문장이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(ii)에 의해 이것은 정확히 $\mathfrak{N} \not\models B(\underline{a}/x_1)$일 때이다. 이것이 둘째 문장이다.

$B$가 그 집합을 $\mathfrak{N}$에서 정의한다고 하자. 정의에 의해 $a$가 그 집합의 원소인 것은 정확히 $\mathfrak{N} \models B(\underline{a}/x_1)$일 때이다. 한편 $a$가 그 집합의 원소이면 $a = \ulcorner C \urcorner$이고 $\mathfrak{N} \models C$인 $L_A$-문장 $C$가 있으며, [[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)에 의해 $C = A$이다. 거꾸로 $\mathfrak{N} \models A$이면 $a$는 원소이다. 그래서 $a$가 원소인 것은 정확히 $\mathfrak{N} \models A$일 때이고, $\mathfrak{N} \models A$인 것은 정확히 $\mathfrak{N} \models B(\underline{a}/x_1)$일 때가 된다. 둘째 문장과 함께 $\mathfrak{N} \models B(\underline{a}/x_1)$인 것이 정확히 $\mathfrak{N} \not\models B(\underline{a}/x_1)$일 때가 되어 어긋난다. 그래서 그 집합을 정의하는 $B$는 없다.

**(2)** 그 집합이 계산 가능 열거 집합이면 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (4)에 의해 $\mathfrak{N}$에서 정의가능하므로 (1)과 어긋난다. 결정가능 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이므로, 그 집합은 결정가능 집합도 아니다.
:::

## 예시와 반례

:::example[𝖰 에서 도출되는 문장의 괴델 수 전체와 견주기]
[[robinson-arithmetic|로빈슨 산술]] $\mathsf{Q}$는 유한집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 결정가능하고, [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (4)에 의해 $\mathsf{Q}$에서 도출되는 $L_A$-문장의 괴델 수 전체는 $\mathfrak{N}$에서 정의가능합니다. (1)에 의해 $\mathfrak{N}$에서 참인 $L_A$-문장의 괴델 수 전체는 정의가능하지 않으므로 두 집합은 다릅니다. 로빈슨 산술의 (3)에 의해 $\mathsf{Q}$에서 도출되는 $L_A$-문장은 모두 참이므로, 참이지만 $\mathsf{Q}$에서 도출되지 않는 $L_A$-문장이 있다는 것이 나옵니다. 같은 논법은 $\mathfrak{N}$을 모형으로 갖는 결정가능한 문장 집합 어느 것에나 쓰입니다.
:::

:::counterexample[문장마다 따로 고른 논리식은 그 문장의 참을 맞힌다]
(1)은 모든 $L_A$-문장에서 한꺼번에 맞는 하나의 $B$가 없다는 것입니다. 문장 하나 $C$와 $c = \ulcorner C \urcorner$를 고정하면, $\mathfrak{N} \models C$일 때 $B_C = (x_1 \doteq \underline{c})$, $\mathfrak{N} \not\models C$일 때 $B_C = \bot$으로 두면 $B_C$는 $c$에서 참을 맞힙니다. 실제로 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)과 로빈슨 산술의 (3)에 의해 $\mathfrak{N} \models \underline{n} \doteq \underline{c}$인 것은 정확히 $n = c$일 때이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(i)에 의해 $\mathfrak{N} \not\models \bot$입니다. 그래서 $\mathfrak{N} \models B_C(\underline{c}/x_1)$인 것은 정확히 $\mathfrak{N} \models C$일 때입니다. 하지만 $B_C$는 $C$의 참에 따라 고른 것이고, 모든 문장에 대해 이렇게 고르는 일을 하나의 논리식으로 묶을 수는 없다는 것이 (1)입니다.
:::

## 확인 질문

:::check[참인 문장의 괴델 수 전체의 여집합은 $\mathfrak{N}$에서 정의가능한가?]
아닙니다. 여집합을 $B$가 정의하면 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (3)에 의해 $\neg B$가 여집합의 여집합, 곧 원래 집합을 정의하게 되어 (1)과 어긋납니다. 여집합에는 거짓인 문장의 괴델 수와 문장의 괴델 수가 아닌 수가 함께 들어 있습니다.
:::

:::check[(1)의 증명은 $\mathsf{Q}$의 도출을 어디에 쓰는가?]
직접 쓰지는 않습니다. 증명이 쓰는 것은 대각화 보조정리의 (4), 곧 $\mathfrak{N}$에서의 참뿐입니다. 다만 그 (4)는 $\mathsf{Q}$에서의 동치 (3)과 $\mathfrak{N}$이 $\mathsf{Q}$의 모형이라는 것으로 증명되었고, $\operatorname{dg}$를 표현하는 $D$가 있다는 것도 $\mathsf{Q}$에서의 표현가능성입니다.
:::

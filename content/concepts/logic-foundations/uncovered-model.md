---
title: 덮이지 않은 모형
title_en: Uncovered Model
aliases: [덮이지 않은 모형의 존재, 닫힌 항의 값이 아닌 원소, uncovered model, model that is not covered]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 언어 L 에 속하지 않는 상수 기호가 있고 L 의 문장의 집합 Γ 가 정의역이 무한인 모형을 가지면, Γ 는 정의역이 가산 무한이고 덮이지 않은 L-구조, 곧 어떤 닫힌 L-항의 값도 아닌 원소를 갖는 모형을 갖는다. 새 상수 c 와 모든 닫힌 L-항 t 에 대한 ¬ c ≐ t 를 더한 집합에 콤팩트성 정리를 쓰고 L 로 축소한다. 그래서 산술의 표준 모형에서 참인 문장 전체도 덮이지 않은 모형을 갖는다.
requires: [first-order-language, string-of-symbols, term-and-first-order-formula, unique-readability-of-first-order-formulas, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, reduct-and-expansion-of-structures, validity-and-entailment-first-order, isomorphic-structures, compactness-theorem, downward-lowenheim-skolem-theorem, sentences-about-size, nonstandard-model-of-arithmetic, finite-set, subset-of-finite-set, image-of-finite-set, injective-surjective-bijective, countably-infinite-set, natural-numbers-are-infinite]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, 첫째 예, content/first-order-logic/completeness/compactness.tex:91–121; Covered Structures for First-order Languages 절, 닫힌 항의 값과 Covered structure 의 정의, 예와 문제, content/first-order-logic/syntax-and-semantics/covered-structures.tex:17–70; Models of Arithmetic 장, Standard Models of Arithmetic 절, Proposition prop:standard-domain, content/model-theory/models-of-arithmetic/standard-models.tex:25–41; Non-Standard Models 절, content/model-theory/models-of-arithmetic/non-standard-models.tex:34–47, 78–113"
    checked: original
    note: "출처의 예(compactness.tex:91–121)는 이론 Γ 의 모든 모형이 덮인 구조인지 묻고, Γ 가 무한 모형을 가지면 그렇지 않다는 것을 콤팩트성으로 보인다. Γ 의 언어에 없는 상수 c 를 잡고 Δ = {c ≠ t : t ∈ Trm[L]} 로 둔 뒤, Γ ∪ Δ 의 유한 부분집합 Γ′ ∪ Δ′ 에서 Δ′ 에 나오는 유한 개의 항이 가리키지 않는 원소 a 를 무한 모형 M 에서 잡아 c 를 a 로 해석하면 Γ′ ∪ Δ′ 의 모형이 된다고 하고, 콤팩트성으로 얻은 모형은 c 의 값이 어떤 항의 값과도 달라 덮이지 않는다고 한다. 이 항목의 (2)와 같은 길이다. 출처는 t 가 Trm[L] 전체를 지나게 적는데, 변수가 나오는 항 t 에서 c ≠ t 는 문장이 아니다. 이 항목은 닫힌 L-항만 쓴다. 출처는 'Since Δ′ is finite, it can contain only finitely many terms' 라는 한 문장 뒤에 그 항들이 가리키지 않는 원소 a 를 잡는다. 이 항목은 그 두 걸음을 t 를 ¬ c ≐ t 로 보내는 함수가 단사라는 것(유일한 읽기)과 유한집합의 상으로 보인다. 출처의 결론은 콤팩트성이 주는 모형이 Γ 의 모형이라는 것이고, 이 항목은 L 로 축소해 L-구조를 얻으며, Γ_∞ 를 더해 정의역이 가산 무한인 것도 함께 얻는다. covered-structures.tex:31–34 의 정의 'A structure is covered if every element of the domain is the value of some closed term' 은 이 사이트의 대입 보조정리 (6)의 정의와 같다. 같은 파일의 문제(68–70행)는 'Is N, the standard model of arithmetic, covered? Explain.' 이고, 예시 '참인 산술 문장 전체의 덮이지 않은 모형'의 첫 문단이 그 답이다. 그 앞의 예(36–66행)는 모든 수에 상수가 있는 언어에서 정의역 {0, 1, 2, …} 의 구조를 적는다. 예시 '참인 산술 문장 전체의 덮이지 않은 모형'의 첫 문단(𝔑 의 원소가 모두 숫자항의 값이다)은 출처 standard-models.tex:25–41 의 Proposition prop:standard-domain(표준 구조의 정의역은 숫자항의 값 전체이다)을 𝔑 자신에 쓴 것과 같은 사실이다. 셋째 문단의 논증(동형사상이 있으면 덮인 구조가 된다)은 출처 non-standard-models.tex:34–47 의 명제(어떤 n̄ 의 값도 아닌 원소를 가진 L_A-구조는 비표준이다)와 같은 내용, 같은 길이다. 출처 non-standard-models.tex:78–113 은 TA 에 새 상수 c 와 모든 n 에 대한 c ≠ n̄ 를 더한 집합에 콤팩트성 정리를 쓰고 c 를 잊어 가산인 비표준 모형을 얻는다. 이 항목의 (2)를 Θ 에 쓴 이 예시와 같은 길이고, 출처는 숫자항만 쓰며 이 항목은 닫힌 L_A-항 전체를 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 진술 끝의 증명 없는 주장을 (3)으로 올리고 설명 문장 7건과 출처 겹침 5건을 보완"
updated: 2026-12-16
---

:::statement
상수 기호와 언어는 [[first-order-language|1차 언어]]의 것이고, 닫힌 항, $\mathrm{CTrm}_M$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 닫힌 항의 값 $t^{\mathfrak{M}}$, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 덮인 구조는 [[substitution-lemma|대입 보조정리]]의 (6)의 것이다. 무한집합은 [[finite-set]]의 것이고, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어이고 $\Gamma$는 $\mathrm{Sent}_L$의 부분집합이다. 덮인 구조가 아닌 $L$-구조를 **덮이지 않은**(not covered) $L$-구조라 한다. 곧 정의역의 원소 가운데 어떤 닫힌 $L$-항의 값도 아닌 것이 있는 $L$-구조이다.

1. (상수 기호가 없는 언어) $L$에 상수 기호가 없으면 모든 $L$-구조는 덮이지 않는다.
2. (덮이지 않은 모형) $L$에 속하지 않는 상수 기호 $c$가 있고 $\Gamma$가 정의역이 무한집합인 모형을 가지면, $\Gamma$는 정의역이 가산 무한이고 덮이지 않은 $L$-구조를 모형으로 갖는다.

3. (유한한 언어) $L$이 유한집합이면 $L$에 속하지 않는 상수 기호가 있다.
:::

:::english
Let $L$ be a language and $\Gamma \subseteq \mathrm{Sent}_L$. An $L$-structure is **not covered** if some element of its domain is not the value of any closed $L$-term.

1. If $L$ has no constant symbol, every $L$-structure is not covered.
2. If some constant symbol does not belong to $L$ and $\Gamma$ has a model with infinite domain, then $\Gamma$ has a model that is an $L$-structure with countably infinite domain which is not covered.
3. If $L$ is finite, some constant symbol does not belong to $L$.
:::

## 직관

구조의 원소마다 그것을 부르는 닫힌 항이 있으면 덮인 구조입니다. [[completeness-theorem|완전성 정리]]의 증명에서 만드는 몫 구조는 닫힌 $L(\mathfrak{a})$-항의 동치류로 만든 구조여서, 닫힌 $L(\mathfrak{a})$-항의 값으로 덮여 있었습니다. 그렇다면 정의역이 무한인 모형을 갖는 집합 $\Gamma$의 모형은 모두 덮여 있을 수 있을까요? (2)는 아니라고 답합니다.

새 상수 기호 $c$를 더하고 "$c$는 $t$가 아니다"를 모든 닫힌 $L$-항 $t$에 대해 덧붙입니다. 이 문장들의 유한 개는 $t$를 유한 개만 말하므로, 무한 모형에서 그 유한 개의 값과 다른 원소로 $c$를 해석하면 모두 참이 됩니다. [[compactness-theorem|콤팩트성 정리 (1차 논리)]]가 전체의 모형을 주고, 그 모형에서 $c$의 값은 어떤 닫힌 $L$-항의 값도 아닙니다. $c$의 해석을 버려도 이 원소는 정의역에 남으므로, $L$로 축소한 구조는 덮이지 않습니다.

무한 모형이라는 가정은 "유한 개의 값과 다른 원소"를 잡는 데 쓰입니다. 정의역이 유한이면 닫힌 항 유한 개의 값이 정의역을 다 채울 수 있습니다(반례 '모든 모형이 덮인 집합').

## 증명

:::idea
(1)은 닫힌 $L$-항이 없다는 것이다. (3)은 상수 기호 $f^0_n$이 서로 다르고 $\mathbb{N}$이 무한집합이라는 것이다. (2)는 $L' = L \cup \{c\}$에서 $\Delta = \Gamma \cup \Gamma_\infty \cup \{\neg\, c \doteq t : t \in \mathrm{CTrm}_L\}$이 유한 만족가능함을 보이고 콤팩트성 정리를 쓴 뒤 $L$로 축소한다.
:::

:::hint
유한 부분집합 $\Delta'$에 $\neg\, c \doteq t$로 나오는 $t$의 집합 $T'$이 유한집합이라는 것은, $t$를 $\neg\, c \doteq t$로 보내는 함수가 단사라는 것([[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (5))에서 온다. $T'$의 값 전체가 유한집합이므로 무한인 정의역에 그 밖의 원소가 있다.
:::

:::proof
**(1)** [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $L$에 상수 기호가 없으면 $\mathrm{CTrm}_L = \emptyset$이다. $L$-구조의 정의역은 공집합이 아니므로([[structure-for-a-language|L-구조]]) 원소 $a$를 가지며, $a$는 어떤 닫힌 $L$-항의 값도 아니다.

**(3)** $L$이 유한집합이고 모든 상수 기호가 $L$에 속한다고 하자. [[first-order-language|1차 언어]]의 (2)에 의해 $n$을 $f^0_n$으로 보내는 함수 $\varphi : \mathbb{N} \to L$은 단사이다($f^0_n = f^0_m$이면 쌍 $(0, n)$과 $(0, m)$이 같다). 상 $\varphi(\mathbb{N}) \subseteq L$은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 공역을 $\varphi(\mathbb{N})$으로 둔 $\varphi$는 전단사이므로 [[finite-set]]의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 된다. 이것은 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (1)과 어긋난다.

**(2)** $L' = L \cup \{c\}$는 언어이다. 항과 1차 논리식의 (4)에 의해 $\mathrm{CTrm}_L \subseteq \mathrm{CTrm}_{L'}$이고 $\langle c \rangle$은 닫힌 $L'$-항이므로, $t \in \mathrm{CTrm}_L$마다 $\neg\, c \doteq t$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)와 (4)에 의해 $L'$-문장이다. 같은 항목의 (1)과 [[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $\Gamma \cup \Gamma_\infty \subseteq \mathrm{Sent}_{L'}$이다.
$$
\begin{aligned}
\Delta = {}&\Gamma \cup \Gamma_\infty \\
&\cup \{\neg\, c \doteq t : t \in \mathrm{CTrm}_L\}
\end{aligned}
$$
으로 둔다.

*유한 만족가능.* $\mathfrak{M}$이 정의역 $D$가 무한집합인 $\Gamma$의 모형이라 하자. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $\mathfrak{M}$은 $L$-구조로 잡을 수 있고, 크기를 말하는 문장의 (8)에 의해 $\mathfrak{M} \models \Gamma_\infty$이다. $\Delta'$을 $\Delta$의 유한 부분집합이라 하고, $T' = \{t \in \mathrm{CTrm}_L : \neg\, c \doteq t \in \Delta'\}$으로 두자.

$t$를 $\neg\, c \doteq t$로 보내는 함수 $g : \mathrm{CTrm}_L \to \mathrm{Sent}_{L'}$은 단사이다. $\neg\, c \doteq t = \neg\, c \doteq t'$이면 [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (5)의 (iii)에 의해 $c \doteq t = c \doteq t'$이고, 같은 (5)의 (ii)에 의해 $t = t'$이기 때문이다. $g(T') \subseteq \Delta'$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $g(T')$는 유한집합이다. 공역을 $g(T')$로 둔 $g$의 $T'$으로의 제한은 전단사이므로, [[finite-set]]의 (F3), (F4)에 의해 $T'$은 유한집합이다. $t$를 $t^{\mathfrak{M}}$으로 보내는 함수 $\mathrm{CTrm}_L \to D$에 의한 $T'$의 상 $V' = \{t^{\mathfrak{M}} : t \in T'\}$은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다. $D \subseteq V'$이라면 유한집합의 부분집합의 (1)에 의해 $D$가 유한집합이 되므로, $D$에는 $V'$에 들지 않는 원소 $a$가 있다.

[[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 $c$를 $a$로 해석하는 $\mathfrak{M}$의 $L'$으로의 확장 $\mathfrak{M}'$이 있다. 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{M}' \models \Gamma \cup \Gamma_\infty$이다. $t \in T'$이면 같은 (2)의 (i)에 의해 $t^{\mathfrak{M}'} = t^{\mathfrak{M}} \in V'$이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 $\langle c \rangle^{\mathfrak{M}'} = c^{\mathfrak{M}'} = a \notin V'$이므로 두 값이 다르다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 만족은 자유변수의 값으로 정해진다의 (4)의 (ii)에 의해 $\mathfrak{M}' \models \neg\, c \doteq t$이다. $\Delta'$의 원소는 $\Gamma \cup \Gamma_\infty$의 원소이거나 $t \in T'$인 $\neg\, c \doteq t$이므로 $\mathfrak{M}' \models \Delta'$이다. 따라서 $\Delta$는 유한 만족가능하다.

*모형.* [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)에 의해 정의역 $E$가 가산인 $L'$-구조 $\mathfrak{K}'$으로서 $\mathfrak{K}' \models \Delta$인 것이 있다. $\mathfrak{K} = \mathfrak{K}'|_L$로 두고 $b = c^{\mathfrak{K}'}$으로 두자. 구조의 축소와 확장의 (1)과 (2)의 (iii)에 의해 $\mathfrak{K}$는 정의역이 $E$인 $L$-구조이고 $\mathfrak{K} \models \Gamma$, $\mathfrak{K} \models \Gamma_\infty$이다. 크기를 말하는 문장의 (8)에 의해 $E$는 무한집합이고, 가산이므로 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다. $t \in \mathrm{CTrm}_L$이면 $\mathfrak{K}' \models \neg\, c \doteq t$이므로, 위와 같은 항목들에 의해 $t^{\mathfrak{K}'} \ne b$이고, 구조의 축소와 확장의 (2)의 (i)에 의해 $t^{\mathfrak{K}} = t^{\mathfrak{K}'} \ne b$이다. 그래서 $b \in E$는 어떤 닫힌 $L$-항의 $\mathfrak{K}$에서의 값도 아니고, $\mathfrak{K}$는 덮이지 않는다.
:::

## 예시와 반례

:::example[참인 산술 문장 전체의 덮이지 않은 모형]
[[structure-for-a-language|L-구조]]의 (4)의 $L_A$와 산술의 표준 모형 $\mathfrak{N}$을 생각합시다. [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 모든 $n \in \mathbb{Z}_{\ge 0}$은 숫자항 $\underline{n}$의 값이므로 $\mathfrak{N}$은 덮인 구조입니다.

$\mathfrak{N}$에서 참인 $L_A$-문장 전체를 $\Theta$라 합시다. $\mathbb{Z}_{\ge 0}$은 무한집합이고([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (2)), $L_A$는 원소가 다섯인 유한집합이므로 (3)에 의해 $L_A$에 속하지 않는 상수 기호가 있습니다(예컨대 $f^0_2$). 그래서 (2)에 의해 $\Theta$는 정의역이 가산 무한이고 덮이지 않은 $L_A$-구조 $\mathfrak{K}$를 모형으로 갖습니다.

$\mathfrak{K}$는 $\mathfrak{N}$과 동형이 아닙니다. 동형사상 $h$가 $\mathfrak{N}$에서 $\mathfrak{K}$로 간다면, $\mathfrak{K}$의 정의역의 원소는 모두 어떤 $n$의 상 $h(n) = h(\underline{n}^{\mathfrak{N}})$이고, [[isomorphic-structures|구조의 동형]]의 (2)에 의해 이것은 $\underline{n}^{\mathfrak{K}}$여서 $\mathfrak{K}$가 덮인 구조가 되기 때문입니다. 그래서 $\mathfrak{K}$도 산술의 비표준 모형이고, 비표준 모형의 존재를 이 항목으로 다시 얻습니다.
:::

:::counterexample[모든 모형이 덮인 집합]
(2)에는 정의역이 무한인 모형이 있다는 가정이 필요합니다. $d = f^0_1$, $L = \{d\}$, $x = x_1$이고 $\Gamma = \{\forall x\, x \doteq d\}$라 합시다. $\mathfrak{M} \models \Gamma$이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)의 (ii)와 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)에 의해 정의역의 모든 원소 $a$가 $a = d^{\mathfrak{M}}$이고, 그래서 정의역의 모든 원소가 닫힌 항 $d$의 값입니다. $\Gamma$의 모형은 모두 덮인 구조이고, 정의역이 무한인 모형은 없습니다.
:::

## 확인 질문

:::check[$L$에 상수 기호가 없으면 (2)의 결론에서 무엇이 새로운가?]
덮이지 않는다는 것은 새로울 것이 없습니다. (1)에 의해 그런 $L$의 구조는 모두 덮이지 않기 때문입니다. 이때 증명의 $\Delta$에는 $\neg\, c \doteq t$ 꼴의 문장이 없고, 남는 내용은 정의역이 가산 무한인 모형이 있다는 것, 곧 [[downward-lowenheim-skolem-theorem|아래 방향 뢰벤하임–스콜렘 정리]]의 (2)입니다.
:::

:::check[증명에서 $a$를 잡을 때 고르는 것은 몇 번인가?]
유한 부분집합 $\Delta'$ 하나에 대해, $D - V'$이 공집합이 아니라는 것에서 원소 하나를 잡는 것 한 번입니다. 이것은 "$\Delta'$의 모형이 있다"는 존재 명제를 보이는 한 걸음이고, $\Delta'$마다 고른 것을 모아 함수로 만들지 않습니다. 콤팩트성 정리에 넘기는 것은 "모든 유한 부분집합이 만족가능하다"는 명제뿐입니다.
:::

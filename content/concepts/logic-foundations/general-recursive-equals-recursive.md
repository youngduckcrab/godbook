---
title: 일반 재귀 함수와 재귀 함수는 같다
title_en: General Recursive Functions Are Exactly the Recursive Functions
aliases: [일반 재귀 함수와 재귀 함수는 같다, 일반 재귀 함수는 재귀 함수이다, 재귀 함수의 표준형, general recursive functions are the recursive functions, general recursive equals recursive]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 기본 함수에서 합성, 원시 재귀, 정칙인 함수의 최소화만으로 얻는 일반 재귀 함수 전체는 재귀 함수, 곧 전역인 부분 재귀 함수 전체와 같다. 재귀 함수는 클리니 표준형으로 원시 재귀 함수 하나에 정칙인 최소화를 한 번 쓰고 원시 재귀 함수 U 와 합성한 꼴로 쓰이므로, 만드는 도중에 전역이 아닌 부분함수를 거치지 않아도 된다.
requires: [kleene-normal-form-theorem, partial-recursive-function, kleene-t-predicate, unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-function, closure-under-operations, basic-primitive-recursive-functions, primitive-recursive-relation, notation-for-partial-recursive-functions, ackermann-function-is-recursive, code-of-finite-sequence]
sources:
  - ref: open-logic-project-text
    loc: "General Recursive Functions 절, content/computability/recursive-functions/general-recursive-functions.tex:12–39"
    checked: original
    note: "출처는 전역 함수 f(x, z⃗) 가 모든 z⃗ 에 f(x, z⃗) = 0 인 x 를 가질 때 정칙이라 하고(12–14행. 찾는 변수가 첫째 자리이다. 이 사이트에서는 마지막 자리이다), 기본 함수를 품고 합성, 원시 재귀, 정칙인 함수의 제한 없는 찾기에 대해 닫힌 가장 작은 함수 집합을 일반 재귀 함수의 집합으로 정의한다(20–27행). 일반 재귀 함수가 모두 전역이라는 것은 'Clearly' 라 하고(29행), 두 정의가 다르지만 일반 재귀 함수의 집합과 재귀 함수의 집합이 같다고 적고, 그 자리에 증명은 적지 않는다(36–39행). 이 항목의 (1)이 그 주장이고, 증명은 클리니 표준형으로 한다."
  - ref: open-logic-project-text
    loc: "Introduction 절, content/computability/recursive-functions/introduction.tex:46–50"
    checked: original
    note: "출처는 일반 재귀 함수가 계산 가능하고 전역이며, 그 정의가 전역인 부분 재귀 함수를 정확히 특징짓는다고 적는다(46–50행)."
  - ref: open-logic-project-text
    loc: "Computable Functions are Representable in Q 절, content/incompleteness/representability-in-q/comp-representable.tex:16–28"
    checked: original
    note: "출처는 𝖰 의 표현가능성 정리의 증명에서 처치–튜링 논제를 들어 계산 가능한 함수를 일반 재귀 함수로 정하고, 일반 재귀 함수를 기본 함수에서 합성, 원시 재귀, 정칙인 최소화로 정의되는 함수로 다시 적는다(16–21행). 이 항목의 (1)이 있으면 재귀 함수에 대해 같은 길을 갈 수 있다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 표준형과 s-m-n 의 증명 길을 통독하고 출처가 그 자리에 증명을 적지 않는다는 것을 원문으로 확인"
updated: 2026-12-17
---

:::statement
일반 재귀 함수와 그 집합 $\operatorname{GR}$, 규칙의 집합 $R_{\mathrm{reg}}$, 부분 재귀 함수, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, $\llbracket e \rrbracket_k$, $\mathrm{T}_{k,e}$, $\mathrm{G}_{k,e}$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이며, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. $\operatorname{Mn}$, 정칙은 [[unbounded-minimization|최소화]]의 것이고, 부분함수의 합성 $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 표기, $k$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다.

다음이 성립한다.

1. (같다) 일반 재귀 함수 전체의 집합 $\operatorname{GR}$은 재귀 함수 전체의 집합과 같다.
2. (재귀 함수의 표준형) $f$가 $k$자리 재귀 함수이면 $f = \llbracket e \rrbracket_k$인 $k$자리 표기 $e$가 있고, 그런 모든 $e$에서 $(k+1)$자리 원시 재귀 함수 $\mathrm{G}_{k,e}$는 정칙이며
   $$
   f = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))
   $$
   이다. 곧 재귀 함수는 원시 재귀 함수 하나에 정칙인 최소화를 한 번 쓰고 원시 재귀 함수 $\mathrm{U}$와 합성해서 얻는다.
:::

:::english
General recursive functions, $\operatorname{GR}$ and recursive functions are as in "partial recursive functions and recursive functions"; $\llbracket e \rrbracket_k$ and $\mathrm{G}_{k,e}$ are as in "Kleene's normal form theorem".

The following hold.

1. The set $\operatorname{GR}$ of general recursive functions equals the set of recursive functions.
2. If $f$ is a $k$-place recursive function, then $f = \llbracket e \rrbracket_k$ for some $k$-place notation $e$, and for every such $e$ the primitive recursive $(k+1)$-place function $\mathrm{G}_{k,e}$ is regular and $f = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$.
:::

## 직관

일반 재귀 함수의 정의는 최소화를 정칙인 함수에만 허락하므로, 만드는 모든 단계에서 함수가 전역입니다. 부분 재귀 함수는 도중에 어딘가에서 정의되지 않는 부분함수를 거쳐도 되고 끝에서 전역이면 재귀 함수라 부릅니다. 겉보기에는 부분 재귀 쪽이 더 많은 것을 만들 수 있을 것 같지만, (1)은 전역인 결과만 보면 둘이 같다고 말합니다.

까닭은 [[kleene-normal-form-theorem|클리니 표준형 정리]]입니다. 재귀 함수 $f$는 "바른 기록을 찾아 값을 읽는다"는 꼴로 다시 쓸 수 있고, 이때 찾기의 대상인 $\mathrm{G}_{k,e}$는 원시 재귀 함수입니다. $f$가 전역이므로 모든 입력에 기록이 있고, 그래서 이 찾기는 정칙인 함수의 최소화가 됩니다. 원래 $f$를 만든 과정에 전역이 아닌 부분함수가 끼어 있었더라도, 그 과정 전체가 기록의 검사 속으로 들어가 원시 재귀가 됩니다.

## 증명

:::proof
**(2)** $f$는 재귀 함수이므로 부분 재귀 함수이고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $f = \llbracket e \rrbracket_k$인 $k$자리 표기 $e$가 있다. 그런 $e$를 아무것이나 잡자. 같은 항목의 (1)에 의해 $\mathrm{G}_{k,e}$는 원시 재귀 함수이고 $f = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$이다. $f$는 전역이므로 같은 (1)의 마지막 문장에 의해 $\mathrm{G}_{k,e}$는 정칙이다.

**(1)** 일반 재귀 함수가 재귀 함수라는 것은 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (7)이다.

거꾸로 $f$가 $k$자리 재귀 함수라 하고 (2)의 $e$를 잡는다. 같은 항목의 (7)에 의해 $\operatorname{PR} \subseteq \operatorname{GR}$이므로 $\mathrm{G}_{k,e} \in \operatorname{GR}$이고 $\mathrm{U} \in \operatorname{GR}$이다. $\mathrm{G}_{k,e}$는 정칙인 $(k+1)$자리 함수이므로 $(\langle \mathrm{G}_{k,e} \rangle, \operatorname{Mn}(\mathrm{G}_{k,e}))$는 $R_{\mathrm{reg}}$의 규칙이고, $\operatorname{GR}$은 $R_{\mathrm{PR}} \cup R_{\mathrm{reg}}$에 대해 닫혀 있으므로([[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (2)) $\operatorname{Mn}(\mathrm{G}_{k,e}) \in \operatorname{GR}$이다. [[unbounded-minimization|최소화]]의 (4)에 의해 $\operatorname{Mn}(\mathrm{G}_{k,e})$는 $k$자리 함수이다. 그러면 $1$자리 함수 $\mathrm{U}$와 $k$자리 함수 $\operatorname{Mn}(\mathrm{G}_{k,e})$에 대한 $R_{\mathrm{PR}}$의 합성 규칙의 결론은 [[primitive-recursive-function|원시 재귀 함수]]의 합성 $\operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$이고, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (4)에 의해 이것은 부분함수의 합성과 같으므로 (2)에 의해 $f$이다. 다시 닫혀 있음에 의해 $f \in \operatorname{GR}$이다.
:::

## 예시와 반례

:::example[아커만 함수는 일반 재귀 함수이다]
[[ackermann-function-is-recursive|아커만 함수는 재귀 함수이다]]의 (6)에 의해 아커만 함수 $\operatorname{ack}$는 원시 재귀 함수가 아닌 재귀 함수입니다. (1)에 의해 $\operatorname{ack}$는 일반 재귀 함수입니다. 원시 재귀 함수는 합성과 원시 재귀만으로 얻으므로, $\operatorname{ack}$를 일반 재귀 함수로 만드는 데는 정칙인 최소화가 적어도 한 번 필요합니다. (2)는 한 번이면 된다고 말합니다.
:::

:::counterexample[어디서도 정의되지 않는 부분함수의 G]
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에 의해 $\operatorname{den}(u) = \emptyset$인 $1$자리 표기 $u$가 있습니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket u \rrbracket_1 = \emptyset$이므로, 같은 항목의 (1)에 의해 $\mathrm{T}_1(u, x, s)$인 $x$, $s$가 없고 $\mathrm{G}_{1,u}$는 값이 늘 $1$인 $2$자리 함수입니다. 이 함수는 정칙이 아니므로 $R_{\mathrm{reg}}$의 규칙에 쓸 수 없고, 실제로 [[unbounded-minimization|최소화]]의 (2)에 의해 $\operatorname{Mn}(\mathrm{G}_{1,u}) = \emptyset$이고, 이것은 전역이 아니어서 일반 재귀 함수가 아닙니다. (2)는 $f$가 전역일 때만 $\mathrm{G}_{k,e}$가 정칙이라고 말합니다.
:::

## 확인 질문

:::check[부분 재귀 함수는 모두 일반 재귀 함수인가?]
아닙니다. 일반 재귀 함수는 모두 전역이지만([[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (7)), 예를 들어 위의 $\llbracket u \rrbracket_1 = \emptyset$은 부분 재귀 함수이고 전역이 아닙니다. (1)이 말하는 것은 전역인 부분 재귀 함수, 곧 재귀 함수만 일반 재귀 함수라는 것입니다.
:::

:::check[(2)에서 원시 재귀 함수 U 를 합성하지 않고 Mn(G) 만으로 f 를 얻을 수는 없는가?]
(2)의 $\operatorname{Mn}(\mathrm{G}_{k,e})$의 값은 가장 작은 기록 $s$ 자체이지 $f$의 값이 아닙니다. 기록에서 값을 꺼내는 $\mathrm{U}$가 필요합니다. 예를 들어 $f$가 늘 $0$인 $1$자리 함수이면 기록 $s$는 길이가 $1$ 이상인 기호열의 부호이므로 [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $s \ne 0$이고, $\operatorname{Mn}(\mathrm{G}_{1,e})$는 $f$와 다릅니다.
:::

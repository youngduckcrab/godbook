---
title: 특성함수의 표기를 얻는 방법은 없다
title_en: No Effective Passage from Domains to Characteristic Functions
aliases: [결정가능한 계산 가능 열거 집합의 특성함수를 고르게 얻을 수 없다, no uniform decision procedure, no effective way to find a characteristic function]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 계산 가능 열거 집합의 수 e 를 받아, 그 집합이 결정가능 집합이기만 하면 특성함수의 수를 내놓는 부분 재귀 함수는 없다. 정의역이 공집합이거나 {0} 인 e 만 보아도 그렇다. 그런 함수 f 가 있다고 하면, f 가 0 을 원소가 아니라고 답할 때만 0 에서 정의되는 부분함수를 자기 자신의 표기로 만들어 f 의 답을 틀리게 할 수 있다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, domain-of-a-numbered-partial-function, decidable-set-and-relation, partial-recursive-function, universal-partial-recursive-function, basic-primitive-recursive-functions, unbounded-minimization, kleene-fixed-point-theorem, primitive-recursive-relation, kleene-t-predicate, s-m-n-theorem, pairing-on-nonnegative-integers]
sources:
  - ref: open-logic-project-text
    loc: "Applying the Fixed-Point Theorem 절, 정리와 증명, content/computability/computability-theory/application-fixed-point.tex:21–68; Computably Enumerable Sets not Closed under Complement 절, content/computability/computability-theory/complement-ce.tex:28–42"
    checked: original
    note: "출처의 정리는 W_e 가 계산 가능하면 f(e) 가 정의되고 φ_{f(e)} 가 그 특성함수인 부분 계산 가능 함수 f 가 없다는 것이다(28–32행). 이 항목의 (2)가 그 정리이고, 증명은 출처의 것을 따른다(34–68행). 출처의 증명은 W_e 가 ∅ 이거나 {0} 인 e 를 만드는데 그것을 진술에 올린 것이 (1)이다. 출처의 진술은 f 를 부분 계산 가능 함수라 하고 증명은 'Let f be any computable function' 으로 시작한다(35행). 이 항목의 증명은 f 가 정의되지 않는 경우를 함께 다룬다. 예시 '여집합의 수까지 주면 고르게 얻을 수 있다'의 찾기는 출처가 집합과 여집합이 모두 계산 가능 열거 집합이면 계산 가능하다는 것을 보일 때 쓰는 h(x) = μs (T(d, x, s) ∨ T(e, x, s)) 와 같다(complement-ce.tex 28–42행)."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $1$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이며, $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. 결정가능 집합과 특성함수 $\chi_A$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $f$가 $1$자리 부분 재귀 함수라 하자.

다음이 성립한다.

1. (틀리는 자리) $\operatorname{dmn}(e) = \emptyset$이거나 $\operatorname{dmn}(e) = \{0\}$이고, 다음이 성립하지 않는 $1$자리 표기 $e$가 있다.
   $$
   \begin{gathered}
   f \text{가 } \langle e \rangle \text{에서 정의되고} \\
   \llbracket f(e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)} \text{이다.}
   \end{gathered}
   $$
2. (고르게 얻을 수 없다) 따라서 "$\operatorname{dmn}(e)$가 결정가능 집합인 모든 수 $e$에서 $f$가 $\langle e \rangle$에서 정의되고 $\llbracket f(e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$이다"를 만족하는 $1$자리 부분 재귀 함수 $f$는 없다.
:::

:::english
$\llbracket e \rrbracket_1$ is as in "Kleene's normal form theorem", $1$-place notations are as in "notation for partial recursive functions", and $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function". Decidable sets and the characteristic function $\chi_A$ are as in "recursive relations and decidable sets", and partial recursive functions are as in "partial recursive functions and recursive functions". Let $f$ be a $1$-place partial recursive function.

The following hold.

1. (Where it fails) There is a $1$-place notation $e$ such that $\operatorname{dmn}(e) = \emptyset$ or $\operatorname{dmn}(e) = \{0\}$, and such that the following fails: $f$ is defined at $\langle e \rangle$ and $\llbracket f(e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$.
2. (No uniform way) Hence there is no $1$-place partial recursive function $f$ with the property "for every number $e$ such that $\operatorname{dmn}(e)$ is decidable, $f$ is defined at $\langle e \rangle$ and $\llbracket f(e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$".
:::

## 직관

어떤 점쟁이가 "프로그램의 번호만 말해 주면, 그 프로그램이 어디서 멈추는지 알려 주는 표를 만들어 주겠다"고 합니다. 그것도 그런 표가 있는 프로그램에 대해서만 맞히면 된다고 합니다. 점쟁이를 틀리게 하려면, 점쟁이가 자기에 대해 뭐라고 말하는지 듣고 반대로 하는 프로그램을 만들면 됩니다. 이 프로그램은 $0$에서만 움직입니다. 점쟁이가 준 표가 "$0$에서 멈추지 않는다"고 하면 $0$에서 멈추고, 그 밖의 경우에는 멈추지 않습니다. 점쟁이에게 자기 번호를 말해야 하므로 자기 번호를 알아야 하고, 그것을 [[kleene-fixed-point-theorem|클리니의 고정점 정리]]가 해 줍니다.

여기서 만든 집합은 $\emptyset$이나 $\{0\}$입니다. 둘 다 아주 쉬운 결정가능 집합입니다. 어려운 것은 집합이 아니라, 정의역으로 주어진 수 $e$를 보고 둘 가운데 어느 쪽인지 알아내는 일입니다.

## 증명

:::idea
$f$가 자기 자신의 표기에 대해 낸 답을 $0$에서 계산해 보고, 그 답이 $0$일 때만 $0$에서 정의되는 부분함수를 만든다.
:::

:::hint
$g(x, y)$가 정의되는 것이 정확히 "$y = 0$이고, $f(x)$와 $\llbracket f(x) \rrbracket_1(0)$이 정의되며 그 값이 $0$"일 때가 되도록 최소화로 $g$를 만든다.
:::

:::proof
[[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** $f$가 $\langle x \rangle$에서 정의되고 $\llbracket f(x) \rrbracket_1$이 $\langle 0 \rangle$에서 정의될 때만 정의되고 그때 값이 $p(x) = \llbracket f(x) \rrbracket_1(0)$인 $1$자리 부분함수를 $p$라 하자. $p = \operatorname{Comp}_1(\operatorname{Univ}_1, f, \operatorname{Const}^1_0)$이므로 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)과 PRec의 (4), (1)에 의해 부분 재귀 함수이다. $p$가 $\langle x \rangle$에서 정의될 때만 정의되고 그때 값이 $q(x, y, z) = p(x) + y$인 $3$자리 부분함수 $q$도 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)와 PRec의 (5), (1)에 의해 부분 재귀 함수이다. $g = \operatorname{Mn}(q)$로 두면 PRec의 (1)에 의해 $g$는 $2$자리 부분 재귀 함수이다.

$g$가 정의되는 곳을 [[unbounded-minimization|최소화]]의 정의로 따진다. $q(x, y, z)$는 $z$에 관계없다. $p$가 $\langle x \rangle$에서 정의되지 않으면 $q$는 어떤 $\langle x, y, z \rangle$에서도 정의되지 않으므로 $g$는 $\langle x, y \rangle$에서 정의되지 않는다. $p$가 $\langle x \rangle$에서 정의되고 $p(x) + y \ne 0$이면 $q(x, y, z) = 0$인 $z$가 없으므로 $g$는 정의되지 않는다. $p(x) + y = 0$, 곧 $p(x) = 0$이고 $y = 0$이면 $z = 0$에서 $q(x, y, 0) = 0$이므로 $g(x, y) = 0$이다. 그래서 $g$가 $\langle x, y \rangle$에서 정의되는 것은 정확히 $y = 0$이고 $p$가 $\langle x \rangle$에서 정의되며 $p(x) = 0$일 때이다.

[[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (1)을 $n = 1$로 $g$에 써서 $1$자리 표기 $e$를 얻는다. $y \in \operatorname{dmn}(e)$인 것은 정확히 $g$가 $\langle e, y \rangle$에서 정의될 때이므로, $p$가 $\langle e \rangle$에서 정의되고 $p(e) = 0$이면 $\operatorname{dmn}(e) = \{0\}$이고 아니면 $\operatorname{dmn}(e) = \emptyset$이다.

$f$가 $\langle e \rangle$에서 정의되고 $\llbracket f(e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$라 하자. $\chi_{\operatorname{dmn}(e)}$는 전역이므로 $p$는 $\langle e \rangle$에서 정의되고 $p(e) = \chi_{\operatorname{dmn}(e)}(0)$이다. $p(e) = 0$이면 $\operatorname{dmn}(e) = \{0\}$이므로 $\chi_{\operatorname{dmn}(e)}(0) = 1$이고, $p(e) \ne 0$이면 $\operatorname{dmn}(e) = \emptyset$이므로 $\chi_{\operatorname{dmn}(e)}(0) = 0$이다. 어느 경우에나 $p(e) = \chi_{\operatorname{dmn}(e)}(0)$과 어긋난다.

**(2)** $\emptyset$과 $\{0\}$은 결정가능 집합이다. 특성함수가 차례로 $\operatorname{Const}^1_0$과, "$x = 0$"인 원시 재귀 관계([[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3))의 특성함수이기 때문이다. 그래서 (1)의 $e$에서 $\operatorname{dmn}(e)$는 결정가능 집합이고 $f$는 그 $e$에서 요구를 만족하지 않는다.
:::

## 예시와 반례

:::example[몇 가지 f 가 틀리는 자리]
(1)의 증명이 주는 $e$를 $f$마다 따라가 봅니다.
- $f$가 어디서도 정의되지 않으면 $\operatorname{dmn}(e) = \emptyset$이고, $f$는 답을 내지 않아 틀립니다.
- 모든 $x$에서 $\llbracket f(x) \rrbracket_1 = \operatorname{Const}^1_0$이면, 곧 늘 "공집합"이라고 답하면 $p(e) = 0$이므로 $\operatorname{dmn}(e) = \{0\}$입니다.
- 모든 $x$에서 $\llbracket f(x) \rrbracket_1 = \chi_{\{0\}}$이면, 곧 늘 "$\{0\}$"이라고 답하면 $p(e) = 1$이므로 $\operatorname{dmn}(e) = \emptyset$입니다.
:::

:::example[여집합의 수까지 주면 고르게 얻을 수 있다]
수 $d$, $e$가 $\operatorname{dmn}(d) = \mathbb{Z}_{\ge 0} - \operatorname{dmn}(e)$를 만족하면 특성함수의 표기를 $\langle d, e \rangle$에서 원시 재귀 함수로 얻을 수 있습니다. "$\mathrm{T}_1(e, x, s)$이거나 $\mathrm{T}_1(d, x, s)$"인 가장 작은 $s$를 찾아, $\mathrm{T}_1(e, x, s)$이면 $1$을, 아니면 $0$을 값으로 하는 $3$자리 부분함수 $h(d, e, x)$는 [[kleene-t-predicate|클리니의 T 관계]]의 (1)과 부분 재귀 함수와 재귀 함수의 (6), (1)에 의해 부분 재귀 함수입니다. $\mathrm{T}_1$은 클리니의 T 관계의 것입니다. [[s-m-n-theorem|s-m-n 정리]]의 (5)가 주는 $2$자리 원시 재귀 함수 $\sigma$에서, 여집합의 가정이 성립하는 모든 $d$, $e$에 대해 $\llbracket \sigma(d, e) \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$입니다. $x$는 두 집합 가운데 정확히 하나에 들어 찾기가 끝나기 때문입니다.
:::

:::counterexample[재귀가 아니어도 되는 f]
$f$가 부분 재귀 함수라는 가정을 빼면 (2)의 요구를 만족하는 함수가 있습니다. $\operatorname{dmn}(e)$가 결정가능 집합이면 $\chi_{\operatorname{dmn}(e)}$는 $1$자리 재귀 함수이므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $\llbracket d \rrbracket_1 = \chi_{\operatorname{dmn}(e)}$인 수 $d$가 있습니다. 그런 가장 작은 $d$를 $f(e)$로 두고, $\operatorname{dmn}(e)$가 결정가능 집합이 아니면 $f$를 $\langle e \rangle$에서 정의하지 않으면 됩니다. (2)에 의해 이 $f$는 부분 재귀 함수가 아닙니다. $e$마다 답이 있어도 답을 $e$에서 계산할 수는 없습니다.
:::

## 확인 질문

:::check[(2)에서 요구를 "dmn(e) 가 원소가 하나인 집합인 모든 e" 로 줄이면 결론이 달라지는가?]
달라집니다. $\operatorname{dmn}(e)$의 원소가 하나뿐이라는 것을 알면 그 원소 $a$를 찾아 "$x = a$"의 특성함수를 만들 수 있습니다. $\langle e, x \rangle$에서 $\mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z))$인 가장 작은 $z$를 찾아 $\operatorname{left}(z) = x$이면 $1$, 아니면 $0$을 내는 $2$자리 부분함수는 부분 재귀 함수이고, s-m-n 정리의 (5)가 그 표기를 $e$에서 원시 재귀 함수로 줍니다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것입니다. (1)의 증명은 공집합일 수도 있다는 것을 씁니다.
:::

:::check[f 를 1자리 재귀 함수로 한정하면 증명이 어떻게 줄어드는가?]
$f$가 늘 정의되므로 $p$가 $\langle x \rangle$에서 정의되지 않는 까닭은 $\llbracket f(x) \rrbracket_1$이 $\langle 0 \rangle$에서 정의되지 않는 것 하나뿐입니다. 나머지는 그대로입니다. 예를 들어 $f(x) = 0$이면 $\llbracket f(x) \rrbracket_1 = \emptyset$이므로 $p$는 어디서도 정의되지 않고 $\operatorname{dmn}(e) = \emptyset$입니다. $\llbracket 0 \rrbracket_1 = \emptyset$은 전역이 아니어서 특성함수가 아니므로 $f$는 $e$에서 틀립니다.
:::

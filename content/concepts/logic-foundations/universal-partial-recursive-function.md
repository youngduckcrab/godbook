---
title: 보편 부분 재귀 함수
title_en: The Universal Partial Recursive Function
aliases: [보편 부분 재귀 함수, 보편 함수, 만능 함수, universal partial recursive function, universal function]
kind: theorem
field: logic-foundations
msc: ["03D10", "03D20"]
level: undergrad
proof: full
summary: k ≥ 0 마다, 첫 인자 e 와 나머지 k개의 인자에서 수 e 가 정하는 k자리 부분함수 ⟦e⟧_k 의 값을 주는 (k+1)자리 부분함수 Univ_k 를 정한다. Univ_k 는 부분 재귀 함수이고, 모든 k자리 부분 재귀 함수는 Univ_k 의 첫 인자를 어떤 표기로 고정한 것과 같다. 곧 하나의 부분 재귀 함수가 k자리 부분 재귀 함수 전체를 계산한다. Univ_k 는 전역이 아니다.
requires: [kleene-normal-form-theorem, kleene-t-predicate, partial-recursive-function, unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, notation-for-partial-recursive-functions]
sources:
  - ref: open-logic-project-text
    loc: "The Universal Partial Computable Function 절, content/computability/computability-theory/universal-part-function.tex:12–40"
    checked: original
    note: "출처는 Un(e, x) 가 부분 계산 가능 함수이고 모든 부분 계산 가능 함수 f 에 어떤 e 가 있어 모든 x 에서 f(x) 와 Un(e, x) 가 같은 곳에서 정의되고 같은 값이라는 정리를 한 변수 꼴로 진술하고(12–21행), 증명으로 Un(e, x) 를 U(μs T(e, x, s)) 로 정의하면 된다고만 적는다(23–26행). 이어서 이것이 부분 계산 가능 함수의 효과적인 열거를 말한다고 설명하고, 여러 인자는 수열의 부호로 다룰 수 있다고 적는다(28–40행). 이 항목은 k자리마다 Univ_k 를 두고 같은 식으로 증명한다. 기호는 출처의 Un 대신 Univ_k 를 쓴다. 예시 '덧셈과 다음 수 함수를 계산하는 Univ' 의 덧셈 표기는 출처 recursive-functions 장의 덧셈 표기 Rec₁[Proj¹₀, Comp_{1,3}[Succ, Proj³₂]](content/computability/recursive-functions/notation-pr-functions.tex:30–43)와 첨자를 1 부터 매기는 것만 다른 같은 표기이다."
  - ref: open-logic-project-text
    loc: "No Universal Computable Function 절, content/computability/computability-theory/no-universal-function.tex:12–49"
    checked: original
    note: "출처는 모든 전역 계산 가능 함수 f 에 대해 f(x) = Un′(k, x) 인 k 가 있는 함수 Un′ 은 계산 가능하지 않다는 정리를 d(x) = Un′(x, x) + 1 의 대각선 논법으로 증명하고(16–33행), Un 은 전역이 아니어서 이 논법을 피한다고 설명하며(35–40행), 연습문제로 f(x) 를 Un(x, x) + 1 로 정한 부분함수의 e 에서의 값을 묻는다(43–49행). 확인 질문 '보편 함수를 전역으로 만들 수 있는가?' 는 그 정리와 연습문제와 같은 논법이다. 반례 'Univ_k 는 전역이 아니다' 의 결론은 출처 35–40행의 'Un … just isn't total' 과 같다."
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, exists_code(528–530), eval_part(1011–1015)"
    checked: original
    note: "mathlib 은 함수가 부분 재귀인 것은 정확히 그것을 평가로 갖는 코드가 있을 때라는 exists_code 의 설명에 'eval is a universal partial recursive function' 이라 적고(529행), 평가가 두 인자의 부분 재귀 함수라는 것을 eval_part(1011행)로 형식 증명한다. 이 항목의 (1), (2)와 같은 구실을 한다."
  - ref: carneiro-formalizing-computability
    loc: "5.2 Resource-bounded evaluation, 13쪽"
    checked: original
    note: "출처는 eval 이 부분 재귀라는 것을 보인 뒤 'eval is a universal partial recursive function' 이라 적는다(13쪽)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 표준형과 s-m-n 의 증명 길을 통독하고 출처가 그 자리에 증명을 적지 않는다는 것을 원문으로 확인"
updated: 2026-12-17
---

:::statement
$\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $\mathrm{T}_k$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. $W_k$, $k$자리 부분함수, 정의된다, 전역, $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $\operatorname{Mn}$, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이며, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $\chi_R$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. 표기, $k$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다. 아래에서 $k \ge 0$이다.

**보편 부분 재귀 함수.** 수 $e$와 $\vec{x} \in W_k$에 대하여, $\langle e \rangle \frown \vec{x}$에서 정의되는 것이 정확히 $\llbracket e \rrbracket_k$가 $\vec{x}$에서 정의될 때이고 그때의 값이 $\llbracket e \rrbracket_k(\vec{x})$인 $(k+1)$자리 부분함수를 $\operatorname{Univ}_k$로 쓰고, $k$자리 부분함수에 대한 **보편 부분 재귀 함수**(universal partial recursive function)라 한다. 곧 $\operatorname{Univ}_k(e, \vec{x}) = \llbracket e \rrbracket_k(\vec{x})$이고, 한쪽이 정의되면 다른 쪽도 정의된다.

다음이 성립한다.

1. (부분 재귀성) $\operatorname{Univ}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 수 $s$가 있을 때이고,
   $$
   \begin{aligned}
   \operatorname{Univ}_k = \operatorname{Comp}_{k+1}\bigl(&\mathrm{U}, \operatorname{Mn}(\mathrm{G}_k)\bigr), \\
   \mathrm{G}_k = \operatorname{Comp}_{k+2}\bigl(&\mathbin{\dot{-}}, \operatorname{Const}^{k+2}_1, \\
   &\chi_{\mathrm{T}_k}\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Univ}_k$는 부분 재귀 함수이다.
2. (보편성) $h$가 $k$자리 부분 재귀 함수이면 $k$자리 표기 $e$가 있어, 모든 $\vec{x} \in W_k$에서 $h$가 $\vec{x}$에서 정의되는 것은 정확히 $\operatorname{Univ}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의될 때이고, 그때 $h(\vec{x}) = \operatorname{Univ}_k(e, \vec{x})$이다. 거꾸로 모든 수 $e$에서, $\vec{x}$에서의 값이 $\operatorname{Univ}_k(e, \vec{x})$인 $k$자리 부분함수, 곧 $\llbracket e \rrbracket_k$는 부분 재귀 함수이다.
:::

:::english
$\llbracket e \rrbracket_k$ is as in "Kleene's normal form theorem" and $\mathrm{T}_k$, $\mathrm{U}$ as in "Kleene's T predicate". Let $k \ge 0$.

**The universal partial recursive function.** $\operatorname{Univ}_k$ is the $(k+1)$-place partial function defined at $\langle e \rangle \frown \vec{x}$ exactly when $\llbracket e \rrbracket_k$ is defined at $\vec{x}$, with value $\llbracket e \rrbracket_k(\vec{x})$ there.

The following hold.

1. $\operatorname{Univ}_k$ is defined at $\langle e \rangle \frown \vec{x}$ iff $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$, and $\operatorname{Univ}_k = \operatorname{Comp}_{k+1}(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_k))$ with $\mathrm{G}_k = \operatorname{Comp}_{k+2}(\mathbin{\dot{-}}, \operatorname{Const}^{k+2}_1, \chi_{\mathrm{T}_k})$. Hence $\operatorname{Univ}_k$ is partial recursive.
2. For every $k$-place partial recursive function $h$ there is a $k$-place notation $e$ such that, for all $\vec{x} \in W_k$, $h$ is defined at $\vec{x}$ iff $\operatorname{Univ}_k$ is defined at $\langle e \rangle \frown \vec{x}$, and then $h(\vec{x}) = \operatorname{Univ}_k(e, \vec{x})$. Conversely, for every $e$ the $k$-place partial function $\llbracket e \rrbracket_k$ is partial recursive.
:::

## 직관

$\llbracket e \rrbracket_k$는 수 $e$마다 하나의 부분 재귀 함수였습니다. $\operatorname{Univ}_k$는 그 $e$까지 인자로 받는 하나의 함수입니다. 계산하는 방법은 $e$에 따라 달라지지 않습니다. "$e$와 입력에 대해 바른 기록을 찾고 마지막 값을 읽는다"는 같은 절차가 모든 $e$에 통하고, 기록의 검사 $\mathrm{T}_k$가 $e$를 인자로 받는 하나의 원시 재귀 관계이기 때문입니다. 컴퓨터에 비유하면 $e$는 프로그램이고 $\operatorname{Univ}_k$는 아무 프로그램이나 받아 실행하는 해석기입니다.

해석기는 끝나지 않는 프로그램을 받으면 자신도 끝나지 않으므로 $\operatorname{Univ}_k$는 전역일 수 없습니다. 아래의 확인 질문은 $1$자리의 경우에, 모든 $1$자리 재귀 함수를 계산하는 전역인 $2$자리 재귀 함수조차 없음을 보입니다.

## 증명

:::proof
**(1)** [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_k$는 원시 재귀인 $(k+2)$자리 관계이다. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)을 $\mathrm{T}_k$에 쓰면, $\langle e \rangle \frown \vec{x}$에서 $\mu s\, [\mathrm{T}_k(e, \vec{x}, s)]$가 정의될 때 그 값을 갖는 $(k+1)$자리 부분함수는 부분 재귀 함수이다. [[unbounded-minimization|최소화]]의 정의에 의해 이 부분함수는 $\operatorname{Mn}(\mathrm{G}_k)$이고, 같은 항목의 (3)에 의해 $\langle e \rangle \frown \vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이다.

$\mathrm{U}$는 전역이므로 부분함수의 합성의 정의에 의해 $\operatorname{Comp}_{k+1}(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_k))$는 $\operatorname{Mn}(\mathrm{G}_k)$가 정의되는 곳에서 정확히 정의되고 거기서 값이 $\mathrm{U}(\mu s\, [\mathrm{T}_k(e, \vec{x}, s)])$이다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 정의에 의해 이것은 정확히 $\llbracket e \rrbracket_k$가 $\vec{x}$에서 정의되는 곳과 그 값이다. 그래서 이 합성과 $\operatorname{Univ}_k$는 정의역과 값이 같은 $(k+1)$자리 부분함수이고, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 같다. 앞 문단과 같은 정의에 의해 $\operatorname{Univ}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이다. $\mathrm{U}$는 원시 재귀 함수이므로 부분 재귀 함수이고(부분 재귀 함수 항목의 (4)), 같은 항목의 (1)에 의해 합성 $\operatorname{Univ}_k$는 부분 재귀 함수이다.

**(2)** [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $h = \llbracket e \rrbracket_k$인 $k$자리 표기 $e$가 있다. $\operatorname{Univ}_k$의 정의에 의해 모든 $\vec{x} \in W_k$에서 $h = \llbracket e \rrbracket_k$가 $\vec{x}$에서 정의되는 것은 정확히 $\operatorname{Univ}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의될 때이고, 그때 두 값은 같다. 거꾸로의 문장은 같은 항목의 (1)이다.
:::

## 예시와 반례

:::example[덧셈과 다음 수 함수를 계산하는 Univ]
$p = \operatorname{code}(2, 1, 1)$, $q = \operatorname{code}(2, 3, 3)$, $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$, $d = \operatorname{code}(4, 2, p, g)$로 두면 $d$는 덧셈을 나타내는 $2$자리 표기입니다([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)으로 $\operatorname{den}(d) = \operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3))$을 읽으면 덧셈입니다). [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket d \rrbracket_2$는 덧셈이므로 $\operatorname{Univ}_2(d, 1, 1) = 2$이고, $\operatorname{Univ}_2(d, x, y) = x + y$입니다. 같은 (2)에 의해 $\llbracket \operatorname{code}(1, 1) \rrbracket_1 = \operatorname{Succ}$이므로 $\operatorname{Univ}_1(\operatorname{code}(1, 1), x) = x + 1$입니다. 두 계산에 쓰는 함수 $\operatorname{Univ}_2$, $\operatorname{Univ}_1$은 $d$나 $\operatorname{code}(1, 1)$을 미리 알지 못하고 인자로 받을 뿐입니다.
:::

:::counterexample[Univ_k 는 전역이 아니다]
$0$은 표기가 아니므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_k = \emptyset$이고, 모든 $\vec{x} \in W_k$에서 $\operatorname{Univ}_k$는 $\langle 0 \rangle \frown \vec{x}$에서 정의되지 않습니다. 따라서 $\operatorname{Univ}_k$는 부분 재귀 함수이지만 재귀 함수가 아닙니다. 첫 인자가 표기여도 마찬가지입니다. 예를 들어 위의 $d$로 $\operatorname{Univ}_1(d, x)$는 $\llbracket d \rrbracket_1 = \emptyset$이므로 어떤 $x$에서도 정의되지 않습니다.
:::

## 확인 질문

:::check[보편 함수를 전역으로 만들 수 있는가?]
$1$자리의 경우로 보면, 모든 $1$자리 재귀 함수 $f$에 수 $e$가 있어 모든 $x$에서 $f(x) = F(e, x)$인 $2$자리 재귀 함수 $F$는 없습니다. 그런 $F$가 있다고 하면, $x$에서의 값이 $F(x, x) + 1$인 $1$자리 함수 $f$는 재귀 함수의 합성이므로 재귀 함수이고([[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)), 어떤 $e$로 모든 $x$에서 $f(x) = F(e, x)$입니다. $x = e$를 넣으면 $F(e, e) + 1 = F(e, e)$가 되어 모순입니다. $\operatorname{Univ}_1$이 이 논법을 피하는 것은 전역이 아니기 때문입니다. $\operatorname{Univ}_1(x, x)$가 정의되지 않는 $x$에서는 $\operatorname{Univ}_1(x, x) + 1$도 정의되지 않아 모순이 생기지 않습니다.
:::

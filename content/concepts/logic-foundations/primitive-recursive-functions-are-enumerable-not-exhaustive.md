---
title: 원시 재귀 함수를 늘어놓는 재귀 함수
title_en: A Recursive Function Enumerating the Primitive Recursive Functions
aliases: [원시 재귀 함수의 열거, 원시 재귀 함수의 대각선 논법, 원시 재귀가 아닌 재귀 함수, enumeration of primitive recursive functions, non-primitive recursive functions, primitive recursive functions do not exhaust the computable functions]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: x 가 1자리 원시 재귀 표기이면 ⟦x⟧₁(y) 이고 아니면 0 인 2자리 함수 g 는 재귀 함수이다. 수 x 마다 y 에서 값이 g(x, y) 인 1자리 함수 f_x 는 원시 재귀 함수이고, 1자리 원시 재귀 함수는 모두 어떤 f_x 이다. 그래서 x 에서 값이 g(x, x) + 1 인 함수는 재귀 함수이지만 어떤 f_x 와도 x 에서 값이 달라 원시 재귀 함수가 아니며, g 도 원시 재귀 함수가 아니다. 원시 재귀 표기인지를 원시 재귀 관계로 판정하고, 값은 표준형의 계산 기록을 최소화로 찾아 읽는다.
requires: [notation-for-partial-recursive-functions, kleene-normal-form-theorem, kleene-t-predicate, partial-recursive-function, primitive-recursive-function, primitive-recursive-relation, decidable-set-and-relation, basic-primitive-recursive-functions, partial-functions-of-several-variables, unbounded-minimization, no-universal-recursive-function, s-m-n-theorem, halting-problem, code-of-finite-sequence, ackermann-function-is-not-primitive-recursive]
sources:
  - ref: open-logic-project-text
    loc: "Non-Primitive Recursive Functions 절, content/computability/recursive-functions/non-pr-functions.tex:12–28, 45–96"
    checked: original
    note: "출처는 1자리 원시 재귀 함수를 f_0, f_1, f_2, … 로 늘어놓아 g(x, y) = f_x(y) 가 계산 가능하게 할 수 있다는 것이 직관적으로 분명하다고 하고, h(x) = g(x, x) + 1 이 계산 가능하지만 원시 재귀가 아니며 g 도 그렇다는 것을 칸토어의 대각선 논법의 '효과적인' 판으로 설명한다(12–28행). 이어서 원시 재귀 표기 F 마다 수 #(F) 를 붙이고, i 가 1자리 표기의 수이면 f_i 를 그 표기의 함수, 아니면 상수 0 인 함수로 정해 1자리 원시 재귀 함수를 늘어놓으며(45–65행), 같은 함수가 목록에 여러 번 나온다고 적는다(67–73행). g 가 계산 가능하다는 것은 '직관적으로 분명하다'고 하고, 프로그램을 쓸 수 있다고 믿으면 처치–튜링 논제에 기댈 수 있으며 뒤에 재귀 함수의 장치로 보일 수 있다고 적는다(75–96행). 이 항목은 출처의 f_x 를 이 사이트의 원시 재귀 표기로 정하고, g 가 재귀 함수라는 것을 클리니의 T 관계와 최소화로 증명한다((2)). 출처는 원시 재귀가 아닌 계산 가능 함수의 다른 예로 아커만–페테르 함수를 든다(30–43행). 확인 질문 '목록에 같은 함수가 여러 번 나오는가?' 는 출처 67–73행의 관찰(같은 함수가 목록에 여러 번 나오고, 상수 0 인 함수가 특히 그렇다)과 같다."
  - ref: open-logic-project-text
    loc: "Primitive Recursive Notations 절, content/computability/recursive-functions/notation-pr-functions.tex:44–45"
    checked: original
    note: "출처는 원시 재귀 함수의 표기가 원시 재귀 함수를 늘어놓을 때 쓸모가 있다고 적는다(44–45행)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(라이스 정리의 첫째 경우의 합성을 따라감, 출처의 처치–튜링 대목 대조)"
updated: 2026-12-17
---

:::statement
표기, $k$자리 표기, 원시 재귀 표기와 $\operatorname{den}(e)$는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이고, $\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이며, $\mathrm{T}_k$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. $k$자리 함수, 원시 재귀 함수, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, $\operatorname{Const}^n_c$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $W_k$, 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이다. $k$자리 관계, 원시 재귀 관계와 특성함수 $\chi_R$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다.

다음이 성립한다.

1. (원시 재귀 표기가 정하는 함수) $x$가 $1$자리 원시 재귀 표기이면 $\llbracket x \rrbracket_1 = \operatorname{den}(x)$이고, 이것은 $1$자리 원시 재귀 함수이다. 특히 $\llbracket x \rrbracket_1$은 모든 $\langle y \rangle \in W_1$에서 정의된다.

(1)에 의해, 수 $x$, $y$마다 $x$가 $1$자리 원시 재귀 표기이면 $g(x, y) = \llbracket x \rrbracket_1(y)$이고, 아니면 $g(x, y) = 0$인 $2$자리 함수 $g$가 있다. 수 $x$마다, $\langle y \rangle$에서의 값이 $g(x, y)$인 $1$자리 함수를 $f_x$로 쓴다. $\langle x \rangle$에서의 값이 $g(x, x) + 1$인 $1$자리 함수를 $d$로 쓴다.

2. (재귀 함수) $g$는 재귀 함수이다. 더 자세히, $x$가 $1$자리 원시 재귀 표기가 아니거나 $\mathrm{T}_1(x, y, s)$인 $\langle x, y, s \rangle$ 전체를 $R$이라 하면, $R$은 원시 재귀인 $3$자리 관계이고, 모든 수 $x$, $y$에서 $R(x, y, s)$인 $s$가 있으며,
   $$
   \begin{aligned}
   g(x, y) &= \chi_Q(x) \\
   &\quad \cdot \mathrm{U}(\mu s\, [R(x, y, s)])
   \end{aligned}
   $$
   이다. 여기서 $Q$는 $x$가 $1$자리 원시 재귀 표기인 $\langle x \rangle$ 전체의 $1$자리 관계이고, $Q$는 원시 재귀 관계이다.
3. (늘어놓기) 모든 수 $x$에서 $f_x$는 $1$자리 원시 재귀 함수이다. $x$가 $1$자리 원시 재귀 표기이면 $f_x = \operatorname{den}(x)$이고, 아니면 $f_x = \operatorname{Const}^1_0$이다. 거꾸로 $1$자리 원시 재귀 함수는 모두 어떤 수 $x$에서 $f_x$와 같다.
4. (대각선) $d$는 재귀 함수이고, 모든 수 $x$에서 $d(x) \ne f_x(x)$이다. 따라서 $d$는 원시 재귀 함수가 아니다.
5. ($g$) $g$는 원시 재귀 함수가 아니다.
:::

:::english
Notations, $k$-place notations, primitive recursive notations and $\operatorname{den}(e)$ are as in "notations for partial recursive functions", $\llbracket e \rrbracket_k$ as in "Kleene's normal form theorem", and $\mathrm{T}_k$, $\mathrm{U}$ as in "Kleene's T predicate".

The following hold.

1. If $x$ is a $1$-place primitive recursive notation, then $\llbracket x \rrbracket_1 = \operatorname{den}(x)$, which is a $1$-place primitive recursive function; in particular it is defined everywhere.

By (1) there is a $2$-place function $g$ with $g(x, y) = \llbracket x \rrbracket_1(y)$ if $x$ is a $1$-place primitive recursive notation and $g(x, y) = 0$ otherwise. For each $x$, $f_x$ is the $1$-place function with value $g(x, y)$ at $\langle y \rangle$, and $d$ is the $1$-place function with value $g(x, x) + 1$ at $\langle x \rangle$.

2. $g$ is recursive. More precisely, let $R$ consist of all $\langle x, y, s \rangle$ such that $x$ is not a $1$-place primitive recursive notation or $\mathrm{T}_1(x, y, s)$. Then $R$ is a primitive recursive $3$-place relation, for all $x$, $y$ there is $s$ with $R(x, y, s)$, and $g(x, y) = \chi_Q(x) \cdot \mathrm{U}(s_0)$ with $s_0 = \mu s\, [R(x, y, s)]$, where $Q$ is the primitive recursive $1$-place relation consisting of all $\langle x \rangle$ with $x$ a $1$-place primitive recursive notation.
3. Every $f_x$ is a $1$-place primitive recursive function: $f_x = \operatorname{den}(x)$ if $x$ is a $1$-place primitive recursive notation, and $f_x = \operatorname{Const}^1_0$ otherwise. Conversely, every $1$-place primitive recursive function equals $f_x$ for some $x$.
4. $d$ is recursive and $d(x) \ne f_x(x)$ for every $x$. Hence $d$ is not primitive recursive.
5. $g$ is not primitive recursive.
:::

## 직관

원시 재귀 함수는 만드는 과정을 원시 재귀 표기라는 수로 적을 수 있고, 수가 원시 재귀 표기인지는 원시 재귀 관계로 판정됩니다. 그래서 $1$자리 원시 재귀 함수를 수 $x = 0, 1, 2, \dots$의 순서로 늘어놓은 목록 $f_0, f_1, f_2, \dots$를 만들 수 있습니다. $1$자리 원시 재귀 표기가 아닌 수의 자리에는 상수 $0$인 함수를 넣어 목록에 빈칸이 없게 합니다. 이 목록의 $x$번째 함수의 $y$에서의 값을 내는 $g$는 재귀 함수입니다. 원시 재귀 함수는 늘 값이 있으므로, 계산 기록을 최소화로 찾으면 반드시 찾아지기 때문입니다.

그런데 목록의 대각선 $f_x(x)$에 $1$을 더한 $d$는 재귀 함수이면서 목록의 어느 함수와도 다릅니다. 그러니 $d$는 원시 재귀 함수가 아니고, 원시 재귀 함수는 재귀 함수를 모두 내지 못합니다. 이것은 [[no-universal-recursive-function|보편 재귀 함수는 없다]]의 (1)과 같은 대각선 논법입니다. 그 정리는 재귀 함수 전체를 늘어놓는 재귀 함수가 없다고 말하고, 이 정리는 원시 재귀 함수 전체를 늘어놓는 재귀 함수는 있지만 그것이 원시 재귀 함수일 수는 없다고 말합니다. 늘어놓는 함수 $g$는 목록의 함수들보다 한 단계 위에 있는 셈입니다.

[[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]는 원시 재귀가 아닌 재귀 함수의 예를 빠르게 자라는 함수로 주었습니다. 여기서의 $d$는 다른 길, 곧 늘어놓고 대각선을 바꾸는 길로 그런 함수를 줍니다.

## 증명

:::proof
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]를 "NT", [[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec", [[primitive-recursive-function|원시 재귀 함수]]를 "PRF"로 줄여 번호를 인용한다.

**(1)** $x$가 $1$자리 원시 재귀 표기라 하자. NT의 (1)에 의해 $\operatorname{Nt}_{\mathrm{PR}} \subseteq \operatorname{Nt}$이므로 $x$는 $1$자리 표기이고, NF의 (2)에 의해 $\llbracket x \rrbracket_1 = \operatorname{den}(x)$이다. NT의 (5)에 의해 $\operatorname{den}(x)$는 원시 재귀 함수이고, NT의 (3)에 의해 $1$자리이다. 원시 재귀 함수는 모든 인자에서 값을 갖는 함수이므로([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(ii)), $\llbracket x \rrbracket_1$은 모든 $\langle y \rangle$에서 정의된다.

**(2)** NT의 (2)에 의해 $e$가 $k$자리 원시 재귀 표기인 $\langle e, k \rangle$ 전체는 원시 재귀인 $2$자리 관계이다. 여기에 $1$자리 원시 재귀 함수 $\operatorname{Proj}^1_1$과 $\operatorname{Const}^1_1$을 넣으면 PRR의 (3)에 의해 $Q$가 원시 재귀 관계이다. 다시 PRR의 (3)으로 $\operatorname{Proj}^3_1$을 넣으면 "$x$가 $1$자리 원시 재귀 표기"인 $\langle x, y, s \rangle$ 전체가 원시 재귀인 $3$자리 관계이고, PRR의 (2)에 의해 그 여집합도 그렇다. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀인 $3$자리 관계이므로, PRR의 (2)에 의해 그 둘의 합집합 $R$은 원시 재귀 관계이다.

수 $x$, $y$에서 $R(x, y, s)$인 $s$가 있음을 보인다. $x$가 $1$자리 원시 재귀 표기가 아니면 $R(x, y, 0)$이다. $x$가 $1$자리 원시 재귀 표기이면 (1)에 의해 $\llbracket x \rrbracket_1$이 $\langle y \rangle$에서 정의되므로, NF의 (1)에 의해 $\mathrm{T}_1(x, y, s)$인 $s$가 있다.

따라서 PRec의 (6)에 의해, $\langle x, y \rangle$에서의 값이 $\mu s\, [R(x, y, s)]$인 $2$자리 함수 $m$은 재귀 함수이고, 그 값은 $R(x, y, s)$인 가장 작은 $s$이다. 이제 $g(x, y) = \chi_Q(x) \cdot \mathrm{U}(m(x, y))$를 경우로 나눠 본다.
- $x$가 $1$자리 원시 재귀 표기가 아니면 $\chi_Q(x) = 0$이므로 오른쪽은 $0 = g(x, y)$이다.
- $x$가 $1$자리 원시 재귀 표기이면 $\chi_Q(x) = 1$이고, $R(x, y, s)$인 것은 정확히 $\mathrm{T}_1(x, y, s)$일 때이므로 $\mathrm{T}_1(x, y, m(x, y))$이다. NF의 (1)에 의해 $\mathrm{U}(m(x, y)) = \llbracket x \rrbracket_1(y)$이고, 이것이 $g(x, y)$이다.

곱셈의 함수([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)), $\chi_Q$, $\mathrm{U}$([[kleene-t-predicate|클리니의 T 관계]]의 (1))는 원시 재귀 함수이므로 PRec의 (4)에 의해 재귀 함수이다. $g$는 곱셈의 함수에 $\operatorname{Comp}_2(\chi_Q, \operatorname{Proj}^2_1)$과 $\operatorname{Comp}_2(\mathrm{U}, m)$을 넣은 합성이므로 PRec의 (5)에 의해 재귀 함수이다.

**(3)** $x$가 $1$자리 원시 재귀 표기이면 모든 $y$에서 $f_x(y) = \llbracket x \rrbracket_1(y) = \operatorname{den}(x)(y)$이므로 PRF의 (1)에 의해 $f_x = \operatorname{den}(x)$이고, (1)에 의해 원시 재귀 함수이다. 아니면 모든 $y$에서 $f_x(y) = 0$이므로 $f_x = \operatorname{Const}^1_0$이고, 이것은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이다.

거꾸로 $f$가 $1$자리 원시 재귀 함수이면, NT의 (5)에 의해 $f = \operatorname{den}(x)$인 $1$자리 원시 재귀 표기 $x$가 있고, 방금 본 것에 의해 $f_x = \operatorname{den}(x) = f$이다.

**(4)** $\langle x \rangle$에서 값이 $g(x, x)$인 함수 $\operatorname{Comp}_1(g, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$을 $d_0$이라 하면 $d = \operatorname{Comp}_1(\operatorname{Succ}, d_0)$이다. (2)와 PRec의 (4), (5)에 의해 $d$는 재귀 함수이다. 모든 $x$에서 $d(x) = g(x, x) + 1 = f_x(x) + 1$이므로 $d(x) \ne f_x(x)$이다.

$d$가 원시 재귀 함수라 하자. (3)에 의해 $d = f_x$인 수 $x$가 있고, 그러면 $d(x) = f_x(x)$이므로 방금 본 것과 어긋난다. 따라서 $d$는 원시 재귀 함수가 아니다.

**(5)** $g$가 원시 재귀 함수이면, (4)의 $d_0$과 $d$의 합성 꼴과 PRF의 (4)에 의해 $d$가 원시 재귀 함수가 되어 (4)와 어긋난다.
:::

## 예시와 반례

:::example[목록의 두 자리]
$0$은 표기가 아니므로([[halting-problem|정지 문제]]의 예시 '정지 집합에 드는 수와 들지 않는 수') $1$자리 원시 재귀 표기도 아니고, $f_0 = \operatorname{Const}^1_0$, $d(0) = g(0, 0) + 1 = 1$입니다. $24 = \operatorname{code}(1, 1)$은 $B_{\mathrm{N}}$의 원소여서 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)에 의해 원시 재귀 표기이고, 둘째 성분이 $1$이므로 $1$자리입니다. 그래서 $f_{24} = \operatorname{den}(24) = \operatorname{Succ}$이고
$$
d(24) = f_{24}(24) + 1 = 26
$$
입니다. $f_{24}(24) = 25$와 다릅니다.
:::

:::counterexample[원시 재귀 표기 대신 1자리 표기로 늘어놓으면]
(2)의 $R$에서 "$1$자리 원시 재귀 표기"를 "$1$자리 표기"로 바꾼 관계를 $R'$이라 하면, $R'$으로는 (2)의 증명이 깨집니다. [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에 의해 $\operatorname{den}(e) = \emptyset$인 $1$자리 표기 $e$가 있고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket e \rrbracket_1 = \emptyset$입니다. 이 $e$와 아무 $y$에서 $\mathrm{T}_1(e, y, s)$인 $s$가 없으므로 $\mu s\, [R'(e, y, s)]$가 정의되지 않고, $R'$으로 만든 함수는 $\langle e, y \rangle$에서 정의되지 않습니다. 원시 재귀 표기로 늘어놓는 것은 목록의 모든 함수가 늘 값을 갖게 하기 위해서입니다. [[no-universal-recursive-function|보편 재귀 함수는 없다]]의 (2)에 의해, $1$자리 재귀 함수에 대해 보편인 $2$자리 재귀 함수는 없습니다.
:::

## 확인 질문

:::check[목록에 같은 함수가 여러 번 나오는가?]
나옵니다. (3)에 의해 $1$자리 원시 재귀 표기가 아닌 수 $x$마다 $f_x = \operatorname{Const}^1_0$이고, 위의 예에서 $0$이 그런 수입니다. 또 [[s-m-n-theorem|s-m-n 정리]]의 (1)에 의해 $\operatorname{cst}_1(0)$은 $\operatorname{den}(\operatorname{cst}_1(0)) = \operatorname{Const}^1_0$인 $1$자리 원시 재귀 표기이므로, 그 자리도 $\operatorname{Const}^1_0$입니다. (4)의 대각선 논법은 목록에 같은 함수가 여러 번 나와도 그대로 성립합니다. $d$가 어떤 $f_x$와 같다면 그 한 자리 $x$에서 이미 모순이 나오기 때문입니다.
:::

:::check[d 가 원시 재귀 함수가 아니라는 것은 d 가 빨리 자란다는 뜻인가?]
이 정리는 $d$가 얼마나 빨리 자라는지에 대해 아무것도 말하지 않습니다. (4)의 증명은 값의 크기를 비교하지 않고, $d$가 목록의 $x$번째 함수와 자리 $x$에서 다르다는 것만 씁니다. [[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]는 이와 달리 모든 원시 재귀 함수의 값이 아커만 함수의 값으로 위에서 눌린다는 것으로 증명합니다.
:::

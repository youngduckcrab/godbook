---
title: 매개변수가 있는 고정점 정리
title_en: The Fixed-Point Theorem with Parameters
aliases: [매개변수가 있는 재귀 정리, recursion theorem with parameters, parametrized recursion theorem]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 부분 재귀 함수가 매개변수 a 를 더 가질 때, 클리니의 고정점 정리가 주는 표기를 a 의 원시 재귀 함수 ν(a) 로 고르게 얻을 수 있다. 계산 가능 열거 집합으로 말하면, 매개변수와 자기 자신의 수를 쓰는 재귀 관계로 정한 집합의 수를 원시 재귀 함수로 준다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, partial-functions-of-several-variables, domain-of-a-numbered-partial-function, decidable-set-and-relation, partial-recursive-function, primitive-recursive-function, s-m-n-theorem, basic-primitive-recursive-functions, unbounded-minimization, universal-partial-recursive-function, primitive-recursive-relation, halting-problem]
sources:
  - ref: open-logic-project-text
    loc: "The Fixed-Point Theorem 절, content/computability/computability-theory/fixed-point-thm.tex:104–149; The s-m-n Theorem 절, content/computability/computability-theory/s-m-n.tex:19–28; Applying the Fixed-Point Theorem 절, content/computability/computability-theory/application-fixed-point.tex:12–19"
    checked: original
    note: "출처는 매개변수가 없는 정리만 진술하고 증명한다. 이 항목의 (1)의 증명은 출처의 증명에서 diag(x) 자리에 매개변수까지 고정한 S(x, x, a) 를 넣은 것이고, m = 0 이면 출처의 증명이 된다. 확인 질문 '모든 a 에서 ⟦ν(a)⟧₁(y) = a·y + ν(a) 인 원시 재귀 함수 ν 가 있는가?'의 부분함수는 출처의 예 φ_e(y) = e + y(application-fixed-point.tex 12–19행)에 매개변수를 넣은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_n$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $n$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이며, $W_n$과 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 아래에서 $m, n \ge 0$이다. $\vec{a} \in W_m$, $\vec{y} \in W_n$이고 $e$가 수일 때 $g(\vec{a}, e, \vec{y})$는 $g(\vec{a} \frown \langle e \rangle \frown \vec{y})$이다.

다음이 성립한다.

1. (매개변수가 있는 고정점) $g$가 $(m+1+n)$자리 부분 재귀 함수이면 $m$자리 원시 재귀 함수 $\nu$가 있어, 모든 $\vec{a} \in W_m$에서 $\nu(\vec{a})$는 $n$자리 표기이고, 모든 $\vec{y} \in W_n$에서 $\llbracket \nu(\vec{a}) \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $g$가 $\vec{a} \frown \langle \nu(\vec{a}) \rangle \frown \vec{y}$에서 정의될 때이며, 그때
   $$
   \llbracket \nu(\vec{a}) \rrbracket_n(\vec{y}) = g(\vec{a}, \nu(\vec{a}), \vec{y})
   $$
   이다.
2. (계산 가능 열거 집합 꼴) $R$이 $(m+3)$자리 재귀 관계이면 $m$자리 원시 재귀 함수 $\nu$가 있어, 모든 $\vec{a} \in W_m$에서 $\nu(\vec{a})$는 $1$자리 표기이고
   $$
   \begin{aligned}
   &\operatorname{dmn}(\nu(\vec{a})) \\
   &\quad = \{x : \exists y\, R(\vec{a}, \nu(\vec{a}), x, y)\}
   \end{aligned}
   $$
   이다.
3. (재귀 함수의 고정점 꼴) $f$가 $(m+1)$자리 재귀 함수이면 $m$자리 원시 재귀 함수 $\nu$가 있어, 모든 $\vec{a} \in W_m$에서 $\nu(\vec{a})$는 $n$자리 표기이고
   $$
   \llbracket \nu(\vec{a}) \rrbracket_n = \llbracket f(\vec{a}, \nu(\vec{a})) \rrbracket_n
   $$
   이다.
:::

:::english
$\llbracket e \rrbracket_n$ is as in "Kleene's normal form theorem", $n$-place notations are as in "notation for partial recursive functions", and $W_n$ and being defined are as in "composition and primitive recursion of partial functions of several variables". $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", recursive relations are as in "recursive relations and decidable sets", partial recursive and recursive functions as in "partial recursive functions and recursive functions", and primitive recursive functions as in "primitive recursive function". Below $m, n \ge 0$. For $\vec{a} \in W_m$, $\vec{y} \in W_n$ and a number $e$, $g(\vec{a}, e, \vec{y})$ is $g(\vec{a} \frown \langle e \rangle \frown \vec{y})$.

The following hold.

1. (Fixed points with parameters) If $g$ is an $(m+1+n)$-place partial recursive function, then there is an $m$-place primitive recursive function $\nu$ such that for all $\vec{a} \in W_m$, $\nu(\vec{a})$ is an $n$-place notation, and for all $\vec{y} \in W_n$, $\llbracket \nu(\vec{a}) \rrbracket_n$ is defined at $\vec{y}$ exactly when $g$ is defined at $\vec{a} \frown \langle \nu(\vec{a}) \rangle \frown \vec{y}$, and then $\llbracket \nu(\vec{a}) \rrbracket_n(\vec{y}) = g(\vec{a}, \nu(\vec{a}), \vec{y})$.
2. (For c.e. sets) If $R$ is an $(m+3)$-place recursive relation, then there is an $m$-place primitive recursive function $\nu$ such that for all $\vec{a} \in W_m$, $\nu(\vec{a})$ is a $1$-place notation and $\operatorname{dmn}(\nu(\vec{a})) = \{x : \exists y\, R(\vec{a}, \nu(\vec{a}), x, y)\}$.
3. (For recursive functions) If $f$ is an $(m+1)$-place recursive function, then there is an $m$-place primitive recursive function $\nu$ such that for all $\vec{a} \in W_m$, $\nu(\vec{a})$ is an $n$-place notation and $\llbracket \nu(\vec{a}) \rrbracket_n = \llbracket f(\vec{a}, \nu(\vec{a})) \rrbracket_n$.
:::

## 직관

서식 하나로 편지를 여러 통 쓰는 경우를 떠올려 봅시다. 받는 사람의 이름만 바꾸면 되므로, 편지마다 처음부터 새로 쓸 필요가 없습니다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]는 부분 재귀 함수 $g$ 하나에 자기 자신의 표기를 아는 $e$ 하나를 줍니다. $g$가 매개변수 $a$를 가지면 $a$마다 그런 $e$가 있다는 것은 곧바로 나오지만, 그것만으로는 $a$에서 $e$로 가는 함수가 계산 가능한지 알 수 없습니다. 이 정리는 $a$를 빈칸으로 둔 서식이 있다고 말합니다. $e$를 만드는 과정에서 $a$가 하는 일은 빈칸에 들어가는 것뿐이고, 빈칸을 채우는 일은 s-m-n 정리의 원시 재귀 함수가 합니다.

(2)는 이 정리를 집합에 쓰는 꼴입니다. "$a$와 이 집합 자신의 수 $\nu(a)$를 보고 원소를 정하라"는 말을 재귀 관계로 적기만 하면, 그런 집합의 수가 $a$에 대해 한꺼번에 나옵니다.

## 증명

:::idea
클리니의 고정점 정리의 증명에서 $\operatorname{S}^1_n(x, x)$ 대신 매개변수까지 고정한 $\operatorname{S}^{m+1}_n(x, x, \vec{a})$를 쓴다.
:::

:::hint
$G(x, \vec{a}, \vec{y}) = g(\vec{a}, \operatorname{S}^{m+1}_n(x, x, \vec{a}), \vec{y})$의 표기 $c$는 $\vec{a}$와 관계없는 수 하나이다. 그래서 $\operatorname{S}^{m+1}_n(c, c, \vec{a})$는 $\vec{a}$의 원시 재귀 함수이다.
:::

:::proof
[[s-m-n-theorem|s-m-n 정리]]를 "SMN", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** $\langle x \rangle \frown \vec{a} \frown \vec{y}$에서 값이 $\operatorname{S}^{m+1}_n(x, x, \vec{a})$인 $(1+m+n)$자리 함수를 $d$라 하자. SMN의 (2)와 [[primitive-recursive-function|원시 재귀 함수]]의 (7)에 의해 $d$는 원시 재귀 함수이다. $g$에 $\vec{a}$를 주는 사영, $d$, $\vec{y}$를 주는 사영을 이 순서로 넣은 합성을 $G$라 하면, $G$는 PRec의 (4), (1)에 의해 $(1+m+n)$자리 부분 재귀 함수이다. 안쪽 함수가 모두 전역이므로, $G$가 $\langle x \rangle \frown \vec{a} \frown \vec{y}$에서 정의되는 것은 정확히 $g$가 $\vec{a} \frown \langle d_0 \rangle \frown \vec{y}$에서 정의될 때이고 그때 $G(x, \vec{a}, \vec{y}) = g(\vec{a}, d_0, \vec{y})$이다. 여기서 $d_0 = \operatorname{S}^{m+1}_n(x, x, \vec{a})$이다.

[[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $G = \llbracket c \rrbracket_{1+m+n}$인 $(1+m+n)$자리 표기 $c$가 있다. $\nu(\vec{a}) = \operatorname{S}^{m+1}_n(c, c, \vec{a})$로 둔다. $\nu$는 $\operatorname{S}^{m+1}_n$에 상수함수 $\operatorname{Const}^m_c$ 두 개([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1))와 사영을 넣은 합성이므로 원시 재귀 함수의 (4)에 의해 $m$자리 원시 재귀 함수이다. SMN의 (3)에 의해 $\nu(\vec{a})$는 $n$자리 표기이다.

SMN의 (4)를 고정하는 인자 $\langle c \rangle \frown \vec{a}$에 쓰면, $\llbracket \nu(\vec{a}) \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $G$가 $\langle c \rangle \frown \vec{a} \frown \vec{y}$에서 정의될 때이다. 위에서 $x = c$이면 $d_0 = \nu(\vec{a})$이므로 이것은 정확히 $g$가 $\vec{a} \frown \langle \nu(\vec{a}) \rangle \frown \vec{y}$에서 정의될 때이고, 그때 값은
$$
\begin{aligned}
\llbracket \nu(\vec{a}) \rrbracket_n(\vec{y}) &= G(c, \vec{a}, \vec{y}) \\
&= g(\vec{a}, \nu(\vec{a}), \vec{y})
\end{aligned}
$$
이다.

**(2)** $\mu y\, [R(\vec{a}, e, x, y)]$가 정의되는 $\vec{a} \frown \langle e, x \rangle$에서 그 값을 갖는 $(m+2)$자리 부분함수를 $g$라 하자. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (5)에 의해 $g$는 부분 재귀 함수이고, [[unbounded-minimization|최소화]]의 (3)에 의해 $g$가 정의되는 것은 정확히 $R(\vec{a}, e, x, y)$인 $y$가 있을 때이다. (1)을 $n = 1$로 $g$에 써서 얻은 $\nu$에서, $x \in \operatorname{dmn}(\nu(\vec{a}))$인 것은 정확히 $g$가 $\vec{a} \frown \langle \nu(\vec{a}), x \rangle$에서 정의될 때, 곧 $\exists y\, R(\vec{a}, \nu(\vec{a}), x, y)$일 때이다.

**(3)** $\vec{a} \frown \langle e \rangle \frown \vec{y}$에서 $\operatorname{Univ}_n(f(\vec{a}, e), \vec{y})$를 값으로 갖고, $\operatorname{Univ}_n$이 $\langle f(\vec{a}, e) \rangle \frown \vec{y}$에서 정의될 때만 정의되는 $(m+1+n)$자리 부분함수를 $g$라 하자. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)과 PRec의 (5), (1)에 의해 $g$는 부분 재귀 함수이다. (1)이 주는 $\nu$에서 $\llbracket \nu(\vec{a}) \rrbracket_n$과 $\llbracket f(\vec{a}, \nu(\vec{a})) \rrbracket_n$은 정의역이 같고 거기서 값이 같으므로, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 서로 같다.
:::

## 예시와 반례

:::example[매개변수와 자기 자신으로 이루어진 집합]
$m = 1$이고 $R(a, e, x, y)$가 "$x = a$이거나 $x = e$"이면 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(3)에 의해 원시 재귀 관계이므로 (2)를 쓸 수 있습니다. 모든 $a$에서
$$
\operatorname{dmn}(\nu(a)) = \{a, \nu(a)\}
$$
인 $1$자리 원시 재귀 함수 $\nu$를 얻습니다. $a$마다 집합의 원소를 정하는 데 그 집합의 수 $\nu(a)$를 썼습니다.
:::

:::counterexample[a 마다 표기가 있지만 고르게 얻을 수 없는 경우]
(1)에서 $g$가 부분 재귀 함수라는 가정은 매개변수까지 넣은 $g$ 전체에 대한 것입니다. $\mathrm{K}$를 [[halting-problem|정지 문제]]의 정지 집합이라 하고 $g(a, e, y) = \chi_{\mathrm{K}}(a)$로 둡시다. $a$를 하나 고정하면 $\langle e, y \rangle$의 함수로서 값이 $0$이나 $1$인 상수함수이므로, $a$마다 $\llbracket e \rrbracket_1(y) = g(a, e, y)$인 $1$자리 표기 $e$가 있습니다. 그런데 $\nu$가 $1$자리 재귀 함수이고 모든 $a$에서 $\llbracket \nu(a) \rrbracket_1(y) = g(a, \nu(a), y)$라고 하면, $\chi_{\mathrm{K}}(a) = \operatorname{Univ}_1(\nu(a), 0)$이고 이 함수는 전역이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (1)에 의해 재귀 함수가 됩니다. 이것은 정지 문제의 (2)와 어긋납니다. $a$마다 답이 있다는 것과 답을 $a$에서 계산할 수 있다는 것은 다릅니다.
:::

## 확인 질문

:::check[m = 0 이면 (1)은 무엇이 되는가?]
$\vec{a} = \varepsilon$이고 $\nu$는 $0$자리 함수, 곧 수 $\nu(\varepsilon)$ 하나입니다. $e = \nu(\varepsilon)$으로 두면 (1)은 $(n+1)$자리 부분 재귀 함수 $g$에 $\llbracket e \rrbracket_n(\vec{y}) = g(e, \vec{y})$인 $n$자리 표기 $e$가 있다는 말이 되고, 이것은 클리니의 고정점 정리의 (1)입니다.
:::

:::check[모든 a 에서 ⟦ν(a)⟧₁(y) = a·y + ν(a) 인 원시 재귀 함수 ν 가 있는가?]
있습니다. $g(a, e, y) = a \cdot y + e$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)에 의해 원시 재귀 함수이므로 (1)을 $m = n = 1$로 쓰면 됩니다. 이때 $\nu(a) = \llbracket \nu(a) \rrbracket_1(0)$이고 기울기 $a$는 $y = 0$과 $y = 1$에서의 값의 차이므로, $a \ne a'$이면 두 부분함수가 다르고 따라서 $\nu(a) \ne \nu(a')$입니다.
:::

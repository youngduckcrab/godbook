---
title: 자기 표기를 쓰는 부분 재귀 함수
title_en: Partial Recursive Functions Using Their Own Notation
aliases: [자기 자신의 표기를 내는 부분 재귀 함수, 자기 재생산 프로그램, 정지 집합은 지표 집합이 아니다, quine, self-reproducing program, self-referential partial recursive functions]
kind: proposition
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 클리니의 고정점 정리로, 모든 입력에서 자기 자신의 표기를 값으로 내는 부분 재귀 함수와, 정의역이 자기 자신의 표기 하나뿐인 부분 재귀 함수를 얻는다. 뒤의 것에서 정지 집합이 수 e 가 정하는 부분함수만으로 정해지는 집합이 아니라는 것이 나온다. 자기 호출로 쓴 계승의 정의가 부분 재귀 함수를 정한다는 것도 같은 정리로 보인다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, domain-of-a-numbered-partial-function, halting-problem, universal-partial-recursive-function, basic-primitive-recursive-functions, kleene-fixed-point-theorem, partial-recursive-function, primitive-recursive-relation, unbounded-minimization, partial-functions-of-several-variables, mathematical-induction, pairing-on-nonnegative-integers, division-and-primes-are-primitive-recursive, kleene-t-predicate]
sources:
  - ref: open-logic-project-text
    loc: "Applying the Fixed-Point Theorem 절, content/computability/computability-theory/application-fixed-point.tex:12–19; Defining Functions using Self-Reference 절, content/computability/computability-theory/def-functions-self-reference.tex:12–55; No Universal Computable Function 절 연습문제, content/computability/computability-theory/no-universal-function.tex:43–49"
    checked: original
    note: "출처는 φ_e(y) = e + y 인 e 가 있다는 것을 예로 들고 자기 자신을 찍는 프로그램을 말한다(application-fixed-point.tex 12–19행). (2)가 앞의 예이다. 출처는 자기 호출로 정한 함수를 고정점 정리로 얻는 방법을 l(y) = 0 이면 k(y), 아니면 f(m(y)) 인 f 로 설명하고, 최대공약수를 그 예로 든다(def-functions-self-reference.tex 12–47행). (5)는 같은 방법을 계승에 쓴 것이고, 확인 질문 '유클리드 호제법을 자기 호출로 쓰면 부분 재귀 함수가 되는가?'는 출처의 예이다. 출처의 연습문제는 f(x) ≃ Un(x, x) + 1 의 수 e 에서 f(e) 에 대해 무엇을 말할 수 있는지 묻는데(no-universal-function.tex 43–49행), 값이 자기보다 1 커야 해서 정의되지 않는다는 점이 반례 '자기보다 1 큰 값을 내라는 요구'와 같다."
  - ref: sep-recursive-functions
    loc: "3.4절 The Recursion Theorem, Corollary 3.2 뒤의 예; 3.2절 Non-Computable Functions and Undecidable Problems, Proposition 3.1 뒤의 설명"
    checked: original
    note: "출처는 따름정리의 쉬운 귀결로 φ_n(x) = x + n, W_n = {n}, φ_n(x) = n 인 n 이 있다는 것을 든다. 차례로 (2), (3), (1)이다. 셋째를 만족하는 프로그램을 자기 재생산하는 프로그램이라 부른다. 출처는 이어서 h(0) = k, h(y + 1) = g(h(y)) 꼴의 정의가 재귀 정리로 계산 가능한 함수를 준다는 것도 설명하는데, (5)와 같은 발상이다. 3.2절은 K 를 Z, TOT, FIN 과 함께 적고 이 집합들이 모두 index set, 곧 같은 부분함수의 수를 함께 품거나 함께 품지 않는 집합이라고 적는다. (6)은 K 가 이 조건을 만족하지 않는다는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $1$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이며, $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이고, $\operatorname{Univ}_1$은 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 것이며, $\operatorname{fac}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (7)의 것이다.

다음이 성립한다.

1. (자기 자신을 내는 함수) 모든 수 $y$에서 $\llbracket e \rrbracket_1(y) = e$인 $1$자리 표기 $e$가 있다.
2. (자기 자신을 더하는 함수) 모든 수 $y$에서 $\llbracket e \rrbracket_1(y) = e + y$인 $1$자리 표기 $e$가 있다.
3. (자기 자신에서만 정의되는 함수) $\operatorname{dmn}(e) = \{e\}$인 $1$자리 표기 $e$가 있다.
4. (자기 자신보다 큰 수에서만 정의되는 함수) $\operatorname{dmn}(e) = \{x \in \mathbb{Z}_{\ge 0} : x > e\}$인 $1$자리 표기 $e$가 있다.
5. (자기 호출) $h(x, 0) = 1$이고, $\langle x, y + 1 \rangle$에서는 $h$가 $\langle x, y \rangle$에서 정의되고 $\operatorname{Univ}_1$이 $\langle x, y \rangle$에서 정의될 때만 정의되며 그때
   $$
   \begin{aligned}
   &h(x, y + 1) \\
   &\quad = \operatorname{Univ}_1(x, y) \cdot (y + 1)
   \end{aligned}
   $$
   인 $2$자리 부분함수 $h$는 부분 재귀 함수이다. 수 $e$가 모든 $y$에서 "$\llbracket e \rrbracket_1$이 $\langle y \rangle$에서 정의되는 것은 정확히 $h$가 $\langle e, y \rangle$에서 정의될 때이고 그때 두 값이 같다"를 만족하면 $\llbracket e \rrbracket_1 = \operatorname{fac}$이고, 그런 $1$자리 표기 $e$가 있다.
6. (정지 집합은 부분함수만으로 정해지지 않는다) $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이고 $e \in \mathrm{K}$이며 $e' \notin \mathrm{K}$인 수 $e$, $e'$이 있다. 따라서 $1$자리 부분 재귀 함수의 집합 $C$로 $\mathrm{K} = \{e : \llbracket e \rrbracket_1 \in C\}$라 쓸 수 없다.
:::

:::english
$\llbracket e \rrbracket_1$ is as in "Kleene's normal form theorem", $1$-place notations are as in "notation for partial recursive functions", and $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function". The halting set $\mathrm{K}$ is as in "the halting problem", $\operatorname{Univ}_1$ as in "universal partial recursive function", and $\operatorname{fac}$ as in (7) of "addition, multiplication, exponentiation and truncated subtraction are primitive recursive".

The following hold.

1. (Returning oneself) There is a $1$-place notation $e$ with $\llbracket e \rrbracket_1(y) = e$ for all numbers $y$.
2. (Adding oneself) There is a $1$-place notation $e$ with $\llbracket e \rrbracket_1(y) = e + y$ for all numbers $y$.
3. (Defined only at oneself) There is a $1$-place notation $e$ with $\operatorname{dmn}(e) = \{e\}$.
4. (Defined only above oneself) There is a $1$-place notation $e$ with $\operatorname{dmn}(e) = \{x \in \mathbb{Z}_{\ge 0} : x > e\}$.
5. (Self-call) Let $h$ be the $2$-place partial function such that $h(x, 0) = 1$ and such that $h$ is defined at $\langle x, y + 1 \rangle$ only when $h$ is defined at $\langle x, y \rangle$ and $\operatorname{Univ}_1$ is defined at $\langle x, y \rangle$, and then $h(x, y + 1) = \operatorname{Univ}_1(x, y) \cdot (y + 1)$. Then $h$ is partial recursive. If a number $e$ satisfies, for all $y$, "$\llbracket e \rrbracket_1$ is defined at $\langle y \rangle$ exactly when $h$ is defined at $\langle e, y \rangle$, and then the two values are equal", then $\llbracket e \rrbracket_1 = \operatorname{fac}$; and there is such a $1$-place notation $e$.
6. (The halting set is not determined by the partial functions alone) There are numbers $e$, $e'$ with $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$, $e \in \mathrm{K}$ and $e' \notin \mathrm{K}$. Hence there is no set $C$ of $1$-place partial recursive functions with $\mathrm{K} = \{e : \llbracket e \rrbracket_1 \in C\}$.
:::

## 직관

자기 이름표를 볼 수 있는 기계를 생각해 봅시다. "버튼을 누르면 자기 이름표의 번호를 외친다", "자기 번호가 불릴 때만 문을 연다" 같은 일을 시킬 수 있습니다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]는 부분 재귀 함수를 만들 때 이런 기계를 만들어도 된다고 말합니다. $g(x, y)$의 $x$ 자리를 "내 번호"로 읽으면 됩니다. (1)–(4)는 $g$를 하나씩 정해 넣은 것입니다.

(5)는 프로그램에서 흔히 쓰는 자기 호출입니다. "$0$에서는 $1$이고, $y + 1$에서는 나를 $y$에서 불러 얻은 값에 $y + 1$을 곱한다"는 정의에서 "나를 부른다"를 "내 번호의 프로그램을 돌린다", 곧 $\operatorname{Univ}_1(x, y)$로 읽습니다. 고정점 정리는 그런 $e$가 있다는 것까지만 말하고, 그 부분함수가 전역이고 계승이라는 것은 귀납법으로 따로 보입니다.

(6)은 이름표와 하는 일의 차이를 드러냅니다. (3)의 $e$는 자기 번호에서 멈추므로 $\mathrm{K}$에 듭니다. 하는 일이 똑같은 다른 번호 $e'$은, 그 기계가 $e$에서만 멈추므로 자기 번호 $e'$에서는 멈추지 않습니다. 그래서 [[rice-theorem|라이스 정리]]를 $\mathrm{K}$에 바로 쓸 수 없습니다.

## 증명

:::idea
(1)–(4)는 고정점 정리의 (1)에 알맞은 $2$자리 부분 재귀 함수 $g$를 넣는다. (5)는 $h$를 부분함수의 원시 재귀로 만들고 $y$에 대한 귀납법으로 값을 정한다. (6)은 (3)의 $e$와, 같은 부분함수를 정하는 더 큰 수를 견준다.
:::

:::hint
(3)에서는 $x = y$일 때만 정의되는 $g(x, y)$가 필요하다. $z$가 나오지 않는 관계 "$x = y$"를 $z$에 대해 최소화한다.
:::

:::proof
[[kleene-fixed-point-theorem|클리니의 고정점 정리]]를 "KF", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다. KF의 (1)은 늘 $n = 1$로 쓴다.

**(1), (2)** $g(x, y) = x$는 사영 $\operatorname{Proj}^2_1$이고, $g(x, y) = x + y$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)에 의해 원시 재귀 함수이다. PRec의 (4)에 의해 둘 다 전역인 부분 재귀 함수이므로 KF의 (1)을 쓴다.

**(3), (4)** $R$을 $2$자리 원시 재귀 관계라 하고, $R(x, y)$인 $\langle x, y, z \rangle$ 전체의 $3$자리 관계를 $R'$이라 하자. [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $R'$은 원시 재귀 관계이다. $g(x, y) = \mu z\, [R'(x, y, z)]$는 PRec의 (6)에 의해 부분 재귀 함수이고, [[unbounded-minimization|최소화]]의 (3)에 의해 정확히 $R(x, y)$인 $\langle x, y \rangle$에서 정의된다. KF의 (1)이 주는 $1$자리 표기 $e$에서 $\operatorname{dmn}(e) = \{y : R(e, y)\}$이다. $R(x, y)$를 "$y = x$"와 "$x < y$"로 두면([[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)) 차례로 (3)과 (4)를 얻는다.

**(5)** $\langle x, y, z \rangle$에서 값이 $\operatorname{Univ}_1(x, y) \cdot (y + 1)$이고 $\operatorname{Univ}_1$이 $\langle x, y \rangle$에서 정의될 때만 정의되는 $3$자리 부분함수를 $G$라 하자. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)과 PRec의 (5), (4), (1)에 의해 $G$는 부분 재귀 함수이다. 부분함수의 원시 재귀의 정의([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]])에 의해 $h = \operatorname{Rec}(\operatorname{Const}^1_1, G)$이므로, PRec의 (1)에 의해 $h$는 부분 재귀 함수이다. KF의 (1)을 $h$에 쓰면 진술의 조건을 만족하는 $1$자리 표기 $e$가 있다.

$e$가 그 조건을 만족하는 수라 하자. 모든 $y$에서 $\llbracket e \rrbracket_1$이 $\langle y \rangle$에서 정의되고 값이 $\operatorname{fac}(y)$라는 것을 $y$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.
- $y = 0$: $h$는 $\langle e, 0 \rangle$에서 정의되고 값이 $1 = \operatorname{fac}(0)$이다.
- $y$에서 $y + 1$로: 귀납 가정과 조건에 의해 $h$는 $\langle e, y \rangle$에서 정의된다. 또 $\operatorname{Univ}_1(e, y) = \llbracket e \rrbracket_1(y) = \operatorname{fac}(y)$로 정의된다. 따라서 $h$는 $\langle e, y + 1 \rangle$에서 정의되고 값이 $\operatorname{fac}(y) \cdot (y + 1) = \operatorname{fac}(y + 1)$이다. 조건에 의해 $\llbracket e \rrbracket_1(y + 1)$도 이 값이다.

**(6)** $e$를 (3)의 표기라 하자. $e \in \operatorname{dmn}(e)$이므로 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 (3)에 의해 $e \in \mathrm{K}$이다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (4)에 의해 $e < e'$이고 $\llbracket e' \rrbracket_1 = \llbracket e \rrbracket_1$인 수 $e'$이 있다. $\operatorname{dmn}(e') = \operatorname{dmn}(e) = \{e\}$이고 $e' \ne e$이므로 $e' \notin \operatorname{dmn}(e')$, 곧 $e' \notin \mathrm{K}$이다. $\mathrm{K} = \{e : \llbracket e \rrbracket_1 \in C\}$이면 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$에서 $e \in \mathrm{K}$인 것과 $e' \in \mathrm{K}$인 것이 같아야 하므로, 그런 $C$는 없다.
:::

## 예시와 반례

:::example[자기 자신에서만 정의되지 않는 함수]
(3), (4)의 증명에서 $R(x, y)$를 "$y \ne x$"로 두면 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0} - \{e\}$인 $1$자리 표기 $e$를 얻습니다. 이번에는 $e \notin \mathrm{K}$이고, $e < e'$이며 같은 부분함수를 정하는 $e'$은 $e' \in \operatorname{dmn}(e')$이므로 $\mathrm{K}$에 듭니다. (6)에서 본 어긋남이 반대 방향으로 일어납니다.
:::

:::counterexample[자기보다 1 큰 값을 내라는 요구]
$g(x, y) = \operatorname{Univ}_1(x, y) + 1$로 두면 고정점 정리가 "모든 $y$에서 $\llbracket e \rrbracket_1(y) = \llbracket e \rrbracket_1(y) + 1$"인 $e$를 주는 것처럼 보입니다. $g$는 부분 재귀 함수이므로 정리는 쓸 수 있습니다. 그러나 정리가 말하는 것은 한쪽이 정의될 때 다른 쪽도 정의되고 그때 값이 같다는 것입니다. 어떤 $y$에서 $\llbracket e \rrbracket_1$이 정의되면 그 값 $v$가 $v = v + 1$을 만족해야 하므로 그런 $y$는 없고, 얻은 $e$는 $\llbracket e \rrbracket_1 = \emptyset$인 표기입니다. 자기 호출로 쓴 정의가 부분 재귀 함수를 정한다는 것과 그 함수가 어디선가 값을 갖는다는 것은 다릅니다. (5)에서 귀납법이 따로 필요했던 까닭입니다.
:::

## 확인 질문

:::check[(4)의 e 는 정지 집합 K 에 드는가?]
들지 않습니다. $e > e$가 아니므로 $e \notin \operatorname{dmn}(e)$입니다. 반대로 $e < e'$이고 $\llbracket e' \rrbracket_1 = \llbracket e \rrbracket_1$인 수 $e'$은 $e' > e$이므로 $e' \in \operatorname{dmn}(e) = \operatorname{dmn}(e')$이고 $\mathrm{K}$에 듭니다. (3)의 $e$와 $e'$의 자리가 바뀐 셈입니다.
:::

:::check[유클리드 호제법을 자기 호출로 쓰면 부분 재귀 함수가 되는가?]
됩니다. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 $\operatorname{pair}$로 두 수 $u$, $v$를 $w = \operatorname{pair}(u, v)$ 하나로 묶고, "$u = 0$이면 $v$, 아니면 나를 $w' = \operatorname{pair}(\operatorname{rem}(u, v), u)$에서 부른 값"을 정하려고 합니다. $\operatorname{rem}(u, v)$는 $v$를 $u$로 나눈 나머지입니다([[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)). $S(x, w, s)$를 "$u = 0$이거나 $\mathrm{T}_1(x, w', s)$"라는 원시 재귀 관계로 두고, $s = \mu s\, [S(x, w, s)]$를 찾은 다음 $u = 0$이면 $v$를, 아니면 $\mathrm{U}(s)$를 값으로 합니다. $\mathrm{T}_1$과 $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 원시 재귀이므로 이것은 부분 재귀 함수 $g(x, w)$이고, $g(x, w)$가 정의되는 것은 $u = 0$이거나 $\operatorname{Univ}_1$이 $\langle x, w' \rangle$에서 정의될 때입니다. 고정점 정리의 (1)이 주는 $e$에서 $\llbracket e \rrbracket_1(\operatorname{pair}(6, 4))$를 따라가면
$$
\begin{gathered}
(6, 4), \ (4, 6), \ (2, 4), \ (0, 2)
\end{gathered}
$$
를 거쳐 $2$가 됩니다. $u > 0$이면 $\operatorname{rem}(u, v) < u$이므로 첫 성분이 줄어들어, 귀납법으로 $\llbracket e \rrbracket_1$이 모든 $w$에서 정의된다는 것도 알 수 있습니다.
:::

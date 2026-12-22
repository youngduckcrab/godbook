---
title: 클리니의 고정점 정리
title_en: Kleene's Fixed-Point Theorem
aliases: [클리니의 재귀 정리, 클리니의 둘째 재귀 정리, 표기 고정점, Kleene's recursion theorem, second recursion theorem, Rogers' fixed-point theorem, fixed-point theorem of computability theory]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 부분 재귀 함수 g(x, y) 마다, 자기 자신의 표기 e 를 첫 인자에 넣은 g(e, y) 를 계산하는 표기 e 가 있다. 그래서 재귀 함수 f 마다 e 와 f(e) 가 같은 부분함수를 정하는 표기 e 가 있고, 그런 e 는 얼마든지 큰 것으로 잡을 수 있다. 자기 자신의 표기를 넣은 표기를 만드는 s-m-n 함수를 g 에 넣은 부분함수의 표기를 다시 자기 자신에 넣으면 그 e 가 된다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, partial-functions-of-several-variables, partial-recursive-function, recursion-theorem, s-m-n-theorem, primitive-recursive-function, universal-partial-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, decidable-set-and-relation]
sources:
  - ref: open-logic-project-text
    loc: "The Fixed-Point Theorem 절, Lemma lem:fixed-equiv 와 정리, content/computability/computability-theory/fixed-point-thm.tex:60–149"
    checked: original
    note: "출처는 부분 계산 가능한 g(x, y) 마다 φ_e(y) ≃ g(e, y) 인 e 가 있다는 것과, 계산 가능한 f 마다 φ_e(y) ≃ φ_{f(e)}(y) 인 e 가 있다는 것이 동치라는 보조정리를 두고(60–93행) 앞의 것을 증명한다(104–149행). 이 항목의 (1)의 n = 1 인 경우와 (2)가 그 둘이고, (1)의 증명과 (3)의 증명은 출처의 것을 따른다. 출처의 diag 는 이 항목의 증명의 d 와 같은 일을 하는 함수이고, 출처는 보편 함수에 s-m-n 정리를 써서 얻는다. 출처의 진술은 1자리 부분함수에 관한 것이며, 이 항목은 n자리로 진술했다. 직관의 자기 자신을 찍는 프로그램의 비유는 출처의 설명(151–208행)과 같은 발상이다."
  - ref: sep-recursive-functions
    loc: "3.4절 The Recursion Theorem, Theorem 3.5 와 Corollary 3.2"
    checked: original
    note: "출처의 Theorem 3.5 가 (2)의 n = 1 인 경우이고 Corollary 3.2 가 (1)의 n = 1 인 경우이다. 출처는 정리를 먼저 증명하고 따름정리를 s-m-n 정리로 얻으므로 이 항목과 순서가 반대이다. 출처는 이 정리를 'Fixed Point Theorem' 이라고도 부른다고 적고, f(n) = n 인 수를 주는 정리가 아니라는 것을 f(x) = x + 1 로 설명한다. 예시 '하나를 더하는 함수의 표기 고정점'이 같은 함수를 쓴다. 출처는 φ_n(x) = x × n 인 n 이 있다는 것을 따름정리의 귀결로 적는데, 예시 '증명을 따라가기'가 이것이다."
  - ref: mathlib4-computability
    loc: "PartrecCode.lean:1017–1042, fixed_point 와 fixed_point₂"
    checked: original
    note: "fixed_point 는 (2)의 n = 1 인 경우, fixed_point₂ 는 (1)의 n = 1 인 경우이고, 앞의 것을 먼저 증명한다. 주석은 앞의 것을 로저스의 고정점 정리, 뒤의 것을 클리니의 둘째 재귀 정리라 부른다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_n$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $n$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이며, $W_n$, $k$자리 부분함수, 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 아래에서 $n \ge 0$이고 수는 $\mathbb{Z}_{\ge 0}$의 원소이다. 이 정리는 클리니의 재귀 정리라고도 불리지만, 재귀적으로 정한 함수가 하나 있다는 [[recursion-theorem|재귀 정리]]와는 다른 정리이다.

**표기 고정점.** $f$가 $1$자리 부분함수이고 $f$가 $\langle e \rangle$에서 정의되며 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$일 때 수 $e$를 $f$의 **$n$자리 표기 고정점**(fixed point up to notation)이라 한다. $n = 1$이면 **표기 고정점**이라고만 한다. $f(e) = e$라는 뜻이 아니다.

다음이 성립한다.

1. (자기 자신의 표기) $g$가 $(n+1)$자리 부분 재귀 함수이면 $n$자리 표기 $e$가 있어, 모든 $\vec{y} \in W_n$에서 $\llbracket e \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $g$가 $\langle e \rangle \frown \vec{y}$에서 정의될 때이고, 그때
   $$
   \llbracket e \rrbracket_n(\vec{y}) = g(e, \vec{y})
   $$
   이다.
2. (재귀 함수의 표기 고정점) $f$가 $1$자리 재귀 함수이면 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$인 $n$자리 표기 $e$가 있다.
3. (부분 재귀 함수) $f$가 $1$자리 부분 재귀 함수이면 $n$자리 표기 $e$가 있어, $f$가 $\langle e \rangle$에서 정의되면 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$이고, 정의되지 않으면 $\llbracket e \rrbracket_n = \emptyset$이다.
4. (큰 표기 고정점) $f$가 $1$자리 재귀 함수이면 모든 수 $N$에서 $N < e$이고 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$인 $n$자리 표기 $e$가 있다.
:::

:::english
$\llbracket e \rrbracket_n$ is as in "Kleene's normal form theorem", $n$-place notations are as in "notation for partial recursive functions", and $W_n$, $k$-place partial functions and being defined are as in "composition and primitive recursion of partial functions of several variables". Partial recursive functions and recursive functions are as in "partial recursive functions and recursive functions". Below $n \ge 0$, and a number is an element of $\mathbb{Z}_{\ge 0}$. This theorem is also called Kleene's recursion theorem, but it is different from the "recursion theorem", which says that a recursively defined function exists and is unique.

**Fixed point up to notation.** When $f$ is a $1$-place partial function that is defined at $\langle e \rangle$ and $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$, the number $e$ is called an **$n$-place fixed point up to notation** of $f$. For $n = 1$ we just say **fixed point up to notation**. This does not mean $f(e) = e$.

The following hold.

1. (One's own notation) If $g$ is an $(n+1)$-place partial recursive function, then there is an $n$-place notation $e$ such that for all $\vec{y} \in W_n$, $\llbracket e \rrbracket_n$ is defined at $\vec{y}$ exactly when $g$ is defined at $\langle e \rangle \frown \vec{y}$, and then $\llbracket e \rrbracket_n(\vec{y}) = g(e, \vec{y})$.
2. (Recursive functions) If $f$ is a $1$-place recursive function, then there is an $n$-place notation $e$ with $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$.
3. (Partial recursive functions) If $f$ is a $1$-place partial recursive function, then there is an $n$-place notation $e$ such that $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$ if $f$ is defined at $\langle e \rangle$, and $\llbracket e \rrbracket_n = \emptyset$ if it is not.
4. (Large fixed points) If $f$ is a $1$-place recursive function, then for every number $N$ there is an $n$-place notation $e$ with $N < e$ and $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$.
:::

## 직관

"다음을 쓰고, 이어서 따옴표에 넣어 다시 쓰라"는 지시문을 생각해 봅시다. 이 지시문 뒤에 지시문 자신을 따옴표에 넣어 붙이고 그대로 따르면, 쓴 결과가 따른 글 전체와 똑같아집니다. 자기 자신을 찍어 내는 프로그램이 이렇게 만들어집니다. 프로그램이 자기 자신을 통째로 품을 수는 없지만, "주어진 글에 그 글 자신을 넣어 완성하라"는 부분을 품을 수는 있습니다.

이 정리에서 그 부분이 $\operatorname{S}^1_n(x, x)$입니다. 수 $x$를 $(n+1)$자리 표기로 읽고 첫 인자에 $x$ 자신을 넣은 $n$자리 표기를 만드는 일입니다. $g$에 $x$ 대신 이 수를 넣은 부분함수를 적은 표기를 $c$라 하고 $e = \operatorname{S}^1_n(c, c)$로 두면, $e$가 하는 일은 "$c$에 $c$를 넣은 것", 곧 "$g$에 $\operatorname{S}^1_n(c, c)$를 넣은 것"이고 그 수가 바로 $e$입니다. 비유와 다른 점은, 여기서는 글자를 베끼는 대신 표기의 부호를 원시 재귀 함수로 계산한다는 것입니다.

(2)는 "프로그램을 고치는 방법"으로 읽으면 뜻이 뚜렷합니다. $f$가 프로그램을 다른 프로그램으로 바꾸는 계산 가능한 방법이면, 고치기 전과 고친 뒤에 하는 일이 같은 프로그램이 반드시 있습니다. 쓸 때는 (1)이 편합니다. 부분 재귀 함수를 정하면서 그 함수의 표기 $e$를 이미 아는 것처럼 써도 된다는 말이기 때문입니다.

## 증명

:::idea
$x$를 자기 자신에 넣은 표기 $\operatorname{S}^1_n(x, x)$를 $g$의 첫 인자에 넣은 부분함수를 먼저 만들고, 그 부분함수의 표기를 다시 자기 자신에 넣는다. 나머지는 $g$를 알맞게 골라 얻는다.
:::

:::hint
$G(x, \vec{y}) = g(\operatorname{S}^1_n(x, x), \vec{y})$의 표기를 $c$라 하고 $\operatorname{S}^1_n(c, c)$가 무엇을 하는지 s-m-n 정리로 따라가 본다.
:::

:::hint
(4)에서는 $N$ 이하의 수에서 $f$의 값을 바꾸어, $N$ 이하의 수가 표기 고정점이 되지 못하게 한다.
:::

:::proof
[[s-m-n-theorem|s-m-n 정리]]를 "SMN", [[kleene-normal-form-theorem|클리니 표준형 정리]]를 "NF", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** $\langle x \rangle \frown \vec{y}$($\vec{y} \in W_n$)에서 값이 $\operatorname{S}^1_n(x, x)$인 $(n+1)$자리 함수를 $d$라 하자. SMN의 (2)와 [[primitive-recursive-function|원시 재귀 함수]]의 (7)에 의해 $d$는 원시 재귀 함수이고, PRec의 (4)에 의해 재귀 함수이다. 따라서 $(n+1)$자리 부분함수
$$
\begin{aligned}
G = \operatorname{Comp}_{n+1}\bigl(&g, d, \operatorname{Proj}^{n+1}_2, \dots, \\
&\operatorname{Proj}^{n+1}_{n+1}\bigr)
\end{aligned}
$$
은 PRec의 (1)에 의해 부분 재귀 함수이다($n = 0$이면 $G = \operatorname{Comp}_1(g, d)$이다). 안쪽 함수가 모두 전역이므로, $G$가 $\langle x \rangle \frown \vec{y}$에서 정의되는 것은 정확히 $g$가 $\langle \operatorname{S}^1_n(x, x) \rangle \frown \vec{y}$에서 정의될 때이고, 그때 $G(x, \vec{y}) = g(\operatorname{S}^1_n(x, x), \vec{y})$이다.

NF의 (3)에 의해 $G = \llbracket c \rrbracket_{n+1}$인 $(n+1)$자리 표기 $c$가 있다. $e = \operatorname{S}^1_n(c, c)$로 둔다. SMN의 (3)에 의해 $e$는 $n$자리 표기이다. $\vec{y} \in W_n$에 대하여 다음은 서로 같다.
- $\llbracket e \rrbracket_n$이 $\vec{y}$에서 정의된다.
- $\llbracket c \rrbracket_{n+1}$이 $\langle c \rangle \frown \vec{y}$에서 정의된다(SMN의 (4), $m = 1$).
- $g$가 $\langle \operatorname{S}^1_n(c, c) \rangle \frown \vec{y}$, 곧 $\langle e \rangle \frown \vec{y}$에서 정의된다(위에서 본 $G$의 정의역).

이때 값은
$$
\begin{aligned}
\llbracket e \rrbracket_n(\vec{y}) &= \llbracket c \rrbracket_{n+1}(c, \vec{y}) \\
&= G(c, \vec{y}) \\
&= g(\operatorname{S}^1_n(c, c), \vec{y}) \\
&= g(e, \vec{y})
\end{aligned}
$$
이다.

**(3)** $\operatorname{Univ}_n$은 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 것이다. $f$가 $\langle x \rangle$에서 정의되고 $\operatorname{Univ}_n$이 $\langle f(x) \rangle \frown \vec{y}$에서 정의되는 $\langle x \rangle \frown \vec{y}$에서만 정의되고 거기서 값이 $\operatorname{Univ}_n(f(x), \vec{y})$인 $(n+1)$자리 부분함수를 $g$라 하자. 이것은 $\operatorname{Univ}_n$에 $\operatorname{Comp}_{n+1}(f, \operatorname{Proj}^{n+1}_1)$과 사영을 넣은 합성이므로, 같은 항목의 (1)과 PRec의 (1)에 의해 부분 재귀 함수이다. (1)을 $g$에 써서 얻은 $n$자리 표기를 $e$라 하자.

$f$가 $\langle e \rangle$에서 정의되면, $\llbracket e \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $\operatorname{Univ}_n$이 $\langle f(e) \rangle \frown \vec{y}$에서, 곧 $\llbracket f(e) \rrbracket_n$이 $\vec{y}$에서 정의될 때이고 그때 두 값이 같다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$이다. $f$가 $\langle e \rangle$에서 정의되지 않으면 $g$는 어떤 $\langle e \rangle \frown \vec{y}$에서도 정의되지 않으므로 $\llbracket e \rrbracket_n = \emptyset$이다.

**(2)** 재귀 함수는 전역인 부분 재귀 함수이므로 (3)에서 $f$는 늘 $\langle e \rangle$에서 정의된다.

**(4)** 길이가 $n$이고 성분이 모두 $0$인 기호열을 $\vec{0}$이라 하자. $i \le N$이고 $\llbracket i \rrbracket_n$이 $\vec{0}$에서 정의되는 $i$마다의 값 $\llbracket i \rrbracket_n(\vec{0})$은 유한 개이므로, 이 값들을 모두 더하고 $1$을 더한 수를 $a$라 하면($i$가 하나도 없으면 $a = 1$) $a$는 그 값들 모두보다 크다. $\operatorname{Const}^n_a$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이므로 PRec의 (4)와 NF의 (3)에 의해 $\llbracket b \rrbracket_n = \operatorname{Const}^n_a$인 수 $b$가 있다. $i \le N$이면 $\llbracket i \rrbracket_n$은 $\vec{0}$에서 정의되지 않거나 거기서 값이 $a$보다 작으므로
$$
\llbracket i \rrbracket_n \ne \llbracket b \rrbracket_n \quad (i \le N)
$$
이다. $x \le N$이면 $f'(x) = b$이고 $x > N$이면 $f'(x) = f(x)$인 $1$자리 함수 $f'$을 둔다. $x \le N$인 $\langle x \rangle$ 전체는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀 관계이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (4)에 의해 $f'$은 재귀 함수이다. (2)에 의해 $\llbracket e \rrbracket_n = \llbracket f'(e) \rrbracket_n$인 $n$자리 표기 $e$가 있다. $e \le N$이면 $\llbracket e \rrbracket_n = \llbracket b \rrbracket_n$이 되어 위와 어긋난다. 따라서 $e > N$이고, $f'(e) = f(e)$이므로 $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$이다.
:::

## 예시와 반례

:::example[하나를 더하는 함수의 표기 고정점]
$f(x) = x + 1$은 재귀 함수이고 $f(e) = e$인 수 $e$는 없습니다. 그래도 (2)에 의해 $\llbracket e \rrbracket_1 = \llbracket e + 1 \rrbracket_1$인 $1$자리 표기 $e$가 있고, (4)에 의해 그런 $e$는 얼마든지 큰 것이 있습니다.

표기가 아닌 수까지 치면 바로 찾을 수도 있습니다. $0 = \operatorname{code}(\varepsilon)$과 $1 = \operatorname{code}(0)$은 길이가 $2$보다 짧은 열의 부호여서 표기가 아닙니다([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)). 그래서 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset = \llbracket 1 \rrbracket_1$이고 $0$은 $f$의 표기 고정점입니다. (2)가 주는 것은 이런 우연이 아니라 표기인 표기 고정점입니다.
:::

:::example[증명을 따라가기]
$g(x, y) = x \cdot y$로 (1)의 증명을 $n = 1$에서 따라가 봅니다. $G(x, y) = \operatorname{S}^1_1(x, x) \cdot y$이고, $G = \llbracket c \rrbracket_2$인 $2$자리 표기 $c$를 잡아 $e = \operatorname{S}^1_1(c, c)$로 둡니다. 그러면
$$
\begin{aligned}
\llbracket e \rrbracket_1(y) &= \llbracket c \rrbracket_2(c, y) \\
&= \operatorname{S}^1_1(c, c) \cdot y \\
&= e \cdot y
\end{aligned}
$$
입니다. $c$를 만들 때 $e$는 아직 없었습니다. $c$는 "$x$에 $x$를 넣은 표기를 $y$에 곱하라"는 말만 담고 있고, $c$를 자기 자신에 넣은 다음에야 그 표기가 $e$가 됩니다.
:::

:::counterexample[표기 고정점이 없는 함수]
(2)에서 $f$가 재귀 함수라는 가정을 뺄 수 없습니다. $\llbracket e \rrbracket_1 = \emptyset$이면 $f(e) = 24$이고 아니면 $f(e) = 0$인 $1$자리 함수 $f$를 봅시다. $24 = \operatorname{code}(1, 1)$은 $\operatorname{Succ}$의 표기이므로([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)) $\llbracket 24 \rrbracket_1 = \operatorname{Succ} \ne \emptyset$이고 $\llbracket 0 \rrbracket_1 = \emptyset$입니다. $\llbracket e \rrbracket_1$이 공집합이면 $\llbracket f(e) \rrbracket_1$은 공집합이 아니고, 공집합이 아니면 $\llbracket f(e) \rrbracket_1$은 공집합이므로, 어떤 $e$도 $f$의 표기 고정점이 아닙니다. 따라서 (2)에 의해 $f$는 재귀 함수가 아닙니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 글 "Recursive Functions"는 이 정리를 클리니의 1938년 논문의 것으로 적습니다. 정리의 이름은 글마다 다릅니다. 재귀 정리라고도 하고 고정점 정리라고도 하며, 진술 (2)를 로저스의 고정점 정리로, (1)을 클리니의 둘째 재귀 정리로 나누어 부르기도 합니다.

## 확인 질문

:::check[(3)에서 어디서도 정의되지 않는 f 를 넣으면 무엇을 얻는가?]
$f = \emptyset$이면 $f$는 어떤 $\langle e \rangle$에서도 정의되지 않으므로 $\llbracket e \rrbracket_n = \emptyset$인 $n$자리 표기 $e$를 얻습니다. 그런 표기가 있다는 것은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에서 이미 압니다. (3)의 쓸모는 $f(e)$가 정의되는지 모르는 채로도 $e$를 얻을 수 있다는 데 있습니다.
:::

:::check[n = 0 일 때 (1)은 무엇을 말하는가?]
$g$가 $1$자리 부분 재귀 함수이면, $\llbracket e \rrbracket_0$이 $\varepsilon$에서 정의되는 것이 정확히 $g$가 $\langle e \rangle$에서 정의될 때이고 그때 값이 $g(e)$인 $0$자리 표기 $e$가 있다는 말입니다. 예를 들어 $g(x) = x$이면 입력 없이 자기 자신의 표기를 값으로 내는 표기, 곧 $\llbracket e \rrbracket_0(\varepsilon) = e$인 $e$를 얻습니다.
:::

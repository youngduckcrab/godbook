---
title: s-m-n 정리
title_en: The s-m-n Theorem
aliases: [s-m-n 정리, smn 정리, 매개변수 정리, 인자 고정 정리, s-m-n theorem, parameter theorem]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: m, n ≥ 0 마다, 수 e 와 m개의 수 a₁, …, a_m 에서 표기 하나의 부호를 주는 원시 재귀 함수 S^m_n 을 만든다. S^m_n(e, a₁, …, a_m) 이 정하는 n자리 부분함수는, e 가 정하는 (m+n)자리 부분함수의 앞의 m개 인자를 a₁, …, a_m 으로 고정한 것과 같다. 그래서 (m+n)자리 부분 재귀 함수의 앞 인자를 고정한 부분함수를 정하는 수를 원시 재귀 함수로 얻는다. 상수함수의 표기를 주는 원시 재귀 함수 cst_n 을 함께 만든다.
requires: [kleene-normal-form-theorem, notation-for-partial-recursive-functions, partial-functions-of-several-variables, primitive-recursive-function, basic-primitive-recursive-functions, code-of-finite-sequence, closure-under-operations, partial-recursive-function, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "The s-m-n Theorem 절, content/computability/computability-theory/s-m-n.tex:12–40"
    checked: original
    note: "출처는 m, n 마다 원시 재귀 함수 s^m_n 이 있어 φ_{s^m_n(e, a_0, …, a_{m−1})}(y_0, …, y_{n−1}) 와 φ_e(a_0, …, a_{m−1}, y_0, …, y_{n−1}) 가 같은 곳에서 정의되고 같은 값이라는 정리를 진술하고(19–28행), 증명은 적지 않는다. 앞뒤의 설명은 정리의 진술을 이해하는 것이 어려운 부분이고 이해하면 꽤 당연해 보일 것이라 하고(12–17행), s^m_n 을 (m+n)자리 함수의 프로그램 e 와 고정한 입력을 받아 남은 인자의 n자리 함수의 프로그램을 돌려주는 것으로 생각하라고 적는다(30–35행). 이 항목의 (4)가 그 정리이고, S^m_n 을 합성 표기로 직접 만들어 증명한다. 출처는 인자의 첨자를 0 부터 센다."
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, Code.const(93–96), curry(109–112), eval_curry(501), primrec_const(503–507), primrec₂_curry(509–511), smn(519–525)"
    checked: original
    note: "mathlib 은 상수 n 을 내는 코드를 const 0 = zero, const (n + 1) = comp succ (const n) 으로 정의하고(94–96행), 코드 c 와 수 n 에서 comp c (pair (const n) id) 로 curry c n 을 정의하며(111–112행), eval (curry c n) x = eval c (pair n x) 를 증명한다(501행). const 와 curry 가 원시 재귀라는 것(503–511행)으로 'The S_n^m theorem' 이라는 설명이 붙은 smn(519–525행)을 얻는다. 이 항목의 cst_n 은 const 와 같은 발상이고, S^m_n 은 curry 처럼 e 를 상수의 표기와 사영의 표기와 합성한 표기이다. mathlib 의 코드는 한 인자를 짝 부호로 받으므로 고정하는 인자가 하나이다."
  - ref: carneiro-formalizing-computability
    loc: "5.1 Codes for functions, 12쪽"
    checked: original
    note: "출처는 코드 위의 함수 const 와 curry 가 원시 재귀이고 eval (const a) n = a, eval (curry c m) n = eval c (m, n) 이라고 적은 뒤, 'the rather understated fact that curry is primitive recursive is a form of the s-m-n theorem of recursion theory' 라 한다(12쪽)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 표준형과 s-m-n 의 증명 길을 통독하고 출처가 그 자리에 증명을 적지 않는다는 것을 원문으로 확인"
updated: 2026-12-17
---

:::statement
표기, $k$자리 표기, 원시 재귀 표기, $\operatorname{den}(e)$와 합성 표기 규칙은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이고, $\llbracket e \rrbracket_k$는 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이다. $\operatorname{code}$와 $\operatorname{code}(x_1, \dots, x_k)$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $W_k$, 정의된다, $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $k$자리 함수, 원시 재귀 함수, $\operatorname{Proj}^k_i$, $\operatorname{Rec}$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이며, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 아래에서 $m, n \ge 0$이고, $\vec{a} = \langle a_1, \dots, a_m \rangle \in W_m$, $\vec{y} \in W_n$일 때 $f(\vec{a}, \vec{y})$는 $f(\vec{a} \frown \vec{y})$이다.

**상수의 표기.** 모든 수 $a$에서
$$
\begin{aligned}
\operatorname{cst}_n(0) &= \operatorname{code}(3, n, z, 0), \\
\operatorname{cst}_n(a + 1) &= \operatorname{code}(3, n, u, c_a), \\
c_a &= \operatorname{code}(\langle \operatorname{cst}_n(a) \rangle)
\end{aligned}
$$
($z = \operatorname{code}(0, 0)$, $u = \operatorname{code}(1, 1)$)
인 $1$자리 함수를 $\operatorname{cst}_n$으로 쓴다([[primitive-recursive-function|원시 재귀 함수]]의 (2)에 의해 하나로 정해진다).

**인자를 고정한 표기.** 수 $e$와 $\vec{a} \in W_m$에서 값이
$$
\operatorname{S}^m_n(e, \vec{a}) = \operatorname{code}(3, n, e, w)
$$
인 $(m+1)$자리 함수를 $\operatorname{S}^m_n$으로 쓴다. 여기서 $w$는 다음 $m + n$개의 수를 이 순서로 늘어놓은 기호열의 부호이다.
$$
\begin{gathered}
\operatorname{cst}_n(a_1), \dots, \\
\operatorname{cst}_n(a_m), \\
\operatorname{code}(2, n, 1), \dots, \\
\operatorname{code}(2, n, n)
\end{gathered}
$$

다음이 성립한다.

1. (상수의 표기) $\operatorname{cst}_n$은 원시 재귀 함수이다. 모든 수 $a$에서 $\operatorname{cst}_n(a)$는 $n$자리 원시 재귀 표기이고 $\operatorname{den}(\operatorname{cst}_n(a)) = \operatorname{Const}^n_a$이다.
2. (원시 재귀성) $\operatorname{S}^m_n$은 $(m+1)$자리 원시 재귀 함수이다.
3. (표기가 되는 때) $\operatorname{S}^m_n(e, \vec{a})$가 표기인 것은 정확히 $e$가 $(m+n)$자리 표기일 때이고, 그때 $\operatorname{S}^m_n(e, \vec{a})$는 $n$자리 표기이며
   $$
   \begin{aligned}
   &\operatorname{den}(\operatorname{S}^m_n(e, \vec{a})) \\
   &\quad = \operatorname{Comp}_n\bigl(\operatorname{den}(e), \\
   &\qquad \operatorname{Const}^n_{a_1}, \dots, \\
   &\qquad \operatorname{Const}^n_{a_m}, \\
   &\qquad \operatorname{Proj}^n_1, \dots, \operatorname{Proj}^n_n\bigr)
   \end{aligned}
   $$
   이다.
4. (s-m-n 정리) 모든 수 $e$와 $\vec{a} \in W_m$, $\vec{y} \in W_n$에서, $\llbracket \operatorname{S}^m_n(e, \vec{a}) \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $\llbracket e \rrbracket_{m+n}$이 $\vec{a} \frown \vec{y}$에서 정의될 때이고, 그때
   $$
   \llbracket \operatorname{S}^m_n(e, \vec{a}) \rrbracket_n(\vec{y}) = \llbracket e \rrbracket_{m+n}(\vec{a}, \vec{y})
   $$
   이다.
5. (부분 재귀 함수의 인자 고정) $h$가 $(m+n)$자리 부분 재귀 함수이면 $m$자리 원시 재귀 함수 $\sigma$가 있어, 모든 $\vec{a} \in W_m$에서 $\sigma(\vec{a})$는 $n$자리 표기이고, 모든 $\vec{y} \in W_n$에서 $\llbracket \sigma(\vec{a}) \rrbracket_n$이 $\vec{y}$에서 정의되는 것은 정확히 $h$가 $\vec{a} \frown \vec{y}$에서 정의될 때이며, 그때 $\llbracket \sigma(\vec{a}) \rrbracket_n(\vec{y}) = h(\vec{a}, \vec{y})$이다.
:::

:::english
Notations and $\operatorname{den}(e)$ are as in "notations for partial recursive functions", $\llbracket e \rrbracket_k$ as in "Kleene's normal form theorem". Let $m, n \ge 0$.

**Notations for constants.** $\operatorname{cst}_n$ is the $1$-place function with $\operatorname{cst}_n(0) = \operatorname{code}(3, n, \operatorname{code}(0, 0), 0)$ and $\operatorname{cst}_n(a + 1) = \operatorname{code}(3, n, \operatorname{code}(1, 1), \operatorname{code}(\langle \operatorname{cst}_n(a) \rangle))$.

**Fixing arguments.** $\operatorname{S}^m_n(e, \vec{a}) = \operatorname{code}(3, n, e, w)$, where $w$ codes the sequence $\operatorname{cst}_n(a_1), \dots, \operatorname{cst}_n(a_m)$ followed by $\operatorname{code}(2, n, 1), \dots, \operatorname{code}(2, n, n)$.

The following hold.

1. $\operatorname{cst}_n$ is primitive recursive; each $\operatorname{cst}_n(a)$ is an $n$-place primitive recursive notation with $\operatorname{den}(\operatorname{cst}_n(a)) = \operatorname{Const}^n_a$.
2. $\operatorname{S}^m_n$ is an $(m+1)$-place primitive recursive function.
3. $\operatorname{S}^m_n(e, \vec{a})$ is a notation iff $e$ is an $(m+n)$-place notation; then it is an $n$-place notation, and its denotation is the composition under $\operatorname{Comp}_n$ of $\operatorname{den}(e)$ with $\operatorname{Const}^n_{a_1}, \dots, \operatorname{Const}^n_{a_m}$ and $\operatorname{Proj}^n_1, \dots, \operatorname{Proj}^n_n$.
4. (The s-m-n theorem) For all $e$, $\vec{a} \in W_m$ and $\vec{y} \in W_n$, $\llbracket \operatorname{S}^m_n(e, \vec{a}) \rrbracket_n$ is defined at $\vec{y}$ iff $\llbracket e \rrbracket_{m+n}$ is defined at $\vec{a} \frown \vec{y}$, and then the values are equal.
5. For every $(m+n)$-place partial recursive $h$ there is an $m$-place primitive recursive $\sigma$ such that each $\sigma(\vec{a})$ is an $n$-place notation and $\llbracket \sigma(\vec{a}) \rrbracket_n(\vec{y})$ is defined iff $h(\vec{a}, \vec{y})$ is, with equal values.
:::

## 직관

$(m+n)$자리 부분함수의 앞 인자 $m$개를 $\vec{a}$로 고정하면 남은 $n$개 인자의 부분함수가 됩니다. s-m-n 정리는 그 부분함수를 정하는 수를 $e$와 $\vec{a}$에서 원시 재귀 함수로 얻을 수 있다고 말합니다. 만드는 법은 단순합니다. "입력 $\vec{y}$에 대해 먼저 상수 $a_1, \dots, a_m$을 만들고, 그 뒤에 $\vec{y}$를 그대로 붙여서 $e$에 넘긴다"는 합성 표기를 적으면 됩니다. 상수 $a$를 만드는 표기는 $0$에서 다음 수 함수를 $a$번 합성한 $\operatorname{cst}_n(a)$입니다.

$\operatorname{S}^m_n$은 $e$를 계산하지도, $e$가 표기인지 검사하지도 않고 부호만 만듭니다. 그래서 원시 재귀 함수입니다. $e$가 알맞은 표기가 아니면 만들어진 수도 표기가 아니고, 양쪽 모두 어디서도 정의되지 않는 부분함수가 되어 (4)가 그대로 성립합니다.

## 증명

:::proof
"표기의 (n)"은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (n)이고, "부호의 (n)"은 [[code-of-finite-sequence|유한열의 부호]]의 (n)이다. 표기 전체의 집합 $\operatorname{Nt}$와 원시 재귀 표기 전체의 집합 $\operatorname{Nt}_{\mathrm{PR}}$은 표기의 규칙에 대해 닫혀 있다([[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (2)). $\operatorname{Nt}_{\mathrm{PR}}$에는 최소화 표기 규칙이 없지만 아래에서 쓰는 것은 합성 표기 규칙뿐이다.

**(1)** $\operatorname{cst}_n(a)$가 $n$자리 원시 재귀 표기이고 $\operatorname{den}(\operatorname{cst}_n(a)) = \operatorname{Const}^n_a$라는 것을 $a$에 대한 귀납으로 보인다.
- $a = 0$: $\operatorname{code}(0, 0)$은 $\operatorname{Zero}$의 표기, 곧 $0$자리 원시 재귀 표기이다. 합성 표기 규칙을 바깥 표기 $\operatorname{code}(0, 0)$과 안쪽 표기 $0$개($m = 0$, 그 열의 부호는 $\operatorname{code}(\varepsilon) = 0$)에 쓰면 $\operatorname{cst}_n(0)$은 $n$자리 원시 재귀 표기이다. 표기의 (3)에 의해 $\operatorname{den}(\operatorname{cst}_n(0)) = \operatorname{Comp}_n(\operatorname{Zero})$이고, 이것은 모든 $\vec{y} \in W_n$에서 정의되고 값이 $\operatorname{Zero}(\varepsilon) = 0$인 $n$자리 함수, 곧 $\operatorname{Const}^n_0$이다.
- $a$에서 $a + 1$로: $\operatorname{code}(1, 1)$은 $\operatorname{Succ}$의 표기, 곧 $1$자리 원시 재귀 표기이고, 귀납 가정에 의해 $\operatorname{cst}_n(a)$는 $n$자리 원시 재귀 표기이다. 합성 표기 규칙에 의해 $\operatorname{cst}_n(a + 1)$은 $n$자리 원시 재귀 표기이고, 표기의 (3)에 의해 $\operatorname{den}(\operatorname{cst}_n(a + 1)) = \operatorname{Comp}_n(\operatorname{Succ}, \operatorname{Const}^n_a)$이다. 이것은 모든 $\vec{y}$에서 정의되고 값이 $a + 1$이므로 $\operatorname{Const}^n_{a+1}$이다.

두 함수가 같다는 것은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의한다.

$\operatorname{cst}_n$이 원시 재귀 함수라는 것을 보인다. $\langle a, v \rangle$에서 값이 $\operatorname{code}(3, n, \operatorname{code}(1, 1), \operatorname{code}(\langle v \rangle))$인 $2$자리 함수를 $r_n$이라 하자. 부호의 (4)에 의해 길이 $1$인 기호열과 길이 $4$인 기호열의 부호를 주는 함수는 원시 재귀 함수이므로, $r_n$은 이것들과 상수함수 $\operatorname{Const}^2_3$, $\operatorname{Const}^2_n$, $\operatorname{Const}^2_{\operatorname{code}(1, 1)}$, 사영 $\operatorname{Proj}^2_2$의 합성이고, [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이다. $b_n = \operatorname{cst}_n(0)$으로 두면 $\operatorname{cst}_n(0) = \operatorname{Const}^0_{b_n}(\varepsilon)$이고 $\operatorname{cst}_n(a + 1) = r_n(a, \operatorname{cst}_n(a))$이므로, 같은 항목의 (3)에 의해 $\operatorname{cst}_n = \operatorname{Rec}(\operatorname{Const}^0_{b_n}, r_n)$이다. 같은 항목의 (4)에 의해 이것은 원시 재귀 함수이다.

**(2)** $\operatorname{S}^m_n(e, \vec{a})$는 길이 $4$인 기호열의 부호를 주는 원시 재귀 함수에 $\operatorname{Const}^{m+1}_3$, $\operatorname{Const}^{m+1}_n$, $\operatorname{Proj}^{m+1}_1$과, $\langle e \rangle \frown \vec{a}$에서 값이 $w$인 함수를 넣은 합성이다. 그 마지막 함수는 길이 $m + n$인 기호열의 부호를 주는 원시 재귀 함수(부호의 (4))에, $\operatorname{cst}_n$과 $\operatorname{Proj}^{m+1}_{i+1}$의 합성($1 \le i \le m$)과 상수함수 $\operatorname{Const}^{m+1}_{\operatorname{code}(2, n, j)}$($1 \le j \le n$)를 넣은 합성이다. (1)과 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $\operatorname{S}^m_n$은 원시 재귀 함수이다.

**(3)** $\operatorname{S}^m_n(e, \vec{a}) = \operatorname{code}(3, n, e, w)$의 안쪽 열을 $g_1, \dots, g_{m+n}$이라 하자. 곧 $1 \le i \le m$이면 $g_i = \operatorname{cst}_n(a_i)$이고 $1 \le j \le n$이면 $g_{m+j} = \operatorname{code}(2, n, j)$이다. (1)에 의해 $g_i$($i \le m$)는 $n$자리 표기이고, $\operatorname{code}(2, n, j)$는 $\operatorname{Proj}^n_j$의 표기, 곧 $n$자리 표기이다. 따라서 안쪽 열은 모두 $n$자리 표기이다.

$e$가 $(m+n)$자리 표기이면, 합성 표기 규칙(바깥 표기 $e$, 안쪽 표기 $m + n$개)에 의해 $\operatorname{S}^m_n(e, \vec{a})$는 $n$자리 표기이다. 거꾸로 $\operatorname{S}^m_n(e, \vec{a})$가 표기이면, 그 첫째 성분이 $3$이므로 표기의 (1)의 (ii)에 의해 셋째 성분 $e$는 표기이고, 넷째 성분 $w$가 부호인 열의 길이 $m + n$에 대해 $(m+n)$자리 표기이다.

이때 표기의 (3)에 의해 $\operatorname{den}(\operatorname{S}^m_n(e, \vec{a}))$는 $\operatorname{den}(e)$와 $\operatorname{den}(g_1), \dots, \operatorname{den}(g_{m+n})$의 합성 $\operatorname{Comp}_n$이고, (1)과 표기의 (3)에 의해 $\operatorname{den}(g_i) = \operatorname{Const}^n_{a_i}$, $\operatorname{den}(g_{m+j}) = \operatorname{Proj}^n_j$이다.

**(4)** 두 경우로 나눈다.
- $e$가 $(m+n)$자리 표기인 경우. (3)에 의해 $\operatorname{S}^m_n(e, \vec{a})$는 $n$자리 표기이고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket \operatorname{S}^m_n(e, \vec{a}) \rrbracket_n = \operatorname{den}(\operatorname{S}^m_n(e, \vec{a}))$, $\llbracket e \rrbracket_{m+n} = \operatorname{den}(e)$이다. (3)의 합성의 안쪽 함수는 모두 전역이고 $\vec{y}$에서의 값이 차례로 $a_1, \dots, a_m, y_1, \dots, y_n$이므로, 부분함수의 합성의 정의에 의해 그 합성이 $\vec{y}$에서 정의되는 것은 정확히 $\operatorname{den}(e)$가 $\vec{a} \frown \vec{y}$에서 정의될 때이고 그때 값은 $\operatorname{den}(e)(\vec{a}, \vec{y})$이다.
- $e$가 $(m+n)$자리 표기가 아닌 경우. (3)에 의해 $\operatorname{S}^m_n(e, \vec{a})$는 표기가 아니므로 $n$자리 표기도 아니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket \operatorname{S}^m_n(e, \vec{a}) \rrbracket_n = \emptyset$이고 $\llbracket e \rrbracket_{m+n} = \emptyset$이므로, 양쪽 모두 어디서도 정의되지 않는다.

**(5)** [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $h = \llbracket e \rrbracket_{m+n}$인 $(m+n)$자리 표기 $e$가 있다. $m$자리 원시 재귀 함수 $\operatorname{Const}^m_e$, $\operatorname{Proj}^m_1, \dots, \operatorname{Proj}^m_m$을 $\operatorname{S}^m_n$의 자리에 차례로 넣은 합성을 $\sigma$로 두면, $\sigma$는 원시 재귀 함수이고(위의 (2)와 [[primitive-recursive-function|원시 재귀 함수]]의 (4)) $\sigma(\vec{a}) = \operatorname{S}^m_n(e, \vec{a})$이다. (3)에 의해 $\sigma(\vec{a})$는 $n$자리 표기이고, (4)에서 $\llbracket e \rrbracket_{m+n} = h$로 바꾸면 나머지가 나온다.
:::

## 예시와 반례

:::example[덧셈의 첫 인자를 3 으로 고정하기]
$p = \operatorname{code}(2, 1, 1)$, $q = \operatorname{code}(2, 3, 3)$, $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$, $d = \operatorname{code}(4, 2, p, g)$로 두면 $d$는 $2$자리 표기이고, [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)으로 읽은 $\operatorname{den}(d) = \operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3))$은 덧셈입니다. $m = n = 1$, $a_1 = 3$으로 두면
$$
\begin{aligned}
&\operatorname{S}^1_1(d, 3) = \operatorname{code}(3, 1, d, w), \\
&w = \operatorname{code}(\operatorname{cst}_1(3), \operatorname{code}(2, 1, 1))
\end{aligned}
$$
이고, (3)에 의해 이것은 $1$자리 표기이며 그것이 나타내는 부분함수의 $y$에서의 값은 $\operatorname{den}(d)(3, y) = 3 + y$입니다. (4)에 의해 $\llbracket \operatorname{S}^1_1(d, 3) \rrbracket_1(y) = 3 + y$입니다. 여기서 $\operatorname{cst}_1(3)$은 $\operatorname{Zero}$ 뒤에 $\operatorname{Succ}$을 세 번 합성한 $1$자리 표기입니다.
:::

:::counterexample[자리 수가 맞지 않는 e]
$\operatorname{code}(1, 1)$은 $1$자리 표기이고 $2$자리 표기가 아닙니다. (3)에 의해 $\operatorname{S}^1_1(\operatorname{code}(1, 1), 3)$은 표기가 아니므로 $\llbracket \operatorname{S}^1_1(\operatorname{code}(1, 1), 3) \rrbracket_1 = \emptyset$입니다. 이것은 (4)와 어긋나지 않습니다. $\llbracket \operatorname{code}(1, 1) \rrbracket_2$도 $\emptyset$이기 때문입니다. $\operatorname{S}^m_n$은 $e$가 알맞은 표기인지 검사하지 않으므로, 결과가 표기인지는 $e$에 달려 있습니다.
:::

## 확인 질문

:::check[S⁰ₙ(e) 는 무엇을 정하는가?]
$m = 0$이면 고정할 인자가 없고 $\operatorname{S}^0_n(e) = \operatorname{code}(3, n, e, w)$, $w = \operatorname{code}(\operatorname{code}(2, n, 1), \dots, \operatorname{code}(2, n, n))$입니다. (4)에 의해 모든 $\vec{y}$에서 $\llbracket \operatorname{S}^0_n(e) \rrbracket_n$과 $\llbracket e \rrbracket_n$은 같은 곳에서 정의되고 값이 같으므로, 두 $n$자리 부분함수는 같습니다. 그러나 [[code-of-finite-sequence|유한열의 부호]]의 (2)(i)에 의해 $e < \operatorname{S}^0_n(e)$이므로 두 수는 다릅니다.
:::

:::check[$\operatorname{S}^m_0(e, \vec{a})$ 는 무엇을 정하는가?]
$n = 0$이면 $\operatorname{S}^m_0(e, \vec{a})$는 $0$자리 부분함수를 정합니다. $W_0$의 원소는 빈 기호열 $\varepsilon$ 하나이고, (4)에 의해 $\llbracket \operatorname{S}^m_0(e, \vec{a}) \rrbracket_0$이 $\varepsilon$에서 정의되는 것은 정확히 $\llbracket e \rrbracket_m$이 $\vec{a}$에서 정의될 때이며, 그때 값은 $\llbracket e \rrbracket_m(\vec{a})$입니다. 곧 $e$가 정하는 함수의 $\vec{a}$에서의 값 하나를 "인자 없는 계산"으로 바꾼 것입니다.
:::

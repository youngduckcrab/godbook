---
title: 클리니 표준형 정리
title_en: Kleene's Normal Form Theorem
aliases: [클리니 표준형 정리, 클리니 표준형, 표준형 정리, 수가 정하는 부분함수, Kleene's normal form theorem, Kleene normal form, normal form theorem]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 모든 수 e 와 k ≥ 0 에 대하여, 입력에서 e 의 계산 기록을 최소화로 찾아 그 마지막 값을 읽는 k자리 부분함수 ⟦e⟧_k 를 정한다. ⟦e⟧_k 는 부분 재귀 함수이고, e 가 k자리 표기이면 e 가 나타내는 부분함수와 같으며, 아니면 어디서도 정의되지 않는다. 모든 k자리 부분 재귀 함수는 어떤 ⟦e⟧_k 이므로, 원시 재귀 함수 하나에 최소화를 한 번 쓰고 원시 재귀 함수 U 와 합성한 꼴로 쓰인다. 한 부분 재귀 함수에 대하여 그것을 정하는 수는 얼마든지 큰 것이 있다.
requires: [kleene-t-predicate, notation-for-partial-recursive-functions, partial-recursive-function, unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, code-of-finite-sequence, closure-under-operations, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "The Normal Form Theorem 절, content/computability/recursive-functions/normal-form.tex:12–44"
    checked: original
    note: "출처는 원시 재귀 관계 T(e, x, s) 와 원시 재귀 함수 U(s) 가 있어 모든 부분 재귀 함수 f 에 어떤 e 가 있어 모든 x 에서 f(x) 와 U(μs T(e, x, s)) 가 같은 곳에서 정의되고 같은 값이라는 정리를 한 변수 꼴로 진술한다(12–21행). 증명은 'involved' 라 하고 기본 생각만 적는다(23–34행). 이어서 표준형 정리는 어떤 부분 재귀 함수의 정의에도 제한 없는 찾기가 한 번이면 된다는 것을 보여 준다고 적고(36–37행), 정리의 식으로 정한 함수를 φ_e 로 쓰며, 한 부분 재귀 함수에 그런 e 가 여럿, 사실은 무한히 많다고 적는다(39–44행). 이 항목의 (3)은 그 정리를 k자리 부분함수에 대해 진술하고 증명한 것이고, (4)는 '무한히 많다'를 '어떤 수보다도 큰 것이 있다'는 꼴로 증명한 것이다. 예시 '덧셈을 정하는 수' 의 덧셈 표기는 출처의 덧셈 표기 Rec₁[Proj¹₀, Comp_{1,3}[Succ, Proj³₂]](content/computability/recursive-functions/notation-pr-functions.tex:30–43)와 첨자를 1 부터 매기는 것만 다른 같은 표기이다."
  - ref: open-logic-project-text
    loc: "The Normal Form Theorem 절, content/computability/computability-theory/normal-form.tex:27–97"
    checked: original
    note: "출처는 같은 정리를 부분 계산 가능 함수에 대해 진술하고(27–36행), 'Proof Sketch' 로 표시한 증명에서 T 와 U 가 원시 재귀라고 적는다(38–54행). 부분 재귀 함수를 계산 모형으로 쓰면 제한 없는 찾기가 한 번이면 된다는 것, 곧 표준형이라는 말의 뜻을 적고(70–74행), 모든 e 에 대해 식 U(μs T(e, x, s)) 를 φ_e(x) 의 정의로 삼는다(76–82행). 이 항목의 ⟦e⟧_k 도 표기가 아닌 수를 포함해 모든 수 e 에 대해 같은 식으로 정의한다. 이어서 '모든 부분 계산 가능 함수에는 무한히 많은 φ_e 의 e 가 있다'는 정리를 진술하고, 증명 대신 'intuitively clear' 라 하며 계산에 영향이 없는 일을 먼저 하는 다른 기술을 만들면 된다고 설명한다(86–97행). (4)에서 표기 e 를 Proj^1_1 과 합성한 표기로 바꾸는 것은 그 설명과 같은 발상이다."
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, eval_eq_rfindOpt(1006–1009), eval_part(1011–1015)"
    checked: original
    note: "mathlib 은 계산 기록 대신, 계산 중에 k 이상인 수를 만나면 실패하는 평가 evaln 으로 같은 사실을 형식 증명한다. eval_eq_rfindOpt(1006행)는 코드 c 의 평가 eval c n 이 evaln k c n 이 값을 갖는 가장 작은 k 에서의 그 값이라는 것이고, eval_part(1011행)는 그것으로 평가가 두 인자의 부분 재귀 함수임을 얻는다."
  - ref: carneiro-formalizing-computability
    loc: "5.2 Resource-bounded evaluation, 13쪽"
    checked: original
    note: "출처는 자원을 제한한 평가 eval_k 가 원시 재귀이고 eval c n 이 eval_k 가 값을 갖는 가장 작은 k 에서의 값이므로 eval 이 부분 재귀라고 적고, 'This is Kleene's normal form theorem (in a different language) – eval is a universal partial recursive function' 이라 한다(13쪽)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 표준형과 s-m-n 의 증명 길을 통독하고 출처가 그 자리에 증명을 적지 않는다는 것을 원문으로 확인"
updated: 2026-12-17
---

:::statement
표기, $k$자리 표기, $\operatorname{den}(e)$는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이고, $\mathrm{T}_k$, $\mathrm{U}$, 기록은 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. $W_k$, $k$자리 부분함수, 정의된다, 전역, 부분함수의 합성 $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $\operatorname{Mn}$, $\mu y\, [R(\vec{x}, y)]$, 정칙은 [[unbounded-minimization|최소화]]의 것이며, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $k$자리 관계, 원시 재귀 관계, 특성함수 $\chi_R$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $\operatorname{code}$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. 아래에서 $k \ge 0$이고 $e$는 수이다.

**수가 정하는 부분함수.** $\mathrm{T}_k(e, \vec{x}, s)$인 수 $s$가 있는 $\vec{x} \in W_k$ 전체에서 정의되고, 거기서 값이
$$
\mathrm{U}(\mu s\, [\mathrm{T}_k(e, \vec{x}, s)])
$$
인 $k$자리 부분함수를 $\llbracket e \rrbracket_k$로 쓰고, 수 $e$가 정하는 $k$자리 부분함수라 부른다. 여기서 $\mu s\, [\mathrm{T}_k(e, \vec{x}, s)]$는 $(k+2)$자리 관계 $\mathrm{T}_k$의 최소화의 $\langle e \rangle \frown \vec{x}$에서의 값이다. $e$가 표기가 아니어도 $\llbracket e \rrbracket_k$는 정의된다.

$\mathrm{T}_k(e, \vec{x}, s)$인 $\langle \vec{x}, s \rangle$($\vec{x} \in W_k$) 전체의 $(k+1)$자리 관계를 $\mathrm{T}_{k,e}$로 쓰고, $(k+1)$자리 함수 $\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_{\mathrm{T}_{k,e}})$, 곧 $\langle \vec{x}, s \rangle$에서 값이 $1 \mathbin{\dot{-}} \chi_{\mathrm{T}_{k,e}}(\vec{x}, s)$인 함수를 $\mathrm{G}_{k,e}$로 쓴다.

다음이 성립한다.

1. (부분 재귀성) $\mathrm{T}_{k,e}$는 원시 재귀 관계이고 $\mathrm{G}_{k,e}$는 원시 재귀 함수이며,
   $$
   \llbracket e \rrbracket_k = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))
   $$
   이다. 따라서 $\llbracket e \rrbracket_k$는 부분 재귀 함수이다. $\llbracket e \rrbracket_k$가 $\vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이고, 그때 $\mathrm{T}_k(e, \vec{x}, s)$인 모든 $s$에서 $\mathrm{U}(s) = \llbracket e \rrbracket_k(\vec{x})$이다. $\mathrm{G}_{k,e}$가 정칙인 것은 정확히 $\llbracket e \rrbracket_k$가 전역일 때이다.
2. (표기와의 관계) $e$가 $k$자리 표기이면 $\llbracket e \rrbracket_k = \operatorname{den}(e)$이다. $e$가 $k$자리 표기가 아니면 $\llbracket e \rrbracket_k = \emptyset$이다.
3. (클리니 표준형 정리) $h$가 $k$자리 부분 재귀 함수이면 $h = \llbracket e \rrbracket_k$인 $k$자리 표기 $e$가 있고, 그 $e$로
   $$
   h = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))
   $$
   이다. 곧 모든 부분 재귀 함수는 원시 재귀 함수 하나에 최소화를 한 번 쓰고 원시 재귀 함수 $\mathrm{U}$와 합성해서 얻는다. 따라서 $k$자리 부분함수가 부분 재귀 함수인 것은 정확히 어떤 수 $e$에서 $\llbracket e \rrbracket_k$와 같을 때이다.
4. (더 큰 수) $h = \llbracket e \rrbracket_k$이면 $e < e'$이고 $h = \llbracket e' \rrbracket_k$인 수 $e'$이 있고, $e$가 $k$자리 표기이면 이 $e'$도 $k$자리 표기로 잡을 수 있다. 따라서 $h = \llbracket e \rrbracket_k$인 수 $e$가 하나라도 있으면, 모든 수 $N$에서 $N < e''$이고 $h = \llbracket e'' \rrbracket_k$인 수 $e''$이 있다.
:::

:::english
Notations and $\operatorname{den}(e)$ are as in "notations for partial recursive functions", $\mathrm{T}_k$ and $\mathrm{U}$ as in "Kleene's T predicate", $\operatorname{Comp}_n$ as in "partial functions of several variables", $\operatorname{Mn}$ and $\mu$ as in "minimization". Let $k \ge 0$ and let $e$ be a number.

**The partial function determined by a number.** $\llbracket e \rrbracket_k$ is the $k$-place partial function defined exactly at those $\vec{x} \in W_k$ for which $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$, with value $\mathrm{U}(\mu s\, [\mathrm{T}_k(e, \vec{x}, s)])$ there. It is defined for every $e$, whether or not $e$ is a notation. Let $\mathrm{T}_{k,e}$ be the $(k+1)$-place relation $\mathrm{T}_k(e, \vec{x}, s)$ in $\langle \vec{x}, s \rangle$, and let $\mathrm{G}_{k,e} = \operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_{\mathrm{T}_{k,e}})$.

The following hold.

1. $\mathrm{T}_{k,e}$ is a primitive recursive relation, $\mathrm{G}_{k,e}$ is primitive recursive, and $\llbracket e \rrbracket_k = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$; hence $\llbracket e \rrbracket_k$ is partial recursive. It is defined at $\vec{x}$ iff $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$, and then $\mathrm{U}(s) = \llbracket e \rrbracket_k(\vec{x})$ for every such $s$. $\mathrm{G}_{k,e}$ is regular iff $\llbracket e \rrbracket_k$ is total.
2. If $e$ is a $k$-place notation, then $\llbracket e \rrbracket_k = \operatorname{den}(e)$; otherwise $\llbracket e \rrbracket_k = \emptyset$.
3. (Kleene's normal form theorem) Every $k$-place partial recursive function $h$ equals $\llbracket e \rrbracket_k$ for some $k$-place notation $e$, and then $h = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$. Thus a $k$-place partial function is partial recursive iff it equals $\llbracket e \rrbracket_k$ for some number $e$.
4. If $h = \llbracket e \rrbracket_k$, then $h = \llbracket e' \rrbracket_k$ for some $e' > e$, which can be taken to be a $k$-place notation if $e$ is one. Hence such numbers $e$, if there is one, exceed every given number.
:::

## 직관

[[kleene-t-predicate|클리니의 T 관계]]는 "기록 $s$가 바른가"를 원시 재귀 관계로 판정합니다. 그러면 부분 재귀 함수의 값을 구하는 일은 "바른 기록이 나올 때까지 $s = 0, 1, 2, \dots$를 차례로 검사하고, 처음 나온 기록의 마지막 값을 읽는다"로 바뀝니다. 검사는 원시 재귀 관계이고 값을 읽는 $\mathrm{U}$는 원시 재귀 함수이므로, 끝이 정해지지 않은 찾기는 바른 기록을 찾는 한 번뿐입니다. 이것이 (3)의 표준형 $\operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$입니다. 함수가 아무리 여러 번 최소화를 겹쳐 쓰며 만들어졌어도, 그 겹침은 모두 기록 안에 적히고 검사는 원시 재귀로 끝납니다.

$\llbracket e \rrbracket_k$를 모든 수 $e$에 대해 정한 덕분에, 뒤의 단원에서는 "$e$가 표기인가"를 따지지 않고 $\llbracket e \rrbracket_k$를 쓸 수 있습니다. $e$가 표기가 아니거나 자리 수가 $k$가 아닌 표기이면 길이 $k$인 입력에서의 기록이 없으므로, $\llbracket e \rrbracket_k$는 어디서도 정의되지 않는 부분함수가 됩니다.

## 증명

:::proof
"표기의 (n)"은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (n)이고, "T 관계의 (n)"은 [[kleene-t-predicate|클리니의 T 관계]]의 (n)이며, "최소화의 (n)"은 [[unbounded-minimization|최소화]]의 (n)이다.

**(1)** T 관계의 (1)에 의해 $\mathrm{T}_k$는 원시 재귀인 $(k+2)$자리 관계이다. $\mathrm{T}_{k,e}(\vec{x}, s)$는 $\mathrm{T}_k$의 자리에 차례로 $\operatorname{Const}^{k+1}_e$와 $\operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_{k+1}$을 $\langle \vec{x}, s \rangle$에서 계산한 값을 넣은 것이므로, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이다. 그러면 $\chi_{\mathrm{T}_{k,e}}$는 원시 재귀 함수이고, $\mathbin{\dot{-}}$과 $\operatorname{Const}^{k+1}_1$도 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (5)) [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $\mathrm{G}_{k,e}$는 원시 재귀 함수이다.

$\vec{x} \in W_k$라 하자. 최소화의 정의에 의해 $\mu s\, [\mathrm{T}_{k,e}(\vec{x}, s)]$는 $\operatorname{Mn}(\mathrm{G}_{k,e})$의 $\vec{x}$에서의 값이다. 최소화의 (3)에 의해 이 값이 정의되는 것은 정확히 $\mathrm{T}_{k,e}(\vec{x}, s)$, 곧 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이고, 그 값은 그런 $s$ 가운데 가장 작은 것이다. 같은 (3)을 $(k+2)$자리 관계 $\mathrm{T}_k$와 $\langle e \rangle \frown \vec{x}$에 쓰면 $\mu s\, [\mathrm{T}_k(e, \vec{x}, s)]$도 정확히 같은 때 정의되고 같은 가장 작은 $s$이다. $\mathrm{U}$는 전역이므로, 부분함수의 합성의 정의에 의해 $\operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$가 $\vec{x}$에서 정의되는 것은 정확히 $\operatorname{Mn}(\mathrm{G}_{k,e})$가 $\vec{x}$에서 정의될 때이고, 그 값은 $\mathrm{U}(\mu s\, [\mathrm{T}_k(e, \vec{x}, s)])$이다. 두 $k$자리 부분함수의 정의역과 값이 같으므로 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 $\llbracket e \rrbracket_k = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$이다.

[[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 원시 재귀 함수 $\mathrm{G}_{k,e}$와 $\mathrm{U}$는 부분 재귀 함수이고, 같은 항목의 (1)에 의해 $\operatorname{Mn}(\mathrm{G}_{k,e})$와 그 합성 $\llbracket e \rrbracket_k$도 부분 재귀 함수이다.

$\llbracket e \rrbracket_k$가 $\vec{x}$에서 정의되는 것이 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때라는 것은 정의 그대로이다. $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있으면 T 관계의 (3)의 둘째 문장에 의해 $e$는 $k$자리 표기이고, 같은 (3)의 첫째 문장에 의해 $\operatorname{den}(e)$는 $\vec{x}$에서 정의되며 $\mathrm{T}_k(e, \vec{x}, s)$인 모든 $s$에서 $\mathrm{U}(s) = \operatorname{den}(e)(\vec{x})$이다. 이것을 가장 작은 $s$에 쓰면 $\llbracket e \rrbracket_k(\vec{x}) = \operatorname{den}(e)(\vec{x})$이므로, 모든 그런 $s$에서 $\mathrm{U}(s) = \llbracket e \rrbracket_k(\vec{x})$이다.

$\mathrm{G}_{k,e}$는 전역이고, $\mathrm{G}_{k,e}(\vec{x}, s) = 0$인 것은 정확히 $\chi_{\mathrm{T}_{k,e}}(\vec{x}, s) = 1$, 곧 $\mathrm{T}_k(e, \vec{x}, s)$일 때이다. 따라서 $\mathrm{G}_{k,e}$가 정칙인 것은 정확히 모든 $\vec{x} \in W_k$에서 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때, 곧 $\llbracket e \rrbracket_k$가 $W_k$ 전체에서 정의될 때이다.

**(2)** $e$가 $k$자리 표기라 하자. 표기의 (3)에 의해 $\operatorname{den}(e)$는 $k$자리 부분함수이다. $\vec{x} \in W_k$이면 T 관계의 (3)에 의해 $\operatorname{den}(e)$가 $\vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때, 곧 (1)에 의해 $\llbracket e \rrbracket_k$가 $\vec{x}$에서 정의될 때이다. 그때 (1)과 T 관계의 (3)에 의해 그런 $s$ 하나를 잡으면 두 값은 모두 $\mathrm{U}(s)$이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(iii)에 의해 $\llbracket e \rrbracket_k = \operatorname{den}(e)$이다.

$e$가 $k$자리 표기가 아니면 T 관계의 (3)의 둘째 문장에 의해 어떤 $\vec{x} \in W_k$와 $s$에서도 $\mathrm{T}_k(e, \vec{x}, s)$가 아니므로, $\llbracket e \rrbracket_k$의 정의역은 공집합이고 $\llbracket e \rrbracket_k = \emptyset$이다.

**(3)** 표기의 (4)에 의해 $\operatorname{den}(e) = h$인 $k$자리 표기 $e$가 있다. (2)에 의해 $h = \llbracket e \rrbracket_k$이고, (1)에 의해 $h = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$이다. 마지막 문장의 한 방향은 방금 본 것이고, 다른 방향은 (1)의 "$\llbracket e \rrbracket_k$는 부분 재귀 함수이다"이다.

**(4)** $h = \llbracket e \rrbracket_k$라 하자. 두 경우로 나눈다.

- $e$가 $k$자리 표기인 경우. $p = \operatorname{code}(2, 1, 1)$로 두고
  $$
  e' = \operatorname{code}(3, k, p, \operatorname{code}(\langle e \rangle))
  $$
  로 둔다. $p$는 $1$자리 표기이고 $\operatorname{den}(p) = \operatorname{Proj}^1_1$이며, $e$는 $k$자리 표기이므로, 합성 표기 규칙($m = 1$, $n = k$)의 결론이 $e'$이고 $\operatorname{Nt}$는 그 규칙에 대해 닫혀 있으므로([[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (2)) $e'$은 $k$자리 표기이고 표기의 (3)에 의해 $\operatorname{den}(e') = \operatorname{Comp}_k(\operatorname{Proj}^1_1, \operatorname{den}(e))$이다. 부분함수의 합성의 정의에 의해 이 합성은 $\operatorname{den}(e)$가 정의되는 곳에서 정확히 정의되고 값이 $\operatorname{den}(e)$의 값과 같으므로 $\operatorname{den}(e') = \operatorname{den}(e)$이다. (2)에 의해 $\llbracket e' \rrbracket_k = \operatorname{den}(e') = \operatorname{den}(e) = \llbracket e \rrbracket_k = h$이다. [[code-of-finite-sequence|유한열의 부호]]의 (2)(i)에 의해 $e < \operatorname{code}(\langle e \rangle) < e'$이다.
- $e$가 $k$자리 표기가 아닌 경우. $e' = \operatorname{code}(6, e)$로 둔다. 표기의 (1)에 의해 표기의 첫째 성분은 $0$부터 $5$까지의 수이므로 $e'$은 표기가 아니다. (2)에 의해 $\llbracket e' \rrbracket_k = \emptyset = \llbracket e \rrbracket_k = h$이고, [[code-of-finite-sequence|유한열의 부호]]의 (2)(i)에 의해 $e < e'$이다.

마지막 문장은 $N$에 대한 귀납으로 보인다. $N = 0$이면 방금 얻은 $e'$이 $0 \le e < e'$이다. $N < e''$이고 $h = \llbracket e'' \rrbracket_k$인 $e''$이 있으면, 방금 본 것을 $e''$에 쓴 수 $e'''$이 $N + 1 \le e'' < e'''$이고 $h = \llbracket e''' \rrbracket_k$이다.
:::

## 예시와 반례

:::example[덧셈을 정하는 수]
$p = \operatorname{code}(2, 1, 1)$, $q = \operatorname{code}(2, 3, 3)$, $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$, $d = \operatorname{code}(4, 2, p, g)$로 둡니다. 표기의 규칙에 의해 $p$, $q$는 기본 함수의 표기, $g$는 $3$자리 합성 표기, $d$는 $2$자리 재귀 표기이고, 표기의 (3)에 의해
$$
\begin{aligned}
&\operatorname{den}(d) = \operatorname{Rec}(\operatorname{Proj}^1_1, g'), \\
&g' = \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3)
\end{aligned}
$$
입니다. 이 함수 $h$는 $h(x, 0) = x$, $h(x, y + 1) = h(x, y) + 1$을 만족하므로 덧셈입니다. (2)에 의해 $\llbracket d \rrbracket_2$는 덧셈이고, 예를 들어 $\llbracket d \rrbracket_2(1, 1) = 2$입니다. (1)에 의해 $\mathrm{T}_2(d, 1, 1, s)$인 기록 $s$는 어느 것이든 $\mathrm{U}(s) = 2$입니다.
:::

:::example[0 이 정하는 부분함수]
$0 = \operatorname{code}(\varepsilon)$은 길이가 $0$인 기호열의 부호이므로 표기의 (1)의 어느 꼴도 아니고, 표기가 아닙니다. (2)에 의해 모든 $k$에서 $\llbracket 0 \rrbracket_k = \emptyset$입니다. 어떤 수가 표기인지는 원시 재귀 관계로 판정되지만, $\llbracket e \rrbracket_k$를 쓸 때는 그 판정을 하지 않아도 됩니다.
:::

:::counterexample[⟦d⟧₁ 은 어디서도 정의되지 않는다]
위의 덧셈의 표기 $d$는 $(d)_2 = 2$이므로 $2$자리 표기이고 $1$자리 표기가 아닙니다. (2)에 의해 $\llbracket d \rrbracket_1 = \emptyset$입니다. 같은 수 $e$라도 $\llbracket e \rrbracket_k$는 $k$에 따라 다른 부분함수이고, $e$가 $k$자리 표기인 $k$는 많아야 하나이므로 그 밖의 $k$에서는 모두 $\emptyset$입니다.
:::

:::example[덧셈을 정하는 더 큰 수]
(4)의 증명대로 $d' = \operatorname{code}(3, 2, p, \operatorname{code}(\langle d \rangle))$로 두면 $d'$은 $2$자리 표기이고 $\operatorname{den}(d') = \operatorname{Comp}_2(\operatorname{Proj}^1_1, \operatorname{den}(d))$입니다. 따라서 $\llbracket d' \rrbracket_2$도 덧셈이고 $d < d'$입니다. 같은 일을 $d'$에 되풀이하면 덧셈을 정하는 수가 끝없이 커집니다.
:::

## 확인 질문

:::check[(1)에서 가장 작은 기록 대신 아무 기록의 U 를 읽어도 되는가?]
됩니다. (1)에 의해 $\mathrm{T}_k(e, \vec{x}, s)$인 모든 $s$에서 $\mathrm{U}(s) = \llbracket e \rrbracket_k(\vec{x})$입니다. 정의에서 $\mu s$로 가장 작은 기록을 잡는 것은 값을 하나의 식으로 쓰기 위해서일 뿐, 어느 기록을 읽어도 값은 같습니다.
:::

:::check[⟦code(2, 2, 1)⟧₂ 와 ⟦code(2, 2, 1)⟧₃ 은?]
$\operatorname{code}(2, 2, 1)$은 $\operatorname{Proj}^2_1$의 표기, 곧 $2$자리 표기이고 표기의 (3)에 의해 $\operatorname{den}(\operatorname{code}(2, 2, 1)) = \operatorname{Proj}^2_1$입니다. (2)에 의해 $\llbracket \operatorname{code}(2, 2, 1) \rrbracket_2 = \operatorname{Proj}^2_1$이고, $3$자리 표기가 아니므로 $\llbracket \operatorname{code}(2, 2, 1) \rrbracket_3 = \emptyset$입니다.
:::

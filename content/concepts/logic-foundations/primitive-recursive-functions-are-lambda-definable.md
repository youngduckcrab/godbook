---
title: 원시 재귀 함수의 λ-정의
title_en: Primitive Recursive Functions Are Lambda-Definable
aliases: [원시 재귀 함수는 λ-정의 가능하다, 람다 항으로 하는 원시 재귀, primitive recursion in the lambda calculus, lambda definability of primitive recursive functions]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D20"]
level: undergrad
summary: 지금의 단계와 그때의 값을 짝으로 들고 처치 숫자만큼 거듭하면 원시 재귀를 람다 항으로 할 수 있다. 그래서 모든 원시 재귀 함수는 λ-정의 가능하다.
requires: [lambda-definable-function, booleans-and-pairs-as-lambda-terms, church-numerals, named-abstraction, beta-reduction, primitive-recursive-function, partial-functions-of-several-variables, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Functions are λ-definable 절, content/lambda-calculus/lambda-definability/primitive-recursive-functions.tex:57–143; λ-definable Functions are Closed under Primitive Recursion 절, content/lambda-calculus/introduction/primitive-recursion.tex:74–141"
    checked: original
    note: "(1)의 항과 증명의 길은 출처의 셋째 보조정리(57–138행)와 같다. 출처는 매개변수가 하나인 경우를 적고, 이 항목은 k ≥ 0 인 모든 k 에서 적는다. (2)는 141–143행의 명제이다. 둘째로 적은 절은 짝을 숫자로 고르는 다른 항으로 만들고 같은 길로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
λ-정의한다, λ-정의 가능하다, $F\,\overline{\vec{x}}$는 [[lambda-definable-function|λ-정의 가능한 함수]]의 것이고, $k$자리 함수, 원시 재귀 $\operatorname{Rec}(f, g)$, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 처치 숫자 $\overline{n}$과 $\mathsf{suc}$는 [[church-numerals|처치 숫자]]의 것, 짝 $\langle\!\langle M, N \rangle\!\rangle$과 $\mathsf{fst}$, $\mathsf{snd}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 것이다. $k$는 수이다.

1. (원시 재귀) $F$가 $k$자리 함수 $f$를, $G$가 $(k+2)$자리 함수 $g$를 λ-정의한다고 하자. $x_1, \dots, x_k$, $y$, $p$가 서로 다른 변수일 때
   $$
   \begin{aligned}
   S &= \lambda p.\langle\!\langle \mathsf{suc}(\mathsf{fst}\,p), \\
   &\qquad Gx_1 \cdots x_k(\mathsf{fst}\,p)(\mathsf{snd}\,p) \rangle\!\rangle, \\
   R &= \lambda x_1 \cdots x_ky. \\
   &\qquad \mathsf{snd}\bigl(y\,S\,\langle\!\langle \overline{0}, Fx_1 \cdots x_k \rangle\!\rangle\bigr)
   \end{aligned}
   $$
   으로 두면 $R$은 $(k+1)$자리 함수 $\operatorname{Rec}(f, g)$를 λ-정의한다.
2. 모든 원시 재귀 함수는 λ-정의 가능하다.
:::

:::english
"$\lambda$-defines", "$\lambda$-definable" and $F\,\overline{\vec{x}}$ are as in "lambda-definable function"; $k$-place functions, primitive recursion $\operatorname{Rec}(f, g)$ and primitive recursive functions are as in "primitive recursive function". The Church numeral $\overline{n}$ and $\mathsf{suc}$ are as in "Church numerals"; the pair $\langle\!\langle M, N \rangle\!\rangle$ and $\mathsf{fst}$, $\mathsf{snd}$ are as in "booleans and pairs as lambda terms". $k$ is a number.

1. (Primitive recursion) Let $F$ $\lambda$-define the $k$-place function $f$ and let $G$ $\lambda$-define the $(k+2)$-place function $g$. For different variables $x_1, \dots, x_k$, $y$, $p$, put
   $$
   \begin{aligned}
   S &= \lambda p.\langle\!\langle \mathsf{suc}(\mathsf{fst}\,p), \\
   &\qquad Gx_1 \cdots x_k(\mathsf{fst}\,p)(\mathsf{snd}\,p) \rangle\!\rangle, \\
   R &= \lambda x_1 \cdots x_ky. \\
   &\qquad \mathsf{snd}\bigl(y\,S\,\langle\!\langle \overline{0}, Fx_1 \cdots x_k \rangle\!\rangle\bigr).
   \end{aligned}
   $$
   Then $R$ $\lambda$-defines the $(k+1)$-place function $\operatorname{Rec}(f, g)$.
2. Every primitive recursive function is $\lambda$-definable.
:::

## 직관

원시 재귀로 $h(\vec{x}, y)$를 구하는 사람은 종이에 두 가지를 적어 둡니다. 지금 몇 단계인지와, 지금까지의 값입니다. 한 단계를 갈 때마다 단계를 하나 올리고 $g$로 새 값을 적습니다. $y$단계가 끝나면 값을 읽습니다.

람다 항에서 종이는 짝이고, 한 단계를 가는 일이 $S$이며, $y$단계를 가는 것은 처치 숫자 $\overline{y}$가 맡습니다. $\overline{y}$는 받은 일을 $y$번 거듭하는 항이기 때문입니다. $g$가 단계의 번호도 인수로 받으므로 값만 들고 다녀서는 모자라고, 짝이 필요합니다. $y = 0$이면 한 단계도 가지 않으므로 처음에 적은 값 $f(\vec{x})$를 읽습니다.

## 증명

:::idea
단계의 번호와 그때의 값을 짝으로 묶어 처치 숫자로 거듭합니다. 나머지는 원시 재귀 함수에 대한 귀납 원리입니다.
:::

:::hint
$\vec{x}$ 자리에 처치 숫자를 넣은 $S$를 $S'$이라 합시다. $S'$을 짝 $\langle\!\langle \overline{y}, \overline{h(\vec{x}, y)} \rangle\!\rangle$에 적용하면 무엇이 되나요?
:::

:::hint
(2)에서는 기본 함수와 합성이 앞 항목에서 이미 되어 있습니다. 남은 것은 재귀 규칙뿐입니다.
:::

:::proof
참·거짓과 짝을 나타내는 람다 항의 진술을 "짝의 (2)", λ-정의 가능한 함수의 진술을 "정의의 (3)"처럼 인용한다.

**(1)** $h = \operatorname{Rec}(f, g)$라 하자. $F$, $G$, $\mathsf{suc}$, $\mathsf{fst}$, $\mathsf{snd}$, $\overline{0}$은 닫힌 순수한 항이므로 [[named-abstraction|이름 있는 추상화]]의 (2), (7)과 짝의 (2)의 (i)에 의해 $R$은 닫힌 순수한 항이다. $\vec{x} = \langle n_1, \dots, n_k \rangle \in W_k$를 고정하고
$$
\begin{aligned}
S' &= \lambda p.\langle\!\langle \mathsf{suc}(\mathsf{fst}\,p), \\
&\qquad G\,\overline{\vec{x}}(\mathsf{fst}\,p)(\mathsf{snd}\,p) \rangle\!\rangle, \\
P_0 &= \langle\!\langle \overline{0}, F\,\overline{\vec{x}} \rangle\!\rangle
\end{aligned}
$$
으로 둔다. 처치 숫자는 닫힌 항이라 $\lambda p$ 안으로 그대로 들어가므로, [[beta-reduction|베타 축약]]의 (9)와 짝의 (2)의 (ii)에 의해 모든 수 $y$에서
$$R\,\overline{\vec{x}}\,\overline{y} \twoheadrightarrow_\beta \mathsf{snd}(\overline{y}\,S'P_0)$$
이고, 처치 숫자의 (3)에 의해 오른쪽은 $\mathsf{snd}(S'^yP_0)$과 베타 동치이다.

모든 수 $y$에서
$$S'^yP_0 =_\beta \langle\!\langle \overline{y}, \overline{h(\vec{x}, y)} \rangle\!\rangle$$
임을 $y$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $y = 0$이면 $F\,\overline{\vec{x}} =_\beta \overline{f(\vec{x})}$이고 $h(\vec{x}, 0) = f(\vec{x})$이므로 짝의 (2)의 (iii)에서 나온다. $y$에서 성립한다고 하고 $P = \langle\!\langle \overline{y}, \overline{h(\vec{x}, y)} \rangle\!\rangle$로 두면, 짝의 (2)의 (ii)에 의해
$$
\begin{aligned}
S'^{y+1}P_0 &=_\beta S'P \\
&=_\beta \langle\!\langle \mathsf{suc}(\mathsf{fst}\,P), \\
&\qquad G\,\overline{\vec{x}}(\mathsf{fst}\,P)(\mathsf{snd}\,P) \rangle\!\rangle
\end{aligned}
$$
이다. 짝의 (3)에 의해 $\mathsf{fst}\,P =_\beta \overline{y}$이고 $\mathsf{snd}\,P =_\beta \overline{h(\vec{x}, y)}$이다. 처치 숫자의 (4)에 의해 첫 성분은 $\overline{y+1}$과 베타 동치이고, 정의의 (3)에 의해 둘째 성분은 $\overline{g(\vec{x}, y, h(\vec{x}, y))} = \overline{h(\vec{x}, y + 1)}$과 베타 동치이다. 짝의 (2)의 (iii)에 의해 $y + 1$에서도 성립한다.

따라서 짝의 (3)에 의해 $R\,\overline{\vec{x}}\,\overline{y} =_\beta \overline{h(\vec{x}, y)}$이다. $h$는 전역이므로 $R$이 $h$를 λ-정의한다.

**(2)** 어떤 $k$에서 λ-정의 가능한 $k$자리 함수인 것 전체의 집합을 $T$라 하고, [[primitive-recursive-function|원시 재귀 함수]]의 (5)의 세 조건을 확인한다. (a)는 정의의 (5), (b)는 정의의 (4), (c)는 (1)이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (4)에 의해 전역 함수에서는 부분함수의 합성과 원시 재귀가 원시 재귀 함수의 것과 같다. 그러므로 $\operatorname{PR} \subseteq T$이다.
:::

## 예시와 반례

:::example[계승의 항]
$h(0) = 1$, $h(y + 1) = h(y)\cdot(y + 1)$은 $k = 0$이고 $f(\varepsilon) = 1$, $g(y, t) = t \cdot (y + 1)$인 원시 재귀입니다. $F = \overline{1}$, $G = \lambda yt.\mathsf{mul}\,t(\mathsf{suc}\,y)$로 두면 (1)의 항은
$$
\begin{aligned}
\lambda y.\mathsf{snd}\bigl(y(\lambda p.\langle\!\langle &\mathsf{suc}(\mathsf{fst}\,p), \\
&G(\mathsf{fst}\,p)(\mathsf{snd}\,p) \rangle\!\rangle) \\
&\langle\!\langle \overline{0}, \overline{1} \rangle\!\rangle\bigr)
\end{aligned}
$$
입니다. $\overline{3}$을 넣으면 짝이 $(0, 1)$, $(1, 1)$, $(2, 2)$, $(3, 6)$의 숫자로 바뀌고 $\overline{6}$이 나옵니다.
:::

:::example[지수가 0 이어도 맞는 거듭제곱의 항]
거듭제곱은 $m^0 = 1$, $m^{n+1} = m^n \cdot m$인 원시 재귀이므로 (2)에 의해 λ-정의 가능합니다. 짧은 항 $\mathsf{exp}$는 지수 $0$에서 처치 숫자를 주지 않아 거듭제곱을 λ-정의하지 못했지만, (1)의 항은 지수 $0$에서 처음 값 $\overline{1}$을 읽습니다.
:::

:::counterexample[여기까지로는 모자란 함수]
원시 재귀 함수는 모두 전역입니다. 그래서 (2)만으로는 $0$에서만 정의되고 거기서 값이 $0$인 $1$자리 부분함수가 λ-정의 가능한지 알 수 없습니다. 다만 λ-정의 가능한 것이 원시 재귀 함수뿐이라는 뜻은 아닙니다. $\lambda x.\boldsymbol{\Omega}$는 어디서도 정의되지 않는 부분함수를 λ-정의합니다.
:::

## 확인 질문

:::check[$g$가 단계의 번호 $y$를 쓰지 않으면 짝 없이 할 수 있는가?]
할 수 있습니다. $k = 0$이고 $h(y + 1) = u(h(y))$, $h(0) = c$이며 $U$가 $u$를 λ-정의한다고 합시다. 처치 숫자의 (3)에 의해 $\overline{y}\,U\,\overline{c} \twoheadrightarrow_\beta U^y\overline{c}$이고, 이것은 $\overline{h(y)}$와 베타 동치입니다. 그래서 $\lambda y.y\,U\,\overline{c}$로 충분합니다.
:::

:::check[$S'$을 두 번 거듭한 $S'^2P_0$의 둘째 성분을 $f$와 $g$로 적으면?]
$h(\vec{x}, 2) = g(\vec{x}, 1, g(\vec{x}, 0, f(\vec{x})))$의 처치 숫자와 베타 동치입니다. 첫째 성분은 $\overline{2}$와 베타 동치입니다.
:::

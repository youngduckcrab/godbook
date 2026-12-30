---
title: 부분 재귀 함수의 λ-정의
title_en: Partial Recursive Functions Are Lambda-Definable
aliases: [부분 재귀 함수는 λ-정의 가능하다, 람다 항으로 하는 최소화, lambda definability of partial recursive functions, minimization in the lambda calculus]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D20"]
level: undergrad
summary: 수를 0 부터 차례로 시험하는 찾기를 고정점 결합자로 적으면, 찾는 수가 없을 때 머리 축약이 끝나지 않아 베타 정규형이 없다. 클리니 표준형 정리는 이런 찾기 한 번이면 충분하다고 말하므로 모든 부분 재귀 함수는 λ-정의 가능하다.
requires: [lambda-definable-function, primitive-recursive-functions-are-lambda-definable, fixed-point-combinators, head-reduction-of-a-numeral-test, booleans-and-pairs-as-lambda-terms, church-numerals, named-abstraction, beta-reduction, beta-normal-form, head-reduction-of-lambda-terms, standardization-theorem, partial-functions-of-several-variables, unbounded-minimization, partial-recursive-function, kleene-normal-form-theorem]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Minimization 절, content/lambda-calculus/lambda-definability/minimization.tex:19–56; Partial Recursive Functions are λ-definable 절, content/lambda-calculus/lambda-definability/partial-recursive-functions.tex:19–40; Computable Functions are λ-definable 절, content/lambda-calculus/introduction/computable-lambda.tex:12–28; The λ-definable Functions are Closed under Minimization 절, content/lambda-calculus/introduction/minimization.tex:12–67"
    checked: original
    note: "출처의 찾는 항(32–36행)은 이 항목의 H 와 거의 같은 꼴이고, 시험할 함수의 항도 인수로 넘기는 것이 다르다. 출처의 최소화의 증명은 찾는 수가 있는 정칙인 경우를 다룬다. 부분 재귀 함수 전체에 대한 정리는 증명 없이 적으며, 합성의 안쪽 값이 없을 때 생기는 문제를 설명한다. 클리니 표준형을 쓰는 길은 셋째로 적은 절에 있다. 이 항목은 그 길로 가고, 찾는 수가 없을 때 정규형이 없다는 것을 머리 축약으로 증명한다. 넷째로 적은 절도 고정점 항으로 찾는 항을 만들고, 값이 없으면 정규형이 없다는 것을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
λ-정의한다, λ-정의 가능하다, $F\,\overline{\vec{x}}$는 [[lambda-definable-function|λ-정의 가능한 함수]]의 것이고, $W_k$, $k$자리 부분함수, 합성 $\operatorname{Comp}_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것, 최소화 $\operatorname{Mn}$은 [[unbounded-minimization|최소화]]의 것, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $\overline{n}$과 $\mathsf{suc}$는 [[church-numerals|처치 숫자]]의 것, $\mathsf{Z}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 것, $\Theta$는 [[fixed-point-combinators|고정점 결합자]]의 것이다. $k$는 수이다.

1. (최소화 한 번) $G$가 $(k+1)$자리 함수 $g$를, $U$가 $1$자리 함수 $u$를 λ-정의한다고 하자. $h, x_1, \dots, x_k, t$가 서로 다른 변수일 때
   $$
   \begin{aligned}
   H &= \Theta\bigl(\lambda hx_1 \cdots x_kt. \\
   &\qquad \mathsf{Z}(Gx_1 \cdots x_kt)(Ut) \\
   &\qquad\quad (hx_1 \cdots x_k(\mathsf{suc}\,t))\bigr), \\
   F &= \lambda x_1 \cdots x_k.Hx_1 \cdots x_k\overline{0}
   \end{aligned}
   $$
   으로 두면($k = 0$이면 $F = H\,\overline{0}$) $F$는 $k$자리 부분함수 $\operatorname{Comp}_k(u, \operatorname{Mn}(g))$를 λ-정의한다. 특히 $U = \lambda x.x$로 두면 $F$는 $\operatorname{Mn}(g)$를 λ-정의한다.
2. 모든 $k$자리 부분 재귀 함수는 λ-정의 가능하다. 특히 모든 $k$자리 재귀 함수는 λ-정의 가능하다.
:::

:::english
"$\lambda$-defines", "$\lambda$-definable" and $F\,\overline{\vec{x}}$ are as in "lambda-definable function"; $W_k$, $k$-place partial functions and composition $\operatorname{Comp}_k$ are as in "composition and primitive recursion of partial functions of several variables"; minimization $\operatorname{Mn}$ is as in "minimization"; partial recursive functions and recursive functions are as in "partial recursive function". $\overline{n}$ and $\mathsf{suc}$ are as in "Church numerals", $\mathsf{Z}$ as in "booleans and pairs as lambda terms", and $\Theta$ as in "fixed-point combinators". $k$ is a number.

1. (One minimization) Let $G$ $\lambda$-define the $(k+1)$-place function $g$ and let $U$ $\lambda$-define the $1$-place function $u$. For different variables $h, x_1, \dots, x_k, t$, put
   $$
   \begin{aligned}
   H &= \Theta\bigl(\lambda hx_1 \cdots x_kt. \\
   &\qquad \mathsf{Z}(Gx_1 \cdots x_kt)(Ut) \\
   &\qquad\quad (hx_1 \cdots x_k(\mathsf{suc}\,t))\bigr), \\
   F &= \lambda x_1 \cdots x_k.Hx_1 \cdots x_k\overline{0},
   \end{aligned}
   $$
   where $F = H\,\overline{0}$ if $k = 0$. Then $F$ $\lambda$-defines the $k$-place partial function $\operatorname{Comp}_k(u, \operatorname{Mn}(g))$. In particular, with $U = \lambda x.x$, the term $F$ $\lambda$-defines $\operatorname{Mn}(g)$.
2. Every $k$-place partial recursive function is $\lambda$-definable. In particular, every $k$-place recursive function is $\lambda$-definable.
:::

## 직관

번호가 붙은 문이 $0$번부터 끝없이 늘어서 있고, 열리는 문 가운데 번호가 가장 작은 것을 찾는다고 합시다. 할 일은 "이 문이 열리면 번호를 말하고 끝낸다. 아니면 다음 문에서 같은 일을 한다"입니다. $H$가 바로 이 지시입니다. $g(\vec{x}, t) = 0$이 "$t$번 문이 열린다"이고, $h$를 부르는 부분이 "다음 문에서 같은 일을 한다"입니다.

열리는 문이 없으면 이 사람은 영영 걷습니다. 증명에서 조심할 곳이 여기입니다. 끝없이 이어지는 축약이 하나 있다고 해서 정규형이 없는 것은 아닙니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 끝없이 줄일 수도 있지만 정규형이 있습니다. 그래서 끝없는 축약이 **머리 축약**이라는 것을 보입니다. 머리 축약이 끝나지 않으면 정규형이 없다는 것은 표준화 정리가 줍니다.

부분 재귀 함수를 만드는 규칙을 하나씩 람다 항으로 옮기는 길은 합성에서 막힙니다. 안쪽 값이 없는데 바깥 항이 그 인수를 버리면 전체가 끝나 버리기 때문입니다. 클리니 표준형 정리가 이 어려움을 피하게 해 줍니다. 부분 재귀 함수는 원시 재귀 함수 $g$와 $u$로 "$g$를 최소화하고 $u$를 한 번 쓴 것"이 되고, 값이 없을 수 있는 곳은 찾기 한 군데뿐입니다. $u$는 찾기가 끝난 다음에야 불리므로 버려지는 일이 없습니다.

## 증명

:::idea
$H\,\overline{\vec{x}}T_t$에서 $T_t = \mathsf{suc}^t\overline{0}$을 숫자로 줄이지 않고 두면, 한 번의 시험이 머리 축약으로 $H\,\overline{\vec{x}}T_{t+1}$ 자체에 닿습니다. 이것을 끝없이 잇습니다.
:::

:::hint
$T_t$는 처치 숫자 $\overline{t}$와 베타 동치일 뿐입니다. 그래도 $G\,\overline{\vec{x}}T_t$는 $\overline{g(\vec{x}, t)}$와 베타 동치이므로, 숫자로 가르기의 머리 축약을 쓸 수 있습니다.
:::

:::hint
찾는 수가 없으면 모든 $t$에서 한 걸음 이상의 머리 축약으로 다음 항에 갑니다. 정규형이 없다는 결론은 어느 정리가 주나요?
:::

:::proof
λ-정의 가능한 함수의 진술을 "정의의 (3)", [[head-reduction-of-lambda-terms|머리 축약]]의 진술을 "머리의 (5)"처럼 인용한다.

**(1)** $G$, $U$, $\mathsf{Z}$, $\mathsf{suc}$, $\overline{0}$은 닫힌 순수한 항이므로 고정점 결합자의 (4)에 의해 $H$는 닫힌 순수한 항이고, [[named-abstraction|이름 있는 추상화]]의 (2)와 (7)에 의해 $F$도 그렇다. $\vec{x} \in W_k$를 고정한다. 수 $t$에 대하여
$$
\begin{gathered}
T_t = \mathsf{suc}^t\overline{0}, \quad a_t = H\,\overline{\vec{x}}\,T_t
\end{gathered}
$$
로 둔다. 처치 숫자의 (4)와 (1)에 의해 $T_t =_\beta \overline{t}$이고, 거듭 적용의 정의에 의해 $T_{t+1} = \mathsf{suc}\,T_t$이다. 고정점 결합자의 (4)를 인수 $k + 1$개에 쓰면
$$
\begin{aligned}
a_t &\to_{\mathrm h}^{k+4} \mathsf{Z}(G\,\overline{\vec{x}}\,T_t)(UT_t) \\
&\qquad\qquad (H\,\overline{\vec{x}}(\mathsf{suc}\,T_t))
\end{aligned}
$$
이고, 마지막 인수는 $a_{t+1}$이다. $g$는 전역이므로 정의의 (3)에 의해 $G\,\overline{\vec{x}}\,T_t =_\beta \overline{g(\vec{x}, t)}$이다. [[head-reduction-of-a-numeral-test|숫자로 가르기의 머리 축약]]의 (1)과 (2)에 의해 다음이 성립한다.
- (가) $g(\vec{x}, t) = 0$이면 $a_t \to_{\mathrm h}^m UT_t$인 $m \ge 1$이 있다.
- (나) $g(\vec{x}, t) \ge 1$이면 $a_t \to_{\mathrm h}^m a_{t+1}$인 $m \ge 1$이 있다.

또 $F\,\overline{\vec{x}} =_\beta H\,\overline{\vec{x}}\,\overline{0} = a_0$이다. $k = 0$이면 두 항이 같고, $k \ge 1$이면 [[beta-reduction|베타 축약]]의 (9)이다. $u$는 전역이므로 $\operatorname{Comp}_k(u, \operatorname{Mn}(g))$가 $\vec{x}$에서 정의되는 것은 정확히 $\operatorname{Mn}(g)$가 $\vec{x}$에서 정의될 때이고, 최소화의 (2)에 의해 이것은 정확히 $g(\vec{x}, t) = 0$인 수 $t$가 있을 때이다.

(정의될 때) $g(\vec{x}, t) = 0$인 가장 작은 $t$를 잡는다. $t' < t$이면 (나)에 의해 $a_{t'} =_\beta a_{t'+1}$이므로 $a_0 =_\beta a_t$이고, (가)와 정의의 (3)에 의해 $a_t =_\beta UT_t =_\beta \overline{u(t)}$이다. $t$는 $\operatorname{Mn}(g)$의 $\vec{x}$에서의 값이므로 보일 것은 $F\,\overline{\vec{x}} =_\beta \overline{u(t)}$이고, 이것이 성립한다.

(정의되지 않을 때) 모든 $t$에서 $g(\vec{x}, t) \ge 1$이므로 (나)가 모든 $t$에서 성립한다. 머리의 (4)의 (iv)에 의해 모든 수 $n$에서 $a_0 \to_{\mathrm h}^n Q$인 $Q$가 있고, [[standardization-theorem|표준화 정리]]의 (4)에 의해 $a_0$은 베타 정규형을 갖지 않는다. $F\,\overline{\vec{x}} =_\beta a_0$이므로 [[beta-normal-form|베타 정규형]]의 (4)에 의해 $F\,\overline{\vec{x}}$도 갖지 않는다.

$\lambda x.x$는 정의의 (5)에 의해 $\operatorname{Proj}^1_1$을 λ-정의하고 $\operatorname{Comp}_k(\operatorname{Proj}^1_1, \operatorname{Mn}(g)) = \operatorname{Mn}(g)$이므로 마지막 문장이 성립한다.

**(2)** $f$를 $k$자리 부분 재귀 함수라 하자. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)과 (1)에 의해, 원시 재귀인 $1$자리 함수 $\mathrm{U}$와 원시 재귀인 $(k+1)$자리 함수 $\mathrm{G}_{k,e}$로 $f = \operatorname{Comp}_k(\mathrm{U}, \operatorname{Mn}(\mathrm{G}_{k,e}))$이다. [[primitive-recursive-functions-are-lambda-definable|원시 재귀 함수의 λ-정의]]의 (2)에 의해 두 함수는 λ-정의 가능하므로 (1)에 의해 $f$는 λ-정의 가능하다. 재귀 함수는 전역인 부분 재귀 함수이다.
:::

## 예시와 반례

:::example[제곱근의 올림을 찾는 항]
$g(n, t) = n \mathbin{\dot{-}} t^2$은 원시 재귀 함수이고, $g(n, t) = 0$인 것은 정확히 $n \le t^2$일 때입니다. (1)에 $U = \lambda x.x$를 쓰면 $n \le t^2$인 가장 작은 $t$를 주는 항이 나옵니다. $n = 0, 1, 2, 3, 4, 5$에서 값은 차례로 $0, 1, 2, 2, 2, 3$입니다.
:::

:::example[늘 실패하는 찾기]
$k = 0$이고 $G = \lambda t.\overline{1}$이면 찾는 수가 없습니다. $F = H\,\overline{0}$의 머리 축약은 $H(\mathsf{suc}\,\overline{0})$, $H(\mathsf{suc}(\mathsf{suc}\,\overline{0}))$을 차례로 지나며 끝나지 않습니다. 항이 매번 길어지므로 $\boldsymbol{\Omega}$처럼 같은 항으로 돌아오는 것은 아니지만, 정규형이 없다는 결론은 같습니다.
:::

:::counterexample[인수를 먼저 숫자로 줄이는 규칙은 머리 축약이 아니다]
$a_0$에서 $a_1$로 갈 때 $T_1 = \mathsf{suc}\,\overline{0}$을 $\overline{1}$로 줄이면 식이 짧아 보입니다. 그러나 $H(\mathsf{suc}\,\overline{0}) \to_\beta H(\lambda fx.f(\overline{0}fx))$는 적용의 오른쪽을 줄인 것이라 머리 축약의 걸음이 아닙니다. 이렇게 섞인 열이 끝나지 않는다는 것만으로는 표준화 정리의 (4)를 쓸 수 없습니다. 그래서 증명은 $T_t$를 줄이지 않고 둡니다.
:::

## 확인 질문

:::check[$g$가 전역이 아니면 (1)의 증명은 어디서 막히는가?]
$g$가 $\langle \vec{x}, t \rangle$에서 정의되지 않으면 $G\,\overline{\vec{x}}T_t$가 처치 숫자와 베타 동치가 아니어서 숫자로 가르기의 머리 축약을 쓸 수 없습니다. 이때 $a_t$가 정규형을 갖지 않는지는 $G$에 따라 따로 보아야 합니다. (2)는 클리니 표준형으로 $g$를 전역인 것으로 바꾸어 이 문제를 피합니다.
:::

:::check[$\operatorname{Comp}_k(u, \operatorname{Mn}(g))$에서 $u$가 상수함수이면 $F\,\overline{\vec{x}}$는 찾기를 건너뛰는가?]
건너뛰지 않습니다. $UT_t$는 $\mathsf{Z}$의 둘째 인수로만 나오고, $g(\vec{x}, t) = 0$인 $t$에 이르러야 골라집니다. 찾는 수가 없으면 $U = \lambda x.\overline{0}$이어도 $F\,\overline{\vec{x}}$는 정규형을 갖지 않습니다. 항 $U(F'\,\overline{\vec{x}})$처럼 바깥에서 쓰면($F'$은 $\operatorname{Mn}(g)$의 항) 결과가 달라집니다.
:::

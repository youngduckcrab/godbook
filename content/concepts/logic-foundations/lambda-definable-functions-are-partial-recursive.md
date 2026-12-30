---
title: λ-정의 가능한 부분함수와 부분 재귀 함수의 일치
title_en: Lambda-Definable Partial Functions Are the Partial Recursive Functions
aliases: [λ-정의 가능성과 재귀성의 동치, 클리니의 동치 정리, lambda definability equals partial recursiveness, equivalence of lambda-definability and recursiveness]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D20", "03D10"]
level: undergrad
summary: 람다 항의 부호와 입력을 받아 가장 왼쪽 축약을 따라가며 처치 숫자가 나오면 그 값을 내는 부분함수는 부분 재귀 함수이다. 그래서 부분함수가 λ-정의 가능한 것은 정확히 부분 재귀 함수일 때이다.
requires: [lambda-definable-function, partial-recursive-functions-are-lambda-definable, codes-of-lambda-terms, beta-equality-is-ce, church-numerals, beta-reduction, leftmost-reduction-theorem, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, primitive-recursive-function-examples, partial-functions-of-several-variables, unbounded-minimization, partial-recursive-function, decidable-set-and-relation]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "λ-definable Functions are Recursive 절, content/lambda-calculus/lambda-definability/lambda-definable-recursive.tex:12–44; λ-definable Functions are Computable 절, content/lambda-calculus/introduction/lambda-computable.tex:12–38; Partial Recursive Functions are λ-definable 절, content/lambda-calculus/lambda-definability/partial-recursive-functions.tex:38–40; Truth Values and Relations 절, content/lambda-calculus/lambda-definability/truth-values.tex:24–33; λ-definable Arithmetical Functions 절, content/lambda-calculus/introduction/lambda-definability.tex:41–45"
    checked: original
    note: "출처는 λ-정의 가능한 부분함수가 부분 재귀 함수라는 쪽의 증명을 개요로 적는다. 첫째 절은 정규형의 괴델 수를 주는 부분 재귀 함수를 거치고, 둘째 절은 처치 숫자로 끝나는 축약의 열을 찾는다. 이 항목은 첫째 길에 가깝고, 가장 왼쪽 축약을 되풀이하며 처치 숫자의 부호를 기다린다. (4)의 조건은 출처가 관계의 λ-정의에서 쓰는 참과 거짓의 항을 1̄ 과 0̄ 으로 바꾼 것이다. 마지막에 적은 곳은 (2)의 첫 문장에 해당하는 정리의 진술이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
λ-정의한다, λ-정의 가능하다, $F\,\overline{\vec{x}}$는 [[lambda-definable-function|λ-정의 가능한 함수]]의 것이고, 처치 숫자 $\overline{m}$은 [[church-numerals|처치 숫자]]의 것, 부호 $\#M$은 [[codes-of-lambda-terms|람다 항의 부호]]의 것, $=_\beta$는 [[beta-reduction|베타 축약]]의 것이다. $W_k$와 $k$자리 부분함수는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것, $\operatorname{Mn}$은 [[unbounded-minimization|최소화]]의 것, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. $k$, $e$, $m$은 수이고 $\langle e \rangle \frown \vec{x}$는 기호열을 이어 붙인 것이다.

1. (항을 실행하는 부분 재귀 함수) $k$마다 다음과 같은 $(k+1)$자리 부분 재귀 함수 $\operatorname{run}_k$가 정확히 하나 있다. $\vec{x} \in W_k$일 때 $\operatorname{run}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의되고 값이 $m$인 것은 정확히 $e = \#M$이고 $M\,\overline{\vec{x}} =_\beta \overline{m}$인 항 $M$이 있을 때이다. $e$를 고정하면 $\vec{x}$에서 값이 $\operatorname{run}_k(\langle e \rangle \frown \vec{x})$인 $k$자리 부분함수도 부분 재귀 함수이다.
2. (일치) $k$자리 부분함수가 λ-정의 가능한 것은 정확히 부분 재귀 함수일 때이다. $k$자리 함수가 λ-정의 가능한 것은 정확히 재귀 함수일 때이다. $F$가 $k$자리 부분함수 $f$를 λ-정의하면 $f$는 (1)에서 $e = \#F$로 고정한 부분함수이다.
3. (닫혀 있다) λ-정의 가능한 부분함수들에 부분함수의 합성, 원시 재귀, 최소화 $\operatorname{Mn}$을 해서 얻는 부분함수는 λ-정의 가능하다.
4. (결정가능 집합) 수의 집합 $A \subseteq \mathbb{Z}_{\ge 0}$이 결정가능 집합인 것은 정확히 다음을 만족하는 닫힌 순수한 항 $C$가 있을 때이다. $n \in A$이면 $C\,\overline{n} =_\beta \overline{1}$이고, $n \notin A$인 수 $n$에서는 $C\,\overline{n} =_\beta \overline{0}$이다.
:::

:::english
"$\lambda$-defines", "$\lambda$-definable" and $F\,\overline{\vec{x}}$ are as in "lambda-definable function"; the Church numeral $\overline{m}$ is as in "Church numerals", the code $\#M$ as in "codes of lambda terms", and $=_\beta$ as in "beta reduction". $W_k$ and $k$-place partial functions are as in "composition and primitive recursion of partial functions of several variables", $\operatorname{Mn}$ as in "minimization", partial recursive functions and recursive functions as in "partial recursive function", and decidable sets as in "decidable sets and relations". $k$, $e$, $m$ are numbers and $\langle e \rangle \frown \vec{x}$ is the concatenation of strings.

1. (A partial recursive function that runs terms) For every $k$ there is exactly one $(k+1)$-place partial recursive function $\operatorname{run}_k$ such that, for $\vec{x} \in W_k$, $\operatorname{run}_k$ is defined at $\langle e \rangle \frown \vec{x}$ with value $m$ exactly when there is a term $M$ with $e = \#M$ and $M\,\overline{\vec{x}} =_\beta \overline{m}$. If $e$ is fixed, the $k$-place partial function whose value at $\vec{x}$ is $\operatorname{run}_k(\langle e \rangle \frown \vec{x})$ is also partial recursive.
2. (Agreement) A $k$-place partial function is $\lambda$-definable exactly when it is partial recursive. A $k$-place function is $\lambda$-definable exactly when it is recursive. If $F$ $\lambda$-defines the $k$-place partial function $f$, then $f$ is the partial function obtained in (1) by fixing $e = \#F$.
3. (Closure) Partial functions obtained from $\lambda$-definable partial functions by composition, primitive recursion or minimization $\operatorname{Mn}$ of partial functions are $\lambda$-definable.
4. (Decidable sets) A set of numbers $A \subseteq \mathbb{Z}_{\ge 0}$ is decidable exactly when there is a closed pure term $C$ such that $C\,\overline{n} =_\beta \overline{1}$ if $n \in A$, and $C\,\overline{n} =_\beta \overline{0}$ for the numbers $n \notin A$.
:::

## 직관

한쪽에는 함수를 적용하고 대입하는 것밖에 없는 람다 계산이 있고, 다른 쪽에는 수에서 시작해 합성, 재귀, 최소화로 함수를 쌓아 가는 부분 재귀 함수가 있습니다. 출발점도 규칙도 다른데 이 둘이 정하는 부분함수가 정확히 같습니다.

한쪽 방향은 앞에서 끝났습니다. 찾기를 되부르기로 적었습니다. 다른 방향은 람다 항을 실행하는 기계를 부분 재귀 함수로 만드는 일입니다. $\operatorname{run}_k$는 항의 부호와 입력을 받아, 숫자들을 적용한 항을 만들고, 가장 왼쪽 축약을 한 걸음씩 가면서 처치 숫자가 나왔는지 봅니다. 나오면 그 수를 읽습니다. 가장 왼쪽 축약을 쓰는 까닭은 정규형이 있으면 반드시 닿기 때문입니다. 아무 순서로나 줄이면 답이 있는데도 끝나지 않을 수 있습니다.

(3)은 앞에서 어렵던 문제의 답입니다. 정의역이 전체가 아닌 부분함수의 합성은 항을 겹쳐 쓰는 것으로는 되지 않았습니다. 이제는 부분 재귀 함수로 건너갔다가 돌아오면 됩니다. 그때 얻는 항은 겹쳐 쓴 항과 다른 항입니다.

이 정리는 두 정의가 같은 부분함수들을 준다는 증명된 사실입니다. 이것이 "기계적으로 계산할 수 있는 것" 전부라는 주장은 증명할 수 있는 종류의 문장이 아니고, 여기서 근거로 쓰지도 않습니다.

## 증명

:::idea
$M\,\overline{\vec{x}}$의 부호에서 가장 왼쪽 축약을 되풀이하고, 처치 숫자의 부호가 처음 나오는 걸음을 최소화로 찾습니다.
:::

:::hint
$M\,\overline{\vec{x}} =_\beta \overline{m}$이면 $\overline{m}$이 베타 정규형이므로 가장 왼쪽 축약이 거기에 닿습니다.
:::

:::hint
(2)에서 $f(\vec{x}) = m$과 $F\,\overline{\vec{x}} =_\beta \overline{m}$이 같은 조건이라는 것은 λ-정의의 어느 진술인가요?
:::

:::proof
람다 항의 부호의 진술을 "부호의 (5)", λ-정의 가능한 함수의 진술을 "정의의 (1)"처럼 인용한다. $\operatorname{inp}_k$, $\operatorname{vl}$, $\operatorname{ch}$는 람다 항의 부호의 것이고, $\operatorname{lstep}$은 [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (3)의 것이며, $\operatorname{It}$는 [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4)의 것이다.

**(1)** 조건이 정의역과 값을 모두 정하므로 많아야 하나이다. $e$, $\vec{x}$, $t$에서 값이
$$
\begin{aligned}
&c(\langle e \rangle \frown \vec{x} \frown \langle t \rangle) \\
&\quad = \operatorname{It}_{\operatorname{lstep}}(\operatorname{inp}_k(\langle e \rangle \frown \vec{x}), t)
\end{aligned}
$$
인 $(k+2)$자리 함수 $c$는 [[primitive-recursive-function|원시 재귀 함수]]이다. "$e \in \#\Lambda$이고 $c(\langle e \rangle \frown \vec{x} \frown \langle t \rangle)$가 처치 숫자의 부호이다"인 $(k+2)$자리 관계를 $R$이라 하면 부호의 (2), (4)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)에 의해 $R$은 원시 재귀 관계이다. 부분 재귀 함수의 (6)에 의해 $\mu t\, [R(\langle e \rangle \frown \vec{x} \frown \langle t \rangle)]$를 값으로 하는 $(k+1)$자리 부분함수 $\nu$는 부분 재귀 함수이다. $q = \operatorname{Comp}_{k+2}(\operatorname{vl}, c)$로 두고
$$
\begin{aligned}
\operatorname{run}_k = \operatorname{Comp}_{k+1}(q, &\operatorname{Proj}^{k+1}_1, \dots, \\
&\operatorname{Proj}^{k+1}_{k+1}, \nu)
\end{aligned}
$$
로 정하면 부분 재귀 함수의 (1)과 (4)에 의해 부분 재귀 함수이고, $q$가 전역이므로 정의역은 $\nu$의 정의역이다.

조건을 확인한다. $e$가 항의 부호가 아니면 $\nu$는 $\langle e \rangle \frown \vec{x}$에서 정의되지 않고 조건을 만족하는 $M$도 없다. $e = \#M$이라 하자. $M$은 부호의 (1)에 의해 하나뿐이다. $L = M\,\overline{\vec{x}}$로 두면 부호의 (5)에 의해 $\operatorname{inp}_k(\langle e \rangle \frown \vec{x}) = \#L$이다. $t$걸음 뒤의 값 $\operatorname{It}_{\operatorname{lstep}}(\#L, t)$는 $L \twoheadrightarrow_\ell L_t$인 항 $L_t$의 부호이다. $\operatorname{lstep}$이 한 걸음을 가거나 제자리에 있기 때문이다.
- $\operatorname{run}_k$가 정의되고 값이 $m$이면, $\nu$의 값 $t$에서 $L_t$는 처치 숫자이고 $\operatorname{vl}(\#L_t) = m$이므로 부호의 (4)에 의해 $L_t = \overline{m}$이다. 가장 왼쪽 축약은 베타 축약이므로 $L =_\beta \overline{m}$이다.
- 거꾸로 $L =_\beta \overline{m}$이면 처치 숫자의 (2)에 의해 $\overline{m}$은 베타 정규형이므로 [[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 (3)에 의해 $L \to_\ell^t \overline{m}$인 $t$가 있고 $\operatorname{It}_{\operatorname{lstep}}(\#L, t) = \#\overline{m}$이다. 따라서 $\nu$가 정의된다. 그 값을 $t_0$이라 하면 앞의 경우에 의해 $L_{t_0} = \overline{m'}$이고 $\overline{m'} =_\beta L =_\beta \overline{m}$이므로 처치 숫자의 (2)에 의해 $m' = m$이다. 곧 값은 $m$이다.

$e$를 고정한 부분함수는 $\operatorname{Comp}_k(\operatorname{run}_k, \operatorname{Const}^k_e, \operatorname{Proj}^k_1, \dots, \operatorname{Proj}^k_k)$이고($k = 0$이면 $\operatorname{Comp}_0(\operatorname{run}_0, \operatorname{Const}^0_e)$이다), [[basic-primitive-recursive-functions|상수함수]]는 원시 재귀 함수이므로 부분 재귀 함수의 (1)과 (4)에 의해 부분 재귀 함수이다.

**(2)** $F$가 $k$자리 부분함수 $f$를 λ-정의한다고 하자. 정의의 (1)에 의해 $f$가 $\vec{x}$에서 정의되고 값이 $m$인 것은 정확히 $F\,\overline{\vec{x}} =_\beta \overline{m}$일 때이고, (1)에 의해 이것은 정확히 $\operatorname{run}_k(\langle \#F \rangle \frown \vec{x})$가 정의되고 값이 $m$일 때이다. 따라서 $f$는 $e = \#F$로 고정한 부분함수이고 부분 재귀 함수이다. 거꾸로 부분 재귀 함수는 [[partial-recursive-functions-are-lambda-definable|부분 재귀 함수의 λ-정의]]의 (2)에 의해 λ-정의 가능하다. 재귀 함수는 전역인 부분 재귀 함수이므로 둘째 문장이 나온다.

**(3)** (2)에 의해 λ-정의 가능한 부분함수는 정확히 부분 재귀 함수이고, 부분 재귀 함수의 (1)에 의해 그 전체는 세 연산에 닫혀 있다.

**(4)** $A$의 특성함수 $\chi_A$는 $1$자리 함수이고, 적힌 조건은 $C$가 $\chi_A$를 λ-정의한다는 것이다. $A$가 결정가능 집합이라는 것은 $\chi_A$가 재귀 함수라는 것이므로 (2)에서 나온다.
:::

## 예시와 반례

:::example[항을 실행하는 함수의 값]
$\operatorname{run}_2(\#\mathsf{add}, 2, 3) = 5$입니다. $\operatorname{run}_1(\#\mathsf{suc}, 4) = 5$이고, $\operatorname{run}_0(\#\overline{7}) = 7$입니다. $\operatorname{run}_0(\#\boldsymbol{\Omega})$와 $\operatorname{run}_0(\#\mathsf{I})$는 정의되지 않습니다. 앞의 것은 정규형이 없고, 뒤의 것은 정규형이 처치 숫자가 아닙니다.
:::

:::example[버려지는 인수가 있는 합성]
$h$가 값이 늘 $0$인 $1$자리 함수이고 $g = \emptyset$이 어디서도 정의되지 않는 $1$자리 부분함수이면 $\operatorname{Comp}_1(h, g) = \emptyset$입니다. $\lambda x.(\lambda y.\overline{0})((\lambda z.\boldsymbol{\Omega})x)$는 이것을 λ-정의하지 않지만, (3)이 말하듯 λ-정의하는 항은 있습니다. 이 경우에는 $\lambda x.\boldsymbol{\Omega}$입니다.
:::

:::counterexample[값이 나오는 곳만 맞는 항]
$f$가 전역이 아닌 $k$자리 부분함수이고, 닫힌 순수한 항 $F$가 $f$의 정의역에서는 맞는 값을 내고 정의역 밖에서는 정규형이 있되 처치 숫자가 아닌 항으로 간다고 합시다. 이때 $F$는 $f$를 λ-정의하지 않습니다. 그래도 $e = \#F$로 고정한 $\operatorname{run}_k$는 $f$이므로 $f$는 부분 재귀 함수이고, 따라서 $f$를 λ-정의하는 다른 항이 있습니다. $F = \mathsf{I}$이고 $k = 0$이면 $f = \emptyset$이고 다른 항은 $\boldsymbol{\Omega}$입니다.
:::

## 확인 질문

:::check[λ-정의 가능하지 않은 $1$자리 함수가 있는가?]
있습니다. (2)에 의해 λ-정의 가능한 함수는 재귀 함수인데, 닫힌 순수한 항의 부호로 셀 수 있을 만큼밖에 없습니다. $\operatorname{run}_1(e, e)$가 정의되면 그 값에 $1$을 더하고 아니면 $0$인 함수 $d$를 생각하면, $F$가 $d$를 λ-정의할 때 $e = \#F$에서 $d(e) = \operatorname{run}_1(e, e) = d(e) - 1$이 되어 모순입니다.
:::

:::check[(1)에서 가장 왼쪽 축약 대신 아무 축약이나 골라 따라가면 무엇이 잘못되는가?]
$M = \lambda x.\mathsf{K}x\boldsymbol{\Omega}$이면 $M\,\overline{3} =_\beta \overline{3}$입니다. 그런데 매번 $\boldsymbol{\Omega}$를 줄이면 제자리걸음만 하므로 숫자에 닿지 않습니다. 가장 왼쪽 축약은 $\boldsymbol{\Omega}$를 줄이지 않고 버립니다.
:::

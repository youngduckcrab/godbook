---
title: λ-정의 가능한 함수
title_en: Lambda-Definable Function
aliases: [람다 정의 가능한 함수, 람다 항으로 정의되는 부분함수, λ-정의한다, lambda definable function, lambda definability, numeralwise representation by a lambda term]
kind: definition
field: logic-foundations
msc: ["03B40", "03D20"]
level: undergrad
summary: 닫힌 순수한 람다 항에 처치 숫자들을 적용한 것이 함숫값의 처치 숫자와 베타 동치이고, 값이 없는 곳에서는 베타 정규형이 없을 때 그 항이 부분함수를 λ-정의한다고 한다. 한 항이 정의하는 k자리 부분함수는 많아야 하나이고, 늘 값이 있는 함수의 합성은 항을 겹쳐 쓰는 것으로 정의된다.
requires: [church-numerals, lambda-term, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, beta-normal-form, church-rosser-theorem, partial-functions-of-several-variables, primitive-recursive-function]
sources:
  - ref: open-logic-project-text
    loc: "Introduction 절, content/lambda-calculus/lambda-definability/introduction.tex:42–77; Primitive Recursive Functions are λ-definable 절, content/lambda-calculus/lambda-definability/primitive-recursive-functions.tex:16–55; Partial Recursive Functions are λ-definable 절, content/lambda-calculus/lambda-definability/partial-recursive-functions.tex:19–29; λ-definable Arithmetical Functions 절, content/lambda-calculus/introduction/lambda-definability.tex:29–39"
    checked: original
    note: "출처의 정의(61–71행)는 값이 있으면 그 처치 숫자로 베타 축약되고 없으면 정규형이 없다는 것이다. 이 항목은 닫힌 순수한 항으로 한정하고 k = 0 을 넣었으며 베타 동치로 적었다. (1)에 의해 두 조건은 같다. (4)와 (5)의 기본 함수는 출처의 두 보조정리이고, 합성의 확인은 출처의 연습문제이다. 출처의 영함수의 항은 1자리의 것이고 이 사이트의 영함수는 0자리이다. 반례 '버려지는 인수' 는 출처가 정의역이 전체가 아닌 함수의 합성에서 드는 예(24–29행)와 같은 발상이다."
  - ref: selinger-lambda-calculus
    loc: "3.2절 Natural numbers, Definition, p.21"
    checked: original
    note: "출처는 모든 곳에서 정의된 함수만 다루고, 이 관계를 represents 라는 말로 부른다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]과 순수한 항, $F N_1 \cdots N_k$는 람다 항 항목의 것이고, 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x_1 \cdots x_k.M$은 [[named-abstraction|이름 있는 추상화]]의 것이다. $\twoheadrightarrow_\beta$, $=_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, 처치 숫자 $\overline{n}$과 $\mathsf{suc}$는 [[church-numerals|처치 숫자]]의 것이다. $W_k$, $k$자리 부분함수, 정의된다, 전역, 합성 $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $k$자리 함수와 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. $k$, $n$, $m$은 수이다.

**숫자의 열.** $\vec{x} = \langle x_1, \dots, x_k \rangle \in W_k$와 항 $F$에 대하여
$$F\,\overline{\vec{x}} = F\,\overline{x_1} \cdots \overline{x_k}$$
로 쓴다. $k = 0$이면 $F\,\overline{\vec{x}} = F$이다.

**λ-정의.** $f$가 $k$자리 부분함수이고 $F$가 닫힌 순수한 항이라 하자. 모든 $\vec{x} \in W_k$에서 다음 둘이 성립할 때 $F$가 $f$를 **λ-정의한다**($\lambda$-defines)고 한다.
- (가) $f$가 $\vec{x}$에서 정의되면 $F\,\overline{\vec{x}} =_\beta \overline{f(\vec{x})}$이다.
- (나) $f$가 $\vec{x}$에서 정의되지 않으면 $F\,\overline{\vec{x}}$는 베타 정규형을 갖지 않는다.

$f$를 λ-정의하는 닫힌 순수한 항이 있을 때 $f$가 **λ-정의 가능하다**($\lambda$-definable)고 한다. $k$자리 함수는 전역 $k$자리 부분함수로 보며, 이때 조건은 (가)뿐이다.

다음이 성립한다.

1. (값 읽기) $F$가 $k$자리 부분함수 $f$를 λ-정의한다고 하자. $\vec{x} \in W_k$와 수 $m$에 대한 다음 세 조건은 서로 같다.
   - (i) $f$가 $\vec{x}$에서 정의되고 $f(\vec{x}) = m$이다.
   - (ii) $F\,\overline{\vec{x}} =_\beta \overline{m}$이다.
   - (iii) $F\,\overline{\vec{x}} \twoheadrightarrow_\beta \overline{m}$이다.

   또 $f$가 $\vec{x}$에서 정의되는 것은 정확히 $F\,\overline{\vec{x}}$가 베타 정규형을 가질 때이다.
2. (많아야 하나) $F$가 λ-정의하는 $k$자리 부분함수는 많아야 하나이다.
3. (베타 동치인 항) $F$가 $f$를 λ-정의하고 $F'$이 닫힌 순수한 항이며 $F =_\beta F'$이면 $F'$도 $f$를 λ-정의한다. 또 항 $N_1, \dots, N_k$가 $N_i =_\beta \overline{x_i}$라 하자. $f$가 $\vec{x}$에서 정의되면 $FN_1 \cdots N_k =_\beta \overline{f(\vec{x})}$이고, 정의되지 않으면 $FN_1 \cdots N_k$는 베타 정규형을 갖지 않는다.
4. (전역 함수의 합성) $F$가 $k$자리 함수 $f$를, $G_1, \dots, G_k$가 $n$자리 함수 $g_1, \dots, g_k$를 λ-정의하면, 서로 다른 변수 $x_1, \dots, x_n$으로 만든 항
   $$
   \begin{aligned}
   \lambda x_1 \cdots x_n.F&(G_1x_1 \cdots x_n) \\
   &\cdots (G_kx_1 \cdots x_n)
   \end{aligned}
   $$
   은 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$를 λ-정의한다. $n = 0$이면 이 항은 $FG_1 \cdots G_k$이다.
5. (기본 함수와 어디서도 정의되지 않는 부분함수) $\overline{0}$은 $\operatorname{Zero}$를, $\mathsf{suc}$는 $\operatorname{Succ}$를, $\lambda x_1 \cdots x_k.x_i$는 $\operatorname{Proj}^k_i$를 λ-정의한다($1 \le i \le k$). $\lambda x_1 \cdots x_k.\boldsymbol{\Omega}$는($k = 0$이면 $\boldsymbol{\Omega}$는) $k$자리 부분함수 $\emptyset$을 λ-정의한다.
:::

:::english
Lambda terms, pure terms and $F N_1 \cdots N_k$ are as in "lambda term"; closed terms are as in "free variables of a lambda term"; $\lambda x_1 \cdots x_k.M$ is as in "named abstraction". $\twoheadrightarrow_\beta$, $=_\beta$, $\boldsymbol{\Omega}$ are as in "beta reduction", beta normal forms as in "beta normal form", and the Church numeral $\overline{n}$ and $\mathsf{suc}$ as in "Church numerals". $W_k$, $k$-place partial functions, being defined, being total, and the composition $\operatorname{Comp}_n$ are as in "composition and primitive recursion of partial functions of several variables"; $k$-place functions and $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$ are as in "primitive recursive function". $k$, $n$, $m$ are numbers.

**Sequences of numerals.** For $\vec{x} = \langle x_1, \dots, x_k \rangle \in W_k$ and a term $F$ we write
$$F\,\overline{\vec{x}} = F\,\overline{x_1} \cdots \overline{x_k}.$$
If $k = 0$, then $F\,\overline{\vec{x}} = F$.

**Lambda definability.** Let $f$ be a $k$-place partial function and $F$ a closed pure term. We say that $F$ **$\lambda$-defines** $f$ if the following two conditions hold for every $\vec{x} \in W_k$.
- (a) If $f$ is defined at $\vec{x}$, then $F\,\overline{\vec{x}} =_\beta \overline{f(\vec{x})}$.
- (b) If $f$ is not defined at $\vec{x}$, then $F\,\overline{\vec{x}}$ has no beta normal form.

We say that $f$ is **$\lambda$-definable** if some closed pure term $\lambda$-defines it. A $k$-place function is regarded as a total $k$-place partial function, and then only condition (a) remains.

The following hold.

1. (Reading values) Let $F$ $\lambda$-define the $k$-place partial function $f$. For $\vec{x} \in W_k$ and a number $m$ the following three conditions are equivalent.
   - (i) $f$ is defined at $\vec{x}$ and $f(\vec{x}) = m$.
   - (ii) $F\,\overline{\vec{x}} =_\beta \overline{m}$.
   - (iii) $F\,\overline{\vec{x}} \twoheadrightarrow_\beta \overline{m}$.

   Moreover, $f$ is defined at $\vec{x}$ exactly when $F\,\overline{\vec{x}}$ has a beta normal form.
2. (At most one) A term $F$ $\lambda$-defines at most one $k$-place partial function.
3. (Beta equivalent terms) If $F$ $\lambda$-defines $f$, $F'$ is a closed pure term and $F =_\beta F'$, then $F'$ also $\lambda$-defines $f$. Moreover, let $N_1, \dots, N_k$ be terms with $N_i =_\beta \overline{x_i}$. If $f$ is defined at $\vec{x}$, then $FN_1 \cdots N_k =_\beta \overline{f(\vec{x})}$; if it is not, then $FN_1 \cdots N_k$ has no beta normal form.
4. (Composition of total functions) If $F$ $\lambda$-defines the $k$-place function $f$ and $G_1, \dots, G_k$ $\lambda$-define the $n$-place functions $g_1, \dots, g_k$, then the term
   $$
   \begin{aligned}
   \lambda x_1 \cdots x_n.F&(G_1x_1 \cdots x_n) \\
   &\cdots (G_kx_1 \cdots x_n),
   \end{aligned}
   $$
   made with different variables $x_1, \dots, x_n$, $\lambda$-defines $\operatorname{Comp}_n(f, g_1, \dots, g_k)$. If $n = 0$, this term is $FG_1 \cdots G_k$.
5. (Basic functions and the nowhere defined partial function) $\overline{0}$ $\lambda$-defines $\operatorname{Zero}$, $\mathsf{suc}$ $\lambda$-defines $\operatorname{Succ}$, and $\lambda x_1 \cdots x_k.x_i$ $\lambda$-defines $\operatorname{Proj}^k_i$ for $1 \le i \le k$. The term $\lambda x_1 \cdots x_k.\boldsymbol{\Omega}$ (that is, $\boldsymbol{\Omega}$ if $k = 0$) $\lambda$-defines the $k$-place partial function $\emptyset$.
:::

## 직관

항 $F$를 계산기, 처치 숫자를 입력으로 보면 정의의 뜻이 읽힙니다. 숫자들을 넣고 줄였더니 답의 숫자가 나오면 $F$가 그 함수를 계산하는 것입니다. 답이 없는 입력에서는 계산이 끝나지 않아야 합니다. 람다 항에서 "끝나지 않는다"는 베타 정규형이 없다는 것으로 적습니다. 정규형이 있는데 숫자가 아닌 경우는 (가)와 (나) 어느 쪽도 아니므로, 그런 일이 생기는 $F$는 $k$자리 부분함수를 하나도 λ-정의하지 않습니다.

(4)는 늘 값이 있는 함수에서는 항을 겹쳐 쓰기만 하면 합성이 된다고 말합니다. 값이 없을 수 있으면 이야기가 달라집니다. 부분함수의 합성은 안쪽이 하나라도 정의되지 않으면 정의되지 않습니다. 그런데 바깥 항이 인수를 쓰지 않고 버리면, 안쪽 계산이 끝나지 않아도 전체는 끝나 버립니다. 가장 왼쪽 축약이 버릴 인수를 건드리지 않는다는 장점이 여기서는 걸림돌이 됩니다. 아래 두 반례가 이것을 보여 줍니다. 그래서 부분함수까지 다룰 때에는 (4)를 되풀이해 쓰지 않는 길을 찾아야 합니다.

## 왜 성립하는가

:::remark[(1)–(5)의 증명]
[[church-numerals|처치 숫자]]의 (2)에 의해 $\overline{m}$은 베타 정규형이고, $\overline{m} =_\beta \overline{m'}$이면 $m = m'$이다.

**(1)** (i)이면 (가)에 의해 (ii)이다. (ii)이면 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 (iii)이다. (iii)이면 $F\,\overline{\vec{x}}$는 베타 정규형을 가지므로 (나)에 의해 $f$는 $\vec{x}$에서 정의되고, (가)에 의해 $\overline{f(\vec{x})} =_\beta F\,\overline{\vec{x}} =_\beta \overline{m}$이므로 $f(\vec{x}) = m$이다. 마지막 문장은 (가)와 (나)이다. 정의되면 $F\,\overline{\vec{x}} \twoheadrightarrow_\beta \overline{f(\vec{x})}$이기 때문이다.

**(2)** (1)의 (i)과 (ii)에 의해 $f(\vec{x}) = m$인 $\langle \vec{x}, m \rangle$ 전체가 $F$로 정해진다.

**(3)** 베타 축약의 (2)에 의해 $F\,\overline{\vec{x}} =_\beta F'\,\overline{\vec{x}}$이다. 베타 동치인 두 항은 베타 정규형 항목의 (4)에 의해 하나가 정규형을 가지면 다른 하나도 가지므로 (가)와 (나)가 옮겨진다. 나머지도 베타 축약의 (2)에 의해 $FN_1 \cdots N_k =_\beta F\,\overline{\vec{x}}$이므로 같은 까닭으로 성립한다.

**(4)** 적힌 항을 $H$라 하면, $F$와 $G_i$가 닫힌 순수한 항이므로 $H$도 이름 있는 추상화의 (2)와 (7)에 의해 그렇다. $\vec{x} \in W_n$이라 하자. 닫힌 항은 대입으로 바뀌지 않으므로 베타 축약의 (9)에 의해($n = 0$이면 두 항이 같다)
$$
H\,\overline{\vec{x}} =_\beta F(G_1\,\overline{\vec{x}}) \cdots (G_k\,\overline{\vec{x}})
$$
이다. $g_1, \dots, g_k$가 전역이므로 $G_i\,\overline{\vec{x}} =_\beta \overline{g_i(\vec{x})}$이고, $f$도 전역이므로 (3)에 의해 오른쪽은 $\overline{f(g_1(\vec{x}), \dots, g_k(\vec{x}))}$와 베타 동치이다. $f$와 $g_i$가 전역이므로 합성도 전역이고 (나)는 볼 것이 없다.

**(5)** $\operatorname{Zero}(\varepsilon) = 0$이고 $k = 0$이므로 첫째는 $\overline{0} =_\beta \overline{0}$이다. 둘째는 처치 숫자의 (4)이다. 셋째는 베타 축약의 (9)에 의해 $(\lambda x_1 \cdots x_k.x_i)\overline{n_1} \cdots \overline{n_k} \twoheadrightarrow_\beta \overline{n_i}$이다. 마지막은 $\boldsymbol{\Omega}$가 닫힌 항이므로 $(\lambda x_1 \cdots x_k.\boldsymbol{\Omega})\overline{\vec{x}} =_\beta \boldsymbol{\Omega}$이고, 베타 정규형 항목의 (5)와 (4)에 의해 왼쪽은 베타 정규형을 갖지 않는다.
:::

## 예시와 반례

:::example[셈의 항들]
처치 숫자의 (4)에 의해 $\mathsf{add}$는 덧셈을, $\mathsf{mul}$은 곱셈을 λ-정의합니다. $\mathsf{exp}$는 거듭제곱을 λ-정의하지 않습니다. $\mathsf{exp}\,\overline{2}\,\overline{0}$이 $\mathsf{I}$로 가는데 $2^0 = 1$이고 $\mathsf{I}$는 처치 숫자와 베타 동치가 아니기 때문입니다.
:::

:::counterexample[버려지는 인수]
$H = \lambda x.\overline{0}$은 값이 늘 $0$인 $1$자리 함수 $h$를, $G = \lambda x.\boldsymbol{\Omega}$는 어디서도 정의되지 않는 $1$자리 부분함수 $\emptyset$을 λ-정의합니다. $\operatorname{Comp}_1(h, \emptyset) = \emptyset$입니다. 그러나 (4)의 꼴로 겹쳐 쓴 $\lambda x.H(Gx)$는 모든 $n$에서 $H(G\,\overline{n}) \to_\beta \overline{0}$이므로 $\emptyset$이 아니라 $h$를 λ-정의합니다.
:::

:::counterexample[인수를 먼저 시험해 보는 것으로는 모자란 경우]
버려지는 것을 막으려고 $\lambda x.Gx\,\mathsf{I}(H(Gx))$로 고쳐 볼 수 있습니다. $G\,\overline{n} =_\beta \overline{m}$이면 $\overline{m}\,\mathsf{I}\,X =_\beta X$이므로 정의되는 곳에서는 맞습니다. 정의되지 않는 곳에서는 $G$에 달렸습니다. $G' = \lambda xyz.z\boldsymbol{\Omega}$로 두면 $G'\,\overline{n} \to_\beta \lambda yz.z\boldsymbol{\Omega}$이고, 이 항은 [[beta-normal-form|베타 정규형]]의 (4)와 (5)에 의해 정규형이 없으므로 $G'$도 $\emptyset$을 λ-정의합니다. 그런데 $H = \lambda x.\overline{0}$이면
$$
\begin{aligned}
G'\,\overline{n}\,\mathsf{I}(H(G'\,\overline{n})) &\twoheadrightarrow_\beta H(G'\,\overline{n})\boldsymbol{\Omega} \\
&\twoheadrightarrow_\beta \overline{0}\,\boldsymbol{\Omega} \to_\beta \mathsf{I}
\end{aligned}
$$
로 정규형이 나옵니다.
:::

## 확인 질문

:::check[$\lambda x.x$는 몇 자리 부분함수를 λ-정의하는가?]
$k = 1$이면 $\operatorname{Proj}^1_1$을 λ-정의합니다. $k = 0$이면 $\mathsf{I}$ 자신이 정규형인데 처치 숫자가 아니므로 $0$자리 부분함수를 하나도 λ-정의하지 않습니다. $k = 2$이면 $\mathsf{I}\,\overline{0}\,\overline{1} \to_\beta \overline{0}\,\overline{1} \to_\beta \mathsf{I}$라서 $2$자리 부분함수도 λ-정의하지 않습니다.
:::

:::check[$0$자리 부분함수는 모두 λ-정의 가능한가?]
그렇습니다. $0$자리 부분함수는 값이 $m$ 하나인 것이거나 $\emptyset$입니다. 앞의 것은 $\overline{m}$이, 뒤의 것은 $\boldsymbol{\Omega}$가 λ-정의합니다.
:::

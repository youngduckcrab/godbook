---
title: 베타 축약과 베타 동치의 계산 가능성
title_en: Computability of Beta Reduction and Enumerability of Beta Equality
aliases: [베타 동치의 계산 가능 열거, 가장 왼쪽 축약의 부호 함수, 베타 정규형을 갖는 항의 열거, beta equality is computably enumerable, one-step reduction is primitive recursive, normal form function]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D25"]
level: undergrad
summary: 람다 항의 부호 위에서 베타 정규형인지 가리는 일, 베타 축약의 한 걸음인지 가리는 일, 가장 왼쪽 축약의 한 걸음을 가는 일은 모두 원시 재귀이다. 그래서 베타 동치인 쌍과 정규형을 갖는 항은 계산 가능하게 열거된다.
requires: [lambda-term, codes-of-lambda-terms, confluence-of-a-relation, beta-reduction, beta-normal-form, leftmost-reduction-theorem, primitive-recursive-relation, primitive-recursive-function-examples, pairing-on-nonnegative-integers, code-of-finite-sequence, course-of-values-recursion, unbounded-minimization, partial-functions-of-several-variables, partial-recursive-function, decidable-set-and-relation, computably-enumerable-set, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "λ-definable Functions are Computable 절, content/lambda-calculus/introduction/lambda-computable.tex:27–38; λ-definable Functions are Recursive 절, content/lambda-calculus/lambda-definability/lambda-definable-recursive.tex:21–44"
    checked: original
    note: "출처는 한 걸음의 축약과 축약의 열을 원시 재귀 관계로 적을 수 있다는 것(첫째 절), 정규형의 괴델 수를 주는 부분 재귀 함수가 있다는 것(둘째 절)을 개요로 적는다. 이 항목은 가장 왼쪽 축약을 원시 재귀 함수로 적어 둘을 증명하고, 베타 동치는 항의 부호의 열을 증인으로 하여 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]의 부호 $\#M$과 원시 재귀 집합은 [[codes-of-lambda-terms|람다 항의 부호]]의 것이고, $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_\ell$은 [[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 것이다. 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것, 거듭 적용 $\operatorname{It}_f$는 [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 것, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. $M$, $N$, $P$는 항이고 $n$은 수이다. 다음이 성립한다.

1. (정규형인지) 베타 정규형 전체의 집합의 부호의 집합은 원시 재귀 집합이다.
2. (한 걸음인지) $M \to_\beta N$인 $\langle \#M, \#N \rangle$ 전체는 원시 재귀인 $2$자리 관계이다.
3. (가장 왼쪽 축약의 한 걸음) 다음을 만족하는 $1$자리 원시 재귀 함수 $\operatorname{lstep}$이 있다. $M \to_\ell P$이면 $\operatorname{lstep}(\#M) = \#P$이고, $M$이 베타 정규형이면 $\operatorname{lstep}(\#M) = \#M$이다.
4. (정규형 찾기) (3)의 $\operatorname{lstep}$에 대하여, $M$이 베타 정규형을 갖는 것은 정확히 $\operatorname{It}_{\operatorname{lstep}}(\#M, n)$이 베타 정규형의 부호인 $n$이 있을 때이고, 그런 모든 $n$에서 그 값은 $M$의 베타 정규형의 부호이다. $M$이 베타 정규형을 갖는 $\langle \#M \rangle$ 전체에서 정의되고 거기서 값이 $M$의 베타 정규형의 부호인 $1$자리 부분함수는 부분 재귀 함수이다.
5. (열거) 다음 집합은 계산 가능 열거 집합이다. (iv)에서 $N$은 고정한 항이다.
   - (i) $\{\operatorname{pair}(\#M, \#N) : M \twoheadrightarrow_\beta N\}$
   - (ii) $\{\operatorname{pair}(\#M, \#N) : M =_\beta N\}$
   - (iii) $\{\#M : M\text{이 베타 정규형을 갖는다}\}$
   - (iv) $\{\#M : M =_\beta N\}$
:::

:::english
The code $\#M$ of a lambda term and primitive recursive sets are as in "codes of lambda terms"; $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction", beta normal forms as in "beta normal form", and $\to_\ell$ as in "leftmost reduction theorem". Primitive recursive relations are as in "primitive recursive relation", iteration $\operatorname{It}_f$ as in "examples of primitive recursive functions", $\operatorname{pair}$ as in "pairing on nonnegative integers", partial recursive functions as in "partial recursive function", and computably enumerable sets as in "computably enumerable set". $M$, $N$, $P$ are terms and $n$ is a number. The following hold.

1. (Being a normal form) The set of codes of beta normal forms is a primitive recursive set.
2. (Being one step) The set of all $\langle \#M, \#N \rangle$ with $M \to_\beta N$ is a primitive recursive $2$-place relation.
3. (One step of leftmost reduction) There is a $1$-place primitive recursive function $\operatorname{lstep}$ such that $\operatorname{lstep}(\#M) = \#P$ if $M \to_\ell P$, and $\operatorname{lstep}(\#M) = \#M$ if $M$ is a beta normal form.
4. (Finding the normal form) For the function $\operatorname{lstep}$ of (3), $M$ has a beta normal form exactly when there is an $n$ such that $\operatorname{It}_{\operatorname{lstep}}(\#M, n)$ is the code of a beta normal form, and for every such $n$ this value is the code of the beta normal form of $M$. The $1$-place partial function that is defined at exactly those $\langle \#M \rangle$ for which $M$ has a beta normal form, with the code of the beta normal form of $M$ as its value, is partial recursive.
5. (Enumeration) The following sets are computably enumerable. In (iv), $N$ is a fixed term.
   - (i) $\{\operatorname{pair}(\#M, \#N) : M \twoheadrightarrow_\beta N\}$
   - (ii) $\{\operatorname{pair}(\#M, \#N) : M =_\beta N\}$
   - (iii) $\{\#M : M\text{ has a beta normal form}\}$
   - (iv) $\{\#M : M =_\beta N\}$
:::

## 직관

축약은 정해진 규칙대로 기호를 바꾸는 일입니다. 어디를 줄일지만 정하면 다음 항은 기계가 만들 수 있습니다. 가장 왼쪽 축약은 줄일 곳을 하나로 정해 주는 규칙이므로, "다음 항의 부호"가 지금 항의 부호의 함수 $\operatorname{lstep}$이 됩니다. 이 함수를 되풀이하면 한 항의 계산 과정 전체를 따라갈 수 있습니다.

정규형이 있으면 가장 왼쪽 축약은 반드시 거기에 닿습니다. 그래서 정규형을 찾는 방법은 있습니다. $\operatorname{lstep}$을 되풀이하며 정규형이 나올 때까지 기다리면 됩니다. 문제는 정규형이 없을 때입니다. 이때는 기다림이 끝나지 않고, 아직 안 나온 것인지 영영 안 나올 것인지 이 방법으로는 알 수 없습니다. "있으면 언젠가 안다"는 것이 계산 가능 열거의 뜻입니다.

베타 동치도 그렇습니다. 두 항이 베타 동치라는 증거는 한 항에서 다른 항까지 한 걸음씩, 앞으로도 뒤로도 가며 이어진 항들의 열입니다. 증거를 받으면 옳은지 검사하는 일은 (2)로 됩니다. 증거가 없다는 것을 확인하는 일은 이 정리가 주지 않습니다.

## 증명

:::idea
부호 위에서 성분의 답으로 전체의 답을 정합니다. 필요한 경우 나누기는 베타 정규형의 (1), 베타 축약의 (1), 가장 왼쪽 축약 정리의 (1)이 그대로 줍니다.
:::

:::hint
(2)는 두 부호 $a$, $b$의 짝 $\operatorname{pair}(a, b)$에 대한 재귀로 합니다. 한 성분에서 한 걸음 가는 경우 두 부호가 모두 작아집니다.
:::

:::hint
(5)의 증인은 유한열의 부호 하나입니다. 열의 이웃한 두 항이 한 걸음인지는 위치에 대한 유계 한정으로 말합니다.
:::

:::proof
람다 항의 부호의 진술을 "부호의 (3)", [[course-of-values-recursion|값의 경로 재귀]]의 진술을 "경로의 (4)"처럼 인용한다. $\operatorname{ap}$, $\operatorname{la}$, $\operatorname{put}$은 람다 항의 부호의 것이다. 수 $a$의 종류 $\operatorname{left}(a)$가 $1$이면 $a = \operatorname{ap}(a_1, a_2)$, $2$이면 $a = \operatorname{la}(a')$으로 쓴다. 성분 $a_1$, $a_2$, $a'$은 $a$에서 원시 재귀 함수로 읽히고 짝짓기의 (1)과 (3)에 의해 $a$보다 작다. 항 $M$이 추상화인 것은 정확히 $\#M$의 종류가 $2$일 때이다. 재귀에서 더 작은 수에서의 답은 경로의 (1)의 (ii)와 [[code-of-finite-sequence|유한열의 부호]]의 (4)로 읽고, 경우 나누기는 원시 재귀 관계의 (1)–(3), (5)로 한다.

**(1)** $R(a)$인 것을 정확히 종류가 $0$이거나 $3$일 때, 종류가 $2$이고 $R(a')$일 때, 또는 종류가 $1$이고 $R(a_1)$, $R(a_2)$이며 $a_1$의 종류가 $2$가 아닐 때로 정한다. 경로의 (4)에 의해 $R$은 원시 재귀 관계이다. $M$에 대한 귀납과 베타 정규형의 (1)에 의해 $R(\#M)$인 것은 정확히 $M$이 베타 정규형일 때이다. 부호의 집합은 $R$과 $\#\Lambda$의 교집합이고, $\#\Lambda$는 부호의 (2)에 의해 원시 재귀 집합이다.

**(2)** $y = \operatorname{pair}(a, b)$에 대하여 $S(y)$인 것을 정확히 $a, b \in \#\Lambda$이고 다음 가운데 적어도 하나가 성립할 때로 정한다.
- $a$와 $b$의 종류가 $2$이고 $S(\operatorname{pair}(a', b'))$이다.
- $a$와 $b$의 종류가 $1$이고 $a_2 = b_2$, $S(\operatorname{pair}(a_1, b_1))$이다.
- $a$와 $b$의 종류가 $1$이고 $a_1 = b_1$, $S(\operatorname{pair}(a_2, b_2))$이다.
- $a$의 종류가 $1$이고 $a_1$의 종류가 $2$이며 $b = \operatorname{put}(\operatorname{right}(a_1), a_2)$이다.

부르는 수는 두 성분이 모두 작아지므로 짝짓기의 (3)의 (ii)에 의해 $y$보다 작고, 경로의 (4)에 의해 $S$는 원시 재귀 관계이다. $M$에 대한 귀납, 베타 축약의 (1), 부호의 (1)과 (3)에 의해 $S(\operatorname{pair}(\#M, \#N))$인 것은 정확히 $M \to_\beta N$일 때이다. 넷째 경우에서 $M = (\lambda L)Q$이면 $\operatorname{put}(\#L, \#Q) = \#(L[Q])$이다.

**(3)** 경로의 (2)로 $\operatorname{lstep}$을 정한다. $R$은 (1)의 관계이다.
- $a$의 종류가 $2$이면 $\operatorname{la}(\operatorname{lstep}(a'))$이다.
- $a$의 종류가 $1$이고 $a_1$의 종류가 $2$이면 $\operatorname{put}(\operatorname{right}(a_1), a_2)$이다.
- $a$의 종류가 $1$이고 $a_1$의 종류가 $2$가 아니며 $R(a_1)$이 아니면 $\operatorname{ap}(\operatorname{lstep}(a_1), a_2)$이다.
- $a$의 종류가 $1$이고 $a_1$의 종류가 $2$가 아니며 $R(a_1)$이면 $\operatorname{ap}(a_1, \operatorname{lstep}(a_2))$이다.
- 나머지에서는 $a$이다.

$M$에 대한 귀납으로 두 성질을 보인다. 원자 항은 베타 정규형이고 값이 $\#M$이다. $\lambda M$과 $MN$에서 $\to_\ell$의 걸음이 있으면 가장 왼쪽 축약 정리의 (1)의 경우와 위의 경우가 하나씩 맞고, 성분에서의 걸음에는 귀납 가정을 쓴다. $\lambda M$이 베타 정규형이면 $M$도 그러하므로 값은 $\operatorname{la}(\#M)$이다. $MN$이 베타 정규형이면 $M$은 추상화가 아닌 베타 정규형이고 $N$도 베타 정규형이므로 넷째 경우에서 값은 $\operatorname{ap}(\#M, \#N)$이다.

**(4)** $M_0 = M$으로 두고, $M_n$이 베타 정규형이면 $M_{n+1} = M_n$, 아니면 $M_{n+1}$을 $M_n \to_\ell P$인 하나뿐인 $P$로 둔다(가장 왼쪽 축약 정리의 (2)). (3)과 [[mathematical-induction|귀납법]]에 의해 $\operatorname{It}_{\operatorname{lstep}}(\#M, n) = \#M_n$이고, $M \twoheadrightarrow_\ell M_n$이므로 $M \twoheadrightarrow_\beta M_n$이다. $M_n$이 베타 정규형이면 그것이 $M$의 베타 정규형이다. 정규형이 하나뿐인 것은 가장 왼쪽 축약 정리의 (4)에 의해서이다. 거꾸로 $M$이 베타 정규형 $N$을 가지면 같은 (4)에 의해 $M \to_\ell^n N$인 $n$이 있고, 갈 길이 하나이므로 $M_n = N$이다.

$2$자리 관계 $E(a, n)$을 "$a \in \#\Lambda$이고 $R(\operatorname{It}_{\operatorname{lstep}}(a, n))$"으로 두면 원시 재귀 관계이다. $a \in \#\Lambda$이면 $\operatorname{It}_{\operatorname{lstep}}(a, n)$도 항의 부호이므로 $E(\#M, n)$은 그것이 베타 정규형의 부호라는 뜻이다. 부분 재귀 함수의 (6)에 의해 [[unbounded-minimization|최소화]] $\mu n\, [E(a, n)]$을 값으로 하는 부분함수 $\nu$는 부분 재귀 함수이고, $\operatorname{Comp}_1(\operatorname{It}_{\operatorname{lstep}}, \operatorname{Proj}^1_1, \nu)$가 구하는 부분함수이다. 그 정의역은 [[partial-functions-of-several-variables|부분함수의 합성]]의 정의에 의해 $\nu$의 정의역이다.

**(5)** 원시 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이므로, 원시 재귀인 $2$자리 관계 $T(x, m)$으로 집합을 $\{x : \exists m\, T(x, m)\}$으로 쓰면 된다. (iii)에서는 $T = E$로 둔다.

(i) $T(x, m)$을 "$\operatorname{lh}(m) \ge 1$이고 $(m)_1 = \operatorname{left}(x) \in \#\Lambda$이고 $(m)_{\operatorname{lh}(m)} = \operatorname{right}(x)$이며, $1 \le i \le \operatorname{lh}(m)$인 모든 $i$에서 $i = \operatorname{lh}(m)$이거나 $S(\operatorname{pair}((m)_i, (m)_{i+1}))$"로 둔다. 유한열의 부호의 (4)와 (5)에 의해 원시 재귀 관계이다. $M \to_\beta^n N$이면 지나는 항들의 부호 $n + 1$개의 열의 부호가 $\operatorname{pair}(\#M, \#N)$의 증인이다. 거꾸로 $T(x, m)$이면 $(m)_1$이 항의 부호이고 $S$는 항의 부호 사이에서만 성립하므로, 성분은 모두 항의 부호이고 $x$는 (i)의 원소이다.

(ii) $S(\operatorname{pair}((m)_i, (m)_{i+1}))$을 "$S(\operatorname{pair}((m)_i, (m)_{i+1}))$이거나 $S(\operatorname{pair}((m)_{i+1}, (m)_i))$"로 바꾼다. $=_\beta$는 [[confluence-of-a-relation|합류하는 관계]]의 $\leftrightarrow^*$이므로 같은 논증이다.

(iv) (ii)의 관계를 $T$라 하고 $T(\operatorname{pair}(x, \#N), m)$을 쓴다. 원시 재귀 관계의 (3)에 의해 원시 재귀인 $2$자리 관계이다.
:::

## 예시와 반례

:::example[부호로 가는 한 걸음]
$\mathsf{I}\mathsf{I}$의 부호는 $221 = \operatorname{ap}(3, 3)$입니다. $a_1 = 3 = \operatorname{la}(0)$의 종류가 $2$이므로 $\operatorname{lstep}(221) = \operatorname{put}(0, 3)$이고, $v_0[\mathsf{I}] = \mathsf{I}$이므로 값은 $3$입니다. $\mathsf{I}$는 베타 정규형이므로 $\operatorname{lstep}(3) = 3$입니다.
:::

:::example[베타 동치의 증인]
$\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$와 $\mathsf{I}\mathsf{I}$는 모두 $\mathsf{I}$로 가므로 베타 동치입니다. 증인은 항의 열 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$, $(\lambda\mathsf{I})\boldsymbol{\Omega}$, $\mathsf{I}$, $\mathsf{I}\mathsf{I}$의 부호의 열입니다. 앞의 두 걸음은 앞으로, 마지막 걸음은 거꾸로 갑니다.
:::

:::counterexample[걸음의 수를 미리 묶을 수 없는 까닭의 한 예]
(4)에서 필요한 $n$이 항의 길이 이하일 것이라고 기대할 수는 없습니다. $\overline{3}\,\overline{3}\,\mathsf{I}\,v_0$의 길이는 $9 + 9 + 2 + 1 + 3 = 24$입니다. 이 항의 정규형은 $v_0$이고, $\overline{3}\,\overline{3}$이 $\mathsf{I}$를 $27$번 적용하는 일이 되어 가장 왼쪽 축약은 $55$걸음 만에 $v_0$에 닿습니다. 이것은 (5)의 (iii)이 결정가능하지 않다는 증명은 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{lstep}(a) = a$이면 $a$는 베타 정규형의 부호인가?]
항의 부호라도 꼭 그렇지는 않습니다. $\boldsymbol{\Omega} \to_\ell \boldsymbol{\Omega}$이므로 $\operatorname{lstep}(\#\boldsymbol{\Omega}) = \#\boldsymbol{\Omega}$인데 $\boldsymbol{\Omega}$는 베타 정규형이 아닙니다. 그래서 (4)에서는 값이 멈추었는지가 아니라 정규형의 부호인지를 봅니다.
:::

:::check[(5)의 (ii)의 열거로 "베타 동치가 아닌 쌍"도 열거할 수 있는가?]
이 정리만으로는 알 수 없습니다. 증인이 있는 쌍은 언젠가 나오지만, 나오지 않은 쌍이 앞으로도 나오지 않을지는 열거가 말해 주지 않습니다. 두 항이 모두 정규형을 갖는다는 것을 아는 경우에는 (4)로 정규형을 구해 비교하면 됩니다.
:::

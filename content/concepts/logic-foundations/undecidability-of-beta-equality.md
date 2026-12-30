---
title: 베타 동치의 결정 불가능성
title_en: Undecidability of Beta Equality
aliases: [베타 동치는 결정가능하지 않다, 정규형의 유무의 결정 불가능성, 람다 계산의 결정 불가능성, undecidability of the lambda calculus, undecidability of having a normal form, no recursive bound on reduction length]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D35", "03D10"]
level: undergrad
summary: 두 람다 항이 베타 동치인지, 항이 베타 정규형을 갖는지는 결정가능하지 않다. 베타 동치가 아닌 쌍과 정규형이 없는 항은 계산 가능하게 열거할 수도 없다. 그래서 베타 동치에서 바뀌지 않는 재귀 함수는 상수이고, 정규형까지의 걸음 수에는 계산 가능한 상한이 없다.
requires: [lambda-term, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, church-rosser-theorem, beta-normal-form, leftmost-reduction-theorem, booleans-and-pairs-as-lambda-terms, codes-of-lambda-terms, beta-equality-is-ce, scott-curry-theorem, primitive-recursive-relation, primitive-recursive-function-examples, basic-primitive-recursive-functions, pairing-on-nonnegative-integers, partial-functions-of-several-variables, partial-recursive-function, decidable-set-and-relation, computably-enumerable-set, decidable-iff-set-and-complement-ce, mathematical-induction]
proof: full
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/CombinatoryLogic/Evaluation.lean:281, rice; Cslib/Languages/CombinatoryLogic/Evaluation.lean:312, rice'"
    checked: original
    note: "(6)은 출처의 이 정리를 람다 항으로 옮긴 스콧–커리 정리의 (5)를 쓴다. 출처는 조합항에서 참과 거짓으로 답하는 항에 대해 진술한다."
  - ref: open-logic-project-text
    loc: "Rice's Theorem 절, content/computability/computability-theory/rice-theorem.tex:111–124; λ-definable Functions are Computable 절, content/lambda-calculus/introduction/lambda-computable.tex:12–38"
    checked: original
    note: "출처의 첫째 자리는 부분 계산 가능 함수의 지표의 집합 넷이 결정가능하지 않다는 따름정리이다. 이 항목의 (1)과 (3)은 람다 항의 부호에 대해 같은 방법으로 얻는 따름이다. 둘째 자리는 처치 숫자로 끝나는 축약을 찾는 계산을 설명하는 곳이고, (7)의 계산은 축약을 따라가며 정규형을 기다린다는 점에서 이와 닮았다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 계산 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]과 그 집합 $\Lambda$, 순수한 항의 집합 $\Lambda_0$은 람다 항 항목의 것이고, 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_\ell^n$은 [[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 것, $\mathsf{T}$, $\mathsf{F}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 것이다. 부호 $\#M$은 [[codes-of-lambda-terms|람다 항의 부호]]의 것이고, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것, 재귀 함수와 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. $M$, $N$은 항이고 $n$은 수이다.

$\Lambda'$은 다음 네 집합 가운데 하나이다. $\Lambda$, $\Lambda_0$, 닫힌 항 전체의 집합, 닫힌 순수한 항 전체의 집합. 다음이 성립한다.

1. (정해진 항과 베타 동치인지) $N \in \Lambda'$을 고정한다. $M =_\beta N$인 $M \in \Lambda'$의 부호 $\#M$ 전체는 계산 가능 열거 집합이지만 결정가능 집합이 아니다. $M =_\beta N$이 아닌 $M \in \Lambda'$의 부호 전체는 계산 가능 열거 집합이 아니다.
2. (두 항이 베타 동치인지) $M =_\beta N$인 $M, N \in \Lambda'$의 $\operatorname{pair}(\#M, \#N)$ 전체는 계산 가능 열거 집합이지만 결정가능 집합이 아니다. $M =_\beta N$이 아닌 $M, N \in \Lambda'$의 $\operatorname{pair}(\#M, \#N)$ 전체는 계산 가능 열거 집합이 아니다.
3. (정규형을 갖는지) 베타 정규형을 갖는 $M \in \Lambda'$의 부호 전체는 계산 가능 열거 집합이지만 결정가능 집합이 아니다. 베타 정규형을 갖지 않는 $M \in \Lambda'$의 부호 전체는 계산 가능 열거 집합이 아니다.
4. (계산 가능한 불변량은 상수이다) $f$가 $1$자리 재귀 함수이고, $M =_\beta N$인 모든 $M, N \in \Lambda'$에서 $f(\#M) = f(\#N)$이라 하자. 그러면 모든 $M, N \in \Lambda'$에서 $f(\#M) = f(\#N)$이다.
5. (걸음의 수의 상한) 다음을 만족하는 $1$자리 재귀 함수 $b$는 없다. $M \in \Lambda'$이고 $N$이 베타 정규형이며 $M \to_\ell^n N$이면 $n \le b(\#M)$이다.
6. (답하는 항) 다음을 만족하는 $E \in \Lambda'$은 없다. $M, N \in \Lambda'$일 때 $M =_\beta N$이면 $EMN =_\beta \mathsf{T}$이고 아니면 $EMN =_\beta \mathsf{F}$이다. 또 다음을 만족하는 $H \in \Lambda'$은 없다. $M \in \Lambda'$일 때 $M$이 베타 정규형을 가지면 $HM =_\beta \mathsf{T}$이고 아니면 $HM =_\beta \mathsf{F}$이다.
7. (둘 다 정규형을 가질 때) 다음과 같은 $2$자리 부분 재귀 함수 $\operatorname{eq}$가 있다. $\operatorname{eq}$는 베타 정규형을 갖는 두 항 $M$, $N$의 $\langle \#M, \#N \rangle$ 전체에서 정의되고, 거기서 값은 $M =_\beta N$이면 $1$이고 아니면 $0$이다.
:::

:::english
Lambda terms, their set $\Lambda$ and the set $\Lambda_0$ of pure terms are as in "lambda term"; closed terms are as in "free variables of a lambda term"; $=_\beta$ is as in "beta reduction"; beta normal forms are as in "beta normal form"; $\to_\ell^n$ is as in "leftmost reduction theorem"; $\mathsf{T}$, $\mathsf{F}$ are as in "Booleans and pairs as lambda terms". The code $\#M$ is as in "codes of lambda terms", $\operatorname{pair}$ as in "pairing on nonnegative integers", recursive and partial recursive functions as in "partial recursive function", decidable sets as in "decidable sets and relations", and computably enumerable sets as in "computably enumerable set". $M$, $N$ are terms and $n$ is a number.

$\Lambda'$ is one of the following four sets: $\Lambda$, $\Lambda_0$, the set of all closed terms, the set of all closed pure terms. The following hold.

1. (Being beta equivalent to a given term) Fix $N \in \Lambda'$. The set of codes $\#M$ of the $M \in \Lambda'$ with $M =_\beta N$ is computably enumerable but not decidable. The set of codes of the $M \in \Lambda'$ for which $M =_\beta N$ fails is not computably enumerable.
2. (Beta equality of two terms) The set of all $\operatorname{pair}(\#M, \#N)$ with $M, N \in \Lambda'$ and $M =_\beta N$ is computably enumerable but not decidable. The set of all $\operatorname{pair}(\#M, \#N)$ with $M, N \in \Lambda'$ for which $M =_\beta N$ fails is not computably enumerable.
3. (Having a normal form) The set of codes of the $M \in \Lambda'$ that have a beta normal form is computably enumerable but not decidable. The set of codes of the $M \in \Lambda'$ that have no beta normal form is not computably enumerable.
4. (Computable invariants are constant) Let $f$ be a $1$-place recursive function with $f(\#M) = f(\#N)$ for all $M, N \in \Lambda'$ with $M =_\beta N$. Then $f(\#M) = f(\#N)$ for all $M, N \in \Lambda'$.
5. (Bounds on the number of steps) There is no $1$-place recursive function $b$ with the following property: if $M \in \Lambda'$, $N$ is a beta normal form and $M \to_\ell^n N$, then $n \le b(\#M)$.
6. (Terms that answer) There is no $E \in \Lambda'$ with the following property: for $M, N \in \Lambda'$, $EMN =_\beta \mathsf{T}$ if $M =_\beta N$, and $EMN =_\beta \mathsf{F}$ otherwise. There is also no $H \in \Lambda'$ with the following property: for $M \in \Lambda'$, $HM =_\beta \mathsf{T}$ if $M$ has a beta normal form, and $HM =_\beta \mathsf{F}$ otherwise.
7. (When both have normal forms) There is a $2$-place partial recursive function $\operatorname{eq}$ that is defined exactly at the $\langle \#M, \#N \rangle$ for which both terms $M$, $N$ have a beta normal form, and whose value there is $1$ if $M =_\beta N$ and $0$ otherwise.
:::

## 직관

두 항이 베타 동치라면 그 증거가 있습니다. 축약을 앞뒤로 이은 유한한 열입니다. 그러니 열을 차례로 만들어 보면 언젠가 찾습니다. 정규형이 있다는 것도 끝까지 줄여 보면 드러납니다. 이것이 계산 가능 열거 집합이라는 말입니다. 문제는 아닐 때입니다. 줄여도 줄여도 끝나지 않는 항 앞에서 "조금 더 기다리면 끝난다"와 "영영 끝나지 않는다"를 가를 방법이 있어야 하는데, 그런 방법이 모든 항에 통하도록 있을 수는 없다는 것이 이 정리입니다.

기다릴 시간을 미리 정해 놓으면 될 것 같지만 (5)가 그 길을 막습니다. 항의 부호를 보고 "이만큼 줄여도 안 끝나면 영영 안 끝난다"는 수를 계산해 주는 함수가 있다면 그만큼만 기다려 보고 답할 수 있을 것입니다. 상한 $b$로 아무리 빨리 커지는 재귀 함수를 들고 와도 그보다 오래 걸려 정규형에 이르는 항이 있습니다.

(4)는 다른 길을 막습니다. 베타 동치인 항에서는 늘 같은 값을 주는 양을 찾아 계산하고, 두 항의 값이 다르면 베타 동치가 아니라고 답하는 방법입니다. 모든 항에서 계산되는 그런 양은 상수뿐이라 아무 두 항도 가르지 못합니다.

그래도 항마다 따져 보는 일까지 막힌 것은 아닙니다. 두 항이 모두 정규형을 갖는다는 것을 알면 (7)처럼 정규형을 구해 견주면 됩니다. 처치–로서 정리로 $\mathsf{K}$와 $\mathsf{I}$가 다르다는 것을 보인 것도 그런 경우입니다. 이 정리가 말하는 것은 모든 항에 통하는 하나의 계산이 없다는 것입니다.

## 증명

:::idea
(1), (3), (4)는 스콧–커리 정리의 (4)를 알맞은 집합에 쓴 것입니다. 열거할 수 없다는 쪽은 "집합과 여집합이 모두 계산 가능 열거이면 결정가능하다"에서 나옵니다. (5)는 상한이 있으면 정규형의 유무를 결정할 수 있다는 것이고, (6)은 스콧–커리 정리의 (5)입니다.
:::

:::hint
(1)에서 $\Lambda'$에는 $N$과 베타 동치가 아닌 항이 있어야 합니다. $\mathsf{K}$와 $\mathsf{I}$ 둘 다 $N$과 베타 동치일 수 있나요?
:::

:::hint
(4)에서 $f(\#A) \ne f(\#B)$라면 $f(\#M) = f(\#A)$인 $M$ 전체는 어떤 집합인가요?
:::

:::proof
람다 항의 부호의 진술을 "부호의 (2)", [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 진술을 "계산의 (5)", [[scott-curry-theorem|스콧–커리 정리]]의 진술을 "스콧–커리의 (4)", 재귀 관계와 결정가능 집합의 진술을 "결정의 (3)", 계산 가능 열거 집합의 진술을 "열거의 (2)", 베타 정규형의 진술을 "정규형의 (4)"처럼 인용한다. 원시 재귀 관계는 결정의 (1)에 의해 재귀 관계이고, 수의 집합과 $1$자리 관계는 결정의 (7)로 바꾸어 읽는다.

**준비.** 부호의 (2)에 의해 $\#\Lambda'$은 결정가능 집합이다. $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 (8)에 의해, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 (10)에 의해 닫힌 순수한 항이므로 셋 다 $\Lambda'$의 원소이다. 다음을 되풀이해 쓴다.

(가) $D \subseteq U \subseteq \mathbb{Z}_{\ge 0}$이고 $U$가 결정가능 집합, $D$가 계산 가능 열거 집합이지만 결정가능 집합은 아니라고 하자. 그러면 $U - D$는 계산 가능 열거 집합이 아니다. $U - D$가 계산 가능 열거 집합이라 하자.
$$
\begin{aligned}
&\mathbb{Z}_{\ge 0} - D \\
&\quad = (\mathbb{Z}_{\ge 0} - U) \cup (U - D)
\end{aligned}
$$
이고, 결정의 (7)과 열거의 (1)에 의해 $\mathbb{Z}_{\ge 0} - U$는 계산 가능 열거 집합이므로, 열거의 (2)에 의해 $\mathbb{Z}_{\ge 0} - D$도 계산 가능 열거 집합이다. 그러면 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $D$가 결정가능 집합이 되어 모순이다.

**(1)** $\mathcal{A} = \{M \in \Lambda' : M =_\beta N\}$으로 둔다. 부호의 (1)에 의해 $\#\mathcal{A}$는 계산의 (5)의 (iv)의 집합과 $\#\Lambda'$의 교집합이므로, 열거의 (1)과 (2)에 의해 계산 가능 열거 집합이다. $=_\beta$는 동치관계이므로 $\mathcal{A}$는 $\Lambda'$ 안에서 베타 동치에 닫혀 있고 $N \in \mathcal{A}$이다. [[church-rosser-theorem|처치–로서 정리]]의 (3)에 의해 $\mathsf{K}$와 $\mathsf{I}$는 베타 동치가 아니므로 둘 가운데 적어도 하나는 $\mathcal{A}$의 원소가 아니고, $\mathcal{A} \ne \Lambda'$이다. 스콧–커리의 (4)에 의해 $\#\mathcal{A}$는 결정가능 집합이 아니다. 둘째 문장의 집합은 부호의 (1)에 의해 $\#\Lambda' - \#\mathcal{A}$이므로 (가)에서 나온다.

**(2)** $\operatorname{left}(a) \in \#\Lambda'$이고 $\operatorname{right}(a) \in \#\Lambda'$인 수 $a$ 전체를 $U$라 하자. 짝짓기의 (4)와 결정의 (2), (3)에 의해 $U$는 결정가능 집합이고, 짝짓기의 (2)에 의해 $U = \{\operatorname{pair}(\#M, \#N) : M, N \in \Lambda'\}$이다. 첫 문장의 집합 $D$는 부호의 (1)과 짝짓기의 (2)에 의해 $U$와 계산의 (5)의 (ii)의 집합의 교집합이므로 계산 가능 열거 집합이다. $D$가 결정가능 집합이라 하자. $a$에서 값이 $\operatorname{pair}(a, \#\mathsf{I})$인 함수는 짝짓기의 (4)와 [[basic-primitive-recursive-functions|상수함수]]의 원시 재귀성에 의해 재귀 함수이므로, 결정의 (3)에 의해 $\operatorname{pair}(a, \#\mathsf{I}) \in D$인 $a$ 전체도 결정가능 집합이다. 그런데 이것은 $M =_\beta \mathsf{I}$인 $M \in \Lambda'$의 부호 전체이므로 $N = \mathsf{I}$로 둔 (1)에 모순이다. 둘째 문장의 집합은 $U - D$이므로 (가)에서 나온다.

**(3)** 베타 정규형을 갖는 $M \in \Lambda'$ 전체를 $\mathcal{A}$라 하자. $\#\mathcal{A}$는 계산의 (5)의 (iii)의 집합과 $\#\Lambda'$의 교집합이므로 계산 가능 열거 집합이다. 정규형의 (4)에 의해 $\mathcal{A}$는 $\Lambda'$ 안에서 베타 동치에 닫혀 있다. $\mathsf{I} = \lambda v_0$은 정규형의 (1)에 의해 베타 정규형이므로 $\mathcal{A}$의 원소이고, $\boldsymbol{\Omega}$는 정규형의 (5)에 의해 $\mathcal{A}$의 원소가 아니다. 스콧–커리의 (4)에 의해 $\#\mathcal{A}$는 결정가능 집합이 아니고, 둘째 문장은 (가)에서 나온다.

**(4)** $f(\#A) \ne f(\#B)$인 $A, B \in \Lambda'$이 있다고 하자. $c = f(\#A)$로 두고 $f(\#M) = c$인 $M \in \Lambda'$ 전체를 $\mathcal{A}$라 하자. 가정에 의해 $\mathcal{A}$는 $\Lambda'$ 안에서 베타 동치에 닫혀 있고, $A \in \mathcal{A}$, $B \notin \mathcal{A}$이다. 그런데 $\#\mathcal{A}$는 $\#\Lambda'$과 $\{a : f(a) = c\}$의 교집합이고, 뒤의 집합은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)과 결정의 (3)에 의해 결정가능 집합이므로 $\#\mathcal{A}$도 결정가능 집합이다. 스콧–커리의 (4)에 모순이다.

**(5)** 그런 $b$가 있다고 하자. $\operatorname{lstep}$은 계산의 (3)의 원시 재귀 함수이고 $\operatorname{It}$는 [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4)의 거듭 적용이다. 다음 두 조건을 만족하는 수 $a$ 전체를 $D$라 하자.
- $a \in \#\Lambda'$이다.
- $\operatorname{It}_{\operatorname{lstep}}(a, b(a))$가 베타 정규형의 부호이다.

$a$에서 값이 $\operatorname{It}_{\operatorname{lstep}}(a, b(a))$인 함수는 부분 재귀 함수의 (4)와 (5)에 의해 재귀 함수이므로, 계산의 (1)과 결정의 (2), (3)에 의해 $D$는 결정가능 집합이다. $D$가 (3)의 첫 문장의 집합과 같다는 것을 보이면 모순이다.

$M \in \Lambda'$이라 하자. $\#M \in D$이면 계산의 (4)에 의해 $M$은 베타 정규형을 갖는다. 거꾸로 $M$이 베타 정규형 $N$을 가지면 가장 왼쪽 축약 정리의 (4)에 의해 $M \to_\ell^n N$인 $n$이 있고, 가정에 의해 $n \le b(\#M)$이다. 계산의 (3)과 [[mathematical-induction|귀납법]]에 의해 $\operatorname{It}_{\operatorname{lstep}}(\#M, n) = \#N$이고, $\operatorname{lstep}(\#N) = \#N$이므로 $m \ge n$인 모든 $m$에서도 $\operatorname{It}_{\operatorname{lstep}}(\#M, m) = \#N$이다. $m = b(\#M)$으로 두면 $\#M \in D$이다.

**(6)** 그런 $E$가 있다고 하고 $P = E\mathsf{I}$로 둔다. $\Lambda'$은 적용에 닫혀 있으므로(람다 항의 (6), 람다 항의 자유 변수의 (4)) $P \in \Lambda'$이다. 모든 $M \in \Lambda'$에서 $PM$은 $\mathsf{T}$나 $\mathsf{F}$와 베타 동치이다. 그런데 $P\mathsf{I} =_\beta \mathsf{T}$이고, $\mathsf{K}$와 $\mathsf{I}$는 베타 동치가 아니므로 $P\mathsf{K} =_\beta \mathsf{F}$이다. $\mathsf{T}$와 $\mathsf{F}$는 베타 동치가 아니므로(참·거짓과 짝의 (1)) 스콧–커리의 (5)에 모순이다. $H$가 있다고 하면 $H\mathsf{I} =_\beta \mathsf{T}$이고 $H\boldsymbol{\Omega} =_\beta \mathsf{F}$이므로 $P = H$로 두어 같은 모순을 얻는다.

**(7)** 계산의 (4)에 의해, 베타 정규형을 갖는 항의 부호 전체에서 정의되고 거기서 값이 그 베타 정규형의 부호인 $1$자리 부분 재귀 함수 $\nu$가 있다. $a = b$이면 $1$, 아니면 $0$을 값으로 하는 $2$자리 함수 $g$는 원시 재귀 관계의 (1)에 의해 원시 재귀 함수이다. $\langle a, b \rangle$에서 값이 $g(\nu(a), \nu(b))$인 부분함수
$$
\begin{aligned}
\operatorname{eq} = \operatorname{Comp}_2(g,\ &\operatorname{Comp}_2(\nu, \operatorname{Proj}^2_1), \\
&\operatorname{Comp}_2(\nu, \operatorname{Proj}^2_2))
\end{aligned}
$$
는 부분 재귀 함수의 (1)과 (4)에 의해 부분 재귀 함수이다. [[partial-functions-of-several-variables|부분함수의 합성]]의 정의와 $g$가 전역이라는 것에 의해 $\operatorname{eq}$는 정확히 $\nu$가 $\langle a \rangle$와 $\langle b \rangle$에서 모두 정의되는 $\langle a, b \rangle$에서 정의된다. $a = \#M$, $b = \#N$이고 $M$, $N$의 베타 정규형이 $M'$, $N'$이면, 부호의 (1)에 의해 값이 $1$인 것은 정확히 $M' = N'$일 때이다. $M =_\beta M'$이고 $N =_\beta N'$이므로 처치–로서 정리의 (2)에 의해 이것은 정확히 $M =_\beta N$일 때이다.
:::

## 예시와 반례

:::example[정규형을 견주어 가리기]
$\mathsf{S}\mathsf{K}\mathsf{K}$는 가장 왼쪽 축약 네 걸음에 $\mathsf{I}$로 가고, $\mathsf{S}\mathsf{K}$는 세 걸음에 $\lambda\lambda v_0 = \mathsf{F}$로 갑니다. 그래서 $\operatorname{eq}$의 값은 $\mathsf{S}\mathsf{K}\mathsf{K}$와 $\mathsf{I}$의 부호에서 $1$이고 $\mathsf{S}\mathsf{K}$와 $\mathsf{I}$의 부호에서 $0$입니다. 한편 $\boldsymbol{\Omega}$와 $\boldsymbol{\Omega}$의 부호에서는 $\operatorname{eq}$가 정의되지 않습니다. 같은 항이니 물론 베타 동치이지만, $\operatorname{eq}$는 정규형을 기다리다가 끝나지 않습니다.
:::

:::example[부호의 지수만큼 기다려 보기]
(5)에 $b(a) = 2^a$를 넣어 봅시다. 이것은 재귀 함수이므로, 가장 왼쪽 축약으로 정규형에 이르기까지 $2^{\#M}$걸음보다 많이 걸리는 닫힌 순수한 항 $M$이 있습니다. $\mathsf{I}\mathsf{I}$만 해도 부호가 $221$이니 이 상한은 아주 넉넉해 보이지만, 그래도 모자란 항이 있습니다.
:::

:::counterexample[상수가 아닌 불변량]
(4)에서 $f$가 재귀 함수라는 가정을 뺄 수 없습니다. $a$가 베타 정규형을 갖는 항의 부호이면 $1$, 아니면 $0$을 값으로 하는 함수 $f$는 [[beta-normal-form|베타 정규형]]의 (4)에 의해 베타 동치인 두 항에서 같은 값을 갖습니다. 그러나 $f(\#\mathsf{I}) = 1$이고 $f(\#\boldsymbol{\Omega}) = 0$입니다. (4)에 의해 이 $f$는 재귀 함수가 아닙니다. (3)이 말하는 것과 같은 사실입니다.
:::

:::counterexample[베타 정규형끼리의 베타 동치]
(2)에서 $\Lambda'$을 아무 항의 집합으로나 바꿀 수는 없습니다. $M$과 $N$이 둘 다 베타 정규형이면 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M =_\beta N$인 것은 정확히 $M = N$일 때입니다. 그러므로 베타 정규형 $M$, $N$ 가운데 $M =_\beta N$인 것의 $\operatorname{pair}(\#M, \#N)$ 전체는, 왼쪽 성분과 오른쪽 성분이 같고 그것이 베타 정규형의 부호인 수 전체입니다. [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (1), [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4), [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)–(3)에 의해 이것은 결정가능 집합입니다.
:::

## 확인 질문

:::check[닫힌 항이면 $1$, 아니면 $0$인 함수는 재귀 함수이고 상수가 아닌데 (4)와 어긋나지 않는가?]
어긋나지 않습니다. $a$가 닫힌 항의 부호이면 $1$, 아니면 $0$을 값으로 하는 함수는 [[codes-of-lambda-terms|람다 항의 부호]]의 (2)에 의해 재귀 함수입니다. 그러나 $\mathsf{K}\mathsf{I}v_0 =_\beta \mathsf{I}$인데 $\mathsf{K}\mathsf{I}v_0$은 닫힌 항이 아니고 $\mathsf{I}$는 닫힌 항이므로, $\Lambda' = \Lambda$일 때 이 함수는 (4)의 가정을 만족하지 않습니다. $\Lambda'$이 닫힌 항 전체이면 가정을 만족하지만, 그때는 $\Lambda'$의 모든 항에서 값이 $1$입니다.
:::

:::check[베타 정규형을 갖거나 $\boldsymbol{\Omega}$와 베타 동치인 닫힌 순수한 항 전체의 부호의 집합은 결정가능한가?]
아닙니다. (1)과 (3)에 의해 계산 가능 열거 집합 둘의 합집합이므로 계산 가능 열거 집합이기는 합니다. 이 항들의 집합은 베타 동치에 닫혀 있고 $\mathsf{I}$를 품습니다. $\lambda\boldsymbol{\Omega}$는 품지 않습니다. $\lambda\boldsymbol{\Omega}$는 [[beta-normal-form|베타 정규형]]의 (4)와 (5)에 의해 정규형을 갖지 않습니다. $\boldsymbol{\Omega}$에서 갈 수 있는 항은 $\boldsymbol{\Omega}$뿐이고 $\lambda\boldsymbol{\Omega}$에서 갈 수 있는 항은 추상화이므로, [[church-rosser-theorem|처치–로서 정리]]의 (1)에 의해 두 항은 베타 동치도 아닙니다. [[scott-curry-theorem|스콧–커리 정리]]의 (4)에 의해 결정가능 집합이 아닙니다.
:::

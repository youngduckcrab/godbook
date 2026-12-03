---
title: 수열의 생성함수
title_en: Generating Function of a Sequence
aliases: [생성함수, 보통 생성함수, 수열의 합성곱, generating function, ordinary generating function, convolution of sequences]
kind: definition
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R 의 0부터 번호가 붙은 수열의 생성함수를 그 수열을 계수로 갖는 형식적 멱급수로 정의하고, 수열의 합과 상수배, 합성곱, 번호 옮기기, 이웃한 항의 차, 부분합이 각각 생성함수의 합과 상수배, 곱, X 의 거듭제곱 곱하기, 1 − X 곱하기, (1 − X)⁻¹ 곱하기에 대응한다는 것을 정리한다. 생성함수는 값을 대입하는 함수가 아니다.
requires: [function, mathematical-induction, formal-power-series, invertible-formal-power-series, two-term-recurrence, ring, ring-basic-properties, ring-examples, power-in-a-group, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, prime-number, well-ordering-principle, even-and-odd]
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 절 머리 글, source/sec_addtops-genfun.ptx:5–109; 'Building Generating Functions' 소절, 111–278 가운데 162–251 과 '1,2,3,…' 묶음 글 263–269; 'Differencing' 소절, 280–459 가운데 298–327 과 Example 6.1.2 (329–375); 'Multiplication and Partial Sums' 소절, 461–546; 6.1 Exercises 의 2번, source/exercises/addtops-genfun.ptx:49–83, 12번, 223–260"
    checked: original
    note: "출처는 생성급수(generating series)가 수열을 계수로 '보여 주는' 멱급수이고, 그 멱급수를 간단히 나타내는 함수(예: e^x)를 생성함수(generating function)라 부른다(5–109, 특히 98–108). 이 사이트는 수렴을 묻지 않으려고 형식적 멱급수 자체를 생성함수라 부르므로, 출처의 'function'과 달리 이 항목의 생성함수는 값을 대입하는 함수가 아니다. 출처는 상수배와 항별 합(185–212), x 를 곱해 한 칸 옮기기(222–240), 1 − x 를 곱해 이웃한 항의 차를 얻기('Differencing' 소절 298–327), 두 생성함수의 곱의 계수(468–482), 1/(1 − x) 를 곱해 부분합을 얻고 1 − x 를 곱해 차로 되돌아오기(514–545)를 예로 보인다. 이 항목의 (2)–(6)은 그 계산들을 계수에 관한 명제로 적고 형식적 멱급수환의 계산으로 증명한 것이다. '합성곱'(convolution)이라는 이름은 출처 6.1 에 나오지 않는다(검색어 convolution, convolv — 원본 전체에서 0건). 예시 '모든 항이 n + 1 인 수열'은 출처 263–269 의 '1,2,3,…' 묶음 글과 같은 대상이고(출처는 1/(1 − x) 의 미분으로 얻는다), 514–531 이 같은 대상을 1, 1, 1, … 과의 곱으로 다루는 것과 같은 발상이다. 예시 '번호가 곧 값인 수열'은 출처 Example 6.1.2 풀이(363–372)의 2x/(1 − x)² 와 6.1 Exercises 12번의 셋째 물음(3x/(1 − x)²)과 같은 대상의 상수배이다. 확인 질문 '$(1 - X)A = 1 + X$인 $\\mathbb{Z}$의 수열 $a$는 무엇인가?'는 6.1 Exercises 2번처럼 생성함수에서 수열을 읽는 물음이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3 Generating Functions, 장 머리 글과 Definition 3.0.1, p.53"
    checked: original
    note: "출처 Definition 3.0.1 은 f(x) = Σ_{i=0}^∞ a_i x^i 일 때 f(x) 를 수열 a_0, a_1, a_2, … 의 생성함수라 한다. 출처의 f(x) 는 실변수 함수이고 이 등식은 멱급수의 합으로 읽힌다. 이 항목은 같은 등식을 형식적 멱급수의 정의로 바꾸었다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(Levin 원본 전체의 convolution 검색, 경계 경우 k = 1, c = 0, n = 0). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 가환환이라 하자. 형식적 멱급수환 $R[[X]]$, 계수 $\operatorname{coef}_n$, 기호 $\sum_{n \ge 0} a_n X^n$, $\mathbb{Z}_{\ge 0}$과 읽는 약속은 [[formal-power-series|형식적 멱급수환]]의 것이고, 역원 $(1 - X)^{-1}$은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 것이다. 합의 기호 $\sum_{k=m}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 거듭제곱 $X^j$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**수열.** [[function|함수]] $a : \mathbb{Z}_{\ge 0} \to R$를 **0부터 번호가 붙은 $R$의 수열**, 줄여 **$R$의 수열**이라 하고, $n$에서의 값을 $a_n$으로 쓴다. $R$이 체이면 이것은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 (3)의 $R$의 수열과 같은 대상이다.

**생성함수.** $R$의 수열 $a$의 **생성함수**(generating function)는 $0$ 이상인 모든 정수 $n$에서 $n$차 계수가 $a_n$인 형식적 멱급수 $\sum_{n \ge 0} a_n X^n$이다(형식적 멱급수환의 (5)의 (i)). 형식적 멱급수는 함수 $\mathbb{Z}_{\ge 0} \to R$이므로, 함수로서 $a$의 생성함수는 $a$ 자신이다. 이 이름은 수열을 환 $R[[X]]$의 원소로 보고 그 환의 합과 곱으로 다룬다는 뜻으로 쓰며, 생성함수는 $X$ 자리에 $R$의 원소를 대입해 값을 얻는 함수가 아니다.

**합성곱.** $R$의 두 수열 $a$, $b$에 대하여 $n$에서의 값이 $\sum_{k=0}^{n} a_k b_{n-k}$인 $R$의 수열을 $a$와 $b$의 **합성곱**(convolution)이라 한다.

다음이 성립한다. 아래에서 $a$, $b$는 $R$의 수열이고 $A$, $B$는 차례로 그 생성함수이며, $\lambda, \mu \in R$이고 $n$, $j$는 $0$ 이상인 정수이다.

1. (계수와 같음) $\operatorname{coef}_n(A) = a_n$이다. 두 수열 $a$, $b$가 같은 것은 정확히 $A = B$일 때이다. $R[[X]]$의 모든 원소 $f$는 $n$에서의 값이 $\operatorname{coef}_n(f)$인 $R$의 수열의 생성함수이다.
2. (합과 상수배) $\lambda A + \mu B$는 $n$에서의 값이 $\lambda a_n + \mu b_n$인 수열의 생성함수이고, $A - B$는 $n$에서의 값이 $a_n - b_n$인 수열의 생성함수이다.
3. (곱과 합성곱) $AB$는 $a$와 $b$의 합성곱의 생성함수이다.
4. (번호 옮기기) $X^j A$는 $n < j$에서의 값이 $0$이고 $n \ge j$에서의 값이 $a_{n-j}$인 수열의 생성함수이다. 특히 $XA$는 $0, a_0, a_1, \dots$의 생성함수이다. 거꾸로 $n$에서의 값이 $a_{n+1}$인 수열의 생성함수를 $D$라 하면 $A = a_0 + XD$이다.
5. (이웃한 항의 차) $(1 - X)A$는 $0$에서의 값이 $a_0$이고 $n \ge 1$에서의 값이 $a_n - a_{n-1}$인 수열의 생성함수이다.
6. (부분합) $(1 - X)^{-1} A$는 $n$에서의 값이 $\sum_{k=0}^{n} a_k$인 수열의 생성함수이다. 거꾸로 $s_n = \sum_{k=0}^{n} a_k$인 수열 $s$의 생성함수를 $S$라 하면 $A = (1 - X)S$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The ring of formal power series $R[[X]]$, the coefficients $\operatorname{coef}_n$, the symbol $\sum_{n \ge 0} a_n X^n$, $\mathbb{Z}_{\ge 0}$ and the reading convention are as in the entry on the ring of formal power series, and the inverse $(1 - X)^{-1}$ is as in the entry on invertible formal power series. The summation symbol $\sum_{k=m}^{n}$ is as in the entry on finite sums in a ring, and the powers $X^j$ are as in the entry on finite products and powers in a commutative ring.

**Sequences.** A function $a : \mathbb{Z}_{\ge 0} \to R$ is called a **sequence in $R$ indexed from $0$**, or briefly a **sequence in $R$**, and its value at $n$ is written $a_n$. If $R$ is a field, this is the same object as a sequence in $R$ in (3) of the entry on recurrences determined by two terms.

**Generating function.** The **generating function** of a sequence $a$ in $R$ is the formal power series $\sum_{n \ge 0} a_n X^n$ whose coefficient of degree $n$ is $a_n$ for every integer $n \ge 0$ ((5)(i) of the entry on the ring of formal power series). Since a formal power series is a function $\mathbb{Z}_{\ge 0} \to R$, as a function the generating function of $a$ is $a$ itself. The name is used to mean that the sequence is regarded as an element of the ring $R[[X]]$ and handled with the sum and product of that ring; a generating function is not a function into which an element of $R$ is substituted for $X$ to obtain a value.

**Convolution.** For two sequences $a$, $b$ in $R$, the sequence in $R$ whose value at $n$ is $\sum_{k=0}^{n} a_k b_{n-k}$ is called the **convolution** of $a$ and $b$.

The following hold. Below, $a$, $b$ are sequences in $R$ and $A$, $B$ are their generating functions, respectively; $\lambda, \mu \in R$, and $n$, $j$ are integers at least $0$.

1. (Coefficients and equality) $\operatorname{coef}_n(A) = a_n$. Two sequences $a$, $b$ are equal exactly when $A = B$. Every element $f$ of $R[[X]]$ is the generating function of the sequence in $R$ whose value at $n$ is $\operatorname{coef}_n(f)$.
2. (Sums and scalar multiples) $\lambda A + \mu B$ is the generating function of the sequence whose value at $n$ is $\lambda a_n + \mu b_n$, and $A - B$ is the generating function of the sequence whose value at $n$ is $a_n - b_n$.
3. (Products and convolution) $AB$ is the generating function of the convolution of $a$ and $b$.
4. (Shifting indices) $X^j A$ is the generating function of the sequence whose value is $0$ at $n < j$ and $a_{n-j}$ at $n \ge j$. In particular $XA$ is the generating function of $0, a_0, a_1, \dots$. Conversely, if $D$ is the generating function of the sequence whose value at $n$ is $a_{n+1}$, then $A = a_0 + XD$.
5. (Differences of neighbouring terms) $(1 - X)A$ is the generating function of the sequence whose value at $0$ is $a_0$ and whose value at $n \ge 1$ is $a_n - a_{n-1}$.
6. (Partial sums) $(1 - X)^{-1} A$ is the generating function of the sequence whose value at $n$ is $\sum_{k=0}^{n} a_k$. Conversely, if $S$ is the generating function of the sequence $s$ with $s_n = \sum_{k=0}^{n} a_k$, then $A = (1 - X)S$.
:::

## 직관

수열을 다루는 계산(두 수열을 항별로 더하기, 번호를 한 칸 미루기, 앞 항과의 차를 구하기, 처음부터 더해 가기)은 모두 "수열을 받아 수열을 내놓는" 조작입니다. 생성함수는 수열 하나를 환 $R[[X]]$의 원소 하나로 보아, 이런 조작을 그 환의 덧셈과 곱셈으로 바꾸어 줍니다. 그러면 조작을 거꾸로 하는 일도 방정식을 푸는 일이 됩니다. 예를 들어 부분합을 구하는 조작이 $(1 - X)^{-1}$을 곱하는 것이므로, 부분합에서 원래 수열로 돌아가는 조작은 $1 - X$를 곱하는 것입니다.

비유하자면 생성함수는 객차마다 번호가 붙은 끝없는 기차입니다. $n$번 객차의 승객이 $a_n$이고, $X$를 곱하는 것은 모든 승객이 한 칸씩 뒤 객차로 옮기고 $0$번 객차가 비는 것입니다((4)). 번호가 $n$인 객차가 수열의 번호 $n$에, 한 칸 뒤로 옮기는 것이 $n$에서의 값을 $n + 1$에서의 값으로 삼는 것에 해당합니다.

이름에 "함수"가 들어 있지만, 출처들이 실수 $x$의 함수로 다루던 것을 이 사이트는 형식적 멱급수로 다룹니다. 그래서 수렴을 따질 일이 없습니다. 또 아래 반례에서 보듯, 환에 따라서는 원소를 대입한 값만으로 서로 다른 생성함수를 구별하지 못합니다.

## 증명

:::idea
생성함수는 수열 자신이므로, 각 번호는 형식적 멱급수환의 합·곱의 정의와 그 항목의 (2), (4)에 계수를 하나씩 대입한 것이다.
:::

:::hint
(6)은 $(1 - X)^{-1}$의 모든 계수가 $1$이라는 것과 곱의 계수 식에서 나온다.
:::

:::proof
**쓰는 사실.** "급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "역원의 (n)"은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "기본 성질의 (n)"은 [[ring-basic-properties|환의 기본 성질]]의 (n)이다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.

**(1).** 급수의 (5)의 (i)에 의해 $\operatorname{coef}_n(A) = a_n$이다. 함수의 같음에 의해 $a = b$인 것은 정확히 $0$ 이상인 모든 $n$에서 $a_n = b_n$일 때, 곧 모든 $n$에서 $\operatorname{coef}_n(A) = \operatorname{coef}_n(B)$일 때이고, 급수의 진술(두 형식적 멱급수가 같은 것은 정확히 모든 계수가 같을 때)에 의해 이것은 $A = B$와 같다. $f \in R[[X]]$이면 $f$는 함수 $\mathbb{Z}_{\ge 0} \to R$, 곧 $R$의 수열이고 $n$에서의 값이 $\operatorname{coef}_n(f)$이다. 그 생성함수 $g$는 모든 $n$에서 $\operatorname{coef}_n(g) = \operatorname{coef}_n(f)$이므로 $g = f$이다.

**(2).** 급수의 (2)와 (4)에 의해 $\operatorname{coef}_n(\lambda A + \mu B) = \operatorname{coef}_n(\lambda A) + \operatorname{coef}_n(\mu B) = \lambda a_n + \mu b_n$이고, 급수의 (2)에 의해 $\operatorname{coef}_n(A - B) = a_n - b_n$이다. (1)에 의해 진술이 성립한다.

**(3).** 급수의 곱의 정의에 의해 $\operatorname{coef}_n(AB) = \sum_{k=0}^{n} a_k b_{n-k}$이고, 이것은 합성곱의 $n$에서의 값이다.

**(4).** 첫 문장은 급수의 (4)이고, $j = 1$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $X^1 = X$이다. 둘째 문장: $D$의 계수는 $\operatorname{coef}_m(D) = a_{m+1}$이다. 읽는 약속에 의해 $a_0$은 상수항이 $a_0$이고 나머지 계수가 $0$인 급수이다(급수의 (4)를 $f = 1$에 쓰고 급수의 (1)의 단위원의 계수를 쓴다). 급수의 (2)와 (4)에 의해 $\operatorname{coef}_0(a_0 + XD) = a_0 + 0 = a_0$이고, $n \ge 1$이면 $\operatorname{coef}_n(a_0 + XD) = 0 + \operatorname{coef}_{n-1}(D) = a_{(n-1)+1} = a_n$이다((Z7)). 따라서 급수의 진술에 의해 $A = a_0 + XD$이다.

**(5).** 분배법칙과 기본 성질의 (4)에 의해 $(1 - X)A = 1A - XA = A - XA$이다([[ring|환]]의 단위원). 급수의 (2)와 (4)에 의해 그 $0$차 계수는 $a_0 - 0 = a_0$이고, $n \ge 1$이면 $n$차 계수는 $a_n - a_{n-1}$이다.

**(6).** 역원의 (3)의 (ii)에 의해 $(1 - X)^{-1}$은 모든 계수가 $1$인 급수이다. 급수의 (1)에 의해 $R[[X]]$는 가환이므로 $(1 - X)^{-1}A = A(1 - X)^{-1}$이고, 곱의 정의와 합의 (3)에 의해
$$
\begin{aligned}
\operatorname{coef}_n\bigl(A(1 - X)^{-1}\bigr) &= \sum_{k=0}^{n} a_k \cdot 1 \\
&= \sum_{k=0}^{n} a_k
\end{aligned}
$$
이다. 거꾸로 $s_n = \sum_{k=0}^{n} a_k$이면 방금 보인 것과 (1)에 의해 $S = (1 - X)^{-1}A$이므로, $(1 - X)S = (1 - X)(1 - X)^{-1}A = A$이다.
:::

## 예시와 반례

:::example[모든 항이 n + 1 인 수열]
$\mathbb{Z}$의 수열 $u_n = 1$(모든 $n$)의 생성함수는 역원의 (3)의 (ii)에 의해 $(1 - X)^{-1}$입니다. $u$의 부분합은 $\sum_{k=0}^{n} 1 = (n + 1) \cdot 1 = n + 1$이므로([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv), 덧셈군 $(\mathbb{Z}, +)$의 정수배는 정수의 곱이다 — [[power-in-a-group|군의 거듭제곱]]의 (6)) (6)에 의해 $n$에서의 값이 $n + 1$인 수열의 생성함수는
$$
\begin{aligned}
&(1 - X)^{-1}(1 - X)^{-1} \\
&\quad = \bigl((1 - X)^{-1}\bigr)^2
\end{aligned}
$$
입니다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i), (ii)). 같은 항목의 (8)에 의해 이것을 $(1 - X)^{-2}$로도 씁니다. 곧 $1, 2, 3, 4, \dots$의 생성함수이고, 미분을 쓰지 않고 부분합만으로 얻었습니다.
:::

:::example[번호가 곧 값인 수열]
$\mathbb{Z}$의 수열 $a_n = n$을 생각합시다. $n$에서의 값이 $a_{n+1} = n + 1$인 수열의 생성함수는 예시 '모든 항이 n + 1 인 수열'에 의해 $(1 - X)^{-2}$이고 $a_0 = 0$이므로, (4)에 의해
$$
\begin{aligned}
\sum_{n \ge 0} n X^n &= 0 + X(1 - X)^{-2} \\
&= X(1 - X)^{-2}
\end{aligned}
$$
입니다. 처음 몇 계수는 (4)에 의해 $0, 1, 2, 3, \dots$로 맞습니다.
:::

:::counterexample[대입한 값이 모두 0 인 생성함수]
$\mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]], [[ring-examples|환의 예]]의 (3))의 수열 $0, 1, 1, 0, 0, \dots$($n \ge 3$에서 $0$)의 생성함수는 다항식 $f = X + X^2$입니다([[formal-power-series|형식적 멱급수환]]의 (3)의 (i), [[polynomial-ring|다항식환]]의 (5)의 (i)). [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $f([0]) = [0]$이고 $f([1]) = [1] + [1] = [2] = [0]$이므로, $\mathbb{Z}_2$의 두 원소를 모두 대입해도 영급수와 같은 값 $[0]$이 나옵니다. 그러나 $\operatorname{coef}_1(f) = [1] \ne [0]$이므로 $f$는 영급수가 아니고, (1)에 의해 이 수열은 영수열이 아닙니다. 생성함수를 대입한 값으로 비교하면 서로 다른 수열을 구별하지 못할 수 있습니다.
:::

## 확인 질문

:::check[$XA = A$인 $R$의 수열 $a$는 무엇인가?]
(4)에 의해 $XA$의 $0$차 계수는 $0$이고 $n \ge 1$에서 $n$차 계수는 $a_{n-1}$이므로, (1)에 의해 $XA = A$인 것은 정확히 $a_0 = 0$이고 $n \ge 1$에서 $a_n = a_{n-1}$일 때입니다. 이때 [[mathematical-induction|수학적 귀납법]]으로 모든 $n$에서 $a_n = 0$이므로, $a$는 모든 값이 $0$인 수열뿐입니다.
:::

:::check[$(1 - X)A = 1 + X$인 $\mathbb{Z}$의 수열 $a$는 무엇인가?]
양변에 $(1 - X)^{-1}$을 곱하면 $A = (1 - X)^{-1}(1 + X)$입니다. $1 + X$는 처음 두 값이 $1$, $1$이고 나머지 값이 $0$인 수열의 생성함수이므로, (6)과 (1)에 의해 $a$는 이 수열의 부분합입니다. 따라서 $a_0 = 1$이고, $n \ge 1$에서 $a_n = 1 + 1 = 2$입니다([[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 처음 두 항과 나머지로 쪼개고, 나머지는 모든 항이 $0$인 합). 곧 $1, 2, 2, 2, \dots$입니다.
:::

---
title: 유한체의 거듭제곱의 합
title_en: Power Sums over a Finite Field
aliases: [유한체 위의 합, 유한체에서 다항식의 값의 합, power sum, sum of polynomial values over a finite field]
kind: lemma
field: combinatorics
msc: ["11T06", "12E20"]
level: undergrad
summary: 원소가 q 개인 유한체에서 모든 원소의 k 제곱을 더하면, k 가 q − 1 의 배수인 자연수일 때 −1 이고 아니면 0 임을 증명한다. 여러 변수 다항식의 값을 모든 점에서 더하면, 전체 차수가 변수의 수와 q − 1 의 곱보다 작을 때 0 이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, number-of-functions, mathematical-induction, divisibility, prime-power-divisors, power-in-a-group, order-of-an-element, cyclic-subgroup, ring, field, characteristic-of-a-ring, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials]
proof: full
sources:
  - ref: mathlib4-chevalley-warning
    loc: "sum_pow_of_ne_zero, Finite/Basic.lean:311; sum_pow_units, Finite/Basic.lean:290; sum_pow_lt_card_sub_one, Finite/Basic.lean:318; sum_univ_id_eq_ite, Finite/Basic.lean:325; MvPolynomial.sum_eval_eq_zero, ChevalleyWarning.lean:55"
    checked: original
    note: "sum_pow_of_ne_zero 가 (1)에서 k 가 0 이 아닌 경우이고, sum_univ_id_eq_ite 는 k = 1 인 경우로 모든 원소의 합이 q = 2 이면 1 이고 아니면 0 이라는 것이며, 마지막 정리가 (3)의 뒤의 문장이다. 출처는 곱셈군에서 체로 가는 준동형의 값의 합으로 (1)을 얻고, 이 항목은 생성원을 곱하는 전단사로 얻는다. 마지막 정리의 증명은 단항식마다 지수가 q − 1 보다 작은 변수를 하나 골라 그 변수부터 더한다. 이 항목은 단항식의 합을 변수마다의 합의 곱으로 쓰므로 (2)의 정확한 값과 (3)의 등식까지 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 유한체([[order-of-a-finite-field|유한체의 원소 개수]]의 뜻)이고 $q = |F|$라 하자. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 특히 $0^0 = 1$이다. 합 $\sum_{x \in X}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 $F$의 덧셈군에서 쓴 것이다. $n$이 자연수일 때 $F^n$, $x^\alpha$, $f(x)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 전체 차수 $\operatorname{tdeg}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. 모든 성분이 $q - 1$인 지수 벡터를 $(q - 1, \dots, q - 1)$로 쓴다.

1. (한 변수) $k$가 $0$ 이상인 정수라 하자. $k \ge 1$이고 $q - 1 \mid k$이면
   $$
   \sum_{x \in F} x^k = -1
   $$
   이고, 그렇지 않으면 이 합은 $0$이다.
2. (단항식) $n$이 자연수이고 $\alpha \in \mathbb{Z}_{\ge 0}^{n}$이라 하자. 모든 $i \in \{1, \dots, n\}$에서 $\alpha_i \ge 1$이고 $q - 1 \mid \alpha_i$이면
   $$
   \sum_{x \in F^n} x^\alpha = (-1)^n
   $$
   이고, 그렇지 않으면 이 합은 $0$이다.
3. (다항식) $n$이 자연수이고 $f \in F[X_1, \dots, X_n]$이 $0$이거나 $\operatorname{tdeg} f \le n(q - 1)$이면
   $$
   \begin{aligned}
   &\sum_{x \in F^n} f(x) \\
   &\quad = (-1)^n \operatorname{coef}_{(q-1, \dots, q-1)}(f)
   \end{aligned}
   $$
   이다. 특히 $f$가 $0$이거나 $\operatorname{tdeg} f < n(q - 1)$이면 이 합은 $0$이다.
:::

:::english
Let $F$ be a finite field and let $q = |F|$. Powers are those of a commutative ring; in particular $0^0 = 1$. Sums $\sum_{x \in X}$ over a finite set are taken in the additive group of $F$. For a positive integer $n$, $F^n$, $x^\alpha$ and $f(x)$ are those of substitution in several variables, and $\operatorname{tdeg}$ is the total degree. We write $(q - 1, \dots, q - 1)$ for the exponent vector all of whose components are $q - 1$.

1. (One variable) Let $k$ be a nonnegative integer. If $k \ge 1$ and $q - 1 \mid k$, then
   $$
   \sum_{x \in F} x^k = -1,
   $$
   and otherwise this sum is $0$.
2. (Monomials) Let $n$ be a positive integer and let $\alpha \in \mathbb{Z}_{\ge 0}^{n}$. If $\alpha_i \ge 1$ and $q - 1 \mid \alpha_i$ for all $i \in \{1, \dots, n\}$, then
   $$
   \sum_{x \in F^n} x^\alpha = (-1)^n,
   $$
   and otherwise this sum is $0$.
3. (Polynomials) Let $n$ be a positive integer. If $f \in F[X_1, \dots, X_n]$ is $0$ or $\operatorname{tdeg} f \le n(q - 1)$, then
   $$
   \begin{aligned}
   &\sum_{x \in F^n} f(x) \\
   &\quad = (-1)^n \operatorname{coef}_{(q-1, \dots, q-1)}(f).
   \end{aligned}
   $$
   In particular, if $f$ is $0$ or $\operatorname{tdeg} f < n(q - 1)$, then this sum is $0$.
:::

## 직관

시계의 문자판에서 숫자 열두 개를 똑같은 힘으로 바깥으로 당기면 가운데는 움직이지 않습니다. 문자판을 한 칸 돌려도 전체 모양이 그대로이므로, 힘의 합은 돌려도 변하지 않는 것, 곧 $0$일 수밖에 없습니다. 유한체에서는 $0$이 아닌 원소 $g$를 곱하는 것이 이 돌리기의 노릇을 합니다. $x$가 모든 원소를 지나면 $gx$도 모든 원소를 지나므로 합 $\sum x^k$는 $g^k$를 곱해도 그대로입니다. $g^k \ne 1$이면 합은 $0$입니다.

돌려도 아무것도 움직이지 않는 경우가 예외입니다. $q - 1$이 $k$를 나누면 $0$이 아닌 모든 $x$에서 $x^k = 1$이므로, 합은 $1$을 $q - 1$번 더한 것이고 $F$에서 $-1$입니다.

여러 변수의 단항식은 변수마다 따로 더해 곱하면 됩니다. 변수 하나에서라도 합이 $0$이면 전체가 $0$입니다. 그래서 전체 차수가 $n(q - 1)$보다 작은 다항식은 모든 점에서의 값의 합이 $0$이 됩니다. 이 사실은 어떤 점의 개수를 $F$ 안에서 세는 데에 쓰입니다.

## 증명

:::idea
(1)은 곱셈군의 생성원을 곱하는 전단사로 합을 다시 더해 얻는다. (2)는 단항식의 합을 변수마다의 합의 곱으로 쓴다. (3)은 단항식마다 (2)를 쓰고, 차수의 조건으로 남는 단항식이 하나뿐임을 본다.
:::

:::hint
$q$는 $F$의 표수의 거듭제곱입니다. $1$을 $q$번 더하면 무엇이 될까요?
:::

:::hint
모든 $\alpha_i \ge q - 1$이고 $|\alpha| \le n(q - 1)$이면 $\alpha$는 무엇일까요?
:::

:::proof
**쓰는 사실.** "합의 (k)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (k)이다. $p = \operatorname{char} F$라 하면 $p$는 소수이고 $q = p^r$인 $r \ge 1$이 있으므로([[order-of-a-finite-field|유한체의 원소 개수]]의 (1), (3)) $p \mid q$이고, [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $q \cdot 1 = 0$이다. $F$에는 서로 다른 두 원소 $0$, $1$이 있으므로 $q - 1 \ge 1$이다.

**1의 증명.** $S = \sum_{x \in F} x^k$라 하자. $k = 0$이면 모든 항이 $1$이므로 $S = q \cdot 1 = 0$이다(합의 (4)의 (iii)). $k = 0$은 "$k \ge 1$이고 $q - 1 \mid k$"인 경우가 아니므로 진술과 맞는다.

$k \ge 1$이고 $q - 1 \mid k$라 하자. $0^k = 0$이고, $x \ne 0$이면 $x^{q-1} = 1$이므로(유한체의 원소 개수의 (6)) $x^k = 1$이다. $0$이 아닌 원소는 $q - 1$개이므로 $S = (q - 1) \cdot 1 = q \cdot 1 - 1 = -1$이다.

$k \ge 1$이고 $q - 1 \nmid k$라 하자. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $F^{\times}$에 위수가 $q - 1$인 원소 $g$가 있다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $g^k \ne 1$이다. $x$에 $gx$를 대응시키는 함수 $F \to F$는 $g^{-1}$을 곱하는 함수를 역함수로 가지므로 전단사이다. 합의 (3)과 (6)의 (i)에 의해
$$
\begin{aligned}
S &= \sum_{x \in F} (gx)^k \\
&= \sum_{x \in F} g^k x^k = g^k S
\end{aligned}
$$
이므로 $(g^k - 1) S = 0$이다. $g^k - 1 \ne 0$이고 체는 정역이므로 $S = 0$이다.

**2의 증명.** 먼저 모든 자연수 $n$과 $\alpha \in \mathbb{Z}_{\ge 0}^{n}$에서
$$
\begin{aligned}
&\sum_{x \in F^n} x^\alpha \\
&\quad = \Bigl( \sum_{y \in F} y^{\alpha_1} \Bigr) \cdots \Bigl( \sum_{y \in F} y^{\alpha_n} \Bigr)
\end{aligned}
$$
임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 1$이면 길이 $1$인 열을 그 항과 짝짓는 전단사로 합의 (3)을 쓰면 된다. $n$에서 성립한다고 하고 $\alpha \in \mathbb{Z}_{\ge 0}^{n+1}$이라 하자. $\alpha$의 처음 $n$개의 성분으로 된 지수 벡터를 $\alpha'$이라 하자. $(u, y)$에 $u$의 끝에 항 $y$를 덧붙인 열 $x$를 대응시키는 함수 $F^n \times F \to F^{n+1}$은 전단사이고, 이때 $x^\alpha = u^{\alpha'} y^{\alpha_{n+1}}$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (2)). 합의 (3)과 (10)에 의해
$$
\begin{aligned}
&\sum_{x \in F^{n+1}} x^\alpha \\
&\quad = \Bigl( \sum_{u \in F^n} u^{\alpha'} \Bigr) \Bigl( \sum_{y \in F} y^{\alpha_{n+1}} \Bigr)
\end{aligned}
$$
이고, 귀납 가정을 쓰면 $n + 1$에서도 성립한다.

(1)에 의해 오른쪽의 $i$번째 인수는 $\alpha_i \ge 1$이고 $q - 1 \mid \alpha_i$이면 $-1$이고, 아니면 $0$이다. 모든 $i$에서 앞의 경우이면 곱은 $(-1)^n$이고, 하나라도 뒤의 경우이면 $0$이다.

**3의 증명.** $f = 0$이면 양쪽이 $0$이다. $f \ne 0$이라 하자. $f(x)$의 정의에 합의 (9)와 (6)의 (i)을 쓰면
$$
\begin{aligned}
&\sum_{x \in F^n} f(x) \\
&\quad = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f) \sum_{x \in F^n} x^\alpha
\end{aligned}
$$
이다. $\alpha \in \operatorname{supp} f$이고 안쪽의 합이 $0$이 아니라 하자. (2)에 의해 모든 $i$에서 $\alpha_i$는 $q - 1$의 배수인 자연수이므로 $\alpha_i \ge q - 1$이다. 한편 $|\alpha| \le \operatorname{tdeg} f \le n(q - 1)$이므로 모든 $i$에서 $\alpha_i = q - 1$이다. 따라서 $0$이 아닐 수 있는 항은 $\alpha = (q - 1, \dots, q - 1)$인 것뿐이고, 이때 안쪽의 합은 (2)에 의해 $(-1)^n$이다. 이 $\alpha$가 $\operatorname{supp} f$에 속하지 않으면 그 계수가 $0$이므로 어느 경우에나 등식이 성립한다.

$\operatorname{tdeg} f < n(q - 1)$이면 전체 차수가 $n(q - 1)$인 지수 벡터 $(q - 1, \dots, q - 1)$에서의 계수는 $0$이므로 합은 $0$이다.
:::

## 예시와 반례

:::example[법 5 의 거듭제곱의 합]
$\mathbb{Z}_5$에서 $q - 1 = 4$입니다. 정수로 셈하면 $0 + 1 + 2 + 3 + 4 = 10$, $0 + 1 + 4 + 9 + 16 = 30$, $0 + 1 + 8 + 27 + 64 = 100$이고 모두 $5$의 배수입니다. 네제곱의 합은 $0 + 1 + 16 + 81 + 256 = 354$이고 $354 = 5 \cdot 71 - 1$이므로 $\mathbb{Z}_5$에서 $-1$입니다.
:::

:::example[원소가 두 개인 체]
$F = \mathbb{Z}_2$이면 $q - 1 = 1$이므로 $1$ 이상인 모든 $k$가 $q - 1$의 배수입니다. 실제로 $[0]^k + [1]^k = [1] = -[1]$입니다. (3)은 전체 차수가 $n$보다 작은 $n$변수 다항식이 $\mathbb{Z}_2^n$의 점 가운데 짝수 개에서 값 $[1]$을 갖는다는 말이 됩니다.
:::

:::counterexample[차수가 조금 큰 다항식]
$F = \mathbb{Z}_3$, $n = 1$이고 $f = X_1^2$이면 $\operatorname{tdeg} f = 2 = n(q - 1)$입니다. 값의 합은 $[0] + [1] + [4] = [5] = [2]$이고 $0$이 아닙니다. (3)의 뒤의 문장에서 $\operatorname{tdeg} f < n(q - 1)$의 부등호를 $\le$로 바꿀 수 없습니다.
:::

:::counterexample[지수가 0 인 경우]
$0$은 $q - 1$의 배수이지만 $\sum_{x \in F} x^0 = q \cdot 1 = 0$이고 $-1$이 아닙니다. $0^0 = 1$이 더해지기 때문입니다. (1)에서 $k \ge 1$이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[원소가 $4$개인 체에서 모든 원소의 합과 모든 원소의 세제곱의 합은 무엇인가?]
$q - 1 = 3$입니다. $k = 1$은 $3$의 배수가 아니므로 모든 원소의 합은 $0$입니다. $k = 3$은 $3$의 배수이므로 세제곱의 합은 $-1$이고, 표수가 $2$이므로 $-1 = 1$입니다.
:::

:::check[$\mathbb{Z}_3[X_1, X_2]$의 $f = X_1^2X_2^2 + X_1^3 + X_2$의 값을 $\mathbb{Z}_3^2$의 아홉 점에서 모두 더하면 얼마인가?]
전체 차수가 $4 = n(q - 1)$이므로 (3)의 등식을 쓸 수 있습니다. $X_1^2X_2^2$의 계수가 $[1]$이므로 합은 $(-1)^2 \cdot [1] = [1]$입니다. 다른 두 단항식은 합에 이바지하지 않습니다.
:::

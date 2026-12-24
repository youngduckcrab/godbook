---
title: 차수별 인수분해
title_en: Distinct-Degree Factorization
aliases: [서로 다른 차수의 인수로 나누기, 유한체 위의 다항식의 기약 판정, distinct degree factorisation, DDF, irreducibility test over a finite field]
kind: method
field: field-theory
msc: ["12Y05", "11T06", "11Y16"]
level: undergrad
summary: 원소가 q 개인 유한체 위의 제곱 인수가 없는 모닉 다항식 f 에서, X 의 q^d 제곱을 f 로 나눈 나머지를 차례로 구하고 최대공약원을 떼어 내어 f 를 기약 인수의 차수가 같은 것끼리 묶는 절차이다. 앞의 인수를 나누어 두지 않으면 차수가 d 의 약수인 인수가 함께 나온다. 기약인지 가리는 데에도 쓴다.
requires: [squarefree-polynomial-test, product-of-irreducibles-over-finite-field, prime-power-divisors, well-ordering-principle, mathematical-induction, field, ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, irreducible-polynomial, factorization-into-irreducible-polynomials, separable-polynomial, ideal, quotient-ring, power-by-repeated-squaring-in-a-ring, order-of-a-finite-field]
sources:
  - ref: bhargav-dwivedi-saxena-factoring-primer
    loc: "1.1절, 세 단계 가운데 2. Distinct Degree Factorisation (pp.4–5), Fig. 1 (p.5)"
    checked: original
    note: "출처는 f 의 차수가 i 인 기약 인수 전체의 곱을 구하는 식으로 gcd(x^{q^i} − x, f) 를 적고, 이 최대공약원이 gcd(f, (x^{q^i} − x) mod f) 와 같다는 것과 x^{q^i} 을 f 로 나눈 나머지를 x^{q^i} ≡ (x^{q^{i−1}})^q (mod f) 로 차례로 구할 수 있다는 것을 적는다. 뒤의 것이 (가)의 되풀이이다. 앞 차수의 인수를 먼저 나누라는 말은 이 대목에 없다. (마)에 의해 그 식은 차수가 i 의 약수인 인수를 모두 품으며, 예시 '법 $3$의 정수 위의 $X^5 + X^4 + X^2 + 2X$'의 d = 2 가 그런 경우이다. 이 항목은 3단계에서 앞의 인수를 나눈다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "5.5절, Exercise 5.5.5, Exercise 5.5.6 (p.424)"
    checked: original
    note: "Exercise 5.5.5 는 기약 다항식 f 가 x^{p^m} − x 를 나누는 것이 deg f | m 과 같다는 것이고, (마)와 (라)가 이것을 최대공약원으로 쓴 꼴이다. 출처는 체 Z/p 에서 진술한다. Exercise 5.5.6 의 p = 2, m = 3 인 예에는 예시 '법 $2$의 정수 위의 $X^3 + X + 1$의 기약 판정'의 다항식이 기약 인수로 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 $q = |F|$라 하자. $f \in F[X]$가 차수가 $1$ 이상이고 [[squarefree-polynomial-test|제곱 인수가 없는]] 모닉 다항식이라 하자. 모닉 최대공약원 $\gcd$와 모닉 기약 인수 전체의 집합 $\operatorname{Fac}(f)$는 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 것이고, 차수는 [[degree-of-a-polynomial|다항식의 차수]], 몫과 나머지는 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]], 기약은 [[irreducible-polynomial|기약 다항식]]의 것이다. **차수별 인수분해**(distinct-degree factorization)는 다음 절차이다.

1. (입력) $f$를 받는다.
2. (시작) $X$를 $f$로 나눈 나머지를 $y_0$이라 하고, $f_1 = f$, $d = 1$로 둔다.
3. (되풀이) 다음을 차례로 구한다.
   - $y_{d-1}^{\,q}$을 $f$로 나눈 나머지 $y_d$.
   - 최대공약원 $g_d = \gcd(f_d,\ y_d - X)$.
   - $f_d$를 $g_d$로 나눈 몫 $f_{d+1}$.
4. (판정) $f_{d+1} = 1$이면 $g_1, \dots, g_d$를 출력하고 멈춘다. 아니면 $d$를 $d + 1$로 바꾸어 3단계로 간다.

이 절차는 다음 성질을 가진다.

- (가) (나머지) 절차에 나타나는 모든 $d$에서 $f \mid y_d - X^{q^d}$이다.
- (나) (출력) $f_d$는 차수가 $d$ 이상인 $h \in \operatorname{Fac}(f)$ 전체의 곱이고, $g_d$는 차수가 정확히 $d$인 $h \in \operatorname{Fac}(f)$ 전체의 곱이다(그런 $h$가 없으면 $1$). $\operatorname{Fac}(f)$의 원소의 차수 가운데 가장 큰 것을 $D$라 하면 절차는 $d = D$에서 멈추고, $D \le \deg f$이며 $f = g_1 g_2 \cdots g_D$이다.
- (다) (일찍 멈추기) $f_d \ne 1$이고 $2d > \deg f_d$이면 $f_d$는 기약이다. 따라서 이때 $f_d$를 차수가 $\deg f_d$인 기약 인수로 적고 멈추어도 된다.
- (라) (기약 판정) $f$가 기약인 것은 정확히 $2d \le \deg f$인 모든 자연수 $d$에서 $\gcd(f,\ y_d - X) = 1$일 때이다. 여기서 $y_d$는 3단계의 첫 줄을 되풀이해 얻는 나머지이다.
- (마) (앞의 인수를 나누지 않을 때) 모든 자연수 $d$에서 $\gcd(f,\ y_d - X)$는 차수가 $d$의 약수인 $h \in \operatorname{Fac}(f)$ 전체의 곱이다.
- (바) (곱셈의 횟수) $2^r \le q < 2^{r+1}$인 정수 $r \ge 1$을 잡으면, $y_{d-1}$에서 $y_d$를 [[power-by-repeated-squaring-in-a-ring|반복 제곱]]으로 구할 때 환 $F[X]/fF[X]$의 곱셈은 $2r$번을 넘지 않는다.
:::

:::english
Let $F$ be a finite field with $q = |F|$, and let $f \in F[X]$ be a squarefree monic polynomial of degree at least $1$. The monic greatest common divisor $\gcd$ and the set $\operatorname{Fac}(f)$ of monic irreducible factors are those of the entry on testing whether a polynomial is squarefree; degree, quotient and remainder, and irreducibility are those of the corresponding entries. **Distinct-degree factorization** is the following procedure.

1. (Input) Take $f$.
2. (Start) Let $y_0$ be the remainder of $X$ on division by $f$, and put $f_1 = f$, $d = 1$.
3. (Repeat) Compute in turn
   - the remainder $y_d$ of $y_{d-1}^{\,q}$ on division by $f$;
   - the greatest common divisor $g_d = \gcd(f_d,\ y_d - X)$;
   - the quotient $f_{d+1}$ of $f_d$ by $g_d$.
4. (Test) If $f_{d+1} = 1$, output $g_1, \dots, g_d$ and stop. Otherwise replace $d$ by $d + 1$ and go to step 3.

The procedure has the following properties.

- (a) (Remainders) $f \mid y_d - X^{q^d}$ for every $d$ that occurs.
- (b) (Output) $f_d$ is the product of all $h \in \operatorname{Fac}(f)$ of degree at least $d$, and $g_d$ is the product of all $h \in \operatorname{Fac}(f)$ of degree exactly $d$ (it is $1$ if there are none). If $D$ is the largest degree of an element of $\operatorname{Fac}(f)$, then the procedure stops at $d = D$, and $D \le \deg f$ and $f = g_1 g_2 \cdots g_D$.
- (c) (Stopping early) If $f_d \ne 1$ and $2d > \deg f_d$, then $f_d$ is irreducible. Hence one may then record $f_d$ as an irreducible factor of degree $\deg f_d$ and stop.
- (d) (Irreducibility test) $f$ is irreducible if and only if $\gcd(f,\ y_d - X) = 1$ for every natural number $d$ with $2d \le \deg f$. Here the $y_d$ are the remainders obtained by repeating the first line of step 3.
- (e) (Without dividing out earlier factors) For every natural number $d$, $\gcd(f,\ y_d - X)$ is the product of all $h \in \operatorname{Fac}(f)$ whose degree divides $d$.
- (f) (Number of multiplications) If $r \ge 1$ is the integer with $2^r \le q < 2^{r+1}$, then computing $y_d$ from $y_{d-1}$ by repeated squaring uses at most $2r$ multiplications in the ring $F[X]/fF[X]$.
:::

## 직관

$X^{q^d} - X$에는 차수가 $d$의 약수인 모닉 기약 다항식이 모두 한 번씩 들어 있습니다. 그래서 $f$와 이 다항식의 최대공약원을 구하면 $f$의 기약 인수 가운데 차수가 $d$의 약수인 것만 걸러집니다. $d = 1$부터 시작해 걸러진 것을 떼어 내면, $d$번째에는 차수가 $d$보다 작은 인수가 이미 없으므로 차수가 정확히 $d$인 것만 나옵니다.

$X^{q^d} - X$의 차수는 $q^d$여서 그대로 적기에는 너무 클 수 있습니다. 그러나 최대공약원은 $X^{q^d}$을 $f$로 나눈 나머지만 알면 구할 수 있습니다. 나머지의 $q$제곱을 다시 $f$로 나누기를 되풀이하면 되므로, 다루는 다항식의 차수는 늘 $\deg f$보다 작거나 그 두 배보다 작은 곱입니다.

이 절차는 차수가 같은 기약 인수가 여럿이면 그 곱까지만 줍니다. $g_d$의 차수를 $d$와 견주면 그 안에 기약 인수가 몇 개인지는 알 수 있지만, 그것들을 서로 떼어 내는 일은 [[cantor-zassenhaus-splitting|칸토어–차센하우스 분리]]가 맡습니다.

## 왜 올바른가

"판정의 ($n$)"은 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 ($n$)이고 "곱의 ($n$)"은 [[product-of-irreducibles-over-finite-field|유한체 위의 모닉 기약 다항식의 곱]]의 ($n$)입니다.

**(가) 나머지.** $d$에 대한 [[mathematical-induction|귀납법]]입니다. $y_0$은 $X = X^{q^0}$을 $f$로 나눈 나머지이므로 $d = 0$에서 성립합니다. $f \mid y_{d-1} - X^{q^{d-1}}$이면 [[quotient-ring|몫환]] $F[X]/fF[X]$에서 두 다항식의 잉여류가 같으므로 그 $q$제곱도 같습니다. $(X^{q^{d-1}})^q = X^{q^d}$이므로 $f \mid y_{d-1}^{\,q} - X^{q^d}$이고, $y_d$는 $y_{d-1}^{\,q}$과 $f$의 배수만큼 다르므로 $f \mid y_d - X^{q^d}$입니다. 이 논의에서 $f$를 나누는 다항식 $u$에 대해서도 $u \mid y_d - X^{q^d}$입니다.

**(마) 앞의 인수를 나누지 않을 때.** 판정의 (1)의 (ii)와 (가)에 의해 $\gcd(f, y_d - X) = \gcd(f, X^{q^d} - X)$입니다. $f$는 제곱 인수가 없으므로 판정의 (2)의 (iv)에 의해 이것은 $X^{q^d} - X$를 나누는 $h \in \operatorname{Fac}(f)$ 전체의 곱이고, 곱의 (1)에 의해 그 조건은 $\deg h \mid d$입니다.

**(나) 출력.** $f_d$에 대한 문장을 $d$에 대한 귀납법으로 보입니다. $f$는 모닉이고 제곱 인수가 없으므로 판정의 (2)의 (ii)에 의해 $f_1 = f$는 $\operatorname{Fac}(f)$의 원소 전체의 곱이고, 기약 다항식의 차수는 모두 $1$ 이상입니다. $f_d$가 차수가 $d$ 이상인 것들의 곱이라 합시다. $f_d$는 $f$를 나누므로 제곱 인수가 없고, 판정의 (2)의 (iii)에 의해 $\operatorname{Fac}(f_d)$는 그것들 전체의 집합입니다. (마)와 같은 논의를 $f_d$에 쓰면 $g_d$는 $h \in \operatorname{Fac}(f_d)$ 가운데 차수가 $d$의 약수인 것의 곱입니다. $\operatorname{Fac}(f_d)$의 원소의 차수는 $d$ 이상이므로 $d$의 약수인 것은 정확히 $d$일 때입니다. 따라서 $g_d$에 대한 문장이 성립하고, 몫 $f_{d+1}$은 차수가 $d + 1$ 이상인 것들의 곱입니다. $f_{d+1} = 1$인 것은 그런 것이 없다는 것, 곧 $d \ge D$라는 것과 같으므로 절차는 $d = D$에서 처음 멈춥니다. $f$를 나누는 다항식의 차수는 $\deg f$ 이하이므로 $D \le \deg f$이고, $f_d = g_d f_{d+1}$을 차례로 쓰면 $f = g_1 \cdots g_D$입니다.

**(다) 일찍 멈추기.** (나)에 의해 $f_d$의 모닉 기약 인수는 모두 차수가 $d$ 이상입니다. 서로 다른 인수가 둘 이상이면 $\deg f_d \ge 2d$이므로 가정에 어긋납니다. $f_d \ne 1$은 모닉이고 제곱 인수가 없으므로 모닉 기약 인수 하나와 같습니다.

**(라) 기약 판정.** $f$가 기약이면 $\operatorname{Fac}(f) = \{f\}$입니다. $2d \le \deg f$이면 $\deg f > d$이므로 $\deg f \nmid d$이고 (마)에 의해 최대공약원은 $1$입니다. $f$가 기약이 아니면 $\operatorname{Fac}(f)$의 원소가 둘 이상이고, 그 가운데 차수가 가장 작은 것의 차수를 $e$라 하면 $2e \le \deg f$입니다. (마)에 의해 $\gcd(f, y_e - X)$는 그 원소로 나누어떨어지므로 $1$이 아닙니다.

**(바) 곱셈의 횟수.** $\deg f \ge 1$이므로 $fF[X]$는 진아이디얼이고 $F[X]/fF[X]$는 단위원을 갖는 가환환입니다. $q \ge 2$이므로 $r \ge 1$이고, 반복 제곱의 (나)를 지수 $q$에 쓰면 곱셈은 $2r$번 이하입니다.

## 예시와 반례

:::example[법 $3$의 정수 위의 $X^5 + X^4 + X^2 + 2X$]
$F = \mathbb{Z}_3$이고 계수의 대괄호는 생략합니다. $f = X^5 + X^4 + X^2 + 2X$입니다. $f' = 5X^4 + 4X^3 + 2X + 2 = 2X^4 + X^3 + 2X + 2$이고 $\gcd(f, f') = 1$이므로 제곱 인수가 없습니다.

- $d = 1$: $y_1 = X^3$이고 $g_1 = \gcd(f, X^3 - X) = X$입니다. $f(1) = 5 = 2$, $f(2) = 32 + 16 + 4 + 4 = 56 = 2$이므로 $\mathbb{Z}_3$ 안의 근은 $0$뿐입니다. $f_2 = X^4 + X^3 + X + 2$입니다.
- $d = 2$: $X^9$을 $f$로 나눈 나머지는 $y_2 = X$입니다. $y_2 - X = 0$이므로 $g_2 = \gcd(f_2, 0) = f_2$이고 $f_3 = 1$입니다.

출력은 $g_1 = X$, $g_2 = X^4 + X^3 + X + 2$입니다. $g_2$는 차수가 $2$인 기약 인수 두 개의 곱이고, 실제로 $(X^2 + 1)(X^2 + X + 2)$입니다. 만약 $d = 2$에서 $f_2$ 대신 $f$와의 최대공약원을 구했다면 $\gcd(f, 0) = f$가 나옵니다. 여기에는 차수가 $1$인 인수 $X$가 섞여 있습니다. $1$이 $2$의 약수이기 때문입니다.
:::

:::example[법 $2$의 정수 위의 $X^3 + X + 1$의 기약 판정]
$\deg f = 3$이므로 (라)에서 볼 $d$는 $1$뿐입니다. $y_1 = X^2$이고
$$
\begin{aligned}
&X^3 + X + 1 \\
&\quad = (X^2 - X)(X + 1) + 1
\end{aligned}
$$
이므로 $\gcd(f, X^2 - X) = 1$입니다. 따라서 $f$는 기약입니다. 오른쪽을 펴면 $X^3 - X + 1$이고 법 $2$에서 $-1 = 1$입니다.
:::

:::counterexample[제곱 인수가 있는 $X^3 + X^2$을 넣었을 때]
$F = \mathbb{Z}_3$, $f = X^3 + X^2 = X^2(X + 1)$은 입력의 조건을 어깁니다. 그대로 3단계를 하면 $y_1 = 2X^2$이고 $y_1 - X = 2X(X + 1)$이므로 $g_1 = X(X + 1)$, $f_2 = X$입니다. 다음은 $y_2 = 2X^2$이고 $g_2 = \gcd(X, 2X^2 + 2X) = X$입니다. $g_2$의 기약 인수 $X$는 차수가 $1$이므로 (나)의 결론이 거짓입니다. 그래서 먼저 제곱 인수를 없애고 이 절차를 씁니다.
:::

## 확인 질문

:::check[$\deg g_d = 6$이고 $d = 2$이면 $g_d$의 기약 인수는 몇 개입니까?]
$3$개입니다. (나)에 의해 $g_d$는 차수가 $2$인 서로 다른 모닉 기약 다항식의 곱이고, 차수를 견주면 그 개수는 $3$입니다.
:::

:::check[$\deg f = 1$이면 절차는 어떻게 진행됩니까?]
$f = X - c$이면 $y_0 = c$이고 $c^q = c$이므로 $y_1 = c$입니다. $g_1 = \gcd(X - c, c - X) = X - c$이고 $f_2 = 1$이므로 $d = 1$에서 멈춥니다. (라)에서는 $2d \le 1$인 자연수 $d$가 없으므로 조건이 저절로 성립하고, 일차식은 기약입니다.
:::

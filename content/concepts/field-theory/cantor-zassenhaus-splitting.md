---
title: 칸토어–차센하우스 분리
title_en: Cantor–Zassenhaus Splitting
aliases: [같은 차수의 인수로 나누기, 칸토어–차센하우스 알고리즘, Cantor–Zassenhaus algorithm, equal degree factorisation, equal-degree factorization]
kind: theorem
field: field-theory
msc: ["12Y05", "11T06", "68W20"]
level: undergrad
proof: full
summary: 원소가 홀수 개인 유한체 위에서 차수가 같은 서로 다른 모닉 기약 다항식 r 개(r ≥ 2)의 곱 f 를, 균등하게 고른 다항식 h 의 거듭제곱에서 1 을 뺀 것과의 최대공약원으로 나누는 방법에서, 진짜 인수가 나오는 확률을 정확히 센다. 그 확률은 언제나 4/9 이상이고, 체의 원소가 3 개인 가장 작은 경우에만 4/9 이다.
requires: [squarefree-polynomial-test, distinct-degree-factorization, berlekamp-subalgebra, prime-power-divisors, field, ring, finite-set, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, coprime-polynomials-and-bezout, separable-polynomial, ideal, quotient-ring, comaximal-ideals, chinese-remainder-theorem-for-rings, order-of-a-finite-field, squares-in-a-finite-field, kronecker-theorem, number-of-functions, discrete-probability-space, uniform-distribution, product-probability-space, power-of-a-real-number]
sources:
  - ref: bhargav-dwivedi-saxena-factoring-primer
    loc: "1.1절, 세 단계 가운데 3. Equal Degree Factorisation (p.5); 1.1.2절 Cantor–Zassenhaus Algorithm (pp.7–8)"
    checked: original
    note: "출처는 q 가 홀수일 때 지수 (q^d − 1)/2 로 gcd(f, h^{(q^d − 1)/2} − 1) 을 구하고, h 가 f 와 서로소일 때 진짜 인수가 나오는 확률을 1 − (1/2)^{r−1} ≥ 1/2 로 적는다. (4)가 이 셈이다. h 가 f 와 서로소가 아닌 경우는 'which would already yield a factor of f' 라고 하고, (5)와 예시 '$\\gcd(f, h)$에서 먼저 나오는 인수'가 그 경우를 센다. 되풀이의 기대 횟수는 많아야 두 번이라고 적으며(p.8), (6)은 기대 횟수 대신 k 번 모두 실패할 확률을 적는다. (2)와 (3)은 서로소라는 조건 없이 h 를 고를 때의 셈이고, 그때의 확률은 r = 2 이면 1/2 보다 작다. 출처에서 글자 d 는 f 의 차수와 기약 인수의 차수의 두 뜻으로 쓰인다. 출처는 q 가 짝수일 때의 다른 꼴도 적으며, 이 항목은 그것을 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 $q = |F|$가 홀수라 하자. $d$가 자연수, $r \ge 2$가 정수이고 $g_1, \dots, g_r$이 차수가 $d$인 서로 다른 $F$ 위의 모닉 기약 다항식이며 $f = g_1 g_2 \cdots g_r$이라 하자. $Q = q^d$는 홀수이고 $Q \ge 3$이므로 $Q = 2m + 1$인 자연수 $m$이 있다. 모닉 최대공약원 $\gcd$는 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 것이다.

$h \in F[X]$에 대하여
$$
u_h = \gcd(f,\ h^m - 1)
$$
이라 하자. $u_h$는 $f$를 나누는 모닉 다항식이고, $u_h \ne 1$이고 $u_h \ne f$이면 $f$의 진짜 인수이다. $h^m$은 $f$로 나눈 나머지로 바꾸어 계산해도 된다(그 항목의 (1)의 (ii)).

$0$이거나 차수가 $rd$보다 작은 $h \in F[X]$ 전체의 집합을 $\Omega$라 하고, $\Omega$ 위의 [[uniform-distribution|균등 확률공간]]의 확률을 $P$로 쓴다. 다음이 성립한다.

1. (인수마다 세 경우) $h \in F[X]$와 $1 \le j \le r$인 $j$마다 $g_j \mid h$, $g_j \mid h^m - 1$, $g_j \mid h^m + 1$ 가운데 정확히 하나가 성립한다. $u_h$는 $g_j \mid h^m - 1$인 $g_j$ 전체의 곱이다.
2. (정확한 셈) $\Omega$는 원소가 $Q^r$개인 유한집합이다. $u_h = f$인 $h \in \Omega$는 $m^r$개, $u_h = 1$인 $h \in \Omega$는 $(m + 1)^r$개이다. 따라서
   $$
   \begin{aligned}
   &P(u_h \ne 1,\ u_h \ne f) \\
   &\quad = 1 - \frac{m^r + (m + 1)^r}{Q^r}
   \end{aligned}
   $$
   이다.
3. (아래 어림) (2)의 확률은 $\dfrac{1}{2} - \dfrac{1}{2Q^2}$ 이상이고, 따라서 $\dfrac{4}{9}$ 이상이다. $\dfrac{4}{9}$인 것은 정확히 $q = 3$, $d = 1$, $r = 2$일 때이다.
4. ($f$와 서로소인 $h$만 볼 때) $\gcd(f, h) = 1$인 $h \in \Omega$는 $(2m)^r$개이고, 그 가운데 $u_h = 1$이거나 $u_h = f$인 것은 $2m^r$개이다. 따라서 이런 $h$ 전체의 집합 위의 균등 확률공간에서 $u_h \ne 1$이고 $u_h \ne f$일 확률은 $1 - \dfrac{2}{2^r}$이고, 이것은 $\dfrac{1}{2}$ 이상이다.
5. ($\gcd(f, h)$도 볼 때) $h \in \Omega$이고 $h \ne 0$이면 $\gcd(f, h) \ne f$이다. $h \in \Omega$ 가운데 $\gcd(f, h)$와 $u_h$가 둘 다 $1$이거나 $f$인 것은 정확히 $1 + 2m^r$개이다.
6. (되풀이) $k$가 자연수이고, $k$개의 자리가 모두 $\Omega$ 위의 균등 확률공간인 [[product-probability-space|곱 확률공간]]에서 $h_1, \dots, h_k$를 $1$번째, …, $k$번째 값이라 하자. 모든 $i$에서 $u_{h_i}$가 $1$이거나 $f$일 확률은
   $$
   \Bigl(\frac{m^r + (m + 1)^r}{Q^r}\Bigr)^k
   $$
   이고, 이것은 $\Bigl(\dfrac{5}{9}\Bigr)^k$ 이하이다.
:::

:::english
Let $F$ be a finite field with $q = |F|$ odd. Let $d$ be a natural number, $r \ge 2$ an integer, $g_1, \dots, g_r$ distinct monic irreducible polynomials over $F$ of degree $d$, and $f = g_1 g_2 \cdots g_r$. Since $Q = q^d$ is odd and $Q \ge 3$, there is a natural number $m$ with $Q = 2m + 1$. The monic greatest common divisor $\gcd$ is that of the entry on testing whether a polynomial is squarefree.

For $h \in F[X]$ put
$$
u_h = \gcd(f,\ h^m - 1).
$$
This is a monic polynomial dividing $f$, and if $u_h \ne 1$ and $u_h \ne f$ it is a proper factor of $f$. In the computation $h^m$ may be replaced by its remainder on division by $f$ (by (1)(ii) of that entry).

Let $\Omega$ be the set of all $h \in F[X]$ that are $0$ or of degree less than $rd$, and write $P$ for the probability of the uniform probability space on $\Omega$. The following hold.

1. (Three cases for each factor) For $h \in F[X]$ and each $j$ with $1 \le j \le r$, exactly one of $g_j \mid h$, $g_j \mid h^m - 1$, $g_j \mid h^m + 1$ holds. The polynomial $u_h$ is the product of all $g_j$ with $g_j \mid h^m - 1$.
2. (Exact count) $\Omega$ is a finite set with $Q^r$ elements. There are $m^r$ elements $h \in \Omega$ with $u_h = f$ and $(m + 1)^r$ elements $h \in \Omega$ with $u_h = 1$. Hence
   $$
   \begin{aligned}
   &P(u_h \ne 1,\ u_h \ne f) \\
   &\quad = 1 - \frac{m^r + (m + 1)^r}{Q^r}.
   \end{aligned}
   $$
3. (Lower bound) The probability in (2) is at least $\dfrac{1}{2} - \dfrac{1}{2Q^2}$, hence at least $\dfrac{4}{9}$. It equals $\dfrac{4}{9}$ if and only if $q = 3$, $d = 1$ and $r = 2$.
4. (Only $h$ coprime to $f$) There are $(2m)^r$ elements $h \in \Omega$ with $\gcd(f, h) = 1$, and among them $2m^r$ have $u_h = 1$ or $u_h = f$. Hence in the uniform probability space on the set of these $h$, the probability that $u_h \ne 1$ and $u_h \ne f$ is $1 - \dfrac{2}{2^r}$, which is at least $\dfrac{1}{2}$.
5. (Using $\gcd(f, h)$ as well) If $h \in \Omega$ and $h \ne 0$, then $\gcd(f, h) \ne f$. Exactly $1 + 2m^r$ elements $h \in \Omega$ have the property that each of $\gcd(f, h)$ and $u_h$ is $1$ or $f$.
6. (Repetition) Let $k$ be a natural number, and let $h_1, \dots, h_k$ be the first, …, $k$th values in the product probability space whose $k$ places are all the uniform probability space on $\Omega$. The probability that $u_{h_i}$ is $1$ or $f$ for every $i$ is
   $$
   \Bigl(\frac{m^r + (m + 1)^r}{Q^r}\Bigr)^k,
   $$
   which is at most $\Bigl(\dfrac{5}{9}\Bigr)^k$.
:::

## 직관

[[distinct-degree-factorization|차수별 인수분해]]가 끝나면 차수가 같은 기약 인수의 곱 $f$가 남습니다. $h$를 하나 고르면 인수 $g_j$마다 원소가 $Q$개인 체 $F[X]/g_jF[X]$의 원소 하나가 정해집니다. 이 체의 $0$이 아닌 원소는 $m$제곱하면 절반은 $1$, 절반은 $-1$이 됩니다. $1$이 된 자리의 $g_j$만 모은 것이 $u_h$입니다. $r$개의 자리가 모두 같은 쪽으로 갈 때에만 $f$가 나뉘지 않습니다.

중국인의 나머지 정리에 의해 $h$를 고르게 고르는 것은 $r$개의 체에서 원소를 하나씩 따로 고르게 고르는 것과 같습니다. 그래서 확률을 어림이 아니라 원소의 개수로 정확히 셀 수 있습니다. 한 자리에서 "$1$이 된다"는 $Q$개 가운데 $m$개, "$1$이 되지 않는다"는 $m + 1$개입니다. 절반에서 조금 어긋난 것은 $0$ 때문입니다.

$h$가 $f$와 서로소라는 조건을 붙이면 $0$이 빠져 절반이 정확해지고 확률은 $1 - 2/2^r$입니다. 조건 없이 고르면 $r = 2$일 때 확률이 $\frac{1}{2}$보다 조금 작습니다. 그 차이는 (3)의 $\frac{1}{2Q^2}$이고 $Q = 3$일 때 가장 큽니다. 한편 $h \ne 0$이 $f$와 서로소가 아니면 $\gcd(f, h)$가 이미 진짜 인수이므로, (5)처럼 둘을 함께 보는 편이 낫습니다.

$q$가 홀수라는 가정은 $Q - 1$이 짝수여서 $m$이 정수가 되고, $1 \ne -1$이라는 데에 쓰입니다. $u_h$가 진짜 인수일 때 $u_h$와 나머지 몫에 같은 일을 되풀이하면, 기약 인수의 개수가 매번 줄어들어 마침내 $g_1, \dots, g_r$이 모두 나옵니다. [[berlekamp-subalgebra|버를캠프 부분환]]의 방법은 고르는 일이 없는 대신 연립일차방정식을 풉니다.

## 증명

:::idea
체 $F[X]/g_jF[X]$에서 $m$제곱의 값은 $0$, $1$, $-1$ 가운데 하나이고 그 개수를 안다. 중국인의 나머지 정리로 $\Omega$의 원소를 $r$개의 체의 원소의 열과 하나씩 짝지어 센다. 어림은 합이 $1$인 두 양수의 $r$제곱의 합을 제곱의 합과 견준다.
:::

:::hint
$x = m/Q$, $y = (m + 1)/Q$로 두세요. $x + y$는 얼마입니까? $x^r + y^r$과 $x^2 + y^2$ 가운데 어느 쪽이 큽니까?
:::

:::proof
$j$마다 $L_j = F[X]/g_jF[X]$로 두자. [[kronecker-theorem|크로네커 정리]]의 (1)의 (i)과 (4)에 의해 $L_j$는 원소가 $q^d = Q$개인 체이다. $Q$는 홀수이므로 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $\operatorname{char} L_j \ne 2$이고, $0$이 아닌 제곱인 원소와 제곱이 아닌 원소가 각각 $m$개이다. 그 (2)에 의해 $y \in L_j$의 $y^m$은 $y = 0$이면 $0$, $y$가 $0$이 아닌 제곱인 원소이면 $1$, 제곱이 아닌 원소이면 $-1$이고 이 세 값은 서로 다르다. "판정의 ($n$)"은 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 ($n$)이다.

**1의 증명.** $h$의 $L_j$에서의 잉여류를 $y$라 하면 세 조건은 차례로 $y = 0$, $y^m = 1$, $y^m = -1$이고, 위에 의해 정확히 하나가 성립한다. 판정의 (2)의 (iii)에 의해 $f$는 제곱 인수가 없고 그 모닉 기약 인수는 $g_1, \dots, g_r$이므로, 판정의 (2)의 (iv)에 의해 둘째 문장이 나온다.

**짝짓기.** $h \in \Omega$에 $j$번째 항이 $h + g_jF[X]$인 길이 $r$인 열을 대응시키는 함수를 $\Psi$라 하자. $\Psi$는 $j$번째 항이 $L_j$에 속하는 열 전체의 집합으로의 전단사이다. 실제로 서로 다른 모닉 기약 다항식은 서로소이므로 $g_1F[X], \dots, g_rF[X]$는 쌍마다 서로소이고([[comaximal-ideals|서로소인 아이디얼]]의 (6)), 그 교집합은 판정의 (2)의 (iii)에 의해 $fF[X]$이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 그런 열마다 그 열을 주는 $h_0 \in F[X]$가 있고, 같은 열을 주는 다항식은 정확히 $f \mid h - h_0$인 $h$들이다. $f$의 차수는 $rd$이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)에 의해 그 가운데 $\Omega$에 속하는 것은 $h_0$을 $f$로 나눈 나머지 하나뿐이다.

따라서 $j$마다 $A_j \subseteq L_j$를 정하면, 모든 $j$에서 $h + g_jF[X] \in A_j$인 $h \in \Omega$의 개수는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $|A_1| \cdots |A_r|$이다.

**2의 증명.** $A_j = L_j$로 두면 $|\Omega| = Q^r$이다. (1)에 의해 $u_h = f$인 것은 모든 $j$에서 잉여류의 $m$제곱이 $1$일 때이고, 그런 원소는 $L_j$마다 $m$개이므로 $h$는 $m^r$개이다. $u_h = 1$인 것은 모든 $j$에서 $m$제곱이 $1$이 아닐 때이고, 그런 원소는 $L_j$마다 $Q - m = m + 1$개이므로 $h$는 $(m + 1)^r$개이다. $f \ne 1$이므로 두 경우는 겹치지 않고, [[uniform-distribution|균등 분포]]의 (2)에서 확률이 나온다.

**3의 증명.** $x = m/Q$, $y = (m+1)/Q$로 두면 $0 < x < y < 1$이고 $x + y = 1$이다. $r \ge 2$이므로 $x^r \le x^2$, $y^r \le y^2$이고
$$
\begin{aligned}
x^r + y^r &\le x^2 + y^2 \\
&= \frac{2m^2 + 2m + 1}{Q^2} \\
&= \frac{Q^2 + 1}{2Q^2}
\end{aligned}
$$
이다. 마지막 등호는 $Q^2 + 1 = 4m^2 + 4m + 2$에서 나온다. 따라서 (2)의 확률은 $1 - \frac{Q^2 + 1}{2Q^2} = \frac{1}{2} - \frac{1}{2Q^2}$ 이상이고, $Q \ge 3$이므로 $\frac{1}{2} - \frac{1}{18} = \frac{4}{9}$ 이상이다. $\frac{4}{9}$이면 두 부등식이 모두 등식이다. $r > 2$이면 $x^r < x^2$이므로 $r = 2$이고, 둘째에서 $Q = 3$, 곧 $q = 3$, $d = 1$이다. 거꾸로 이때 확률은 $1 - \frac{1 + 4}{9} = \frac{4}{9}$이다.

**4의 증명.** 판정의 (2)의 (iv)에 의해 $\gcd(f, h) = 1$인 것은 모든 $j$에서 $g_j \nmid h$, 곧 잉여류가 $0$이 아닐 때이다. $L_j$마다 $Q - 1 = 2m$개이므로 $h$는 $(2m)^r$개이다. 그 가운데 $u_h = f$인 것은 $m^r$개이다. $u_h = 1$인 것은 모든 잉여류의 $m$제곱이 $-1$인 것이므로 $m^r$개이다. 비율은 $\frac{2m^r}{(2m)^r} = \frac{2}{2^r}$이고 $r \ge 2$이므로 $\frac{1}{2}$ 이하이다.

**5의 증명.** $h \in \Omega$이고 $h \ne 0$이면 $\deg h < \deg f$이므로 $f \nmid h$이고 $\gcd(f, h) \ne f$이다. 따라서 세는 $h$는 $0$이거나, $\gcd(f, h) = 1$이고 $u_h$가 $1$이거나 $f$인 것이다. $h = 0$이면 $\gcd(f, 0) = f$이고 $u_0 = \gcd(f, -1) = 1$이므로 조건을 만족한다. 뒤의 것은 (4)에 의해 $2m^r$개이고 $0$은 거기에 들지 않는다.

**6의 증명.** $u_h$가 $1$이거나 $f$인 $h \in \Omega$ 전체의 집합을 $E$라 하면, 구하는 것은 모든 자리의 값이 $E$에 속할 확률이다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (3)에 의해 이것은 $P(E)^k$이고, (2)에 의해 $P(E) = \frac{m^r + (m+1)^r}{Q^r}$이며 (3)에 의해 $\frac{5}{9}$ 이하이다.
:::

## 예시와 반례

:::example[법 $3$의 정수 위의 $X^4 + X^3 + X + 2$ 나누기]
$F = \mathbb{Z}_3$이고 계수의 대괄호는 생략합니다. $f = X^4 + X^3 + X + 2$는 차수가 $2$인 모닉 기약 다항식 두 개의 곱입니다. $d = 2$, $r = 2$, $Q = 9$, $m = 4$입니다.

- $h = X$: $X^4$의 나머지는 $2X^3 + 2X + 1$이고 $u_h = \gcd(f, 2X^3 + 2X) = X^2 + 1$입니다.
- $h = X + 1$: $h^4$의 나머지는 $2$이고 $u_h = \gcd(f, 1) = 1$입니다. 나뉘지 않습니다.
- $h = X + 2$: $h^4$의 나머지는 $X^3 + X + 2$이고 $u_h = \gcd(f, X^3 + X + 1) = X^2 + X + 2$입니다.

$f = (X^2 + 1)(X^2 + X + 2)$입니다. (2)에 의해 나뉘지 않는 $h$는 $81$개 가운데 $4^2 + 5^2 = 41$개이고, 확률은 $\frac{40}{81}$입니다.
:::

:::example[$\gcd(f, h)$에서 먼저 나오는 인수]
같은 $f$에서 $h = X^2 + 1$을 고르면 $h$ 자신이 $f$의 인수입니다. $h$를 $X^2 + X + 2$로 나눈 나머지는 $2X + 2$이고, 그 $4$제곱의 나머지는 $2$입니다. 두 자리 어디에서도 $1$이 되지 않으므로 $u_h = 1$입니다. 그러나 $\gcd(f, h) = X^2 + 1$이 진짜 인수입니다. (5)에 의해 둘을 함께 보면 나뉘지 않는 $h$는 $1 + 2 \cdot 4^2 = 33$개로 줄어듭니다.
:::

:::counterexample[성공 확률이 $\frac{1}{2}$보다 작은 $X(X + 1)$]
$F = \mathbb{Z}_3$, $f = X(X + 1)$이면 $d = 1$, $r = 2$, $m = 1$이고 $u_h = \gcd(f, h - 1)$입니다. $\Omega$의 원소 $9$개 가운데 진짜 인수를 주는 것은 다음 $4$개입니다.

- $h = 2X$와 $h = X + 2$에서는 $u_h = X + 1$입니다.
- $h = X + 1$과 $h = 2X + 1$에서는 $u_h = X$입니다.

나머지 $0$, $1$, $2$, $X$, $2X + 2$에서는 $u_h$가 $1$이거나 $f$입니다. 확률은 $\frac{4}{9}$로 $\frac{1}{2}$보다 작습니다. $f$와 서로소인 $h$는 $1$, $2$, $X + 2$, $2X + 1$이고 그 가운데 둘이 성공하므로, (4)의 확률은 $\frac{1}{2}$입니다.
:::

:::counterexample[기약 인수의 차수가 다른 $X(X^2 + 1)$]
$F = \mathbb{Z}_3$에서 $f = X(X^2 + 1)$은 이 정리의 가정을 만족하지 않습니다. $d = 1$로 보고 $m = 1$을 쓰면 $u_h = \gcd(f, h - 1)$입니다. 체 $F[X]/(X^2 + 1)F[X]$의 원소 $9$개 가운데 $1$제곱이 $1$인 것은 하나뿐이므로 절반씩 나뉘지 않습니다. 먼저 차수별로 묶는 까닭입니다.
:::

## 확인 질문

:::check[$q = 5$, $d = 1$, $r = 3$이면 한 번에 진짜 인수가 나올 확률은 얼마입니까?]
$Q = 5$, $m = 2$이므로 (2)에 의해 $1 - \frac{2^3 + 3^3}{5^3} = 1 - \frac{35}{125} = \frac{18}{25}$입니다.
:::

:::check[$f$가 기약이면, 곧 $r = 1$이면 $u_h$는 어떤 값을 가집니까?]
$u_h$는 $f$를 나누는 모닉 다항식이므로 $1$이거나 $f$입니다. 진짜 인수는 나오지 않습니다. (2)의 식에 $r = 1$을 넣어도 $1 - \frac{m + (m + 1)}{Q} = 0$입니다. 그래서 차수를 견주어 인수가 둘 이상일 때만 이 방법을 씁니다.
:::

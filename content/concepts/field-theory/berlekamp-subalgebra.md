---
title: 버를캠프 부분환
title_en: The Berlekamp Subalgebra
aliases: [버를캠프 부분대수, 버를캠프 알고리즘, Berlekamp algorithm, Berlekamp subalgebra, Berlekamp factorization]
kind: theorem
field: field-theory
msc: ["12Y05", "11T06", "12E20"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체 F 와 제곱 인수가 없는 모닉 다항식 f 에서, 몫환 F[X]/fF[X] 의 원소 가운데 q 제곱해도 제자리인 것 전체는 F 위의 부분공간이고 그 차원이 f 의 모닉 기약 인수의 개수이다. 이 부분공간은 연립일차방정식으로 구해지고, 그 원소와 F 의 상수의 차와의 최대공약원으로 f 를 인수로 나눈다.
requires: [squarefree-polynomial-test, product-of-irreducibles-over-finite-field, distinct-degree-factorization, prime-number, field, ring, subring, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, irreducible-polynomial, principal-ideal-domain, coprime-polynomials-and-bezout, separable-polynomial, ideal, quotient-ring, comaximal-ideals, chinese-remainder-theorem-for-rings, order-of-a-finite-field, frobenius-map, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, number-of-elements-of-finite-vector-space]
sources:
  - ref: bhargav-dwivedi-saxena-factoring-primer
    loc: "1.1.1절 Berlekamp's algorithm (p.6)"
    checked: original
    note: "출처는 원소가 q = p^a 개인 체에서 h^p ≡ h (mod f) 인 h 전체의 공간 V 를 원소가 p 개인 체 위의 벡터공간으로 보고, 차원이 deg(f)·a 이하이며 기저를 선형대수로 구할 수 있다고 적는다. 중국인의 나머지 정리로 (α_1, …, α_r)(α_i 는 원소가 p 개인 체의 원소, r 은 기약 인수의 개수)에 대응하는 h 가 이 합동식을 만족한다는 것도 적는다. (2)는 이 대응으로 차원이 정확히 기약 인수의 개수임을 진술한다. 인쇄본의 식 h^p − h = ∏(h − α) 에서 α 는 원소가 q 개인 체를 지난다. 왼쪽의 차수에 맞으려면 원소가 p 개인 체를 지나야 하고, 두 체가 같을 때, 곧 q = p 일 때는 그대로 맞다. 이 항목은 q제곱을 쓰고 F 위의 공간으로 보므로 (3)에서 c 가 F 전체를 지난다. 출처는 h 를 1 ≤ deg(h) < deg(f) 인 것으로 잡고, 차수별로 묶는 단계 없이도 쓸 수 있다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 $q = |F|$라 하자. $f \in F[X]$가 [[squarefree-polynomial-test|제곱 인수가 없는]] 모닉 다항식이고 $n = \deg f \ge 1$이라 하자. 모닉 최대공약원 $\gcd$와 모닉 기약 인수 전체의 집합 $\operatorname{Fac}(f)$는 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 것이고, 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. $r = |\operatorname{Fac}(f)|$로 쓴다.

$I = fF[X]$라 하고 $A = F[X]/I$를 [[quotient-ring|몫환]]이라 하자. $A$는 $c \in F$와 $u + I \in A$에 $cu + I$를 대응시키는 스칼라배로 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. $A$의 부분집합
$$
B = \{y \in A : y^q = y\}
$$
를 $f$의 **버를캠프 부분환**(Berlekamp subalgebra)이라 한다. 다음이 성립한다.

1. (공간과 부분환) $A$는 $F$ 위에서 $n$차원이고 $1 + I, X + I, \dots, X^{n-1} + I$는 그 기저이다. $y$를 $y^q$으로 보내는 함수 $A \to A$는 $F$ 위의 [[linear-maps-over-a-field|선형사상]]이다. $B$는 $A$의 부분공간이고, $c \in F$에 대한 $c + I$를 모두 원소로 갖는 [[subring|부분환]]이다.
2. (차원은 기약 인수의 개수) $h \in F[X]$에 대하여, $h + I \in B$인 것은 정확히 모든 $g \in \operatorname{Fac}(f)$마다 $g \mid h - c$인 $c \in F$가 있을 때이다. 그런 $c$는 $g$마다 하나뿐이다. 또
   $$
   \dim_F B = r, \qquad |B| = q^r
   $$
   이다. 특히 $f$가 기약인 것은 정확히 $\dim_F B = 1$일 때이다.
3. (인수로 나누기) $h + I \in B$이면
   $$
   f = \prod_{c \in F} \gcd(f,\ h - c)
   $$
   이다. $1 \le \deg h < n$이면 오른쪽의 인수는 모두 $f$와 다르고, 그 가운데 $1$이 아닌 것이 둘 이상 있다.
4. (연립일차방정식) $0 \le j \le n - 1$인 $j$마다 $X^{qj}$을 $f$로 나눈 나머지를 $\sum_{k=0}^{n-1} b_{k,j} X^k$이라 하자($b_{k,j} \in F$). $a_0, \dots, a_{n-1} \in F$이고 $h = \sum_{j=0}^{n-1} a_j X^j$일 때, $h + I \in B$인 것은 정확히 $0 \le k \le n - 1$인 모든 $k$에서 $\sum_{j=0}^{n-1} b_{k,j}\, a_j = a_k$일 때이다.
5. (기저로 모두 가르기) $h_1, \dots, h_r \in F[X]$이고 $h_1 + I, \dots, h_r + I$가 $B$의 기저라 하자. $g, g' \in \operatorname{Fac}(f)$이고 $g \ne g'$이면, $g \mid h_i - c$이고 $g' \nmid h_i - c$인 $i \in \{1, \dots, r\}$와 $c \in F$가 있다.
:::

:::english
Let $F$ be a finite field with $q = |F|$, and let $f \in F[X]$ be a squarefree monic polynomial with $n = \deg f \ge 1$. The monic greatest common divisor $\gcd$ and the set $\operatorname{Fac}(f)$ of monic irreducible factors are those of the entry on testing whether a polynomial is squarefree, and the product $\prod$ over a finite set is that of the entry on products over a finite set in a commutative ring. Write $r = |\operatorname{Fac}(f)|$.

Let $I = fF[X]$ and let $A = F[X]/I$ be the quotient ring. With the scalar multiplication sending $c \in F$ and $u + I \in A$ to $cu + I$, $A$ is a vector space over $F$. The subset
$$
B = \{y \in A : y^q = y\}
$$
of $A$ is called the **Berlekamp subalgebra** of $f$. The following hold.

1. (Space and subring) $A$ has dimension $n$ over $F$, with basis $1 + I, X + I, \dots, X^{n-1} + I$. The function $A \to A$ sending $y$ to $y^q$ is linear over $F$. $B$ is a subspace of $A$ and a subring containing $c + I$ for every $c \in F$.
2. (The dimension is the number of irreducible factors) For $h \in F[X]$, we have $h + I \in B$ if and only if for every $g \in \operatorname{Fac}(f)$ there is $c \in F$ with $g \mid h - c$. For each $g$ there is only one such $c$. Moreover
   $$
   \dim_F B = r, \qquad |B| = q^r.
   $$
   In particular, $f$ is irreducible if and only if $\dim_F B = 1$.
3. (Splitting) If $h + I \in B$, then
   $$
   f = \prod_{c \in F} \gcd(f,\ h - c).
   $$
   If $1 \le \deg h < n$, then every factor on the right is different from $f$, and at least two of them are different from $1$.
4. (Linear equations) For $0 \le j \le n - 1$ let $\sum_{k=0}^{n-1} b_{k,j} X^k$ be the remainder of $X^{qj}$ on division by $f$, where $b_{k,j} \in F$. For $a_0, \dots, a_{n-1} \in F$ and $h = \sum_{j=0}^{n-1} a_j X^j$, we have $h + I \in B$ if and only if $\sum_{j=0}^{n-1} b_{k,j}\, a_j = a_k$ for all $k$ with $0 \le k \le n - 1$.
5. (A basis separates all factors) Let $h_1, \dots, h_r \in F[X]$ be such that $h_1 + I, \dots, h_r + I$ is a basis of $B$. If $g, g' \in \operatorname{Fac}(f)$ and $g \ne g'$, then there are $i \in \{1, \dots, r\}$ and $c \in F$ with $g \mid h_i - c$ and $g' \nmid h_i - c$.
:::

## 직관

$f$의 모닉 기약 인수를 $g_1, \dots, g_r$이라 하면, 다항식 $h$를 $f$로 나눈 나머지는 $h$를 $g_1, \dots, g_r$로 나눈 나머지들과 같은 정보입니다. $h$의 $q$제곱이 $h$와 같다는 것은 나머지마다 그렇다는 것이고, 체 $F[X]/g_jF[X]$에서 $q$제곱해도 제자리인 원소는 $F$에서 온 $q$개뿐입니다. 그래서 $B$의 원소는 상수 $r$개의 열과 하나씩 짝지어지고, $B$의 차원이 $r$이 됩니다.

눈여겨볼 점은 인수를 모르는 채로 $B$를 구할 수 있다는 것입니다. $q$제곱은 합을 합으로 보내고 $F$의 원소를 그대로 두므로 $F$ 위의 선형사상이고, "$q$제곱해도 제자리"는 연립일차방정식입니다. 방정식을 풀어 상수가 아닌 $h$를 하나 얻으면, $h$의 상수 $r$개가 모두 같지는 않습니다. $c$를 바꾸어 가며 $\gcd(f, h - c)$를 구하면 나머지가 $c$인 인수들만 모이므로 $f$가 나뉩니다.

$F$ 위의 차원이 인수의 개수라는 것만으로도 쓸모가 있습니다. 인수를 하나도 구하지 않고 $f$가 기약인지, 아니면 인수가 몇 개인지 압니다. 이 방법은 $c$를 $q$개 모두 시험하므로 (3)을 그대로 쓰면 최대공약원을 $q$번 구합니다.

## 증명

:::idea
중심은 $h^q - h = \prod_{c \in F}(h - c)$라는 등식이다. 기약 인수 $g$가 왼쪽을 나누면 오른쪽의 인수 하나를 나눈다. 인수마다의 상수를 모은 열을 $B$의 원소에 대응시키고, 중국인의 나머지 정리로 이것이 $F^r$과의 동형사상임을 보인다.
:::

:::hint
$X^q - X = \prod_{c \in F} (X - c)$에 $h$를 대입해 보세요.
:::

:::hint
(5)는 귀류법으로 보입니다. 모든 $h_i$에서 $g$와 $g'$의 상수가 같다면 $B$의 다른 원소에서는 어떻습니까? 상수를 마음대로 정한 원소가 $B$에 있습니까?
:::

:::proof
$p = \operatorname{char} F$라 하자. "판정의 ($k$)"는 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 ($k$)이다. $c$가 $F$를 지날 때 $c$에 $c + I$를 대응시키는 함수 $F \to A$는 환 준동형이고, $n \ge 1$이어서 $f$는 영이 아닌 상수를 나누지 않으므로 단사이다. 위의 스칼라배는 $c + I$를 곱하는 것이므로 벡터공간의 조건은 환 $A$의 계산 법칙에서 나온다.

**1의 증명.** [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)에 의해 $A$의 모든 원소는 $h = \sum_{j=0}^{n-1} a_j X^j$인 $h$에 대한 $h + I$로 쓰이고, 그런 $h$는 하나뿐이다. 이것은 $1 + I, \dots, X^{n-1} + I$의 일차결합의 계수가 하나로 정해진다는 말이므로 [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 이 열은 기저이다. 단사인 준동형 $F \to A$가 있으므로 $\operatorname{char} A = p$이고([[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)), $q$는 $p$의 거듭제곱이다. [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $q$제곱은 환 준동형 $A \to A$이다. $c \in F$이면 $c^q = c$이므로 $(cy)^q = c^q y^q = c\,y^q$이다. 따라서 $q$제곱은 선형사상이다. 프로베니우스 사상의 (4)의 (i)에 의해 $B$는 합, 차, 곱에 닫혀 있고, $c^q = c$에서 $c + I \in B$이다. $y \in B$이면 $(cy)^q = cy$이므로 $B$는 부분공간이다.

**등식 (★).** 모든 $h \in F[X]$에서
$$
h^q - h = \prod_{c \in F} (h - c)
$$
이다. [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 상수 다항식을 그대로 두고 $X$를 $h$로 보내는 환 준동형 $F[X] \to F[X]$가 있다. [[product-of-irreducibles-over-finite-field|유한체 위의 모닉 기약 다항식의 곱]]의 (2)의 $X^q - X = \prod_{c \in F}(X - c)$의 양변을 이것으로 옮기면 된다([[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (5)의 (i)).

**2의 증명.** $h + I \in B$라 하자. $f \mid h^q - h$이므로 $g \in \operatorname{Fac}(f)$이면 (★)에 의해 $g$는 $h - c$들의 곱을 나눈다. [[principal-ideal-domain|주 아이디얼 정역]]의 (6), (7)에 의해 $g \mid h - c$인 $c \in F$가 있다. 거꾸로 모든 $g \in \operatorname{Fac}(f)$에 이런 $c$가 있으면 (★)에 의해 $g \mid h^q - h$이고, $f$는 $\operatorname{Fac}(f)$의 원소의 곱이므로 판정의 (2)의 (iii)에 의해 $f \mid h^q - h$이다. $g \mid h - c$이고 $g \mid h - c'$이면 $g \mid c' - c$이고, $\deg g \ge 1$이므로 $c = c'$이다. 이 하나뿐인 $c$를 $c_g(h)$로 쓴다.

$\operatorname{Fac}(f)$의 원소를 $g_1, \dots, g_r$로 늘어놓는다. $n \ge 1$이므로 $r \ge 1$이다. $h + I = h' + I$이면 모든 $g_j$가 $h - h'$을 나누므로 $c_{g_j}(h) = c_{g_j}(h')$이다. 따라서 함수
$$
\begin{aligned}
&T : B \to F^r, \\
&T(h + I) = (c_{g_1}(h), \dots, c_{g_r}(h))
\end{aligned}
$$
가 정해진다. $g_j \mid h - c$이고 $g_j \mid h' - c'$이면 $g_j \mid (h + h') - (c + c')$이고, $a \in F$이면 $g_j \mid ah - ac$이므로 $T$는 선형사상이다. $T(h + I)$가 영벡터이면 모든 $g_j$가 $h$를 나누므로 $f \mid h$이고 $h + I$는 영이다. 그러므로 $T$는 단사이다. 서로 다른 모닉 기약 다항식은 서로소이므로 [[comaximal-ideals|서로소인 아이디얼]]의 (6)에 의해 아이디얼 $g_1F[X], \dots, g_rF[X]$는 쌍마다 서로소이다. $(c_1, \dots, c_r) \in F^r$이면 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 모든 $j$에서 $g_j \mid h - c_j$인 $h$가 있고, 앞에서 보인 것에 의해 $h + I \in B$이다. 따라서 $T : B \to F^r$은 전사이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)와 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F B = r$이고, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $|B| = q^r$이다. $f$는 모닉이고 $\operatorname{Fac}(f)$의 원소의 곱이므로 $r = 1$인 것은 $f$가 기약인 것과 같다.

**3의 증명.** $c \in F$마다 $\operatorname{Fac}_c = \{g \in \operatorname{Fac}(f) : c_g(h) = c\}$로 두자. 판정의 (2)의 (iv)에 의해 $\gcd(f, h - c)$는 $\operatorname{Fac}_c$의 원소의 곱이다. $c$가 $F$를 지날 때 $\operatorname{Fac}_c$는 $\operatorname{Fac}(f)$를 서로소인 조각으로 나누므로, 유한집합 위의 곱의 (7)에 의해 이들의 곱은 $\operatorname{Fac}(f)$의 원소 전체의 곱 $f$이다. $1 \le \deg h < n$이라 하자. $\gcd(f, h - c) = f$인 $c$가 있으면 $f \mid h - c$인데 $h - c$는 영이 아니고 차수가 $n$보다 작으므로 모순이다. 곱이 $f \ne 1$이고 각 인수가 $f$가 아니므로 $1$이 아닌 인수가 둘 이상 있다.

**4의 증명.** $F[X]$에서도 $q$제곱은 환 준동형이고 $a_j^q = a_j$이므로 $h^q = \sum_{j=0}^{n-1} a_j X^{qj}$이다. $X^{qj}$을 나머지로 바꾸면 $f$는 $h^q - v$를 나눈다. 여기서
$$
v = \sum_{k=0}^{n-1} \Bigl(\sum_{j=0}^{n-1} b_{k,j}\, a_j\Bigr) X^k
$$
이다. 따라서 $h + I \in B$인 것은 정확히 $f \mid v - h$일 때이다. $v - h$는 $0$이거나 차수가 $n$보다 작으므로 이것은 $v = h$와 같고, 계수를 견주면 된다.

**5의 증명.** 결론이 거짓이면 모든 $i$에서 $c_g(h_i) = c_{g'}(h_i)$이다. $T$가 선형이므로 $B$의 모든 원소 $h + I$에서 $c_g(h) = c_{g'}(h)$이다. 그런데 $T : B \to F^r$은 전사이므로 $c_g(h) = 1$이고 $c_{g'}(h) = 0$인 $h + I \in B$가 있다. 모순이다.
:::

## 예시와 반례

:::example[법 $3$의 정수 위의 $X^4 + X^3 + X + 2$]
$F = \mathbb{Z}_3$, $q = 3$, $n = 4$이고 계수의 대괄호는 생략합니다. $f = X^4 + X^3 + X + 2$로 나눈 나머지는
$$
\begin{aligned}
1 &\to 1, \\
X^3 &\to X^3, \\
X^6 &\to X^3 + 2X^2 + X + 1, \\
X^9 &\to X
\end{aligned}
$$
입니다. $h = a_0 + a_1 X + a_2 X^2 + a_3 X^3$에서 (4)의 방정식은 차례로 $a_0 + a_2 = a_0$, $a_2 + a_3 = a_1$, $2a_2 = a_2$, $a_1 + a_2 = a_3$입니다. 풀면 $a_2 = 0$, $a_1 = a_3$이고 $a_0$은 마음대로입니다. $B$는 $1 + I$와 $X^3 + X + I$를 기저로 갖는 $2$차원 공간이고 원소가 $9$개입니다. 따라서 $f$의 모닉 기약 인수는 두 개입니다.

$h = X^3 + X$로 (3)을 쓰면
$$
\begin{aligned}
\gcd(f, h) &= X^2 + 1, \\
\gcd(f, h - 1) &= 1, \\
\gcd(f, h - 2) &= X^2 + X + 2
\end{aligned}
$$
이고 $f = (X^2 + 1)(X^2 + X + 2)$입니다.
:::

:::example[차수가 다른 두 인수를 갖는 $X^3 + X^2 + X + 1$]
$F = \mathbb{Z}_3$에서 $f = X^3 + X^2 + X + 1 = (X^2 + 1)(X + 1)$입니다. 나머지는 $X^3 \to 2X^2 + 2X + 2$, $X^6 \to X^2$이고, 방정식은 $a_0 + 2a_1 = a_0$, $2a_1 = a_1$, $2a_1 + a_2 = a_2$입니다. $a_1 = 0$이므로 $B$는 $1 + I$와 $X^2 + I$로 생성되고 차원은 $2$입니다. $\gcd(f, X^2 - 1) = X + 1$이고 $\gcd(f, X^2 - 2) = X^2 + 1$입니다. 인수의 차수가 같지 않아도 (3)을 쓸 수 있습니다.
:::

:::counterexample[제곱 인수가 있으면 차원이 $1$이어도 기약이 아닌 $X^2$]
$F = \mathbb{Z}_3$, $f = X^2$이면 $X^3$을 $f$로 나눈 나머지가 $0$이므로 $(a_0 + a_1 X)^3$의 나머지는 $a_0$입니다. $y^3 = y$이려면 $a_1 = 0$이어야 하고, 이 방정식의 해는 상수의 잉여류뿐인 $1$차원 공간입니다. 그러나 $X^2$은 기약이 아닙니다. 제곱 인수가 없다는 가정은 인수마다의 조건에서 $f \mid h^q - h$를 끌어내는 데 쓰였습니다.
:::

## 확인 질문

:::check[$f = X^q - X$이면 $B$는 무엇입니까?]
$A$ 전체입니다. $f$는 서로 다른 일차식 $q$개의 곱이고 제곱 인수가 없으므로 $r = q = n$이고, (2)에 의해 $\dim_F B = n = \dim_F A$입니다. (3)에서 $h = X$를 쓰면 $\gcd(f, X - c) = X - c$로 바로 일차식이 나옵니다.
:::

:::check[$h$가 상수이면 (3)의 등식은 무엇을 말합니까?]
$h = c_0$이면 $c = c_0$일 때 $\gcd(f, 0) = f$이고 $c \ne c_0$이면 $\gcd(f, h - c) = 1$입니다. 등식은 $f = f$이고 $f$를 나누지 못합니다. 그래서 $\deg h \ge 1$인 것을 씁니다.
:::

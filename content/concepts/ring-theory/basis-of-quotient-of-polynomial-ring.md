---
title: 다항식으로 나눈 몫환의 기저
title_en: Bases of a Quotient of a Polynomial Ring
aliases: ["F[X]/fF[X] 의 기저", 몫환의 기저, 호너 기저, 곱하기 사상, "basis of F[X]/(f)", Horner basis, multiplication map on a quotient of a polynomial ring]
kind: theorem
field: ring-theory
msc: ["12E05", "15A04"]
level: undergrad
summary: 체 F 위의 영이 아닌 다항식 f 로 다항식환을 나눈 몫환 F[X]/fF[X] 가 F 위의 벡터공간이고, 1, X, …, X^{n−1} 의 잉여류가 기저여서 차원이 f 의 차수 n 과 같다는 것을 나눗셈 정리로 보인다. 잉여류는 나머지의 잉여류와 같고, h 를 곱하는 사상은 X 를 곱하는 사상에 h 를 대입한 것이며 그것이 영사상인 것은 f 가 h 를 나눌 때이다. f 가 모닉이면 계수로 만든 호너 기저도 기저이고, 그 위에서 X 를 곱하는 계산이 한 칸 옮기기와 마지막 벡터의 배로 적힌다.
requires: [mathematical-induction, well-ordering-principle, even-and-odd, group-homomorphism, ring, ring-examples, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, ideal, quotient-ring, simple-algebraic-extension, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절, Example '$k[x]$-Modules of Dimension $4$'(exe-kx-modules-of-dimension-4), source/main.ptx:17435–17490 (해당 문장은 17447); Canonical Forms 장, Rational Canonical Form 절의 Making Transformations into Modules 소절, $\\l_x$ 의 정의 문단, source/main.ptx:17744–17746; 같은 절의 Rational Heads Prevail 소절, Theorem 'Rational Canonical Form'(thm-rcf)의 증명, source/main.ptx:17875–17893 (해당 문장은 17882); Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(exe-back-to-mat_2times-2q), source/main.ptx:17913–17927; Canonical Forms 장, The Cayley-Hamilton Theorem 절, thm-cayley-hamilton 의 증명, source/main.ptx:18290; Field Extensions 장, Field Extension Basics 절의 Degree of a Field Extension 소절, Theorem 'Properties of Extension Degrees'(thm-properties-of-extension-degrees)의 증명, source/main.ptx:19192–19211 (해당 문장은 19199); Example(exe-rxx21), source/main.ptx:19218–19227; 부록 Qualifying Exams, January 2022 절, Problem 9, source/main.ptx:25162–25225"
    checked: original
    note: "출처는 이 사실을 여러 곳에서 증명 없이 쓴다. exe-kx-modules-of-dimension-4 의 풀이(main.ptx:17447)는 영이 아닌 모든 다항식 g 에 대하여 dim k[x]/g = deg(g) 라고 적는데, 체를 k 로 적는 문단에서 차원의 기호만 \\dim_F 로 적었다. thm-rcf 의 증명(main.ptx:17882)과 exe-back-to-mat_2times-2q(main.ptx:17920)는 'As we have seen before' 라며 F[x]/f 의 기저 1, x, …, x^{deg(f)−1} 과 그 기저에 관한 곱하기 사상의 행렬을 쓰고, thm-properties-of-extension-degrees 의 증명(main.ptx:19199)도 기약 다항식 p 에 대하여 1, x̄, …, x^{deg(p)−1} 의 잉여류가 기저라는 것을 'as we have seen before' 라며 쓴다(19199 의 xref 는 provisional=\"empty\" 로 비어 있다). 그 증명은 main.ptx 에서 찾지 못했다(검색어 'companion', 'C(f', 'x^{n-1}', 'x^{\\deg', '\\deg(g)', 'dim_F', 'ov{x}', 'seen before', 'horner' 의 결과를 모두 열어 보았다). 이 항목은 나눗셈 정리로 (2), (3)을 증명하고, 기약 가정을 두지 않는다. 같은 나눗셈 정리의 길은 다항식환과 체 강의의 단순 대수적 확대 항목의 (3)이 F(α) 의 기저 1, α, …, α^{d−1} 에 쓴 것과 같다. (4)의 μ_X 는 출처가 F[x]-가군 M 위에 정의한 x 곱하기 사상 \\l_x(m) = xm(main.ptx:17744)을 M = F[x]/(f) 에 쓴 것이다. (4)의 (iii)의 앞 문장은 Canonical Forms 장, The Cayley-Hamilton Theorem 절의 Theorem 'Cayley-Hamilton Theorem'(thm-cayley-hamilton)의 증명이 'Note that' 이라며 쓰는 'a polynomial p(x) annihilates F[x]/(f_i(x)) if and only if f_i(x) divides p(x)'(main.ptx:18290)와 같은 내용이다. 부록 Qualifying Exams 의 January 2022 절 'Problem 9'(main.ptx:25162–25225)의 풀이는 𝔽_2[x]/(x^4 + x + 1) 의 원소를 차수가 4 보다 작은 다항식 16 개로 늘어놓는데, 이것은 (2)와 (3)을 쓴 셈이다. 예시 '실수 계수 X² + 1 로 나눈 몫환에서 좌표를 구하는 예'는 Field Extension Basics 절의 Example(exe-rxx21, main.ptx:19218–19227)과 같은 몫환 ℝ[x]/(x^2 + 1) 에서 x̄^2 = −1 을 본다. 호너 기저 (5)는 출처에 없는 이름이고, 출처는 표준기저 1, x, …, x^{deg−1} 만 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 나눈 나머지는 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 것이다. 주 아이디얼 $fF[X]$는 [[ideal|아이디얼]]의 것이고, 몫환과 잉여류 $g + I$, 그 덧셈과 곱셈은 [[quotient-ring|몫환]]의 것이다. $F$ 위의 벡터공간, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $L(V, V)$, 그 덧셈과 스칼라배, 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 거듭제곱 $X^k$는 환 $F[X]$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 선형사상에 다항식을 대입한 것 $h(T)$와 소멸 아이디얼 $I_T$, 최소다항식 $m_T$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다.

**설정.** $f \in F[X]$가 영다항식이 아니고 $n = \deg f$이며, $I = fF[X]$라 하자. $I$는 $F[X]$의 아이디얼이고, $F[X]/I$는 몫환이다. $h \in F[X]$가 $I$에 속하는 것은 정확히 $f \mid h$일 때이다.

1. (벡터공간) $c \in F$와 $g + I \in F[X]/I$에 대하여 $c(g + I)$를 몫환의 곱 $(\kappa(c) + I)(g + I)$로 정한다. 곧 $c(g + I) = cg + I$이다. 몫환의 덧셈과 이 스칼라배로 $F[X]/I$는 $F$ 위의 벡터공간이고, 영벡터는 $0 + I = I$이다.
2. (나머지) $g \in F[X]$를 $f$로 나눈 나머지를 $r$이라 하면 $g + I = r + I$이다. $r$, $r'$이 각각 영다항식이거나 차수가 $n$보다 작은 다항식이고 $r + I = r' + I$이면 $r = r'$이다. 특히 영다항식이거나 차수가 $n$보다 작은 다항식이 $I$에 속하면 그것은 영다항식이다.
3. (기저와 차원) $k \in \{1, \dots, n\}$마다 $k$번째 항이 $X^{k-1} + I$인 길이 $n$인 열 $1 + I, X + I, \dots, X^{n-1} + I$는 $F[X]/I$의 기저이다. 따라서 $F[X]/I$는 유한차원이고 $\dim_F F[X]/I = n = \deg f$이다. $g \in F[X]$를 $f$로 나눈 나머지가 $r$이면, 이 기저에 관한 $g + I$의 좌표는 $k$번째 항이 $\operatorname{coef}_{k-1}(r)$인 열이다. $n = 0$이면, 곧 $f$가 영이 아닌 상수 다항식이면, $F[X]/I = \{I\}$이고 기저는 빈 열이다.
4. (곱하기 사상) $h \in F[X]$에 대하여 모든 $g \in F[X]$에서 $g + I$에서의 값이 몫환의 곱 $(h + I)(g + I) = hg + I$인 함수 $F[X]/I \to F[X]/I$를 $\mu_h$로 쓰고 $h$를 **곱하는 사상**이라 한다.
   - (i) $\mu_h \in L(F[X]/I, F[X]/I)$이다. $h, h' \in F[X]$이고 $c \in F$이면 $\mu_{h + h'} = \mu_h + \mu_{h'}$, $\mu_{ch} = c\mu_h$, $\mu_{hh'} = \mu_h \circ \mu_{h'}$이고, $\mu_1$은 항등함수이다.
   - (ii) 모든 $h \in F[X]$에서 $\mu_h = h(\mu_X)$이다.
   - (iii) $\mu_h = o$인 것은 정확히 $f \mid h$일 때이다. 따라서 $I_{\mu_X} = fF[X]$이고, $f$가 모닉이면 $m_{\mu_X} = f$이다.
   - (iv) $\mu_h(1 + I) = h + I$이다. 따라서 $F[X]/I$의 모든 원소는 어떤 $h \in F[X]$에 대하여 $\mu_h(1 + I)$이다.
5. (호너 기저) $f$가 모닉이고 $n \ge 1$이라 하자. $k \in \{0, 1, \dots, n\}$마다 $a_k = \operatorname{coef}_k(f)$로 두고(따라서 $a_n = 1$)
   $$
   b_k = \sum_{i=0}^{n-k} a_{k+i}\, X^i
   $$
   로 둔다. 곧 $b_k = X^{n-k} + a_{n-1}X^{n-k-1} + \cdots + a_k$이다.
   - (i) $b_k$는 차수가 $n - k$인 모닉 다항식이고 $0 \le i \le n - k$에서 $\operatorname{coef}_i(b_k) = a_{k+i}$이다. $b_0 = f$이고 $b_n = 1$이다.
   - (ii) $k \in \{1, \dots, n\}$이면 $X b_k = b_{k-1} - a_{k-1}$이다. 따라서 $\mu_X(b_1 + I) = -a_0(b_n + I)$이고, $2 \le k \le n$이면 $\mu_X(b_k + I) = (b_{k-1} + I) - a_{k-1}(b_n + I)$이다.
   - (iii) $k$번째 항이 $b_k + I$인 길이 $n$인 열 $b_1 + I, \dots, b_n + I$는 $F[X]/I$의 기저이다. 이 기저를 $f$의 **호너 기저**(Horner basis)라 한다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, the coefficients $\operatorname{coef}_k$, constant polynomials $\kappa(c)$ with their reading convention, the indeterminate $X$ and divisibility $g \mid h$ are those of the entry on polynomial rings; degree $\deg$, leading coefficient and monic are those of the entry on the degree of a polynomial; the remainder of a division is that of the entry on the division algorithm for polynomials. The principal ideal $fF[X]$ is that of the entry on ideals, and quotient rings, cosets $g + I$ and their addition and multiplication are those of the entry on quotient rings. Vector spaces over $F$ and the summation sign $\sum$ are those of the entry on vector spaces over a field; bases are those of the entry on bases and coordinates over a field, finite-dimensionality and $\dim_F$ those of the entry on dimension over a field, linear maps those of the entry on linear maps over a field, and $L(V, V)$ with its addition, scalar multiplication and zero map $o$ those of the entry on matrices and linear maps over a field. Powers $X^k$ are those of the entry on finite products and powers in a commutative ring in the ring $F[X]$, and the polynomial $h(T)$ evaluated at a linear map, the annihilating ideal $I_T$ and the minimal polynomial $m_T$ are those of the entry on polynomials of linear maps over a field.

**Setting.** Let $f \in F[X]$ be a nonzero polynomial, $n = \deg f$, and $I = fF[X]$. $I$ is an ideal of $F[X]$, and $F[X]/I$ is the quotient ring. An element $h \in F[X]$ lies in $I$ exactly when $f \mid h$.

1. (Vector space) For $c \in F$ and $g + I \in F[X]/I$, define $c(g + I)$ to be the product $(\kappa(c) + I)(g + I)$ in the quotient ring; that is, $c(g + I) = cg + I$. With the addition of the quotient ring and this scalar multiplication, $F[X]/I$ is a vector space over $F$, whose zero vector is $0 + I = I$.
2. (Remainders) If $r$ is the remainder of $g \in F[X]$ divided by $f$, then $g + I = r + I$. If $r$, $r'$ are each the zero polynomial or a polynomial of degree less than $n$, and $r + I = r' + I$, then $r = r'$. In particular, a polynomial that is zero or of degree less than $n$ and lies in $I$ is the zero polynomial.
3. (Basis and dimension) The sequence $1 + I, X + I, \dots, X^{n-1} + I$ of length $n$, whose $k$th term is $X^{k-1} + I$ for $k \in \{1, \dots, n\}$, is a basis of $F[X]/I$. Hence $F[X]/I$ is finite-dimensional and $\dim_F F[X]/I = n = \deg f$. If $r$ is the remainder of $g \in F[X]$ divided by $f$, then the coordinates of $g + I$ with respect to this basis form the sequence whose $k$th term is $\operatorname{coef}_{k-1}(r)$. If $n = 0$, that is, if $f$ is a nonzero constant polynomial, then $F[X]/I = \{I\}$ and the basis is the empty sequence.
4. (Multiplication maps) For $h \in F[X]$, the function $F[X]/I \to F[X]/I$ whose value at $g + I$ is the product $(h + I)(g + I) = hg + I$ in the quotient ring, for all $g \in F[X]$, is written $\mu_h$ and called **multiplication by $h$**.
   - (i) $\mu_h \in L(F[X]/I, F[X]/I)$. If $h, h' \in F[X]$ and $c \in F$, then $\mu_{h + h'} = \mu_h + \mu_{h'}$, $\mu_{ch} = c\mu_h$ and $\mu_{hh'} = \mu_h \circ \mu_{h'}$, and $\mu_1$ is the identity function.
   - (ii) $\mu_h = h(\mu_X)$ for every $h \in F[X]$.
   - (iii) $\mu_h = o$ exactly when $f \mid h$. Hence $I_{\mu_X} = fF[X]$, and if $f$ is monic then $m_{\mu_X} = f$.
   - (iv) $\mu_h(1 + I) = h + I$. Hence every element of $F[X]/I$ is $\mu_h(1 + I)$ for some $h \in F[X]$.
5. (The Horner basis) Let $f$ be monic and $n \ge 1$. For $k \in \{0, 1, \dots, n\}$ put $a_k = \operatorname{coef}_k(f)$ (so $a_n = 1$) and
   $$
   b_k = \sum_{i=0}^{n-k} a_{k+i}\, X^i,
   $$
   that is, $b_k = X^{n-k} + a_{n-1}X^{n-k-1} + \cdots + a_k$.
   - (i) $b_k$ is a monic polynomial of degree $n - k$ with $\operatorname{coef}_i(b_k) = a_{k+i}$ for $0 \le i \le n - k$. $b_0 = f$ and $b_n = 1$.
   - (ii) For $k \in \{1, \dots, n\}$, $X b_k = b_{k-1} - a_{k-1}$. Hence $\mu_X(b_1 + I) = -a_0(b_n + I)$, and $\mu_X(b_k + I) = (b_{k-1} + I) - a_{k-1}(b_n + I)$ for $2 \le k \le n$.
   - (iii) The sequence $b_1 + I, \dots, b_n + I$ of length $n$, whose $k$th term is $b_k + I$, is a basis of $F[X]/I$. This basis is called the **Horner basis** of $f$.
:::

## 직관

$f$로 나눈 몫환에서는 $f$의 배수가 모두 $0$이 됩니다. 그래서 어떤 다항식이든 $f$로 나눈 나머지로 바꿔 생각할 수 있고((2)), 나머지는 차수가 $n$보다 작으니 $1, X, \dots, X^{n-1}$의 일차결합입니다. 차수가 $n$보다 작은 영이 아닌 다항식은 차수가 $n$인 $f$의 배수일 수 없으므로, 그 일차결합이 $0$이 되는 것은 계수가 모두 $0$일 때뿐입니다. 이것이 (3)의 기저입니다. 이 논법에 $f$가 기약이라는 가정은 쓰이지 않습니다. $f$가 기약이 아니면 몫환은 체가 아니지만 벡터공간으로서의 차원은 여전히 $\deg f$입니다.

몫환의 원소에 $X$를 곱하는 것은 $F$ 위의 선형사상 $\mu_X$이고, $h$를 곱하는 것은 $h$의 계수와 $X$를 거듭 곱하는 것의 일차결합이므로 $h(\mu_X)$입니다((4)의 (ii)). $\mu_h$가 영사상인지는 $1 + I$에 곱해 보면 바로 압니다. $\mu_h(1 + I) = h + I$이기 때문입니다. 그래서 $\mu_X$에 대입해 영이 되는 다항식은 정확히 $f$의 배수이고, $f$가 모닉이면 $\mu_X$의 최소다항식은 $f$ 자신입니다.

호너 기저는 $f$의 계수를 위에서부터 잘라 낸 다항식들입니다. $b_k$에 $X$를 곱하면 한 단계 긴 $b_{k-1}$에서 상수항 $a_{k-1}$만 빠진 것이 되므로, $X$를 곱하는 일이 "앞 번호의 기저 벡터로 옮기고 마지막 기저 벡터 $b_n + I = 1 + I$의 배를 빼는 것"으로 적힙니다. $b_0 = f$는 몫환에서 $0$이므로 첫째 벡터는 마지막 벡터의 배로만 갑니다.

## 증명

:::idea
나눗셈 정리로 모든 잉여류를 나머지의 잉여류로 바꾼다. 차수가 $n$보다 작은 영이 아닌 다항식은 $f$로 나누어떨어지지 않으므로 표준기저의 일차독립이 나온다. 곱하는 사상은 몫환의 곱으로 정의되어 있으므로 환의 법칙이 그대로 선형성과 곱의 보존이 된다. 호너 기저의 성질은 계수를 비교해 얻는다.
:::

:::hint
$r - r'$이 $f$의 배수이고 영다항식이거나 차수가 $n$보다 작다면, $r - r'$을 $f$로 나눈 몫과 나머지는 무엇인가?
:::

:::hint
호너 기저의 일차독립은 $\sum_{k=1}^{n} c_k b_k = 0$에서 $X^{n-1}$, $X^{n-2}$, …의 계수를 차례로 본다. $X^{n-j}$의 계수에는 $k \le j$인 $b_k$만 들어온다.
:::

:::proof
**쓰는 사실.** "다항식환의 (n)", "몫환의 (n)", "나눗셈의 (n)", "차수의 (n)", "합의 (n)"은 차례로 [[polynomial-ring|다항식환]], [[quotient-ring|몫환]], [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]], [[degree-of-a-polynomial|다항식의 차수]], [[finite-sums-in-a-ring|환의 유한 합]]의 (n)이다. 몫환의 (2), (4)의 (i)에 의해 $F[X]/I$는 몫환의 덧셈과 곱셈으로 가환환이고, 다항식환의 (1)에 의해 $F[X]$는 단위원 $\kappa(1) = 1$을 갖는 가환환이다. 몫환의 (3)에 의해 $g + I = g' + I$인 것은 정확히 $g - g' \in I$일 때이다. [[ideal|아이디얼]]의 (6)의 (i)에 의해 $I = \{fs : s \in F[X]\}$는 아이디얼이고, $F[X]$가 가환환이므로 $h \in I$인 것은 정확히 어떤 $s$에서 $h = fs$일 때, 곧 다항식환의 (6)의 뜻에서 $f \mid h$일 때이다. 정수의 순서와 계산은 [[well-ordering-principle]]의 진술의 (Z5)–(Z7)과 거기서 받아들인 계산 법칙, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]의 것이다.

**1의 증명.** $(\kappa(c) + I)(g + I)$는 몫환의 곱이므로 잉여류 $g + I$만으로 정해지고, 몫환의 (2)에 의해 $\kappa(c)g + I$이며 다항식환의 (3)의 (iv)에 의해 $cg + I$로 쓴다. 몫환의 덧셈으로 $F[X]/I$는 아벨군이고 영은 $0 + I = I$이다(몫환의 (3)). [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건 (i)–(iv)를 확인한다. $\alpha, \beta \in F$, $u = g + I$, $v = g' + I$라 하자. 다항식환의 (3)의 (i)에 의해 $\kappa$는 환 준동형이고 $\kappa(1) = 1$이다. (i) $\alpha(\beta v) = (\kappa(\alpha) + I)\bigl((\kappa(\beta) + I)v\bigr) = (\kappa(\alpha)\kappa(\beta) + I)v = (\kappa(\alpha\beta) + I)v = (\alpha\beta)v$이다(몫환의 곱의 결합법칙과 몫환의 (2)). (ii) $\kappa(\alpha + \beta) + I = (\kappa(\alpha) + I) + (\kappa(\beta) + I)$이므로 몫환의 분배법칙에 의해 $(\alpha + \beta)v = \alpha v + \beta v$이다. (iii) 분배법칙에 의해 $\alpha(u + v) = \alpha u + \alpha v$이다. (iv) $1v = \kappa(1)g' + I = g' + I = v$이다.

**2의 증명.** $f \ne 0$이므로 나눗셈의 (2)에 의해 $g = qf + r$이고 $r = 0$이거나 $\deg r < n$인 $q$, $r$이 정확히 한 쌍 있다. $g - r = fq \in I$이므로 $g + I = r + I$이다. 이제 $r$, $r'$이 둘 다 영다항식이거나 차수가 $n$보다 작고 $r + I = r' + I$라 하자. $d = r - r'$은 $I$에 속하고, 차수의 (1)과 (3)에 의해 $d = 0$이거나 $\deg d < n$이다. 나눗셈의 (4)에 의해 $d$를 $f$로 나눈 나머지는 $d$ 자신이고, 나눗셈의 (3)에 의해 $f \mid d$이므로 그 나머지는 $0$이다. 따라서 $d = 0$, 곧 $r = r'$이다. $r' = 0$으로 두면 마지막 문장이 된다.

**3의 증명.** 몫환의 (5)에 의해 $g$에 $g + I$를 대응시키는 함수 $\pi$는 덧셈군의 준동형이고, (1)에 의해 $\pi(cg) = c\pi(g)$이다. 따라서 합의 (7)에 의해, $0 \le k \le n - 1$에서 정해진 $c_k \in F$에 대하여
$$
\pi\Bigl(\sum_{k=0}^{n-1} c_k X^k\Bigr) = \sum_{k=0}^{n-1} c_k\,(X^k + I)
$$
이다(오른쪽의 합은 $F[X]/I$에서의 합이고, 합의 (5)로 번호를 옮기면 위의 열의 일차결합이다). *생성.* $g$를 $f$로 나눈 나머지를 $r$이라 하면 (2)에 의해 $g + I = r + I$이다. $r = 0$이거나 $\deg r \le n - 1$이므로 차수의 (1)에 의해 $r = \sum_{k=0}^{n-1} \operatorname{coef}_k(r) X^k$이고($n = 0$이면 $r = 0$이고 오른쪽은 빈 합), 위 식에 의해 $g + I = \sum_{k=0}^{n-1} \operatorname{coef}_k(r)(X^k + I)$이다. *일차독립.* $\sum_{k=0}^{n-1} c_k (X^k + I) = I$이면 위 식에 의해 $u = \sum_{k=0}^{n-1} c_k X^k$는 $I$에 속한다. 다항식환의 (5)의 (i)과 차수의 (1)에 의해 $u = 0$이거나 $\deg u \le n - 1$이므로 (2)의 마지막 문장에 의해 $u = 0$이고, 다항식환의 (5)의 (iii)에 의해 모든 $c_k = 0$이다. 따라서 이 열은 기저이고 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_F F[X]/I = n$이다. 좌표의 문장은 [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)의 유일성과 생성에서 얻은 식이다. $n = 0$이면 모든 $g$에서 $r = 0$이므로 $g + I = I$이고, 빈 열이 기저이다(체 위의 기저와 좌표의 (2)).

**4의 증명.** (i) $\mu_h(g + I)$는 몫환의 곱이므로 잘 정해진다. 몫환의 분배법칙에 의해 $\mu_h(u + v) = \mu_h(u) + \mu_h(v)$이고, 몫환의 곱의 결합법칙과 가환성에 의해 $\mu_h\bigl((\kappa(c) + I)u\bigr) = (\kappa(c) + I)\bigl((h + I)u\bigr)$, 곧 $\mu_h(cu) = c\mu_h(u)$이다. 따라서 $\mu_h$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 뜻에서 선형사상이다. $(h + h') + I = (h + I) + (h' + I)$와 분배법칙에서 $\mu_{h + h'} = \mu_h + \mu_{h'}$이고, $ch + I = (\kappa(c) + I)(h + I)$와 결합법칙에서 $\mu_{ch}(u) = c\mu_h(u)$이며, $hh' + I = (h + I)(h' + I)$와 결합법칙에서 $\mu_{hh'}(u) = \mu_h(\mu_{h'}(u))$이다. $\mu_1(g + I) = g + I$이다.

(ii) [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 거듭제곱의 정의와 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $(\mu_X)^0 = \mu_1 = \mu_{X^0}$이고, $(\mu_X)^k = \mu_{X^k}$이면 (i)에 의해 $(\mu_X)^{k+1} = \mu_{X^k} \circ \mu_X = \mu_{X^k X} = \mu_{X^{k+1}}$이다. 따라서 [[mathematical-induction|귀납법]]에 의해 모든 $k$에서 $(\mu_X)^k = \mu_{X^k}$이다. $h$의 계수가 $N$보다 큰 번호에서 $0$이면 다항식환의 (5)의 (ii)에 의해 $h = \sum_{k=0}^{N} \operatorname{coef}_k(h) X^k$이고, (i)에 의해 $h'$에 $\mu_{h'}$를 대응시키는 함수는 덧셈군의 준동형이며 스칼라배를 지키므로, 합의 (7)에 의해 $\mu_h = \sum_{k=0}^{N} \operatorname{coef}_k(h)\, \mu_{X^k} = \sum_{k=0}^{N} \operatorname{coef}_k(h)\,(\mu_X)^k = h(\mu_X)$이다.

(iii) $\mu_h = o$이면 $h + I = \mu_h(1 + I) = I$이므로 $h \in I$, 곧 $f \mid h$이다. 거꾸로 $f \mid h$이면 $h \in I$이고, 아이디얼의 흡수에 의해 모든 $g$에서 $hg \in I$이므로 $\mu_h(g + I) = I$이다. 따라서 (ii)에 의해 $h(\mu_X) = o$인 것은 정확히 $f \mid h$일 때이고, $I_{\mu_X} = I = fF[X]$이다. (3)에 의해 $F[X]/I$는 유한차원이므로, $f$가 모닉이면 체 위의 선형사상에 다항식 대입의 (9)의 (ii)의 유일성에 의해 $m_{\mu_X} = f$이다.

(iv) $\mu_h(1 + I) = h \cdot 1 + I = h + I$이고, $F[X]/I$의 원소는 모두 어떤 $h$의 잉여류 $h + I$이다.

**5의 증명.** (i) 다항식환의 (5)의 (i)에 의해 $0 \le i \le n - k$에서 $\operatorname{coef}_i(b_k) = a_{k+i}$이고 $i > n - k$에서 $\operatorname{coef}_i(b_k) = 0$이다. $\operatorname{coef}_{n-k}(b_k) = a_n = 1$이므로 차수의 (1)에 의해 $b_k$는 차수가 $n - k$인 모닉 다항식이다. $k = 0$이면 모든 $i \le n$에서 $\operatorname{coef}_i(b_0) = a_i = \operatorname{coef}_i(f)$이고 $i > n$에서 둘 다 $0$이므로(차수의 (1)) $b_0 = f$이다. $k = n$이면 $b_n = a_n X^0 = 1$이다.

(ii) $1 \le k \le n$이라 하자. 다항식환의 (4)의 (i)에 의해 $\operatorname{coef}_0(Xb_k) = 0$이고 $i \ge 1$에서 $\operatorname{coef}_i(Xb_k) = \operatorname{coef}_{i-1}(b_k)$이다. $1 \le i \le n - k + 1$이면 이것은 $a_{k + i - 1} = \operatorname{coef}_i(b_{k-1})$이고, $i > n - k + 1$이면 둘 다 $0$이다. $\operatorname{coef}_0(b_{k-1}) = a_{k-1}$이다. 따라서 다항식환의 (2)에 의해 $b_{k-1} - Xb_k$는 $\operatorname{coef}_0$이 $a_{k-1}$이고 나머지 계수가 $0$이며, 다항식환의 (3)의 (ii)에 의해 상수 다항식 $a_{k-1}$이다. 곧 $Xb_k = b_{k-1} - a_{k-1}$이다. 잉여류를 취하면 $\mu_X(b_k + I) = (b_{k-1} + I) - a_{k-1}(1 + I)$이고, $b_n = 1$이며, $k = 1$이면 $b_0 = f \in I$이므로 $b_0 + I = I$이다.

(iii) $c_1, \dots, c_n \in F$이고 $\sum_{k=1}^{n} c_k (b_k + I) = I$라 하자. 3의 증명에서처럼 $u = \sum_{k=1}^{n} c_k b_k$는 $I$에 속한다. $k \ge 1$이면 (i)에 의해 $i \ge n$에서 $\operatorname{coef}_i(b_k) = 0$이므로, 다항식환의 (2)와 (3)의 (iii)에 의해 모든 $i$에서 $\operatorname{coef}_i(u) = \sum_{k=1}^{n} c_k \operatorname{coef}_i(b_k)$이고, $i \ge n$이면 이 합의 모든 항이 $0$이므로 합의 (6)의 (iv)에 의해 $\operatorname{coef}_i(u) = 0$이다. 차수의 (1)에 의해 $u = 0$이거나 $\deg u \le n - 1$이므로 (2)에 의해 $u = 0$이다. 이제 $j = 1, \dots, n$에 대한 강한 귀납법으로 $c_j = 0$을 보인다. $k < j$에서 $c_k = 0$이라 하자. $\operatorname{coef}_{n-j}(b_k)$는 $k \le j$이면 (i)에 의해 $a_{k + n - j}$이고 $k > j$이면 $n - j > n - k$이므로 $0$이다. 따라서 $k \ne j$인 모든 $k$에서 $c_k \operatorname{coef}_{n-j}(b_k) = 0$이고, 합의 (6)의 (v)에 의해
$$
0 = \operatorname{coef}_{n-j}(u) = c_j a_n = c_j
$$
이다. 따라서 이 열은 일차독립이고, 길이가 $n = \dim_F F[X]/I$이므로 [[basis-extension-over-a-field|체 위의 기저의 확장과 축소]]의 (3)에 의해 기저이다.
:::

## 예시와 반례

:::example[실수 계수 X² + 1 로 나눈 몫환에서 좌표를 구하는 예]
$F = \mathbb{R}$([[field|가역원과 체]]의 (4))이고 $f = X^2 + 1$, $I = f\mathbb{R}[X]$라 합니다. $n = 2$이므로 (3)에 의해 $1 + I, X + I$가 $\mathbb{R}[X]/I$의 기저입니다. $g = X^5 + X$를 $f$로 나누면 $\mathbb{R}[X]$에서
$$
\begin{aligned}
(X^2 + 1)(X^3 - X) &= X^5 - X^3 \\
&\quad + X^3 - X \\
&= X^5 - X
\end{aligned}
$$
이므로 $g = (X^2 + 1)(X^3 - X) + 2X$이고 나머지는 $2X$입니다. 따라서 (2), (3)에 의해 $g + I = 2(X + I)$이고, 좌표는 $(0, 2)$입니다. 곱하는 사상으로 보면 $\mu_X(1 + I) = X + I$이고 $\mu_X(X + I) = X^2 + I = -1 + I$이므로, $\mu_X$를 두 번 하면 $1 + I$가 $-(1 + I)$로 갑니다. 이것은 (4)의 (ii)의 $\mu_{X^2} = (\mu_X)^2$와 $X^2 + I = -1 + I$가 맞는다는 것입니다.
:::

:::example[기약이 아닌 X² 로 나눈 몫환]
$f = X^2 \in \mathbb{R}[X]$이고 $I = X^2\mathbb{R}[X]$라 합니다. $X^2$는 $X \cdot X$로 인수분해되어 기약이 아니지만 (3)에 의해 $1 + I, X + I$가 기저이고 차원은 $2$입니다. $\mu_X(1 + I) = X + I$이고 $\mu_X(X + I) = X^2 + I = I$이므로 $\mu_X \ne o$이지만 $(\mu_X)^2 = \mu_{X^2} = o$입니다((4)의 (i), (iii)). (4)의 (iii)에 의해 $\mu_X$의 최소다항식은 $X^2$입니다. 몫환에서 $(X + I)(X + I) = I$이고 $X + I \ne I$이므로 이 몫환은 영이 아닌 두 원소의 곱이 $0$인 환이고, 체는 정역이므로([[field|가역원과 체]]의 (3)) 체가 아닙니다.
:::

:::example[삼차 모닉 다항식의 호너 기저]
$f = X^3 - 2X + 5 \in \mathbb{R}[X]$라 하면 $a_0 = 5$, $a_1 = -2$, $a_2 = 0$, $a_3 = 1$이고, (5)의 정의에 의해
$$
b_1 = X^2 - 2, \quad b_2 = X, \quad b_3 = 1
$$
입니다. (5)의 (ii)를 확인하면 $Xb_1 = X^3 - 2X = f - 5$이므로 $\mu_X(b_1 + I) = -5(b_3 + I)$이고, $Xb_2 = X^2 = b_1 + 2$이므로 $\mu_X(b_2 + I) = (b_1 + I) + 2(b_3 + I)$이며, $Xb_3 = X = b_2$이므로 $\mu_X(b_3 + I) = b_2 + I$입니다. 셋째 식의 계수 $-a_2$는 $0$입니다.
:::

## 확인 질문

:::check[$f$가 영이 아닌 상수 다항식이면 $F[X]/fF[X]$는 어떤 벡터공간인가?]
영벡터 하나뿐인 공간 $\{I\}$입니다. $n = \deg f = 0$이므로 (3)의 마지막 문장에 의해 $F[X]/I = \{I\}$이고 기저는 빈 열입니다. 실제로 $f = c \ne 0$이면 $c$는 $F$의 가역원이라 모든 $g$가 $g = c(c^{-1}g)$로 $f$의 배수이므로 $I = F[X]$입니다.
:::

:::check[$f$가 차수 $n \ge 1$인 모닉 다항식일 때 호너 기저의 마지막 벡터 $b_n + I$를 $\mu_X$로 몇 번 옮기면 $f$와 관련된 무엇이 보이는가?]
$b_n + I = 1 + I$이므로 (4)의 (iv)에 의해 $h(\mu_X)(b_n + I) = \mu_h(1 + I) = h + I$입니다. 따라서 $h(\mu_X)$가 $b_n + I$를 영벡터로 보내는 것은 정확히 $h \in I$, 곧 $f \mid h$일 때입니다. 특히 $(\mu_X)^k(b_n + I) = X^k + I$($k = 0, \dots, n - 1$)는 (3)의 표준기저이고, $k = n$에서 처음으로 그 앞의 것들의 일차결합 $X^n + I = -(a_0 + a_1X + \cdots + a_{n-1}X^{n-1}) + I$가 됩니다.
:::

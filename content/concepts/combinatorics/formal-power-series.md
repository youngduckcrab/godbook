---
title: 형식적 멱급수환
title_en: Ring of Formal Power Series
aliases: [형식적 멱급수, 생성급수, 형식적 멱급수의 계수, formal power series, ring of formal power series, generating series]
kind: definition
field: combinatorics
msc: ["13F25"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 형식적 멱급수를 0 이상인 정수에서 R 로의 함수로 정의하고, 계수별 합과 합성곱으로 R[[X]] 가 단위원을 갖는 가환환임을 보인다. 다항식환 R[X] 는 유한 개의 계수만 0 이 아닌 형식적 멱급수 전체로서 R[[X]] 의 부분환이다. 수렴은 묻지 않는다.
requires: [set, subset, function, cartesian-product, power-set, binary-operation, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, group, group-homomorphism, ring, ring-basic-properties, subring, ring-homomorphism, ring-examples, integers-modulo-n, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring]
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 절 머리 글, source/sec_addtops-genfun.ptx:5–110; Example 6.1.1, source/sec_addtops-genfun.ptx:48–78; 'Building Generating Functions' 소절, source/sec_addtops-genfun.ptx:111–278 가운데 128–134, 144–152, '1,2,3,…' 묶음 글 263–269, 222–240; 'Multiplication and Partial Sums' 소절, source/sec_addtops-genfun.ptx:461–546"
    checked: original
    note: "출처는 생성급수(generating series)를 미적분의 멱급수처럼 c_0 + c_1x + c_2x² + ⋯ 꼴의 '무한 다항식'으로 쓰고, 그 계수의 수열을 생성급수가 만드는 수열이라 한다(5–110). 145–152 는 1 + x + x² + ⋯ = 1/(1 − x) 가 미적분에서는 |x| < 1 에서만 참이지만 'we don't care', x 에 아무것도 대입하지 않는다고 적는다. 이 사이트는 이것을 수렴과 상관없는 대상으로 정의하기 위해, 다항식환과 체의 다항식환 R[X] 와 같은 방식으로 계수 함수 {n ∈ ℤ : 0 ≤ n} → R 를 형식적 멱급수라 하고 합과 곱(출처 'Multiplication and Partial Sums' 소절의 곱과 같은 계수 식)을 정의해 환의 공리를 증명한다. '형식적 멱급수'(formal power series)와 기호 R[[X]] 는 출처에 나오지 않는다(검색어 formal, indeterminate, ring of — 원본 전체에서 formal 은 '형식적 증명'의 뜻으로만 나온다). 급수와 멱급수 강의의 멱급수는 실수 x 에서 수렴하는 급수로 정한 함수이고, 이 항목의 형식적 멱급수는 계수의 함수 자체이므로 다른 대상이다. 예시 '계수가 모두 1 인 급수와 1 − X 의 곱'은 출처 128–134 가 '곱하고 옮겨서 빼는' 계산으로 (1 − x)S = 1 을 얻는 것과 같은 발상이다. 예시 '같은 계수의 두 표기'의 3 + 8X² + X³ 꼴은 출처 Example 6.1.1 의 생성급수와 같은 꼴이고, 같은 예시의 Σ (n + 1)Xⁿ 은 출처 '1,2,3,…' 묶음 글(263–269)의 1, 2, 3, 4, … 의 생성급수와 같은 대상이다. 확인 질문 '$\\operatorname{coef}_5(X^2 f)$를 $f$의 계수로 나타내면?'은 x 를 곱해 수열을 한 칸 옮기는 출처 222–240 과, x²/(1 − x − x²) 이 0, 0, 1, 1, 2, 3, … 을 만든다는 6.1 Exercises 13번 첫째(source/exercises/addtops-genfun.ptx:262–293)와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처에 형식적 멱급수와 역원이 없다는 메모를 원본 검색으로 대조). 자기 검토에서 근거 없는 직관 문장 1건, 용어 1건, 같은 글자의 두 뜻 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. $0$, $1$, $-a$, $a - b$, 곱 $ab$는 [[ring|환]]의 표기이고, 합의 기호 $\sum_{k=m}^{n}$과 빈 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 다항식환 $R[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$, 부정원 $X$와 읽는 약속은 [[polynomial-ring|다항식환]]의 것이다. $0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$으로 쓴다.

**형식적 멱급수.** 함수 $f : \mathbb{Z}_{\ge 0} \to R$를 **$R$ 위의 형식적 멱급수**(formal power series over $R$)라 하고, $f$의 $n$에서의 값을 $f$의 **$n$차 계수**라 하여 $\operatorname{coef}_n(f)$로 쓴다. $\operatorname{coef}_0(f)$를 $f$의 **상수항**(constant term)이라 한다. $R$ 위의 형식적 멱급수 전체의 집합을 $R[[X]]$로 쓴다. 함수의 같음에 의해 두 형식적 멱급수가 같은 것은 정확히 $0$ 이상인 모든 정수 $n$에서 계수가 같을 때이다. 모든 계수가 $0$인 형식적 멱급수를 **영급수**라 한다.

**합과 곱.** $f, g \in R[[X]]$에 대하여 $f + g$와 $fg$는 $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
&\operatorname{coef}_n(f + g) = \operatorname{coef}_n(f) + \operatorname{coef}_n(g), \\
&\operatorname{coef}_n(fg) \\
&\quad = \sum_{k=0}^{n} \operatorname{coef}_k(f) \operatorname{coef}_{n-k}(g)
\end{aligned}
$$
인 형식적 멱급수이다.

다음이 성립한다. 아래에서 $f$, $g$, $h$는 $R[[X]]$의 원소이고 $n$, $j$, $N$은 $0$ 이상인 정수이다.

1. (가환환) $(R[[X]], +, \cdot)$는 단위원을 갖는 가환환이다. 그 $0$은 영급수이고, $f$의 덧셈의 역원 $-f$는 모든 $n$에서 $\operatorname{coef}_n(-f) = -\operatorname{coef}_n(f)$인 형식적 멱급수이며, 단위원은 상수항이 $1$이고 나머지 계수가 $0$인 형식적 멱급수이다. 이후 $R[[X]]$에는 [[ring|환]]의 표기를 쓰고, 유한 합과 거듭제곱은 환 $R[[X]]$에서의 것이다.
2. (계수를 취하는 사상) $f$에 $\operatorname{coef}_n(f)$를 대응시키는 함수 $R[[X]] \to R$은 덧셈군 사이의 [[group-homomorphism|군 준동형]]이다. 따라서 $\operatorname{coef}_n(f - g) = \operatorname{coef}_n(f) - \operatorname{coef}_n(g)$이고, $m - 1 \le l$인 정수 $m$, $l$과 $m \le i \le l$에서 정해진 $g_i \in R[[X]]$에 대하여 $\operatorname{coef}_n\bigl(\sum_{i=m}^{l} g_i\bigr) = \sum_{i=m}^{l} \operatorname{coef}_n(g_i)$이다.
3. (다항식환은 부분환이다)
   - (i) $R[X] \subseteq R[[X]]$이다. 곧 $R$ 위의 다항식은 형식적 멱급수이고, 다항식으로서의 계수와 형식적 멱급수로서의 계수는 같다. 형식적 멱급수 $f$가 $R[X]$에 속하는 것은 정확히 어떤 $0$ 이상인 정수 $N$이 있어 $n > N$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$일 때이다.
   - (ii) $R[X]$는 환 $R[[X]]$의 부분환이다. 두 다항식의 합, 차, 곱, 덧셈의 역원과 다항식의 거듭제곱은 $R[X]$에서 계산한 것과 $R[[X]]$에서 계산한 것이 같고, $R[X]$의 단위원 $\kappa(1)$은 $R[[X]]$의 단위원이다.
   - (iii) (읽는 약속) 따라서 상수 다항식 $\kappa(c)$($c \in R$)와 부정원 $X$, 그 거듭제곱 $X^j$는 $R[[X]]$의 원소이고, [[polynomial-ring|다항식환]]의 (3)의 (iv)의 읽는 약속을 $R[[X]]$에도 쓴다. 곧 $R[[X]]$의 원소가 와야 할 자리에 $R$의 원소 $c$를 쓰면 $\kappa(c)$를 뜻한다.
4. (상수배와 $X$의 거듭제곱 곱하기) $c \in R$이면 모든 $n$에서 $\operatorname{coef}_n(cf) = c\operatorname{coef}_n(f)$이다. $n \ge j$이면 $\operatorname{coef}_n(X^j f) = \operatorname{coef}_{n-j}(f)$이고, $n < j$이면 $\operatorname{coef}_n(X^j f) = 0$이다.
5. (계수로 쓴 꼴과 잘라 낸 다항식)
   - (i) $0$ 이상인 정수 $n$마다 $a_n \in R$이 정해져 있으면 $\operatorname{coef}_n(f) = a_n$인 형식적 멱급수 $f$가 정확히 하나 있다. 이것을 $\sum_{n \ge 0} a_n X^n$으로 쓴다. 이 기호는 무한히 많은 항의 합이 아니라 계수가 $a_n$인 형식적 멱급수의 이름이다.
   - (ii) $f$의 **$N$차까지 잘라 낸 다항식**(truncation)을 $\sum_{k=0}^{N} \operatorname{coef}_k(f) X^k \in R[X]$로 정한다. 이 다항식의 $n$차 계수는 $n \le N$이면 $\operatorname{coef}_n(f)$이고 $n > N$이면 $0$이다.
   - (iii) $f$, $g$가 $n \le N$인 모든 $n$에서 계수가 같으면 $fh$와 $gh$도 $n \le N$인 모든 $n$에서 계수가 같다. 특히 $fg$의 $n$차 계수($n \le N$)는 $f$, $g$를 $N$차까지 잘라 낸 두 다항식의 곱의 $n$차 계수와 같다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ (in the sense of rings). The elements $0$, $1$, $-a$, $a - b$ and products $ab$ are written as in the entry on rings, the summation symbol $\sum_{k=m}^{n}$ and the empty sum as in the entry on finite sums in a ring, and powers as in the entry on finite products and powers in a commutative ring. The polynomial ring $R[X]$, coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$, the indeterminate $X$ and the reading convention are as in the entry on polynomial rings. Write $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ for the set of all integers at least $0$.

**Formal power series.** A function $f : \mathbb{Z}_{\ge 0} \to R$ is called a **formal power series over $R$**; the value of $f$ at $n$ is called the **coefficient of degree $n$** of $f$ and written $\operatorname{coef}_n(f)$. $\operatorname{coef}_0(f)$ is called the **constant term** of $f$. The set of all formal power series over $R$ is written $R[[X]]$. By equality of functions, two formal power series are equal exactly when their coefficients agree for every integer $n \ge 0$. The formal power series all of whose coefficients are $0$ is called the **zero series**.

**Sums and products.** For $f, g \in R[[X]]$, $f + g$ and $fg$ are the formal power series with, for every integer $n \ge 0$,
$$
\begin{aligned}
&\operatorname{coef}_n(f + g) = \operatorname{coef}_n(f) + \operatorname{coef}_n(g), \\
&\operatorname{coef}_n(fg) \\
&\quad = \sum_{k=0}^{n} \operatorname{coef}_k(f) \operatorname{coef}_{n-k}(g).
\end{aligned}
$$

The following hold. Below, $f$, $g$, $h$ are elements of $R[[X]]$ and $n$, $j$, $N$ are integers at least $0$.

1. (Commutative ring) $(R[[X]], +, \cdot)$ is a commutative ring with unity. Its $0$ is the zero series, the additive inverse $-f$ of $f$ is the formal power series with $\operatorname{coef}_n(-f) = -\operatorname{coef}_n(f)$ for all $n$, and the unity is the formal power series with constant term $1$ and all other coefficients $0$. From now on the notation of rings is used for $R[[X]]$, and finite sums and powers are taken in the ring $R[[X]]$.
2. (Taking coefficients) The function $R[[X]] \to R$ sending $f$ to $\operatorname{coef}_n(f)$ is a group homomorphism of additive groups. Hence $\operatorname{coef}_n(f - g) = \operatorname{coef}_n(f) - \operatorname{coef}_n(g)$, and for integers $m$, $l$ with $m - 1 \le l$ and $g_i \in R[[X]]$ given for $m \le i \le l$, $\operatorname{coef}_n\bigl(\sum_{i=m}^{l} g_i\bigr) = \sum_{i=m}^{l} \operatorname{coef}_n(g_i)$.
3. (The polynomial ring is a subring)
   - (i) $R[X] \subseteq R[[X]]$. That is, every polynomial over $R$ is a formal power series, and its coefficients as a polynomial and as a formal power series are the same. A formal power series $f$ belongs to $R[X]$ exactly when there is an integer $N \ge 0$ with $\operatorname{coef}_n(f) = 0$ for all $n > N$.
   - (ii) $R[X]$ is a subring of the ring $R[[X]]$. Sums, differences, products and additive inverses of polynomials, and powers of a polynomial, are the same whether computed in $R[X]$ or in $R[[X]]$, and the unity $\kappa(1)$ of $R[X]$ is the unity of $R[[X]]$.
   - (iii) (Reading convention) Hence the constant polynomials $\kappa(c)$ ($c \in R$), the indeterminate $X$ and its powers $X^j$ are elements of $R[[X]]$, and the reading convention of (3)(iv) of the entry on polynomial rings is also used in $R[[X]]$: an element $c$ of $R$ written where an element of $R[[X]]$ is expected means $\kappa(c)$.
4. (Multiplying by a constant and by a power of $X$) If $c \in R$, then $\operatorname{coef}_n(cf) = c\operatorname{coef}_n(f)$ for all $n$. If $n \ge j$, then $\operatorname{coef}_n(X^j f) = \operatorname{coef}_{n-j}(f)$, and if $n < j$, then $\operatorname{coef}_n(X^j f) = 0$.
5. (Writing by coefficients, truncations)
   - (i) If $a_n \in R$ is given for every integer $n \ge 0$, there is exactly one formal power series $f$ with $\operatorname{coef}_n(f) = a_n$. It is written $\sum_{n \ge 0} a_n X^n$. This symbol is not a sum of infinitely many terms but a name for the formal power series with coefficients $a_n$.
   - (ii) The **truncation of $f$ at degree $N$** is the polynomial $\sum_{k=0}^{N} \operatorname{coef}_k(f) X^k \in R[X]$. Its coefficient of degree $n$ is $\operatorname{coef}_n(f)$ if $n \le N$ and $0$ if $n > N$.
   - (iii) If $f$ and $g$ have the same coefficients for all $n \le N$, then so do $fh$ and $gh$. In particular, the coefficient of degree $n$ ($n \le N$) of $fg$ equals the coefficient of degree $n$ of the product of the truncations of $f$ and $g$ at degree $N$.
:::

## 직관

수열 $a_0, a_1, a_2, \dots$를 $a_0 + a_1 X + a_2 X^2 + \cdots$처럼 "끝없는 다항식"으로 적으면, 수열의 합과 곱을 다항식처럼 계산할 수 있습니다. 다항식의 곱에서 $X^n$의 계수가 $\sum_{k} a_k b_{n-k}$인 것처럼, 이 곱의 $n$차 계수도 처음 $n + 1$개의 계수만으로 계산됩니다. 그래서 항이 끝없이 많아도 계수 하나하나는 유한 합이고, 수렴을 따질 일이 없습니다.

비유하자면 형식적 멱급수는 "번호가 붙은 칸이 끝없이 이어진 장부"입니다. $n$번째 칸에 $X^n$의 계수가 적혀 있고, 덧셈은 칸끼리 더하는 것, 곱셈은 번호의 합이 $n$인 칸들의 곱을 모아 $n$번째 칸에 적는 것입니다. 장부의 칸이 함수 $\mathbb{Z}_{\ge 0} \to R$의 값이고, 다항식은 어느 칸부터 뒤가 모두 $0$인 장부입니다.

급수와 멱급수 강의의 [[power-series|멱급수]]는 실수 $x$를 넣어 급수가 수렴하는지를 묻는 함수이지만, 형식적 멱급수에는 아무것도 넣지 않습니다. 계수가 어떻게 커지든 형식적 멱급수로는 아무 문제가 없습니다.

## 증명

:::idea
정의의 식은 다항식환과 똑같으므로, 다항식환의 환 공리 증명이 "유한 개의 번호 밖에서 $0$"이라는 조건을 쓰지 않는 부분을 그대로 따라 한다. 다항식은 원래 계수 함수로 정의되어 있으므로 $R[X] \subseteq R[[X]]$는 집합으로서 바로 성립하고, 연산도 같은 식이다.
:::

:::hint
곱의 결합법칙은 $(fg)h$의 $n$차 계수를 $0 \le j \le l \le n$에 대한 이중 합으로 쓰고 합의 순서를 바꾸면 된다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "재배열의 (n)"은 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "기본 성질의 (n)"은 [[ring-basic-properties|환의 기본 성질]]의 (n), "다항식환의 (n)"은 [[polynomial-ring|다항식환]]의 (n)이다. 아래에서 $a_k = \operatorname{coef}_k(f)$, $b_k = \operatorname{coef}_k(g)$, $c_k = \operatorname{coef}_k(h)$로 쓴다.

**합과 곱이 정해진다.** $n$마다 $a_n + b_n$과 $\sum_{k=0}^{n} a_k b_{n-k}$는 식으로 정해진 $R$의 원소이므로(합의 첨자 $n - k$는 $0 \le k \le n$에서 $0$ 이상인 정수이다, (Z7)) [[recursion-theorem|재귀 정리]]의 (1)에 의해 이 값들을 갖는 함수 $\mathbb{Z}_{\ge 0} \to R$가 있고, 함수의 같음에 의해 하나뿐이다. 따라서 덧셈과 곱셈은 $R[[X]]$ 위의 [[binary-operation|이항연산]]이다. 같은 이유로 $n$에서의 값이 $-a_n$인 $-f$와 영급수가 $R[[X]]$의 원소이다.

**1의 증명.** *덧셈.* 계수마다 $(R, +)$가 아벨군이라는 것을 쓰면 $\operatorname{coef}_n((f + g) + h) = (a_n + b_n) + c_n = a_n + (b_n + c_n) = \operatorname{coef}_n(f + (g + h))$이고, 같은 방법으로 $f + g = g + f$, $f + 0 = f$($0$은 영급수), $f + (-f) = 0$이다. 따라서 $(R[[X]], +)$는 [[group|아벨군]]이고 항등원은 영급수, $f$의 역원은 $-f$이다.

*곱셈의 교환법칙.* 재배열의 (3)을 $m = 0$에 쓰면 $\sum_{k=0}^{n} a_k b_{n-k} = \sum_{k=0}^{n} a_{n-k} b_k$이고, $R$의 곱셈의 교환법칙과 합의 (3)에 의해 이것은 $\sum_{k=0}^{n} b_k a_{n-k} = \operatorname{coef}_n(gf)$이다.

*곱셈의 결합법칙.* 합의 (9)에 의해 $\operatorname{coef}_l(fg)\, c_{n-l} = \sum_{j=0}^{l} (a_j b_{l-j}) c_{n-l}$이다. $0 \le j \le l \le n$인 쌍마다 $t_{j,l} = a_j b_{l-j} c_{n-l}$로 두면, 합의 (3)과 재배열의 (5)의 (i)에 의해
$$
\begin{aligned}
\operatorname{coef}_n((fg)h) &= \sum_{l=0}^{n} \sum_{j=0}^{l} t_{j,l} \\
&= \sum_{j=0}^{n} \sum_{l=j}^{n} t_{j,l}
\end{aligned}
$$
이다. 안쪽 합에 합의 (5)를 $t = -j$로 쓰면 $\sum_{l=j}^{n} t_{j,l} = \sum_{k=0}^{n-j} a_j b_k c_{n-j-k}$이고, $R$의 결합법칙과 합의 (9)에 의해 이것은 $a_j \operatorname{coef}_{n-j}(gh)$이다. 따라서 합의 (3)에 의해 $\operatorname{coef}_n((fg)h) = \sum_{j=0}^{n} a_j \operatorname{coef}_{n-j}(gh) = \operatorname{coef}_n(f(gh))$이다.

*분배법칙.* $R$의 분배법칙과 합의 (6)의 (i)에 의해 $\operatorname{coef}_n(f(g + h)) = \sum_{k=0}^{n} (a_k b_{n-k} + a_k c_{n-k}) = \operatorname{coef}_n(fg) + \operatorname{coef}_n(fh)$이므로 $f(g + h) = fg + fh$이고, 곱셈의 교환법칙에 의해 $(g + h)f = gf + hf$이다.

*단위원.* 상수항이 $1$이고 나머지 계수가 $0$인 형식적 멱급수를 $e$라 하자. $1 \le k \le n$이면 $\operatorname{coef}_k(e) = 0$이므로 기본 성질의 (1)에 의해 $\operatorname{coef}_k(e)\, b_{n-k} = 0$이고, 합의 (6)의 (v)를 $l = 0$에 쓰면 $\operatorname{coef}_n(eg) = 1 b_n = b_n$이다. 따라서 $eg = g$이고 교환법칙에 의해 $ge = g$이다. $\operatorname{coef}_0(e) = 1 \ne 0$이므로 $e$는 영급수와 다르다. [[ring|환]]의 정의에 의해 $R[[X]]$는 단위원 $e$를 갖는 가환환이다.

**2의 증명.** 합의 정의가 군 준동형의 조건이다. [[group-homomorphism|군 준동형]]의 (6)에 의해 덧셈의 역원과 차를 보존하고, 유한 합은 합의 (7)이다.

**3의 증명.** (i) 다항식환의 정의에 의해 $R$ 위의 다항식은 함수 $\mathbb{Z}_{\ge 0} \to R$ 가운데 어떤 $N$ 너머에서 값이 모두 $0$인 것이고, 그 계수는 그 함수의 값이다. 형식적 멱급수는 함수 $\mathbb{Z}_{\ge 0} \to R$이고 계수는 그 값이므로 진술이 성립한다.

(ii) 두 다항식 $f$, $g$의 합과 곱은 다항식환의 정의에서 이 항목의 정의와 같은 계수 식으로 정해지므로, $R[X]$에서의 $f + g$, $fg$와 $R[[X]]$에서의 $f + g$, $fg$는 모든 계수가 같은 함수, 곧 같은 원소이다. 특히 $R[X]$는 $R[[X]]$의 덧셈과 곱셈에 대해 닫혀 있고, 그 두 연산을 $R[X]$로 제한한 것은 $R[X]$의 연산이다. 다항식환의 (1)에 의해 $R[X]$는 이 연산으로 환이므로, [[subring|부분환]]의 정의에 의해 $R[X]$는 $R[[X]]$의 부분환이다. 부분환의 (1)에 의해 덧셈의 역원과 차도 같다. $\kappa(1)$은 상수항이 $1$이고 나머지 계수가 $0$이므로 (1)의 $e$와 같다. 포함 함수 $R[X] \to R[[X]]$는 [[ring-homomorphism|환 준동형]]의 (7)의 (ii)에 의해 환 준동형이고 $1$을 $1$로 보내므로, 곱의 (9)에 의해 거듭제곱도 같다.

(iii)은 (ii)에서 나온다.

**4의 증명.** $c$는 읽는 약속에 의해 $\kappa(c)$이다. $1 \le k \le n$이면 $\operatorname{coef}_k(\kappa(c)) = 0$이므로 합의 (6)의 (v)에 의해 $\operatorname{coef}_n(\kappa(c) f) = c\, a_n$이다. $X^j f$는 $j$에 대한 귀납법(시작점 $0$, [[mathematical-induction|수학적 귀납법]])으로 보인다. $j = 0$이면 곱의 (6)의 (i)에 의해 $X^0 = 1$이므로 $\operatorname{coef}_n(X^0 f) = a_n$이다. 먼저 $\operatorname{coef}_n(X g')$($g' \in R[[X]]$)를 계산하자. $X$의 계수는 $1$차가 $1$이고 나머지가 $0$이므로(다항식환의 (4)와 이 항목의 (3)의 (i)), $n \ge 1$이면 합의 (6)의 (v)를 $l = 1$에 써서 $\operatorname{coef}_n(Xg') = \operatorname{coef}_{n-1}(g')$이고, $n = 0$이면 합의 (1)에 의해 $\operatorname{coef}_0(Xg') = 0 \cdot \operatorname{coef}_0(g') = 0$이다. $j$에서 주장이 성립한다고 하자. 곱의 (6)의 (i)과 결합법칙에 의해 $X^{j+1} f = X(X^j f)$이다. $n = 0$이면 그 계수는 $0$이고 $0 < j + 1$이다. $n \ge 1$이면 그 계수는 $\operatorname{coef}_{n-1}(X^j f)$이고, 귀납 가정에 의해 이것은 $n - 1 \ge j$, 곧 $n \ge j + 1$이면 $a_{n-1-j}$, $n - 1 < j$, 곧 $n < j + 1$이면 $0$이다((Z1), (Z7)).

**5의 증명.** (i) 재귀 정리의 (1)에 의해 값이 $a_n$인 함수가 있고 함수의 같음에 의해 하나뿐이다. (ii) 다항식환의 (5)의 (i)이고, (3)의 (i)에 의해 그 계수는 $R[[X]]$에서의 계수와 같다. (iii) $n \le N$이면 $\operatorname{coef}_n(fh) = \sum_{k=0}^{n} a_k c_{n-k}$이고 $0 \le k \le n \le N$이므로 $a_k = b_k$이다. 합의 (3)에 의해 이것은 $\sum_{k=0}^{n} b_k c_{n-k} = \operatorname{coef}_n(gh)$이다. 둘째 문장: $f$, $g$를 $N$차까지 잘라 낸 다항식을 $f_N$, $g_N$이라 하면 (ii)에 의해 $n \le N$에서 $f$와 $f_N$, $g$와 $g_N$의 계수가 같다. 첫 문장에 의해 $n \le N$에서 $fg$와 $f_N g$의 계수가 같고, 곱셈의 교환법칙과 첫 문장을 다시 쓰면 $f_N g = g f_N$과 $g_N f_N = f_N g_N$의 계수가 같다. (3)의 (ii)에 의해 $f_N g_N$은 다항식의 곱으로 계산한 것과 같다.
:::

## 예시와 반례

:::example[계수가 모두 1 인 급수와 1 − X 의 곱]
$s = \sum_{n \ge 0} X^n$, 곧 모든 계수가 $1$인 형식적 멱급수라 합시다. (4)에 의해 $\operatorname{coef}_n(Xs)$는 $n \ge 1$이면 $1$, $n = 0$이면 $0$이므로 (2)에 의해 $(1 - X)s = s - Xs$의 계수는 $n = 0$에서 $1 - 0 = 1$, $n \ge 1$에서 $1 - 1 = 0$입니다. 곧 $(1 - X)s = 1$입니다. $s$는 모든 계수가 $0$이 아니므로 (3)의 (i)에 의해 다항식이 아닙니다.
:::

:::example[같은 계수의 두 표기]
$\mathbb{Z}$ 위에서 계수가 $3, 0, 8, 1, 0, 0, \dots$($n \ge 4$에서 $0$)인 형식적 멱급수는 (3)의 (i)에 의해 다항식이고, 다항식환의 (5)의 (i)에 의해 $3 + 8X^2 + X^3$과 같습니다. 한편 $n$차 계수가 $n + 1$인 형식적 멱급수 $\sum_{n \ge 0} (n + 1) X^n$은 다항식이 아닙니다. 두 급수의 곱의 $2$차 계수는 (5)의 (iii)에 의해 $2$차까지 잘라 낸 $(3 + 8X^2)(1 + 2X + 3X^2)$의 $2$차 계수 $3 \cdot 3 + 0 \cdot 2 + 8 \cdot 1 = 17$과 같습니다.
:::

:::counterexample[계수가 0 이 아닌 두 급수의 곱이 영급수인 예]
$R = \mathbb{Z}_4$이면 $f = g = 2$(상수항이 $[2]$이고 나머지 계수가 $[0]$인 급수)는 영급수가 아니지만 $fg$의 상수항은 $[2][2] = [4] = [0]$이고 나머지 계수도 $[0]$이어서 $fg$는 영급수입니다. $R$의 영인자 $a$, $b$($ab = 0$)를 상수 급수로 옮기면 언제나 이런 예가 됩니다((4)의 첫 문장).
:::

## 확인 질문

:::check[$(1 + X)^2$을 $R[[X]]$에서 계산한 것과 $R[X]$에서 계산한 것은 같은가?]
같습니다. (3)의 (ii)에 의해 다항식의 거듭제곱은 두 환에서 같고, 그 값은 계수가 $1, 2 \cdot 1, 1, 0, 0, \dots$인 $1 + 2X + X^2$입니다.
:::

:::check[$\operatorname{coef}_5(X^2 f)$를 $f$의 계수로 나타내면?]
(4)에 의해 $5 \ge 2$이므로 $\operatorname{coef}_5(X^2 f) = \operatorname{coef}_3(f)$입니다. $\operatorname{coef}_1(X^2 f)$는 $1 < 2$이므로 $0$입니다.
:::

---
title: 근과 계수의 관계
title_en: Roots and Coefficients (Vieta's Formulas)
aliases: [비에타의 공식, 비에트 정리, 근의 대칭식, Vieta formulas]
kind: proposition
field: ring-theory
msc: ["12D10", "05E05"]
level: undergrad
proof: full
summary: 일차식의 곱 (T − c₁)⋯(T − cₙ)을 전개한 계수는 부호를 뺀 기본대칭다항식의 값이다. 따라서 근들의 대칭다항식의 값은 근을 구하지 않고 계수로 계산되고, 계수가 유리수나 정수인 다항식에서는 그 값도 유리수나 정수이다.
requires: [mathematical-induction, ring, subring, ring-homomorphism, field, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, complex-field, polynomials-and-polynomial-functions, rational-numbers-field, polynomial-ring-in-several-variables, substitution-in-several-variables, elementary-symmetric-polynomials, fundamental-theorem-of-symmetric-polynomials]
sources:
  - ref: stacks-project-algebra
    loc: "Syntomic morphisms 절, Example 00SR, algebra.tex:36644–36653 (2026-12-22 에 받은 판의 줄. 출처 정보에 적은 판의 줄과 다를 수 있다)"
    checked: original
    note: "출처는 x^n + a_1x^{n−1} + ⋯ + a_n = ∏(x + α_i) 가 성립하는 환 사상이 a_i 를 α_1, …, α_n 의 i번째 기본대칭다항식으로 보낸다고 적는다. (1)은 여기서 α_i = −c_i 로 둔 것이고, 부호 (−1)^k 이 그래서 붙는다."
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, alg-NT/norm-trace.tex:96–102, 185–199"
    checked: original
    note: "출처는 대수적 정수의 노름과 대각합이 정수라는 명제의 증명을 문제로 남기며 'Vieta formula.' 라고만 적는다. (5)의 (ii)를 최소다항식과 𝔢_1, 𝔢_n 에 쓰는 것에 해당한다. 185–199 줄에서는 α 를 곱하는 사상의 행렬식이 노름이라는 것을 보이며, 최소다항식의 상수항과 근의 곱의 관계를 'Vieta's formulas' 라는 이름으로 쓴다."
  - ref: bu-groebner-elementary-symmetric
    loc: "1 Introduction, Definition 2 뒤의 문단 (p.1)"
    checked: original
    note: "(1)의 증명은 출처의 점화 관계 e_{k,n}(x) = e_{k,n−1}(x) + x_n e_{k−1,n−1}(x) 를 일차식을 하나 더 곱하는 단계에 쓴 것이다. 출처에서 이 관계는 기본대칭다항식의 다른 정의로 나온다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수라 하자. $R[T]$는 부정원을 $T$로 쓴 한 변수의 [[polynomial-ring|다항식환]]이다. 길이 $n$인 열 $c = (c_1, \dots, c_n) \in R^n$에 대하여 $\mathfrak{e}_k(c)$는 부정원이 $n$개인 $k$번째 [[elementary-symmetric-polynomials|기본대칭다항식]]에 $c$를 대입한 값이다. 거듭제곱과 유한 열의 곱, 빈 곱 $1$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 계수를 준동형 $\varphi$로 옮긴 다항식을 $f^\varphi$로 쓴다($R[T]$에서는 [[evaluation-homomorphism|대입 준동형]]의 것, 부정원이 여럿일 때는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다). 다음이 성립한다.

1. (일차식의 곱의 전개) $c \in R^n$이면 $R[T]$에서
   $$
   \begin{aligned}
   &(T - c_1)(T - c_2) \cdots (T - c_n) \\
   &\quad = \sum_{k=0}^{n} (-1)^k\, \mathfrak{e}_k(c)\, T^{n-k}
   \end{aligned}
   $$
   이다.
2. (근과 계수의 관계) $a_0, a_1, \dots, a_n \in R$이고 $f = \sum_{k=0}^{n} a_k T^{n-k}$이며 $c \in R^n$이라 하자. $f = a_0 (T - c_1) \cdots (T - c_n)$인 것은 정확히 $1 \le k \le n$인 모든 정수 $k$에서
   $$
   a_k = (-1)^k a_0\, \mathfrak{e}_k(c)
   $$
   일 때이다. 특히 $a_0 = 1$이고 $f = (T - c_1) \cdots (T - c_n)$이면 $\mathfrak{e}_k(c) = (-1)^k a_k$이고, $n \ge 1$일 때 $c_1 + \cdots + c_n = -a_1$, $c_1 c_2 \cdots c_n = (-1)^n a_n$이다.
3. (근의 대칭다항식의 값) $a_1, \dots, a_n \in R$이고 $c \in R^n$이며 $T^n + a_1 T^{n-1} + \cdots + a_n = (T - c_1) \cdots (T - c_n)$이라 하자. $g \in R[X_1, \dots, X_n]$이 대칭다항식이고 $g = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이면([[fundamental-theorem-of-symmetric-polynomials|대칭다항식의 기본정리]]의 (3))
   $$
   g(c) = h\bigl(-a_1, a_2, \dots, (-1)^n a_n\bigr)
   $$
   이다. 따라서 $c, d \in R^n$이고 $(T - c_1) \cdots (T - c_n) = (T - d_1) \cdots (T - d_n)$이면 모든 대칭다항식 $g$에서 $g(c) = g(d)$이다.
4. (근이 더 큰 환에 있을 때) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이며, $a_1, \dots, a_n \in R$이고 $f = T^n + a_1 T^{n-1} + \cdots + a_n$이라 하자. $s \in S^n$이고 $S[T]$에서 $f^\varphi = (T - s_1) \cdots (T - s_n)$이라 하자. $g \in R[X_1, \dots, X_n]$이 대칭다항식이고 $g = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이면
   $$
   \begin{aligned}
   &g^\varphi(s) \\
   &\ = \varphi\bigl(h(-a_1, a_2, \dots, (-1)^n a_n)\bigr)
   \end{aligned}
   $$
   이다. 특히 $g^\varphi(s) \in \varphi(R)$이다.
5. (유리수 계수와 정수 계수) $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (2)의 준동형이고 $\iota$로 계수를 옮긴 다항식을 $f^\iota$로 쓴다. $f \in \mathbb{Q}[T]$가 차수 $n$인 모닉 다항식이면 $\mathbb{C}[T]$에서 $f^\iota = (T - z_1) \cdots (T - z_n)$인 복소수의 열 $z = (z_1, \dots, z_n)$이 있고, 이런 $z$에 대하여 다음이 성립한다.
   - (i) $g \in \mathbb{Q}[X_1, \dots, X_n]$이 대칭다항식이면 $g^\iota(z) = \iota(q)$인 유리수 $q$가 있다.
   - (ii) $f$와 $g$의 계수가 모두 정수이면 $g^\iota(z) = \iota(q)$인 정수 $q$가 있다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ and $n$ an integer with $n \ge 0$. $R[T]$ is the polynomial ring in one indeterminate written $T$. For a sequence $c = (c_1, \dots, c_n) \in R^n$ of length $n$, $\mathfrak{e}_k(c)$ is the value at $c$ of the $k$th elementary symmetric polynomial in $n$ indeterminates. Powers, products of finite sequences and the empty product $1$ are those of the corresponding entry, and $f^\varphi$ denotes the polynomial obtained by applying a homomorphism $\varphi$ to the coefficients (in one or in several indeterminates). The following hold.

1. (Expanding a product of linear factors) If $c \in R^n$, then in $R[T]$
   $$
   \begin{aligned}
   &(T - c_1)(T - c_2) \cdots (T - c_n) \\
   &\quad = \sum_{k=0}^{n} (-1)^k\, \mathfrak{e}_k(c)\, T^{n-k}.
   \end{aligned}
   $$
2. (Roots and coefficients) Let $a_0, a_1, \dots, a_n \in R$, $f = \sum_{k=0}^{n} a_k T^{n-k}$ and $c \in R^n$. Then $f = a_0 (T - c_1) \cdots (T - c_n)$ if and only if
   $$
   a_k = (-1)^k a_0\, \mathfrak{e}_k(c)
   $$
   for all integers $k$ with $1 \le k \le n$. In particular, if $a_0 = 1$ and $f = (T - c_1) \cdots (T - c_n)$, then $\mathfrak{e}_k(c) = (-1)^k a_k$, and for $n \ge 1$ we have $c_1 + \cdots + c_n = -a_1$ and $c_1 c_2 \cdots c_n = (-1)^n a_n$.
3. (Values of symmetric polynomials at the roots) Let $a_1, \dots, a_n \in R$ and $c \in R^n$ with $T^n + a_1 T^{n-1} + \cdots + a_n = (T - c_1) \cdots (T - c_n)$. If $g \in R[X_1, \dots, X_n]$ is symmetric and $g = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$ (see (3) of the fundamental theorem of symmetric polynomials), then
   $$
   g(c) = h\bigl(-a_1, a_2, \dots, (-1)^n a_n\bigr).
   $$
   Hence if $c, d \in R^n$ and $(T - c_1) \cdots (T - c_n) = (T - d_1) \cdots (T - d_n)$, then $g(c) = g(d)$ for every symmetric polynomial $g$.
4. (Roots in a larger ring) Let $S$ be a commutative ring with identity, $\varphi : R \to S$ a ring homomorphism sending $1$ to $1$, $a_1, \dots, a_n \in R$ and $f = T^n + a_1 T^{n-1} + \cdots + a_n$. Let $s \in S^n$ with $f^\varphi = (T - s_1) \cdots (T - s_n)$ in $S[T]$. If $g \in R[X_1, \dots, X_n]$ is symmetric and $g = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$, then
   $$
   \begin{aligned}
   &g^\varphi(s) \\
   &\ = \varphi\bigl(h(-a_1, a_2, \dots, (-1)^n a_n)\bigr).
   \end{aligned}
   $$
   In particular, $g^\varphi(s) \in \varphi(R)$.
5. (Rational and integer coefficients) Let $\iota : \mathbb{R} \to \mathbb{C}$ be the homomorphism of (2) of the entry on the field of complex numbers, and write $f^\iota$ for the polynomial obtained by applying $\iota$ to the coefficients. If $f \in \mathbb{Q}[T]$ is monic of degree $n$, there is a sequence $z = (z_1, \dots, z_n)$ of complex numbers with $f^\iota = (T - z_1) \cdots (T - z_n)$ in $\mathbb{C}[T]$, and for every such $z$ the following hold.
   - (i) If $g \in \mathbb{Q}[X_1, \dots, X_n]$ is symmetric, then $g^\iota(z) = \iota(q)$ for some rational number $q$.
   - (ii) If all coefficients of $f$ and $g$ are integers, then $g^\iota(z) = \iota(q)$ for some integer $q$.
:::

## 직관

$(T - c_1)(T - c_2) = T^2 - (c_1 + c_2)T + c_1c_2$입니다. 인수가 여럿이어도 전개하는 방법은 같습니다. 각 괄호에서 $T$와 $-c_i$ 가운데 하나를 고릅니다. $-c_i$를 $k$개의 괄호에서 고르면 $T^{n-k}$에 $c_i$ $k$개의 곱이 부호 $(-1)^k$을 달고 붙습니다. 고르는 방법을 모두 더한 것이 $\mathfrak{e}_k(c)$입니다.

계수는 근을 어떤 차례로 적어도 같으므로 근의 대칭식입니다. 대칭다항식의 기본정리는 그 역에 해당하는 말을 합니다. 근의 대칭다항식의 값은 모두 계수의 다항식으로 계산됩니다. 그래서 근을 하나도 구하지 않고도 근의 제곱의 합이나 세제곱의 합을 알 수 있습니다. 근이 유리수가 아니어도 이런 값은 유리수입니다((5)).

## 증명

:::idea
(1)은 $n$에 대한 귀납법으로, 기본대칭다항식의 점화 관계가 일차식을 하나 더 곱하는 계산과 같다는 것을 본다. 나머지는 (1)과 대칭다항식의 기본정리를 잇는다.
:::

:::hint
$(T - c_1) \cdots (T - c_{n-1})$의 전개에 $T - c_n$을 곱하면 $T^{n-k}$의 계수는 어떤 두 수의 합인가요?
:::

:::proof
"기본대칭 (5)"는 [[elementary-symmetric-polynomials|기본대칭다항식]]의 (5), "기본정리 (5)"는 [[fundamental-theorem-of-symmetric-polynomials|대칭다항식의 기본정리]]의 (5), "대입 (8)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)을 뜻한다.

**1의 증명.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 왼쪽은 빈 곱 $1$이고, 오른쪽은 $\mathfrak{e}_0(c)\,T^0 = 1$이다(기본대칭 (1)).

$n \ge 1$이고 길이 $n - 1$인 열에서 성립한다고 하자. $c' = (c_1, \dots, c_{n-1})$이라 하면 귀납 가정에 의해 왼쪽은
$$
\Bigl( \sum_{k=0}^{n-1} (-1)^k\, \mathfrak{e}_k(c')\, T^{n-1-k} \Bigr)(T - c_n)
$$
이다. 양쪽의 $T^{n-k}$의 계수를 비교한다($0 \le k \le n$이고, 차수가 $n$보다 큰 계수는 양쪽 모두 $0$이다). [[polynomial-ring|다항식환]]의 (4)의 (i)과 (3)의 (iii)에 의해 위 곱의 $T^{n-k}$의 계수는, 괄호 안의 다항식의 $T^{n-k-1}$의 계수($k = n$이면 $0$)에서 $T^{n-k}$의 계수의 $c_n$배를 뺀 것이다.

- $k = 0$이면 $\mathfrak{e}_0(c') - 0 = 1$이고, 이것은 $\mathfrak{e}_0(c)$이다.
- $1 \le k \le n - 1$이면 $(-1)^k \mathfrak{e}_k(c') - (-1)^{k-1} c_n\,\mathfrak{e}_{k-1}(c')$이다.
- $k = n$이면 $0 - (-1)^{n-1} c_n\,\mathfrak{e}_{n-1}(c')$이고, 기본대칭 (1)에 의해 $\mathfrak{e}_n(c') = 0$이므로 앞 줄의 식에 $k = n$을 넣은 것과 같다.

$k \ge 1$일 때 이 값은 $(-1)^k\bigl(\mathfrak{e}_k(c') + c_n\,\mathfrak{e}_{k-1}(c')\bigr)$이고, 기본대칭 (5)에 의해 $(-1)^k \mathfrak{e}_k(c)$이다.

**2의 증명.** (1)에 의해 $a_0(T - c_1) \cdots (T - c_n) = \sum_{k=0}^{n} (-1)^k a_0\,\mathfrak{e}_k(c)\, T^{n-k}$이다. 다항식환의 (5)의 (iii)에 의해 이것이 $f$와 같은 것은 정확히 $0 \le k \le n$인 모든 $k$에서 $a_k = (-1)^k a_0\,\mathfrak{e}_k(c)$일 때이고, $k = 0$에서는 $\mathfrak{e}_0(c) = 1$이므로 늘 성립한다. $a_0 = 1$이면 $a_k = (-1)^k\mathfrak{e}_k(c)$의 양변에 $(-1)^k$을 곱해 $\mathfrak{e}_k(c) = (-1)^k a_k$를 얻는다. 합과 곱에 관한 식은 $k = 1$과 $k = n$에서 기본대칭 (1)을 쓴 것이다.

**3의 증명.** 대입 (8)의 (ii)에 의해 $g(c) = h(\mathfrak{e}_1(c), \dots, \mathfrak{e}_n(c))$이고, (2)에 의해 $\mathfrak{e}_k(c) = (-1)^k a_k$이다. 뒤 문장은, 같은 다항식의 계수 $a_1, \dots, a_n$에서 $g(c)$와 $g(d)$가 같은 식으로 계산되기 때문이다.

**4의 증명.** 기본정리 (5)의 (i)에 의해 $g^\varphi$는 $h^\varphi$에 $S[X_1, \dots, X_n]$의 기본대칭다항식을 대입한 것이고, 기본대칭 (4)의 (iii)에 의해 대칭다항식이다. $f^\varphi = T^n + \varphi(a_1)T^{n-1} + \cdots + \varphi(a_n)$이므로 (3)을 $S$에 쓰면 $g^\varphi(s) = h^\varphi\bigl(-\varphi(a_1), \dots, (-1)^n\varphi(a_n)\bigr)$이다. $(-1)^k\varphi(a_k) = \varphi((-1)^k a_k)$이므로 대입 (5)에 의해 이것은 $\varphi\bigl(h(-a_1, \dots, (-1)^n a_n)\bigr)$이다.

**5의 증명.** [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 $\mathbb{R}$의 부분체이고 $\mathbb{Z}$는 $1$을 포함하는 $\mathbb{Q}$의 부분환이다. $\iota(1) = 1$이므로 $\iota$를 $\mathbb{Q}$와 $\mathbb{Z}$로 제한한 함수는 $1$을 $1$로 보내는 환 준동형이다(환 준동형의 (3)의 (ii)). 대입 준동형의 (3)의 (i)에 의해 $f^\iota$는 차수가 $n$인 모닉 다항식이므로, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)에 의해 $z$가 있다. (i)은 (4)를 $R = \mathbb{Q}$, $S = \mathbb{C}$에, (ii)는 $R = \mathbb{Z}$, $S = \mathbb{C}$에 쓴 것이다. $\varphi$는 $\iota$를 제한한 함수이다.
:::

## 예시와 반례

:::example[근을 구하지 않고 거듭제곱의 합 구하기]
$f = T^3 - T - 1$의 복소수 근을 중복까지 세어 $z_1, z_2, z_3$이라 합시다. $a_1 = 0$, $a_2 = -1$, $a_3 = -1$이므로 $\mathfrak{e}_1(z) = 0$, $\mathfrak{e}_2(z) = -1$, $\mathfrak{e}_3(z) = 1$입니다. $X^2 + Y^2 + Z^2 = \mathfrak{e}_1^2 - 2\mathfrak{e}_2$이므로 제곱의 합은 $2$이고, $X^3 + Y^3 + Z^3 = \mathfrak{e}_1^3 - 3\mathfrak{e}_1\mathfrak{e}_2 + 3\mathfrak{e}_3$이므로 세제곱의 합은 $3$입니다. 뒤의 값은 $z_i^3 = z_i + 1$을 세 근에 대하여 더해 $0 + 3 = 3$을 얻어도 확인됩니다.
:::

:::example[계수에서 새 다항식 만들기]
$T^2 + bT + c$의 두 근 $r_1, r_2$의 제곱을 근으로 하는 다항식 $(T - r_1^2)(T - r_2^2)$을 구해 봅시다. $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1r_2 = b^2 - 2c$이고 $r_1^2r_2^2 = c^2$이므로 답은 $T^2 - (b^2 - 2c)T + c^2$입니다. $T^2 - T - 1$이면 $T^2 - 3T + 1$이 됩니다.
:::

:::counterexample[같은 곱이지만 근의 열이 자리바꿈이 아닌 경우]
계수의 환이 $\mathbb{Z}_8$이면
$$
\begin{aligned}
&(T - [1])(T - [7]) \\
&\quad = T^2 - [1] = (T - [3])(T - [5])
\end{aligned}
$$
입니다. $1 + 7 = 8$, $3 + 5 = 8$이고 $1 \cdot 7 = 7$, $3 \cdot 5 = 15$는 모두 $8$로 나누면 나머지가 $7$이기 때문입니다. 두 열 $([1], [7])$과 $([3], [5])$는 서로 자리를 바꾼 것이 아닙니다. 그래도 (3)에 의해 대칭다항식의 값은 같습니다. 예컨대 $[1]^2 + [7]^2 = [50] = [2]$이고 $[3]^2 + [5]^2 = [34] = [2]$입니다.
:::

:::counterexample[대칭이 아니면 유리수가 아닐 수 있는 경우]
$T^2 - 2$의 두 근은 $\iota(\sqrt{2})$와 $-\iota(\sqrt{2})$입니다. 대칭다항식이 아닌 $X_1$의 값은 $\iota(\sqrt{2})$나 $-\iota(\sqrt{2})$이고, $X_1 - X_2$의 값은 그 두 배입니다. 어느 것도 유리수를 $\iota$로 옮긴 수가 아닙니다. (5)의 (i)에서 $g$가 대칭이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$2T^2 - 6T + 3$의 두 근의 합과 곱은?]
$a_0 = 2$, $a_1 = -6$, $a_2 = 3$이므로 (2)에 의해 $-6 = -2(c_1 + c_2)$이고 $3 = 2c_1c_2$입니다. 합은 $3$, 곱은 $\frac{3}{2}$입니다. $a_0$으로 나누지 않고 $6$과 $3$이라 답하기 쉽습니다. $\mathfrak{e}_k(c)$가 $(-1)^k a_k$와 같다는 것은 $a_0 = 1$일 때의 식입니다.
:::

:::check[정수 계수 다항식 $2T - 1$에서 (5)의 (ii)가 깨지지 않는가?]
깨지지 않습니다. $2T - 1$은 모닉이 아니므로 (5)의 가정에 맞지 않습니다. 근은 $\iota\bigl(\frac{1}{2}\bigr)$이고 정수가 아닙니다. 모닉인 $T - \frac{1}{2}$로 바꾸면 계수가 정수가 아니어서 (i)만 쓸 수 있습니다.
:::

---
title: 로랑 다항식환
title_en: Laurent Polynomial Ring
aliases: [로랑 다항식, 로랑다항식, 최고차수, 최저차수, 로랑 다항식의 폭, Laurent polynomial, Laurent polynomials, ring of Laurent polynomials, width of a Laurent polynomial]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 로랑 다항식을 정수 전체에서 R 로의 함수로서 유한 개의 번호 밖에서 0 인 것으로 정의하고, 계수별 합과 합성곱으로 가환환이 됨을 보인다. 다항식환을 넣는 사상, 부정원을 아무 가역원으로 보내는 보편 성질, 부정원의 거듭제곱을 대입하는 사상, 최고차수와 최저차수와 폭, 정역일 때의 가역원, 분수체 안의 부분환과의 동형을 다루고, 정수 계수 로랑 다항식환이 주 아이디얼 정역이 아님을 보인다.
requires: [function, inverse-function, injective-surjective-bijective, recursion-theorem, prime-number, well-ordering-principle, even-and-odd, group, laws-of-exponents, group-homomorphism, integers-modulo-n, ring, ring-basic-properties, ring-examples, ring-homomorphism, integral-domain, field, ideal, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, field-of-fractions, principal-ideal-domain, euclidean-domain, euclidean-domain-is-a-pid]
sources:
  - ref: abad-braid-group-representations
    loc: "3.1절 The Burau representation, p. 7 (정수 계수 로랑 다항식환의 기호)"
    checked: original
    note: "출처는 정수 계수 로랑 다항식환 Z[t, t⁻¹] 에 Λ 라는 이름을 붙이고 그 위의 행렬을 쓴다. 이 항목의 ℤ[t^{±1}] 이 그 환이다."
  - ref: macdonald-modern-algebra
    loc: "What is a Polynomial Ring? 소절(subsec-polynomial-rings)의 첫 예와 그 뒤의 문단, source/main.ptx:11072–11089"
    checked: original
    note: "출처는 What is a Polynomial Ring? 소절에서 자유 아벨군의 군환의 원소를 로랑 다항식이라 부르고, 부정원이 하나인 경우의 덧셈과 곱셈을 말로 설명한 뒤 지수가 모두 0 이상인 원소들이 부분환을 이룬다고 적는다. 이 항목은 군환을 쓰지 않고 정수에서 R 로의 함수로 정의했으며, 지수가 0 이상인 원소들에 관한 말은 (4)의 (ii)이다."
  - ref: boden-virtual-knot-groups
    loc: "7절 Alexander polynomials for almost classical knots, Theorem 7.9 바로 앞의 문단, p. 28"
    checked: original
    note: "출처는 로랑 다항식의 가장 높은 차수와 가장 낮은 차수의 차를 width 라 한다. (7)의 폭이 그것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. $0$, $1$, $-a$, $a - b$, 곱 $ab$는 [[ring|환]]의 표기이고, 합의 기호 $\sum_{k=m}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 가역원과 $R^{\times}$는 [[field|가역원과 체]]의 것이고, 가역원 $u$와 정수 $m$에 대한 거듭제곱 $u^m$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)의 것이다. 다항식환 $R[X]$와 그 계수 $\operatorname{coef}_n$, 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이다.

**로랑 다항식.** 정수 전체의 집합 $\mathbb{Z}$에서 $R$로의 [[function|함수]] $f$가 **$R$ 위의 로랑 다항식**(Laurent polynomial over $R$)인 것은 정확히 어떤 정수 $a \le b$가 있어 $n < a$이거나 $n > b$인 모든 정수 $n$에서 $f$의 $n$에서의 값이 $0$일 때이다. 이런 $a$, $b$에 대하여 "$f$는 $[a, b]$ 밖에서 $0$이다"라고 한다. $f$의 $n$에서의 값을 **$n$차 계수**라 하고 다항식과 같은 기호 $\operatorname{coef}_n(f)$로 쓴다. 여기서는 $n$이 음의 정수여도 된다. $R$ 위의 로랑 다항식 전체의 집합을 $R[t^{\pm 1}]$로 쓰고 $R$ 위의 **로랑 다항식환**(Laurent polynomial ring)이라 한다. 두 로랑 다항식이 같은 것은 정확히 모든 정수 $n$에서 $n$차 계수가 같을 때이다.

**합과 곱.** $f, g \in R[t^{\pm 1}]$이고 $f$가 $[a, b]$ 밖에서 $0$이라 하자. $f + g$와 $fg$를 모든 정수 $n$에서
$$
\begin{aligned}
&\operatorname{coef}_n(f + g) \\
&\quad = \operatorname{coef}_n(f) + \operatorname{coef}_n(g), \\
&\operatorname{coef}_n(fg) \\
&\quad = \sum_{j=a}^{b} \operatorname{coef}_j(f) \operatorname{coef}_{n-j}(g)
\end{aligned}
$$
인 함수로 정한다. (1)에 의해 이 두 함수는 로랑 다항식이고 $fg$는 $a$, $b$에 상관없다.

**상수와 부정원.** $c \in R$에 대하여 $\operatorname{coef}_0 = c$이고 나머지 계수가 $0$인 로랑 다항식을 $\kappa(c)$로 쓴다. $\operatorname{coef}_1 = 1$이고 나머지 계수가 $0$인 로랑 다항식을 $t$로 쓰고 $R[t^{\pm 1}]$의 **부정원**이라 한다. 부정원을 다른 글자로 쓸 때는 그 글자로 환을 적는다. 예컨대 $R[A^{\pm 1}]$은 $R[t^{\pm 1}]$과 같은 환이고 부정원을 $A$로 쓴 것이다.

다음이 성립한다. 아래에서 $f, g \in R[t^{\pm 1}]$이고 $m$, $n$은 정수이다.

1. (환) $f + g$와 $fg$는 로랑 다항식이고, $fg$는 $a$, $b$의 선택에 상관없다. 이 두 연산으로 $R[t^{\pm 1}]$은 단위원을 갖는 가환환이다. $0$은 모든 계수가 $0$인 로랑 다항식, 단위원은 $\kappa(1)$이고, $\operatorname{coef}_n(-f) = -\operatorname{coef}_n(f)$이다.
2. (상수) $\kappa : R \to R[t^{\pm 1}]$는 단사인 [[ring-homomorphism|환 준동형]]이고 $\operatorname{coef}_n(\kappa(c)f) = c \operatorname{coef}_n(f)$이다. 이후 $R[t^{\pm 1}]$의 원소가 와야 할 자리에 쓴 $R$의 원소 $c$는 $\kappa(c)$를 뜻한다.
3. (부정원의 거듭제곱) $t$는 $R[t^{\pm 1}]$의 가역원이다. 모든 정수 $m$에서 $\operatorname{coef}_m(t^m) = 1$이고 $n \ne m$이면 $\operatorname{coef}_n(t^m) = 0$이며, $\operatorname{coef}_n(t^m f) = \operatorname{coef}_{n-m}(f)$이다. $f$가 $[a, b]$ 밖에서 $0$이면
   $$
   f = \sum_{k=a}^{b} \operatorname{coef}_k(f)\, t^k
   $$
   이다. 거꾸로 $a \le k \le b$에서 정해진 $c_k \in R$에 대하여 $\sum_{k=a}^{b} c_k t^k$의 $k$차 계수는 $a \le k \le b$이면 $c_k$이고 그 밖에서는 $0$이다.
4. (다항식환) 다항식 $P \in R[X]$에 대하여, $n \ge 0$이면 $n$차 계수가 $\operatorname{coef}_n(P)$이고 $n < 0$이면 $n$차 계수가 $0$인 로랑 다항식을 $P(t)$로 쓴다.
   - (i) $P$를 $P(t)$로 보내는 함수 $R[X] \to R[t^{\pm 1}]$은 $1$을 $1$로 보내는 단사인 환 준동형이고, 상수 다항식 $c$를 $\kappa(c)$로, $X$를 $t$로 보낸다.
   - (ii) 그 상은 $n < 0$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$인 $f$ 전체이다.
   - (iii) $N \ge 0$이고 $n < -N$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$이면 $f = t^{-N}P(t)$인 $P \in R[X]$가 정확히 하나 있다. 모든 $f$에 이런 $N$이 있다.
5. (보편 성질) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형이며 $u \in S^{\times}$라 하자. 모든 $c \in R$에서 $\theta(\kappa(c)) = \varphi(c)$이고 $\theta(t) = u$인 환 준동형 $\theta : R[t^{\pm 1}] \to S$가 정확히 하나 있다. $f$가 $[a, b]$ 밖에서 $0$이면
   $$
   \theta(f) = \sum_{k=a}^{b} \varphi(\operatorname{coef}_k(f))\, u^k
   $$
   이다. $\varphi$가 무엇인지 분명하면 $\theta(f)$를 $f(u)$로 쓰고 $f$에 $u$를 **대입한 값**이라 한다. 특히
   - (i) $S = R$이고 $\varphi$가 항등함수이면, $u \in R^{\times}$마다 $f(u) \in R$이 정해진다. $f(1)$은 $f$의 계수의 합이다.
   - (ii) $R = \mathbb{Z}$이면 $1$을 $1$로 보내는 환 준동형 $\mathbb{Z} \to S$는 정수 $k$를 $k \cdot 1$로 보내는 것 하나뿐이다. 따라서 $u \in S^{\times}$마다 $1$을 $1$로, $t$를 $u$로 보내는 환 준동형 $\mathbb{Z}[t^{\pm 1}] \to S$가 정확히 하나 있다.
6. ($t^m$의 대입) $S = R[t^{\pm 1}]$, $\varphi = \kappa$, $u = t^m$으로 두어 얻는 원소를 $f(t^m)$으로 쓴다.
   - (i) $m \ne 0$이면 $f$를 $f(t^m)$으로 보내는 환 준동형은 단사이고, $\operatorname{coef}_{mk}(f(t^m)) = \operatorname{coef}_k(f)$이며, $m \nmid n$이면 $\operatorname{coef}_n(f(t^m)) = 0$이다. 그 상은 $m \nmid n$인 모든 $n$에서 $\operatorname{coef}_n(h) = 0$인 $h \in R[t^{\pm 1}]$ 전체이다.
   - (ii) $f$를 $f(t^{-1})$로 보내는 함수는 $R[t^{\pm 1}]$에서 $R[t^{\pm 1}]$로의 환 동형사상이고 그 역함수는 자기 자신이다. $\operatorname{coef}_n(f(t^{-1})) = \operatorname{coef}_{-n}(f)$이다.
   - (iii) (5)의 $\varphi$와 $u$에 대하여, $h = f(t^m)$이면 $h(u) = f(u^m)$이다.
7. (최고차수, 최저차수, 폭) $f \ne 0$이면 $\operatorname{coef}_n(f) \ne 0$인 정수 $n$ 전체의 집합에 최대 원소와 최소 원소가 있다. 이것을 각각 $f$의 **최고차수**(top degree) $\operatorname{maxdeg} f$, **최저차수**(lowest degree) $\operatorname{mindeg} f$라 하고, $\operatorname{width} f = \operatorname{maxdeg} f - \operatorname{mindeg} f$를 $f$의 **폭**(width)이라 한다. $0$에는 이 셋을 정의하지 않는다. $f \ne 0$, $g \ne 0$이라 하자.
   - (i) $\operatorname{width} f \ge 0$이다. $\operatorname{width} f = 0$인 것은 정확히 $f = ct^n$인 $c \ne 0$과 정수 $n$이 있을 때이다. $P \in R[X]$, $P \ne 0$이면 $\operatorname{maxdeg} P(t) = \deg P$이다.
   - (ii) $\operatorname{maxdeg}(t^m f) = \operatorname{maxdeg} f + m$이고 $\operatorname{mindeg}(t^m f) = \operatorname{mindeg} f + m$이다. 따라서 $\operatorname{width}(t^m f) = \operatorname{width} f$이다.
   - (iii) $\operatorname{maxdeg} f(t^{-1}) = -\operatorname{mindeg} f$, $\operatorname{mindeg} f(t^{-1}) = -\operatorname{maxdeg} f$이다. $m \ge 1$이면 $f(t^m)$의 최고차수, 최저차수, 폭은 각각 $f$의 것의 $m$배이다. 따라서 $m \ne 0$이면 $\operatorname{width} f(t^m) = |m| \operatorname{width} f$이다.
   - (iv) $M = \operatorname{maxdeg} f$, $M' = \operatorname{maxdeg} g$이면 $n > M + M'$에서 $\operatorname{coef}_n(fg) = 0$이고 $\operatorname{coef}_{M+M'}(fg) = \operatorname{coef}_M(f) \operatorname{coef}_{M'}(g)$이다. $L = \operatorname{mindeg} f$, $L' = \operatorname{mindeg} g$이면 $n < L + L'$에서 $\operatorname{coef}_n(fg) = 0$이고 $\operatorname{coef}_{L+L'}(fg) = \operatorname{coef}_L(f) \operatorname{coef}_{L'}(g)$이다.
   - (v) $\operatorname{maxdeg} f > \operatorname{maxdeg} g$이면 $f + g \ne 0$이고 $\operatorname{maxdeg}(f + g) = \operatorname{maxdeg} f$이다. $\operatorname{mindeg} f < \operatorname{mindeg} g$이면 $f + g \ne 0$이고 $\operatorname{mindeg}(f + g) = \operatorname{mindeg} f$이다.
8. (정역) $R$이 [[integral-domain|정역]]이라 하자.
   - (i) $R[t^{\pm 1}]$은 정역이다. $f \ne 0$, $g \ne 0$이면 $fg$의 최고차수, 최저차수, 폭은 각각 $f$의 것과 $g$의 것의 합이다.
   - (ii) $R[t^{\pm 1}]$의 가역원은 정확히 $c \in R^{\times}$와 정수 $m$에 대한 $ct^m$이다. 특히 $\mathbb{Z}[t^{\pm 1}]$의 가역원은 정확히 $t^m$과 $-t^m$이다.
9. (분수체 안의 부분환) $R$이 정역이고 $K$가 정역 $R[X]$의 [[field-of-fractions|분수체]]이며 $\iota : R[X] \to K$가 그 매장이라 하자. $1$을 $1$로 보내는 환 준동형 $\lambda : R[t^{\pm 1}] \to K$로서 모든 $P \in R[X]$에서 $\lambda(P(t)) = \iota(P)$인 것이 정확히 하나 있다. $\lambda$는 단사이고, 그 상은 $P \in R[X]$와 $N \ge 0$에 대한 $\iota(P)\,\iota(X)^{-N}$ 전체이다.
10. (주 아이디얼 정역이 아니다) $\mathbb{Z}[t^{\pm 1}]$의 아이디얼 $2\mathbb{Z}[t^{\pm 1}] + (1 + t)\mathbb{Z}[t^{\pm 1}]$은 주 아이디얼이 아니다. 따라서 $\mathbb{Z}[t^{\pm 1}]$은 [[principal-ideal-domain|주 아이디얼 정역]]이 아니고 [[euclidean-domain|유클리드 정역]]도 아니다.
:::

:::english
Let $R$ be a commutative ring with identity $1$. The notations for rings, the summation sign, units and $R^{\times}$, the power $u^m$ of a unit $u$ for an integer $m$, and the polynomial ring $R[X]$ with its coefficients $\operatorname{coef}_n$ and indeterminate $X$ are as in the corresponding entries.

**Laurent polynomials.** A function $f$ from the set $\mathbb{Z}$ of all integers to $R$ is a **Laurent polynomial over $R$** exactly when there are integers $a \le b$ such that the value of $f$ at $n$ is $0$ for every integer $n$ with $n < a$ or $n > b$. For such $a$, $b$ we say that "$f$ is $0$ outside $[a, b]$". The value of $f$ at $n$ is called the **coefficient of degree $n$** and is written $\operatorname{coef}_n(f)$, the same symbol as for polynomials. Here $n$ may be negative. The set of all Laurent polynomials over $R$ is written $R[t^{\pm 1}]$ and called the **Laurent polynomial ring** over $R$. Two Laurent polynomials are equal exactly when their coefficients of degree $n$ agree for every integer $n$.

**Sum and product.** Let $f, g \in R[t^{\pm 1}]$ and let $f$ be $0$ outside $[a, b]$. Define $f + g$ and $fg$ to be the functions with
$$
\begin{aligned}
&\operatorname{coef}_n(f + g) \\
&\quad = \operatorname{coef}_n(f) + \operatorname{coef}_n(g), \\
&\operatorname{coef}_n(fg) \\
&\quad = \sum_{j=a}^{b} \operatorname{coef}_j(f) \operatorname{coef}_{n-j}(g)
\end{aligned}
$$
for every integer $n$. By (1) both are Laurent polynomials and $fg$ does not depend on $a$, $b$.

**Constants and the indeterminate.** For $c \in R$, $\kappa(c)$ is the Laurent polynomial with $\operatorname{coef}_0 = c$ and all other coefficients $0$. The Laurent polynomial with $\operatorname{coef}_1 = 1$ and all other coefficients $0$ is written $t$ and called the **indeterminate** of $R[t^{\pm 1}]$. When the indeterminate is written with another letter, the ring is written with that letter. For example, $R[A^{\pm 1}]$ is the same ring as $R[t^{\pm 1}]$ with the indeterminate written $A$.

The following hold. Below, $f, g \in R[t^{\pm 1}]$ and $m$, $n$ are integers.

1. (Ring) $f + g$ and $fg$ are Laurent polynomials, and $fg$ does not depend on the choice of $a$, $b$. With these two operations $R[t^{\pm 1}]$ is a commutative ring with identity. Its $0$ is the Laurent polynomial all of whose coefficients are $0$, its identity is $\kappa(1)$, and $\operatorname{coef}_n(-f) = -\operatorname{coef}_n(f)$.
2. (Constants) $\kappa : R \to R[t^{\pm 1}]$ is an injective ring homomorphism and $\operatorname{coef}_n(\kappa(c)f) = c \operatorname{coef}_n(f)$. From now on an element $c$ of $R$ written where an element of $R[t^{\pm 1}]$ is expected means $\kappa(c)$.
3. (Powers of the indeterminate) $t$ is a unit of $R[t^{\pm 1}]$. For every integer $m$ we have $\operatorname{coef}_m(t^m) = 1$, $\operatorname{coef}_n(t^m) = 0$ if $n \ne m$, and $\operatorname{coef}_n(t^m f) = \operatorname{coef}_{n-m}(f)$. If $f$ is $0$ outside $[a, b]$, then
   $$
   f = \sum_{k=a}^{b} \operatorname{coef}_k(f)\, t^k.
   $$
   Conversely, for $c_k \in R$ given for $a \le k \le b$, the coefficient of degree $k$ of $\sum_{k=a}^{b} c_k t^k$ is $c_k$ if $a \le k \le b$ and $0$ otherwise.
4. (The polynomial ring) For a polynomial $P \in R[X]$, let $P(t)$ be the Laurent polynomial whose coefficient of degree $n$ is $\operatorname{coef}_n(P)$ if $n \ge 0$ and $0$ if $n < 0$.
   - (i) The function $R[X] \to R[t^{\pm 1}]$ sending $P$ to $P(t)$ is an injective ring homomorphism sending $1$ to $1$; it sends the constant polynomial $c$ to $\kappa(c)$ and $X$ to $t$.
   - (ii) Its image consists of all $f$ with $\operatorname{coef}_n(f) = 0$ for every $n < 0$.
   - (iii) If $N \ge 0$ and $\operatorname{coef}_n(f) = 0$ for every $n < -N$, then there is exactly one $P \in R[X]$ with $f = t^{-N}P(t)$. Every $f$ has such an $N$.
5. (Universal property) Let $S$ be a commutative ring with identity, $\varphi : R \to S$ a ring homomorphism sending $1$ to $1$, and $u \in S^{\times}$. There is exactly one ring homomorphism $\theta : R[t^{\pm 1}] \to S$ with $\theta(\kappa(c)) = \varphi(c)$ for every $c \in R$ and $\theta(t) = u$. If $f$ is $0$ outside $[a, b]$, then
   $$
   \theta(f) = \sum_{k=a}^{b} \varphi(\operatorname{coef}_k(f))\, u^k.
   $$
   When $\varphi$ is clear, $\theta(f)$ is written $f(u)$ and called the **value** of $f$ at $u$. In particular:
   - (i) If $S = R$ and $\varphi$ is the identity function, then $f(u) \in R$ is defined for every $u \in R^{\times}$. The value $f(1)$ is the sum of the coefficients of $f$.
   - (ii) If $R = \mathbb{Z}$, the only ring homomorphism $\mathbb{Z} \to S$ sending $1$ to $1$ is the one sending an integer $k$ to $k \cdot 1$. Hence for every $u \in S^{\times}$ there is exactly one ring homomorphism $\mathbb{Z}[t^{\pm 1}] \to S$ sending $1$ to $1$ and $t$ to $u$.
6. (Substituting $t^m$) The element obtained for $S = R[t^{\pm 1}]$, $\varphi = \kappa$, $u = t^m$ is written $f(t^m)$.
   - (i) If $m \ne 0$, the ring homomorphism sending $f$ to $f(t^m)$ is injective, $\operatorname{coef}_{mk}(f(t^m)) = \operatorname{coef}_k(f)$, and $\operatorname{coef}_n(f(t^m)) = 0$ if $m \nmid n$. Its image consists of all $h \in R[t^{\pm 1}]$ with $\operatorname{coef}_n(h) = 0$ for every $n$ with $m \nmid n$.
   - (ii) The function sending $f$ to $f(t^{-1})$ is a ring isomorphism from $R[t^{\pm 1}]$ to $R[t^{\pm 1}]$ and is its own inverse. We have $\operatorname{coef}_n(f(t^{-1})) = \operatorname{coef}_{-n}(f)$.
   - (iii) For $\varphi$ and $u$ as in (5), if $h = f(t^m)$ then $h(u) = f(u^m)$.
7. (Top degree, lowest degree, width) If $f \ne 0$, the set of all integers $n$ with $\operatorname{coef}_n(f) \ne 0$ has a largest and a smallest element. They are called the **top degree** $\operatorname{maxdeg} f$ and the **lowest degree** $\operatorname{mindeg} f$ of $f$, and $\operatorname{width} f = \operatorname{maxdeg} f - \operatorname{mindeg} f$ is called the **width** of $f$. None of the three is defined for $0$. Let $f \ne 0$ and $g \ne 0$.
   - (i) $\operatorname{width} f \ge 0$. We have $\operatorname{width} f = 0$ exactly when $f = ct^n$ for some $c \ne 0$ and some integer $n$. If $P \in R[X]$ and $P \ne 0$, then $\operatorname{maxdeg} P(t) = \deg P$.
   - (ii) $\operatorname{maxdeg}(t^m f) = \operatorname{maxdeg} f + m$ and $\operatorname{mindeg}(t^m f) = \operatorname{mindeg} f + m$. Hence $\operatorname{width}(t^m f) = \operatorname{width} f$.
   - (iii) $\operatorname{maxdeg} f(t^{-1}) = -\operatorname{mindeg} f$ and $\operatorname{mindeg} f(t^{-1}) = -\operatorname{maxdeg} f$. If $m \ge 1$, the top degree, the lowest degree and the width of $f(t^m)$ are $m$ times those of $f$. Hence $\operatorname{width} f(t^m) = |m| \operatorname{width} f$ if $m \ne 0$.
   - (iv) If $M = \operatorname{maxdeg} f$ and $M' = \operatorname{maxdeg} g$, then $\operatorname{coef}_n(fg) = 0$ for $n > M + M'$, and $\operatorname{coef}_{M+M'}(fg) = \operatorname{coef}_M(f) \operatorname{coef}_{M'}(g)$. If $L = \operatorname{mindeg} f$ and $L' = \operatorname{mindeg} g$, then $\operatorname{coef}_n(fg) = 0$ for $n < L + L'$, and $\operatorname{coef}_{L+L'}(fg) = \operatorname{coef}_L(f) \operatorname{coef}_{L'}(g)$.
   - (v) If $\operatorname{maxdeg} f > \operatorname{maxdeg} g$, then $f + g \ne 0$ and $\operatorname{maxdeg}(f + g) = \operatorname{maxdeg} f$. If $\operatorname{mindeg} f < \operatorname{mindeg} g$, then $f + g \ne 0$ and $\operatorname{mindeg}(f + g) = \operatorname{mindeg} f$.
8. (Integral domains) Let $R$ be an integral domain.
   - (i) $R[t^{\pm 1}]$ is an integral domain. If $f \ne 0$ and $g \ne 0$, the top degree, the lowest degree and the width of $fg$ are the sums of those of $f$ and $g$.
   - (ii) The units of $R[t^{\pm 1}]$ are exactly the elements $ct^m$ with $c \in R^{\times}$ and $m$ an integer. In particular the units of $\mathbb{Z}[t^{\pm 1}]$ are exactly $t^m$ and $-t^m$.
9. (A subring of a field of fractions) Let $R$ be an integral domain, $K$ the field of fractions of the integral domain $R[X]$, and $\iota : R[X] \to K$ its embedding. There is exactly one ring homomorphism $\lambda : R[t^{\pm 1}] \to K$ sending $1$ to $1$ with $\lambda(P(t)) = \iota(P)$ for every $P \in R[X]$. It is injective, and its image consists of all $\iota(P)\,\iota(X)^{-N}$ with $P \in R[X]$ and $N \ge 0$.
10. (Not a principal ideal domain) The ideal $2\mathbb{Z}[t^{\pm 1}] + (1 + t)\mathbb{Z}[t^{\pm 1}]$ of $\mathbb{Z}[t^{\pm 1}]$ is not principal. Hence $\mathbb{Z}[t^{\pm 1}]$ is neither a principal ideal domain nor a Euclidean domain.
:::

## 직관

다항식은 $0, 1, 2, \dots$번 칸에 계수를 적은 장부였습니다. 로랑 다항식은 칸의 번호를 음의 정수까지 넓힌 장부입니다. 적힌 칸이 유한 개뿐이라는 약속은 그대로입니다. $3t^{-2} - 1 + t^5$은 $-2$번 칸에 $3$, $0$번 칸에 $-1$, $5$번 칸에 $1$이 적힌 장부입니다.

칸을 넓혀서 얻는 것은 $t$로 나눌 수 있다는 것입니다. $t$를 곱하면 장부 전체가 한 칸 오른쪽으로, $t^{-1}$을 곱하면 한 칸 왼쪽으로 밀립니다. 그래서 어떤 로랑 다항식이든 충분히 오른쪽으로 밀면 보통의 다항식이 됩니다. (4)의 (iii)이 이 말이고, 아래 증명은 거의 모두 "밀어서 다항식으로 만들고, 다항식환에서 계산하고, 다시 민다"는 한 가지 방법으로 합니다.

$t$에 아무 값이나 넣을 수는 없습니다. $t^{-1}$의 자리에 넣을 것이 있어야 하므로 $t$에는 가역원만 넣을 수 있고, (5)는 그것이면 충분하다고 말합니다.

장부를 밀어도 바뀌지 않는 양이 폭입니다. $t^m$을 곱한 만큼의 차이를 무시하고 로랑 다항식을 비교할 때 최고차수와 최저차수는 쓸 수 없지만 폭은 쓸 수 있습니다.

이름이 비슷한 복소해석의 로랑 급수는 항이 무한히 많을 수 있고 수렴을 따지는 함수의 전개입니다. 로랑 다항식은 계수의 유한한 목록이며 수렴과 상관이 없습니다.

## 증명

:::idea
로랑 다항식을 $N$칸 밀어 다항식으로 만드는 함수가 곱을 지킨다는 것을 계수의 식으로 확인하고, 환의 성질을 다항식환에서 옮겨 온다. 보편 성질은 다항식환의 대입 준동형에 $u^{-N}$을 곱한 것이다.
:::

:::hint
$n < -N$에서 계수가 $0$인 $f$에 대하여 $\operatorname{coef}_k(P) = \operatorname{coef}_{k-N}(f)$인 다항식 $P$를 생각합니다. $f$와 $g$를 각각 $N$칸, $M$칸 밀었다면 $fg$는 몇 칸 밀어야 할까요?
:::

:::hint
(10)에서는 생성원이 $2$를 나누어야 한다는 것과 폭의 덧셈에서 생성원의 꼴을 정합니다. 그다음 $\mathbb{Z}_2$로 가는 환 준동형을 생각합니다.
:::

:::proof
정수의 순서와 최대·최소 원소에 관한 사실은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (나)를, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]의 받아들인 사실을 쓴다. 정수마다 식으로 정해진 값을 갖는 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다. "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "다항식의 ($n$)"은 [[polynomial-ring|다항식환]]의 번호이다. $f_n = \operatorname{coef}_n(f)$, $g_n = \operatorname{coef}_n(g)$로 줄여 쓰고, $L = R[t^{\pm 1}]$로 둔다.

**(1)** *잘 정의된다.* $f$가 $[a, b]$ 밖에서도 $[a', b']$ 밖에서도 $0$이라 하자. $a''$을 $a$, $a'$ 가운데 크지 않은 쪽, $b''$을 $b$, $b'$ 가운데 작지 않은 쪽이라 하자. $\sum_{j=a''}^{b''} f_j g_{n-j}$를 합의 (4)로 $a'' \le j \le a - 1$, $a \le j \le b$, $b + 1 \le j \le b''$의 세 합으로 쪼개면, 첫째와 셋째 합의 항은 $f_j = 0$이므로 모두 $0$이고 합의 (6)의 (iv)에 의해 두 합은 $0$이다. 따라서 이 합은 $\sum_{j=a}^{b} f_j g_{n-j}$와 같고, 같은 까닭으로 $\sum_{j=a'}^{b'} f_j g_{n-j}$와도 같다. 특히 아래에서 $a$는 더 작은 것으로, $b$는 더 큰 것으로 바꾸어 써도 된다.

*로랑 다항식이다.* $g$가 $[c, d]$ 밖에서 $0$이라 하자. $a$, $c$ 가운데 크지 않은 쪽과 $b$, $d$ 가운데 작지 않은 쪽을 양 끝으로 하는 범위 밖에서 $f + g$는 $0$이다. $n < a + c$이면 $a \le j \le b$에서 $n - j < c$이므로 $g_{n-j} = 0$이고, $n > b + d$이면 $n - j > d$이므로 $g_{n-j} = 0$이다. 따라서 $fg$는 $[a + c, b + d]$ 밖에서 $0$이다.

*밀기.* $N \ge 0$에 대하여 $n < -N$인 모든 $n$에서 $f_n = 0$인 $f \in L$ 전체의 집합을 $L_N$이라 하고, $f \in L_N$에 대하여 $\operatorname{coef}_k(\pi_N(f)) = f_{k-N}$ ($k \ge 0$)인 다항식을 $\pi_N(f)$라 하자. $f$가 $[a, b]$ 밖에서 $0$이면 $k > b + N$에서 $f_{k-N} = 0$이므로 이것은 다항식이다. 다음 넷이 성립한다.

- (가) $\pi_N : L_N \to R[X]$는 전단사이다. $f \in L_N$의 계수는 $n < -N$에서 $0$, $n \ge -N$에서 $\operatorname{coef}_{n+N}(\pi_N(f))$로 정해지므로 단사이고, 이 식으로 다항식에서 $L_N$의 원소를 만들 수 있으므로 전사이다.
- (나) $f, g \in L_N$이면 $f + g \in L_N$이고 $\pi_N(f + g) = \pi_N(f) + \pi_N(g)$이다. 두 환의 덧셈이 계수마다 정해졌기 때문이다.
- (다) $f \in L_N$, $g \in L_M$이면 $fg \in L_{N+M}$이고 $\pi_{N+M}(fg) = \pi_N(f)\pi_M(g)$이다.
- (라) 모든 $f \in L$은 어떤 $L_N$에 속하고, $N \le N'$이면 $L_N \subseteq L_{N'}$이다. $f$가 $[a, b]$ 밖에서 $0$이면 $-a$와 $0$ 가운데 작지 않은 쪽을 $N$으로 잡는다.

(다)를 보이자. $f$는 $-N$보다 작은 곳에서 $0$이고, $g$에 대해서도 $-M$이 그렇다. 앞 문단에서 $a = -N$, $c = -M$으로 두면 $n < -N-M$에서 $\operatorname{coef}_n(fg) = 0$이다. $k \ge 0$이라 하고 $b \ge k - N$인 $b$를 잡아 $f$가 $[-N, b]$ 밖에서 $0$이 되게 하자. $j > k - N$이면 $(k - N - M) - j < -M$이므로 $g$의 계수가 $0$이다. 합의 (4)로 그런 항을 떼어 내고 합의 (5)로 $j = i - N$을 넣으면
$$
\begin{aligned}
&\operatorname{coef}_{k-N-M}(fg) \\
&\quad = \sum_{j=-N}^{k-N} f_j\, g_{k-N-M-j} \\
&\quad = \sum_{i=0}^{k} f_{i-N}\, g_{(k-i)-M}
\end{aligned}
$$
이고, 마지막 합은 다항식의 곱의 정의에 의해 $\pi_N(f)\pi_M(g)$의 $k$차 계수이다.

*환이다.* 덧셈은 계수마다 $(R, +)$의 덧셈이므로 $L$은 덧셈에 대해 [[group|아벨군]]이고, 항등원은 모든 계수가 $0$인 것, $f$의 역원은 $n$차 계수가 $-f_n$인 것이다. $f \in L_N$, $g \in L_M$, $h \in L_K$라 하자. (다)와 다항식환의 교환법칙에 의해 $\pi_{N+M}(fg) = \pi_{N+M}(gf)$이고, 결합법칙에 의해 $\pi_{N+M+K}((fg)h)$와 $\pi_{N+M+K}(f(gh))$는 둘 다 $\pi_N(f)\pi_M(g)\pi_K(h)$이다. (라)에 의해 $M = K$로 잡아도 되고, 그때 (나), (다)와 분배법칙에 의해 $\pi_{N+M}(f(g + h)) = \pi_{N+M}(fg + fh)$이다. (가)의 단사에 의해 $fg = gf$, $(fg)h = f(gh)$, $f(g + h) = fg + fh$이다. $\kappa(1) \in L_0$이고 $\pi_0(\kappa(1)) = 1$이므로 $\pi_N(\kappa(1)f) = \pi_N(f)$이고 $\kappa(1)f = f$이다. $1 \ne 0$이므로 $\kappa(1) \ne 0$이다. 따라서 $L$은 단위원 $\kappa(1)$을 갖는 가환환이다.

**(2)와 (3)** 정수 $m$에 대하여 $\operatorname{coef}_m = 1$이고 나머지 계수가 $0$인 로랑 다항식을 $w_m$이라 하자. $\kappa(c)$는 $[0, 0]$ 밖에서, $w_m$은 $[m, m]$ 밖에서 $0$이므로 곱의 정의에서 항이 하나뿐인 합을 얻어
$$
\begin{gathered}
\operatorname{coef}_n(\kappa(c)f) = c f_n, \\
\operatorname{coef}_n(w_m f) = f_{n-m}
\end{gathered}
$$
이다. 첫 식에서 $\kappa(c)\kappa(c') = \kappa(cc')$이고, $\kappa(c + c') = \kappa(c) + \kappa(c')$은 정의에서 나온다. $\kappa(c)$의 $0$차 계수가 $c$이므로 $\kappa$는 단사이다. 둘째 식에서 $w_m w_l = w_{m+l}$이고 $w_0 = \kappa(1)$이다. 따라서 $w_1 w_{-1} = \kappa(1)$이고 $t = w_1$은 가역원이다. $m$을 $w_m$으로 보내는 함수는 $(\mathbb{Z}, +)$에서 군 $L^{\times}$로의 준동형이고 $1$에서의 값이 $t$이므로, [[group-homomorphism|군 준동형]]의 (7)의 (iii)에 의해 모든 $m$에서 $w_m = t^m$이다.

$a \le k \le b$에서 $c_k \in R$이 정해져 있을 때, $n$차 계수를 취하는 함수는 덧셈군의 준동형이므로 합의 (7)에 의해 $\sum_{k=a}^{b} c_k t^k$의 $n$차 계수는 $\sum_{k=a}^{b} c_k \operatorname{coef}_n(t^k)$이다. $a \le n \le b$이면 합의 (6)의 (v)에 의해 $c_n$이고, 그 밖에서는 모든 항이 $0$이므로 $0$이다. $f$가 $[a, b]$ 밖에서 $0$일 때 $c_k = f_k$로 두면 두 로랑 다항식의 계수가 모두 같다.

**(4)** $P(t) \in L_0$이고 $\pi_0(P(t)) = P$이다. 곧 $P$를 $P(t)$로 보내는 함수는 $\pi_0$의 역함수이고, (나)와 (다)에 의해 환 준동형이며 단사이다. 상은 $L_0$이고 이것이 (ii)이다. 상수 다항식과 $X$의 상은 계수를 보면 $\kappa(c)$와 $t$이다. (iii)의 $f$는 $L_N$의 원소이다. (3)에 의해 $n \ge -N$에서 $t^{-N}P(t)$의 $n$차 계수는 $\operatorname{coef}_{n+N}(P)$이고 $n < -N$에서는 $0$이므로, $f = t^{-N}P(t)$인 것은 정확히 $P = \pi_N(f)$일 때이다. 마지막 문장은 (라)이다.

**(5)** *유일성과 식.* $\theta$가 두 조건을 만족하면, 가역원의 거듭제곱은 환 준동형이 지키므로([[ring-homomorphism|환 준동형]]의 정의와 $\theta(1) = \varphi(1) = 1$에 의해 $\theta(t)\theta(t^{-1}) = 1$이고, $\theta$는 $L^{\times}$에서 $S^{\times}$로의 군 준동형을 정한다) $\theta(t^k) = u^k$이다. (3)의 식에 $\theta$를 하면 진술의 식을 얻으므로 $\theta$는 하나뿐이다.

*존재.* $f$가 $[a, b]$ 밖에서 $0$일 때 $\theta(f) = \sum_{k=a}^{b} \varphi(f_k) u^k$로 정한다. (1)의 첫 문단과 같은 까닭으로 $a$, $b$에 상관없다. $f$와 $g$에 공통인 $a$, $b$를 잡으면 합의 (6)의 (i)에 의해 $\theta(f + g) = \theta(f) + \theta(g)$이다. $P \in R[X]$이면 $\theta(P(t))$는 [[evaluation-homomorphism|대입 준동형]]의 (6)의 $P^{\varphi}(u)$이다. $f = t^{-N}P(t)$이면 (3)에 의해 $f$의 $k$차 계수는 $P(t)$의 $k + N$차 계수이므로, 합의 (5)와 (9)에 의해
$$
\theta(f) = u^{-N} P^{\varphi}(u)
$$
이다. $f = t^{-N}P(t)$, $g = t^{-M}Q(t)$라 하면 (4)의 (i)에 의해 $fg = t^{-(N+M)}(PQ)(t)$이다. $P$를 $P^{\varphi}(u)$로 보내는 함수가 환 준동형이므로
$$
\begin{aligned}
\theta(fg) &= u^{-(N+M)} P^{\varphi}(u)\, Q^{\varphi}(u) \\
&= \theta(f)\theta(g)
\end{aligned}
$$
이다. $\theta(\kappa(c)) = \varphi(c)$이고 $\theta(t) = u$이다.

(i) $u = 1$이면 모든 $u^k$가 $1$이다. (ii) $1$을 $1$로 보내는 환 준동형 $\psi : \mathbb{Z} \to S$는 덧셈군의 준동형이므로 군 준동형의 (7)의 (iii)에 의해 $\psi(k) = k \cdot 1$이다. 거꾸로 $k$를 $k \cdot 1$로 보내는 함수는 [[laws-of-exponents|지수법칙]]의 (6)에 의해 합을, [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 곱을 지킨다. 뒤 문장의 환 준동형은 상수에서 이 $\psi$와 같아야 하므로 (5)의 앞부분에서 나온다.

**(6)** $t^m$은 (3)에 의해 가역원이고 $(t^m)^k = t^{mk}$이다. (5)의 식에 의해 $f(t^m) = \sum_{k=a}^{b} f_k t^{mk}$이고, 그 $n$차 계수는 $\sum_{k=a}^{b} f_k \operatorname{coef}_n(t^{mk})$이다. $m \ne 0$이라 하자. $n = mk_0$인 정수 $k_0$은 많아야 하나이다. $m \nmid n$이면 모든 항이 $0$이고, $n = mk_0$이면 $k_0$이 $a$ 이상 $b$ 이하일 때 합의 (6)의 (v)에 의해 $f_{k_0}$, 아닐 때 $0$이며 이것도 $f_{k_0}$이다. 따라서 모든 계수가 정해지고 단사이다. $h$가 (i)의 조건을 만족하면 $\operatorname{coef}_k(f) = \operatorname{coef}_{mk}(h)$로 정한 $f$는 로랑 다항식이고($h$의 $0$이 아닌 계수의 번호가 유계이므로 $f$의 것도 그렇다) $f(t^m) = h$이다. 이로써 (i)이 나온다. (ii)의 계수의 식은 (i)에서 $m = -1$로 둔 것이고, 두 번 하면 처음으로 돌아오므로 이 함수는 전단사이며 자기 자신의 역함수이다.

(iii) $f$를 $h(u)$로 보내는 함수는 두 환 준동형의 합성이므로 환 준동형이고, $c$를 $\varphi(c)$로, $t$를 $u^m$으로 보낸다. $f$를 $f(u^m)$으로 보내는 것도 그렇다. (5)의 유일성에 의해 둘은 같다.

**(7)** $f$가 $[a, b]$ 밖에서 $0$이면 $f_n \ne 0$인 $n$은 모두 $a$ 이상 $b$ 이하이다. $f \ne 0$이면 이 집합은 공집합이 아니므로 정렬 원리의 (나)에 의해 최대 원소를 갖고, $-n$들의 집합에 같은 것을 쓰면 최소 원소를 갖는다.

(i) 최대 원소는 최소 원소 이상이다. 둘이 같은 정수 $n$이면 $n$차 계수만 $0$이 아니므로 $f = f_n t^n$이고, 거꾸로 $c \ne 0$이면 $ct^n$은 $n$차 계수만 $0$이 아니다. $P(t)$의 계수는 $P$의 계수이므로 [[degree-of-a-polynomial|다항식의 차수]]의 정의에서 마지막 등식이 나온다. (ii)는 (3)의 $\operatorname{coef}_n(t^m f) = f_{n-m}$에서, (iii)은 (6)의 (i)의 계수의 식에서 나온다. $m < 0$이면 $f(t^m)$은 $f(t^{|m|})$에 $t^{-1}$을 대입한 것이므로 폭은 $|m|$배이다.

(iv) $f$는 $[L, M]$ 밖에서, $g$는 $[L', M']$ 밖에서 $0$이다. (1)의 둘째 문단에 의해 $n > M + M'$이거나 $n < L + L'$이면 $\operatorname{coef}_n(fg) = 0$이다. $n = M + M'$일 때 $L \le j < M$이면 $n - j > M'$이므로 $g_{n-j} = 0$이고, 합의 (6)의 (v)에 의해 남는 항은 $j = M$의 $f_M g_{M'}$이다. $L + L'$에서도 같은 방법으로 $j = L$의 항만 남는다.

(v) $M = \operatorname{maxdeg} f$라 하면 $n > M$에서 $f_n + g_n = 0$이고 $f_M + g_M = f_M \ne 0$이다. 최저차수도 같다.

**(8)** (i) $f \ne 0$, $g \ne 0$이면 $f_M \ne 0$, $g_{M'} \ne 0$이고 $R$이 정역이므로 $f_M g_{M'} \ne 0$이다. (7)의 (iv)에 의해 $fg \ne 0$이고 $\operatorname{maxdeg}(fg) = M + M'$이다. 최저차수도 같고, 폭은 두 등식을 뺀 것이다. (1)과 함께 $L$은 정역이다.

(ii) $c \in R^{\times}$이면 $ct^m \cdot c^{-1}t^{-m} = 1$이다. 거꾸로 $fg = 1$이면 (i)에 의해 $\operatorname{width} f + \operatorname{width} g = \operatorname{width} 1 = 0$이고 두 폭은 $0$ 이상이므로 $\operatorname{width} f = 0$, $\operatorname{width} g = 0$이다. (7)의 (i)에 의해 $f = ct^m$, $g = dt^n$이고 $cd\,t^{m+n} = 1$이다. 계수를 비교하면 $m + n = 0$, $cd = 1$이므로 $c \in R^{\times}$이다. $\mathbb{Z}^{\times} = \{1, -1\}$은 [[field|가역원과 체]]의 (2)의 (i)이다.

**(9)** [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $R[X]$는 정역이다. $X \ne 0$이므로 [[field-of-fractions|분수체]]의 (5)에 의해 $\iota(X) \ne 0$이고 $K$는 체이므로 $\iota(X)$는 가역원이다. $R$의 원소를 상수 다항식으로 보낸 뒤 $\iota$로 보내는 환 준동형과 $u = \iota(X)$에 (5)를 써서 $\lambda$를 얻는다. $P$를 $\lambda(P(t))$로 보내는 함수와 $\iota$는 $R[X]$에서 $K$로의 환 준동형으로서 상수 다항식과 $X$에서 같으므로 [[evaluation-homomorphism|대입 준동형]]의 (7)에 의해 같다. 거꾸로 $\lambda(P(t)) = \iota(P)$이면 $\lambda$의 상수와 $t$에서의 값이 정해지므로 (5)에 의해 $\lambda$는 하나뿐이다. (4)의 (iii)에 의해 모든 원소는 $t^{-N}P(t)$ 꼴이고 $\lambda(t^{-N}P(t)) = \iota(X)^{-N}\iota(P)$이다. 이것이 $0$이면 $\iota(P) = 0$이고 $\iota$가 단사이므로 $P = 0$이다. 환 준동형의 (2)에 의해 $\lambda$는 단사이고, 상은 진술의 집합이다.

**(10)** $L = \mathbb{Z}[t^{\pm 1}]$, $I = 2L + (1 + t)L$이라 하고 $I = dL$인 $d \in L$이 있다고 하자. $2 = dh$인 $h$가 있으므로 $d \ne 0$이고 (8)의 (i)에 의해 $\operatorname{width} d = 0$이다. (7)의 (i)에 의해 $d = ct^m$이고, $1 + t = dh'$인 $h'$의 계수를 비교하면 $c$는 $1$을 나눈다. 따라서 $c$는 $1$이거나 $-1$이고 $d$는 가역원이므로 $1 \in I$이다. 한편 $\mathbb{Z}_2$([[integers-modulo-n|법 2의 정수]]의 환)에서 $[1]$은 가역원이므로 (5)의 (ii)에 의해 $1$을 $[1]$로, $t$를 $[1]$로 보내는 환 준동형 $\theta : L \to \mathbb{Z}_2$가 있다. $\theta(2) = [2] = [0]$이고 $\theta(1 + t) = [2] = [0]$이므로 $I$의 모든 원소의 상은 $[0]$이다. 그러나 $\theta(1) = [1] \ne [0]$이므로 $1 \notin I$이다. 모순이다. 따라서 $I$는 [[ideal|주 아이디얼]]이 아니고 $L$은 주 아이디얼 정역이 아니다. [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)에 의해 유클리드 정역도 아니다.
:::

## 예시와 반례

:::example[두 로랑 다항식의 곱]
$\mathbb{Z}[t^{\pm 1}]$에서 $f = t^{-1} - 1 + t$, $g = 2t^{-2} + t$라 합시다. $f$는 최저차수가 $-1$, 최고차수가 $1$이고 폭이 $2$입니다. $g$는 최저차수가 $-2$, 최고차수가 $1$이고 폭이 $3$입니다. 항별로 곱해 모으면
$$
\begin{aligned}
fg &= 2t^{-3} - 2t^{-2} + 2t^{-1} \\
&\quad + 1 - t + t^2
\end{aligned}
$$
입니다. 최저차수는 $-1 + (-2) = -3$, 최고차수는 $1 + 1 = 2$, 폭은 $5 = 2 + 3$으로 (8)의 (i)과 맞습니다. $t$에 $1$을 대입하면 $f(1) = 1$, $g(1) = 3$이고 $(fg)(1) = 2 - 2 + 2 + 1 - 1 + 1 = 3$입니다.
:::

:::example[$t$와 $t^{-1}$을 맞바꾸어도 그대로인 것]
$f = t^{-1} - 1 + t$는 $f(t^{-1}) = f$를 만족합니다. $g = t + t^3 - t^4$에 대해서는 $g(t^{-1}) = t^{-1} + t^{-3} - t^{-4}$이고 이것은 $g$와 다릅니다. $g$의 폭은 $3$이고 $g(t^{-1})$의 폭도 $3$이므로 폭으로는 둘을 구별하지 못하지만, 최저차수는 $1$과 $-4$로 다릅니다.
:::

:::counterexample[정역이 아닌 환 위에서 가역원의 꼴이 깨지는 경우]
(8)의 (ii)에서 $R$이 정역이라는 가정은 뺄 수 없습니다. $\mathbb{Z}_4$는 $[2][2] = [0]$이므로 정역이 아닙니다. $\mathbb{Z}_4[t^{\pm 1}]$에서 $f = [1] + [2]t$라 하면 $f^2 = [1] + [4]t + [4]t^2 = [1]$이므로 $f$는 가역원입니다. 그런데 $f$의 폭은 $1$이므로 $f$는 $ct^m$ 꼴이 아닙니다. 폭의 덧셈도 깨집니다. $f$의 폭은 $1$인데 $f^2$의 폭은 $0$입니다.
:::

:::counterexample[가역원이 아닌 것을 대입하려는 경우]
(5)에서 $u$가 가역원이라는 조건도 필요합니다. $t$를 $2$로 보내는 환 준동형 $\theta : \mathbb{Z}[t^{\pm 1}] \to \mathbb{Z}$로서 $\theta(1) = 1$인 것이 있다면 $2\,\theta(t^{-1}) = \theta(t t^{-1}) = 1$이어야 하는데, 그런 정수 $\theta(t^{-1})$은 없습니다. 다항식환 $\mathbb{Z}[X]$에서는 $X$에 $2$를 대입할 수 있었습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[t^{\pm 1}]$에서 $t - 1$은 가역원인가? $2t^3$은?]
둘 다 아닙니다. $t - 1$은 폭이 $1$인데 (8)의 (ii)에 의해 가역원은 폭이 $0$입니다. $2t^3$은 폭이 $0$이지만 계수 $2$가 $\mathbb{Z}$의 가역원이 아닙니다. 같은 $2t^3$이 $\mathbb{R}[t^{\pm 1}]$에서는 가역원이고 그 역원은 $2^{-1}t^{-3}$입니다.
:::

:::check[$f \in \mathbb{Z}[A^{\pm 1}]$의 $0$이 아닌 계수의 번호가 모두 $4$의 배수일 때, 이것을 새 부정원의 로랑 다항식으로 읽는 방법은 하나뿐인가?]
새 부정원 $t$를 $A^4$으로 읽기로 정했다면 하나뿐입니다. (6)의 (i)을 $m = 4$에 쓰면 $f = h(A^4)$인 $h$가 정확히 하나 있습니다. $t$를 $A^{-4}$으로 읽기로 하면 $m = -4$의 경우이고, 역시 하나 있지만 앞의 $h$에 $t^{-1}$을 대입한 것이 됩니다. 어느 쪽으로 읽는지 먼저 정해야 합니다.
:::

---
title: 형식적 편도함수와 오일러의 등식
title_en: Formal Partial Derivatives and Euler's Identity
aliases: [형식적 편도함수, 동차다항식의 오일러 등식, 여러 변수 다항식의 편도함수, 형식적 연쇄법칙, formal partial derivative, Euler's identity for homogeneous polynomials, formal chain rule]
kind: theorem
field: algebraic-geometry
msc: ["13N15", "14H50", "12E05"]
level: undergrad
summary: 여러 변수의 다항식의 편도함수를 극한 없이 계수로 정의하고, 곱의 법칙과 연쇄법칙, 동차다항식의 오일러 등식을 증명한다. 편도함수가 모두 영다항식인 것은 표수 0 에서는 상수뿐이지만 표수가 소수이면 그렇지 않다. 실수 계수에서는 해석학의 편도함수와 같다.
requires: [field, ring, ring-homomorphism, characteristic-of-a-ring, polynomial-ring, evaluation-homomorphism, formal-derivative, finite-sums-in-a-ring, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, matrix-product-over-a-ring, partial-derivative, homogenization]
proof: full
sources:
  - ref: mathlib4-projective-space
    loc: "RingTheory/MvPolynomial/EulerIdentity.lean:47–52(동차다항식의 편도함수), :73–75(sum_X_mul_pderiv)"
    checked: original
    note: "출처는 n 차 동차다항식의 편도함수가 n − 1 차 동차다항식이라는 것과 오일러의 등식을 형식 증명한다. 가중치가 있는 꼴을 먼저 증명하고 가중치가 모두 1 인 경우로 얻는다. (5)에 해당하며, 이 항목은 가중치 없이 단항식마다 직접 계산한다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Affine plane curves 절, tex/alg-geom/affine-projective.tex:64–75"
    checked: original
    note: "출처는 실계수 다항식의 편도함수를 해석학의 것으로 쓴다. (7)의 (iii)이 그것과 이 항목의 형식적 편도함수가 같다는 진술이다."
  - ref: judson-abstract-algebra
    loc: "17.5 Exercises, 연습문제 25, p.221–222"
    checked: original
    note: "연습문제는 부정원이 하나인 다항식의 도함수를 계수로 정하고 합과 곱의 법칙, 표수가 0 일 때와 소수일 때 도함수가 0 인 다항식을 묻는다. (1), (2)와 (6)의 (i), (ii)에서 부정원이 하나인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 자연수이며 $P = R[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 계수 $\operatorname{coef}_\alpha$와 받침은 그 항목의 것이고, 단위 지수 $\mathbf{u}_j$는 [[exponent-vectors|지수 벡터]]의 것, 정수배 $m \cdot a$는 환의 것이다. 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]이다.

$f \in P$이고 $1 \le j \le n$일 때, 길이 $n$인 모든 지수 벡터 $\alpha$에서
$$
\operatorname{coef}_\alpha(\partial_j f) = (\alpha_j + 1) \cdot \operatorname{coef}_{\alpha + \mathbf{u}_j}(f)
$$
인 다항식 $\partial_j f \in P$를 $f$의 $j$번째 **형식적 편도함수**(formal partial derivative)라 한다. $n = 3$이고 $X, Y, Z$로 쓸 때에는 $\partial_1, \partial_2, \partial_3$을 $\partial_X, \partial_Y, \partial_Z$로 쓴다($n = 2$일 때의 $\partial_X, \partial_Y$도 같다). 기호는 다변수 해석학의 편도함수와 같고, 다항식에 쓰면 이 항목의 것이다. $r \in R^n$에서의 값 $(\partial_j f)(r)$을 $\partial_j f(r)$로 쓴다.

다음이 성립한다. $f, g \in P$이고 $1 \le i, j \le n$이다.

1. (합과 단항식) $\partial_j(f + g) = \partial_j f + \partial_j g$이고, $c \in R$이면 $\partial_j(cf) = c\,\partial_j f$이다. 상수 $c$에서 $\partial_j c = 0$이고, $\partial_j X_j = 1$, $l \ne j$이면 $\partial_j X_l = 0$이다. $\alpha_j \ge 1$이면 $\partial_j X^\alpha = \alpha_j \cdot X^{\alpha - \mathbf{u}_j}$이고, $\alpha_j = 0$이면 $\partial_j X^\alpha = 0$이다.
2. (곱) $\partial_j(fg) = (\partial_j f)g + f(\partial_j g)$이다. $m$이 자연수이면 $\partial_j(f^m) = m \cdot f^{m-1}\partial_j f$이다.
3. (순서) $\partial_i(\partial_j f) = \partial_j(\partial_i f)$이다.
4. (연쇄법칙)
   - (i) $A$가 단위원을 갖는 가환환이고 $\psi : P \to A$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이라 하자. 함수 $D : P \to A$가 모든 $f, g \in P$와 상수 $c \in R$에 대하여 $D(f + g) = D(f) + D(g)$, $D(fg) = D(f)\psi(g) + \psi(f)D(g)$, $D(c) = 0$을 만족하면, 모든 $f \in P$에서 $D(f) = \sum_{l=1}^{n} \psi(\partial_l f)\,D(X_l)$이다.
   - (ii) $Q = R[X_1, \dots, X_m]$($m$은 자연수)이고 $g_1, \dots, g_n \in Q$이며 $1 \le j \le m$이면
     $$
     \begin{aligned}
     &\partial_j\bigl(f(g_1, \dots, g_n)\bigr) \\
     &\ = \sum_{l=1}^{n} (\partial_l f)(g_1, \dots, g_n)\\
     &\qquad\qquad \cdot \partial_j g_l
     \end{aligned}
     $$
     이다.
   - (iii) $R$이 [[field|체]]이고 $n$이 $2$나 $3$이며 $M \in M_{n \times n}(R)$이면, [[homogenization|동차화]]의 $f \circ M$에 대하여 $\partial_j(f \circ M) = \sum_{l=1}^{n} m_{l,j}\,(\partial_l f) \circ M$이다.
   - (iv) $r, v \in R^n$이면 $f(r_1 + v_1T, \dots, r_n + v_nT) \in R[T]$의 상수항은 $f(r)$이고 $T$의 계수는 $\sum_{l=1}^{n} v_l\,\partial_l f(r)$이다. 여기서 $R[T]$는 부정원을 $T$로 쓴 [[polynomial-ring|다항식환]]이다.
5. (동차다항식과 오일러의 등식) $f$가 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. $d \ge 1$이면 $\partial_j f$는 $d - 1$차 동차다항식이고($0$일 수 있다), $d = 0$이면 $\partial_j f = 0$이다. 또
   $$
   \sum_{l=1}^{n} X_l\,\partial_l f = d \cdot f
   $$
   이다. 따라서 $r \in R^n$이면 $\sum_{l=1}^{n} r_l\,\partial_l f(r) = d \cdot f(r)$이다.
6. (편도함수가 모두 $0$일 때) $R = k$가 체라 하자. $\operatorname{char} k$는 [[characteristic-of-a-ring|환의 표수]]의 것이다.
   - (i) $\operatorname{char} k = 0$이면, $\partial_1 f, \dots, \partial_n f$가 모두 $0$인 것은 정확히 $f$가 상수일 때이다. 따라서 $f$가 상수가 아닌 $d$차 동차다항식이면 $\partial_l f \ne 0$인 $l$이 있고, 그런 $l$마다 $f \nmid \partial_l f$이다.
   - (ii) $\operatorname{char} k = p$가 소수이면, $\partial_1 f, \dots, \partial_n f$가 모두 $0$인 것은 정확히 $f$의 받침의 모든 지수 벡터에서 모든 성분이 $p$의 배수일 때이다.
   - (iii) $f$가 $d$차 동차다항식이고 $\operatorname{char} k \nmid d$이며 $r \in k^n$에서 $\partial_1 f(r), \dots, \partial_n f(r)$이 모두 $0$이면 $f(r) = 0$이다. $\operatorname{char} k = p$가 소수일 때 $p$차 동차다항식 $X_1^p$은 편도함수가 모두 $0$이고 $(1, 0, \dots, 0)$에서의 값이 $1$이므로, $\operatorname{char} k \nmid d$라는 가정은 뺄 수 없다.
7. (다른 도함수와의 일치)
   - (i) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형이면 $\partial_j(f^\varphi) = (\partial_j f)^\varphi$이다.
   - (ii) $j$번째가 아닌 모든 $l$에서 $a_l \in R$이 정해져 있다고 하자. $f$의 $X_j$에 다항식환 $R[X]$의 부정원 $X$를, 다른 $X_l$에 $a_l$을 대입한 다항식을 $f_* \in R[X]$라 하고 $\partial_j f$에 같은 것을 대입한 다항식을 $(\partial_j f)_*$라 하면, $f_*$의 [[formal-derivative|형식적 도함수]]는 $(\partial_j f)_*$이다.
   - (iii) $R = \mathbb{R}$이면, $x$에서의 값이 $f(x)$인 함수 $\mathbb{R}^n \to \mathbb{R}$의 $x$에서의 $j$번째 [[partial-derivative|편도함수]]는 $\partial_j f(x)$이다.
:::

:::english
Let $R$ be a commutative ring with identity (in the sense of the entry on rings), $n$ a natural number, and $P = R[X_1, \dots, X_n]$ the polynomial ring in several variables. The coefficients $\operatorname{coef}_\alpha$ and the support are those of that entry, the unit exponents $\mathbf{u}_j$ are those of the entry on exponent vectors, and integer multiples $m \cdot a$ are those of the ring. The sums $\sum$ are finite sums in a ring.

For $f \in P$ and $1 \le j \le n$, the polynomial $\partial_j f \in P$ with
$$
\operatorname{coef}_\alpha(\partial_j f) = (\alpha_j + 1) \cdot \operatorname{coef}_{\alpha + \mathbf{u}_j}(f)
$$
for every exponent vector $\alpha$ of length $n$ is called the $j$-th **formal partial derivative** of $f$. When $n = 3$ and we write $X, Y, Z$, we write $\partial_X, \partial_Y, \partial_Z$ for $\partial_1, \partial_2, \partial_3$ (and likewise $\partial_X, \partial_Y$ when $n = 2$). The symbol is the same as that of the partial derivatives of multivariable analysis; applied to a polynomial it is that of this entry. The value $(\partial_j f)(r)$ at $r \in R^n$ is written $\partial_j f(r)$.

The following hold. Here $f, g \in P$ and $1 \le i, j \le n$.

1. (Sums and monomials) $\partial_j(f + g) = \partial_j f + \partial_j g$, and $\partial_j(cf) = c\,\partial_j f$ for $c \in R$. For a constant $c$ we have $\partial_j c = 0$; also $\partial_j X_j = 1$, and $\partial_j X_l = 0$ if $l \ne j$. If $\alpha_j \ge 1$ then $\partial_j X^\alpha = \alpha_j \cdot X^{\alpha - \mathbf{u}_j}$, and if $\alpha_j = 0$ then $\partial_j X^\alpha = 0$.
2. (Products) $\partial_j(fg) = (\partial_j f)g + f(\partial_j g)$. If $m$ is a natural number, then $\partial_j(f^m) = m \cdot f^{m-1}\partial_j f$.
3. (Order) $\partial_i(\partial_j f) = \partial_j(\partial_i f)$.
4. (Chain rule)
   - (i) Let $A$ be a commutative ring with identity and $\psi : P \to A$ a ring homomorphism sending $1$ to $1$. If a function $D : P \to A$ satisfies $D(f + g) = D(f) + D(g)$, $D(fg) = D(f)\psi(g) + \psi(f)D(g)$ and $D(c) = 0$ for all $f, g \in P$ and all constants $c \in R$, then $D(f) = \sum_{l=1}^{n} \psi(\partial_l f)\,D(X_l)$ for every $f \in P$.
   - (ii) If $Q = R[X_1, \dots, X_m]$ ($m$ a natural number), $g_1, \dots, g_n \in Q$ and $1 \le j \le m$, then
     $$
     \begin{aligned}
     &\partial_j\bigl(f(g_1, \dots, g_n)\bigr) \\
     &\ = \sum_{l=1}^{n} (\partial_l f)(g_1, \dots, g_n)\\
     &\qquad\qquad \cdot \partial_j g_l.
     \end{aligned}
     $$
   - (iii) If $R$ is a field, $n$ is $2$ or $3$, and $M \in M_{n \times n}(R)$, then for $f \circ M$ of the entry on homogenization we have $\partial_j(f \circ M) = \sum_{l=1}^{n} m_{l,j}\,(\partial_l f) \circ M$.
   - (iv) If $r, v \in R^n$, then $f(r_1 + v_1T, \dots, r_n + v_nT) \in R[T]$ has constant term $f(r)$, and its coefficient of $T$ is $\sum_{l=1}^{n} v_l\,\partial_l f(r)$. Here $R[T]$ is the polynomial ring with the indeterminate written $T$.
5. (Homogeneous polynomials and Euler's identity) Let $f$ be a homogeneous polynomial of degree $d$. If $d \ge 1$, then $\partial_j f$ is homogeneous of degree $d - 1$ (it may be $0$), and if $d = 0$, then $\partial_j f = 0$. Moreover
   $$
   \sum_{l=1}^{n} X_l\,\partial_l f = d \cdot f.
   $$
   Hence $\sum_{l=1}^{n} r_l\,\partial_l f(r) = d \cdot f(r)$ for $r \in R^n$.
6. (When all partial derivatives are $0$) Let $R = k$ be a field; $\operatorname{char} k$ is that of the entry on the characteristic of a ring.
   - (i) If $\operatorname{char} k = 0$, then $\partial_1 f, \dots, \partial_n f$ are all $0$ exactly when $f$ is a constant. Hence if $f$ is a nonconstant homogeneous polynomial of degree $d$, there is $l$ with $\partial_l f \ne 0$, and $f \nmid \partial_l f$ for every such $l$.
   - (ii) If $\operatorname{char} k = p$ is a prime, then $\partial_1 f, \dots, \partial_n f$ are all $0$ exactly when, for every exponent vector in the support of $f$, all components are multiples of $p$.
   - (iii) If $f$ is homogeneous of degree $d$, $\operatorname{char} k \nmid d$, and $\partial_1 f(r), \dots, \partial_n f(r)$ are all $0$ at $r \in k^n$, then $f(r) = 0$. If $\operatorname{char} k = p$ is a prime, the homogeneous polynomial $X_1^p$ of degree $p$ has all partial derivatives $0$ and the value $1$ at $(1, 0, \dots, 0)$, so the assumption $\operatorname{char} k \nmid d$ cannot be dropped.
7. (Agreement with other derivatives)
   - (i) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, then $\partial_j(f^\varphi) = (\partial_j f)^\varphi$.
   - (ii) Let $a_l \in R$ be given for every $l$ other than $j$. Let $f_* \in R[X]$ be the polynomial obtained from $f$ by substituting the indeterminate $X$ of the polynomial ring $R[X]$ for $X_j$ and $a_l$ for the other $X_l$, and let $(\partial_j f)_*$ be obtained from $\partial_j f$ by the same substitution. Then the formal derivative of $f_*$ is $(\partial_j f)_*$.
   - (iii) If $R = \mathbb{R}$, then the $j$-th partial derivative at $x$ of the function $\mathbb{R}^n \to \mathbb{R}$ whose value at $x$ is $f(x)$ equals $\partial_j f(x)$.
:::

## 직관

$x^3y^2$을 $x$로 편미분하면 $3x^2y^2$이라는 계산에는 극한이 드러나지 않습니다. 지수를 앞으로 내리고 하나 줄일 뿐입니다. 이 규칙 자체를 정의로 삼으면 극한이 없는 유한체에서도 편도함수를 쓸 수 있습니다. 곱의 법칙과 연쇄법칙은 극한이 아니라 단항식의 계산에서 나옵니다.

오일러의 등식은 동차다항식의 모든 항이 $d$개의 문자의 곱이라는 것을 세는 식입니다. 단항식 $X^2YZ$에 $X\partial_X$를 하면 $X$의 개수인 $2$가, $Y\partial_Y$를 하면 $1$이 앞에 나오고, 더하면 전체 차수 $4$가 됩니다.

표수가 소수 $p$일 때는 지수를 앞으로 내릴 때 $p$가 $0$이 되어 정보가 사라집니다. $X^p$의 편도함수는 $0$입니다. 그래서 "편도함수가 모두 $0$이면 상수이다"는 표수 $0$에서만 맞고, 오일러의 등식에서 $f$를 되찾으려면 차수 $d$가 표수로 나누어지지 않아야 합니다.

## 증명

:::idea
모든 등식의 양변이 덧셈을 지키므로 단항식에서만 확인하면 된다. 연쇄법칙은 "곱의 법칙을 만족하는 함수는 부정원에서의 값으로 정해진다"는 (4)의 (i) 하나로 모두 얻는다.
:::

:::hint
$D(f)$와 $\sum_l \psi(\partial_l f)D(X_l)$이 같은 $f$ 전체의 집합은 덧셈과 곱셈에 대하여 닫혀 있습니까?
:::

:::proof
$\alpha$에서의 계수가 $0$이 아니면 $\alpha + \mathbf{u}_j \in \operatorname{supp} f$이다. $\alpha$에 $\alpha + \mathbf{u}_j$를 대응시키는 함수는 단사이므로(지수 벡터의 (1)의 (ii)) 그런 $\alpha$는 유한 개이고, $\partial_j f$는 다항식이다.

**(1)** 처음 두 등식은 계수를 비교하면 된다. $\operatorname{coef}_\beta(\partial_j X^\alpha) = (\beta_j + 1) \cdot \operatorname{coef}_{\beta + \mathbf{u}_j}(X^\alpha)$는 $\beta + \mathbf{u}_j = \alpha$일 때 $\alpha_j \cdot 1$이고 아니면 $0$이다. $\beta + \mathbf{u}_j = \alpha$인 $\beta$는 $\alpha_j \ge 1$일 때 $\alpha - \mathbf{u}_j$ 하나이고 $\alpha_j = 0$일 때는 없다. 상수와 부정원은 $\alpha = \mathbf{0}$과 $\alpha = \mathbf{u}_l$인 경우이다.

**(2)** 양변은 $f$와 $g$ 각각에 대하여 덧셈과 상수배를 지키므로 $f = X^\alpha$, $g = X^\beta$일 때 보이면 된다. $X_j$를 곱한 양변을 견준다. (1)에서 모든 $\alpha$에 대하여
$$
X_j\,\partial_j X^\alpha = \alpha_j \cdot X^\alpha
$$
이다($\alpha_j = 0$이면 양변이 $0$이다). 그러므로 왼쪽은 $(\alpha_j + \beta_j) \cdot X^{\alpha+\beta}$이고 오른쪽은 $\alpha_j \cdot X^\alpha X^\beta + \beta_j \cdot X^\alpha X^\beta$로 같다. $X_jh = X_jh'$이면 $h = h'$이므로(여러 변수의 다항식환의 (4)의 (iv)) 등식을 얻는다. 거듭제곱은 $m$에 대한 귀납법으로 보인다. $m = 1$이면 분명하고, $\partial_j(f^{m+1}) = (m \cdot f^{m-1}\partial_j f)f + f^m\partial_j f = (m + 1) \cdot f^m\partial_j f$이다.

**(3)** $i = j$이면 분명하다. $i \ne j$이면 양변의 $\alpha$에서의 계수는 모두 $(\alpha_i + 1)(\alpha_j + 1) \cdot \operatorname{coef}_{\alpha + \mathbf{u}_i + \mathbf{u}_j}(f)$이다. $\mathbf{u}_i$의 $j$번째 성분과 $\mathbf{u}_j$의 $i$번째 성분이 $0$이기 때문이다.

**(4)** (i) $E(f) = \sum_{l=1}^{n} \psi(\partial_l f)D(X_l)$이라 하자. (1)과 (2)에 의해 $E$도 $D$에 적은 세 등식을 만족하고, $E(X_j) = \psi(1)D(X_j) = D(X_j)$이다. $D(f) = E(f)$인 $f$ 전체의 집합은 상수와 부정원을 모두 원소로 갖고, 세 등식에 의해 합과 곱에 대하여 닫혀 있다. 모든 다항식은 상수와 부정원의 곱의 합이므로 이 집합은 $P$이다.

(ii) $A = Q$, $\psi(f) = f(g_1, \dots, g_n)$, $D(f) = \partial_j(\psi(f))$에 (i)을 쓴다. $\psi$는 상수를 그대로 두는 환 준동형이고([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)) $D$가 만족해야 할 등식은 (1), (2)이며 $D(X_l) = \partial_j g_l$이다. (iii) $g_l = \sum_{j=1}^{n} m_{l,j}X_j$에서 $\partial_j g_l = m_{l,j}$이다.

(iv) $\psi_T(f) = f(r_1 + v_1T, \dots, r_n + v_nT)$는 환 준동형 $P \to R[T]$이다(대입 준동형의 (4)). $T$에 $0$을 대입하면 상수항이 $f(r)$임을 안다. $A = R$, $\psi(f) = f(r)$이라 하고 $D(f)$를 $\psi_T(f)$의 $T$의 계수라 하자. $T$의 계수는 덧셈을 지키고, 곱 $gh$에서는 $\operatorname{coef}_1(g)\operatorname{coef}_0(h) + \operatorname{coef}_0(g)\operatorname{coef}_1(h)$이며, 상수에서 $0$이다. $D(X_l) = v_l$이므로 (i)에서 나온다.

**(5)** $\operatorname{coef}_\alpha(\partial_j f) \ne 0$이면 $|\alpha| + 1 = d$이므로 앞부분이 성립한다($d = 0$이면 그런 $\alpha$가 없다). $|\alpha| = d$이면 (2)의 증명에서 본 등식을 더해 $\sum_{l=1}^{n} X_l\,\partial_l X^\alpha = |\alpha| \cdot X^\alpha = d \cdot X^\alpha$이다. $f$는 이런 단항식의 상수배의 합이고 양변은 합과 상수배를 지킨다. $r$에서의 값은 대입 준동형으로 얻는다.

**(6)** $\partial_1 f, \dots, \partial_n f$가 모두 $0$인 것은 정확히 모든 $\beta \in \operatorname{supp} f$와 $\beta_j \ge 1$인 모든 $j$에서 $\beta_j \cdot \operatorname{coef}_\beta(f) = 0$일 때이고, 환의 표수의 (3)에 의해 정확히 $\operatorname{char} k \mid \beta_j$일 때이다. (i) 표수가 $0$이면 이것은 $\operatorname{supp} f$의 모든 원소의 모든 성분이 $0$이라는 말이다. $f$가 상수가 아닌 $d$차 동차다항식이면 $d \ge 1$이고, $\partial_l f \ne 0$이면 그 전체 차수는 $d - 1 < d$이므로 $f$가 $\partial_l f$를 나눌 수 없다. (ii) $\beta_j = 0$도 $p$의 배수이므로 바로 나온다. (iii) (5)에 의해 $d \cdot f(r) = 0$이고, 환의 표수의 (3)에 의해 $f(r) = 0$이다. $\partial_1 X_1^p = p \cdot X_1^{p-1} = 0$이다.

**(7)** (i) 양변의 계수가 $(\alpha_j + 1) \cdot \varphi(\operatorname{coef}_{\alpha + \mathbf{u}_j}(f))$로 같다. (ii) $A = R[X]$, $\psi(f) = f_*$, $D(f) = (f_*)'$에 (4)의 (i)을 쓴다. 형식적 도함수의 (1), (2), (3)에 의해 $D$는 세 등식을 만족하고, $D(X_j) = X' = 1$이며 $l \ne j$이면 $D(X_l) = 0$이다. (iii) $A = \mathbb{R}$, $\psi(f) = f(x)$이고 $D(f)$를 함수 $f$의 $x$에서의 $j$번째 편도함수라 하자. 편도함수의 (6)의 (i), (ii)에 의해 상수함수와 좌표 함수의 편도함수가 있고, (5)에 의해 편도함수가 있는 함수의 합과 곱에도 있으므로 다항식의 함수에는 늘 편도함수가 있다. 같은 (5)와 (6)에 의해 $D$는 세 등식을 만족하고 $D(X_j) = 1$, $l \ne j$이면 $D(X_l) = 0$이다. (4)의 (i)에 의해 $D(f) = \partial_j f(x)$이다.
:::

## 예시와 반례

:::example[삼차식에서 오일러의 등식]
$F = Y^2Z - X^3 + 2XZ^2 \in \mathbb{Q}[X, Y, Z]$에서 $\partial_X F = -3X^2 + 2Z^2$, $\partial_Y F = 2YZ$, $\partial_Z F = Y^2 + 4XZ$입니다. 차례로 $X$, $Y$, $Z$를 곱해 더하면 $X^3$의 계수는 $-3$, $XZ^2$의 계수는 $2 + 4 = 6$, $Y^2Z$의 계수는 $2 + 1 = 3$이고, 이것은 $3F$입니다.
:::

:::example[선을 따라 본 일차 항]
$f = X^2 + XY \in \mathbb{Z}[X, Y]$, $r = (1, 2)$, $v = (3, 1)$이면 $f(1 + 3T, 2 + T) = (1 + 3T)^2 + (1 + 3T)(2 + T) = 3 + 13T + 12T^2$입니다. $\partial_X f(r) = 2 + 2 = 4$, $\partial_Y f(r) = 1$이고 $3 \cdot 4 + 1 \cdot 1 = 13$이 $T$의 계수입니다.
:::

:::counterexample[표수 2 에서 편도함수가 모두 0 인 이차식]
$\mathbb{Z}_2$ 위의 $F = X^2 + Y^2 + Z^2$은 상수가 아니지만 $\partial_X F = 2 \cdot X = 0$이고 나머지도 $0$입니다. $(1, 0, 0)$에서 편도함수가 모두 $0$이지만 $F(1, 0, 0) = 1$입니다. (6)의 (i)과 (iii)의 가정이 모두 깨진 경우입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_3$ 위의 $F = X^3 + XY^2$에서 $\partial_X F$와 $\partial_Y F$는 무엇이고, 오일러의 등식은 무엇이 됩니까?]
$\partial_X F = 3 \cdot X^2 + Y^2 = Y^2$, $\partial_Y F = 2 \cdot XY$입니다. $X\partial_X F + Y\partial_Y F = XY^2 + 2 \cdot XY^2 = 3 \cdot XY^2 = 0$이고, $3 \cdot F = 0$과 같습니다. 차수 $3$이 표수로 나누어지므로 이 등식에서 $F$에 관한 정보를 얻지 못합니다.
:::

:::check[$f \in \mathbb{Q}[X, Y]$에서 $\partial_X f = 0$이면 $f$는 어떤 꼴입니까?]
$\beta \in \operatorname{supp} f$이면 $\beta_1 \cdot \operatorname{coef}_\beta(f) = 0$이고 표수가 $0$이므로 $\beta_1 = 0$입니다. 곧 $f$는 $Y$만으로 쓴 다항식입니다. $\partial_X f$ 하나가 $0$이라는 것만으로 상수라고 할 수는 없습니다.
:::

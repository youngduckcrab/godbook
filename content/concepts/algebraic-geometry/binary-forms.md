---
title: 부정원이 둘인 동차다항식의 영점
title_en: Zeros of Homogeneous Polynomials in Two Indeterminates
aliases: [이변수 동차다항식의 영점, 이변수 동차다항식의 영점의 중복도, 사영직선 위의 영점, 이변수 동차다항식의 일차식 분해, zeros of binary forms, multiplicity of a zero on the projective line]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "11E76"]
level: undergrad
summary: 부정원이 둘인 d차 동차다항식의 영점은 사영직선의 점이고, 점마다 일차식 하나가 대응하여 그 일차식이 나누는 횟수가 영점의 중복도이다. 서로 다른 영점의 중복도의 합은 d 이하이고, 복소수 위에서는 d 가 된다. 합이 d − 1 이상이면 이미 d 이고, 합이 d 인 영점을 함께 갖는 두 다항식은 서로 상수배이다.
requires: [field, ring-homomorphism, integral-domain, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, multiple-roots-and-derivative, polynomials-and-polynomial-functions, multiplicity-of-a-root, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, properties-of-polynomial-rings-in-several-variables, invertible-matrix-over-a-field, invertible-matrix-over-a-domain, projective-plane-over-a-field, projective-transformation, homogenization]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.2절 Intersecting a curve with a product of lines, p.5"
    checked: original
    note: "출처는 부정원이 둘인 기약 동차다항식이 대수적으로 닫힌 체에서 일차식의 곱이 된다는 것과, 한 부정원에 1 을 넣은 다항식의 근으로 그 일차식을 적는 것을 증명 없이 쓴다. (4)의 복소수 부분과 (7)이 이것에 해당한다."
  - ref: katz-curves-in-cages
    loc: "Theorem 3.1(Cage Theorem for Plane Curves)의 증명, p.7–8"
    checked: original
    note: "출처의 증명은 한 직선 위에서 차수가 많아야 d 인 두 다항식이 같은 근 d 개를 가지면 비례한다는 것을 쓴다. (6)에서 모든 e_i 가 1 인 경우에 해당한다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Appendix A. The resultant, Proposition A.3 뒤의 문단, p.30"
    checked: original
    note: "출처는 두 동차식 F(X, Y), G(X, Y) 의 Y 에 1 을 넣어 한 변수 다항식으로 옮기고, 두 동차식의 공통인수가 Y 의 거듭제곱이면 두 최고차계수가 모두 0 이어서 한 변수 다항식의 차수가 형식적 차수보다 낮아진다고 적는다. (7)의 (i)에서 [1 : 0] 의 중복도가 d − deg b 라는 것이 이 현상을 세는 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $k[U, V]$가 부정원이 둘인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자($U = X_1$, $V = X_2$). 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], $\mathbb{P}^1(k)$와 대표는 [[projective-plane-over-a-field|체 위의 사영평면]], $B \circ N$은 [[homogenization|동차화]], $Np$와 $\iota(p)$는 [[projective-transformation|사영변환]]의 (7)과 체 위의 사영평면의 (5)의 것이다. $d$는 $0$ 이상인 정수이고 $B \in k[U, V]$는 $0$이 아닌 $d$차 동차다항식이다.

$p = [u_0 : v_0] \in \mathbb{P}^1(k)$일 때, $B(cu_0, cv_0) = c^d B(u_0, v_0)$이므로 $B(u_0, v_0) = 0$인지는 $p$의 대표와 무관하다. 이 값이 $0$이면 $B(p) = 0$이라 쓰고 $p$를 $B$의 **영점**이라 한다. 대표 $(u_0, v_0)$이 정하는 일차식을 $\lambda_p = v_0U - u_0V$로 쓴다. 대표를 $c$배 하면 $\lambda_p$도 $c$배가 되므로 $\lambda_p$가 $B$를 나누는지, $\lambda_p^m$이 $B$를 나누는지는 대표와 무관하다.

1. (영점과 일차인수) $B(p) = 0$인 것은 정확히 $\lambda_p \mid B$일 때이다. $q \in \mathbb{P}^1(k)$에 대하여 $\lambda_p(q) = 0$인 것은 정확히 $q = p$일 때이다. $0$이 아닌 $1$차 동차다항식 $aU + bV$의 영점은 $[b : -a]$ 하나이고, $aU + bV$는 이 점의 일차식의 상수배이다.
2. (영점의 중복도) $B = \lambda_p^{m} C$이고 $C(p) \ne 0$인 정수 $m \ge 0$과 동차다항식 $C$가 있다. 이런 $m$은 하나뿐이고 대표와 무관하며 $0 \le m \le d$이다. 이 $m$을 $B$에서 $p$의 **중복도**(multiplicity)라 한다. 이것은 $\lambda_p^{e} \mid B$인 정수 $e \ge 0$ 가운데 가장 큰 것이다. $p$의 중복도가 $1$ 이상인 것은 정확히 $p$가 $B$의 영점일 때이다.
3. (중복도의 계산)
   - (i) $B' \in k[U, V]$도 $0$이 아닌 동차다항식이면, $BB'$에서 $p$의 중복도는 $B$에서 $p$의 중복도와 $B'$에서 $p$의 중복도의 합이다. $c \ne 0$이 상수이면 $cB$에서 $p$의 중복도는 $B$에서 $p$의 중복도와 같다.
   - (ii) $N \in GL_2(k)$이면 $B \circ N$에서 $p$의 중복도는 $B$에서 $Np$의 중복도와 같다.
   - (iii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $B^\iota$에서 $\iota(p)$의 중복도는 $B$에서 $p$의 중복도와 같다.
4. (영점과 인수분해) $r \ge 0$이고 $p_1, \dots, p_r$이 $\mathbb{P}^1(k)$의 서로 다른 점이며 $m_i$가 $B$에서 $p_i$의 중복도라 하자.
   - (i) $B = \lambda_{p_1}^{m_1} \cdots \lambda_{p_r}^{m_r}\, C$이고 모든 $i$에서 $C(p_i) \ne 0$인 동차다항식 $C$가 있다. 따라서 $m_1 + \cdots + m_r \le d$이다. 특히 $B$의 서로 다른 영점은 많아야 $d$개이다.
   - (ii) $m_1 + \cdots + m_r = d$가 되게 서로 다른 점의 열을 잡을 수 있는 것은 정확히 $B$가 상수와 $d$개의 $1$차 동차다항식의 곱일 때이다. 이때 "$B$의 영점의 중복도의 합은 $d$이다"라고 한다.
   - (iii) $k = \mathbb{C}$이면 $B$의 영점의 중복도의 합은 늘 $d$이다. 특히 $d \ge 1$이면 $B$는 영점을 갖는다.
5. (하나만 모자라는 일은 없다) $d \ge 1$이고 $p_1, \dots, p_r$이 서로 다른 점이며, $B$에서 $p_i$의 중복도가 $e_i \ge 0$ 이상이고 $e_1 + \cdots + e_r = d - 1$이라 하자. 그러면
   $$
   B = \lambda_{p_1}^{e_1} \cdots \lambda_{p_r}^{e_r}\,(aU + bV)
   $$
   이고 $(a, b) \ne (0, 0)$인 $a, b \in k$가 있다. 따라서 $B$의 영점의 중복도의 합은 $d$이다.
6. (영점이 정하는 다항식) $B' \in k[U, V]$도 $0$이 아닌 $d$차 동차다항식이고, $p_1, \dots, p_r$이 서로 다른 점이며 $e_1 + \cdots + e_r = d$인 $e_i \ge 0$이 있어 $B$와 $B'$ 모두에서 $p_i$의 중복도가 $e_i$ 이상이면, $B' = cB$인 $c \in k$, $c \ne 0$이 있다.
7. (부정원이 하나인 다항식과의 비교) $b \in k[X]$를 $B$의 $U$에 $X$를, $V$에 $1$을 대입한 다항식이라 하자. 곧 $\operatorname{coef}_j(b)$는 $0 \le j \le d$이면 $B$의 $U^jV^{d-j}$의 계수이고, $j > d$이면 $0$이다. $b \ne 0$이고 $\deg b \le d$이다.
   - (i) $B$에서 $[1 : 0]$의 중복도는 $d - \deg b$이다.
   - (ii) $c \in k$이면 $B$에서 $[c : 1]$의 중복도는 $(X - c)^m \mid b$인 가장 큰 $m$이다. 따라서 이 수가 $1$ 이상인 것은 정확히 $c$가 $b$의 근일 때이고, $2$ 이상인 것은 정확히 $c$가 $b$의 [[multiple-roots-and-derivative|중근]]일 때이다.
   - (iii) $k = \mathbb{R}$이면 $B$에서 $[c : 1]$의 중복도는 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 다항함수 $\operatorname{ev}_{\mathbb{R}}(b)$에서 $c$의 [[multiplicity-of-a-root|근의 중복도]]와 같다.
:::

:::english
Let $k$ be a field and $k[U, V]$ the polynomial ring in two indeterminates of the entry on polynomial rings in several variables ($U = X_1$, $V = X_2$). Homogeneous polynomials are those of the entry on total degree and homogeneous polynomials, $\mathbb{P}^1(k)$ and representatives are those of the entry on the projective plane over a field, $B \circ N$ is that of the entry on homogenization, and $Np$ and $\iota(p)$ are those of (7) of the entry on projective transformations and (5) of the entry on the projective plane over a field. Here $d$ is an integer with $d \ge 0$ and $B \in k[U, V]$ is a nonzero homogeneous polynomial of degree $d$.

For $p = [u_0 : v_0] \in \mathbb{P}^1(k)$ we have $B(cu_0, cv_0) = c^d B(u_0, v_0)$, so whether $B(u_0, v_0) = 0$ does not depend on the representative of $p$. If this value is $0$ we write $B(p) = 0$ and call $p$ a **zero** of $B$. The linear polynomial given by the representative $(u_0, v_0)$ is written $\lambda_p = v_0U - u_0V$. Multiplying the representative by $c$ multiplies $\lambda_p$ by $c$, so whether $\lambda_p$ divides $B$, and whether $\lambda_p^m$ divides $B$, does not depend on the representative.

1. (Zeros and linear factors) $B(p) = 0$ exactly when $\lambda_p \mid B$. For $q \in \mathbb{P}^1(k)$, $\lambda_p(q) = 0$ exactly when $q = p$. A nonzero homogeneous polynomial $aU + bV$ of degree $1$ has the single zero $[b : -a]$, and $aU + bV$ is a constant multiple of the linear polynomial of this point.
2. (Multiplicity of a zero) There are an integer $m \ge 0$ and a homogeneous polynomial $C$ with $B = \lambda_p^{m} C$ and $C(p) \ne 0$. Such an $m$ is unique, does not depend on the representative, and satisfies $0 \le m \le d$. This $m$ is called the **multiplicity** of $p$ in $B$. It is the largest integer $e \ge 0$ with $\lambda_p^{e} \mid B$. The multiplicity of $p$ is at least $1$ exactly when $p$ is a zero of $B$.
3. (Computing multiplicities)
   - (i) If $B' \in k[U, V]$ is also a nonzero homogeneous polynomial, the multiplicity of $p$ in $BB'$ is the sum of the multiplicity of $p$ in $B$ and the multiplicity of $p$ in $B'$. If $c \ne 0$ is a constant, the multiplicity of $p$ in $cB$ equals the multiplicity of $p$ in $B$.
   - (ii) If $N \in GL_2(k)$, the multiplicity of $p$ in $B \circ N$ equals the multiplicity of $Np$ in $B$.
   - (iii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, the multiplicity of $\iota(p)$ in $B^\iota$ equals the multiplicity of $p$ in $B$.
4. (Zeros and factorization) Let $r \ge 0$, let $p_1, \dots, p_r$ be distinct points of $\mathbb{P}^1(k)$, and let $m_i$ be the multiplicity of $p_i$ in $B$.
   - (i) There is a homogeneous polynomial $C$ with $B = \lambda_{p_1}^{m_1} \cdots \lambda_{p_r}^{m_r}\, C$ and $C(p_i) \ne 0$ for every $i$. Hence $m_1 + \cdots + m_r \le d$. In particular $B$ has at most $d$ distinct zeros.
   - (ii) A list of distinct points with $m_1 + \cdots + m_r = d$ can be found exactly when $B$ is a product of a constant and $d$ homogeneous polynomials of degree $1$. In this case we say that "the multiplicities of the zeros of $B$ add up to $d$".
   - (iii) If $k = \mathbb{C}$, the multiplicities of the zeros of $B$ always add up to $d$. In particular $B$ has a zero if $d \ge 1$.
5. (Never exactly one short) Let $d \ge 1$, let $p_1, \dots, p_r$ be distinct points, let the multiplicity of $p_i$ in $B$ be at least $e_i \ge 0$, and let $e_1 + \cdots + e_r = d - 1$. Then there are $a, b \in k$ with $(a, b) \ne (0, 0)$ and
   $$
   B = \lambda_{p_1}^{e_1} \cdots \lambda_{p_r}^{e_r}\,(aU + bV).
   $$
   Hence the multiplicities of the zeros of $B$ add up to $d$.
6. (The polynomial determined by its zeros) Let $B' \in k[U, V]$ also be a nonzero homogeneous polynomial of degree $d$, let $p_1, \dots, p_r$ be distinct points, and let $e_i \ge 0$ satisfy $e_1 + \cdots + e_r = d$. If the multiplicity of $p_i$ is at least $e_i$ in both $B$ and $B'$, then $B' = cB$ for some $c \in k$, $c \ne 0$.
7. (Comparison with polynomials in one indeterminate) Let $b \in k[X]$ be the polynomial obtained by substituting $X$ for $U$ and $1$ for $V$ in $B$. That is, $\operatorname{coef}_j(b)$ is the coefficient of $U^jV^{d-j}$ in $B$ if $0 \le j \le d$, and $0$ if $j > d$. We have $b \ne 0$ and $\deg b \le d$.
   - (i) The multiplicity of $[1 : 0]$ in $B$ is $d - \deg b$.
   - (ii) If $c \in k$, the multiplicity of $[c : 1]$ in $B$ is the largest $m$ with $(X - c)^m \mid b$. Hence it is at least $1$ exactly when $c$ is a root of $b$, and at least $2$ exactly when $c$ is a multiple root of $b$.
   - (iii) If $k = \mathbb{R}$, the multiplicity of $[c : 1]$ in $B$ equals the multiplicity of the root $c$ in the polynomial function $\operatorname{ev}_{\mathbb{R}}(b)$ of the entry on polynomials and polynomial functions.
:::

## 직관

부정원이 하나인 $d$차 다항식은 근을 많아야 $d$개 갖습니다. 부정원 $V$를 하나 더해 모든 항의 차수를 $d$로 맞추면 근은 비 $[u : v]$가 됩니다. $U^2 - 3UV + 2V^2$의 영점은 $[1 : 1]$과 $[2 : 1]$이고, 이것은 $X^2 - 3X + 2$의 근 $1$, $2$입니다.

새로 생기는 것은 $[1 : 0]$ 하나입니다. 차수가 $d$라고 하면서 $X^d$의 계수가 $0$이면 근이 모자라게 되는데, 모자란 만큼이 $[1 : 0]$에 가 있습니다. (7)의 (i)이 그 셈입니다. 덕분에 "최고차계수가 $0$일 때"를 따로 말하지 않아도 됩니다.

(5)는 작지만 자주 쓰입니다. $d$개 가운데 $d - 1$개의 영점을 $k$ 안에서 찾으면 남은 인수는 일차식이고, 일차식의 영점은 $k$ 안에 있습니다. 그래서 남은 하나는 더 큰 체로 나가지 않아도 찾아집니다.

## 증명

:::idea
점 $p$를 가역행렬로 $[0 : 1]$로 옮기면 $B(p) = 0$은 $V^d$의 계수가 $0$이라는 말이 되고, 그것은 모든 항에 $U$가 있다는 말이다. 중복도는 나누어지는 만큼 나누어 얻고, 여러 점에서는 서로 다른 점의 일차식이 서로의 점에서 $0$이 아니라는 것을 쓴다.
:::

:::hint
$q \ne p$이면 $\lambda_p(q)$는 $0$입니까? $\lambda_p^m C$에서 $q$의 중복도는 $C$에서 $q$의 중복도와 어떤 관계입니까?
:::

:::proof
$k[U, V]$는 정역이고 가역원은 $0$이 아닌 상수이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)). $0$이 아닌 동차다항식의 인수는 동차이다(동차화의 (4)).

**(1)** $\lambda_p(q) = 0$인 것은 $q = [u_1 : v_1]$이라 하면 정확히 $v_0u_1 = u_0v_1$일 때이고, 체 위의 사영평면의 (1)의 (ii)에 의해 정확히 $q = p$일 때이다. $aU + bV \ne 0$이면 $[b : -a]$의 대표 $(b, -a)$로 만든 일차식이 $-aU - bV$이므로 뒷부분도 성립한다. 특히 $p$를 영점으로 갖는 $0$이 아닌 $1$차 동차다항식은 $\lambda_p$의 상수배이다.

$p$와 다른 점 $[w]$를 잡고($\mathbb{P}^1(k)$에는 점이 셋 이상 있다) 첫째 열이 $w$, 둘째 열이 $(u_0, v_0)$인 행렬을 $N$이라 하자. 두 열은 일차독립이므로 $N$은 가역이고([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)) $N(0, 1) = (u_0, v_0)$이다. $B(u_0, v_0) = (B \circ N)(0, 1)$은 $B \circ N$의 $V^d$의 계수이다. 이것이 $0$인 것은 정확히 $B \circ N$의 받침의 모든 지수 벡터에서 첫째 성분이 $1$ 이상일 때, 곧 정확히 $U \mid B \circ N$일 때이고([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (7)), 동차화의 (7)의 (iv)에 의해 정확히 $U \circ N^{-1} \mid B$일 때이다. $U \circ N^{-1}$은 $0$이 아닌 $1$차 동차다항식이고 $(u_0, v_0)$에서의 값이 $N^{-1}(u_0, v_0) = (0, 1)$의 첫째 성분 $0$이므로 $\lambda_p$의 $0$이 아닌 상수배이다.

**(2)** $\lambda_p^e \mid B$이면 차수를 견주어 $e \le d$이다. $e = 0$은 이 조건을 만족하므로 그런 $e$ 가운데 가장 큰 것 $m$이 있다. $B = \lambda_p^m C$라 하면 $C$는 동차이고, $C(p) = 0$이면 (1)에 의해 $\lambda_p \mid C$가 되어 $m$이 가장 크다는 것에 어긋난다. $B = \lambda_p^{m}C = \lambda_p^{m'}C'$이고 $C(p) \ne 0$, $C'(p) \ne 0$이며 $m < m'$이라 하면, 정역에서 약분해 $C = \lambda_p^{m'-m}C'$이고 $C(p) = 0$이 되어 어긋난다. 그러므로 $m$은 하나뿐이다. (1)에 의해 $m \ge 1$인 것은 정확히 $B(p) = 0$일 때이다.

**(3)** (i) $B = \lambda_p^mC$, $B' = \lambda_p^{m'}C'$이면 $BB' = \lambda_p^{m+m'}CC'$이고 $(CC')(p) \ne 0$이다. 상수의 중복도는 $0$이다. (ii) $q = Np$라 하고 $B = \lambda_q^mC$, $C(q) \ne 0$이라 하자. 그러면 $B \circ N = (\lambda_q \circ N)^m(C \circ N)$이다. $\lambda_q \circ N$은 $0$이 아닌 $1$차 동차다항식이고 $p$에서의 값이 $\lambda_q(Np) = 0$이므로 $\lambda_p$의 상수배이고, $(C \circ N)(p) = C(Np) \ne 0$이다. (iii) $B^\iota = (\lambda_p^\iota)^mC^\iota$이고 $\lambda_p^\iota$는 $\iota(p)$의 일차식이며, $\iota$가 단사이므로 $C^\iota(\iota(p)) = \iota(C(p)) \ne 0$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (5)).

**(4)** (i) $r$에 대한 귀납법으로 보인다. $r = 0$이면 $C = B$이다. $r$일 때 $B = \lambda_{p_1}^{m_1} \cdots \lambda_{p_r}^{m_r}\,C$를 얻었고 $p_{r+1}$이 이 점들과 다르다고 하자. $i \le r$이면 (1)에 의해 $\lambda_{p_i}(p_{r+1}) \ne 0$이므로 (3)의 (i)에 의해 $C$에서 $p_{r+1}$의 중복도는 $m_{r+1}$이다. $C = \lambda_{p_{r+1}}^{m_{r+1}}C'$이고 $C'(p_{r+1}) \ne 0$이라 하면, $C(p_i) \ne 0$이므로 $C'(p_i) \ne 0$이다. 차수를 견주면 중복도의 합은 $d$ 이하이고, 영점의 중복도는 $1$ 이상이므로 영점은 많아야 $d$개이다.

(ii) 합이 $d$이면 (i)의 $C$는 $0$차, 곧 상수이다. 거꾸로 $B$가 상수와 $d$개의 $1$차 동차다항식의 곱이면, (1)에 의해 각 인수를 그 영점의 일차식의 상수배로 바꾸고 영점이 같은 것끼리 모아 $B = c\lambda_{p_1}^{m_1} \cdots \lambda_{p_r}^{m_r}$으로 쓸 수 있다. 여기서 $p_i$는 서로 다르고 $m_1 + \cdots + m_r = d$이다. (1)과 (3)의 (i)에 의해 $p_i$의 중복도는 $m_i$이다.

(iii) $d$에 대한 귀납법으로 $B$가 상수와 $d$개의 $1$차 동차다항식의 곱임을 보인다. $d = 0$이면 $B$는 상수이다. $d \ge 1$이라 하자. $B(1, 0) = 0$이면 $[1 : 0]$이 영점이다. $B(1, 0) \ne 0$이면 $U^d$의 계수가 $0$이 아니므로 (7)의 $b$는 차수가 $d$이고, 다항식과 다항함수의 (4)의 (ii)에 의해 근 $c$를 갖는다. $B(c, 1) = b(c) = 0$이므로 $[c : 1]$이 영점이다. 어느 경우에나 영점 $p$가 있고 (1)에 의해 $B = \lambda_pB_1$이며 $B_1$은 $d - 1$차이다.

**(5)** 중복도가 $e_i$ 이상이므로 (4)의 (i)에 의해 $\lambda_{p_1}^{e_1} \cdots \lambda_{p_r}^{e_r}$은 $B$를 나누고, 몫은 $0$이 아닌 $1$차 동차다항식이다. 그래서 $B$는 상수와 $d$개의 $1$차 동차다항식의 곱이고 (4)의 (ii)를 쓰면 된다.

**(6)** 같은 까닭으로 $\lambda_{p_1}^{e_1} \cdots \lambda_{p_r}^{e_r}$은 $B$와 $B'$을 나누고, 차수가 모두 $d$이므로 두 몫은 $0$이 아닌 상수이다.

**(7)** 대입은 상수 $a$를 상수 다항식 $a$로 보내는 $k \to k[X]$와 열 $(X, 1)$에 대한 대입 준동형의 (4)이다. $B$는 $d$차 동차이므로 $B = \sum_{j=0}^{d} b_jU^jV^{d-j}$ 꼴이고 $b = \sum_{j=0}^{d} b_jX^j$이다. $B \ne 0$이므로 $b \ne 0$이다. (i) $[1 : 0]$의 일차식은 $-V$이다. $V^e \mid B$인 것은 정확히 $b_j \ne 0$인 모든 $j$에서 $d - j \ge e$일 때이고, 정확히 $d - \deg b \ge e$일 때이다. (ii) $B = \lambda_p^mC$이고 $p = [c : 1]$, $\lambda_p = U - cV$, $C(c, 1) \ne 0$이면 대입하여 $b = (X - c)^mg$이고 $g(c) = C(c, 1) \ne 0$이다. $(X - c)^{m+1} \mid b$라면 정역 $k[X]$에서 약분해 $X - c \mid g$이고 $g(c) = 0$이 되어 어긋난다. 나머지는 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)와 중근의 정의이다. (iii) $\operatorname{ev}_{\mathbb{R}}$는 환 준동형이므로 (ii)의 등식에서 $\operatorname{ev}_{\mathbb{R}}(b) = (t - c)^m\operatorname{ev}_{\mathbb{R}}(g)$이고 $\operatorname{ev}_{\mathbb{R}}(g)(c) \ne 0$이다. 근의 중복도의 (1)에 의해 그 중복도는 $m$이다.
:::

## 예시와 반례

:::example[영점 하나가 [1 : 0] 인 삼차식]
$B = U^2V - 4UV^2 + 4V^3 \in \mathbb{Q}[U, V]$에서 $b = X^2 - 4X + 4 = (X - 2)^2$입니다. $[2 : 1]$의 중복도는 $2$이고, $[1 : 0]$의 중복도는 $3 - \deg b = 1$입니다. 합은 $3$이고 $B = V(U - 2V)^2$입니다.
:::

:::example[두 영점에서 셋째 영점 찾기]
$B = 2U^3 - 3U^2V - 3UV^2 + 2V^3 \in \mathbb{Q}[U, V]$는 $B(2, 1) = 16 - 12 - 6 + 2 = 0$이고 $B(-1, 1) = -2 - 3 + 3 + 2 = 0$입니다. (5)에 의해 남은 인수는 일차식 $aU + bV$입니다. $(U - 2V)(U + V)(aU + bV)$에서 $U^3$의 계수는 $a = 2$이고 $V^3$의 계수는 $-2b = 2$이므로 $b = -1$입니다. 셋째 영점은 $2U - V$의 영점 $[1 : 2]$입니다.
:::

:::counterexample[실수 위에서 영점이 없는 이차식]
$U^2 + V^2 \in \mathbb{R}[U, V]$는 $(u, v) \ne (0, 0)$에서 양수이므로 영점이 없고, 중복도의 합은 $0$입니다. 복소수로 옮기면 $(U - iV)(U + iV)$가 되어 $[i : 1]$과 $[-i : 1]$의 중복도가 $1$씩이고 합이 $2$입니다. (4)의 (iii)에서 복소수라는 가정이 쓰인 곳입니다.
:::

:::counterexample[영점의 집합이 같아도 상수배가 아닌 두 식]
$U^2V$와 $UV^2$은 차수가 $3$으로 같고 영점이 $[0 : 1]$, $[1 : 0]$으로 같지만 서로 상수배가 아닙니다. (6)의 조건에는 중복도까지 들어 있습니다. $U^2V$에서는 두 점의 중복도가 $2$, $1$이고 $UV^2$에서는 $1$, $2$입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2[U, V]$에서 $\mathbb{P}^1(\mathbb{Z}_2)$의 모든 점을 영점으로 갖는 $0$이 아닌 동차다항식의 가장 작은 차수는 얼마입니까?]
$3$입니다. $\mathbb{P}^1(\mathbb{Z}_2)$에는 점이 셋 있고, (4)에 의해 서로 다른 영점은 많아야 차수만큼이므로 차수는 $3$ 이상입니다. 세 점 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$의 일차식을 곱한 $UV(U + V) = U^2V + UV^2$이 그런 다항식입니다.
:::

:::check[$B \in \mathbb{R}[U, V]$가 $0$이 아닌 $4$차 동차다항식이고 서로 다른 영점 둘의 중복도가 $2$와 $1$이라 합시다. $\mathbb{P}^1(\mathbb{R})$에서 $B$의 영점의 중복도의 합은 $3$일 수 있습니까?]
없습니다. $d = 4$이고 $2 + 1 = d - 1$이므로 (5)에 의해 합은 $4$입니다. 남은 일차인수의 영점이 두 점 가운데 하나라면 그 점의 중복도가 $1$만큼 더 커서 중복도가 $2$와 $1$이라는 가정에 어긋납니다. 그러므로 남은 영점은 중복도가 $1$인 셋째 점입니다.
:::

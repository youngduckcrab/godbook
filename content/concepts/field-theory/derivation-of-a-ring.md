---
title: 환의 미분
title_en: Derivations of a Commutative Ring
aliases: [가환환의 미분, 미분환, 미분체, 로그 미분, 라이프니츠 규칙, derivation, differential ring, differential field, logarithmic derivative, Leibniz rule]
kind: definition
field: field-theory
msc: ["12H05", "13N15"]
level: undergrad
summary: 합을 합으로 보내고 곱의 법칙을 만족하는 함수를 환의 미분이라 한다. 거듭제곱과 몫의 법칙, 로그 미분의 덧셈 법칙이 이 두 등식에서 나온다. 다항식환 위의 미분은 계수와 부정원에서의 값으로 하나로 정해지고, 미분은 분수환으로 하나로 늘어난다.
requires: [ring, subring, field, subfield, group-homomorphism, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, polynomial-ring-in-several-variables, substitution-in-several-variables, formal-partial-derivatives, ring-of-fractions]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, Definition 1.2.1, p.3"
    checked: original
    note: "출처는 서로 교환하는 미분이 여러 개인 환을 정의하고, 미분이 하나인 경우를 'ordinary differential ring' 이라 부른다. 이 항목의 미분환은 미분이 하나인 경우이고, 단위원을 갖는 가환환만 다룬다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/RingTheory/Derivation/Basic.lean:49–53 (Derivation), 142 (leibniz_pow), 498–514 (leibniz_inv, leibniz_div, leibniz_zpow); Mathlib/RingTheory/Derivation/MapCoeffs.lean:102–106 (mapCoeffs), 124–127 (deriv_aeval_eq), 134–136 (implicitDeriv); Mathlib/FieldTheory/Differential/Basic.lean:29–49 (logDeriv, logDeriv_mul, logDeriv_pow)"
    checked: original
    note: "출처의 Derivation 은 환에서 가군으로 가는 사상이고, 단위원을 0 으로 보낸다는 것을 조건에 넣는다. 이 항목은 값이 다른 환에 있는 경우를 환 준동형 θ 를 따르는 미분으로 적고, 단위원이 0 으로 간다는 것은 곱의 법칙에서 얻는다. (5)의 식은 deriv_aeval_eq, (5)의 (ii)의 한 변수의 경우는 implicitDeriv 이다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, p.3"
    checked: original
    note: "출처는 미분을 몫의 법칙으로 국소화에 늘인다고 적는다. (6)은 그것이 뜻이 있다는 것과 하나뿐이라는 것을 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$과 $B$가 단위원을 갖는 가환환([[ring|환]]의 뜻이고, 따라서 $0 \ne 1$이다)이라 하자. 정수배 $m \cdot a$는 환의 것, 부분환은 [[subring|부분환]], 가역원과 체는 [[field|가역원과 체]], 부분체는 [[subfield|부분체]]의 뜻이다. 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]], 곱과 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $n$은 자연수이고, $R[X]$와 $R[X_1, \dots, X_n]$은 [[polynomial-ring|다항식환]]과 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다.

**환의 미분.** 함수 $\delta : R \to R$이 $R$의 **미분**(derivation)인 것은 정확히 모든 $a, b \in R$에서
$$
\begin{aligned}
\delta(a + b) &= \delta(a) + \delta(b), \\
\delta(ab) &= a\,\delta(b) + b\,\delta(a)
\end{aligned}
$$
일 때이다. 둘째 등식을 **곱의 법칙**(Leibniz rule)이라 한다. $R$과 그 미분 $\delta$의 쌍을 **미분환**(differential ring)이라 하고, $R$이 체이면 **미분체**(differential field)라 한다. $\delta$가 분명하면 $R$만 적고 $\delta(a)$를 $a'$으로 쓴다. $a^{(0)} = a$이고 $0$ 이상인 정수 $k$에서 $a^{(k+1)} = (a^{(k)})'$이다. $a$가 다항식 $f$일 때 $f'$은 언제나 [[formal-derivative|형식적 도함수]]를 뜻한다.

**미분 부분환과 미분 확대체.** $R$이 미분환이고 $R_0$이 $1 \in R_0$인 $R$의 부분환이며 모든 $a \in R_0$에서 $a' \in R_0$일 때, $R_0$을 $R$의 **미분 부분환**(differential subring)이라 한다. 이때 $R_0$은 $\delta$를 제한한 함수로 미분환이다. $R$이 미분체이고 $R_0$이 $R$의 부분체이면서 미분 부분환이면 $R_0$을 $R$의 **미분 부분체**, $R$을 $R_0$의 **미분 확대체**(differential extension field)라 한다.

**계수를 미분한 다항식.** $R$이 미분환이고 $f$가 $R$ 위의 (한 변수나 여러 변수의) 다항식일 때, $f$의 각 계수 $c$를 $c'$으로 바꾼 다항식을 $f^{\delta}$로 쓴다.

**준동형을 따르는 미분.** $\theta : R \to B$가 $\theta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. 함수 $D : R \to B$가 **$\theta$를 따르는 미분**(derivation along $\theta$)인 것은 정확히 모든 $a, b \in R$에서
$$
\begin{aligned}
D(a + b) &= D(a) + D(b), \\
D(ab) &= \theta(a)D(b) + \theta(b)D(a)
\end{aligned}
$$
일 때이다. $R$의 미분은 항등함수 $R \to R$를 따르는 미분이다. 그래서 아래에서 $D$에 대해 말한 것은 $\theta$를 지우고 $D(a)$를 $a'$으로 읽으면 미분환에서 성립한다.

다음이 성립한다. $D$는 $\theta$를 따르는 미분이고 $a, b \in R$이다.

1. (합과 단위원) $D$는 덧셈군의 준동형이다. 따라서 $D(0) = 0$, $D(-a) = -D(a)$이고, 정수 $m$에서 $D(m \cdot a) = m \cdot D(a)$이며, 유한 합의 값은 값의 유한 합이다. $D(1) = 0$이고, $D(c) = 0$이면 $D(ca) = \theta(c)D(a)$이다. 값이 모두 $0$인 함수는 $\theta$를 따르는 미분이다.
2. (곱, 거듭제곱, 몫)
   - (i) $a_1, \dots, a_n \in R$이면 $D(a_1 \cdots a_n)$은 $j = 1, \dots, n$에 걸친 $c_j$의 합이다. $c_j$는 곱 $\theta(a_1) \cdots \theta(a_n)$에서 $j$번째 항만 $D(a_j)$로 바꾼 곱이다. 특히 $D(a^n) = n \cdot \theta(a)^{n-1}D(a)$이다.
   - (ii) $b$가 $R$의 가역원이면
     $$
     \begin{aligned}
     &D(ab^{-1}) \\
     &\quad = \theta(b)^{-2}\bigl(\theta(b)D(a) \\
     &\qquad\quad - \theta(a)D(b)\bigr)
     \end{aligned}
     $$
     이고, 모든 정수 $m$에서 $D(b^m) = m \cdot \theta(b)^{m-1}D(b)$이다. 미분환에서는 $(ab^{-1})' = (a'b - ab')b^{-2}$이다.
3. (로그 미분) $R$이 미분환이고 $u$가 $R$의 가역원일 때 $u'u^{-1}$을 $u$의 **로그 미분**(logarithmic derivative)이라 하고 $\dfrac{u'}{u}$로 쓴다. $r \ge 0$이고 $u_1, \dots, u_r$이 $R$의 가역원이며 $m_1, \dots, m_r$이 정수이면, $u = u_1^{m_1} \cdots u_r^{m_r}$에 대하여
   $$
   \frac{u'}{u} = \sum_{i=1}^{r} m_i \cdot \frac{u_i'}{u_i}
   $$
   이다. 특히 $\dfrac{(uv)'}{uv} = \dfrac{u'}{u} + \dfrac{v'}{v}$이고 $u^{-1}$의 로그 미분은 $-\dfrac{u'}{u}$이다.
4. (다항식환에서 나가는 미분) $P = R[X_1, \dots, X_n]$이고 $\psi : P \to B$가 $\psi(1) = 1$인 환 준동형이라 하자. $D_0 : R \to B$가, $c$를 상수 다항식 $c$의 값 $\psi(c)$로 보내는 준동형을 따르는 미분이고 $b_1, \dots, b_n \in B$이면, 모든 $c \in R$에서 $D_1(c) = D_0(c)$이고 모든 $j$에서 $D_1(X_j) = b_j$인, $\psi$를 따르는 미분 $D_1 : P \to B$가 정확히 하나 있다. $\partial_j$가 [[formal-partial-derivatives|형식적 편도함수]]일 때
   $$
   \begin{aligned}
   D_1(f) &= \sum_{\alpha \in \operatorname{supp} f} D_0(\operatorname{coef}_\alpha(f)) \\
   &\qquad\qquad \cdot \psi(X^\alpha) \\
   &\quad + \sum_{j=1}^{n} \psi(\partial_j f)\,b_j
   \end{aligned}
   $$
   이다. 한 변수의 $R[X]$에서도 같고, 그때 둘째 합은 $\psi(f')D_1(X)$이다.
5. (대입과 다항식환의 미분) $R$이 미분환이라 하자.
   - (i) $f \in R[X]$이고 $a \in R$이면 $f(a)' = f^{\delta}(a) + f'(a)\,a'$이다. $f \in R[X_1, \dots, X_n]$이고 $a = (a_1, \dots, a_n) \in R^n$이면
     $$
     \begin{aligned}
     f(a)' &= f^{\delta}(a) \\
     &\quad + \sum_{j=1}^{n} \partial_j f(a)\,a_j'
     \end{aligned}
     $$
     이다.
   - (ii) $P = R[X_1, \dots, X_n]$이고 $g_1, \dots, g_n \in P$이면, 상수 $c \in R$을 $c'$으로, $X_j$를 $g_j$로 보내는 $P$의 미분이 정확히 하나 있고, 그것은 $f$를 $f^{\delta} + \sum_{j=1}^{n} g_j\,\partial_j f$로 보낸다. 특히 $f$를 $f^{\delta}$로 보내는 함수는 $P$의 미분이다. 한 변수의 $R[X]$에서도 같다.
   - (iii) $f \in R[X]$가 차수가 $d \ge 1$인 모닉 다항식이면 $f^{\delta}$는 $0$이거나 차수가 $d$보다 작다.
6. (분수환으로 늘이기) $S$가 $0 \notin S$인 $R$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이고 $\lambda_S : R \to S^{-1}R$이 $a$를 $\frac{a}{1}$로 보내는 준동형이라 하자.
   - (i) $\psi : S^{-1}R \to B$가 $\psi(1) = 1$인 환 준동형이고 $D_0 : R \to B$가 $\psi \circ \lambda_S$를 따르는 미분이면, 모든 $a \in R$에서 $D_1\bigl(\frac{a}{1}\bigr) = D_0(a)$인, $\psi$를 따르는 미분 $D_1 : S^{-1}R \to B$가 정확히 하나 있다.
   - (ii) $R$이 미분환이면 모든 $a \in R$에서 $\bigl(\frac{a}{1}\bigr)' = \frac{a'}{1}$인 $S^{-1}R$의 미분이 정확히 하나 있고, $a \in R$, $s \in S$에서 $\bigl(\frac{a}{s}\bigr)' = \frac{a's - as'}{s^2}$이다.
7. (미분이 정해지는 범위)
   - (i) $D_1, D_2 : R \to B$가 둘 다 $\theta$를 따르는 미분이면 $\{a \in R : D_1(a) = D_2(a)\}$는 $1$을 원소로 갖는 $R$의 부분환이고, 이 집합에 속하는 $R$의 가역원의 역원도 이 집합에 속한다.
   - (ii) $R$이 미분환이고 $R_0$이 $1 \in R_0$인 $R$의 부분환이면 $A = \{a \in R_0 : a' \in R_0\}$은 $1$을 원소로 갖는 $R$의 부분환이고, $a \in A$가 $R$의 가역원이며 $a^{-1} \in R_0$이면 $a^{-1} \in A$이다. 따라서 $R$이 체이고 $R_0$이 부분체이면 $A$는 $R$의 부분체이다.
:::

:::english
Let $R$ and $B$ be commutative rings with unity (so $0 \ne 1$). Integer multiples $m \cdot a$ are those of rings; subrings, units, fields and subfields have their usual meaning. Sums $\sum$ are finite sums in a ring, and products and powers are those of a commutative ring. Let $n$ be a natural number; $R[X]$ and $R[X_1, \dots, X_n]$ are the polynomial rings in one and in several variables.

**Derivations.** A function $\delta : R \to R$ is a **derivation** of $R$ exactly when for all $a, b \in R$
$$
\begin{aligned}
\delta(a + b) &= \delta(a) + \delta(b), \\
\delta(ab) &= a\,\delta(b) + b\,\delta(a).
\end{aligned}
$$
The second equation is the **Leibniz rule**. A pair of $R$ and a derivation $\delta$ of it is a **differential ring**, and a **differential field** if $R$ is a field. When $\delta$ is clear we write only $R$, and $a'$ for $\delta(a)$. Put $a^{(0)} = a$ and $a^{(k+1)} = (a^{(k)})'$ for integers $k \ge 0$. When $a$ is a polynomial $f$, the symbol $f'$ always means the formal derivative.

**Differential subrings and differential extension fields.** Let $R$ be a differential ring and $R_0$ a subring of $R$ with $1 \in R_0$ such that $a' \in R_0$ for all $a \in R_0$. Then $R_0$ is a **differential subring** of $R$; it is a differential ring with the restriction of $\delta$. If $R$ is a differential field and $R_0$ is a subfield of $R$ and a differential subring, then $R_0$ is a **differential subfield** of $R$ and $R$ is a **differential extension field** of $R_0$.

**Differentiating the coefficients.** If $R$ is a differential ring and $f$ is a polynomial over $R$ (in one or several variables), $f^{\delta}$ denotes the polynomial obtained by replacing each coefficient $c$ of $f$ by $c'$.

**Derivations along a homomorphism.** Let $\theta : R \to B$ be a ring homomorphism with $\theta(1) = 1$. A function $D : R \to B$ is a **derivation along $\theta$** exactly when for all $a, b \in R$
$$
\begin{aligned}
D(a + b) &= D(a) + D(b), \\
D(ab) &= \theta(a)D(b) + \theta(b)D(a).
\end{aligned}
$$
A derivation of $R$ is a derivation along the identity function $R \to R$. Hence what is said below about $D$ holds in a differential ring, on deleting $\theta$ and reading $D(a)$ as $a'$.

The following hold. Here $D$ is a derivation along $\theta$ and $a, b \in R$.

1. (Sums and unity) $D$ is a homomorphism of additive groups. Hence $D(0) = 0$, $D(-a) = -D(a)$, $D(m \cdot a) = m \cdot D(a)$ for integers $m$, and the value of a finite sum is the finite sum of the values. We have $D(1) = 0$, and $D(ca) = \theta(c)D(a)$ if $D(c) = 0$. The function with all values $0$ is a derivation along $\theta$.
2. (Products, powers, quotients)
   - (i) If $a_1, \dots, a_n \in R$, then $D(a_1 \cdots a_n)$ is the sum of $c_j$ over $j = 1, \dots, n$, where $c_j$ is the product $\theta(a_1) \cdots \theta(a_n)$ with only the $j$-th term replaced by $D(a_j)$. In particular $D(a^n) = n \cdot \theta(a)^{n-1}D(a)$.
   - (ii) If $b$ is a unit of $R$, then
     $$
     \begin{aligned}
     &D(ab^{-1}) \\
     &\quad = \theta(b)^{-2}\bigl(\theta(b)D(a) \\
     &\qquad\quad - \theta(a)D(b)\bigr),
     \end{aligned}
     $$
     and $D(b^m) = m \cdot \theta(b)^{m-1}D(b)$ for every integer $m$. In a differential ring, $(ab^{-1})' = (a'b - ab')b^{-2}$.
3. (Logarithmic derivative) If $R$ is a differential ring and $u$ is a unit of $R$, then $u'u^{-1}$ is the **logarithmic derivative** of $u$, written $\dfrac{u'}{u}$. If $r \ge 0$, $u_1, \dots, u_r$ are units of $R$ and $m_1, \dots, m_r$ are integers, then for $u = u_1^{m_1} \cdots u_r^{m_r}$
   $$
   \frac{u'}{u} = \sum_{i=1}^{r} m_i \cdot \frac{u_i'}{u_i}.
   $$
   In particular $\dfrac{(uv)'}{uv} = \dfrac{u'}{u} + \dfrac{v'}{v}$, and the logarithmic derivative of $u^{-1}$ is $-\dfrac{u'}{u}$.
4. (Derivations out of a polynomial ring) Let $P = R[X_1, \dots, X_n]$ and let $\psi : P \to B$ be a ring homomorphism with $\psi(1) = 1$. If $D_0 : R \to B$ is a derivation along the homomorphism sending $c$ to the value $\psi(c)$ of the constant polynomial $c$, and $b_1, \dots, b_n \in B$, then there is exactly one derivation $D_1 : P \to B$ along $\psi$ with $D_1(c) = D_0(c)$ for all $c \in R$ and $D_1(X_j) = b_j$ for all $j$. With $\partial_j$ the formal partial derivatives,
   $$
   \begin{aligned}
   D_1(f) &= \sum_{\alpha \in \operatorname{supp} f} D_0(\operatorname{coef}_\alpha(f)) \\
   &\qquad\qquad \cdot \psi(X^\alpha) \\
   &\quad + \sum_{j=1}^{n} \psi(\partial_j f)\,b_j.
   \end{aligned}
   $$
   The same holds for $R[X]$ in one variable, where the second sum is $\psi(f')D_1(X)$.
5. (Substitution and derivations of polynomial rings) Let $R$ be a differential ring.
   - (i) If $f \in R[X]$ and $a \in R$, then $f(a)' = f^{\delta}(a) + f'(a)\,a'$. If $f \in R[X_1, \dots, X_n]$ and $a = (a_1, \dots, a_n) \in R^n$, then
     $$
     \begin{aligned}
     f(a)' &= f^{\delta}(a) \\
     &\quad + \sum_{j=1}^{n} \partial_j f(a)\,a_j'.
     \end{aligned}
     $$
   - (ii) If $P = R[X_1, \dots, X_n]$ and $g_1, \dots, g_n \in P$, there is exactly one derivation of $P$ sending each constant $c \in R$ to $c'$ and $X_j$ to $g_j$, and it sends $f$ to $f^{\delta} + \sum_{j=1}^{n} g_j\,\partial_j f$. In particular, sending $f$ to $f^{\delta}$ is a derivation of $P$. The same holds for $R[X]$ in one variable.
   - (iii) If $f \in R[X]$ is monic of degree $d \ge 1$, then $f^{\delta}$ is $0$ or has degree less than $d$.
6. (Extension to rings of fractions) Let $S$ be a multiplicative subset of $R$ with $0 \notin S$, and let $\lambda_S : R \to S^{-1}R$ be the homomorphism sending $a$ to $\frac{a}{1}$.
   - (i) If $\psi : S^{-1}R \to B$ is a ring homomorphism with $\psi(1) = 1$ and $D_0 : R \to B$ is a derivation along $\psi \circ \lambda_S$, then there is exactly one derivation $D_1 : S^{-1}R \to B$ along $\psi$ with $D_1\bigl(\frac{a}{1}\bigr) = D_0(a)$ for all $a \in R$.
   - (ii) If $R$ is a differential ring, there is exactly one derivation of $S^{-1}R$ with $\bigl(\frac{a}{1}\bigr)' = \frac{a'}{1}$ for all $a \in R$, and $\bigl(\frac{a}{s}\bigr)' = \frac{a's - as'}{s^2}$ for $a \in R$, $s \in S$.
7. (Where a derivation is determined)
   - (i) If $D_1, D_2 : R \to B$ are both derivations along $\theta$, then $\{a \in R : D_1(a) = D_2(a)\}$ is a subring of $R$ containing $1$, and the inverse of a unit of $R$ belonging to this set also belongs to it.
   - (ii) If $R$ is a differential ring and $R_0$ is a subring of $R$ with $1 \in R_0$, then $A = \{a \in R_0 : a' \in R_0\}$ is a subring of $R$ containing $1$, and if $a \in A$ is a unit of $R$ with $a^{-1} \in R_0$, then $a^{-1} \in A$. Hence if $R$ is a field and $R_0$ is a subfield, then $A$ is a subfield of $R$.
:::

## 직관

해석학에서 도함수는 극한으로 정합니다. 그런데 다항식이나 분수식의 도함수를 구할 때는 극한을 다시 쓰지 않고 합의 법칙과 곱의 법칙만 되풀이해 씁니다. 환의 미분은 이 두 법칙만 남긴 것입니다. 극한이 없으므로 원소가 함수일 필요도 없습니다.

곱의 법칙은 직사각형의 넓이로 볼 수 있습니다. 두 변의 길이가 조금씩 늘면 넓이는 긴 띠 두 개만큼 늡니다. 한 띠의 넓이는 $a\,\delta(b)$이고 다른 띠는 $b\,\delta(a)$입니다. 모서리의 아주 작은 사각형을 버린 것이 해석학의 극한이고, 여기서는 처음부터 그것이 없는 식을 약속으로 삼습니다.

(5)의 식에는 항이 둘입니다. $f(a)$가 변하는 까닭이 두 가지이기 때문입니다. 계수가 변해서 생기는 몫이 $f^{\delta}(a)$이고, 대입한 $a$가 변해서 생기는 몫이 $f'(a)\,a'$입니다. 계수가 모두 미분하면 $0$인 원소이면 첫째 항이 없어지고, 익숙한 연쇄법칙의 꼴만 남습니다.

값이 다른 환 $B$에 있는 미분까지 정한 것은 미분을 단계마다 늘여 가기 위해서입니다. 다항식환에서 큰 체로 가는 미분을 먼저 만들고, 그것을 분수로 넓히는 식입니다. (4)와 (6)이 그 두 단계입니다.

[[derivation-of-a-lie-algebra|리 대수의 미분]]도 곱의 법칙과 같은 모양의 등식으로 정합니다. 그쪽은 괄호 연산에 대한 것이고 이 항목은 가환환의 곱셈에 대한 것이므로, 둘을 나란히 쓸 때는 "환의 미분"이라고 부릅니다.

## 증명

:::idea
(1)–(3)은 두 등식을 되풀이해 쓴 것이다. (4)와 (6)에서는 식으로 함수를 정하고 그것이 미분인지 확인한다. 하나뿐이라는 것은 (7)의 (i)에서 나온다. 두 미분이 같은 값을 갖는 원소의 모임은 부분환이므로, 생성하는 원소에서만 같으면 충분하다.
:::

:::hint
$D(1)$은 $1 = 1 \cdot 1$에 곱의 법칙을 쓰면 나옵니다. $D(b^{-1})$은 $bb^{-1} = 1$에 쓰면 나옵니다.
:::

:::hint
(4)의 존재에서는 식을 첫째 합과 둘째 합으로 나누어 각각이 $\psi$를 따르는 미분인지 보세요. 곱의 법칙은 양변이 $f$와 $g$에 대해 각각 합을 합으로 보내므로 $cX^\alpha$와 $dX^\beta$에서만 확인하면 됩니다.
:::

:::hint
(6)에서는 $q = \psi\bigl(\frac{a}{s}\bigr)$로 두고 $D_1\bigl(\frac{a}{s}\bigr)$를 $\theta(s)^{-1}(D_0(a) - q\,D_0(s))$로 정해 보세요. 같은 분수의 다른 표시에서 값이 같다는 것을 $u(at - bs) = 0$에서 얻습니다.
:::

:::proof
**1.** 첫 등식은 $D$가 덧셈군의 [[group-homomorphism|군 준동형]]이라는 것이므로 $0$, 덧셈의 역원, 정수배, 유한 합([[finite-sums-in-a-ring|환의 유한 합]]의 (7))이 보존된다. $D(1) = D(1 \cdot 1) = D(1) + D(1)$이므로 $D(1) = 0$이다. $D(c) = 0$이면 $D(ca) = \theta(c)D(a) + \theta(a) \cdot 0 = \theta(c)D(a)$이다. 값이 모두 $0$인 함수는 두 등식의 양변이 $0$이다.

**2.** (i) $n$에 대한 귀납법을 쓴다. $n = 1$이면 $c_1 = D(a_1)$이다. $n$에서 성립한다고 하고 $a = a_1 \cdots a_n$이라 하면
$$
\begin{aligned}
D(a\,a_{n+1}) &= \theta(a_{n+1})D(a) \\
&\quad + \theta(a)D(a_{n+1})
\end{aligned}
$$
이다. 첫째 항은 귀납 가정에 의해 $j \le n$인 $c_j$들의 합이고, $\theta(a) = \theta(a_1) \cdots \theta(a_n)$이므로 둘째 항은 $c_{n+1}$이다. 모든 $a_j$가 $a$이면 $c_j = \theta(a)^{n-1}D(a)$이므로 $D(a^n) = n \cdot \theta(a)^{n-1}D(a)$이다.

(ii) $\theta(b)\theta(b^{-1}) = \theta(1) = 1$이므로 $\theta(b)$는 $B$의 가역원이고 $\theta(b^{-1}) = \theta(b)^{-1}$이다. $0 = D(bb^{-1}) = \theta(b)D(b^{-1}) + \theta(b)^{-1}D(b)$이므로 $D(b^{-1}) = -\theta(b)^{-2}D(b)$이다. 따라서
$$
\begin{aligned}
&D(ab^{-1}) \\
&\quad = \theta(a)D(b^{-1}) \\
&\qquad\quad + \theta(b)^{-1}D(a) \\
&\quad = \theta(b)^{-2}\bigl(\theta(b)D(a) \\
&\qquad\quad - \theta(a)D(b)\bigr)
\end{aligned}
$$
이다. $m \ge 1$이면 $D(b^m)$의 식은 (i)이고, $m = 0$이면 $D(1) = 0$이다. $m = -k$이고 $k \ge 1$이면 $b^m = (b^{-1})^k$이므로 (i)에 의해
$$
\begin{aligned}
D(b^{-k}) &= k \cdot \theta(b)^{-(k-1)}D(b^{-1}) \\
&= -k \cdot \theta(b)^{-k-1}D(b)
\end{aligned}
$$
이고, 이것은 $m \cdot \theta(b)^{m-1}D(b)$이다.

**3.** 가역원 $u$, $v$에서 $(uv)' = uv' + vu'$에 $(uv)^{-1}$을 곱하면 $\frac{(uv)'}{uv} = \frac{v'}{v} + \frac{u'}{u}$이다. (2)의 (ii)에 의해 $(u^m)'u^{-m} = m \cdot u'u^{-1}$이다. $r$에 대한 귀납법으로, $r = 0$이면 $u = 1$이고 양변이 $0$이며, $r$에서 $r + 1$로 갈 때는 두 식을 이어 쓴다. $u^{-1}$의 로그 미분은 $r = 1$, $m_1 = -1$인 경우이다.

**7.** (i) 그 집합을 $A$라 하자. (1)에 의해 $1 \in A$이고, $a, b \in A$이면 $D_i(a - b) = D_i(a) - D_i(b)$와 $D_i(ab) = \theta(a)D_i(b) + \theta(b)D_i(a)$가 $i = 1, 2$에서 같으므로 $a - b, ab \in A$이다. [[subring|부분환]]의 (2)에 의해 $A$는 부분환이다. $a \in A$가 $R$의 가역원이면 (2)의 (ii)에 의해 $D_i(a^{-1}) = -\theta(a)^{-2}D_i(a)$이므로 $a^{-1} \in A$이다.

(ii) $1' = 0 \in R_0$이므로 $1 \in A$이다. $a, b \in A$이면 $(a - b)' = a' - b'$과 $(ab)' = ab' + ba'$이 $R_0$에 속하므로 $a - b, ab \in A$이다. $a \in A$가 가역원이고 $a^{-1} \in R_0$이면 $(a^{-1})' = -(a^{-1})^2a' \in R_0$이다. $R$이 체이고 $R_0$이 부분체이면 $0$이 아닌 $a \in A$에서 $a^{-1} \in R_0$이므로 [[subfield|부분체]]의 (1)에 의해 $A$는 부분체이다.

**4.** *하나뿐.* 두 미분이 그런 것이면 (7)의 (i)의 집합은 모든 상수 다항식과 $X_1, \dots, X_n$을 원소로 갖는 $P$의 부분환이다. 모든 다항식은 $cX_1^{\alpha_1} \cdots X_n^{\alpha_n}$ 꼴의 원소의 유한 합이므로([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (4)의 (ii), (5)의 (ii)) 이 부분환은 $P$이다.

*있다.* $\theta_0(c) = \psi(c)$로 $\theta_0 : R \to B$를 두자. 첫째 합을 $E_1(f)$, 둘째 합을 $E_2(f)$라 하자. $D_0(0) = 0$이므로 $E_1(f)$의 합은 $\operatorname{supp} f$를 포함하는 어떤 유한집합 위에서 셈해도 같다. $\operatorname{supp} f \cup \operatorname{supp} g$ 위에서 셈하면 $E_1(f + g) = E_1(f) + E_1(g)$이다. 곱의 법칙의 양변은 $f$와 $g$에 대해 각각 합을 합으로 보내므로 $f = cX^\alpha$, $g = dX^\beta$일 때만 보면 된다. 이때 $fg = cdX^{\alpha + \beta}$이고
$$
\begin{aligned}
&E_1(fg) \\
&= D_0(cd)\,\psi(X^\alpha)\psi(X^\beta) \\
&= \bigl(\theta_0(c)D_0(d) + \theta_0(d)D_0(c)\bigr) \\
&\qquad \cdot \psi(X^\alpha)\psi(X^\beta) \\
&= \psi(f)E_1(g) + \psi(g)E_1(f)
\end{aligned}
$$
이다. $E_2$는 형식적 편도함수의 (1), (2)와 $\psi$가 준동형이라는 것에 의해 $\psi$를 따르는 미분이다. 그러므로 $D_1 = E_1 + E_2$도 $\psi$를 따르는 미분이다. 상수 $c$에서 $\partial_j c = 0$이므로 $D_1(c) = D_0(c)$이고, $D_0(1) = 0$이고 $\partial_l X_j$는 $l = j$일 때 $1$, 아니면 $0$이므로 $D_1(X_j) = b_j$이다.

*한 변수.* $X^\alpha$ 대신 $X^k$를, $\operatorname{supp} f$ 대신 $f$의 $0$이 아닌 계수의 번호 전체를, 형식적 편도함수의 (1), (2) 대신 [[formal-derivative|형식적 도함수]]의 (1)–(3)을 쓰면 같은 논증이 된다.

**5.** (i) $\psi : P \to R$이 $a$에서의 대입 준동형([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2), 한 변수이면 [[evaluation-homomorphism|대입 준동형]]의 (2))이라 하자. $f$를 $f(a)'$으로 보내는 함수는 $(f + g)(a)' = f(a)' + g(a)'$이고 $(fg)(a)' = f(a)g(a)' + g(a)f(a)'$이므로 $\psi$를 따르는 미분이다. 상수 $c$를 $c'$으로, $X_j$를 $a_j'$으로 보낸다. $\psi(c) = c$이므로 $D_0 = \delta$, $b_j = a_j'$으로 (4)의 식을 쓰면 첫째 합은 $f^{\delta}(a)$이고 둘째 합은 $\sum_j \partial_j f(a)\,a_j'$이다.

(ii) (4)를 $B = P$, $\psi$는 항등함수, $D_0(c)$는 상수 다항식 $c'$, $b_j = g_j$로 쓴다. $D_0$은 $c$를 상수 다항식 $c$로 보내는 준동형을 따르는 미분이고, 첫째 합은 $\sum_\alpha \operatorname{coef}_\alpha(f)'X^\alpha = f^{\delta}$이다. 모든 $g_j = 0$이면 $f$를 $f^{\delta}$로 보내는 함수가 된다.

(iii) $f^{\delta}$의 $d$차 계수는 $1' = 0$이고 $k > d$이면 $k$차 계수는 $0' = 0$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 그렇다.

**6.** (i) $\theta = \psi \circ \lambda_S$로 두자. $s \in S$이면 $\frac{s}{1}$은 가역원이므로([[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (4)의 (ii)) $\theta(s)$는 $B$의 가역원이고, $\psi\bigl(\frac{a}{s}\bigr) = \theta(a)\theta(s)^{-1}$이다.

*하나뿐.* $D_1$이 그런 미분이면 $\frac{a}{s}$는 $\frac{a}{1}$과 $\bigl(\frac{s}{1}\bigr)^{-1}$의 곱이므로 (2)의 (ii)에 의해 값이 $D_0(a)$와 $D_0(s)$로 정해진다.

*있다.* $q = \psi\bigl(\frac{a}{s}\bigr)$로 두고
$$
D_1\Bigl(\frac{a}{s}\Bigr) = \theta(s)^{-1}\bigl(D_0(a) - q\,D_0(s)\bigr)
$$
로 정하자. $\frac{a}{s} = \frac{b}{t}$이면 $u(at - bs) = 0$인 $u \in S$가 있다. $x = at - bs$로 두면 $\theta(u)\theta(x) = 0$이고 $\theta(u)$가 가역원이므로 $\theta(x) = 0$이다. 그러면 $0 = D_0(ux) = \theta(u)D_0(x)$이므로 $D_0(x) = 0$이다. $\theta(a) = q\,\theta(s)$, $\theta(b) = q\,\theta(t)$를 넣어 $D_0(at) = D_0(bs)$를 쓰면
$$
\begin{aligned}
&\theta(t)D_0(a) + q\,\theta(s)D_0(t) \\
&\quad = \theta(s)D_0(b) + q\,\theta(t)D_0(s),
\end{aligned}
$$
곧 $\theta(t)(D_0(a) - q\,D_0(s)) = \theta(s)(D_0(b) - q\,D_0(t))$이다. $\theta(s)^{-1}\theta(t)^{-1}$을 곱하면 두 표시에서 정한 값이 같다.

두 분수의 합은 공통 분모로 셈한다(같은 항목의 (3)의 (iii)). $q = \psi\bigl(\frac{a}{s}\bigr)$, $p = \psi\bigl(\frac{b}{s}\bigr)$이면 $\psi\bigl(\frac{a + b}{s}\bigr) = q + p$이고
$$
\begin{aligned}
&\theta(s)^{-1}\bigl(D_0(a + b) - (q + p)D_0(s)\bigr) \\
&\quad = D_1\Bigl(\frac{a}{s}\Bigr) + D_1\Bigl(\frac{b}{s}\Bigr)
\end{aligned}
$$
이다. 곱에서는 $q = \psi\bigl(\frac{a}{s}\bigr)$, $p = \psi\bigl(\frac{b}{t}\bigr)$라 하자. $\theta(a) = q\,\theta(s)$, $\theta(b) = p\,\theta(t)$이므로
$$
\begin{aligned}
D_0(ab) &= q\,\theta(s)D_0(b) \\
&\quad + p\,\theta(t)D_0(a), \\
qp\,D_0(st) &= qp\,\theta(s)D_0(t) \\
&\quad + qp\,\theta(t)D_0(s)
\end{aligned}
$$
이고, 빼면
$$
\begin{aligned}
&D_0(ab) - qp\,D_0(st) \\
&\quad = q\,\theta(s)\bigl(D_0(b) - p\,D_0(t)\bigr) \\
&\qquad + p\,\theta(t)\bigl(D_0(a) - q\,D_0(s)\bigr)
\end{aligned}
$$
이다. $\theta(st)^{-1}$을 곱하면 $D_1\bigl(\frac{ab}{st}\bigr) = q\,D_1\bigl(\frac{b}{t}\bigr) + p\,D_1\bigl(\frac{a}{s}\bigr)$이다. $D_0(1) = 0$이므로 $D_1\bigl(\frac{a}{1}\bigr) = D_0(a)$이다.

(ii) (i)을 $B = S^{-1}R$, $\psi$는 항등함수, $D_0(a) = \frac{a'}{1}$로 쓴다. $\lambda_S$가 준동형이므로 $D_0$은 $\lambda_S$를 따르는 미분이다. 식은 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[정수의 환의 미분]
$\mathbb{Z}$의 미분은 영함수뿐입니다. 모든 정수 $m$이 $m \cdot 1$이므로 (1)에 의해 $m' = m \cdot 1' = 0$입니다. 같은 까닭으로 어떤 미분환에서도 $m \cdot 1$의 미분은 $0$입니다.
:::

:::example[부정원의 값을 달리 정한 두 미분]
$\mathbb{Z}$에 영함수인 미분을 주고 $\mathbb{Z}[X]$에 (5)의 (ii)를 씁시다. $X$를 $1$로 보내면 $f$의 값은 형식적 도함수 $f'$입니다. $X$를 $X$로 보내면 $f$의 값은 $Xf'$이고, 예컨대 $X^3 + 5$는 $3X^3$으로 갑니다. 같은 환에 미분이 여럿 있으므로 미분환을 말할 때는 어느 미분인지 정해 두어야 합니다.
:::

:::example[계수도 변하는 대입]
$R = \mathbb{Z}[X]$에 $X$를 $1$로 보내는 미분을 주고, $R$ 위의 부정원 $T$의 다항식 $f = XT^2 + 1$에 $a = X^2$을 대입합시다. $f(a) = X^5 + 1$이므로 $f(a)$의 미분은 $5X^4$입니다. 한편 $f^{\delta} = T^2$이므로 $f^{\delta}(a) = X^4$이고, $T$에 관한 형식적 도함수 $2XT$에 $a$를 대입한 값 $2X^3$에 $a$의 미분 $2X$를 곱하면 $4X^4$입니다. 둘을 더하면 $5X^4$입니다.
:::

:::counterexample[계수의 미분을 빠뜨린 연쇄법칙]
앞의 예에서 둘째 항만 쓰면 $4X^4$가 되어 $5X^4$와 다릅니다. 계수 $X$의 미분이 $0$이 아니기 때문입니다.
:::

:::counterexample[합은 보존하지만 미분이 아닌 함수]
$\mathbb{Z}[X]$에서 $f$를 $Xf$로 보내는 함수는 합을 합으로 보냅니다. 그러나 $f = g = 1$에서 $fg$의 값은 $X$이고 곱의 법칙의 오른쪽은 $X + X = 2X$이므로 미분이 아닙니다. $1$을 $0$으로 보내지 않는다는 것만 보아도 알 수 있습니다.
:::

## 확인 질문

:::check[미분환의 원소 a 가 a² = 1 을 만족하면 a′ 은 무엇인가?]
$a^2 = 1$의 양변을 미분하면 $2 \cdot aa' = 0$이고, $a$를 곱하면 $2 \cdot a' = 0$입니다. 따라서 $2 \cdot x = 0$인 $x$가 $0$뿐인 환에서는 $a' = 0$입니다.
:::

:::check[미분을 두 번 이어 쓴 함수도 미분인가?]
일반적으로 아닙니다. $\mathbb{Z}[X]$에서 $X$를 $1$로 보내는 미분을 두 번 쓰면 $X$는 $0$으로 가고 $X^2$은 $2$로 갑니다. 이 함수가 미분이라면 $X^2$의 값은 $X \cdot 0 + X \cdot 0 = 0$이어야 합니다.
:::

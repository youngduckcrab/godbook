---
title: 대수적 정수
title_en: Algebraic Integer
aliases: [algebraic integer, 정수 계수 모닉 다항식의 근, 정수 행렬의 고윳값, 정수 행렬의 특성다항식]
kind: definition
field: number-theory
msc: ["11R04"]
level: undergrad
summary: 정수 계수의 모닉 다항식의 근인 복소수를 대수적 정수라 한다. 정수 행렬의 특성다항식은 정수 계수의 모닉 다항식이고, 복소수가 대수적 정수인 것은 정확히 어떤 정수 행렬의 고윳값일 때, 곧 0 이 아닌 복소수 열 w 로 zw 의 각 항이 w 의 정수 계수 일차결합일 때이다. 정수와 1 의 거듭제곱근은 대수적 정수이다.
requires: [finite-preimages-lemma, mathematical-induction, ring, ring-basic-properties, ring-examples, subring, ring-homomorphism, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, rational-numbers-field, gauss-lemma, polynomials-and-polynomial-functions, complex-field, complex-conjugate, roots-of-unity, matrix-over-a-ring, matrix-product-over-a-ring, eigenvalue-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, matrix-with-linear-polynomial-entries, characteristic-polynomial-over-a-field, companion-matrix]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Definition 4.9, Definition 4.10, Proposition 4.11, p.49"
    checked: original
    note: "Definition 4.9 는 정수 계수의 모닉 다항식의 근인 복소수를, Definition 4.10 은 정수 성분의 행렬의 고윳값인 복소수를 대수적 정수라 하고(같은 문장에서 유리수 계수·유리수 성분으로 대수적 수도 정한다), Proposition 4.11 은 두 정의가 같다고 진술한다. 이 항목은 4.9 를 정의로 두고 4.10 을 (3)의 (iii)으로 증명한다. 출처의 증명은 4.10 ⇒ 4.9 를 '행렬의 특성다항식이 모닉이고 계수가 정수'라는 한 문장으로 하고, 이 항목은 그것을 (1)로 증명한다(정수 계수의 행렬식 det(XI_n − M) 을 ℂ[X] 로 옮긴 것이 det(XI_n − ι(M)) 이라는 것을 포함한다). 4.9 ⇒ 4.10 은 출처도 동반행렬로 한다. 출처의 동반행렬은 1 이 대각 바로 아래에 있고 마지막 열이 −a_n, …, −a_1 인 꼴이며, 이 항목 (2)의 (ii)의 행렬은 그 전치이다(1 이 대각 바로 위에 있고 마지막 행이 계수이다). 출처는 고유벡터를 적지 않고, (2)의 (ii)의 고유벡터 (1, z, …, z^{n−1}) 는 이 항목이 적었다. (4)의 정수 계수 일차결합으로 하는 판정은 이 절의 명제로 진술되어 있지 않다. 이 사이트는 실수와 복소수를 ι 로 옮겨 구별하므로 '정수 계수'를 f^ι, '정수 성분'을 ι(M) 으로 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Proposition 4.17 의 증명과 그 뒤의 (ii), p.51–52"
    checked: original
    note: "출처는 Proposition 4.17 의 증명에서 'Z[G] 가 유한생성 Z-가군이므로 그 원소는 Z 위에서 정수적, 곧 정수 계수의 모닉 다항식을 만족한다'고 적고, 그 뒤 (ii)에서 χ_V(g_{C_i}) 가 1 의 거듭제곱근들의 합이라 적는다. 앞의 것은 이 항목 (4)의 (ii)(정수 계수 일차결합에 닫힌 유한 개의 수로 하는 판정)와 같은 발상이고, 뒤의 것이 쓰는 '1 의 거듭제곱근은 대수적 정수'는 (5)의 (ii)이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Proposition 4.13 뒤의 문단, p.50–51"
    checked: original
    note: "출처는 대수적 수의 최소다항식과 그 근인 대수적 켤레를 정의하고 'any algebraic conjugate of an algebraic integer is obviously also an algebraic integer' 라고 적는다. 켤레복소수는 같은 유리수 계수 다항식의 근이므로 대수적 켤레의 한 경우이고, (6)은 그 경우를 최소다항식 없이 같은 모닉 정수 계수 다항식으로 보인다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Proposition 15.5 의 증명과 Lemma 15.6 의 증명, p.70–71; 5장 Representation Theory of Finite Abelian Groups over C, 5.1.1 An Irreducible Representation of Z/pZ, p.27"
    checked: original
    note: "출처는 대수적 정수를 정의하지 않고 15.1절(p.71)에서 'Read about this topic.' 이라고만 적는다. Proposition 15.5 의 증명(p.70–71)은 λ_{i1}ℤ ⊕ ⋯ ⊕ λ_{ih}ℤ 가 유한생성 ℤ-가군이고 λ_{ij} 를 곱해 닫혀 있다는 것으로 λ_{ij} 가 대수적 정수라고 결론짓는다. 이것이 (4)의 (ii)의 ⇐ 방향과 같은 발상이다. Lemma 15.6 의 증명(p.71)은 1 의 d제곱근이 X^d − 1 의 근이므로 대수적 정수라고 적는다((5)의 (ii)와 같은 다항식이다). 예시 '1 의 세제곱근과 순환하는 정수 행렬' 은 5.1.1(p.27)이 1 의 p제곱근 ζ 를 곱하는 사상을 기저 1, ζ, …, ζ^{p−2} 에서 성분이 0, 1, −1 인 행렬로 적는 것과 같은 발상이다(출처의 행렬은 1 이 대각 바로 아래에 있고 마지막 열이 모두 −1 인 꼴이다)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
환과 그 표기는 [[ring|환]], 환 준동형은 [[ring-homomorphism|환 준동형]], 부분환은 [[subring|부분환]], 체는 [[field|가역원과 체]]의 것이고, 환 $\mathbb{Z}$, $\mathbb{R}$는 [[ring-examples|환의 예]]의 (1), (2)의 것이다. 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]], 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 다항식환 $R[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속, 부정원 $X$는 [[polynomial-ring|다항식환]], 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값 $f(r)$, 근, 계수를 옮긴 다항식 $f^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. 체 $\mathbb{C}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 행렬, $R^n$, 성분마다 옮긴 행렬 $\varphi(A)$, $e_k$, $I_n$은 [[matrix-over-a-ring|환 위의 행렬]], 행렬과 열의 곱 $Ax$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $B + XC$는 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]], 특성다항식 $\det(A - XI_n)$은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 동반행렬 $C_f$는 [[companion-matrix|체 위의 동반행렬]]의 것이다.

**정수를 복소수로 옮기기.** [[rational-numbers-field|유리수체]]의 (1)과 부분환의 (4)에 의해 $\mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$이고 $\mathbb{Z}$는 환 $\mathbb{R}$의 부분환이다. $\iota : \mathbb{R} \to \mathbb{C}$를 $\mathbb{Z}$로 제한한 함수, 곧 정수 $m$에서의 값이 $\iota(m)$인 함수 $\mathbb{Z} \to \mathbb{C}$도 $\iota$로 쓴다. 이것은 $1$을 $1$로 보내는 단사인 환 준동형이다. $f \in \mathbb{Z}[X]$이면 $f$의 계수를 이 $\iota$로 옮긴 다항식 $f^{\iota} \in \mathbb{C}[X]$가 있고, 그 계수는 $\operatorname{coef}_k(f^{\iota}) = \iota(\operatorname{coef}_k(f))$이다. 이것은 유리수체의 (4)에 의해 $f$를 $\mathbb{R}[X]$의 원소로 보고 $\iota : \mathbb{R} \to \mathbb{C}$로 옮긴 다항식과 계수가 모두 같으므로 같은 다항식이다. 자연수 $n$과 $M \in M_{n \times n}(\mathbb{Z})$에 대하여 $\iota(M) \in M_{n \times n}(\mathbb{C})$는 $M$을 성분마다 $\iota$로 옮긴 행렬이다. $XI_n - M$은 $B = -M$, $C = I_n$인 $B + XC \in M_{n \times n}(\mathbb{Z}[X])$이고, 그 $(j, k)$ 성분은 $j = k$이면 $X - m_{j,j}$, $j \ne k$이면 상수 다항식 $-m_{j,k}$이다. $\mathbb{C}$ 위의 $XI_n - \iota(M)$도 같은 뜻이다.

**대수적 정수.** 복소수 $z$가 **대수적 정수**(algebraic integer)인 것은 정확히 $f^{\iota}(z) = 0$인 모닉 다항식 $f \in \mathbb{Z}[X]$가 있을 때이다.

다음이 성립한다. 아래에서 $n$, $N$은 자연수이다.

1. (정수 행렬의 특성다항식) $M \in M_{n \times n}(\mathbb{Z})$라 하자.
   - (i) $\det(XI_n - M) \in \mathbb{Z}[X]$는 차수가 $n$인 모닉 다항식이다.
   - (ii) $\mathbb{C}[X]$에서
     $$
     \begin{aligned}
     & \bigl(\det(XI_n - M)\bigr)^{\iota} \\
     &= \det(XI_n - \iota(M)) \\
     &= (-1)^n \det(\iota(M) - XI_n)
     \end{aligned}
     $$
     이다.
   - (iii) 복소수 $z$가 $\iota(M)$의 고윳값인 것은 정확히 $z$가 $\bigl(\det(XI_n - M)\bigr)^{\iota}$의 근일 때이다.
2. (모닉 다항식의 근) $f \in \mathbb{Z}[X]$가 모닉이고 $z \in \mathbb{C}$이며 $f^{\iota}(z) = 0$이라 하자. $d = \deg f$로 두고, $0 \le k \le d$에서 $c_k = \operatorname{coef}_k(f)$라 하자.
   - (i) $d \ge 1$이고
     $$
     z^d = -\sum_{k=0}^{d-1} \iota(c_k)\, z^k
     $$
     이다.
   - (ii) (동반행렬) $j < d$인 $j$번째 행은 $(j, j + 1)$ 성분만 $1$이고 나머지 성분이 $0$이며, $d$번째 행의 $(d, k)$ 성분이 $-c_{k-1}$인 $M \in M_{d \times d}(\mathbb{Z})$를 두자. 그러면 $\iota(M)$은 $f^{\iota}$의 동반행렬 $C_{f^{\iota}}$이다. $k$번째 항이 $z^{k-1}$인 $a = (1, z, \dots, z^{d-1}) \in \mathbb{C}^d$에 대하여 $a \ne 0$이고 $\iota(M)a = za$이다.
3. (판정) 복소수 $z$에 대하여 다음 세 조건은 서로 동치이다.
   - (i) $z$가 대수적 정수이다.
   - (ii) 자연수 $n$과 $M \in M_{n \times n}(\mathbb{Z})$와 $a \in \mathbb{C}^n$이 있어 $a \ne 0$이고 $\iota(M)a = za$이다.
   - (iii) 자연수 $n$과 $M \in M_{n \times n}(\mathbb{Z})$가 있어 $z$가 $\iota(M)$의 고윳값이다.
4. (정수 계수 일차결합) $w = (w_1, \dots, w_N) \in \mathbb{C}^N$이라 하자. 복소수 $x$가 $w_1, \dots, w_N$의 **정수 계수 일차결합**인 것은 정확히 $x = \sum_{l=1}^{N} \iota(c_l)\, w_l$인 정수 $c_1, \dots, c_N$이 있을 때이다.
   - (i) (닫혀 있음) 모든 $l$에서 $w_l$은 $w_1, \dots, w_N$의 정수 계수 일차결합이다. $x$, $y$가 정수 계수 일차결합이고 $c$가 정수이면 $x + y$, $-x$, $\iota(c)\,x$도 그렇다. $s$가 $0$ 이상인 정수이고 $x_1, \dots, x_s$가 모두 정수 계수 일차결합이면 $\sum_{j=1}^{s} x_j$도 그렇다. 복소수 $y$에 대하여 모든 $l$에서 $y\,w_l$이 정수 계수 일차결합이면, 모든 정수 계수 일차결합 $x$에서 $y\,x$도 정수 계수 일차결합이다.
   - (ii) (판정) 복소수 $z$가 대수적 정수인 것은 정확히 자연수 $N$과 $w \in \mathbb{C}^N$이 있어 $w \ne 0$이고, 모든 $k \in \{1, \dots, N\}$에서 $z\,w_k$가 $w_1, \dots, w_N$의 정수 계수 일차결합일 때이다.
5. (정수와 1 의 거듭제곱근)
   - (i) 모든 정수 $m$에서 $\iota(m)$은 대수적 정수이다. 특히 $0$과 $1$은 대수적 정수이다.
   - (ii) 자연수 $m$과 $z \in \mu_m$, 곧 $z^m = 1$인 복소수 $z$는 대수적 정수이다.
6. (켤레) $z$가 대수적 정수이면 $\overline{z}$도 대수적 정수이다. 더 자세히, $f \in \mathbb{Z}[X]$가 모닉이고 $f^{\iota}(z) = 0$이면 $f^{\iota}(\overline{z}) = 0$이다.
:::

:::english
Notation for rings, ring homomorphisms, subrings, fields, finite sums, powers, polynomial rings, degrees, evaluation and coefficient maps, the field $\mathbb{C}$ with $\iota : \mathbb{R} \to \mathbb{C}$, complex conjugation, $\mu_m$, matrices over rings, products, determinants, $B + XC$, characteristic polynomials, eigenvalues and companion matrices is as in the cited entries.

**Integers in $\mathbb{C}$.** We have $\mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$ and $\mathbb{Z}$ is a subring of $\mathbb{R}$. The restriction of $\iota$ to $\mathbb{Z}$, the function $\mathbb{Z} \to \mathbb{C}$ with value $\iota(m)$ at $m$, is also written $\iota$; it is an injective ring homomorphism sending $1$ to $1$. For $f \in \mathbb{Z}[X]$ there is the polynomial $f^{\iota} \in \mathbb{C}[X]$ with $\operatorname{coef}_k(f^{\iota}) = \iota(\operatorname{coef}_k(f))$; it equals the polynomial obtained by regarding $f$ as an element of $\mathbb{R}[X]$ and transporting it by $\iota : \mathbb{R} \to \mathbb{C}$, since all coefficients agree. For a natural number $n$ and $M \in M_{n \times n}(\mathbb{Z})$, $\iota(M) \in M_{n \times n}(\mathbb{C})$ is obtained by applying $\iota$ entrywise. $XI_n - M$ is $B + XC \in M_{n \times n}(\mathbb{Z}[X])$ with $B = -M$, $C = I_n$; its $(j, k)$ entry is $X - m_{j,j}$ if $j = k$ and the constant polynomial $-m_{j,k}$ if $j \ne k$. The matrix $XI_n - \iota(M)$ over $\mathbb{C}$ has the same meaning.

**Algebraic integers.** A complex number $z$ is an **algebraic integer** precisely when there is a monic polynomial $f \in \mathbb{Z}[X]$ with $f^{\iota}(z) = 0$.

The following hold, where $n$ and $N$ are natural numbers.

1. (Characteristic polynomial of an integer matrix) Let $M \in M_{n \times n}(\mathbb{Z})$.
   - (i) $\det(XI_n - M) \in \mathbb{Z}[X]$ is a monic polynomial of degree $n$.
   - (ii) In $\mathbb{C}[X]$,
     $$
     \begin{aligned}
     & \bigl(\det(XI_n - M)\bigr)^{\iota} \\
     &= \det(XI_n - \iota(M)) \\
     &= (-1)^n \det(\iota(M) - XI_n).
     \end{aligned}
     $$
   - (iii) A complex number $z$ is an eigenvalue of $\iota(M)$ precisely when $z$ is a root of $\bigl(\det(XI_n - M)\bigr)^{\iota}$.
2. (Roots of monic polynomials) Let $f \in \mathbb{Z}[X]$ be monic, $z \in \mathbb{C}$ and $f^{\iota}(z) = 0$. Put $d = \deg f$ and $c_k = \operatorname{coef}_k(f)$ for $0 \le k \le d$.
   - (i) $d \ge 1$ and
     $$
     z^d = -\sum_{k=0}^{d-1} \iota(c_k)\, z^k.
     $$
   - (ii) (Companion matrix) Let $M \in M_{d \times d}(\mathbb{Z})$ be the matrix whose $j$th row for $j < d$ has the entry $1$ in position $(j, j + 1)$ and $0$ elsewhere, and whose $(d, k)$ entry is $-c_{k-1}$. Then $\iota(M)$ is the companion matrix $C_{f^{\iota}}$ of $f^{\iota}$. For $a = (1, z, \dots, z^{d-1}) \in \mathbb{C}^d$, whose $k$th entry is $z^{k-1}$, we have $a \ne 0$ and $\iota(M)a = za$.
3. (Criterion) For a complex number $z$ the following three conditions are equivalent.
   - (i) $z$ is an algebraic integer.
   - (ii) There are a natural number $n$, $M \in M_{n \times n}(\mathbb{Z})$ and $a \in \mathbb{C}^n$ with $a \ne 0$ and $\iota(M)a = za$.
   - (iii) There are a natural number $n$ and $M \in M_{n \times n}(\mathbb{Z})$ such that $z$ is an eigenvalue of $\iota(M)$.
4. (Integer linear combinations) Let $w = (w_1, \dots, w_N) \in \mathbb{C}^N$. A complex number $x$ is an **integer linear combination** of $w_1, \dots, w_N$ precisely when there are integers $c_1, \dots, c_N$ with $x = \sum_{l=1}^{N} \iota(c_l)\, w_l$.
   - (i) (Closure) Every $w_l$ is an integer linear combination of $w_1, \dots, w_N$. If $x$, $y$ are integer linear combinations and $c$ is an integer, so are $x + y$, $-x$ and $\iota(c)\,x$. If $s$ is a nonnegative integer and $x_1, \dots, x_s$ are integer linear combinations, so is $\sum_{j=1}^{s} x_j$. If $y$ is a complex number such that $y\,w_l$ is an integer linear combination for every $l$, then $y\,x$ is an integer linear combination for every integer linear combination $x$.
   - (ii) (Criterion) A complex number $z$ is an algebraic integer precisely when there are a natural number $N$ and $w \in \mathbb{C}^N$ with $w \ne 0$ such that $z\,w_k$ is an integer linear combination of $w_1, \dots, w_N$ for every $k \in \{1, \dots, N\}$.
5. (Integers and roots of unity)
   - (i) For every integer $m$, $\iota(m)$ is an algebraic integer. In particular $0$ and $1$ are algebraic integers.
   - (ii) For a natural number $m$, every $z \in \mu_m$, that is, every complex number $z$ with $z^m = 1$, is an algebraic integer.
6. (Conjugates) If $z$ is an algebraic integer, so is $\overline{z}$. More precisely, if $f \in \mathbb{Z}[X]$ is monic and $f^{\iota}(z) = 0$, then $f^{\iota}(\overline{z}) = 0$.
:::

## 직관

정수는 $X - m$처럼 최고차계수가 $1$이고 나머지 계수가 정수인 다항식의 근입니다. 대수적 정수는 이 성질만 남겨 넓힌 것입니다. 허수단위 $i$는 $X^2 + 1$의, $\iota(\sqrt{2})$는 $X^2 - 2$의 근이므로 대수적 정수입니다. 정수의 비유로 보면, "최고차계수가 $1$"이 분수를 막는 조건이고, 그것을 빼면 $2X - 1$의 근 $1/2$처럼 분수도 들어옵니다.

같은 것을 행렬로 말할 수 있습니다((3)). 정수 행렬의 특성다항식은 정수 계수이고, $\det(XI_n - M)$으로 부호를 맞추면 모닉입니다((1)). 그래서 정수 행렬의 고윳값은 대수적 정수입니다. 거꾸로 대수적 정수 $z$의 모닉 다항식으로 동반행렬을 만들면 $z$가 그 고윳값이 되고, 고유벡터는 거듭제곱을 늘어놓은 $(1, z, \dots, z^{d-1})$입니다((2)).

(4)는 행렬을 적지 않고 같은 판정을 쓰는 꼴입니다. 모두 $0$은 아닌 복소수 몇 개 $w_1, \dots, w_N$이 있어, $z$를 곱한 $zw_k$가 모두 다시 $w_l$들의 정수배의 합이 되면 $z$는 대수적 정수입니다. 그 정수들을 행렬로 모으면 정수 행렬 $C$와 $\iota(C)w = zw$가 나오기 때문입니다. 이 꼴은 두 대수적 정수의 합과 곱을 다룰 때 씁니다.

## 증명

:::idea
정수 행렬의 행렬식을 $\mathbb{Z}[X]$에서 계산한 뒤 계수 사상으로 $\mathbb{C}[X]$로 옮기면, 행렬식이 환 준동형과 맞물리므로 복소 행렬의 특성다항식이 됩니다. 반대 방향은 동반행렬과 거듭제곱의 열 $(1, z, \dots, z^{d-1})$입니다.
:::

:::hint
(1)의 (i)은 $B = -M$, $C = I_n$일 때 $\det C = 1$이라는 것과 성분이 일차 이하인 행렬의 행렬식의 (4)입니다. (ii)는 계수 사상 $\mathbb{Z}[X] \to \mathbb{C}[X]$에 가환환 위의 행렬식의 (4)를 씁니다.
:::

:::hint
(4)의 (ii)의 $\Leftarrow$ 방향에서는 $k$마다 정수의 열 $c$를 하나씩 얻어야 합니다. 유한 개이므로 [[finite-preimages-lemma|유한 개의 존재를 열로 모으기]]의 (1)로 열로 모을 수 있고, 그 열들을 행으로 갖는 정수 행렬이 (3)의 (ii)의 $M$입니다.
:::

:::proof
증명에서 $\iota : \mathbb{Z} \to \mathbb{C}$가 $1$을 $1$로 보내는 단사인 환 준동형이라는 것은 다음과 같다. [[complex-field|복소수체]]의 (2)에 의해 $\iota : \mathbb{R} \to \mathbb{C}$는 단사인 환 준동형이고 $\iota(1) = 1$이다. 부분환의 (4)에 의해 $\mathbb{Z}$의 덧셈과 곱셈은 실수의 덧셈과 곱셈을 제한한 것이므로, 정수 $m$, $m'$에서 $\iota(m + m') = \iota(m) + \iota(m')$, $\iota(mm') = \iota(m)\iota(m')$이고 제한한 함수도 단사이다. 또 복소수체의 (2)의 (i)에 의해 $\iota(0) = 0$, $\iota(-m) = -\iota(m)$이다. 아래에서 $\Phi : \mathbb{Z}[X] \to \mathbb{C}[X]$는 이 $\iota$의 계수 사상, 곧 $\Phi(f) = f^{\iota}$이다. [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $\Phi$는 $1$을 $1$로 보내는 환 준동형이다.

**(1)** (i) $XI_n - M = B + XC$이고 $C = I_n$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det I_n = 1$이고, 환 $\mathbb{Z}$에서 $1 \ne 0$이다. 따라서 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 (4)에 의해 $\det(XI_n - M)$은 영다항식이 아니고 차수가 $n$이며 최고차계수가 $\det I_n = 1$이다. 곧 모닉이다.

(ii) 먼저 $XI_n - M$을 성분마다 $\Phi$로 옮긴 행렬이 $XI_n - \iota(M)$임을 보인다. $\delta_{j,k}$를 $j = k$이면 $1$, $j \ne k$이면 $0$인 정수라 하자. 성분이 일차 이하인 행렬의 (1)에 의해 $XI_n - M$의 $(j, k)$ 성분 $g$는 $\operatorname{coef}_0(g) = -m_{j,k}$, $\operatorname{coef}_1(g) = \delta_{j,k}$이고 $t \ge 2$에서 $\operatorname{coef}_t(g) = 0$이다. 계수 사상의 정의에 의해 $\Phi(g)$의 계수는 $\iota(-m_{j,k}) = -\iota(m_{j,k})$, $\iota(\delta_{j,k})$, 그리고 $t \ge 2$에서 $\iota(0) = 0$이며, $\iota(1) = 1$, $\iota(0) = 0$이므로 $\iota(\delta_{j,k})$는 $\mathbb{C}$에서 $j = k$일 때 $1$, 아닐 때 $0$이다. 이것은 $\mathbb{C}$ 위의 $XI_n - \iota(M) = (-\iota(M)) + XI_n$의 $(j, k)$ 성분의 계수와 같다(같은 항목의 (1)). 다항식은 계수가 모두 같으면 같으므로([[polynomial-ring|다항식환]]) 두 행렬의 모든 성분이 같고, [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 $\Phi(XI_n - M) = XI_n - \iota(M)$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 환 준동형 $\Phi$에 쓰면
$$
\begin{aligned}
& \bigl(\det(XI_n - M)\bigr)^{\iota} \\
&= \Phi\bigl(\det(XI_n - M)\bigr) \\
&= \det \Phi(XI_n - M) \\
&= \det(XI_n - \iota(M))
\end{aligned}
$$
이다. 다음으로 $\mathbb{C}[X]$ 위의 행렬로서 $XI_n - \iota(M) = -(\iota(M) - XI_n)$이다. 성분이 일차 이하인 행렬의 (1)에 의해 양쪽의 $(j, k)$ 성분은 상수항이 $-\iota(m_{j,k})$이고 일차 계수가 $j = k$일 때 $1$, 아닐 때 $0$인 같은 다항식이기 때문이다. 가환환 위의 행렬식 함수의 (5)의 (iii)을 환 $\mathbb{C}[X]$에 쓰면 $\det(XI_n - \iota(M)) = (-1)^n \det(\iota(M) - XI_n)$이다.

(iii) $h = \det(\iota(M) - XI_n)$으로 두자. (ii)에 의해 $\bigl(\det(XI_n - M)\bigr)^{\iota} = (-1)^n h$이다. 대입 준동형의 (1), (2)에 의해 복소수 $z$에서 그 값은 $(-1)^n h(z)$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iv), (v)와 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(-1)^n (-1)^n = ((-1)(-1))^n = 1^n = 1$이므로 $(-1)^n \ne 0$이고, $\mathbb{C}$는 체이므로 $(-1)^n h(z) = 0$인 것은 정확히 $h(z) = 0$일 때이다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (3)을 $F = \mathbb{C}$, $A = \iota(M)$에 쓰면 $h(z) = 0$인 것은 정확히 $z$가 $\iota(M)$의 고윳값일 때이다.

**(2)** (i) $d = 0$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $f$는 상수 다항식이고, 모닉이므로 $f = 1$이다. 그러면 $f^{\iota} = 1$이고 대입 준동형의 (1)에 의해 $f^{\iota}(z) = 1 \ne 0$이므로 가정에 어긋난다. 따라서 $d \ge 1$이다. 다항식의 차수의 (1)에 의해 $f = \sum_{k=0}^{d} c_k X^k$이고 $c_d = 1$이므로, 대입 준동형의 (3)에 의해 $f^{\iota} = \sum_{k=0}^{d} \iota(c_k) X^k$이고 (1)에 의해
$$
\begin{aligned}
0 &= f^{\iota}(z) = \sum_{k=0}^{d} \iota(c_k)\, z^k \\
&= \sum_{k=0}^{d-1} \iota(c_k)\, z^k + z^d
\end{aligned}
$$
이다. 마지막 등식은 [[finite-sums-in-a-ring|환의 유한 합]]의 (2)와 $\iota(c_d) = \iota(1) = 1$이다. 양변에 $-\sum_{k=0}^{d-1} \iota(c_k) z^k$를 더하면 (i)의 등식이 나온다.

(ii) $\iota(M)$의 성분은 $(j, j + 1)$ 자리($j < d$)에서 $\iota(1) = 1$, $(d, k)$ 자리에서 $\iota(-c_{k-1}) = -\iota(c_{k-1}) = -\operatorname{coef}_{k-1}(f^{\iota})$, 나머지에서 $\iota(0) = 0$이다. 대입 준동형의 (3)의 (i)에 의해 $f^{\iota}$는 차수 $d$인 모닉 다항식이므로 [[companion-matrix|체 위의 동반행렬]]의 정의에서 $C_{f^{\iota}}$가 정해지고, 두 행렬의 성분이 모두 같으므로 $\iota(M) = C_{f^{\iota}}$이다. $a$의 첫째 항은 $z^0 = 1 \ne 0$이므로 $a \ne 0$이다. $j < d$이면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의와 환의 유한 합의 (6)의 (v)(한 항만 남는 합)에 의해
$$
\begin{aligned}
(\iota(M)a)_j &= \sum_{k=1}^{d} \iota(m_{j,k})\, a_k = a_{j+1} \\
&= z^{j} = z\, z^{j-1} = z\, a_j
\end{aligned}
$$
이다. 가운데의 $z^j = z\,z^{j-1}$은 가환환의 유한 곱의 (6)의 (i)이다. $j = d$이면 환의 유한 합의 (5)(첨자 옮기기)와 (6)의 (ii), 그리고 (i)에 의해
$$
\begin{aligned}
(\iota(M)a)_d &= \sum_{k=1}^{d} \bigl(-\iota(c_{k-1})\bigr)\, z^{k-1} \\
&= -\sum_{k=0}^{d-1} \iota(c_k)\, z^k \\
&= z^d = z\, z^{d-1} = z\, a_d
\end{aligned}
$$
이다. 모든 항이 같으므로 $\iota(M)a = za$이다.

**(3)** (i)이면 (ii): 모닉 $f$로 $f^{\iota}(z) = 0$이라 하면 (2)의 (ii)의 $n = d$, $M$, $a$가 (ii)를 만족한다. (ii)이면 (iii): [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)를 $F = \mathbb{C}$, $A = \iota(M)$에 쓰면, $\iota(M)a = za$이고 $a \ne 0$이므로 $z$는 $\iota(M)$의 고윳값이다. (iii)이면 (i): (1)의 (iii)에 의해 $z$는 $\bigl(\det(XI_n - M)\bigr)^{\iota}$의 근이고, (1)의 (i)에 의해 $\det(XI_n - M)$은 $\mathbb{Z}[X]$의 모닉 다항식이므로 $z$는 대수적 정수이다.

**(4)** (i) $l$을 하나 정하자. $c_l = 1$, $l$과 다른 $t$에서 $c_t = 0$으로 두면, 환의 유한 합의 (6)의 (v)에 의해 $\sum_{t=1}^{N} \iota(c_t) w_t = w_l$이다. $x = \sum_{l} \iota(c_l) w_l$, $y = \sum_{l} \iota(c'_l) w_l$이고 $c$가 정수이면, 환의 유한 합의 (6)의 (i), (ii)와 (9)(분배)에 의해
$$
\begin{aligned}
x + y &= \sum_{l=1}^{N} \iota(c_l + c'_l)\, w_l, \\
-x &= \sum_{l=1}^{N} \iota(-c_l)\, w_l, \\
\iota(c)\,x &= \sum_{l=1}^{N} \iota(c\,c_l)\, w_l
\end{aligned}
$$
이다. 여기서 $\iota$가 환 준동형이라는 것을 썼다. 유한 합은 $s$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $s = 0$이면 빈 합 $0 = \sum_{l} \iota(0) w_l$이고, $s$에서 성립하면 환의 유한 합의 (2)에 의해 $\sum_{j=1}^{s+1} x_j = \sum_{j=1}^{s} x_j + x_{s+1}$은 두 정수 계수 일차결합의 합이다. 마지막으로 모든 $l$에서 $y\,w_l$이 정수 계수 일차결합이고 $x = \sum_{l} \iota(c_l) w_l$이면, 환의 유한 합의 (9)에 의해 $y\,x = \sum_{l=1}^{N} \iota(c_l)\,(y\,w_l)$이고, 각 항은 앞에서 보인 것에 의해 정수 계수 일차결합이며, 그 합도 그렇다.

(ii) $\Rightarrow$: (3)에 의해 $\iota(M)a = za$, $a \ne 0$인 $M \in M_{n \times n}(\mathbb{Z})$와 $a \in \mathbb{C}^n$이 있다. $N = n$, $w = a$로 두면 모든 $k$에서 $z\,w_k = (\iota(M)a)_k = \sum_{l=1}^{n} \iota(m_{k,l})\, a_l$이므로 $z\,w_k$는 정수 계수 일차결합이다. $\Leftarrow$: 모든 $k \in \{1, \dots, N\}$에 대하여 $z\,w_k = \sum_{l=1}^{N} \iota(c_l) w_l$인 $c \in \mathbb{Z}^N$이 있다. [[finite-preimages-lemma|유한 개의 존재를 열로 모으기]]의 (1)을 $A = \mathbb{Z}^N$, $r = N$에 쓰면, 모든 $k$에서 $z\,w_k = \sum_{l=1}^{N} \iota(c^{(k)}_l) w_l$인 $\mathbb{Z}^N$의 원소의 열 $c^{(1)}, \dots, c^{(N)}$이 있다. 환 위의 행렬의 (3)에 의해 $k$번째 행이 $c^{(k)}$인 $C \in M_{N \times N}(\mathbb{Z})$가 있고, 그 $(k, l)$ 성분은 $c^{(k)}_l$이다. 그러면 모든 $k$에서 $(\iota(C)w)_k = \sum_{l} \iota(c^{(k)}_l) w_l = z\,w_k$이므로 $\iota(C)w = zw$이고, $w \ne 0$이므로 (3)의 (ii)에 의해 $z$는 대수적 정수이다.

**(5)** (i) $f = X - m \in \mathbb{Z}[X]$는 다항식의 차수의 (2)에 의해 차수 $1$인 모닉 다항식이다. 대입 준동형의 (3)에 의해 $f^{\iota} = X - \iota(m)$이고, 그 (1)에 의해 $f^{\iota}(\iota(m)) = \iota(m) - \iota(m) = 0$이다. $0 = \iota(0)$, $1 = \iota(1)$이다.

(ii) $f = X^m - 1 \in \mathbb{Z}[X]$라 하자. 다항식의 차수의 (2)에 의해 $X^m$은 차수 $m \ge 1$인 모닉이고 $-1$은 차수 $0$이므로, 그 (3)에 의해 $f$는 차수 $m$이고 최고차계수가 $1$이다. 대입 준동형의 (3)에 의해 $f^{\iota} = X^m - 1$이고, 그 (1), (2)에 의해 $f^{\iota}(z) = z^m - 1$이다. 여기서 $z^m$은 환 $\mathbb{C}$에서의 거듭제곱이고, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (iv)에 의해 [[roots-of-unity|1 의 거듭제곱근]]이 쓰는 복소수의 거듭제곱 $z^m$과 같다. $z \in \mu_m$이면 $z^m = 1$이므로 $f^{\iota}(z) = 0$이다.

**(6)** 진술의 '정수를 복소수로 옮기기' 문단에 의해 $f^{\iota}$는 $f$를 $\mathbb{R}[X]$의 원소로 보고 $\iota : \mathbb{R} \to \mathbb{C}$로 옮긴 다항식이다. 다항식과 다항함수의 (6)의 (iii)에 의해 그 계수는 모두 실수인 복소수이고, 같은 항목의 (6)의 (ii)에 의해 $z$가 $f^{\iota}$의 근이면 $\overline{z}$도 $f^{\iota}$의 근이다. $f$는 정수 계수의 모닉이므로 $\overline{z}$는 대수적 정수이다.
:::

## 예시와 반례

:::example[1 + i 를 고윳값으로 갖는 정수 행렬]
$M = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$와 $a = (1, -i) \in \mathbb{C}^2$를 봅시다. 행렬과 열의 곱의 정의에 의해
$$
\begin{aligned}
\iota(M)a &= (1 \cdot 1 + (-1)(-i), \\
&\qquad 1 \cdot 1 + 1 \cdot (-i)) \\
&= (1 + i,\ 1 - i)
\end{aligned}
$$
이고, [[complex-field|복소수체]]의 (5)의 $ii = -1$에 의해 $(1 + i)a = (1 + i,\ -i - i^2) = (1 + i,\ 1 - i)$입니다. $a \ne 0$이므로 (3)의 (ii)에 의해 $1 + i$는 대수적 정수입니다.

(1)이 주는 다항식도 확인해 봅시다. $XI_2 - M$의 성분은 $X - 1$, $1$, $-1$, $X - 1$이고, 가환환 위의 행렬식의 (3)에 의해 $\det(XI_2 - M) = (X - 1)(X - 1) - (-1) \cdot 1 = X^2 - 2X + 2$입니다. 차수 $2$인 모닉 정수 계수 다항식이고, $(1 + i)^2 - 2(1 + i) + 2 = 2i - 2 - 2i + 2 = 0$입니다.
:::

:::example[1 의 세제곱근과 순환하는 정수 행렬]
[[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega_3 \in \mu_3$이므로 (5)의 (ii)에 의해 $\omega_3$은 $f = X^3 - 1$의 근이고 대수적 정수입니다. $f$의 계수는 $c_0 = -1$, $c_1 = c_2 = 0$이므로 (2)의 (ii)의 행렬은
$$
M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}
$$
이고, $a = (1, \omega_3, \omega_3^2)$에 대하여 $\iota(M)a = (\omega_3, \omega_3^2, 1)$입니다. $\omega_3^3 = 1$이므로 이것은 $(\omega_3, \omega_3^2, \omega_3^3) = \omega_3 a$와 같습니다. $M$은 각 행과 각 열에 $1$이 하나씩 있는 행렬로, 표준 단위벡터 $e_1, e_2, e_3$을 $Me_1 = e_3$, $Me_2 = e_1$, $Me_3 = e_2$로 돌립니다.
:::

:::counterexample[정수가 아닌 성분 1/2 의 고윳값]
성분이 $\iota(1/2)$ 하나인 $1 \times 1$ 복소 행렬은 $\iota(1/2)$를 고윳값으로 갖지만(고윳값과 대각화의 (2)에서 $x = (1)$), 성분이 정수를 옮긴 것이 아니어서 (3)의 (ii)의 $\iota(M)$ 꼴이 아닙니다. 또 $\iota(1/2)$는 정수 계수이지만 모닉이 아닌 다항식 $2X - 1$의 근입니다. 그런데 $\iota(1/2)$는 대수적 정수가 아닙니다. 모닉 $f \in \mathbb{Z}[X]$로 $f^{\iota}(\iota(1/2)) = 0$이었다면, $f$를 $\mathbb{R}[X]$의 원소로 보고 대입 준동형의 (5)를 쓰면 $\iota(f(1/2)) = f^{\iota}(\iota(1/2)) = 0$이고, $\iota$가 단사이므로 $f(1/2) = 0$입니다. 대입 준동형의 (8)에 의해 이 값은 $f$를 $\mathbb{Q}[X]$의 원소로 보고 계산한 것과 같으므로, [[gauss-lemma|가우스 보조정리]]의 (3)(유리근 정리)에 의해 모닉 $f$의 유리수 근 $1/2$은 정수여야 합니다. $0 < 1/2 < 1$이므로 그렇지 않습니다. 정의의 "모닉"과 (3)의 "정수 행렬"은 빼면 결론이 달라지는 조건입니다.
:::

## 확인 질문

:::check[정수 −4 를 복소수로 옮긴 수에 대하여 (3)의 (ii)를 만족하는 가장 작은 정수 행렬과 열은 무엇인가?]
$f = X + 4$는 모닉이고 $f^{\iota}(\iota(-4)) = \iota(-4) + 4 = 0$입니다. (2)의 (ii)에서 $d = 1$이고 $c_0 = 4$이므로 $M$은 성분이 $-4$ 하나인 $1 \times 1$ 행렬이고 $a = (1)$입니다. 실제로 $\iota(M)a = (\iota(-4)) = \iota(-4)\,a$입니다.
:::

:::check[1 − i 가 대수적 정수임을 위 예시의 행렬로 보일 수 있는가?]
있습니다. (6)에 의해 $1 + i$의 켤레 $1 - i$는 $X^2 - 2X + 2$의 근이고 대수적 정수입니다. 같은 $M = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$과 켤레 열 $(1, i)$에 대하여 $\iota(M)(1, i) = (1 - i,\ 1 + i)$이고 $(1 - i)(1, i) = (1 - i,\ i - i^2) = (1 - i,\ 1 + i)$이므로 $\iota(M)(1, i) = (1 - i)(1, i)$입니다.
:::

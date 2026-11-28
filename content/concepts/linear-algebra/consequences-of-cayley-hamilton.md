---
title: 케일리–해밀턴의 따름정리
title_en: Consequences of the Cayley–Hamilton Theorem
aliases: [역행렬을 다항식으로 쓰기, 행렬의 거듭제곱 줄이기, 특성다항식으로 나눈 나머지, 고윳값이 하나뿐인 행렬, inverse as a polynomial in the matrix, reducing powers of a matrix, consequences of the Cayley-Hamilton theorem]
kind: theorem
field: linear-algebra
msc: ["15A18", "15A24"]
level: undergrad
summary: 케일리–해밀턴 정리에서 세 가지를 얻는다. 가역인 정사각행렬의 역행렬은 그 행렬에 차수 n − 1 인 다항식을 대입한 것이고, 모든 다항식을 대입한 것은 특성다항식에 대응하는 다항식으로 나눈 나머지를 대입한 것과 같아서 I, A, …, A^(n−1) 의 일차결합이며, 특성다항식이 완전히 인수분해되고 고윳값이 λ 하나뿐이면 (A − λI) 의 n제곱이 영행렬이다. 선형사상에 대해서도 같다.
requires: [function, function-composition, composition-is-associative, inverse-function, real-number-arithmetic, order-properties-of-reals, vector-space, vector-space-basic-properties, finite-sum-of-vectors, linear-combination-and-span, matrix, matrix-product, matrix-product-properties, invertible-matrix, linear-map, linear-maps-form-a-vector-space, isomorphism, dimension, eigenvalue-and-eigenvector, determinant, determinant-and-invertibility, determinant-and-trace-of-linear-map, power-of-a-real-number, polynomial-function, product-of-polynomial-functions, characteristic-polynomial, eigenvalue-iff-root, split-characteristic-polynomial, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, power-of-linear-map, polynomial-of-linear-map, characteristic-polynomial-as-polynomial, cayley-hamilton-theorem, trace, characteristic-polynomial-2x2, adjugate-formula]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1626–1662, 1327–1357; IV.2 Jordan Canonical Form 의 Lemma le:NilIffOnlyEigenZero 와 증명, src/jc/jc4.tex:1789–1816"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처의 연습문제(jc4.tex:1626–1662)의 (a)는 행렬이 가역인 것이 최소다항식의 상수항이 0 이 아닐 때와 같다는 것을 보이게 하고, 풀이는 최소다항식 m(x) = x^n + ⋯ + m_1x + m_0 에서 (−1/m_0)(T^{n−1} + ⋯ + m_1I) 가 T 의 역행렬이라고 적는다. 이 항목의 (1)은 최소다항식 대신 특성다항식으로 같은 계산을 한 것이고 같은 발상이다. 출처의 연습문제(jc4.tex:1327–1337)는 케일리–해밀턴 정리로 최소다항식의 차수가 n 이하라는 것을 보이게 하는데, 대입해 영이 되는 다항식의 차수를 n 으로 묶는다는 점에서 이 항목의 (2)와 같은 발상이다. 출처의 Lemma le:NilIffOnlyEigenZero(jc4.tex:1789–1816)와 같은 내용의 연습문제(jc4.tex:1338–1357)는 자명하지 않은 공간 위의 선형변환이 멱영인 것이 고윳값이 0 뿐일 때와 같다고 진술하고, 증명의 둘째 방향은 '고윳값이 0 뿐이면 특성다항식이 x^n 이고 케일리–해밀턴에 의해 t^n 이 영사상' 이라고 적는다. 그 방향은 이 항목의 (3)의 (ii)의 λ = 0 인 경우와 같은 발상이다. 출처는 복소수 위에서 '고윳값이 0 뿐이면 특성다항식이 x^n' 을 쓰고, 실수에서는 이것이 성립하지 않을 수 있으므로 이 항목은 (3)에서 특성다항식이 완전히 인수분해된다는 가정을 둔다(반례 '고윳값이 0 뿐이어도 세제곱이 영행렬이 아닌 3 × 3 행렬의 예')."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 5절 Cofactor expansion 의 연습문제 5.4, p.95; 9장 2절 Spectral Mapping Theorem 의 연습문제 2.1, p.258; 4장 1절 Main definitions 의 연습문제 1.6, p.104"
    checked: original
    note: "출처 3장 연습문제 5.4(p.95)는 여인수 공식으로 2 × 2 행렬 몇 개의 역행렬을 구하게 한다. 예시 '특성다항식으로 구한 2 × 2 역행렬'은 2 × 2 행렬의 역행렬을 구하는 같은 물음을 이 항목의 (1)로 푼 것이다. 출처 9장 연습문제 2.1(p.258)은 멱영인 행렬의 스펙트럼이 {0} 이라는 것을 보이게 하고, 4장 연습문제 1.6(p.104)도 같은 것을 묻는다. 이것은 이 항목의 (3)의 (ii)의 λ = 0 인 경우의 반대 방향이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
특성다항식 $p_A$, $p_T$는 [[characteristic-polynomial|특성다항식]]과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. 거듭제곱 $A^k$, $T^k$와 다항식 $f \in \mathbb{R}[X]$를 대입한 것 $f(A)$, $f(T)$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]과 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 계수 $\operatorname{coef}_k$는 [[polynomial-ring|다항식환]], 차수는 [[degree-of-a-polynomial|다항식의 차수]], 나머지는 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 것이다. 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]]의 것이고, 완전히 인수분해된다는 것은 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

아래에서 $n$은 자연수이고 $A$는 $n \times n$ [[matrix|행렬]]이며, $0 \le k \le n$에서 $c_k$는 $p_A$의 $t^k$의 계수이다. 선형사상에 관한 문장에서는 $V$가 유한차원 [[vector-space|벡터공간]]이고 $\dim V = n$, $T \in L(V, V)$이며, $c_k$는 $p_T$의 $t^k$의 계수이다.

1. (역행렬) $\det A \ne 0$이라 하고
   $$
   g = \sum_{k=0}^{n-1} \bigl(-(\det A)^{-1} c_{k+1}\bigr) X^k
   $$
   라 하자. 그러면 $A$는 [[invertible-matrix|가역]]이고
   $$
   \begin{aligned}
   A^{-1} &= g(A) \\
   &= -(\det A)^{-1} \bigl(c_1 I_n + c_2 A \\
   &\qquad + \cdots + c_n A^{n-1}\bigr)
   \end{aligned}
   $$
   이다. $g$는 영다항식이 아니고 $\deg g = n - 1$이다. 선형사상에서는 $\det T \ne 0$이면 $T$는 [[isomorphism|동형사상]]이고, $\det A$를 $\det T$로 바꾼 $g$에 대하여 $T^{-1} = g(T)$이다.
2. (나머지로 줄이기) $f \in \mathbb{R}[X]$를 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$로 나눈 나머지를 $r$이라 하자. 이 나머지는 정해지고, $r = 0$이거나 $\deg r < n$이며, $f(A) = r(A)$이다. 따라서 $f(A)$는 $i$번째 항이 $A^{i-1}$인 길이 $n$인 $M_{n \times n}$의 벡터의 열 $I_n, A, \dots, A^{n-1}$의 일차결합이다. 곧 $f(A) \in \operatorname{span}(I_n, A, \dots, A^{n-1})$이고, 특히 $0$ 이상인 모든 정수 $k$에서 $A^k \in \operatorname{span}(I_n, A, \dots, A^{n-1})$이다. 선형사상에서도 $f$를 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$로 나눈 나머지 $r$에 대하여 $f(T) = r(T)$이고 $f(T) \in \operatorname{span}(i_V, T, \dots, T^{n-1})$이다.
3. (고윳값이 하나뿐인 경우) $\lambda$가 실수라 하자.
   - (i) $p_A = (-1)^n (t - \lambda)^n$인 것은 정확히 $A$가 완전히 인수분해되고 $A$의 [[eigenvalue-and-eigenvector|고윳값]]이 $\lambda$뿐일 때, 곧 실수 $\mu$가 $A$의 고윳값인 것이 정확히 $\mu = \lambda$일 때이다.
   - (ii) $p_A = (-1)^n (t - \lambda)^n$이면 $(A - \lambda I_n)^n = O$이다. 특히 $p_A = (-1)^n t^n$이면 $A^n = O$이다.
   - (iii) 선형사상에서도 (i)이 성립하고, $p_T = (-1)^n (t - \lambda)^n$이면 $(T - \lambda\, i_V)^n = o$이며, 특히 $p_T = (-1)^n t^n$이면 $T^n = o$이다.
:::

:::english
The characteristic polynomials $p_A$, $p_T$ are those of the entries on the characteristic polynomial and on eigenvalues and roots of the characteristic polynomial, and the corresponding polynomial $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ is that of the entry on the characteristic polynomial as a formal polynomial. The powers $A^k$, $T^k$ and the evaluations $f(A)$, $f(T)$ of a polynomial $f \in \mathbb{R}[X]$ are those of the entries on powers of linear maps and matrices and on polynomials of linear maps and matrices. The coefficients $\operatorname{coef}_k$ are those of the entry on polynomial rings, the degree that of the entry on the degree of a polynomial, and the remainder that of the entry on the division algorithm for polynomials. The span $\operatorname{span}$ is that of the entry on linear combinations and span, and splitting is that of the entry on split characteristic polynomials.

Below, $n$ is a natural number, $A$ is an $n \times n$ matrix, and for $0 \le k \le n$, $c_k$ is the coefficient of $t^k$ in $p_A$. In the statements about linear maps, $V$ is a finite-dimensional vector space with $\dim V = n$, $T \in L(V, V)$, and $c_k$ is the coefficient of $t^k$ in $p_T$.

1. (The inverse) Suppose $\det A \ne 0$, and let
   $$
   g = \sum_{k=0}^{n-1} \bigl(-(\det A)^{-1} c_{k+1}\bigr) X^k.
   $$
   Then $A$ is invertible and
   $$
   \begin{aligned}
   A^{-1} &= g(A) \\
   &= -(\det A)^{-1} \bigl(c_1 I_n + c_2 A \\
   &\qquad + \cdots + c_n A^{n-1}\bigr).
   \end{aligned}
   $$
   $g$ is not the zero polynomial and $\deg g = n - 1$. For linear maps, if $\det T \ne 0$, then $T$ is an isomorphism and $T^{-1} = g(T)$, where $g$ is formed with $\det T$ in place of $\det A$.
2. (Reducing by the remainder) Let $r$ be the remainder of $f \in \mathbb{R}[X]$ divided by $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$. This remainder is defined, $r = 0$ or $\deg r < n$, and $f(A) = r(A)$. Hence $f(A)$ is a linear combination of the sequence $I_n, A, \dots, A^{n-1}$ of vectors of $M_{n \times n}$ of length $n$ whose $i$th term is $A^{i-1}$; that is, $f(A) \in \operatorname{span}(I_n, A, \dots, A^{n-1})$, and in particular $A^k \in \operatorname{span}(I_n, A, \dots, A^{n-1})$ for every integer $k \ge 0$. For linear maps likewise, for the remainder $r$ of $f$ divided by $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$, $f(T) = r(T)$ and $f(T) \in \operatorname{span}(i_V, T, \dots, T^{n-1})$.
3. (A single eigenvalue) Let $\lambda$ be a real number.
   - (i) $p_A = (-1)^n (t - \lambda)^n$ exactly when $A$ splits and $\lambda$ is the only eigenvalue of $A$, that is, a real number $\mu$ is an eigenvalue of $A$ exactly when $\mu = \lambda$.
   - (ii) If $p_A = (-1)^n (t - \lambda)^n$, then $(A - \lambda I_n)^n = O$. In particular, if $p_A = (-1)^n t^n$, then $A^n = O$.
   - (iii) For linear maps, (i) also holds, and if $p_T = (-1)^n (t - \lambda)^n$, then $(T - \lambda\, i_V)^n = o$; in particular, if $p_T = (-1)^n t^n$, then $T^n = o$.
:::

## 직관

[[cayley-hamilton-theorem|케일리–해밀턴 정리]]는 $c_0 I_n + c_1 A + \cdots + c_n A^n = O$이라는 등식 하나입니다. 이 등식은 "$A^n$은 더 낮은 거듭제곱들로 쓸 수 있다"는 말이기도 하고, 상수항을 따로 떼면 "$A$에 무엇을 곱하면 $I_n$이 된다"는 말이기도 합니다. 세 진술은 이 두 읽기와 그 특별한 경우입니다.

(1)은 상수항 $c_0 = \det A$를 떼어 $A(c_1 I_n + \cdots + c_n A^{n-1}) = -c_0 I_n$으로 읽은 것입니다. $\det A \ne 0$이면 양변을 $-c_0$으로 나누어 역행렬을 얻습니다. 역행렬이 $A$의 다항식이므로 $A$와 교환된다는 것도 함께 나옵니다.

(2)는 수의 나눗셈에서 몫과 나머지를 쓰는 것과 같습니다. 시계에서 $100$시간 뒤를 알려면 $100$을 $12$로 나눈 나머지만 보면 되듯이, $A$에 대입하면 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$의 배수 부분은 영행렬이 되므로 나머지만 남습니다. 나머지의 차수는 $n$보다 작으므로, 아무리 높은 거듭제곱도 $I_n, A, \dots, A^{n-1}$의 일차결합입니다.

(3)은 고윳값이 하나뿐일 때 정리가 $(A - \lambda I_n)^n = O$이 된다는 것입니다. 여기서 "완전히 인수분해된다"는 가정이 필요합니다. 실수 위에서는 고윳값이 $0$ 하나뿐이어도 특성다항식에 실근이 없는 인수가 남을 수 있고, 아래 반례처럼 그때는 $A^n \ne O$일 수 있습니다. $\dim V = 0$이면 $p_T$가 없으므로 선형사상에 관한 문장은 $\dim V \ge 1$에서만 말합니다($\dim V = n$이고 $n$이 자연수이다).

## 증명

:::idea
케일리–해밀턴 정리 $h(A) = O$($h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$)를 쓴다. (1)은 $h = c_0 + X w$로 쓰고 $A\,w(A) = -c_0 I_n$을 읽는다. (2)는 $f = hq + r$에 대입한다. (3)은 완전 인수분해의 꼴을 읽어 $h = (-1)^n (X - \lambda)^n$을 얻는다.
:::

:::hint
(1)에서 $\sum_{k=0}^{n} c_k X^k = c_0 + X \sum_{k=0}^{n-1} c_{k+1} X^k$는 첫 항 떼기와 첨자 옮기기이다.
:::

:::hint
(3)의 (i)의 한쪽 방향에서는 완전 인수분해의 $\mu_1, \dots, \mu_r$이 모두 $\lambda$이고 서로 다르므로 $r = 1$이다.
:::

:::proof
**쓰는 사실.** "옮긴 특성다항식의 (n)"은 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (n), "케일리–해밀턴의 (n)"은 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "인수분해의 (n)"은 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (n)이다. 실수의 계산은 [[real-number-arithmetic]]의 것이고, (V…)와 (B…)는 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]이다. $h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$라 하면 옮긴 특성다항식의 (3)의 (i)에 의해 $h = \sum_{k=0}^{n} c_k X^k$이고 $h \ne 0$, $\deg h = n$, $h$의 최고차계수는 $c_n = (-1)^n$, 상수항은 $c_0 = \det A$이며, 케일리–해밀턴의 (3)에 의해 $h(A) = O$이다. 선형사상에서는 $h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$에 대하여 옮긴 특성다항식의 (4)와 케일리–해밀턴의 (3)에 의해 같은 것이 $\det T$와 $h(T) = o$로 성립한다.

**1의 증명.** 합의 (2)(첫 항 떼기), (5)(첨자 옮기기), 곱의 (6)의 (i)의 $X^{k+1} = X X^k$와 합의 (9)(분배)에 의해, 그리고 $X^0 = 1$([[polynomial-ring|다항식환]]의 (4)의 (iii))이므로
$$
\begin{aligned}
h &= c_0 + \sum_{k=1}^{n} c_k X^k \\
&= c_0 + \sum_{k=0}^{n-1} c_{k+1} X^{k+1} \\
&= c_0 + X w,
\end{aligned}
$$
이고, 여기서
$$
w = \sum_{k=0}^{n-1} c_{k+1} X^k
$$
이다. $c_0 = \det A \ne 0$이므로 읽는 약속에 의해 $g = -c_0^{-1} w$이다(합의 (9)를 상수 다항식 $-c_0^{-1}$에 쓴 것). 대입의 (6)의 (ii)–(iv)에 의해 $O = h(A) = c_0 I_n + A\,w(A)$이므로 덧셈 역원의 유일성 (B2)와 (B9)에 의해 $A\,w(A) = -(c_0 I_n) = (-c_0) I_n$이고, [[matrix-product-properties|행렬 곱의 성질]]의 (3)과 대입의 (6)의 (iii)에 의해
$$
\begin{aligned}
A\,g(A) &= A\bigl(-c_0^{-1} w(A)\bigr) \\
&= -c_0^{-1}\bigl(A\,w(A)\bigr) \\
&= -c_0^{-1}(-c_0 I_n) = I_n
\end{aligned}
$$
이다((V6)과 실수의 계산 $(-c_0^{-1})(-c_0) = 1$, (V5)). 대입의 (6)의 (iii)을 $X$와 $g$에 쓰면 $g(A)A = A\,g(A) = I_n$이다. 따라서 $g(A)$는 $A$의 왼쪽 역이자 오른쪽 역이고, [[invertible-matrix|가역행렬과 역행렬]]의 정의와 (1)에 의해 $A$는 가역이며 $A^{-1} = g(A)$이다. 대입의 (6)의 (i)에 의해 $g(A) = \sum_{k=0}^{n-1} (-c_0^{-1} c_{k+1}) A^k$이고, 합의 (9)와 같은 방식(스칼라배를 합 밖으로 꺼내는 것, (V6)과 (V7))으로 이것은 $-c_0^{-1}(c_1 I_n + c_2 A + \cdots + c_n A^{n-1})$이다.

$g$의 계수는 [[polynomial-ring|다항식환]]의 (5)의 (i)에 의해 $0 \le k \le n - 1$에서 $-c_0^{-1} c_{k+1}$이고 $k > n - 1$에서 $0$이다. $\operatorname{coef}_{n-1}(g) = -c_0^{-1} c_n = -c_0^{-1}(-1)^n$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $(-1)^n \ne 0$이며 $-c_0^{-1} \ne 0$이므로 (K10)에 의해 이 계수는 $0$이 아니다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $g \ne 0$이고 $\deg g = n - 1$이다.

선형사상: [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (4)에 의해 $\det T \ne 0$이면 $T$는 동형사상이다. 위의 계산을 대입의 (2)와 (3)의 (i), (ii)로 하면 $T \circ g(T) = g(T) \circ T = i_V$이다($A\,w(A)$ 대신 $(Xw)(T) = T \circ w(T)$, $I_n$ 대신 $i_V$). [[inverse-function|역관계와 역함수]]에 의해 $T^{-1} \circ T = i_V$이므로 [[composition-is-associative|합성의 결합법칙]]에 의해 $T^{-1} = T^{-1} \circ (T \circ g(T)) = (T^{-1} \circ T) \circ g(T) = g(T)$이다(항등함수와의 합성, [[function-composition|합성]]).

**2의 증명.** $h$의 최고차계수 $(-1)^n$은 $0$이 아니므로 [[field|가역원과 체]]의 (2)의 (ii)에 의해 $\mathbb{R}$의 가역원이다. [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $f = hq + r$이고 $r = 0$이거나 $\deg r < \deg h = n$인 $q$, $r$이 정확히 한 쌍 있다. 대입의 (6)의 (iii), (iv)에 의해 $f(A) = h(A)q(A) + r(A) = O\,q(A) + r(A)$이고, 행렬 곱의 성질의 (3)과 (B3)에 의해 $O\,q(A) = (0\,O)q(A) = 0(O\,q(A)) = O$이므로 $f(A) = r(A)$이다.

$r = 0$이거나 $\deg r \le n - 1$이므로 다항식의 차수의 (1)에 의해 $k > n - 1$에서 $\operatorname{coef}_k(r) = 0$이고 $r = \sum_{k=0}^{n-1} \operatorname{coef}_k(r) X^k$이다. 대입의 (6)의 (i)에 의해 $r(A) = \sum_{k=0}^{n-1} \operatorname{coef}_k(r)\, A^k$이고, 합의 (10), (1), (5)에 의해 이것은 $i$번째 항이 $\operatorname{coef}_{i-1}(r) A^{i-1}$인 길이 $n$인 벡터의 열의 합, 곧 열 $I_n, A, \dots, A^{n-1}$의 계수 $\operatorname{coef}_0(r), \dots, \operatorname{coef}_{n-1}(r)$인 일차결합이다([[finite-sum-of-vectors|벡터의 유한 합]], $A^0 = I_n$). 따라서 [[linear-combination-and-span|일차결합과 생성]]의 정의에 의해 $f(A) \in \operatorname{span}(I_n, A, \dots, A^{n-1})$이다. $f = X^k$이면 대입의 (6)의 (ii)에 의해 $f(A) = A^k$이다. 선형사상은 $h(T) = o$와 대입의 (3), (4)의 (iii), (1)로 같은 계산을 하면 된다($o \circ q(T) = o$는 영사상의 정의에서 바로 나온다).

**3의 증명.** (i) $p_A = (-1)^n (t - \lambda)^n$이면, 길이 $1$인 열 $\mu_1 = \lambda$는 서로 다른 실수의 열이고 $m_1 = n$은 자연수이며 길이 $1$인 열의 곱은 그 항이므로([[product-of-polynomial-functions|다항함수의 곱]]의 (2)) $r = 1$, $\mu$, $m$은 $p_A$의 완전 인수분해이다. 인수분해의 (2)의 (ii)에 의해 $A$의 고윳값은 정확히 $\mu_1 = \lambda$이다. 거꾸로 $A$가 완전히 인수분해되고 고윳값이 $\lambda$뿐이라 하고 $r$, $\mu$, $m$을 완전 인수분해라 하자. 인수분해의 (2)의 (ii)에 의해 각 $\mu_j$는 고윳값이므로 $\mu_j = \lambda$이다. $\mu$는 서로 다른 실수의 열이므로 $r \ge 2$이면 $\mu_1 = \lambda = \mu_2$가 서로 달라야 한다는 것과 어긋나고, $r \ge 1$이므로 $r = 1$이다. 인수분해의 (2)의 (i)에 의해 $m_1 = n$이고, 길이 $1$인 열의 곱이 그 항이므로 $p_A = (-1)^n (t - \lambda)^n$이다.

(ii) (i)의 앞 방향에서 본 것처럼 $r = 1$, $\mu_1 = \lambda$, $m_1 = n$은 완전 인수분해이므로 옮긴 특성다항식의 (3)의 (iv)에 의해 $h = (-1)^n (X - \lambda)^n$이다(곱의 (1)에 의해 길이 $1$인 열의 곱은 그 항이다). 대입의 (6)의 (iii), (iv), (ii)에 의해 $O = h(A) = (-1)^n (A - \lambda I_n)^n$이다. 실수의 거듭제곱의 (2)의 (i)–(iv)에 의해 $(-1)^n (-1)^n = (-1)^{2n} = ((-1)^2)^n = 1^n = 1$이므로 (V6), (V5), (B4)에 의해 $(A - \lambda I_n)^n = (-1)^n\bigl((-1)^n (A - \lambda I_n)^n\bigr) = (-1)^n O = O$이다. $\lambda = 0$이면 $t - 0 = t^1 - 0\,t^0 = t$이고((B3), (V3)) $A - 0I_n = A$이므로 둘째 문장이 나온다.

(iii) 인수분해의 정의와 (2)는 $p_T$에도 같게 쓰이므로 (i)의 증명이 그대로 된다. 옮긴 특성다항식의 (4)에 의해 $h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n (X - \lambda)^n$이고, 대입의 (3)의 (i)과 (4)의 (i)에 의해 $o = h(T) = (-1)^n (T - \lambda\, i_V)^n$이므로 (ii)와 같은 계산으로 $(T - \lambda\, i_V)^n = o$이다. $\lambda = 0$이면 $T - 0\, i_V = T$이다.
:::

## 예시와 반례

:::example[특성다항식으로 구한 2 × 2 역행렬]
$A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$이면 $\det A = 3 \cdot 2 - 4 \cdot 1 = 2$, $\operatorname{tr} A = 5$이므로 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $c_0 = 2$, $c_1 = -5$, $c_2 = 1$입니다. (1)에 의해
$$
\begin{aligned}
A^{-1} &= -2^{-1}(c_1 I_2 + c_2 A) \\
&= 2^{-1}(5I_2 - A) \\
&= 2^{-1}\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix} \\
&= \begin{pmatrix} 1 & -2^{-1} \\ -2 & 3 \cdot 2^{-1} \end{pmatrix}
\end{aligned}
$$
입니다. 곱해 보면 $(1,1)$: $3 \cdot 1 + 1 \cdot (-2) = 1$, $(1,2)$: $3 \cdot (-2^{-1}) + 1 \cdot 3 \cdot 2^{-1} = 0$, $(2,1)$: $4 \cdot 1 + 2 \cdot (-2) = 0$, $(2,2)$: $4 \cdot (-2^{-1}) + 2 \cdot 3 \cdot 2^{-1} = 1$이므로 $AA^{-1} = I_2$입니다.
:::

:::example[네제곱을 나머지로 줄인 예]
같은 $A$에서 $h = X^2 - 5X + 2$입니다. 전개해 보면 $(X^2 - 5X + 2)(X^2 + 5X + 23) = X^4 - 105X + 46$이므로 $X^4 = h\,(X^2 + 5X + 23) + (105X - 46)$이고, 나머지는 차수가 $1 < 2$인 $105X - 46$입니다. (2)에 의해
$$
A^4 = 105A - 46I_2 = \begin{pmatrix} 269 & 105 \\ 420 & 164 \end{pmatrix}
$$
입니다. 직접 계산하면 $A^2 = \begin{pmatrix} 13 & 5 \\ 20 & 8 \end{pmatrix}$이고 $A^4 = A^2 A^2$의 성분은 $13 \cdot 13 + 5 \cdot 20 = 269$, $13 \cdot 5 + 5 \cdot 8 = 105$, $20 \cdot 13 + 8 \cdot 20 = 420$, $20 \cdot 5 + 8 \cdot 8 = 164$로 같습니다.
:::

:::counterexample[고윳값이 0 뿐이어도 세제곱이 영행렬이 아닌 3 × 3 행렬의 예]
$$
A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 합시다. [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식으로 계산하면 모든 실수 $x$에서 $p_A(x) = (-x)\bigl((-x)(-x) - 1 \cdot (-1)\bigr) = -x(x^2 + 1)$입니다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)에 의해 $0 < x^2 + 1$이므로 $p_A(x) = 0$인 것은 정확히 $x = 0$일 때이고, $A$의 고윳값은 $0$뿐입니다. 그런데 행렬의 곱으로 계산하면
$$
\begin{aligned}
A^2 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix}, \\
A^3 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -1 & 0 \end{pmatrix} \ne O
\end{aligned}
$$
입니다. (3)의 (ii)의 결론 $A^3 = O$이 깨진 것은 가정 $p_A = (-1)^3 t^3$이 성립하지 않기 때문이고, (3)의 (i)에 의해 그 가정은 "고윳값이 $0$뿐"에 "완전히 인수분해된다"를 더한 것입니다. 실제로 $p_A = -t(t^2 + t^0)$은 $-t^3$과 $t^1$의 계수가 다릅니다.
:::

## 확인 질문

:::check[$n \times n$ 행렬 $A$의 $A^n$을 $I_n, A, \dots, A^{n-1}$의 일차결합으로 쓰면 계수는 무엇인가?]
$A^n = -(-1)^n (c_0 I_n + c_1 A + \cdots + c_{n-1} A^{n-1})$입니다. [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)에 의해 $c_0 I_n + \cdots + c_{n-1} A^{n-1} + c_n A^n = O$이고 $c_n = (-1)^n$이므로, 양변에 $(-1)^n$을 곱하면 $(-1)^n(-1)^n = 1$에 의해 $A^n$이 나머지 항들의 합의 $-(-1)^n$배가 됩니다. 이것은 (2)를 $f = X^n$에 쓴 것과 같습니다.
:::

:::check[$1 \times 1$ 행렬 $A = \begin{pmatrix} a \end{pmatrix}$에서 $a \ne 0$이면 (1)의 공식은 무엇을 주는가?]
$A^{-1} = a^{-1} I_1$입니다. [[characteristic-polynomial|특성다항식]]의 (4)에 의해 $c_0 = a$, $c_1 = -1$이므로 $g = -a^{-1} c_1 = a^{-1}$, 곧 차수가 $0 = n - 1$인 상수 다항식이고, $g(A) = a^{-1} I_1$입니다. 이것은 [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (6)의 $\begin{pmatrix} a^{-1} \end{pmatrix}$과 같습니다.
:::

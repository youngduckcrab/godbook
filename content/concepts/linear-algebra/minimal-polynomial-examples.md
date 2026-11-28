---
title: 최소다항식의 예
title_en: Examples of Minimal Polynomials
aliases: [최소다항식 계산, 스칼라 행렬의 최소다항식, 사영행렬의 최소다항식, 순환 치환행렬의 최소다항식, examples of minimal polynomials, minimal polynomial of a projection]
kind: proposition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 단위행렬의 실수배와 스칼라배 사상, 거듭제곱해야 영행렬이 되는 3 × 3 행렬, 실고윳값이 없는 2 × 2 행렬, 제곱해도 그대로인 행렬, 세제곱이 단위행렬인 3 × 3 순환 치환행렬의 최소다항식을 구하고, 최소다항식의 차수가 행렬의 크기와 같은 경우와 작은 경우, 최소다항식이 일차식들의 곱이 아닌 경우를 보인다.
requires: [vector-space, vector-space-basic-properties, linear-maps-form-a-vector-space, matrix, matrix-product, eigenvalue-and-eigenvector, eigenvalue-examples, characteristic-polynomial-2x2, split-characteristic-polynomial, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomial-of-linear-map, polynomial-of-linear-map-examples, characteristic-polynomial-as-polynomial, cayley-hamilton-examples, coprime-polynomials-and-bezout, minimal-polynomial-of-linear-map, roots-of-minimal-polynomial]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 예 ex:PolySendRotMatToZ, src/jc/jc4.tex:95–118; 예 ex:MinPolyForRotMat, src/jc/jc4.tex:179–261; Definition 뒤 문단, src/jc/jc4.tex:136–142; IV.1 연습문제, src/jc/jc4.tex:706–728, 729–1101, 1133–1164, 1327–1337, 1358–1372, 1444–1480; IV.2 연습문제, src/jc/jc4.tex:4320–4379"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목의 행렬은 모두 실수 행렬이다. (1)은 출처 Definition 뒤 문단(jc4.tex:141–142)이 영행렬의 최소다항식은 x, 단위행렬의 것은 x − 1 이라고 적는 것과, IV.1 의 연습문제(jc4.tex:1358–1372)가 영사상과 항등사상의 최소다항식을 묻는 것을 단위행렬의 실수배로 넓힌 것과 같은 발상이다. (2)는 IV.1 의 연습문제(jc4.tex:1133–1164)가 대각성분이 λ 이고 바로 아래가 1 인 행렬의 최소다항식이 (x − λ)^n 임을 묻는 것과, 연습문제(jc4.tex:729–1101)의 (c)의 3 × 3 행렬(대각성분 3, 바로 아래 1)의 최소다항식이 (x − 3)^3 이라는 것과 같은 발상이다. 이 항목의 C 는 1 을 대각 위에 둔다. (3)의 J 는 회전행렬이고, 출처의 예 ex:PolySendRotMatToZ(jc4.tex:95–118)와 ex:MinPolyForRotMat(jc4.tex:179–261)이 π/3 회전의 행렬 T 에서 T^2 − T + I 가 영행렬이고 최소다항식이 x^2 − x + 1 임을 구하는 것과 같은 발상이다(출처는 계수의 연립방정식으로 구하고, 이 항목은 차수 1 인 최소다항식이 실근을 갖는다는 것으로 차수를 정한다). (3)의 J 자신은 IV.2 의 연습문제(jc4.tex:4320–4379)가 조르당 꼴을 묻는 행렬과 같고, 그 풀이는 특성다항식을 x^2 + 1 로 계산한다. (4)는 IV.1 의 연습문제(jc4.tex:1444–1480)가 사영(t^2 = t)의 최소다항식을 묻고 풀이가 영사상과 항등사상을 빼면 x^2 − x 라고 적는 것과 같은 결론이다(풀이는 일차인 경우를 직접 따지고, 이 항목은 베주 항목의 모닉 약수의 꼴로 한다). 그 풀이가 최소다항식이 일차이면 t 가 항등사상의 상수배라고 적는 것은 (1)의 거꾸로 방향(m_A = X − c 이면 A = cI_n)과 같은 발상이다. (5)는 IV.1 의 연습문제(jc4.tex:706–728)의 행렬(행이 (0, 1, 0), (0, 0, 1), (1, 0, 0) 인 3 × 3 행렬)의 최소다항식을 구하게 하는 것과 같은 발상이다. 출처의 그 행렬은 이 항목의 A 의 제곱(전치행렬)이고, 풀이는 복소수에서 특성다항식의 근이 서로 다르다는 것으로 특성다항식과 최소다항식이 같다고 하며, 이 항목은 I_3, A, A^2 의 성분으로 차수를 정한다. (2), (3), (5)는 IV.1 의 연습문제(jc4.tex:1327–1337)가 최소다항식의 차수가 n 이 될 수 있음을 보이게 하는 것의 예이다. 확인 질문 '$1 \\times 1$ 행렬 $(a)$의 최소다항식은 무엇인가?'와 확인 질문 '(2)의 $C$에 대하여 $C^2$의 최소다항식은 무엇인가?'는 IV.1 의 연습문제(jc4.tex:729–1101)가 삼각행렬의 최소다항식을 구하게 하는 것과 같은 종류의 계산이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Judson Theorem 21.10 의 위치 대조, 순환 치환행렬·사영의 최소다항식, V = {0} 에서 m_T = 1). 독립 검토 없음."
added: 2026-11-28
---

:::statement
최소다항식 $m_A$, $m_T$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 다항식 $f \in \mathbb{R}[X]$를 대입한 것 $f(A)$, $f(T)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 행렬의 곱, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix|행렬]]과 [[matrix-product|행렬의 곱]]의 것이고, 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이며, 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. 완전히 인수분해된다는 것은 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

1. (단위행렬의 실수배) $n$이 자연수이고 $c$가 실수이면 $m_{cI_n} = X - c$이다. 특히 $m_{I_n} = X - 1$이고 $m_O = X$이다. 거꾸로 $n \times n$ 행렬 $A$가 $m_A = X - c$이면 $A = cI_n$이다. 또 $V$가 유한차원 [[vector-space|벡터공간]]이고 $V \ne \{0_V\}$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])이면, $m_T = X - c$인 것은 정확히 $T = c\, i_V$일 때이다.
2. (거듭제곱해야 영행렬이 되는 행렬) 
   $$
   C = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}
   $$
   이면 $m_C = (X - 2)^3$이고 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_C) = -(X - 2)^3$이다.
3. (실근이 없는 최소다항식) $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이면 $m_J = X^2 + 1 = \operatorname{ev}_{\mathbb{R}}^{-1}(p_J)$이다. $m_J$는 실근이 없고, $J$는 고윳값이 없다.
4. (제곱해도 그대로인 행렬) $n$이 자연수이고 $P$가 $PP = P$인 $n \times n$ 행렬이며 $P \ne O$이고 $P \ne I_n$이면 $m_P = X^2 - X = X(X - 1)$이다.
5. (세제곱이 단위행렬인 행렬)
   $$
   A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
   $$
   이면 $m_A = X^3 - 1$이고 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = 1 - X^3 = -m_A$이다. $A$의 고윳값은 $1$뿐이고 $A$는 완전히 인수분해되지 않는다.
:::

:::english
The minimal polynomials $m_A$, $m_T$ are those of the entry on minimal polynomials of linear maps, and the evaluations $f(A)$, $f(T)$ of a polynomial $f \in \mathbb{R}[X]$ are those of the entry on polynomials of linear maps and matrices. The matrix product, the zero matrix $O$ and the identity matrix $I_n$ are those of the entries on matrices and the matrix product; the corresponding polynomial $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ is that of the entry on the characteristic polynomial as a polynomial, and eigenvalues are those of the entry on eigenvalues and eigenvectors. Splitting is that of the entry on split characteristic polynomials.

1. (Real multiples of the identity matrix) If $n$ is a natural number and $c$ is a real number, then $m_{cI_n} = X - c$. In particular $m_{I_n} = X - 1$ and $m_O = X$. Conversely, if an $n \times n$ matrix $A$ has $m_A = X - c$, then $A = cI_n$. Also, if $V$ is a finite-dimensional vector space with $V \ne \{0_V\}$ and $T \in L(V, V)$ (the entry on spaces of linear maps), then $m_T = X - c$ exactly when $T = c\, i_V$.
2. (A matrix that becomes zero only after a power)
   $$
   C = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}
   $$
   has $m_C = (X - 2)^3$ and $\operatorname{ev}_{\mathbb{R}}^{-1}(p_C) = -(X - 2)^3$.
3. (A minimal polynomial without real roots) $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ has $m_J = X^2 + 1 = \operatorname{ev}_{\mathbb{R}}^{-1}(p_J)$. $m_J$ has no real roots, and $J$ has no eigenvalues.
4. (A matrix equal to its square) If $n$ is a natural number and $P$ is an $n \times n$ matrix with $PP = P$, $P \ne O$ and $P \ne I_n$, then $m_P = X^2 - X = X(X - 1)$.
5. (A matrix whose cube is the identity)
   $$
   A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
   $$
   has $m_A = X^3 - 1$ and $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = 1 - X^3 = -m_A$. The only eigenvalue of $A$ is $1$, and $A$ does not split.
:::

## 직관

이 항목의 다섯 행렬은 최소다항식이 특성다항식과 어떻게 같고 어떻게 다른지를 보여 줍니다. [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (4)에 의해 최소다항식은 특성다항식에 대응하는 다항식을 나누므로, 계산은 대개 "나누는 모닉 다항식의 후보를 늘어놓고, 차수가 작은 것부터 대입해 보는" 순서로 합니다.

(1)의 $cI_n$은 $X - c$ 하나로 영행렬이 되므로 최소다항식의 차수가 $1$이고, 특성다항식의 차수 $n$보다 훨씬 작을 수 있습니다. 거꾸로 최소다항식의 차수가 $1$인 행렬은 단위행렬의 실수배뿐입니다. (2)의 $C$는 반대쪽 끝으로, $C - 2I_3$을 세 번 곱해야 비로소 영행렬이 되어 최소다항식이 특성다항식과 부호만 다릅니다.

(3)과 (5)는 특성다항식이 완전히 인수분해되지 않는 경우입니다. $J$는 고윳값이 없어서 최소다항식에 일차 인수가 하나도 없고, $A$는 고윳값이 $1$ 하나뿐인데도 최소다항식의 차수가 $3$입니다. $X^3 - 1 = (X - 1)(X^2 + X + 1)$이고, 모든 실수 $x$에서 $x^2 + x + 1 = (x + 2^{-1})^2 + 3 \cdot 4^{-1} > 0$이어서 둘째 인수에는 실근이 없으므로 최소다항식의 실근은 $1$ 하나입니다. (4)의 제곱해도 그대로인 행렬은 고윳값 $0$과 $1$에 대한 일차식을 하나씩 곱한 것이 최소다항식이고, 특성다항식이 아무리 커도 최소다항식의 차수는 $2$입니다.

## 증명

:::idea
행렬마다 영행렬로 보내는 모닉 다항식 $g$를 하나 찾고, [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (5)의 (i)로 $m$이 $g$를 나눈다는 것에서 후보를 좁힌 뒤, 후보 가운데 차수가 작은 것이 영행렬을 주지 않음을 보인다. (5)는 $I_3$, $A$, $A^2$의 성분이 서로 다른 자리에 있다는 것으로 차수가 $2$ 이하인 다항식이 영행렬을 줄 수 없음을 보인다.
:::

:::hint
(4)에서 $X^2 - X = (X - 0)^1(X - 1)^1$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $m_P$의 후보는 네 개다.
:::

:::proof
**쓰는 사실.** "최소다항식의 (n)"은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "대입의 예의 (n)"은 [[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (n), "베주의 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (n), "차수의 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 (n), "유한 곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n)이다. 실수는 체이므로 베주 항목을 $F = \mathbb{R}$로 쓴다. 최소다항식의 (2)의 (iv)와 (5)의 (i)에 의해 $n \times n$ 행렬 $M$과 $g \in \mathbb{R}[X]$에서, $g(M) = O$이면 $m_M \mid g$이고, $1 \le \deg m_M$이며 $g \ne 0$이면 $\deg m_M \le \deg g$이고, $g$가 모닉이고 $g(M) = O$이며 $\deg g = \deg m_M$이면 $g = m_M$이다. 이것을 (가)라 부른다. 차수의 (2)에 의해 실수 $c$에서 $X - c$는 차수가 $1$인 모닉 다항식이다.

**1의 증명.** 대입의 (6)의 (ii)에 의해 $(X - c)(cI_n) = cI_n - cI_n = O$이다(벡터공간 $M_{n \times n}$에서 [[vector-space-basic-properties|(B12)]]). (가)에 의해 $1 \le \deg m_{cI_n} \le 1$이고, $X - c$는 차수가 $1$인 모닉 다항식이므로 (가)에 의해 $m_{cI_n} = X - c$이다. $c = 1$이면 $X - 1$이다. $c = 0$이면 (B3)에 의해 $0I_n = O$이고 [[polynomial-ring|다항식환]]의 읽는 약속에 의해 $X - 0 = X$이므로 $m_O = X$이다. 거꾸로 $m_A = X - c$이면 최소다항식의 (5)의 (i)과 대입의 (6)의 (ii)에 의해 $O = m_A(A) = A - cI_n$이고, (B12)에 의해 $A = cI_n$이다.

선형사상에서, $V \ne \{0_V\}$이므로 최소다항식의 (2)의 (iii)에 의해 $\deg m_T \ge 1$이다. $T = c\, i_V$이면 대입의 (2)에 의해 $(X - c)(T) = c\, i_V - c\, i_V = o$이고, 최소다항식의 (3)의 (iii), (iv)에 의해 위와 같이 $m_T = X - c$이다. 거꾸로 $m_T = X - c$이면 최소다항식의 (3)의 (i)과 대입의 (2)에 의해 $o = T - c\, i_V$이고 $T = c\, i_V$이다.

**2의 증명.** 대입의 예의 (2)의 (i)에 의해 $\bigl((X - 2)^3\bigr)(C) = O$이므로 (가)에 의해 $m_C \mid (X - 2)^3$이다. $(X - 2)^3$은 $r = 1$, $\mu_1 = 2$, $m_1 = 3$, 상수 $1$에 대한 베주의 (6)의 꼴이다(길이 $1$인 열의 곱은 그 항이다. 유한 곱의 (1)). 베주의 (6)의 (i)에 의해 $0 \le k \le 3$인 정수 $k$로 $m_C = (X - 2)^k$이다. $k = 0$이면 유한 곱의 (6)의 (i)에 의해 $m_C = 1$이 되어 $\deg m_C \ge 1$과 어긋난다. $k = 1$이나 $k = 2$이면 대입의 예의 (2)의 (i)에 의해 $m_C(C) = \bigl((X - 2)^k\bigr)(C) \ne O$이 되어 최소다항식의 (5)의 (i)의 $m_C(C) = O$과 어긋난다. 따라서 $k = 3$이고 $m_C = (X - 2)^3$이다. 차수의 (5)에 의해 모닉 다항식 $X - 2$의 거듭제곱 $(X - 2)^3$은 차수가 $3$이므로, 최소다항식의 (4)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_C) = (-1)^3 m_C = -(X - 2)^3$이다.

**3의 증명.** 대입의 예의 (1)의 (i)에 의해 $(X^2 + 1)(J) = O$이다. 차수의 (1)에 의해 $X^2 + 1$은 차수가 $2$인 모닉 다항식이므로 (가)에 의해 $1 \le \deg m_J \le 2$이다. $\deg m_J = 1$이라 하자. 차수의 (1)에 의해 $m_J = \operatorname{coef}_0(m_J) + X$이고, $c = -\operatorname{coef}_0(m_J)$라 하면 $m_J = X - c$이다. [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $(X - c)(c) = c - c = 0$이므로 $c$는 $m_J$의 근이고, [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (5)에 의해 $c$는 $J$의 고윳값이다. 이것은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)에 어긋나므로 $\deg m_J = 2$이고, (가)에 의해 $m_J = X^2 + 1$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\det J = 0 \cdot 0 - (-1) \cdot 1 = 1$, $\operatorname{tr} J = 0 + 0 = 0$이므로 다항식으로 옮긴 특성다항식의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_J) = 1 - 0X + X^2 = X^2 + 1$이다. $J$는 고윳값이 없으므로 최소다항식의 근과 고윳값의 (5)에 의해 $m_J$는 실근이 없다.

**4의 증명.** 대입의 예의 (3)의 (ii)에 의해 $(X^2 - X)(P) = O$이다. $\mathbb{R}[X]$에서 분배법칙과 읽는 약속에 의해 $X(X - 1) = X^2 - X$이고 $X - 0 = X$이며, 유한 곱의 (1), (6)의 (i)에 의해 이것은 $j$번째 항이 $(X - \mu_j)^1$인 길이 $2$인 열($\mu_1 = 0$, $\mu_2 = 1$)의 곱이다. $0 \ne 1$이므로 베주의 (6)의 (i)을 $c = 1$, $m_1 = m_2 = 1$에 쓰면 (가)에 의해 $m_P = (X - 0)^{a}(X - 1)^{b}$인 $a, b \in \{0, 1\}$가 있다. 유한 곱의 (1), (6)의 (i)에 의해 $(a, b) = (0, 0)$이면 $m_P = 1 \cdot 1 = 1$이 되어 $\deg m_P \ge 1$과 어긋난다. $(a, b) = (1, 0)$이면 $m_P = X$이고, 최소다항식의 (5)의 (i)과 대입의 (6)의 (ii)에 의해 $O = m_P(P) = P$가 되어 $P \ne O$와 어긋난다. $(a, b) = (0, 1)$이면 $m_P = X - 1$이고 $O = P - I_n$이므로 [[vector-space-basic-properties|(B12)]]에 의해 $P = I_n$이 되어 어긋난다. 따라서 $(a, b) = (1, 1)$이고 $m_P = X(X - 1) = X^2 - X$이다.

**5의 증명.** [[cayley-hamilton-examples|케일리–해밀턴의 예]]의 (3)의 (ii)에 의해 $A^3 = I_3$이고, 대입의 (6)의 (i)에 의해 $(X^3 - 1)(A) = A^3 - I_3 = O$이다. 차수의 (1)에 의해 $X^3 - 1$은 차수가 $3$인 모닉 다항식이므로 (가)에 의해 $\deg m_A \le 3$이다.

$\deg m_A \le 2$라 하고 $a_k = \operatorname{coef}_k(m_A)$라 하면, 차수의 (1)과 대입의 (6)의 (i)에 의해 $O = m_A(A) = a_0 I_3 + a_1 A + a_2 A^2$이다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $A^2 = AA = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$이다. 예컨대 $A^2$의 $(1, 2)$ 성분은 $0 \cdot 0 + 0 \cdot 0 + 1 \cdot 1 = 1$이고 $(3, 1)$ 성분은 $0 \cdot 0 + 1 \cdot 1 + 0 \cdot 0 = 1$이며, 나머지 성분도 같은 식으로 계산된다. 세 행렬 $I_3$, $A$, $A^2$의 첫째 열은 각각 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$이므로 $a_0 I_3 + a_1 A + a_2 A^2$의 첫째 열은 $(a_0, a_1, a_2)$이고([[matrix|행렬]]의 덧셈과 스칼라배는 성분마다), 이것이 $0$이므로 $a_0 = a_1 = a_2 = 0$이다. 그러면 차수의 (1)에 의해 $m_A = 0$이 되어 $m_A$가 모닉이라는 것과 어긋난다. 따라서 $\deg m_A = 3$이고, (가)에 의해 $m_A = X^3 - 1$이다. 최소다항식의 (4)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = (-1)^3 m_A = 1 - X^3$이다. 고윳값에 관한 마지막 문장은 케일리–해밀턴의 예의 (3)의 (iii)이다.
:::

## 확인 질문

:::check[$1 \times 1$ 행렬 $(a)$의 최소다항식은 무엇인가?]
$X - a$입니다. $(a) = aI_1$이므로 (1)을 $n = 1$, $c = a$에 쓰면 됩니다. [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (4)에 의해 이때 $\deg m_{(a)} = 1 = n$이므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{(a)}) = -(X - a) = a - X$이고, 이것은 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (3)의 (iii)의 $a_{1,1} - X$와 맞습니다.
:::

:::check[(2)의 $C$에 대하여 $C^2$의 최소다항식은 무엇인가?]
$(X - 4)^3$입니다. 계산하면 $C^2 = \begin{pmatrix} 4 & 4 & 1 \\ 0 & 4 & 4 \\ 0 & 0 & 4 \end{pmatrix}$이고 $W = C^2 - 4I_3 = \begin{pmatrix} 0 & 4 & 1 \\ 0 & 0 & 4 \\ 0 & 0 & 0 \end{pmatrix}$이며, $W^2 = \begin{pmatrix} 0 & 0 & 16 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \ne O$, $W^3 = W^2W = O$입니다. 따라서 $(X - 4)^3$을 대입하면 영행렬이므로 $m_{C^2}$는 $(X - 4)^k$($0 \le k \le 3$) 꼴이고(베주 항목의 (6)의 (i)), $k \le 2$이면 영행렬이 아니므로 $k = 3$입니다. 최소다항식의 근과 고윳값의 (5)에 의해 $C^2$의 고윳값은 $4$뿐이고, 이것은 $C$의 고윳값 $2$의 제곱입니다.
:::

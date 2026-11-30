---
title: 실행렬을 옮긴 복소 행렬의 고윳값
title_en: Eigenvalues of a Real Matrix Viewed as a Complex Matrix
aliases: [실행렬의 복소 고윳값, ι(A) 의 고윳값, 켤레 고윳값, eigenvalues of a complexified real matrix, complex eigenvalues of a real matrix]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 실행렬 A 를 복소수로 옮긴 ι(A) 의 특성다항식은 A 의 특성다항식의 계수를 옮긴 것이고, ι(A) 의 고윳값은 정확히 복소수 강의의 'A 의 특성다항식의 복소수 근'이다. 실수 λ 는 A 의 고윳값인 것과 ι(λ) 가 ι(A) 의 고윳값인 것이 같고, 고윳값의 켤레도 고윳값이며, 실고윳값의 고유공간은 실기저를 옮긴 열을 복소 기저로 갖는다.
requires: [set, function, finite-sums-in-a-ring, ring, ring-homomorphism, field, group-homomorphism, polynomial-ring, evaluation-homomorphism, polynomials-and-polynomial-functions, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, matrix-with-linear-polynomial-entries, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, complex-number, complex-field, complex-conjugate, complex-roots-of-characteristic-polynomial, order-properties-of-reals]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 Main definitions, 1.4 Complex vs real spaces, p.102; 2절 Diagonalization, 2.6 Real factorization 의 Theorem 2.9, p.112; 2.7.2 Complex eigenvalues, p.113; 2절 연습문제 2.2, p.114; 6장 5절 Structure of orthogonal matrices 의 Theorem 5.1 의 증명, p.188"
    checked: original
    note: "출처는 ℝ ⊂ ℂ 이므로 실수 n × n 행렬을 언제나 ℂⁿ 의 연산자로 볼 수 있고 행렬의 고윳값을 찾는다는 것은 복소 고윳값을 모두 찾는 것이라고 약속한다(1.4, p.102). 이 사이트는 ℝ ⊆ ℂ 로 보지 않으므로 실행렬 A 를 성분마다 옮긴 ι(A) 를 따로 두고, (1)–(3)에서 그 고윳값과 A 의 특성다항식, 복소수 강의의 P_A 를 잇는다. (4)는 출처 연습문제 2.2(p.114)와 같은 내용이다(실성분 행렬의 복소 고윳값 λ 와 고유벡터 v 에 대하여 λ̄ 도 고윳값이고 Av̄ = λ̄v̄). 출처 6장 Theorem 5.1 의 증명(p.188)은 실계수 다항식의 복소수 근 λ 의 켤레도 근이므로 실행렬의 복소 고윳값이 λ, λ̄ 의 쌍으로 나뉜다고 적는다 — (4)의 마지막 문장과 같은 결론을 특성다항식의 근으로 보인 것이다. 출처는 2.7.2(p.113)에서 실행렬의 한 고윳값의 고유벡터의 켤레로 켤레 고윳값의 고유벡터를 얻는다. 아래 예 '실행렬의 켤레 고윳값과 켤레 고유벡터'는 그 예와 같은 발상이다. 출처 Theorem 2.9(p.112)는 실행렬이 실수 위에서 대각화되는 것과 복소수 위에서 대각화되고 고윳값이 모두 실수인 것이 같다고 하며 '사실상 이미 증명되었다'고 적는다. 이 항목은 그 정리를 진술하지 않고, 그 바탕이 되는 (5)(실수 위에서 일차독립인 실벡터를 옮기면 ℂ 위에서도 일차독립)와 (6)(실고윳값의 고유공간의 기저)을 실부와 허부로 나누어 직접 증명한다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 특성다항식·제곱 재계산, 출처의 차수 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{R})$이라 하자. $\iota : \mathbb{R} \to \mathbb{C}$, 복소수로 옮긴 행렬과 열 $\iota(A)$, $\iota(x)$, 켤레 $\overline{M}$, $\overline{z}$, 실수부와 허수부 $\operatorname{Re} z$, $\operatorname{Im} z$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 것이다. 계수를 $\iota$로 옮긴 다항식 $g^{\iota}$는 [[evaluation-homomorphism|대입 준동형]]의 것이고, $\operatorname{ev}_{\mathbb{C}}$는 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (3)의 것이다. 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것, 고윳값, 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, 실행렬 $A$의 것은 $F = \mathbb{R}$에서, $\iota(A)$의 것은 $F = \mathbb{C}$에서 말한다. 복소 다항함수 $P_A$와 "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다. 일차독립, 기저, 차원은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]]의 것이다.

1. (특성다항식) $\det(\iota(A) - XI_n) = \bigl(\det(A - XI_n)\bigr)^{\iota}$이다.
2. (복소수 강의의 $P_A$) $\operatorname{ev}_{\mathbb{C}}(\det(\iota(A) - XI_n)) = P_A$이다. 따라서 복소수 $w$가 $\iota(A)$의 고윳값인 것은 정확히 $w$가 $A$의 특성다항식의 복소수 근일 때이다. 특히 $\iota(A)$는 고윳값을 갖는다.
3. (실수인 고윳값) 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\iota(\lambda)$가 $\iota(A)$의 고윳값일 때이다. $\iota(A)$의 고윳값 $w$의 허수부가 $0$이면 $w = \iota(\operatorname{Re} w)$이고 $\operatorname{Re} w$는 $A$의 고윳값이다.
4. (켤레) $w \in \mathbb{C}$이고 $z \in \mathbb{C}^n$이며 $\iota(A)z = wz$이면 $\iota(A)\overline{z} = \overline{w}\,\overline{z}$이다. 따라서 $z$가 $w$에 속하는 $\iota(A)$의 고유벡터이면 $\overline{z}$는 $\overline{w}$에 속하는 고유벡터이고, $\iota(A)$의 고윳값의 켤레도 $\iota(A)$의 고윳값이다.
5. (실벡터의 일차독립) $\mathbb{R}^n$의 원소의 열 $v_1, \dots, v_d$가 $\mathbb{R}$ 위에서 일차독립이면 $\iota(v_1), \dots, \iota(v_d)$는 $\mathbb{C}$ 위에서 일차독립이다.
6. (실수인 고윳값의 고유공간) $\lambda$가 실수이고 $K$가 $\lambda$에 대한 $A$의 고유공간($\mathbb{R}^n$의 부분공간), $K_{\mathbb{C}}$가 $\iota(\lambda)$에 대한 $\iota(A)$의 고유공간($\mathbb{C}^n$의 부분공간)이라 하자. $K$는 유한차원이다. $b_1, \dots, b_d$가 $K$의 기저이면 $\iota(b_1), \dots, \iota(b_d)$는 $K_{\mathbb{C}}$의 기저이다. 따라서 $\dim_{\mathbb{C}} K_{\mathbb{C}} = \dim_{\mathbb{R}} K$이다.
:::

:::english
Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{R})$. The map $\iota : \mathbb{R} \to \mathbb{C}$, the matrices and columns $\iota(A)$, $\iota(x)$ moved to complex numbers, conjugates $\overline{M}$, $\overline{z}$, and real and imaginary parts $\operatorname{Re} z$, $\operatorname{Im} z$ are those of (8) of the matrix-over-a-ring entry. The polynomial $g^{\iota}$ with coefficients moved by $\iota$ is that of the evaluation-homomorphism entry, and $\operatorname{ev}_{\mathbb{C}}$ is that of (3) of the entry on polynomials and polynomial functions. Characteristic polynomials and algebraic multiplicities are those of the characteristic polynomial over a field; eigenvalues, eigenvectors and eigenspaces are those of eigenvalues over a field, taken over $F = \mathbb{R}$ for the real matrix $A$ and over $F = \mathbb{C}$ for $\iota(A)$. The complex polynomial function $P_A$ and "the complex roots of the characteristic polynomial of $A$" are those of the entry on complex roots of the characteristic polynomial. Linear independence, bases and dimension are those of span and independence, bases, and dimension over a field.

1. (Characteristic polynomial) $\det(\iota(A) - XI_n) = \bigl(\det(A - XI_n)\bigr)^{\iota}$.
2. (The $P_A$ of the complex-numbers course) $\operatorname{ev}_{\mathbb{C}}(\det(\iota(A) - XI_n)) = P_A$. Hence a complex number $w$ is an eigenvalue of $\iota(A)$ exactly when $w$ is a complex root of the characteristic polynomial of $A$. In particular, $\iota(A)$ has an eigenvalue.
3. (Real eigenvalues) A real number $\lambda$ is an eigenvalue of $A$ exactly when $\iota(\lambda)$ is an eigenvalue of $\iota(A)$. If an eigenvalue $w$ of $\iota(A)$ has imaginary part $0$, then $w = \iota(\operatorname{Re} w)$ and $\operatorname{Re} w$ is an eigenvalue of $A$.
4. (Conjugates) If $w \in \mathbb{C}$, $z \in \mathbb{C}^n$ and $\iota(A)z = wz$, then $\iota(A)\overline{z} = \overline{w}\,\overline{z}$. Hence if $z$ is an eigenvector of $\iota(A)$ belonging to $w$, then $\overline{z}$ is an eigenvector belonging to $\overline{w}$, and the conjugate of an eigenvalue of $\iota(A)$ is an eigenvalue of $\iota(A)$.
5. (Independence of real vectors) If a sequence $v_1, \dots, v_d$ in $\mathbb{R}^n$ is linearly independent over $\mathbb{R}$, then $\iota(v_1), \dots, \iota(v_d)$ is linearly independent over $\mathbb{C}$.
6. (Eigenspaces of real eigenvalues) Let $\lambda$ be real, let $K$ be the eigenspace of $A$ for $\lambda$ (a subspace of $\mathbb{R}^n$), and let $K_{\mathbb{C}}$ be the eigenspace of $\iota(A)$ for $\iota(\lambda)$ (a subspace of $\mathbb{C}^n$). Then $K$ is finite-dimensional. If $b_1, \dots, b_d$ is a basis of $K$, then $\iota(b_1), \dots, \iota(b_d)$ is a basis of $K_{\mathbb{C}}$. Hence $\dim_{\mathbb{C}} K_{\mathbb{C}} = \dim_{\mathbb{R}} K$.
:::

## 직관

복소수 강의는 실행렬 $A$의 특성다항식의 계수로 복소 다항함수 $P_A$를 만들고 그 근을 "$A$의 특성다항식의 복소수 근"이라 불렀습니다. 그때는 복소 벡터공간이 없어서 그 근을 고윳값이라 부를 수 없었습니다. 이제는 $A$를 복소 행렬 $\iota(A)$로 옮겨 $\mathbb{C}^n$ 위의 사상으로 볼 수 있으므로, 그 근이 정말로 $\iota(A)$의 고윳값이라는 것이 (2)입니다. 행렬식은 덧셈과 곱셈으로만 계산되므로, 다항식의 계수를 $\iota$로 옮기는 일과 행렬식을 계산하는 일은 순서를 바꿔도 같고, 이것이 (1)입니다.

비유하면 흑백 사진을 컬러 인화기에 넣어도 사진은 그대로지만, 컬러로만 보이는 것을 찾을 수 있게 되는 것과 같습니다. 흑백 사진이 실행렬 $A$에, 컬러 인화기가 $\iota$에, 컬러로만 보이는 것이 허수부가 $0$이 아닌 고윳값에 해당합니다. 원래 보이던 것, 곧 실고윳값은 (3)처럼 그대로 남고, 그 고유공간의 크기도 (6)처럼 그대로입니다.

$A$의 성분이 실수이므로 켤레를 취해도 $\iota(A)$는 그대로이고, 그래서 고윳값은 켤레와 짝을 이룹니다. 성분이 실수가 아닌 복소 행렬에서는 이것이 깨질 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 계수 사상이 $1$을 $1$로 보내는 환 준동형이라 행렬식과 맞물린다는 것이고, (2)는 다항식과 다항함수의 대응을 거친다. (5)와 (6)은 복소 벡터를 실부와 허부로 나누어 실수의 등식 두 개로 바꾸는 것이다.
:::

:::hint
(5): $\sum_k \alpha_k \iota(v_k) = 0$이면 $\alpha_k = \iota(a_k) + i\,\iota(b_k)$로 쓰고 왼쪽을 $\iota(x) + i\,\iota(y)$ 꼴로 정리한다.
:::

:::proof
**쓰는 사실.** [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]를 "특성다항식 항목"이라 부른다. 행렬 항목의 (8)의 (i)에 의해 $\iota$와 켤레를 취하는 함수는 단사이고 $1$을 $1$로 보내는 환 준동형이므로, 그 (6)의 (ii)에 의해 $\iota(x + y) = \iota(x) + \iota(y)$, $\iota(cx) = \iota(c)\iota(x)$이고 켤레도 같다. $x \in \mathbb{R}^n$에서의 값이 $\iota(x)$인 함수는 덧셈군 $\mathbb{R}^n$에서 $\mathbb{C}^n$으로의 [[group-homomorphism|군 준동형]]이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 유한 합을 유한 합으로 보낸다. 마찬가지로 $\mathbb{C}^n$에서 $u$에서의 값이 $iu$인 함수도 군 준동형이다(행렬 항목의 (1)의 (ii)).

**(1)의 증명.** [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $g$를 $g^{\iota}$로 보내는 계수 사상 $\varphi : \mathbb{R}[X] \to \mathbb{C}[X]$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 상수 다항식 $\iota(c)$로, $X$를 $X$로 보낸다. $A - XI_n$의 $(j, k)$ 성분은 상수 다항식 $a_{j,k}$와 $X$와 상수 다항식 $-\delta_{j,k}$로 만든 $a_{j,k} + X(-\delta_{j,k})$이므로($\delta_{j,k}$는 $I_n$의 성분), $\varphi$로 옮기면 $\iota(a_{j,k}) + X\iota(-\delta_{j,k}) = \iota(a_{j,k}) + X(-\delta_{j,k})$이다([[complex-field]]의 (2)의 (i)). 이것은 $\iota(A) - XI_n$의 $(j, k)$ 성분이므로 행렬 항목의 (2)의 (ii)에 의해 $\varphi(A - XI_n) = \iota(A) - XI_n$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det(\iota(A) - XI_n) = \varphi(\det(A - XI_n))$이다.

**(2)의 증명.** $g = \det(A - XI_n)$이라 하자. 특성다항식 항목의 (8)에 의해 $\operatorname{ev}_{\mathbb{R}}(g) = p_A$이고, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (3)의 (v)에 의해 $\operatorname{ev}_{\mathbb{C}}(g^{\iota})$는 $\operatorname{ev}_{\mathbb{R}}(g) = p_A$의 계수로 만든 복소 다항함수이다. [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 정의에 의해 그것이 $P_A$이고, (1)에 의해 $g^{\iota} = \det(\iota(A) - XI_n)$이다. $\operatorname{ev}_{\mathbb{C}}$의 정의에 의해 $w$가 $g^{\iota}$의 근인 것은 정확히 $P_A(w) = 0$일 때, 곧 $w$가 $A$의 특성다항식의 복소수 근일 때이고, 특성다항식 항목의 (3)에 의해 $w$가 $g^{\iota}$의 근인 것은 정확히 $\iota(A)$의 고윳값일 때이다. 마지막 문장은 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (2)이다.

**(3)의 증명.** 대입 준동형의 (5)에 의해 $g^{\iota}(\iota(\lambda)) = \iota(g(\lambda))$이고, $\iota$는 단사이며 $\iota(0) = 0$이므로 $g^{\iota}(\iota(\lambda)) = 0$인 것은 정확히 $g(\lambda) = 0$일 때이다. 특성다항식 항목의 (3)을 $F = \mathbb{R}$과 $F = \mathbb{C}$에 쓰면 첫 문장이 나온다. $\operatorname{Im} w = 0$이면 [[complex-field]]의 (2)의 (iii)에 의해 $w = \iota(\operatorname{Re} w)$이고, 첫 문장에 의해 $\operatorname{Re} w$는 $A$의 고윳값이다.

**(4)의 증명.** 켤레를 취하는 함수로 양변을 옮기면 곱 항목의 (6)에 의해 $\overline{\iota(A)z} = \overline{\iota(A)}\,\overline{z}$이고, 행렬 항목의 (8)의 (iv)에 의해 $\overline{\iota(A)} = \iota(A)$이며, 행렬 항목의 (6)의 (ii)에 의해 $\overline{wz} = \overline{w}\,\overline{z}$이다. 따라서 $\iota(A)\overline{z} = \overline{w}\,\overline{z}$이다. $z \ne 0$이면 행렬 항목의 (8)의 (ii)에 의해 $\overline{\overline{z}} = z \ne 0$이므로 $\overline{z} \ne 0$이다($\overline{0} = 0$). [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 정의와 (2)에 의해 $\overline{z}$는 $\overline{w}$에 속하는 고유벡터이다.

**(5)의 증명.** $\alpha_1, \dots, \alpha_d \in \mathbb{C}$이고 $\sum_{k=1}^{d} \alpha_k \iota(v_k) = 0$이라 하자. $a_k = \operatorname{Re} \alpha_k$, $b_k = \operatorname{Im} \alpha_k$로 두면 [[complex-field]]의 (4)에 의해 $\alpha_k = \iota(a_k) + i\,\iota(b_k)$이다. 행렬 항목의 (1)의 (ii)와 쓰는 사실에 의해
$$
\begin{aligned}
\alpha_k \iota(v_k) &= \iota(a_k)\iota(v_k) + i\bigl(\iota(b_k)\iota(v_k)\bigr) \\
&= \iota(a_k v_k) + i\,\iota(b_k v_k)
\end{aligned}
$$
이고, 환의 유한 합의 (6)의 (i)과 (7)에 의해 $x = \sum_k a_k v_k$, $y = \sum_k b_k v_k \in \mathbb{R}^n$에 대하여 $0 = \iota(x) + i\,\iota(y)$이다. $0 = \iota(0) + i\,\iota(0)$이기도 하므로 행렬 항목의 (8)의 (iii)에 의해 $x = \operatorname{Re} 0 = 0$이고 $y = 0$이다. $v_1, \dots, v_d$가 $\mathbb{R}$ 위에서 일차독립이므로 모든 $k$에서 $a_k = b_k = 0$이고, $\alpha_k = \iota(0) + i\,\iota(0) = 0$이다.

**(6)의 증명.** [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (i)과 (2)에 의해 $K = \{x \in \mathbb{R}^n : Ax = \lambda x\}$이고 $K_{\mathbb{C}} = \{z \in \mathbb{C}^n : \iota(A)z = \iota(\lambda)z\}$이다. $K$는 유한차원인 $\mathbb{R}^n$([[dimension-over-a-field|체 위의 차원]]의 (6))의 부분공간이므로 [[basis-extension-over-a-field|체 위의 기저 줄이기와 늘리기]]의 (5)에 의해 유한차원이다.

$z \in \mathbb{C}^n$이고 $x = \operatorname{Re} z$, $y = \operatorname{Im} z$라 하자. 행렬 항목의 (8)의 (iii)에 의해 $z = \iota(x) + i\,\iota(y)$이고, 곱 항목의 (2)와 (6)에 의해
$$
\begin{aligned}
\iota(A)z &= \iota(Ax) + i\,\iota(Ay), \\
\iota(\lambda)z &= \iota(\lambda x) + i\,\iota(\lambda y)
\end{aligned}
$$
이다. 행렬 항목의 (8)의 (iii)에 의해 두 값이 같은 것은 정확히 $Ax = \lambda x$이고 $Ay = \lambda y$일 때이다. 곧 $z \in K_{\mathbb{C}}$인 것은 정확히 $x \in K$이고 $y \in K$일 때이다.

$b_1, \dots, b_d$를 $K$의 기저라 하자. 각 $\iota(b_k)$는 $x = b_k$, $y = 0$인 경우이므로 $K_{\mathbb{C}}$에 속한다. (5)에 의해 $\iota(b_1), \dots, \iota(b_d)$는 일차독립이다. $z \in K_{\mathbb{C}}$이면 $x, y \in K$이므로 $x = \sum_k s_k b_k$, $y = \sum_k t_k b_k$인 실수의 열이 있고, (5)의 증명과 같은 계산을 거꾸로 하면 $z = \sum_k \bigl(\iota(s_k) + i\,\iota(t_k)\bigr)\iota(b_k)$이다. 따라서 이 열은 $K_{\mathbb{C}}$를 생성하고, [[basis-over-a-field|체 위의 기저와 좌표]]의 정의에 의해 $K_{\mathbb{C}}$의 기저이다. 체 위의 차원의 (4)에 의해 두 차원은 $d$로 같다. $d = 0$이면 $K = \{0\}$이고 위 논증에서 $z \in K_{\mathbb{C}}$이면 $x = y = 0$이므로 $z = 0$이며, 빈 열이 $\{0\}$을 생성한다는 것과 맞는다. $\blacksquare$
:::

## 예시와 반례

:::example[실행렬의 켤레 고윳값과 켤레 고유벡터]
$$
A = \begin{pmatrix} 0 & -2 \\ 1 & 2 \end{pmatrix} \in M_{2 \times 2}(\mathbb{R})
$$
의 특성다항식은 $(0 - X)(2 - X) - 1 \cdot (-2) = X^2 - 2X + 2$이고 실수 근이 없으므로(실수 $x$에서 $x^2 - 2x + 2 = (x - 1)^2 + 1$이고, [[order-properties-of-reals|실수의 순서 성질]]의 (5)와 (2)에 의해 이것은 양수이다) $A$는 실고윳값이 없다. (1)에 의해 $\iota(A)$의 특성다항식도 $X^2 - 2X + 2 = (X - (1 + i))(X - (1 - i))$이므로 $\iota(A)$의 고윳값은 $1 + i$와 $1 - i$이다. $z = (-1 + i, 1)$이면 $\iota(A)z = (-2, -1 + i + 2) = (-2, 1 + i)$이고 $(1 + i)z = ((1 + i)(-1 + i), 1 + i) = (-2, 1 + i)$이다. (4)에 의해 $\overline{z} = (-1 - i, 1)$은 $1 - i$에 속하는 고유벡터이다.
:::

:::example[실고윳값의 고유공간의 차원]
$A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix}$이면 $Ax = 2x$는 $x_2 = 0$과 같으므로 $2$에 대한 고유공간 $K$의 기저는 $e_1, e_3$이고 $\dim_{\mathbb{R}} K = 2$이다. (6)에 의해 $\iota(A)$의 $2$에 대한 고유공간의 기저는 $\mathbb{C}^3$의 $e_1, e_3$이고 그 차원도 $2$이다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)와 (7)의 (iii)에 의해 특성다항식은 $(2 - X)^3$이고 $2$의 대수적 중복도는 $3$이다. 고유공간의 차원 $2$가 대수적 중복도 $3$보다 작다는 것은 복소수로 옮겨도 그대로이다.
:::

:::counterexample[실행렬이 아닌 1 × 1 행렬 (i)]
(4)는 $A$가 실행렬이라는 것에 기댄다. 복소 행렬 $M = (i) \in M_{1 \times 1}(\mathbb{C})$의 특성다항식은 $i - X$이므로 고윳값은 $i$ 하나뿐이고, 그 켤레 $-i$는 고윳값이 아니다. 실제로 $\overline{M} = (-i) \ne M$이어서 (4)의 증명의 $\overline{\iota(A)} = \iota(A)$에 해당하는 단계가 성립하지 않는다.
:::

## 확인 질문

:::check[실행렬 $A$를 옮긴 $\iota(A)$가 고윳값 $2 + 3i$를 가지면 반드시 갖는 다른 고윳값 하나는 무엇인가?]
$2 - 3i$이다. (4)에 의해 고윳값의 켤레도 $\iota(A)$의 고윳값이고, $2 + 3i$의 허수부가 $0$이 아니므로 켤레 $2 - 3i$는 $2 + 3i$와 다르다.
:::

:::check[실행렬 $A$가 실고윳값을 갖지 않으면 $\iota(A)$의 고윳값의 허수부는 어떤가?]
모두 $0$이 아니다. 허수부가 $0$인 고윳값 $w$가 있으면 (3)에 의해 $\operatorname{Re} w$가 $A$의 고윳값이 되어 가정과 어긋난다.
:::

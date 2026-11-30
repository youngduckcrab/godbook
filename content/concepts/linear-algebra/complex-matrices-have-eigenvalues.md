---
title: 복소 행렬과 복소 선형사상의 고윳값
title_en: Eigenvalues of Complex Matrices and Complex Linear Maps
aliases: [복소 정사각행렬은 고윳값을 갖는다, 복소 선형사상의 고윳값의 존재, complex matrices have eigenvalues, existence of eigenvalues over C]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 복소 정사각행렬의 특성다항식은 대수학의 기본정리에 의해 (−1)ⁿ(X − c₁)⋯(X − cₙ) 꼴로 분해되므로 모든 복소 정사각행렬은 고윳값을 갖고, 그 고윳값은 정확히 c_k 들이며, 대수적 중복도는 c_k 가 나오는 횟수이고 그 합은 n 이다. 차원이 1 이상인 유한차원 복소 벡터공간 위의 선형사상도 고윳값을 갖는다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, ring, field, integral-domain, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, polynomials-and-polynomial-functions, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, characteristic-polynomial-over-a-field, real-number-arithmetic, order-properties-of-reals, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 Main definitions, 1.4 Complex vs real spaces, p.102; 1.5 Multiplicities of eigenvalues, pp.102–103; 2절 Diagonalization 첫머리의 Remark 뒤 문단, p.107; 1절 연습문제 1.1 a), c), d), p.104"
    checked: original
    note: "출처는 대수학의 기본정리가 유한차원 복소 벡터공간의 연산자에 고윳값이 적어도 하나 있다는 것을 '함의한다'고 한 문장으로 적는다(1.4, p.102). 이 항목은 특성다항식의 차수와 최고차계수, 다항식환과 체 강의의 일차식 분해로 그것을 증명한다. 출처는 n 차 다항식이 중복도를 세어 정확히 n 개의 복소수 근을 가지고 a_n(z − λ₁)⋯(z − λ_n) 꼴로 쓰인다고 적는다(1.5, pp.102–103). (1)과 (3)이 그것을 특성다항식에 쓴 것이다. 출처는 2절 Diagonalization 의 첫머리(p.107)에서도 복소 벡터공간의 연산자는 중복도를 세어 n = dim V 개의 고윳값을 가진다고 적는데, (3)의 m₁ + ⋯ + m_r = n 과 (4)가 그것이다. 출처는 1.4(p.102)에서 실수 공간에서는 회전 R_α (α ≠ πn) 처럼 실고윳값이 없는 연산자를 쉽게 만들 수 있다고 적는다. 반례 '실수 위의 회전 J'는 그 α = π/2 인 경우와 같은 대상이다. 연습문제 1.1(p.104)의 a), c), d)는 고윳값의 개수와 존재에 관한 참거짓 문제이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, I Complex Vector Spaces, I.1 Polynomial Factoring and Complex Numbers 의 Theorem (Fundamental Theorem of Algebra), src/jc/jc1.tex:315–321; IV Jordan Form, IV.2 Jordan Canonical Form 의 Theorem th:JordanForm 의 증명, src/jc/jc4.tex:2307–2309"
    checked: original
    note: "출처는 복소 계수의 다항식이 복소 계수의 일차식들로 분해되고 그 분해가 하나뿐이라고 증명 없이 적는다. 이 항목은 분해의 존재를 다항식환과 체 강의의 polynomials-and-polynomial-functions (4)로 인용한다. 출처는 조르당 꼴 정리의 증명(jc4.tex:2307–2309)에서 ℂⁿ 의 모든 변환은 최소다항식이 복소수 근을 가지므로 고윳값을 적어도 하나 가진다고 적는다. (2)와 같은 결론이고, 이 항목은 최소다항식 대신 특성다항식으로 보인다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 특성다항식·제곱 재계산, 출처의 차수 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자. 특성다항식 $\det(A - XI_n)$과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것을 $F = \mathbb{C}$에 쓴 것이고, 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 다항식의 열의 곱과 근은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]과 [[evaluation-homomorphism|대입 준동형]]의 것이고, 유한집합의 원소의 개수 $|S|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (일차식 분해) $\mathbb{C}$의 원소의 길이 $n$인 열 $c_1, \dots, c_n$이 있어 $\mathbb{C}[X]$에서
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - c_1) \\
   &\qquad \cdots (X - c_n)
   \end{aligned}
   $$
   이다.
2. (고윳값) (1)의 열에 대하여, $\lambda \in \mathbb{C}$가 $A$의 고윳값인 것은 정확히 $\lambda = c_k$인 $k \in \{1, \dots, n\}$가 있을 때이다. 특히 $c_1$은 $A$의 고윳값이고, 모든 복소 정사각행렬은 고윳값을 갖는다. $A$에서 $\lambda$의 대수적 중복도는 $c_k = \lambda$인 $k$ 전체의 집합의 원소의 개수이다.
3. (고윳값 전체) $A$의 고윳값 전체의 집합 $E$는 유한집합이고 $1 \le |E| \le n$이다. $r = |E|$이면 모든 항이 서로 다르고 항 전체의 집합이 $E$인 복소수의 열 $\mu_1, \dots, \mu_r$이 있다. 이런 열과 $\mu_j$의 대수적 중복도 $m_j$에 대하여 $m_1 + \cdots + m_r = n$이고
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - \mu_1)^{m_1} \\
   &\qquad \cdots (X - \mu_r)^{m_r}
   \end{aligned}
   $$
   이다.
4. (선형사상) $V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $\dim_{\mathbb{C}} V = n \ge 1$이며 $T \in L(V, V)$이면, $T$는 고윳값을 갖는다. $T$의 특성다항식(체 위의 특성다항식과 대수적 중복도의 (6))에 대해서도 (1)–(3)이 성립한다. $V = \{0_V\}$이면 $V$ 위의 선형사상은 고윳값을 갖지 않는다.
:::

:::english
Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{C})$. The characteristic polynomial $\det(A - XI_n)$ and algebraic multiplicities are those of the entry on the characteristic polynomial over a field with $F = \mathbb{C}$, and eigenvalues are those of eigenvalues over a field. Products of sequences of polynomials and roots are those of finite products in a commutative ring and of the evaluation-homomorphism entry, and the number of elements $|S|$ of a finite set is that of the number-of-elements entry.

1. (Linear factorization) There is a sequence $c_1, \dots, c_n$ of length $n$ in $\mathbb{C}$ such that, in $\mathbb{C}[X]$,
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - c_1) \\
   &\qquad \cdots (X - c_n)
   \end{aligned}.
   $$
2. (Eigenvalues) For the sequence of (1), $\lambda \in \mathbb{C}$ is an eigenvalue of $A$ exactly when $\lambda = c_k$ for some $k \in \{1, \dots, n\}$. In particular $c_1$ is an eigenvalue of $A$, and every complex square matrix has an eigenvalue. The algebraic multiplicity of $\lambda$ in $A$ is the number of elements of the set of all $k$ with $c_k = \lambda$.
3. (All eigenvalues) The set $E$ of all eigenvalues of $A$ is finite and $1 \le |E| \le n$. If $r = |E|$, there is a sequence $\mu_1, \dots, \mu_r$ of complex numbers whose terms are distinct and whose set of terms is $E$. For such a sequence and the algebraic multiplicities $m_j$ of $\mu_j$, $m_1 + \cdots + m_r = n$ and
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - \mu_1)^{m_1} \\
   &\qquad \cdots (X - \mu_r)^{m_r}.
   \end{aligned}
   $$
4. (Linear maps) If $V$ is a finite-dimensional vector space over $\mathbb{C}$ with $\dim_{\mathbb{C}} V = n \ge 1$ and $T \in L(V, V)$, then $T$ has an eigenvalue. Statements (1)–(3) also hold for the characteristic polynomial of $T$ ((6) of the entry on the characteristic polynomial over a field). If $V = \{0_V\}$, no linear map on $V$ has an eigenvalue.
:::

## 직관

실수 위에서는 고윳값이 없는 행렬이 있습니다. 평면을 직각만큼 돌리는 행렬은 어떤 영이 아닌 벡터도 자기 방향으로 보내지 않습니다. 고윳값은 특성다항식의 근이므로, 이것은 특성다항식 $X^2 + 1$이 실수 근을 갖지 않는다는 것과 같은 말입니다. 복소수 위에서는 대수학의 기본정리가 차수 $1$ 이상인 모든 다항식을 일차식으로 쪼개 주므로 이런 일이 일어나지 않습니다.

비유하면 실수만으로는 풀리지 않던 방정식에 쓸 수를 넓혀 주자 해가 생기는 것과 같습니다. 방정식이 특성다항식의 근을 찾는 일에, 넓힌 수가 복소수에, 해가 고윳값에 해당합니다. 특성다항식의 차수가 $n$이므로 일차식은 꼭 $n$개 나오고, 같은 고윳값이 여러 번 나올 수 있습니다. 그 횟수가 대수적 중복도이고 횟수를 모두 더하면 $n$입니다.

선형사상의 경우에는 기저를 하나 잡아 행렬로 바꾸면 됩니다. 다만 공간이 $\{0_V\}$이면 고유벡터가 될 영이 아닌 벡터가 없으므로 고윳값도 없습니다. (4)의 가정 $n \ge 1$은 이것을 막는 데 쓰입니다.

## 증명

:::idea
특성다항식은 차수가 $n \ge 1$인 복소 계수 다항식이므로 대수학의 기본정리로 일차식들의 곱이 되고, 고윳값은 그 근이다. 중복도와 합은 앞 항목의 (7)의 (iii), (iv)이다.
:::

:::hint
고윳값 전체의 집합은 특성다항식의 근 전체의 집합이다. 영이 아닌 다항식의 근은 차수보다 많지 않다.
:::

:::proof
[[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]를 "특성다항식 항목"이라 부른다. $f = \det(A - XI_n)$이라 하자.

**(1)의 증명.** 특성다항식 항목의 (1)에 의해 $f$는 영다항식이 아니고 차수가 $n$, 최고차계수가 $(-1)^n$이다. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)을 $d = n$, $a = (-1)^n$에 쓰면 된다.

**(2)의 증명.** 특성다항식 항목의 (3)에 의해 $\lambda$가 고윳값인 것은 정확히 $\lambda$가 $f$의 근일 때이고, 다항식과 다항함수의 (4)의 (ii)에 의해 그것은 정확히 어떤 $k$에서 $\lambda = c_k$일 때이다. $n \ge 1$이므로 $c_1$이 있다. 마지막 문장은 특성다항식 항목의 (7)의 (iii)이다.

**(3)의 증명.** (2)에 의해 $E$는 $f$의 근 전체의 집합이다. $\mathbb{C}$는 체이므로 정역이고([[field|가역원과 체]]의 (3)), [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $E$는 유한집합이고 $|E| \le \deg f = n$이다. $c_1 \in E$이므로 $E \ne \emptyset$이고 $|E| \ge 1$이다. [[finite-set|유한집합]]의 정의에 의해 $\{1, \dots, r\}$에서 $E$로의 전단사 $h$가 하나 있고, $\mu_j = h(j)$로 두면 단사이므로 항이 서로 다르고 전사이므로 항 전체의 집합이 $E$이다. 이런 열이 주어지면, (2)에 의해 모든 $c_k$는 $E$의 원소이므로 어떤 $j$에서 $c_k = \mu_j$이다. 특성다항식 항목의 (7)의 (iv)를 쓰면 나머지가 나온다.

**(4)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $V$의 기저 $\mathcal{B}$가 있고 $[T]_{\mathcal{B}} \in M_{n \times n}(\mathbb{C})$이다. 특성다항식 항목의 (6)에 의해 $T$의 특성다항식은 $\det([T]_{\mathcal{B}} - XI_n)$이고 $T$의 고윳값은 정확히 그 근이며, 같은 항목의 (7)의 (v)에 의해 $T$의 대수적 중복도는 $[T]_{\mathcal{B}}$의 것과 같다. (1)–(3)을 $[T]_{\mathcal{B}}$에 쓰면 $T$에 대한 (1)–(3)이 나오고, 특히 (2)에 의해 $T$는 고윳값을 갖는다. $V = \{0_V\}$이면 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (iv)에 의해 고윳값이 없다. $\blacksquare$
:::

## 예시와 반례

:::example[성분이 복소수인 2 × 2 행렬]
$$
A = \begin{pmatrix} i & 1 \\ 1 & i \end{pmatrix}
$$
의 특성다항식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $(i - X)^2 - 1 = X^2 - 2iX - 2$이다($i^2 = -1$). $(X - (1 + i))(X - (-1 + i)) = X^2 - 2iX + (1 + i)(-1 + i) = X^2 - 2iX - 2$이므로 (1)의 열을 $c_1 = 1 + i$, $c_2 = -1 + i$로 잡을 수 있고, (2)에 의해 고윳값은 $1 + i$와 $-1 + i$, 대수적 중복도는 각각 $1$이다. 실제로 $A(1, 1) = (1 + i, 1 + i)$이고 $A(1, -1) = (i - 1, 1 - i) = (-1 + i)(1, -1)$이다.
:::

:::counterexample[실수 위의 회전 J]
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in M_{2 \times 2}(\mathbb{R})$의 특성다항식은 $X^2 + 1$이다. 모든 실수 $x$에서 $x^2 \ge 0$이고 $1 > 0$이므로 $x^2 + 1 > 0$이고([[order-properties-of-reals|실수의 순서 성질]]의 (5)와 (2)) 실수 근이 없고, [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (3)을 $F = \mathbb{R}$에 쓰면 $J$는 실수 위에서 고윳값을 갖지 않는다. (2)의 "모든 정사각행렬은 고윳값을 갖는다"는 체 $\mathbb{C}$에 기댄다. $J$를 복소수로 옮긴 복소 행렬은 (2)에 의해 고윳값을 갖는다.
:::

## 확인 질문

:::check[$n \times n$ 복소 행렬 $A$가 서로 다른 고윳값을 $n$개 가지면 각 고윳값의 대수적 중복도는 무엇인가?]
모두 $1$이다. (3)에서 $r = n$이고 고윳값마다 대수적 중복도가 $1$ 이상이므로(체 위의 특성다항식과 대수적 중복도의 (7)의 (ii)) $m_1 + \cdots + m_n = n$이 되려면 모든 $m_j$가 $1$이어야 한다.
:::

:::check[복소수 $z$에 대하여 $1 \times 1$ 행렬 $(z)$의 고윳값은 무엇인가?]
$z$ 하나뿐이다. 특성다항식은 $z - X = (-1)(X - z)$이므로 (1)의 열은 $c_1 = z$이고, (2)에 의해 고윳값은 $z$이며 대수적 중복도는 $1$이다.
:::

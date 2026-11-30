---
title: 복소 조르당 표준형
title_en: Complex Jordan Normal Form
aliases: [조르당 표준형(복소수), 복소 행렬의 조르당 표준형, 조르당 행렬의 특성다항식, Jordan normal form over the complex numbers, Jordan canonical form]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 모든 복소 정사각행렬 A 는 가역행렬 Q 와 조르당 행렬 M 으로 A = QMQ⁻¹ 꼴로 쓰이고, Q 의 열은 A 가 정하는 사상의 조르당 기저이다. 조르당 행렬의 특성다항식은 블록마다의 일차식의 거듭제곱의 곱이므로 고윳값의 대수적 중복도는 그 고윳값의 블록의 크기의 합이고 고유공간의 차원은 그 블록의 개수이다. 실행렬은 복소 행렬로 옮기면 늘 조르당 표준형을 갖고, 실수 위에서 조르당 표준형을 갖는 것은 정확히 옮긴 행렬의 고윳값이 모두 실수일 때이다.
requires: [set, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, ring, field, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, complex-field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, determinant-function-over-a-commutative-ring, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, jordan-block-over-a-ring, jordan-chain-over-a-field, kernel-of-shift-in-jordan-basis, complex-jordan-basis-exists, eigenvalue-and-eigenvector, algebraic-multiplicity, split-characteristic-polynomial, jordan-block, jordan-normal-form]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 th:JordanForm, src/jc/jc4.tex:2270–2286; 고윳값이 1/2 뿐인 3 × 3 행렬의 예, src/jc/jc4.tex:2143–2176; ex:FirstJordForm, SecJordanForm, ThirdJordanForm, src/jc/jc4.tex:3024–3375; IV.2 연습문제, src/jc/jc4.tex:3409–3469, 4456–4478"
    checked: original
    note: "Hefferon 의 th:JordanForm(jc4.tex:2270–2286)은 모든 변환 t : ℂⁿ → ℂⁿ 이 Jordan form 으로 나타내어진다고 진술하고 'Restated, any n × n matrix is similar to one in this form'(2285)이라 적는다. 이 항목의 (1)의 (i)이 그 행렬판이고, 블록을 1 이 대각선 위에 있는 J_p(λ) 로 쓴다. 출처의 예 ex:FirstJordForm, SecJordanForm, ThirdJordanForm(jc4.tex:3024–3375)은 고윳값마다 일반화된 영공간의 차원과 null space 의 차원으로 블록을 읽는다. (3)의 '고유공간의 차원은 블록의 개수'는 그 예들이 null space 의 차원으로 string 의 개수를 읽는 것과 같은 내용이다. IV.2 연습문제(jc4.tex:4456–4478)는 특성다항식과 최소다항식이 같아도 닮지 않은 두 4 × 4 행렬(고윳값 3, 블록 크기 2, 2 와 2, 1, 1)을 든다. 반례 '특성다항식이 같아도 닮지 않은 두 조르당 행렬의 예'는 블록의 개수로 닮지 않음을 보인다는 점에서 같은 발상이고, jc4.tex:2143–2176 의 예가 고윳값이 1/2 뿐인 3 × 3 행렬을 블록의 크기로 서로 다른 세 닮음류로 나누는 것과도 같은 발상이다. 예시 '블록이 J₃(0), J₁(1 − i) 인 조르당 행렬의 두 중복도'는 IV.2 연습문제(jc4.tex:3409–3469)가 Jordan form 의 행렬에서 특성다항식을 읽게 하는 것과 같은 발상이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 5절 Jordan decomposition theorem, Theorem 5.1, p.272; 4장 1.4 Complex vs real spaces, p.102; 4장 2.7.2 Complex eigenvalues, p.113; 4장 2절 연습문제 2.2, p.114"
    checked: original
    note: "출처 Theorem 5.1(p.272)은 모든 연산자에 행렬이 (5.1) 꼴의 블록들의 블록 대각 꼴인 기저가 있다고 진술한다. 출처 4장 1.4(p.102)는 실 n × n 행렬을 ℂⁿ 위의 연산자로 다루어 복소 고윳값을 허락하는 것이 스펙트럼 이론의 관례이고 이 책도 그 약속을 따른다고 적는다. 이 항목은 ℝ ⊆ ℂ 로 보지 않으므로 실행렬 A 를 ι(A) 로 옮겨 (4)에서 다루고, 실수 위의 조르당 표준형(선형대수 4 의 jordan-normal-form)과의 관계를 진술한다. 확인 질문 '실행렬 A 에 대하여 ι(A) 가 J₂(i) 와 닮을 수 있는가?'가 쓰는 '실행렬의 복소 고윳값의 켤레도 고윳값'은 출처 4장 연습문제 2.2(p.114)가 증명하게 하는 사실이고, 출처 4장 2.7.2(p.113)가 고유벡터의 켤레로 다른 고윳값의 고유벡터를 얻는 데 쓴다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(존재 증명과 실고윳값 판정 증명의 통독, 예의 계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$n$이 자연수라 하자. 행렬, 성분마다 옮긴 행렬 $\iota(A)$, 복소 행렬과 실행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 고윳값과 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 특성다항식 $\det(A - XI_n)$과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것이다. 조르당 블록 $J_p(\lambda)$, 조르당 행렬, 자리 $s_k$는 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]], 조르당 기저와 이어 붙인 열은 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 것이다. 아래에서 "블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬"은 자연수 $r$, 열 $\lambda_1, \dots, \lambda_r$, $p_1 + \cdots + p_r = n$인 자연수의 열 $p_1, \dots, p_r$로 정한, 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 $n \times n$ 조르당 행렬이다.

1. (복소 행렬의 조르당 표준형) $A \in M_{n \times n}(\mathbb{C})$라 하자.
   - (i) 가역인 $Q \in M_{n \times n}(\mathbb{C})$와 복소수 $\lambda_k$로 정한 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$이 있어 $A = QMQ^{-1}$이다. 이때 $Q$의 열을 차례로 늘어놓은 열이 $T_A$의 어떤 조르당 기저의 이어 붙인 열이 되게 잡을 수 있다.
   - (ii) 거꾸로, $Q$가 가역이고 $M$이 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬이며 $A = QMQ^{-1}$이면, $(k, j)$에서 $b_{k,j}$를 $Q$의 $(s_{k-1} + j)$번째 열로 둔 $(\lambda, p, b)$는 $T_A$의 조르당 기저이고 그 이어 붙인 열은 $Q$의 열을 차례로 늘어놓은 열이다.
2. (조르당 행렬의 특성다항식) $F$가 [[field|체]]이고 $M \in M_{n \times n}(F)$가 블록이 $J_{p_k}(\lambda_k)$($\lambda_k \in F$)인 조르당 행렬이라 하자.
   - (i) $M - XI_n$은 $M_{n \times n}(F[X])$의 원소로서 블록이 $J_{p_k}(\lambda_k - X)$인 조르당 행렬이고
     $$
     \begin{aligned}
     &\det(M - XI_n) \\
     &\quad = (\lambda_1 - X)^{p_1} \\
     &\qquad \cdots (\lambda_r - X)^{p_r}
     \end{aligned}
     $$
     이다. 오른쪽은 $k$번째 항이 $(\lambda_k - X)^{p_k}$인 열의 곱이다.
   - (ii) $\mu \in F$이면 $M$에서 $\mu$의 대수적 중복도는 $k$번째 항이 $\lambda_k = \mu$일 때 $p_k$이고 $\lambda_k \ne \mu$일 때 $0$인 정수의 열의 합이다. 곧 $\mu$에 속하는 블록의 크기의 합이다.
3. (고윳값과 두 수) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고, $A, Q \in M_{n \times n}(F)$, $Q$가 가역이며, $M$이 블록이 $J_{p_k}(\lambda_k)$($\lambda_k \in F$)인 조르당 행렬이고 $A = QMQ^{-1}$이라 하자. $\mu \in F$에 대하여 다음이 성립한다.
   - (i) $\det(A - XI_n) = \det(M - XI_n)$이다.
   - (ii) $\mu$가 $A$의 고윳값인 것은 정확히 $\mu = \lambda_k$인 $k$가 있을 때이다.
   - (iii) $A$에서 $\mu$의 대수적 중복도는 (2)의 (ii)의 합이다.
   - (iv) $\mu$에 대한 $A$의 고유공간의 차원은 $\lambda_k = \mu$인 $k$ 전체의 집합의 원소의 개수, 곧 $\mu$에 속하는 블록의 개수이다.
4. (실수의 경우) $A \in M_{n \times n}(\mathbb{R})$라 하자.
   - (i) $\iota(A)$는 (1)의 (i)의 꼴로 쓰인다. 곧 $\iota(A)$는 늘 조르당 표준형을 갖는다.
   - (ii) $Q$가 가역인 실행렬이고 $M$이 실수 $\lambda_k$로 정한 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬이며 $A = QMQ^{-1}$이면, $\iota(Q)$는 가역이고 $\iota(A) = \iota(Q)\,\iota(M)\,\iota(Q)^{-1}$이며, $\iota(M)$은 블록이 $J_{p_k}(\iota(\lambda_k))$인 조르당 행렬이다.
   - (iii) 다음 셋은 서로 같다. (가) $A$의 특성다항식이 [[split-characteristic-polynomial|완전히 인수분해된다]]. (나) (ii)의 가정을 만족하는 실행렬 $Q$, $M$이 있다. (다) $\iota(A)$의 고윳값이 모두 실수인 복소수이다. (가)와 (나)가 같다는 것은 [[jordan-normal-form|조르당 표준형]]의 (4)이고, 그 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다.
:::

:::english
Let $n$ be a natural number. Matrices, the transported matrices $\iota(A)$, complex and real matrices are those of the entry on matrices over a ring; products are those of the entry on products and transposes of matrices over a ring, invertibility and $Q^{-1}$ those of the entry on invertible matrices over a field, $T_A$ that of the entry on matrices and linear maps over a field, eigenvalues and eigenspaces those of the entry on eigenvalues and diagonalization over a field, and the characteristic polynomial $\det(A - XI_n)$ and algebraic multiplicities those of the entry on the characteristic polynomial over a field. Jordan blocks $J_p(\lambda)$, Jordan matrices and the positions $s_k$ are those of the entry on Jordan blocks and Jordan matrices over a ring, and Jordan bases and concatenated sequences those of the entry on Jordan chains and Jordan bases over a field. Below, "the Jordan matrix with blocks $J_{p_k}(\lambda_k)$" means the $n \times n$ Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order, for a natural number $r$, a sequence $\lambda_1, \dots, \lambda_r$ and a sequence of natural numbers $p_1, \dots, p_r$ with $p_1 + \cdots + p_r = n$.

1. (Jordan normal form of complex matrices) Let $A \in M_{n \times n}(\mathbb{C})$.
   - (i) There are an invertible $Q \in M_{n \times n}(\mathbb{C})$ and a Jordan matrix $M$ with blocks $J_{p_k}(\lambda_k)$, the $\lambda_k$ being complex numbers, such that $A = QMQ^{-1}$. Here $Q$ can be chosen so that the sequence of its columns in order is the concatenated sequence of some Jordan basis of $T_A$.
   - (ii) Conversely, if $Q$ is invertible, $M$ is a Jordan matrix with blocks $J_{p_k}(\lambda_k)$ and $A = QMQ^{-1}$, then $(\lambda, p, b)$, where $b_{k,j}$ is the $(s_{k-1} + j)$th column of $Q$, is a Jordan basis of $T_A$, and its concatenated sequence is the sequence of the columns of $Q$ in order.
2. (Characteristic polynomial of a Jordan matrix) Let $F$ be a field and $M \in M_{n \times n}(F)$ the Jordan matrix with blocks $J_{p_k}(\lambda_k)$ ($\lambda_k \in F$).
   - (i) $M - XI_n$, as an element of $M_{n \times n}(F[X])$, is the Jordan matrix with blocks $J_{p_k}(\lambda_k - X)$, and
     $$
     \begin{aligned}
     &\det(M - XI_n) \\
     &\quad = (\lambda_1 - X)^{p_1} \\
     &\qquad \cdots (\lambda_r - X)^{p_r},
     \end{aligned}
     $$
     the right side being the product of the sequence whose $k$th term is $(\lambda_k - X)^{p_k}$.
   - (ii) If $\mu \in F$, the algebraic multiplicity of $\mu$ in $M$ is the sum of the sequence of integers whose $k$th term is $p_k$ if $\lambda_k = \mu$ and $0$ if $\lambda_k \ne \mu$; that is, the sum of the sizes of the blocks belonging to $\mu$.
3. (Eigenvalues and the two numbers) Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $A, Q \in M_{n \times n}(F)$ with $Q$ invertible, let $M$ be the Jordan matrix with blocks $J_{p_k}(\lambda_k)$ ($\lambda_k \in F$), and suppose $A = QMQ^{-1}$. For $\mu \in F$ the following hold.
   - (i) $\det(A - XI_n) = \det(M - XI_n)$.
   - (ii) $\mu$ is an eigenvalue of $A$ exactly when $\mu = \lambda_k$ for some $k$.
   - (iii) The algebraic multiplicity of $\mu$ in $A$ is the sum in (2)(ii).
   - (iv) The dimension of the eigenspace of $A$ for $\mu$ is the number of elements of the set of all $k$ with $\lambda_k = \mu$, that is, the number of blocks belonging to $\mu$.
4. (The real case) Let $A \in M_{n \times n}(\mathbb{R})$.
   - (i) $\iota(A)$ can be written in the form of (1)(i); that is, $\iota(A)$ always has a Jordan normal form.
   - (ii) If $Q$ is an invertible real matrix, $M$ is the Jordan matrix with blocks $J_{p_k}(\lambda_k)$ defined by real numbers $\lambda_k$, and $A = QMQ^{-1}$, then $\iota(Q)$ is invertible, $\iota(A) = \iota(Q)\,\iota(M)\,\iota(Q)^{-1}$, and $\iota(M)$ is the Jordan matrix with blocks $J_{p_k}(\iota(\lambda_k))$.
   - (iii) The following three are equivalent. (a) The characteristic polynomial of $A$ splits. (b) There are real matrices $Q$, $M$ satisfying the hypotheses of (ii). (c) Every eigenvalue of $\iota(A)$ is a real complex number. The equivalence of (a) and (b) is item (4) of the entry on the Jordan normal form, whose Jordan matrices are those of the entry on Jordan blocks and Jordan matrices.
:::

## 직관

조르당 기저가 있다는 것을 행렬로 옮기면, 그 기저의 벡터를 열로 늘어놓은 행렬 $Q$로 $A$를 조르당 행렬 $M$과 닮게 할 수 있다는 것이 됩니다((1)). 거꾸로 이런 꼴이 주어지면 $Q$의 열이 조르당 기저입니다.

조르당 행렬은 위삼각행렬이고 대각성분은 블록마다 같은 수이므로, 특성다항식은 블록마다 $(\lambda_k - X)^{p_k}$를 곱한 것입니다((2)). 그래서 한 고윳값 $\mu$에 대해 두 수를 블록에서 읽습니다. 대수적 중복도는 $\mu$에 속하는 블록의 크기를 모두 더한 것이고, 고유공간의 차원은 그 블록의 개수입니다((3)). $\mu$에 속하는 블록이 모두 크기 $1$이면 두 수가 같고, 그 가운데 크기가 $2$ 이상인 블록이 하나라도 있으면 대수적 중복도가 더 큽니다.

실행렬은 실수 위에서 고윳값이 모자랄 수 있지만, 복소수로 옮기면 늘 조르당 표준형을 갖습니다((4)의 (i)). 실수 위의 조르당 표준형이 있는 것은 옮긴 행렬의 고윳값이 모두 실수일 때뿐입니다((4)의 (iii)).

## 증명

:::idea
(1)은 복소 조르당 기저의 존재를 기저 바꿈 공식으로 옮긴 것이다. (2)는 조르당 행렬이 위삼각행렬이라는 것과 대각성분의 곱을 블록마다 묶는 것이고, (3)은 닮은 행렬의 특성다항식이 같다는 것과 조르당 기저에서의 고유공간이다. (4)의 (iii)은 고윳값이 모두 실수이면 특성다항식의 일차식 분해가 실수 계수로 내려온다는 것이다.
:::

:::hint
$\det(M - XI_n)$의 대각성분의 열은 블록 $k$의 자리에서 모두 $\lambda_k - X$이다.
:::

:::hint
(4)의 (iii)에서 (다)이면 $\iota(A)$의 특성다항식의 일차식 분해 $(-1)^n (X - c'_1) \cdots (X - c'_n)$의 $c'_k$가 모두 실수인 복소수이다. 계수 사상이 단사라는 것을 쓴다.
:::

:::proof
**(1).** (i) [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_A \in L(\mathbb{C}^n, \mathbb{C}^n)$이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^n = n \ge 1$이다. [[complex-jordan-basis-exists|복소 조르당 기저의 존재]]의 (1)에 의해 $T_A$의 조르당 기저 $(\lambda, p, b)$가 있고, [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (iii), (i)에 의해 사슬의 개수 $r \ge 1$, $s_r = n$이며 이어 붙인 열 $c$에 대하여 $[T_A]_c$는 블록이 $J_{p_k}(\lambda_k)$인 조르당 행렬 $M$이다. [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $k$번째 열이 $c_k$인 $Q \in M_{n \times n}(\mathbb{C})$가 있고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (8)에 의해 $Q$는 가역이며 $M = [T_A]_c = Q^{-1}AQ$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해
$$
\begin{aligned}
QMQ^{-1} &= (QQ^{-1})A(QQ^{-1}) \\
&= I_n A I_n = A
\end{aligned}
$$
이다.

(ii) 체 위의 가역행렬의 (2)에 의해 $Q$의 열 $\mathcal{C}$는 $\mathbb{C}^n$의 기저이고, 기저에 관한 행렬과 닮음의 (8)과 위와 같은 계산으로 $[T_A]_{\mathcal{C}} = Q^{-1}AQ = Q^{-1}(QMQ^{-1})Q = M$이다. 체 위의 조르당 사슬과 조르당 기저의 (5)의 (ii)가 결론이다.

**(2).** (i) [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 정의에 의해 $M - XI_n$의 $(j, l)$ 성분은 $j = l$이면 $m_{j,j} - X$이고 $j \ne l$이면 상수 다항식 $m_{j,l}$이다. 한편 [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 상수 다항식을 주는 함수 $\kappa : F \to F[X]$는 $1$을 $1$로 보내는 환 준동형이고, $\kappa(M) - XI_n$(여기서 $I_n$은 $F[X]$ 위의 단위행렬)의 $(j, l)$ 성분은 $j = l$이면 $\kappa(m_{j,j}) - X \cdot 1 = m_{j,j} - X$, $j \ne l$이면 $\kappa(m_{j,l}) - X \cdot 0 = m_{j,l}$이다. 따라서 두 행렬은 같다. [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (6)의 (ii)에 의해 $\kappa(M)$은 블록이 $J_{p_k}(\kappa(\lambda_k))$인 조르당 행렬이고, 같은 항목의 (6)의 (i)을 $R = F[X]$, $\gamma = X$에 쓰면 $\kappa(M) - XI_n$은 블록이 $J_{p_k}(\lambda_k - X)$인 조르당 행렬이다. 같은 항목의 (3)의 (i)에 의해 이것은 위삼각행렬이고, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 그 행렬식은 대각성분의 열의 곱이며, 같은 항목의 (3)의 (iv)에 의해 그 곱은 $(\lambda_1 - X)^{p_1} \cdots (\lambda_r - X)^{p_r}$이다.

(ii) 환 위의 조르당 블록과 조르당 행렬의 (3)의 (i)에 의해 $M$은 위삼각행렬이고 $(i, i)$ 성분은 $\delta_i$이다. 체 위의 특성다항식과 대수적 중복도의 (4)에 의해 $\det(M - XI_n) = (-1)^n (X - \delta_1) \cdots (X - \delta_n)$이고, 그 (7)의 (iii)에 의해 $\mu$의 대수적 중복도는 $E = \{i \in \{1, \dots, n\} : \delta_i = \mu\}$의 원소의 개수이다. $\delta_i = \mu$이면 $e_i = 1$, 아니면 $e_i = 0$인 정수의 열 $e$를 잡는다.
- 환 위의 조르당 블록과 조르당 행렬의 (1)의 (iv)를 $K = E$에 쓰면 치역이 $E$인 순증가 $\sigma : \{1, \dots, |E|\} \to \{1, \dots, n\}$이 있고 $\sum_{i=1}^{n} e_i = \sum_{t=1}^{|E|} e_{\sigma(t)}$이다. 이 합의 항은 모두 $1$이므로, $0$ 이상인 정수 $q$에 대하여 모든 항이 $1$인 길이 $q$인 합이 $q$라는 것($q$에 대한 [[mathematical-induction|수학적 귀납법]]과 [[finite-sums-in-a-ring|환의 유한 합]]의 (1), (2))에 의해 $\sum_{i=1}^{n} e_i = |E|$이다.
- 같은 항목의 (1)의 (ii)의 유일성에 의해 $e$는 $b_{k,j} = e_{s_{k-1}+j}$로 정한 열들을 차례로 이어 붙인 열이므로, 그 (1)의 (iii)에 의해 $\sum_{i=1}^{n} e_i = \sum_{k=1}^{r} f_k$이고 $f_k = \sum_{j=1}^{p_k} e_{s_{k-1}+j}$이다. 조르당 행렬의 정의의 $\delta_{s_{k-1}+j} = \lambda_k$에 의해 이 합의 항은 $\lambda_k = \mu$이면 모두 $1$이고 아니면 모두 $0$이므로, 위와 같은 귀납과 환의 유한 합의 (6)의 (iv)에 의해 $f_k$는 $\lambda_k = \mu$일 때 $p_k$, 아닐 때 $0$이다.

두 등식에서 $|E| = \sum_k f_k$이다.

**(3).** $M = Q^{-1}AQ$((1)의 (ii)의 증명과 같은 계산)이므로 체 위의 특성다항식과 대수적 중복도의 (5)에 의해 (i)이 성립한다. (ii) [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (7)에 의해 $A$와 $M$의 고윳값은 같고, 체 위의 특성다항식과 대수적 중복도의 (4)에 의해 $M$의 고윳값은 정확히 대각성분 $\delta_i$이며, 환 위의 조르당 블록과 조르당 행렬의 (1)의 (i)과 조르당 행렬의 정의에 의해 $\delta_i$는 모두 어떤 $\lambda_k$이고 거꾸로 $\lambda_k = \delta_{s_{k-1}+1}$이다. (iii) 같은 항목의 (7)의 (v)에 의해 $A$와 $M$에서 $\mu$의 대수적 중복도는 같고, (2)의 (ii)가 $M$의 것이다. (iv) 체 위의 가역행렬의 (2)에 의해 $Q$의 열 $\mathcal{C}$는 $F^n$의 기저이고, 기저에 관한 행렬과 닮음의 (8)에 의해 $[T_A]_{\mathcal{C}} = Q^{-1}AQ = M$이므로, 체 위의 조르당 사슬과 조르당 기저의 (5)의 (ii)에 의해 $b_{k,j}$를 $Q$의 $(s_{k-1} + j)$번째 열로 둔 $(\lambda, p, b)$는 $T_A$의 조르당 기저이다. 이 조르당 기저에 [[kernel-of-shift-in-jordan-basis|조르당 기저와 고유공간]]의 (3)을 쓰면 $\operatorname{Ker}(T_A - \mu i_{F^n})$의 차원은 $\{k : \lambda_k = \mu\}$의 원소의 개수이고, 고윳값과 대각화의 (2)에 의해 이 핵이 $\mu$에 대한 $A$의 고유공간이다.

**(4).** (i) $\iota(A) \in M_{n \times n}(\mathbb{C})$이므로 (1)의 (i)이다.

(ii) 체 위의 가역행렬의 (6)에 의해 $\iota(Q)$는 가역이고 $\iota(Q)^{-1} = \iota(Q^{-1})$이다. 환 위의 행렬의 곱과 전치의 (6)에 의해 $\iota(A) = \iota(QMQ^{-1}) = \iota(Q)\iota(M)\iota(Q^{-1})$이다. 환 위의 행렬의 (8)의 (i)에 의해 $\iota$는 $1$을 $1$로 보내는 환 준동형이므로, 환 위의 조르당 블록과 조르당 행렬의 (6)의 (ii)에 의해 $\iota(M)$은 블록이 $J_{p_k}(\iota(\lambda_k))$인 조르당 행렬이다.

(iii) 환 위의 조르당 블록과 조르당 행렬의 (7)에 의해 실수의 열로 정한 이 항목의 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 조르당 행렬과 같고, 환 위의 행렬의 (7)과 체 위의 가역행렬의 (7)에 의해 실행렬과 그 가역은 [[jordan-normal-form|조르당 표준형]]의 (4)가 쓰는 것과 같다. 따라서 (가)와 (나)가 같다는 것은 그 (4)이다.

(나)이면 (다): (ii)에 의해 $\iota(A) = \iota(Q)\iota(M)\iota(Q)^{-1}$이고 $\iota(M)$은 블록이 $J_{p_k}(\iota(\lambda_k))$인 조르당 행렬이다. (3)의 (ii)를 $F = \mathbb{C}$에 쓰면 $\iota(A)$의 고윳값은 정확히 $\iota(\lambda_k)$들이고, [[complex-field]]의 (2)의 (ii)에 의해 그 허수부는 $0$이다.

(다)이면 (가): [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (1)에 의해 $\det(\iota(A) - XI_n) = (-1)^n (X - c'_1) \cdots (X - c'_n)$인 복소수의 열 $c'$이 있고, 그 (2)에 의해 각 $c'_k$는 $\iota(A)$의 고윳값이므로 (다)에 의해 허수부가 $0$이다. complex-field 의 (2)의 (iii)에 의해 $c'_k = \iota(c_k)$, $c_k = \operatorname{Re} c'_k$이다. $g = (-1)^n (X - c_1) \cdots (X - c_n) \in \mathbb{R}[X]$라 하자. [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $f$를 $f^{\iota}$로 보내는 함수($\iota$의 계수 사상)는 $1$을 $1$로 보내는 환 준동형이며 상수 $c$를 $\iota(c)$로, $X$를 $X$로 보낸다. 그래서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (9)에 의해 $g^{\iota} = (-1)^n (X - c'_1) \cdots (X - c'_n) = \det(\iota(A) - XI_n)$이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (1)에 의해 이것은 $(\det(A - XI_n))^{\iota}$이고, 대입 준동형의 (3)의 (ii)에 의해 계수 사상은 단사이므로 $\det(A - XI_n) = g$이다.

이제 복소 행렬과 복소 선형사상의 고윳값의 (3)에 의해 $\iota(A)$의 고윳값을 모두 한 번씩 늘어놓은 서로 다른 열 $\mu'_1, \dots, \mu'_s$가 있고, 대수적 중복도 $m_j$에 대하여 $m_1 + \cdots + m_s = n$이다. (다)와 complex-field 의 (2)의 (iii)에 의해 $\mu'_j = \iota(\nu_j)$인 실수 $\nu_j$가 있고, $\iota$가 단사이므로 $\nu_1, \dots, \nu_s$는 서로 다르다. 실행렬을 옮긴 복소 행렬의 고윳값의 (3)에 의해 $\nu_j$는 $A$의 고윳값이다. 체 위의 특성다항식과 대수적 중복도의 (7)의 (iii)을 $F = \mathbb{R}$과 $g$에 쓰면 $A$에서 $\nu_j$의 대수적 중복도는 $\{k : c_k = \nu_j\}$의 원소의 개수이고, $F = \mathbb{C}$와 $\det(\iota(A) - XI_n)$에 쓰면 $m_j$는 $\{k : c'_k = \mu'_j\}$의 원소의 개수이다. $\iota$가 단사이므로 $c'_k = \mu'_j$인 것은 정확히 $c_k = \nu_j$일 때이고, 두 집합은 같다. 따라서 $A$에서 $\nu_j$의 대수적 중복도는 $m_j$이고 그 합은 $n$이다. 같은 항목의 (8)과 고윳값과 대각화의 (9)에 의해 이것들은 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 대수적 중복도와 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 고윳값이므로, 완전히 인수분해되는 특성다항식의 (3)에 의해 $A$의 특성다항식은 완전히 인수분해된다. $\blacksquare$
:::

## 예시와 반례

:::example[블록이 J₃(0), J₁(1 − i) 인 조르당 행렬의 두 중복도]
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 읽습니다. $M$이 블록이 $J_3(0)$, $J_1(1 - i)$인 $4 \times 4$ 복소 조르당 행렬이면 (2)의 (i)에 의해
$$
\begin{aligned}
&\det(M - XI_4) \\
&\quad = (0 - X)^3 (1 - i - X)
\end{aligned}
$$
이고, (2)의 (ii)에 의해 $0$의 대수적 중복도는 $3$, $1 - i$의 것은 $1$입니다. $A = M$, $Q = I_4$로 (3)의 (iv)를 쓰면 두 고유공간의 차원은 모두 $1$입니다(각각 블록이 하나). $0$에서는 두 수가 $3$과 $1$로 다릅니다.
:::

:::counterexample[특성다항식이 같아도 닮지 않은 두 조르당 행렬의 예]
$J_2(i)$와 $\operatorname{diag}(i, i)$는 (2)의 (i)에 의해 특성다항식이 모두 $(i - X)^2$입니다. $J_2(i) = Q \operatorname{diag}(i, i) Q^{-1}$인 가역 $Q$가 있다면, (3)의 (iv)를 $A = J_2(i)$에 두 가지로 쓸 수 있습니다. $A = I_2 J_2(i) I_2^{-1}$로 보면 $i$에 대한 고유공간의 차원은 블록의 개수 $1$이고, $A = Q\operatorname{diag}(i, i)Q^{-1}$로 보면 블록이 $J_1(i)$ 둘이므로 $2$입니다. 두 값이 다르므로 그런 $Q$는 없습니다.
:::

## 확인 질문

:::check[1 × 1 복소 행렬 (a) 의 조르당 표준형은 무엇인가?]
[[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (4)의 (ii)에 의해 $(a)$는 블록이 $J_1(a)$인 조르당 행렬이므로 $Q = I_1$, $M = (a)$로 $(a) = QMQ^{-1}$입니다. 특성다항식은 $a - X$이고 $a$의 두 중복도는 모두 $1$입니다.
:::

:::check[실행렬 A 에 대하여 ι(A) 가 J₂(i) 와 닮을 수 있는가?]
없습니다. $\iota(A) = QJ_2(i)Q^{-1}$이면 (3)의 (ii)에 의해 $\iota(A)$의 고윳값은 $i$뿐입니다. 그런데 [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (4)에 의해 고윳값 $i$의 켤레 $-i$도 $\iota(A)$의 고윳값이고, $-i \ne i$이므로 어긋납니다.
:::

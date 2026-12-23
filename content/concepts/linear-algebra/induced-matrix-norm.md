---
title: 유도 행렬 노름
title_en: Induced Matrix Norms
aliases: [유도 행렬 노름, 유도 노름, 행렬 노름, 스펙트럼 노름, 최대 행 합, 최대 열 합, induced matrix norm, operator norm of a matrix, subordinate norm, spectral norm, maximum row sum, maximum column sum]
kind: definition
field: linear-algebra
msc: ["15A60", "65F35"]
level: undergrad
summary: 벡터의 노름 N 을 정하면 n × n 행렬마다 벡터를 가장 크게 늘이는 배율이 정해지고, 이것을 N 이 유도하는 행렬 노름이라 한다. 유도 노름은 행렬의 곱에 대하여 부분곱셈적이고 고윳값의 절댓값보다 작지 않다. 최댓값 노름이 유도하는 것은 최대 행 합, 절댓값의 합 노름이 유도하는 것은 최대 열 합이고, 유클리드 노름이 유도하는 것은 가장 큰 특잇값이다. 가역행렬로 좌표를 바꾼 노름, 서로 다른 노름의 비교, 복소 행렬로 옮긴 노름과의 관계도 다룬다.
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, square-root-exists, absolute-value, maximum-of-finite-set, finite-sums-in-a-ring, upper-bound-and-supremum, matrix, transpose, operator-norm, diagonalizable, self-adjoint-map, standard-inner-product, norm-in-inner-product-space, largest-singular-value, bound-for-matrix-times-vector, complex-field, modulus-of-complex-number, complex-conjugate, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, invertible-matrix-over-a-field, eigenvalue-over-a-field, eigenvalue-and-eigenvector, normed-space, bounded-linear-operator, space-of-bounded-operators, norms-on-finite-dimensional-spaces, invertible-operators-and-neumann-series, lp-space-on-a-set, absolutely-summable-scalar-function, extreme-value-theorem-for-compact-spaces, limit-of-sequence, limit-of-matrix-sequence]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Matrix norms, notes/mainmatter/matrices.typ:318–377 (유도 노름, p-노름, 부분곱셈적); Diagonalization and spectral theorem, matrices.typ:530–555 (스펙트럼 반지름과 유클리드 노름); Conditioning, linear_equations/linear_conditioning.typ:108–158; Exercises, linear_equations/linear_exercises.typ:108–113, 162–207"
    checked: original
    note: "유도 노름을 정의역과 공역의 노름이 다를 수 있는 꼴로 정의한다. (1)의 (iii)과 부분곱셈적 부등식은 연습문제이고(339–341 줄, 375–377 줄), (2)의 첫 문장은 531–555 줄의 명제, (3)의 대각행렬과 (1)의 (v)는 linear_exercises.typ 의 162–170 줄의 연습문제이다. 352–362 줄은 프로베니우스 노름이 벡터의 노름이 유도한 것이 아니라고 적으며, 반례 '유도 노름이 아닌 행렬의 노름'이 그 까닭을 보인다. 연습문제 108–113 줄은 노름 ‖T⁻¹x‖₂ 가 ‖T⁻¹AT‖₂ 를 유도한다는 것이고, (5)에서 S = T⁻¹ 이고 N 이 유클리드 노름인 경우이다. 172–207 줄은 대칭행렬의 유클리드 유도 노름을 이차형식의 값으로 적는 것이다. (7)은 linear_conditioning.typ 108–158 줄의 보조정리이다."
  - ref: dionne-numerical-analysis
    loc: "Norm and Convergence of Matrices, solve_equ_B.tex:37–201, 308–320; Error estimates, solve_equ_C.tex:625–697; Exercises, solve_equ_B.tex:2027–2208"
    checked: original
    note: "유도 노름을 단위벡터에서의 상한으로 정의하고(109–118 줄), 상한이 최댓값이라는 것(131–134 줄), 부분곱셈적이라는 것(135–136 줄), 최대 행 합의 식과 그 증명(140–192 줄), 유클리드 노름이 AᵀA 의 가장 큰 고윳값의 제곱근을 유도한다는 것(194–201 줄)을 다룬다. 최대 열 합은 연습문제 2064–2120 줄, (1)의 (i)처럼 유도 노름이 부등식의 가장 작은 상수라는 것은 2179–2208 줄이다. 85–107 줄은 노름의 비교로 (6)에 쓰는 사실이고, 308–320 줄은 가역행렬을 먼저 곱해 잰 노름으로 (5)와 같은 구성이다. (7)은 solve_equ_C.tex:625–665 의 명제이고, 667–697 줄의 따름정리는 역의 노름의 아래쪽 어림도 준다. (1)의 (iii)–(iv), (6)의 증명은 이 사이트의 유계 작용소의 항목을 인용하는 꼴로 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$($\mathbb{R}$이거나 $\mathbb{C}$), 노름의 조건, 단위벡터는 [[normed-space|노름공간]]의 것이다. $n$이 자연수이고 $A$, $B$가 $\mathbb{K}$ 위의 $n \times n$ [[matrix-over-a-ring|행렬]]이라 하자. $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, $A^k$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이고, $\mathbb{K} = \mathbb{R}$이면 모두 실행렬의 것과 같다. $\{1, \dots, n\}$ 위의 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]은 집합으로서 $\mathbb{K}^n$이고, 그 노름 $\lVert \cdot \rVert_{\ell^1}$, $\lVert \cdot \rVert_{\ell^2}$, $\lVert \cdot \rVert_{\ell^\infty}$를 $\mathbb{K}^n$의 노름으로 쓴다. $\mathbb{R}^n$에서 $\lVert \cdot \rVert_{\ell^2}$는 [[standard-inner-product|표준내적]]의 노름 $\lVert \cdot \rVert$이다.

**유도 행렬 노름.** $N : \mathbb{K}^n \to \mathbb{R}$가 $\mathbb{K}^n$ 위의 노름이라 하자. $(\mathbb{K}^n, N)$에서 자기 자신으로의 선형사상 $T_A$는 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 유계 작용소이다. 그 [[bounded-linear-operator|작용소 노름]]
$$
\begin{aligned}
\lVert A \rVert_N &= \lVert T_A \rVert_{\mathrm{op}} \\
&= \sup\{N(Ax) : N(x) \le 1\}
\end{aligned}
$$
을 $N$이 **유도하는 행렬 노름**(induced matrix norm)이라 한다. $N$이 $\lVert \cdot \rVert_{\ell^p}$이면 $\lVert A \rVert_{\ell^p}$로 쓴다. 또 $A$의 **최대 행 합** $\lVert A \rVert_{\mathrm{row}}$를 $n$개의 수 $\sum_{k=1}^{n} |a_{j,k}|$ ($j \in \{1, \dots, n\}$) 가운데 가장 큰 수로, **최대 열 합** $\lVert A \rVert_{\mathrm{col}}$을 $n$개의 수 $\sum_{j=1}^{n} |a_{j,k}|$ ($k \in \{1, \dots, n\}$) 가운데 가장 큰 수로 정한다.

다음이 성립한다. $N$은 $\mathbb{K}^n$ 위의 노름이다.

1. (기본 성질)
   - (i) 모든 $x \in \mathbb{K}^n$에서 $N(Ax) \le \lVert A \rVert_N N(x)$이다. 실수 $c \ge 0$이 모든 $x$에서 $N(Ax) \le cN(x)$를 만족하면 $\lVert A \rVert_N \le c$이다.
   - (ii) $N(u) = 1$이고 $N(Au) = \lVert A \rVert_N$인 $u \in \mathbb{K}^n$이 있다. 곧 $\lVert A \rVert_N$은 단위벡터 $u$에서의 $N(Au)$의 최댓값이다.
   - (iii) $\lVert \cdot \rVert_N$은 $\mathbb{K}$ 위의 벡터공간 $M_{n \times n}(\mathbb{K})$ 위의 노름이다.
   - (iv) (부분곱셈적) $\lVert AB \rVert_N \le \lVert A \rVert_N \lVert B \rVert_N$이고 $\lVert I_n \rVert_N = 1$이다. $0$ 이상인 모든 정수 $k$에서 $\lVert A^k \rVert_N \le \lVert A \rVert_N^k$이다. $A$가 가역이면 $1 \le \lVert A \rVert_N \lVert A^{-1} \rVert_N$이다.
   - (v) (고윳값) $\lambda \in \mathbb{K}$가 $A$의 [[eigenvalue-over-a-field|고윳값]]이면 $|\lambda| \le \lVert A \rVert_N$이다.
2. (유클리드 노름) $\mathbb{K} = \mathbb{R}$이라 하자. $\lVert A \rVert_{\ell^2}$는 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 $\gamma_A$이고, 다변수 해석학 강의의 [[operator-norm|선형사상의 연산자 노름]] $\lVert T_A \rVert_{\mathrm{op}}$과도 같은 수이다. 이 수를 $A$의 **스펙트럼 노름**(spectral norm)이라 한다. $A$가 [[self-adjoint-map|대칭행렬]]이면 $\gamma_A$는 $A$의 고윳값의 절댓값 가운데 가장 큰 수이다.
3. (행 합과 열 합) $\lVert A \rVert_{\ell^\infty} = \lVert A \rVert_{\mathrm{row}}$이고 $\lVert A \rVert_{\ell^1} = \lVert A \rVert_{\mathrm{col}} = \lVert A^T \rVert_{\mathrm{row}}$이다. $A = \operatorname{diag}(d_1, \dots, d_n)$이면 $\lVert A \rVert_{\ell^1}$과 $\lVert A \rVert_{\ell^\infty}$는 둘 다 $\{|d_1|, \dots, |d_n|\}$의 최댓값이다.
4. (유클리드 노름의 어림) $\mathbb{K} = \mathbb{R}$이면 다음이 성립한다. $A$가 대칭이면 $\gamma_A \le \lVert A \rVert_{\mathrm{row}}$이다.
   $$
   \begin{aligned}
   \gamma_A^2 &\le \lVert A \rVert_{\mathrm{row}} \lVert A \rVert_{\mathrm{col}}, \\
   \gamma_A &\le \sqrt{n}\, \lVert A \rVert_{\mathrm{row}}, \\
   \lVert A \rVert_{\mathrm{row}} &\le \sqrt{n}\, \gamma_A
   \end{aligned}
   $$
5. (좌표를 바꾼 노름) $S$가 $\mathbb{K}$ 위의 가역인 $n \times n$ 행렬이면, $N_S(x) = N(Sx)$로 정한 함수 $N_S$는 $\mathbb{K}^n$ 위의 노름이고 $\lVert A \rVert_{N_S} = \lVert SAS^{-1} \rVert_N$이다.
6. (노름의 비교와 수렴)
   - (i) $N'$도 $\mathbb{K}^n$ 위의 노름이면, 실수 $K > 0$이 있어 $\mathbb{K}$ 위의 모든 $n \times n$ 행렬 $A$에서 $\lVert A \rVert_{N'} \le K \lVert A \rVert_N$이고 $\lVert A \rVert_N \le K \lVert A \rVert_{N'}$이다.
   - (ii) 자연수 $m$마다 $\mathbb{K}$ 위의 $n \times n$ 행렬 $A_m$이 정해져 있으면, 수열 $(\lVert A_m - A \rVert_N)$이 $0$으로 수렴하는 것은 정확히 모든 $j$, $k$에서 $m$번째 항이 $|(A_m)_{j,k} - a_{j,k}|$인 수열이 $0$으로 수렴할 때이다. $\mathbb{K} = \mathbb{R}$이면 이것은 $(A_m)$이 [[limit-of-matrix-sequence|행렬열의 극한]]의 뜻으로 $A$로 수렴한다는 것이다.
7. ($I_n$에 가까운 행렬) $\lVert A \rVert_N < 1$이면 $I_n - A$는 가역이고 $\lVert (I_n - A)^{-1} \rVert_N \le 1/(1 - \lVert A \rVert_N)$이다.
8. (복소수로 옮기기) $A$가 실행렬이고 $\iota : \mathbb{R} \to \mathbb{C}$가 [[complex-field|복소수체]]의 함수이면 $\lVert \iota(A) \rVert_{\mathrm{row}} = \lVert A \rVert_{\mathrm{row}}$이고 $\lVert \iota(A) \rVert_{\mathrm{col}} = \lVert A \rVert_{\mathrm{col}}$이다. $N$이 $\mathbb{C}^n$ 위의 노름이면 $N_\iota(x) = N(\iota(x))$로 정한 함수 $N_\iota$는 $\mathbb{R}^n$ 위의 노름이고 $\lVert A \rVert_{N_\iota} \le \lVert \iota(A) \rVert_N$이다.
:::

:::english
The convention on scalars $\mathbb{K}$ (either $\mathbb{R}$ or $\mathbb{C}$), the norm axioms and unit vectors are as in the entry on normed spaces. Let $n$ be a natural number and let $A$, $B$ be $n \times n$ matrices over $\mathbb{K}$. The map $T_A$ is as in the entry on matrices and linear maps over a field, $A^k$ is as in the entry on substituting linear maps into polynomials over a field, invertibility is as in the entry on invertible matrices over a field, and for $\mathbb{K} = \mathbb{R}$ all of these agree with the notions for real matrices. The $\ell^p$ spaces on the set $\{1, \dots, n\}$ are, as sets, $\mathbb{K}^n$, and we use their norms $\lVert \cdot \rVert_{\ell^1}$, $\lVert \cdot \rVert_{\ell^2}$, $\lVert \cdot \rVert_{\ell^\infty}$ as norms on $\mathbb{K}^n$. On $\mathbb{R}^n$ the norm $\lVert \cdot \rVert_{\ell^2}$ is the norm $\lVert \cdot \rVert$ of the standard inner product.

**Induced matrix norm.** Let $N : \mathbb{K}^n \to \mathbb{R}$ be a norm on $\mathbb{K}^n$. The linear map $T_A$ from $(\mathbb{K}^n, N)$ to itself is a bounded operator by (4) of the entry on norms on finite-dimensional spaces. Its operator norm
$$
\begin{aligned}
\lVert A \rVert_N &= \lVert T_A \rVert_{\mathrm{op}} \\
&= \sup\{N(Ax) : N(x) \le 1\}
\end{aligned}
$$
is called the **matrix norm induced by** $N$. If $N$ is $\lVert \cdot \rVert_{\ell^p}$, we write $\lVert A \rVert_{\ell^p}$. We also define the **maximum row sum** $\lVert A \rVert_{\mathrm{row}}$ to be the largest of the $n$ numbers $\sum_{k=1}^{n} |a_{j,k}|$ ($j \in \{1, \dots, n\}$), and the **maximum column sum** $\lVert A \rVert_{\mathrm{col}}$ to be the largest of the $n$ numbers $\sum_{j=1}^{n} |a_{j,k}|$ ($k \in \{1, \dots, n\}$).

The following hold. Here $N$ is a norm on $\mathbb{K}^n$.

1. (Basic properties)
   - (i) $N(Ax) \le \lVert A \rVert_N N(x)$ for every $x \in \mathbb{K}^n$. If a real number $c \ge 0$ satisfies $N(Ax) \le cN(x)$ for every $x$, then $\lVert A \rVert_N \le c$.
   - (ii) There is $u \in \mathbb{K}^n$ with $N(u) = 1$ and $N(Au) = \lVert A \rVert_N$. That is, $\lVert A \rVert_N$ is the maximum of $N(Au)$ over unit vectors $u$.
   - (iii) $\lVert \cdot \rVert_N$ is a norm on the vector space $M_{n \times n}(\mathbb{K})$ over $\mathbb{K}$.
   - (iv) (Submultiplicativity) $\lVert AB \rVert_N \le \lVert A \rVert_N \lVert B \rVert_N$ and $\lVert I_n \rVert_N = 1$. For every integer $k \ge 0$ we have $\lVert A^k \rVert_N \le \lVert A \rVert_N^k$. If $A$ is invertible, then $1 \le \lVert A \rVert_N \lVert A^{-1} \rVert_N$.
   - (v) (Eigenvalues) If $\lambda \in \mathbb{K}$ is an eigenvalue of $A$, then $|\lambda| \le \lVert A \rVert_N$.
2. (Euclidean norm) Let $\mathbb{K} = \mathbb{R}$. Then $\lVert A \rVert_{\ell^2}$ is the number $\gamma_A$ of the entry on the largest singular value, and it is also the same number as the operator norm $\lVert T_A \rVert_{\mathrm{op}}$ of the course on multivariable analysis. This number is called the **spectral norm** of $A$. If $A$ is symmetric, then $\gamma_A$ is the largest absolute value of an eigenvalue of $A$.
3. (Row sums and column sums) $\lVert A \rVert_{\ell^\infty} = \lVert A \rVert_{\mathrm{row}}$ and $\lVert A \rVert_{\ell^1} = \lVert A \rVert_{\mathrm{col}} = \lVert A^T \rVert_{\mathrm{row}}$. If $A = \operatorname{diag}(d_1, \dots, d_n)$, then $\lVert A \rVert_{\ell^1}$ and $\lVert A \rVert_{\ell^\infty}$ are both the maximum of $\{|d_1|, \dots, |d_n|\}$.
4. (Estimates for the Euclidean norm) If $\mathbb{K} = \mathbb{R}$, then the following hold. If $A$ is symmetric, then $\gamma_A \le \lVert A \rVert_{\mathrm{row}}$.
   $$
   \begin{aligned}
   \gamma_A^2 &\le \lVert A \rVert_{\mathrm{row}} \lVert A \rVert_{\mathrm{col}}, \\
   \gamma_A &\le \sqrt{n}\, \lVert A \rVert_{\mathrm{row}}, \\
   \lVert A \rVert_{\mathrm{row}} &\le \sqrt{n}\, \gamma_A
   \end{aligned}
   $$
5. (Norms after a change of coordinates) If $S$ is an invertible $n \times n$ matrix over $\mathbb{K}$, then the function $N_S$ given by $N_S(x) = N(Sx)$ is a norm on $\mathbb{K}^n$, and $\lVert A \rVert_{N_S} = \lVert SAS^{-1} \rVert_N$.
6. (Comparison of norms and convergence)
   - (i) If $N'$ is also a norm on $\mathbb{K}^n$, then there is a real number $K > 0$ such that $\lVert A \rVert_{N'} \le K \lVert A \rVert_N$ and $\lVert A \rVert_N \le K \lVert A \rVert_{N'}$ for every $n \times n$ matrix $A$ over $\mathbb{K}$.
   - (ii) If an $n \times n$ matrix $A_m$ over $\mathbb{K}$ is given for each natural number $m$, then the sequence $(\lVert A_m - A \rVert_N)$ converges to $0$ exactly when for all $j$, $k$ the sequence whose $m$-th term is $|(A_m)_{j,k} - a_{j,k}|$ converges to $0$. If $\mathbb{K} = \mathbb{R}$, this says that $(A_m)$ converges to $A$ in the sense of the entry on limits of sequences of matrices.
7. (Matrices close to $I_n$) If $\lVert A \rVert_N < 1$, then $I_n - A$ is invertible and $\lVert (I_n - A)^{-1} \rVert_N \le 1/(1 - \lVert A \rVert_N)$.
8. (Passing to complex numbers) If $A$ is a real matrix and $\iota : \mathbb{R} \to \mathbb{C}$ is the function of the entry on the field of complex numbers, then $\lVert \iota(A) \rVert_{\mathrm{row}} = \lVert A \rVert_{\mathrm{row}}$ and $\lVert \iota(A) \rVert_{\mathrm{col}} = \lVert A \rVert_{\mathrm{col}}$. If $N$ is a norm on $\mathbb{C}^n$, then the function $N_\iota$ given by $N_\iota(x) = N(\iota(x))$ is a norm on $\mathbb{R}^n$, and $\lVert A \rVert_{N_\iota} \le \lVert \iota(A) \rVert_N$.
:::

## 직관

행렬의 크기를 재는 자연스러운 방법은 "벡터를 가장 많이 늘이는 배율"을 보는 것입니다. 벡터의 길이를 무엇으로 재느냐에 따라 배율도 달라지므로, 벡터의 노름 $N$ 하나마다 행렬의 노름이 하나씩 나옵니다. 이렇게 얻은 노름은 두 행렬을 차례로 곱할 때 배율이 많아야 곱해진다는 성질, 곧 부분곱셈적이라는 성질을 저절로 갖습니다. 수치해석에서 오차가 셈을 거치며 얼마나 커지는지 어림할 때 쓰는 것이 이 성질입니다.

스펙트럼 노름은 $A \ne O$이면 가장 큰 특잇값이고 기하학적으로 자연스럽지만 구하려면 고윳값이 필요합니다. 그에 비해 최대 행 합과 최대 열 합은 성분만 더하면 됩니다. 성분이 최댓값 $1$을 넘지 않는 벡터를 넣어 $j$번째 값을 가장 크게 하려면 부호를 $j$번째 행에 맞추면 되고, 그때의 값이 행 합입니다. 성분의 절댓값의 합이 $1$인 벡터라면 전부를 한 좌표에 몰아주는 것이 가장 좋고, 그때의 값이 열 합입니다.

(5)는 좌표를 바꾸면 노름도 바꿀 수 있다는 말입니다. 어떤 행렬은 보통의 노름으로는 크지만 좌표를 잘 고르면 작아집니다. 그래도 (1)의 (v) 때문에 고윳값의 절댓값보다 작아질 수는 없습니다.

## 증명

:::idea
(1)과 (7)은 작용소 노름의 일반 성질을 $T_A$에 쓴 것이고, 최댓값을 이루는 벡터는 단위벡터 전체의 집합이 콤팩트라는 데서 나온다. (3)은 위에서 누르고 등호를 이루는 벡터를 찾는다. (4)의 첫 부등식은 $\gamma_A^2$이 $A^T A$의 고윳값이라는 것과 (1)의 (v), (iv)이다.
:::

:::hint
$\lVert A \rVert_{\mathrm{row}}$를 이루는 행 $j$에서 $x_k = \overline{a_{j,k}}/|a_{j,k}|$로 두어 보세요. $a_{j,k} = 0$이면 $x_k = 1$로 둡니다.
:::

:::proof
$T_{A+B} = T_A + T_B$, $T_{\alpha A} = \alpha T_A$이고 $T_A = o$인 것은 정확히 $A = O$일 때이며($T_A = T_B$인 것은 정확히 $A = B$일 때이므로), $T_{AB} = T_A \circ T_B$이고 $T_{I_n}$은 항등함수이다(체 위의 행렬과 선형사상의 (3), (5)). $n \ge 1$이므로 $\mathbb{K}^n$은 영공간이 아니다.

**(1).** (i)은 유계 작용소와 작용소 노름의 (2)의 (i), (ii)이다. (ii) $E = \{u \in \mathbb{K}^n : N(u) = 1\}$은 유계이고, $N$이 연속이므로(노름공간의 (3)의 (iii)) 닫힌집합이며, 노름공간의 (1)의 (iv)에 의해 공집합이 아니다. 유한차원 공간의 노름의 (5)에 의해 $E$는 콤팩트이다. $T_A$와 $N$이 연속이므로 $u$에서의 값이 $N(Au)$인 함수는 $E$ 위에서 연속이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 어떤 $u \in E$에서 최댓값을 갖는다. 유계 작용소와 작용소 노름의 (3)에 의해 그 값은 $\lVert A \rVert_N$이다. (iii)은 [[space-of-bounded-operators|유계 작용소의 공간]]의 (1)과 첫 단락에서 나온다. (iv)의 첫 부등식은 그 항목의 (2)의 (i)이고, $\lVert I_n \rVert_N = 1$은 유계 작용소와 작용소 노름의 (4)이다. $A^0 = I_n$, $A^{k+1} = A^k A$이므로 셋째 주장은 $k$에 대한 귀납으로 나온다. $A$가 가역이면 $1 = \lVert AA^{-1} \rVert_N \le \lVert A \rVert_N \lVert A^{-1} \rVert_N$이다. (v) $Ax = \lambda x$이고 $x \ne 0$이면 $|\lambda| N(x) = N(Ax) \le \lVert A \rVert_N N(x)$이고 $N(x) > 0$이므로 나누면 된다.

**(2).** 집합 위의 ℓᵖ 공간의 (6)에 의해 $\lVert \cdot \rVert_{\ell^2}$는 표준내적의 노름이다. 가장 큰 특잇값과 행렬의 크기의 (3)에 의해 $\gamma_A$는 모든 $x$에서 $\lVert Ax \rVert \le c\lVert x \rVert$인 $0$ 이상인 수 $c$ 가운데 가장 작은 것이고, (1)의 (i)에 의해 $\lVert A \rVert_{\ell^2}$도 그렇다. 선형사상의 연산자 노름과의 일치는 유계 작용소와 작용소 노름의 (8)이다. 대칭행렬에 관한 것은 가장 큰 특잇값과 행렬의 크기의 (8)의 (ii)이다.

**(3).** $r = \lVert A \rVert_{\mathrm{row}}$라 하자. 모든 $x$와 $j$에서 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
|(Ax)_j| &\le \sum_{k=1}^{n} |a_{j,k}|\,|x_k| \\
&\le r \lVert x \rVert_{\ell^\infty}
\end{aligned}
$$
이므로 $\lVert A \rVert_{\ell^\infty} \le r$이다. 거꾸로 $r = \sum_{k=1}^{n} |a_{j,k}|$인 가장 작은 $j$를 잡고, $a_{j,k} \ne 0$이면 $x_k = \overline{a_{j,k}}/|a_{j,k}|$, $a_{j,k} = 0$이면 $x_k = 1$로 두자. 모든 $k$에서 $|x_k| = 1$이므로 $\lVert x \rVert_{\ell^\infty} = 1$이고, $a_{j,k}\overline{a_{j,k}} = |a_{j,k}|^2$이므로 $(Ax)_j = \sum_{k=1}^{n} |a_{j,k}| = r$이다. 따라서 $r \le \lVert Ax \rVert_{\ell^\infty} \le \lVert A \rVert_{\ell^\infty}$이다.

$\mathbf{a}_k$를 $A$의 $k$번째 열이라 하면 $\lVert \mathbf{a}_k \rVert_{\ell^1} = \sum_{j=1}^{n} |a_{j,k}|$이다. $Ax = \sum_{k=1}^{n} x_k \mathbf{a}_k$이므로 노름공간의 (1)의 (iii)에 의해
$$
\begin{aligned}
\lVert Ax \rVert_{\ell^1} &\le \sum_{k=1}^{n} |x_k| \lVert \mathbf{a}_k \rVert_{\ell^1} \\
&\le \lVert A \rVert_{\mathrm{col}} \lVert x \rVert_{\ell^1}
\end{aligned}
$$
이다. 또 $\lVert e_k \rVert_{\ell^1} = 1$이고 $Ae_k = \mathbf{a}_k$이므로 모든 $k$에서 $\lVert \mathbf{a}_k \rVert_{\ell^1} \le \lVert A \rVert_{\ell^1}$이다. 따라서 $\lVert A \rVert_{\ell^1} = \lVert A \rVert_{\mathrm{col}}$이다. $A^T$의 행은 $A$의 열이므로 $\lVert A \rVert_{\mathrm{col}} = \lVert A^T \rVert_{\mathrm{row}}$이다. 대각행렬에서는 $k$번째 행의 합과 $k$번째 열의 합이 모두 $|d_k|$이다.

**(4).** 가장 큰 특잇값과 행렬의 크기의 (1)에 의해 $\gamma_A^2$은 $A^T A$의 고윳값이다. (1)의 (v), (iv)와 (3)에 의해 $\gamma_A^2 \le \lVert A^T \rVert_{\mathrm{row}} \lVert A \rVert_{\mathrm{row}} = \lVert A \rVert_{\mathrm{col}} \lVert A \rVert_{\mathrm{row}}$이다. $A$가 대칭이면 두 수가 같으므로 $\gamma_A \le \lVert A \rVert_{\mathrm{row}}$이다. 또 $\lVert x \rVert^2 = \sum_{k=1}^{n} x_k^2 \le n \lVert x \rVert_{\ell^\infty}^2$이고, 집합 위의 ℓᵖ 공간의 (5)에 의해 $\lVert x \rVert_{\ell^\infty} \le \lVert x \rVert$이다. 따라서
$$
\begin{aligned}
\lVert Ax \rVert &\le \sqrt{n}\, \lVert Ax \rVert_{\ell^\infty} \\
&\le \sqrt{n}\, \lVert A \rVert_{\mathrm{row}} \lVert x \rVert, \\
\lVert Ax \rVert_{\ell^\infty} &\le \gamma_A \lVert x \rVert \\
&\le \sqrt{n}\, \gamma_A \lVert x \rVert_{\ell^\infty}
\end{aligned}
$$
이고, (1)의 (i)의 둘째 문장에서 나머지 두 부등식이 나온다.

**(5).** $x$에서의 값이 $Sx$인 사상은 선형이고, $Sx = 0$이면 $x = S^{-1}(Sx) = 0$이므로 노름의 조건이 $N$에서 $N_S$로 옮겨진다. $c \ge 0$이라 하자. 모든 $x$에서 $N(SAx) \le cN(Sx)$인 것은, $y = Sx$로 두면 모든 $y$에서 $N(SAS^{-1}y) \le cN(y)$인 것과 같다. 두 유도 노름은 (1)의 (i)에 의해 이런 $c$ 가운데 가장 작은 것이므로 같다.

**(6).** (i) 유한차원 공간의 노름의 (2)에 의해 양수 $c$, $c'$이 있어 모든 $x$에서 $N'(x) \le cN(x)$이고 $N(x) \le c'N'(x)$이다. 그러면
$$
\begin{aligned}
N'(Ax) &\le cN(Ax) \le c\lVert A \rVert_N N(x) \\
&\le cc' \lVert A \rVert_N N'(x)
\end{aligned}
$$
이므로 $\lVert A \rVert_{N'} \le cc'\lVert A \rVert_N$이고, $N$과 $N'$을 바꾸어도 같다. $K = cc'$이면 된다.

(ii) (i)과 (3)에 의해 $N = \lVert \cdot \rVert_{\ell^\infty}$일 때만 보면 된다. 모든 행렬 $B$와 모든 $j$, $k$에서 $|b_{j,k}| \le \lVert B \rVert_{\mathrm{row}}$이므로 한 방향이 나온다. 거꾸로 $\lVert A_m - A \rVert_{\mathrm{row}}$는 $n^2$개의 수 $|(A_m)_{j,k} - a_{j,k}|$의 합 이하이고, $\varepsilon > 0$이면 충분히 큰 모든 $m$에서 이 수들이 모두 $\varepsilon/n^2$보다 작으므로 그 합은 $\varepsilon$보다 작다. $\mathbb{K} = \mathbb{R}$이면 $|(A_m)_{j,k} - a_{j,k}|$가 $0$으로 수렴하는 것은 $(A_m)_{j,k}$가 $a_{j,k}$로 수렴하는 것이다.

**(7).** 유한차원 공간의 노름의 (3)에 의해 $(\mathbb{K}^n, N)$은 바나흐 공간이다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (3)의 (ii)에 의해 $i - T_A = T_{I_n - A}$는 가역이고 그 역의 작용소 노름은 $1/(1 - \lVert A \rVert_N)$ 이하이다. 체 위의 가역행렬의 (2)에 의해 $I_n - A$는 가역이고 그 역사상은 $T_{(I_n - A)^{-1}}$이다.

**(8).** [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|\iota(a_{j,k})| = |a_{j,k}|$이므로 행 합과 열 합이 같다. $\iota$는 단사인 환 준동형이므로 $\iota(x + y) = \iota(x) + \iota(y)$, $\iota(\alpha x) = \iota(\alpha)\iota(x)$이고 $\iota(x) = 0$인 것은 정확히 $x = 0$일 때이다. 따라서 $N_\iota$는 노름이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)에 의해 $N_\iota(Ax) = N(\iota(A)\iota(x)) \le \lVert \iota(A) \rVert_N N_\iota(x)$이므로 (1)의 (i)에서 결론이 나온다.
:::

## 예시와 반례

:::example[한 행렬의 세 노름]
$A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}$이면 행 합은 $3$, $9$이고 열 합은 $7$, $5$이므로 $\lVert A \rVert_{\mathrm{row}} = 9$, $\lVert A \rVert_{\mathrm{col}} = 7$입니다. $A^T A = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}$의 고윳값은 $45$와 $5$이므로 $\gamma_A = \sqrt{45} = 3\sqrt{5}$이고, 이것은 약 $6.71$입니다. (4)의 첫 부등식은 $45 \le 63$입니다.

최대 행 합은 $x = (1, 1)$에서 나옵니다. $Ax = (3, 9)$이고 $\lVert Ax \rVert_{\ell^\infty} = 9$입니다. 최대 열 합은 $e_1$에서 나옵니다. $Ae_1 = (3, 4)$이고 $\lVert Ae_1 \rVert_{\ell^1} = 7$입니다.
:::

:::example[좌표를 바꾸면 작아지는 노름]
$A = \begin{pmatrix} 1/2 & 100 \\ 0 & 1/2 \end{pmatrix}$이면 $\lVert A \rVert_{\mathrm{row}} = 100.5$입니다. $S = \operatorname{diag}(1, 1000)$으로 두면
$$
SAS^{-1} = \begin{pmatrix} 1/2 & 1/10 \\ 0 & 1/2 \end{pmatrix}
$$
이므로, $N$이 최댓값 노름일 때 (5)의 노름 $N_S$에서 $\lVert A \rVert_{N_S} = 3/5$입니다. 고윳값이 $1/2$이므로 (1)의 (v)에 의해 어떤 노름을 쓰더라도 $1/2$보다 작아지지는 않습니다.
:::

:::counterexample[유도 노름이 아닌 행렬의 노름]
$n \ge 2$일 때, 성분의 제곱의 합의 제곱근인 프로베니우스 노름 $\lVert A \rVert_F$([[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]])는 어떤 벡터 노름도 유도하지 않습니다. $\lVert I_n \rVert_F = \sqrt{n} \ne 1$이어서 (1)의 (iv)와 어긋나기 때문입니다. $n = 2$일 때 성분의 절댓값의 최댓값은 부분곱셈적이지도 않습니다. $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$이면 최댓값은 $1$인데 $A^2 = 2A$의 최댓값은 $2$입니다.
:::

:::counterexample[고윳값은 0 뿐이지만 노름이 큰 행렬]
(1)의 (v)의 부등식은 등호에서 멀 수 있습니다. $A = \begin{pmatrix} 0 & 100 \\ 0 & 0 \end{pmatrix}$의 고윳값은 $0$뿐이지만 $\lVert A \rVert_{\mathrm{row}} = 100$입니다. 이 $A$에서는 $A^2 = O$이므로 $\lVert A^2 \rVert_{\mathrm{row}} = 0$이고, 부분곱셈적 부등식 $\lVert A^2 \rVert_{\mathrm{row}} \le \lVert A \rVert_{\mathrm{row}}^2$도 등호에서 멉니다.
:::

## 확인 질문

:::check[$n = 1$이면 유도 노름은 $N$에 따라 달라지는가?]
달라지지 않습니다. $A = \begin{pmatrix} a \end{pmatrix}$이면 $N(Ax) = |a|N(x)$이므로 어떤 노름 $N$에서도 $\lVert A \rVert_N = |a|$입니다.
:::

:::check[$N$ 대신 $2N$을 쓰면 유도 노름은 어떻게 되는가?]
그대로입니다. $2N(Ax) \le c \cdot 2N(x)$인 것과 $N(Ax) \le cN(x)$인 것이 같은 조건이기 때문입니다. (5)에서 $S = 2I_n$으로 두어도 $SAS^{-1} = A$여서 같은 답이 나옵니다.
:::

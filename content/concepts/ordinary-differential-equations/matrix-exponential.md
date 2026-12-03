---
title: 행렬 지수
title_en: Matrix Exponential
aliases: [행렬의 지수, 행렬 지수함수, 복소 행렬의 거듭제곱, matrix exponential, exponential of a matrix]
kind: definition
field: ordinary-differential-equations
msc: ["15A16", "34A30"]
level: undergrad
summary: 실행렬이나 복소 행렬 A 의 거듭제곱을 정하고, 성분이 A의 m제곱의 성분을 m! 로 나눈 것의 급수인 행렬 exp(A) 를 정의한다. 성분의 어림으로 그 급수가 절대수렴함을 보이고, 앞뒤로 곱한 행렬, 스칼라배, 단위행렬의 스칼라배와 1 × 1 행렬, 복소수로 옮긴 행렬, 닮은 행렬, 교환하는 행렬, 멱영행렬에서의 성질을 진술한다.
requires: [function, recursion-theorem, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, factorial-from-zero, series-indexed-from-zero, power-series, radius-of-convergence, exponential-function, exponential-power-series, ring, ring-homomorphism, finite-sums-in-a-ring, field, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, real-power, ring-examples, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, power-of-linear-map]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.1절 The matrix exponential: 거듭제곱 A^j 의 정의 (p.59), 식 (3.4)–(3.7) (p.60), 행렬 노름 (3.8)–(3.10) (pp.60–61), Lemma 3.1 앞뒤의 문단과 식 (3.14) (p.61), 식 (3.18) 과 그 뒤 문단 (pp.62–63), Problem 3.1–3.4 (pp.65–66)"
    checked: original
    note: "출처는 A^j 를 A^j = A^{j−1}A, A^0 = I 로 귀납적으로 정하고(p.59), 피카르 반복으로 얻은 급수 Σ t^j A^j x₀ / j! 를 본 뒤 행렬 지수를 exp(A) = Σ_{j≥0} A^j / j! 로 정의한다((3.7), p.60). 수렴은 ℂⁿ 위의 행렬 노름 ‖A‖ = sup_{|x|=1} |Ax| 와 어림 max|A_jk| ≤ ‖A‖ ≤ n max|A_jk| ((3.9)), ‖A^j‖ ≤ ‖A‖^j ((3.10))로 보이고, 그 세부(행렬 공간이 바나흐 공간이라는 것, 곱의 연속, 노름이 수렴하는 급수의 수렴)를 Problem 3.1–3.4 로 둔다. 출처는 그 노름을 들이기 전(p.60)에 피카르 반복이 모든 벡터 x₀ 에서 exp(A)x₀ 의 수렴을 주고 표준 기저 벡터를 넣으면 모든 성분이 수렴한다고 적는다. 이 항목은 행렬의 노름을 정의하지 않고 성분의 어림 |(A^m)_{j,k}| ≤ n^{m−1}L^m ((2))과 성분마다의 비교 판정법으로 수렴을 보인다. 출처는 처음부터 복소 행렬로 하고 이 항목은 실행렬과 복소 행렬을 함께 다루며 (3)으로 잇는다. 출처는 (3.14) U⁻¹exp(A)U = exp(U⁻¹AU) 를 U⁻¹A^jU = (U⁻¹AU)^j 와 행렬 곱의 연속(Problem 3.3)으로 얻는다고 적는다. 이 항목의 (7)이 같은 식이고, 연속 대신 (4)의 성분 계산으로 보인다. 출처는 1차원(n = 1)이면 이 급수가 보통의 지수함수라고 적는다(p.60). (6)의 1 × 1 행렬에 관한 문장이 그것을 진술한 것이다. 출처는 (3.19) 앞(pp.62–63)에서 1 이 대각선 바로 위에 놓인 4 × 4 행렬 N 의 거듭제곱을 적어 N⁴ = 0 이고 exp(N) 의 급수가 유한 개의 항에서 끝난다고 적는다. 예시 '멱영행렬의 지수'는 그것과 같은 발상이다."
  - ref: lebl-diffyqs
    loc: "3.8절 Matrix exponentials, 3.8.1소절 Definition (pp.169–170), 3.8.2소절 Simple cases (pp.170–171), 3.8.3소절 General matrices (p.171)"
    checked: original
    note: "출처는 e^A = I + A + A²/2 + A³/6 + ⋯ 로 정의하고, 수렴은 걱정하지 않겠다며 급수가 언제나 수렴한다고 적는다(p.169). 이 항목은 e^A 대신 exp(A) 로 쓰고 수렴을 (2)로 증명한다. 출처는 3.8.2소절(p.170)에서 대각행렬의 지수를 급수로 계산하고 e^I, e^{aI} 를 적으며, 멱영행렬(어떤 k 에서 B^k = 0)의 지수는 테일러 급수의 처음 k 항만 적으면 된다고 적는다(p.171). (6)의 exp(cIₙ) = exp(c)Iₙ 과 (8)이 이것들과 같고, 예시 '멱영행렬의 지수'는 그 문장과 같은 발상이다. 출처는 3.8.3소절(p.171)에서 B 가 가역이면 e^{BAB⁻¹} = Be^AB⁻¹ 를 (BAB⁻¹)^k = BA^kB⁻¹ 와 테일러 급수로 보인다. (7)과 같은 식이다. 출처 3.8.1소절(p.170)은 일반적으로 e^{A+B} ≠ e^Ae^B 이고 그 까닭이 행렬의 곱이 교환되지 않기 때문이라고 적는다. 반례 '곱의 순서를 바꿀 수 없는 두 행렬'은 교환하지 않는 두 행렬에서 (7)의 둘째 등식의 결론이 깨지는 것을 보이는데, 출처의 그 문단과 같은 까닭을 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Teschl Lemma 3.3 반례 재계산). 자기 검토에서 거짓 일반 문장 6건, 출처 메모 5건, 기호 겹침 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. $F^n$, $M_{n \times n}(F)$, 성분 $a_{j,k}$, 덧셈과 스칼라배, 영행렬 $O$, 단위행렬 $I_n$, 성분마다 옮긴 행렬 $\iota(A)$, 실행렬과 복소 행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱 $AB$, $Ax$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 역행렬 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 합의 기호 $\sum_{l=1}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $F = \mathbb{R}$이면 $|x|$는 [[absolute-value|절댓값]], 거듭제곱 $x^m$은 [[power-of-a-real-number|실수의 거듭제곱]], 0부터 번호가 붙은 수열의 급수와 그 합 $\sum_{m=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이다. $F = \mathbb{C}$이면 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $z^m$은 [[power-of-a-complex-number|복소수의 거듭제곱]], 0부터 번호가 붙은 복소수열의 급수와 그 합은 [[complex-series|복소 급수]], 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 계승 $m!$($0! = 1$)은 [[factorial-from-zero]]의 것이고, $F$의 원소 $x$에 대하여 $x / m!$은 $F = \mathbb{R}$이면 $x\,(m!)^{-1}$, $F = \mathbb{C}$이면 $x\,\iota(m!)^{-1}$이다. 실수의 지수함수는 [[exponential-function]], 복소 지수함수는 [[complex-exponential-function]]의 것이다.

**거듭제곱.** $A \in M_{n \times n}(F)$라 하자. $F = \mathbb{R}$이면 $0$ 이상인 정수 $m$에 대한 $A^m$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $F = \mathbb{C}$이면, 자연수 $m$과 $X \in M_{n \times n}(\mathbb{C})$마다 $XA \in M_{n \times n}(\mathbb{C})$가 정해지므로 [[recursion-theorem|재귀 정리]]에 의해 $x_A(1) = I_n$이고 모든 자연수 $m$에서 $x_A(m + 1) = x_A(m)A$인 함수 $x_A : \mathbb{N} \to M_{n \times n}(\mathbb{C})$가 정확히 하나 있다. $0$ 이상인 정수 $m$에 대하여 $A$의 **$m$제곱** $A^m$을 $x_A(m + 1)$로 정한다. 두 경우 모두 $0$ 이상인 정수 $m$에서 $A^0 = I_n$이고 $A^{m+1} = A^m A$이다.

**행렬 지수.** 아래 (2)에 의해, 모든 $j, k \in \{1, \dots, n\}$에서 $m$에서의 값이 $(A^m)_{j,k} / m!$인 0부터 번호가 붙은 $F$의 원소의 열의 급수는 수렴한다. $(j, k)$ 성분이
$$
\sum_{m=0}^{\infty} \frac{(A^m)_{j,k}}{m!}
$$
인 $M_{n \times n}(F)$의 원소를 $A$의 **행렬 지수**(matrix exponential)라 하고 $\exp(A)$로 쓰며, 그 $(j, k)$ 성분을 $\exp(A)_{j,k}$로 쓴다. 기호 $e^A$는 쓰지 않는다. 실수 $t$에 대한 $\exp(tA)$는 스칼라배 $tA$의 행렬 지수이다($F = \mathbb{C}$이면 $tA$는 $\iota(t)A$이다). $A$가 실행렬이면 $\exp(A)$는 실수 항의 급수로 정한 실행렬이고, $\iota(A)$의 행렬 지수와의 관계가 아래 (3)이다.

다음이 성립한다. 아래에서 $A, B \in M_{n \times n}(F)$, $c \in F$이고, $j$, $k$는 $\{1, \dots, n\}$의 원소, $m$, $q$는 $0$ 이상인 정수이다.

1. (거듭제곱의 성질)
   - (i) $A^1 = A$, $A^q A^m = A^{q+m}$, $A^{m+1} = A A^m$이다.
   - (ii) $(cA)^m = c^m A^m$이고 $(cI_n)^m = c^m I_n$이다. 특히 $I_n^m = I_n$이다. $m \ge 1$이면 $O^m = O$이다.
   - (iii) $AB = BA$이면 $A^m B = B A^m$이다.
   - (iv) $Q \in M_{n \times n}(F)$가 가역이면 $(QAQ^{-1})^m = QA^mQ^{-1}$이다.
   - (v) $A$가 실행렬이면 $\iota(A^m) = \iota(A)^m$이다. 왼쪽은 $F = \mathbb{R}$에서의, 오른쪽은 $F = \mathbb{C}$에서의 거듭제곱이다.
2. (성분의 어림과 수렴) $L$이 실수이고 모든 $j$, $k$에서 $|a_{j,k}| \le L$이라 하자. 이런 $L$은 있다. 예컨대 $L = \sum_{j=1}^{n} \sum_{k=1}^{n} |a_{j,k}|$이다.
   - (i) $0 \le L$이다. $m \ge 1$인 모든 $m$에서 $|(A^m)_{j,k}| \le n^{m-1}L^m$이고, $0$ 이상인 모든 $m$에서 $|(A^m)_{j,k}| \le (nL)^m$이다.
   - (ii) $m$에서의 값이 $|(A^m)_{j,k}| / m!$인 0부터 번호가 붙은 실수열의 급수는 수렴하고, $m$에서의 값이 $(A^m)_{j,k} / m!$인 급수도 수렴하며
     $$
     \begin{aligned}
     |\exp(A)_{j,k}| &\le \sum_{m=0}^{\infty} \frac{|(A^m)_{j,k}|}{m!} \\
     &\le \exp(nL)
     \end{aligned}
     $$
     이다.
3. (실행렬을 복소수로 옮기기) $A$가 실행렬이면 $\iota(\exp(A)) = \exp(\iota(A))$이다. 왼쪽의 $\exp$는 $F = \mathbb{R}$에서의, 오른쪽은 $F = \mathbb{C}$에서의 행렬 지수이다.
4. (앞뒤로 곱하기) $p$, $s$가 자연수이고 $P \in M_{p \times n}(F)$, $R \in M_{n \times s}(F)$, $x \in F^n$이라 하자. $i \in \{1, \dots, p\}$, $l \in \{1, \dots, s\}$이면 $m$에서의 값이 $(PA^mR)_{i,l} / m!$인 급수는 수렴하고 그 합은 $(P\exp(A)R)_{i,l}$이다. 또 $m$에서의 값이 $(A^m x)_j / m!$인 급수는 수렴하고 그 합은 $(\exp(A)x)_j$이다.
5. (스칼라배) $\exp(cA)_{j,k} = \sum_{m=0}^{\infty} c^m (A^m)_{j,k} / m!$이다. 특히 $F = \mathbb{R}$이면, 중심이 $0$이고 계수가 $\bigl((A^m)_{j,k} / m!\bigr)_{m \ge 0}$인 [[power-series|멱급수]]는 [[radius-of-convergence|모든 실수에서 수렴하는 멱급수]]이고, 모든 실수 $t$에서 그 합은 $\exp(tA)_{j,k}$이다.
6. (단위행렬의 스칼라배, 영행렬, $1 \times 1$ 행렬) $\exp(cI_n) = \exp(c)\, I_n$이다. 특히 $\exp(O) = I_n$이다. $n = 1$이면 성분이 $a$인 $1 \times 1$ 행렬 $(a)$에 대하여 $\exp((a)) = (\exp(a))$이다. 오른쪽의 $\exp(a)$는 $F = \mathbb{R}$이면 실수의 지수함수, $F = \mathbb{C}$이면 복소 지수함수의 값이다.
7. (닮음과 교환) $Q \in M_{n \times n}(F)$가 가역이면 $\exp(QAQ^{-1}) = Q\exp(A)Q^{-1}$이다. $AB = BA$이면 $\exp(A)B = B\exp(A)$이다.
8. (멱영행렬) 자연수 $p$에서 $A^p = O$이면 $m \ge p$인 모든 $m$에서 $A^m = O$이고
   $$
   \exp(A) = \sum_{m=0}^{p-1} \frac{1}{m!} A^m
   $$
   이다. 오른쪽은 덧셈군 $M_{n \times n}(F)$에서의 유한 합이고, $1 / m!$은 $F$의 원소이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. The notation $F^n$, $M_{n \times n}(F)$, entries $a_{j,k}$, addition and scalar multiplication, the zero matrix $O$, the identity matrix $I_n$, the entrywise transported matrix $\iota(A)$, real and complex matrices, products $AB$, $Ax$, invertibility and $Q^{-1}$, and finite sums are as in the cited entries. For $F = \mathbb{R}$, absolute values, powers and series indexed from zero are those of real numbers; for $F = \mathbb{C}$, they are the modulus, powers of complex numbers, complex series and their absolute convergence, together with the convention of writing real numbers in complex positions. The factorial $m!$ has $0! = 1$, and for $x \in F$, $x / m!$ means $x\,(m!)^{-1}$ if $F = \mathbb{R}$ and $x\,\iota(m!)^{-1}$ if $F = \mathbb{C}$. The real and complex exponential functions are those of the cited entries.

**Powers.** Let $A \in M_{n \times n}(F)$. If $F = \mathbb{R}$, $A^m$ for an integer $m \ge 0$ is the power of a matrix from the entry on powers of linear maps and matrices. If $F = \mathbb{C}$, since $XA \in M_{n \times n}(\mathbb{C})$ is determined for every natural number $m$ and every $X \in M_{n \times n}(\mathbb{C})$, the recursion theorem gives exactly one function $x_A : \mathbb{N} \to M_{n \times n}(\mathbb{C})$ with $x_A(1) = I_n$ and $x_A(m + 1) = x_A(m)A$ for every natural number $m$. For an integer $m \ge 0$ we define the **$m$th power** $A^m$ of $A$ to be $x_A(m + 1)$. In both cases $A^0 = I_n$ and $A^{m+1} = A^m A$ for every integer $m \ge 0$.

**Matrix exponential.** By (2) below, for all $j, k \in \{1, \dots, n\}$ the series of the sequence of elements of $F$ indexed from zero whose value at $m$ is $(A^m)_{j,k} / m!$ converges. The element of $M_{n \times n}(F)$ whose $(j, k)$ entry is
$$
\sum_{m=0}^{\infty} \frac{(A^m)_{j,k}}{m!}
$$
is called the **matrix exponential** of $A$ and is written $\exp(A)$; its $(j, k)$ entry is written $\exp(A)_{j,k}$. The symbol $e^A$ is not used. For a real number $t$, $\exp(tA)$ is the matrix exponential of the scalar multiple $tA$ (if $F = \mathbb{C}$, $tA$ means $\iota(t)A$). If $A$ is a real matrix, $\exp(A)$ is the real matrix defined by series of real terms, and its relation to the matrix exponential of $\iota(A)$ is (3) below.

The following hold. Below, $A, B \in M_{n \times n}(F)$, $c \in F$, $j$ and $k$ are elements of $\{1, \dots, n\}$, and $m$, $q$ are integers $\ge 0$.

1. (Properties of powers)
   - (i) $A^1 = A$, $A^q A^m = A^{q+m}$, and $A^{m+1} = A A^m$.
   - (ii) $(cA)^m = c^m A^m$ and $(cI_n)^m = c^m I_n$. In particular $I_n^m = I_n$. If $m \ge 1$, then $O^m = O$.
   - (iii) If $AB = BA$, then $A^m B = B A^m$.
   - (iv) If $Q \in M_{n \times n}(F)$ is invertible, then $(QAQ^{-1})^m = QA^mQ^{-1}$.
   - (v) If $A$ is a real matrix, then $\iota(A^m) = \iota(A)^m$; the power on the left is taken with $F = \mathbb{R}$ and the one on the right with $F = \mathbb{C}$.
2. (Entry bounds and convergence) Let $L$ be a real number with $|a_{j,k}| \le L$ for all $j$, $k$. Such an $L$ exists; for instance $L = \sum_{j=1}^{n} \sum_{k=1}^{n} |a_{j,k}|$.
   - (i) $0 \le L$. For every $m \ge 1$, $|(A^m)_{j,k}| \le n^{m-1}L^m$, and for every $m \ge 0$, $|(A^m)_{j,k}| \le (nL)^m$.
   - (ii) The series of the real sequence indexed from zero whose value at $m$ is $|(A^m)_{j,k}| / m!$ converges, the series with value $(A^m)_{j,k} / m!$ at $m$ converges as well, and
     $$
     \begin{aligned}
     |\exp(A)_{j,k}| &\le \sum_{m=0}^{\infty} \frac{|(A^m)_{j,k}|}{m!} \\
     &\le \exp(nL).
     \end{aligned}
     $$
3. (Transporting a real matrix to the complex numbers) If $A$ is a real matrix, then $\iota(\exp(A)) = \exp(\iota(A))$; the $\exp$ on the left is the matrix exponential with $F = \mathbb{R}$ and the one on the right with $F = \mathbb{C}$.
4. (Multiplying on both sides) Let $p$, $s$ be natural numbers, $P \in M_{p \times n}(F)$, $R \in M_{n \times s}(F)$ and $x \in F^n$. For $i \in \{1, \dots, p\}$ and $l \in \{1, \dots, s\}$, the series with value $(PA^mR)_{i,l} / m!$ at $m$ converges and its sum is $(P\exp(A)R)_{i,l}$. Also, the series with value $(A^m x)_j / m!$ at $m$ converges and its sum is $(\exp(A)x)_j$.
5. (Scalar multiples) $\exp(cA)_{j,k} = \sum_{m=0}^{\infty} c^m (A^m)_{j,k} / m!$. In particular, if $F = \mathbb{R}$, the power series with center $0$ and coefficients $\bigl((A^m)_{j,k} / m!\bigr)_{m \ge 0}$ is a power series converging at every real number, and its sum at every real $t$ is $\exp(tA)_{j,k}$.
6. (Scalar multiples of the identity, the zero matrix, $1 \times 1$ matrices) $\exp(cI_n) = \exp(c)\, I_n$. In particular $\exp(O) = I_n$. If $n = 1$, then for the $1 \times 1$ matrix $(a)$ with entry $a$, $\exp((a)) = (\exp(a))$, where $\exp(a)$ on the right is the value of the real exponential function if $F = \mathbb{R}$ and of the complex exponential function if $F = \mathbb{C}$.
7. (Similarity and commuting) If $Q \in M_{n \times n}(F)$ is invertible, then $\exp(QAQ^{-1}) = Q\exp(A)Q^{-1}$. If $AB = BA$, then $\exp(A)B = B\exp(A)$.
8. (Nilpotent matrices) If $A^p = O$ for a natural number $p$, then $A^m = O$ for every $m \ge p$, and
   $$
   \exp(A) = \sum_{m=0}^{p-1} \frac{1}{m!} A^m,
   $$
   where the right-hand side is a finite sum in the additive group $M_{n \times n}(F)$ and $1 / m!$ is an element of $F$.
:::

## 직관

수 $a$의 지수는 $\exp(a) = 1 + a + a^2/2! + a^3/3! + \cdots$입니다. 이 식에는 더하기, 곱하기, 수로 나누기만 쓰이므로 $a$ 자리에 정사각행렬을 넣어도 각 항은 뜻을 갖습니다. $a^m$은 $A^m$이 되고, $1$은 $I_n$이 됩니다. 남는 물음은 무한히 많은 행렬을 더한다는 것이 무슨 뜻인가입니다. 이 항목은 그것을 성분마다의 급수로 정합니다. 행렬 $n^2$개의 자리마다 수의 급수가 하나씩 있고, 그 합들을 다시 제자리에 놓은 것이 $\exp(A)$입니다.

수렴은 성분이 얼마나 빨리 커지는지로 봅니다. $A$의 성분이 모두 절댓값 $L$ 이하이면, 곱 $A^m A$의 한 성분은 $n$개의 곱의 합이므로 한 번 곱할 때마다 많아야 $nL$배가 됩니다. 그래서 $A^m$의 성분은 $(nL)^m$ 이하이고, $m!$로 나눈 것은 수의 지수 급수 $\sum (nL)^m/m!$의 항 이하입니다. 수의 지수 급수가 수렴하므로 비교 판정법으로 행렬의 급수도 성분마다 수렴합니다. 저금 통장 $n^2$개가 서로에게 이자를 나눠 준다고 해도, 각 통장이 한 번에 받는 돈이 많아야 $nL$배라면 잔액이 지수함수보다 빨리 불어날 수 없는 것과 같습니다. 통장의 잔액이 $A^m$의 성분의 절댓값이고, $nL$배가 (2)의 어림의 한 걸음입니다.

행렬의 곱은 순서를 바꾸면 달라질 수 있으므로 수의 지수의 성질이 모두 그대로 옮겨 오지는 않습니다. 이 항목의 (6)–(8)은 급수의 항마다 성립하는 행렬의 등식을 성분마다 합까지 옮겨 얻습니다. 닮은 행렬 $QAQ^{-1}$의 거듭제곱은 $QA^mQ^{-1}$이므로 지수도 $Q\exp(A)Q^{-1}$이고((7)), $A$와 곱하는 순서를 바꿀 수 있는 행렬은 $\exp(A)$와도 순서를 바꿀 수 있습니다. 어떤 거듭제곱이 영행렬인 행렬이면 급수가 유한 합으로 끝납니다((8)).

## 증명

:::idea
성분의 절댓값이 $L$ 이하이면 한 번 곱할 때마다 성분이 많아야 $nL$배가 되므로 $A^m / m!$의 성분이 수의 지수 급수의 항 $(nL)^m / m!$으로 눌린다. 나머지 성질은 급수의 항마다 성립하는 행렬의 등식을 성분의 유한 합과 급수의 선형성으로 합까지 옮긴다.
:::

:::hint
$(A^{m+1})_{j,k} = \sum_{l=1}^{n} (A^m)_{j,l}\, a_{l,k}$의 각 항을 귀납 가정으로 누르고 삼각부등식을 쓴다.
:::

:::hint
$(PBR)_{i,l}$은 $B$의 성분 $b_{u,v}$에 상수 $p_{i,u} r_{v,l}$을 곱해 $u$와 $v$에 대하여 더한 것이다. 수렴하는 급수 몇 개의 유한 합은 합의 유한 합으로 수렴한다.
:::

:::proof
아래에서 "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "행렬의 ($n$)"은 [[matrix-over-a-ring|환 위의 행렬]], "유한 합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "복소 급수의 ($n$)"은 [[complex-series|복소 급수]], "0부터의 ($n$)"은 [[series-indexed-from-zero]]의 번호이다. $F$는 체이다([[ring-examples|환의 예]]의 실수와 [[complex-field]]의 (1)). 먼저 세 가지 보조 사실을 보인다.

**(가) 복소수의 유한 합.** $N$이 $0$ 이상인 정수이고 $z_1, \dots, z_N$이 복소수이면, 환 $\mathbb{C}$에서의 유한 합 $\sum_{l=1}^{N} z_l$은 [[complex-finite-sum|복소수의 유한 합]]의 $\sum_{l=1}^{N} z_l$과 같다. $N$에 대한 귀납법으로 보인다. $N = 0$이면 둘 다 빈 합 $0$이다(유한 합의 (1), 복소수의 유한 합의 (2)). $N$에서 같으면 둘 다 $N$까지의 합에 $z_{N+1}$을 더한 것이 $N + 1$까지의 합이므로(유한 합의 (2), 복소수의 유한 합의 (2)) $N + 1$에서도 같다. 첫 번호가 $0$인 합 $\sum_{l=0}^{K}$도 같다. 유한 합의 (5)로 첨자를 하나 옮기면 그것은 $\sum_{l=1}^{K+1} z_{l-1}$이고, 복소수의 유한 합의 $0$부터의 합의 정의도 같은 합이기 때문이다. 따라서 복소수의 유한 합의 (1)과 (7)에 의해 $\operatorname{Re} \sum_{l=1}^{N} z_l = \sum_{l=1}^{N} \operatorname{Re} z_l$이고 $\bigl|\sum_{l=1}^{N} z_l\bigr| \le \sum_{l=1}^{N} |z_l|$이다. 오른쪽은 실수의 유한 합이다.

**(나) 급수와 유한 합.** $N$이 자연수이고 $l \in \{1, \dots, N\}$마다 0부터 번호가 붙은 $F$의 원소의 열 $(y^{(l)}_m)_{m \ge 0}$의 급수가 수렴하면, $m$에서의 값이 $\sum_{l=1}^{N} y^{(l)}_m$인 급수도 수렴하고 그 합은 $\sum_{l=1}^{N} \sum_{m=0}^{\infty} y^{(l)}_m$이다. 또 $d \in F$이면 $m$에서의 값이 $d\,y^{(1)}_m$인 급수는 수렴하고 그 합은 $d \sum_{m=0}^{\infty} y^{(1)}_m$이다. 마지막 문장과, $N = 1$에서 합이 한 항이라는 것(유한 합의 (1)), $N + 1$개의 합이 $N$개의 합에 한 항을 더한 것이라는 것(유한 합의 (2))과 두 급수의 합에 대한 선형성을 $N$에 대한 귀납법에 쓰면 된다. 선형성은 $F = \mathbb{R}$이면 0부터의 (9), $F = \mathbb{C}$이면 복소 급수의 (5)이다.

**(다) $0$ 이상인 항의 합.** $N$이 자연수이고 $x_1, \dots, x_N$이 $0$ 이상인 실수이면 모든 $l \in \{1, \dots, N\}$에서 $x_l \le \sum_{i=1}^{N} x_i$이다. [[splitting-and-shifting-finite-sums]]의 (1)로 두 번 쪼개고 [[finite-sum-of-reals]]의 (2)를 쓰면 $\sum_{i=1}^{N} x_i = \sum_{i=1}^{l-1} x_i + x_l + \sum_{i=l+1}^{N} x_i$이고, 첫째와 셋째 합은 [[linearity-and-order-of-finite-sums]]의 (6)에 의해 $0$ 이상이기 때문이다.

**(1)** $F = \mathbb{R}$이면 행렬의 (7), 곱의 (7), [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (7)에 의해 이 항목의 행렬, 곱, 가역과 역행렬은 선형대수 강의의 것과 같으므로, (i)–(iv)는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)–(iv)와 (7)이다. $F = \mathbb{C}$인 경우를 보인다. 정의에 의해 $A^0 = I_n$이고 $A^{m+1} = A^m A$이다. 행렬의 곱의 결합법칙과 단위행렬, 영행렬, 스칼라에 관한 등식은 곱의 (3)과 (4)이다.

(i) $A^1 = A^0 A = I_n A = A$이다. $A^q A^m = A^{q+m}$은 $m$에 대한 귀납법으로 보인다. $m = 0$이면 $A^q I_n = A^q$이다. $m$에서 성립하면 $A^q A^{m+1} = A^q (A^m A) = (A^q A^m) A = A^{q+m} A = A^{q+m+1}$이다. $q = 1$로 두면 $A A^m = A^{m+1}$이다.

(ii) $m$에 대한 귀납법으로 보인다. $(cA)^0 = I_n = c^0 I_n$이다($c^0 = 1$, 행렬의 (2)의 (i)의 $1A = A$). $(cA)^m = c^m A^m$이면 $(cA)^{m+1} = (c^m A^m)(cA) = c^m \bigl(c\,(A^m A)\bigr) = (c^m c) A^{m+1} = c^{m+1} A^{m+1}$이다(곱의 (4), 행렬의 (2)의 (i), [[power-of-a-complex-number|복소수의 거듭제곱]]의 (1)). $A = I_n$으로 두면 $(cI_n)^m = c^m I_n^m$이고, $I_n^0 = I_n$, $I_n^{m+1} = I_n^m I_n = I_n$이므로 귀납법으로 $I_n^m = I_n$이다. $O^1 = O$이고 $O^{m+1} = O^m O = O$이다.

(iii) $A^0 B = B = B A^0$이다. $A^m B = B A^m$이면 $A^{m+1} B = A^m (AB) = A^m (BA) = (A^m B) A = (B A^m) A = B A^{m+1}$이다.

(iv) $(QAQ^{-1})^0 = I_n = QQ^{-1} = Q I_n Q^{-1}$이다. $(QAQ^{-1})^m = QA^mQ^{-1}$이면 $Q^{-1}Q = I_n$이므로 $(QAQ^{-1})^{m+1} = QA^m(Q^{-1}Q)AQ^{-1} = QA^{m+1}Q^{-1}$이다.

(v) 행렬의 (8)의 (i)에 의해 $\iota$는 $1$을 $1$로 보내는 환 준동형이므로 $\iota(A^0) = \iota(I_n) = I_n = \iota(A)^0$이다. $\iota(A^m) = \iota(A)^m$이면 곱의 (6)에 의해 $\iota(A^{m+1}) = \iota(A^m A) = \iota(A^m)\iota(A) = \iota(A)^{m+1}$이다.

**(2)** 먼저 $L = \sum_{j=1}^{n} \sum_{k=1}^{n} |a_{j,k}|$가 조건을 만족한다. (다)를 두 번 쓰면 $|a_{j,k}| \le \sum_{k'=1}^{n} |a_{j,k'}| \le L$이다. 조건을 만족하는 $L$은 $|a_{1,1}| \le L$이므로 $0 \le L$이다.

(i) $F = \mathbb{C}$이면 $m \ge 1$에 대한 귀납법으로 보인다. $m = 1$이면 $|a_{j,k}| \le L = n^0 L^1$이다. $m$에서 성립하면 $(A^{m+1})_{j,k} = \sum_{l=1}^{n} (A^m)_{j,l}\, a_{l,k}$이고, (가)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해
$$
\begin{aligned}
|(A^{m+1})_{j,k}| &\le \sum_{l=1}^{n} |(A^m)_{j,l}|\,|a_{l,k}| \\
&\le \sum_{l=1}^{n} n^{m-1}L^m L \\
&= n^m L^{m+1}
\end{aligned}
$$
이다. 둘째 줄은 귀납 가정과 $|a_{l,k}| \le L$에 [[order-properties-of-reals]]의 (11)의 (i)을 쓴 것과 [[linearity-and-order-of-finite-sums]]의 (3)이고, 셋째 줄은 그 항목의 (2)와 [[power-of-a-real-number|실수의 거듭제곱]]의 지수법칙이다. $A$가 실행렬이면 (1)의 (v)와 행렬의 (6)에 의해 $(\iota(A)^m)_{j,k} = \iota\bigl((A^m)_{j,k}\bigr)$이고 복소수의 절댓값의 (5)에 의해 $|\iota(x)| = |x|$이므로, $\iota(A)$의 성분도 절댓값이 $L$ 이하이고 방금 보인 것을 $\iota(A)$에 쓰면 된다. 둘째 어림은, $m = 0$이면 $I_n$의 성분이 $0$이나 $1$이므로 $1 = (nL)^0$ 이하이고, $m \ge 1$이면 $1 \le n$이고 $0 \le n^{m-1}L^m$이므로 [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $n^{m-1}L^m \le n^{m-1}L^m n = (nL)^m$이다.

(ii) $x_m = (A^m)_{j,k} / m!$로 두자. $m!$은 양수이므로([[factorial-from-zero]]의 (3)) $F = \mathbb{R}$이면 [[absolute-value|절댓값]]의 (1), (4), $F = \mathbb{C}$이면 복소수의 절댓값의 (5)에 의해 $|x_m| = |(A^m)_{j,k}| / m! \le (nL)^m / m!$이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $m$에서의 값이 $(nL)^m / m!$인 급수는 수렴하고 그 합은 $\exp(nL)$이다. $F = \mathbb{R}$이면 0부터의 (10)의 (iii)에 의해 $|x_m|$의 급수가 수렴하고 그 합은 $\exp(nL)$ 이하이며, 0부터의 (11)에 의해 $(x_m)_{m \ge 0}$의 급수가 수렴하고 $|\sum x_m| \le \sum |x_m|$이다. $F = \mathbb{C}$이면 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)이 같은 것을 준다.

**(3)** $x_m = (A^m)_{j,k}\,(m!)^{-1}$로 두면 $\exp(A)_{j,k} = \sum_{m=0}^{\infty} x_m$이다. 복소 급수의 (3)에 의해 $\iota(x_m)$의 급수는 수렴하고 $\sum_{m=0}^{\infty} \iota(x_m) = \iota(\exp(A)_{j,k})$이다. $\iota$는 환 준동형이고 [[complex-field]]의 (2)의 (i)에 의해 $\iota((m!)^{-1}) = \iota(m!)^{-1}$이므로, (1)의 (v)와 행렬의 (6)에 의해 $\iota(x_m) = (\iota(A)^m)_{j,k} / m!$이다. 따라서 $\iota(\exp(A)_{j,k}) = \exp(\iota(A))_{j,k}$이고, 모든 $j$, $k$에서 성분이 같으므로 행렬의 (2)의 (ii)에 의해 $\iota(\exp(A)) = \exp(\iota(A))$이다.

**(4)** $B \in M_{n \times n}(F)$이면 곱의 정의와 유한 합의 (9)(분배법칙), $F$의 곱셈의 교환법칙에 의해
$$
\begin{aligned}
(PBR)_{i,l} &= \sum_{v=1}^{n} (PB)_{i,v}\, r_{v,l} \\
&= \sum_{v=1}^{n} \sum_{u=1}^{n} p_{i,u} r_{v,l}\, b_{u,v}
\end{aligned}
$$
이다. 이것을 $B = A^m$에 쓰고 유한 합의 (9)로 $1/m!$을 곱하면, $(PA^mR)_{i,l} / m! = \sum_{v=1}^{n} \sum_{u=1}^{n} p_{i,u} r_{v,l} \bigl((A^m)_{u,v} / m!\bigr)$이다. (2)의 (ii)에 의해 $(A^m)_{u,v} / m!$의 급수는 수렴하고 합은 $\exp(A)_{u,v}$이다. (나)를 $v$마다 $u$에 대한 합에 쓰고, 다시 $v$에 대한 합에 쓰면, $(PA^mR)_{i,l} / m!$의 급수는 수렴하고 그 합은
$$
\sum_{v=1}^{n} \sum_{u=1}^{n} p_{i,u} r_{v,l} \exp(A)_{u,v}
$$
이며, 첫 식을 $B = \exp(A)$에 쓰면 이것은 $(P\exp(A)R)_{i,l}$이다. 열 $x$에 대해서도 같다. $(A^m x)_j = \sum_{k=1}^{n} (A^m)_{j,k} x_k$이므로 (나)를 한 번 쓰면 합은 $\sum_{k=1}^{n} \exp(A)_{j,k} x_k = (\exp(A)x)_j$이다.

**(5)** (1)의 (ii)에 의해 $(cA)^m = c^m A^m$이므로 $\bigl((cA)^m\bigr)_{j,k} = c^m (A^m)_{j,k}$이고, 행렬 지수의 정의가 첫 등식을 준다. $F = \mathbb{R}$이면 $t$에서의 그 멱급수의 항 $\bigl((A^m)_{j,k} / m!\bigr)(t - 0)^m$은 $t^m (A^m)_{j,k} / m!$이므로, 방금 본 것에 의해 멱급수는 모든 실수 $t$에서 수렴하고 합은 $\exp(tA)_{j,k}$이다. [[radius-of-convergence|수렴 반지름]]의 (4)에 의해 이 멱급수는 모든 실수에서 수렴하는 멱급수이다.

**(6)** (5)를 $A = I_n$에 쓰면 $\exp(cI_n)_{j,k} = \sum_{m=0}^{\infty} c^m (I_n)_{j,k} / m!$이다. $j = k$이면 이것은 $\sum_{m=0}^{\infty} c^m / m!$이고, $F = \mathbb{R}$이면 지수함수의 멱급수의 (1)에 의해, $F = \mathbb{C}$이면 복소 지수함수의 정의에 의해 $\exp(c)$이다. $j \ne k$이면 모든 항이 $0$이고, 그 수열은 $c^m / m!$의 수열에 $0$을 곱한 것이므로 (나)의 마지막 문장에 의해 합은 $0 \cdot \exp(c) = 0$이다. 따라서 $\exp(cI_n)$은 대각성분이 $\exp(c)$이고 나머지가 $0$인 행렬, 곧 $\exp(c) I_n$이다. $O = 0 \cdot I_n$이고 $\exp(0) = 1$이다($F = \mathbb{C}$이면 [[complex-exponential-function|복소 지수함수]]의 (3), $F = \mathbb{R}$이면 그 항목의 (2)에 의해 $\iota(\exp(0)) = \exp(\iota(0)) = 1 = \iota(1)$이고 $\iota$가 단사이다). 따라서 $\exp(O) = I_n$이다. $n = 1$이면 $(aI_1)_{1,1} = a$이므로 $(a) = aI_1$이고, $\exp((a)) = \exp(a) I_1 = (\exp(a))$이다.

**(7)** (1)의 (iv)에 의해 $\exp(QAQ^{-1})_{j,k} = \sum_{m=0}^{\infty} (QA^mQ^{-1})_{j,k} / m!$이고, (4)를 $P = Q$, $R = Q^{-1}$로 쓰면 이것은 $(Q\exp(A)Q^{-1})_{j,k}$이다. $AB = BA$이면 (1)의 (iii)에 의해 모든 $m$에서 $A^m B = B A^m$이다. (4)를 $P = I_n$, $R = B$로 쓰면 $(\exp(A)B)_{j,k}$는 $(A^m B)_{j,k} / m!$의 급수의 합이고, $P = B$, $R = I_n$으로 쓰면 $(B\exp(A))_{j,k}$는 $(BA^m)_{j,k} / m!$의 급수의 합이다(곱의 (4)의 $I_n X = X = X I_n$). 두 급수의 항이 모두 같으므로 합도 같다.

**(8)** $m \ge p$이면 (1)의 (i)과 곱의 (4)에 의해 $A^m = A^{m-p} A^p = A^{m-p} O = O$이다. $F = \mathbb{C}$인 경우를 먼저 보인다. $x_m = (A^m)_{j,k} / m!$로 두면 $m \ge p$에서 $x_m = 0$이다. 복소 급수의 (4)를 $K = p - 1$로 쓰면 $\exp(A)_{j,k} = \sum_{m=0}^{p-1} x_m + \sum_{m=p}^{\infty} x_m$이고, 뒤의 급수는 모든 항이 $0$이므로 복소 급수의 (3)에 의해 합이 $0$이다. 앞의 합은 (가)에 의해 환의 유한 합으로 읽어도 되고, $(j, k)$ 성분을 취하는 함수 $M_{n \times n}(\mathbb{C}) \to \mathbb{C}$는 덧셈군의 준동형이므로 유한 합의 (7)과 행렬의 스칼라배의 정의에 의해 그것은 $\bigl(\sum_{m=0}^{p-1} \frac{1}{m!} A^m\bigr)_{j,k}$이다. $F = \mathbb{R}$이면 (1)의 (v)에 의해 $\iota(A)^p = \iota(A^p) = O$이므로, (3)과 방금 보인 것에 의해
$$
\begin{aligned}
\iota(\exp(A)) &= \sum_{m=0}^{p-1} \frac{1}{m!}\, \iota(A)^m \\
&= \iota\Bigl(\sum_{m=0}^{p-1} \frac{1}{m!} A^m\Bigr)
\end{aligned}
$$
이다. 둘째 등식은 행렬의 (6)의 (ii)에 의해 $\iota$가 행렬의 덧셈군의 준동형이고 스칼라를 $\iota$로 옮기므로 유한 합의 (7)에서 나온다. 행렬의 (6)의 (iv)에 의해 $\iota$는 행렬에서도 단사이므로 $\exp(A) = \sum_{m=0}^{p-1} \frac{1}{m!} A^m$이다.
:::

## 예시와 반례

:::example[멱영행렬의 지수]
$$
N = \begin{pmatrix} 0 & 2 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{pmatrix}
$$
인 실행렬을 봅니다. 행렬의 곱의 정의로 계산하면
$$
N^2 = \begin{pmatrix} 0 & 0 & 6 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
입니다. $(1, 3)$ 성분은 $0 \cdot 1 + 2 \cdot 3 + 1 \cdot 0 = 6$이고 나머지 성분은 모두 $0$입니다. 다시 곱하면 $N^3 = N^2 N$의 모든 성분이 $0$입니다. $N^2$의 영이 아닌 성분은 첫째 행의 셋째 자리뿐인데 $N$의 셋째 행이 모두 $0$이기 때문입니다. 따라서 (8)을 $p = 3$으로 쓰면
$$
\begin{aligned}
\exp(N) &= I_3 + N + \frac{1}{2} N^2 \\
&= \begin{pmatrix} 1 & 2 & 4 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. $(1, 3)$ 성분은 $0 + 1 + 6/2 = 4$입니다.
:::

:::counterexample[성분마다 지수를 취한 행렬과 다른 예]
행렬 지수는 일반적으로 성분마다 $\exp$를 취한 행렬과 다릅니다($n = 1$이면 (6)에 의해 같습니다). $2 \times 2$ 영행렬 $O$의 성분마다 $\exp$를 취하면 모든 성분이 $\exp(0) = 1$인 행렬이 되지만, (6)에 의해 $\exp(O) = I_2$이고 그 $(1, 2)$ 성분은 $0$입니다.
:::

:::counterexample[곱의 순서를 바꿀 수 없는 두 행렬]
(7)의 둘째 등식에서 $AB = BA$라는 가정은 빼면 안 됩니다.
$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$
이면 $AB$의 $(1, 1)$ 성분은 $1$이고 $BA$의 $(1, 1)$ 성분은 $0$이므로 $AB \ne BA$입니다. $A^2 = O$이므로 (8)에 의해 $\exp(A) = I_2 + A$이고, 곱을 계산하면
$$
\begin{aligned}
\exp(A)B &= \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}, \\
B\exp(A) &= \begin{pmatrix} 0 & 0 \\ 1 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 두 행렬의 $(1, 1)$ 성분이 다르므로 $\exp(A)B \ne B\exp(A)$입니다.
:::

## 확인 질문

:::check[제곱이 자기 자신인 실행렬 $P$의 행렬 지수는 무엇인가?]
$P^2 = P$이면 $m \ge 1$인 모든 $m$에서 $P^m = P$입니다($P^1 = P$이고 $P^{m+1} = P^m P = PP = P$). 따라서 [[series-indexed-from-zero]]의 (8)에 의해 $\exp(P)_{j,k} = (I_n)_{j,k} + \sum_{m=1}^{\infty} p_{j,k}/m!$입니다. [[exponential-power-series|지수함수의 멱급수]]의 (2)에서 $\sum_{m=0}^{\infty} 1/m! = e$이므로 같은 (8)에 의해 $\sum_{m=1}^{\infty} 1/m! = e - 1$이고, 뒤의 합은 $(e - 1)p_{j,k}$입니다. 그러므로 $\exp(P) = I_n + (e - 1)P$입니다. 예컨대
$$
P = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}
$$
는 $P^2 = P$이고 $\exp(P)$는 첫째 행이 $(e, e - 1)$, 둘째 행이 $(0, 1)$인 행렬입니다.
:::

:::check[성분이 모두 $0$ 이상인 실행렬 $A$에서 $\exp(A)$의 대각성분은 $1$보다 작을 수 있는가?]
작을 수 없습니다. 성분이 모두 $0$ 이상인 두 행렬의 곱의 성분은 $0$ 이상인 수들의 곱의 합이므로 $0$ 이상이고, 귀납법으로 모든 $m$에서 $A^m$의 성분이 $0$ 이상입니다. 따라서 $\exp(A)_{j,j}$는 $0$ 이상인 항의 급수의 합이고, [[series-indexed-from-zero]]의 (10)의 (ii)에 의해 첫 항까지의 합 $(A^0)_{j,j}/0! = 1$ 이상입니다.
:::

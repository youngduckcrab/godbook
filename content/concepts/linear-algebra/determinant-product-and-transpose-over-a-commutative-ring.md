---
title: 가환환 위의 행렬식의 곱과 전치
title_en: Products and Transposes of Determinants over a Commutative Ring
aliases: [가환환 위의 라이프니츠 공식, 가환환 위의 행렬식의 곱 공식, 전치행렬의 행렬식, 행렬식 함수의 유일성, 가환환 위의 여인수 전개, 블록 삼각행렬의 행렬식, Leibniz formula, multiplicativity of the determinant]
kind: theorem
field: linear-algebra
msc: ["15A15", "13C99"]
level: undergrad
summary: "단위원을 갖는 임의의 가환환 위에서 행렬식을 치환에 대한 합으로 나타내고, 행렬식 함수가 하나뿐임을 증명한다. 이로부터 전치행렬의 행렬식, 곱의 행렬식, 모든 행과 열을 따르는 전개, 블록 삼각행렬의 행렬식을 얻는다. 영인자가 있는 환에서도 성립한다."
requires: [function, finite-set, function-composition, injective-surjective-bijective, inverse-function, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, mathematical-induction, ring, ring-basic-properties, ring-examples, integers-modulo-n, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, symmetric-group, cycle-permutation, parity-of-a-permutation, sign-of-a-permutation, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, minors-of-a-matrix, invertible-matrix-over-a-domain]
proof: full
sources:
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/Matrix/Determinant/Basic.lean:62–69, det, det_apply, det_apply'; :124–169, det_mul_aux, det_mul; :205, det_transpose; :215–220, det_permute, det_permute'; :391, det_eq_zero_of_column_eq_zero; :403, det_zero_of_column_eq; :421, det_updateCol_add; :430, det_updateCol_smul; :702, det_fromBlocks_zero₂₁; :753, det_fromBlocks_zero₁₂; :759–819, det_succ_column_zero, det_succ_row_zero, det_succ_row, det_succ_column"
    checked: original
    note: "출처도 성분이 가환환의 원소인 행렬을 다룬다. det_apply 는 행렬식을 치환에 대한 합으로 적은 것으로 (3)에 해당하고, 출처는 j 열에서 σ(j) 행의 성분을 곱하므로 이 항목의 식과는 전치만큼 다르다. 출처는 교대인 다중선형 함수로 행렬식을 정의하고, 이 항목은 첫째 열 전개로 정의한 행렬식에서 (2)의 전개로 이 식을 얻는다. det_mul 의 증명은 모든 함수에 대한 합으로 편 뒤 전단사가 아닌 함수의 항을 지운다. 이 항목의 (6)의 증명은 곱을 X 의 함수로 보고 행렬식 함수가 하나뿐임을 쓴다. det_transpose 의 증명은 치환을 그 역으로 바꾸는 것으로 (4)의 증명과 같다. 열에 대한 선형성과 두 열이 같으면 0 이라는 것은 det_updateCol_add, det_updateCol_smul, det_zero_of_column_eq 이고 (5)에 해당한다. det_fromBlocks_zero₂₁ 과 det_fromBlocks_zero₁₂ 는 (8), det_succ_row 와 det_succ_column 은 (7)이다. 출처의 번호는 0 부터 시작한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "II장 5절 A little exterior algebra, The rank of a free module, 곱 공식 det(AB) = det(A) det(B), p.40"
    checked: original
    note: "출처는 가환환 위의 정사각행렬에 대한 곱 공식을 증명 없이 쓴다. 이 항목의 (6)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $n$이 자연수라 하자. 행렬과 $M_{m \times n}(R)$, 성분 $a_{j,k}$, 행과 열, $e_k$, $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 소행렬 $A^{(j,k)}$와 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 행렬식 함수의 조건 (i), (ii)는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 것이다. 함수 $\sigma$, $\tau$로 행과 열을 고른 행렬 $A[\sigma, \tau]$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다. 곧 그 $(i, l)$ 성분은 $a_{\sigma(i), \tau(l)}$이다. 유한집합 위의 합 $\sum_{x \in X}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 열의 곱 $c_1 \cdots c_n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**치환과 부호.** $S_n$은 $\{1, \dots, n\}$ 위의 [[symmetric-group|대칭군]]이고 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이다. $S_n$의 항등치환, 곧 $\{1, \dots, n\}$의 항등함수를 $i_n$으로 쓴다. $\sigma \in S_n$의 부호 $\operatorname{sgn} \sigma$는 실수 $1$이나 $-1$이다. $R$의 원소 사이의 식에 쓴 $\operatorname{sgn} \sigma$는, 부호가 $1$이면 $R$의 원소 $1$, 부호가 $-1$이면 $R$의 원소 $-1$을 뜻한다. $R$에서도 $(-1)(-1) = 1$이므로([[ring-basic-properties|환의 기본 성질]]의 (6)) 이렇게 읽어도 $\operatorname{sgn}(\sigma\pi) = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \pi$이다.

다음이 성립한다. $\Delta : M_{n \times n}(R) \to R$는 함수이고 $A, B \in M_{n \times n}(R)$이다.

1. (행의 재배열) $\Delta$가 조건 (i)과 (ii)를 만족하고 $f : \{1, \dots, n\} \to \{1, \dots, n\}$이 함수라 하자. $f \in S_n$이면 $\Delta(A[f, i_n]) = \operatorname{sgn} f \cdot \Delta(A)$이고, $f$가 단사가 아니면 $\Delta(A[f, i_n]) = 0$이다.
2. (행의 결합의 전개) $\Delta$가 조건 (i)을 만족한다고 하자. $N$이 자연수, $C \in M_{n \times N}(R)$, $D \in M_{N \times n}(R)$이고, $\{1, \dots, n\}$에서 $\{1, \dots, N\}$으로의 함수 전체의 집합을 $\mathcal{F}$라 하면
   $$
   \begin{aligned}
   \Delta(CD) = \sum_{f \in \mathcal{F}} &c_{1,f(1)} \cdots c_{n,f(n)} \\
   &\cdot \Delta(D[f, i_n])
   \end{aligned}
   $$
   이다.
3. (라이프니츠 공식과 유일성)
   $$
   \begin{aligned}
   &\det A \\
   &\ = \sum_{\sigma \in S_n} \operatorname{sgn} \sigma \cdot a_{1,\sigma(1)} \cdots a_{n,\sigma(n)}
   \end{aligned}
   $$
   이다. $\Delta$가 조건 (i)과 (ii)를 만족하면 $\Delta(A) = \det A \cdot \Delta(I_n)$이다. 특히 $R$ 위의 $n \times n$ 행렬식 함수는 $\det$ 하나뿐이다.
4. (전치) $\det A^T = \det A$이다.
5. (열) $q \in \{1, \dots, n\}$이라 하자.
   - (i) $A$, $B$, $C \in M_{n \times n}(R)$가 $q$번째 열을 뺀 모든 열에서 서로 같고, $\alpha, \beta \in R$에 대하여 $C$의 $q$번째 열이 $\alpha \mathbf{a}_q + \beta \mathbf{b}_q$이면 $\det C = \alpha \det A + \beta \det B$이다.
   - (ii) $A$에 값이 모두 $0$인 열이 있거나 번호가 다른 같은 두 열이 있으면 $\det A = 0$이다. $A$의 $q$번째 열에 다른 열들의 일차결합을 더해도 행렬식은 같다.
   - (iii) $\sigma, \tau \in S_n$이면 $\det A[\sigma, \tau] = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \tau \cdot \det A$이다. 특히 두 열을 맞바꾸면 행렬식은 $-1$배가 된다. 함수 $\sigma, \tau : \{1, \dots, n\} \to \{1, \dots, n\}$ 가운데 하나라도 단사가 아니면 $\det A[\sigma, \tau] = 0$이다.
6. (곱) $\det(AB) = \det A \cdot \det B$이다. 따라서 $P \in M_{n \times n}(R)$가 [[invertible-matrix-over-a-domain|가역]]이면 $\det P$는 $R$의 [[field|가역원]]이고 $\det(P^{-1}) = (\det P)^{-1}$이며, $\det(P^{-1}AP) = \det A$이다.
7. (행과 열의 전개) $n \ge 2$이고 $p, q \in \{1, \dots, n\}$이면
   $$
   \begin{aligned}
   \det A &= \sum_{j=1}^{n} (-1)^{j+q} a_{j,q} \det A^{(j,q)} \\
   &= \sum_{k=1}^{n} (-1)^{p+k} a_{p,k} \det A^{(p,k)}
   \end{aligned}
   $$
   이다.
8. (블록 삼각행렬) $m$이 자연수, $A \in M_{m \times m}(R)$, $D \in M_{n \times n}(R)$이고 $M \in M_{(m+n) \times (m+n)}(R)$이 $j, k \in \{1, \dots, m\}$에서 $m_{j,k} = a_{j,k}$, $j, k \in \{1, \dots, n\}$에서 $m_{m+j,m+k} = d_{j,k}$라 하자. 모든 $j \in \{1, \dots, n\}$, $k \in \{1, \dots, m\}$에서 $m_{m+j,k} = 0$이거나, 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$에서 $m_{j,m+k} = 0$이면 $\det M = \det A \cdot \det D$이다.

$R$는 체일 필요도 정역일 필요도 없다. $R$에 영인자가 있어도 (1)–(8)은 그대로 성립한다.
:::

:::english
Let $R$ be a commutative ring with identity and $n$ a natural number. Matrices, $M_{m \times n}(R)$, the entries $a_{j,k}$, rows and columns, $e_k$ and $I_n$ are as in the entry on matrices over a ring; the product of matrices and the transpose $A^T$, the matrices $A^{(j,k)}$ and the determinant $\det$, and the conditions (i), (ii) on a determinant function are as in the corresponding entries. The matrix $A[\sigma, \tau]$, whose rows and columns are chosen by functions $\sigma$, $\tau$, is that of the entry on minors; its $(i, l)$ entry is $a_{\sigma(i), \tau(l)}$. The sum $\sum_{x \in X}$ over a finite set and the product $c_1 \cdots c_n$ of a sequence are as in the corresponding entries.

**Permutations and signs.** $S_n$ is the symmetric group on $\{1, \dots, n\}$ and $\operatorname{sgn}$ is the sign of a permutation. The identity permutation in $S_n$, that is, the identity function of $\{1, \dots, n\}$, is written $i_n$. The sign $\operatorname{sgn} \sigma$ of $\sigma \in S_n$ is the real number $1$ or $-1$. In a formula between elements of $R$, $\operatorname{sgn} \sigma$ means the element $1$ of $R$ if the sign is $1$, and the element $-1$ of $R$ if the sign is $-1$. Since $(-1)(-1) = 1$ in $R$ too, $\operatorname{sgn}(\sigma\pi) = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \pi$ still holds with this reading.

The following hold. Here $\Delta : M_{n \times n}(R) \to R$ is a function and $A, B \in M_{n \times n}(R)$.

1. (Rearranging rows) Let $\Delta$ satisfy (i) and (ii), and let $f : \{1, \dots, n\} \to \{1, \dots, n\}$ be a function. If $f \in S_n$, then $\Delta(A[f, i_n]) = \operatorname{sgn} f \cdot \Delta(A)$; if $f$ is not injective, then $\Delta(A[f, i_n]) = 0$.
2. (Expanding combinations of rows) Let $\Delta$ satisfy (i). Let $N$ be a natural number, $C \in M_{n \times N}(R)$, $D \in M_{N \times n}(R)$, and let $\mathcal{F}$ be the set of all functions from $\{1, \dots, n\}$ to $\{1, \dots, N\}$. Then
   $$
   \begin{aligned}
   \Delta(CD) = \sum_{f \in \mathcal{F}} &c_{1,f(1)} \cdots c_{n,f(n)} \\
   &\cdot \Delta(D[f, i_n]).
   \end{aligned}
   $$
3. (Leibniz formula and uniqueness)
   $$
   \begin{aligned}
   &\det A \\
   &\ = \sum_{\sigma \in S_n} \operatorname{sgn} \sigma \cdot a_{1,\sigma(1)} \cdots a_{n,\sigma(n)}.
   \end{aligned}
   $$
   If $\Delta$ satisfies (i) and (ii), then $\Delta(A) = \det A \cdot \Delta(I_n)$. In particular $\det$ is the only $n \times n$ determinant function over $R$.
4. (Transpose) $\det A^T = \det A$.
5. (Columns) Let $q \in \{1, \dots, n\}$.
   - (i) If $A$, $B$, $C \in M_{n \times n}(R)$ agree in every column except the $q$th, and the $q$th column of $C$ is $\alpha \mathbf{a}_q + \beta \mathbf{b}_q$ with $\alpha, \beta \in R$, then $\det C = \alpha \det A + \beta \det B$.
   - (ii) If $A$ has a column all of whose values are $0$, or two equal columns with different indices, then $\det A = 0$. Adding to the $q$th column of $A$ a linear combination of the other columns does not change the determinant.
   - (iii) If $\sigma, \tau \in S_n$, then $\det A[\sigma, \tau] = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \tau \cdot \det A$. In particular, interchanging two columns multiplies the determinant by $-1$. If at least one of the functions $\sigma, \tau : \{1, \dots, n\} \to \{1, \dots, n\}$ is not injective, then $\det A[\sigma, \tau] = 0$.
6. (Product) $\det(AB) = \det A \cdot \det B$. Hence if $P \in M_{n \times n}(R)$ is invertible, then $\det P$ is a unit of $R$, $\det(P^{-1}) = (\det P)^{-1}$, and $\det(P^{-1}AP) = \det A$.
7. (Expansion along rows and columns) If $n \ge 2$ and $p, q \in \{1, \dots, n\}$, then
   $$
   \begin{aligned}
   \det A &= \sum_{j=1}^{n} (-1)^{j+q} a_{j,q} \det A^{(j,q)} \\
   &= \sum_{k=1}^{n} (-1)^{p+k} a_{p,k} \det A^{(p,k)}.
   \end{aligned}
   $$
8. (Block triangular matrices) Let $m$ be a natural number, $A \in M_{m \times m}(R)$, $D \in M_{n \times n}(R)$, and let $M \in M_{(m+n) \times (m+n)}(R)$ satisfy $m_{j,k} = a_{j,k}$ for $j, k \in \{1, \dots, m\}$ and $m_{m+j,m+k} = d_{j,k}$ for $j, k \in \{1, \dots, n\}$. If $m_{m+j,k} = 0$ for all $j \in \{1, \dots, n\}$, $k \in \{1, \dots, m\}$, or $m_{j,m+k} = 0$ for all $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$, then $\det M = \det A \cdot \det D$.

The ring $R$ need not be a field or an integral domain. Even if $R$ has zero divisors, (1)–(8) hold as stated.
:::

## 직관

정역 위의 행렬식은 분수체로 옮겨 다룰 수 있었습니다. 체 위에서 아는 등식을 분수체에서 쓰고 되돌아오면 되었기 때문입니다. $\mathbb{Z}_6$처럼 영인자가 있는 환은 체 안에 넣을 수 없으므로 이 길이 막힙니다. 그래서 이 항목은 나눗셈도 행 소거도 쓰지 않고, 행마다 선형이라는 성질만으로 처음부터 다시 증명합니다.

열쇠는 (2)입니다. $CD$의 각 행은 $D$의 행들의 결합입니다. $\Delta$가 행마다 선형이면 이 결합을 한 행씩 펼 수 있습니다. 다 펴고 나면 "첫째 행에서 $D$의 몇 번째 행을 골랐는가, 둘째 행에서는 몇 번째를 골랐는가"를 적은 함수 $f$마다 항이 하나씩 남습니다.

같은 행을 두 번 고른 $f$의 항은 조건 (ii) 때문에 사라집니다. $N = n$이면 남는 $f$는 치환뿐이고, 고른 행을 제자리로 돌려놓는 데 드는 맞바꿈의 횟수가 부호를 정합니다. $D = I_n$으로 두면 라이프니츠 공식이 되고, 이 식은 $\Delta$가 $I_n$에서 갖는 값 말고는 $\Delta$에 대해 아무것도 묻지 않습니다. 조건 (i), (ii)를 만족하는 함수가 $\det$의 상수배뿐인 까닭입니다.

이 유일성이 나머지를 쉽게 만듭니다. 곱 공식을 보이려면 $X$에 $\det(XB)$를 대응시키는 함수가 두 조건을 만족하는지만 보면 됩니다. 만족한다면 그 함수는 $\det X$의 상수배이고, 상수는 $X = I_n$을 넣은 값 $\det B$입니다.

## 증명

:::idea
(1)은 치환을 호환의 곱으로 쓰고 맞바꿈을 되풀이한다. (2)는 $CD$의 행을 첫째 행부터 하나씩 펴는 귀납이다. (2)에 $C = A$, $D = I_n$을 넣고 (1)을 쓰면 (3)이고, 나머지는 (3)에서 나온다. (4)는 치환을 그 역으로 바꾸어 더하고, (6)과 (8)은 유일성을 쓴다.
:::

:::hint
$\{1, \dots, n\}$에서 자기 자신으로의 함수는 단사이면 전단사이다. 그래서 (2)의 $f$ 가운데 치환이 아닌 것은 같은 행을 두 번 고른다.
:::

:::hint
(8)의 $M$은 $A$의 행에 대해서는 선형이 아니다. $A$의 한 행을 바꾸어도 그 오른쪽에 붙은 성분은 그대로이기 때문이다. $A$의 열에 대해서는 어떠한지 본다.
:::

:::proof
[[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]를 "행렬식 함수 항목", [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 "합 항목", [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 "곱 항목"이라 부른다. 곱 항목의 (2)의 (i)에 의해 $c_1 \cdots c_n = \prod_{j \in \{1, \dots, n\}} c_j$이다.

**(가) 치환이 아닌 함수.** 함수 $f : \{1, \dots, n\} \to \{1, \dots, n\}$이 단사이면 치환이다. $f$의 치역은 $\{1, \dots, n\}$과 전단사로 맞물려 원소를 $n$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\{1, \dots, n\}$ 전체이기 때문이다.

**(1)의 증명.** $f$가 단사가 아니면 $f(j) = f(k)$인 $j \ne k$가 있고, $A[f, i_n]$의 $j$번째 행과 $k$번째 행은 둘 다 $A$의 $f(j)$번째 행이므로 조건 (ii)에 의해 값은 $0$이다.

$f \in S_n$이라 하자. [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $f = \tau_1 \cdots \tau_r$인 [[cycle-permutation|호환]] $\tau_1, \dots, \tau_r$($r \ge 0$)이 있다. 치환의 부호의 (1), (4)에 의해 $\operatorname{sgn} f$는 $-1$을 $r$번 곱한 것이다. $r$에 대한 귀납으로 $\Delta(A[f, i_n]) = (-1)^r \Delta(A)$를 보인다. $r = 0$이면 $f = i_n$이고 $A[i_n, i_n] = A$이다. $r \ge 1$이라 하고 $g = \tau_1 \cdots \tau_{r-1}$, $\tau_r = (j\ k)$라 하자. $f = g \circ \tau_r$이므로 $A[f, i_n]$의 $l$번째 행은 $A$의 $g(\tau_r(l))$번째 행, 곧 $A[g, i_n]$의 $\tau_r(l)$번째 행이다. 따라서 $A[f, i_n]$은 $A[g, i_n]$의 $j$번째 행과 $k$번째 행을 맞바꾼 행렬이고, 행렬식 함수 항목의 (2)의 (i)과 귀납 가정에 의해 $\Delta(A[f, i_n]) = -\Delta(A[g, i_n]) = (-1)^r \Delta(A)$이다.

**(2)의 증명.** $D$의 $t$번째 행을 $d_t \in R^n$이라 하자. 환 위의 행렬의 곱과 전치의 (5)의 (iv)와 (1), (5)의 (ii)에 의해 $CD$의 $j$번째 행은 $\sum_{t=1}^{N} c_{j,t} d_t$이다.

$0 \le q \le n$인 정수 $q$마다 $\{1, \dots, q\}$에서 $\{1, \dots, N\}$으로의 함수 전체의 집합을 $\mathcal{F}_q$라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한집합이다. $f \in \mathcal{F}_q$이면 $j \le q$인 $j$번째 행이 $d_{f(j)}$이고 $j > q$인 $j$번째 행이 $CD$의 $j$번째 행인 $n \times n$ 행렬을 $M_f$라 하고, $c_f = \prod_{j \in \{1, \dots, q\}} c_{j,f(j)}$라 하자. $q$에 대한 귀납으로
$$
\Delta(CD) = \sum_{f \in \mathcal{F}_q} c_f\, \Delta(M_f)
$$
를 보인다. $q = 0$이면 $\mathcal{F}_0 = \{\emptyset\}$이고, $c_\emptyset$은 빈 곱 $1$, $M_\emptyset = CD$이다.

$q < n$이고 $q$에서 성립한다고 하자. $f \in \mathcal{F}_q$이면 $M_f$의 $q + 1$번째 행은 $\sum_{t=1}^{N} c_{q+1,t} d_t$이다. $t \in \{1, \dots, N\}$에 대하여 $\{1, \dots, q\}$에서 $f$와 같고 $q + 1$에서 값이 $t$인 $\mathcal{F}_{q+1}$의 원소를 $f_t$라 하면, $M_f$의 $q + 1$번째 행을 $d_t$로 바꾼 행렬은 $M_{f_t}$이다. 행렬식 함수 항목의 (1)의 (iii)에 의해 $\Delta(M_f) = \sum_{t=1}^{N} c_{q+1,t} \Delta(M_{f_t})$이고, 곱 항목의 (6)의 (i)에 의해 $c_f\, c_{q+1,t} = c_{f_t}$이다. 함수의 개수와 멱집합의 원소의 개수의 (2)에 의해 $(f, t)$에 $f_t$를 대응시키는 함수 $\mathcal{F}_q \times \{1, \dots, N\} \to \mathcal{F}_{q+1}$은 전단사이므로, 합 항목의 (9)와 (3)에 의해
$$
\begin{aligned}
\Delta(CD) &= \sum_{f \in \mathcal{F}_q} \sum_{t=1}^{N} c_{f_t} \Delta(M_{f_t}) \\
&= \sum_{g \in \mathcal{F}_{q+1}} c_g\, \Delta(M_g)
\end{aligned}
$$
이다. $q = n$이면 $\mathcal{F}_n = \mathcal{F}$이고 $M_f = D[f, i_n]$이므로 (2)이다.

**(3)의 증명.** $\Delta$가 (i), (ii)를 만족한다고 하자. $A = AI_n$이므로 (2)에 $N = n$, $C = A$, $D = I_n$을 넣는다. (가)와 (1)에 의해 치환이 아닌 $f$의 항은 $0$이고, $f \in S_n$이면 $\Delta(I_n[f, i_n]) = \operatorname{sgn} f \cdot \Delta(I_n)$이다. 합 항목의 (7)의 (iii)에 의해 치환에 대한 합만 남기고 (6)의 (i)로 $\Delta(I_n)$을 묶어 내면
$$
\begin{aligned}
&\Delta(A) = \\
&\ \Bigl(\sum_{\sigma \in S_n} \operatorname{sgn} \sigma \cdot a_{1,\sigma(1)} \cdots a_{n,\sigma(n)}\Bigr) \Delta(I_n)
\end{aligned}
$$
이다. 행렬식 함수 항목의 (4)에 의해 $\det$는 (i), (ii)를 만족하고 $\det I_n = 1$이므로 $\Delta = \det$로 두면 첫 식을 얻는다. 그것을 위의 식에 넣으면 $\Delta(A) = \det A \cdot \Delta(I_n)$이다. $\Delta$가 행렬식 함수이면 $\Delta(I_n) = 1$이므로 $\Delta = \det$이다.

**(4)의 증명.** (3)에 의해 $\det A^T = \sum_{\sigma \in S_n} \operatorname{sgn} \sigma \prod_{j \in \{1, \dots, n\}} a_{\sigma(j),j}$이다. $\sigma \in S_n$이면 곱 항목의 (3)에서 전단사 $\sigma^{-1}$로 옮겨 $\prod_j a_{\sigma(j),j} = \prod_k a_{k,\sigma^{-1}(k)}$이고, 치환의 부호의 (3)에 의해 $\operatorname{sgn} \sigma = \operatorname{sgn}(\sigma^{-1})$이다. $\sigma$에 $\sigma^{-1}$을 대응시키는 함수는 $S_n$에서 $S_n$으로의 전단사이므로 합 항목의 (3)에 의해
$$
\begin{aligned}
\det A^T &= \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma^{-1}) \prod_{k} a_{k,\sigma^{-1}(k)} \\
&= \sum_{\pi \in S_n} \operatorname{sgn} \pi \prod_{k} a_{k,\pi(k)}
\end{aligned}
$$
이고 오른쪽은 $\det A$이다($k$는 $\{1, \dots, n\}$에서 움직인다).

**(5)의 증명.** 환 위의 행렬의 곱과 전치의 (5)의 (ii)에 의해 $A$의 $k$번째 열은 $A^T$의 $k$번째 행이다. (4)에 의해 $\det A = \det A^T$이므로 (i)과 (ii)는 행렬식 함수 항목의 (4)와 그 (1)의 (i), (2)의 (ii)를 전치행렬에 쓴 것이다. (iii) 소행렬식과 소행렬식 아이디얼의 (7)에 의해 $(A[i_n, \tau])^T = A^T[\tau, i_n]$이므로, (1)과 (4)에 의해 $\det A[i_n, \tau]$는 $\tau \in S_n$이면 $\operatorname{sgn} \tau \cdot \det A$이고 $\tau$가 단사가 아니면 $0$이다. $A[\sigma, \tau] = (A[i_n, \tau])[\sigma, i_n]$이므로 (1)을 한 번 더 쓴다. 두 열을 맞바꾸는 것은 $\sigma = i_n$이고 $\tau$가 호환인 경우이다.

**(6)의 증명.** $X \in M_{n \times n}(R)$에서 값이 $\det(XB)$인 함수를 $\Delta$라 하자. $X$의 $j$번째 행이 $u$이면 $XB$의 $j$번째 행은 $B^Tu$이다(환 위의 행렬의 곱과 전치의 (5)의 (iv)). 그 항목의 (2)에 의해 $B^T(\alpha u + \beta v) = \alpha B^Tu + \beta B^Tv$이고, $X$의 두 행이 같으면 $XB$의 그 두 행도 같으므로, $\det$가 조건 (i), (ii)를 만족하는 데에서 $\Delta$도 (i), (ii)를 만족한다. $\Delta(I_n) = \det B$이므로 (3)에 의해 $\det(AB) = \det A \cdot \det B$이다.

$P$가 가역이면 $\det P \cdot \det(P^{-1}) = \det I_n = 1$이고 $R$는 가환이므로 $\det P$는 가역원이고 그 역원은 $\det(P^{-1})$이다. 또 $\det(P^{-1}AP) = \det(P^{-1}) \det A \det P = \det A$이다.

**(7)의 증명.** $\tau(1) = q$이고 $l \in \{1, \dots, n - 1\}$에서 $\tau(l + 1) = s_q(l)$인 함수 $\tau$를 생각하자($s_q$는 가환환 위의 행렬식의 함수). $q = 1$이면 $\tau = i_n$이다. $q \ge 2$이면 $\tau$는 $1$을 $q$로, $2 \le l \le q$인 $l$을 $l - 1$로 보내고 나머지를 그대로 두므로 길이 $q$인 순환치환 $(q\ \ q - 1\ \ \cdots\ \ 1)$이다. 어느 경우에나 치환의 부호의 (4)에 의해 $\operatorname{sgn} \tau = (-1)^{q-1}$이다. $A' = A[i_n, \tau]$의 $(j, 1)$ 성분은 $a_{j,q}$이고, 가환환 위의 행렬식의 (1)의 (i)에 의해 $(A')^{(j,1)}$의 $(i, l)$ 성분은 $a'_{s_j(i), l+1} = a_{s_j(i), s_q(l)}$이므로 $(A')^{(j,1)} = A^{(j,q)}$이다. (5)의 (iii)과 첫째 열 전개에 의해
$$
\begin{aligned}
\det A &= (-1)^{q-1} \det A' \\
&= (-1)^{q-1} \sum_{j=1}^{n} (-1)^{j+1} \\
&\qquad\quad \cdot a_{j,q} \det A^{(j,q)}
\end{aligned}
$$
이고 $(-1)^{q-1}(-1)^{j+1} = (-1)^{j+q}$이다. 이것이 첫 등식이다. 소행렬식과 소행렬식 아이디얼의 (8), (7)에 의해 $(A^T)^{(k,p)} = (A^{(p,k)})^T$이므로, 첫 등식을 $A^T$의 $p$번째 열에 쓰고 (4)를 쓰면 둘째 등식이다.

**(8)의 증명.** 먼저 왼쪽 아래의 성분 $m_{m+j,k}$가 모두 $0$이라 하자. $X \in M_{m \times m}(R)$마다 $M$에서 $j, k \le m$인 $(j, k)$ 성분을 $x_{k,j}$로 바꾼 행렬을 $M_X$라 하고 $\Delta(X) = \det M_X$라 하자. $M_X$의 $k$번째 열($k \le m$)은 처음 $m$개의 성분이 $X$의 $k$번째 행이고 나머지 성분이 $0$이다. 따라서 (5)의 (i), (ii)에 의해 $\Delta$는 $M_{m \times m}(R)$ 위에서 조건 (i), (ii)를 만족한다. $M = M_{A^T}$이므로 (3)과 (4)에 의해 $\det M = \det A^T \cdot \Delta(I_m) = \det A \cdot \det M_{I_m}$이다.

$\det M_{I_m} = \det D$를 $m$에 대한 귀납으로 보인다. $M_{I_m}$의 첫째 열은 $e_1$이므로 행렬식 함수 항목의 (5)의 (i)에 의해 $\det M_{I_m} = \det (M_{I_m})^{(1,1)}$이다. $m = 1$이면 $(M_{I_1})^{(1,1)} = D$이다. $m \ge 2$이면 $(M_{I_m})^{(1,1)}$은 왼쪽 위가 $I_{m-1}$, 오른쪽 아래가 $D$이고 왼쪽 아래가 모두 $0$인 같은 꼴의 행렬이므로 귀납 가정에 의해 그 행렬식은 $\det D$이다.

오른쪽 위의 성분 $m_{j,m+k}$가 모두 $0$이면, $M^T$는 $A^T$와 $D^T$에 대한 앞의 꼴이므로 (4)에 의해 $\det M = \det M^T = \det A^T \cdot \det D^T = \det A \cdot \det D$이다.
:::

## 예시와 반례

:::example[3 × 3 행렬의 라이프니츠 공식]
$S_3$의 원소는 항등치환, 호환 셋, 길이 $3$인 순환치환 둘입니다. 부호는 차례로 $1$, $-1$, $1$이므로 (3)은
$$
\begin{aligned}
\det A ={} &a_{1,1}a_{2,2}a_{3,3} + a_{1,2}a_{2,3}a_{3,1} \\
&+ a_{1,3}a_{2,1}a_{3,2} \\
&- a_{1,2}a_{2,1}a_{3,3} \\
&- a_{1,3}a_{2,2}a_{3,1} \\
&- a_{1,1}a_{2,3}a_{3,2}
\end{aligned}
$$
입니다. $\mathbb{Z}_6$([[ring-examples|환의 예]]의 (3)) 위의
$$
A = \begin{pmatrix} [1] & [2] & [0] \\ [0] & [3] & [1] \\ [2] & [0] & [5] \end{pmatrix}
$$
에서는 처음 두 항 $[1][3][5] = [15]$와 $[2][1][2] = [4]$만 $[0]$이 아닐 수 있고, 나머지 네 항에는 $[0]$이 곱해집니다. 따라서 $\det A = [19] = [1]$입니다([[integers-modulo-n|법 n의 정수]]).
:::

:::example[둘째 열을 따르는 전개]
정수 행렬 $A = \begin{pmatrix} 2 & 0 & 1 \\ 5 & 3 & 4 \\ 1 & 0 & 2 \end{pmatrix}$의 둘째 열에는 $0$이 아닌 성분이 하나뿐입니다. (7)에 $q = 2$를 넣으면
$$
\begin{aligned}
\det A &= (-1)^{2+2} \cdot 3 \cdot \det \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} \\
&= 3 \cdot 3 = 9
\end{aligned}
$$
입니다. 첫째 열을 따라 전개해도 $2 \cdot 6 - 5 \cdot 0 + 1 \cdot (-3) = 9$로 같습니다.
:::

:::counterexample[행렬식이 [0]이 아닌 두 행렬의 곱]
$\mathbb{Z}_6$ 위에서 $A = \operatorname{diag}([1], [2])$, $B = \operatorname{diag}([1], [3])$이라 합시다. $\det A = [2]$, $\det B = [3]$은 둘 다 $[0]$이 아니지만 $AB = \operatorname{diag}([1], [0])$이고 $\det(AB) = [0]$입니다. 곱 공식 $[2][3] = [0]$은 여전히 맞습니다. 깨지는 것은 "$\det(AB) = 0$이면 $\det A = 0$이거나 $\det B = 0$"이라는 추론이고, 이 추론에는 $R$가 정역이라는 가정이 필요합니다.
:::

:::counterexample[행렬식은 덧셈을 보존하지 않을 수 있다]
정수 위에서 $A = \operatorname{diag}(1, 0)$, $B = \operatorname{diag}(0, 1)$이면 $\det A + \det B = 0$이지만 $\det(A + B) = \det I_2 = 1$입니다. 조건 (i)의 선형성은 나머지 행이 모두 같을 때 한 행에 대한 것입니다.
:::

## 확인 질문

:::check[R에서 1 = −1이면 라이프니츠 공식은 어떤 꼴이 되나요?]
**답.** 모든 $\sigma$에서 $\operatorname{sgn} \sigma$가 $R$의 원소 $1$로 읽히므로 $\det A = \sum_{\sigma \in S_n} a_{1,\sigma(1)} \cdots a_{n,\sigma(n)}$입니다. $\mathbb{Z}_2$가 그런 환입니다. 이때도 같은 두 행이 있으면 $\det A = 0$입니다. 같은 값이 두 번씩 더해지고 $1 + 1 = 0$이기 때문입니다.
:::

:::check[Δ가 조건 (i), (ii)를 만족하고 Δ(Iₙ) = 0이면 Δ는 어떤 함수인가요?]
**답.** (3)에 의해 모든 $A$에서 $\Delta(A) = \det A \cdot 0 = 0$이므로 값이 모두 $0$인 함수입니다. $\Delta(I_n)$이 $0$이 아니어도 $\Delta$가 모든 값을 가질 수 있는 것은 아닙니다. $\mathbb{Z}_6$에서 $\Delta(A) = [3]\det A$의 값은 $[0]$과 $[3]$뿐입니다.
:::

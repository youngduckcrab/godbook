---
title: 환 위의 행렬의 곱과 전치
title_en: Matrix Product and Transpose over a Ring
aliases: [R 위의 행렬의 곱, 가환환 위의 행렬 곱, 복소 행렬의 곱, matrix multiplication over a commutative ring]
kind: theorem
field: linear-algebra
msc: ["15B33"]
level: undergrad
summary: 단위원을 갖는 가환환 위의 행렬과 열의 곱, 두 행렬의 곱, 전치행렬을 성분의 합으로 정의하고, 열로 본 곱, 선형성, 결합법칙과 분배법칙, 단위행렬, 곱의 전치, 곱의 행을 전치로 나타내는 규칙, 환 준동형으로 성분마다 옮긴 행렬의 곱을 증명한다. 실수의 경우 선형대수 강의의 곱과 전치와 같다.
requires: [set, function, finite-set, recursion-theorem, group, group-homomorphism, ring, ring-basic-properties, ring-examples, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, matrix-over-a-ring, matrix, matrix-vector-product, matrix-product, transpose, complex-number, complex-field, complex-conjugate]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 3.2절 Linear transformations Fⁿ → Fᵐ. Matrix–column multiplication, pp.13–15; 1장 5.1절 Definition of the matrix multiplication, p.19; 5.3절 Properties of matrix multiplication, pp.21–22; 5.4절 Transposed matrices and multiplication, p.22; 6.1절 Identity transformation and identity matrix, p.24; 1장 5절 연습문제 5.5, 5.7, p.23–24"
    checked: original
    note: "출처는 행렬과 열의 곱을 '열에 좌표를 곱하는 규칙' Ax = Σ x_k a_k 로 정하고(p.14), 손으로 계산할 때는 결과의 성분을 행과 열로 하나씩 계산하는 규칙이 편하다고 적는다(p.15). 이 항목은 거꾸로 성분의 합 (Ax)_j = Σ_k a_{j,k} x_k 로 정의하고 열 규칙을 (1)로 증명한다. 출처는 두 행렬의 곱을 'B 의 각 열에 A 를 곱한 열을 모은 행렬'로 정하고 성분 공식 (AB)_{j,k} = Σ_l a_{j,l} b_{l,k} 를 적으며, 곱은 A 가 m × n, B 가 n × r 일 때만 정의된다고 적는다(p.19). 이 항목은 성분 공식을 정의로 하고 열의 꼴을 (1)로 증명한다. 출처는 결합법칙, 분배법칙, 스칼라를 꺼내는 법칙을 적고 이 성질들은 증명하기 쉽고 선형사상의 대응하는 성질을 증명하면 따라 나온다고 적는다(pp.21–22). 이 항목은 성분이 체가 아닌 가환환의 원소인 행렬도 다루므로 선형사상을 거치지 않고, 결합법칙은 (3)의 (AB)x = A(Bx) 를 이중 합의 순서 바꾸기로 증명한 뒤 열마다 비교해 얻는다. 출처는 전치를 정의하고 행과 열의 규칙을 살펴보면 (AB)ᵀ = BᵀAᵀ 임을 알 수 있다고 적는다(p.22). 이 항목의 (5)가 그 증명이고 R 의 곱셈의 교환법칙을 쓴다. (5)의 '곱의 j 번째 행은 Bᵀ 에 A 의 j 번째 행을 곱한 것' 은 출처 p.19 의 행과 열의 규칙을 전치로 다시 적은 것이다. 단위행렬과의 곱 AI = A, IA = A 는 출처 6.1절(p.24)이 'Clearly' 를 붙여 적는다. 반례 '곱이 영행렬인데 순서를 바꾼 곱은 영행렬이 아닌 복소 행렬' 은 출처 연습문제 5.5(p.23, AB = 0 이지만 BA ≠ 0 인 두 사상)와 같은 발상이다. 확인 질문 '$\\mathbb{Z}_2$ 위의 $2 \\times 2$ 행렬 $A$의 모든 성분이 $[1]$이면 $AA$는 무엇인가?' 는 출처 연습문제 5.7(p.24, A² = 0 인 영이 아닌 행렬)과 같은 결론을 묻는다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, I Complex Vector Spaces, I.2 Complex Representations 의 example, src/jc/jc1.tex:341–364"
    checked: original
    note: "출처는 복소 행렬의 곱도 실행렬의 곱과 같은 규칙으로 하되 계산이 늘어날 뿐이라며 2 × 2 복소 행렬 두 개의 곱을 계산한다. 이 항목은 성분이 가환환의 원소인 경우에 곱을 한 번에 정의한다. 예시 '복소 행렬의 곱과 켤레' 는 출처의 예처럼 2 × 2 복소 행렬의 곱을 계산하는 같은 종류의 계산이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자 확인(출처 주장 표본 대조, n·m 경계, C-선형이 아닌 켤레 예). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$R$가 단위원을 갖는 가환환이고, $R^n$, $M_{m \times n}(R)$, 성분 $a_{j,k}$, $k$번째 열 $\mathbf{a}_k$, 행, 덧셈과 스칼라배, 영행렬 $O$, 단위행렬 $I_n$, $e_k$, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이라 하자. 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 아래에서 $m$, $n$, $r$, $s$는 자연수이다.

**행렬과 열의 곱.** $A \in M_{m \times n}(R)$와 $x \in R^n$에 대하여 $A$와 $x$의 **곱** $Ax$를 모든 $j \in \{1, \dots, m\}$에서
$$
(Ax)_j = \sum_{k=1}^{n} a_{j,k} x_k
$$
인 $R^m$의 원소로 정한다.

**행렬의 곱.** $A \in M_{m \times n}(R)$와 $B \in M_{n \times r}(R)$에 대하여 $A$와 $B$의 **곱** $AB$를 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, r\}$에서
$$
(AB)_{j,k} = \sum_{l=1}^{n} a_{j,l} b_{l,k}
$$
인 $M_{m \times r}(R)$의 원소로 정한다. $A$의 열의 개수와 $B$의 행의 개수가 다르면 곱 $AB$를 정의하지 않는다(개수는 [[matrix-over-a-ring|환 위의 행렬]]의 (5)에 의해 행렬마다 하나로 정해진다).

**전치.** $A \in M_{m \times n}(R)$의 **전치행렬** $A^T$는 모든 $k \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$에서 $(A^T)_{k,j} = a_{j,k}$인 $M_{n \times m}(R)$의 원소이다.

다음이 성립한다. $A, D \in M_{m \times n}(R)$, $B, B' \in M_{n \times r}(R)$, $C \in M_{r \times s}(R)$, $x, y \in R^n$, $c \in R$이다.

1. (열로 본 곱) $Ax = \sum_{k=1}^{n} x_k \mathbf{a}_k$이다. 오른쪽은 덧셈군 $R^m$에서의 합이다. 특히 $k \in \{1, \dots, n\}$이면 $Ae_k = \mathbf{a}_k$이고, $I_n x = x$이다. $AB$의 $k$번째 열은 $A\mathbf{b}_k$이다.
2. (선형성) $A(x + y) = Ax + Ay$, $A(cx) = c(Ax)$, $(A + D)x = Ax + Dx$, $(cA)x = c(Ax)$이다. 또 $A = D$인 것은 정확히 모든 $x \in R^n$에서 $Ax = Dx$일 때이다.
3. (결합법칙) 모든 $z \in R^r$에서 $(AB)z = A(Bz)$이다. 또 $(AB)C = A(BC)$이다.
4. (분배법칙, 스칼라, 단위행렬, 영행렬) $A(B + B') = AB + AB'$, $(A + D)B = AB + DB$, $(cA)B = c(AB) = A(cB)$, $I_m A = A = A I_n$이다. 영행렬과의 곱은 영행렬이다. 곧 $AO = O$, $OB = O$이다.
5. (전치)
   - (i) $(A^T)^T = A$, $(A + D)^T = A^T + D^T$, $(cA)^T = cA^T$, $I_n^T = I_n$이다.
   - (ii) $A^T$의 $j$번째 열은 $A$의 $j$번째 행이고, $A^T$의 $k$번째 행은 $A$의 $k$번째 열 $\mathbf{a}_k$이다.
   - (iii) $(AB)^T = B^T A^T$이다.
   - (iv) (곱의 행) $j \in \{1, \dots, m\}$이고 $u$가 $A$의 $j$번째 행이면 $AB$의 $j$번째 행은 $B^T u$이다.
6. (성분마다 옮긴 행렬의 곱) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 [[ring-homomorphism|환 준동형]]이면 $\varphi(Ax) = \varphi(A)\varphi(x)$, $\varphi(AB) = \varphi(A)\varphi(B)$이다. 또 함수 $\varphi : R \to S$이기만 하면 $\varphi(A^T) = \varphi(A)^T$이다. 특히 실행렬 $A$, $B$와 $x \in \mathbb{R}^n$에 대하여 $\iota(AB) = \iota(A)\iota(B)$, $\iota(Ax) = \iota(A)\iota(x)$, $\iota(A^T) = \iota(A)^T$이고, 복소 행렬 $M \in M_{m \times n}(\mathbb{C})$, $N \in M_{n \times r}(\mathbb{C})$와 $z \in \mathbb{C}^n$에 대하여 $\overline{MN} = \overline{M}\,\overline{N}$, $\overline{Mz} = \overline{M}\,\overline{z}$, $\overline{M^T} = \overline{M}^T$이다(기호는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)).
7. (실수의 경우) $R = \mathbb{R}$이면 $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 $Ax$와 같고, $AB$는 [[matrix-product|행렬의 곱]]의 $AB$와 같으며, $A^T$는 [[transpose|전치행렬]]의 $A^T$와 같다. 따라서 [[ring-examples|환의 예]]의 (5)의 환 $M_n(\mathbb{R})$의 곱은 이 항목의 곱이다.
:::

:::english
Let $R$ be a commutative ring with unity, and let $R^n$, $M_{m \times n}(R)$, the entries $a_{j,k}$, the $k$-th column $\mathbf{a}_k$, rows, addition and scalar multiplication, the zero matrix $O$, the identity matrix $I_n$, $e_k$ and the entrywise transported matrix $\varphi(A)$ be as in the entry on matrices over a ring. The summation sign $\sum$ is that of the entry on finite sums in a ring. Below, $m$, $n$, $r$, $s$ are natural numbers.

**Product of a matrix and a sequence.** For $A \in M_{m \times n}(R)$ and $x \in R^n$, the **product** $Ax$ of $A$ and $x$ is the element of $R^m$ with
$$
(Ax)_j = \sum_{k=1}^{n} a_{j,k} x_k
$$
for every $j \in \{1, \dots, m\}$.

**Product of matrices.** For $A \in M_{m \times n}(R)$ and $B \in M_{n \times r}(R)$, the **product** $AB$ of $A$ and $B$ is the element of $M_{m \times r}(R)$ with
$$
(AB)_{j,k} = \sum_{l=1}^{n} a_{j,l} b_{l,k}
$$
for every $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, r\}$. If the number of columns of $A$ differs from the number of rows of $B$, the product $AB$ is not defined (these numbers are determined by each matrix by (5) of the entry on matrices over a ring).

**Transpose.** The **transpose** $A^T$ of $A \in M_{m \times n}(R)$ is the element of $M_{n \times m}(R)$ with $(A^T)_{k,j} = a_{j,k}$ for every $k \in \{1, \dots, n\}$ and $j \in \{1, \dots, m\}$.

The following hold, where $A, D \in M_{m \times n}(R)$, $B, B' \in M_{n \times r}(R)$, $C \in M_{r \times s}(R)$, $x, y \in R^n$ and $c \in R$.

1. (Product by columns) $Ax = \sum_{k=1}^{n} x_k \mathbf{a}_k$, where the right side is a sum in the additive group $R^m$. In particular $Ae_k = \mathbf{a}_k$ for $k \in \{1, \dots, n\}$, and $I_n x = x$. The $k$-th column of $AB$ is $A\mathbf{b}_k$.
2. (Linearity) $A(x + y) = Ax + Ay$, $A(cx) = c(Ax)$, $(A + D)x = Ax + Dx$ and $(cA)x = c(Ax)$. Moreover $A = D$ exactly when $Ax = Dx$ for every $x \in R^n$.
3. (Associativity) $(AB)z = A(Bz)$ for every $z \in R^r$. Moreover $(AB)C = A(BC)$.
4. (Distributivity, scalars, identity, zero) $A(B + B') = AB + AB'$, $(A + D)B = AB + DB$, $(cA)B = c(AB) = A(cB)$ and $I_m A = A = A I_n$. A product with a zero matrix is a zero matrix: $AO = O$ and $OB = O$.
5. (Transpose)
   - (i) $(A^T)^T = A$, $(A + D)^T = A^T + D^T$, $(cA)^T = cA^T$ and $I_n^T = I_n$.
   - (ii) The $j$-th column of $A^T$ is the $j$-th row of $A$, and the $k$-th row of $A^T$ is the $k$-th column $\mathbf{a}_k$ of $A$.
   - (iii) $(AB)^T = B^T A^T$.
   - (iv) (Rows of a product) If $j \in \{1, \dots, m\}$ and $u$ is the $j$-th row of $A$, then the $j$-th row of $AB$ is $B^T u$.
6. (Products of entrywise transported matrices) If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism, then $\varphi(Ax) = \varphi(A)\varphi(x)$ and $\varphi(AB) = \varphi(A)\varphi(B)$. For any function $\varphi : R \to S$, $\varphi(A^T) = \varphi(A)^T$. In particular, for real matrices $A$, $B$ and $x \in \mathbb{R}^n$, $\iota(AB) = \iota(A)\iota(B)$, $\iota(Ax) = \iota(A)\iota(x)$ and $\iota(A^T) = \iota(A)^T$; for complex matrices $M \in M_{m \times n}(\mathbb{C})$, $N \in M_{n \times r}(\mathbb{C})$ and $z \in \mathbb{C}^n$, $\overline{MN} = \overline{M}\,\overline{N}$, $\overline{Mz} = \overline{M}\,\overline{z}$ and $\overline{M^T} = \overline{M}^T$ (notation of (8) of the entry on matrices over a ring).
7. (The real case) If $R = \mathbb{R}$, then $Ax$ is the $Ax$ of the entry on the matrix–vector product, $AB$ is the $AB$ of the entry on the matrix product, and $A^T$ is the $A^T$ of the entry on the transpose. Hence the product of the ring $M_n(\mathbb{R})$ of (5) of the entry on examples of rings is the product of this entry.
:::

## 직관

행렬의 곱은 "$A$의 $j$번째 행과 $B$의 $k$번째 열을 자리마다 곱해 더한다"는 규칙이고, 이 규칙에 쓰이는 것은 성분끼리의 곱과 합뿐입니다. 그래서 성분이 실수가 아니어도 곱할 수 있고, 증명도 성분의 계산으로 합니다. 출처는 결합법칙 같은 성질이 선형사상의 성질에서 따라 나온다고 적지만, 성분이 체가 아닌 가환환의 원소이면 그 위의 벡터공간이 없으므로 이 항목은 이중 합의 순서를 바꾸는 계산으로 증명합니다.

$R$가 가환환이라는 가정은 스칼라를 곱의 오른쪽 인자 안으로 넣는 $A(cB) = c(AB)$나 전치가 곱의 순서를 뒤집는 $(AB)^T = B^T A^T$ 같은 곳에서, 성분마다 $ab = ba$로 바꾸는 데 쓰입니다.

(6)은 성분을 다른 환으로 옮기는 환 준동형이 행렬의 곱과 맞물린다는 것입니다. 실행렬을 곱한 뒤 복소수로 옮기나 먼저 옮긴 뒤 곱하나 결과가 같고, 복소 행렬을 곱한 뒤 켤레를 취하나 켤레를 취한 뒤 곱하나 같습니다. 단위원을 단위원으로 보내지 않는 준동형이어도 곱의 등식은 성립합니다. 증명에 쓰이는 것은 합과 곱을 보존한다는 것뿐입니다.

## 증명

:::idea
모든 주장을 성분의 합으로 쓰고, $R$의 분배법칙과 교환법칙, 합의 성질로 양쪽의 성분이 같음을 보인다. 결합법칙은 이중 합의 순서를 바꾸는 것이다.
:::

:::hint
$(AB)z$의 $j$번째 값은 $\sum_{k} \bigl(\sum_{l} a_{j,l} b_{l,k}\bigr) z_k$이다. 바깥 합의 각 항에 분배법칙을 쓰고 두 합의 순서를 바꾼다.
:::

:::hint
행렬의 등식은 열마다 비교해도 된다. $(AB)C$와 $A(BC)$의 $k$번째 열을 (1)로 쓴다.
:::

:::proof
**쓰는 사실.** $R$의 계산 법칙은 [[ring|환]]의 정의(덧셈은 아벨군, 곱셈의 결합법칙, 양쪽 분배법칙)와 가환성, $1$이 곱셈의 항등원이라는 것이고, $a0 = 0 = 0a$는 [[ring-basic-properties|환의 기본 성질]]의 (1)이다. [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목"으로 줄여 부르고 그 번호로 인용한다. 합의 성질은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로, 이중 합의 순서 바꾸기는 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)로 인용한다. $Ax$, $AB$, $A^T$가 있다는 것은 성분이 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)이고, 행렬 항목의 (1)의 (i)과 (2)의 (ii)에 의해 하나뿐이다.

**1의 증명.** $j \in \{1, \dots, m\}$이라 하자. 행렬 항목의 (1)의 (iii)에 의해 $\bigl(\sum_{k=1}^{n} x_k \mathbf{a}_k\bigr)_j = \sum_{k=1}^{n} x_k a_{j,k}$이고, 곱셈의 교환법칙과 환의 유한 합의 (3)에 의해 이것은 $\sum_{k} a_{j,k} x_k = (Ax)_j$이다. 행렬 항목의 (1)의 (i)에 의해 $Ax = \sum_{k} x_k \mathbf{a}_k$이다. $x = e_k$이면 $(Ae_k)_j = \sum_{l} a_{j,l} (e_k)_l$에서 $l = k$인 항이 $a_{j,k} 1 = a_{j,k}$이고 나머지 항은 $a_{j,l} 0 = 0$이므로 환의 유한 합의 (6)의 (v)에 의해 $(Ae_k)_j = a_{j,k}$, 곧 $Ae_k = \mathbf{a}_k$이다. 같은 계산으로 $(I_n x)_j = \sum_{k} (I_n)_{j,k} x_k$에서 $k = j$인 항만 $1 x_j = x_j$이고 나머지는 $0 x_k = 0$이므로 $(I_n x)_j = x_j$이다. $AB$의 $k$번째 열의 $j$번째 값은 $(AB)_{j,k} = \sum_{l} a_{j,l} b_{l,k} = \sum_{l} a_{j,l} (\mathbf{b}_k)_l = (A\mathbf{b}_k)_j$이다.

**2의 증명.** $j$번째 값에서, 왼쪽 분배법칙과 환의 유한 합의 (6)의 (i), (3)에 의해
$$
\begin{aligned}
(A(x + y))_j &= \sum_{k=1}^{n} a_{j,k}(x_k + y_k) \\
&= \sum_{k=1}^{n} a_{j,k} x_k \\
&\quad + \sum_{k=1}^{n} a_{j,k} y_k \\
&= (Ax)_j + (Ay)_j
\end{aligned}
$$
이다. 곱셈의 결합법칙과 교환법칙에 의해 $a_{j,k}(c x_k) = c(a_{j,k} x_k)$이고, 환의 유한 합의 (9)와 (3)에 의해 $(A(cx))_j = \sum_{k} c(a_{j,k} x_k) = c(Ax)_j$이다. 오른쪽 분배법칙과 환의 유한 합의 (6)의 (i)에 의해 $((A + D)x)_j = \sum_{k} (a_{j,k} + d_{j,k}) x_k = (Ax)_j + (Dx)_j$이고, 곱셈의 결합법칙과 환의 유한 합의 (9)에 의해 $((cA)x)_j = \sum_{k} (c a_{j,k}) x_k = c(Ax)_j$이다. 행렬 항목의 (1)의 (i)과 (iii)에 의해 네 등식이 성립한다. 마지막 문장: $A = D$이면 곱은 성분으로 정해지므로 같다. 거꾸로 모든 $x$에서 $Ax = Dx$이면 $x = e_k$로 두어 (1)에 의해 $\mathbf{a}_k = \mathbf{d}_k$이고, 행렬 항목의 (2)의 (ii)에 의해 $A = D$이다.

**3의 증명.** $j \in \{1, \dots, m\}$이라 하자. 오른쪽 분배법칙(환의 유한 합의 (9))과 곱셈의 결합법칙에 의해
$$
\begin{aligned}
((AB)z)_j &= \sum_{k=1}^{r} \Bigl(\sum_{l=1}^{n} a_{j,l} b_{l,k}\Bigr) z_k \\
&= \sum_{k=1}^{r} \sum_{l=1}^{n} a_{j,l} (b_{l,k} z_k)
\end{aligned}
$$
이고(바깥 합의 항이 같으므로 환의 유한 합의 (3)), 유한 합의 재배열과 이중 합의 (4)에 의해 이것은 $\sum_{l=1}^{n} \sum_{k=1}^{r} a_{j,l} (b_{l,k} z_k)$이다. 왼쪽 분배법칙(환의 유한 합의 (9))과 (3)에 의해
$$
\begin{aligned}
&\sum_{l=1}^{n} \sum_{k=1}^{r} a_{j,l} (b_{l,k} z_k) \\
&= \sum_{l=1}^{n} a_{j,l} \sum_{k=1}^{r} b_{l,k} z_k \\
&= \sum_{l=1}^{n} a_{j,l} (Bz)_l \\
&= (A(Bz))_j
\end{aligned}
$$
이다. 모든 $j$에서 값이 같으므로 $(AB)z = A(Bz)$이다. 둘째 문장: $k \in \{1, \dots, s\}$에 대하여 (1)에 의해 $(AB)C$의 $k$번째 열은 $(AB)\mathbf{c}_k = A(B\mathbf{c}_k)$이고, $A(BC)$의 $k$번째 열은 $A$와 $BC$의 $k$번째 열 $B\mathbf{c}_k$의 곱 $A(B\mathbf{c}_k)$이다. 행렬 항목의 (2)의 (ii)에 의해 $(AB)C = A(BC)$이다.

**4의 증명.** 모두 열마다 비교한다(행렬 항목의 (2)의 (ii)). $k$번째 열에서, (1), 행렬 항목의 (3)(합과 스칼라배의 열)과 (2)에 의해 $A(B + B')$의 열은 $A(\mathbf{b}_k + \mathbf{b}'_k) = A\mathbf{b}_k + A\mathbf{b}'_k$이고 이것은 $AB + AB'$의 열이다. $(A + D)B$의 열은 $(A + D)\mathbf{b}_k = A\mathbf{b}_k + D\mathbf{b}_k$이다. $(cA)B$의 열은 $(cA)\mathbf{b}_k = c(A\mathbf{b}_k)$이고, $A(cB)$의 열은 $A(c\mathbf{b}_k) = c(A\mathbf{b}_k)$이며, 둘 다 $c(AB)$의 열이다. $I_m A$의 열은 (1)에 의해 $I_m \mathbf{a}_k = \mathbf{a}_k$이고, $A I_n$의 열은 $A$와 $I_n$의 $k$번째 열 $e_k$(행렬 항목의 (4))의 곱이므로 (1)에 의해 $\mathbf{a}_k$이다. $AO$의 $(j, k)$ 성분은 $\sum_{l} a_{j,l} 0$이고 모든 항이 $0$이므로 환의 유한 합의 (6)의 (iv)에 의해 $0$이다. $OB$도 같다.

**5의 증명.** (i) 성분으로 $((A^T)^T)_{j,k} = (A^T)_{k,j} = a_{j,k}$, $((A + D)^T)_{k,j} = a_{j,k} + d_{j,k} = (A^T + D^T)_{k,j}$, $((cA)^T)_{k,j} = c a_{j,k} = (cA^T)_{k,j}$이다. $(I_n^T)_{k,j} = (I_n)_{j,k}$는 $j = k$일 때 $1$, 아니면 $0$이므로 $(I_n)_{k,j}$와 같다.

(ii) $A^T$의 $j$번째 열의 $k$번째 값은 $(A^T)_{k,j} = a_{j,k}$이고 이것은 $A$의 $j$번째 행의 $k$번째 값이다. $A^T$의 $k$번째 행의 $j$번째 값은 $(A^T)_{k,j} = a_{j,k} = (\mathbf{a}_k)_j$이다.

(iii) $k \in \{1, \dots, r\}$, $j \in \{1, \dots, m\}$에 대하여 곱셈의 교환법칙과 환의 유한 합의 (3)에 의해
$$
\begin{aligned}
((AB)^T)_{k,j} &= \sum_{l=1}^{n} a_{j,l} b_{l,k} \\
&= \sum_{l=1}^{n} (B^T)_{k,l} (A^T)_{l,j} \\
&= (B^T A^T)_{k,j}
\end{aligned}
$$
이다.

(iv) $u_l = a_{j,l}$이다. $k \in \{1, \dots, r\}$에 대하여 $(B^T u)_k = \sum_{l=1}^{n} (B^T)_{k,l} u_l = \sum_{l} b_{l,k} a_{j,l}$이고, 교환법칙과 환의 유한 합의 (3)에 의해 이것은 $(AB)_{j,k}$, 곧 $AB$의 $j$번째 행의 $k$번째 값이다.

**6의 증명.** [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi$는 덧셈군의 [[group-homomorphism|군 준동형]]이므로, 환의 유한 합의 (7)과 환 준동형의 정의($\varphi(ab) = \varphi(a)\varphi(b)$)에 의해
$$
\begin{aligned}
\varphi((Ax)_j) &= \sum_{k=1}^{n} \varphi(a_{j,k} x_k) \\
&= \sum_{k=1}^{n} \varphi(a_{j,k}) \varphi(x_k) \\
&= (\varphi(A)\varphi(x))_j
\end{aligned}
$$
이다(가운데 등식은 환의 유한 합의 (3)). 모든 $j$에서 값이 같으므로 $\varphi(Ax) = \varphi(A)\varphi(x)$이다. 같은 계산을 $(AB)_{j,k} = \sum_{l} a_{j,l} b_{l,k}$에 하면 $\varphi(AB) = \varphi(A)\varphi(B)$이다. $\varphi(A^T)$와 $\varphi(A)^T$의 $(k, j)$ 성분은 둘 다 $\varphi(a_{j,k})$이다. 행렬 항목의 (8)의 (i)에 의해 $\iota$와 켤레를 취하는 함수는 환 준동형이므로 마지막 문장은 앞의 것을 두 함수에 쓴 것이다.

**7의 증명.** 행렬 항목의 (7)에 의해 $R^n = \mathbb{R}^n$이고 행렬, 성분, 열은 선형대수 강의의 것과 같다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 그 항목의 $Ax$의 $j$번째 값은 $k$번째 항이 $a_{j,k} x_k$인 실수의 열의 합 $a_{j,1} x_1 + \cdots + a_{j,n} x_n$이고, 환의 유한 합의 (10)과 (1)에 의해 이것은 덧셈군 $(\mathbb{R}, +)$에서의 $\sum_{k=1}^{n} a_{j,k} x_k$와 같다. 따라서 두 $Ax$는 모든 값이 같다. [[matrix-product|행렬의 곱]]의 (2)에 의해 그 항목의 $AB$의 $(j, k)$ 성분은 $a_{j,1} b_{1,k} + \cdots + a_{j,n} b_{n,k}$이고, 같은 이유로 이 항목의 $(AB)_{j,k}$와 같다. [[transpose|전치행렬]]의 $A^T$는 $(k, j)$ 성분이 $a_{j,k}$인 $n \times m$ 행렬이므로 이 항목의 것과 같다. [[ring-examples|환의 예]]의 (5)의 환의 곱은 행렬의 곱의 곱이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[법 3으로 줄인 곱]
정수 행렬
$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}
$$
의 곱은 성분마다 $(AB)_{1,1} = 2 \cdot 1 + 1 \cdot (-1) = 1$, $(AB)_{1,2} = 2 \cdot (-1) + 1 \cdot 2 = 0$, $(AB)_{2,1} = 1 \cdot 1 + 1 \cdot (-1) = 0$, $(AB)_{2,2} = 1 \cdot (-1) + 1 \cdot 2 = 1$이므로 $AB = I_2$이다. 각 정수를 $\mathbb{Z}_3$의 동치류로 보내는 환 준동형 $\rho$([[ring-homomorphism|환 준동형]]의 (7)의 (i))는 $\rho(1) = [1]$이므로, (6)과 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (iii)에 의해 $\rho(A)\rho(B) = \rho(I_2) = I_2$이다. 직접 계산하면 $\rho(B) = \begin{pmatrix} [1] & [2] \\ [2] & [2] \end{pmatrix}$이고
$$
\begin{aligned}
\rho(A)\rho(B) &= \begin{pmatrix} [2 + 2] & [4 + 2] \\ [1 + 2] & [2 + 2] \end{pmatrix} \\
&= \begin{pmatrix} [1] & [0] \\ [0] & [1] \end{pmatrix}
\end{aligned}
$$
이다.
:::

:::example[복소 행렬의 곱과 켤레]
$$
M = \begin{pmatrix} 1 & i \\ 0 & 1 \end{pmatrix}, \quad N = \begin{pmatrix} 1 & 0 \\ i & 1 \end{pmatrix}
$$
이라 하자. [[complex-field]]의 (5)의 $ii = -1$에 의해
$$
MN = \begin{pmatrix} 1 + ii & i \\ i & 1 \end{pmatrix} = \begin{pmatrix} 0 & i \\ i & 1 \end{pmatrix}
$$
이고
$$
NM = \begin{pmatrix} 1 & i \\ i & ii + 1 \end{pmatrix} = \begin{pmatrix} 1 & i \\ i & 0 \end{pmatrix}
$$
이므로 $MN \ne NM$이다. 켤레를 취한 뒤 곱하면 $(-i)(-i) = -1$이므로
$$
\begin{aligned}
\overline{M}\,\overline{N} &= \begin{pmatrix} 1 & -i \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ -i & 1 \end{pmatrix} \\
&= \begin{pmatrix} 0 & -i \\ -i & 1 \end{pmatrix}
\end{aligned}
$$
이고, 이것은 (6)이 말하는 대로 $\overline{MN}$이다.
:::

:::counterexample[곱이 영행렬인데 순서를 바꾼 곱은 영행렬이 아닌 복소 행렬]
$1 \times 2$ 복소 행렬 $P = \begin{pmatrix} 1 & i \end{pmatrix}$와 $2 \times 1$ 복소 행렬 $Q$($Q_{1,1} = 1$, $Q_{2,1} = i$)의 곱 $PQ$는 $1 \times 1$ 행렬이고 그 성분은 $1 \cdot 1 + i \cdot i = 0$이다. 곧 $PQ = O$이다. 순서를 바꾼 곱 $QP$는 $2 \times 2$ 행렬이고
$$
QP = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix} \ne O
$$
이다. 여기서 $Q = P^T$이므로 $PQ$의 성분은 $P$의 성분을 각각 제곱해 더한 $1 \cdot 1 + i \cdot i$이고, 복소수에서는 영이 아닌 수의 제곱의 합이 $0$이 될 수 있다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2$ 위의 $2 \times 2$ 행렬 $A$의 모든 성분이 $[1]$이면 $AA$는 무엇인가?]
영행렬이다. 모든 $(j, k)$에서 $(AA)_{j,k} = [1][1] + [1][1] = [2] = [0]$이다. 영행렬이 아닌 행렬의 곱이 영행렬일 수 있다.
:::

:::check[복소 행렬 $A = \begin{pmatrix} 1 & i \\ 2 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 1 & i \end{pmatrix}$에 대하여 $AB$의 둘째 행을 (5)의 (iv)로 구하여라.]
$A$의 둘째 행은 $u = (2, 0)$이고 $B^T = \begin{pmatrix} 0 & 1 \\ 1 & i \end{pmatrix}$이다(이 $B$는 $B^T = B$이다). $B^T u = (0 \cdot 2 + 1 \cdot 0,\ 1 \cdot 2 + i \cdot 0) = (0, 2)$이다. 곱의 정의로 확인하면 $(AB)_{2,1} = 2 \cdot 0 + 0 \cdot 1 = 0$, $(AB)_{2,2} = 2 \cdot 1 + 0 \cdot i = 2$이다.
:::

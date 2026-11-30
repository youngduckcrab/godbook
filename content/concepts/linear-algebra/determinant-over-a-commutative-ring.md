---
title: 가환환 위의 행렬식
title_en: Determinant over a Commutative Ring
aliases: [가환환 위의 소행렬, 첫째 열 전개의 재귀, 복소 행렬의 행렬식, determinant over a ring, cofactor expansion along the first column]
kind: definition
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 정사각행렬의 소행렬을 정의하고, 1 × 1 행렬에서는 그 성분, 더 큰 행렬에서는 첫째 열을 따라 전개하는 재귀로 행렬식 det A 를 정의한다. 성분을 환 준동형으로 옮기면 행렬식도 옮겨지고, 실수의 경우 선형대수 2 의 행렬식과 같다.
requires: [set, cartesian-product, power-set, function, finite-set, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, ring, ring-basic-properties, ring-examples, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, matrix-over-a-ring, matrix, minor-matrix, determinant, determinant-of-triangular-matrix, finite-sum-of-vectors, power-of-a-real-number, complex-number, complex-field, complex-conjugate]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 1절 Introduction, p.75; 3절 Constructing the determinant 첫머리, pp.78–79; 3.1 Basic properties, p.79; 4절 Formal definition. Existence and uniqueness of the determinant 의 식 (4.2), p.89; 5절 Cofactor expansion 의 Theorem 5.1, p.90; 같은 절의 Remark, p.92; 5.2절 Some applications of the cofactor formula for the inverse 의 Example (Inverse of a polynomial matrix), p.94; 5장 5절 연습문제 5.1, p.145"
    checked: original
    note: "출처는 행렬식을 치환에 대한 합 (4.2)로 정의하고(p.89), 첫째 열 전개는 Theorem 5.1(p.90)의 한 경우로 증명한다. 출처는 p.92 의 Remark 에서 여인수 전개 공식을 행렬식의 정의로 쓰는 일이 많다고 하고, 그렇게 정의하면 정규화는 자명하고 반대칭은 쉽지만 선형성의 증명은 조금 지루하다고 적는다. 이 항목은 그 길을 따라 첫째 열 전개를 정의로 삼는다(성질은 다음 항목 determinant-function-over-a-commutative-ring 이 증명한다). 출처의 행렬식은 성분이 체의 원소인 행렬에 대한 것이고(3절 첫머리, pp.78–79 에서 실수, 복소수, 임의의 체의 원소를 성분으로 하는 행렬에 쓸 수 있다고 적는다), 성분이 다항식인 행렬은 5.2절의 예(p.94)에서 '다항식 행렬(polynomial matrix)'이라 부르며 그 행렬식이 다항식이라고 적는다. 성분을 단위원을 갖는 가환환의 원소로 넓혀 정의하는 것과, 크기마다 정의역이 다른 함수를 재귀 정리 하나로 한꺼번에 정하는 (2)의 구성은 이 항목의 것이다. 출처는 j 번째 행과 k 번째 열을 지운 행렬을 A_{j,k} 로 쓰고(p.90), 이 항목은 선형대수 2 의 소행렬과 같은 A^{(j,k)} 를 쓴다. (3)의 2 × 2 식은 출처 1절 Introduction(p.75)에 2 × 2 행렬의 행렬식 ad − bc 로 적혀 있다. (4)의 켤레 부분은 출처 5장 5절의 연습문제 5.1(p.145, 정사각행렬 A 에 대하여 det(A*) 가 det A 의 켤레임을 보이라는 문제)의 한 부분이다(그 문제는 전치까지 함께 다룬다). 확인 질문 '$R$의 원소 $a$, $b$, $c$, $d$로 만든 $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$에서 두 열을 맞바꾼 행렬의 행렬식은 무엇인가?'는 출처 3.1(p.79)의 기본 성질 2(두 열을 맞바꾸면 행렬식의 부호가 바뀐다)를 2 × 2 에서 (3)의 식으로 확인하는 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(행 소거 없는 유일성·가역성 증명을 지휘자가 통독). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$R$가 단위원을 갖는 가환환이라 하자. $M_{m \times n}(R)$, 성분 $a_{j,k}$, 행과 열, 영행렬 $O$, 단위행렬 $I_n$, 위삼각행렬, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것, 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, $(-1)^{j+1}$은 $R$의 원소 $-1$의 $(j + 1)$제곱이다. $n$이 $2$ 이상인 자연수이고 $j \in \{1, \dots, n\}$이면 $s_j : \{1, \dots, n - 1\} \to \{1, \dots, n\}$은 [[minor-matrix|소행렬]]의 함수($i < j$이면 $s_j(i) = i$, $i \ge j$이면 $s_j(i) = i + 1$)이다. 아래에서 $m$, $n$은 자연수이다.

**소행렬.** $n \ge 2$이고 $A \in M_{n \times n}(R)$, $j, k \in \{1, \dots, n\}$이면, 모든 $i, l \in \{1, \dots, n - 1\}$에서 $(i, l)$ 성분이 $a_{s_j(i), s_k(l)}$인 $M_{(n-1) \times (n-1)}(R)$의 원소를 $A$의 **$(j, k)$ 소행렬**이라 하고 $A^{(j,k)}$로 쓴다. $A$에서 $j$번째 행과 $k$번째 열을 지우고 남은 성분을 그 순서대로 모은 행렬이다. $1 \times 1$ 행렬에는 소행렬을 정의하지 않는다.

**정사각행렬 전체의 집합.** [[power-set|멱집합]] $\mathscr{P}((\mathbb{N} \times \mathbb{N}) \times R)$의 원소 가운데 어떤 자연수 $n$에 대하여 $M_{n \times n}(R)$에 속하는 것 전체의 집합을 $\operatorname{Mat}(R)$로 쓴다. 행렬은 순서쌍의 집합인 함수이므로 모든 자연수 $n$에서 $M_{n \times n}(R) \subseteq \operatorname{Mat}(R)$이다.

**행렬식.** 아래 (2)의 함수 $D : \operatorname{Mat}(R) \to R$를 $\det$로 쓰고, 정사각행렬 $A$의 값 $\det A$를 $A$의 **행렬식**(determinant)이라 한다. 식으로 나타낸 행렬에는 $\det(A + B)$처럼 괄호를 친다. 정사각이 아닌 행렬에는 행렬식을 정의하지 않는다.

다음이 성립한다. 아래에서 $A, B \in M_{n \times n}(R)$이고 $c \in R$이다.

1. (소행렬) $n \ge 2$이고 $j, k \in \{1, \dots, n\}$이라 하자. 같은 크기의 두 행렬이 "$p$번째 행을 뺀 모든 행에서 같다"는 것은 $p$가 아닌 모든 행 번호에서 두 행렬의 그 번호의 행이 같다는 뜻이다.
   - (i) (첫째 열을 지운 소행렬) 모든 $i, l \in \{1, \dots, n - 1\}$에서 $(A^{(j,1)})_{i,l} = a_{s_j(i), l+1}$이다. 특히 $(A^{(1,1)})_{i,l} = a_{i+1, l+1}$이다.
   - (ii) (한 행만 다른 두 행렬) $p \in \{1, \dots, n\}$이고 $A$와 $B$가 $p$번째 행을 뺀 모든 행에서 같다고 하자. 그러면 $A^{(p,k)} = B^{(p,k)}$이다. $j \ne p$이면, $r$을 $p < j$일 때 $p$, $p > j$일 때 $p - 1$로 두면 $r \in \{1, \dots, n - 1\}$이고 $s_j(r) = p$이며, $A^{(j,k)}$와 $B^{(j,k)}$는 $r$번째 행을 뺀 모든 행에서 같고 $A^{(j,k)}$의 $r$번째 행의 $l$번째 값은 $a_{p, s_k(l)}$이다. 또 $C \in M_{n \times n}(R)$가 $p$번째 행을 뺀 모든 행에서 $A$와 같고, $\alpha, \beta \in R$에 대하여 $C$의 $p$번째 행이 $\alpha$($A$의 $p$번째 행) $+ \beta$($B$의 $p$번째 행)이면, $C^{(j,k)}$의 $r$번째 행은 $\alpha$($A^{(j,k)}$의 $r$번째 행) $+ \beta$($B^{(j,k)}$의 $r$번째 행)이다. 앞의 연산은 $R^n$의 것이고 뒤의 연산은 $R^{n-1}$의 것이다.
   - (iii) (두 행이 같은 행렬) $p, q \in \{1, \dots, n\}$이고 $p < q$이며 $A$의 $p$번째 행과 $q$번째 행이 같다고 하자. $j \ne p$이고 $j \ne q$이면, $s_j(p') = p$, $s_j(q') = q$인 $p', q' \in \{1, \dots, n - 1\}$이 하나씩 있고, $p' < q'$이며 $A^{(j,k)}$의 $p'$번째 행과 $q'$번째 행이 같다. 또 $q = p + 1$이면 $q' = p' + 1$이다. 그리고 $q = p + 1$이면 $A^{(p,k)} = A^{(p+1,k)}$이다.
   - (iv) (단위행렬) $(I_n)^{(j,j)} = I_{n-1}$이다.
   - (v) (연산과 옮긴 행렬) $(A + B)^{(j,k)} = A^{(j,k)} + B^{(j,k)}$이고 $(cA)^{(j,k)} = cA^{(j,k)}$이다. $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 함수이면 $\varphi(A)^{(j,k)} = \varphi(A^{(j,k)})$이다.
   - (vi) (위삼각행렬) $A$가 위삼각행렬이면 $A^{(1,1)}$도 위삼각행렬이고, 모든 $i \in \{1, \dots, n - 1\}$에서 그 $(i, i)$ 성분은 $a_{i+1, i+1}$이다.
2. (재귀로 정한 행렬식) 다음 두 조건을 만족하는 함수 $D : \operatorname{Mat}(R) \to R$가 정확히 하나 있다.
   - (가) 모든 $A \in M_{1 \times 1}(R)$에서 $D(A) = a_{1,1}$이다.
   - (나) $n \ge 2$이면 모든 $A \in M_{n \times n}(R)$에서
     $$
     \begin{aligned}
     D(A) &= \sum_{j=1}^{n} (-1)^{j+1} \\
     &\qquad \cdot a_{j,1}\, D(A^{(j,1)})
     \end{aligned}
     $$
     이다.

   따라서 $n = 1$이면 $\det A = a_{1,1}$이고, $n \ge 2$이면 $\det A = \sum_{j=1}^{n} (-1)^{j+1} a_{j,1} \det A^{(j,1)}$이다. 이 식을 **첫째 열 전개**라 한다.
3. (작은 경우) $n = 2$이면 $\det A = a_{1,1} a_{2,2} - a_{2,1} a_{1,2}$이다. $A$의 첫째 열의 성분이 모두 $0$이면 $\det A = 0$이다.
4. (준동형) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\det \varphi(A) = \varphi(\det A)$이다. 특히 실행렬 $A$에 대하여 $\det \iota(A) = \iota(\det A)$이고, 복소 행렬 $M$에 대하여 $\det \overline{M} = \overline{\det M}$이다(기호는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)).
5. (실수의 경우) $R = \mathbb{R}$([[ring-examples|환의 예]]의 (2))이면 $n \ge 2$일 때 $A^{(j,k)}$는 [[minor-matrix|소행렬]]의 $A^{(j,k)}$와 같고, $\det A$는 [[determinant|행렬식]]의 $\det A$와 같다.
:::

:::english
Let $R$ be a commutative ring with unity. The sets $M_{m \times n}(R)$, the entries $a_{j,k}$, rows and columns, the zero matrix $O$, the identity matrix $I_n$, upper triangular matrices and the entrywise image $\varphi(A)$ are those of the matrix-over-a-ring entry. The summation sign $\sum$ is that of finite sums in a ring, the power $a^k$ is that of finite products in a commutative ring, and $(-1)^{j+1}$ is the $(j + 1)$th power of the element $-1$ of $R$. If $n \ge 2$ and $j \in \{1, \dots, n\}$, then $s_j : \{1, \dots, n - 1\} \to \{1, \dots, n\}$ is the function of the minor-matrix entry ($s_j(i) = i$ if $i < j$ and $s_j(i) = i + 1$ if $i \ge j$). Below, $m$ and $n$ are natural numbers.

**Minors.** If $n \ge 2$, $A \in M_{n \times n}(R)$ and $j, k \in \{1, \dots, n\}$, the element of $M_{(n-1) \times (n-1)}(R)$ whose $(i, l)$ entry is $a_{s_j(i), s_k(l)}$ for all $i, l \in \{1, \dots, n - 1\}$ is called the **$(j, k)$ minor matrix** of $A$ and is written $A^{(j,k)}$. It is the matrix of the entries left after deleting the $j$th row and the $k$th column of $A$, in their order. Minor matrices are not defined for $1 \times 1$ matrices.

**The set of all square matrices.** Write $\operatorname{Mat}(R)$ for the set of those elements of the power set $\mathscr{P}((\mathbb{N} \times \mathbb{N}) \times R)$ that belong to $M_{n \times n}(R)$ for some natural number $n$. Since a matrix is a function, which is a set of ordered pairs, $M_{n \times n}(R) \subseteq \operatorname{Mat}(R)$ for every natural number $n$.

**Determinant.** Write $\det$ for the function $D : \operatorname{Mat}(R) \to R$ of (2) below; the value $\det A$ at a square matrix $A$ is called the **determinant** of $A$. For matrices given by expressions we use parentheses, as in $\det(A + B)$. The determinant is not defined for non-square matrices.

The following hold, where $A, B \in M_{n \times n}(R)$ and $c \in R$.

1. (Minors) Let $n \ge 2$ and $j, k \in \{1, \dots, n\}$. Two matrices of the same size "agree in all rows except the $p$th" if for every row index other than $p$ their rows with that index are equal.
   - (i) (Deleting the first column) For all $i, l \in \{1, \dots, n - 1\}$, $(A^{(j,1)})_{i,l} = a_{s_j(i), l+1}$. In particular $(A^{(1,1)})_{i,l} = a_{i+1, l+1}$.
   - (ii) (Two matrices differing in one row) Let $p \in \{1, \dots, n\}$ and suppose $A$ and $B$ agree in all rows except the $p$th. Then $A^{(p,k)} = B^{(p,k)}$. If $j \ne p$ and $r$ is $p$ when $p < j$ and $p - 1$ when $p > j$, then $r \in \{1, \dots, n - 1\}$, $s_j(r) = p$, the matrices $A^{(j,k)}$ and $B^{(j,k)}$ agree in all rows except the $r$th, and the $l$th entry of the $r$th row of $A^{(j,k)}$ is $a_{p, s_k(l)}$. Moreover, if $C \in M_{n \times n}(R)$ agrees with $A$ in all rows except the $p$th and, for $\alpha, \beta \in R$, the $p$th row of $C$ is $\alpha$(the $p$th row of $A$) $+ \beta$(the $p$th row of $B$), then the $r$th row of $C^{(j,k)}$ is $\alpha$(the $r$th row of $A^{(j,k)}$) $+ \beta$(the $r$th row of $B^{(j,k)}$). The former operations are those of $R^n$, the latter those of $R^{n-1}$.
   - (iii) (Matrices with two equal rows) Let $p, q \in \{1, \dots, n\}$ with $p < q$, and suppose the $p$th and $q$th rows of $A$ are equal. If $j \ne p$ and $j \ne q$, there are unique $p', q' \in \{1, \dots, n - 1\}$ with $s_j(p') = p$ and $s_j(q') = q$; then $p' < q'$ and the $p'$th and $q'$th rows of $A^{(j,k)}$ are equal. Moreover, if $q = p + 1$ then $q' = p' + 1$. And if $q = p + 1$, then $A^{(p,k)} = A^{(p+1,k)}$.
   - (iv) (Identity matrix) $(I_n)^{(j,j)} = I_{n-1}$.
   - (v) (Operations and entrywise images) $(A + B)^{(j,k)} = A^{(j,k)} + B^{(j,k)}$ and $(cA)^{(j,k)} = cA^{(j,k)}$. If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a function, then $\varphi(A)^{(j,k)} = \varphi(A^{(j,k)})$.
   - (vi) (Upper triangular matrices) If $A$ is upper triangular, then so is $A^{(1,1)}$, and for every $i \in \{1, \dots, n - 1\}$ its $(i, i)$ entry is $a_{i+1, i+1}$.
2. (Determinant defined by recursion) There is exactly one function $D : \operatorname{Mat}(R) \to R$ satisfying the following two conditions.
   - (a) $D(A) = a_{1,1}$ for every $A \in M_{1 \times 1}(R)$.
   - (b) If $n \ge 2$, then for every $A \in M_{n \times n}(R)$
     $$
     \begin{aligned}
     D(A) &= \sum_{j=1}^{n} (-1)^{j+1} \\
     &\qquad \cdot a_{j,1}\, D(A^{(j,1)}).
     \end{aligned}
     $$

   Hence $\det A = a_{1,1}$ if $n = 1$, and $\det A = \sum_{j=1}^{n} (-1)^{j+1} a_{j,1} \det A^{(j,1)}$ if $n \ge 2$. This formula is called the **expansion along the first column**.
3. (Small cases) If $n = 2$, then $\det A = a_{1,1} a_{2,2} - a_{2,1} a_{1,2}$. If all entries of the first column of $A$ are $0$, then $\det A = 0$.
4. (Homomorphisms) If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\det \varphi(A) = \varphi(\det A)$. In particular, $\det \iota(A) = \iota(\det A)$ for a real matrix $A$, and $\det \overline{M} = \overline{\det M}$ for a complex matrix $M$ (notation as in (8) of the matrix-over-a-ring entry).
5. (The real case) If $R = \mathbb{R}$ (item (2) of the ring examples), then for $n \ge 2$ the matrix $A^{(j,k)}$ is the $A^{(j,k)}$ of the minor-matrix entry, and $\det A$ is the $\det A$ of the determinant entry.
:::

## 직관

선형대수 2 는 행렬식을 "각 행에 대해 선형이고, 같은 두 행이 있으면 $0$이고, 단위행렬에서 $1$인 함수"로 정했습니다. 그런 함수가 하나뿐이라는 증명에는 행 소거가 쓰였고, 행 소거는 $0$이 아닌 성분으로 나누는 일이 필요합니다. 성분이 다항식인 행렬, 예컨대 $\begin{pmatrix} 1 - X & 2 \\ 3 & 4 - X \end{pmatrix}$에서는 $1 - X$로 나눌 수 없습니다. 그래서 이 항목은 거꾸로 첫째 열 전개라는 식 자체를 정의로 삼습니다. 이 식에는 덧셈, 뺄셈, 곱셈만 들어 있으므로 성분이 어느 가환환의 원소이든 계산할 수 있습니다.

식은 크기가 하나 작은 행렬의 행렬식을 부릅니다. 사다리를 한 칸씩 내려가 $1 \times 1$에 닿으면 멈추는 셈입니다. 사다리의 칸이 행렬의 크기에, 맨 아래 칸이 조건 (가)에, 한 칸 내려가는 규칙이 (나)에 해당합니다. 다만 칸마다 정의역 $M_{n \times n}(R)$가 다르므로, (2)는 모든 크기의 정사각행렬을 한 집합 $\operatorname{Mat}(R)$에 모아 놓고 재귀 정리를 그 위의 함수들에 씁니다.

(4)는 행렬식이 덧셈과 곱셈만으로 계산되므로, 덧셈과 곱셈을 지키고 $1$을 $1$로 보내는 함수로 성분을 옮긴 뒤 계산하나 계산한 뒤 옮기나 같다는 것입니다. 실행렬을 복소수로 옮겨도 행렬식은 그 실수를 옮긴 것이고, 복소 행렬의 켤레의 행렬식은 행렬식의 켤레입니다. 뒤 항목에서 다항식의 계수를 옮기거나 다항식에 수를 대입할 때도 이 성질을 씁니다.

## 증명

:::idea
(2)는 모든 정사각행렬 위의 함수들의 집합에 재귀 정리를 써서, $n$번째 함수가 $n \times n$ 행렬에서 첫째 열 전개의 값을 갖도록 만든다. 유일성, (4), (5)는 크기에 대한 귀납이다.
:::

:::hint
$\operatorname{Mat}(R)$에서 $R$로의 함수 $E$와 자연수 $n$이 주어지면, $(n + 1) \times (n + 1)$ 행렬에서는 첫째 열 전개에 $E$를 넣은 값을, 다른 행렬에서는 $E$의 값을 갖는 함수를 만들 수 있다. 이것이 재귀 정리의 $g(n, E)$이다.
:::

:::hint
(4)는 $\varphi$가 합과 곱을 보존하고 $\varphi(-1) = -1$이라는 것, 그리고 (1)의 (v)로 $\varphi(A)$의 소행렬이 $A$의 소행렬을 옮긴 것이라는 것을 써서 크기에 대한 귀납으로 보인다.
:::

:::proof
**쓰는 사실.** $R$의 계산은 [[ring|환]]의 정의와 가환성, [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. 특히 그 (6)에 의해 $(-1)a = -a$이고 $(-1)(-1) = 1$이다. [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[minor-matrix|소행렬]] 항목을 "LA2 소행렬"로 줄여 부르고 번호로 인용한다. 행렬은 성분이 식으로 정해지면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 있고, 행렬 항목의 (2)의 (ii)에 의해 하나뿐이다. 합은 [[finite-sums-in-a-ring|환의 유한 합]], 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 번호로 인용한다. 거듭제곱의 (6)의 (i)과 환의 기본 성질의 (6)에 의해 $(-1)^2 = (-1)(-1) = 1$이고, 모든 정수 $j \ge 0$에서 $(-1)^{j+2} = (-1)^{j+1}(-1) = -(-1)^{j+1}$이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7)로 인용하고, 함수 $s_j$에 관한 정수의 사실은 LA2 소행렬의 (1)로 인용한다. 그 (1)은 정수만 다루므로 성분의 환과 상관없이 쓸 수 있다.

**(1)의 증명.** 행렬 항목의 진술에 의해 $A$의 $i$번째 행은 $q$번째 값이 $a_{i,q}$인 $R^n$의 원소이고, 행렬 항목의 (1)의 (i)에 의해 두 행이 같은 것은 정확히 모든 자리에서 값이 같을 때이다. $\alpha x + \beta y$의 $q$번째 값은 $\alpha x_q + \beta y_q$이다.

(i) 정의에 의해 $(A^{(j,1)})_{i,l} = a_{s_j(i), s_1(l)}$이고, LA2 소행렬의 (1)에 의해 $s_1(l) = l + 1$이다. $j = 1$이면 다시 같은 곳에 의해 $s_1(i) = i + 1$이다.

(ii) LA2 소행렬의 (1)에 의해 모든 $i$에서 $s_p(i) \ne p$이므로, $A$와 $B$의 $s_p(i)$번째 행이 같고 $a_{s_p(i), s_k(l)} = b_{s_p(i), s_k(l)}$이다. 성분이 모두 같으므로 $A^{(p,k)} = B^{(p,k)}$이다. $j \ne p$이면 LA2 소행렬의 (1)에 의해 $r \in \{1, \dots, n - 1\}$이고 $s_j(r) = p$이다. $i \ne r$이면 같은 곳의 단사성에 의해 $s_j(i) \ne s_j(r) = p$이므로 $A^{(j,k)}$와 $B^{(j,k)}$의 $i$번째 행의 $l$번째 값 $a_{s_j(i), s_k(l)}$와 $b_{s_j(i), s_k(l)}$가 같다. $r$번째 행의 $l$번째 값은 $a_{s_j(r), s_k(l)} = a_{p, s_k(l)}$이다. $C$에 대해서도 같은 논증으로 $C^{(j,k)}$는 $r$번째 행을 뺀 모든 행에서 $A^{(j,k)}$와 같고, 그 $r$번째 행의 $l$번째 값은 $c_{p, s_k(l)} = \alpha a_{p, s_k(l)} + \beta b_{p, s_k(l)}$이다. 이것은 $\alpha(A^{(j,k)})_{r,l} + \beta(B^{(j,k)})_{r,l}$이다.

(iii) $j \notin \{p, q\}$이면 LA2 소행렬의 (1)에 의해 $p'$, $q'$이 하나씩 있다. $p' = q'$이면 $p = q$가 되어 가정과 어긋나고, $q' < p'$이면 같은 곳의 순증가에 의해 $q < p$가 되어 어긋나므로, (Z5)에 의해 $p' < q'$이다. $A^{(j,k)}$의 $p'$번째 행의 $l$번째 값은 $a_{p, s_k(l)}$, $q'$번째 행의 것은 $a_{q, s_k(l)}$이고 둘은 같다. $q = p + 1$이라 하자. LA2 소행렬의 (1)에 의해 $p'$은 $p < j$이면 $p$, $p > j$이면 $p - 1$이고 $q'$도 같다. $p < j$이면 (Z1)에 의해 $p + 1 \le j$이고 $q = p + 1 \ne j$이므로 $q < j$이며, $q' = q = p' + 1$이다. $p > j$이면 $q > j$이고 $q' = q - 1 = p = p' + 1$이다. (Z5)에 의해 이 두 경우가 전부이다.

$A^{(p,k)} = A^{(p+1,k)}$를 보인다. $i \in \{1, \dots, n - 1\}$이라 하자. $i < p$이면 $i < p + 1$이므로 $s_p(i) = i = s_{p+1}(i)$이다. $i = p$이면 $s_p(p) = p + 1$이고 $s_{p+1}(p) = p$이다. $i > p$이면 (Z1)에 의해 $i \ge p + 1$이므로 $s_p(i) = i + 1 = s_{p+1}(i)$이다. $A$의 $p$번째 행과 $p + 1$번째 행이 같으므로 세 경우 모두 $a_{s_p(i), s_k(l)} = a_{s_{p+1}(i), s_k(l)}$이다.

(iv) $((I_n)^{(j,j)})_{i,l} = (I_n)_{s_j(i), s_j(l)}$이다. LA2 소행렬의 (1)의 단사성에 의해 $s_j(i) = s_j(l)$인 것은 정확히 $i = l$일 때이므로, 이 성분은 $i = l$이면 $1$, 아니면 $0$이다. 이것은 $I_{n-1}$의 성분이다(행렬 항목의 (4)).

(v) 성분을 비교한다. $((A + B)^{(j,k)})_{i,l} = a_{s_j(i), s_k(l)} + b_{s_j(i), s_k(l)}$, $((cA)^{(j,k)})_{i,l} = c\,a_{s_j(i), s_k(l)}$이고, $(\varphi(A)^{(j,k)})_{i,l} = \varphi(a_{s_j(i), s_k(l)}) = (\varphi(A^{(j,k)}))_{i,l}$이다(행렬 항목의 (6)).

(vi) (i)에 의해 $(A^{(1,1)})_{i,l} = a_{i+1, l+1}$이다. $i > l$이면 (Z7)에 의해 $i + 1 > l + 1$이므로 이 성분은 $0$이다. $l = i$로 두면 대각성분은 $a_{i+1, i+1}$이다.

**(2)의 증명.** 행렬 항목의 (5)에 의해 $\operatorname{Mat}(R)$의 원소마다 그것이 속하는 $M_{n \times n}(R)$의 $n$이 하나뿐이다. 이 $n$을 그 행렬의 크기라 하자.

*있음.* $X$를 $\mathscr{P}(\operatorname{Mat}(R) \times R)$의 원소 가운데 $\operatorname{Mat}(R)$에서 $R$로의 함수인 것 전체의 집합이라 하자. 자연수 $n$과 $E \in X$, $A \in \operatorname{Mat}(R)$에 대하여, $A$의 크기가 $n + 1$이면
$$
\sum_{j=1}^{n+1} (-1)^{j+1} a_{j,1}\, E(A^{(j,1)})
$$
을, 아니면 $E(A)$를 $r(n, E, A)$로 둔다. $n + 1 \ge 2$이므로 첫째 경우의 소행렬은 정의되어 있고 $\operatorname{Mat}(R)$의 원소이다. 재귀 정리의 (1)에 의해 $A$에서의 값이 $r(n, E, A)$인 함수 $g(n, E) : \operatorname{Mat}(R) \to R$가 있고 이것은 $X$의 원소이며, 다시 재귀 정리의 (1)에 의해 $g : \mathbb{N} \times X \to X$는 함수이다. 같은 방법으로 크기가 $1$인 $A$에서는 $a_{1,1}$을, 다른 $A$에서는 $0$을 값으로 갖는 $E_1 \in X$가 있다. 재귀 정리에 의해 $x(1) = E_1$이고 모든 자연수 $n$에서 $x(n + 1) = g(n, x(n))$인 함수 $x : \mathbb{N} \to X$가 있다. 크기가 $n$인 $A$에서의 값이 $x(n)(A)$인 함수를 $D : \operatorname{Mat}(R) \to R$로 둔다(재귀 정리의 (1)).

(가): 크기가 $1$인 $A$에서 $D(A) = x(1)(A) = E_1(A) = a_{1,1}$이다. (나): $n \ge 2$이면 (Z7)에 의해 $n - 1$은 자연수이고, 크기가 $n$인 $A$에서
$$
\begin{aligned}
D(A) &= x(n)(A) \\
&= g(n - 1, x(n - 1))(A) \\
&= \sum_{j=1}^{n} (-1)^{j+1} a_{j,1} \\
&\qquad \cdot x(n - 1)(A^{(j,1)})
\end{aligned}
$$
이다. 각 $A^{(j,1)}$의 크기는 $n - 1$이므로 $x(n - 1)(A^{(j,1)}) = D(A^{(j,1)})$이고, 환의 유한 합의 (3)에 의해 (나)가 성립한다.

*하나뿐임.* $D'$도 (가)와 (나)를 만족한다고 하자. 자연수 $n$마다 명제 $P_n$을 "크기가 $n$인 모든 $A$에서 $D(A) = D'(A)$"로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다. $P_1$은 (가)에서 둘 다 $a_{1,1}$이므로 참이다. $P_n$이 참이라 하고 $A$의 크기가 $n + 1$이라 하자. $n + 1 \ge 2$이고 소행렬 $A^{(j,1)}$의 크기는 $n$이므로, (나)와 $P_n$과 환의 유한 합의 (3)에 의해 $D(A) = \sum_{j} (-1)^{j+1} a_{j,1} D(A^{(j,1)}) = \sum_{j} (-1)^{j+1} a_{j,1} D'(A^{(j,1)}) = D'(A)$이다. 따라서 모든 $P_n$이 참이고, $\operatorname{Mat}(R)$의 모든 원소에는 크기가 있으므로 $D = D'$이다.

**(3)의 증명.** $n = 2$라 하자. 첫째 열 전개와 환의 유한 합의 (1)에 의해 $\det A = (-1)^2 a_{1,1} \det A^{(1,1)} + (-1)^3 a_{2,1} \det A^{(2,1)}$이다. LA2 소행렬의 (1)에 의해 $s_1(1) = 2$, $s_2(1) = 1$이므로 $A^{(1,1)}$은 성분이 $a_{2,2}$인 $1 \times 1$ 행렬, $A^{(2,1)}$은 성분이 $a_{1,2}$인 $1 \times 1$ 행렬이고, (가)에 의해 그 행렬식은 $a_{2,2}$, $a_{1,2}$이다. $(-1)^2 = 1$, $(-1)^3 = -(-1)^2 = -1$이므로 $\det A = a_{1,1} a_{2,2} + (-1)(a_{2,1} a_{1,2}) = a_{1,1} a_{2,2} - a_{2,1} a_{1,2}$이다. 첫째 열이 모두 $0$이면, $n = 1$일 때 $\det A = a_{1,1} = 0$이고, $n \ge 2$일 때 첫째 열 전개의 모든 항이 환의 기본 성질의 (1)에 의해 $(-1)^{j+1} \cdot 0 \cdot \det A^{(j,1)} = 0$이므로 환의 유한 합의 (6)의 (iv)에 의해 $\det A = 0$이다.

**(4)의 증명.** [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(-1) = -\varphi(1) = -1$이고, 거듭제곱의 (9)에 의해 $\varphi((-1)^{j+1}) = (-1)^{j+1}$이다. 자연수 $n$마다 명제 $Q_n$을 "모든 $A \in M_{n \times n}(R)$에서 $\det \varphi(A) = \varphi(\det A)$"로 두고 귀납법으로 보인다. $Q_1$: $\det \varphi(A) = \varphi(a_{1,1}) = \varphi(\det A)$이다. $Q_n$이 참이고 $A$가 $(n + 1) \times (n + 1)$이라 하자. 첫째 열 전개, (1)의 (v), $Q_n$, 환 준동형의 정의, 환의 유한 합의 (7)에 의해
$$
\begin{aligned}
\det \varphi(A) &= \sum_{j=1}^{n+1} (-1)^{j+1} \varphi(a_{j,1}) \\
&\qquad \cdot \det \varphi(A^{(j,1)}) \\
&= \sum_{j=1}^{n+1} \varphi\bigl((-1)^{j+1}\bigr) \varphi(a_{j,1}) \\
&\qquad \cdot \varphi(\det A^{(j,1)}) \\
&= \varphi\Bigl(\sum_{j=1}^{n+1} t_j\Bigr) = \varphi(\det A)
\end{aligned}
$$
이다. 여기서 $t_j = (-1)^{j+1} a_{j,1} \det A^{(j,1)}$이고, 첫 등식의 $(-1)^{j+1}$은 $S$의 것이다. 행렬 항목의 (8)의 (i)에 의해 $\iota$와 켤레를 취하는 함수는 $1$을 $1$로 보내는 환 준동형이므로 마지막 문장이 나온다.

**(5)의 증명.** 행렬 항목의 (7)에 의해 $M_{n \times n}(\mathbb{R})$는 [[matrix|행렬]]의 $M_{n \times n}$과 같은 집합이고 성분도 같다. LA2 소행렬의 $A^{(j,k)}$는 $(i, l)$ 성분이 $a_{s_j(i), s_k(l)}$인 $(n - 1) \times (n - 1)$ 행렬이므로 이 항목의 $A^{(j,k)}$와 성분이 모두 같고, 같은 행렬이다. 행렬식은 크기 $n$에 대한 귀납으로 보인다. $n = 1$이면 [[determinant|행렬식]]의 (2)에 의해 그 항목의 $\det A$도 $a_{1,1}$이다. 크기가 $n$인 실행렬에서 두 행렬식이 같다고 하고 $A$가 $(n + 1) \times (n + 1)$이라 하자. 그 항목의 (3)에 의해 그 항목의 $\det A$는 $j$번째 항이 $(-1)^{j+1} a_{j,1} \det A^{(j,1)}$인 실수의 열의 합이고, $(-1)^{j+1}$은 [[power-of-a-real-number|실수의 거듭제곱]], 합은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것이다. 환 $\mathbb{R}$의 덧셈, 곱셈, $-1$은 실수의 것이다([[ring-examples|환의 예]]의 (2)). 환 $\mathbb{R}$에서의 거듭제곱 $q(k) = (-1)^k$는 $q(0) = 1$이고 $q(k + 1) = q(k)(-1)$이므로(거듭제곱의 (6)의 (i)), 실수의 거듭제곱의 (1)에 의해 실수의 거듭제곱 $(-1)^k$와 같다. 환의 유한 합의 (10)에 의해 환 $\mathbb{R}$의 합은 벡터의 유한 합과 같다. 귀납 가정에 의해 두 합의 항이 같으므로 두 행렬식이 같다. $\blacksquare$
:::

## 예시와 반례

:::example[복소 행렬의 행렬식과 그 켤레]
$$
M = \begin{pmatrix} i & 1 \\ 2 & i \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})
$$
라 하자. (3)과 [[complex-field]]의 (5)의 $ii = -1$에 의해 $\det M = ii - 2 \cdot 1 = -1 - 2 = -3$이다. 성분마다 켤레를 취하면 [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{M} = \begin{pmatrix} -i & 1 \\ 2 & -i \end{pmatrix}$이고, $(-i)(-i) = -1$이므로 $\det \overline{M} = -1 - 2 = -3$이다. $-3$은 실수인 복소수이므로 $\overline{-3} = -3$이고, (4)의 $\det \overline{M} = \overline{\det M}$과 맞는다. $M$은 실행렬을 옮긴 것이 아니지만($\overline{M} \ne M$) 행렬식은 실수인 복소수이다.
:::

:::example[성분이 다항식인 행렬]
$\mathbb{Z}$([[ring-examples|환의 예]]의 (1)) 위의 다항식환 $R = \mathbb{Z}[X]$는 단위원을 갖는 가환환이다([[polynomial-ring|다항식환]]의 (1)). 성분이 다항식인 $3 \times 3$ 행렬
$$
N = \begin{pmatrix} X & 1 & 0 \\ 0 & X & 1 \\ 1 & 0 & X \end{pmatrix}
$$
의 첫째 열은 $X$, $0$, $1$이다. 첫째 열 전개에서 둘째 항은 $0$이고, $N^{(1,1)} = \begin{pmatrix} X & 1 \\ 0 & X \end{pmatrix}$, $N^{(3,1)} = \begin{pmatrix} 1 & 0 \\ X & 1 \end{pmatrix}$이므로 (3)에 의해 그 행렬식은 $X^2$과 $1$이다. 따라서 $\det N = X \cdot X^2 + (-1)^4 \cdot 1 \cdot 1 = X^3 + 1$이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $X$에 정수 $2$를 대입하는 함수는 $1$을 $1$로 보내는 환 준동형이므로, $N$을 이 함수로 성분마다 옮긴 행렬 $\begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 1 & 0 & 2 \end{pmatrix}$의 행렬식은 (4)와 대입 준동형의 (1)에 의해 $2^3 + 1 = 9$이고, 첫째 열 전개로 직접 계산해도 $2 \cdot 4 + 1 \cdot (1 - 0) = 9$이다.
:::

:::counterexample[영인자가 있는 환 위의 대각행렬]
$\mathbb{Z}_6$은 단위원 $[1]$을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)). $A = \operatorname{diag}([2], [3]) \in M_{2 \times 2}(\mathbb{Z}_6)$이면 (3)에 의해 $\det A = [2][3] - [0][0] = [6] = [0]$이다([[integers-modulo-n|법 n의 정수]]). 대각성분이 모두 $0$이 아니고 영행도 같은 두 행도 없는데 행렬식이 $0$이다. 실수 위에서는 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (6)에 의해 대각성분이 모두 $0$이 아닌 삼각행렬의 행렬식은 $0$이 아니지만, 그 판정은 영인자가 있는 환에서 깨질 수 있다.
:::

## 확인 질문

:::check[$R$의 원소 $a$, $b$, $c$, $d$로 만든 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$에서 두 열을 맞바꾼 행렬의 행렬식은 무엇인가?]
$\begin{pmatrix} b & a \\ d & c \end{pmatrix}$의 행렬식은 (3)에 의해 $bc - da$이다. 가환성에 의해 이것은 $-(ad - cb)$, 곧 원래 행렬의 행렬식에 $-1$을 곱한 것이다.
:::

:::check[실행렬 $A$의 행렬식이 $5$이면 $\iota(A)$의 행렬식은 무엇인가?]
(4)에 의해 $\det \iota(A) = \iota(\det A) = \iota(5)$이고, [[complex-field]]의 (3)의 읽는 약속으로 이것을 복소수 $5$로 쓴다.
:::

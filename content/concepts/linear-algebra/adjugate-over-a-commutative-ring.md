---
title: 수반행렬과 가역성
title_en: The Adjugate and Invertibility over a Commutative Ring
aliases: [가환환 위의 수반행렬, 고전적 수반행렬, 가환환 위의 크라메르 공식, 한쪽 역, 행렬식과 가역원, adjugate matrix, cotransposed matrix, Cramer's rule over a ring]
kind: theorem
field: linear-algebra
msc: ["15A09", "15A15", "13C99"]
level: undergrad
summary: "단위원을 갖는 임의의 가환환 위에서 정사각행렬의 수반행렬을 정의하고, 원래 행렬과 곱하면 행렬식의 스칼라행렬이 됨을 증명한다. 이로부터 행렬이 가역인 것이 행렬식이 가역원인 것과 같음을 보이고, 한쪽 역은 양쪽 역이라는 것과 크라메르 공식을 얻는다."
requires: [function, finite-set, inverse-function, ring, ring-homomorphism, ring-examples, integers-modulo-n, group-of-units-modulo-n, field, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, module, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, minors-of-a-matrix, invertible-matrix-over-a-domain, cofactor-expansion, adjugate-matrix, determinant-product-and-transpose-over-a-commutative-ring]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "II장 5절 A little exterior algebra, The rank of a free module, 식 (4)와 그 뒤의 문단, p.40; IV장 9절, Lemma 9.6 의 증명, p.222"
    checked: original
    note: "출처는 수반행렬을 cotransposed matrix 라 부르고 adjoint 라는 이름도 있다고 적는다. 식 (4)는 (1)이고 출처는 증명 없이 떠올린다. 출처는 이 식과 곱 공식을 합쳐, 정사각행렬이 한쪽에서 가역인 것과 가역인 것과 행렬식이 가역인 것이 모두 같고 역행렬이 (det A)⁻¹ Adj A 라고 적는다. (3)과 (4)이다. (1)의 증명은 가환환 위의 여인수 전개에서 얻는다. Lemma 9.6 의 증명에는 정사각행렬 H 가 생성원 사이의 관계를 주면 그 행렬식이 생성원을 모두 0 으로 만든다는 (6)이 쓰인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $n$이 자연수라 하자. 행렬, $\mathbf{a}_k$, $I_n$, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱 $Ax$, $AB$와 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 소행렬 $A^{(j,k)}$와 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 가역, 역행렬 $A^{-1}$, $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, 그 정의는 모든 $R$에서 쓴다. 가역원과 $R^{\times}$는 [[field|가역원과 체]]의 것이다.

**수반행렬.** $A \in M_{n \times n}(R)$라 하자. $n \ge 2$이면 모든 $k, j \in \{1, \dots, n\}$에서
$$
(\operatorname{adj} A)_{k,j} = (-1)^{j+k} \det A^{(j,k)}
$$
인 $M_{n \times n}(R)$의 원소를 $A$의 **수반행렬**(adjugate matrix)이라 하고 $\operatorname{adj} A$로 쓴다. $(k, j)$ 성분에 $A$의 $j$번째 행과 $k$번째 열을 지운 소행렬이 쓰인다. $n = 1$이면 $\operatorname{adj} A = I_1 = \begin{pmatrix} 1 \end{pmatrix}$로 정한다. 내적으로 정하는 수반사상이나 범주론의 수반과는 다른 것이다.

**열을 바꾼 행렬.** $w \in R^n$이고 $k \in \{1, \dots, n\}$이면 $A$의 $k$번째 열을 $w$로 바꾼 행렬을 $A_k(w)$로 쓴다.

다음이 성립한다. $A, B \in M_{n \times n}(R)$이다.

1. (수반행렬과의 곱) $A \operatorname{adj} A = (\operatorname{adj} A)A = (\det A)I_n$이다.
2. (전치와 옮긴 행렬) $\operatorname{adj}(A^T) = (\operatorname{adj} A)^T$이다. $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\operatorname{adj} \varphi(A) = \varphi(\operatorname{adj} A)$이다.
3. (가역성) $A$가 가역인 것은 정확히 $\det A \in R^{\times}$일 때이고, 그때
   $$
   A^{-1} = (\det A)^{-1} \operatorname{adj} A
   $$
   이다.
4. (한쪽 역) $AB = I_n$이면 $BA = I_n$이다. 따라서 $A$와 $B$는 가역이고 $B = A^{-1}$이다.
5. (크라메르 공식) $x, b \in R^n$이고 $Ax = b$이면 $(\det A)x = (\operatorname{adj} A)b$이고, 모든 $k \in \{1, \dots, n\}$에서
   $$
   (\det A)x_k = \det A_k(b)
   $$
   이다. $\det A \in R^{\times}$이면 $b \in R^n$마다 $Ax = b$인 $x \in R^n$이 정확히 하나 있고, $x_k = (\det A)^{-1} \det A_k(b)$이다.
6. (관계식과 행렬식) $M$이 $R$-[[module|가군]]이고 $x_1, \dots, x_n \in M$이 모든 $j \in \{1, \dots, n\}$에서 $\sum_{k=1}^{n} a_{j,k} x_k = 0_M$을 만족하면, 모든 $k$에서 $(\det A)x_k = 0_M$이다. 특히 $x \in R^n$이고 $Ax = 0$이면 $(\det A)x = 0$이다.
7. (실수의 경우) $R = \mathbb{R}$이고 $n \ge 2$이면 $\operatorname{adj} A$는 [[adjugate-matrix|여인수행렬과 수반행렬]]의 $\operatorname{adj} A$와 같다. 그 항목은 $n = 1$일 때 수반행렬을 정의하지 않는다.
:::

:::english
Let $R$ be a commutative ring with identity and $n$ a natural number. Matrices, $\mathbf{a}_k$, $I_n$ and the matrix $\varphi(A)$ obtained entrywise are as in the entry on matrices over a ring; the products $Ax$, $AB$ and the transpose, and the matrices $A^{(j,k)}$ and the determinant, are as in the corresponding entries. Invertibility, the inverse $A^{-1}$ and $GL_n(R)$ are those of the entry on invertible matrices over an integral domain, whose definition is used for every $R$. Units and $R^{\times}$ are those of the entry on units and fields.

**The adjugate.** Let $A \in M_{n \times n}(R)$. If $n \ge 2$, the element of $M_{n \times n}(R)$ with
$$
(\operatorname{adj} A)_{k,j} = (-1)^{j+k} \det A^{(j,k)}
$$
for all $k, j \in \{1, \dots, n\}$ is called the **adjugate matrix** of $A$ and written $\operatorname{adj} A$. The $(k, j)$ entry uses the matrix obtained by deleting the $j$th row and the $k$th column of $A$. If $n = 1$, we put $\operatorname{adj} A = I_1 = \begin{pmatrix} 1 \end{pmatrix}$. It is different from the adjoint map defined by an inner product and from adjunctions in category theory.

**Replacing a column.** If $w \in R^n$ and $k \in \{1, \dots, n\}$, the matrix obtained from $A$ by replacing its $k$th column by $w$ is written $A_k(w)$.

The following hold. Here $A, B \in M_{n \times n}(R)$.

1. (Product with the adjugate) $A \operatorname{adj} A = (\operatorname{adj} A)A = (\det A)I_n$.
2. (Transposes and entrywise images) $\operatorname{adj}(A^T) = (\operatorname{adj} A)^T$. If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\operatorname{adj} \varphi(A) = \varphi(\operatorname{adj} A)$.
3. (Invertibility) $A$ is invertible exactly when $\det A \in R^{\times}$, and then
   $$
   A^{-1} = (\det A)^{-1} \operatorname{adj} A.
   $$
4. (One-sided inverses) If $AB = I_n$, then $BA = I_n$. Hence $A$ and $B$ are invertible and $B = A^{-1}$.
5. (Cramer's rule) If $x, b \in R^n$ and $Ax = b$, then $(\det A)x = (\operatorname{adj} A)b$, and for every $k \in \{1, \dots, n\}$
   $$
   (\det A)x_k = \det A_k(b).
   $$
   If $\det A \in R^{\times}$, then for each $b \in R^n$ there is exactly one $x \in R^n$ with $Ax = b$, and $x_k = (\det A)^{-1} \det A_k(b)$.
6. (Relations and the determinant) If $M$ is an $R$-module and $x_1, \dots, x_n \in M$ satisfy $\sum_{k=1}^{n} a_{j,k} x_k = 0_M$ for every $j \in \{1, \dots, n\}$, then $(\det A)x_k = 0_M$ for every $k$. In particular, if $x \in R^n$ and $Ax = 0$, then $(\det A)x = 0$.
7. (The real case) If $R = \mathbb{R}$ and $n \ge 2$, then $\operatorname{adj} A$ is the $\operatorname{adj} A$ of the entry on the cofactor matrix and the adjugate. That entry does not define the adjugate for $n = 1$.
:::

## 직관

체 위에서는 행렬식이 $0$이 아니면 행렬이 가역입니다. 일반적인 가환환에서는 $0$이 아닌 것만으로 모자랍니다. 정수 행렬 $\operatorname{diag}(2, 1)$의 역행렬에는 $1/2$이 필요한데, 이것은 정수가 아닙니다. (3)은 이 어긋남의 자리를 정확히 짚습니다. 역행렬을 만들 때 나눗셈이 필요한 곳은 $\det A$로 나누는 한 번뿐입니다.

수반행렬 $\operatorname{adj} A$는 나눗셈을 하기 전의 역행렬입니다. 성분을 더하고 곱하고 부호를 바꾸기만 해서 만들므로 어떤 가환환에서도 있습니다. $A$에 곱하면 $I_n$이 아니라 $(\det A)I_n$이 나오고, $\det A$로 나눌 수 있는 환에서만 진짜 역행렬이 됩니다.

(1)의 등식은 전개를 두 가지로 읽은 것입니다. $A$의 $k$번째 열의 성분에 $\operatorname{adj} A$의 $k$번째 행의 성분을 차례로 곱해 더하면 $\det A$입니다. $k$번째 열 대신 다른 $l$번째 열을 쓰면, 같은 열이 두 번 있는 행렬을 전개한 셈이 되어 $0$입니다.

(6)은 역행렬이 없어도 쓸 수 있는 결론입니다. 미지수 $n$개에 식이 $n$개인 관계식이 있으면, 미지수를 없애 가며 푸는 대신 $\operatorname{adj} A$를 한 번 곱해 "$\det A$배는 $0$"을 얻습니다. $x_k$가 환의 원소가 아니라 가군의 원소여도 됩니다. 계산에 $x_k$끼리의 곱이 나오지 않기 때문입니다.

## 증명

:::idea
$(\operatorname{adj} A)A$의 $(k, l)$ 성분은 $A$의 $k$번째 열을 $l$번째 열로 바꾼 행렬을 $k$번째 열을 따라 전개한 식이다. 반대쪽 곱은 전치로 얻는다. (3)과 (4)는 (1)과 곱 공식에서, (5)와 (6)은 관계식에 $\operatorname{adj} A$를 곱해 얻는다.
:::

:::hint
$A_k(w)$에서 $k$번째 열을 지우면 $w$가 사라진다. 그래서 모든 $j$에서 $A_k(w)^{(j,k)} = A^{(j,k)}$이다.
:::

:::hint
(4)에서 먼저 $\det A$가 가역원임을 보인다. 그러면 $A^{-1}$이 있고, $AB = I_n$의 왼쪽에 $A^{-1}$을 곱할 수 있다.
:::

:::proof
[[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]를 "행렬식 항목"이라 부른다.

**(2)의 증명.** $n = 1$이면 $\operatorname{adj}$는 언제나 $I_1$이고 $I_1^T = I_1$, $\varphi(I_1) = I_1$이다. $n \ge 2$라 하자. [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (8), (7)에 의해 $(A^T)^{(j,k)} = (A^{(k,j)})^T$이므로 행렬식 항목의 (4)에 의해
$$
\begin{aligned}
(\operatorname{adj}(A^T))_{k,j} &= (-1)^{j+k} \det A^{(k,j)} \\
&= (\operatorname{adj} A)_{j,k}
\end{aligned}
$$
이다. 가환환 위의 행렬식의 (1)의 (v), (4)에 의해 $\det \varphi(A)^{(j,k)} = \varphi(\det A^{(j,k)})$이고 $\varphi(-1) = -1$이므로 $\operatorname{adj} \varphi(A) = \varphi(\operatorname{adj} A)$이다.

**(1)의 증명.** $n = 1$이면 $\det A = a_{1,1}$이고 $AI_1 = I_1A = A = a_{1,1}I_1$이다. $n \ge 2$라 하고 $k, l \in \{1, \dots, n\}$이라 하자. $(\operatorname{adj} A)A$의 $(k, l)$ 성분은
$$
\sum_{j=1}^{n} (-1)^{j+k} a_{j,l} \det A^{(j,k)}
$$
이다. $C = A_k(\mathbf{a}_l)$이라 하자. $C$는 $k$번째 열을 뺀 모든 열에서 $A$와 같고 $s_k$는 $k$를 값으로 갖지 않으므로 모든 $j$에서 $C^{(j,k)} = A^{(j,k)}$이다. $c_{j,k} = a_{j,l}$이므로, 행렬식 항목의 (7)에 의해 위의 합은 $C$를 $k$번째 열을 따라 전개한 $\det C$이다. $l = k$이면 $C = A$이고, $l \ne k$이면 $C$의 $k$번째 열과 $l$번째 열이 같으므로 행렬식 항목의 (5)의 (ii)에 의해 $\det C = 0$이다. 따라서 $(\operatorname{adj} A)A = (\det A)I_n$이다.

이것을 $A^T$에 쓰면 (2)와 행렬식 항목의 (4)에 의해 $(\operatorname{adj} A)^T A^T = (\det A)I_n$이다. 양변의 전치를 취하면 환 위의 행렬의 곱과 전치의 (5)에 의해 $A \operatorname{adj} A = (\det A)I_n$이다.

**(3)의 증명.** $A$가 가역이면 행렬식 항목의 (6)에 의해 $\det A \in R^{\times}$이다. 거꾸로 $\det A \in R^{\times}$라 하고 $C = (\det A)^{-1} \operatorname{adj} A$라 하자. (1)과 환 위의 행렬의 곱과 전치의 (4)에 의해 $AC = (\det A)^{-1}(\det A)I_n = I_n$이고 같은 방식으로 $CA = I_n$이다. 따라서 $A$는 가역이고 $A^{-1} = C$이다.

**(4)의 증명.** 행렬식 항목의 (6)에 의해 $\det A \cdot \det B = \det I_n = 1$이고 $R$는 가환이므로 $\det A \in R^{\times}$이다. (3)에 의해 $A$는 가역이고 $B = (A^{-1}A)B = A^{-1}(AB) = A^{-1}$이다. 따라서 $BA = I_n$이고 $B$도 가역이다.

**(5)의 증명.** $Ax = b$이면 (1)에 의해 $(\operatorname{adj} A)b = ((\operatorname{adj} A)A)x = (\det A)x$이다. 환 위의 행렬의 곱과 전치의 (1)에 의해 $b = \sum_{l=1}^{n} x_l \mathbf{a}_l$이다. 행렬식은 전치해도 같고 $A_k(b)$의 $k$번째 열은 전치행렬의 $k$번째 행이므로, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (1)의 (iii)에 의해
$$
\det A_k(b) = \sum_{l=1}^{n} x_l \det A_k(\mathbf{a}_l)
$$
이다. $l \ne k$이면 $A_k(\mathbf{a}_l)$에 같은 두 열이 있어 행렬식이 $0$이고, $A_k(\mathbf{a}_k) = A$이다. 따라서 $\det A_k(b) = x_k \det A$이다.

$\det A \in R^{\times}$이면 (3)에 의해 $A$는 가역이다. $x = A^{-1}b$이면 $Ax = b$이고, $Ax = b$이면 $x = A^{-1}Ax = A^{-1}b$이므로 해는 정확히 하나이다. 앞의 식의 양변에 $(\det A)^{-1}$을 곱하면 마지막 식이다.

**(6)의 증명.** $D = \operatorname{adj} A$라 하고 $k$를 고정한다. 모든 $j$에서 $\sum_{l=1}^{n} a_{j,l} x_l = 0_M$이므로, 여기에 $d_{k,j}$를 곱해 $j$에 걸쳐 더하면
$$
\begin{aligned}
0_M &= \sum_{j=1}^{n} d_{k,j} \sum_{l=1}^{n} a_{j,l} x_l \\
&= \sum_{l=1}^{n} \Bigl(\sum_{j=1}^{n} d_{k,j} a_{j,l}\Bigr) x_l
\end{aligned}
$$
이다([[module|가군]]의 (1)의 (i), (2)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i), (9)). 괄호 안은 $DA = (\det A)I_n$의 $(k, l)$ 성분이므로 오른쪽은 $(\det A)x_k$이다. 둘째 문장은 $M = R$로 두고 $x$의 값 $x_1, \dots, x_n$에 쓴 것이다.

**(7)의 증명.** 가환환 위의 행렬식의 (5)에 의해 $\mathbb{R}$에서 $A^{(j,k)}$와 $\det$는 실행렬의 것과 같다. 여인수행렬과 수반행렬의 $\operatorname{adj} A$의 $(k, j)$ 성분은 $A$의 $(j, k)$ [[cofactor-expansion|여인수]] $(-1)^{j+k} \det A^{(j,k)}$이다.
:::

## 예시와 반례

:::example[법 10의 정수 위의 역행렬]
$\mathbb{Z}_{10}$([[ring-examples|환의 예]]의 (3))의 가역원은 $10$과 서로소인 정수의 류입니다([[field|가역원과 체]]의 (2)의 (iii)). $A = \begin{pmatrix} [3] & [2] \\ [1] & [3] \end{pmatrix}$의 행렬식은 $[9 - 2] = [7]$이고 $[7][3] = [21] = [1]$이므로 $[7]^{-1} = [3]$입니다. (3)에 의해 $A$는 가역이고
$$
\begin{aligned}
A^{-1} &= [3] \begin{pmatrix} [3] & [-2] \\ [-1] & [3] \end{pmatrix} \\
&= \begin{pmatrix} [9] & [4] \\ [7] & [9] \end{pmatrix}
\end{aligned}
$$
입니다. $AA^{-1}$의 성분은 $[27 + 14]$, $[12 + 18]$, $[9 + 21]$, $[4 + 27]$, 곧 $[1]$, $[0]$, $[0]$, $[1]$입니다.
:::

:::example[두 관계식을 만족하는 두 원소]
$M$이 아벨군, 곧 $\mathbb{Z}$-가군이고 $x, y \in M$이 $2x + y = 0$과 $x + 3y = 0$을 만족한다고 합시다. 계수의 행렬 $\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$의 행렬식은 $5$이므로 (6)에 의해 $5x = 0$이고 $5y = 0$입니다. $x$와 $y$가 $0$이 아닐 수도 있습니다. $M = \mathbb{Z}_5$에서 $x = [1]$, $y = [3]$은 $[2 + 3] = [0]$, $[1 + 9] = [0]$이므로 두 식을 만족합니다.
:::

:::counterexample[행렬식이 0이 아니지만 가역이 아닌 행렬]
$\mathbb{Z}_6$ 위의 $A = \operatorname{diag}([1], [2])$의 행렬식 $[2]$는 $[0]$이 아니지만 가역원도 아닙니다. (3)에 의해 $A$는 가역이 아닙니다. $x = ([0], [3])$이면 $Ax = ([0], [6]) = 0$이고 $x \ne 0$이므로 $Ax = 0$의 해도 하나가 아닙니다. (6)과 맞게 $(\det A)x = ([0], [6]) = 0$입니다.
:::

:::counterexample[정사각이 아닌 행렬의 한쪽 역]
$A = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$이면 $AB = I_1$이지만 $BA = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \ne I_2$입니다. (4)는 정사각행렬에 대한 것입니다.
:::

## 확인 질문

:::check[2 × 2 행렬의 수반행렬은 어떤 모양인가요?]
**답.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $\operatorname{adj} A = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$입니다. 예를 들어 $(1, 2)$ 성분은 $(-1)^{2+1} \det A^{(2,1)}$이고, $A^{(2,1)}$은 둘째 행과 첫째 열을 지운 $\begin{pmatrix} b \end{pmatrix}$입니다.
:::

:::check[A가 정수 행렬이고 행렬식이 −1이면 정수 벡터 b마다 Ax = b의 정수해가 있나요?]
**답.** 네. $-1$은 $\mathbb{Z}$의 가역원이므로 (5)에 의해 해가 정확히 하나 있고, $x_k = -\det A_k(b)$입니다. 행렬식이 $2$이면 $b$에 따라 정수해가 없을 수 있습니다. $n = 1$이고 $A = \begin{pmatrix} 2 \end{pmatrix}$, $b = 1$이면 $2x = 1$인 정수 $x$가 없습니다.
:::

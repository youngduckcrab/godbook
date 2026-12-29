---
written_by: Claude
status: reviewed
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "2장 5절의 용어 설명, 인쇄 41쪽 — 문제 '단위행렬에 행렬의 배수를 더한 행렬식'과 같은 발상(det(I_n + XA) 에서 X^k 의 계수가 k차 주소행렬식의 합이라고 적는다)"
added: 2026-12-29
---

:::exercise[법 12의 정수 위의 2 × 2 행렬]
$t \in \mathbb{Z}$에 대하여 $R = \mathbb{Z}_{12}$ 위의 행렬
$$
A_t = \begin{pmatrix} [t] & [1] \\ [2] & [t] \end{pmatrix}
$$
를 생각한다.

1. $A_t$가 가역인 $t$를 모두 구하라.
2. $A_t$가 가역이 아닐 때 $A_tx = 0$인 $x \in R^2$을 모두 구하라.
3. $A_3$의 역행렬을 구하라.
:::

:::solution
**1.** $\det A_t = [t^2 - 2]$이다. [[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (3)에 의해 $A_t$가 가역인 것은 정확히 $[t^2 - 2]$가 $\mathbb{Z}_{12}$의 가역원일 때, 곧 $t^2 - 2$가 $2$로도 $3$으로도 나누어떨어지지 않을 때이다. $t^2$을 $3$으로 나눈 나머지는 $0$이나 $1$이므로 $t^2 - 2$는 $3$의 배수가 아니다. $t^2 - 2$가 홀수인 것은 정확히 $t$가 홀수일 때이다. 따라서 $A_t$가 가역인 것은 정확히 $t$가 홀수일 때이다.

**2.** $t$가 짝수라 하자. $x = ([p], [q])$이고 $A_tx = 0$이면 첫째 성분에서 $[q] = [-tp]$이고, 둘째 성분에서 $[(2 - t^2)p] = [0]$이다. $2 - t^2$은 짝수이고, $t^2$이 $4$의 배수이므로 $4$의 배수가 아니며, 1에서 보았듯이 $3$의 배수도 아니다. 따라서 $\gcd(2 - t^2, 12) = 2$이고 $p$는 $6$의 배수이다. 이때 $tp$는 $12$의 배수이므로 $[q] = [0]$이다. 거꾸로 $x = ([6], [0])$이면 $A_tx = ([6t], [12]) = 0$이다. 답은 $x = ([0], [0])$과 $x = ([6], [0])$의 둘이다.

$[6]\det A_t = [0]$이므로 $\det A_t$는 $0$이거나 영인자이고, 이것은 [[injective-matrices-and-minor-ideals|행렬의 단사·전사와 소행렬식 아이디얼]]의 (5)의 (i)과 맞는다.

**3.** $\det A_3 = [7]$이고 $7 \cdot 7 = 49 = 4 \cdot 12 + 1$이므로 $[7]^{-1} = [7]$이다. 따라서
$$
\begin{aligned}
A_3^{-1} &= [7] \begin{pmatrix} [3] & [-1] \\ [-2] & [3] \end{pmatrix} \\
&= \begin{pmatrix} [9] & [5] \\ [10] & [9] \end{pmatrix}
\end{aligned}
$$
이다. 실제로 $A_3A_3^{-1}$의 성분은 $[27 + 10] = [1]$, $[15 + 9] = [0]$, $[18 + 30] = [0]$, $[10 + 27] = [1]$이다.
:::

:::exercise[가역인 소행렬식이 없는 전사 준동형]
정수 행렬
$$
A = \begin{pmatrix} 2 & 3 & 0 \\ 0 & 3 & 5 \end{pmatrix}
$$
를 생각한다.

1. $T_A : \mathbb{Z}^3 \to \mathbb{Z}^2$이 전사임을 보여라. $A$의 2차 소행렬식 가운데 $\mathbb{Z}$의 가역원이 있는가?
2. $AB = I_2$인 정수 행렬 $B$를 하나 찾아라.
3. $\operatorname{Ker} T_A$의 기저를 구하라.
:::

:::solution
**1.** 열 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$을 고른 2차 소행렬식은 차례로 $6$, $10$, $15$이고, 어느 것도 $\mathbb{Z}$의 가역원이 아니다. 그러나 $6 + 10 - 15 = 1$이므로 $\mathfrak{d}_2(A) = \mathbb{Z}$이고, [[injective-matrices-and-minor-ideals|행렬의 단사·전사와 소행렬식 아이디얼]]의 (2)에 의해 $T_A$는 전사이다.

**2.** 첫째 열은 $Ax = e_1$, 곧 $2x_1 + 3x_2 = 1$, $3x_2 + 5x_3 = 0$의 해이다. 둘째 식에서 $x_2 = 5s$, $x_3 = -3s$로 두면 $2x_1 + 15s = 1$이고, $s = -1$, $x_1 = 8$이 해이다. 둘째 열은 $2x_1 + 3x_2 = 0$, $3x_2 + 5x_3 = 1$의 해이다. $x_1 = 3s$, $x_2 = -2s$로 두면 $-6s + 5x_3 = 1$이고, $s = -1$, $x_3 = -1$이 해이다. 따라서
$$
B = \begin{pmatrix} 8 & -3 \\ -5 & 2 \\ 3 & -1 \end{pmatrix}
$$
이고 $AB = I_2$이다.

**3.** $v = (15, -10, 6)$이면 $Av = (30 - 30, -30 + 30) = 0$이다. 거꾸로 $Ax = 0$이라 하자. $2x_1 = -3x_2$이고 $3x_2 = -5x_3$이므로 $2x_1 = 5x_3$이다. $s = -x_1 - x_2 + x_3$으로 두면
$$
\begin{aligned}
15s &= -15x_1 - 15x_2 + 15x_3 \\
&= -15x_1 + 10x_1 + 6x_1 = x_1, \\
-10s &= 10x_1 + 10x_2 - 10x_3 \\
&= -15x_2 + 10x_2 + 6x_2 = x_2, \\
6s &= -6x_1 - 6x_2 + 6x_3 \\
&= -15x_3 + 10x_3 + 6x_3 = x_3
\end{aligned}
$$
이다. 곧 $x = sv$이다. $sv = 0$이면 $s = 0$이므로 길이 $1$인 열 $v$가 $\operatorname{Ker} T_A$의 기저이다. $s$의 계수 $-1$, $-1$, $1$은 $15 \cdot (-1) + (-10) \cdot (-1) + 6 \cdot 1 = 1$에서 왔다.
:::

:::exercise[전치와의 곱의 행렬식]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, $n \le m$인 자연수 $m$, $n$에 대하여 $A \in M_{m \times n}(R)$라 하자.

1. $\det(A^TA)$는 $A$의 $n$차 소행렬식의 제곱을 모두 더한 것임을 보여라. 이것으로 $a, b \in R^3$일 때
   $$
   \begin{aligned}
   &\Bigl(\sum_{i=1}^{3} a_i^2\Bigr)\Bigl(\sum_{i=1}^{3} b_i^2\Bigr) \\
   &\qquad - \Bigl(\sum_{i=1}^{3} a_ib_i\Bigr)^2 \\
   &\quad = (a_1b_2 - a_2b_1)^2 \\
   &\qquad + (a_1b_3 - a_3b_1)^2 \\
   &\qquad + (a_2b_3 - a_3b_2)^2
   \end{aligned}
   $$
   임을 보여라.
2. $\det(A^TA)$가 $0$도 영인자도 아니면 $T_A : R^n \to R^m$은 단사임을 보여라.
3. $R = \mathbb{R}$이면 2의 역도 참임을 보여라. $R = \mathbb{Z}_2$이면 2의 역이 거짓임을 보여라.
:::

:::solution
**1.** [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]의 (2)를 $C = A^T$, $D = A$에 쓰자. $J$가 $\{1, \dots, m\}$의 원소가 $n$개인 부분집합이면, $A^T$에서 번호가 $J$인 열을 고른 행렬은 $A$에서 번호가 $J$인 행을 고른 행렬 $A_J$의 전치이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4)에 의해 $\det A_J^T = \det A_J$이므로
$$
\det(A^TA) = \sum_{J} (\det A_J)^2
$$
이다. $m = 3$, $n = 2$이고 $A$의 두 열이 $a$, $b$이면
$$
A^TA = \begin{pmatrix} \sum a_i^2 & \sum a_ib_i \\ \sum a_ib_i & \sum b_i^2 \end{pmatrix}
$$
이고 $A$의 2차 소행렬식은 $i < j$인 $a_ib_j - a_jb_i$이다.

**2.** $x \in R^n$이고 $Ax = 0$이면 $(A^TA)x = 0$이다. [[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (6)에 의해 $\det(A^TA)\,x = 0$이다. $\det(A^TA)$는 $0$도 영인자도 아니므로 $x$의 성분은 모두 $0$이다.

**3.** *$R = \mathbb{R}$일 때.* $T_A$가 단사라 하자. $\mathbb{R}$은 정역이므로 [[injective-matrices-and-minor-ideals|행렬의 단사·전사와 소행렬식 아이디얼]]의 (6)에 의해 $\mathfrak{d}_n(A) \ne \{0\}$이고, $\det A_J \ne 0$인 $J$가 있다. 1의 합은 실수의 제곱의 합이고 그 가운데 양수가 있으므로 $\det(A^TA) > 0$이다. $\mathbb{R}$에는 영인자가 없으므로 2의 역이 성립한다.

*$R = \mathbb{Z}_2$일 때.* $m = 2$, $n = 1$이고 $A$의 두 성분이 모두 $[1]$이라 하자. $T_A(x) = (x, x)$이므로 $T_A$는 단사이다. 그러나 $A^TA$의 하나뿐인 성분은 $[1] + [1] = [0]$이므로 $\det(A^TA) = [0]$이다. 제곱의 합이 $0$이어도 각 항이 $0$이라고 할 수 없는 환이기 때문이다.
:::

:::exercise[모든 성분이 1인 행렬에 상수를 더한 행렬의 여핵]
$t$가 정수이고
$$
A_t = \begin{pmatrix} 1 + t & 1 & 1 \\ 1 & 1 + t & 1 \\ 1 & 1 & 1 + t \end{pmatrix}
$$
이며, $G_t$가 $A_t$를 제시로 갖는 아벨군이라 하자.

1. $G_t$의 피팅 아이디얼을 모두 구하라.
2. $t \ge 1$일 때와 $t = -3$일 때 $G_t$를 불변 인자 꼴의 직합으로 나타내어라.
:::

:::solution
**1.** $A_t$의 생성원은 $3$개이므로 [[fitting-ideals|피팅 아이디얼]]의 (3)의 (i)에 의해 $\operatorname{Fitt}_j(G_t) = \mathfrak{d}_{3-j}(A_t)$이다.

$\mathfrak{d}_1(A_t) = \mathbb{Z}$이다. 성분에 $1$이 있기 때문이다.

2차 소행렬식은 고른 두 행의 번호와 두 열의 번호가 같으면
$$
(1 + t)^2 - 1 = t(t + 2)
$$
이다. 두 번호의 집합이 다르면 공통 번호가 하나뿐이므로 $2 \times 2$ 부분행렬은 성분 하나가 $1 + t$이고 나머지가 $1$이며, 그 행렬식은 $t$이거나 $-t$이다. 모두 $t$의 배수이고 $t$나 $-t$가 나타나므로 $\mathfrak{d}_2(A_t) = t\mathbb{Z}$이다.

$\det A_t$를 구하자. 둘째 열과 셋째 열을 첫째 열에 더하면 첫째 열의 성분은 모두 $t + 3$이 된다. 첫째 열이 모두 $1$인 행렬에서 첫째 열을 나머지 두 열에서 빼면 대각성분이 $1$, $t$, $t$인 아래삼각행렬이 된다. 따라서 $\det A_t = t^2(t + 3)$이다. 정리하면
$$
\begin{aligned}
\operatorname{Fitt}_0(G_t) &= t^2(t + 3)\mathbb{Z}, \\
\operatorname{Fitt}_1(G_t) &= t\mathbb{Z}, \\
\operatorname{Fitt}_j(G_t) &= \mathbb{Z} \quad (j \ge 2)
\end{aligned}
$$
이다.

**2.** $G_t \cong \mathcal{Z}(d_1, \dots, d_s; r)$이고 모든 $d_i$가 $2$ 이상이며 $d_i \mid d_{i+1}$이라 하자([[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 (7)). [[properties-of-fitting-ideals|피팅 아이디얼의 성질과 계산]]의 (7)의 (ii)에 의해 $r$는 $\{0\}$인 $\operatorname{Fitt}_j(G_t)$의 개수이고, $s$는 $\{0\}$도 $\mathbb{Z}$도 아닌 것의 개수이며, $1 \le i \le s$에서 $\operatorname{Fitt}_{r+s-i}(G_t) = (d_1 \cdots d_i)\mathbb{Z}$이다.

*$t \ge 2$일 때.* $r = 0$, $s = 2$이고 $d_1 = t$, $d_1d_2 = t^2(t + 3)$이다. 따라서 $d_2 = t(t + 3)$이고
$$
G_t \cong \mathbb{Z}_t \oplus \mathbb{Z}_{t(t + 3)}
$$
이다.

*$t = 1$일 때.* $\operatorname{Fitt}_0(G_1) = 4\mathbb{Z}$, $\operatorname{Fitt}_1(G_1) = \mathbb{Z}$이므로 $r = 0$, $s = 1$, $d_1 = 4$이고 $G_1 \cong \mathbb{Z}_4$이다. $\mathbb{Z}_1$이 영가군이므로 위의 식은 $t = 1$에서도 맞는다.

*$t = -3$일 때.* $\operatorname{Fitt}_0(G_{-3}) = \{0\}$, $\operatorname{Fitt}_1(G_{-3}) = 3\mathbb{Z}$이므로 $r = 1$, $s = 1$, $d_1 = 3$이고 $G_{-3} \cong \mathbb{Z}_3 \oplus \mathbb{Z}$이다.
:::

:::exercise[수반행렬의 행렬식]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, $n$이 $2$ 이상인 정수이고 $A \in M_{n \times n}(R)$라 하자.

1. $\det A$가 $0$도 영인자도 아닐 때 $\det(\operatorname{adj} A) = (\det A)^{n-1}$임을 보여라.
2. $\det A$에 대한 가정 없이 같은 등식을 보여라. 다항식환 $R[T]$ 위의 행렬 $B = A + TI_n$에 1을 써 보라.
3. $A$가 가역인 것은 정확히 $\operatorname{adj} A$가 가역일 때임을 보여라.
:::

:::solution
**1.** [[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (1)에 의해 $A \operatorname{adj} A = (\det A)I_n$이다. 양쪽의 행렬식을 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 (3)으로 구하면
$$
\begin{aligned}
&\det A \cdot \det(\operatorname{adj} A) \\
&\quad = (\det A)^n \\
&\quad = \det A \cdot (\det A)^{n-1}
\end{aligned}
$$
이다. 따라서 $\det A$를 두 원소의 차 $\det(\operatorname{adj} A) - (\det A)^{n-1}$에 곱하면 $0$이다. $\det A$는 $0$도 영인자도 아니므로 그 차는 $0$이다.

**2.** $R[T]$는 단위원을 갖는 가환환이다. $p = \det B \in R[T]$라 하자. 라이프니츠 공식([[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (3))에서 항등치환의 항은 $(a_{1,1} + T) \cdots (a_{n,n} + T)$이고, 다른 치환의 항에는 $T$가 든 인자가 $n - 2$개 이하이다. 따라서 $p$는 $n$차이고 $T^n$의 계수가 $1$이다.

$p$는 $0$도 영인자도 아니다. $g \in R[T]$가 $0$이 아니고 차수가 $N$, 최고차계수가 $c \ne 0$이면 $pg$의 $n + N$차 계수는 $c$이므로 $pg \ne 0$이기 때문이다. 1을 환 $R[T]$와 행렬 $B$에 쓰면
$$
\det(\operatorname{adj} B) = p^{n-1}
$$
이다.

$\varphi : R[T] \to R$를 $f$를 $f(0)$으로 보내는 대입 준동형이라 하자([[evaluation-homomorphism|대입 준동형]]의 (2)). $\varphi(B) = A$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\varphi(p) = \det A$이고, 수반행렬과 가역성의 (2)에 의해 $\varphi(\operatorname{adj} B) = \operatorname{adj} A$이다. 위 등식의 양쪽에 $\varphi$를 쓰면 $\det(\operatorname{adj} A) = (\det A)^{n-1}$이다.

**3.** 수반행렬과 가역성의 (3)에 의해 가역인 것은 행렬식이 $R$의 가역원인 것과 같다. $n - 1 \ge 1$이므로 $(\det A)^{n-1}$이 가역원인 것은 정확히 $\det A$가 가역원일 때이다. $u(\det A)^{n-1} = 1$이면 $u(\det A)^{n-2}$가 $\det A$의 역원이기 때문이다. 2에 의해 결론을 얻는다.
:::

:::exercise[단위행렬에 행렬의 배수를 더한 행렬식]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, $n$이 자연수, $A \in M_{n \times n}(R)$, $r \in R$라 하자. $0 \le k \le n$에서
$$
c_k(A) = \sum_{I} \det A[I, I]
$$
로 둔다. 합은 원소가 $k$개인 $\{1, \dots, n\}$의 부분집합 $I$ 전체에 걸치고, $c_0(A) = 1$이다.

1. $\det(I_n + rA) = \sum_{k=0}^{n} c_k(A)\,r^k$임을 보여라.
2. $1 \le k \le n$이면 $c_k(A)$는 [[exterior-powers-of-a-free-module|자유 가군의 외거듭제곱]]의 (1)의 꼴의 기저에 관한 $\bigwedge^k T_A$의 행렬의 대각성분의 합임을 보여라.
3. $R = \mathbb{Z}$이고
   $$
   A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}
   $$
   일 때 $\det(I_3 + rA)$를 구하고, $r = -1$에서 직접 계산한 값과 견주어라.
:::

:::solution
**1.** $A$의 $j$번째 열을 $\mathbf{a}_j$라 하자. $I_n + rA$의 $j$번째 열은 $e_j + r\mathbf{a}_j$이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (5)의 (i)을 첫째 열부터 차례로 써서 전개하면
$$
\det(I_n + rA) = \sum_{I \subseteq \{1, \dots, n\}} r^{|I|} \det C_I
$$
이다. $C_I$는 $j \in I$이면 $j$번째 열이 $\mathbf{a}_j$, $j \notin I$이면 $j$번째 열이 $e_j$인 행렬이다.

$\det C_I = \det A[I, I]$임을 보이자. [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]의 (6)에서 열의 집합을 $I$로 고정하고 행의 집합 $K$에 걸쳐 전개하면, $|K| = |I|$인 $K$에 대한 항은
$$
\begin{aligned}
&(-1)^{\operatorname{sum} K + \operatorname{sum} I} \det C_I[K, I] \\
&\quad \cdot \det C_I[K^c, I^c]
\end{aligned}
$$
이다. $K \ne I$이면 $K^c \ne I^c$이고 두 집합의 원소의 개수가 같으므로, $j \in I^c$이고 $j \notin K^c$인 $j$가 있다. $C_I$의 $j$번째 열 $e_j$에서 $0$이 아닌 성분은 $j$번째 행에만 있으므로 $C_I[K^c, I^c]$에 성분이 모두 $0$인 열이 있고 그 행렬식은 $0$이다. $K = I$이면 부호는 $1$이고 $C_I[I^c, I^c]$는 단위행렬이며 $C_I[I, I] = A[I, I]$이다. $I$가 공집합이거나 전체이면 빈 행렬의 행렬식을 $1$로 읽는다. 따라서 $\det C_I = \det A[I, I]$이고, $|I| = k$인 것끼리 모으면 1의 등식을 얻는다.

**2.** 자유 가군의 외거듭제곱의 (3)에 의해, 표준기저로 만든 기저에 관한 $\bigwedge^k T_A$의 행렬에서 행 $I$, 열 $J$의 성분은 $\det A[I, J]$이다. 대각성분은 $J = I$인 것이므로 그 합은 $c_k(A)$이다.

**3.** $c_1(A) = 1 + 1 + 1 = 3$이다. 2차에서는 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 세 행렬식이 모두 $1$이므로 $c_2(A) = 3$이다. 첫째 열로 전개하면 $c_3(A) = \det A = 1 \cdot 1 + 1 \cdot (2 \cdot 3 - 0) = 7$이다. 따라서
$$
\det(I_3 + rA) = 1 + 3r + 3r^2 + 7r^3
$$
이다. $r = -1$이면 $1 - 3 + 3 - 7 = -6$이다. 직접 계산하면
$$
I_3 - A = \begin{pmatrix} 0 & -2 & 0 \\ 0 & 0 & -3 \\ -1 & 0 & 0 \end{pmatrix}
$$
이고 첫째 열로 전개하여 행렬식은 $(-1) \cdot \bigl((-2)(-3) - 0\bigr) = -6$이다.
:::

:::exercise[0번째 피팅 아이디얼과 소멸 아이디얼이 같을 때]
1. $R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며 $M$이 순환 $R$-가군이면 $\operatorname{Fitt}_0(M) = \operatorname{Ann}_R(M)$임을 보여라.
2. $G$가 유한 아벨군이고 $\operatorname{Fitt}_0(G) = \operatorname{Ann}_{\mathbb{Z}}(G)$이면 $G$는 순환군임을 보여라.
3. $F$가 체이고 $R = F[X, Y]$이며 $M = R/XR \oplus R/YR$라 하자. $\operatorname{Fitt}_0(M) = \operatorname{Ann}_R(M)$이지만 $M$은 순환 가군이 아님을 보여라.
:::

:::solution
**1.** [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (4)에 의해 $I = \operatorname{Ann}_R(M)$에 대하여 $M \cong R/I$이다. [[fitting-ideals|피팅 아이디얼]]의 (2)의 (ii)와 [[properties-of-fitting-ideals|피팅 아이디얼의 성질과 계산]]의 (5)의 (ii)에 의해 $\operatorname{Fitt}_0(M) = \operatorname{Fitt}_0(R/I) = I$이다.

**2.** [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)과 (5)에 의해 $G \cong \mathcal{Z}(d_1, \dots, d_s; 0)$이고 $d_i \ge 2$, $d_i \mid d_{i+1}$이며 $|G| = d_1 \cdots d_s$이다. $s = 0$이면 $G$는 원소가 하나인 순환군이다. $s \ge 1$이면 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 (6)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(G) = d_s\mathbb{Z}$이고, 피팅 아이디얼의 성질과 계산의 (8)에 의해 $\operatorname{Fitt}_0(G) = |G|\,\mathbb{Z}$이다. 둘이 같으면 두 자연수 $d_1 \cdots d_s$와 $d_s$가 같으므로 $d_1 \cdots d_{s-1} = 1$이다. 모든 $d_i$가 $2$ 이상이므로 $s = 1$이고 $G \cong \mathbb{Z}_{d_1}$은 순환군이다.

**3.** 피팅 아이디얼의 성질과 계산의 (5)의 (iii)에 의해 $\operatorname{Fitt}_0(M) = (XR)(YR) = XYR$이다.

$f \in \operatorname{Ann}_R(M)$인 것은 정확히 $f \in XR$이고 $f \in YR$일 때이다. 이때 $f = Yq$라 하면, $XR$의 원소에서는 $X$의 지수가 $0$인 단항식의 계수가 모두 $0$이고 $f$에서 $X^iY^{j+1}$의 계수는 $q$에서 $X^iY^j$의 계수이므로, $q$에서도 $X$의 지수가 $0$인 단항식의 계수는 모두 $0$이다. 따라서 $q \in XR$이고 $f \in XYR$이다. 거꾸로 $XYR$의 원소는 $M$의 모든 원소를 $0$으로 만든다. 그러므로 $\operatorname{Ann}_R(M) = XYR = \operatorname{Fitt}_0(M)$이다.

같은 (5)의 (iii)에 의해 $\operatorname{Fitt}_1(M) = XR + YR$이다. 이 아이디얼의 원소는 상수항이 $0$이므로 $\operatorname{Fitt}_1(M) \ne R$이다. $M$이 순환 가군, 곧 길이 $1$인 열로 생성되는 가군이면 피팅 아이디얼의 (4)에 의해 $\operatorname{Fitt}_1(M) = R$이어야 하므로, $M$은 순환 가군이 아니다.
:::

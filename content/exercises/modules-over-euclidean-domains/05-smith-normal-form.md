---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Smith Normal Form 절의 Stating and Finding the Smith Normal Form of a Matrix 소절, Example 'Finding SNF'(ex-finding-snf), source/main.ptx:17135–17145 — 문제 '한 3 × 3 정수 행렬의 스미스 표준형과 여핵'과 같은 종류의 계산(출처는 3 × 4 정수 행렬을 행·열 연산으로 줄여 여핵이 ℤ/6 임을 읽는다. 이 문제는 3 × 3 행렬의 소행렬식으로 대각성분을 정한다)"
added: 2026-12-08
---

:::exercise[한 3 × 3 정수 행렬의 스미스 표준형과 여핵]
정수 행렬
$$
A = \begin{pmatrix} 3 & 6 & -5 \\ -5 & -4 & 7 \\ -1 & -2 & 3 \end{pmatrix} \in M_{3 \times 3}(\mathbb{Z})
$$
를 생각하자.

1. $A$의 $1$차, $2$차, $3$차 소행렬식 아이디얼 $\mathfrak{d}_1(A)$, $\mathfrak{d}_2(A)$, $\mathfrak{d}_3(A)$를 구하라.
2. 영이 아닌 대각성분이 모두 양수인 $A$의 스미스 표준형을 구하고, $\operatorname{Coker} A$가 어떤 $\mathbb{Z}$-가군들의 직합과 동형인지 말하라.
:::

:::solution
$\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이고, [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $\mathbb{Z}$는 유클리드 정역이다.

1. *1차.* $(3, 1)$ 성분이 $-1$이다. 소행렬식과 소행렬식 아이디얼의 (4)에 의해 $-1 \in \mathfrak{d}_1(A)$이고, 아이디얼은 곱셈으로 닫혀 있으므로 $1 = (-1)(-1) \in \mathfrak{d}_1(A)$이다. 따라서 $\mathfrak{d}_1(A) = \mathbb{Z}$이다.

   *2차.* 행 $j < j'$과 열 $l < l'$을 남긴 $2$차 소행렬식을 $\Delta_{jj', ll'}$로 적자. 아홉 개를 계산하면
   $$
   \begin{aligned}
   &\Delta_{12,12} = 18, \quad \Delta_{12,13} = -4, \\
   &\Delta_{12,23} = 22, \quad \Delta_{13,12} = 0, \\
   &\Delta_{13,13} = 4, \quad \Delta_{13,23} = 8, \\
   &\Delta_{23,12} = 6, \quad \Delta_{23,13} = -8, \\
   &\Delta_{23,23} = 2
   \end{aligned}
   $$
   이다. 예컨대 $\Delta_{12,12} = 3 \cdot (-4) - 6 \cdot (-5) = 18$이고 $\Delta_{23,23} = (-4) \cdot 3 - 7 \cdot (-2) = 2$이다. 아홉 개가 모두 $2\mathbb{Z}$에 속하고 $\Delta_{23,23} = 2$ 자신이 $2$차 소행렬식이므로, 소행렬식과 소행렬식 아이디얼의 (3)에 의해 $\mathfrak{d}_2(A) = 2\mathbb{Z}$이다.

   *3차.* [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 첫째 열 전개로
   $$
   \begin{aligned}
   \det A &= 3 \cdot 2 - (-5) \cdot 8 \\
   &\quad + (-1) \cdot 22 \\
   &= 6 + 40 - 22 = 24
   \end{aligned}
   $$
   이다. 여기서 $2$, $8$, $22$는 위의 $\Delta_{23,23}$, $\Delta_{13,23}$, $\Delta_{12,23}$이다. 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_3(A) = 24\mathbb{Z}$이다.

2. [[smith-normal-form|스미스 표준형의 존재]]의 (5)에 의해 영이 아닌 대각성분 $d_1, \dots, d_r$가 모두 양수인 $A$의 스미스 표준형 $S$가 있다. [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)에 의해 $\mathfrak{d}_k(A) \ne \{0\}$인 것은 정확히 $k \le r$일 때이므로 1에서 $r = 3$이고,
   $$
   \begin{gathered}
   d_1\mathbb{Z} = \mathbb{Z}, \quad d_1d_2\mathbb{Z} = 2\mathbb{Z}, \\
   d_1d_2d_3\mathbb{Z} = 24\mathbb{Z}
   \end{gathered}
   $$
   이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)와 (9)의 (ii)에 의해 주 아이디얼이 같은 두 정수는 부호만 다르므로, 양수끼리는 같다. 따라서 $d_1 = 1$, $d_1d_2 = 2$, $d_1d_2d_3 = 24$이고 $d_2 = 2$, $d_3 = 12$이다. 곧 영이 아닌 대각성분이 모두 양수인 $A$의 스미스 표준형은 $\operatorname{diag}(1, 2, 12)$이다. 유일성의 (4)에 의해 이런 스미스 표준형은 이것 하나뿐이다.

   [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)를 $D = \mathbb{Z}$, $m = r = 3$에 쓰면 $d_1 = 1$만 가역원이므로 $p = 1$이고
   $$
   \operatorname{Coker} A \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/12\mathbb{Z}
   $$
   이다.
:::

:::exercise[가우스 정수 위의 한 2 × 2 행렬]
[[gaussian-integers|가우스 정수]]의 환 $\mathbb{Z}[i]$ 위의 행렬
$$
A = \begin{pmatrix} \iota(2) & 1 + i \\ 1 - i & \iota(3) \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z}[i])
$$
를 생각하자.

1. $\operatorname{diag}(1, \iota(4))$가 $A$의 스미스 표준형임을 보여라.
2. $A$의 스미스 표준형의 둘째 대각성분이 될 수 있는 가우스 정수를 모두 구하라.
3. $\operatorname{Coker} A$가 어떤 $\mathbb{Z}[i]$-가군과 동형인지 말하라.
:::

:::solution
[[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역이다]]의 (2)에 의해 $\mathbb{Z}[i]$는 유클리드 정역이다. $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다.

1. *소행렬식 아이디얼.* $\iota$는 환 준동형이므로 $\iota(3) - \iota(2) = \iota(1) = 1$이다. 소행렬식과 소행렬식 아이디얼의 (4)에 의해 $\iota(3), \iota(2) \in \mathfrak{d}_1(A)$이고, $\mathfrak{d}_1(A)$는 아이디얼이므로 $1 \in \mathfrak{d}_1(A)$, 곧 $\mathfrak{d}_1(A) = \mathbb{Z}[i]$이다. [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (7)에 의해 $(1 + i)(1 - i) = \iota(2)$이므로
   $$
   \begin{aligned}
   \det A &= \iota(2)\iota(3) \\
   &\quad - (1 + i)(1 - i) \\
   &= \iota(6) - \iota(2) \\
   &= \iota(4)
   \end{aligned}
   $$
   이고, 같은 항목의 (5)에 의해 $\mathfrak{d}_2(A) = \iota(4)\mathbb{Z}[i]$이다.

   *대각행렬 쪽.* $B = \operatorname{diag}(1, \iota(4))$에서도 성분 $1$이 있으므로 $\mathfrak{d}_1(B) = \mathbb{Z}[i]$이고 $\mathfrak{d}_2(B) = (\det B)\mathbb{Z}[i] = \iota(4)\mathbb{Z}[i]$이다. $k \ge 3$이면 정의에 의해 $\mathfrak{d}_k(A) = \mathfrak{d}_k(B) = \{0\}$이다. 따라서 [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (3)의 (ㄴ)에서 (ㄱ)로 $A$와 $B$는 동치이다. $\iota(4) \ne 0$이고 $1 \mid \iota(4)$이므로 $B$는 [[smith-normal-form|스미스 표준형의 존재]]의 뜻에서 스미스 표준형이고, 따라서 $A$의 스미스 표준형이다.

2. $S'$이 $A$의 스미스 표준형이고 영이 아닌 대각성분이 $d'_1, \dots, d'_{r'}$이라 하자. $B$와 $S'$이 둘 다 $A$의 스미스 표준형이므로 유일성의 (2)에 의해 $r' = 2$이고 $d'_2$는 $\iota(4)$와 연관원이다. 거꾸로 $u \in \mathbb{Z}[i]^{\times}$이면 존재의 (4)에 의해 $\operatorname{diag}(1, u\iota(4))$도 $A$의 스미스 표준형이다. 가우스 정수의 노름의 (5)에 의해 $\iota(4) = 4 + 0i$의 연관원은 정확히
   $$
   \iota(4), \quad -\iota(4), \quad 4i, \quad -4i
   $$
   이다. 이 넷이 답이다.

3. [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)를 $S = B$에 쓰면 $d_1 = 1$은 가역원이고 $d_2 = \iota(4)$는 가역원이 아니다(가우스 정수의 노름의 (4)에서 가역원은 $\pm 1$, $\pm i$뿐이다). 따라서 $p = 1$, $m = r = 2$이고
   $$
   \operatorname{Coker} A \cong \mathbb{Z}[i]/\iota(4)\mathbb{Z}[i]
   $$
   이다.
:::

:::exercise[곱의 첫 대각성분]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $A \in M_{m \times n}(D)$, $B \in M_{n \times l}(D)$이며 $AB \ne O$라 하자. $A$의 스미스 표준형의 첫 대각성분을 $d_1$, $AB$의 스미스 표준형의 첫 대각성분을 $c_1$이라 하면 $D$에서 $d_1 \mid c_1$임을 보여라.
:::

:::solution
[[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4)에 의해 $A = O$이면 $AB = O$이므로, $AB \ne O$이면 $A \ne O$이다. 따라서 [[smith-normal-form|스미스 표준형의 존재]]의 (6)에 의해 두 스미스 표준형 모두 $r \ge 1$이고 $d_1$, $c_1$이 있다.

[[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)을 $k = 1$에 쓰면 $\mathfrak{d}_1(A) = d_1D$이다. [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (4)에 의해 $A$의 모든 성분은 $\mathfrak{d}_1(A) = d_1D$에 속하고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)에 의해 $d_1$은 $A$의 모든 성분을 나눈다. 존재의 (3)을 $X = I_m$, $Y = B$에 쓰면 $d_1$은 $I_mAB = AB$의 모든 성분을 나눈다. 따라서 $AB$의 모든 성분이 $d_1D$에 속하고, 소행렬식과 소행렬식 아이디얼의 (2)와 (4)에 의해 $\mathfrak{d}_1(AB) \subseteq d_1D$이다. 다시 유일성의 (1)에 의해 $c_1D = \mathfrak{d}_1(AB) \subseteq d_1D$이므로 $c_1 \in d_1D$, 곧 $d_1 \mid c_1$이다.
:::

:::exercise[행렬식이 기약원인 정사각행렬]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $n$이 자연수이며, $A \in M_{n \times n}(D)$의 행렬식 $q = \det A$가 $D$의 [[divisibility-in-integral-domains|기약원]]이라 하자. $A$가 $\operatorname{diag}(1, \dots, 1, q)$와 동치임을 보여라. 곧 $A$와 동치이고 $(i, i)$ 성분이 $i < n$이면 $1$, $i = n$이면 $q$이며 나머지 성분이 $0$인 행렬과 동치이다.
:::

:::solution
[[smith-normal-form|스미스 표준형의 존재]]의 (1)에 의해 $A$의 스미스 표준형 $S$가 있다. 그 영이 아닌 대각성분을 $d_1, \dots, d_r$라 하자. 기약원은 $0$이 아니므로 $\det A \ne 0$이고, [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (5)에 의해 $r = n$이며 $q = ud_1 \cdots d_n$인 가역원 $u$가 있다.

*앞의 $n - 1$개는 가역원.* $n = 1$이면 할 것이 없다. $n \ge 2$라 하고 $a = ud_1 \cdots d_{n-1}$로 두면 $q = a d_n$이다. $q$가 기약원이므로 $a$나 $d_n$이 가역원이다. $d_n$이 가역원이라 하자. $i < n$이면 스미스 표준형의 나누어떨어짐 $d_i \mid d_{i+1} \mid \cdots \mid d_n$을 이어 $d_i \mid d_n$이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $d_n \mid 1$이므로 $d_i \mid 1$, 곧 $d_i$도 가역원이다. 그러면 $q$는 가역원들의 곱이라 가역원이 되어([[field|가역원과 체]]의 (1)) 기약원이라는 데 어긋난다. 따라서 $a$가 가역원이다. $i < n$이면 $d_i$는 $a$를 나누고 $a \mid 1$이므로 $d_i \mid 1$, 곧 $d_i$는 가역원이다.

*대각성분을 바꾸기.* $i < n$이면 $u_i = d_i^{-1}$로, $u_n = a$로 두자. 모두 가역원이고 $u_id_i = 1$($i < n$), $u_nd_n = ad_n = q$이다. 존재의 (4)에 의해 $(i, i)$ 성분이 $u_id_i$인 행렬, 곧 $\operatorname{diag}(1, \dots, 1, q)$도 $A$의 스미스 표준형이고, 특히 $A$와 동치이다.
:::

:::exercise[여핵이 영가군일 조건]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $m \le n$인 자연수 $m$, $n$과 $A \in M_{m \times n}(D)$에 대하여 다음을 보여라.

1. $\operatorname{Coker} A$가 영가군인 것은 정확히 $\mathfrak{d}_m(A) = D$일 때이다.
2. $D = \mathbb{Z}$이고
   $$
   A = \begin{pmatrix} 2 & 3 & 0 \\ 0 & 2 & 3 \end{pmatrix}
   $$
   이면 $\operatorname{Coker} A$는 영가군이지만, $A$의 두 열로 만든 $2 \times 2$ 행렬 셋의 여핵은 어느 것도 영가군이 아니다.
:::

:::solution
$\operatorname{Coker}$와 $K_A$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것, $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다.

1. $S$를 $A$의 [[smith-normal-form|스미스 표준형]], $d_1, \dots, d_r$를 그 영이 아닌 대각성분이라 하고, $p$와 $Z_1, \dots, Z_m$을 [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)의 것이라 하자. 그 (4)에 의해
   $$
   \operatorname{Coker} A \cong \bigoplus_{i=1}^{m-p} Z_{p+i}
   $$
   이고 $0 \le p \le r \le m$이다.

   *여핵이 영가군인 것은 $p = m$일 때.* $p = m$이면 오른쪽은 길이 $0$인 직합이라 [[direct-sum-of-modules|가군의 유한 직합]]의 (2)에 의해 영가군이고, 동형인 $\operatorname{Coker} A$도 원소가 하나뿐이다. $p < m$이면 마지막 성분 $Z_m$은 $m \le r$일 때 가역원이 아닌 $d_m$에 대한 $D/d_mD$이고, $m > r$일 때 $D$이다. 앞의 경우 $1 \notin d_mD$이므로($1 = d_mc$이면 $d_m$이 가역원) $1 + d_mD \ne 0$이고, 뒤의 경우 $1 \ne 0$이다. 그러므로 마지막 성분만 그 원소이고 나머지 성분이 $0$인 직합의 원소는 영원이 아니고, $\operatorname{Coker} A$도 영가군이 아니다.

   *$p = m$인 것은 $\mathfrak{d}_m(A) = D$일 때.* $p = m$이면 $r = m$이고 $d_1, \dots, d_m$이 모두 가역원이다. 거꾸로 $r = m$이고 $d_1, \dots, d_m$이 모두 가역원이면 $p$의 유일성에 의해 $p = m$이다. 한편 [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)에 의해 $r < m$이면 $\mathfrak{d}_m(A) = \{0\} \ne D$이고, $r = m$이면 $\mathfrak{d}_m(A) = (d_1 \cdots d_m)D$이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $(d_1 \cdots d_m)D = D$인 것은 정확히 $d_1 \cdots d_m$이 가역원일 때이고, 이것은 모든 $d_i$가 가역원인 것과 같다. 모두 가역원이면 곱도 가역원이고([[field|가역원과 체]]의 (1)), 곱 $d_1 \cdots d_m$이 가역원이면 각 $d_i$는 곱을 나누고 곱은 $1$을 나누므로 $d_i \mid 1$이기 때문이다. 두 문단을 합치면 $\operatorname{Coker} A$가 영가군인 것은 정확히 $\mathfrak{d}_m(A) = D$일 때이다.

2. *세 행렬식.* 열 $j$와 $l$만 남긴 $2 \times 2$ 행렬을 $A_{jl}$로 쓰면
   $$
   \begin{gathered}
   \det A_{12} = 4, \quad \det A_{13} = 6, \\
   \det A_{23} = 9
   \end{gathered}
   $$
   이다($\det A_{23} = 3 \cdot 3 - 0 \cdot 2$). 이 셋이 $A$의 $2$차 소행렬식 전부이다.

   *$\operatorname{Coker} A$.* $\mathfrak{d}_2(A)$는 $4$와 $9$를 품는 아이디얼이므로 $9 - 2 \cdot 4 = 1$을 품고, $\mathfrak{d}_2(A) = \mathbb{Z}$이다. $m = 2 \le n = 3$이므로 1에 의해 $\operatorname{Coker} A$는 영가군이다. 곧 $K_A = \mathbb{Z}^2$이고, $A$의 세 열이 $\mathbb{Z}$-가군 $\mathbb{Z}^2$를 생성한다.

   *두 열만으로는.* $A_{jl}$은 정사각행렬이므로 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_2(A_{jl}) = (\det A_{jl})\mathbb{Z}$이고, 이것은 $4\mathbb{Z}$, $6\mathbb{Z}$, $9\mathbb{Z}$ 가운데 하나라 $1$을 품지 않는다. 1을 $m = n = 2$에 쓰면 $\operatorname{Coker} A_{jl}$은 영가군이 아니다. 따라서 세 열이 함께라야 $\mathbb{Z}^2$를 생성하고, 어느 두 열도 그것만으로는 $\mathbb{Z}^2$를 생성하지 않는다.
:::

:::exercise[행렬식과 1차 소행렬식 아이디얼이 같은 두 정수 행렬]
정수 행렬
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 4 \end{pmatrix}, \\
B = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 8 \end{pmatrix}
\end{gathered}
$$
은 행렬식이 같고 $\mathfrak{d}_1(A) = \mathfrak{d}_1(B)$임을 확인하고, $A$와 $B$가 동치가 아님을 보여라. 둘의 영이 아닌 대각성분이 모두 양수인 스미스 표준형을 구하라.
:::

:::solution
$\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다.

*행렬식과 1차.* 두 행렬 모두 위삼각행렬이라 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 첫째 열 전개를 두 번 하면 행렬식은 대각성분의 곱이고, $\det A = 1 \cdot 2 \cdot 4 = 8$, $\det B = 1 \cdot 1 \cdot 8 = 8$이다. 두 행렬 모두 성분 $1$을 가지므로 소행렬식과 소행렬식 아이디얼의 (4)에 의해 $\mathfrak{d}_1(A) = \mathfrak{d}_1(B) = \mathbb{Z}$이다.

*2차.* $A$의 아홉 개의 $2$차 소행렬식을 문제 1의 표기 $\Delta_{jj', ll'}$로 적으면
$$
\begin{aligned}
&2, \ 2, \ 0, \quad 0, \ 4, \ 4, \quad 0, \ 0, \ 8
\end{aligned}
$$
이다(행의 쌍 $12$, $13$, $23$마다 열의 쌍 $12$, $13$, $23$의 차례). 예컨대 $\Delta_{12,23} = 1 \cdot 2 - 1 \cdot 2 = 0$, $\Delta_{13,23} = 1 \cdot 4 - 1 \cdot 0 = 4$이다. 모두 짝수이고 $\Delta_{12,12} = 2$가 그 가운데 있으므로 같은 항목의 (3)에 의해 $\mathfrak{d}_2(A) = 2\mathbb{Z}$이다. 한편 $B$의 $\Delta_{12,12} = 1 \cdot 1 - 1 \cdot 0 = 1$이므로 $\mathfrak{d}_2(B) = \mathbb{Z}$이다.

*동치가 아니다.* $\mathfrak{d}_2(A) = 2\mathbb{Z} \ne \mathbb{Z} = \mathfrak{d}_2(B)$이므로 [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (5)에 의해 $A$와 $B$는 동치가 아니다.

*스미스 표준형.* 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_3(A) = \mathfrak{d}_3(B) = 8\mathbb{Z}$이다. 영이 아닌 대각성분이 양수인 스미스 표준형의 대각성분을 $d_1, d_2, d_3$이라 하면 [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)과, 주 아이디얼이 같은 두 양의 정수는 같다는 것([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)와 (9)의 (ii))에 의해 $A$에서는 $d_1 = 1$, $d_1d_2 = 2$, $d_1d_2d_3 = 8$이므로 $\operatorname{diag}(1, 2, 4)$이고, $B$에서는 $d_1 = 1$, $d_1d_2 = 1$, $d_1d_2d_3 = 8$이므로 $\operatorname{diag}(1, 1, 8)$이다. 행렬식과 $\mathfrak{d}_1$만으로는 둘째 대각성분과 셋째 대각성분이 어떻게 나뉘는지 알 수 없다.
:::

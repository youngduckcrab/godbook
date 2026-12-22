---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "2장 8절 Exercises, 연습문제 4, 5 (p.23), 연습문제 9 (p.24) — 문제 '행렬 S 로 정한 식이 주는 닫힌 행렬군'과 같은 발상(출처의 4 와 5 는 특정한 대각행렬 g 와 반대칭 꼴의 행렬 J 로 정한 군을 식 AᵀgA = g, AᵀJA = J 로 나타내게 하고, 9 는 Sp(1; ℝ) = SL(2; ℝ) 를 보이게 한다)"
  - ref: hall-groups-and-representations
    loc: "2장 1.1 Counterexamples (p.9) — 문제 '성분이 유리수인 회전행렬의 군'과 비슷한 발상(출처는 성분이 유리수인 가역행렬 전체가 닫혀 있지 않다고 적는다)"
  - ref: judson-abstract-algebra
    loc: "12.4 Exercises, 연습문제 12 (p.156) — 문제 '유클리드 군의 원소를 고정점으로 옮겨 보기'와 겹치는 발상(출처는 x ≠ 0 인 E(2) 의 원소 (A, x) 의 위수가 무한한지 묻는다)"
added: 2026-12-22
---

:::exercise[2 × 2 실행렬의 노름과 행렬식]
$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$가 $2 \times 2$ 실행렬이라 하자.

1. $\lVert A \rVert_F^2 - 2\det A$와 $\lVert A \rVert_F^2 + 2\det A$를 각각 제곱 두 개의 합으로 쓰고, $2|\det A| \le \lVert A \rVert_F^2$임을 보여라.
2. $A \in SL_2(\mathbb{R})$이면 $\lVert A \rVert_F \ge \sqrt{2}$이고, 등호가 성립하는 것은 정확히 $A \in \operatorname{SO}(2)$일 때임을 보여라.
3. $A \in SL_2(\mathbb{R})$이면 $\lVert A^{-1} \rVert_F = \lVert A \rVert_F$임을 보여라. $SL_3(\mathbb{R})$의 원소 $B = \operatorname{diag}(4, \tfrac{1}{2}, \tfrac{1}{2})$에서는 $\lVert B^{-1} \rVert_F$와 $\lVert B \rVert_F$가 같은가?
:::

:::solution
"노름의 정의"는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 정의이다. 이에 의해 $\lVert A \rVert_F^2 = a^2 + b^2 + c^2 + d^2$이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det A = ad - bc$이다.

**1.** 전개하면

$$
\begin{aligned}
&\lVert A \rVert_F^2 - 2\det A \\
&\quad = a^2 - 2ad + d^2 + b^2 + 2bc + c^2 \\
&\quad = (a - d)^2 + (b + c)^2, \\
&\lVert A \rVert_F^2 + 2\det A \\
&\quad = (a + d)^2 + (b - c)^2
\end{aligned}
$$

이다. 두 값은 $0$ 이상이므로 $2\det A \le \lVert A \rVert_F^2$이고 $-2\det A \le \lVert A \rVert_F^2$이다. 곧 $2|\det A| \le \lVert A \rVert_F^2$이다.

**2.** $\det A = 1$이므로 1에 의해

$$
\lVert A \rVert_F^2 = 2 + (a - d)^2 + (b + c)^2 \ge 2
$$

이고, 등호가 성립하는 것은 정확히 $d = a$이고 $b = -c$일 때이다. 이때 $A = \begin{pmatrix} a & -c \\ c & a \end{pmatrix}$이고 $a^2 + c^2 = \det A = 1$이므로, $z = a + ci$는 $\mathbb{T}$의 원소이고 $A$는 [[rotation-group|직교군과 회전군]]의 (4)의 (i)의 함수의 $z$에서의 값이다. 따라서 $A \in \operatorname{SO}(2)$이다. 거꾸로 $A \in \operatorname{SO}(2)$이면 직교군과 회전군의 (1)에 의해 $\lVert A \rVert_F = \sqrt{2}$이다.

**3.** [[special-linear-group|특수선형군]]의 (4)에 의해 $A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$이고, 네 성분의 제곱의 합은 $A$의 것과 같다. 따라서 $\lVert A^{-1} \rVert_F = \lVert A \rVert_F$이다.

$3 \times 3$에서는 그렇지 않다. $\det B = 4 \cdot \tfrac{1}{2} \cdot \tfrac{1}{2} = 1$이고 $B^{-1} = \operatorname{diag}(\tfrac{1}{4}, 2, 2)$이므로

$$
\begin{aligned}
\lVert B \rVert_F^2 &= 16 + \tfrac{1}{4} + \tfrac{1}{4} = \tfrac{33}{2}, \\
\lVert B^{-1} \rVert_F^2 &= \tfrac{1}{16} + 4 + 4 = \tfrac{129}{16}
\end{aligned}
$$

이다. $\tfrac{33}{2} = \tfrac{264}{16} \ne \tfrac{129}{16}$이므로 두 노름은 다르다.
:::

:::exercise[가역인 2 × 2 위삼각행렬의 군]
$$
B = \left\{ \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} : \begin{aligned} &a, b, d \in \mathbb{R}, \\ &ad \ne 0 \end{aligned} \right\}
$$
라 하자.

1. $B$가 닫힌 행렬군임을 보여라.
2. $B$는 $M_{2 \times 2}(\mathbb{R})$에서 닫힌집합이 아님을 보여라.
3. $B \cap \operatorname{O}(2)$의 원소를 모두 구하여라.
4. $B$는 $GL_2(\mathbb{R})$의 정규부분군인가?
:::

:::solution
"노름과 거리의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 번호이다.

**1.** $\det \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} = ad$이므로 $B$는 $GL_2(\mathbb{R})$의 부분집합이고, $(2, 1)$ 성분이 $0$인 행렬 전체를 $E$라 하면 $B = GL_2(\mathbb{R}) \cap E$이다. $I_2 \in B$이고

$$
\begin{aligned}
&\begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \begin{pmatrix} a' & b' \\ 0 & d' \end{pmatrix} \\
&\quad = \begin{pmatrix} aa' & ab' + bd' \\ 0 & dd' \end{pmatrix}, \\
&\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}^{-1} \\
&\quad = \begin{pmatrix} a^{-1} & -a^{-1} b d^{-1} \\ 0 & d^{-1} \end{pmatrix}
\end{aligned}
$$

이므로 $B$는 $GL_2(\mathbb{R})$의 부분군이다. $E$는 $M_{2 \times 2}(\mathbb{R})$의 $\mathbb{R}$ 위의 부분공간이므로 노름과 거리의 (6)에 의해 닫힌집합이고, [[closed-matrix-group|닫힌 행렬군]]의 (1)의 (나)에 의해 $B$는 닫힌 행렬군이다.

**2.** 영행렬 $O$는 $B$의 원소가 아니다. $\varepsilon > 0$이 실수일 때 $s = \tfrac{\varepsilon}{2}$로 두면 $sI_2 \in B$이고

$$
\lVert sI_2 - O \rVert_F = \sqrt{2}\, s < \varepsilon
$$

이다. [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 $B$는 $M_{2 \times 2}(\mathbb{R})$에서 닫힌집합이 아니다.

**3.** $Q = \begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$일 때

$$
Q^T Q = \begin{pmatrix} a^2 & ab \\ ab & b^2 + d^2 \end{pmatrix}
$$

이다. 이것이 $I_2$이면 $a^2 = 1$에서 $a \ne 0$이고, $ab = 0$에서 $b = 0$, 따라서 $d^2 = 1$이다. 거꾸로 $a, d \in \{1, -1\}$이고 $b = 0$이면 $Q^T Q = I_2$이다. 곧 $B \cap \operatorname{O}(2)$는 네 행렬 $I_2$, $-I_2$, $\operatorname{diag}(1, -1)$, $\operatorname{diag}(-1, 1)$로 이루어진다.

**4.** 아니다. $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $P^{-1} = P$이고

$$
P \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} P^{-1} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \notin B
$$

이다. $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \in B$이므로 $B$는 $GL_2(\mathbb{R})$의 [[normal-subgroup|정규부분군]]이 아니다.
:::

:::exercise[행렬 S 로 정한 식이 주는 닫힌 행렬군]
$n$이 자연수이고 $S \in GL_n(\mathbb{R})$라 하자.
$$
G_S = \{A \in M_{n \times n}(\mathbb{R}) : A^T S A = S\}
$$
로 둔다. 예컨대 $G_{I_n} = \operatorname{O}(n)$이다.

1. $A \in G_S$이면 $\det A$는 $1$이거나 $-1$임을 보여라.
2. $G_S$는 $M_{n \times n}(\mathbb{R})$에서 닫힌집합이고 닫힌 행렬군임을 보여라.
3. $n = 2$이고 $S = \mathsf{J}_1 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이면 $G_S = SL_2(\mathbb{R})$임을 보여라.
4. $n = 2$이고 $S = \operatorname{diag}(1, -1)$일 때, $G_S$의 원소이지만 $\operatorname{O}(2)$의 원소가 아닌 행렬을 하나 찾아라.
:::

:::solution
**1.** [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (4)와 $\det A^T = \det A$([[determinant-of-transpose|전치행렬의 행렬식]]의 (1))에 의해 $(\det A)^2 \det S = \det S$이다. $S$가 가역이므로 $\det S \ne 0$이고 $(\det A)^2 = 1$이다.

**2.** *부분군.* 1에 의해 $G_S$의 원소는 가역이다. $I_n^T S I_n = S$이므로 $I_n \in G_S$이다. $A, B \in G_S$이면

$$
\begin{aligned}
(AB)^T S (AB) &= B^T (A^T S A) B \\
&= B^T S B = S
\end{aligned}
$$

이다. 또 $A^T S A = S$의 왼쪽에 $(A^{-1})^T = (A^T)^{-1}$를, 오른쪽에 $A^{-1}$을 곱하면 $S = (A^{-1})^T S A^{-1}$이다. 따라서 $G_S$는 $GL_n(\mathbb{R})$의 부분군이다.

*닫힌집합.* $A$에서의 값이 $A^T S A$인 함수 $f : M_{n \times n}(\mathbb{R}) \to M_{n \times n}(\mathbb{R})$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이다. 한 점 집합 $\{S\}$는 닫힌집합이고([[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (5)) $G_S = f^{-1}(\{S\})$이므로, [[continuity-criteria|연속의 판정]]의 (1)에 의해 $G_S$는 닫힌집합이다. 이제 [[closed-matrix-group|닫힌 행렬군]]의 (1)의 마지막 문장에 의해 $G_S$는 닫힌 행렬군이다.

**3.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $\mathsf{J}_1 A = \begin{pmatrix} -c & -d \\ a & b \end{pmatrix}$이고

$$
\begin{aligned}
&A^T \mathsf{J}_1 A \\
&= \begin{pmatrix} -ac + ca & -ad + cb \\ -bc + da & -bd + db \end{pmatrix} \\
&= (\det A)\, \mathsf{J}_1
\end{aligned}
$$

이다. $\mathsf{J}_1$은 영행렬이 아니므로 $A^T \mathsf{J}_1 A = \mathsf{J}_1$인 것은 정확히 $\det A = 1$일 때이다.

**4.** $A = \tfrac{1}{3} \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$로 둔다. $A^T = A$이고

$$
\begin{aligned}
&A^T S A \\
&= \tfrac{1}{9} \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} \begin{pmatrix} 5 & 4 \\ -4 & -5 \end{pmatrix} \\
&= \tfrac{1}{9} \begin{pmatrix} 9 & 0 \\ 0 & -9 \end{pmatrix} = S
\end{aligned}
$$

이므로 $A \in G_S$이다. 그러나 $\lVert A \rVert_F^2 = \tfrac{25 + 16 + 16 + 25}{9} = \tfrac{82}{9} \ne 2$이므로, [[rotation-group|직교군과 회전군]]의 (1)에 의해 $A \notin \operatorname{O}(2)$이다.
:::

:::exercise[유클리드 군의 원소를 고정점으로 옮겨 보기]
$n$이 자연수이고 $A \in \operatorname{O}(n)$, $p \in \mathbb{R}^n$이라 하자. 블록으로 적은 행렬은 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (2)의 유클리드 군의 원소이고,
$$
T_p = \begin{pmatrix} I_n & p \\ 0 & 1 \end{pmatrix}
$$
로 쓴다.

1. 다음을 보여라.

   $$
   \begin{aligned}
   &T_p \begin{pmatrix} A & 0 \\ 0 & 1 \end{pmatrix} T_p^{-1} \\
   &\quad = \begin{pmatrix} A & p - Ap \\ 0 & 1 \end{pmatrix}
   \end{aligned}
   $$

2. $n = 2$이고 $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $v = (2, 0)$이라 하자. $g = \begin{pmatrix} R & v \\ 0 & 1 \end{pmatrix}$에 대하여 $g = T_p \begin{pmatrix} R & 0 \\ 0 & 1 \end{pmatrix} T_p^{-1}$인 $p \in \mathbb{R}^2$를 구하여라.
3. $g^2$과 $g$의 위수를 구하여라.
4. $v \in \mathbb{R}^n$이 영벡터가 아니면, $T_v = T_p \begin{pmatrix} A & 0 \\ 0 & 1 \end{pmatrix} T_p^{-1}$인 $A \in \operatorname{O}(n)$과 $p \in \mathbb{R}^n$은 없음을 보여라. $T_v$의 위수는 유한한가?
:::

:::solution
블록끼리의 곱은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)의 (iii)으로 계산한다. 이에 의해

$$
\begin{aligned}
&\begin{pmatrix} A & v \\ 0 & 1 \end{pmatrix} \begin{pmatrix} A' & v' \\ 0 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} AA' & Av' + v \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다. 특히 $T_v T_{v'} = T_{v + v'}$이고 $T_p^{-1} = T_{-p}$이다.

**1.** 위의 식을 두 번 쓰면

$$
\begin{aligned}
&T_p \begin{pmatrix} A & 0 \\ 0 & 1 \end{pmatrix} T_{-p} \\
&\quad = \begin{pmatrix} A & p \\ 0 & 1 \end{pmatrix} \begin{pmatrix} I_n & -p \\ 0 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} A & p - Ap \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다.

**2.** 1에 의해 $p - Rp = v$인 $p = (p_1, p_2)$를 구하면 된다. $Rp = (-p_2, p_1)$이므로 $p_1 + p_2 = 2$, $p_2 - p_1 = 0$이고 $p = (1, 1)$이다. 거꾸로 이 $p$는 $p - Rp = (1, 1) - (-1, 1) = (2, 0)$을 만족한다.

**3.** $h = \begin{pmatrix} R & 0 \\ 0 & 1 \end{pmatrix}$로 두면 $g = T_p h T_p^{-1}$이므로 자연수 $k$에서 $g^k = T_p h^k T_p^{-1}$이다. $R^2 = -I_2$이므로 1을 $A = -I_2$로 쓰면

$$
\begin{aligned}
g^2 &= \begin{pmatrix} -I_2 & 2p \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} -1 & 0 & 2 \\ 0 & -1 & 2 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$

이고, $R^4 = I_2$에서 $h^4 = I_3$이므로 $g^4 = I_3$이다. $g^2 \ne I_3$이므로 $g$의 위수는 $4$의 약수이면서 $1$도 $2$도 아니다([[order-of-an-element|원소의 위수]]의 (2)). 따라서 위수는 $4$이다.

**4.** 그런 $A$와 $p$가 있다면 1에 의해 $A = I_n$이고 $v = p - Ap = p - p = 0$이다. $v$는 영벡터가 아니므로 그런 $A$와 $p$는 없다. 또 $T_v T_{v'} = T_{v + v'}$에서 귀납법으로 자연수 $k$마다 $T_v^k = T_{kv}$이고, $v \ne 0$이므로 $kv \ne 0$, 곧 $T_v^k \ne I_{n+1}$이다. 따라서 $T_v$의 위수는 무한하다.
:::

:::exercise[성분이 유리수인 회전행렬의 군]
$K$를 성분이 모두 유리수인 $\operatorname{SO}(2)$의 원소 전체의 집합이라 하고, 실수 $s$에 대하여
$$
A_s = \frac{1}{1 + s^2} \begin{pmatrix} 1 - s^2 & -2s \\ 2s & 1 - s^2 \end{pmatrix}
$$
로 둔다.

1. $K$는 $\operatorname{SO}(2)$의 부분군임을 보여라.
2. 모든 실수 $s$에서 $A_s \in \operatorname{SO}(2)$이고, $s$가 유리수이면 $A_s \in K$임을 보여라. $A_{2/5}$를 구하여라.
3. $s_0 = \sqrt{2} - 1$일 때 $A_{s_0}$을 구하여라.
4. $K$가 닫힌 행렬군이 아님을 보여라.
:::

:::solution
"조밀성의 ($n$)"은 [[rationals-are-dense|유리수의 조밀성]]의 번호이다.

**1.** $I_2 \in K$이다. $P, Q \in K$이면 $PQ$의 성분은 유리수의 곱과 합이므로 조밀성의 (1)에 의해 유리수이고, $Q^{-1} = Q^T$([[rotation-group|직교군과 회전군]]의 (1))의 성분은 $Q$의 성분이다. $\operatorname{SO}(2)$가 군이므로 $PQ, Q^{-1} \in \operatorname{SO}(2)$이고, 따라서 둘은 $K$의 원소이다.

**2.** $1 + s^2 > 0$이고

$$
\begin{aligned}
&(1 - s^2)^2 + (2s)^2 \\
&\quad = 1 + 2s^2 + s^4 = (1 + s^2)^2
\end{aligned}
$$

이므로 $a = (1 - s^2)/(1 + s^2)$, $b = 2s/(1 + s^2)$로 두면 $a^2 + b^2 = 1$이고 $A_s = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$이다. 직교군과 회전군의 (4)의 (i)에 의해 $A_s \in \operatorname{SO}(2)$이다. $s$가 유리수이면 조밀성의 (1)에 의해 $a$와 $b$는 유리수이므로 $A_s \in K$이다. $s = \tfrac{2}{5}$이면 $1 + s^2 = \tfrac{29}{25}$, $1 - s^2 = \tfrac{21}{25}$, $2s = \tfrac{20}{25}$이므로

$$
A_{2/5} = \frac{1}{29} \begin{pmatrix} 21 & -20 \\ 20 & 21 \end{pmatrix}
$$

이다.

**3.** $s_0^2 = 3 - 2\sqrt{2}$이므로

$$
\begin{aligned}
1 - s_0^2 &= 2\sqrt{2} - 2 = 2s_0, \\
1 + s_0^2 &= 4 - 2\sqrt{2} \\
&= 2\sqrt{2}\,(\sqrt{2} - 1) = 2\sqrt{2}\, s_0
\end{aligned}
$$

이다. $s_0 > 0$이므로 나눌 수 있고

$$
A_{s_0} = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}
$$

이다.

**4.** $\varepsilon > 0$이 실수라 하자. $s$에서의 값이 $A_s$인 함수 $\mathbb{R} \to M_{2 \times 2}(\mathbb{R})$의 네 성분 함수는 분모가 $0$이 되지 않는 몫이므로 연속이고([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)), [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)에 의해 이 함수는 연속이다. 따라서 $|s - s_0| < \delta$이면 $\lVert A_s - A_{s_0} \rVert_F < \varepsilon$인 실수 $\delta > 0$이 있다. 조밀성의 (2)에 의해 $s_0 < s < s_0 + \delta$인 유리수 $s$가 있고, 2에 의해 $A_s \in K$이며 $\lVert A_s - A_{s_0} \rVert_F < \varepsilon$이다.

한편 $A_{s_0}$의 $(1, 1)$ 성분 $c = \tfrac{1}{\sqrt{2}}$이 유리수라면 $c^{-1} = \sqrt{2}$도 유리수인데(조밀성의 (1)), 이것은 $\sqrt{2}$가 [[sqrt2-is-irrational|무리수]]라는 것에 어긋난다. 따라서 $A_{s_0} \in GL_2(\mathbb{R})$이지만 $A_{s_0} \notin K$이다. [[closed-matrix-group|닫힌 행렬군]]의 (1)의 (다)가 성립하지 않으므로 $K$는 닫힌 행렬군이 아니다.
:::

:::exercise[유니터리 행렬을 절댓값이 1인 수와 SU(n)의 원소로 나누기]
$n$이 자연수이고, $\mathbb{T} \times \operatorname{SU}(n)$은 두 군의 [[external-direct-product|직곱]]이라 하자.

1. $Q = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \in \operatorname{U}(2)$를 $zS$ ($z \in \mathbb{T}$, $S \in \operatorname{SU}(2)$)로 쓰는 방법을 모두 구하여라.
2. $(z, S)$에서의 값이 $zS$인 함수 $\mu : \mathbb{T} \times \operatorname{SU}(n) \to \operatorname{U}(n)$이 군 준동형임을 보여라.
3. $Q \in \operatorname{U}(n)$마다 $\mu(z, S) = Q$인 $(z, S)$는 정확히 $n$개임을 보여라.
4. $\mu$의 핵을 구하여라.
:::

:::solution
"유니터리 군의 ($n$)"은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 번호이다. $z \in \mathbb{C}$이고 $S$가 $n \times n$ 복소 행렬이면 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (iii)에 의해 $\det(zS) = z^n \det S$이다. 또 [[conjugate-transpose|켤레전치]]의 (2)에 의해 $(zS)^* = \overline{z} S^*$이므로, $z \in \mathbb{T}$이고 $S \in \operatorname{U}(n)$이면 $(zS)^*(zS) = \overline{z}z\, S^* S = I_n$, 곧 $zS \in \operatorname{U}(n)$이다.

**1.** $Q = zS$이면 $-1 = \det Q = z^2$이므로 [[complex-field|복소수체]]의 (5)에 의해 $z = i$이거나 $z = -i$이다. $i^{-1} = -i$, $(-i)^{-1} = i$이므로 $S = z^{-1} Q$는 차례로 $-iQ$, $iQ$이다. 거꾸로 두 행렬은 $\operatorname{U}(2)$의 원소이고, 행렬식이 차례로 $(-i)^2(-1) = 1$과 $i^2(-1) = 1$이므로 $\operatorname{SU}(2)$의 원소이다. 따라서 방법은 정확히 둘

$$
\begin{aligned}
Q &= i \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} \\
&= (-i) \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}
\end{aligned}
$$

이다.

**2.** 위에서 보았듯이 $\mu$의 값은 $\operatorname{U}(n)$에 든다. $z, z' \in \mathbb{T}$, $S, S' \in \operatorname{SU}(n)$이면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4)에 의해

$$
\begin{aligned}
\mu(zz', SS') &= zz'\,SS' = (zS)(z'S') \\
&= \mu(z, S)\,\mu(z', S')
\end{aligned}
$$

이므로 $\mu$는 준동형이다.

**3.** $\mu(z, S) = Q$이면 $z^n = z^n \det S = \det Q$이고 $S = z^{-1}Q$이다. 거꾸로 $z^n = \det Q$인 복소수 $z$가 있다고 하자. 유니터리 군의 (1)에 의해 $|\det Q| = 1$이므로 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (4)에 의해 $z \in \mathbb{T}$이다. $z^{-1} \in \mathbb{T}$이므로 $S = z^{-1}Q$는 $\operatorname{U}(n)$의 원소이고, $\det S = z^{-n} \det Q = 1$이므로 $S \in \operatorname{SU}(n)$이며 $\mu(z, S) = Q$이다. 따라서 $(z, S)$를 $z$로 보내는 대응은 $\mu(z, S) = Q$인 순서쌍 전체에서 $\det Q$의 $n$제곱근 전체로 가는 전단사이고, $\det Q \ne 0$이므로 복소수의 n제곱근의 (1)에 의해 그 개수는 $n$이다. 특히 $n \ge 1$이므로 $\mu$는 전사이다.

**4.** 3을 $Q = I_n$에 쓰면 $\det I_n = 1$이므로

$$
\operatorname{Ker} \mu = \{(\omega, \omega^{-1} I_n) : \omega^n = 1\}
$$

이다. 원소가 $n$개이고, $n = 1$이면 항등원 하나뿐이다.
:::

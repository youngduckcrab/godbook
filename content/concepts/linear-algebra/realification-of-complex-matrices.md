---
title: 복소 행렬을 실행렬로 옮기기
title_en: Writing Complex Matrices as Real Matrices
aliases: [복소 행렬의 실행렬 표현, realification]
kind: proposition
field: linear-algebra
msc: ["15B99", "15A30"]
level: undergrad
summary: m × n 복소 행렬을 실수부와 허수부로 만든 2m × 2n 실행렬로 옮기는 함수는 합, 곱, 단위행렬을 보존하고 켤레전치를 전치로 바꾸며 노름을 √2 배로 만든다. 그 상은 한 행렬과 교환하는 실행렬 전체이고, 가역인 것은 가역인 것과, 유니터리 행렬은 직교행렬과 맞물리며, 행렬식은 절댓값의 제곱이 되고, 행렬 지수는 행렬 지수로 옮겨진다.
requires: [matrix-over-a-ring, matrix-product-over-a-ring, conjugate-transpose, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, matrix-exponential, matrix-space-metric, homeomorphism, unitary-matrix, orthogonal-matrix, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, continuity-in-metric-spaces, determinant-over-a-field, determinant-function-over-a-commutative-ring, modulus-of-complex-number, complex-series]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "2장 7절 Lie Groups, Theorem 2.15 뒤의 설명 가운데 복소 행렬의 문단, p.22"
    checked: original
    note: "출처는 n × n 복소 행렬의 공간을 실수 2n² 개의 공간으로 보면 GL(n; ℝ) 이 리 군임을 보인 논의로 GL(n; ℂ) 도 리 군임을 보일 수 있다고 적는다. 이 항목은 거기에 더해 곱까지 보존하도록 크기가 두 배인 실행렬로 옮기는 함수를 정하고 그 성질을 증명한다. 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$m$, $n$, $r$은 자연수이다. 복소 행렬, 실행렬, 실수부 $\operatorname{Re} C$와 허수부 $\operatorname{Im} C$, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치행렬은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 켤레전치 $C^*$는 [[conjugate-transpose|켤레전치]], 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 행렬 지수 $\exp$와 거듭제곱은 [[matrix-exponential|행렬 지수]]의 것이다. 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이고, 실수 $t$에 대하여 $tC$는 $\iota(t)C$이다.

**블록으로 쓰기.** $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고 $P, Q, S, T \in M_{m \times n}(F)$이면
$$
\begin{pmatrix} P & Q \\ S & T \end{pmatrix}
$$
는 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$에서 $(j, k)$, $(j, n + k)$, $(m + j, k)$, $(m + j, n + k)$ 성분이 차례로 $p_{j,k}$, $q_{j,k}$, $s_{j,k}$, $t_{j,k}$인 $M_{2m \times 2n}(F)$의 원소이다. $M_{2m \times 2n}(F)$의 모든 원소는 이 꼴로 정확히 한 가지로 쓸 수 있다.

**실행렬로 옮기기.** $C \in M_{m \times n}(\mathbb{C})$에 대하여
$$
\mathsf{R}_{m,n}(C) = \begin{pmatrix} \operatorname{Re} C & -\operatorname{Im} C \\ \operatorname{Im} C & \operatorname{Re} C \end{pmatrix}
$$
로 정하여 함수 $\mathsf{R}_{m,n} : M_{m \times n}(\mathbb{C}) \to M_{2m \times 2n}(\mathbb{R})$를 얻는다. $\mathsf{R}_{n,n}$을 $\mathsf{R}_n$으로 쓴다. 특히 $\mathsf{R}_1$은 성분이 $a + bi$인 $1 \times 1$ 행렬을 $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$로 보낸다. 또
$$
\mathsf{J}_n = \mathsf{R}_n(iI_n) = \begin{pmatrix} O & -I_n \\ I_n & O \end{pmatrix}
$$
로 쓴다.

다음이 성립한다. 아래에서 $C, D \in M_{m \times n}(\mathbb{C})$, $E \in M_{n \times r}(\mathbb{C})$이다.

1. (연산을 보존한다) $\mathsf{R}_{m,n}$은 단사이고, 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\mathsf{R}_{m,n}(C + D) \\
   &\quad = \mathsf{R}_{m,n}(C) + \mathsf{R}_{m,n}(D), \\
   &\mathsf{R}_{m,n}(tC) = t\,\mathsf{R}_{m,n}(C), \\
   &\mathsf{R}_{m,r}(CE) = \mathsf{R}_{m,n}(C)\,\mathsf{R}_{n,r}(E), \\
   &\mathsf{R}_{n,m}(C^*) = \mathsf{R}_{m,n}(C)^T
   \end{aligned}
   $$
   이다. 또 $\mathsf{R}_n(I_n) = I_{2n}$이다.
2. (상) $X \in M_{2n \times 2n}(\mathbb{R})$에 대하여, $X = \mathsf{R}_n(C)$인 $C \in M_{n \times n}(\mathbb{C})$가 있는 것은 정확히 $X\mathsf{J}_n = \mathsf{J}_n X$일 때이다.
3. (노름) $\lVert \mathsf{R}_{m,n}(C) \rVert_F = \sqrt{2}\, \lVert C \rVert_F$이다. $\mathsf{R}_{m,n}$의 상은 $M_{2m \times 2n}(\mathbb{R})$에서 닫힌집합이고, $\mathsf{R}_{m,n}$을 그 상으로의 함수로 본 것은 [[homeomorphism|위상동형사상]]이다.
4. (가역과 유니터리) $C \in M_{n \times n}(\mathbb{C})$가 가역인 것은 정확히 $\mathsf{R}_n(C)$가 가역일 때이고, 이때 $\mathsf{R}_n(C)^{-1} = \mathsf{R}_n(C^{-1})$이다. $C$가 [[unitary-matrix|유니터리 행렬]]인 것은 정확히 $\mathsf{R}_n(C)$가 [[orthogonal-matrix|직교행렬]]일 때이다.
5. (행렬식) $C \in M_{n \times n}(\mathbb{C})$이면 $\det \mathsf{R}_n(C) = |\det C|^2$이다.
6. (행렬 지수) $C \in M_{n \times n}(\mathbb{C})$이면 $\exp(\mathsf{R}_n(C)) = \mathsf{R}_n(\exp(C))$이다. 왼쪽은 실행렬의, 오른쪽의 $\exp(C)$는 복소 행렬의 행렬 지수이다.
7. (실행렬) $A \in M_{m \times n}(\mathbb{R})$이면 $\mathsf{R}_{m,n}(\iota(A)) = \begin{pmatrix} A & O \\ O & A \end{pmatrix}$이다.
:::

:::english
Let $m$, $n$, $r$ be natural numbers. Complex matrices, real matrices, the real part $\operatorname{Re} C$ and the imaginary part $\operatorname{Im} C$, and the transferred matrix $\iota(A)$ are those of matrices over a ring; products and transposes, the conjugate transpose $C^*$, invertibility and inverses, determinants, the matrix exponential $\exp$ and powers are those of the corresponding entries. The norm $\lVert \cdot \rVert_F$ and the metric are those of spaces of matrices, and for a real number $t$, $tC$ means $\iota(t)C$.

**Block notation.** If $F$ is $\mathbb{R}$ or $\mathbb{C}$ and $P, Q, S, T \in M_{m \times n}(F)$, then
$$
\begin{pmatrix} P & Q \\ S & T \end{pmatrix}
$$
is the element of $M_{2m \times 2n}(F)$ whose entries at $(j, k)$, $(j, n + k)$, $(m + j, k)$, $(m + j, n + k)$ are $p_{j,k}$, $q_{j,k}$, $s_{j,k}$, $t_{j,k}$ in this order, for all $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$. Every element of $M_{2m \times 2n}(F)$ can be written in this form in exactly one way.

**Transfer to real matrices.** For $C \in M_{m \times n}(\mathbb{C})$ put
$$
\mathsf{R}_{m,n}(C) = \begin{pmatrix} \operatorname{Re} C & -\operatorname{Im} C \\ \operatorname{Im} C & \operatorname{Re} C \end{pmatrix},
$$
which gives a function $\mathsf{R}_{m,n} : M_{m \times n}(\mathbb{C}) \to M_{2m \times 2n}(\mathbb{R})$. We write $\mathsf{R}_n$ for $\mathsf{R}_{n,n}$. In particular $\mathsf{R}_1$ sends the $1 \times 1$ matrix with entry $a + bi$ to $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$. We also write
$$
\mathsf{J}_n = \mathsf{R}_n(iI_n) = \begin{pmatrix} O & -I_n \\ I_n & O \end{pmatrix}.
$$

The following hold, where $C, D \in M_{m \times n}(\mathbb{C})$ and $E \in M_{n \times r}(\mathbb{C})$.

1. (Operations are preserved) $\mathsf{R}_{m,n}$ is injective, and for all real numbers $t$
   $$
   \begin{aligned}
   &\mathsf{R}_{m,n}(C + D) \\
   &\quad = \mathsf{R}_{m,n}(C) + \mathsf{R}_{m,n}(D), \\
   &\mathsf{R}_{m,n}(tC) = t\,\mathsf{R}_{m,n}(C), \\
   &\mathsf{R}_{m,r}(CE) = \mathsf{R}_{m,n}(C)\,\mathsf{R}_{n,r}(E), \\
   &\mathsf{R}_{n,m}(C^*) = \mathsf{R}_{m,n}(C)^T.
   \end{aligned}
   $$
   Moreover $\mathsf{R}_n(I_n) = I_{2n}$.
2. (Image) For $X \in M_{2n \times 2n}(\mathbb{R})$ there is a $C \in M_{n \times n}(\mathbb{C})$ with $X = \mathsf{R}_n(C)$ exactly when $X\mathsf{J}_n = \mathsf{J}_n X$.
3. (Norm) $\lVert \mathsf{R}_{m,n}(C) \rVert_F = \sqrt{2}\, \lVert C \rVert_F$. The image of $\mathsf{R}_{m,n}$ is closed in $M_{2m \times 2n}(\mathbb{R})$, and $\mathsf{R}_{m,n}$, regarded as a function onto its image, is a homeomorphism.
4. (Invertible and unitary matrices) $C \in M_{n \times n}(\mathbb{C})$ is invertible exactly when $\mathsf{R}_n(C)$ is invertible, and then $\mathsf{R}_n(C)^{-1} = \mathsf{R}_n(C^{-1})$. $C$ is a unitary matrix exactly when $\mathsf{R}_n(C)$ is an orthogonal matrix.
5. (Determinant) If $C \in M_{n \times n}(\mathbb{C})$, then $\det \mathsf{R}_n(C) = |\det C|^2$.
6. (Matrix exponential) If $C \in M_{n \times n}(\mathbb{C})$, then $\exp(\mathsf{R}_n(C)) = \mathsf{R}_n(\exp(C))$. On the left is the exponential of a real matrix; $\exp(C)$ on the right is the exponential of a complex matrix.
7. (Real matrices) If $A \in M_{m \times n}(\mathbb{R})$, then $\mathsf{R}_{m,n}(\iota(A)) = \begin{pmatrix} A & O \\ O & A \end{pmatrix}$.
:::

## 직관

복소수 $a + bi$를 곱하는 일은 평면의 점을 옮기는 일이고, 그 일을 적은 실행렬이 $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$입니다. 복소수 하나가 하는 일을 실수 네 개로 풀어 쓴 셈입니다. 복소 행렬도 마찬가지로 성분마다 풀어 쓰면 크기가 두 배인 실행렬이 됩니다. 이 항목은 성분을 하나씩 풀어 쓰는 대신 실수부끼리, 허수부끼리 모아 네 블록으로 적습니다.

악보를 다른 악기에 맞게 옮겨 적어도 곡이 그대로이듯, 옮긴 뒤에도 덧셈, 곱셈, 역행렬, 행렬 지수가 그대로 맞물립니다. 그래서 실행렬에 대해 증명한 것을 복소 행렬로 가져올 수 있습니다. 바뀌는 것도 있습니다. 노름은 $\sqrt{2}$배가 되고(실수부와 허수부가 두 번씩 적히므로), 켤레전치는 전치가 되며, 행렬식은 절댓값의 제곱이 됩니다.

크기가 두 배인 실행렬이 모두 복소 행렬에서 오는 것은 아닙니다. (2)에 의해 복소 행렬에서 오는 것은 "$i$를 곱하기"에 해당하는 $\mathsf{J}_n$과 순서를 바꾸어도 되는 것뿐입니다.

## 증명

:::idea
블록끼리 곱하는 규칙을 먼저 확인하면 (1), (2), (7)은 블록의 계산이다. (4)에서는 $\mathsf{R}_n(C)$의 역행렬도 $\mathsf{J}_n$과 교환하므로 (2)에 의해 복소 행렬에서 온다. (5)는 $\mathsf{R}_n(C)$를 복소 행렬로 보고 닮은 행렬로 바꾸어 왼쪽 아래 블록을 $O$로 만든다. (6)은 거듭제곱을 (1)로 옮기고 급수의 실수부와 허수부를 비교한다.
:::

:::hint
(2)에서 $X = \begin{pmatrix} P & Q \\ S & T \end{pmatrix}$로 두고 $X\mathsf{J}_n$과 $\mathsf{J}_n X$의 블록을 비교해 보십시오.
:::

:::hint
(5)에서는 $L = \begin{pmatrix} I_n & O \\ -iI_n & I_n \end{pmatrix}$에 대하여 $L\,\iota(\mathsf{R}_n(C))\,L^{-1}$을 계산해 보십시오. 대각선에 어떤 두 블록이 나옵니까?
:::

:::proof
"합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 번호이다.

**블록의 곱.** $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고, $P, Q, S, T \in M_{m \times n}(F)$, $P', Q', S', T' \in M_{n \times r}(F)$이면
$$
\begin{aligned}
&\begin{pmatrix} P & Q \\ S & T \end{pmatrix} \begin{pmatrix} P' & Q' \\ S' & T' \end{pmatrix} \\
&= \begin{pmatrix} PP' + QS' & PQ' + QT' \\ SP' + TS' & SQ' + TT' \end{pmatrix}
\end{aligned}
$$
이다. 실제로 왼쪽의 $(j, k)$ 성분($1 \le j \le m$, $1 \le k \le r$)은 $l = 1$부터 $2n$까지의 합이고, 합의 (4)와 (5)에 의해 $l \le n$인 부분 $\sum_{l=1}^{n} p_{j,l}\, p'_{l,k}$와 $l > n$인 부분 $\sum_{l=1}^{n} q_{j,l}\, s'_{l,k}$로 쪼개진다. 이것은 $PP' + QS'$의 $(j, k)$ 성분이다. 나머지 세 블록도 같다. 블록마다 더하고 스칼라를 곱하는 것과, $\begin{pmatrix} P & Q \\ S & T \end{pmatrix}^T = \begin{pmatrix} P^T & S^T \\ Q^T & T^T \end{pmatrix}$는 정의에서 바로 나온다.

**(1)의 증명.** $C = \iota(A) + i\,\iota(B)$, $D = \iota(A') + i\,\iota(B')$, $E = \iota(G) + i\,\iota(H)$라 하자. 여기서 $A = \operatorname{Re} C$, $B = \operatorname{Im} C$이고 나머지도 같다([[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (iii)). $\mathsf{R}_{m,n}(C)$의 왼쪽 두 블록이 $A$와 $B$이므로 $\mathsf{R}_{m,n}$은 단사이다. 실수부와 허수부는 합과 실수배를 보존하므로 처음 두 등식이 성립한다. 셋째 등식은
$$
\begin{aligned}
CE &= \iota(AG - BH) \\
&\quad + i\,\iota(AH + BG)
\end{aligned}
$$
이고($\iota$가 곱을 보존하고 $ii = -1$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4), (6)), 블록의 곱에 의해
$$
\begin{aligned}
&\begin{pmatrix} A & -B \\ B & A \end{pmatrix} \begin{pmatrix} G & -H \\ H & G \end{pmatrix} \\
&= \begin{pmatrix} AG - BH & -(AH + BG) \\ AH + BG & AG - BH \end{pmatrix}
\end{aligned}
$$
이기 때문이다. $C^* = \iota(A^T) - i\,\iota(B^T)$이므로 $\mathsf{R}_{n,m}(C^*) = \begin{pmatrix} A^T & B^T \\ -B^T & A^T \end{pmatrix} = \mathsf{R}_{m,n}(C)^T$이다. $I_n$의 실수부는 $I_n$, 허수부는 $O$이므로 $\mathsf{R}_n(I_n) = I_{2n}$이다.

**(7)의 증명.** $\operatorname{Re} \iota(A) = A$이고 $\operatorname{Im} \iota(A) = O$이다.

**(2)의 증명.** $X = \begin{pmatrix} P & Q \\ S & T \end{pmatrix}$라 하면 블록의 곱에 의해
$$
\begin{aligned}
X\mathsf{J}_n &= \begin{pmatrix} Q & -P \\ T & -S \end{pmatrix}, \\
\mathsf{J}_n X &= \begin{pmatrix} -S & -T \\ P & Q \end{pmatrix}
\end{aligned}
$$
이다. 두 행렬이 같은 것은 정확히 $Q = -S$이고 $T = P$일 때, 곧 $X = \begin{pmatrix} P & -S \\ S & P \end{pmatrix} = \mathsf{R}_n(\iota(P) + i\,\iota(S))$일 때이다. 거꾸로 $\mathsf{R}_n(C)$는 이 꼴이다.

**(3)의 증명.** $\mathsf{R}_{m,n}(C)$의 성분의 제곱의 합은 네 블록의 성분의 제곱의 합의 합이고(합의 (4), (5)와 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)), $A = \operatorname{Re} C$와 $\operatorname{Im} C$가 부호를 빼면 두 번씩 나오므로
$$
\begin{aligned}
&\lVert \mathsf{R}_{m,n}(C) \rVert_F^2 \\
&\quad = 2\bigl(\lVert \operatorname{Re} C \rVert_F^2 + \lVert \operatorname{Im} C \rVert_F^2\bigr) \\
&\quad = 2\lVert C \rVert_F^2
\end{aligned}
$$
이다. 상은 (1)에 의해 $O$를 원소로 갖고 덧셈과 실수배에 닫혀 있으므로 노름의 (6)에 의해 닫힌집합이다. (1)에 의해 두 점 $C$, $D$의 거리는 상에서 $\sqrt{2}$배가 되므로, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 $\mathsf{R}_{m,n}$과 상에서 정의된 그 역함수는 모두 연속이다(앞의 것은 $\delta = \varepsilon / \sqrt{2}$, 뒤의 것은 $\delta = \varepsilon$으로 충분하다).

**(4)의 증명.** $C$가 가역이면 (1)에 의해 $\mathsf{R}_n(C)\mathsf{R}_n(C^{-1}) = \mathsf{R}_n(I_n) = I_{2n}$이고 순서를 바꾸어도 같으므로 $\mathsf{R}_n(C)$는 가역이고 그 역행렬은 $\mathsf{R}_n(C^{-1})$이다. 거꾸로 $X = \mathsf{R}_n(C)$가 가역이라 하자. (2)에 의해 $X\mathsf{J}_n = \mathsf{J}_n X$이고, 양쪽의 앞뒤에 $X^{-1}$을 곱하면 $\mathsf{J}_n X^{-1} = X^{-1}\mathsf{J}_n$이므로 다시 (2)에 의해 $X^{-1} = \mathsf{R}_n(D)$인 $D \in M_{n \times n}(\mathbb{C})$가 있다. (1)에 의해 $\mathsf{R}_n(CD) = I_{2n} = \mathsf{R}_n(I_n)$이고 $\mathsf{R}_n(DC) = \mathsf{R}_n(I_n)$이며 $\mathsf{R}_n$이 단사이므로 $CD = DC = I_n$이다. 따라서 $C$는 가역이다.

(1)에 의해 $\mathsf{R}_n(C^* C) = \mathsf{R}_n(C)^T \mathsf{R}_n(C)$이고 $\mathsf{R}_n(I_n) = I_{2n}$이며 $\mathsf{R}_n$은 단사이므로, $C^* C = I_n$인 것은 정확히 $\mathsf{R}_n(C)^T \mathsf{R}_n(C) = I_{2n}$일 때이다.

**(5)의 증명.** 먼저 $P, Q, T \in M_{n \times n}(\mathbb{C})$에 대하여
$$
\det \begin{pmatrix} P & Q \\ O & T \end{pmatrix} = \det P \cdot \det T
$$
임을 보인다. 블록의 곱에 의해
$$
\begin{aligned}
&\begin{pmatrix} P & Q \\ O & T \end{pmatrix} \\
&= \begin{pmatrix} I_n & O \\ O & T \end{pmatrix} \begin{pmatrix} I_n & Q \\ O & I_n \end{pmatrix} \\
&\quad \cdot \begin{pmatrix} P & O \\ O & I_n \end{pmatrix}
\end{aligned}
$$
이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 왼쪽의 행렬식은 오른쪽 세 행렬의 행렬식의 곱이다. 가운데 행렬은 대각성분이 모두 $1$인 위삼각행렬이므로 그 행렬식은 $1$이다([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)). $P$에서의 값이 $\det \begin{pmatrix} P & O \\ O & I_n \end{pmatrix}$인 함수 $\Delta : M_{n \times n}(\mathbb{C}) \to \mathbb{C}$를 생각하자. $P$의 $p$번째 행을 바꾸면 큰 행렬에서는 $p$번째 행만 바뀌고 그 행은 $P$의 $p$번째 행 뒤에 $0$을 붙인 것이므로, $\det$이 행렬식 함수의 조건 (i)과 (ii)를 만족한다는 것(같은 항목의 (4))에서 $\Delta$도 조건 (i)과 (ii)를 만족하고, $\Delta(I_n) = \det I_{2n} = 1$이다. 체 위의 행렬식의 유일성, 곱, 가역성의 (2)에 의해 $\Delta(P) = \det P$이다. 같은 까닭으로(이번에는 $T$의 행 앞에 $0$이 붙는다) $\det \begin{pmatrix} I_n & O \\ O & T \end{pmatrix} = \det T$이다.

이제 $A = \iota(\operatorname{Re} C)$, $B = \iota(\operatorname{Im} C)$라 하면 $C = A + iB$, $\overline{C} = A - iB$이고 $\iota(\mathsf{R}_n(C)) = \begin{pmatrix} A & -B \\ B & A \end{pmatrix}$이다. $L = \begin{pmatrix} I_n & O \\ -iI_n & I_n \end{pmatrix}$, $L' = \begin{pmatrix} I_n & O \\ iI_n & I_n \end{pmatrix}$이라 하면 $LL' = L'L = I_{2n}$이고
$$
\begin{aligned}
&L\,\iota(\mathsf{R}_n(C)) \\
&\quad = \begin{pmatrix} A & -B \\ -iC & C \end{pmatrix}, \\
&L\,\iota(\mathsf{R}_n(C))\,L' \\
&\quad = \begin{pmatrix} \overline{C} & -B \\ O & C \end{pmatrix}
\end{aligned}
$$
이다($-iA + B = -i(A + iB)$, $iB + A = C$, $A - iB = \overline{C}$, $-iC + iC = O$). [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (5)에 의해 닮은 두 행렬의 행렬식은 같으므로, 앞의 식과 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해
$$
\begin{aligned}
\iota(\det \mathsf{R}_n(C)) &= \det \overline{C} \cdot \det C \\
&= \overline{\det C} \cdot \det C \\
&= \iota(|\det C|^2)
\end{aligned}
$$
이다. 마지막 등호는 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)이다. $\iota$는 단사이므로 (5)가 성립한다.

**(6)의 증명.** $X = \mathsf{R}_n(C)$라 하자. (1)에 의해 $X^0 = I_{2n} = \mathsf{R}_n(C^0)$이고, $X^q = \mathsf{R}_n(C^q)$이면 $X^{q+1} = X^q X = \mathsf{R}_n(C^{q+1})$이므로 $0$ 이상인 모든 정수 $q$에서 $X^q = \mathsf{R}_n(C^q)$이다. $j, k \in \{1, \dots, n\}$이라 하자. $X^q$의 $(j, k)$ 성분과 $(n + j, n + k)$ 성분은 $\operatorname{Re} (C^q)_{j,k}$, $(n + j, k)$ 성분은 $\operatorname{Im} (C^q)_{j,k}$, $(j, n + k)$ 성분은 $-\operatorname{Im} (C^q)_{j,k}$이다. $q!$은 실수이므로 $(C^q)_{j,k} / q!$의 실수부와 허수부는 $\operatorname{Re} (C^q)_{j,k} / q!$과 $\operatorname{Im} (C^q)_{j,k} / q!$이다. 따라서 [[complex-series|복소 급수]]의 (2)에 의해
$$
\begin{aligned}
\exp(X)_{j,k} &= \sum_{q=0}^{\infty} \frac{\operatorname{Re} (C^q)_{j,k}}{q!} \\
&= \operatorname{Re}\bigl(\exp(C)_{j,k}\bigr), \\
\exp(X)_{n+j,k} &= \sum_{q=0}^{\infty} \frac{\operatorname{Im} (C^q)_{j,k}}{q!} \\
&= \operatorname{Im}\bigl(\exp(C)_{j,k}\bigr)
\end{aligned}
$$
이다. 같은 계산으로 $\exp(X)_{n+j,n+k} = \operatorname{Re}(\exp(C)_{j,k})$이고 $\exp(X)_{j,n+k} = -\operatorname{Im}(\exp(C)_{j,k})$이다. 이것은 $\exp(X) = \mathsf{R}_n(\exp(C))$라는 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[2 × 2 복소 행렬 하나를 옮기기]
$C = \begin{pmatrix} 1 & i \\ 0 & 2 - i \end{pmatrix}$이면 $\operatorname{Re} C = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $\operatorname{Im} C = \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix}$이므로
$$
\mathsf{R}_2(C) = \begin{pmatrix} 1 & 0 & 0 & -1 \\ 0 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 0 & -1 & 0 & 2 \end{pmatrix}
$$
입니다. $\lVert C \rVert_F^2 = 1 + 1 + 5 = 7$이고 $\mathsf{R}_2(C)$의 성분의 제곱의 합은 $14$이므로 (3)과 맞습니다. $\det C = 2 - i$이고 $|\det C|^2 = 5$입니다. 첫째 열로 전개하면 $\det \mathsf{R}_2(C) = \det \begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ -1 & 0 & 2 \end{pmatrix} = 5$로 (5)와 맞습니다.
:::

:::counterexample[복소 행렬에서 오지 않는 실행렬]
$X = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$은 $\mathsf{R}_1$의 값이 아닙니다. $\mathsf{R}_1$의 값은 두 대각성분이 같아야 하기 때문입니다. (2)로 보면 $X\mathsf{J}_1 = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$이고 $\mathsf{J}_1 X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 둘이 다릅니다. $X$는 평면에서 켤레를 취하는 일이고, 그것은 복소수 하나를 곱하는 일이 아닙니다.
:::

## 확인 질문

:::check[$\det X < 0$인 $2n \times 2n$ 실행렬 $X$가 $\mathsf{R}_n$의 값일 수 있는가?]
없습니다. $X = \mathsf{R}_n(C)$라면 (5)에 의해 $\det X = |\det C|^2 \ge 0$입니다.
:::

:::check[$\mathsf{R}_n(\overline{C})$를 $\mathsf{R}_n(C)$로 나타낼 수 있는가?]
$K = \begin{pmatrix} I_n & O \\ O & -I_n \end{pmatrix}$이라 하면 $K\,\mathsf{R}_n(C)\,K$는 왼쪽 아래 블록과 오른쪽 위 블록의 부호만 바뀐 행렬입니다. $\overline{C}$의 실수부는 $\operatorname{Re} C$, 허수부는 $-\operatorname{Im} C$이므로 이것은 $\mathsf{R}_n(\overline{C})$입니다. $K^{-1} = K$이므로 두 행렬은 닮았습니다.
:::

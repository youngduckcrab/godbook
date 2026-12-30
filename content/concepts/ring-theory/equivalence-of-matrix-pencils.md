---
title: 행렬 쌍의 크로네커 표준형
title_en: Kronecker Canonical Form of Pairs of Matrices
aliases: [크로네커 표준형, 행렬 쌍의 동치, 행렬 다발의 동치, 행렬속의 동치, Kronecker canonical form, strict equivalence of matrix pencils, matrix pencil]
kind: corollary
field: ring-theory
msc: ["15A21", "16G20"]
level: undergrad
summary: 크기가 같은 두 행렬의 쌍에 같은 행 바꿈과 열 바꿈을 동시에 할 때 언제 한 쌍을 다른 쌍으로 옮길 수 있는지 정한다. 이 문제는 크로네커 퀴버의 표현의 동형과 같으므로, 모든 쌍은 정해진 블록을 늘어놓은 꼴과 동치이고 그 블록은 순서를 빼고 하나로 정해진다.
requires: [field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, matrices-and-linear-maps-over-a-field, companion-matrix, jordan-block-over-a-ring, irreducible-polynomial, algebraically-closed-field, quiver, representation-of-a-quiver, representations-of-the-kronecker-quiver, classification-of-kronecker-representations, krull-schmidt-theorem, direct-sum-of-quiver-representations, similarity-and-isomorphism-of-modules, equivalent-matrices, equivalence-relation]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "9.3절, Theorem 9.3.1, p.31; 1.4절, p.3"
    checked: original
    note: "출처는 크로네커 퀴버의 표현이 두 공간 사이의 선형사상의 쌍이라고 하고 그 직기약 표현의 목록을 적는다. 이 항목은 그 목록을 행렬의 말로 옮긴 것이다. 출처의 목록은 대수적으로 닫힌 체에서 조르당 블록으로 적혀 있고, 이 항목은 아무 체에서나 쓰도록 동반행렬로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $m$, $n$은 자연수이다. $M_{m \times n}(F)$, $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, 동반행렬 $C_f$는 [[companion-matrix|동반행렬]]의 것, $J_d(\lambda)$는 [[jordan-block-over-a-ring|조르당 블록]]이다. $Q$는 [[quiver|크로네커 퀴버]]이고, $M_a = A$, $M_b = B$인 행렬의 묶음이 정하는 [[representation-of-a-quiver|표현]] $F^{(n,m)}_M$을 $V(A, B)$로 쓴다. 곧 $V(A, B) = (F^n, F^m; T_A, T_B)$이다.

**행렬 쌍의 동치.** $A, B, A', B' \in M_{m \times n}(F)$라 하자. $A' = PAR$이고 $B' = PBR$인 가역행렬 $P \in M_{m \times m}(F)$, $R \in M_{n \times n}(F)$가 있을 때 두 쌍 $(A, B)$와 $(A', B')$이 **동치**라 한다. $P$와 $R$은 두 등식에서 같은 것이어야 한다. (행렬 하나에 대한 [[equivalent-matrices|동치인 행렬]]과 다른 말이다.)

**블록으로 늘어놓기.** $t, r, s \ge 0$이고 $1 \le k \le t$마다 자연수 $m_k$, $n_k$와 $A_k, B_k \in M_{m_k \times n_k}(F)$가 있으며 $m = m_1 + \cdots + m_t + r$, $n = n_1 + \cdots + n_t + s$라 하자. $\mu_k = m_1 + \cdots + m_{k-1}$, $\nu_k = n_1 + \cdots + n_{k-1}$로 둔다. $1 \le k \le t$, $1 \le i \le m_k$, $1 \le j \le n_k$에서 $(\mu_k + i, \nu_k + j)$ 성분이 $A_k$의 $(i, j)$ 성분이고 나머지 성분이 모두 $0$인 $m \times n$ 행렬을 $A$라 하고, $B_k$로 같은 방법으로 만든 행렬을 $B$라 하자. $(A, B)$를 쌍 $(A_1, B_1), \dots, (A_t, B_t)$와 영행 $r$개, 영열 $s$개를 **늘어놓은 쌍**이라 한다. 영행은 맨 아래에, 영열은 맨 오른쪽에 온다.

**크로네커 블록.** 다음 네 종류의 쌍을 크로네커 블록이라 한다. $k$, $d$, $l$은 자연수이고 $p \in F[X]$는 [[irreducible-polynomial|모닉 기약 다항식]]이다.

- (가) $k + 1$행 $k$열인 쌍 $\left(\begin{pmatrix} I_k \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ I_k \end{pmatrix}\right)$. $0$은 한 행이다.
- (나) $k$행 $k + 1$열인 쌍 $\left(\begin{pmatrix} I_k & 0 \end{pmatrix}, \begin{pmatrix} 0 & I_k \end{pmatrix}\right)$. $0$은 한 열이다.
- (다) $d = l \deg p$일 때 $d$행 $d$열인 쌍 $(I_d, C_{p^l})$
- (라) $d$행 $d$열인 쌍 $(J_d(0), I_d)$

다음이 성립한다. $A, B, A', B' \in M_{m \times n}(F)$이다.

1. (표현의 동형) $(A, B)$와 $(A', B')$이 동치인 것은 정확히 $V(A, B) \cong V(A', B')$일 때이다. 따라서 동치는 [[equivalence-relation|동치관계]]이다.
2. (한 행렬이 가역일 때) $m = n$이고 $A$가 가역이라 하자. $(A, B)$와 $(A', B')$이 동치인 것은 정확히 $A'$도 가역이고 $A^{-1}B$와 $A'^{-1}B'$이 닮았을 때이다.
3. (표준형) $(A, B)$는 크로네커 블록 몇 개와 영행 $r$개, 영열 $s$개를 늘어놓은 쌍과 동치이다. $r$과 $s$, 그리고 블록마다 그것이 나오는 횟수는 $(A, B)$로 정해진다. 두 쌍이 동치인 것은 정확히 이 수들이 모두 같을 때이다. $F$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 (다)를 $(I_d, J_d(\lambda))$($\lambda \in F$)로 바꾸어도 된다.
4. (영행과 영열의 개수) (3)의 $r$과 $s$는
   $$
   \begin{aligned}
   r &= m - \dim_F(\operatorname{Ran} T_A \\
   &\qquad\quad + \operatorname{Ran} T_B), \\
   s &= \dim_F(\operatorname{Ker} T_A \\
   &\qquad\quad \cap \operatorname{Ker} T_B)
   \end{aligned}
   $$
   이다.
:::

:::english
$F$ is a field and $m$, $n$ are natural numbers. $M_{m \times n}(F)$ and $I_n$ are those of the item on matrices over a ring, matrix products those of the item on products and transposes, invertibility and inverses those of the item on invertible matrices over a field, and similarity is that of the item on matrices with respect to bases over a field. $T_A$ is that of the item on matrices and linear maps over a field, $C_f$ is the companion matrix, and $J_d(\lambda)$ is the Jordan block. $Q$ is the Kronecker quiver, and $V(A, B)$ denotes the representation $F^{(n,m)}_M$ given by the family of matrices $M_a = A$, $M_b = B$; that is, $V(A, B) = (F^n, F^m; T_A, T_B)$.

**Equivalence of pairs of matrices.** Let $A, B, A', B' \in M_{m \times n}(F)$. The pairs $(A, B)$ and $(A', B')$ are called equivalent if there are invertible matrices $P \in M_{m \times m}(F)$ and $R \in M_{n \times n}(F)$ with $A' = PAR$ and $B' = PBR$. The same $P$ and $R$ must serve in both equations. (This is different from equivalence of single matrices.)

**Placing blocks.** Let $t, r, s \ge 0$, and for $1 \le k \le t$ let $m_k$, $n_k$ be natural numbers and $A_k, B_k \in M_{m_k \times n_k}(F)$, with $m = m_1 + \cdots + m_t + r$ and $n = n_1 + \cdots + n_t + s$. Put $\mu_k = m_1 + \cdots + m_{k-1}$ and $\nu_k = n_1 + \cdots + n_{k-1}$. Let $A$ be the $m \times n$ matrix whose $(\mu_k + i, \nu_k + j)$ entry is the $(i, j)$ entry of $A_k$ for $1 \le k \le t$, $1 \le i \le m_k$, $1 \le j \le n_k$, and whose other entries are all $0$; let $B$ be the matrix made in the same way from the $B_k$. We call $(A, B)$ the pair obtained by placing $(A_1, B_1), \dots, (A_t, B_t)$ together with $r$ zero rows and $s$ zero columns. The zero rows are at the bottom and the zero columns at the right.

**Kronecker blocks.** The pairs of the following four kinds are called Kronecker blocks. $k$, $d$, $l$ are natural numbers and $p \in F[X]$ is a monic irreducible polynomial.

- (a) The pair $\left(\begin{pmatrix} I_k \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ I_k \end{pmatrix}\right)$ with $k + 1$ rows and $k$ columns, where $0$ is one row.
- (b) The pair $\left(\begin{pmatrix} I_k & 0 \end{pmatrix}, \begin{pmatrix} 0 & I_k \end{pmatrix}\right)$ with $k$ rows and $k + 1$ columns, where $0$ is one column.
- (c) For $d = l \deg p$, the pair $(I_d, C_{p^l})$ with $d$ rows and $d$ columns.
- (d) The pair $(J_d(0), I_d)$ with $d$ rows and $d$ columns.

The following hold for $A, B, A', B' \in M_{m \times n}(F)$.

1. (Isomorphism of representations) $(A, B)$ and $(A', B')$ are equivalent exactly when $V(A, B) \cong V(A', B')$. Hence equivalence is an equivalence relation.
2. (When one matrix is invertible) Let $m = n$ and let $A$ be invertible. Then $(A, B)$ and $(A', B')$ are equivalent exactly when $A'$ is also invertible and $A^{-1}B$ and $A'^{-1}B'$ are similar.
3. (Canonical form) $(A, B)$ is equivalent to a pair obtained by placing some Kronecker blocks together with $r$ zero rows and $s$ zero columns. The numbers $r$ and $s$, and for each block the number of times it occurs, are determined by $(A, B)$. Two pairs are equivalent exactly when all these numbers agree. If $F$ is algebraically closed, (c) may be replaced by $(I_d, J_d(\lambda))$ ($\lambda \in F$).
4. (The numbers of zero rows and columns) The $r$ and $s$ of (3) are
   $$
   \begin{aligned}
   r &= m - \dim_F(\operatorname{Ran} T_A \\
   &\qquad\quad + \operatorname{Ran} T_B), \\
   s &= \dim_F(\operatorname{Ker} T_A \\
   &\qquad\quad \cap \operatorname{Ker} T_B).
   \end{aligned}
   $$
:::

## 직관

행렬 하나를 행 바꿈과 열 바꿈으로 줄이면 계수만 남습니다. 행렬 두 개에 같은 바꿈을 동시에 해야 한다면 훨씬 많은 것이 남습니다. $A$를 단위행렬로 만들고 나면, $A$를 그대로 두는 바꿈은 $PR = I_n$인 것뿐이고, 그 바꿈은 $B$를 $R^{-1}BR$로 보냅니다. 그래서 닮음의 문제가 이 안에 들어 있습니다.

행렬 두 개를 변수 하나로 묶어 $A + \lambda B$라는 행렬의 다발로 보기도 합니다. $P(A + \lambda B)R = PAR + \lambda PBR$이므로 다발에 상수 행렬을 곱하는 일이 곧 쌍의 동치입니다. 연립 미분방정식 $Ax' = Bx$에서 미지함수를 일차결합으로 바꾸고 방정식끼리 일차결합하는 일이 이것입니다. $A$가 가역이 아니어도 되므로, 블록 (가), (나), (라)는 식의 수와 미지수의 수가 맞지 않거나 미분이 들어 있지 않은 방정식이 숨어 있는 경우를 나타냅니다.

표준형은 [[classification-of-kronecker-representations|크로네커 퀴버의 표현의 분류]]를 행렬로 옮겨 적은 것입니다. 영행과 영열은 크기가 $0$인 블록, 곧 $\mathsf{L}_0 \cong \mathsf{S}_2$와 $\mathsf{L}_0^{*} \cong \mathsf{S}_1$의 몫입니다. 행렬에는 행이 없거나 열이 없는 것이 없으므로 따로 셉니다.

## 증명

:::idea
행렬의 묶음이 정하는 표현이 동형인 조건을 그대로 적으면 쌍의 동치이다. 늘어놓은 쌍은 표현의 직합이므로 분류와 크룰–슈미트 정리를 쓴다.
:::

:::hint
늘어놓은 쌍의 $V(A, B)$에서 $k$번째 블록의 행과 열에 해당하는 표준기저의 벡터들은 어떤 부분표현을 생성하는가?
:::

:::proof
**(1)의 증명.** [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (5)의 (ii)에 의해 $V(A, B) \cong V(A', B')$인 것은 정확히 $A'g_1 = g_2A$이고 $B'g_1 = g_2B$인 가역행렬 $g_1 \in M_{n \times n}(F)$, $g_2 \in M_{m \times m}(F)$가 있을 때이다. 이런 $g_1$, $g_2$가 있으면 $P = g_2$, $R = g_1^{-1}$로 두고, 동치를 주는 $P$, $R$이 있으면 $g_2 = P$, $g_1 = R^{-1}$로 둔다. 표현의 동형은 그 항목의 (2)에 의해 자기 자신과의 동형, 대칭, 추이의 세 성질을 가지므로 동치는 동치관계이다.

**(2)의 증명.** $A' = PAR$, $B' = PBR$이면 $A'$은 가역이고 $A'^{-1}B' = R^{-1}A^{-1}P^{-1}PBR = R^{-1}(A^{-1}B)R$이다. 거꾸로 $A'$이 가역이고 $A'^{-1}B' = R^{-1}(A^{-1}B)R$인 가역행렬 $R$이 있으면 $P = A'R^{-1}A^{-1}$로 두자. $P$는 가역이고 $PAR = A'$, $PBR = A'R^{-1}A^{-1}BR = A'A'^{-1}B' = B'$이다.

**(3)의 증명.** *늘어놓은 쌍의 표현.* $(A, B)$가 위와 같이 늘어놓은 쌍이라 하자. $1 \le k \le t$에서 $F^n$의 $e_{\nu_k + 1}, \dots, e_{\nu_k + n_k}$와 $F^m$의 $e_{\mu_k + 1}, \dots, e_{\mu_k + m_k}$가 생성하는 두 부분공간을 $U^{(k)}_1$, $U^{(k)}_2$라 하자. 성분의 정의에 의해 $1 \le j \le n_k$에서
$$
T_Ae_{\nu_k + j} = \sum_{i=1}^{m_k} (A_k)_{i,j}\,e_{\mu_k + i}
$$
이고 $B$에서도 $B_k$로 같은 식이 성립하므로, $U^{(k)}$는 $V(A, B)$의 부분표현이고 $V(A_k, B_k)$와 동형이다. 마지막 영열에 해당하는 $e_j$($j > n - s$)는 $T_A$와 $T_B$에서 모두 $0$으로 가므로, 하나하나가 $\mathsf{S}_1$과 동형인 부분표현을 생성한다. 마지막 영행에 해당하는 $F^m$의 $e_i$($i > m - r$)는 하나하나가 $\mathsf{S}_2$와 동형인 부분표현을 생성한다. 표준기저를 나눈 것이므로 $V(A, B)$는 이 부분표현들의 [[direct-sum-of-quiver-representations|내부 직합]]이다. 따라서
$$
\begin{aligned}
V(A, B) &\cong V(A_1, B_1) \oplus \cdots \\
&\quad \oplus V(A_t, B_t) \oplus \mathsf{S}_2^{\,r} \oplus \mathsf{S}_1^{\,s}
\end{aligned}
$$
이다.

*블록의 표현.* [[representations-of-the-kronecker-quiver|크로네커 퀴버의 표현]]의 정의에 의해 (가)의 $V$는 $\mathsf{L}_k$, (나)의 $V$는 $\mathsf{L}_k^{*}$, (라)의 $V$는 $\mathsf{R}_{\infty,d}$이다. (다)의 $V$는 $\mathsf{R}(T_{C_f})$($f = p^l$)이고, [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (5)에 의해 $C_f$가 정하는 가군은 $F[X]/fF[X]$와 동형이므로, 크로네커 퀴버의 표현의 (2)의 (ii)에 의해 $\mathsf{R}_{p,l}$과 동형이다. 또 $\mathsf{L}_0 \cong \mathsf{S}_2$, $\mathsf{L}_0^{*} \cong \mathsf{S}_1$이다. 그러므로 크로네커 블록의 표현과 $\mathsf{S}_1$, $\mathsf{S}_2$는 [[classification-of-kronecker-representations|크로네커 퀴버의 표현의 분류]]의 (2)의 목록과 하나씩 짝을 이룬다. 다른 블록에는 동형이 아닌 표현이 대응한다.

*있다는 것과 하나뿐이라는 것.* $(A, B)$가 임의의 쌍이라 하자. 분류의 (4)에 의해 $V(A, B)$는 목록의 표현들의 직합과 동형이다. $\mathsf{L}_0$의 개수를 $r$, $\mathsf{L}_0^{*}$의 개수를 $s$라 하고 나머지에 대응하는 블록들을 늘어놓은 쌍을 $(A', B')$이라 하자. 동형인 표현은 차원벡터가 같으므로 $(A', B')$의 크기도 $m \times n$이고, $V(A, B) \cong V(A', B')$이다. (1)에 의해 두 쌍은 동치이다. $(A, B)$가 이런 꼴의 쌍과 동치이면 $r$, $s$와 블록마다의 횟수는 각각 $V(A, B)$에서 대응하는 표현의 직합 중복도([[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 (ii))이므로 $(A, B)$로 정해진다. 분류의 (4)와 (1)에 의해 두 쌍이 동치인 것은 이 수들이 모두 같은 것이다. $F$가 대수적으로 닫힌 체이면 분류의 (3)에 의해 $\mathsf{R}_{p,l}$ 대신 $\mathsf{R}(T_{J_d(\lambda)}) = V(I_d, J_d(\lambda))$를 쓴다.

**(4)의 증명.** $A' = PAR$, $B' = PBR$이면 $T_P$는 $\operatorname{Ran} T_A + \operatorname{Ran} T_B$를 $\operatorname{Ran} T_{A'} + \operatorname{Ran} T_{B'}$으로 보내는 동형사상이고, $T_R$은 $\operatorname{Ker} T_{A'} \cap \operatorname{Ker} T_{B'}$을 $\operatorname{Ker} T_A \cap \operatorname{Ker} T_B$로 보내는 동형사상이다. 따라서 두 차원은 동치에서 바뀌지 않고, $(A, B)$가 늘어놓은 쌍이라고 해도 된다. 앞에서 본 내부 직합에서 상의 합과 핵의 교집합은 조각마다 구할 수 있다. 블록 (다)에서는 첫 행렬이, (라)에서는 둘째 행렬이 단위행렬이므로 상의 합은 전체이고 핵의 교집합은 $\{0\}$이다. (가)에서는 상의 합이 $e_1, \dots, e_{k+1}$을 모두 포함하고 첫 사상이 단사이다. (나)에서는 첫 사상이 전사이고, $x \in F^{k+1}$이 두 핵에 속하면 $x_1 = \cdots = x_k = 0$이고 $x_2 = \cdots = x_{k+1} = 0$인데 $k \ge 1$이므로 $x = 0$이다. $\mathsf{S}_2$인 조각은 상의 합이 $\{0\}$이고 $1$에서의 공간이 없으며, $\mathsf{S}_1$인 조각은 핵의 교집합이 $1$차원이고 $2$에서의 공간이 없다. 따라서 상의 합의 차원은 $m - r$이고 핵의 교집합의 차원은 $s$이다.
:::

## 예시와 반례

:::example[계수가 같아도 동치가 아닌 두 쌍]
$2 \times 2$ 행렬의 쌍 $(I_2, J_2(0))$과 $(J_2(0), I_2)$를 봅시다. 첫 쌍에서는 $A = I_2$가 가역이고 둘째 쌍에서는 $A = J_2(0)$이 가역이 아니므로 동치가 아닙니다. 첫 쌍은 $p = X$, $l = 2$인 (다)이고($C_{X^2} = J_2(0)$), 둘째 쌍은 $d = 2$인 (라)입니다. $(I_2, I_2)$와 $(I_2, J_2(1))$은 네 행렬의 계수가 모두 $2$이지만, (2)에 의해 동치가 아닙니다. $I_2$와 $J_2(1)$은 닮지 않았습니다.
:::

:::example[영행과 영열이 있는 쌍]
$3 \times 3$ 행렬
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
의 쌍은 $k = 1$인 (가) 하나와 영행 $1$개, 영열 $2$개를 늘어놓은 것입니다. (4)로 확인하면 $\operatorname{Ran} T_A + \operatorname{Ran} T_B$는 $e_1$, $e_2$가 생성하므로 $r = 3 - 2 = 1$이고, 두 핵은 모두 $e_2$, $e_3$이 생성하므로 $s = 2$입니다.
:::

:::counterexample[행렬마다 따로 바꾸면 안 되는 까닭]
$1 \times 2$ 행렬의 쌍 $\left(\begin{pmatrix} 1 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 1 \end{pmatrix}\right)$과 $\left(\begin{pmatrix} 1 & 0 \end{pmatrix}, \begin{pmatrix} 1 & 0 \end{pmatrix}\right)$에서, 첫 행렬끼리는 같고 둘째 행렬끼리는 열을 바꾸면 같아집니다. 그러나 두 쌍은 동치가 아닙니다. (4)의 $s$가 첫 쌍에서는 $0$, 둘째 쌍에서는 $1$입니다. 하나의 $R$이 두 행렬을 함께 옮겨야 합니다.
:::

## 확인 질문

:::check[$(A, B)$와 $(B, A)$는 언제나 동치일까요?]
아닙니다. 첫 예시의 $(I_2, J_2(0))$과 $(J_2(0), I_2)$가 그렇지 않은 예입니다. 표준형의 블록이 (가)와 (나)뿐이면 동치입니다. 행과 열의 순서를 거꾸로 하면 두 행렬이 서로 바뀝니다.
:::

:::check[영행렬 두 개의 쌍의 표준형은 무엇일까요?]
블록이 하나도 없고 영행 $m$개와 영열 $n$개인 쌍, 곧 자기 자신입니다. (4)에서 $r = m - 0$, $s = n$입니다.
:::

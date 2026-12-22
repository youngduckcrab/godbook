---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "5장 10절 Exercises, 연습문제 7 (p.97) — 문제 'SO(3)의 2차원 연속 표현'과 관련된 발상(출처는 so(3) 의 2차원 표현 하나를 행렬로 주고 그것이 SO(3) 의 표현에서 오지 않음을 보이게 한다)"
added: 2026-12-22
---

:::exercise[네 복소수로 적은 3차원 표현]
복소수 $a$, $b$, $c$, $d$에 대하여
$$
\begin{gathered}
P = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{pmatrix}, \\
Q = \begin{pmatrix} 0 & a & 0 \\ 0 & 0 & b \\ 0 & 0 & 0 \end{pmatrix}, \\
R = \begin{pmatrix} 0 & 0 & 0 \\ c & 0 & 0 \\ 0 & d & 0 \end{pmatrix}
\end{gathered}
$$
이라 하자.

1. $\sigma(H) = T_P$, $\sigma(X) = T_Q$, $\sigma(Y) = T_R$인 $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^3$ 위의 표현 $\sigma$가 있는 것은 정확히 $ac = 2$이고 $bd = 2$일 때임을 보여라.
2. 1의 조건이 성립하면 $(\mathbb{C}^3, \sigma) \cong \mathcal{V}_2$임을 보이고, $\mathcal{V}_2$에서 $(\mathbb{C}^3, \sigma)$로의 표현의 동형사상을 하나 적어라.
3. $a = b = c = d$인 표현은 몇 개인가? 그것들은 서로 표현으로서 동형인가?
:::

:::solution
**1.** $PQ - QP$의 $(1, 2)$ 성분은 $2a - 0 = 2a$이고 $(2, 3)$ 성분은 $0 - (-2b) = 2b$이며 나머지는 $0$이다. 곧 $PQ - QP = 2Q$는 언제나 성립한다. 같은 계산으로 $PR - RP = -2R$도 언제나 성립한다. 또

$$
\begin{aligned}
QR - RQ &= \operatorname{diag}(ac, bd, 0) \\
&\quad - \operatorname{diag}(0, ac, bd) \\
&= \operatorname{diag}(ac, bd - ac, -bd)
\end{aligned}
$$

이다. 이것이 $P$와 같은 것은 정확히 $ac = 2$이고 $bd = 2$일 때이다. [[representation-of-a-lie-algebra|리 대수의 표현]]의 (7)의 (i)에 의해 이것이 $\sigma$가 있을 조건이다.

**2.** $e_1, e_2, e_3$을 표준기저라 하자. $\sigma(H)e_1 = 2e_1$이고 $\sigma(X)e_1 = 0$이며 $\mathbb{C}^3$의 차원은 $2 + 1$이므로, [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (4)에 의해 $(\mathbb{C}^3, \sigma) \cong \mathcal{V}_2$이다. 그 동형사상은 $u_0$, $u_1$, $u_2$를 차례로

$$
\begin{gathered}
e_1, \quad \sigma(Y)e_1 = ce_2, \\
\sigma(Y)(ce_2) = cde_3
\end{gathered}
$$

으로 보내는 선형사상, 곧 $T_D$($D = \operatorname{diag}(1, c, cd)$)이다. $ac = bd = 2$이므로 $c$와 $d$는 $0$이 아니고 $D$는 가역이다.

**3.** $a^2 = 2$이므로 $a = \sqrt{2}$와 $a = -\sqrt{2}$의 둘이다. 2에 의해 둘 다 $\mathcal{V}_2$와 동형이므로 서로 동형이다. 두 표현은 $\sigma(X)$가 달라 함수로서는 다르다.
:::

:::exercise[SU(2)의 연속 표현의 값의 행렬식]
$N$은 자연수이다.

1. $\Sigma : \operatorname{SU}(2) \to GL_N(\mathbb{C})$가 연속 표현이면 모든 $X \in \mathfrak{su}(2)$에서 $\operatorname{tr}(\operatorname{Lie}(\Sigma)X) = 0$임을 보여라. $\Sigma$가 기약이라고 가정하지 않는다.
2. 1의 $\Sigma$에 대하여 모든 $U \in \operatorname{SU}(2)$에서 $\det \Sigma(U) = 1$임을 보여라.
3. $\operatorname{SU}(2)$를 $SL_2(\mathbb{R})$로 바꾸어도 2가 성립하는가? $\operatorname{U}(2)$로 바꾸면 어떤가?
:::

:::solution
"법칙의 (4)"는 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이고, "성분의 (5)"는 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 번호이다.

**1.** [[su2-and-so3-lie-algebras|𝔰𝔲(2) 와 𝔰𝔬(3)]]의 (1)에 의해 $\mathfrak{su}(2)$에는 $[E_1, E_2] = E_3$, $[E_2, E_3] = E_1$, $[E_3, E_1] = E_2$인 기저 $E_1, E_2, E_3$이 있다. $L = \operatorname{Lie}(\Sigma)$는 리 대수 준동형이므로 $L(E_3) = [L(E_1), L(E_2)]$이고, [[lie-algebra|리 대수]]의 (6)에 의해 그 대각합은 $0$이다. $L(E_1)$과 $L(E_2)$의 대각합도 같은 까닭으로 $0$이다. $L$과 $\operatorname{tr}$은 실수배와 합을 지키므로 모든 $X$에서 $\operatorname{tr}(L(X)) = 0$이다.

**2.** $X \in \mathfrak{su}(2)$이면 법칙의 (4)와 1에 의해

$$
\begin{aligned}
&\det \Sigma(\exp(X)) = \det \exp(L(X)) \\
&\quad = \exp(\operatorname{tr}(L(X))) = 1
\end{aligned}
$$

이다. $\operatorname{SU}(2)$는 연결이므로([[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)) 성분의 (5)에 의해 모든 $U$는 $\exp(X_1) \cdots \exp(X_r)$($X_1, \dots, X_r \in \mathfrak{su}(2)$) 꼴이다. $\Sigma$와 $\det$는 곱을 지키므로 $\det \Sigma(U) = 1$이다.

**3.** $SL_2(\mathbb{R})$에서는 성립한다. [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 (4)에 의해 $SL_2(\mathbb{R})$는 연결이고, 그 리 대수는 $\mathfrak{sl}_2(\mathbb{R})$이다([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (2)). 이 리 대수의 기저 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$을 $A$, $B$, $C$라 하면 $[B, C] = A$, $[A, B] = 2B$, $[A, C] = -2C$이므로 셋 모두 리 괄호의 실수배이다. 따라서 1과 2의 논법을 그대로 쓸 수 있다.

$\operatorname{U}(2)$에서는 성립하지 않는다. $A$에서의 값이 $1 \times 1$ 행렬 $(\det A)$인 함수는 $\operatorname{U}(2)$의 $1$차원 연속 표현이고, $\operatorname{diag}(-1, 1)$에서의 값은 $(-1)$이다.
:::

:::exercise[2 × 2 행렬에 왼쪽에서 곱하는 표현의 불변 부분공간]
$V = M_{2 \times 2}(\mathbb{C})$라 하고, $A \in \mathfrak{sl}_2(\mathbb{C})$와 $B \in V$에 대하여 $\sigma(A)B = AB$로 둔다. $(a, b) \in \mathbb{C}^2$, $(a, b) \ne (0, 0)$에 대하여
$$
U_{a,b} = \left\{ \begin{pmatrix} xa & xb \\ ya & yb \end{pmatrix} : x, y \in \mathbb{C} \right\}
$$
로 쓴다.

1. $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현임을 보여라.
2. $U_{a,b}$가 $\sigma$-불변이고 그 부분표현이 $\mathcal{V}_1$과 동형임을 보여라.
3. $V$의 $\sigma$-불변 부분공간은 $\{O\}$와 $V$, 그리고 $U_{a,b}$ 꼴의 것뿐임을 보여라.
4. $U_{a,b}$ 꼴의 부분공간은 유한 개인가?
:::

:::solution
$H$, $X$, $Y$는 [[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)의 것이다.

**1.** $\sigma(A)$는 $V$에서 $V$로의 선형사상이고, $\sigma$는 $A$에 대해 선형이다. 행렬의 곱의 결합법칙과 분배법칙에 의해

$$
\begin{aligned}
\sigma([A, A'])B &= (AA' - A'A)B \\
&= A(A'B) - A'(AB)
\end{aligned}
$$

이므로 $\sigma$는 표현이다.

**2.** $v = \begin{pmatrix} a & b \\ 0 & 0 \end{pmatrix}$이라 하자. $v \ne O$이고 $Hv = v$, $Xv = O$, $Yv = \begin{pmatrix} 0 & 0 \\ a & b \end{pmatrix}$이다. [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (4)를 $\lambda = 1$로 쓰면 $\operatorname{span}_{\mathbb{C}}(v, Yv)$는 $\sigma$-불변이고 그 부분표현은 $\mathcal{V}_1$과 동형이다. 이 부분공간이 $U_{a,b}$이다.

**3.** $U \ne \{O\}$가 $\sigma$-불변이라 하자. 부분표현 $(U, \sigma_U)$에 [[sl2-weight-vectors|sl₂(ℂ)의 표현과 H의 고유벡터]]의 (3)을 쓰면, $w \ne O$이고 $Xw = O$인 $w \in U$가 있다. $Xw$의 첫째 행은 $w$의 둘째 행이므로 $w = \begin{pmatrix} a & b \\ 0 & 0 \end{pmatrix}$ 꼴이고 $(a, b) \ne (0, 0)$이다. $w$와 $Yw$가 $U$에 드므로 $U_{a,b} \subseteq U$이다.

$U \ne U_{a,b}$라 하고, $B \in U$, $B \notin U_{a,b}$를 잡자. $B$의 첫째 행을 $r_1$, 둘째 행을 $r_2$라 하면 둘 가운데 적어도 하나는 $(a, b)$의 배수가 아니다. $XB$는 첫째 행이 $r_2$이고 둘째 행이 $0$인 행렬이고, $X(YB)$는 첫째 행이 $r_1$이고 둘째 행이 $0$인 행렬이며 둘 다 $U$에 든다. 따라서 첫째 행이 $(a, b)$의 배수가 아니고 둘째 행이 $0$인 행렬이 $U$에 있다. 이것과 $w$는 둘째 행이 $0$인 행렬 전체의 $2$차원 공간을 생성하므로, 이 공간은 $U$에 포함된다. $Y$를 곱하면 첫째 행이 $0$인 행렬도 모두 $U$에 든다. 그러므로 $U = V$이다.

**4.** 유한 개가 아니다. 복소수 $c$마다 $\begin{pmatrix} 1 & c \\ 0 & 0 \end{pmatrix}$은 $U_{1,c}$에 들고, $c' \ne c$이면 $(1, c)$가 $(1, c')$의 배수가 아니므로 $U_{1,c'}$에는 들지 않는다. 따라서 $c$가 다르면 $U_{1,c}$도 다르다.
:::

:::exercise[성분의 켤레를 취한 연속 표현]
$G$는 닫힌 행렬군이고 $\Sigma : G \to GL_N(\mathbb{C})$는 연속 표현이다. $A \in G$에서의 값이 $\overline{\Sigma(A)}$인 함수를 $\overline{\Sigma}$로 쓴다.

1. $\overline{\Sigma}$는 연속 표현이고, $\overline{\Sigma}$가 기약인 것은 정확히 $\Sigma$가 기약일 때임을 보여라.
2. $G = \operatorname{SU}(2)$이고 $\Sigma$가 기약이면 $\overline{\Sigma} \cong \Sigma$임을 보여라.
3. $\Sigma$가 $\operatorname{SU}(2)$의 표준 연속 표현일 때, $\overline{\Sigma}$에서 $\Sigma$로의 가역인 얽힘 행렬을 하나 적어라.
4. $\operatorname{U}(1)$의 표준 연속 표현 $\Sigma$에서도 $\overline{\Sigma} \cong \Sigma$인가?
:::

:::solution
**1.** 켤레는 $\mathbb{C}$의 합과 곱을 지키므로 $\overline{CD} = \overline{C}\,\overline{D}$이고 $\overline{I_N} = I_N$이다. 따라서 $\overline{\Sigma(A)}$는 가역이고 $\overline{\Sigma}$는 군 준동형이다. [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이다.

$\mathbb{C}^N$의 부분공간 $W$에 대하여 $\overline{W} = \{\overline{w} : w \in W\}$로 두자. 여기서 $\overline{w}$는 성분마다 켤레를 취한 것이다. $c\overline{w} = \overline{\overline{c}w}$이므로 $\overline{W}$도 부분공간이고, $\overline{\Sigma}(A)\overline{w} = \overline{\Sigma(A)w}$이므로 $W$가 $\Sigma$-불변이면 $\overline{W}$는 $\overline{\Sigma}$-불변이다. 켤레를 두 번 취하면 처음으로 돌아오므로 거꾸로도 성립한다. $W$가 $\{0\}$이거나 $\mathbb{C}^N$인 것은 정확히 $\overline{W}$가 그럴 때이다. 따라서 하나가 기약이면 다른 하나도 기약이다.

**2.** 1에 의해 $\overline{\Sigma}$도 기약이고 차원은 $\Sigma$와 같다. [[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]의 (6)의 (i)에 의해 둘은 동형이다.

**3.** $\operatorname{SU}(2)$의 원소는 $U = \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}$ 꼴이다. $P = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$으로 두면

$$
\begin{aligned}
P\,\overline{U} &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} \overline{\alpha} & \overline{\beta} \\ -\beta & \alpha \end{pmatrix} \\
&= \begin{pmatrix} -\beta & \alpha \\ -\overline{\alpha} & -\overline{\beta} \end{pmatrix}, \\
UP &= \begin{pmatrix} -\beta & \alpha \\ -\overline{\alpha} & -\overline{\beta} \end{pmatrix}
\end{aligned}
$$

이므로 모든 $U$에서 $P\,\overline{U} = UP$이다. $\det P = 1$이므로 $P$는 가역이다.

**4.** 아니다. $1 \times 1$ 가역행렬 $(p)$가 얽힘 행렬이면 모든 $z \in \mathbb{T}$에서 $p\overline{z} = zp$이고 $p \ne 0$이므로 $\overline{z} = z$여야 한다. $z = i$에서 성립하지 않는다. $\operatorname{U}(1)$에서는 차원이 같은 기약 연속 표현이 동형이 아닐 수 있다.
:::

:::exercise[한 축 둘레의 회전이 모두 고정하는 벡터]
$\Sigma : \operatorname{SO}(3) \to GL_N(\mathbb{C})$가 기약 연속 표현이고 $a$가 $\mathbb{R}^3$의 단위벡터라 하자.
$$
\begin{aligned}
F_a = \{&v \in \mathbb{C}^N : \text{모든 실수 } \theta\text{에서} \\
&\Sigma(\operatorname{Rot}(a, \theta))v = v\}
\end{aligned}
$$
로 둔다.

1. $m$이 짝수이고 $\Sigma = \Sigma'_m$이며 $a = e_1$일 때 $F_{e_1} = \operatorname{span}_{\mathbb{C}}(u_{m/2})$임을 보여라.
2. 모든 기약 연속 표현 $\Sigma$와 모든 단위벡터 $a$에서 $\dim_{\mathbb{C}} F_a = 1$임을 보여라.
3. $\Sigma$가 $\operatorname{SO}(3)$의 표준 연속 표현일 때 $F_a$를 구하여라.
4. $m$이 홀수일 때, $|\zeta| = 1$인 모든 $\zeta$에서 $\Sigma_m(\operatorname{diag}(\zeta, \overline{\zeta}))v = v$인 $v \in \mathbb{C}^{m+1}$을 모두 구하여라.
:::

:::solution
"SO(3) 항목의 ($n$)"은 [[irreducible-representations-of-so3|SO(3)의 기약 연속 표현]]의 번호이다.

**1.** SO(3) 항목의 (3)에 의해 $\Sigma'_m(\operatorname{Rot}(e_1, \theta))$는 $u_k$를 $\exp(i(\tfrac{m}{2} - k)\theta)$배 한다. $k = \tfrac{m}{2}$이면 이 수는 늘 $1$이므로 $u_{m/2} \in F_{e_1}$이다.

거꾸로 $v = \sum_{k=0}^{m} c_ku_k \in F_{e_1}$이라 하자. $\theta = \tfrac{2\pi}{m+1}$을 넣고 계수를 비교하면, $c_k \ne 0$인 $k$에서 $\exp\bigl(2\pi i\,\tfrac{m/2 - k}{m+1}\bigr) = 1$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\tfrac{m/2 - k}{m + 1}$은 정수이다. $|\tfrac{m}{2} - k| \le \tfrac{m}{2} < m + 1$이므로 이 정수는 $0$이고 $k = \tfrac{m}{2}$이다. 따라서 $v$는 $u_{m/2}$의 배수이다.

**2.** 먼저 $a = e_1$이라 하자. SO(3) 항목의 (2)에 의해 $N$은 홀수이고, $m = N - 1$에 대하여 $\Sigma \cong \Sigma'_m$이다. 곧 모든 $A$에서 $P\Sigma'_m(A) = \Sigma(A)P$인 가역행렬 $P$가 있다. $\Sigma'_m(A)v = v$인 것은 정확히 $\Sigma(A)Pv = Pv$일 때이므로, $F_{e_1}$은 1에서 구한 $1$차원 공간을 $T_P$로 옮긴 것이고 $1$차원이다.

이제 $a$가 단위벡터라 하자. $Qe_1 = a$인 $Q \in \operatorname{SO}(3)$이 있다([[rotation-group-is-path-connected|회전군의 경로연결성]]의 (1)의 (iii)과 (iv)). [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (6)에 의해 $\operatorname{Rot}(a, \theta) = Q\operatorname{Rot}(e_1, \theta)Q^{-1}$이다. 따라서 $v \in F_a$인 것은 정확히 $\Sigma(Q)^{-1}v \in F_{e_1}$일 때이고, $F_a$는 $F_{e_1}$을 $T_{\Sigma(Q)}$로 옮긴 것이므로 $1$차원이다.

**3.** $\operatorname{Rot}(a, \theta)a = a$이므로 $a$의 성분을 복소수로 본 벡터는 $F_a$에 들고 $0$이 아니다. 표준 연속 표현은 SO(3) 항목의 (4)에 의해 기약이므로 2에 의해 $F_a$는 이 벡터가 생성하는 $1$차원 부분공간이다.

**4.** $\zeta = -1$을 넣으면 [[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]의 (3)에 의해 $v = \Sigma_m(-I_2)v = (-1)^mv = -v$이다. 따라서 $v = 0$뿐이다.
:::

:::exercise[SO(3)의 2차원 연속 표현]
1. $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이고 $\dim_{\mathbb{C}} V = 2$이면, $(V, \sigma)$는 $\mathcal{V}_1$과 동형이거나 자명한 표현임을 보여라.
2. $\operatorname{SU}(2)$의 $2$차원 연속 표현은 표준 연속 표현과 동형이거나 자명한 연속 표현임을 보여라.
3. $\operatorname{SO}(3)$의 $2$차원 연속 표현은 자명한 연속 표현뿐임을 보여라.
:::

:::solution
$\mathsf{h} = \sigma(H)$, $\mathsf{e} = \sigma(X)$, $\mathsf{f} = \sigma(Y)$로 쓴다. "연속 표현의 ($n$)"은 [[continuous-representation-and-lie-algebra|연속 표현과 리 대수의 표현]]의 번호이다.

**1.** [[sl2-weight-vectors|sl₂(ℂ)의 표현과 H의 고유벡터]]의 (3)에 의해 $w \ne 0_V$, $\mathsf{h}w = \mu w$, $\mathsf{e}w = 0_V$인 $w \in V$와 $\mu \in \mathbb{C}$가 있다. 그 항목의 (4)에 의해 $\mu$는 $0$ 이상인 정수이고 $\mu + 1 \le 2$이다.

$\mu = 1$이면 $\dim_{\mathbb{C}} V = \mu + 1$이므로 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (4)에 의해 $(V, \sigma) \cong \mathcal{V}_1$이다.

$\mu = 0$이면 $\mathsf{h}w = \mathsf{e}w = 0_V$이고, (4)의 (ii)에 의해 $\mathsf{f}w = 0_V$이다. $w$를 첫째 벡터로 하는 $V$의 기저 $w, w'$을 잡으면, 이 기저에 관한 $\mathsf{h}$, $\mathsf{e}$, $\mathsf{f}$의 행렬은 첫째 열이 $0$이다. 세 관계식

$$
\begin{gathered}
\mathsf{h}\mathsf{e} - \mathsf{e}\mathsf{h} = 2\mathsf{e}, \quad \mathsf{h}\mathsf{f} - \mathsf{f}\mathsf{h} = -2\mathsf{f}, \\
\mathsf{e}\mathsf{f} - \mathsf{f}\mathsf{e} = \mathsf{h}
\end{gathered}
$$

의 왼쪽은 [[lie-algebra|리 대수]]의 (6)에 의해 대각합이 $0$이므로 세 행렬의 대각합은 $0$이다. 첫째 열이 $0$이므로 $(2, 2)$ 성분도 $0$이고, 세 행렬은 모두 $\begin{pmatrix} 0 & c \\ 0 & 0 \end{pmatrix}$ 꼴이다. 이런 행렬 둘의 곱은 $O$이므로 세 관계식의 왼쪽은 영사상이다. 따라서 $\mathsf{h} = \mathsf{e} = \mathsf{f} = o$이고 $(V, \sigma)$는 자명한 표현이다.

**2.** $\Sigma$가 $\operatorname{SU}(2)$의 $2$차원 연속 표현이라 하고 $\Sigma_*^{\mathbb{C}}$에 1을 쓰자. $\mathcal{V}_1$과 동형이면 [[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]의 (5)에 의해 $\Sigma_*^{\mathbb{C}} \cong (\Sigma_1)_*^{\mathbb{C}}$이고, 연속 표현의 (7)에 의해 $\Sigma \cong \Sigma_1$이다. $\Sigma_1$은 SU(2)의 기약 연속 표현의 (7)에 의해 표준 연속 표현과 동형이다. 자명한 표현이면 모든 $X \in \mathfrak{su}(2)$에서 $\operatorname{Lie}(\Sigma)X = O$이다. $\operatorname{SU}(2)$는 연결이므로 [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 (2)에 의해 $\Sigma$는 자명한 연속 표현이다.

**3.** $\Sigma$가 $\operatorname{SO}(3)$의 $2$차원 연속 표현이면 $\Sigma \circ \Phi_{\mathrm{rot}}$는 $\operatorname{SU}(2)$의 $2$차원 연속 표현이다. $\Phi_{\mathrm{rot}}(-I_2) = I_3$이므로 이것의 $-I_2$에서의 값은 $I_2$이다. 표준 연속 표현과 동형이라면 $-I_2$에서의 값은 어떤 가역행렬 $P$에 대하여 $P(-I_2)P^{-1} = -I_2$여야 하므로 어긋난다. 2에 의해 $\Sigma \circ \Phi_{\mathrm{rot}}$는 자명하고, [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (2)에 의해 $\Phi_{\mathrm{rot}}$가 전사이므로 $\Sigma$의 값은 모두 $I_2$이다.
:::

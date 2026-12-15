---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.6절 Unitary representations. Another proof of Maschke's theorem for complex representations, Theorem 3.11 의 둘째 문장과 그 증명 (p.39) — 문제 '기약 표현 위의 불변 내적'의 1과 같은 사실과 같은 증명(두 불변 형식을 B₁(v, w) = B₂(Av, w) 로 잇고 슈어 보조정리를 쓴다)"
added: 2026-11-26
---

:::exercise[D₄의 2차원 표현에서 평균 계산하기]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 하자. [[recognizing-dihedral-group|이면체군의 판정]]의 (3)을 $G = GL_2(\mathbb{C})$, $n = 4$, $a = A$, $b = B$에 쓰고([[order-of-an-element|원소의 위수]]로 $\operatorname{ord}(A) = 4$이고, $B \notin \langle A \rangle$, $B^2 = I_2$, $BAB^{-1} = A^{-1}$임을 행렬의 곱으로 확인할 수 있다) [[representation-of-a-group|군의 표현]]의 (4)로 얻는 $D_4$의 표현을 $(\mathbb{C}^2, \rho)$라 하자. 곧 $\rho(r^k) = T_{A^k}$, $\rho(r^k s) = T_{A^k B}$이다. 평균 $\operatorname{Av}$는 $(\mathbb{C}^2, \rho)$와 $(\mathbb{C}^2, \rho)$에 대한 것이다.

1. $E_{j,k}$를 $(j, k)$ 성분만 $1$이고 나머지가 $0$인 $2 \times 2$ 행렬이라 하자. $\operatorname{Av}(T_{E_{1,1}})$, $\operatorname{Av}(T_{E_{1,2}})$, $\operatorname{Av}(T_{E_{2,1}})$, $\operatorname{Av}(T_{E_{2,2}})$를 구하라.
2. 모든 $T \in L(\mathbb{C}^2, \mathbb{C}^2)$에서 $\operatorname{Av}(T) = \frac{\operatorname{tr} T}{2}\, i_{\mathbb{C}^2}$임을 보여라.
3. 2를 써서 $(\mathbb{C}^2, \rho)$가 기약 표현임을 보여라.
:::

:::solution
$g \in D_4$에서 $M_g = [\rho(g)]$라 하자. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (iii)과 (5)에 의해 $\rho(g) \circ T_E \circ \rho(g)^{-1} = T_{M_g E M_g^{-1}}$이고, 따라서
$$
\begin{aligned}
\operatorname{Av}(T_E) &= T_{N}, \\
N &= \tfrac{1}{8} \sum_{g \in D_4} M_g E M_g^{-1}
\end{aligned}
$$
이다. $A^{-1} = A^3$, $A^2 = -I_2$이고, 이면체군의 판정의 (2)에 의해 $(A^k B)^{-1} = A^k B$이다.

1. 여덟 행렬 $M_g = A^k$, $A^k B$($0 \le k \le 3$)로 $M_g E M_g^{-1}$을 계산하면 다음과 같다.

   | $M_g$ | $A^k$, $k$ 짝수 | $A^k$, $k$ 홀수 | $A^k B$, $k$ 짝수 | $A^k B$, $k$ 홀수 |
   |---|---|---|---|---|
   | $E = E_{1,1}$ | $E_{1,1}$ | $E_{2,2}$ | $E_{1,1}$ | $E_{2,2}$ |
   | $E = E_{1,2}$ | $E_{1,2}$ | $-E_{2,1}$ | $-E_{1,2}$ | $E_{2,1}$ |
   | $E = E_{2,1}$ | $E_{2,1}$ | $-E_{1,2}$ | $-E_{2,1}$ | $E_{1,2}$ |
   | $E = E_{2,2}$ | $E_{2,2}$ | $E_{1,1}$ | $E_{2,2}$ | $E_{1,1}$ |

   각 열에 $k$가 두 개씩 있으므로, $E_{1,1}$의 행의 합은 $4E_{1,1} + 4E_{2,2} = 4I_2$이고 $E_{1,2}$, $E_{2,1}$의 행의 합은 $O$이며 $E_{2,2}$의 행의 합도 $4I_2$이다. 따라서
   $$
   \begin{aligned}
   \operatorname{Av}(T_{E_{1,1}}) &= \operatorname{Av}(T_{E_{2,2}}) = \tfrac{1}{2}\, i_{\mathbb{C}^2}, \\
   \operatorname{Av}(T_{E_{1,2}}) &= \operatorname{Av}(T_{E_{2,1}}) = o
   \end{aligned}
   $$
   이다.

2. $T \in L(\mathbb{C}^2, \mathbb{C}^2)$이면 행렬과 선형사상의 (4)에 의해 $T = T_M$인 $M = (m_{j,k})$가 있고, $M = \sum_{j,k} m_{j,k} E_{j,k}$이므로 (3)의 (iii)에 의해 $T = \sum_{j,k} m_{j,k} T_{E_{j,k}}$이다. [[averaging-over-a-group|군에 대한 평균]]의 (4)의 (i)과 1에 의해
   $$
   \operatorname{Av}(T) = \tfrac{1}{2}(m_{1,1} + m_{2,2})\, i_{\mathbb{C}^2}
   $$
   이고, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (2)에 의해 $\operatorname{tr} T = \operatorname{tr} M = m_{1,1} + m_{2,2}$이다.

3. $\mathbb{C}^2 \ne \{0\}$이다. $W$가 $G$-불변 부분공간이고 $W \ne \{0\}$, $W \ne \mathbb{C}^2$라 하자. [[maschke-theorem|마슈케 정리]]의 (1)에 의해 $\mathbb{C}^2$가 $W$, $W'$의 내부 직합인 $G$-불변 부분공간 $W'$이 있고, 그 (2)의 (i)에 의해 각 $v$를 그 $W$-성분으로 보내는 $P$는 얽힘 사상이며 $\operatorname{Ran} P = W$이다. 군에 대한 평균의 (3)과 2에 의해 $P = \operatorname{Av}(P) = c\, i_{\mathbb{C}^2}$($c = \frac{\operatorname{tr} P}{2}$)이다. $c = 0$이면 $W = \operatorname{Ran} P = \{0\}$이고, $c \ne 0$이면 $v = P(c^{-1}v)$이므로 $W = \operatorname{Ran} P = \mathbb{C}^2$이다. 어느 쪽도 가정과 어긋나므로 그런 $W$는 없고, $(\mathbb{C}^2, \rho)$는 기약 표현이다([[irreducible-representation|기약 표현]]의 정의).
:::

:::exercise[멱등인 얽힘 사상]
$G$가 유한군이고 $(V, \rho)$가 기약 표현이라 하자.

1. $P$가 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고 $P \circ P = P$이면 $P = o$이거나 $P = i_V$임을 보여라.
2. $(V, \rho)$가 $1$차원 자명한 표현이 아니면 $\sum_{g \in G} \operatorname{tr} \rho(g) = 0$임을 1로 보여라.
3. 1에서 기약 표현이라는 가정을 뺄 수 없음을, $S_3$의 $\mathbb{C}^3$ 위의 순열 표현에서 $P_\rho$로 보여라.
:::

:::solution
1. [[schur-lemma|슈어 보조정리]]의 (3)에 의해 $P = \lambda\, i_V$인 $\lambda \in \mathbb{C}$가 있다. 그러면 $P \circ P = \lambda^2 i_V$이므로 $\lambda^2 i_V = \lambda\, i_V$이다. 기약 표현이므로 $V \ne \{0_V\}$이고, $v \ne 0_V$를 잡으면 $(\lambda^2 - \lambda)v = 0_V$에서 $\lambda^2 - \lambda = 0$, 곧 $\lambda(\lambda - 1) = 0$이다. 따라서 $\lambda = 0$이거나 $\lambda = 1$이고, $P = o$이거나 $P = i_V$이다.

2. [[averaging-over-a-group|군에 대한 평균]]의 (6)의 (i), (ii)에 의해 $P_\rho$는 얽힘 사상이고 $P_\rho \circ P_\rho = P_\rho$, $\operatorname{Ran} P_\rho = V^G$이다. 1에 의해 $P_\rho = o$이거나 $P_\rho = i_V$이다. $P_\rho = i_V$이면 $V^G = \operatorname{Ran} i_V = V$이므로 [[subrepresentation|부분표현]]의 (7)의 (iii)에 의해 $(V, \rho)$는 자명한 표현이고, [[irreducible-representation|기약 표현]]의 (5)에 의해 $\dim_{\mathbb{C}} V = 1$이다. 이것은 가정과 어긋나므로 $P_\rho = o$이다. 평균의 (6)의 (iv)에 의해
   $$
   \begin{aligned}
   \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} \rho(g) &= \operatorname{tr} P_\rho \\
   &= \operatorname{tr} o = 0
   \end{aligned}
   $$
   이고([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)), 양변에 $\iota(|G|)$를 곱하면 $\sum_{g \in G} \operatorname{tr} \rho(g) = 0$이다.

3. $X = \{1, 2, 3\}$, $G = S_3$의 순열 표현 $(\mathbb{C}^3, \rho_X)$를 생각하자([[permutation-representation|순열 표현과 정칙 표현]]의 (6)). 평균의 (6)의 (i), (ii)에 의해 $P_{\rho_X}$는 멱등인 얽힘 사상이고 $\operatorname{Ran} P_{\rho_X} = (\mathbb{C}^3)^G$이다. [[permutation-representation-splits|순열 표현의 분해]]의 (5)의 (iii)과 (1)에 의해 이 공간은 $\operatorname{span}_{\mathbb{C}}((1, 1, 1))$이고 차원이 $1$이다. 따라서 $P_{\rho_X} \ne o$이고(상이 $\{0\}$이 아니다), $\dim_{\mathbb{C}} \mathbb{C}^3 = 3$이므로 $P_{\rho_X} \ne i_{\mathbb{C}^3}$이다(상이 $\mathbb{C}^3$이 아니다). 순열 표현의 분해의 (5)의 (i)에 의해 이 표현은 기약 표현이 아니므로 1과 어긋나지 않는다.
:::

:::exercise[동형이 아닌 두 기약 조각의 직합]
$G$가 유한군이고 $(V, \rho)$가 표현이며, $V$가 $G$-불변 부분공간 $W_1$, $W_2$의 내부 직합이고 $W_1$, $W_2$가 기약이라 하자.

1. $(W_1, \rho_{W_1})$과 $(W_2, \rho_{W_2})$가 표현으로서 동형이 아니면, $V$의 $G$-불변 부분공간은 $\{0_V\}$, $W_1$, $W_2$, $V$뿐임을 보여라.
2. 1에서 "동형이 아니면"을 뺄 수 없음을 보여라. 곧 $G = \mathbb{Z}_3$, $V = \mathbb{C}^2$, $\rho([j]) = \omega_3^j\, i_{\mathbb{C}^2}$, $W_1 = \operatorname{span}_{\mathbb{C}}(e_1)$, $W_2 = \operatorname{span}_{\mathbb{C}}(e_2)$일 때 1의 네 부분공간이 아닌 $G$-불변 부분공간을 찾아라.
:::

:::solution
1. $U$를 $G$-불변 부분공간이라 하자. [[subrepresentation|부분표현]]의 (5)에 의해 $U \cap W_j$는 $G$-불변이고, 그 (6)에 의해 부분표현 $(W_j, \rho_{W_j})$의 $G$-불변 부분공간이므로, $W_j$가 기약이므로 $U \cap W_j$는 $\{0_V\}$이거나 $W_j$이다. 내부 직합이므로 $V$의 모든 원소는 $w_1 + w_2$($w_j \in W_j$)로 하나뿐이게 쓰인다([[internal-direct-sum-of-submodules|부분가군의 내부 직합]]).

   - $W_1 \subseteq U$이고 $W_2 \subseteq U$이면 $V = W_1 + W_2 \subseteq U$이므로 $U = V$이다.
   - $W_1 \subseteq U$이고 $U \cap W_2 = \{0_V\}$이면, $u = w_1 + w_2 \in U$에서 $w_2 = u - w_1 \in U \cap W_2$이므로 $w_2 = 0_V$이고 $u \in W_1$이다. 따라서 $U = W_1$이다. 두 첨자를 바꾸면 $W_2 \subseteq U$이고 $U \cap W_1 = \{0_V\}$일 때 $U = W_2$이다.
   - $U \cap W_1 = U \cap W_2 = \{0_V\}$이라 하자. [[direct-sum-of-representations|표현의 직합]]의 (3)의 (ii)에 의해 각 $v$를 $W_1$-성분으로 보내는 $p_1 : V \to W_1$은 얽힘 사상이고, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (iii)과 (1)에 의해 $q = p_1 \circ \iota_U$($\iota_U : U \to V$는 포함)는 $(U, \rho_U)$에서 $(W_1, \rho_{W_1})$로의 얽힘 사상이다. $q(u) = 0_V$이면 $u$의 $W_1$-성분이 $0_V$이므로 $u \in W_2 \cap U = \{0_V\}$이다. 곧 $q$는 단사이다. $U \ne \{0_V\}$라 하자. 얽힘 사상의 (2)의 (i)을 $q$와 $Y = U$에 쓰면 $q(U)$는 $W_1$의 $G$-불변 부분공간이고 $(U, \rho_U) \cong (q(U), (\rho_{W_1})_{q(U)})$이다. $q$가 단사이고 $U \ne \{0_V\}$이므로 $q(U) \ne \{0_V\}$이고, $W_1$이 기약이므로 $q(U) = W_1$이다. 따라서 $(U, \rho_U) \cong (W_1, \rho_{W_1})$이다. 같은 방법으로 $(U, \rho_U) \cong (W_2, \rho_{W_2})$이고, 얽힘 사상의 (3)의 (ii)에 의해 $(W_1, \rho_{W_1}) \cong (W_2, \rho_{W_2})$이다. 이것은 가정과 어긋나므로 $U = \{0_V\}$이다.

   네 경우가 모든 경우이므로 $U$는 $\{0_V\}$, $W_1$, $W_2$, $V$ 가운데 하나이다.

2. [[representation-examples|표현의 예]]의 (4)의 (i)의 준동형 $\lambda_1 : \mathbb{Z}_3 \to \mathbb{C}^{\times}$에 대하여 $\rho(g) = \lambda_1(g)\, i_{\mathbb{C}^2}$이다. $\lambda_1(g) \ne 0$이므로 $\rho(g) \in GL(\mathbb{C}^2)$이고(역은 $\lambda_1(g)^{-1} i_{\mathbb{C}^2}$), $\rho(g) \circ \rho(h) = \lambda_1(g)\lambda_1(h)\, i_{\mathbb{C}^2} = \lambda_1(g + h)\, i_{\mathbb{C}^2} = \rho(g + h)$이므로 $(\mathbb{C}^2, \rho)$는 표현이다. 모든 $\rho(g)$가 스칼라배이므로 $\mathbb{C}^2$의 모든 부분공간이 $G$-불변이다. $W_1$, $W_2$는 $1$차원이므로 기약이고([[irreducible-representation|기약 표현]]의 (1)), $\mathbb{C}^2$는 그 내부 직합이다. $U = \operatorname{span}_{\mathbb{C}}(e_1 + e_2)$는 $G$-불변이고 $1$차원이므로 $\{0\}$, $\mathbb{C}^2$가 아니며, $e_1 + e_2$는 $e_1$의 배수도 $e_2$의 배수도 아니므로 $U \ne W_1$, $U \ne W_2$이다. 여기서 $(W_1, \rho_{W_1})$과 $(W_2, \rho_{W_2})$는 둘 다 모든 $[j]$를 $\omega_3^j$배로 보내므로, $e_1$을 $e_2$로 보내는 선형사상 $W_1 \to W_2$가 표현의 동형사상이다.
:::

:::exercise[충실한 기약 표현이 있는 군의 중심]
$G$가 유한군이고 $(V, \rho)$가 기약 표현이며 $\rho$가 단사라 하자.

1. $Z(G)$가 순환군임을 보여라.
2. $\mathbb{Z}_2 \times \mathbb{Z}_2$([[external-direct-product|두 군의 직곱]])에는 $\rho$가 단사인 기약 표현이 없음을 보여라.
:::

:::solution
1. $n = \dim_{\mathbb{C}} V \ge 1$이다. [[schur-lemma-consequences|슈어 보조정리의 따름 정리]]의 (6)에 의해 각 $z \in Z(G)$에 $\rho(z) = \lambda(z)\, i_V$인 $\lambda(z) \in \mathbb{C}$가 정확히 하나 있고 $\lambda(z) \in \mu_{\operatorname{ord}(z)}$이므로 $\lambda(z) \ne 0$이다. $z, w \in Z(G)$이면 [[subgroup-examples|부분군의 예]]의 (5)에 의해 $zw \in Z(G)$이고
   $$
   \begin{aligned}
   \lambda(zw)\, i_V &= \rho(zw) \\
   &= \rho(z) \circ \rho(w) \\
   &= \lambda(z)\lambda(w)\, i_V
   \end{aligned}
   $$
   이므로, 유일성에 의해 $\lambda(zw) = \lambda(z)\lambda(w)$이다. 곧 $\lambda : Z(G) \to \mathbb{C}^{\times}$는 준동형이다. $\lambda(z) = \lambda(w)$이면 $\rho(z) = \rho(w)$이고 $\rho$가 단사이므로 $z = w$이다. 곧 $\lambda$는 단사이다.

   [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 $\lambda(Z(G))$는 $\mathbb{C}^{\times}$의 부분군이고, 유한집합의 상이므로 유한집합이다. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군]]의 (3)을 $K = \mathbb{C}$에 쓰면 $\lambda(Z(G)) = \langle c \rangle$인 $c$가 있다. $c = \lambda(a)$인 $a \in Z(G)$를 잡자. $z \in Z(G)$이면 $\lambda(z) = c^k = \lambda(a^k)$인 정수 $k$가 있고([[cyclic-subgroup|순환 부분군]]), $\lambda$가 단사이므로 $z = a^k$이다. 따라서 $Z(G) = \langle a \rangle$이고 $Z(G)$는 순환군이다.

2. $\mathbb{Z}_2 \times \mathbb{Z}_2$는 아벨군이므로 부분군의 예의 (5)에 의해 중심은 군 전체이다. [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에서 $\gcd(2, 2) = 2 \ne 1$이므로 $\mathbb{Z}_2 \times \mathbb{Z}_2$는 순환군이 아니다. 1에 의해 이 군에는 $\rho$가 단사인 기약 표현이 없다.
:::

:::exercise[기약 표현 위의 불변 내적]
$G$가 유한군이고 $(V, \rho)$가 표현이라 하자. $\langle \cdot, \cdot \rangle_1$과 $\langle \cdot, \cdot \rangle_2$가 $V$ 위의 $G$-불변 복소 내적이라 하자.

1. $(V, \rho)$가 기약 표현이면, 모든 $x, y \in V$에서 $\langle x, y \rangle_2 = \iota(t)\, \langle x, y \rangle_1$인 양의 실수 $t$가 있음을 보여라.
2. 1에서 기약 표현이라는 가정을 뺄 수 없음을 $\mathbb{C}^2$ 위의 자명한 표현으로 보여라.
:::

:::solution
1. *사상 $S$.* $y \in V$를 고정하면 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (1)에 의해 $x$에서의 값이 $\langle x, y \rangle_2$인 함수 $V \to \mathbb{C}$는 $\mathbb{C}$-선형사상이고, [[complex-riesz-representation|복소 리스 표현 정리]]의 (1)을 내적 $\langle \cdot, \cdot \rangle_1$에 쓰면 모든 $x$에서 $\langle x, y \rangle_2 = \langle x, u \rangle_1$인 $u \in V$가 정확히 하나 있다. 이 $u$를 $Sy$라 하자. 복소 내적의 (1)에 의해 모든 $x$에서
   $$
   \begin{aligned}
   \langle x, y + y' \rangle_2 &= \langle x, Sy + Sy' \rangle_1, \\
   \langle x, \alpha y \rangle_2 &= \overline{\alpha}\, \langle x, Sy \rangle_1 \\
   &= \langle x, \alpha\, Sy \rangle_1
   \end{aligned}
   $$
   이므로, 유일성에 의해 $S(y + y') = Sy + Sy'$, $S(\alpha y) = \alpha\, Sy$이다. 곧 $S \in L(V, V)$이다.

   *$S$는 얽힘 사상.* $g \in G$, $x, y \in V$라 하자. $\langle \cdot, \cdot \rangle_2$의 불변성을 $g^{-1}$에, $\langle \cdot, \cdot \rangle_1$의 불변성을 $g$에 쓰면([[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(g^{-1}) = \rho(g)^{-1}$)
   $$
   \begin{aligned}
   \langle x, S\rho(g)y \rangle_1 &= \langle x, \rho(g)y \rangle_2 \\
   &= \langle \rho(g^{-1})x, y \rangle_2 \\
   &= \langle \rho(g^{-1})x, Sy \rangle_1 \\
   &= \langle x, \rho(g)Sy \rangle_1
   \end{aligned}
   $$
   이다. 복소 내적의 (7)에 의해 $S\rho(g)y = \rho(g)Sy$이다.

   *스칼라.* [[schur-lemma|슈어 보조정리]]의 (3)에 의해 $S = c\, i_V$인 $c \in \mathbb{C}$가 있다. $V \ne \{0_V\}$이므로 $y \ne 0_V$를 잡으면, 복소 내적의 (1), (4)에 의해 $\langle y, y \rangle_2 = \langle y, cy \rangle_1 = \overline{c}\, \langle y, y \rangle_1$이고 $\langle y, y \rangle_1 = \iota(a)$, $\langle y, y \rangle_2 = \iota(b)$인 양의 실수 $a$, $b$가 있다(둘 다 $0$ 이상이고 $0$이 아니다). 따라서 $\overline{c} = \iota(b/a)$이고, [[complex-conjugate|켤레복소수]]의 (1), (4)에 의해 $c = \overline{\overline{c}} = \iota(t)$, $t = b/a > 0$이다. 끝으로 $\langle x, y \rangle_2 = \langle x, \iota(t) y \rangle_1 = \overline{\iota(t)}\, \langle x, y \rangle_1 = \iota(t)\, \langle x, y \rangle_1$이다.

2. 자명한 표현에서는 모든 $\rho(g)$가 $i_{\mathbb{C}^2}$이므로 $\mathbb{C}^2$ 위의 모든 복소 내적이 $G$-불변이다. $\langle x, y \rangle_1 = x_1\overline{y_1} + x_2\overline{y_2}$(표준내적)와 $\langle x, y \rangle_2 = 2x_1\overline{y_1} + x_2\overline{y_2}$를 잡자. 뒤의 것도 복소 내적의 조건 (i)–(iv)를 만족한다(계수가 양의 실수이므로 $\langle x, x \rangle_2 = 2|x_1|^2 + |x_2|^2$). $\langle e_1, e_1 \rangle_2 = 2\langle e_1, e_1 \rangle_1$이고 $\langle e_2, e_2 \rangle_2 = 1 \cdot \langle e_2, e_2 \rangle_1$이므로, 1과 같은 $t$가 있다면 $\iota(t) = 2$이고 $\iota(t) = 1$이어야 하는데 이것은 불가능하다. 실제로 [[irreducible-representation|기약 표현]]의 (5)에 의해 $\mathbb{C}^2$ 위의 자명한 표현은 기약 표현이 아니다.
:::

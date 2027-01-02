---
title: 뼈대의 상대 호몰로지
title_en: Relative Homology of Skeleta
aliases: [세포의 류, 세포를 붙인 쌍의 호몰로지, 뼈대의 호몰로지, class of a cell, homology of skeleta]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57Q05"]
level: grad
summary: 차원이 k인 세포만 더한 부분 복합체의 쌍은 호몰로지가 k차에만 있고, 그것은 세포마다 생성원을 하나씩 갖는 자유 가군이다. 공의 표준 생성원을 특성 사상으로 옮겨 세포의 류를 정의하고, 뼈대가 전체의 호몰로지를 낮은 차수에서 정한다는 것을 증명한다.
requires: [module, finite-cw-complex, singular-homology-of-balls-and-spheres, singular-homology-of-sphere-maps, cross-polytope-complex, singular-and-simplicial-homology-agree, relative-singular-homology, singular-homology, singular-simplex-and-chain-complex, excision-theorem, unit-sphere-in-rn, direct-sum-of-modules, independence-and-basis-of-modules, exact-sequence-of-modules, deformation-retraction, first-singular-homology-and-fundamental-group, homotopy-invariance-of-singular-homology, homotopy-of-maps, path-homotopy, closed-set]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "16 Homology of CW-complexes, pp. 41–42 (Lemma 16.2, p. 42)"
    checked: original
    note: "출처는 정수 계수로 몫공간 X_k/X_{k−1}이 구면의 다발이라는 것을 거쳐 (2)를 얻는다. 42쪽은 그때 X_{k−1}이 세포의 중심을 뺀 공간의 변형 수축이라는 것을 쓴다. 이 항목은 같은 변형 수축을 쓰되 몫공간을 거치지 않고 절제로 모든 계수에서 증명하며, 부분 복합체를 지운 쌍까지 다룬다. (3)에서 A = ∅ 인 경우가 Lemma 16.2 이다. 그 보조정리에 인쇄된 조건은 두 줄이 서로 바뀌어 있어, 첫 줄의 q < k 는 q > k 로, 둘째 줄의 q > k 는 q < k 로 읽어야 한다. 같은 쪽의 보조정리 위 문단이 바른 조건으로 설명한다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Cellular chain complex 절, Lemma [CW homology groups], tex/homology/cellular.tex:78–132"
    checked: original
    note: "출처도 몫공간이 구면의 다발이라는 것으로 (2)를 얻고, (3)은 A = ∅ 인 경우를 세 쌍이 아니라 뼈대의 쌍의 긴 완전열로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $k$는 정수이다. 유한 CW 복합체, 특성 사상 $\Phi_j$, 세포 $\mathsf{e}_j$, 뼈대 $X_k$, 부분 복합체, $\mathring{\mathbb{B}}^n$과 $\psi_n$은 [[finite-cw-complex|유한 CW 복합체]]의 것이고, $\mathbb{B}^n$, $\mathbb{S}^{n-1}$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 것, 표준 생성원 $\zeta_k \in \tilde{H}_k(\mathbb{S}^k; R)$와 $\omega_k \in H_k(\mathbb{B}^k, \mathbb{S}^{k-1}; R)$는 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것이다. $H_p(X, A; R)$, $\delta_p$, $q_*$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것, $\tilde{H}_p$는 [[singular-homology|특이 호몰로지]]의 것이다.

**부호를 맞춘 접기.** $k \ge 1$이라 하자. 아래 (1)에 의해 정수 계수에서
$$
\begin{aligned}
&(\psi_k)_*\omega_k = s_k\, q_*\zeta_k \\
&\in H_k(\mathbb{S}^k, \{e_{k+1}\}; \mathbb{Z})
\end{aligned}
$$
인 $s_k \in \{1, -1\}$이 정확히 하나 있다. $s_k = 1$이면 $\bar\psi_k = \psi_k$로, $s_k = -1$이면 첫째 좌표의 부호를 바꾸는 함수에 $\psi_k$를 이은 것을 $\bar\psi_k : \mathbb{B}^k \to \mathbb{S}^k$로 둔다. $\bar\psi_k$도 $\mathbb{S}^{k-1}$을 $e_{k+1}$로 보내고 $\mathring{\mathbb{B}}^k$를 $\mathbb{S}^k - \{e_{k+1}\}$로 전단사로 보낸다.

**세포의 류.** $A \subseteq B$가 유한 CW 복합체 $X$의 부분 복합체이고 $\mathsf{e}_j \subseteq B$가 $k$-세포이며 $\Phi_j(\mathbb{S}^{k-1}) \subseteq A$이면 $\Phi_j$는 쌍의 사상 $(\mathbb{B}^k, \mathbb{S}^{k-1}) \to (B, A)$이다.
$$
[\mathsf{e}_j] = (\Phi_j)_*\omega_k \in H_k(B, A; R)
$$
를 **세포의 류**라 한다. 이것은 세포만이 아니라 특성 사상 $\Phi_j$에 달려 있다.

다음이 성립한다.

1. (접기의 부호) $k \ge 1$이면 위의 $s_k$가 정확히 하나 있고, 모든 $R$에서
   $$
   (\bar\psi_k)_*\omega_k = q_*\zeta_k
   $$
   이다.
   - (i) $s_1 = 1$이고, $\gamma(s) = (\cos 2\pi s, \sin 2\pi s)$이면 $\zeta_1$은 $1$-단체 $\hat\gamma$의 류이다.
   - (ii) (계수 옮기기) 특이 단체 $\sigma$마다 $\sigma$를 $\sigma$로 보내는 덧셈 준동형 $u_R : C_p(X; \mathbb{Z}) \to C_p(X; R)$는 $u_R[c] = [u_R(c)]$인 덧셈 준동형 $u_R : H_p(X, A; \mathbb{Z}) \to H_p(X, A; R)$를 주고, 이것은 쌍의 사상의 유도 사상, $\delta_p$, $q_*$와 맞바뀐다. $u_R(\omega_k) = \omega_k$, $u_R(\zeta_k) = \zeta_k$, $u_R([\mathsf{e}_j]) = [\mathsf{e}_j]$이다.
2. (같은 차원의 세포를 붙인 쌍) $A \subseteq B$가 $X$의 부분 복합체이고 $B - A$에 드는 세포가 $\mathsf{e}_{j_1}, \dots, \mathsf{e}_{j_m}$이며 그 차원이 모두 $k$라 하자. $m = 0$이어도 된다. $p \ne k$이면 $H_p(B, A; R)$는 영가군이고, $[\mathsf{e}_{j_1}], \dots, [\mathsf{e}_{j_m}]$은 $H_k(B, A; R)$의 [[independence-and-basis-of-modules|기저]]이다.
3. (뼈대가 정하는 차수) $A$가 $X$의 부분 복합체이고 $Y_k = X_k \cup A$라 하자.
   - (i) $p > k$이면 $H_p(Y_k, A; R)$는 영가군이다.
   - (ii) 포함함수가 유도하는 $H_p(Y_k, A; R) \to H_p(X, A; R)$는 $p < k$이면 동형사상이고 $p = k$이면 전사이다.
   - (iii) $X - A$에 차원이 $p$ 이상인 세포가 없으면 $H_p(X, A; R)$는 영가군이다.

   특히 $A = \emptyset$이면, $p > k$에서 $H_p(X_k; R)$는 영가군이고 $p < k$에서 $H_p(X_k; R) \cong H_p(X; R)$이다.
:::

:::english
Let $R$ be a commutative ring with identity and $p$, $k$ integers. Finite CW complexes, characteristic maps $\Phi_j$, cells $\mathsf{e}_j$, skeleta $X_k$ and the maps $\psi_n : \mathbb{B}^n \to \mathbb{S}^n$ are as before.

**Foldings with matched sign.** Let $k \ge 1$, and let $\zeta_k \in \tilde{H}_k(\mathbb{S}^k; R)$ and $\omega_k \in H_k(\mathbb{B}^k, \mathbb{S}^{k-1}; R)$ be the standard generators. By (1) below there is exactly one $s_k \in \{1, -1\}$ with $(\psi_k)_*\omega_k = s_k\, q_*\zeta_k$ in $H_k(\mathbb{S}^k, \{e_{k+1}\}; \mathbb{Z})$. Let $\bar\psi_k = \psi_k$ if $s_k = 1$, and let $\bar\psi_k$ be $\psi_k$ preceded by the change of sign of the first coordinate if $s_k = -1$. Again $\bar\psi_k$ sends $\mathbb{S}^{k-1}$ to $e_{k+1}$ and maps $\mathring{\mathbb{B}}^k$ bijectively onto $\mathbb{S}^k - \{e_{k+1}\}$.

**Class of a cell.** Let $A \subseteq B$ be subcomplexes of a finite CW complex $X$ and $\mathsf{e}_j \subseteq B$ a $k$-cell with $\Phi_j(\mathbb{S}^{k-1}) \subseteq A$. Then $\Phi_j$ is a map of pairs $(\mathbb{B}^k, \mathbb{S}^{k-1}) \to (B, A)$, and $[\mathsf{e}_j] = (\Phi_j)_*\omega_k \in H_k(B, A; R)$ is the **class of the cell**. It depends on the characteristic map $\Phi_j$, not only on the cell.

The following hold.

1. (Sign of the folding) For $k \ge 1$ the sign $s_k$ above exists and is unique, and $(\bar\psi_k)_*\omega_k = q_*\zeta_k$ for every $R$.
   - (i) $s_1 = 1$, and for $\gamma(s) = (\cos 2\pi s, \sin 2\pi s)$ the class of the $1$-simplex $\hat\gamma$ is $\zeta_1$.
   - (ii) (Change of coefficients) The additive homomorphism $u_R : C_p(X; \mathbb{Z}) \to C_p(X; R)$ sending each singular simplex $\sigma$ to $\sigma$ induces $u_R : H_p(X, A; \mathbb{Z}) \to H_p(X, A; R)$, $u_R[c] = [u_R(c)]$, which commutes with maps induced by maps of pairs, with $\delta_p$ and with $q_*$. Moreover $u_R(\omega_k) = \omega_k$, $u_R(\zeta_k) = \zeta_k$ and $u_R([\mathsf{e}_j]) = [\mathsf{e}_j]$.
2. (Attaching cells of one dimension) Let $A \subseteq B$ be subcomplexes of $X$ such that the cells in $B - A$ are $\mathsf{e}_{j_1}, \dots, \mathsf{e}_{j_m}$, all of dimension $k$; $m = 0$ is allowed. Then $H_p(B, A; R)$ is zero for $p \ne k$, and $[\mathsf{e}_{j_1}], \dots, [\mathsf{e}_{j_m}]$ is a basis of $H_k(B, A; R)$.
3. (Degrees determined by skeleta) Let $A$ be a subcomplex of $X$ and $Y_k = X_k \cup A$.
   - (i) $H_p(Y_k, A; R)$ is zero for $p > k$.
   - (ii) The map $H_p(Y_k, A; R) \to H_p(X, A; R)$ induced by inclusion is an isomorphism for $p < k$ and surjective for $p = k$.
   - (iii) If $X - A$ contains no cell of dimension at least $p$, then $H_p(X, A; R)$ is zero.

   In particular, for $A = \emptyset$, $H_p(X_k; R)$ is zero for $p > k$, and $H_p(X_k; R) \cong H_p(X; R)$ for $p < k$.
:::

## 직관

세포를 붙이기 전의 공간 $A$를 지우고 보면 새로 붙인 세포들은 서로 상관이 없습니다. 세포마다 남는 것은 둘레를 지운 공이고, 그 쌍의 호몰로지는 공의 차원과 같은 차수에 $R$ 하나뿐입니다. (2)는 이 말을 그대로 적은 것입니다. 둘레가 어떻게 접히고 겹치는지는 이 단계에서는 보이지 않습니다.

(3)은 차수와 차원의 관계입니다. $k$차원 세포를 붙이면 호몰로지는 $k$차와 $k - 1$차에서만 바뀝니다. $k$차에서는 새 순환이 생길 수 있고, $k - 1$차에서는 있던 순환이 메워질 수 있습니다. 그래서 $H_p(X)$는 $(p + 1)$-뼈대까지만 보면 정해지고, 더 높은 차원의 세포는 영향을 주지 않습니다.

남는 것은 부호입니다. $H_k(\mathbb{B}^k, \mathbb{S}^{k-1}; \mathbb{Z})$의 생성원은 둘이라 세포의 류를 말하려면 하나를 골라야 하고, 이 강의는 둘레가 구면의 표준 생성원 $\zeta_{k-1}$인 $\omega_k$를 씁니다. $1$차원에서는 $-1$에서 $1$로 가는 방향, $2$차원에서는 둘레가 시계 반대 방향입니다. 공의 둘레를 한 점으로 뭉치는 접기 $\psi_k$가 이 생성원들을 맞추는지는 차원마다 따져야 하는데, 어긋나면 공을 한 번 뒤집고 접으면 됩니다. 그래서 $s_k$의 값을 알 필요가 없고, $\bar\psi_k$만 쓰면 부호를 따로 셈하지 않아도 됩니다.

## 증명

:::idea
붙인 세포의 중심을 모두 뺀 공간은 $A$로 변형 수축된다. 그래서 $A$를 지우는 대신 중심을 뺀 공간을 지우고, 절제로 세포들만 남긴다.
:::

:::hint
$V = B - (\text{중심들})$로 두고 $(B, A)$, $(B, V)$, $(B - A, V - A)$를 견주십시오. 같은 일이 $(\mathbb{B}^k, \mathbb{S}^{k-1})$에서도 일어나고 $\Phi_j$가 둘을 잇습니다.
:::

:::hint
(3)은 $A \subseteq Y_{k-1} \subseteq Y_k$의 세 쌍의 긴 완전열에 (2)를 넣는 귀납입니다.
:::

:::proof
계수 $R$를 적지 않는다. (2)의 $A \subseteq B$에서 먼저
$$
\begin{gathered}
\Xi_p : \bigoplus_{i=1}^{m} H_p(\mathbb{B}^k, \mathbb{S}^{k-1}) \to H_p(B, A), \\
\Xi_p(\xi_1, \dots, \xi_m) = \sum_{i=1}^{m} (\Phi_{j_i})_*\xi_i
\end{gathered}
$$
가 모든 $p$에서 동형사상임을 보인다. 여기에는 표준 생성원이 나오지 않는다.

**$\Xi_p$가 동형사상이라는 것.** $m = 0$이면 $A = B$이고 $H_p(B, B)$는 영가군이다(상대 특이 호몰로지의 (1)의 (ii)). $m \ge 1$이라 하고 $\mathsf{e}_{j_i}$를 $\mathsf{e}_i$, $\Phi_{j_i}$를 $\Phi_i$로 줄여 쓴다.

*$k = 0$.* 유한 CW 복합체의 (3)에 의해 $\mathsf{e}_i$는 한 점이고 $B$에서 열려 있으며, $A$는 유한 개의 점을 뺀 것이고 부분 복합체이므로 닫혀 있다. 그 점들은 닫힌집합이므로 $A$도 열려 있다. 서로소인 열린집합 $A, \mathsf{e}_1, \dots, \mathsf{e}_m$과 그 부분집합 $A, \emptyset, \dots, \emptyset$에 상대 특이 호몰로지의 (7)을 쓴다. $H_p(A, A)$는 영가군이고 $\Phi_i$는 $(\mathbb{B}^0, \emptyset)$에서 $(\mathsf{e}_i, \emptyset)$으로의 위상동형사상이므로 $\Xi_p$는 동형사상이다.

*$k \ge 1$.* $D$를 중심 $\Phi_i(0)$들의 집합, $V = B - D$라 하자. 유한 CW 복합체의 (5)에 의해 $D$는 닫혀 있고 $V$는 $A$로 변형 수축된다. $A$는 닫혀 있고 $V$는 열려 있으므로 [[excision-theorem|절제 정리]]의 (3)에 의해 포함함수는 동형사상
$$
\begin{aligned}
&H_p(B, A) \to H_p(B, V), \\
&H_p(B - A, V - A) \to H_p(B, V)
\end{aligned}
$$
를 유도한다. $\mathbb{B}^k - \{0\}$은 단위구면의 (2)의 $H$를 제한한 것에 의해 $\mathbb{S}^{k-1}$로 변형 수축되므로, 같은 정리에 의해 $U = \mathbb{B}^k - \{0\}$에서도
$$
\begin{aligned}
&H_p(\mathbb{B}^k, \mathbb{S}^{k-1}) \to H_p(\mathbb{B}^k, U), \\
&H_p(\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\}) \to H_p(\mathbb{B}^k, U)
\end{aligned}
$$
가 동형사상이다. $B - A$는 서로소인 $\mathsf{e}_1, \dots, \mathsf{e}_m$의 합집합이고, 이들은 유한 CW 복합체의 (3)에 의해 열려 있으며 $\Phi_i$는 위상동형사상 $\mathring{\mathbb{B}}^k \to \mathsf{e}_i$를 준다. 그것은 $0$을 $\mathsf{e}_i$의 중심으로 보낸다. 따라서 상대 특이 호몰로지의 (7)에 의해
$$
\begin{aligned}
&\bigoplus_{i=1}^{m} H_p(\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\}) \\
&\quad \to H_p(B - A, V - A)
\end{aligned}
$$
는 동형사상이다. $\Phi_i$는 세 쌍 $(\mathbb{B}^k, \mathbb{S}^{k-1})$, $(\mathbb{B}^k, U)$, $(\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\})$을 각각 $(B, A)$, $(B, V)$, $(B - A, V - A)$로 보내고 포함함수들과 맞바뀐다. 그러므로 함자성에 의해 마지막 쌍에서 동형인 것이 가운데 쌍을 거쳐 처음 쌍으로 옮겨 간다. 곧 $\Xi_p$는 동형사상이다.

**(1)의 (ii).** $u_R$는 면을 취하는 것과 $f_\sharp$과 맞바뀌고 $C_p(A; \mathbb{Z})$를 $C_p(A; R)$로 보낸다. 따라서 상대 순환을 상대 순환으로, 상대 경계를 상대 경계로 보내고, 맞바뀐다는 말들은 $[c]$에 대한 식에서 나온다. $\varepsilon$과도 맞바뀌므로 축약 호몰로지도 지킨다. $\zeta_k$는 계수가 $1$이나 $-1$인 순환 $z_k$에서 어느 $R$에서나 같은 식으로 정한 것이므로 $u_R(\zeta_k) = \zeta_k$이다. $\omega_0$은 점의 류이므로 $u_R(\omega_0) = \omega_0$이고, $k \ge 1$이면 $\delta_k(u_R(\omega_k)) = u_R(\zeta_{k-1}) = \zeta_{k-1}$이므로 $u_R(\omega_k) = \omega_k$이다. 세포의 류는 $(\Phi_j)_*$를 씌우면 된다.

**(1).** 계수를 $\mathbb{Z}$로 둔다. 유한 CW 복합체의 (7)의 (i)의 세포 구조에서 $A = \{e_{k+1}\}$, $B = \mathbb{S}^k$로 두면 $\Xi_k$는 $(\psi_k)_* : H_k(\mathbb{B}^k, \mathbb{S}^{k-1}) \to H_k(\mathbb{S}^k, \{e_{k+1}\})$이고 이것은 동형사상이다. $q_* : \tilde{H}_k(\mathbb{S}^k) \to H_k(\mathbb{S}^k, \{e_{k+1}\})$도 동형사상이다(상대 특이 호몰로지의 (5)의 (i)). $\omega_k$와 $\zeta_k$는 생성원이므로 $(\psi_k)_*\omega_k$와 $q_*\zeta_k$는 $\mathbb{Z}$와 동형인 군의 두 생성원이고, 하나는 다른 하나의 $1$배이거나 $-1$배이며 둘 다일 수는 없다. $s_k = -1$이면 부호를 바꾸는 함수가 $\omega_k$를 $-\omega_k$로 보내므로(사상도와 특이 호몰로지의 (3)의 (ii)) $(\bar\psi_k)_*\omega_k = q_*\zeta_k$이고, $s_k = 1$이면 정의이다. 이 등식을 $u_R$로 보내면 모든 $R$에서 성립한다.

(i) 계수는 $\mathbb{Z}$이다. 먼저 $\zeta_1 = [\hat\gamma]$를 보인다. $K = \operatorname{Oct}_1$이면 [[cross-polytope-complex|십자다면체 모양 복합체]]의 (4)에 의해
$$
\begin{aligned}
z_1 = {}&[1, 2] - [-1, 2] \\
&- [1, -2] + [-1, -2]
\end{aligned}
$$
이다. $\Lambda^K$는 꼭짓점이 작은 쪽에서 큰 쪽으로 가는 선분을 쓰고, 선분을 거꾸로 가면 경계만큼을 빼고 부호만 바뀌므로([[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (1)의 (iv)), $(\eta_1)_\sharp\Lambda^K(z_1)$은 경계를 무시하면 네 경로
$$
\begin{aligned}
&e_1 \text{에서 } e_2, \quad e_2 \text{에서 } -e_1, \\
&-e_1 \text{에서 } -e_2, \quad -e_2 \text{에서 } e_1
\end{aligned}
$$
가 주는 $1$-단체의 합이다. 십자다면체 모양 복합체의 (3)의 (ii), (iii)에 의해 각 경로는 그 두 끝점을 잇는 사분원 안에 있다. 사분원은 $\gamma$에 의해 길이 $\frac14$인 구간과 위상동형이므로, 그 안에서 끝점이 같은 두 경로는 경로 호모토픽이다([[path-homotopy|경로 호모토피]]의 (2), (3)). 따라서 네 경로는 $\gamma$를 네 등분한 경로들과 경로 호모토픽이고, 1차 특이 호몰로지와 기본군의 (1)의 (ii), (iii)에 의해 합은 $\hat\gamma$와 경계만큼 다르다. 이어 붙인 경로와 $\gamma$는 $[0, 1]$의 매개변수만 다르므로 같은 까닭으로 경로 호모토픽이다.

이제 $s_1 = 1$을 보인다. $x = -\cos \pi u$($u \in [0, 1]$)이면 $2\sqrt{1 - x^2}\,x = -\sin 2\pi u$이고 $2x^2 - 1 = \cos 2\pi u$이다. $\omega_1$은 경로 $\ell(s) = 2s - 1$이 주는 $1$-단체의 류이므로, $(a, b)$를 $(-b, a)$로 보내는 회전을 $T : \mathbb{S}^1 \to \mathbb{S}^1$이라 하면
$$
\psi_1(\ell(s)) = T\bigl(\gamma(u(s))\bigr)
$$
이다. 여기서 $u(s) \in [0, 1]$은 $-\cos \pi u(s) = 2s - 1$로 정해지는 연속함수이고 $u(0) = 0$, $u(1) = 1$이다. $u$는 $[0, 1]$의 항등함수와 경로 호모토픽이므로 $\psi_1 \circ \ell$은 $T \circ \gamma$와 경로 호모토픽이고, $(\psi_1)_*\omega_1 = q_*T_*[\hat\gamma]$이다. $T$는 회전각을 $0$까지 줄이는 호모토피로 항등함수와 호모토픽이므로([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)) $T_*[\hat\gamma] = [\hat\gamma] = \zeta_1$이다.

**(2).** $p \ne k$이면 $H_p(\mathbb{B}^k, \mathbb{S}^{k-1})$이 영가군이고(공과 구면의 특이 호몰로지의 (2)), $p = k$이면 $(r_1, \dots, r_m)$을 $(r_1\omega_k, \dots, r_m\omega_k)$로 보내는 함수가 $R^m$에서 그 직합으로의 동형사상이므로(사상도와 특이 호몰로지의 (3)), $\Xi_p$가 동형사상이라는 것에서 나온다.

**(3).** $k < 0$이면 $Y_k = A$이고 $H_p(A, A)$는 영가군이다. $Y_k$는 부분 복합체이고, $Y_k - Y_{k-1}$에 드는 세포는 $A$에 들지 않는 $k$-세포들이므로 (2)를 $Y_{k-1} \subseteq Y_k$에 쓸 수 있다.

(i) $k$에 대한 귀납이다. 상대 특이 호몰로지의 (4)에 의해
$$
\begin{aligned}
H_p(Y_{k-1}, A) &\to H_p(Y_k, A) \\
&\to H_p(Y_k, Y_{k-1})
\end{aligned}
$$
은 가운데에서 완전하고, $p > k$이면 양 끝이 영가군이다.

(ii) 먼저 $p \le k \le l$이면 $H_p(Y_l, Y_k)$가 영가군임을 $l$에 대한 귀납으로 보인다. $l = k$이면 분명하고, $l > k$이면 $H_p(Y_{l-1}, Y_k) \to H_p(Y_l, Y_k) \to H_p(Y_l, Y_{l-1})$이 완전하고 $p < l$이므로 양 끝이 영가군이다. $l$이 충분히 크면 $Y_l = X$이므로 $p \le k$에서 $H_p(X, Y_k)$는 영가군이다. 이제
$$
\begin{aligned}
&H_{p+1}(X, Y_k) \to H_p(Y_k, A) \\
&\quad \to H_p(X, A) \to H_p(X, Y_k)
\end{aligned}
$$
가 완전하다. $p \le k$이면 오른쪽 끝이 영가군이므로 가운데 화살표는 전사이고, $p < k$이면 왼쪽 끝도 영가군이므로 동형사상이다.

(iii) 그러면 $X = Y_{p-1}$이므로 (i)에서 나온다. 마지막 문장은 $H_p(X; R) \cong H_p(X, \emptyset; R)$이라는 것이다(상대 특이 호몰로지의 (1)의 (ii)).
:::

## 예시와 반례

:::example[한 점에서 만나는 두 구면]
$m, n \ge 1$이고 $a \in \mathbb{S}^m$, $b \in \mathbb{S}^n$이라 합시다. $\mathbb{S}^m \times \{b\}$와 $\{a\} \times \mathbb{S}^n$의 합집합 $W \subseteq \mathbb{S}^m \times \mathbb{S}^n$은 $a = e_{m+1}$, $b = e_{n+1}$일 때 $0$-세포 하나, $m$-세포 하나, $n$-세포 하나인 부분 복합체입니다. $n \ge m + 2$이면 $W$의 $(m + 1)$-뼈대는 $\mathbb{S}^m \times \{b\}$이므로, (3)에 의해 $H_m(W; R) \cong H_m(\mathbb{S}^m; R) \cong R$입니다. $n$차원의 구면을 더한 것은 $m$차에서 보이지 않습니다.
:::

:::example[공에 세포를 붙인 쌍]
$B = \mathbb{B}^k$($k \ge 1$)에 $\mathbb{S}^{k-1}$의 세포 구조와 안쪽의 $k$-세포 하나(특성 사상은 항등함수)를 주면 (2)는 $H_k(\mathbb{B}^k, \mathbb{S}^{k-1}; R)$가 $\omega_k$로 생성된다는 말이고, $[\mathsf{e}] = \omega_k$입니다. 특성 사상을 첫째 좌표의 부호를 바꾸는 반사로 바꾸면 세포는 같은 집합이지만 류는 $-\omega_k$가 됩니다. $-\omega_k = \omega_k$인 계수, 예를 들어 $\mathbb{Z}_2$에서는 둘이 같습니다.
:::

:::counterexample[같은 차수에서는 동형이 아닐 수 있다]
(3)의 (ii)에서 $p = k$이면 전사일 뿐입니다. $X = \mathbb{B}^2$에 점 하나, 둘레의 $1$-세포 하나, 안쪽의 $2$-세포 하나를 주면 $X_1 = \mathbb{S}^1$입니다. $H_1(X_1; R) \cong R$이지만 $H_1(X; R)$는 영가군입니다. 둘레의 순환이 $2$-세포로 메워집니다.
:::

## 확인 질문

:::check[세포가 바꾸는 차수]
유한 CW 복합체 $X$에 $5$-세포 하나를 붙여 $X'$을 만들었습니다. $H_p(X; R) \to H_p(X'; R)$가 동형사상이 아닐 수 있는 $p$는 무엇입니까?

---

$p = 4$와 $p = 5$뿐입니다. (2)에 의해 $H_p(X', X; R)$는 $p = 5$에서만 영가군이 아니므로, 쌍의 긴 완전열에서 $p \ne 4, 5$이면 양옆이 영가군입니다. $4$차에서는 전사, $5$차에서는 단사입니다.
:::

:::check[유한 이산공간]
$X$가 $0$-세포 $c$개로 이루어졌을 때 (2)와 (3)은 무엇을 말합니까?

---

$A = \emptyset$, $B = X$, $k = 0$으로 두면 $H_0(X; R)$는 점 $c$개의 류를 기저로 갖는 자유 가군이고 다른 차수는 영가군입니다. $c = 0$이면 모두 영가군입니다.
:::

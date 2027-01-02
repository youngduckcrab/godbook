---
title: 렌즈공간의 호몰로지
title_en: Homology of Lens Spaces
aliases: [렌즈공간, 렌즈 공간, lens space, homology of lens spaces]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57M60", "57Q05"]
level: grad
summary: 홀수 차원 구면을 유한 순환군의 회전으로 나눈 렌즈공간에 차원마다 하나씩 세포를 주고, 경계 사상이 0과 m배를 번갈아 되풀이한다는 것을 보인다. 호몰로지와 기본군은 군의 위수만 알려 주고 회전하는 속도들은 알려 주지 않는다.
requires: [module, finite-cw-complex, homology-of-skeleta, cellular-homology, cellular-boundary-formula, homology-of-projective-spaces, singular-homology-of-sphere-maps, degree-of-a-sphere-map, homotopy-invariance-of-singular-homology, covering-from-a-group-action, orbit-space-examples, sphere-is-simply-connected, fundamental-group, unit-sphere-in-rn, complex-exponential-function, roots-of-unity, integers-modulo-n, greatest-common-divisor, coprime-divides-product, coprime-to-modulus, group-action, continuous-image-of-compact, quotient-module]
sources:
  - ref: mnev-lectures-on-torsions
    loc: "6 Lens spaces, pp. 37–44 (Definition 6.1, p. 37; 6.2 Cellular structure, pp. 39–40; 6.3 Homology and Reidemeister torsion, p. 40; Theorem 6.11, Example 6.12, pp. 43–44)"
    checked: original
    note: "정의, 구면을 차원마다 세포 m 개로 나누는 법, 경계 사상과 정수 호몰로지가 모두 있다. 출처는 세포의 자연스러운 방향을 써서 경계를 적으며 예시 '3차원 렌즈공간'의 세포를 식으로 늘어놓는다. 이 항목은 사상도를 비교해 부호를 뺀 값을 증명한다. 반례 '서로소가 아니면 피복이 아니다'의 사실은 37쪽의 각주 43, 예시 'm 이 1 이나 2 인 경우'는 38쪽의 각주 44 에 있다. 반례 '호몰로지와 기본군이 같은 렌즈공간들'의 두 공간은 Example 6.12 의 것이며, 출처는 둘이 호모토피 동치가 아니라는 것까지 얻는다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "17 Real projective space, pp. 44–46; 66 A few examples, double complexes, Dress sseq, p. 206"
    checked: original
    note: "m = 2 인 경우에 해당하는 실사영공간의 계산이다. 206쪽은 q 가 모두 1 인 렌즈공간을 복소사영공간 위의 다발로 보고 스펙트럼 열로 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $m \ge 1$, $n \ge 1$은 정수이며, $q_1, \dots, q_n$은 $m$과 [[greatest-common-divisor|서로소]]인 정수이다. 유한 CW 복합체는 [[finite-cw-complex|유한 CW 복합체]]의 것, $d_k$는 [[cellular-homology|세포 호몰로지]]의 것, 세포의 류는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것이다. 판을 가르는 작용과 궤도공간은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 것이다. $\mathbb{C}^n$은 좌표마다 실수부와 허수부를 차례로 늘어놓아 $\mathbb{R}^{2n}$으로 본다.

**렌즈공간.** $\xi = e^{2\pi i/m}$([[complex-exponential-function|복소 지수함수]])이라 하고
$$
\begin{aligned}
&T : \mathbb{S}^{2n-1} \to \mathbb{S}^{2n-1}, \\
&T(z_1, \dots, z_n) = (\xi^{q_1}z_1, \dots, \xi^{q_n}z_n)
\end{aligned}
$$
으로 두자. $T^m$은 항등함수이므로, 정수 $l$의 류를 $T^l$로 보내는 것은 군 $\mathbb{Z}_m$의 $\mathbb{S}^{2n-1}$ 위의 [[group-action|작용]]이다. 그 궤도공간을 **렌즈공간**(lens space)이라 하고 $L(m; q_1, \dots, q_n)$으로 쓴다. $z$의 궤도를 $[z]$로 쓴다.

다음이 성립한다. $L = L(m; q_1, \dots, q_n)$이다.

1. (피복) 이 작용은 판을 가르는 작용이고 $L$은 콤팩트한 하우스도르프 공간이다. $n \ge 2$이면 $L$의 모든 점에서의 기본군은 $\mathbb{Z}_m$과 동형이다.
2. (세포) $1 \le k \le n$인 정수 $k$마다 $r(z) = \sqrt{1 - \lVert z \rVert^2}$로 두고, $z \in \mathbb{B}^{2k-2} \subseteq \mathbb{C}^{k-1}$에서
   $$
   \Phi_{2k-2}(z) = \bigl[z, r(z), 0, \dots, 0\bigr]
   $$
   로, $z \in \mathbb{C}^{k-1}$, $s \in \mathbb{R}$인 $(z, s) \in \mathbb{B}^{2k-1}$에서
   $$
   \begin{aligned}
   &\Phi_{2k-1}(z, s) \\
   &= \bigl[z,\ r(z)\,e^{\pi i(1 + s/r(z))/m}, \\
   &\qquad 0, \dots, 0\bigr]
   \end{aligned}
   $$
   로 둔다. $r(z) = 0$이면 $k$번째 좌표는 $0$으로 읽는다. 그러면 $\Phi_0, \dots, \Phi_{2n-1}$은 $L$의 세포 구조이고, 세포는 $0$부터 $2n - 1$까지 차원마다 하나 $\mathsf{e}_0, \dots, \mathsf{e}_{2n-1}$이다.
3. (경계 사상) $1 \le p \le 2n - 1$이면 모든 $R$에서
   $$
   \begin{aligned}
   &d_p[\mathsf{e}_p] \\
   &= \begin{cases} \pm m\,[\mathsf{e}_{p-1}] & (p \text{는 짝수}) \\ 0 & (p \text{는 홀수}) \end{cases}
   \end{aligned}
   $$
   이다. 부호는 $R$에 달려 있지 않다.
4. (호몰로지) $H_p(L; R)$는 다음과 동형이다.
   - (i) $p = 0$이거나 $p = 2n - 1$이면 $R$.
   - (ii) $0 < p < 2n - 1$이고 $p$가 홀수이면 $R/mR$.
   - (iii) $0 < p < 2n - 1$이고 $p$가 짝수이면 $\{r \in R : mr = 0\}$.
   - (iv) $p < 0$이거나 $p > 2n - 1$이면 영가군.

   특히 $R = \mathbb{Z}$이면 (ii)는 $\mathbb{Z}_m$이고 (iii)은 영가군이다.
5. ($q$에 달려 있지 않다) $q'_1, \dots, q'_n$도 $m$과 서로소인 정수이면 모든 $p$와 $R$에서 $H_p(L(m; q_1, \dots, q_n); R)$와 $H_p(L(m; q'_1, \dots, q'_n); R)$는 동형이고, $n \ge 2$이면 두 공간의 기본군도 동형이다. $n \ge 2$이고 $m' \ge 1$이 $m$과 다르면 $L(m; \dots)$와 $L(m'; \dots)$는 호모토피 동치가 아니다.
:::

:::english
Let $R$ be a commutative ring with identity, $m, n \ge 1$ integers, and $q_1, \dots, q_n$ integers coprime to $m$.

**Lens spaces.** Put $\xi = e^{2\pi i/m}$ and $T(z_1, \dots, z_n) = (\xi^{q_1}z_1, \dots, \xi^{q_n}z_n)$ on $\mathbb{S}^{2n-1} \subseteq \mathbb{C}^n$. Since $T^m$ is the identity, the class of $l$ acting by $T^l$ is an action of $\mathbb{Z}_m$ on $\mathbb{S}^{2n-1}$. Its orbit space is the **lens space** $L = L(m; q_1, \dots, q_n)$, and $[z]$ is the orbit of $z$.

The following hold.

1. (Covering) The action is a covering space action and $L$ is a compact Hausdorff space. If $n \ge 2$, the fundamental group of $L$ at every point is isomorphic to $\mathbb{Z}_m$.
2. (Cells) For $1 \le k \le n$ put $r(z) = \sqrt{1 - \lVert z \rVert^2}$, $\Phi_{2k-2}(z) = [z, r(z), 0, \dots, 0]$ for $z \in \mathbb{B}^{2k-2} \subseteq \mathbb{C}^{k-1}$, and $\Phi_{2k-1}(z, s) = [z, r(z)e^{\pi i(1 + s/r(z))/m}, 0, \dots, 0]$ for $(z, s) \in \mathbb{B}^{2k-1}$ with $z \in \mathbb{C}^{k-1}$ and $s \in \mathbb{R}$, where the $k$-th coordinate is read as $0$ if $r(z) = 0$. Then $\Phi_0, \dots, \Phi_{2n-1}$ form a cell structure of $L$ with one cell $\mathsf{e}_p$ in each dimension $0 \le p \le 2n - 1$.
3. (Boundary maps) For $1 \le p \le 2n - 1$ and every $R$, $d_p[\mathsf{e}_p] = \pm m[\mathsf{e}_{p-1}]$ if $p$ is even and $d_p[\mathsf{e}_p] = 0$ if $p$ is odd. The sign does not depend on $R$.
4. (Homology) $H_p(L; R)$ is isomorphic to the following.
   - (i) $R$ if $p = 0$ or $p = 2n - 1$.
   - (ii) $R/mR$ if $0 < p < 2n - 1$ and $p$ is odd.
   - (iii) $\{r \in R : mr = 0\}$ if $0 < p < 2n - 1$ and $p$ is even.
   - (iv) The zero module if $p < 0$ or $p > 2n - 1$.

   In particular for $R = \mathbb{Z}$, (ii) is $\mathbb{Z}_m$ and (iii) is zero.
5. (Independence of $q$) If $q'_1, \dots, q'_n$ are also coprime to $m$, then $H_p(L(m; q_1, \dots, q_n); R)$ and $H_p(L(m; q'_1, \dots, q'_n); R)$ are isomorphic for all $p$ and $R$, and for $n \ge 2$ the two spaces have isomorphic fundamental groups. If $n \ge 2$ and $m' \ge 1$ differs from $m$, then $L(m; \dots)$ and $L(m'; \dots)$ are not homotopy equivalent.
:::

## 직관

$T$는 좌표마다 정해진 각도만큼 돌리는 회전입니다. $q_j$가 $m$과 서로소라서 $m$번을 채우기 전에는 어느 점도 제자리로 돌아오지 않습니다. 구면은 렌즈공간을 $m$겹으로 덮습니다.

세포는 $0$이 아닌 마지막 좌표를 보고 나눕니다. 회전을 거듭하면 그 좌표의 편각을 $2\pi/m$의 정수배만큼 마음대로 바꿀 수 있으므로, 편각이 $0$ 이상 $2\pi/m$ 미만인 대표를 하나 고를 수 있습니다. 편각이 $0$이면 짝수 차원 세포이고, $0$과 $2\pi/m$ 사이이면 차원이 하나 더 큰 세포입니다. 뒤의 세포는 한 조각의 부채꼴이고, $3$차원 공 안에서 그리면 가운데가 볼록하고 가장자리가 얇은 렌즈 모양입니다.

부채꼴의 두 변은 편각이 $0$인 면과 $2\pi/m$인 면입니다. 둘은 렌즈공간에서 같은 세포이고 방향이 반대라 경계에서 지워집니다. 짝수 차원 세포의 경계는 한 차원 낮은 구면 전체이고, 이 구면은 부채꼴 $m$개로 되어 있습니다. 회전은 항등함수까지 이어지는 변형이므로 부채꼴들은 모두 같은 방향으로 놓이고, 그래서 계수가 $m$입니다. $m = 2$일 때가 실사영공간입니다.

## 증명

:::idea
구면의 생성원을 부채꼴 $m$개의 류로 쓴다. 회전으로 바뀌지 않으므로 계수가 모두 같고, 나누어지지 않으므로 그 계수는 $\pm 1$이다.
:::

:::hint
$\mathbb{S}^{2k-1}$에 $T^l$로 옮긴 세포 $m$개씩의 구조를 주고, $T$가 항등함수와 호모토픽하다는 것을 쓰십시오.
:::

:::hint
홀수 차수의 경계 사상은 계산하지 않아도 됩니다. $d_{p-1} \circ d_p = 0$과 $d_{p-1} = \pm m$을 정수 계수에서 쓰십시오.
:::

:::proof
**(1).** $0 < l < m$이고 $T^l(z) = z$라 하자. $z_j \ne 0$인 $j$에서 $\xi^{lq_j} = 1$이므로 $m$이 $lq_j$를 나누고, $q_j$가 $m$과 서로소이므로 $m$이 $l$을 나누어([[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]) 모순이다. 유한군이 하우스도르프 공간에 고정점 없이 위상동형사상으로 작용하므로 군의 작용으로 얻는 피복의 (5)에 의해 판을 가르는 작용이고 $L$은 하우스도르프 공간이다. $L$은 콤팩트 공간의 연속인 상이다. $n \ge 2$이면 $2n - 1 \ge 3$이고 $\mathbb{S}^{2n-1}$은 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)) 같은 항목의 (4)의 (iii)이다.

**(2).** $\pi : \mathbb{S}^{2n-1} \to L$을 표준 몫사상이라 하고, $\Phi_p$의 식에서 대괄호를 벗긴 함수를 $\tilde\Phi_p : \mathbb{B}^p \to \mathbb{S}^{2n-1}$이라 하자. $(z, s) \in \mathbb{B}^{2k-1}$이면 $|s| \le r(z)$이므로 식은 뜻이 있다. $k$번째 좌표의 절댓값은 $r(z)$이므로 $r(z) = 0$인 점에서도 연속이고, 다른 점에서는 연속함수의 합성이다. 따라서 $\Phi_p = \pi \circ \tilde\Phi_p$는 연속이다.

$w \in \mathbb{S}^{2n-1}$의 $0$이 아닌 마지막 좌표가 $k$번째라 하자. $q_k$가 $m$과 서로소이므로 $0 \le l < m$에서 $\xi^{lq_k}$는 $1$의 $m$제곱근([[roots-of-unity|1 의 n제곱근]]) 전체를 한 번씩 지난다. 따라서 $T^l(w)$의 $k$번째 좌표의 편각이 $[0, 2\pi/m)$에 드는 $l$이 $0 \le l < m$에서 정확히 하나 있다. 그 편각이 $0$이면 $T^l(w) = \tilde\Phi_{2k-2}(z)$인 $z \in \mathring{\mathbb{B}}^{2k-2}$가 정확히 하나 있고, $0$보다 크면 $T^l(w) = \tilde\Phi_{2k-1}(z, s)$인 $(z, s) \in \mathring{\mathbb{B}}^{2k-1}$이 정확히 하나 있다($\pi(1 + s/r)/m$은 $-r < s < r$에서 $(0, 2\pi/m)$을 한 번씩 지난다). 거꾸로 이 꼴의 점은 $0$이 아닌 마지막 좌표가 $k$번째이고 편각이 말한 범위에 든다. 그러므로 (가)와 (나)가 성립하고, 더 나아가

(*) $\mathbb{S}^{2n-1}$의 모든 점은 $0 \le l < m$, $0 \le p \le 2n - 1$, $x \in \mathring{\mathbb{B}}^p$로 $T^l(\tilde\Phi_p(x))$의 꼴로 정확히 한 가지로 쓰인다.

(다)를 본다. $\lVert z \rVert = 1$이면 두 함수의 값은 $0$이 아닌 마지막 좌표가 $k$번째보다 앞이므로 차원이 $2k - 3$ 이하인 세포에 든다. $r(z) > 0$이고 $|s| = r(z)$이면 $k$번째 좌표의 편각이 $0$이거나 $2\pi/m$이므로 $\Phi_{2k-1}(z, s)$는 $\mathsf{e}_{2k-2}$에 든다.

**(3).** 세포 호몰로지의 (5)에 의해 $R = \mathbb{Z}$일 때만 보이면 된다.

*짝수 차수.* $p = 2k$이고 $1 \le k \le n - 1$이라 하자. $\mathbb{S}^{2k-1}$을 $\mathbb{S}^{2n-1}$에서 $k$번째 뒤의 좌표가 모두 $0$인 점 전체로 보면 $T(\mathbb{S}^{2k-1}) = \mathbb{S}^{2k-1}$이다. (*)와 (2)의 (다)에 의해 $T^l \circ \tilde\Phi_i$($0 \le l < m$, $0 \le i \le 2k - 1$)들은 $\mathbb{S}^{2k-1}$의 세포 구조이다. 그 $(2k - 1)$-세포의 류를
$$
[\mathsf{f}_l] = (T^l \circ \tilde\Phi_{2k-1})_*\,\omega_{2k-1}
$$
이라 하자. $T$는 뼈대를 지키고 $T_*[\mathsf{f}_l] = [\mathsf{f}_{l+1}]$이며 $T_*[\mathsf{f}_{m-1}] = [\mathsf{f}_0]$이다.

$t \in [0, 1]$에서 $j$번째 좌표에 $e^{2\pi i t q_j/m}$을 곱하는 함수는 $\mathbb{S}^{2k-1}$의 항등함수에서 $T$로 가는 호모토피이므로 $T_*\zeta_{2k-1} = \zeta_{2k-1}$이다. [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (1)의 $j$로 $j(\zeta_{2k-1}) = \sum_l u_l[\mathsf{f}_l]$로 쓰면 $T_*$를 씌워 모든 $u_l$이 한 정수 $u$와 같다는 것을 얻고, 그 (1)에 의해 $u = \pm 1$이다.

[[cellular-boundary-formula|세포 경계 공식]]의 (2)에 의해 구할 계수는 $g = \kappa \circ \Phi_{2k} : \mathbb{S}^{2k-1} \to \mathbb{S}^{2k-1}$의 사상도 $a$이다. 여기서 $\kappa(\Phi_{2k-1}(x)) = \bar\psi_{2k-1}(x)$이고 $\kappa$는 $(2k - 2)$-뼈대에서 값이 $e_{2k}$이다. $y \in \mathbb{S}^{2k-1}$이면 $\Phi_{2k}(y) = \pi(y)$이므로 $g = \kappa \circ \pi$이고, $\pi \circ T^l = \pi$이므로 모든 $l$에서
$$
g \circ T^l \circ \tilde\Phi_{2k-1} = \kappa \circ \Phi_{2k-1} = \bar\psi_{2k-1}
$$
이다. 따라서 $g_*[\mathsf{f}_l] = q_*\zeta_{2k-1}$이고
$$
\begin{aligned}
a \cdot q_*\zeta_{2k-1} &= q_*g_*\zeta_{2k-1} \\
&= g_*(j(\zeta_{2k-1})) \\
&= um\, q_*\zeta_{2k-1}
\end{aligned}
$$
이다. $q_*$가 단사이므로 $a = um = \pm m$이다. 여기서 $q_*$는 $H_{2k-1}(\mathbb{S}^{2k-1})$에서 $H_{2k-1}(\mathbb{S}^{2k-1}, \{e_{2k}\})$로 가는 준동형이다.

*홀수 차수.* $p = 1$이면 $0$-세포가 하나이므로 세포 경계 공식의 (3)에 의해 $d_1 = 0$이다. $p \ge 3$이 홀수이고 $d_p[\mathsf{e}_p] = b[\mathsf{e}_{p-1}]$이라 하자. $2 \le p - 1 \le 2n - 2$는 짝수이므로 $0 = d_{p-1}d_p[\mathsf{e}_p] = \pm bm[\mathsf{e}_{p-2}]$이고, $m \ne 0$이므로 $b = 0$이다.

**(4).** 세포 사슬 복합체는 $0 \le p \le 2n - 1$에서 $R$이고 $d_p$는 $p$가 짝수이면 $\pm m$배, 홀수이면 $0$이다. $d_1 = 0$이므로 $H_0 \cong R$이다. $2n - 1$은 홀수이고 $C^{\mathrm{cell}}_{2n}$은 영가군이므로 $H_{2n-1} \cong R$이다. $0 < p < 2n - 1$이고 $p$가 홀수이면 $\operatorname{Ker} d_p = R$, $\operatorname{Ran} d_{p+1} = mR$이고, $p$가 짝수이면 $\operatorname{Ker} d_p = \{r : mr = 0\}$, $d_{p+1} = 0$이다.

**(5).** (1)과 (4)의 답에 $q_j$가 나오지 않는다. $n \ge 2$이면 $1 < 2n - 1$이므로 $H_1(L; \mathbb{Z}) \cong \mathbb{Z}_m$이고 원소가 $m$개이다. 호모토피 동치인 두 공간의 호몰로지는 동형이다([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]).
:::

## 예시와 반례

:::example[3차원 렌즈공간]
$n = 2$이면 $L(m; q_1, q_2)$의 세포는 $0$, $1$, $2$, $3$차원에 하나씩이고 정수 계수의 사슬 복합체는 차례로 $0$, $\pm m$, $0$입니다. $H_0 \cong \mathbb{Z}$, $H_1 \cong \mathbb{Z}_m$, $H_2 = 0$, $H_3 \cong \mathbb{Z}$입니다.
:::

:::example[m 이 1 이나 2 인 경우]
$m = 1$이면 $T$가 항등함수이고 $L = \mathbb{S}^{2n-1}$입니다. $\mathbb{Z}_1$은 영가군이므로 (4)는 구면의 호몰로지를 줍니다. $m = 2$이면 $q_j$가 모두 홀수이고 $\xi = -1$이어서 $T(z) = -z$이므로 $L = \mathbb{R}\mathrm{P}^{2n-1}$입니다. (4)는 $\mathbb{R}\mathrm{P}^{2n-1}$의 호몰로지와 같습니다.
:::

:::counterexample[호몰로지와 기본군이 같은 렌즈공간들]
$L(5; 1, 1)$과 $L(5; 1, 2)$는 (5)에 의해 모든 계수의 호몰로지가 동형이고 기본군도 둘 다 $\mathbb{Z}_5$와 동형입니다. 이 두 불변량으로는 둘이 같은 공간인지 아닌지를 가릴 수 없습니다. 이 항목은 둘이 위상동형인지를 말하지 않습니다.
:::

:::counterexample[서로소가 아니면 피복이 아니다]
$m = 4$, $q_1 = 1$, $q_2 = 2$라 합시다. $T^2(0, 1) = (0, \xi^4) = (0, 1)$이므로 $\mathbb{Z}_4$의 작용에 고정점을 갖는 원소가 있고, 이 작용은 판을 가르는 작용이 아닙니다.
:::

## 확인 질문

:::check[1차원의 경우]
$L(m; q_1)$은 어떤 공간입니까?

---

원입니다. $\mathbb{S}^1$의 점 $z$의 궤도는 $1$의 $m$제곱근을 모두 곱한 것이고, $z$와 $w$가 같은 궤도에 드는 것은 정확히 $z^m = w^m$일 때입니다. $z$를 $z^m$으로 보내는 함수가 $L(m; q_1)$에서 $\mathbb{S}^1$로의 위상동형사상을 줍니다. (4)에서도 $H_0$과 $H_1$이 $R$입니다.
:::

:::check[계수를 법 m 으로]
$H_p(L(m; q_1, \dots, q_n); \mathbb{Z}_m)$은 무엇입니까?

---

$0 \le p \le 2n - 1$인 모든 $p$에서 $\mathbb{Z}_m$과 동형입니다. $\mathbb{Z}_m$에서 $m$배는 $0$이므로 경계 사상이 모두 $0$입니다.
:::

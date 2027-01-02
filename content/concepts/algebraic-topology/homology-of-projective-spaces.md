---
title: 실사영공간과 복소사영공간의 호몰로지
title_en: Homology of Real and Complex Projective Spaces
aliases: [실사영공간의 호몰로지, 복소사영공간, 복소사영공간의 호몰로지, homology of RP^n, homology of CP^n, complex projective space]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57N65"]
level: grad
summary: 실사영공간에 차원마다 하나씩, 복소사영공간에 짝수 차원마다 하나씩 세포를 주고 호몰로지를 구한다. 실사영공간의 경계 사상은 0과 두 배를 번갈아 되풀이하며, 그 계수는 구면의 두 반구가 대척 사상으로 맞바뀔 때의 부호에서 나온다.
requires: [module, finite-cw-complex, homology-of-skeleta, cellular-homology, cellular-boundary-formula, singular-homology-of-sphere-maps, degree-of-a-sphere-map, degree-of-reflections-and-antipodal-map, orbit-space-examples, unit-sphere-in-rn, complex-field, complex-conjugate, modulus-of-complex-number, equivalence-relation, quotient-topology, quotient-map-and-quotient-space, hausdorff-space, compact-space, continuous-image-of-compact, homeomorphism, homeomorphism-examples, integers-modulo-n, quotient-module, chain-complex]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "15 CW-complexes II, p. 41; 16 Homology of CW-complexes, p. 44 (Example 16.5); 17 Real projective space, pp. 44–46 (Proposition 17.1, p. 46); 19 Coefficients, pp. 50–51"
    checked: original
    note: "실사영공간의 세포 구조는 41쪽에 있다. (3)의 정수 계수의 결과는 Proposition 17.1, 계수 2의 결과와 반례 '계수를 바꾸면 사라지는 류'의 2 가 가역인 경우는 50–51쪽의 것이고, (5)의 정수 계수의 결과는 Example 16.5 의 것이다. 출처는 경계 사상의 계수를 구면의 사상도로 구하며, 이 항목은 표준 생성원을 두 반구의 류로 써서 구한다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, A few harder problems to think about 절, tex/homology/cellular.tex:652–666, 716–734"
    checked: original
    note: "두 사영공간의 정수 호몰로지가 연습문제로 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. 유한 CW 복합체와 뼈대는 [[finite-cw-complex|유한 CW 복합체]]의 것, $C^{\mathrm{cell}}_k$와 $d_k$는 [[cellular-homology|세포 호몰로지]]의 것, 세포의 류는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것, $\zeta_k$는 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것이다. 자연수 $n$에 대한 실사영공간 $\mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 것이고, $x \in \mathbb{S}^n$의 류 $\{x, -x\}$를 $[x]$로 쓴다.

**복소사영공간.** $n \ge 0$이 정수라 하자. $\mathbb{C}^{n+1}$을 좌표마다 실수부와 허수부를 차례로 늘어놓아 $\mathbb{R}^{2n+2}$로 보고, $z, w \in \mathbb{S}^{2n+1} \subseteq \mathbb{C}^{n+1}$에서 $w = \lambda z$이고 [[modulus-of-complex-number|절댓값]]이 $1$인 $\lambda \in \mathbb{C}$가 있는 것을 정확히 $z \sim w$로 정한다. 이것은 [[equivalence-relation|동치관계]]이고, [[quotient-topology|몫공간]]
$$
\mathbb{C}\mathrm{P}^n = \mathbb{S}^{2n+1}/{\sim}
$$
을 **$n$차원 복소사영공간**(complex projective space)이라 한다. $z$의 류를 $[z]$로 쓴다.

다음이 성립한다.

1. (구면의 생성원은 나누어지지 않는다) $k \ge 1$이고 $\mathbb{S}^k$에 세포의 차원이 모두 $k$ 이하인 세포 구조가 주어졌다고 하자. 포함함수가 유도하는 준동형
   $$
   j : H_k(\mathbb{S}^k; \mathbb{Z}) \to C^{\mathrm{cell}}_k(\mathbb{S}^k; \mathbb{Z})
   $$
   는 단사이고, 정수 $m$과 $c \in C^{\mathrm{cell}}_k(\mathbb{S}^k; \mathbb{Z})$가 $j(\zeta_k) = mc$를 만족하면 $m = \pm 1$이다.
2. ($\mathbb{R}\mathrm{P}^n$의 세포) $n \ge 1$이라 하자. $0 \le k \le n$인 정수 $k$마다
   $$
   \begin{aligned}
   &\Phi_k : \mathbb{B}^k \to \mathbb{R}\mathrm{P}^n, \\
   &\Phi_k(x) \\
   &= \bigl[x, \sqrt{1 - \lVert x \rVert^2}, 0, \dots, 0\bigr]
   \end{aligned}
   $$
   로 두면 $\Phi_0, \dots, \Phi_n$은 $\mathbb{R}\mathrm{P}^n$의 세포 구조이다. 세포는 $0 \le k \le n$인 차원마다 하나 $\mathsf{e}_k$이고, $k$-뼈대는 $k + 1$번째 뒤의 좌표가 모두 $0$인 $x$의 류 전체이다. $1 \le k < n$이면 $[x]$를 $[x, 0, \dots, 0]$으로 보내는 함수는 $\mathbb{R}\mathrm{P}^k$에서 $k$-뼈대로의 위상동형사상이다. $1 \le k \le n$이면 모든 $R$에서
   $$
   d_k[\mathsf{e}_k] = \begin{cases} \pm 2\,[\mathsf{e}_{k-1}] & (k \text{는 짝수}) \\ 0 & (k \text{는 홀수}) \end{cases}
   $$
   이다. 부호는 $k$에만 달려 있고 $R$에 달려 있지 않다.
3. ($\mathbb{R}\mathrm{P}^n$의 호몰로지) $n \ge 1$이면 $H_p(\mathbb{R}\mathrm{P}^n; R)$는 다음과 동형이다.
   - (i) $p = 0$이거나, $p = n$이고 $n$이 홀수이면 $R$.
   - (ii) $0 < p < n$이고 $p$가 홀수이면 $R/2R$.
   - (iii) $0 < p \le n$이고 $p$가 짝수이면 $\{r \in R : 2r = 0\}$.
   - (iv) $p < 0$이거나 $p > n$이면 영가군.

   특히 $R = \mathbb{Z}$이면 (ii)는 $\mathbb{Z}_2$이고 (iii)은 영가군이다. $R = \mathbb{Z}_2$이면 $0 \le p \le n$인 모든 $p$에서 $H_p(\mathbb{R}\mathrm{P}^n; \mathbb{Z}_2) \cong \mathbb{Z}_2$이다.
4. ($\mathbb{C}\mathrm{P}^n$의 세포) $n \ge 0$이면 $\mathbb{C}\mathrm{P}^n$은 콤팩트한 하우스도르프 공간이다. $0 \le k \le n$인 정수 $k$마다, $\mathbb{B}^{2k} \subseteq \mathbb{C}^k$로 보고
   $$
   \begin{aligned}
   &\Phi_{2k} : \mathbb{B}^{2k} \to \mathbb{C}\mathrm{P}^n, \\
   &\Phi_{2k}(z) \\
   &= \bigl[z, \sqrt{1 - \lVert z \rVert^2}, 0, \dots, 0\bigr]
   \end{aligned}
   $$
   로 두면 $\Phi_0, \Phi_2, \dots, \Phi_{2n}$은 세포 구조이다. $0 \le k < n$이면 $[z]$를 $[z, 0, \dots, 0]$으로 보내는 함수는 $\mathbb{C}\mathrm{P}^k$에서 $2k$-뼈대로의 위상동형사상이다. $n \ge 1$일 때 이것으로 $\mathbb{C}\mathrm{P}^{n-1}$을 $(2n - 2)$-뼈대로 보면, $\Phi_{2n}$의 붙임 사상은 표준 몫사상 $\mathbb{S}^{2n-1} \to \mathbb{C}\mathrm{P}^{n-1}$이다.
5. ($\mathbb{C}\mathrm{P}^n$의 호몰로지) $n \ge 0$이면 $H_p(\mathbb{C}\mathrm{P}^n; R)$는 $p$가 $0 \le p \le 2n$인 짝수이면 $R$와 동형이고, 다른 모든 $p$에서 영가군이다. $p = 2k$이면 세포의 류 $[\mathsf{e}_{2k}]$가 나타내는 호몰로지류가 기저이다.
:::

:::english
Let $R$ be a commutative ring with identity. For a natural number $n$, $\mathbb{R}\mathrm{P}^n$ is the quotient of $\mathbb{S}^n$ by $x \sim -x$, and $[x]$ is the class of $x$.

**Complex projective space.** Let $n \ge 0$. For $z, w \in \mathbb{S}^{2n+1} \subseteq \mathbb{C}^{n+1}$ put $z \sim w$ exactly when $w = \lambda z$ for some $\lambda \in \mathbb{C}$ with $|\lambda| = 1$. The quotient space $\mathbb{C}\mathrm{P}^n = \mathbb{S}^{2n+1}/{\sim}$ is **complex projective space** of dimension $n$.

The following hold.

1. (The generator of a sphere is not divisible) Let $k \ge 1$ and let $\mathbb{S}^k$ have a cell structure with all cells of dimension at most $k$. The homomorphism $j : H_k(\mathbb{S}^k; \mathbb{Z}) \to C^{\mathrm{cell}}_k(\mathbb{S}^k; \mathbb{Z})$ induced by inclusion is injective, and if $j(\zeta_k) = mc$ with an integer $m$ and $c \in C^{\mathrm{cell}}_k(\mathbb{S}^k; \mathbb{Z})$, then $m = \pm 1$.
2. (Cells of $\mathbb{R}\mathrm{P}^n$) Let $n \ge 1$. The maps $\Phi_k(x) = [x, \sqrt{1 - \lVert x \rVert^2}, 0, \dots, 0]$ on $\mathbb{B}^k$, $0 \le k \le n$, form a cell structure of $\mathbb{R}\mathrm{P}^n$ with one cell $\mathsf{e}_k$ in each dimension $0 \le k \le n$. The $k$-skeleton consists of the classes of those $x$ whose coordinates after the $(k+1)$-st vanish; for $1 \le k < n$ the function taking $[x]$ to $[x, 0, \dots, 0]$ is a homeomorphism from $\mathbb{R}\mathrm{P}^k$ onto it. For $1 \le k \le n$ and every $R$, $d_k[\mathsf{e}_k] = \pm 2[\mathsf{e}_{k-1}]$ if $k$ is even and $d_k[\mathsf{e}_k] = 0$ if $k$ is odd. The sign depends only on $k$, not on $R$.
3. (Homology of $\mathbb{R}\mathrm{P}^n$) For $n \ge 1$ the module $H_p(\mathbb{R}\mathrm{P}^n; R)$ is isomorphic to the following.
   - (i) $R$ if $p = 0$, or if $p = n$ and $n$ is odd.
   - (ii) $R/2R$ if $0 < p < n$ and $p$ is odd.
   - (iii) $\{r \in R : 2r = 0\}$ if $0 < p \le n$ and $p$ is even.
   - (iv) The zero module if $p < 0$ or $p > n$.

   In particular for $R = \mathbb{Z}$, (ii) is $\mathbb{Z}_2$ and (iii) is zero. For $R = \mathbb{Z}_2$, $H_p(\mathbb{R}\mathrm{P}^n; \mathbb{Z}_2) \cong \mathbb{Z}_2$ for all $0 \le p \le n$.
4. (Cells of $\mathbb{C}\mathrm{P}^n$) For $n \ge 0$, $\mathbb{C}\mathrm{P}^n$ is a compact Hausdorff space. The maps $\Phi_{2k}(z) = [z, \sqrt{1 - \lVert z \rVert^2}, 0, \dots, 0]$ on $\mathbb{B}^{2k} \subseteq \mathbb{C}^k$, $0 \le k \le n$, form a cell structure. For $0 \le k < n$ the function taking $[z]$ to $[z, 0, \dots, 0]$ is a homeomorphism from $\mathbb{C}\mathrm{P}^k$ onto the $2k$-skeleton. For $n \ge 1$, regarding $\mathbb{C}\mathrm{P}^{n-1}$ as the $(2n-2)$-skeleton in this way, the attaching map of $\Phi_{2n}$ is the canonical quotient map $\mathbb{S}^{2n-1} \to \mathbb{C}\mathrm{P}^{n-1}$.
5. (Homology of $\mathbb{C}\mathrm{P}^n$) For $n \ge 0$, $H_p(\mathbb{C}\mathrm{P}^n; R)$ is isomorphic to $R$ if $p$ is even with $0 \le p \le 2n$, and is zero for all other $p$. For $p = 2k$ the homology class represented by the class $[\mathsf{e}_{2k}]$ of the cell is a basis.
:::

## 직관

$\mathbb{R}\mathrm{P}^n$은 구면에서 마주 보는 두 점을 하나로 본 것입니다. 위쪽 반구만 남겨도 모든 점이 나오고, 겹치는 것은 적도에서뿐입니다. 적도는 한 차원 낮은 구면이고 거기서도 마주 보는 두 점이 하나입니다. 그래서 $n \ge 2$이면 $\mathbb{R}\mathrm{P}^n$은 $\mathbb{R}\mathrm{P}^{n-1}$에 $n$-세포 하나를 붙인 것입니다.

붙임 사상은 구면 $\mathbb{S}^{k-1}$을 $\mathbb{R}\mathrm{P}^{k-1}$로 보내는 두 장 피복이라 $(k - 1)$-세포를 두 번 덮습니다. 위쪽 반구로 한 번, 아래쪽 반구로 한 번입니다. 두 번 덮는 방향이 같으면 $2$이고 반대이면 $0$입니다. 두 반구를 맞바꾸는 대척 사상이 구면의 방향을 지키는지가 이것을 정하고, $\mathbb{S}^{k-1}$의 대척 사상의 사상도 $(-1)^k$은 차원마다 번갈아 바뀝니다.

복소수에서는 겹치는 것이 점 둘이 아니라 원 하나입니다. 마지막 좌표를 양수로 돌려 놓는 방법이 하나뿐이므로 세포가 나오고, 좌표 하나가 실수 차원 둘을 차지하므로 세포의 차원이 둘씩 커집니다. 이웃한 차원에 세포가 없으니 경계 사상은 계산할 것이 없습니다.

$\mathbb{Z}_2$ 계수에서는 $2 = 0$이므로 $\mathbb{R}\mathrm{P}^n$의 경계 사상도 모두 $0$이고 $\mathbb{R}\mathrm{P}^n$이 $\mathbb{C}\mathrm{P}^n$과 닮은 모양이 됩니다.

## 증명

:::idea
$\zeta_{k-1}$을 두 반구의 류로 쓰면 대척 사상이 두 계수 사이의 부호를 정하고, (1)이 계수의 크기를 정한다.
:::

:::hint
$\mathbb{S}^{k-1}$에 차원마다 세포가 둘인 구조를 주고 $j(\zeta_{k-1}) = u[\mathsf{e}^+] + v[\mathsf{e}^-]$로 쓰십시오. 대척 사상을 양쪽에 씌우십시오.
:::

:::hint
$\mathbb{C}\mathrm{P}^n$이 하우스도르프 공간임을 보일 때는 $z$를 수 $z_i\overline{z_j}$들로 보내는 함수를 쓰십시오.
:::

:::proof
**(1).** $C^{\mathrm{cell}}_{k+1}(\mathbb{S}^k; \mathbb{Z})$는 영가군이므로 세포 호몰로지의 (2)의 $\Theta_k$는 동형사상 $\operatorname{Ker} d_k \to H_k(\mathbb{S}^k; \mathbb{Z})$를 주고, 그것은 순환 $c$의 류 $[c]$를 $[c]$로 보낸다. 그 역함수가 $j$이므로 $j$는 단사이고 $\operatorname{Ran} j = \operatorname{Ker} d_k$이다. $j(\zeta_k) = mc$라 하자. $\zeta_k \ne 0$이므로 $m \ne 0$이다. $m\,d_k(c) = d_k(j(\zeta_k)) = 0$이고 $C^{\mathrm{cell}}_{k-1}$은 기저가 유한한 $\mathbb{Z}$-가군이므로 $d_k(c) = 0$이다. 따라서 어떤 정수 $a$에서 $c = j(a\zeta_k)$이고 $j(\zeta_k) = j(ma\zeta_k)$이므로 $ma = 1$이다.

**(2)의 세포 구조.** $\mathbb{R}\mathrm{P}^n$은 하우스도르프 공간이다(작용으로 얻는 피복의 예의 (3)의 (ii)). $\Phi_k$는 연속이다. $x \in \mathring{\mathbb{B}}^k$이면 $\Phi_k(x)$는 $0$이 아닌 마지막 좌표가 $k + 1$번째인 점의 류이다. 거꾸로 $y \in \mathbb{S}^n$의 $0$이 아닌 마지막 좌표가 $k + 1$번째이면 $y$와 $-y$ 가운데 그 좌표가 양수인 것이 정확히 하나이고, 그것은 $x \in \mathring{\mathbb{B}}^k$ 하나로 $(x, \sqrt{1 - \lVert x \rVert^2}, 0, \dots, 0)$이다. 따라서 (가)와 (나)가 성립한다. $x \in \mathbb{S}^{k-1}$이면 $\Phi_k(x)$의 $0$이 아닌 마지막 좌표는 $k$번째나 그 앞이므로 (다)도 성립한다. 뼈대에 대한 말도 나온다.

$1 \le k < n$이라 하자. $[x]$를 $[x, 0, \dots, 0]$으로 보내는 함수는 잘 정의되고 단사이며 상이 $k$-뼈대이다. 이것은 $x$를 $[x, 0, \dots, 0]$으로 보내는 연속함수에서 나오므로 연속이고, 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 단사이므로 상으로의 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속상]]의 (3)).

**(2)의 경계 사상.** 세포 호몰로지의 (5)에 의해 $R = \mathbb{Z}$일 때만 보이면 된다. $k = 1$이면 [[cellular-boundary-formula|세포 경계 공식]]의 (3)에 의해 $d_1[\mathsf{e}_1] = [\Phi_1(1)] - [\Phi_1(-1)]$이고 두 점은 $[1, 0, \dots, 0] = [-1, 0, \dots, 0]$으로 같으므로 $0$이다.

$k \ge 2$라 하자. 세포 경계 공식의 (2)에 의해 구할 계수는
$$
\begin{aligned}
&g = \kappa \circ \Phi_k : \mathbb{S}^{k-1} \to \mathbb{S}^{k-1}, \\
&\kappa(\Phi_{k-1}(x)) = \bar\psi_{k-1}(x)
\end{aligned}
$$
의 사상도 $a$이다. $y \in \mathbb{S}^{k-1}$이면 $\Phi_k(y) = [y, 0, \dots, 0]$이므로, $\alpha(y) = -y$라 할 때 $g \circ \alpha = g$이다.

$\mathbb{S}^{k-1}$에 유한 CW 복합체의 (7)의 (ii)의 구조를 주고, 두 $(k - 1)$-세포의 특성 사상을 $\Phi^{+}$, $\Phi^{-}$, 그 류를 $[\mathsf{e}^+]$, $[\mathsf{e}^-]$라 하자. 곧 $\Phi^{\pm}(x) = (x, \pm\sqrt{1 - \lVert x \rVert^2})$이다. $\nu(x) = -x$인 $\nu : \mathbb{B}^{k-1} \to \mathbb{B}^{k-1}$은 좌표의 부호를 하나씩 $k - 1$번 바꾼 것이므로 $\nu_*\omega_{k-1} = (-1)^{k-1}\omega_{k-1}$이다(사상도와 특이 호몰로지의 (3)의 (ii)). $\alpha \circ \Phi^{\pm} = \Phi^{\mp} \circ \nu$이므로
$$
\alpha_*[\mathsf{e}^{\pm}] = (-1)^{k-1}[\mathsf{e}^{\mp}]
$$
이다. $j(\zeta_{k-1}) = u[\mathsf{e}^+] + v[\mathsf{e}^-]$로 쓰자. $\alpha$의 사상도는 $(-1)^k$이므로([[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (3)) $\alpha_*$를 씌우면
$$
\begin{aligned}
&(-1)^k\bigl(u[\mathsf{e}^+] + v[\mathsf{e}^-]\bigr) \\
&= (-1)^{k-1}\bigl(u[\mathsf{e}^-] + v[\mathsf{e}^+]\bigr)
\end{aligned}
$$
이고, $v = -u$이다. 따라서 $j(\zeta_{k-1}) = u([\mathsf{e}^+] - [\mathsf{e}^-])$이고 (1)에 의해 $u = \pm 1$이다.

$y \in \mathbb{S}^{k-1}$의 마지막 좌표가 $0$이면 $\Phi_k(y)$는 $(k-2)$-뼈대에 들고 $g(y) = e_k$이다. 따라서 $g$는 쌍의 사상 $(\mathbb{S}^{k-1}, \mathbb{S}^{k-2}) \to (\mathbb{S}^{k-1}, \{e_k\})$이다. $x \in \mathbb{B}^{k-1}$이면 $g(\Phi^+(x)) = \kappa(\Phi_{k-1}(x)) = \bar\psi_{k-1}(x)$이고
$$
\begin{aligned}
g(\Phi^-(x)) &= g(\alpha(\Phi^-(x))) \\
&= g(\Phi^+(-x)) \\
&= \bar\psi_{k-1}(\nu(x))
\end{aligned}
$$
이므로, 뼈대의 상대 호몰로지의 (1)에 의해 $g_*[\mathsf{e}^+] = q_*\zeta_{k-1}$이고 $g_*[\mathsf{e}^-] = (-1)^{k-1}q_*\zeta_{k-1}$이다. 그러므로
$$
\begin{aligned}
a \cdot q_*\zeta_{k-1} &= q_*g_*\zeta_{k-1} = g_*(j(\zeta_{k-1})) \\
&= u\bigl(1 + (-1)^k\bigr)\, q_*\zeta_{k-1}
\end{aligned}
$$
이고 $q_*$가 단사이므로 $a = u(1 + (-1)^k)$이다. $k$가 짝수이면 $\pm 2$, 홀수이면 $0$이다.

**(3).** 세포 사슬 복합체는 $0 \le p \le n$에서 $R$이고 $d_p$는 $p$가 짝수이면 $r$을 $\pm 2r$로 보내며 홀수이면 $0$이다. $p = 0$이면 $d_1 = 0$이므로 $H_0 \cong R$이다. $0 < p < n$이고 $p$가 홀수이면 $\operatorname{Ker} d_p = R$, $\operatorname{Ran} d_{p+1} = 2R$이다. $0 < p \le n$이고 $p$가 짝수이면 $\operatorname{Ker} d_p = \{r : 2r = 0\}$이고, $d_{p+1}$은 $0$이다($p = n$이면 $C^{\mathrm{cell}}_{n+1}$이 영가군이다). $p = n$이 홀수이면 $\operatorname{Ker} d_n = R$이고 $C^{\mathrm{cell}}_{n+1}$은 영가군이다. 나머지 $p$에서는 세포가 없다. $R = \mathbb{Z}_2$이면 $2R = \{0\}$이고 $\{r : 2r = 0\} = R$이다.

**(4).** $z \sim w$는 $\lambda = 1$, $\lambda^{-1}$, $\lambda\lambda'$으로 동치관계이다. $\mathbb{C}\mathrm{P}^n$은 콤팩트 공간 $\mathbb{S}^{2n+1}$의 연속인 상이므로 콤팩트하다. $z$를 $1 \le i, j \le n + 1$인 수 $z_i\overline{z_j}$([[complex-conjugate|켤레복소수]]) 전체의 열로 보내는 함수를 $\mu : \mathbb{S}^{2n+1} \to \mathbb{C}^{(n+1)^2}$이라 하자. $\mu$는 연속이고 $|\lambda| = 1$이면 $\mu(\lambda z) = \mu(z)$이다. 거꾸로 $\mu(z) = \mu(w)$이고 $z_i \ne 0$이라 하자. $|w_i|^2 = |z_i|^2$이므로 $w_i \ne 0$이고, 모든 $j$에서 $w_j\overline{w_i} = z_j\overline{z_i}$이므로 $\lambda = \overline{z_i}/\overline{w_i}$로 $w = \lambda z$이고 $|\lambda| = 1$이다. 따라서 $\mu$는 $\mathbb{C}\mathrm{P}^n$에서 하우스도르프 공간으로 가는 연속인 단사를 주고, $\mathbb{C}\mathrm{P}^n$은 하우스도르프 공간이다.

$w \in \mathbb{S}^{2n+1}$의 $0$이 아닌 마지막 좌표가 $k + 1$번째이면, $|\lambda| = 1$이고 $\lambda w$의 그 좌표가 양의 실수인 $\lambda$는 $\overline{w_{k+1}}/|w_{k+1}|$ 하나뿐이다. 이때 $\lambda w = (z, \sqrt{1 - \lVert z \rVert^2}, 0, \dots, 0)$인 $z \in \mathring{\mathbb{B}}^{2k}$가 정확히 하나 있다. 따라서 (2)와 같은 까닭으로 세포 구조이고, $\mathbb{C}\mathrm{P}^k$와 $2k$-뼈대의 위상동형도 같은 까닭으로 나온다. $z \in \mathbb{S}^{2n-1}$이면 $\Phi_{2n}(z) = [z, 0]$이고 이것은 $\mathbb{C}\mathrm{P}^{n-1}$의 점 $[z]$에 해당한다.

**(5).** 세포의 차원은 $0, 2, \dots, 2n$이 하나씩이고 모두 짝수이므로 세포 호몰로지의 (4)의 (i)과 (iii)이다. 경계 사상이 모두 $0$이므로 $H_{2k}(C^{\mathrm{cell}})$의 기저는 $[\mathsf{e}_{2k}]$의 호몰로지류이다.
:::

## 예시와 반례

:::example[낮은 차원의 실사영공간]
$\mathbb{Z}$ 계수에서 $0$차부터 차례로 적으면 $\mathbb{R}\mathrm{P}^1$은 $\mathbb{Z}, \mathbb{Z}$, $\mathbb{R}\mathrm{P}^2$는 $\mathbb{Z}, \mathbb{Z}_2, 0$, $\mathbb{R}\mathrm{P}^3$은 $\mathbb{Z}, \mathbb{Z}_2, 0, \mathbb{Z}$, $\mathbb{R}\mathrm{P}^4$는 $\mathbb{Z}, \mathbb{Z}_2, 0, \mathbb{Z}_2, 0$입니다. $\mathbb{R}\mathrm{P}^1$은 원과 위상동형이므로 첫 줄은 원의 호몰로지와 같습니다.
:::

:::example[ℂP¹ 은 구면이다]
$\mathbb{C}\mathrm{P}^1$의 $2$-세포의 특성 사상 $\Phi_2 : \mathbb{B}^2 \to \mathbb{C}\mathrm{P}^1$은 열린 원판에서 단사이고 둘레를 한 점 $[1, 0]$으로 보내며 전사입니다. 구면의 접기 $\psi_2 : \mathbb{B}^2 \to \mathbb{S}^2$도 그렇습니다. 둘은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전사이고 같은 점들을 하나로 보내므로, $\Phi_2(z)$를 $\psi_2(z)$로 보내는 함수는 위상동형사상 $\mathbb{C}\mathrm{P}^1 \to \mathbb{S}^2$입니다.
:::

:::counterexample[계수를 바꾸면 사라지는 류]
$2$가 가역원인 환, 예컨대 $R = \mathbb{Q}$에서는 $R/2R$와 $\{r : 2r = 0\}$이 영가군입니다. 그래서 $n$이 짝수이면 $0 < p$인 모든 $p$에서 $H_p(\mathbb{R}\mathrm{P}^n; \mathbb{Q})$는 영가군이고, $\mathbb{Q}$ 계수로는 $\mathbb{R}\mathrm{P}^2$와 한 점을 구별하지 못합니다. $\mathbb{Z}_2$ 계수에서는 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2) \cong \mathbb{Z}_2$입니다.
:::

## 확인 질문

:::check[사영공간의 비교]
$\mathbb{C}\mathrm{P}^2$와 $\mathbb{S}^2 \times \mathbb{S}^2$는 호모토피 동치입니까?

---

아닙니다. 둘 다 짝수 차원의 세포만으로 된 구조가 있습니다. $H_2(\mathbb{C}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}$이고, $\mathbb{S}^2 \times \mathbb{S}^2$의 $2$-세포는 둘이므로 $H_2 \cong \mathbb{Z}^2$입니다.
:::

:::check[3차원 실사영공간의 계수]
$H_2(\mathbb{R}\mathrm{P}^3; \mathbb{Z}_4)$와 $H_1(\mathbb{R}\mathrm{P}^3; \mathbb{Z}_4)$를 구하십시오.

---

(3)의 (iii)에 의해 $H_2 \cong \{r \in \mathbb{Z}_4 : 2r = 0\}$이고 이것은 $0$과 $2$의 류 둘로 된 가군입니다. (ii)에 의해 $H_1 \cong \mathbb{Z}_4/2\mathbb{Z}_4$이고 이것도 원소가 둘입니다.
:::

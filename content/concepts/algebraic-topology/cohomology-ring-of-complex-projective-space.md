---
title: 복소사영공간의 코호몰로지 환
title_en: Cohomology Ring of Complex Projective Space
aliases: [복소사영공간의 코호몰로지 환, 복소사영공간의 방향, 호프 사상, cohomology ring of complex projective space, truncated polynomial ring, Hopf map]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N45", "57P10", "55Q25"]
level: grad
summary: 복소사영공간이 방향 가능한 닫힌 다양체임을 차트로 확인하고, 2차 코호몰로지의 생성원의 거듭제곱이 짝수 차수마다 생성원이라는 것을 푸앵카레 쌍대성과 귀납법으로 증명한다. 사영공간 사이의 사상이 2차에서의 정수 하나로 얼마나 제약되는지 계산하고, 구면에서 사영공간으로 가는 표준 몫사상이 상수함수와 호모토픽하지 않음을 얻는다. 가장 낮은 경우가 3차원 구면에서 2차원 구면으로 가는 호프 사상이다.
requires: [module, homology-of-projective-spaces, topological-manifold, orientation-of-a-topological-manifold, cup-product, homeomorphism, polynomial-ring, retraction, poincare-duality-for-topological-manifolds, homotopy-of-maps, finite-cw-complex, continuous-image-of-connected, universal-coefficient-theorem-for-cohomology, exact-sequences-in-singular-cohomology, singular-cohomology, cap-product, first-isomorphism-theorem-for-rings, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, quotient-map, singular-homology-of-sphere-maps, kunneth-examples, homotopy-equivalence, cohomology-ring-of-a-product]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications, pp. 113–114, Example 38.6, Example 38.7"
    checked: original
    note: "Example 38.6 은 ℂP² 에서 x ∪ x 가 생성원이라는 것을 완전 짝짓기로 보이고 더 높은 차원으로 옮겨 간다. 이 항목의 (2)는 같은 생각을 n 에 대한 귀납법으로 모든 차수와 아무 계수환에서 적는다. Example 38.7 은 이것으로 S³ 에서 S² 로 가는 붙임 사상이 본질적임을 보인다. 출처는 그 사상이 영호모토픽이면 ℂP² 가 S² ∧ S⁴(출처의 기호)와 호모토피 동치가 된다는 것과 2차 류의 제곱을 견준다. 이 항목의 (4)는 그 대신 사상이 공으로 연장되면 ℂP^{n+1} 에서 ℂP^n 으로 가는 수축사상이 생긴다는 것으로 증명하고 모든 n ≥ 1 에서 말한다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, tex/homology/cup-product.tex:430–447, 587–616, 865–989"
    checked: original
    note: "출처는 ℂP^n 의 코호몰로지 환을 증명 없이 적고, ℂP³ 과 S² × S⁴ 가 호모토피 동치가 아니라는 것을 2차 류의 제곱으로 보인다. 예시 '호몰로지가 같은 두 공간'이 이것이다. 587–616행은 같은 방법으로 ℂP² 와 S² ∨ S⁴ 를 구별한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $m$, $n$, $k$는 정수이다. 복소사영공간 $\mathbb{C}\mathrm{P}^n$과 류 $[z]$, 세포의 특성 사상 $\Phi_{2k}$는 [[homology-of-projective-spaces|사영공간의 호몰로지]]의 것이고, $z \in \mathbb{S}^{2n+1} \subseteq \mathbb{C}^{n+1}$의 좌표를 $z_0, \dots, z_n$으로 쓴다. 표준 몫사상을
$$
\pi_n : \mathbb{S}^{2n+1} \to \mathbb{C}\mathrm{P}^n
$$
으로 쓴다. $0 \le m \le n$이면 $[z]$를 $[z, 0, \dots, 0]$으로 보내는 함수로 $\mathbb{C}\mathrm{P}^m$을 $\mathbb{C}\mathrm{P}^n$의 부분공간으로 본다. 닫힌 다양체는 [[topological-manifold|위상다양체]], 방향과 기본류는 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 것이고, $H^*(X; R)$와 $\smile$는 [[cup-product|컵곱과 코호몰로지 환]]의 것이다. $a \in H^2(X; R)$의 거듭제곱 $a^k \in H^{2k}(X; R)$는 컵곱으로 만들고 $a^0 = 1$이다.

다음이 성립한다.

1. (닫힌 다양체) $n \ge 1$이면 $\mathbb{C}\mathrm{P}^n$은 연결인 $2n$차원 닫힌 다양체이고 방향 가능하다. $0 \le k \le n$일 때 $U_k = \{[z] : z_k \ne 0\}$은 열린집합이고, $[z]$를 $j \ne k$인 $z_j/z_k$들을 차례로 늘어놓은 것으로 보내는 함수는 [[homeomorphism|위상동형사상]] $U_k \to \mathbb{C}^n$이다.
2. (코호몰로지 환) $n \ge 1$이면 $H^p(\mathbb{C}\mathrm{P}^n; R)$는 $p$가 $0 \le p \le 2n$인 짝수일 때 $R$와 동형이고 다른 $p$에서 영가군이다. $a$가 $H^2(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이루는 원소이면, $0 \le k \le n$인 모든 $k$에서 $a^k$는 $H^{2k}(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이루고 $a^{n+1} = 0$이다. 곧 [[polynomial-ring|다항식환]]의 부정원 $T$를 $a$로 보내는 것은 $R$-대수의 동형사상
   $$
   R[T]/(T^{n+1}) \to H^*(\mathbb{C}\mathrm{P}^n; R)
   $$
   를 준다. 또 $1 \le m \le n$이면 $H^{2k}(\mathbb{C}\mathrm{P}^n; R)$에서 $H^{2k}(\mathbb{C}\mathrm{P}^m; R)$로의 제한은 $0 \le k \le m$에서 동형사상이다.
3. (사영공간 사이의 사상) $m, n \ge 1$이고 $a_n$이 $H^2(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$의, $a_m$이 $H^2(\mathbb{C}\mathrm{P}^m; \mathbb{Z})$의 기저를 이룬다고 하자. $f : \mathbb{C}\mathrm{P}^n \to \mathbb{C}\mathrm{P}^m$이 연속이고 $f^*a_m = d\,a_n$이라 하자. $d$는 정수이다.
   - (i) 모든 $k \ge 0$에서 $f^*(a_m^k) = d^k a_n^k$이다.
   - (ii) $n > m$이면 $d = 0$이다. 따라서 $p > 0$인 모든 $p$에서 $f^* : H^p(\mathbb{C}\mathrm{P}^m; \mathbb{Z}) \to H^p(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$는 영 준동형이고, $\mathbb{C}\mathrm{P}^m$은 $\mathbb{C}\mathrm{P}^n$의 [[retraction|수축]]이 아니다.
   - (iii) $m = n$이고 $a_m = a_n$이며 양쪽에 같은 방향을 주면 $f$의 [[poincare-duality-for-topological-manifolds|차수]]는 $d^n$이다. 따라서 $n$이 짝수이면 $\mathbb{C}\mathrm{P}^n$에서 자신으로 가는 모든 연속함수의 차수는 $0$ 이상이고, 위상동형사상의 차수는 $1$이다.
4. (표준 몫사상) $n \ge 1$이면 $\pi_n : \mathbb{S}^{2n+1} \to \mathbb{C}\mathrm{P}^n$은 [[homotopy-of-maps|영호모토픽]]이 아니다.
5. (호프 사상) $\psi_2 : \mathbb{B}^2 \to \mathbb{S}^2$가 [[finite-cw-complex|유한 CW 복합체]]의 (7)의 것이라 하자. $\theta \circ \Phi_2 = \psi_2$인 위상동형사상 $\theta : \mathbb{C}\mathrm{P}^1 \to \mathbb{S}^2$가 정확히 하나 있다. 합성
   $$
   \eta = \theta \circ \pi_1 : \mathbb{S}^3 \to \mathbb{S}^2
   $$
   를 **호프 사상**(Hopf map)이라 한다. $\mathbb{R}^3$을 $\mathbb{C} \times \mathbb{R}$로 보면
   $$
   \eta(z_0, z_1) = \bigl(2z_0\overline{z_1},\ |z_0|^2 - |z_1|^2\bigr)
   $$
   이고, $\eta$는 영호모토픽이 아니다.
:::

:::english
$R$ is a commutative ring with identity in the sense of [[module|modules]], and $m$, $n$, $k$ are integers. Complex projective space $\mathbb{C}\mathrm{P}^n$, the class $[z]$ and the characteristic maps $\Phi_{2k}$ are those of [[homology-of-projective-spaces|homology of projective spaces]], and the coordinates of $z \in \mathbb{S}^{2n+1} \subseteq \mathbb{C}^{n+1}$ are written $z_0, \dots, z_n$. The canonical quotient map is written
$$
\pi_n : \mathbb{S}^{2n+1} \to \mathbb{C}\mathrm{P}^n.
$$
If $0 \le m \le n$, we regard $\mathbb{C}\mathrm{P}^m$ as a subspace of $\mathbb{C}\mathrm{P}^n$ by the map sending $[z]$ to $[z, 0, \dots, 0]$. Closed manifolds are those of [[topological-manifold|topological manifolds]], orientations and fundamental classes are those of [[orientation-of-a-topological-manifold|orientations and the fundamental class of a topological manifold]], and $H^*(X; R)$ and $\smile$ are those of [[cup-product|cup products and the cohomology ring]]. The powers $a^k \in H^{2k}(X; R)$ of $a \in H^2(X; R)$ are formed with the cup product, and $a^0 = 1$.

The following hold.

1. (Closed manifold) If $n \ge 1$, $\mathbb{C}\mathrm{P}^n$ is a connected $2n$-dimensional closed manifold and is orientable. For $0 \le k \le n$ the set $U_k = \{[z] : z_k \ne 0\}$ is open, and the map sending $[z]$ to the list of the $z_j/z_k$ with $j \ne k$, in order, is a [[homeomorphism|homeomorphism]] $U_k \to \mathbb{C}^n$.
2. (Cohomology ring) If $n \ge 1$, $H^p(\mathbb{C}\mathrm{P}^n; R)$ is isomorphic to $R$ when $p$ is even with $0 \le p \le 2n$, and is zero for every other $p$. If $a$ is an element forming a basis of $H^2(\mathbb{C}\mathrm{P}^n; R)$, then $a^k$ forms a basis of $H^{2k}(\mathbb{C}\mathrm{P}^n; R)$ for every $0 \le k \le n$, and $a^{n+1} = 0$. That is, sending the indeterminate $T$ of the [[polynomial-ring|polynomial ring]] to $a$ gives an isomorphism of $R$-algebras
   $$
   R[T]/(T^{n+1}) \to H^*(\mathbb{C}\mathrm{P}^n; R).
   $$
   Moreover, if $1 \le m \le n$, the restriction from $H^{2k}(\mathbb{C}\mathrm{P}^n; R)$ to $H^{2k}(\mathbb{C}\mathrm{P}^m; R)$ is an isomorphism for $0 \le k \le m$.
3. (Maps between projective spaces) Let $m, n \ge 1$, and let $a_n$ form a basis of $H^2(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$ and $a_m$ a basis of $H^2(\mathbb{C}\mathrm{P}^m; \mathbb{Z})$. Let $f : \mathbb{C}\mathrm{P}^n \to \mathbb{C}\mathrm{P}^m$ be continuous with $f^*a_m = d\,a_n$, where $d$ is an integer.
   - (i) $f^*(a_m^k) = d^k a_n^k$ for every $k \ge 0$.
   - (ii) If $n > m$ then $d = 0$. Hence $f^* : H^p(\mathbb{C}\mathrm{P}^m; \mathbb{Z}) \to H^p(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$ is the zero homomorphism for every $p > 0$, and $\mathbb{C}\mathrm{P}^m$ is not a [[retraction|retract]] of $\mathbb{C}\mathrm{P}^n$.
   - (iii) If $m = n$, $a_m = a_n$ and both sides are given the same orientation, then the [[poincare-duality-for-topological-manifolds|degree]] of $f$ is $d^n$. Hence if $n$ is even, every continuous map from $\mathbb{C}\mathrm{P}^n$ to itself has degree at least $0$, and every homeomorphism has degree $1$.
4. (Canonical quotient map) If $n \ge 1$, $\pi_n : \mathbb{S}^{2n+1} \to \mathbb{C}\mathrm{P}^n$ is not [[homotopy-of-maps|null-homotopic]].
5. (Hopf map) Let $\psi_2 : \mathbb{B}^2 \to \mathbb{S}^2$ be the map of (7) of [[finite-cw-complex|finite CW complexes]]. There is exactly one homeomorphism $\theta : \mathbb{C}\mathrm{P}^1 \to \mathbb{S}^2$ with $\theta \circ \Phi_2 = \psi_2$. The composite
   $$
   \eta = \theta \circ \pi_1 : \mathbb{S}^3 \to \mathbb{S}^2
   $$
   is called the **Hopf map**. Regarding $\mathbb{R}^3$ as $\mathbb{C} \times \mathbb{R}$, we have
   $$
   \eta(z_0, z_1) = \bigl(2z_0\overline{z_1},\ |z_0|^2 - |z_1|^2\bigr),
   $$
   and $\eta$ is not null-homotopic.
:::

## 직관

$\mathbb{C}\mathrm{P}^n$의 호몰로지는 짝수 차수마다 하나씩이라 세포만 세면 끝납니다. 그러나 세포의 수는 서로 다른 차수의 류가 어떻게 얽혀 있는지 알려 주지 않습니다. 그것을 알려 주는 것이 컵곱입니다. $\mathbb{C}\mathrm{P}^n$은 방향 가능한 닫힌 다양체이므로 $2$차의 생성원 $a$에는 곱해서 꼭대기의 생성원이 되는 짝이 $2n - 2$차에 있어야 합니다. 그 차수의 생성원이 이미 $a^{n-1}$이라면 짝은 $a^{n-1}$일 수밖에 없고, 따라서 $a^n$이 꼭대기의 생성원입니다. 한 차원 낮은 사영공간이 $2n - 2$차까지의 코호몰로지를 그대로 지니고 있으므로 귀납법이 됩니다.

환이 원소 하나로 생성되면 사상은 그 원소가 가는 곳만으로 코호몰로지에서 정해집니다. $a$가 $d\,a$로 가면 $a^k$은 $d^ka^k$으로 갈 수밖에 없습니다. 그래서 $n$이 짝수일 때 꼭대기의 부호는 뒤집을 수 없고, $a^{m+1} = 0$인 작은 사영공간으로는 $a$를 살려서 보낼 수 없습니다.

$\pi_n$이 상수함수와 호모토픽하지 않다는 (4)는 이 제약의 결과입니다. $\mathbb{C}\mathrm{P}^{n+1}$은 $\pi_n$으로 세포 하나를 붙인 공간이므로, $\pi_n$을 한 점으로 줄일 수 있으면 붙인 세포를 $\mathbb{C}\mathrm{P}^n$ 안으로 접어 넣을 수 있습니다. $n = 1$이면 $3$차원 구면에서 $2$차원 구면으로 가는, 줄일 수 없는 사상을 얻습니다. 두 구면의 호몰로지는 겹치는 양의 차수가 없어서 유도 준동형만으로는 이 사상과 상수함수를 가르지 못합니다.

## 증명

:::idea
(1)은 비 $z_j/z_k$로 차트를 만든다. (2)는 $n$에 대한 귀납법이다. 제한이 낮은 차수에서 동형사상이므로 $a^{n-1}$까지는 귀납 가정이 맡고, $a^n$은 기본류에서의 값이 가역원이라는 것을 쌍대성으로 보인다. (3)은 환 준동형이라는 것만 쓴다. (4)는 영호모토픽이면 (3)의 (ii)에 어긋나는 수축사상이 생긴다는 것으로 보인다.
:::

:::hint
$a \smile a^{n-1}$의 기본류에서의 값을 $a$의 어떤 $2$차 호몰로지류에서의 값으로 바꾸어 써 보라.
:::

:::hint
(4)에서 $\pi_n$이 상수함수와 호모토픽하면 $\pi_n$은 공 $\mathbb{B}^{2n+2}$ 전체로 연장된다. $\mathbb{C}\mathrm{P}^{n+1}$의 가장 높은 차원의 세포 위에서 이 연장을 써 보라.
:::

:::proof
**(1)** 사영공간의 호몰로지의 (4)에 의해 $\mathbb{C}\mathrm{P}^n$은 콤팩트한 하우스도르프 공간이다. $n \ge 1$이면 $\mathbb{S}^{2n+1}$은 위상다양체의 (7)에 의해 연결이고, 연속함수 $\pi_n$의 상인 $\mathbb{C}\mathrm{P}^n$도 [[continuous-image-of-connected|연결집합의 연속 상]]에 의해 연결이다.

$0 \le k \le n$이라 하고 $V_k = \{z \in \mathbb{S}^{2n+1} : z_k \ne 0\}$으로 두자. $z \sim w$이면 $z_k \ne 0$과 $w_k \ne 0$은 같은 말이므로 $U_k$는 잘 정해지고 $\pi_n^{-1}(U_k) = V_k$는 열린집합이다. 따라서 $U_k$는 열린집합이다. $j \ne k$인 $z_j/z_k$를 늘어놓은 것을 $g(z)$라 하면 $g : V_k \to \mathbb{C}^n$은 연속이고, $w = \lambda z$이면 $g(w) = g(z)$이므로 $\bar g([z]) = g(z)$인 함수 $\bar g : U_k \to \mathbb{C}^n$이 있다. $O \subseteq \mathbb{C}^n$이 열린집합이면 $\pi_n^{-1}(\bar g^{-1}(O)) = g^{-1}(O)$는 $V_k$의, 따라서 $\mathbb{S}^{2n+1}$의 열린집합이므로 $\bar g^{-1}(O)$는 열린집합이다. 곧 $\bar g$는 연속이다.

거꾸로 $w \in \mathbb{C}^n$에 대하여 $k$번째 자리에 $1$을 끼워 넣은 벡터를 $\hat w \in \mathbb{C}^{n+1}$이라 하고 $s(w) = \lVert \hat w \rVert^{-1}\hat w \in V_k$로 두면 $\pi_n \circ s : \mathbb{C}^n \to U_k$는 연속이고 $\bar g(\pi_n(s(w))) = w$이다. $z \in V_k$이고 $w = g(z)$이면 $\hat w = z_k^{-1}z$이고 $\lVert \hat w \rVert = |z_k|^{-1}$이므로 $s(w) = (|z_k|/z_k)z \sim z$이다. 따라서 $\pi_n \circ s$는 $\bar g$의 역이고 $\bar g$는 위상동형사상이다. $\mathbb{C}^n$은 $\mathbb{R}^{2n}$과 위상동형이고 $U_0, \dots, U_n$은 $\mathbb{C}\mathrm{P}^n$을 덮으므로, $\mathbb{C}\mathrm{P}^n$은 $2n$차원 닫힌 다양체이다. 사영공간의 호몰로지의 (5)에 의해 $H_{2n}(\mathbb{C}\mathrm{P}^n; \mathbb{Z}) \cong \mathbb{Z}$이므로 위상다양체의 방향과 기본류의 (6)의 (iii)에 의해 방향 가능하다.

**(2)** $\mathbb{C}\mathrm{P}^n$의 세포의 차원은 $0, 2, \dots, 2n$이고 차원마다 하나이다. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (2)의 (v)에 의해, 짝수 $p = 2k$($0 \le k \le n$)에서 $H^p(\mathbb{C}\mathrm{P}^n; R) \cong R$이고 평가 준동형
$$
\begin{aligned}
&h : H^{2k}(\mathbb{C}\mathrm{P}^n; R) \\
&\ \to \operatorname{ModHom}_R( \\
&\qquad H_{2k}(\mathbb{C}\mathrm{P}^n; R), R)
\end{aligned}
$$
은 동형사상이며, 다른 $p$에서 $H^p(\mathbb{C}\mathrm{P}^n; R)$는 영가군이다. $H_{2k}(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이루는 원소 $\xi$를 잡으면 $\phi$를 $\phi(\xi)$로 보내는 $\operatorname{ModHom}_R(H_{2k}(\mathbb{C}\mathrm{P}^n; R), R) \to R$도 동형사상이다. 그러므로 다음이 성립한다.

$(*)$ $b \in H^{2k}(\mathbb{C}\mathrm{P}^n; R)$가 기저를 이루는 것은 정확히 $\langle b, \xi \rangle$가 $R$의 가역원일 때이다.

먼저 제한을 본다. $n \ge 2$이고 $i : \mathbb{C}\mathrm{P}^{n-1} \to \mathbb{C}\mathrm{P}^n$이 포함함수라 하자. $\mathbb{C}\mathrm{P}^{n-1}$은 $(2n-2)$-뼈대이고 나머지 세포는 $2n$-세포 하나이므로, 보편 계수 정리의 (2)의 (i)에 의해 $H^q(\mathbb{C}\mathrm{P}^n, \mathbb{C}\mathrm{P}^{n-1}; R)$는 $q \ne 2n$에서 영가군이다. $p \le 2n - 2$이면 $p$와 $p + 1$은 $2n$이 아니므로, 쌍의 긴 완전열([[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 (1))에 의해 $i^* : H^p(\mathbb{C}\mathrm{P}^n; R) \to H^p(\mathbb{C}\mathrm{P}^{n-1}; R)$는 동형사상이다. $1 \le m \le n$에서의 제한은 이런 제한을 $n - m$번 이은 것이므로 $k \le m$일 때 $2k$차에서 동형사상이다.

이제 $a^k$에 대한 말을 $n$에 대한 귀납법으로 보인다. $\mathbb{C}\mathrm{P}^n$은 경로연결이므로([[topological-manifold|위상다양체]]의 (5)) 모든 $n \ge 1$에서 $a^0 = 1$은 $H^0(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이룬다([[singular-cohomology|특이 코호몰로지]]의 (4)). $n = 1$이면 $k = 0, 1$뿐이므로 할 일이 없다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $i^*a$는 $H^2(\mathbb{C}\mathrm{P}^{n-1}; R)$의 기저를 이루므로 귀납 가정에 의해 $0 \le k \le n - 1$에서 $(i^*a)^k = i^*(a^k)$은 $H^{2k}(\mathbb{C}\mathrm{P}^{n-1}; R)$의 기저를 이루고, $i^*$가 그 차수에서 동형사상이므로 $a^k$도 그렇다. 남은 것은 $a^n$이다. $\mathbb{C}\mathrm{P}^n$에 방향을 하나 잡아 $\kappa$로 옮긴 $R$-방향의 기본류를 $[\mathbb{C}\mathrm{P}^n] \in H_{2n}(\mathbb{C}\mathrm{P}^n; R)$라 하자. [[cap-product|캡곱]]의 (3)에 의해
$$
\begin{aligned}
&\langle a \smile a^{n-1}, [\mathbb{C}\mathrm{P}^n] \rangle \\
&\quad = \langle a, a^{n-1} \frown [\mathbb{C}\mathrm{P}^n] \rangle
\end{aligned}
$$
이다. $a^{n-1}$은 $H^{2n-2}(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이루므로 [[poincare-duality-for-topological-manifolds|닫힌 다양체의 푸앵카레 쌍대성]]의 (1)에 의해 $\xi = a^{n-1} \frown [\mathbb{C}\mathrm{P}^n]$은 $H_2(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이룬다. $a$도 기저를 이루므로 $(*)$에 의해 $\langle a, \xi \rangle$는 가역원이다. 위상다양체의 방향과 기본류의 (6)의 (i)에 의해 $[\mathbb{C}\mathrm{P}^n]$은 $H_{2n}(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이루므로, 다시 $(*)$에 의해 $a^n$은 $H^{2n}(\mathbb{C}\mathrm{P}^n; R)$의 기저를 이룬다.

$a^{n+1}$은 영가군 $H^{2n+2}(\mathbb{C}\mathrm{P}^n; R)$의 원소라 $0$이다. $a$의 차수는 짝수이므로 $a$의 거듭제곱들은 서로 바뀌고, $\sum_k r_kT^k$를 $\sum_k r_ka^k$으로 보내는 것은 $R$-대수 준동형 $R[T] \to H^*(\mathbb{C}\mathrm{P}^n; R)$이다. $1, a, \dots, a^n$이 $H^*(\mathbb{C}\mathrm{P}^n; R)$의 기저이므로 이것은 전사이고, 그 핵은 $T^0, \dots, T^n$의 계수가 모두 $0$인 다항식 전체, 곧 $T^{n+1}$로 생성된 아이디얼 $(T^{n+1})$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 적은 동형사상을 얻는다.

**(3)** (i) $f^*$는 컵곱과 $1$을 지키므로 $f^*(a_m^k) = (f^*a_m)^k = (d\,a_n)^k = d^ka_n^k$이다.

(ii) $k = m + 1$로 두면 (2)에 의해 $a_m^{m+1} = 0$이므로 $d^{m+1}a_n^{m+1} = 0$이다. $m + 1 \le n$이므로 $a_n^{m+1}$은 기저를 이루고, $d^{m+1} = 0$, 곧 $d = 0$이다. 양의 차수의 코호몰로지는 $a_m^k$($k \ge 1$)들로 생성되므로 그 위에서 $f^* = 0$이다. 수축사상 $f : \mathbb{C}\mathrm{P}^n \to \mathbb{C}\mathrm{P}^m$이 있으면 포함함수 $j$에 대하여 $j^* \circ f^*$가 항등함수이므로 $f^*a_m \ne 0$이다. 이것은 $d = 0$과 어긋난다.

(iii) 방향의 기본류를 $[\mathbb{C}\mathrm{P}^n]$, $f$의 차수를 $e$, $a = a_n$이라 하면
$$
\begin{aligned}
&d^n\langle a^n, [\mathbb{C}\mathrm{P}^n] \rangle \\
&\quad = \langle f^*(a^n), [\mathbb{C}\mathrm{P}^n] \rangle \\
&\quad = \langle a^n, f_*[\mathbb{C}\mathrm{P}^n] \rangle \\
&\quad = e\,\langle a^n, [\mathbb{C}\mathrm{P}^n] \rangle
\end{aligned}
$$
이다. $(*)$에 의해 $\langle a^n, [\mathbb{C}\mathrm{P}^n] \rangle = \pm 1$이므로 $e = d^n$이다. $n$이 짝수이면 $d^n \ge 0$이다. 위상동형사상의 차수는 닫힌 다양체의 푸앵카레 쌍대성의 (6)의 (i)에 의해 $\pm 1$이므로 $1$이다.

**(4)** $G : \mathbb{S}^{2n+1} \times [0, 1] \to \mathbb{C}\mathrm{P}^n$이 $\pi_n$에서 값이 $c$인 상수함수로의 호모토피라 하자. $(x, t)$를 $(1 - t)x$로 보내는 $\beta : \mathbb{S}^{2n+1} \times [0, 1] \to \mathbb{B}^{2n+2}$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전사이므로 [[open-or-closed-surjection-is-a-quotient-map|몫사상]]이다. $\beta$의 값이 같은 서로 다른 두 점은 모두 $t = 1$인 점이고 거기서 $G$의 값은 $c$이므로, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $g \circ \beta = G$인 연속함수 $g : \mathbb{B}^{2n+2} \to \mathbb{C}\mathrm{P}^n$이 있다. $x \in \mathbb{S}^{2n+1}$이면 $g(x) = G(x, 0) = \pi_n(x)$이다.

$\mathbb{C}\mathrm{P}^{n+1}$은 $(2n)$-뼈대 $\mathbb{C}\mathrm{P}^n$과, 특성 사상이 $\Phi_{2n+2}$인 세포 하나로 되어 있다. $r : \mathbb{C}\mathrm{P}^{n+1} \to \mathbb{C}\mathrm{P}^n$을 $\mathbb{C}\mathrm{P}^n$에서는 항등함수로, $\lVert x \rVert < 1$인 $x$의 $\Phi_{2n+2}(x)$에서는 $g(x)$로 정한다. 사영공간의 호몰로지의 (4)에 의해 $\Phi_{2n+2}$의 붙임 사상은 $\pi_n$이므로 $\mathbb{B}^{2n+2}$ 전체에서 $r \circ \Phi_{2n+2} = g$이다. $k \le n$이면 $r \circ \Phi_{2k} = \Phi_{2k}$이다. 유한 CW 복합체의 (1)의 (ii)에 의해 $r$는 연속이고, 따라서 수축사상이다. 이것은 (3)의 (ii)에 어긋난다.

**(5)** $x \in \mathbb{B}^2$이면 $\Phi_2(x) = [x, \sqrt{1 - |x|^2}]$이고, $|x| = 1$이면 $\Phi_2(x) = [x, 0] = [1, 0]$이다. $\mathbb{C}\mathrm{P}^1$의 세포는 점 $[1, 0]$과 $\Phi_2(\mathring{\mathbb{B}}^2)$이고 $\Phi_2$는 $\mathring{\mathbb{B}}^2$에서 단사이다. $\psi_2$는 $\mathbb{S}^1$을 $e_3$으로 보내고 $\mathring{\mathbb{B}}^2$를 $\mathbb{S}^2 - \{e_3\}$으로 전단사로 보내므로, $\theta \circ \Phi_2 = \psi_2$인 함수 $\theta$가 정확히 하나 있고 전단사이다. $\theta \circ \Phi_0$은 한 점에서의 함수이므로 유한 CW 복합체의 (1)의 (ii)에 의해 $\theta$는 연속이다. $\mathbb{C}\mathrm{P}^1$은 콤팩트이고 $\mathbb{S}^2$는 하우스도르프 공간이므로 $\theta$는 몫사상이고, 단사인 몫사상은 [[quotient-map|위상동형사상]]이다.

$(z_0, z_1) \in \mathbb{S}^3$이고 $z_1 \ne 0$이라 하자. $\lambda = \overline{z_1}/|z_1|$을 곱하면 $[z_0, z_1] = [x, |z_1|]$이고 $x = z_0\overline{z_1}/|z_1|$이다. $|x|^2 = |z_0|^2 = 1 - |z_1|^2$이므로 $[z_0, z_1] = \Phi_2(x)$이고
$$
\begin{aligned}
&\eta(z_0, z_1) = \psi_2(x) \\
&= \bigl(2|z_1|x,\ 2|x|^2 - 1\bigr) \\
&= \bigl(2z_0\overline{z_1},\ |z_0|^2 - |z_1|^2\bigr)
\end{aligned}
$$
이다. 마지막 좌표에는 $|z_0|^2 + |z_1|^2 = 1$을 썼다. $z_1 = 0$이면 $[z_0, 0] = [1, 0]$이라 $\eta(z_0, 0) = e_3 = (0, 1)$이고 식의 값도 그렇다. $\eta$가 영호모토픽이면 [[homotopy-of-maps|연속사상의 호모토피]]의 (3)에 의해 $\pi_1 = \theta^{-1} \circ \eta$도 그렇다. 이것은 $n = 1$일 때의 (4)에 어긋난다.
:::

## 예시와 반례

:::example[켤레를 취하는 사상]
$n \ge 1$이고 $f : \mathbb{C}\mathrm{P}^n \to \mathbb{C}\mathrm{P}^n$을 $f([z_0, \dots, z_n]) = [\overline{z_0}, \dots, \overline{z_n}]$으로 정하자. $w = \lambda z$이면 $\overline{w} = \overline{\lambda}\,\overline{z}$이므로 잘 정해지고, 연속이며 $f \circ f$는 항등함수이다. $x$를 $\overline{x}$로 보내는 $c : \mathbb{B}^2 \to \mathbb{B}^2$는 한 좌표의 부호를 바꾸는 함수이고 $f \circ \Phi_2 = \Phi_2 \circ c$이다. $f$는 점 $[1, 0, \dots, 0]$을 제자리에 두므로 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (3)의 (ii)에 의해 $f_*[\mathsf{e}_2] = -[\mathsf{e}_2]$이다. 이 류가 나타내는 호몰로지류가 기저이므로 $H_2(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$에서 $f_*$는 $-1$을 곱하는 준동형이다. 그러므로 $f^*a = -a$, 곧 (3)의 $d$는 $-1$이고 $f$의 차수는 $(-1)^n$이다.

$n$이 홀수이면 $f$는 방향을 뒤집는 위상동형사상이다. $n$이 짝수이면 (3)의 (iii)에 의해 방향을 뒤집는 위상동형사상은 하나도 없다. $\mathbb{S}^n$에는 좌표 하나의 부호를 바꾸는 함수가 늘 있다는 것과 대조된다.
:::

:::example[호몰로지가 같은 두 공간]
[[kunneth-examples|곱공간의 호몰로지의 예]]의 (6)에 의해 $\mathbb{S}^2 \times \mathbb{S}^4$와 $\mathbb{C}\mathrm{P}^3$의 호몰로지는 모든 계수환에서 같다. 그러나 둘은 [[homotopy-equivalence|호모토피 동치]]가 아니다.

$s$가 $H^2(\mathbb{S}^2; \mathbb{Z})$의 기저를 이루면 [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 $s \times 1 = \operatorname{pr}_1^*s$는 $H^2(\mathbb{S}^2 \times \mathbb{S}^4; \mathbb{Z})$의 기저를 이룬다. 그 제곱은 $\operatorname{pr}_1^*(s \smile s)$이고 $s \smile s$는 영가군 $H^4(\mathbb{S}^2; \mathbb{Z})$의 원소이므로 $0$이다. 따라서 $H^2(\mathbb{S}^2 \times \mathbb{S}^4; \mathbb{Z})$의 모든 원소의 제곱은 $0$이다. $H^2(\mathbb{C}\mathrm{P}^3; \mathbb{Z})$의 기저를 이루는 $a$는 $a^2 \ne 0$이다. 호모토피 동치사상은 컵곱을 지키는 동형사상을 유도하므로 둘은 호모토피 동치가 아니다.
:::

:::counterexample[생성원이 아닌 류]
(2)에서 $a$가 기저를 이룬다는 가정은 필요하다. $a$가 $H^2(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$의 기저를 이룰 때 $b = 2a$로 두면 $b^k = 2^ka^k$이므로 $1 \le k \le n$인 어느 차수에서도 $b^k$은 기저를 이루지 않는다.
:::

:::counterexample[작은 쪽에서 큰 쪽으로]
(3)의 (ii)에서 $n > m$이라는 조건은 뺄 수 없다. $1 \le n \le m$이면 포함함수 $\mathbb{C}\mathrm{P}^n \to \mathbb{C}\mathrm{P}^m$은 (2)의 끝에 의해 $a_m$을 기저를 이루는 원소로 보내므로 $d = \pm 1$이다.
:::

## 확인 질문

:::check[차수로 나올 수 있는 수]
$\mathbb{C}\mathrm{P}^2$에서 자신으로 가는 차수 $2$의 연속함수가 있는가?

---

없습니다. (3)의 (iii)에 의해 차수는 어떤 정수 $d$의 제곱 $d^2$입니다. $2$는 정수의 제곱이 아닙니다.
:::

:::check[호프 사상이 유도하는 준동형]
$\eta_* : \tilde{H}_p(\mathbb{S}^3; \mathbb{Z}) \to \tilde{H}_p(\mathbb{S}^2; \mathbb{Z})$는 무엇인가? 이것으로 $\eta$가 영호모토픽이 아님을 알 수 있는가?

---

모든 $p$에서 영 준동형입니다. 왼쪽은 $p = 3$에서만, 오른쪽은 $p = 2$에서만 영가군이 아니기 때문입니다. 상수함수가 유도하는 준동형과 같으므로 이것만으로는 둘을 가를 수 없습니다. (4)의 증명은 $\eta$로 세포를 붙인 공간 $\mathbb{C}\mathrm{P}^2$의 컵곱을 보아서 가릅니다.
:::

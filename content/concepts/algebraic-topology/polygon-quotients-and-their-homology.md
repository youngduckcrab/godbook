---
title: 변을 붙인 다각형과 정해 준 호몰로지
title_en: Polygons with Identified Edges and Prescribed Homology
aliases: [다각형의 변 붙이기, 무어 공간, 낱말이 정하는 세포 복합체, polygon quotient, Moore space]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55N10", "57K20"]
level: grad
summary: 다각형의 변을 낱말대로 짝지어 붙인 공간을 이차원 CW 복합체로 만들고, 호몰로지를 글자마다의 지수합에서 읽는다. 같은 방법을 높은 차원에 써서, 유한생성 아벨군을 차수마다 마음대로 정해 주면 그것을 호몰로지로 갖는 유한 CW 복합체를 만든다.
requires: [module, finite-cw-complex, homology-of-skeleta, cellular-homology, cellular-boundary-formula, singular-homology-of-sphere-maps, degree-of-a-sphere-map, local-degree-computations, singular-homology-of-balls-and-spheres, quotient-map-and-quotient-space, equivalence-relation, circle-with-a-disk-attached, continuous-image-of-compact, path-connected-space, pasting-lemma, integers-modulo-n, quotient-module, direct-sum-of-modules, independence-and-basis-of-modules, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, unit-sphere-in-rn]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "14 CW-complexes, p. 38; 18 Euler characteristic, and homology approximation, pp. 48–49 (Proposition 18.5, p. 49)"
    checked: original
    note: "(5)는 Proposition 18.5 에서 군이 유한생성이고 유한 개인 경우이다. 출처는 아벨군 하나마다 무어 공간을 만들고 그것들을 한 점에서 이어 붙이며, 유한생성이 아닌 군도 다룬다. 이 항목은 세포의 열로 한꺼번에 만든다. 예시 '무어 공간'은 48–49쪽의 것이고, 예시 '정사각형 둘'의 첫 낱말로 만든 원환면은 38쪽에 있다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, The cellular boundary formula 절, tex/homology/cellular.tex:517–649; A few harder problems to think about 절, tex/homology/cellular.tex:675–688"
    checked: original
    note: "낱말로 정사각형의 변을 붙인 원환면과 클라인 병의 경계 사상을 글자를 세어 구하는 예(예시 '정사각형 둘'과 같은 낱말이다), 그리고 (5)와 같이 정해 준 호몰로지를 갖는 공간을 만드는 연습문제 Moore spaces 가 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. 유한 CW 복합체, 특성 사상, 세포 붙이기는 [[finite-cw-complex|유한 CW 복합체]]의 것, $C^{\mathrm{cell}}_k$와 $d_k$는 [[cellular-homology|세포 호몰로지]]의 것, 세포의 류는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것이다. $t \in \mathbb{R}$에서 $\gamma(t) = (\cos 2\pi t, \sin 2\pi t)$로 둔다.

**낱말과 변.** $l \ge 1$, $k \ge 1$이 정수라 하자. $1 \le i_r \le k$이고 $\varepsilon_r \in \{1, -1\}$인 쌍의 열
$$
w = \bigl((i_1, \varepsilon_1), \dots, (i_l, \varepsilon_l)\bigr)
$$
로서 $1, \dots, k$가 모두 어떤 $i_r$로 나타나는 것을 $k$개의 글자로 된 길이 $l$의 **낱말**이라 한다. 글자에 $a_1, \dots, a_k$라는 이름을 주고 $w$를 $a_{i_1}^{\varepsilon_1} \cdots a_{i_l}^{\varepsilon_l}$로 적는다. 지수 $1$은 적지 않는다. $1 \le r \le l$인 $r$마다 $\mathbb{S}^1$의 호
$$
p_r(s) = \gamma\Bigl(\frac{r - 1 + s}{l}\Bigr) \quad (s \in [0, 1])
$$
를 $r$번째 **변**이라 한다.

**변을 붙인 다각형.** $i_r = i_{r'}$인 모든 $r$, $r'$과 $s \in [0, 1]$에 대하여, $\varepsilon_r = \varepsilon_{r'}$이면 $p_r(s) \sim p_{r'}(s)$이고 $\varepsilon_r \ne \varepsilon_{r'}$이면 $p_r(s) \sim p_{r'}(1 - s)$인 $\mathbb{B}^2$ 위의 가장 작은 동치관계(그런 동치관계 전체의 교집합) $\sim$의 몫공간을
$$
P(w) = \mathbb{B}^2/{\sim}
$$
로 쓴다. 점 $p_1(0), \dots, p_l(0)$의 류를 $P(w)$의 **꼭짓점**이라 한다. $a_i$의 **지수합**을 $n_i = \sum_{i_r = i} \varepsilon_r$라 한다.

다음이 성립한다.

1. (세포) $P(w)$는 콤팩트한 하우스도르프 공간이다. 세포가 꼭짓점들, $1$-세포 $\mathsf{a}_1, \dots, \mathsf{a}_k$, $2$-세포 $\mathsf{e}$ 하나이고, $\mathsf{e}$의 특성 사상이 표준 몫사상 $\mathbb{B}^2 \to P(w)$인 세포 구조가 있다. $\mathsf{a}_i$의 특성 사상은 $i_r = i$인 모든 $r$에서 $\varepsilon_r(2s - 1)$을 $p_r(s)$의 류로 보낸다.
2. (경계 사상) $d_1[\mathsf{a}_i]$는 특성 사상의 $1$에서의 값의 류에서 $-1$에서의 값의 류를 뺀 것이고
   $$
   d_2[\mathsf{e}] = n_1[\mathsf{a}_1] + \cdots + n_k[\mathsf{a}_k]
   $$
   이다.
3. (꼭짓점이 하나일 때) $P(w)$의 꼭짓점이 하나이면 $H_0(P(w); R) \cong R$이고
   $$
   \begin{aligned}
   &H_1(P(w); R) \\
   &\cong R^k / R(n_1, \dots, n_k), \\
   &H_2(P(w); R) \\
   &\cong \{r \in R : \text{모든 } i \text{에서 } rn_i = 0\}
   \end{aligned}
   $$
   이며, 나머지 차수에서는 영가군이다.
4. (낱말의 예) 다음 가운데 (i), (ii), (iii)에서는 꼭짓점이 하나이다.
   - (i) $g \ge 1$이고 $w$가 $1 \le j \le g$에 걸쳐 $a_jb_ja_j^{-1}b_j^{-1}$을 차례로 이은, 글자 $2g$개의 낱말이면 $H_1(P(w); R) \cong R^{2g}$이고 $H_2(P(w); R) \cong R$이다.
   - (ii) $k \ge 1$이고 $w = a_1a_1a_2a_2 \cdots a_ka_k$이면 $H_1(P(w); R) \cong R^{k-1} \oplus R/2R$이고 $H_2(P(w); R) \cong \{r \in R : 2r = 0\}$이다.
   - (iii) $m \ge 1$이고 $w$가 한 글자 $a$를 $m$번 이은 낱말이면 $H_1(P(w); R) \cong R/mR$이고 $H_2(P(w); R) \cong \{r \in R : mr = 0\}$이다. $P(w)$는 [[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 $\mathbf{M}_m$과 위상동형이다.
   - (iv) $w = aa^{-1}$이면 꼭짓점이 둘이고, $H_p(P(w); R)$는 $p = 0, 2$에서 $R$와 동형이고 다른 $p$에서 영가군이다.
5. (정해 준 호몰로지) $N \ge 1$이고 $G_1, \dots, G_N$이 [[finitely-generated-abelian-group|유한생성 아벨군]]이면, 경로연결인 유한 CW 복합체 $X$로서 $1 \le p \le N$에서 $H_p(X; \mathbb{Z}) \cong G_p$이고 $p > N$에서 $H_p(X; \mathbb{Z})$가 영가군인 것이 있다.
:::

:::english
Let $R$ be a commutative ring with identity and $\gamma(t) = (\cos 2\pi t, \sin 2\pi t)$.

**Words and edges.** Let $l, k \ge 1$. A **word** of length $l$ in $k$ letters is a sequence $w = ((i_1, \varepsilon_1), \dots, (i_l, \varepsilon_l))$ with $1 \le i_r \le k$ and $\varepsilon_r \in \{1, -1\}$ in which each of $1, \dots, k$ occurs as some $i_r$. Naming the letters $a_1, \dots, a_k$, we write $w$ as $a_{i_1}^{\varepsilon_1} \cdots a_{i_l}^{\varepsilon_l}$. The $r$-th **edge** is the arc $p_r(s) = \gamma((r - 1 + s)/l)$, $s \in [0, 1]$.

**Polygons with identified edges.** Let $\sim$ be the smallest equivalence relation on $\mathbb{B}^2$ such that, whenever $i_r = i_{r'}$ and $s \in [0, 1]$, $p_r(s) \sim p_{r'}(s)$ if $\varepsilon_r = \varepsilon_{r'}$ and $p_r(s) \sim p_{r'}(1 - s)$ if $\varepsilon_r \ne \varepsilon_{r'}$. Put $P(w) = \mathbb{B}^2/{\sim}$. The classes of $p_1(0), \dots, p_l(0)$ are the **vertices** of $P(w)$, and $n_i = \sum_{i_r = i} \varepsilon_r$ is the **exponent sum** of $a_i$.

The following hold.

1. (Cells) $P(w)$ is a compact Hausdorff space. It has a cell structure whose cells are the vertices, $1$-cells $\mathsf{a}_1, \dots, \mathsf{a}_k$ and one $2$-cell $\mathsf{e}$ whose characteristic map is the canonical quotient map $\mathbb{B}^2 \to P(w)$. The characteristic map of $\mathsf{a}_i$ takes $\varepsilon_r(2s - 1)$ to the class of $p_r(s)$ for every $r$ with $i_r = i$.
2. (Boundary maps) $d_1[\mathsf{a}_i]$ is the class of the value of the characteristic map at $1$ minus that of its value at $-1$, and $d_2[\mathsf{e}] = n_1[\mathsf{a}_1] + \cdots + n_k[\mathsf{a}_k]$.
3. (One vertex) If $P(w)$ has exactly one vertex, then $H_0(P(w); R) \cong R$, $H_1(P(w); R) \cong R^k/R(n_1, \dots, n_k)$, $H_2(P(w); R) \cong \{r \in R : rn_1 = \cdots = rn_k = 0\}$, and the homology is zero in all other degrees.
4. (Examples of words) In (i), (ii) and (iii) there is exactly one vertex.
   - (i) If $g \ge 1$ and $w$ is the word in $2g$ letters obtained by joining $a_jb_ja_j^{-1}b_j^{-1}$ for $1 \le j \le g$ in order, then $H_1(P(w); R) \cong R^{2g}$ and $H_2(P(w); R) \cong R$.
   - (ii) If $k \ge 1$ and $w = a_1a_1a_2a_2 \cdots a_ka_k$, then $H_1(P(w); R) \cong R^{k-1} \oplus R/2R$ and $H_2(P(w); R) \cong \{r \in R : 2r = 0\}$.
   - (iii) If $m \ge 1$ and $w$ is one letter $a$ repeated $m$ times, then $H_1(P(w); R) \cong R/mR$ and $H_2(P(w); R) \cong \{r \in R : mr = 0\}$. The space $P(w)$ is homeomorphic to the space $\mathbf{M}_m$ obtained by attaching a disk to the circle with $m$ turns.
   - (iv) If $w = aa^{-1}$, there are two vertices, and $H_p(P(w); R)$ is isomorphic to $R$ for $p = 0, 2$ and zero for all other $p$.
5. (Prescribed homology) If $N \ge 1$ and $G_1, \dots, G_N$ are finitely generated abelian groups, there is a path-connected finite CW complex $X$ with $H_p(X; \mathbb{Z}) \cong G_p$ for $1 \le p \le N$ and $H_p(X; \mathbb{Z})$ zero for $p > N$.
:::

## 직관

원판의 둘레를 $l$개의 변으로 나누고 변마다 글자와 방향을 적습니다. 글자가 같은 변을 방향을 맞추어 붙이면 $P(w)$가 됩니다. 변들은 글자마다 하나의 $1$-세포가 되고, 원판의 안쪽은 $2$-세포 하나가 됩니다. 둘레를 한 바퀴 돌면 낱말을 처음부터 끝까지 읽는 것이므로, $2$-세포의 경계는 글자를 부호와 함께 센 것입니다.

$aba^{-1}b^{-1}$에서는 모든 글자가 한 번씩 반대로 나와 경계가 $0$입니다. 그래서 $2$차 호몰로지가 남습니다. $a_1a_1 \cdots a_ka_k$에서는 글자마다 $2$가 나오므로 정수 계수에서는 $2$차 호몰로지가 없고 $1$차에 $\mathbb{Z}_2$가 생깁니다. 계수를 $\mathbb{Z}_2$로 바꾸면 이 차이가 사라집니다.

(5)는 같은 생각을 높은 차원에 쓴 것입니다. 구면 $\mathbb{S}^p$에 $(p + 1)$-세포를 사상도가 $d$인 함수로 붙이면 $p$차 호몰로지가 $\mathbb{Z}_d$가 됩니다. 한 점에서 만나는 구면을 필요한 만큼 늘어놓고 위수를 정할 것에만 이렇게 세포를 붙입니다. 그래서 유한 CW 복합체의 양의 차수의 정수 호몰로지에는, 유한생성이고 어느 차수부터는 모두 $0$이라는 것 말고 다른 제약이 없습니다.

이런 $P(w)$가 곡면인지, 어떤 낱말들이 위상동형인 공간을 주는지는 이 항목에서 다루지 않습니다.

## 증명

:::idea
몫공간을 직접 다루지 않고 세포를 차례로 붙여 공간을 만든 뒤, 원판에서 오는 함수의 섬유가 $\sim$의 동치류임을 확인한다.
:::

:::hint
꼭짓점의 집합을 먼저 정하고 글자마다 $1$-세포를 붙인 다음, 낱말대로 둘레를 읽는 함수로 $2$-세포를 붙이십시오.
:::

:::hint
(5)에서는 모든 $p$-세포를 한 점에 붙여 구면으로 만들고, 그 구면으로 가는 사상도 $d$인 함수로 $(p + 1)$-세포를 붙이십시오.
:::

:::proof
**(1).** $V = \{p_1(0), \dots, p_l(0)\}$이라 하자. $\varepsilon_r = 1$이면 $t_r = p_r(0)$, $h_r = p_r(1)$로, $\varepsilon_r = -1$이면 $t_r = p_r(1)$, $h_r = p_r(0)$으로 둔다. $i_r = i_{r'}$인 모든 $r$, $r'$에서 $t_r \approx t_{r'}$이고 $h_r \approx h_{r'}$인 $V$ 위의 가장 작은 동치관계를 $\approx$라 하고, $X_0 = V/{\approx}$를 이산공간으로 본다. 이것은 $0$-세포만으로 된 유한 CW 복합체이다.

$1 \le i \le k$인 $i$마다 $1$-세포 $\mathsf{a}_i$를, $i_r = i$인 $r$에서 $-1$을 $t_r$의 류로, $1$을 $h_r$의 류로 보내는 함수로 차례로 붙인다. 이 값은 $r$을 고르는 것에 달려 있지 않다. 유한 CW 복합체의 (4)에 의해 유한 CW 복합체 $X_1$을 얻고, $\mathsf{a}_i$의 특성 사상을 $\Phi_i$라 하자. 이제
$$
\begin{aligned}
&\varphi : \mathbb{S}^1 \to X_1, \\
&\varphi(p_r(s)) = \Phi_{i_r}(\varepsilon_r(2s - 1))
\end{aligned}
$$
로 둔다. $p_r(0)$에서 이 값은 $\varepsilon_r$이 무엇이든 $p_r(0)$의 류이고, $p_r(1)$에서도 $p_r(1)$의 류이다. 따라서 이웃한 두 변이 만나는 점에서 값이 같고(변이 하나이면 그 두 끝에서 값이 같다) $\varphi$는 잘 정의되며, 닫힌집합 유한 개에서 연속이므로 연속이다([[pasting-lemma|붙임 보조정리]]). $2$-세포를 $\varphi$로 붙인 것을 $X$, 그 특성 사상을 $\Phi$라 하자.

$\Phi$의 상은 $\mathsf{e}$, 모든 꼭짓점의 류, 모든 $\mathsf{a}_i$를 품으므로(글자가 모두 나타난다) $\Phi$는 전사이다. $x \sim x'$이면 $\Phi(x) = \Phi(x')$이다. $\sim$을 생성하는 두 점의 쌍에서 $\varphi$의 값이 같기 때문이다. 거꾸로 $\Phi(x) = \Phi(x')$이고 $x \ne x'$이라 하자. 두 점은 $\mathbb{S}^1$에 있다. 값이 $\mathsf{a}_i$에 들면 $i_r = i_{r'} = i$, $0 < s, s' < 1$로 $x = p_r(s)$, $x' = p_{r'}(s')$이고 $\varepsilon_r(2s - 1) = \varepsilon_{r'}(2s' - 1)$이므로 $s' = s$이거나 $s' = 1 - s$이고 어느 쪽이든 $x \sim x'$이다. 값이 $X_0$에 들면 $x, x' \in V$이고 $x \approx x'$이다. $i_r = i_{r'}$이면 $s = 0$이나 $1$로 두어 $t_r \sim t_{r'}$, $h_r \sim h_{r'}$이므로 $x \sim x'$이다.

$\mathbb{B}^2$은 콤팩트하고 $X$는 하우스도르프 공간이므로 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 $\Phi$는 위상동형사상 $P(w) \to X$를 준다. 이것으로 $X$의 세포 구조를 옮긴다.

**(2).** 첫째는 [[cellular-boundary-formula|세포 경계 공식]]의 (3)이다. 같은 항목의 (5)를 $s_* = 0$, $s_r = r/l$로 쓰면 $r$번째 구간에서 $\theta$는 $\varepsilon_r(2s - 1)$이고 $D_r = \varepsilon_r[\mathsf{a}_{i_r}]$이므로 합이 $\sum_i n_i[\mathsf{a}_i]$이다.

**(3).** $0$-세포가 하나이므로 $d_1 = 0$이고, 세포 사슬 복합체는 $r$을 $r(n_1, \dots, n_k)$로 보내는 $R \to R^k$와 영 준동형 $R^k \to R$이다.

**(4).** $v_r = p_r(0)$($1 \le r \le l$), $v_{l+1} = v_1$로 쓴다.

(i) $b_j$도 글자이다. $j$번째 네 변의 꼭짓점을 차례로 $u_0, \dots, u_4$라 하면 $a_j$의 두 변에서 $u_0 \approx u_3$, $u_1 \approx u_2$이고 $b_j$의 두 변에서 $u_1 \approx u_4$, $u_2 \approx u_3$이다. 따라서 다섯이 한 류에 들고, 다음 네 변의 첫 꼭짓점이 $u_4$이므로 꼭짓점은 하나이다. 지수합은 모두 $0$이다.

(ii) $a_j$의 두 변의 꼭짓점을 차례로 $u_0, u_1, u_2$라 하면 $u_0 \approx u_1$, $u_1 \approx u_2$이므로 꼭짓점은 하나이다. 지수합은 모두 $2$이다. $f = e_1 + \cdots + e_k$라 하면 $e_1, \dots, e_{k-1}, f$도 $R^k$의 기저이므로 $R^k/R(2f) \cong R^{k-1} \oplus R/2R$이다.

(iii) $v_r \approx v_{r'}$이므로 꼭짓점은 하나이고 지수합은 $m$이다. $\mathbb{B}^2$을 복소평면의 닫힌 원판 $D$로 보면 그 항목의 함수 $\mu_m : D \to \mathbf{M}_m$은 연속인 전사이고, $x \ne x'$에서 값이 같은 것은 정확히 $x, x' \in \mathbb{S}^1$이고 $x^m = x'^m$일 때이다(그 항목의 (1)의 (i)). $p_r(s)$의 $m$제곱은 $\gamma(s)$이므로 이것은 $x = p_r(s)$, $x' = p_{r'}(s)$인 $r$, $r'$, $s$가 있다는 것과 같고, 곧 $x \sim x'$이다. $\mathbf{M}_m$은 하우스도르프 공간이므로 몫사상과 몫공간의 (5)에 의해 $P(w) \simeq \mathbf{M}_m$이다.

(iv) $t_1 = v_1$, $h_1 = v_2$이고 $t_2 = p_2(1) = v_1$, $h_2 = v_2$이므로 $\approx$는 $V$의 두 점을 잇지 않는다. $d_1[\mathsf{a}_1] = [v_2] - [v_1]$이고 $d_2 = 0$이다. $d_1$은 단사이고 $C^{\mathrm{cell}}_0/\operatorname{Ran} d_1 \cong R$이다.

**(5).** $1 \le p \le N$마다 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)으로 $G_p \cong \mathbb{Z}_{d_{p,1}} \oplus \cdots \oplus \mathbb{Z}_{d_{p,s_p}} \oplus \mathbb{Z}^{r_p}$라 하자. $d_{p,i} \ge 2$이다. 한 점 $*$에서 시작해 $p = 1, \dots, N$과 $1 \le i \le s_p + r_p$마다 $p$-세포 $\mathsf{a}_{p,i}$를 값이 $*$인 상수함수로 붙이고, 특성 사상을 $\Phi_{p,i}$라 하자. $\bar\psi_p : \mathbb{B}^p \to \mathbb{S}^p$는 $\mathbb{S}^{p-1}$을 한 점으로 보내고 $\mathring{\mathbb{B}}^p$에서 그 점의 여집합으로의 전단사인 몫사상이므로,
$$
\chi_{p,i} \circ \bar\psi_p = \Phi_{p,i}
$$
인 연속함수 $\chi_{p,i} : \mathbb{S}^p \to \{*\} \cup \mathsf{a}_{p,i}$가 있다. 이제 $1 \le i \le s_p$마다 $(p + 1)$-세포 $\mathsf{b}_{p,i}$를 $\chi_{p,i} \circ f_{p,i}$로 붙인다. 여기서 $f_{p,i} : \mathbb{S}^p \to \mathbb{S}^p$는 사상도가 $d_{p,i}$인 연속함수이다([[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]의 (4)). 모든 붙임 사상의 값은 한 차원 낮은 뼈대에 들므로, 어느 단계에서나 유한 CW 복합체의 (4)를 쓸 수 있다. 얻은 것을 $X$라 하자.

*경로연결.* $\Phi_{p,i}(\mathbb{B}^p)$는 경로연결이고 $*$를 품는다. $\mathsf{b}_{p,i}$의 특성 사상의 상도 경로연결이고 $\{*\} \cup \mathsf{a}_{p,i}$의 점을 품는다.

*경계 사상.* $d[\mathsf{a}_{p,i}] = 0$이다. $p = 1$이면 두 끝이 모두 $*$이고, $p \ge 2$이면 붙임 사상의 값이 $X_{p-2}$에 들기 때문이다(세포 경계 공식의 (3), (4)). $d[\mathsf{b}_{p,i}]$의 계수는 $p$-세포마다 붙임 사상에 그 세포의 $\kappa$를 이은 것의 사상도이다. $\mathsf{a}_{p,i}$이면 $\kappa \circ \chi_{p,i} \circ \bar\psi_p = \kappa \circ \Phi_{p,i} = \bar\psi_p$이고 $\bar\psi_p$가 전사이므로 $\kappa \circ \chi_{p,i}$는 항등함수이며, 계수는 $f_{p,i}$의 사상도 $d_{p,i}$이다. 다른 $p$-세포는 $\{*\} \cup \mathsf{a}_{p,i}$와 만나지 않으므로 계수가 $0$이다(세포 경계 공식의 (4)). 따라서 $d[\mathsf{b}_{p,i}] = d_{p,i}[\mathsf{a}_{p,i}]$이다.

*호몰로지.* $1 \le p \le N$이라 하자. $C^{\mathrm{cell}}_p$의 기저는 $[\mathsf{a}_{p,i}]$들과 ($p \ge 2$이면) $[\mathsf{b}_{p-1,i}]$들이다. $d_{p-1,i} \ne 0$이므로 $\operatorname{Ker} d_p$는 $[\mathsf{a}_{p,i}]$들이 생성하고, $\operatorname{Ran} d_{p+1}$은 $1 \le i \le s_p$인 $d_{p,i}[\mathsf{a}_{p,i}]$들이 생성한다. 그러므로 $H_p(X; \mathbb{Z}) \cong G_p$이다. $C^{\mathrm{cell}}_{N+1}$의 기저는 $[\mathsf{b}_{N,i}]$들이고 $d_{N+1}$은 단사이므로 $H_{N+1}$은 영가군이며, $p > N + 1$이면 $p$-세포가 없다.
:::

## 예시와 반례

:::example[정사각형 둘]
$aba^{-1}b^{-1}$은 마주 보는 두 변을 같은 방향으로 붙인 정사각형이고, (4)의 (i)에서 $H_1 \cong \mathbb{Z}^2$, $H_2 \cong \mathbb{Z}$입니다. $abab^{-1}$은 한 쌍을 뒤집어 붙인 것입니다. 꼭짓점을 차례로 $u_0, \dots, u_3$이라 하면 $a$의 두 변에서 $u_0 \approx u_2$, $u_1 \approx u_3$이고 $b$의 두 변에서 $u_1 \approx u_0$, $u_2 \approx u_3$이므로 꼭짓점은 하나입니다. 지수합은 $a$가 $2$, $b$가 $0$이므로 (3)에 의해 정수 계수에서 $H_1 \cong \mathbb{Z} \oplus \mathbb{Z}_2$이고 $H_2$는 영가군입니다.
:::

:::example[무어 공간]
$n \ge 1$, $m \ge 2$일 때 (5)에서 $N = n$, $G_n = \mathbb{Z}_m$으로 두고 나머지를 영군으로 두면 세포가 $*$, $n$-세포, $(n + 1)$-세포 셋인 공간을 얻습니다. 곧 $\mathbb{S}^n$에 $(n + 1)$-세포를 사상도 $m$인 함수로 붙인 것이고, 정수 계수에서 $H_n \cong \mathbb{Z}_m$이며 다른 양의 차수는 영가군입니다. 이런 공간을 무어 공간(Moore space)이라 부릅니다.
:::

:::counterexample[지수합만으로는 정해지지 않는다]
$aba^{-1}b^{-1}$과 $aa^{-1}bb^{-1}$은 둘 다 글자 둘의 지수합이 $0$입니다. 그러나 뒤의 낱말에서는 꼭짓점을 차례로 $u_0, \dots, u_3$이라 할 때 $a$의 두 변이 $u_0 \approx u_2$만을 주고 $b$의 두 변도 $u_2 \approx u_0$만을 주므로 꼭짓점이 셋입니다. $d_1[\mathsf{a}]$와 $d_1[\mathsf{b}]$는 $u_1$과 $u_3$의 계수로 일차독립이므로 $H_1$은 영가군입니다. 앞의 낱말에서는 $H_1 \cong \mathbb{Z}^2$입니다. (3)에는 꼭짓점이 하나라는 가정이 필요합니다.
:::

## 확인 질문

:::check[길이가 1인 낱말]
$w = a$이면 $P(w)$의 호몰로지는 무엇입니까?

---

(4)의 (iii)에서 $m = 1$인 경우이므로 $H_1 \cong R/R$과 $H_2 \cong \{r : r = 0\}$은 영가군이고 $H_0 \cong R$입니다. 이 낱말의 $\sim$은 변의 두 끝, 곧 같은 점만을 잇고 있어 $P(w)$는 원판 그대로입니다.
:::

:::check[2차 호몰로지의 꼬임]
$H_1(X; \mathbb{Z})$가 영가군이고 $H_2(X; \mathbb{Z}) \cong \mathbb{Z} \oplus \mathbb{Z}_3$인 유한 CW 복합체를 세포 네 개로 만드십시오.

---

점 하나에 $2$-세포 둘을 상수함수로 붙이고, 그 하나가 만드는 구면에 $3$-세포를 사상도 $3$인 함수로 붙입니다. $d_3[\mathsf{b}] = 3[\mathsf{a}_1]$이므로 $H_2 \cong \mathbb{Z}_3 \oplus \mathbb{Z}$이고 $H_3$은 영가군입니다.
:::

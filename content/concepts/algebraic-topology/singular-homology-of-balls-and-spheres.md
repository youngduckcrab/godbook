---
title: 공과 구면의 특이 호몰로지
title_en: Singular Homology of Balls and Spheres
aliases: [구면의 특이 호몰로지, 공과 구면의 쌍의 호몰로지, 표준 단체의 기본류, singular homology of spheres, homology of the pair of a ball and its boundary sphere]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 모든 계수환에서 n차원 구면의 축약 호몰로지는 n차에만 계수환 하나가 있고, 공과 경계 구면의 쌍의 호몰로지도 그렇다. 표준 단체의 항등함수가 단체와 그 경계의 쌍의 호몰로지를 생성한다는 것과, 쌍의 자기 사상이 공과 경계 구면에 같은 스칼라로 작용한다는 것을 증명한다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, relative-singular-homology, unit-sphere-in-rn, homeomorphism, max-metric-and-product-topology, continuity-of-maps-into-rn, metric-space-is-hausdorff, sphere-is-simply-connected, homotopy-invariance-of-singular-homology, singular-mayer-vietoris-sequence, realization-of-a-simplex-is-contractible, cone-operator-on-convex-sets, excision-theorem, pasting-lemma, retraction]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "8 Relative homology, Example 8.8, p. 23; 10 Excision and applications, Proposition 10.4, Theorem 10.7, pp. 28–29"
    checked: original
    note: "출처의 Proposition 10.4 가 (1), (2), (4)를 정수 계수로 함께 진술한다. 증명은 구면을 공의 경계를 뭉갠 몫공간으로 보는 귀납이고, 생성원에 대한 부분은 증명에 적혀 있지 않다. 이 항목은 몫공간 대신 두 점을 하나씩 뺀 구면의 마이어–비토리스 완전열을 쓰고, 생성원은 단체의 한 면만 남기는 절제로 (4)에서 증명한다. 예시 '공에서 경계 구면으로 가는 수축사상은 없다'는 Theorem 10.7 의 증명의 마지막 단계와 같은 비교이다. 예시 '구면의 축약하지 않은 호몰로지'는 Proposition 10.4 의 첫 식에 있다."
  - ref: chen-napkin
    loc: "The long exact sequence 장, The Mayer-Vietoris sequence 절, Theorem [The homology groups of S^m], tex/homology/long-exact.tex:272–363; Excision and relative homology 장, Some applications 절, tex/homology/excision.tex:418–462; Singular homology 장, A few harder problems to think about 절, tex/homology/singular.tex:850–862"
    checked: original
    note: "출처도 구면을 두 열린집합으로 덮어 구한다. 원의 경우만 적고 나머지는 독자에게 맡긴다. 418–462 행은 원판과 그 경계의 긴 완전열에서 구하는 다른 방법이다. 예시 '공에서 경계 구면으로 가는 수축사상은 없다'는 singular.tex:850–862 의 문제와 그 풀이이다."
  - ref: isabelle-hol-homology
    loc: "Brouwer_Degree.thy:757–1262"
    checked: original
    note: "출처는 반구와 적도의 상대 호몰로지로 구면의 축약 호몰로지를 구한다. 정수 계수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$와 $n \ge 0$은 정수이다. $\Delta^n$, $\iota_n$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $\tilde{H}_p(X; R)$는 [[singular-homology|특이 호몰로지]]의 것, 쌍과 $H_p(X, A; R)$, 상대 순환의 류 $[c]$, 연결 준동형 $\delta_p$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]이다.

**공과 단체의 경계.** $n \ge 1$이면 $\mathbb{B}^n = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$로 두고, $\mathbb{B}^0$은 한 점 공간, $\mathbb{S}^{-1} = \emptyset$으로 둔다. $n \ge 1$이면 $\mathbb{S}^{n-1} \subseteq \mathbb{B}^n$이다.
$$
\begin{aligned}
\partial\Delta^n = \{t \in \Delta^n :\ &\text{어떤 } i \text{에서} \\
&t_i = 0\}
\end{aligned}
$$
을 $\Delta^n$의 **경계**라 한다. $\partial\Delta^0 = \emptyset$이다. $\iota_n$의 면은 모두 $\partial\Delta^n$의 단체이므로 $\iota_n$은 $(\Delta^n, \partial\Delta^n)$의 상대 순환이다.

다음이 성립한다. 아래에서 $M \cong R$은 $R$-가군의 동형이다.

1. (구면) $p = n$이면 $\tilde{H}_p(\mathbb{S}^n; R) \cong R$이고, $p \ne n$이면 $\tilde{H}_p(\mathbb{S}^n; R)$는 영가군이다.
2. (공과 경계 구면) $p = n$이면 $H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \cong R$이고, $p \ne n$이면 영가군이다. $n \ge 1$이면 모든 $p$에서 $\delta_p : H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \to \tilde{H}_{p-1}(\mathbb{S}^{n-1}; R)$는 동형사상이다.
3. (원점을 뺀 공간) $n \ge 1$이면 포함함수는 모든 $p$에서 동형사상
   $$
   \begin{aligned}
   &H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \\
   &\to H_p(\mathbb{R}^n, \mathbb{R}^n - \{0\}; R)
   \end{aligned}
   $$
   를 유도한다.
4. (표준 생성원) $r$을 $r[\iota_n]$으로 보내는 함수 $R \to H_n(\Delta^n, \partial\Delta^n; R)$는 동형사상이고, $p \ne n$이면 $H_p(\Delta^n, \partial\Delta^n; R)$는 영가군이다. 따라서 다음이 성립한다.
   - (i) $h : \Delta^n \to E$가 [[homeomorphism|위상동형사상]]이고 $S = h(\partial\Delta^n)$이면 $r$을 $r[h]$로 보내는 함수 $R \to H_n(E, S; R)$는 동형사상이다.
   - (ii) $n \ge 1$이면 $r$을 $r[\partial\iota_n]$으로 보내는 함수 $R \to \tilde{H}_{n-1}(\partial\Delta^n; R)$는 동형사상이다.
   - (iii) $\lambda(t) = t_1 - t_0$인 $1$-단체 $\lambda : \Delta^1 \to \mathbb{B}^1$의 류는 $H_1(\mathbb{B}^1, \mathbb{S}^0; R)$를 생성하고 $\delta_1[\lambda] = [1] - [-1]$이다. 여기서 $1$과 $-1$은 $\mathbb{S}^0$의 점이다.
5. (쌍의 자기 사상) $n \ge 1$이고 $f : \mathbb{B}^n \to \mathbb{B}^n$이 $f(\mathbb{S}^{n-1}) \subseteq \mathbb{S}^{n-1}$인 연속함수이며 $f_0 : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$이 그 제한이라 하자. 모든 $\xi \in H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$에서 $f_*\xi = r\xi$인 $r \in R$가 정확히 하나 있고, 모든 $\eta \in \tilde{H}_{n-1}(\mathbb{S}^{n-1}; R)$에서 $(f_0)_*\eta = r\eta$이다.
:::

:::english
Let $R$ be a commutative ring with identity, and let $p$ and $n \ge 0$ be integers.

**Balls and the boundary of a simplex.** For $n \ge 1$ put $\mathbb{B}^n = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$; let $\mathbb{B}^0$ be a one-point space and $\mathbb{S}^{-1} = \emptyset$. For $n \ge 1$ we have $\mathbb{S}^{n-1} \subseteq \mathbb{B}^n$. The **boundary** of $\Delta^n$ is $\partial\Delta^n = \{t \in \Delta^n : t_i = 0 \text{ for some } i\}$; $\partial\Delta^0 = \emptyset$. All faces of $\iota_n$ are simplices of $\partial\Delta^n$, so $\iota_n$ is a relative cycle of $(\Delta^n, \partial\Delta^n)$.

The following hold, where $M \cong R$ means isomorphism of $R$-modules.

1. (Spheres) $\tilde{H}_p(\mathbb{S}^n; R) \cong R$ if $p = n$, and $\tilde{H}_p(\mathbb{S}^n; R)$ is zero if $p \ne n$.
2. (A ball and its boundary sphere) $H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \cong R$ if $p = n$, and it is zero if $p \ne n$. If $n \ge 1$, $\delta_p : H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \to \tilde{H}_{p-1}(\mathbb{S}^{n-1}; R)$ is an isomorphism for all $p$.
3. (Removing the origin) If $n \ge 1$, the inclusion induces isomorphisms $H_p(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \to H_p(\mathbb{R}^n, \mathbb{R}^n - \{0\}; R)$ for all $p$.
4. (Standard generators) The map $R \to H_n(\Delta^n, \partial\Delta^n; R)$ sending $r$ to $r[\iota_n]$ is an isomorphism, and $H_p(\Delta^n, \partial\Delta^n; R)$ is zero for $p \ne n$. Hence the following hold.
   - (i) If $h : \Delta^n \to E$ is a homeomorphism and $S = h(\partial\Delta^n)$, the map $R \to H_n(E, S; R)$ sending $r$ to $r[h]$ is an isomorphism.
   - (ii) If $n \ge 1$, the map $R \to \tilde{H}_{n-1}(\partial\Delta^n; R)$ sending $r$ to $r[\partial\iota_n]$ is an isomorphism.
   - (iii) The class of the $1$-simplex $\lambda : \Delta^1 \to \mathbb{B}^1$, $\lambda(t) = t_1 - t_0$, generates $H_1(\mathbb{B}^1, \mathbb{S}^0; R)$, and $\delta_1[\lambda] = [1] - [-1]$, where $1$ and $-1$ are the points of $\mathbb{S}^0$.
5. (Self-maps of the pair) Let $n \ge 1$, let $f : \mathbb{B}^n \to \mathbb{B}^n$ be continuous with $f(\mathbb{S}^{n-1}) \subseteq \mathbb{S}^{n-1}$, and let $f_0 : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$ be its restriction. There is exactly one $r \in R$ with $f_*\xi = r\xi$ for all $\xi \in H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$, and $(f_0)_*\eta = r\eta$ for all $\eta \in \tilde{H}_{n-1}(\mathbb{S}^{n-1}; R)$.
:::

## 직관

구면에서 남극을 빼면 북극으로, 북극을 빼면 남극으로 줄어듭니다. 두 조각은 호몰로지로는 점과 같고, 겹치는 부분은 적도로 줄어듭니다. 그래서 $n$차원 구면의 호몰로지는 한 차원 낮은 적도 구면의 호몰로지를 한 차수 올린 것입니다. 이 사다리를 내려가면 두 점 $\mathbb{S}^0$에 닿고, 두 점의 차이가 만드는 $R$ 하나가 $n$차까지 올라옵니다.

공은 점으로 줄어들지만 경계 구면을 지운 쌍은 그렇지 않습니다. 속이 찬 공 전체가 상대 순환이고, 그 둘레가 구면의 순환입니다.

(4)는 그 $R$의 생성원을 눈에 보이는 단체로 줍니다. 단체 하나의 류가 생성원이라는 것은 당연해 보이지만 증명이 필요합니다. 둘레 $\partial\Delta^n$에서 $0$번째 면만 남기고 나머지를 모두 지우면 한 차원 낮은 단체의 쌍이 되고, 그때 $\iota_n$은 $\iota_{n-1}$로 갑니다. 세포를 붙인 공간의 호몰로지를 계산할 때 생성원마다 부호를 맞추는 일이 여기에 기댑니다.

단체 복합체에서는 [[homology-of-spheres|구면을 단체로 나누어]] 구했습니다. 여기서는 나누지 않고, 계수환도 아무것이나 됩니다.

## 증명

:::idea
(1)은 마이어–비토리스 완전열을 쓰는 $n$에 대한 귀납이다. (4)는 $\iota_n$의 둘레를 $0$번째 면과 나머지로 나누고, 나머지가 꼭짓점 $v_0$으로 줄어든다는 것을 쓴다.
:::

:::hint
$U \cap V$의 점 $x$에서 마지막 좌표를 서서히 $0$으로 만들고 $\rho$로 구면에 되돌려 놓아 보십시오.
:::

:::hint
(4)의 귀납에서 $\partial\Delta^n$의 면 하나의 무게중심 $c$를 뺀 공간을 생각하십시오. 그 공간은 그 면의 안쪽을 잃고 나머지 면들로 줄어듭니다.
:::

:::proof
계수 $R$를 적지 않는다. $\mathbb{R}^k$의 부분집합 $Q$와 $[0, 1]$의 곱위상은 최대 거리의 위상이므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)) $Q \times [0, 1]$에서 $\mathbb{R}^k$로 가는 함수의 연속은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]으로 판정한다.

**(1).** $n$에 대한 귀납이다. $n = 0$이면 $\mathbb{S}^0$은 이산위상을 준 두 점 공간이므로(단위구면의 (1)) 특이 호몰로지의 (3)과 (5)에 의해 $H_0(\mathbb{S}^0) \cong R \oplus R$이고 다른 차수는 영가군이다. 이 동형에서 첨가 사상 $\varepsilon$은 두 성분의 합이므로 $\tilde{H}_0(\mathbb{S}^0) \cong \{(r, -r) : r \in R\} \cong R$이다.

$n \ge 1$이라 하고 $N = e_{n+1}$, $U = \mathbb{S}^n - \{-N\}$, $V = \mathbb{S}^n - \{N\}$으로 두자. 한 점 집합은 닫혀 있으므로([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)) 둘은 열린집합이고 $U \cup V = \mathbb{S}^n$이다. [[sphere-is-simply-connected|구면의 단일연결]]의 (2)에 의해 $U$와 $V$는 한 점으로 변형 수축되므로, [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)에 의해 축약 호몰로지가 모두 영가군이다.

$E = \{x \in \mathbb{S}^n : x_{n+1} = 0\}$이라 하자. $x \in U \cap V$, $t \in [0, 1]$에서
$$
H(x, t) = \rho(x - t x_{n+1}N)
$$
로 둔다. $\rho$는 단위구면의 노름으로 나누기이다. $x$의 처음 $n$개의 좌표가 모두 $0$이면 $|x_{n+1}| = 1$이어서 $x = N$이거나 $x = -N$이므로, 그 가운데 $0$이 아닌 것이 있다. $x - tx_{n+1}N$의 처음 $n$개의 좌표는 $x$의 것과 같으므로 이 벡터는 $0$이 아니고 $H(x, t)$는 $N$도 $-N$도 아니다. $H$는 연속이고(단위구면의 (2)), $H(x, 0) = x$, $H(x, 1) \in E$이며, $x \in E$이면 $H(x, t) = x$이다. 따라서 $U \cap V$는 $E$로 변형 수축된다. $x$를 $(x_1, \dots, x_n)$으로 보내는 함수는 $E$에서 $\mathbb{S}^{n-1}$로의 위상동형사상이다. 그 역은 마지막 좌표에 $0$을 붙이는 함수이다. $\mathbb{S}^{n-1} \ne \emptyset$이므로 $U \cap V \ne \emptyset$이고, [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (2)에 의해
$$
\begin{aligned}
\tilde{H}_p(\mathbb{S}^n) &\cong \tilde{H}_{p-1}(U \cap V) \\
&\cong \tilde{H}_{p-1}(E) \cong \tilde{H}_{p-1}(\mathbb{S}^{n-1})
\end{aligned}
$$
이다. 둘째 동형은 호모토피 불변성의 (3), 셋째는 특이 호몰로지의 (2)이다. 귀납 가정에 의해 이것은 $p - 1 = n - 1$일 때 $R$와 동형이고 아니면 영가군이다.

**(2).** $n = 0$이면 상대 특이 호몰로지의 (1)의 (ii)와 특이 호몰로지의 (3)이다. $n \ge 1$이면 $\mathbb{B}^n$은 축약가능하므로(단위구면의 (6)) 축약 호몰로지가 모두 영가군이고, $\mathbb{S}^{n-1} \ne \emptyset$이므로 상대 특이 호몰로지의 (5)의 (ii)에 의해 $\delta_p$는 동형사상이다. (1)과 합친다.

**(3).** $j : (\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{0\})$을 포함함수, $j_0 : \mathbb{S}^{n-1} \to \mathbb{R}^n - \{0\}$을 그 제한이라 하자. $\mathbb{R}^n$도 축약가능하므로([[realization-of-a-simplex-is-contractible|볼록집합의 축약가능성]]의 (2)) 두 쌍에서 $\delta_p$가 축약 호몰로지로 가는 동형사상이다. 단위구면의 (2)와 호모토피 불변성의 (3)의 (ii)에 의해 $(j_0)_*$는 $H_q$의 동형사상이고, 이것은 계수의 합을 지키므로 $\tilde{H}_q$에서도 동형사상이다. $\delta_p \circ j_* = (j_0)_* \circ \delta_p$이므로(상대 특이 호몰로지의 (3)의 (ii)) $j_*$는 동형사상이다.

**(4).** 먼저 $\Delta^m$($m \ge 0$)에서 무게중심 $b_m = (\frac{1}{m+1}, \dots, \frac{1}{m+1})$을 뺀 공간을 본다. $t \in \Delta^m - \{b_m\}$에 대하여 $\mu(t) = \min_i t_i$라 하자. 좌표의 합이 $1$이고 모두 같지는 않으므로 $0 \le \mu(t) < \frac{1}{m+1}$이다.
$$
\begin{aligned}
&\theta(t) = \frac{(m+1)\mu(t)}{1 - (m+1)\mu(t)}, \\
&G(t, s) = t + s\,\theta(t)(t - b_m)
\end{aligned}
$$
로 두자. $G(t, 1)$의 $i$번째 좌표는 $\frac{t_i - \mu(t)}{1 - (m+1)\mu(t)}$이므로 $0$ 이상이고, 그 합은 $1$이며, $t_i = \mu(t)$인 $i$에서 $0$이다. 곧 $G(t, 1) \in \partial\Delta^m$이다. $\Delta^m$은 볼록하고 $G(t, s) = (1 - s)t + sG(t, 1)$이므로 $G(t, s) \in \Delta^m$이며, $G(t, s) - b_m = (1 + s\theta(t))(t - b_m) \ne 0$이다. $t \in \partial\Delta^m$이면 $\mu(t) = 0$이므로 $G(t, s) = t$이다. 모든 $i$에서 $|t_i - t'_i| \le \lVert t - t' \rVert$이므로 $|\mu(t) - \mu(t')| \le \lVert t - t' \rVert$이고 $\mu$는 연속이며, 따라서 $G$는 연속이다. 그러므로 $G$는 $\Delta^m - \{b_m\}$에서 $\partial\Delta^m$으로의 변형 수축이다($m = 0$이면 둘 다 공집합이다). 이것을 (가)라 하자.

이제 $n$에 대한 귀납으로 (4)의 첫 문장을 보인다. $n = 0$이면 $\Delta^0$은 한 점이고 $\iota_0$은 그 점이므로 특이 호몰로지의 (3)이다.

$n \ge 1$이라 하자. 다음 집합을 둔다.
$$
\begin{aligned}
L &= \{t \in \Delta^n : \text{어떤 } i \ge 1 \text{에서} \\
&\qquad t_i = 0\}, \\
F &= \delta^n_0(\Delta^{n-1}) \\
&= \{t \in \Delta^n : t_0 = 0\}
\end{aligned}
$$
둘은 $\Delta^n$의 닫힌집합이고 $\partial\Delta^n = L \cup F$, $L \cap F = \delta^n_0(\partial\Delta^{n-1})$이다. $n \ge 1$이므로 $v_0 \in L$이고, $t \in L$이면 $(1 - r)t + rv_0$도 같은 번호의 좌표가 $0$이므로 $L$은 $v_0$에 대하여 별 모양이다. [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 $L$과 $\Delta^n$의 축약 호몰로지는 모두 영가군이고, 상대 특이 호몰로지의 (5)의 (i)에 의해 모든 $H_q(\Delta^n, L)$도 영가군이다. 세 쌍 $L \subseteq \partial\Delta^n \subseteq \Delta^n$의 긴 완전열에서
$$
\delta_p : H_p(\Delta^n, \partial\Delta^n) \to H_{p-1}(\partial\Delta^n, L)
$$
은 동형사상이다. $i \ge 1$이면 $\delta^n_i$의 상은 $L$에 들므로, $\delta_n[\iota_n] = [\partial\iota_n] = [\delta^n_0]$이다.

$\delta^n_0$은 쌍의 사상 $g : (\Delta^{n-1}, \partial\Delta^{n-1}) \to (\partial\Delta^n, L)$을 주고 $g_*[\iota_{n-1}] = [\delta^n_0]$이다. $g_*$가 모든 차수에서 동형사상임을 보이면, 귀납 가정과 합쳐 (4)의 첫 문장이 $n$에서 성립한다.

$c = \delta^n_0(b_{n-1})$이라 하고 $O = \Delta^{n-1} - \partial\Delta^{n-1}$, $W = \partial\Delta^n - L$로 두자. 여섯 쌍을
$$
\begin{aligned}
P_1 &= (\Delta^{n-1}, \partial\Delta^{n-1}), \\
P_2 &= (\Delta^{n-1}, \Delta^{n-1} - \{b_{n-1}\}), \\
P_3 &= (O, O - \{b_{n-1}\}), \\
Q_1 &= (\partial\Delta^n, L), \\
Q_2 &= (\partial\Delta^n, \partial\Delta^n - \{c\}), \\
Q_3 &= (W, W - \{c\})
\end{aligned}
$$
로 쓴다. 다음 두 줄의 화살표는 포함함수가 유도하는 준동형이다. $\delta^n_0$은 윗줄의 각 자리에서 그 아래 자리로 가는 준동형을 유도하고, 맨 왼쪽의 것이 $g_*$이다. 이것을 세로라 부르면 네모꼴은 모두 맞바뀐다.
$$
\begin{gathered}
H_p(P_1) \to H_p(P_2) \leftarrow H_p(P_3), \\
H_p(Q_1) \to H_p(Q_2) \leftarrow H_p(Q_3)
\end{gathered}
$$

*오른쪽 세로.* $\delta^n_0$은 $\Delta^{n-1}$에서 $F$로의 위상동형사상이고(역은 $0$번째 좌표를 지우는 함수이다) $O$를 $F - L = W$로, $b_{n-1}$을 $c$로 보내므로 $P_3$과 $Q_3$ 사이의 위상동형을 준다. 따라서 이 준동형은 동형사상이다.

*오른쪽의 두 가로.* $O$는 $\Delta^{n-1}$의 열린집합이고 $W$는 $\partial\Delta^n$의 열린집합이며 한 점 집합은 닫혀 있으므로 [[excision-theorem|절제 정리]]의 (4)에 의해 동형사상이다.

*왼쪽의 두 가로.* (가)에 의해 $\Delta^{n-1} - \{b_{n-1}\}$은 $\partial\Delta^{n-1}$로 변형 수축되므로 절제 정리의 (3)에 의해 윗줄의 것은 동형사상이다. 아랫줄을 위해 $V' = \partial\Delta^n - \{c\}$에서 $L$로의 변형 수축을 만든다. $t \in L$이면 $G'(t, s) = t$, $t \in F - \{c\}$이면 $t = \delta^n_0(t')$으로 쓰고 $m = n - 1$인 (가)의 $G$로 $G'(t, s) = \delta^n_0(G(t', s))$로 둔다. $t \in L \cap F$이면 $t' \in \partial\Delta^{n-1}$이므로 두 값이 같다. $L \times [0, 1]$과 $(F - \{c\}) \times [0, 1]$은 $V' \times [0, 1]$의 닫힌집합이고 그 합집합이 전체이므로 [[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)에 의해 $G'$은 연속이다. $G'(t, 1) \in L$이고 $L$의 점은 움직이지 않으므로 $G'$은 변형 수축이다. 절제 정리의 (3)에 의해 아랫줄의 것도 동형사상이다.

그러므로 가운데 세로가, 이어서 $g_*$가 동형사상이다.

(i) $h$는 쌍 $(\Delta^n, \partial\Delta^n)$과 $(E, S)$ 사이의 위상동형이고 $h_*[\iota_n] = [h]$이므로 상대 특이 호몰로지의 (3)의 (i)에서 나온다. (ii) $\Delta^n$의 축약 호몰로지가 모두 영가군이고 $n \ge 1$이면 $\partial\Delta^n \ne \emptyset$이므로 상대 특이 호몰로지의 (5)의 (ii)에 의해 $\delta_n : H_n(\Delta^n, \partial\Delta^n) \to \tilde{H}_{n-1}(\partial\Delta^n)$이 동형사상이고 $\delta_n[\iota_n] = [\partial\iota_n]$이다. (iii) $t_0 = 1 - t_1$이므로 $\lambda(t) = 2t_1 - 1$이고 $\lambda$는 $\Delta^1$에서 $\mathbb{B}^1 = [-1, 1]$로의 위상동형사상이며 $\lambda(\partial\Delta^1) = \{-1, 1\} = \mathbb{S}^0$이다. (i)을 쓴다. $\partial\lambda = \lambda(v_1) - \lambda(v_0)$은 점 $1$에서 점 $-1$을 뺀 것이다.

**(5).** $\xi_0$을 동형 $R \cong H_n(\mathbb{B}^n, \mathbb{S}^{n-1})$에서 $1$에 대응하는 원소라 하면 모든 원소는 꼭 하나의 $s \in R$로 $s\xi_0$의 꼴이다. $f_*\xi_0 = r\xi_0$인 $r$이 꼭 하나 있고, $f_*(s\xi_0) = sr\xi_0 = r(s\xi_0)$이다. $\eta \in \tilde{H}_{n-1}(\mathbb{S}^{n-1})$이면 (2)에 의해 $\eta = \delta_n\xi$인 $\xi$가 있고, 상대 특이 호몰로지의 (3)의 (ii)에 의해 $(f_0)_*\eta = \delta_n f_*\xi = r\eta$이다.
:::

## 예시와 반례

:::example[공에서 경계 구면으로 가는 수축사상은 없다]
$n \ge 1$이고 $r : \mathbb{B}^n \to \mathbb{S}^{n-1}$이 [[retraction|수축사상]]이라 합시다. $i : \mathbb{S}^{n-1} \to \mathbb{B}^n$이 포함함수이면 $r \circ i$가 항등함수이므로 $r_* \circ i_*$는 $\tilde{H}_{n-1}(\mathbb{S}^{n-1}; \mathbb{Z}) \cong \mathbb{Z}$의 항등함수입니다. 그런데 $i_*$의 값은 영가군 $\tilde{H}_{n-1}(\mathbb{B}^n; \mathbb{Z})$에 들므로 이 합성은 영 준동형입니다. 모순이므로 그런 $r$은 없습니다.
:::

:::example[구면의 축약하지 않은 호몰로지]
$n \ge 1$이면 $H_0(\mathbb{S}^n; R) \cong R$, $H_n(\mathbb{S}^n; R) \cong R$이고 다른 차수는 영가군입니다. $n = 0$이면 $H_0(\mathbb{S}^0; R) \cong R \oplus R$로 두 $R$가 같은 차수에 모입니다. 축약 호몰로지로 적으면 $n = 0$도 예외가 아닙니다.
:::

:::counterexample[생성원이 아닌 상대 순환]
$\lambda$를 반으로 접은 $1$-단체, 곧 $\kappa(t) = |t_1 - t_0|$인 $\kappa : \Delta^1 \to \mathbb{B}^1$은 $\kappa(v_0) = \kappa(v_1) = 1$이므로 $(\mathbb{B}^1, \mathbb{S}^0)$의 상대 순환입니다. 그러나 $\delta_1[\kappa] = [1] - [1] = 0$이고 $\delta_1$은 동형사상이므로 $[\kappa] = 0$입니다. 두 끝점을 경계로 보내는 것만으로는 생성원이 되지 않습니다. (4)의 (i)에는 위상동형이라는 가정이 있습니다.
:::

## 확인 질문

:::check[부호는 어디에서 정해지는가?]
$\mathbb{B}^1$의 점을 $-1$배하는 함수 $f(x) = -x$에 대하여 (5)의 $r$은 무엇입니까?

---

$-1$입니다. $(f_0)_*([1] - [-1]) = [-1] - [1]$이고 (4)의 (iii)에 의해 $[1] - [-1]$은 $\tilde{H}_0(\mathbb{S}^0; R)$의 생성원입니다. $R$에서 $1 = -1$이면 이 $r$은 $1$이기도 합니다.
:::

:::check[경계로 모두 보내는 사상]
(5)에서 $f(\mathbb{B}^n) \subseteq \mathbb{S}^{n-1}$이면 $r$은 무엇입니까?

---

$0$입니다. 모든 특이 단체가 $\mathbb{S}^{n-1}$의 단체로 가므로 $f_\sharp$은 상대 사슬에서 $0$이고 $f_* = 0$입니다. $H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$가 $R$와 동형이므로 $r\xi = 0$이 모든 $\xi$에서 성립하는 $r$은 $0$뿐입니다.
:::

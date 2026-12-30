---
title: 베로네세 매장
title_en: The Veronese Embedding
aliases: [베로네세 매장, 베로네세 다양체, 유리정규곡선, 초곡면의 여집합은 아핀, Veronese embedding, Veronese variety, rational normal curve, complement of a hypersurface is affine]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14N05"]
level: undergrad
summary: 사영공간의 점을, 좌표의 d차 단항식의 값을 모두 늘어놓은 점으로 보내면 사영공간이 더 큰 사영공간의 닫힌집합과 동형이 된다. 그 닫힌집합은 이차식들로 적힌다. d차 초곡면은 이 닫힌집합을 초평면으로 자른 것이 되므로, 사영공간의 닫힌집합에서 초곡면을 뺀 나머지는 아핀이다. 사영직선의 경우가 유리정규곡선이고, 원뿔곡선과 비틀린 삼차곡선이 그 예이다.
requires: [function, mathematical-induction, binomial-coefficient, field, algebraically-closed-field, exponent-vectors, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, irreducible-topological-space, basis-extension-over-a-field, invertible-matrix-over-a-field, coordinate-ring-of-an-algebraic-set, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set, projective-algebraic-set-examples, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Remark 1.9 (p.4)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Remark 1.9 는 X 에 공통 영점이 없는 같은 차수의 동차다항식들이 morphism 을 정한다고 적는다. ν_d 는 d 차 단항식 전체에 이것을 쓴 것이다."
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: 원뿔곡선과 사영직선의 동형의 예 (tex/alg-geom/quasi-proj.tex:234–240)"
    checked: original
    note: "출처는 (s:t) 를 (s²:t²:st) 로 보내는 ℂℙ¹ → 𝐕(xy − z²) 가 동형사상이라고 적는다. (5)의 d = 2 인 경우가 좌표의 순서만 다른 이 예이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절의 예의 목록 (p.13), 7절, (7.2) (p.28)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. (7.2)는 (y₀ : y₁) 를 (y₀² : y₀y₁ : y₁²) 으로 보내는 사상이고, 출처는 이것을 Veronese embedding 의 가장 단순한 경우라고 부른다. (5)의 d = 2 인 경우이다. p.13 은 비틀린 삼차곡선을 '관계식 하나를 빠뜨린 삼차곡선'에 적은 것과 같은 세 식으로 정하고 ℂℙ¹ 과 동형이라고 증명 없이 적는다. (5)의 d = 3 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 0$, $d \ge 1$이 정수라 하자. $S = k[X_1, \dots, X_{n+1}]$이고 $S_d$는 [[homogeneous-ideal|동차 아이디얼]]의 $d$차 동차다항식 전체의 집합이다. $\mathbb{P}^n(k)$는 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 동형사상과 아핀은 [[regular-map|정칙사상]]의 것이다. 전체 차수가 $d$인 [[exponent-vectors|지수 벡터]] 전체의 집합을
$$
\Lambda_d = \{\alpha \in \mathbb{Z}_{\ge 0}^{n+1} : |\alpha| = d\}
$$
로 쓰고, $j$째 성분만 $1$이고 나머지가 $0$인 지수 벡터를 $\mathbf{u}_j$로 쓴다.

**베로네세 매장.** $N = |\Lambda_d| - 1$이라 하면 $N = C(n + d, n) - 1$이고, 여기서 $C$는 [[binomial-coefficient|이항계수]]이다. $\Lambda_d$의 원소를 한 줄로 늘어놓는 순서를 하나 정하고 $k^{N+1}$의 좌표를 $\alpha \in \Lambda_d$로 번호를 붙여 $z_\alpha$로 쓴다. $[x]$를, $\alpha$ 좌표가 $x^\alpha = x_1^{\alpha_1} \cdots x_{n+1}^{\alpha_{n+1}}$인 점으로 보내는 함수
$$
\nu_d : \mathbb{P}^n(k) \to \mathbb{P}^N(k)
$$
를 $d$차 **베로네세 매장**(Veronese embedding)이라 한다. $x$를 $cx$로 바꾸면 모든 $x^\alpha$에 $c^d$이 곱해지고, $x_j \ne 0$이면 $x^{d\mathbf{u}_j} = x_j^d \ne 0$이므로, $\nu_d$는 대표와 무관하게 정해진다.

다음이 성립한다.

1. (상) $\nu_d$의 상은
   $$
   \begin{aligned}
   \mathcal{V}_d = \{&[z] \in \mathbb{P}^N(k) : \\
   &\alpha + \beta = \gamma + \delta \text{인 모든} \\
   &\alpha, \beta, \gamma, \delta \in \Lambda_d \text{에서} \\
   &z_\alpha z_\beta = z_\gamma z_\delta\}
   \end{aligned}
   $$
   이다. 이것은 $\mathbb{P}^N(k)$의 닫힌집합이고 [[irreducible-topological-space|기약]]이다.
2. (동형) $\nu_d$는 $\mathbb{P}^n(k)$에서 $\mathcal{V}_d$로의 동형사상이다. $[z] \in \mathcal{V}_d$이면 $z_{d\mathbf{u}_i} \ne 0$인 $i$가 있고, 이때 $\nu_d^{-1}([z])$는 $j$째 좌표가 $z_{(d-1)\mathbf{u}_i + \mathbf{u}_j}$인 점이다.
3. (초곡면은 초평면으로 자른 것) $F = \sum_{\alpha \in \Lambda_d} c_\alpha X^\alpha \in S_d$가 $0$이 아니라 하자. $\ell_F$가 $\mathbb{P}^N(k)$의 $1$차 동차다항식 $\sum_{\alpha \in \Lambda_d} c_\alpha z_\alpha$이면 $\nu_d(\mathbf{Z}_{\mathbb{P}}(F)) = \mathcal{V}_d \cap \mathbf{Z}_{\mathbb{P}}(\ell_F)$이다.
4. (초곡면의 여집합) $F \in S_d$가 $0$이 아니고 $X$가 $\mathbb{P}^n(k)$의 닫힌집합이면 $X - \mathbf{Z}_{\mathbb{P}}(F)$는 아핀이다. 특히 $\mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(F)$는 아핀이다.
5. (유리정규곡선) $n = 1$이면 $N = d$이고, 좌표의 순서를 $(d, 0), (d - 1, 1), \dots, (0, d)$로 정하면 $\nu_d([s : t]) = [s^d : s^{d-1}t : \cdots : t^d]$이다. 이때 $\mathcal{V}_d$를 $\mathbb{P}^d(k)$의 **유리정규곡선**(rational normal curve)이라 하고, 이것은 $\mathbb{P}^1(k)$와 동형이다. $d = 1$이면 $\nu_1$은 항등함수이고, $d = 2$이면 $\mathcal{V}_2 = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$이며, $d = 3$이면 $\mathcal{V}_3$은 [[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 비틀린 삼차곡선이다.
:::

:::english
Let $k$ be an algebraically closed field and $n \ge 0$, $d \ge 1$ integers. $S = k[X_1, \dots, X_{n+1}]$, and $S_d$ is the set of all homogeneous polynomials of degree $d$ of homogeneous ideals. $\mathbb{P}^n(k)$ is that of projective space over a field, $\mathbf{Z}_{\mathbb{P}}$ that of projective algebraic sets, and isomorphisms and affine varieties are those of regular maps. We write
$$
\Lambda_d = \{\alpha \in \mathbb{Z}_{\ge 0}^{n+1} : |\alpha| = d\}
$$
for the set of all exponent vectors of total degree $d$, and $\mathbf{u}_j$ for the exponent vector whose $j$th entry is $1$ and whose other entries are $0$.

**The Veronese embedding.** Let $N = |\Lambda_d| - 1$; then $N = C(n + d, n) - 1$, where $C$ is the binomial coefficient. Fix an order listing the elements of $\Lambda_d$ and index the coordinates of $k^{N+1}$ by $\alpha \in \Lambda_d$, writing them $z_\alpha$. The function
$$
\nu_d : \mathbb{P}^n(k) \to \mathbb{P}^N(k)
$$
sending $[x]$ to the point whose $\alpha$ coordinate is $x^\alpha = x_1^{\alpha_1} \cdots x_{n+1}^{\alpha_{n+1}}$ is called the **Veronese embedding** of degree $d$. Replacing $x$ by $cx$ multiplies every $x^\alpha$ by $c^d$, and if $x_j \ne 0$ then $x^{d\mathbf{u}_j} = x_j^d \ne 0$, so $\nu_d$ does not depend on the representative.

The following hold.

1. (The image) The image of $\nu_d$ is
   $$
   \begin{aligned}
   \mathcal{V}_d = \{&[z] \in \mathbb{P}^N(k) : \\
   &z_\alpha z_\beta = z_\gamma z_\delta \text{ for all} \\
   &\alpha, \beta, \gamma, \delta \in \Lambda_d \\
   &\text{with } \alpha + \beta = \gamma + \delta\}.
   \end{aligned}
   $$
   It is a closed subset of $\mathbb{P}^N(k)$ and is irreducible.
2. (Isomorphism) $\nu_d$ is an isomorphism from $\mathbb{P}^n(k)$ to $\mathcal{V}_d$. If $[z] \in \mathcal{V}_d$, then there is $i$ with $z_{d\mathbf{u}_i} \ne 0$, and then $\nu_d^{-1}([z])$ is the point whose $j$th coordinate is $z_{(d-1)\mathbf{u}_i + \mathbf{u}_j}$.
3. (Hypersurfaces become hyperplane sections) Let $F = \sum_{\alpha \in \Lambda_d} c_\alpha X^\alpha \in S_d$ be nonzero. If $\ell_F$ is the homogeneous polynomial $\sum_{\alpha \in \Lambda_d} c_\alpha z_\alpha$ of degree $1$ on $\mathbb{P}^N(k)$, then $\nu_d(\mathbf{Z}_{\mathbb{P}}(F)) = \mathcal{V}_d \cap \mathbf{Z}_{\mathbb{P}}(\ell_F)$.
4. (Complements of hypersurfaces) If $F \in S_d$ is nonzero and $X$ is a closed subset of $\mathbb{P}^n(k)$, then $X - \mathbf{Z}_{\mathbb{P}}(F)$ is affine. In particular $\mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(F)$ is affine.
5. (Rational normal curves) If $n = 1$, then $N = d$, and with the order $(d, 0), (d - 1, 1), \dots, (0, d)$ of the coordinates $\nu_d([s : t]) = [s^d : s^{d-1}t : \cdots : t^d]$. In this case $\mathcal{V}_d$ is called the **rational normal curve** in $\mathbb{P}^d(k)$, and it is isomorphic to $\mathbb{P}^1(k)$. If $d = 1$, then $\nu_1$ is the identity function; if $d = 2$, then $\mathcal{V}_2 = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$; and if $d = 3$, then $\mathcal{V}_3$ is the twisted cubic of the examples of projective algebraic sets.
:::

## 직관

굽은 도형을 평평하게 자르고 싶을 때, 도형을 펴는 대신 공간을 더 크게 잡을 수 있습니다. 이차식 $aX^2 + bXY + cY^2$은 $X$와 $Y$의 식으로는 일차식이 아니지만, $X^2$, $XY$, $Y^2$을 저마다 하나의 좌표로 치면 일차식입니다. 베로네세 매장은 $d$차 단항식을 모두 좌표로 삼은 사영공간에 원래의 공간을 넣습니다. 그러면 $d$차 방정식 하나가 초평면 하나가 됩니다.

새 좌표들은 서로 자유롭지 않습니다. $X^2 \cdot Y^2 = XY \cdot XY$처럼 단항식 사이에는 곱의 관계가 있습니다. (1)은 이런 이차 관계만 지키면 정말로 어떤 $[x]$에서 온 점이라는 것입니다. $x$를 되찾는 일은 어렵지 않습니다. $x_1^d$이 $0$이 아니면 $x_1^d : x_1^{d-1}x_2 : \cdots : x_1^{d-1}x_{n+1}$은 $x_1 : x_2 : \cdots : x_{n+1}$과 같습니다.

사영공간에서 초평면을 빼면 아핀공간입니다. 그러니 초곡면이 초평면이 되는 자리로 옮겨 놓으면, 사영공간에서 초곡면을 빼고 남은 것이 아핀공간 안의 닫힌집합이 됩니다. (4)는 이 한 줄입니다.

## 증명

:::idea
관계식을 만족하는 점에서 먼저 $z_{d\mathbf{u}_i} \ne 0$인 $i$를 찾는다. 성분 하나가 가장 큰 지수 벡터를 고르면 된다. 그다음 $x$를 그 줄의 좌표로 정하고, 나머지 좌표가 $x^\alpha$에 비례한다는 것을 귀납법으로 보인다.
:::

:::hint
(1) $z_\alpha \ne 0$이고 $\alpha_i$가 가장 크다고 합시다. $\alpha \ne d\mathbf{u}_i$이면 $\alpha_j > 0$인 $j \ne i$가 있습니다. $2\alpha$를 $\Lambda_d$의 다른 두 원소의 합으로 적어 보세요.
:::

:::hint
(4) $\mathbb{P}^N(k)$에서 초평면 $\mathbf{Z}_{\mathbb{P}}(\ell_F)$를 빼면 무엇과 동형인가요?
:::

:::proof
$N + 1 = |\Lambda_d| = \dim_k S_d = C(n + d, n)$이다(동차 아이디얼의 (1)).

**1과 2의 증명.** $\nu_d$의 좌표는 공통 영점이 없는 $d$차 단항식이므로 $\nu_d$는 정칙사상이다(정칙사상의 (3)). $\alpha + \beta = \gamma + \delta$이면 $x^\alpha x^\beta = x^\gamma x^\delta$이므로 상은 $\mathcal{V}_d$에 포함된다. $\mathcal{V}_d$는 $2$차 동차다항식 $z_\alpha z_\beta - z_\gamma z_\delta$의 공통 영점이므로 닫혀 있다.

이제 $[z] \in \mathcal{V}_d$라 하자. $z_\alpha \ne 0$인 $\alpha \in \Lambda_d$와 $1 \le i \le n + 1$의 쌍 $(\alpha, i)$는 유한 개이고 하나 이상 있으므로 그 가운데 $\alpha_i$가 가장 큰 것을 잡는다. $|\alpha| = d \ge 1$이므로 $\alpha_i \ge 1$이다. $\alpha_i < d$라 하면 $\alpha_j \ge 1$인 $j \ne i$가 있고, $\alpha + \mathbf{u}_i - \mathbf{u}_j$와 $\alpha - \mathbf{u}_i + \mathbf{u}_j$는 $\Lambda_d$의 원소이며 합이 $2\alpha$이다. 따라서
$$
z_{\alpha + \mathbf{u}_i - \mathbf{u}_j}\, z_{\alpha - \mathbf{u}_i + \mathbf{u}_j} = z_\alpha^2 \ne 0
$$
이고 $z_{\alpha + \mathbf{u}_i - \mathbf{u}_j} \ne 0$이다. 이 지수 벡터의 $i$째 성분은 $\alpha_i + 1$이므로 $\alpha_i$를 고른 방법에 어긋난다. 그러므로 $\alpha_i = d$, 곧 $\alpha = d\mathbf{u}_i$이고 $z_{d\mathbf{u}_i} \ne 0$이다.

$c = z_{d\mathbf{u}_i}$라 하고 $x_j = z_{(d-1)\mathbf{u}_i + \mathbf{u}_j}$로 두자. $x_i = c \ne 0$이다. 모든 $\alpha \in \Lambda_d$에서
$$
x^\alpha = c^{d-1}z_\alpha
$$
임을 $d - \alpha_i$에 관한 [[mathematical-induction|귀납법]]으로 보이자. $d - \alpha_i = 0$이면 $\alpha = d\mathbf{u}_i$이고 양쪽은 $c^d$이다. $d - \alpha_i \ge 1$이면 $\alpha_j \ge 1$인 $j \ne i$를 잡고 $\alpha' = \alpha + \mathbf{u}_i - \mathbf{u}_j$라 하자. $d - \alpha_i' = d - \alpha_i - 1$이므로 $x^{\alpha'} = c^{d-1}z_{\alpha'}$이다. $\alpha' + (d-1)\mathbf{u}_i + \mathbf{u}_j = \alpha + d\mathbf{u}_i$이므로 $z_{\alpha'}x_j = z_\alpha c$이고
$$
\begin{aligned}
c\,x^\alpha &= x_i x^\alpha = x^{\alpha'}x_j \\
&= c^{d-1}z_{\alpha'}x_j = c^{d-1}z_\alpha c
\end{aligned}
$$
이다. $c$로 나누면 식을 얻는다. 따라서 $\nu_d([x]) = [z]$이고 상은 $\mathcal{V}_d$이다.

$[z] = \nu_d([x])$이면 $z_{d\mathbf{u}_i} = c'x_i^d$, $z_{(d-1)\mathbf{u}_i + \mathbf{u}_j} = c'x_i^{d-1}x_j$($c' \ne 0$)이다. 따라서 $z_{d\mathbf{u}_i} \ne 0$이면 $j$째 좌표가 $z_{(d-1)\mathbf{u}_i + \mathbf{u}_j}$인 점은 $[x]$이다. 이로써 $\nu_d$는 단사이고 역함수는 진술의 식으로 적힌다. 이 식은 $z_{d\mathbf{u}_i} \ne 0$인 열린집합에서 공통 영점이 없는 $1$차 동차다항식의 열이고 이런 열린집합들이 $\mathcal{V}_d$를 덮으므로, 역함수는 정칙사상이다(정칙사상의 (3)). $\mathbb{P}^n(k)$는 기약이고(사영 대수적 집합과 자리스키 위상의 (7)) $\nu_d$는 연속이므로 $\mathcal{V}_d$는 기약이다(기약인 위상공간의 (5)).

**3의 증명.** $\nu_d([x])$에서 $\ell_F$의 값은 $\sum_{\alpha} c_\alpha x^\alpha = F(x)$이므로, $[x] \in \mathbf{Z}_{\mathbb{P}}(F)$인 것은 정확히 $\nu_d([x]) \in \mathbf{Z}_{\mathbb{P}}(\ell_F)$일 때이다.

**4의 증명.** $\nu_d$는 $X - \mathbf{Z}_{\mathbb{P}}(F)$를 $\nu_d(X) - \mathbf{Z}_{\mathbb{P}}(\ell_F)$로 동형으로 보낸다((2), (3), 정칙사상의 (1)의 (ii)). $\nu_d(X)$는 $\mathcal{V}_d$에서 닫혀 있으므로 $\mathbb{P}^N(k)$의 닫힌집합이다. $F \ne 0$이므로 $\ell_F$의 계수의 열은 $0$이 아니다. 이 열을 $k^{N+1}$의 기저로 늘리고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)) 그 기저를 행으로 하되 이 열을 마지막 행으로 놓은 행렬을 $M$이라 하면 $M$은 가역이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2), (5)의 (iv)). $Mz$의 마지막 성분은 $\ell_F(z)$이므로, $M$이 정하는 사영변환은 $\mathbb{P}^N(k) - \mathbf{Z}_{\mathbb{P}}(\ell_F)$를 표준 좌표조각 $U_{N+1}$로 보낸다. 사영변환과 $u_{N+1} : k^N \to U_{N+1}$은 동형사상이므로(정칙사상의 (4)) $X - \mathbf{Z}_{\mathbb{P}}(F)$는 $k^N$의 닫힌집합과 동형이고, 이것은 대수적 집합이다.

**5의 증명.** $n = 1$이면 $\Lambda_d$의 원소는 $(d - j, j)$($0 \le j \le d$)의 $d + 1$개이고 $\nu_d$의 식이 나온다. 동형은 (2)이다. $d = 1$이면 $\nu_1([s : t]) = [s : t]$이다. $d = 2$이면 $\alpha + \beta = \gamma + \delta$가 주는 관계 가운데 뻔하지 않은 것은 $z_{(2,0)}z_{(0,2)} = z_{(1,1)}^2$뿐이다. $d = 3$이면 $\nu_3$의 상은 $[s^3 : s^2t : st^2 : t^3]$ 전체이고, 이것이 그 항목의 (3)의 $C$이다.
:::

## 예시와 반례

:::example[평면의 이차 단항식 여섯 개]
$n = 2$, $d = 2$이면 $N = 5$입니다. $\nu_2([x : y : z]) = [x^2 : xy : xz : y^2 : yz : z^2]$이고, $\mathbb{P}^2(k)$는 $\mathbb{P}^5(k)$의 닫힌집합과 동형입니다. 평면의 이차곡선은 이 닫힌집합을 초평면으로 자른 것이 됩니다. 이를테면 $xz - y^2 = 0$은 셋째 좌표와 넷째 좌표가 같은 점을 모은 초평면이 자릅니다.
:::

:::example[평면에서 원뿔곡선을 뺀 나머지]
$F = XZ - Y^2$이면 $\mathbb{P}^2(k) - \mathbf{Z}_{\mathbb{P}}(F)$는 (4)에 의해 아핀입니다. 그 위에는 $\frac{Y^2}{F}$, $\frac{XZ}{F}$처럼 분모가 $F$인 정칙함수가 있습니다. $\frac{XZ}{F} - \frac{Y^2}{F} = 1$입니다.
:::

:::counterexample[관계식 하나를 빠뜨린 삼차곡선]
$n = 1$, $d = 3$에서 좌표를 $z_0, z_1, z_2, z_3$으로 쓰면 관계식은 $z_0z_2 = z_1^2$, $z_0z_3 = z_1z_2$, $z_1z_3 = z_2^2$입니다. 가운데 것을 빼면 $[1 : 0 : 0 : 1]$이 나머지 둘을 만족하지만 $z_0z_3 = 1$이고 $z_1z_2 = 0$이므로 $\mathcal{V}_3$의 점이 아닙니다.
:::

:::counterexample[점 하나를 뺀 평면]
(4)에서 빼는 것은 다항식 하나의 영점입니다. $\mathbb{P}^2(k)$에서 $z \ne 0$인 열린집합을 생각하고 거기서 다시 점 $[0 : 0 : 1]$을 빼면 $k^2 - \{0\}$과 동형이고, 이것은 [[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (4)에 의해 아핀이 아닙니다. 열린집합이라고 해서 모두 (4)의 꼴은 아닙니다.
:::

## 확인 질문

:::check[n = 0 이면 베로네세 매장은 무엇인가?]
$\Lambda_d$의 원소는 $(d)$ 하나이므로 $N = 0$이고, $\nu_d$는 한 점 $\mathbb{P}^0(k)$에서 자기 자신으로 가는 함수입니다. $0$이 아닌 $F = cX_1^d$의 영점은 없으므로 (4)는 한 점이 아핀이라는 말입니다.
:::

:::check[ℙ¹ 에서 서로 다른 점 d개를 뺀 나머지는 왜 아핀인가?]
$d$개의 점은 $0$이 아닌 일차식 $d$개의 곱 $F$의 영점이므로 (4)를 쓰면 됩니다($d \ge 1$). $d = 1$이면 $k^1$과, $d = 2$이면 $k^1 - \{0\}$과 동형입니다.
:::

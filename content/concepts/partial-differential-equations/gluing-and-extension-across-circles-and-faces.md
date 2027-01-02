---
title: 이어 붙이기와 바깥으로 늘이기
title_en: Gluing and Extension across Circles and Faces
aliases: [경계를 따라 이어 붙이기, 반사로 늘이기, 연장 작용소, 원에 대한 반사로 하는 연장, extension operator, extension by reflection, gluing Sobolev functions]
kind: theorem
field: partial-differential-equations
msc: ["46E35"]
level: undergrad
summary: "원이나 상자의 단면을 사이에 둔 두 𝐇¹ 의 원소는 그 자리의 경계 자취가 같을 때, 그리고 그때만 하나의 𝐇¹ 의 원소로 이어진다. 원판, 상자, 고리의 𝐇¹ 의 원소를 경계에 대하여 반사하고 잘라 내면 더 큰 열린집합의 𝐇¹₀ 의 원소로 늘어난다. 이로부터 이 세 영역에서는 𝐇¹ 전체가 𝐋² 에 콤팩트하게 들어간다."
requires: [l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, slices-and-boundary-trace-on-a-box, boundary-trace-on-circles, compact-operator, rellich-theorem, weak-derivatives-of-classical-functions, product-and-change-of-variables-in-h1, change-of-variables-in-l2, smooth-bump-functions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Extension 절, sobolev.tex:2492 의 정리 (반공간), sobolev.tex:2772 의 정리 (정칙인 경계)"
    checked: original
    note: "반공간에서는 반사를 여러 겹 더하여 높은 차수의 도함수까지 늘이고, 일반 영역에서는 경계를 펴서 반공간으로 옮기는 증명의 개요를 적는다. 이 항목은 일차 도함수와 원판, 상자, 고리만 다루므로 반사 한 번으로 늘이고, 이어진 것이 𝐇¹ 에 든다는 것을 경계 자취로 확인한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S2), (S4) (pp.4–5)"
    checked: original
    note: "𝐇¹ 이 𝐋² 에 콤팩트하게 들어간다는 것을 영역에 관한 조건을 따로 적지 않고 증명 없이 적는다. (5)는 원판, 상자, 고리에서의 이 사실이다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.3 (p.16)"
    checked: original
    note: "경계가 립시츠인 유계 열린집합에서 더 일반적인 지수로 콤팩트한 포함을 증명 없이 적는다. (5)는 지수가 2 이고 영역이 원판, 상자, 고리인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{L}^2(\Omega)$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이고 $\lVert \mathsf{D}u \rVert^2 = \sum_j\lVert \mathsf{D}_ju \rVert^2$이다. 상자의 단면 $\mathsf{s}^j_t$는 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]], 원 위의 단면 $\mathsf{s}_r$은 [[boundary-trace-on-circles|원 위의 경계 자취]]의 것이다.

1. (이어 붙이기)
   - (i) (원) $\Omega \subseteq \mathbb{R}^2$가 열린집합이고 $p \in \mathbb{R}^2$, $0 < \rho_1 < \rho < \rho_2$이며 $\rho_1 \le \lVert x - p \rVert \le \rho_2$인 모든 $x$가 $\Omega$에 든다고 하자.
     $$
     \begin{aligned}
     S &= \{x : \lVert x - p \rVert = \rho\}, \\
     A_- &= \{x : \rho_1 < \lVert x - p \rVert < \rho\}, \\
     A_+ &= \{x : \rho < \lVert x - p \rVert < \rho_2\}
     \end{aligned}
     $$
     로 두고, $w \in \mathbf{L}^2(\Omega)$가 $\operatorname{res}_{\Omega - S}w \in \mathbf{H}^1(\Omega - S)$를 만족한다고 하자. $w \in \mathbf{H}^1(\Omega)$인 것은 정확히 $\mathsf{s}_\rho(\operatorname{res}_{A_-}w) = \mathsf{s}_\rho(\operatorname{res}_{A_+}w)$일 때이다. 이때 모든 $j$에서 $\mathsf{D}_jw = \operatorname{ext}_\Omega(\mathsf{D}_j(\operatorname{res}_{\Omega - S}w))$이다.
   - (ii) (면) $n \ge 2$이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } i\text{에서 } a_i < x_i < b_i\}$이며 $a_j < c < b_j$라 하자. $Q_- = \{x \in Q : x_j < c\}$, $Q_+ = \{x \in Q : x_j > c\}$로 두고, $w \in \mathbf{L}^2(Q)$가 $\operatorname{res}_{Q_-}w \in \mathbf{H}^1(Q_-)$, $\operatorname{res}_{Q_+}w \in \mathbf{H}^1(Q_+)$를 만족한다고 하자. $w \in \mathbf{H}^1(Q)$인 것은 정확히 $\mathsf{s}^j_c(\operatorname{res}_{Q_-}w) = \mathsf{s}^j_c(\operatorname{res}_{Q_+}w)$일 때이다. 이때 모든 $i$에서 $\mathsf{D}_iw$는 $\operatorname{ext}_Q(\mathsf{D}_i(\operatorname{res}_{Q_-}w))$와 $\operatorname{ext}_Q(\mathsf{D}_i(\operatorname{res}_{Q_+}w))$의 합이다.
2. (원판에서 늘이기) 다음을 만족하는 실수 $C$가 있다. $p \in \mathbb{R}^2$와 $R > 0$마다 선형사상
   $$
   \mathsf{E} : \mathbf{H}^1(B(p, R)) \to \mathbf{H}^1_0(B(p, 2R))
   $$
   가 있어, 모든 $u \in \mathbf{H}^1(B(p, R))$에서 $\operatorname{res}_{B(p,R)}(\mathsf{E}u) = u$이고
   $$
   \begin{gathered}
   \lVert \mathsf{E}u \rVert \le C\lVert u \rVert, \\
   \lVert \mathsf{D}\mathsf{E}u \rVert \le C\Bigl(\lVert \mathsf{D}u \rVert + \frac1R\lVert u \rVert\Bigr)
   \end{gathered}
   $$
   이다. $C$는 $p$, $R$, $u$에 따르지 않는다.
3. (상자에서 늘이기) $n \ge 2$라 하자. $n$만으로 정해지는 다음과 같은 실수 $C$가 있다. $Q$가 (1)의 (ii)의 상자이고 $\ell$이 변의 길이 $b_i - a_i$ 가운데 가장 작은 것이며 $Q^*$가 모든 $i$에서 $a_i - (b_i - a_i) < x_i < b_i + (b_i - a_i)$인 점들의 상자이면, 선형사상 $\mathsf{E} : \mathbf{H}^1(Q) \to \mathbf{H}^1_0(Q^*)$가 있어 모든 $u \in \mathbf{H}^1(Q)$에서 $\operatorname{res}_Q(\mathsf{E}u) = u$이고
   $$
   \begin{gathered}
   \lVert \mathsf{E}u \rVert \le C\lVert u \rVert, \\
   \lVert \mathsf{D}\mathsf{E}u \rVert \le C\Bigl(\lVert \mathsf{D}u \rVert + \frac1\ell\lVert u \rVert\Bigr)
   \end{gathered}
   $$
   이다.
4. (고리에서 늘이기) $p \in \mathbb{R}^2$, $0 < R_1 < R_2$이고
   $$
   \begin{aligned}
   G &= \{x : R_1 < \lVert x - p \rVert < R_2\}, \\
   G^* &= \{x : \tfrac{R_1^2}{R_2} < \lVert x - p \rVert < \tfrac{R_2^2}{R_1}\}
   \end{aligned}
   $$
   라 하자. $R_1$과 $R_2$만으로 정해지는 실수 $C$와 선형사상 $\mathsf{E} : \mathbf{H}^1(G) \to \mathbf{H}^1_0(G^*)$가 있어, 모든 $u \in \mathbf{H}^1(G)$에서 $\operatorname{res}_G(\mathsf{E}u) = u$이고 $\lVert \mathsf{E}u \rVert_{\mathbf{H}^1} \le C\lVert u \rVert_{\mathbf{H}^1}$이다.
5. ($\mathbf{H}^1$ 전체의 콤팩트성) $G$가 평면의 원판 $B(p, R)$이거나, (4)의 고리이거나, $n \ge 2$인 (1)의 (ii)의 상자이면, $u \in \mathbf{H}^1(G)$를 $\mathbf{L}^2(G)$의 원소 $u$로 보내는 포함사상 $\mathbf{H}^1(G) \to \mathbf{L}^2(G)$는 [[compact-operator|콤팩트 작용소]]이다.
:::

:::english
Slices $\mathsf{s}^j_t$ on boxes and $\mathsf{s}_r$ on circles are those of the two trace theorems, and $\lVert \mathsf{D}u \rVert^2 = \sum_j\lVert \mathsf{D}_ju \rVert^2$.

1. (Gluing)
   - (i) (Circle) Let $\Omega \subseteq \mathbb{R}^2$ be open, $p \in \mathbb{R}^2$, $0 < \rho_1 < \rho < \rho_2$, and suppose every $x$ with $\rho_1 \le \lVert x - p \rVert \le \rho_2$ lies in $\Omega$. Put
     $$
     \begin{aligned}
     S &= \{x : \lVert x - p \rVert = \rho\}, \\
     A_- &= \{x : \rho_1 < \lVert x - p \rVert < \rho\}, \\
     A_+ &= \{x : \rho < \lVert x - p \rVert < \rho_2\},
     \end{aligned}
     $$
     and let $w \in \mathbf{L}^2(\Omega)$ satisfy $\operatorname{res}_{\Omega - S}w \in \mathbf{H}^1(\Omega - S)$. Then $w \in \mathbf{H}^1(\Omega)$ exactly when $\mathsf{s}_\rho(\operatorname{res}_{A_-}w) = \mathsf{s}_\rho(\operatorname{res}_{A_+}w)$. In that case $\mathsf{D}_jw = \operatorname{ext}_\Omega(\mathsf{D}_j(\operatorname{res}_{\Omega - S}w))$ for every $j$.
   - (ii) (Face) Let $n \ge 2$, $Q = \{x \in \mathbb{R}^n : a_i < x_i < b_i \text{ for every } i\}$ and $a_j < c < b_j$. Put $Q_- = \{x \in Q : x_j < c\}$, $Q_+ = \{x \in Q : x_j > c\}$, and let $w \in \mathbf{L}^2(Q)$ satisfy $\operatorname{res}_{Q_-}w \in \mathbf{H}^1(Q_-)$ and $\operatorname{res}_{Q_+}w \in \mathbf{H}^1(Q_+)$. Then $w \in \mathbf{H}^1(Q)$ exactly when $\mathsf{s}^j_c(\operatorname{res}_{Q_-}w) = \mathsf{s}^j_c(\operatorname{res}_{Q_+}w)$. In that case $\mathsf{D}_iw$ is, for every $i$, the sum of $\operatorname{ext}_Q(\mathsf{D}_i(\operatorname{res}_{Q_-}w))$ and $\operatorname{ext}_Q(\mathsf{D}_i(\operatorname{res}_{Q_+}w))$.
2. (Extension from a disc) There is a real $C$ such that for all $p \in \mathbb{R}^2$ and $R > 0$ there is a linear map
   $$
   \mathsf{E} : \mathbf{H}^1(B(p, R)) \to \mathbf{H}^1_0(B(p, 2R))
   $$
   with $\operatorname{res}_{B(p,R)}(\mathsf{E}u) = u$ and
   $$
   \begin{gathered}
   \lVert \mathsf{E}u \rVert \le C\lVert u \rVert, \\
   \lVert \mathsf{D}\mathsf{E}u \rVert \le C\Bigl(\lVert \mathsf{D}u \rVert + \frac1R\lVert u \rVert\Bigr)
   \end{gathered}
   $$
   for every $u \in \mathbf{H}^1(B(p, R))$. The constant $C$ does not depend on $p$, $R$ or $u$.
3. (Extension from a box) Let $n \ge 2$. There is a real $C$ determined by $n$ alone such that, if $Q$ is a box as in (1)(ii), $\ell$ is the least of the side lengths $b_i - a_i$, and $Q^*$ is the box of points with $a_i - (b_i - a_i) < x_i < b_i + (b_i - a_i)$ for every $i$, then there is a linear map $\mathsf{E} : \mathbf{H}^1(Q) \to \mathbf{H}^1_0(Q^*)$ with $\operatorname{res}_Q(\mathsf{E}u) = u$ and
   $$
   \begin{gathered}
   \lVert \mathsf{E}u \rVert \le C\lVert u \rVert, \\
   \lVert \mathsf{D}\mathsf{E}u \rVert \le C\Bigl(\lVert \mathsf{D}u \rVert + \frac1\ell\lVert u \rVert\Bigr)
   \end{gathered}
   $$
   for every $u \in \mathbf{H}^1(Q)$.
4. (Extension from an annulus) Let $p \in \mathbb{R}^2$, $0 < R_1 < R_2$ and
   $$
   \begin{aligned}
   G &= \{x : R_1 < \lVert x - p \rVert < R_2\}, \\
   G^* &= \{x : \tfrac{R_1^2}{R_2} < \lVert x - p \rVert < \tfrac{R_2^2}{R_1}\}.
   \end{aligned}
   $$
   There are a real $C$ determined by $R_1$ and $R_2$ alone and a linear map $\mathsf{E} : \mathbf{H}^1(G) \to \mathbf{H}^1_0(G^*)$ with $\operatorname{res}_G(\mathsf{E}u) = u$ and $\lVert \mathsf{E}u \rVert_{\mathbf{H}^1} \le C\lVert u \rVert_{\mathbf{H}^1}$ for every $u \in \mathbf{H}^1(G)$.
5. (Compactness of all of $\mathbf{H}^1$) If $G$ is a disc $B(p, R)$ in the plane, an annulus as in (4), or a box as in (1)(ii) with $n \ge 2$, then the inclusion $\mathbf{H}^1(G) \to \mathbf{L}^2(G)$ is a compact operator.
:::

## 직관

두 장의 천을 한 줄로 이어 붙인다고 해 봅시다. 이음매에서 높이가 맞으면 천은 꺾일 수는 있어도 찢어지지 않습니다. 높이가 어긋나면 이음매에서 기울기가 무한히 커집니다. $\mathbf{H}^1$은 꺾이는 것은 허락하고 찢어지는 것은 허락하지 않으므로, 이어도 되는지는 이음매의 높이, 곧 경계 자취만으로 정해집니다.

이제 원판 위의 원소를 바깥으로 늘이는 일은 쉽습니다. 바깥에 무엇이든 경계 자취가 같은 것을 대면 됩니다. 가장 가까이 있는 재료는 자기 자신의 거울상입니다. 원에 대한 반사는 경계인 원의 점을 움직이지 않으므로 이음매의 높이가 저절로 맞습니다. 평면에서 이 반사는 각의 크기를 지키므로 에너지도 바꾸지 않습니다. 그다음 먼 곳에서 $0$이 되도록 매끄럽게 잘라 냅니다.

늘일 수 있으면 얻는 것이 많습니다. $\mathbf{H}^1_0$에 대하여 증명한 것을 $\mathbf{H}^1$ 전체로 옮길 수 있기 때문입니다. (5)가 그 예입니다.

## 증명

:::idea
(1)은 두 쪽에서 부분적분의 식을 쓰고 더하는 것입니다. 이음매의 항은 부호가 반대여서, 경계 자취가 같으면 서로 지워집니다. (2)–(4)는 반사한 것과 이어 붙인 다음 자르고, (5)는 [[rellich-theorem|렐리히 정리]]를 늘인 원소에 씁니다.
:::

:::hint
반사 $T(x) = p + R^2(x - p)/\lVert x - p \rVert^2$의 야코비 행렬은 양수와 직교행렬의 곱입니다.
:::

:::proof
**1의 증명.** (i) $S$는 $\Omega$에서 뺄 수 있는 집합이다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)). $A = \{x : \rho_1 < \lVert x - p \rVert < \rho_2\}$로 둔다. $w \in \mathbf{H}^1(\Omega)$이면 [[boundary-trace-on-circles|원 위의 경계 자취]]의 (5)의 (iii)에 의해 두 경계 자취는 모두 $\mathsf{s}_\rho(\operatorname{res}_Aw)$이므로 같다.

거꾸로 두 경계 자취가 같다고 하자. $w_\pm = \operatorname{res}_{A_\pm}w$이고 $z_j = \operatorname{ext}_\Omega(\mathsf{D}_j(\operatorname{res}_{\Omega - S}w))$로 둔다. $\varphi \in C_c^1(A)$이면 $\varphi$는 $A$의 경계인 두 원에서 $0$이므로 원 위의 경계 자취의 (4)와 (5)의 (i)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}_jw_-, J_{A_-}\varphi \rangle + \langle w_-, J_{A_-}\partial_j\varphi \rangle \\
&\quad = \rho\,\langle \mathsf{s}_\rho w_-, \mathsf{M}_{\nu_j}J\varphi_\rho \rangle, \\
&\langle \mathsf{D}_jw_+, J_{A_+}\varphi \rangle + \langle w_+, J_{A_+}\partial_j\varphi \rangle \\
&\quad = -\rho\,\langle \mathsf{s}_\rho w_+, \mathsf{M}_{\nu_j}J\varphi_\rho \rangle
\end{aligned}
$$
이다. 더하면 오른쪽이 $0$이므로, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $\langle \operatorname{res}_Aw, J_A\partial_j\varphi \rangle = -\langle \operatorname{res}_Az_j, J_A\varphi \rangle$이다. 곧 $\operatorname{res}_Az_j = \mathsf{D}_j(\operatorname{res}_Aw)$이다. $\Omega - S$에서도 $\operatorname{res}_{\Omega - S}z_j = \mathsf{D}_j(\operatorname{res}_{\Omega - S}w)$이고 $\Omega = A \cup (\Omega - S)$이므로 [[weak-derivative|약한 도함수]]의 (5)의 (ii)에 의해 $z_j = \mathsf{D}_jw$이다.

(ii) $w \in \mathbf{H}^1(Q)$이면 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (6)의 (ii)에 의해 두 경계 자취는 $\mathsf{s}^j_cw$로 같다. 거꾸로 같다고 하고 $\varphi \in C_c^1(Q)$라 하자. 그 (3)을 $Q_-$와 $Q_+$에서 쓰면 $x_j = a_j$와 $x_j = b_j$의 항은 $0$이고 $x_j = c$의 두 항은 부호가 반대이므로 위와 같이 $\mathsf{D}_jw$가 나온다. $i \ne j$이면 $Q_-$와 $Q_+$의 $i$번째 방향의 면에서 $\varphi$가 $0$이므로 경계의 항이 처음부터 없다.

**2의 증명.** 평행이동은 모든 노름을 지키므로 $p = 0$으로 둔다. $G = B(0, R)$, $A_- = \{x : R/2 < \lVert x \rVert < R\}$, $A_+ = \{x : R < \lVert x \rVert < 2R\}$이고 $T(x) = R^2x/\lVert x \rVert^2$이라 하자. $T$는 원점을 뺀 평면에서 매끄럽고 $T(T(x)) = x$이며, $A_+$를 $A_-$로 보내는 미분동형이고 $\lVert x \rVert = R$인 점을 움직이지 않는다. 셈하면
$$
DT(x) = \frac{R^2}{\lVert x \rVert^2}\Bigl(I_2 - \frac{2\,xx^T}{\lVert x \rVert^2}\Bigr)
$$
이고 괄호 안은 대칭인 직교행렬이므로 $DT(x)^TDT(x) = (R/\lVert x \rVert)^4I_2$이고 $|\det DT(x)| = (R/\lVert x \rVert)^4$이다. $A_+$에서 이 행렬식은 $\frac1{16}$ 이상이고, $T$와 그 역의 야코비 행렬의 성분은 유계이다.

$u \in \mathbf{H}^1(G)$라 하고 $v = T^*(\operatorname{res}_{A_-}u)$로 둔다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)와 (4)의 (iii)에 의해 $v \in \mathbf{H}^1(A_+)$이고 $\lVert \mathsf{D}v \rVert = \lVert \mathsf{D}(\operatorname{res}_{A_-}u) \rVert \le \lVert \mathsf{D}u \rVert$이며, [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (i)에 의해 $\lVert v \rVert \le 4\lVert u \rVert$이다. 또 $\mathsf{s}_Rv = \mathsf{s}_Ru$이다. 실제로 $f \in C^\infty(\overline{G})$이고 $u = J_Gf$이면 $v$는 $\overline{A_+}$까지 매끄러운 함수 $f \circ T$가 주는 원소이고 $T$가 원 위의 점을 움직이지 않으므로 그렇고, 양변은 $u$에 대하여 $\mathbf{H}^1(G)$에서 연속이며 이런 $u$는 조밀하다.

$U = B(0, 2R)$이고 $w = \operatorname{ext}_Uu + \operatorname{ext}_Uv$라 하자. $S = \{x : \lVert x \rVert = R\}$일 때 $\operatorname{res}_{U-S}w \in \mathbf{H}^1(U - S)$이고([[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (2)의 (ii)), (1)의 (i)에 의해 $w \in \mathbf{H}^1(U)$이며 $\lVert w \rVert^2 \le 17\lVert u \rVert^2$, $\lVert \mathsf{D}w \rVert^2 \le 2\lVert \mathsf{D}u \rVert^2$이다.

$\eta_1$을 $C(0, \frac54)$와 $B(0, \frac74)$의 [[smooth-bump-functions|범프 함수]]라 하고 $\lVert \operatorname{grad}\eta_1 \rVert$의 최댓값을 $b$라 하자. $\eta(x) = \eta_1(x/R)$, $\mathsf{E}u = \mathsf{M}_\eta w$로 둔다. $\mathsf{E}u$는 $C(0, \frac74R)$ 밖에서 $0$이므로 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (ii)에 의해 $\mathbf{H}^1_0(U)$의 원소이고, $G$에서 $\eta = 1$이므로 $\operatorname{res}_G(\mathsf{E}u) = u$이다. $\mathsf{D}_j(\mathsf{M}_\eta w) = \mathsf{M}_\eta\mathsf{D}_jw + \mathsf{M}_{\partial_j\eta}w$이고 $\lVert \operatorname{grad}\eta \rVert \le b/R$이므로
$$
\begin{gathered}
\lVert \mathsf{E}u \rVert \le 5\lVert u \rVert, \\
\lVert \mathsf{D}\mathsf{E}u \rVert \le 2\lVert \mathsf{D}u \rVert + \frac{5b}{R}\lVert u \rVert
\end{gathered}
$$
이다. 모든 단계는 $u$에 대하여 선형이다. $C = \max\{5, 5b\}$로 두면 된다.

**3의 증명.** 먼저 좌표 하나의 방향으로 늘인다. $P$가 상자이고 $j$번째 변이 $(a, b)$, $\ell_j = b - a$라 하자. $P$에서 $j$번째 변만 $(a - \ell_j, b + \ell_j)$로 바꾼 상자를 $P_j$라 한다. $u \in \mathbf{H}^1(P)$에 대하여, $j$번째 좌표 $x_j$를 $2a - x_j$로 바꾸는 반사와 $2b - x_j$로 바꾸는 반사에 의한 $u$의 당김은 각각 $x_j < a$인 쪽의 상자와 $x_j > b$인 쪽의 상자의 $\mathbf{H}^1$의 원소이고, $\mathbf{L}^2$에서의 노름과 약한 기울기의 노름이 $u$와 같다(약한 도함수의 곱과 변수변환의 (4)의 (i)). 2에서와 같이 조밀성에 의해 이웃한 조각의 경계 자취가 같으므로, 세 조각을 (1)의 (ii)로 두 번 이으면 $P_j$의 $\mathbf{H}^1$의 원소가 되고, 그 노름의 제곱과 약한 기울기의 노름의 제곱은 각각 $u$의 것의 $3$배이다.

$Q$에서 시작하여 $j = 1, \dots, n$에 차례로 이것을 하면 $w \in \mathbf{H}^1(Q^*)$이 나오고 $\operatorname{res}_Qw = u$, $\lVert w \rVert = 3^{n/2}\lVert u \rVert$, $\lVert \mathsf{D}w \rVert = 3^{n/2}\lVert \mathsf{D}u \rVert$이다. $\beta : \mathbb{R} \to [0, 1]$을 $|t| \le \frac12$에서 $1$, $|t| \ge \frac54$에서 $0$인 매끄러운 함수라 하고 $b_0$을 $|\beta'|$의 최댓값이라 하자. $c$가 $Q$의 중심이면 $\eta(x) = \prod_i\beta((x_i - c_i)/(b_i - a_i))$는 $Q$에서 $1$이고 $Q^*$에 포함되는 콤팩트 집합 밖에서 $0$이며 $|\partial_i\eta| \le b_0/\ell$이다. $\mathsf{E}u = \mathsf{M}_\eta w$로 두면 2에서와 같이 나온다.

**4의 증명.** $p = 0$으로 둔다. 반사 $T_1(x) = R_1^2x/\lVert x \rVert^2$은 $\{x : R_1^2/R_2 < \lVert x \rVert < R_1\}$을 $G$로, $T_2(x) = R_2^2x/\lVert x \rVert^2$은 $\{x : R_2 < \lVert x \rVert < R_2^2/R_1\}$을 $G$로 보내는 미분동형이다. $T_1^*u$, $u$, $T_2^*u$는 2에서와 같이 $\lVert x \rVert = R_1$과 $\lVert x \rVert = R_2$에서 경계 자취가 같으므로 (1)의 (i)을 두 번 써서 $w \in \mathbf{H}^1(G^*)$로 이어진다. 당김은 $\mathbf{H}^1$의 노름에 대하여 유계이므로 $\lVert w \rVert_{\mathbf{H}^1}$은 $R_1$과 $R_2$로 정해지는 상수와 $\lVert u \rVert_{\mathbf{H}^1}$의 곱을 넘지 않는다. $\overline{G}$는 $G^*$에 포함되는 콤팩트 집합이므로 $\overline{G}$에서 $1$인 $\eta \in C_c^\infty(G^*)$를 하나 정하고([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)) $\mathsf{E}u = \mathsf{M}_\eta w$로 둔다.

**5의 증명.** $G$에 대하여 (2), (3), (4)의 $\mathsf{E}$와 유계 열린집합 $U$(각각 $B(p, 2R)$, $Q^*$, $G^*$)를 잡는다. 포함사상 $\mathbf{H}^1(G) \to \mathbf{L}^2(G)$는 세 사상
$$
\begin{aligned}
&\mathsf{E} : \mathbf{H}^1(G) \to \mathbf{H}^1_0(U), \\
&\mathbf{H}^1_0(U) \to \mathbf{L}^2(U), \\
&\operatorname{res}_G : \mathbf{L}^2(U) \to \mathbf{L}^2(G)
\end{aligned}
$$
의 합성이다. 첫째와 셋째는 유계이고 둘째인 포함사상은 [[rellich-theorem|렐리히 정리]]의 (1)에 의해 콤팩트이다. 따라서 [[compact-operator|콤팩트 작용소]]의 (3)에 의해 합성도 콤팩트이다.
:::

## 예시와 반례

:::example[물결의 거울상]
$R = 1$, $p = 0$이고 $u$가 $f(x) = x_1$이 주는 $\mathbf{H}^1(B(0, 1))$의 원소라 합시다. 극좌표로 $f = r\cos\theta$이고, 반사한 것은 $r^{-1}\cos\theta$, 곧 $x_1/\lVert x \rVert^2$입니다. 안에서는 중심에서 멀어질수록 커지고 밖에서는 작아집니다. $r = 1$에서 두 값은 같고 반지름 방향의 기울기는 $\cos\theta$에서 $-\cos\theta$로 꺾입니다. 꺾여도 이어 붙인 것은 $\mathbf{H}^1(B(0, 2))$의 원소입니다.
:::

:::counterexample[바깥을 0 으로 채우면]
$B(0, 1)$에서 $1$인 원소를 바깥에서 $0$으로 늘이면 $\mathbf{H}^1(B(0, 2))$의 원소가 되지 않습니다. 원에서 안쪽의 경계 자취는 $1$이 주는 원소이고 바깥쪽의 경계 자취는 $0$이므로 (1)에서 다르기 때문입니다. $0$으로 채워도 되는 것은 경계 자취가 $0$인 원소입니다.
:::

:::counterexample[조각이 무한히 많은 유계 열린집합]
$\Omega \subseteq \mathbb{R}^2$를 직사각형 $D_k = (2^{-k}, 2^{-k+1}) \times (0, 1)$($k \in \mathbb{N}$)들의 합집합이라 합시다. $\Omega$는 유계입니다. $D_k$에서 $2^{k/2}$이고 다른 조각에서 $0$인 함수가 주는 원소를 $u_k$라 하면 $\lVert u_k \rVert = 1$이고 $\mathsf{D}u_k = 0$이므로 $\lVert u_k \rVert_{\mathbf{H}^1} = 1$입니다. 그런데 $k \ne l$이면 $\lVert u_k - u_l \rVert = \sqrt2$이므로 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소가 아닙니다. (5)와 같은 결론은 유계라는 것만으로는 나오지 않습니다. 이 $\Omega$에서도 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소입니다.
:::

## 확인 질문

:::check[이어 붙일 때 이음매에서 기울기도 같아야 하는가?]
아닙니다. 정사각형 $(-1, 1) \times (-1, 1)$에서 $x_1 < 0$이면 $-x_1$, $x_1 > 0$이면 $x_1$인 함수는 $x_1 = 0$에서 꺾이지만 두 쪽의 경계 자취가 모두 $0$이므로 $\mathbf{H}^1$의 원소를 줍니다. $\mathsf{D}_1$은 왼쪽에서 $-1$, 오른쪽에서 $1$인 함수가 주는 원소입니다.
:::

:::check[원판에서 늘일 때 둘째 부등식의 1/R 은 왜 필요한가?]
$u$가 상수 $1$이 주는 원소이면 $\lVert \mathsf{D}u \rVert = 0$이지만, $\mathsf{E}u$는 $B(p, R)$에서 $1$이면서 $\mathbf{H}^1_0(B(p, 2R))$의 원소이므로 $\mathsf{D}\mathsf{E}u \ne 0$입니다. 따라서 $\lVert \mathsf{D}u \rVert$만으로는 누를 수 없습니다. $\frac1R\lVert u \rVert = \sqrt\pi$는 $R$에 따르지 않으며, 원판을 늘여도 에너지가 그대로인 것과 맞습니다.
:::

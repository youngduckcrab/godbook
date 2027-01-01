---
title: 부분다양체의 가우스 방정식
title_en: "The Gauss Equation of a Submanifold"
aliases: ["가우스 방정식 (리만 기하)", "초곡면의 가우스 방정식", "Gauss equation of a submanifold", "Gauss formula for sectional curvature"]
kind: theorem
field: differential-geometry
msc: ["53B25", "53B20"]
level: undergrad
summary: "작은 다양체의 리만 곡률은 큰 다양체의 리만 곡률에 제2 기본 형식의 곱으로 된 항을 더한 것이라는 등식을 증명한다. 단면곡률로 쓰면 큰 다양체의 단면곡률과의 차가 나오고, 유클리드 공간 안의 다양체에서는 제2 기본 형식만으로 곡률을 계산할 수 있다."
requires: [smooth-manifold-in-rn, riemannian-metric, riemannian-metric-examples, riemann-curvature-tensor, sectional-curvature, second-fundamental-form-of-a-submanifold, orthonormal-list, first-fundamental-form, second-fundamental-form, curvature-examples]
proof: full
sources:
  - ref: mantegazza-oronzio-distance-functions
    loc: "2. Distance functions, p.3(부호의 약속), Proposition 2.4 (2), p.4"
    checked: original
    note: "출처는 거리함수의 등위 초곡면에서 이 등식을 적고 Gauss equation 이라 부르며, 증명은 다른 책을 인용한다. 출처의 Rm 은 이 사이트의 R와 부호가 같고, 네 자리 꼴 Riem(X, Y, Z, W)는 g(Rm(X, Y)Z, W)이다. 출처의 식은 이 항목의 (1)에 (4)의 (i)을 넣은 것과 같다. 이 항목은 여차원에 제한을 두지 않고, 증명은 국소 매개화를 따른 공변미분의 순서를 바꾸어 계산한다."
  - ref: chua-riemannian-geometry
    loc: "Low dimensions 소소절 (원고 441–454행)"
    checked: original
    note: "출처는 2차원에서 가우스 곡률을 (LN − M²)/(EG − F²)로 적고, 곡률의 성분이 제2 기본 형식의 행렬식이라고 말한다. (4)의 (iii)이 이 경우이다. 출처의 리만 곡률은 이 사이트의 것과 부호가 반대이다."
  - ref: martelli-geometric-topology
    loc: "4.1.3 Cusps, pp.111–112"
    checked: original
    note: "출처는 상반공간을 평행이동의 군으로 나눈 첨점에서 높이가 일정한 경계가 평평하지만 전측지는 아니라고 적는다. 예시 '상반공간의 수평면'은 나누기 전의 수평면에서 두 사실을 가우스 방정식으로 맞추어 본다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$, $n$은 자연수이고 $m$차원 [[smooth-manifold-in-rn|다양체]] $M$과 $n$차원 다양체 $\bar{M}$이 $M \subseteq \bar{M} \subseteq \mathbb{R}^N$을 만족한다. $\bar{g}$는 $\bar{M}$ 위의 [[riemannian-metric|리만 계량]], $g = \bar{g}|_M$은 $M$으로 [[riemannian-metric-examples|제한한 계량]]이다. $R$와 $\bar{R}$는 $(M, g)$와 $(\bar{M}, \bar{g})$의 [[riemann-curvature-tensor|리만 곡률]], $K_g$와 $K_{\bar{g}}$는 [[sectional-curvature|단면곡률]]이고, $\mathbf{B}$와 법벡터는 [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]]의 것이다. $p \in M$이다.

다음이 성립한다.

1. (가우스 방정식) 모든 $v, w, z, y \in T_pM$에서
   $$
   \begin{aligned}
   &g(R(v, w)z, y) \\
   &= \bar{g}(\bar{R}(v, w)z, y) \\
   &\quad + \bar{g}(\mathbf{B}(v, y), \mathbf{B}(w, z)) \\
   &\quad - \bar{g}(\mathbf{B}(v, z), \mathbf{B}(w, y))
   \end{aligned}
   $$
   이다.
2. (단면곡률) $v, w \in T_pM$이 일차독립이고 $\sigma$가 그 둘이 생성하는 평면이라 하자. $A = |v|_g^2|w|_g^2 - g(v, w)^2$이라 하면 $A > 0$이고
   $$
   \begin{aligned}
   &A\,K_g(\sigma) = A\,K_{\bar{g}}(\sigma) \\
   &\quad + \bar{g}(\mathbf{B}(v, v), \mathbf{B}(w, w)) \\
   &\quad - |\mathbf{B}(v, w)|_{\bar{g}}^2
   \end{aligned}
   $$
   이다. $v$, $w$가 [[orthonormal-list|정규직교]]이면 $A = 1$이다.
3. (유클리드 공간 안에서) $g$가 $\mathbb{R}^N$에서 온 유도 계량이면, $\bar{M} = \mathbb{R}^N$으로 둔 $\mathbf{B}$에 대하여 모든 $v, w, z, y \in T_pM$에서
   $$
   \begin{aligned}
   &g(R(v, w)z, y) \\
   &= \langle \mathbf{B}(v, y), \mathbf{B}(w, z) \rangle \\
   &\quad - \langle \mathbf{B}(v, z), \mathbf{B}(w, y) \rangle
   \end{aligned}
   $$
   이고, $v$, $w$가 정규직교이면 $K_g(v, w) = \langle \mathbf{B}(v, v), \mathbf{B}(w, w) \rangle - \lVert \mathbf{B}(v, w) \rVert^2$이다.
4. (초곡면) $n = m + 1$이라 하고 $\nu$를 $|\nu|_{\bar{g}} = 1$인 $p$에서의 $M$의 법벡터라 하자. $v, w \in T_pM$에 대하여 $\beta(v, w) = \bar{g}(\mathbf{B}(v, w), \nu)$로 쓴다.
   - (i) $\mathbf{B}(v, w) = \beta(v, w)\nu$이고 $\beta$는 쌍선형이며 대칭이다.
   - (ii) $v$, $w$가 정규직교이면 $K_g(v, w) = K_{\bar{g}}(v, w) + \beta(v, v)\beta(w, w) - \beta(v, w)^2$이다. $\nu$를 $-\nu$로 바꾸어도 오른쪽은 같다.
   - (iii) $\bar{M} = \mathbb{R}^3$, $m = 2$이고 $\bar{g}$가 유도 계량이며 $\psi : U \to \mathbb{R}^3$이 $M$의 국소 매개화이면, $p = \psi(u)$에서 (2)는 곡면론의 식
     $$
     K_g(p) = \frac{L_\psi N_\psi - M_\psi^2}{E_\psi G_\psi - F_\psi^2}
     $$
     이다. 오른쪽의 함수의 값은 $u$에서의 것이고, $E_\psi$, $F_\psi$, $G_\psi$는 [[first-fundamental-form|제1 기본 형식]]의 계수, $L_\psi$, $M_\psi$, $N_\psi$는 곡면론의 [[second-fundamental-form|제2 기본 형식]]의 성분이다.
:::

:::english
Let $M \subseteq \bar{M} \subseteq \mathbb{R}^N$ be manifolds of positive dimensions $m$ and $n$, $\bar{g}$ a Riemannian metric on $\bar{M}$ and $g = \bar{g}|_M$. Let $R$, $\bar{R}$ be the Riemann curvatures of $(M, g)$ and $(\bar{M}, \bar{g})$, $K_g$, $K_{\bar{g}}$ the sectional curvatures, $\mathbf{B}$ the second fundamental form of $M$ in $\bar{M}$, and $p \in M$.

1. (Gauss equation) For all $v, w, z, y \in T_pM$,
   $$
   \begin{aligned}
   &g(R(v, w)z, y) \\
   &= \bar{g}(\bar{R}(v, w)z, y) \\
   &\quad + \bar{g}(\mathbf{B}(v, y), \mathbf{B}(w, z)) \\
   &\quad - \bar{g}(\mathbf{B}(v, z), \mathbf{B}(w, y)).
   \end{aligned}
   $$
2. (Sectional curvature) If $v, w \in T_pM$ are linearly independent and span the plane $\sigma$, then $A = |v|_g^2|w|_g^2 - g(v, w)^2$ is positive and
   $$
   \begin{aligned}
   &A\,K_g(\sigma) = A\,K_{\bar{g}}(\sigma) \\
   &\quad + \bar{g}(\mathbf{B}(v, v), \mathbf{B}(w, w)) \\
   &\quad - |\mathbf{B}(v, w)|_{\bar{g}}^2.
   \end{aligned}
   $$
   If $v$, $w$ are orthonormal, then $A = 1$.
3. (Inside Euclidean space) If $g$ is the metric induced from $\mathbb{R}^N$ and $\mathbf{B}$ is taken with $\bar{M} = \mathbb{R}^N$, then $g(R(v, w)z, y) = \langle \mathbf{B}(v, y), \mathbf{B}(w, z) \rangle - \langle \mathbf{B}(v, z), \mathbf{B}(w, y) \rangle$ for all $v, w, z, y \in T_pM$, and $K_g(v, w) = \langle \mathbf{B}(v, v), \mathbf{B}(w, w) \rangle - \lVert \mathbf{B}(v, w) \rVert^2$ for orthonormal $v$, $w$.
4. (Hypersurfaces) Let $n = m + 1$, let $\nu$ be a normal vector of $M$ at $p$ with $|\nu|_{\bar{g}} = 1$, and write $\beta(v, w) = \bar{g}(\mathbf{B}(v, w), \nu)$ for $v, w \in T_pM$.
   - (i) $\mathbf{B}(v, w) = \beta(v, w)\nu$, and $\beta$ is bilinear and symmetric.
   - (ii) If $v$, $w$ are orthonormal, then $K_g(v, w) = K_{\bar{g}}(v, w) + \beta(v, v)\beta(w, w) - \beta(v, w)^2$. Replacing $\nu$ by $-\nu$ does not change the right-hand side.
   - (iii) If $\bar{M} = \mathbb{R}^3$, $m = 2$, $\bar{g}$ is the induced metric and $\psi : U \to \mathbb{R}^3$ is a local parametrization of $M$, then at $p = \psi(u)$ formula (2) is the formula $K_g(p) = (L_\psi N_\psi - M_\psi^2)/(E_\psi G_\psi - F_\psi^2)$ of surface theory, with values taken at $u$, where $E_\psi$, $F_\psi$, $G_\psi$ are the coefficients of the first fundamental form of $\psi$ and $L_\psi$, $M_\psi$, $N_\psi$ the entries of its second fundamental form.
:::

## 직관

종이를 말아 원기둥을 만들면 공간에서는 휘었지만 종이 위의 길이와 각은 그대로입니다. 공의 겉면은 어떻게 해도 평평하게 펼 수 없습니다. 둘 다 공간 안에서 휘어 있는데 무엇이 다를까요? 이 정리는 밖에서 본 휨인 $\mathbf{B}$ 가운데 안에서도 알아챌 수 있는 몫이 얼마인지를 말합니다.

단면곡률의 식을 보면 두 방향의 휨을 곱한 것에서 섞인 휨의 제곱을 뺍니다. 원기둥은 한 방향으로만 휘었으므로 곱이 $0$입니다. 공은 두 방향으로 모두 같은 쪽으로 휘었으므로 곱이 양수입니다. 안장은 서로 반대쪽으로 휘었으므로 음수입니다. 큰 다양체가 이미 휘어 있다면 그 곡률을 먼저 더하고 시작합니다.

쓸모는 계산에 있습니다. 리만 곡률을 정의대로 구하려면 크리스토펠 기호를 만들고 미분해야 하지만, 유클리드 공간 안의 다양체에서는 두 번 미분해 법성분만 보면 됩니다.

## 증명

:::idea
$M$의 국소 매개화를 따라 $\bar{\nabla}_i\bar{\nabla}_jV$를 $\nabla$와 $\mathbf{B}$로 나누어 쓰고 접벡터와 내적한다. $i$와 $j$를 바꾸어 빼면 양쪽에 곡률이 나온다.
:::

:::hint
$\bar{\nabla}_jV = \nabla_jV + \mathbf{B}(\partial_j\psi, V)$를 한 번 더 미분한다. 둘째 항은 법벡터장이므로 접벡터와의 내적을 제2 기본 형식의 (3)으로 계산할 수 있다.
:::

:::proof
"형식 (n)"은 [[second-fundamental-form-of-a-submanifold|부분다양체의 제2 기본 형식]], "곡률 (n)"은 [[riemann-curvature-tensor|리만 곡률]]의 번호이다.

**(1).** $\psi(u) = p$인 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$을 잡고 $z = \sum_k \zeta_k\partial_k\psi(u)$, $y = \sum_k \eta_k\partial_k\psi(u)$라 하자. $\zeta_k$, $\eta_k$는 실수이다. $V = \sum_k \zeta_k\partial_k\psi$와 $Y = \sum_k \eta_k\partial_k\psi$는 $\psi$를 따른 $M$의 벡터장이고 $u$에서의 값이 $z$, $y$이다.

$i, j \in \{1, \dots, m\}$이라 하자. 형식 (2)에 의해 $\bar{\nabla}_jV = \nabla_jV + \mathbf{B}(\partial_j\psi, V)$이고 두 항은 $\psi$를 따른 $\bar{M}$의 벡터장이다. $\nabla_jV$에 형식 (2)를 다시 쓰면 $\bar{\nabla}_i\nabla_jV$와 $\nabla_i\nabla_jV$의 차는 법벡터이므로
$$
\bar{g}(\bar{\nabla}_i\nabla_jV, Y) = g(\nabla_i\nabla_jV, Y)
$$
이다. $\mathbf{B}(\partial_j\psi, V)$는 값이 법벡터이므로 형식 (3)의 (i)에 의해
$$
\begin{aligned}
&\bar{g}\bigl(\bar{\nabla}_i(\mathbf{B}(\partial_j\psi, V)), Y\bigr) \\
&= -\bar{g}\bigl(\mathbf{B}(\partial_j\psi, V), \mathbf{B}(\partial_i\psi, Y)\bigr)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\bar{g}(\bar{\nabla}_i\bar{\nabla}_jV, Y) = g(\nabla_i\nabla_jV, Y) \\
&\quad - \bar{g}\bigl(\mathbf{B}(\partial_j\psi, V), \mathbf{B}(\partial_i\psi, Y)\bigr)
\end{aligned}
$$
이다. $i$와 $j$를 바꾼 식을 뺀다. 곡률 (3)의 (ii)를 $\bar{M}$으로 가는 사상 $\psi$와 $M$으로 가는 사상 $\psi$에 쓰면
$$
\begin{aligned}
&\bar{g}(\bar{R}(\partial_i\psi, \partial_j\psi)V, Y) \\
&= g(R(\partial_i\psi, \partial_j\psi)V, Y) \\
&\quad - \bar{g}\bigl(\mathbf{B}(\partial_j\psi, V), \mathbf{B}(\partial_i\psi, Y)\bigr) \\
&\quad + \bar{g}\bigl(\mathbf{B}(\partial_i\psi, V), \mathbf{B}(\partial_j\psi, Y)\bigr)
\end{aligned}
$$
이다. $u$에서의 값을 잡고 $v$, $w$를 $\partial_i\psi(u)$의 일차결합으로 적어 더하면, 모든 항이 $v$와 $w$에 대하여 선형이므로 (1)의 식이 나온다.

**(2).** (1)에서 $z = w$, $y = v$로 두면
$$
\begin{aligned}
&g(R(v, w)w, v) \\
&= \bar{g}(\bar{R}(v, w)w, v) \\
&\quad + \bar{g}(\mathbf{B}(v, v), \mathbf{B}(w, w)) \\
&\quad - \bar{g}(\mathbf{B}(v, w), \mathbf{B}(w, v))
\end{aligned}
$$
이다. $\mathbf{B}$는 대칭이다. $A$는 $K_g(v, w)$의 정의의 분모이므로 양수이고(단면곡률의 (1)의 (i)), $g$는 $\bar{g}$를 제한한 것이므로 $K_{\bar{g}}(v, w)$의 분모도 $A$이다. 단면곡률의 정의를 넣는다.

**(3).** $\mathbb{R}^N$에 유도 계량을 주면 $\bar{R} = 0$이다(곡률 (5)의 (ii)).

**(4).** (i) 법공간의 차원은 $n - m = 1$이고 $|\nu|_{\bar{g}} = 1$이므로 모든 법벡터 $\xi$는 $\bar{g}(\xi, \nu)\nu$이다. $\beta$의 성질은 $\mathbf{B}$의 것에서 나온다.

(ii) (2)에 (i)을 넣는다. $\nu$를 바꾸면 $\beta$의 부호가 바뀌고 두 값의 곱은 그대로이다.

(iii) $v = \partial_1\psi(u)$, $w = \partial_2\psi(u)$로 둔다. (2)의 $A$는 $E_\psi G_\psi - F_\psi^2$의 $u$에서의 값이다. $\nu = \nu_\psi(u)$로 두면 형식 (5)의 (ii)에 의해 $\beta(v, v)$, $\beta(v, w)$, $\beta(w, w)$는 차례로 $L_\psi$, $M_\psi$, $N_\psi$의 $u$에서의 값이다. $K_{\bar{g}} = 0$이므로 (2)의 오른쪽은 $L_\psi N_\psi - M_\psi^2$의 $u$에서의 값이다. $A$로 나눈다.
:::

## 예시와 반례

:::example[두 원의 곱은 평평하다]
$M = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에 유도 계량을 줍시다. $\psi(s, t) = (\cos s, \sin s, \cos t, \sin t)$에서 $v = \partial_1\psi$, $w = \partial_2\psi$는 정규직교이고 $\mathbf{B}(v, v) = (-\cos s, -\sin s, 0, 0)$, $\mathbf{B}(w, w) = (0, 0, -\cos t, -\sin t)$, $\mathbf{B}(v, w) = 0$입니다. 두 벡터의 내적이 $0$이므로 (3)에 의해 단면곡률은 모든 점에서 $0$입니다.
:::

:::example[상반공간의 수평면]
상반공간 $\mathsf{U}^3$에 계량 $\bar{g}_x = x_3^{-2}\langle \cdot, \cdot \rangle$을 주고 $M = \{x \in \mathbb{R}^3 : x_3 = 1\}$이라 합시다. $M$에 제한한 계량은 표준내적이므로 $K_g = 0$입니다. $K_{\bar{g}} = -1$이므로([[curvature-examples|곡률의 계산]]의 (3)의 (i)) (4)에 의해 정규직교인 $v$, $w$에서 $\beta(v, v)\beta(w, w) - \beta(v, w)^2 = 1$이어야 합니다. 실제로 크리스토펠 기호를 계산하면 $\bar{\nabla}_i\partial_j\psi$는 $i = j$일 때 $e_3$, 아니면 $0$이므로 $\mathbf{B}(e_1, e_1) = \mathbf{B}(e_2, e_2) = e_3$, $\mathbf{B}(e_1, e_2) = 0$입니다.
:::

:::counterexample[곡률이 같아도 제2 기본 형식이 0 일 필요는 없다]
원기둥 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$에 유도 계량을 줍시다. $(1, 0, 0)$에서 $\mathbf{B}(e_2, e_2) = -e_1$이지만 $\mathbf{B}(e_3, e_3) = \mathbf{B}(e_2, e_3) = 0$이므로 단면곡률은 $0$이고, $\mathbb{R}^3$의 단면곡률과 같습니다.
:::

## 확인 질문

:::check[$m = 1$이면 (1)은 무엇을 말하는가?]
아무것도 새로 말하지 않습니다. $v, w, z, y$가 모두 한 벡터의 실수배이므로 $\mathbf{B}$의 두 항이 지워지고, $R(v, w)z$와 $\bar{R}(v, w)z$는 $v$, $w$가 나란하므로 $0$입니다.
:::

:::check[$\bar{M}$의 단면곡률이 모두 $0$ 이하이고 $M$의 점 $p$에서 어떤 평면의 $K_g$가 양수이면 $\mathbf{B}_p$에 대해 무엇을 알 수 있는가?]
$0$이 아닙니다. (2)에서 정규직교인 $v, w \in \sigma$를 잡으면 $K_g(\sigma) > 0 \ge K_{\bar{g}}(\sigma)$이므로 $\bar{g}(\mathbf{B}(v, v), \mathbf{B}(w, w)) > |\mathbf{B}(v, w)|_{\bar{g}}^2 \ge 0$입니다. 따라서 $\mathbf{B}(v, v)$와 $\mathbf{B}(w, w)$가 모두 $0$이 아닙니다.
:::

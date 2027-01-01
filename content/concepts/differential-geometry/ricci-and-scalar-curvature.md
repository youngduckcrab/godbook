---
title: 리치 곡률과 스칼라 곡률
title_en: "Ricci Curvature and Scalar Curvature"
aliases: ["리치 텐서", "리치 곡률", "스칼라 곡률", "Ricci curvature", "Ricci tensor", "scalar curvature"]
kind: definition
field: differential-geometry
msc: ["53B20"]
level: undergrad
summary: "리만 곡률의 대각합으로 리치 곡률을, 리치 곡률의 대각합으로 스칼라 곡률을 정의한다. 리치 곡률은 한 방향을 품은 평면들의 단면곡률을 더한 것임을 보이고, 상수곡률일 때의 값과 차원이 낮을 때 리치 곡률이 무엇을 정하는지를 계산한다."
requires: [smooth-manifold-in-rn, riemannian-metric, riemann-curvature-tensor, sectional-curvature, determinant-and-trace-of-linear-map, orthonormal-basis, isometry-of-riemannian-manifolds, curvature-tensor-symmetries, inner-product-space, lie-bracket-on-a-manifold, orthonormal-basis-exists]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Other curvatures 소소절과 Low dimensions 소소절 (원고 404–456행)"
    checked: original
    note: "출처는 v를 R_p(X, v)Y로 보내는 사상의 대각합으로 정의하고, R의 부호가 반대여서 값은 이 항목과 같다. 같은 기호 Ric 으로 이차형식을 쓸 때는 Ric_p(X, X)를 n − 1로 나누고, 이 항목에서는 나누지 않는다. 상수곡률일 때의 두 식((4)에 해당한다)이 증명 없이 있다. 2차원의 식과, 3차원에서 리치 곡률이 리만 곡률을 정한다는 말이 있다."
  - ref: bishop-riemannian-geometry
    loc: "6.6 The Ricci Tensor, p.38; 6.7 Ricci Curvature, 6.8 Scalar Curvature, p.39"
    checked: original
    note: "리치 곡률이 v를 품는 평면들의 단면곡률의 합이라는 것과 스칼라 곡률이 두 벡터씩 고른 평면의 단면곡률의 합의 두 배라는 것이 있다."
  - ref: martelli-geometric-topology
    loc: "1.2.7 Curvature, 1.2.8 Scalar curvature, p.20; 1.2.9 Sectional curvature, p.20–21"
    checked: original
    note: "출처는 리만 텐서의 첨자를 줄여 리치 텐서와 스칼라 곡률을 정의하고, 2차원에서 스칼라 곡률이 가우스 곡률의 2배라고 적는다((5)의 (ii)). 단위벡터 v 방향의 리치 곡률이 v를 품는 평면들의 단면곡률의 평균의 n − 1배라는 말과, 3차원에서 리치 곡률이 단면곡률을 정하고 4차원 이상에서는 그렇지 않다는 말이 증명 없이 있다. (5)의 (iii)은 앞부분을 식으로 쓴 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $R$는 $(M, g)$의 [[riemann-curvature-tensor|리만 곡률]], $K_g$는 [[sectional-curvature|단면곡률]]이고 $p \in M$이다. $\operatorname{tr}$은 [[determinant-and-trace-of-linear-map|선형사상의 대각합]]이다. $T_pM$의 [[orthonormal-basis|정규직교 기저]]는 내적 $g_p$에 대한 것이다.

**리치 곡률.** $v, w \in T_pM$에 대하여 $x$를 $R(x, v)w$로 보내는 선형사상 $T_pM \to T_pM$의 대각합을
$$
\operatorname{Ric}_p(v, w)
$$
로 쓴다. 점마다 $\operatorname{Ric}_p : T_pM \times T_pM \to \mathbb{R}$를 주는 $\operatorname{Ric}$을 $(M, g)$의 **리치 곡률**(Ricci curvature)이라 한다.

**스칼라 곡률.** $T_pM$의 정규직교 기저 $b_1, \dots, b_m$에 대하여
$$
\operatorname{scal}(p) = \sum_{i=1}^{m} \operatorname{Ric}_p(b_i, b_i)
$$
로 정한다. 아래 (2)에 의해 이 값은 기저를 고르는 데 따르지 않는다. $\operatorname{scal} : M \to \mathbb{R}$를 $(M, g)$의 **스칼라 곡률**(scalar curvature)이라 한다. 어느 계량의 것인지 밝힐 때는 $\operatorname{Ric}_g$, $\operatorname{scal}_g$로 쓴다.

다음이 성립한다. $b_1, \dots, b_m$은 $T_pM$의 정규직교 기저이다.

1. (리치 곡률의 식) $\operatorname{Ric}_p$는 쌍선형이고 $\operatorname{Ric}_p(v, w) = \operatorname{Ric}_p(w, v)$이며
   $$
   \begin{aligned}
   &\operatorname{Ric}_p(v, w) \\
   &\quad = \sum_{i=1}^{m} g(R(b_i, v)w, b_i)
   \end{aligned}
   $$
   이다. $\psi$가 $M$의 국소 매개화이면 $\psi$의 상에서 $\operatorname{Ric}(\partial_j, \partial_k) = \sum_i R^i_{ijk} \circ \psi^{-1}$이다. $R^l_{ijk}$는 리만 곡률의 (2)의 것이다.
2. (스칼라 곡률의 식) $\operatorname{scal}(p)$는 정규직교 기저를 고르는 데 따르지 않는다. $\psi$가 국소 매개화이면 $\psi$의 상에서
   $$
   \begin{aligned}
   &\operatorname{scal} \\
   &= \sum_{j=1}^{m}\sum_{k=1}^{m} (g^{jk} \circ \psi^{-1}) \operatorname{Ric}(\partial_j, \partial_k)
   \end{aligned}
   $$
   이고, $\operatorname{scal}$은 매끄럽다. $W$가 $M$의 열린집합이고 $X$, $Y$가 $W$ 위의 매끄러운 접벡터장이면 $q$에서의 값이 $\operatorname{Ric}_q(X(q), Y(q))$인 함수도 매끄럽다.
3. (단면곡률로)
   - (i) $m \ge 2$이고 $|v|_g = 1$이며 $b_1 = v$이면
     $$
     \operatorname{Ric}_p(v, v) = \sum_{i=2}^{m} K_g(v, b_i)
     $$
     이다.
   - (ii) $m \ge 2$이면 $\operatorname{scal}(p)$는 $1 \le i < j \le m$인 모든 $(i, j)$에 걸친 $K_g(b_i, b_j)$의 합의 $2$배이다.
   - (iii) $\kappa$가 실수이고 $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) \ge \kappa$이면, 모든 $v \in T_pM$에서 $\operatorname{Ric}_p(v, v) \ge (m - 1)\kappa|v|_g^2$이다. $\ge$를 모두 $\le$로 바꾸어도 된다.
4. (상수곡률) $\kappa$가 실수이고 $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) = \kappa$이면, 모든 $v, w \in T_pM$에서
   $$
   \begin{aligned}
   \operatorname{Ric}_p(v, w) &= (m - 1)\kappa\,g(v, w), \\
   \operatorname{scal}(p) &= m(m - 1)\kappa
   \end{aligned}
   $$
   이다.
5. (낮은 차원)
   - (i) $m = 1$이면 $\operatorname{Ric} = 0$이고 $\operatorname{scal} = 0$이다.
   - (ii) $m = 2$이면 $\operatorname{Ric}_p = K_g(p)g_p$이고 $\operatorname{scal}(p) = 2K_g(p)$이다.
   - (iii) $m = 3$이면
     $$
     \begin{aligned}
     &2K_g(b_1, b_2) \\
     &\quad = \operatorname{Ric}_p(b_1, b_1) \\
     &\qquad + \operatorname{Ric}_p(b_2, b_2) \\
     &\qquad - \operatorname{Ric}_p(b_3, b_3)
     \end{aligned}
     $$
     이다. 따라서 $g_p$와 $\operatorname{Ric}_p$가 모든 평면의 단면곡률과 $R_p$를 정한다.
6. (계량을 바꿀 때)
   - (i) $(M', g')$이 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이면 $\operatorname{Ric}_{g'}(d_pF(v), d_pF(w)) = \operatorname{Ric}_g(v, w)$이고 $\operatorname{scal}_{g'}(F(p)) = \operatorname{scal}_g(p)$이다. 열린집합으로 계량을 제한해도 두 곡률은 그대로이다.
   - (ii) $c > 0$이 실수이면 $\operatorname{Ric}_{cg} = \operatorname{Ric}_g$이고 $\operatorname{scal}_{cg} = c^{-1}\operatorname{scal}_g$이다.
:::

:::english
Let $(M, g)$ be a Riemannian manifold of positive dimension $m$ with Riemann curvature $R$ and sectional curvature $K_g$, and let $p \in M$. Orthonormal bases of $T_pM$ are taken with respect to $g_p$.

**Ricci curvature.** For $v, w \in T_pM$ let $\operatorname{Ric}_p(v, w)$ be the trace of the linear map $T_pM \to T_pM$ sending $x$ to $R(x, v)w$. The assignment $\operatorname{Ric}$ of $\operatorname{Ric}_p : T_pM \times T_pM \to \mathbb{R}$ to each point is the **Ricci curvature** of $(M, g)$.

**Scalar curvature.** For an orthonormal basis $b_1, \dots, b_m$ of $T_pM$ put $\operatorname{scal}(p) = \sum_i \operatorname{Ric}_p(b_i, b_i)$. By (2) the value does not depend on the basis. The function $\operatorname{scal} : M \to \mathbb{R}$ is the **scalar curvature** of $(M, g)$. We write $\operatorname{Ric}_g$ and $\operatorname{scal}_g$ to indicate the metric.

Let $b_1, \dots, b_m$ be an orthonormal basis of $T_pM$.

1. (Formula for the Ricci curvature) $\operatorname{Ric}_p$ is bilinear, $\operatorname{Ric}_p(v, w) = \operatorname{Ric}_p(w, v)$, and $\operatorname{Ric}_p(v, w) = \sum_i g(R(b_i, v)w, b_i)$. For a local parametrization $\psi$, $\operatorname{Ric}(\partial_j, \partial_k) = \sum_i R^i_{ijk} \circ \psi^{-1}$ on the image of $\psi$.
2. (Formula for the scalar curvature) $\operatorname{scal}(p)$ does not depend on the orthonormal basis. For a local parametrization $\psi$, $\operatorname{scal} = \sum_{j,k} (g^{jk} \circ \psi^{-1})\operatorname{Ric}(\partial_j, \partial_k)$ on the image of $\psi$, and $\operatorname{scal}$ is smooth. If $X$, $Y$ are smooth tangent vector fields on an open set $W$ of $M$, the function $q \to \operatorname{Ric}_q(X(q), Y(q))$ is smooth.
3. (In terms of sectional curvature)
   - (i) If $m \ge 2$, $|v|_g = 1$ and $b_1 = v$, then $\operatorname{Ric}_p(v, v) = \sum_{i=2}^{m} K_g(v, b_i)$.
   - (ii) If $m \ge 2$, $\operatorname{scal}(p)$ is twice the sum of $K_g(b_i, b_j)$ over all $(i, j)$ with $1 \le i < j \le m$.
   - (iii) Let $\kappa$ be real. If $K_g(\sigma) \ge \kappa$ for all planes $\sigma$ in $T_pM$, then $\operatorname{Ric}_p(v, v) \ge (m - 1)\kappa|v|_g^2$ for all $v \in T_pM$. The same holds with $\le$ throughout.
4. (Constant curvature) If $K_g(\sigma) = \kappa$ for all planes $\sigma$ in $T_pM$, then $\operatorname{Ric}_p(v, w) = (m - 1)\kappa\,g(v, w)$ for all $v, w \in T_pM$ and $\operatorname{scal}(p) = m(m - 1)\kappa$.
5. (Low dimensions)
   - (i) If $m = 1$, then $\operatorname{Ric} = 0$ and $\operatorname{scal} = 0$.
   - (ii) If $m = 2$, then $\operatorname{Ric}_p = K_g(p)g_p$ and $\operatorname{scal}(p) = 2K_g(p)$.
   - (iii) If $m = 3$, then $2K_g(b_1, b_2) = \operatorname{Ric}_p(b_1, b_1) + \operatorname{Ric}_p(b_2, b_2) - \operatorname{Ric}_p(b_3, b_3)$. Hence $g_p$ and $\operatorname{Ric}_p$ determine the sectional curvatures of all planes and $R_p$.
6. (Changing the metric)
   - (i) If $(M', g')$ is a Riemannian manifold of dimension $m$ and $F : M \to M'$ is a local isometry, then $\operatorname{Ric}_{g'}(d_pF(v), d_pF(w)) = \operatorname{Ric}_g(v, w)$ and $\operatorname{scal}_{g'}(F(p)) = \operatorname{scal}_g(p)$. Restricting the metric to an open subset changes neither curvature.
   - (ii) For real $c > 0$, $\operatorname{Ric}_{cg} = \operatorname{Ric}_g$ and $\operatorname{scal}_{cg} = c^{-1}\operatorname{scal}_g$.
:::

## 직관

단면곡률은 평면마다 수 하나이므로 차원이 높으면 수가 아주 많습니다. 그 가운데 일부를 더해 간추린 것이 리치 곡률입니다. 방향 $v$ 하나를 고르고 $v$를 품으며 서로 수직으로 선 평면 $m - 1$개의 단면곡률을 더합니다. 어떤 수직인 방향들을 골라도 합은 같습니다. 대각합이 기저에 따르지 않기 때문입니다.

한 방향으로 나란히 출발한 측지선들을 생각해 봅시다. 옆으로 벌어지는 정도는 어느 옆을 보느냐에 따라 다릅니다. 리치 곡률은 그 정도를 모든 옆 방향에 걸쳐 모은 값입니다. 스칼라 곡률은 방향까지 모두 더해 점마다 수 하나만 남긴 것입니다.

더하면 정보가 줄어듭니다. 차원이 $2$이면 평면이 하나뿐이라 잃는 것이 없습니다. 차원이 $3$일 때도 리치 곡률에서 단면곡률을 되찾을 수 있습니다. 평면이 세 개, 방향이 세 개여서 연립방정식이 풀리기 때문입니다.

## 증명

:::idea
대각합을 정규직교 기저로 쓰고 곡률의 짝의 대칭을 쓴다. 스칼라 곡률은 $g(Av, w) = \operatorname{Ric}_p(v, w)$인 선형사상 $A$의 대각합이므로 기저에 따르지 않는다.
:::

:::hint
$g(R(b_i, v)w, b_i)$에 짝의 대칭을 쓰고 두 자리씩 부호를 두 번 바꾸어 보라.
:::

:::hint
$m = 3$이면 $K_g(b_1, b_2)$, $K_g(b_1, b_3)$, $K_g(b_2, b_3)$을 미지수로 하여 (3)의 (i)을 세 번 쓰라.
:::

:::proof
"곡률 (n)", "대칭 (n)", "단면 (n)"은 [[riemann-curvature-tensor|리만 곡률]], [[curvature-tensor-symmetries|곡률의 대칭]], [[sectional-curvature|단면곡률]]의 번호이다.

**(1).** 정규직교 기저에 관한 선형사상 $T$의 행렬의 $(i, i)$ 성분은 $g(Tb_i, b_i)$이므로([[orthonormal-basis|정규직교 기저]]의 (4)) 합의 식이 나온다. $R$가 세 자리에서 선형이므로 $\operatorname{Ric}_p$는 쌍선형이다. 대칭 (4), (1), (2)에 의해
$$
\begin{aligned}
g(R(b_i, v)w, b_i) &= g(R(w, b_i)b_i, v) \\
&= g(R(b_i, w)v, b_i)
\end{aligned}
$$
이므로 대칭이다. 기저 $\partial_1, \dots, \partial_m$에 관하여 $x$를 $R(x, \partial_j)\partial_k$로 보내는 사상의 $(i, i)$ 성분은 곡률 (2)에 의해 $R^i_{ijk}$이다.

**(2).** $Av = \sum_i \operatorname{Ric}_p(v, b_i)b_i$로 정한 $A : T_pM \to T_pM$은 선형이고, 모든 $v$, $w$에서 $g(Av, w) = \sum_i \operatorname{Ric}_p(v, b_i)g(b_i, w) = \operatorname{Ric}_p(v, w)$이다. 이 등식을 만족하는 선형사상은 하나뿐이므로([[inner-product-space|내적과 내적공간]]의 (6)) $A$는 기저를 고르는 데 따르지 않는다. $\operatorname{tr} A = \sum_i g(Ab_i, b_i) = \sum_i \operatorname{Ric}_p(b_i, b_i)$이므로 $\operatorname{scal}(p) = \operatorname{tr} A$도 그렇다.

$\psi$의 상에서 $A\partial_j = \sum_l a_{lj}\partial_l$이라 하면 $\operatorname{Ric}(\partial_j, \partial_k) = \sum_l a_{lj}g_{lk}$이고, 역행렬의 성분을 곱해 더하면 $a_{lj} = \sum_k \operatorname{Ric}(\partial_j, \partial_k)g^{kl}$이다. $\operatorname{tr} A = \sum_j a_{jj}$이므로 식이 나온다. 여기서 $g_{lk}$와 $g^{kl}$은 $\psi^{-1}$과 합성한 것이다. $R^i_{ijk}$와 $g^{jk}$가 매끄러우므로(곡률 (2), [[riemannian-metric|리만 계량]]의 (2)의 (i)) $\operatorname{scal}$은 매끄럽다. $X = \sum_j x_j\partial_j$, $Y = \sum_k y_k\partial_k$이면 $\operatorname{Ric}(X, Y) = \sum_{j,k} x_jy_k\operatorname{Ric}(\partial_j, \partial_k)$이고 $x_j$, $y_k$는 매끄럽다([[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 (5)).

**(3).** (i) (1)에서 $i = 1$인 항은 $R(v, v) = 0$이므로 $0$이다. $i \ge 2$이면 $b_i$와 $v$는 정규직교이므로 단면 (1)의 (ii)에 의해 그 항은 $K_g(b_i, v) = K_g(v, b_i)$이다. (ii) (i)을 $v = b_j$마다 써서 더하면 $i \ne j$인 모든 $(i, j)$에 걸친 $K_g(b_i, b_j)$의 합이고, 각 평면이 두 번 나온다.

(iii) 단면 (1)의 (iii)에 의해 모든 $i$에서 $g(R(b_i, v)v, b_i) \ge \kappa(|v|_g^2 - g(b_i, v)^2)$이다. 더하면 (1)과 파스발 항등식(정규직교 기저의 (3)) $\sum_i g(b_i, v)^2 = |v|_g^2$에서
$$
\begin{aligned}
\operatorname{Ric}_p(v, v) &\ge \kappa\bigl(m|v|_g^2 - |v|_g^2\bigr) \\
&= (m - 1)\kappa|v|_g^2
\end{aligned}
$$
이다. $\le$일 때도 같다.

**(4).** 단면 (3)에 의해 $R(b_i, v)w = \kappa(g(v, w)b_i - g(b_i, w)v)$이고
$$
\begin{aligned}
&\operatorname{Ric}_p(v, w) \\
&= \kappa\sum_{i=1}^{m} \bigl(g(v, w) - g(b_i, w)g(v, b_i)\bigr) \\
&= \kappa\bigl(m\,g(v, w) - g(v, w)\bigr)
\end{aligned}
$$
이다. 마지막 등식은 파스발 항등식이다. $v = w = b_i$를 넣어 더하면 $\operatorname{scal}(p) = m(m - 1)\kappa$이다.

**(5).** (i) 곡률 (5)의 (i)에 의해 $R = 0$이다. (ii) 평면이 하나뿐이므로 (4)에 $m = 2$, $\kappa = K_g(p)$를 넣는다. (iii) $k_{ij} = K_g(b_i, b_j)$라 하면 (3)의 (i)에서
$$
\begin{aligned}
\operatorname{Ric}_p(b_1, b_1) &= k_{12} + k_{13}, \\
\operatorname{Ric}_p(b_2, b_2) &= k_{12} + k_{23}, \\
\operatorname{Ric}_p(b_3, b_3) &= k_{13} + k_{23}
\end{aligned}
$$
이다. 앞의 둘을 더하고 셋째를 빼면 된다. $T_pM$의 모든 평면은 정규직교 기저 $b_1, b_2$를 갖고 이것은 $T_pM$의 정규직교 기저로 늘어나므로([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2), (3)) 모든 평면의 단면곡률이 정해지고, 단면 (2)에 의해 $R_p$가 정해진다.

**(6).** (i) $d_pF(b_1), \dots, d_pF(b_m)$은 $T_{F(p)}M'$의 정규직교 기저이다. 곡률 (4)의 (iii)과 계량의 보존에 의해 (1)의 합의 항이 서로 같다. 제한한 계량은 곡률 (4)의 (i)에서 나온다. (ii) 곡률 (4)의 (ii)에 의해 $R$가 같고 대각합은 계량을 쓰지 않으므로 $\operatorname{Ric}_{cg} = \operatorname{Ric}_g$이다. $c^{-1/2}b_1, \dots, c^{-1/2}b_m$이 $cg$에 대한 정규직교 기저이므로 $\operatorname{scal}_{cg} = c^{-1}\operatorname{scal}_g$이다.
:::

## 예시와 반례

:::example[구면에 직선을 곱한 공간]
점 $p$에서 정규직교 기저 $b_1, b_2, b_3$가 있어 $K_g(b_1, b_2) = 1$이고 $K_g(b_1, b_3) = K_g(b_2, b_3) = 0$이라 합시다. $b_1, b_2$가 구면 쪽, $b_3$가 직선 쪽인 경우입니다. 리치 곡률은 $b_1$과 $b_2$ 방향에서 $1$, $b_3$ 방향에서 $0$이고 스칼라 곡률은 $2$입니다. (5)의 (iii)에 넣으면 $(1 + 1 - 0)/2 = 1$, $(1 + 0 - 1)/2 = 0$으로 단면곡률이 돌아옵니다.
:::

:::example[구면을 키울 때]
상수곡률 $1$인 $m$차원 공간의 계량에 $c = r^2$을 곱하면 단면곡률은 $r^{-2}$이 되고 스칼라 곡률은 $m(m - 1)r^{-2}$이 됩니다. 리치 곡률은 그대로 $(m - 1)g$이지만, 새 계량 $r^2g$로 쓰면 $(m - 1)r^{-2} \cdot r^2g$입니다. 새 단위벡터를 넣으면 $(m - 1)r^{-2}$이 나옵니다.
:::

:::counterexample[리치 곡률이 양수여도 단면곡률이 모두 양수인 것은 아니다]
단위구면 둘을 곱한 $4$차원 공간을 봅시다. 정규직교 기저 $b_1, b_2, b_3, b_4$에서 $b_1, b_2$가 앞 구면 쪽, $b_3, b_4$가 뒤 구면 쪽이면 $K_g(b_1, b_2) = K_g(b_3, b_4) = 1$이고 나머지 네 평면에서는 $0$입니다. 리치 곡률은 네 방향에서 모두 $1$입니다. 섞인 평면의 $0$은 더하면서 가려집니다. (3)의 (iii)의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[스칼라 곡률이 0이어도 평평하지 않다]
단위구면에 상수곡률 $-1$인 $2$차원 공간을 곱하면, 위와 같은 기저에서 $K_g(b_1, b_2) = 1$, $K_g(b_3, b_4) = -1$이고 나머지는 $0$입니다. 스칼라 곡률은 $2(1 - 1) = 0$이지만 리만 곡률은 $0$이 아닙니다. 차원이 $2$이면 $\operatorname{scal} = 2K_g$이므로 이런 일이 없습니다.
:::

## 확인 질문

:::check[$\operatorname{Ric}_p(v, v)$만 모든 $v$에서 알면 $\operatorname{Ric}_p$를 알 수 있는가?]
예. 대칭인 쌍선형 함수이므로 $2\operatorname{Ric}_p(v, w) = \operatorname{Ric}_p(v + w, v + w) - \operatorname{Ric}_p(v, v) - \operatorname{Ric}_p(w, w)$입니다. 그래서 방향마다의 값만 말해도 됩니다.
:::

:::check[$m = 2$인 곡면에서 $\operatorname{Ric}_p(v, v)$는 단위벡터 $v$의 방향에 따라 달라지는가?]
아닙니다. (5)의 (ii)에 의해 늘 $K_g(p)$입니다. $v$를 품는 평면은 접평면 하나뿐이기 때문입니다.
:::

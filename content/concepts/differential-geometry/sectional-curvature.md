---
title: 단면곡률
title_en: "Sectional Curvature"
aliases: ["상수곡률", "상수 단면곡률", "평면의 곡률", "sectional curvature", "constant sectional curvature", "space of constant curvature"]
kind: theorem
field: differential-geometry
msc: ["53B20"]
level: undergrad
summary: "접공간 안의 평면마다 수 하나를 주는 단면곡률을 정의하고, 이 값이 평면의 기저를 고르는 데 따르지 않는다는 것과 모든 평면의 단면곡률이 리만 곡률을 정한다는 것을 증명한다. 한 점에서 모든 평면의 값이 같을 때의 리만 곡률의 식을 구하고, 공간 안의 곡면에서는 가우스 곡률과 같다는 것을 보인다."
requires: [smooth-manifold-in-rn, riemannian-metric, riemann-curvature-tensor, connection-on-a-manifold, subspace, linear-independence, orthonormal-list, curvature-tensor-symmetries, isometry-of-riemannian-manifolds, riemannian-metric-examples, gauss-and-mean-curvature, cauchy-schwarz-inequality, inner-product-space, smooth-map-on-a-subset, tangent-space-of-a-manifold, levi-civita-connection, gauss-and-codazzi-equations]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Sectional curvature 소소절 (원고 334–402행), Low dimensions 소소절 (원고 441–454행)"
    checked: original
    note: "출처는 기저를 바꾸는 세 가지 변환에서 값이 같다고 적고, 보조정리와 따름정리로 (3)의 두 명제를 증명한다. 출처의 R은 부호가 반대이고 K의 식에서 자리의 순서가 달라 K의 값은 이 항목과 같다. 2차원에서 가우스 곡률과 같다는 것은 출처에 확인하면 된다는 말로 있다."
  - ref: bishop-riemannian-geometry
    loc: "6.4 Sectional Curvature, 식 (7)–(9), Remark 6.6, p.37–38; Corollary 6.17, p.43"
    checked: original
    note: "출처는 준리만 계량까지 다루며 분모가 0인 평면을 뺀다. 여기서는 리만 계량만 다루므로 모든 평면에서 정해진다. Corollary 6.17 은 단면곡률이 곡률 텐서를 정한다는 말이고 (2)에 해당한다. Remark 6.6 은 곡률의 성분이 모든 틀에서 같으면 단면곡률이 한 상수라는 것을 적는다."
  - ref: martelli-geometric-topology
    loc: "1.2.9 Sectional curvature, Definition 1.2.14, p.20–21; 1.2.10 Constant sectional curvature, Remark 1.2.15, p.21"
    checked: original
    note: "출처는 평면을 지수 사상으로 옮긴 곡면의 가우스 곡률로 단면곡률을 정의하므로 이 항목의 정의와 출발점이 다르다. 리만 텐서와 단면곡률이 서로를 정한다는 말과, 계량을 λ배 하면 단면곡률이 1/λ배가 된다는 (4)의 (ii)와 같은 말이 증명 없이 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $|v|_g$는 그 노름, $R$는 $(M, g)$의 [[riemann-curvature-tensor|리만 곡률]]이고 $p \in M$이다. $\mathfrak{X}(W)$는 [[connection-on-a-manifold|접속]]의 것이다. $T_pM$의 **평면**은 차원이 $2$인 [[subspace|부분공간]]이다. $m = 1$이면 평면이 없다.

**단면곡률.** $v, w \in T_pM$이 [[linear-independence|일차독립]]이면
$$
\begin{aligned}
&K_g(v, w) \\
&\quad = \frac{g(R(v, w)w, v)}{|v|_g^2|w|_g^2 - g(v, w)^2}
\end{aligned}
$$
로 정한다. 아래 (1)에 의해 분모는 양수이고, 이 값은 $v$와 $w$가 생성하는 평면 $\sigma$로만 정해진다. 이것을 $\sigma$의 **단면곡률**(sectional curvature)이라 하고 $K_g(\sigma)$로도 쓴다.

**단면곡률에 대한 조건.** $\kappa$가 실수일 때, 모든 $p \in M$과 $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) = \kappa$이면 $(M, g)$의 단면곡률이 $\kappa$로 일정하다, 또는 $(M, g)$가 **상수곡률** $\kappa$를 갖는다고 하고 $K_g = \kappa$로 쓴다. 모든 평면에서 $K_g(\sigma) \le \kappa$이면 $K_g \le \kappa$로 쓰고, $K_g \ge \kappa$도 같다. $m = 1$이면 평면이 없으므로 이 조건들은 모든 실수 $\kappa$에서 성립하는 것으로 본다.

**견줄 식.** $v, w, z \in T_pM$에 대하여
$$
R^0(v, w)z = g(w, z)v - g(v, z)w
$$
로 쓴다.

다음이 성립한다.

1. (평면으로 정해진다)
   - (i) $v, w \in T_pM$이면 $|v|_g^2|w|_g^2 - g(v, w)^2 = g(R^0(v, w)w, v) \ge 0$이고, 이것이 양수인 것은 정확히 $v$, $w$가 일차독립일 때이다.
   - (ii) $v, w$와 $v', w'$이 같은 평면의 기저이면 $K_g(v, w) = K_g(v', w')$이다. $v$, $w$가 [[orthonormal-list|정규직교]]이면 $K_g(v, w) = g(R(v, w)w, v)$이다.
   - (iii) $\kappa$가 실수라 하자. $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) \le \kappa$인 것은 정확히 모든 $v, w \in T_pM$에서
     $$
     \begin{aligned}
     &g(R(v, w)w, v) \\
     &\quad \le \kappa\bigl(|v|_g^2|w|_g^2 - g(v, w)^2\bigr)
     \end{aligned}
     $$
     일 때이다. $\le$를 $\ge$나 $=$로 바꾸어도 된다.
   - (iv) $W$가 $M$의 열린집합이고 $X, Y \in \mathfrak{X}(W)$가 $W$의 모든 점에서 일차독립이면, $q$에서의 값이 $K_g(X(q), Y(q))$인 함수 $W \to \mathbb{R}$는 매끄럽다.
2. (단면곡률이 리만 곡률을 정한다) $T : T_pM \times T_pM \times T_pM \to T_pM$이 세 자리 각각에 대하여 선형이고, $g(T(v, w, z), y)$가 [[curvature-tensor-symmetries|곡률의 대칭]]의 (5)의 곡률형 함수라 하자. 모든 $v, w \in T_pM$에서 $g(T(v, w, w), v) = g(R(v, w)w, v)$이면 모든 $v$, $w$, $z$에서 $T(v, w, z) = R(v, w)z$이다.
3. (평면에 따르지 않을 때) $\kappa$가 실수라 하자. $T_pM$의 모든 평면 $\sigma$에서 $K_g(\sigma) = \kappa$인 것은 정확히 모든 $v, w, z \in T_pM$에서
   $$
   \begin{aligned}
   &R(v, w)z \\
   &\quad = \kappa\bigl(g(w, z)v - g(v, z)w\bigr)
   \end{aligned}
   $$
   일 때이다. $m = 1$이면 둘 다 모든 $\kappa$에서 성립한다.
4. (계량을 바꿀 때)
   - (i) $(M', g')$이 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이면, $T_pM$의 평면 $\sigma$에 대하여 $d_pF(\sigma)$는 $T_{F(p)}M'$의 평면이고 $K_{g'}(d_pF(\sigma)) = K_g(\sigma)$이다. $M$의 열린집합으로 계량을 제한해도 단면곡률은 그대로이다.
   - (ii) $c > 0$이 실수이면 $K_{cg}(\sigma) = c^{-1}K_g(\sigma)$이다.
5. ($m = 2$) $T_pM$의 평면은 $T_pM$ 하나이고, $K_g(p) = K_g(T_pM)$으로 쓴다.
   - (i) $K_g : M \to \mathbb{R}$는 매끄럽고 $R(v, w)z = K_g(p)R^0(v, w)z$이다.
   - (ii) $N = 3$이고 $g$가 [[riemannian-metric-examples|유도 계량]]이며 $\psi : U \to \mathbb{R}^3$이 $M$의 국소 매개화이면, 모든 $u \in U$에서 $K_g(\psi(u))$는 정칙 매개 곡면 $\psi$의 [[gauss-and-mean-curvature|가우스 곡률]] $K_\psi(u)$와 같다.
:::

:::english
Let $(M, g)$ be a Riemannian manifold of positive dimension $m$ with Riemann curvature $R$, and let $p \in M$. A **plane** in $T_pM$ is a two-dimensional subspace; there is none if $m = 1$.

**Sectional curvature.** For linearly independent $v, w \in T_pM$ put $K_g(v, w) = g(R(v, w)w, v) / (|v|_g^2|w|_g^2 - g(v, w)^2)$. By (1) the denominator is positive and the value depends only on the plane $\sigma$ spanned by $v$ and $w$. It is the **sectional curvature** of $\sigma$, also written $K_g(\sigma)$.

**Conditions on the sectional curvature.** For real $\kappa$, if $K_g(\sigma) = \kappa$ for all $p \in M$ and all planes $\sigma$ in $T_pM$, we say that $(M, g)$ has **constant curvature** $\kappa$ and write $K_g = \kappa$. If $K_g(\sigma) \le \kappa$ for all planes we write $K_g \le \kappa$; likewise for $K_g \ge \kappa$. If $m = 1$ there are no planes and these conditions are regarded as true for every real $\kappa$.

**A formula for comparison.** For $v, w, z \in T_pM$ write $R^0(v, w)z = g(w, z)v - g(v, z)w$.

1. (Dependence on the plane)
   - (i) For $v, w \in T_pM$, $|v|_g^2|w|_g^2 - g(v, w)^2 = g(R^0(v, w)w, v) \ge 0$, and this is positive if and only if $v$, $w$ are linearly independent.
   - (ii) If $v, w$ and $v', w'$ are bases of the same plane, then $K_g(v, w) = K_g(v', w')$. If $v$, $w$ are orthonormal, then $K_g(v, w) = g(R(v, w)w, v)$.
   - (iii) For real $\kappa$, $K_g(\sigma) \le \kappa$ for all planes $\sigma$ in $T_pM$ if and only if $g(R(v, w)w, v) \le \kappa(|v|_g^2|w|_g^2 - g(v, w)^2)$ for all $v, w \in T_pM$. The same holds with $\ge$ or $=$ in place of $\le$.
   - (iv) If $W$ is open in $M$ and $X, Y \in \mathfrak{X}(W)$ are linearly independent at every point of $W$, the function $q \to K_g(X(q), Y(q))$ is smooth on $W$.
2. (Sectional curvature determines the Riemann curvature) Let $T : T_pM \times T_pM \times T_pM \to T_pM$ be linear in each slot and let $g(T(v, w, z), y)$ be a curvature-like function. If $g(T(v, w, w), v) = g(R(v, w)w, v)$ for all $v, w \in T_pM$, then $T(v, w, z) = R(v, w)z$ for all $v$, $w$, $z$.
3. (Independence of the plane) For real $\kappa$, $K_g(\sigma) = \kappa$ for all planes $\sigma$ in $T_pM$ if and only if $R(v, w)z = \kappa(g(w, z)v - g(v, z)w)$ for all $v, w, z \in T_pM$. If $m = 1$ both hold for every $\kappa$.
4. (Changing the metric)
   - (i) If $(M', g')$ is a Riemannian manifold of dimension $m$ and $F : M \to M'$ is a local isometry, then for a plane $\sigma$ in $T_pM$ the image $d_pF(\sigma)$ is a plane in $T_{F(p)}M'$ and $K_{g'}(d_pF(\sigma)) = K_g(\sigma)$. Restricting the metric to an open subset of $M$ does not change the sectional curvature.
   - (ii) For real $c > 0$, $K_{cg}(\sigma) = c^{-1}K_g(\sigma)$.
5. ($m = 2$) The only plane in $T_pM$ is $T_pM$ itself, and we write $K_g(p) = K_g(T_pM)$.
   - (i) $K_g : M \to \mathbb{R}$ is smooth and $R(v, w)z = K_g(p)R^0(v, w)z$.
   - (ii) If $N = 3$, $g$ is the induced metric and $\psi : U \to \mathbb{R}^3$ is a local parametrization of $M$, then $K_g(\psi(u))$ equals the Gaussian curvature $K_\psi(u)$ of the regular parametrized surface $\psi$ for all $u \in U$.
:::

## 직관

곡면에서는 굽은 정도가 점마다 수 하나였습니다. 차원이 높으면 어느 쪽을 보느냐에 따라 굽은 정도가 다릅니다. 둥근 구면에 직선을 곱한 공간을 떠올려 봅시다. 구면 쪽으로 펼쳐진 평면을 보면 굽어 있고, 직선을 품은 평면을 보면 원기둥처럼 평평합니다. 그래서 점마다 수 하나가 아니라 평면마다 수 하나를 줍니다.

$g(R(v, w)w, v)$는 $v$와 $w$로 만든 작은 네모를 돌 때 $w$가 $v$ 쪽으로 얼마나 틀어지는지를 잽니다. $v$와 $w$를 길게 잡으면 이 값도 커지므로 네모의 넓이의 제곱으로 나눕니다. 그러면 네모의 모양은 사라지고 네모가 놓인 평면만 남습니다.

(2)는 평면마다의 수를 모두 모으면 잃어버린 정보가 없다는 말입니다. (3)은 어느 쪽을 보아도 똑같이 굽은 점에서는 리만 곡률이 수 하나와 계량만으로 적힌다는 말입니다. 이런 점에서 $R(v, w)$는 평면 안에서의 작은 회전에 $\kappa$를 곱한 것입니다.

차원이 $1$이면 평면이 없습니다. 곡선은 자기 안에서는 굽은 것을 느낄 수 없고, 단면곡률에 대한 조건은 아무것도 요구하지 않습니다.

## 증명

:::idea
분자와 분모는 모두 곡률형 함수 $S$의 $S(v, w, w, v)$ 꼴이다. 이런 값은 기저를 바꾸면 행렬식의 제곱만큼 곱해지므로 몫은 그대로이다. (2)와 (3)은 두 곡률형 함수의 차에 곡률의 대칭의 (5)를 쓴다.
:::

:::hint
$v' = av + bw$, $w' = cv + dw$를 $S(v', w', w', v')$에 넣고 (가), (나)만으로 정리해 보라.
:::

:::hint
(5)의 (ii)에서는 $g(R(\partial_1, \partial_2)\partial_2, \partial_1)$을 좌표의 식으로 쓰고 가우스 방정식 네 개 가운데 둘과 견주라.
:::

:::proof
"대칭 (n)"은 [[curvature-tensor-symmetries|곡률의 대칭]]의 번호이다. $T_pM$ 위의 네 자리 함수
$$
\begin{aligned}
S_1(v, w, z, y) &= g(R(v, w)z, y), \\
S_0(v, w, z, y) &= g(R^0(v, w)z, y) \\
&= g(w, z)g(v, y) \\
&\quad - g(v, z)g(w, y)
\end{aligned}
$$
를 생각한다. 둘 다 곡률형 함수이다. $S_1$은 대칭 (5)에서 보았다. $S_0$는 네 자리에서 선형이고, $v$와 $w$를 바꾸거나 $z$와 $y$를 바꾸면 두 항이 자리를 바꾸므로 (가)와 (나)가 성립한다. (다)의 왼쪽은
$$
\begin{aligned}
&g(w, z)g(v, y) - g(v, z)g(w, y) \\
&\quad + g(z, v)g(w, y) - g(w, v)g(z, y) \\
&\quad + g(v, w)g(z, y) - g(z, w)g(v, y)
\end{aligned}
$$
이고 이것은 $0$이다. 또 $S_0(v, w, w, v) = |v|_g^2|w|_g^2 - g(v, w)^2$이다.

**(1).** (i) 내적공간 $(T_pM, g_p)$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 (3)이다.

(ii) $v' = av + bw$, $w' = cv + dw$이고 $a, b, c, d$가 실수라 하자. $S$가 곡률형 함수이면 (가)에 의해 $S(v', w', z, y) = (ad - bc)S(v, w, z, y)$이다. (나)에 의해 뒤의 두 자리에서도 같으므로
$$
\begin{aligned}
&S(v', w', w', v') \\
&= (ad - bc)S(v, w, w', v') \\
&= (ad - bc)^2S(v, w, w, v)
\end{aligned}
$$
이다. 둘 다 같은 평면의 기저이면 (i)에서 $S_0(v', w', w', v') > 0$이므로 $ad - bc \ne 0$이다. $S_1$과 $S_0$에 쓴 두 식을 나누면 몫이 같다. 정규직교이면 분모가 $1$이다.

(iii) $v$, $w$가 일차독립이면 $K_g(\sigma)$의 정의에 양수인 분모를 곱한 것이다. 일차종속이면 한쪽이 다른 쪽의 실수배이므로 대칭 (1), (2)에 의해 $g(R(v, w)w, v) = 0$이고, (i)에 의해 오른쪽도 $0$이어서 늘 성립한다.

(iv) 리만 곡률의 정의에 의해 $R(X, Y)Y \in \mathfrak{X}(W)$이고, 벡터장의 내적은 매끄럽다([[riemannian-metric|리만 계량]]의 (3)의 (iii)). 분모는 $0$이 아니므로 몫도 매끄럽다.

**(2).** $S(v, w, z, y) = g(T(v, w, z) - R(v, w)z, y)$는 두 곡률형 함수의 차이므로 곡률형 함수이고, 가정에 의해 모든 $S(v, w, w, v)$가 $0$이다. 대칭 (5)의 (ii)에 의해 $S = 0$이다. 모든 $y$와의 내적이 $0$인 벡터는 $0$이다([[inner-product-space|내적과 내적공간]]의 (5)).

**(3).** $T(v, w, z) = \kappa R^0(v, w)z$라 하면 $g(T(v, w, z), y) = \kappa S_0(v, w, z, y)$는 곡률형 함수이다. 모든 평면에서 $K_g(\sigma) = \kappa$이면 (1)의 (iii)에 의해 모든 $v$, $w$에서 $g(R(v, w)w, v) = \kappa S_0(v, w, w, v)$이므로 (2)에 의해 $R(v, w)z = \kappa R^0(v, w)z$이다. 거꾸로 이 식에서 $z = w$로 놓고 $v$와 내적하면 (1)의 (iii)의 등식이 나온다. $m = 1$이면 앞의 조건은 늘 성립하므로 뒤의 조건도 늘 성립한다.

**(4).** (i) $d_pF$는 계량을 보존하므로 단사이고 평면을 평면으로 보낸다. 리만 곡률의 (4)의 (iii)에 의해
$$
\begin{aligned}
&g'\bigl(R'(d_pF(v), d_pF(w))\,d_pF(w), \\
&\qquad d_pF(v)\bigr) \\
&= g'\bigl(d_pF(R(v, w)w), d_pF(v)\bigr) \\
&= g(R(v, w)w, v)
\end{aligned}
$$
이고 분모도 같다. 제한한 계량은 리만 곡률의 (4)의 (i)에서 나온다. (ii) 리만 곡률의 (4)의 (ii)에 의해 $R$는 그대로이므로 분자는 $c$배, 분모는 $c^2$배가 된다.

**(5).** (i) 점 $p$에서 모든 평면의 단면곡률이 $K_g(p)$이므로 식은 (3)이다. $\psi$가 국소 매개화이면 $\psi$의 상에서 $K_g(q) = K_g(\partial_1(q), \partial_2(q))$이므로 (1)의 (iv)에 의해 매끄럽다. 매끄러운 것은 점마다 가까이에서 확인하면 된다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)).

(ii) $\psi$는 매끄러운 정칙 매개 곡면이다([[tangent-space-of-a-manifold|다양체의 접공간]]의 (7)). $u$에서의 값을 생각하고, $\psi$의 제1 기본 형식의 계수를 $E_\psi = g_{11}$, $F_\psi = g_{12}$, $G_\psi = g_{22}$로 쓴다. 이 기호들은 이 증명에서만 쓴다. 레비치비타 접속의 크리스토펠 기호는 곡면론의 것과 같다([[levi-civita-connection|레비치비타 접속]]의 (6)의 (ii)). 리만 곡률의 (2)에서
$$
\begin{aligned}
R^1_{122} &= \partial_1\Gamma^1_{22} - \partial_2\Gamma^1_{12} \\
&\quad + \Gamma^1_{22}\Gamma^1_{11} + \Gamma^2_{22}\Gamma^1_{12} \\
&\quad - \Gamma^1_{12}\Gamma^1_{21} - \Gamma^2_{12}\Gamma^1_{22}, \\
R^2_{122} &= \partial_1\Gamma^2_{22} - \partial_2\Gamma^2_{12} \\
&\quad + \Gamma^1_{22}\Gamma^2_{11} + \Gamma^2_{22}\Gamma^2_{12} \\
&\quad - \Gamma^1_{12}\Gamma^2_{21} - \Gamma^2_{12}\Gamma^2_{22}
\end{aligned}
$$
이다. $\Gamma^k_{12} = \Gamma^k_{21}$이므로 [[gauss-and-codazzi-equations|가우스 방정식과 코다치 방정식]]의 (1)의 넷째 식에 의해 $R^1_{122} = G_\psi K_\psi$이고, 셋째 식에 의해 $R^2_{122} = -F_\psi K_\psi$이다. 따라서
$$
\begin{aligned}
&g(R(\partial_1, \partial_2)\partial_2, \partial_1) \\
&= R^1_{122}E_\psi + R^2_{122}F_\psi \\
&= (E_\psi G_\psi - F_\psi^2)K_\psi
\end{aligned}
$$
이고, 이것을 $|\partial_1|_g^2|\partial_2|_g^2 - g(\partial_1, \partial_2)^2 = E_\psi G_\psi - F_\psi^2$으로 나누면 된다.
:::

## 예시와 반례

:::example[구면과 안장]
$\mathbb{R}^3$의 단위구면에 유도 계량을 주면 가우스 곡률이 $1$이므로([[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (ii)) 단면곡률도 $1$입니다. 부호의 약속이 달라도 구면의 단면곡률이 양수가 되도록 식을 적습니다. 안장 $x_3 = x_1x_2$의 원점에서는 $-1$입니다. 평면에서는 $0$입니다.
:::

:::example[구면을 키우기]
단위구면의 유도 계량 $g$에 $c = 4$를 곱하면 단면곡률은 $1/4$입니다. 반지름이 $2$인 구면과 같습니다. $x$를 $2x$로 보내는 사상이 $(\mathbb{S}^2, 4g)$에서 반지름이 $2$인 구면으로 가는 리만 등거리사상이기 때문입니다.
:::

:::counterexample[좌표 평면의 값만으로는 모자란다]
(2)의 가정을 정규직교 기저 $b_1, b_2, b_3$의 좌표 평면 셋에서만 요구하면 결론이 나오지 않습니다. $M = \mathbb{R}^3$에 유도 계량을 주면 $R = 0$입니다. $h(v, w) = v_2w_3 + v_3w_2$라 하고
$$
\begin{aligned}
&T(v, w, z) = h(w, z)v + \langle w, z \rangle\hat{v} \\
&\quad - h(v, z)w - \langle v, z \rangle\hat{w}, \\
&\hat{v} = (0, v_3, v_2)
\end{aligned}
$$
로 정하면 $\langle T(v, w, z), y \rangle$는 곡률형 함수입니다. $i \ne j$이면 $\langle T(e_i, e_j, e_j), e_i \rangle = h(e_j, e_j) + h(e_i, e_i) = 0$입니다. 그러나 $w = e_2 + e_3$이면 $\langle T(e_1, w, w), e_1 \rangle = h(w, w) = 2$입니다. 기울어진 평면까지 보아야 합니다.
:::

:::counterexample[단면곡률이 음이 아닌 것과 상수인 것은 다르다]
구면에 직선을 곱한 공간에서는 한 점에서도 평면에 따라 값이 $0$이기도 하고 $1$이기도 합니다. 이때는 (3)의 식이 어떤 $\kappa$로도 성립하지 않습니다. (3)은 한 점의 모든 평면에서 값이 같을 때의 식입니다.
:::

## 확인 질문

:::check[상수곡률 $\kappa$이고 $v$가 단위벡터이며 $w$가 $v$에 수직이면 $R(w, v)v$는 무엇인가?]
$\kappa w$입니다. (3)에서 $R(w, v)v = \kappa(g(v, v)w - g(w, v)v) = \kappa w$입니다. $w$가 단위벡터가 아니어도 되고 $0$이어도 됩니다.
:::

:::check[$K_g \le 0$인 것을 벡터 $v$, $w$가 일차독립인지 따지지 않고 적을 수 있는가?]
예. (1)의 (iii)에 $\kappa = 0$을 넣으면 모든 점의 모든 $v$, $w$에서 $g(R(v, w)w, v) \le 0$이라는 조건입니다. $m = 1$이면 왼쪽이 늘 $0$이므로 늘 성립하고, 이것은 평면이 없을 때의 약속과 맞습니다.
:::

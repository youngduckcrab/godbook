---
title: 볼록집합의 뿔 작용소
title_en: The Cone Operator on Convex Sets
aliases: [뿔 작용소, 별 모양 집합의 특이 호몰로지, cone operator, cone construction, homology of a star-shaped set]
kind: lemma
proof: full
field: algebraic-topology
msc: ["55N10", "55U15"]
level: grad
summary: 한 점으로 줄어드는 공간의 특이 단체마다 그 점을 꼭짓점으로 더한 뿔을 만든다. 뿔의 경계는 처음 단체에서 경계의 뿔을 뺀 것이고, 따라서 축약 호몰로지가 모두 0이며 순환을 경계로 쓰는 사슬이 식으로 정해진다. 볼록집합에서는 뿔이 아핀 단체를 아핀 단체로 보낸다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, homotopy-of-maps, convex-set, realization-of-a-simplex-is-contractible, product-of-compact-spaces, closed-interval-is-compact, metric-space-is-hausdorff, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, deformation-retraction, maps-into-a-product]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "5 Homotopy, star-shaped regions, Definition 5.13, Proposition 5.14, p. 16; 12 Subdivision, p. 33"
    checked: original
    note: "출처는 ℝⁿ 의 별 모양 집합에서 같은 식으로 뿔을 만들고 경계의 식을 적는다. 이 항목은 한 점으로 줄어드는 호모토피가 주어진 공간으로 넓혀 적는다. 출처는 t₀ = 1 일 때에 대하여 'this isn’t defined, but it doesn’t matter since we are multiplying by 1 − t0'라고 적는다. 이 항목의 (1)은 몫사상으로 꼭짓점에서의 연속을 보인다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:1167–1399 (The cone construction on simplicial simplices), 1248 (simplicial_cone), 1316 (chain_boundary_simplicial_cone), 1370 (chain_map_simplicial_cone)"
    checked: original
    note: "출처의 뿔은 아핀 단체의 일차결합에서만 정의된다. 1316 행이 (2)를, 1370 행이 (5)를 아핀 단체에서 말한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. $\Delta^p$, 꼭짓점 $v_i$, 면 사상 $\delta^p_i$, 아핀 단체 $[w_0, \dots, w_p]$, 특이 사슬과 $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $\varepsilon$과 $\tilde{H}_p(X; R)$는 [[singular-homology|특이 호몰로지]]의 것이다. 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것, 볼록집합은 [[convex-set|볼록집합]]의 것이다.

**한 점으로 줄이기.** $W$가 위상공간이고 $b \in W$라 하자. $i_W$에서 모든 값이 $b$인 상수함수로의 호모토피 $F : W \times [0, 1] \to W$를 이 항목에서 $W$를 $b$로 줄이는 호모토피라 한다. 곧 $F$는 연속이고 모든 $x \in W$에서 $F(x, 0) = x$, $F(x, 1) = b$이다.

**뿔 작용소.** $F$가 $W$를 $b$로 줄이는 호모토피이고 $p \ge 0$, $\sigma \in \operatorname{Sing}_p(W)$라 하자. $\Delta^{p+1}$의 점 $(r, (1 - r)s_0, \dots, (1 - r)s_p)$를 $s \in \Delta^p$, $r \in [0, 1]$에 대하여 $(r, (1 - r)s)$로 쓴다. 모든 $s \in \Delta^p$와 $r \in [0, 1]$에서
$$
\operatorname{cone}_F(\sigma)\bigl(r, (1 - r)s\bigr) = F(\sigma(s), r)
$$
인 함수 $\operatorname{cone}_F(\sigma) : \Delta^{p+1} \to W$를 $\sigma$의 **뿔**(cone)이라 한다. 아래 (1)에 의해 이런 함수가 정확히 하나 있고 특이 $(p + 1)$-단체이다. $\sigma$를 $\operatorname{cone}_F(\sigma)$로 보내는 $R$-준동형을 $\operatorname{cone}_F : C_p(W; R) \to C_{p+1}(W; R)$로 쓰고 **뿔 작용소**라 한다.

**별 모양 집합.** $W$가 $\mathbb{R}^N$($N$은 자연수)이나 $\mathbb{R}$의 부분집합이고 $b \in W$이며 모든 $x \in W$와 $r \in [0, 1]$에서 $(1 - r)x + rb \in W$이면 $W$가 $b$에 대하여 **별 모양**(star-shaped)이라 한다. 이때 $F(x, r) = (1 - r)x + rb$로 정한 뿔 작용소를 $\operatorname{cone}_b$로 쓴다. 공집합이 아닌 볼록집합은 그 모든 점에 대하여 별 모양이다.

다음이 성립한다. $F$는 $W$를 $b$로 줄이는 호모토피이고 $p \ge 0$이다.

1. (뜻이 있다) $\operatorname{cone}_F(\sigma)$는 하나로 정해지고 연속이다. $W$가 $b$에 대하여 별 모양이면 위의 $F$는 $W$를 $b$로 줄이는 호모토피이고, $t_0 < 1$인 $t \in \Delta^{p+1}$에서
   $$
   \begin{aligned}
   &\operatorname{cone}_b(\sigma)(t) \\
   &= t_0 b + (1 - t_0)\,\sigma(s), \\
   &s = \Bigl(\frac{t_1}{1 - t_0}, \dots, \frac{t_{p+1}}{1 - t_0}\Bigr)
   \end{aligned}
   $$
   이며 $\operatorname{cone}_b(\sigma)(v_0) = b$이다.
2. (뿔의 경계) $c \in C_p(W; R)$이면
   $$
   \begin{aligned}
   &\partial \operatorname{cone}_F(c) \\
   &= \begin{cases} c - \operatorname{cone}_F(\partial c) & (p \ge 1) \\ c - \varepsilon(c)\,b & (p = 0) \end{cases}
   \end{aligned}
   $$
   이다.
3. (순환은 경계이다) $p \ge 1$이고 $\partial c = 0$이거나, $p = 0$이고 $\varepsilon(c) = 0$이면 $c = \partial \operatorname{cone}_F(c)$이다. 따라서 모든 정수 $q$에서 $\tilde{H}_q(W; R)$는 영가군이다.
4. (아핀 단체) $W$가 $\mathbb{R}^N$이나 $\mathbb{R}$의 볼록집합이고 $b, w_0, \dots, w_p \in W$이면 $\operatorname{cone}_b([w_0, \dots, w_p]) = [b, w_0, \dots, w_p]$이다.
5. (자연성) $F'$이 위상공간 $W'$을 $b'$으로 줄이는 호모토피이고 $L : W \to W'$이 연속이며 모든 $x \in W$, $r \in [0, 1]$에서 $L(F(x, r)) = F'(L(x), r)$이면 $L_\sharp \circ \operatorname{cone}_F = \operatorname{cone}_{F'} \circ L_\sharp$이다. 특히 $W$와 $W'$이 각각 $b$와 $L(b)$에 대하여 별 모양이고, 모든 $x \in W$, $r \in [0, 1]$에서 $L((1 - r)x + rb) = (1 - r)L(x) + rL(b)$이면 $L_\sharp \circ \operatorname{cone}_b = \operatorname{cone}_{L(b)} \circ L_\sharp$이다.
6. (곱) $F$와 $F'$이 각각 $W$를 $b$로, $W'$을 $b'$으로 줄이는 호모토피이면 $((x, x'), r)$을 $(F(x, r), F'(x', r))$로 보내는 함수는 $W \times W'$을 $(b, b')$으로 줄이는 호모토피이다.
:::

:::english
Let $R$ be a commutative ring with identity.

**Contracting to a point.** Let $W$ be a topological space and $b \in W$. In this entry a homotopy $F : W \times [0, 1] \to W$ from $i_W$ to the constant map with value $b$ is called a homotopy contracting $W$ to $b$. That is, $F$ is continuous, and $F(x, 0) = x$ and $F(x, 1) = b$ for all $x \in W$.

**The cone operator.** Let $F$ be a homotopy contracting $W$ to $b$, $p \ge 0$ and $\sigma \in \operatorname{Sing}_p(W)$. For $s \in \Delta^p$ and $r \in [0, 1]$ write $(r, (1 - r)s)$ for the point $(r, (1 - r)s_0, \dots, (1 - r)s_p)$ of $\Delta^{p+1}$. The map $\operatorname{cone}_F(\sigma) : \Delta^{p+1} \to W$ with $\operatorname{cone}_F(\sigma)(r, (1 - r)s) = F(\sigma(s), r)$ for all $s \in \Delta^p$ and $r \in [0, 1]$ is the **cone** of $\sigma$. By 1 below there is exactly one such map, and it is a singular $(p+1)$-simplex. The $R$-homomorphism $\operatorname{cone}_F : C_p(W; R) \to C_{p+1}(W; R)$ sending $\sigma$ to $\operatorname{cone}_F(\sigma)$ is the **cone operator**.

**Star-shaped sets.** Let $W$ be a subset of $\mathbb{R}^N$ ($N$ a natural number) or of $\mathbb{R}$, and $b \in W$. If $(1 - r)x + rb \in W$ for all $x \in W$ and $r \in [0, 1]$, then $W$ is **star-shaped** with respect to $b$. The cone operator for $F(x, r) = (1 - r)x + rb$ is then written $\operatorname{cone}_b$. A nonempty convex set is star-shaped with respect to each of its points.

The following hold, where $F$ is a homotopy contracting $W$ to $b$ and $p \ge 0$.

1. (Well defined) $\operatorname{cone}_F(\sigma)$ is uniquely determined and continuous. If $W$ is star-shaped with respect to $b$, the $F$ above is a homotopy contracting $W$ to $b$, and $\operatorname{cone}_b(\sigma)(t) = t_0 b + (1 - t_0)\,\sigma(s)$ with $s = \bigl(\frac{t_1}{1 - t_0}, \dots, \frac{t_{p+1}}{1 - t_0}\bigr)$ for $t \in \Delta^{p+1}$ with $t_0 < 1$, while $\operatorname{cone}_b(\sigma)(v_0) = b$.
2. (Boundary of a cone) For $c \in C_p(W; R)$, $\partial \operatorname{cone}_F(c)$ equals $c - \operatorname{cone}_F(\partial c)$ if $p \ge 1$ and $c - \varepsilon(c)\,b$ if $p = 0$.
3. (Cycles are boundaries) If $p \ge 1$ and $\partial c = 0$, or $p = 0$ and $\varepsilon(c) = 0$, then $c = \partial \operatorname{cone}_F(c)$. Hence $\tilde{H}_q(W; R)$ is zero for every integer $q$.
4. (Affine simplices) If $W$ is a convex subset of $\mathbb{R}^N$ or of $\mathbb{R}$ and $b, w_0, \dots, w_p \in W$, then $\operatorname{cone}_b([w_0, \dots, w_p]) = [b, w_0, \dots, w_p]$.
5. (Naturality) If $F'$ is a homotopy contracting a topological space $W'$ to $b'$ and $L : W \to W'$ is continuous with $L(F(x, r)) = F'(L(x), r)$ for all $x \in W$, $r \in [0, 1]$, then $L_\sharp \circ \operatorname{cone}_F = \operatorname{cone}_{F'} \circ L_\sharp$. In particular, if $W$ and $W'$ are star-shaped with respect to $b$ and $L(b)$ and $L((1 - r)x + rb) = (1 - r)L(x) + rL(b)$ for all $x \in W$, $r \in [0, 1]$, then $L_\sharp \circ \operatorname{cone}_b = \operatorname{cone}_{L(b)} \circ L_\sharp$.
6. (Products) If $F$ and $F'$ are homotopies contracting $W$ to $b$ and $W'$ to $b'$, the map sending $((x, x'), r)$ to $(F(x, r), F'(x', r))$ is a homotopy contracting $W \times W'$ to $(b, b')$.
:::

## 직관

단체 $\sigma$가 놓인 바닥 위에 꼭짓점 $b$를 두고, 바닥의 점마다 $b$까지 이어지는 길을 따라가면 차원이 하나 높은 단체가 됩니다. 이 뿔의 겉면은 바닥 $\sigma$와, $\sigma$의 면들 위에 세운 옆면입니다. (2)가 그 말입니다. $\sigma$에 둘레가 없으면 옆면도 없으므로 바닥이 뿔의 겉면 전부이고, 순환은 경계가 됩니다.

이 강의에서 뿔을 자주 쓰는 까닭은 "경계가 되는 사슬이 있다"에서 멈추지 않고 **어느 사슬인지 식으로 준다**는 데 있습니다. 순환 하나하나에 대하여 경계가 되는 사슬을 고르려 하면 무한히 많은 고르기를 해야 하는 자리가 생깁니다. $\operatorname{cone}_F$는 한 번 정해 두면 모든 순환에 같은 식으로 답하고, 게다가 준동형입니다.

단체 호몰로지의 [[cone-is-acyclic|뿔 연산자]]와 생각은 같습니다. 거기서는 새 꼭짓점을 단체의 목록에 더했고, 여기서는 $b$로 가는 길을 공간 안에서 실제로 그립니다.

## 증명

:::idea
$(s, r)$을 $(r, (1 - r)s)$로 보내는 함수 $\Delta^p \times [0, 1] \to \Delta^{p+1}$은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사이므로 몫사상이다. 그래서 뿔의 연속은 $F(\sigma(s), r)$의 연속에서 나온다. 경계는 면마다 $r$과 $s$로 적어 계산한다.
:::

:::hint
$(r, (1 - r)s) = (r', (1 - r')s')$이고 $r < 1$이면 $s = s'$입니까? $r = 1$이면 $F(\sigma(s), r)$은 $s$에 따라 달라집니까?
:::

:::hint
$i \ge 1$일 때 $\delta^{p+1}_i(r, (1 - r)s)$를 $(r, (1 - r)s')$ 꼴로 쓰면 $s'$은 무엇입니까?
:::

:::proof
**(1).** $q(s, r) = (r, (1 - r)s)$로 정한 $q : \Delta^p \times [0, 1] \to \Delta^{p+1}$을 생각한다. 값의 좌표는 $0$ 이상이고 합은 $r + (1 - r) = 1$이다. $q$는 전사이다. $t \in \Delta^{p+1}$에서 $t_0 < 1$이면 $r = t_0$, $s_k = t_{k+1}/(1 - t_0)$로 두고, $t_0 = 1$이면 $r = 1$과 아무 $s$를 잡는다. $q(s, r) = q(s', r')$이면 $r = r'$이고, $r < 1$이면 $s = s'$이며, $r = 1$이면 $F(\sigma(s), 1) = b = F(\sigma(s'), 1)$이다. 그러므로 $g \circ q = F(\sigma(\cdot), \cdot)$인 함수 $g : \Delta^{p+1} \to W$가 정확히 하나 있다. 이것이 $\operatorname{cone}_F(\sigma)$이다.

$q$는 연속이다. $q(s, r) = (1 - r)\delta^{p+1}_0(s) + r v_0$이고, $\Delta^{p+1}$은 볼록이므로 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (1)에 의해 $(x, r)$을 $(1 - r)x + rv_0$으로 보내는 함수 $\Delta^{p+1} \times [0, 1] \to \Delta^{p+1}$은 연속이며, 연속사상의 호모토피의 (4)에 의해 $x = \delta^{p+1}_0(s)$를 넣은 것도 연속이다. $\Delta^p \times [0, 1]$은 [[product-of-compact-spaces|콤팩트 공간의 곱]]으로 콤팩트하고([[closed-interval-is-compact|닫힌구간]]도 콤팩트하다) $\Delta^{p+1}$은 [[metric-space-is-hausdorff|거리공간이므로 하우스도르프]]이다. 따라서 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사]]의 (3)에 의해 $q$는 몫사상이다. $F(\sigma(s), r)$은 연속사상의 호모토피의 (4)에 의해 $(s, r)$의 연속함수이므로 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (1)에 의해 $\operatorname{cone}_F(\sigma)$는 연속이다.

$W$가 $b$에 대하여 별 모양이면 $W \subseteq \mathbb{R}^N$일 때 볼록집합과 단체의 실현은 축약가능하다의 (1)에 의해 $(1 - r)x + rb$는 연속이다. $W \subseteq \mathbb{R}$이면 [[deformation-retraction|변형 수축]]의 (4)의 (ii)에 의해 연속이다. 식은 위의 $r$과 $s$를 넣은 것이다.

**(2).** $\sigma \in \operatorname{Sing}_p(W)$에서 보이면 된다. $s \in \Delta^p$이면 $\delta^{p+1}_0(s) = (0, s)$이므로 $\operatorname{cone}_F(\sigma)(\delta^{p+1}_0(s)) = F(\sigma(s), 0) = \sigma(s)$이다. 곧 $0$번째 면은 $\sigma$이다.

$p \ge 1$이고 $1 \le i \le p + 1$이라 하자. $\Delta^p$의 점을 $u = (r, (1 - r)s)$, $s \in \Delta^{p-1}$로 쓰면, $i \ge 1$이므로 $u$의 $i$번째 자리에 $0$을 끼운 것은
$$
\delta^{p+1}_i(u) = \bigl(r, (1 - r)\,\delta^p_{i-1}(s)\bigr)
$$
이다. 그러므로 $\operatorname{cone}_F(\sigma)(\delta^{p+1}_i(u)) = F(\sigma(\delta^p_{i-1}(s)), r)$이고, $i$번째 면은 $\operatorname{cone}_F(\sigma \circ \delta^p_{i-1})$이다. 따라서
$$
\begin{aligned}
&\partial \operatorname{cone}_F(\sigma) \\
&= \sigma + \sum_{i=1}^{p+1} (-1)^i \operatorname{cone}_F(\sigma \circ \delta^p_{i-1}) \\
&= \sigma - \sum_{k=0}^{p} (-1)^k \operatorname{cone}_F(\sigma \circ \delta^p_k) \\
&= \sigma - \operatorname{cone}_F(\partial\sigma)
\end{aligned}
$$
이다. $p = 0$이면 $\delta^1_1(v_0) = v_0$이고 $\operatorname{cone}_F(\sigma)(v_0) = b$이므로 $\partial\operatorname{cone}_F(\sigma) = \sigma - b$이고 $\varepsilon(\sigma) = 1$이다.

**(3).** 앞 문장은 (2)이다. $b \in W$이므로 $W \ne \emptyset$이고 축약 호몰로지가 있다. 특이 호몰로지의 (1)에 의해 $q \ge 1$이면 $Z_q(W; R) = B_q(W; R)$, $q = 0$이면 $\operatorname{Ker}\varepsilon = B_0(W; R)$라는 것이고, $q < 0$이면 늘 영가군이다.

**(4).** $(r, (1 - r)s)$에서 왼쪽의 값은 $(1 - r)\sum_k s_k w_k + rb$이고 오른쪽의 값은 $rb + \sum_k (1 - r)s_k w_k$이다.

**(5).** $(r, (1 - r)s)$에서 $L \circ \operatorname{cone}_F(\sigma)$의 값은 $L(F(\sigma(s), r)) = F'(L(\sigma(s)), r)$이고 이것은 $\operatorname{cone}_{F'}(L \circ \sigma)$의 값이다.

**(6).** 연속사상의 호모토피의 (4)를 두 사영에 쓰면 $F(x, r)$과 $F'(x', r)$은 $((x, x'), r)$의 연속함수이므로 [[maps-into-a-product|곱으로 가는 함수]]의 (2)에 의해 연속이고, $r = 0$에서 $(x, x')$, $r = 1$에서 $(b, b')$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 메우기]
$W = \Delta^2$, $b = v_0$이고 $z = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]$이라 합시다. $z$는 순환이고
$$
\begin{aligned}
\operatorname{cone}_{v_0}(z) &= [v_0, v_1, v_2] - [v_0, v_0, v_2] \\
&\quad + [v_0, v_0, v_1]
\end{aligned}
$$
입니다. (3)에 의해 이 사슬의 경계가 $z$입니다. $\partial[v_0, v_1, v_2] = z$이므로 뒤의 찌그러진 두 단체 $-[v_0, v_0, v_2] + [v_0, v_0, v_1]$의 경계는 $0$이어야 합니다. 실제로 $\partial[v_0, v_0, v_k] = [v_0, v_k] - [v_0, v_k] + [v_0, v_0] = [v_0, v_0]$이라 두 경계가 서로 지워집니다.
:::

:::counterexample[별 모양이 아닌 집합]
$W = \mathbb{R}^2 - \{0\}$은 어느 점 $b$에 대해서도 별 모양이 아닙니다. $x = -b$에서 $b$로 가는 선분의 가운데가 원점이기 때문입니다. 그래서 $(1 - r)x + rb$로 뿔을 만들 수 없습니다. 선분이 원점을 피하는 단체에서는 뿔이 만들어지지만, 모든 단체에 통하는 식은 아닙니다.
:::

## 확인 질문

:::check[0-사슬의 뿔]
$W = \mathbb{R}$, $b = 0$이고 $c = 2x - 2y$라 합시다. $x$, $y$는 $\mathbb{R}$의 점 $5$, $7$을 $0$-단체로 본 것입니다. $c$를 경계로 갖는 $1$-사슬을 적으십시오.

---

$\varepsilon(c) = 2 - 2 = 0$이므로 $\operatorname{cone}_0(c) = 2[0, 5] - 2[0, 7]$의 경계가 $c$입니다. $\partial(2[0, 5]) = 2x - 2b$, $\partial(-2[0, 7]) = -2y + 2b$이고 더하면 $b$가 지워집니다.
:::

:::check[뿔을 두 번]
$\operatorname{cone}_b(\operatorname{cone}_b(\sigma))$는 $0$입니까?

---

아닙니다. $\sigma = [w_0]$이면 $[b, b, w_0]$이고, 이것은 찌그러진 단체이지만 특이 사슬로는 $0$이 아닙니다. 그래도 (2)는 그대로 성립합니다. $p = 1$에서 $\partial[b, b, w_0] = [b, w_0] - [b, w_0] + [b, b] = [b, b]$이고, 오른쪽은 $[b, w_0] - \operatorname{cone}_b(w_0 - b) = [b, b]$입니다.
:::

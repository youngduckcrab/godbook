---
title: 상수곡률 계량의 국소 꼴
title_en: The Local Form of a Metric of Constant Curvature
aliases: [상수곡률 공간의 국소 등거리, 평탄한 계량의 국소 꼴, 모형 공간, 평탄한 다양체, local isometry of spaces of constant curvature, model space of constant curvature, flat manifold]
kind: theorem
field: differential-geometry
msc: ["53C20", "53B20", "53C24"]
level: undergrad
summary: 차원과 상수곡률이 같은 두 리만 다양체는 점의 근방끼리 등거리이다. 한 점의 접공간을 다른 점의 접공간으로 옮기는 내적을 지키는 선형사상을 두 지수 사상 사이에 끼우면 등거리사상이 된다. 따라서 곡률이 상수인 계량은 국소적으로 구면이나 유클리드 공간이나 쌍곡공간의 계량이다.
requires: [exponential-map-of-a-riemannian-manifold, sectional-curvature, riemann-curvature-tensor, isometry-of-riemannian-manifolds, shortest-curves-in-a-normal-ball, riemannian-distance, riemannian-metric-examples, hopf-rinow-theorem, simply-connected-space, connected-space, smooth-manifold-in-rn, riemannian-metric, isomorphism, jacobi-fields-in-constant-curvature, orthonormal-basis-exists, curvature-of-spheres-and-hypersurfaces, hyperbolic-space-as-a-half-space, complete-riemannian-manifolds, riemannian-geodesic-examples, sphere-is-simply-connected, contractible-space, path-connected-space, curvature-examples]
proof: full
sources:
  - ref: mantegazza-oronzio-distance-functions
    loc: "4절, Riemannian manifolds with constant sectional curvature, Proposition 4.1, pp.16–17"
    checked: original
    note: "상수곡률 k인 다양체의 모든 점에 모형 공간의 열린집합과 등거리인 근방이 있다는 진술이 같다. 출처는 거리함수의 헤세 형식으로 극좌표에서 계량의 성분이 만족하는 미분방정식을 풀고, 이 항목은 야코비 장으로 지수 사상의 미분을 계산한다. 이 항목의 (1)은 정규 공 밖에서도 쓸 수 있게 두 지수 사상이 정의된 곳이면 어디서나 성립하는 꼴로 적었다."
  - ref: chua-differential-geometry
    loc: "Curvature 소절, 평탄한 계량의 정의와 정리 (원고 4049–4169행)"
    checked: original
    note: "평탄한 것과 국소적으로 ℝⁿ과 등거리인 것이 같다는 정리가 있다. 출처는 평행 운반으로 서로 가환인 정규직교 벡터장을 만들어 좌표를 얻는다. 이 항목은 k = 0인 경우로 얻는다."
  - ref: martelli-geometric-topology
    loc: "1.2.10 Constant sectional curvature, p.21; 2장의 첫 문단, p.45; 3.1.1 Hyperbolic, flat, and elliptic manifolds, Definition 3.1.1, p.73"
    checked: original
    note: "p.21은 상수곡률의 정의와, 유클리드 공간과 반지름이 R인 구면의 곡률의 값을 적는다. p.45는 구면, 유클리드 공간, 쌍곡공간이 완비이고 단일연결이며 상수곡률을 갖는다고 적고, (3)이 그 내용이다. Definition 3.1.1은 쌍곡다양체와 평탄한 다양체와 타원다양체를 모형 공간의 열린집합과 등거리인 열린집합으로 덮이는 것으로 정하며, (4)는 그 조건이 상수곡률과 같다는 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 상수곡률은 [[sectional-curvature|단면곡률]], 리만 곡률 $R$는 [[riemann-curvature-tensor|리만 곡률]], 리만 등거리사상과 등거리는 [[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]], 정규 반지름과 정규 공은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 공 $B_g(p, \varepsilon)$은 [[riemannian-distance|리만 거리와 그 위상]], 유도 계량과 제한한 계량은 [[riemannian-metric-examples|리만 계량의 예]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. $N$, $N'$, $m$은 자연수, $M \subseteq \mathbb{R}^N$과 $M' \subseteq \mathbb{R}^{N'}$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$와 $g'$은 그 위의 [[riemannian-metric|리만 계량]]이다. $M'$의 지수 사상과 그 정의역은 $\exp'_p$, $\mathscr{E}'_p$로 쓴다.

**평탄.** 모든 $p \in M$에서 $R_p = 0$이면 $(M, g)$가 **평탄**(flat)하다고 한다.

**모형 공간.** 실수 $k$에 대하여 $m$차원 다양체 $\mathfrak{M}^m_k$와 그 계량을 다음과 같이 정하고, 곡률이 $k$인 **모형 공간**(model space)이라 한다.

- $k > 0$이면 유도 계량을 준 구면 $\{x \in \mathbb{R}^{m+1} : \lVert x \rVert = 1/\sqrt{k}\}$
- $k = 0$이면 유도 계량을 준 $\mathbb{R}^m$
- $k < 0$이면 $\mathsf{U}^m = \{x \in \mathbb{R}^m : x_m > 0\}$에 $x$에서의 값이 $(-k\,x_m^2)^{-1}\langle v, w \rangle$인 계량을 준 것

다음이 성립한다. (1)과 (2)에서 $k$는 실수이고 $(M, g)$와 $(M', g')$은 모두 상수곡률 $k$를 가지며, $p \in M$, $p' \in M'$이고 $\iota : T_pM \to T_{p'}M'$은 모든 $v, w \in T_pM$에서 $g'_{p'}(\iota(v), \iota(w)) = g_p(v, w)$인 선형 [[isomorphism|동형사상]]이다.

1. (지수 사상으로 끌어온 내적이 같다) $v \in \mathscr{E}_p$이고 $\iota(v) \in \mathscr{E}'_{p'}$이면, 모든 $w, w' \in T_pM$에서
   $$
   \begin{aligned}
   &g'\bigl(d_{\iota(v)}\exp'_{p'}(\iota(w)), \\
   &\qquad d_{\iota(v)}\exp'_{p'}(\iota(w'))\bigr) \\
   &= g\bigl(d_v\exp_p(w), \\
   &\qquad d_v\exp_p(w')\bigr)
   \end{aligned}
   $$
   이다.
2. (정규 공끼리 등거리) $\varepsilon$이 $p$에서의 정규 반지름이고 $p'$에서의 정규 반지름이라 하자. $|v|_g < \varepsilon$인 $v \in T_pM$에 대하여
   $$
   F(\exp_p(v)) = \exp'_{p'}(\iota(v))
   $$
   로 정한 $F$는 중심이 $p$이고 반지름이 $\varepsilon$인 정규 공에서 중심이 $p'$이고 반지름이 $\varepsilon$인 정규 공으로 가는 리만 등거리사상이고, $F(p) = p'$, $d_pF = \iota$이다. 두 공에는 제한한 계량을 준다. $M$과 $M'$이 [[connected-space|연결]]이면 두 공은 $B_g(p, \varepsilon)$과 $B_{g'}(p', \varepsilon)$이다. 어느 $p$, $p'$에 대해서도 이런 $\varepsilon$과 $\iota$가 있다.
3. (모형 공간) $\mathfrak{M}^m_k$는 연결이고 완비이며 상수곡률 $k$를 갖는다. $m \ge 2$이거나 $k \le 0$이면 $\mathfrak{M}^m_k$는 단일연결이다.
4. (국소 꼴) $k$가 실수일 때, $(M, g)$가 상수곡률 $k$를 갖는 것은 정확히 모든 $p \in M$에 대하여 $p$를 품는 $M$의 열린집합으로서 $\mathfrak{M}^m_k$의 어떤 열린집합과 등거리인 것이 있을 때이다. 열린집합에는 제한한 계량을 준다. 특히 $(M, g)$가 평탄한 것은 정확히 모든 $p \in M$에 대하여 $p$를 품는 $M$의 열린집합으로서 $\mathbb{R}^m$의 어떤 열린집합과 등거리인 것이 있을 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $M' \subseteq \mathbb{R}^{N'}$ be smooth manifolds of dimension $m \ge 1$ with Riemannian metrics $g$ and $g'$. We say that $(M, g)$ is flat if $R_p = 0$ for all $p \in M$. For real $k$ the model space $\mathfrak{M}^m_k$ is the sphere of radius $1/\sqrt{k}$ in $\mathbb{R}^{m+1}$ with the induced metric if $k > 0$, the space $\mathbb{R}^m$ with the induced metric if $k = 0$, and the half-space $\mathsf{U}^m$ with the metric $(-k\,x_m^2)^{-1}\langle v, w \rangle$ if $k < 0$. In (1) and (2) both manifolds have constant curvature $k$, and $\iota : T_pM \to T_{p'}M'$ is a linear isomorphism preserving the inner products $g_p$ and $g'_{p'}$.

1. (The pulled-back inner products agree) If $v \in \mathscr{E}_p$ and $\iota(v) \in \mathscr{E}'_{p'}$, then for all $w, w' \in T_pM$ the inner product of $d_{\iota(v)}\exp'_{p'}(\iota(w))$ and $d_{\iota(v)}\exp'_{p'}(\iota(w'))$ equals that of $d_v\exp_p(w)$ and $d_v\exp_p(w')$.
2. (Normal balls are isometric) If $\varepsilon$ is a normal radius at both $p$ and $p'$, then $F(\exp_p(v)) = \exp'_{p'}(\iota(v))$, $|v|_g < \varepsilon$, defines a Riemannian isometry from the normal ball of radius $\varepsilon$ about $p$ onto the one about $p'$, with $F(p) = p'$ and $d_pF = \iota$. If $M$ and $M'$ are connected, these balls are $B_g(p, \varepsilon)$ and $B_{g'}(p', \varepsilon)$. Such $\varepsilon$ and $\iota$ exist for all $p$ and $p'$.
3. (Model spaces) $\mathfrak{M}^m_k$ is connected, complete and of constant curvature $k$. It is simply connected if $m \ge 2$ or $k \le 0$.
4. (Local form) $(M, g)$ has constant curvature $k$ if and only if every point of $M$ has an open neighbourhood isometric to an open subset of $\mathfrak{M}^m_k$. In particular, $(M, g)$ is flat if and only if every point has an open neighbourhood isometric to an open subset of $\mathbb{R}^m$.
:::

## 직관

종이를 말아 원기둥을 만들어도 종이 위의 길이와 각은 그대로입니다. 원기둥에 사는 작은 벌레는 자기 둘레만 재어서는 평면에 있는지 원기둥에 있는지 알 수 없습니다. 반대로 귤껍질은 아무리 작게 잘라도 늘이거나 찢지 않고는 평평하게 펼 수 없습니다. 둘의 차이를 만드는 것이 곡률입니다.

이 항목은 곡률이 상수이면 그 수 하나가 작은 조각의 모양을 완전히 정한다고 말합니다. 한 점에 서서 모든 방향으로 곧은 길을 쏘면 둘레의 점에 (방향, 거리)라는 이름이 붙습니다. 이 이름표로 계량을 적으려면 이웃한 두 길이 얼마나 빨리 벌어지는지만 알면 됩니다. 곡률이 상수 $k$이면 벌어지는 정도는 거리 $t$만의 함수 $\operatorname{sn}_k(t)$입니다. 어느 방향으로 가든, 어느 다양체이든 같습니다. 그러니 이름표가 같은 점끼리 짝지으면 길이가 보존됩니다.

이 말은 작은 조각에 대한 것입니다. 평면과 원기둥처럼 전체의 모양은 다를 수 있습니다.

## 증명

:::idea
상수곡률에서는 지수 사상의 미분이 내적을 얼마나 바꾸는지가 곡률 $k$, 출발한 벡터의 길이, 접벡터의 방사 방향 성분과 수직 성분만으로 정해진다. 내적을 지키는 선형사상은 이것들을 모두 그대로 옮긴다.
:::

:::hint
$v \ne 0$이면 $v = tu$, $|u|_g = 1$로 쓰고 $w$를 $u$ 방향의 성분과 $u$에 수직인 성분으로 나눈다. $\iota$는 이 분해를 어떻게 옮기는가?
:::

:::hint
정규 공 위에서 $\exp_p$는 미분동형이다. $F = \exp'_{p'} \circ \iota \circ \exp_p^{-1}$을 미분한다.
:::

:::hint
(4)의 한쪽은 (2)를 $M' = \mathfrak{M}^m_k$에 쓴 것이고, 다른 쪽은 단면곡률이 국소 등거리사상으로 보존된다는 것이다.
:::

:::proof
"지수 사상 (n)"은 지수 사상, "등거리 (n)"은 리만 등거리사상과 끌어온 계량, "정규 공 (n)"은 정규 공 안의 가장 짧은 곡선, "완비 (n)"은 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 번호이다.

**(1).** $v = 0$이면 지수 사상 (3)에 의해 $d_0\exp_p$와 $d_0\exp'_{p'}$은 항등사상이므로, 보일 식은 $g'(\iota(w), \iota(w')) = g(w, w')$이고 가정과 같다.

$v \ne 0$이라 하고 $t = |v|_g > 0$, $u = t^{-1}v$로 두자. $|u|_g = 1$이고 $|\iota(u)|_{g'} = 1$이며 $v = tu$, $\iota(v) = t\,\iota(u)$이다. 지수 사상 (2)에 의해 $t$는 $p$에서 속도 $u$로 출발한 최대 측지선의 구간과 $p'$에서 속도 $\iota(u)$로 출발한 최대 측지선의 구간에 모두 든다. $\lambda = g(w, u)$, $x = w - \lambda u$로 두면 $w = \lambda u + x$이고 $x$는 $u$와 직교한다. $w' = \lambda'u + x'$도 이렇게 쓴다. $\iota$가 선형이고 내적을 지키므로 $\iota(w) = \lambda\iota(u) + \iota(x)$이고 $\iota(x)$는 $\iota(u)$와 직교하며, $w'$도 그렇다. 두 다양체가 모두 상수곡률 $k$를 가지므로 [[jacobi-fields-in-constant-curvature|상수곡률에서의 야코비 장]]의 (3)에 의해 보일 식의 오른쪽은
$$
\lambda\lambda' + \frac{\operatorname{sn}_k(t)^2}{t^2}\,g_p(x, x')
$$
이고 왼쪽은
$$
\lambda\lambda' + \frac{\operatorname{sn}_k(t)^2}{t^2}\,g'_{p'}(\iota(x), \iota(x'))
$$
이다. $g'_{p'}(\iota(x), \iota(x')) = g_p(x, x')$이므로 둘은 같다.

**(2).** $V = \{v \in T_pM : |v|_g < \varepsilon\}$, $V' = \{v' \in T_{p'}M' : |v'|_{g'} < \varepsilon\}$으로 두자. 정규 반지름의 정의에 의해 $\exp_p : V \to \exp_p(V)$와 $\exp'_{p'} : V' \to \exp'_{p'}(V')$은 열린집합으로 가는 매끄러운 미분동형이다. $\iota$는 선형 동형사상이고 $|\iota(v)|_{g'} = |v|_g$이므로 $V$에서 $V'$으로 가는 매끄러운 미분동형이다. 따라서 $F = \exp'_{p'} \circ \iota \circ \exp_p^{-1}$은 $\exp_p(V)$에서 $\exp'_{p'}(V')$으로 가는 매끄러운 미분동형이다.

$v \in V$, $q = \exp_p(v)$라 하자. $F \circ \exp_p = \exp'_{p'} \circ \iota$를 $v$에서 미분하면 모든 $w \in T_pM$에서
$$
d_qF(d_v\exp_p(w)) = d_{\iota(v)}\exp'_{p'}(\iota(w))
$$
이다. $d_v\exp_p$는 동형사상이므로 $T_qM$의 모든 벡터는 $d_v\exp_p(w)$의 꼴이다. 따라서 (1)에 의해 $F$는 계량을 보존하고, 리만 등거리사상이다. $v = 0$으로 두면 $F(p) = p'$이고, 지수 사상 (3)에 의해 위의 식은 $d_pF(w) = \iota(w)$가 된다. $M$과 $M'$이 연결이면 정규 공 (3)의 (i)에 의해 두 정규 공은 $B_g(p, \varepsilon)$과 $B_{g'}(p', \varepsilon)$이다.

$p$와 $p'$에서의 정규 반지름이 하나씩 있으므로(정규 공 (1)) 둘보다 작은 양수를 잡으면 그것은 두 점 모두에서 정규 반지름이다. $T_pM$의 $g_p$에 대한 정규직교 기저 $b_1, \dots, b_m$과 $T_{p'}M'$의 $g'_{p'}$에 대한 정규직교 기저 $b'_1, \dots, b'_m$을 잡고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)) $\iota(b_i) = b'_i$인 선형사상 $\iota$를 잡으면 $\iota$는 내적을 지키는 동형사상이다.

**(3).** *$k > 0$.* $r = 1/\sqrt{k}$로 두자. [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)에 의해 $\mathfrak{M}^m_k$는 상수곡률 $r^{-2} = k$를 갖는다. $x$를 $rx$로 보내는 사상은 $\mathbb{S}^m = \{x \in \mathbb{R}^{m+1} : \lVert x \rVert = 1\}$에서 $\mathfrak{M}^m_k$로 가는 위상동형사상이다. [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (1)에 의해 $\mathbb{S}^m$은 경로연결이므로 연결이고([[path-connected-space|경로연결 공간]]의 (3)), $\mathfrak{M}^m_k$도 연결이다. $m \ge 2$이면 구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다의 (4)와 단일연결 공간의 (3)에 의해 $\mathfrak{M}^m_k$는 단일연결이다. $\mathfrak{M}^m_k$는 콤팩트이므로([[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)) 완비 (1)에 의해 완비이다.

*$k = 0$.* 리만 곡률의 (5)의 (ii)에 의해 $\mathbb{R}^m$에서 $R = 0$이고, 단면곡률의 (3)에 의해 이것은 상수곡률 $0$을 갖는다는 것과 같다. $\mathbb{R}^m$은 자신의 닫힌집합이므로 완비 (2)에 의해 완비이다. $(x, t) \in \mathbb{R}^m \times [0, 1]$에서의 값이 $(1 - t)x$인 함수는 연속이고 항등함수에서 값이 $0$인 상수함수로의 호모토피이다. 따라서 $\mathbb{R}^m$은 [[contractible-space|축약가능한 공간]]이고, 축약가능한 공간의 (2)에 의해 경로연결이고 단일연결이다. 경로연결이면 연결이다.

*$k < 0$.* [[hyperbolic-space-as-a-half-space|상반공간 모형의 쌍곡공간]]의 (6)을 $\kappa = -k$로 쓰면 $\mathfrak{M}^m_k$는 완비이고 상수곡률 $k$를 갖는다. 그 항목의 (2)에 의해 $\mathsf{U}^m$은 단일연결이고, 따라서 경로연결이고 연결이다.

**(4).** $(M, g)$가 상수곡률 $k$를 갖고 $p \in M$이라 하자. (3)에 의해 $\mathfrak{M}^m_k$도 상수곡률 $k$를 갖는다. $o \in \mathfrak{M}^m_k$를 하나 잡고 (2)를 $M' = \mathfrak{M}^m_k$, $p' = o$에 쓰면 $p$를 중심으로 하는 어떤 정규 공이 $o$를 중심으로 하는 정규 공과 등거리이다. 두 정규 공은 열린집합이다.

거꾸로 $p \in M$을 품는 열린집합 $W$와 $\mathfrak{M}^m_k$의 열린집합 $W'$ 사이에 리만 등거리사상이 있다고 하자. $W$는 공집합이 아니므로 등거리 (1)의 (iii)에 의해 이것은 국소 등거리사상이다. 단면곡률의 (4)의 (i)에 의해 단면곡률은 열린집합으로 제한해도, 국소 등거리사상으로 옮겨도 그대로이므로 $T_pM$의 모든 평면의 단면곡률은 $k$이다. 모든 $p$에 이런 $W$가 있으므로 $(M, g)$는 상수곡률 $k$를 갖는다.

단면곡률의 (3)에 의해 $(M, g)$가 평탄한 것은 정확히 상수곡률 $0$을 가질 때이다. 따라서 마지막 문장은 $k = 0$인 경우이다.
:::

## 예시와 반례

:::example[구면의 지름을 바꾸면]
반지름이 $r$인 구면과 $r'$인 구면은 $r \ne r'$이고 차원이 $2$ 이상이면 곡률 $r^{-2}$, $r'^{-2}$이 다릅니다. (4)에 의해 한쪽의 작은 조각을 다른 쪽에 길이를 지키며 얹을 수 없습니다. 반지름이 같으면 두 점 $p$, $p'$과 내적을 지키는 $\iota$를 어떻게 골라도 조각을 맞출 수 있습니다. 공 모양의 행성 위에서는 어디에 서서 어느 쪽을 보든 둘레의 모양이 같다는 말입니다.
:::

:::example[두 모형이 국소적으로 같다]
열린 공 $\{x \in \mathbb{R}^m : \lVert x \rVert < 1\}$에서 $x$에서의 값이 $4(1 - \lVert x \rVert^2)^{-2}\langle v, w \rangle$인 계량은 상수곡률 $-1$을 갖습니다([[curvature-examples|곡률의 계산]]의 (3)의 (ii)에서 $\kappa = -1$). 상반공간의 계량 $x_m^{-2}\langle v, w \rangle$도 그렇습니다. 식은 아주 달라 보이지만 (2)에 의해 작은 공끼리 등거리입니다. 계산으로 좌표 변환을 찾지 않아도 있다는 것을 압니다.
:::

:::example[원기둥과 평면]
원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$에서는 $R = 0$입니다(곡률의 계산의 (5)의 (iii)). (4)에 의해 모든 점의 둘레가 평면의 열린집합과 등거리입니다. 그러나 원기둥 전체는 평면과 등거리가 아닙니다. 평면은 단일연결이지만 원기둥은 둘레를 감는 고리를 한 점으로 줄일 수 없기 때문입니다.
:::

:::counterexample[한 점의 곡률만 같으면 모자란다]
포물면 $x_3 = \tfrac{1}{2}(x_1^2 + x_2^2)$의 꼭짓점에서 가우스 곡률은 $1$입니다. 그러나 다른 점 $(x_1, x_2, x_3)$에서는 $(1 + x_1^2 + x_2^2)^{-2} < 1$입니다(구면과 초곡면의 곡률의 (4)). 꼭짓점을 품는 열린집합은 아무리 작아도 곡률이 $1$이 아닌 점을 품으므로, 단위 구면의 열린집합과 등거리일 수 없습니다. 작은 둘레 전체에서 곡률이 상수여야 합니다.
:::

## 확인 질문

:::check[(1)에서 v 나 ι(v) 가 정규 공 안에 있다고 가정하지 않은 것은 왜 쓸모가 있는가?]
지수 사상이 단사가 아닌 곳에서도 식이 성립하기 때문입니다. 완비이면 지수 사상은 접공간 전체에서 정해지므로, 한쪽의 지수 사상이 미분동형이기만 하면 $\exp'_{p'} \circ \iota \circ \exp_p^{-1}$이 큰 영역에서 국소 등거리사상이 됩니다. 이때 $\exp'_{p'}$은 단사가 아니어도 됩니다.
:::

:::check[m = 1 이면 이 정리는 무엇을 말하는가?]
평면이 없으므로 $1$차원 리만 다양체는 모든 $k$에서 상수곡률 $k$를 갖는 것으로 봅니다. 그러므로 어느 두 $1$차원 리만 다양체도 점의 둘레끼리 등거리입니다. 곡선을 호의 길이로 매개화하면 모두 직선의 토막과 같다는 사실입니다.
:::

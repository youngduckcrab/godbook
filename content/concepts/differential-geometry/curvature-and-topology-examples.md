---
title: "곡률과 위상: 가정을 뺀 경우"
title_en: "Curvature and Topology: Dropping a Hypothesis"
aliases: [곡률과 위상의 정리의 반례, 보네–마이어스 정리의 반례, 싱의 정리의 반례, 카르탕–아다마르 정리의 반례, counterexamples in curvature and topology, sharpness of the hypotheses of Synge's theorem]
kind: proposition
field: differential-geometry
msc: ["53C20", "57R19", "53C22"]
level: undergrad
summary: 곡률로 전체 모양을 정하는 정리들의 가정이 왜 필요한지 예로 본다. 포물면은 곡률이 양수이지만 콤팩트가 아니고, 계수가 1인 사영의 다양체는 곡률이 1이지만 단일연결이 아니며, 구와 원의 곱이나 토러스에는 리치 곡률이 모두 양수인 계량이 없다. 점을 뺀 평면에서는 지수 사상이 접공간 전체에서 정해지지 않는다.
requires: [riemannian-metric-examples, hopf-rinow-theorem, sectional-curvature, ricci-and-scalar-curvature, fundamental-group, simply-connected-space, oriented-manifold, exponential-map-of-a-riemannian-manifold, covering-map, projections-of-rank-one, compact-space, connected-space, smooth-manifold-in-rn, riemannian-metric, complete-riemannian-manifolds, curvature-of-spheres-and-hypersurfaces, heine-borel-in-rn, tangent-bundle-of-a-manifold, extreme-value-theorem-for-compact-spaces, orthonormal-basis-exists, fundamental-group-and-positive-ricci-curvature, closed-geodesic-examples, local-isometry-is-a-covering, isometry-of-riemannian-manifolds, number-of-sheets, fundamental-group-of-a-product, sphere-is-simply-connected, local-isometry-of-constant-curvature, rn-identifications-and-concatenation, continuous-image-of-path-connected, path-connected-space, synge-theorem, orientation-of-a-vector-space, riemannian-geodesic-examples, riemann-curvature-tensor, bonnet-myers-theorem, cartan-hadamard-theorem, curvature-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Synge's theorem 소소절, 정리 다음의 예 (원고 1653–1657행)"
    checked: original
    note: "사영평면, 3차원 사영공간, 평평한 토러스로 방향, 짝수 차원, 양의 곡률이라는 가정이 각각 필요하다고 적는다. 이 항목의 (4)는 앞의 두 예를 모든 짝수 차원과 3 이상의 모든 홀수 차원으로 넓히고, 홀수 차원에서 방향을 줄 수 있다는 것을 증명한다."
  - ref: chua-riemannian-geometry
    loc: "Bonnet–Myers diameter theorem 소소절의 마지막 문장 (원고 2014행)"
    checked: original
    note: "리치 곡률이 양의 정부호라는 가정만으로는 모자란다는 것을 쉬운 연습으로 남긴다. (1)의 포물면은 그 답의 하나이다."
  - ref: bishop-riemannian-geometry
    loc: "7.2 Loops and Closed Geodesics, Problem 7.10, Problem 7.11, p.50"
    checked: original
    note: "짝수 차원이고 콤팩트이며 방향을 줄 수 없고 곡률이 양수이면 기본군의 원소가 둘이라는 것을 연습문제로 낸다. 홀수 차원이고 콤팩트이며 곡률이 양수이면 방향을 줄 수 있다는 것도 연습문제로 낸다. (4)의 두 경우는 이것들과 맞는다. 연습문제의 일반적인 진술은 이 항목에서 다루지 않는다."
  - ref: chua-riemannian-geometry
    loc: "Introduction to Bochner's method 소절의 따름정리 (원고 2801–2834행); The Cheeger–Gromoll splitting theorem 절의 따름정리 (원고 3599–3616행)"
    checked: original
    note: "앞의 따름정리는 콤팩트이고 방향이 있는 다양체의 리치 곡률이 모든 점에서 양수이면 1차 드람 코호몰로지가 0이라는 것이다. 뒤의 따름정리는 콤팩트이고 리치 곡률이 0 이상이며 어느 한 점에서 양수이면 기본군이 유한하다는 것이어서 (2)보다 가정이 약하다. 출처는 이것을 분해 정리로 증명하고, 이 항목은 모든 점에서 양수라고 가정하여 콤팩트 집합 위의 최솟값과 앞 항목의 정리로 증명한다."
  - ref: martelli-geometric-topology
    loc: "3.4.9 Real projective spaces, Proposition 3.4.15, p.96"
    checked: original
    note: "사영공간을 구면을 대척 사상으로 나눈 몫으로 정하고, 짝수 차원에서 상수곡률 1을 갖는 완비 다양체가 구면과 사영공간뿐이라는 것을 증명한다. 증명에서 사영공간의 군은 방향을 뒤집는 사상이 만드는 것으로 나오며, (4)의 (i)과 맞는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
유도 계량은 [[riemannian-metric-examples|리만 계량의 예]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 단면곡률 $K_g$와 상수곡률은 [[sectional-curvature|단면곡률]], 리치 곡률 $\operatorname{Ric}$은 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]], 기본군은 [[fundamental-group|기본군]], 단일연결은 [[simply-connected-space|단일연결 공간]], "방향을 줄 수 있다"는 [[oriented-manifold|방향이 있는 다양체]], 지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 피복 사상은 [[covering-map|피복 사상]], $(\mathcal{P}^n, h)$는 [[projections-of-rank-one|계수 1 인 사영의 다양체와 구면의 피복]], 콤팩트는 [[compact-space|열린 덮개와 콤팩트 공간]], 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다.

다음이 성립한다.

1. (포물면) $E = \{x \in \mathbb{R}^3 : x_3 = \tfrac{1}{2}(x_1^2 + x_2^2)\}$에 유도 계량 $g$를 주면 $(E, g)$는 연결이고 완비이며 모든 점에서 $K_g > 0$이지만 콤팩트가 아니다. 모든 점에서 $K_g \ge \kappa$인 양수 $\kappa$는 없다.
2. (콤팩트이면 양수로 충분하다) $N$은 자연수, $m \ge 2$는 정수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]이며 콤팩트인 $m$차원 다양체, $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이라 하자. 모든 $p \in M$과 $0$이 아닌 모든 $v \in T_pM$에서 $\operatorname{Ric}_p(v, v) > 0$이면, 모든 $p \in M$에서 $\pi_1(M, p)$는 유한군이다. 모든 평면의 단면곡률이 양수이면 이 가정이 성립한다.
3. (양의 리치 곡률을 가질 수 없는 다양체) $\mathbb{S}^2 \frown \mathbb{S}^1 \subseteq \mathbb{R}^5$과 $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$은 콤팩트이고 연결이며 기본군이 무한군이다. 따라서 두 다양체에는 (2)의 가정을 만족하는 리만 계량이 없고, 단면곡률이 모두 양수인 리만 계량도 없다.
4. (단일연결이 아닌 곡률 $1$) $n \ge 2$라 하자. $(\mathcal{P}^n, h)$는 콤팩트이고 연결이며 상수곡률 $1$을 갖고 기본군의 원소는 정확히 둘이다.
   - (i) $n$이 짝수이면 $\mathcal{P}^n$에는 방향을 줄 수 없다.
   - (ii) $n$이 홀수이면 $\mathcal{P}^n$에는 방향을 줄 수 있다.
5. (점을 뺀 평면) $M = \mathbb{R}^2 - \{0\}$에 유도 계량을 주면 $M$은 연결이고 $K_g = 0$이지만 완비가 아니다. 모든 $p \in M$에서 $\mathscr{E}_p \ne T_pM$이고, $\exp_p : \mathscr{E}_p \to M$은 단사이지만 전사가 아니다. 따라서 $\exp_p$는 피복 사상이 아니다.
:::

:::english
1. (Paraboloid) With the induced metric $g$, $E = \{x \in \mathbb{R}^3 : x_3 = \tfrac{1}{2}(x_1^2 + x_2^2)\}$ is connected and complete with $K_g > 0$ everywhere, but it is not compact. There is no $\kappa > 0$ with $K_g \ge \kappa$ everywhere.
2. (For compact manifolds positivity is enough) Let $m \ge 2$ and let $M$ be a nonempty compact connected smooth manifold of dimension $m$ with a Riemannian metric $g$. If $\operatorname{Ric}_p(v, v) > 0$ for all $p \in M$ and all nonzero $v \in T_pM$, then $\pi_1(M, p)$ is finite for every $p$. The hypothesis holds if all sectional curvatures are positive.
3. (Manifolds without positive Ricci curvature) $\mathbb{S}^2 \frown \mathbb{S}^1 \subseteq \mathbb{R}^5$ and $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$ are compact and connected with infinite fundamental group. Hence neither has a Riemannian metric satisfying the hypothesis of (2), nor one with all sectional curvatures positive.
4. (Curvature $1$ without simple connectedness) For $n \ge 2$, $(\mathcal{P}^n, h)$ is compact, connected, of constant curvature $1$, and its fundamental group has exactly two elements.
   - (i) If $n$ is even, $\mathcal{P}^n$ is not orientable.
   - (ii) If $n$ is odd, $\mathcal{P}^n$ is orientable.
5. (Punctured plane) With the induced metric, $M = \mathbb{R}^2 - \{0\}$ is connected with $K_g = 0$ but is not complete. For every $p \in M$ we have $\mathscr{E}_p \ne T_pM$, and $\exp_p : \mathscr{E}_p \to M$ is injective but not surjective. Hence $\exp_p$ is not a covering map.
:::

## 직관

정리의 가정은 하나씩 빼 보면 쓸모가 드러납니다.

그릇 모양의 포물면은 어디에서나 볼록합니다. 그러나 위로 올라갈수록 펴져서 곡률이 $0$에 가까워집니다. 구면은 일정한 힘으로 안으로 굽어 결국 닫히지만, 포물면은 굽는 힘이 점점 약해져 끝내 닫히지 않습니다. 보네–마이어스 정리가 "양수"가 아니라 "어떤 양수 이상"을 요구하는 까닭입니다. 콤팩트인 공간에서는 이 걱정이 없습니다. 곡률이 연속이므로 어디에서나 양수이면 가장 작은 값도 양수입니다.

(3)은 정리를 거꾸로 쓴 것입니다. 기본군은 계량과 상관없이 공간의 모양만으로 정해집니다. 콤팩트인 다양체의 기본군이 무한군이면 어떤 계량을 주어도 리치 곡률이 모두 양수일 수 없습니다. 계량은 무한히 많지만 하나씩 확인할 필요가 없습니다.

(4)의 다양체는 구면에서 마주 보는 두 점을 하나로 본 것입니다. 곡률은 구면과 같지만 $x$에서 $-x$로 가는 길이 닫힌 길이 되므로 단일연결이 아닙니다. $x$를 $-x$로 보내는 사상이 구면의 방향을 지키는지는 차원의 홀짝으로 갈립니다. 짝수 차원에서는 방향을, 홀수 차원에서는 차원의 홀짝을 어기므로 어느 쪽도 싱의 정리에 어긋나지 않습니다.

## 증명

:::idea
(2)는 단위 접벡터 전체의 집합이 콤팩트이고 그 위에서 리치 곡률이 연속이므로 최솟값이 양수라는 것이다. (3)은 단일연결인 다양체에서 나가는 피복 사상의 섬유가 무한집합인 것을 보이면 된다. (4)의 (i)은 싱의 정리의 대우이고, (ii)는 구면의 방향을 내려보낸다.
:::

:::hint
(2)에서 리치 곡률의 연속은 국소 매개화 $\psi$로 접벡터를 $D\psi(u)a$로 적으면 보인다.
:::

:::hint
(3)에서 $\mathbb{S}^2 \frown \mathbb{R}^1$은 단일연결이다. 둘째 자리를 원에 감는다.
:::

:::hint
$q(-x) = q(x)$를 미분하면 $d_{-x}q(-v) = d_xq(v)$이다. 기저 $(x, w_1, \dots, w_n)$의 모든 벡터의 부호를 바꾸면 방향은 언제 그대로인가?
:::

:::proof
"완비 (n)"은 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]], "피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]], "방향 (n)"은 방향이 있는 다양체, "사영 (n)"은 계수 1 인 사영의 다양체와 구면의 피복의 번호이다.

**(1).** $E$는 $h(x) = \tfrac{1}{2}(x_1^2 + x_2^2)$의 그래프이다. [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (3)에 의해 $E$는 $2$차원 다양체이고, 그 (4)에 의해 점 $(x_1, x_2, h(x))$에서
$$
K_g = (1 + x_1^2 + x_2^2)^{-2} > 0
$$
이다. $x_1$을 크게 하면 이 값은 얼마든지 $0$에 가까워지므로 모든 점에서 $K_g \ge \kappa$인 양수 $\kappa$는 없다. $E$는 $\mathbb{R}^2$의 연속 상이므로 경로연결이고([[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)) 따라서 연결이다([[path-connected-space|경로연결 공간]]의 (3)). $E$는 연속함수 $x_3 - \tfrac{1}{2}(x_1^2 + x_2^2)$의 값이 $0$인 점 전체이므로 $\mathbb{R}^3$의 닫힌집합이고, 완비 (2)에 의해 $(E, g)$는 완비이다. $E$는 유계가 아니므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트가 아니다.

**(2).** *리치 곡률은 연속이다.* [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]의 $TM$에서 $\beta(p \frown v) = \operatorname{Ric}_p(v, v)$로 정한 $\beta : TM \to \mathbb{R}$가 연속이라는 것을 보이자. $\psi : U \to \mathbb{R}^N$을 $M$의 국소 매개화라 하고 $\Psi(u \frown a) = \psi(u) \frown D\psi(u)a$로 두면, 그 항목의 (1)에 의해 $\Psi$는 $TM$의 국소 매개화이고 상은 $\{p \frown v \in TM : p \in \psi(U)\}$이다. 리치 곡률의 쌍선형에 의해
$$
\begin{aligned}
&\beta(\Psi(u \frown a)) \\
&= \sum_{i=1}^{m}\sum_{j=1}^{m} a_ia_j\operatorname{Ric}_{\psi(u)}(\partial_i, \partial_j)
\end{aligned}
$$
이고, 리치 곡률과 스칼라 곡률의 (2)에 의해 $\operatorname{Ric}_{\psi(u)}(\partial_i, \partial_j)$는 $u$의 매끄러운 함수이다. 따라서 $\beta \circ \Psi$는 연속이다. $\Psi$는 $TM$의 열린집합인 상으로 가는 위상동형사상이므로 $\beta$는 그 상에서 연속이고, 이런 상들이 $TM$을 덮으므로 $\beta$는 연속이다.

*최솟값.* $S = \{p \frown v \in TM : |v|_g = 1\}$은 지수 사상의 (5)를 $C = M$, $r = 1$로 쓰면 콤팩트이고, $M \ne \emptyset$이고 $m \ge 1$이므로 공집합이 아니다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $\beta$는 $S$에서 최솟값 $\mu$를 갖고, 가정에 의해 $\mu > 0$이다. $r = \sqrt{(m - 1)/\mu}$로 두면 $m \ge 2$이므로 $r > 0$이고, $|v|_g = 1$인 모든 $v$에서 $\operatorname{Ric}(v, v) \ge \mu = (m - 1)/r^2$이다. $M$이 콤팩트이므로 완비 (1)에 의해 $(M, g)$는 완비이다. [[fundamental-group-and-positive-ricci-curvature|리치 곡률이 양으로 눌리면 기본군은 유한하다]]의 (3)에 의해 모든 $p \in M$에서 $\pi_1(M, p)$는 유한군이다.

*단면곡률이 양수이면.* $v \in T_pM$, $v \ne 0$이라 하고 $u = |v|_g^{-1}v$로 두자. $b_1 = u$인 $T_pM$의 정규직교 기저 $b_1, \dots, b_m$을 잡으면([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)) 리치 곡률과 스칼라 곡률의 (3)의 (i)에 의해 $\operatorname{Ric}_p(u, u) = \sum_{i=2}^{m} K_g(u, b_i) > 0$이고, $\operatorname{Ric}_p(v, v) = |v|_g^2\operatorname{Ric}_p(u, u) > 0$이다.

**(3).** 두 다양체에 유도 계량을 준다. $\mathbb{S}^2$와 $\mathbb{S}^1$은 콤팩트이므로 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)에 의해 두 곱은 콤팩트이다.

*토러스.* $T = \mathbb{S}^1 \frown \mathbb{S}^1$은 연결이고, [[closed-geodesic-examples|닫힌 측지선의 예]]의 (1)의 (i)에 의해 $P(x) = (\cos x_1, \sin x_1, \cos x_2, \sin x_2)$로 정한 $P : \mathbb{R}^2 \to T$는 피복 사상이다. 모든 정수 $j$에서 $P(2\pi j, 0) = P(0, 0)$이므로 $P(0, 0)$ 위의 섬유는 무한집합이다.

*구와 원의 곱.* $Y = \mathbb{S}^2 \frown \mathbb{R}^1 \subseteq \mathbb{R}^4$에 유도 계량을 주고
$$
\begin{aligned}
&G : Y \to \mathbb{S}^2 \frown \mathbb{S}^1, \\
&G(x \frown te_1) = x \frown (\cos t, \sin t)
\end{aligned}
$$
로 정하자. $\mathbb{S}^2$와 $\mathbb{R}^1$은 단일연결이므로([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4), [[local-isometry-of-constant-curvature|상수곡률 계량의 국소 꼴]]의 (3)) [[fundamental-group-of-a-product|곱공간의 기본군]]의 (5)의 (i)에 의해 $\mathbb{S}^2 \times \mathbb{R}^1$은 단일연결이다. 이어 붙이기 사상은 이것에서 $Y$로 가는 위상동형사상이므로(ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (v)) $Y$는 단일연결이다(단일연결 공간의 (3)). 따라서 $Y$는 경로연결이고 연결이며, $\mathbb{R}^4$의 닫힌집합이므로 완비 (2)에 의해 완비이다. $v \in T_x\mathbb{S}^2$와 실수 $s$에 대하여 $G$의 미분은 $v \frown se_1$을 $v \frown s(-\sin t, \cos t)$로 보내고, 두 벡터의 노름의 제곱은 모두 $\lVert v \rVert^2 + s^2$이다. 두 다양체의 차원은 모두 $3$이므로 $G$는 국소 등거리사상이다([[isometry-of-riemannian-manifolds|리만 등거리사상과 끌어온 계량]]의 (1)의 (i)). $G$는 전사이므로 $\mathbb{S}^2 \frown \mathbb{S}^1$은 경로연결이고 연결이다. 피복 (1)의 (iii)에 의해 $G$는 피복 사상이다. 모든 정수 $j$에서 $G(x \frown 2\pi je_1) = G(x \frown 0)$이므로 이 점 위의 섬유는 무한집합이다.

*결론.* 두 경우 모두 단일연결인 공간에서 나가는 피복 사상의 장수가 유한하지 않다. $\mathbb{R}^2$는 상수곡률 계량의 국소 꼴의 (3)에 의해 단일연결이고, $T$는 그 연속 상이므로 경로연결이다. [[number-of-sheets|피복 사상의 장수]]의 (2)의 (ii)에 의해 두 다양체의 기본군은 무한군이다. 두 다양체의 차원은 $2$ 이상이므로 (2)에 의해 (2)의 가정을 만족하는 리만 계량은 없고, (2)의 마지막 문장에 의해 단면곡률이 모두 양수인 리만 계량도 없다.

**(4).** 사영 (2)에 의해 $\mathcal{P}^n$은 콤팩트이고 경로연결인 $n$차원 다양체이고, 경로연결이면 연결이다. 사영 (4)에 의해 상수곡률 $1$을 갖고 기본군의 원소는 정확히 둘이다.

(i) $n$이 짝수이고 $\mathcal{P}^n$에 방향을 줄 수 있다고 가정하자. 단면곡률이 모두 $1 > 0$이므로 [[synge-theorem|싱의 정리]]의 (2)에 의해 $\mathcal{P}^n$은 단일연결이다. 이것은 기본군의 원소가 둘이라는 것에 어긋난다.

(ii) $n$이 홀수라 하자. $\nu(x) = x$는 $\mathbb{S}^n$의 연속 단위 법벡터장이다. 방향 (6)에 의해 $\mathbb{S}^n$의 방향 $o$가 있어, $T_x\mathbb{S}^n$의 기저 $(w_1, \dots, w_n)$이 $o_x$의 양의 기저인 것은 정확히 $(x, w_1, \dots, w_n)$이 $\mathbb{R}^{n+1}$의 표준 방향의 양의 기저일 때이다. $(w_1, \dots, w_n)$이 $o_x$의 양의 기저이면 $(-w_1, \dots, -w_n)$은 $T_{-x}\mathbb{S}^n$의 기저이고, $n + 1$이 짝수이므로 [[orientation-of-a-vector-space|벡터공간의 방향]]의 (2)의 (iv)에 의해 $(-x, -w_1, \dots, -w_n)$은 표준 방향의 양의 기저이다. 곧 $(-w_1, \dots, -w_n)$은 $o_{-x}$의 양의 기저이다.

사영 (3)에 의해 $q : \mathbb{S}^n \to \mathcal{P}^n$은 국소 등거리사상이므로 $d_xq : T_x\mathbb{S}^n \to T_{q(x)}\mathcal{P}^n$은 동형사상이고, $d_xq(v) = \operatorname{vec}(xv^T + vx^T)$이므로 $d_{-x}q(-v) = d_xq(v)$이다. 이제 $p \in \mathcal{P}^n$에 대하여 $q(x) = p$인 $x$를 잡고, $o_x$의 양의 기저를 $d_xq$로 옮긴 기저가 양의 기저인 $T_p\mathcal{P}^n$의 방향을 $\bar{o}_p$라 하자. 벡터공간의 방향의 (5)의 (i)에 의해 이것은 양의 기저를 고르는 데 따르지 않는다. $q(x) = p$인 점은 $x$와 $-x$뿐이고(사영 (1)), $o_x$의 양의 기저 $(w_1, \dots, w_n)$과 $o_{-x}$의 양의 기저 $(-w_1, \dots, -w_n)$은 $d_xq$와 $d_{-x}q$로 같은 기저에 옮겨진다. 따라서 $\bar{o}_p$는 $x$를 고르는 데에도 따르지 않는다.

$\bar{o}$가 $\mathcal{P}^n$의 방향이라는 것을 보이자. $p = q(x)$라 하자. $o$가 방향이므로 $x$를 품는 $\mathbb{S}^n$의 열린집합 $O$와 $O$ 위의 연속 틀 $(w_1, \dots, w_n)$이 있어 모든 $y \in O$에서 $(w_1(y), \dots, w_n(y))$가 $o_y$의 양의 기저이다. 사영 (2)에 의해 $x$를 품는 열린집합 $S_x$에서 $q$는 $\mathcal{P}^n$의 열린집합 $V_x$로 가는 미분동형이므로, $O$를 $O \cap S_x$로 줄여 $O \subseteq S_x$라 해도 된다. 그러면 $q(O)$는 $p$를 품는 $\mathcal{P}^n$의 열린집합이다. $q(y) \in q(O)$, $y \in O$에서의 값이
$$
\begin{aligned}
&d_yq(w_i(y)) \\
&= \operatorname{vec}\bigl(y\,w_i(y)^T + w_i(y)\,y^T\bigr)
\end{aligned}
$$
인 $n$개의 함수는 $y$의 연속함수에 연속인 역함수 $q(O) \to O$를 합성한 것이므로 연속이고, $\bar{o}$의 정의에 의해 모든 점에서 $\bar{o}$의 양의 기저를 이룬다. 따라서 $\bar{o}$는 $\mathcal{P}^n$의 방향이다.

**(5).** 완비 (6)을 $\mathbb{R}^2$와 점 $0$에 쓰면 $M$은 연결이고 완비가 아니다. [[riemann-curvature-tensor|리만 곡률]]의 (5)의 (ii)에 의해 $R = 0$이므로 단면곡률의 (3)에 의해 $K_g = 0$이다. $p \in M$이라 하자. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (5)에 의해 $\mathscr{E}_p = \mathbb{R}^2 - \{-sp : s \ge 1\}$이고 $\exp_p(v) = p + v$이다. $T_pM = \mathbb{R}^2$이므로 $\mathscr{E}_p \ne T_pM$이다. $\exp_p$는 평행이동을 제한한 것이므로 단사이고, 그 상은
$$
\mathbb{R}^2 - \{(1 - s)p : s \ge 1\}
$$
이다. $s = 2$로 두면 $-p$가 상에 들지 않고 $-p \in M$이므로 전사가 아니다. 피복 사상은 전사이므로 $\exp_p$는 피복 사상이 아니다.
:::

## 예시와 반례

:::example[가정과 예의 짝]
정리마다 빠진 가정과 그때 무너지는 결론은 다음과 같습니다.

- [[bonnet-myers-theorem|보네–마이어스 정리]]: 포물면은 완비이고 곡률이 양수이지만 양의 아래 한계가 없고, 콤팩트가 아닙니다.
- 싱의 정리: $\mathcal{P}^2$는 방향을 줄 수 없고 $\mathcal{P}^3$은 차원이 홀수입니다. 둘 다 나머지 가정을 만족하지만 단일연결이 아닙니다.
- [[cartan-hadamard-theorem|카르탕–아다마르 정리]]: 점을 뺀 평면은 곡률이 $0$이지만 완비가 아니고, 지수 사상이 피복 사상이 아닙니다.
:::

:::example[음이 아닌 것으로는 모자란다]
$\mathbb{S}^2 \frown \mathbb{S}^1$의 유도 계량은 곱 계량이고, 리치 곡률은 두 몫의 합입니다([[curvature-examples|곡률의 계산]]의 (4)의 (iii)). 접벡터 $v \frown w$에서 $\operatorname{Ric}(v \frown w, v \frown w) = \lVert v \rVert^2 \ge 0$입니다. $v = 0$이고 $w \ne 0$이면 $0$입니다. 콤팩트이고 리치 곡률이 $0$ 이상이지만 기본군은 무한군입니다. (2)의 부등호를 $\ge$로 바꿀 수 없습니다.
:::

:::counterexample[양수라는 것과 어떤 양수 이상이라는 것은 다르다]
(2)의 증명은 최솟값을 콤팩트에서 얻습니다. 포물면 $E$에서는 단위 접벡터 $v$에서 $\operatorname{Ric}(v, v) = K_g$이고(리치 곡률과 스칼라 곡률의 (5)의 (ii)) 이 값의 하한은 $0$입니다. 하한은 어느 점에서도 얻어지지 않습니다. 그래도 $E$의 기본군은 원소가 하나뿐입니다. $E$가 $\mathbb{R}^2$와 위상동형이기 때문입니다. 이 예에서 무너지는 결론은 기본군이 아니라 콤팩트입니다.
:::

:::counterexample[점을 뺀 평면에도 완비이고 평탄한 계량이 있다]
(5)의 결론은 다양체가 아니라 계량의 탓입니다. $x = (\rho\cos\theta, \rho\sin\theta)$를 $(\cos\theta, \sin\theta, \ln\rho)$로 보내는 사상은 $\mathbb{R}^2 - \{0\}$에서 원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$으로 가는 미분동형입니다. 원기둥의 유도 계량을 이 사상으로 끌어오면 완비이고 곡률이 $0$인 계량을 얻고, 이 계량의 지수 사상은 카르탕–아다마르 정리에 의해 피복 사상입니다. 원점으로 다가가는 길이 이 계량에서는 무한히 깁니다.
:::

## 확인 질문

:::check[완비인 계량만 생각하면 𝕊² ⌢ ℝ¹ 에는 리치 곡률이 어떤 양수 이상인 계량이 있을 수 있는가?]
있을 수 없습니다. 있다면 보네–마이어스 정리의 (2)에 의해 $\mathbb{S}^2 \frown \mathbb{R}^1$이 콤팩트여야 하지만, 이것은 $\mathbb{R}^4$에서 유계가 아니므로 콤팩트가 아닙니다. 이 결론은 기본군으로는 얻을 수 없습니다. $\mathbb{S}^2 \frown \mathbb{R}^1$은 단일연결입니다.
:::

:::check[(4)의 (ii)의 증명에서 n 이 짝수이면 어디가 달라지는가?]
$n + 1$이 홀수이므로 $(-x, -w_1, \dots, -w_n)$은 표준 방향의 음의 기저입니다. 그러면 $x$에서 내려보낸 방향과 $-x$에서 내려보낸 방향이 서로 반대이고, $\bar{o}_p$를 정할 수 없습니다. 이것만으로 방향을 줄 수 없다는 증명이 끝나는 것은 아니지만, (i)의 결론과 맞습니다.
:::

---
title: 리치 곡률이 양으로 눌리면 기본군은 유한하다
title_en: Ricci Curvature Bounded Below by a Positive Constant Forces a Finite Fundamental Group
aliases: [마이어스 정리의 기본군에 관한 부분, 양의 리치 곡률과 유한한 기본군, finiteness of the fundamental group, Myers' theorem on the fundamental group]
kind: theorem
field: differential-geometry
msc: ["53C20", "57M05"]
level: undergrad
summary: 완비인 리만 다양체에서 길이가 정해진 수 이하인 고리가 대표하는 기본군의 원소는 유한 개이다. 리치 곡률이 반지름이 r 인 구면의 값 이상이면 기본군의 모든 원소를 길이가 πr 이하인 고리가 대표하므로 기본군은 유한군이다.
requires: [homotopy-of-nearby-loops, shortest-loop-in-a-homotopy-class, fundamental-group, length-in-a-riemannian-metric, exponential-map-of-a-riemannian-manifold, hopf-rinow-theorem, ricci-and-scalar-curvature, path-homotopy, finite-set, connected-space, smooth-manifold-in-rn, riemannian-metric, bonnet-myers-theorem, riemannian-distance, uniform-normal-radius, riemannian-geodesic, compact-space, continuous-image-of-compact, closed-subset-of-compact, rn-identifications-and-concatenation, continuous-on-compact-is-uniformly-continuous, riemannian-geodesic-examples, curvature-of-spheres-and-hypersurfaces, closed-geodesic-examples, curvature-examples, fundamental-group-of-circle, complete-riemannian-manifolds]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Bonnet–Myers diameter theorem 소소절의 마지막 정리와 증명의 마지막 문단 (원고 1951–2014행)"
    checked: original
    note: "(3)의 결론이 있다. 출처는 보편 피복 공간에 계량을 끌어와 그것도 콤팩트라는 것을 보이고, 섬유가 콤팩트 공간의 닫힌 이산 부분집합이므로 유한하다고 한다. 이 항목은 보편 피복 공간을 쓰지 않고, 길이가 유계인 고리의 경로류가 유한 개라는 (1)과 짧은 대표가 있다는 (2)로 증명한다."
  - ref: mantegazza-oronzio-distance-functions
    loc: "The Bonnet–Myers theorem and Synge's lemma 절, Theorem 4.2 뒤의 문단, p.17"
    checked: original
    note: "보편 피복 공간으로 옮기면 기본군이 유한하다는 말이 한 문장으로 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
고리는 [[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]], 가장 짧은 고리는 [[shortest-loop-in-a-homotopy-class|호모토피류 안의 가장 짧은 고리]], 기본군 $\pi_1(M, p)$는 [[fundamental-group|기본군]], 경로류 $[\sigma]$는 [[path-homotopy|경로 호모토피와 경로류]], 조각마다 연속미분가능한 곡선과 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 지수 사상 $\exp_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 완비는 [[hopf-rinow-theorem|호프–리노 정리]], 리치 곡률 $\operatorname{Ric}$은 [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]], 유한집합은 [[finite-set|유한집합]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 완비인 [[riemannian-metric|리만 계량]]이고 $p \in M$이다.

$\exp_p(v) = p$인 $v \in T_pM$에 대하여 $s$에서의 값이 $\exp_p(sv)$인 고리를 $c_v : [0, 1] \to M$으로 쓴다. 완비이므로 $\exp_p$는 $T_pM$ 전체에서 정해지고, $c_v$는 길이가 $|v|_g$인 측지선이다.

다음이 성립한다.

1. (짧은 고리의 경로류는 유한 개이다) $\ell_0 \ge 0$이 실수라 하자. $a \in \pi_1(M, p)$ 가운데 $\ell_g(\sigma) \le \ell_0$인 조각마다 연속미분가능한 $\sigma \in a$가 있는 것은 유한 개이다.
2. (짧은 대표) $m \ge 2$이고 $r > 0$이며, 모든 $q \in M$과 $|v|_g = 1$인 모든 $v \in T_qM$에서
   $$
   \operatorname{Ric}_q(v, v) \ge \frac{m - 1}{r^2}
   $$
   이라 하자. 그러면 모든 $a \in \pi_1(M, p)$에 대하여 $|v|_g \le \pi r$이고 $\exp_p(v) = p$이며 $a = [c_v]$인 $v \in T_pM$이 있다.
3. (유한한 기본군) (2)의 가정이 성립하면 $\pi_1(M, p)$는 유한군이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a complete Riemannian metric $g$, and let $p \in M$. For $v \in T_pM$ with $\exp_p(v) = p$ let $c_v : [0, 1] \to M$ be the loop $s \to \exp_p(sv)$; it is a geodesic of length $|v|_g$.

1. (Short loops lie in finitely many classes) Let $\ell_0 \ge 0$. Only finitely many $a \in \pi_1(M, p)$ contain a piecewise continuously differentiable loop $\sigma$ with $\ell_g(\sigma) \le \ell_0$.
2. (Short representatives) Let $m \ge 2$ and $r > 0$, and suppose $\operatorname{Ric}_q(v, v) \ge (m - 1)r^{-2}$ for all $q \in M$ and all $v \in T_qM$ with $|v|_g = 1$. Then for every $a \in \pi_1(M, p)$ there is $v \in T_pM$ with $|v|_g \le \pi r$, $\exp_p(v) = p$ and $a = [c_v]$.
3. (Finite fundamental group) Under the hypotheses of (2), $\pi_1(M, p)$ is a finite group.
:::

## 직관

길이가 정해진 밧줄을 못 하나에 두 끝을 모두 묶고 공간에 감는다고 합시다. 밧줄이 짧으면 감는 방법이 몇 가지뿐입니다. 멀리 돌아가는 방법은 밧줄이 모자라기 때문입니다. (1)은 이 말을 완비인 모든 리만 다양체에서 증명합니다. 다양체가 콤팩트가 아니어도 좋습니다.

원이나 도넛 위에서는 몇 바퀴든 감을 수 있습니다. 바퀴 수가 늘수록 밧줄이 길어져야 하므로 (1)과 어긋나지 않습니다. 그런데 리치 곡률이 양으로 눌린 공간에서는 긴 밧줄이 필요하지 않습니다. 팽팽하게 당긴 밧줄은 측지선이고, 길이가 $\pi r$를 넘으면 보네–마이어스 정리가 그것을 더 줄여 줍니다. 그러므로 감는 방법마다 길이가 $\pi r$ 이하인 밧줄이 있고, 그런 방법은 유한 개입니다.

(1)이 콤팩트에서 나오는 과정도 단순합니다. 팽팽한 밧줄은 출발하는 속도 $v$로 정해지고, 길이가 $\ell_0$ 이하인 $v$ 전체는 콤팩트 집합을 이룹니다. $v$를 조금 바꾸면 감는 방법은 그대로입니다. 조금씩 움직여서는 바뀌지 않는 값은 콤팩트 집합에서 유한 개뿐입니다.

## 증명

:::idea
길이가 $\ell_0$ 이하인 측지선 고리는 접벡터의 콤팩트 집합으로 매개되고, 접벡터를 경로류로 보내는 함수는 가까운 벡터에서 같은 값을 갖는다. 리치 곡률의 가정이 있으면 가장 짧은 대표의 길이가 $\pi r$를 넘을 수 없다.
:::

:::hint
$\exp_p(v) = p$이고 $|v|_g \le \ell_0$인 $v$ 전체의 집합이 콤팩트라는 것을 먼저 보인다. 두 벡터 $v$, $w$가 가까우면 $c_v$와 $c_w$는 모든 시각에 가깝다.
:::

:::hint
경로류마다 그 경로류를 주는 $v$ 전체의 집합을 생각하면 서로 겹치지 않는 열린집합의 덮개가 된다. 벡터를 골라 늘어놓을 필요가 없다.
:::

:::hint
(2)에서 가장 짧은 고리의 길이가 $\pi r$보다 크면 보네–마이어스 정리의 (1)이 주는 변분을 쓴다. 움직인 고리가 같은 경로류에 들 만큼 조금만 움직인다.
:::

:::proof
"고리 (n)"은 가까운 고리는 호모토픽하다의 번호, "가장 짧은 고리 (n)"은 호모토피류 안의 가장 짧은 고리의 번호, "지수 사상 (n)"은 지수 사상의 번호이다. $c_v$가 길이 $|v|_g$인 측지선이라는 것은 호프–리노 정리의 (2)의 (c)와 지수 사상 (2), [[riemannian-geodesic|리만 측지선]]의 (2)의 (i)에서 나온다.

**(1).** 두 집합
$$
\begin{aligned}
B &= \{v \in T_pM : |v|_g \le \ell_0\}, \\
\mathcal{V} &= \{v \in B : \exp_p(v) = p\}
\end{aligned}
$$
를 생각한다. 지수 사상 (5)를 $C = \{p\}$에 쓰면 $v \in B$인 $p \frown v$ 전체의 집합은 콤팩트이고, $B$는 그 연속인 상이므로 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). $\exp_p$는 연속이므로 $\mathcal{V}$는 $B$에서 닫힌집합이고, 따라서 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)). $v \in \mathcal{V}$에 $\Phi(v) = [c_v]$를 주는 함수 $\Phi : \mathcal{V} \to \pi_1(M, p)$를 생각한다.

*$\Phi$는 가까운 점에서 같은 값을 갖는다.* 호프–리노 정리의 (1)의 (ii)에 의해 $C = \{q \in M : d_g(p, q) \le \ell_0\}$은 콤팩트이다. $\varepsilon$을 $C$의 고른 정규 반지름이라 하자([[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 (1)). $v \in \mathcal{V}$이고 $s \in [0, 1]$이면 $d_g(p, c_v(s)) \le s|v|_g \le \ell_0$이므로 $c_v(s) \in C$이다([[riemannian-distance|리만 거리와 그 위상]]의 (4)의 (i)). $0 \le s \le 1$이고 $v \in \mathcal{V}$인 점 $se_1 \frown v$ 전체의 집합은 콤팩트이고([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)), 이 점을 $\exp_p(sv)$로 보내는 함수는 이 집합에서 거리공간 $(M, d_g)$로 가는 연속함수이다(리만 거리와 그 위상의 (3)의 (i)). 따라서 이 함수는 고르게 연속이고([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)), $\eta > 0$이 있어 $v, w \in \mathcal{V}$이고 $\lVert v - w \rVert < \eta$이면 모든 $s \in [0, 1]$에서
$$
d_g(c_v(s), c_w(s)) < \varepsilon
$$
이다. $c_v$와 $c_w$는 둘 다 $p$에서 시작하고 $p$에서 끝나므로 고리 (1)에 의해 경로 호모토픽이고, $\Phi(v) = \Phi(w)$이다.

*$\Phi$의 값은 유한 개이다.* $a \in \Phi(\mathcal{V})$에 대하여 $U_a = \{v \in \mathcal{V} : \Phi(v) = a\}$라 하자. 앞 문단에 의해 $U_a$는 $\mathcal{V}$에서 열린집합이다. $U_a$들은 공집합이 아니고 서로소이며 합집합이 $\mathcal{V}$이다. $\mathcal{V}$가 콤팩트이므로 이 집합족에는 $\mathcal{V}$를 덮는 유한 부분족이 있다([[compact-space|열린 덮개와 콤팩트 공간]]의 정의). 서로소이고 공집합이 아니므로 하나라도 빠지면 $\mathcal{V}$를 덮지 못한다. 따라서 이 집합족 자체가 유한집합이고, $a$를 $U_a$로 보내는 함수는 단사이므로 $\Phi(\mathcal{V})$도 유한집합이다.

*짧은 고리는 모두 $\Phi$의 값을 준다.* $a \in \pi_1(M, p)$이고 $\sigma_0 \in a$가 조각마다 연속미분가능하며 $\ell_g(\sigma_0) \le \ell_0$이라 하자. 가장 짧은 고리 (2)의 (ii)와 (i)에 의해 $a$의 가장 짧은 고리이고 측지선인 $\sigma : [0, 1] \to M$이 있다. $v = \sigma'(0)$이라 하면 리만 측지선의 (4)의 (ii)와 지수 사상 (2)에 의해 $\sigma(s) = \exp_p(sv)$, 곧 $\sigma = c_v$이다. $\exp_p(v) = \sigma(1) = p$이고 $|v|_g = \ell_g(\sigma) \le \ell_g(\sigma_0) \le \ell_0$이므로 $v \in \mathcal{V}$이고 $a = \Phi(v)$이다. 그러므로 (1)의 원소는 모두 유한집합 $\Phi(\mathcal{V})$에 든다.

**(2).** $a \in \pi_1(M, p)$라 하자. 앞 문단에서와 같이 $a$의 가장 짧은 고리인 $c_v$가 있다. $L = |v|_g$라 하고 $L > \pi r$라고 가정하자. $t$에서의 값이 $c_v(t/L)$인 $\gamma : [0, L] \to M$은 속력이 $1$인 측지선이다(리만 측지선의 (5)). $|\gamma'(t)|_g = 1$이므로 [[bonnet-myers-theorem|보네–마이어스 정리]]의 (1)을 쓸 수 있다. 그것이 주는 수와 변분을 $\delta$, $f$라 하자. $\varepsilon$을 콤팩트 집합 $c_v([0, 1])$의 고른 정규 반지름이라 하고 $0 < s_0 < \delta$, $s_0 < \varepsilon$인 $s_0$을 잡아, $u \in [0, 1]$에서의 값이 $f(Lu, s_0)$인 곡선을 $\tau : [0, 1] \to M$이라 하자. $f$는 끝점을 고정하므로 $\tau(0) = \tau(1) = p$이고, 모든 $u$에서
$$
d_g(c_v(u), \tau(u)) \le s_0 < \varepsilon
$$
이다. 고리 (1)에 의해 $\tau$는 $c_v$와 경로 호모토픽이므로 $\tau \in a$이다. 그런데 $\ell_g(\tau) = \ell_g(f_{s_0}) < \ell_g(\gamma) = \ell_g(c_v)$이다. 이것은 $c_v$가 $a$의 가장 짧은 고리라는 것에 어긋난다. 따라서 $|v|_g \le \pi r$이다.

**(3).** (2)에 의해 $\pi_1(M, p)$의 모든 원소는 길이가 $\pi r$ 이하인 측지선 $c_v$를 갖는다. (1)을 $\ell_0 = \pi r$에 쓰면 $\pi_1(M, p)$는 유한집합이다.
:::

## 예시와 반례

:::example[구면]
$m \ge 2$이고 $r > 0$일 때 $\mathbb{S}^m(r)$는 상수곡률 $r^{-2}$을 가지므로([[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)) (2)의 가정을 만족합니다. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)의 (ii)에 의해 $\exp_p$는 $\lVert v \rVert < \pi r$에서 단사이고 $\lVert v \rVert = \pi r$이면 값이 $-p$입니다. 그러므로 $\lVert v \rVert \le \pi r$이고 $\exp_p(v) = p$인 $v$는 $0$뿐이고, 기본군의 원소는 상수 연속 경로의 경로류 하나입니다. 구면의 리치 곡률과 측지선만으로 $\mathbb{S}^m(r)$가 단일연결이라는 것을 다시 얻었습니다.
:::

:::example[평평한 토러스에서 짧은 고리 세기]
$\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$의 한 점 $p$에서의 고리를 봅시다. [[closed-geodesic-examples|닫힌 측지선의 예]]의 감는 쌍 $z \in \mathbb{Z}^2$이 다르면 경로류가 다릅니다. 감는 쌍이 같으면 같은 점에서 시작하는 두 들어올림의 끝점이 같으므로, 평면에서 둘을 선분으로 이어 옮기는 호모토피를 내려보내면 경로 호모토픽입니다. 감는 쌍이 $z$인 고리의 길이는 $2\pi\lVert z \rVert$ 이상이고, $p$를 지나는 닫힌 측지선이 이 값을 줍니다(닫힌 측지선의 예의 (1)의 (iii)). 길이가 $10$ 이하이려면 $\lVert z \rVert \le \tfrac{10}{2\pi} \approx 1.59$여야 하므로 $z$는 $(0, 0)$, $(\pm 1, 0)$, $(0, \pm 1)$, $(\pm 1, \pm 1)$의 아홉 개입니다. (1)이 말하는 대로 유한 개입니다.
:::

:::counterexample[리치 곡률이 0이면]
앞 예의 토러스는 콤팩트이므로 완비이고 곡률이 $0$입니다([[curvature-examples|곡률의 계산]]의 (5)의 (iii)). 감는 쌍이 무한히 많으므로 기본군은 무한군입니다. 모든 길이를 한꺼번에 막아 주는 수 $\pi r$가 없습니다.
:::

:::counterexample[차원이 1이면]
원 $\mathbb{S}^1$은 완비이고 $m = 1$로 둔 부등식 $0 \ge 0$을 모든 $r$에서 만족하지만, 기본군은 무한군입니다([[fundamental-group-of-circle|원의 기본군]]의 (6)). (2)와 (3)에서 $m \ge 2$를 뺄 수 없습니다.
:::

:::counterexample[완비를 빼면]
$\mathbb{S}^2$에서 $e_3$과 $-e_3$을 뺀 $M$의 유도 계량은 상수곡률 $1$을 가지므로 $r = 1$에서 부등식을 만족합니다. 그러나 적도를 $n$바퀴 도는 고리들은 $n$이 다르면 경로 호모토픽이 아닙니다. 점 $x$를 $(x_1, x_2)$의 방향의 단위벡터로 보내는 연속 사상 $M \to \mathbb{S}^1$이 이 고리를 원을 $n$바퀴 도는 고리로 보내기 때문입니다. 기본군은 무한군이고, [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (6)의 (i)을 $\mathbb{S}^2 - \{e_3\}$에 쓰면 이 계량은 완비가 아닙니다.
:::

## 확인 질문

:::check[(1)은 기본군이 무한군일 때에도 성립한다. 두 사실이 어긋나지 않는 까닭은?]
(1)은 길이의 한계 $\ell_0$을 하나 정했을 때의 말입니다. 기본군이 무한군이면 $\ell_0$을 키울수록 경로류가 더 나타나고, 그 수에는 한계가 없습니다. 모든 경로류가 한 한계 안에 나타난다는 것이 (2)이고, 여기에 리치 곡률의 가정이 쓰입니다.
:::

:::check[(2)의 측지선 c_v 는 닫힌 측지선이라고 말할 수 있는가?]
이 정리만으로는 말할 수 없습니다. 밑점 $p$를 고정하고 가장 짧은 고리를 얻었으므로 $p$에서 꺾여 있을 수 있습니다. 곧 $c_v'(1)$이 $c_v'(0)$과 같다는 보장이 없습니다.
:::

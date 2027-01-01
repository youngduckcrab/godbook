---
title: 지수 사상의 가우스 보조정리
title_en: The Gauss Lemma for the Exponential Map
aliases: [가우스 보조정리, 리만 기하의 가우스 보조정리, Gauss lemma, Gauss's lemma in Riemannian geometry]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 지수 사상의 미분은 원점에서 뻗는 방향과 다른 방향의 내적을 지킨다. 그래서 한 점에서 뻗어 나가는 측지선은 접공간의 구면의 상과 직교하고, 접공간의 곡선을 지수 사상으로 옮긴 곡선의 길이는 원점에서의 거리가 변한 양 이상이다.
requires: [exponential-map-of-a-riemannian-manifold, riemannian-metric, length-in-a-riemannian-metric, smooth-manifold-in-rn, covariant-derivative-along-a-map, levi-civita-connection, riemannian-geodesic, intermediate-value-theorem, piecewise-c1-function, riemannian-geodesic-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Further properties of geodesics 소절 (원고 1090–1137행, 1139–1170행); Definitions and basic properties 소절의 측지 극좌표 꼴 (원고 701–808행)"
    checked: original
    note: "출처는 먼저 측지선이 주는 좌표에서 계량이 극좌표 꼴이라는 것을 증명하고 (1)의 식을 그 좌표 근방에서 따름정리로 적는다(802–808행). 뒤에서는 근방의 제한 없이 (1)의 식을 야코비 장으로 증명한다. 이 항목은 측지선의 족을 두 방향으로 미분해 정의역 전체에서 (1)을 얻는다. 미분의 순서를 바꾸고 속력이 일정하다는 것을 쓰는 점은 출처의 앞 증명(723–748행)과 같다. (3)은 출처에서 원점에서 출발하는 곡선에 대해 증명한 길이의 부등식과 같은 방법으로 얻고, 출발점이 원점이 아닌 경우도 적는다."
  - ref: bishop-riemannian-geometry
    loc: "Lemma 5.5, Proposition 5.10, p.33"
    checked: original
    note: "출처는 속력이 같은 측지선들의 족에서 측지선의 속도와 변분장의 내적이 일정하다는 꼴로 적고, 지수 사상이 원점에서 뻗는 반직선과 직교하는 벡터를 측지선과 직교하는 벡터로 보낸다는 것을 따로 적는다. 두 진술에는 증명이 적혀 있지 않다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
지수 사상 $\exp_p : \mathscr{E}_p \to M$은 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 노름 $|v|_g$는 [[riemannian-metric|리만 계량]], 조각마다 연속미분가능한 곡선과 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 리만 계량이고 $p \in M$이다. $\mathscr{E}_p$는 부분공간 $T_pM$에서 열린집합이고 그 모든 점에서의 접공간은 $T_pM$이다. 따라서 $v \in \mathscr{E}_p$이면 미분 $d_v\exp_p$는 $T_pM$에서 $T_{\exp_p(v)}M$으로 가는 선형사상이다.

다음이 성립한다. 아래에서 $v \in \mathscr{E}_p$이고 $w \in T_pM$이며 $q = \exp_p(v)$이다.

1. (**가우스 보조정리**)
   $$
   \begin{aligned}
   &g_q\bigl(d_v\exp_p(v), d_v\exp_p(w)\bigr) \\
   &\quad = g_p(v, w)
   \end{aligned}
   $$
   이다.
2. (미분의 크기) $|d_v\exp_p(v)|_g = |v|_g$이다. $v \ne 0$이고 $\lambda = g_p(v, w)/|v|_g^2$이라 하면
   $$
   \begin{aligned}
   |d_v\exp_p(w)|_g &\ge |\lambda|\,|v|_g \\
   &= \frac{|g_p(v, w)|}{|v|_g}
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $d_v\exp_p(w) = \lambda\,d_v\exp_p(v)$일 때이다. $d_v\exp_p$가 단사이면 등호가 성립하는 것은 정확히 $w = \lambda v$일 때이다.
3. (접공간의 곡선을 옮긴 길이) $a < b$가 실수이고 $c : [a, b] \to \mathscr{E}_p$가 조각마다 연속미분가능한 곡선이면 $\exp_p \circ c$는 $M$ 안의 조각마다 연속미분가능한 곡선이고
   $$
   \begin{aligned}
   &\ell_g(\exp_p \circ c) \\
   &\quad \ge \bigl|\,|c(b)|_g - |c(a)|_g\,\bigr|
   \end{aligned}
   $$
   이다. 여기서 $|c(t)|_g$는 $c(t) \in T_pM$의 노름이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, and let $p \in M$. The set $\mathscr{E}_p$ is open in the linear space $T_pM$ and its tangent space at every point is $T_pM$. Hence for $v \in \mathscr{E}_p$ the derivative $d_v\exp_p$ is a linear map from $T_pM$ to $T_{\exp_p(v)}M$.

Let $v \in \mathscr{E}_p$, $w \in T_pM$ and $q = \exp_p(v)$.

1. (**Gauss lemma**) $g_q(d_v\exp_p(v), d_v\exp_p(w)) = g_p(v, w)$.
2. (Size of the derivative) $|d_v\exp_p(v)|_g = |v|_g$. If $v \ne 0$ and $\lambda = g_p(v, w)/|v|_g^2$, then $|d_v\exp_p(w)|_g \ge |\lambda||v|_g = |g_p(v, w)|/|v|_g$, with equality if and only if $d_v\exp_p(w) = \lambda d_v\exp_p(v)$. If $d_v\exp_p$ is injective, equality holds if and only if $w = \lambda v$.
3. (Length of the image of a curve in the tangent space) If $a < b$ and $c : [a, b] \to \mathscr{E}_p$ is a piecewise continuously differentiable curve, then so is $\exp_p \circ c$ in $M$, and $\ell_g(\exp_p \circ c) \ge \bigl||c(b)|_g - |c(a)|_g\bigr|$. Here $|c(t)|_g$ is the norm of $c(t) \in T_pM$.
:::

## 직관

잔잔한 물에 돌을 던지면 동그란 물결이 퍼집니다. 물결은 퍼져 나가는 방향과 수직입니다. 휘어진 땅의 한 점 $p$에서 사방으로 같은 속력의 사람들을 동시에 보내도 같은 일이 생깁니다. 같은 시각의 사람들이 이루는 줄은 각 사람이 가는 방향과 수직입니다. 땅이 얼마나 울퉁불퉁한지는 상관없습니다.

까닭은 모두의 속력이 같다는 데 있습니다. 이웃한 두 사람을 잇는 짧은 벡터를 생각하고, 이 벡터가 진행 방향으로 얼마나 기울었는지를 내적으로 잽시다. 한 사람이 조금 더 빠르다면 기울기가 시간에 따라 커집니다. 둘이 똑같이 빠르다면 기울기가 변할 까닭이 없습니다. 출발할 때는 둘이 한 점에 있어 기울기가 $0$이었으므로 계속 $0$입니다.

이 사실로 접공간의 지도에서 길이를 어림할 수 있습니다. 지도에서 가운데로부터 멀어지는 방향의 눈금은 정확합니다. 옆 방향의 눈금은 늘거나 줄지만, 멀어지는 방향과 섞이지 않습니다. 그래서 지도 위의 길을 실제 땅으로 옮기면, 그 길이는 적어도 가운데에서 멀어진 만큼은 됩니다((3)).

## 증명

:::idea
$t(v + sw)$의 상을 $f(t, s)$라 하면 $s$를 고정한 곡선은 측지선이고 속력은 $|v + sw|_g$이다. 두 방향의 편도함수의 내적을 $t$로 미분할 때 측지선이라는 것과 미분의 순서를 바꾸는 공식을 쓰면 상수가 나온다. (3)은 (2)를 적분한다.
:::

:::hint
$\partial_tf$와 $\partial_sf$의 내적은 $t = 0$에서 얼마인가?
:::

:::hint
$g(\partial_tf, \nabla_s\partial_tf)$는 $|\partial_tf|_g^2$을 $s$로 미분한 것의 절반이다.
:::

:::proof
"지수 (n)"은 지수 사상, "공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 번호이다. 공변미분은 [[levi-civita-connection|레비치비타 접속]]의 것이다.

**(1).** $(t, s)$를 $t(v + sw)$로 보내는 사상 $\mathbb{R}^2 \to T_pM$은 연속이고 $\mathscr{E}_p$는 열린집합이므로
$$
Q = \{(t, s) \in \mathbb{R}^2 : t(v + sw) \in \mathscr{E}_p\}
$$
는 $\mathbb{R}^2$의 열린집합이다. 지수 (2)에 의해 $0 \le t \le 1$이면 $(t, 0) \in Q$이고, 모든 실수 $s$에서 $(0, s) \in Q$이다. $f(t, s) = \exp_p(t(v + sw))$로 정한 $f : Q \to M$은 매끄럽다.

$s$를 고정하면 $(t, s) \in Q$인 $t$ 전체는 구간 $I_{p,v+sw}$이고 $f(t, s) = \gamma_{p,v+sw}(t)$이다(지수 (2)). 이것은 측지선이므로 $Q$에서 $\nabla_t\partial_tf = 0$이고, 속력이 일정하므로([[riemannian-geodesic|리만 측지선]]의 (2)의 (i)) $Q$에서
$$
|\partial_tf(t, s)|_g^2 = |v + sw|_g^2
$$
이다. $0 \le t \le 1$에서 $h(t) = g(\partial_tf, \partial_sf)(t, 0)$이라 하자. 공변미분 (3)과 (4)에 의해 $(t, 0)$에서
$$
\begin{aligned}
h'(t) &= g(\nabla_t\partial_tf, \partial_sf) \\
&\quad + g(\partial_tf, \nabla_t\partial_sf) \\
&= g(\partial_tf, \nabla_s\partial_tf) \\
&= \tfrac{1}{2}\partial_s|\partial_tf|_g^2
\end{aligned}
$$
이다. 마지막 것은 $|v + sw|_g^2 = |v|_g^2 + 2s\,g_p(v, w) + s^2|w|_g^2$을 $s = 0$에서 미분한 것의 절반이므로 $g_p(v, w)$이다. 모든 $s$에서 $f(0, s) = p$이므로 $\partial_sf(0, 0) = 0$이고 $h(0) = 0$이다. 따라서 $h(1) = g_p(v, w)$이다. 한편 연쇄법칙에 의해 $\partial_tf(1, 0) = d_v\exp_p(v)$, $\partial_sf(1, 0) = d_v\exp_p(w)$이다.

**(2).** 첫 식은 (1)에서 $w = v$로 둔 것이다. $v \ne 0$이라 하고 $u = w - \lambda v$라 하면 $g_p(v, u) = 0$이다. (1)에 의해 $d_v\exp_p(v)$와 $d_v\exp_p(u)$의 내적은 $0$이므로
$$
\begin{aligned}
&|d_v\exp_p(w)|_g^2 \\
&\quad = \lambda^2|v|_g^2 + |d_v\exp_p(u)|_g^2
\end{aligned}
$$
이다. 부등식이 나오고, 등호가 성립하는 것은 정확히 $d_v\exp_p(u) = 0$일 때이다. $d_v\exp_p$가 단사이면 이것은 $u = 0$과 같다.

**(3).** 첫 주장은 계량으로 잰 곡선의 길이의 (4)이다. $\mathscr{E}_p$가 다양체이고 $\exp_p$가 매끄럽기 때문이다. 같은 (4)에 의해 유한 개의 점을 빼고 $(\exp_p \circ c)'(t) = d_{c(t)}\exp_p(c'(t))$이다. $\rho(t) = |c(t)|_g$라 하자. $\rho(a) = \rho(b)$이면 보일 것이 없다. 곡선을 뒤집어도 길이가 같으므로(같은 항목의 (2)의 (iii)) $\rho(a) < \rho(b)$라 하자.

$\rho$는 연속이므로 $\rho(t) = \rho(a)$인 $t \in [a, b]$ 가운데 가장 큰 것 $t_0$이 있고, $t_0 < b$이다. 사잇값 정리에 의해([[intermediate-value-theorem|사잇값 정리]]의 (1)) $t_0 < t \le b$이면 $\rho(t) > \rho(a) \ge 0$이다. $t_0 < s < b$라 하자. $[s, b]$에서 $\rho^2 = g_p(c, c)$는 양수이고 조각마다 연속미분가능하므로 $\rho$도 그렇고([[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (8)), 유한 개의 점을 빼고 (2)에 의해
$$
\begin{aligned}
\rho'(t) &= \frac{g_p(c(t), c'(t))}{\rho(t)} \\
&\le |d_{c(t)}\exp_p(c'(t))|_g
\end{aligned}
$$
이다. 적분하면 $\rho(b) - \rho(s) \le \ell_g(\exp_p \circ c|_{[s, b]}) \le \ell_g(\exp_p \circ c)$이다. 이것이 $t_0 < s < b$인 모든 $s$에서 성립하고 $\rho$가 $t_0$에서 연속이므로 $\rho(b) - \rho(a) \le \ell_g(\exp_p \circ c)$이다.
:::

## 예시와 반례

:::example[구면에서 확인하기]
단위구면 $\mathbb{S}^2$의 유도 계량에서 $p = e_3$, $v = \theta e_1$($0 < \theta < \pi$), $w = e_2$라 합시다. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)에서 $\exp_p(v) = (\sin\theta, 0, \cos\theta)$이고
$$
\begin{aligned}
d_v\exp_p(v) &= \theta(\cos\theta, 0, -\sin\theta), \\
d_v\exp_p(w) &= \Bigl(0, \frac{\sin\theta}{\theta}, 0\Bigr)
\end{aligned}
$$
입니다. 첫째 벡터의 길이는 $\theta = |v|_g$이고 둘은 직교합니다. 둘째 벡터의 길이는 $w$의 길이 $1$보다 짧습니다. 가운데에서 멀어지는 방향의 길이는 그대로이고 옆 방향의 길이는 줄었습니다.
:::

:::example[평면]
$\mathbb{R}^n$의 유도 계량에서는 $\exp_p(v) = p + v$이므로 $d_v\exp_p$가 항등사상이고 (1)은 당연한 식입니다. (3)은 평면의 곡선의 길이가 원점까지의 거리의 차보다 짧지 않다는 말입니다.
:::

:::counterexample[다른 두 방향의 내적은 지켜지지 않는다]
(1)에서 두 벡터 가운데 하나는 $v$의 방향이어야 합니다. 첫 예의 구면에서 $v = \theta e_1$, $w = e_2$이면 $|d_v\exp_p(w)|_g = \sin\theta/\theta$이고 이것은 $|w|_g = 1$과 다릅니다. 지수 사상은 이 구면에서 등거리사상이 아닙니다.
:::

:::counterexample[미분이 단사가 아니면 (2)의 마지막 주장은 틀린다]
단위구면에서 $p = e_3$, $v = \pi e_1$, $w = e_2$라 합시다. $d_v\exp_p(w)$의 길이는 $\sin\pi/\pi = 0$이고 $g_p(v, w) = 0$이므로 (2)의 부등식은 등식 $0 = 0$입니다. 그러나 $\lambda = 0$이고 $w \ne 0$이므로 $w = \lambda v$가 아닙니다.
:::

## 확인 질문

:::check[$v = 0$이면 (1)은 무엇을 말하는가?]
양쪽이 모두 $0$입니다. $v = 0$에서는 (1)이 아무 정보도 주지 않지만, 지수 사상의 (3)에 의해 $d_0\exp_p$가 항등사상이므로 이 점에서는 모든 내적이 지켜집니다.
:::

:::check[(3)에서 $c(a) = c(b)$이면 부등식은 쓸모가 있는가?]
없습니다. 오른쪽이 $0$이므로 길이가 $0$ 이상이라는 말일 뿐입니다. (3)은 가운데에서의 거리가 달라질 때에만 길이에 대한 정보를 줍니다.
:::

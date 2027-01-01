---
title: 호모토피류 안의 가장 짧은 고리
title_en: The Shortest Loop in a Homotopy Class
aliases: [닫힌 측지선, 가장 짧은 닫힌 측지선, 자유 호모토피류의 가장 짧은 고리, 측지선 고리, closed geodesic, periodic geodesic, geodesic loop, existence of closed geodesics]
kind: theorem
field: differential-geometry
msc: ["53C22", "58E10"]
level: undergrad
summary: 완비 리만 다양체에서는 기본군의 원소마다 가장 짧은 고리가 있고 그것은 측지선이다. 콤팩트 리만 다양체에서는 밑점을 움직여도 되는 호모토피류에도 가장 짧은 고리가 있고, 그것은 시작과 끝이 매끄럽게 이어지는 닫힌 측지선이다.
requires: [homotopy-of-nearby-loops, hopf-rinow-theorem, fundamental-group, continuous-path, length-in-a-riemannian-metric, riemannian-geodesic, connected-space, smooth-manifold-in-rn, riemannian-metric, compact-space, riemannian-distance, uniform-normal-radius, shortest-curves-in-a-normal-ball, pasting-lemma, reparametrization-of-paths, rn-identifications-and-concatenation, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, complete-riemannian-manifolds]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "7.2 Loops and Closed Geodesics, Proposition 7.8, p.49"
    checked: original
    note: "(2)와 (3)은 출처의 명제와 그 앞뒤의 설명과 같은 내용이다. 출처는 길이가 하한으로 줄어드는 고리의 열에 아르첼라–아스콜리 정리를 써서 극한을 얻는다고 설명한다. 이 항목은 고리를 꼭짓점이 유한 개인 꺾인 측지선으로 바꾸어 콤팩트 집합 위의 연속함수의 최솟값으로 만들고, 그 정리와 부분수열을 쓰지 않는다. 출처의 용어에서 closed geodesic은 시작점과 끝점이 같은 측지선이고, 속도까지 같은 것은 periodic geodesic이다. 이 항목의 닫힌 측지선은 뒤의 것이다."
  - ref: chua-riemannian-geometry
    loc: "Synge's theorem 소소절의 보조정리 (원고 1660–1692행)"
    checked: original
    note: "출처는 콤팩트 다양체의 자명하지 않은 호모토피류에 가장 짧은 닫힌 측지선이 있다는 보조정리를, 토막의 끝점과 속도가 수렴하는 부분수열로 증명한다. 극한이 같은 호모토피류에 드는 것과 밑점에서 꺾이지 않는 것은 따로 설명하지 않는다. 이 항목은 앞의 것을 가까운 고리는 호모토픽하다는 정리로, 뒤의 것을 출발점을 돌린 고리로 증명한다."
  - ref: martelli-geometric-topology
    loc: "4.1.4 Closed geodesics, p.113; Corollary 4.1.14, Corollary 4.1.15, p.114"
    checked: original
    note: "닫힌 측지선의 정의는 출처와 내용이 같다. 출처는 원에서 나가는 매끄러운 사상으로 정하고, 이 항목은 구간 위의 측지선의 양 끝 조건으로 정한다. 둘을 잇는 것이 (1)이다. 출처는 닫힌(콤팩트) 쌍곡 다양체에서 자명하지 않은 호모토피류마다 닫힌 측지선이 하나뿐이라는 것과, 완비 쌍곡 다양체에서 닫힌 측지선이 그 호모토피류에서 가장 짧다는 것을 적는다. 이 항목은 곡률을 가정하지 않으므로 하나뿐이라고 말하지 않는다. p.113은 같은 곡선을 여러 번 감는 닫힌 측지선의 감는 횟수를 multiplicity라 하며, 두 바퀴 도는 곡선에 관한 확인 질문이 그 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
고리, 자유 호모토픽, 꺾인 측지선은 [[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]], 완비인 리만 다양체는 [[hopf-rinow-theorem|호프–리노 정리]], 기본군 $\pi_1(M, p)$는 [[fundamental-group|기본군]], 상수 연속 경로는 [[continuous-path|연속 경로]]의 것이다. 조각마다 연속미분가능한 곡선, 길이 $\ell_g$, "유한 개의 점을 빼고"는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 측지선과 최대 측지선 $\gamma_{p,v}$, 그 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다.

**닫힌 측지선.** $a < b$이고 측지선 $\gamma : [a, b] \to M$이 상수 곡선이 아니며 $\gamma(a) = \gamma(b)$, $\gamma'(a) = \gamma'(b)$이면 $\gamma$를 **닫힌 측지선**(closed geodesic)이라 한다.

**가장 짧은 고리.** $\mathcal{A}$가 $M$의 고리의 집합이라 하자. $\sigma \in \mathcal{A}$가 조각마다 연속미분가능하고, $\mathcal{A}$에 드는 모든 조각마다 연속미분가능한 $\gamma$에서 $\ell_g(\sigma) \le \ell_g(\gamma)$이면 $\sigma$를 $\mathcal{A}$의 **가장 짧은 고리**라 한다.

다음이 성립한다.

1. (닫힌 측지선은 되풀이된다) $\gamma : [a, b] \to M$이 닫힌 측지선이고 $L = b - a$, $p = \gamma(a)$, $v = \gamma'(a)$라 하자. $I_{p,v} = \mathbb{R}$이고 모든 실수 $t$에서 $\gamma_{p,v}(t + L) = \gamma_{p,v}(t)$이다.
2. (밑점을 고정한 호모토피류) $p \in M$이고 $a \in \pi_1(M, p)$라 하자.
   - (i) $\sigma$가 $a$의 가장 짧은 고리이고 유한 개의 점을 빼고 속력 $|\sigma'(s)|_g$가 일정하면, $\sigma$는 측지선이다. $a$에 가장 짧은 고리가 있으면 그 가운데 측지선인 것이 있다.
   - (ii) $(M, g)$가 완비이면 $a$에 가장 짧은 고리가 있다. 그 길이가 $0$인 것은 정확히 $a$가 $\pi_1(M, p)$의 항등원일 때이다.
3. (자유 호모토피류) $M$이 [[compact-space|콤팩트]]이고 $\alpha$가 어떤 상수 연속 경로와도 자유 호모토픽이 아닌 $M$의 고리라 하자. $\alpha$와 자유 호모토픽인 고리 전체의 집합을 $\mathcal{F}$라 하면 다음이 성립한다.
   - (i) $\mathcal{F}$에 가장 짧은 고리가 있고 그 길이는 양수이다.
   - (ii) $\mathcal{F}$의 가장 짧은 고리 가운데 유한 개의 점을 빼고 속력이 일정한 것은 닫힌 측지선이고, 그런 것이 있다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$. Loops, free homotopy and broken geodesics are as in the theorem on nearby loops, and $\gamma_{p,v}$ is the maximal geodesic starting at $p$ with velocity $v$, defined on $I_{p,v}$.

**Closed geodesics.** Let $a < b$. A geodesic $\gamma : [a, b] \to M$ that is not a constant curve and satisfies $\gamma(a) = \gamma(b)$ and $\gamma'(a) = \gamma'(b)$ is a **closed geodesic**.

**Shortest loops.** Let $\mathcal{A}$ be a set of loops in $M$. A piecewise continuously differentiable $\sigma \in \mathcal{A}$ is a **shortest loop** of $\mathcal{A}$ if $\ell_g(\sigma) \le \ell_g(\gamma)$ for every piecewise continuously differentiable $\gamma$ in $\mathcal{A}$.

The following hold.

1. (Closed geodesics repeat) Let $\gamma : [a, b] \to M$ be a closed geodesic, $L = b - a$, $p = \gamma(a)$ and $v = \gamma'(a)$. Then $I_{p,v} = \mathbb{R}$ and $\gamma_{p,v}(t + L) = \gamma_{p,v}(t)$ for all real $t$.
2. (Homotopy classes with a fixed base point) Let $p \in M$ and $a \in \pi_1(M, p)$.
   - (i) If $\sigma$ is a shortest loop of $a$ whose speed $|\sigma'(s)|_g$ is constant except at finitely many points, then $\sigma$ is a geodesic. If $a$ has a shortest loop, then it has one that is a geodesic.
   - (ii) If $(M, g)$ is complete, then $a$ has a shortest loop. Its length is $0$ if and only if $a$ is the identity of $\pi_1(M, p)$.
3. (Free homotopy classes) Let $M$ be compact and let $\alpha$ be a loop in $M$ that is not freely homotopic to any constant path. Let $\mathcal{F}$ be the set of all loops freely homotopic to $\alpha$.
   - (i) $\mathcal{F}$ has a shortest loop, and its length is positive.
   - (ii) A shortest loop of $\mathcal{F}$ whose speed is constant except at finitely many points is a closed geodesic, and there is one.
:::

## 직관

도넛 모양의 틀에 고무줄을 한 바퀴 감고 놓으면 고무줄은 오므라들다가 더 줄어들 수 없는 자리에서 멈춥니다. 그 자리의 고무줄은 어디에서도 꺾이지 않습니다. 꺾인 곳이 있으면 그곳을 질러 가며 더 줄 수 있기 때문입니다. 이것이 닫힌 측지선입니다.

"줄어들다가 멈춘다"를 증명하려면 정말로 가장 짧은 것이 있는지를 보여야 합니다. 길이를 한없이 줄여 가도 그 끝에 고리가 없을 수도 있습니다. 나팔처럼 한쪽으로 갈수록 가늘어지는 곡면에 감긴 고무줄은 가는 쪽으로 미끄러지며 끝없이 짧아집니다.

여기에서 쓰는 방법은 고리를 구슬 목걸이로 바꾸는 것입니다. 고리를 짧은 토막으로 나누어 나눈 점에 구슬을 놓고, 이웃한 구슬을 가장 짧은 측지선으로 잇습니다. 길이는 늘지 않고 호모토피류도 그대로입니다. 구슬의 개수는 정해져 있으므로 구슬의 자리 전체는 유클리드 공간의 집합이고, 다양체가 콤팩트이거나 밑점이 고정되어 있으면 이 집합은 콤팩트입니다. 그러면 길이라는 연속함수는 최솟값을 갖습니다.

밑점에 못을 박은 고리는 못이 박힌 곳에서 꺾일 수 있습니다. 못을 빼면 그곳도 다른 점과 다를 것이 없으므로 꺾이지 않습니다.

## 증명

:::idea
길이가 정해진 수 이하인 고리를 꼭짓점이 $n + 1$개인 꺾인 측지선으로 바꾼다. 호모토피류를 정하면 가능한 꼭짓점의 집합은 콤팩트이고, 그 위에서 길이는 연속함수이다. 최소인 고리는 짧은 구간마다 가장 짧은 곡선이므로 측지선이다.
:::

:::hint
꼭짓점을 조금 움직이면 꺾인 측지선은 모든 시각에 조금만 움직인다. 그러면 호모토피류는 어떻게 되는가?
:::

:::hint
가장 짧은 고리의 짧은 토막을 더 짧은 곡선으로 바꿀 수 있다면 무엇에 어긋나는가? 바꾼 고리가 같은 호모토피류에 드는지 확인해야 한다.
:::

:::hint
(3)의 (ii)에서 밑점이 꺾이지 않는다는 것은 출발점을 반 바퀴 돌린 고리도 가장 짧은 고리라는 데에서 나온다.
:::

:::proof
"고리 (n)"은 가까운 고리는 호모토픽하다, "길이 (n)"은 계량으로 잰 곡선의 길이, "측지선 (n)"은 리만 측지선, "거리 (n)"은 [[riemannian-distance|리만 거리와 그 위상]], "고른 (n)"은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 번호이다. 곡선이라고만 하면 조각마다 연속미분가능한 것을 뜻한다.

**(1).** 측지선 (4)의 (ii)를 $\gamma$와 $t_1 = a$에 쓰면 $[0, L] \subseteq I_{p,v}$이고 $0 \le t \le L$에서 $\gamma(a + t) = \gamma_{p,v}(t)$이다. 따라서 $\gamma_{p,v}(L) = \gamma(b) = p$이고 $\gamma_{p,v}'(L) = \gamma'(b) = v$이다. 측지선 (5)의 (ii)를 $s = L$에 쓰면
$$
I_{p,v} = \{t \in \mathbb{R} : L + t \in I_{p,v}\}
$$
이고 모든 $t \in I_{p,v}$에서 $\gamma_{p,v}(t) = \gamma_{p,v}(L + t)$이다. 구간 $I_{p,v}$는 $0$을 품고 $L$만큼 옮겨도 변하지 않으므로 모든 정수 $k$에서 $kL$을 품는다. 따라서 $I_{p,v} = \mathbb{R}$이다.

**토막 바꾸기.** 다음을 보인다. $\sigma : [0, 1] \to M$이 곡선이고 $0 \le c < d \le 1$이며, $\varepsilon$이 $\sigma(c)$에서의 정규 반지름이고 $\ell_g(\sigma|_{[c, d]}) < \varepsilon$이라 하자. $\sigma|_{[c, d]}$가 가장 짧은 곡선이 아니면, $\sigma$와 경로 호모토픽이고 $\sigma$보다 길이가 작은 곡선이 있다.

거리 (4)의 (i)에 의해 $\sigma([c, d])$는 $B_g(\sigma(c), \varepsilon)$에 포함된다. [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]의 (3)의 (i)과 (2)의 (i)에 의해 $\sigma(c)$에서 $\sigma(d)$로 가는 길이가 $d_g(\sigma(c), \sigma(d))$인 측지선이 있고, 그 상도 이 공에 포함된다. 이것을 $[c, d]$ 위의 곡선 $\beta$로 다시 매긴다. $[c, d]$에서 $\beta$이고 나머지에서 $\sigma$인 곡선을 $\sigma_1$이라 하면 길이 (2)에 의해
$$
\begin{aligned}
&\ell_g(\sigma_1) = \ell_g(\sigma) \\
&\quad - \ell_g(\sigma|_{[c, d]}) \\
&\quad + d_g(\sigma(c), \sigma(d)) \\
&< \ell_g(\sigma)
\end{aligned}
$$
이다. 고리 (3)에 의해 $\sigma|_{[c, d]}$와 $\beta$를 $[0, 1]$로 옮긴 두 연속 경로 사이에는 경로 호모토피가 있다. 이것을 $[c, d]$로 되돌려 쓰고 $s \notin [c, d]$에서는 $t$에 관계없이 $\sigma(s)$로 두면, $s = c$, $s = d$에서 값이 맞으므로 [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 연속이고, $\sigma$에서 $\sigma_1$로의 경로 호모토피가 된다.

**(2)의 (i).** $\sigma$가 $a$의 가장 짧은 고리이고 $\ell = \ell_g(\sigma)$라 하자. $\ell = 0$이면 $\sigma$는 상수 곡선이고(길이 (3)) 측지선이다.

$\ell > 0$이라 하자. $\varepsilon$을 콤팩트 집합 $\sigma([0, 1])$의 고른 정규 반지름이라 하고(고른 (1)) $2\ell/n < \varepsilon$인 자연수 $n \ge 2$를 잡는다. 길이 (7)의 점 $0 = t_0 < \cdots < t_n = 1$을 잡고 $\ell_i = i\ell/n$, $s = s_{g,\sigma}$라 하면 $s(t_i) = \ell_i$이다. $1 \le i \le n - 1$이면 $\sigma|_{[t_{i-1}, t_{i+1}]}$의 길이는 $2\ell/n < \varepsilon$이다. 이것이 가장 짧은 곡선이 아니면 토막 바꾸기에 의해 $a$에 드는 더 짧은 곡선이 있으므로 $\sigma$가 가장 짧은 고리라는 것에 어긋난다. 따라서 가장 짧은 곡선이고, 고른 (3)에 의해 속력이 $1$인 측지선 $\sigma_i : [\ell_{i-1}, \ell_{i+1}] \to M$이 있어 $[t_{i-1}, t_{i+1}]$에서 $\sigma(t) = \sigma_i(s(t))$이다. 여기서 고른 (3)의 길이 함수는 $s - \ell_{i-1}$이므로 측지선의 시각을 $\ell_{i-1}$만큼 옮겼다.

$1 \le i \le n - 2$이고 $\ell_i \le x \le \ell_{i+1}$이면 $s(t) = x$인 $t \in [t_i, t_{i+1}]$가 있고 $\sigma_i(x) = \sigma(t) = \sigma_{i+1}(x)$이다. 그러므로 $[\ell_{i-1}, \ell_{i+1}]$에서 $\sigma_i$인 $\hat{\sigma} : [0, \ell] \to M$이 잘 정해지고 $\sigma = \hat{\sigma} \circ s$이다. $[0, \ell]$의 모든 점은 $[0, \ell]$에서 열린 구간으로서 어떤 $[\ell_{i-1}, \ell_{i+1}]$에 포함되는 것에 들므로, 측지선 (2)의 (ii)에 의해 $\hat{\sigma}$는 측지선이고 속력은 $1$이다.

유한 개의 점을 빼고 $|\sigma'|_g$가 일정하면 그 값은 $\ell$이고 $s(t) = \ell t$이므로(길이 (6)의 (i)) $\sigma(t) = \hat{\sigma}(\ell t)$는 측지선이다(측지선 (5)). 일반으로는 $t$에서의 값이 $\hat{\sigma}(\ell t)$인 측지선 $\gamma : [0, 1] \to M$을 생각한다. $\varphi(t) = s(t)/\ell$은 연속이고 $\varphi(0) = 0$, $\varphi(1) = 1$이며 $\sigma = \gamma \circ \varphi$이므로, [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (3)에 의해 $\gamma \in a$이다. $\ell_g(\gamma) = \ell$이므로 $\gamma$는 측지선인 가장 짧은 고리이다.

**꼭짓점의 집합.** $C \subseteq M$이 콤팩트이고 $\varepsilon$이 $C$의 고른 정규 반지름이며 $n$이 자연수라 하자. 꼭짓점 $x_0, \dots, x_n \in C$가 모든 $i$에서 $d_g(x_{i-1}, x_i) \le \varepsilon/2$를 만족하는 점 $x = x_0 \frown \cdots \frown x_n$ 전체의 집합을 $K$라 하자. $x_0, \dots, x_n \in C$인 점 전체의 집합은 콤팩트이고([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)을 되풀이해 쓴다) $d_g$는 연속이므로 $K$는 그 닫힌 부분집합이고 콤팩트이다. $K$의 점 $x$마다 고리의 정리의 꺾인 측지선 $c_x$가 있다.
$$
\lambda(x) = \sum_{i=1}^{n} d_g(x_{i-1}, x_i)
$$
라 하면 $\lambda : K \to \mathbb{R}$는 연속이고 고리 (4)의 (i)에 의해 $\lambda(x) = \ell_g(c_x)$이다.

다음을 보인다. 모든 $x \in K$에 대하여 $\eta > 0$이 있어, $y \in K$이고 $\lVert x - y \rVert < \eta$이며 $x_0 = y_0$, $x_n = y_n$이면 $c_x$와 $c_y$는 경로 호모토픽이고, $x_0 = x_n$, $y_0 = y_n$이면 $c_x$와 $c_y$는 자유 호모토픽이다. 고리 (4)의 (ii)에 의해 $se_1 \frown x$를 $c_x(s)$로 보내는 함수는 콤팩트 집합 $\{se_1 \frown x : 0 \le s \le 1,\ x \in K\}$에서 $(M, d_g)$로 가는 연속함수이다. 그 상 $C_1$은 콤팩트이므로 고른 정규 반지름 $\varepsilon_1$을 갖는다. 이 함수는 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)) $\eta > 0$이 있어, $\lVert x - y \rVert < \eta$이면 모든 $s \in [0, 1]$에서 $d_g(c_x(s), c_y(s)) < \varepsilon_1$이다. 고리 (1)을 $C_1$과 $\varepsilon_1$에 쓰면 된다.

**(2)의 (ii).** $a$가 항등원이면 $p$의 상수 연속 경로가 $a$에 들고 길이가 $0$이므로 가장 짧은 고리이다. 거꾸로 길이가 $0$인 곡선이 $a$에 들면 그것은 상수 곡선이므로(길이 (3)) $a$는 항등원이다([[fundamental-group|기본군]]의 (3)).

$a$가 항등원이 아니라 하자. 고리 (5)의 (ii)에 의해 $a$에 드는 곡선 $\gamma_0$이 있다. $L_0 = \ell_g(\gamma_0)$이라 하면 $L_0 > 0$이다. $(M, g)$가 완비이므로 호프–리노 정리의 (2)의 (d)에 의해 $C = \{x \in M : d_g(p, x) \le L_0\}$은 콤팩트이다. $\varepsilon$을 $C$의 고른 정규 반지름이라 하고 $L_0/n \le \varepsilon/2$인 자연수 $n$을 잡아 위의 $K$를 만든다.
$$
\begin{aligned}
&K_a = \{x \in K : x_0 = x_n = p, \\
&\quad c_x \in a\}
\end{aligned}
$$
라 하자. $x_0 = x_n = p$인 $x \in K$ 전체의 집합 $K_p$는 $K$의 닫힌 부분집합이므로 콤팩트이다. 앞 문단에 의해 $x \in K_p$에 가까운 $y \in K_p$에서는 $c_y$가 $c_x$와 경로 호모토픽이다. 그러므로 $K_a$와 $K_p - K_a$는 둘 다 $K_p$에서 열린집합이고, $K_a$는 $K_p$의 닫힌 부분집합으로서 콤팩트이다.

$\gamma \in a$가 $\ell_g(\gamma) \le L_0$인 곡선이라 하자. $a$가 항등원이 아니므로 $L = \ell_g(\gamma) > 0$이다. 길이 (7)의 점 $0 = t_0 < \cdots < t_n = 1$을 잡고 $x_i = \gamma(t_i)$라 하자. 모든 $i$에서 $d_g(p, x_i) \le L \le L_0$이므로 $x_i \in C$이고, $t \in [t_{i-1}, t_i]$이면
$$
\begin{aligned}
&d_g(x_{i-1}, \gamma(t)) \le L/n \\
&\quad \le \varepsilon/2
\end{aligned}
$$
이다. 따라서 $x = x_0 \frown \cdots \frown x_n \in K$이고 고리 (5)의 (i)에 의해 $c_x$는 $\gamma$와 경로 호모토픽이다. 곧 $x \in K_a$이고, 거리 (4)의 (i)에 의해 $\lambda(x) \le \ell_g(\gamma)$이다. 특히 $\gamma = \gamma_0$일 때를 보면 $K_a \ne \emptyset$이고 $K_a$의 어떤 점에서 $\lambda$의 값은 $L_0$ 이하이다.

[[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $\lambda$는 $K_a$의 어떤 점 $z$에서 최솟값을 갖는다. $\sigma = c_z$라 하면 $\sigma \in a$이고 $\ell_g(\sigma) = \lambda(z) \le L_0$이다. $\gamma \in a$가 곡선이면, $\ell_g(\gamma) \le L_0$일 때는 앞 문단에 의해 $\lambda(z) \le \ell_g(\gamma)$이고, $\ell_g(\gamma) > L_0$일 때는 $\lambda(z) \le L_0 < \ell_g(\gamma)$이다. 따라서 $\sigma$는 $a$의 가장 짧은 고리이다.

**(3)의 (i).** $\mathcal{F}$에는 상수 연속 경로가 없으므로, 고리 (2)의 (i)에 의해 $\mathcal{F}$에 드는 곡선의 길이는 모두 양수이다(길이 (3)). 고리 (5)의 (ii)와 (2)의 (i)에 의해 $\mathcal{F}$에 드는 곡선 $\gamma_0$이 있다. $L_0 = \ell_g(\gamma_0)$, $C = M$이라 하고, $\varepsilon$을 $M$의 고른 정규 반지름, $n$을 $L_0/n \le \varepsilon/2$인 자연수라 하여 $K$를 만든다. $x_0 = x_n$인 $x \in K$ 전체의 집합은 콤팩트이고, 꼭짓점의 집합에서 본 것에 의해 그 가운데 $c_x \in \mathcal{F}$인 것 전체의 집합 $K_{\mathcal{F}}$와 나머지는 둘 다 그 안에서 열린집합이다. 그러므로 $K_{\mathcal{F}}$는 콤팩트이다. $\gamma \in \mathcal{F}$가 $L = \ell_g(\gamma) \le L_0$인 곡선이면 $L > 0$이므로 (2)의 (ii)에서와 같이 길이 (7)의 점으로 $x \in K$를 만들 수 있고, $x_0 = \gamma(0) = \gamma(1) = x_n$이며 $c_x$는 $\gamma$와 경로 호모토픽이므로 $x \in K_{\mathcal{F}}$이고 $\lambda(x) \le \ell_g(\gamma)$이다. 따라서 $K_{\mathcal{F}} \ne \emptyset$이고, $\lambda$가 $K_{\mathcal{F}}$에서 최솟값을 갖는 점 $z$에 대하여 $c_z$는 (2)의 (ii)에서와 같은 까닭으로 $\mathcal{F}$의 가장 짧은 고리이다.

**(3)의 (ii).** $\sigma$가 $\mathcal{F}$의 가장 짧은 고리이고 $q = \sigma(0)$, $\ell = \ell_g(\sigma) > 0$이라 하자. $\sigma$와 경로 호모토픽인 고리는 $\mathcal{F}$에 들므로 $\sigma$는 경로류 $[\sigma] \in \pi_1(M, q)$의 가장 짧은 고리이기도 하다. 따라서 (2)의 (i)을 쓸 수 있다.

유한 개의 점을 빼고 $\sigma$의 속력이 일정하다고 하자. (2)의 (i)에 의해 $\sigma$는 측지선이다. 고리 (2)의 (ii)에서 $a = \tfrac{1}{2}$로 둔 고리를 $\rho$라 하자. 곧 $0 \le s \le \tfrac{1}{2}$에서 $\rho(s) = \sigma(s + \tfrac{1}{2})$이고 $\tfrac{1}{2} \le s \le 1$에서 $\rho(s) = \sigma(s - \tfrac{1}{2})$이다. $\rho$는 조각마다 연속미분가능하고, 길이가 $\ell$이며, $\tfrac{1}{2}$을 빼면 속력이 $\ell$로 일정하다. $\rho$는 $\mathcal{F}$에 들므로 $\mathcal{F}$의 가장 짧은 고리이고, $\sigma$에 대해 본 것과 같이 측지선이다. 특히 $\rho$는 $\tfrac{1}{2}$에서 미분가능하다. 왼쪽에서 본 미분계수는 $\sigma'(1)$이고 오른쪽에서 본 미분계수는 $\sigma'(0)$이므로 $\sigma'(0) = \sigma'(1)$이다. $\ell > 0$이므로 $\sigma$는 상수 곡선이 아니고, 따라서 닫힌 측지선이다.

(i)에 의해 $\mathcal{F}$에는 가장 짧은 고리 $\sigma$가 있다. $[\sigma]$에 (2)의 (i)을 쓰면 길이가 같고 $\sigma$와 경로 호모토픽인 측지선 $\gamma : [0, 1] \to M$이 있다. $\gamma$는 $\mathcal{F}$의 가장 짧은 고리이고 속력이 일정하므로 닫힌 측지선이다.
:::

## 예시와 반례

:::example[원]
$\mathbb{S}^1$의 유도 계량에서 $(1, 0)$에서 한 바퀴 도는 고리의 경로류에 드는 측지선 $[0, 1] \to \mathbb{S}^1$은 $\sigma(s) = (\cos 2\pi s, \sin 2\pi s)$ 하나이고 길이는 $2\pi$입니다. 중간에 되돌아갔다가 다시 오는 고리도 같은 경로류에 들지만 길이가 더 깁니다.
:::

:::example[콤팩트가 아닌 완비 다양체]
원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$의 유도 계량은 완비이므로([[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (2)) (2)의 (ii)를 쓸 수 있습니다. 밑점이 정해지면 그 높이의 원이 한 바퀴 도는 고리 가운데 가장 짧습니다. 길이는 첫째와 둘째 좌표만 남긴, 원을 한 바퀴 도는 고리의 길이 이상이기 때문입니다.
:::

:::counterexample[완비가 아니면 가장 짧은 고리가 없을 수 있다]
$M = \mathbb{R}^2 - \{0\}$에 유도 계량을 주고 $p = (1, 0)$이라 합시다. $p$에서 원점 가까이까지 곧게 가서 작은 원을 한 바퀴 돌고 같은 길로 돌아오는 고리는 모두 $p$에서 단위원을 한 바퀴 도는 고리와 경로 호모토픽입니다. 작은 원의 반지름을 줄이면 길이는 $2$에 가까워집니다. 그러나 길이가 $2$ 이하인 것은 없습니다. 이 경로류의 고리는 음의 $x_1$축 위의 점 $y$를 지나야 하고, $p$에서 $y$까지의 거리는 $1 + \lVert y \rVert$이므로 고리의 길이는 $2 + 2\lVert y \rVert$ 이상입니다. 음의 $x_1$축을 지나지 않는 고리는 이 축과 $0$을 뺀 평면에 드는데, 이 집합은 $p$와 자신의 각 점을 잇는 선분을 모두 품으므로 그 안에서 $p$의 상수 연속 경로와 경로 호모토픽이고, 따라서 이 경로류에 들지 않습니다.
:::

## 확인 질문

:::check[$M$이 콤팩트이고 단일연결이면 (3)은 무엇을 말하는가?]
아무것도 말하지 않습니다. 모든 고리가 상수 연속 경로와 자유 호모토픽이므로([[homotopy-of-nearby-loops|가까운 고리는 호모토픽하다]]의 (2)의 (v)) 가정을 만족하는 $\alpha$가 없습니다. 이런 다양체에도 닫힌 측지선은 있을 수 있습니다. 구면의 큰 원이 그렇습니다.
:::

:::check[닫힌 측지선 $\gamma : [0, 1] \to M$을 두 바퀴 도는 곡선 $[0, 2] \to M$도 닫힌 측지선인가?]
그렇습니다. (1)에 의해 $\gamma_{p,v}$는 모든 실수에서 정의되고 $1$만큼 지날 때마다 되풀이되므로, 이것을 $[0, 2]$로 제한하면 양 끝에서 점과 속도가 같습니다.
:::

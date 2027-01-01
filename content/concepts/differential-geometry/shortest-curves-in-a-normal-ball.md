---
title: 정규 공 안의 가장 짧은 곡선
title_en: Shortest Curves in a Normal Ball
aliases: [정규 반지름, 정규 공, 측지 공, normal ball, normal radius, geodesic ball]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 지수 사상이 미분동형인 반지름 안에서는 중심에서 한 점으로 가는 가장 짧은 곡선이 측지선이고, 다시 매기는 것을 빼면 그것뿐이다. 그래서 접공간의 공의 상은 리만 거리의 공과 같고, 중심까지의 거리는 접벡터의 길이로 읽을 수 있다.
requires: [exponential-map-of-a-riemannian-manifold, riemannian-metric, length-in-a-riemannian-metric, riemannian-distance, riemannian-geodesic, piecewise-c1-function, derivative-and-monotonicity, smooth-manifold-in-rn, smooth-map-on-a-subset, connected-space, gauss-lemma-of-riemannian-geometry, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, riemannian-geodesic-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Further properties of geodesics 소절 (원고 1185–1224행)"
    checked: original
    note: "출처는 지수 사상이 미분동형인 공에서 측지선이 가장 짧고 길이가 거리와 같은 곡선은 그것뿐이라는 것과, 거리가 그 반지름보다 작은 점이 상에 든다는 것을 증명한다. 증명의 뼈대는 같다. 출처의 진술은 길이가 거리와 같은 곡선이 하나뿐이라고 적고(1188행), 이 항목은 다시 매긴 곡선도 길이가 같으므로 매개변수의 변화가 단조증가라는 꼴로 적는다."
  - ref: bishop-riemannian-geometry
    loc: "Theorem 5.11, Corollary 5.12, p.34"
    checked: original
    note: "출처는 정규좌표의 공 안에서 중심에서 뻗는 측지선이 가장 짧은 매끄러운 곡선이라는 것과, 중심까지의 거리의 제곱이 매끄럽다는 것을 적고, 앞의 것의 증명은 앞 명제에서 나온다고 짧게 설명한다."
  - ref: martelli-geometric-topology
    loc: "1.2.6 Injectivity radius, Definition 1.2.11, p.18"
    checked: original
    note: "출처는 지수 사상이 미분동형인 반지름의 상한을 단사 반지름이라 부르고, 그보다 작은 반지름의 공의 상이 거리의 공과 같다고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 노름 $|v|_g$는 [[riemannian-metric|리만 계량]], 조각마다 연속미분가능한 곡선과 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 거리 $d_g$와 공 $B_g(p, r)$는 [[riemannian-distance|리만 거리와 그 위상]], 측지선은 [[riemannian-geodesic|리만 측지선]]의 것이다. 집합 $\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]], 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 리만 계량이고 $p \in M$이다.

**정규 반지름.** 양수 $\varepsilon$에 대하여 $V = \{v \in T_pM : |v|_g < \varepsilon\}$가 $\mathscr{E}_p$에 포함되고, $\exp_p(V)$가 $M$에서 열린집합이며, $\exp_p$가 $V$에서 $\exp_p(V)$로 가는 [[smooth-map-on-a-subset|매끄러운 미분동형]]이면, $\varepsilon$을 $p$에서의 **정규 반지름**이라 하고 $\exp_p(V)$를 중심이 $p$이고 반지름이 $\varepsilon$인 **정규 공**(normal ball)이라 한다.

다음이 성립한다. (2)와 (3)에서는 $M$이 [[connected-space|연결]]이고 $\varepsilon$이 $p$에서의 정규 반지름이라 하자.

1. (있다) 모든 $p \in M$에 정규 반지름이 있다. $\varepsilon$이 $p$에서의 정규 반지름이고 $0 < \delta < \varepsilon$이면 $\delta$도 그렇다.
2. (가장 짧은 곡선) $v \in T_pM$, $|v|_g < \varepsilon$이고 $q = \exp_p(v)$라 하자.
   - (i) $d_g(p, q) = |v|_g$이다. 곧 $p$에서 $q$로 가는 $M$ 안의 모든 조각마다 연속미분가능한 곡선의 길이는 $|v|_g$ 이상이고, $[0, 1]$에서 $t$에서의 값이 $\exp_p(tv)$인 측지선의 길이가 $|v|_g$이다.
   - (ii) $\gamma : [a, b] \to M$이 $p$에서 $q$로 가는 조각마다 연속미분가능한 곡선이라 하자. $\ell_g(\gamma) = |v|_g$인 것은 정확히, $\rho(a) = 0$, $\rho(b) = 1$인 단조증가하는 $\rho \in \mathsf{PC}^1[a, b]$가 있어 모든 $t \in [a, b]$에서 $\gamma(t) = \exp_p(\rho(t)v)$일 때이다.
   - (iii) $p$에서 $q$로 가고 길이가 $\varepsilon$보다 작은 측지선 $[0, 1] \to M$은 $t$에서의 값이 $\exp_p(tv)$인 것 하나뿐이다.
3. (거리의 공) 정규 공의 점 $q$에 대하여 $\exp_p(v) = q$이고 $|v|_g < \varepsilon$인 $v$를 $\exp_p^{-1}(q)$로 쓴다.
   - (i) $\exp_p(\{v \in T_pM : |v|_g < \varepsilon\}) = B_g(p, \varepsilon)$이다.
   - (ii) $0 < \delta < \varepsilon$이면 $\{q \in M : d_g(p, q) \le \delta\} = \exp_p(\{v \in T_pM : |v|_g \le \delta\})$이고 $\{q \in M : d_g(p, q) = \delta\} = \exp_p(\{v \in T_pM : |v|_g = \delta\})$이다. 두 집합은 공집합이 아닌 콤팩트 집합이다.
   - (iii) $B_g(p, \varepsilon)$에서 $q$를 $\exp_p^{-1}(q)$로 보내는 사상과 $q$를 $d_g(p, q)^2$으로 보내는 함수는 매끄럽다. $q$를 $d_g(p, q)$로 보내는 함수는 $B_g(p, \varepsilon) - \{p\}$에서 매끄럽다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, and let $p \in M$.

A real $\varepsilon > 0$ is a **normal radius** at $p$ if $V = \{v \in T_pM : |v|_g < \varepsilon\}$ is contained in $\mathscr{E}_p$, $\exp_p(V)$ is open in $M$, and $\exp_p : V \to \exp_p(V)$ is a smooth diffeomorphism. Then $\exp_p(V)$ is the **normal ball** with centre $p$ and radius $\varepsilon$.

In (2) and (3), $M$ is connected and $\varepsilon$ is a normal radius at $p$.

1. (Existence) Every $p \in M$ has a normal radius. If $\varepsilon$ is a normal radius at $p$ and $0 < \delta < \varepsilon$, then so is $\delta$.
2. (Shortest curves) Let $v \in T_pM$ with $|v|_g < \varepsilon$ and $q = \exp_p(v)$.
   - (i) $d_g(p, q) = |v|_g$. That is, every piecewise continuously differentiable curve in $M$ from $p$ to $q$ has length at least $|v|_g$, and the geodesic on $[0, 1]$ with value $\exp_p(tv)$ at $t$ has length $|v|_g$.
   - (ii) Let $\gamma : [a, b] \to M$ be a piecewise continuously differentiable curve from $p$ to $q$. Then $\ell_g(\gamma) = |v|_g$ if and only if there is an increasing $\rho \in \mathsf{PC}^1[a, b]$ with $\rho(a) = 0$, $\rho(b) = 1$ and $\gamma(t) = \exp_p(\rho(t)v)$ for all $t \in [a, b]$.
   - (iii) The only geodesic $[0, 1] \to M$ from $p$ to $q$ of length less than $\varepsilon$ is the one with value $\exp_p(tv)$ at $t$.
3. (Metric balls) For a point $q$ of the normal ball write $\exp_p^{-1}(q)$ for the $v$ with $\exp_p(v) = q$ and $|v|_g < \varepsilon$.
   - (i) $\exp_p(\{v \in T_pM : |v|_g < \varepsilon\}) = B_g(p, \varepsilon)$.
   - (ii) If $0 < \delta < \varepsilon$, then $\{q \in M : d_g(p, q) \le \delta\} = \exp_p(\{v \in T_pM : |v|_g \le \delta\})$ and $\{q \in M : d_g(p, q) = \delta\} = \exp_p(\{v \in T_pM : |v|_g = \delta\})$. Both sets are nonempty and compact.
   - (iii) On $B_g(p, \varepsilon)$ the map sending $q$ to $\exp_p^{-1}(q)$ and the function sending $q$ to $d_g(p, q)^2$ are smooth. The function sending $q$ to $d_g(p, q)$ is smooth on $B_g(p, \varepsilon) - \{p\}$.
:::

## 직관

등대 아래에 서서 가까운 집까지 가장 짧게 가는 길을 찾는다고 합시다. 등대의 빛줄기를 따라 곧장 가면 됩니다. 옆으로 비켜 걸으면 그만큼 손해입니다. 가우스 보조정리는 옆으로 가는 움직임이 등대에서 멀어지는 데에 아무 도움도 주지 않는다고 말합니다. 그래서 어떤 길이든 그 길이는 적어도 등대에서 멀어진 만큼이고, 꼭 그만큼인 길은 빛줄기를 벗어나지 않고 되돌아가지도 않는 길뿐입니다.

지름길이 동네 밖으로 돌아올 수도 있지 않을까요? 정규 공 밖으로 나가려면 먼저 공의 테두리 가까이까지 가야 하고, 그것만으로 이미 집까지의 거리보다 더 걷게 됩니다. 그래서 공 안만 살피면 됩니다.

같은 빛줄기를 따라가더라도 중간에 쉬거나 빠르기를 바꿀 수 있습니다. (2)의 (ii)의 $\rho$가 그것을 적습니다. $\rho$가 단조증가한다는 것은 쉬어도 되지만 되돌아가지는 않는다는 뜻입니다.

## 증명

:::idea
정규 공 안에 머무는 곡선은 접공간의 곡선으로 옮겨 가우스 보조정리의 길이 부등식을 쓴다. 밖으로 나가는 곡선은 조금 작은 공을 처음 벗어나는 시각까지만 보아도 충분히 길다. 등호가 성립하면 접공간의 곡선에서 옆 방향의 속도가 $0$이어야 한다.
:::

:::hint
접공간으로 옮긴 곡선 $c$에서 $c/|c|_g$의 도함수를 계산해 보라.
:::

:::hint
$|v|_g < \delta < \varepsilon$인 $\delta$를 잡고, 곡선이 반지름이 $\delta$인 공을 처음 벗어나는 점을 본다.
:::

:::proof
"지수 (n)"은 지수 사상, "길이 (n)"은 계량으로 잰 곡선의 길이, "가우스 (n)"은 [[gauss-lemma-of-riemannian-geometry|지수 사상의 가우스 보조정리]], "조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다. 양수 $\delta$에 대하여 $V_\delta = \{v \in T_pM : |v|_g < \delta\}$라 하자.

**(1).** 지수 (3)의 $V$는 $0$을 품고 $T_pM$에서 열린집합이므로, 양수 $\eta$가 있어 $\lVert v \rVert < \eta$인 모든 $v \in T_pM$이 $V$에 든다. 리만 계량의 (4)의 (i)을 $C = \{p\}$에 쓰면 $c > 0$이 있어 $c\lVert v \rVert \le |v|_g$이므로 $V_{c\eta} \subseteq V$이다. $V_{c\eta}$는 $T_pM$에서 열린집합이고 미분동형은 열린집합을 열린집합으로 보내므로 $c\eta$는 정규 반지름이다. $\delta < \varepsilon$인 경우도 $V_\delta \subseteq V_\varepsilon$이므로 같다.

아래에서 $\varepsilon$은 정규 반지름이고 $M$은 연결이며, $\chi : \exp_p(V_\varepsilon) \to V_\varepsilon$은 $\exp_p$의 역함수이다.

**공 안의 곡선.** 다음을 보인다. $\gamma : [a, b] \to M$이 조각마다 연속미분가능하고 $\gamma(a) = p$이며 상이 $\exp_p(V_\varepsilon)$에 포함된다고 하자. $c = \chi \circ \gamma$라 하면 $\ell_g(\gamma) \ge |c(b)|_g$이다. $\chi$가 매끄러우므로 $c$는 조각마다 연속미분가능하고(길이 (4)) $c(a) = 0$이며 $\gamma = \exp_p \circ c$이므로 가우스 (3)이다.

**공을 벗어나는 곡선.** 다음을 보인다. $0 < \delta < \varepsilon$이고 $\gamma : [a, b] \to M$이 조각마다 연속미분가능하며 $\gamma(a) = p$이고 어떤 시각의 값이 $\exp_p(V_\delta)$에 들지 않으면 $\ell_g(\gamma) \ge \delta$이다. $\exp_p(V_\delta)$는 열린집합이므로 값이 여기에 들지 않는 시각 전체는 공집합이 아닌 닫힌집합이고, 그 가운데 가장 작은 것을 $t_1$이라 하자. $a < t_1$이고 $a \le t < t_1$이면 $\gamma(t) \in \exp_p(V_\delta)$이다. $\{v \in T_pM : |v|_g \le \delta\}$는 콤팩트이므로(지수 (5)를 $C = \{p\}$에 쓴다) 그 상도 콤팩트이고([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)), 따라서 $M$에서 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)). 그러므로 $\gamma(t_1)$은 이 상에 들고, $\exp_p(V_\delta)$에는 들지 않으므로 $|v_1|_g = \delta$인 $v_1$의 상이다. $\gamma|_{[a, t_1]}$에 앞의 사실을 쓰면 $\ell_g(\gamma) \ge \ell_g(\gamma|_{[a, t_1]}) \ge \delta$이다.

**(2).** (i) $p$에서 $q$로 가는 곡선 $\gamma$를 잡자. $|v|_g < \delta < \varepsilon$인 $\delta$를 잡으면, $\gamma$의 상이 $\exp_p(V_\delta)$에 포함되는 경우에는 공 안의 곡선의 사실에서 $\ell_g(\gamma) \ge |v|_g$이고, 그렇지 않은 경우에는 공을 벗어나는 곡선의 사실에서 $\ell_g(\gamma) \ge \delta > |v|_g$이다. $\exp_p(tv)$는 속력이 $|v|_g$인 측지선이므로(지수 (2), 리만 측지선의 (2)의 (i)) $[0, 1]$에서의 길이는 $|v|_g$이다.

(ii) $\rho$가 있다고 하자. 지수 (2)와 연쇄법칙에 의해 유한 개의 점을 빼고 $\gamma'(t) = \rho'(t)\,\gamma_{p,v}'(\rho(t))$이고 $\rho'(t) \ge 0$이므로 $|\gamma'(t)|_g = \rho'(t)|v|_g$이다. 적분하면 $\ell_g(\gamma) = (\rho(b) - \rho(a))|v|_g = |v|_g$이다.

거꾸로 $\ell_g(\gamma) = |v|_g$라 하자. $v = 0$이면 $\gamma$는 상수 곡선이고(길이 (3)) $\rho(t) = (t - a)/(b - a)$로 두면 된다. $v \ne 0$이라 하자. (i)의 증명에 의해 $\gamma$의 상은 정규 공에 포함된다. $c = \chi \circ \gamma$, $\mu = |c|_g$라 하고, $c(t) = 0$인 $t$ 가운데 가장 큰 것을 $t_0$이라 하자. $t_0 < b$이다. $t_0 < t \le b$에서 $\mu > 0$이고, 유한 개의 점을 빼고
$$
\begin{aligned}
&F(t) = |\gamma'(t)|_g - \mu'(t) \ge 0, \\
&\mu' = \frac{g_p(c, c')}{\mu}
\end{aligned}
$$
이다(가우스 (2)). $t_0 < s < b$이면
$$
\begin{aligned}
\int_s^b F &= \ell_g(\gamma|_{[s, b]}) - |v|_g + \mu(s) \\
&= \mu(s) - \ell_g(\gamma|_{[a, s]})
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이고 $s$가 작아지면 커지거나 그대로이다. $s$가 $t_0$에 가까워지면 $\mu(s)$는 $0$에 가까워지므로, 모든 $s$에서 왼쪽은 $0$이고 $\ell_g(\gamma|_{[a, s]}) = \mu(s)$이다. 여기서 둘을 얻는다. 첫째, $a < t_0$이면 $t_0 < s < b$인 모든 $s$에서 $\ell_g(\gamma|_{[a, t_0]}) \le \mu(s)$이므로 $\ell_g(\gamma|_{[a, t_0]}) = 0$이고, $[a, t_0]$에서 $\gamma$는 상수 $p$, $c$는 $0$이다. 둘째, $[s, b]$마다 조각 (4)를 쓰면 $F$가 연속인 모든 점에서 $F = 0$이다. $F$는 $\gamma$나 $c$의 성분의 꺾인 점을 뺀 $(t_0, b]$의 모든 점에서 연속이고, 꺾인 점은 유한 개이다.

꺾인 점이 아닌 $t$에서 $d_{c(t)}\exp_p(c'(t)) = \gamma'(t)$의 노름은 $\mu'(t) = g_p(c(t), c'(t))/\mu(t)$와 같다. 그러므로 $\mu'(t) \ge 0$이고, $d_{c(t)}\exp_p$가 단사이므로 가우스 (2)의 등호의 조건에 의해
$$
c'(t) = \frac{\mu'(t)}{\mu(t)}\,c(t)
$$
이다. 따라서 $(c/\mu)' = (c' - (\mu'/\mu)c)/\mu = 0$이고, $(t_0, b]$에서 $c/\mu$는 상수이다(조각 (6)). $b$에서의 값은 $v/|v|_g$이므로 $c = (\mu/|v|_g)v$이다. $\rho = \mu/|v|_g$라 하면 $[a, t_0]$에서도 $c = 0 = \rho v$이므로 $[a, b]$ 전체에서 $c = \rho v$이다. $\rho = g_p(c, v)/|v|_g^2$이므로 $\rho \in \mathsf{PC}^1[a, b]$이고, 꺾인 점을 빼고 $\rho' \ge 0$이므로 단조증가이다. $\rho(a) = 0$, $\rho(b) = 1$이고 $\gamma = \exp_p \circ c$이다.

(iii) $\sigma : [0, 1] \to M$이 그런 측지선이고 $w = \sigma'(0)$이라 하자. 리만 측지선의 (4)에 의해 $\sigma(t) = \exp_p(tw)$이고 길이는 $|w|_g < \varepsilon$이다. $\exp_p(w) = q = \exp_p(v)$이고 $\exp_p$는 $V_\varepsilon$에서 단사이므로 $w = v$이다.

**(3).** (i) $|v|_g < \varepsilon$이면 (2)의 (i)에 의해 $d_g(p, \exp_p(v)) = |v|_g < \varepsilon$이다. 거꾸로 $q$가 정규 공의 점이 아니라 하자. $0 < \delta < \varepsilon$이면 $p$에서 $q$로 가는 모든 곡선은 $q \notin \exp_p(V_\delta)$를 지나므로 길이가 $\delta$ 이상이다. 따라서 $d_g(p, q) \ge \delta$이고, $\delta$는 $\varepsilon$보다 작은 아무 양수이므로 $d_g(p, q) \ge \varepsilon$이다.

(ii) (i)에 의해 두 식의 왼쪽은 정규 공에 포함되고, 정규 공의 점 $\exp_p(v)$에서 거리는 $|v|_g$이므로 두 등식이 성립한다. $T_pM$의 해당하는 집합은 지수 (5)에 의해 콤팩트이고, $m \ge 1$이므로 노름이 $\delta$인 접벡터가 있다. 콤팩트 집합의 연속 상은 콤팩트이다.

(iii) 첫 사상은 $\chi$이다. $d_g(p, q)^2 = g_p(\chi(q), \chi(q))$이므로 매끄럽고, $q \ne p$이면 이 값이 양수이므로 그 제곱근도 매끄럽다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (8)).
:::

## 예시와 반례

:::example[구면의 정규 반지름]
반지름이 $r$인 구면 $\mathbb{S}^n(r)$의 유도 계량에서 [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]의 (2)에 의해 $\pi r$은 모든 점에서의 정규 반지름입니다. $n \ge 1$이면 구면의 어느 두 점도 경로로 이을 수 있으므로 (2)와 (3)을 쓸 수 있고, $q \ne -p$이면
$$
d_g(p, q) = r\arccos\frac{\langle p, q \rangle}{r^2}
$$
입니다. $\pi r$보다 큰 수는 정규 반지름이 아닙니다. 노름이 $\pi r$인 접벡터 $v$와 $-v$가 같은 점 $-p$로 가기 때문입니다.
:::

:::example[쉬었다 가는 가장 짧은 곡선]
$\mathbb{R}^2$의 유도 계량에서 $p = (0, 0)$, $v = (1, 0)$이라 합시다. $[0, 3]$에서 $\rho(t)$가 $0 \le t \le 1$이면 $t/2$, $1 \le t \le 2$이면 $1/2$, $2 \le t \le 3$이면 $(t - 1)/2$인 함수라 하면 $\rho$는 단조증가이고 $(\rho(t), 0)$의 길이는 $1$입니다. 가운데에서 한동안 멈추지만 가장 짧은 곡선입니다.
:::

:::counterexample[정규 공 밖의 점으로 가는 측지선은 가장 짧지 않을 수 있다]
단위원 $\mathbb{S}^1$의 $p = (1, 0)$에서 처음 속도 $v = (0, \tfrac{3}{2}\pi)$로 출발한 측지선은 시각 $1$에 $(0, -1)$에 닿고 길이가 $\tfrac{3}{2}\pi$입니다. 반대쪽으로 돌면 길이가 $\tfrac{1}{2}\pi$입니다. $\pi$가 정규 반지름이고 $|v|_g > \pi$이므로 (2)를 $v$에 쓸 수 없습니다.
:::

:::counterexample[$\mathscr{E}_p$에 드는 것만으로는 부족하다]
원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$에서는 $\mathscr{E}_p = T_pM$이므로 모든 크기의 접벡터에서 $\exp_p$가 정의됩니다. 그러나 둘레를 따라 $\pi$만큼 가는 두 접벡터 $v$와 $-v$가 같은 점으로 가므로 $\pi$보다 큰 수는 정규 반지름이 아닙니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $\rho$를 순증가로 바꾸어도 되는가?]
안 됩니다. 위의 쉬었다 가는 곡선은 길이가 거리와 같지만 $\rho$가 순증가가 아닙니다. 한쪽 속도가 어디에서도 $0$이 아닌 곡선만 본다면 $\rho$는 순증가입니다.
:::

:::check[$M$이 연결이 아니면 정규 반지름의 정의에 문제가 생기는가?]
아닙니다. 정규 반지름의 정의와 (1)에는 거리가 나오지 않습니다. 거리를 쓰는 (2)와 (3)에서만 $M$이 연결이라고 가정합니다. $M$이 연결이 아니면 $p$를 품는 연결 성분을 $M$ 대신 쓰면 됩니다.
:::

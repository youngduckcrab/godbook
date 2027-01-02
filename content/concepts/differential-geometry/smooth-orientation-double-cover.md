---
title: 방향을 모은 두 겹 피복
title_en: "Orientation Double Cover of a Smooth Manifold"
aliases: ["방향 이중 피복", "방향 두 겹 피복", "방향 피복", "orientation double cover", "orientation covering", "oriented double cover"]
kind: theorem
field: differential-geometry
msc: ["57R99", "57M10", "58A05"]
level: grad
summary: "점과 그 점에서의 접공간의 방향을 짝지은 것 전체에 다양체의 구조를 주어, 원래의 다양체를 두 겹으로 덮고 늘 방향이 있는 다양체를 만든다. 연결 다양체에 방향을 줄 수 있는 것은 이 피복이 두 조각으로 갈라지는 것과 같음을 증명하고, 단일연결이면 방향을 줄 수 있다는 것과 실사영공간의 경우를 얻는다."
requires: [abstract-oriented-manifold, abstract-smooth-manifold, manifold-from-charts, smooth-map-between-abstract-manifolds, quotient-by-a-free-action, real-projective-space-and-grassmannian, covering-map, number-of-sheets, simply-connected-space, sphere-is-simply-connected, lagrange-theorem]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Orientation on manifolds, 10-integration.tex:254–263, 358–366"
    checked: original
    note: "실사영공간에 방향을 줄 수 있는 것이 차원이 홀수일 때라는 (6)의 첫 부분은 출처의 연습문제이고, 대척 사상을 쓰라는 힌트도 같다. 예시 '열린 뫼비우스 띠의 피복'의 뫼비우스 띠는 254–263행의 연습문제와 같은 대상이며, 그 연습문제는 차트의 방향을 비교해 푼다."
  - ref: benedetti-differential-topology
    loc: "2.9, Proposition 2.16, Example 2.17, p. 58–60"
    checked: original
    note: "접다발의 행렬식 다발에서 길이가 1인 벡터를 모아 두 겹 피복을 만든다. 연결인 다양체에 방향을 줄 수 있는 것이 이 피복이 연결이 아닐 때라는 Proposition 2.16이 (3)과 같은 내용이고, 피복의 두 성분이 두 방향에 대응한다는 말은 p. 60에 있다. 짝수 차원 실사영공간의 피복이 구면이라는 Example 2.17은 (6)에 해당한다. 이 항목은 점과 접공간의 방향의 쌍으로 피복을 만든다."
  - ref: sadun-differential-forms
    loc: "6장 Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Exercise 6, p.55"
    checked: original
    note: "단일연결인 다양체에는 방향을 줄 수 있다는 사실을 덧붙여 적은 연습문제이다. (5)의 둘째 문장에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방향, 차트의 부호, 방향을 지키는 국소 미분동형은 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]]의 것이고, 국소 미분동형은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]], 피복 사상은 [[covering-map|피복 사상]]의 것이다. $M$은 경계가 없는 $m$차원 다양체이다.

**두 겹 피복.** $p \in M$과 $T_pM$의 방향 $o$의 쌍 $(p, o)$ 전체의 집합을 $\widetilde M$으로 쓰고
$$
\begin{aligned}
\pi(p, o) &= p, \\
\tau(p, o) &= (p, -o)
\end{aligned}
$$
로 둔다. $(U, x)$가 $M$의 차트이고 $\varepsilon \in \{1, -1\}$이면, $p \in U$에서 $x$의 좌표 접벡터의 기저를 양의 기저로 하는 방향을 $o^x_p$라 하고($m = 0$이면 $o^x_p = 1$)
$$
U^{x,\varepsilon} = \{(p, \varepsilon\,o^x_p) : p \in U\}
$$
로 쓴다. $\pi : \widetilde M \to M$을 $M$의 **방향 두 겹 피복**(orientation double cover)이라 한다.

다음이 성립한다.

1. (구조)
   - (i) $\widetilde M$에는 $\pi$가 국소 미분동형이고 모든 $U^{x,\varepsilon}$이 열린집합인 $m$차원 매끄러운 구조가 꼭 하나 있다. 모든 $(U^{x,\varepsilon}, x \circ \pi)$가 차트이다.
   - (ii) $\pi$는 모든 섬유의 원소가 둘인 피복 사상이고, 차트의 정의역 $U$ 위의 판의 족은 $\{U^{x,1}, U^{x,-1}\}$이다. $M$이 콤팩트한 것은 정확히 $\widetilde M$이 콤팩트할 때이다.
   - (iii) $(p, o)$에서 $d\pi$가 $o$로 보내는 방향을 주면 이것은 $\widetilde M$의 방향이다. 이것을 $\widetilde M$의 **표준 방향**이라 한다. $\tau$는 고정점이 없는 미분동형이고 $\tau \circ \tau$는 항등사상이며 $\pi \circ \tau = \pi$이고, $\tau$는 표준 방향을 뒤집는다.
2. (방향은 단면이다) $M$의 점마다 접공간의 방향을 주는 함수 $o$에 대하여 $s_o(p) = (p, o_p)$라 하자. $o$가 $M$의 방향인 것은 정확히 $s_o : M \to \widetilde M$이 연속일 때이고, 그때 $s_o$는 매끄러우며 $s_o(M)$은 $\widetilde M$의 열린집합이다.
3. (연결이면) $M$이 공집합이 아닌 연결 다양체라 하자. $M$에 방향을 줄 수 있는 것은 정확히 $\widetilde M$이 연결이 아닐 때이다. 그때 방향 $o$에 대하여 $\widetilde M$의 연결 성분은 $s_o(M)$과 $\tau(s_o(M))$ 둘이고, $\pi$는 그 각각에서 $M$으로 가는 미분동형이다.
4. (알아보기) $P$가 방향이 있고 경계가 없는 다양체, $q : P \to M$이 전사인 국소 미분동형이고, $\sigma : P \to P$가 미분동형이며 모든 $u \in P$에서 $\sigma(u) \ne u$이고 $q^{-1}(\{q(u)\}) = \{u, \sigma(u)\}$라 하자.
   - (i) $\sigma$가 방향을 지키면 $M$에 방향을 줄 수 있다.
   - (ii) $\sigma$가 방향을 뒤집는다고 하자. $u \in P$에서의 $P$의 방향을 동형사상 $d_uq$로 옮긴 $T_{q(u)}M$의 방향을 $o'_u$라 하고 $\Phi(u) = (q(u), o'_u)$로 두면, $\Phi : P \to \widetilde M$은 표준 방향을 지키는 미분동형이고 $\pi \circ \Phi = q$, $\Phi \circ \sigma = \tau \circ \Phi$이다. 따라서 $P$가 공집합이 아닌 연결공간이면 $M$에 방향을 줄 수 없다.
5. (기본군) $M$이 공집합이 아닌 연결 다양체이고 $p_0 \in M$이라 하자. 기본군 $\pi_1(M, p_0)$에 지표가 $2$인 부분군이 없으면 $M$에 방향을 줄 수 있다. 특히 [[simply-connected-space|단일연결]]인 다양체에는 방향을 줄 수 있다.
6. (실사영공간) $n \ge 1$이라 하자. 대척 사상 $a : \mathbb{S}^n \to \mathbb{S}^n$, $a(x) = -x$는 표준 방향을 $(-1)^{n+1}$의 부호로 옮긴다. 곧 $n$이 홀수이면 지키고 짝수이면 뒤집는다. [[real-projective-space-and-grassmannian|실사영공간]] $\mathbb{R}\mathrm{P}^n$에 방향을 줄 수 있는 것은 정확히 $n$이 홀수일 때이고, $n$이 짝수이면 $\mathbb{R}\mathrm{P}^n$의 방향 두 겹 피복은 $\mathbb{S}^n$과 미분동형이다.
:::

:::english
For a manifold $M$ without boundary let $\widetilde M$ be the set of pairs $(p, o)$ with $o$ an orientation of $T_pM$, and put $\pi(p, o) = p$, $\tau(p, o) = (p, -o)$.

1. (Structure) $\widetilde M$ has a unique smooth structure for which $\pi$ is a local diffeomorphism and the sets $U^{x,\varepsilon}$ are open. The map $\pi$ is a two-sheeted covering, $\widetilde M$ carries a canonical orientation, and $\tau$ is a free involution over $M$ that reverses it.
2. (Orientations are sections) A pointwise choice $o$ is an orientation exactly when $p \to (p, o_p)$ is continuous.
3. (Connected case) A nonempty connected $M$ is orientable exactly when $\widetilde M$ is disconnected; then $\widetilde M$ consists of two copies of $M$.
4. (Recognition) Let $q : P \to M$ be a surjective local diffeomorphism from an oriented manifold whose fibres are the pairs $\{u, \sigma(u)\}$, $\sigma(u) \ne u$, for a diffeomorphism $\sigma$. If $\sigma$ preserves orientation, $M$ is orientable. If $\sigma$ reverses it, $P$ is diffeomorphic to $\widetilde M$ over $M$, and $M$ is not orientable when $P$ is connected and nonempty.
5. (Fundamental group) A nonempty connected manifold whose fundamental group has no subgroup of index $2$, in particular a simply connected one, is orientable.
6. (Projective spaces) The antipodal map of $\mathbb{S}^n$ has sign $(-1)^{n+1}$. For $n \ge 1$, $\mathbb{R}\mathrm{P}^n$ is orientable exactly when $n$ is odd, and for even $n$ its orientation double cover is $\mathbb{S}^n$.
:::

## 직관

방향을 줄 수 없는 다양체에서는 방향을 들고 한 바퀴 돌아오면 반대 방향이 되어 있는 길이 있습니다. 그러면 처음부터 점과 방향을 묶어 한 점으로 치고, 그 점들의 공간에서 걸어 봅시다. 한 바퀴 돌아와도 방향이 바뀌었으면 아직 출발점에 온 것이 아닙니다. 이 공간은 원래 공간의 점마다 두 점을 갖고, 각 점이 자기 방향을 이미 들고 있으므로 방향이 저절로 정해집니다.

방향을 줄 수 있는 연결 다양체에서는 두 방향을 오가는 길이 없으므로 공간이 두 장으로 갈라집니다. 방향을 줄 수 있는지가 연결인지를 묻는 문제로 바뀌는 것입니다. 점마다 방향을 하나씩 골라 놓고 맞춰 가는 대신 모든 방향을 한꺼번에 들고 있으므로, 길을 골라 방향을 옮길 필요가 없습니다.

## 증명

:::idea
차트마다 두 장을 만들어 붙인다. 연결이 아니면 한 조각이 섬유마다 점을 몇 개 갖는지가 국소 상수이므로 꼭 하나씩이고, 그것이 방향이다.
:::

:::hint
$\widetilde M = A \cup B$가 공집합이 아닌 서로소인 열린집합으로 나뉜다고 하자. $p$ 위의 두 점 가운데 $A$에 드는 것의 개수는 $p$에 따라 어떻게 변하는가?
:::

:::proof
**(1).** (i) $(U, x)$가 $M$의 차트이고 $\varepsilon = \pm 1$인 $(x, \varepsilon)$ 전체를 번호의 집합으로, $x \circ \pi : U^{x,\varepsilon} \to \mathbb{R}^m$을 사상으로 하여 [[manifold-from-charts|차트로 다양체 만들기]]를 쓴다. $M$의 가산 아틀라스에서 가산인 부분이 나온다. $U^{x,\varepsilon} \cap V^{y,\delta}$의 $\pi$에 의한 상은 $U \cap V$에서 $\det\bigl[\frac{\partial y_i}{\partial x_j}\bigr]$의 부호가 $\varepsilon\delta$인 점 전체이므로 열린집합이다($m = 0$이면 $\varepsilon = \delta$일 때 $U \cap V$, 아니면 $\emptyset$이다). 그 위에서 좌표 바꾸기는 $y \circ x^{-1}$을 제한한 것이다. 서로 다른 $(p, o)$, $(p', o')$을 보자. $p \ne p'$이면 $p$와 $p'$의 서로소인 차트를 잡고, $p = p'$이면 한 차트의 $U^{x,1}$과 $U^{x,-1}$에 하나씩 든다. 그 명제의 (3)의 (i)과 (2)에 의해 이 사상들을 차트로 갖는 구조가 하나 있다. 이 구조에서 $\pi$를 차트로 읽으면 항등사상이므로 $\pi$는 국소 미분동형이고 $U^{x,\varepsilon} \to U$는 미분동형이다.

진술의 조건을 만족하는 구조에서는 $\pi : U^{x,\varepsilon} \to U$가 전단사인 국소 미분동형이므로 미분동형이고, $x \circ \pi$는 차트이다. 그래서 구조는 하나뿐이다.

(ii) $\pi^{-1}(U) = U^{x,1} \cup U^{x,-1}$이 서로소인 합이고 $\pi$는 각각에서 $U$로 가는 위상동형사상이다. $\pi$는 연속인 전사이므로 $\widetilde M$이 콤팩트하면 $M$도 그렇다. 거꾸로 $M$이 콤팩트하면 [[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (ii)에 의해 콤팩트 집합 $C_1, \dots, C_r$이 $M$을 덮고 $C_i$가 어떤 차트의 정의역 $U_i$에 포함되게 잡을 수 있고, $\widetilde M$은 $\pi^{-1}(C_i) \cap U_i^{x_i,\pm 1}$이라는 콤팩트 집합 $2r$개의 합집합이다.

(iii) 차트 $x \circ \pi$의 이 방향에 관한 부호는 $U^{x,\varepsilon}$에서 $\varepsilon$으로 상수이다. $\tau$는 $U^{x,\varepsilon}$을 $U^{x,-\varepsilon}$으로 보내고 차트로 읽으면 항등사상이므로 미분동형이며, 두 차트의 부호가 반대이므로 방향을 뒤집는다. $m = 0$일 때도 점의 방향 $o$와 $-o$가 반대이므로 그렇다.

**(2).** $m = 0$이면 $M$은 이산공간이므로 모든 함수가 연속이고 모든 $o$가 방향이다. $m \ge 1$이라 하자. 차트 $(U, x)$에서 $o$에 관한 $x$의 부호를 $s_x$라 하면 $p \in U$에서 $s_o(p) \in U^{x,s_x(p)}$이다. $s_o$가 연속이면 $s_x$는 국소 상수이므로 $o$는 방향이다. 거꾸로 $o$가 방향이면 $s_x$가 상수 $\varepsilon$인 열린집합에서 $s_o$는 $\pi : U^{x,\varepsilon} \to U$의 역사상을 제한한 것이므로 매끄럽고 그 상은 열린집합이다.

**(3).** $o$가 방향이면 $\widetilde M$은 공집합이 아닌 서로소인 열린집합 $s_o(M)$과 $s_{-o}(M) = \tau(s_o(M))$의 합집합이고, 각각은 $s_o$, $s_{-o}$에 의해 $M$과 미분동형이므로 연결이다. 거꾸로 $\widetilde M = A \cup B$이고 $A$, $B$가 공집합이 아닌 서로소인 열린집합이라 하자. $n(p)$를 $A \cap \pi^{-1}(\{p\})$의 원소의 개수라 하자. $(U, x)$가 $U$가 연결인 차트이면 $U^{x,1}$과 $U^{x,-1}$은 연결이므로 각각 $A$나 $B$에 포함되고, $n$은 $U$에서 상수이다. 이런 $U$들이 $M$을 덮고 $M$이 연결이므로 $n$은 상수이다. $A \ne \emptyset$이므로 $n \ne 0$이고 $B \ne \emptyset$이므로 $n \ne 2$이다. 따라서 $n = 1$이고, $p$ 위의 점 가운데 $A$에 드는 것을 $(p, o_p)$라 하면 $s_o$는 이런 $U$마다 $U^{x,1}$이나 $U^{x,-1}$ 하나로 들어가므로 연속이다. (2)에 의해 $o$는 방향이다.

**(4).** (i) $p \in M$에서 $q(u) = p$인 $u$를 잡고 $d_uq$가 $P$의 방향을 보낸 방향을 $o_p$라 하자. $q \circ \sigma = q$이므로 $d_{\sigma(u)}q \circ d_u\sigma = d_uq$이고, $\sigma$가 방향을 지키므로 $u$ 대신 $\sigma(u)$를 써도 같다. $q$가 미분동형인 작은 열린집합으로 옮겨 보면 $o$는 방향이다.

(ii) $u \in P$의 근방 $O$에서 $q$가 미분동형이고 $q(O)$가 차트의 정의역 $U$에 포함되며 $P$의 차트 $x \circ q$의 부호가 $O$에서 상수 $\varepsilon$이라 하자. 그러면 $\Phi(O) \subseteq U^{x,\varepsilon}$이고 거기서 $\pi \circ \Phi = q$이므로 $\Phi$는 국소 미분동형이며, 표준 방향의 정의에 의해 방향을 지킨다. $\sigma$가 방향을 뒤집으므로 위의 식에서 $\Phi(\sigma(u)) = \tau(\Phi(u))$이다. $p = q(u)$ 위의 $\widetilde M$의 두 점은 $\Phi(u)$와 $\Phi(\sigma(u))$이고 $P$의 두 점은 $u$와 $\sigma(u)$이므로 $\Phi$는 전단사이다. 전단사인 국소 미분동형은 미분동형이다. $P$가 연결이고 공집합이 아니면 $M = q(P)$도 그렇고 $\widetilde M$이 연결이므로 (3)에 의해 방향을 줄 수 없다.

**(5).** 대우를 보인다. 방향을 줄 수 없으면 (3)에 의해 $\widetilde M$은 연결이고, 다양체이므로 $\widetilde M$과 $M$은 경로연결이다. $\pi$의 장수는 $2$이므로 [[number-of-sheets|피복 사상의 장수]]의 (2)의 (i)에 의해 $\pi_1(M, p_0)$에는 [[lagrange-theorem|지표]]가 $2$인 부분군이 있다. 단일연결이면 기본군의 원소가 하나이므로 그런 부분군이 없다.

**(6).** 표준 방향에서 $(w_1, \dots, w_n)$이 $T_x\mathbb{S}^n$의 양의 기저인 것은 $\det[x\ w_1\ \cdots\ w_n] > 0$일 때이다. $d_xa(w) = -w$이고
$$
\begin{aligned}
&\det[-x\ {-w_1}\ \cdots\ {-w_n}] \\
&\ = (-1)^{n+1}\det[x\ w_1\ \cdots\ w_n]
\end{aligned}
$$
이다. [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (6)에 의해 $\mathbb{R}\mathrm{P}^n$은 $\{1, -1\}$의 작용으로 나눈 몫이고 몫사상 $q$는 국소 미분동형이며 섬유는 $\{x, -x\}$이다. $n \ge 1$이면 [[sphere-is-simply-connected|구면]]은 경로연결이므로 (4)를 $\sigma = a$에 쓴다.
:::

## 예시와 반례

:::example[열린 뫼비우스 띠의 피복]
$B$를 $n \cdot (x, y) = (x + n, (-1)^ny)$인 $\mathbb{Z}$의 작용으로 $\mathbb{R}^2$을 나눈 몫이라 합시다. 짝수들의 부분군으로 먼저 나누면 $y$가 바뀌지 않으므로 $P = 2\mathbb{Z} \backslash \mathbb{R}^2$은 $dx \wedge dy$가 정하는 방향을 갖는 원기둥입니다. $(x, y)$의 류를 $(x + 1, -y)$의 류로 보내는 $\sigma$는 고정점이 없고 방향을 뒤집습니다. $P \to B$의 섬유는 $\{u, \sigma(u)\}$이므로 (4)에 의해 $\widetilde B$는 원기둥 $P$와 미분동형이고 $B$에는 방향을 줄 수 없습니다. 띠의 가운데 원을 두 번 돌아야 처음의 점과 방향으로 돌아옵니다.
:::

:::example[클라인 병]
$T = \mathbb{Z}^2 \backslash \mathbb{R}^2$에서 $\sigma$가 $(x, y)$의 류를 $\bigl(x + \tfrac{1}{2}, -y\bigr)$의 류로 보낸다고 합시다. $\mathbb{R}^2$의 $dx \wedge dy$는 평행이동에 불변이므로 $T$의 부피형식을 정하고, 이것도 $dx \wedge dy$로 씁니다. $\sigma \circ \sigma$는 항등사상이고 $\tfrac{1}{2}$은 정수가 아니므로 고정점이 없습니다. $\sigma^*(dx \wedge dy) = -dx \wedge dy$이므로 방향을 뒤집습니다. $\{1, \sigma\}$로 나눈 몫은 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (4)에 의해 콤팩트한 $2$차원 다양체이고, (4)에 의해 방향을 줄 수 없으며 그 방향 두 겹 피복은 원환면입니다.
:::

:::counterexample[연결인 두 겹 피복이 있어도 방향을 줄 수 있다]
원 $\mathbb{S}^1$을 대척 사상으로 나눈 몫사상 $\mathbb{S}^1 \to \mathbb{R}\mathrm{P}^1$은 연결공간에서 오는 두 겹 피복입니다. 그러나 대척 사상은 (6)에 의해 $\mathbb{S}^1$의 방향을 지키므로 $\mathbb{R}\mathrm{P}^1$에는 방향을 줄 수 있고, $\mathbb{R}\mathrm{P}^1$의 방향 두 겹 피복은 연결이 아닙니다. 방향을 가르는 것은 아무 두 겹 피복이 아니라 방향들로 만든 이 피복입니다. (5)의 거꾸로도 성립하지 않는다는 것을 보여 줍니다.
:::

## 확인 질문

:::check[$\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$의 방향 두 겹 피복은 연결인가?]
연결입니다. 방향을 줄 수 없음을 보이면 됩니다. 방향이 있다고 하고 $\mathbb{S}^2 \times \mathbb{S}^2$으로 당깁시다. $\mathbb{S}^2 \times \mathbb{S}^2$은 연결이므로 당긴 방향은 곱의 방향이거나 그 반대입니다. 그런데 첫째 인수에만 대척 사상을 쓰는 미분동형은 몫사상과 합성해도 몫사상이므로 당긴 방향을 지켜야 하고, 실제로는 곱의 방향을 뒤집습니다. 모순입니다.
:::

:::check[$M$이 연결이 아니어도 "$\widetilde M$이 연결이 아니면 $M$에 방향을 줄 수 있다"가 성립하는가?]
성립하지 않습니다. $M$이 실사영평면 두 개의 서로소 합집합이면 $\widetilde M$은 구면 두 개의 서로소 합집합이므로 연결이 아니지만 $M$에는 방향을 줄 수 없습니다. 이때는 (3)을 성분마다 써야 합니다.
:::

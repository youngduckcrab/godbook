---
title: 호모토피 들어올림
title_en: Homotopy Lifting
aliases: [호모토피 들어올림 보조정리, 경로 호모토피의 들어올림, homotopy lifting, homotopy lifting lemma, homotopy lifting property]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 피복 사상 p 와 정사각형 [0, 1] × [0, 1] 에서 가는 연속함수 F, F(0, 0) 위의 점 y₀ 이 주어지면, p 를 거쳐 F 가 되고 (0, 0) 에서 값이 y₀ 인 연속함수가 정확히 하나 있다. 그 가로 단면과 옆변은 연속 경로의 들어올림이고, F 가 경로 호모토피이면 들어올린 것도 두 들어올림 사이의 경로 호모토피여서 끝점이 같다. e 를 통한 닫힌 연속 경로의 호모토피에서는 들어올림의 끝점과 시작점의 차가 시각에 따라 변하지 않는다.
requires: [set, subset, function, function-composition, image-and-preimage, adding-or-removing-an-element, family-of-sets, cartesian-product, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, well-ordering-principle, metric-space, metric-space-examples, open-ball, topological-space, subspace-topology, product-topology, maps-into-a-product, continuous-map, composition-of-continuous-maps, subspace-and-continuity, compact-space, closed-interval-is-compact, product-of-compact-spaces, open-and-closed-sets-of-reals, metric-subspace-topology, max-metric-and-product-topology, lebesgue-number-lemma, pasting-lemma, connected-space, connected-subsets-of-reals, continuous-image-of-connected, union-of-connected-sets, product-of-connected-spaces, continuous-path, homotopy-of-maps, path-homotopy, unit-circle-parametrization, circle-from-interval, covering-map, exponential-covering-of-circle, uniqueness-of-lifts, path-lifting]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Lemma homotopy-lifting-lemma, content/homotopy.tex:346–349; Proofs of lifting lemmas 절의 그 증명, content/homotopy.tex:445–480"
    checked: original
    note: "출처 Lemma homotopy-lifting-lemma 는 피복 사상 p : E → B, p(e) = b 인 점 e, F(0, 0) = b 인 연속함수 F : [0, 1] × [0, 1] → B 에 대하여 F̃(0, 0) = e 인 F 의 lifting F̃ 가 하나뿐이고, F 가 경로 호모토피이면 F̃ 도 경로 호모토피라는 것이다. (1)과 (3)의 (ii)가 이것이다. 출처의 증명은 먼저 정사각형의 아래 변과 왼쪽 변을 경로 들어올림으로 들어올리고, 르베그 수 보조정리로 얻은 두 분할의 직사각형 R_{i,j} 를 행 순서(R_{1,1}, …, R_{m,1}, R_{1,2}, …)로 하나씩 붙이며, 붙일 칸의 왼쪽 변과 아래 변의 합집합 A 가 연결이어서 이미 정한 값이 판 하나에 든다고 한 문장으로 적는다. 이 항목의 증명은 같은 덮개와 르베그 수를 쓰되, 정사각형의 아래 변만 경로 들어올림으로 먼저 들어올리고, 1/n < δ 인 가장 작은 자연수 n 의 등분으로 격자를 정하고, 칸 하나를 붙이는 단계(주장 C), 한 행을 왼쪽부터 채우는 귀납(주장 D), 행을 아래부터 쌓는 귀납(주장 E)으로 나누어, 붙일 칸에서 이미 값이 정해진 집합이 무엇인지와 그것이 연결이라는 것을 적는다. 출처는 끝 변이 상수라는 것을 섬유가 이산이라는 것으로 보이고, 이 항목은 상수 연속 경로의 들어올림(path-lifting 의 (4))으로 보인다. 출처의 증명 마지막 문단(479)의 '{0} <× [0,1]' 은 {0} × [0, 1] 의 오식이다. 보조정리의 진술(348)과 증명의 마지막 문단(479)은 F̃ 가 어느 두 연속 경로 사이의 경로 호모토피인지를 밝히지 않는다. 출처는 이 보조정리를 들어올림 대응 φ_e 가 잘 정의된다는 것(355)에서 쓰며, 거기서 F̃ 가 γ 와 γ′ 의 들어올림 사이의 경로 호모토피여서 끝점이 같다고 적는데, 이것이 (3)의 (ii)이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 2.5 (Unique HLP for covering maps), p. 6; Corollary 2.6 (Unique path lifting), p. 6"
    checked: original
    note: "출처 Theorem 2.5 는 피복 사상 p : Y → X, 아무 공간 B, 연속함수 h : B × I → X 에 대하여 h 를 B × {0} 으로 제한한 것의 들어올림이 주어지면 그것을 늘인 h 의 들어올림 B × I → Y 가 하나뿐이라는 것이다. B = [0, 1] 인 경우가 (1)과 (2)의 (i)를 함께 쓴 것과 같다: 아래 변의 들어올림을 y₀ 에서 시작하는 F₀ 의 들어올림으로 주면, (1)의 F̃ 는 아래 변에서 그것과 같다. 출처의 일반 B 의 증명은 B 의 점 b 마다 근방 N_b 와 분할을 잡아 N_b × I 위에서 들어올린 뒤 하나로 모은다. 이 항목은 B = [0, 1] 만 다루고 격자 하나로 증명한다. 그 증명에서 'Let b be any point of X' 의 X 는 B 여야 한다. 출처 Corollary 2.6 의 뒤 문장은 경로 호모토픽인 두 연속 경로의 들어올림이 경로 호모토픽이라는 것이고, 출처는 Theorem 2.5 에서 B = I 로 두어 얻는다고 적는다. 이것이 (3)의 (iii)이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
피복 사상, 고르게 덮인 열린집합, 판의 족, 들어올림은 [[covering-map|피복 사상]]의 것이고, $y_0$에서 시작하는 들어올림은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 연속 경로와 상수 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토피와 경로 호모토픽은 [[path-homotopy|경로 호모토피와 경로류]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 닫힌구간 $[0, 1]$에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을 주고, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다.

아래에서 $p : Y \to X$는 피복 사상이다. 연속함수 $F : [0, 1] \times [0, 1] \to X$의 들어올림은 [[covering-map|피복 사상]]의 뜻, 곧 연속함수 $\tilde F : [0, 1] \times [0, 1] \to Y$로서 $p \circ \tilde F = F$인 것이다. $t \in [0, 1]$이면 $s \in [0, 1]$에서의 값이 $F(s, t)$인 함수를 $F_t : [0, 1] \to X$로 쓴다([[homotopy-of-maps|연속사상의 호모토피]]의 $F_t$와 같은 약속이다).

1. (있고 하나뿐이다) $F : [0, 1] \times [0, 1] \to X$가 연속이고 $y_0 \in Y$이며 $p(y_0) = F(0, 0)$이면, $F$의 들어올림 $\tilde F$로서 $\tilde F(0, 0) = y_0$인 것이 정확히 하나 있다.
2. (단면과 옆변) $F$, $y_0$, $\tilde F$가 (1)과 같다고 하자.
   - (i) 모든 $t \in [0, 1]$에서 $F_t$는 $F(0, t)$에서 $F(1, t)$로 가는 $X$의 연속 경로이고, $s$에서의 값이 $\tilde F(s, t)$인 함수 $[0, 1] \to Y$는 $\tilde F(0, t)$에서 시작하는 $F_t$의 들어올림이다. 특히 $s$에서의 값이 $\tilde F(s, 0)$인 함수는 $y_0$에서 시작하는 $F_0$의 들어올림이다.
   - (ii) $t$에서의 값이 $F(0, t)$인 함수 $[0, 1] \to X$와 $F(1, t)$인 함수 $[0, 1] \to X$는 $X$의 연속 경로이다. $t$에서의 값이 $\tilde F(0, t)$인 함수는 $y_0$에서 시작하는 앞의 연속 경로의 들어올림이고, $t$에서의 값이 $\tilde F(1, t)$인 함수는 $\tilde F(1, 0)$에서 시작하는 뒤의 연속 경로의 들어올림이다.
3. (경로 호모토피의 들어올림) $\gamma$, $\delta$가 $x$에서 $x'$으로 가는 $X$의 연속 경로이고, $F$가 $\gamma$에서 $\delta$로의 경로 호모토피이며, $y_0 \in Y$이고 $p(y_0) = x$라 하자. $\tilde\gamma$, $\tilde\delta$를 $y_0$에서 시작하는 $\gamma$, $\delta$의 들어올림이라 하고, $\tilde F$를 $F$의 들어올림으로서 $\tilde F(0, 0) = y_0$인 것((1))이라 하자.
   - (i) 모든 $t \in [0, 1]$에서 $\tilde F(0, t) = y_0$이고 $\tilde F(1, t) = \tilde\gamma(1)$이다.
   - (ii) 모든 $s \in [0, 1]$에서 $\tilde F(s, 0) = \tilde\gamma(s)$이고 $\tilde F(s, 1) = \tilde\delta(s)$이다. 따라서 $\tilde\gamma(1) = \tilde\delta(1)$이고, $\tilde F$는 $\tilde\gamma$에서 $\tilde\delta$로의 경로 호모토피이다.
   - (iii) 따라서 $x$에서 $x'$으로 가는 $X$의 두 연속 경로 $\gamma$, $\delta$에 대하여 $\gamma$가 $\delta$와 경로 호모토픽이면, $y_0$에서 시작하는 두 들어올림 $\tilde\gamma$, $\tilde\delta$는 끝점이 같고 $Y$에서 경로 호모토픽이다.
4. (원 위의 닫힌 연속 경로의 호모토피) [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상이다. $F : [0, 1] \times [0, 1] \to \mathbb{T}$가 연속이고 모든 $t \in [0, 1]$에서 $F(0, t) = F(1, t)$이며, $\tilde F$가 $e$를 통한 $F$의 들어올림이라 하자(그런 $\tilde F$는 (1)에 의해 있다).
   - (i) 정수 $k$가 있어 모든 $t \in [0, 1]$에서 $\tilde F(1, t) - \tilde F(0, t) = k$이다.
   - (ii) $t \in [0, 1]$이고 $\lambda$가 $e$를 통한 $F_t$의 들어올림이면 $\lambda(1) - \lambda(0) = k$이다. 특히 $e$를 통한 $F_0$의 들어올림의 끝점과 시작점의 차와 $e$를 통한 $F_1$의 들어올림의 끝점과 시작점의 차는 같다.
:::

:::english
Covering maps, evenly covered open sets, families of sheets and lifts are as in the entry on covering maps, and the lift starting at $y_0$ is as in (1) of the entry on path lifting. Paths (continuous paths) and constant paths are as in the entry on paths in a topological space, and path homotopies and "path homotopic" are as in the entry on path homotopy and path classes. The circle $\mathbb{T}$ is as in the entry on the parametrization of the circle, and the function $e : \mathbb{R} \to \mathbb{T}$ is as in the entry on the circle obtained by gluing the ends of a closed interval. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$, and $[0, 1] \times [0, 1]$ carries the product topology.

Below, $p : Y \to X$ is a covering map. A lift of a continuous function $F : [0, 1] \times [0, 1] \to X$ is in the sense of the entry on covering maps, that is, a continuous function $\tilde F : [0, 1] \times [0, 1] \to Y$ with $p \circ \tilde F = F$. For $t \in [0, 1]$ we write $F_t : [0, 1] \to X$ for the function whose value at $s \in [0, 1]$ is $F(s, t)$ (the same convention as $F_t$ in the entry on homotopies of continuous maps).

1. (Existence and uniqueness) If $F : [0, 1] \times [0, 1] \to X$ is continuous, $y_0 \in Y$ and $p(y_0) = F(0, 0)$, then there is exactly one lift $\tilde F$ of $F$ with $\tilde F(0, 0) = y_0$.
2. (Slices and side edges) Let $F$, $y_0$, $\tilde F$ be as in (1).
   - (i) For every $t \in [0, 1]$, $F_t$ is a path in $X$ from $F(0, t)$ to $F(1, t)$, and the function $[0, 1] \to Y$ whose value at $s$ is $\tilde F(s, t)$ is the lift of $F_t$ starting at $\tilde F(0, t)$. In particular, the function whose value at $s$ is $\tilde F(s, 0)$ is the lift of $F_0$ starting at $y_0$.
   - (ii) The function $[0, 1] \to X$ whose value at $t$ is $F(0, t)$ and the function $[0, 1] \to X$ whose value at $t$ is $F(1, t)$ are paths in $X$. The function whose value at $t$ is $\tilde F(0, t)$ is the lift of the former path starting at $y_0$, and the function whose value at $t$ is $\tilde F(1, t)$ is the lift of the latter path starting at $\tilde F(1, 0)$.
3. (Lifting a path homotopy) Let $\gamma$, $\delta$ be paths in $X$ from $x$ to $x'$, let $F$ be a path homotopy from $\gamma$ to $\delta$, and let $y_0 \in Y$ with $p(y_0) = x$. Let $\tilde\gamma$, $\tilde\delta$ be the lifts of $\gamma$, $\delta$ starting at $y_0$, and let $\tilde F$ be the lift of $F$ with $\tilde F(0, 0) = y_0$ (from (1)).
   - (i) For every $t \in [0, 1]$, $\tilde F(0, t) = y_0$ and $\tilde F(1, t) = \tilde\gamma(1)$.
   - (ii) For every $s \in [0, 1]$, $\tilde F(s, 0) = \tilde\gamma(s)$ and $\tilde F(s, 1) = \tilde\delta(s)$. Hence $\tilde\gamma(1) = \tilde\delta(1)$, and $\tilde F$ is a path homotopy from $\tilde\gamma$ to $\tilde\delta$.
   - (iii) Hence, for two paths $\gamma$, $\delta$ in $X$ from $x$ to $x'$, if $\gamma$ is path homotopic to $\delta$, then the two lifts $\tilde\gamma$, $\tilde\delta$ starting at $y_0$ have the same endpoint and are path homotopic in $Y$.
4. (Homotopies of closed paths in the circle) By (iii) of (1) in the entry stating that $e$ is a covering map, $e : \mathbb{R} \to \mathbb{T}$ is a covering map. Let $F : [0, 1] \times [0, 1] \to \mathbb{T}$ be continuous with $F(0, t) = F(1, t)$ for every $t \in [0, 1]$, and let $\tilde F$ be a lift of $F$ through $e$ (such an $\tilde F$ exists by (1)).
   - (i) There is an integer $k$ such that $\tilde F(1, t) - \tilde F(0, t) = k$ for every $t \in [0, 1]$.
   - (ii) If $t \in [0, 1]$ and $\lambda$ is a lift of $F_t$ through $e$, then $\lambda(1) - \lambda(0) = k$. In particular, the difference between the endpoint and the initial point of a lift of $F_0$ through $e$ equals that of a lift of $F_1$ through $e$.
:::

## 직관

정사각형 $[0, 1] \times [0, 1]$을 바닥에 깔린 천으로, $F$를 그 천을 아래 공간 $X$에 펼쳐 놓는 방법으로 생각합니다. 들어올림은 같은 천을 위층 $Y$에 펼쳐 놓되, 내려다보면 $F$와 꼭 겹치게 하는 것입니다. 천을 아주 작은 칸들로 자르면 칸 하나는 고르게 덮인 열린집합 하나 안에 들어가고, 그 위에서 $Y$는 서로 떨어진 판들이므로 칸 하나는 판 하나에 통째로 올려놓을 수 있습니다.

어려운 것은 이웃한 칸들이 같은 판에 올라가도록 맞추는 일입니다. 맨 아래 변은 경로 들어올림으로 먼저 들어올려 두고, 칸을 아래 행부터 한 행씩 왼쪽에서 오른쪽으로 붙여 갑니다. 그러면 새 칸에서 이미 값이 정해진 곳은 그 칸의 아래 변이거나(맨 왼쪽 칸), 아래 변과 왼쪽 변이 모서리에서 만나는 "ㄴ" 자 꼴입니다. 어느 쪽이든 끊기지 않은 덩어리이고, 끊기지 않은 덩어리는 한 판에 통째로 들어갑니다([[covering-map|피복 사상]]의 (1)의 (iii)). 그래서 그 판을 골라 새 칸을 올리면 이미 정한 값과 어긋나지 않습니다. 이미 정한 곳이 서로 떨어진 두 조각이었다면 두 조각이 서로 다른 판에 있을 수 있어 이 방법이 막혔을 것입니다.

(2)–(4)는 하나뿐임에서 나옵니다. 들어올린 천을 가로로 자른 단면이나 옆변을 따라가 보면 그것도 연속 경로의 들어올림이고, 연속 경로의 들어올림은 시작점으로 정해집니다. 경로 호모토피에서는 옆변이 한 점에 머무는 상수 연속 경로이므로 들어올린 옆변도 한 점에 머물고, 그래서 위아래 두 들어올림의 끝점이 같습니다. 끝점을 붙잡지 않는 호모토피에서는 이 결론이 깨지는데, 아래 반례가 그런 경우입니다.

## 증명

:::idea
고르게 덮인 열린집합의 역상들로 정사각형을 덮고 르베그 수 $\delta$를 얻은 뒤, 변의 길이가 $\tfrac{1}{n} < \delta$인 격자로 자른다. 아래 변은 경로 들어올림으로 들어올리고, 칸을 한 행씩 왼쪽부터 붙인다. 새 칸에서 이미 값이 정해진 곳은 아래 변이거나(맨 왼쪽 칸) 아래 변과 왼쪽 변의 합집합이고, 어느 쪽이든 연결이므로 판 하나에 든다. 하나뿐임은 정사각형이 연결이라는 것과 들어올림의 유일성에서, (2)–(4)는 하나뿐임과 경로 들어올림에서 얻는다.
:::

:::hint
붙일 칸에서 이미 값이 정해진 집합 $C$에 대하여, $C$에서의 들어올림이 칸 전체로 늘어난다는 것을 먼저 따로 보이십시오: $C$의 상은 연결이므로 [[covering-map|피복 사상]]의 (1)의 (iii)에 의해 판 $V$ 하나에 들고, (1)의 (iv)의 함수 $(p|_V)^{-1} \circ F$가 칸 위의 들어올림이며 $C$에서 원래 값과 같습니다.
:::

:::proof
아래에서 "피복 (1)의 (iv)"는 [[covering-map|피복 사상]]의 번호, "경로 들어올림 (1)"은 [[path-lifting|경로 들어올림]]의 번호, "붙이기 (3)"은 [[pasting-lemma|붙이기 보조정리]]의 번호, "곱 (4)의 (iii)"은 [[maps-into-a-product|곱공간으로 가는 함수]]의 번호, "곱위상 (1)의 (a)"는 [[product-topology|두 공간의 곱위상]]의 번호, "부분공간 연속 (2)"는 [[subspace-and-continuity|부분공간 위상과 연속]]의 번호이다. 실수의 계산과 부등식은 [[real-number-arithmetic]]의 (K) 법칙과 [[order-properties-of-reals]]로 한다. 이 증명에서 $Q = [0, 1] \times [0, 1]$로 쓴다.

**(1)의 있다.** $F$와 $y_0$이 (1)의 가정을 만족한다고 하자.

*거리와 콤팩트성.* $[0, 1]$에 $\mathbb{R}$의 보통 거리의 부분공간 거리 $d$를 주면 [[metric-subspace-topology]]의 (2)에 의해 그 거리위상은 $[0, 1]$의 위상과 같다. $Q$ 위에 $d$와 $d$의 최대 거리 $d_Q$([[metric-space-examples]]의 (4))를 주면 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 그 거리위상은 $Q$의 곱위상과 같다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (2)에 의해 $Q$는 콤팩트이므로 거리공간 $(Q, d_Q)$는 콤팩트이다. [[open-ball]]의 (8), (7), (5)에 의해, $c = (c_1, c_2) \in Q$이고 $r > 0$이면 $(Q, d_Q)$의 공 $B(c, r)$는 $|s - c_1| < r$이고 $|t - c_2| < r$인 $(s, t) \in Q$ 전체이다.

*덮개와 르베그 수.* $X$의 열린집합 가운데 $p$에 대하여 고르게 덮인 것 전체의 집합족을 $\mathcal{E}$라 하고 $\mathcal{U} = \{F^{-1}(U) : U \in \mathcal{E}\}$로 둔다. 둘 다 조건으로 정한 집합족이다. $F$가 연속이므로 $\mathcal{U}$의 원소는 $Q$의 열린집합이고, $q \in Q$이면 피복 사상의 정의의 (iii)에 의해 $F(q) \in U$인 $U \in \mathcal{E}$가 있어 $q \in F^{-1}(U)$이다. 따라서 $\mathcal{U}$는 $Q$의 열린 덮개이고, [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $\mathcal{U}$의 르베그 수 $\delta > 0$이 있다.

*격자.* [[archimedean-property|아르키메데스 성질]]의 (3)과 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $\tfrac{1}{n} < \delta$인 가장 작은 자연수 $n$이 있다. $0 \le a \le n - 1$인 정수 $a$마다 $\tfrac{a}{n} < \tfrac{a + 1}{n}$이고 $0 \le \tfrac{a}{n}$, $\tfrac{a + 1}{n} \le 1$이므로 $I_a = [\tfrac{a}{n}, \tfrac{a + 1}{n}] \subseteq [0, 1]$로 둔다. $0 \le i, j \le n - 1$인 정수 $i$, $j$마다
$$
R_{i, j} = I_i \times I_j
$$
로 두고 이것을 **칸**이라 부른다(이 증명에서만 쓰는 이름).

*주장 A.* 모든 칸 $R_{i, j}$에 대하여 $F(R_{i, j}) \subseteq U$인 $U \in \mathcal{E}$가 있다. 증명: $c = (\tfrac{i}{n}, \tfrac{j}{n}) \in Q$이므로 $B(c, \delta) \subseteq F^{-1}(U)$인 $U \in \mathcal{E}$가 있다. $(s, t) \in R_{i, j}$이면 $0 \le s - \tfrac{i}{n} \le \tfrac{1}{n} < \delta$이므로 [[absolute-value]]의 (1)에 의해 $|s - \tfrac{i}{n}| < \delta$이고, 같은 까닭으로 $|t - \tfrac{j}{n}| < \delta$이다. 따라서 $(s, t) \in B(c, \delta) \subseteq F^{-1}(U)$, 곧 $F(s, t) \in U$이다.

*주장 B.* $0 \le a \le b \le 1$, $0 \le c \le d \le 1$인 실수에 대하여
$$
\begin{aligned}
P = {}&\{s \in \mathbb{R} : a \le s \le b\} \\
&\times \{t \in \mathbb{R} : c \le t \le d\}
\end{aligned}
$$
는 $Q$의 닫힌집합이고 $Q$의 연결 부분집합이다. 증명: $\{s : a \le s \le b\}$는 $a < b$이면 $[a, b]$이고 $a = b$이면 $\{a\}$이므로, [[open-and-closed-sets-of-reals]]의 (2)에 의해 $\mathbb{R}$의 닫힌집합이고 [[subspace-topology]]의 (3)의 (i)에 의해 $[0, 1]$의 닫힌집합이다. 또 [[connected-subsets-of-reals]]의 (2)에 의해 $\mathbb{R}$의 연결 부분집합이고 [[connected-space|연결공간]]의 (3)에 의해 $[0, 1]$의 연결 부분집합이다. 둘째 인수도 같다. [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $P$는 $Q$의 닫힌집합이고, [[product-of-connected-spaces|연결공간의 곱]]의 (3)에 의해 $Q$의 연결 부분집합이다. 특히 칸과, 칸의 아래 변 $I_i \times \{\tfrac{j}{n}\}$과 왼쪽 변 $\{\tfrac{i}{n}\} \times I_j$, 그리고 $[0, \tfrac{m}{n}] \times I_j$, $[0, 1] \times [0, \tfrac{m}{n}]$($1 \le m \le n$), $[0, 1] \times \{\tfrac{j}{n}\}$이 그렇다. 아래에서 이런 집합 $A \subseteq Z \subseteq Q$에 대하여, $A$가 $Q$에서 닫혀 있으면 [[subspace-topology]]의 (3)의 (i)에 의해 $Z$에서도 닫혀 있고, 같은 항목의 (4)에 의해 $A$의 위상은 $Z$의 부분공간으로 보아도 $Q$의 부분공간으로 보아도 같다는 것을 말없이 쓴다.

*주장 C(칸 하나).* $R_{i, j}$가 칸이고, $C \subseteq R_{i, j}$가 공집합이 아닌 $Q$의 연결 부분집합이며, $g : C \to Y$가 연속이고 $p \circ g = F|_C$라 하자. 그러면 연속함수 $h : R_{i, j} \to Y$로서 $p \circ h = F|_{R_{i, j}}$이고 $h|_C = g$인 것이 있다. 증명: 주장 A의 $U$와 그 위의 판의 족 $\mathcal{V}$를 잡는다. [[connected-space|연결공간]]의 (3)에 의해 $C$는 연결공간이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $g(C)$는 $Y$의 연결 부분집합이다. $C \ne \emptyset$이므로 $g(C) \ne \emptyset$이고, $c \in C$이면 $p(g(c)) = F(c) \in U$이므로 $g(C) \subseteq p^{-1}(U)$이다. 피복 (1)의 (iii)에 의해 $g(C) \subseteq V$인 $V \in \mathcal{V}$가 있다. 부분공간 연속 (2)에 의해 $F|_{R_{i, j}}$는 연속이고 주장 A에 의해 그 값은 $U$에 든다. 피복 (1)의 (iv)를 $Z = R_{i, j}$, $g = F|_{R_{i, j}}$에 쓰면, 연속함수 $h : R_{i, j} \to Y$로서 값이 모두 $V$에 들고 $p \circ h = F|_{R_{i, j}}$인 것이 있다. $h|_C$와 $g$는 둘 다 값이 모두 $V$에 들고 $p$와 합성하면 $F|_C$인 함수 $C \to Y$이고, $F|_C$는 연속이며 값이 $U$에 든다. 피복 (1)의 (iv)의 하나뿐임을 $Z = C$에 쓰면 $h|_C = g$이다.

*주장 D(한 행).* $0 \le j \le n - 1$이고 $L_j = [0, 1] \times \{\tfrac{j}{n}\}$이며, $g : L_j \to Y$가 연속이고 $p \circ g = F|_{L_j}$라 하자. 그러면 연속함수 $h : [0, 1] \times I_j \to Y$로서 $p \circ h = F|_{[0, 1] \times I_j}$이고 $h|_{L_j} = g$인 것이 있다. 증명: 자연수 $m$마다 명제 $\Psi_m$을 "$m \le n$이면 연속함수 $h_m : [0, \tfrac{m}{n}] \times I_j \to Y$로서 $p \circ h_m = F|_{[0, m/n] \times I_j}$이고 모든 $s \in [0, \tfrac{m}{n}]$에서 $h_m(s, \tfrac{j}{n}) = g(s, \tfrac{j}{n})$인 것이 있다"로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다.

- $\Psi_1$: $C = I_0 \times \{\tfrac{j}{n}\} \subseteq L_j$는 주장 B에 의해 공집합이 아닌 $Q$의 연결 부분집합이고 $R_{0, j}$에 포함된다. 부분공간 연속 (2)에 의해 $g|_C$는 연속이므로, 주장 C에 의해 $R_{0, j} = [0, \tfrac{1}{n}] \times I_j$ 위의 연속함수 $h_1$로서 $p \circ h_1 = F|_{R_{0, j}}$이고 $h_1|_C = g|_C$인 것이 있다.
- $\Psi_m$에서 $\Psi_{m+1}$: $m + 1 \le n$이라 하자. $\Psi_m$에 의해 $h_m$이 있다. 칸 $R_{m, j}$의 아래 변 $P_1 = I_m \times \{\tfrac{j}{n}\}$과 왼쪽 변 $P_2 = \{\tfrac{m}{n}\} \times I_j$를 잡고 $C = P_1 \cup P_2$로 둔다. 곱위상 (1)의 (a)에 의해 $P_1 \cap P_2 = \{(\tfrac{m}{n}, \tfrac{j}{n})\}$이다. $P_1 \subseteq L_j$이고 $P_2 \subseteq [0, \tfrac{m}{n}] \times I_j$이며, 공통점에서 $h_m(\tfrac{m}{n}, \tfrac{j}{n}) = g(\tfrac{m}{n}, \tfrac{j}{n})$이다. 붙이기 (1)에 의해 $g' = g|_{P_1} \cup h_m|_{P_2}$는 $C$에서 $Y$로의 함수이고, 주장 B에 의해 $P_1$, $P_2$는 $C$의 닫힌집합이며 부분공간 연속 (2)에 의해 $g'|_{P_1}$, $g'|_{P_2}$가 연속이므로 붙이기 (3)에 의해 $g'$은 연속이다. $p \circ g' = F|_C$이다. 주장 B와 [[union-of-connected-sets|연결집합의 합집합]]의 (2)에 의해 $C$는 공집합이 아닌 $Q$의 연결 부분집합이다. 주장 C에 의해 연속함수 $h : R_{m, j} \to Y$로서 $p \circ h = F|_{R_{m, j}}$이고 $h|_C = g'$인 것이 있다.
  $A_1 = [0, \tfrac{m}{n}] \times I_j$, $A_2 = R_{m, j}$로 두면, 곱위상 (1)의 (a)와 (e)에 의해 $A_1 \cup A_2 = [0, \tfrac{m+1}{n}] \times I_j$이고 $A_1 \cap A_2 = P_2$이다. $P_2$에서 $h = g' = h_m$이므로, 붙이기 (1)에 의해 $G = h_m \cup h$는 $A_1 \cup A_2$에서 $Y$로의 함수이고 $G|_{A_1} = h_m$, $G|_{A_2} = h$이다. 주장 B에 의해 $A_1$, $A_2$는 $A_1 \cup A_2$의 닫힌집합이므로 붙이기 (3)에 의해 $G$는 연속이다. $p \circ G = F|_{A_1 \cup A_2}$이다. $s \le \tfrac{m}{n}$이면 $G(s, \tfrac{j}{n}) = h_m(s, \tfrac{j}{n}) = g(s, \tfrac{j}{n})$이고, $s \in I_m$이면 $(s, \tfrac{j}{n}) \in P_1 \subseteq C$이므로 $G(s, \tfrac{j}{n}) = h(s, \tfrac{j}{n}) = g'(s, \tfrac{j}{n}) = g(s, \tfrac{j}{n})$이다. 따라서 $\Psi_{m+1}$이 성립한다.

$\Psi_n$에 의해 $\tfrac{n}{n} = 1$이므로 주장 D의 $h$가 있다.

*주장 E(행을 쌓기).* 자연수 $j$마다 명제 $\Phi_j$를 "$j \le n$이면 연속함수 $G_j : [0, 1] \times [0, \tfrac{j}{n}] \to Y$로서 $p \circ G_j = F|_{[0, 1] \times [0, j/n]}$이고 $G_j(0, 0) = y_0$인 것이 있다"로 두고 수학적 귀납법으로 보인다.

- $\Phi_1$: $s \in [0, 1]$에서의 값이 $(s, 0)$인 함수 $k_0 : [0, 1] \to Q$는 곱 (4)의 (iii)에 의해 연속이므로 $F_0 = F \circ k_0$은 $X$의 연속 경로이고 $F_0(0) = F(0, 0) = p(y_0)$이다. 경로 들어올림 (1)에 의해 $y_0$에서 시작하는 $F_0$의 들어올림 $\beta$가 있다. $\pi_1 : Q \to [0, 1]$을 첫째 사영이라 하면 $g = \beta \circ \pi_1|_{L_0}$은 [[maps-into-a-product|곱공간으로 가는 함수]]의 (1)의 (i)과 부분공간 연속 (2)에 의해 연속이고, $(s, 0) \in L_0$에서 $g(s, 0) = \beta(s)$이며 $p(g(s, 0)) = F_0(s) = F(s, 0)$이다. 주장 D를 $j = 0$에 쓰면 연속함수 $G_1 : [0, 1] \times I_0 \to Y$로서 $p \circ G_1 = F|_{[0, 1] \times I_0}$이고 $G_1|_{L_0} = g$인 것이 있고, $G_1(0, 0) = \beta(0) = y_0$이다.
- $\Phi_j$에서 $\Phi_{j+1}$: $j \ge 1$이고 $j + 1 \le n$이라 하자. $\Phi_j$에 의해 $G_j$가 있다. $L_j \subseteq [0, 1] \times [0, \tfrac{j}{n}]$이므로 $g = G_j|_{L_j}$는 부분공간 연속 (2)에 의해 연속이고 $p \circ g = F|_{L_j}$이다. 주장 D에 의해 연속함수 $h : [0, 1] \times I_j \to Y$로서 $p \circ h = F|_{[0, 1] \times I_j}$이고 $h|_{L_j} = g$인 것이 있다. $A_1 = [0, 1] \times [0, \tfrac{j}{n}]$, $A_2 = [0, 1] \times I_j$로 두면 곱위상 (1)의 (a)와 (e)에 의해 $A_1 \cup A_2 = [0, 1] \times [0, \tfrac{j+1}{n}]$이고 $A_1 \cap A_2 = L_j$이며, $L_j$에서 $h = G_j$이다. 붙이기 (1), (3)과 주장 B에 의해 $G_{j+1} = G_j \cup h$는 연속이고 $p \circ G_{j+1} = F|_{A_1 \cup A_2}$이며, $(0, 0) \in A_1$이므로 $G_{j+1}(0, 0) = G_j(0, 0) = y_0$이다.

$\Phi_n$에 의해 연속함수 $\tilde F : Q \to Y$로서 $p \circ \tilde F = F$이고 $\tilde F(0, 0) = y_0$인 것이 있다.

**(1)의 하나뿐이다.** [[connected-subsets-of-reals]]의 (2)와 [[connected-space|연결공간]]의 (3)에 의해 $[0, 1]$은 연결공간이고, [[product-of-connected-spaces|연결공간의 곱]]의 (1)에 의해 $Q$는 연결공간이다. $\tilde F$, $\tilde F'$이 둘 다 $F$의 들어올림이고 $\tilde F(0, 0) = \tilde F'(0, 0) = y_0$이면, [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)를 $Z = Q$, $z_0 = (0, 0)$에 쓰면 $\tilde F = \tilde F'$이다.

**(2)의 (i).** $t \in [0, 1]$을 고정하고 $s$에서의 값이 $(s, t)$인 함수 $k_t : [0, 1] \to Q$를 잡으면 곱 (4)의 (iii)에 의해 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F_t = F \circ k_t$는 $F(0, t)$에서 $F(1, t)$로 가는 $X$의 연속 경로이고, $\lambda = \tilde F \circ k_t$는 연속이며 $p \circ \lambda = F \circ k_t = F_t$이다. 곧 $\lambda$는 $F_t$의 들어올림이고 $\lambda(0) = \tilde F(0, t)$이다. 경로 들어올림 (1)의 하나뿐임에 의해 $\lambda$는 $\tilde F(0, t)$에서 시작하는 $F_t$의 들어올림이다. $t = 0$이면 $\tilde F(0, 0) = y_0$이다.

**(2)의 (ii).** $a \in \{0, 1\}$이면 $t$에서의 값이 $(a, t)$인 함수 $j_a : [0, 1] \to Q$는 곱 (4)의 (ii)에 의해 연속이다. (i)과 같이 $F \circ j_a$는 $X$의 연속 경로이고 $\tilde F \circ j_a$는 그 들어올림이며 $(\tilde F \circ j_a)(0) = \tilde F(a, 0)$이다. $a = 0$이면 이 값은 $y_0$이다. 경로 들어올림 (1)의 하나뿐임에 의해 결론이 나온다.

**(3)의 (i).** 경로 호모토피의 정의의 (ii)에 의해 모든 $t$에서 $F(0, t) = x$이므로, (2)의 (ii)의 앞의 연속 경로는 $x$의 상수 연속 경로이다. (2)의 (ii)에 의해 $t$에서의 값이 $\tilde F(0, t)$인 함수는 $y_0$에서 시작하는 그것의 들어올림이고, [[path-lifting|경로 들어올림]]의 (4)에 의해 그 들어올림은 $y_0$의 상수 연속 경로이다. 곧 $\tilde F(0, t) = y_0$이다. 경로 호모토피의 정의의 (i)에 의해 $F_0 = \gamma$이므로, (2)의 (i)에 의해 $s$에서의 값이 $\tilde F(s, 0)$인 함수는 $y_0$에서 시작하는 $\gamma$의 들어올림, 곧 $\tilde\gamma$이다. 그래서 $\tilde F(1, 0) = \tilde\gamma(1)$이고 $p(\tilde\gamma(1)) = \gamma(1) = x'$이다. 모든 $t$에서 $F(1, t) = x'$이므로 같은 논법으로 $t$에서의 값이 $\tilde F(1, t)$인 함수는 $\tilde\gamma(1)$에서 시작하는 $x'$의 상수 연속 경로의 들어올림이고, 경로 들어올림의 (4)에 의해 $\tilde F(1, t) = \tilde\gamma(1)$이다.

**(3)의 (ii).** $\tilde F(s, 0) = \tilde\gamma(s)$는 (i)의 증명에서 보였다. $F_1 = \delta$이고 (i)에 의해 $\tilde F(0, 1) = y_0$이므로, (2)의 (i)에 의해 $s$에서의 값이 $\tilde F(s, 1)$인 함수는 $y_0$에서 시작하는 $\delta$의 들어올림, 곧 $\tilde\delta$이다. (i)에 의해 $\tilde\gamma(1) = \tilde F(1, 0) = \tilde F(1, 1) = \tilde\delta(1)$이다. 그래서 $\tilde\gamma$와 $\tilde\delta$는 둘 다 $y_0$에서 $\tilde\gamma(1)$로 가는 $Y$의 연속 경로이고, $\tilde F$는 연속이며, 아래 변·위 변·옆변의 값이 경로 호모토피의 정의의 (i), (ii)를 만족한다. 곧 $\tilde F$는 $\tilde\gamma$에서 $\tilde\delta$로의 경로 호모토피이다.

**(3)의 (iii).** $\gamma$가 $\delta$와 경로 호모토픽이면 $\gamma$에서 $\delta$로의 경로 호모토피 $F$가 있다. $p(y_0) = x = F(0, 0)$이므로 (1)에 의해 $\tilde F(0, 0) = y_0$인 $F$의 들어올림 $\tilde F$가 있고, (ii)에 의해 $\tilde\gamma(1) = \tilde\delta(1)$이며 $\tilde\gamma$는 $\tilde\delta$와 경로 호모토픽이다.

**(4)의 (i).** (2)의 (ii)의 함수 $j_0$, $j_1$을 쓰면 $b = \tilde F \circ j_0$, $a = \tilde F \circ j_1$은 연속함수 $[0, 1] \to \mathbb{R}$이고, $u = F \circ j_0$은 연속함수 $[0, 1] \to \mathbb{T}$이다. 모든 $t$에서 $e(b(t)) = F(0, t) = u(t)$이고 $e(a(t)) = F(1, t) = F(0, t) = u(t)$이므로 $a$와 $b$는 둘 다 $e$를 통한 $u$의 들어올림이다. $[0, 1]$은 연결공간이므로 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (ii)에 의해 정수 $k$가 있어 모든 $t$에서 $a(t) = b(t) + k$, 곧 $\tilde F(1, t) - \tilde F(0, t) = k$이다.

**(4)의 (ii).** (1)의 하나뿐임에 의해 $\tilde F$는 $(0, 0)$에서 값이 $\tilde F(0, 0)$인 $F$의 들어올림이므로, (2)의 (i)을 $y_0 = \tilde F(0, 0)$에 쓰면 $\lambda_t = \tilde F \circ k_t$는 $e$를 통한 $F_t$의 들어올림이다. $\lambda$도 $e$를 통한 $F_t$의 들어올림이므로 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (ii)에 의해 정수 $l$이 있어 모든 $s$에서 $\lambda(s) = \lambda_t(s) + l$이다. 따라서
$$
\begin{aligned}
\lambda(1) - \lambda(0) &= \lambda_t(1) - \lambda_t(0) \\
&= \tilde F(1, t) - \tilde F(0, t) = k
\end{aligned}
$$
이다. $t = 0$과 $t = 1$에 쓰면 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[두 바퀴 돌며 회전하는 닫힌 연속 경로]
$F(s, t) = e(2s + t)$로 정한 $F : [0, 1] \times [0, 1] \to \mathbb{T}$를 봅니다. $(s, t)$를 $2s + t$로 보내는 함수 $\tilde F : [0, 1] \times [0, 1] \to \mathbb{R}$는 $2s + t = s + s + t$이므로, 두 사영을 $\mathbb{R}$로의 함수로 본 것([[maps-into-a-product|곱공간으로 가는 함수]]의 (1)의 (i))에 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)을 두 번 써서 연속이고, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i)에 의해 $F = e \circ \tilde F$도 연속입니다. $\tilde F(0, 0) = 0$이므로 (1)의 하나뿐임에 의해 $\tilde F$는 $(0, 0)$에서 값이 $0$인 $F$의 들어올림입니다.

같은 항목의 (1)의 (ii)에 의해 $F(1, t) = e(2 + t) = e(t) = F(0, t)$이므로 각 $F_t$는 $e(t)$에서 시작해 $e(t)$로 돌아오는 연속 경로이고, $F$는 (4)의 가정을 만족합니다. 실제로 $\tilde F(1, t) - \tilde F(0, t) = (2 + t) - t = 2$이고, (4)의 정수 $k$는 $2$입니다. $e(2s + 1) = e(2s)$이므로 $F_1 = F_0$이어서 $F$는 닫힌 연속 경로 $F_0$을 한 바퀴 돌려 자기 자신으로 되돌리는 호모토피입니다. 그 동안 들어올림의 끝점과 시작점의 차는 줄곧 $2$입니다.
:::

:::counterexample[$e(ts)$로 감아 가는 호모토피]
$F(s, t) = e(ts)$로 정한 $F : [0, 1] \times [0, 1] \to \mathbb{T}$를 봅니다. $(s, t)$를 $ts$로 보내는 함수 $\tilde F$는 두 사영의 곱이므로 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이고 $e \circ \tilde F = F$, $\tilde F(0, 0) = 0$이므로 $\tilde F$는 $(0, 0)$에서 값이 $0$인 $F$의 들어올림입니다.

$F_0$은 $1$의 상수 연속 경로이고 $F_1$은 $s$를 $e(s)$로 보내는 연속 경로이며, 둘 다 $1$에서 시작해 $1$로 돌아옵니다. $F$는 $F_0$에서 $F_1$로의 호모토피이지만, $0$에서 시작하는 $F_0$의 들어올림 $\tilde F(\cdot, 0)$의 끝점은 $0$이고 $0$에서 시작하는 $F_1$의 들어올림 $\tilde F(\cdot, 1)$의 끝점은 $1$이어서 서로 다릅니다. (3)의 결론이 성립하지 않는 것은 $F$가 경로 호모토피가 아니기 때문입니다: 옆변 $F(1, t) = e(t)$가 움직입니다. 같은 까닭으로 (4)의 가정도 깨집니다. $t = \tfrac{1}{2}$이면 $\tfrac{1}{2} - 0$이 정수가 아니므로 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $F(1, \tfrac{1}{2}) = e(\tfrac{1}{2}) \ne e(0) = F(0, \tfrac{1}{2})$이고, 차 $\tilde F(1, t) - \tilde F(0, t) = t$는 상수가 아닙니다.
:::

## 확인 질문

:::check[$X$가 한 점 $\{x\}$이면 (1)의 들어올림 $\tilde F$는 어떤 함수인가?]
$Y$의 모든 값이 $y_0$인 상수함수입니다. $X = \{x\}$이면 $F$는 모든 값이 $x$인 함수입니다. 모든 값이 $y_0$인 함수 $c : [0, 1] \times [0, 1] \to Y$는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이고 $p \circ c = F$, $c(0, 0) = y_0$이므로, (1)의 하나뿐임에 의해 $\tilde F = c$입니다. 섬유 $p^{-1}(\{x\})$에 점이 여럿 있어도 들어올림은 한 점 $y_0$에 머뭅니다.
:::

:::check[(1)의 $\tilde F$를 대각선 위로 제한하면, 곧 $t$를 $\tilde F(t, t)$로 보내는 함수는 무엇의 들어올림인가?]
$y_0$에서 시작하는, $t$를 $F(t, t)$로 보내는 연속 경로의 들어올림입니다. $t$를 $(t, t)$로 보내는 함수 $[0, 1] \to [0, 1] \times [0, 1]$는 [[maps-into-a-product|곱공간으로 가는 함수]]의 (4)의 (i)에 의해 연속이므로, 그것과 $F$, $\tilde F$의 합성은 연속이고 $p$와 합성하면 대각선의 연속 경로가 됩니다. 시작점은 $\tilde F(0, 0) = y_0$이므로 [[path-lifting|경로 들어올림]]의 (1)의 하나뿐임에 의해 결론이 나옵니다.
:::

---
title: 기본군의 예
title_en: Examples of Fundamental Groups
aliases: [유리수의 기본군, 이산공간의 기본군, 밀착공간의 기본군, 한 점을 뺀 실수의 기본군, examples of fundamental groups, fundamental group of the rationals]
kind: proposition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 완전 비연결 공간과 밀착위상을 준 공간의 모든 점에서 기본군의 원소는 하나뿐이다. 유리수 전체와 한 점을 뺀 실수도 모든 점에서 기본군의 원소가 하나뿐이지만 경로연결이 아니어서 단일연결이 아니다. 그래서 기본군만으로는 경로 성분이 몇 개인지 알 수 없다.
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, rational-and-irrational-numbers, sqrt2-is-irrational, interval, topological-space, continuous-map, homeomorphism, topology-examples, subspace-topology, standard-topology-on-reals, product-topology, connected-space, totally-disconnected-space, path-connected-space, path-component, continuous-path, homotopy-of-maps, straight-line-homotopy, path-homotopy, homotopy-is-an-equivalence-relation, path-homotopy-examples, fundamental-group, simply-connected-space, fundamental-group-of-convex-sets]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.4 (146); Introduction to homotopy theory 절의 The fundamental group 소절, simply-connected 의 정의 뒤 문단 (content/homotopy.tex:234), Covering spaces and fundamental groups of spheres 소절의 n = 1 증명 뒤 문단 (386)"
    checked: original
    note: "출처 연습문제 4.4 는 x ∈ ℚ 에서 π₁(ℚ, x) 를 구하고 ℚ 가 단일연결인지 묻는다. (1)과 그 '특히' 문장이 그 답이다. 출처는 경로연결이 아닌 공간에서는 경로 성분마다 한 점을 골라 그 기본군들을 동형을 빼고 모은 것이 위상적 불변량이라고 적고(homotopy.tex:234), n ≥ 2 에서 ℝⁿ 과 Sⁿ 을 기본군으로는 구별할 수 없다고 적는다(386). 반례 '모든 점에서 기본군의 원소가 하나뿐이어도 위상동형이 아닌 두 공간'은 그 뒤의 말과 같은 발상(기본군이 모두 자명해도 위상동형이 아니다)이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1.10 Change of base point and unbased homotopies 의 첫 문단 (cc.tex:461–464, p. 4)"
    checked: original
    note: "출처는 밑점을 다른 경로 성분으로 바꾸면 두 기본군 사이에 아무 관계도 없다고 적는다. (3)과 반례 '모든 점에서 기본군의 원소가 하나뿐이어도 위상동형이 아닌 두 공간'은 경로 성분이 둘인 공간에서 두 성분의 기본군이 같은 경우를 본다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간, 연속, 이산위상과 밀착위상은 [[topological-space]], [[continuous-map|위상공간 사이의 연속함수]], [[topology-examples]]의 것이고, 완전 비연결은 [[totally-disconnected-space]]의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이다. 연속 경로와 상수 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 단일연결 공간은 [[simply-connected-space]]의 것이다. $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 아래에서 $X$는 위상공간이고, $x_0 \in X$일 때 $c$는 $x_0$의 상수 연속 경로이다.

1. (완전 비연결 공간) $X$가 완전 비연결이라 하자.
   - (i) 모든 $x_0 \in X$에서 $x_0$에서의 닫힌 연속 경로는 $c$ 하나뿐이고, $[c] = \{c\}$이며, $\pi_1(X, x_0) = \{[c]\}$이다.
   - (ii) $X$가 단일연결 공간인 것은 정확히 $X$에 서로 다른 두 점이 없을 때이다.

   특히 이산위상을 준 공간과, 정수 전체 $\mathbb{Z}$, 유리수 전체 $\mathbb{Q}$, 무리수 전체 $\mathbb{R} - \mathbb{Q}$는 모든 점에서 기본군의 원소가 하나뿐이다. 이산위상을 준 공간 가운데 서로 다른 두 점을 가진 것과 $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$는 단일연결 공간이 아니다.
2. (밀착위상) $X$에 밀착위상을 주면, 모든 $x_0 \in X$에서 $x_0$에서의 닫힌 연속 경로 $\gamma$마다
   $$
   F(s, t) =
   \begin{cases}
   \gamma(s), & t = 0, \\
   x_0, & 0 < t \le 1
   \end{cases}
   $$
   로 정한 함수 $F : [0, 1] \times [0, 1] \to X$는 $\gamma$에서 $c$로의 경로 호모토피이다. 따라서 $\pi_1(X, x_0) = \{[c]\}$이고, $X$는 단일연결 공간이다.
3. (한 점을 뺀 실수) $p$가 실수이고 $S = \mathbb{R} - \{p\}$이면, 모든 $x_0 \in S$에서 $\pi_1(S, x_0)$의 원소는 하나뿐이다. 그러나 $S$는 경로연결 공간이 아니므로 단일연결 공간이 아니다.
:::

:::english
Topological spaces, continuity, and the discrete and indiscrete topologies are as in the corresponding entries, and "totally disconnected" as in the entry on totally disconnected spaces. Path-connected spaces and path components are as in the corresponding entries. Paths and constant paths are as in the entry on paths in a topological space; path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies; loops and the fundamental group $\pi_1(X, x_0)$ as in the entry on the fundamental group. Simply connected spaces are as in the corresponding entry. $\mathbb{R}$ carries its usual topology and its subsets the subspace topology. Below, $X$ is a topological space and, for $x_0 \in X$, $c$ is the constant path at $x_0$.

1. (Totally disconnected spaces) Let $X$ be totally disconnected.
   - (i) For every $x_0 \in X$, the only loop based at $x_0$ is $c$, $[c] = \{c\}$, and $\pi_1(X, x_0) = \{[c]\}$.
   - (ii) $X$ is simply connected exactly when $X$ has no two distinct points.

   In particular, spaces with the discrete topology, the integers $\mathbb{Z}$, the rationals $\mathbb{Q}$ and the irrationals $\mathbb{R} - \mathbb{Q}$ have fundamental groups with exactly one element at every point. Discrete spaces with two distinct points, $\mathbb{Z}$, $\mathbb{Q}$ and $\mathbb{R} - \mathbb{Q}$ are not simply connected.
2. (Indiscrete topology) If $X$ carries the indiscrete topology, then for every $x_0 \in X$ and every loop $\gamma$ based at $x_0$, the function $F : [0, 1] \times [0, 1] \to X$ given by
   $$
   F(s, t) =
   \begin{cases}
   \gamma(s), & t = 0, \\
   x_0, & 0 < t \le 1
   \end{cases}
   $$
   is a path homotopy from $\gamma$ to $c$. Hence $\pi_1(X, x_0) = \{[c]\}$, and $X$ is simply connected.
3. (The real line minus a point) If $p$ is a real number and $S = \mathbb{R} - \{p\}$, then $\pi_1(S, x_0)$ has exactly one element for every $x_0 \in S$. But $S$ is not path-connected, hence not simply connected.
:::

## 직관

기본군은 한 점에서의 닫힌 연속 경로를 줄일 수 있는지를 봅니다. 연속 경로가 아예 움직이지 못하는 공간, 곧 완전 비연결 공간에서는 닫힌 연속 경로가 상수 연속 경로 하나뿐이어서 줄일 것이 없고, 기본군의 원소는 하나뿐입니다. 반대로 밀착위상처럼 열린집합이 거의 없는 공간에서는 어떤 함수도 연속이어서 닫힌 연속 경로를 한순간에 밑점으로 모아 버려도 경로 호모토피가 됩니다. 두 극단 모두 기본군의 원소가 하나뿐입니다.

기본군은 밑점이 속한 경로 성분 안의 일만 봅니다. $\mathbb{R}$에서 한 점을 빼면 두 반직선으로 나뉘지만, 닫힌 연속 경로는 자기 밑점이 있는 반직선을 떠나지 못하고, 그 반직선 안에서는 선분을 따라 줄어듭니다. 그래서 $\mathbb{R} - \{p\}$의 기본군은 모든 점에서 $\mathbb{R}$의 기본군과 같지만, 두 공간은 경로 성분의 개수부터 다릅니다. 단일연결의 정의가 경로연결을 따로 요구하는 까닭이 여기에 있습니다.

## 증명

:::proof
아래에서 "경로 호모토피 (2)"처럼 쓴 것은 [[path-homotopy]]의 번호이고, "기본군 (4)"는 [[fundamental-group]]의, "성분 (11)"은 [[path-component|경로 성분]]의, "경로연결 (4)"는 [[path-connected-space|경로연결 공간]]의, "완전 비연결 (5)"는 [[totally-disconnected-space|완전 비연결 공간]]의 번호이다. $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다.

**(1).** (i) [[path-homotopy-examples|경로 호모토피의 예]]의 (3)에 의해 $X$의 연속 경로는 모두 상수 연속 경로이다. 따라서 $x_0$에서의 닫힌 연속 경로 $\gamma$는 상수 연속 경로이고 $\gamma(0) = x_0$이므로 $\gamma = c$이다. 같은 항목의 (3)에 의해 $[c] = \{c\}$이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (4)에 의해 $c$는 $c$와 경로 호모토픽이므로, 기본군 (4)에 의해 $\pi_1(X, x_0) = \{[c]\}$이다.

(ii) $X$에 서로 다른 두 점이 없으면 경로연결 (4)의 (i)에 의해 $X$는 경로연결 공간이고, (i)에 의해 모든 점에서 기본군의 원소가 하나뿐이므로 단일연결 공간이다. 거꾸로 $X$가 단일연결 공간이면 경로연결 공간이므로 경로연결 (3)에 의해 연결공간이고, 완전 비연결 공간의 (6)에 의해 $X$에는 서로 다른 두 점이 없다.

"특히" 문장: 완전 비연결 공간의 (3)과 (5)에 의해 이산위상을 준 공간과 $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$는 완전 비연결이므로 (i)이 적용된다. $0$과 $1$은 서로 다른 정수이자 유리수이고, [[sqrt2-is-irrational|√2 의 무리성]]에 의해 $\sqrt{2}$는 무리수이고, $\sqrt{2} + 1 = a/b$인 정수 $a$, $b$($b \ne 0$)가 있으면 $\sqrt{2} = (a - b)/b$가 유리수가 되므로 $\sqrt{2} + 1$도 무리수이다([[rational-and-irrational-numbers|유리수와 무리수]]). 따라서 $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$에는 서로 다른 두 점이 있고 (ii)에 의해 단일연결 공간이 아니다.

**(2).** [[continuous-map|위상공간 사이의 연속함수]]의 (4)에 의해 밀착위상을 준 $X$로 가는 함수는 모두 연속이므로 $F$는 연속이다. $s \in [0, 1]$이면 $F(s, 0) = \gamma(s)$이고 $F(s, 1) = x_0 = c(s)$이다. $t \in [0, 1]$이면, $t = 0$일 때 $F(0, 0) = \gamma(0) = x_0$, $F(1, 0) = \gamma(1) = x_0$이고, $0 < t$일 때 $F(0, t) = F(1, t) = x_0$이다. 따라서 $F$는 $\gamma$에서 $c$로의 경로 호모토피이고, $\gamma$는 아무 닫힌 연속 경로였으므로 기본군 (4)에 의해 $\pi_1(X, x_0) = \{[c]\}$이다. 경로연결 (4)의 (ii)에 의해 $X$는 경로연결 공간이므로 단일연결 공간이다.

**(3).** $x_0 \in S$이고 $p < x_0$이라 하자. $A = \{x \in \mathbb{R} : p < x\}$로 두면 성분 (11)의 (iii)에 의해 $A$는 $S$에서 $x_0$을 포함하는 경로 성분이다. $\gamma$가 $x_0$에서의 닫힌 연속 경로이면 성분 (4)에 의해 $\gamma$의 상은 $A$의 부분집합이고, [[continuous-path]]의 (5)에 의해 $\gamma$는 $x_0$에서 $x_0$으로 가는 $A$의 연속 경로이다. $u$, $w \in A$이고 $u < y < w$이면 $p < u < y$이므로 $y \in A$이다. 곧 $A$는 [[straight-line-homotopy|직선 호모토피]]의 (2)의 조건을 만족하므로, 경로 호모토피 (2)의 (ii)에 의해 $\gamma$는 $A$에서 $c$와 경로 호모토픽이고, 경로 호모토피 (4)를 $S$와 그 부분집합 $A$에 쓰면 $S$에서도 경로 호모토픽이다. 기본군 (4)에 의해 $\pi_1(S, x_0) = \{[c]\}$이다. $x_0 < p$이면 $A$ 대신 $\{x \in \mathbb{R} : x < p\}$로 같은 논법을 쓴다.

성분 (11)의 (iii)에 의해 $S$의 경로 성분은 서로 다른 두 집합 $\{x : x < p\}$와 $\{x : p < x\}$이므로, 성분 (7)에 의해 $S$는 경로연결 공간이 아니고 단일연결 공간이 아니다.
:::

## 예시와 반례

:::example[두 점 밀착공간의 닫힌 연속 경로]
$X = \{a, b\}$이고 $a \ne b$이며 $X$에 밀착위상을 주자. $\gamma(s) = a$ ($s = 0$ 또는 $s = 1$), $\gamma(s) = b$ ($0 < s < 1$)로 정한 함수 $\gamma : [0, 1] \to X$는 [[continuous-map|위상공간 사이의 연속함수]]의 (4)에 의해 연속이므로 $a$에서의 닫힌 연속 경로이다. $\gamma$는 시각 $0$ 직후에 $b$로 뛰었다가 시각 $1$에 $a$로 돌아오는데, 밀착위상에서는 이런 뜀도 연속이다. (2)의 $F$는 시각 $t = 0$에 $\gamma$였다가 $0 < t$인 모든 시각에 $a$의 상수 연속 경로가 되는 경로 호모토피이고, 따라서 $[\gamma] = [c]$이다. [[path-homotopy|경로 호모토피와 경로류]]의 예시 '밀착위상을 준 공간의 경로류'가 보이는 대로, 이 공간에서는 끝점이 같은 연속 경로가 모두 한 경로류에 든다.
:::

:::counterexample[모든 점에서 기본군의 원소가 하나뿐이어도 위상동형이 아닌 두 공간]
$\mathbb{R}$과 $\mathbb{R} - \{0\}$은 둘 다 모든 점에서 기본군의 원소가 하나뿐이다. [[simply-connected-space]]의 (4)의 (iii)과 (3)에 의해 앞의 것은 단일연결이고 뒤의 것은 단일연결이 아니다. [[simply-connected-space]]의 (3)에 의해 단일연결은 위상동형으로 보존되므로 두 공간은 위상동형이 아니다. 그래서 "두 공간의 모든 점에서 기본군이 동형이면 두 공간은 위상동형"은 거짓이다. 두 공간을 가른 것은 기본군이 아니라 경로연결 여부이다.
:::

## 확인 질문

:::check[(2)의 함수 $F$를 보통 위상을 준 $\mathbb{R}$에서 $0$에서의 닫힌 연속 경로 $\gamma(s) = s(1 - s)$에 쓰면 경로 호모토피인가?]
아니다. $F$는 연속이 아니다. $V = \{y \in \mathbb{R} : \tfrac{1}{8} < y\}$는 열린집합이고 $0 \notin V$이므로 $F^{-1}(V) = \{(s, 0) : \gamma(s) > \tfrac{1}{8}\}$이다. $\gamma(\tfrac{1}{2}) = \tfrac{1}{4}$이므로 이 집합은 $(\tfrac{1}{2}, 0)$을 원소로 갖는다. 이 집합이 열려 있다면 [[product-topology|두 공간의 곱위상]]의 (3)에 의해 $(\tfrac{1}{2}, 0) \in U \times W \subseteq F^{-1}(V)$인 $[0, 1]$의 열린집합 $U$, $W$가 있다. $W$는 $0$을 품는 $[0, 1]$의 열린집합이므로 어떤 양수 $\varepsilon \le 1$에 대해 $[0, \varepsilon)$을 품고, 따라서 $(\tfrac{1}{2}, \tfrac{\varepsilon}{2}) \in U \times W$이다. 그러나 $F(\tfrac{1}{2}, \tfrac{\varepsilon}{2}) = 0 \notin V$이므로 모순이다. 따라서 $F^{-1}(V)$는 열린집합이 아니다. 이 $\gamma$가 $0$의 상수 연속 경로와 경로 호모토픽이라는 것은 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (1)이 직선 호모토피로 보인다.
:::

:::check[$X = \{a\}$가 한 점 공간이면 (1)과 (2) 가운데 어느 것이 적용되는가?]
둘 다 적용된다. [[totally-disconnected-space|완전 비연결 공간]]의 (2)에 의해 한 점 공간은 완전 비연결이고, 한 점 공간의 위상은 $\{\emptyset, \{a\}\}$뿐이어서 이산위상이면서 밀착위상이다. 두 쪽 모두 $\pi_1(X, a) = \{[c]\}$이고 $X$는 단일연결이라고 답한다.
:::

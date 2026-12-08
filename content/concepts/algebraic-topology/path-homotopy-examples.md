---
title: 경로 호모토피의 예
title_en: Examples of Path Homotopy
aliases: [경로류의 예, 호모토픽인 연속 경로, examples of path homotopy, examples of path classes]
kind: proposition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 복소평면과 실수의 구간에서는 끝점이 같은 연속 경로가 모두 한 경로류에 들고, 완전 비연결 공간에서는 연속 경로가 모두 상수여서 경로류마다 원소가 하나뿐이다. 끝점을 붙잡지 않는 호모토피로는 모든 연속 경로가 상수 연속 경로와 호모토픽이고, 경로연결 공간에서는 어느 두 연속 경로도 호모토픽이라는 것을 본다.
requires: [set, subset, function, function-composition, real-number-arithmetic, order-properties-of-reals, interval, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, product-topology, maps-into-a-product, connected-space, totally-disconnected-space, path-connected-space, complex-field, complex-plane-as-metric-space, path-in-the-complex-plane, continuous-path, homotopy-of-maps, straight-line-homotopy, path-homotopy, homotopy-is-an-equivalence-relation, reparametrization-of-paths, groupoid-laws-for-paths]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Example euclidean-path-homotopy (content/homotopy.tex:51–62)와 그 뒤의 반원의 예 (63–72); exercises.tex 의 Set #4, 연습문제 4.4 (146)"
    checked: original
    note: "(1)은 출처 Example euclidean-path-homotopy 의 둘째 문단(homotopy.tex:59–61: ℝⁿ 에서 x 에서 y 로 가는 두 경로는 경로 호모토픽이고 경로 호모토피의 동치류는 하나뿐이다)을 ℂ 와 ℝ 의 부분집합으로 옮긴 것이다. 같은 예의 첫 문단(53–57)은 ℝⁿ 으로 가는 두 연속함수가 직선 호모토피로 호모토픽이라고 적는다. 예 '복소평면에서 i 를 지나는 연속 경로와 −i 를 지나는 연속 경로' 는 출처의 반원의 예(63–72)와 같은 발상이다. 출처는 (0, 1) 에서 (0, −1) 로 가는 두 반원 γ(t) = (cos πt, sin πt), γ'(t) = (cos πt, −sin πt) 를 들어, 둘이 ℝ² 에서는 경로 호모토픽이고, ℝ² 에서 원점을 뺀 공간에서는 경로 호모토픽이 아니라고 적으며(이것은 뒤의 연습문제의 결과라고 한다), 직선 호모토피가 F(1/2, 1/2) = (0, 0) 이어서 그 공간에서 쓸 수 없다고 적는다. 출처는 두 경로를 (0, 1) 에서 (0, −1) 로 가는 경로라 적지만, 적힌 식의 값은 t = 0 에서 (1, 0), t = 1 에서 (−1, 0) 이다. 이 항목의 예는 삼각함수 대신 두 꺾은선을 쓴다. 예시 '유리수의 경로류'는 출처 연습문제 4.4(exercises.tex:146: x ∈ ℚ 에서 π₁(ℚ, x) 를 구하고 ℚ 가 단일연결인지 묻는다)와 같은 대상이다."
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 C-contractible, source/exercises-chap4.ptx:612–627; Cauchy's Theorem 절의 G-homotopic 의 정의, source/sec_cauchythm.ptx:10–32"
    checked: original
    note: "출처의 연습문제 C-contractible 은 ℂ 안의 모든 닫힌 경로가 ℂ-contractible 이고 어느 두 닫힌 경로도 ℂ-homotopic 임을 보이라고 한다. 출처의 관계(sec_cauchythm.ptx:10–32)는 닫힌 경로 사이의 것으로, 시각마다의 경로가 닫혀 있기만 하면 되고 끝점을 붙잡지 않는다. (2)의 (ii)는 끝점도 닫힘도 요구하지 않는 호모토피에서 같은 꼴의 결론을 경로연결 공간에 대해 진술한 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로는 [[continuous-path]]의 것이고, 호모토피, 호모토픽은 [[homotopy-of-maps]]의 것이며, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이다. 경로연결은 [[path-connected-space|경로연결 공간]]의 것이고, 완전 비연결은 [[totally-disconnected-space]]의 것이다. 닫힌구간 $[0, 1]$([[interval]])에는 보통 위상의 $\mathbb{R}$의 부분공간 위상을, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 연속 경로는 $[0, 1]$에서의 연속함수이므로, 두 연속 경로가 호모토픽이라는 것은 $[0, 1]$에서 $X$로의 두 연속함수로서 호모토픽이라는 것이다. 아래에서 $X$는 위상공간이다.

1. (선분을 품는 집합) $S = \mathbb{C}$이거나, $S \subseteq \mathbb{R}$이고 $S$가 [[straight-line-homotopy|직선 호모토피]]의 (2)의 조건($u$, $w \in S$이고 $u < y < w$이면 $y \in S$)을 만족한다고 하자. $\gamma$가 $x$에서 $y$로 가는 $S$의 연속 경로이면 $S$에서의 경로류 $[\gamma]$는 $x$에서 $y$로 가는 $S$의 연속 경로 전체의 집합이다. 특히 $S = \mathbb{C}$이면 $\mathbb{C}$의 점 $x$, $y$마다 [[path-in-the-complex-plane|선분 경로]] $\sigma_{x,y}$는 $x$에서 $y$로 가는 $\mathbb{C}$의 연속 경로이고, $x$에서 $y$로 가는 $\mathbb{C}$의 연속 경로 전체의 집합은 $[\sigma_{x,y}]$이다.
2. (끝점을 붙잡지 않는 호모토피) $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로라 하자.
   - (i) $F(s, t) = \gamma\bigl((1 - t)s\bigr)$로 정한 함수 $F : [0, 1] \times [0, 1] \to X$는 $\gamma$에서 $x$의 상수 연속 경로로의 호모토피이고, $G(s, t) = \gamma\bigl((1 - t)s + t\bigr)$로 정한 함수는 $\gamma$에서 $y$의 상수 연속 경로로의 호모토피이다.
   - (ii) $x'$이 $X$의 점이고 $x$에서 $x'$으로 가는 $X$의 연속 경로 $\rho$가 있으면, $x$의 상수 연속 경로는 $x'$의 상수 연속 경로와 호모토픽이다($(s, t)$에서의 값이 $\rho(t)$인 함수가 호모토피이다). 따라서 $X$가 경로연결이면 $X$의 어느 두 연속 경로도 호모토픽이다.
   - (iii) $x \ne y$이고 $x$에서 $y$로 가는 연속 경로가 있으면, $x$의 상수 연속 경로는 $y$의 상수 연속 경로와 호모토픽이지만 경로 호모토픽은 아니다.
3. (완전 비연결 공간) $X$가 완전 비연결이면 $X$의 연속 경로는 모두 상수 연속 경로이고, 연속 경로 $\gamma$의 경로류는 $[\gamma] = \{\gamma\}$이다. 특히 이산위상을 준 공간과 한 점 공간이 그렇다.
:::

:::english
Paths (continuous paths) and constant paths are as in the entry on paths in a topological space, homotopies and "homotopic" as in the entry on homotopies of continuous maps, and path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies. Path-connectedness is as in the entry on path-connected spaces and total disconnectedness as in the entry on totally disconnected spaces. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$, and $[0, 1] \times [0, 1]$ carries the product topology. A path is a continuous function on $[0, 1]$, so two paths being homotopic means that they are homotopic as continuous functions from $[0, 1]$ to $X$. Below, $X$ is a topological space.

1. (Sets containing segments) Let $S = \mathbb{C}$, or let $S \subseteq \mathbb{R}$ satisfy the condition of (2) in the entry on straight-line homotopies ($u$, $w \in S$ and $u < y < w$ imply $y \in S$). If $\gamma$ is a path in $S$ from $x$ to $y$, then the path class $[\gamma]$ in $S$ is the set of all paths in $S$ from $x$ to $y$. In particular, if $S = \mathbb{C}$, then for points $x$, $y$ of $\mathbb{C}$ the segment path $\sigma_{x,y}$ is a path in $\mathbb{C}$ from $x$ to $y$, and the set of all paths in $\mathbb{C}$ from $x$ to $y$ is $[\sigma_{x,y}]$.
2. (Homotopies that do not hold the ends) Let $\gamma$ be a path in $X$ from $x$ to $y$.
   - (i) The function $F : [0, 1] \times [0, 1] \to X$ given by $F(s, t) = \gamma\bigl((1 - t)s\bigr)$ is a homotopy from $\gamma$ to the constant path at $x$, and the function given by $G(s, t) = \gamma\bigl((1 - t)s + t\bigr)$ is a homotopy from $\gamma$ to the constant path at $y$.
   - (ii) If $x'$ is a point of $X$ and there is a path $\rho$ in $X$ from $x$ to $x'$, then the constant path at $x$ is homotopic to the constant path at $x'$ (the function with value $\rho(t)$ at $(s, t)$ is a homotopy). Hence if $X$ is path-connected, any two paths in $X$ are homotopic.
   - (iii) If $x \ne y$ and there is a path from $x$ to $y$, then the constant path at $x$ is homotopic to the constant path at $y$ but not path homotopic to it.
3. (Totally disconnected spaces) If $X$ is totally disconnected, every path in $X$ is a constant path, and the path class of a path $\gamma$ is $[\gamma] = \{\gamma\}$. In particular this holds for a space with the discrete topology and for a one-point space.
:::

## 직관

(1)과 (3)은 경로류가 가장 거친 경우와 가장 섬세한 경우입니다. 선분을 품는 집합에서는 연속 경로를 곧게 당기면 끝점이 같은 다른 연속 경로로 옮길 수 있으므로, 경로류는 끝점만 기억합니다. 완전 비연결 공간에서는 연속 경로가 한 점에서 움직일 수 없으므로 상수 연속 경로뿐이고, 경로류는 원소 하나짜리 집합입니다.

(2)는 경로 호모토피가 끝을 붙잡아야 하는 까닭입니다. 끝을 붙잡지 않으면 연속 경로를 시작점 쪽으로 감아 들여 한 점으로 오므릴 수 있고((i)), 한 점은 다른 점으로 미끄러뜨릴 수 있습니다((ii)). 그러면 경로연결 공간의 연속 경로가 모두 서로 호모토픽이 되어 아무것도 구별하지 못합니다. 경로 호모토피는 끝점을 지키므로, 끝점이 다른 두 연속 경로는 처음부터 경로 호모토픽이 아니고((iii)), 끝점이 같은 연속 경로 사이에서만 의미 있는 비교가 남습니다.

## 증명

:::proof
아래에서 "경로 호모토피 (2)"처럼 쓴 것은 [[path-homotopy]]의 번호이고, "호모토피 (3)"은 [[homotopy-of-maps]]의, "동치 (5)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 번호이다.

**(1).** $\delta \in [\gamma]$이면 경로 호모토피 (6)에 의해 $\delta$는 $x$에서 $y$로 가는 $S$의 연속 경로이다. 거꾸로 $\delta$가 $x$에서 $y$로 가는 $S$의 연속 경로이면 경로 호모토피 (2)의 (i)에 의해 $\delta$는 $S$에서 $\gamma$와 경로 호모토픽이므로 $\delta \in [\gamma]$이다. $S = \mathbb{C}$이면 [[path-in-the-complex-plane]]의 (2)에 의해 $\sigma_{x,y}(t) = x + t(y - x)$이다. 이것이 연속 경로임은 다음과 같이 본다. 한 점 집합 $P = \{0\}$에 위상 $\{\emptyset, P\}$를 주고, $f, g : P \to \mathbb{C}$를 값이 각각 $x$, $y$인 함수라 하면 [[continuous-map]]의 (2)에 의해 둘은 연속이다. [[straight-line-homotopy|직선 호모토피]]의 (1)에 의해 $(0, t)$에서의 값이 $(1 - t)x + ty$인 함수는 $f$에서 $g$로의 호모토피이고, 호모토피 (1)의 (ii)에 의해 $t$를 $(1 - t)x + ty$로 보내는 함수는 $x$에서 $y$로 가는 $\mathbb{C}$의 연속 경로이다. [[complex-field]]의 계산 법칙에 의해 $(1 - t)x + ty = x + t(y - x)$이므로 이 함수는 $\sigma_{x,y}$이다. 따라서 방금 본 것을 $\gamma = \sigma_{x,y}$로 쓰면 된다.

**(2).** (i) $i : [0, 1] \to [0, 1]$을 항등함수, $c_0$, $c_1$을 $[0, 1]$에서 $0$과 $1$의 상수 연속 경로라 하면 [[continuous-map]]의 (1)과 [[continuous-path]]의 (1)에 의해 셋은 연속이다. [[straight-line-homotopy|직선 호모토피]]의 (2)를 $X$ 자리와 $S$ 자리에 $[0, 1]$을 두고 쓰면, $(1 - t)s$를 값으로 갖는 함수는 $i$에서 $c_0$으로의 호모토피이고, $(1 - t)s + t$를 값으로 갖는 함수는 $i$에서 $c_1$으로의 호모토피이다. 호모토피 (3)을 $h = \gamma$로 쓰면 $F$는 $\gamma \circ i = \gamma$에서 $\gamma \circ c_0$으로의 호모토피이고, $\gamma \circ c_0$은 모든 점에서 값이 $\gamma(0) = x$이므로 $x$의 상수 연속 경로이다. $G$도 같은 방식이다.

(ii) $[0, 1] \times [0, 1]$의 둘째 사영 $\pi_2$는 [[maps-into-a-product]]의 (1)의 (i)에 의해 연속이므로, $K = \rho \circ \pi_2$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. $K(s, 0) = \rho(0) = x$이고 $K(s, 1) = \rho(1) = x'$이므로 $K$는 $x$의 상수 연속 경로에서 $x'$의 상수 연속 경로로의 호모토피이다. $X$가 경로연결이고 $\gamma$, $\delta$가 $X$의 연속 경로라 하자. (i)에 의해 $\gamma$는 $\gamma(0)$의 상수 연속 경로와 호모토픽이고, $\delta$는 $\delta(0)$의 상수 연속 경로와 호모토픽이다. $X$가 경로연결이므로 $\gamma(0)$에서 $\delta(0)$으로 가는 연속 경로가 있고, 방금 본 것에 의해 두 상수 연속 경로는 호모토픽이다. 동치 (3)에 의해 호모토픽은 $[0, 1]$에서 $X$로의 연속함수 위의 동치관계이므로 대칭성과 추이성을 쓰면 $\gamma$는 $\delta$와 호모토픽이다.

(iii) 호모토픽인 것은 (ii)이다. 경로 호모토픽의 정의는 두 연속 경로의 시작점이 같을 것을 요구하는데, 두 상수 연속 경로의 시작점은 $x \ne y$이다.

**(3).** $\gamma$가 $X$의 연속 경로이면 [[continuous-path]]의 (6)에 의해 그 상은 $X$의 연결 부분집합이다. $s \in [0, 1]$이면 $\gamma(s)$와 $\gamma(0)$은 이 상의 원소이므로 [[totally-disconnected-space|완전 비연결 공간]]의 (1)의 (b)에 의해 $\gamma(s) = \gamma(0)$이다. 따라서 $\gamma$는 $\gamma(0)$의 상수 연속 경로이다. $\delta \in [\gamma]$이면 $\delta$는 $\gamma$와 경로 호모토픽이므로 경로 호모토피의 정의의 (i)에 의해 $\gamma$와 호모토픽이고, $X$가 완전 비연결이므로 호모토피 (8)에 의해 $\delta = \gamma$이다. 동치 (5)의 (i)에 의해 $\gamma \in [\gamma]$이므로 $[\gamma] = \{\gamma\}$이다. 이산위상을 준 공간은 [[totally-disconnected-space|완전 비연결 공간]]의 (3)에 의해, 한 점 공간은 같은 항목의 (2)에 의해 완전 비연결이다.
:::

## 예시와 반례

:::example[복소평면에서 i 를 지나는 연속 경로와 −i 를 지나는 연속 경로]
[[path-in-the-complex-plane|선분 경로]]로 $\gamma = \sigma_{1,i} \ast \sigma_{i,-1}$과 $\delta = \sigma_{1,-i} \ast \sigma_{-i,-1}$을 만들자. (1)의 증명에서처럼 네 선분 경로는 $\mathbb{C}$의 연속 경로이고 $\sigma_{1,i}(1) = i = \sigma_{i,-1}(0)$, $\sigma_{1,-i}(1) = -i = \sigma_{-i,-1}(0)$이므로 [[continuous-path]]의 (3)에 의해 $\gamma$와 $\delta$는 $1$에서 $-1$로 가는 $\mathbb{C}$의 연속 경로이다. (1)에 의해 둘은 $\mathbb{C}$에서 경로 호모토픽이고, 직선 경로 호모토피 $F(s, t) = (1 - t)\gamma(s) + t\,\delta(s)$가 그것을 준다.

두 연속 경로의 값은 $0$이 아니다. $0 \le t \le 1$이면 $\sigma_{1,i}(t) = (1 - t) + ti$의 실수부와 허수부가 함께 $0$이 되려면 $t = 1$이고 $t = 0$이어야 하므로 $\sigma_{1,i}(t) \ne 0$이고, $\sigma_{i,-1}(t) = -t + (1 - t)i$, $\sigma_{1,-i}(t) = (1 - t) - ti$, $\sigma_{-i,-1}(t) = -t - (1 - t)i$도 같은 방식으로 $0$이 아니다. 그러나 $\gamma(\tfrac{1}{2}) = \sigma_{1,i}(1) = i$이고 $\delta(\tfrac{1}{2}) = -i$이므로
$$
F(\tfrac{1}{2}, \tfrac{1}{2}) = \tfrac{1}{2}i + \tfrac{1}{2}(-i) = 0
$$
이다. 곧 이 $F$의 값은 모두 $\mathbb{C} - \{0\}$에 속하지는 않으므로, [[path-homotopy]]의 (4)의 뜻으로 $F$는 $\mathbb{C} - \{0\}$에서의 경로 호모토피가 아니다.
:::

:::example[유리수의 경로류]
$\mathbb{Q}$에 보통 위상의 부분공간 위상을 주면 [[totally-disconnected-space|완전 비연결 공간]]의 (5)에 의해 완전 비연결이다. (3)에 의해 $\mathbb{Q}$의 연속 경로는 모두 상수 연속 경로이고, 경로류마다 원소가 하나이다. 그래서 $\mathbb{Q}$의 두 점 $0$과 $1$ 사이에는 연속 경로가 없다. $\mathbb{Q}$는 이산위상이 아니므로([[totally-disconnected-space|완전 비연결 공간]]의 (5)) 이산공간이 아닌 공간에서도 이런 일이 생긴다.
:::

:::counterexample[호모토픽이지만 경로 호모토픽이 아닌 두 연속 경로]
$X = \mathbb{R}$에서 $\gamma(s) = s$는 $0$에서 $1$로 가는 연속 경로이고, (2)의 (i)에 의해 $F(s, t) = (1 - t)s$는 $\gamma$에서 $0$의 상수 연속 경로로의 호모토피이다. 그러나 $\gamma$의 끝점은 $1$이고 $0$의 상수 연속 경로의 끝점은 $0$이므로 둘은 경로 호모토픽이 아니다. 실제로 $F(1, t) = 1 - t$여서 이 호모토피는 끝점을 움직인다. 두 연속 경로가 호모토픽이라는 것만으로는 경로 호모토픽인지 알 수 없다.
:::

## 확인 질문

:::check[한 점 공간 $X = \{p\}$에는 연속 경로가 몇 개 있고, 경로류는 몇 개인가?]
하나씩이다. $[0, 1]$에서 $\{p\}$로의 함수는 모든 값이 $p$인 함수 하나뿐이고, 그것은 $p$의 상수 연속 경로이다([[continuous-path]]의 (1)). (3)에 의해 그 경로류는 그것 하나만을 원소로 갖는다.
:::

:::check[$\mathbb{C}$에서 $1$에서 $-1$로 가는 연속 경로 $\gamma$와 $-1$에서 $1$로 가는 연속 경로 $\delta$에 대하여 $[\gamma][\delta]$는 무엇인가?]
$1$에서 $1$로 가는 $\mathbb{C}$의 연속 경로 전체의 집합이고, 이것은 $1$의 상수 연속 경로의 경로류이다. [[groupoid-laws-for-paths|경로류의 곱]]의 (2)의 (i)에 의해 $[\gamma][\delta] = [\gamma \ast \delta]$이고 $\gamma \ast \delta$는 $1$에서 $1$로 가므로, (1)에 의해 $[\gamma \ast \delta]$는 $1$에서 $1$로 가는 연속 경로 전체이다. $1$의 상수 연속 경로도 $1$에서 $1$로 가는 연속 경로이므로, (1)을 그것에 쓰면 이 집합은 $1$의 상수 연속 경로의 경로류이기도 하다.
:::

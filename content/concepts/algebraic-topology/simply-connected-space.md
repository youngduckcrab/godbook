---
title: 단일연결 공간
title_en: Simply Connected Space
aliases: [단일연결, 단일 연결 공간, simply connected, simply-connected space]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 경로연결이고 모든 점에서 기본군의 원소가 하나뿐인 위상공간을 단일연결 공간이라 한다. 이것은 어느 두 점 사이에도 연속 경로가 있고 끝점이 같은 두 연속 경로가 늘 경로 호모토픽이라는 것과 같다. 한 점에서만 확인하면 되고 위상동형으로 보존되며, 실수 전체, 복소평면, 열린 공, 실수의 구간, 별 모양 열린집합이 그 예이다.
requires: [set, subset, function, inverse-function, real-number-arithmetic, interval, group, group-isomorphism, topological-space, continuous-map, homeomorphism, subspace-topology, topology-examples, standard-topology-on-reals, complex-field, complex-plane-as-metric-space, star-shaped-open-set, continuous-path, path-connected-space, path-component, continuous-image-of-path-connected, totally-disconnected-space, homotopy-of-maps, straight-line-homotopy, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, path-homotopy-examples, fundamental-group, change-of-base-point, induced-homomorphism, homotopic-maps-and-induced-homomorphisms, fundamental-group-of-convex-sets]
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, Theorem fundamental-group-independent-of-basepoint 의 Corollary 와 그 뒤 문단 (content/homotopy.tex:223–226), simply-connected 의 Definition (227–229), 그 뒤 Example (230–232), Proposition lifting-correspondence-props 의 증명 둘째 문단 (364–368), Theorem fundamental-group-of-spheres 의 n = 1 일 때의 증명 첫 문단 (373); exercises.tex 의 Set #4, 연습문제 4.3, 4.4 (145–146)"
    checked: original
    note: "정의는 출처 Definition(homotopy.tex:227–229)의 '경로연결이고 π₁(X) 가 원소 하나로 이루어진다' 와 같다. 출처는 바로 앞의 Corollary(223–225)에서 경로연결 공간의 π₁(X, x) 가 동형을 빼고는 x 에 따르지 않는다고 적고, 그 뒤 문단(226)에서 π₁(X, x) 를 x 를 밝히지 않고 π₁(X) 로 쓰기로 한 뒤 그 기호로 정의한다. 그래서 이 항목은 모든 점에서의 꼴로 적고 (1)에서 한 점의 꼴과 같음을 보인다. 출처 Example(230–232)은 ℝⁿ 이 단일연결이라는 것을 Example fundemental-group-euclidean 에서 얻는다. 출처 Proposition lifting-correspondence-props 의 증명 둘째 문단(364–368)은 단일연결인 E 에서 끝점이 같은 두 들어올림 γ̃, γ̃′ 에 대해 γ̃ ⋆ γ̃′⁻¹ 이 상수 경로와 경로 호모토픽이라는 것으로 [γ] = [γ′] 을 얻는데, 이것은 (2)의 ⇒ 방향의 증명과 같은 계산이다. 출처의 원의 기본군의 증명 첫 문단(373)은 ℝ 이 단일연결이라는 것을 쓴다. 출처 연습문제 4.3 은 ℝⁿ 의 star-shaped 부분집합이 단일연결임을 보이라고 하고, 연습문제 4.4 는 ℚ 의 한 점에서의 기본군을 구하고 ℚ 가 단일연결인지 묻는다. 반례 '두 점 이산공간은 기본군이 모두 자명하지만 단일연결이 아니다'는 이 연습문제의 물음과 같은 발상(모든 점에서 기본군이 자명하지만 경로연결이 아니다)이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 1.15 와 그 뒤 문단 (cc.tex:578–585, p. 5), Theorem 3.1 의 증명 첫 문단 (cc.tex:968–971, p. 8)"
    checked: original
    note: "출처 Definition 1.15 는 어느 두 점 사이에도 경로 호모토피류가 하나뿐인 공간을 simply connected 라 하고, 뒤 문단(583–585)은 이것이 모든 x₁, x₂ 에서 π(X)(x₁, x₂) = ∗ 라는 것이고, 경로연결이며 모든 점이나 한 점에서 π₁(X, x) = ∗ 라는 것과 같다고 적는다. 이 항목의 (2)가 그 정의이고 (1)이 한 점의 꼴이다. 출처는 그 동치를 증명하지 않는다. 출처 Theorem 3.1 의 증명 첫 문단(968–971)은 ℝ 이 Example 1.9 에서 본 대로 simply connected 라고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Definition 9.3.5 앞 문단 (p.86)"
    checked: original
    note: "출처는 simply connected domain 을 비형식적으로 '두 점 사이의 어느 경로도 다른 경로로 연속적으로 변형할 수 있는 연결 열린집합' 이라 소개하고, 증명은 star-shaped domain 에 대해서만 한다고 적는다. 그 소개는 (2)의 꼴에 가깝다."
  - ref: beck-first-course-complex-analysis
    loc: "Antiderivatives Again 절, simply connected 의 정의와 Example ex_simplyconn (source/sec_antiderivagain.ptx:57–83)"
    checked: original
    note: "출처는 영역 G 가 simply connected 인 것을 G 안의 모든 닫힌 경로 γ 가 G 안에서 0 과 호모토픽(출처의 기호 γ ∼_G 0)일 때로 정의한다(57–66). 출처의 경로(path)는 닫힌구간 위의 연속함수이고(sec_topologyintro.ptx:239–264) 출처의 호모토피는 시각마다의 경로가 닫혀 있기만 하면 되며 끝점을 붙잡지 않는다. 그래서 이 항목의 정의와 다르고, 이 사이트는 두 정의를 잇는 진술을 두지 않는다. 출처 Example ex_simplyconn 은 모든 열린 원판 D[a,r] 이 출처의 뜻으로 simply connected 라고 적고, (4)의 (iii)이 B(a, r) 을 이 항목의 뜻으로 단일연결이라 한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이며, 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이다. 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]]의 것이고, 경로류의 곱 $[\gamma][\delta]$는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이며, 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. 아래에서 $X$, $Y$는 위상공간이다.

**단일연결 공간.** $X$가 **단일연결 공간**(simply connected space)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $X$는 경로연결 공간이다.
- (ii) 모든 $x_0 \in X$에서 $\pi_1(X, x_0)$의 원소는 하나뿐이다.

이것을 "$X$는 **단일연결**이다"라고도 한다. $X = \emptyset$이면 [[path-connected-space|경로연결 공간]]의 정의에 의해 (i)이 성립하고 (ii)는 따질 점이 없으므로, 공집합은 단일연결 공간이다.

다음이 성립한다.

1. (한 점에서 확인하기) $X$가 경로연결 공간이고 $X$의 점 $x_0$에서 $\pi_1(X, x_0)$의 원소가 하나뿐이면 $X$는 단일연결 공간이다.
2. (끝점이 같은 두 연속 경로) $X$가 단일연결 공간인 것은 정확히 $X$의 모든 점 $x$, $y$에 대하여 다음 두 조건이 성립할 때이다.
   - (a) $x$에서 $y$로 가는 $X$의 연속 경로가 있다.
   - (b) $x$에서 $y$로 가는 $X$의 두 연속 경로는 경로 호모토픽이다.

   곧 단일연결 공간에서는 $x$에서 $y$로 가는 연속 경로 전체가 경로류 하나를 이룬다.
3. (위상동형) $f : X \to Y$가 위상동형사상이면, $X$가 단일연결 공간인 것은 정확히 $Y$가 단일연결 공간일 때이다.
4. (예)
   - (i) 공집합과 한 점 공간은 단일연결 공간이다.
   - (ii) $S$가 $\mathbb{C}$나 $\mathbb{R}$의 부분집합이고 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (1)의 조건이나 (2)의 조건을 만족하면 $S$는 단일연결 공간이다.
   - (iii) 특히 $\mathbb{R}$과 $\mathbb{C}$는 단일연결 공간이다. $\mathbb{R}$의 모든 구간, 모든 복소수 $a$와 양의 실수 $r$에 대한 열린 공 $B(a, r)$, [[star-shaped-open-set|별 모양 열린집합]]도 단일연결 공간이다. 여기서 $\mathbb{R}$에는 보통 위상을, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다.
:::

:::english
Topological spaces are as in the corresponding entry; paths, constant paths, the reverse $\gamma^-$ and the concatenation $\gamma \ast \delta$ as in the entry on paths in a topological space; path-connected spaces as in the entry on path-connected spaces. "Path homotopic" and path classes $[\gamma]$ are as in the entry on path homotopies, products $[\gamma][\delta]$ of path classes as in the entry on the groupoid laws, and loops and the fundamental group $\pi_1(X, x_0)$ as in the entry on the fundamental group. Homeomorphisms are as in the corresponding entry. Below, $X$ and $Y$ are topological spaces.

**Simply connected spaces.** $X$ is a **simply connected space** exactly when both of the following hold.

- (i) $X$ is path-connected.
- (ii) $\pi_1(X, x_0)$ has exactly one element for every $x_0 \in X$.

We also say "$X$ is **simply connected**". If $X = \emptyset$, then (i) holds by the definition of path-connected spaces and (ii) has no points to check, so the empty set is simply connected.

The following hold.

1. (Checking at one point) If $X$ is path-connected and $\pi_1(X, x_0)$ has exactly one element for some point $x_0$ of $X$, then $X$ is simply connected.
2. (Two paths with the same endpoints) $X$ is simply connected exactly when, for all points $x$, $y$ of $X$, both of the following hold.
   - (a) There is a path in $X$ from $x$ to $y$.
   - (b) Any two paths in $X$ from $x$ to $y$ are path homotopic.

   That is, in a simply connected space the paths from $x$ to $y$ form a single path class.
3. (Homeomorphisms) If $f : X \to Y$ is a homeomorphism, then $X$ is simply connected exactly when $Y$ is.
4. (Examples)
   - (i) The empty set and one-point spaces are simply connected.
   - (ii) If $S$ is a subset of $\mathbb{C}$ or of $\mathbb{R}$ satisfying the condition of (1) or of (2) in the entry on fundamental groups of convex and star-shaped sets, then $S$ is simply connected.
   - (iii) In particular, $\mathbb{R}$ and $\mathbb{C}$ are simply connected. So are every interval of $\mathbb{R}$, the open ball $B(a, r)$ for every complex number $a$ and every positive real number $r$, and every star-shaped open set. Here $\mathbb{R}$ carries its usual topology, $\mathbb{C}$ the metric topology of the complex plane, and their subsets the subspace topology.
:::

## 직관

기본군은 한 점에서의 닫힌 연속 경로만 보므로, 공간의 다른 경로 성분에서 무슨 일이 일어나는지는 알려 주지 않습니다. 그래서 "구멍이 없는 공간"을 정의할 때는 경로연결을 함께 요구합니다. 경로연결이면 [[change-of-base-point|밑점 바꾸기]]에 의해 모든 점의 기본군이 동형이므로, 한 점에서 기본군의 원소가 하나뿐인지만 보면 됩니다. 이것이 (1)입니다.

닫힌 연속 경로가 모두 상수 연속 경로로 줄어든다는 것은, 끝점이 같은 두 연속 경로가 늘 경로 호모토픽이라는 것과 같은 말입니다. $x$에서 $y$로 가는 두 연속 경로 $\gamma$, $\delta$가 있으면 $\gamma$를 따라간 뒤 $\delta$를 거꾸로 따라오는 것은 $x$에서의 닫힌 연속 경로이고, 이것이 상수 연속 경로로 줄어들면 $\gamma$와 $\delta$가 같은 경로류에 듭니다. 거꾸로 닫힌 연속 경로와 상수 연속 경로는 끝점이 같은 두 연속 경로입니다. 이것이 (2)입니다.

기본군의 원소가 모든 점에서 하나뿐이어도 경로연결이 아니면 단일연결이 아닙니다. 서로 떨어진 두 점으로 된 이산공간이 그런 예입니다(아래 반례).

## 성질의 증명

:::proof
아래에서 "경로 (3)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "군양 (4)"는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "기본군 (4)"는 [[fundamental-group]]의, "선분 (2)"는 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 번호이다.

**(1).** $x \in X$라 하자. $X$가 경로연결 공간이므로 $x$는 $x_0$을 포함하는 경로 성분에 속하고([[path-component]]의 (2)), [[change-of-base-point]]의 (7)에 의해 $\pi_1(X, x)$의 원소는 $\pi_1(X, x_0)$처럼 하나뿐이다. 따라서 정의의 (i), (ii)가 성립한다.

**(2).** $X$가 단일연결 공간이고 $x$, $y \in X$라 하자. (a)는 경로연결의 정의이다. (b): $\gamma$, $\delta$가 $x$에서 $y$로 가는 연속 경로라 하자. 경로 (2)에 의해 $\delta^-$는 $y$에서 $x$로 가므로 경로 (3)에 의해 $\gamma \ast \delta^-$는 $x$에서의 닫힌 연속 경로이고, $[\gamma \ast \delta^-] \in \pi_1(X, x)$이다. $x$의 상수 연속 경로를 $c_x$, $y$의 상수 연속 경로를 $c_y$라 하면 [[fundamental-group]]의 (3)에 의해 $[c_x] \in \pi_1(X, x)$이고, $\pi_1(X, x)$의 원소가 하나뿐이므로 $[\gamma \ast \delta^-] = [c_x]$이다. 군양 (2)의 (i), (3), (4), (5)의 (ii)로 계산하면
$$
\begin{aligned}
[\gamma] &= [\gamma][c_y] = [\gamma]\bigl([\delta^-][\delta]\bigr) \\
&= \bigl([\gamma][\delta^-]\bigr)[\delta] = [\gamma \ast \delta^-][\delta] \\
&= [c_x][\delta] = [\delta]
\end{aligned}
$$
이다. 동치 (5)의 (ii)에 의해 $\gamma$는 $\delta$와 경로 호모토픽이다.

거꾸로 모든 $x$, $y$에서 (a), (b)가 성립한다고 하자. (a)는 $X$가 경로연결 공간이라는 것이다. $x_0 \in X$이고 $\gamma$가 $x_0$에서의 닫힌 연속 경로이면, $\gamma$와 $x_0$의 상수 연속 경로는 둘 다 $x_0$에서 $x_0$으로 가므로 (b)에 의해 경로 호모토픽이다. 기본군 (4)에 의해 $\pi_1(X, x_0)$의 원소는 하나뿐이다.

마지막 문장: $\gamma$가 $x$에서 $y$로 가는 연속 경로이면 [[path-homotopy]]의 (6)에 의해 $[\gamma]$의 원소는 모두 $x$에서 $y$로 가는 연속 경로이고, (b)에 의해 $x$에서 $y$로 가는 연속 경로는 모두 $\gamma$와 경로 호모토픽이므로 $[\gamma]$에 든다.

**(3).** $X$가 단일연결 공간이라 하자. [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (3)에 의해 $Y$는 경로연결 공간이다. $y_0 \in Y$이면 $x_0 = f^{-1}(y_0)$에서 [[induced-homomorphism]]의 (4)에 의해 $f_* : \pi_1(X, x_0) \to \pi_1(Y, y_0)$은 동형사상, 특히 전단사이므로 $\pi_1(Y, y_0)$의 원소도 하나뿐이다. 따라서 $Y$는 단일연결 공간이다. [[homeomorphism|위상동형사상]]의 (3)에 의해 $f^{-1} : Y \to X$도 위상동형사상이므로, 같은 논법을 $f^{-1}$에 쓰면 거꾸로도 성립한다.

**(4).** (i) 공집합은 정의 뒤에서 보았다. $X = \{q\}$이면 [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 $X$는 경로연결 공간이다. [[totally-disconnected-space|완전 비연결 공간]]의 (2)에 의해 $X$는 완전 비연결이므로, [[path-homotopy-examples|경로 호모토피의 예]]의 (3)에 의해 $X$의 연속 경로는 모두 상수 연속 경로이고, $q$에서의 닫힌 연속 경로는 $q$의 상수 연속 경로 하나뿐이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (4)에 의해 그것은 자기 자신과 경로 호모토픽이므로 기본군 (4)에 의해 $\pi_1(X, q)$의 원소는 하나뿐이다.

(ii) $S = \emptyset$이면 (i)이다. $S \ne \emptyset$이라 하자. 선분 (2)의 마지막 문장에 의해 $S$가 (1)의 조건을 만족하면 $S$의 점 하나가 (2)의 조건을 만족하므로, $S$가 점 $p$에 대해 (2)의 조건을 만족한다고 하면 된다. 선분 (2)에 의해 $F(z, t) = (1 - t)z + tp$는 $i_S$에서 값이 $p$인 상수함수로의 호모토피이다. $z \in S$이면 [[homotopy-of-maps]]의 (1)의 (ii)에 의해 $t$를 $F(z, t)$로 보내는 함수는 $z$에서 $p$로 가는 $S$의 연속 경로이다. 따라서 $p$에서 $S$의 모든 점으로 가는 연속 경로가 있고(그 연속 경로를 거꾸로 가면 된다, 경로 (2)), [[path-connected-space|경로연결 공간]]의 (2)에 의해 $S$는 경로연결 공간이다. 선분 (2)에 의해 $S$의 모든 점에서 기본군의 원소는 하나뿐이다.

(iii) 선분 (3)에 의해 $\mathbb{C}$, $\mathbb{R}$, $\mathbb{R}$의 구간, $B(a, r)$은 선분 (1)의 조건을 만족하고, 별 모양 열린집합은 그 기준이 되는 점에 대해 선분 (2)의 조건을 만족한다. (ii)를 쓰면 된다.
:::

## 예시와 반례

:::example[실수에서 끝점이 같은 두 연속 경로]
$\mathbb{R}$에서 $0$에서 $1$로 가는 두 연속 경로 $\gamma(s) = s$와 $\delta(s) = s^2$을 보자. (4)의 (iii)에 의해 $\mathbb{R}$은 단일연결 공간이므로 (2)의 (b)에 의해 $\gamma$와 $\delta$는 경로 호모토픽이다. 증명을 따라가면 $\gamma \ast \delta^-$는 $0$에서 $1$로 갔다가 $\delta$를 거꾸로 따라 $0$으로 돌아오는 $0$에서의 닫힌 연속 경로이고, $\pi_1(\mathbb{R}, 0)$의 원소가 하나뿐이어서 $[\gamma \ast \delta^-] = [c_0]$이 된다. 직접 찾으면 [[path-homotopy]]의 (2)에 의해 직선 호모토피 $F(s, t) = (1 - t)s + ts^2$이 $\gamma$에서 $\delta$로의 경로 호모토피이다. $F(0, t) = 0$이고 $F(1, t) = 1$이며, $0 \le s \le 1$이면 $F(s, t)$는 $s^2$과 $s$ 사이의 수이므로 $[0, 1]$에도 든다. 그래서 $[0, 1]$을 공간으로 보아도 두 연속 경로는 경로 호모토픽이고, 이것은 $[0, 1]$이 단일연결이라는 것과 맞는다.
:::

:::counterexample[두 점 이산공간은 기본군이 모두 자명하지만 단일연결이 아니다]
$X = \{0, 1\}$에 이산위상 $\mathscr{P}(X)$를 주자([[topology-examples]]). [[totally-disconnected-space|완전 비연결 공간]]의 (3)에 의해 $X$는 완전 비연결이므로, (4)의 (i)의 증명과 같이 [[path-homotopy-examples|경로 호모토피의 예]]의 (3)과 기본군 (4)에 의해 $\pi_1(X, 0)$과 $\pi_1(X, 1)$의 원소는 각각 하나뿐이다. 그러나 [[path-connected-space|경로연결 공간]]의 (4)의 (iii)에 의해 $X$는 경로연결 공간이 아니므로 단일연결 공간이 아니다. 정의의 (i)을 뺄 수 없고, (1)의 "경로연결"이라는 가정도 뺄 수 없다.
:::

## 확인 질문

:::check[$X$가 단일연결 공간이고 $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로이면 $[\gamma][\gamma^-]$와 $[\gamma^-][\gamma]$는 각각 무엇인가? 이 답에 단일연결이라는 가정이 필요한가?]
$[\gamma][\gamma^-]$는 $x$의 상수 연속 경로의 경로류이고 $[\gamma^-][\gamma]$는 $y$의 상수 연속 경로의 경로류이다. 이것은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 (5)의 (ii)이고 모든 위상공간에서 성립하므로 단일연결이라는 가정은 필요 없다. 단일연결이라는 가정이 더 주는 것은, 예컨대 $x$에서 $y$로 가는 다른 연속 경로 $\delta$에 대해서도 $[\gamma][\delta^-]$가 $x$의 상수 연속 경로의 경로류라는 것이다.
:::

:::check[$\mathbb{R}$의 부분집합 $\mathbb{R} - \{0\}$은 단일연결 공간인가?]
아니다. [[path-component|경로 성분]]의 (11)의 (iii)에 의해 $\mathbb{R} - \{0\}$의 경로 성분은 $\{x : x < 0\}$과 $\{x : 0 < x\}$ 둘이므로, 같은 항목의 (7)에 의해 $\mathbb{R} - \{0\}$은 경로연결 공간이 아니다. 따라서 정의의 (i)이 성립하지 않는다.
:::

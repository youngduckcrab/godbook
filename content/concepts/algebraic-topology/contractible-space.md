---
title: 축약가능한 공간
title_en: Contractible Space
aliases: [축약가능, 축약 가능한 공간, 가축 공간, contractible, contractible space]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 공집합이 아니고 항등함수가 영호모토픽인 공간을 축약가능하다고 한다. 축약가능한 공간은 한 점 공간과 호모토피 동치인 공간과 같고, 경로연결이며 단일연결이다. 축약가능한 공간으로 가거나 그 공간에서 나오는 연속함수는 모두 영호모토픽이다. 선분 조건을 만족하는 복소평면과 실수의 부분집합, 특히 닫힌 원판 C(a, r) 은 축약가능하다.
requires: [set, subset, function, function-composition, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, product-topology, maps-into-a-product, path-connected-space, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, continuous-path, homotopy-of-maps, homotopy-is-an-equivalence-relation, straight-line-homotopy, fundamental-group, induced-homomorphism, fundamental-group-examples, homotopic-maps-and-induced-homomorphisms, fundamental-group-of-convex-sets, simply-connected-space, deformation-retraction, homotopy-equivalence, homotopy-equivalence-induces-isomorphism]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Example 1.9 (cc.tex:445–451, p. 3), Corollary 1.14 와 그 뒤 문단 (cc.tex:544–576, pp. 4–5); 3절의 Theorem 3.6 의 증명 (cc.tex:1119–1122, p. 9), Theorem 3.7 의 증명 (cc.tex:1160–1163, p. 9), Theorem 3.9 의 증명 (cc.tex:1229–1232, p. 10)"
    checked: original
    note: "출처 Example 1.9 는 한 점으로 deformation retract 하는 공간의 기본군이 자명하다고 한 뒤 contractible 공간도 그런지 묻고, Corollary 1.14 뒤의 문단(cc.tex:575–576)이 그 물음에 '모든 contractible 공간의 기본군은 자명하다'고 답한다. 이 항목의 (2)가 그 답을 단일연결이라는 꼴로 진술한 것이다. 출처는 그 답을 Corollary 1.14 (2)(영호모토픽한 사상은 자명한 준동형을 유도한다) 바로 뒤에 적고, 이 항목은 '호모토픽한 사상이 유도하는 준동형'의 (6)에 기댄다. 출처는 contractible 이라는 말을 이 두 곳과 3절 이후의 예(D²₊, 원을 덮는 두 열린 부분공간 등)에서 쓰지만 그 뜻을 적는 문장은 없다. 이 항목은 정의에 공집합이 아니라는 조건을 둔다. (4)의 (i)은 출처 Theorem 3.7 의 증명(cc.tex:1160–1163, p. 9)이 ℂ 를 거쳐 가는 사상을 ℂ 가 contractible 이므로 영호모토픽이라 하는 것과, Theorem 3.9 의 증명(cc.tex:1229–1232, p. 10)이 포함함수 S¹ → S² 를 contractible 인 D²₊ 를 거쳐 가므로 영호모토픽이라 하는 것과 같은 꼴이다. 예시 '닫힌 원판을 한 점으로 모으기'의 C(0, 1) 은 출처 Theorem 3.6 의 증명(cc.tex:1119–1122, p. 9)이 π₁(D²) = 0 이라고 쓰는 원판 D² 와 같은 대상이다."
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.3 (145)"
    checked: original
    note: "출처 연습문제 4.3 은 점 a 가 있어 모든 x ∈ A 에 대해 a 에서 x 로의 선분이 A 에 드는 ℝⁿ 의 부분공간(star-shaped)이 단일연결임을 보이라고 한다. (6)의 (ii)가 ℂ 와 ℝ 의 부분집합에서 같은 조건으로 축약가능함을 말하고, (2)와 함께 쓰면 그 결론이 나온다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
호모토피, 호모토픽, 영호모토픽은 [[homotopy-of-maps]]의 것이고, 호모토피 동치사상과 호모토피 동치는 [[homotopy-equivalence]]의 것이며, 경로연결 공간과 단일연결 공간은 [[path-connected-space|경로연결 공간]]과 [[simply-connected-space]]의 것이다. 아래에서 $X$, $Y$는 위상공간이고, 항등함수를 $i_X : X \to X$처럼 쓰며, $X$의 점 $x_0$에 대하여 모든 값이 $x_0$인 상수함수 $X \to X$를 $c_{x_0}$으로 쓴다.

**축약가능한 공간.** $X$가 **축약가능**(contractible)한 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $X \ne \emptyset$이다.
- (ii) $i_X$는 영호모토픽이다. 곧 $X$의 점 $x_0$이 있어 $i_X$가 $c_{x_0}$과 호모토픽이다.

다음이 성립한다.

1. (모든 점으로) $X$가 축약가능하면, $X$의 모든 점 $x_0$에서 $i_X$는 $c_{x_0}$과 호모토픽이다.
2. (경로연결과 단일연결) 축약가능한 공간은 경로연결 공간이고 단일연결 공간이다.
3. (한 점 공간과 호모토피 동치) $P$를 한 점 공간이라 하자. $X$가 축약가능한 것은 정확히 $X$와 $P$가 호모토피 동치일 때이다. 따라서 두 축약가능한 공간은 서로 호모토피 동치이고, $X$와 $Y$가 호모토피 동치이며 $X$가 축약가능하면 $Y$도 축약가능하다.
4. (축약가능한 공간으로 가는 함수와 나오는 함수) $f : X \to Y$가 연속이라 하자.
   - (i) $Y$가 축약가능하면 $f$는 영호모토픽이다.
   - (ii) $X$가 축약가능하면 $f$는 영호모토픽이다.
5. (영호모토픽한 사상의 유도 준동형) $X$나 $Y$가 축약가능하고 $f : X \to Y$가 연속이면, 모든 $x_0 \in X$에서 $x_0$에서의 $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$은 자명한 준동형이다. 기본군과 유도 준동형은 [[fundamental-group]]과 [[induced-homomorphism]]의 것이다.
6. (예) 복소수 전체 $\mathbb{C}$와 그 연산, $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number]]의, 열린 공 $B(a, r)$과 닫힌 공 $C(a, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. $\mathbb{C}$에는 그 항목의 거리위상을, $\mathbb{R}$에는 보통 위상을, 그 부분집합에는 부분공간 위상을 준다.
   - (i) 한 점 공간은 축약가능하다.
   - (ii) $S$가 $\mathbb{C}$의 부분집합이거나 $\mathbb{R}$의 부분집합이고, $S$의 점 $p$가 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)의 조건을 만족하면 $S$는 축약가능하다. 특히 $S$가 공집합이 아니고 그 항목의 (1)의 조건을 만족하면 $S$는 축약가능하다. 따라서 $\mathbb{C}$, $\mathbb{R}$, 공집합이 아닌 구간, 모든 복소수 $a$와 양의 실수 $r$에 대한 열린 공 $B(a, r)$은 축약가능하다.
   - (iii) (닫힌 원판) $a$가 복소수이고 $r$가 양의 실수이면, 모든 $z, w \in C(a, r)$과 모든 $t \in [0, 1]$에서 $(1 - t)z + tw \in C(a, r)$이다. 곧 $C(a, r)$은 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (1)의 조건을 만족한다. 따라서 $C(a, r)$은 축약가능하고 단일연결 공간이며, 모든 $z_0 \in C(a, r)$에서 $\pi_1(C(a, r), z_0)$의 원소는 하나뿐이다.
:::

:::english
Homotopies, homotopic maps and null-homotopic maps are as in the entry on homotopies of maps, homotopy equivalences and homotopy equivalent spaces as in the entry on homotopy equivalence, and path-connected and simply connected spaces as in the corresponding entries. Below, $X$ and $Y$ are topological spaces, identity maps are written $i_X : X \to X$, and for a point $x_0$ of $X$ the constant function $X \to X$ with every value $x_0$ is written $c_{x_0}$.

**Contractible space.** $X$ is **contractible** exactly when both of the following hold.

- (i) $X \ne \emptyset$.
- (ii) $i_X$ is null-homotopic; that is, there is a point $x_0$ of $X$ such that $i_X$ is homotopic to $c_{x_0}$.

The following hold.

1. (To every point) If $X$ is contractible, then $i_X$ is homotopic to $c_{x_0}$ for every point $x_0$ of $X$.
2. (Path-connectedness and simple connectedness) A contractible space is path-connected and simply connected.
3. (Homotopy equivalent to a point) Let $P$ be a one-point space. Then $X$ is contractible exactly when $X$ and $P$ are homotopy equivalent. Hence any two contractible spaces are homotopy equivalent, and if $X$ and $Y$ are homotopy equivalent and $X$ is contractible, then $Y$ is contractible.
4. (Maps into and out of contractible spaces) Let $f : X \to Y$ be continuous.
   - (i) If $Y$ is contractible, then $f$ is null-homotopic.
   - (ii) If $X$ is contractible, then $f$ is null-homotopic.
5. (Induced homomorphisms of such maps) If $X$ or $Y$ is contractible and $f : X \to Y$ is continuous, then for every $x_0 \in X$ the homomorphism $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ at $x_0$ is trivial. The fundamental group and induced homomorphisms are as in the corresponding entries.
6. (Examples) The complex numbers $\mathbb{C}$ and their operations, $\iota$ and the convention of reading real numbers as complex numbers are as in the entry on the complex field, the modulus as in the corresponding entry, and open balls $B(a, r)$ and closed balls $C(a, r)$ as in the entry on the metric of the complex plane. $\mathbb{C}$ carries the metric topology of that entry, $\mathbb{R}$ the usual topology, and their subsets the subspace topology.
   - (i) A one-point space is contractible.
   - (ii) If $S$ is a subset of $\mathbb{C}$ or of $\mathbb{R}$ and a point $p$ of $S$ satisfies the condition of (2) in the entry on fundamental groups of convex sets, then $S$ is contractible. In particular, if $S$ is nonempty and satisfies the condition of (1) of that entry, then $S$ is contractible. Hence $\mathbb{C}$, $\mathbb{R}$, nonempty intervals, and the open balls $B(a, r)$ for every complex number $a$ and positive real $r$ are contractible.
   - (iii) (Closed discs) If $a$ is a complex number and $r$ a positive real number, then $(1 - t)z + tw \in C(a, r)$ for all $z, w \in C(a, r)$ and all $t \in [0, 1]$; that is, $C(a, r)$ satisfies the condition of (1) in the entry on fundamental groups of convex sets. Hence $C(a, r)$ is contractible and simply connected, and $\pi_1(C(a, r), z_0)$ has exactly one element for every $z_0 \in C(a, r)$.
:::

## 직관

축약가능한 공간은 공간 전체를 연속으로 움직여 한 점으로 모을 수 있는 공간입니다. 항등함수에서 상수함수로 가는 호모토피가 그 움직임이고, 시각 $0$에는 모든 점이 제자리에, 시각 $1$에는 모든 점이 한 점 $x_0$에 있습니다. [[deformation-retraction|변형 수축]]과 달리 그동안 $x_0$이 제자리에 있을 필요는 없습니다.

이 움직임에서 점 $x$가 그리는 자취는 $x$에서 $x_0$으로 가는 연속 경로이므로 공간은 경로연결이고, [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (6)에 의해 기본군의 원소는 하나뿐입니다. 이것이 (2)입니다. 정의의 (i)은 상수함수 $c_{x_0}$에 값 $x_0$이 있어야 하기 때문에 둔 것입니다. 공집합은 경로연결 공간이고 단일연결 공간이지만 이 정의로는 축약가능하지 않습니다.

축약가능한 공간을 거치는 연속함수는 그 공간 안에서 한 점으로 모아 버릴 수 있으므로 영호모토픽합니다((4)). 닫힌 원판 $C(a, r)$은 두 점을 잇는 선분을 모두 품으므로 중심으로, 실은 어느 점으로든 곧게 모을 수 있습니다((6)의 (iii)).

## 성질의 증명

:::proof
아래에서 "호모토피 (3)"처럼 쓴 것은 [[homotopy-of-maps]]의 번호이고, "동치 (3)의 (iii)"은 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "호모토피 동치 (2)"는 [[homotopy-equivalence]]의 번호이다. 동치 (3)에 의해 "호모토픽하다"는 반사적이고 대칭적이며 추이적이다.

**(2).** $X$가 축약가능하고 $F$가 $i_X$에서 $c_{y_0}$으로의 호모토피라 하자. 경로연결: $x \in X$이면 호모토피 (1)의 (ii)에 의해 $t$를 $F(x, t)$로 보내는 함수는 $x$에서 $y_0$으로 가는 연속 경로이고, [[continuous-path]]의 (2)에 의해 그것을 거꾸로 가는 연속 경로는 $y_0$에서 $x$로 간다. $X \ne \emptyset$이므로 [[path-connected-space|경로연결 공간]]의 (2)에 의해 $X$는 경로연결 공간이다. [[homotopic-maps-and-induced-homomorphisms]]의 (6)에 의해 모든 $x_0 \in X$에서 $\pi_1(X, x_0)$의 원소는 하나뿐이므로, [[simply-connected-space]]의 정의에 의해 $X$는 단일연결 공간이다.

**(1).** $i_X$가 $c_{y_0}$과 호모토픽하다 하고 $x_0 \in X$라 하자. (2)에 의해 $y_0$에서 $x_0$으로 가는 연속 경로 $\delta$가 있다. $(x, t)$에서의 값이 $\delta(t)$인 함수 $G : X \times [0, 1] \to X$는 $\delta$와 [[maps-into-a-product]]의 (1)의 (i)의 둘째 사영 $X \times [0, 1] \to [0, 1]$의 합성이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이고, $G(x, 0) = y_0 = c_{y_0}(x)$, $G(x, 1) = x_0 = c_{x_0}(x)$이다. 그래서 $G$는 $c_{y_0}$에서 $c_{x_0}$으로의 호모토피이고, 동치 (3)의 (iii)에 의해 $i_X$는 $c_{x_0}$과 호모토픽하다.

**(3).** $P = \{p\}$라 하자. [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 상수함수는 연속이다.

$X$가 축약가능하다 하자. $X$의 점 $x_0$이 있어 $i_X$는 $c_{x_0}$과 호모토픽하다. 값이 $p$인 함수 $f : X \to P$와 값이 $x_0$인 함수 $g : P \to X$는 연속이다. $g \circ f = c_{x_0}$은 $i_X$와 호모토픽하고, $f \circ g$는 $P$에서 $P$로의 함수이므로 $i_P$와 같으며 호모토피 (2)에 의해 $i_P$와 호모토픽하다. 따라서 $f$는 호모토피 동치사상이다.

거꾸로 $f : X \to P$가 호모토피 동치사상이고 $g$가 그 호모토피 역사상이라 하자. $P \ne \emptyset$이므로 호모토피 동치 (5)에 의해 $X \ne \emptyset$이다. $x_0 = g(p)$로 두면 모든 $x$에서 $f(x) = p$이므로 $g \circ f = c_{x_0}$이고, 이것은 $i_X$와 호모토픽하다. 따라서 $X$는 축약가능하다.

$X$와 $Y$가 축약가능하면 $X$와 $P$가, $Y$와 $P$가 호모토피 동치이므로 호모토피 동치 (2)의 (ii)와 (iii)에 의해 $X$와 $Y$는 호모토피 동치이다. $X$와 $Y$가 호모토피 동치이고 $X$가 축약가능하면, $Y$와 $X$가, $X$와 $P$가 호모토피 동치이므로 같은 (2)에 의해 $Y$와 $P$는 호모토피 동치이고, 앞 문단에 의해 $Y$는 축약가능하다.

**(4).** (i) $Y$의 점 $y_0$이 있어 $i_Y$가 $c_{y_0}$과 호모토픽하다. 호모토피 (4)를 $k = f$로 쓰면 $f = i_Y \circ f$는 $c_{y_0} \circ f$와 호모토픽하고, $c_{y_0} \circ f$는 모든 값이 $y_0$인 상수함수 $X \to Y$이다.

(ii) $X$의 점 $x_0$이 있어 $i_X$가 $c_{x_0}$과 호모토픽하다. 호모토피 (3)을 $h = f$로 쓰면 $f = f \circ i_X$는 $f \circ c_{x_0}$과 호모토픽하고, $f \circ c_{x_0}$은 모든 값이 $f(x_0)$인 상수함수 $X \to Y$이다.

**(5).** (4)에 의해 $f$는 영호모토픽이므로 [[homotopic-maps-and-induced-homomorphisms]]의 (4)이다.

**(6).** (i) $P = \{p\}$이면 $P$에서 $P$로의 함수는 $i_P = c_p$ 하나뿐이고, 호모토피 (2)에 의해 $i_P$는 $c_p$와 호모토픽하다.

(ii) $p \in S$이므로 $S \ne \emptyset$이고, [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)에 의해 $i_S$는 $c_p$와 호모토픽하다. $S$가 공집합이 아니고 그 항목의 (1)의 조건을 만족하면, 같은 (2)의 마지막 문장에 의해 $S$의 모든 점이 (2)의 조건을 만족한다. 나열한 집합은 그 항목의 (3)에 의해 (1)의 조건을 만족하고, 모두 공집합이 아니다($\mathbb{C}$와 $\mathbb{R}$에는 $0$이, $B(a, r)$에는 $a$가 들어 있고, 공집합이 아닌 구간은 가정이다).

(iii) $z, w \in C(a, r)$, $t \in [0, 1]$이라 하자. $1 - t \ge 0$, $t \ge 0$이다. [[complex-field]]의 (2)의 (i)에 의해 $\iota(1 - t) + \iota(t) = \iota(1) = 1$이므로 체 $\mathbb{C}$의 분배법칙에 의해 $a = (1 - t)a + ta$이고
$$
\begin{aligned}
&(1 - t)z + tw - a \\
&\quad = (1 - t)(z - a) + t(w - a)
\end{aligned}
$$
이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number]]의 (3), (5)에 의해, 그리고 $0$ 이상인 실수 $u$에서 [[absolute-value|실수의 절댓값]]이 $|u| = u$이므로
$$
\begin{aligned}
&\bigl|(1 - t)z + tw - a\bigr| \\
&\quad \le (1 - t)|z - a| + t|w - a| \\
&\quad \le (1 - t)r + tr = r
\end{aligned}
$$
이다. 둘째 부등호는 $|z - a| \le r$, $|w - a| \le r$과 $1 - t \ge 0$, $t \ge 0$에서 온다([[order-properties-of-reals]]). 따라서 $(1 - t)z + tw \in C(a, r)$이다. $a \in C(a, r)$이므로 $C(a, r) \ne \emptyset$이고, (ii)에 의해 축약가능하며 (2)에 의해 단일연결 공간이다. 마지막 문장은 [[simply-connected-space]]의 정의의 (ii)이다.
:::

## 예시와 반례

:::example[닫힌 원판을 한 점으로 모으기]
$C(0, 1) = \{z \in \mathbb{C} : |z| \le 1\}$을 보자. (6)의 (iii)과 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)에 의해 $F(z, t) = (1 - t)z$는 $i_{C(0, 1)}$에서 $c_0$으로의 호모토피이다. 이 호모토피에서는 중심 $0$이 내내 움직이지 않으므로 $F$는 [[deformation-retraction|변형 수축]]의 (4)의 (ii)대로 $C(0, 1)$에서 $\{0\}$으로의 변형 수축이기도 하다.

(1)에 의해 $c_0$ 대신 $c_1$로도 모을 수 있다. 예컨대 $G(z, t) = (1 - t)z + t$는 $i_{C(0, 1)}$에서 $c_1$로의 호모토피이다. 이 호모토피에서는 $1$이 움직이지 않는다. 반면 $0$은 $G(0, t) = t$로 실수축을 따라 $1$까지 간다.
:::

:::counterexample[이산위상을 준 두 점 공간]
$D = \{0, 1\}$에 이산위상을 주자. [[path-connected-space|경로연결 공간]]의 (4)의 (iii)에 의해 $D$는 경로연결 공간이 아니므로 (2)에 의해 축약가능하지 않다. 그래도 [[fundamental-group-examples|기본군의 예]]의 (1)에 의해 $D$의 모든 점에서 기본군의 원소는 하나뿐이다. 축약가능하지 않은 공간에서도 기본군은 자명할 수 있다.
:::

:::counterexample[공집합]
$\emptyset$은 [[path-connected-space|경로연결 공간]]의 (4)의 (i)과 [[simply-connected-space]]의 (4)의 (i)에 의해 경로연결 공간이고 단일연결 공간이다. 그러나 정의의 (i)에 의해 축약가능하지 않다. 그래서 (2)의 거꾸로, 곧 "경로연결이고 단일연결이면 축약가능하다"는 $\emptyset$에서 성립하지 않는다.
:::

## 확인 질문

:::check[밀착위상을 준 공집합이 아닌 집합 $X$는 축약가능한가?]
그렇다. $X$의 점 $x_0$을 하나 두자. [[homotopy-of-maps]]의 (9)에 의해 밀착위상을 준 $X$로 가는 어느 두 함수도 호모토픽하므로 $i_X$는 $c_{x_0}$과 호모토픽하다.
:::

:::check[$X$가 축약가능하면 $X$에서 $X$로의 두 연속함수는 언제나 호모토픽한가?]
그렇다. $X$의 점 $y_0$이 있어 $i_X$가 $c_{y_0}$과 호모토픽하다. 연속함수 $f, g : X \to X$에 대하여, (4)의 (i)의 증명에서처럼 $f$와 $g$는 둘 다 모든 값이 $y_0$인 상수함수 $c_{y_0}$과 호모토픽하다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (ii)와 (iii)에 의해 $f$는 $g$와 호모토픽하다.
:::

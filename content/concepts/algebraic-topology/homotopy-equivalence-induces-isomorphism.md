---
title: 호모토피 동치는 기본군의 동형을 준다
title_en: Homotopy Equivalences Induce Isomorphisms of Fundamental Groups
aliases: [호모토피 동치와 기본군, 호모토피 불변성, homotopy invariance of the fundamental group]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 호모토피 동치사상 f 는 모든 점 x₀ 에서 기본군의 동형사상 f_* 를 유도하고, 그 호모토피 역사상 g 도 f(x₀) 에서 동형사상을 유도한다. 밑점을 움직이는 호모토피를 허락하므로, g ∘ f 가 x₀ 를 다른 점으로 보내도 된다. 호모토피 동치인 두 공간은 함께 단일연결이다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, topological-space, continuous-map, path-connected-space, group, group-homomorphism, group-isomorphism, homotopy-of-maps, homotopy-is-an-equivalence-relation, fundamental-group, change-of-base-point, induced-homomorphism, homotopic-maps-and-induced-homomorphisms, simply-connected-space, topology-examples, subspace-topology, subspace-and-continuity, fundamental-group-examples, complex-number, complex-field, modulus-of-complex-number, unit-circle-parametrization, retraction, deformation-retraction, homotopy-equivalence]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Corollary 1.14 (1)과 증명 (cc.tex:544–568, pp. 4–5), Proposition 1.6 뒤의 문단 (cc.tex:394–398, p. 3), Corollary 1.7 과 증명 (cc.tex:402–421, p. 3)"
    checked: original
    note: "출처 Corollary 1.14 (1)은 밑점을 지키지 않을 수도 있는(possibly unbased) 호모토피 동치 f : X → Y 가 동형사상 f_* : π₁(X, x₀) → π₁(Y, f(x₀)) 를 유도한다고 하고, 증명은 Lemma 1.12 의 가환 그림에서 g_* 가 단사이고 전사라는 것을 읽은 뒤 f_* 도 전단사라고 한다. 이 항목의 증명도 g ∘ f 와 f ∘ g 의 유도 준동형이 동형사상이라는 데서 g_* 가 전사이고 단사임을 얻는 같은 길이다. 출처의 그림에 있는 세 밑점 x₀, f(x₀), g(f(x₀)) 와 두 번의 밑점 바꾸기를, 이 항목은 '호모토픽한 사상이 유도하는 준동형'의 (5)로 줄여 쓴다. Proposition 1.6 뒤의 문단은 밑점을 가진 공간 사이의 호모토피 동치가 동형사상을 유도한다고 적는데, 이 항목은 밑점을 지키지 않는 경우를 다루므로 그것을 포함한다. (2)는 출처 증명의 'g_* is bijective' 이고, (3)은 (1)에서 바로 나온다. 예시 '변형 수축의 경우'의 x₀ ∈ A 인 경우는 출처 Corollary 1.7 (2)(A 가 X 의 deformation retract 이면 i_* 와 r_* 가 서로의 역인 동형사상이다)와 같은 결론이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
호모토피와 호모토픽은 [[homotopy-of-maps]]의 것이고, 호모토피 동치사상, 호모토피 역사상, 호모토피 동치는 [[homotopy-equivalence]]의 것이다. 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의, 유도 준동형 $f_*$는 [[induced-homomorphism]]의 것이고, 동형사상과 $\cong$은 [[group-isomorphism|군 동형사상]]의 것이며, 단일연결 공간은 [[simply-connected-space]]의 것이다. 아래에서 $X$, $Y$는 위상공간이다.

$f : X \to Y$가 호모토피 동치사상이고 $g : Y \to X$가 그 호모토피 역사상이라 하자. $x_0 \in X$이면 다음이 성립한다.

1. $x_0$에서의 $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$은 동형사상이다.
2. $f(x_0)$에서의 $g_* : \pi_1(Y, f(x_0)) \to \pi_1(X, g(f(x_0)))$도 동형사상이다.
3. 따라서 $\pi_1(X, x_0) \cong \pi_1(Y, f(x_0))$이다.

또 $X$와 $Y$가 호모토피 동치이면 다음이 성립한다.

4. $X$가 단일연결 공간인 것은 정확히 $Y$가 단일연결 공간일 때이다.
:::

:::english
Homotopies and homotopic maps are as in the entry on homotopies of maps, and homotopy equivalences, homotopy inverses and homotopy equivalent spaces as in the entry on homotopy equivalence. The fundamental group $\pi_1(X, x_0)$ and induced homomorphisms $f_*$ are as in the corresponding entries, isomorphisms and $\cong$ as in the entry on group isomorphisms, and simply connected spaces as in the corresponding entry. Below, $X$ and $Y$ are topological spaces.

Let $f : X \to Y$ be a homotopy equivalence and $g : Y \to X$ a homotopy inverse of it. If $x_0 \in X$, then the following hold.

1. $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ at $x_0$ is an isomorphism.
2. $g_* : \pi_1(Y, f(x_0)) \to \pi_1(X, g(f(x_0)))$ at $f(x_0)$ is also an isomorphism.
3. Hence $\pi_1(X, x_0) \cong \pi_1(Y, f(x_0))$.

Moreover, if $X$ and $Y$ are homotopy equivalent, then the following holds.

4. $X$ is simply connected exactly when $Y$ is simply connected.
:::

## 직관

[[deformation-retraction|변형 수축]]의 (2)에서는 $r \circ j$가 항등함수와 **같고** $j \circ r$이 밑점을 움직이지 않는 호모토피로 항등함수와 이어졌기 때문에, 두 유도 준동형이 서로의 역함수라는 것을 바로 읽을 수 있었습니다. 호모토피 동치사상에서는 두 가지가 느슨해집니다. $g \circ f$는 항등함수와 호모토픽할 뿐이고, 그 호모토피는 밑점 $x_0$을 움직일 수 있어서 $g(f(x_0))$가 $x_0$과 다른 점일 수 있습니다. 그러면 $g_* \circ f_*$는 $\pi_1(X, x_0)$에서 다른 군 $\pi_1(X, g(f(x_0)))$으로 가는 함수이고, 항등함수일 수 없습니다.

그래도 [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (2)에 의해 $(g \circ f)_*$는 항등함수 뒤에 밑점 바꾸기 동형사상을 붙인 것이고, 그래서 동형사상입니다. 동형사상인 합성 $g_* \circ f_*$에서 앞의 $f_*$는 단사이고 뒤의 $g_*$는 전사여야 합니다. $f \circ g$에서 같은 일을 하면 $g_*$가 단사라는 것을 얻고, 그러면 $g_*$가 동형사상이므로 $f_*$도 동형사상입니다. $g_*$를 먼저 다루는 것은, $(f \circ g)_* = f_* \circ g_*$에 나오는 $f_*$가 밑점이 $g(f(x_0))$인 다른 함수이기 때문입니다. 두 합성에 같은 함수로 나오는 것은 $f(x_0)$에서의 $g_*$뿐입니다.

## 증명

:::proof
아래에서 "호모토픽 (5)"는 [[homotopic-maps-and-induced-homomorphisms]]의 번호이고, "유도 (3)"은 [[induced-homomorphism]]의 번호이다. $y_0 = f(x_0)$, $x_1 = g(y_0)$, $y_1 = f(x_1)$이라 쓴다.

함수에 관한 두 사실을 쓴다. $u : A \to B$, $v : B \to C$가 함수이고 $v \circ u$가 단사이면 $u$는 단사이다: $u(a) = u(a')$이면 $v(u(a)) = v(u(a'))$이므로 $a = a'$이다. $v \circ u$가 전사이면 $v$는 전사이다: $c \in C$이면 $v(u(a)) = c$인 $a$가 있으므로 $c = v(u(a))$이다.

**$(g \circ f)_*$와 $(f \circ g)_*$.** $g \circ f$는 $i_X$와 호모토픽하므로 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (ii)에 의해 $i_X$에서 $g \circ f$로의 호모토피가 있다. 유도 (3)에 의해 $x_0$에서의 $(i_X)_*$는 $\pi_1(X, x_0)$ 위의 항등함수이므로 동형사상이고([[group-isomorphism|군 동형사상]]의 (2)), 호모토픽 (5)에 의해 $x_0$에서의 $(g \circ f)_* : \pi_1(X, x_0) \to \pi_1(X, x_1)$도 동형사상이다. 같은 까닭으로 $f \circ g$는 $i_Y$와 호모토픽하므로 $y_0$에서의 $(f \circ g)_* : \pi_1(Y, y_0) \to \pi_1(Y, y_1)$은 동형사상이다.

유도 (3)에 의해, $x_0$에서의 $f_*$와 $y_0$에서의 $g_*$에 대하여 $(g \circ f)_* = g_* \circ f_*$이고, $y_0$에서의 $g_*$와 $x_1$에서의 $f_*$에 대하여 $(f \circ g)_* = f_* \circ g_*$이다. 두 식에 나오는 $f_*$는 밑점이 각각 $x_0$, $x_1$인 서로 다른 함수이다.

**(2).** $g_* \circ f_* = (g \circ f)_*$가 전사이므로 $y_0$에서의 $g_*$는 전사이다. $f_* \circ g_* = (f \circ g)_*$가 단사이므로 $y_0$에서의 $g_*$는 단사이다. 유도 (2)에 의해 $g_*$는 준동형이므로 동형사상이다.

**(1).** $x_0$에서의 $f_*$는 $\pi_1(X, x_0)$에서 $\pi_1(Y, y_0)$으로 가는 준동형이고, (2)의 $g_*$는 동형사상이므로 [[group-isomorphism|군 동형사상]]의 (1)에 의해 역함수 $g_*^{-1} : \pi_1(X, x_1) \to \pi_1(Y, y_0)$은 동형사상이다. 그러면
$$
f_* = g_*^{-1} \circ (g_* \circ f_*) = g_*^{-1} \circ (g \circ f)_*
$$
이다. 첫 등호는 $g_*^{-1} \circ g_*$가 $\pi_1(Y, y_0)$ 위의 항등함수라는 것([[inverse-function|역관계와 역함수]])이다. 오른쪽은 동형사상 둘의 합성이므로 [[group-isomorphism|군 동형사상]]의 (2)에 의해 동형사상이다.

**(3).** (1)과 [[group-isomorphism|군 동형사상]]의 정의이다.

**(4).** [[homotopy-equivalence]]의 (2)의 (ii)에 의해 $X$와 $Y$의 자리를 바꾸어도 가정은 같으므로, $X$가 단일연결 공간이면 $Y$도 그렇다는 것만 보이면 된다. $f : X \to Y$를 호모토피 동치사상이라 하자. $X$는 경로연결 공간이므로 [[homotopy-equivalence]]의 (6)에 의해 $Y$도 경로연결 공간이다. $Y = \emptyset$이면 [[simply-connected-space]]의 (4)의 (i)에 의해 $Y$는 단일연결 공간이다. $Y \ne \emptyset$이면 [[homotopy-equivalence]]의 (5)에 의해 $X \ne \emptyset$이므로 $X$의 점 $x_0$이 있다. $X$가 단일연결 공간이므로 $\pi_1(X, x_0)$의 원소는 하나뿐이고, (1)의 전단사 $f_*$에 의해 $\pi_1(Y, f(x_0))$의 원소도 하나뿐이다. [[simply-connected-space]]의 (1)에 의해 $Y$는 단일연결 공간이다.
:::

## 예시와 반례

:::example[변형 수축의 경우]
$X$가 $A$로 변형 수축되고 $r$이 그 변형 수축이 주는 수축사상, $j : A \to X$가 포함함수라 하자. [[homotopy-equivalence]]의 (4)에 의해 $r$은 호모토피 동치사상이고 $j$는 그 호모토피 역사상이다. $x_0 \in X$이면 이 정리의 (1)에 의해 $x_0$에서의 $r_* : \pi_1(X, x_0) \to \pi_1(A, r(x_0))$은 동형사상이다.

$x_0 \in A$이면 이것은 [[deformation-retraction|변형 수축]]의 (2)와 같은 말이다. $x_0 \notin A$일 때가 새로 얻은 것이다. 예컨대 $\mathbb{C} - \{0\}$의 점 $2$에서 $r(2) = 1$이므로, [[deformation-retraction|변형 수축]]의 (4)의 (iii)의 수축사상 $r(z) = z/|z|$는 동형사상 $\pi_1(\mathbb{C} - \{0\}, 2) \to \pi_1(\mathbb{T}, 1)$을 유도한다.
:::

:::counterexample[유도 준동형이 동형사상이지만 호모토피 동치사상이 아닌 함수]
$D = \{0, 1\}$에 이산위상을 주고, $P = \{0\}$에 그 부분공간 위상을 주자. [[subspace-topology]]의 (7)의 (iv)에 의해 $P$의 위상도 이산위상이다. [[subspace-and-continuity]]의 (1)의 (i)에 의해 포함함수 $j : P \to D$는 연속이다. [[fundamental-group-examples|기본군의 예]]의 (1)의 '특히' 문장에 의해 이산위상을 준 $P$와 $D$의 모든 점에서 기본군의 원소는 하나뿐이므로, $0$에서의 $j_* : \pi_1(P, 0) \to \pi_1(D, 0)$은 원소가 하나인 두 군 사이의 함수라서 동형사상이다. 그러나 [[homotopy-equivalence]]의 반례 '이산위상을 준 두 점과 한 점'에서처럼 $P$와 $D$는 호모토피 동치가 아니므로 $j$는 호모토피 동치사상이 아니다.

그래서 이 정리의 거꾸로, 곧 "모든 점에서 유도 준동형이 동형사상이면 호모토피 동치사상이다"는 이 $j$에서 성립하지 않는다. $j$가 $D$의 점 $1$을 상으로 갖지 않는다는 것을 기본군은 보지 못한다.
:::

## 확인 질문

:::check[$g \circ f$와 $i_X$ 사이의 호모토피가 $x_0$을 움직이지 않으면 증명이 어떻게 짧아지는가?]
그러면 $g(f(x_0)) = x_0$이고 [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (3)에 의해 $x_0$에서의 $(g \circ f)_* = g_* \circ f_*$가 $\pi_1(X, x_0)$ 위의 항등함수이다. 따라서 $f_*$가 단사라는 것은 바로 나온다. $f_*$가 전사라는 것은 $f \circ g$ 쪽의 호모토피도 $f(x_0)$을 움직이지 않을 때 같은 방법으로 나오고, 그렇지 않으면 위의 증명처럼 동형사상인 $g_*$를 거쳐야 한다.
:::

:::check[$X = \emptyset$이면 이 정리는 무엇을 말하는가?]
$X$에 점이 없으므로 (1)–(3)은 아무것도 말하지 않는다. (4)는 [[homotopy-equivalence]]의 (5)에 의해 $Y = \emptyset$이고, $X$와 $Y$가 둘 다 [[simply-connected-space]]의 (4)의 (i)에 의해 단일연결 공간이라는 것과 맞는다.
:::

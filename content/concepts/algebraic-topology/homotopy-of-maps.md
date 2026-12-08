---
title: 연속사상의 호모토피
title_en: Homotopy of Continuous Maps
aliases: [호모토피, 호모토픽, 영호모토픽, 상수 호모토피, homotopy, homotopic, null-homotopic, nullhomotopic]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 두 연속함수 f, g 를 닫힌구간 [0, 1] 의 시각을 따라 연속으로 바꾸어 가는 함수를 f 에서 g 로의 호모토피라 하고, 호모토피가 있으면 f 는 g 와 호모토픽이라 한다. 시각마다의 단면과 한 점의 자취가 연속이라는 것, 상수 호모토피, 앞뒤에 연속함수를 합성해도 호모토피가 남는다는 것, 부분공간 안의 호모토피, 정의역이 한 점이거나 공집합인 경우, 공역이 완전 비연결이거나 밀착위상인 경우를 다룬다.
requires: [set, subset, function, function-composition, cartesian-product, recursion-theorem, order-properties-of-reals, interval, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, product-topology, maps-into-a-product, max-metric-and-product-topology, connected-space, totally-disconnected-space, continuous-path]
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Definition (content/homotopy.tex:6–12), 그 뒤 Lemma 의 증명 (35–50), Example euclidean-path-homotopy (51–62)"
    checked: original
    note: "호모토피의 정의는 출처 Definition(homotopy.tex:6–12: 연속 f, g : X → Y 에 대하여 모든 x 에서 F(x, 0) = f(x), F(x, 1) = g(x) 인 연속함수 F : X × [0, 1] → Y)와 같다. 출처는 이것을 f ∼ g 로 쓰고, g 가 상수 사상일 때 f 를 null-homotopic 이라 한다(11줄). 이 항목은 호모토픽에 기호를 두지 않는다. (2)의 상수 호모토피 F(x, t) = f(x) 는 출처가 Lemma(호모토피는 동치관계이다)의 반사성 증명에 쓰는 함수와 같다(41줄). 예 '실수 위의 두 함수를 잇는 호모토피'는 출처 Example euclidean-path-homotopy(51–62: ℝⁿ 으로 가는 두 연속함수 사이의 (1 − t)f(x) + tg(x))를 ℝ 의 항등함수와 상수함수 0 에 쓴 것과 같다. (3)의 꼴은 출처가 유도 준동형의 Theorem(245–252)을 증명하며 경로 호모토피 F 에 대해 f ∘ F 가 f ∘ γ 에서 f ∘ γ' 로의 호모토피라고 적는 것(254줄)과 같다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Lemma 1.12, p. 4"
    checked: original
    note: "출처 Lemma 1.12 는 호모토피 h : X × I → Y 에 대하여 점 x 마다 t 를 h(x, t) 로 보내는 연속 경로의 경로류를 쓴다. (1)의 (ii)는 이 함수가 f(x) 에서 g(x) 로 가는 연속 경로라는 것이다. 출처는 호모토픽인 두 사상을 f₀ ≃ f₁ 로 쓴다."
  - ref: fuglede-basic-topology
    loc: "Exercises 의 Set #4, 4.4 (content/exercises.tex:146)"
    checked: original
    note: "연습문제 4.4 는 ℚ 의 한 점 x 에서의 기본군 π₁(ℚ, x) 를 구하고 ℚ 가 단일연결인지 묻는다. 완전 비연결인 공간(ℚ)으로 가는 연속 경로와 그 호모토피를 다루는 문제여서 (8)과 같은 대상을 다룬다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 이산위상과 밀착위상은 [[topology-examples]]의 것이다. 곱집합 $X \times Y$와 그 위의 곱위상, 사영은 [[product-topology|두 공간의 곱위상]]의 것이고, 부분공간 위상은 [[subspace-topology]]의 것이다. 연속 경로는 [[continuous-path]]의 것이고, 완전 비연결은 [[totally-disconnected-space]]의 것이다. 닫힌구간 $[0, 1]$은 [[interval]]의 것이고, $\mathbb{R}$의 보통 위상([[standard-topology-on-reals]]의 (5))의 부분공간 위상을 준다. 아래에서 $X$, $Y$, $W$, $Z$는 위상공간이고, $X \times [0, 1]$처럼 두 위상공간의 곱집합에는 곱위상을 준다.

**호모토피.** $f, g : X \to Y$가 연속함수라 하자. 함수 $F : X \times [0, 1] \to Y$가 **$f$에서 $g$로의 호모토피**(homotopy)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $F$는 연속이다.
- (ii) $X$의 모든 점 $x$에서 $F(x, 0) = f(x)$이고 $F(x, 1) = g(x)$이다.

$f$에서 $g$로의 호모토피가 있을 때 $f$는 $g$와 **호모토픽**(homotopic)이라 한다. 호모토피 $F$와 $t \in [0, 1]$에 대하여, $x \in X$에서의 값이 $F(x, t)$인 함수 $X \to Y$를 $F_t$로 쓴다.

**영호모토픽.** 연속함수 $f : X \to Y$가 **영호모토픽**(null-homotopic)인 것은 정확히 $Y$의 점 $y_0$이 있어, $f$가 모든 값이 $y_0$인 상수함수 $X \to Y$와 호모토픽일 때이다.

**기호에 관하여.** 이 사이트에서 $\simeq$는 위상동형이다([[homeomorphism|위상동형사상]]). 이 사이트는 호모토픽에 기호를 두지 않고 "$f$는 $g$와 호모토픽이다"라고 말로 쓴다.

다음이 성립한다. 아래에서 $f, g : X \to Y$는 연속함수이다.

1. (단면과 자취) $F$가 $f$에서 $g$로의 호모토피라 하자.
   - (i) 모든 $t \in [0, 1]$에서 $F_t : X \to Y$는 연속이다. $F_0 = f$이고 $F_1 = g$이다.
   - (ii) $X$의 모든 점 $x$에서, $t \in [0, 1]$에서의 값이 $F(x, t)$인 함수 $[0, 1] \to Y$는 $f(x)$에서 $g(x)$로 가는 $Y$의 연속 경로이다.
2. (상수 호모토피) $X \times [0, 1]$의 점 $(x, t)$에서의 값이 $f(x)$인 함수는 $f$에서 $f$로의 호모토피이다. 따라서 $f$는 $f$와 호모토픽이다.
3. (뒤에 합성하기) $h : Y \to W$가 연속이고 $F$가 $f$에서 $g$로의 호모토피이면 $h \circ F$는 $h \circ f$에서 $h \circ g$로의 호모토피이다. 따라서 $f$가 $g$와 호모토픽이면 $h \circ f$는 $h \circ g$와 호모토픽이다.
4. (앞에 합성하기) $k : Z \to X$가 연속이고 $F$가 $f$에서 $g$로의 호모토피이면, $Z \times [0, 1]$의 점 $(z, t)$에서의 값이 $F(k(z), t)$인 함수는 $f \circ k$에서 $g \circ k$로의 호모토피이다. 따라서 $f$가 $g$와 호모토픽이면 $f \circ k$는 $g \circ k$와 호모토픽이다.
5. (부분공간 안의 호모토피) $A \subseteq Y$에 부분공간 위상을 주고, $F : X \times [0, 1] \to Y$가 값이 모두 $A$에 속하는 함수이며, $X$의 모든 점 $x$에서 $F(x, 0) = f(x)$이고 $F(x, 1) = g(x)$라 하자. 그러면 $f$와 $g$의 값도 모두 $A$에 속하고, 같은 집합 $f$, $g$를 $X$에서 $A$로의 함수로 본 것은 연속이다. 또 $F$가 $f$에서 $g$로의 호모토피인 것은 정확히, 같은 집합 $F$를 $X \times [0, 1]$에서 $A$로의 함수로 본 것이 $A$로의 함수로 본 $f$에서 $A$로의 함수로 본 $g$로의 호모토피일 때이다.
6. (정의역이 한 점일 때) $X = \{p\}$이면, $f$가 $g$와 호모토픽인 것은 정확히 $f(p)$에서 $g(p)$로 가는 $Y$의 연속 경로가 있을 때이다.
7. (정의역이 공집합일 때) $X = \emptyset$이면 $X$에서 $Y$로의 함수는 $\emptyset$ 하나뿐이고, $\emptyset$은 $\emptyset$에서 $\emptyset$으로의 호모토피이다. 이 함수 $\emptyset : \emptyset \to Y$가 영호모토픽인 것은 정확히 $Y \ne \emptyset$일 때이다.
8. (공역이 완전 비연결일 때) $Y$가 완전 비연결이면, $f$가 $g$와 호모토픽인 것은 정확히 $f = g$일 때이다. 특히 $Y$에 이산위상을 주면 그렇다.
9. (공역이 밀착위상일 때) $Y$에 밀착위상을 주면 $X$에서 $Y$로의 모든 함수는 연속이고, 그 가운데 어느 두 함수 $f$, $g$를 잡아도 $f$는 $g$와 호모토픽이다.
:::

:::english
Topological spaces are as in the entry on topological spaces, continuity as in the entry on continuous maps between topological spaces, and the discrete and indiscrete topologies as in the entry on examples of topologies. The product set $X \times Y$ with its product topology and the projections are as in the entry on the product topology of two spaces, and the subspace topology as in the entry on the subspace topology. Paths (continuous paths) are as in the entry on paths in a topological space, and total disconnectedness as in the entry on totally disconnected spaces. The closed interval $[0, 1]$ is as in the entry on intervals and carries the subspace topology of the usual topology of $\mathbb{R}$. Below, $X$, $Y$, $W$, $Z$ are topological spaces, and a product set of two topological spaces such as $X \times [0, 1]$ carries the product topology.

**Homotopy.** Let $f, g : X \to Y$ be continuous. A function $F : X \times [0, 1] \to Y$ is a **homotopy from $f$ to $g$** exactly when both of the following hold.

- (i) $F$ is continuous.
- (ii) For every point $x$ of $X$, $F(x, 0) = f(x)$ and $F(x, 1) = g(x)$.

If there is a homotopy from $f$ to $g$, we say that $f$ is **homotopic** to $g$. For a homotopy $F$ and $t \in [0, 1]$, we write $F_t$ for the function $X \to Y$ whose value at $x \in X$ is $F(x, t)$.

**Null-homotopic.** A continuous function $f : X \to Y$ is **null-homotopic** exactly when there is a point $y_0$ of $Y$ such that $f$ is homotopic to the constant function $X \to Y$ all of whose values are $y_0$.

**On notation.** On this site $\simeq$ denotes homeomorphism. This site uses no symbol for "homotopic" and writes "$f$ is homotopic to $g$" in words.

The following hold. Below, $f, g : X \to Y$ are continuous.

1. (Slices and traces) Let $F$ be a homotopy from $f$ to $g$.
   - (i) For every $t \in [0, 1]$, $F_t : X \to Y$ is continuous. $F_0 = f$ and $F_1 = g$.
   - (ii) For every point $x$ of $X$, the function $[0, 1] \to Y$ whose value at $t \in [0, 1]$ is $F(x, t)$ is a path in $Y$ from $f(x)$ to $g(x)$.
2. (Constant homotopy) The function whose value at a point $(x, t)$ of $X \times [0, 1]$ is $f(x)$ is a homotopy from $f$ to $f$. Hence $f$ is homotopic to $f$.
3. (Composing on the left) If $h : Y \to W$ is continuous and $F$ is a homotopy from $f$ to $g$, then $h \circ F$ is a homotopy from $h \circ f$ to $h \circ g$. Hence if $f$ is homotopic to $g$, then $h \circ f$ is homotopic to $h \circ g$.
4. (Composing on the right) If $k : Z \to X$ is continuous and $F$ is a homotopy from $f$ to $g$, then the function whose value at a point $(z, t)$ of $Z \times [0, 1]$ is $F(k(z), t)$ is a homotopy from $f \circ k$ to $g \circ k$. Hence if $f$ is homotopic to $g$, then $f \circ k$ is homotopic to $g \circ k$.
5. (Homotopies inside a subspace) Give $A \subseteq Y$ the subspace topology, let $F : X \times [0, 1] \to Y$ be a function all of whose values lie in $A$, and suppose $F(x, 0) = f(x)$ and $F(x, 1) = g(x)$ for every point $x$ of $X$. Then all values of $f$ and $g$ lie in $A$, and the same sets $f$, $g$ regarded as functions from $X$ to $A$ are continuous. Moreover, $F$ is a homotopy from $f$ to $g$ exactly when the same set $F$, regarded as a function from $X \times [0, 1]$ to $A$, is a homotopy from $f$ regarded as a function into $A$ to $g$ regarded as a function into $A$.
6. (One-point domain) If $X = \{p\}$, then $f$ is homotopic to $g$ exactly when there is a path in $Y$ from $f(p)$ to $g(p)$.
7. (Empty domain) If $X = \emptyset$, then $\emptyset$ is the only function from $X$ to $Y$, and $\emptyset$ is a homotopy from $\emptyset$ to $\emptyset$. This function $\emptyset : \emptyset \to Y$ is null-homotopic exactly when $Y \ne \emptyset$.
8. (Totally disconnected codomain) If $Y$ is totally disconnected, then $f$ is homotopic to $g$ exactly when $f = g$. In particular this holds when $Y$ carries the discrete topology.
9. (Indiscrete codomain) If $Y$ carries the indiscrete topology, then every function from $X$ to $Y$ is continuous, and for any two such functions $f$, $g$, $f$ is homotopic to $g$.
:::

## 직관

호모토피는 연속함수 $f$를 시간에 따라 조금씩 바꾸어 $g$로 만드는 영화입니다. 시각 $t$의 장면이 연속함수 $F_t$이고, 시각 $0$의 장면은 $f$, 시각 $1$의 장면은 $g$입니다((1)의 (i)). 한 점 $x$에 눈을 고정하면 그 점의 상 $F(x, t)$가 $f(x)$에서 $g(x)$까지 걸어가는 연속 경로가 보입니다((1)의 (ii)).

정의에서 요구하는 것은 장면마다 연속인 것보다 강합니다. $F$가 $x$와 $t$를 함께 받는 함수로서 연속이어야 합니다. 장면마다 연속이어도 어느 순간 화면 전체가 갑자기 다른 장면으로 바뀌는 함수는 호모토피가 아닐 수 있습니다. 아래 반례가 그런 함수입니다(공역이 밀착위상이면 그런 함수도 호모토피라는 것이 (9)입니다).

(8)과 (9)는 두 극단입니다. 공역이 이산공간처럼 잘게 부서져 있으면 점의 자취가 움직일 수 없으므로 호모토피는 아무것도 바꾸지 못합니다. 공역이 밀착위상이면 어떤 함수든 연속이어서 한순간에 바꾸어도 호모토피가 됩니다. 호모토픽이라는 관계가 공간의 모양을 얼마나 잘 보는지는 공역의 위상에 달려 있습니다.

## 성질의 증명

:::proof
아래에서 "순서 (1)의 (iii)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이고, "곱으로 가는 함수 (4)의 (iv)"처럼 쓴 것은 [[maps-into-a-product]]의 번호이며, "부분공간 연속 (3)의 (i)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호이다. 식으로 정한 함수가 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에 의한다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 정의역이 같고 모든 점에서 값이 같다는 것으로 보인다. $X \times [0, 1]$의 두 사영을 $\pi_X : X \times [0, 1] \to X$, $\pi_I : X \times [0, 1] \to [0, 1]$로 쓰면, 곱으로 가는 함수 (1)의 (i)에 의해 둘은 연속이다.

**(1).** (i) 곱으로 가는 함수 (4)의 (iv)를 $X_1 = X$, $X_2 = [0, 1]$, $y_0 = t$로 쓰면 $x$를 $F(x, t)$로 보내는 함수 $F_t$는 연속이다. $X$의 모든 점 $x$에서 $F_0(x) = F(x, 0) = f(x)$이고 $F_1(x) = F(x, 1) = g(x)$이므로 $F_0 = f$, $F_1 = g$이다.

(ii) 같은 (4)의 (iv)를 $x_0 = x$로 쓰면 $t$를 $F(x, t)$로 보내는 함수 $[0, 1] \to Y$는 연속이고, 곧 [[continuous-path]]의 뜻으로 $Y$의 연속 경로이다. $0$과 $1$에서의 값은 $F(x, 0) = f(x)$와 $F(x, 1) = g(x)$이다.

**(2).** 진술의 함수는 $f \circ \pi_X$이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. 모든 $x$에서 $(f \circ \pi_X)(x, 0) = f(x) = (f \circ \pi_X)(x, 1)$이다.

**(3).** [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $h \circ F : X \times [0, 1] \to W$는 연속이고, $h \circ f$와 $h \circ g$도 연속이다. 모든 $x$에서 $(h \circ F)(x, 0) = h(f(x))$이고 $(h \circ F)(x, 1) = h(g(x))$이다.

**(4).** $Z \times [0, 1]$의 두 사영을 $\pi_Z$, $\pi'_I$로 쓰면 곱으로 가는 함수 (1)의 (i)에 의해 둘은 연속이고, 연속함수의 합성으로 $k \circ \pi_Z$도 연속이다. 곱으로 가는 함수 (4)의 (i)를 $g_1 = k \circ \pi_Z$, $g_2 = \pi'_I$로 쓰면, $(z, t)$에서의 값이 $(k(z), t)$인 함수 $\kappa : Z \times [0, 1] \to X \times [0, 1]$은 연속이다. 진술의 함수는 $F \circ \kappa$이므로 연속함수의 합성으로 연속이다. $f \circ k$와 $g \circ k$도 연속이고, 모든 $z \in Z$에서 $(F \circ \kappa)(z, 0) = F(k(z), 0) = f(k(z))$이고 $(F \circ \kappa)(z, 1) = g(k(z))$이다.

**(5).** $X$의 모든 점 $x$에서 $f(x) = F(x, 0)$과 $g(x) = F(x, 1)$은 $F$의 값이므로 $A$에 속한다. $f$와 $g$는 연속이므로 부분공간 연속 (3)의 (i)에 의해 $A$로의 함수로 본 것도 연속이다. 같은 부분공간 연속 (3)의 (i)에 의해 $F$가 연속인 것은 정확히 $F$를 $A$로의 함수로 본 것이 연속일 때이다. 호모토피의 조건 (ii)는 $F$, $f$, $g$의 값에 관한 것이고 값은 공역을 어떻게 밝히든 같으므로, 두 쪽에서 같은 조건이다.

**(6).** $X = \{p\}$라 하자. $f$에서 $g$로의 호모토피 $F$가 있으면 (1)의 (ii)에 의해 $t$를 $F(p, t)$로 보내는 함수가 $f(p)$에서 $g(p)$로 가는 연속 경로이다. 거꾸로 $\beta$가 $f(p)$에서 $g(p)$로 가는 $Y$의 연속 경로이면 $F = \beta \circ \pi_I : \{p\} \times [0, 1] \to Y$는 연속함수의 합성으로 연속이고, $F(p, 0) = \beta(0) = f(p)$, $F(p, 1) = \beta(1) = g(p)$이다. $X$의 점은 $p$뿐이므로 $F$는 $f$에서 $g$로의 호모토피이다.

**(7).** $X = \emptyset$이면 [[continuous-map]]의 (7)에 의해 $X$에서 $Y$로의 함수는 $\emptyset$ 하나뿐이고 연속이다. [[product-topology|두 공간의 곱위상]]의 (1)의 (b)에 의해 $X \times [0, 1] = \emptyset$이므로 같은 이유로 $\emptyset : X \times [0, 1] \to Y$는 연속이다. 호모토피의 조건 (ii)는 $X$의 점마다의 조건이고 $X$에 점이 없으므로 성립한다. 따라서 $\emptyset$은 $\emptyset$에서 $\emptyset$으로의 호모토피이다.

$Y \ne \emptyset$이면 $y_0 \in Y$가 있다. 모든 값이 $y_0$인 상수함수 $X \to Y$는 $X$에서 $Y$로의 함수이므로 $\emptyset$이고, 방금 본 것에 의해 $\emptyset$은 이것과 호모토픽이다. 따라서 $\emptyset : \emptyset \to Y$는 영호모토픽이다. $Y = \emptyset$이면 $Y$에 점 $y_0$이 없으므로 영호모토픽의 정의의 조건이 성립하지 않는다.

**(8).** $f = g$이면 (2)에 의해 $f$는 $g$와 호모토픽이다. 거꾸로 $F$가 $f$에서 $g$로의 호모토피이고 $x \in X$라 하자. (1)의 (ii)의 연속 경로를 $\beta$라 하면 [[continuous-path]]의 (6)에 의해 그 상 $\beta([0, 1])$은 $Y$의 연결 부분집합이고, $f(x) = \beta(0)$과 $g(x) = \beta(1)$을 원소로 갖는다. [[totally-disconnected-space]]의 (1)의 (b)에 의해 $f(x) = g(x)$이다. 모든 $x$에서 그러므로 $f = g$이다. $Y$에 이산위상을 주면 [[totally-disconnected-space]]의 (3)에 의해 $Y$는 완전 비연결이다.

**(9).** [[continuous-map]]의 (4)에 의해 밀착위상으로 들어가는 모든 함수는 연속이다. $f, g : X \to Y$가 함수라 하자. $(x, t) \in X \times [0, 1]$이라 하자. $t < 1$이 아니면 순서 (1)의 (iii)에 의해 $1 \le t$이고, $t \le 1$이므로 순서 (1)의 (ii)에 의해 $t = 1$이다. 순서 (1)의 (i)에 의해 $t < 1$과 $t = 1$은 함께 성립하지 않는다. $t < 1$일 때의 값을 $f(x)$, $t = 1$일 때의 값을 $g(x)$로 정한 함수 $F : X \times [0, 1] \to Y$는 함수이고, [[continuous-map]]의 (4)에 의해 연속이다. 순서 (5)의 (ii)에 의해 $0 < 1$이므로 $F(x, 0) = f(x)$이고, $F(x, 1) = g(x)$이다. 따라서 $F$는 $f$에서 $g$로의 호모토피이다.
:::

## 예시와 반례

:::example[두 점 공간으로 가는 함수]
$a \ne b$이고 $Y = \{a, b\}$라 하자. 한 점 공간 $X = \{p\}$에서 $Y$로의 함수는 값이 $a$인 것 $f$와 값이 $b$인 것 $g$ 둘이다.

- $Y$에 이산위상을 주면 (8)에 의해 $f$는 $g$와 호모토픽이 아니다. (6)의 말로 하면 $a$에서 $b$로 가는 연속 경로가 없다.
- $Y$에 밀착위상을 주면 (9)에 의해 $f$는 $g$와 호모토픽이다. 증명에서 만든 호모토피는 $t < 1$인 동안 $a$에 머물다가 $t = 1$에서 $b$로 옮겨 가는 함수이고, 밀착위상에서는 이 함수도 연속이다.

같은 두 집합 $X$, $Y$와 같은 두 함수인데도 공역의 위상에 따라 답이 달라진다.
:::

:::example[실수 위의 두 함수를 잇는 호모토피]
$X = Y = \mathbb{R}$에 보통 위상을 주고 $f(x) = x$, $g(x) = 0$이라 하자. $F(x, t) = (1 - t)x$로 정하면 $F$는 사영과 상수의 곱과 합으로 만든 함수여서 연속이고([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)), $F(x, 0) = x$, $F(x, 1) = 0$이다. 따라서 항등함수는 상수함수 $0$과 호모토픽이고, 항등함수는 영호모토픽이다. 시각 $t$의 장면 $F_t$는 실수 전체를 $1 - t$배로 줄이는 함수이고, 점 $x$의 자취는 $x$에서 $0$으로 곧게 가는 연속 경로이다. 이런 꼴의 호모토피를 이 단원의 다음 항목이 직선 호모토피라는 이름으로 일반적으로 다룬다.
:::

:::counterexample[시각마다 연속이지만 호모토피가 아닌 함수]
$X = \{p\}$이고 $Y = \{0, 1\}$에 보통 위상의 $\mathbb{R}$의 부분공간 위상을 주자. $t < 1$이면 $F(p, t) = 0$, $t = 1$이면 $F(p, 1) = 1$로 정한 함수 $F : \{p\} \times [0, 1] \to Y$를 보자. 모든 $t$에서 $F_t$는 한 점 공간에서 나가는 상수함수이므로 [[continuous-map]]의 (2)에 의해 연속이고, $F_0$의 값은 $0$, $F_1$의 값은 $1$이다.

그러나 $F$는 연속이 아니다. $Y \subseteq \mathbb{Z} \subseteq \mathbb{R}$이고 [[totally-disconnected-space]]의 (5)에 의해 $\mathbb{Z}$는 완전 비연결이므로, 같은 항목의 (4)와 [[subspace-topology]]의 (4)에 의해 $Y$도 완전 비연결이다. $F$가 연속이면 $F$는 값이 $0$인 함수에서 값이 $1$인 함수로의 호모토피가 되어, (8)에 의해 두 함수가 같아야 한다. 두 함수는 $p$에서의 값이 달라 같지 않으므로 $F$는 연속이 아니다. 따라서 장면 $F_t$가 모두 연속이어도 $F$가 호모토피라는 보장은 없다.
:::

## 확인 질문

:::check[$f$가 $g$와 호모토픽이면 $X$의 모든 점 $x$에서 $f(x)$에서 $g(x)$로 가는 연속 경로가 있는가? $X$가 한 점이면 거꾸로도 성립하는가?]
첫째는 성립한다. 호모토피 $F$가 있으면 (1)의 (ii)에 의해 $t$를 $F(x, t)$로 보내는 함수가 그런 연속 경로이다. $X$가 한 점 $p$이면 거꾸로도 성립하고, 이것이 (6)이다. 연속 경로 $\beta$를 그대로 시각을 따라 늘어놓은 $F(p, t) = \beta(t)$가 호모토피이다.
:::

:::check[공집합에서 공집합으로 가는 함수 $\emptyset : \emptyset \to \emptyset$은 영호모토픽인가?]
아니다. 영호모토픽은 공역의 점 $y_0$이 있어 상수함수와 호모토픽이라는 것인데, 공역이 공집합이어서 $y_0$이 없다. (7)에 의해 공역이 공집합이 아니면 $\emptyset : \emptyset \to Y$는 영호모토픽이다.
:::

:::check[$\mathbb{Z}$에 보통 위상의 $\mathbb{R}$의 부분공간 위상을 줄 때, 값이 $0$인 상수함수 $\mathbb{R} \to \mathbb{Z}$와 값이 $1$인 상수함수 $\mathbb{R} \to \mathbb{Z}$는 호모토픽인가?]
아니다. [[totally-disconnected-space]]의 (5)에 의해 $\mathbb{Z}$는 완전 비연결이므로 (8)에 의해 호모토픽인 두 함수는 같아야 하는데, 두 상수함수는 같지 않다.
:::

---
title: 호모토피 동치
title_en: Homotopy Equivalence
aliases: [호모토피 동치사상, 호모토피 역사상, homotopy inverse, homotopy equivalent]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 연속함수 f 에 반대 방향의 연속함수 g 가 있어 g ∘ f 와 f ∘ g 가 각각 항등함수와 호모토픽이면 f 를 호모토피 동치사상, g 를 그 호모토피 역사상이라 한다. 위상동형사상과 변형 수축의 포함함수는 호모토피 동치사상이고, 항등함수·역사상·합성에 대해 닫혀 있으며, 호모토픽한 사상으로 바꿔도 그대로이다. 호모토피 동치인 두 공간은 함께 공집합이고 함께 경로연결이다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, real-number-arithmetic, interval, standard-topology-on-reals, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, homeomorphism, path-connected-space, continuous-path, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, unit-circle-parametrization, homotopy-of-maps, homotopy-is-an-equivalence-relation, straight-line-homotopy, fundamental-group-of-convex-sets, retraction, deformation-retraction]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Proposition 1.6 뒤의 문단 (cc.tex:394–398, p. 3), Corollary 1.14 와 증명 (cc.tex:544–573, pp. 4–5), Example 1.9 (cc.tex:445–451, p. 3); 3절의 Theorem 3.7 의 증명 (cc.tex:1163–1168, p. 9); 7절의 Example 7.12 (cc.tex:2840–2842, p. 21)"
    checked: original
    note: "출처는 homotopy equivalence 라는 말을 Proposition 1.6 뒤의 문단에서 밑점을 가진 공간 사이의 것으로, Corollary 1.14 (1)에서 밑점을 지키지 않는(possibly unbased) 것으로 쓴다. Corollary 1.14 의 증명 첫 문장(cc.tex:555)이 'g 를 f 의 homotopy inverse 로 두어 gf ≃ 1_X, fg ≃ 1_Y 이게 한다'고 적는데, 이 항목의 정의는 이 문장의 두 조건을 정의로 둔 것이다. 출처의 ≃ 는 호모토픽이라는 뜻이고, 이 사이트에서 ≃ 는 위상동형이라는 뜻이므로 이 항목은 기호 없이 말로 쓴다. 출처 Example 7.12(cc.tex:2840–2842)는 X_m 이 중심 원으로 변형 수축되므로 그 원의 포함함수가 homotopy equivalence 라고 적고, (4)와 같은 발상이다. 예시 '원점을 뺀 평면과 원'의 수축사상 z/|z| 는 출처 Theorem 3.7 의 증명(cc.tex:1163–1168)이 합성에 쓰는 함수 ℂ − {0} → S¹ 과 같다. 반례 '한 점에서 실수 전체로'의 ℝ 과 {0} 은 출처 Example 1.9 가 ℝⁿ 이 {0} 을 deformation retract 로 가진다고 하는 것의 n = 1 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간과 연속은 [[topological-space]], [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 위상동형사상은 [[homeomorphism]]의 것이다. 호모토피와 호모토픽은 [[homotopy-of-maps]]의 것이고, 직선 호모토피는 [[straight-line-homotopy]]의 것이다. 변형 수축과 그것이 주는 수축사상은 [[deformation-retraction]]의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이다. 아래에서 $X$, $Y$, $Z$는 위상공간이고, 항등함수를 $i_X : X \to X$처럼 쓴다.

**호모토피 동치.** 연속함수 $f : X \to Y$가 **호모토피 동치사상**(homotopy equivalence)인 것은 정확히 연속함수 $g : Y \to X$가 있어 다음 두 조건이 모두 성립할 때이다.

- (i) $g \circ f$는 $i_X$와 호모토픽이다.
- (ii) $f \circ g$는 $i_Y$와 호모토픽이다.

이때 $g$를 $f$의 **호모토피 역사상**(homotopy inverse)이라 한다. $X$에서 $Y$로의 호모토피 동치사상이 있을 때 "$X$와 $Y$는 **호모토피 동치**이다(homotopy equivalent)"라 한다.

다음이 성립한다.

1. (위상동형사상) $f : X \to Y$가 위상동형사상이면 $f$는 호모토피 동치사상이고, 역함수 $f^{-1}$은 $f$의 호모토피 역사상이다. 따라서 $X$와 $Y$가 위상동형이면 $X$와 $Y$는 호모토피 동치이다.
2. (항등함수, 역사상, 합성)
   - (i) $i_X$는 호모토피 동치사상이고 $i_X$는 그 호모토피 역사상이다. 따라서 $X$와 $X$는 호모토피 동치이다.
   - (ii) $g$가 $f : X \to Y$의 호모토피 역사상이면 $g : Y \to X$는 호모토피 동치사상이고 $f$는 $g$의 호모토피 역사상이다. 따라서 $X$와 $Y$가 호모토피 동치이면 $Y$와 $X$는 호모토피 동치이다.
   - (iii) $f : X \to Y$와 $f' : Y \to Z$가 호모토피 동치사상이고 $g$, $g'$이 각각 그 호모토피 역사상이면, $f' \circ f : X \to Z$는 호모토피 동치사상이고 $g \circ g'$은 그 호모토피 역사상이다. 따라서 $X$와 $Y$가 호모토피 동치이고 $Y$와 $Z$가 호모토피 동치이면 $X$와 $Z$는 호모토피 동치이다.
3. (호모토픽한 사상과 호모토피 역사상) $f : X \to Y$가 호모토피 동치사상이고 $g$가 그 호모토피 역사상이라 하자.
   - (i) 연속함수 $f' : X \to Y$가 $f$와 호모토픽이면 $f'$도 호모토피 동치사상이고 $g$는 $f'$의 호모토피 역사상이다.
   - (ii) $g'$도 $f$의 호모토피 역사상이면 $g$는 $g'$과 호모토픽이다.
4. (변형 수축) $A \subseteq X$에 부분공간 위상을 주고, $X$가 $A$로 변형 수축된다고 하자. $H$를 $X$에서 $A$로의 변형 수축, $r : X \to A$를 $H$가 주는 수축사상, $j : A \to X$를 포함함수라 하면, $j$와 $r$은 호모토피 동치사상이고 서로의 호모토피 역사상이다. 따라서 $X$와 $A$는 호모토피 동치이다.
5. (공집합) $X$와 $Y$가 호모토피 동치이면, $X = \emptyset$인 것은 정확히 $Y = \emptyset$일 때이다.
6. (경로연결) $X$와 $Y$가 호모토피 동치이면, $X$가 경로연결 공간인 것은 정확히 $Y$가 경로연결 공간일 때이다.
:::

:::english
Topological spaces and continuity are as in the corresponding entries, and homeomorphisms as in the entry on homeomorphisms. Homotopies and homotopic maps are as in the entry on homotopies of maps, and straight-line homotopies as in the corresponding entry. Deformation retractions and the retractions they give are as in the entry on deformation retractions. Path-connected spaces are as in the corresponding entry. Below, $X$, $Y$, $Z$ are topological spaces, and identity maps are written $i_X : X \to X$.

**Homotopy equivalence.** A continuous function $f : X \to Y$ is a **homotopy equivalence** exactly when there is a continuous function $g : Y \to X$ such that both of the following hold.

- (i) $g \circ f$ is homotopic to $i_X$.
- (ii) $f \circ g$ is homotopic to $i_Y$.

Such a $g$ is called a **homotopy inverse** of $f$. When there is a homotopy equivalence from $X$ to $Y$, we say that $X$ and $Y$ are **homotopy equivalent**.

The following hold.

1. (Homeomorphisms) If $f : X \to Y$ is a homeomorphism, then $f$ is a homotopy equivalence and the inverse function $f^{-1}$ is a homotopy inverse of $f$. Hence if $X$ and $Y$ are homeomorphic, then $X$ and $Y$ are homotopy equivalent.
2. (Identity, inverses, composition)
   - (i) $i_X$ is a homotopy equivalence and $i_X$ is a homotopy inverse of it. Hence $X$ and $X$ are homotopy equivalent.
   - (ii) If $g$ is a homotopy inverse of $f : X \to Y$, then $g : Y \to X$ is a homotopy equivalence and $f$ is a homotopy inverse of $g$. Hence if $X$ and $Y$ are homotopy equivalent, then $Y$ and $X$ are homotopy equivalent.
   - (iii) If $f : X \to Y$ and $f' : Y \to Z$ are homotopy equivalences with homotopy inverses $g$ and $g'$ respectively, then $f' \circ f : X \to Z$ is a homotopy equivalence and $g \circ g'$ is a homotopy inverse of it. Hence if $X$ and $Y$ are homotopy equivalent and $Y$ and $Z$ are homotopy equivalent, then $X$ and $Z$ are homotopy equivalent.
3. (Homotopic maps and homotopy inverses) Let $f : X \to Y$ be a homotopy equivalence and $g$ a homotopy inverse of it.
   - (i) If a continuous function $f' : X \to Y$ is homotopic to $f$, then $f'$ is also a homotopy equivalence and $g$ is a homotopy inverse of $f'$.
   - (ii) If $g'$ is also a homotopy inverse of $f$, then $g$ is homotopic to $g'$.
4. (Deformation retractions) Give $A \subseteq X$ the subspace topology and suppose $X$ deformation retracts onto $A$. If $H$ is a deformation retraction of $X$ onto $A$, $r : X \to A$ the retraction given by $H$, and $j : A \to X$ the inclusion map, then $j$ and $r$ are homotopy equivalences and each is a homotopy inverse of the other. Hence $X$ and $A$ are homotopy equivalent.
5. (The empty set) If $X$ and $Y$ are homotopy equivalent, then $X = \emptyset$ exactly when $Y = \emptyset$.
6. (Path-connectedness) If $X$ and $Y$ are homotopy equivalent, then $X$ is path-connected exactly when $Y$ is path-connected.
:::

## 직관

위상동형사상 $f$는 되돌리는 함수 $g$가 있어 $g \circ f$와 $f \circ g$가 항등함수와 **같은** 것이었습니다. 호모토피 동치사상은 이 "같다"를 "호모토픽하다", 곧 연속으로 움직여 서로 바꿀 수 있다로 느슨하게 한 것입니다. $f$로 갔다가 $g$로 돌아오면 모든 점이 제자리로 오지는 않지만, 제자리로 끌어다 놓는 연속인 움직임이 있다는 뜻입니다.

이렇게 느슨하게 하면 크기가 다른 공간도 같은 것으로 묶입니다. 실수 전체 $\mathbb{R}$과 한 점 $\{0\}$은 원소의 개수부터 달라 위상동형이 아니지만, $\mathbb{R}$을 $0$으로 줄여 가는 직선 호모토피가 있어서 호모토피 동치입니다(아래 반례). 변형 수축이 있으면 포함함수와 수축사상이 서로의 호모토피 역사상이 되고, 그것이 (4)입니다.

(2)의 세 성질은 반사, 대칭, 추이의 꼴입니다. 추이에서 쓰이는 것은 호모토픽한 사상끼리 합성해도 호모토픽하다는 사실([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (6))입니다.

(3)의 (i)이 말하듯 호모토피 동치인지는 $f$를 호모토픽한 사상으로 바꿔도 달라지지 않습니다. 그래서 $\mathbb{R}$에서 $\mathbb{R}$로의 연속함수는 단사가 아니어도 모두 호모토피 동치사상입니다(아래 확인 질문). 호모토피 동치사상이 단사이거나 전사일 필요는 없습니다.

## 성질의 증명

:::proof
아래에서 "호모토피 (2)"처럼 쓴 것은 [[homotopy-of-maps]]의 번호이고, "동치 (3)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 번호이다. 동치 (3)의 (i), (ii), (iii)에 의해 $X$에서 $Y$로의 연속함수 사이에서 "호모토픽하다"는 반사적이고 대칭적이며 추이적이므로, 아래에서는 두 연속함수가 서로 호모토픽하다고 말한다. 연속함수의 합성이 연속인 것은 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)이다. 동치 (6)의 특별한 경우로, $u_0$이 $u_1$과 호모토픽하면 $v \circ u_0 \circ w$는 $v \circ u_1 \circ w$와 호모토픽하다(연속함수 $v$, $w$에 동치 (3)의 (i)과 동치 (6)을 두 번 쓴다). 이것을 "합성 보조"라 부른다.

**(1).** [[homeomorphism]]의 (3)의 (ii)에 의해 $f^{-1}$은 위상동형사상이므로 연속이고, [[inverse-function|역관계와 역함수]]에 의해 $f^{-1} \circ f = i_X$, $f \circ f^{-1} = i_Y$이다. 호모토피 (2)에 의해 $i_X$는 $i_X$와, $i_Y$는 $i_Y$와 호모토픽하다.

**(2).** (i) $i_X$는 [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 연속이고 $i_X \circ i_X = i_X$이므로 호모토피 (2)에 의해 (i), (ii)가 성립한다.

(ii) 정의의 두 조건은 $f$와 $g$의 자리를 바꾸어도 같은 두 조건이다.

(iii) $g \circ g' : Z \to X$는 연속이다. 합성 보조에서 $u_0 = g' \circ f'$, $u_1 = i_Y$, $v = g$, $w = f$로 두면 $(g \circ g') \circ (f' \circ f) = g \circ (g' \circ f') \circ f$는 $g \circ i_Y \circ f = g \circ f$와 호모토픽하고, $g \circ f$는 $i_X$와 호모토픽하므로 동치 (3)의 (iii)에 의해 $(g \circ g') \circ (f' \circ f)$는 $i_X$와 호모토픽하다. 같은 방법으로 $u_0 = f \circ g$, $u_1 = i_Y$, $v = f'$, $w = g'$로 두면 $(f' \circ f) \circ (g \circ g')$은 $f' \circ g'$과 호모토픽하고, 그것은 $i_Z$와 호모토픽하다.

**(3).** (i) $f'$이 $f$와 호모토픽하므로 합성 보조에 의해 $g \circ f'$은 $g \circ f$와, $f' \circ g$는 $f \circ g$와 호모토픽하다. 동치 (3)의 (iii)에 의해 $g \circ f'$은 $i_X$와, $f' \circ g$는 $i_Y$와 호모토픽하다.

(ii) 합성 보조와 동치 (3)의 (iii)을 차례로 쓰면 $g = g \circ i_Y$는 $g \circ (f \circ g')$과 호모토픽하고, $g \circ (f \circ g') = (g \circ f) \circ g'$은 $i_X \circ g' = g'$과 호모토픽하다.

**(4).** [[deformation-retraction]]의 (1)의 (a)에 의해 $r$은 수축사상이므로 연속이고 $r \circ j = i_A$이다([[retraction]]의 (1)). [[subspace-and-continuity]]의 (1)의 (i)에 의해 $j$는 연속이다. $r \circ j = i_A$는 호모토피 (2)에 의해 $i_A$와 호모토픽하고, 같은 (1)의 (a)에 의해 $j \circ r$은 $i_X$와 호모토픽하다. 따라서 $r$은 $j$의 호모토피 역사상이고, (2)의 (ii)에 의해 $j$도 $r$의 호모토피 역사상이다.

**(5).** $f : X \to Y$를 호모토피 동치사상, $g$를 그 호모토피 역사상이라 하자. $X = \emptyset$이고 $Y$에 점 $y$가 있다면 $g(y) \in X$여야 하므로 모순이다. 따라서 $X = \emptyset$이면 $Y = \emptyset$이다. $Y = \emptyset$이고 $X$에 점 $x$가 있다면 $f(x) \in Y$여야 하므로 모순이다.

**(6).** (2)의 (ii)에 의해 한 방향만 보이면 된다. $f : X \to Y$를 호모토피 동치사상, $g$를 그 호모토피 역사상이라 하고 $X$가 경로연결 공간이라 하자. $Y = \emptyset$이면 [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 $Y$는 경로연결 공간이다. $Y \ne \emptyset$이면 $Y$의 점 $y_0$을 하나 두자. 동치 (3)의 (ii)에 의해 $i_Y$에서 $f \circ g$로의 호모토피 $F$가 있다. $y \in Y$라 하자.

- 호모토피 (1)의 (ii)에 의해 $t$를 $F(y, t)$로 보내는 함수 $\alpha_y$는 $y$에서 $f(g(y))$로 가는 $Y$의 연속 경로이다.
- $X$는 경로연결 공간이므로 $g(y)$에서 $g(y_0)$으로 가는 $X$의 연속 경로 $\delta$가 있고, [[continuous-path]]의 (4)에 의해 $f \circ \delta$는 $f(g(y))$에서 $f(g(y_0))$으로 가는 $Y$의 연속 경로이다.
- 같은 까닭으로 $\alpha_{y_0}$은 $y_0$에서 $f(g(y_0))$으로 가는 연속 경로이고, [[continuous-path]]의 (2)에 의해 그것을 거꾸로 가는 $\alpha_{y_0}^-$는 $f(g(y_0))$에서 $y_0$으로 간다.

[[continuous-path]]의 (3)에 의해 이 셋을 차례로 이은 $(\alpha_y \ast (f \circ \delta)) \ast \alpha_{y_0}^-$는 $y$에서 $y_0$으로 가는 연속 경로이고, 그것을 거꾸로 가는 연속 경로는 $y_0$에서 $y$로 간다. $y$는 $Y$의 아무 점이었으므로 [[path-connected-space|경로연결 공간]]의 (2)에 의해 $Y$는 경로연결 공간이다.
:::

## 예시와 반례

:::example[원점을 뺀 평면과 원]
$\mathbb{C} - \{0\}$과 원 $\mathbb{T}$에 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상의 부분공간 위상을 준다. [[deformation-retraction]]의 (4)의 (iii)에 의해 $\mathbb{C} - \{0\}$은 $\mathbb{T}$로 변형 수축되고 그 변형 수축이 주는 수축사상은 $r(z) = z/|z|$이다. (4)에 의해 포함함수 $j : \mathbb{T} \to \mathbb{C} - \{0\}$과 $r$은 서로의 호모토피 역사상인 호모토피 동치사상이고, $\mathbb{C} - \{0\}$과 $\mathbb{T}$는 호모토피 동치이다.

$r \circ j$는 $\mathbb{T}$ 위의 항등함수이다. $j \circ r$은 $\mathbb{C} - \{0\}$의 항등함수가 아니다. 예컨대 $(j \circ r)(2) = 1$이다. 그래도 두 함수는 [[deformation-retraction]]의 (4)의 (iii)의 $H(z, t) = (1 - t)z + t\,z/|z|$로 호모토픽하다.
:::

:::counterexample[한 점에서 실수 전체로]
$\{0\} \subseteq \mathbb{R}$에 $\mathbb{R}$의 보통 위상의 부분공간 위상을 주고, 포함함수 $j : \{0\} \to \mathbb{R}$을 보자. $\mathbb{R}$의 모든 점 $z$와 $t \in [0, 1]$에서 $(1 - t)z + t \cdot 0 = (1 - t)z \in \mathbb{R}$이므로 $0$은 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)의 조건을 만족하고, [[deformation-retraction]]의 (4)의 (ii)에 의해 $\mathbb{R}$은 $\{0\}$으로 변형 수축된다. (4)에 의해 $j$는 호모토피 동치사상이다.

그러나 $j$는 전사가 아니므로([[injective-surjective-bijective|단사·전사·전단사]]) 전단사가 아니고, 위상동형사상이 아니다. 더욱이 $\{0\}$과 $\mathbb{R}$ 사이에는 전단사가 없으므로 위상동형사상이 하나도 없다. 따라서 (1)의 거꾸로, 곧 "호모토피 동치이면 위상동형이다"는 이 두 공간에서 성립하지 않는다.
:::

:::counterexample[이산위상을 준 두 점과 한 점]
$D = \{0, 1\}$에 이산위상을 주고 $P = \{0\}$이라 하자. [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 $P$는 경로연결 공간이고, 같은 (4)의 (iii)에 의해 $D$는 경로연결 공간이 아니다. (6)에 의해 $D$와 $P$는 호모토피 동치가 아니다.
:::

## 확인 질문

:::check[$X = \emptyset$이고 $Y$가 한 점 공간이면 $X$와 $Y$는 호모토피 동치인가?]
아니다. $X = \emptyset$이지만 $Y \ne \emptyset$이므로 (5)에 어긋난다. 실제로 $X$에서 $Y$로의 함수 $\emptyset$은 있지만, $Y$에서 $X$로의 함수는 하나도 없어서 호모토피 역사상이 될 후보가 없다.
:::

:::check[$x$에서의 값이 $x^2$인 함수 $f : \mathbb{R} \to \mathbb{R}$은 호모토피 동치사상인가?]
그렇다. $\mathbb{R}$에 보통 위상을 준다. $\mathbb{R}$에서 $\mathbb{R}$로의 연속함수 $u$, $v$는 언제나 호모토픽하다. 모든 $x$와 $t$에서 $(1 - t)u(x) + t\,v(x) \in \mathbb{R}$이므로 [[straight-line-homotopy]]의 (2)의 직선 호모토피가 있기 때문이다. $g = i_{\mathbb{R}}$로 두면 $g \circ f = f$와 $f \circ g = f$가 모두 $i_{\mathbb{R}}$과 호모토픽하므로 $i_{\mathbb{R}}$이 $f$의 호모토피 역사상이다. $f(1) = f(-1)$이므로 $f$는 단사가 아니고, $f(x) = -1$인 $x$가 없으므로 전사도 아니다.
:::

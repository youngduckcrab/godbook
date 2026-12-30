---
title: 경계에서 온 사상의 법 2 차수
title_en: "Degree Modulo 2 of Maps Extending over a Manifold with Boundary"
aliases: ["경계에서 온 사상의 차수", "법 2 차수와 늘리기", "boundary theorem for the mod 2 degree"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "55M25"]
level: undergrad
summary: "콤팩트 다양체의 경계에서 정의된 매끄러운 사상이 다양체 전체로 매끄럽게 늘어나면 그 법 2 차수는 0 이다. 따라서 법 2 차수가 1 인 사상은 늘릴 수 없고, 경계가 두 조각이면 두 조각에서의 법 2 차수가 같다."
requires: [manifold-with-boundary, mod-2-degree, sard-theorem-for-manifolds, smooth-homotopy, smooth-approximation-on-compact-sets, smooth-map-on-a-subset, closed-subset-of-compact, unit-sphere-in-rn, smooth-manifold-examples, sphere-is-simply-connected, winding-number]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.5, Lemma 2.5.3, p. 28–29"
    checked: original
    note: "출처는 경계에서 온 사상이 콤팩트 다양체 전체로 늘어나면 부분다양체와의 법 2 교차수가 0 이라는 것을 보인다. (1)은 부분다양체가 한 점이고 차원이 같은 경우이다. (2)는 그 대우이고, 증명의 첫머리가 경계의 사상이 늘어나면 교차수가 0 이라는 말로 보조정리를 고쳐 적는다. (3)은 (1)을 두 조각의 합에 쓴 것이고, (4)는 연속인 연장을 매끄러운 연장으로 바꾸는 단계를 더한 것이다."
  - ref: benedetti-differential-topology
    loc: "§12.5, p. 218–219"
    checked: original
    note: "차수의 성질 가운데 보르디즘으로 이어진 두 사상의 차수가 같다는 것을 적는다. 계수환이 ℤ/2ℤ 이면 (3)과 같은 내용이다. 출처는 호모토피 불변을 넓힌 것으로 적고, 이 항목은 1차원 다양체의 경계점을 센 (1)에서 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체와 $\operatorname{bdry} W$는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 법 2 차수 $\deg_2$는 [[mod-2-degree|법 2 차수]], $\mathbb{S}^m$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $m$은 $0$ 이상인 정수이고, $W$는 어떤 $\mathbb{R}^N$ 안의 경계가 있는 콤팩트 $m + 1$차원 다양체이며, $P$는 공집합이 아닌 연결 $m$차원 다양체이다. $B = \operatorname{bdry} W$로 쓴다. $B$는 콤팩트 $m$차원 다양체이고 공집합이어도 된다. 다음이 성립한다.

1. (경계에서 온 사상) $F : W \to P$가 매끄러우면 $\deg_2(F|_B) = 0$이다.
2. (늘릴 수 없는 사상) $f : B \to P$가 매끄럽고 $\deg_2 f = 1$이면, $F|_B = f$인 매끄러운 $F : W \to P$는 없다.
3. (경계가 두 조각일 때) $B_1$, $B_2$가 $B$에서 닫힌집합이고 $B_1 \cap B_2 = \emptyset$, $B_1 \cup B_2 = B$라 하자. $F : W \to P$가 매끄러우면 $\deg_2(F|_{B_1}) = \deg_2(F|_{B_2})$이다.
4. (구면으로 가는 연속함수) $m \ge 1$이고 $f : B \to \mathbb{S}^m$이 매끄러우며 $\deg_2 f = 1$이면, $F|_B = f$인 연속함수 $F : W \to \mathbb{S}^m$도 없다.
:::

:::english
Let $m \ge 0$, let $W$ be a compact $(m+1)$-dimensional manifold with boundary in some $\mathbb{R}^N$, and let $P$ be a nonempty connected $m$-dimensional manifold. Put $B = \operatorname{bdry} W$, a compact $m$-dimensional manifold which may be empty.

1. If $F : W \to P$ is smooth, then $\deg_2(F|_B) = 0$.
2. If $f : B \to P$ is smooth and $\deg_2 f = 1$, then there is no smooth $F : W \to P$ with $F|_B = f$.
3. Let $B_1$, $B_2$ be closed in $B$ with $B_1 \cap B_2 = \emptyset$ and $B_1 \cup B_2 = B$. If $F : W \to P$ is smooth, then $\deg_2(F|_{B_1}) = \deg_2(F|_{B_2})$.
4. If $m \ge 1$ and $f : B \to \mathbb{S}^m$ is smooth with $\deg_2 f = 1$, then there is not even a continuous $F : W \to \mathbb{S}^m$ with $F|_B = f$.
:::

## 직관

$W$가 원판이고 $P$가 원이라 합시다. 원판의 테두리에서 원으로 가는 사상이 원판 안쪽까지 늘어난다면, 원의 점 $y$로 가는 원판의 점들은 끈을 이룹니다. 끈의 끝은 테두리에만 있고 둘씩 짝을 이루므로, 테두리에서 $y$로 가는 점은 짝수 개입니다. 거꾸로 테두리에서 센 수가 홀수이면 안쪽을 채울 방법이 없습니다.

(1)은 이 관찰을 그대로 적은 것이고, (2)는 같은 말을 뒤집은 것입니다. 늘릴 수 없다는 것을 증명하고 싶을 때 모든 연장을 살펴볼 필요 없이 테두리에서 점만 세면 됩니다. $P = B$이고 $B$가 연결일 때 $f$를 항등사상으로 잡으면, [[no-smooth-retraction-onto-the-boundary|경계로의 매끄러운 수축사상은 없다]]의 (1)이 다시 나옵니다. 항등사상의 법 2 차수가 $1$이기 때문입니다. 그 항목은 $B$가 연결이 아닌 경우도 다룹니다.

(3)은 $W$를 한 조각에서 다른 조각으로 가는 다리로 봅니다. 매끄러운 호모토피의 $Z_M$이 그런 다리의 한 예이고, (3)은 다리가 $M \times [0, 1]$ 꼴이 아니어도 양쪽의 법 2 차수가 같다고 말합니다.

## 증명

:::idea
$F|_B$의 정칙값을 하나 잡고 [[mod-2-degree|법 2 차수]]의 (1)을 쓴다. $W$가 콤팩트이므로 역상은 저절로 콤팩트이다. (4)는 연속인 연장을 매끄럽게 근사하고 노름으로 나누어 매끄러운 사상으로 바꾼다.
:::

:::hint
(4)에서 근사한 사상은 $B$에서 $f$와 정확히 같지는 않다. 그래도 법 2 차수가 $f$와 같은 까닭은 무엇인가?
:::

:::proof
$W$가 콤팩트이므로 $B$는 콤팩트 $m$차원 다양체이다([[manifold-with-boundary|경계가 있는 다양체]]의 (2)의 (i)).

**(1).** [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $F|_B$의 정칙값 $y \in P$가 있다. $F^{-1}(y)$는 콤팩트 집합 $W$의 닫힌 부분집합이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)). [[mod-2-degree|법 2 차수]]의 (1)에 의해 $\#(F|_B)^{-1}(y)$는 짝수이고, 곧 $\deg_2(F|_B) = 0$이다.

**(2).** 그런 $F$가 있으면 (1)에 의해 $\deg_2 f = 0$이다.

**(3).** $B_1$과 $B_2$는 서로의 $B$에서의 여집합이므로 $B$에서 열려 있기도 하다. 법 2 차수의 (8)과 (1)에 의해 $\deg_2(F|_{B_1}) + \deg_2(F|_{B_2})$는 짝수이다. 두 항은 $0$이나 $1$이므로 같다.

**(4).** $F|_B = f$인 연속함수 $F : W \to \mathbb{S}^m$이 있다고 하자. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해 모든 $x \in W$에서 $\lVert G(x) - F(x) \rVert < 1$인 매끄러운 $G : W \to \mathbb{R}^{m+1}$이 있다. $\lVert F(x) \rVert = 1$이므로 $G(x)$는 영벡터가 아니다. 노름으로 나누는 함수 $\rho$는 매끄러우므로([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)) $\rho \circ G : W \to \mathbb{S}^m$은 매끄럽다. $\mathbb{S}^m$은 $m$차원 다양체이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) $m \ge 1$이므로 연결이다([[sphere-is-simply-connected|구면의 단일연결]]의 (1)). (1)에 의해 $\deg_2(\rho \circ G|_B) = 0$이다.

한편 모든 $x \in B$에서 $\lVert G(x) - f(x) \rVert < 1$이므로 매끄러운 호모토피의 (4)의 (iii)에 의해 $\rho \circ G|_B$는 $f$와 호모토픽이다. 법 2 차수의 (4)에 의해 $\deg_2(\rho \circ G|_B) = \deg_2 f = 1$이므로 모순이다.
:::

## 예시와 반례

:::example[원판의 테두리]
$W = C(0, 1) \subseteq \mathbb{R}^2$이고 $B = \mathbb{S}^1$이라 합시다. 원을 홀수 번 도는 사상 $\mathbb{S}^1 \to \mathbb{S}^1$은 법 2 차수가 $1$이므로 원판 전체에서 $\mathbb{S}^1$로 가는 연속함수로 늘릴 수 없습니다. 원을 두 번 도는 사상은 법 2 차수가 $0$이어서 (2)와 (4)가 아무 말도 하지 않습니다. 이 사상도 늘릴 수 없지만 그것을 보려면 [[winding-number|감는 수]]처럼 도는 횟수를 정수로 세는 도구가 필요합니다.
:::

:::example[구멍이 하나 있는 원판]
$W = \{x \in \mathbb{R}^2 : 1 \le \lVert x \rVert \le 2\}$의 경계는 반지름이 $1$인 원 $B_1$과 반지름이 $2$인 원 $B_2$입니다. $F(x) = \lVert x \rVert^{-1}x$는 $W$에서 $\mathbb{S}^1$로 가는 매끄러운 사상이고, 두 원에서의 제한은 각각 미분동형이므로 법 2 차수는 둘 다 $1$입니다. 더하면 짝수이므로 (1)에도 맞습니다.
:::

:::counterexample[콤팩트가 아닌 W 에서는 늘어나기도 한다]
위의 $W$ 대신 $W' = \{x \in \mathbb{R}^2 : \lVert x \rVert \ge 1\}$을 잡으면 경계는 $\mathbb{S}^1$이고, 같은 식의 $F$는 항등사상 $\mathbb{S}^1 \to \mathbb{S}^1$을 $W'$으로 늘린 것입니다. 항등사상의 법 2 차수는 $1$입니다. $y \in \mathbb{S}^1$로 가는 점들은 $y$에서 시작해 끝없이 나아가는 반직선이고 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[$m = 0$일 때 (1)은 어떤 말이 되는가?]
$P$는 한 점이고 $W$는 콤팩트 $1$차원 다양체입니다. $F|_B$의 법 2 차수는 $B$의 원소의 개수의 짝홀이므로, (1)은 콤팩트 $1$차원 다양체의 경계점이 짝수 개라는 말입니다. 증명이 기대고 있는 바로 그 사실입니다.
:::

:::check[$\deg_2 f = 0$이면 $f$는 $W$로 늘어나는가?]
그렇다고 말할 수 없습니다. 법 2 차수가 $0$이라는 것은 늘어나기 위해 필요한 조건일 뿐입니다. 원판의 테두리를 두 번 도는 사상이 그런 예입니다.
:::

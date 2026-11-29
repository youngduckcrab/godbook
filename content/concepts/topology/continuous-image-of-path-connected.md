---
title: 경로연결 집합의 연속 상
title_en: Continuous Images of Path-Connected Sets
aliases: [경로연결 공간의 연속 상, 연속함수는 경로연결을 보존한다, continuous image of a path-connected space]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 경로연결 공간에서 나가는 연속함수의 상은 경로연결 부분집합이고, 경로연결 부분집합의 상도 경로연결 부분집합이다. 그래서 경로연결은 위상동형으로 보존되고 더 거친 위상으로 물려진다.
requires: [set, subset, function, image-and-preimage, preimage-and-set-operations, adding-or-removing-an-element, topological-space, subspace-topology, comparing-topologies, continuous-map, homeomorphism, subspace-and-continuity, connected-space, connected-subsets-of-reals, continuous-path, path-connected-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Theorem images-of-connected (content/connectedness.tex:79–85); Paths and path-connectedness 절 (149–200); Connected components and path-connected components 절의 Remark (282–284)"
    checked: original
    note: "(1)과 (2)는 출처 Theorem images-of-connected(79–85: 연결공간의 연속 상은 연결)의 경로연결판이다. 출처의 경로 절(149–200)과 성분 절(203–284)에서 image, continuous, homeomorph 로 찾았을 때 경로연결판은 명제로 적혀 있지 않았고, 연습문제 Set #2 와 Set #4(exercises.tex:73–94, 141–160)를 처음부터 읽은 범위에서도 같은 물음은 없었다. 다만 출처 Remark(282–284)는 경로 성분 전체의 집합 π₀(X) 의 원소의 개수가 위상 불변량이라고 증명 없이 적고, 공집합이 아닌 공간이 경로연결인 것은 경로 성분이 하나일 때이므로 (3)의 첫 문장은 그 Remark 의 한 경우와 같은 내용이다. 증명은 이 사이트가 썼다. 연속 경로에 연속함수를 합성하는 것은 continuous-path 의 (4)를 쓴다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이고, "거칠다"는 [[comparing-topologies]]의 것이다. 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 부분집합에는 부분공간 위상을 준다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고 $f : X \to Y$는 함수이다.

1. (연속 상) $f$가 연속이고 $X$가 경로연결 공간이면 상 $f(X)$는 $Y$의 경로연결 부분집합이다. $f$가 전사일 필요는 없다. $f$가 전사이기도 하면 $Y$는 경로연결 공간이다.
2. (경로연결 부분집합의 상) $f$가 연속이고 $A$가 $X$의 경로연결 부분집합이면 $f(A)$는 $Y$의 경로연결 부분집합이다.
3. (위상동형) $f : X \to Y$가 위상동형사상이면, $X$가 경로연결 공간인 것은 정확히 $Y$가 경로연결 공간일 때이다. 또 $A \subseteq X$가 $X$의 경로연결 부분집합인 것은 정확히 $f(A)$가 $Y$의 경로연결 부분집합일 때이다.
4. (더 거친 위상) $\mathcal{T}'$이 $X$ 위의 위상이고 $\mathcal{T}_X \subseteq \mathcal{T}'$이라 하자. $(X, \mathcal{T}')$가 경로연결 공간이면 $(X, \mathcal{T}_X)$도 경로연결 공간이다.
:::

:::english
Topological spaces and open sets are as in the entry on topological spaces, continuity as in the entry on continuous maps between topological spaces, homeomorphisms and $\simeq$ as in the entry on homeomorphisms, and "coarser" as in the entry on comparing topologies. Paths are as in the entry on paths, and path-connected spaces and path-connected subsets as in the entry on path-connected spaces. Subsets carry the subspace topology. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces and $f : X \to Y$ is a function.

1. (Continuous images) If $f$ is continuous and $X$ is a path-connected space, then the image $f(X)$ is a path-connected subset of $Y$. $f$ need not be surjective. If $f$ is also surjective, then $Y$ is a path-connected space.
2. (Images of path-connected subsets) If $f$ is continuous and $A$ is a path-connected subset of $X$, then $f(A)$ is a path-connected subset of $Y$.
3. (Homeomorphisms) If $f : X \to Y$ is a homeomorphism, then $X$ is a path-connected space exactly when $Y$ is a path-connected space. Moreover, $A \subseteq X$ is a path-connected subset of $X$ exactly when $f(A)$ is a path-connected subset of $Y$.
4. (Coarser topologies) Let $\mathcal{T}'$ be a topology on $X$ with $\mathcal{T}_X \subseteq \mathcal{T}'$. If $(X, \mathcal{T}')$ is a path-connected space, then so is $(X, \mathcal{T}_X)$.
:::

## 직관

$X$ 안에서 $x$와 $x'$를 잇는 연속 경로가 있으면, 그 길을 연속함수 $f$로 옮긴 것은 $f(x)$와 $f(x')$를 잇는 $Y$의 연속 경로이고 그 길은 $f(X)$를 벗어나지 않습니다. 상 $f(X)$의 두 점은 모두 이런 꼴이므로 $f(X)$는 경로연결입니다. 비유하자면 끈으로 이어진 구슬들을 늘이거나 겹쳐 놓아도(연속) 끈이 끊어지지 않으니 구슬들은 여전히 이어져 있습니다. "끈"이 연속 경로에, "끊어지지 않는다"가 연속인 함수와의 합성이 다시 연속이라는 것에 맞습니다.

연결공간의 연속 상([[continuous-image-of-connected|연결공간의 연속 상]])은 분리를 역상으로 당기는 대우로 증명했지만, 경로연결은 "있다"는 꼴의 성질이어서 연속 경로를 앞으로 밀어 직접 만듭니다.

## 증명

:::idea
$f(X)$의 두 점 $f(x)$, $f(x')$에 대하여 $x$에서 $x'$로 가는 연속 경로 $\gamma$를 잡으면 $f \circ \gamma$가 $f(x)$에서 $f(x')$로 가고 상이 $f(X)$에 든다.
:::

:::hint
[[continuous-path]]의 (4)는 $f \circ \gamma$가 연속 경로이고 그 상이 $f(\gamma([0, 1]))$이라고 말합니다. 이 상이 $f(X)$에 드는 까닭을 확인하세요.
:::

:::hint
(3)은 (2)를 $f$와 역함수 $f^{-1}$에 쓰고, (4)는 항등함수에 (1)을 씁니다.
:::

:::proof
아래에서 "경로연결 (1)"처럼 쓴 것은 [[path-connected-space]]의 번호이고, "경로 (4)"처럼 쓴 것은 [[continuous-path]]의 번호이다.

**(1).** $u$, $v$를 $f(X)$의 점이라 하자. 상의 정의에 의해 $f(x) = u$인 $x \in X$와 $f(x') = v$인 $x' \in X$가 있다. $X$가 경로연결이므로 $x$에서 $x'$로 가는 $X$의 연속 경로 $\gamma$가 있다. 경로 (4)에 의해 $f \circ \gamma$는 $u$에서 $v$로 가는 $Y$의 연속 경로이고 그 상은 $f(\gamma([0, 1]))$이다. $\gamma([0, 1]) \subseteq X$이므로 [[preimage-and-set-operations]]의 (7)에 의해 $f(\gamma([0, 1])) \subseteq f(X)$이다. 따라서 경로연결 (1)의 첫 문장에 의해 $f(X)$는 $Y$의 경로연결 부분집합이다. 이 증명은 $f(X) \subseteq Y$만 쓴다. $f$가 전사이면 $f(X) = Y$이므로 경로연결 (1)의 셋째 문장에 의해 $Y$는 경로연결 공간이다.

**(2).** [[subspace-and-continuity]]의 (2)에 의해 제한 $f|_A : A \to Y$는 연속이다. 가정에 의해 부분공간 위상을 준 $A$는 경로연결 공간이므로, (1)을 $f|_A$에 쓰면 $f|_A(A)$는 $Y$의 경로연결 부분집합이다. [[adding-or-removing-an-element|함수의 제한]]의 정의에 의해 $a \in A$에서 $f|_A(a) = f(a)$이므로 $f|_A(A) = f(A)$이다.

**(3).** $f$가 위상동형사상이면 $f$와 역함수 $g = f^{-1} : Y \to X$는 연속이다. $A$가 $X$의 경로연결 부분집합이면 (2)에 의해 $f(A)$는 $Y$의 경로연결 부분집합이다. 거꾸로 $f(A)$가 $Y$의 경로연결 부분집합이면 (2)를 $g$에 써서 $g(f(A))$는 $X$의 경로연결 부분집합이다. [[preimage-and-set-operations]]의 (6)의 (ii)에 의해 $g(f(A))$는 $f$에 의한 $f(A)$의 역상 $f^{-1}(f(A))$와 같고, [[homeomorphism]]의 (2)의 (ii)에 의해 $f^{-1}(f(A)) = A$이다. 따라서 $A$는 경로연결 부분집합이다. 첫 문장은 이것을 $A = X$에 쓰고, 전사이므로 $f(X) = Y$인 것과 경로연결 (1)의 셋째 문장을 쓴 것이다.

**(4).** [[continuous-map]]의 (5)에 의해 $\mathcal{T}_X \subseteq \mathcal{T}'$이므로 항등함수 $i_X : (X, \mathcal{T}') \to (X, \mathcal{T}_X)$는 연속이다. $i_X$는 전사이므로 (1)의 마지막 문장에 의해 $(X, \mathcal{T}_X)$는 경로연결 공간이다.
:::

## 예시와 반례

:::example[구간에서 나가는 연속함수의 상]
$I \subseteq \mathbb{R}$이 경로연결 부분집합이고 $f : I \to Y$가 연속이면 (2)에 의해 $f(I)$는 $Y$의 경로연결 부분집합입니다. 예컨대 $Y$가 밀착위상을 준 집합이면 $Y$로 가는 모든 함수가 연속이므로([[continuous-map]]의 (4)) 어떤 부분집합 $f(I)$도 경로연결입니다. 이것은 [[path-connected-space]]의 (4)의 (ii)와 [[subspace-topology]]의 (7)의 (v)로도 알 수 있습니다.
:::

:::counterexample[경로연결 집합의 역상]
(1)의 거꾸로, 곧 "$f(X)$가 경로연결이면 $X$가 경로연결"은 성립하지 않을 수 있습니다. 보통 위상의 $\mathbb{R}$의 부분집합 $X = \{0, 1\}$에서 모든 점을 $0$으로 보내는 상수함수 $f : X \to \mathbb{R}$는 [[continuous-map]]의 (2)에 의해 연속이고 $f(X) = \{0\}$은 [[path-connected-space]]의 (4)의 (i)에 의해 경로연결입니다. 그러나 $X$는 $\tfrac{1}{2}$을 갖지 않아 [[connected-subsets-of-reals]]의 (1)에 의해 연결이 아니고, [[path-connected-space]]의 (3)의 대우에 의해 경로연결도 아닙니다.
:::

## 확인 질문

:::check[이산위상을 준 $\{0, 1\}$에서 보통 위상의 $\mathbb{R}$로 가는 함수 $f(0) = 0$, $f(1) = 1$은 연속인가? 그 상은 경로연결인가? 이것은 (1)과 어긋나는가?]
[[continuous-map]]의 (3)에 의해 이산위상에서 나가는 함수는 모두 연속입니다. 상 $\{0, 1\}$은 반례 '경로연결 집합의 역상'에서 본 것처럼 경로연결이 아닙니다. (1)과 어긋나지 않습니다. 정의역 $\{0, 1\}$이 이산위상에서 [[path-connected-space]]의 (4)의 (iii)에 의해 경로연결이 아니어서 (1)의 가정이 성립하지 않습니다.
:::

:::check[$X$의 위상 $\mathcal{T}_X$가 이산위상 $\mathscr{P}(X)$이고 $(X, \mathcal{T}_X)$가 경로연결이면, $X$ 위의 모든 위상에서 $X$는 경로연결인가?]
그렇습니다. 가정과 [[path-connected-space]]의 (4)의 (iii)에 의해 $X$에는 서로 다른 두 점이 없습니다. 그러면 어떤 위상을 주어도 [[path-connected-space]]의 (4)의 (i)에 의해 경로연결입니다. 모든 위상은 이산위상보다 거칠므로 (4)로도 같은 결론을 얻습니다.
:::

---
title: 도형의 대칭변환군
title_en: Symmetry Group of a Figure
aliases: [도형의 대칭, 대칭변환, 점집합의 대칭변환군, symmetry group of a figure, symmetry of a figure]
kind: definition
field: geometry
msc: ["51N20", "51F25", "20H15"]
level: undergrad
summary: "ℝⁿ 의 부분집합 X 를 자기 자신과 포개는 강체 운동 전체는 군을 이루고, 이것이 X 의 대칭변환군이다. 도형을 강체 운동으로 옮기면 대칭변환군은 켤레가 되고, 어떤 초평면에도 들지 않는 유한한 점집합의 대칭변환군은 점들의 치환으로 정해지는 유한군이다. 꼭짓점이 유한 개인 볼록한 도형의 대칭은 꼭짓점의 대칭과 같다."
requires: [real-function-space, matrix-vector-product, finite-set, number-of-elements-is-unique, injective-surjective-bijective, image-and-preimage, group, subgroup, subgroup-criteria, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, symmetric-group, order-of-symmetric-group, half-space, convex-hull-of-a-set, extreme-point, rotation-group, euclidean-group, isometries-as-products-of-reflections, finite-isometry-group-fixes-a-point]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3 Groups, 3.1 Integer Equivalence Classes and Symmetries, p.31; 12 Matrix Groups and Symmetry, 12.2 Symmetry, p.149"
    checked: original
    note: "출처는 ℝⁿ 의 점집합 X 를 고정하는 등거리변환군의 부분군을 대칭군(symmetry group)이라 하고, 원점의 대칭군이 ℝ¹ 에서는 Z₂, ℝ² 에서는 O(2)라는 예로 대칭군이 X 와 ℝⁿ 에 함께 달려 있다고 적는다. (6)의 한 점의 경우가 이 예이고, 원점의 대칭변환군을 ℝ¹ 과 ℝ² 에서 견주는 확인 질문도 같은 예이다. 3.1 은 도형의 대칭을 변과 꼭짓점의 배열, 거리와 각을 지키는 재배치라고 말로 설명한다. 이 사이트에서 대칭군은 집합의 치환 전체의 군 S_X 를 뜻하므로 여기서는 대칭변환군이라 부른다. (2)–(5)의 진술과 증명은 여기서 적은 것이다."
  - ref: banica-invitation-to-finite-groups
    loc: "2 Finite groups, 2c. Dihedral groups, Definition 2.17 뒤의 N = 2 인 경우, p.48"
    checked: original
    note: "출처는 선분의 대칭을 항등변환과 가운데에 대한 대칭의 둘로 센다. 예시 '평면의 두 점'은 같은 대상을 평면에서 보아 넷으로 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], $\operatorname{O}(n)$은 [[rotation-group|직교군]], 초평면은 [[half-space|초평면과 반공간]], 유한집합의 평균 $\operatorname{mean}(X)$는 [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 것이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext}$는 [[extreme-point|극점]] 전체의 집합이다. $f(X)$는 $X$의 [[image-and-preimage|상]]이다.

**대칭변환군.** $X \subseteq \mathbb{R}^n$에 대하여
$$
\operatorname{Fig}(X) = \{f \in \operatorname{E}(n) : f(X) = X\}
$$
로 둔다. 아래 (1)에 의해 이것은 $\operatorname{E}(n)$의 부분군이고, $X$의 **대칭변환군**(symmetry group of a figure)이라 한다. $\operatorname{Fig}(X)$의 원소를 $X$의 **대칭변환**이라 한다. 집합의 전단사 전체의 군인 [[symmetric-group|대칭군]] $S_X$와는 다른 군이다.

다음이 성립한다. $X \subseteq \mathbb{R}^n$이다.

1. (**군**) $\operatorname{Fig}(X)$는 $\operatorname{E}(n)$의 [[subgroup|부분군]]이다. $X$가 유한집합이고 $f \in \operatorname{E}(n)$이 $f(X) \subseteq X$를 만족하면 $f \in \operatorname{Fig}(X)$이다.
2. (**옮긴 도형**) $g \in \operatorname{E}(n)$이면
   $$
   \operatorname{Fig}(g(X)) = g \operatorname{Fig}(X) g^{-1}
   $$
   이다.
3. (**점들의 치환**) $f \in \operatorname{Fig}(X)$에 $f$를 $X$로 제한한 전단사 $X \to X$를 대응시키는 함수 $\rho : \operatorname{Fig}(X) \to S_X$는 [[group-homomorphism|준동형]]이다. $X$가 어떤 초평면에도 포함되지 않으면 $\rho$는 단사이다. 특히 $X$가 유한집합이고 어떤 초평면에도 포함되지 않으면 $\operatorname{Fig}(X)$는 유한군이다.
4. (**유한한 점집합**) $X$가 공집합이 아닌 유한집합이고 $m = \operatorname{mean}(X)$이면 모든 $f \in \operatorname{Fig}(X)$가 $m$을 고정한다. $m = 0$이면 $\operatorname{Fig}(X)$의 원소는 모두 $(A, 0)$ 꼴이다.
5. (**볼록 껍질**) $\operatorname{Fig}(X) \subseteq \operatorname{Fig}(\operatorname{conv} X)$이다. $K \subseteq \mathbb{R}^n$이 볼록이면 $\operatorname{Fig}(K) \subseteq \operatorname{Fig}(\operatorname{ext} K)$이다. 따라서 $\operatorname{ext}(\operatorname{conv} X) = X$이면 $\operatorname{Fig}(X) = \operatorname{Fig}(\operatorname{conv} X)$이다.
6. (**작은 경우**) $\operatorname{Fig}(\emptyset) = \operatorname{Fig}(\mathbb{R}^n) = \operatorname{E}(n)$이다. $p \in \mathbb{R}^n$이면
   $$
   \begin{aligned}
   &\operatorname{Fig}(\{p\}) \\
   &\quad = \{(A,\ p - Ap) : A \in \operatorname{O}(n)\}
   \end{aligned}
   $$
   이고, 이것은 $\operatorname{O}(n)$과 [[group-isomorphism|동형]]이다.
7. (**확대**) $r > 0$이 실수이고 $rX = \{rx : x \in X\}$이면
   $$
   \begin{aligned}
   &\operatorname{Fig}(rX) \\
   &\quad = \{(A, rb) : (A, b) \in \operatorname{Fig}(X)\}
   \end{aligned}
   $$
   이고, $(A, b)$를 $(A, rb)$로 보내는 함수는 $\operatorname{Fig}(X)$에서 $\operatorname{Fig}(rX)$로의 동형사상이다.
:::

:::english
Let $n$ be a positive integer. $(A, b)$, $\operatorname{E}(n)$ and $\operatorname{lin}$ are as in "Euclidean Group", $\operatorname{O}(n)$ is the orthogonal group, hyperplanes are as in "Hyperplanes and Half-Spaces", and the mean $\operatorname{mean}(X)$ of a finite set is as in "A Finite Group of Rigid Motions Fixes a Point". $\operatorname{conv}$ is the convex hull and $\operatorname{ext}$ the set of all extreme points. $f(X)$ is the image of $X$.

**Symmetry group.** For $X \subseteq \mathbb{R}^n$ put
$$
\operatorname{Fig}(X) = \{f \in \operatorname{E}(n) : f(X) = X\}.
$$
By (1) below this is a subgroup of $\operatorname{E}(n)$, called the **symmetry group of the figure** $X$. The elements of $\operatorname{Fig}(X)$ are called the **symmetries** of $X$. It is different from the symmetric group $S_X$ of all bijections of the set.

The following hold for $X \subseteq \mathbb{R}^n$.

1. (**Group**) $\operatorname{Fig}(X)$ is a subgroup of $\operatorname{E}(n)$. If $X$ is a finite set and $f \in \operatorname{E}(n)$ satisfies $f(X) \subseteq X$, then $f \in \operatorname{Fig}(X)$.
2. (**Moved figures**) If $g \in \operatorname{E}(n)$, then
   $$
   \operatorname{Fig}(g(X)) = g \operatorname{Fig}(X) g^{-1}.
   $$
3. (**Permutations of the points**) The function $\rho : \operatorname{Fig}(X) \to S_X$ sending $f$ to the bijection $X \to X$ obtained by restricting $f$ is a homomorphism. If $X$ is not contained in any hyperplane, $\rho$ is injective. In particular, if $X$ is a finite set not contained in any hyperplane, $\operatorname{Fig}(X)$ is a finite group.
4. (**Finite point sets**) If $X$ is a nonempty finite set and $m = \operatorname{mean}(X)$, then every $f \in \operatorname{Fig}(X)$ fixes $m$. If $m = 0$, every element of $\operatorname{Fig}(X)$ has the form $(A, 0)$.
5. (**Convex hulls**) $\operatorname{Fig}(X) \subseteq \operatorname{Fig}(\operatorname{conv} X)$. If $K \subseteq \mathbb{R}^n$ is convex, then $\operatorname{Fig}(K) \subseteq \operatorname{Fig}(\operatorname{ext} K)$. Hence $\operatorname{Fig}(X) = \operatorname{Fig}(\operatorname{conv} X)$ whenever $\operatorname{ext}(\operatorname{conv} X) = X$.
6. (**Small cases**) $\operatorname{Fig}(\emptyset) = \operatorname{Fig}(\mathbb{R}^n) = \operatorname{E}(n)$. If $p \in \mathbb{R}^n$, then
   $$
   \begin{aligned}
   &\operatorname{Fig}(\{p\}) \\
   &\quad = \{(A,\ p - Ap) : A \in \operatorname{O}(n)\},
   \end{aligned}
   $$
   and this is isomorphic to $\operatorname{O}(n)$.
7. (**Scaling**) If $r > 0$ is a real number and $rX = \{rx : x \in X\}$, then
   $$
   \begin{aligned}
   &\operatorname{Fig}(rX) \\
   &\quad = \{(A, rb) : (A, b) \in \operatorname{Fig}(X)\},
   \end{aligned}
   $$
   and the function sending $(A, b)$ to $(A, rb)$ is an isomorphism from $\operatorname{Fig}(X)$ onto $\operatorname{Fig}(rX)$.
:::

## 직관

종이에 그린 도형을 투명한 종이에 베낀 다음, 베낀 것을 들어 올렸다가 다시 원래 도형 위에 꼭 맞게 내려놓는다고 합시다. 뒤집어서 내려놓아도 됩니다. 꼭 맞게 내려놓는 방법 하나하나가 대칭변환이고, 그 방법들을 모두 모은 것이 $\operatorname{Fig}(X)$입니다. 두 방법을 이어서 해도 꼭 맞고, 되돌려도 꼭 맞으므로 군이 됩니다.

대칭변환은 점마다 어디로 갔는지까지 따집니다. 도형 전체가 자기 자리에 놓이면 되고, 점 하나하나가 제자리에 있을 필요는 없습니다. 그래서 유한한 점집합의 대칭변환은 점들의 자리를 바꾸는 치환을 줍니다. 점들이 한 평면이나 한 직선에 몰려 있지 않으면 치환만 보고 운동을 알아낼 수 있습니다. 몰려 있으면 그 평면이나 직선에 비추는 반사가 점을 하나도 움직이지 않으므로 알아낼 수 없습니다.

(5)는 다각형이나 다면체처럼 속이 찬 도형을 꼭짓점만으로 다룰 수 있게 해 줍니다. 대칭변환은 볼록한 도형의 모서리진 점을 모서리진 점으로 보내기 때문입니다.

## 증명

:::idea
$f(X) = X$라는 조건을 $f$와 $g$에 적용해 보면 된다. 유한하다는 결론은 유한집합의 치환이 유한 개라는 데서, 볼록 껍질에 관한 말은 강체 운동이 볼록 껍질과 극점을 그대로 옮긴다는 데서 나온다.
:::

:::hint[(3)]
$X$의 모든 점을 고정하는 강체 운동은 언제 항등함수뿐인가?
:::

:::proof
**1의 증명.** 항등함수는 $\operatorname{Fig}(X)$에 든다. $f(X) = X$이고 $g(X) = X$이면 $(fg)(X) = f(g(X)) = X$이고 $f^{-1}(X) = f^{-1}(f(X)) = X$이다. 따라서 부분군이다([[subgroup-criteria|부분군 판정법]]의 (1)). $X$가 유한하고 $f(X) \subseteq X$이면, $f$가 단사이므로 $f(X)$와 $X$의 원소의 개수가 같고 $f(X) = X$이다.

**2의 증명.** $h \in \operatorname{E}(n)$에 대하여 $h(g(X)) = g(X)$인 것은 정확히 $(g^{-1}hg)(X) = X$일 때, 곧 $h \in g\operatorname{Fig}(X)g^{-1}$일 때이다.

**3의 증명.** $f(X) = X$이고 $f$가 단사이므로 제한은 $X$에서 $X$로의 전단사이고, 합성의 제한은 제한의 합성이므로 $\rho$는 준동형이다. $X$가 어떤 초평면에도 포함되지 않는다고 하자. $\rho(f)$가 항등함수이면 $f$는 $X$의 모든 점을 고정하므로 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (3)에 의해 항등함수이다. 따라서 $\rho$는 단사이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)). $X$가 유한집합이면 $S_X$는 유한군이므로([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (2)) $\operatorname{Fig}(X)$도 유한하다.

**4의 증명.** 유한한 강체 운동의 군은 한 점을 고정한다의 (2)이다. $m = 0$이고 $f = (A, b)$이면 $b = f(0) = 0$이다.

**5의 증명.** $f = (A, b)$라 하자. 볼록 껍질의 (4)에 의해 $f(\operatorname{conv} X) = \operatorname{conv} f(X)$이다. $f(X) = X$이면 $f(\operatorname{conv} X) = \operatorname{conv} X$이다. $K$가 볼록이면 극점의 (8)에 의해 $f(K)$는 볼록이고 $\operatorname{ext} f(K) = f(\operatorname{ext} K)$이다. $f(K) = K$이면 $f(\operatorname{ext} K) = \operatorname{ext} K$이다. $\operatorname{ext}(\operatorname{conv} X) = X$이면 $K = \operatorname{conv} X$로 두어 $\operatorname{Fig}(\operatorname{conv} X) \subseteq \operatorname{Fig}(X)$를 얻는다.

**6의 증명.** 앞의 것은 모든 강체 운동이 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 전단사이기 때문이다. $(A, b)$가 $p$를 고정하는 것은 정확히 $b = p - Ap$일 때이다. 원점을 $p$로 옮기면 $(I, p)(A, 0)(I, p)^{-1} = (A, p - Ap)$이므로([[euclidean-group|유클리드 군]]의 (4)) $A$를 $(A, p - Ap)$로 보내는 함수는 유클리드 군의 (5)의 동형사상과 켤레의 합성이고, $\operatorname{O}(n)$에서 $\operatorname{Fig}(\{p\})$로의 동형사상이다.

**7의 증명.** $A(rx) + rb = r(Ax + b)$이므로 $(A, rb)(rX) = r\,(A, b)(X)$이다. $r \ne 0$이므로 $(A, rb) \in \operatorname{Fig}(rX)$인 것은 정확히 $(A, b) \in \operatorname{Fig}(X)$일 때이다. $\mathbb{R}^n$의 모든 벡터는 $rb$ 꼴로 하나로 쓰이므로 $(A, b)$를 $(A, rb)$로 보내는 함수는 $\operatorname{Fig}(X)$에서 $\operatorname{Fig}(rX)$로의 전단사이고, $(AB, r(Ac + b)) = (A, rb)(B, rc)$이므로 준동형이다.
:::

## 예시와 반례

:::example[평면의 두 점]
$X = \{(1, 0), (-1, 0)\}$이라 합시다. 평균은 $0$이므로 대칭변환은 $(A, 0)$ 꼴이고 $Ae_1$은 $e_1$이거나 $-e_1$입니다. $Ae_2$는 $Ae_1$과 수직인 단위벡터이므로 $e_2$이거나 $-e_2$입니다. 그래서 $\operatorname{Fig}(X)$는 $(\pm x_1, \pm x_2)$ 네 개입니다. 점은 둘뿐이고 치환도 둘뿐이므로 $\rho$는 단사가 아닙니다. $(x_1, -x_2)$는 두 점을 모두 고정합니다. 두 점은 첫째 축이라는 직선에 들어 있습니다.
:::

:::example[직선과 두 평행선]
평면에서 $X$가 첫째 축이면 $\operatorname{Fig}(X)$에는 $c$마다 평행이동 $(x_1 + c, x_2)$가 있으므로 무한합니다. $x_2 = 1$인 직선과 $x_2 = -1$인 직선을 합한 도형의 대칭변환군도 똑같습니다. 둘 다 $(\pm x_1 + c, \pm x_2)$ 꼴의 운동 전체입니다. 서로 다른 도형이 같은 대칭변환군을 가질 수 있습니다.
:::

:::counterexample[꼭짓점이 아닌 점을 더한 집합]
(5)에서 $\operatorname{ext}(\operatorname{conv} X) = X$라는 조건을 빼면 등식은 거짓입니다. $X$가 네 점 $(\pm 1, \pm 1)$과 점 $(\tfrac{1}{2}, 0)$의 집합이면 $\operatorname{conv} X$는 정사각형이고 원점 둘레의 90도 회전이 그 대칭변환입니다. 그러나 이 회전은 $(\tfrac{1}{2}, 0)$을 $(0, \tfrac{1}{2})$로 보내므로 $X$의 대칭변환이 아닙니다.
:::

:::counterexample[무한집합에서의 포함]
(1)의 뒤의 말은 무한집합에서 거짓입니다. $\mathbb{R}^1$에서 $X$가 $0$ 이상인 실수 전체이고 $f(x) = x + 1$이면 $f(X) \subseteq X$이지만 $0 \notin f(X)$입니다.
:::

## 확인 질문

:::check[$X$와 그 여집합 $\mathbb{R}^n - X$의 대칭변환군은 어떤 관계인가?]
같습니다. $f$가 전단사이므로 $f(\mathbb{R}^n - X) = \mathbb{R}^n - f(X)$이고, 이것이 $\mathbb{R}^n - X$와 같은 것은 정확히 $f(X) = X$일 때입니다.
:::

:::check[원점의 대칭변환군은 $\mathbb{R}^1$에서와 $\mathbb{R}^2$에서 같은가?]
다릅니다. (6)에 의해 $\mathbb{R}^1$에서는 $\operatorname{O}(1)$과 동형이고 원소가 $x$와 $-x$ 둘입니다. $\mathbb{R}^2$에서는 $\operatorname{O}(2)$와 동형이고 무한합니다. 대칭변환군은 도형이 놓인 공간에도 달려 있습니다.
:::

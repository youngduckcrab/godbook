---
title: 유한한 대칭을 갖는 평면 도형의 예
title_en: Examples of Plane Figures with Finite Symmetry
aliases: [직사각형의 대칭, 평행사변형의 대칭, 이등변삼각형의 대칭, 바람개비 도형, 모든 유한 대칭군의 실현, symmetries of rectangles and triangles, pinwheel figure]
kind: proposition
field: geometry
msc: ["51N20", "20H15"]
level: undergrad
summary: "평행사변형, 직사각형, 이등변삼각형, 세 변의 길이가 다른 삼각형, 바람개비 도형의 대칭변환군을 꼭짓점의 좌표로 계산한다. 정다각형과 함께 보면 평면의 유한한 강체 운동의 군은 모두 어떤 유한한 점집합의 대칭변환군이다. 원의 대칭변환군은 O(2) 전체이고 유한하지 않다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, linear-independence, matrix-vector-product, number-of-elements-is-unique, group, subgroup, half-space, rotation-group, euclidean-group, isometries-as-products-of-reflections, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point, symmetry-group-of-a-figure, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, symmetries-of-regular-polygons]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3 Groups, 3.1 Integer Equivalence Classes and Symmetries, p.31; 3.5 Exercises, 3, 4, p.40; 12 Matrix Groups and Symmetry, 12.2 Symmetry, Theorem 12.15, p.149; 12.4 Exercise 4, p.155"
    checked: original
    note: "Theorem 12.15 는 평면의 유한한 대칭군이 Zₙ 과 Dₙ 뿐이라는 정리이고, Exercise 4 는 그림으로 준 도형 (a), (b), (c)의 대칭군을 구하라는 문제이다. 여기서는 도형을 좌표로 주고 대칭변환군을 계산한다. 3.1 은 직사각형의 대칭이 항등변환, 180도 회전, 두 축에 대한 반사이고 정사각형이 아니면 90도 회전은 대칭이 아니라고 적는다. (2)와 같은 대상이다. 3.5 의 연습문제 3, 4 는 직사각형과 마름모의 대칭을 구해 견주라는 문제이고, 예시 '평행사변형의 수치'의 끝에 마름모가 나온다. 좌표로 적은 진술과 증명은 여기서 적은 것이다."
  - ref: banica-invitation-to-finite-groups
    loc: "3 Permutations, 3c. Graph symmetries, Theorem 3.23, p.74; 7 Low dimensions, 7a. Rotation groups, Theorem 7.8, p.159"
    checked: original
    note: "변에 방향을 준 정N각형의 대칭군이 순환군 Zₙ 이라는 정리이다. 정다각형에서 반사를 없애 순환군만 남긴다는 점이 (5)의 바람개비와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 준다. $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{Rt}$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_n$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], $\mathrm{Dp}_n$은 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]], $(A, b)$는 [[euclidean-group|유클리드 군]]의 것이다. $\operatorname{O}(2)$의 부분집합 $K$에 대하여 $K^{\circ} = \{(A, 0) : A \in K\}$로 쓴다.

1. (**평행사변형**) $p, q \in \mathbb{R}^2$이 일차독립이고 $X = \{p, q, -p, -q\}$이면 $\mathrm{Cp}_2^{\circ} \subseteq \operatorname{Fig}(X)$이다. $\operatorname{Fig}(X) = \mathrm{Cp}_2^{\circ}$인 것은 정확히 $\lVert p \rVert \ne \lVert q \rVert$이고 $\langle p, q \rangle \ne 0$일 때이다.
2. (**정사각형이 아닌 직사각형**) $a > b > 0$이고 $X = \{(a, b), (a, -b), (-a, b), (-a, -b)\}$이면 $\operatorname{Fig}(X) = \mathrm{Dp}_2^{\circ}$이다.
3. (**정삼각형이 아닌 이등변삼각형**) $c > 0$, $d > 0$, $d^2 \ne 3c^2$이고 $X = \{(2c, 0), (-c, d), (-c, -d)\}$이면 $\operatorname{Fig}(X) = \mathrm{Dp}_1^{\circ}$이다.
4. (**세 변의 길이가 모두 다른 삼각형**) $X$가 한 직선에 들지 않는 세 점의 집합이고 세 점 사이의 거리 셋이 서로 다르면 $\operatorname{Fig}(X)$의 원소는 항등함수뿐이다.
5. (**바람개비**) $n \ge 2$이고 $\beta$가 $\pi/n$의 정수배가 아닌 실수라 하자. 정수 $k$에 대하여
   $$
   \begin{aligned}
   x_k &= \operatorname{Rt}(2\pi k/n)(1, 0), \\
   y_k &= \operatorname{Rt}(2\pi k/n + \beta)(2, 0)
   \end{aligned}
   $$
   으로 두고 $X = \{x_k : k \in \mathbb{Z}\} \cup \{y_k : k \in \mathbb{Z}\}$라 하면 $\operatorname{Fig}(X) = \mathrm{Cp}_n^{\circ}$이다.
6. (**모든 유한군이 나타난다**) $G$가 $\operatorname{E}(2)$의 유한한 부분군이면 $G = \operatorname{Fig}(X)$인 유한집합 $X \subseteq \mathbb{R}^2$이 있다.
7. (**원**) $X = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$이면 $\operatorname{Fig}(X) = \operatorname{O}(2)^{\circ}$이고 이 군은 무한하다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. $\operatorname{Fig}$ is as in "Symmetry Group of a Figure", $\operatorname{Rt}$ as in "Rigid Motions of the Plane in Matrix Form", $\mathrm{Cp}_n$ as in "Finite Rotation Groups of the Plane", $\mathrm{Dp}_n$ as in "Finite Subgroups of O(2) and E(2)", and $(A, b)$ as in "Euclidean Group". For a subset $K$ of $\operatorname{O}(2)$ write $K^{\circ} = \{(A, 0) : A \in K\}$.

1. (**Parallelograms**) If $p, q \in \mathbb{R}^2$ are linearly independent and $X = \{p, q, -p, -q\}$, then $\mathrm{Cp}_2^{\circ} \subseteq \operatorname{Fig}(X)$. We have $\operatorname{Fig}(X) = \mathrm{Cp}_2^{\circ}$ exactly when $\lVert p \rVert \ne \lVert q \rVert$ and $\langle p, q \rangle \ne 0$.
2. (**Rectangles that are not squares**) If $a > b > 0$ and $X = \{(a, b), (a, -b), (-a, b), (-a, -b)\}$, then $\operatorname{Fig}(X) = \mathrm{Dp}_2^{\circ}$.
3. (**Isosceles triangles that are not equilateral**) If $c > 0$, $d > 0$, $d^2 \ne 3c^2$ and $X = \{(2c, 0), (-c, d), (-c, -d)\}$, then $\operatorname{Fig}(X) = \mathrm{Dp}_1^{\circ}$.
4. (**Triangles with three different side lengths**) If $X$ is a set of three points not contained in a line and the three distances between them are different, then the identity function is the only element of $\operatorname{Fig}(X)$.
5. (**Pinwheels**) Let $n \ge 2$ and let $\beta$ be a real number that is not an integer multiple of $\pi/n$. For integers $k$ put
   $$
   \begin{aligned}
   x_k &= \operatorname{Rt}(2\pi k/n)(1, 0), \\
   y_k &= \operatorname{Rt}(2\pi k/n + \beta)(2, 0)
   \end{aligned}
   $$
   and $X = \{x_k : k \in \mathbb{Z}\} \cup \{y_k : k \in \mathbb{Z}\}$. Then $\operatorname{Fig}(X) = \mathrm{Cp}_n^{\circ}$.
6. (**Every finite group occurs**) If $G$ is a finite subgroup of $\operatorname{E}(2)$, there is a finite set $X \subseteq \mathbb{R}^2$ with $G = \operatorname{Fig}(X)$.
7. (**The circle**) If $X = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$, then $\operatorname{Fig}(X) = \operatorname{O}(2)^{\circ}$, and this group is infinite.
:::

## 직관

대칭이 많은 도형에서 조건을 하나씩 어기면 대칭이 줄어듭니다. 정사각형에는 대칭변환이 여덟 개 있습니다. 한쪽으로 늘여 직사각형으로 만들면 90도 회전과 대각선 거울이 사라지고 네 개가 남습니다. 비스듬히 밀어 평행사변형으로 만들면 거울이 모두 사라지고 180도 회전만 남습니다. 평행사변형은 뒤집으면 기운 방향이 반대가 되기 때문입니다.

바람개비는 거울 없이 돌리기만 되는 도형입니다. 안쪽 점 $x_k$마다 바깥 점 $y_k$를 비스듬한 쪽에 하나씩 달아 놓은 모양입니다. 비추면 비스듬한 쪽이 반대로 바뀌므로 거울이 있을 수 없습니다. 각 $\beta$가 $\pi/n$의 정수배이면 $y_k$가 안쪽 점의 바로 바깥이나 두 안쪽 점의 한가운데 방향에 놓여 거울이 생깁니다. 그래서 그 경우를 뺍니다.

이 도형들과 정다각형을 모으면 앞 항목의 목록에 있는 군이 하나도 빠짐없이 나옵니다. 분류의 목록에 헛된 줄이 없다는 뜻입니다.

## 증명

:::idea
모두 같은 순서로 한다. 평균이 $0$이면 대칭변환은 직교행렬이다. 직교행렬은 길이와 내적을 지키므로 점이 갈 수 있는 자리가 몇 군데뿐이다.
:::

:::hint[(1)]
$\lVert p \rVert \ne \lVert q \rVert$이면 $Ap$는 $p$나 $-p$이다. $Ap = p$이고 $Aq = -q$이면 내적 $\langle Ap, Aq \rangle$는 무엇인가?
:::

:::hint[(5)]
반사행렬 $\operatorname{Rf}(\varphi)$는 각이 $\alpha$인 벡터를 각이 $\varphi - \alpha$인 벡터로 보낸다. $x_0$과 $y_0$이 가는 곳을 견주어라.
:::

:::proof
아래에서 "대칭 (3)" 등은 도형의 대칭변환군, "(R1)–(R3)"은 행렬로 적은 평면의 강체 운동의 번호이다. (1), (2), (3), (5)의 $X$는 평균이 $0$이므로((5)는 아래에서 보인다) 대칭 (4)에 의해 대칭변환은 모두 $(A, 0)$ 꼴이다.

**1의 증명.** $-I$는 $X$를 $X$로 보내므로 $\mathrm{Cp}_2^{\circ} \subseteq \operatorname{Fig}(X)$이다. $\lVert p \rVert \ne \lVert q \rVert$이고 $\langle p, q \rangle \ne 0$이라 하고 $(A, 0) \in \operatorname{Fig}(X)$라 하자. $\lVert Ap \rVert = \lVert p \rVert$이므로 $Ap$는 $p$이거나 $-p$이고, 마찬가지로 $Aq$는 $q$이거나 $-q$이다. $\langle Ap, Aq \rangle = \langle p, q \rangle \ne 0$이므로 부호는 같고, $p, q$가 기저이므로 $A = I$이거나 $A = -I$이다.

거꾸로 조건이 깨지면 다른 대칭변환이 있음을 보인다. $\langle p, q \rangle = 0$이면 $Ap = p$, $Aq = -q$인 선형사상의 행렬 $A$를 잡고, $\lVert p \rVert = \lVert q \rVert$이면 $Ap = q$, $Aq = p$인 것을 잡는다. 두 경우 모두 $\lVert Ap \rVert = \lVert p \rVert$, $\lVert Aq \rVert = \lVert q \rVert$, $\langle Ap, Aq \rangle = \langle p, q \rangle$이므로, 모든 실수 $t$, $t'$에서 $\lVert A(tp + t'q) \rVert = \lVert tp + t'q \rVert$이다. 따라서 $A$를 곱하는 것은 거리를 보존하고 $A \in \operatorname{O}(2)$이다. $(A, 0) \in \operatorname{Fig}(X)$이고 $A$는 $I$도 $-I$도 아니다.

**2의 증명.** $p = (a, b)$, $q = (a, -b)$라 하면 $X = \{p, q, -p, -q\}$이고 $\langle p, q \rangle = a^2 - b^2 > 0$이다. $\mathrm{Dp}_2$의 네 원소는 좌표의 부호만 바꾸므로 $\mathrm{Dp}_2^{\circ} \subseteq \operatorname{Fig}(X)$이다. $(A, 0) \in \operatorname{Fig}(X)$라 하자. $Ap$가 정해지면 $Aq$는 $X$의 원소 가운데 $\langle Ap, Aq \rangle = a^2 - b^2$인 것이다. $X$의 원소 $z$에 대하여, $z$와 $X$의 네 원소의 내적은 $a^2 + b^2$, $-(a^2 + b^2)$, $a^2 - b^2$, $-(a^2 - b^2)$이고 서로 다르다. 따라서 $Aq$는 $Ap$로 정해지고, $A$는 $4$개 이하이다. $\mathrm{Dp}_2$의 원소가 $4$개이므로 같다.

**3의 증명.** $u = (2c, 0)$, $v = (-c, d)$, $w = (-c, -d)$라 하자. $\lVert u - v \rVert^2 = \lVert u - w \rVert^2 = 9c^2 + d^2$이고 $\lVert v - w \rVert^2 = 4d^2$이다. $d^2 \ne 3c^2$이므로 둘은 다르다. $(A, 0) \in \operatorname{Fig}(X)$이면 $A$는 $\{v, w\}$를 $\{v, w\}$로 보내고 $u$를 고정한다. $u \ne 0$이므로 $A$는 첫째 축의 모든 점을 고정하고, [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (4)에 의해 $I$이거나 $\operatorname{Rf}(0)$이다. $\operatorname{Rf}(0)$은 $v$와 $w$를 맞바꾸므로 $\operatorname{Fig}(X) = \mathrm{Dp}_1^{\circ}$이다.

**4의 증명.** $f \in \operatorname{Fig}(X)$는 두 점의 짝을 거리가 같은 짝으로 보내므로 세 짝을 각각 그대로 둔다. 각 점은 그 점을 갖는 두 짝의 하나뿐인 공통점이므로 고정된다. $X$는 직선에 들지 않으므로 대칭 (3)에 의해 $f$는 항등함수이다.

**5의 증명.** $j$가 정수이면 $\operatorname{Rt}(2\pi j/n)x_k = x_{k+j}$, $\operatorname{Rt}(2\pi j/n)y_k = y_{k+j}$이므로 $\mathrm{Cp}_n^{\circ} \subseteq \operatorname{Fig}(X)$이다. $n \ge 2$이므로 $\operatorname{Rt}(2\pi/n) \ne I$는 $0$만 고정하고, 평균은 이 운동의 고정점이므로 $0$이다. $X$가 한 직선에 들면 그 직선은 평균 $0$을 지나고 $x_0 = (1, 0)$도 지나므로 첫째 축이다. $y_0$이 첫째 축에 들면 $\beta \in \pi\mathbb{Z}$이고 $\beta$가 $\pi/n$의 정수배가 되어 어긋난다. 따라서 $X$는 어떤 직선에도 들지 않고 $\operatorname{Fig}(X)$는 유한하다(대칭 (3)).

$G$를 $(A, 0) \in \operatorname{Fig}(X)$인 $A$ 전체의 집합이라 하자. $A \in G$는 노름을 지키므로 노름이 $1$인 $x_k$들을 자기들끼리 옮긴다. $x_k$는 $n$개이고, 서로 다른 회전행렬은 $x_0$을 서로 다른 점으로 보내므로((R3)) $G \cap \operatorname{SO}(2)$의 원소는 $n$개 이하이다. $\mathrm{Cp}_n$을 품으므로 $G \cap \operatorname{SO}(2) = \mathrm{Cp}_n$이다. $\operatorname{Rf}(\varphi) \in G$라 하자. (R2)에 의해 $\operatorname{Rf}(\varphi)\operatorname{Rt}(\alpha)e_1 = \operatorname{Rf}(\varphi - \alpha)e_1 = \operatorname{Rt}(\varphi - \alpha)e_1$이다. $\operatorname{Rf}(\varphi)x_0 = x_j$인 $j$가 있으므로 $\varphi$와 $2\pi j/n$의 차는 $2\pi\mathbb{Z}$에 든다. $\operatorname{Rf}(\varphi)y_0 = y_k$인 $k$가 있으므로 $\varphi - \beta$와 $2\pi k/n + \beta$의 차도 그렇다. 두 식에서 $2\beta$는 $2\pi/n$의 정수배이고 $\beta$는 $\pi/n$의 정수배가 되어 어긋난다. 따라서 $G = \mathrm{Cp}_n$이다.

**6의 증명.** O(2)와 E(2)의 유한 부분군의 (4)에 의해 $G = h^{-1}K^{\circ}h$이고 $K$는 어떤 $\mathrm{Cp}_n$이나 $\mathrm{Dp}_n$이다. $K^{\circ} = \operatorname{Fig}(Y)$인 유한집합 $Y$가 있으면 대칭 (2)에 의해 $G = \operatorname{Fig}(h^{-1}(Y))$이다. $\mathrm{Cp}_1$은 (4)의 삼각형, $n \ge 2$인 $\mathrm{Cp}_n$은 (5)에서 $\beta = \pi/(2n)$으로 둔 것, $\mathrm{Dp}_1$은 (3)에서 $c = d = 1$로 둔 것, $\mathrm{Dp}_2$는 (2)에서 $a = 2$, $b = 1$로 둔 것, $n \ge 3$인 $\mathrm{Dp}_n$은 [[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 (3)의 $\mathrm{Vp}_n$으로 얻는다. (4)의 삼각형으로는 $\{(0, 0), (3, 0), (0, 4)\}$를 쓴다. 거리는 $3$, $4$, $5$이다.

**7의 증명.** $A \in \operatorname{O}(2)$이면 $\lVert Ax \rVert = \lVert x \rVert$이므로 $(A, 0)$은 $X$를 $X$로 보내고, $A^{-1}$도 그러하므로 $(A, 0) \in \operatorname{Fig}(X)$이다. 거꾸로 $f = (A, b) \in \operatorname{Fig}(X)$이고 $x \in X$라 하자. $f(x)$와 $f(-x)$는 노름이 $1$이고 그 합은 $2b$이다. $\lVert Ax + b \rVert^2 + \lVert -Ax + b \rVert^2 = 2\lVert Ax \rVert^2 + 2\lVert b \rVert^2$이므로 $2 = 2 + 2\lVert b \rVert^2$이고 $b = 0$이다. 모든 $n$에서 $\mathrm{Cp}_n^{\circ} \subseteq \operatorname{Fig}(X)$이므로 이 군은 무한하다.
:::

## 예시와 반례

:::example[평행사변형의 수치]
$p = (3, 0)$, $q = (1, 1)$이면 $\lVert p \rVert^2 = 9$, $\lVert q \rVert^2 = 2$이고 $\langle p, q \rangle = 3$입니다. 네 점 $(3, 0)$, $(1, 1)$, $(-3, 0)$, $(-1, -1)$을 꼭짓점으로 하는 평행사변형의 대칭변환은 항등함수와 180도 회전뿐입니다. $q$를 $(0, 1)$로 바꾸면 내적이 $0$이 되어 마름모가 되고, 대각선이 놓인 두 축이 거울이 됩니다.
:::

:::example[날개가 셋인 바람개비]
$n = 3$이고 $\beta = \pi/6$이라 합시다. 안쪽 점은 각이 0도, 120도, 240도이고 바깥 점은 각이 30도, 150도, 270도입니다. 안쪽 점들만 보면 정삼각형이어서 거울이 셋 있습니다. 그 거울은 각이 0도, 60도, 120도인 직선이고, 각이 30도인 바깥 점을 비추면 각이 $-30$도, 90도, 210도가 되어 어느 것도 바깥 점의 자리가 아닙니다.
:::

:::counterexample[β 가 π/n 의 정수배인 바람개비]
$n = 3$이고 $\beta = \pi/3$이면 바깥 점의 각은 60도, 180도, 300도입니다. 첫째 축에 비추면 60도와 300도가 맞바뀌고 180도는 그대로이며, 안쪽 점들도 제자리로 갑니다. 이 도형의 대칭변환군은 $\mathrm{Dp}_3^{\circ}$입니다. (5)의 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(3)에서 $d^2 = 3c^2$이면 무엇이 달라지는가?]
세 거리가 모두 $2d$로 같아져 정삼각형이 됩니다. 대칭변환은 여섯 개로 늘어납니다.
:::

:::check[대칭변환군이 $\mathrm{Cp}_1^{\circ}$인 도형은 (5)에서 $n = 1$로 두어 얻을 수 있는가?]
없습니다. $n = 1$이면 점이 $x_0$과 $y_0$ 둘뿐입니다. 서로 다른 두 점의 집합에는 언제나 대칭변환이 네 개 있습니다. 두 점을 지나는 직선과 두 점의 가운데를 수직으로 지나는 직선에 대한 반사가 들어 있습니다.
:::

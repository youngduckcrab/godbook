---
title: 정다각형의 대칭변환군
title_en: Symmetry Groups of Regular Polygons
aliases: [정n각형의 대칭, 정다각형의 대칭은 2n 개, 정다각형의 꼭짓점 집합, symmetries of a regular polygon, regular n-gon]
kind: theorem
field: geometry
msc: ["51N20", "20H15", "51M20"]
level: undergrad
summary: "단위원을 n 등분한 점들의 집합과 그 볼록 껍질인 정n각형은 대칭변환군이 같고, 그것은 회전 n 개와 반사 n 개로 이루어진 군이다. 꼭짓점에 붙인 번호로 보면 이면체군과 같은 군이다."
requires: [real-function-space, standard-inner-product, matrix-vector-product, linear-map, number-of-elements-is-unique, injective-surjective-bijective, group, subgroup, group-isomorphism, integers-modulo-n, dihedral-group, dihedral-group-and-polygon, cosine-and-sine, periodicity-of-trigonometric-functions, half-space, convex-hull-of-a-set, extreme-point, rotation-group, euclidean-group, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point, symmetry-group-of-a-figure, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "2 Finite groups, 2c. Dihedral groups, Definition 2.17, p.47, Proposition 2.18, p.49; 7 Low dimensions, 7a. Rotation groups, Theorem 7.8 과 증명, p.159"
    checked: original
    note: "출처는 평면의 유한 회전군이 정다각형의 대칭군으로 나타나고, 변에 방향을 준 다각형의 대칭이나 방향을 지키는 대칭만 보면 SO₂ 의 유한 부분군이 된다고 적고, 증명은 Theorem 7.7 에서 저절로 나온다고만 한다. 2장은 이면체군을 정N각형의 대칭군으로 정의하고, 회전 N 개와 대칭 N 개가 꼭짓점의 번호 i 를 k + i 와 k − i 로 보낸다고 적는다. (2)와 (3)의 내용이다. N = 3, 4, 5, 6 일 때의 대칭축도 하나씩 적는다(p.48–49). 여기서는 꼭짓점의 좌표로 정다각형을 정하고 대칭변환군을 계산하여 증명한다."
  - ref: judson-abstract-algebra
    loc: "5 Permutation Groups, 5.2 Dihedral Groups, Theorem 5.20, Theorem 5.21, p.65–68, Example 5.24, p.68; 3 Groups, 3.1 Integer Equivalence Classes and Symmetries, p.32–33; 3.5 Exercises, 5, p.41"
    checked: original
    note: "출처는 이면체군을 정n각형의 강체 운동의 군으로 정의하고, 첫 꼭짓점이 가는 곳과 이웃한 꼭짓점의 자리로 원소가 2n 개임을 센다. (3)의 개수와 (4)에 해당한다. n 의 홀짝에 따라 반사가 고정하는 꼭짓점이 하나이거나 둘이라는 것도 적는데, 꼭짓점을 고정하지 않는 반사를 묻는 확인 질문과 이어진다. 3.1 은 정삼각형의 여섯 치환이 모두 대칭임을 보인다. 예시 '정삼각형'과 같은 대상이다. 3.5 의 연습문제 5 는 정사각형의 꼭짓점의 치환이 모두 대칭인지를 묻고, 반례 '꼭짓점의 치환이 모두 대칭은 아니다'와 같은 물음이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{Rt}$, $\operatorname{Rf}$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_n$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], $\mathrm{Dp}_n$은 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]], $\operatorname{conv}$와 $\operatorname{ext}$는 [[convex-hull-of-a-set|볼록 껍질]]과 [[extreme-point|극점]] 전체의 집합이다. $D_n$은 [[dihedral-group|이면체군]]이고 $r$, $s$는 그 원소이다.

**정다각형.** $n \ge 3$인 자연수 $n$과 정수 $k$에 대하여
$$
\begin{aligned}
v_k &= \Bigl(\cos\frac{2\pi k}{n},\ \sin\frac{2\pi k}{n}\Bigr), \\
\mathrm{Vp}_n &= \{v_k : k \in \mathbb{Z}\}
\end{aligned}
$$
로 둔다. $\operatorname{conv} \mathrm{Vp}_n$을 **표준 정$n$각형**이라 하고, $r_0 > 0$인 실수 $r_0$과 $g \in \operatorname{E}(2)$에 대하여 $g(r_0\operatorname{conv} \mathrm{Vp}_n)$ 꼴의 집합을 **정$n$각형**(regular $n$-gon)이라 한다. 여기서 $r_0X = \{r_0x : x \in X\}$이다.

$n \ge 3$이면 다음이 성립한다.

1. (**꼭짓점**) $v_j = v_k$인 것은 정확히 $n \mid j - k$일 때이고 $\mathrm{Vp}_n$의 원소는 $n$개이다. $\mathrm{Vp}_n$은 어떤 직선에도 포함되지 않고, 그 평균은 $0$이며, $\operatorname{ext}(\operatorname{conv} \mathrm{Vp}_n) = \mathrm{Vp}_n$이다.
2. (**꼭짓점의 움직임**) 모든 정수 $j$, $k$에서
   $$
   \begin{aligned}
   \operatorname{Rt}(2\pi j/n)\,v_k &= v_{j+k}, \\
   \operatorname{Rf}(2\pi j/n)\,v_k &= v_{j-k}
   \end{aligned}
   $$
   이다.
3. (**대칭변환군**)
   $$
   \begin{aligned}
   \operatorname{Fig}(\mathrm{Vp}_n) &= \operatorname{Fig}(\operatorname{conv} \mathrm{Vp}_n) \\
   &= \{(A, 0) : A \in \mathrm{Dp}_n\}
   \end{aligned}
   $$
   이다. 그 원소는 $2n$개이고, 그 가운데 고유 강체 운동은 $\{(A, 0) : A \in \mathrm{Cp}_n\}$의 $n$개이다.
4. (**이면체군**) $f \in \operatorname{Fig}(\mathrm{Vp}_n)$마다, 모든 정수 $k$에서 $f(v_k) = v_l$이면 $\sigma_f([k]) = [l]$인 $\sigma_f \in D_n$이 정확히 하나 있다. $f$에 $\sigma_f$를 대응시키는 함수는 $\operatorname{Fig}(\mathrm{Vp}_n)$에서 $D_n$으로의 [[group-isomorphism|동형사상]]이고, $(\operatorname{Rt}(2\pi/n), 0)$을 $r$로, $(\operatorname{Rf}(0), 0)$을 $s$로 보낸다.
5. (**모든 정n각형**) $K = g(r_0\operatorname{conv} \mathrm{Vp}_n)$이 정$n$각형이면($r_0 > 0$, $g \in \operatorname{E}(2)$)
   $$
   \begin{aligned}
   &\operatorname{Fig}(K) \\
   &\quad = g\,\{(A, 0) : A \in \mathrm{Dp}_n\}\,g^{-1}
   \end{aligned}
   $$
   이고 이것은 $D_n$과 동형이다.
:::

:::english
$\operatorname{Fig}$ is as in "Symmetry Group of a Figure", $\operatorname{Rt}$ and $\operatorname{Rf}$ as in "Rigid Motions of the Plane in Matrix Form", $\mathrm{Cp}_n$ as in "Finite Rotation Groups of the Plane", $\mathrm{Dp}_n$ as in "Finite Subgroups of O(2) and E(2)", and $\operatorname{conv}$, $\operatorname{ext}$ are the convex hull and the set of all extreme points. $D_n$ is the dihedral group with its elements $r$ and $s$.

**Regular polygons.** For an integer $n \ge 3$ and an integer $k$ put
$$
\begin{aligned}
v_k &= \Bigl(\cos\frac{2\pi k}{n},\ \sin\frac{2\pi k}{n}\Bigr), \\
\mathrm{Vp}_n &= \{v_k : k \in \mathbb{Z}\}.
\end{aligned}
$$
$\operatorname{conv} \mathrm{Vp}_n$ is called the **standard regular $n$-gon**, and a set of the form $g(r_0\operatorname{conv} \mathrm{Vp}_n)$ with a real number $r_0 > 0$ and $g \in \operatorname{E}(2)$ is called a **regular $n$-gon**. Here $r_0X = \{r_0x : x \in X\}$.

The following hold for $n \ge 3$.

1. (**Vertices**) $v_j = v_k$ exactly when $n \mid j - k$, and $\mathrm{Vp}_n$ has $n$ elements. $\mathrm{Vp}_n$ is not contained in any line, its mean is $0$, and $\operatorname{ext}(\operatorname{conv} \mathrm{Vp}_n) = \mathrm{Vp}_n$.
2. (**Motion of the vertices**) For all integers $j$, $k$
   $$
   \begin{aligned}
   \operatorname{Rt}(2\pi j/n)\,v_k &= v_{j+k}, \\
   \operatorname{Rf}(2\pi j/n)\,v_k &= v_{j-k}.
   \end{aligned}
   $$
3. (**Symmetry group**)
   $$
   \begin{aligned}
   \operatorname{Fig}(\mathrm{Vp}_n) &= \operatorname{Fig}(\operatorname{conv} \mathrm{Vp}_n) \\
   &= \{(A, 0) : A \in \mathrm{Dp}_n\}.
   \end{aligned}
   $$
   It has $2n$ elements, of which the $n$ elements $\{(A, 0) : A \in \mathrm{Cp}_n\}$ are the proper rigid motions.
4. (**Dihedral group**) For each $f \in \operatorname{Fig}(\mathrm{Vp}_n)$ there is exactly one $\sigma_f \in D_n$ such that $f(v_k) = v_l$ implies $\sigma_f([k]) = [l]$ for all integers $k$. The function sending $f$ to $\sigma_f$ is an isomorphism from $\operatorname{Fig}(\mathrm{Vp}_n)$ onto $D_n$, sending $(\operatorname{Rt}(2\pi/n), 0)$ to $r$ and $(\operatorname{Rf}(0), 0)$ to $s$.
5. (**All regular n-gons**) If $K = g(r_0\operatorname{conv} \mathrm{Vp}_n)$ is a regular $n$-gon, with $r_0 > 0$ and $g \in \operatorname{E}(2)$, then
   $$
   \begin{aligned}
   &\operatorname{Fig}(K) \\
   &\quad = g\,\{(A, 0) : A \in \mathrm{Dp}_n\}\,g^{-1},
   \end{aligned}
   $$
   and this is isomorphic to $D_n$.
:::

## 직관

정다각형 모양의 뚜껑을 상자에 덮는 방법이 몇 가지인지 세는 것과 같습니다. 꼭짓점 하나를 정해 놓고 그것이 갈 자리를 고르면 $n$가지이고, 뚜껑의 앞뒤 가운데 어느 쪽을 위로 할지 고르면 $2$가지입니다. 모두 $2n$가지입니다.

추상대수에서 이면체군은 원 둘레에 놓인 번호 $[0], [1], \dots, [n-1]$의 치환 가운데 돌리는 것과 뒤집는 것을 모은 군으로 정의했고, 그것이 [[dihedral-group-and-polygon|이웃 관계를 지키는 치환]] 전체와 같다는 것을 보였습니다. 그때는 다각형이 그림이었을 뿐 거리도 각도 쓰지 않았습니다. 이 정리는 그 그림이 정말로 맞다는 것을 증명합니다. 거리를 지키는 평면의 운동 가운데 정다각형을 제자리에 놓는 것을 모두 모으면, 꼭짓점의 번호가 바뀌는 방식이 정확히 이면체군입니다.

$n$이 $3$ 이상이어야 하는 까닭도 그림에서 보입니다. $n$이 $2$이면 점이 둘뿐이어서 한 직선에 들고, 그 직선에 비추는 반사가 두 점을 움직이지 않습니다. 점의 번호만으로는 운동을 알 수 없게 됩니다.

## 증명

:::idea
대칭변환은 평균인 원점을 고정하므로 직교행렬이다. 그 가운데 회전은 $\mathrm{Cp}_m$을 이루고, 꼭짓점 하나를 서로 다른 꼭짓점들로 보내므로 $m \le n$이다. 알고 있는 $2n$개가 이미 들어 있으므로 그것이 전부이다.
:::

:::hint[(1)]
단위벡터 $x$, $y$에서 $\langle x, y \rangle \le 1$이고 등호는 $x = y$일 때뿐이다. 이것을 극점의 판정에 써라.
:::

:::hint[(3)]
서로 다른 두 회전행렬이 $0$이 아닌 한 벡터를 같은 벡터로 보낼 수 있는가?
:::

:::proof
아래에서 "(R1)–(R3)"은 행렬로 적은 평면의 강체 운동의 (1)–(3), "대칭 (4)" 등은 도형의 대칭변환군의 번호이다.

**2의 증명.** $v_k = \operatorname{Rt}(2\pi k/n)e_1 = \operatorname{Rf}(2\pi k/n)e_1$이다($e_1 = (1, 0)$). (R2)에 의해 $\operatorname{Rt}(2\pi j/n)\operatorname{Rt}(2\pi k/n) = \operatorname{Rt}(2\pi(j + k)/n)$이고 $\operatorname{Rf}(2\pi j/n)\operatorname{Rt}(2\pi k/n) = \operatorname{Rf}(2\pi(j - k)/n)$이다. $e_1$에서의 값을 보면 된다.

**1의 증명.** $v_j = v_k$인 것은 정확히 $2\pi(j - k)/n \in 2\pi\mathbb{Z}$일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)의 (3′)). 곧 $n \mid j - k$일 때이고, 원소는 $v_0, \dots, v_{n-1}$의 $n$개이다. (2)에 의해 $(\operatorname{Rt}(2\pi/n), 0)$은 $\mathrm{Vp}_n$을 $\mathrm{Vp}_n$으로 보내므로 평균을 고정한다(대칭 (4)). $n \ge 3$이므로 $\operatorname{Rt}(2\pi/n) \ne I$이고, 이 행렬이 고정하는 벡터는 $0$뿐이다((R3)). 따라서 평균은 $0$이다.

$\mathrm{Vp}_n$이 직선 $\{x : \langle a, x \rangle = \beta\}$($a \ne 0$)에 포함된다고 하자. 평균도 이 직선에 들므로 $\beta = 0$이다. $v_0 = e_1$이므로 $a$의 첫째 좌표는 $0$이고, 이 직선은 첫째 축이다. $v_1$이 첫째 축에 들면 $\sin(2\pi/n) = 0$이고 $2/n$이 정수가 되는데(삼각함수의 주기성의 (5)) $n \ge 3$이므로 그럴 수 없다.

$v_j$와 다른 $x \in \mathrm{Vp}_n$에서는 $\lVert v_j - x \rVert^2 = 2 - 2\langle v_j, x \rangle > 0$이므로 $\langle v_j, x \rangle < 1 = \langle v_j, v_j \rangle$이다. 극점의 (5)의 (ii)를 $x$에서의 값이 $\langle v_j, x \rangle$인 선형사상에 쓰면 $v_j \in \operatorname{ext}(\operatorname{conv} \mathrm{Vp}_n)$이다. 거꾸로 볼록 껍질의 극점은 $\mathrm{Vp}_n$의 원소이다(극점의 (5)의 (i)).

**3의 증명.** (1)과 대칭 (5)에 의해 $\operatorname{Fig}(\mathrm{Vp}_n) = \operatorname{Fig}(\operatorname{conv} \mathrm{Vp}_n)$이다. 평균이 $0$이므로 이 군의 원소는 모두 $(A, 0)$ 꼴이다(대칭 (4)). $G$를 이런 $A$ 전체의 집합이라 하자. $\mathrm{Vp}_n$은 유한집합이고 어떤 직선에도 포함되지 않으므로 $G$는 $\operatorname{O}(2)$의 유한한 부분군이고(대칭 (3)), (2)에 의해 $\mathrm{Dp}_n \subseteq G$이다. $G \cap \operatorname{SO}(2)$의 원소의 개수를 $m$이라 하자. $A, B \in G \cap \operatorname{SO}(2)$이고 $Av_0 = Bv_0$이면 $B^{-1}A$는 $0$이 아닌 벡터 $v_0$을 고정하는 회전행렬이므로 $I$이다((R3)). 따라서 $A$를 $Av_0$으로 보내는 함수는 $\mathrm{Vp}_n$으로의 단사이고 $m \le n$이다. $\mathrm{Cp}_n \subseteq G \cap \operatorname{SO}(2)$이므로 $m = n$이다. $G$에는 행렬식이 $-1$인 $\operatorname{Rf}(0)$이 있으므로 O(2)와 E(2)의 유한 부분군의 (2)의 (ii)에서 $\varphi = 0$으로 두면 $G = \mathrm{Dp}_n$이다. 개수와 고유 강체 운동에 관한 말은 그 항목의 (1)이다.

**4의 증명.** (1)에 의해 $[k]$에 $v_k$를 대응시키는 함수는 $\mathbb{Z}_n$에서 $\mathrm{Vp}_n$으로의 전단사이다. 따라서 $\sigma_f$는 $\mathbb{Z}_n$의 치환으로 하나로 정해지고, $\sigma_{fg} = \sigma_f\sigma_g$이다. (3)과 (2)에 의해 $f = (\operatorname{Rt}(2\pi j/n), 0)$이면 $\sigma_f([k]) = [k + j]$, 곧 $\sigma_f = r^j$이고, $f = (\operatorname{Rf}(2\pi j/n), 0)$이면 $\sigma_f([k]) = [j - k]$, 곧 $\sigma_f = r^j s$이다(이면체군의 (2)). $D_n$의 원소는 $0 \le j \le n - 1$인 $r^j$와 $r^j s$의 $2n$개이고 서로 다르므로(이면체군의 (4)) 대응은 전단사인 준동형이다.

**5의 증명.** (3)의 원소는 벡터 부분이 $0$이므로 대칭 (7)에 의해 $\operatorname{Fig}(r_0\operatorname{conv} \mathrm{Vp}_n) = \{(A, 0) : A \in \mathrm{Dp}_n\}$이다. 대칭 (2)를 쓰면 식이 나온다. 켤레는 동형사상이므로 (4)에 의해 $D_n$과 동형이다.
:::

## 예시와 반례

:::example[정삼각형]
$n = 3$이면 $v_0 = (1, 0)$, $v_1 = (-\tfrac{1}{2}, \tfrac{\sqrt{3}}{2})$, $v_2 = (-\tfrac{1}{2}, -\tfrac{\sqrt{3}}{2})$입니다. 대칭변환은 회전 셋과 반사 셋이고 꼭짓점의 치환은 모두 여섯이므로, 정삼각형에서는 꼭짓점을 어떻게 바꾸어 놓아도 그것을 해내는 강체 운동이 있습니다. $\operatorname{Rf}(0)$은 $v_0$을 고정하고 $v_1$과 $v_2$를 맞바꿉니다.
:::

:::example[정사각형의 두 가지 놓는 법]
$\mathrm{Vp}_4 = \{(1, 0), (0, 1), (-1, 0), (0, -1)\}$입니다. 이것을 $\sqrt{2}$배 하고 45도 돌리면 네 점 $(\pm 1, \pm 1)$이 됩니다. $\operatorname{Rt}(\pi/4)\,\mathrm{Dp}_4\operatorname{Rt}(\pi/4)^{-1}$의 반사는 $\operatorname{Rf}(2\pi j/4 + \pi/2)$ 꼴이고 이것은 다시 $\mathrm{Dp}_4$의 원소이므로, 두 정사각형의 대칭변환군은 같습니다.
:::

:::counterexample[꼭짓점의 치환이 모두 대칭은 아니다]
$n \ge 4$이면 꼭짓점의 치환은 $n!$개이고 대칭변환은 $2n$개뿐입니다. 정사각형에서 $v_0$과 $v_1$만 맞바꾸고 $v_2$, $v_3$을 그대로 두는 치환을 해내는 강체 운동은 없습니다. $v_0$과 $v_2$의 거리는 $2$인데 $v_1$과 $v_2$의 거리는 $\sqrt{2}$이기 때문입니다.
:::

## 확인 질문

:::check[정$n$각형의 대칭변환 가운데 꼭짓점을 하나도 고정하지 않는 반사가 있는 것은 언제인가?]
$n$이 짝수일 때입니다. $\operatorname{Rf}(2\pi j/n)$이 $v_k$를 고정하는 것은 $n \mid j - 2k$일 때입니다. $n$이 홀수이면 $j$마다 그런 $k$가 있습니다. $n$이 짝수이면 $j$가 홀수일 때 그런 $k$가 없고, 그 거울은 마주 보는 두 변의 가운데를 지납니다.
:::

:::check[정$n$각형의 꼭짓점 하나를 고정하는 대칭변환은 몇 개인가?]
$2$개입니다. 회전은 항등함수뿐이고, $v_k$를 고정하는 반사는 $j$가 법 $n$으로 $2k$와 같은 $\operatorname{Rf}(2\pi j/n)$ 하나입니다. 꼭짓점이 옮겨 갈 수 있는 자리의 수 $n$과 곱하면 $2n$입니다.
:::

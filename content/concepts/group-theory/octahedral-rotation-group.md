---
title: 정팔면체 회전군
title_en: Octahedral Rotation Group
aliases: [정팔면체군, 정육면체의 회전군, 정육면체 회전군, 부호 붙은 순열행렬의 군, octahedral group, rotation group of the cube]
kind: theorem
field: group-theory
msc: ["20H15", "20B30", "51M20"]
level: undergrad
summary: "세 좌표축을 자기들끼리 옮기는 직교행렬은 자리를 바꾸고 부호를 붙이는 행렬 48개이고, 그 가운데 회전 24개가 정팔면체 회전군이다. 정육면체의 대각선 네 개를 옮기는 것으로 이 군은 대칭군 S₄ 와 동형이다. 정사면체 회전군은 지표가 2 인 부분군이고, 회전극의 형은 (2, 3, 4) 이다."
requires: [real-function-space, matrix-vector-product, standard-inner-product, standard-basis, orthogonal-matrix, determinant, number-of-elements-is-unique, group, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, symmetric-group, order-of-symmetric-group, lagrange-theorem, order-of-a-permutation, rotation-group, rotation-about-an-axis, symmetry-group-of-a-figure, poles-of-a-rotation-group, pole-equation, tetrahedral-rotation-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5 Permutation Groups, 5.2 Dihedral Groups, The Motion Group of a Cube, Proposition 5.26 과 Theorem 5.27, p.69–70; 5.4 Exercises, 15, p.72; 14 Group Actions, 14.5 Exercises, 11, p.179; 부록 B Hints and Answers, 14.5.11, p.328"
    checked: original
    note: "출처는 정육면체의 운동군의 원소가 24개라는 것을 면의 자리로 세고, 네 대각선에 작용시켜 S₄ 임을 보인다. 여기서는 세 축을 옮기는 행렬로 정의해 24개를 세고, 대각선에 작용하는 준동형의 핵이 자명함을 보인 뒤 개수를 맞춘다. 정사면체 회전군과의 관계 (3)과 회전극 (5)의 증명은 여기서 적은 것이다. 5.4 의 연습문제 15 는 대각선의 치환마다 정육면체의 어떤 운동이 대응하는지를 묻는다. 예시 '90도 회전과 대각선'이 그런 대응 하나이다. 14.5.11 의 힌트는 운동 24개를 축의 종류별로 세고, 예시 '회전 24개의 목록'과 같은 목록이다."
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.15 (2)와 증명 (2)–(3), p.166; 5 Reflection groups, 5a. Cube symmetries, Theorem 5.2, p.109, Theorem 5.4, p.110, Theorem 5.5, p.110–111, Definition 5.8, p.111, Theorem 5.9 와 그 앞의 N = 3 인 경우, p.112–113"
    checked: original
    note: "출처는 정육면체의 방향을 지키는 대칭군이 S₄ 이고 네 대각선의 치환으로 나타난다고 적는다. 정팔면체의 군이 같다는 것도 그곳에 있다. 5장은 n차원 정육면체의 대칭군을 부호 붙은 순열행렬 전체로 적고 원소가 2ⁿn! 개, 방향을 지키는 것은 그 절반이라고 센다. n = 3 이면 (1)의 48개와 24개이다. 정육면체의 대칭과 좌표축의 대칭이 같다는 (2)의 내용과, 축의 치환과 부호로 나누는 반직곱도 있다. 반례 '축의 치환만으로는 부족하다'가 이 나눔과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 준다. $\operatorname{O}(3)$과 $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]], $S_3$과 $S_4$는 [[symmetric-group|대칭군]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $v_1, \dots, v_4$, $X_T$, $AX$, $A_\sigma$, $\mathrm{Ts}$는 [[tetrahedral-rotation-group|정사면체 회전군]]의 것이고, 회전극과 그 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]]의 것이다. $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이다.

**두 점집합.** $X_O = \{e_1, -e_1, e_2, -e_2, e_3, -e_3\}$이라 하고, 성분이 모두 $1$이나 $-1$인 벡터 여덟 개의 집합을 $X_C$라 한다. $X_C = \{\pm v_1, \pm v_2, \pm v_3, \pm v_4\}$이다.

**정팔면체 회전군.**
$$
\mathrm{Os} = \{A \in \operatorname{SO}(3) : AX_O = X_O\}
$$
를 **정팔면체 회전군**(octahedral rotation group)이라 한다.

다음이 성립한다.

1. (**부호 붙은 순열행렬**) $A \in \operatorname{O}(3)$이 $AX_O = X_O$를 만족하는 것은 정확히 $\pi \in S_3$과 $\varepsilon_1, \varepsilon_2, \varepsilon_3 \in \{1, -1\}$이 있어 $Ae_i = \varepsilon_ie_{\pi(i)}$($i = 1, 2, 3$)일 때이다. 이런 $A$는 $48$개이고 그 가운데 $\operatorname{SO}(3)$에 드는 것은 $24$개이다. 곧 $|\mathrm{Os}| = 24$이다.
2. (**정육면체**) $A \in \operatorname{O}(3)$이면, $AX_C = X_C$인 것은 정확히 $AX_O = X_O$일 때이다. $\operatorname{Fig}(X_O) = \operatorname{Fig}(X_C)$이고, 그 가운데 고유 강체 운동은 $\{(A, 0) : A \in \mathrm{Os}\}$이다.
3. (**정사면체 회전군과의 관계**) $\mathrm{Ts}$는 $\mathrm{Os}$의 지표가 $2$인 부분군이다. $g \in \mathrm{Os}$이면 $g \in \mathrm{Ts}$일 때 $gX_T = X_T$이고, $g \notin \mathrm{Ts}$일 때 $gX_T = \{-v_1, -v_2, -v_3, -v_4\}$이다.
4. (**네 대각선**) $g \in \mathrm{Os}$마다 모든 $i$에서 $gv_i$가 $v_{\sigma(i)}$이거나 $-v_{\sigma(i)}$인 $\sigma \in S_4$가 정확히 하나 있다. $g$에서의 값이 이 $\sigma$인 함수는 $\mathrm{Os}$에서 $S_4$로의 [[group-isomorphism|동형사상]]이고, $\mathrm{Ts}$를 교대군 $A_4$로 보낸다. $\mathrm{Os}$의 원소의 위수는 $1$, $2$, $3$, $4$ 가운데 하나이다.
5. (**회전극**) $\mathrm{Os}$의 회전극의 형은 $(2, 3, 4)$이다. 위수가 $4$인 궤도는 $X_O$, 위수가 $3$인 궤도는 $\{\tfrac{1}{\sqrt3}v : v \in X_C\}$이고, 위수가 $2$인 궤도는 $i < j$와 부호를 바꾸어 얻는 $\tfrac{1}{\sqrt2}(\pm e_i \pm e_j)$ 꼴의 열두 벡터로 이루어진다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. $\operatorname{O}(3)$ and $\operatorname{SO}(3)$ are as in "Orthogonal and Rotation Groups", $S_3$ and $S_4$ are symmetric groups, $\operatorname{Fig}$ is as in "Symmetry Group of a Figure", and the index is that of a subgroup. $v_1, \dots, v_4$, $X_T$, $AX$, $A_\sigma$, $\mathrm{Ts}$ are as in "Tetrahedral Rotation Group", and poles and pole types are as in "Poles of a Finite Rotation Group". $e_1$, $e_2$, $e_3$ is the standard basis.

**Two sets of points.** Let $X_O = \{e_1, -e_1, e_2, -e_2, e_3, -e_3\}$, and let $X_C$ be the set of the eight vectors all of whose components are $1$ or $-1$. We have $X_C = \{\pm v_1, \pm v_2, \pm v_3, \pm v_4\}$.

**The octahedral rotation group.** The group
$$
\mathrm{Os} = \{A \in \operatorname{SO}(3) : AX_O = X_O\}
$$
is called the **octahedral rotation group**.

The following hold.

1. (**Signed permutation matrices**) A matrix $A \in \operatorname{O}(3)$ satisfies $AX_O = X_O$ exactly when there are $\pi \in S_3$ and $\varepsilon_1, \varepsilon_2, \varepsilon_3 \in \{1, -1\}$ with $Ae_i = \varepsilon_ie_{\pi(i)}$ for $i = 1, 2, 3$. There are $48$ such $A$, and $24$ of them are in $\operatorname{SO}(3)$. That is, $|\mathrm{Os}| = 24$.
2. (**The cube**) For $A \in \operatorname{O}(3)$ we have $AX_C = X_C$ exactly when $AX_O = X_O$. Moreover $\operatorname{Fig}(X_O) = \operatorname{Fig}(X_C)$, and the proper rigid motions in it are $\{(A, 0) : A \in \mathrm{Os}\}$.
3. (**Relation to the tetrahedral group**) $\mathrm{Ts}$ is a subgroup of $\mathrm{Os}$ of index $2$. For $g \in \mathrm{Os}$ we have $gX_T = X_T$ if $g \in \mathrm{Ts}$, and $gX_T = \{-v_1, -v_2, -v_3, -v_4\}$ if $g \notin \mathrm{Ts}$.
4. (**The four diagonals**) For each $g \in \mathrm{Os}$ there is exactly one $\sigma \in S_4$ such that $gv_i$ is $v_{\sigma(i)}$ or $-v_{\sigma(i)}$ for every $i$. The function with value this $\sigma$ at $g$ is an isomorphism from $\mathrm{Os}$ to $S_4$, and it sends $\mathrm{Ts}$ onto the alternating group $A_4$. The order of an element of $\mathrm{Os}$ is one of $1$, $2$, $3$, $4$.
5. (**Poles**) The pole type of $\mathrm{Os}$ is $(2, 3, 4)$. The orbit of order $4$ is $X_O$, the orbit of order $3$ is $\{\tfrac{1}{\sqrt3}v : v \in X_C\}$, and the orbit of order $2$ consists of the twelve vectors of the form $\tfrac{1}{\sqrt2}(\pm e_i \pm e_j)$ with $i < j$ and all choices of signs.
:::

## 직관

주사위를 손에 쥐고 제자리에 포개는 방법을 셉니다. 위에 올 면을 고르는 방법이 여섯, 그다음 앞에 올 면을 고르는 방법이 넷이므로 모두 $24$가지입니다. 이것을 좌표로 옮기면, 세 좌표축의 방향을 어느 축의 어느 쪽으로 보낼지를 정하는 일이 됩니다. 행렬로는 각 행과 각 열에 $1$이나 $-1$이 하나씩 있고 나머지는 $0$인 행렬입니다.

면의 한가운데는 $\pm e_i$ 방향에 있고 꼭짓점은 $(\pm1, \pm1, \pm1)$에 있습니다. 면의 한가운데 여섯 점을 꼭짓점으로 하는 도형이 정팔면체입니다. 두 도형은 서로를 정하므로 대칭도 같습니다.

이 $24$개를 세 축의 치환으로 보면 부호가 남아 복잡합니다. 대신 꼭짓점을 잇는 긴 대각선 네 개를 봅니다. 주사위를 돌리면 대각선 네 개가 자리를 바꾸는데, 대각선을 모두 제자리에 두는 회전은 가만히 두는 것뿐입니다. 그래서 회전과 대각선의 치환이 하나씩 맞고, 두 쪽의 개수가 모두 $24$이므로 모든 치환이 나타납니다.

## 증명

:::idea
표준기저의 상으로 행렬을 센다. 대각선의 치환으로 가는 준동형은 핵이 자명하고, 두 군의 원소가 똑같이 24개이다.
:::

:::hint[(2)]
$X_C$에서 거리가 $2$인 두 점의 차는 무엇인가?
:::

:::hint[(4)]
모든 대각선을 제자리에 두는 $g$는 $gv_i = \delta_iv_i$를 만족한다. $v_1 + v_2 + v_3 + v_4 = 0$에 $g$를 적용하면 $\delta_i$들은 어떤 관계인가?
:::

:::proof
**1의 증명.** $AX_O = X_O$이면 $Ae_i = \varepsilon_ie_{\pi(i)}$로 쓸 수 있고, $Ae_1, Ae_2, Ae_3$은 직교하므로 $\pi(1), \pi(2), \pi(3)$은 서로 다르다. 거꾸로 $\pi \in S_3$과 부호가 주어지면 $Ae_i = \varepsilon_ie_{\pi(i)}$인 행렬 $A$는 열이 정규직교 열이므로 직교행렬이고 $X_O$를 $X_O$로 보낸다. 이런 $A$는 $6 \cdot 8 = 48$개이다. $D = \operatorname{diag}(-1, 1, 1)$을 오른쪽에 곱하면 행렬식의 부호가 바뀌고 두 번 곱하면 처음으로 돌아온다. 따라서 $48$개 가운데 행렬식이 $1$인 것과 $-1$인 것은 $24$개씩이다.

**2의 증명.** $AX_O = X_O$이면 $A(x_1, x_2, x_3)$은 $x_1, x_2, x_3$의 자리를 바꾸고 부호를 붙인 벡터이므로 $AX_C \subseteq X_C$이고, $A$가 단사이므로 $AX_C = X_C$이다. 거꾸로 $AX_C = X_C$라 하자. $X_C$의 두 점의 거리의 제곱은 다른 성분의 개수의 $4$배이므로, 거리가 $2$인 두 점의 차는 $2e_i$이거나 $-2e_i$이다. 또 $2e_i = (e_1 + e_2 + e_3) - (e_1 + e_2 + e_3 - 2e_i)$는 그런 차이다. $A$는 거리를 지키므로 $2Ae_i$도 $X_C$의 거리가 $2$인 두 점의 차이고 $Ae_i \in X_O$이다. $A(-e_i) = -Ae_i$이므로 $AX_O \subseteq X_O$이고 $AX_O = X_O$이다. $X_O$와 $X_C$의 평균은 둘 다 $0$이므로 $\operatorname{Fig}$의 원소는 $(A, 0)$ 꼴이고(도형의 대칭변환군의 (4)) 뒤의 말이 나온다.

**4의 증명.** $g \in \mathrm{Os}$라 하자. (2)에 의해 $gv_i \in X_C$이므로 $gv_i = \delta_iv_{\sigma(i)}$, $\delta_i \in \{1, -1\}$로 쓸 수 있다. $X_C$의 여덟 벡터 $\pm v_i$는 서로 다르므로 $\sigma(i)$와 $\delta_i$는 하나로 정해진다. $\sigma(i) = \sigma(j)$이면 $gv_i = \pm gv_j$이고 $v_i = \pm v_j$이므로 $i = j$이다. 곧 $\sigma \in S_4$이다. $g$, $g'$에 $\sigma$, $\sigma'$이 대응하면 $gg'v_i$는 $\pm v_{\sigma(\sigma'(i))}$이므로 이 대응 $\Phi : \mathrm{Os} \to S_4$는 준동형이다.

$\Phi(g)$가 항등치환이면 $gv_i = \delta_iv_i$이다. $v_1 + v_2 + v_3 + v_4 = 0$이므로 $\delta_1v_1 + \delta_2v_2 + \delta_3v_3 + \delta_4v_4 = 0$이고, 정사면체 회전군의 (1)에 의해 $\delta_i$는 모두 같다. $v_1, v_2, v_3$이 기저이므로 $g = I$이거나 $g = -I$이고, $\det(-I) = -1$이므로 $g = I$이다. 핵이 자명하므로 $\Phi$는 단사이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)), $|\mathrm{Os}| = 24 = |S_4|$이므로 전단사이다. $S_4$의 원소의 위수는 순환 분해의 길이들의 최소공배수이고([[order-of-a-permutation|치환의 위수]]의 (2)), 길이의 합이 $4$이므로 $1$, $2$, $3$, $4$ 가운데 하나이다.

$\sigma \in A_4$이면 $A_\sigma \in \operatorname{SO}(3)$이고 $A_\sigma v_i = v_{\sigma(i)}$이므로 $A_\sigma X_C = X_C$이다. (2)에 의해 $A_\sigma \in \mathrm{Os}$이고 $\Phi(A_\sigma) = \sigma$이다. 따라서 $\mathrm{Ts} \subseteq \mathrm{Os}$이고 $\Phi$는 $\mathrm{Ts}$를 $A_4$로 보낸다.

**3의 증명.** $|\mathrm{Os}| = 24$이고 $|\mathrm{Ts}| = 12$이므로 지표는 $2$이다. $g \in \mathrm{Ts}$이면 정의에 의해 $gX_T = X_T$이다. $g \in \mathrm{Os}$이고 $g \notin \mathrm{Ts}$라 하자. $\Phi$가 단사이고 $\Phi(\mathrm{Ts}) = A_4$이므로 $\sigma = \Phi(g)$는 홀치환이고 $\det A_\sigma = -1$이다. $h = -A_\sigma$는 $\operatorname{SO}(3)$의 원소이고 $X_C$를 지키므로 $h \in \mathrm{Os}$이고 $\Phi(h) = \sigma$이다. 따라서 $g = h = -A_\sigma$이고 $gX_T = -X_T$이다.

**5의 증명.** [[pole-equation|회전극의 등식의 풀이]]에 의해 $N = 24$인 형은 $(24, 24)$, $(2, 2, 12)$, $(2, 3, 4)$ 가운데 하나이다. 위수가 $r$인 회전극이 있으면 위수가 $r$인 원소가 있으므로(회전극의 (1)) (4)에 의해 형은 $(2, 3, 4)$이다. 궤도의 원소는 차례로 $12$, $8$, $6$개이다.

$\operatorname{Rot}(e_3, \pi/2)$는 $e_1$을 $e_2$로, $e_2$를 $-e_1$로 보내고 $e_3$을 고정하므로 $\mathrm{Os}$의 원소이고 위수는 $4$이다. 따라서 $e_3$은 위수가 $4$의 배수, 곧 $4$인 회전극이고 그 궤도는 $X_O$에 들며 원소가 $6$개이므로 $X_O$이다. $\tfrac{1}{\sqrt3}v_1$은 위수가 $3$인 원소 $P$가 고정하므로 위수가 $3$인 회전극이고, 그 궤도는 $\{\tfrac{1}{\sqrt3}v : v \in X_C\}$에 들며 원소가 $8$개이므로 이 집합이다. $(x_1, x_2, x_3)$을 $(x_2, x_1, -x_3)$으로 보내는 행렬은 $\mathrm{Os}$의 원소이고 $I$가 아니며 $w = \tfrac{1}{\sqrt2}(e_1 + e_2)$를 고정한다. 따라서 $w$는 회전극이고, 앞의 두 궤도에 들지 않으므로 위수가 $2$이다. (1)에 의해 그 궤도의 원소는 모두 $\tfrac{1}{\sqrt2}(\pm e_i \pm e_j)$ 꼴이다. 이런 벡터는 $3 \cdot 4 = 12$개이고 궤도의 원소도 $12$개이므로 둘은 같다.
:::

## 예시와 반례

:::example[90도 회전과 대각선]
$g = \operatorname{Rot}(e_3, \pi/2)$는 $g(x_1, x_2, x_3) = (-x_2, x_1, x_3)$입니다. $gv_1 = (-1, 1, 1) = -v_2$, $gv_2 = (1, 1, -1) = -v_4$, $gv_4 = (1, -1, 1) = -v_3$, $gv_3 = (-1, -1, -1) = -v_1$입니다. 대각선은 $v_1$, $v_2$, $v_4$, $v_3$의 차례로 돌아가고, 대응하는 치환은 $(1\ 2\ 4\ 3)$입니다. 홀치환이므로 $g$는 $\mathrm{Ts}$에 들지 않고, 실제로 $X_T$의 네 점을 모두 $-X_T$로 보냅니다.
:::

:::example[회전 24개의 목록]
항등원이 하나, 면의 한가운데를 지나는 축의 90도, 180도, 270도 회전이 $3 \cdot 3 = 9$개, 대각선을 축으로 한 120도, 240도 회전이 $4 \cdot 2 = 8$개, 마주 보는 모서리의 한가운데를 지나는 축의 반바퀴 회전이 $6$개입니다. 모두 $1 + 9 + 8 + 6 = 24$개입니다.
:::

:::counterexample[축의 치환만으로는 부족하다]
$g \in \mathrm{Os}$에 세 좌표축의 치환 $\pi \in S_3$을 대응시키는 것도 준동형이지만 단사가 아닙니다. $\operatorname{diag}(1, -1, -1)$은 $I$가 아닌데 세 축을 모두 제자리에 둡니다. 핵은 $\mathrm{Ds}_2$의 네 원소입니다.
:::

## 확인 질문

:::check[$\mathrm{Os}$에서 위수가 $2$인 원소는 몇 개인가? 그 가운데 $\mathrm{Ts}$에 드는 것은 몇 개인가?]
아홉입니다. 좌표축의 반바퀴 회전 셋과 $\tfrac{1}{\sqrt2}(\pm e_i \pm e_j)$를 축으로 한 반바퀴 회전 여섯입니다. $\mathrm{Ts}$에 드는 것은 앞의 셋입니다. $S_4$로 옮기면 앞의 셋은 $(1\ 2)(3\ 4)$ 꼴이고 뒤의 여섯은 호환입니다.
:::

:::check[$X_C$를 지키는 직교행렬은 $48$개이다. $X_T$를 지키는 직교행렬은 몇 개이고, 그 가운데 $\mathrm{Os}$에 드는 것은 몇 개인가?]
$X_T$를 지키는 것은 치환마다 하나씩 $24$개이고, 그 가운데 행렬식이 $1$인 $12$개, 곧 $\mathrm{Ts}$만 $\mathrm{Os}$에 듭니다. $24$개라는 수는 $|\mathrm{Os}|$와 같지만 같은 집합이 아닙니다.
:::

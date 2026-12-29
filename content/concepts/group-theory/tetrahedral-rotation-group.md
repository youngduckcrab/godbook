---
title: 정사면체 회전군
title_en: Tetrahedral Rotation Group
aliases: [정사면체군, 정사면체의 회전군, tetrahedral group, rotation group of the tetrahedron]
kind: theorem
field: group-theory
msc: ["20H15", "20B30", "51M20"]
level: undergrad
summary: "정육면체의 꼭짓점을 하나 걸러 잡은 네 점을 자기들끼리 옮기는 직교행렬은 네 점의 치환과 하나씩 대응하고, 행렬식은 치환의 부호이다. 그 가운데 회전만 모은 정사면체 회전군은 원소가 12개이고 교대군 A₄ 와 동형이다. 회전극의 형은 (2, 3, 3) 이다."
requires: [real-function-space, matrix-vector-product, standard-inner-product, determinant, determinant-of-product, basis, linear-independence, linear-map-determined-by-basis, orthogonal-matrix, number-of-elements-is-unique, group, subgroup, group-homomorphism, group-isomorphism, symmetric-group, cycle-permutation, product-of-transpositions, sign-of-a-permutation, alternating-group, rotation-group, isometries-as-products-of-reflections, symmetry-group-of-a-figure, poles-of-a-rotation-group, pole-equation, cyclic-and-dihedral-rotation-groups, finite-sums-in-a-ring]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.15 (1)과 증명 (1), p.166"
    checked: original
    note: "출처는 정사면체의 대칭군이 S₄ 이고 방향을 지키는 것은 A₄ 라고 진술하며 5장의 경험에서 나온다고 적는다. −1 이 정사면체의 대칭이 아니라는 것도 그 증명에 있고, 반례 '−I 는 네 점을 지키지 않는다'와 같은 내용이다. 여기서는 네 점의 좌표로 치환마다 직교행렬을 만들고 행렬식이 부호와 같다는 것을 반사로 증명한다. (4)의 회전극은 여기서 계산한 것이다."
  - ref: judson-abstract-algebra
    loc: "5 Permutation Groups, 5.4 Exercises, Exercise 16, p.72"
    checked: original
    note: "정사면체의 강체 운동의 군을 구하고 A₄ 와 같음을 보이라는 문제이다. (3)의 동형이 이것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15 의 증명, p.168; 6.2.5 Geometrisation of orbifolds, Table 6.1, p.164"
    checked: original
    note: "출처는 안정자의 위수가 (2, 3, 3)인 군의 궤도의 크기가 (6, 4, 4)이고 원소가 넷인 궤도가 정사면체의 꼭짓점이라고 적는다. (4)의 궤도와 같다. 표의 설명에는 이 군이 A₄ 와 동형이라는 말이 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 준다. $\operatorname{O}(3)$과 $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]], $S_4$와 $A_4$는 [[symmetric-group|대칭군]]과 [[alternating-group|교대군]], $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\mathrm{Ds}_2$는 [[cyclic-and-dihedral-rotation-groups|공간의 이면체 회전군]]의 것이다. 회전극과 그 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]]의 것이다. $\mathbb{R}^3$의 부분집합 $X$와 $3 \times 3$ 행렬 $A$에 대하여 $AX = \{Ax : x \in X\}$로 쓴다.

**네 점.**
$$
\begin{aligned}
v_1 &= (1, 1, 1), & v_2 &= (1, -1, -1), \\
v_3 &= (-1, 1, -1), & v_4 &= (-1, -1, 1)
\end{aligned}
$$
이라 하고 $X_T = \{v_1, v_2, v_3, v_4\}$로 둔다.

**정사면체 회전군.**
$$
\mathrm{Ts} = \{A \in \operatorname{SO}(3) : AX_T = X_T\}
$$
를 **정사면체 회전군**(tetrahedral rotation group)이라 한다. 또
$$
P = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
으로 둔다. $P(x_1, x_2, x_3) = (x_3, x_1, x_2)$이다.

다음이 성립한다.

1. (**네 점의 내적**) $\lVert v_i \rVert^2 = 3$이고, $i \ne j$이면 $\langle v_i, v_j \rangle = -1$이다. 실수 $c_1, \dots, c_4$에서 $c_1v_1 + c_2v_2 + c_3v_3 + c_4v_4 = 0$인 것은 정확히 $c_1 = c_2 = c_3 = c_4$일 때이다. 네 점 가운데 어느 셋도 $\mathbb{R}^3$의 기저를 이룬다.
2. (**치환마다 직교행렬 하나**) $\sigma \in S_4$마다 모든 $i$에서 $A_\sigma v_i = v_{\sigma(i)}$인 $3 \times 3$ 행렬 $A_\sigma$가 정확히 하나 있다. $A_\sigma \in \operatorname{O}(3)$이고
   $$
   \det A_\sigma = \operatorname{sgn}\sigma
   $$
   이다. $\sigma$에서의 값이 $A_\sigma$인 함수는 $S_4$에서 $\{A \in \operatorname{O}(3) : AX_T = X_T\}$로의 [[group-isomorphism|동형사상]]이다. 또 $\operatorname{Fig}(X_T) = \{(A_\sigma, 0) : \sigma \in S_4\}$이고, 그 가운데 고유 강체 운동은 $\{(A, 0) : A \in \mathrm{Ts}\}$이다.
3. (**원소**) $\mathrm{Ts} = \{A_\sigma : \sigma \in A_4\} \cong A_4$이고 원소는 $12$개이다. $\mathrm{Ds}_2 \subseteq \mathrm{Ts}$, $P \in \mathrm{Ts}$이고 $P$의 위수는 $3$이며
   $$
   \begin{aligned}
   \mathrm{Ts} = \{DP^k :\ &D \in \mathrm{Ds}_2, \\
   &k \in \{0, 1, 2\}\}
   \end{aligned}
   $$
   이다. $\mathrm{Ts}$에서 $I$가 아닌 원소의 위수는 $\mathrm{Ds}_2$의 세 원소에서 $2$이고 나머지 여덟에서 $3$이다.
4. (**회전극**) $\mathrm{Ts}$의 회전극의 형은 $(2, 3, 3)$이다. 위수가 $2$인 궤도는 $\{\pm e_1, \pm e_2, \pm e_3\}$이고, 위수가 $3$인 두 궤도는 $\{\tfrac{1}{\sqrt3}v_1, \dots, \tfrac{1}{\sqrt3}v_4\}$와 $\{-\tfrac{1}{\sqrt3}v_1, \dots, -\tfrac{1}{\sqrt3}v_4\}$이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. $\operatorname{O}(3)$ and $\operatorname{SO}(3)$ are as in "Orthogonal and Rotation Groups", $S_4$ and $A_4$ are the symmetric and alternating groups, $\operatorname{sgn}$ is the sign of a permutation, $\operatorname{Fig}$ is as in "Symmetry Group of a Figure", and $\mathrm{Ds}_2$ is as in "Cyclic and Dihedral Rotation Groups in Space". Poles and pole types are as in "Poles of a Finite Rotation Group". For a subset $X$ of $\mathbb{R}^3$ and a $3 \times 3$ matrix $A$ write $AX = \{Ax : x \in X\}$.

**Four points.** Put
$$
\begin{aligned}
v_1 &= (1, 1, 1), & v_2 &= (1, -1, -1), \\
v_3 &= (-1, 1, -1), & v_4 &= (-1, -1, 1)
\end{aligned}
$$
and $X_T = \{v_1, v_2, v_3, v_4\}$.

**The tetrahedral rotation group.** The group
$$
\mathrm{Ts} = \{A \in \operatorname{SO}(3) : AX_T = X_T\}
$$
is called the **tetrahedral rotation group**. Also put
$$
P = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix},
$$
so that $P(x_1, x_2, x_3) = (x_3, x_1, x_2)$.

The following hold.

1. (**Inner products**) $\lVert v_i \rVert^2 = 3$, and $\langle v_i, v_j \rangle = -1$ if $i \ne j$. For real $c_1, \dots, c_4$ we have $c_1v_1 + c_2v_2 + c_3v_3 + c_4v_4 = 0$ exactly when $c_1 = c_2 = c_3 = c_4$. Any three of the four points form a basis of $\mathbb{R}^3$.
2. (**One orthogonal matrix for each permutation**) For each $\sigma \in S_4$ there is exactly one $3 \times 3$ matrix $A_\sigma$ with $A_\sigma v_i = v_{\sigma(i)}$ for all $i$. We have $A_\sigma \in \operatorname{O}(3)$ and
   $$
   \det A_\sigma = \operatorname{sgn}\sigma.
   $$
   The function with value $A_\sigma$ at $\sigma$ is an isomorphism from $S_4$ to $\{A \in \operatorname{O}(3) : AX_T = X_T\}$. Moreover $\operatorname{Fig}(X_T) = \{(A_\sigma, 0) : \sigma \in S_4\}$, and the proper rigid motions in it are $\{(A, 0) : A \in \mathrm{Ts}\}$.
3. (**Elements**) $\mathrm{Ts} = \{A_\sigma : \sigma \in A_4\} \cong A_4$, and it has $12$ elements. We have $\mathrm{Ds}_2 \subseteq \mathrm{Ts}$ and $P \in \mathrm{Ts}$, the order of $P$ is $3$, and
   $$
   \begin{aligned}
   \mathrm{Ts} = \{DP^k :\ &D \in \mathrm{Ds}_2, \\
   &k \in \{0, 1, 2\}\}
   \end{aligned}.
   $$
   Among the elements of $\mathrm{Ts}$ other than $I$, the three in $\mathrm{Ds}_2$ have order $2$ and the other eight have order $3$.
4. (**Poles**) The pole type of $\mathrm{Ts}$ is $(2, 3, 3)$. The orbit of order $2$ is $\{\pm e_1, \pm e_2, \pm e_3\}$, and the two orbits of order $3$ are $\{\tfrac{1}{\sqrt3}v_1, \dots, \tfrac{1}{\sqrt3}v_4\}$ and $\{-\tfrac{1}{\sqrt3}v_1, \dots, -\tfrac{1}{\sqrt3}v_4\}$.
:::

## 직관

정육면체의 꼭짓점 여덟 개를 바둑판처럼 번갈아 두 색으로 칠합니다. 한 색의 꼭짓점 넷이 $X_T$입니다. 네 점은 어느 둘을 잡아도 거리가 같습니다. 면의 대각선만큼 떨어져 있기 때문입니다. 네 점이 이렇게 평등하면 이름표를 어떻게 바꿔 달아도 거리가 그대로입니다. 그래서 치환 $24$가지가 모두 직교행렬로 실현됩니다.

그러나 두 점만 맞바꾸고 나머지 둘을 가만히 두는 일은 거울로만 할 수 있습니다. 치환 하나는 두 점 맞바꾸기를 거듭한 것이고, 맞바꾸기를 한 번 할 때마다 거울을 한 번 지납니다. 거울을 짝수 번 지나야 실제로 돌려서 할 수 있는 운동이 됩니다. 홀짝으로 갈라지는 이 구분이 바로 치환의 부호이고, 절반인 $12$개가 남습니다.

$12$개는 두 종류입니다. 꼭짓점 하나를 고정하고 나머지 셋을 돌리는 120도 회전이 여덟, 네 점을 두 쌍으로 맞바꾸는 반바퀴 회전이 셋, 그리고 항등원입니다. 꼭짓점 $v_i$의 반대쪽 $-v_i$에는 점이 없으므로, 위수가 $3$인 회전극은 꼭짓점 쪽과 그 반대쪽이 다른 궤도로 갈라집니다.

## 증명

:::idea
네 점 사이의 내적이 모두 같으므로 치환이 내적을 지키는 선형사상을 준다. 호환은 반사이고, 행렬식과 부호는 둘 다 준동형이므로 호환에서만 맞춰 보면 된다.
:::

:::hint[(2)]
$v_i$와 $v_j$를 맞바꾸고 나머지 둘을 고정하는 반사의 거울은 어떤 벡터와 수직인가?
:::

:::hint[(4)]
$N = 12$인 회전극의 형은 셋뿐이다. $A_4$에 위수가 $6$이나 $12$인 원소가 있는가?
:::

:::proof
**1의 증명.** 내적은 바로 계산된다. $v_1 + v_2 + v_3 + v_4 = 0$이므로 $c_i$가 모두 같으면 일차결합은 $0$이다. 거꾸로 $\sum c_iv_i = 0$이라 하고 $c = c_1 + c_2 + c_3 + c_4$라 하자. $v_j$와 내적하면 $0 = 3c_j - (c - c_j) = 4c_j - c$이므로 모든 $c_j$는 $c/4$이다. 특히 $c_j$ 하나가 $0$이면 모두 $0$이므로 네 점 가운데 어느 셋도 일차독립이고, $\mathbb{R}^3$의 기저이다.

**2의 증명.** $v_1, v_2, v_3$은 기저이므로 $i = 1, 2, 3$에서 $A_\sigma v_i = v_{\sigma(i)}$인 행렬 $A_\sigma$가 정확히 하나 있다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)). $v_4 = -(v_1 + v_2 + v_3)$이고 $v_{\sigma(4)}$는 나머지 세 $v_{\sigma(i)}$의 합의 $-1$배이므로 $A_\sigma v_4 = v_{\sigma(4)}$이다. $i, j \le 3$에서 $\langle A_\sigma v_i, A_\sigma v_j \rangle = \langle v_i, v_j \rangle$이고 양변은 쌍선형이므로 모든 $x$, $y$에서 $\langle A_\sigma x, A_\sigma y \rangle = \langle x, y \rangle$이다. 따라서 $A_\sigma$는 직교행렬이다([[orthogonal-matrix|직교행렬]]의 (2)).

$A_\sigma A_\tau v_i = v_{\sigma(\tau(i))}$이므로 유일성에 의해 $A_\sigma A_\tau = A_{\sigma\tau}$이다. $v_1, \dots, v_4$가 서로 다르므로 $\sigma$에 $A_\sigma$를 대응시키는 함수는 단사이고, $A \in \operatorname{O}(3)$이 $X_T$를 $X_T$로 보내면 $A$는 네 점의 치환을 주므로 $A = A_\sigma$인 $\sigma$가 있다. 곧 이 함수는 진술의 동형사상이다. $X_T$의 평균은 $0$이므로 $\operatorname{Fig}(X_T)$의 원소는 모두 $(A, 0)$ 꼴이다(도형의 대칭변환군의 (4)).

$\sigma = (i\ j)$가 호환이라 하고 $a = v_i - v_j$라 하자. $\lVert a \rVert^2 = 3 + 3 + 2 = 8$이고 $\langle v_i, a \rangle = 4$이므로, 원점을 지나고 $a$에 수직인 평면에 대한 반사는 $v_i$를 $v_i - \tfrac{2 \cdot 4}{8}a = v_j$로 보내고, 반사이므로 $v_j$를 $v_i$로 보낸다. $k$가 $i$도 $j$도 아니면 $\langle v_k, a \rangle = -1 + 1 = 0$이므로 $v_k$는 고정된다. 따라서 $A_\sigma$는 이 반사의 행렬이고 $\det A_\sigma = -1$이다([[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (1)). $\sigma$에서의 값이 $\det A_\sigma$인 함수와 $\operatorname{sgn}$은 둘 다 $S_4$에서 $\{1, -1\}$로의 준동형이고 호환에서 값이 모두 $-1$이다. 모든 치환은 호환의 곱이므로([[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)) 두 함수는 같다.

**3의 증명.** (2)에 의해 $\mathrm{Ts} = \{A_\sigma : \operatorname{sgn}\sigma = 1\}$이고 이것은 $A_4$와 동형이다. 원소는 $12$개이다(교대군의 (5)). $\operatorname{diag}(1, -1, -1)$은 $v_1$과 $v_2$를, $v_3$과 $v_4$를 맞바꾼다. $\operatorname{diag}(-1, 1, -1)$은 $v_1$과 $v_3$을, $v_2$와 $v_4$를 맞바꾸고, $\operatorname{diag}(-1, -1, 1)$은 $v_1$과 $v_4$를, $v_2$와 $v_3$을 맞바꾼다. 셋 다 행렬식이 $1$이므로 $\mathrm{Ds}_2 \subseteq \mathrm{Ts}$이다. $P$의 열은 차례로 $e_2$, $e_3$, $e_1$이고 $e_2 \times e_3 = e_1$이므로 $P \in \operatorname{SO}(3)$이다(직교군과 회전군의 (5)). $P$는 $v_1$을 고정하고 $v_2$를 $v_3$으로, $v_3$을 $v_4$로, $v_4$를 $v_2$로 보내므로 $P \in \mathrm{Ts}$이고 위수는 $3$이다.

$D, D' \in \mathrm{Ds}_2$이고 $DP^k = D'P^l$($k, l \in \{0, 1, 2\}$)이면 $P^{k-l} = D^{-1}D'$은 대각행렬이다. $P$와 $P^2$은 대각행렬이 아니므로 $k = l$이고 $D = D'$이다. 따라서 진술의 곱 $12$개는 서로 다르고 $\mathrm{Ts}$ 전체이다. $A_4$에서 위수가 $2$인 원소는 셋이고 위수가 $3$인 원소는 여덟이다(교대군의 (5)). $\mathrm{Ds}_2$의 $I$ 아닌 세 원소의 위수가 $2$이므로 나머지 여덟의 위수는 $3$이다.

**4의 증명.** [[pole-equation|회전극의 등식의 풀이]]에 의해 $N = 12$인 회전극의 형은 $(12, 12)$, $(2, 2, 6)$, $(2, 3, 3)$ 가운데 하나이다. 위수가 $r$인 회전극이 있으면 위수가 $r$인 원소가 있다(회전극의 (1)). $\mathrm{Ts}$에는 위수가 $6$이나 $12$인 원소가 없으므로 형은 $(2, 3, 3)$이다.

$P$가 $\tfrac{1}{\sqrt3}v_1$을 고정하므로 이것은 회전극이고 그 위수는 $3$의 배수, 곧 $3$이다(회전극의 (4)). $\mathrm{Ds}_2$가 $v_1$을 네 점 모두로 옮기고 $\mathrm{Ts}$가 $X_T$를 지키므로 그 궤도는 $\{\tfrac{1}{\sqrt3}v_i\}$이다. $-\tfrac{1}{\sqrt3}v_1$의 궤도는 여기에 $-1$을 곱한 것이고, $-v_1 \notin X_T$이므로 다른 궤도이다. $e_1$, $e_2$, $e_3$과 그 $-1$배는 $\mathrm{Ds}_2$의 원소가 고정하므로 회전극이고 위수는 $2$의 배수, 곧 $2$이다. 위수가 $2$인 회전극은 궤도 하나를 이루고 $12/2 = 6$개이므로 이 여섯이 전부이다.
:::

## 예시와 반례

:::example[호환 하나의 행렬]
$\sigma = (1\ 2)$이면 $v_1 - v_2 = (0, 2, 2)$이므로 $A_\sigma$는 평면 $x_2 + x_3 = 0$에 대한 반사이고 $A_\sigma x = (x_1, -x_3, -x_2)$입니다. $v_1$은 $(1, -1, -1) = v_2$로 가고, $v_3 = (-1, 1, -1)$은 $(-1, 1, -1)$로 그대로입니다. 행렬식은 $-1$입니다.
:::

:::example[위수가 4 인 대칭변환]
$\sigma = (1\ 2\ 3\ 4)$는 홀치환이므로 $A_\sigma$의 행렬식은 $-1$입니다. 계산하면 $A_\sigma x = (x_3, -x_2, -x_1)$입니다. 둘째 축을 90도 돌리면서 $x_2$의 부호를 바꾸는 회전반사입니다. 정사면체를 손으로 돌려서는 이 치환을 만들 수 없습니다.
:::

:::counterexample[−I 는 네 점을 지키지 않는다]
$-I$는 $v_1$을 $(-1, -1, -1)$로 보내고 이 점은 $X_T$에 없습니다. 그래서 $X_T$를 지키는 직교행렬의 군은 $\mathrm{Ts}$에 $-I$를 더해 만든 군이 아닙니다. $24$개 가운데 회전이 아닌 $12$개는 홀치환에서 오는 것들입니다.
:::

## 확인 질문

:::check[$P^{-1}$과 $\operatorname{diag}(1, -1, -1)P$의 위수는 각각 얼마인가?]
둘 다 $3$입니다. (3)에 의해 $\mathrm{Ds}_2$에 들지 않는 원소의 위수는 모두 $3$이고, 두 행렬은 대각행렬이 아닙니다.
:::

:::check[네 점 $v_1, v_2, v_3, v_4$ 가운데 $v_4$를 $2v_4$로 바꾸면 이 네 점을 지키는 회전은 몇 개인가?]
셋입니다. 노름이 다른 $2v_4$는 고정되어야 하므로 회전은 $v_4$ 방향을 축으로 하고, 나머지 세 점을 돌리는 $I$와 120도, 240도 회전만 남습니다.
:::

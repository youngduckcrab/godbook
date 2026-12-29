---
title: 정다면체의 대칭변환군
title_en: Symmetry Groups of the Regular Polyhedra
aliases: [정사면체의 대칭변환군, 정육면체의 대칭변환군, 정이십면체의 대칭변환군, 정다면체의 거울, symmetry groups of the Platonic solids, full icosahedral group]
kind: theorem
field: geometry
msc: ["52B15", "20B25", "51F15"]
level: undergrad
summary: "다섯 정다면체의 회전 대칭군은 A₄, S₄, A₅이고, 거울을 넣은 대칭변환군은 S₄, S₄×ℤ₂, A₅×ℤ₂이다. 정사면체만 중심에 대한 점대칭을 갖지 않으며, 대칭변환 가운데 평면에 대한 반사는 각각 6개, 9개, 15개이다."
requires: [regular-polyhedron, symmetry-group-of-a-figure, finite-rotation-group-examples, faces-of-a-convex-polyhedron, symmetric-group, alternating-group, integers-modulo-n, external-direct-product, group-isomorphism, isometries-as-products-of-reflections, uniqueness-of-regular-polyhedra, five-regular-polyhedra, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-group-is-a5, internal-direct-product, euler-rotation-theorem, center-of-symmetric-group]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Proposition 7.14 와 Theorem 7.15, p.166–167"
    checked: original
    note: "출처는 다섯 정다면체의 대칭군 S₄, S₄×Z₂, A₅×Z₂ 와 회전 대칭군 A₄, S₄, A₅ 를 적고, 대칭군이 −1 을 가지면 회전 부분과 Z₂ 의 직곱이라는 명제를 쓴다. −1 이 정사면체의 대칭이 아니고 나머지 넷에서는 대칭이라는 (2)의 내용도 증명에 있다. S₄ 와 A₄×Z₂ 가 추상군으로 다르다는 것을 중심의 원소로 가리는데, (4)와 같은 발상이다. 여기서는 깃발로 정한 정다면체의 분류와 앞에서 구한 회전군으로 증명한다. 반사의 개수에 관한 진술의 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정다면체와 유형은 [[regular-polyhedron|정다면체]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{Fig}^{+}$는 [[finite-rotation-group-examples|회전 대칭군]], 중심은 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 것이다. $S_n$과 $A_n$은 [[symmetric-group|대칭군]]과 [[alternating-group|교대군]], $\mathbb{Z}_2$는 [[integers-modulo-n|법 2의 정수]]의 덧셈군, $\times$는 [[external-direct-product|직곱]], $\cong$는 [[group-isomorphism|군의 동형]]이다. 점 $o$에 대한 **점대칭**은 $x$를 $2o - x$로 보내는 강체 운동 $(-I, 2o)$이다. $K$는 정다면체이고 $o$는 그 중심이다.

1. (**대칭변환군**) $\operatorname{Fig}^{+}(K)$와 $\operatorname{Fig}(K)$는 다음과 같다.

   | 유형 | $\operatorname{Fig}^{+}(K)$ | $\operatorname{Fig}(K)$ | $\lvert\operatorname{Fig}(K)\rvert$ |
   |---|---|---|---|
   | $\{3, 3\}$ | $\cong A_4$ | $\cong S_4$ | $24$ |
   | $\{3, 4\}$, $\{4, 3\}$ | $\cong S_4$ | $\cong S_4 \times \mathbb{Z}_2$ | $48$ |
   | $\{3, 5\}$, $\{5, 3\}$ | $\cong A_5$ | $\cong A_5 \times \mathbb{Z}_2$ | $120$ |

2. (**점대칭**) 중심 $o$에 대한 점대칭이 $\operatorname{Fig}(K)$에 드는 것은 정확히 $K$의 유형이 $\{3, 3\}$이 아닐 때이다.
3. (**거울**) $\operatorname{Fig}(K)$에 드는 평면에 대한 [[isometries-as-products-of-reflections|반사]]는 $\{3, 3\}$에서 $6$개, $\{3, 4\}$와 $\{4, 3\}$에서 $9$개, $\{3, 5\}$와 $\{5, 3\}$에서 $15$개이다.
4. (**구별**) $A_5 \times \mathbb{Z}_2$와 $S_5$는 원소가 $120$개씩이지만 동형이 아니다.
:::

:::english
Regular polyhedra and types are as in the item on regular polyhedra, $\operatorname{Fig}$ is the symmetry group of a figure, $\operatorname{Fig}^{+}$ the group of rotational symmetries, and the centre is that of the item on vertices, edges and faces of a convex polyhedron. $S_n$ and $A_n$ are the symmetric and alternating groups, $\mathbb{Z}_2$ is the additive group of integers modulo $2$, $\times$ is the direct product and $\cong$ is isomorphism of groups. The **point reflection** in a point $o$ is the rigid motion $(-I, 2o)$ taking $x$ to $2o - x$. $K$ is a regular polyhedron and $o$ is its centre.

1. (**Symmetry groups**) For type $\{3, 3\}$ we have $\operatorname{Fig}^{+}(K) \cong A_4$ and $\operatorname{Fig}(K) \cong S_4$ with $24$ elements. For types $\{3, 4\}$ and $\{4, 3\}$ we have $\operatorname{Fig}^{+}(K) \cong S_4$ and $\operatorname{Fig}(K) \cong S_4 \times \mathbb{Z}_2$ with $48$ elements. For types $\{3, 5\}$ and $\{5, 3\}$ we have $\operatorname{Fig}^{+}(K) \cong A_5$ and $\operatorname{Fig}(K) \cong A_5 \times \mathbb{Z}_2$ with $120$ elements.
2. (**Point reflection**) The point reflection in the centre $o$ belongs to $\operatorname{Fig}(K)$ if and only if the type of $K$ is not $\{3, 3\}$.
3. (**Mirrors**) The number of reflections in planes belonging to $\operatorname{Fig}(K)$ is $6$ for $\{3, 3\}$, $9$ for $\{3, 4\}$ and $\{4, 3\}$, and $15$ for $\{3, 5\}$ and $\{5, 3\}$.
4. (**A distinction**) $A_5 \times \mathbb{Z}_2$ and $S_5$ both have $120$ elements, but they are not isomorphic.
:::

## 직관

회전만 허용할 때와 거울까지 허용할 때, 대칭의 개수는 꼭 두 배입니다. 두 배로 늘어나는 방식이 두 가지입니다. 정육면체는 중심에 대하여 뒤집어도 그대로입니다. 뒤집기는 어떤 회전과도 순서를 바꿀 수 있으므로, 대칭 전체는 회전과 뒤집기 여부를 따로 정한 짝이 되고 군은 직곱입니다. 정사면체는 뒤집으면 다른 정사면체가 됩니다. 그래서 거울이 회전과 떨어지지 않고 섞이며, 네 꼭짓점의 모든 치환 $S_4$가 나옵니다.

정육면체와 정팔면체, 정이십면체와 정십이면체는 각각 같은 군을 가집니다. 이름은 다섯이지만 대칭의 종류는 셋입니다.

거울의 개수는 거꾸로 회전에서 나옵니다. 중심에 대하여 뒤집은 뒤 180도 돌리면 축에 수직인 거울에 비춘 것과 같습니다. 그래서 점대칭이 있는 정다면체에서는 거울이 180도 회전과 하나씩 짝을 이룹니다.

## 증명

:::idea
유형마다 표준형 하나만 보면 된다. 점대칭이 있으면 대칭변환군은 회전 대칭군과 $\{I, -I\}$의 내부 직곱이다.
:::

:::hint[(3)]
단위벡터 $u$에 수직인 평면에 대한 반사의 행렬은 $-\operatorname{Rot}(u, \pi)$이다.
:::

:::proof
[[uniqueness-of-regular-polyhedra|정다면체는 닮음을 빼고 정확히 다섯이다]]의 (3)에 의해 $K = g(rK_0)$이고 $K_0 = \operatorname{conv} X$, $X$는 $X_T$, $X_O$, $X_C$, $X_I$, $X_D$ 가운데 하나이다. $\psi(x) = g(rx)$라 하면 $\operatorname{Fig}(K) = \psi\operatorname{Fig}(K_0)\psi^{-1}$이고(도형의 대칭변환군의 (2), (7)), 이 켤레는 행렬식과 평면에 대한 반사인지를 바꾸지 않으며, $\psi$는 $0$을 $K$의 중심 $o$로 보내고 $0$에 대한 점대칭을 $o$에 대한 점대칭으로 바꾼다. 따라서 $K = K_0$이라 해도 되고, 이때 $o = 0$이다. $\operatorname{Fig}(K_0) = \operatorname{Fig}(X)$이고 원소는 모두 $(A, 0)$ 꼴이다([[five-regular-polyhedra|다섯 정다면체의 존재]]의 (2), (3)). $(A, 0)$을 $A$와 같이 쓴다.

**2의 증명.** 점대칭 $-I$가 $\operatorname{Fig}(X)$에 드는 것은 정확히 $-X = X$일 때이다. $X_O$, $X_C$, $X_I$, $X_D$는 그렇고, $-v_1 \notin X_T$이므로 $X_T$는 아니다.

**1의 증명.** $X = X_T$이면 [[tetrahedral-rotation-group|정사면체 회전군]]의 (2), (3)이다. 다른 네 경우에 회전 대칭군은 $\mathrm{Os}^{\circ}$이거나 $\mathrm{Is}^{\circ}$이고([[octahedral-rotation-group|정팔면체 회전군]]의 (2), 다섯 정다면체의 존재의 (3)), $\mathrm{Os} \cong S_4$, $\mathrm{Is} \cong A_5$이다(정팔면체 회전군의 (4), [[icosahedral-group-is-a5|정이십면체 회전군과 A₅]]의 (3)). $L$을 이 회전군이라 하고 $H = \operatorname{lin}(\operatorname{Fig}(X))$라 하자. (2)에 의해 $-I \in H$이다. $A \in H$의 행렬식이 $-1$이면 $-A$의 행렬식은 $(-1)^3(-1) = 1$이므로 $-A \in L$이다. 따라서 $H = L \cup \{-A : A \in L\} = L\,\{I, -I\}$이다. $L \cap \{I, -I\} = \{I\}$이고 $-I$는 모든 행렬과 교환하므로 $H$는 $L$과 $\{I, -I\}$의 [[internal-direct-product|내부 직곱]]이고 $H \cong L \times \mathbb{Z}_2$이다. 원소의 개수는 $2|L|$이다.

**3의 증명.** $\operatorname{Fig}(X)$의 원소는 $0$을 고정하므로 여기에 드는 반사는 $0$을 지나는 평면에 대한 것이고, 단위벡터 $u$로 $[H_u]$ 꼴이다. $[H_u]$는 $u$를 $-u$로 보내고 $u$와 수직인 벡터를 고정하며, $\operatorname{Rot}(u, \pi)$는 $u$를 고정하고 $u$와 수직인 벡터에 $-1$을 곱하므로 $[H_u] = -\operatorname{Rot}(u, \pi)$이다. 거꾸로 $\operatorname{SO}(3)$에서 위수가 $2$인 원소는 $\operatorname{Rot}(u, \pi)$ 꼴이고([[euler-rotation-theorem|공간의 회전은 한 축의 둘레를 도는 회전이다]]의 (2)) 그 $-1$배는 반사이다. 따라서 $-I \in H$이면 반사의 개수는 $L$의 위수가 $2$인 원소의 개수이다. $\mathrm{Is}$에서는 $15$개이다(정이십면체 회전군과 A₅의 (2)). $\mathrm{Os} \cong S_4$에서는 호환 $6$개와 두 호환의 곱 $3$개로 $9$개이다.

$X = X_T$라 하자. 정사면체 회전군의 (2)에 의해 $\operatorname{Fig}(X_T)$의 원소는 $A_\sigma$, $\sigma \in S_4$이고 $\det A_\sigma = \operatorname{sgn}\sigma$이다. 반사는 행렬식이 $-1$이고 위수가 $2$이므로 $\sigma$는 위수가 $2$인 홀치환, 곧 호환이다. 거꾸로 $\sigma$가 $v_i$와 $v_j$를 맞바꾸는 호환이면 $A_\sigma$는 나머지 두 꼭짓점을 고정하고 $0$도 고정한다. 네 점 가운데 어느 둘도 일차독립이므로 $A_\sigma$는 두 꼭짓점과 $0$을 품는 평면을 고정하고 항등이 아니다. 따라서 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (4)에 의해 반사이다. 호환은 $6$개이다.

**4의 증명.** $A_5 \times \mathbb{Z}_2$에서 항등원이 아닌 원소 $(i, [1])$은 모든 원소와 교환한다. $S_5$의 중심은 항등원 하나뿐이므로([[center-of-symmetric-group|대칭군의 중심]]의 (1)) 두 군은 동형이 아니다.
:::

## 예시와 반례

:::example[정육면체의 아홉 거울]
정육면체 $\{x : -1 \le x_i \le 1\}$의 거울 가운데 셋은 $x_i = 0$이고, 여섯은 $x_i = x_j$와 $x_i = -x_j$ ($i < j$)입니다. 앞의 셋은 좌표축 둘레의 180도 회전과 짝을 이루고, 뒤의 여섯은 마주 보는 두 모서리의 중점을 지나는 축의 180도 회전과 짝을 이룹니다.
:::

:::example[정사면체의 여섯 거울]
정사면체의 거울은 모서리 하나를 품고 맞은편 모서리의 중점을 지납니다. 모서리가 여섯이므로 거울도 여섯입니다. $v_1$과 $v_2$를 맞바꾸는 거울은 $v_3$, $v_4$, $0$을 지나는 평면 $x_2 = -x_3$입니다.
:::

:::counterexample[점대칭이 있는 정사면체]
정사면체 $\operatorname{conv} X_T$에 중심에 대한 점대칭을 하면 자기 자신이 아니라 $\operatorname{conv}(-X_T)$가 됩니다. $v_1$의 반대쪽 $-v_1$ 방향에는 꼭짓점이 없고 면의 중심이 있습니다. 유형이 $\{3, 3\}$이 아닌 정다면체에서는 꼭짓점의 반대쪽에 늘 꼭짓점이 있습니다.
:::

## 확인 질문

:::check[행렬식이 $-1$인 대칭변환은 모두 반사인가?]
아닙니다. 정육면체에서 행렬식이 $-1$인 것은 $24$개이지만 반사는 $9$개입니다. 점대칭 $-I$가 하나이고, 나머지는 회전한 뒤 축에 수직인 거울에 비춘 것입니다.
:::

:::check[$S_4 \times \mathbb{Z}_2$는 정사면체의 군 $S_4$를 부분군으로 갖는다. 도형으로는 어떻게 보이는가?]
정육면체의 꼭짓점 여덟 개 가운데 네 개 $X_T$를 지키는 대칭변환만 모으면 됩니다. 정사면체의 대칭변환은 모두 $X_T$를 지키므로 $-X_T$도 지키고, 따라서 정육면체를 지킵니다.
:::

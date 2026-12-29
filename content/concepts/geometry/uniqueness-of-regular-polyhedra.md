---
title: 정다면체는 닮음을 빼고 정확히 다섯이다
title_en: There Are Exactly Five Regular Polyhedra up to Similarity
aliases: [정다면체의 분류, 정다면체의 유일성, 다섯 정다면체, classification of regular polyhedra, classification of the Platonic solids]
kind: theorem
field: geometry
msc: ["52B15", "51M20"]
level: undergrad
summary: "유형이 같은 두 정다면체는 닮았다는 것을 증명한다. 유형이 다섯 가지뿐이고 유형마다 정다면체가 있으므로, 닮음을 빼면 정다면체는 정사면체, 정팔면체, 정육면체, 정이십면체, 정십이면체의 정확히 다섯이다."
requires: [regular-polyhedron, five-regular-polyhedra, types-of-regular-polyhedra, flags-of-a-regular-polyhedron, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-group-is-a5]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7b. Platonic solids, Theorem 7.10, p.160–161"
    checked: original
    note: "출처의 정리는 정다면체가 다섯 있다는 것이고 그림으로 설명한다. 닮음까지 하나뿐이라는 것을 회전군의 유일성에서 끌어내는 증명은 여기서 적은 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6 Regular polyhedra and tessellations, Theorem 39 와 Corollary 40, p.28"
    checked: original
    note: "출처는 유클리드 공간의 다면체를 닮음까지만 구별하고(p.28), 모든 차원의 정다면체가 콕세터 도형 하나에서 하나로 정해진다는 정리로 목록을 얻는다. 여기의 증명과는 다른 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정다면체, 유형, 닮음은 [[regular-polyhedron|정다면체]]의 것이다. $X_T$, $X_O$, $X_C$, $X_I$, $X_D$는 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 점집합이고, 유형이 $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$이면 차례로 $X_{p,q} = X_T, X_O, X_C, X_I, X_D$로 쓴다.

1. (**표준형**) $K$가 유형이 $\{p, q\}$이고 중심이 $0$인 정다면체이면, 직교행렬 $A \in \operatorname{O}(3)$과 실수 $r > 0$이 있어
   $$
   K = \{rAx : x \in \operatorname{conv} X_{p,q}\}
   $$
   이다. $\{p, q\} \ne \{3, 3\}$이면 $A \in \operatorname{SO}(3)$으로 잡을 수 있다.
2. (**유일성**) 두 정다면체가 닮은 것은 정확히 유형이 같을 때이다.
3. (**분류**) 모든 정다면체는 $\operatorname{conv} X_T$, $\operatorname{conv} X_O$, $\operatorname{conv} X_C$, $\operatorname{conv} X_I$, $\operatorname{conv} X_D$ 가운데 정확히 하나와 닮았다.
:::

:::english
Regular polyhedra, types and similarity are as in the item on regular polyhedra. $X_T$, $X_O$, $X_C$, $X_I$, $X_D$ are the point sets from the item on the existence of the five regular polyhedra, and for the types $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$ we write $X_{p,q} = X_T, X_O, X_C, X_I, X_D$ respectively.

1. (**Standard form**) If $K$ is a regular polyhedron of type $\{p, q\}$ with centre $0$, there are an orthogonal matrix $A \in \operatorname{O}(3)$ and a real number $r > 0$ with $K = \{rAx : x \in \operatorname{conv} X_{p,q}\}$. If $\{p, q\} \ne \{3, 3\}$, one can take $A \in \operatorname{SO}(3)$.
2. (**Uniqueness**) Two regular polyhedra are similar if and only if they have the same type.
3. (**Classification**) Every regular polyhedron is similar to exactly one of $\operatorname{conv} X_T$, $\operatorname{conv} X_O$, $\operatorname{conv} X_C$, $\operatorname{conv} X_I$, $\operatorname{conv} X_D$.
:::

## 직관

정다면체의 꼭짓점은 회전군이 정하는 자리에만 놓일 수 있습니다. 꼭짓점의 방향은 회전극이고, 위수가 $q$인 회전극의 한 궤도 전부입니다. 회전군이 돌려 맞추면 하나뿐이라는 것은 이미 압니다. 그러므로 회전군을 표준 자리로 돌려 놓으면 꼭짓점의 방향도 표준 자리에 놓이고, 남는 자유는 원점에서 얼마나 먼지, 곧 크기뿐입니다.

정사면체에서만 한 번 더 생각할 것이 있습니다. 정사면체의 회전군에는 위수가 $3$인 궤도가 둘 있어서 꼭짓점이 앉을 자리가 두 곳입니다. 정육면체의 여덟 꼭짓점을 하나 건너 하나씩 고르는 두 방법이 그 두 자리입니다. 두 자리는 원점에 대하여 서로 반대쪽이므로 $-1$을 곱하면 포개집니다.

## 증명

:::idea
$K$를 돌려 회전군을 $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ 가운데 하나로 만든다. 꼭짓점의 방향은 위수가 $q$인 회전극의 궤도이고, 궤도의 목록은 이미 알고 있다.
:::

:::hint[(1)]
꼭짓점의 노름은 모두 같다. 꼭짓점의 방향 전체의 집합을 알면 꼭짓점 전체의 집합이 정해지는가?
:::

:::proof
**1의 증명.** [[types-of-regular-polyhedra|정다면체의 유형은 다섯 가지뿐이다]]의 (2)에 의해 $\operatorname{Fig}^{+}(Q(K)) = L^{\circ}$인 $Q \in \operatorname{SO}(3)$이 있고, $L$은 유형으로 정해지는 $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ 가운데 하나이다. $K_1 = Q(K)$도 유형이 $\{p, q\}$이고 중심이 $0$인 정다면체이다. [[flags-of-a-regular-polyhedron|정다면체의 깃발과 회전군]]의 (5)에 의해 $K_1$의 꼭짓점의 노름은 모두 같은 양수 $\rho$이고, $\{\rho^{-1}v : v \in \operatorname{ext} K_1\}$은 $L$의 위수가 $q$인 회전극의 한 궤도이다. $\operatorname{conv} X_{p,q}$도 유형이 $\{p, q\}$이고 중심이 $0$인 정다면체이며 그 회전 대칭군은 같은 $L^{\circ}$이다. 그 꼭짓점의 노름을 $\rho_0$이라 하면 $\{\rho_0^{-1}x : x \in X_{p,q}\}$도 $L$의 위수가 $q$인 회전극의 한 궤도이다. $\operatorname{conv} X_{p,q}$의 회전 대칭군이 $L^{\circ}$라는 것은 [[tetrahedral-rotation-group|정사면체 회전군]]의 (2), [[octahedral-rotation-group|정팔면체 회전군]]의 (2), 다섯 정다면체의 존재의 (3)이다.

$L = \mathrm{Os}$이면 위수가 $3$인 궤도와 위수가 $4$인 궤도가 하나씩이고(정팔면체 회전군의 (5)), $L = \mathrm{Is}$이면 위수가 $3$인 궤도와 위수가 $5$인 궤도가 하나씩이다([[icosahedral-group-is-a5|정이십면체 회전군과 A₅]]의 (1)). 따라서 $\{p, q\} \ne \{3, 3\}$이면 두 궤도는 같고 $\operatorname{ext} K_1 = \tfrac{\rho}{\rho_0}X_{p,q}$이다. $K_1$은 꼭짓점들의 볼록 껍질이므로 $r = \rho/\rho_0$, $A = Q^{-1}$이면 된다.

$\{p, q\} = \{3, 3\}$이면 $L = \mathrm{Ts}$이고 위수가 $3$인 궤도는 $\tfrac{1}{\sqrt3}X_T$와 그 $-1$배 둘이다(정사면체 회전군의 (4)). 앞의 것이면 앞에서와 같다. 뒤의 것이면 $\operatorname{ext} K_1 = -\tfrac{\rho}{\rho_0}X_T$이므로 $A = -Q^{-1} \in \operatorname{O}(3)$이면 된다.

**2의 증명.** 닮은 두 정다면체의 유형이 같다는 것은 정다면체의 (4)이다. 거꾸로 $K$와 $K'$의 유형이 $\{p, q\}$로 같다고 하자. 평행이동으로 중심을 $0$으로 옮긴 것은 (1)에 의해 $\operatorname{conv} X_{p,q}$와 닮았다. 닮음은 동치관계이므로(정다면체의 (3)) $K$와 $K'$은 닮았다.

**3의 증명.** 정다면체의 유형은 다섯 가지뿐이고(정다면체의 유형은 다섯 가지뿐이다의 (1)), 다섯 유형마다 $\operatorname{conv} X_{p,q}$가 그 유형의 정다면체이다(다섯 정다면체의 존재의 (2)). (2)에 의해 정다면체는 자기와 유형이 같은 것과 닮았고 다른 것과는 닮지 않았다.
:::

## 예시와 반례

:::example[같은 정사면체의 두 자리]
$\operatorname{conv} X_T$와 $\operatorname{conv}(-X_T)$는 중심도 크기도 회전군 $\mathrm{Ts}^{\circ}$도 같지만 서로 다른 집합입니다. 둘을 포개는 데는 $-I$를 써도 되고, $e_3$을 축으로 한 90도 회전을 써도 됩니다. 이 회전은 $\mathrm{Os}$의 원소이고 $\mathrm{Ts}$의 원소는 아닙니다.
:::

:::example[크기까지 정하기]
한 모서리의 길이가 $1$인 정이십면체는 합동을 빼고 하나입니다. $\operatorname{conv} X_I$의 모서리의 길이가 $2$이므로 $r = \tfrac12$로 정해지기 때문입니다. 원점에서 꼭짓점까지의 거리는 $\tfrac12\sqrt{\gamma + 2} \approx 0.951$입니다.
:::

:::counterexample[사각기둥]
같은 모양의 면이 같은 수로 모인다는 말을 "면은 모두 사각형이고 꼭짓점마다 셋이 모인다"로만 읽으면 직육면체는 모두 이 조건을 만족하지만 서로 닮지 않은 것이 무수히 많습니다. (2)의 유일성은 깃발의 추이성에서 나옵니다. 면과 꼭짓점의 개수만으로는 나오지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $\{p, q\} = \{3, 3\}$일 때도 $A \in \operatorname{SO}(3)$으로 잡을 수 있는가?]
잡을 수 있습니다. $A = -Q^{-1}$이 필요한 경우에는 $-X_T = gX_T$인 $g \in \mathrm{Os}$가 있으므로 $A = Q^{-1}g$로 바꾸면 됩니다. 정팔면체 회전군에서 $\mathrm{Ts}$에 들지 않는 원소가 그런 $g$입니다.
:::

:::check[정다면체가 "닮음을 빼고 다섯"이라는 말과 "유형이 다섯"이라는 말은 어떻게 다른가?]
유형이 다섯이라는 것은 있을 수 있는 $\{p, q\}$가 다섯이라는 말입니다. 닮음을 빼고 다섯이라는 것은 거기에 유형마다 정다면체가 있고, 그 모양이 하나뿐이라는 두 가지를 더한 말입니다.
:::

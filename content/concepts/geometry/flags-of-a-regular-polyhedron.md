---
title: 정다면체의 깃발과 회전군
title_en: Flags and the Rotation Group of a Regular Polyhedron
aliases: [정다면체의 대칭변환의 개수, 정다면체의 회전극, flags of a regular polyhedron, simply transitive action on flags]
kind: theorem
field: geometry
msc: ["52B15", "51F15"]
level: undergrad
summary: "볼록다면체의 깃발을 고정하는 대칭변환은 항등뿐이다. 그래서 정다면체의 대칭변환은 깃발과 같은 개수만큼 있고, 그 가운데 절반이 회전이다. 꼭짓점, 모서리, 면을 고정하는 회전의 개수를 구하고, 회전군의 회전극이 꼭짓점, 모서리의 중점, 면의 중심의 방향으로 정확히 나온다는 것을 증명한다."
requires: [regular-polyhedron, faces-of-a-convex-polyhedron, euclidean-group, symmetry-group-of-a-figure, finite-rotation-group-examples, poles-of-a-rotation-group, classification-of-finite-rotation-groups, isometries-as-products-of-reflections, cyclic-subgroup, orbit-stabilizer-theorem, finite-isometry-group-fixes-a-point, finite-rotation-groups-of-the-plane, pole-equation]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7b. Platonic solids, Theorem 7.13 의 증명, p.165; 7c. Klein subgroups, Theorem 7.15 의 증명 (5), p.167"
    checked: original
    note: "출처는 정다면체에서 회전 대칭의 개수가 꼭짓점의 수와 꼭짓점마다 모이는 면의 수의 곱이고 모서리의 수의 두 배라고 적고, 까닭을 한두 문장으로 설명한다. Theorem 7.13 의 증명에는 (4)의 두 식이 있다. 깃발로 정한 정다면체에서의 증명과 회전극에 관한 (5)의 증명은 여기서 적은 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6 Regular polyhedra and tessellations, Theorem 39 의 증명, p.28"
    checked: original
    note: "출처는 정다면체가 여차원 2 인 면을 따라가는 반사로 보존되어야 한다고 적고, 무게중심 세분의 단체 하나로 도형을 얻는다. 이웃한 깃발을 옮기는 (2)의 반사와 같은 발상이다."
  - ref: judson-abstract-algebra
    loc: "5 Permutation Groups, 5.2 Dihedral Groups, The Motion Group of a Cube, p.69; 부록 B Hints and Answers, 14.5.11, p.328"
    checked: original
    note: "정육면체의 회전을 마주 보는 면, 모서리, 꼭짓점을 지나는 축의 회전으로 나눈다. 힌트의 개수는 예시 '정육면체의 회전축'의 개수와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
깃발, 정다면체, 유형 $\{p, q\}$는 [[regular-polyhedron|정다면체]]의 것이고, 꼭짓점, 모서리, 면, 바깥 단위법선, 중심 $o$, $c_F$는 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 것이다. $\operatorname{E}^{+}(3)$은 [[euclidean-group|유클리드 군]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{Fig}^{+}(K) = \operatorname{Fig}(K) \cap \operatorname{E}^{+}(3)$은 [[finite-rotation-group-examples|회전 대칭군]]이다. 회전극과 그 위수, 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]], $K^{\circ}$는 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 것이다. 볼록다면체의 꼭짓점, 모서리, 면의 개수를 $n_0$, $n_1$, $n_2$로 쓴다.

1. (**깃발의 고정**) $K$가 볼록다면체이면 $K$의 깃발 하나를 고정하는 $\operatorname{Fig}(K)$의 원소는 항등함수뿐이다. 따라서 $|\operatorname{Fig}(K)| \le 4n_1$이고, $K$가 정다면체인 것은 정확히 $|\operatorname{Fig}(K)| = 4n_1$일 때이다.

아래에서 $K$는 유형이 $\{p, q\}$인 정다면체이다.

2. (**이웃한 깃발을 옮기는 반사**) 두 깃발이 정확히 한 성분에서만 다르면, 하나를 다른 하나로 옮기는 $\operatorname{Fig}(K)$의 원소는 평면에 대한 [[isometries-as-products-of-reflections|반사]]이다. $\operatorname{Fig}^{+}(K)$는 $\operatorname{Fig}(K)$의 지표가 $2$인 부분군이고 $|\operatorname{Fig}^{+}(K)| = 2n_1$이다.
3. (**회전의 안정자**) $\operatorname{Fig}^{+}(K)$는 꼭짓점 전체, 모서리 전체, 면 전체의 집합에 각각 추이적으로 작용한다. 꼭짓점, 모서리, 면의 안정자는 위수가 차례로 $q$, $2$, $p$인 [[cyclic-subgroup|순환군]]이다.
4. (**개수**) $n_0 = 2n_1/q$이고 $n_2 = 2n_1/p$이다.
5. (**회전극**) $K$의 중심이 $0$이면 $\operatorname{Fig}^{+}(K) = G^{\circ}$인 유한한 부분군 $G \subseteq \operatorname{SO}(3)$이 있다. $G$의 회전극의 궤도는 정확히 다음 셋이고 이 셋은 서로 다르다.
   - 위수가 $q$인 $\{\lVert v \rVert^{-1}v : v\text{는 꼭짓점}\}$. $v$에 이 벡터를 대응시키는 함수는 단사이다.
   - 위수가 $2$인 $\{\lVert m \rVert^{-1}m : m\text{은 모서리의 중점}\}$.
   - 위수가 $p$인 $\{\lVert c_F \rVert^{-1}c_F : F\text{는 면}\}$. $\lVert c_F \rVert^{-1}c_F$는 $F$의 바깥 단위법선이다.
   
   꼭짓점의 노름은 모두 같고, $c_F$의 노름도 모두 같다. $G$의 회전극의 형은 $2$, $p$, $q$를 작은 것부터 적은 것이다.
:::

:::english
Flags, regular polyhedra and the type $\{p, q\}$ are as in the item on regular polyhedra, and vertices, edges, faces, outer unit normals, the centre $o$ and the points $c_F$ are as in the item on vertices, edges and faces of a convex polyhedron. $\operatorname{E}^{+}(3)$ comes from the Euclidean group, $\operatorname{Fig}$ is the symmetry group of a figure, and $\operatorname{Fig}^{+}(K) = \operatorname{Fig}(K) \cap \operatorname{E}^{+}(3)$ is the group of rotational symmetries. Poles, their orders and types are those of a finite rotation group, and $K^{\circ}$ comes from the classification of finite rotation groups. The numbers of vertices, edges and faces of a convex polyhedron are written $n_0$, $n_1$, $n_2$.

1. (**Fixing a flag**) If $K$ is a convex polyhedron, the only element of $\operatorname{Fig}(K)$ fixing a flag of $K$ is the identity. Hence $|\operatorname{Fig}(K)| \le 4n_1$, and $K$ is regular if and only if $|\operatorname{Fig}(K)| = 4n_1$.

From now on $K$ is a regular polyhedron of type $\{p, q\}$.

2. (**Reflections between adjacent flags**) If two flags differ in exactly one component, the element of $\operatorname{Fig}(K)$ carrying one to the other is a reflection in a plane. $\operatorname{Fig}^{+}(K)$ is a subgroup of index $2$ in $\operatorname{Fig}(K)$, and $|\operatorname{Fig}^{+}(K)| = 2n_1$.
3. (**Rotational stabilizers**) $\operatorname{Fig}^{+}(K)$ acts transitively on the set of vertices, on the set of edges and on the set of faces. The stabilizers of a vertex, an edge and a face are cyclic groups of orders $q$, $2$ and $p$ respectively.
4. (**Counts**) $n_0 = 2n_1/q$ and $n_2 = 2n_1/p$.
5. (**Poles**) If the centre of $K$ is $0$, there is a finite subgroup $G \subseteq \operatorname{SO}(3)$ with $\operatorname{Fig}^{+}(K) = G^{\circ}$. The orbits of poles of $G$ are exactly the following three, and these three are distinct.
   - $\{\lVert v \rVert^{-1}v : v \text{ a vertex}\}$, of order $q$. The map taking $v$ to this vector is injective.
   - $\{\lVert m \rVert^{-1}m : m \text{ the midpoint of an edge}\}$, of order $2$.
   - $\{\lVert c_F \rVert^{-1}c_F : F \text{ a face}\}$, of order $p$. The vector $\lVert c_F \rVert^{-1}c_F$ is the outer unit normal of $F$.

   All vertices have the same norm, and all $c_F$ have the same norm. The type of the poles of $G$ is the list of $2$, $p$, $q$ in increasing order.
:::

## 직관

정육면체를 탁자에 내려놓는 방법을 세어 봅시다. 바닥에 닿을 면을 고르고(여섯 가지) 앞을 향할 옆면을 고르면(네 가지) 자세가 정해집니다. 모두 $24$가지이고, 이것이 회전의 개수입니다. 거울에 비친 것까지 허용하면 $48$가지이고, 이것은 깃발의 개수와 같습니다. (1)은 이 셈이 아무 볼록다면체에서나 한쪽 부등식으로 성립한다고 말합니다. 깃발 하나의 자리가 정해지면 나머지는 움직일 수 없기 때문입니다.

이웃한 두 깃발은 거울 하나를 사이에 두고 마주 봅니다. 모서리의 두 끝을 바꾸는 것도, 한 꼭짓점에서 이웃한 두 모서리를 바꾸는 것도, 모서리 양쪽의 두 면을 바꾸는 것도 거울입니다.

(5)가 다음 단계로 넘어가는 다리입니다. 정다면체의 회전축은 꼭짓점을 지나는 것, 모서리의 중점을 지나는 것, 면의 중심을 지나는 것뿐입니다. 유한 회전군에서 회전극의 궤도가 많아야 셋이라는 것을 이미 알고 있으므로, 세 종류를 찾은 순간 더 찾을 것이 없습니다.

## 증명

:::idea
$v$, 모서리의 다른 끝 $w$, $c_F$, $o$의 네 점은 한 평면에 들지 않는다. 네 점을 고정하면 항등이고, 셋을 고정하면 항등이거나 반사이다.
:::

:::hint[(2)]
두 깃발 $(v, E, F)$와 $(v', E, F)$를 바꾸는 대칭변환은 $E$의 중점, $c_F$, $o$를 고정한다. 이 세 점은 한 직선에 들 수 있는가?
:::

:::hint[(5)]
$p = q$일 때 꼭짓점의 방향과 면의 중심의 방향이 같은 궤도에 들지 않는다는 것이 필요하다. $c_F = tv$라 하고 $t < 1$과 $t \ge 1$을 모두 얻어 보라.
:::

:::proof
볼록다면체의 꼭짓점, 모서리, 면의 진술을 "면의 ($k$)"로, 정다면체의 진술을 "정의의 ($k$)"로 가리킨다. $V$는 꼭짓점 전체의 집합이다.

깃발 $(v, E, F)$에서 $w$를 $E$의 다른 꼭짓점, $m = \tfrac12(v + w)$라 하고, $F$를 품는 평면을 $H$라 하자. 면의 (9)에 의해 다음이 성립한다.
- (가) $c_F \in H$는 $v$와 $w$를 지나는 직선에 들지 않고, $o \notin H$이다.

$v$, $w$, $c_F$를 품는 평면은 $H$뿐이므로 네 점 $v$, $w$, $c_F$, $o$를 모두 품는 평면은 없다.

**1의 증명.** $f \in \operatorname{Fig}(K)$가 깃발 $(v, E, F)$를 고정하면 $v$를 고정하고 $E$를 지키므로 $w$를 고정하며, $c_F$와 $o$도 고정한다(면의 (9)). 네 점은 평면에 포함되지 않으므로 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (3)에 의해 $f$는 항등함수이다. 따라서 깃발 하나의 안정자는 자명하고, [[orbit-stabilizer-theorem|궤도-안정자 정리]]의 (3)에 의해 그 깃발의 궤도의 원소는 $|\operatorname{Fig}(K)|$개이다. 깃발은 $4n_1$개이므로(정의의 (1)) $|\operatorname{Fig}(K)| \le 4n_1$이고, 등호는 정확히 궤도가 깃발 전체일 때, 곧 작용이 추이적일 때 성립한다.

**2의 증명.** 깃발 $\Phi = (v, E, F)$와 한 성분만 다른 깃발 $\Phi'$에 대하여 $f(\Phi) = \Phi'$이라 하자. $\Phi \ne \Phi'$이므로 $f$는 항등함수가 아니다. $f$가 한 직선에 들지 않는 세 점을 고정함을 보인다.

$\Phi' = (w, E, F)$이면 $f$는 $E$를 지키면서 $v$를 $w$로 보내므로 $w$를 $v$로 보내고 $m$을 고정한다. $c_F$와 $o$도 고정한다. $c_F$와 $m$은 (가)에 의해 서로 다른 $H$의 점이고 $o \notin H$이므로 세 점은 한 직선에 들지 않는다. $\Phi' = (v, E', F)$이면 $f$는 $v$, $c_F$, $o$를 고정하고, $v \ne c_F$이므로 역시 한 직선에 들지 않는다. $\Phi' = (v, E, F')$이면 $f$는 $v$, $w$, $o$를 고정하고, 역시 한 직선에 들지 않는다.

강체 운동은 [[finite-isometry-group-fixes-a-point|계수의 합이 1인 일차결합]]을 보존하므로 $f$는 세 점을 품는 평면의 모든 점을 고정한다. 초평면에 대한 반사와 강체 운동의 (4)에 의해 $f$는 그 평면에 대한 반사이다.

정의의 (2)에 의해 이웃한 깃발이 있고 $K$는 정다면체이므로 $\operatorname{Fig}(K)$에는 행렬식이 $-1$인 원소가 있다. $\det \circ \operatorname{lin}$은 $\operatorname{Fig}(K)$에서 $\{1, -1\}$ 위로의 준동형이고 그 핵이 $\operatorname{Fig}^{+}(K)$이므로 지표는 $2$이고, (1)에 의해 $|\operatorname{Fig}^{+}(K)| = 2n_1$이다.

**3의 증명.** 꼭짓점 $v$와 $v_1$에 대하여 $f(v) = v_1$인 $f \in \operatorname{Fig}(K)$가 있다. $f$의 행렬식이 $-1$이면, $v$가 든 깃발을 하나 잡고 $v$를 그대로 두고 모서리만 바꾸는 (2)의 반사 $s$를 잡아 $f$를 $fs$로 바꾼다. $s(v) = v$이므로 $fs(v) = v_1$이고 $fs \in \operatorname{Fig}^{+}(K)$이다. 모서리에는 꼭짓점만 바꾸는 반사를, 면에도 꼭짓점만 바꾸는 반사를 쓰면 된다. 따라서 세 작용은 모두 추이적이다.

궤도-안정자 정리의 (3)에 의해 안정자의 위수는 차례로 $2n_1/n_0$, $2n_1/n_1 = 2$, $2n_1/n_2$이다. 꼭짓점과 모서리의 짝 $v \in E$를 세면 $qn_0 = 2n_1$이고, 모서리와 면의 짝 $E \subseteq F$를 세면 $pn_2 = 2n_1$이다. 면의 (3), (5), (7)을 썼다. 따라서 안정자의 위수는 $q$, $2$, $p$이고 (4)도 증명되었다.

안정자가 순환군임을 보인다. 평행이동으로 옮겨 $o = 0$이라 해도 된다(도형의 대칭변환군의 (2)). 그러면 $\operatorname{Fig}^{+}(K)$의 원소는 $(A, 0)$ 꼴이다. 꼭짓점 $v$, 모서리 $E$, 면 $F$의 안정자는 각각 $v$, $m$, $c_F$를 고정한다. 이 세 점은 어떤 노출면에 들고 $o = 0$은 어떤 노출면에도 들지 않으므로(면의 (9)) $0$이 아니다. 단위벡터 하나를 고정하는 $\operatorname{SO}(3)$의 유한한 부분군은 순환군이다([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (5)).

**5의 증명.** $o = 0$이므로 $\operatorname{Fig}(K)$의 원소는 $(A, 0)$ 꼴이고, $G = \operatorname{lin}(\operatorname{Fig}^{+}(K))$로 두면 $\operatorname{Fig}^{+}(K) = G^{\circ}$이다. $0$이 아닌 $x$에 대하여 $\hat{x} = \lVert x \rVert^{-1}x$로 쓴다. $A \in G$에 대하여 $A\hat{x} = \hat{x}$인 것은 정확히 $Ax = x$일 때이다.

*안정자.* $Av = v$인 $A \in G$는 꼭짓점 $v$의 안정자이므로 $\hat{v}$의 안정자의 위수는 $q$이다. $A \in G$가 $E$의 중점 $m$을 고정한다고 하자. $m \in E \cap A(E)$이다. $A(E) \ne E$이면 면의 (4)에 의해 $E \cap A(E)$는 한 꼭짓점이고 그것이 $m$이 되는데, $m = \tfrac12(v + w)$이고 $v \ne w$이므로 $m$은 $K$의 극점이 아니다. 모순이므로 $A(E) = E$이다. $A$가 $c_F$를 고정한다고 하자. $c_F \in F \cap A(F)$이다. $A(F) \ne F$이면 $F \cap A(F)$는 $F$에 포함되는 꼭짓점이나 모서리이다. $F$의 꼭짓점은 $F$에 포함되는 어떤 모서리에 들므로(면의 (6)) $c_F$가 $F$의 어떤 모서리에 들게 되어 (가)에 어긋난다. 따라서 $A(F) = F$이다. 그러므로 $\hat{m}$의 안정자의 위수는 $2$, $\hat{c}_F$의 안정자의 위수는 $p$이고, 셋은 모두 회전극이다.

*궤도.* $G$의 원소는 $v$를 꼭짓점으로, $m$을 모서리의 중점으로, $c_F$를 $c_{A(F)}$로 보내고 (3)에 의해 추이적이므로, 진술의 세 집합은 각각 한 궤도이고 같은 종류의 점의 노름은 모두 같다. 꼭짓점의 노름이 모두 같으므로 $v$에 $\hat{v}$를 대응시키는 함수는 단사이다. $p, q \ge 3$이므로 가운데 궤도는 다른 둘과 다르다. 첫째와 셋째가 같다고 하자. 그러면 어떤 꼭짓점 $v$와 면 $F$에서 $c_F = tv$, $t > 0$이다. $\{v\} = \operatorname{Fc}_K(a)$인 $a$를 잡으면 $\langle a, v \rangle > \langle a, 0 \rangle = 0$이고(면의 (9)), $c_F$는 꼭짓점 셋 이상의 평균이므로 $v$가 아니어서 $t\langle a, v \rangle = \langle a, c_F \rangle < \langle a, v \rangle$, 곧 $t < 1$이다. 한편 $n$을 $F$의 바깥 단위법선이라 하면 $0 < \langle n, c_F \rangle$이고 $\langle n, v \rangle \le \langle n, c_F \rangle = t\langle n, v \rangle$이다. $t > 0$이므로 $\langle n, v \rangle > 0$이고 $t \ge 1$이다. 모순이다.

*더 없다.* [[pole-equation|회전극의 등식의 풀이]]에 의해 회전극의 궤도는 많아야 셋이다. 서로 다른 셋을 찾았으므로 이것이 전부이고, 회전극의 형은 $2$, $p$, $q$를 작은 것부터 적은 것이다.

*바깥 단위법선.* $F$를 지키는 $G$의 원소는 $F$의 바깥 단위법선 $n$을 고정한다. 면의 (8)과 (4)에 의해 $An$이 $A(F) = F$의 바깥 단위법선이기 때문이다. $p \ge 3$이므로 이 가운데 $I$가 아닌 것이 있고, 그것이 고정하는 단위벡터는 $\hat{c}_F$와 $-\hat{c}_F$뿐이다(유한 회전군의 회전극의 (4)). $\langle n, c_F \rangle > 0$이므로 $n = \hat{c}_F$이다.
:::

## 예시와 반례

:::example[정육면체의 회전축]
$K = \{x : -1 \le x_i \le 1\}$에서 $v = (1, 1, 1)$, $m = (1, 1, 0)$, $c_F = (0, 0, 1)$입니다. $v$ 방향의 축으로는 120도, $m$ 방향의 축으로는 180도, $c_F$ 방향의 축으로는 90도 회전이 있습니다. 축은 차례로 $4$개, $6$개, $3$개이고, 항등이 아닌 회전은 $4 \cdot 2 + 6 \cdot 1 + 3 \cdot 3 = 23$개입니다. 항등을 더하면 $24 = 2 \cdot 12$입니다.
:::

:::example[세 변이 다른 직육면체]
변의 길이가 서로 다른 직육면체의 대칭변환은 세 성분의 부호를 바꾸는 $8$개이고 모서리는 $12$개입니다. $8 < 48$이므로 (1)에 의해 정다면체가 아닙니다. (1)의 부등식은 정다면체가 아니어도 성립합니다.
:::

:::counterexample[정다면체가 아닌 도형의 회전축]
(5)의 "회전극은 모두 꼭짓점, 모서리의 중점, 면의 중심의 방향이다"는 말의 거꾸로, 곧 이런 방향이 언제나 회전극이라는 것은 정다면체가 아니면 거짓일 수 있습니다. 옆 모서리가 긴 정사각뿔에서 회전축은 꼭대기를 지나는 것 하나뿐이고, 밑면의 꼭짓점의 방향으로는 회전 대칭이 없습니다.
:::

## 확인 질문

:::check[정다면체에서 꼭짓점을 고정하는 대칭변환은 모두 몇 개인가?]
$2q$개입니다. 꼭짓점 $v$가 든 깃발은 $v$를 품는 모서리 $q$개마다 면이 둘씩이므로 $2q$개이고, (1)에 의해 그 깃발들을 서로 옮기는 대칭변환이 하나씩 있습니다. 그 가운데 $q$개가 회전이고 $q$개가 반사입니다.
:::

:::check[깃발 $(v, E, F)$에서 면만 바꾸어 $(v, E, F')$으로 가고, 거기서 모서리만 바꾸어 $(v, E', F')$으로 가면, 처음 깃발을 마지막 깃발로 옮기는 원소는 어떤 것인가?]
(2)에 의해 한 번 바꿀 때마다 반사이므로 반사 둘의 곱이고, 행렬식이 $1$인 회전입니다. $v$를 고정하므로 꼭짓점 $v$의 안정자에 듭니다. 두 깃발이 두 성분에서 다르다는 것만으로는 회전인지 정해지지 않습니다. 정사각형 면에서 마주 보는 두 꼭짓점을 맞바꾸는 반사는 꼭짓점과 모서리를 모두 바꿉니다.
:::

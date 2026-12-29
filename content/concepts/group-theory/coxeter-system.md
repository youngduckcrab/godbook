---
title: 콕세터 계
title_en: Coxeter Systems
aliases: [콕세터 계, 표준 계, 콕세터 생성열, 콕세터 표시, Coxeter system, Coxeter generators, Coxeter presentation]
kind: definition
field: group-theory
msc: ["20F55", "20F05"]
level: undergrad
summary: "군과 그 원소의 열이 어떤 콕세터 행렬의 관계만으로 정해질 때 이 묶음을 콕세터 계라 한다. 보편 성질로 고쳐 쓴 판정, 부호 준동형, 동형사상으로 옮기는 법을 정리하고, 이면체군과 삼차 대칭군의 콕세터 계와 콕세터 계가 아닌 생성열을 본다."
requires: [set, function, injective-surjective-bijective, group, order-of-an-element, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, finite-product-in-a-group, external-direct-product, number-groups, symmetric-group, cycle-permutation, dihedral-group, group-presentation, presentations-of-dihedral-and-quaternion-groups, coxeter-matrix-and-coxeter-group]
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.2 Definition of finite Coxeter groups and their properties, Definition 1.11, Example 1.12, Example 1.13, p.4; 1.4절, 첫 문단 p.6"
    checked: original
    note: "출처는 군 W 와 부분집합 S 의 쌍이 같은 꼴의 표시를 가질 때 그 쌍을 콕세터 계, W 를 콕세터 군이라 부른다. 이 항목은 부분집합이 아니라 번호를 붙인 열을 쓰고, 행렬 M 을 밝혀 'M 의 콕세터 계'라 한다. 예시 '이면체군과 삼차 대칭군'은 Example 1.12 와 1.13 에, 예시 '두 생성원이 교환하는 경우'는 1.4절의 첫 문단에 있는 경우이다."
  - ref: mathlib4-coxeter-groups
    loc: "CoxeterSystem, Mathlib/GroupTheory/Coxeter/Basic.lean:155; CoxeterSystem.reindex, Mathlib/GroupTheory/Coxeter/Basic.lean:178; CoxeterSystem.map, Mathlib/GroupTheory/Coxeter/Basic.lean:183; CoxeterSystem.IsLiftable, Mathlib/GroupTheory/Coxeter/Basic.lean:302; CoxeterSystem.lift, Mathlib/GroupTheory/Coxeter/Basic.lean:325"
    checked: original
    note: "출처는 콕세터 계를 군과 표시로 정한 군 사이의 동형사상으로 정한다. (1)의 (나)와 같은 내용이다. IsLiftable 과 lift 는 (2)의 조건과 준동형에 해당한다. map 은 동형사상으로 옮긴 열이, reindex 는 번호를 바꾼 열이 다시 콕세터 계라는 것이다."
  - ref: geck-malle-reflection-groups
    loc: "2.1, p.10"
    checked: original
    note: "군이 S 를 부분집합으로 포함하고 S 위의 콕세터 행렬로 정한 표시를 가질 때의 쌍을 콕세터 계라 한다. 이 항목도 행렬을 함께 밝힌다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬 $M$과 그 성분 $m(i, j)$, 콕세터 군 $W(M)$과 표준 생성원, 부호 준동형은 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 것이다. "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]], "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다. $n$은 $0$ 이상인 정수이고 $M$은 크기가 $n$인 콕세터 행렬이며, 군의 항등원은 $1$로 쓴다.

**콕세터 계.** $W$가 군이고 $s_1, \dots, s_n$이 $W$의 원소의 열이라 하자. 묶음 $(W; s_1, \dots, s_n)$이 **$M$의 콕세터 계**(Coxeter system)인 것은 정확히, $a_i$에서의 값이 $s_i$인 함수로 $W$가 $W(M)$을 정하는 표시를 가질 때이다. 어떤 콕세터 행렬의 콕세터 계인 묶음을 그냥 **콕세터 계**라 한다. $W(M)$과 그 표준 생성원의 열은 $M$의 콕세터 계이고, 이것을 $M$의 **표준 계**라 한다.

군 $G$의 원소의 열 $g_1, \dots, g_n$이 **$M$의 관계를 지킨다**는 것은 정확히, 모든 $i$에서 $g_i^2 = 1$이고 $i < j$이며 $m(i, j)$가 유한한 모든 $i$, $j$에서 $(g_i g_j)^{m(i,j)} = 1$일 때이다.

다음이 성립한다. (2)–(5)에서 $(W; s_1, \dots, s_n)$은 $M$의 콕세터 계이다.

1. (판정) $W$가 군이고 $s_1, \dots, s_n \in W$이면 다음 세 조건은 서로 동치이다.
   - (가) $(W; s_1, \dots, s_n)$은 $M$의 콕세터 계이다.
   - (나) $W(M)$의 $i$번째 표준 생성원을 $s_i$로 보내는($1 \le i \le n$) 동형사상 $W(M) \to W$가 있다.
   - (다) $s_1, \dots, s_n$은 $M$의 관계를 지키고 $\{s_1, \dots, s_n\}$은 $W$를 생성하며, 군 $G$의 원소의 열 $g_1, \dots, g_n$이 $M$의 관계를 지킬 때마다 모든 $i$에서 $f(s_i) = g_i$인 준동형 $f : W \to G$가 있다.
2. (보편 성질) $G$가 군이고 $g_1, \dots, g_n \in G$이면, 모든 $i$에서 $f(s_i) = g_i$인 준동형 $f : W \to G$가 있는 것은 정확히 $g_1, \dots, g_n$이 $M$의 관계를 지킬 때이고, 그때 이런 $f$는 하나뿐이다.
3. (부호) 모든 $i$에서 $\varepsilon(s_i) = -1$인 준동형 $\varepsilon : W \to \{1, -1\}$이 정확히 하나 있다. 이것을 콕세터 계의 **부호 준동형**이라 한다. $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$이고, 모든 $i$에서 $s_i \ne 1$, $\operatorname{ord}(s_i) = 2$이다. $W$의 모든 원소는 $0$ 이상인 정수 $k$와 $1$ 이상 $n$ 이하인 정수의 열 $i_1, \dots, i_k$에 대한 곱 $s_{i_1} \cdots s_{i_k}$이다.
4. (옮기기) $\varphi : W \to W'$이 군의 동형사상이면 $(W'; \varphi(s_1), \dots, \varphi(s_n))$도 $M$의 콕세터 계이다. $(W'; s'_1, \dots, s'_n)$이 $M$의 콕세터 계이면 모든 $i$에서 $s_i$를 $s'_i$로 보내는 동형사상 $W \to W'$이 정확히 하나 있다.
5. (번호 바꾸기) $\rho$가 $\{1, \dots, n\}$의 치환이면 $(W; s_{\rho(1)}, \dots, s_{\rho(n)})$은 $(i, j)$에서의 값이 $m(\rho(i), \rho(j))$인 콕세터 행렬의 콕세터 계이다.
:::

:::english
The Coxeter matrix $M$ with entries $m(i, j)$, the Coxeter group $W(M)$, its standard generators and its sign homomorphism are as in the entry on Coxeter matrices and Coxeter groups; "has a presentation via $\varphi$" and "generates" are as in their entries. $n$ is an integer with $n \ge 0$, $M$ is a Coxeter matrix of size $n$, and the identity of a group is written $1$.

**Coxeter systems.** Let $W$ be a group and $s_1, \dots, s_n$ a sequence of elements of $W$. The datum $(W; s_1, \dots, s_n)$ is a **Coxeter system of $M$** if and only if $W$ has the presentation defining $W(M)$ via the function with value $s_i$ at $a_i$. It is called a **Coxeter system** if it is a Coxeter system of some Coxeter matrix. $W(M)$ with the sequence of its standard generators is a Coxeter system of $M$, called the **standard system** of $M$.

A sequence $g_1, \dots, g_n$ of elements of a group $G$ **respects the relations of $M$** if and only if $g_i^2 = 1$ for all $i$ and $(g_i g_j)^{m(i,j)} = 1$ for all $i < j$ with $m(i, j)$ finite.

The following hold. In (2)–(5), $(W; s_1, \dots, s_n)$ is a Coxeter system of $M$.

(1) (Criteria) Let $W$ be a group and $s_1, \dots, s_n \in W$. The following three conditions are equivalent. (a) $(W; s_1, \dots, s_n)$ is a Coxeter system of $M$. (b) There is an isomorphism $W(M) \to W$ sending the $i$th standard generator to $s_i$ for $1 \le i \le n$. (c) $s_1, \dots, s_n$ respects the relations of $M$, $\{s_1, \dots, s_n\}$ generates $W$, and whenever a sequence $g_1, \dots, g_n$ in a group $G$ respects the relations of $M$ there is a homomorphism $f : W \to G$ with $f(s_i) = g_i$ for all $i$.

(2) (Universal property) If $G$ is a group and $g_1, \dots, g_n \in G$, there is a homomorphism $f : W \to G$ with $f(s_i) = g_i$ for all $i$ if and only if $g_1, \dots, g_n$ respects the relations of $M$, and then there is only one such $f$.

(3) (Sign) There is exactly one homomorphism $\varepsilon : W \to \{1, -1\}$ with $\varepsilon(s_i) = -1$ for all $i$, called the **sign homomorphism** of the Coxeter system. We have $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$, and $s_i \ne 1$, $\operatorname{ord}(s_i) = 2$ for all $i$. Every element of $W$ is a product $s_{i_1} \cdots s_{i_k}$ with an integer $k \ge 0$ and a sequence $i_1, \dots, i_k$ of integers from $1$ to $n$.

(4) (Transport) If $\varphi : W \to W'$ is an isomorphism of groups, then $(W'; \varphi(s_1), \dots, \varphi(s_n))$ is also a Coxeter system of $M$. If $(W'; s'_1, \dots, s'_n)$ is a Coxeter system of $M$, there is exactly one isomorphism $W \to W'$ sending $s_i$ to $s'_i$ for all $i$.

(5) (Renumbering) If $\rho$ is a permutation of $\{1, \dots, n\}$, then $(W; s_{\rho(1)}, \dots, s_{\rho(n)})$ is a Coxeter system of the Coxeter matrix with value $m(\rho(i), \rho(j))$ at $(i, j)$.
:::

## 직관

콕세터 군은 글자와 관계로 만든 군입니다. 그런데 실제로 만나는 군은 대개 다른 모습으로 나타납니다. 정다각형의 대칭이거나, 물건을 늘어놓는 순서를 바꾸는 치환이거나, 평면에 세운 거울들이 만드는 움직임입니다. 콕세터 계라는 말은 이런 군에서 원소 몇 개를 골랐을 때, 그 원소들이 지키는 등식이 콕세터 행렬에 적힌 관계와 거기서 따라 나오는 것뿐이라는 뜻입니다.

지도에 빗대면, $W(M)$은 관계만 보고 그린 지도이고 $W$는 실제 땅입니다. 관계가 성립하면 지도에서 땅으로 가는 준동형이 생깁니다. 고른 원소가 $W$를 생성하면 땅의 모든 곳이 지도에 나타납니다. 지도의 두 점이 같은 땅을 가리키는 일까지 없을 때 콕세터 계입니다. 마지막 조건이 가장 확인하기 어렵고, 원소의 개수를 세거나 거꾸로 가는 준동형을 만들어 확인합니다.

콕세터 계는 군만의 성질이 아니라 군과 고른 원소의 열이 함께 갖는 성질입니다. 같은 군에서도 원소를 달리 고르면 콕세터 계가 아닐 수 있습니다.

## 성질의 증명

:::proof
"앞 항목의 ($k$)"는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 번호이다. $W(M)$의 표준 생성원을 여기서는 $t_1, \dots, t_n$으로 쓴다.

**(1)** 표시를 갖는다는 것의 정의([[group-presentation|생성원과 관계로 정한 군]]의 (6)의 (i))는, $a_i$에서의 값이 $s_i$인 함수가 관계를 지키고 그것이 정하는 준동형 $W(M) \to W$가 동형사상이라는 것이다. 그 준동형은 $t_i$를 $s_i$로 보내므로 (가)이면 (나)이다. 거꾸로 (나)의 동형사상이 있으면 앞 항목의 (2)에 의해 그 함수는 관계를 지키고, 유일성에 의해 이 동형사상이 그것이 정하는 준동형이므로 (가)이다.

(나)이면 (다)이다. $h : W(M) \to W$를 (나)의 동형사상이라 하자. $s_1, \dots, s_n$이 관계를 지키는 것은 앞 항목의 (2)이고, $\{t_1, \dots, t_n\}$이 $W(M)$을 생성하므로 그 상은 $W$를 생성한다. $g_1, \dots, g_n$이 관계를 지키면 앞 항목의 (2)에 의해 $f_0(t_i) = g_i$인 준동형 $f_0 : W(M) \to G$가 있고, $f = f_0 \circ h^{-1}$로 두면 된다.

(다)이면 (나)이다. $s_1, \dots, s_n$이 관계를 지키므로 앞 항목의 (2)에 의해 $h(t_i) = s_i$인 준동형 $h : W(M) \to W$가 있다. $\{s_1, \dots, s_n\}$이 $W$를 생성하므로 $h$는 전사이다. $t_1, \dots, t_n$은 $W(M)$에서 관계를 지키므로 (다)에 의해 $f(s_i) = t_i$인 준동형 $f : W \to W(M)$이 있다. $f \circ h$는 모든 $t_i$를 고정하므로 앞 항목의 (2)의 유일성에 의해 항등함수이다. 따라서 $h$는 단사이고 동형사상이다.

**(2)** (1)의 (나)의 동형사상 $h$로 옮긴다. $f$가 진술의 준동형이면 $f \circ h$는 $t_i$를 $g_i$로 보내는 준동형이고, $f_0$이 그런 준동형이면 $f_0 \circ h^{-1}$은 $s_i$를 $g_i$로 보낸다. 두 대응은 서로 역이므로 앞 항목의 (2)에서 따른다.

**(3)** $g_i = -1$로 두면 관계를 지키므로 (2)에 의해 $\varepsilon$이 정확히 하나 있다. $\varepsilon$은 준동형이므로 $\varepsilon(s_{i_1} \cdots s_{i_k}) = (-1)^k$이다. $\varepsilon(s_i) \ne 1$이므로 $s_i \ne 1$이고 $s_i^2 = 1$이므로 $\operatorname{ord}(s_i) = 2$이다. 마지막 문장은 앞 항목의 (1)을 $h$로 옮긴 것이다.

**(4)** (1)의 (나)의 동형사상 $h$에 $\varphi$를 합성하면 $t_i$를 $\varphi(s_i)$로 보내는 동형사상이므로 (1)에 의해 첫 문장이 성립한다. $h' : W(M) \to W'$을 둘째 계에 대한 (나)의 동형사상이라 하면 $h' \circ h^{-1}$은 $s_i$를 $s'_i$로 보내는 동형사상이고, 유일성은 (2)이다.

**(5)** 그 행렬을 $M'$이라 하자. 앞 항목의 (6)의 동형사상 $W(M') \to W(M)$에 $h$를 합성하면 $W(M')$의 $i$번째 표준 생성원을 $s_{\rho(i)}$로 보내는 동형사상이므로 (1)에서 따른다.
:::

## 예시와 반례

:::example[이면체군과 삼차 대칭군]
$m \ge 3$이라 합시다. [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (5)에 의해 $(D_m; rs, s)$는 크기가 $2$이고 $m(1, 2) = m$인 콕세터 행렬의 콕세터 계입니다. $rs$와 $s$는 모두 정$m$각형의 반사이고 그 곱 $rs \cdot s = r$은 위수가 $m$인 회전입니다. 같은 항목에 의해 $(S_3; (1\ 3), (1\ 2))$는 $m(1, 2) = 3$인 콕세터 계입니다. $\varepsilon$은 앞의 것에서는 반사를 $-1$로, 회전을 $1$로 보내고, 뒤의 것에서는 치환의 부호와 같습니다.
:::

:::example[두 생성원이 교환하는 경우]
덧셈군 $\mathbb{Z}_2 \times \mathbb{Z}_2$에서 $s_1 = ([1], [0])$, $s_2 = ([0], [1])$로 둡시다. $m(1, 2) = 2$인 행렬의 관계를 지키고 군을 생성합니다. 그래서 $W(M)$에서 이 군으로 가는 전사 준동형이 있고, 두 군의 원소가 모두 $4$개이므로(앞 항목의 (5)의 (iii)) 이 준동형은 동형사상입니다. 따라서 콕세터 계입니다. $s_2$ 대신 $([1], [1])$을 골라도 같은 까닭으로 콕세터 계입니다.
:::

:::counterexample[관계를 지키고 생성하지만 콕세터 계가 아닌 열]
$\mathbb{Z}_2 \times \mathbb{Z}_2$에서 $s_1 = ([1], [0])$, $s_2 = ([0], [1])$, $s_3 = ([1], [1])$로 둡시다. 이 열은 $i \ne j$인 모든 성분이 $2$인 크기 $3$의 행렬의 관계를 지키고 군을 생성합니다. 그러나 어떤 콕세터 행렬의 콕세터 계도 아닙니다. $s_1 s_2 = s_3$인데, 콕세터 계라면 (3)의 $\varepsilon$이 왼쪽을 $1$로, 오른쪽을 $-1$로 보내야 하기 때문입니다.
:::

:::counterexample[위수가 이인 원소로 생성되지 않는 군]
$\mathbb{Z}_3$에는 위수가 $2$인 원소가 없습니다. (3)에 의해 $n \ge 1$인 콕세터 계의 군에는 위수가 $2$인 원소가 있고, $n = 0$이면 원소가 하나뿐입니다. 그래서 $\mathbb{Z}_3$은 어떤 열을 골라도 콕세터 계가 되지 않습니다.
:::

## 확인 질문

:::check[$(S_3; (1\ 2), (2\ 3), (1\ 3))$은 콕세터 계인가?]
아닙니다. $(1\ 2)(2\ 3)(1\ 2) = (1\ 3)$이므로 $s_1 s_2 s_1 = s_3$입니다. $\varepsilon$은 양쪽을 모두 $-1$로 보내므로 부호만으로는 모순이 나오지 않습니다. 그 대신 준동형의 개수를 셉니다. 콕세터 계라면 행렬의 유한한 성분은 모두 $3$의 배수여야 합니다. 서로 다른 두 호환의 곱의 위수가 $3$이고 관계를 지켜야 하기 때문입니다. 이제 $S_3$에서 $g_1 = g_2 = (1\ 2)$, $g_3 = (1\ 3)$으로 두면 이 열도 $M$의 관계를 지킵니다. 그러면 (2)에 의해 $f(s_i) = g_i$인 준동형이 있어야 하는데, $s_3 = s_1 s_2 s_1$에서 $f(s_3) = (1\ 2)$가 되어 $g_3 = (1\ 3)$과 어긋납니다.
:::

:::check[$(D_4; s, r^2 s)$는 콕세터 계인가?]
아닙니다. 두 반사의 곱 $s \cdot r^2 s = r^{-2} = r^2$은 위수가 $2$이므로, 두 원소가 생성하는 부분군은 $\{e, s, r^2 s, r^2\}$이고 원소가 $4$개입니다. $D_4$의 원소는 $8$개이므로 $D_4$를 생성하지 못합니다. 이 부분군에서 보면 $m(1, 2) = 2$인 콕세터 계입니다.
:::

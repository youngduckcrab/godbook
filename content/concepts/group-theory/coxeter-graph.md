---
title: 콕세터 그래프
title_en: Coxeter Graph
aliases: [콕세터 도형, 콕세터 다이어그램, 표가 붙은 그래프, 기약 콕세터 행렬, 기약 콕세터 계, Coxeter diagram, Coxeter graph, irreducible Coxeter system]
kind: definition
field: group-theory
msc: ["20F55", "05C25"]
level: undergrad
summary: "콕세터 행렬의 번호를 꼭짓점으로 하고, 곱의 위수가 3 이상인 두 번호를 변으로 이어 그 위수를 표로 붙인 그래프가 콕세터 그래프이다. 그래프와 행렬은 서로를 정하고, 변이 없는 두 생성원은 교환하며, 그래프가 연결되어 있을 때 콕세터 행렬이 기약이라 한다."
requires: [coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, order-of-an-element, graph, graph-isomorphism, components-of-a-graph, simple-system-of-a-reflection-root-system, reflection-root-system, angles-between-simple-roots, cartan-matrix-of-a-root-system, root-system, inverse-cosine, injective-surjective-bijective, finite-set]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1.1절 p.10, 1.11절 첫 문단 p.15"
    checked: original
    note: "생성원을 꼭짓점으로 하고 위수가 2보다 큰 둘을 변으로 잇는다. 이 그래프가 연결되어 있을 때 콕세터 군이 irreducible 이라 한다. 출처는 1.1 에서 위수가 2, 3, 4, 6, ∞ 뿐인 경우의 그래프를 표 대신 겹친 변으로 그린다."
  - ref: singla-finite-coxeter-groups
    loc: "1.2절, Definition 1.15 p.4, Definition 1.16 과 Example 1.17, Example 1.18 p.5; 1.4절 p.6"
    checked: original
    note: "변의 표는 위수가 4 이상일 때만 적는다. 이 항목은 3도 표로 세되 그림에는 적지 않는다. 그래프가 연결되어 있을 때 irreducible 이라 한다는 것은 1.4절에 있다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절, 콕세터 도형의 문단과 그 앞뒤 p.13–14; 2.2.1절 p.19"
    checked: original
    note: "두 생성원이 교환하는 것은 정확히 변이 없을 때라고 적는다. 반례 '군만 보고는 기약을 알 수 없다'의 군은 p.14 의 예와 같다. 예시 '화살표를 버리면 같아지는 두 도형'처럼 B_n 과 C_n 의 두 근계가 같은 콕세터 군을 준다는 것은 p.19 에 있다."
  - ref: geck-malle-reflection-groups
    loc: "2.1 p.10, 2.5절 p.12, 2.10 p.14–15"
    checked: original
    note: "콕세터 행렬이 decomposable 이라는 것을 (3)의 (ii)의 부정으로 정의한다. 2.10 은 딘킨 도형을 콕세터 그래프에 화살표를 더한 것으로 설명하고, (4)는 거꾸로 딘킨 도형에서 화살표를 버린다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬 $M$과 성분 $m(i, j)$, 기호 $\infty$, 콕세터 군 $W(M)$과 표준 생성원은 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 계는 [[coxeter-system|콕세터 계]]의 것이다. 그래프와 변은 [[graph|그래프]], 그래프의 동형사상은 [[graph-isomorphism|그래프의 동형]], 연결 그래프는 [[components-of-a-graph|그래프의 연결 성분]]의 것이다. 이 항목에서 $n$은 $1$ 이상인 정수이다. 정수와 $\infty$의 크기를 견줄 때 $\infty$는 모든 정수보다 크다고 본다.

**표가 붙은 그래프.** 그래프 $(V, D)$와, 변마다 $3$ 이상인 정수이거나 $\infty$인 값을 하나씩 정한 함수를 묶어 **표가 붙은 그래프**라 하고, 그 값을 변의 **표**(label)라 한다. 표가 붙은 두 그래프가 **동형**인 것은 정확히 [[graph-isomorphism|그래프의 동형사상]] $f$로서 모든 변 $e$에서 $f(e)$의 표가 $e$의 표와 같은 것이 있을 때이다. $S$가 $V$의 공집합이 아닌 부분집합이면, 두 끝이 모두 $S$에 있는 변만 원래의 표와 함께 남긴 것을 $S$ 위의 **부분**이라 한다. 그래프 $(V, D)$가 연결 그래프이면 표가 붙은 그래프가 **연결**되어 있다고 한다. 그림에서는 표 $3$을 적지 않는다.

**콕세터 그래프.** $M$이 크기가 $n$인 콕세터 행렬일 때, 꼭짓점 집합이 $\{1, \dots, n\}$이고, $i \ne j$일 때 $\{i, j\}$가 변인 것은 정확히 $m(i, j) \ge 3$일 때이며, 그때 표가 $m(i, j)$인 표가 붙은 그래프를 $M$의 **콕세터 그래프**(Coxeter graph)라 하고 $\Gamma_M$으로 쓴다. $m(i, j) = m(j, i)$이므로 표는 변마다 하나로 정해진다. 크기가 $0$인 콕세터 행렬의 콕세터 그래프는 정하지 않는다.

**기약.** $\Gamma_M$이 연결되어 있으면 $M$과 $M$의 콕세터 계가 **기약**(irreducible)이라 한다. 크기가 $0$인 콕세터 행렬은 기약이라 하지 않는다.

다음이 성립한다. $M$은 크기가 $n$인 콕세터 행렬이다.

1. (그래프와 행렬) 꼭짓점 집합이 $\{1, \dots, n\}$인 표가 붙은 그래프는 모두 크기가 $n$인 콕세터 행렬 꼭 하나의 콕세터 그래프이다.
2. (번호 바꾸기) $M'$이 크기가 $n'$인 콕세터 행렬이라 하자. $\Gamma_{M'}$과 $\Gamma_M$이 동형인 것은 정확히 $n' = n$이고, 모든 $i$, $j$에서 $m'(i, j) = m(\rho(i), \rho(j))$인 $\{1, \dots, n\}$의 치환 $\rho$가 있을 때이다. 그러면 $W(M') \cong W(M)$이다. 또 꼭짓점이 $n$개인 표가 붙은 그래프는 모두 크기가 $n$인 어떤 콕세터 행렬의 콕세터 그래프와 동형이다.
3. (변과 기약의 뜻)
   - (i) $(W; s_1, \dots, s_n)$이 $M$의 콕세터 계이고 $i \ne j$이면, $\{i, j\}$가 $\Gamma_M$의 변이 아닌 것은 정확히 $s_i s_j = s_j s_i$일 때이다.
   - (ii) $M$이 기약인 것은 정확히, $\{1, \dots, n\}$을 공집합이 아니고 서로소인 두 집합 $I$, $J$로 나누어 모든 $i \in I$, $j \in J$에서 $m(i, j) = 2$가 되게 할 수 없을 때이다.
4. (딘킨 도형에서) $\alpha_1, \dots, \alpha_n$이 [[root-system|근계]] $\Phi \ne \emptyset$의 번호 붙인 밑이고 $s_i = s_{\alpha_i}$라 하자. $m(i, i) = 1$, $m(i, j) = \operatorname{ord}(s_i s_j)$($i \ne j$)는 콕세터 행렬을 정한다. 그 콕세터 그래프는 이 밑의 [[cartan-matrix-of-a-root-system|딘킨 도형]]에서 화살표를 버리고 겹수 $1$, $2$, $3$을 차례로 표 $3$, $4$, $6$으로 바꾼 것이다.
:::

:::english
Let $n\ge1$. A **labelled graph** is a graph with a value in $\{3,4,5,\dots\}\cup\{\infty\}$ (its **label**) attached to each edge; isomorphisms must preserve labels. For a Coxeter matrix $M$ of size $n$, its **Coxeter graph** $\Gamma_M$ has vertex set $\{1,\dots,n\}$, an edge $\{i,j\}$ iff $m(i,j)\ge3$ (including $\infty$), and label $m(i,j)$ on that edge; labels $3$ are omitted in pictures. $M$ and its Coxeter systems are **irreducible** if $\Gamma_M$ is connected. No Coxeter graph is attached to the matrix of size $0$, and it is not called irreducible.

1. Every labelled graph on $\{1,\dots,n\}$ is $\Gamma_M$ for exactly one Coxeter matrix $M$ of size $n$.
2. $\Gamma_{M'}\cong\Gamma_M$ iff the sizes agree and $m'(i,j)=m(\rho(i),\rho(j))$ for some permutation $\rho$; then $W(M')\cong W(M)$. Every labelled graph with $n$ vertices is isomorphic to some $\Gamma_M$.
3. (i) In a Coxeter system of $M$, for $i\neq j$, $\{i,j\}$ is not an edge iff $s_is_j=s_js_i$. (ii) $M$ is irreducible iff $\{1,\dots,n\}$ is not a disjoint union of nonempty sets $I,J$ with $m(i,j)=2$ for all $i\in I$, $j\in J$.
4. For a numbered base of a root system $\Phi\neq\emptyset$, the orders $m(i,j)$ of $s_is_j$ form a Coxeter matrix whose Coxeter graph is the Dynkin diagram with arrows dropped and multiplicities $1,2,3$ replaced by labels $3,4,6$.
:::

## 직관

콕세터 행렬은 대부분 $2$로 채워져 있습니다. $m(i, j) = 2$는 두 생성원이 교환한다는 뜻이라 별 이야깃거리가 없습니다. 그래서 $2$인 곳은 비워 두고, 교환하지 않는 두 생성원만 선으로 잇습니다. 그다음으로 흔한 $3$은 선만 긋고 숫자를 적지 않습니다. 남은 숫자만 선 위에 적으면 행렬 전체가 작은 그림 하나에 들어갑니다.

그림은 번호를 잊게 해 줍니다. 생성원을 어떤 순서로 늘어놓았는지는 군에 아무 영향이 없는데, 행렬은 순서를 바꾸면 달라 보입니다. 그래프의 동형은 정확히 번호를 바꾼 차이만 눈감아 줍니다.

그림이 두 조각으로 떨어져 있으면 한쪽 조각의 생성원은 다른 쪽 조각의 생성원과 모두 교환합니다. 이럴 때는 두 조각을 따로 연구하면 됩니다. 기약이라는 말은 더 떼어 낼 조각이 없다는 뜻입니다.

딘킨 도형도 비슷한 그림입니다. 딘킨 도형은 근의 길이까지 기억하고, 콕세터 그래프는 거울 사이의 각만 기억합니다. 그래서 화살표가 사라지고, 겹수는 각을 정하는 위수로 바뀝니다.

## 증명

:::idea
(1)과 (2)는 정의를 풀어 쓴 것입니다. (3)의 (i)은 두 생성원의 곱의 위수가 정확히 $m(i, j)$라는 사실에서 나옵니다. (4)에서는 두 단순근의 각을 위수로도 쓰고 겹수로도 써서 견줍니다.
:::

:::hint
(3)의 (ii)에서 그래프가 연결 그래프가 아니면 연결 성분 하나를 $I$로 잡아 보세요. 거꾸로 $I$와 $J$ 사이에 변이 없으면, $I$에서 출발한 걸음은 $I$를 벗어날 수 있을까요?
:::

:::proof
**(1)** 표가 붙은 그래프가 주어졌다고 하자. $m(i, i) = 1$로, $\{i, j\}$가 변이면 $m(i, j)$를 그 표로, $i \ne j$이고 변이 아니면 $m(i, j) = 2$로 둔다. 이것은 콕세터 행렬이고 그 콕세터 그래프는 주어진 그래프이다. 거꾸로 $\Gamma_M$이 주어진 그래프이면 $i \ne j$일 때 $m(i, j)$는 변이 있으면 표이고, 변이 없으면 $3$ 이상이 아니므로 $2$이다. 따라서 $M$은 하나뿐이다.

**(2)** $\rho$가 $\Gamma_{M'}$에서 $\Gamma_M$으로의 동형사상이면 전단사이므로 $n' = n$이고 $\rho$는 치환이다. $i \ne j$일 때 $\{i, j\}$가 $\Gamma_{M'}$의 변인 것은 정확히 $\{\rho(i), \rho(j)\}$가 $\Gamma_M$의 변일 때이고 그때 표가 같다. 변이 아니면 두 성분은 모두 $2$이고, $i = j$이면 모두 $1$이다. 따라서 모든 $i$, $j$에서 $m'(i, j) = m(\rho(i), \rho(j))$이다. 거꾸로 이런 치환 $\rho$는 정의에 의해 동형사상이다. 이때 $W(M') \cong W(M)$이라는 것은 콕세터 행렬과 콕세터 군의 (6)이다. 꼭짓점이 $n$개인 표가 붙은 그래프는, 꼭짓점 집합에서 $\{1, \dots, n\}$으로 가는 [[injective-surjective-bijective|전단사]]로 변과 표를 옮기면 꼭짓점 집합이 $\{1, \dots, n\}$인 것과 동형이고([[graph-isomorphism|그래프의 동형]]의 (5)), 이것은 (1)에 의해 어떤 $\Gamma_M$이다.

**(3)** (i) $\{i, j\}$가 변이 아니면 $m(i, j) = 2$이므로 $(s_i s_j)^2 = 1$이고, $s_i$와 $s_j$의 제곱이 $1$이므로 $s_i s_j = (s_i s_j)^{-1} = s_j s_i$이다. 거꾸로 $s_i s_j = s_j s_i$이면 $(s_i s_j)^2 = s_i^2 s_j^2 = 1$이므로 $s_i s_j$의 위수는 $2$ 이하이다. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식]]의 (5)에 의해 이 위수는 $m(i, j)$이고, $i \ne j$이므로 $m(i, j) = 2$이다.

(ii) $M$이 기약이 아니라 하자. $1$을 포함하는 $\Gamma_M$의 연결 성분을 $I$라 하고 $J = \{1, \dots, n\} - I$로 두면, $\Gamma_M$이 연결 그래프가 아니므로 $J \ne \emptyset$이다([[components-of-a-graph|그래프의 연결 성분]]의 (5)). $I$의 꼭짓점의 이웃은 모두 $I$에 있으므로(같은 항목의 (4)의 (ii)) $I$와 $J$ 사이에는 변이 없고, $i \in I$, $j \in J$이면 $m(i, j) = 2$이다. 거꾸로 진술과 같이 나눌 수 있다고 하자. $I$의 꼭짓점의 이웃은 모두 $I$에 있으므로, 같은 항목의 (4)의 (i)에 의해 $i \in I$의 연결 성분은 $I$에 포함되고 $\{1, \dots, n\}$이 아니다. 따라서 $\Gamma_M$은 연결 그래프가 아니다.

**(4)** $\Phi$는 [[reflection-root-system|반사 근계]]이고(그 항목의 (2)), 밑 $\{\alpha_1, \dots, \alpha_n\}$은 그 [[simple-system-of-a-reflection-root-system|단순계]]이다(단순계와 양근의 (4)). $i \ne j$라 하자. [[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)에 의해 $m(i, j) = \operatorname{ord}(s_i s_j)$는 $2$ 이상인 정수이고 $\langle \hat{\alpha}_i, \hat{\alpha}_j \rangle = -\cos(\pi / m(i, j))$이다. $s_j s_i = (s_i s_j)^{-1}$이므로 $m(j, i) = m(i, j)$이다([[order-of-an-element|원소의 위수]]의 (5)). 곧 $m$은 콕세터 행렬을 정한다. 카르탕 행렬의 성분으로 셈하면
$$
\begin{aligned}
c_{ij}c_{ji} &= \frac{4\langle \alpha_i, \alpha_j \rangle^2}{\langle \alpha_i, \alpha_i \rangle \langle \alpha_j, \alpha_j \rangle} \\
&= 4\bigl(\cos(\pi / m(i, j))\bigr)^2
\end{aligned}
$$
이고, 이 수는 $0$, $1$, $2$, $3$ 가운데 하나이다([[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (1)). $m \ge 2$일 때 $0 < \pi/m \le \pi/2$이고 $\cos$는 $[0, \pi]$에서 순감소이므로([[inverse-cosine|아크코사인]]의 (1)의 (i)), $\cos(\pi/m)$은 $0$ 이상이고 $m$이 커지면 커진다. 따라서 $4(\cos(\pi/m))^2$의 값은 $m$을 정한다. 두 단순근 사이의 각의 (3)에 의해 $m = 2, 3, 4, 6$에서 이 값은 차례로 $0$, $1$, $2$, $3$이다. 그러므로 $c_{ij}c_{ji} = 0$인 것, 곧 딘킨 도형에 변이 없는 것은 정확히 $m(i, j) = 2$일 때이고, 겹수가 $1$, $2$, $3$인 것은 각각 정확히 $m(i, j)$가 $3$, $4$, $6$일 때이다.
:::

## 예시와 반례

:::example[행렬에서 그래프로]
크기가 $4$이고
$$
\begin{gathered}
m(1, 2) = 3, \quad m(2, 3) = 5, \\
m(3, 4) = \infty
\end{gathered}
$$
이며 나머지 서로 다른 두 번호에서는 $2$인 콕세터 행렬을 봅시다. 콕세터 그래프는
$$
\underset{1}{\bullet} - \underset{2}{\bullet} \overset{5}{-\!\!\!-} \underset{3}{\bullet} \overset{\infty}{-\!\!\!-} \underset{4}{\bullet}
$$
입니다. 점 아래의 숫자가 번호, 선 위의 숫자가 표입니다. $1$과 $2$를 잇는 변의 표는 $3$이므로 적지 않았습니다. 한 줄로 이어져 있으므로 기약입니다. $s_1$과 $s_3$, $s_1$과 $s_4$, $s_2$와 $s_4$는 교환합니다.
:::

:::example[화살표를 버리면 같아지는 두 도형]
근계의 $\mathrm{B}_3$형 딘킨 도형과 $\mathrm{C}_3$형 딘킨 도형은 화살표의 방향만 다릅니다. (4)에 따라 바꾸면 둘 다
$$
\underset{1}{\bullet} - \underset{2}{\bullet} \overset{4}{-\!\!\!-} \underset{3}{\bullet}
$$
이 됩니다. 두 근계의 바일 군은 같은 콕세터 행렬을 갖습니다.
:::

:::counterexample[군만 보고는 기약을 알 수 없다]
기약은 군이 아니라 콕세터 계의 성질입니다. 표가 $6$인 변 하나로 된 그래프는 연결되어 있고 그 군은 $D_6$입니다. 한편 표가 $3$인 변 $\{1, 2\}$와 외딴 점 $3$으로 된 그래프는 연결되어 있지 않습니다. 뒤의 군에서 $s_3$은 $s_1$, $s_2$와 교환하므로 원소는 많아야 $6 \cdot 2 = 12$개입니다. 그런데 $D_6$의 $r^2s$, $s$, $r^3$은 뒤의 그래프의 관계를 지키며 $D_6$을 생성합니다. 그래서 뒤의 군에서 $D_6$으로 가는 전사 준동형이 있고, $D_6$의 원소가 $12$개이므로 이것은 동형사상입니다. 같은 군이 생성원을 어떻게 고르느냐에 따라 기약이기도 하고 아니기도 합니다.
:::

## 확인 질문

:::check[꼭짓점이 하나뿐인 콕세터 그래프는 기약일까요?]
그렇습니다. 꼭짓점이 하나인 그래프는 연결 그래프입니다. 이 콕세터 행렬은 크기가 $1$이고 군은 원소가 두 개인 군입니다. (3)의 (ii)로 보아도, 원소가 하나인 집합은 공집합이 아닌 두 집합으로 나눌 수 없습니다.
:::

:::check[근계의 딘킨 도형에서 얻은 콕세터 그래프에 표 5 가 나올 수 있을까요?]
없습니다. (4)에 의해 표는 $3$, $4$, $6$뿐입니다. 표가 $5$이면 $4(\cos(\pi/5))^2$이 $2$와 $3$ 사이의 수여서 겹수가 될 수 없습니다. 근의 길이를 바꾸어도 이 수는 그대로입니다.
:::

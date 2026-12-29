---
title: 허용된 단위벡터의 열
title_en: Admissible Systems of Unit Vectors
aliases: [허용열, 허용된 단위벡터, 허용열의 그래프, 둔각인 단위벡터와 도형, 사슬 줄이기, admissible set of unit vectors, admissible configuration, admissible diagram]
kind: lemma
field: lie-groups
msc: ["17B22", "51F15"]
level: undergrad
summary: "일차독립인 단위벡터들이 서로 둔각이나 직각을 이루고, 두 벡터의 내적의 제곱의 네 배가 언제나 0, 1, 2, 3 가운데 하나라 하자. 수직이 아닌 두 벡터를 변으로 이은 그래프에는 사이클이 없고, 겹친 변과 갈림점은 합해서 많아야 하나이며, 그 양쪽이나 가지의 길이도 부등식 하나로 묶인다. 딘킨 도형의 분류는 여기서 나온다."
requires: [cartan-matrix-of-a-root-system, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, orthonormal-list, cauchy-schwarz-inequality, linear-independence, graph, subgraph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.3절 The root system F₄, Exercise 23.10, p.116; 23.8절 Proof of Theorem 23.7, p.119–121"
    checked: original
    note: "출처는 다른 길로 간다. 카르탕 행렬의 조건을 어기는 도형의 목록을 먼저 만들고, 그런 도형이 부분도형으로 들어 있을 수 없다는 것으로 모양을 좁힌다. 이 항목은 단위벡터의 일차결합의 길이를 직접 셈하며, 증명은 출처를 옮긴 것이 아니다. (2)의 숲, (3), (4), (6), (7), (8)의 결론은 출처에서 차례로 도형에 고리가 없다는 것, 홑변이 넷 붙은 점이 없다는 것, 세 겹 변이 있으면 G₂ 라는 것, 갈림점과 겹변이 많아야 하나라는 것, 겹변이 가운데 있으면 F₄ 라는 것, 갈림점이 있는 도형의 목록에 해당한다. 반례 '일차독립을 빼면' 과 '가지 넷인 별 모양' 의 도형은 출처가 금지하는 아핀 도형 가운데 점이 셋인 고리와 아핀 D₄ 이고, 확인 질문 '(8)에서 p = q = r = 3 이면 증명의 어디가 무너질까요?' 의 도형은 아핀 E₆ 이다. 예 '변의 겹수가 2 인 가장 긴 가운데' 의 네 벡터는 Exercise 23.10 의 F₄ 의 단순근을 거꾸로 늘어놓고 길이를 1 로 맞춘 것이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.3절 The Weyl group, Proposition 2.3.14 와 증명 p.71; 3.1절 Table 5 p.121, Lemma 3.1.11 p.123, Theorem 3.1.12 와 증명 p.123–124"
    checked: original
    note: "Proposition 2.3.14 는 (2)의 숲에 해당한다. 고리의 점에 1 을 놓은 벡터에서 양의 정부호인 형식의 값이 0 이하가 된다는 증명은 벡터를 모두 더하는 (2)의 증명과 같은 발상이다. Theorem 3.1.12 의 증명도 금지된 도형의 목록과 비교한다. (4)에 해당하는, 겹수가 3 인 변이 있는 경우를 자세히 적고 나머지는 비슷하다고 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
내적공간, 노름과 단위벡터, 직교 $\perp$는 [[inner-product-space|내적과 내적공간]], [[norm-in-inner-product-space|내적공간의 노름]], [[orthogonal-vectors|직교하는 벡터]]의 것이고, 그래프의 변, 인접, 이웃은 [[graph|그래프]], 연결 그래프는 [[components-of-a-graph|그래프의 연결 성분]], 숲은 [[tree|나무와 숲]], 차수 $\deg_G$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다.

$E$가 실내적공간이고 $n \ge 1$이 정수라 하자. $E$의 벡터의 열 $\varepsilon_1, \dots, \varepsilon_n$이 **허용열**(admissible sequence)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $\varepsilon_1, \dots, \varepsilon_n$은 [[linear-independence|일차독립]]이고 모두 단위벡터이다.
- (ii) $i \ne j$이면 $\langle \varepsilon_i, \varepsilon_j \rangle \le 0$이다.
- (iii) $i \ne j$이면 $m_{ij} = 4\langle \varepsilon_i, \varepsilon_j \rangle^2$은 $0$, $1$, $2$, $3$ 가운데 하나이다.

$m_{ij} = m_{ji}$이다. 꼭짓점 집합이 $\{1, \dots, n\}$이고, $m_{ij} \ge 1$인 서로 다른 $i$, $j$를 모두 변으로 이은 그래프를 $G$로 쓰고 이 허용열의 그래프라 한다. $m_{ij}$를 변 $\{i, j\}$의 **겹수**라 한다. 다음이 성립한다. 아래에서 $\varepsilon_1, \dots, \varepsilon_n$은 허용열이다.

1. (일부) 서로 다른 번호 $i_1, \dots, i_r$($r \ge 1$)에 대하여 $\varepsilon_{i_1}, \dots, \varepsilon_{i_r}$도 허용열이고, 겹수는 원래의 것과 같다.
2. (변의 개수) $G$의 변은 $n - 1$개 이하이고, $G$는 숲이다.
3. (한 꼭짓점의 겹수) 모든 $i$에서, $i$가 아닌 모든 $j$에 대한 $m_{ij}$의 합은 $3$ 이하이다. 특히 $\deg_G(i) \le 3$이다.
4. (겹수 $3$) $G$가 연결 그래프이고 겹수가 $3$인 변이 있으면 $n = 2$이다.
5. (사슬 줄이기) $i_1, \dots, i_k$($k \ge 1$)가 $G$의 경로의 꼭짓점을 차례로 늘어놓은 것이고, 이 경로가 지나는 변의 겹수가 모두 $1$이라 하자. $\varepsilon = \varepsilon_{i_1} + \cdots + \varepsilon_{i_k}$로 두고 $J$를 나머지 번호 전체의 집합이라 하자. $\varepsilon$ 뒤에 $\varepsilon_j$($j \in J$)를 늘어놓은 열도 허용열이다. 이 열에서 $\varepsilon$과 $\varepsilon_j$ 사이의 겹수는 $m_{i_1 j} + \cdots + m_{i_k j}$이다.
6. (특징은 많아야 하나) $G$가 연결 그래프이면, 겹수가 $2$ 이상인 변의 개수와 차수가 $3$인 꼭짓점의 개수의 합은 $1$ 이하이다.
7. (겹수 $2$의 양쪽) $p, q \ge 1$이 정수이고 $n = p + q$이며, $n - 1$개의 변 $\{1, 2\}, \{2, 3\}, \dots, \{n - 1, n\}$이 $G$의 변 전부이고, $\{p, p + 1\}$의 겹수는 $2$, 나머지 변의 겹수는 $1$이라 하자. 그러면 $(p - 1)(q - 1) < 2$이다. 곧 $p = 1$이거나 $q = 1$이거나 $p = q = 2$이다.
8. (갈림점의 세 가지) $p \ge q \ge r \ge 2$가 정수이고, $G$의 겹수는 모두 $1$이며, $G$가 다음 모양이라 하자. 꼭짓점 $z$가 있고, 나머지 꼭짓점은 서로 다른
   $$
   \begin{gathered}
   a_1, \dots, a_{p-1}, \quad b_1, \dots, b_{q-1}, \\
   c_1, \dots, c_{r-1}
   \end{gathered}
   $$
   이며, 변은 세 열에서 잇따른 두 항을 잇는 것과 $\{a_{p-1}, z\}$, $\{b_{q-1}, z\}$, $\{c_{r-1}, z\}$뿐이다. 그러면
   $$
   \frac{1}{p} + \frac{1}{q} + \frac{1}{r} > 1
   $$
   이다. 이것을 만족하는 $(p, q, r)$는 $p \ge 2$인 $(p, 2, 2)$와 $(3, 3, 2)$, $(4, 3, 2)$, $(5, 3, 2)$뿐이다.
9. (단순근) $\alpha_1, \dots, \alpha_\ell$이 근계 $\Phi \ne \emptyset$의 [[cartan-matrix-of-a-root-system|번호 붙인 밑]]이면 $\lVert \alpha_1 \rVert^{-1}\alpha_1, \dots, \lVert \alpha_\ell \rVert^{-1}\alpha_\ell$은 허용열이다. 그 그래프와 겹수는 $\alpha_1, \dots, \alpha_\ell$의 딘킨 도형의 그래프와 겹수와 같다.
:::

:::english
Let $E$ be a real inner product space and $n\ge1$. A sequence $\varepsilon_1,\dots,\varepsilon_n$ in $E$ is **admissible** if (i) it is linearly independent and consists of unit vectors, (ii) $\langle\varepsilon_i,\varepsilon_j\rangle\le0$ for $i\neq j$, (iii) $m_{ij}=4\langle\varepsilon_i,\varepsilon_j\rangle^2\in\{0,1,2,3\}$ for $i\neq j$. Its graph $G$ has vertices $1,\dots,n$ and an edge $\{i,j\}$ of **multiplicity** $m_{ij}$ whenever $m_{ij}\ge1$. Let $\varepsilon_1,\dots,\varepsilon_n$ be admissible.

1. Any nonempty selection of distinct terms is admissible, with the same multiplicities.
2. $G$ has at most $n-1$ edges and is a forest.
3. For each $i$, $\sum_{j\neq i}m_{ij}\le3$. In particular $\deg_G(i)\le3$.
4. If $G$ is connected and has an edge of multiplicity $3$, then $n=2$.
5. Let $i_1,\dots,i_k$ ($k\ge1$) be the successive vertices of a path in $G$ all of whose edges have multiplicity $1$, let $\varepsilon=\varepsilon_{i_1}+\dots+\varepsilon_{i_k}$ and let $J$ be the set of remaining indices. Then $\varepsilon$ together with the $\varepsilon_j$ ($j\in J$) is admissible, and the multiplicity between $\varepsilon$ and $\varepsilon_j$ is $\sum_tm_{i_tj}$.
6. If $G$ is connected, the number of edges of multiplicity at least $2$ plus the number of vertices of degree $3$ is at most $1$.
7. Let $p,q\ge1$, $n=p+q$, and suppose the edges of $G$ are exactly $\{1,2\},\dots,\{n-1,n\}$, with $\{p,p+1\}$ of multiplicity $2$ and all others of multiplicity $1$. Then $(p-1)(q-1)<2$, that is, $p=1$ or $q=1$ or $p=q=2$.
8. Let $p\ge q\ge r\ge2$, let all multiplicities be $1$, and suppose $G$ consists of a vertex $z$ and three chains $a_1,\dots,a_{p-1}$; $b_1,\dots,b_{q-1}$; $c_1,\dots,c_{r-1}$ of distinct vertices, whose only edges join consecutive terms of a chain or are $\{a_{p-1},z\}$, $\{b_{q-1},z\}$, $\{c_{r-1},z\}$. Then $\frac1p+\frac1q+\frac1r>1$. The solutions are $(p,2,2)$ with $p\ge2$, $(3,3,2)$, $(4,3,2)$ and $(5,3,2)$.
9. If $\alpha_1,\dots,\alpha_\ell$ is a numbered base of a root system $\Phi\neq\emptyset$, the vectors $\lVert\alpha_i\rVert^{-1}\alpha_i$ form an admissible sequence whose graph and multiplicities are those of the Dynkin diagram.
:::

## 직관

길이를 잊고 각만 보면 문제가 단순해집니다. 단위벡터 두 개가 이루는 각은 $90°$, $120°$, $135°$, $150°$뿐이고, 겹수 $0$, $1$, $2$, $3$이 차례로 여기에 맞습니다. 이런 벡터를 공간에 일차독립이 되도록 몇 개나, 어떤 모양으로 놓을 수 있을까요?

둔각은 자리를 많이 차지합니다. 한 벡터 주위에 둔각인 벡터를 여럿 놓으면 금방 자리가 없어집니다. 셈으로는 이렇게 나타납니다. 서로 수직인 이웃들로 $\varepsilon_i$를 정사영하면 그 길이는 $1$보다 짧아야 하고, 이웃마다 겹수의 $\tfrac{1}{4}$씩을 씁니다. 그래서 겹수의 합은 $4$에 이를 수 없습니다. 예산이 $3$인 셈입니다.

사슬 줄이기는 이 예산을 멀리까지 퍼뜨립니다. 겹수가 $1$인 변으로 이어진 벡터들은 모두 더해도 다시 단위벡터입니다. 변마다 $-1$이 생겨서 벡터의 개수에서 변의 개수를 뺀 $1$이 남기 때문입니다. 그래서 긴 사슬을 점 하나로 줄여도 규칙이 깨지지 않습니다. 멀리 떨어진 두 갈림점도 줄이고 나면 한 점에 모이고, 그 점은 예산을 넘깁니다.

마지막 두 부등식은 사슬 하나를 벡터 하나로 대표시켜 얻습니다. 사슬의 바깥 끝에서부터 $1$, $2$, $3$, …을 곱해 더하면, 가운데 벡터들과는 수직이고 안쪽 끝의 이웃만 바라보는 벡터가 됩니다.

## 증명

:::idea
모든 부분이 같은 생각에서 나옵니다. 일차독립인 벡터로 만든 일차결합은 영벡터가 아니므로 길이의 제곱이 양수입니다. 알맞은 일차결합을 골라 길이의 제곱을 셈하면 겹수에 대한 부등식이 나옵니다.
:::

:::hint
(2)에서는 $\varepsilon_1 + \cdots + \varepsilon_n$의 길이의 제곱을 셈하세요. 변마다 $2\langle \varepsilon_i, \varepsilon_j \rangle \le -1$입니다. (3)에서는 $\varepsilon_i$에서 이웃 방향의 성분을 모두 빼 보세요. 이웃끼리는 왜 수직일까요?
:::

:::hint
(6)에서 특징이 둘이면, 두 특징을 잇는 가장 짧은 경로를 잡아 (5)로 한 점으로 줄이세요. 그 점의 겹수의 합이 얼마 이상인지 세어 (3)과 비교합니다.
:::

:::hint
(7)에서 $\varepsilon = \varepsilon_1 + 2\varepsilon_2 + \cdots + p\varepsilon_p$로 두고, 반대쪽도 바깥 끝에서부터 $1, 2, \dots, q$를 곱해 더하세요. 두 벡터에 코시–슈바르츠 부등식을 씁니다. (8)에서는 이런 벡터가 셋이고 서로 수직입니다.
:::

:::proof
(ii)와 (iii)에 의해 변 $\{i, j\}$에서 $\langle \varepsilon_i, \varepsilon_j \rangle = -\tfrac{1}{2}\sqrt{m_{ij}} \le -\tfrac{1}{2}$이고, 겹수가 $1$이면 정확히 $-\tfrac{1}{2}$이다. $\varepsilon_i$는 일차독립이므로 모두 $0$은 아닌 계수로 만든 일차결합은 영벡터가 아니다.

**(1)** 일차독립인 열의 서로 다른 항을 늘어놓은 열은 일차독립이고, 나머지 조건은 두 항의 내적에 관한 것이다.

**(2)** $x = \varepsilon_1 + \cdots + \varepsilon_n$이라 하고 $G$의 변의 개수를 $d$라 하자. $\langle x, x \rangle$는 $n$에 $i < j$인 모든 쌍에 대한 $2\langle \varepsilon_i, \varepsilon_j \rangle$를 더한 것이다. 변이 아닌 쌍의 항은 $0$이고 변의 항은 $-1$ 이하이므로 $0 < \langle x, x \rangle \le n - d$이다. 따라서 $d \le n - 1$이다.

$G$에 길이 $k$인 사이클이 있으면, [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 사이클은 꼭짓점을 $k$개, 변을 $k$개 지난다. 그 꼭짓점의 벡터만 늘어놓은 열은 (1)에 의해 허용열이고 변이 $k$개 이상이다. 이것은 방금 보인 것에 어긋난다. 따라서 $G$는 숲이다.

**(3)** $N$을 $i$의 이웃 전체의 집합이라 하자. $j, h \in N$이 서로 다르고 인접하면 $i$, $j$, $h$를 도는 길이 $3$인 사이클이 있어 (2)에 어긋난다. 따라서 $\varepsilon_j$($j \in N$)를 늘어놓은 열은 정규직교 열이다. $t_j = \langle \varepsilon_i, \varepsilon_j \rangle$로 두고, $\varepsilon_i$에서 모든 $j \in N$에 대한 $t_j\varepsilon_j$를 뺀 벡터를 $y$라 하자. $\varepsilon_i$의 계수가 $1$이므로 $y \ne 0_E$이고, $\langle \varepsilon_i, \varepsilon_j \rangle = t_j$와 [[orthonormal-list|정규직교 열]]의 (3)에 의해 $\langle y, y \rangle$는 $1$에서 모든 $j \in N$에 대한 $t_j^2 = \tfrac{1}{4}m_{ij}$를 뺀 값이다. 이 값이 양수이므로 $m_{ij}$의 합은 $4$보다 작고, 정수이므로 $3$ 이하이다. $N = \emptyset$이면 합은 $0$이다. 이웃마다 $m_{ij} \ge 1$이고 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(i) = |N|$이므로 $\deg_G(i) \le 3$이다.

**(4)** $m_{ij} = 3$이면 (3)에 의해 $i$의 이웃은 $j$뿐이고 $j$의 이웃은 $i$뿐이다. 따라서 $\{i, j\}$는 이웃으로 닫혀 있고, [[components-of-a-graph|그래프의 연결 성분]]의 (4)의 (i)에 의해 $i$를 포함하는 연결 성분은 $\{i, j\}$에 포함된다. $G$가 연결 그래프이므로 $\{1, \dots, n\} = \{i, j\}$이다.

**(5)** 경로의 두 꼭짓점 $i_s$, $i_t$가 $t - s \ge 2$이고 인접하면, 경로의 그 사이 부분은 길이가 $2$ 이상이므로 [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)에 의해 사이클이 생겨 (2)에 어긋난다. 따라서 경로의 꼭짓점 사이의 변은 잇따른 두 꼭짓점의 것 $k - 1$개뿐이고 겹수가 모두 $1$이므로
$$
\langle \varepsilon, \varepsilon \rangle = k + 2(k - 1)\left(-\tfrac{1}{2}\right) = 1
$$
이다. $j \in J$가 $s < t$인 두 꼭짓점 $i_s$, $i_t$와 모두 인접하면, 경로의 그 사이 부분에 $j$를 덧붙인 경로는 길이가 $2$ 이상이고 두 끝이 인접하므로 다시 사이클이 생긴다. 따라서 $j$와 인접한 $i_t$는 많아야 하나이고, $\langle \varepsilon, \varepsilon_j \rangle$는 그런 $t$가 있으면 $\langle \varepsilon_{i_t}, \varepsilon_j \rangle$, 없으면 $0$이다. 어느 쪽이든 이 값은 $0$ 이하이고, 제곱의 $4$배는 $m_{i_1 j} + \cdots + m_{i_k j}$이며 $0$, $1$, $2$, $3$ 가운데 하나이다. $\varepsilon$과 $\varepsilon_j$($j \in J$)의 일차결합에서 $\varepsilon_{i_1}$의 계수는 $\varepsilon$의 계수이고 $\varepsilon_j$의 계수는 그대로이므로 이 열은 일차독립이다.

**(6)** 겹수가 $2$ 이상인 변과 차수가 $3$인 꼭짓점을 이 증명에서 특징이라 하고, 변이면 그 두 끝을, 꼭짓점이면 자기 자신을 그 특징의 점이라 하자. 서로 다른 특징이 둘 있다고 하자. $G$는 연결 그래프이므로, 서로 다른 두 특징 $X$, $Y$와 $X$의 점에서 $Y$의 점으로 가는 경로가 있다. 이런 $X$, $Y$와 경로 가운데 길이가 가장 작은 것 $i_0, i_1, \dots, i_k$를 잡는다.

이 경로가 지나는 변의 겹수는 모두 $1$이다. 겹수가 $2$ 이상인 변 $Z = \{i_{t-1}, i_t\}$를 지난다고 하자. $Z \ne Y$이면 $i_t, \dots, i_k$는 $Z$의 점에서 $Y$의 점으로 가는 더 짧은 경로이다. $Z = Y$이면 $Z \ne X$이고 $i_0, \dots, i_{t-1}$은 $X$의 점에서 $Z$의 점으로 가는 더 짧은 경로이다. 어느 쪽이든 길이가 가장 작다는 것에 어긋난다.

$J$를 경로가 지나지 않는 번호 전체의 집합이라 하고, 꼭짓점 $i_t$와 $J$의 원소 사이의 겹수의 합을 $u_t$라 하자. $u_0 + \cdots + u_k \ge 4$임을 보인다.

$k = 0$이면 $i_0$은 서로 다른 두 특징의 점이고 $J$는 $i_0$이 아닌 번호 전체이다. 두 특징이 모두 변이면 $u_0 \ge 2 + 2$이다. 하나가 변이고 하나가 꼭짓점 $i_0$이면, $i_0$의 이웃은 셋이고 그 가운데 하나와의 겹수가 $2$ 이상이므로 $u_0 \ge 2 + 1 + 1$이다. 두 특징이 모두 꼭짓점일 수는 없다.

$k \ge 1$이면 $u_0 \ge 2$임을 보인다. (5)의 증명에서 본 대로 경로의 꼭짓점 가운데 $i_0$의 이웃은 $i_1$뿐이고 그 겹수는 $1$이다. $X$가 변 $\{i_0, j\}$이면 겹수가 $2$ 이상이므로 $j \ne i_1$이고 $j \in J$이며 $u_0 \ge 2$이다. $X$가 꼭짓점 $i_0$이면 $i_0$의 이웃 셋 가운데 둘이 $J$에 있으므로 $u_0 \ge 2$이다. 경로를 거꾸로 보면 $u_k \ge 2$이고, $i_0 \ne i_k$이므로 $u_0 + u_k \ge 4$이다.

이제 (5)로 이 경로를 벡터 $\varepsilon$ 하나로 줄이면, 새 허용열에서 $\varepsilon$과 나머지 벡터 사이의 겹수의 합은 $u_0 + \cdots + u_k \ge 4$이다. 이것은 (3)에 어긋난다.

**(7)** $\eta_h = \varepsilon_{n+1-h}$($1 \le h \le q$)로 두고
$$
\begin{aligned}
\varepsilon &= \varepsilon_1 + 2\varepsilon_2 + \cdots + p\varepsilon_p, \\
\eta &= \eta_1 + 2\eta_2 + \cdots + q\eta_q
\end{aligned}
$$
라 하자. $1 \le i < p$에서 $\langle \varepsilon_i, \varepsilon_{i+1} \rangle = -\tfrac{1}{2}$이고 $\varepsilon_1, \dots, \varepsilon_p$ 사이의 다른 내적은 $0$이므로
$$
\begin{aligned}
\langle \varepsilon, \varepsilon \rangle &= \sum_{i=1}^{p} i^2 - \sum_{i=1}^{p-1} i(i+1) \\
&= p^2 - \sum_{i=1}^{p-1} i \\
&= \frac{p(p+1)}{2}
\end{aligned}
$$
이다($p = 1$이면 빈 합은 $0$이다). 같은 셈으로 $\langle \eta, \eta \rangle = \tfrac{1}{2}q(q+1)$이다. 두 벡터 사이에서 $0$이 아닌 내적은 $\langle \varepsilon_p, \eta_q \rangle$뿐이고 그 제곱은 $\tfrac{2}{4}$이므로 $\langle \varepsilon, \eta \rangle^2 = \tfrac{1}{2}p^2q^2$이다. $\varepsilon$과 $\eta$는 일차독립이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 (3)에 의해
$$
\frac{p^2q^2}{2} < \frac{p(p+1)}{2} \cdot \frac{q(q+1)}{2}
$$
이다. 양수 $\tfrac{1}{4}pq$로 나누면 $2pq < (p+1)(q+1)$이고, 이것은 $(p-1)(q-1) < 2$와 같다. $p, q \ge 2$이면 $p - 1$과 $q - 1$은 곱이 $1$인 자연수이므로 둘 다 $1$이다.

**(8)** $a_i$, $b_i$, $c_i$, $z$의 벡터를 각각 $\varepsilon_{a_i}$, $\varepsilon_{b_i}$, $\varepsilon_{c_i}$, $\delta$로 쓰고
$$
\begin{aligned}
x &= \varepsilon_{a_1} + 2\varepsilon_{a_2} + \cdots + (p-1)\varepsilon_{a_{p-1}}, \\
y &= \varepsilon_{b_1} + 2\varepsilon_{b_2} + \cdots + (q-1)\varepsilon_{b_{q-1}}, \\
w &= \varepsilon_{c_1} + 2\varepsilon_{c_2} + \cdots + (r-1)\varepsilon_{c_{r-1}}
\end{aligned}
$$
라 하자. 서로 다른 열의 꼭짓점은 인접하지 않으므로 $x$, $y$, $w$는 둘씩 수직이고, 모두 영벡터가 아니다. (7)의 셈에 의해 $\langle x, x \rangle = \tfrac{1}{2}(p-1)p$이다. $z$와 인접한 $a_i$는 $a_{p-1}$뿐이므로 $\langle x, \delta \rangle = -\tfrac{1}{2}(p-1)$이고
$$
\frac{\langle x, \delta \rangle^2}{\langle x, x \rangle} = \frac{p-1}{2p} = \frac{1}{2}\left(1 - \frac{1}{p}\right)
$$
이다. $y$와 $w$에서는 $p$ 대신 $q$와 $r$가 나온다. $\delta$에서 $\langle x, x \rangle^{-1}\langle x, \delta \rangle x$와 $y$, $w$에 대한 같은 꼴의 벡터를 뺀 벡터는 $\delta$의 계수가 $1$이므로 영벡터가 아니다. $x$, $y$, $w$가 둘씩 수직이므로 그 길이의 제곱은 $1$에서 위의 세 값을 뺀 것이고, 이것이 양수이다. 곧
$$
\frac{1}{2}\left(3 - \frac{1}{p} - \frac{1}{q} - \frac{1}{r}\right) < 1
$$
이고, 정리하면 주장한 부등식이다.

$p \ge q \ge r \ge 3$이면 왼쪽의 합은 $1$ 이하이므로 $r = 2$이고, 부등식은 $\tfrac{1}{p} + \tfrac{1}{q} > \tfrac{1}{2}$이 된다. $q \ge 4$이면 왼쪽이 $\tfrac{1}{2}$ 이하이므로 $q$는 $2$나 $3$이다. $q = 2$이면 모든 $p \ge 2$에서 성립한다. $q = 3$이면 $\tfrac{1}{p} > \tfrac{1}{6}$, 곧 $3 \le p \le 5$이다.

**(9)** $\alpha_i$는 일차독립이므로 영벡터가 아니고, $\varepsilon_i = \lVert \alpha_i \rVert^{-1}\alpha_i$는 일차독립인 단위벡터이다. $i \ne j$이면 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (1)에 의해 $\langle \alpha_i, \alpha_j \rangle \le 0$이고
$$
4\langle \varepsilon_i, \varepsilon_j \rangle^2 = \frac{4\langle \alpha_i, \alpha_j \rangle^2}{\langle \alpha_i, \alpha_i \rangle\langle \alpha_j, \alpha_j \rangle} = c_{ij}c_{ji}
$$
이다. 이 값은 $0$, $1$, $2$, $3$ 가운데 하나이고 딘킨 도형의 겹수이다.
:::

## 예시와 반례

:::example[변의 겹수가 2 인 가장 긴 가운데]
(7)에서 $p = q = 2$인 허용열이 실제로 있습니다. $\mathbb{R}^4$에서
$$
\begin{aligned}
\varepsilon_1 &= \tfrac{1}{\sqrt{2}}(e_2 - e_3), \\
\varepsilon_2 &= \tfrac{1}{\sqrt{2}}(e_3 - e_4), \\
\varepsilon_3 &= e_4, \\
\varepsilon_4 &= \tfrac{1}{2}(e_1 - e_2 - e_3 - e_4)
\end{aligned}
$$
로 두면 $\langle \varepsilon_1, \varepsilon_2 \rangle = -\tfrac{1}{2}$, $\langle \varepsilon_2, \varepsilon_3 \rangle = -\tfrac{1}{\sqrt{2}}$, $\langle \varepsilon_3, \varepsilon_4 \rangle = -\tfrac{1}{2}$이고 다른 내적은 $0$입니다. 겹수는 차례로 $1$, $2$, $1$입니다.
:::

:::example[사슬을 한 벡터로 줄이기]
위의 열에서 겹수가 $1$인 변 $\{1, 2\}$를 줄이면 $\varepsilon_1 + \varepsilon_2 = \tfrac{1}{\sqrt{2}}(e_2 - e_4)$입니다. 단위벡터이고, $\varepsilon_3$과의 내적은 $-\tfrac{1}{\sqrt{2}}$, $\varepsilon_4$와의 내적은 $0$입니다. 남은 세 벡터의 겹수는 $2$, $1$이고 다시 허용열입니다. 겹수가 $2$인 변은 이렇게 줄일 수 없습니다. $\varepsilon_2 + \varepsilon_3$의 길이의 제곱은 $2 - \sqrt{2}$로 $1$이 아닙니다.
:::

:::counterexample[일차독립을 빼면]
평면에서 서로 $120°$를 이루는 단위벡터 세 개는 (ii)와 (iii)을 만족하고 겹수가 모두 $1$입니다. 그러나 합이 영벡터이므로 일차독립이 아니고, 그래프는 사이클입니다. (2)가 깨집니다.
:::

:::counterexample[가지 넷인 별 모양]
한 점에 겹수 $1$인 변이 넷 붙은 그래프는 허용열의 그래프가 아닙니다. 그러나 일차독립만 빼면 그런 단위벡터들이 있습니다. $\mathbb{R}^4$에서 $e_1, e_2, e_3, e_4$와 $\delta = -\tfrac{1}{2}(e_1 + e_2 + e_3 + e_4)$를 보면, $\delta$와 $e_i$의 내적은 $-\tfrac{1}{2}$이고 $e_i$끼리는 수직입니다. $\delta$의 겹수의 합이 $4$여서 $\delta$가 네 벡터의 생성 안에 들어가 버립니다. (3)의 부등호가 $4$에서 멈추는 까닭이 여기에 있습니다.
:::

## 확인 질문

:::check[허용열의 벡터 하나를 부호만 바꾸면 여전히 허용열일까요?]
그 벡터가 다른 벡터와 모두 수직일 때만 그렇습니다. 부호를 바꾸면 일차독립과 겹수는 그대로이지만, 수직이 아닌 벡터와의 내적이 양수가 되어 (ii)를 어깁니다. $n = 1$이면 언제나 허용열입니다.
:::

:::check[(8)에서 p = q = r = 3 이면 증명의 어디가 무너질까요?]
$\tfrac{1}{3} + \tfrac{1}{3} + \tfrac{1}{3} = 1$이므로, 증명의 마지막 벡터의 길이의 제곱이 정확히 $0$이 됩니다. 영벡터가 아니라고 했으니 모순입니다. 곧 그런 모양의 벡터들은 일차종속일 수밖에 없습니다.
:::

---
title: 카르탕 행렬과 딘킨 도형
title_en: Cartan Matrix and Dynkin Diagram
aliases: [카르탕 행렬, 딘킨 도형, 근계의 카르탕 행렬, 근계의 딘킨 도형, 딘킨 다이어그램, 겹수와 화살표가 있는 도형, 도형의 동형, Cartan matrix, Dynkin diagram, Coxeter-Dynkin diagram]
kind: definition
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "근계의 밑에 번호를 붙이면 단순근 사이의 정수들이 정사각행렬을 이루고, 이것을 카르탕 행렬이라 한다. 같은 정보를 단순근마다 점 하나, 수직이 아닌 두 단순근마다 변 하나를 그리고 변에 겹수와 화살표를 적은 딘킨 도형으로 나타낸다. 이 도형은 밑을 고르는 방법에 따라 달라지지 않고, 근계가 기약인 것은 도형이 이어져 있을 때이다."
requires: [root-system, two-roots-in-a-root-system, base-of-a-root-system, weyl-group-of-a-root-system, irreducible-root-system, matrix, transpose, invertible-matrix, determinant-and-invertibility, graph, subgraph, graph-isomorphism, components-of-a-graph]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.1절 Cartan matrices and Dynkin diagrams, Lemma 23.2, Proposition 23.3, Cartan 행렬의 정의, Proposition 23.4 p.114, Example 23.5 와 딘킨 도형의 정의 p.115; 23.8절 Proof of Theorem 23.7 p.119–121; 23.9절 Simply laced and non-simply laced diagrams p.121; 21.5절 Dual root system p.109"
    checked: original
    note: "카르탕 행렬의 첨자의 순서는 출처와 같다. 출처는 두 점을 여러 줄로 잇고, 줄이 여럿이면 긴 근에서 짧은 근 쪽으로 화살표를 그린다. 이 항목은 변을 하나만 두고 줄의 개수를 변에 붙은 수로 적는다. Proposition 23.4 의 조건들은 (1)과 (3)에 들어 있다. 출처의 (iv)는 양의 정부호성을 행렬의 말로 적고, 이 항목은 (3)의 식으로 적는다. 도형이 행렬을 정한다는 것과 기약의 판정은 출처에 한 줄씩 적혀 있고 증명은 이 항목이 채웠다. 반례 '세 점이 서로 이어진 도형' 은 23.8절의, 고리 모양의 도형에서 성분이 모두 1 인 벡터가 0 으로 간다는 것에서 점이 셋인 경우이다. 확인 질문 '카르탕 행렬이 대칭행렬이면 근의 길이는 모두 같을까요?' 는 23.9절의 첫머리와 같은 물음이고, 출처는 거기서 기약이라는 조건을 따로 적지 않는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.3절 The Weyl group, Remark 2.3.7 p.67, Example 2.3.9 p.68, Exercise 2.3.11 p.69–70, Remark 2.3.13 p.70; 2.4절 Semisimplicity, Definition 2.4.9, Remark 2.4.10 p.76–77; 3.1절 Definition 3.1.8 p.120–121"
    checked: original
    note: "Remark 2.3.7 은 (1)의 단순 반사의 식이다. Definition 3.1.8 은 행렬의 성분으로 변과 화살표를 정하고, 화살표의 방향은 이 항목과 같다. 출처는 겹수가 4 인 경우까지 함께 다룬다. Remark 2.3.13 은 (3)과 같은 식으로 행렬식이 양수라는 것을 얻는다. Remark 2.4.10 은 도형이 연결되어 있다는 것과 행렬이 나누어지지 않는다는 것이 같다는 것이다. 예 '길이가 다른 두 단순근' 의 카르탕 행렬은 Example 2.3.9 의 것과 같고, 반례 '세 점이 서로 이어진 도형' 의 행렬은 Exercise 2.3.11 의 첫째 행렬과 같다. 출처는 그 행렬로 만든 군이 무한하다는 것을 묻고, 이 항목은 가역이 아니라는 것을 본다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, 첫 문단 p.2"
    checked: original
    note: "기약 근계의 카르탕 행렬을 a_ij = (α_j, α_i^∨) 로 정하며 이 항목과 첨자의 순서가 같다. 단순근을 달리 골라도 행과 열을 함께 바꾸는 것을 빼면 같다는 (4)의 첫 문장을 알려진 사실로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$, 반사, $\operatorname{span} X$, 쌍대 근계 $\Phi^\vee$, 근계의 동형사상은 [[root-system|근계]]의 것이고, 밑과 단순근은 [[base-of-a-root-system|근계의 밑]], 기약과 기약 성분은 [[irreducible-root-system|기약 근계와 가장 높은 근]]의 것이다. 행렬은 [[matrix|행렬]]의 것이고, 그래프, 꼭짓점, 변은 [[graph|그래프]], $G[S]$는 [[subgraph|부분그래프]], 연결 그래프와 연결 성분은 [[components-of-a-graph|그래프의 연결 성분]]의 것이다.

$\Phi$는 유한차원 실내적공간 $E$ 안의 근계이고 $\Phi \ne \emptyset$이라 하자. 그러면 계수 $\ell$은 $1$ 이상이다. $\Phi$의 밑의 원소를 서로 다르게 늘어놓은 열 $\alpha_1, \dots, \alpha_\ell$을 $\Phi$의 **번호 붙인 밑**이라 하고, $s_i = s_{\alpha_i}$로 쓴다.

**카르탕 행렬.** $(i, j)$ 성분이
$$
c_{ij} = n(\alpha_j, \alpha_i) = \frac{2\langle \alpha_i, \alpha_j \rangle}{\langle \alpha_i, \alpha_i \rangle}
$$
인 $\ell \times \ell$ 행렬 $C$를 번호 붙인 밑 $\alpha_1, \dots, \alpha_\ell$의 **카르탕 행렬**(Cartan matrix)이라 한다. 분모는 앞 첨자의 근의 길이의 제곱이다.

**도형.** 다음 세 가지를 묶어 **도형**이라 한다.

- (i) 그래프 $G = (V, D)$
- (ii) 변마다 하나씩 정해진 수. $1$, $2$, $3$ 가운데 하나이고 그 변의 **겹수**라 한다.
- (iii) 겹수가 $2$ 이상인 변마다 정해진, 그 변의 두 꼭짓점의 순서. 앞의 꼭짓점이 $u$, 뒤의 꼭짓점이 $v$이면 그 변에 $u$에서 $v$로 가는 **화살표**가 있다고 한다.

두 도형이 **동형**인 것은 정확히 [[graph-isomorphism|그래프의 동형사상]] $f$로서 다음을 만족하는 것이 있을 때이다: 모든 변 $e$에서 $f(e)$의 겹수는 $e$의 겹수와 같고, $u$에서 $v$로 가는 화살표가 있는 변은 $f(u)$에서 $f(v)$로 가는 화살표가 있는 변으로 간다. 이런 $f$를 도형의 동형사상이라 한다. 그 역함수와 합성도 도형의 동형사상이다. $G$가 연결 그래프이면 도형이 **연결**되어 있다고 한다. $S$가 $V$의 공집합이 아닌 부분집합이면 $G[S]$에 원래의 겹수와 화살표를 그대로 둔 것도 도형이고, 이것을 $S$ 위의 **부분도형**이라 한다.

**딘킨 도형.** 번호 붙인 밑 $\alpha_1, \dots, \alpha_\ell$의 **딘킨 도형**(Dynkin diagram)은 다음 도형이다. 꼭짓점 집합은 $\{1, \dots, \ell\}$이다. $i \ne j$일 때 $i$와 $j$를 변으로 잇는 것은 정확히 $c_{ij} \ne 0$일 때이고, 그 변의 겹수는 $c_{ij}c_{ji}$이다. 겹수가 $2$ 이상이면 $\alpha_i$와 $\alpha_j$ 가운데 긴 것에서 짧은 것으로 화살표를 둔다. 이것이 도형이라는 것은 (1)에서 나온다.

그래프의 꼭짓점 집합은 공집합이 아니어야 하므로, $\Phi = \emptyset$의 카르탕 행렬과 딘킨 도형은 정하지 않는다. 다음이 성립한다. $i$, $j$는 $1$부터 $\ell$까지의 정수이다.

1. (성분) $c_{ij}$는 모두 정수이고 $c_{ii} = 2$이다. $i \ne j$이면 $c_{ij} \le 0$이고 $c_{ij}c_{ji} \in \{0, 1, 2, 3\}$이며, $c_{ij} = 0$인 것은 정확히 $c_{ji} = 0$일 때이고 정확히 $\alpha_i \perp \alpha_j$일 때이다. $i \ne j$, $c_{ij} \ne 0$이고 $\langle \alpha_i, \alpha_i \rangle \ge \langle \alpha_j, \alpha_j \rangle$이면, $m = c_{ij}c_{ji}$에 대하여
   $$
   \begin{gathered}
   c_{ij} = -1, \qquad c_{ji} = -m, \\
   \langle \alpha_i, \alpha_i \rangle = m\langle \alpha_j, \alpha_j \rangle
   \end{gathered}
   $$
   이다. 또 $s_i(\alpha_j) = \alpha_j - c_{ij}\alpha_i$이고, $v = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$($k_j$는 실수)이면 $n(v, \alpha_i) = c_{i1}k_1 + \cdots + c_{i\ell}k_\ell$이다.
2. (도형과 행렬) 딘킨 도형과 카르탕 행렬은 서로를 정한다. $i \ne j$일 때 $i$와 $j$를 잇는 변이 없으면 $c_{ij} = c_{ji} = 0$이고, 겹수가 $1$인 변이 있으면 $c_{ij} = c_{ji} = -1$이며, 겹수가 $m \ge 2$이고 $i$에서 $j$로 가는 화살표가 있는 변이 있으면 $c_{ij} = -1$, $c_{ji} = -m$이다.
3. (양의 정부호성) $x_1, \dots, x_\ell$이 모두 $0$은 아닌 실수이면
   $$
   \begin{aligned}
   &\sum_{i=1}^{\ell} \sum_{j=1}^{\ell} \langle \alpha_i, \alpha_i \rangle\, c_{ij} x_i x_j \\
   &\quad = 2\langle v, v \rangle > 0
   \end{aligned}
   $$
   이다. 여기서 $v = x_1\alpha_1 + \cdots + x_\ell\alpha_\ell$이다. 따라서 $C$는 [[invertible-matrix|가역행렬]]이고 $\det C \ne 0$이다.
4. (밑에 의존하지 않는다) $\alpha'_1, \dots, \alpha'_\ell$도 $\Phi$의 번호 붙인 밑이고 그 카르탕 행렬의 성분이 $c'_{ij}$이면, 모든 $i, j$에서 $c_{ij} = c'_{\sigma(i)\sigma(j)}$인 전단사 $\sigma : \{1, \dots, \ell\} \to \{1, \dots, \ell\}$이 있고, $\sigma$는 두 딘킨 도형의 동형사상이다. 그래서 번호 붙인 밑을 밝히지 않고 $\Phi$의 딘킨 도형이라 할 때는 동형인 도형을 구별하지 않는다. 또 $\varphi$가 $\Phi$에서 근계 $\Phi'$으로의 동형사상이면 $\varphi(\alpha_1), \dots, \varphi(\alpha_\ell)$은 $\Phi'$의 번호 붙인 밑이고, 그 카르탕 행렬과 딘킨 도형은 $\alpha_1, \dots, \alpha_\ell$의 것과 같다.
5. (단순근의 일부) $S = \{i_1, \dots, i_r\}$이 $\{1, \dots, \ell\}$의 부분집합이고 $r \ge 1$, $i_1 < \cdots < i_r$이라 하자. $\alpha_{i_1}, \dots, \alpha_{i_r}$은 $\Phi \cap \operatorname{span}\{\alpha_i : i \in S\}$의 번호 붙인 밑이고, 그 카르탕 행렬의 $(p, q)$ 성분은 $c_{i_p i_q}$이다. $p$를 $i_p$로 보내는 함수는 그 딘킨 도형에서 $\Phi$의 딘킨 도형의 $S$ 위의 부분도형으로의 동형사상이다.
6. (기약과 연결) $\Phi$가 기약인 것은 정확히 $\Phi$의 딘킨 도형이 연결되어 있을 때이다. 더 자세히, 딘킨 도형의 그래프의 연결 성분을 $S_1, \dots, S_r$이라 하면 $\Phi$의 기약 성분은 정확히 $\Phi \cap \operatorname{span}\{\alpha_i : i \in S_j\}$($1 \le j \le r$)이고, 서로 다른 $j$의 것은 서로 다르다.
7. (쌍대) $\alpha_1^\vee, \dots, \alpha_\ell^\vee$은 쌍대 근계 $\Phi^\vee$의 번호 붙인 밑이고, 그 카르탕 행렬은 [[transpose|전치행렬]] $C^T$이다. 그 딘킨 도형은 $\Phi$의 딘킨 도형에서 화살표의 방향만 모두 뒤집은 것이다.
:::

:::english
Let $\Phi\neq\emptyset$ be a root system in a finite-dimensional real inner product space $E$, of rank $\ell\ge1$. A **numbered base** is a list $\alpha_1,\dots,\alpha_\ell$ of the distinct elements of a base. Its **Cartan matrix** $C$ is the $\ell\times\ell$ matrix with entries $c_{ij}=n(\alpha_j,\alpha_i)=2\langle\alpha_i,\alpha_j\rangle/\langle\alpha_i,\alpha_i\rangle$.

A **diagram** is a graph together with a **multiplicity** in $\{1,2,3\}$ for each edge and, for each edge of multiplicity at least $2$, an **arrow** from one endpoint to the other. Isomorphisms of diagrams are graph isomorphisms preserving multiplicities and arrows. A diagram is connected if its graph is; a nonempty set $S$ of vertices carries a **subdiagram**, the induced subgraph with the same multiplicities and arrows.

The **Dynkin diagram** of $\alpha_1,\dots,\alpha_\ell$ has vertices $1,\dots,\ell$; for $i\neq j$ there is an edge $\{i,j\}$ exactly when $c_{ij}\neq0$, its multiplicity is $c_{ij}c_{ji}$, and if this is at least $2$ the arrow points from the longer simple root to the shorter one. (Nothing is defined for $\Phi=\emptyset$.)

1. All $c_{ij}$ are integers and $c_{ii}=2$. For $i\neq j$: $c_{ij}\le0$, $c_{ij}c_{ji}\in\{0,1,2,3\}$, and $c_{ij}=0$ iff $c_{ji}=0$ iff $\alpha_i\perp\alpha_j$. If $c_{ij}\neq0$ and $\alpha_i$ is at least as long as $\alpha_j$, then with $m=c_{ij}c_{ji}$ we have $c_{ij}=-1$, $c_{ji}=-m$ and $\langle\alpha_i,\alpha_i\rangle=m\langle\alpha_j,\alpha_j\rangle$. Moreover $s_i(\alpha_j)=\alpha_j-c_{ij}\alpha_i$, and $n(\sum_jk_j\alpha_j,\alpha_i)=\sum_jc_{ij}k_j$.
2. The Dynkin diagram and the Cartan matrix determine each other: no edge means $c_{ij}=c_{ji}=0$; an edge of multiplicity $1$ means $c_{ij}=c_{ji}=-1$; an edge of multiplicity $m\ge2$ with arrow from $i$ to $j$ means $c_{ij}=-1$, $c_{ji}=-m$.
3. If the real numbers $x_i$ are not all $0$ and $v=\sum_ix_i\alpha_i$, then $\sum_{i,j}\langle\alpha_i,\alpha_i\rangle c_{ij}x_ix_j=2\langle v,v\rangle>0$. Hence $C$ is invertible.
4. For another numbered base with Cartan matrix $(c'_{ij})$ there is a permutation $\sigma$ with $c_{ij}=c'_{\sigma(i)\sigma(j)}$ for all $i,j$, and $\sigma$ is an isomorphism of Dynkin diagrams. An isomorphism $\varphi:\Phi\to\Phi'$ carries $\alpha_1,\dots,\alpha_\ell$ to a numbered base of $\Phi'$ with the same Cartan matrix and Dynkin diagram.
5. If $S=\{i_1<\dots<i_r\}$ with $r\ge1$, then $\alpha_{i_1},\dots,\alpha_{i_r}$ is a numbered base of $\Phi\cap\operatorname{span}\{\alpha_i:i\in S\}$ with Cartan matrix $(c_{i_pi_q})$, and $p\mapsto i_p$ is an isomorphism from its Dynkin diagram to the subdiagram on $S$.
6. $\Phi$ is irreducible iff its Dynkin diagram is connected. If $S_1,\dots,S_r$ are the connected components of the graph, the irreducible components of $\Phi$ are exactly the sets $\Phi\cap\operatorname{span}\{\alpha_i:i\in S_j\}$, which are distinct for distinct $j$.
7. $\alpha_1^\vee,\dots,\alpha_\ell^\vee$ is a numbered base of $\Phi^\vee$ with Cartan matrix $C^T$; its Dynkin diagram is that of $\Phi$ with all arrows reversed.
:::

## 직관

근계는 밑이 정하고, 밑에서 중요한 것은 두 단순근 사이의 각과 길이의 비입니다. 두 단순근의 배치는 네 가지뿐입니다. 수직이거나, 두 정수의 곱이 $1$, $2$, $3$입니다. 단순근이 여덟 개라면 짝이 스물여덟 개나 되지만, 대부분은 수직입니다. 그래서 표보다 그림이 낫습니다. 수직인 짝은 아무것도 그리지 않고, 수직이 아닌 짝만 선으로 잇습니다.

선에는 곱을 적습니다. 곱이 $2$나 $3$이면 두 단순근의 길이가 다르므로 어느 쪽이 긴지도 적어야 합니다. 화살표는 긴 근에서 짧은 근을 가리킵니다. 부등호 $>$를 선 위에 얹었다고 생각하면 기억하기 쉽습니다. 큰 쪽이 벌어져 있습니다.

행렬의 첨자는 헷갈리기 쉽습니다. $c_{ij}$는 $s_i$가 $\alpha_j$에서 $\alpha_i$를 몇 번 빼는지를 말합니다. 음수이면 더하는 것입니다. $i$번째 행을 읽으면 $i$번째 거울이 하는 일을 알 수 있습니다. 짧은 근의 거울은 이웃한 긴 근에 자기를 두세 번 더하므로, $-2$나 $-3$은 짧은 근의 행에 나타납니다. 책마다 행과 열을 바꾸어 쓰기도 하므로, 다른 책을 볼 때는 이 문장부터 확인하는 것이 좋습니다.

도형의 조각이 떨어져 있다는 것은 단순근이 서로 직교하는 두 무리로 나뉜다는 뜻입니다. 그래서 도형이 한 덩어리인지만 보면 근계가 더 나뉘는지 알 수 있습니다.

## 증명

:::idea
성분에 관한 것은 모두 단순근 두 개만 보면 됩니다. (3)은 길이의 제곱을 단순근으로 펼친 것이고, (4)는 바일 군이 두 밑을 겹친다는 것입니다. (6)은 "서로 직교하는 두 무리"와 "변이 없는 두 무리"가 같은 말이라는 것을 옮겨 적으면 됩니다.
:::

:::hint
$c_{ij} = n(\alpha_j, \alpha_i)$에서 두 단순근은 어떤 부호의 내적을 가질까요? 긴 쪽과 짧은 쪽에서 $n$의 값이 각각 어떻게 되는지는 근계의 두 근에서 이미 정했습니다.
:::

:::hint
(4)에서 $w(\Delta) = \Delta'$인 바일 군의 원소 $w$를 잡으세요. $w$는 $n$의 값을 바꾸지 않습니다. 화살표는 길이로 정했지만, 이은 두 단순근의 길이의 비를 카르탕 행렬의 성분으로 쓸 수 있습니다.
:::

:::hint
(6)에서 연결 그래프가 아니면 꼭짓점 집합을 서로 변이 없는 두 부분으로 나눌 수 있습니다. 거꾸로 서로 직교하는 두 부분으로 나뉘면 한쪽에서 출발한 걸음은 다른 쪽으로 갈 수 없습니다.
:::

:::proof
$\Delta = \{\alpha_1, \dots, \alpha_\ell\}$로 두고 $d_i = \langle \alpha_i, \alpha_i \rangle > 0$으로 쓴다.

**(1)** 근계의 조건 (iv)에 의해 $c_{ij}$는 정수이고, $n(\alpha_i, \alpha_i) = 2$이다. $i \ne j$라 하자. $\Delta$는 일차독립이므로 $\alpha_j \ne \alpha_i$, $\alpha_j \ne -\alpha_i$이고, [[base-of-a-root-system|근계의 밑]]의 (4)의 (iii)에 의해 $\langle \alpha_i, \alpha_j \rangle \le 0$이므로 $c_{ij} \le 0$이다. $c_{ij}$와 $c_{ji}$가 $0$인 것은 모두 $\langle \alpha_i, \alpha_j \rangle = 0$과 같다. $c_{ij}c_{ji} = n(\alpha_j, \alpha_i)\,n(\alpha_i, \alpha_j)$이므로 [[two-roots-in-a-root-system|근계의 두 근]]의 (1)에 의해 이 곱은 $0$, $1$, $2$, $3$ 가운데 하나이다.

$c_{ij} \ne 0$이고 $d_i \ge d_j$라 하자. 같은 항목의 (2)에서 $\alpha = \alpha_i$, $\beta = \alpha_j$로 두면 $n(\alpha_j, \alpha_i) \in \{-1, 0, 1\}$이고 $d_i / d_j = |n(\alpha_i, \alpha_j)|$이다. 곧 $c_{ij} = -1$이고 $d_i/d_j = -c_{ji}$이다. $m = c_{ij}c_{ji} = -c_{ji}$이므로 $c_{ji} = -m$이고 $d_i = m d_j$이다. 특히 $m \ge 2$이면 $d_i \ne d_j$이므로 딘킨 도형의 화살표가 정해진다.

$s_i(\alpha_j) = \alpha_j - n(\alpha_j, \alpha_i)\alpha_i = \alpha_j - c_{ij}\alpha_i$이다. $n(v, \alpha_i)$는 $v$에 대해 선형이므로 마지막 식이 성립한다.

**(2)** 도형에서 행렬을 읽는 세 경우는 (1)에서 나온다. 겹수가 $1$이면 $m = 1$이므로 두 성분이 모두 $-1$이다. 화살표가 $i$에서 $j$로 가면 $d_i > d_j$이므로 $c_{ij} = -1$, $c_{ji} = -m$이다. 거꾸로 행렬에서 변과 겹수는 정의대로 읽는다. $c_{ij} \ne 0$이면 $2\langle \alpha_i, \alpha_j \rangle = d_i c_{ij} = d_j c_{ji}$이므로 $d_i / d_j = c_{ji}/c_{ij}$이고, 이 비가 $1$보다 큰지 작은지가 화살표의 방향을 정한다.

**(3)** $d_i c_{ij} = 2\langle \alpha_i, \alpha_j \rangle$이므로 왼쪽의 합은 $2\langle v, v \rangle$이다. $\alpha_1, \dots, \alpha_\ell$은 일차독립이고 $x_i$가 모두 $0$은 아니므로 $v \ne 0_E$이고 $\langle v, v \rangle > 0$이다. $x \in \mathbb{R}^\ell$이 $Cx = 0$을 만족하면 모든 $i$에서 $c_{i1}x_1 + \cdots + c_{i\ell}x_\ell = 0$이다. 여기에 $d_i x_i$를 곱해 모든 $i$에 대해 더하면 왼쪽의 합이 $0$이므로 $x = 0$이다. [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)와 (1)에 의해 $\det C \ne 0$이고 $C$는 가역이다.

**(4)** $\Delta' = \{\alpha'_1, \dots, \alpha'_\ell\}$이라 하자. [[weyl-group-of-a-root-system|근계의 바일 군]]의 (5)에 의해 $w(\Delta) = \Delta'$인 $w \in W(\Phi)$가 있다. $w$는 단사이므로 $w(\alpha_i) = \alpha'_{\sigma(i)}$인 전단사 $\sigma$가 있다. 같은 항목의 (1)의 (ii)에 의해 $n(w(\alpha_j), w(\alpha_i)) = n(\alpha_j, \alpha_i)$이므로 $c'_{\sigma(i)\sigma(j)} = c_{ij}$이다. (2)에 의해 변, 겹수, 화살표는 행렬의 성분만으로 정해지므로 $\sigma$는 도형의 동형사상이다.

$\varphi$가 근계의 동형사상이면 근계의 밑의 (5)에 의해 $\varphi(\Delta)$는 $\Phi'$의 밑이고, 동형사상의 정의에 의해 $n(\varphi(\alpha_j), \varphi(\alpha_i)) = n(\alpha_j, \alpha_i)$이다. 따라서 카르탕 행렬이 같고, (2)에 의해 딘킨 도형도 같다.

**(5)** 근계의 밑의 (7)에 의해 $\alpha_{i_1}, \dots, \alpha_{i_r}$은 번호 붙인 밑이다. 카르탕 행렬의 성분은 두 근의 내적만으로 정해지므로 $(p, q)$ 성분은 $n(\alpha_{i_q}, \alpha_{i_p}) = c_{i_p i_q}$이다. 유도 부분그래프 $G[S]$의 변은 $S$ 안의 두 꼭짓점을 잇는 $G$의 변이고, 변과 겹수와 화살표는 성분만으로 정해지므로 마지막 주장이 성립한다.

**(6)** $G$를 딘킨 도형의 그래프라 하자. (1)에 의해 $i \ne j$일 때 $i$와 $j$가 인접하지 않는 것은 정확히 $\alpha_i \perp \alpha_j$일 때이다.

먼저 첫 문장을 보인다. $G$가 연결 그래프가 아니라 하자. [[components-of-a-graph|그래프의 연결 성분]]의 (5)에 의해 전체가 아닌 연결 성분 $S$가 있고, 같은 항목의 (4)의 (ii)에 의해 $S$의 꼭짓점의 이웃은 모두 $S$에 있다. 따라서 $\{\alpha_i : i \in S\}$와 $\{\alpha_i : i \notin S\}$는 공집합이 아니고 서로 직교하며 합집합이 $\Delta$이다. [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (1)에 의해 $\Phi$는 기약이 아니다. 거꾸로 $\Phi$가 기약이 아니라 하자. $\Delta \ne \emptyset$이므로 같은 (1)에 의해 $\Delta = \Delta_1 \cup \Delta_2$이고 $\Delta_1$, $\Delta_2$는 공집합이 아니며 서로 직교한다. 자기 자신과 직교하는 단순근은 없으므로 $\Delta_1 \cap \Delta_2 = \emptyset$이다. $S = \{i : \alpha_i \in \Delta_1\}$로 두면 $S$는 공집합도 전체도 아니고, $S$의 꼭짓점의 이웃은 모두 $S$에 있다. 그래프의 연결 성분의 (4)의 (i)에 의해 $i \in S$를 포함하는 연결 성분은 $S$에 포함되므로 $G$는 연결 그래프가 아니다.

이제 $\Phi_1, \dots, \Phi_t$를 $\Phi$의 기약 성분이라 하고 $T_j = \{i : \alpha_i \in \Phi_j\}$로 둔다. 기약 근계와 가장 높은 근의 (2)에 의해 기약 성분은 서로 직교하고 합집합이 $\Phi$이며 $\{\alpha_i : i \in T_j\}$는 $\Phi_j$의 밑이다. $\Phi_j \ne \emptyset$이므로 $T_j \ne \emptyset$이고, $T_1, \dots, T_t$는 둘씩 공통 원소가 없으며 합집합이 $\{1, \dots, \ell\}$이다. $T_j$의 꼭짓점의 이웃은 직교성에 의해 모두 $T_j$에 있다. $\Phi_j$는 기약이므로 방금 보인 것에 의해 그 딘킨 도형은 연결되어 있고, 두 근의 내적만으로 정해지는 그 도형의 그래프는 $G[T_j]$와 동형이다. 따라서 $G[T_j]$는 연결 그래프이고([[components-of-a-graph|그래프의 연결 성분]]의 (6)), 같은 항목의 (4)의 (i)에 의해 $T_j$는 $G$의 연결 성분이다. $T_1, \dots, T_t$의 합집합이 전체이므로 이것이 연결 성분 전부이다.

끝으로 $\Phi_j = \Phi \cap \operatorname{span}\{\alpha_i : i \in T_j\}$를 보인다. 왼쪽은 오른쪽에 포함된다. $\beta$가 오른쪽의 원소이면 $\beta$는 어떤 $\Phi_h$에 속한다. $h \ne j$이면 $\beta$는 $\Phi_j$의 모든 원소와 직교하므로 자기 자신과 직교하고, 이것은 $\beta \ne 0_E$에 어긋난다. 따라서 $h = j$이다.

**(7)** 근계의 밑의 (8)에 의해 $\alpha_1^\vee, \dots, \alpha_\ell^\vee$은 번호 붙인 밑이다. [[root-system|근계]]의 (7)의 (iii)에 의해 $n(\alpha_j^\vee, \alpha_i^\vee) = n(\alpha_i, \alpha_j) = c_{ji}$이므로 카르탕 행렬은 $C^T$이다. 전치해도 $c_{ij}c_{ji}$는 그대로이고, (2)의 화살표를 정하는 비 $c_{ji}/c_{ij}$는 역수가 되므로 화살표만 뒤집힌다.
:::

## 예시와 반례

:::example[길이가 다른 두 단순근]
$\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$에서 $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2$는 번호 붙인 밑이고 $\alpha_1$이 깁니다. $\langle \alpha_1, \alpha_2 \rangle = -1$, $\langle \alpha_1, \alpha_1 \rangle = 2$, $\langle \alpha_2, \alpha_2 \rangle = 1$이므로
$$
\begin{aligned}
c_{12} &= \frac{2 \cdot (-1)}{2} = -1, \\
c_{21} &= \frac{2 \cdot (-1)}{1} = -2
\end{aligned}
$$
이고 카르탕 행렬은
$$
C = \begin{pmatrix} 2 & -1 \\ -2 & 2 \end{pmatrix}
$$
입니다. $-2$는 짧은 근의 행에 있습니다. 딘킨 도형은 꼭짓점이 둘이고, 겹수가 $2$인 변 하나에 $1$에서 $2$로 가는 화살표가 있습니다. $s_2(\alpha_1) = \alpha_1 + 2\alpha_2 = e_1 + e_2$이고 $s_1(\alpha_2) = \alpha_2 + \alpha_1 = e_1$입니다.
:::

:::example[계수가 1 인 근계와 수직인 두 직선]
$\Phi = \{\alpha, -\alpha\}$의 카르탕 행렬은 성분이 $2$ 하나인 $1 \times 1$ 행렬이고, 딘킨 도형은 꼭짓점 하나입니다. $\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2\}$의 딘킨 도형은 변이 없는 꼭짓점 두 개입니다. 이어져 있지 않으므로 기약이 아니고, 두 꼭짓점이 각각 기약 성분 $\{\pm e_1\}$, $\{\pm e_2\}$에 맞습니다. $\{\pm e_1, \pm 5e_2\}$의 도형도 같습니다. 도형은 수직인 두 단순근의 길이의 비를 적지 않습니다.
:::

:::counterexample[세 점이 서로 이어진 도형]
세 점을 겹수 $1$인 변으로 둘씩 모두 이은 도형을 (2)의 규칙으로 읽으면
$$
\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}
$$
입니다. 이 행렬은 (1)의 첫 두 문장의 조건을 모두 만족하지만 어떤 근계의 카르탕 행렬도 아닙니다. $x = (1, 1, 1)$을 곱하면 영벡터이므로 가역이 아니고, (3)에 어긋납니다. 성분마다의 조건만으로는 카르탕 행렬인지 알 수 없습니다.
:::

:::counterexample[화살표를 지운 도형]
$\{\pm e_i \pm e_j : i < j\} \cup \{\pm e_i\}$와 $\{\pm e_i \pm e_j : i < j\} \cup \{\pm 2e_i\}$는 $\mathbb{R}^3$ 안의 근계이고, 번호 붙인 밑은 각각 $e_1 - e_2, e_2 - e_3, e_3$과 $e_1 - e_2, e_2 - e_3, 2e_3$입니다. 두 도형은 겹수가 $1$, $2$인 변으로 $1$, $2$, $3$을 차례로 이은 것이라 화살표를 지우면 같습니다. 그러나 앞의 것은 화살표가 $2$에서 $3$으로, 뒤의 것은 $3$에서 $2$로 갑니다. 화살표가 가리키는 꼭짓점의 이웃이 앞에서는 하나, 뒤에서는 둘이므로 두 도형은 동형이 아닙니다.
:::

## 확인 질문

:::check[카르탕 행렬이 대칭행렬이면 근의 길이는 모두 같을까요?]
기약이면 그렇습니다. $c_{ij} = c_{ji}$이면 (1)에 의해 겹수가 모두 $1$이고, 이어진 두 단순근의 길이가 같습니다. 도형이 연결되어 있으므로 단순근의 길이가 모두 같고, 모든 근은 단순근을 바일 군으로 옮긴 것이므로 길이가 모두 같습니다. 기약이 아니면 그렇지 않습니다. $\{\pm e_1, \pm 5e_2\}$의 카르탕 행렬은 대칭이지만 길이는 두 가지입니다.
:::

:::check[카르탕 행렬이 (2, −3; −1, 2) 이면 긴 단순근은 어느 것일까요?]
첫 행이 $(2, -3)$이므로 $c_{12} = -3$, $c_{21} = -1$입니다. (1)에 의해 $-1$은 긴 근의 행에 있으므로 긴 것은 $\alpha_2$이고, $\langle \alpha_2, \alpha_2 \rangle = 3\langle \alpha_1, \alpha_1 \rangle$입니다. 화살표는 $2$에서 $1$로 갑니다. 번호를 바꾸어 붙이면 행렬은 $(2, -1; -3, 2)$가 됩니다.
:::

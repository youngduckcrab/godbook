---
title: 딘킨 퀴버와 티츠 형식의 양의 정부호성
title_en: Dynkin Quivers and Positive Definite Tits Forms
aliases: [딘킨 퀴버, 딘킨 퀴버의 형, 양의 정부호 티츠 형식, 퀴버의 근계, Dynkin quiver, type of a Dynkin quiver, positive definite Tits form]
kind: theorem
field: ring-theory
msc: ["16G20", "17B22"]
level: undergrad
summary: 바탕 그래프가 A, D, E 계열의 그래프인 단순 퀴버를 딘킨 퀴버라 한다. 딘킨 퀴버의 대칭 형식은 같은 형의 근계가 사는 공간의 내적과 같고 꼭짓점의 반사는 단순근의 반사와 같으므로 티츠 형식은 0이 아닌 정수 벡터에서 양수이다. 거꾸로 연결 퀴버의 티츠 형식이 그렇게 양수이면 그 퀴버는 딘킨 퀴버이다.
requires: [quiver, representation-of-a-quiver, path-in-a-quiver, tits-form-of-a-quiver, reflections-on-dimension-vectors, euclidean-graphs, graphs-without-euclidean-subgraphs, graph-isomorphism, tree, characterizations-of-trees, inner-product-space, linear-independence, root-system, base-of-a-root-system, cartan-matrix-of-a-root-system, classification-of-connected-dynkin-diagrams, classical-root-systems, exceptional-root-systems]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "4.2 The classification, Theorem 4.2.1 과 증명, p.14; 10절 머리말, p.33"
    checked: original
    note: "출처의 Theorem 4.2.1 (1)은 연결 그래프가 딘킨 도형인 것과 형식이 양의 정부호인 것이 같다고 말한다. 유클리드 부분그래프의 δ 로 값이 양수가 아닌 벡터를 만드는 것은 이 항목의 (4)와 같다. 딘킨 도형에서 양의 정부호라는 것을 출처는 유클리드 도형에서 꼭짓점 하나를 지운 것으로 보아 얻고, 이 항목은 근계의 내적으로 옮겨 얻는다. 예시 '부분공간 퀴버'의 n ≤ 3 과 n = 4 의 경우는 10절 머리말에 적혀 있다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.3, p.78–80; Problem 5.4 (b), p.80; Definition 5.13, p.87"
    checked: original
    note: "출처는 연결 그래프의 이웃 행렬 R 로 만든 2I − R 가 양의 정부호인 것을 딘킨 도형의 정의로 삼고, 그런 도형이 A, D, E 의 것뿐임을 문제로 낸다. 이 항목은 표로 정의하고 양의 정부호성을 증명하므로 정의와 정리의 자리가 출처와 바뀌어 있다. Definition 5.13 의 근은 이 형식의 값이 2 인 0 아닌 정수 벡터이고, 티츠 형식으로는 값이 1 인 벡터이다. Problem 5.4 (b)는 유리수 좌표에서의 값으로부터 형식이 양의 정부호라는 것을 얻게 하는 문제이고, 확인 질문 '티츠 형식이 0이 아닌 정수 벡터에서 양수이면, 실수 벡터에서도 양수일까요?'가 같은 물음이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
연결 퀴버, 단순 퀴버와 그 바탕 그래프 $G_Q$, 화살표의 방향만 바꾼 퀴버는 [[quiver|퀴버]]의 것이고, $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]], 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로와 비순환 퀴버]], $(x, y)_Q$와 $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]], 꼭짓점의 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$은 꼭짓점 집합이 $\{1, \dots, \ell\}$인 [[graphs-without-euclidean-subgraphs|유클리드 그래프가 없는 연결 그래프의 분류]]의 그래프이다.

**딘킨 퀴버.** 단순 퀴버 $Q$의 바탕 그래프 $G_Q$가 $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_\ell$ 가운데 하나인 $\mathrm{X}_\ell$과 동형일 때 $Q$를 **딘킨 퀴버**(Dynkin quiver)라 하고, $\mathrm{X}_\ell$을 $Q$의 **형**이라 한다. $\ell$은 $Q$의 꼭짓점의 개수이다. 아래 (1)에 의해 형은 하나로 정해진다.

**번호와 근계.** $Q$가 $\mathrm{X}_\ell$형 딘킨 퀴버라 하자. $\mathrm{X}_\ell$에서 $G_Q$로의 [[graph-isomorphism|동형사상]] $\nu : \{1, \dots, \ell\} \to Q_0$을 $Q$의 **번호**라 한다. $\Phi(\mathrm{X}_\ell)$은 [[classical-root-systems|고전형 근계]]와 [[exceptional-root-systems|예외형 근계와 분류의 완성]]에서 만든 [[root-system|근계]]이고, $\alpha_1, \dots, \alpha_\ell$은 거기에 적은 번호 붙인 [[base-of-a-root-system|밑]]이다. $\langle \cdot, \cdot \rangle$은 그 근계가 놓인 공간 $E$의 내적(표준내적)이고, $s_{\alpha_k} : E \to E$는 $\alpha_k$가 정하는 반사이다. 번호 $\nu$에 대하여
$$
\varphi(x) = x_{\nu(1)}\alpha_1 + \cdots + x_{\nu(\ell)}\alpha_\ell
$$
로 함수 $\varphi : \mathbb{Z}^{Q_0} \to E$를 정한다.

다음이 성립한다.

1. (모양) $Q$가 딘킨 퀴버이면 $Q$의 형은 하나뿐이고, $G_Q$는 나무이며, $Q$는 연결 퀴버이고 비순환 퀴버이다. $Q$에서 화살표의 방향만 바꾼 퀴버도 같은 형의 딘킨 퀴버이고 번호도 같다.
2. (근계의 말로 읽기) $Q$가 딘킨 퀴버이고 $\nu$가 번호라 하자. $x, y \in \mathbb{Z}^{Q_0}$이고 $1 \le k \le \ell$이다.
   - (i) $\varphi$는 단사이고 $\varphi(x + y) = \varphi(x) + \varphi(y)$, $\varphi(e_{\nu(k)}) = \alpha_k$이다.
   - (ii) $(x, y)_Q = \langle \varphi(x), \varphi(y) \rangle$이고 $q_Q(x) = \tfrac{1}{2}\langle \varphi(x), \varphi(x) \rangle$이다.
   - (iii) $\varphi(s_{\nu(k)}(x)) = s_{\alpha_k}(\varphi(x))$이다.
3. (양의 정부호성) $Q$가 딘킨 퀴버이면 $0$이 아닌 모든 $x \in \mathbb{Z}^{Q_0}$에서 $q_Q(x) > 0$이다.
4. (판정) $Q$가 연결 퀴버라 하자. $Q$가 딘킨 퀴버가 아니면 $x \ge 0$, $x \ne 0$이고 $q_Q(x) \le 0$인 $x \in \mathbb{Z}^{Q_0}$이 있다. 따라서 $0$이 아닌 모든 $x \in \mathbb{Z}^{Q_0}$에서 $q_Q(x) > 0$인 것은 정확히 $Q$가 딘킨 퀴버일 때이다.
5. (그래프의 판정) 연결 그래프 $G$가 $\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ 가운데 하나와 동형인 것은 정확히 $G$가 [[euclidean-graphs|유클리드 그래프]]를 부분그래프로 갖지 않을 때이다.
:::

:::english
Connected quivers, simple quivers and their underlying graphs $G_Q$, and quivers obtained by only changing directions of arrows are as in the entry on quivers; $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$, acyclic quivers, $(x, y)_Q$, $q_Q$ and the reflections $s_i$ at vertices are as in the corresponding entries. $\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathrm{D}_\ell$ ($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ are the graphs with vertex set $\{1, \dots, \ell\}$ from the classification of connected graphs without Euclidean subgraphs.

**Dynkin quivers.** A simple quiver $Q$ whose underlying graph $G_Q$ is isomorphic to one of these graphs $\mathrm{X}_\ell$ is called a **Dynkin quiver**, and $\mathrm{X}_\ell$ is its **type**. The number of vertices is $\ell$. By (1) the type is unique.

**Numberings and root systems.** Let $Q$ be a Dynkin quiver of type $\mathrm{X}_\ell$. An isomorphism $\nu : \{1, \dots, \ell\} \to Q_0$ from $\mathrm{X}_\ell$ to $G_Q$ is called a **numbering** of $Q$. Let $\Phi(\mathrm{X}_\ell)$ be the root system constructed in the entries on classical and exceptional root systems, with the numbered base $\alpha_1, \dots, \alpha_\ell$ given there, let $\langle \cdot, \cdot \rangle$ be the (standard) inner product of the ambient space $E$, and let $s_{\alpha_k} : E \to E$ be the reflection in $\alpha_k$. For a numbering $\nu$ define $\varphi : \mathbb{Z}^{Q_0} \to E$ by
$$
\varphi(x) = x_{\nu(1)}\alpha_1 + \cdots + x_{\nu(\ell)}\alpha_\ell .
$$

1. (Shape) If $Q$ is a Dynkin quiver, its type is unique, $G_Q$ is a tree, and $Q$ is connected and acyclic. A quiver obtained from $Q$ by only changing directions of arrows is a Dynkin quiver of the same type with the same numberings.
2. (Translation to root systems) Let $Q$ be a Dynkin quiver with numbering $\nu$, let $x, y \in \mathbb{Z}^{Q_0}$ and $1 \le k \le \ell$.
   - (i) $\varphi$ is injective, $\varphi(x + y) = \varphi(x) + \varphi(y)$ and $\varphi(e_{\nu(k)}) = \alpha_k$.
   - (ii) $(x, y)_Q = \langle \varphi(x), \varphi(y) \rangle$ and $q_Q(x) = \tfrac{1}{2}\langle \varphi(x), \varphi(x) \rangle$.
   - (iii) $\varphi(s_{\nu(k)}(x)) = s_{\alpha_k}(\varphi(x))$.
3. (Positive definiteness) If $Q$ is a Dynkin quiver, then $q_Q(x) > 0$ for every nonzero $x \in \mathbb{Z}^{Q_0}$.
4. (Criterion) Let $Q$ be a connected quiver. If $Q$ is not a Dynkin quiver, there is $x \in \mathbb{Z}^{Q_0}$ with $x \ge 0$, $x \ne 0$ and $q_Q(x) \le 0$. Hence $q_Q(x) > 0$ for every nonzero $x \in \mathbb{Z}^{Q_0}$ if and only if $Q$ is a Dynkin quiver.
5. (Criterion for graphs) A connected graph $G$ is isomorphic to one of $\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathrm{D}_\ell$ ($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ if and only if $G$ has no Euclidean graph as a subgraph.
:::

## 직관

딘킨 도형은 근계에서 단순근 사이의 각을 적은 그림이었습니다. 변이 없으면 두 단순근이 직교하고, 겹수가 $1$인 변이 있으면 길이가 같고 $120^\circ$를 이룹니다. 단순근의 길이의 제곱을 $2$로 맞추면 내적은 자기 자신과 $2$, 이어진 것과 $-1$, 나머지와 $0$입니다. 퀴버의 대칭 형식도 단위벡터에서 똑같은 값을 갖습니다.

그래서 꼭짓점의 단위벡터를 단순근으로 바꾸어 읽으면 티츠 형식은 벡터의 길이의 제곱의 절반이 됩니다. $0$이 아닌 벡터의 길이는 양수이므로 (3)은 따로 계산할 것이 없습니다. 꼭짓점의 반사도 단순근에 수직인 초평면에 관한 반사가 됩니다.

거꾸로 딘킨 퀴버가 아니면 반드시 걸리는 곳이 있습니다. 고리가 있거나, 두 꼭짓점 사이에 화살표가 둘 이상이거나, 유클리드 그래프가 안에 들어 있습니다. 어느 경우든 그 자리에 양의 정수를 몇 개 놓아 티츠 형식의 값을 $0$ 이하로 만들 수 있습니다. 그 밖에 화살표가 더 있어도 음이 아닌 벡터에서는 값이 커지지 않습니다.

## 증명

:::idea
단위벡터끼리의 $(e_i, e_j)_Q$와 단순근끼리의 내적이 같다는 것을 카르탕 행렬로 확인하면 (2)가 나오고 (3)은 내적의 양의 정부호성이다. (4)는 고리, 여러 화살표, 유클리드 부분그래프의 세 경우에 값이 $0$ 이하인 벡터를 적는다.
:::

:::hint
$\Phi(\mathrm{X}_\ell)$의 근은 모두 $\langle \alpha, \alpha \rangle = 2$이다. 그러면 카르탕 행렬의 성분은 $c_{ij} = \langle \alpha_i, \alpha_j \rangle$이다.
:::

:::hint
$Q$가 단순 퀴버이지만 딘킨 퀴버가 아니면 $G_Q$에 유클리드 부분그래프 $H$가 있다. $\delta$를 $H$ 밖에서 $0$으로 늘려 보아라.
:::

:::proof
**(1)의 증명.** $\mathrm{A}_\ell$에서는 $1, 2, \dots, \ell$이 변으로 차례로 이어진다. $\mathrm{D}_\ell$에서는 $1, \dots, \ell - 1$이 차례로 이어지고 $\ell$이 $\ell - 2$에 이어진다. $\mathrm{E}_\ell$에서는 $3, \dots, \ell$이 차례로 이어지고 $1$은 $3$에, $2$는 $4$에 이어진다. 따라서 셋 다 연결 그래프이다. 변의 개수는 차례로 $\ell - 1$, $(\ell - 2) + 1$, $2 + (\ell - 3)$으로 모두 $\ell - 1$이므로 [[characterizations-of-trees|나무의 판정]]의 (ii)에 의해 나무이다. 나무와 동형인 그래프는 나무이므로([[tree|나무와 숲]]의 (2)) $G_Q$는 나무이고, $Q$는 연결 퀴버이다. 나무는 숲이므로 [[path-in-a-quiver|퀴버의 경로와 비순환 퀴버]]의 (6)에 의해 $Q$는 비순환 퀴버이다. 이제 $\mathrm{X}_\ell$과 $\mathrm{Y}_m$이 둘 다 $G_Q$와 동형이면 서로 동형이다. 표의 이 도형들은 겹수가 모두 $1$이고 화살표가 없으므로 그래프의 동형사상은 도형의 동형사상이고, [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 (2)에 의해 $\mathrm{X}_\ell = \mathrm{Y}_m$이다. [[quiver|퀴버]]의 (1)에 의해 방향만 바꾼 퀴버도 단순 퀴버이고 바탕 그래프가 같으므로 마지막 문장이 성립한다.

**(2)의 증명.** (i) $\varphi(x + y) = \varphi(x) + \varphi(y)$와 $\varphi(e_{\nu(k)}) = \alpha_k$는 정의에서 나온다. $\alpha_1, \dots, \alpha_\ell$은 [[linear-independence|일차독립]]이므로 $\varphi(x) = \varphi(y)$이면 모든 $k$에서 $x_{\nu(k)} = y_{\nu(k)}$이고, $\nu$가 전단사이므로 $x = y$이다.

(ii) 먼저 모든 $\alpha \in \Phi(\mathrm{X}_\ell)$에서 $\langle \alpha, \alpha \rangle = 2$이다. $\Phi(\mathrm{A}_\ell)$의 원소는 $e_i - e_j$($i \ne j$), $\Phi(\mathrm{D}_\ell)$의 원소는 $\pm e_i \pm e_j$($i < j$)이고(여기서 $e_i$는 표준기저이다), $\Phi(\mathrm{E}_\ell)$은 $\Phi(\mathrm{E}_8) = \{x \in Q_8 : \langle x, x \rangle = 2\}$의 부분집합이기 때문이다. 따라서 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 카르탕 행렬의 성분은
$$
c_{jk} = \frac{2\langle \alpha_j, \alpha_k \rangle}{\langle \alpha_j, \alpha_j \rangle} = \langle \alpha_j, \alpha_k \rangle
$$
이다. [[classical-root-systems|고전형 근계]]의 (3)의 (i)과 [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (1)–(3)에 의해 이 번호 붙인 밑의 딘킨 도형은 표의 도형 $\mathrm{X}_\ell$이고 그 변의 겹수는 모두 $1$이다. 그러므로 카르탕 행렬과 딘킨 도형의 (2)에 의해 $j \ne k$일 때 $\langle \alpha_j, \alpha_k \rangle$는 $\{j, k\}$가 $\mathrm{X}_\ell$의 변이면 $-1$, 아니면 $0$이다. 한편 $Q$는 단순 퀴버이므로 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (3)의 (ii)에 의해 $(e_{\nu(k)}, e_{\nu(k)})_Q = 2$이고, $j \ne k$이면 $(e_{\nu(j)}, e_{\nu(k)})_Q$는 $\{\nu(j), \nu(k)\}$가 $G_Q$의 변이면 $-1$, 아니면 $0$이다. $\nu$가 동형사상이므로 모든 $j, k$에서
$$
(e_{\nu(j)}, e_{\nu(k)})_Q = \langle \alpha_j, \alpha_k \rangle
$$
이다. 오일러 형식과 티츠 형식의 (3)의 (iv)를 두 번 쓰면 $(x, y)_Q$는 $x_{\nu(j)}y_{\nu(k)}(e_{\nu(j)}, e_{\nu(k)})_Q$를 모든 $j, k$에 대하여 더한 것이고, [[inner-product-space|내적과 내적공간]]의 (3)의 (ii)에 의해 $\langle \varphi(x), \varphi(y) \rangle$는 $x_{\nu(j)}y_{\nu(k)}\langle \alpha_j, \alpha_k \rangle$를 모든 $j, k$에 대하여 더한 것이다. 따라서 첫째 식이 성립하고, $2q_Q(x) = (x, x)_Q$에서 둘째 식이 나온다.

(iii) $i = \nu(k)$라 하자. $\langle \alpha_k, \alpha_k \rangle = 2$이므로 $s_{\alpha_k}(v) = v - \langle v, \alpha_k \rangle\alpha_k$이다. (i)과 (ii)에 의해
$$
\begin{aligned}
\varphi(s_i(x)) &= \varphi(x) - (x, e_i)_Q\,\varphi(e_i) \\
&= \varphi(x) - \langle \varphi(x), \alpha_k \rangle\,\alpha_k \\
&= s_{\alpha_k}(\varphi(x))
\end{aligned}
$$
이다.

**(3)의 증명.** $x \ne 0$이면 $\varphi$가 단사이고 $\varphi(0) = 0$이므로 $\varphi(x) \ne 0$이다. 내적의 양의 정부호성에 의해 $q_Q(x) = \tfrac{1}{2}\langle \varphi(x), \varphi(x) \rangle > 0$이다.

**(4)의 증명.** 먼저 다음을 보인다.

(가) $Q$가 단순 퀴버이고 $G_Q$가 유클리드 그래프 $H$를 부분그래프로 가지면, $x \ge 0$, $x \ne 0$, $q_Q(x) \le 0$인 $x$가 있다.

[[quiver|퀴버]]의 (2)의 (iii)에 의해 $G_{Q'} = H$인 $Q$의 부분 퀴버 $Q'$이 있고, 그 항목의 (2)의 (ii)에 의해 $Q'$은 단순 퀴버이다. [[euclidean-graphs|유클리드 그래프와 δ 벡터]]의 (2)의 (i)에 의해 모든 값이 $1$ 이상인 $\delta \in \mathbb{Z}^{Q'_0}$이 있어 $q_{Q'}(\delta) = 0$이다. $Q'_0$ 밖에서 값이 $0$이 되게 $\delta$를 늘린 것을 $x$라 하면 $x \ge 0$, $x \ne 0$이고, [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (5)의 (ii)에 의해 $q_Q(x) \le q_{Q'}(\delta) = 0$이다.

이제 연결 퀴버 $Q$가 딘킨 퀴버가 아니라 하자. $m_{ij}$는 오일러 형식과 티츠 형식의 것이고, 아래의 두 값은 그 항목의 (3)의 (ii)에서 나온다.

- 고리가 있는 꼭짓점 $i$가 있으면 $q_Q(e_i) = 1 - m_{ii} \le 0$이다.
- $m_{ij} \ge 2$인 서로 다른 $i$, $j$가 있으면 $q_Q(e_i + e_j) = 2 - m_{ii} - m_{jj} - m_{ij} \le 0$이다.
- 둘 다 아니면 $Q$는 단순 퀴버이다. $G_Q$는 연결 그래프이고 $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_\ell$의 어느 것과도 동형이 아니므로, [[graphs-without-euclidean-subgraphs|유클리드 그래프가 없는 연결 그래프의 분류]]의 (2)에 의해 유클리드 그래프를 부분그래프로 갖는다. (가)에 의해 원하는 $x$가 있다.

이로써 첫 문장이 성립하고, (3)과 합치면 둘째 문장이다.

**(5)의 증명.** $G$가 유클리드 그래프를 부분그래프로 갖지 않으면 유클리드 그래프가 없는 연결 그래프의 분류의 (2)에 의해 목록의 하나와 동형이다. 거꾸로 $G$가 목록의 하나와 동형이라 하자. $G$의 변마다 방향을 하나씩 정하면 $G_Q = G$인 단순 퀴버 $Q$를 얻고([[quiver|퀴버]]의 (4)), $Q$는 딘킨 퀴버이다. $G$가 유클리드 그래프를 부분그래프로 가지면 (가)에 의해 $q_Q(x) \le 0$인 $x \ne 0$이 있어 (3)에 모순이다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 한 줄 퀴버]
바탕 그래프가 $\mathrm{A}_3$인 퀴버에서는 방향과 관계없이
$$
\begin{aligned}
q_Q(x) &= x_1^2 + x_2^2 + x_3^2 \\
&\qquad - x_1x_2 - x_2x_3
\end{aligned}
$$
입니다. $2q_Q(x) = x_1^2 + (x_1 - x_2)^2 + (x_2 - x_3)^2 + x_3^2$이므로 $x \ne 0$이면 양수입니다. 근계 쪽에서 $\varphi(x) = x_1(e_1 - e_2) + x_2(e_2 - e_3) + x_3(e_3 - e_4)$의 좌표는 $x_1$, $x_2 - x_1$, $x_3 - x_2$, $-x_3$이고, 그 제곱의 합이 바로 이 식입니다.
:::

:::example[부분공간 퀴버]
$n$-부분공간 퀴버의 바탕 그래프는 가운데 하나에 $n$개가 붙은 나무입니다. $n = 1, 2, 3$이면 차례로 $\mathrm{A}_2$, $\mathrm{A}_3$, $\mathrm{D}_4$형 딘킨 퀴버입니다. $n \ge 4$이면 딘킨 퀴버가 아닙니다. 바깥의 넷에 $1$, 가운데에 $2$를 놓고 나머지에 $0$을 놓으면 $q_Q(x) = 4 + 4 - 8 = 0$입니다.
:::

:::counterexample[연결되지 않은 퀴버]
꼭짓점이 둘이고 화살표가 없는 퀴버에서는 $q_Q(x) = x_1^2 + x_2^2$이므로 $x \ne 0$이면 양수입니다. 그러나 이 퀴버는 연결 퀴버가 아니어서 딘킨 퀴버가 아닙니다. (4)의 둘째 문장에서 연결이라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[크로네커 퀴버는 왜 딘킨 퀴버가 아닐까요? 이음 그래프는 변 하나인데요.]
딘킨 퀴버는 단순 퀴버여야 하는데 크로네커 퀴버에는 같은 두 꼭짓점 사이에 화살표가 둘 있습니다. 이음 그래프는 화살표의 개수를 잊으므로 그것만 보아서는 안 됩니다. 실제로 $q_Q(e_1 + e_2) = 2 - 2 = 0$이어서 티츠 형식은 양의 정부호가 아닙니다.
:::

:::check[티츠 형식이 0이 아닌 정수 벡터에서 양수이면, 실수 벡터에서도 양수일까요?]
연결 퀴버이면 그렇습니다. (4)에 의해 $Q$는 딘킨 퀴버이고, $\varphi$의 식은 실수 좌표에도 그대로 쓸 수 있습니다. 단순근이 일차독립이므로 $0$이 아닌 실수 벡터는 $0$이 아닌 벡터로 가고, 값은 그 길이의 제곱의 절반입니다.
:::

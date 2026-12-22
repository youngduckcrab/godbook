---
title: 단체 호몰로지의 위상 불변성
title_en: Topological Invariance of Simplicial Homology
aliases: [위상 불변성, 호몰로지의 위상 불변성, 호모토피 동치와 호몰로지, topological invariance of homology groups, homology of homotopy equivalent complexes]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N05", "55U10"]
level: undergrad
summary: 두 단체 복합체의 실현이 위상동형이거나 호모토피 동치이면 두 복합체의 호몰로지 가군은 모든 차원과 모든 계수환에서 동형이다. 따라서 베티 수, 꼬임 계수, 오일러 지표, 연결 성분의 개수도 같고, 실현이 축약가능한 복합체는 비순환이다. 한 공간을 다르게 나누어도 호몰로지가 같다는 것이 여기서 나온다.
requires: [subset, function, inverse-function, topological-space, continuous-map, homeomorphism, module, module-homomorphism, euclidean-domain, torsion-free-finitely-generated-module-is-free, abstract-simplicial-complex, simplicial-complex-examples, graph-of-a-simplicial-complex, components-of-a-graph, simplicial-homology, zeroth-homology-and-components, augmentation-and-reduced-homology, betti-numbers-and-torsion-coefficients, euler-characteristic-of-a-complex, euler-poincare-formula, functoriality-of-simplicial-homology, six-vertex-projective-plane-complex, seven-vertex-torus-complex, geometric-realization, realization-of-a-simplicial-map, realization-of-a-simplex-is-contractible, barycentric-subdivision-examples, iterated-barycentric-subdivision, homotopy-of-maps, homotopy-equivalence, contractible-space, induced-homomorphism-of-a-continuous-map, functoriality-for-continuous-maps, homotopy-invariance-of-homology]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance, 머리 문단, p. 64 (postol.txt:3252–3264); Theorem 4.1.23, p. 65 (postol.txt:3313–3316); Definition 4.1.28, 4.1.29, Example 4.1.7, Theorem 4.1.26, p. 66 (postol.txt:3339–3357); 4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Definition 4.1.33 과 Theorem 4.1.36, p. 69 (postol.txt:3513–3528)"
    checked: original
    note: "출처 Theorem 4.1.23 은 위상동형사상이 유도하는 h∗ 가 동형사상이라는 것, Theorem 4.1.26 은 호모토피 동치사상이 유도하는 h∗ 가 동형사상이라는 것과 |K| 가 축약가능하면 K 가 비순환이라는 것이다. 뒤의 정리는 Theorem 4.1.24 에서 바로 나온다고 적는다. (1), (2), (5)가 이 두 정리이다. Definition 4.1.28 은 호모토피 동치의 조건을 등식 gf = i_X, f g = i_Y 로 적는데, 이 항목은 homotopy-equivalence 의 정의대로 두 합성이 항등함수와 호모토픽하다는 조건을 쓴다. 머리 문단은 호몰로지 군이 같다고 해서 두 공간이 위상동형인 것은 아니라고 적는다. 반례 '호몰로지가 같지만 위상동형이 아닌 두 실현'이 그 예이다. Example 4.1.7 은 단위 공이 축약가능하지만 원점 하나와 위상동형이 아니라는 것이고, 이 반례의 선분과 한 점은 그 1차원의 경우와 같은 꼴이다. p. 69 는 오일러 지표를 정의하고 위상 불변량이라고 부르며, 베티 수의 교대합과 같다는 정리와 원환면의 오일러 지표가 0 이라는 것을 적는다. (3)의 (iii), 예시 '원환면을 삼각형으로 나눌 때의 개수'가 이것과 관계있다."
  - ref: ivanov-alexander-sperner
    loc: "6. Homology groups and their topological invariance 절, The topological invariance theorem for homology groups, p. 27–28 (ivanov.txt:1205–1279)"
    checked: original
    note: "출처는 원소가 2개인 체를 계수로 하고, ‖S‖ 와 ‖Q‖ 가 위상동형이면 모든 m 에서 H_m(S) 와 H_m(Q) 가 동형이라는 것을 증명한다. (2)에서 두 실현이 위상동형이고 R 가 그 체인 경우이다. 출처의 증명은 위상동형사상과 그 역함수의 단체 근사를 번갈아 합성하는 것이고, 유도하는 준동형을 먼저 정의하지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 연결된 복합체와 그래프 $G_K$는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것, 그래프의 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$와 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 베티 수 $b_p(K; D)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이고, 오일러 지표는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. 위상동형과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이고, 호모토피 동치사상, 호모토피 역사상, 호모토피 동치는 [[homotopy-equivalence|호모토피 동치]]의 것, 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. $H_p^{K,L}(\varphi)$와 $\tilde{H}_p^{K,L}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다. 아래에서 $K$, $L$은 단체 복합체이다.

위상동형인 두 공간은 호모토피 동치이다(호모토피 동치의 (1)). 그러므로 아래에서 호모토피 동치를 가정한 것은 모두 위상동형인 경우에도 성립한다.

1. (호모토피 동치사상) $\varphi : X_K \to X_L$이 호모토피 동치사상이고 $\psi : X_L \to X_K$가 그 호모토피 역사상이라 하자. 모든 정수 $p$에서 $H_p^{K,L}(\varphi)$는 동형사상이고 그 역함수는 $H_p^{L,K}(\psi)$이다. $K \ne \emptyset$이면 $\tilde{H}_p^{K,L}(\varphi)$도 동형사상이고 그 역함수는 $\tilde{H}_p^{L,K}(\psi)$이다.
2. (위상 불변성) $X_K$와 $X_L$이 호모토피 동치라 하자.
   - (i) 모든 정수 $p$와 모든 $R$에서 $H_p(K; R) \cong H_p(L; R)$이다.
   - (ii) $K = \emptyset$인 것은 정확히 $L = \emptyset$일 때이다. $K \ne \emptyset$이면 모든 정수 $p$와 모든 $R$에서 $\tilde{H}_p(K; R) \cong \tilde{H}_p(L; R)$이다. 따라서 $K$가 $R$ 계수로 비순환인 것은 정확히 $L$이 $R$ 계수로 비순환일 때이다.
3. (같은 수) $X_K$와 $X_L$이 호모토피 동치라 하자.
   - (i) $D$가 [[euclidean-domain|유클리드 정역]]이면 모든 정수 $p$에서 $b_p(K; D) = b_p(L; D)$이다.
   - (ii) 모든 정수 $p$에서 $K$의 차원 $p$의 꼬임 계수의 열과 $L$의 차원 $p$의 꼬임 계수의 열은 같다.
   - (iii) $K$의 오일러 지표와 $L$의 오일러 지표는 같다.
   - (iv) $K \ne \emptyset$이면 $G_K$의 연결 성분의 개수와 $G_L$의 연결 성분의 개수는 같다. 특히 $K$가 연결된 복합체인 것은 정확히 $L$이 연결된 복합체일 때이다.
4. (한 공간을 나누는 두 방법) $X$가 [[topological-space|위상공간]]이고 $X_K$와 $X_L$이 둘 다 $X$와 호모토피 동치이면 $X_K$와 $X_L$은 호모토피 동치이고, (2)와 (3)이 성립한다. 특히 $X_K \simeq X$이고 $X_L \simeq X$이면 그렇다.
5. (축약가능한 실현) $X_K$가 축약가능하면 $K$는 모든 $R$에서 $R$ 계수로 비순환이다.
6. (구별하기) 어떤 정수 $p$와 어떤 $R$에서 $H_p(K; R)$와 $H_p(L; R)$가 동형이 아니면, $X_K$와 $X_L$은 호모토피 동치가 아니고 위상동형도 아니다. 어떤 $R$에서 $K$가 $R$ 계수로 비순환이 아니면 $X_K$는 축약가능하지 않다.
:::

:::english
Let $K$, $L$ be simplicial complexes and $R$ a commutative ring with identity. Homeomorphic spaces are homotopy equivalent, so everything below that assumes homotopy equivalence holds in particular for homeomorphic spaces.

1. (Homotopy equivalences) Let $\varphi : X_K \to X_L$ be a homotopy equivalence with homotopy inverse $\psi : X_L \to X_K$. For every integer $p$, $H_p^{K,L}(\varphi)$ is an isomorphism with inverse $H_p^{L,K}(\psi)$. If $K \ne \emptyset$, then $\tilde{H}_p^{K,L}(\varphi)$ is also an isomorphism, with inverse $\tilde{H}_p^{L,K}(\psi)$.
2. (Topological invariance) Let $X_K$ and $X_L$ be homotopy equivalent. (i) $H_p(K; R) \cong H_p(L; R)$ for every integer $p$ and every $R$. (ii) $K = \emptyset$ exactly when $L = \emptyset$. If $K \ne \emptyset$, then $\tilde{H}_p(K; R) \cong \tilde{H}_p(L; R)$ for every integer $p$ and every $R$. Hence $K$ is acyclic over $R$ exactly when $L$ is acyclic over $R$.
3. (Equal numbers) Let $X_K$ and $X_L$ be homotopy equivalent. (i) If $D$ is a Euclidean domain, then $b_p(K; D) = b_p(L; D)$ for every integer $p$. (ii) For every integer $p$ the sequences of torsion coefficients of $K$ and $L$ in dimension $p$ are the same. (iii) $K$ and $L$ have the same Euler characteristic. (iv) If $K \ne \emptyset$, then $G_K$ and $G_L$ have the same number of connected components. In particular $K$ is a connected complex exactly when $L$ is.
4. (Two ways of dividing one space) If $X$ is a topological space and both $X_K$ and $X_L$ are homotopy equivalent to $X$, then $X_K$ and $X_L$ are homotopy equivalent, and (2) and (3) hold. In particular this is so if $X_K \simeq X$ and $X_L \simeq X$.
5. (Contractible realizations) If $X_K$ is contractible, then $K$ is acyclic over every $R$.
6. (Telling spaces apart) If for some integer $p$ and some $R$ the modules $H_p(K; R)$ and $H_p(L; R)$ are not isomorphic, then $X_K$ and $X_L$ are not homotopy equivalent, and not homeomorphic. If $K$ is not acyclic over $R$ for some $R$, then $X_K$ is not contractible.
:::

## 직관

호몰로지는 공간이 아니라 복합체에서 정의했습니다. 단체의 목록을 적고, 사슬을 만들고, 경계를 계산했습니다. 그런데 같은 공간을 삼각형으로 나누는 방법은 여럿입니다. 사면체의 겉면과 팔면체의 겉면은 둘 다 구면을 나눈 것으로 볼 수 있지만 꼭짓점, 변, 삼각형의 개수가 모두 다릅니다. 계산한 호몰로지가 나누는 방법에 따라 달라진다면 공간의 성질이라고 부를 수 없습니다.

이 정리는 그런 일이 없다고 말합니다. 단체의 개수는 나누는 방법에 따라 달라져도, 호몰로지와 거기서 읽는 베티 수, 꼬임 계수, 오일러 지표는 실현의 위상만으로 정해집니다. 위상동형보다 약한 호모토피 동치로도 충분합니다. 앞 항목들에서 연속함수에 준동형을 대응시키고 합성과 호모토피를 옮길 수 있게 해 두었으므로, 증명은 정의를 옮겨 적는 일입니다.

쓸 때는 방향에 주의합니다. 호몰로지가 다르면 실현도 다르다고 할 수 있습니다((6)). 호몰로지가 같다는 것에서 실현이 위상동형이라고 할 수는 없습니다.

## 증명

:::idea
호모토피 동치사상과 그 역사상의 두 합성은 항등함수와 호모토픽하다. [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]과 [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]을 쓰면 유도하는 두 준동형의 두 합성이 항등함수가 된다. 수들이 같다는 것은 그 수들이 호몰로지 가군의 동형류에서 읽는 것이기 때문이다.
:::

:::hint
$\psi \circ \varphi$가 $X_K$의 항등함수와 호모토픽하면 $H_p^{L,K}(\psi) \circ H_p^{K,L}(\varphi)$는 무엇입니까?
:::

:::hint
오일러 지표는 단체의 개수로 정의했지만, 베티 수의 교대합으로도 쓸 수 있습니다. 두 복합체의 차원이 달라도 같은 데까지 더하면 됩니다.
:::

:::proof
**(1)의 증명.** $\psi \circ \varphi$는 $X_K$의 항등함수와, $\varphi \circ \psi$는 $X_L$의 항등함수와 호모토픽하다. 연속함수의 합성과 유도하는 준동형의 (1), 유도하는 준동형의 호모토피 불변성의 (2), 다시 연속함수의 합성과 유도하는 준동형의 (2)를 차례로 쓰면
$$
\begin{aligned}
&H_p^{L,K}(\psi) \circ H_p^{K,L}(\varphi) \\
&\quad = H_p^{K,K}(\psi \circ \varphi) \\
&\quad = H_p^{K,K}(i_{X_K}) = i_{H_p(K; R)}
\end{aligned}
$$
이다. 여기서 $i_A$는 $A$의 항등함수이다. 같은 방법으로 $H_p^{K,L}(\varphi) \circ H_p^{L,K}(\psi) = i_{H_p(L; R)}$이다. 가군 준동형과 동형사상의 (4)의 (ii)에 의해 $H_p^{K,L}(\varphi)$는 동형사상이고 그 역함수는 $H_p^{L,K}(\psi)$이다. $K \ne \emptyset$이면 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (6)의 (ii)에 의해 $L \ne \emptyset$이고, 연속함수의 합성과 유도하는 준동형의 (6)과 호모토피 불변성의 (2)의 둘째 문장에 의해 같은 계산이 축약 호몰로지에서도 된다.

**(2)의 증명.** 호모토피 동치사상 $\varphi : X_K \to X_L$과 그 호모토피 역사상을 잡아 (1)을 쓰면 (i)과 (ii)의 둘째 문장을 얻는다. $K = \emptyset$인 것은 정확히 $X_K = \emptyset$일 때이고($v \in V(K)$이면 기하적 실현의 (2)의 (iv)에 의해 $e_{K,v} \in X_K$이다) $L$도 같으므로, 첫 문장은 호모토피 동치의 (5)이다. 비순환은 빈 복합체가 아니고 모든 축약 호몰로지가 영가군이라는 뜻이고, 영가군과 동형인 가군은 영가군이므로 마지막 문장이 따른다.

**(3)의 증명.** (i) $b_p(K; D)$는 $H_p(K; D)$의 자유 계수이다. (2)의 (i)에 의해 $H_p(K; D) \cong H_p(L; D)$이고, [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 동형인 유한생성 가군의 자유 계수는 같다.

(ii) (2)의 (i)에서 $R = \mathbb{Z}$로 두고 베티 수와 꼬임 계수의 (4)를 쓴다.

(iii) $|V(K)|$와 $|V(L)|$ 가운데 작지 않은 것을 $n$이라 하고 $m = n - 1$로 둔다. $m \ge -1$이다. $p > m$이면 $p + 1 > n$이므로 $K$와 $L$에는 원소가 $p + 1$개인 단체가 없다. [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (1)과 (3)에 의해 $K$와 $L$의 오일러 지표는 각각
$$
\begin{gathered}
\sum_{p=0}^{m} (-1)^p\, b_p(K), \\
\sum_{p=0}^{m} (-1)^p\, b_p(L)
\end{gathered}
$$
이고, (i)에서 $D = \mathbb{Z}$로 두면 두 합은 항마다 같다.

(iv) (2)의 (ii)에 의해 $L \ne \emptyset$이다. [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (7)에 의해 $G_K$와 $G_L$의 연결 성분의 개수는 각각 $H_0(K)$와 $H_0(L)$의 자유 계수, 곧 $b_0(K)$와 $b_0(L)$이고, (i)에 의해 둘은 같다. 단체 복합체의 그래프와 연결의 (4)의 (i)에 의해 $K$가 연결된 복합체인 것은 $K \ne \emptyset$이고 연결 성분이 정확히 하나일 때이므로 마지막 문장이 따른다($K = \emptyset$이면 $L = \emptyset$이고 둘 다 연결된 복합체가 아니다).

**(4)의 증명.** 호모토피 동치의 (2)의 (ii)와 (iii)에 의해 $X_K$와 $X_L$은 호모토피 동치이다. 마지막 문장은 위상동형인 두 공간이 호모토피 동치라는 것이다.

**(5)의 증명.** $L$을 점 복합체 $\{\{0\}\}$이라 하면 $X_L$은 한 점 공간이다. 축약가능한 공간의 (3)에 의해 $X_K$와 $X_L$은 호모토피 동치이다. 첨가 사상과 축약 호몰로지의 (5)에 의해 $L$은 모든 $R$에서 $R$ 계수로 비순환이므로 (2)의 (ii)에 의해 $K$도 그렇다.

**(6)의 증명.** 앞 문장은 (2)의 (i)의 대우이고, 위상동형이면 호모토피 동치라는 것을 함께 쓴다. 뒤 문장은 (5)의 대우이다.
:::

## 예시와 반례

:::example[삼각형, 사각형, 육각형의 둘레]
[[simplicial-complex-examples|단체 복합체의 예]]의 삼각형의 둘레 $P$와 정사각형의 둘레 $K(C_\square)$, 그리고 $P$를 한 번 세분한 육각형 $\operatorname{Sd} P$([[barycentric-subdivision-examples|무게중심 세분의 예]])는 꼭짓점의 개수가 $3$, $4$, $6$으로 다릅니다. $\beta_P : X_{\operatorname{Sd} P} \to X_P$는 위상동형사상이므로 (2)와 (3)에 의해 $P$와 $\operatorname{Sd} P$의 호몰로지와 오일러 지표는 같습니다. 오일러 지표는 $3 - 3 = 0$과 $6 - 6 = 0$입니다. 정사각형의 둘레의 오일러 지표도 $4 - 4 = 0$입니다. 변 하나의 가운데에 꼭짓점을 하나 더 넣으면 꼭짓점과 변이 하나씩 늘어나므로 두 개수의 차는 그대로입니다.
:::

:::example[원환면을 삼각형으로 나눌 때의 개수]
$T$를 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]라 합시다. $T$의 단체는 꼭짓점 $7$개, 변 $21$개, 삼각형 $14$개이므로 오일러 지표는 $7 - 21 + 14 = 0$입니다. 이제 $L$이 차원이 $2$인 아무 단체 복합체이고 $X_L \simeq X_T$라 합시다. (3)의 (iii)에 의해 $L$의 꼭짓점, 변, 삼각형의 개수 $a$, $b$, $c$는
$$
a - b + c = 0
$$
을 만족합니다. $X_T$를 다시 나누는 방법이 아무리 복잡해도 이 등식은 깨지지 않습니다. 예를 들어 $T$를 한 번 세분하면 꼭짓점은 $7 + 21 + 14 = 42$개, 삼각형은 $14 \cdot 6 = 84$개이고, 등식에서 변은 $126$개입니다.
:::

:::counterexample[호몰로지가 같지만 위상동형이 아닌 두 실현]
$K$를 점 복합체 $\{\{0\}\}$, $L$을 $\{0, 1\}$ 위의 꽉 찬 단체라 합시다. $X_K$는 한 점이고 $X_L$은 선분이므로 둘 사이에는 전단사가 없고, 위상동형이 아닙니다. 그러나 둘 다 축약가능하므로([[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)의 (iii)) 호모토피 동치이고, (2)에 의해 모든 호몰로지가 동형입니다. 호몰로지로는 위상동형까지 가릴 수 없습니다. 차원이 다르다는 것도 호몰로지에는 나타나지 않습니다.
:::

:::counterexample[계수환 하나에서만 비순환인 복합체]
$P$를 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]라 합시다. $P$는 연결된 복합체이고 원소가 $4$개 이상인 단체가 없으며, $\mathbb{R}$에서 $2$가 가역원이므로 그 항목의 (4)의 (iii)에 의해 $H_1(P; \mathbb{R})$와 $H_2(P; \mathbb{R})$는 영가군입니다. 따라서 $P$는 $\mathbb{R}$ 계수로 비순환입니다. 그러나 $H_1(P; \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$는 영가군이 아니므로 (6)에 의해 $X_P$는 축약가능하지 않습니다. (5)의 결론은 모든 $R$에 대한 것이고, 한 계수환에서 비순환이라는 것만으로는 축약가능하다고 할 수 없습니다.
:::

## 확인 질문

:::check[단체의 개수는 불변량인가]
$X_K$와 $X_L$이 위상동형이면 $K$와 $L$의 꼭짓점의 개수는 같습니까? 꼭짓점의 개수에서 변의 개수를 빼고 삼각형의 개수를 더하는 식으로 부호를 번갈아 모두 더한 수는 어떻습니까?

---

꼭짓점의 개수는 같지 않을 수 있습니다. 변 하나와 그것을 반으로 나눈 것은 실현이 위상동형이지만 꼭짓점이 $2$개와 $3$개입니다. 부호를 번갈아 모두 더한 수는 오일러 지표이고 (3)의 (iii)에 의해 같습니다. 앞의 두 복합체에서는 $2 - 1$과 $3 - 2$로 둘 다 $1$입니다.
:::

:::check[꼭짓점의 이름을 바꾼 복합체]
$h : V(K) \to \mathbb{Z}$가 단사이면 $K$와 $h(K)$의 호몰로지가 동형이라는 것을 [[functoriality-of-simplicial-homology|함자성과 동형 불변성]]은 사슬의 계산으로 얻습니다. 이 항목의 (2)로는 어떻게 얻습니까?

---

[[realization-of-a-simplicial-map|단체 사상의 실현]]의 (5)에 의해 $X_K \simeq X_{h(K)}$이므로 (2)의 (i)을 쓰면 됩니다. 동형인 두 복합체의 실현은 위상동형이지만 거꾸로는 아닙니다. $P$와 $\operatorname{Sd} P$처럼 단체의 개수가 다른 복합체도 (2)로 견줄 수 있습니다.
:::

:::check[경로연결이 아닌 실현]
$X_K$와 $X_L$이 호모토피 동치이고 $G_K$의 연결 성분이 $2$개라 합시다. $X_L$은 축약가능할 수 있습니까?

---

없습니다. (3)의 (iv)에 의해 $G_L$의 연결 성분도 $2$개이고, 그러면 $L$은 연결된 복합체가 아니므로 첨가 사상과 축약 호몰로지의 (4)에 의해 $L$은 어떤 $R$에서도 $R$ 계수로 비순환이 아닙니다. (6)에 의해 $X_L$은 축약가능하지 않습니다.
:::

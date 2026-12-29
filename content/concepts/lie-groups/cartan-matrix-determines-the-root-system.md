---
title: 카르탕 행렬은 근계를 정한다
title_en: The Cartan Matrix Determines the Root System
aliases: [카르탕 행렬과 근계의 동형, 딘킨 도형이 같으면 근계가 동형, 카르탕 행렬에서 근을 모두 얻는 법, root system determined by Cartan matrix, isomorphism of root systems and Dynkin diagrams]
kind: theorem
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "두 근계의 번호 붙인 밑이 같은 카르탕 행렬을 가지면, 단순근을 차례로 맞추는 선형사상이 두 근계의 동형사상이다. 그래서 공집합이 아닌 두 근계가 동형인 것은 딘킨 도형이 동형일 때이고, 근의 계수는 카르탕 행렬만으로 셈할 수 있다. 기약 근계 사이의 동형사상은 내적을 상수배만큼만 바꾼다."
requires: [cartan-matrix-of-a-root-system, root-system, base-of-a-root-system, weyl-group-of-a-root-system, irreducible-root-system, linear-map-determined-by-basis, isomorphism-and-bases, components-of-a-graph]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.1절 Cartan matrices and Dynkin diagrams, Proposition 23.6 과 증명 p.115"
    checked: original
    note: "출처는 연결된 경우로 줄이고, 카르탕 행렬이 단순근의 내적을 상수배를 빼고 정한다는 데서 결론을 얻는다. (4)의 증명의 계산이 이것에 해당한다. (1)의 증명은 내적 대신 단순 반사를 옮긴다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.3절 The Weyl group, Remark 2.3.7 p.67, Example 2.3.8 p.67–68, Example 2.3.9 p.68, Table 1 p.69"
    checked: original
    note: "출처는 리 대수의 근에 대하여 단순 반사의 행렬이 카르탕 행렬만으로 정해지고, 따라서 근의 계수 전체의 집합도 그렇다는 것을 보인다. (2)는 그 논법을 근계에 대해 적은 것이다. 예 '행렬만으로 근을 모두 찾기' 는 Example 2.3.9 와 같은 카르탕 행렬이고 양근의 계수 네 쌍도 같다. Table 1 은 같은 계산을 하는 프로그램이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$, 근계의 동형사상과 동형은 [[root-system|근계]], 양근과 근의 계수는 [[base-of-a-root-system|근계의 밑]], 바일 군은 [[weyl-group-of-a-root-system|근계의 바일 군]], 번호 붙인 밑, 카르탕 행렬, 딘킨 도형과 그 동형은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 것이다. $\Phi$와 $\Phi'$은 각각 유한차원 실내적공간 $E$, $E'$ 안의 공집합이 아닌 근계이다. 다음이 성립한다.

1. (같은 카르탕 행렬) $\alpha_1, \dots, \alpha_\ell$이 $\Phi$의, $\alpha'_1, \dots, \alpha'_\ell$이 $\Phi'$의 번호 붙인 밑이고 두 카르탕 행렬이 같다고 하자. 그러면 모든 $i$에서 $\varphi(\alpha_i) = \alpha'_i$인 선형사상 $\varphi : E \to E'$이 정확히 하나 있고, $\varphi$는 $\Phi$에서 $\Phi'$으로의 동형사상이다. 모든 $i$에서 $\varphi \circ s_{\alpha_i} = s_{\alpha'_i} \circ \varphi$이고, $\varphi$는 양근 전체를 양근 전체로 보내며 계수를 바꾸지 않는다.
2. (계수의 집합) $\alpha_1, \dots, \alpha_\ell$이 $\Phi$의 번호 붙인 밑이고 카르탕 행렬의 성분이 $c_{ij}$라 하자. $\mathcal{K}$를 $k_1\alpha_1 + \cdots + k_\ell\alpha_\ell \in \Phi$인 정수의 열 $k = (k_1, \dots, k_\ell)$ 전체의 집합이라 하고, $\varepsilon_i$를 $i$번째 항이 $1$이고 나머지 항이 $0$인 열이라 하자. $\mathcal{K}$는 $\varepsilon_1, \dots, \varepsilon_\ell$을 원소로 갖고, 모든 $k \in \mathcal{K}$와 $i$에서
   $$
   k - (c_{i1}k_1 + \cdots + c_{i\ell}k_\ell)\,\varepsilon_i \in \mathcal{K}
   $$
   이다. 이 두 성질을 갖는 정수의 열의 집합은 모두 $\mathcal{K}$를 포함한다. 따라서 $\mathcal{K}$는 카르탕 행렬만으로 정해진다.
3. (딘킨 도형) $\Phi$와 $\Phi'$이 동형인 것은 정확히 두 딘킨 도형이 동형일 때이다.
4. (내적) $\Phi$가 기약이고 $\varphi$가 $\Phi$에서 $\Phi'$으로의 동형사상이면, 실수 $c > 0$이 있어 모든 $x, y \in E$에서 $\langle \varphi(x), \varphi(y) \rangle = c\langle x, y \rangle$이다.
:::

:::english
Let $\Phi$, $\Phi'$ be nonempty root systems in finite-dimensional real inner product spaces $E$, $E'$.

1. Let $\alpha_1,\dots,\alpha_\ell$ and $\alpha'_1,\dots,\alpha'_\ell$ be numbered bases of $\Phi$ and $\Phi'$ with the same Cartan matrix. There is exactly one linear map $\varphi:E\to E'$ with $\varphi(\alpha_i)=\alpha'_i$ for all $i$, and it is an isomorphism from $\Phi$ to $\Phi'$. It satisfies $\varphi\circ s_{\alpha_i}=s_{\alpha'_i}\circ\varphi$, maps the positive roots onto the positive roots and preserves coefficients.
2. Let $c_{ij}$ be the entries of the Cartan matrix of a numbered base of $\Phi$, and let $\mathcal K$ be the set of integer sequences $k=(k_1,\dots,k_\ell)$ with $\sum_jk_j\alpha_j\in\Phi$. Let $\varepsilon_i$ be the sequence with $1$ in place $i$ and $0$ elsewhere. Then $\mathcal K$ contains $\varepsilon_1,\dots,\varepsilon_\ell$ and is closed under $k\mapsto k-(\sum_jc_{ij}k_j)\varepsilon_i$ for every $i$, and it is contained in every set of integer sequences with these two properties. So $\mathcal K$ is determined by the Cartan matrix alone.
3. $\Phi$ and $\Phi'$ are isomorphic if and only if their Dynkin diagrams are isomorphic.
4. If $\Phi$ is irreducible and $\varphi$ is an isomorphism from $\Phi$ to $\Phi'$, there is a real number $c>0$ with $\langle\varphi(x),\varphi(y)\rangle=c\langle x,y\rangle$ for all $x,y\in E$.
:::

## 직관

카르탕 행렬은 단순 반사 하나하나의 설명서입니다. $i$번째 행은 $i$번째 거울이 단순근들을 어디로 보내는지 말해 줍니다. 단순근에서 출발해 거울에 거듭 비추면 모든 근이 나오므로, 설명서가 같으면 나오는 근도 같습니다. 계수만 적은 종이 위에서 이 일을 그대로 할 수 있습니다. 공간도 내적도 필요하지 않고, 정수의 덧셈과 곱셈만 있으면 됩니다.

남은 걱정은 길이입니다. 동형사상은 길이를 보존하라고 요구하지 않습니다. 하지만 기약 근계에서는 이어진 두 단순근의 길이의 비가 행렬에 적혀 있고, 도형이 한 덩어리라서 한 단순근의 길이를 정하면 나머지가 모두 정해집니다. 그래서 자유는 전체를 똑같이 키우거나 줄이는 것뿐입니다. 도형이 두 조각이면 조각마다 따로 키울 수 있습니다.

## 증명

:::idea
단순근을 단순근으로 보내는 선형사상은 단순 반사를 단순 반사로 옮깁니다. 모든 근은 단순근을 단순 반사 몇 개로 옮긴 것이므로 근이 근으로 갑니다. 정수 $n(\beta, \gamma)$는 $\gamma$를 단순근으로 되돌려 놓고 셈합니다.
:::

:::hint
$\varphi(s_{\alpha_i}(\alpha_j))$와 $s_{\alpha'_i}(\varphi(\alpha_j))$를 카르탕 행렬의 성분으로 각각 써 보세요.
:::

:::hint
$\gamma = w(\alpha_i)$이면 $n(\beta, \gamma) = n(w^{-1}(\beta), \alpha_i)$입니다. 오른쪽은 $w^{-1}(\beta)$의 계수와 카르탕 행렬만으로 셈할 수 있습니다.
:::

:::hint
(4)에서 $\langle \varphi(\alpha_i), \varphi(\alpha_i) \rangle$를 $\langle \alpha_i, \alpha_i \rangle$로 나눈 값을 $r_i$라 하세요. $i$와 $j$가 변으로 이어져 있으면 $r_i = r_j$일까요?
:::

:::proof
$s_i = s_{\alpha_i}$, $s'_i = s_{\alpha'_i}$로 쓴다.

**(1)** 두 밑은 각각 $E$와 $E'$의 기저이므로([[base-of-a-root-system|근계의 밑]]의 (4)의 (i)), [[linear-map-determined-by-basis|기저가 정하는 선형사상]]의 (2)에 의해 그런 $\varphi$가 정확히 하나 있고, [[isomorphism-and-bases|동형사상과 기저]]의 (4)에 의해 $\varphi$는 벡터공간의 동형사상이다. 카르탕 행렬의 공통된 성분을 $c_{ij}$라 하자. [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (1)에 의해 모든 $i$, $j$에서
$$
\begin{aligned}
\varphi(s_i(\alpha_j)) &= \alpha'_j - c_{ij}\alpha'_i \\
&= s'_i(\varphi(\alpha_j))
\end{aligned}
$$
이다. 두 선형사상 $\varphi \circ s_i$와 $s'_i \circ \varphi$가 기저에서 같으므로 $\varphi \circ s_i = s'_i \circ \varphi$이다.

$\beta \in \Phi$라 하자. [[weyl-group-of-a-root-system|근계의 바일 군]]의 (2)에 의해 $\beta = s_{i_1} \cdots s_{i_k}(\alpha_i)$인 번호들이 있다. 위의 식을 거듭 쓰면 $\varphi(\beta) = s'_{i_1} \cdots s'_{i_k}(\alpha'_i) \in \Phi'$이다. 따라서 $\varphi(\Phi) \subseteq \Phi'$이다. $\varphi^{-1}$은 $\alpha'_i$를 $\alpha_i$로 보내므로, 두 근계의 자리를 바꾸면 $\varphi^{-1}(\Phi') \subseteq \Phi$이다. 그러므로 $\varphi(\Phi) = \Phi'$이다.

$\beta, \gamma \in \Phi$라 하고, $w$가 단순 반사 몇 개의 곱이고 $\gamma = w(\alpha_i)$라 하자. $w' = \varphi \circ w \circ \varphi^{-1}$은 위의 식에 의해 $s'_j$ 몇 개의 곱이므로 $W(\Phi')$의 원소이고, $\varphi(\gamma) = w'(\alpha'_i)$이다. $w^{-1}(\beta) = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$이라 하면 $w'^{-1}(\varphi(\beta)) = \varphi(w^{-1}(\beta)) = k_1\alpha'_1 + \cdots + k_\ell\alpha'_\ell$이다. 근계의 바일 군의 (1)의 (ii)와 카르탕 행렬과 딘킨 도형의 (1)에 의해
$$
\begin{aligned}
n(\beta, \gamma) &= n(w^{-1}(\beta), \alpha_i) \\
&= c_{i1}k_1 + \cdots + c_{i\ell}k_\ell \\
&= n(w'^{-1}(\varphi(\beta)), \alpha'_i) \\
&= n(\varphi(\beta), \varphi(\gamma))
\end{aligned}
$$
이다. 따라서 $\varphi$는 근계의 동형사상이다. $\varphi$가 선형이고 단순근을 같은 번호의 단순근으로 보내므로 계수는 그대로이고, 양근은 양근으로, 음근은 음근으로 간다.

**(2)** $\alpha_i \in \Phi$이므로 $\varepsilon_i \in \mathcal{K}$이다. $k \in \mathcal{K}$이고 $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$이면 $s_i(\beta) = \beta - n(\beta, \alpha_i)\alpha_i \in \Phi$이고, $n(\beta, \alpha_i) = c_{i1}k_1 + \cdots + c_{i\ell}k_\ell$이므로 둘째 성질이 성립한다. 이제 $\mathcal{M}$이 두 성질을 갖는 정수의 열의 집합이라 하자. $k \in \mathcal{K}$에 맞는 근은 $s_{i_1} \cdots s_{i_r}(\alpha_i)$ 꼴이다. $\varepsilon_i \in \mathcal{M}$이고, 단순 반사를 오른쪽부터 하나씩 적용할 때마다 근의 계수는 둘째 성질의 식대로 바뀌므로 $r$에 관한 귀납법으로 $k \in \mathcal{M}$이다. 따라서 $\mathcal{K}$는 두 성질을 갖는 집합 가운데 가장 작은 것이고, 두 성질에는 $c_{ij}$만 나오므로 $\mathcal{K}$는 카르탕 행렬만으로 정해진다.

**(3)** 동형이면 카르탕 행렬과 딘킨 도형의 (4)에 의해 딘킨 도형이 동형이다. 거꾸로 $\alpha_1, \dots, \alpha_\ell$과 $\alpha'_1, \dots, \alpha'_{\ell'}$이 번호 붙인 밑이고 $\sigma$가 두 딘킨 도형의 동형사상이라 하자. $\sigma$는 꼭짓점 집합의 전단사이므로 $\ell = \ell'$이고, 카르탕 행렬과 딘킨 도형의 (2)에 의해 $c_{ij} = c'_{\sigma(i)\sigma(j)}$이다. 따라서 번호 붙인 밑 $\alpha'_{\sigma(1)}, \dots, \alpha'_{\sigma(\ell)}$의 카르탕 행렬은 $\alpha_1, \dots, \alpha_\ell$의 것과 같고, (1)에 의해 두 근계는 동형이다.

**(4)** $\alpha_1, \dots, \alpha_\ell$을 $\Phi$의 번호 붙인 밑이라 하고 $\alpha'_i = \varphi(\alpha_i)$로 둔다. 카르탕 행렬과 딘킨 도형의 (4)에 의해 이것은 $\Phi'$의 번호 붙인 밑이고 카르탕 행렬이 같다. $d_i = \langle \alpha_i, \alpha_i \rangle$, $d'_i = \langle \alpha'_i, \alpha'_i \rangle$, $r_i = d'_i / d_i$로 두자. $i \ne j$이고 $c_{ij} \ne 0$이면 $d_i c_{ij} = 2\langle \alpha_i, \alpha_j \rangle = d_j c_{ji}$이고 $d'_i c_{ij} = d'_j c_{ji}$이므로, 나누면 $r_i = r_j$이다. $\Phi$가 기약이므로 딘킨 도형은 연결되어 있다. 곧 임의의 두 꼭짓점을 잇는 걸음이 있고, 걸음을 따라 $r_i$의 값은 변하지 않는다. 이 공통된 값을 $c$라 하면 $c > 0$이고, 모든 $i$, $j$에서
$$
\begin{aligned}
\langle \alpha'_i, \alpha'_j \rangle &= \tfrac{1}{2} d'_i c_{ij} \\
&= c \cdot \tfrac{1}{2} d_i c_{ij} \\
&= c\langle \alpha_i, \alpha_j \rangle
\end{aligned}
$$
이다. $\alpha_1, \dots, \alpha_\ell$은 $E$의 기저이고 내적은 두 자리에서 선형이므로 주장이 성립한다.
:::

## 예시와 반례

:::example[행렬만으로 근을 모두 찾기]
카르탕 행렬이
$$
\begin{pmatrix} 2 & -1 \\ -2 & 2 \end{pmatrix}
$$
일 때 (2)의 방법으로 계수를 찾아 봅시다. 첫 번째 조작은 $(k_1, k_2)$를 $(-k_1 + k_2,\ k_2)$로, 두 번째 조작은 $(k_1,\ 2k_1 - k_2)$로 보냅니다. $(0, 1)$에 첫 번째를 쓰면 $(1, 1)$이고, $(1, 0)$에 두 번째를 쓰면 $(1, 2)$입니다. $(1, 2)$는 첫 번째로 $(1, 2)$에, $(1, 1)$은 두 번째로 $(1, 1)$에 머뭅니다. $(1, 0)$과 $(0, 1)$은 자기 조작으로 부호가 바뀌고, 부호를 바꾼 것들도 같은 모양으로 움직입니다. 그래서
$$
\pm(1, 0),\ \pm(0, 1),\ \pm(1, 1),\ \pm(1, 2)
$$
의 여덟 개가 전부입니다. $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2$로 두면 $\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$입니다.
:::

:::example[크기와 방향만 다른 두 근계]
$\{\pm e_1 \pm e_2\} \cup \{\pm e_1, \pm e_2\}$와 $\{\pm e_1 \pm e_2\} \cup \{\pm 2e_1, \pm 2e_2\}$는 둘 다 $\mathbb{R}^2$ 안의 근계입니다. 번호 붙인 밑 $e_1 - e_2, e_2$와 $2e_2, e_1 - e_2$는 모두 긴 근이 앞이고 카르탕 행렬이 같으므로 두 근계는 동형입니다. (1)의 $\varphi$는 $e_2$를 $e_1 - e_2$로, $e_1 = (e_1 - e_2) + e_2$를 $e_1 + e_2$로 보냅니다. 벡터의 길이를 모두 $\sqrt{2}$배로 늘이므로 (4)의 상수는 $c = 2$입니다.
:::

:::counterexample[기약이 아닐 때의 내적]
(4)에서 기약이라는 조건은 뺄 수 없습니다. $\{\pm e_1, \pm e_2\}$에서 $\{\pm e_1, \pm 5e_2\}$로 가는, $e_1$을 $e_1$로 $e_2$를 $5e_2$로 보내는 선형사상은 근계의 동형사상입니다. 그러나 $\langle e_1, e_1 \rangle$은 $1$배가 되고 $\langle e_2, e_2 \rangle$은 $25$배가 됩니다.
:::

:::counterexample[근의 개수와 계수만으로는]
$\mathbb{R}^3$ 안의 근계 $\{\pm e_i \pm e_j : i < j\} \cup \{\pm e_i\}$와 $\{\pm e_i \pm e_j : i < j\} \cup \{\pm 2e_i\}$는 계수가 $3$이고 근이 $18$개씩입니다. 하지만 동형이 아닙니다. 앞의 것에는 다른 근보다 긴 근이 $12$개, 뒤의 것에는 $6$개 있습니다. 둘 다 $e_1 - e_2$, $e_2 - e_3$과 $e_3$(또는 $2e_3$)으로 된 밑의 도형이 연결되어 있어 기약이므로, 동형이면 (4)에 의해 긴 근은 긴 근으로 가야 합니다.
:::

## 확인 질문

:::check[근계의 동형사상은 언제나 단순근을 단순근으로 보낼까요?]
한 밑의 단순근을 어떤 밑의 단순근으로 보내지만, 미리 정해 둔 밑으로 보낼 필요는 없습니다. 예를 들어 $v$를 $-v$로 보내는 사상은 $\Phi$에서 $\Phi$로의 동형사상이고 밑 $\Delta$를 밑 $-\Delta$로 보냅니다. $\Phi \ne \emptyset$이면 $-\Delta \ne \Delta$입니다. (1)은 단순근을 정해진 대로 맞추는 동형사상이 있다는 것이고, 모든 동형사상이 그렇다는 것이 아닙니다.
:::

:::check[카르탕 행렬이 같은 두 번호 붙인 밑을 갖는 한 근계에서 (1)의 φ 는 무엇일까요?]
$\Phi = \Phi'$이고 두 밑이 $\Delta$와 $\Delta'$이면, $\varphi$는 $\Phi$에서 자기 자신으로의 동형사상입니다. $w(\alpha_i) = \alpha'_i$인 바일 군의 원소 $w$가 있으면 $\varphi = w$입니다. 언제나 그런 것은 아닙니다. $\{\pm e_1, \pm e_2\}$에서 번호 붙인 밑 $e_1, e_2$와 $e_2, e_1$은 카르탕 행렬이 같지만, $e_1$과 $e_2$를 맞바꾸는 사상은 바일 군에 속하지 않습니다.
:::

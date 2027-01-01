---
title: 약가역 반응망의 핵
title_en: Kernel of a Weakly Reversible Network
aliases: [약가역, 약가역 반응망, 가역 반응망, 반응망의 유향 경로, weakly reversible network, reversible network, kinetic matrix of a reaction network]
kind: theorem
field: mathematical-biology
msc: ["92E20", "15B48", "05C50"]
level: undergrad
proof: full
summary: "모든 반응을 반응들을 따라 되돌아갈 수 있는 반응망을 약가역이라 한다. 복합체마다 들어오는 흐름에서 나가는 흐름을 뺀 값을 주는 선형사상의 핵은, 반응망이 약가역이면 연결류마다 하나씩 있는 벡터를 기저로 갖는다. 그 벡터는 자기 연결류에서 양수이고 밖에서 0이다. 거꾸로 핵에 모든 값이 양수인 벡터가 있으면 반응망은 약가역이다."
requires: [chemical-reaction-network, deficiency-of-a-reaction-network, set, subset, function, finite-set, walk-and-path-in-a-graph, components-of-a-graph, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, linear-map, kernel-and-range, linear-independence, basis, dimension, dimension-of-subspace, rank-nullity-theorem, matrix, matrix-vector-product, transpose, spectral-radius, componentwise-order-on-rn, matrix-power-as-path-sum, irreducible-nonnegative-matrix, perron-frobenius-theorem, order-properties-of-reals, real-number-arithmetic]
sources:
  - ref: baez-biamonte-stochastic-mechanics
    loc: "22.2절 Definition 57 (p.225), 약가역이 아닌 그래프의 예 (pp.225–226), Problem 40 (p.227), Theorem 58 (p.227, 증명 pp.227–228)"
    checked: original
    note: "Theorem 58 은 (3)에서 벡터를 값의 합이 1이 되게 고른 것이다. 출처는 사상에 큰 수의 단위행렬배를 더해 페론–프로베니우스 정리를 쓰고, 고윳값이 0임을 행렬의 지수함수가 확률을 보존한다는 것으로 보인다. 이 항목은 행의 합이 모두 같다는 것에서 페론 근을 바로 읽는다. 같은 연결류 안에서 서로 갈 수 있다는 (1)은 Problem 40 의 내용이다. 반례 '핵의 차원이 연결류의 수보다 큰 반응망'의 그래프는 출처의 예와 같은 모양이다."
  - ref: yu-craciun-reaction-systems
    loc: "1절 reversible 과 weakly reversible 의 정의 (p.4)"
    checked: original
    note: "출처는 약가역을 모든 반응이 방향을 따르는 순환에 든다는 것으로 정하고, 연결 성분마다 강하게 연결된다는 것과 같은 말로 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 무작위 반응망으로 등식을 확인하고 경계에서 거짓이던 설명 문장 셋을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(\mathcal{Y}, \mathcal{R})$은 [[chemical-reaction-network|반응망]]이고 $\kappa$는 그 비율상수이다. 연결류와 그 개수 $\ell$, $\mathbb{R}^{\mathcal{Y}}$와 그 원소 $e_y$, 벡터 $e_{y'} - e_y$ ($(y, y') \in \mathcal{R}$)들이 생성하는 부분공간 $D$는 [[deficiency-of-a-reaction-network|반응망의 결손]]의 것이다. 핵과 상은 [[kernel-and-range|핵과 상]]의 것이다.

**유향 경로와 약가역.** $k \ge 0$이 정수이고 함수 $p : \{0, \dots, k\} \to \mathcal{Y}$가 $1 \le i \le k$인 모든 정수 $i$에서 $(p(i-1), p(i)) \in \mathcal{R}$을 만족하면, $p$를 $p(0)$에서 $p(k)$로 가는 길이 $k$인 **유향 경로**(directed path)라 한다. 같은 복합체를 여러 번 지나도 된다. $y$에서 $z$로 가는 유향 경로가 있으면 $y$에서 $z$로 **갈 수 있다**고 한다. 모든 $(y, y') \in \mathcal{R}$에서 $y'$에서 $y$로 갈 수 있으면 반응망이 **약가역**(weakly reversible)이라 한다. 모든 $(y, y') \in \mathcal{R}$에서 $(y', y) \in \mathcal{R}$이면 반응망이 **가역**(reversible)이라 한다. 가역이면 약가역이다.

**흐름의 사상.** 선형사상 $A_\kappa : \mathbb{R}^{\mathcal{Y}} \to \mathbb{R}^{\mathcal{Y}}$를
$$
A_\kappa c = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c(y)\,(e_{y'} - e_y)
$$
로 정한다.

다음이 성립한다.

1. (연결류 안의 왕래) 반응망이 약가역인 것은 정확히, 같은 연결류에 드는 모든 $y$, $z$에서 $y$에서 $z$로 갈 수 있을 때이다.
2. (들어온 것 빼기 나간 것) $c \in \mathbb{R}^{\mathcal{Y}}$라 하자.
   - (i) 모든 $z \in \mathcal{Y}$에서
     $$
     \begin{aligned}
     &(A_\kappa c)(z) \\
     &\quad = \sum_{y :\, (y, z) \in \mathcal{R}} \kappa_{y \to z}\,c(y) \\
     &\qquad - \sum_{y' :\, (z, y') \in \mathcal{R}} \kappa_{z \to y'}\,c(z)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 함수 $g : \mathcal{Y} \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\sum_{z \in \mathcal{Y}} g(z)\,(A_\kappa c)(z) \\
     &\quad = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c(y) \\
     &\qquad \cdot \bigl(g(y') - g(y)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $A_\kappa c \in D$이다.
3. (약가역 반응망의 핵) 반응망이 약가역이라 하자.
   - (i) 연결류 $L$마다 $b^L \in \operatorname{Ker} A_\kappa$가 있어, $y \in L$이면 $b^L(y) > 0$이고 $y \notin L$이면 $b^L(y) = 0$이다.
   - (ii) (i)의 벡터 $b^L$을 연결류마다 하나씩 잡으면, $c \in \operatorname{Ker} A_\kappa$인 것은 정확히 연결류 $L$마다 실수 $\gamma_L$이 있어 모든 $L$과 $y \in L$에서 $c(y) = \gamma_Lb^L(y)$일 때이다. 이 벡터들은 $\operatorname{Ker} A_\kappa$의 기저를 이루고, $\dim \operatorname{Ker} A_\kappa = \ell$이다.
   - (iii) $A_\kappa$의 상은 $D$이다.
4. (양의 벡터와 약가역) 반응망이 약가역인 것은 정확히, 모든 $y \in \mathcal{Y}$에서 $c(y) > 0$인 $c \in \operatorname{Ker} A_\kappa$가 있을 때이다.
:::

:::english
Let $(\mathcal{Y}, \mathcal{R})$ be a reaction network with rate constants $\kappa$. Linkage classes and their number $\ell$, the space $\mathbb{R}^{\mathcal{Y}}$ with its elements $e_y$, and the subspace $D$ spanned by the vectors $e_{y'} - e_y$ with $(y, y') \in \mathcal{R}$ are as in the item on the deficiency. Kernels and ranges are as in the item on those notions.

**Directed paths and weak reversibility.** Let $k \ge 0$ be an integer. A function $p : \{0, \dots, k\} \to \mathcal{Y}$ with $(p(i-1), p(i)) \in \mathcal{R}$ for all integers $i$ with $1 \le i \le k$ is called a **directed path** of length $k$ from $p(0)$ to $p(k)$. It may pass through the same complex several times. If there is a directed path from $y$ to $z$, we say that $z$ **can be reached** from $y$. The network is **weakly reversible** if for every $(y, y') \in \mathcal{R}$ the complex $y$ can be reached from $y'$. The network is **reversible** if $(y', y) \in \mathcal{R}$ for every $(y, y') \in \mathcal{R}$. A reversible network is weakly reversible.

**The flow map.** Define a linear map $A_\kappa : \mathbb{R}^{\mathcal{Y}} \to \mathbb{R}^{\mathcal{Y}}$ by
$$
A_\kappa c = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c(y)\,(e_{y'} - e_y).
$$

The following hold.

1. (Travel within a linkage class) The network is weakly reversible if and only if $z$ can be reached from $y$ for all $y$, $z$ in the same linkage class.
2. (Inflow minus outflow) Let $c \in \mathbb{R}^{\mathcal{Y}}$.
   - (i) For all $z \in \mathcal{Y}$,
     $$
     \begin{aligned}
     &(A_\kappa c)(z) \\
     &\quad = \sum_{y :\, (y, z) \in \mathcal{R}} \kappa_{y \to z}\,c(y) \\
     &\qquad - \sum_{y' :\, (z, y') \in \mathcal{R}} \kappa_{z \to y'}\,c(z).
     \end{aligned}
     $$
   - (ii) For every function $g : \mathcal{Y} \to \mathbb{R}$,
     $$
     \begin{aligned}
     &\sum_{z \in \mathcal{Y}} g(z)\,(A_\kappa c)(z) \\
     &\quad = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c(y) \\
     &\qquad \cdot \bigl(g(y') - g(y)\bigr).
     \end{aligned}
     $$
   - (iii) We have $A_\kappa c \in D$.
3. (The kernel for a weakly reversible network) Let the network be weakly reversible.
   - (i) For each linkage class $L$ there is $b^L \in \operatorname{Ker} A_\kappa$ with $b^L(y) > 0$ for $y \in L$ and $b^L(y) = 0$ for $y \notin L$.
   - (ii) Choose one vector $b^L$ as in (i) for each linkage class. Then $c \in \operatorname{Ker} A_\kappa$ if and only if for each linkage class $L$ there is a real number $\gamma_L$ such that $c(y) = \gamma_Lb^L(y)$ for all $L$ and $y \in L$. These vectors form a basis of $\operatorname{Ker} A_\kappa$, and $\dim \operatorname{Ker} A_\kappa = \ell$.
   - (iii) The range of $A_\kappa$ is $D$.
4. (Positive vectors and weak reversibility) The network is weakly reversible if and only if there is $c \in \operatorname{Ker} A_\kappa$ with $c(y) > 0$ for all $y \in \mathcal{Y}$.
:::

## 직관

복합체를 물통으로, 반응 $y \to y'$을 물통 $y$에서 물통 $y'$으로 가는 관으로 생각해 봅시다. 물통 $y$에 물이 $c(y)$만큼 있으면 관으로는 $\kappa_{y \to y'}c(y)$의 빠르기로 물이 흐릅니다. $(A_\kappa c)(z)$는 물통 $z$의 물이 늘어나는 빠르기입니다. $A_\kappa c = 0$은 모든 물통에서 들어오는 물과 나가는 물이 같다는 뜻입니다.

물이 한쪽으로만 흘러가 되돌아오지 못하는 곳이 있으면, 떠나온 물통은 비어 있어야 균형이 맞습니다. 그래서 모든 물통에 물이 있으면서 균형이 맞는다면 물은 어디서든 되돌아올 수 있어야 합니다. 이것이 (4)의 한 방향입니다.

거꾸로 어디서든 되돌아올 수 있으면, 이어진 물통의 무리마다 균형이 맞는 물의 비율이 꼭 하나 있습니다. 무리끼리는 물이 오가지 않으므로 무리마다 물의 양을 따로 정할 수 있습니다. 핵의 차원이 무리의 수 $\ell$인 까닭입니다. 비율이 하나뿐이고 모두 양수라는 것은 페론–프로베니우스 정리가 말해 줍니다.

$A_\kappa$는 선형사상이지만 질량작용 방정식은 선형이 아닙니다. 물통에 들어 있는 양은 종의 양이 아니라 복합체마다 하나씩 있는 수입니다.

## 증명

:::idea
연결류 하나에서 $A_\kappa$의 행렬은 대각성분만 음수일 수 있다. 큰 수 $H$를 대각에 더하면 비음행렬이 되고, 약가역이면 기약이다. 그 전치행렬은 행의 합이 모두 $H$이므로 $(1, \dots, 1)$을 $H$배로 보내고, 따라서 페론 근은 $H$이다. (4)의 거꾸로는 한 복합체에서 갈 수 있는 곳 전체로 들어오는 흐름을 센다.
:::

:::hint
행렬 $B$의 행의 합이 모두 $H$이면 $B$에 벡터 $(1, \dots, 1)$을 곱한 것은 무엇인가? 성분이 $0$ 이상인 고유벡터가 있으면 페론 근에 대해 무엇을 알 수 있는가?
:::

:::hint
(4)에서 $y'$에서 갈 수 있는 복합체 전체의 집합을 $R$라 하고, $R$에서 $1$, 밖에서 $0$인 함수를 (2)의 (ii)의 $g$로 써 보라. 오른쪽의 각 항의 부호는 무엇인가?
:::

:::proof
반응 $(y, y')$에서 $y$와 $y'$은 같은 연결류에 든다. 두 유향 경로는 앞의 것의 끝과 뒤의 것의 처음이 같으면 이어 붙일 수 있다.

**(1)** 반응망이 약가역이고 $y$, $z$가 같은 연결류에 든다고 하자. 연결류의 정의에 의해 $w(0) = y$, $w(k) = z$이고 이웃한 두 항마다 $(w(i-1), w(i)) \in \mathcal{R}$이거나 $(w(i), w(i-1)) \in \mathcal{R}$인 걸음 $w$가 있다. 앞의 경우는 물론이고 뒤의 경우에도 약가역이므로 $w(i-1)$에서 $w(i)$로 갈 수 있다. 이어 붙이면 $y$에서 $z$로 갈 수 있다. 거꾸로는 $(y, y') \in \mathcal{R}$이면 $y'$과 $y$가 같은 연결류에 드는 데서 나온다.

**(2)** $(e_{y'} - e_y)(z)$는 $z = y'$이면 $1$, $z = y$이면 $-1$이고 그 밖에는 $0$이다. $A_\kappa c$의 정의에서 $z$에서의 값을 읽으면 (i)이다. $b$를 $\sum_{z \in \mathcal{Y}} g(z)b(z)$로 보내는 사상은 선형이고 $e_{y'} - e_y$를 $g(y') - g(y)$로 보내므로 (ii)가 성립한다. (iii)은 정의에서 바로 나온다.

**(3)** 연결류 $L$을 하나 잡고 $n = |L|$이라 하며, $L$의 원소를 $z_1, \dots, z_n$으로 늘어놓는다. 모든 비율상수의 합에 $1$을 더한 수를 $H$라 하자. $i \ne j$이면 $(z_i, z_j) \in \mathcal{R}$일 때 $B_{i,j} = \kappa_{z_i \to z_j}$, 아닐 때 $B_{i,j} = 0$으로 두고,
$$
B_{i,i} = H - \sum_{j \ne i} B_{i,j}
$$
로 두어 $n \times n$ 행렬 $B$를 만든다. $H$가 비율상수의 합보다 크므로 $B_{i,i} > 0$이고, $B$는 비음행렬이다.

$B$는 기약이다. $n = 1$이면 $B = (H)$이고 $H > 0$이므로 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (1)에서 나온다. $n \ge 2$라 하자. (1)에 의해 $z_1$에서 $z_2$로, $z_2$에서 $z_3$으로, 이렇게 $z_n$까지 가고 $z_n$에서 $z_1$로 돌아오는 유향 경로가 있고, 이것을 이어 붙이면 $L$의 모든 원소를 지나 처음으로 돌아오는 길이 $1$ 이상의 유향 경로를 얻는다. 지나는 복합체는 모두 $L$에 들고, 한 걸음마다 대응하는 $B$의 성분은 비율상수이므로 양수이다. 같은 항목의 (5)에 의해 $B$는 기약이고, (4)의 (ii)에 의해 $B^T$도 기약이다.

$B$의 각 행의 성분의 합은 $H$이므로 모든 성분이 $1$인 벡터를 $\mathbf{1}$이라 하면 $B\mathbf{1} = H\mathbf{1}$이다. [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (4)에 의해 $B$의 페론 근은 $H$이고, 그 (1)에 의해 모든 성분이 양수인 $u \in \mathbb{R}^n$이 있어 $B^Tu = Hu$이다. 다시 (4)를 $B^T$에 쓰면 $B^T$의 페론 근도 $H$이고 $u$는 그 페론 벡터이다.

$c \in \mathbb{R}^{\mathcal{Y}}$이고 $c_L = (c(z_1), \dots, c(z_n))$이라 하자. $z_j$로 들어오거나 $z_j$에서 나가는 반응의 두 끝은 모두 $L$에 들므로, (2)의 (i)에 의해
$$
\begin{aligned}
(B^Tc_L)_j &= \sum_{i \ne j} B_{i,j}\,c(z_i) \\
&\quad + \Bigl(H - \sum_{i \ne j} B_{j,i}\Bigr)c(z_j) \\
&= H\,c(z_j) + (A_\kappa c)(z_j)
\end{aligned}
$$
이다. 따라서 $A_\kappa c$가 $L$에서 $0$인 것은 정확히 $B^Tc_L = Hc_L$일 때이고, 페론–프로베니우스 정리의 (2)에 의해 이것은 정확히 $c_L$이 $u$의 실수배일 때이다.

(i) $b^L(z_j) = u_j$로 두고 $L$ 밖에서 $0$으로 둔다. 방금 본 것에 의해 $A_\kappa b^L$은 $L$에서 $0$이다. 다른 연결류에서는 $b^L$의 값이 모두 $0$이므로 (2)의 (i)에 의해 $A_\kappa b^L$도 $0$이다.

(ii) (i)의 조건을 만족하는 $b^L$을 아무것이나 잡으면 그 $L$에서의 값들은 $u$의 $0$이 아닌 실수배이다. 그러므로 $A_\kappa c = 0$인 것은 정확히 모든 연결류 $L$에서 $c$의 $L$에서의 값들이 $b^L$의 값들의 실수배일 때이다. 곧 $\operatorname{Ker} A_\kappa$의 원소는 $b^L$들의 일차결합이다. 연결류마다 다른 $b^{L'}$은 $L$에서 $0$이므로, 일차결합이 $0$이면 $L$의 점에서의 값을 보아 $b^L$의 계수가 $0$이다. 따라서 $b^L$들은 일차독립이고 기저를 이룬다.

(iii) (2)의 (iii)에 의해 상은 $D$에 포함된다. [[rank-nullity-theorem|차원 정리]]와 (ii)에 의해 상의 차원은 $|\mathcal{Y}| - \ell$이고, 반응망의 결손의 (1)에 의해 이것은 $\dim D$이다. [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 상은 $D$이다.

**(4)** 반응망이 약가역이면 (3)의 벡터 $b^L$을 모두 더한 것이 그런 $c$이다.

거꾸로 모든 값이 양수인 $c \in \operatorname{Ker} A_\kappa$가 있다고 하자. 반응 $(v, v')$을 하나 잡고, $v'$에서 갈 수 있는 복합체 전체의 집합을 $R$라 하자. $g$를 $R$에서 $1$, 밖에서 $0$인 함수라 하면 (2)의 (ii)에 의해
$$
\sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c(y)\,\bigl(g(y') - g(y)\bigr) = 0
$$
이다. $(y, y') \in \mathcal{R}$이고 $y \in R$이면 $y' \in R$이므로 모든 반응에서 $g(y') - g(y) \ge 0$이고, 각 항은 $0$ 이상이다. 합이 $0$이므로 모든 항이 $0$이고, $\kappa_{y \to y'}c(y) > 0$이므로 모든 반응에서 $g(y') = g(y)$이다. 길이 $0$인 유향 경로가 있으므로 $v' \in R$이고 $g(v') = 1$이다. 따라서 $g(v) = 1$, 곧 $v \in R$이고 $v'$에서 $v$로 갈 수 있다. 반응 $(v, v')$은 아무것이나 잡았으므로 반응망은 약가역이다.
:::

## 예시와 반례

:::example[세 복합체를 도는 반응망]
서로 다른 세 복합체 $y_1$, $y_2$, $y_3$과 반응 $y_1 \to y_2$, $y_2 \to y_3$, $y_3 \to y_1$로 된 반응망을 생각합시다. 비율상수를 차례로 $\kappa_1$, $\kappa_2$, $\kappa_3$이라 합시다. 되돌아가는 반응은 하나도 없어서 가역이 아니지만, 한 바퀴 돌면 되돌아오므로 약가역입니다. $A_\kappa c = 0$은
$$
\kappa_1c(y_1) = \kappa_2c(y_2) = \kappa_3c(y_3)
$$
와 같습니다. 그래서 핵은 값이 $1/\kappa_1$, $1/\kappa_2$, $1/\kappa_3$인 벡터의 실수배 전체입니다. 빨리 떠나는 복합체일수록 값이 작습니다.
:::

:::example[연결류가 둘인 반응망]
복합체가 $y_1$, $y_2$, $y_3$이고 반응이 $y_1 \to y_2$와 $y_2 \to y_1$뿐이며 비율상수가 차례로 $3$과 $5$라 합시다. 연결류는 $\{y_1, y_2\}$와 $\{y_3\}$입니다. 핵의 기저로 $5e_{y_1} + 3e_{y_2}$와 $e_{y_3}$을 잡을 수 있습니다. 반응이 없는 복합체는 혼자 연결류가 되고, 그 값은 마음대로 정할 수 있습니다.
:::

:::counterexample[핵의 차원이 연결류의 수보다 큰 반응망]
(3)에서 약가역을 뺄 수 없습니다. 반응이 $y_1 \to y_2$와 $y_1 \to y_3$이면 연결류는 하나입니다. $A_\kappa c = 0$은 $c(y_1) = 0$과 같으므로 핵은 $e_{y_2}$와 $e_{y_3}$이 생성하는 $2$차원 공간입니다. 핵의 모든 벡터가 $y_1$에서 $0$이므로, (4)가 말하는 대로 모든 값이 양수인 벡터는 없습니다.
:::

:::counterexample[핵의 차원이 연결류의 수와 같지만 약가역이 아닌 반응망]
반응이 $y_1 \to y_2$ 하나이면 연결류도 하나이고 핵은 $e_{y_2}$가 생성하는 $1$차원 공간입니다. 차원만 보아서는 약가역인지 알 수 없습니다. 핵에 모든 값이 양수인 벡터가 있는지를 보아야 합니다.
:::

## 확인 질문

:::check[약가역인지는 비율상수에 따라 달라지는가?]
아닙니다. 정의에 비율상수가 나오지 않습니다. 그래서 (4)에 의해, 어떤 비율상수 하나에서 핵에 모든 값이 양수인 벡터가 있으면 모든 비율상수에서 그렇습니다. 벡터 자체는 비율상수에 따라 달라집니다.
:::

:::check[$A_\kappa c$의 값을 한 연결류에서 모두 더하면 얼마인가?]
$0$입니다. (2)의 (iii)에 의해 $A_\kappa c \in D$이고, $D$의 원소는 연결류마다 값의 합이 $0$입니다. 한 물통에서 나간 것은 같은 무리의 다른 물통으로 들어가기 때문입니다.
:::

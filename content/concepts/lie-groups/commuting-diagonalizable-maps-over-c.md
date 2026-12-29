---
title: 교환하는 대각화 가능 사상
title_en: Commuting Diagonalizable Maps over the Complex Numbers
aliases: [교환하는 사상의 동시 대각화, 동시 고유공간 분해, 교환하는 멱영사상의 합, simultaneous diagonalization, simultaneous eigenspace decomposition, commuting diagonalizable operators]
kind: theorem
field: lie-groups
msc: ["15A21", "15A27", "17B10"]
level: undergrad
summary: 유한차원 복소 벡터공간 위의 선형사상이 대각화 가능한지를 서로 다른 일차식의 곱으로 판정하고, 대각화 가능성이 불변 부분공간과 몫공간으로 내려감을 보인다. 서로 교환하는 대각화 가능 사상들은 동시 고유공간으로 공간을 함께 쪼갠다.
requires: [vector-space-over-a-field, basis-extension-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, polynomial-ring, coprime-polynomials-and-bezout, comaximal-ideals, chinese-remainder-theorem-for-rings, eigenvalue-over-a-field, invariant-subspace-over-a-field, internal-direct-sum-of-submodules, trace-on-subspace-and-quotient, dual-space, quotient-module, common-kernel-of-nilpotent-maps, mathematical-induction]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.1 Weights and weight spaces, Definition 2.1.1, Lemma 2.1.2, Proposition 2.1.3 과 그 증명, p.45–46, Proposition 2.1.5, p.47"
    checked: original
    note: "출처는 가환 리 대수의 표현의 말로 적는다. Lemma 2.1.2 가 (2)의 부분공간에 관한 말이고(출처의 증명은 방데르몽드 행렬을 쓰고 이 항목은 (1)의 판정을 쓴다), Proposition 2.1.3 과 2.1.5 가 (3)이다. 출처의 (3)의 증명은 공간의 차원에 관한 귀납이고 이 항목은 H 의 차원에 관한 귀납이다."
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, I, 19.2 Toral subalgebras, Proposition 19.6, p.95"
    checked: original
    note: "출처는 (3)을 리 대수의 딸림 표현에 쓰는 꼴로 적는다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras, Definition 6.23 뒤의 글, p.115"
    checked: original
    note: "출처는 서로 교환하고 저마다 대각화 가능한 ad H 들이 동시에 대각화된다는 것((3))을 선형대수의 표준 사실로 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이라 하자. $V = \{0_V\}$도 허락한다. $L(V, V)$, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 다항식에 대입한 것 $f(T)$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], 고윳값, 고유벡터, 고유공간, 서로 다른 열은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $T$-불변과 제한한 사상 $T|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], $V/W$에 유도하는 사상 $\bar{T}$는 [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 것이다. 부분공간의 열의 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 쌍대공간 $H^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], $\mathbb{C}[X]$는 [[polynomial-ring|다항식환]]의 것이다. $S, T \in L(V, V)$가 **교환한다**는 것은 $S \circ T = T \circ S$라는 뜻이다.

$\dim_{\mathbb{C}} V \ge 1$이면 대각화 가능은 체 위의 고윳값과 대각화의 뜻이다. $V = \{0_V\}$이면 $V$ 위의 하나뿐인 선형사상도 **대각화 가능**이라 한다.

다음이 성립한다. $S, T \in L(V, V)$이다.

1. (판정) 다음 셋은 서로 동치이다.
   - (가) $T$는 대각화 가능이다.
   - (나) 모든 항이 $T$의 고유벡터이고 $V$를 생성하는 길이 $0$ 이상의 열이 있다.
   - (다) $r \ge 0$과 서로 다른 복소수의 열 $\mu_1, \dots, \mu_r$이 있어, $f = (X - \mu_1) \cdots (X - \mu_r)$에 대하여 $f(T) = o$이다.

   또 (다)의 열에 대하여 $V$는 $\operatorname{Ker}(T - \mu_1 i_V), \dots, \operatorname{Ker}(T - \mu_r i_V)$의 내부 직합이고, $T$의 고윳값은 모두 이 열에 나온다.
2. (부분공간, 몫공간, 동형사상) $T$가 대각화 가능이라 하자. $W$가 $V$의 $T$-불변 부분공간이면 $T|_W$와 $\bar{T}$도 대각화 가능이다. $\varphi : V \to V'$이 $\mathbb{C}$ 위의 벡터공간 사이의 동형사상이면 $\varphi \circ T \circ \varphi^{-1}$도 대각화 가능이다.
3. (동시 고유공간) $H$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $\rho : H \to L(V, V)$가 선형사상이며, 모든 $h, h' \in H$에서 $\rho(h)$는 대각화 가능이고 $\rho(h)$와 $\rho(h')$은 교환한다고 하자. $\lambda \in H^\vee$에 대하여
   $$
   \begin{aligned}
   V_\lambda = \{v \in V : \ &\text{모든 } h \in H\text{에서} \\
   &\rho(h)v = \lambda(h)v\}
   \end{aligned}
   $$
   라 하자.
   - (i) $V_\lambda \ne \{0_V\}$인 $\lambda \in H^\vee$는 유한 개이다. 이것을 겹치지 않게 늘어놓은 열이 $\lambda_1, \dots, \lambda_r$이면 $V$는 $V_{\lambda_1}, \dots, V_{\lambda_r}$의 내부 직합이다.
   - (ii) $W$가 모든 $\rho(h)$에 대하여 불변인 $V$의 부분공간이면, $W$는 $W \cap V_{\lambda_1}, \dots, W \cap V_{\lambda_r}$의 내부 직합이다.
4. (합과 합성) $S$와 $T$가 교환하고 둘 다 대각화 가능이면, $S + T$와 $S \circ T$도 대각화 가능이다. $\alpha \in \mathbb{C}$이면 $\alpha T$도 대각화 가능이다.
5. (멱영사상)
   - (i) $T$가 대각화 가능이고 멱영사상이면 $T = o$이다.
   - (ii) $S$와 $T$가 교환하는 멱영사상이면 $S + T$는 멱영사상이다.
   - (iii) $S$와 $T$가 교환하고 $S$가 멱영사상이면 $S \circ T$는 멱영사상이다. $T$는 멱영사상이 아니어도 된다.
:::

:::english
Let $V$ be a finite-dimensional vector space over $\mathbb{C}$; $V = \{0_V\}$ is allowed. We say that $S, T \in L(V, V)$ **commute** if $S \circ T = T \circ S$. The unique linear map on the zero space is also called **diagonalizable**.

The following hold for $S, T \in L(V, V)$.

1. (Criterion) The following are equivalent: (a) $T$ is diagonalizable; (b) there is a list of length $\ge 0$ of eigenvectors of $T$ that spans $V$; (c) there are $r \ge 0$ and distinct complex numbers $\mu_1, \dots, \mu_r$ such that $f(T) = o$ for $f = (X - \mu_1) \cdots (X - \mu_r)$. Moreover, for the list in (c), $V$ is the internal direct sum of $\operatorname{Ker}(T - \mu_1 i_V), \dots, \operatorname{Ker}(T - \mu_r i_V)$, and every eigenvalue of $T$ occurs in the list.
2. (Subspaces, quotients, isomorphisms) Let $T$ be diagonalizable. If $W$ is a $T$-invariant subspace of $V$, then $T|_W$ and the induced map $\bar{T}$ on $V/W$ are diagonalizable. If $\varphi : V \to V'$ is an isomorphism of vector spaces over $\mathbb{C}$, then $\varphi \circ T \circ \varphi^{-1}$ is diagonalizable.
3. (Simultaneous eigenspaces) Let $H$ be a finite-dimensional vector space over $\mathbb{C}$ and $\rho : H \to L(V, V)$ a linear map such that for all $h, h' \in H$ the map $\rho(h)$ is diagonalizable and $\rho(h)$, $\rho(h')$ commute. For $\lambda \in H^\vee$ put $V_\lambda = \{v \in V : \rho(h)v = \lambda(h)v \text{ for all } h \in H\}$.
   - (i) There are only finitely many $\lambda \in H^\vee$ with $V_\lambda \ne \{0_V\}$. If $\lambda_1, \dots, \lambda_r$ lists them without repetition, then $V$ is the internal direct sum of $V_{\lambda_1}, \dots, V_{\lambda_r}$.
   - (ii) If $W$ is a subspace of $V$ invariant under every $\rho(h)$, then $W$ is the internal direct sum of $W \cap V_{\lambda_1}, \dots, W \cap V_{\lambda_r}$.
4. (Sums and compositions) If $S$ and $T$ commute and are both diagonalizable, then $S + T$ and $S \circ T$ are diagonalizable. If $\alpha \in \mathbb{C}$, then $\alpha T$ is diagonalizable.
5. (Nilpotent maps)
   - (i) If $T$ is diagonalizable and nilpotent, then $T = o$.
   - (ii) If $S$ and $T$ are commuting nilpotent maps, then $S + T$ is nilpotent.
   - (iii) If $S$ and $T$ commute and $S$ is nilpotent, then $S \circ T$ is nilpotent; $T$ need not be nilpotent.
:::

## 직관

대각화 가능한 사상 하나는 공간을 고유공간으로 쪼갭니다. 사상이 여러 개이면 쪼개는 방식도 여러 가지입니다. 이 방식들을 함께 쓸 수 있으려면 한 사상의 고유공간이 다른 사상에 의해 흩어지지 않아야 하는데, 두 사상이 교환하면 바로 그렇게 됩니다. $Tv = \mu v$이면 $T(Sv) = S(Tv) = \mu(Sv)$이므로 $S$는 $T$의 고유공간을 그 안에 붙들어 둡니다. 그래서 $T$로 쪼갠 조각을 다시 $S$로 쪼갤 수 있습니다.

끝까지 쪼갠 조각에서는 모든 사상이 스칼라로 작용합니다. 그 스칼라는 사상마다 다르므로 수 하나가 아니라 $h$에 수 $\lambda(h)$를 붙이는 함수로 기록합니다. $\rho$가 선형이므로 이 함수도 선형입니다. 고윳값의 자리에 선형 범함수가 들어선 셈입니다.

(1)의 (다)는 확인하기 쉬운 판정입니다. 고유벡터를 하나씩 찾지 않고 다항식 하나가 $T$를 $0$으로 만드는지만 봅니다. 이 조건은 $T$를 작은 불변 부분공간이나 몫공간으로 옮겨도 그대로 살아남으므로 (2)가 곧바로 나옵니다. 근이 서로 다르다는 조건이 핵심입니다. $X^2$처럼 근이 겹치면 대각화되지 않는 사상도 $0$으로 만듭니다.

## 증명

:::idea
(1)의 (다)에서 (나)로 갈 때는 $\mu_j$에서 $1$이고 다른 $\mu_i$에서 $0$이 되는 다항식 $\ell_j$를 써서 벡터를 고유공간의 조각으로 나눈다. (3)은 $H$의 차원에 관한 귀납법으로, 이미 쪼갠 조각을 사상 하나로 더 쪼갠다.
:::

:::hint
$\ell_1(T) + \cdots + \ell_r(T) = i_V$이고 $\ell_j(T)$의 값은 모두 $\mu_j$에 대한 고유공간에 든다는 것을 보인다.
:::

:::hint
(5)의 (ii)에서는 $(S + T)^l - T^l$을 $S$로 묶어 낸다.
:::

:::proof
**쓰는 사실.** "대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], "고윳값의 (n)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "서로소의 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]], "불변의 (n)"은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (n)이다. 합성 기호 $\circ$는 자주 생략한다.

**1의 증명.** (가)이면 (나)이다. $V = \{0_V\}$이면 길이 $0$인 열을 잡고, 아니면 고윳값의 (4)의 고유벡터로 된 기저를 잡는다.

(나)이면 (가)이다. $V = \{0_V\}$이면 정의이다. $V \ne \{0_V\}$이면 생성하는 열은 기저인 부분열을 가지므로([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (1)) 고유벡터로 된 기저가 있고, 고윳값의 (4)에 의해 $T$는 대각화 가능이다.

(나)이면 (다)이다. 열의 항들의 고윳값을 겹치지 않게 늘어놓은 열을 $\mu_1, \dots, \mu_r$이라 하고 $f$를 (다)와 같이 둔다. 열의 항 $v$의 고윳값이 $\mu_j$이면, $f = g(X - \mu_j)$인 $g$가 있어 $f(T)v = g(T)(Tv - \mu_j v) = 0_V$이다(대입의 (4)의 (ii)). 생성하는 열 위에서 $0_V$이므로 $f(T) = o$이다. $V = \{0_V\}$이면 $r = 0$, $f = 1$이고 $f(T) = i_V = o$이다.

(다)이면 (나)이고 마지막 문장이 성립한다. $r = 0$이면 $f(T) = i_V = o$이므로 $V = \{0_V\}$이고 모두 성립한다. $r \ge 1$이라 하자. $j \ne k$이면 $X - \mu_j$와 $X - \mu_k$는 서로소이므로(서로소의 (5)) 아이디얼 $(X - \mu_j)\mathbb{C}[X]$들은 쌍마다 서로소이다([[comaximal-ideals|서로소인 아이디얼]]의 (6)). [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 $j$마다 $\ell_j \in \mathbb{C}[X]$가 있어, $\ell_j - 1$은 $X - \mu_j$로 나누어떨어지고 $k \ne j$이면 $\ell_j$는 $X - \mu_k$로 나누어떨어진다. $\ell_1 + \cdots + \ell_r - 1$과 $(X - \mu_j)\ell_j$는 모든 $X - \mu_k$로 나누어떨어지므로 $f$로 나누어떨어진다(서로소의 (3)과 (4)의 (ii)를 되풀이한다). $f(T) = o$이므로 대입의 (5)의 (iii)에 의해
$$
\begin{aligned}
&\ell_1(T) + \cdots + \ell_r(T) = i_V, \\
&(T - \mu_j i_V)\,\ell_j(T) = o
\end{aligned}
$$
이다. 따라서 모든 $v \in V$는 $\ell_j(T)v \in \operatorname{Ker}(T - \mu_j i_V)$의 합이다. 곧 고유공간들의 합은 $V$이다. 서로 다른 $\mu_j$에 대한 고유공간의 원소의 합이 $0_V$이면 각각 $0_V$이므로(고윳값의 (3)의 (i)) [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)에 의해 내부 직합이다. 각 고유공간의 기저를 이어 붙인 열은 고유벡터로 되어 있고 $V$를 생성하므로 (나)이다. 끝으로 $Tv = \mu v$이고 $v \ne 0_V$이면 $0_V = f(T)v = f(\mu)v$이므로 $f(\mu) = 0$이고 $\mu$는 $\mu_j$ 가운데 하나이다.

**2의 증명.** (1)의 $f$를 잡는다. 포함 $\iota : W \to V$는 $\iota \circ T|_W = T \circ \iota$를, 표준 사상 $\pi : V \to V/W$([[quotient-module|몫가군]])는 $\pi \circ T = \bar{T} \circ \pi$를 만족한다. 대입의 (8)의 (i)에 의해 $\iota \circ f(T|_W) = f(T) \circ \iota = o$이고 $\iota$가 단사이므로 $f(T|_W) = o$이다. $f(\bar{T}) \circ \pi = \pi \circ f(T) = o$이고 $\pi$가 전사이므로 $f(\bar{T}) = o$이다. $T' = \varphi \circ T \circ \varphi^{-1}$이면 $\varphi \circ T = T' \circ \varphi$이므로 $f(T') \circ \varphi = \varphi \circ f(T) = o$이고 $f(T') = o$이다. 세 경우 모두 (1)에 의해 대각화 가능이다.

**3의 증명.** (i) $m = \dim_{\mathbb{C}} H$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $m = 0$이면 $H^\vee = \{o\}$이고 $V_o = V$이다. $V \ne \{0_V\}$이면 $r = 1$이고, $V = \{0_V\}$이면 $r = 0$이다.

$m \ge 1$이고 $m - 1$에서 성립한다고 하자. $H$의 기저 $h_1, \dots, h_m$을 잡고 $H' = \operatorname{span}_{\mathbb{C}}(h_1, \dots, h_{m-1})$, $h = h_m$이라 하자. $\rho|_{H'}$에 귀납 가정을 써서, $\lambda' \in (H')^\vee$의 동시 고유공간 $V'_{\lambda'}$이 $\{0_V\}$가 아닌 $\lambda'$의 목록 $\lambda'_1, \dots, \lambda'_s$를 얻는다. $V$는 $V'_1 = V'_{\lambda'_1}, \dots, V'_s = V'_{\lambda'_s}$의 내부 직합이다. $v \in V'_i$이고 $h' \in H'$이면
$$
\begin{aligned}
\rho(h')\rho(h)v &= \rho(h)\rho(h')v \\
&= \lambda'_i(h')\,\rho(h)v
\end{aligned}
$$
이므로 $V'_i$는 $\rho(h)$-불변이다. (2)와 (1)에 의해 $V'_i$는 서로 다른 복소수 $\mu_{i,1}, \dots, \mu_{i,r_i}$에 대한 $\rho(h)|_{V'_i}$의 고유공간들의 내부 직합이고, $\{0_V\}$인 것은 뺀다. $(i, j)$마다 $H'$에서 $\lambda'_i$와 같고 $h$에서 $\mu_{i,j}$인 $\lambda_{i,j} \in H^\vee$가 정확히 하나 있다([[dual-space|쌍대공간과 쌍대기저]]의 (1)). $\rho$가 선형이므로 $\mu_{i,j}$에 대한 그 고유공간은 $V_{\lambda_{i,j}}$이다.

이 $\lambda_{i,j}$들은 서로 다르다. $i$가 다르면 $H'$에서 다르고, $i$가 같고 $j$가 다르면 $h$에서 다르다. $V$는 $V_{\lambda_{i,j}}$ 전체의 내부 직합이다. 합이 $V$인 것은 분명하고, 각 $V_{\lambda_{i,j}}$의 원소의 합이 $0_V$이면 $i$마다 묶은 합이 $V'_i$의 원소이므로 각각 $0_V$이고, 다시 $V'_i$ 안의 내부 직합에 의해 항마다 $0_V$이다.

끝으로 $\lambda \in H^\vee$이고 $V_\lambda \ne \{0_V\}$라 하자. $V_\lambda \subseteq V'_{\lambda|_{H'}}$이므로 $\lambda|_{H'} = \lambda'_i$인 $i$가 있고, $V_\lambda$의 $0_V$가 아닌 원소는 $\lambda(h)$에 속하는 $\rho(h)|_{V'_i}$의 고유벡터이다. (1)에 의해 $\lambda(h) = \mu_{i,j}$인 $j$가 있고 $\lambda = \lambda_{i,j}$이다. 따라서 $\lambda_{i,j}$ 전체가 (i)의 목록이다.

(ii) $W$ 위의 $\rho(h)|_W$들도 서로 교환하고 (2)에 의해 대각화 가능이다. $h$를 $\rho(h)|_W$로 보내는 사상에 (i)을 쓴다. $W$ 안의 동시 고유공간은 $W \cap V_\lambda$이므로, 이것이 $\{0_V\}$가 아닌 $\lambda$는 모두 $\lambda_1, \dots, \lambda_r$에 있다. $\{0_V\}$인 것을 끼워 넣어도 내부 직합이다.

**4의 증명.** (1)에 의해 $V$는 $T$의 고유공간들의 합이다. $S$는 $T$와 교환하므로 각 고유공간 $U$는 $S$-불변이고(불변의 (1)의 (ii)), (2)와 (1)에 의해 $U$는 $S|_U$의 고유벡터의 열로 생성된다. 이 벡터들은 $S$와 $T$의 공통 고유벡터이고, $Sv = \beta v$, $Tv = \mu v$이면 $(S + T)v = (\beta + \mu)v$, $STv = \beta\mu v$이다. 모두 모으면 $S + T$와 $ST$의 고유벡터로 된, $V$를 생성하는 열이므로 (1)에 의해 둘은 대각화 가능이다. $\alpha T$에는 $T$의 고유벡터를 그대로 쓴다.

**5의 증명.** (i) [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (1)의 (i)에 의해 $T$의 고윳값은 $0$뿐이다. (1)에 의해 $V$는 $Tv = 0_V$인 $v$들로 생성되므로 $T = o$이다.

(ii) $S^k = o$, $T^l = o$인 자연수 $k$, $l$을 잡고 $A = S + T$라 하자. $A$와 $T$는 교환하므로
$$
\begin{aligned}
A^l - T^l &= (A - T)\,Q, \\
Q &= \sum_{j=0}^{l-1} A^{l-1-j}\, T^{j}
\end{aligned}
$$
이다(오른쪽을 전개하면 이웃한 항이 지워진다). $A - T = S$이고 $T^l = o$이므로 $A^l = SQ$이다. $S$는 $A$와 $T$와 교환하므로 $Q$와도 교환하고, $A^{lk} = (SQ)^k = S^k Q^k = o$이다.

(iii) $S^k = o$이면 $(ST)^k = S^k T^k = o$이다.
:::

## 예시와 반례

:::example[두 사상으로 함께 쪼개기]
$\mathbb{C}^3$ 위에서 $S = \operatorname{diag}(1, 1, 2)$와 $T = \operatorname{diag}(5, 7, 7)$이 정하는 두 사상을 봅시다. $S$만으로는 $e_1$과 $e_2$를, $T$만으로는 $e_2$와 $e_3$을 가르지 못합니다. $H = \mathbb{C}^2$이고 $\rho(a, b) = aS + bT$라 하면 동시 고유공간은 $e_1$, $e_2$, $e_3$이 하나씩 생성하고, 그 선형 범함수는 $(a, b)$에서 각각 $a + 5b$, $a + 7b$, $2a + 7b$입니다. 셋이 서로 다르므로 (3)의 분해는 $1$차원 셋입니다.
:::

:::example[제곱하면 항등이 되는 사상]
$T^2 = i_V$이면 $f = (X - 1)(X + 1)$에 대하여 $f(T) = o$이고 $1 \ne -1$이므로 (1)에 의해 $T$는 대각화 가능입니다. $V$는 $Tv = v$인 $v$ 전체와 $Tv = -v$인 $v$ 전체의 내부 직합입니다. $T = i_V$이면 뒤의 것은 $\{0_V\}$입니다. (1)의 (다)의 열에는 고윳값이 아닌 수가 섞여 있어도 됩니다.
:::

:::counterexample[교환하지 않으면 합이 대각화 가능이 아닐 수 있다]
$\mathbb{C}^2$ 위에서
$$
S = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}, \quad
T = \begin{pmatrix} -1 & 0 \\ 0 & 0 \end{pmatrix}
$$
을 봅시다. 둘 다 고윳값이 서로 다른 두 수이므로 대각화 가능입니다. 그런데 합은 $(1, 2)$ 성분만 $1$인 행렬이고 제곱하면 $O$입니다. $O$가 아닌 멱영사상이므로 (5)의 (i)에 의해 대각화 가능이 아닙니다. $ST = -E_{1,1}$이고 $TS = -E_{1,1} - E_{1,2}$이므로 둘은 교환하지 않습니다($E_{i,j}$는 $(i, j)$ 성분만 $1$인 행렬).
:::

:::counterexample[교환하지 않는 멱영사상의 합]
$X = E_{1,2}$와 $Y = E_{2,1}$은 제곱이 $O$인 $2 \times 2$ 행렬입니다. 그러나 $(X + Y)^2 = I_2$이므로 $X + Y$는 멱영이 아닙니다. $XY = E_{1,1}$도 멱영이 아닙니다. (5)의 (ii)와 (iii)에서 교환한다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T$의 불변 부분공간 $W$에서 $T|_W$와, $V/W$에서 $\bar{T}$가 대각화 가능이면 $T$도 대각화 가능인가?]
아닙니다. $\mathbb{C}^2$ 위에서 $(1, 2)$ 성분만 $1$인 행렬이 정하는 $T$와 $W = \operatorname{span}_{\mathbb{C}}(e_1)$을 봅시다. $T|_W$와 $\bar{T}$는 $1$차원 공간 위의 영사상이라 대각화 가능이지만 $T$는 $o$가 아닌 멱영사상이므로 대각화 가능이 아닙니다. (2)의 역은 성립하지 않습니다.
:::

:::check[(3)에서 $H = \{0_H\}$이면 분해는 어떻게 되는가?]
$H^\vee$의 원소는 영사상 $o$ 하나이고 $V_o = V$입니다. $V \ne \{0_V\}$이면 조각이 하나인 분해이고, $V = \{0_V\}$이면 조각이 없는 분해입니다. 조각의 개수는 $\dim_{\mathbb{C}} V$를 넘지 않습니다. $\{0_V\}$가 아닌 조각마다 차원이 $1$ 이상이기 때문입니다.
:::

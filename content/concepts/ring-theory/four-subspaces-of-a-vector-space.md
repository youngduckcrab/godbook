---
title: 네 부분공간에서는 끝나지 않는다
title_en: Four Subspaces Give Infinitely Many Indecomposables
aliases: [네 부분공간 문제, 네 직선의 배치, 네 부분공간의 배치와 선형사상, four subspace problem, quadruples of subspaces, four lines in a plane]
kind: theorem
field: ring-theory
msc: ["16G20", "16G60", "15A21"]
level: undergrad
summary: 선형사상 하나마다 네 부분공간의 배치가 하나 생기고, 두 선형사상이 켤레인 것은 두 배치가 동형인 것과 같다. 그래서 네 부분공간의 배치에는 어떤 체 위에서나 더 나눌 수 없는 것이 끝없이 많다. 평면의 네 직선의 배치는 체의 원소의 개수보다 많고, 유한체에서는 원소의 개수에 4를 더한 것이다.
requires:
  - field
  - representation-of-a-quiver
  - indecomposable-module
  - three-subspaces-of-a-vector-space
  - quiver
  - indecomposable-modules-over-a-polynomial-ring
  - module-of-a-linear-map
  - tree
  - sinks-sources-and-admissible-orderings
  - reflection-functors-and-indecomposables
  - extension-by-zero-from-a-subquiver
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "10절 머리말, p.33; 10.3절, Lemma 10.3.1, p.35; 1.4절, p.3"
    checked: original
    note: "1.4절은 n-부분공간 퀴버의 표현이 기본적으로 정해진 공간의 n 개 부분공간의 배치라고 적는다. 10절 머리말은 n-부분공간 퀴버의 바탕 그래프가 n ≤ 3 이면 딘킨, n = 4 이면 유클리드라고 적는다. Lemma 10.3.1 은 r-크로네커 퀴버의 표현을 r + 2 개의 부분공간의 배치로 옮기는 함자가 Hom 을 보존한다는 것이다. r = 2 이고 첫 사상이 항등함수인 경우가 (1)의 배치이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이다. 표현과 차원벡터는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 부분공간의 배치와 그 동형, 배치의 표현 $\mathsf{A}(E; U_1, \dots, U_n)$은 [[three-subspaces-of-a-vector-space|부분공간의 배치와 세 부분공간]]의 것이다. 벡터공간과 표현은 모두 유한차원이다. 벡터공간 $M$과 선형사상 $T : M \to M$이 정하는 고리 [[quiver|퀴버]]의 표현을 $(M, T)$로 쓴다([[indecomposable-modules-over-a-polynomial-ring|고리 퀴버의 직기약 표현]]).

**선형사상이 정하는 배치.** $M \oplus M$은 $M$의 원소의 순서쌍 $(x, x')$ 전체의 벡터공간이다. $(M, T)$에 대하여 배치 $\mathsf{G}(M, T) = (M \oplus M; U_1, U_2, U_3, U_4)$를
$$
\begin{aligned}
U_1 &= \{(x, 0) : x \in M\}, \\
U_2 &= \{(0, x) : x \in M\}, \\
U_3 &= \{(x, x) : x \in M\}, \\
U_4 &= \{(x, Tx) : x \in M\}
\end{aligned}
$$
로 정한다.

다음이 성립한다.

1. (사상의 대응) $P \in \operatorname{Hom}((M, T), (M', T'))$, 곧 $P \circ T = T' \circ P$인 선형사상 $P : M \to M'$에, $(x, x')$을 $(Px, Px')$으로 보내는 선형사상을 대응시키자. 이것은 $\operatorname{Hom}((M, T), (M', T'))$에서 $\mathsf{A}(\mathsf{G}(M, T))$에서 $\mathsf{A}(\mathsf{G}(M', T'))$으로의 사상의 공간으로의 동형사상을 주고, 합성과 항등사상을 보존한다. 따라서 $\mathsf{G}(M, T)$와 $\mathsf{G}(M', T')$이 동형인 것은 정확히 $(M, T) \cong (M', T')$일 때이고, $\mathsf{A}(\mathsf{G}(M, T))$가 직기약 표현인 것은 정확히 $(M, T)$가 직기약 표현일 때이다.
2. (모든 체에서 끝없이 많다) $p \in F[X]$가 모닉 기약 다항식이고 $m \ge 1$일 때 $M = F[X]/p^mF[X]$라 하고 $M$에서 $X$를 곱하는 사상을 $\mu_X$라 하면, $\mathsf{A}(\mathsf{G}(M, \mu_X))$는 차원벡터가 $d = m \deg p$에 대하여 $(d, d, d, d, 2d)$인 $4$-부분공간 퀴버의 직기약 표현이고, 쌍 $(p, m)$이 다르면 동형이 아니다. 특히 $\mathsf{A}(\mathsf{G}(F^m, T_{J_m(0)}))$($m = 1, 2, 3, \dots$)은 어느 둘도 동형이 아닌 직기약 표현이다.
3. (평면의 네 직선) $V$가 $4$-부분공간 퀴버의 표현이고 차원벡터가 $(1, 1, 1, 1, 2)$라 하자.
   - (i) $V$가 직기약 표현인 것은 정확히, $V \cong \mathsf{A}(E; L_1, L_2, L_3, L_4)$이고 $L_1, L_2, L_3, L_4$ 가운데 서로 다른 것이 셋 이상인 배치가 있을 때이다.
   - (ii) $\lambda \in F$일 때 $F^2$과 그 네 직선 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$, $F(1, \lambda)$를 차례로 적은 배치를 $\mathsf{H}_\lambda$로 쓴다. $\mathsf{H}_\lambda$는 $\mathsf{G}(F, T)$와 동형이다. 여기서 $T$는 $\lambda$를 곱하는 사상이다. $\lambda \ne \mu$이면 $\mathsf{H}_\lambda$와 $\mathsf{H}_\mu$는 동형이 아니다. 네 직선이 모두 다른 배치는 정확히 하나의 $\lambda \in F - \{0, 1\}$에 대한 $\mathsf{H}_\lambda$와 동형이다.
   - (iii) $\{i, j\}$가 $\{1, 2, 3, 4\}$의 원소가 둘인 부분집합이라 하자. $E$가 $2$차원이고 $L_i = L_j$이며 그 밖에는 서로 다른 네 직선의 배치 $(E; L_1, L_2, L_3, L_4)$가 있고, 이런 배치는 모두 동형이다.
   - (iv) $F$의 원소가 유한한 $q$개이면 차원벡터가 $(1, 1, 1, 1, 2)$인 직기약 표현은 동형을 빼고 정확히 $q + 4$개이다. $F$가 무한 체이면, 자연수 $N$마다 이 차원벡터를 갖고 어느 둘도 동형이 아닌 직기약 표현 $N$개가 있다.
4. (꼭짓점 하나에 화살표 넷) $Q$가 단순 퀴버이고 어떤 꼭짓점 $v$가 네 개 이상의 화살표의 끝(시작점이나 끝점)이라 하자. 화살표의 방향과 $F$가 무엇이든, $N \ge 0$마다 $Q$의 직기약 표현 $N$개로서 어느 둘도 동형이 아닌 것이 있다.
:::

:::english
Let $F$ be a field. All vector spaces and representations are finite-dimensional. For a vector space $M$ and a linear map $T : M \to M$ write $(M, T)$ for the representation of the loop quiver that they define. Arrangements of subspaces, their isomorphisms, and the representation $\mathsf{A}(E; U_1, \dots, U_n)$ of an arrangement are as defined for arrangements of subspaces.

**The arrangement of a linear map.** Let $M \oplus M$ be the vector space of all ordered pairs $(x, x')$ of elements of $M$. For $(M, T)$ define the arrangement $\mathsf{G}(M, T) = (M \oplus M; U_1, U_2, U_3, U_4)$ by
$$
\begin{aligned}
U_1 &= \{(x, 0) : x \in M\}, \\
U_2 &= \{(0, x) : x \in M\}, \\
U_3 &= \{(x, x) : x \in M\}, \\
U_4 &= \{(x, Tx) : x \in M\}.
\end{aligned}
$$

Then the following hold.

1. (Correspondence of morphisms) To $P \in \operatorname{Hom}((M, T), (M', T'))$, that is, to a linear map $P : M \to M'$ with $P \circ T = T' \circ P$, assign the linear map sending $(x, x')$ to $(Px, Px')$. This gives an isomorphism from $\operatorname{Hom}((M, T), (M', T'))$ to the space of morphisms from $\mathsf{A}(\mathsf{G}(M, T))$ to $\mathsf{A}(\mathsf{G}(M', T'))$, and it preserves composition and identities. Hence $\mathsf{G}(M, T)$ and $\mathsf{G}(M', T')$ are isomorphic exactly when $(M, T) \cong (M', T')$, and $\mathsf{A}(\mathsf{G}(M, T))$ is indecomposable exactly when $(M, T)$ is indecomposable.
2. (Infinitely many over every field) Let $p \in F[X]$ be a monic irreducible polynomial, let $m \ge 1$, let $M = F[X]/p^mF[X]$ and let $\mu_X$ be multiplication by $X$ on $M$. Then $\mathsf{A}(\mathsf{G}(M, \mu_X))$ is an indecomposable representation of the $4$-subspace quiver with dimension vector $(d, d, d, d, 2d)$, where $d = m \deg p$, and different pairs $(p, m)$ give non-isomorphic representations. In particular the $\mathsf{A}(\mathsf{G}(F^m, T_{J_m(0)}))$ ($m = 1, 2, 3, \dots$) are indecomposable and no two of them are isomorphic.
3. (Four lines in a plane) Let $V$ be a representation of the $4$-subspace quiver with dimension vector $(1, 1, 1, 1, 2)$.
   - (i) $V$ is indecomposable exactly when there is an arrangement with $V \cong \mathsf{A}(E; L_1, L_2, L_3, L_4)$ in which at least three of $L_1, L_2, L_3, L_4$ are different.
   - (ii) For $\lambda \in F$ let $\mathsf{H}_\lambda$ be the arrangement of $F^2$ and its four lines $F(1, 0)$, $F(0, 1)$, $F(1, 1)$, $F(1, \lambda)$, listed in this order. It is isomorphic to $\mathsf{G}(F, T)$, where $T$ is multiplication by $\lambda$. If $\lambda \ne \mu$, then $\mathsf{H}_\lambda$ and $\mathsf{H}_\mu$ are not isomorphic. An arrangement of four pairwise different lines is isomorphic to $\mathsf{H}_\lambda$ for exactly one $\lambda \in F - \{0, 1\}$.
   - (iii) Let $\{i, j\}$ be a two-element subset of $\{1, 2, 3, 4\}$. There is an arrangement $(E; L_1, L_2, L_3, L_4)$ of four lines in a $2$-dimensional $E$ with $L_i = L_j$ and with no other coincidences, and all such arrangements are isomorphic.
   - (iv) If $F$ has a finite number $q$ of elements, then up to isomorphism there are exactly $q + 4$ indecomposable representations with dimension vector $(1, 1, 1, 1, 2)$. If $F$ is infinite, then for every natural number $N$ there are $N$ pairwise non-isomorphic indecomposable representations with this dimension vector.
4. (Four arrows at one vertex) Let $Q$ be a simple quiver and suppose that some vertex $v$ is an end (source or target) of at least four arrows. Whatever the directions of the arrows and whatever $F$ is, for every $N \ge 0$ there are $N$ pairwise non-isomorphic indecomposable representations of $Q$.
:::

## 직관

평면에서 원점을 지나는 직선 셋은 좌표를 잘 잡으면 언제나 $x$축, $y$축, 대각선이 됩니다. 넷째 직선을 그리면 사정이 달라집니다. 앞의 세 직선을 제자리에 두는 좌표 변환은 전체를 같은 배율로 늘리는 것뿐이어서 넷째 직선은 더 움직일 수 없습니다. 그 기울기 $\lambda$가 배치에 새겨진 숫자로 남습니다. 네 직선의 배치에는 연속적으로 변할 수 있는 눈금이 하나 달려 있는 셈입니다.

같은 생각을 차원이 큰 공간에 옮기면 기울기 자리에 선형사상이 들어갑니다. $U_1$과 $U_2$는 가로축과 세로축, $U_3$은 항등함수의 그래프, $U_4$는 $T$의 그래프입니다. 앞의 셋을 제자리에 두는 좌표 변환은 두 축에 같은 $P$를 쓰는 것이고, 그때 $T$는 $PTP^{-1}$로 바뀝니다. 그래서 네 부분공간의 분류에는 선형사상의 분류가 통째로 들어 있습니다. 조르당 블록은 크기를 끝없이 키울 수 있으므로 조각의 목록도 끝나지 않습니다.

체가 유한하면 기울기로 쓸 숫자가 유한 개뿐입니다. 그래도 목록이 끝나지 않는 까닭은 조르당 블록의 크기 때문입니다. 무한 체에서는 두 가지 까닭이 함께 있습니다.

## 증명

:::idea
네 부분공간을 보존하는 선형사상을 직접 계산하면 두 성분에 같은 $P$가 나오고 $T$와 바꾸어 쓸 수 있다는 조건이 남는다. 평면의 네 직선은 앞의 세 직선을 표준 모양으로 옮긴 뒤 넷째 직선을 읽는다.
:::

:::hint
$\varphi : M \oplus M \to M' \oplus M'$이 $U_1$과 $U_2$를 보존하면 $\varphi(x, x') = (Px, Rx')$이다. $U_3$과 $U_4$는 각각 무엇을 말하는가?
:::

:::hint
(4)에서는 $v$와 이웃 네 개만 남긴 부분 퀴버를 잡고, 싱크에서의 반사로 화살표를 모두 $v$ 쪽으로 돌린다.
:::

:::proof
**(1)의 증명.** 부분공간의 배치와 세 부분공간의 (1)의 (i)에 의해, 두 배치의 표현 사이의 사상은 모든 $k$에서 $\varphi(U_k) \subseteq U'_k$인 선형사상 $\varphi : M \oplus M \to M' \oplus M'$과 합성을 보존하며 대응한다. $P \circ T = T' \circ P$인 $P$에서 $\varphi(x, x') = (Px, Px')$으로 두면 $\varphi(x, 0) = (Px, 0)$, $\varphi(0, x) = (0, Px)$, $\varphi(x, x) = (Px, Px)$, $\varphi(x, Tx) = (Px, PTx) = (Px, T'Px)$이므로 이 조건을 만족한다. $P$를 $\varphi$로 보내는 함수는 선형이고 합성과 항등함수를 보존하며, $\varphi(x, 0) = (Px, 0)$이므로 단사이다.

전사임을 보이자. $\varphi$가 조건을 만족하면 $U_1$, $U_2$에서 $\varphi(x, 0) = (Px, 0)$, $\varphi(0, x) = (0, Rx)$인 선형사상 $P, R : M \to M'$이 있고 $\varphi(x, x') = (Px, Rx')$이다. $U_3$에서 $(Px, Rx) \in U'_3$이므로 $P = R$이다. $U_4$에서 $(Px, PTx) \in U'_4$이므로 $PTx = T'Px$이다. 따라서 $\varphi$는 $P$에서 나온다.

이 대응은 합성과 항등사상을 보존하는 전단사이므로, 퀴버의 표현과 사상의 (2)에 의해 $(M, T) \cong (M', T')$인 것과 두 배치의 표현이 동형인 것은 같다. 뒤의 것은 배치가 동형이라는 것과 같다. $M = \{0\}$인 것은 $M \oplus M = \{0\}$인 것과 같으므로 $(M, T)$가 영표현인 것과 $\mathsf{A}(\mathsf{G}(M, T))$가 영표현인 것은 같다. 영표현이 아닐 때, 대응에 의해 $e \circ e = e$인 자기준동형이 $0$과 항등사상뿐이라는 조건은 양쪽에서 같다. 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 한쪽이 직기약 표현인 것은 정확히 다른 쪽이 직기약 표현일 때이다.

**(2)의 증명.** $M = F[X]/p^mF[X]$라 하자. [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (3)의 (ii)에 의해 $M_{\mu_X}$는 $F[X]$-가군 $F[X]/p^mF[X]$이다. 고리 퀴버의 직기약 표현의 (1)의 (i)에 의해 $(M, \mu_X)$는 직기약 표현이고 $\dim_F M = m \deg p = d$이다. (1)에 의해 $\mathsf{A}(\mathsf{G}(M, \mu_X))$는 직기약 표현이다. $x$를 $(x, 0)$, $(0, x)$, $(x, x)$, $(x, Tx)$로 보내는 함수는 $M$에서 $U_1, U_2, U_3, U_4$로의 동형사상이고 $\dim_F (M \oplus M) = 2d$이므로 차원벡터는 $(d, d, d, d, 2d)$이다. $(p', m')$도 이런 쌍이고 $M' = F[X]/p'^{m'}F[X]$라 하자. 두 배치의 표현이 동형이면 (1)에 의해 $(M, \mu_X) \cong (M', \mu_X)$이다. 그러면 선형사상이 정하는 가군의 (5)에 의해 두 $F[X]$-가군이 동형이고, 고리 퀴버의 직기약 표현의 (1)의 (ii)에 의해 $p = p'$, $m = m'$이다. 특히 뒤의 문장은 고리 퀴버의 직기약 표현의 (5)와 (1)에서 나온다.

**(3)의 (i)의 증명.** $V$가 직기약 표현이라 하자. $V$의 차원벡터는 $\mathsf{S}_k$의 것이 아니므로 부분공간의 배치와 세 부분공간의 (1)의 (iii)에 의해 $V \cong \mathsf{A}(E; L_1, L_2, L_3, L_4)$이고, $\dim_F E = 2$, $\dim_F L_k = 1$이다. 서로 다른 $L_k$가 둘 이하라 하면, $L_1, \dots, L_4$가 모두 $E^{(1)}$이나 $E^{(2)}$와 같도록 $E$의 서로 다른 $1$차원 부분공간 $E^{(1)}$, $E^{(2)}$를 잡을 수 있다. $E$가 $2$차원이므로 $E^{(1)}, E^{(2)}$는 이 배치를 나누고, 같은 항목의 (1)의 (ii)에 의해 표현은 영표현이 아닌 두 부분표현의 내부 직합이다. 이것은 모순이다.

거꾸로 서로 다른 것이 셋 이상이라 하자. $L_i, L_j, L_k$가 서로 다르면 배치 $(E; L_i, L_j, L_k)$는 $\mathsf{Y}$와 동형이다. 둘씩의 교집합과 셋의 교집합은 $\{0\}$이고 셋의 합은 $E$이므로, 부분공간의 배치와 세 부분공간의 (6)의 아홉 차원이 $\mathsf{Y}$의 것과 같기 때문이다.

(ㄱ) 따라서 $L_i$를 $F(1, 0)$으로, $L_j$를 $F(0, 1)$로, $L_k$를 $F(1, 1)$로 보내는 동형사상 $E \to F^2$이 있다. 또 세 직선 $L_i, L_j, L_k$를 저마다 자신 안으로 보내는 선형사상 $E \to E$는 상수를 곱하는 사상이다. 이것은 같은 항목의 (2)의 증명에서 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$에 대해 계산한 것이다.

(ㄱ)과 그 항목의 (1)의 (i)에 의해 $\mathsf{A}(E; L_1, L_2, L_3, L_4)$의 자기준동형은 상수배뿐이고, 직기약가군과 직기약 표현의 (6)에 의해 이것은 직기약 표현이다.

**(3)의 (ii)의 증명.** $M = F$이고 $T$가 $\lambda$를 곱하는 사상이면 $U_1, \dots, U_4$는 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$, $F(1, \lambda)$이므로 $\mathsf{G}(F, T)$는 $\mathsf{H}_\lambda$이다. $\varphi$가 $\mathsf{H}_\lambda$에서 $\mathsf{H}_\mu$로의 동형사상이면 $\varphi$는 앞의 세 직선을 저마다 자신으로 보내므로 (ㄱ)에 의해 상수를 곱하는 사상이다. 따라서 $F(1, \lambda) = F(1, \mu)$이고 $\lambda = \mu$이다.

네 직선이 모두 다르면 (ㄱ)에 의해 $L_1, L_2, L_3$을 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$로 보내는 동형사상이 있다. 그것이 $L_4$를 보낸 직선을 $F(a, b)$라 하자. 이 직선은 $F(0, 1)$이 아니므로 $a \ne 0$이고 $F(a, b) = F(1, \lambda)$인 $\lambda \in F$가 있다. $F(1, 0)$도 $F(1, 1)$도 아니므로 $\lambda \ne 0$, $\lambda \ne 1$이다. $\lambda$가 하나뿐이라는 것은 앞에서 보였다.

**(3)의 (iii)의 증명.** $\{1, 2, 3, 4\} - \{i\}$의 세 원소 $j, k, l$에 $F^2$의 세 직선 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$을 하나씩 주고 $L_i = L_j$로 두면 이런 배치이다. $(E; L_1, L_2, L_3, L_4)$와 $(E'; L'_1, L'_2, L'_3, L'_4)$가 둘 다 이런 배치이면 $L_j, L_k, L_l$은 서로 다르고 $L'_j, L'_k, L'_l$도 그렇다. (ㄱ)의 두 동형사상을 이으면 $L_j, L_k, L_l$을 $L'_j, L'_k, L'_l$로 보내는 동형사상 $E \to E'$을 얻고, 이것은 $L_i = L_j$를 $L'_i = L'_j$로 보낸다.

**(3)의 (iv)의 증명.** (i)에 의해 직기약 표현은 네 직선이 모두 다른 배치이거나 정확히 한 쌍만 같은 배치에서 나온다. 서로 다른 것이 셋 이상이기 때문이다. 동형인 배치에서는 같은 직선의 쌍이 같으므로 이 경우들은 서로 동형이 아니다. (ii)에 의해 앞의 것은 $F - \{0, 1\}$의 원소마다 하나씩이고, (iii)에 의해 뒤의 것은 원소가 둘인 부분집합 여섯 개마다 하나씩이다. $F$의 원소가 $q$개이면 모두 $(q - 2) + 6 = q + 4$개이다. $F$가 무한 체이면 서로 다른 $\lambda_1, \dots, \lambda_N \in F - \{0, 1\}$이 있고, $\mathsf{H}_{\lambda_1}, \dots, \mathsf{H}_{\lambda_N}$의 표현이 구하는 것이다.

**(4)의 증명.** $v$를 끝으로 갖는 서로 다른 네 화살표 $b_1, b_2, b_3, b_4$를 잡고 $b_k$의 $v$ 아닌 끝을 $w_k$라 하자. $Q$는 단순 퀴버이므로 $w_1, \dots, w_4$는 $v$와 다르고 서로 다르다. 퀴버의 (2)의 (i)에 의해 꼭짓점이 $v, w_1, \dots, w_4$이고 화살표가 $b_1, \dots, b_4$인 $Q$의 부분 퀴버 $Q'$이 있다. $Q'$은 단순 퀴버이고 $G_{Q'}$은 $v$가 나머지 넷과 이어진 그래프이므로 [[tree|숲]]이다. $Q''$을 $Q'$에서 모든 $b_k$의 방향을 $w_k \to v$로 정한 퀴버라 하자.

$Q''$은 $4$-부분공간 퀴버에서 꼭짓점과 화살표의 이름만 바꾼 것이다. 이름을 바꾸어도 표현의 조건은 같으므로 (2)에 의해 $Q''$에는 어느 둘도 동형이 아닌 직기약 표현 $N$개가 있다. [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (5)에 의해 $Q''$의 싱크의 열 $j_1, \dots, j_T$에서 차례로 뒤집어 $Q'$을 얻을 수 있다. 한 번 뒤집을 때마다 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (2)의 (ii)에 의해 그런 $N$개가 있다는 것이 이어지므로 $Q'$에도 어느 둘도 동형이 아닌 직기약 표현 $N$개가 있다. 이들을 [[extension-by-zero-from-a-subquiver|영으로 늘리면]] 직기약가군과 직기약 표현의 (5)의 (iii)과 부분 퀴버의 표현을 영으로 늘리기의 (2)의 (i)에 의해 $Q$의 직기약 표현이고 어느 둘도 동형이 아니다.
:::

## 예시와 반례

:::example[원소가 두 개인 체의 네 직선]
$F = \mathbb{F}_2$이면 $F^2$의 $1$차원 부분공간은 $F(1, 0)$, $F(0, 1)$, $F(1, 1)$ 셋뿐이라 네 직선이 모두 다를 수 없습니다. $F - \{0, 1\}$이 공집합이라는 것과 맞습니다. 남는 것은 한 쌍이 겹치는 여섯 배치이고, (3)의 (iv)의 $2 + 4 = 6$입니다. $F = \mathbb{F}_3$이면 직선이 넷이고 모두 다른 배치 하나가 더해져 $7$입니다.
:::

:::example[크기가 2인 조르당 블록에서 나온 배치]
$M = F^2$이고 $T(s, t) = (t, 0)$이면 $\mathsf{G}(M, T)$는 $F^4$의 네 평면
$$
\begin{aligned}
U_1 &= \{(s, t, 0, 0) : s, t \in F\}, \\
U_2 &= \{(0, 0, s, t) : s, t \in F\}, \\
U_3 &= \{(s, t, s, t) : s, t \in F\}, \\
U_4 &= \{(s, t, t, 0) : s, t \in F\}
\end{aligned}
$$
입니다. $U_1$, $U_2$, $U_3$은 둘씩 $\{0\}$에서 만나고, $U_4$는 $U_1$과 직선 $F(1, 0, 0, 0)$에서 만납니다. 이 배치는 더 나눌 수 없습니다. $T$ 대신 $0$을 곱하는 사상을 쓰면 $U_4 = U_1$이고, 이 배치는 평면의 네 직선의 배치 둘로 나뉩니다.
:::

:::counterexample[세 부분공간에서는 같은 방법이 무한히 많은 것을 주지 않는 까닭]
$\mathsf{G}(M, T)$에서 $U_3$을 빼면 $(M \oplus M; U_1, U_2, U_4)$가 남습니다. $U_1$과 $U_2$를 보존하는 사상은 $(Px, Rx')$이고 $U_4$의 조건은 $R \circ T = T' \circ P$입니다. $P$와 $R$을 따로 고를 수 있으므로 $T$의 계수만 남고, 조르당 블록의 크기는 보이지 않습니다. 세 부분공간의 배치가 아홉 가지 조각으로 끝나는 것과 맞습니다.
:::

## 확인 질문

:::check[네 직선의 배치 $\mathsf{H}_\lambda$ 에서 첫째 직선과 둘째 직선의 번호를 바꾸면 λ 는 무엇으로 바뀔까요?]
$\lambda \ne 0$이면 $\lambda^{-1}$로 바뀝니다. 두 좌표를 바꾸는 동형사상은 $F(1, 0)$과 $F(0, 1)$을 서로 바꾸고 $F(1, 1)$을 그대로 두며 $F(1, \lambda)$를 $F(\lambda, 1) = F(1, \lambda^{-1})$로 보냅니다. $\lambda$는 직선의 집합이 아니라 번호 붙은 네 직선에 달린 수입니다. $\lambda = 0$이면 $L_4 = L_1$이고, 번호를 바꾼 뒤에는 $L_4 = L_2$이므로 어떤 $\mathsf{H}_\mu$와도 동형이 아닌 배치가 됩니다.
:::

:::check[유한체에서도 (2)의 직기약 표현이 끝없이 많은데, 차원벡터를 하나 정하면 어떨까요?]
유한 개뿐입니다. 차원벡터 $d$를 정하면 표현은 정해진 크기의 행렬 네 개의 묶음과 동형이고, 유한체에서 그런 묶음은 유한 개입니다. 유한체에서 직기약 표현이 끝없이 많은 것은 차원벡터가 끝없이 커지기 때문입니다. 무한 체에서는 차원벡터 $(1, 1, 1, 1, 2)$ 하나만으로도 (3)의 (iv)처럼 개수에 끝이 없습니다.
:::

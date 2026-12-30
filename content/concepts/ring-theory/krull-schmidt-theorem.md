---
title: 크룰–슈미트 정리
title_en: Krull–Schmidt Theorem
aliases: [크룰–레마크–슈미트 정리, 직기약 분해의 유일성, 직합 중복도, 교환 성질, Krull–Schmidt theorem, Krull–Remak–Schmidt theorem, uniqueness of indecomposable decompositions, exchange property]
kind: theorem
field: ring-theory
msc: ["16D70", "16G20"]
level: undergrad
summary: 유한 길이인 가군을 직기약가군으로 나누는 방법은 동형과 순서를 빼면 하나뿐이다. 퀴버의 유한차원 표현도 그렇다. 그래서 직기약인 것마다 그것이 분해에 나타나는 횟수가 정해진다. 유한 길이가 아니면 성립하지 않을 수 있다.
requires: [set, function, injective-surjective-bijective, mathematical-induction, number-of-elements-is-unique, disjoint-union-count, complex-field, complex-conjugate, divisibility, field, ring, subring, integral-domain, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, quiver, representation-of-a-quiver, direct-sum-of-quiver-representations, representations-as-modules-over-the-path-algebra, indecomposable-module, local-endomorphism-ring]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 2.19 와 그 증명, p.29; 2.8 끝의 Exercise, p.29, Remark, p.30; Example 5.8, p.81"
    checked: original
    note: "대수의 유한차원 표현에 대해 증명한다. 항등사상을 θ_s = p₁ i'_s p'_s i₁ 들의 합으로 적고 하나가 동형사상임을 얻은 뒤, 나머지 조각끼리의 사상 h 가 단사임을 보이고 차원이 같다는 것으로 동형사상이라 한다. 이 항목은 유한 길이인 가군으로 적고, 한 조각을 바꿔 넣어도 내부 직합이라는 (1)을 먼저 보인 뒤 몫가군을 견주어 나머지끼리의 동형을 얻는다. Exercise 는 주기가 1 인 연속함수의 환 위에서 A ⊕ A ≅ M ⊕ M 이지만 A 와 M 이 동형이 아닌 직기약 가군을 들고, Remark 는 무한차원에서는 정리가 성립하지 않을 수 있으나 유한 길이에서는 성립한다고 적는다. (5)는 정수를 계수로 하는 다른 환에서 같은 모양의 예를 든다. 예시 '화살표 하나의 표현의 세 수'는 Example 5.8 의 분해에서 세 조각의 개수를 읽은 것이다."
  - ref: krause-quivers-reflection-functors
    loc: "Theorem 2.4.1, p.7"
    checked: original
    note: "퀴버의 유한차원 표현에 대해, 직기약 표현 Y 가 나타나는 횟수를 dim Hom(X, Y) − dim Rad(X, Y) 를 dim Hom(Y, Y) − dim Rad(Y, Y) 로 나눈 값으로 적어 분해와 무관함을 보인다. 이 항목의 증명은 근기를 쓰지 않고 한 조각씩 바꾸는 방법이어서 이것과 다르다."
  - ref: carlsson-de-silva-zigzag-persistence
    loc: "2.2 Decompositions of zigzag modules, Proposition 2.2, p.6"
    checked: original
    note: "한 줄 퀴버의 표현에 해당하는 지그재그 가군에 대해 직기약인 것으로의 분해가 순서와 동형을 빼고 하나라고 적는다. 증명은 가군에 대한 Lang 의 책의 정리의 증명이 그대로 통한다는 말로 대신한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$은 단위원을 갖는 [[ring|환]]이고 $M$, $M'$은 왼쪽 $R$-가군이다. 부분가군은 [[left-module|왼쪽 가군]]의 것, $\cong$은 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 것, 직합과 내부 직합은 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 것이다. 유한 길이는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 직기약가군과 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. $r$, $s$는 $0$ 이상인 정수이다.

1. (한 조각 바꾸기) $M$이 유한 길이이고, 부분가군 $K$, $L$의 내부 직합이며, 또 직기약가군인 부분가군 $N_1, \dots, N_s$의 내부 직합이라 하자. $L$이 직기약가군이면, 다음을 만족하는 $l \in \{1, \dots, s\}$이 있다. $j \ne l$인 $N_j$들의 합을 $N'$이라 하면 $L \cong N_l$이고, $M$은 $N'$, $L$의 내부 직합이며, $K \cong N'$이다.
2. (크룰–슈미트 정리) $M$이 유한 길이이고, 직기약가군인 부분가군 $M_1, \dots, M_r$의 내부 직합이면서 직기약가군인 부분가군 $N_1, \dots, N_s$의 내부 직합이면, $r = s$이고 모든 $k$에서 $M_k \cong N_{\sigma(k)}$인 전단사 $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$가 있다.
3. (직합 중복도) $M$이 유한 길이이고 $X$가 유한 길이인 직기약가군이라 하자. $M$이 직기약가군인 부분가군 $N_1, \dots, N_s$의 내부 직합일 때 $N_j \cong X$인 $j$의 개수는 이런 $N_1, \dots, N_s$를 어떻게 잡아도 같다. 이 개수를 $M$에서 $X$의 **직합 중복도**라 하고 $\operatorname{mult}_X(M)$으로 쓴다.
   - (i) $M \cong M'$이고 $X \cong X'$이면 $\operatorname{mult}_X(M) = \operatorname{mult}_{X'}(M')$이다.
   - (ii) $X_1, \dots, X_s$가 유한 길이인 직기약가군의 열이면 $\operatorname{mult}_X\bigl(\bigoplus_{j=1}^{s} X_j\bigr)$은 $X_j \cong X$인 $j$의 개수이다.
   - (iii) $M'$도 유한 길이이면 $\operatorname{mult}_X(M \oplus M') = \operatorname{mult}_X(M) + \operatorname{mult}_X(M')$이다.
4. (표현의 경우) $F$가 [[field|체]], $Q$가 [[quiver|퀴버]]이고 $V$가 $Q$의 $F$ 위의 유한차원 [[representation-of-a-quiver|표현]]이라 하자.
   - (i) $V$가 직기약 표현인 부분표현 $U^{(1)}, \dots, U^{(r)}$의 [[direct-sum-of-quiver-representations|내부 직합]]이면서 직기약 표현인 부분표현 $W^{(1)}, \dots, W^{(s)}$의 내부 직합이면, $r = s$이고 모든 $k$에서 $U^{(k)} \cong W^{(\sigma(k))}$인 전단사 $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$가 있다.
   - (ii) $X$가 유한차원인 직기약 표현이면, (i)의 분해에서 $U^{(k)} \cong X$인 $k$의 개수는 분해를 어떻게 잡아도 같다. 이것을 $V$에서 $X$의 **직합 중복도**라 하고 $\operatorname{mult}_X(V)$로 쓴다. [[representations-as-modules-over-the-path-algebra|가군]] $\mathsf{M}(V)$, $\mathsf{M}(X)$로 적으면 $\operatorname{mult}_X(V) = \operatorname{mult}_{\mathsf{M}(X)}(\mathsf{M}(V))$이다.
5. (유한 길이가 아닐 때) $\mathbb{C}$를 [[complex-field|복소수체]]라 하고 $\omega = \sqrt{5}\,i \in \mathbb{C}$라 하자. $D = \{m + n\omega : m, n \in \mathbb{Z}\}$는 $\mathbb{C}$의 부분환이고, $P = \{m + n\omega : m, n \in \mathbb{Z},\ m - n\text{은 짝수}\}$는 $D$-가군 $D$의 부분가군이다. $D$와 $P$는 직기약가군이고 $D$와 $P$는 동형이 아니지만 $D \oplus D \cong P \oplus P$이다.
:::

:::english
$R$ is a ring with identity and $M$, $M'$ are left $R$-modules. Submodules are those of the item on left modules, $\cong$ that of the item on homomorphisms of left modules, and direct sums and internal direct sums those of the item on finite direct sums of left modules. Finite length is that of the item on composition series and the Jordan–Hölder theorem for left modules, and indecomposable modules and indecomposable representations are those of the item on indecomposable modules and representations. $r$, $s$ are integers $\ge 0$.

1. (Exchanging one piece) Let $M$ have finite length, let $M$ be the internal direct sum of submodules $K$, $L$, and also the internal direct sum of submodules $N_1, \dots, N_s$ that are indecomposable modules. If $L$ is an indecomposable module, there is $l \in \{1, \dots, s\}$ with the following property. If $N'$ is the sum of the $N_j$ with $j \ne l$, then $L \cong N_l$, $M$ is the internal direct sum of $N'$, $L$, and $K \cong N'$.
2. (Krull–Schmidt theorem) If $M$ has finite length and is the internal direct sum of submodules $M_1, \dots, M_r$ that are indecomposable modules and also of submodules $N_1, \dots, N_s$ that are indecomposable modules, then $r = s$ and there is a bijection $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$ with $M_k \cong N_{\sigma(k)}$ for all $k$.
3. (Multiplicity as a summand) Let $M$ have finite length and let $X$ be an indecomposable module of finite length. When $M$ is the internal direct sum of submodules $N_1, \dots, N_s$ that are indecomposable modules, the number of $j$ with $N_j \cong X$ is the same for every choice of such $N_1, \dots, N_s$. This number is called the **multiplicity of $X$ as a direct summand** of $M$ and written $\operatorname{mult}_X(M)$.
   - (i) If $M \cong M'$ and $X \cong X'$, then $\operatorname{mult}_X(M) = \operatorname{mult}_{X'}(M')$.
   - (ii) If $X_1, \dots, X_s$ is a sequence of indecomposable modules of finite length, then $\operatorname{mult}_X\bigl(\bigoplus_{j=1}^{s} X_j\bigr)$ is the number of $j$ with $X_j \cong X$.
   - (iii) If $M'$ also has finite length, then $\operatorname{mult}_X(M \oplus M') = \operatorname{mult}_X(M) + \operatorname{mult}_X(M')$.
4. (The case of representations) Let $F$ be a field, $Q$ a quiver and $V$ a finite-dimensional representation of $Q$ over $F$.
   - (i) If $V$ is the internal direct sum of subrepresentations $U^{(1)}, \dots, U^{(r)}$ that are indecomposable representations and also of subrepresentations $W^{(1)}, \dots, W^{(s)}$ that are indecomposable representations, then $r = s$ and there is a bijection $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$ with $U^{(k)} \cong W^{(\sigma(k))}$ for all $k$.
   - (ii) If $X$ is a finite-dimensional indecomposable representation, the number of $k$ with $U^{(k)} \cong X$ in a decomposition as in (i) is the same for every decomposition. It is called the **multiplicity of $X$ as a direct summand** of $V$ and written $\operatorname{mult}_X(V)$. In terms of the modules $\mathsf{M}(V)$, $\mathsf{M}(X)$, $\operatorname{mult}_X(V) = \operatorname{mult}_{\mathsf{M}(X)}(\mathsf{M}(V))$.
5. (Without finite length) Let $\mathbb{C}$ be the field of complex numbers and $\omega = \sqrt{5}\,i \in \mathbb{C}$. $D = \{m + n\omega : m, n \in \mathbb{Z}\}$ is a subring of $\mathbb{C}$, and $P = \{m + n\omega : m, n \in \mathbb{Z},\ m - n \text{ is even}\}$ is a submodule of the $D$-module $D$. $D$ and $P$ are indecomposable modules and $D$ and $P$ are not isomorphic, but $D \oplus D \cong P \oplus P$.
:::

## 직관

자연수를 소수의 곱으로 나누는 방법이 순서를 빼면 하나뿐이듯, 유한 길이인 가군을 직기약가군의 직합으로 나누는 방법도 순서와 동형을 빼면 하나뿐입니다. "동형을 빼면"이라는 단서가 꼭 필요합니다. 평면 $F^2$을 두 직선으로 나누는 방법은 여럿이므로 부분가군 자체는 정해지지 않습니다. 정해지는 것은 조각의 종류와 개수입니다.

소인수분해의 유일성에서는 "소수가 곱을 나누면 어느 한 인수를 나눈다"가 핵심입니다. 여기서 그 자리를 맡는 것이 [[local-endomorphism-ring|국소 자기준동형환]]의 (3)입니다. 직기약인 $L$에서 출발해 조각 $N_1, \dots, N_s$를 거쳐 $L$로 돌아오는 길들의 합이 항등함수이면, 한 길은 이미 동형사상입니다. 그 길이 지나는 $N_l$은 $L$과 동형이고, $N_l$을 빼고 그 자리에 $L$을 넣어도 여전히 내부 직합입니다. 이렇게 한 조각씩 바꾸면 두 분해가 맞추어집니다.

직합 중복도 $\operatorname{mult}_X(M)$과 조성 인자의 중복도 $[M : S]$는 다른 수입니다. $1 \to 2$의 표현 $V$가 $F \to F$ 꼴이고 사상이 항등함수이면, $V$ 자신이 직기약이므로 $\operatorname{mult}_{\mathsf{S}_2}(V) = 0$이지만 $[V : \mathsf{S}_2] = 1$입니다.

이 정리로 유한차원 표현의 분류는 직기약 표현의 분류로 줄어듭니다. 직기약 표현의 목록을 알면, 모든 유한차원 표현은 목록의 표현마다 몇 번씩 나타나는지를 적은 것으로 정해집니다.

## 증명

:::idea
$L$의 포함과, $K$를 $0$으로 보내는 $L$로의 사영을 $N_j$의 포함과 사영 사이에 끼운다. $L$ 위의 항등함수가 $N_j$를 거친 것들의 합이 되고, 국소 자기준동형환의 (3)의 (ii)가 $L$이 $N_l$로 동형으로 옮겨지는 $l$을 준다. (2)는 마지막 조각을 바꾸고 나머지를 $r$에 관한 귀납 가정에 넘긴다.
:::

:::hint
$q : M \to N_l$을 $N_l$-성분을 읽는 준동형이라 하면 $\operatorname{Ker} q = N'$이다. $q$를 $L$로 제한한 것이 동형사상이면 $L \cap N'$과 $L + N'$은 무엇인가?
:::

:::hint
$M$이 $K$, $L$의 내부 직합이면서 $N'$, $L$의 내부 직합이면 $K$와 $N'$은 모두 $M/L$과 동형이다.
:::

:::proof
**(1).** $\iota : L \to M$을 포함, $p : M \to L$을 $x$를 $L$-성분으로 보내는 준동형이라 하자. $\iota_j : N_j \to M$을 포함, $q_j : M \to N_j$를 $x$를 $N_j$-성분으로 보내는 준동형이라 하자([[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (i)). 모든 $x \in M$에서 $x = \sum_{j=1}^{s} q_j(x)$이므로 $\sum_{j=1}^{s} \iota_j \circ q_j = i_M$이고
$$
\begin{aligned}
i_L &= p \circ \iota \\
&= \sum_{j=1}^{s} (p \circ \iota_j) \circ (q_j \circ \iota)
\end{aligned}
$$
이다. $L \ne \{0\}$이므로 $s \ge 1$이다. $L$은 유한 길이인 $M$의 부분가군이므로 유한 길이이다. [[local-endomorphism-ring|국소환과 직기약가군의 자기준동형환]]의 (3)의 (ii)를 $\alpha_j = q_j \circ \iota$, $\beta_j = p \circ \iota_j$에 쓰면, $N_l$이 직기약가군이므로 $q_l \circ \iota : L \to N_l$이 동형사상인 $l$이 있다. 따라서 $L \cong N_l$이다.

$N_l$-성분이 $0$인 원소는 정확히 $j \ne l$인 $N_j$들의 원소의 합이므로 $\operatorname{Ker} q_l = N'$이다. $x \in L \cap N'$이면 $q_l(\iota(x)) = 0$이므로 $x = 0$이다. $x \in M$이면 $q_l(y) = q_l(x)$인 $y \in L$이 있고 $x - y \in \operatorname{Ker} q_l = N'$이므로 $x \in N' + L$이다. 따라서 $M$은 $N'$, $L$의 내부 직합이다. 왼쪽 가군의 유한 직합의 (2)의 (ii)에 의해 $K \cong M/L$이고 $N' \cong M/L$이므로 $K \cong N'$이다.

**(2).** $r$에 관한 [[mathematical-induction|귀납법]]으로, 모든 유한 길이인 $M$과 모든 두 분해에 대해 보인다. $r = 0$이면 $M = \{0\}$이다. $N_j$는 영가군이 아닌 $M$의 부분가군이므로 $s = 0$이고, 빈 함수가 $\sigma$이다.

$r \ge 1$이고 $r - 1$에서 성립한다고 하자. $K = M_1 + \cdots + M_{r-1}$이라 하면 왼쪽 가군의 유한 직합의 (2)의 (iii)에 의해 $M$은 $K$, $M_r$의 내부 직합이고 $K$는 $M_1, \dots, M_{r-1}$의 내부 직합이다. (1)을 $L = M_r$에 쓰면 $M_r \cong N_l$이고 동형사상 $\theta : N' \to K$가 있는 $l$이 나온다. $N'$은 $j \ne l$인 $N_j$들의 내부 직합이다. $M$에서 $N_1, \dots, N_s$로 적는 방법이 하나뿐이므로 $N'$의 원소를 이들로 적는 방법도 하나뿐이기 때문이다. 따라서 $K$는 $j \ne l$인 $\theta(N_j)$들의 내부 직합이고($s - 1$개), $\theta(N_j) \cong N_j$는 직기약가군이다. $K$는 유한 길이이므로 귀납 가정에 의해 $r - 1 = s - 1$이고, $\{1, \dots, r - 1\}$에서 $\{1, \dots, s\} - \{l\}$로의 전단사 $\sigma'$이 있어 $M_k \cong \theta(N_{\sigma'(k)}) \cong N_{\sigma'(k)}$이다. $k < r$에서 $\sigma(k) = \sigma'(k)$, $\sigma(r) = l$로 두면 된다.

**(3).** $M$에는 이런 분해가 있다([[indecomposable-module|직기약가군과 직기약 표현]]의 (3)의 (i)). $M_1, \dots, M_r$과 $N_1, \dots, N_s$가 두 분해이고 $\sigma$가 (2)의 전단사이면, $M_k \cong X$인 것은 정확히 $N_{\sigma(k)} \cong X$일 때이다. 따라서 $\sigma$는 $M_k \cong X$인 $k$ 전체에서 $N_j \cong X$인 $j$ 전체로의 전단사를 주고, 두 집합의 [[number-of-elements-is-unique|원소의 개수]]가 같다.

(i) $\varphi : M \to M'$이 동형사상이고 $M$이 $N_1, \dots, N_s$의 내부 직합이면 $M'$은 $\varphi(N_1), \dots, \varphi(N_s)$의 내부 직합이고 $\varphi(N_j) \cong N_j$이다. $N_j \cong X$인 것은 $\varphi(N_j) \cong X'$인 것과 같다.

(ii) 직합은 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_s$의 내부 직합이고 $\operatorname{Ran} \iota_j \cong X_j$는 직기약가군이다. 직합은 조르당–횔더 정리 항목의 (3)의 (iii)에 의해 유한 길이이다.

(iii) $M \cong \bigoplus_{j=1}^{s} N_j$이고 $M' \cong \bigoplus_{j=1}^{t} N'_j$이며 $N_j$, $N'_j$가 직기약가군이라 하자. 왼쪽 가군의 유한 직합의 (1)의 (iii)과 (iv)에 의해 $M \oplus M'$은 $N_1, \dots, N_s, N'_1, \dots, N'_t$의 직합과 동형이다. (i)과 (ii)에 의해 $\operatorname{mult}_X(M \oplus M')$은 이 열의 항 가운데 $X$와 동형인 것의 개수이고, 앞의 $s$개와 뒤의 $t$개에서 따로 센 것의 합이다([[disjoint-union-count|서로소인 합집합의 개수]]).

**(4).** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (6)의 (i)에 의해 $\mathsf{M}(V)$와 $\mathsf{M}(X)$는 유한 길이이다. 그 (5)의 (iii)에 의해 $V$가 $U^{(1)}, \dots, U^{(r)}$의 내부 직합인 것은 $\mathsf{M}(V)$가 $\mathsf{M}(U^{(1)}), \dots, \mathsf{M}(U^{(r)})$의 내부 직합인 것과 같다. 직기약가군과 직기약 표현의 (2)의 (i)에 의해 $\mathsf{M}(U^{(k)})$는 직기약가군이다. (2)를 $\mathsf{M}(V)$에 쓰면 $\mathsf{M}(U^{(k)}) \cong \mathsf{M}(W^{(\sigma(k))})$인 $\sigma$를 얻고, 표현은 경로 대수의 가군이다의 (4)의 (ii)에 의해 $U^{(k)} \cong W^{(\sigma(k))}$이다. $U^{(k)} \cong X$인 것은 $\mathsf{M}(U^{(k)}) \cong \mathsf{M}(X)$인 것과 같으므로 (3)에서 (ii)를 얻는다.

**(5).** $\omega^2 = -5$이므로 $(m + n\omega)(m' + n'\omega) = (mm' - 5nn') + (mn' + nm')\omega$이고, $D$는 $1$을 원소로 갖는 $\mathbb{C}$의 [[subring|부분환]]이다. $D$는 체의 부분환이므로 [[integral-domain|정역]]이다. $P$는 덧셈과 부호 바꾸기에 닫혀 있다. $m + n\omega \in P$이고 $m' + n'\omega \in D$이면
$$
\begin{aligned}
&(mm' - 5nn') - (mn' + nm') \\
&\quad = m'(m - n) - n'(m + 5n)
\end{aligned}
$$
이고 $m + 5n = (m - n) + 6n$은 짝수이므로 곱은 $P$에 속한다. 따라서 $P$는 $D$의 부분가군이고, $2 \in P$이므로 $P \ne \{0\}$이다.

*직기약가군이다.* $D$나 $P$의 $\{0\}$이 아닌 두 부분가군이 각각 $a \ne 0$, $b \ne 0$을 원소로 가지면, $D$가 정역이고 $a, b \in D$이므로 $0$이 아닌 $ab$가 둘 모두에 속한다. 따라서 내부 직합인 두 부분가군이 모두 $\{0\}$이 아닐 수는 없다.

*동형이 아니다.* $\psi : D \to P$가 동형사상이라 하고 $\alpha = \psi(1) = m + n\omega$라 하자. 모든 $x \in D$에서 $\psi(x) = x\alpha$이므로 $P = \{x\alpha : x \in D\}$이다. $2 = x\alpha$, $1 + \omega = y\alpha$인 $x, y \in D$를 잡자. $z \in D$에 대하여 $\nu(z) = z\overline{z}$라 하면, [[complex-conjugate|켤레복소수]]의 (2)에 의해 $\nu(zz') = \nu(z)\nu(z')$이고 $\nu(m + n\omega) = m^2 + 5n^2$은 정수이다. 따라서 정수 $m^2 + 5n^2$은 $\nu(2) = 4$와 $\nu(1 + \omega) = 6$을 [[divisibility|나눈다]]. 따라서 $2$를 나누고, $1$이거나 $2$이다. $n \ne 0$이면 $m^2 + 5n^2 \ge 5$이므로 $n = 0$이고, $m^2 = 2$인 정수는 없으므로 $\alpha = \pm 1$이다. 그러나 $1 = 1 + 0\omega$는 $1 - 0$이 홀수여서 $P$에 속하지 않고 $-1$도 그렇다. $\alpha \in P$에 어긋난다.

*두 개씩 더하면 동형이다.* $1 + \omega$, $1 - \omega$, $2$는 $P$의 원소이다. $(x, y) \in D \oplus D$를
$$
\begin{pmatrix} 2x + (1 + \omega)y \\ (1 - \omega)x + 2y \end{pmatrix}
$$
의 두 성분으로 보내는 함수를 $\varphi$라 하자. $P$가 부분가군이므로 $\varphi$는 $D$-준동형 $D \oplus D \to P \oplus P$이다. $P$의 두 원소의 곱은 $2D = \{2d : d \in D\}$에 속한다. $u = m + n\omega$, $u' = m' + n'\omega$가 $P$의 원소이면 $m = n + 2h$, $m' = n' + 2h'$($h, h' \in \mathbb{Z}$)이므로 $u = n(1 + \omega) + 2h$, $u' = n'(1 + \omega) + 2h'$이고, $(1 + \omega)^2 = -4 + 2\omega \in 2D$이기 때문이다. 그러므로 $(u, v) \in P \oplus P$를
$$
\begin{pmatrix} -u + \tfrac{1}{2}(1 + \omega)v \\ \tfrac{1}{2}(1 - \omega)u - v \end{pmatrix}
$$
의 두 성분으로 보내는 함수 $\chi : P \oplus P \to D \oplus D$를 정할 수 있고, 이것도 $D$-준동형이다. $(1 + \omega)(1 - \omega) = 6$을 쓰면 $\chi(\varphi(x, y))$의 첫째 성분은
$$
\begin{aligned}
&-2x - (1 + \omega)y \\
&\quad + 3x + (1 + \omega)y = x
\end{aligned}
$$
이고 둘째 성분은
$$
\begin{aligned}
&(1 - \omega)x + 3y \\
&\quad - (1 - \omega)x - 2y = y
\end{aligned}
$$
이다. $\varphi(\chi(u, v))$의 첫째 성분은
$$
\begin{aligned}
&-2u + (1 + \omega)v \\
&\quad + 3u - (1 + \omega)v = u
\end{aligned}
$$
이고 둘째 성분은
$$
\begin{aligned}
&-(1 - \omega)u + 3v \\
&\quad + (1 - \omega)u - 2v = v
\end{aligned}
$$
이다. 따라서 $\varphi$는 동형사상이고 $D \oplus D \cong P \oplus P$이다.
:::

## 예시와 반례

:::example[유한 아벨군]
위수가 $12$인 아벨군 $\mathbb{Z}/12\mathbb{Z}$를 $\mathbb{Z}$-가군으로 보면 원소가 $4$개인 순환군과 $3$개인 순환군의 내부 직합입니다. 둘은 직기약가군이므로 이 군을 나누는 다른 방법에서도 조각은 $\mathbb{Z}/4\mathbb{Z}$와 $\mathbb{Z}/3\mathbb{Z}$에 동형인 것 하나씩입니다. $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$는 $\mathbb{Z}/2\mathbb{Z}$가 둘, $\mathbb{Z}/3\mathbb{Z}$가 하나이므로 위수가 같아도 $\mathbb{Z}/12\mathbb{Z}$와 동형이 아닙니다.
:::

:::example[화살표 하나의 표현의 세 수]
$1 \to 2$의 유한차원 표현 $V$는 $\mathsf{S}_1$, $\mathsf{S}_2$와 동형인 것과, 항등함수 $F \to F$인 표현 $I$와 동형인 것으로만 나뉩니다. $\operatorname{mult}_{\mathsf{S}_1}(V) = \dim_F \operatorname{Ker} V_a$, $\operatorname{mult}_I(V) = \operatorname{rank} V_a$, $\operatorname{mult}_{\mathsf{S}_2}(V) = \dim_F V_2 - \operatorname{rank} V_a$입니다. 기저를 어떻게 잡아 나누어도 이 세 수는 같습니다.
:::

:::example[바꿔 넣을 수 있는 조각은 정해져 있지 않다]
$F^2$에서 $K$를 $e_1$이 생성하는 직선, $L$을 $e_1 + e_2$가 생성하는 직선, $N_1$, $N_2$를 $e_1$, $e_2$가 생성하는 직선이라 합시다. (1)의 $l$로 $1$을 잡아도 되고 $2$를 잡아도 됩니다. $L$은 $N_1$과도 $N_2$와도 짝을 이루어 $F^2$을 만듭니다. $L$이 $e_1$이 생성하는 직선이면 $l = 1$만 됩니다.
:::

:::counterexample[동형인 조각끼리 부분가군으로 같지는 않다]
$F^2$을 $e_1$, $e_2$가 생성하는 두 직선으로 나눈 것과 $e_1 + e_2$, $e_2$가 생성하는 두 직선으로 나눈 것에서, $\sigma$를 어떻게 잡아도 네 직선이 두 개씩 같아지지는 않습니다. (2)가 말하는 것은 $M_k \cong N_{\sigma(k)}$이지 $M_k = N_{\sigma(k)}$가 아닙니다.
:::

## 확인 질문

:::check[(2)의 증명에서 유한 길이라는 가정은 어디에 쓰일까요?]
(1)에서 $L$의 자기준동형환이 국소환이라는 것을 얻는 데 쓰입니다. (5)의 $D$에서는 $\operatorname{End}_D(D)$가 $D$와 동형인데, $3$과 $-2$는 $D$의 가역원이 아니고 합이 $1$이므로 국소환이 아닙니다.
:::

:::check[서로 동형이 아닌 직기약가군들로 나뉘면 부분가군도 하나로 정해질까요?]
아닐 수 있습니다. $1 \to 2$에서 $V = I \oplus \mathsf{S}_2$($I$는 항등함수 $F \to F$인 표현)를 봅시다. $V_1 = F$, $V_2 = F^2$이고 $V_a(1) = e_1$입니다. $I$와 동형인 직합인자는 $(F, Fe_1)$ 하나이지만, $\mathsf{S}_2$와 동형인 짝은 $e_1$의 상수배가 아닌 벡터 $w$마다 $(\{0\}, Fw)$로 잡을 수 있습니다.
:::

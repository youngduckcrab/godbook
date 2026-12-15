---
title: 기약 표현으로의 분해
title_en: Decomposition into Irreducible Representations
aliases: [완전가약성, 완전 가약, 반단순 표현, 기약 분해, 기약 부분표현의 존재, complete reducibility, completely reducible representation, semisimple representation, decomposition into irreducibles]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 영이 아닌 표현에는 기약 부분표현이 있다. 영이 아닌 G-불변 부분공간 가운데 차원이 가장 작은 것이 그렇다. 이것과 마슈케 정리를 차원에 대한 강한 귀납으로 되풀이하면, 모든 표현은 유한 개의 기약 부분표현의 내부 직합이고 기약 표현들의 직합과 동형이다. 조각의 개수 k 는 0 이상 dim V 이하이고, k = 0 인 것은 V = {0} 일 때, k = 1 인 것은 표현이 기약일 때이다. 영이 아닌 표현이 영이 아닌 두 G-불변 부분공간으로 나뉘지 않는 것과 기약인 것은 같다. 분해는 하나로 정해지지 않을 수 있다.
requires: [group, complex-field, vector-space-over-a-field, modules-vector-spaces-and-abelian-groups, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, eigenvalue-over-a-field, internal-direct-sum-of-submodules, well-ordering-principle, strong-induction, representation-of-a-group, representation-examples, roots-of-unity, permutation-representation, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation, maschke-theorem]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, Definition 3.2 (p.17), Proposition 3.4 (p.18), Proposition 3.4 의 증명 (p.20); 5장 Representation Theory of Finite Abelian Groups over C, Theorem 5.10 의 증명 (p.27), Exercise 5.9 (p.26)"
    checked: original
    note: "출처 Definition 3.2(p.17)는 기약 표현들의 직합인 표현을 completely reducible 이라 하고, 같은 말로 V = W₁ ⊕ … ⊕ W_r 이고 각 W_i 가 G-불변 기약 표현일 때라고 쓴다. 이 항목은 그 이름을 두지 않고 (2)에서 그 꼴을 진술한다. Proposition 3.4(p.18)는 표수가 |G| 를 나누지 않으면 모든 유한차원 표현이 completely reducible 이라는 진술이다. 그 증명(p.20)은 dim V 에 대한 귀납으로, dim V = 1 이면 기약이고, n ≥ 2 이며 기약이 아니면 1 ≤ dim W ≤ n − 1 인 G-불변 W 를 잡아 마슈케 정리로 V = W ⊕ W′ 로 나눈 뒤 두 조각에 귀납 가정을 쓴다. 출처의 귀납은 dim V = 1 에서 시작하고 V = {0} 을 다루지 않는다. 이 항목은 dim V = 0 에서 시작해 k = 0 인 빈 분해를 두고, 기약이 아닌 경우를 나누는 대신 (1)의 차원이 가장 작은 부분표현 하나를 떼어 내는 길로 증명한다. Theorem 5.10 의 증명(p.27)은 기약 표현이 모두 1차원인 군의 정칙 표현을 마슈케 정리로 1차원 조각들의 직합으로 나눈다. 예시 'ℤ₃의 정칙 표현의 세 조각' 은 G = ℤ₃ 의 정칙 표현에서 그런 세 조각을 고유벡터로 직접 적는다. Exercise 5.9(p.26)는 C[Z/nZ] 에서 χ_k(0 ≤ k ≤ n − 1)가 정규직교 기저임을 보이게 하며, 그 예시의 세 벡터 v_λ 는 n = 3 일 때의 χ_k 들과 같은 함수들이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Definition 1.15 (p.8), Problem 1.20 (p.10); 2.1절 Subrepresentations in semisimple representations, Definition 2.1 (p.23); 3.1절 Maschke's Theorem, Theorem 3.1 (p.33); 3.6절, Remark 3.13 (p.39)"
    checked: original
    note: "출처 Definition 1.15(p.8)는 영이 아닌 표현이 영이 아닌 두 표현의 직합과 동형이 아닐 때 indecomposable 이라 하고, 기약 표현은 indecomposable 이지만 그 역은 일반적으로 거짓이라고 쓴다. (4)는 유한군의 ℂ 위의 표현에서 그 역이 성립한다는 것을 G-불변 부분공간의 내부 직합의 말로 진술한다. 이 항목은 indecomposable 이라는 이름을 두지 않는다. Problem 1.20(p.10)은 영이 아닌 유한차원 표현에 기약 부분표현이 있음을 보이게 한다. (1)의 첫 문장이 그것이다. Definition 2.1(p.23)은 기약 표현들의 직합을 semisimple(completely reducible) 이라 하고, Theorem 3.1(p.33)의 (i)이 유한군의 군대수가 semisimple 이라는 진술이다. Remark 3.13(p.39)은 G = ℤ 같은 무한군에는 indecomposable 이지만 기약이 아닌 유한차원 표현이 있다고 쓴다. 이 사이트의 표현은 유한군의 것만 다룬다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $(V, \rho)$는 $G$의 [[representation-of-a-group|표현]]이다. $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 내부 직합은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이고, 길이 $0$인 열의 내부 직합도 허락한다. $G$-불변 부분공간 $W$에 대하여 "$W$는 기약이다"는 부분표현 $(W, \rho_W)$가 기약 표현이라는 뜻이다.

다음이 성립한다.

1. (기약 부분표현의 존재) $V \ne \{0_V\}$이면 기약인 $G$-불변 부분공간이 있다. 더 자세히, $\{0_V\}$이 아닌 $G$-불변 부분공간의 차원 가운데 가장 작은 수를 $m$이라 하면, 차원이 $m$이고 $\{0_V\}$이 아닌 $G$-불변 부분공간은 모두 기약이다.
2. (기약 부분표현으로의 분해) $0$ 이상인 정수 $k$와 $V$의 $G$-불변 부분공간의 열 $W_1, \dots, W_k$로서, 모든 $i$에서 $W_i$가 기약이고 $V$가 $W_1, \dots, W_k$의 내부 직합인 것이 있다. 이런 열마다 다음이 성립한다.
   - (i) $(V, \rho)$는 부분표현 $(W_1, \rho_{W_1}), \dots, (W_k, \rho_{W_k})$의 직합과 표현으로서 동형이다.
   - (ii) $\dim_{\mathbb{C}} V = \sum_{i=1}^{k} \dim_{\mathbb{C}} W_i$이고 $k \le \dim_{\mathbb{C}} V$이다.
   - (iii) $k = 0$인 것은 정확히 $V = \{0_V\}$일 때이다.
   - (iv) $k = 1$인 것은 정확히 $(V, \rho)$가 기약 표현일 때이다.
3. (기약 표현의 직합과 동형) $0$ 이상인 정수 $k$와 기약 표현의 열 $(V_1, \rho_1), \dots, (V_k, \rho_k)$로서
   $$
   (V, \rho) \cong \Bigl(\bigoplus_{i=1}^{k} V_i,\ \bigoplus_{i=1}^{k} \rho_i\Bigr)
   $$
   인 것이 있다.
4. (쪼개지지 않는 표현) $V \ne \{0_V\}$라 하자. $(V, \rho)$가 기약 표현인 것은 정확히 $V$가 $\{0_V\}$이 아닌 두 $G$-불변 부분공간의 내부 직합이 아닐 때이다.
:::

:::english
Let $G$ be a finite group and $(V, \rho)$ a representation of $G$. $G$-invariant subspaces and subrepresentations $(W, \rho_W)$ are those of the entry on subrepresentations, isomorphism of representations $\cong$ that of the entry on intertwining maps, direct sums of representations those of the entry on direct sums of representations, and irreducible representations those of the entry on irreducible representations. Internal direct sums are those of the entry on internal direct sums of submodules, viewing vector spaces over $\mathbb{C}$ as $\mathbb{C}$-modules, and internal direct sums of sequences of length $0$ are allowed. For a $G$-invariant subspace $W$, "$W$ is irreducible" means that the subrepresentation $(W, \rho_W)$ is irreducible.

The following hold.

1. (Existence of an irreducible subrepresentation) If $V \ne \{0_V\}$, then there is an irreducible $G$-invariant subspace. More precisely, if $m$ is the least dimension of a $G$-invariant subspace other than $\{0_V\}$, then every $G$-invariant subspace of dimension $m$ other than $\{0_V\}$ is irreducible.
2. (Decomposition into irreducible subrepresentations) There are an integer $k \ge 0$ and a sequence $W_1, \dots, W_k$ of $G$-invariant subspaces of $V$ such that every $W_i$ is irreducible and $V$ is the internal direct sum of $W_1, \dots, W_k$. For every such sequence the following hold.
   - (i) $(V, \rho)$ is isomorphic as a representation to the direct sum of the subrepresentations $(W_1, \rho_{W_1}), \dots, (W_k, \rho_{W_k})$.
   - (ii) $\dim_{\mathbb{C}} V = \sum_{i=1}^{k} \dim_{\mathbb{C}} W_i$ and $k \le \dim_{\mathbb{C}} V$.
   - (iii) $k = 0$ exactly when $V = \{0_V\}$.
   - (iv) $k = 1$ exactly when $(V, \rho)$ is irreducible.
3. (Isomorphic to a direct sum of irreducibles) There are an integer $k \ge 0$ and a sequence $(V_1, \rho_1), \dots, (V_k, \rho_k)$ of irreducible representations such that
   $$
   (V, \rho) \cong \Bigl(\bigoplus_{i=1}^{k} V_i,\ \bigoplus_{i=1}^{k} \rho_i\Bigr).
   $$
4. (Representations that do not split) Let $V \ne \{0_V\}$. $(V, \rho)$ is irreducible exactly when $V$ is not the internal direct sum of two $G$-invariant subspaces both different from $\{0_V\}$.
:::

## 직관

영이 아닌 표현에서 군의 작용으로 닫혀 있는 부분공간 가운데 가장 작은 차원의 것을 잡으면, 그 안에는 더 작은 닫힌 부분공간이 없으니 그것은 더 쪼갤 수 없는 조각, 곧 기약입니다((1)). 마슈케 정리로 이 조각의 불변 여공간을 잡으면 남은 부분은 차원이 줄어든 표현이고, 같은 일을 되풀이하면 차원이 $0$이 될 때 끝납니다((2)). 정수를 소수의 곱으로 나누는 것처럼 표현을 기약 조각으로 나누는 셈입니다.

이 비유가 맞지 않는 곳이 있습니다. 소인수분해는 하나로 정해지지만, 기약 조각으로 나누는 방법은 하나로 정해지지 않을 수 있습니다. 모든 $\rho(g)$가 스칼라배인 $2$차원 표현에서는 아무 기저의 두 직선이 조각이 되고, 기저를 바꾸면 다른 조각이 나옵니다(반례 '분해가 하나로 정해지지 않는 표현'). 이 항목은 분해가 하나뿐인지는 말하지 않고, 어느 분해에서나 조각의 차원의 합이 $\dim_{\mathbb{C}} V$라는 것을 말합니다((2)의 (ii)).

영공간은 조각이 하나도 없는 분해, 곧 $k = 0$인 빈 분해를 갖습니다. 기약 표현은 조각이 자기 자신 하나뿐인 분해만 가지고, 거꾸로 조각이 하나뿐이면 기약입니다. 마슈케 정리 덕분에, 영이 아닌 표현에서 "영이 아닌 두 조각으로 쪼개지지 않는다"와 "영공간과 자기 자신 말고는 닫힌 부분공간이 없다"가 같은 말이 됩니다((4)).

## 증명

:::idea
영이 아닌 $G$-불변 부분공간 가운데 차원이 가장 작은 것은 기약입니다. 그것을 떼어 내고 마슈케 정리의 불변 여공간에 차원에 대한 귀납 가정을 쓴 뒤, 끝항 묶기로 조각들을 하나의 내부 직합으로 모읍니다.
:::

:::hint
- 가장 작은 차원은 [[well-ordering-principle|정렬 원리]]로 정합니다.
- 차원이 작은 부분표현의 분해는 [[strong-induction|강한 귀납법]]의 귀납 가정입니다.
- 여러 조각을 모으는 것은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (7)입니다.
:::

:::proof
**1의 증명.** $V \ne \{0_V\}$이면 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} V \ge 1$이다. $D$를 $\{0_V\}$이 아닌 $G$-불변 부분공간의 차원인 자연수 전체의 집합이라 하면, [[subrepresentation|부분표현]]의 (3)에 의해 $V$ 자신이 그런 부분공간이므로 $\dim_{\mathbb{C}} V \in D$이고 $D$는 공집합이 아니다(차원의 (6)에 의해 $\{0_V\}$이 아닌 부분공간의 차원은 자연수이다). [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $D$의 최소 원소 $m$이 있다.

$U$가 차원이 $m$이고 $\{0_V\}$이 아닌 $G$-불변 부분공간이라 하자. $U'$이 표현 $(U, \rho_U)$의 $G$-불변 부분공간이면 부분표현의 (6)에 의해 $U'$은 $V$의 $G$-불변 부분공간이다. $U' \ne \{0_V\}$이면 $\dim_{\mathbb{C}} U' \in D$이므로 $m \le \dim_{\mathbb{C}} U'$이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\dim_{\mathbb{C}} U' \le \dim_{\mathbb{C}} U = m$이다. 따라서 $\dim_{\mathbb{C}} U' = \dim_{\mathbb{C}} U$이고, 같은 항목의 (5)에 의해 $U' = U$이다. 곧 $(U, \rho_U)$의 $G$-불변 부분공간은 $\{0_V\}$과 $U$뿐이고 $U \ne \{0_V\}$이므로 $(U, \rho_U)$는 기약 표현이다. 그런 $U$는 $m \in D$이므로 있다.

**2의 존재의 증명.** $0$ 이상인 정수 $n$마다 명제 $S_n$을 "차원이 $n$인 $G$의 모든 표현 $(X, \sigma)$에 대하여, $0 \le k \le n$인 정수 $k$와 $X$의 기약인 $G$-불변 부분공간의 열 $W_1, \dots, W_k$로서 $X$가 그 내부 직합인 것이 있다"로 두고, 시작점 $0$의 [[strong-induction|강한 귀납법]]으로 보인다.

기초 단계: $\dim_{\mathbb{C}} X = 0$이면 차원의 (6)에 의해 $X = \{0_X\}$이고, [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (4)에 의해 $X$는 길이 $0$인 열의 내부 직합이다. $k = 0 \le 0$이다.

귀납 단계: $n \ge 0$이고 $S_0, \dots, S_n$이 참이라 하자. $(X, \sigma)$의 차원이 $n + 1$이면 $X \ne \{0_X\}$이므로 (1)에 의해 기약인 $G$-불변 부분공간 $U$가 있다. [[maschke-theorem|마슈케 정리]]의 (1)에 의해 $X$가 $U$, $X'$의 내부 직합인 $G$-불변 부분공간 $X'$이 있고, $\dim_{\mathbb{C}} X' = (n + 1) - \dim_{\mathbb{C}} U \le n$이다($U \ne \{0_X\}$이므로 $\dim_{\mathbb{C}} U \ge 1$). 부분표현의 (1)에 의해 $(X', \sigma_{X'})$은 표현이고, 귀납 가정 $S_{\dim X'}$에 의해 $0 \le j \le \dim_{\mathbb{C}} X'$인 정수 $j$와 표현 $(X', \sigma_{X'})$의 기약인 $G$-불변 부분공간 $W_1, \dots, W_j$로서 $X'$이 그 내부 직합인 것이 있다. 부분표현의 (6)에 의해 각 $W_i$는 $X$의 $G$-불변 부분공간이고 $(\sigma_{X'})_{W_i} = \sigma_{W_i}$이므로 $X$의 부분공간으로서도 기약이다. $W_{j+1} = U$로 둔다.

내부 직합의 (2)의 (ii)에 의해 $W_1 + \cdots + W_j = X'$이다. $X$는 $U$, $X'$의 내부 직합이므로 내부 직합의 (3)에 의해 $X$는 $X'$, $U$의 내부 직합이기도 하다. 내부 직합의 (7)의 (a), (b)가 성립하므로 $X$는 $W_1, \dots, W_j, W_{j+1}$의 내부 직합이다. $k = j + 1 \le \dim_{\mathbb{C}} X' + \dim_{\mathbb{C}} U = n + 1$이므로 $S_{n+1}$이 참이다. 강한 귀납법에 의해 모든 $n \ge 0$에서 $S_n$이 참이고, $n = \dim_{\mathbb{C}} V$로 두면 (2)의 첫 문장이 나온다.

**2의 (i)–(iv)의 증명.** $W_1, \dots, W_k$가 (2)의 조건을 만족하는 열이라 하자.

(i)과 (ii)의 등식은 [[direct-sum-of-representations|표현의 직합]]의 (3)의 (i)이다. 모든 $i$에서 $W_i \ne \{0_V\}$이므로 $\dim_{\mathbb{C}} W_i \ge 1$이고, $k$에 대한 귀납으로 $\sum_{i=1}^{k} \dim_{\mathbb{C}} W_i \ge k$이다. 따라서 $k \le \dim_{\mathbb{C}} V$이다.

(iii) 내부 직합의 (4)이다.

(iv) $k = 1$이면 내부 직합의 (4)에 의해 $W_1 = V$이므로 $(V, \rho) = (W_1, \rho_{W_1})$은 기약 표현이다. 거꾸로 $(V, \rho)$가 기약 표현이라 하자. $V \ne \{0_V\}$이므로 (iii)에 의해 $k \ge 1$이다. $k \ge 2$라 하고 $Y = W_1 + \cdots + W_{k-1}$로 두면, 내부 직합의 (7)에 의해 $V$는 $Y$, $W_k$의 내부 직합이다. 부분표현의 (5)에 의해 $Y$는 $G$-불변이고, $W_1 \subseteq Y$이며 $W_1 \ne \{0_V\}$이므로 $Y \ne \{0_V\}$이다. $W_k \ne \{0_V\}$이므로 [[irreducible-representation|기약 표현]]의 (7)에 의해 $(V, \rho)$는 기약 표현이 아니고, 이것은 가정과 어긋난다. 따라서 $k = 1$이다.

**3의 증명.** (2)의 열에 대하여 $(V_i, \rho_i) = (W_i, \rho_{W_i})$로 두면 (2)의 (i)이다.

**4의 증명.** $(V, \rho)$가 기약 표현이면 기약 표현의 (7)에 의해 $V$는 $\{0_V\}$이 아닌 두 $G$-불변 부분공간의 내부 직합이 아니다. 거꾸로 그런 내부 직합이 아니라 하고 $W$가 $G$-불변 부분공간이라 하자. 마슈케 정리의 (1)에 의해 $V$가 $W$, $W'$의 내부 직합인 $G$-불변 부분공간 $W'$이 있고, 가정에 의해 $W = \{0_V\}$이거나 $W' = \{0_V\}$이다. $W' = \{0_V\}$이면 내부 직합의 (3)에 의해 $W = W + \{0_V\} = V$이다. 곧 $W$는 $\{0_V\}$이거나 $V$이고, $V \ne \{0_V\}$이므로 $(V, \rho)$는 기약 표현이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₃의 정칙 표현의 세 조각]
$G = \mathbb{Z}_3$의 정칙 표현([[permutation-representation|순열 표현과 정칙 표현]]의 (5))에서 $\mathbb{C}^G$의 원소 $f$를 $(f([0]), f([1]), f([2])) \in \mathbb{C}^3$로 적으면, $\rho([1])$은 $e_{[k]}$를 $e_{[k+1]}$로 보내므로 $(a, b, c)$를 $(c, a, b)$로 보냅니다. 이 사상을 $C$라 하고 $\omega = \omega_3$이라 합시다([[roots-of-unity|1 의 거듭제곱근]]). $\omega^3 = 1$이고 $1$, $\omega$, $\omega^2$는 서로 다릅니다(그 항목의 (1), (2)).

$\lambda \in \{1, \omega, \omega^2\}$이면 $v_\lambda = (1, \lambda^2, \lambda)$에 대하여
$$
\begin{aligned}
C v_\lambda &= (\lambda, 1, \lambda^2) \\
&= \lambda\,(1, \lambda^2, \lambda) = \lambda\,v_\lambda
\end{aligned}
$$
입니다($\lambda^3 = 1$). $\rho([0])$은 항등이고 $\rho([2]) = C \circ C$이므로 $v_\lambda$는 모든 $\rho(g)$의 고유벡터이고, [[subrepresentation|부분표현]]의 (9)에 의해 $L_\lambda = \operatorname{span}_{\mathbb{C}}(v_\lambda)$는 $1$차원 $G$-불변 부분공간이며 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약입니다.

세 고윳값이 서로 다르므로 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (i)에 의해 $u_1 + u_\omega + u_{\omega^2} = 0$($u_\lambda \in L_\lambda$)이면 세 벡터가 모두 $0$이고, 같은 항목의 (3)의 (ii)에 의해 $v_1, v_\omega, v_{\omega^2}$은 일차독립이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $\mathbb{C}^3$의 기저입니다. 따라서 $L_1 + L_\omega + L_{\omega^2} = \mathbb{C}^3$이고, [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)의 (ii)에 의해 $\mathbb{C}^3$는 $L_1, L_\omega, L_{\omega^2}$의 내부 직합입니다. 이 분해에서 $k = 3 = \dim_{\mathbb{C}} \mathbb{C}^3$입니다.
:::

:::counterexample[분해가 하나로 정해지지 않는 표현]
$G = \mathbb{Z}_2$에 대하여 $\rho([0]) = i_{\mathbb{C}^2}$, $\rho([1]) = -i_{\mathbb{C}^2}$로 둡시다. $[1] + [1] = [0]$이고 $(-i_{\mathbb{C}^2}) \circ (-i_{\mathbb{C}^2}) = i_{\mathbb{C}^2}$이므로, 네 쌍의 곱을 확인하면 $\rho$는 준동형이고 $(\mathbb{C}^2, \rho)$는 표현입니다. 모든 $\rho(g)$가 스칼라배이므로 $\mathbb{C}^2$의 모든 직선이 $G$-불변이고 $1$차원이라 기약입니다. $\mathbb{C}^2$는 $\operatorname{span}_{\mathbb{C}}(e_1)$, $\operatorname{span}_{\mathbb{C}}(e_2)$의 내부 직합이고, $\operatorname{span}_{\mathbb{C}}(e_1 + e_2)$, $\operatorname{span}_{\mathbb{C}}(e_1 - e_2)$의 내부 직합이기도 합니다. 두 분해의 조각은 서로 다른 직선이므로, 이 표현에서는 (2)의 조각 $W_1, \dots, W_k$가 $V$로 정해지지 않습니다. 두 분해 모두 $k = 2$입니다.
:::

## 확인 질문

:::check[$V = \{0_V\}$이면 (2)의 분해는 무엇인가?]
$k = 0$인 빈 열입니다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (4)에 의해 영공간은 길이 $0$인 열의 내부 직합이고, (2)의 (iii)에 의해 영공간에서는 이것만 됩니다. 영표현은 기약 표현이 아니므로 기약 조각을 하나도 갖지 않습니다.
:::

:::check[(1)에서 차원이 가장 작은 것 대신 아무 영이 아닌 $G$-불변 부분공간을 잡으면 기약인가?]
아닐 수 있습니다. $V$ 자신도 영이 아닌 $G$-불변 부분공간이지만, 반례 '분해가 하나로 정해지지 않는 표현' 의 $\mathbb{C}^2$는 영이 아닌 두 직선의 내부 직합이라 기약이 아닙니다. 차원이 가장 작다는 조건이 그 안에 더 작은 $G$-불변 부분공간이 없게 합니다.
:::

:::check[$G$가 자명군이면 (2)의 분해는 무엇인가?]
모든 부분공간이 $G$-불변이므로 기약인 것은 $1$차원 부분공간뿐입니다([[irreducible-representation|기약 표현]]의 (5)). 그래서 분해는 $V$를 $\dim_{\mathbb{C}} V$개의 직선의 내부 직합으로 나누는 것이고, $V$의 기저 하나가 그런 분해를 하나 줍니다. 이때 $k = \dim_{\mathbb{C}} V$입니다.
:::

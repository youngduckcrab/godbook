---
title: 가군의 피팅 보조정리
title_en: Fitting's Lemma for Modules
aliases: [피팅 보조정리, 피팅 분해, 멱영인 자기준동형, Fitting's lemma, Fitting decomposition, nilpotent endomorphism]
kind: lemma
field: ring-theory
msc: ["16D70", "16G20"]
level: undergrad
summary: 유한 길이인 가군의 자기준동형을 길이만큼 거듭 합성하면 가군은 그 상과 핵의 내부 직합이 된다. 상 위에서는 동형사상이고 핵 위에서는 멱영이다. 따라서 유한 길이인 직기약가군의 자기준동형은 동형사상이거나 멱영이다. 퀴버의 유한차원 표현에서도 같은 말이 성립한다.
requires: [ring, field, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, representations-as-modules-over-the-path-algebra, indecomposable-module]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 2.2.1, p.6"
    checked: original
    note: "유한차원 표현 X 와 자기준동형 φ 에 대해 충분히 큰 r 에서 X = Im φ^r ⊕ Ker φ^r 이라는 것과, X 가 직기약이면 φ 가 동형사상이거나 멱영이라는 것을 증명한다. 출처의 증명은 φ^r : Im φ^r → Im φ^{2r} 의 역으로 포함과 사영을 만든다. 이 항목은 유한 길이인 왼쪽 가군으로 적고, r 을 길이 n 으로 잡았으며, 원소로 합과 교집합을 확인한다. (2)의 (iii)의 유일성은 출처의 보조정리에 적혀 있지 않다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Lemma 2.20 의 (i), p.29"
    checked: original
    note: "대수의 유한차원 직기약 표현의 자기준동형이 동형사상이거나 멱영임을 일반화된 고유공간으로 증명한다. 그 증명은 고윳값이 바탕 체에 있다는 것을 쓴다. 이 항목의 증명은 고윳값을 쓰지 않으므로 어떤 체에서도 성립한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$은 단위원을 갖는 [[ring|환]]이고 $M$은 왼쪽 $R$-가군이며 $\varphi : M \to M$은 $R$-준동형이다. 부분가군은 [[left-module|왼쪽 가군]]의 것, $R$-준동형, 핵과 상, 동형사상은 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 것, 내부 직합은 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 것이다. 유한 길이와 $\operatorname{len}_R$은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 직기약가군과 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다.

**거듭 합성.** $\varphi^0 = i_M$, $k \ge 0$에서 $\varphi^{k+1} = \varphi \circ \varphi^k$로 둔다. $\varphi^k$가 영 준동형인 정수 $k \ge 1$이 있을 때 $\varphi$가 **멱영**(nilpotent)이라 한다. [[representation-of-a-quiver|퀴버의 표현]] $V$의 $f \in \operatorname{End}_Q(V)$에도 $f^0 = 1_V$, $f^{k+1} = f \circ f^k$로 같은 말을 쓴다.

다음이 성립한다. (1)–(3)에서 $M$은 유한 길이이고 $n = \operatorname{len}_R M$이다.

1. (멈춘다) $k \ge n$이면 $\operatorname{Ran} \varphi^k = \operatorname{Ran} \varphi^n$이고 $\operatorname{Ker} \varphi^k = \operatorname{Ker} \varphi^n$이다.
2. (피팅 분해)
   - (i) $M$은 $\operatorname{Ran} \varphi^n$, $\operatorname{Ker} \varphi^n$의 내부 직합이다.
   - (ii) $\varphi$는 $\operatorname{Ran} \varphi^n$과 $\operatorname{Ker} \varphi^n$을 각각 자기 자신 안으로 보낸다. $\varphi$를 $\operatorname{Ran} \varphi^n$으로 제한한 것은 $\operatorname{Ran} \varphi^n$에서 자기 자신으로의 동형사상이고, $\operatorname{Ker} \varphi^n$으로 제한한 것은 멱영이다.
   - (iii) $M$이 부분가군 $N$, $K$의 내부 직합이고 $\varphi(N) \subseteq N$, $\varphi(K) \subseteq K$이며, $\varphi$를 제한한 $N \to N$이 동형사상이고 $K \to K$가 멱영이면, $N = \operatorname{Ran} \varphi^n$이고 $K = \operatorname{Ker} \varphi^n$이다.
3. (직기약가군) $M$이 직기약가군이면 $\varphi$는 동형사상이거나 멱영이고, 둘 다일 수는 없다. 멱영이면 $\varphi^n$이 영 준동형이다.
4. (표현의 경우) $F$가 [[field|체]], $Q$가 [[quiver|퀴버]]이고 $V$가 $Q$의 $F$ 위의 유한차원 표현이며 $f \in \operatorname{End}_Q(V)$이고 $d = \sum_{i \in Q_0} \dim_F V_i$라 하자.
   - (i) $V$는 부분표현 $\operatorname{Ran} f^d$, $\operatorname{Ker} f^d$의 [[direct-sum-of-quiver-representations|내부 직합]]이다.
   - (ii) $V$가 직기약 표현이면 $f$는 동형사상이거나 $f^d = 0$이고, 둘 다일 수는 없다.
5. (유한 길이가 아닐 때) $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $x$를 $2x$로 보내는 $\mathbb{Z}$-준동형 $\psi$는, 어떤 정수 $k \ge 1$에서도 $\mathbb{Z}$가 $\operatorname{Ran} \psi^k$, $\operatorname{Ker} \psi^k$의 내부 직합이 되지 않는다. $\mathbb{Z}$는 직기약가군이지만 $\psi$는 동형사상도 멱영도 아니다.
:::

:::english
$R$ is a ring with identity, $M$ is a left $R$-module and $\varphi : M \to M$ is an $R$-homomorphism. Submodules are those of the item on left modules; $R$-homomorphisms, kernels, images and isomorphisms those of the item on homomorphisms of left modules; and internal direct sums those of the item on finite direct sums of left modules. Finite length and $\operatorname{len}_R$ are those of the item on composition series and the Jordan–Hölder theorem for left modules, and indecomposable modules and indecomposable representations those of the item on indecomposable modules and representations.

**Iterated composition.** Put $\varphi^0 = i_M$ and $\varphi^{k+1} = \varphi \circ \varphi^k$ for $k \ge 0$. $\varphi$ is **nilpotent** when there is an integer $k \ge 1$ such that $\varphi^k$ is the zero homomorphism. For $f \in \operatorname{End}_Q(V)$, where $V$ is a representation of a quiver, the same words are used with $f^0 = 1_V$, $f^{k+1} = f \circ f^k$.

The following hold. In (1)–(3), $M$ has finite length and $n = \operatorname{len}_R M$.

1. (Stabilization) If $k \ge n$, then $\operatorname{Ran} \varphi^k = \operatorname{Ran} \varphi^n$ and $\operatorname{Ker} \varphi^k = \operatorname{Ker} \varphi^n$.
2. (Fitting decomposition)
   - (i) $M$ is the internal direct sum of $\operatorname{Ran} \varphi^n$, $\operatorname{Ker} \varphi^n$.
   - (ii) $\varphi$ maps each of $\operatorname{Ran} \varphi^n$ and $\operatorname{Ker} \varphi^n$ into itself. The restriction of $\varphi$ to $\operatorname{Ran} \varphi^n$ is an isomorphism from $\operatorname{Ran} \varphi^n$ to itself, and the restriction to $\operatorname{Ker} \varphi^n$ is nilpotent.
   - (iii) If $M$ is the internal direct sum of submodules $N$, $K$ with $\varphi(N) \subseteq N$, $\varphi(K) \subseteq K$, the restriction $N \to N$ of $\varphi$ is an isomorphism, and the restriction $K \to K$ is nilpotent, then $N = \operatorname{Ran} \varphi^n$ and $K = \operatorname{Ker} \varphi^n$.
3. (Indecomposable modules) If $M$ is an indecomposable module, then $\varphi$ is an isomorphism or nilpotent, and it cannot be both. If it is nilpotent, $\varphi^n$ is the zero homomorphism.
4. (The case of representations) Let $F$ be a field, $Q$ a quiver, $V$ a finite-dimensional representation of $Q$ over $F$, $f \in \operatorname{End}_Q(V)$ and $d = \sum_{i \in Q_0} \dim_F V_i$.
   - (i) $V$ is the internal direct sum of the subrepresentations $\operatorname{Ran} f^d$, $\operatorname{Ker} f^d$.
   - (ii) If $V$ is an indecomposable representation, then $f$ is an isomorphism or $f^d = 0$, and it cannot be both.
5. (Without finite length) For the $\mathbb{Z}$-homomorphism $\psi$ of the $\mathbb{Z}$-module $\mathbb{Z}$ sending $x$ to $2x$, there is no integer $k \ge 1$ such that $\mathbb{Z}$ is the internal direct sum of $\operatorname{Ran} \psi^k$, $\operatorname{Ker} \psi^k$. $\mathbb{Z}$ is an indecomposable module, but $\psi$ is neither an isomorphism nor nilpotent.
:::

## 직관

자기준동형 $\varphi$를 거듭 쓰면 상은 줄어들고 핵은 늘어납니다. 유한 길이이면 이 변화가 언젠가 멈춥니다. 멈춘 뒤에 남은 상 위에서는 $\varphi$가 더 이상 아무것도 줄이지 못하므로 전단사입니다. 핵에 들어간 원소는 $\varphi$를 충분히 거듭 쓰면 사라집니다. 피팅 보조정리는 $M$이 "끝까지 살아남는 부분"과 "언젠가 사라지는 부분"으로 정확히 갈라진다고 말합니다.

한 번만 써서는 갈라지지 않을 수 있습니다. $F^2$에서 $e_1$을 $0$으로, $e_2$를 $e_1$로 보내는 사상은 상과 핵이 모두 $e_1$이 생성하는 직선입니다. 두 번 쓰면 상이 $\{0\}$, 핵이 전체가 되어 비로소 갈라집니다.

$M$이 직기약이면 두 부분 가운데 하나는 $\{0\}$이어야 합니다. 그래서 자기준동형은 하나도 잃지 않거나 결국 모든 것을 잃습니다. 단순가군의 자기준동형이 $0$이거나 동형사상이라는 [[simple-left-module|단순가군]]의 (3)과 견주어 보면, "$0$"이 "멱영"으로 넓어진 것입니다.

이름이 닮은 [[fitting-subgroup|피팅 부분군]], [[fitting-ideals|피팅 아이디얼]]과는 다른 내용입니다.

## 증명

:::idea
상의 열 $M \supseteq \operatorname{Ran} \varphi \supseteq \operatorname{Ran} \varphi^2 \supseteq \cdots$는 한 번 같아지면 그 뒤로 변하지 않는다. 길이가 $n$인 가군에서 진짜로 줄어드는 일은 $n$번까지만 일어나므로 $n$번째에는 멈춰 있다. $\operatorname{Ran} \varphi^n = \operatorname{Ran} \varphi^{2n}$과 $\operatorname{Ker} \varphi^n = \operatorname{Ker} \varphi^{2n}$이 각각 합과 교집합에 관한 조건을 준다.
:::

:::hint
$x \in M$이면 $\varphi^n(x) = \varphi^{2n}(y)$인 $y$가 있다. $x - \varphi^n(y)$는 어디에 속하는가?
:::

:::hint
$x$가 상과 핵에 모두 속하면 $x = \varphi^n(y)$이고 $\varphi^{2n}(y) = 0$이다.
:::

:::proof
$k, l \ge 0$이면 $\varphi^{k+l} = \varphi^k \circ \varphi^l$이고, 모든 $\varphi^k$는 $R$-준동형이다([[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (1)의 (ii)). 따라서 $\operatorname{Ran} \varphi^{k+1} \subseteq \operatorname{Ran} \varphi^k$이고 $\operatorname{Ker} \varphi^k \subseteq \operatorname{Ker} \varphi^{k+1}$이다. 이것들은 그 (2)의 (i)에 의해 $M$의 부분가군이다.

**(1).** $\operatorname{Ran} \varphi^k = \operatorname{Ran} \varphi^{k+1}$이면 양쪽을 $\varphi$로 보내 $\operatorname{Ran} \varphi^{k+1} = \operatorname{Ran} \varphi^{k+2}$를 얻는다. 되풀이하면 $l \ge k$인 모든 $l$에서 $\operatorname{Ran} \varphi^l = \operatorname{Ran} \varphi^k$이다.

$0 \le k \le n$인 모든 $k$에서 $\operatorname{Ran} \varphi^{k+1} \ne \operatorname{Ran} \varphi^k$라 하자. 그러면 부분가군의 열 $\operatorname{Ran} \varphi^{n+1}, \operatorname{Ran} \varphi^{n}, \dots, \operatorname{Ran} \varphi^0$은 앞의 것이 뒤의 것에 포함되고 이웃한 둘이 다르다. [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (ii)에 의해 $n + 1 \le n$이 되어 모순이다. 따라서 $\operatorname{Ran} \varphi^{k_0+1} = \operatorname{Ran} \varphi^{k_0}$인 $k_0 \le n$이 있고, $k \ge n$이면 $\operatorname{Ran} \varphi^k = \operatorname{Ran} \varphi^{k_0} = \operatorname{Ran} \varphi^n$이다.

$k \ge n$이라 하자. 왼쪽 가군의 준동형의 (3)의 (ii)에 의해 $M/\operatorname{Ker} \varphi^k \cong \operatorname{Ran} \varphi^k$이므로, 조르당–횔더 정리 항목의 (2)의 (ii)와 (3)의 (i)에 의해 $\operatorname{len}_R \operatorname{Ker} \varphi^k = n - \operatorname{len}_R \operatorname{Ran} \varphi^k$이다. 이것은 $k$를 $n$으로 바꾸어도 같은 값이다. $\operatorname{Ker} \varphi^n \subseteq \operatorname{Ker} \varphi^k$이고 길이가 같으므로 그 (3)의 (ii)에 의해 둘은 같다.

**(2)의 (i).** $x \in M$이라 하자. $2n \ge n$이므로 (1)에 의해 $\varphi^n(x) \in \operatorname{Ran} \varphi^n = \operatorname{Ran} \varphi^{2n}$이고, $\varphi^n(x) = \varphi^{2n}(y)$인 $y \in M$이 있다. $\varphi^n(x - \varphi^n(y)) = 0$이므로 $x = \varphi^n(y) + (x - \varphi^n(y))$는 $\operatorname{Ran} \varphi^n + \operatorname{Ker} \varphi^n$에 속한다. $x \in \operatorname{Ran} \varphi^n \cap \operatorname{Ker} \varphi^n$이라 하자. $x = \varphi^n(y)$인 $y$를 잡으면 $\varphi^{2n}(y) = \varphi^n(x) = 0$이므로 $y \in \operatorname{Ker} \varphi^{2n} = \operatorname{Ker} \varphi^n$이고 $x = 0$이다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (ii)에 의해 $M$은 두 부분가군의 내부 직합이다.

**(2)의 (ii).** (1)에 의해 $\varphi(\operatorname{Ran} \varphi^n) = \operatorname{Ran} \varphi^{n+1} = \operatorname{Ran} \varphi^n$이다. 따라서 $\varphi$는 $\operatorname{Ran} \varphi^n$에서 자기 자신으로의 전사인 $R$-준동형을 준다. $\operatorname{Ran} \varphi^n$은 유한 길이이므로 조르당–횔더 정리 항목의 (3)의 (iv)에 의해 이것은 동형사상이다. $x \in \operatorname{Ker} \varphi^n$이면 $\varphi^n(\varphi(x)) = \varphi(\varphi^n(x)) = 0$이므로 $\varphi(x) \in \operatorname{Ker} \varphi^n$이다. $\operatorname{Ker} \varphi^n$으로 제한한 것을 $n$번 합성하면 $0$이고, $n = 0$이면 $M = \{0\}$이어서 한 번만 합성해도 $0$이다.

**(2)의 (iii).** $\varphi^k(K) = \{0\}$인 $k \ge 1$을 잡고 $l = k + n$이라 하자. $\varphi^l(K) = \{0\}$이고 $\varphi^l(N) = N$이다. 앞의 것에서 $K \subseteq \operatorname{Ker} \varphi^l$, 뒤의 것에서 $N \subseteq \operatorname{Ran} \varphi^l$이다. (1)에 의해 $K \subseteq \operatorname{Ker} \varphi^n$이고 $N \subseteq \operatorname{Ran} \varphi^n$이다. $x \in \operatorname{Ran} \varphi^n$이면 $x = y + z$($y \in N$, $z \in K$)이고, $z = x - y$는 $\operatorname{Ran} \varphi^n \cap \operatorname{Ker} \varphi^n = \{0\}$에 속하므로 $x = y \in N$이다. $x \in \operatorname{Ker} \varphi^n$이면 $x = y + z$에서 $y = x - z$가 같은 교집합에 속하므로 $x = z \in K$이다.

**(3).** $M$이 직기약가군이면 (2)의 (i)에 의해 $\operatorname{Ker} \varphi^n = \{0\}$이거나 $\operatorname{Ran} \varphi^n = \{0\}$이다. 앞의 경우 $\operatorname{Ran} \varphi^n = M$이고 (2)의 (ii)에 의해 $\varphi$는 $M$에서 $M$으로의 동형사상이다. 뒤의 경우 $\varphi^n$은 영 준동형이고, $M \ne \{0\}$에서 $n \ge 1$이므로 $\varphi$는 멱영이다. $\varphi$가 동형사상이면 모든 $\varphi^k$가 동형사상이고, $M \ne \{0\}$이므로 영 준동형이 아니다. 따라서 둘 다일 수는 없다.

**(4).** $M = \mathsf{M}(V)$, $\varphi = \mathsf{M}(f)$라 하자. [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (6)의 (i)에 의해 $M$은 유한 길이이고 $n = \operatorname{len}_{FQ} M \le d$이다. 그 (4)의 (i)에 의해 $\mathsf{M}(f^k) = \varphi^k$이고, (5)의 (ii)에 의해 $\mathsf{M}(\operatorname{Ran} f^k) = \operatorname{Ran} \varphi^k$, $\mathsf{M}(\operatorname{Ker} f^k) = \operatorname{Ker} \varphi^k$이다. 여기서 $\operatorname{Ran} f^k$와 $\operatorname{Ker} f^k$는 [[subrepresentation-and-quotient-representation|부분표현]]이다. $d \ge n$이므로 (1)과 (2)의 (i)에 의해 $M$은 $\operatorname{Ran} \varphi^d$, $\operatorname{Ker} \varphi^d$의 내부 직합이고, 표현은 경로 대수의 가군이다의 (5)의 (iii)에 의해 (i)이 성립한다.

$V$가 직기약 표현이면 [[indecomposable-module|직기약가군과 직기약 표현]]의 (2)의 (i)에 의해 $M$은 직기약가군이다. (3)에 의해 $\varphi$는 동형사상이거나 $\varphi^n = 0$이고, 뒤의 경우 $\varphi^d = 0$이다. 표현은 경로 대수의 가군이다의 (4)의 (i)과 (ii)에 의해 앞의 것은 $f$가 동형사상인 것과, 뒤의 것은 $f^d = 0$인 것과 같다. $V$가 영표현이 아니므로 $d \ge 1$이고, (3)에 의해 둘 다일 수는 없다.

**(5).** $\operatorname{Ran} \psi^k = 2^k\mathbb{Z}$이고 $\operatorname{Ker} \psi^k = \{0\}$이다. $k \ge 1$이면 둘의 합은 $2^k\mathbb{Z}$이고 $1$이 속하지 않으므로 $\mathbb{Z}$가 아니다. $\mathbb{Z}$가 부분가군 $N$, $N'$의 내부 직합이고 $a \in N$, $b \in N'$이 $0$이 아니면 $0$이 아닌 $ab$가 $N \cap N' = \{0\}$에 속하게 되어 모순이다. 따라서 $\mathbb{Z}$는 직기약가군이다. $\psi$는 전사가 아니고, $\psi^k(1) = 2^k \ne 0$이다.
:::

## 예시와 반례

:::example[ℤ/12ℤ 의 2배]
$\mathbb{Z}$-가군 $M = \mathbb{Z}/12\mathbb{Z}$의 길이는 $3$이고, $\varphi$가 $2$배이면 $\varphi^3$은 $8$배입니다. $\operatorname{Ran} \varphi^3 = \{0, 4, 8\}$이고 $\operatorname{Ker} \varphi^3 = \{0, 3, 6, 9\}$입니다(잉여류를 대표로 적었습니다). $M$은 원소가 $3$개인 부분가군과 $4$개인 부분가군의 내부 직합입니다. $2$배는 앞의 것에서 $4$와 $8$을 맞바꾸고, 뒤의 것에서는 두 번 하면 $0$입니다. 상과 핵은 $\varphi^2$에서 이미 멈췄습니다. 길이 $n$은 언제나 충분한 횟수이지 꼭 필요한 횟수는 아닙니다.
:::

:::example[길이만큼 필요할 때]
$F^n$에서 $e_1$을 $0$으로, $k \ge 2$에서 $e_k$를 $e_{k-1}$로 보내는 선형사상 $\varphi$는 $\varphi^{n-1}(e_n) = e_1 \ne 0$이고 $\varphi^n = 0$입니다. $\operatorname{Ran} \varphi^{n-1}$은 $e_1$이 생성하는 직선이고, $n \ge 2$이면 $\operatorname{Ker} \varphi^{n-1}$이 이것을 포함하므로 $n - 1$번으로는 갈라지지 않습니다.
:::

:::example[행렬로 본 피팅 분해]
$R = F$이면 (2)는 정사각행렬 $A$가 $\begin{pmatrix} B & O \\ O & N \end{pmatrix}$과 닮았다는 말입니다. $B$는 가역이고 $N$은 거듭제곱이 $O$가 되는 행렬이며, 한쪽 블록이 없을 수도 있습니다. $A$의 고윳값이 $F$ 안에 하나도 없어도 이렇게 나눌 수 있습니다.
:::

:::counterexample[직기약이 아니면 둘 다 아닐 수 있다]
$F^2$에서 $e_1$을 $e_1$로, $e_2$를 $0$으로 보내는 사상은 동형사상도 멱영도 아닙니다. (3)에서 직기약이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[상이 전체인데 핵이 있는 사상]
$F$의 원소의 열 $(x_1, x_2, \dots)$ 전체의 벡터공간에서 첫 항을 버려 $(x_2, x_3, \dots)$로 보내는 사상을 봅시다. 거듭 합성한 것도 모두 전사이지만, $k$번 합성한 것의 핵은 처음 $k$개 밖의 항이 모두 $0$인 열 전체로 계속 커집니다. 상과 핵의 교집합이 $\{0\}$이 되는 때가 오지 않습니다. 유한 길이가 아니면 상이 멈춰도 핵은 멈추지 않을 수 있습니다.
:::

## 확인 질문

:::check[M 이 영가군이면 (1)–(2)는 무엇을 말할까요?]
$n = 0$이고 $\varphi^0 = i_M$입니다. $\operatorname{Ran} \varphi^0 = M = \{0\}$이고 $\operatorname{Ker} \varphi^0 = \{0\}$이므로 $\{0\}$이 $\{0\}$, $\{0\}$의 내부 직합이라는 말입니다. 이때 $\varphi$는 동형사상이면서 멱영입니다. (3)에서는 직기약가군이 영가군이 아니므로 이런 일이 생기지 않습니다.
:::

:::check[직기약가군의 두 멱영인 자기준동형을 합성하면 멱영일까요?]
유한 길이이면 그렇습니다. $\varphi$가 멱영이면 단사가 아니므로 $\psi \circ \varphi$도 단사가 아니고, (3)에 의해 멱영입니다. $M$이 직기약이 아니면 성립하지 않습니다. $F^2$에서 $e_1$을 $e_2$로, $e_2$를 $0$으로 보내는 사상과 $e_2$를 $e_1$로, $e_1$을 $0$으로 보내는 사상은 멱영이지만, 합성은 직선 하나 위에서 항등함수입니다.
:::

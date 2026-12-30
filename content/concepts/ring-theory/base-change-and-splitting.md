---
title: 스칼라 확대와 브라우어 군
title_en: Base Change and the Brauer Group
aliases: [브라우어 군 사이의 준동형, 분해하는 체와 브라우어 류, 상대 브라우어 군, 유한 확대가 분해할 조건, splitting fields and the Brauer group, relative Brauer group, functoriality of the Brauer group]
kind: theorem
field: ring-theory
msc: ["16K50", "16K20"]
level: undergrad
summary: 체의 확대는 브라우어 군 사이의 준동형을 주고 그 핵은 확대한 체가 분해하는 류 전체이다. 유한 확대체가 중심 단순 대수를 분해하는 것은 그 체를 품고 차수가 확대의 차수와 같은 대수가 같은 류에 있을 때이다. 따라서 나눗셈대수의 차수는 그것을 분해하는 유한 확대의 차수를 나눈다.
requires: [field, ring-homomorphism, extension-field, central-simple-algebra, base-change-of-an-algebra, splitting-by-a-finite-extension, brauer-group, centralizer-theorem, maximal-subfields, tensor-product-of-algebras, simple-ring, modules-over-a-division-ring, left-module, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, group-homomorphism, operation-on-equivalence-classes, quaternion]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Definition 074L 뒤의 글, brauer.tex:437–447; Definition 074Y와 그 뒤의 글, brauer.tex:622–632; Theorem 074Z, brauer.tex:634–676; Lemma 0751, brauer.tex:689–703"
    checked: original
    note: "출처는 체의 준동형 k → k' 이 브라우어 군의 준동형을 준다는 것과, k' 이 A 를 분해하는 것이 A 의 류가 자명한 류로 가는 것과 같다는 것을 말한다. (3)이 Theorem 074Z 이고, (가)에서 (나)로 가는 증명은 출처처럼 End_k(V) 안의 중심화를 쓴다. 출처는 A 의 반대쪽 류의 대수를 얻은 뒤 반대환으로 옮기고, 이 항목은 처음부터 A^op 에서 시작한다. (4)의 (i)이 Lemma 0751 이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 4.5, Lemma 4.6, p.10; Lemma 4.6의 증명, p.11"
    checked: original
    note: "Lemma 4.5 와 그 뒤의 글이 (1)의 준동형이고, Lemma 4.6 은 L 이 A 를 분해하면 A 와 브라우어 동치이고 차원이 [L : F]² 이며 L 을 극대 부분체로 품는 대수를 만든다. (3)의 한쪽 방향이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$와 $K$가 [[field|체]]이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. 스칼라 확대 $A_K$는 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 것이고, 분해한다는 말과 차수 $\deg$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것, 브라우어 류 $[A]$와 $\operatorname{Br}(k)$는 [[brauer-group|브라우어 군]]의 것이다. $K$를 $\eta$를 구조 사상으로 하는 $k$-대수로 보고, 유한 확대와 $[K : \eta(k)]$는 [[extension-field|확대체]]의 것이다. $A$는 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]이다.

1. (준동형)
   - (i) $k$ 위의 모든 중심 단순 대수 $B$에서 $\operatorname{Br}(\eta)([B]) = [B_K]$인 함수 $\operatorname{Br}(\eta) : \operatorname{Br}(k) \to \operatorname{Br}(K)$가 정확히 하나 있고, 이것은 [[group-homomorphism|군 준동형]]이다.
   - (ii) $\operatorname{Br}(\eta)([A]) = 1$인 것은 정확히 $K$와 $\eta$가 $A$를 분해할 때이다. 따라서 $K$와 $\eta$가 $A$를 분해하는지는 류 $[A]$로 정해진다.
   - (iii) $K'$이 체이고 $\eta' : K \to K'$이 $\eta'(1) = 1$인 환 준동형이면 $\operatorname{Br}(\eta' \circ \eta) = \operatorname{Br}(\eta') \circ \operatorname{Br}(\eta)$이다. 항등함수 $i_k$에 대하여 $\operatorname{Br}(i_k)$는 $\operatorname{Br}(k)$의 항등함수이다.
2. (유한 확대에서 자명해진다) $\operatorname{Br}(k)$의 원소 $\alpha$마다 체 $K_0$과 $\eta_0(1) = 1$인 환 준동형 $\eta_0 : k \to K_0$이 있어, $K_0$은 $\eta_0(k)$의 유한 확대이고 $\operatorname{Br}(\eta_0)(\alpha) = 1$이다.

(3)과 (4)에서 $K$는 $\eta(k)$의 유한 확대이고 $n = [K : \eta(k)]$라 하자.

3. (유한 확대가 분해할 조건) 다음은 서로 동치이다.
   - (가) $K$와 $\eta$는 $A$를 분해한다.
   - (나) $[A'] = [A]$이고 $\deg A' = n$인 $k$ 위의 중심 단순 대수 $A'$과, $k$-대수 준동형 $K \to A'$이 있다.
4. (차수의 제한) $D$가 $k$ 위의 중심 나눗셈대수라 하자.
   - (i) $K$와 $\eta$가 $D$를 분해하면 $\deg D$는 $n$을 나눈다.
   - (ii) $\deg A$와 $n$이 서로소이고 $K$와 $\eta$가 $A$를 분해하면 $A \cong M_{d \times d}(k)$이다. 여기서 $d = \deg A$이다.
   - (iii) $n = \deg D$이면, $K$와 $\eta$가 $D$를 분해하는 것은 정확히 $k$-대수 준동형 $K \to D$가 있을 때이다.
:::

:::english
Let $\eta : k \to K$ be a homomorphism of fields and $A$ a central simple algebra over $k$.

1. $[B] \mapsto [B_K]$ is a well-defined group homomorphism $\operatorname{Br}(\eta) : \operatorname{Br}(k) \to \operatorname{Br}(K)$; its kernel consists of the classes split by $K$; and $\operatorname{Br}(\eta' \circ \eta) = \operatorname{Br}(\eta') \circ \operatorname{Br}(\eta)$.
2. Every element of $\operatorname{Br}(k)$ becomes trivial over some finite extension of $k$.

Now let $K$ be finite over $\eta(k)$ of degree $n$.

3. $K$ splits $A$ if and only if there is a central simple algebra $A'$ of degree $n$ with $[A'] = [A]$ that contains a copy of the $k$-algebra $K$.
4. If $K$ splits a central division algebra $D$, then $\deg D$ divides $n$. If $K$ splits $A$ and $\deg A$ is prime to $n$, then $A$ is already a matrix algebra over $k$. If $n = \deg D$, then $K$ splits $D$ if and only if $K$ embeds in $D$ as a $k$-algebra.
:::

## 직관

체를 넓히면 나눗셈대수가 행렬대수로 풀릴 수 있습니다. 브라우어 군에서는 이 일이 $[A]$가 $1$로 가는 것입니다. 준동형의 핵이므로, 한 확대체가 두 대수를 분해하면 텐서곱도 분해하고 반대환도 분해합니다.

어떤 유한 확대가 $A$를 분해할까요? 나눗셈대수 $D$의 극대 부분체는 $D$를 분해합니다. (3)은 분해하는 체가 본질적으로 이것뿐이라고 말합니다. $K$가 $D$ 안에 들어가지 않더라도, $D$에 알맞은 크기의 행렬환을 씌우면 $K$가 그 안에 들어가고 $K$의 차수가 그 대수의 차수와 같아집니다.

그래서 분해하는 유한 확대의 차수에는 하한이 있습니다. 차수가 $2$인 나눗셈대수는 차수가 홀수인 확대를 아무리 해도 풀리지 않습니다. 이 항목의 증명에서 새로 하는 일은 $K$를 품는 대수 $A'$을 만드는 것입니다. $A^{\mathrm{op}}$와 $K$가 함께 작용하는 벡터공간에서 $A^{\mathrm{op}}$의 중심화를 취하면 $K$가 그 안에 있고, 류는 반대의 반대이므로 $[A]$가 됩니다.

## 증명

:::idea
스칼라 확대가 행렬환과 텐서곱을 보존하므로 (1)이 나온다. (3)에서 $K$가 $A$를 분해하면 $A^{\mathrm{op}}$도 분해하므로 $A^{\mathrm{op}}$는 $K^d$에 $K$-선형으로 작용한다. $K^d$를 $k$ 위의 벡터공간으로 보고 그 선형사상의 대수 안에서 $A^{\mathrm{op}}$의 중심화를 취한다.
:::

:::hint
$k$-선형사상 $K^d \to K^d$ 전체의 대수는 행렬대수이므로 류가 $1$이다. 그 안의 중심 단순 부분대수와 그 중심화의 류를 곱하면 무엇인가?
:::

:::hint
(4)는 (3)의 $A'$이 $D$ 위의 행렬환이라는 것에서 나온다.
:::

:::proof
**1의 증명.** (i) $B$와 $B'$이 $k$ 위의 중심 단순 대수이고 $M_{p \times p}(B) \cong M_{q \times q}(B')$이면 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 (2)의 (iii)과 (1)의 (iv)에 의해 $K$-대수로서
$$
\begin{aligned}
M_{p \times p}(B_K) &\cong M_{p \times p}(B)_K \\
&\cong M_{q \times q}(B')_K \\
&\cong M_{q \times q}(B'_K)
\end{aligned}
$$
이다. $B_K$와 $B'_K$는 [[central-simple-algebra|중심 단순 대수]]의 (4)의 (iv)에 의해 $K$ 위의 중심 단순 대수이므로 $[B] = [B']$이면 $[B_K] = [B'_K]$이다. $\operatorname{Br}(k)$의 모든 원소는 $[B]$ 꼴이므로([[brauer-group|브라우어 군]]의 (2)) [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수 $\operatorname{Br}(\eta)$가 정확히 하나 있다. 대수의 스칼라 확대의 (2)의 (i)에 의해 $(B \otimes_k B')_K \cong B_K \otimes_K B'_K$이므로 이것은 군 준동형이다.

(ii) 브라우어 군의 (4)의 (i)에 의해 $[A_K] = 1$인 것은 정확히 $K$-대수로서 $A_K \cong M_{d \times d}(K)$인 $d$가 있을 때이다.

(iii) 대수의 스칼라 확대의 (2)의 (v)에 의해 $(B_K)_{K'} \cong B_{K'}$이고, 오른쪽은 $\eta' \circ \eta$에 의한 스칼라 확대이다. $K = k$이고 $\eta = i_k$이면 $B_K = k \otimes_k B \cong B$이다([[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (4)의 (ii)).

**2의 증명.** $\alpha = [B]$인 $B$를 잡고 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (1)과 이 항목의 (1)의 (ii)를 쓴다.

**3의 증명.** $K$의 $k$ 위의 차원은 $\eta(k)$ 위의 차원과 같으므로 $n = \dim_k K$이다.

**(나)이면 (가)이다.** $j : K \to A'$이 $k$-대수 준동형이라 하자. $K$는 단순환이므로 [[simple-ring|단순환]]의 (4)에 의해 $j$는 단사이고, $K_1 = j(K)$는 $A'$의 부분대수이며 체이다. $[K_1 : k] = n = \deg A'$이므로 [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (2)에 의해 $K_1$과 포함 함수 $\iota : k \to K_1$은 $A'$을 분해한다. $j$를 $K$에서 $K_1$로의 동형사상으로 보면 $j \circ \eta = \iota$이므로 $j^{-1} \circ \iota = \eta$이다. 유한 확대에서의 분해와 차수의 (3)의 (i)에 의해 $K$와 $\eta$는 $A'$을 분해한다. $[A'] = [A]$이므로 (1)의 (ii)에 의해 $A$도 분해한다.

**(가)이면 (나)이다.** $d = \deg A$, $B = A^{\mathrm{op}}$라 하자. 유한 확대에서의 분해와 차수의 (3)의 (ii)와 (2)의 (ii)에 의해 $K$와 $\eta$는 $B$를 분해하고 $\deg B = d$이므로, $K$-대수의 동형사상 $\psi : B_K \to M_{d \times d}(K)$가 있다. $V = K^d$를 $c \in k$의 스칼라배가 $\eta(c)$배인 $k$ 위의 벡터공간으로 보자. [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 (4)의 (ii)에 의해 $\dim_k V = nd$이다. $\Lambda = L(V, V)$를 $k$-선형사상 $V \to V$ 전체의 $k$-대수라 하자([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]과 [[left-module|왼쪽 가군]]의 (10)의 (ii)). [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)와 (4)에 의해 $\Lambda \cong M_{nd \times nd}(k)$이므로 $\Lambda$는 $k$ 위의 중심 단순 대수이고 $[\Lambda] = 1$이다.

$b \in B$를 $v$에서의 값이 $\psi(1 \otimes b)v$인 함수로 보내는 함수 $\rho : B \to \Lambda$와, $s \in K$를 $v$에서의 값이 $sv$인 함수로 보내는 함수 $\sigma : K \to \Lambda$는 $k$-대수 준동형이다. $\psi(1 \otimes b)$를 곱하는 것은 $K$-선형이므로 $\rho(B)$와 $\sigma(K)$의 원소는 서로 교환한다. $B$는 단순환이므로 $\rho$는 단사이고 $\rho(B) \cong B$는 $\Lambda$의 중심 단순 부분대수이다. $A' = C_{\Lambda}(\rho(B))$라 하자. 브라우어 군의 (4)의 (iv)에 의해 $A'$은 $k$ 위의 중심 단순 대수이고
$$
1 = [\Lambda] = [\rho(B)][A'] = [A]^{-1}[A']
$$
이므로 $[A'] = [A]$이다. [[centralizer-theorem|중심화 정리]]의 (1)에 의해 $\dim_k A' = (nd)^2/d^2 = n^2$이므로 $\deg A' = n$이다. $\sigma(K) \subseteq A'$이므로 $\sigma$는 $k$-대수 준동형 $K \to A'$이다.

**4의 증명.** (i) (3)에 의해 $[A'] = [D]$이고 $\deg A' = n$인 $A'$이 있다. 브라우어 군의 (4)의 (iii)에 의해 $A' \cong M_{r \times r}(D)$이고, 유한 확대에서의 분해와 차수의 (2)의 (i)에 의해 $n = r \cdot \deg D$이다.

(ii) $A \cong M_{r \times r}(D)$인 중심 나눗셈대수 $D$를 잡자. $\deg A = r \cdot \deg D$이므로 $\deg D$는 $\deg A$를 나눈다. $[D] = [A]$이므로 (1)의 (ii)에 의해 $K$와 $\eta$는 $D$를 분해하고, (i)에 의해 $\deg D$는 $n$을 나눈다. 따라서 $\deg D = 1$이고 유한 확대에서의 분해와 차수의 (2)의 (iii)에 의해 $D = k$이다. $r = \deg A = d$이다.

(iii) 준동형 $K \to D$가 있으면 (3)에서 $A' = D$로 두어 $D$가 분해된다. 거꾸로 $K$와 $\eta$가 $D$를 분해하면 (3)의 $A'$과 준동형 $K \to A'$이 있다. $[A'] = [D]$이고 $\dim_k A' = n^2 = \dim_k D$이므로 브라우어 군의 (4)의 (ii)에 의해 $A' \cong D$이고, 이 동형사상을 합성하면 된다.
:::

## 예시와 반례

:::example[실수에서 복소수로]
$\eta : \mathbb{R} \to \mathbb{C}$를 실수를 복소수로 읽는 함수라 합시다. $s + ti$를 $s\mathbf{1} + t\mathbf{i}$로 보내는 $\mathbb{R}$-대수 준동형 $\mathbb{C} \to \mathbf{H}$가 있고 $[\mathbb{C} : \mathbb{R}] = 2 = \deg \mathbf{H}$이므로, (4)의 (iii)에 의해 $\mathbb{C}$는 [[quaternion|사원수]] 전체 $\mathbf{H}$를 분해합니다. 곧 $\mathbf{H}_{\mathbb{C}} \cong M_{2 \times 2}(\mathbb{C})$이고 $\operatorname{Br}(\eta)([\mathbf{H}]) = 1$입니다. $[\mathbf{H}] \ne 1$이므로 $\operatorname{Br}(\eta)$는 단사가 아닙니다.
:::

:::example[류가 $1$일 때의 (3)]
$A = k$이고 $K$가 $\eta(k)$의 $n$차 확대이면 $K$는 $A$를 분해하므로, (3)의 $A'$은 류가 $1$이고 차수가 $n$인 대수, 곧 $M_{n \times n}(k)$와 동형인 대수입니다. $K$의 원소를 곱하는 함수를 $K$의 $k$ 위의 기저로 쓴 행렬이 준동형 $K \to M_{n \times n}(k)$를 줍니다. $\mathbb{C}$와 $\mathbb{R}$이면 $s + ti$를 $\begin{pmatrix} s & -t \\ t & s \end{pmatrix}$로 보내는 함수입니다.
:::

:::counterexample[분해하지만 안에 들어가지 않는 체]
$\mathbb{C}$는 $\mathbb{R}$-대수 $\mathbb{R}$을 분해하지만 $\mathbb{R}$-대수 준동형 $\mathbb{C} \to \mathbb{R}$은 없습니다. $i$가 갈 곳, 곧 제곱이 $-1$인 실수가 없기 때문입니다. (4)의 (iii)에서 $n = \deg D$라는 조건을 뺄 수 없고, (3)에서는 $A$ 대신 같은 류의 더 큰 대수 $A'$을 써야 합니다.
:::

:::counterexample[차수가 맞아도 분해하지 못하는 확대]
$k = \mathbb{Q}$이고 $D$가 $\mathbb{Q}$ 위의 차수 $2$인 중심 나눗셈대수, $K = \mathbb{Q}(c)$가 $c^2 = m \in \mathbb{Q}$인 이차 확대라 합시다. (4)의 (iii)에 의해 $K$가 $D$를 분해하려면 $D$에 $x^2 = m$인 $x$가 있어야 합니다. $D$가 $\mathbf{H}$의 부분환 $\{t\mathbf{1} + v_1\mathbf{i} + v_2\mathbf{j} + v_3\mathbf{k} : t, v_1, v_2, v_3 \in \mathbb{Q}\}$이고 $m = 2$이면 그런 $x$가 없습니다. 이 $D$는 $\mathbb{Q}$ 위에서 $4$차원이고, $0$이 아닌 $q \in D$의 역원 $|q|^{-2}q^*$가 $D$에 속하며, $\mathbf{i}$, $\mathbf{j}$와 교환하는 원소는 $t\mathbf{1}$뿐이므로 차수 $2$인 중심 나눗셈대수입니다. $\mathbf{H}$에서 제곱이 양의 실수 $2$인 원소는 $\sqrt{2}\,\mathbf{1}$과 $-\sqrt{2}\,\mathbf{1}$뿐이기 때문입니다. 차수가 나누어떨어진다는 (4)의 (i)은 필요한 조건이지만 충분한 조건은 아닙니다.
:::

## 확인 질문

:::check[$k$ 위의 차수 $6$인 중심 나눗셈대수를 분해하는 유한 확대의 차수로 $9$가 가능한가? $12$는?]
$9$는 (4)의 (i)에 의해 불가능합니다. $6$이 $9$를 나누지 않습니다. $12$는 (4)의 (i)로는 막히지 않습니다. $12$차 확대가 분해하는지는 (3)에 의해 그 체가 $M_{2 \times 2}(D)$ 안에 들어가는지로 정해집니다.
:::

:::check[$K$와 $\eta$가 $A$를 분해하지 않으면, 모든 자연수 $m$에 대하여 $M_{m \times m}(A)$도 분해하지 않는가?]
그렇습니다. $[M_{m \times m}(A)] = [A]$이고 (1)의 (ii)에 의해 분해하는지는 류로 정해집니다.
:::

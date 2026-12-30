---
title: 중심화 정리
title_en: Centralizer Theorem
aliases: [이중 중심화 정리, 단순 부분대수의 중심화, 중심 단순 대수의 이중 중심화, centralizer theorem, double centralizer theorem for central simple algebras]
kind: theorem
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 중심 단순 대수 A의 단순 부분대수 B와 그 중심화 C에 대하여, C도 단순하고 B와 C의 차원의 곱은 A의 차원이며 C의 중심화는 다시 B이다. B가 중심 단순 대수이면 A는 B와 C의 텐서곱이다.
requires: [field, center-and-opposite-ring, central-simple-algebra, simple-ring, tensor-product-of-algebras, left-module, endomorphism-ring-of-a-left-module, matrix-ring-over-a-ring, basis-extension-over-a-field, enveloping-algebra-criterion, quaternion, double-centralizer-theorem-for-semisimple-subalgebras]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Theorem 074T, brauer.tex:528–564; Lemma 074U, brauer.tex:566–580"
    checked: original
    note: "출처는 단순 A-가군 M 과 L = End_A(M) 을 잡고 B 의 중심화를 M 위의 B ⊗ L^op-자기준동형 전체로 보아 차원을 센다. (1), (2)의 증명은 이것을 왼쪽 가군으로 옮긴 것이다. 출처의 (3)은 C 의 중심화가 B 라는 것이고, Lemma 074U 가 (4)의 뒷문장이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Theorem 3.6, Theorem 3.7, p.8"
    checked: original
    note: "Theorem 3.7 은 중심 단순 부분대수 B 에 대하여 A 가 B 와 그 중심화의 텐서곱이라는 것을 말한다. 이때 A 는 중심 단순 대수라고 가정하지 않는다. Theorem 3.6 은 B 가 행렬대수 M_q(F) 인 경우이고, A 가 중심화 위의 행렬환 M_q(C) 가 된다고 적는다. 첫째 확인 질문은 이 정리에서 A = M₆(k), q = 2 인 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.10절, Problem 3.23 (a)–(c), p.44"
    checked: original
    note: "출처는 SU(2) 의 2차원 표현을 실 4차원 표현으로 볼 때 그 자기준동형 전체가 사원수의 환이라는 것을 보이라고 한다. 예시 가운데 4 × 4 실행렬 안의 사원수를 다루는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]이며, $B$가 $A$의 부분대수이고 [[simple-ring|단순환]]이라 하자. 부분대수, 중심 $Z(\cdot)$, 중심화 $C_A(\cdot)$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 대수의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 것이다.
$$
C = C_A(B)
$$
라 하자.

1. (중심화도 단순하다) $C$는 단순 $k$-대수이고
   $$
   \dim_k B \cdot \dim_k C = \dim_k A
   $$
   이다.
2. (이중 중심화) $C_A(C) = B$이다.
3. (중심) $Z(B) = B \cap C = Z(C)$이다.
4. (중심 단순 부분대수) $B$가 $k$ 위의 중심 단순 대수인 것은 정확히 $C$가 $k$ 위의 중심 단순 대수일 때이다. 이때 $b \otimes c$를 $bc$로 보내는 함수는 $k$-대수의 동형사상 $B \otimes_k C \to A$이다.
:::

:::english
Let $A$ be a central simple algebra over a field $k$, let $B$ be a simple subalgebra of $A$, and let $C = C_A(B)$ be its centralizer.

1. $C$ is simple and $\dim_k B \cdot \dim_k C = \dim_k A$.
2. $C_A(C) = B$.
3. $Z(B) = B \cap C = Z(C)$.
4. $B$ is central simple over $k$ if and only if $C$ is. In that case multiplication gives an isomorphism $B \otimes_k C \cong A$.
:::

## 직관

부분대수 $B$가 크면 $B$의 모든 원소와 교환하는 원소는 적습니다. 이 정리는 그 관계가 정확한 곱이라고 말합니다. $B$의 차원과 중심화 $C$의 차원을 곱하면 언제나 $A$의 차원입니다. 그래서 $B$와 $C$는 짝을 이루고, 한쪽의 중심화를 취하면 다른 쪽이 나옵니다.

중심 단순 대수끼리의 텐서곱 $B \otimes_k C$에서는 두 인자가 서로의 중심화입니다. (4)는 그 거꾸로입니다. 중심 단순 대수 $A$ 안에 중심 단순 대수 $B$가 들어 있으면 $A$는 $B$를 인자로 갖는 텐서곱입니다. $B$의 중심이 $k$보다 크면 $B$와 $C$가 그 중심을 함께 가지므로 곱으로 $A$를 채우지 못합니다. 그래도 차원의 등식은 성립합니다.

$A$가 행렬대수일 때는 [[double-centralizer-theorem-for-semisimple-subalgebras|반단순 부분대수의 이중 중심화 정리]]에서 이중 중심화를 더 넓은 부분대수에 대해 보았습니다. 여기서는 $A$를 중심 단순 대수로 넓히고 $B$를 단순환으로 좁혔습니다.

## 증명

:::idea
단순 왼쪽 $A$-가군 $S$와 $L = \operatorname{End}_A(S)$를 잡으면 $A$는 $S$ 위에서 $L$과 교환하는 사상 전체이다. $C$는 $L$과도 $B$와도 교환하는 사상 전체이므로 단순 대수 $B \otimes_k L$ 위의 가군 $S$의 자기준동형환이다. 그 모양과 차원은 단순 대수의 가군에서 이미 안다.
:::

:::hint
단순 대수 $R$과 단순 $R$-가군 $T$에 대하여 $\operatorname{End}_R(T^r)$은 어떤 환인가? $\dim_k R$, $\dim_k T$, $\dim_k \operatorname{End}_R(T)$ 사이에는 어떤 등식이 있는가?
:::

:::hint
(2)는 (1)을 $B$와 $C$에 한 번씩 쓰고 차원을 견주면 된다.
:::

:::proof
**1의 증명.** $A$의 $\{0\}$이 아닌 왼쪽 아이디얼 가운데 $k$ 위의 차원이 가장 작은 것을 $S$라 하고 $L = \operatorname{End}_A(S)$라 하자. $S$는 단순 왼쪽 $A$-가군이다. [[simple-ring|단순환]]의 (3)의 (iii)에 의해 $L$은 $k$ 위의 유한차원 나눗셈대수이고
$$
\dim_k A \cdot \dim_k L = (\dim_k S)^2
$$
이며, $a$를 $s$에서의 값이 $as$인 함수로 보내는 함수는 $k$-대수의 동형사상 $\lambda : A \to \operatorname{End}_L(S)$이다. 단순환의 (3)의 (iv)에 의해 $Z(L) = \{c\,i_S : c \in k\}$이므로 $L$은 $k$ 위의 중심 단순 대수이다([[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)).

$R = B \otimes_k L$이라 하자. [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (4)의 (ii)와 중심 단순 대수의 (4)의 (i)에 의해 $R \cong L \otimes_k B$는 단순 $k$-대수이고, 체 위의 대수의 텐서곱의 (1)의 (iii)에 의해 $\dim_k R = \dim_k B \cdot \dim_k L$이다. $b \in B$, $l \in L$, $s \in S$이면 $b\,l(s) = l(bs)$이다. 그러므로 체 위의 대수의 텐서곱의 (3)과 [[left-module|왼쪽 가군]]의 (10)의 (ii)에 의해 $S$는
$$
(b \otimes l)s = b\,l(s)
$$
인 왼쪽 $R$-가군이다. 순수 텐서가 $R$을 생성하고 $b \otimes l = (b \otimes 1)(1 \otimes l)$이므로, $k$-선형사상 $\varphi : S \to S$가 $R$-준동형인 것은 정확히 $\varphi$가 모든 $l \in L$과 교환하고 모든 $b \in B$의 스칼라배와 교환할 때이다. 앞의 조건은 $\varphi \in \operatorname{End}_L(S)$, 곧 $\varphi = \lambda(a)$인 $a \in A$가 있다는 것이고, $\lambda$가 단사이므로 뒤의 조건은 $a \in C$라는 것이다. 따라서 $\lambda$를 $C$로 제한하면 $k$-대수의 동형사상 $C \to \operatorname{End}_R(S)$이다.

$T$를 단순 왼쪽 $R$-가군이라 하고(이를테면 $R$의 $\{0\}$이 아닌 왼쪽 아이디얼 가운데 차원이 가장 작은 것) $E = \operatorname{End}_R(T)$라 하자. $S$는 $k$ 위에서 유한차원이므로 유한생성 $R$-가군이고([[left-module|왼쪽 가군]]의 (10)의 (iii)), 단순환의 (2)에 의해 $S \cong T^r$인 정수 $r$이 있다. $S \ne \{0\}$이므로 $r \ge 1$이다. [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (iii), (4)의 (ii), (6)에 의해 $k$-대수로서
$$
C \cong \operatorname{End}_R(T^r) \cong M_{r \times r}(E)
$$
이다. 단순환의 (3)의 (iii)에 의해 $E$는 유한차원 나눗셈대수이고 $\dim_k R \cdot \dim_k E = (\dim_k T)^2$이다. 단순환의 (1)에 의해 $C$는 단순환이다. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (8)에 의해 $\dim_k C = r^2 \dim_k E$이므로
$$
\begin{aligned}
\dim_k R \cdot \dim_k C &= r^2(\dim_k T)^2 \\
&= (\dim_k S)^2 \\
&= \dim_k A \cdot \dim_k L
\end{aligned}
$$
이다. $\dim_k R = \dim_k B \cdot \dim_k L$을 넣고 $\dim_k L \ge 1$로 나누면 $\dim_k B \cdot \dim_k C = \dim_k A$이다.

**2의 증명.** (1)에 의해 $C$는 $A$의 단순 부분대수이므로 (1)을 $C$에 쓸 수 있고, $\dim_k C \cdot \dim_k C_A(C) = \dim_k A$이다. 따라서 $\dim_k C_A(C) = \dim_k B$이다. [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (1)의 (ii)에 의해 $B \subseteq C_A(C)$이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $C_A(C) = B$이다.

**3의 증명.** $B$의 원소 가운데 $B$의 모든 원소와 교환하는 것이 $Z(B)$이므로 $Z(B) = B \cap C_A(B) = B \cap C$이다. 같은 까닭으로 $Z(C) = C \cap C_A(C)$이고, (2)에 의해 이것은 $C \cap B$이다.

**4의 증명.** $B$와 $C$는 유한차원 단순 대수이므로 각각이 중심 단순 대수인 것은 정확히 중심이 $k$일 때이고, (3)에 의해 두 조건은 같다. $B$가 중심 단순 대수라 하자. $B$와 $C$의 원소는 서로 교환하므로 $b \otimes c$를 $bc$로 보내는 $k$-대수 준동형 $h : B \otimes_k C \to A$가 있다. 중심 단순 대수의 (4)의 (i)에 의해 $B \otimes_k C$는 단순환이므로 단순환의 (4)에 의해 $h$는 단사이다. (1)과 체 위의 대수의 텐서곱의 (6)에 의해 $h$는 동형사상이다.
:::

## 예시와 반례

:::example[양 끝의 경우]
$B = k$이면 $C = A$이고, $B = A$이면 $C = Z(A) = k$입니다. 두 경우의 차원의 등식은 $1 \cdot \dim_k A = \dim_k A$와 $\dim_k A \cdot 1 = \dim_k A$입니다.
:::

:::example[$4 \times 4$ 실행렬 안의 사원수]
[[quaternion|사원수]] 전체 $\mathbf{H}$는 $\mathbb{R}$ 위의 $4$차원 벡터공간이므로 $A = L(\mathbf{H}, \mathbf{H})$는 $M_{4 \times 4}(\mathbb{R})$과 동형입니다. $B$를 사원수를 왼쪽에서 곱하는 사상 전체라 하면 $B \cong \mathbf{H}$입니다. 사원수를 오른쪽에서 곱하는 사상은 모두 $B$와 교환하고, 이런 사상 전체는 $4$차원입니다. (1)에 의해 $\dim_{\mathbb{R}} C = 16/4 = 4$이므로 $C$는 정확히 오른쪽에서 곱하는 사상 전체입니다. 오른쪽에서 곱하면 순서가 뒤집히므로 $C \cong \mathbf{H}^{\mathrm{op}}$입니다. (4)의 $B \otimes_{\mathbb{R}} C \cong A$는 [[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 (1)을 $\mathbf{H}$에 쓴 것과 같습니다.
:::

:::example[중심이 큰 부분대수]
$A = \mathbf{H}$, $k = \mathbb{R}$, $B = \{s\mathbf{1} + t\mathbf{i} : s, t \in \mathbb{R}\}$이라 합시다. $B$는 $\mathbb{C}$와 동형인 체이고 $2$차원이므로 (1)에 의해 $C$도 $2$차원입니다. $B$는 가환환이라 $B \subseteq C$이고, 따라서 $C = B$입니다. $B$의 중심은 $\mathbb{R}$보다 크고, $B$와 $C$의 곱은 $B$에 머무릅니다. (4)의 동형이 성립하지 않는 경우입니다.
:::

:::counterexample[단순환이 아닌 부분대수에서 어긋나는 차원]
$A = M_{3 \times 3}(k)$에서 $B = \{\operatorname{diag}(s, t, t) : s, t \in k\}$라 하면 $B \cong k \times k$이고 단순환이 아닙니다. $\operatorname{diag}(1, 0, 0)$과 교환하는 행렬은 첫째 행과 첫째 열에서 $(1, 1)$ 성분 말고는 모두 $0$인 것이므로 $C \cong k \times M_{2 \times 2}(k)$이고 $5$차원입니다. $2 \cdot 5 = 10$은 $9$가 아니고, $C$도 단순환이 아닙니다.
:::

:::counterexample[이중 중심화가 더 커지는 부분대수]
$A = M_{2 \times 2}(k)$에서 $B$를 위삼각행렬 전체라 하면 $C = kI_2$이고 $C_A(C) = A \ne B$입니다. $B$는 $3$차원이고 $3 \cdot 1$은 $4$가 아닙니다. $B$에는 $kE_{1,2}$라는 양쪽 아이디얼이 있어서 단순환이 아닙니다.
:::

## 확인 질문

:::check[$M_{6 \times 6}(k)$ 안에 $M_{2 \times 2}(k)$와 동형인 부분대수 $B$가 있다. 그 중심화는 어떤 대수인가?]
$C$는 $36/4 = 9$차원이고, (4)에 의해 $k$ 위의 중심 단순 대수이며 $M_{2 \times 2}(k) \otimes_k C \cong M_{6 \times 6}(k)$입니다. $C \cong M_{m \times m}(D)$라 하면 왼쪽은 $M_{2m \times 2m}(D)$이므로 [[central-simple-algebra|중심 단순 대수]]의 (1)의 (ii)에 의해 $D = k$, $m = 3$입니다. 곧 $C \cong M_{3 \times 3}(k)$입니다.
:::

:::check[$k$ 위의 $9$차원 중심 나눗셈대수 $D$ 안에 $2$차원 부분대수가 있을 수 있는가?]
없습니다. $D$의 부분대수는 나눗셈환이므로 단순환이고, (1)에 의해 그 차원은 $9$를 나눕니다. $2$는 $9$를 나누지 않습니다.
:::

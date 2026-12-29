---
title: 텐서곱의 오른쪽 완전성
title_en: Right Exactness of the Tensor Product
aliases: [텐서곱의 우완전성, 텐서곱의 핵, 여핵과 텐서곱, 텐서곱의 제시 행렬, right exactness of tensor product, kernel of a tensor product of maps, presentation of a tensor product]
kind: theorem
field: ring-theory
msc: ["13C05", "13D02"]
level: undergrad
summary: "완전열 M′ → M → M″ → 0 에 N 을 텐서곱해도 완전하다. 두 전사 준동형을 텐서곱한 준동형의 핵은 두 핵의 원소가 한쪽 자리에 들어간 순수 텐서가 생성한다. 왼쪽 끝의 단사는 깨질 수 있다. 두 가군의 제시 행렬에서 텐서곱의 제시 행렬을 크로네커 곱으로 읽고, 유한 표시 가군의 텐서곱이 유한 표시임을 얻는다."
requires: [integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, sum-and-intersection-of-submodules, quotient-module, first-isomorphism-theorem-for-modules, matrix-over-a-ring, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, free-module-on-a-set, exact-sequence-of-modules, snake-lemma, finitely-presented-module, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules, tensor-product-of-modules-examples, symmetry-and-associativity-of-tensor-product, tensor-product-and-direct-sums]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00DF, algebra.tex:1993–2029; Remark 00DH 와 Example 00DI, 2031–2052; Lemma 05BS 의 (2), 2063–2085"
    checked: original
    note: "(1)의 첫째 열이 출처의 진술이다. 출처는 모든 가군 P 에 대하여 준동형의 가군으로 옮기고, 수반과 준동형 가군의 왼쪽 완전성을 두 번 써서 증명한다. 여기서는 몫가군으로 가는 역방향의 준동형을 직접 만들어 증명한다. Remark 00DH 와 Example 00DI 는 텐서곱이 완전열을 늘 보존하지는 않는다는 것을 ℤ 에서 2 를 곱하는 사상과 ℤ/2 로 보이며, (3)과 반례 '가운데의 완전성만으로는 모자란다'가 같은 예를 쓴다. Lemma 05BS 의 (2)는 (5)의 마지막 문장이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Fact 4.8, p.193–194; Fact 4.7 의 1과 3, p.192"
    checked: original
    note: "Fact 4.8 은 (1)과 같은 진술이고, 텐서곱을 생성원과 관계식으로 서술한 데서 바로 나온다고 적는다. Fact 4.7 의 3은 M 과 N 이 자유 가군 사이의 사상 α, β 의 여핵이면 텐서곱이 α ⊗ Id 와 Id ⊗ β 를 합친 사상의 여핵이라는 진술이다. (5)는 이것을 유한한 크기의 행렬로 적은 것이다. Fact 4.7 의 1 은 유한생성과 유한 표시가 텐서곱에서 지켜진다는 것이고, (5)의 마지막 문장이 유한 표시에 관한 부분이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/TensorProduct/RightExactness.lean:191, 308, 422, 449"
    checked: original
    note: "rTensor_exact 와 lTensor_exact 가 차례로 (1)의 두 열이고, TensorProduct.map_surjective 와 TensorProduct.map_ker 가 (2)의 전사와 핵의 등식이다. 파일은 한쪽씩 텐서곱한 두 완전열을 이어 핵을 계산하고, 증명이 Bourbaki 의 것이라고 밝힌다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.6, Theorem 8.1.7, p. 164"
    checked: original
    note: "Theorem 8.1.7 의 앞부분이 아벨군의 경우의 (1)이다. 출처는 전사 둘의 텐서곱의 핵을 말하는 Theorem 8.1.6 에서 이것을 얻고, Theorem 8.1.6 은 핵으로 나눈 몫으로 돌아오는 준동형을 만들어 증명한다. Theorem 8.1.6 의 문장은 핵을 생성하는 순수 텐서의 조건을 두 성분이 모두 핵에 든다는 것(원문 and)으로 적는다. (2)의 조건은 둘 가운데 하나가 핵에 든다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$과 프라임을 붙인 것이 모두 $R$-가군이라 하자. $R$-준동형과 항등함수 $i_N$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 부분가군의 합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것, 몫가군은 [[quotient-module|몫가군]]의 것이다. 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이고 여핵 $\operatorname{Coker}$는 [[snake-lemma|뱀 보조정리]]의 것이다. 텐서곱과 부분집합이 생성한 부분가군 $\langle E \rangle_R$는 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

1. (오른쪽 완전성) $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 완전하면
   $$
   \begin{aligned}
   &M' \otimes_R N \\
   &\quad \xrightarrow{\varphi \otimes i_N} M \otimes_R N \\
   &\quad \xrightarrow{\psi \otimes i_N} M'' \otimes_R N \to 0
   \end{aligned}
   $$
   도 완전하다. $N$을 왼쪽 자리에 둔 $N \otimes_R M' \to N \otimes_R M \to N \otimes_R M'' \to 0$도 완전하다.
   - (i) (핵) $\psi : M \to M''$이 전사이면 $\operatorname{Ker}(\psi \otimes i_N)$은 $\{x \otimes y : x \in \operatorname{Ker} \psi,\ y \in N\}$이 생성한 $M \otimes_R N$의 부분가군이다.
   - (ii) (여핵) $\varphi : M' \to M$이 $R$-준동형이면, 모든 $x \in M$, $y \in N$에서 $(x + \operatorname{Ran} \varphi) \otimes y$를 $x \otimes y + \operatorname{Ran}(\varphi \otimes i_N)$으로 보내는 $R$-준동형
     $$
     \begin{aligned}
     &(\operatorname{Coker} \varphi) \otimes_R N \\
     &\quad \to \operatorname{Coker}(\varphi \otimes i_N)
     \end{aligned}
     $$
     이 정확히 하나 있고, 그것은 동형사상이다.
2. (양쪽의 핵) $\varphi : M \to M''$과 $\psi : N \to N''$이 전사 $R$-준동형이고 $K = \operatorname{Ker} \varphi$, $L = \operatorname{Ker} \psi$이며 $j : K \to M$, $l : L \to N$이 포함 함수이면, $\varphi \otimes \psi$는 전사이고
   $$
   \begin{aligned}
   \operatorname{Ker}(\varphi \otimes \psi) &= \operatorname{Ran}(j \otimes i_N) \\
   &\quad + \operatorname{Ran}(i_M \otimes l)
   \end{aligned}
   $$
   이다. 곧 핵은 $x \in K$이거나 $y \in L$인 순수 텐서 $x \otimes y$ 전체가 생성한다. 특히 $M_0$, $N_0$이 $M$, $N$의 부분가군이고 $Q$가 $x \in M_0$이거나 $y \in N_0$인 $x \otimes y$ 전체가 생성한 $M \otimes_R N$의 부분가군이면, $x \otimes y + Q$를 $(x + M_0) \otimes (y + N_0)$으로 보내는 동형사상
   $$
   \begin{aligned}
   &(M \otimes_R N)/Q \\
   &\quad \to (M/M_0) \otimes_R (N/N_0)
   \end{aligned}
   $$
   이 정확히 하나 있다.
3. (왼쪽 끝) $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 짧은 완전열이어도 $\varphi \otimes i_N$은 단사가 아닐 수 있다. $R = \mathbb{Z}$, $N = \mathbb{Z}_2$이고 $\varphi$가 포함 함수 $2\mathbb{Z} \to \mathbb{Z}$인 짧은 완전열 $0 \to 2\mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$이 그 예이다.
4. (자유 가군과의 텐서곱) $X$가 집합이고 $N$이 [[free-module-on-a-set|집합 위의 자유 가군]]의 $R^{(X)}$와 동형이라 하자. $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 짧은 완전열이면 $0 \to M' \otimes_R N \to M \otimes_R N \to M'' \otimes_R N \to 0$도 짧은 완전열이다. $N$에 길이가 유한한 기저가 있으면 이 가정을 만족한다.
5. (제시 행렬) $m$, $n$, $p$, $q$가 자연수이고 $A \in M_{m \times n}(R)$가 $M$의, $B \in M_{p \times q}(R)$가 $N$의 [[cokernel-of-a-matrix|제시]]라 하자. 처음 $np$개의 열이 차례로 [[tensor-product-of-free-modules|크로네커 곱]] $A \otimes I_p$의 열이고 나머지 $mq$개의 열이 차례로 $I_m \otimes B$의 열인 $mp \times (np + mq)$ 행렬을
   $$
   C = \bigl( A \otimes I_p \;\; I_m \otimes B \bigr)
   $$
   라 하면, $C$는 $M \otimes_R N$의 제시이다. 이때 $M = \operatorname{Coker} A$, $N = \operatorname{Coker} B$이고 $x_i$가 $e_i$의 류, $y_j$가 $e_j$의 류이면, 동형사상 $\operatorname{Coker} C \to M \otimes_R N$은 $e_{(i-1)p + j}$의 류를 $x_i \otimes y_j$로 보낸다. 따라서 $M$과 $N$이 [[finitely-presented-module|유한 표시]]이면 $M \otimes_R N$도 유한 표시이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$ and the primed letters all be $R$-modules. $R$-homomorphisms and the identity function $i_N$ are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are the kernel and image of a module homomorphism, sums of submodules are those of sums and intersections of submodules, and quotient modules are those of quotient modules. Exactness is that of exact sequences of modules, and the cokernel $\operatorname{Coker}$ is that of the snake lemma. Tensor products and the submodule $\langle E \rangle_R$ generated by a subset are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms.

1. (Right exactness) If $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is exact, then
   $$
   \begin{aligned}
   &M' \otimes_R N \\
   &\quad \xrightarrow{\varphi \otimes i_N} M \otimes_R N \\
   &\quad \xrightarrow{\psi \otimes i_N} M'' \otimes_R N \to 0
   \end{aligned}
   $$
   is also exact. The sequence $N \otimes_R M' \to N \otimes_R M \to N \otimes_R M'' \to 0$ with $N$ in the left place is exact as well.
   - (i) (Kernel) If $\psi : M \to M''$ is surjective, then $\operatorname{Ker}(\psi \otimes i_N)$ is the submodule of $M \otimes_R N$ generated by $\{x \otimes y : x \in \operatorname{Ker} \psi,\ y \in N\}$.
   - (ii) (Cokernel) If $\varphi : M' \to M$ is an $R$-homomorphism, there is exactly one $R$-homomorphism
     $$
     \begin{aligned}
     &(\operatorname{Coker} \varphi) \otimes_R N \\
     &\quad \to \operatorname{Coker}(\varphi \otimes i_N)
     \end{aligned}
     $$
     sending $(x + \operatorname{Ran} \varphi) \otimes y$ to $x \otimes y + \operatorname{Ran}(\varphi \otimes i_N)$ for all $x \in M$, $y \in N$, and it is an isomorphism.
2. (The kernel in both places) If $\varphi : M \to M''$ and $\psi : N \to N''$ are surjective $R$-homomorphisms, $K = \operatorname{Ker} \varphi$, $L = \operatorname{Ker} \psi$, and $j : K \to M$, $l : L \to N$ are the inclusions, then $\varphi \otimes \psi$ is surjective and
   $$
   \begin{aligned}
   \operatorname{Ker}(\varphi \otimes \psi) &= \operatorname{Ran}(j \otimes i_N) \\
   &\quad + \operatorname{Ran}(i_M \otimes l).
   \end{aligned}
   $$
   That is, the kernel is generated by all pure tensors $x \otimes y$ with $x \in K$ or $y \in L$. In particular, if $M_0$, $N_0$ are submodules of $M$, $N$ and $Q$ is the submodule of $M \otimes_R N$ generated by all $x \otimes y$ with $x \in M_0$ or $y \in N_0$, there is exactly one isomorphism
   $$
   \begin{aligned}
   &(M \otimes_R N)/Q \\
   &\quad \to (M/M_0) \otimes_R (N/N_0)
   \end{aligned}
   $$
   sending $x \otimes y + Q$ to $(x + M_0) \otimes (y + N_0)$.
3. (The left end) Even if $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence, $\varphi \otimes i_N$ may fail to be injective. An example is the short exact sequence $0 \to 2\mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$ with $R = \mathbb{Z}$, $N = \mathbb{Z}_2$ and $\varphi$ the inclusion $2\mathbb{Z} \to \mathbb{Z}$.
4. (Tensoring with a free module) Let $X$ be a set and suppose $N$ is isomorphic to the $R^{(X)}$ of the free module on a set. If $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a short exact sequence, so is $0 \to M' \otimes_R N \to M \otimes_R N \to M'' \otimes_R N \to 0$. If $N$ has a basis of finite length, this assumption is satisfied.
5. (Presentation matrices) Let $m$, $n$, $p$, $q$ be natural numbers, and let $A \in M_{m \times n}(R)$ be a presentation of $M$ and $B \in M_{p \times q}(R)$ a presentation of $N$. Let
   $$
   C = \bigl( A \otimes I_p \;\; I_m \otimes B \bigr)
   $$
   be the $mp \times (np + mq)$ matrix whose first $np$ columns are in order the columns of the Kronecker product $A \otimes I_p$ and whose remaining $mq$ columns are in order the columns of $I_m \otimes B$. Then $C$ is a presentation of $M \otimes_R N$. If here $M = \operatorname{Coker} A$, $N = \operatorname{Coker} B$, $x_i$ is the class of $e_i$ and $y_j$ is the class of $e_j$, the isomorphism $\operatorname{Coker} C \to M \otimes_R N$ sends the class of $e_{(i-1)p + j}$ to $x_i \otimes y_j$. Hence if $M$ and $N$ are finitely presented, so is $M \otimes_R N$.
:::

## 직관

$M''$이 $M$에서 $\operatorname{Ran} \varphi$를 없앤 가군이라고 합시다. $M'' \otimes_R N$은 $M \otimes_R N$에서 무엇을 없앤 것일까요? $x \in \operatorname{Ran} \varphi$이면 $x \otimes y$는 $M'' \otimes_R N$에서 $0$이 되어야 합니다. (1)은 그것으로 충분하다고 말합니다. 관계식을 먼저 넣고 텐서곱을 하나, 텐서곱을 한 다음 관계식을 넣으나 결과가 같습니다.

왼쪽 끝은 사정이 다릅니다. $M'$이 $M$의 부분가군이어도 $M \otimes_R N$에는 스칼라를 옮길 자리가 더 많아서, $M' \otimes_R N$에서 $0$이 아니던 원소가 $0$이 될 수 있습니다. 없애는 것은 텐서곱과 바꿀 수 있지만 품는 것은 그렇지 않습니다.

(5)는 (1)을 두 번 쓴 것을 행렬로 적은 것입니다. $M$의 생성원 $x_i$와 $N$의 생성원 $y_j$를 묶은 $x_i \otimes y_j$가 생성원이고, 관계는 두 종류입니다. $M$의 관계에 $y_j$를 붙인 것이 $A \otimes I_p$의 열이고, $x_i$에 $N$의 관계를 붙인 것이 $I_m \otimes B$의 열입니다. 다른 관계는 필요하지 않습니다.

## 증명

:::idea
$M'' \times N$에서 몫가군 $(M \otimes_R N)/\operatorname{Ran}(\varphi \otimes i_N)$으로 가는 쌍선형사상을 만든다. $(x'', y)$의 값은 $\psi(x) = x''$인 $x$로 만든 류 $x \otimes y + \operatorname{Ran}(\varphi \otimes i_N)$인데, 이 류는 그런 $x$ 모두에서 같다.
:::

:::hint
$\psi(x_1) = \psi(x_2)$이면 $x_1 - x_2$는 어디에 속하는가? $x_1 \otimes y$와 $x_2 \otimes y$의 차는 어떤 꼴인가?
:::

:::hint
(2)에서 $\varphi \otimes \psi = (\varphi \otimes i_{N''}) \circ (i_M \otimes \psi)$로 나누고, 핵의 원소를 먼저 $i_M \otimes \psi$로 옮겨 보라.
:::

:::hint
(5)에서는 $\varepsilon : R^m \to M$과 $\delta : R^p \to N$의 핵이 각각 $T_A$와 $T_B$의 상이다. (2)를 $\varepsilon \otimes \delta$에 쓰고 텐서 기저로 읽어라.
:::

:::proof
**(1)** 준동형의 텐서곱의 (4)에 의해 $\psi \otimes i_N$은 전사이다. $\psi \circ \varphi$가 영 준동형이므로 준동형의 텐서곱의 (2)와 (3)에 의해 $(\psi \otimes i_N) \circ (\varphi \otimes i_N) = (\psi \circ \varphi) \otimes i_N$도 영 준동형이다. $Q = \operatorname{Ran}(\varphi \otimes i_N)$이라 하면 $Q \subseteq \operatorname{Ker}(\psi \otimes i_N)$이다.

거꾸로의 포함을 보이기 위해 $D = (M \otimes_R N)/Q$라 하자. $x'' \in M''$, $y \in N$이라 하자. $\psi$가 전사이므로 $\psi(x) = x''$인 $x \in M$이 있다. $\psi(x_1) = x'' = \psi(x_2)$이면 $x_1 - x_2 \in \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이므로 $x_1 - x_2 = \varphi(x')$인 $x' \in M'$이 있고
$$
\begin{aligned}
&x_1 \otimes y - x_2 \otimes y \\
&\quad = \varphi(x') \otimes y \\
&\quad = (\varphi \otimes i_N)(x' \otimes y) \in Q
\end{aligned}
$$
이다. 곧 류 $x \otimes y + Q$는 $\psi(x) = x''$인 모든 $x$에서 같다. 그러므로 $(x'', y)$를, $\psi(x) = x''$인 모든 $x$에서 $x \otimes y + Q$와 같은 $D$의 하나뿐인 원소로 보내는 함수 $\beta : M'' \times N \to D$가 정해진다. $x$를 골라 정한 함수가 아니다. 모든 $x \in M$, $y \in N$에서 $\beta(\psi(x), y) = x \otimes y + Q$이다.

$\beta$는 쌍선형사상이다. $\psi(x_1) = x''_1$, $\psi(x_2) = x''_2$이고 $r \in R$이면 $\psi(rx_1 + x_2) = rx''_1 + x''_2$이므로
$$
\begin{aligned}
\beta(rx''_1 + x''_2, y) &= (rx_1 + x_2) \otimes y + Q \\
&= r\beta(x''_1, y) + \beta(x''_2, y)
\end{aligned}
$$
이고, $y$에 대해서는 $x$ 하나로 쓴 식에서 바로 나온다. 가군의 텐서곱의 (4)의 $\tilde{\beta} : M'' \otimes_R N \to D$는 모든 $x$, $y$에서
$$
\tilde{\beta}\bigl((\psi \otimes i_N)(x \otimes y)\bigr) = x \otimes y + Q
$$
를 만족하므로 $\tilde{\beta} \circ (\psi \otimes i_N)$은 표준 준동형 $\pi_Q$이다. $(\psi \otimes i_N)(t) = 0$이면 $t + Q = 0$, 곧 $t \in Q$이다. 따라서 $\operatorname{Ker}(\psi \otimes i_N) = Q$이다.

$N$이 왼쪽에 있는 열은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 동형사상과 그 자연성으로 위의 열에서 옮긴다(완전열의 (5)).

(i) $\varphi$를 포함 함수 $\operatorname{Ker} \psi \to M$으로 두고 위의 결과를 쓴다. 준동형의 텐서곱의 (4)에 의해 $\operatorname{Ran}(\varphi \otimes i_N)$은 진술의 집합이 생성한 부분가군이다.

(ii) $\psi$를 표준 준동형 $M \to \operatorname{Coker} \varphi$로 두면 뱀 보조정리의 (1)의 (iii)에 의해 열이 완전하다. 위의 $\tilde{\beta} : (\operatorname{Coker} \varphi) \otimes_R N \to D$는 진술의 조건을 만족하고, 순수 텐서에서의 값으로 하나로 정해진다. $\tilde{\beta} \circ (\psi \otimes i_N) = \pi_Q$가 전사이므로 $\tilde{\beta}$는 전사이다. $\tilde{\beta}(u) = 0$이면 $u = (\psi \otimes i_N)(t)$인 $t$가 있고 $t \in Q = \operatorname{Ker}(\psi \otimes i_N)$이므로 $u = 0$이다. 따라서 동형사상이다.

**(2)** 전사인 것은 준동형의 텐서곱의 (4)이다. $\varphi \circ j$와 $\psi \circ l$이 영 준동형이므로 오른쪽은 왼쪽에 포함된다. $t \in \operatorname{Ker}(\varphi \otimes \psi)$라 하자. $\varphi \otimes \psi = (\varphi \otimes i_{N''}) \circ (i_M \otimes \psi)$이므로 $(i_M \otimes \psi)(t) \in \operatorname{Ker}(\varphi \otimes i_{N''})$이고, (1)에 의해 $(i_M \otimes \psi)(t) = (j \otimes i_{N''})(u)$인 $u \in K \otimes_R N''$이 있다. $i_K \otimes \psi : K \otimes_R N \to K \otimes_R N''$은 전사이므로 $u = (i_K \otimes \psi)(v)$인 $v \in K \otimes_R N$이 있다. 준동형의 텐서곱의 (2)에 의해
$$
\begin{aligned}
(i_M \otimes \psi)(t) &= (j \otimes \psi)(v) \\
&= (i_M \otimes \psi)\bigl((j \otimes i_N)(v)\bigr)
\end{aligned}
$$
이다. 따라서 $t - (j \otimes i_N)(v) \in \operatorname{Ker}(i_M \otimes \psi)$이고, (1)의 왼쪽 자리의 꼴에 의해 이것은 $\operatorname{Ran}(i_M \otimes l)$에 속한다. 생성원의 서술은 준동형의 텐서곱의 (4)에서 나온다. 마지막 문장은 표준 준동형 $M \to M/M_0$과 $N \to N/N_0$에 쓴 것이다. 핵이 $Q$이므로 [[first-isomorphism-theorem-for-modules|제1 동형 정리]]의 (3)에 의해 동형사상이 있고, $x \otimes y + Q$ 전체가 $(M \otimes_R N)/Q$를 생성하므로 하나뿐이다.

**(3)** 완전열의 (4)의 (i)에 의해 진술의 열은 짧은 완전열이고, [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (1)에 의해 $\varphi \otimes i_{\mathbb{Z}_2}$는 단사가 아니다. $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]이다.

**(4)** (1)에 의해 $\varphi \otimes i_N$이 단사임만 보이면 된다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (4)에 의해 $i_{R^{(X)}} \otimes \varphi$는 단사이다. 텐서곱의 교환과 결합의 (1)의 자연성에 의해 $\varphi \otimes i_{R^{(X)}}$는 이것의 앞뒤에 동형사상을 합성한 것이므로 단사이다. $\theta : N \to R^{(X)}$가 동형사상이면 준동형의 텐서곱의 (2)에 의해 $(i_M \otimes \theta) \circ (\varphi \otimes i_N) = (\varphi \otimes i_{R^{(X)}}) \circ (i_{M'} \otimes \theta)$이고, 오른쪽은 단사 둘의 합성이므로 $\varphi \otimes i_N$은 단사이다. $N$에 길이 $n$인 기저가 있으면 $N \cong R^n$이고, 텐서곱과 직합의 (1)의 (i)에 의해 $R^n$은 $X = \{1, \dots, n\}$일 때의 $R^{(X)}$이다.

**(5)** $M \cong \operatorname{Coker} A$, $N \cong \operatorname{Coker} B$이면 준동형의 텐서곱의 (5)의 (ii)에 의해 $M \otimes_R N \cong \operatorname{Coker} A \otimes_R \operatorname{Coker} B$이므로 $M = \operatorname{Coker} A$, $N = \operatorname{Coker} B$라 해도 된다. $\varepsilon : R^m \to M$과 $\delta : R^p \to N$을 표준 준동형이라 하면 전사이고, [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 $T_A$, $T_B$에 대하여 $\operatorname{Ker} \varepsilon = \operatorname{Ran} T_A$, $\operatorname{Ker} \delta = \operatorname{Ran} T_B$이다. (2)와 준동형의 텐서곱의 (4)에 의해
$$
\begin{aligned}
\operatorname{Ker}(\varepsilon \otimes \delta) &= \operatorname{Ran}(T_A \otimes i_{R^p}) \\
&\quad + \operatorname{Ran}(i_{R^m} \otimes T_B)
\end{aligned}
$$
이다.

$e_{(i-1)p + j}$를 $e_i \otimes e_j$로 보내는 $R$-준동형 $\sigma : R^{mp} \to R^m \otimes_R R^p$는 자유 가군의 텐서곱의 (2)에 의해 동형사상이다. 같은 항목의 (3)의 (i)에 의해 $T_A \otimes i_{R^p}$의 텐서 기저에 관한 행렬은 $A \otimes I_p$이고 $i_{R^m} \otimes T_B$의 행렬은 $I_m \otimes B$이다. 따라서 $\sigma^{-1}$은 $\operatorname{Ran}(T_A \otimes i_{R^p})$를 $A \otimes I_p$의 열이 생성한 부분가군으로, $\operatorname{Ran}(i_{R^m} \otimes T_B)$를 $I_m \otimes B$의 열이 생성한 부분가군으로 옮긴다. 두 부분가군의 합은 $C$의 열이 생성한 부분가군 $\operatorname{Ran} T_C$이다. 그러므로 $(\varepsilon \otimes \delta) \circ \sigma : R^{mp} \to M \otimes_R N$은 전사이고 핵이 $\operatorname{Ran} T_C$이며, 제1 동형 정리의 (3)에 의해 $\operatorname{Coker} C \to M \otimes_R N$인 동형사상을 정한다. 이것은 $e_{(i-1)p + j}$의 류를 $\varepsilon(e_i) \otimes \delta(e_j) = x_i \otimes y_j$로 보낸다. 마지막 문장은 유한 표시 가군의 (1)의 (iii)에서 나온다. [[matrix-over-a-ring|행렬]]의 크기는 자연수이고, 유한 표시 가군은 언제나 그런 제시를 갖는다.
:::

## 예시와 반례

:::example[$M/IM$을 다시 얻기]
$I$가 $R$의 아이디얼이고 $M$이 $R$-가군이면 $I \to R \to R/I \to 0$은 완전합니다. $M$을 텐서곱하고 $R \otimes_R M \cong M$으로 옮기면 $I \otimes_R M \to M \to R/I \otimes_R M \to 0$이 완전하고, 첫 준동형은 $a \otimes x$를 $ax$로 보내므로 상이 $IM$입니다. 따라서 $R/I \otimes_R M \cong M/IM$입니다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (2)를 오른쪽 완전성에서 다시 얻은 것입니다.
:::

:::example[제시 행렬의 계산]
$R = \mathbb{Z}$에서 $M = \mathbb{Z}_2 \oplus \mathbb{Z}$는 $A = \begin{pmatrix} 2 \\ 0 \end{pmatrix}$가, $N = \mathbb{Z}_3$은 $B = \begin{pmatrix} 3 \end{pmatrix}$이 제시합니다. $m = 2$, $n = p = q = 1$이므로
$$
C = \begin{pmatrix} 2 & 3 & 0 \\ 0 & 0 & 3 \end{pmatrix}
$$
입니다. 첫 열은 $A \otimes I_1$에서, 뒤의 두 열은 $I_2 \otimes B$에서 옵니다. 첫 행의 $2$와 $3$은 $1$을 만들므로 첫 생성원은 $0$이 되고, $\operatorname{Coker} C \cong \mathbb{Z}_3$입니다. 직합을 나누어 계산한 $(\mathbb{Z}_2 \otimes \mathbb{Z}_3) \oplus (\mathbb{Z} \otimes \mathbb{Z}_3) \cong 0 \oplus \mathbb{Z}_3$과 맞습니다.
:::

:::counterexample[(2)에서 전사를 빼면]
$R = \mathbb{Z}$이고 $\varphi$가 포함 함수 $2\mathbb{Z} \to \mathbb{Z}$, $\psi$가 $\mathbb{Z}_2$의 항등함수라 합시다. 두 핵은 모두 $\{0\}$이므로 (2)의 오른쪽은 $\{0\}$입니다. 그런데 $\varphi \otimes \psi$는 영 준동형이고 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 영가군이 아니므로 핵은 $\{0\}$이 아닙니다. $\varphi$가 전사가 아니어서 생긴 일입니다.
:::

:::counterexample[가운데의 완전성만으로는 모자란다]
$\mathbb{Z}$에서 $0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z}$는 가운데에서 완전합니다. $\mathbb{Z}_2$를 텐서곱하면 $0 \to \mathbb{Z}_2 \xrightarrow{0} \mathbb{Z}_2$가 되고 가운데에서 완전하지 않습니다. (1)은 오른쪽 끝이 $0$으로 끝나는 완전열, 곧 마지막 준동형이 전사인 완전열에 관한 정리입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $x''$마다 $\psi(x) = x''$인 $x$를 하나씩 골라 두지 않아도 되는 까닭은 무엇인가?]
$\beta(x'', y)$를 $x$ 하나가 아니라 그런 $x$ 모두가 함께 정하는 류로 정의했기 때문입니다. 그런 $x$가 적어도 하나 있으므로 류가 있고, 어느 $x$에서도 같은 류가 나오므로 값이 하나로 정해집니다. $\beta$를 쓸 때는 그때그때 주어진 $x''$ 하나나 둘에 대해 $x$를 잡아 계산합니다.
:::

:::check[$M$이 유한생성이고 $M''$이 $M$의 몫가군이면, $M'' \otimes_R N$의 생성원은 어떻게 얻는가?]
$M \otimes_R N$의 생성원을 $\psi \otimes i_N$으로 옮기면 됩니다. $\psi \otimes i_N$이 전사이기 때문입니다. 관계식은 $M \otimes_R N$의 관계식에 $x \in \operatorname{Ker} \psi$인 $x \otimes y = 0$을 더한 것입니다.
:::

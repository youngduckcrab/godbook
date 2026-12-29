---
title: 텐서곱의 교환과 결합
title_en: Symmetry and Associativity of the Tensor Product
aliases: [텐서곱의 교환법칙, 텐서곱의 결합법칙, 세 자리 선형사상, 뒤집기, symmetry of tensor product, associativity of tensor product, trilinear map, flip map]
kind: theorem
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "M ⊗ N 과 N ⊗ M, (M ⊗ N) ⊗ P 와 M ⊗ (N ⊗ P) 는 순수 텐서의 자리와 괄호를 옮기는 동형사상으로 동형이다. 세 자리 선형사상의 보편 성질에서 결합을 얻고, 네 가군의 텐서곱에서 가운데 두 자리를 맞바꾼다. M ⊗ M 의 두 자리를 맞바꾸는 것은 보통 항등함수가 아니다."
requires: [cartesian-product, module, module-homomorphism, generated-submodule, independence-and-basis-of-modules, module-of-homomorphisms, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-of-free-modules]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00CY, algebra.tex:1778–1802; Lemma 00CZ, algebra.tex:1805–1820; Lemma 00D0, algebra.tex:1822–1860"
    checked: original
    note: "00CY 는 자리를 바꾸는 동형사상을 진술하고 증명을 생략한다. 00CZ 는 여러 자리 텐서곱의 보편 성질이고 증명을 생략한다. (2)는 자리가 셋인 경우를 괄호를 친 텐서곱에서 말한 것이다. 00D0 은 결합을 세 가군의 텐서곱 M ⊗ N ⊗ P 를 거쳐 증명한다. 셋째 변수 z 를 고정하여 M ⊗ N 에서 나가는 준동형을 먼저 만들고 z 를 다시 변수로 보는 것이 그 증명의 방법이고, (2)와 (3)에서도 그렇게 한다. 여기서는 M ⊗ N ⊗ P 를 따로 만들지 않고 (M ⊗ N) ⊗ P 가 같은 보편 성질을 가짐을 보인다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, p.193"
    checked: original
    note: "출처는 두 동형사상을 적고, 이것을 텐서곱이 교환적이고 결합적이라는 말로 나타낸다고 한다. 증명은 적지 않는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.9 의 1과 3, p. 165"
    checked: original
    note: "아벨군의 경우의 (1)과 (3)의 동형을 진술하고, 증명은 Munkres 의 책에 맡긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$, $L$과 프라임을 붙인 것이 모두 $R$-가군이라 하자. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 순환 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 텐서곱과 순수 텐서는 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

**세 자리 선형사상.** $M \times N \times P$는 $x \in M$, $y \in N$, $z \in P$인 $(x, y, z)$ 전체이고, $(x, y, z)$는 [[cartesian-product|순서쌍]] $((x, y), z)$이다. 함수 $\gamma : M \times N \times P \to L$이 **세 자리 선형사상**(trilinear map)인 것은 정확히 세 변수 가운데 어느 둘을 고정해도 나머지 한 변수의 함수가 $R$-준동형일 때이다.

다음이 성립한다.

1. (자리 바꾸기) 모든 $x \in M$, $y \in N$에서 $x \otimes y$를 $y \otimes x$로 보내는 $R$-준동형
   $$
   c_{M,N} : M \otimes_R N \to N \otimes_R M
   $$
   이 정확히 하나 있고, 그것은 동형사상이며 역함수는 $c_{N,M}$이다. $\varphi : M \to M'$과 $\psi : N \to N'$이 $R$-준동형이면
   $$
   c_{M',N'} \circ (\varphi \otimes \psi) = (\psi \otimes \varphi) \circ c_{M,N}
   $$
   이다.
2. (세 자리의 보편 성질) $(x, y, z)$에서의 값이 $(x \otimes y) \otimes z$인 함수 $M \times N \times P \to (M \otimes_R N) \otimes_R P$는 세 자리 선형사상이다. $\gamma : M \times N \times P \to L$이 세 자리 선형사상이면, 모든 $x$, $y$, $z$에서 $(x \otimes y) \otimes z$를 $\gamma(x, y, z)$로 보내는 $R$-준동형 $(M \otimes_R N) \otimes_R P \to L$이 정확히 하나 있다. $M \otimes_R (N \otimes_R P)$와 $x \otimes (y \otimes z)$에 대해서도 같다.
3. (결합) 모든 $x$, $y$, $z$에서 $(x \otimes y) \otimes z$를 $x \otimes (y \otimes z)$로 보내는 $R$-준동형
   $$
   \begin{aligned}
   a_{M,N,P} :\ &(M \otimes_R N) \otimes_R P \\
   &\to M \otimes_R (N \otimes_R P)
   \end{aligned}
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. $\varphi : M \to M'$, $\psi : N \to N'$, $\theta : P \to P'$이 $R$-준동형이면
   $$
   \begin{aligned}
   &a_{M',N',P'} \circ ((\varphi \otimes \psi) \otimes \theta) \\
   &\quad = (\varphi \otimes (\psi \otimes \theta)) \circ a_{M,N,P}
   \end{aligned}
   $$
   이다.
4. (가운데 맞바꾸기) 모든 $x \in M$, $y \in N$, $z \in P$, $w \in L$에서 $(x \otimes y) \otimes (z \otimes w)$를 $(x \otimes z) \otimes (y \otimes w)$로 보내는 $R$-준동형
   $$
   \begin{aligned}
   &(M \otimes_R N) \otimes_R (P \otimes_R L) \\
   &\quad \to (M \otimes_R P) \otimes_R (N \otimes_R L)
   \end{aligned}
   $$
   이 정확히 하나 있고, 그것은 동형사상이다.
5. (같은 가군의 두 자리) $M$이 순환 가군이면 $c_{M,M}$은 항등함수이다. $M$이 길이 $2$ 이상인 유한한 [[independence-and-basis-of-modules|기저]]를 가지면 $c_{M,M}$은 항등함수가 아니다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$, $L$ and the primed letters all be $R$-modules. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, and cyclic modules are those of generated submodules and finitely generated modules. Tensor products and pure tensors are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms.

**Trilinear maps.** $M \times N \times P$ is the set of all $(x, y, z)$ with $x \in M$, $y \in N$, $z \in P$, where $(x, y, z)$ is the ordered pair $((x, y), z)$. A function $\gamma : M \times N \times P \to L$ is a **trilinear map** exactly when, whichever two of the three variables are fixed, the function of the remaining variable is an $R$-homomorphism.

The following hold.

1. (Exchanging places) There is exactly one $R$-homomorphism
   $$
   c_{M,N} : M \otimes_R N \to N \otimes_R M
   $$
   sending $x \otimes y$ to $y \otimes x$ for all $x \in M$, $y \in N$; it is an isomorphism with inverse $c_{N,M}$. If $\varphi : M \to M'$ and $\psi : N \to N'$ are $R$-homomorphisms, then
   $$
   c_{M',N'} \circ (\varphi \otimes \psi) = (\psi \otimes \varphi) \circ c_{M,N}.
   $$
2. (Universal property in three places) The function $M \times N \times P \to (M \otimes_R N) \otimes_R P$ with value $(x \otimes y) \otimes z$ at $(x, y, z)$ is trilinear. If $\gamma : M \times N \times P \to L$ is trilinear, there is exactly one $R$-homomorphism $(M \otimes_R N) \otimes_R P \to L$ sending $(x \otimes y) \otimes z$ to $\gamma(x, y, z)$ for all $x$, $y$, $z$. The same holds for $M \otimes_R (N \otimes_R P)$ and $x \otimes (y \otimes z)$.
3. (Associativity) There is exactly one $R$-homomorphism
   $$
   \begin{aligned}
   a_{M,N,P} :\ &(M \otimes_R N) \otimes_R P \\
   &\to M \otimes_R (N \otimes_R P)
   \end{aligned}
   $$
   sending $(x \otimes y) \otimes z$ to $x \otimes (y \otimes z)$ for all $x$, $y$, $z$, and it is an isomorphism. If $\varphi : M \to M'$, $\psi : N \to N'$, $\theta : P \to P'$ are $R$-homomorphisms, then
   $$
   \begin{aligned}
   &a_{M',N',P'} \circ ((\varphi \otimes \psi) \otimes \theta) \\
   &\quad = (\varphi \otimes (\psi \otimes \theta)) \circ a_{M,N,P}.
   \end{aligned}
   $$
4. (Exchanging the middle places) There is exactly one $R$-homomorphism
   $$
   \begin{aligned}
   &(M \otimes_R N) \otimes_R (P \otimes_R L) \\
   &\quad \to (M \otimes_R P) \otimes_R (N \otimes_R L)
   \end{aligned}
   $$
   sending $(x \otimes y) \otimes (z \otimes w)$ to $(x \otimes z) \otimes (y \otimes w)$ for all $x \in M$, $y \in N$, $z \in P$, $w \in L$, and it is an isomorphism.
5. (Two places of the same module) If $M$ is a cyclic module, $c_{M,M}$ is the identity function. If $M$ has a finite basis of length at least $2$, $c_{M,M}$ is not the identity function.
:::

## 직관

순수 텐서의 자리를 바꾸거나 괄호를 옮기는 규칙은 쉽게 적을 수 있습니다. 문제는 그 규칙이 텐서곱 전체에서 잘 정해지는가입니다. 원소를 순수 텐서의 합으로 쓰는 방법이 여럿이므로, "각 항에서 자리를 바꾼다"고만 하면 쓰는 방법에 따라 답이 달라지지 않는다는 것을 따로 보여야 합니다. 쌍선형사상을 먼저 만들면 이 확인이 보편 성질 안에서 끝납니다.

자리가 셋이면 한 번에 하나씩 처리합니다. $z$를 고정하면 $x$와 $y$의 쌍선형사상이 되어 $M \otimes_R N$에서 나가는 준동형을 얻고, 그다음에 $z$를 다시 변수로 풀어 줍니다. 이렇게 하면 $(M \otimes_R N) \otimes_R P$는 세 자리 선형사상을 준동형으로 바꾸어 주는 가군이 됩니다. $M \otimes_R (N \otimes_R P)$도 같은 일을 하므로 둘은 같은 것으로 볼 수 있습니다.

교환은 두 가군 $M \otimes_R N$과 $N \otimes_R M$이 동형이라는 말이지, $x \otimes y = y \otimes x$라는 말이 아닙니다. $M = N$이면 두 원소가 같은 가군에 있어서 비교할 수 있는데, (5)가 말하듯이 보통은 다릅니다.

## 증명

:::idea
변수를 차례로 고정하여 쌍선형사상을 만들고, 보편 성질로 준동형을 얻는다. 등식은 모두 생성원에서 확인한다.
:::

:::hint
(2)에서 $z$를 고정하면 $(x, y)$에서의 값이 $\gamma(x, y, z)$인 함수는 쌍선형사상이다. 이것이 정하는 준동형을 $T_z$라 할 때, $T_{z + z'}$과 $T_z + T_{z'}$을 순수 텐서에서 비교해 보라.
:::

:::hint
(4)에서도 $z$와 $w$를 함께 고정한 뒤 $M \otimes_R N$에서 나가는 준동형을 먼저 만들어라.
:::

:::proof
**(1)** $(x, y)$에서의 값이 $y \otimes x$인 함수 $M \times N \to N \otimes_R M$은 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 (3)의 (ii)에 의해 쌍선형사상이다. 가군의 텐서곱의 (4)에 의해 $c_{M,N}$이 정확히 하나 있다. $c_{N,M} \circ c_{M,N}$과 $c_{M,N} \circ c_{N,M}$은 순수 텐서를 그대로 두므로 같은 (4)에 의해 항등함수이다. 뒤의 등식은 양쪽이 $x \otimes y$를 $\psi(y) \otimes \varphi(x)$로 보내므로 성립한다.

**(2)** 가군의 텐서곱의 (2)에 의해 $x$, $y$, $z$ 가운데 둘을 고정하면 $(x \otimes y) \otimes z$는 나머지 하나에 대해 $R$-준동형이다. $M \otimes_R N$은 순수 텐서 전체가 생성하고 $P$는 $P$ 자신이 생성하므로, 가군의 텐서곱의 (6)에 의해 $(M \otimes_R N) \otimes_R P$는 $(x \otimes y) \otimes z$ 꼴의 원소 전체가 생성한다. 따라서 가군의 텐서곱의 (1)의 (iv)에 의해 진술의 준동형은 많아야 하나이다.

$z \in P$를 고정하면 $(x, y)$에서의 값이 $\gamma(x, y, z)$인 함수는 쌍선형사상이고, 이것이 정하는 준동형 $T_z : M \otimes_R N \to L$은 하나뿐이다. $r \in R$, $z, z' \in P$이면 모든 순수 텐서에서
$$
\begin{aligned}
&T_{rz + z'}(x \otimes y) \\
&\quad = \gamma(x, y, rz + z') \\
&\quad = r\,T_z(x \otimes y) + T_{z'}(x \otimes y)
\end{aligned}
$$
이므로 $T_{rz + z'} = rT_z + T_{z'}$이다. 따라서 $(t, z)$에서의 값이 $T_z(t)$인 함수 $(M \otimes_R N) \times P \to L$은 쌍선형사상이고, 이것이 정하는 준동형은 $(x \otimes y) \otimes z$를 $T_z(x \otimes y) = \gamma(x, y, z)$로 보낸다.

$M \otimes_R (N \otimes_R P)$에서는 $x$를 고정하여 $N \otimes_R P$에서 나가는 준동형을 먼저 만들고 같은 논법을 쓴다.

**(3)** $(x, y, z)$에서의 값이 $x \otimes (y \otimes z)$인 함수와 $(x \otimes y) \otimes z$인 함수는 (2)에 의해 모두 세 자리 선형사상이다. (2)를 두 번 쓰면 $(x \otimes y) \otimes z$를 $x \otimes (y \otimes z)$로 보내는 준동형 $a_{M,N,P}$와, 거꾸로 보내는 준동형 $b$가 정확히 하나씩 있다. 두 합성은 (2)의 생성원을 그대로 두므로 항등함수이다. 뒤의 등식은 양쪽이 $(x \otimes y) \otimes z$를 $\varphi(x) \otimes (\psi(y) \otimes \theta(z))$로 보내므로 (2)의 유일성에서 나온다.

**(4)** $T = (M \otimes_R P) \otimes_R (N \otimes_R L)$이라 하자. $z \in P$, $w \in L$을 고정하면 $(x, y)$에서의 값이 $(x \otimes z) \otimes (y \otimes w)$인 함수는 쌍선형사상이므로 $x \otimes y$를 이 값으로 보내는 준동형 $S_{z,w} : M \otimes_R N \to T$가 하나 있다. $(z, w)$에서의 값이 $S_{z,w}$인 함수 $P \times L \to \operatorname{ModHom}_R(M \otimes_R N, T)$는, (2)의 증명처럼 순수 텐서에서 비교하면 쌍선형사상이다. 여기서 $\operatorname{ModHom}_R$은 [[module-of-homomorphisms|준동형의 가군]]이다. 이것이 정하는 준동형을 $\sigma : P \otimes_R L \to \operatorname{ModHom}_R(M \otimes_R N, T)$라 하면, $(t, u)$에서의 값이 $\sigma(u)(t)$인 함수는 쌍선형사상이고, 이것이 정하는 준동형이 진술의 것이다. 가군의 텐서곱의 (6)에 의해 $(x \otimes y) \otimes (z \otimes w)$ 꼴의 원소 전체가 $(M \otimes_R N) \otimes_R (P \otimes_R L)$을 생성하므로 하나뿐이다. $N$과 $P$를 바꾸어 만든 준동형 $T \to (M \otimes_R N) \otimes_R (P \otimes_R L)$과의 두 합성은 생성원을 그대로 두므로 항등함수이다.

**(5)** $M = Rx_0$이면 $M \otimes_R M$의 순수 텐서는 $r, s \in R$로 $(rx_0) \otimes (sx_0) = rs(x_0 \otimes x_0)$이다. $c_{M,M}$은 이것을 $sr(x_0 \otimes x_0)$로 보내고 $sr = rs$이므로, $c_{M,M}$은 모든 순수 텐서를 그대로 둔다. $b_1, \dots, b_n$($n \ge 2$)이 $M$의 기저이면 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $b_1 \otimes b_2$와 $b_2 \otimes b_1$은 한 기저의 서로 다른 자리의 항이므로 다르다. 그런데 $c_{M,M}(b_1 \otimes b_2) = b_2 \otimes b_1$이다.
:::

## 예시와 반례

:::example[두 자리를 바꾸는 것은 전치]
$R^n \otimes_R R^n$의 원소를 $\sum_{i,j} r_{ij}\,(e_i \otimes e_j)$로 쓰고 계수 $r_{ij}$를 $n \times n$ 행렬로 적어 봅시다. $c_{R^n,R^n}$은 $e_i \otimes e_j$를 $e_j \otimes e_i$로 보내므로, 상의 $(i, j)$ 계수는 $r_{ji}$입니다. 곧 자리 바꾸기는 행렬의 전치입니다. $n = 1$이면 전치가 아무 일도 하지 않고, $n \ge 2$이면 대칭이 아닌 행렬이 움직입니다.
:::

:::example[네 자리의 쓰임]
$A$와 $B$에 곱셈이 있어서 $(a, a')$에서의 값이 $aa'$인 쌍선형사상과 $(b, b')$에서의 값이 $bb'$인 쌍선형사상이 있다고 합시다. (4)로 $(a \otimes b) \otimes (a' \otimes b')$을 $(a \otimes a') \otimes (b \otimes b')$으로 옮긴 다음 두 곱셈을 적용하면 $aa' \otimes bb'$이 됩니다. 그래서 $(a \otimes b)(a' \otimes b') = aa' \otimes bb'$인 쌍선형 곱이 $A \otimes_R B$ 위에 잘 정해집니다.
:::

:::counterexample[자리를 바꾼 원소가 다른 경우]
$R^2 \otimes_R R^2$에서 $e_1 \otimes e_2 \ne e_2 \otimes e_1$입니다. $M \otimes_R N \cong N \otimes_R M$을 $x \otimes y = y \otimes x$로 읽으면 이 예에서 틀립니다. 두 원소가 같은 것은 $M$이 순환 가군일 때처럼 특별한 사정이 있을 때입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_4$에서 $[1] \otimes [3]$과 $[3] \otimes [1]$은 같은가?]
같습니다. $\mathbb{Z}_4$는 $[1]$이 생성하는 순환 가군이므로 (5)가 적용됩니다. 직접 계산해도 둘 다 $3([1] \otimes [1])$입니다.
:::

:::check[$c_{M,N}$을 만들 때 "$\sum x_k \otimes y_k$를 $\sum y_k \otimes x_k$로 보낸다"고만 하면 무엇이 모자라는가?]
한 원소를 순수 텐서의 합으로 쓰는 방법이 여럿이므로, 그 방법에 따라 값이 달라지지 않는다는 확인이 모자랍니다. (1)의 증명은 $(x, y)$의 쌍선형사상을 먼저 확인하고 보편 성질을 쓰므로 이 확인을 따로 하지 않아도 됩니다.
:::

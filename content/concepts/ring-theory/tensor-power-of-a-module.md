---
title: 여러 자리 선형사상과 텐서 거듭제곱
title_en: Multilinear Maps and Tensor Powers of a Module
aliases: [여러 자리 선형사상, 다중선형사상, 텐서 거듭제곱, 텐서 거듭제곱의 보편 성질, multilinear map, tensor power, k-fold tensor product]
kind: theorem
field: ring-theory
msc: ["15A69", "13C05"]
level: undergrad
summary: "한 가군의 원소 k개를 받아 자리마다 준동형인 함수를 k자리 선형사상이라 한다. 같은 가군을 k번 텐서곱한 텐서 거듭제곱은 이런 함수를 준동형 하나로 바꾸어 준다. 두 텐서 거듭제곱을 이어 붙이면 지수가 더해지고, 괄호를 치는 자리는 상관없다. 기저의 길이가 n 이면 k번째 텐서 거듭제곱의 기저는 길이가 n 의 k제곱이다. 전사인 준동형이 텐서 거듭제곱 사이에 주는 사상의 핵과, 스칼라를 넓힌 뒤의 텐서 거듭제곱도 정한다."
requires: [number-of-functions, finite-preimages-lemma, finite-products-in-a-commutative-ring, integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, independence-and-basis-of-modules, module-of-homomorphisms, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, symmetry-and-associativity-of-tensor-product, extension-of-scalars]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 첫 정의, algebra.tex:2164–2191"
    checked: original
    note: "출처는 T⁰(M) = R, T¹(M) = M, T²(M) = M ⊗ M, T³(M) = M ⊗ M ⊗ M 을 'and so on' 으로 잇고, 순수 텐서의 곱을 이어 붙이기로 적은 뒤 'we extend this by linearity' 라고만 한다. 이 항목은 거듭제곱을 재귀로 정하고, 이어 붙이기가 잘 정해지는 동형사상이라는 것을 (2)에서 증명한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Tensor product, exterior powers, symmetrical powers, p.191–195"
    checked: original
    note: "출처는 두 가군의 텐서곱을 보편 성질로 정하고, 대칭 거듭제곱의 보편 성질은 대칭인 여러 자리 선형사상의 그림으로 적는다(p.194). (1)은 같은 꼴의 보편 성질을 텐서 거듭제곱에 대해 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $L$, $P$가 $R$-가군이라 하자. $R$는 그 항목의 (3)의 (i)로 $R$-가군으로 본다. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 텐서곱, 순수 텐서, 부분집합이 생성한 부분가군은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. 길이 $k$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 아래에서 $k$, $l$, $m$은 $0$ 이상인 정수이다.

**여러 자리 선형사상.** $M^k$는 $M$의 원소의 길이 $k$인 열 $(x_1, \dots, x_k)$ 전체이다. $M^1$은 $M$과 같은 것으로 보고, $M^0$의 원소는 빈 열 하나이다. 함수 $\gamma : M^k \to P$가 **$k$자리 선형사상**(multilinear map in $k$ variables)인 것은 정확히 모든 $j \in \{1, \dots, k\}$에서, $j$번째가 아닌 자리의 원소를 어떻게 고정해도 $x_j$를 $\gamma(x_1, \dots, x_k)$로 보내는 함수 $M \to P$가 $R$-준동형일 때이다. $k = 0$이면 조건이 없으므로 모든 함수 $M^0 \to P$가 $0$자리 선형사상이다. $k = 1$이면 $R$-준동형, $k = 2$이면 [[bilinear-map-of-modules|쌍선형사상]], $k = 3$이면 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 세 자리 선형사상과 같은 조건이다.

**텐서 거듭제곱.** $M$의 $k$번째 **텐서 거듭제곱**(tensor power) $\mathsf{T}^k_R(M)$을 $k$에 대해 재귀적으로
$$
\begin{aligned}
\mathsf{T}^0_R(M) &= R, \quad \mathsf{T}^1_R(M) = M, \\
\mathsf{T}^{k+1}_R(M) &= \mathsf{T}^k_R(M) \otimes_R M \quad (k \ge 1)
\end{aligned}
$$
으로 정한다. $(x_1, \dots, x_k) \in M^k$의 **순수 텐서** $x_1 \otimes \cdots \otimes x_k \in \mathsf{T}^k_R(M)$은 $k = 0$이면 $1 \in R$, $k = 1$이면 $x_1$이고, $k \ge 1$이면
$$
\begin{aligned}
&x_1 \otimes \cdots \otimes x_{k+1} \\
&\quad = (x_1 \otimes \cdots \otimes x_k) \otimes x_{k+1}
\end{aligned}
$$
로 정한다. $(x_1, \dots, x_k)$에서의 값이 $x_1 \otimes \cdots \otimes x_k$인 함수를 $\tau_k : M^k \to \mathsf{T}^k_R(M)$으로 쓴다. $R$가 분명하면 $\mathsf{T}^k(M)$으로 줄여 쓴다. 두 열 $x \in M^k$, $y \in M^l$을 이 순서로 이어 붙인 열 $(x_1, \dots, x_k, y_1, \dots, y_l) \in M^{k+l}$의 순수 텐서를 $x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l$로 쓴다.

다음이 성립한다.

1. (보편 성질)
   - (i) $\tau_k$는 $k$자리 선형사상이고, 순수 텐서 전체는 $\mathsf{T}^k(M)$을 생성한다. 따라서 두 $R$-준동형 $\mathsf{T}^k(M) \to P$는 모든 순수 텐서에서 값이 같으면 같다. $k \ge 1$이면 $\mathsf{T}^k(M)$의 모든 원소는 순수 텐서의 유한 합이다.
   - (ii) $\gamma : M^k \to P$가 $k$자리 선형사상이면, 모든 $(x_1, \dots, x_k) \in M^k$에서
     $$
     \begin{aligned}
     &\tilde{\gamma}(x_1 \otimes \cdots \otimes x_k) \\
     &\quad = \gamma(x_1, \dots, x_k)
     \end{aligned}
     $$
     인 $R$-준동형 $\tilde{\gamma} : \mathsf{T}^k(M) \to P$가 정확히 하나 있다. 거꾸로 $h : \mathsf{T}^k(M) \to P$가 $R$-준동형이면 $h \circ \tau_k$는 $k$자리 선형사상이고, $\gamma = h \circ \tau_k$이면 $\tilde{\gamma} = h$이다.
   - (iii) $\gamma, \gamma' : M^k \to P$가 $k$자리 선형사상이고 $r \in R$이면, 각 점에서의 값이 $r\gamma + \gamma'$인 함수도 $k$자리 선형사상이고 이것에 대응하는 준동형은 $r\tilde{\gamma} + \tilde{\gamma}'$이다. $\theta : P \to L$이 $R$-준동형이면 $\theta \circ \gamma$도 $k$자리 선형사상이고 이것에 대응하는 준동형은 $\theta \circ \tilde{\gamma}$이다.
2. (이어 붙이기) 모든 $x \in M^k$, $y \in M^l$에서
   $$
   \begin{aligned}
   &(x_1 \otimes \cdots \otimes x_k) \otimes (y_1 \otimes \cdots \otimes y_l) \\
   &\quad \text{을} \quad x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l
   \end{aligned}
   $$
   로 보내는 $R$-준동형
   $$
   \mu_{k,l} : \mathsf{T}^k(M) \otimes_R \mathsf{T}^l(M) \to \mathsf{T}^{k+l}(M)
   $$
   이 정확히 하나 있고, 그것은 동형사상이다.
   - (i) $r \in R$, $t \in \mathsf{T}^k(M)$이면 $\mu_{k,0}(t \otimes r) = rt = \mu_{0,k}(r \otimes t)$이다. $k \ge 1$이면 $\mu_{k,1}$은 $\mathsf{T}^k(M) \otimes_R M = \mathsf{T}^{k+1}(M)$의 항등함수이다.
   - (ii) (결합) $s \in \mathsf{T}^k(M)$, $t \in \mathsf{T}^l(M)$, $u \in \mathsf{T}^m(M)$이면
     $$
     \begin{aligned}
     &\mu_{k+l,m}\bigl(\mu_{k,l}(s \otimes t) \otimes u\bigr) \\
     &\quad = \mu_{k,l+m}\bigl(s \otimes \mu_{l,m}(t \otimes u)\bigr)
     \end{aligned}
     $$
     이다.
3. (생성원과 기저)
   - (i) $E \subseteq M$이 $M$을 생성하면, 모든 $x_j$가 $E$에 속하는 순수 텐서 $x_1 \otimes \cdots \otimes x_k$ 전체는 $\mathsf{T}^k(M)$을 생성한다. 따라서 $M$이 유한생성이면 $\mathsf{T}^k(M)$도 유한생성이다.
   - (ii) $b_1, \dots, b_n$($n \ge 0$)이 $M$의 [[independence-and-basis-of-modules|기저]]이고 $I$가 $\{1, \dots, n\}$의 원소의 길이 $k$인 열 $i = (i_1, \dots, i_k)$ 전체라 하자. $t \in \mathsf{T}^k(M)$마다
     $$
     t = \sum_{i \in I} a(i)\, b_{i_1} \otimes \cdots \otimes b_{i_k}
     $$
     인 함수 $a : I \to R$가 정확히 하나 있다. 곧 $b_{i_1} \otimes \cdots \otimes b_{i_k}$($i \in I$)를 한 줄로 늘어놓은 것은 $\mathsf{T}^k(M)$의 기저이고, 그 길이는 $k \ge 1$이면 $n^k$, $k = 0$이면 $1$이다. 특히 $M$이 영가군이고 $k \ge 1$이면 $\mathsf{T}^k(M)$은 영가군이다.
4. (준동형) $\varphi : M \to N$이 $R$-준동형이면, 모든 $x \in M^k$에서 $x_1 \otimes \cdots \otimes x_k$를 $\varphi(x_1) \otimes \cdots \otimes \varphi(x_k)$로 보내는 $R$-준동형 $\mathsf{T}^k(\varphi) : \mathsf{T}^k(M) \to \mathsf{T}^k(N)$이 정확히 하나 있다. $\mathsf{T}^0(\varphi) = i_R$, $\mathsf{T}^1(\varphi) = \varphi$이고, $k \ge 1$이면 $\mathsf{T}^{k+1}(\varphi) = \mathsf{T}^k(\varphi) \otimes \varphi$이다.
   - (i) $\mathsf{T}^k(i_M)$은 항등함수이다. $\psi : N \to P$도 $R$-준동형이면 $\mathsf{T}^k(\psi \circ \varphi) = \mathsf{T}^k(\psi) \circ \mathsf{T}^k(\varphi)$이다. 따라서 $\varphi$가 동형사상이면 $\mathsf{T}^k(\varphi)$도 동형사상이다. $r \in R$이면 $\mathsf{T}^k(r\varphi) = r^k\, \mathsf{T}^k(\varphi)$이다.
   - (ii) $s \in \mathsf{T}^k(M)$, $t \in \mathsf{T}^l(M)$이면
     $$
     \begin{aligned}
     &\mathsf{T}^{k+l}(\varphi)\bigl(\mu_{k,l}(s \otimes t)\bigr) \\
     &\quad = \mu_{k,l}\bigl(\mathsf{T}^k(\varphi)(s) \otimes \mathsf{T}^l(\varphi)(t)\bigr)
     \end{aligned}
     $$
     이다. 오른쪽의 $\mu_{k,l}$은 $N$의 것이다.
   - (iii) (전사의 핵) $\varphi$가 전사이면 $\mathsf{T}^k(\varphi)$도 전사이다. 그 핵은, 어떤 $j \in \{1, \dots, k\}$에서 $x_j \in \operatorname{Ker} \varphi$인 순수 텐서 $x_1 \otimes \cdots \otimes x_k$ 전체가 생성한 부분가군이다.
5. (스칼라의 확대) $S$가 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 환 준동형이라 하자. $S \otimes_R M$과 $S \otimes_R \mathsf{T}^k_R(M)$은 [[extension-of-scalars|스칼라의 확대]]의 $S$-가군이다. 모든 $x \in M^k$에서
   $$
   \begin{aligned}
   &1 \otimes (x_1 \otimes \cdots \otimes x_k) \\
   &\quad \text{를} \quad (1 \otimes x_1) \otimes \cdots \otimes (1 \otimes x_k)
   \end{aligned}
   $$
   로 보내는 $S$-준동형
   $$
   w_k : S \otimes_R \mathsf{T}^k_R(M) \to \mathsf{T}^k_S(S \otimes_R M)
   $$
   이 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $L$, $P$ be $R$-modules. $R$ is regarded as an $R$-module by (3)(i) of that entry. $R$-homomorphisms, isomorphisms, and the identity function $i_M$ are those of module homomorphisms, and $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism. Tensor products, pure tensors, and the submodule generated by a subset are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. Sequences of length $k$ are those of the number of functions and of elements of a power set. Below, $k$, $l$, $m$ are integers with value at least $0$.

**Multilinear maps.** $M^k$ is the set of all sequences $(x_1, \dots, x_k)$ of length $k$ of elements of $M$. $M^1$ is identified with $M$, and the only element of $M^0$ is the empty sequence. A function $\gamma : M^k \to P$ is a **multilinear map in $k$ variables** if and only if for every $j \in \{1, \dots, k\}$, however the elements in the places other than the $j$th are fixed, the function $M \to P$ sending $x_j$ to $\gamma(x_1, \dots, x_k)$ is an $R$-homomorphism. If $k = 0$ there is no condition, so every function $M^0 \to P$ is multilinear in $0$ variables. For $k = 1$ the condition is that of an $R$-homomorphism, for $k = 2$ that of a bilinear map, and for $k = 3$ that of a trilinear map in the commutativity and associativity of tensor products.

**Tensor powers.** The $k$th **tensor power** $\mathsf{T}^k_R(M)$ of $M$ is defined recursively in $k$ by
$$
\begin{aligned}
\mathsf{T}^0_R(M) &= R, \quad \mathsf{T}^1_R(M) = M, \\
\mathsf{T}^{k+1}_R(M) &= \mathsf{T}^k_R(M) \otimes_R M \quad (k \ge 1).
\end{aligned}
$$
The **pure tensor** $x_1 \otimes \cdots \otimes x_k \in \mathsf{T}^k_R(M)$ of $(x_1, \dots, x_k) \in M^k$ is $1 \in R$ if $k = 0$ and $x_1$ if $k = 1$, and for $k \ge 1$ it is defined by
$$
\begin{aligned}
&x_1 \otimes \cdots \otimes x_{k+1} \\
&\quad = (x_1 \otimes \cdots \otimes x_k) \otimes x_{k+1}.
\end{aligned}
$$
The function whose value at $(x_1, \dots, x_k)$ is $x_1 \otimes \cdots \otimes x_k$ is written $\tau_k : M^k \to \mathsf{T}^k_R(M)$. When $R$ is clear we write $\mathsf{T}^k(M)$. The pure tensor of the sequence $(x_1, \dots, x_k, y_1, \dots, y_l) \in M^{k+l}$ obtained by concatenating $x \in M^k$ and $y \in M^l$ in this order is written $x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l$.

The following hold.

1. (Universal property)
   - (i) $\tau_k$ is multilinear in $k$ variables, and the set of all pure tensors generates $\mathsf{T}^k(M)$. Hence two $R$-homomorphisms $\mathsf{T}^k(M) \to P$ are equal if they have the same values at all pure tensors. If $k \ge 1$, every element of $\mathsf{T}^k(M)$ is a finite sum of pure tensors.
   - (ii) If $\gamma : M^k \to P$ is multilinear in $k$ variables, there is exactly one $R$-homomorphism $\tilde{\gamma} : \mathsf{T}^k(M) \to P$ such that
     $$
     \begin{aligned}
     &\tilde{\gamma}(x_1 \otimes \cdots \otimes x_k) \\
     &\quad = \gamma(x_1, \dots, x_k)
     \end{aligned}
     $$
     for all $(x_1, \dots, x_k) \in M^k$. Conversely, if $h : \mathsf{T}^k(M) \to P$ is an $R$-homomorphism, then $h \circ \tau_k$ is multilinear in $k$ variables, and if $\gamma = h \circ \tau_k$ then $\tilde{\gamma} = h$.
   - (iii) If $\gamma, \gamma' : M^k \to P$ are multilinear in $k$ variables and $r \in R$, the function with pointwise values $r\gamma + \gamma'$ is also multilinear in $k$ variables, and the homomorphism corresponding to it is $r\tilde{\gamma} + \tilde{\gamma}'$. If $\theta : P \to L$ is an $R$-homomorphism, then $\theta \circ \gamma$ is also multilinear in $k$ variables, and the homomorphism corresponding to it is $\theta \circ \tilde{\gamma}$.
2. (Concatenation) There is exactly one $R$-homomorphism
   $$
   \mu_{k,l} : \mathsf{T}^k(M) \otimes_R \mathsf{T}^l(M) \to \mathsf{T}^{k+l}(M)
   $$
   which, for all $x \in M^k$, $y \in M^l$, sends
   $$
   \begin{aligned}
   &(x_1 \otimes \cdots \otimes x_k) \otimes (y_1 \otimes \cdots \otimes y_l) \\
   &\quad \text{to} \quad x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l,
   \end{aligned}
   $$
   and it is an isomorphism.
   - (i) If $r \in R$ and $t \in \mathsf{T}^k(M)$, then $\mu_{k,0}(t \otimes r) = rt = \mu_{0,k}(r \otimes t)$. If $k \ge 1$, then $\mu_{k,1}$ is the identity function of $\mathsf{T}^k(M) \otimes_R M = \mathsf{T}^{k+1}(M)$.
   - (ii) (Associativity) If $s \in \mathsf{T}^k(M)$, $t \in \mathsf{T}^l(M)$, $u \in \mathsf{T}^m(M)$, then
     $$
     \begin{aligned}
     &\mu_{k+l,m}\bigl(\mu_{k,l}(s \otimes t) \otimes u\bigr) \\
     &\quad = \mu_{k,l+m}\bigl(s \otimes \mu_{l,m}(t \otimes u)\bigr).
     \end{aligned}
     $$
3. (Generators and bases)
   - (i) If $E \subseteq M$ generates $M$, then the pure tensors $x_1 \otimes \cdots \otimes x_k$ with every $x_j$ in $E$ generate $\mathsf{T}^k(M)$. Hence if $M$ is finitely generated, so is $\mathsf{T}^k(M)$.
   - (ii) Let $b_1, \dots, b_n$ ($n \ge 0$) be a basis of $M$, and let $I$ be the set of all sequences $i = (i_1, \dots, i_k)$ of length $k$ of elements of $\{1, \dots, n\}$. For each $t \in \mathsf{T}^k(M)$ there is exactly one function $a : I \to R$ with
     $$
     t = \sum_{i \in I} a(i)\, b_{i_1} \otimes \cdots \otimes b_{i_k}.
     $$
     In other words, the elements $b_{i_1} \otimes \cdots \otimes b_{i_k}$ ($i \in I$) listed in a row form a basis of $\mathsf{T}^k(M)$, whose length is $n^k$ if $k \ge 1$ and $1$ if $k = 0$. In particular, if $M$ is the zero module and $k \ge 1$, then $\mathsf{T}^k(M)$ is the zero module.
4. (Homomorphisms) If $\varphi : M \to N$ is an $R$-homomorphism, there is exactly one $R$-homomorphism $\mathsf{T}^k(\varphi) : \mathsf{T}^k(M) \to \mathsf{T}^k(N)$ sending $x_1 \otimes \cdots \otimes x_k$ to $\varphi(x_1) \otimes \cdots \otimes \varphi(x_k)$ for all $x \in M^k$. We have $\mathsf{T}^0(\varphi) = i_R$ and $\mathsf{T}^1(\varphi) = \varphi$, and $\mathsf{T}^{k+1}(\varphi) = \mathsf{T}^k(\varphi) \otimes \varphi$ if $k \ge 1$.
   - (i) $\mathsf{T}^k(i_M)$ is the identity function. If $\psi : N \to P$ is also an $R$-homomorphism, then $\mathsf{T}^k(\psi \circ \varphi) = \mathsf{T}^k(\psi) \circ \mathsf{T}^k(\varphi)$. Hence if $\varphi$ is an isomorphism, so is $\mathsf{T}^k(\varphi)$. If $r \in R$, then $\mathsf{T}^k(r\varphi) = r^k\, \mathsf{T}^k(\varphi)$.
   - (ii) If $s \in \mathsf{T}^k(M)$ and $t \in \mathsf{T}^l(M)$, then
     $$
     \begin{aligned}
     &\mathsf{T}^{k+l}(\varphi)\bigl(\mu_{k,l}(s \otimes t)\bigr) \\
     &\quad = \mu_{k,l}\bigl(\mathsf{T}^k(\varphi)(s) \otimes \mathsf{T}^l(\varphi)(t)\bigr).
     \end{aligned}
     $$
     The $\mu_{k,l}$ on the right is that of $N$.
   - (iii) (Kernel of a surjection) If $\varphi$ is surjective, so is $\mathsf{T}^k(\varphi)$. Its kernel is the submodule generated by all pure tensors $x_1 \otimes \cdots \otimes x_k$ with $x_j \in \operatorname{Ker} \varphi$ for some $j \in \{1, \dots, k\}$.
5. (Extension of scalars) Let $S$ be a commutative ring with identity and $\eta : R \to S$ a ring homomorphism with $\eta(1) = 1$. $S \otimes_R M$ and $S \otimes_R \mathsf{T}^k_R(M)$ are the $S$-modules of extension of scalars. There is exactly one $S$-homomorphism
   $$
   w_k : S \otimes_R \mathsf{T}^k_R(M) \to \mathsf{T}^k_S(S \otimes_R M)
   $$
   which, for all $x \in M^k$, sends
   $$
   \begin{aligned}
   &1 \otimes (x_1 \otimes \cdots \otimes x_k) \\
   &\quad \text{to} \quad (1 \otimes x_1) \otimes \cdots \otimes (1 \otimes x_k),
   \end{aligned}
   $$
   and it is an isomorphism of $S$-modules.
:::

## 직관

쌍선형사상을 준동형 하나로 바꾸어 주는 것이 텐서곱이었습니다. 자리가 셋, 넷으로 늘어도 같은 일을 되풀이하면 됩니다. 처음 $k$개의 원소를 이미 $\mathsf{T}^k(M)$의 원소 하나로 묶었다면, 다음 원소 하나를 더 받는 것은 자리가 둘인 문제이고, 이것을 텐서곱 한 번으로 해결합니다. 정의가 재귀인 까닭이 이것입니다.

재귀로 정한 $\mathsf{T}^4(M)$은 $((M \otimes M) \otimes M) \otimes M$입니다. $(M \otimes M) \otimes (M \otimes M)$처럼 괄호를 다르게 친 것과는 다른 집합입니다. 그러나 (2)에 의해 순수 텐서를 순수 텐서로 옮기는 동형사상이 이 둘 사이에 있으므로, 괄호를 잊고 $x_1 \otimes x_2 \otimes x_3 \otimes x_4$라고 써도 됩니다. $\mu_{k,l}$은 글자를 이어 붙이는 것과 같습니다. 길이 $k$인 낱말 뒤에 길이 $l$인 낱말을 적으면 길이 $k + l$인 낱말이 되고, 세 낱말을 이을 때 어느 둘을 먼저 잇는지는 결과에 영향을 주지 않습니다.

길이 $0$인 낱말에 해당하는 것이 $\mathsf{T}^0(M) = R$입니다. $M$의 원소를 하나도 쓰지 않은 텐서는 스칼라이고, 스칼라를 앞이나 뒤에 이어 붙이는 것은 스칼라배입니다. 기저가 $n$개이면 길이 $k$인 낱말은 자리마다 $n$가지 글자를 쓸 수 있어 $n^k$개이고, $k = 0$이면 빈 낱말 하나입니다.

## 증명

:::idea
(1)은 $k$에 대한 귀납법이다. 마지막 자리를 고정하면 귀납 가정이 준동형을 주고, 그 준동형이 마지막 자리에 대해서도 준동형으로 바뀌므로 쌍선형사상이 된다. 나머지는 모두 순수 텐서에서의 값을 정하고 (1)로 준동형을 만든 뒤 순수 텐서에서 등식을 확인한다.
:::

:::hint
$\gamma$가 $(k+1)$자리 선형사상일 때 $z \in M$을 마지막 자리에 고정하면 $k$자리 선형사상 $\gamma_z$를 얻는다. $\tilde{\gamma}_{rz + z'}$과 $r\tilde{\gamma}_z + \tilde{\gamma}_{z'}$은 어디에서 비교하면 되는가?
:::

:::hint
$\mu_{k,l}$을 만들 때에는 $y \in M^l$을 고정하여 $\mathsf{T}^k(M) \to \mathsf{T}^{k+l}(M)$인 준동형을 얻고, 그 준동형이 $y$에 대해 $l$자리 선형이라는 것을 쓴다. 역함수는 $(k+l)$자리 선형사상 하나로 만든다.
:::

:::hint
(4)의 (iii)에서 $K$를 진술의 부분가군이라 하고, $N^k$에서 $\mathsf{T}^k(M)/K$로 가는 $k$자리 선형사상을 원상을 골라 만든다. 원상을 바꾸면 값은 $K$만큼만 달라진다.
:::

:::proof
**(1)** 먼저 (iii)의 앞부분을 본다. $k$자리 선형사상의 조건은 한 자리의 함수마다의 조건이고, $R$-준동형 $\alpha$, $\alpha'$에 대하여 $r\alpha + \alpha'$과 $\theta \circ \alpha$는 $R$-준동형이다([[module-of-homomorphisms|준동형의 가군]]의 (1), 가군 준동형의 (3)). 따라서 $r\gamma + \gamma'$과 $\theta \circ \gamma$는 $k$자리 선형사상이다.

(i)과 (ii)를 $k$에 대한 귀납법으로 증명한다. $k = 0$이면 $\tau_0$에는 조건이 없고 순수 텐서 $1$은 $R$를 생성한다. $\gamma$의 빈 열에서의 값을 $p$라 하면 $\tilde{\gamma}(1) = p$인 $R$-준동형 $R \to P$는 $r$을 $rp$로 보내는 것 하나이다. $k = 1$이면 $\tau_1 = i_M$이고 $1$자리 선형사상은 $R$-준동형이므로 $\tilde{\gamma} = \gamma$이다.

$k \ge 1$이고 $k$에서 성립한다고 하자. $\tau_{k+1}$에서 $j \le k$인 $j$번째 자리의 함수는, $\tau_k$의 $j$번째 자리의 함수 다음에 $t$를 $t \otimes x_{k+1}$로 보내는 함수를 합성한 것이다. 마지막 자리의 함수는 $x$를 $(x_1 \otimes \cdots \otimes x_k) \otimes x$로 보낸다. 가군의 텐서곱의 (2)에 의해 모두 $R$-준동형이므로 $\tau_{k+1}$은 $(k+1)$자리 선형사상이다. 귀납 가정과 가군의 텐서곱의 (6)에 의해 $(x_1 \otimes \cdots \otimes x_k) \otimes x_{k+1}$ 꼴의 원소는 $\mathsf{T}^{k+1}(M)$을 생성한다. 생성원에서 같은 두 준동형은 같으므로(같은 항목의 (1)의 (iv)) $\tilde{\gamma}$는 많아야 하나이다.

$\gamma : M^{k+1} \to P$가 $(k+1)$자리 선형사상이라 하자. $z \in M$마다 $(x_1, \dots, x_k)$에서의 값이 $\gamma(x_1, \dots, x_k, z)$인 함수 $\gamma_z : M^k \to P$는 $k$자리 선형사상이므로 귀납 가정의 $\tilde{\gamma}_z : \mathsf{T}^k(M) \to P$가 있다. $r \in R$, $z, z' \in M$이면 $\tilde{\gamma}_{rz + z'}$과 $r\tilde{\gamma}_z + \tilde{\gamma}_{z'}$은 순수 텐서에서 값이 같으므로 같다. 따라서 $(t, z)$에서의 값이 $\tilde{\gamma}_z(t)$인 함수 $\mathsf{T}^k(M) \times M \to P$는 쌍선형사상이고, 가군의 텐서곱의 (4)에 의해 $t \otimes z$를 $\tilde{\gamma}_z(t)$로 보내는 $R$-준동형 $\mathsf{T}^{k+1}(M) \to P$가 있다. 이것은 $(x_1 \otimes \cdots \otimes x_k) \otimes z$를 $\gamma(x_1, \dots, x_k, z)$로 보낸다.

이로써 귀납법이 끝났다. 생성원에서 같은 두 준동형은 같다는 것에서 (i)의 둘째 문장이 나온다. $k \ge 1$이면 $r(x_1 \otimes \cdots \otimes x_k) = (rx_1) \otimes x_2 \otimes \cdots \otimes x_k$도 순수 텐서이므로, 순수 텐서의 $R$-일차결합은 순수 텐서의 유한 합이다. $h$가 $R$-준동형이면 앞에서 본 대로 $h \circ \tau_k$는 $k$자리 선형사상이고, $h$는 이것에 대응하는 준동형의 조건을 만족하므로 유일성에 의해 그 준동형이다. (iii)의 나머지도 양쪽이 순수 텐서에서 같다는 것에서 나온다.

앞으로 다음을 되풀이해 쓴다. $\mathsf{T}^k(M)$, $\mathsf{T}^l(M)$ 따위의 원소를 변수로 하고 변수마다 $R$-준동형인 두 식은, 모든 변수에 순수 텐서를 넣은 값이 같으면 같다. (i)을 변수 하나마다 차례로 쓰면 된다.

**(2)** 두 순수 텐서의 텐서곱은 $\mathsf{T}^k(M) \otimes_R \mathsf{T}^l(M)$을 생성하므로(가군의 텐서곱의 (6)) 조건을 만족하는 준동형은 많아야 하나이다.

$y \in M^l$을 고정하면 $x$를 $\tau_{k+l}(x_1, \dots, x_k, y_1, \dots, y_l)$로 보내는 함수는 $k$자리 선형사상이다. (1)이 주는 $R$-준동형을 $A_y : \mathsf{T}^k(M) \to \mathsf{T}^{k+l}(M)$이라 하자. $y$의 $j$번째 항만 $ry_j + y_j'$으로 바꾼 열, $y_j$로 둔 열, $y_j'$으로 바꾼 열을 차례로 $y''$, $y$, $y'$이라 하면 $A_{y''}$과 $rA_y + A_{y'}$은 순수 텐서에서 같으므로 같다. 따라서 $y$를 $A_y$로 보내는 함수는 $M^l$에서 $R$-가군 $\operatorname{ModHom}_R(\mathsf{T}^k(M), \mathsf{T}^{k+l}(M))$으로 가는 $l$자리 선형사상이고, (1)에 의해 $y_1 \otimes \cdots \otimes y_l$을 $A_y$로 보내는 $R$-준동형 $A$가 $\mathsf{T}^l(M)$에서 정해진다. $(s, t)$에서의 값이 $A(t)(s)$인 함수는 쌍선형사상이므로 $s \otimes t$를 $A(t)(s)$로 보내는 $R$-준동형 $\mu_{k,l}$이 있고, 이것은 진술의 조건을 만족한다.

거꾸로 $(x_1, \dots, x_k, y_1, \dots, y_l)$에서의 값이 $(x_1 \otimes \cdots \otimes x_k) \otimes (y_1 \otimes \cdots \otimes y_l)$인 함수 $M^{k+l} \to \mathsf{T}^k(M) \otimes_R \mathsf{T}^l(M)$은 $(k+l)$자리 선형사상이다. (1)이 주는 $R$-준동형을 $\nu$라 하면, $\mu_{k,l} \circ \nu$는 모든 순수 텐서를 그대로 두고 $\nu \circ \mu_{k,l}$은 두 순수 텐서의 텐서곱을 모두 그대로 둔다. 둘 다 생성원을 그대로 두므로 항등함수이고, $\mu_{k,l}$은 동형사상이다.

(i) $t$가 순수 텐서 $x_1 \otimes \cdots \otimes x_k$이면 빈 열을 이어 붙여도 열이 바뀌지 않으므로 $\mu_{k,0}(t \otimes 1) = t = \mu_{0,k}(1 \otimes t)$이다. 각 식은 $t$에 대해 $R$-준동형이므로 모든 $t$에서 성립하고, $t \otimes r = r(t \otimes 1)$, $r \otimes t = r(1 \otimes t)$이다. $k \ge 1$이면 순수 텐서의 정의에 의해 $\mu_{k,1}$은 $(x_1 \otimes \cdots \otimes x_k) \otimes y$를 그대로 둔다. 이 원소들은 $\mathsf{T}^{k+1}(M)$을 생성하므로 $\mu_{k,1}$은 항등함수이다.

(ii) 양쪽은 $s$, $t$, $u$ 각각에 대해 $R$-준동형이다. 세 변수에 $x \in M^k$, $y \in M^l$, $z \in M^m$의 순수 텐서를 넣으면 양쪽은 모두 $x$, $y$, $z$를 차례로 이어 붙인 열의 순수 텐서이다.

**(3)** (i) $k = 0$이면 순수 텐서는 $1$ 하나이고 $R$를 생성한다. $k = 1$이면 가정이다. $k \ge 1$이고 $k$에서 성립하면, $E$의 원소로 만든 $\mathsf{T}^k(M)$의 순수 텐서 전체와 $E$에 가군의 텐서곱의 (6)을 써서 $k + 1$에서 성립한다. $M$이 유한 개의 원소로 생성되면 그것으로 만든 길이 $k$인 열도 유한 개이다.

(ii) $E = \{b_1, \dots, b_n\}$에 (i)을 쓰면 $\mathsf{T}^k(M)$의 원소는 $b_{i_1} \otimes \cdots \otimes b_{i_k}$($i \in I$)의 일차결합이므로 $a$가 있다. 준동형의 가군의 (7)의 (i)의 쌍대기저를 $b_1^\vee, \dots, b_n^\vee$라 하자. $i \in I$마다 $(x_1, \dots, x_k)$에서의 값이 $b_{i_1}^\vee(x_1) \cdots b_{i_k}^\vee(x_k) \in R$인 함수는 $k$자리 선형사상이다($k = 0$이면 값은 [[finite-products-in-a-commutative-ring|빈 곱]] $1$이다). (1)이 주는 $R$-준동형을 $\varepsilon_i : \mathsf{T}^k(M) \to R$라 하자. $i' \in I$이면 $\varepsilon_i(b_{i'_1} \otimes \cdots \otimes b_{i'_k})$는 $i' = i$일 때 $1$이고, 어떤 자리에서 $i'_j \ne i_j$이면 그 자리의 인수가 $0$이므로 $0$이다. 따라서 $t = \sum_{i \in I} a(i)\, b_{i_1} \otimes \cdots \otimes b_{i_k}$이면 $a(i) = \varepsilon_i(t)$이고 $a$는 하나뿐이다.

계수가 하나로 정해지므로 $I$의 원소를 어떤 순서로 늘어놓아도 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 기저이다. $I$의 원소의 개수는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $n^k$이고, $k = 0$이면 $n = 0$이어도 빈 열 하나이므로 $1$이다. $M$이 영가군이면 $n = 0$이고, $k \ge 1$이면 $I$는 공집합이다.

**(4)** $x$를 $\varphi(x_1) \otimes \cdots \otimes \varphi(x_k)$로 보내는 함수 $M^k \to \mathsf{T}^k(N)$은 자리마다 $\varphi$와 $\tau_k$의 한 자리의 함수를 합성한 것이므로 $k$자리 선형사상이다. (1)에 의해 $\mathsf{T}^k(\varphi)$가 정확히 하나 있다. $\mathsf{T}^0(\varphi)$는 $1$을 $1$로 보내므로 $i_R$이다. 나머지 두 등식은 양쪽이 순수 텐서에서 같다.

(i) 앞의 두 등식은 순수 텐서에서 분명하다. $\varphi$가 동형사상이면 $\mathsf{T}^k(\varphi^{-1})$이 $\mathsf{T}^k(\varphi)$의 역함수이다. $(r\varphi(x_1)) \otimes \cdots \otimes (r\varphi(x_k)) = r^k\, \varphi(x_1) \otimes \cdots \otimes \varphi(x_k)$이므로 마지막 등식도 성립한다.

(ii) 양쪽은 $s$, $t$ 각각에 대해 $R$-준동형이고, 순수 텐서를 넣으면 모두 $\varphi(x_1), \dots, \varphi(x_k), \varphi(y_1), \dots, \varphi(y_l)$의 순수 텐서이다.

(iii) $y \in N^k$이면 [[finite-preimages-lemma|유한 개의 원상 고르기]]의 (1)에 의해 모든 $j$에서 $\varphi(x_j) = y_j$인 $x \in M^k$가 있고, $\mathsf{T}^k(\varphi)$는 $x_1 \otimes \cdots \otimes x_k$를 $y_1 \otimes \cdots \otimes y_k$로 보낸다. 상이 순수 텐서를 모두 품는 부분가군이므로 $\mathsf{T}^k(\varphi)$는 전사이다.

진술의 순수 텐서 전체가 생성한 부분가군을 $K$라 하자. $x_j \in \operatorname{Ker} \varphi$이면 $\varphi(x_1) \otimes \cdots \otimes \varphi(x_k)$는 $j$번째 자리가 $0$이므로 $0$이다. 따라서 $K \subseteq \operatorname{Ker} \mathsf{T}^k(\varphi)$이다.

$x, x' \in M^k$이고 모든 $j$에서 $\varphi(x_j) = \varphi(x'_j)$라 하자. $0 \le j \le k$에서 처음 $j$개의 항은 $x'$의 것이고 나머지는 $x$의 것인 열의 순수 텐서를 $p_j$라 하면, $1 \le j \le k$에서 $p_{j-1} - p_j$는 $j$번째 항이 $x_j - x'_j \in \operatorname{Ker} \varphi$인 순수 텐서이므로 $K$에 속한다. 더하면 $p_0 - p_k \in K$, 곧
$$
\begin{aligned}
&x_1 \otimes \cdots \otimes x_k + K \\
&\quad = x'_1 \otimes \cdots \otimes x'_k + K
\end{aligned}
$$
이다. 그러므로 $y \in N^k$에, 모든 $j$에서 $\varphi(x_j) = y_j$인 $x$의 $x_1 \otimes \cdots \otimes x_k + K$를 대응시키는 함수 $\delta : N^k \to \mathsf{T}^k(M)/K$가 있다. $\varphi(x_j) = y_j$, $\varphi(x'_j) = y'_j$이면 $\varphi(rx_j + x'_j) = ry_j + y'_j$이므로 $\delta$는 $k$자리 선형사상이다. (1)이 주는 $R$-준동형을 $\tilde{\delta} : \mathsf{T}^k(N) \to \mathsf{T}^k(M)/K$라 하면 $\tilde{\delta} \circ \mathsf{T}^k(\varphi)$와 [[quotient-module|몫가군]]의 표준 준동형 $\pi_K$는 순수 텐서에서 같으므로 같다. $\mathsf{T}^k(\varphi)(t) = 0$이면 $t + K = \tilde{\delta}(0)$은 영원이므로 $t \in K$이다.

**(5)** $x$를 $(1 \otimes x_1) \otimes \cdots \otimes (1 \otimes x_k)$로 보내는 함수 $M^k \to \mathsf{T}^k_S(S \otimes_R M)$은, 오른쪽을 $\eta$를 따라 $R$-가군으로 볼 때 $k$자리 선형사상이다. $1 \otimes (rx + x') = \eta(r)(1 \otimes x) + 1 \otimes x'$이기 때문이다. (1)이 주는 $R$-준동형 $\mathsf{T}^k_R(M) \to \mathsf{T}^k_S(S \otimes_R M)$에 스칼라의 확대의 (3)을 쓰면 진술의 $w_k$를 얻는다. 원소 $1 \otimes (x_1 \otimes \cdots \otimes x_k)$는 $S$-가군 $S \otimes_R \mathsf{T}^k_R(M)$을 생성하므로 $w_k$는 하나뿐이다.

동형사상이라는 것은 $k$에 대한 귀납법으로 보인다. $w_0 : S \otimes_R R \to S$는 $s \otimes r$를 $s\eta(r)$로 보내고, 이것은 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)의 동형사상이다. $w_1$은 항등함수이다. $k \ge 1$이고 $w_k$가 동형사상이라 하자. 스칼라의 확대의 (10)의 동형사상의 역함수와 $w_k \otimes i_{S \otimes_R M}$을 합성한
$$
\begin{aligned}
&S \otimes_R \bigl(\mathsf{T}^k_R(M) \otimes_R M\bigr) \\
&\quad \to \bigl(S \otimes_R \mathsf{T}^k_R(M)\bigr) \otimes_S (S \otimes_R M) \\
&\quad \to \mathsf{T}^k_S(S \otimes_R M) \otimes_S (S \otimes_R M)
\end{aligned}
$$
은 $S$-가군의 동형사상이다(준동형의 텐서곱의 (5)). 이것은 $1 \otimes \bigl((x_1 \otimes \cdots \otimes x_k) \otimes x_{k+1}\bigr)$을 $(1 \otimes x_1) \otimes \cdots \otimes (1 \otimes x_{k+1})$로 보내므로 $w_{k+1}$이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬식을 준동형으로 바꾸기]
$b_1, b_2$가 $M$의 기저이고 $x = x_1b_1 + x_2b_2$, $y = y_1b_1 + y_2b_2$일 때 $\gamma(x, y) = x_1y_2 - x_2y_1$이라 합시다. $\gamma : M^2 \to R$은 $2$자리 선형사상입니다. (3)에 의해 $\mathsf{T}^2(M)$의 원소는 $\sum_{i,j} a_{ij}\, b_i \otimes b_j$로 한 가지로 쓰이고, $\gamma(b_1, b_2) = 1$, $\gamma(b_2, b_1) = -1$, $\gamma(b_1, b_1) = \gamma(b_2, b_2) = 0$이므로
$$
\tilde{\gamma}\Bigl(\sum_{i,j} a_{ij}\, b_i \otimes b_j\Bigr) = a_{12} - a_{21}
$$
입니다. $x$와 $y$에 대해 이차식이던 것이 계수 $a_{ij}$에 대해서는 일차식이 됩니다.
:::

:::example[$\mathbb{Z}_m$의 텐서 거듭제곱]
$m \ge 2$이고 $\mathbb{Z}$-가군 $\mathbb{Z}_m$은 [[integers-modulo-n|법 n의 정수]]라 합시다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_m \cong \mathbb{Z}_m$이므로, $k \ge 1$이면 $\mathsf{T}^k(\mathbb{Z}_m) \cong \mathbb{Z}_m$입니다. 그러나 $\mathsf{T}^0(\mathbb{Z}_m) = \mathbb{Z}$입니다. $k = 0$에서는 $M$이 무엇이든 $R$입니다.

(4)의 (iii)도 여기서 볼 수 있습니다. 표준 준동형 $\varphi : \mathbb{Z} \to \mathbb{Z}_m$의 핵은 $m\mathbb{Z}$이고, $\mathsf{T}^k(\mathbb{Z})$는 $1 \otimes \cdots \otimes 1$ 하나를 기저로 갖습니다. $k \ge 1$이면 한 자리가 $m$의 배수인 순수 텐서는 $m(1 \otimes \cdots \otimes 1)$의 정수배이고, $\mathsf{T}^k(\varphi)$의 핵은 이것이 생성합니다.
:::

:::counterexample[직합에서 나가는 준동형과 여러 자리 선형사상]
$(x, y)$를 $x + y$로 보내는 함수 $\mathbb{Z}^2 \to \mathbb{Z}$는 직합 $\mathbb{Z}^2$에서 나가는 $\mathbb{Z}$-준동형이지만 $2$자리 선형사상이 아닙니다. $y = 1$로 고정하면 $x = 0$에서의 값이 $1$이어서 준동형이 아니기 때문입니다. 거꾸로 $(x, y)$를 $xy$로 보내는 함수는 $2$자리 선형사상이지만, $(1, 1)$에서의 값은 $1$이고 $(2, 2)$에서의 값은 $4$이므로 직합에서 나가는 준동형이 아닙니다.
:::

:::counterexample[단사인 준동형의 텐서 거듭제곱]
$\varphi : \mathbb{Z}_2 \to \mathbb{Z}_4$가 $[1]$을 $[2]$로 보내는 $\mathbb{Z}$-준동형이면 $\varphi$는 단사입니다. $\mathsf{T}^2(\varphi)$는 $[1] \otimes [1]$을 $[2] \otimes [2] = [1] \otimes 4[1] = 0$으로 보냅니다. $\mathsf{T}^2(\mathbb{Z}_2) \cong \mathbb{Z}_2$에서 $[1] \otimes [1] \ne 0$이므로 $\mathsf{T}^2(\varphi)$는 단사가 아닙니다. (4)의 (iii)이 전사에 관해서만 말하는 까닭입니다.
:::

## 확인 질문

:::check[$M$이 영가군이면 모든 $k$에서 $\mathsf{T}^k(M)$이 영가군인가?]
$k \ge 1$이면 그렇지만 $k = 0$이면 $\mathsf{T}^0(M) = R$이고, $R$에서는 $1 \ne 0$이므로 영가군이 아닙니다. 기저로 보면 $M$의 기저는 길이 $0$인 열이고, 길이 $k$인 번호의 열은 $k \ge 1$이면 하나도 없지만 $k = 0$이면 빈 열 하나가 있습니다.
:::

:::check[$b_1, b_2$가 $M$의 기저일 때 $b_1 \otimes b_2 \otimes b_1$과 $b_1 \otimes b_1 \otimes b_2$는 $\mathsf{T}^3(M)$에서 같은가?]
다릅니다. 두 원소는 서로 다른 번호의 열 $(1, 2, 1)$과 $(1, 1, 2)$에 대응하는 기저의 원소이므로 (3)에 의해 같을 수 없습니다. 이어 붙이기에서 바꾸어도 되는 것은 괄호의 자리이지 글자의 순서가 아닙니다.
:::

---
title: 텐서 대수
title_en: Tensor Algebra of a Module
aliases: [가군의 텐서 대수, 텐서 대수의 보편 성질, 가환이 아닌 대수, 열의 직합, tensor algebra, free algebra on a module, associative algebra over a commutative ring]
kind: theorem
field: ring-theory
msc: ["15A69", "16S10"]
level: undergrad
summary: "곱셈이 가환이 아니어도 되는 대수를 정의하고, 한 가군의 모든 텐서 거듭제곱을 유한 받침 열로 모은 텐서 대수를 만든다. 곱셈은 순수 텐서를 이어 붙이는 것이다. 가군에서 대수로 가는 준동형은 텐서 대수에서 나가는 대수 준동형으로 정확히 한 가지로 이어진다. 전사인 준동형이 텐서 대수 사이에 주는 준동형의 핵을 정하고, 기저의 길이가 1 이면 다항식환이고 2 이상이면 가환이 아님을 보인다. 텐서 거듭제곱을 차수마다 나눈 몫이 다시 대수가 되는 조건도 정한다."
requires: [recursion-theorem, finite-preimages-lemma, ring, ring-examples, ring-homomorphism, ideal, direct-product-of-rings, integers-modulo-n, finite-products-in-a-commutative-ring, polynomial-ring-in-several-variables, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, independence-and-basis-of-modules, free-module, finitely-generated-algebra, bilinear-map-of-modules, tensor-power-of-a-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 첫 정의, algebra.tex:2164–2189"
    checked: original
    note: "출처는 텐서 대수를 'noncommutative R-algebra' 라 부르며 텐서 거듭제곱의 직합으로 정하고, 순수 텐서의 곱을 이어 붙이기로 준 뒤 'we extend this by linearity' 라고만 한다. (3)은 그 곱이 잘 정해지고 결합법칙을 만족한다는 증명이다. 직합은 유한 받침 열의 가군으로 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$가 $R$-가군이라 하자. 환, 단위원을 갖는 환, 가환환은 [[ring|환]]의 것이고, 환 준동형은 [[ring-homomorphism|환 준동형]]의 것, 아이디얼은 [[ideal|아이디얼]]의 것이다. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 쌍선형사상은 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 것이다. $k$자리 선형사상, 텐서 거듭제곱 $\mathsf{T}^k(M)$, 순수 텐서, 이어 붙이기 $\mu_{k,l}$, $\mathsf{T}^k(\varphi)$는 [[tensor-power-of-a-module|여러 자리 선형사상과 텐서 거듭제곱]]의 것이다. 아래에서 $k$, $l$, $n$은 $0$ 이상인 정수이다.

**$R$-대수.** 단위원을 갖는 환 $A$와, $\eta(1) = 1$이고 모든 $r \in R$, $a \in A$에서 $\eta(r)a = a\eta(r)$인 환 준동형 $\eta : R \to A$의 쌍을 **$R$-대수**($R$-algebra)라 하고 $\eta$를 그 **구조 사상**이라 한다. $\eta(r)a$를 $ra$로 쓴다. $A$가 가환환인 $R$-대수는 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 가환 $R$-대수와 같다. $A$와 $A'$이 $R$-대수이고 구조 사상이 $\eta$, $\eta'$일 때, $\theta(1) = 1$이고 $\theta \circ \eta = \eta'$인 환 준동형 $\theta : A \to A'$을 **$R$-대수 준동형**이라 한다.

**유한 곱.** $A$가 단위원을 갖는 환이고 $a_1, \dots, a_k$가 $A$의 원소의 열이라 하자. 곱 $a_1 \cdots a_k$를, $k = 0$이면 $1$, $k = 1$이면 $a_1$이고 $k \ge 1$이면 $a_1 \cdots a_{k+1} = (a_1 \cdots a_k)a_{k+1}$인 것으로 재귀적으로 정한다. $A$가 가환환이면 이것은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]이다.

**열의 직합.** $A_0, A_1, A_2, \dots$가 $R$-가군의 열이라 하자. $0$ 이상인 정수 $k$마다 $t_k \in A_k$가 정해져 있고 $t_k \ne 0$인 $k$가 유한 개뿐인 $t = (t_k)_{k \ge 0}$ 전체의 집합을 $\bigoplus_{k \ge 0} A_k$로 쓴다. 덧셈과 스칼라배는 성분마다 한다. 곧 $(t + u)_k = t_k + u_k$, $(rt)_k = r\,t_k$이다. $t_k$를 $t$의 $k$차 성분이라 한다. $a \in A_k$에 대하여 $k$차 성분이 $a$이고 다른 성분이 모두 $0$인 원소를 $\iota_k(a)$로 쓴다.

**텐서 대수.** $M$의 **텐서 대수**(tensor algebra)는 $R$-가군
$$
\mathsf{T}_R(M) = \bigoplus_{k \ge 0} \mathsf{T}^k_R(M)
$$
에, $s, t \in \mathsf{T}_R(M)$의 곱 $st$를 모든 $n$에서
$$
(st)_n = \sum_{i=0}^{n} \mu_{i,n-i}(s_i \otimes t_{n-i})
$$
로 정한 것이다. $R$가 분명하면 $\mathsf{T}(M)$으로 쓴다.

다음이 성립한다.

1. ($R$-대수) $A$가 구조 사상이 $\eta$인 $R$-대수라 하자.
   - (i) $A$는 스칼라배 $ra = \eta(r)a$로 $R$-가군이고 $\eta(r) = r1$이다. 모든 $r \in R$, $a, a' \in A$에서 $(ra)a' = r(aa') = a(ra')$이다. 곧 곱셈은 $R$-쌍선형사상이다.
   - (ii) 거꾸로 $B$가 단위원을 갖는 환이면서 같은 덧셈으로 $R$-가군이고, 모든 $r \in R$, $b, b' \in B$에서 $(rb)b' = r(bb') = b(rb')$이면, $r$을 $r1$로 보내는 함수를 구조 사상으로 하여 $B$는 $R$-대수이고 (i)의 스칼라배는 처음의 스칼라배이다.
   - (iii) $A'$도 $R$-대수이고 $\theta : A \to A'$이 $\theta(1) = 1$인 환 준동형이면, $\theta$가 $R$-대수 준동형인 것은 정확히 $\theta$가 $R$-준동형일 때이다. $R$-대수 준동형끼리의 합성은 $R$-대수 준동형이다.
   - (iv) $a_1, \dots, a_{k+l} \in A$이면 $(a_1 \cdots a_k)(a_{k+1} \cdots a_{k+l}) = a_1 \cdots a_{k+l}$이다. $\theta : A \to A'$이 $R$-대수 준동형이면 $\theta(a_1 \cdots a_k) = \theta(a_1) \cdots \theta(a_k)$이다. $(a_1, \dots, a_k)$를 $a_1 \cdots a_k$로 보내는 함수 $A^k \to A$는 $k$자리 선형사상이다.
2. (열의 직합) $A_0, A_1, \dots$와 $B_0, B_1, \dots$가 $R$-가군의 열이라 하자.
   - (i) $\bigoplus_{k \ge 0} A_k$는 $R$-가군이고, $\iota_k : A_k \to \bigoplus_{k \ge 0} A_k$는 단사인 $R$-준동형이다. $t \in \bigoplus_{k \ge 0} A_k$이고 $k > K$인 모든 $k$에서 $t_k = 0$이면 $t = \sum_{k=0}^{K} \iota_k(t_k)$이다. 거꾸로 $u_0 \in A_0, \dots, u_K \in A_K$이고 $t = \sum_{k=0}^{K} \iota_k(u_k)$이면, $k \le K$에서 $t_k = u_k$이고 $k > K$에서 $t_k = 0$이다.
   - (ii) 각 $k$에서 $h_k : A_k \to P$가 $R$-준동형이면, 모든 $k$에서 $h \circ \iota_k = h_k$인 $R$-준동형 $h : \bigoplus_{k \ge 0} A_k \to P$가 정확히 하나 있다.
   - (iii) 각 $k$에서 $\varphi_k : A_k \to B_k$가 $R$-준동형이면, $\varphi(t)_k = \varphi_k(t_k)$로 정한 함수 $\varphi : \bigoplus_{k \ge 0} A_k \to \bigoplus_{k \ge 0} B_k$는 $R$-준동형이다. $\operatorname{Ker} \varphi$는 모든 $k$에서 $t_k \in \operatorname{Ker} \varphi_k$인 $t$ 전체이고, $\operatorname{Ran} \varphi$는 모든 $k$에서 $u_k \in \operatorname{Ran} \varphi_k$인 $u$ 전체이다.
3. (텐서 대수의 곱셈)
   - (i) 위의 $st$는 $\mathsf{T}(M)$의 원소이고, 곱셈은 $R$-쌍선형사상이며, 모든 $s \in \mathsf{T}^k(M)$, $t \in \mathsf{T}^l(M)$에서
     $$
     \iota_k(s)\iota_l(t) = \iota_{k+l}\bigl(\mu_{k,l}(s \otimes t)\bigr)
     $$
     이다. 이 등식을 만족하는 쌍선형사상 $\mathsf{T}(M) \times \mathsf{T}(M) \to \mathsf{T}(M)$은 이것 하나뿐이다.
   - (ii) $\mathsf{T}(M)$은 이 곱셈으로 단위원이 $\iota_0(1)$이고 구조 사상이 $\iota_0 : R \to \mathsf{T}(M)$인 $R$-대수이다.
   - (iii) $x_1, \dots, x_k \in M$이면 $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \otimes \cdots \otimes x_k)$이다. 따라서 $\mathsf{T}(M)$의 모든 원소는 이런 곱($k \ge 0$)의 $R$-일차결합이다.
4. (보편 성질) $A$가 $R$-대수이고 $f : M \to A$가 $R$-준동형이면, $\hat{f} \circ \iota_1 = f$인 $R$-대수 준동형 $\hat{f} : \mathsf{T}(M) \to A$가 정확히 하나 있다. 모든 $x_1, \dots, x_k \in M$에서
   $$
   \begin{aligned}
   &\hat{f}\bigl(\iota_k(x_1 \otimes \cdots \otimes x_k)\bigr) \\
   &\quad = f(x_1) \cdots f(x_k)
   \end{aligned}
   $$
   이다.
5. (준동형) $\varphi : M \to N$이 $R$-준동형이면, $M$의 원소 $x$마다 $\iota_1(x)$를 $\iota_1(\varphi(x))$로 보내는 $R$-대수 준동형 $\mathsf{T}(\varphi) : \mathsf{T}(M) \to \mathsf{T}(N)$이 정확히 하나 있고, 모든 $k$에서 $\mathsf{T}(\varphi)(t)_k = \mathsf{T}^k(\varphi)(t_k)$이다. 항등함수에는 항등함수가, 합성에는 합성이 대응한다. $\varphi$가 전사이면 $\mathsf{T}(\varphi)$도 전사이고, 그 핵은 $\iota_1(\operatorname{Ker} \varphi)$를 포함하는 $\mathsf{T}(M)$의 가장 작은 아이디얼이다. 곧 $\iota_1(\operatorname{Ker} \varphi)$를 포함하는 아이디얼이고, 그런 모든 아이디얼에 포함된다.
6. (기저의 길이가 작을 때)
   - (i) $M$이 영가군이면 $\iota_0 : R \to \mathsf{T}(M)$은 전단사이다.
   - (ii) $M$에 길이 $1$인 [[independence-and-basis-of-modules|기저]] $b$가 있으면, $\iota_1(b)$를 $X_1$로 보내는 $R$-대수 준동형 $\mathsf{T}(M) \to R[X_1]$이 정확히 하나 있고, 그것은 전단사이다. 여기서 $R[X_1]$은 부정원이 하나인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 따라서 $\mathsf{T}(M)$은 가환환이다.
   - (iii) $M$에 길이 $n \ge 2$인 기저 $b_1, \dots, b_n$이 있으면 $\iota_1(b_1)\iota_1(b_2) \ne \iota_1(b_2)\iota_1(b_1)$이고 $\mathsf{T}(M)$은 가환환이 아니다.
7. (차수별 몫) 각 $k$에서 $E_k$가 $\mathsf{T}^k(M)$의 부분가군이고 $E_0 = \{0\}$이며, 모든 $k$, $l$과 모든 $g \in E_k$, $t \in \mathsf{T}^l(M)$에서 $\mu_{k,l}(g \otimes t) \in E_{k+l}$이고 $\mu_{l,k}(t \otimes g) \in E_{k+l}$이라 하자. $p_k : \mathsf{T}^k(M) \to \mathsf{T}^k(M)/E_k$는 [[quotient-module|몫가군]]의 표준 준동형이다. 다만 $k \le 1$이고 $E_k = \{0\}$이면 $\mathsf{T}^k(M)/E_k$는 $\mathsf{T}^k(M)$ 자신을, $p_k$는 항등함수를 뜻하는 것으로 한다. $p(t)_k = p_k(t_k)$로 정한 함수를
   $$
   p : \mathsf{T}(M) \to \bigoplus_{k \ge 0} \mathsf{T}^k(M)/E_k
   $$
   로 쓴다.
   - (i) 모든 $k$에서 $t_k \in E_k$인 $t \in \mathsf{T}(M)$ 전체 $E$는 $\mathsf{T}(M)$의 아이디얼이다. 각 $k$에서 $G_k$가 $E_k$를 생성하는 부분집합이면, 위의 두 조건은 모든 $k$, $l$에서 $g \in G_k$와 순수 텐서 $t \in \mathsf{T}^l(M)$에 대해서만 확인하면 된다.
   - (ii) $R$-가군 $\bigoplus_{k \ge 0} \mathsf{T}^k(M)/E_k$ 위에, $p$가 $R$-대수 준동형이 되게 하는 $R$-대수의 곱셈이 정확히 하나 있다. $p$는 전사이고 $\operatorname{Ker} p = E$이다. 단위원은 $\iota_0(1)$, 구조 사상은 $\iota_0$이고, $\iota_0$은 단사이다.
   - (iii) $A$가 $R$-대수이고 $F : \mathsf{T}(M) \to A$가 $E$의 모든 원소를 $0$으로 보내는 $R$-대수 준동형이면, (ii)의 $R$-대수에서 $A$로 가는 $R$-대수 준동형 $\bar{F}$로서 $\bar{F} \circ p = F$인 것이 정확히 하나 있다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$ be $R$-modules. Rings, rings with identity, and commutative rings are those of rings, ring homomorphisms are those of ring homomorphisms, and ideals are those of ideals. $R$-homomorphisms, isomorphisms, and identity functions are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the kernel and image of a module homomorphism, and bilinear maps are those of bilinear maps of modules. Multilinear maps in $k$ variables, the tensor powers $\mathsf{T}^k(M)$, pure tensors, the concatenation $\mu_{k,l}$, and $\mathsf{T}^k(\varphi)$ are those of multilinear maps and tensor powers of a module. Below, $k$, $l$, $n$ are integers with value at least $0$.

**$R$-algebras.** A pair of a ring $A$ with identity and a ring homomorphism $\eta : R \to A$ with $\eta(1) = 1$ and $\eta(r)a = a\eta(r)$ for all $r \in R$, $a \in A$ is called an **$R$-algebra**, and $\eta$ is called its **structure map**. We write $ra$ for $\eta(r)a$. An $R$-algebra whose ring $A$ is commutative is the same as a commutative $R$-algebra of finitely generated algebras over a commutative ring. When $A$ and $A'$ are $R$-algebras with structure maps $\eta$, $\eta'$, a ring homomorphism $\theta : A \to A'$ with $\theta(1) = 1$ and $\theta \circ \eta = \eta'$ is called an **$R$-algebra homomorphism**.

**Finite products.** Let $A$ be a ring with identity and $a_1, \dots, a_k$ a sequence of elements of $A$. The product $a_1 \cdots a_k$ is defined recursively: it is $1$ if $k = 0$ and $a_1$ if $k = 1$, and $a_1 \cdots a_{k+1} = (a_1 \cdots a_k)a_{k+1}$ if $k \ge 1$. If $A$ is commutative, this is the finite product in a commutative ring.

**Direct sum of a sequence.** Let $A_0, A_1, A_2, \dots$ be a sequence of $R$-modules. The set of all $t = (t_k)_{k \ge 0}$, in which $t_k \in A_k$ is given for every integer $k \ge 0$ and $t_k \ne 0$ for only finitely many $k$, is written $\bigoplus_{k \ge 0} A_k$. Addition and scalar multiplication are componentwise, that is, $(t + u)_k = t_k + u_k$ and $(rt)_k = r\,t_k$. We call $t_k$ the component of $t$ of degree $k$. For $a \in A_k$, the element whose component of degree $k$ is $a$ and whose other components are all $0$ is written $\iota_k(a)$.

**Tensor algebra.** The **tensor algebra** of $M$ is the $R$-module
$$
\mathsf{T}_R(M) = \bigoplus_{k \ge 0} \mathsf{T}^k_R(M)
$$
with the product $st$ of $s, t \in \mathsf{T}_R(M)$ defined by
$$
(st)_n = \sum_{i=0}^{n} \mu_{i,n-i}(s_i \otimes t_{n-i})
$$
for every $n$. When $R$ is clear we write $\mathsf{T}(M)$.

The following hold.

1. ($R$-algebras) Let $A$ be an $R$-algebra with structure map $\eta$.
   - (i) $A$ is an $R$-module with the scalar multiplication $ra = \eta(r)a$, and $\eta(r) = r1$. We have $(ra)a' = r(aa') = a(ra')$ for all $r \in R$, $a, a' \in A$. That is, multiplication is an $R$-bilinear map.
   - (ii) Conversely, if $B$ is a ring with identity that is also an $R$-module with the same addition, and $(rb)b' = r(bb') = b(rb')$ for all $r \in R$, $b, b' \in B$, then $B$ is an $R$-algebra whose structure map is the function sending $r$ to $r1$, and the scalar multiplication of (i) is the original one.
   - (iii) If $A'$ is also an $R$-algebra and $\theta : A \to A'$ is a ring homomorphism with $\theta(1) = 1$, then $\theta$ is an $R$-algebra homomorphism if and only if $\theta$ is an $R$-homomorphism. A composite of $R$-algebra homomorphisms is an $R$-algebra homomorphism.
   - (iv) If $a_1, \dots, a_{k+l} \in A$, then $(a_1 \cdots a_k)(a_{k+1} \cdots a_{k+l}) = a_1 \cdots a_{k+l}$. If $\theta : A \to A'$ is an $R$-algebra homomorphism, then $\theta(a_1 \cdots a_k) = \theta(a_1) \cdots \theta(a_k)$. The function $A^k \to A$ sending $(a_1, \dots, a_k)$ to $a_1 \cdots a_k$ is multilinear in $k$ variables.
2. (Direct sum of a sequence) Let $A_0, A_1, \dots$ and $B_0, B_1, \dots$ be sequences of $R$-modules.
   - (i) $\bigoplus_{k \ge 0} A_k$ is an $R$-module, and $\iota_k : A_k \to \bigoplus_{k \ge 0} A_k$ is an injective $R$-homomorphism. If $t \in \bigoplus_{k \ge 0} A_k$ and $t_k = 0$ for all $k > K$, then $t = \sum_{k=0}^{K} \iota_k(t_k)$. Conversely, if $u_0 \in A_0, \dots, u_K \in A_K$ and $t = \sum_{k=0}^{K} \iota_k(u_k)$, then $t_k = u_k$ for $k \le K$ and $t_k = 0$ for $k > K$.
   - (ii) If $h_k : A_k \to P$ is an $R$-homomorphism for each $k$, there is exactly one $R$-homomorphism $h : \bigoplus_{k \ge 0} A_k \to P$ with $h \circ \iota_k = h_k$ for all $k$.
   - (iii) If $\varphi_k : A_k \to B_k$ is an $R$-homomorphism for each $k$, the function $\varphi : \bigoplus_{k \ge 0} A_k \to \bigoplus_{k \ge 0} B_k$ defined by $\varphi(t)_k = \varphi_k(t_k)$ is an $R$-homomorphism. $\operatorname{Ker} \varphi$ is the set of all $t$ with $t_k \in \operatorname{Ker} \varphi_k$ for all $k$, and $\operatorname{Ran} \varphi$ is the set of all $u$ with $u_k \in \operatorname{Ran} \varphi_k$ for all $k$.
3. (Multiplication of the tensor algebra)
   - (i) The $st$ above is an element of $\mathsf{T}(M)$, multiplication is an $R$-bilinear map, and
     $$
     \iota_k(s)\iota_l(t) = \iota_{k+l}\bigl(\mu_{k,l}(s \otimes t)\bigr)
     $$
     for all $s \in \mathsf{T}^k(M)$, $t \in \mathsf{T}^l(M)$. It is the only bilinear map $\mathsf{T}(M) \times \mathsf{T}(M) \to \mathsf{T}(M)$ satisfying this equation.
   - (ii) With this multiplication $\mathsf{T}(M)$ is an $R$-algebra whose identity is $\iota_0(1)$ and whose structure map is $\iota_0 : R \to \mathsf{T}(M)$.
   - (iii) If $x_1, \dots, x_k \in M$, then $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \otimes \cdots \otimes x_k)$. Hence every element of $\mathsf{T}(M)$ is an $R$-linear combination of such products ($k \ge 0$).
4. (Universal property) If $A$ is an $R$-algebra and $f : M \to A$ is an $R$-homomorphism, there is exactly one $R$-algebra homomorphism $\hat{f} : \mathsf{T}(M) \to A$ with $\hat{f} \circ \iota_1 = f$. For all $x_1, \dots, x_k \in M$,
   $$
   \begin{aligned}
   &\hat{f}\bigl(\iota_k(x_1 \otimes \cdots \otimes x_k)\bigr) \\
   &\quad = f(x_1) \cdots f(x_k).
   \end{aligned}
   $$
5. (Homomorphisms) If $\varphi : M \to N$ is an $R$-homomorphism, there is exactly one $R$-algebra homomorphism $\mathsf{T}(\varphi) : \mathsf{T}(M) \to \mathsf{T}(N)$ sending $\iota_1(x)$ to $\iota_1(\varphi(x))$ for each element $x$ of $M$, and $\mathsf{T}(\varphi)(t)_k = \mathsf{T}^k(\varphi)(t_k)$ for all $k$. Identity functions correspond to identity functions, and composites to composites. If $\varphi$ is surjective, so is $\mathsf{T}(\varphi)$, and its kernel is the smallest ideal of $\mathsf{T}(M)$ containing $\iota_1(\operatorname{Ker} \varphi)$. That is, it is an ideal containing $\iota_1(\operatorname{Ker} \varphi)$ and is contained in every such ideal.
6. (Bases of small length)
   - (i) If $M$ is the zero module, then $\iota_0 : R \to \mathsf{T}(M)$ is bijective.
   - (ii) If $M$ has a basis $b$ of length $1$, there is exactly one $R$-algebra homomorphism $\mathsf{T}(M) \to R[X_1]$ sending $\iota_1(b)$ to $X_1$, and it is bijective. Here $R[X_1]$ is the polynomial ring in several variables with one indeterminate. Hence $\mathsf{T}(M)$ is a commutative ring.
   - (iii) If $M$ has a basis $b_1, \dots, b_n$ of length $n \ge 2$, then $\iota_1(b_1)\iota_1(b_2) \ne \iota_1(b_2)\iota_1(b_1)$, and $\mathsf{T}(M)$ is not a commutative ring.
7. (Quotients in each degree) For each $k$ let $E_k$ be a submodule of $\mathsf{T}^k(M)$, let $E_0 = \{0\}$, and suppose that $\mu_{k,l}(g \otimes t) \in E_{k+l}$ and $\mu_{l,k}(t \otimes g) \in E_{k+l}$ for all $k$, $l$ and all $g \in E_k$, $t \in \mathsf{T}^l(M)$. The map $p_k : \mathsf{T}^k(M) \to \mathsf{T}^k(M)/E_k$ is the canonical homomorphism of quotient modules. However, if $k \le 1$ and $E_k = \{0\}$, we let $\mathsf{T}^k(M)/E_k$ mean $\mathsf{T}^k(M)$ itself and $p_k$ the identity function. The function defined by $p(t)_k = p_k(t_k)$ is written
   $$
   p : \mathsf{T}(M) \to \bigoplus_{k \ge 0} \mathsf{T}^k(M)/E_k.
   $$
   - (i) The set $E$ of all $t \in \mathsf{T}(M)$ with $t_k \in E_k$ for all $k$ is an ideal of $\mathsf{T}(M)$. If $G_k$ is a subset generating $E_k$ for each $k$, the two conditions above need only be checked, for all $k$, $l$, for $g \in G_k$ and pure tensors $t \in \mathsf{T}^l(M)$.
   - (ii) On the $R$-module $\bigoplus_{k \ge 0} \mathsf{T}^k(M)/E_k$ there is exactly one $R$-algebra multiplication making $p$ an $R$-algebra homomorphism. The map $p$ is surjective and $\operatorname{Ker} p = E$. The identity is $\iota_0(1)$, the structure map is $\iota_0$, and $\iota_0$ is injective.
   - (iii) If $A$ is an $R$-algebra and $F : \mathsf{T}(M) \to A$ is an $R$-algebra homomorphism sending every element of $E$ to $0$, there is exactly one $R$-algebra homomorphism $\bar{F}$ from the $R$-algebra of (ii) to $A$ with $\bar{F} \circ p = F$.
:::

## 직관

$M$의 원소를 글자로 보고, 순수 텐서 $x_1 \otimes \cdots \otimes x_k$를 길이 $k$인 낱말로 봅시다. 낱말끼리의 곱은 이어 붙이기입니다. 낱말의 $R$-일차결합 전체에 이 곱을 분배법칙으로 넓힌 것이 텐서 대수입니다. 길이가 다른 낱말도 더할 수 있어야 하므로 텐서 거듭제곱을 모두 모아 둡니다. 유한 합만 쓰므로 $0$이 아닌 성분은 유한 개입니다. 곱의 식 $(st)_n = \sum_{i} \mu_{i,n-i}(s_i \otimes t_{n-i})$은 다항식의 곱의 계수를 구하는 식과 같은 모양입니다.

기저 $b_1, \dots, b_n$이 있으면 텐서 대수는 글자가 $n$개이고 글자끼리 교환되지 않는 다항식의 환입니다. 글자가 하나뿐이면 순서가 문제가 되지 않아 보통의 다항식환이 되고, 둘 이상이면 $b_1b_2$와 $b_2b_1$이 다른 낱말이므로 가환이 아닙니다.

(4)의 보편 성질은 이 환에 필요한 규칙 말고는 아무 규칙도 넣지 않았다는 뜻입니다. $M$을 $R$-대수 $A$로 옮기는 준동형이 하나 있으면, 낱말을 $A$에서 실제로 곱한 값으로 보내면 됩니다. 이때 지켜야 할 것은 자리마다 준동형이라는 것뿐이고, 그것은 $A$의 곱셈이 늘 지켜 줍니다. $A$가 가환일 필요는 없지만, $R$의 원소는 $A$의 모든 원소와 교환되어야 합니다. 스칼라 $r$을 낱말의 어느 글자에 곱해도 같기 때문입니다.

## 증명

:::idea
곱셈이 쌍선형사상이라는 것을 먼저 보이면, 환의 법칙은 모두 성분이 하나뿐인 원소에서 확인하면 된다. 거기서 결합법칙은 이어 붙이기의 결합법칙이다. 보편 성질은 각 차수에서 $k$자리 선형사상 $f(x_1) \cdots f(x_k)$를 준동형으로 바꾸고 모은 것이다.
:::

:::hint
$\iota_k(s)$, $\iota_l(t)$, $\iota_m(u)$ 꼴의 원소에서 $(\iota_k(s)\iota_l(t))\iota_m(u)$는 몇 차 성분만 $0$이 아닐 수 있는가? 그 성분은 무엇인가?
:::

:::hint
(5)에서 $x_j \in \operatorname{Ker} \varphi$이면 $\iota_k(x_1 \otimes \cdots \otimes x_k)$는 $\iota_1(x_j)$의 왼쪽과 오른쪽에 $\mathsf{T}(M)$의 원소를 곱한 것이다.
:::

:::proof
**(1)** (i) $\eta$가 환 준동형이고 $\eta(1) = 1$이므로 $ra = \eta(r)a$는 스칼라배의 조건을 만족하고, $r1 = \eta(r)1 = \eta(r)$이다. $(\eta(r)a)a' = \eta(r)(aa')$은 결합법칙이고, $a(\eta(r)a') = (a\eta(r))a' = (\eta(r)a)a'$은 $\eta(r)$이 $a$와 교환된다는 조건이다. 분배법칙과 함께 곱셈은 쌍선형사상이다.

(ii) $\eta(r) = r1$이라 하자. $\eta(r + r') = \eta(r) + \eta(r')$, $\eta(1) = 1$이고, 가정에 의해 $\eta(r)b = (r1)b = r(1b) = rb$, $b\eta(r) = b(r1) = r(b1) = rb$이다. 따라서 $\eta(r)$은 모든 $b$와 교환되고 $\eta(r)\eta(r') = r(r'1) = (rr')1 = \eta(rr')$이다. (i)의 스칼라배 $\eta(r)b$는 $rb$이다.

(iii) $\theta \circ \eta = \eta'$이면 $\theta(ra) = \theta(\eta(r))\theta(a) = \eta'(r)\theta(a) = r\theta(a)$이므로 $\theta$는 $R$-준동형이다. 거꾸로 $\theta$가 $R$-준동형이면 $\theta(\eta(r)) = \theta(r1) = r\theta(1) = r1 = \eta'(r)$이다. 합성은 정의에서 분명하다.

(iv) $A$의 원소의 열의 곱은 [[recursion-theorem|재귀 정리]]에 의해 정해진다. 첫 등식을 $l$에 대한 귀납법으로 보인다. $l = 0$이면 오른쪽 인수가 $1$이다. $l$에서 성립하면
$$
\begin{aligned}
&(a_1 \cdots a_k)(a_{k+1} \cdots a_{k+l+1}) \\
&\quad = (a_1 \cdots a_k)\bigl((a_{k+1} \cdots a_{k+l})a_{k+l+1}\bigr) \\
&\quad = (a_1 \cdots a_{k+l})\,a_{k+l+1} \\
&\quad = a_1 \cdots a_{k+l+1}
\end{aligned}
$$
이다. 첫 등호와 마지막 등호는 곱의 정의이고($l = 0$이거나 $k + l = 0$이면 앞의 곱은 빈 곱 $1$이어서 역시 맞다), 가운데는 결합법칙과 귀납 가정이다. 둘째 등식도 $k$에 대한 귀납법에서 나온다($k = 0$에서는 $\theta(1) = 1$을 쓴다). 첫 등식에 의해 $a_1 \cdots a_k = (a_1 \cdots a_{j-1})\,a_j\,(a_{j+1} \cdots a_k)$이고, (i)에 의해 왼쪽이나 오른쪽에 정해진 원소를 곱하는 함수는 $R$-준동형이므로 마지막 문장이 성립한다.

**(2)** (i) $t_k \ne 0$이거나 $u_k \ne 0$인 $k$는 유한 개이므로 $t + u$와 $rt$에서도 $0$이 아닌 성분은 유한 개이다. 가군의 조건은 성분마다 성립한다. $\iota_k$가 $R$-준동형이고 단사라는 것은 $k$차 성분을 보면 분명하다. $\sum_{k=0}^{K} \iota_k(u_k)$의 $j$차 성분은 $j \le K$이면 $u_j$이고 $j > K$이면 $0$이다. 나머지 두 문장은 여기서 나온다.

(ii) $k > K$인 모든 $k$에서 $t_k = 0$이면 조건을 만족하는 $h$는 $h(t) = \sum_{k=0}^{K} h_k(t_k)$이어야 하므로 많아야 하나이다. 이 합은 $K$를 더 크게 잡아도 $0$만 더해지므로 $t$만으로 정해진다. 이것을 $h(t)$로 정한다. 두 원소에 공통인 $K$를 잡으면 $h$가 $R$-준동형임을 알 수 있고, $h(\iota_k(a)) = h_k(a)$이다.

(iii) $t_k = 0$이면 $\varphi_k(t_k) = 0$이므로 $\varphi(t)$는 $\bigoplus_{k \ge 0} B_k$의 원소이다. $R$-준동형이라는 것과 핵에 관한 말은 성분마다 분명하다. 상의 원소의 $k$차 성분은 $\operatorname{Ran} \varphi_k$에 속한다. 거꾸로 모든 $k$에서 $u_k \in \operatorname{Ran} \varphi_k$이고 $k > K$에서 $u_k = 0$이라 하자. $0 \le k \le K$인 유한 개의 $k$에서 $\varphi_k(t_k) = u_k$인 $t_k$를 잡고([[finite-preimages-lemma|유한 개의 원상 고르기]]의 (1)을 $\bigoplus_{k \ge 0} A_k$의 원소 $\iota_k(t_k)$에 쓴다) $k > K$에서 $t_k = 0$으로 두면 $\varphi(t) = u$이다.

**(3)** (i) $i > K$에서 $s_i = 0$이고 $j > L$에서 $t_j = 0$이라 하자. $n > K + L$이고 $0 \le i \le n$이면 $i > K$이거나 $n - i > L$이므로 $s_i \otimes t_{n-i} = 0$이다. 따라서 $st \in \mathsf{T}(M)$이다. $\otimes$와 $\mu_{i,n-i}$의 성질에 의해 각 성분은 $s$, $t$ 각각에 대해 $R$-준동형이므로 곱셈은 쌍선형사상이다. $\iota_k(s)\iota_l(t)$의 $n$차 성분의 합에서 $0$이 아닐 수 있는 항은 $i = k$이고 $n - i = l$인 것뿐이다. 따라서 $n = k + l$에서 $\mu_{k,l}(s \otimes t)$이고 다른 $n$에서는 $0$이다. (2)의 (i)에 의해 모든 원소는 $\iota_k(s)$ 꼴의 원소의 유한 합이므로 이 등식을 만족하는 쌍선형사상은 하나뿐이다.

(ii) 곱셈이 쌍선형사상이므로 분배법칙이 성립한다. $(st)u$와 $s(tu)$는 세 변수 각각에 대해 $R$-준동형이므로, 세 변수가 $\iota_k(s)$, $\iota_l(t)$, $\iota_m(u)$일 때 같으면 언제나 같다. 이때 (i)에 의해
$$
\begin{aligned}
&\bigl(\iota_k(s)\iota_l(t)\bigr)\iota_m(u) \\
&\quad = \iota_{k+l+m}\bigl(\mu_{k+l,m}(\mu_{k,l}(s \otimes t) \otimes u)\bigr), \\
&\iota_k(s)\bigl(\iota_l(t)\iota_m(u)\bigr) \\
&\quad = \iota_{k+l+m}\bigl(\mu_{k,l+m}(s \otimes \mu_{l,m}(t \otimes u))\bigr)
\end{aligned}
$$
이고, 텐서 거듭제곱의 (2)의 (ii)에 의해 둘은 같다. 같은 항목의 (2)의 (i)에 의해 $\mu_{0,l}(1 \otimes t) = t = \mu_{l,0}(t \otimes 1)$이므로 $\iota_0(1)\iota_l(t) = \iota_l(t) = \iota_l(t)\iota_0(1)$이고, $\iota_0(1)$은 곱셈의 항등원이다. $R$에서 $1 \ne 0$이고 $\iota_0$은 단사이므로 $\iota_0(1) \ne 0$이다. 그러므로 $\mathsf{T}(M)$은 단위원을 갖는 환이고, 곱셈이 쌍선형사상이므로 (1)의 (ii)에 의해 $r$을 $r\iota_0(1) = \iota_0(r)$로 보내는 함수를 구조 사상으로 하는 $R$-대수이다.

(iii) $k$에 대한 귀납법을 쓴다. $k = 0$이면 양쪽이 $\iota_0(1)$이고 $k = 1$이면 분명하다. $k \ge 1$이고 $k$에서 성립하면 $\iota_k(x_1 \otimes \cdots \otimes x_k)\iota_1(x_{k+1}) = \iota_{k+1}(x_1 \otimes \cdots \otimes x_{k+1})$이다. 순수 텐서가 $\mathsf{T}^k(M)$을 생성하므로 (2)의 (i)에서 둘째 문장이 나온다.

**(4)** $\hat{f}$가 있으면 (3)의 (iii)과 (1)의 (iv)에 의해 $\iota_k(x_1 \otimes \cdots \otimes x_k)$에서의 값은 $f(x_1) \cdots f(x_k)$이다. 이런 원소는 $R$-가군 $\mathsf{T}(M)$을 생성하고 (1)의 (iii)에 의해 $\hat{f}$는 $R$-준동형이므로 $\hat{f}$는 많아야 하나이다.

(1)의 (iv)에 의해 $(x_1, \dots, x_k)$를 $f(x_1) \cdots f(x_k)$로 보내는 함수 $M^k \to A$는 $k$자리 선형사상이다. 텐서 거듭제곱의 (1)이 주는 $R$-준동형 $\mathsf{T}^k(M) \to A$를 (2)의 (ii)로 모은 것을 $\hat{f}$라 하자. $\hat{f} \circ \iota_1 = f$이고, $k = 0$에서 $\hat{f}(\iota_0(1))$은 빈 곱 $1$이다. $\hat{f}(st)$와 $\hat{f}(s)\hat{f}(t)$는 $s$, $t$ 각각에 대해 $R$-준동형이다. $s = \iota_k(x_1 \otimes \cdots \otimes x_k)$, $t = \iota_l(y_1 \otimes \cdots \otimes y_l)$이면 둘은 (1)의 (iv)에 의해 모두 $f(x_1) \cdots f(x_k)f(y_1) \cdots f(y_l)$이다. 이런 원소가 $\mathsf{T}(M)$을 생성하므로 $\hat{f}$는 곱을 보존하고, (1)의 (iii)에 의해 $R$-대수 준동형이다.

**(5)** $\iota_1 \circ \varphi : M \to \mathsf{T}(N)$에 (4)를 쓰면 $\mathsf{T}(\varphi)$가 정확히 하나 있고, 이것은 $\iota_k(x_1 \otimes \cdots \otimes x_k)$를 $\iota_1(\varphi(x_1)) \cdots \iota_1(\varphi(x_k)) = \iota_k(\varphi(x_1) \otimes \cdots \otimes \varphi(x_k))$로 보낸다. (2)의 (iii)으로 $\mathsf{T}^k(\varphi)$를 모은 $R$-준동형도 이 원소들에서 같은 값을 가지므로 둘은 같다. 항등함수와 합성에 관한 말은 (4)의 유일성에서 나온다.

$\varphi$가 전사라 하고 $K = \operatorname{Ker} \varphi$라 하자. 텐서 거듭제곱의 (4)의 (iii)과 (2)의 (iii)에 의해 $\mathsf{T}(\varphi)$는 전사이고, 그 핵은 모든 $k$에서 $t_k \in \operatorname{Ker} \mathsf{T}^k(\varphi)$인 $t$ 전체이다. 환 준동형의 핵은 아이디얼이고([[ideal|아이디얼]]의 (5)) $\iota_1(K)$를 포함한다. $J$가 $\iota_1(K)$를 포함하는 $\mathsf{T}(M)$의 아이디얼이라 하자. $ra = \iota_0(r)a$이므로 $J$는 부분가군이다. 어떤 $j$에서 $x_j \in K$이면
$$
\begin{aligned}
&\iota_k(x_1 \otimes \cdots \otimes x_k) \\
&\quad = \bigl(\iota_1(x_1) \cdots \iota_1(x_{j-1})\bigr)\,\iota_1(x_j) \\
&\qquad\quad \bigl(\iota_1(x_{j+1}) \cdots \iota_1(x_k)\bigr) \in J
\end{aligned}
$$
이다. 텐서 거듭제곱의 (4)의 (iii)에 의해 이런 순수 텐서가 $\operatorname{Ker} \mathsf{T}^k(\varphi)$를 생성하므로 모든 $k$에서 $\iota_k(\operatorname{Ker} \mathsf{T}^k(\varphi)) \subseteq J$이고, 핵의 원소는 이런 원소의 유한 합이므로 $J$에 속한다.

**(6)** (i) 텐서 거듭제곱의 (3)에 의해 $k \ge 1$이면 $\mathsf{T}^k(M)$은 영가군이므로 모든 원소가 $\iota_0(t_0)$이다.

(ii) [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 $f(b) = X_1$인 $R$-준동형 $f : M \to R[X_1]$이 정확히 하나 있고, (4)에 의해 진술의 $R$-대수 준동형은 $\hat{f}$ 하나이다. 텐서 거듭제곱의 (3)에 의해 $\mathsf{T}^k(M)$은 모든 자리가 $b$인 순수 텐서 $b \otimes \cdots \otimes b$ 하나를 기저로 가지므로, $\mathsf{T}(M)$의 원소는 $r_0, \dots, r_K \in R$로 $\sum_{k=0}^{K} r_k\, \iota_k(b \otimes \cdots \otimes b)$로 쓰이고 $\hat{f}$는 이것을 $\sum_{k=0}^{K} r_k X_1^k$으로 보낸다. 여러 변수의 다항식환의 (5)에 의해 모든 다항식은 이런 꼴이고 이 합이 $0$이면 모든 $r_k = 0$이므로 $\hat{f}$는 전단사이다. $\hat{f}$는 단사이고 곱을 보존하며 $R[X_1]$은 가환환이므로 $\mathsf{T}(M)$도 가환환이다.

(iii) (3)의 (iii)에 의해 두 곱은 $\iota_2(b_1 \otimes b_2)$와 $\iota_2(b_2 \otimes b_1)$이다. 텐서 거듭제곱의 (3)의 (ii)에 의해 $b_1 \otimes b_2 \ne b_2 \otimes b_1$이고 $\iota_2$는 단사이다.

**(7)** (i) 둘째 문장부터 보인다. $\mu_{k,l}(g \otimes t)$와 $\mu_{l,k}(t \otimes g)$는 $g$, $t$ 각각에 대해 $R$-준동형이고, $G_k$는 $E_k$를, 순수 텐서는 $\mathsf{T}^l(M)$을 생성하며, $E_{k+l}$은 부분가군이다. 따라서 $g \in G_k$와 순수 텐서 $t$에서 두 값이 $E_{k+l}$에 속하면 모든 $g \in E_k$, $t \in \mathsf{T}^l(M)$에서 그렇다.

(2)의 (iii)에 의해 $p$는 전사인 $R$-준동형이고 그 핵은 $E$이다. 따라서 $E$는 부분가군이다. $g \in E$, $t \in \mathsf{T}(M)$이면 $(gt)_n$은 $\mu_{i,n-i}(g_i \otimes t_{n-i}) \in E_n$의 합이고 $(tg)_n$은 $\mu_{i,n-i}(t_i \otimes g_{n-i}) \in E_n$의 합이므로 $gt, tg \in E$이다. 그러므로 $E$는 아이디얼이다.

(ii) $p$가 전사이고 곱을 보존해야 하므로 곱은 $p(s)p(t) = p(st)$이어야 하고, 많아야 하나이다. $p(s) = p(s')$, $p(t) = p(t')$이면 $s - s', t - t' \in E$이고
$$
\begin{aligned}
&st - s't' \\
&\quad = (s - s')t + s'(t - t') \in E
\end{aligned}
$$
이므로 $p(st) = p(s't')$이다. 따라서 이 식으로 곱셈이 정해진다. $p$는 전사인 $R$-준동형이므로, 곱셈이 쌍선형사상이라는 것, 결합법칙, $p(\iota_0(1)) = \iota_0(1)$이 곱셈의 항등원이라는 것은 $\mathsf{T}(M)$의 같은 성질에서 나온다. $E_0 = \{0\}$이므로 $0$차 성분은 $R$이고, $\iota_0$은 (2)의 (i)에 의해 단사이므로 $\iota_0(1) \ne 0$이다. (1)의 (ii)에 의해 이것은 $r$을 $r\iota_0(1) = \iota_0(r)$로 보내는 함수를 구조 사상으로 하는 $R$-대수이다. $p$는 곱과 단위원을 보존하는 $R$-준동형이므로 (1)의 (iii)에 의해 $R$-대수 준동형이다.

(iii) $p(t) = p(t')$이면 $t - t' \in E$이므로 $F(t) = F(t')$이다. $p$가 전사이므로 $\bar{F}(p(t)) = F(t)$인 함수 $\bar{F}$가 정확히 하나 있다. $p$와 $F$가 $R$-대수 준동형이므로 $\bar{F}$도 합, 곱, 단위원, 스칼라배를 보존한다.
:::

## 예시와 반례

:::example[글자가 둘인 텐서 대수의 계산]
$b_1, b_2$가 $M$의 기저일 때 $u = \iota_1(b_1)$, $v = \iota_1(b_2)$로 씁시다. $\mathsf{T}(M)$에서
$$
\begin{aligned}
(u + v)^2 &= u^2 + uv + vu + v^2, \\
(u + v)(u - v) &= u^2 - uv + vu - v^2
\end{aligned}
$$
입니다. $u^2$은 $uu$를 뜻합니다. $uv$와 $vu$는 다르므로 첫 식의 가운데 두 항을 $2uv$로 모을 수 없고, 둘째 식은 $u^2 - v^2$이 아닙니다.
:::

:::example[행렬환으로 가는 준동형]
$R = \mathbb{R}$이고 $A$가 [[ring-examples|환의 예]]의 (5)의 행렬환 $M_2(\mathbb{R})$라 합시다. 구조 사상은 $r$을 $rI_2$로 보내는 것입니다. $M = \mathbb{R}^2$의 표준기저 $e_1, e_2$를 각각
$$
U = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
V = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$
로 보내는 $\mathbb{R}$-준동형을 $f$라 하면, $\hat{f}$는 $\iota_2(e_1 \otimes e_2)$를 $UV = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$로, $\iota_2(e_2 \otimes e_1)$을 $VU = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$로, $\iota_2(e_1 \otimes e_1)$을 $U^2 = 0$으로 보냅니다. 두 곱을 더하면 $I_2$이므로 $\iota_2(e_1 \otimes e_2 + e_2 \otimes e_1) - \iota_0(1)$은 $\hat{f}$의 핵에 속합니다. $\hat{f}$는 차수를 지키지 않습니다. 보편 성질은 $A$에 차수가 있기를 요구하지 않습니다.
:::

:::example[$\mathbb{Z}_m$의 텐서 대수]
$m \ge 2$이고 $\varphi : \mathbb{Z} \to \mathbb{Z}_m$이 표준 준동형이라 합시다. [[integers-modulo-n|법 n의 정수]]를 $\mathbb{Z}$-가군으로 본 것입니다. (6)의 (ii)로 $\mathsf{T}(\mathbb{Z})$를 $\mathbb{Z}[X_1]$로 옮기면 $\iota_1(\operatorname{Ker} \varphi)$는 $mX_1$의 정수배 전체로 옮겨집니다. (5)에 의해 $\mathsf{T}(\mathbb{Z}_m)$은 $\mathbb{Z}[X_1]$을 $mX_1$이 생성한 아이디얼로 나눈 환과 동형입니다. 상수항은 정수이고 나머지 계수는 법 $m$으로만 정해지는 다항식의 환입니다.
:::

:::counterexample[스칼라의 상이 다른 원소와 교환되지 않는 환]
$R = \mathbb{R} \times \mathbb{R}$가 [[direct-product-of-rings|환의 직곱]]이고 $\eta : R \to M_2(\mathbb{R})$가 $(a, b)$를 $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$로 보낸다고 합시다. $\eta$는 $\eta(1) = I_2$인 환 준동형입니다. 위의 $U$에 대하여 $\eta(1, 0)U = U$이지만 $U\eta(1, 0) = 0$이므로 $M_2(\mathbb{R})$는 $\eta$로 $R$-대수가 아닙니다. 이때 $ra = \eta(r)a$로 $R$-가군이 되기는 하지만 곱셈은 쌍선형사상이 아닙니다. $r = (1, 0)$이면 $r(UI_2) = U$이지만 $U(rI_2) = U\eta(1, 0) = 0$이기 때문입니다.
:::

## 확인 질문

:::check[$A$가 가환 $R$-대수이고 $f : M \to A$가 $R$-준동형이면 $\hat{f}$는 $\iota_2(x \otimes y - y \otimes x)$를 어디로 보내는가?]
$f(x)f(y) - f(y)f(x) = 0$으로 보냅니다. 따라서 가환 $R$-대수로 가는 준동형은 $x \otimes y$와 $y \otimes x$를 구별하지 못합니다. $M$에 길이 $2$ 이상인 유한한 기저가 있으면 이런 $\hat{f}$는 단사가 될 수 없습니다.
:::

:::check[$k$차 성분만 모은 $\iota_k(\mathsf{T}^k(M))$은 $\mathsf{T}(M)$의 아이디얼인가?]
$k \ge 0$이 무엇이든 일반적으로 아이디얼이 아닙니다. $x \in M$을 곱하면 차수가 하나 올라가기 때문입니다. $M$에 길이 $n \ge 1$인 기저가 있으면 $\iota_k(b_1 \otimes \cdots \otimes b_1)\iota_1(b_1)$은 $0$이 아닌 $k + 1$차 원소입니다. $k$차 이상의 성분만 갖는 원소 전체는 아이디얼입니다.
:::

---
title: 스칼라의 확대
title_en: Extension of Scalars
aliases: [계수의 확대, 밑환 바꾸기, 가군의 밑 바꾸기, 환을 바꾸는 텐서곱, extension of scalars, base change of a module, change of the base ring, scalar extension]
kind: definition
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "환 준동형 R → S 와 R-가군 M 에서 S-가군 S ⊗ M 을 만든다. S ⊗ M 에서 나가는 S-준동형은 M 에서 나가는 R-준동형과 하나씩 짝지어진다. 자유 가군은 같은 길이의 자유 가군으로, 제시 행렬은 성분을 S 로 옮긴 행렬로 간다. 환을 두 번 바꾸는 것은 한 번에 바꾸는 것과 같고, 텐서곱을 한 뒤에 환을 바꾸어도 결과가 같다."
requires: [integers-modulo-n, complex-field, complex-conjugate, ideal, quotient-ring, ring-homomorphism, module, module-homomorphism, generated-submodule, restriction-of-scalars, quotient-module, direct-sum-of-modules, independence-and-basis-of-modules, matrix-over-a-ring, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, monic-relation-of-an-endomorphism, exact-sequence-of-modules, snake-lemma, finitely-presented-module, module-of-homomorphisms, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules, tensor-product-of-modules-examples, symmetry-and-associativity-of-tensor-product, tensor-product-and-direct-sums, right-exactness-of-tensor-product]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Definition 4.10, p.196; Proposition 4.11, p.197–198; 4장 연습문제 5의 1, p.226"
    checked: original
    note: "출처는 (3)의 보편 성질로 스칼라의 확대를 정의하고, 생성원과 관계식으로 만든 가군이 그 성질을 가짐을 말한 뒤 텐서곱 B ⊗ M 과 동형이라고 적는다. 이 항목은 텐서곱을 정의로 삼는다. Proposition 4.11 의 1c 와 2가 (5)와 (6), 4가 (9), 5가 (10), 8이 (2)의 (iii)에 해당하며, 출처는 이 명제의 증명을 독자에게 맡긴다. 연습문제는 (7)의 (ii)의 S = R/I 인 경우이다. p.198 은 ℤ-가군을 ℚ 로 확대하면 꼬임이 없어져, 동형이 아닌 두 가군에서 차원이 1 인 벡터공간이 똑같이 나올 수 있다고 적는다. 예시 '정수에서 유리수로'에서도 꼬임인 부분이 없어진다."
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Definition 00D1 과 Lemma 00D2, algebra.tex:1868–1903; Base change 절(Section 05G3), Lemma 05G5, algebra.tex:2433–2467"
    checked: original
    note: "앞의 보조정리는 두 환의 스칼라배를 함께 갖는 가군 N 에 대하여 (M ⊗ N) ⊗ P 와 M ⊗ (N ⊗ P) 가 동형이라는 것이고, (8)은 N = S 인 경우이다. 출처는 환 하나일 때의 결합법칙과 같은 사상이라고 증명한다. 여기서는 가운데의 텐서곱이 다른 환 위의 것이므로 양쪽의 준동형을 직접 만든다. Lemma 05G5 의 (1)과 (2)는 유한생성과 유한 표시가 보존된다는 진술이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$와 $S$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $M$, $M'$, $M''$, $N$은 $R$-가군이고 $P$는 $S$-가군이다. $S$-가군은 필요할 때마다 $\eta$를 따라 [[restriction-of-scalars|스칼라를 제한한]] $R$-가군으로 본다. 곧 $r \in R$과 $p \in P$의 스칼라배는 $\eta(r)p$이다. 특히 $S$는 $r$과 $s$의 스칼라배가 $\eta(r)s$인 $R$-가군이다. 준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것이고, 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, $\operatorname{Coker}$는 [[snake-lemma|뱀 보조정리]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, $\operatorname{ModHom}$은 [[module-of-homomorphisms|준동형의 가군]]의 것이다.

**스칼라의 확대.** (1)에 의해 $S \otimes_R M$ 위에는 모든 $s, t \in S$, $x \in M$에서 $s(t \otimes x) = (st) \otimes x$인 $S$-가군 구조가 정확히 하나 있다. 이 $S$-가군 $S \otimes_R M$을 $M$의 $\eta$에 의한 **스칼라의 확대**(extension of scalars)라 한다. $x \in M$에서의 값이 $1 \otimes x$인 함수를 $u_M : M \to S \otimes_R M$으로 쓴다. $R$-준동형 $\varphi : M \to M'$에 대하여 $i_S \otimes \varphi : S \otimes_R M \to S \otimes_R M'$을 $\varphi$의 스칼라의 확대라 한다.

다음이 성립한다.

1. ($S$-가군 구조) 덧셈군 $(S \otimes_R M, +)$ 위의 $S$-가군 구조로서 모든 $s, t \in S$, $x \in M$에서 $s(t \otimes x) = (st) \otimes x$인 것이 정확히 하나 있다. 이것을 $\eta$를 따라 본 $R$-가군은 처음의 $R$-가군 $S \otimes_R M$이다. $u_M$은 $R$-준동형이고, 모든 $s \otimes x = s\,u_M(x)$이므로 $S \otimes_R M$의 모든 원소는 $1 \otimes x$ 꼴의 원소의 $S$-일차결합이다.
2. (준동형의 확대) $\varphi, \varphi_1 : M \to M'$과 $\psi : M' \to M''$이 $R$-준동형이고 $r \in R$이라 하자.
   - (i) $i_S \otimes \varphi$는 $S$-준동형이고, 모든 $x \in M$에서 $1 \otimes x$를 $1 \otimes \varphi(x)$로 보내는 하나뿐인 $S$-준동형 $S \otimes_R M \to S \otimes_R M'$이다.
   - (ii) $i_S \otimes i_M$은 항등함수이고
     $$
     \begin{aligned}
     &i_S \otimes (\psi \circ \varphi) \\
     &\quad = (i_S \otimes \psi) \circ (i_S \otimes \varphi), \\
     &i_S \otimes (r\varphi + \varphi_1) \\
     &\quad = \eta(r)(i_S \otimes \varphi) + i_S \otimes \varphi_1
     \end{aligned}
     $$
     이다. $\varphi$가 동형사상이면 $i_S \otimes \varphi$는 $S$-가군의 동형사상이다.
   - (iii) $\varphi$가 전사이면 $i_S \otimes \varphi$도 전사이다. $M \xrightarrow{\varphi} M' \xrightarrow{\psi} M'' \to 0$이 $R$-가군의 완전열이면
     $$
     \begin{aligned}
     &S \otimes_R M \\
     &\quad \xrightarrow{i_S \otimes \varphi} S \otimes_R M' \\
     &\quad \xrightarrow{i_S \otimes \psi} S \otimes_R M'' \to 0
     \end{aligned}
     $$
     은 $S$-가군의 완전열이다. $\varphi$가 단사여도 $i_S \otimes \varphi$는 단사가 아닐 수 있다.
3. (보편 성질) $P$가 $S$-가군이고 $\varphi : M \to P$가 $R$-준동형이면, 모든 $x \in M$에서 $g(1 \otimes x) = \varphi(x)$, 곧 $g \circ u_M = \varphi$인 $S$-준동형 $g : S \otimes_R M \to P$가 정확히 하나 있고, $g(s \otimes x) = s\,\varphi(x)$이다. $g$를 $g \circ u_M$으로 보내는 함수
   $$
   \begin{aligned}
   &\operatorname{ModHom}_S(S \otimes_R M, P) \\
   &\quad \to \operatorname{ModHom}_R(M, P)
   \end{aligned}
   $$
   는 왼쪽을 $\eta$를 따라 $R$-가군으로 볼 때 $R$-가군의 동형사상이다.
4. (생성원과 유한 직합) $x_1, \dots, x_n$($n \ge 0$)이 $R$-가군 $M$을 생성하면 $1 \otimes x_1, \dots, 1 \otimes x_n$은 $S$-가군 $S \otimes_R M$을 생성한다. 따라서 $M$이 유한생성이면 $S \otimes_R M$도 유한생성 $S$-가군이다. $n \ge 0$이고 $M_1, \dots, M_n$이 $R$-가군의 열이면, $s \otimes x$를 $k$번째 성분이 $s \otimes x_k$인 원소로 보내는 $S$-준동형
   $$
   \begin{aligned}
   &S \otimes_R \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr) \\
   &\quad \to \bigoplus_{k=1}^{n} (S \otimes_R M_k)
   \end{aligned}
   $$
   가 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.
5. (자유 가군과 행렬) $b_1, \dots, b_n$($n \ge 0$)이 $M$의 기저이면 $1 \otimes b_1, \dots, 1 \otimes b_n$은 $S$-가군 $S \otimes_R M$의 기저이다. 특히 $S \otimes_R R^n \cong S^n$이고, $n \ge 1$이면 $s \otimes a$는 $(s\eta(a_1), \dots, s\eta(a_n))$으로 간다. $m$, $n$이 자연수이고 $A \in M_{m \times n}(R)$이면, $(j, k)$ 성분이 $\eta(a_{j,k})$인 [[matrix-over-a-ring|행렬]]을 $\eta(A) \in M_{m \times n}(S)$로 쓴다. $\mathcal{B} = b_1, \dots, b_n$이 $M$의, $\mathcal{C} = c_1, \dots, c_m$이 $M'$의 기저이고 $A$가 $\mathcal{B}$, $\mathcal{C}$에 관한 $\varphi : M \to M'$의 [[matrix-of-homomorphism-of-free-modules|행렬]]이면, $1 \otimes b_1, \dots, 1 \otimes b_n$과 $1 \otimes c_1, \dots, 1 \otimes c_m$에 관한 $i_S \otimes \varphi$의 행렬은 $\eta(A)$이다.
6. (여핵과 제시 행렬) $\varphi : M \to M'$이 $R$-준동형이면, $(1 \otimes x') + \operatorname{Ran}(i_S \otimes \varphi)$를 $1 \otimes (x' + \operatorname{Ran} \varphi)$로 보내는 $S$-준동형
   $$
   \begin{aligned}
   &\operatorname{Coker}(i_S \otimes \varphi) \\
   &\quad \to S \otimes_R \operatorname{Coker} \varphi
   \end{aligned}
   $$
   가 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다. 따라서 $A \in M_{m \times n}(R)$가 $M$의 [[cokernel-of-a-matrix|제시]]이면 $\eta(A)$는 $S$-가군 $S \otimes_R M$의 제시이고, $M$이 [[finitely-presented-module|유한 표시]] $R$-가군이면 $S \otimes_R M$은 유한 표시 $S$-가군이다.
7. ($S = R$와 $S = R/I$)
   - (i) $S = R$이고 $\eta = i_R$이면 $r \otimes x$를 $rx$로 보내는 $R$-동형사상 $R \otimes_R M \to M$이 있다.
   - (ii) $I$가 $R$의 진[[ideal|아이디얼]]이고 $S$가 [[quotient-ring|몫환]] $R/I$, $\eta$가 표준 준동형이면, $(r + I) \otimes x$를 $rx + IM$으로 보내는 $R/I$-준동형 $R/I \otimes_R M \to M/IM$이 정확히 하나 있고, 그것은 $R/I$-가군의 동형사상이다. $M/IM$은 스칼라의 제한의 (4)의 (ii)로 $R/I$-가군으로 본다.
8. ($S$-가군과의 텐서곱) $M \otimes_R P$ 위에는 모든 $s \in S$, $x \in M$, $p \in P$에서 $s(x \otimes p) = x \otimes sp$인 $S$-가군 구조가 정확히 하나 있다. 이 구조에 대하여, $(s \otimes x) \otimes p$를 $x \otimes sp$로 보내는 $S$-준동형
   $$
   (S \otimes_R M) \otimes_S P \to M \otimes_R P
   $$
   가 정확히 하나 있고, 그것은 $S$-가군의 동형사상이며 역함수는 $x \otimes p$를 $(1 \otimes x) \otimes p$로 보낸다. $\varphi : M \to M'$이 $R$-준동형이고 $\theta : P \to P'$이 $S$-준동형이면 이 동형사상들은 $(i_S \otimes \varphi) \otimes \theta$를 $\varphi \otimes \theta$로 옮긴다.
9. (추이) $S'$도 단위원을 갖는 가환환이고 $\eta' : S \to S'$이 $\eta'(1) = 1$인 환 준동형이라 하자. $S'$을 $\eta' \circ \eta$를 따라 $R$-가군으로 보면, $s' \otimes (s \otimes x)$를 $s'\eta'(s) \otimes x$로 보내는 $S'$-준동형
   $$
   S' \otimes_S (S \otimes_R M) \to S' \otimes_R M
   $$
   이 정확히 하나 있고, 그것은 $S'$-가군의 동형사상이다.
10. (텐서곱과 바꾸기) $(s \otimes x) \otimes (t \otimes y)$를 $(st) \otimes (x \otimes y)$로 보내는 $S$-준동형
    $$
    \begin{aligned}
    &(S \otimes_R M) \otimes_S (S \otimes_R N) \\
    &\quad \to S \otimes_R (M \otimes_R N)
    \end{aligned}
    $$
    이 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다.
:::

:::english
Let $R$ and $S$ be commutative rings with identity in the sense of modules, and let $\eta : R \to S$ be a ring homomorphism with $\eta(1) = 1$. Let $M$, $M'$, $M''$, $N$ be $R$-modules and $P$ an $S$-module. Whenever needed, an $S$-module is regarded as the $R$-module obtained by restriction of scalars along $\eta$. That is, the scalar multiple of $p \in P$ by $r \in R$ is $\eta(r)p$. In particular, $S$ is the $R$-module in which the scalar multiple of $s$ by $r$ is $\eta(r)s$. Homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. Exactness is that of exact sequences of modules, $\operatorname{Coker}$ is that of the snake lemma, bases are those of independence and basis of modules, finite generation is that of generated submodules and finitely generated modules, and $\operatorname{ModHom}$ is that of the module of homomorphisms.

**Extension of scalars.** By (1) there is exactly one $S$-module structure on $S \otimes_R M$ with $s(t \otimes x) = (st) \otimes x$ for all $s, t \in S$, $x \in M$. This $S$-module $S \otimes_R M$ is called the **extension of scalars** of $M$ by $\eta$. The function whose value at $x \in M$ is $1 \otimes x$ is written $u_M : M \to S \otimes_R M$. For an $R$-homomorphism $\varphi : M \to M'$, the homomorphism $i_S \otimes \varphi : S \otimes_R M \to S \otimes_R M'$ is called the extension of scalars of $\varphi$.

The following hold.

1. (The $S$-module structure) There is exactly one $S$-module structure on the additive group $(S \otimes_R M, +)$ with $s(t \otimes x) = (st) \otimes x$ for all $s, t \in S$, $x \in M$. Regarded as an $R$-module along $\eta$, it is the original $R$-module $S \otimes_R M$. The function $u_M$ is an $R$-homomorphism, and since $s \otimes x = s\,u_M(x)$ always holds, every element of $S \otimes_R M$ is an $S$-linear combination of elements of the form $1 \otimes x$.
2. (Extension of homomorphisms) Let $\varphi, \varphi_1 : M \to M'$ and $\psi : M' \to M''$ be $R$-homomorphisms and $r \in R$.
   - (i) $i_S \otimes \varphi$ is an $S$-homomorphism, and it is the only $S$-homomorphism $S \otimes_R M \to S \otimes_R M'$ sending $1 \otimes x$ to $1 \otimes \varphi(x)$ for every $x \in M$.
   - (ii) $i_S \otimes i_M$ is the identity function, and
     $$
     \begin{aligned}
     &i_S \otimes (\psi \circ \varphi) \\
     &\quad = (i_S \otimes \psi) \circ (i_S \otimes \varphi), \\
     &i_S \otimes (r\varphi + \varphi_1) \\
     &\quad = \eta(r)(i_S \otimes \varphi) + i_S \otimes \varphi_1.
     \end{aligned}
     $$
     If $\varphi$ is an isomorphism, then $i_S \otimes \varphi$ is an isomorphism of $S$-modules.
   - (iii) If $\varphi$ is surjective, so is $i_S \otimes \varphi$. If $M \xrightarrow{\varphi} M' \xrightarrow{\psi} M'' \to 0$ is an exact sequence of $R$-modules, then
     $$
     \begin{aligned}
     &S \otimes_R M \\
     &\quad \xrightarrow{i_S \otimes \varphi} S \otimes_R M' \\
     &\quad \xrightarrow{i_S \otimes \psi} S \otimes_R M'' \to 0
     \end{aligned}
     $$
     is an exact sequence of $S$-modules. Even if $\varphi$ is injective, $i_S \otimes \varphi$ may fail to be injective.
3. (Universal property) If $P$ is an $S$-module and $\varphi : M \to P$ is an $R$-homomorphism, there is exactly one $S$-homomorphism $g : S \otimes_R M \to P$ with $g(1 \otimes x) = \varphi(x)$ for every $x \in M$, that is, with $g \circ u_M = \varphi$, and $g(s \otimes x) = s\,\varphi(x)$. The function
   $$
   \begin{aligned}
   &\operatorname{ModHom}_S(S \otimes_R M, P) \\
   &\quad \to \operatorname{ModHom}_R(M, P)
   \end{aligned}
   $$
   sending $g$ to $g \circ u_M$ is an isomorphism of $R$-modules when the left side is regarded as an $R$-module along $\eta$.
4. (Generators and finite direct sums) If $x_1, \dots, x_n$ ($n \ge 0$) generate the $R$-module $M$, then $1 \otimes x_1, \dots, 1 \otimes x_n$ generate the $S$-module $S \otimes_R M$. Hence if $M$ is finitely generated, $S \otimes_R M$ is a finitely generated $S$-module. If $n \ge 0$ and $M_1, \dots, M_n$ is a sequence of $R$-modules, there is exactly one $S$-homomorphism
   $$
   \begin{aligned}
   &S \otimes_R \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr) \\
   &\quad \to \bigoplus_{k=1}^{n} (S \otimes_R M_k)
   \end{aligned}
   $$
   sending $s \otimes x$ to the element whose $k$-th component is $s \otimes x_k$, and it is an isomorphism of $S$-modules. Direct sums are those of finite direct sums of modules.
5. (Free modules and matrices) If $b_1, \dots, b_n$ ($n \ge 0$) is a basis of $M$, then $1 \otimes b_1, \dots, 1 \otimes b_n$ is a basis of the $S$-module $S \otimes_R M$. In particular $S \otimes_R R^n \cong S^n$, and for $n \ge 1$ the element $s \otimes a$ goes to $(s\eta(a_1), \dots, s\eta(a_n))$. If $m$, $n$ are natural numbers and $A \in M_{m \times n}(R)$, the matrix whose $(j, k)$ entry is $\eta(a_{j,k})$ is written $\eta(A) \in M_{m \times n}(S)$. If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$, $\mathcal{C} = c_1, \dots, c_m$ is a basis of $M'$, and $A$ is the matrix of $\varphi : M \to M'$ with respect to $\mathcal{B}$, $\mathcal{C}$, then the matrix of $i_S \otimes \varphi$ with respect to $1 \otimes b_1, \dots, 1 \otimes b_n$ and $1 \otimes c_1, \dots, 1 \otimes c_m$ is $\eta(A)$.
6. (Cokernels and presentation matrices) If $\varphi : M \to M'$ is an $R$-homomorphism, there is exactly one $S$-homomorphism
   $$
   \begin{aligned}
   &\operatorname{Coker}(i_S \otimes \varphi) \\
   &\quad \to S \otimes_R \operatorname{Coker} \varphi
   \end{aligned}
   $$
   sending $(1 \otimes x') + \operatorname{Ran}(i_S \otimes \varphi)$ to $1 \otimes (x' + \operatorname{Ran} \varphi)$, and it is an isomorphism of $S$-modules. Hence if $A \in M_{m \times n}(R)$ is a presentation of $M$, then $\eta(A)$ is a presentation of the $S$-module $S \otimes_R M$, and if $M$ is a finitely presented $R$-module, then $S \otimes_R M$ is a finitely presented $S$-module.
7. ($S = R$ and $S = R/I$)
   - (i) If $S = R$ and $\eta = i_R$, there is an $R$-isomorphism $R \otimes_R M \to M$ sending $r \otimes x$ to $rx$.
   - (ii) If $I$ is a proper ideal of $R$, $S$ is the quotient ring $R/I$ and $\eta$ is the canonical homomorphism, there is exactly one $R/I$-homomorphism $R/I \otimes_R M \to M/IM$ sending $(r + I) \otimes x$ to $rx + IM$, and it is an isomorphism of $R/I$-modules. Here $M/IM$ is regarded as an $R/I$-module by (4)(ii) of restriction of scalars.
8. (Tensor products with an $S$-module) There is exactly one $S$-module structure on $M \otimes_R P$ with $s(x \otimes p) = x \otimes sp$ for all $s \in S$, $x \in M$, $p \in P$. For this structure there is exactly one $S$-homomorphism
   $$
   (S \otimes_R M) \otimes_S P \to M \otimes_R P
   $$
   sending $(s \otimes x) \otimes p$ to $x \otimes sp$, it is an isomorphism of $S$-modules, and its inverse sends $x \otimes p$ to $(1 \otimes x) \otimes p$. If $\varphi : M \to M'$ is an $R$-homomorphism and $\theta : P \to P'$ is an $S$-homomorphism, these isomorphisms carry $(i_S \otimes \varphi) \otimes \theta$ to $\varphi \otimes \theta$.
9. (Transitivity) Let $S'$ also be a commutative ring with identity and $\eta' : S \to S'$ a ring homomorphism with $\eta'(1) = 1$. Regarding $S'$ as an $R$-module along $\eta' \circ \eta$, there is exactly one $S'$-homomorphism
   $$
   S' \otimes_S (S \otimes_R M) \to S' \otimes_R M
   $$
   sending $s' \otimes (s \otimes x)$ to $s'\eta'(s) \otimes x$, and it is an isomorphism of $S'$-modules.
10. (Exchange with tensor products) There is exactly one $S$-homomorphism
    $$
    \begin{aligned}
    &(S \otimes_R M) \otimes_S (S \otimes_R N) \\
    &\quad \to S \otimes_R (M \otimes_R N)
    \end{aligned}
    $$
    sending $(s \otimes x) \otimes (t \otimes y)$ to $(st) \otimes (x \otimes y)$, and it is an isomorphism of $S$-modules.
:::

## 직관

정수 계수의 연립방정식을 유리수에서 풀거나 법 $p$로 풀 때, 계수는 그대로 두고 어느 환의 원소로 읽는지만 바꿉니다. 스칼라의 확대는 가군에 대해 같은 일을 합니다. $M$이 생성원과 관계식으로 주어져 있으면, 같은 생성원과 같은 관계식을 두고 계수만 $S$의 원소로 읽은 것이 $S \otimes_R M$입니다. (6)이 이것을 행렬로 말합니다.

텐서곱으로 보면 $s \otimes x$는 "$x$의 $s$배"입니다. $M$에서는 $R$의 원소로만 곱할 수 있었는데, 왼쪽 자리에 $S$를 두어 $S$의 원소로 곱할 수 있게 했습니다. $R$에서 이미 할 수 있던 곱은 $\eta(r) \otimes x = 1 \otimes rx$로 맞추어집니다.

(3)은 이것이 가장 경제적인 방법이라는 말입니다. $M$에서 $S$-가군 $P$로 가는 $R$-준동형은 $S \otimes_R M$에서 나가는 $S$-준동형으로 한 가지로 넓혀집니다. $S$로 곱할 수 있게 하는 것 말고는 아무 관계식도 더하지 않았기 때문입니다.

$M$의 원소가 사라질 수도 있습니다. $\eta(r)$가 $S$에서 가역원이고 $rx = 0$이면 $1 \otimes x = 0$입니다. $\eta(r)(1 \otimes x) = 1 \otimes rx = 0$에 $\eta(r)$의 역원을 곱하면 됩니다. 그래서 $u_M$은 단사가 아닐 수 있습니다.

## 증명

:::idea
$S$의 원소 $s$를 곱하는 함수 $S \to S$는 $R$-준동형이다. 여기에 $i_M$을 텐서곱하면 $S \otimes_R M$ 위의 $s$배가 된다. 나머지 동형사상은 보편 성질 (3)으로 한쪽 방향을, 쌍선형사상으로 반대 방향을 만들고 생성하는 원소에서 합성을 확인한다.
:::

:::hint
(1)에서 $\mu_s = m_s \otimes i_M$이라 두면 $\mu_{s+s'}$과 $\mu_{ss'}$은 무엇인가? $m_s$는 $t$를 $st$로 보내는 함수이다.
:::

:::hint
(5)의 기저는 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)을 $N = S$에 쓰고 자리를 바꾸면 나온다.
:::

:::hint
(8)에서 $p \in P$를 고정하면 $x$를 $x \otimes p$로 보내는 $R$-준동형 $M \to M \otimes_R P$가 있다. 이것에 (3)을 써 보라.
:::

:::proof
**덧셈으로 확인하기.** 아래에서 되풀이해 쓸 사실을 먼저 적는다. 가군의 텐서곱의 (3)에 의해 $S \otimes_R M$의 모든 원소는 $s \otimes x$ 꼴의 원소의 유한 합이다. 따라서 덧셈을 보존하는 두 함수가 모든 $s \otimes x$에서 같으면 둘은 같다. $S$-가군 $L$의 원소 $w = \sum_k s_k \otimes x_k \in S \otimes_R M$, $l \in L$에 대하여 $w \otimes l = \sum_k (s_k \otimes x_k) \otimes l$이므로, $(S \otimes_R M) \otimes_S L$의 모든 원소는 $(s \otimes x) \otimes l$ 꼴의 원소의 유한 합이고 같은 말이 성립한다. 자리를 바꾼 $L \otimes_S (S \otimes_R M)$에서도 같다. 또 덧셈을 보존하는 함수 $f$가 $f(sw) = sf(w)$를 만족하는지는, 두 쪽이 모두 $w$에 대해 덧셈을 보존하므로 이런 원소 $w$에서만 확인하면 된다.

**(1)** $s \in S$에 대하여 $m_s(t) = st$인 함수 $m_s : S \to S$는 $\eta(r)$와 $s$의 곱이 교환되므로 $R$-준동형이다. $\mu_s = m_s \otimes i_M$이라 하면 $\mu_s$는 $S \otimes_R M$의 $R$-자기준동형이고 $\mu_s(t \otimes x) = (st) \otimes x$이다. $m_{s+s'} = m_s + m_{s'}$, $m_{ss'} = m_s \circ m_{s'}$, $m_1 = i_S$이므로 준동형의 텐서곱의 (2)와 (3)에 의해
$$
\begin{aligned}
\mu_{s+s'} &= \mu_s + \mu_{s'}, \\
\mu_{ss'} &= \mu_s \circ \mu_{s'}, \\
\mu_1 &= i_{S \otimes_R M}
\end{aligned}
$$
이다. $sw = \mu_s(w)$로 정하면 이 세 등식과 $\mu_s$가 덧셈을 보존한다는 것이 $S$-가군의 조건이다. $m_{\eta(r)} = r\,i_S$이므로 $\mu_{\eta(r)} = r(i_S \otimes i_M)$은 $r$배이고, $\eta$를 따라 보면 처음의 $R$-가군이다. 조건을 만족하는 $S$-가군 구조에서 $s$배는 덧셈을 보존하고 $t \otimes x$에서의 값이 정해져 있으므로 구조는 하나뿐이다. $u_M$이 $R$-준동형인 것은 가군의 텐서곱의 (2)이고, $s(1 \otimes x) = s \otimes x$이다.

**(2)** (i) $(i_S \otimes \varphi)(s(t \otimes x)) = (st) \otimes \varphi(x) = s(i_S \otimes \varphi)(t \otimes x)$이므로 $i_S \otimes \varphi$는 $S$-준동형이다. $S$-준동형은 $1 \otimes x$ 전체에서의 값으로 정해진다((1)).

(ii) 준동형의 텐서곱의 (2)와 (3)이다. 스칼라 $r$배가 $\eta(r)$배인 것은 (1)이다. $\varphi$가 동형사상이면 $i_S \otimes \varphi$는 준동형의 텐서곱의 (5)의 (ii)에 의해 전단사이고 $S$-준동형이다.

(iii) 전사는 준동형의 텐서곱의 (4)이고, 완전열은 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에서 $S$를 왼쪽 자리에 둔 것이다. 핵과 상이 같은 집합이라는 조건은 $R$-가군으로 보아도 $S$-가군으로 보아도 같다. 단사가 깨지는 예는 $R = \mathbb{Z}$, $S = \mathbb{Z}_2$와 포함 함수 $2\mathbb{Z} \to \mathbb{Z}$이다. [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (1)에 의해 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 단사가 아니고, 자리를 바꾸어도 같다([[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)).

**(3)** $(s, x)$에서의 값이 $s\varphi(x)$인 함수 $S \times M \to P$는 $R$-[[bilinear-map-of-modules|쌍선형사상]]이다. $r \in R$에 대하여 $(\eta(r)s)\varphi(x) = \eta(r)(s\varphi(x)) = s\varphi(rx)$이고 덧셈은 분명하다. 가군의 텐서곱의 (4)에 의해 $g(s \otimes x) = s\varphi(x)$인 $R$-준동형 $g : S \otimes_R M \to P$가 있다. $g(s(t \otimes x)) = st\varphi(x) = sg(t \otimes x)$이므로 $g$는 $S$-준동형이고 $g(1 \otimes x) = \varphi(x)$이다. 하나뿐인 것은 (1)에서 나온다. 따라서 진술의 함수는 전단사이다. $(g + g') \circ u_M = g \circ u_M + g' \circ u_M$이고 $(\eta(r)g) \circ u_M$의 $x$에서의 값은 $\eta(r)g(1 \otimes x)$, 곧 $R$-가군 $P$에서의 $r$배이므로 $R$-준동형이다.

**(4)** $x = \sum_k r_k x_k$이면 $1 \otimes x = \sum_k \eta(r_k)(1 \otimes x_k)$이므로 (1)에서 첫 문장이 나온다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)에 의해 진술의 값을 갖는 $R$-준동형이 정확히 하나 있고 전단사이다. $s \otimes x$ 꼴의 원소에서 $S$의 스칼라배를 보존하므로 $S$-준동형이다. $S$-준동형은 $\eta$를 따라 $R$-준동형이므로 하나뿐이다.

**(5)** 자유 가군의 텐서곱의 (1)에 의해 $(s_1, \dots, s_n)$을 $\sum_k b_k \otimes s_k$로 보내는 함수 $S^n \to M \otimes_R S$는 전단사이다. 자리를 바꾸면 $(s_1, \dots, s_n)$을 $\sum_k s_k \otimes b_k = \sum_k s_k(1 \otimes b_k)$로 보내는 함수 $S^n \to S \otimes_R M$이 전단사이다. 이것은 열 $1 \otimes b_1, \dots, 1 \otimes b_n$의 일차결합 사상이므로 이 열은 기저이다. $M = R^n$, $b_k = e_k$이면 $s \otimes a = \sum_k s \otimes a_ke_k = \sum_k s\eta(a_k)(1 \otimes e_k)$이다. 행렬은
$$
\begin{aligned}
(i_S \otimes \varphi)(1 \otimes b_k) &= 1 \otimes \sum_{j=1}^{m} a_{j,k} c_j \\
&= \sum_{j=1}^{m} \eta(a_{j,k})(1 \otimes c_j)
\end{aligned}
$$
에서 읽는다(자유 가군 사이 준동형의 행렬의 (2)).

**(6)** $\pi : M' \to \operatorname{Coker} \varphi$를 표준 준동형이라 하자. 뱀 보조정리의 (1)의 (iii)에 의해 $M \to M' \to \operatorname{Coker} \varphi \to 0$이 완전하므로 (2)의 (iii)에 의해 $S \otimes_R M \to S \otimes_R M' \to S \otimes_R \operatorname{Coker} \varphi \to 0$도 완전하다. $S$-가군의 이 완전열에 뱀 보조정리의 (1)의 (iii)의 뒷부분을 쓰면, $w + \operatorname{Ran}(i_S \otimes \varphi)$를 $(i_S \otimes \pi)(w)$로 보내는 $S$-동형사상이 있다. $w = 1 \otimes x'$인 류가 여핵을 $S$-가군으로 생성하므로 진술의 조건으로 하나로 정해진다.

$A$가 $M$의 제시이면 $M \cong \operatorname{Coker} T_A$이고 $T_A : R^n \to R^m$이다. (2)의 (ii)와 방금 보인 것에 의해 $S \otimes_R M \cong \operatorname{Coker}(i_S \otimes T_A)$이다. (5)의 동형사상 $S \otimes_R R^n \cong S^n$, $S \otimes_R R^m \cong S^m$은 $i_S \otimes T_A$를 $T_{\eta(A)}$로 옮기므로 $\operatorname{Coker}(i_S \otimes T_A) \cong \operatorname{Coker} \eta(A)$이다. 유한 표시 가군의 (1)의 (iii)에 의해 유한 표시 가군은 그런 $A$를 갖고, 거꾸로 $\eta(A)$가 제시하는 $S$-가군은 유한 표시이다.

**(7)** (i)은 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)이다. (ii) 같은 항목의 (2)에 의해 진술의 값을 갖는 $R$-준동형 $\rho_M$이 정확히 하나 있고 전단사이다. $a \in I$를 $R/I \otimes_R M$이나 $M/IM$의 원소에 곱하면 $0$이므로, 가군 준동형의 (8)의 (ii)에 의해 $\rho_M$은 $R/I$-준동형이다. $R/I \otimes_R M$의 두 $R/I$-가군 구조, 곧 (1)의 것과 스칼라의 제한의 (4)의 (ii)의 것은 $\eta$를 따라 보면 같은 $R$-가군이므로 그 항목의 유일성에 의해 같다. $IM$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이고 $M/IM$은 [[quotient-module|몫가군]]이다.

**(8)** $p$를 $sp$로 보내는 함수 $P \to P$를 $n_s$라 하면 $R$-준동형이다. $\mu_s$ 대신 $i_M \otimes n_s$로 (1)의 논법을 되풀이하면 $s(x \otimes p) = x \otimes sp$인 $S$-가군 구조가 정확히 하나 있고, $\eta$를 따라 보면 처음의 $R$-가군 $M \otimes_R P$이다.

$p \in P$를 고정하면 $x$를 $x \otimes p$로 보내는 함수 $M \to M \otimes_R P$는 $R$-준동형이다. (3)에 의해 $g_p(s \otimes x) = s(x \otimes p) = x \otimes sp$인 $S$-준동형 $g_p : S \otimes_R M \to M \otimes_R P$가 있다. $p, p' \in P$, $t \in S$이면 $tg_p + g_{p'}$과 $g_{tp + p'}$은 $1 \otimes x$에서 모두 $x \otimes (tp + p')$인 $S$-준동형이므로 (1)에 의해 같다. 따라서 $(w, p)$에서의 값이 $g_p(w)$인 함수 $(S \otimes_R M) \times P \to M \otimes_R P$는 $S$-쌍선형사상이고, 진술의 값을 갖는 $S$-준동형 $f : (S \otimes_R M) \otimes_S P \to M \otimes_R P$가 있다. 첫머리의 사실에 의해 하나뿐이다.

거꾸로 $(x, p)$에서의 값이 $(1 \otimes x) \otimes p$인 함수 $M \times P \to (S \otimes_R M) \otimes_S P$는 $R$-쌍선형사상이다. 덧셈은 분명하고
$$
\begin{aligned}
(1 \otimes rx) \otimes p &= \eta(r)(1 \otimes x) \otimes p \\
&= (1 \otimes x) \otimes \eta(r)p
\end{aligned}
$$
이기 때문이다. 그래서 $h(x \otimes p) = (1 \otimes x) \otimes p$인 $R$-준동형 $h$가 있다. $f(h(x \otimes p)) = x \otimes p$이고
$$
\begin{aligned}
h\bigl(f((s \otimes x) \otimes p)\bigr) &= (1 \otimes x) \otimes sp \\
&= s(1 \otimes x) \otimes p \\
&= (s \otimes x) \otimes p
\end{aligned}
$$
이다. 첫머리의 사실에 의해 두 합성은 항등함수이므로 $f$는 전단사인 $S$-준동형, 곧 동형사상이고 $h$가 역함수이다. 마지막 문장은 $(s \otimes x) \otimes p$가 어느 쪽으로 가도 $\varphi(x) \otimes s\theta(p)$가 되는 것이다. $\theta(sp) = s\theta(p)$를 쓴다.

**(9)** $P = S'$을 $\eta'$을 따라 $S$-가군으로 보고 (8)을 쓴다. 두 쪽에서 자리를 바꾸면
$$
\begin{aligned}
&S' \otimes_S (S \otimes_R M) \\
&\quad \to (S \otimes_R M) \otimes_S S' \\
&\quad \to M \otimes_R S' \to S' \otimes_R M
\end{aligned}
$$
이라는 전단사들의 합성을 얻고, 모두 덧셈을 보존한다. $s' \otimes (s \otimes x)$는 차례로 $(s \otimes x) \otimes s'$, $x \otimes \eta'(s)s'$, $s'\eta'(s) \otimes x$로 간다. $t' \in S'$이면 $t's' \otimes (s \otimes x)$는 $t's'\eta'(s) \otimes x$로 가므로 첫머리의 사실에 의해 합성은 $S'$-준동형이고, 하나뿐이다.

**(10)** (8)을 $P = S \otimes_R N$에 쓰면 $(s \otimes x) \otimes (t \otimes y)$를 $x \otimes (st \otimes y)$로 보내는 동형사상 $(S \otimes_R M) \otimes_S (S \otimes_R N) \to M \otimes_R (S \otimes_R N)$을 얻는다. 텐서곱의 교환과 결합의 (1)과 (3)에 의해
$$
\begin{aligned}
&M \otimes_R (S \otimes_R N) \\
&\quad \to (M \otimes_R S) \otimes_R N \\
&\quad \to (S \otimes_R M) \otimes_R N \\
&\quad \to S \otimes_R (M \otimes_R N)
\end{aligned}
$$
이라는 $R$-동형사상들이 있고 합성은 $x \otimes (s \otimes y)$를 $s \otimes (x \otimes y)$로 보낸다. 전체의 합성은 진술의 값을 갖는 전단사이다. $S$의 원소를 $(s \otimes x) \otimes (t \otimes y)$에 곱한 것은 값에 그 원소를 곱한 것으로 가고, 이런 원소의 유한 합이 전체이므로 합성은 $S$-준동형이며 하나뿐이다.
:::

## 예시와 반례

:::example[정수에서 유리수로]
$M$이 $A = \begin{pmatrix} 2 & 0 \\ 0 & 0 \\ 0 & 3 \end{pmatrix}$이 제시하는 $\mathbb{Z}$-가군이면 $M \cong \mathbb{Z}_2 \oplus \mathbb{Z} \oplus \mathbb{Z}_3$입니다. $\mathbb{Q} \otimes_{\mathbb{Z}} M$은 같은 행렬을 유리수 행렬로 본 것이 제시합니다. $2$와 $3$이 $\mathbb{Q}$에서 가역원이므로 첫째와 셋째 생성원은 $0$이 되고 $\mathbb{Q} \otimes_{\mathbb{Z}} M \cong \mathbb{Q}$입니다.
:::

:::example[정수에서 법 $2$로]
같은 $M$에 $\eta : \mathbb{Z} \to \mathbb{Z}_2$, $\eta(a) = [a]$를 쓰면 제시 행렬은 $\begin{pmatrix} [0] & [0] \\ [0] & [0] \\ [0] & [1] \end{pmatrix}$입니다. 셋째 생성원만 $0$이 되므로 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} M \cong \mathbb{Z}_2^2$입니다. $M/2M$을 직접 계산한 것과 맞습니다. $\mathbb{Q}$로 옮기면 한 차원, $\mathbb{Z}_2$로 옮기면 두 차원이 남습니다. [[integers-modulo-n|법 n의 정수]]로 옮길 때와 유리수로 옮길 때 보이는 것이 다릅니다.
:::

:::counterexample[$u_M$이 단사가 아닌 경우]
$\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$($n$은 자연수)은 영가군이므로 $n \ge 2$이면 $u_{\mathbb{Z}_n} : \mathbb{Z}_n \to \mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$은 단사가 아닙니다. 이때 $\eta : \mathbb{Z} \to \mathbb{Q}$는 단사입니다. $\eta$가 단사라는 것만으로는 $u_M$이 단사가 되지 않습니다.
:::

:::counterexample[$S \otimes_R P$는 $P$가 아니다]
$P$가 이미 $S$-가군이면 $S \otimes_R P$가 $P$와 같을 것 같지만 그렇지 않을 수 있습니다. $R = \mathbb{R}$이고 $S = P = \mathbb{C}$, $\eta$가 [[complex-field|실수를 복소수로 옮기는 함수]]이면, $P$는 $\mathbb{R}$ 위에서 길이 $2$인 기저 $1$, $i$를 가지므로 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$는 (5)에 의해 $\mathbb{C}$ 위에서 길이 $2$인 기저를 갖습니다. 차원이 $1$인 $\mathbb{C}$와 동형이 아닙니다. $s \otimes p$를 $sp$로 보내는 $S$-준동형 $S \otimes_R P \to P$는 늘 있고 전사이지만, 이 예에서는 $i \otimes 1 - 1 \otimes i$를 $0$으로 보냅니다.
:::

:::counterexample[$R$-준동형이지만 $S$-준동형이 아닌 것]
(3)에서 $g$가 $S$-준동형이라는 조건을 $R$-준동형으로 바꾸면 하나로 정해지지 않습니다. $M = R = \mathbb{R}$, $S = P = \mathbb{C}$이고 $\varphi$가 실수를 복소수로 옮기는 함수라 합시다. $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{R}$에서 $\mathbb{C}$로 가는 $\mathbb{R}$-준동형 가운데 $z \otimes r$을 $rz$로 보내는 것과 $r\overline{z}$로 보내는 것은 $1 \otimes r$에서 같은 값 $r$을 갖지만 $i \otimes 1$에서의 값은 $i$와 $-i$로 다릅니다. 여기서 $\overline{z}$는 [[complex-conjugate|켤레복소수]]입니다.
:::

## 확인 질문

:::check[$M$이 유한생성이 아닌데 $S \otimes_R M$이 유한생성 $S$-가군일 수 있는가?]
있습니다. $\mathbb{Z}$-가군 $\mathbb{Q}$는 유한생성이 아닙니다. 유한 개의 분수가 생성한 부분가군의 원소는 모두 그 분모들의 곱 $d$를 분모로 쓸 수 있는데 $\frac{1}{2d}$은 그렇지 않기 때문입니다. 그런데 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q} \cong \mathbb{Q}$는 $\mathbb{Q}$ 위에서 원소 하나로 생성됩니다. (4)의 거꾸로는 성립하지 않습니다.
:::

:::check[$A$가 정수 행렬이고 $\mathbb{Q} \otimes_{\mathbb{Z}} \operatorname{Coker} A = 0$이면 $\operatorname{Coker} A = 0$인가?]
아닙니다. $A = \begin{pmatrix} 2 \end{pmatrix}$이면 $\operatorname{Coker} A \cong \mathbb{Z}_2$이지만, $2$가 $\mathbb{Q}$에서 가역원이므로 $\operatorname{Coker} \eta(A) = 0$입니다.
:::

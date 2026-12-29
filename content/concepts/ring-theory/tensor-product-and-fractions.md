---
title: 텐서곱과 분수가군
title_en: Tensor Products and Modules of Fractions
aliases: [분수가군과 텐서곱, 국소화와 텐서곱, 준동형의 가군의 분수가군, 국소화와 Hom, localization and tensor products, localization as extension of scalars, localization of Hom]
kind: theorem
field: ring-theory
msc: ["13B30", "13C05"]
level: undergrad
summary: "분수가군은 분수환으로 스칼라를 확대한 것이다. 그래서 분수환과의 텐서곱은 단사와 완전열을 보존하고, 텐서곱을 하고 분수가군을 만드는 것과 분수가군을 만들고 텐서곱을 하는 것이 같다. 준동형의 가군과 분수가군을 바꾸는 준동형은 나가는 쪽이 유한생성이면 단사, 유한 표시이면 동형사상이다."
requires: [finite-preimages-lemma, integers-modulo-n, maximal-and-prime-ideals, module, module-homomorphism, generated-submodule, restriction-of-scalars, quotient-module, free-module, cokernel-of-a-matrix, exact-sequence-of-modules, finitely-presented-module, ring-of-fractions, module-of-fractions, exactness-of-fractions, module-of-homomorphisms, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-of-modules-examples, extension-of-scalars]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00DK 와 Lemma 00DL, algebra.tex:2087–2148; Lemma 0583, algebra.tex:1513–1575"
    checked: original
    note: "Lemma 00DK 가 (1), Lemma 00DL 이 (3)이다. 출처는 (1)에서 모든 원소가 (1/s) ⊗ m 꼴임을 보여 단사를 확인한다. 여기서는 분수가군의 뻗기 성질로 역함수를 직접 만든다. Lemma 0583 은 M 이 유한 표시일 때 (5)의 준동형이 동형사상이라는 진술이고, 출처는 준동형 가군의 왼쪽 완전성과 분수가군의 완전성으로 증명한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 연습문제 5의 2, p.226; 5장 9절, Proposition 9.2, p.282; Proposition 9.3, p.282–283"
    checked: original
    note: "연습문제가 (1)이다. Proposition 9.2 는 (5)의 (i), Proposition 9.3 은 (5)의 (ii)이며, 뒤의 명제는 환이 정역이고 M 이 유한생성, N 이 꼬임 없는 경우도 함께 말한다. (5)의 (ii)의 증명은 출처처럼 생성원의 상의 분모를 없앤 뒤 관계식을 0 으로 만드는 스칼라를 한 번 더 곱하는 것이고, 출처의 그림 대신 원소로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$, $M''$, $N$, $N'$이 $R$-가군이라 하자. 이 항목에서 $S$는 환이 아니라 $0 \notin S$인 $R$의 곱셈에 닫힌 집합이다. 분수환 $S^{-1}R$과 준동형 $\lambda_S : R \to S^{-1}R$은 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이고, $S^{-1}M$, $S^{-1}\varphi$, $\lambda_M$은 [[module-of-fractions|분수가군]]의 것이다. $S^{-1}R$-가군은 필요할 때마다 $\lambda_S$를 따라 [[restriction-of-scalars|스칼라를 제한한]] $R$-가군으로 본다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. $S^{-1}R \otimes_R M$은 $\lambda_S$에 의한 [[extension-of-scalars|스칼라의 확대]]의 $S^{-1}R$-가군으로 본다. $R$-준동형과 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것이고, 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, $\operatorname{ModHom}$과 $\varphi^*$, $\psi_*$는 [[module-of-homomorphisms|준동형의 가군]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

다음이 성립한다.

1. (분수가군은 스칼라의 확대이다) $\frac{a}{s} \otimes x$를 $\frac{ax}{s}$로 보내는 $S^{-1}R$-준동형
   $$
   \theta_M : S^{-1}R \otimes_R M \to S^{-1}M
   $$
   이 정확히 하나 있고, 그것은 $S^{-1}R$-가군의 동형사상이며 역함수는 $\frac{x}{s}$를 $\frac{1}{s} \otimes x$로 보낸다. 따라서 $S^{-1}R \otimes_R M$의 모든 원소는 $x \in M$, $s \in S$로 $\frac{1}{s} \otimes x$로 쓰이고, $\frac{1}{s} \otimes x = 0$인 것은 정확히 $ux = 0_M$인 $u \in S$가 있을 때이다. $\varphi : M \to M'$이 $R$-준동형이면
   $$
   \theta_{M'} \circ (i_{S^{-1}R} \otimes \varphi) = (S^{-1}\varphi) \circ \theta_M
   $$
   이다.
2. (단사와 완전열의 보존) $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$이 $M$에서 완전한 $R$-가군과 $R$-준동형의 열이면
   $$
   \begin{aligned}
   &S^{-1}R \otimes_R M' \\
   &\quad \xrightarrow{i \otimes \varphi} S^{-1}R \otimes_R M \\
   &\quad \xrightarrow{i \otimes \psi} S^{-1}R \otimes_R M''
   \end{aligned}
   $$
   도 가운데에서 완전하다. 여기서 $i = i_{S^{-1}R}$이다. 특히 $\varphi : M' \to M$이 단사 $R$-준동형이면 $i_{S^{-1}R} \otimes \varphi$도 단사이다.
3. (텐서곱의 분수가군) $\frac{x}{s} \otimes \frac{y}{t}$를 $\frac{x \otimes y}{st}$로 보내는 $S^{-1}R$-준동형
   $$
   \begin{aligned}
   &S^{-1}M \otimes_{S^{-1}R} S^{-1}N \\
   &\quad \to S^{-1}(M \otimes_R N)
   \end{aligned}
   $$
   이 정확히 하나 있고, 그것은 $S^{-1}R$-가군의 동형사상이다. $\varphi : M \to M'$, $\psi : N \to N'$이 $R$-준동형이면 이 동형사상들은 $(S^{-1}\varphi) \otimes (S^{-1}\psi)$를 $S^{-1}(\varphi \otimes \psi)$로 옮긴다. 특히 $P$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이면 $(M \otimes_R N)_P \cong M_P \otimes_{R_P} N_P$이다.
4. ($S^{-1}R$-가군과의 텐서곱) $L$, $L'$이 $S^{-1}R$-가군이라 하자.
   - (i) 모든 $x \in M$, $s \in S$, $l \in L$에서 $\frac{x}{s} \otimes l$을 $x \otimes \frac{1}{s}l$로 보내는 전단사인 $R$-준동형 $S^{-1}M \otimes_{S^{-1}R} L \to M \otimes_R L$이 정확히 하나 있다.
   - (ii) $l \otimes l'$을 $l \otimes l'$으로 보내는 $R$-준동형 $L \otimes_R L' \to L \otimes_{S^{-1}R} L'$이 정확히 하나 있고, 그것은 전단사이다. 특히 $q \otimes l$을 $ql$로 보내는 $S^{-1}R$-준동형 $S^{-1}R \otimes_R L \to L$은 동형사상이다.
5. (준동형의 가군의 분수가군) $\frac{\alpha}{s}$를 $\frac{1}{s}(S^{-1}\alpha)$로 보내는 $S^{-1}R$-준동형
   $$
   \begin{aligned}
   &h_{M,N} : S^{-1}\operatorname{ModHom}_R(M, N) \\
   &\ \to \operatorname{ModHom}_{S^{-1}R}(S^{-1}M, S^{-1}N)
   \end{aligned}
   $$
   이 정확히 하나 있다.
   - (i) $M$이 유한생성이면 $h_{M,N}$은 단사이다.
   - (ii) $M$이 [[finitely-presented-module|유한 표시]]이면 $h_{M,N}$은 동형사상이다. 특히 $P$가 $R$의 소 아이디얼이고 $M$이 유한 표시이면 $\operatorname{ModHom}_R(M, N)_P \cong \operatorname{ModHom}_{R_P}(M_P, N_P)$이다.
   - (iii) (자연성) $\varphi : M' \to M$과 $\psi : N \to N'$이 $R$-준동형이면
     $$
     \begin{aligned}
     &h_{M',N} \circ S^{-1}(\varphi^*) \\
     &\quad = (S^{-1}\varphi)^* \circ h_{M,N}, \\
     &h_{M,N'} \circ S^{-1}(\psi_*) \\
     &\quad = (S^{-1}\psi)_* \circ h_{M,N}
     \end{aligned}
     $$
     이다.
6. ((5)의 가정) $M$이 유한생성이 아니면 $h_{M,N}$은 단사가 아닐 수도 있고 전사가 아닐 수도 있다. $R = \mathbb{Z}$, $S = \mathbb{Z} - \{0\}$일 때 $M = N = \mathbb{Q}/\mathbb{Z}$이면 단사가 아니고, $M = \mathbb{Q}$, $N = \mathbb{Z}$이면 전사가 아니다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $M'$, $M''$, $N$, $N'$ be $R$-modules. In this entry $S$ is not a ring but a multiplicatively closed subset of $R$ with $0 \notin S$. The ring of fractions $S^{-1}R$ and the homomorphism $\lambda_S : R \to S^{-1}R$ are those of multiplicatively closed sets and rings of fractions, and $S^{-1}M$, $S^{-1}\varphi$, $\lambda_M$ are those of modules of fractions. Whenever needed, an $S^{-1}R$-module is regarded as the $R$-module obtained by restriction of scalars along $\lambda_S$. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. $S^{-1}R \otimes_R M$ is regarded as the $S^{-1}R$-module of extension of scalars by $\lambda_S$. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, exactness is that of exact sequences of modules, $\operatorname{ModHom}$ and $\varphi^*$, $\psi_*$ are those of the module of homomorphisms, and finite generation is that of generated submodules and finitely generated modules.

The following hold.

1. (Modules of fractions are extensions of scalars) There is exactly one $S^{-1}R$-homomorphism
   $$
   \theta_M : S^{-1}R \otimes_R M \to S^{-1}M
   $$
   sending $\frac{a}{s} \otimes x$ to $\frac{ax}{s}$, it is an isomorphism of $S^{-1}R$-modules, and its inverse sends $\frac{x}{s}$ to $\frac{1}{s} \otimes x$. Hence every element of $S^{-1}R \otimes_R M$ is written $\frac{1}{s} \otimes x$ with $x \in M$, $s \in S$, and $\frac{1}{s} \otimes x = 0$ if and only if there is $u \in S$ with $ux = 0_M$. If $\varphi : M \to M'$ is an $R$-homomorphism, then
   $$
   \theta_{M'} \circ (i_{S^{-1}R} \otimes \varphi) = (S^{-1}\varphi) \circ \theta_M.
   $$
2. (Preservation of injectivity and exactness) If $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$ is a sequence of $R$-modules and $R$-homomorphisms exact at $M$, then
   $$
   \begin{aligned}
   &S^{-1}R \otimes_R M' \\
   &\quad \xrightarrow{i \otimes \varphi} S^{-1}R \otimes_R M \\
   &\quad \xrightarrow{i \otimes \psi} S^{-1}R \otimes_R M''
   \end{aligned}
   $$
   is also exact in the middle. Here $i = i_{S^{-1}R}$. In particular, if $\varphi : M' \to M$ is an injective $R$-homomorphism, then $i_{S^{-1}R} \otimes \varphi$ is injective.
3. (Fractions of a tensor product) There is exactly one $S^{-1}R$-homomorphism
   $$
   \begin{aligned}
   &S^{-1}M \otimes_{S^{-1}R} S^{-1}N \\
   &\quad \to S^{-1}(M \otimes_R N)
   \end{aligned}
   $$
   sending $\frac{x}{s} \otimes \frac{y}{t}$ to $\frac{x \otimes y}{st}$, and it is an isomorphism of $S^{-1}R$-modules. If $\varphi : M \to M'$ and $\psi : N \to N'$ are $R$-homomorphisms, these isomorphisms carry $(S^{-1}\varphi) \otimes (S^{-1}\psi)$ to $S^{-1}(\varphi \otimes \psi)$. In particular, if $P$ is a prime ideal of $R$, then $(M \otimes_R N)_P \cong M_P \otimes_{R_P} N_P$.
4. (Tensor products with $S^{-1}R$-modules) Let $L$, $L'$ be $S^{-1}R$-modules.
   - (i) There is exactly one bijective $R$-homomorphism $S^{-1}M \otimes_{S^{-1}R} L \to M \otimes_R L$ sending $\frac{x}{s} \otimes l$ to $x \otimes \frac{1}{s}l$ for all $x \in M$, $s \in S$, $l \in L$.
   - (ii) There is exactly one $R$-homomorphism $L \otimes_R L' \to L \otimes_{S^{-1}R} L'$ sending $l \otimes l'$ to $l \otimes l'$, and it is bijective. In particular, the $S^{-1}R$-homomorphism $S^{-1}R \otimes_R L \to L$ sending $q \otimes l$ to $ql$ is an isomorphism.
5. (Fractions of a module of homomorphisms) There is exactly one $S^{-1}R$-homomorphism
   $$
   \begin{aligned}
   &h_{M,N} : S^{-1}\operatorname{ModHom}_R(M, N) \\
   &\ \to \operatorname{ModHom}_{S^{-1}R}(S^{-1}M, S^{-1}N)
   \end{aligned}
   $$
   sending $\frac{\alpha}{s}$ to $\frac{1}{s}(S^{-1}\alpha)$.
   - (i) If $M$ is finitely generated, then $h_{M,N}$ is injective.
   - (ii) If $M$ is finitely presented, then $h_{M,N}$ is an isomorphism. In particular, if $P$ is a prime ideal of $R$ and $M$ is finitely presented, then $\operatorname{ModHom}_R(M, N)_P \cong \operatorname{ModHom}_{R_P}(M_P, N_P)$.
   - (iii) (Naturality) If $\varphi : M' \to M$ and $\psi : N \to N'$ are $R$-homomorphisms, then
     $$
     \begin{aligned}
     &h_{M',N} \circ S^{-1}(\varphi^*) \\
     &\quad = (S^{-1}\varphi)^* \circ h_{M,N}, \\
     &h_{M,N'} \circ S^{-1}(\psi_*) \\
     &\quad = (S^{-1}\psi)_* \circ h_{M,N}.
     \end{aligned}
     $$
6. (The assumptions in (5)) If $M$ is not finitely generated, $h_{M,N}$ may fail to be injective and may fail to be surjective. For $R = \mathbb{Z}$ and $S = \mathbb{Z} - \{0\}$, it is not injective when $M = N = \mathbb{Q}/\mathbb{Z}$, and it is not surjective when $M = \mathbb{Q}$, $N = \mathbb{Z}$.
:::

## 직관

분수가군 $S^{-1}M$은 $M$의 원소를 $S$의 원소로 나눌 수 있게 한 가군입니다. 나누기를 허락하는 것은 분수환 $S^{-1}R$의 원소로 곱할 수 있게 하는 것과 같으므로, 스칼라를 $S^{-1}R$로 확대한 $S^{-1}R \otimes_R M$과 같은 가군이 되어야 합니다. (1)이 그 사실입니다. 분수 $\frac{x}{s}$와 텐서 $\frac{1}{s} \otimes x$는 "$x$를 $s$로 나눈 것"을 적는 두 방법입니다.

두 방법은 잘 보이는 것이 다릅니다. 분수로 쓰면 언제 $0$인지가 분명하고, 완전열이 보존된다는 것도 분수에서 증명되어 있습니다. 텐서로 쓰면 텐서곱의 결합과 교환을 쓸 수 있습니다. (2)는 분수에서 아는 것을 텐서곱으로 옮긴 것이고, (3)은 텐서곱에서 아는 것을 분수로 옮긴 것입니다. 스칼라의 확대는 보통 단사를 깨뜨릴 수 있지만, 분수환으로 확대하는 것은 그렇지 않습니다.

(5)는 준동형에도 분모를 둘 수 있는지를 묻습니다. $M$에 유한 개의 생성원이 있으면 생성원의 상에 나타나는 분모를 모두 곱해 공통 분모 하나로 만들 수 있습니다. 관계식도 유한 개이면 관계식을 지키게 하는 데 필요한 분모까지 한꺼번에 모을 수 있습니다. 생성원이 무한히 많으면 공통 분모가 없을 수 있습니다.

## 증명

:::idea
(1)은 스칼라의 확대의 보편 성질과 분수가군의 뻗기 성질이 서로의 역함수를 준다는 것이다. (2)–(4)는 (1)로 옮긴다. (5)는 생성원과 관계식이 유한 개라는 것을 공통 분모를 잡는 데 쓴다.
:::

:::hint
$M \to S^{-1}M$인 $\lambda_M$에 스칼라의 확대의 보편 성질을, $M \to S^{-1}R \otimes_R M$인 $u_M$에 분수가군의 (3)의 (i)을 써 보라.
:::

:::hint
(4)의 (ii)에서 $q = \frac{a}{s}$이면 $L \otimes_R L'$에서 $ql \otimes l'$과 $l \otimes ql'$은 같은가? $l' = s\bigl(\frac{1}{s}l'\bigr)$로 쓰고 $s$를 옮겨 보라.
:::

:::hint
(5)의 (ii)에서 $g : S^{-1}M \to S^{-1}N$이 주어지면 생성원 $y_j$마다 $g(\frac{y_j}{1}) = \frac{z_j}{s}$이다. $y_j$를 $z_j$로 보내는 준동형이 없을 수도 있다. 무엇을 곱하면 되는가?
:::

:::proof
**(1)** $\lambda_M : M \to S^{-1}M$은 $R$-준동형(분수가군의 (1)의 (v))이므로 스칼라의 확대의 (3)에 의해
$$
\begin{aligned}
\theta_M\Bigl(\frac{a}{s} \otimes x\Bigr) &= \frac{a}{s}\,\lambda_M(x) \\
&= \frac{ax}{s}
\end{aligned}
$$
인 $S^{-1}R$-준동형이 정확히 하나 있다. 한편 $x$를 $1 \otimes x$로 보내는 $R$-준동형 $M \to S^{-1}R \otimes_R M$에 분수가군의 (3)의 (i)을 쓰면 $g(\frac{x}{s}) = \frac{1}{s}(1 \otimes x) = \frac{1}{s} \otimes x$인 $S^{-1}R$-준동형 $g : S^{-1}M \to S^{-1}R \otimes_R M$이 있다. $\theta_M(g(\frac{x}{s})) = \frac{x}{s}$이고
$$
\begin{aligned}
g\Bigl(\theta_M\Bigl(\frac{a}{s} \otimes x\Bigr)\Bigr) &= \frac{1}{s} \otimes ax \\
&= \frac{a}{s} \otimes x
\end{aligned}
$$
이다. $\frac{a}{s} \otimes x$ 꼴의 원소가 $S^{-1}R \otimes_R M$을 생성하므로 $g \circ \theta_M$은 항등함수이다. 따라서 $\theta_M$은 동형사상이고 $g$가 역함수이다. $S^{-1}M$의 모든 원소가 $\frac{x}{s}$ 꼴이고, $\frac{x}{s} = 0$인 것은 정확히 $ux = 0_M$인 $u \in S$가 있을 때(분수가군의 (1)의 (ii))이므로 뒤의 두 말이 나온다. 마지막 등식은 $\frac{a}{s} \otimes x$에서 두 쪽이 모두 $\frac{a\varphi(x)}{s}$이고 두 쪽이 $S^{-1}R$-준동형이므로 성립한다.

**(2)** [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (1)에 의해 $S^{-1}M' \to S^{-1}M \to S^{-1}M''$은 가운데에서 완전하다. (1)의 자연성에 의해 $\theta_{M'}$, $\theta_M$, $\theta_{M''}$은 진술의 열을 이 열로 옮기는 동형사상들이므로, 완전열의 (5)에 의해 진술의 열도 가운데에서 완전하다. $\varphi$가 단사이면 $S^{-1}\varphi$가 단사이고, $i_{S^{-1}R} \otimes \varphi = \theta_M^{-1} \circ (S^{-1}\varphi) \circ \theta_{M'}$도 단사이다.

**(3)** 스칼라의 확대의 (10)과 (1)에 의해 다음 동형사상들이 있다.
$$
\begin{aligned}
&S^{-1}M \otimes_{S^{-1}R} S^{-1}N \\
&\quad \to (S^{-1}R \otimes_R M) \\
&\qquad\quad \otimes_{S^{-1}R} (S^{-1}R \otimes_R N) \\
&\quad \to S^{-1}R \otimes_R (M \otimes_R N) \\
&\quad \to S^{-1}(M \otimes_R N)
\end{aligned}
$$
첫째는 $\theta_M^{-1} \otimes \theta_N^{-1}$, 셋째는 $\theta_{M \otimes_R N}$이다. $\frac{x}{s} \otimes \frac{y}{t}$는 차례로 $(\frac{1}{s} \otimes x) \otimes (\frac{1}{t} \otimes y)$, $\frac{1}{st} \otimes (x \otimes y)$, $\frac{x \otimes y}{st}$로 간다. 순수 텐서에서의 값이 정해졌으므로 하나뿐이다. 자연성은 순수 텐서 $\frac{x}{s} \otimes \frac{y}{t}$가 어느 쪽으로 가도 $\frac{\varphi(x) \otimes \psi(y)}{st}$가 되는 것이다. 마지막 문장은 $S = R - P$인 경우이다.

**(4)** (i) 스칼라의 확대의 (8)에 의해 $(\frac{a}{s} \otimes x) \otimes l$을 $x \otimes \frac{a}{s}l$로 보내는 전단사 $(S^{-1}R \otimes_R M) \otimes_{S^{-1}R} L \to M \otimes_R L$이 있고, 이것은 $R$-준동형이기도 하다. $\theta_M^{-1} \otimes i_L$을 먼저 합성하면 $\frac{x}{s} \otimes l$은 $x \otimes \frac{1}{s}l$로 간다. 이런 순수 텐서가 전체를 생성하므로 하나뿐이다.

(ii) $(l, l')$에서의 값이 $L \otimes_{S^{-1}R} L'$의 $l \otimes l'$인 함수는 $R$-[[bilinear-map-of-modules|쌍선형사상]]이므로 진술의 $R$-준동형 $f$가 정확히 하나 있다. 역함수를 만들기 위해 $L \otimes_R L'$을 스칼라의 확대의 (8)로 $q(l \otimes l') = l \otimes ql'$인 $S^{-1}R$-가군으로 본다. $q = \frac{a}{s}$이면 $L \otimes_R L'$에서
$$
\begin{aligned}
ql \otimes l' &= ql \otimes s\Bigl(\frac{1}{s}l'\Bigr) \\
&= (sq)l \otimes \frac{1}{s}l' \\
&= al \otimes \frac{1}{s}l' \\
&= l \otimes a\Bigl(\frac{1}{s}l'\Bigr) = l \otimes ql'
\end{aligned}
$$
이다. 따라서 $(l, l')$에서의 값이 $L \otimes_R L'$의 $l \otimes l'$인 함수 $L \times L' \to L \otimes_R L'$은 $S^{-1}R$-쌍선형사상이고, $l \otimes l'$을 $l \otimes l'$으로 보내는 준동형 $L \otimes_{S^{-1}R} L' \to L \otimes_R L'$을 준다. 이것과 $f$의 두 합성은 순수 텐서에서 항등함수이므로 $f$는 전단사이다. $S^{-1}R \otimes_R L \to L$은 이것에 $L$을 $L'$의 자리에, $S^{-1}R$을 $L$의 자리에 둔 $f$와 동형사상 $S^{-1}R \otimes_{S^{-1}R} L \to L$(스칼라의 확대의 (7)의 (i))을 합성한 것이고, $q'(q \otimes l) = q'q \otimes l$을 $q'ql$로 보내므로 $S^{-1}R$-준동형이다.

**(5)** $\alpha$를 $S^{-1}\alpha$로 보내는 함수 $\operatorname{ModHom}_R(M, N) \to \operatorname{ModHom}_{S^{-1}R}(S^{-1}M, S^{-1}N)$은, $\frac{x}{t}$에서의 값
$$
\begin{aligned}
\frac{(r\alpha + \beta)(x)}{t} &= \frac{r}{1} \cdot \frac{\alpha(x)}{t} \\
&\quad + \frac{\beta(x)}{t}
\end{aligned}
$$
을 비교하면 $R$-준동형이다. 분수가군의 (3)의 (i)을 이 준동형에 쓰면 $h_{M,N}$이 정확히 하나 있다.

(i) $x_1, \dots, x_n$이 $M$을 생성하고 $h_{M,N}(\frac{\alpha}{s}) = 0$이라 하자. $\frac{1}{s}(S^{-1}\alpha) = 0$이고 $\frac{s}{1}$배를 하면 $S^{-1}\alpha = 0$이다. 모든 $k$에서 $\frac{\alpha(x_k)}{1} = 0$이므로 $u_k\alpha(x_k) = 0$인 $u_k \in S$가 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 이런 열 $u_1, \dots, u_n$이 있다. $u = u_1 \cdots u_n \in S$이면($n = 0$이면 $u = 1$) 모든 $k$에서 $(u\alpha)(x_k) = 0$이므로 $u\alpha = 0$이고, $\frac{\alpha}{s} = 0$이다.

(ii) $M$은 유한생성이므로 (i)에 의해 $h_{M,N}$은 단사이다. $g : S^{-1}M \to S^{-1}N$을 $S^{-1}R$-준동형이라 하자. 유한 표시 가군의 (1)의 (iii)에 의해 자연수 $m$, $n$과 $M$의 제시 $A \in M_{m \times n}(R)$가 있다. [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (3)과 (1)에 의해 $M$을 생성하는 열 $y_1, \dots, y_m$이 있어 모든 $k$에서 $\sum_{j=1}^{m} a_{j,k} y_j = 0$이고, $e_j$의 류를 $y_j$로 보내는 준동형 $\operatorname{Coker} A \to M$은 동형사상이다.

분수가군의 (1)의 (iii)에 의해 모든 $j$에서 $g(\frac{y_j}{1}) = \frac{z_j}{s}$인 $s \in S$와 $z_1, \dots, z_m \in N$이 있다. 각 $k$에서
$$
\begin{aligned}
\frac{1}{s} \sum_{j=1}^{m} \frac{a_{j,k} z_j}{1} &= \sum_{j=1}^{m} \frac{a_{j,k}}{1}\, g\Bigl(\frac{y_j}{1}\Bigr) \\
&= g\Bigl(\frac{\sum_{j=1}^{m} a_{j,k} y_j}{1}\Bigr) = 0
\end{aligned}
$$
이므로 $v_k \sum_{j=1}^{m} a_{j,k} z_j = 0$인 $v_k \in S$가 있다. 유한 개의 존재를 하나의 열로 모으기의 (1)로 이런 열 $v_1, \dots, v_n$을 잡고 $v = v_1 \cdots v_n \in S$라 하자. 모든 $k$에서 $\sum_{j=1}^{m} a_{j,k}(v z_j) = 0$이므로 행렬의 여핵과 제시의 (2)에 의해 모든 $j$에서 $e_j$의 류를 $vz_j$로 보내는 $R$-준동형 $\operatorname{Coker} A \to N$이 있고, 위의 동형사상의 역함수와 합성하면 모든 $j$에서 $\alpha(y_j) = vz_j$인 $R$-준동형 $\alpha : M \to N$을 얻는다. 그러면
$$
\begin{aligned}
h_{M,N}\Bigl(\frac{\alpha}{vs}\Bigr)\Bigl(\frac{y_j}{1}\Bigr) &= \frac{1}{vs} \cdot \frac{vz_j}{1} \\
&= \frac{z_j}{s} = g\Bigl(\frac{y_j}{1}\Bigr)
\end{aligned}
$$
이다. 분수가군의 (4)의 (i)에 의해 $\frac{y_1}{1}, \dots, \frac{y_m}{1}$은 $S^{-1}M$을 생성하므로 [[free-module|자유 가군과 기저의 보편 성질]]의 (3)에 의해 $h_{M,N}(\frac{\alpha}{vs}) = g$이다. 따라서 $h_{M,N}$은 전사이다.

(iii) 분수가군의 (2)의 (i)에 의해 $S^{-1}(\alpha \circ \varphi) = (S^{-1}\alpha) \circ (S^{-1}\varphi)$이고 $S^{-1}(\psi \circ \alpha) = (S^{-1}\psi) \circ (S^{-1}\alpha)$이다. $\frac{1}{s}$배를 하면 두 등식의 $\frac{\alpha}{s}$에서의 값이 된다.

**(6)** $M = N = \mathbb{Q}/\mathbb{Z}$라 하자. [[quotient-module|몫가군]] $\mathbb{Q}/\mathbb{Z}$의 원소 $\frac{a}{b} + \mathbb{Z}$($b \ge 1$)는 $b$배를 하면 $0$이므로 $S^{-1}M$은 영가군이고, $h_{M,N}$의 공역은 영가군이다. 그런데 $\frac{i_M}{1} \ne 0$이다. $u \ne 0$이면 $\frac{1}{2u} + \mathbb{Z}$의 $u$배는 $\frac{1}{2} + \mathbb{Z} \ne 0$이므로 $u\,i_M \ne 0$이기 때문이다. 따라서 $h_{M,N}$은 단사가 아니다.

$M = \mathbb{Q}$, $N = \mathbb{Z}$라 하자. $\alpha : \mathbb{Q} \to \mathbb{Z}$가 준동형이고 $x \in \mathbb{Q}$이면 모든 자연수 $n$에서 $\alpha(x) = n\,\alpha(\frac{x}{n})$은 $n$의 배수이다. $n = \lvert \alpha(x) \rvert + 1$로 두면 $\alpha(x) = 0$이므로 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Q}, \mathbb{Z})$는 영가군이다. 한편 $u \ne 0$이면 $u1 \ne 0$이므로 $S^{-1}\mathbb{Q}$에서 $\frac{1}{1} \ne 0$이고, 포함 함수 $j : \mathbb{Z} \to \mathbb{Q}$에 대하여 $S^{-1}j : S^{-1}\mathbb{Z} \to S^{-1}\mathbb{Q}$는 단사이며, $\frac{a/b}{s} = \frac{a}{bs}$이므로 전사이다. $(S^{-1}j)^{-1} : S^{-1}\mathbb{Q} \to S^{-1}\mathbb{Z}$는 $0$이 아닌 $S^{-1}\mathbb{Z}$-준동형인데 $h_{M,N}$의 정의역은 영가군이므로 $h_{M,N}$은 전사가 아니다.
:::

## 예시와 반례

:::example[$2$로 나누어떨어지지 않는 분모]
$R = \mathbb{Z}$, $P = 2\mathbb{Z}$이면 $R_P$의 분모는 홀수입니다. $R_P \otimes_{\mathbb{Z}} \mathbb{Z}_{12} \cong (\mathbb{Z}_{12})_P$에서 $1 \otimes [x] = 0$인 것은 정확히 $u[x] = [0]$인 홀수 $u$가 있을 때, 곧 $x$가 $4$의 배수일 때입니다. 모든 원소는 $1 \otimes [x]$ 꼴입니다. 예컨대 $\frac{1}{3} \otimes [1] = 1 \otimes [3]$입니다. 두 원소의 $3$배는 $1 \otimes [1]$과 $1 \otimes [9]$이고 그 차 $1 \otimes [8]$이 $0$이며, $\frac{3}{1}$은 $R_P$의 가역원이기 때문입니다. 그래서 $R_P \otimes_{\mathbb{Z}} \mathbb{Z}_{12} \cong \mathbb{Z}_4$입니다. [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_{12}$에서 $3$에 관한 부분이 사라지고 $2$에 관한 부분만 남았습니다.
:::

:::example[$\mathbb{Q}$끼리의 텐서곱]
$S = \mathbb{Z} - \{0\}$이면 $S^{-1}\mathbb{Z}$는 $\mathbb{Q}$이고, (4)의 (ii)에 의해 $\mathbb{Q}$ 위의 벡터공간 $V$, $W$의 텐서곱은 $\mathbb{Z}$ 위에서 하나 $\mathbb{Q}$ 위에서 하나 같습니다. $V = W = \mathbb{Q}$이면 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Q} \cong \mathbb{Q}$이고, [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (2)의 (ii)입니다. $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$와 $\mathbb{C} \otimes_{\mathbb{C}} \mathbb{C}$가 다른 것과 견주어 보면, 환을 분수환으로 바꾸는 일은 특별합니다.
:::

:::counterexample[$\frac{x}{s} \otimes \frac{y}{t} = 0$이어도 $x \otimes y$는 $0$이 아닐 수 있다]
$R = M = N = \mathbb{Z}_6$이고 $S = \{[1], [2], [4]\}$라 합시다. $x = [3]$, $y = [1]$이면 $\frac{[3]}{[1]} = \frac{[2][3]}{[2][1]} = 0$이므로 $\frac{x}{[1]} \otimes \frac{y}{[1]} = 0$입니다. 그러나 $\mathbb{Z}_6 \otimes_{\mathbb{Z}_6} \mathbb{Z}_6 \cong \mathbb{Z}_6$에서 $[3] \otimes [1]$은 $[3] \ne [0]$에 대응하므로 $0$이 아닙니다. (3)에서 알 수 있는 것은 $u(x \otimes y) = 0$인 $u \in S$가 있다는 것뿐이고, 여기서는 $u = [2]$입니다.
:::

## 확인 질문

:::check[(5)의 (ii)의 증명에서 $v$를 곱하지 않고 $y_j$를 $z_j$로 보내면 무엇이 잘못되는가?]
$\sum_j a_{j,k} z_j$가 $S^{-1}N$에서는 $0$이지만 $N$에서는 $0$이 아닐 수 있어서, 그런 준동형 $M \to N$이 없을 수 있습니다. 예컨대 $R = \mathbb{Z}$, $S$가 $3$의 거듭제곱 전체, $M = \mathbb{Z}_2$, $N = \mathbb{Z}_6$이고 $y_1 = [1]$이 $\frac{[1]}{1}$로 간다고 합시다. $2 \cdot [1] = [2]_6$은 $0$이 아니지만 $3$배를 하면 $0$입니다. $z_1 = [1]_6$ 대신 $3z_1 = [3]_6$을 쓰면 $[1]_2$를 $[3]_6$으로 보내는 준동형이 있습니다.
:::

:::check[$M$과 $N$이 $R$-가군이고 $M \otimes_R N = 0$이면 $S^{-1}M \otimes_{S^{-1}R} S^{-1}N = 0$인가?]
그렇습니다. (3)에 의해 $S^{-1}(M \otimes_R N)$과 동형이고 영가군의 분수가군은 영가군입니다. 거꾸로는 성립하지 않습니다. $R = \mathbb{Z}$, $S = \mathbb{Z} - \{0\}$, $M = N = \mathbb{Z}_2$이면 왼쪽은 $\mathbb{Z}_2$이고 오른쪽은 영가군입니다.
:::

---
title: 순환 가군과 유한생성 아벨군의 Tor₁
title_en: Tor₁ of Cyclic Modules and of Finitely Generated Abelian Groups
aliases: [순환 가군의 Tor₁, 유한생성 아벨군의 Tor₁, 유한 아벨군의 꼬임곱, 꼬임 부분가군과 Tor₁, Tor of cyclic modules, Tor of finite abelian groups, Tor and torsion]
kind: theorem
field: ring-theory
msc: ["13D07", "20K25"]
level: undergrad
summary: "R/aR 의 Tor₁ 은 a 를 곱해 0 이 되는 원소들이고, R/I 와 R/J 의 Tor₁ 은 (I ∩ J)/IJ 이다. 유한생성 아벨군에서는 두 꼬임 부분끼리만 남고 순환군마다 최대공약수가 나온다. 정역 D 의 분수체를 D 로 나눈 몫과의 Tor₁ 은 꼬임 부분가군이며, 꼬임곱이라는 이름과 맞는다."
requires: [greatest-common-divisor, bezout-identity, integer-cancellation, integers-modulo-n, integral-domain, ideal, product-of-ideals, polynomial-ring, field-of-fractions, ring-of-fractions, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, torsion-submodule, direct-sum-of-modules, modules-vector-spaces-and-abelian-groups, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, monic-relation-of-an-endomorphism, exact-sequence-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, symmetry-and-associativity-of-tensor-product, tensor-product-and-direct-sums, tensor-product-and-fractions, flat-module, flat-modules-over-special-rings, first-tor-module, six-term-sequence-for-tor]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tor groups and flatness 절(Section 00LY), Remark 00M6, algebra.tex:18701–18710; Lemma 00ML 뒤의 문단, algebra.tex:23812–23817"
    checked: original
    note: "(1)이 00M6 이다. 출처는 M 과 R/I 의 차례로 적었고, 이 항목은 R/I 를 첫째 자리에 둔다. 뒤의 문단은 x 가 R 에서 영인자가 아닐 때 M 과 R/(x) 의 Tor₁ 이 0 인 것과 x 가 M 에서 영인자가 아닌 것이 같다고 적으며, (2)의 둘째 문장에서 나온다. 이 항목은 (2)–(6)을 (1)에서 이끌어 낸다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8장 1절, Theorem 8.1.15 의 2 와 4, 그 뒤의 문장, Example 8.1.7 과 표, p.169"
    checked: original
    note: "ℤ_m 과 아벨군의 Tor 를 m 을 곱하는 준동형의 핵으로 적고, 거기서 ℤ_m 과 ℤ_n 의 Tor 가 최대공약수를 법으로 하는 정수라는 (4)의 (i)을 얻는다. Example 8.1.7 은 직합으로 나누어 유한생성 아벨군의 Tor 를 계산하는 예로 (4)의 (ii)에 해당한다. 표에는 ℤ_m 과 ℤ_n 의 텐서곱과 Tor 가 동형이라는 것도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $I$, $J$가 $R$의 [[ideal|아이디얼]], $a \in R$, $N$이 $R$-가군이라 하자. $I = R$이나 $I = \{0\}$이어도 된다. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $R/I$는 [[quotient-module|몫가군]], $\operatorname{Ann}_R(a) = \{r \in R : ra = 0\}$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이고, $\operatorname{Ann}_R(a)N$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]], $IJ$는 [[product-of-ideals|아이디얼의 곱]]이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고 $\operatorname{Tor}_1^R$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것이다.

1. ($R/I$) $\mu_{I,N} : I \otimes_R N \to N$을 모든 $b \in I$, $y \in N$에서 $b \otimes y$를 $by$로 보내는 $R$-준동형이라 하자. $R$-가군의 동형사상
   $$
   \kappa_N : \operatorname{Tor}_1^R(R/I, N) \to \operatorname{Ker} \mu_{I,N}
   $$
   으로서 $N$에 대해 자연스러운 것이 있다. 곧 $\psi : N \to N_1$이 $R$-준동형이면 $\kappa_{N_1} \circ \operatorname{Tor}_1^R(i_{R/I}, \psi)$는 $(i_I \otimes \psi) \circ \kappa_N$과 같다.
2. ($R/aR$) $\operatorname{Ann}_R(a)N \subseteq \{y \in N : ay = 0_N\}$이고
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R(R/aR, N) \\
   &\ \cong \{y \in N : ay = 0_N\}/\operatorname{Ann}_R(a)N
   \end{aligned}
   $$
   이다. 특히 $ra = 0$인 $r \in R$이 $0$뿐이면 $\operatorname{Tor}_1^R(R/aR, N) \cong \{y \in N : ay = 0_N\}$이다.
3. (두 몫) $\operatorname{Tor}_1^R(R/I, R/J) \cong (I \cap J)/IJ$이다. 특히 $\operatorname{Tor}_1^R(R/I, R/I) \cong I/I^2$이고, $I + J = R$이면 $\operatorname{Tor}_1^R(R/I, R/J)$는 영가군이며 $I \cap J = IJ$이다.
4. (유한생성 아벨군) $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]이고 $\gcd$는 [[greatest-common-divisor|최대공약수]]이다. 아벨군은 $\mathbb{Z}$-가군으로 본다.
   - (i) $m$, $n$이 자연수이고 $d = \gcd(m, n)$이면 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong \mathbb{Z}_d$이다.
   - (ii) $k, l, r, s \ge 0$이고 $d_1, \dots, d_k$와 $e_1, \dots, e_l$이 자연수의 열이며 $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r$, $H \cong \mathbb{Z}_{e_1} \oplus \cdots \oplus \mathbb{Z}_{e_l} \oplus \mathbb{Z}^s$이면
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^{\mathbb{Z}}(G, H) \\
     &\quad \cong \bigoplus_{i=1}^{k} \bigoplus_{j=1}^{l} \mathbb{Z}_{\gcd(d_i, e_j)}
     \end{aligned}
     $$
     이다. 이것은 원소가 $\prod_{i=1}^{k} \prod_{j=1}^{l} \gcd(d_i, e_j)$개인 유한 아벨군이다.
   - (iii) $G$와 $H$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이면
     $$
     \begin{aligned}
     \operatorname{Tor}_1^{\mathbb{Z}}(G, H) &\cong \operatorname{Tor}_1^{\mathbb{Z}}(G_{\mathrm{tor}}, H_{\mathrm{tor}}) \\
     &\cong G_{\mathrm{tor}} \otimes_{\mathbb{Z}} H_{\mathrm{tor}}
     \end{aligned}
     $$
     이다.
5. (꼬임 부분가군) $D$가 [[integral-domain|정역]]이고 $Q = \operatorname{Frac} D$와 $\iota_D : D \to Q$가 [[field-of-fractions|분수체]]의 것이며, $Q$를 $d \in D$와 $z \in Q$의 스칼라배가 $\iota_D(d)z$인 $D$-가군으로 보자. $M$이 $D$-가군이면
   $$
   \operatorname{Tor}_1^D(Q/\iota_D(D), M) \cong M_{\mathrm{tor}}
   $$
   이고 이 동형사상은 $M$에 대해 자연스럽게 잡을 수 있다. $M_{\mathrm{tor}}$는 [[torsion-submodule|꼬임 부분가군]]의 것이다. 따라서 $M$이 꼬임 없는 가군인 것은 정확히 $\operatorname{Tor}_1^D(Q/\iota_D(D), M)$이 영가군일 때이다. 특히 모든 아벨군 $G$에서 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Q}/\mathbb{Z}, G) \cong G_{\mathrm{tor}}$이다.
6. (영인자와 환) $R = \mathbb{Z}_4$이고 $a = [2]$라 하자.
   - (i) $\operatorname{Tor}_1^R(R/aR, R)$은 영가군이지만 $\{y \in R : ay = [0]\}$은 원소가 $2$개이다. 따라서 (2)의 "특히"에서 $a$에 대한 가정을 빼면 거짓이다.
   - (ii) $\operatorname{Tor}_1^R(R/aR, R/aR)$은 원소가 $2$개이다.
   - (iii) $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_4)$는 원소가 $2$개이다. 아벨군으로 $R/aR \cong \mathbb{Z}_2$이고 $R = \mathbb{Z}_4$이므로, 같은 두 아벨군의 $\operatorname{Tor}_1$이라도 어느 환 위의 가군으로 보느냐에 따라 다를 수 있다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, let $I$, $J$ be ideals of $R$, let $a \in R$, and let $N$ be an $R$-module. $I = R$ and $I = \{0\}$ are allowed. $R$-homomorphisms and isomorphisms are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, $R/I$ is a quotient module, $\operatorname{Ann}_R(a) = \{r \in R : ra = 0\}$ is that of cyclic modules and annihilators, $\operatorname{Ann}_R(a)N$ is the product of an ideal and a module, and $IJ$ is the product of ideals. Tensor products are those of the tensor product of modules, and $\operatorname{Tor}_1^R$ is that of the first torsion product Tor₁.

1. ($R/I$) Let $\mu_{I,N} : I \otimes_R N \to N$ be the $R$-homomorphism sending $b \otimes y$ to $by$ for all $b \in I$, $y \in N$. There is an isomorphism of $R$-modules
   $$
   \kappa_N : \operatorname{Tor}_1^R(R/I, N) \to \operatorname{Ker} \mu_{I,N}
   $$
   that is natural in $N$. That is, if $\psi : N \to N_1$ is an $R$-homomorphism, then $\kappa_{N_1} \circ \operatorname{Tor}_1^R(i_{R/I}, \psi)$ equals $(i_I \otimes \psi) \circ \kappa_N$.
2. ($R/aR$) We have $\operatorname{Ann}_R(a)N \subseteq \{y \in N : ay = 0_N\}$ and
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R(R/aR, N) \\
   &\ \cong \{y \in N : ay = 0_N\}/\operatorname{Ann}_R(a)N.
   \end{aligned}
   $$
   In particular, if $0$ is the only $r \in R$ with $ra = 0$, then $\operatorname{Tor}_1^R(R/aR, N) \cong \{y \in N : ay = 0_N\}$.
3. (Two quotients) $\operatorname{Tor}_1^R(R/I, R/J) \cong (I \cap J)/IJ$. In particular $\operatorname{Tor}_1^R(R/I, R/I) \cong I/I^2$, and if $I + J = R$, then $\operatorname{Tor}_1^R(R/I, R/J)$ is a zero module and $I \cap J = IJ$.
4. (Finitely generated abelian groups) $\mathbb{Z}_n$ is the integers modulo $n$ and $\gcd$ is the greatest common divisor. Abelian groups are regarded as $\mathbb{Z}$-modules.
   - (i) If $m$, $n$ are natural numbers and $d = \gcd(m, n)$, then $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong \mathbb{Z}_d$.
   - (ii) If $k, l, r, s \ge 0$, $d_1, \dots, d_k$ and $e_1, \dots, e_l$ are sequences of natural numbers, $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r$ and $H \cong \mathbb{Z}_{e_1} \oplus \cdots \oplus \mathbb{Z}_{e_l} \oplus \mathbb{Z}^s$, then
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^{\mathbb{Z}}(G, H) \\
     &\quad \cong \bigoplus_{i=1}^{k} \bigoplus_{j=1}^{l} \mathbb{Z}_{\gcd(d_i, e_j)}.
     \end{aligned}
     $$
     This is a finite abelian group with $\prod_{i=1}^{k} \prod_{j=1}^{l} \gcd(d_i, e_j)$ elements.
   - (iii) If $G$ and $H$ are finitely generated abelian groups, then
     $$
     \begin{aligned}
     \operatorname{Tor}_1^{\mathbb{Z}}(G, H) &\cong \operatorname{Tor}_1^{\mathbb{Z}}(G_{\mathrm{tor}}, H_{\mathrm{tor}}) \\
     &\cong G_{\mathrm{tor}} \otimes_{\mathbb{Z}} H_{\mathrm{tor}}.
     \end{aligned}
     $$
5. (The torsion submodule) Let $D$ be an integral domain, let $Q = \operatorname{Frac} D$ and $\iota_D : D \to Q$ be those of the field of fractions, and regard $Q$ as a $D$-module in which the scalar multiple of $z \in Q$ by $d \in D$ is $\iota_D(d)z$. If $M$ is a $D$-module, then
   $$
   \operatorname{Tor}_1^D(Q/\iota_D(D), M) \cong M_{\mathrm{tor}},
   $$
   and this isomorphism can be taken to be natural in $M$. $M_{\mathrm{tor}}$ is that of the torsion submodule. Hence $M$ is torsion-free if and only if $\operatorname{Tor}_1^D(Q/\iota_D(D), M)$ is a zero module. In particular $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Q}/\mathbb{Z}, G) \cong G_{\mathrm{tor}}$ for every abelian group $G$.
6. (Zero divisors and the ring) Let $R = \mathbb{Z}_4$ and $a = [2]$.
   - (i) $\operatorname{Tor}_1^R(R/aR, R)$ is a zero module, but $\{y \in R : ay = [0]\}$ has $2$ elements. Hence the "in particular" of (2) is false without the assumption on $a$.
   - (ii) $\operatorname{Tor}_1^R(R/aR, R/aR)$ has $2$ elements.
   - (iii) $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_4)$ has $2$ elements. As abelian groups $R/aR \cong \mathbb{Z}_2$ and $R = \mathbb{Z}_4$, so the $\operatorname{Tor}_1$ of the same two abelian groups can depend on the ring over which they are regarded as modules.
:::

## 직관

정수 $a \ne 0$이 있을 때 $\mathbb{Z}/a\mathbb{Z}$와의 텐서곱은 $N$을 $aN$으로 나눈 몫 $N/aN$입니다. (2)는 $\operatorname{Tor}_1$이 그 짝이라고 말합니다. $N$에서 $a$를 곱하는 준동형을 놓고 보면, 상으로 나눈 것이 텐서곱이고 핵이 $\operatorname{Tor}_1$입니다. $a$를 곱해 $0$이 되는 원소, 곧 $a$가 죽이는 꼬임 원소를 모은 것입니다.

(5)는 이 관찰을 모든 $a$에 대해 한꺼번에 한 것입니다. $\mathbb{Q}/\mathbb{Z}$에는 모든 분모가 들어 있으므로, $\mathbb{Q}/\mathbb{Z}$와의 $\operatorname{Tor}_1$에는 어떤 $a \ne 0$이든 그것이 죽이는 원소가 모두 모입니다. 그것이 꼬임 부분군 $G_{\mathrm{tor}}$입니다. 꼬임곱이라는 이름은 이 사실과 맞습니다.

(3)은 아이디얼의 말로 읽을 수 있습니다. $IJ \subseteq I \cap J$는 늘 성립하지만 등호는 아닐 수 있고, 그 차이가 $\operatorname{Tor}_1^R(R/I, R/J)$입니다. $m$, $n$이 자연수이고 $\mathbb{Z}$에서 $I = m\mathbb{Z}$, $J = n\mathbb{Z}$이면 최소공배수의 배수 전체를 $mn$의 배수 전체로 나눈 몫이고, 크기가 $\gcd(m, n)$입니다.

$R$에 영인자가 있으면 조심해야 합니다. $a$를 곱해 $0$이 되는 원소 가운데 $ra = 0$인 $r$로 $ry$ 꼴이 되는 것과 그런 것들의 합은 $R$ 자신에서 온 것이어서 $\operatorname{Tor}_1$에서는 세지 않습니다. (2)의 분모 $\operatorname{Ann}_R(a)N$이 그것입니다.

## 증명

:::idea
$R/I$의 평탄 표시 $0 \to I \to R \to R/I \to 0$ 하나로 (1)을 얻고, $I \otimes_R N$을 구체적인 몫가군으로 읽어 (2)와 (3)을 얻는다. (4)는 (2)와 유한 직합에서 나온다. (5)는 $Q/\iota_D(D)$의 평탄 표시 $0 \to D \to Q \to Q/\iota_D(D) \to 0$을 쓴다.
:::

:::hint
$aR \cong R/\operatorname{Ann}_R(a)$이다. $aR \otimes_R N$은 어떤 몫가군과 동형인가?
:::

:::hint
$D \otimes_D M \to Q \otimes_D M$에서 $1 \otimes x$가 $0$이 되는 것은 언제인가?
:::

:::proof
**(1)** $k_I : I \to R$가 포함 함수이면 $R$가 평탄하므로([[flat-module|평탄 가군]]의 (3)) $\varepsilon : 0 \to I \xrightarrow{k_I} R \to R/I \to 0$은 $R/I$의 평탄 표시이다([[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (4)의 (i)). $\rho : R \otimes_R N \to N$을 $r \otimes y$를 $ry$로 보내는 동형사상이라 하자([[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)). $\rho \circ (k_I \otimes i_N)$은 $b \otimes y$를 $by$로 보내므로 $\mu_{I,N}$이다. $\rho$가 단사이므로 $\operatorname{Ker} \mu_{I,N} = \operatorname{Ker}(k_I \otimes i_N) = \operatorname{Tor}_\varepsilon(N)$이다. 따라서 $\kappa_N = c_\varepsilon$이 첫째 꼬임곱 Tor₁의 (3)의 (vi)에 의해 동형사상이고, 자연성은 그 항목의 (4)의 (iv)의 둘째 식이다.

**(2)** $A = \operatorname{Ann}_R(a)$라 하자. $r \in A$, $y \in N$이면 $a(ry) = (ra)y = 0_N$이므로, 아이디얼과 가군의 곱을 다룬 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (i)에 의해 $AN \subseteq \{y \in N : ay = 0_N\}$이다. 순환 가군과 소멸 아이디얼의 (3)에 의해 $r + A$를 $ra$로 보내는 동형사상 $\theta : R/A \to aR$가 있다. R/I 와의 텐서곱의 (2)에 의해 $y + AN$을 $(1 + A) \otimes y$로 보내는 동형사상 $N/AN \to R/A \otimes_R N$이 있다. 이것과 동형사상 $\theta \otimes i_N$([[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 (5))을 합성하면 동형사상
$$
\begin{gathered}
g : N/AN \to aR \otimes_R N, \\
g(y + AN) = a \otimes y
\end{gathered}
$$
를 얻는다. $\mu_{aR,N}(g(y + AN)) = ay$이므로 $g$는 $\{y \in N : ay = 0_N\}/AN$을 $\operatorname{Ker} \mu_{aR,N}$ 위로 보낸다. (1)에 의해 진술의 동형을 얻는다. $ra = 0$인 $r$이 $0$뿐이면 $A = \{0\}$이고 $AN = \{0_N\}$이므로 몫가군의 (5)에 의해 "특히"가 나온다.

**(3)** $c_{I,R/J}$([[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1))와 R/I 와의 텐서곱의 (2)의 동형사상 $R/J \otimes_R I \to I/JI$를 합성하면, 모든 $b \in I$에서 $b \otimes (1 + J)$를 $b + IJ$로 보내는 동형사상 $g : I \otimes_R R/J \to I/IJ$를 얻는다. 여기서 $R$-가군 $I$에 대한 $JI$는 자기준동형의 모닉 관계식의 (1)의 (iv)에 의해 아이디얼의 곱 $JI$이고, 아이디얼의 곱의 (4)의 (i)에 의해 $IJ$와 같다. $g$가 전단사이므로 $I \otimes_R R/J$의 모든 원소는 $b \in I$로 $b \otimes (1 + J)$로 쓰이고, $\mu_{I,R/J}(b \otimes (1 + J)) = b + J$이다. 이것이 영원인 것은 정확히 $b \in J$일 때이므로 $g(\operatorname{Ker} \mu_{I,R/J}) = (I \cap J)/IJ$이다. (1)에 의해 첫째 문장이 나온다. $J = I$이면 $I \cap I = I$이다.

$I + J = R$이라 하고 $1 = b + c$인 $b \in I$, $c \in J$를 잡자. $b(R/I)$와 $c(R/J)$는 영원만으로 이루어지므로 첫째 꼬임곱 Tor₁의 (6)에 의해 모든 $t \in \operatorname{Tor}_1^R(R/I, R/J)$에서 $t = bt + ct = 0$이다. 따라서 $(I \cap J)/IJ$도 영가군이고 몫가군의 (2)에 의해 $I \cap J = IJ$이다.

**(4)** (i) 정수 $r$에서 $rm = 0$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)에 의해 $r = 0$이다. 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}/m\mathbb{Z} = \mathbb{Z}_m$이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $m[b] = [mb]$이므로 (2)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong T$이다. 여기서 $T = \{[b]_n \in \mathbb{Z}_n : n \mid mb\}$이고, 첨자는 법을 밝힌 것이다. $m = dm'$, $n = dn'$이라 하자. [[bezout-identity|베주 항등식]]에 의해 $mx + ny = d$인 정수 $x$, $y$가 있고, 양변에서 $d$를 소거하면 $m'x + n'y = 1$이다.

$n \mid mb$이면 $d$를 소거하여 $n' \mid m'b$이고, $b = m'bx + n'by$이므로 $n' \mid b$이다. 거꾸로 $b = n'c$이면 $mb = dm'n'c = nm'c$이므로 $n \mid mb$이다. 따라서 $T = \{[n'c]_n : c \in \mathbb{Z}\}$이고, $c$를 $[n'c]_n$으로 보내는 함수 $\mathbb{Z} \to T$는 전사 $\mathbb{Z}$-준동형이다. $[n'c]_n = [0]_n$인 것은 $dn' \mid n'c$, 곧 $d \mid c$일 때이므로 핵은 $d\mathbb{Z}$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 $\mathbb{Z}_d = \mathbb{Z}/d\mathbb{Z} \cong T$이다.

(ii) 첫째 꼬임곱 Tor₁의 (4)의 (i)에 의해 $G$와 $H$를 오른쪽의 직합으로 바꾸어도 된다. 그 항목의 (5)를 첫째 자리와 둘째 자리에 차례로 쓰면, $\operatorname{Tor}_1^{\mathbb{Z}}(G, H)$는 $G$의 직합 인자 하나와 $H$의 직합 인자 하나의 $\operatorname{Tor}_1^{\mathbb{Z}}$를 모두 직합한 것과 동형이다. $\mathbb{Z}$는 평탄하므로 [[six-term-sequence-for-tor|Tor₁의 완전열과 평탄성]]의 (3)에 의해 한쪽이 $\mathbb{Z}$인 인자는 영가군이고, [[direct-sum-of-modules|가군의 유한 직합]]의 (9)의 (iii)에 의해 영가군인 인자는 빼도 된다. 남은 인자는 (i)에 의해 $\mathbb{Z}_{\gcd(d_i, e_j)}$이고, 성분마다의 동형사상을 모으면(가군의 유한 직합의 (6)) 진술의 동형을 얻는다. 가군의 유한 직합의 (9)의 (i)과 (ii)를 되풀이해 쓰면 이 직합은 모든 $\gcd(d_i, e_j)$를 한 줄로 늘어놓은 열로 만든 순환군들의 직합과 동형이고, [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (1)과 (2)에 의해 그 원소의 개수는 그 수들의 곱이다.

(iii) 유한생성 아벨군의 기본정리의 (1), (3), (6)에 의해 자연수의 열 $d_1, \dots, d_k$와 $r \ge 0$이 있어 $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r$이고 $G_{\mathrm{tor}} \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k}$이다. $H$에서도 $e_1, \dots, e_l$과 $s$를 이렇게 잡는다. (ii)의 오른쪽에는 $r$과 $s$가 나오지 않으므로 $\operatorname{Tor}_1^{\mathbb{Z}}(G, H) \cong \operatorname{Tor}_1^{\mathbb{Z}}(G_{\mathrm{tor}}, H_{\mathrm{tor}})$이다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)를 두 자리에 차례로 쓰고 R/I 와의 텐서곱의 (5)를 쓰면
$$
G_{\mathrm{tor}} \otimes_{\mathbb{Z}} H_{\mathrm{tor}} \cong \bigoplus_{i=1}^{k} \bigoplus_{j=1}^{l} \mathbb{Z}_{\gcd(d_i, e_j)}
$$
이고, 이것은 (ii)의 오른쪽과 같다.

**(5)** $\iota_D$는 단사이고 $\iota_D(dd') = \iota_D(d)\iota_D(d')$이므로 단사 $D$-준동형이다. [[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (5)의 (i)에 의해 $Q$는 평탄한 $D$-가군이다. 따라서
$$
\varepsilon :\ 0 \to D \xrightarrow{\ \iota_D\ } Q \to Q/\iota_D(D) \to 0
$$
은 $Q/\iota_D(D)$의 평탄 표시이고 $\operatorname{Tor}_\varepsilon(M) = \operatorname{Ker}(\iota_D \otimes i_M)$이다. R/I 와의 텐서곱의 (1)에 의해 $x$를 $1 \otimes x$로 보내는 함수 $\tau_M : M \to D \otimes_D M$은 동형사상이다. 모든 $x \in M$에서 $(\iota_D \otimes i_M)(1 \otimes x) = 0$인 것이 정확히 $x \in M_{\mathrm{tor}}$일 때임을 보인다.

$S = D - \{0\}$이라 하자. [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (6)에 의해 $\frac{b}{s}$를 $[(b, s)]$로 보내는 환 동형사상 $\theta : S^{-1}D \to Q$가 있다. $\theta(\frac{d}{1}) = [(d, 1)] = \iota_D(d)$이므로 $\theta$는 $D$-가군의 동형사상이고, $\theta \otimes i_M$도 동형사상이며 $\frac{1}{1} \otimes x$를 $\iota_D(1) \otimes x$로 보낸다. 따라서 $\iota_D(1) \otimes x = 0$인 것은 정확히 $S^{-1}D \otimes_D M$에서 $\frac{1}{1} \otimes x = 0$일 때이고, [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (1)에 의해 이것은 정확히 $ux = 0_M$인 $u \in S$가 있을 때, 곧 $x \in M_{\mathrm{tor}}$일 때이다.

그러므로 $\tau_M$은 $M_{\mathrm{tor}}$를 $\operatorname{Tor}_\varepsilon(M)$ 위로 보내고, $(\tau_M)^{-1} \circ c_\varepsilon$은 $\operatorname{Tor}_1^D(Q/\iota_D(D), M)$에서 $M_{\mathrm{tor}}$로의 동형사상이다. $\psi : M \to M_1$이 $D$-준동형이면 $\tau_{M_1} \circ \psi = (i_D \otimes \psi) \circ \tau_M$이고, 꼬임 부분가군의 (3)의 (i)에 의해 $\psi(M_{\mathrm{tor}}) \subseteq (M_1)_{\mathrm{tor}}$이다. 이것과 첫째 꼬임곱 Tor₁의 (4)의 (iv)의 둘째 식에 의해 이 동형사상은 $\operatorname{Tor}_1^D(i, \psi)$를 $\psi$의 제한으로 옮긴다. 여기서 $i$는 $Q/\iota_D(D)$의 항등함수이다. 마지막 두 문장은 꼬임 없는 가군의 정의와, $D = \mathbb{Z}$로 둔 경우이다. $D = \mathbb{Z}$일 때 $Q$는 $\mathbb{Q}$이다.

**(6)** $aR = \{[0], [2]\}$이다. (i) $R$는 평탄하므로 Tor₁의 완전열과 평탄성의 (3)에 의해 $\operatorname{Tor}_1^R(R/aR, R)$은 영가군이다. $[2]y = [0]$인 $y \in R$은 $[0]$과 $[2]$이다.

(ii) $I = aR$로 두면 아이디얼의 곱의 (3)에 의해 $I^2 = a^2R = \{[0]\}$이므로 (3)에 의해 $\operatorname{Tor}_1^R(R/I, R/I) \cong I/\{[0]\}$이고 원소가 $2$개이다.

(iii) (4)의 (i)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_4) \cong \mathbb{Z}_2$이다. $R/aR$는 원소가 $2$개이고 $[1] + aR$로 생성되며 $2([1] + aR)$은 영원이므로 아벨군으로 $\mathbb{Z}_2$와 동형이다.
:::

## 예시와 반례

:::example[$\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_{12} \oplus \mathbb{Z},\ \mathbb{Z}_{18} \oplus \mathbb{Z}_5)$]
(4)의 (ii)에서 $k = 1$, $d_1 = 12$, $r = 1$, $l = 2$, $e_1 = 18$, $e_2 = 5$, $s = 0$입니다. $\gcd(12, 18) = 6$이고 $\gcd(12, 5) = 1$이므로 $\operatorname{Tor}_1^{\mathbb{Z}}$는 $\mathbb{Z}_6 \oplus \mathbb{Z}_1 \cong \mathbb{Z}_6$입니다. 첫째 군의 $\mathbb{Z}$는 아무 몫도 하지 않습니다. 텐서곱에서는 다릅니다. $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_{18} \cong \mathbb{Z}_{18}$이므로 두 군의 텐서곱에는 $\mathbb{Z}_{18}$이 직합 인자로 나옵니다.
:::

:::example[$\mathbb{Z}_{12}$에서 핵으로 보기]
$m = 8$, $n = 12$이면 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_8, \mathbb{Z}_{12})$는 $\{[b] \in \mathbb{Z}_{12} : 8[b] = [0]\} = \{[0], [3], [6], [9]\}$와 동형입니다. $d = \gcd(8, 12) = 4$이고 $n/d = 3$이므로 증명의 $T = \{[3c] : c \in \mathbb{Z}\}$와 맞습니다. 자리를 바꾸면 $\{[b] \in \mathbb{Z}_8 : 12[b] = [0]\} = \{[0], [2], [4], [6]\}$이고 역시 $\mathbb{Z}_4$와 동형입니다.
:::

:::counterexample[$\operatorname{Tor}_1^R(R/I, R/J)$가 영가군이어도 $I + J = R$은 아닐 수 있다]
$R = \mathbb{Z}[X]$([[polynomial-ring|다항식환]]), $I = X\mathbb{Z}[X]$, $J = 2\mathbb{Z}[X]$라 합시다. $I \cap J$의 원소는 상수항이 $0$이고 계수가 모두 짝수인 다항식이므로 $2Xg$ 꼴입니다. 따라서 $I \cap J = 2X\mathbb{Z}[X] = IJ$이고 (3)에 의해 $\operatorname{Tor}_1^R(R/I, R/J)$는 영가군입니다. 그러나 $I + J$의 원소는 모두 상수항이 짝수이므로 $1 \notin I + J$입니다.
:::

## 확인 질문

:::check[유한 아벨군 $G$에서 $\operatorname{Tor}_1^{\mathbb{Z}}(G, G)$가 영가군이면 $G$는 무엇인가?]
$G$는 영가군입니다. $G$가 영가군이 아니면 유한생성 아벨군의 기본정리의 (3)과 (5)에 의해 $k \ge 1$이고 모든 $d_i \ge 2$인 열로 $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k}$입니다. (4)의 (ii)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(G, G)$는 $\mathbb{Z}_{\gcd(d_1, d_1)} = \mathbb{Z}_{d_1}$을 직합 인자로 가지므로 영가군이 아닙니다.
:::

:::check[$\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Q}/\mathbb{Z}, \mathbb{Q}/\mathbb{Z})$는?]
$\mathbb{Q}/\mathbb{Z}$와 동형입니다. $\mathbb{Q}/\mathbb{Z}$의 원소는 $b \ne 0$인 정수 $a$, $b$로 $\frac{a}{b} + \mathbb{Z}$로 쓰이고, $b$를 곱하면 $a + \mathbb{Z} = \mathbb{Z}$, 곧 영원입니다. 모든 원소가 꼬임 원소이므로 (5)에서 $G_{\mathrm{tor}} = G$입니다. $\mathbb{Q}/\mathbb{Z}$는 유한생성이 아니므로 (4)로는 계산할 수 없습니다.
:::

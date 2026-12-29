---
title: 준동형의 가군
title_en: Module of Homomorphisms
aliases: [준동형 가군, 쌍대 가군, 가군의 쌍대, 이중 쌍대 가군, Hom module, internal hom of modules, dual module, bidual module, ModHom]
kind: definition
field: ring-theory
msc: ["13C05", "15A04"]
level: undergrad
summary: "두 가군 사이의 준동형 전체에 값마다의 덧셈과 스칼라배를 주면 가군이 된다. 앞이나 뒤에 준동형을 합성하는 것이 이 가군들 사이의 준동형임을 보이고, 기저가 있는 가군, 유한 직합, R/I 에서 나가는 준동형을 계산한다. 환으로 가는 준동형의 가군이 쌍대 가군이다."
requires: [bezout-identity, greatest-common-divisor, integers-modulo-n, field, ideal, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, dual-space, dual-map, module, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, independence-and-basis-of-modules, free-module, matrix-of-homomorphism-of-free-modules, modules-vector-spaces-and-abelian-groups, free-module-on-a-set]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Internal Hom 절(Section 0581), algebra.tex:1462–1493"
    checked: original
    note: "출처는 준동형 전체에 값마다의 덧셈과 (xφ)(m) = xφ(m) = φ(xm) 으로 정한 스칼라배를 주고, 앞뒤의 합성이 R-가군의 사상이며 서로 바뀐다는 것을 그림으로 적는다. 이것이 정의와 (1), (2)의 내용이고 출처는 확인을 적지 않는다. 출처의 기호 Hom_R(M, N) 을 이 사이트는 ModHom_R(M, N) 으로 쓴다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "2장 6절, p.61; 5장 2절, p.247, Fact 2.2, p.249"
    checked: original
    note: "p.61 은 준동형의 가군 L_A(M, P) 와 쌍대 가군 L_A(M, A) 를 정하고 쌍대 가군을 M 에 별을 붙여 쓴다. 이 사이트는 체 위의 쌍대공간과 같은 기호 M^∨ 를 쓴다. Fact 2.2 는 유한생성 사영 가군에서 쌍대의 생성원과 이중 쌍대와의 동형을 말하며, (7)은 길이가 유한한 기저가 있는 가군에서만 말한다. p.247 은 쌍대의 원소 α 와 y 가 주는 준동형 x ↦ α(x)y 를 텐서곱에서 나가는 사상 θ_{M,N} 의 값으로 적는다. (7)의 (iv)의 κ(f, y) 가 이 준동형이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.1.1절, p. 160–162, Example 8.1.1, Theorem 8.1.3, Theorem 8.1.4"
    checked: original
    note: "출처는 아벨군에서 말한다. Example 8.1.1 이 (3)의 (i)이고 Theorem 8.1.3 의 1 이 (4), 3 이 (5)의 (i)에서 아이디얼이 mℤ 인 경우이다. (5)의 (ii)와 (iii)의 결과는 p. 161–162 에 적혀 있으며, 출처는 (5)의 (ii)를 최대공약수가 나오는 완전열에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$, $M''$, $N$, $N'$, $N''$이 $R$-가군이라 하자. $R$, $R^n$, $M_{m \times n}(R)$는 그 항목의 (3)의 연산으로 $R$-가군으로 본다. $R$-준동형, 동형사상, 항등함수 $i_M$, 영 준동형은 [[module-homomorphism|가군 준동형]]의 것이고, 직합과 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다.

**준동형의 가군.** $M$에서 $N$으로의 $R$-준동형 전체의 집합을 [[free-module-on-a-set|집합 위의 자유 가군]]에서처럼 $\operatorname{ModHom}_R(M, N)$으로 쓴다. $\alpha, \beta \in \operatorname{ModHom}_R(M, N)$과 $r \in R$에 대하여 $\alpha + \beta$와 $r\alpha$는 모든 $x \in M$에서
$$
\begin{aligned}
(\alpha + \beta)(x) &= \alpha(x) + \beta(x), \\
(r\alpha)(x) &= r\,\alpha(x)
\end{aligned}
$$
인 함수 $M \to N$이다.

**합성이 주는 사상.** $\varphi : M' \to M$과 $\psi : N \to N'$이 $R$-준동형이면, $\alpha$를 $\alpha \circ \varphi$로 보내는 함수를 $\varphi^*$, $\alpha$를 $\psi \circ \alpha$로 보내는 함수를 $\psi_*$로 쓴다. 곧
$$
\begin{aligned}
\varphi^* &: \operatorname{ModHom}_R(M, N) \\
&\qquad \to \operatorname{ModHom}_R(M', N), \\
\psi_* &: \operatorname{ModHom}_R(M, N) \\
&\qquad \to \operatorname{ModHom}_R(M, N')
\end{aligned}
$$
이다. $\varphi^*$에서는 $N$을, $\psi_*$에서는 $M$을 문맥으로 정한다.

**쌍대 가군.** $M^\vee = \operatorname{ModHom}_R(M, R)$를 $M$의 **쌍대 가군**(dual module)이라 하고, $N = R$일 때의 $\varphi^* : M^\vee \to M'^\vee$를 $\varphi^\vee$로, $(\varphi^\vee)^\vee$를 $\varphi^{\vee\vee}$로 쓴다. $x \in M$마다 $f \in M^\vee$에서의 값이 $f(x)$인 함수 $M^\vee \to R$를 $\eta_M(x)$로 쓴다.

다음이 성립한다.

1. (가군) $\alpha + \beta$와 $r\alpha$는 $R$-준동형이고, 이 두 연산으로 $\operatorname{ModHom}_R(M, N)$은 $R$-가군이다. 그 영원은 영 준동형이고, $-\alpha$는 모든 $x$에서 값이 $-\alpha(x)$인 준동형이다. 앞으로 이 집합은 늘 이 연산으로 $R$-가군으로 본다.
2. (합성)
   - (i) $\varphi^*$와 $\psi_*$는 $R$-준동형이고 $\psi_* \circ \varphi^* = \varphi^* \circ \psi_*$이다.
   - (ii) $(i_M)^*$와 $(i_N)_*$는 항등함수이다. $\varphi' : M'' \to M'$과 $\psi' : N' \to N''$이 $R$-준동형이면 $(\varphi \circ \varphi')^* = \varphi'^* \circ \varphi^*$이고 $(\psi' \circ \psi)_* = \psi'_* \circ \psi_*$이다. 따라서 $\varphi$와 $\psi$가 동형사상이면 $\varphi^*$와 $\psi_*$도 동형사상이다.
   - (iii) $\varphi_1, \varphi_2 : M' \to M$과 $\psi_1, \psi_2 : N \to N'$이 $R$-준동형이고 $r \in R$이면 $(r\varphi_1 + \varphi_2)^* = r\varphi_1^* + \varphi_2^*$이고 $(r\psi_1 + \psi_2)_* = r(\psi_1)_* + (\psi_2)_*$이다.
   - (iv) $x \in M$이면 $\alpha$를 $\alpha(x)$로 보내는 함수 $\operatorname{ModHom}_R(M, N) \to N$은 $R$-준동형이다.
3. (기저가 있는 가군에서 나가는 준동형)
   - (i) $\alpha$를 $\alpha(1)$로 보내는 함수 $\operatorname{ModHom}_R(R, N) \to N$은 동형사상이고, 그 역함수는 $y \in N$을 모든 $r$에서 값이 $ry$인 준동형으로 보낸다.
   - (ii) $\mathcal{B} = b_1, \dots, b_n$이 $M$의 길이 $n \ge 0$인 기저이면, $\alpha$를 $k$번째 성분이 $\alpha(b_k)$인 원소로 보내는 함수
     $$
     \begin{aligned}
     E_N &: \operatorname{ModHom}_R(M, N) \\
     &\qquad \to \bigoplus_{k=1}^{n} N
     \end{aligned}
     $$
     은 동형사상이다.
   - (iii) (ii)에서 $\psi : N \to N'$이 $R$-준동형이면, $E_{N'}(\psi_*(\alpha))$의 $k$번째 성분은 $\psi(E_N(\alpha)_k)$이다.
4. (유한 직합) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$과 $N_1, \dots, N_n$이 $R$-가군의 열이라 하자. $\alpha$를 $k$번째 성분이 $\alpha \circ \iota_k$인 원소로 보내는 함수와, $\alpha$를 $k$번째 성분이 $\operatorname{pr}_k \circ \alpha$인 원소로 보내는 함수
   $$
   \begin{aligned}
   &\operatorname{ModHom}_R\Bigl(\bigoplus_{k=1}^{n} M_k, N\Bigr) \\
   &\qquad \to \bigoplus_{k=1}^{n} \operatorname{ModHom}_R(M_k, N), \\
   &\operatorname{ModHom}_R\Bigl(M, \bigoplus_{k=1}^{n} N_k\Bigr) \\
   &\qquad \to \bigoplus_{k=1}^{n} \operatorname{ModHom}_R(M, N_k)
   \end{aligned}
   $$
   은 둘 다 동형사상이다.
5. ($R/I$에서 나가는 준동형)
   - (i) $I$가 $R$의 [[ideal|아이디얼]]이고 $R/I$가 [[quotient-module|몫가군]]의 (6)의 $R$-가군이면, $\alpha$를 $\alpha(1 + I)$로 보내는 함수 $\operatorname{ModHom}_R(R/I, N) \to N$은 단사인 $R$-준동형이고, 그 상은 모든 $a \in I$에서 $ax = 0$인 $x \in N$ 전체이다.
   - (ii) $m$, $n$이 자연수이고 $d = \gcd(m, n)$이 그 [[greatest-common-divisor|최대공약수]]이면, [[integers-modulo-n|법 n의 정수]]의 $\mathbb{Z}_m$, $\mathbb{Z}_n$, $\mathbb{Z}_d$를 $\mathbb{Z}$-가군으로 볼 때 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong \mathbb{Z}_d$이다.
   - (iii) $m$이 자연수이면 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z})$는 영가군이다. 따라서 $\mathbb{Z}$-가군 $\mathbb{Z}_m$의 쌍대 가군은 영가군이다.
6. (행렬) $m$, $n$이 자연수이면, $A$를 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 $T_A$로 보내는 함수 $M_{m \times n}(R) \to \operatorname{ModHom}_R(R^n, R^m)$은 동형사상이다.
7. (쌍대 가군)
   - (i) $\mathcal{B} = b_1, \dots, b_n$이 $M$의 길이 $n \ge 0$인 기저이면, 모든 $k$에서 $b_k^\vee(b_k) = 1$이고 $j \ne k$인 모든 $j$에서 $b_k^\vee(b_j) = 0$인 열 $b_1^\vee, \dots, b_n^\vee$가 $M^\vee$에 정확히 하나 있다. 이것은 $M^\vee$의 기저이고 $\mathcal{B}$의 **쌍대기저**(dual basis)라 하며 $\mathcal{B}^\vee$로 쓴다. 모든 $x \in M$, $f \in M^\vee$에서
     $$
     \begin{aligned}
     x &= \sum_{k=1}^{n} b_k^\vee(x)\,b_k, \\
     f &= \sum_{k=1}^{n} f(b_k)\,b_k^\vee
     \end{aligned}
     $$
     이다.
   - (ii) $m$, $n$이 자연수이고 $\mathcal{B}$가 $M$의 길이 $n$인 기저, $\mathcal{C}$가 $N$의 길이 $m$인 기저이며 $\varphi : M \to N$이 $R$-준동형이면, $\varphi^\vee : N^\vee \to M^\vee$의 행렬은 $[\varphi^\vee]_{\mathcal{B}^\vee \mathcal{C}^\vee} = ([\varphi]_{\mathcal{C}\mathcal{B}})^T$이다.
   - (iii) $\eta_M(x) \in M^{\vee\vee} = (M^\vee)^\vee$이고 $\eta_M : M \to M^{\vee\vee}$는 $R$-준동형이다. $\varphi : M \to N$이 $R$-준동형이면 $\eta_N \circ \varphi = \varphi^{\vee\vee} \circ \eta_M$이다. $M$에 길이가 유한한 기저가 있으면 $\eta_M$은 동형사상이다.
   - (iv) $f \in M^\vee$, $y \in N$이면 $x$를 $f(x)\,y$로 보내는 함수 $M \to N$은 $R$-준동형이다. 이 준동형을 $\kappa(f, y)$로 쓰면 $\kappa(rf + f', y) = r\kappa(f, y) + \kappa(f', y)$이고 $\kappa(f, ry + y') = r\kappa(f, y) + \kappa(f, y')$이다. (i)의 $\mathcal{B}$가 있으면 모든 $\alpha \in \operatorname{ModHom}_R(M, N)$에서 $\alpha = \sum_{k=1}^{n} \kappa(b_k^\vee, \alpha(b_k))$이다.
8. (체의 경우) $R$가 [[field|체]] $F$이고 $M$, $N$을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$ 위의 벡터공간으로 보면, $\operatorname{ModHom}_F(M, N)$과 그 두 연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $L(M, N)$과 그 두 연산과 같다. $M^\vee$와 $\eta_M$은 [[dual-space|쌍대공간과 쌍대기저]]의 것과 같고, $\varphi^\vee$는 [[dual-map|쌍대사상]]의 것과 같다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules, and let $M$, $M'$, $M''$, $N$, $N'$, $N''$ be $R$-modules. $R$, $R^n$ and $M_{m \times n}(R)$ are regarded as $R$-modules with the operations of (3) of that entry. $R$-homomorphisms, isomorphisms, the identity function $i_M$ and the zero homomorphism are those of the entry on module homomorphisms; direct sums, the inclusions $\iota_k$ and the projections $\operatorname{pr}_k$ are those of the entry on finite direct sums; bases are those of the entry on independence and bases.

**The module of homomorphisms.** As in the entry on the free module on a set, the set of all $R$-homomorphisms from $M$ to $N$ is written $\operatorname{ModHom}_R(M, N)$. For $\alpha, \beta \in \operatorname{ModHom}_R(M, N)$ and $r \in R$, $\alpha + \beta$ and $r\alpha$ are the functions $M \to N$ with
$$
\begin{aligned}
(\alpha + \beta)(x) &= \alpha(x) + \beta(x), \\
(r\alpha)(x) &= r\,\alpha(x)
\end{aligned}
$$
for all $x \in M$.

**Maps given by composition.** If $\varphi : M' \to M$ and $\psi : N \to N'$ are $R$-homomorphisms, the function sending $\alpha$ to $\alpha \circ \varphi$ is written $\varphi^*$, and the function sending $\alpha$ to $\psi \circ \alpha$ is written $\psi_*$. That is,
$$
\begin{aligned}
\varphi^* &: \operatorname{ModHom}_R(M, N) \\
&\qquad \to \operatorname{ModHom}_R(M', N), \\
\psi_* &: \operatorname{ModHom}_R(M, N) \\
&\qquad \to \operatorname{ModHom}_R(M, N').
\end{aligned}
$$
The module $N$ in $\varphi^*$ and the module $M$ in $\psi_*$ are determined by the context.

**Dual modules.** $M^\vee = \operatorname{ModHom}_R(M, R)$ is called the **dual module** of $M$, and the map $\varphi^* : M^\vee \to M'^\vee$ for $N = R$ is written $\varphi^\vee$, and $(\varphi^\vee)^\vee$ is written $\varphi^{\vee\vee}$. For each $x \in M$, the function $M^\vee \to R$ with value $f(x)$ at $f \in M^\vee$ is written $\eta_M(x)$.

The following hold.

1. (Module) $\alpha + \beta$ and $r\alpha$ are $R$-homomorphisms, and with these two operations $\operatorname{ModHom}_R(M, N)$ is an $R$-module. Its zero is the zero homomorphism, and $-\alpha$ is the homomorphism with value $-\alpha(x)$ at every $x$. From now on this set is always regarded as an $R$-module with these operations.
2. (Composition)
   - (i) $\varphi^*$ and $\psi_*$ are $R$-homomorphisms, and $\psi_* \circ \varphi^* = \varphi^* \circ \psi_*$.
   - (ii) $(i_M)^*$ and $(i_N)_*$ are identity functions. If $\varphi' : M'' \to M'$ and $\psi' : N' \to N''$ are $R$-homomorphisms, then $(\varphi \circ \varphi')^* = \varphi'^* \circ \varphi^*$ and $(\psi' \circ \psi)_* = \psi'_* \circ \psi_*$. Hence if $\varphi$ and $\psi$ are isomorphisms, so are $\varphi^*$ and $\psi_*$.
   - (iii) If $\varphi_1, \varphi_2 : M' \to M$ and $\psi_1, \psi_2 : N \to N'$ are $R$-homomorphisms and $r \in R$, then $(r\varphi_1 + \varphi_2)^* = r\varphi_1^* + \varphi_2^*$ and $(r\psi_1 + \psi_2)_* = r(\psi_1)_* + (\psi_2)_*$.
   - (iv) If $x \in M$, the function $\operatorname{ModHom}_R(M, N) \to N$ sending $\alpha$ to $\alpha(x)$ is an $R$-homomorphism.
3. (Homomorphisms from a module with a basis)
   - (i) The function $\operatorname{ModHom}_R(R, N) \to N$ sending $\alpha$ to $\alpha(1)$ is an isomorphism, and its inverse sends $y \in N$ to the homomorphism with value $ry$ at every $r$.
   - (ii) If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$ of length $n \ge 0$, the function
     $$
     \begin{aligned}
     E_N &: \operatorname{ModHom}_R(M, N) \\
     &\qquad \to \bigoplus_{k=1}^{n} N
     \end{aligned}
     $$
     sending $\alpha$ to the element whose $k$-th component is $\alpha(b_k)$ is an isomorphism.
   - (iii) In (ii), if $\psi : N \to N'$ is an $R$-homomorphism, the $k$-th component of $E_{N'}(\psi_*(\alpha))$ is $\psi(E_N(\alpha)_k)$.
4. (Finite direct sums) Let $n$ be an integer with $n \ge 0$ and let $M_1, \dots, M_n$ and $N_1, \dots, N_n$ be sequences of $R$-modules. The function sending $\alpha$ to the element whose $k$-th component is $\alpha \circ \iota_k$, and the function sending $\alpha$ to the element whose $k$-th component is $\operatorname{pr}_k \circ \alpha$,
   $$
   \begin{aligned}
   &\operatorname{ModHom}_R\Bigl(\bigoplus_{k=1}^{n} M_k, N\Bigr) \\
   &\qquad \to \bigoplus_{k=1}^{n} \operatorname{ModHom}_R(M_k, N), \\
   &\operatorname{ModHom}_R\Bigl(M, \bigoplus_{k=1}^{n} N_k\Bigr) \\
   &\qquad \to \bigoplus_{k=1}^{n} \operatorname{ModHom}_R(M, N_k),
   \end{aligned}
   $$
   are both isomorphisms.
5. (Homomorphisms from $R/I$)
   - (i) If $I$ is an ideal of $R$ and $R/I$ is the $R$-module of (6) of the entry on quotient modules, the function $\operatorname{ModHom}_R(R/I, N) \to N$ sending $\alpha$ to $\alpha(1 + I)$ is an injective $R$-homomorphism, and its image is the set of all $x \in N$ with $ax = 0$ for all $a \in I$.
   - (ii) If $m$, $n$ are natural numbers and $d = \gcd(m, n)$ is their greatest common divisor, then $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong \mathbb{Z}_d$, where $\mathbb{Z}_m$, $\mathbb{Z}_n$, $\mathbb{Z}_d$ of the entry on integers modulo $n$ are regarded as $\mathbb{Z}$-modules.
   - (iii) If $m$ is a natural number, $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z})$ is a zero module. Hence the dual module of the $\mathbb{Z}$-module $\mathbb{Z}_m$ is a zero module.
6. (Matrices) If $m$, $n$ are natural numbers, the function $M_{m \times n}(R) \to \operatorname{ModHom}_R(R^n, R^m)$ sending $A$ to the $T_A$ of the entry on matrices of homomorphisms is an isomorphism.
7. (Dual modules)
   - (i) If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$ of length $n \ge 0$, there is exactly one sequence $b_1^\vee, \dots, b_n^\vee$ in $M^\vee$ such that for all $k$, $b_k^\vee(b_k) = 1$ and $b_k^\vee(b_j) = 0$ for all $j \ne k$. It is a basis of $M^\vee$, is called the **dual basis** of $\mathcal{B}$, and is written $\mathcal{B}^\vee$. For all $x \in M$, $f \in M^\vee$,
     $$
     \begin{aligned}
     x &= \sum_{k=1}^{n} b_k^\vee(x)\,b_k, \\
     f &= \sum_{k=1}^{n} f(b_k)\,b_k^\vee.
     \end{aligned}
     $$
   - (ii) If $m$, $n$ are natural numbers, $\mathcal{B}$ is a basis of $M$ of length $n$, $\mathcal{C}$ is a basis of $N$ of length $m$ and $\varphi : M \to N$ is an $R$-homomorphism, then the matrix of $\varphi^\vee : N^\vee \to M^\vee$ is $[\varphi^\vee]_{\mathcal{B}^\vee \mathcal{C}^\vee} = ([\varphi]_{\mathcal{C}\mathcal{B}})^T$.
   - (iii) $\eta_M(x) \in M^{\vee\vee} = (M^\vee)^\vee$, and $\eta_M : M \to M^{\vee\vee}$ is an $R$-homomorphism. If $\varphi : M \to N$ is an $R$-homomorphism, then $\eta_N \circ \varphi = \varphi^{\vee\vee} \circ \eta_M$. If $M$ has a basis of finite length, $\eta_M$ is an isomorphism.
   - (iv) If $f \in M^\vee$ and $y \in N$, the function $M \to N$ sending $x$ to $f(x)\,y$ is an $R$-homomorphism. Writing it $\kappa(f, y)$, we have $\kappa(rf + f', y) = r\kappa(f, y) + \kappa(f', y)$ and $\kappa(f, ry + y') = r\kappa(f, y) + \kappa(f, y')$. If there is a $\mathcal{B}$ as in (i), then $\alpha = \sum_{k=1}^{n} \kappa(b_k^\vee, \alpha(b_k))$ for all $\alpha \in \operatorname{ModHom}_R(M, N)$.
8. (Fields) If $R$ is a field $F$ and $M$, $N$ are regarded as vector spaces over $F$ by (1) of the entry on modules, vector spaces and abelian groups, then $\operatorname{ModHom}_F(M, N)$ with its two operations is the same as $L(M, N)$ with its two operations in the entry on matrices and linear maps over a field. $M^\vee$ and $\eta_M$ are the same as those of the entry on dual spaces, and $\varphi^\vee$ is the same as that of the entry on dual maps.
:::

## 직관

두 준동형을 값마다 더하면 다시 준동형이고, 스칼라를 곱해도 그렇습니다. 그래서 $M$에서 $N$으로 가는 준동형을 모두 모으면 그것이 또 하나의 가군입니다. 환이 가환이라는 것은 스칼라배에서 쓰입니다. $r\alpha$가 $sx$를 보내는 곳은 $rs\,\alpha(x)$이고, 이것이 $s \cdot r\alpha(x)$와 같으려면 $r$과 $s$의 순서를 바꿀 수 있어야 합니다.

준동형의 가군을 계산하는 길은 $M$의 생성원을 보는 것입니다. 준동형은 생성원에서의 값으로 정해집니다. 기저라면 값을 마음대로 줄 수 있어서 $N$을 기저의 길이만큼 늘어놓은 것이 됩니다. 관계식이 있으면 값도 그 관계식을 지켜야 합니다. $R/I$에서 나가는 준동형이 $I$가 없애는 원소와 짝지어지는 것이 그 예입니다. $\mathbb{Z}_m$에서 $\mathbb{Z}_n$으로 가는 준동형이라면 $m$을 곱해 $0$이 되는 $\mathbb{Z}_n$의 원소를 찾는 문제가 됩니다.

앞에 합성하면 방향이 뒤집히고 뒤에 합성하면 방향이 그대로입니다. $\varphi : M' \to M$은 $M$에서 나가는 준동형을 $M'$에서 나가는 준동형으로 바꿉니다. $N = R$로 두면 선형대수의 쌍대공간과 쌍대사상이 그대로 나오고, 행렬은 전치됩니다. 다만 기저가 없는 가군에서는 쌍대가 원래 가군의 정보를 잃을 수 있습니다. $\mathbb{Z}_m$의 쌍대 가군은 영가군입니다.

## 증명

:::idea
모든 등식은 원소에서의 값으로 확인한다. 동형사상은 앞 항목의 "이런 값을 갖는 준동형이 정확히 하나 있다"를 준동형의 가군의 말로 다시 읽은 것이다.
:::

:::hint
(5)의 (i)에서 $\alpha(1 + I) = x$이면 $a \in I$에서 $ax$는 무엇인가?
:::

:::hint
(5)의 (ii)에서 $n$이 $mb$를 나누는 정수 $b$는 $n/d$의 배수와 같은가? $d = mu + nv$인 정수 $u$, $v$를 써 보라.
:::

:::proof
함수의 같음은 모든 원소에서의 값이 같다는 것이다.

**1의 증명.** $x, y \in M$, $s \in R$이라 하자. $(\alpha + \beta)(sx + y) = s\alpha(x) + \alpha(y) + s\beta(x) + \beta(y) = s(\alpha + \beta)(x) + (\alpha + \beta)(y)$이다. $R$가 가환이므로
$$
\begin{aligned}
(r\alpha)(sx + y) &= rs\,\alpha(x) + r\alpha(y) \\
&= s\,(r\alpha)(x) + (r\alpha)(y)
\end{aligned}
$$
이다. 가군 준동형의 (2)에 의해 둘 다 $R$-준동형이다. 덧셈의 결합법칙과 교환법칙, 스칼라배의 네 조건은 $N$에서 성립하므로 값마다 성립한다. 영 준동형은 덧셈의 항등원이고, $(-1)\alpha$는 값이 $-\alpha(x)$인 준동형으로 $\alpha$의 역원이다.

**2의 증명.** (i) 준동형의 합성은 준동형이므로 두 함수가 정해진다. $x \in M'$이면 $\bigl((r\alpha + \beta) \circ \varphi\bigr)(x) = r\alpha(\varphi(x)) + \beta(\varphi(x))$이므로 $\varphi^*(r\alpha + \beta) = r\varphi^*(\alpha) + \varphi^*(\beta)$이다. $x \in M$이면 $\psi(r\alpha(x) + \beta(x)) = r\psi(\alpha(x)) + \psi(\beta(x))$이므로 $\psi_*(r\alpha + \beta) = r\psi_*(\alpha) + \psi_*(\beta)$이다. $\psi \circ (\alpha \circ \varphi) = (\psi \circ \alpha) \circ \varphi$가 마지막 등식이다.

(ii) $\alpha \circ i_M = \alpha = i_N \circ \alpha$이고, $\alpha \circ (\varphi \circ \varphi') = (\alpha \circ \varphi) \circ \varphi'$, $(\psi' \circ \psi) \circ \alpha = \psi' \circ (\psi \circ \alpha)$이다. $\varphi$가 동형사상이면 $(\varphi^{-1})^*$가 $\varphi^*$의 양쪽 역이고, $\psi$가 동형사상이면 $(\psi^{-1})_*$가 $\psi_*$의 양쪽 역이므로 가군 준동형의 (4)의 (ii)에 의해 동형사상이다.

(iii) $\alpha(r\varphi_1(x) + \varphi_2(x)) = r\alpha(\varphi_1(x)) + \alpha(\varphi_2(x))$이고, $(r\psi_1 + \psi_2)(\alpha(x)) = r\psi_1(\alpha(x)) + \psi_2(\alpha(x))$이다. (iv) $(r\alpha + \beta)(x) = r\alpha(x) + \beta(x)$이다.

**3의 증명.** (i) (2)의 (iv)에 의해 $R$-준동형이다. [[module-homomorphism-examples|가군 준동형의 예]]의 (2)에 의해, 각 $y \in N$에 대하여 $1$을 $y$로 보내는 $R$-준동형 $R \to N$이 정확히 하나 있고 그 값은 $ry$이다. 이것이 전단사라는 것과 역함수의 모양이다.

(ii) 각 성분이 (2)의 (iv)에 의해 $R$-준동형이므로 가군의 유한 직합의 (5)의 (ii)에 의해 $E_N$은 $R$-준동형이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 $N$의 원소의 열 $y_1, \dots, y_n$마다 모든 $k$에서 $\alpha(b_k) = y_k$인 $\alpha$가 정확히 하나 있으므로 $E_N$은 전단사이다. (iii) 두 쪽 모두 $\psi(\alpha(b_k))$이다.

**4의 증명.** 성분 $\iota_k^*$와 $(\operatorname{pr}_k)_*$가 $R$-준동형이므로 두 함수는 가군의 유한 직합의 (5)의 (ii)에 의해 $R$-준동형이다. 같은 항목의 (5)의 (i)은 준동형의 열 $f_1, \dots, f_n$마다 모든 $k$에서 $\alpha \circ \iota_k = f_k$인 $\alpha$가 정확히 하나 있다는 것이고, (5)의 (ii)는 준동형의 열 $g_1, \dots, g_n$마다 모든 $k$에서 $\operatorname{pr}_k \circ \alpha = g_k$인 $\alpha$가 정확히 하나 있다는 것이다. 따라서 둘 다 전단사이다.

**5의 증명.** (i) (2)의 (iv)에 의해 $R$-준동형이다. $\alpha(r + I) = r\alpha(1 + I)$이므로 $\alpha(1 + I) = 0$이면 $\alpha$는 영 준동형이고, 따라서 단사이다([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)). $a \in I$이면 $a\,\alpha(1 + I) = \alpha(a + I) = \alpha(I) = 0$이다. 거꾸로 $x \in N$이 모든 $a \in I$에서 $ax = 0$이면, $r$을 $rx$로 보내는 준동형 $R \to N$의 핵이 $I$를 포함하므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 $\alpha(r + I) = rx$인 $R$-준동형 $\alpha : R/I \to N$이 있고 $\alpha(1 + I) = x$이다.

(ii) 가군 준동형의 예의 (4)에 의해, 정수 $b$에 대하여 $\alpha([1]_m) = [b]_n$인 $\alpha \in \operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n)$이 있는 것은 정확히 $n$이 $mb$를 나눌 때이고, 그때 $\alpha$는 하나뿐이다. 따라서 $\alpha$를 $\alpha([1]_m)$으로 보내는 $\mathbb{Z}$-준동형은 단사이고 그 상은 $S = \{[b]_n : n \text{이 } mb \text{를 나눈다}\}$이다.

$n = dn'$으로 쓰자. $n$이 $mb$를 나누는 것은 정확히 $n'$이 $b$를 나눌 때이다. $n'$이 $b$를 나누면 $n = dn'$은 $db$를 나누고, $d$가 $m$을 나누므로 $mb$도 나눈다. 거꾸로 $n$이 $mb$를 나눈다고 하자. [[bezout-identity|베주 항등식]]에 의해 $d = mu + nv$인 정수 $u$, $v$가 있고, $db = u(mb) + n(vb)$는 $n = dn'$의 배수이므로 $n'$이 $b$를 나눈다. 따라서 $S = \{[an']_n : a \in \mathbb{Z}\}$이다.

$n$이 $dn'$을 나누므로 가군 준동형의 예의 (4)에 의해 $[a]_d$를 $[an']_n$으로 보내는 $\mathbb{Z}$-준동형 $\mathbb{Z}_d \to \mathbb{Z}_n$이 있고, 그 상은 $S$이다. $[an']_n = [0]_n$이면 $dn'$이 $an'$을 나누므로 $d$가 $a$를 나누고 $[a]_d = [0]_d$이다. 따라서 이 준동형은 단사이다. 두 단사 준동형의 상이 모두 $S$이므로 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) \cong S \cong \mathbb{Z}_d$이다(가군 준동형의 핵과 상의 (6)의 (i)).

(iii) $\alpha \in \operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z})$이고 $b = \alpha([1]_m)$이면 $mb = \alpha([m]_m) = 0$이므로 $b = 0$이다. $\alpha([a]_m) = ab = 0$이므로 $\alpha$는 영 준동형이다.

**6의 증명.** 자유 가군 사이 준동형의 행렬의 (1)의 (ii)에 의해 전단사이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)에 의해 모든 $x \in R^n$에서 $(cA + D)x = c(Ax) + Dx$이므로 $T_{cA + D} = cT_A + T_D$이다.

**7의 증명.** (i) $N = R$로 둔 (3)의 (ii)에 의해, $k$마다 $E_R(b_k^\vee)$의 $k$번째 성분이 $1$이고 나머지 성분이 $0$인 $b_k^\vee \in M^\vee$가 정확히 하나 있다. $x = \sum_{j=1}^{n} r_jb_j$이면 $b_k^\vee(x) = r_k$이므로 첫 등식이 성립한다. $c_1, \dots, c_n \in R$이고 $g = \sum_{k=1}^{n} c_kb_k^\vee$이면 (2)의 (iv)에 의해 $g(b_j) = c_j$이다. 그러므로 $f \in M^\vee$이면 $f$와 $\sum_{k=1}^{n} f(b_k)b_k^\vee$는 기저에서 값이 같아 같고, $f = \sum_{k=1}^{n} c_kb_k^\vee$인 계수는 $c_k = f(b_k)$뿐이다. 가군의 일차독립과 기저의 (2)에 의해 $\mathcal{B}^\vee$는 $M^\vee$의 기저이다.

(ii) $H = [\varphi]_{\mathcal{C}\mathcal{B}}$의 성분을 $h_{i,k}$, $\mathcal{C} = c_1, \dots, c_m$이라 하자. $\varphi(b_k) = \sum_{i=1}^{m} h_{i,k}c_i$이므로 $\varphi^\vee(c_j^\vee)(b_k) = c_j^\vee(\varphi(b_k)) = h_{j,k}$이고, (i)에 의해 $\varphi^\vee(c_j^\vee) = \sum_{k=1}^{n} h_{j,k}b_k^\vee$이다. 따라서 자유 가군 사이 준동형의 행렬의 (2)에 의해 $\varphi^\vee$의 행렬의 $(k, j)$ 성분은 $h_{j,k}$이다.

(iii) (2)의 (iv)에 의해 $\eta_M(x)$는 $R$-준동형 $M^\vee \to R$이다. $f(rx + y) = rf(x) + f(y)$이므로 $\eta_M(rx + y) = r\eta_M(x) + \eta_M(y)$이다. $g \in N^\vee$이면 $\varphi^{\vee\vee}(\eta_M(x))(g) = \eta_M(x)(\varphi^\vee(g)) = g(\varphi(x)) = \eta_N(\varphi(x))(g)$이다. $\mathcal{B}$가 $M$의 기저이면 $\eta_M(b_k)(b_j^\vee) = b_j^\vee(b_k)$는 $j = k$일 때 $1$, 아니면 $0$이므로, $\eta_M(b_1), \dots, \eta_M(b_n)$은 (i)을 $M^\vee$와 $\mathcal{B}^\vee$에 쓴 쌍대기저이고 $M^{\vee\vee}$의 기저이다. 자유 가군과 기저의 보편 성질의 (2)에 의해 $\eta_M$은 동형사상이다.

(iv) $f(rx + x')y = r\,f(x)y + f(x')y$이므로 $R$-준동형이다. $(rf + f')(x)\,y = r\,f(x)y + f'(x)y$이고, $R$가 가환이므로 $f(x)(ry + y') = r\,f(x)y + f(x)y'$이다. 마지막 등식의 오른쪽의 $b_j$에서의 값은 $\sum_{k=1}^{n} b_k^\vee(b_j)\,\alpha(b_k) = \alpha(b_j)$이므로 두 준동형은 기저에서 값이 같아 같다.

**8의 증명.** 가군 준동형의 (6)에 의해 $F$-준동형과 $F$-선형사상은 같은 함수이고, 두 연산은 같은 식으로 정했다. $M^\vee = L(M, F)$이고 $\eta_M$과 $\varphi^\vee$의 정의도 같은 식이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4$에서 $\mathbb{Z}_6$으로 가는 준동형]
$\alpha([1]_4) = [b]_6$이면 $4b$가 $6$의 배수여야 하므로 $b$는 $3$의 배수입니다. 따라서 준동형은 영 준동형과, $[a]_4$를 $[3a]_6$으로 보내는 것 둘뿐입니다. $\gcd(4, 6) = 2$이므로 (5)의 (ii)와 맞습니다. 거꾸로 $\mathbb{Z}_6$에서 $\mathbb{Z}_4$로 가는 준동형도 영 준동형과 $[a]_6$을 $[2a]_4$로 보내는 것 둘입니다.
:::

:::example[쌍대 준동형과 전치]
$R = \mathbb{Z}$, $A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$이고 표준기저의 쌍대기저를 $e_1^\vee$, $e_2^\vee$라 합시다. $e_k^\vee$는 $k$번째 성분을 읽는 준동형입니다. $T_A(x) = (x_1 + 2x_2, 3x_2)$이므로 $T_A^\vee(e_1^\vee) = e_1^\vee \circ T_A$는 $x$를 $x_1 + 2x_2$로 보냅니다. 곧 $T_A^\vee(e_1^\vee) = e_1^\vee + 2e_2^\vee$입니다. 같은 방법으로 $T_A^\vee(e_2^\vee) = 3e_2^\vee$입니다. 계수를 열로 놓으면 $\begin{pmatrix} 1 & 0 \\ 2 & 3 \end{pmatrix} = A^T$입니다.
:::

:::counterexample[이중 쌍대로 가는 준동형이 동형이 아닌 가군]
$\mathbb{Z}$-가군 $\mathbb{Z}_2$의 쌍대 가군은 (5)의 (iii)에 의해 영가군이므로 $(\mathbb{Z}_2)^{\vee\vee}$도 영가군입니다. 따라서 $\eta_{\mathbb{Z}_2} : \mathbb{Z}_2 \to \{0\}$은 단사가 아닙니다. (7)의 (iii)에서 기저가 있다는 가정이 빠진 경우입니다. $\mathbb{Z} \oplus \mathbb{Z}_2$의 쌍대 가군은 (4)에 의해 $\mathbb{Z}$의 쌍대 가군과 영가군의 직합이어서, $\mathbb{Z}$의 쌍대 가군과 동형입니다. 동형이 아닌 두 가군의 쌍대가 동형일 수 있습니다.
:::

## 확인 질문

:::check[$\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Q}, \mathbb{Z})$는 무엇인가?]
영가군입니다. $\alpha : \mathbb{Q} \to \mathbb{Z}$가 준동형이고 $q \in \mathbb{Q}$이면, 모든 자연수 $n$에서 $\alpha(q) = n\,\alpha(q/n)$이므로 $\alpha(q)$는 모든 자연수의 배수인 정수입니다. $\alpha(q) \ne 0$이면 $n = |\alpha(q)| + 1$로 두어 어긋나므로 $\alpha(q) = 0$입니다.
:::

:::check[$n = 0$이면 (3)의 (ii)와 (4)는 무엇을 말하는가?]
길이 $0$인 기저를 갖는 가군은 영가군이고 빈 직합도 영가군입니다. (3)의 (ii)와 (4)의 첫째 동형은 영가군에서 나가는 준동형이 영 준동형 하나뿐이라는 말이고, (4)의 둘째 동형은 영가군으로 가는 준동형이 하나뿐이라는 말입니다.
:::

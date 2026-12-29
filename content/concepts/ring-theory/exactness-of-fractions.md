---
title: 분수가군과 부분가군·몫가군
title_en: Exactness of Fractions, Submodules and Quotients
aliases: [국소화의 완전성, exactness of localization, localization of submodules]
kind: theorem
field: ring-theory
msc: ["13B30", "13C05"]
level: undergrad
summary: 분수가군을 만드는 일은 완전열을 완전열로 보내고 부분가군, 몫가군, 유한 합과 유한 교집합, 핵과 상을 그대로 옮기며, S⁻¹M 의 부분가군은 모두 M 의 부분가군에서 온다.
requires: [ring, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, sum-and-intersection-of-submodules, quotient-module, first-isomorphism-theorem-for-modules, exact-sequence-of-modules, cyclic-module-and-annihilator, ideal, monic-relation-of-an-endomorphism, ring-of-fractions, module-of-fractions]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Localization, Proposition 00CS, algebra.tex:1335–1353; Lemma 02C8, algebra.tex:1355–1372; Lemma 00CU, algebra.tex:1420–1433"
    checked: original
    note: "(1)은 Proposition 00CS 이다. 출처는 완전열 L → M → N 에서 핵의 원소 x/s 를 잡고, x 에 S 의 알맞은 원소 t 를 곱한 xt 가 M 에서 핵에 드는 것을 보인다. 이 항목은 그 계산을 (3)의 핵과 상에 관한 등식으로 나누어 적고 (1)을 그것에서 얻는다. (2)의 (iii)은 Lemma 02C8 이며, 출처는 짧은 완전열에 00CS 를 써서 얻는다. (5)의 첫 부분은 Lemma 00CU 이고 출처도 L 의 M 에서의 역상을 쓴다. (4)의 소멸 아이디얼과 곱 IM 에 관한 등식은 정의에서 바로 계산했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $S$가 $0 \notin S$인 [[ring-of-fractions|곱셈에 닫힌 집합]]이며, $M$, $M'$, $M''$이 $R$-[[module|가군]]이라 하자. $S^{-1}R$은 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이고, $S^{-1}M$, $S^{-1}\varphi$, $\lambda_M$은 [[module-of-fractions|분수가군]]의 것이다. 부분가군은 [[submodule|부분가군]]의 뜻, 그 합과 교집합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열]]의 것이다. 소멸 아이디얼 $\operatorname{Ann}$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이고, 아이디얼 $I$에 대한 $IM$은 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다.

1. (완전열) $\varphi : M' \to M$과 $\psi : M \to M''$이 $R$-준동형이고 $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$이 $M$에서 완전하면, $S^{-1}M' \xrightarrow{S^{-1}\varphi} S^{-1}M \xrightarrow{S^{-1}\psi} S^{-1}M''$은 $S^{-1}M$에서 완전하다. 특히 $\varphi$가 단사이면 $S^{-1}\varphi$는 단사이고, $\varphi$가 전사이면 $S^{-1}\varphi$는 전사이다.
2. (부분가군과 몫가군) $N$이 $M$의 부분가군이라 하자. 포함 함수를 $\iota : N \to M$이라 하면 $S^{-1}\iota$는 단사이고, 그 상은
   $$
   \begin{aligned}
   &S^{-1}N = \Bigl\{\frac{x}{s} \in S^{-1}M : \\
   &\qquad x \in N,\ s \in S\Bigr\}
   \end{aligned}
   $$
   이다. 앞으로 $S^{-1}N$은 $S^{-1}M$의 이 부분가군을 뜻하고, $N$의 분수가군은 $S^{-1}\iota$를 거쳐 이것과 같은 것으로 본다.
   - (i) $N \subseteq N'$인 $M$의 부분가군 $N'$에 대하여 $S^{-1}N \subseteq S^{-1}N'$이다.
   - (ii) $x \in M$, $t \in S$일 때 $\frac{x}{t} \in S^{-1}N$인 것은 정확히 $sx \in N$인 $s \in S$가 있을 때이다.
   - (iii) 모든 $x \in M$과 $s \in S$에서 $\frac{x}{s} + S^{-1}N$을 $\frac{x + N}{s}$으로 보내는 함수 $S^{-1}M/S^{-1}N \to S^{-1}(M/N)$이 정확히 하나 있고, 그것은 $S^{-1}R$-가군의 동형사상이다.
3. (합, 교집합, 핵, 상) $n$이 $0$ 이상인 정수이고 $N_1, \dots, N_n$이 $M$의 부분가군의 열이며 $\varphi : M \to M'$이 $R$-준동형이면
   $$
   \begin{aligned}
   &S^{-1}(N_1 + \cdots + N_n) \\
   &\quad = S^{-1}N_1 + \cdots + S^{-1}N_n, \\
   &S^{-1}(N_1 \cap \cdots \cap N_n) \\
   &\quad = S^{-1}N_1 \cap \cdots \cap S^{-1}N_n, \\
   &S^{-1}(\operatorname{Ker} \varphi) = \operatorname{Ker}(S^{-1}\varphi), \\
   &S^{-1}(\operatorname{Ran} \varphi) = \operatorname{Ran}(S^{-1}\varphi)
   \end{aligned}
   $$
   이다. 교집합의 등식에서는 $n \ge 1$이다.
4. (아이디얼과의 곱, 소멸 아이디얼) $I$가 $R$의 [[ideal|아이디얼]]이고 $x \in M$이라 하자. (2)를 $R$-가군 $R$에 써서 $S^{-1}I$를 $S^{-1}R$의 부분가군, 곧 $S^{-1}R$의 아이디얼로 본다.
   - (i) $S^{-1}(IM) = (S^{-1}I)(S^{-1}M)$이다.
   - (ii) $\operatorname{Ann}_{S^{-1}R}(\frac{x}{1}) = S^{-1}\operatorname{Ann}_R(x)$이다.
   - (iii) $S^{-1}\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_{S^{-1}R}(S^{-1}M)$이고, $M$이 [[generated-submodule|유한생성]]이면 등호이다.
5. (모든 부분가군) $L$이 $S^{-1}M$의 $S^{-1}R$-부분가군이면 $N = \lambda_M^{-1}(L) = \{x \in M : \frac{x}{1} \in L\}$은 $M$의 부분가군이고 $S^{-1}N = L$이다. $L'$도 $S^{-1}M$의 부분가군이면, $L \subseteq L'$인 것은 정확히 $\lambda_M^{-1}(L) \subseteq \lambda_M^{-1}(L')$일 때이다. 또 $M$의 부분가군 $N$에 대하여 $\lambda_M^{-1}(S^{-1}N) = \{x \in M : sx \in N$인 $s \in S$가 있다$\}$이다.
:::

:::english
Let $R$ be a commutative ring with unity, let $S$ be a multiplicative subset with $0 \notin S$, and let $M$, $M'$, $M''$ be $R$-modules. $S^{-1}R$ is as in rings of fractions, and $S^{-1}M$, $S^{-1}\varphi$, $\lambda_M$ are as in modules of fractions. Submodules, their sums and intersections, $\operatorname{Ker}$, $\operatorname{Ran}$, exactness and annihilators $\operatorname{Ann}$ are as in the items on submodules, sums and intersections, kernels and images, exact sequences, and cyclic modules; for an ideal $I$, the submodule $IM$ is as in the monic relation of an endomorphism.

1. (Exact sequences) If $\varphi : M' \to M$ and $\psi : M \to M''$ are $R$-homomorphisms and $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M''$ is exact at $M$, then $S^{-1}M' \xrightarrow{S^{-1}\varphi} S^{-1}M \xrightarrow{S^{-1}\psi} S^{-1}M''$ is exact at $S^{-1}M$. In particular, if $\varphi$ is injective then $S^{-1}\varphi$ is injective, and if $\varphi$ is surjective then $S^{-1}\varphi$ is surjective.
2. (Submodules and quotients) Let $N$ be a submodule of $M$. If $\iota : N \to M$ is the inclusion, then $S^{-1}\iota$ is injective and its image is
   $$
   \begin{aligned}
   &S^{-1}N = \Bigl\{\frac{x}{s} \in S^{-1}M : \\
   &\qquad x \in N,\ s \in S\Bigr\}.
   \end{aligned}
   $$
   From now on $S^{-1}N$ means this submodule of $S^{-1}M$, and the module of fractions of $N$ is identified with it via $S^{-1}\iota$.
   - (i) For a submodule $N'$ of $M$ with $N \subseteq N'$, we have $S^{-1}N \subseteq S^{-1}N'$.
   - (ii) For $x \in M$ and $t \in S$, we have $\frac{x}{t} \in S^{-1}N$ exactly when there is $s \in S$ with $sx \in N$.
   - (iii) There is exactly one function $S^{-1}M/S^{-1}N \to S^{-1}(M/N)$ sending $\frac{x}{s} + S^{-1}N$ to $\frac{x + N}{s}$ for all $x \in M$ and $s \in S$, and it is an isomorphism of $S^{-1}R$-modules.
3. (Sums, intersections, kernels, images) If $n \ge 0$ is an integer, $N_1, \dots, N_n$ is a sequence of submodules of $M$, and $\varphi : M \to M'$ is an $R$-homomorphism, then
   $$
   \begin{aligned}
   &S^{-1}(N_1 + \cdots + N_n) \\
   &\quad = S^{-1}N_1 + \cdots + S^{-1}N_n, \\
   &S^{-1}(N_1 \cap \cdots \cap N_n) \\
   &\quad = S^{-1}N_1 \cap \cdots \cap S^{-1}N_n, \\
   &S^{-1}(\operatorname{Ker} \varphi) = \operatorname{Ker}(S^{-1}\varphi), \\
   &S^{-1}(\operatorname{Ran} \varphi) = \operatorname{Ran}(S^{-1}\varphi).
   \end{aligned}
   $$
   In the equality for intersections, $n \ge 1$.
4. (Products with ideals, annihilators) Let $I$ be an ideal of $R$ and $x \in M$. Applying (2) to the $R$-module $R$, we view $S^{-1}I$ as a submodule of $S^{-1}R$, that is, as an ideal of $S^{-1}R$.
   - (i) $S^{-1}(IM) = (S^{-1}I)(S^{-1}M)$.
   - (ii) $\operatorname{Ann}_{S^{-1}R}(\frac{x}{1}) = S^{-1}\operatorname{Ann}_R(x)$.
   - (iii) $S^{-1}\operatorname{Ann}_R(M) \subseteq \operatorname{Ann}_{S^{-1}R}(S^{-1}M)$, with equality if $M$ is finitely generated.
5. (All submodules) If $L$ is an $S^{-1}R$-submodule of $S^{-1}M$, then $N = \lambda_M^{-1}(L) = \{x \in M : \frac{x}{1} \in L\}$ is a submodule of $M$ and $S^{-1}N = L$. If $L'$ is also a submodule of $S^{-1}M$, then $L \subseteq L'$ exactly when $\lambda_M^{-1}(L) \subseteq \lambda_M^{-1}(L')$. For a submodule $N$ of $M$ we have $\lambda_M^{-1}(S^{-1}N) = \{x \in M :$ there is $s \in S$ with $sx \in N\}$.
:::

## 직관

가군을 여러 겹으로 쌓은 구조로 생각하면, 분수가군을 만드는 일은 모든 겹에 같은 필터를 대는 것과 같습니다. 필터가 $S$의 원소로 죽는 부분을 지우고 나머지를 $S$의 원소로 나눌 수 있게 하는데, 어느 겹에서나 똑같이 하므로 겹 사이의 관계인 포함, 몫, 핵, 상이 흐트러지지 않습니다. 이것이 (1)–(3)의 내용입니다. 실제 필터와 달리 새 원소 $\frac{x}{s}$가 더해지기도 하지만, 분자만 보면 원래 가군 안에서 판정할 수 있습니다.

그 판정이 (2)의 (ii)입니다. $\frac{x}{t}$가 $S^{-1}N$에 드는지는 분자 $x$가 $N$에 드는지로 정해지지 않습니다. 분모 하나를 곱해 $N$ 안으로 보낼 수 있으면 됩니다. $\mathbb{Z}$에서 $2$를 분모로 허락하면 $\frac{1}{1} = \frac{2}{2}$이므로 $1$이 $2\mathbb{Z}$의 분수가군에 들어갑니다.

(3)의 교집합과 (4)의 (iii)에는 유한이라는 조건이 붙습니다. 조건마다 분모를 하나씩 얻고 그것들을 모두 곱해 공통의 분모를 만드는데, 유한 개일 때만 곱할 수 있기 때문입니다. 유한하지 않을 때 실제로 깨지는 예가 아래에 있습니다.

(5)는 $S^{-1}M$ 안에 새로운 부분가군이 생기지 않는다는 뜻입니다. $S^{-1}M$의 부분가군을 알고 싶으면 $M$의 부분가군을 보면 됩니다.

## 증명

:::idea
$\frac{x}{s}$가 $0$이거나 $S^{-1}N$에 든다는 말을 "$S$의 어떤 원소를 곱하면 $M$에서 그렇다"로 바꾼다. 그러면 모든 등식이 $M$ 안의 계산이 된다.
:::

:::hint
(2)의 (ii)부터 보이세요. $\frac{x}{t} = \frac{y}{w}$($y \in N$)를 정의대로 풀면 $x$의 어떤 배수가 $N$에 듭니다.
:::

:::hint
(1)은 (3)의 마지막 두 등식에서 바로 나옵니다.
:::

:::proof
[[module-of-fractions|분수가군]]의 (1)의 (ii), 곧 $\frac{x}{s} = 0$인 것은 정확히 $ux = 0_M$인 $u \in S$가 있을 때라는 것을 되풀이해 쓴다.

**2.** $\frac{x}{s}$($x \in N$)가 $S^{-1}M$에서 $0$이면 $ux = 0_M$인 $u \in S$가 있고, 이 식은 $N$에서도 성립하므로 $N$의 분수가군에서도 $\frac{x}{s} = 0$이다. 따라서 $S^{-1}\iota$는 단사이고, 상은 진술의 집합이며 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 부분가군이다. (i)은 분명하다.

(ii) $\frac{x}{t} = \frac{y}{w}$, $y \in N$, $w \in S$이면 $u(wx - ty) = 0_M$인 $u \in S$가 있어 $(uw)x = uty \in N$이고 $uw \in S$이다. 거꾸로 $sx \in N$, $s \in S$이면 $\frac{x}{t} = \frac{sx}{st} \in S^{-1}N$이다.

(iii) $\pi_N : M \to M/N$은 전사이므로 $S^{-1}\pi_N : S^{-1}M \to S^{-1}(M/N)$은 전사이다. $\frac{x + N}{s} = 0$인 것은 정확히 $ux \in N$인 $u \in S$가 있을 때이고, (ii)에 의해 이것은 $\frac{x}{s} \in S^{-1}N$과 같다. 따라서 $\operatorname{Ker}(S^{-1}\pi_N) = S^{-1}N$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2), (3)이 진술의 동형사상을 준다.

**3.** (합) $x_k \in N_k$이면 $\frac{x_1 + \cdots + x_n}{s} = \frac{x_1}{s} + \cdots + \frac{x_n}{s}$이므로 왼쪽이 오른쪽에 포함된다. $N_k \subseteq N_1 + \cdots + N_n$이므로 (2)의 (i)에 의해 모든 $S^{-1}N_k$가 왼쪽에 포함되고, [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (i)에 의해 그 합도 그렇다.

(교집합) 왼쪽이 오른쪽에 포함되는 것은 (2)의 (i)이다. $\frac{x}{t}$가 모든 $S^{-1}N_k$에 속하면 (2)의 (ii)에 의해 $k$마다 $u_kx \in N_k$인 $u_k \in S$가 있다. $n$에 대한 귀납법으로, 모든 $k$에서 $ux \in N_k$인 $u \in S$가 있다: 처음 $n$개에 맞는 $u$와 $N_{n+1}$에 맞는 $u_{n+1}$이 있으면 $uu_{n+1}$이 $n + 1$개에 모두 맞는다. 따라서 $ux \in N_1 \cap \cdots \cap N_n$이고 (2)의 (ii)에 의해 $\frac{x}{t}$는 왼쪽에 속한다.

(핵) $\frac{\varphi(x)}{s} = 0$인 것은 정확히 $\varphi(ux) = u\varphi(x) = 0_{M'}$, 곧 $ux \in \operatorname{Ker} \varphi$인 $u \in S$가 있을 때이고, (2)의 (ii)에 의해 이것은 $\frac{x}{s} \in S^{-1}(\operatorname{Ker} \varphi)$와 같다.

(상) 양쪽 모두 $\{\frac{\varphi(x)}{s} : x \in M,\ s \in S\}$이다.

**1.** $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이면 (3)에 의해 $\operatorname{Ran}(S^{-1}\varphi) = S^{-1}(\operatorname{Ran} \varphi) = S^{-1}(\operatorname{Ker} \psi) = \operatorname{Ker}(S^{-1}\psi)$이다. $\varphi$가 단사이면 $\operatorname{Ker}(S^{-1}\varphi) = S^{-1}\{0\} = \{0\}$이고, 전사이면 $\operatorname{Ran}(S^{-1}\varphi) = S^{-1}M$이다(각각의 공역에 대하여).

**4.** (i) $IM$의 원소는 $\sum_{k=1}^{n} a_kx_k$($a_k \in I$, $x_k \in M$)이고
$$
\frac{1}{s}\Bigl(\sum_{k=1}^{n} \frac{a_kx_k}{1}\Bigr) = \sum_{k=1}^{n} \frac{a_k}{s} \cdot \frac{x_k}{1}
$$
은 $(S^{-1}I)(S^{-1}M)$에 속한다. 거꾸로 $a \in I$, $x \in M$이면 $\frac{a}{s} \cdot \frac{x}{t} = \frac{ax}{st} \in S^{-1}(IM)$이다. [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (i)에 의해 $(S^{-1}I)(S^{-1}M)$은 이런 원소를 모두 품는 가장 작은 부분가군이므로 $S^{-1}(IM)$에 포함된다.

(ii) $\frac{a}{s} \cdot \frac{x}{1} = 0$인 것은 정확히 $uax = 0_M$, 곧 $ua \in \operatorname{Ann}_R(x)$인 $u \in S$가 있을 때이고, (2)의 (ii)에 의해 이것은 $\frac{a}{s} \in S^{-1}\operatorname{Ann}_R(x)$와 같다.

(iii) $aM = \{0_M\}$이면 $\frac{a}{s} \cdot \frac{x}{t} = \frac{ax}{st} = 0$이다. $x_1, \dots, x_n$이 $M$을 생성하고 $\frac{a}{s}$가 $S^{-1}M$의 모든 원소를 $0$으로 만들면, $k$마다 $u_kax_k = 0_M$인 $u_k \in S$가 있고, (3)의 귀납법처럼 모든 $k$에서 $uax_k = 0_M$인 $u \in S$를 얻는다. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (2)에 의해 $ua \in \operatorname{Ann}_R(M)$이므로 $\frac{a}{s} \in S^{-1}\operatorname{Ann}_R(M)$이다.

**5.** $S^{-1}M$을 $\lambda_S$를 따라 $R$-가군으로 보면 $L$은 그 부분가군이고 $\lambda_M$은 $R$-준동형이므로 $N = \lambda_M^{-1}(L)$은 $M$의 부분가군이다(핵과 상의 (2)). $x \in N$이면 $\frac{x}{s} = \frac{1}{s} \cdot \frac{x}{1} \in L$이고, $\frac{x}{s} \in L$이면 $\frac{x}{1} = \frac{s}{1} \cdot \frac{x}{s} \in L$이라 $x \in N$이다. 따라서 $S^{-1}N = L$이다. $L \subseteq L'$이면 역상도 그렇고, $\lambda_M^{-1}(L) \subseteq \lambda_M^{-1}(L')$이면 (2)의 (i)에 의해 $L \subseteq L'$이다. 마지막 문장은 (2)의 (ii)에서 $t = 1$인 경우이다.
:::

## 예시와 반례

:::example[ℤ₁₂ 를 몫으로 보고 분수가군 계산하기]
$R = \mathbb{Z}$, $S = \{2^n : n \ge 0\}$이라 합시다. (2)의 (iii)을 $M = \mathbb{Z}$, $N = 12\mathbb{Z}$에 쓰면 $S^{-1}(\mathbb{Z}/12\mathbb{Z}) \cong S^{-1}\mathbb{Z}/S^{-1}(12\mathbb{Z})$입니다. (2)의 (ii)에 의해 $\frac{a}{t} \in S^{-1}(12\mathbb{Z})$인 것은 $12 \mid 2^na$인 $n$이 있을 때, 곧 $3 \mid a$일 때입니다. 그래서 $S^{-1}(12\mathbb{Z}) = S^{-1}(3\mathbb{Z})$이고, 분수가군은 $S^{-1}(\mathbb{Z}/3\mathbb{Z})$와 동형입니다.
:::

:::example[서로 다른 부분가군이 같은 분수가군을 갖는 경우]
같은 $S$에서 $2\mathbb{Z}$와 $4\mathbb{Z}$와 $\mathbb{Z}$의 분수가군은 모두 $S^{-1}\mathbb{Z}$입니다. $\frac{1}{1} = \frac{4}{4}$이기 때문입니다. (5)의 $N = \lambda_M^{-1}(L)$은 $L$을 주는 부분가군 가운데 가장 큰 것이고, 여기서는 $\mathbb{Z}$입니다.
:::

:::counterexample[끝없이 많은 부분가군의 교집합]
$R = M = \mathbb{Z}$, $S = \mathbb{Z} - \{0\}$이고 자연수 $n$마다 $N_n = n\mathbb{Z}$라 합시다. $0$이 아닌 정수를 나누는 자연수는 유한 개이므로 모든 $n\mathbb{Z}$에 속하는 정수는 $0$뿐이고, 교집합 $\{0\}$의 분수가군은 $\{0\}$입니다. 그러나 $n$마다 $\frac{1}{1} = \frac{n}{n} \in S^{-1}(n\mathbb{Z})$이므로 $S^{-1}(n\mathbb{Z}) = S^{-1}\mathbb{Z}$이고, 이것들의 교집합은 $S^{-1}\mathbb{Z} \ne \{0\}$입니다.
:::

:::counterexample[유한생성이 아닌 가군의 소멸 아이디얼]
[[module-of-fractions|분수가군]]의 반례에 나온, $\operatorname{Frac} \mathbb{Z}$를 정수 전체의 상으로 나눈 $\mathbb{Z}$-가군 $M$과 $S = \mathbb{Z} - \{0\}$을 봅시다. $0$이 아닌 정수 가운데 $M$ 전체를 죽이는 것은 없으므로 $\operatorname{Ann}_{\mathbb{Z}}(M) = \{0\}$이고 그 분수가군은 $\{0\}$입니다. 한편 $S^{-1}M = \{0\}$이므로 $\operatorname{Ann}_{S^{-1}\mathbb{Z}}(S^{-1}M) = S^{-1}\mathbb{Z}$입니다. (4)의 (iii)의 포함이 등호가 아닙니다.
:::

## 확인 질문

:::check[S⁻¹φ 가 단사이면 φ 도 단사인가?]
아닙니다. $\varphi : \mathbb{Z}_6 \to \mathbb{Z}_3$이 $[k]$를 $[k]$로 보내는 $\mathbb{Z}$-준동형이고 $S = \{2^n : n \ge 0\}$이라 합시다. $\operatorname{Ker} \varphi = \{[0], [3]\}$이고 $2 \cdot [3] = [0]$이므로 $S^{-1}(\operatorname{Ker} \varphi) = \{0\}$입니다. (3)에 의해 $S^{-1}\varphi$는 단사이지만 $\varphi$는 단사가 아닙니다.
:::

:::check[ℤ 에서 S 가 5 로 나누어떨어지지 않는 정수 전체일 때 S⁻¹(10ℤ) 와 S⁻¹(15ℤ) 의 교집합은 무엇인가?]
(3)에 의해 $S^{-1}(10\mathbb{Z} \cap 15\mathbb{Z}) = S^{-1}(30\mathbb{Z})$입니다. $6 \in S$이고 $5 \cdot 6 = 30$이므로 (2)의 (ii)에 의해 $\frac{5}{1} \in S^{-1}(30\mathbb{Z})$이고, 따라서 이것은 $S^{-1}(5\mathbb{Z})$와 같습니다.
:::

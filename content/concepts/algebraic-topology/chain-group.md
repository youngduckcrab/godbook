---
title: 사슬군
title_en: Chain Groups
aliases: [p-사슬, p-사슬군, 사슬 가군, 단체 사슬, chain group, p-chain, simplicial chain, chain module]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 와 정수 p 에 대하여, p-단체 전체의 집합 K^{(p)} 위의 자유 가군 R^{K^{(p)}} 를 p-사슬군 C_p(K; R) 로 정의한다. p-단체가 없으면 영가군이라는 것, 기저 e_σ 와 방향 기호로 쓰는 법, 기저에서의 값으로 준동형이 정해진다는 것, 부분 복합체의 사슬군이 영으로 넓히기로 들어간다는 것, 계수가 정역이나 체이면 자유 계수나 차원이 p-단체의 개수라는 것을 진술한다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, sign-of-a-permutation, module, module-homomorphism, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, integral-domain, rank-of-free-module-over-a-domain, field, dimension-over-a-field, function-space-on-a-finite-set, binomial-coefficient]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.10, p.55; Definition 4.1.11, Theorem 4.1.3, p.56"
    checked: original
    note: "출처 Definition 4.1.10 은 p-사슬을 방향을 준 p-단체 위의 정수값 함수로서 반대 방향에서 값의 부호가 바뀌고 유한 개를 빼고 0 인 것으로 정의하고, 값을 더해 아벨군 C_p(K) 를 만든다. 바로 뒤에서 p > dim K 이거나 p < 0 이면 C_p(K) = 0 으로 둔다. Theorem 4.1.3 은 단체마다 방향을 하나 정해 기본 사슬(Definition 4.1.11)을 모으면 기저가 된다고 진술하고 증명은 적지 않는다. 이 항목은 방향을 준 단체 대신 단체 자체 위의 함수 R^{K^{(p)}} 를 사슬군으로 두고, 방향은 방향 기호 [w_0, …, w_p] = ±e_σ 로 나타낸다. 계수는 정수 대신 단위원을 갖는 가환환 R 이다. 출처의 '단체마다 방향을 정한다'는 이 항목에서 크기순 꼭짓점 열의 방향 기호 [u_0, …, u_p] = e_σ 에 해당한다((3))."
  - ref: mishra-simplicial-homology
    loc: "Group of Oriented p-chains 절, Definition 'p-chain on Simplicial Complex', Definition 'p-chain group', Theorem (C_p(K) 는 자유 아벨군), Definition 'Elementary Chain', Lemma 'Computing Bases of Chain Groups via Elementary Chains', 5HomologyGroups.tex:432–438, 514–524, 586–632, 706–773"
    checked: original
    note: "출처 Definition 'p-chain on Simplicial Complex' 와 'p-chain group' 은 Postol 과 같은 함수꼴로 사슬을 정의한다. 자유 아벨군임을 보이는 정리(586)의 증명은 δ_σ 를 σ 에서 1, 나머지 모든 방향을 준 단체에서 0 인 함수로 두는데(595–602), p ≥ 1 이면 이 함수는 반대 방향 σ′ 에서 값이 0 이어서 정의의 조건 c(σ′) = −c(σ) 를 만족하지 않는다. Lemma 'Computing Bases of Chain Groups via Elementary Chains' 의 증명은 반대 방향에서 −1 인 기본 사슬 δ_σ 를 쓰지만, 방향을 준 단체 전체에 대한 {δ_σ} 를 기저라 하고 'σ and σ̄ are treated as different elements in the basis' 라고 적는다(756). 이 기본 사슬은 δ_σ̄ = −δ_σ 를 만족하므로, 기저가 되는 것은 Lemma 의 진술처럼 단체마다 방향을 하나씩 정한 것이다. 이 항목의 기저는 단체마다 하나인 e_σ 이다((2))."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:39–45, 62–63"
    checked: original
    note: "출처는 단위원을 갖는 가환환 R 을 계수로 두고, (k−1)-단체의 R 계수 형식적 일차결합 전체를 C_{k−1}(Δ; R) 로 쓰며 그 원소를 (k−1)-사슬이라 한다. 62–63 은 k > dim Δ 이면 C_k(Δ; R) = 0 이라고 적는다. 이 항목의 C_p(K; R) 와 (1)이 이에 해당하고, '형식적 일차결합'은 이 항목에서 함수 R^{K^{(p)}} 와 그 기저 e_σ 로 나타낸다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 경계의 경계 증명의 부호 계산 통독, 출처 인용 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, $p$-단체, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-가군과 영가군은 그 항목의 것, $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군]]의 것이다. $R^X$와 그 두 연산, 한 점의 함수 $e_x$, 영으로 넓히기 $j_{Y,X}$, 유한집합의 나열과 유한집합 위의 합 $\sum_{x \in X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 꼭짓점 열, 크기순 꼭짓점 열, 방향 기호 $[w_0, \dots, w_p]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다.

**사슬군.** $K$가 단체 복합체이고 $p$가 정수일 때, [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (1)의 $R$-가군
$$
C_p(K; R) = R^{K^{(p)}}
$$
를 $K$의 ($R$ 계수) **$p$-사슬군**($p$-chain group)이라 하고, 그 원소를 $K$의 **$p$-사슬**($p$-chain)이라 한다. $R = \mathbb{Z}$이면 $C_p(K; \mathbb{Z})$를 $C_p(K)$로 줄여 쓴다. 곧 $p$-사슬은 $p$-단체마다 $R$의 원소를 하나씩 주는 함수 $c : K^{(p)} \to R$이고, 두 $p$-사슬의 합과 스칼라배는 단체마다 계산한다. $\sigma \in K^{(p)}$이면 $e_\sigma$는 $\sigma$에서 $1$, 다른 $p$-단체에서 $0$인 $p$-사슬이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $p$는 정수이다.

1. (영가군이 되는 경우) $C_p(K; R)$가 영가군인 것은 정확히 $K^{(p)} = \emptyset$일 때이다. 특히 $p < 0$이면, $K = \emptyset$이면, $K \ne \emptyset$이고 $p$가 $K$의 차원보다 크면 $C_p(K; R)$는 영가군이다.
2. (기저) $K^{(p)}$는 유한집합이다. $n = |K^{(p)}|$이고 $h$가 $K^{(p)}$의 나열이면 길이 $n$인 열 $e_{h(1)}, \dots, e_{h(n)}$은 $C_p(K; R)$의 기저이고, 따라서 $C_p(K; R)$는 자유 가군이다. 모든 $c \in C_p(K; R)$는
   $$
   c = \sum_{\sigma \in K^{(p)}} c(\sigma)\,e_\sigma
   $$
   이고, $a \in R^{K^{(p)}}$이고 $\sum_{\sigma \in K^{(p)}} a(\sigma)\,e_\sigma = c$이면 $a = c$이다.
3. (방향 기호) $p \ge 0$이고 $\sigma \in K^{(p)}$이며 $w$가 $\sigma$의 꼭짓점 열이면 $[w_0, \dots, w_p]$는 $C_p(K; R)$의 원소로서 $e_\sigma$이거나 $-e_\sigma$이다. $u^\sigma$가 $\sigma$의 크기순 꼭짓점 열이면 $[u^\sigma_0, \dots, u^\sigma_p] = e_\sigma$이므로, 모든 $c \in C_p(K; R)$는 $c = \sum_{\sigma \in K^{(p)}} c(\sigma)\,[u^\sigma_0, \dots, u^\sigma_p]$이다.
4. (준동형은 기저에서의 값으로 정해진다) $M$이 $R$-가군이고 $y : K^{(p)} \to M$이 함수이면, 모든 $\sigma \in K^{(p)}$에서 $T(e_\sigma) = y(\sigma)$인 $R$-준동형 $T : C_p(K; R) \to M$이 정확히 하나 있고, 그것은 모든 $c \in C_p(K; R)$에서 $T(c) = \sum_{\sigma \in K^{(p)}} c(\sigma)\,y(\sigma)$인 함수이다. 특히 두 $R$-준동형 $S, T : C_p(K; R) \to M$이 모든 $\sigma \in K^{(p)}$에서 $S(e_\sigma) = T(e_\sigma)$이면 $S = T$이다.
5. (부분 복합체) $L$이 $K$의 부분 복합체이면 $L^{(p)} \subseteq K^{(p)}$이고, 영으로 넓히기
   $$
   j_{L^{(p)}, K^{(p)}} : C_p(L; R) \to C_p(K; R)
   $$
   는 단사인 $R$-준동형이다. 이 사상은 모든 $\sigma \in L^{(p)}$에서 $C_p(L; R)$의 $e_\sigma$를 $C_p(K; R)$의 $e_\sigma$로 보내고, $p \ge 0$이고 $w$가 $\sigma$의 꼭짓점 열이면 $[w_0, \dots, w_p]_L$을 $[w_0, \dots, w_p]_K$로 보낸다. 그 상은 $K^{(p)} - L^{(p)}$의 모든 단체에서 값이 $0$인 $p$-사슬 전체이다. $L'$이 $L$의 부분 복합체이면 $j_{L^{(p)}, K^{(p)}} \circ j_{L'^{(p)}, L^{(p)}} = j_{L'^{(p)}, K^{(p)}}$이고, $j_{K^{(p)}, K^{(p)}}$는 항등함수이다.
6. (계수가 정역이나 체일 때) $n = |K^{(p)}|$라 하자.
   - (i) $R$가 [[integral-domain|정역]]이면 $C_p(K; R)$는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)의 뜻에서 자유 계수가 $n$인 자유 $R$-가군이다. 특히 $C_p(K)$의 자유 계수는 $n$이다.
   - (ii) $R$가 [[field|체]] $F$이면 $C_p(K; F)$와 그 두 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 $F$ 위의 벡터공간 $F^{K^{(p)}}$와 그 두 연산과 같고, $\dim_F C_p(K; F) = n$이다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$, $K^{(p)}$, $p$-simplices and the dimension of a complex are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with unity in the sense of the entry on modules; $R$-modules and the zero module are as there, $R$-homomorphisms as in the entry on module homomorphisms, bases as in the entry on independence and bases of modules, and free modules as in the entry on free modules. $R^X$ with its two operations, the point functions $e_x$, the extension by zero $j_{Y,X}$, listings of finite sets and sums $\sum_{x \in X}$ over a finite set are as in the entry on the free module on a finite set. Vertex sequences, increasing vertex sequences and the orientation symbol $[w_0, \dots, w_p]$ are as in the entry on vertex sequences and the orientation symbol.

**Chain groups.** For a simplicial complex $K$ and an integer $p$, the $R$-module
$$
C_p(K; R) = R^{K^{(p)}}
$$
of (1) of the entry on the free module on a finite set is called the **$p$-chain group** of $K$ (with coefficients in $R$), and its elements are called **$p$-chains** of $K$. If $R = \mathbb{Z}$ we abbreviate $C_p(K; \mathbb{Z})$ to $C_p(K)$. Thus a $p$-chain is a function $c : K^{(p)} \to R$ assigning an element of $R$ to each $p$-simplex, and sums and scalar multiples of $p$-chains are computed simplex by simplex. For $\sigma \in K^{(p)}$, $e_\sigma$ is the $p$-chain that is $1$ at $\sigma$ and $0$ at every other $p$-simplex.

The following hold, where $K$ is a simplicial complex and $p$ is an integer.

1. (When it is the zero module) $C_p(K; R)$ is the zero module exactly when $K^{(p)} = \emptyset$. In particular $C_p(K; R)$ is the zero module if $p < 0$, if $K = \emptyset$, or if $K \ne \emptyset$ and $p$ is larger than the dimension of $K$.
2. (Basis) $K^{(p)}$ is a finite set. If $n = |K^{(p)}|$ and $h$ is a listing of $K^{(p)}$, then the sequence $e_{h(1)}, \dots, e_{h(n)}$ of length $n$ is a basis of $C_p(K; R)$, so $C_p(K; R)$ is a free module. Every $c \in C_p(K; R)$ satisfies
   $$
   c = \sum_{\sigma \in K^{(p)}} c(\sigma)\,e_\sigma,
   $$
   and if $a \in R^{K^{(p)}}$ and $\sum_{\sigma \in K^{(p)}} a(\sigma)\,e_\sigma = c$, then $a = c$.
3. (Orientation symbols) If $p \ge 0$, $\sigma \in K^{(p)}$ and $w$ is a vertex sequence of $\sigma$, then $[w_0, \dots, w_p]$ is the element $e_\sigma$ or $-e_\sigma$ of $C_p(K; R)$. If $u^\sigma$ is the increasing vertex sequence of $\sigma$, then $[u^\sigma_0, \dots, u^\sigma_p] = e_\sigma$, so every $c \in C_p(K; R)$ satisfies $c = \sum_{\sigma \in K^{(p)}} c(\sigma)\,[u^\sigma_0, \dots, u^\sigma_p]$.
4. (Homomorphisms are determined by their values on the basis) If $M$ is an $R$-module and $y : K^{(p)} \to M$ is a function, then there is exactly one $R$-homomorphism $T : C_p(K; R) \to M$ with $T(e_\sigma) = y(\sigma)$ for all $\sigma \in K^{(p)}$, namely the function with $T(c) = \sum_{\sigma \in K^{(p)}} c(\sigma)\,y(\sigma)$ for all $c \in C_p(K; R)$. In particular, if two $R$-homomorphisms $S, T : C_p(K; R) \to M$ satisfy $S(e_\sigma) = T(e_\sigma)$ for all $\sigma \in K^{(p)}$, then $S = T$.
5. (Subcomplexes) If $L$ is a subcomplex of $K$, then $L^{(p)} \subseteq K^{(p)}$ and the extension by zero
   $$
   j_{L^{(p)}, K^{(p)}} : C_p(L; R) \to C_p(K; R)
   $$
   is an injective $R$-homomorphism. For every $\sigma \in L^{(p)}$ it sends $e_\sigma$ of $C_p(L; R)$ to $e_\sigma$ of $C_p(K; R)$, and if $p \ge 0$ and $w$ is a vertex sequence of $\sigma$ it sends $[w_0, \dots, w_p]_L$ to $[w_0, \dots, w_p]_K$. Its image is the set of $p$-chains whose value is $0$ at every simplex of $K^{(p)} - L^{(p)}$. If $L'$ is a subcomplex of $L$, then $j_{L^{(p)}, K^{(p)}} \circ j_{L'^{(p)}, L^{(p)}} = j_{L'^{(p)}, K^{(p)}}$, and $j_{K^{(p)}, K^{(p)}}$ is the identity function.
6. (Coefficients in a domain or a field) Let $n = |K^{(p)}|$.
   - (i) If $R$ is an integral domain, then $C_p(K; R)$ is a free $R$-module of free rank $n$ in the sense of (3) of the entry on the free rank of free modules over a domain. In particular the free rank of $C_p(K)$ is $n$.
   - (ii) If $R$ is a field $F$, then $C_p(K; F)$ with its two operations is the $F$-vector space $F^{K^{(p)}}$ of the entry on function spaces on a finite set with its two operations, and $\dim_F C_p(K; F) = n$.
:::

## 직관

$p$-사슬은 $p$-단체마다 계수를 하나씩 단 것입니다. $\mathbb{Z}$ 계수의 $1$-사슬 $2e_{\{0, 1\}} - e_{\{1, 2\}}$는 변 $\{0, 1\}$을 두 번, 변 $\{1, 2\}$를 거꾸로 한 번 지나는 것으로 읽을 수 있습니다. 형식적인 합으로 생각하던 것을, 이 사이트는 $p$-단체 전체의 집합 위의 함수 $c : K^{(p)} \to R$로 정의합니다. 그러면 사슬끼리의 합과 스칼라배가 단체마다의 계산이 되고, 한 단체에서만 $1$인 함수 $e_\sigma$들이 기저가 되는 것은 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]에서 이미 보인 사실입니다.

방향은 사슬군을 정의할 때 쓰지 않습니다. 사슬군의 기저는 단체마다 하나인 $e_\sigma$이고, 방향을 준 단체 $[w_0, \dots, w_p]$는 그 기저 원소이거나 그 $-1$배입니다. 꼭짓점이 정수이므로 크기순 꼭짓점 열의 기호가 바로 $e_\sigma$이고, 다른 꼭짓점 열은 자리 치환의 부호만큼 차이가 납니다.

$p$-단체가 하나도 없으면 $C_p(K; R)$는 영가군입니다. 음수 $p$와 복합체의 차원보다 큰 $p$가 그런 경우이고, 빈 복합체에서는 모든 $p$가 그런 경우입니다. $0$-사슬은 꼭짓점마다의 계수이므로 $K \ne \emptyset$이면 $C_0(K; R)$는 꼭짓점의 개수만큼의 길이를 갖는 기저를 가집니다.

## 증명

:::idea
모두 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 진술을 유한집합 $X = K^{(p)}$에 쓴 것이다. $K^{(p)}$가 언제 공집합인지와 부분 복합체에서 $L^{(p)} \subseteq K^{(p)}$인지는 단체 복합체와 부분 복합체 항목의 진술에서 읽는다.
:::

:::hint
(1)의 "영가군이 아니다" 쪽은 $\sigma \in K^{(p)}$에서 $e_\sigma$의 값이 $1 \ne 0$이라는 것으로 보입니다.
:::

:::proof
[[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 모든 정수 $p$에서 $K^{(p)}$는 $K$의 부분집합인 유한집합이다.

**(1)의 증명.** $K^{(p)} = \emptyset$이면 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (1)에 의해 $R^{K^{(p)}}$는 영가군이다. 거꾸로 $\sigma \in K^{(p)}$가 있으면 $e_\sigma(\sigma) = 1$이고 영원은 모든 값이 $0$인 함수이며 $R$에서 $1 \ne 0$이므로, 같은 (1)의 "$f = g$인 것은 정확히 모든 점에서 값이 같을 때"에 의해 $e_\sigma \ne 0$이다. 따라서 $C_p(K; R)$는 영가군이 아니다. 나머지 문장은 $K^{(p)} = \emptyset$인 경우를 나열한 것이다. $p < 0$이면 단체 복합체의 (2)에 의해 $K^{(p)} = \emptyset$이다. $K = \emptyset$이면 $K^{(p)} \subseteq K$이므로 $K^{(p)} = \emptyset$이다. $K \ne \emptyset$이고 $p$가 $K$의 차원보다 크면 단체 복합체의 (4)에 의해 $K^{(p)} = \emptyset$이다.

**(2)의 증명.** 기저는 유한집합 위의 자유 가군의 (4)를 $X = K^{(p)}$에 쓴 것이다. 두 등식은 같은 항목의 (3)이다.

**(3)의 증명.** [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 정의와 (3)에 의해 $[w_0, \dots, w_p]$는 $R^{K^{(p)}} = C_p(K; R)$의 원소 $e_\sigma$나 $-e_\sigma$이고, 같은 항목의 (1)에 의해 $[u^\sigma_0, \dots, u^\sigma_p] = e_\sigma$이다. 마지막 등식은 (2)의 첫 등식에서 $e_\sigma$를 $[u^\sigma_0, \dots, u^\sigma_p]$로 바꿔 쓴 것이다.

**(4)의 증명.** 유한집합 위의 자유 가군의 (5)를 $X = K^{(p)}$, $w = y$에 쓴 것이다.

**(5)의 증명.** [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $L^{(p)} = L \cap K^{(p)} \subseteq K^{(p)}$이고 $K^{(p)}$는 유한집합이다. 유한집합 위의 자유 가군의 (7)의 (i)을 $Y = L^{(p)}$, $X = K^{(p)}$에 쓰면 $j_{L^{(p)}, K^{(p)}}$는 단사인 $R$-준동형이고, $e_\sigma$를 $e_\sigma$로 보내며, 상에 대한 문장이 성립한다. 방향 기호에 대한 문장은 꼭짓점 열과 방향 기호의 (5)이다. $L'$이 $L$의 부분 복합체이면 부분 복합체와 뼈대의 (1)의 (ii)를 두 번 써서 $L'^{(p)} \subseteq L^{(p)} \subseteq K^{(p)}$이고, 합성과 항등함수에 대한 문장은 유한집합 위의 자유 가군의 (7)의 (iii)이다.

**(6)의 증명.** (i) (2)에 의해 $C_p(K; R)$에는 길이 $n$인 기저가 있으므로 자유 가군이고, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 그 자유 계수는 $n$이다. [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 둘째 문장이 따른다. (ii) 첫 문장은 유한집합 위의 자유 가군의 (8)의 (ii)이고, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\dim_F F^{K^{(p)}} = |K^{(p)}| = n$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레의 사슬]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하자. [[simplicial-complex-examples|단체 복합체의 예]]의 (2)에 의해 $P^{(0)} = \{\{0\}, \{1\}, \{2\}\}$, $P^{(1)} = \{\{0, 1\}, \{0, 2\}, \{1, 2\}\}$이고 다른 $p$에서는 $P^{(p)} = \emptyset$입니다. 따라서 $C_0(P; R)$와 $C_1(P; R)$는 각각 길이 $3$인 기저를 갖고, $p \ne 0, 1$이면 $C_p(P; R)$는 영가군입니다.

$\mathbb{Z}$ 계수의 $1$-사슬 $c = 2[0, 1] - [2, 1] + [0, 2]$를 기저로 써 봅니다. $(0, 1)$과 $(0, 2)$는 크기순 꼭짓점 열이므로 $[0, 1] = e_{\{0, 1\}}$, $[0, 2] = e_{\{0, 2\}}$이고, $(2, 1)$은 크기순 열 $(1, 2)$의 두 항을 맞바꾼 것이므로 $[2, 1] = -e_{\{1, 2\}}$입니다. 따라서
$$
c = 2e_{\{0, 1\}} + e_{\{1, 2\}} + e_{\{0, 2\}}
$$
이고, $c$는 $\{0, 1\}$에서 $2$, 나머지 두 변에서 $1$을 값으로 갖는 함수입니다.
:::

:::example[꽉 찬 단체의 사슬군의 크기]
$V$가 원소를 $n$개 갖는 정수의 집합이고 $K$가 $V$ 위의 꽉 찬 단체이면, 단체 복합체의 예의 (1)에 의해 $|K^{(p)}| = C(n, p + 1)$입니다. 따라서 (6)의 (i)에 의해 $C_p(K)$의 자유 계수는 $C(n, p + 1)$입니다. $n = 4$이면 $p = 0, 1, 2, 3$에서 차례로 $4, 6, 4, 1$이고, $p \ge 4$나 $p < 0$에서는 $C_p(K)$가 영가군입니다.
:::

:::counterexample[꼭짓점과 변이 같아도 2-사슬군은 다를 수 있다]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$와 단체의 둘레 $P$는 $0$-단체와 $1$-단체가 같으므로 $C_0(T; R) = C_0(P; R)$이고 $C_1(T; R) = C_1(P; R)$입니다. 그러나 $T^{(2)} = \{\{0, 1, 2\}\}$이고 $P^{(2)} = \emptyset$이므로, (1)에 의해 $C_2(T; R)$는 영가군이 아니고 $C_2(P; R)$는 영가군입니다. 사슬군은 꼭짓점과 변만이 아니라 복합체의 모든 단체에 따라 정해집니다.
:::

## 확인 질문

:::check[그래프 $G$의 복합체 $K(G)$에서 $C_2(K(G); R)$는?]
영가군입니다. 단체 복합체의 예의 (3)의 (i)에 의해 $K(G)^{(2)} = \emptyset$이므로 (1)을 씁니다.
:::

:::check[$\{0, 1, 2\}$ 위의 꽉 찬 단체에서 $[2, 0, 1] - [1, 0, 2]$를 $e_{\{0, 1, 2\}}$로 나타내면?]
$2e_{\{0, 1, 2\}}$입니다. $(2, 0, 1)$은 크기순 열 $(0, 1, 2)$의 자리를 길이 $3$인 순환치환으로 바꾼 것이어서 짝치환이고, $(1, 0, 2)$는 두 항을 맞바꾼 것입니다. 따라서 $[2, 0, 1] = e_{\{0, 1, 2\}}$, $[1, 0, 2] = -e_{\{0, 1, 2\}}$입니다. $R$에서 $1 + 1 = 0$이면 같은 원소가 $0$입니다.
:::

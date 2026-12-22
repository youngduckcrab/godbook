---
title: 세분 사슬 사상
title_en: Subdivision Chain Map
aliases: [세분 연산자, 사슬의 세분, subdivision operator, subdivision of chains, barycentric subdivision operator]
kind: definition
field: algebraic-topology
msc: ["55U10", "55U15"]
level: undergrad
summary: 단체 복합체 K 의 단체 하나를, 그 단체를 무게중심 세분한 같은 차원의 작은 단체들에 부호를 붙인 합으로 보내는 준동형의 열을 뿔 연산자로 차원이 낮은 단체부터 정하고 K 의 세분 사슬 사상이라 한다. 이것이 하나로 정해진다는 것, 작은 단체의 계수가 꼭짓점 열을 크기순 열과 비교한 치환의 부호라는 식, 경계 사상과 교환하고 첨가 사상을 지킨다는 것, 부분 복합체와 맞는다는 것을 보인다.
requires: [function, set-operations, mathematical-induction, maximum-of-finite-set, factorial, injective-surjective-bijective, sum-over-a-finite-set-in-an-abelian-group, sign-of-a-permutation, module, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, ordered-simplex-symbol, chain-group, boundary-map, boundary-of-boundary-is-zero, augmentation-and-reduced-homology, cone-is-acyclic, chain-map-and-induced-map, chain-map-of-a-simplicial-map, cone-carrier-lemma, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes]
sources:
  - ref: ivanov-alexander-sperner
    loc: "2. A lemma of Alexander 절, Subdivision of chains 소제목과 Corollary, pp. 9–10 (ivanov.txt:399–442); A.1. Barycentric subdivisions 절, Centers-generated subdivisions 소제목, p. 47 (ivanov.txt:2219–2241)"
    checked: original
    note: "출처는 원소가 2개인 체를 계수로 하는 사슬에서, 기하적 단체 복합체 S 의 아무 세분 S′ 과 m-단체 σ 에 대하여 σ 에 포함되는 S′ 의 m-단체 전체의 합을 ⟦σ⟧ 로 쓰고 선형으로 넓힌다('subdivision of α with respect to S′'). 무게중심 세분에서 이것은 이 항목의 (3)의 식을 그 체의 계수로 읽은 것이다. 그 체에서는 1 과 −1 이 같아 부호가 나타나지 않는다. 뒤의 Corollary 는 ∂⟦α⟧ = ⟦∂α⟧, 곧 이 항목의 (4)의 앞부분인데, 출처는 (n − 1)-단체가 n-단체 하나나 둘의 면이라는 성질을 'geometrically obvious' 라며 받아들여 증명한다. 이 항목은 그 성질을 쓰지 않고 뿔 연산자의 항등식으로 증명한다. 부록 A.1 은 세분을 뼈대의 차원에 대한 귀납으로 단체마다 가운데 점에서 둘레의 세분 위로 뿔을 붙여 만든다. 이 항목의 정의는 그 만들기를 사슬에서 따라 한 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.26, p. 65 (postol.txt:3305–3310)"
    checked: original
    note: "출처는 λ 를 'the chain map representing subdivision' 이라 부르고, 정의는 Munkres 의 책 17절에 맡긴다. 기호 λ 는 여기에서 가져왔다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것이다. 꼭짓점 열, 크기순 꼭짓점 열, 자리 치환 $\rho_w$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이고, $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 경계 사상 $\partial^K_p$는 [[boundary-map|경계 사상]]의 것이고, 첨가 사상 $\varepsilon^K$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 사슬 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이고, 단체 복합체의 사슬 복합체 $C(K; R)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 부분 복합체 안에 있는 사슬과 부분 복합체 안에서 만드는 뿔 $\kappa^{M,a}_q$는 [[cone-carrier-lemma|뿔 운반 보조정리]]의 것이다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, 무게중심 세분 $\operatorname{Sd} K$, 꼭대기 단체 $\operatorname{top}(s)$, 꼭짓점 열 $w$가 주는 단체 $F_w$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\sigma$ 위의 꽉 찬 단체 $\Delta_\sigma$는 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 것이다.

$K$가 단체 복합체라 하자. $\sigma \in K$이면 부분 복합체의 세분과 뿔 조건의 (1)과 (4)에 의해 $\operatorname{Sd} \Delta_\sigma$는 $\operatorname{Sd} K$의 부분 복합체이고 꼭짓점 $c(\sigma)$에서 뿔 조건을 만족한다. 그래서 $\operatorname{Sd} \Delta_\sigma$ 안에 있는 $\operatorname{Sd} K$의 $q$-사슬에서 $\kappa^{\operatorname{Sd} \Delta_\sigma,\, c(\sigma)}_q$가 정해진다. 아래에서는 이것을 $\kappa^{\sigma}_q$로 줄여 쓴다.

**세분 사슬 사상.** 정수 $p$마다 $R$-준동형
$$
\lambda^K_p : C_p(K; R) \to C_p(\operatorname{Sd} K; R)
$$
를 주는 열 $\lambda^K = (\lambda^K_p)_{p \in \mathbb{Z}}$로서 다음 세 조건을 모두 만족하는 것이 정확히 하나 있다(아래 (1)). 이것을 $K$의 ($R$ 계수) **세분 사슬 사상**(subdivision chain map)이라 한다.

- (a) $p < 0$이면 $\lambda^K_p$는 영 준동형이다.
- (b) 모든 $v \in V(K)$에서 $\lambda^K_0(e_{\{v\}}) = e_{\{c(\{v\})\}}$이다.
- (c) $p \ge 1$이고 $\sigma \in K^{(p)}$이면 $\lambda^K_{p-1}(\partial^K_p(e_\sigma))$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있고
  $$
  \lambda^K_p(e_\sigma) = \kappa^{\sigma}_{p-1}\bigl(\lambda^K_{p-1}(\partial^K_p(e_\sigma))\bigr)
  $$
  이다.

$\lambda^K_p$는 $R$에 따르지만 기호에 $R$를 적지 않는다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이다.

1. (하나로 정해진다) (a), (b), (c)를 모두 만족하는 열은 정확히 하나 있다.
2. (부분 복합체)
   - (i) $p \ge 0$이고 $\sigma \in K^{(p)}$이면 $\lambda^K_p(e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다.
   - (ii) $L$이 $K$의 부분 복합체이면 모든 정수 $p$에서
     $$
     \begin{aligned}
     &j_{(\operatorname{Sd} L)^{(p)},\, (\operatorname{Sd} K)^{(p)}} \circ \lambda^L_p \\
     &\quad = \lambda^K_p \circ j_{L^{(p)},\, K^{(p)}}
     \end{aligned}
     $$
     이다. 따라서 $x \in C_p(K; R)$가 $L$ 안에 있으면 $\lambda^K_p(x)$는 $\operatorname{Sd} L$ 안에 있다.
3. (식) $p \ge 0$이고 $\sigma \in K^{(p)}$라 하자. $\sigma$의 꼭짓점 열 전체의 집합을 $W_\sigma$라 하고, $w \in W_\sigma$에서 $\varepsilon_w = \operatorname{sgn}(\rho_w) \in \{1, -1\}$로 둔다. 그러면
   $$
   \lambda^K_p(e_\sigma) = \sum_{w \in W_\sigma} \varepsilon_w\, e_{F_w}
   $$
   이다. 서로 다른 $w$의 $F_w$는 서로 다르므로, 사슬 $\lambda^K_p(e_\sigma)$의 값은 꼭대기 단체가 $\sigma$인 $(p + 1)!$개의 $p$-단체에서 $1$이나 $-1$이고 다른 $p$-단체에서 $0$이다.
4. (사슬 사상과 첨가 사상) 모든 정수 $p$에서
   $$
   \partial^{\operatorname{Sd} K}_p \circ \lambda^K_p = \lambda^K_{p-1} \circ \partial^K_p
   $$
   이다. 곧 $\lambda^K$는 $C(K; R)$에서 $C(\operatorname{Sd} K; R)$로의 사슬 사상이다. 또 $\varepsilon^{\operatorname{Sd} K} \circ \lambda^K_0 = \varepsilon^K$이다.
:::

:::english
Simplicial complexes, $V(K)$, $K^{(p)}$ and the dimension of a complex are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with identity in the sense of the entry on modules, and $R$-homomorphisms and zero homomorphisms are as in the entry on module homomorphisms. The elements $e_x$ and the extension by zero $j_{Y,X}$ are as in the entry on free modules on finite sets, and the chain group $C_p(K; R)$ is as in the entry on chain groups. Vertex sequences, increasing vertex sequences and the position permutation $\rho_w$ are as in the entry on vertex sequences and oriented symbols, and $\operatorname{sgn}$ is the sign of a permutation. The boundary map $\partial^K_p$ and the augmentation map $\varepsilon^K$ are as in their entries. Chain maps are as in the entry on chain maps and induced maps, and the chain complex $C(K; R)$ of a simplicial complex is as in the entry on the chain map induced by a simplicial map. Chains lying in a subcomplex and the cone $\kappa^{M,a}_q$ formed in a subcomplex are as in the cone carrier lemma. The code $c(\sigma)$ is as in the entry on codes of finite sets of integers; the barycentric subdivision $\operatorname{Sd} K$, the top simplex $\operatorname{top}(s)$ and the simplex $F_w$ given by a vertex sequence $w$ are as in the entry on barycentric subdivision; the full simplex $\Delta_\sigma$ on $\sigma$ is as in the entry on subdivisions of subcomplexes.

Let $K$ be a simplicial complex. If $\sigma \in K$, then by (1) and (4) of the entry on subdivisions of subcomplexes $\operatorname{Sd} \Delta_\sigma$ is a subcomplex of $\operatorname{Sd} K$ satisfying the cone condition at the vertex $c(\sigma)$. Hence $\kappa^{\operatorname{Sd} \Delta_\sigma,\, c(\sigma)}_q$ is defined on the $q$-chains of $\operatorname{Sd} K$ that lie in $\operatorname{Sd} \Delta_\sigma$. Below it is abbreviated to $\kappa^{\sigma}_q$.

**Subdivision chain map.** There is exactly one sequence $\lambda^K = (\lambda^K_p)_{p \in \mathbb{Z}}$ of $R$-homomorphisms
$$
\lambda^K_p : C_p(K; R) \to C_p(\operatorname{Sd} K; R)
$$
satisfying all three of the following conditions (see (1) below). It is called the **subdivision chain map** of $K$ (with coefficients in $R$).

- (a) If $p < 0$, then $\lambda^K_p$ is the zero homomorphism.
- (b) For every $v \in V(K)$, $\lambda^K_0(e_{\{v\}}) = e_{\{c(\{v\})\}}$.
- (c) If $p \ge 1$ and $\sigma \in K^{(p)}$, then $\lambda^K_{p-1}(\partial^K_p(e_\sigma))$ lies in $\operatorname{Sd} \Delta_\sigma$ and
  $$
  \lambda^K_p(e_\sigma) = \kappa^{\sigma}_{p-1}\bigl(\lambda^K_{p-1}(\partial^K_p(e_\sigma))\bigr).
  $$

The map $\lambda^K_p$ depends on $R$, but $R$ is not shown in the notation.

The following hold. Below, $K$ is a simplicial complex.

1. (Well defined) There is exactly one sequence satisfying (a), (b) and (c).
2. (Subcomplexes)
   - (i) If $p \ge 0$ and $\sigma \in K^{(p)}$, then $\lambda^K_p(e_\sigma)$ lies in $\operatorname{Sd} \Delta_\sigma$.
   - (ii) If $L$ is a subcomplex of $K$, then for every integer $p$
     $$
     \begin{aligned}
     &j_{(\operatorname{Sd} L)^{(p)},\, (\operatorname{Sd} K)^{(p)}} \circ \lambda^L_p \\
     &\quad = \lambda^K_p \circ j_{L^{(p)},\, K^{(p)}}.
     \end{aligned}
     $$
     Hence if $x \in C_p(K; R)$ lies in $L$, then $\lambda^K_p(x)$ lies in $\operatorname{Sd} L$.
3. (Formula) Let $p \ge 0$ and $\sigma \in K^{(p)}$. Let $W_\sigma$ be the set of all vertex sequences of $\sigma$, and put $\varepsilon_w = \operatorname{sgn}(\rho_w) \in \{1, -1\}$ for $w \in W_\sigma$. Then
   $$
   \lambda^K_p(e_\sigma) = \sum_{w \in W_\sigma} \varepsilon_w\, e_{F_w}.
   $$
   Since distinct $w$ give distinct $F_w$, the value of the chain $\lambda^K_p(e_\sigma)$ is $1$ or $-1$ on the $(p + 1)!$ $p$-simplices whose top simplex is $\sigma$ and $0$ on the other $p$-simplices.
4. (Chain map and augmentation) For every integer $p$
   $$
   \partial^{\operatorname{Sd} K}_p \circ \lambda^K_p = \lambda^K_{p-1} \circ \partial^K_p.
   $$
   That is, $\lambda^K$ is a chain map from $C(K; R)$ to $C(\operatorname{Sd} K; R)$. Moreover, $\varepsilon^{\operatorname{Sd} K} \circ \lambda^K_0 = \varepsilon^K$.
:::

## 직관

삼각형을 무게중심 세분하면 작은 삼각형 여섯 개로 나뉩니다. 사슬의 말로는 큰 삼각형 $e_\sigma$를 작은 삼각형 여섯 개의 합으로 바꾸면 될 것 같습니다. 문제는 부호입니다. 이 사이트에서 $e_s$는 $s$의 꼭짓점을 크기순으로 늘어놓은 방향을 나타내므로, 작은 삼각형 가운데에는 큰 삼각형과 같은 방향인 것도 있고 반대 방향인 것도 있습니다. 반대인 것에는 $-1$을 곱해야 이웃한 작은 삼각형들이 함께 쓰는 변이 경계에서 지워집니다.

부호를 하나씩 정하는 대신 뿔을 씁니다. 큰 단체의 둘레를 먼저 세분해 두고, 둘레 위의 작은 단체마다 가운데 꼭짓점 $c(\sigma)$를 더합니다. 둘레를 세분한 사슬은 $\lambda(\partial e_\sigma)$이고, 가운데 꼭짓점을 더하는 것이 뿔 연산자 $\kappa^\sigma$입니다. 그래서 $\lambda(e_\sigma) = \kappa^\sigma(\lambda(\partial e_\sigma))$로 정하면 부호는 뿔 연산자의 식이 알아서 매깁니다. 뿔 연산자의 항등식이 $\partial \lambda = \lambda \partial$를 주고, 식을 풀어 쓰면 부호가 (3)의 치환의 부호로 나옵니다.

(3)의 식을 읽는 법은 이렇습니다. 꼭짓점 열 $w = (w_0, \dots, w_p)$는 "꼭짓점 $w_0$에서 시작해 $w_1$, $w_2$를 차례로 더해 가는" 작은 단체 $F_w$를 정하고, 그 계수는 $w$를 크기순으로 되돌리는 치환의 부호입니다.

$K$에 차원이 $1$ 이상인 단체가 있으면 $\lambda^K$는 단체 하나를 단체 여러 개의 합으로 보내므로, 어떤 단체 사상이 유도하는 사슬 사상도 아닙니다. [[cone-carrier-lemma|뿔 운반 보조정리]]처럼 아무 사슬 사상이나 다루는 도구가 필요해지는 까닭입니다.

## 증명

:::idea
차원에 대한 귀납이다. $\partial e_\sigma$에 나타나는 단체는 $\sigma$의 부분집합이므로, 낮은 차원에서 $\lambda(e_\tau)$가 $\operatorname{Sd} \Delta_\tau$ 안에 있으면 $\lambda(\partial e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. 그래서 (c)의 뿔을 만들 수 있고 결과도 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. 사슬 사상이라는 것은 뿔 연산자의 항등식 $\partial \kappa(x) = x - \kappa(\partial x)$에 $x = \lambda(\partial e_\sigma)$를 넣은 것이다. (3)의 식은 꼭짓점 열 $w$를 마지막 꼭짓점과 나머지로 나누어 귀납으로 얻는다.
:::

:::hint
(4)의 $p = 1$에서는 뿔 연산자의 항등식에 첨가 사상이 나타난다. $\varepsilon^{\operatorname{Sd} K}(\lambda^K_0(\partial^K_1(e_\sigma)))$는 얼마인가?
:::

:::hint
(3)에서 $w_p = u_k$라 하자($u$는 $\sigma$의 크기순 꼭짓점 열이다). $\partial e_\sigma$에서 $e_{\sigma - \{u_k\}}$의 부호는 $(-1)^k$이고, $c(\sigma)$는 $F_w$의 가장 큰 꼭짓점이므로 $c(\sigma)$를 더하는 뿔 연산자의 부호는 $(-1)^p$이다. $w$에서 마지막 꼭짓점을 뺄 때 부호가 어떻게 바뀌는지는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (4)가 말해 준다.
:::

:::proof
$K' = \operatorname{Sd} K$, $C_p = C_p(K; R)$, $C'_p = C_p(K'; R)$로 줄여 쓴다. "부분세분 (3)"처럼 쓴 것은 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 번호이고, "운반 (1)"처럼 쓴 것은 [[cone-carrier-lemma|뿔 운반 보조정리]]의 번호이다.

**(1)과 (2)의 (i).** *하나뿐이다.* $\lambda$와 $\lambda'$이 둘 다 (a), (b), (c)를 만족한다고 하자. $p < 0$이면 (a)에 의해, $p = 0$이면 (b)와 [[chain-group|사슬군]]의 (4)에 의해 $\lambda_p = \lambda'_p$이다. $K^{(0)}$의 원소는 모두 $v \in V(K)$인 $\{v\}$의 꼴이기 때문이다. $p \ge 1$이고 $\lambda_{p-1} = \lambda'_{p-1}$이면 (c)에 의해 모든 $\sigma \in K^{(p)}$에서 $\lambda_p(e_\sigma) = \lambda'_p(e_\sigma)$이고, 사슬군의 (4)에 의해 $\lambda_p = \lambda'_p$이다. [[mathematical-induction|수학적 귀납법]]에 의해 모든 $p$에서 같다.

*귀납으로 세울 명제.* 정수 $m \ge 0$마다 명제 $\Psi_m$을 다음으로 둔다. $0 \le q \le m$인 정수 $q$마다 $R$-준동형 $\lambda_q : C_q \to C'_q$를 주는 [[function|함수]] $(\lambda_q)_{0 \le q \le m}$이 있어서, (b)와 $1 \le p \le m$인 모든 $p$에서의 (c)가 성립하고, $0 \le q \le m$인 모든 $q$와 모든 $\sigma \in K^{(q)}$에서 $\lambda_q(e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. 위의 유일성 논법을 $q \le m$까지만 쓰면 이런 함수는 많아야 하나이다.

*$\Psi_0$.* $v \in V(K)$이고 $\sigma = \{v\}$이면 [[barycentric-subdivision|무게중심 세분]]의 (1)에 의해 $\{c(\sigma)\} \in K'^{(0)}$이다. 사슬군의 (4)로 (b)를 만족하는 $\lambda_0$을 정한다. 부분세분 (4)에 의해 $c(\sigma) \in V(\operatorname{Sd} \Delta_\sigma)$, 곧 $\{c(\sigma)\} \in \operatorname{Sd} \Delta_\sigma$이므로 운반 (1)의 (i)에 의해 $\lambda_0(e_\sigma) = e_{\{c(\sigma)\}}$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다.

*귀납 단계.* $m \ge 0$이고 $\Psi_m$이 성립한다고 하자. $p = m + 1$로 두고 $\sigma \in K^{(p)}$를 잡는다. $u$가 $\sigma$의 크기순 꼭짓점 열이고 $\tau_k = \sigma - \{u_k\}$이면 [[boundary-map|경계 사상]]의 (2)의 (i)에 의해 $\tau_k \in K^{(p-1)}$이고
$$
\begin{aligned}
&\lambda_{p-1}\bigl(\partial^K_p(e_\sigma)\bigr) \\
&\quad = \sum_{k=0}^{p} (-1)^k \lambda_{p-1}(e_{\tau_k})
\end{aligned}
$$
이다. $\Psi_m$에 의해 $\lambda_{p-1}(e_{\tau_k})$는 $\operatorname{Sd} \Delta_{\tau_k}$ 안에 있고, $\tau_k \subseteq \sigma$이므로 부분세분 (3)에 의해 $\operatorname{Sd} \Delta_{\tau_k} \subseteq \operatorname{Sd} \Delta_\sigma$이다. 운반 (1)의 (ii)와 (i)에 의해 각 항과 그 합은 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. 따라서 (c)의 오른쪽이 정해지고, 사슬군의 (4)로 모든 $\sigma \in K^{(p)}$에서 (c)의 식을 만족하는 $R$-준동형 $\lambda_p : C_p \to C'_p$를 정할 수 있다. 운반 (2)의 (i)에 의해 $\lambda_p(e_\sigma)$는 $\operatorname{Sd} \Delta_\sigma$ 안에 있다. 이 $\lambda_p$를 더한 함수가 $\Psi_{m+1}$의 함수이다. 수학적 귀납법에 의해 $m \ge 0$인 모든 정수 $m$에서 $\Psi_m$이 성립한다.

*열 $\lambda^K$.* $K = \emptyset$이면 $d = 0$으로, $K \ne \emptyset$이면 $d$를 $K$의 차원으로 두고 $\Psi_d$의 함수 $(\lambda_q)_{0 \le q \le d}$를 잡는다. $p < 0$이거나 $p > d$인 정수 $p$에서는 $\lambda_p : C_p \to C'_p$를 영 준동형으로 정한다. (a)와 (b)는 성립하고, $1 \le p \le d$이면 (c)가 성립한다. $p > d$이면 $K^{(p)} = \emptyset$이므로 (c)에는 조건이 없다. 이것으로 (1)이 증명되었다. $p > d$이면 (2)의 (i)에도 조건이 없으므로 (2)의 (i)은 $\Psi_d$에서 나온다.

**(2)의 (ii).** $L$이 $K$의 부분 복합체라 하고 $L' = \operatorname{Sd} L$로 둔다. 부분세분 (1)에 의해 $L'$은 $K'$의 부분 복합체이다. $i_p = j_{L^{(p)}, K^{(p)}}$, $i'_p = j_{L'^{(p)}, K'^{(p)}}$로 쓰고 $i'_p \circ \lambda^L_p = \lambda^K_p \circ i_p$를 $p$에 대한 귀납으로 보인다. $p < 0$이면 양변이 영 준동형이다. 사슬군의 (4)에 의해, $p \ge 0$이면 모든 $\sigma \in L^{(p)}$에서 양변의 $e_\sigma$에서의 값이 같음을 보이면 된다. 사슬군의 (5)에 의해 $i_p$와 $i'_p$는 $e_\rho$를 $e_\rho$로 보낸다.

$p = 0$이고 $\sigma = \{v\}$이면 양변의 값은 둘 다 $e_{\{c(\{v\})\}}$이다.

$p \ge 1$이고 $p - 1$에서 등식이 성립한다고 하자. $\sigma \in L^{(p)}$이고 $M = \operatorname{Sd} \Delta_\sigma$라 하자. $\Delta_\sigma$는 $\sigma$만으로 정해지므로 $M$은 $L$에서 보나 $K$에서 보나 같은 복합체이고, $L'$과 $K'$의 부분 복합체이다. $x = \lambda^L_{p-1}(\partial^L_p(e_\sigma))$로 둔다. 귀납 가정과 경계 사상의 (6)에 의해
$$
\begin{aligned}
i'_{p-1}(x) &= \lambda^K_{p-1}\bigl(i_{p-1}(\partial^L_p(e_\sigma))\bigr) \\
&= \lambda^K_{p-1}\bigl(\partial^K_p(e_\sigma)\bigr)
\end{aligned}
$$
이다. $x$는 $M$ 안에 있는 $L'$의 사슬이다. $y$를 $M$의 사슬로 본 $x$라 하면 사슬군의 (5)에 의해
$$
\begin{aligned}
&i'_{p-1} \circ j_{M^{(p-1)}, L'^{(p-1)}} \\
&\quad = j_{M^{(p-1)}, K'^{(p-1)}}
\end{aligned}
$$
이므로 $y$는 $M$의 사슬로 본 $i'_{p-1}(x)$이기도 하다. $\kappa$를 $M$에서 $c(\sigma)$의 뿔 연산자 $C_{p-1}(M; R) \to C_p(M; R)$라 하면, $M$ 안에서 만드는 뿔의 정의와 사슬군의 (5)에 의해
$$
\begin{aligned}
i'_p\bigl(\lambda^L_p(e_\sigma)\bigr) &= i'_p\bigl(j_{M^{(p)}, L'^{(p)}}(\kappa(y))\bigr) \\
&= j_{M^{(p)}, K'^{(p)}}(\kappa(y)) \\
&= \lambda^K_p(e_\sigma)
\end{aligned}
$$
이다. 이것으로 귀납이 끝난다.

$x \in C_p$가 $L$ 안에 있으면 $x = i_p(x')$인 $x' \in C_p(L; R)$가 있고, $\lambda^K_p(x) = i'_p(\lambda^L_p(x'))$는 $i'_p$의 상에 들므로 $\operatorname{Sd} L$ 안에 있다.

**(3)** $p$에 대한 귀납으로 식을 보인다. $p = 0$이고 $\sigma = \{v\}$이면 꼭짓점 열은 $w = (v)$ 하나이고 $\rho_w$는 항등치환이므로 $\varepsilon_w = 1$이며([[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)), $F_w = \{c(\{v\})\}$이다. 식은 (b)이다.

$p \ge 1$이고 $p - 1$에서 식이 성립한다고 하자. $\sigma \in K^{(p)}$의 크기순 꼭짓점 열을 $u$, $\tau_k = \sigma - \{u_k\}$라 한다. $w \in W_\sigma$에 대하여 $w_p = u_k$인 $k$를 $k(w)$로 쓰고 $w' = (w_0, \dots, w_{p-1})$로 둔다. 꼭짓점 열과 방향 기호의 (4)에서 $i = p$인 경우에 의해 $w' = w^{\setminus p}$는 $\tau_{k(w)}$의 꼭짓점 열이다. 거꾸로 $\tau_k$의 꼭짓점 열 $t$의 끝에 $u_k$를 붙이면 $\sigma$의 꼭짓점 열이 된다. 따라서 $k \in \{0, \dots, p\}$마다 $w$에 $w'$을 대응시키는 함수는 $\{w \in W_\sigma : k(w) = k\}$에서 $W_{\tau_k}$로의 [[injective-surjective-bijective|전단사]]이다. 귀납 가정과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3), (8)에 의해
$$
\begin{aligned}
&\lambda^K_{p-1}\bigl(\partial^K_p(e_\sigma)\bigr) \\
&\quad = \sum_{k=0}^{p} (-1)^k \sum_{t \in W_{\tau_k}} \varepsilon_t\, e_{F_t} \\
&\quad = \sum_{w \in W_\sigma} (-1)^{k(w)} \varepsilon_{w'}\, e_{F_{w'}}
\end{aligned}
$$
이다.

이제 $\kappa^\sigma_{p-1}(e_{F_{w'}})$을 구한다. 무게중심 세분의 (3)의 (v)와 $F_w$의 정의에 의해 $F_{w'}$의 원소는 $c(\{w_0, \dots, w_i\})$ ($0 \le i \le p - 1$)이고 $F_w = F_{w'} \cup \{c(\sigma)\}$이며, $F_w$의 크기순 꼭짓점 열의 마지막 항은 $c(\sigma)$이다. 따라서 $c(\sigma) \notin F_{w'}$이고 경계 사상의 (1)에 의해 $\operatorname{pos}_{F_w}(c(\sigma)) = p$이다. $\kappa^\sigma_{p-1}$은 $\operatorname{Sd} \Delta_\sigma$의 뿔 연산자의 값을 $K'$의 사슬로 본 것이므로, [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (1)에 의해
$$
\kappa^\sigma_{p-1}(e_{F_{w'}}) = (-1)^p e_{F_w}
$$
이다. 운반 (2)의 (i)에 의해 $\kappa^\sigma_{p-1}$은 합과 스칼라배를 지키므로 (c)에서
$$
\begin{aligned}
&\lambda^K_p(e_\sigma) \\
&\quad = \sum_{w \in W_\sigma} (-1)^{p + k(w)} \varepsilon_{w'}\, e_{F_w}
\end{aligned}
$$
를 얻는다.

남은 것은 부호이다. 방향 기호의 정의에 의해 $[w_0, \dots, w_p] = \varepsilon_w e_\sigma$이고 $[w'_0, \dots, w'_{p-1}] = \varepsilon_{w'} e_{\tau_{k(w)}}$이다. 꼭짓점 열과 방향 기호의 (4)에서 $i = p$, $\rho_w(p) = k(w)$인 경우는
$$
\varepsilon_{w'}\, e_{\tau_{k(w)}} = (-1)^{p + k(w)} \varepsilon_w\, e_{\tau_{k(w)}}
$$
이다. 양변의 $\tau_{k(w)}$에서의 값을 견주면 $R$에서 $\varepsilon_{w'} = (-1)^{p + k(w)} \varepsilon_w$이고, 양변에 $(-1)^{p + k(w)}$을 곱하면 $(-1)^{p + k(w)} \varepsilon_{w'} = \varepsilon_w$이다. 이것으로 식이 증명되었다.

마지막 문장. 무게중심 세분의 (3)의 (v)에 의해 $w$에 $F_w$를 대응시키는 함수는 $W_\sigma$에서 $\{s \in K'^{(p)} : \operatorname{top}(s) = \sigma\}$로의 전단사이고 이 집합의 원소는 $(p + 1)!$개이다([[factorial|계승]]). 따라서 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)와 아벨군 값의 유한집합 위의 합의 (4)의 (iv)에 의해 $\lambda^K_p(e_\sigma)$의 $F_w$에서의 값은 $\varepsilon_w$이고, 다른 $p$-단체에서의 값은 $0$이다.

**(4)** *첨가 사상.* $\varepsilon^{K'} \circ \lambda^K_0$과 $\varepsilon^K$는 $R$-준동형이고, 모든 $v \in V(K)$에서 $e_{\{v\}}$를 $1$로 보내므로 사슬군의 (4)에 의해 같다.

*사슬 사상.* $p$에 대한 귀납으로 보인다. $p \le 0$이면 경계 사상의 (5)에 의해 $\partial^{K'}_p$와 $\partial^K_p$가 영 준동형이므로 양변은 영 준동형이다. $p \ge 1$이고 $p - 1$에서 등식이 성립한다고 하자. 사슬군의 (4)에 의해 $\sigma \in K^{(p)}$에서 $e_\sigma$에서의 값만 견주면 된다. $x = \lambda^K_{p-1}(\partial^K_p(e_\sigma))$로 두면 (c)에 의해 $\lambda^K_p(e_\sigma) = \kappa^\sigma_{p-1}(x)$이므로, 보일 것은 $\partial^{K'}_p(\kappa^\sigma_{p-1}(x)) = x$이다.

$p = 1$이면 앞에서 보인 등식과 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)에 의해 $\varepsilon^{K'}(x) = \varepsilon^K(\partial^K_1(e_\sigma)) = 0$이다. 운반 (2)의 (iii)에 의해 $\partial^{K'}_1(\kappa^\sigma_0(x)) = x$이다.

$p \ge 2$이면 귀납 가정과 [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해
$$
\begin{aligned}
\partial^{K'}_{p-1}(x) &= \lambda^K_{p-2}\bigl(\partial^K_{p-1}(\partial^K_p(e_\sigma))\bigr) \\
&= 0
\end{aligned}
$$
이다. 운반 (2)의 (ii)에 의해 $\partial^{K'}_p(\kappa^\sigma_{p-1}(x)) = x$이다.
:::

## 예시와 반례

:::example[변 하나의 세분]
$a < b$인 정수 $a$, $b$로 $\sigma = \{a, b\} \in K$라 하고 $\alpha = c(\{a\})$, $\beta = c(\{b\})$, $\gamma = c(\{a, b\})$라 합시다. $\alpha < \gamma$이고 $\beta < \gamma$입니다. (c)로 계산하면
$$
\begin{aligned}
\lambda^K_0\bigl(\partial^K_1(e_\sigma)\bigr) &= e_{\{\beta\}} - e_{\{\alpha\}}, \\
\lambda^K_1(e_\sigma) &= [\gamma, \beta] - [\gamma, \alpha] \\
&= e_{\{\alpha, \gamma\}} - e_{\{\beta, \gamma\}}
\end{aligned}
$$
입니다. (3)의 식으로도 같습니다. 꼭짓점 열 $(a, b)$는 $F = \{\alpha, \gamma\}$와 부호 $1$을, $(b, a)$는 $F = \{\beta, \gamma\}$와 부호 $-1$을 줍니다. $\lambda^K_1(e_\sigma) = [\alpha, \gamma] + [\gamma, \beta]$로 쓰면 $a$에서 가운데로, 가운데에서 $b$로 가는 길이라는 것이 보입니다. 경계는 $e_{\{\beta\}} - e_{\{\alpha\}}$입니다. $a < b$라도 $\alpha > \beta$일 수 있지만(예를 들어 $c(\{-1\}) = 2$, $c(\{0\}) = 1$입니다) 이 계산에는 $\alpha$와 $\beta$의 크기가 쓰이지 않습니다.
:::

:::counterexample[부호 없이 더한 작은 변의 합]
위의 변에서 부호를 빼고 $T(e_\sigma) = e_{\{\alpha, \gamma\}} + e_{\{\beta, \gamma\}}$로 두면
$$
\begin{aligned}
&\partial_1\bigl(T(e_\sigma)\bigr) \\
&\quad = 2e_{\{\gamma\}} - e_{\{\alpha\}} - e_{\{\beta\}}
\end{aligned}
$$
입니다. 계수가 $\mathbb{Z}$이면 이것은 $\lambda^K_0(\partial^K_1(e_\sigma)) = e_{\{\beta\}} - e_{\{\alpha\}}$와 다르므로 (4)의 등식이 깨집니다. $R$에서 $1 + 1 = 0$이면 $-1 = 1$이므로 $T(e_\sigma) = \lambda^K_1(e_\sigma)$이고, 이때는 부호를 적지 않아도 됩니다.
:::

:::example[꼭짓점만 있는 복합체와 빈 복합체]
$K$의 모든 단체가 원소를 하나만 가지면 $\lambda^K$는 $e_{\{v\}}$를 $e_{\{c(\{v\})\}}$로 보내는 $\lambda^K_0$만 남고 다른 차원의 $\lambda^K_p$는 영 준동형입니다. 꼭짓점의 이름을 $v$에서 $c(\{v\})$로 바꾸는 단체 동형사상이 유도하는 사슬 사상과 같습니다. $K = \emptyset$이면 $\operatorname{Sd} K = \emptyset$이고 모든 $\lambda^K_p$는 영가군 사이의 영 준동형입니다.
:::

## 확인 질문

:::check[삼각형 $\{0, 1, 2\}$의 세분에서 $F_w$의 계수]
$\sigma = \{0, 1, 2\}$이고 $w = (2, 0, 1)$일 때 $F_w$와, $\lambda^K_2(e_\sigma)$에서 $e_{F_w}$의 계수는 무엇입니까?

---

$F_w = \{c(\{2\}), c(\{0, 2\}), c(\{0, 1, 2\})\} = \{16, 17, 21\}$입니다. 크기순 꼭짓점 열이 $(0, 1, 2)$이므로 자리 치환 $\rho_w$는 $\rho_w(0) = 2$, $\rho_w(1) = 0$, $\rho_w(2) = 1$인 치환이고, 길이가 $3$인 순환치환이므로 짝치환입니다. 계수는 $1$입니다.
:::

:::check[뿔 연산자의 값이 $0$이 되는 항]
[[cone-is-acyclic|뿔 연산자]]는 꼭대기 꼭짓점을 이미 품은 단체를 $0$으로 보냅니다. (c)의 $\kappa^\sigma_{p-1}(\lambda^K_{p-1}(\partial^K_p(e_\sigma)))$에서 그런 항이 생깁니까?

---

생기지 않습니다. $\lambda^K_{p-1}(\partial^K_p(e_\sigma))$에 나타나는 단체 $F_{w'}$의 꼭짓점은 $\sigma$의 진부분집합의 번호이고, 번호는 집합을 정하므로 $c(\sigma)$는 그 가운데 없습니다. 그래서 $(p + 1)!$개의 항이 모두 남습니다.
:::

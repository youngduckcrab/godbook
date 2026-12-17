---
title: 뿔 연산자와 뿔의 비순환성
title_en: The Cone Operator and Acyclicity of Cones
aliases: [뿔 연산자, 뿔 조건, 뿔은 비순환이다, 꽉 찬 단체는 비순환이다, cone operator, cones are acyclic, a full simplex is acyclic]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 복합체의 모든 단체에 꼭짓점 w 를 더한 것이 다시 단체이면, 단체마다 w 를 앞에 붙이는 뿔 연산자 κ 가 차원이 1 이상인 곳에서 ∂κ + κ∂ = 항등을, 차원 0 에서 ∂κ(x) = x − ε(x)e_{w} 를 만족한다. 그래서 그런 복합체의 모든 순환은 경계가 되어 복합체가 모든 계수환에서 비순환이다. 뿔, 꽉 찬 단체, 복합체의 한 단체 위의 꽉 찬 단체가 이 조건을 만족한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, even-and-odd, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, homology-of-small-complexes, augmentation-and-reduced-homology]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Example 4.1.5, p.57; Definition 4.1.15 뒤의 뿔 문단과 Theorem 4.1.11, p.58"
    checked: original
    note: "출처는 복합체 K 의 단체 σ = [a_0, …, a_p] 마다 [w, a_0, …, a_p] 와 그 모든 부분을 넣어 뿔 w ∗ K 를 만들고, Theorem 4.1.11 에서 뿔의 축약 호몰로지가 모든 p 에서 0 이라고 진술한다. 그 정리 바로 뒤의 문단은 증명 대신 점의 축약 호몰로지가 0 이라고 적고, 차원이 1 보다 큰 단체가 한 차원 낮은 단체의 뿔이므로 그 호몰로지를 안다고 적고, 다음 문단은 상대 호몰로지로 넘어간다. 이 항목의 (3)과 (4)가 Theorem 4.1.11 에 해당하고, (5)는 꼭짓점이 둘인 꽉 찬 단체(차원 1)까지 모든 꽉 찬 단체를 다룬다. 이 항목은 기호 ∗ 를 쓰지 않고 뿔 연산자 κ^w_p 로 증명한다. Example 4.1.5(p.57)는 대각선으로 나눈 속 찬 정사각형에서 H_1 = 0 을 계산하며, 이 항목의 예시 '대각선으로 나눈 정사각형의 둘레를 메우는 사슬' 의 복합체와 같다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:55–60"
    checked: original
    note: "출처는 연결이고 k > 0 인 모든 H_k(Δ; R) 가 0 인 복합체를 R-acyclic 이라 부르고, 축약 가능한 복합체는 모든 R 에서 R-acyclic 이라고 적은 뒤(55–56) 축약 호몰로지를 정의한다(56–60). 이 사이트의 비순환은 첨가 사상과 축약 호몰로지의 (4)에 의해 이 조건과 같고, 이 항목의 (3)의 결론이 그 뜻의 비순환이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.11 뒤 문단과 Thm 4.2.1 을 원문으로, 자유로운 단체의 극대성 논법과 반례 제목을 확인"
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 뿔 $\operatorname{Cone}_w(K)$와 꽉 찬 단체는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $R$-준동형, 영 준동형, 동형사상은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것이다. 크기순 꼭짓점 열, 꼭짓점 열, 방향 기호 $[w_0, \dots, w_p]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이고, 경계 사상 $\partial_p$와 자리 $\operatorname{pos}_\sigma(x)$는 [[boundary-map|경계 사상]]의 것이다. $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 첨가 사상 $\varepsilon$, 축약 호몰로지 $\tilde{H}_p(K; R)$, $R$ 계수로 비순환, $\varphi_v$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다.

**뿔 조건.** $K$가 단체 복합체이고 $w \in V(K)$일 때, $K$의 모든 단체 $\rho$에서 $\rho \cup \{w\} \in K$이면 $K$가 꼭짓점 $w$에서 **뿔 조건**을 만족한다고 한다.

**뿔 연산자.** $K$가 꼭짓점 $w$에서 뿔 조건을 만족한다고 하자. 정수 $p \ge 0$과 $\sigma \in K^{(p)}$에서, $u$가 $\sigma$의 크기순 꼭짓점 열이고 $w \notin \sigma$이면 $(w, u_0, \dots, u_p)$는 $(p+1)$-단체 $\sigma \cup \{w\}$의 꼭짓점 열이다(아래 (1)). 그래서 모든 $\sigma \in K^{(p)}$에서
$$
\kappa^w_p(e_\sigma) =
\begin{cases}
[w, u_0, \dots, u_p] & (w \notin \sigma) \\
0 & (w \in \sigma)
\end{cases}
$$
인 $R$-준동형 $\kappa^w_p : C_p(K; R) \to C_{p+1}(K; R)$를 [[chain-group|사슬군]]의 (4)로 정한다. $p < 0$이면 $\kappa^w_p : C_p(K; R) \to C_{p+1}(K; R)$를 영 준동형으로 정한다. $\kappa^w_p$를 $w$의 ($R$ 계수) **뿔 연산자**(cone operator)라 한다.

다음이 성립한다. (1)과 (2)에서 $K$는 꼭짓점 $w$에서 뿔 조건을 만족하는 단체 복합체이다.

1. (값) $p \ge 0$이고 $\sigma \in K^{(p)}$이며 $w \notin \sigma$이고 $u$가 $\sigma$의 크기순 꼭짓점 열이라 하자. 그러면 $\sigma \cup \{w\} \in K^{(p+1)}$이고 $(w, u_0, \dots, u_p)$는 그 꼭짓점 열이며
   $$
   \kappa^w_p(e_\sigma) = (-1)^{\operatorname{pos}_{\sigma \cup \{w\}}(w)}\, e_{\sigma \cup \{w\}}
   $$
   이다. 거꾸로 $\rho \in K^{(p+1)}$이고 $w \in \rho$이면 $\rho - \{w\} \in K^{(p)}$이고 $\kappa^w_p(e_{\rho - \{w\}}) = (-1)^{\operatorname{pos}_\rho(w)} e_\rho$이다.
2. (뿔 연산자의 항등식)
   - (i) $p \ge 1$이면 모든 $x \in C_p(K; R)$에서
     $$
     \begin{aligned}
     &\partial_{p+1}(\kappa^w_p(x)) \\
     &\quad + \kappa^w_{p-1}(\partial_p(x)) = x
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $x \in C_0(K; R)$에서 $\partial_1(\kappa^w_0(x)) = x - \varepsilon(x)\, e_{\{w\}}$이다.
3. (비순환) 어떤 꼭짓점 $w$에서 뿔 조건을 만족하는 단체 복합체 $K$는 모든 $R$에서 $R$ 계수로 비순환이다. 자세히는, $p \ge 1$이면 모든 $z \in Z_p(K; R)$에서 $z = \partial_{p+1}(\kappa^w_p(z))$이고, $\varepsilon(x) = 0$인 모든 $x \in C_0(K; R)$에서 $x = \partial_1(\kappa^w_0(x))$이다. 따라서 $\varphi_w : R \to H_0(K; R)$는 동형사상이고, $p \ne 0$인 모든 정수 $p$에서 $H_p(K; R)$는 영가군이다.
4. (뿔) $K$가 단체 복합체이고 $w \in \mathbb{Z} - V(K)$이면 $\operatorname{Cone}_w(K)$는 꼭짓점 $w$에서 뿔 조건을 만족하고, 따라서 모든 $R$에서 $R$ 계수로 비순환이다. $K$가 빈 복합체이어도 그렇다.
5. (꽉 찬 단체) $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 $V$ 위의 꽉 찬 단체는 모든 $w \in V$에서 뿔 조건을 만족하고, 따라서 모든 $R$에서 $R$ 계수로 비순환이다. 특히 $K$가 단체 복합체이고 $\sigma \in K$이면 $\sigma$ 위의 꽉 찬 단체는 $R$ 계수로 비순환인 $K$의 부분 복합체이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. Cones $\operatorname{Cone}_w(K)$ and full simplices are as in the entry on examples of simplicial complexes. $R$ is a commutative ring with identity, chains, vertex sequences, orientation symbols, boundary maps, positions $\operatorname{pos}_\sigma(x)$, cycles, boundaries, homology, the augmentation $\varepsilon$, reduced homology, acyclicity and $\varphi_v$ are as in the earlier entries.

**Cone condition.** A simplicial complex $K$ with $w \in V(K)$ satisfies the **cone condition** at the vertex $w$ if $\rho \cup \{w\} \in K$ for every simplex $\rho$ of $K$.

**Cone operator.** Suppose $K$ satisfies the cone condition at $w$. For $p \ge 0$, the $R$-homomorphism $\kappa^w_p : C_p(K; R) \to C_{p+1}(K; R)$ is defined on the basis by $\kappa^w_p(e_\sigma) = [w, u_0, \dots, u_p]$ if $w \notin \sigma$ and $\kappa^w_p(e_\sigma) = 0$ if $w \in \sigma$, where $u$ is the increasing vertex sequence of $\sigma$; for $p < 0$ it is the zero homomorphism. It is called the **cone operator** of $w$.

The following hold. In (1) and (2), $K$ satisfies the cone condition at $w$.

1. (Values) If $p \ge 0$, $\sigma \in K^{(p)}$, $w \notin \sigma$ and $u$ is the increasing vertex sequence of $\sigma$, then $\sigma \cup \{w\} \in K^{(p+1)}$, $(w, u_0, \dots, u_p)$ is a vertex sequence of it, and $\kappa^w_p(e_\sigma) = (-1)^{\operatorname{pos}_{\sigma \cup \{w\}}(w)} e_{\sigma \cup \{w\}}$. Conversely, if $\rho \in K^{(p+1)}$ and $w \in \rho$, then $\rho - \{w\} \in K^{(p)}$ and $\kappa^w_p(e_{\rho - \{w\}}) = (-1)^{\operatorname{pos}_\rho(w)} e_\rho$.
2. (Identity for the cone operator) (i) If $p \ge 1$, then $\partial_{p+1}(\kappa^w_p(x)) + \kappa^w_{p-1}(\partial_p(x)) = x$ for all $x \in C_p(K; R)$. (ii) $\partial_1(\kappa^w_0(x)) = x - \varepsilon(x) e_{\{w\}}$ for all $x \in C_0(K; R)$.
3. (Acyclicity) A simplicial complex satisfying the cone condition at some vertex $w$ is acyclic with coefficients in $R$ for every $R$. More precisely, $z = \partial_{p+1}(\kappa^w_p(z))$ for every $z \in Z_p(K; R)$ with $p \ge 1$, and $x = \partial_1(\kappa^w_0(x))$ for every $x \in C_0(K; R)$ with $\varepsilon(x) = 0$. Hence $\varphi_w : R \to H_0(K; R)$ is an isomorphism and $H_p(K; R)$ is the zero module for every integer $p \ne 0$.
4. (Cones) If $K$ is a simplicial complex and $w \in \mathbb{Z} - V(K)$, then $\operatorname{Cone}_w(K)$ satisfies the cone condition at $w$ and is therefore acyclic with coefficients in every $R$, even when $K$ is empty.
5. (Full simplices) If $V$ is a nonempty finite subset of $\mathbb{Z}$, the full simplex on $V$ satisfies the cone condition at every $w \in V$ and is acyclic with coefficients in every $R$. In particular, if $\sigma \in K$, the full simplex on $\sigma$ is a subcomplex of $K$ which is acyclic with coefficients in $R$.

The proof uses the rules of integer arithmetic.
:::

## 직관

뿔 조건은 꼭짓점 $w$를 모든 단체에 이어 붙일 수 있다는 것입니다. 그러면 단체 $\sigma$마다 $w$를 꼭대기로 하는 한 차원 높은 단체가 있고, 뿔 연산자는 $\sigma$를 그 단체로 보냅니다. 그 단체의 경계에는 $\sigma$ 자신과, $\sigma$에서 꼭짓점 하나를 뺀 단체마다 $w$를 더한 단체가 나오는데, 뒤의 것들을 모은 것이 바로 $\sigma$의 경계에 뿔 연산자를 쓴 것입니다(부호는 반대입니다). 그래서 "뿔의 경계 = 원래 단체 − 경계의 뿔", 곧 (2)의 항등식이 나옵니다.

순환은 경계가 $0$이므로 둘째 항이 사라지고, 순환 $z$는 자기 뿔 $\kappa^w_p(z)$의 경계가 됩니다. 구멍을 두르는 순환이 있어도 $w$까지 덮개를 씌우면 그 덮개가 구멍을 메웁니다. 차원 $0$에서는 사정이 다릅니다. 꼭짓점 $v$의 뿔은 변 $\{w, v\}$이고 그 경계는 $e_{\{v\}} - e_{\{w\}}$이므로, $0$-사슬 $x$는 자기 뿔의 경계와 계수의 합 $\varepsilon(x)$만큼 $w$에서 차이가 납니다. 그래서 $0$차원에서는 계수의 합이 $0$인 사슬만 경계가 되고, $H_0$은 $0$이 되지 않고 $R$과 동형으로 남습니다.

뿔 조건은 비순환이기 위한 충분조건일 뿐입니다. 아래 확인 질문처럼 비순환인 복합체에서도 어떤 꼭짓점은 이 조건을 만족하지 않을 수 있습니다.

## 증명

:::idea
뿔 연산자가 준동형이므로 (2)는 기저 $e_\sigma$에서만 확인하면 됩니다. $w \notin \sigma$이면 꼭짓점 열 $(w, u_0, \dots, u_p)$에 아무 꼭짓점 열에서의 경계 공식을 쓰면 첫 항이 $e_\sigma$이고 나머지가 $-\kappa^w_{p-1}(\partial_p(e_\sigma))$입니다. $w \in \sigma$이면 $\kappa^w_p(e_\sigma) = 0$이고, $\partial_p(e_\sigma)$의 항 가운데 $\sigma - \{w\}$의 항 하나만 뿔 연산자에서 살아남아 (1)의 부호와 경계 공식의 부호가 상쇄됩니다. (1)의 부호는 꼭짓점 하나 빼기의 부호 공식에서 나옵니다.
:::

:::proof
아래에서 $K$는 꼭짓점 $w$에서 뿔 조건을 만족하는 단체 복합체이다. $p$가 정수이고 $\sigma \in K^{(p)}$, $w \notin \sigma$이면 뿔 조건에 의해 $\sigma \cup \{w\} \in K$이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]에 의해 $|\sigma \cup \{w\}| = |\sigma| + 1 = p + 2$이므로 $\sigma \cup \{w\} \in K^{(p+1)}$이다. $p \ge 0$이고 $u$가 $\sigma$의 크기순 꼭짓점 열이면 $u_0, \dots, u_p$는 $\sigma$의 서로 다른 원소 전부이고 $w$는 그 어느 것과도 다르므로, $0$을 $w$로, $i + 1$을 $u_i$로 보내는 함수 $\{0, \dots, p + 1\} \to \sigma \cup \{w\}$는 전단사이고 $(w, u_0, \dots, u_p)$는 $\sigma \cup \{w\}$의 꼭짓점 열이다. 따라서 뿔 연산자의 정의에서 $[w, u_0, \dots, u_p]$는 $C_{p+1}(K; R)$의 원소이다([[chain-group|사슬군]]의 (3)).

**(1)의 증명.** 둘째 문장부터 보이자. $\rho \in K^{(p+1)}$이고 $w \in \rho$라 하자. $p + 1 \ge 1$이므로 [[boundary-map|경계 사상]]의 (2)의 (i)에 의해 $\sigma = \rho - \{w\} \in K^{(p)}$이다. $u$를 $\sigma$의 크기순 꼭짓점 열, $v$를 $\rho$의 크기순 꼭짓점 열이라 하고 $k = \operatorname{pos}_\rho(w)$로 두면, 경계 사상의 (1)에 의해 $v_k = w$이다. 위에서 본 것처럼 $w' = (w, u_0, \dots, u_p)$는 $\rho$의 꼭짓점 열이고, 그 $0$번째 항은 $w'_0 = w = v_k$이며, $w'$에서 $0$번째 항을 뺀 $w'^{\setminus 0}$은 $u$이다. [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (3)에 의해 $[w'] = s\, e_\rho$인 $s \in \{1, -1\}$이 있고, 그 항목의 (4)를 $i = 0$에 쓰면
$$
[u] = [w'^{\setminus 0}] = (-1)^{0 + k} s\, e_\sigma
$$
이다. 그 항목의 (1)에 의해 $[u] = e_\sigma$이므로, 두 쪽의 $\sigma$에서의 값을 비교하면 $R$에서 $(-1)^k s \cdot 1 = 1$이다. 따라서 $(-1)^k e_\rho = (-1)^k \bigl((-1)^k s \cdot 1\bigr) e_\rho = s\, e_\rho$이다(정수 $(-1)^{2k}$는 $1$이다). $w \notin \sigma$이므로 뿔 연산자의 정의에서
$$
\kappa^w_p(e_\sigma) = [w'] = s\, e_\rho = (-1)^{\operatorname{pos}_\rho(w)} e_\rho
$$
이다. 첫째 문장은 $\rho = \sigma \cup \{w\}$로 두면 둘째 문장이다($w \notin \sigma$이므로 $\rho - \{w\} = \sigma$).

**(2)의 (i)의 증명.** $p \ge 1$이라 하자. $x$를 $\partial_{p+1}(\kappa^w_p(x)) + \kappa^w_{p-1}(\partial_p(x))$로 보내는 함수와 항등함수는 모두 $R$-준동형 $C_p(K; R) \to C_p(K; R)$이므로([[module-homomorphism|가군 준동형과 동형사상]]), [[chain-group|사슬군]]의 (4)에 의해 모든 $\sigma \in K^{(p)}$에서
$$
\partial_{p+1}(\kappa^w_p(e_\sigma)) + \kappa^w_{p-1}(\partial_p(e_\sigma)) = e_\sigma
$$
임을 보이면 된다. $u$를 $\sigma$의 크기순 꼭짓점 열이라 하자. 꼭짓점 열과 방향 기호의 (4)에 의해 $k \in \{0, \dots, p\}$마다 $u^{\setminus k}$는 $(p-1)$-단체 $\sigma - \{u_k\}$의 크기순 꼭짓점 열이므로, 그 항목의 (1)에 의해 $[u^{\setminus k}] = e_{\sigma - \{u_k\}}$이고, 경계 사상의 정의에 의해
$$
\partial_p(e_\sigma) = \sum_{k=0}^{p} (-1)^k e_{\sigma - \{u_k\}}
$$
이다.

경우 1: $w \notin \sigma$. $k$마다 $w \notin \sigma - \{u_k\}$이므로 뿔 연산자의 정의에서 $\kappa^w_{p-1}(e_{\sigma - \{u_k\}}) = [w, u^{\setminus k}]$이다. 여기서 $[w, u^{\setminus k}]$는 꼭짓점 열 $(w, u_0, \dots, u_{k-1}, u_{k+1}, \dots, u_p)$의 방향 기호이다. 따라서
$$
\kappa^w_{p-1}(\partial_p(e_\sigma)) = \sum_{k=0}^{p} (-1)^k [w, u^{\setminus k}]
$$
이다. 한편 $w' = (w, u_0, \dots, u_p)$는 $(p+1)$-단체 $\sigma \cup \{w\}$의 꼭짓점 열이고, $w'^{\setminus 0} = u$이며, $k \in \{0, \dots, p\}$에서 $w'^{\setminus (k+1)} = (w, u^{\setminus k})$이다. [[boundary-map|경계 사상]]의 (3)에 의해
$$
\begin{aligned}
\partial_{p+1}(\kappa^w_p(e_\sigma)) &= \partial_{p+1}([w']) \\
&= [u] \\
&\quad + \sum_{k=0}^{p} (-1)^{k+1} [w, u^{\setminus k}]
\end{aligned}
$$
이고 $[u] = e_\sigma$이다. 두 식을 더하면 $e_\sigma$이다.

경우 2: $w \in \sigma$. 뿔 연산자의 정의에서 $\kappa^w_p(e_\sigma) = 0$이므로 $\partial_{p+1}(\kappa^w_p(e_\sigma)) = 0$이다. $j = \operatorname{pos}_\sigma(w)$로 두면 경계 사상의 (1)에 의해 $u_j = w$이다. $k \ne j$이면 $w \in \sigma - \{u_k\}$이므로 $\kappa^w_{p-1}(e_{\sigma - \{u_k\}}) = 0$이다. $k = j$이면 $\sigma - \{u_j\} = \sigma - \{w\}$이고, (1)의 둘째 문장을 $\rho = \sigma$($p - 1 \ge 0$)에 쓰면 $\kappa^w_{p-1}(e_{\sigma - \{w\}}) = (-1)^j e_\sigma$이다. 따라서
$$
\kappa^w_{p-1}(\partial_p(e_\sigma)) = (-1)^j (-1)^j e_\sigma = e_\sigma
$$
이고, 두 항의 합은 $e_\sigma$이다.

**(2)의 (ii)의 증명.** 첨가 사상 $\varepsilon$이 $R$-준동형이므로 $x$를 $x - \varepsilon(x) e_{\{w\}}$로 보내는 함수도 $R$-준동형이고, 사슬군의 (4)에 의해 모든 $\sigma \in K^{(0)}$에서 확인하면 된다. $\sigma = \{v\}$라 하자. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 정의에서 $\varepsilon(e_{\{v\}}) = 1$이다. $v \ne w$이면 $\kappa^w_0(e_{\{v\}}) = [w, v]$이고, [[boundary-map|경계 사상]]의 (4)의 (i)과 꼭짓점 열과 방향 기호의 (1)에 의해
$$
\begin{aligned}
\partial_1([w, v]) &= [v] - [w] \\
&= e_{\{v\}} - e_{\{w\}} \\
&= e_{\{v\}} - \varepsilon(e_{\{v\}})\, e_{\{w\}}
\end{aligned}
$$
이다. $v = w$이면 $\kappa^w_0(e_{\{w\}}) = 0$이고 $e_{\{w\}} - \varepsilon(e_{\{w\}}) e_{\{w\}} = 0$이다.

**(3)의 증명.** $K$가 꼭짓점 $w$에서 뿔 조건을 만족한다고 하자. $w \in V(K)$이므로 $K$는 빈 복합체가 아니다. $p \ge 1$이고 $z \in Z_p(K; R)$이면 $\partial_p(z) = 0$이고 $\kappa^w_{p-1}(0) = 0$이므로 (2)의 (i)에 의해 $z = \partial_{p+1}(\kappa^w_p(z)) \in B_p(K; R)$이다. [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $B_p(K; R) \subseteq Z_p(K; R)$이므로 $Z_p(K; R) = B_p(K; R)$이고, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $H_p(K; R)$는 영가군이다. $p < 0$이면 그 항목의 (3)에 의해 $H_p(K; R)$는 영가군이다. 이렇게 $p \ne 0$인 모든 $p$에서 $\tilde{H}_p(K; R) = H_p(K; R)$는 영가군이다.

$x \in C_0(K; R)$이고 $\varepsilon(x) = 0$이면 (2)의 (ii)에 의해 $x = \partial_1(\kappa^w_0(x)) \in B_0(K; R)$이다. 따라서 $\operatorname{Ker} \varepsilon \subseteq B_0(K; R)$이고, 첨가 사상과 축약 호몰로지의 (1)에 의해 $B_0(K; R) \subseteq \operatorname{Ker} \varepsilon$이므로 두 부분가군은 같다. [[quotient-module|몫가군]]의 (5)에 의해 $\tilde{H}_0(K; R) = \operatorname{Ker} \varepsilon / B_0(K; R)$는 영가군이다. 따라서 $K$는 $R$ 계수로 비순환이고, 첨가 사상과 축약 호몰로지의 (4)에 의해 $\varphi_w$는 동형사상이다.

**(4)의 증명.** $C = \operatorname{Cone}_w(K)$로 두자. [[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (i)에 의해 $C$는 단체 복합체이고 $w \in V(C)$이며, 그 항목의 (4)의 (iv)에 의해 $C$의 모든 단체 $\tau$에서 $\tau \cup \{w\} \in C$이다. 곧 $C$는 꼭짓점 $w$에서 뿔 조건을 만족하고, (3)에 의해 $R$ 계수로 비순환이다. 이 논법은 $K = \emptyset$일 때도 그대로이다.

**(5)의 증명.** 단체 복합체의 예의 (1)에 의해 $V$ 위의 꽉 찬 단체는 꼭짓점 집합이 $V$인 단체 복합체이고, $w \in V$이면 그 모든 단체 $\tau$에서 $\tau \cup \{w\}$도 그 단체이다. 따라서 모든 $w \in V$에서 뿔 조건을 만족하고, (3)에 의해 $R$ 계수로 비순환이다. $\sigma \in K$이면 $\sigma$는 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이고([[abstract-simplicial-complex|단체 복합체]]), 단체 복합체의 예의 (1)에 의해 $\sigma$ 위의 꽉 찬 단체는 $K$의 부분 복합체이다.
:::

## 예시와 반례

:::example[대각선으로 나눈 정사각형의 둘레를 메우는 사슬]
[[simplicial-complex-examples|단체 복합체의 예]]의 (5)의 $Q$, 곧 $\{0, 1, 2\}$와 $\{0, 2, 3\}$이 생성하는 복합체는 꼭짓점 $0$에서 뿔 조건을 만족합니다. $0$을 품지 않는 단체는 $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{2, 3\}$이고, 여기에 $0$을 더한 $\{0, 1\}$, $\{0, 2\}$, $\{0, 3\}$, $\{0, 1, 2\}$, $\{0, 2, 3\}$이 모두 $Q$의 단체이기 때문입니다. 따라서 (3)에 의해 $Q$는 모든 $R$에서 $R$ 계수로 비순환입니다.

정사각형의 둘레를 도는 $1$-순환
$$
z = [0, 1] + [1, 2] + [2, 3] + [3, 0]
$$
에 (3)을 따라 뿔 연산자를 써 봅시다. $[3, 0] = -e_{\{0, 3\}}$이므로 $z = e_{\{0,1\}} + e_{\{1,2\}} + e_{\{2,3\}} - e_{\{0,3\}}$이고, $0$을 품는 두 변은 $0$으로 갑니다. 남은 두 변은 (1)에 의해 $\kappa^0_1(e_{\{1,2\}}) = e_{\{0,1,2\}}$, $\kappa^0_1(e_{\{2,3\}}) = e_{\{0,2,3\}}$로 갑니다($0$의 자리가 $0$이라 부호가 $+$입니다). 그러면
$$
\begin{aligned}
&\partial_2(e_{\{0,1,2\}} + e_{\{0,2,3\}}) \\
&\quad = ([1, 2] - [0, 2] + [0, 1]) \\
&\qquad + ([2, 3] - [0, 3] + [0, 2])
\end{aligned}
$$
이고 이것은 $z$와 같습니다. 대각선 $[0, 2]$가 두 삼각형에서 반대 부호로 나와 지워집니다.
:::

:::counterexample[삼각형의 둘레에는 뿔 연산자를 만들 수 없다]
$\{0, 1, 2\}$ 위의 단체의 둘레 $P$는 어느 꼭짓점에서도 뿔 조건을 만족하지 않습니다. 예컨대 $w = 0$이면 변 $\{1, 2\}$에 $0$을 더한 $\{0, 1, 2\}$가 $P$의 단체가 아니어서 $\kappa^0_1(e_{\{1,2\}})$를 둘 곳이 없고, $w = 1$, $w = 2$도 같은 까닭으로 안 됩니다. 실제로 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $H_1(P; R)$는 $R$과 동형이고, $P$는 어떤 $R$에서도 $R$ 계수로 비순환이 아닙니다. $P$에 $\{0, 1, 2\}$ 하나를 더한 꽉 찬 단체는 (5)에 의해 비순환입니다.
:::

## 확인 질문

:::check[빈 복합체 위의 뿔은 무엇이고, 비순환인가?]
뿔의 정의에서 $\operatorname{Cone}_w(\emptyset) = \{\{w\}\}$, 곧 점 복합체입니다. (4)에 의해 이것은 모든 $R$에서 $R$ 계수로 비순환이고, (3)에 의해 $H_0 \cong R$, 다른 차원의 호몰로지는 영가군입니다. 빈 복합체 자신은 비순환이 아닙니다(비순환의 정의가 빈 복합체를 뺍니다).
:::

:::check[예시의 $Q$는 꼭짓점 $1$에서 뿔 조건을 만족하는가?]
만족하지 않습니다. $\{3\}$은 $Q$의 단체인데 $\{1, 3\}$은 $Q$의 단체가 아닙니다. 그래도 $Q$는 꼭짓점 $0$(또 $2$)에서 뿔 조건을 만족하므로 비순환입니다. 뿔 조건은 꼭짓점 하나에서만 만족하면 되고, 비순환인 복합체의 모든 꼭짓점이 그것을 만족할 필요는 없습니다.
:::

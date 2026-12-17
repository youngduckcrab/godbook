---
title: 경계 사상
title_en: The Boundary Map
aliases: [경계 연산자, 단체의 경계, 꼭짓점의 자리, boundary map, boundary operator, simplicial boundary, position of a vertex]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 p-사슬군에서 (p−1)-사슬군으로 가는 경계 사상 ∂_p 를, p ≥ 1 이면 크기순 꼭짓점 열에서 꼭짓점을 하나씩 뺀 방향 기호의 교대합을 e_σ 에 주는 준동형으로, p ≤ 0 이면 영 준동형으로 정의한다. 꼭짓점의 자리로 쓴 공식과 한 단체에서의 값, 아무 꼭짓점 열에서도 같은 교대합 공식이 성립한다는 것, 작은 차원의 공식, 부분 복합체에서의 경계 사상이 K 의 경계 사상과 맞는다는 것을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, sign-of-a-permutation, module, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, chain-group]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.12 와 Example 4.1.3, p.56"
    checked: original
    note: "출처 Definition 4.1.12 는 방향을 준 단체 σ = [v_0, v_1, …, v_p](p > 0)에서 ∂_p σ = Σ_{i=0}^{p} (−1)^i [v_0, …, v̂_i, …, v_p] 로 경계 사상을 정하고, p < 0 이면 C_p(K) = 0 이므로 p ≤ 0 이면 ∂_p = 0 이라고 적는다. 방향을 준 단체 위에서 정의하므로 같은 단체의 다른 꼭짓점 열에서 값이 맞는지는 적지 않는다. 이 항목은 크기순 꼭짓점 열에서만 정의하고, 아무 꼭짓점 열에서 같은 공식이 성립한다는 것을 (3)으로 증명한다. Example 4.1.3 은 ∂_1[v_0, v_1] = v_1 − v_0, ∂_2[v_0, v_1, v_2] = [v_1, v_2] − [v_0, v_2] + [v_0, v_1] 을 계산하고, 이것이 (4)의 처음 두 식이다."
  - ref: mishra-simplicial-homology
    loc: "Boundary Operator 절, Definition 'Boundary Operator', Remark, Theorem 'Boundary Operator as Homomorphism', 5HomologyGroups.tex:830–904; Example 'Computation of Boundary Operator for 1-simplex', 'for 2-simplex', 'for 3-simplex', 906–1010"
    checked: original
    note: "출처 Definition 'Boundary Operator' 는 Postol 과 같은 교대합으로 p ≥ 1 의 경계 사상을 정의하고, 바로 뒤 Remark 의 (2)는 p < 0 이면 C_p(K) 가 자명군이므로 p ≤ 0 이면 ∂_p 가 자명 준동형이라고 설명한다. Theorem 'Boundary Operator as Homomorphism' 은 ∂_p 가 잘 정의된 군 준동형이고 ∂_p(−σ) = −∂_p(σ) 라고 진술하는데, 증명(877–904)은 '∂_p(−σ) := −∂_p(σ)' 로 정의한다고 적은 뒤 그 식에서 같은 등식을 읽는다. 반대 방향의 꼭짓점 열에 교대합 공식을 그대로 썼을 때의 값이 −∂_p(σ) 와 같은지는 증명하지 않는다. 이 항목에서 그 사실은 (3)의 특수한 경우이다. 세 Example 은 (4)의 세 식을 계산하고, 1-단체와 2-단체의 Example 은 꼭짓점의 순서를 바꾼 경우의 값도 직접 계산한다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:34–45, 54–60"
    checked: original
    note: "출처는 꼭짓점 집합을 [n] 으로 두고 k-단체를 v_0 < v_1 < … < v_k 인 v_0v_1⋯v_k 로만 적어, 이 순서에서 ∂(v_0⋯v_k) = Σ_{i=0}^{k} (−1)^i v_0⋯v_{i−1}v_{i+1}⋯v_k 로 정하고 그 R-선형 확장을 ∂_k 라 한다. 이 항목의 정의는 꼭짓점을 정수로 두어 같은 방법으로 크기순 열에서만 정한 것이다. 54 는 ∂_0 을 정하는 데 선택의 여지가 있고 보통 ∂_0 = 0 으로 둔다고 적으며, 56–60 은 빈 집합을 (−1)차원 단체로 보면 축약 호몰로지가 나온다고 덧붙인다. 이 항목은 ∂_0 = 0 으로 둔다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 경계의 경계 증명의 부호 계산 통독, 출처 인용 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 유한집합 위의 합 $\sum_{x \in X}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것, 열의 합 $\sum_{i=0}^{p}$는 [[module|가군]]의 것이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것이고, 꼭짓점 열, 크기순 꼭짓점 열, 방향 기호 $[w_0, \dots, w_p]$, $w^{\setminus i}$, $\varepsilon x$($\varepsilon \in \{1, -1\}$)는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. 정수 $m$과 $R$-가군의 원소 $x$에 대하여 $(-1)^m x$는 $\varepsilon = (-1)^m \in \{1, -1\}$로 둔 $\varepsilon x$이다.

**꼭짓점의 자리.** $\sigma$가 $\mathbb{Z}$의 유한 부분집합이고 $x \in \sigma$일 때, $\sigma$의 원소 가운데 $x$보다 작은 것의 개수
$$
\operatorname{pos}_\sigma(x) = |\{y \in \sigma : y < x\}|
$$
를 $\sigma$에서 $x$의 **자리**(position)라 한다.

**경계 사상.** $K$가 단체 복합체이고 $p$가 정수라 하자. $p \ge 1$이면, 모든 $\sigma \in K^{(p)}$에서
$$
\partial_p(e_\sigma) = \sum_{i=0}^{p} (-1)^i\,[u^{\setminus i}]
$$
인 $R$-준동형 $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$를 [[chain-group|사슬군]]의 (4)로 정한다. 여기서 $u$는 $\sigma$의 크기순 꼭짓점 열이고, $[u^{\setminus i}] = [u_0, \dots, u_{i-1}, u_{i+1}, \dots, u_p]$는 $(p-1)$-단체 $\sigma - \{u_i\}$의 방향 기호이다. $p \le 0$이면 $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$를 영 준동형으로 정한다. $\partial_p$를 $K$의 ($R$ 계수) **경계 사상**(boundary map)이라 한다. 어느 복합체의 것인지 밝힐 때는 $\partial^K_p$로 쓴다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $p$는 정수이다.

1. (자리) $p \ge 0$이고 $\sigma \in K^{(p)}$이며 $u$가 $\sigma$의 크기순 꼭짓점 열이면, 모든 $k \in \{0, \dots, p\}$에서 $\operatorname{pos}_\sigma(u_k) = k$이다. $\sigma$가 $\mathbb{Z}$의 유한 부분집합이고 $x, y \in \sigma$, $x \ne y$이면, $\operatorname{pos}_{\sigma - \{x\}}(y)$는 $y < x$일 때 $\operatorname{pos}_\sigma(y)$이고 $x < y$일 때 $\operatorname{pos}_\sigma(y) - 1$이다.
2. (기저에서의 값) $p \ge 1$이고 $\sigma \in K^{(p)}$이며 $u$가 $\sigma$의 크기순 꼭짓점 열이라 하자.
   - (i) 모든 $x \in \sigma$에서 $\sigma - \{x\} \in K^{(p-1)}$이고
     $$
     \begin{aligned}
     &\partial_p(e_\sigma) \\
     &\quad = \sum_{k=0}^{p} (-1)^k e_{\sigma - \{u_k\}} \\
     &\quad = \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}
     \end{aligned}
     $$
     이다.
   - (ii) $\tau \in K^{(p-1)}$이라 하자. $\tau \subseteq \sigma$이면 $\sigma - \tau$는 원소를 하나만 갖고, 그 원소를 $x$라 하면 $\tau = \sigma - \{x\}$이며 $\partial_p(e_\sigma)(\tau) = (-1)^{\operatorname{pos}_\sigma(x)}$이다. $\tau \not\subseteq \sigma$이면 $\partial_p(e_\sigma)(\tau) = 0$이다. 여기서 $(-1)^m$은 $R$의 원소 $1$이나 $-1$이다.
   - (iii) $c \in C_p(K; R)$이고 $\tau \in K^{(p-1)}$이며 $A_\tau = \{v \in V(K) - \tau : \tau \cup \{v\} \in K\}$이면
     $$
     \begin{aligned}
     &\partial_p(c)(\tau) \\
     &\quad = \sum_{v \in A_\tau} (-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)} \\
     &\qquad\quad \cdot c(\tau \cup \{v\})
     \end{aligned}
     $$
     이다. 여기서 $\operatorname{pos}_{\tau \cup \{v\}}(v) = |\{y \in \tau : y < v\}|$이다.
3. (아무 꼭짓점 열) $p \ge 1$이고 $\sigma \in K^{(p)}$이며 $w$가 $\sigma$의 꼭짓점 열이면
   $$
   \partial_p([w_0, \dots, w_p]) = \sum_{i=0}^{p} (-1)^i\,[w^{\setminus i}]
   $$
   이다.
4. (작은 차원) $a$, $b$, $c$, $d$가 서로 다른 정수라 하자.
   - (i) $\{a, b\} \in K$이면 $\partial_1([a, b]) = [b] - [a]$이다.
   - (ii) $\{a, b, c\} \in K$이면 $\partial_2([a, b, c]) = [b, c] - [a, c] + [a, b]$이다.
   - (iii) $\{a, b, c, d\} \in K$이면
     $$
     \begin{aligned}
     &\partial_3([a, b, c, d]) \\
     &\quad = [b, c, d] - [a, c, d] \\
     &\qquad + [a, b, d] - [a, b, c]
     \end{aligned}
     $$
     이다.
5. (영 준동형인 경우) $p \le 0$이거나 $K^{(p)} = \emptyset$이면 $\partial_p$는 영 준동형이다.
6. (부분 복합체) $L$이 $K$의 부분 복합체이면 모든 정수 $p$에서
   $$
   \partial^K_p \circ j_{L^{(p)}, K^{(p)}} = j_{L^{(p-1)}, K^{(p-1)}} \circ \partial^L_p
   $$
   이다. 따라서 $c \in C_p(K; R)$가 $K^{(p)} - L^{(p)}$의 모든 단체에서 값이 $0$이면 $\partial^K_p(c)$는 $K^{(p-1)} - L^{(p-1)}$의 모든 단체에서 값이 $0$이다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with unity in the sense of the entry on modules, and $R$-homomorphisms and the zero homomorphism are as in the entry on module homomorphisms. $e_x$ and the extension by zero $j_{Y,X}$ are as in the entry on the free module on a finite set; sums $\sum_{x \in X}$ over a finite set are as in the entry on sums over a finite set in an abelian group, and sums of sequences $\sum_{i=0}^{p}$ as in the entry on modules. Chain groups $C_p(K; R)$ are as in the entry on chain groups, and vertex sequences, increasing vertex sequences, the orientation symbol $[w_0, \dots, w_p]$, $w^{\setminus i}$ and $\varepsilon x$ ($\varepsilon \in \{1, -1\}$) are as in the entry on vertex sequences and the orientation symbol. For an integer $m$ and an element $x$ of an $R$-module, $(-1)^m x$ means $\varepsilon x$ with $\varepsilon = (-1)^m \in \{1, -1\}$.

**Position of a vertex.** For a finite subset $\sigma$ of $\mathbb{Z}$ and $x \in \sigma$, the number of elements of $\sigma$ smaller than $x$,
$$
\operatorname{pos}_\sigma(x) = |\{y \in \sigma : y < x\}|,
$$
is called the **position** of $x$ in $\sigma$.

**The boundary map.** Let $K$ be a simplicial complex and $p$ an integer. If $p \ge 1$, we define the $R$-homomorphism $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$ by (4) of the entry on chain groups so that for every $\sigma \in K^{(p)}$
$$
\partial_p(e_\sigma) = \sum_{i=0}^{p} (-1)^i\,[u^{\setminus i}],
$$
where $u$ is the increasing vertex sequence of $\sigma$ and $[u^{\setminus i}] = [u_0, \dots, u_{i-1}, u_{i+1}, \dots, u_p]$ is the orientation symbol of the $(p-1)$-simplex $\sigma - \{u_i\}$. If $p \le 0$, we define $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$ to be the zero homomorphism. $\partial_p$ is called the **boundary map** of $K$ (with coefficients in $R$). When we need to say which complex it belongs to we write $\partial^K_p$.

The following hold, where $K$ is a simplicial complex and $p$ is an integer.

1. (Position) If $p \ge 0$, $\sigma \in K^{(p)}$ and $u$ is the increasing vertex sequence of $\sigma$, then $\operatorname{pos}_\sigma(u_k) = k$ for all $k \in \{0, \dots, p\}$. If $\sigma$ is a finite subset of $\mathbb{Z}$ and $x, y \in \sigma$ with $x \ne y$, then $\operatorname{pos}_{\sigma - \{x\}}(y)$ is $\operatorname{pos}_\sigma(y)$ when $y < x$ and $\operatorname{pos}_\sigma(y) - 1$ when $x < y$.
2. (Values on the basis) Let $p \ge 1$, $\sigma \in K^{(p)}$ and let $u$ be the increasing vertex sequence of $\sigma$.
   - (i) For every $x \in \sigma$ we have $\sigma - \{x\} \in K^{(p-1)}$, and
     $$
     \begin{aligned}
     &\partial_p(e_\sigma) \\
     &\quad = \sum_{k=0}^{p} (-1)^k e_{\sigma - \{u_k\}} \\
     &\quad = \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}.
     \end{aligned}
     $$
   - (ii) Let $\tau \in K^{(p-1)}$. If $\tau \subseteq \sigma$, then $\sigma - \tau$ has exactly one element; if $x$ is that element, then $\tau = \sigma - \{x\}$ and $\partial_p(e_\sigma)(\tau) = (-1)^{\operatorname{pos}_\sigma(x)}$. If $\tau \not\subseteq \sigma$, then $\partial_p(e_\sigma)(\tau) = 0$. Here $(-1)^m$ is the element $1$ or $-1$ of $R$.
   - (iii) If $c \in C_p(K; R)$, $\tau \in K^{(p-1)}$ and $A_\tau = \{v \in V(K) - \tau : \tau \cup \{v\} \in K\}$, then
     $$
     \begin{aligned}
     &\partial_p(c)(\tau) \\
     &\quad = \sum_{v \in A_\tau} (-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)} \\
     &\qquad\quad \cdot c(\tau \cup \{v\}).
     \end{aligned}
     $$
     Here $\operatorname{pos}_{\tau \cup \{v\}}(v) = |\{y \in \tau : y < v\}|$.
3. (Any vertex sequence) If $p \ge 1$, $\sigma \in K^{(p)}$ and $w$ is a vertex sequence of $\sigma$, then
   $$
   \partial_p([w_0, \dots, w_p]) = \sum_{i=0}^{p} (-1)^i\,[w^{\setminus i}].
   $$
4. (Small dimensions) Let $a$, $b$, $c$, $d$ be distinct integers.
   - (i) If $\{a, b\} \in K$, then $\partial_1([a, b]) = [b] - [a]$.
   - (ii) If $\{a, b, c\} \in K$, then $\partial_2([a, b, c]) = [b, c] - [a, c] + [a, b]$.
   - (iii) If $\{a, b, c, d\} \in K$, then
     $$
     \begin{aligned}
     &\partial_3([a, b, c, d]) \\
     &\quad = [b, c, d] - [a, c, d] \\
     &\qquad + [a, b, d] - [a, b, c].
     \end{aligned}
     $$
5. (When it is the zero homomorphism) If $p \le 0$ or $K^{(p)} = \emptyset$, then $\partial_p$ is the zero homomorphism.
6. (Subcomplexes) If $L$ is a subcomplex of $K$, then for every integer $p$
   $$
   \partial^K_p \circ j_{L^{(p)}, K^{(p)}} = j_{L^{(p-1)}, K^{(p-1)}} \circ \partial^L_p.
   $$
   Consequently, if $c \in C_p(K; R)$ is $0$ at every simplex of $K^{(p)} - L^{(p)}$, then $\partial^K_p(c)$ is $0$ at every simplex of $K^{(p-1)} - L^{(p-1)}$.
:::

## 직관

$p$-단체의 경계는 꼭짓점을 하나씩 뺀 $(p-1)$-단체들입니다. 삼각형 $\{0, 1, 2\}$의 경계는 세 변이고, 방향까지 생각하면 $0 \to 1 \to 2 \to 0$으로 한 바퀴 도는 $[1, 2] - [0, 2] + [0, 1]$입니다. 가운데 변 $[0, 2]$에 $-$가 붙는 것은 한 바퀴 도는 방향이 $2$에서 $0$으로 가기 때문입니다. 일반적으로 크기순으로 $k$번째($0$부터 셉니다) 꼭짓점을 뺀 단체에 $(-1)^k$를 붙입니다. 그 $k$가 $\sigma$에서 그 꼭짓점보다 작은 꼭짓점의 개수, 곧 자리 $\operatorname{pos}_\sigma(x)$입니다.

정의는 크기순 꼭짓점 열 하나에서만 합니다. 기저 $e_\sigma$에서의 값만 주면 준동형이 하나로 정해지므로 이것으로 충분합니다. 그러고 나면 $p \ge 1$일 때 다른 꼭짓점 열 $w$로 적은 $[w_0, \dots, w_p]$에도 같은 교대합 공식이 성립합니다((3)). $w$가 크기순 열의 자리를 치환으로 바꾼 것이면, 기호 $[w_0, \dots, w_p]$에 붙는 부호와, 꼭짓점을 하나 뺀 기호들에 붙는 부호가 정확히 맞물리기 때문입니다. 그래서 경계를 계산할 때 꼭짓점을 크기순으로 다시 늘어놓을 필요가 없습니다.

(2)의 (iii)은 경계를 $(p-1)$-단체 쪽에서 읽은 것입니다. $\tau$에서의 값은 $\tau$에 꼭짓점 하나를 더해 얻는 $p$-단체들의 계수를 부호를 붙여 더한 것입니다. 예를 들어 $1$-사슬의 경계의 꼭짓점 $v$에서의 값은 $v$보다 작은 꼭짓점과 잇는 변의 계수의 합에서 $v$보다 큰 꼭짓점과 잇는 변의 계수의 합을 뺀 것입니다. 변을 작은 꼭짓점에서 큰 꼭짓점으로 향하게 두면, $v$로 들어오는 것에서 나가는 것을 뺀 셈입니다.

## 증명

:::idea
크기순 꼭짓점 열 $u$의 $k$번째 항의 자리가 $k$이므로 정의의 교대합은 $\sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$이다. 아무 꼭짓점 열 $w$에서는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (4)가 $[w^{\setminus i}]$의 부호를 $(-1)^{i + k}$배로 주므로, $(-1)^i$와 곱하면 $i$가 사라지고 $w_i$의 자리 $k$만 남는다. 두 합은 꼭짓점의 이름을 바꿔 더한 것이다.
:::

:::hint
(1)의 첫 문장은 $\{y \in \sigma : y < u_k\} = \{u_0, \dots, u_{k-1}\}$이라는 것입니다. (3)에서는 양쪽을 모두 $\sigma$ 위의 합 $\sum_{x \in \sigma}$로 바꿔 비교합니다.
:::

:::proof
아래에서 $\varepsilon, \varepsilon' \in \{1, -1\}$이고 $x$가 $R$-가군의 원소이면 $\varepsilon(\varepsilon' x) = (\varepsilon\varepsilon')x$이다($-(-x) = x$이다). 정수 $m$, $m'$에 대하여 $(-1)^m(-1)^{m'} = (-1)^{m+m'}$이고, $m$이 짝수이면 $(-1)^m = 1$이다. $R$-준동형 $\varphi$는 [[module-homomorphism|가군 준동형과 동형사상]]의 (1)에 의해 $\varphi(\varepsilon x) = \varepsilon\varphi(x)$를 만족한다. $R^X$의 원소 $f$와 점 $a$에서 $(\varepsilon f)(a) = \varepsilon f(a)$이다([[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (1)의 $-f$).

**(1)의 증명.** $S = \{y \in \sigma : y < u_k\}$로 두자. $j \in \{0, \dots, k - 1\}$이면 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)에 의해 $u_j < u_k$이므로 $u_j \in S$이다. 거꾸로 $y \in S$이면 $u$가 $\{0, \dots, p\}$에서 $\sigma$로의 전단사이므로 $y = u_j$인 $j$가 있고, $j = k$이면 $y = u_k$, $j > k$이면 $y = u_j > u_k$이어서 $y < u_k$에 어긋나므로 $j < k$이다. 따라서 $j \in \{0, \dots, k - 1\}$에 $u_j$를 대응시키는 함수는 $\{0, \dots, k - 1\}$에서 $S$로의 전사이고, $u$가 단사이므로 전단사이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)에 의해 $\{0, \dots, k - 1\}$은 원소를 $k$개 갖는 유한집합이므로, 이 전단사와 합성하면 $S$도 원소를 $k$개 갖는다. 곧 $\operatorname{pos}_\sigma(u_k) = k$이다.

둘째 문장: $S_y = \{z \in \sigma : z < y\}$로 두면 $\{z \in \sigma - \{x\} : z < y\} = S_y - \{x\}$이다. $y < x$이면 $x \notin S_y$이므로 $S_y - \{x\} = S_y$이다. $x < y$이면 $x \in S_y$이고, $S_y$는 유한집합 $\sigma$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 유한집합이며, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $S_y - \{x\}$는 원소를 $|S_y| - 1$개 갖는다.

**(2)의 (i)의 증명.** $x \in \sigma$이면 [[abstract-simplicial-complex|단체 복합체]]의 (3)에 의해 $\sigma - \{x\} \in K^{(p-1)}$이다. 꼭짓점 열과 방향 기호의 (1)에 의해 $\rho_u$는 항등치환이고 $[u_0, \dots, u_p] = e_\sigma$이므로, 같은 항목의 (4)를 $w = u$, $\varepsilon = 1$, $k = \rho_u(i) = i$에 쓰면 $[u^{\setminus i}] = (-1)^{2i} e_{\sigma - \{u_i\}} = e_{\sigma - \{u_i\}}$이다. 이것을 정의에 넣으면 첫째 등식이 된다. 둘째 등식: $x \in \sigma$에서의 값이 $(-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$인 함수 $g : \sigma \to C_{p-1}(K; R)$를 두자. (1)에 의해 $g(u_k) = (-1)^k e_{\sigma - \{u_k\}}$이다. 아벨군 값의 유한집합 위의 합의 (2)의 (i)에 의해 첫째 등식의 오른쪽은 $\sum_{k \in \{0, \dots, p\}} g(u_k)$이고, $u : \{0, \dots, p\} \to \sigma$가 전단사이므로 같은 항목의 (3)에 의해 이것은 $\sum_{x \in \sigma} g(x)$이다.

**(2)의 (ii)의 증명.** (i)과 유한집합 위의 자유 가군의 (2)에 의해
$$
\partial_p(e_\sigma)(\tau) = \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}(\tau)
$$
이다. $\tau \not\subseteq \sigma$이면 모든 $x \in \sigma$에서 $\sigma - \{x\} \subseteq \sigma$이므로 $\tau \ne \sigma - \{x\}$이고 $e_{\sigma - \{x\}}(\tau) = 0$이어서, 아벨군 값의 유한집합 위의 합의 (4)의 (iii)에 의해 합은 $0$이다. $\tau \subseteq \sigma$라 하자. $\sigma$는 원소를 $p + 1$개, $\tau$는 원소를 $p$개 가지므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $\sigma - \tau$는 원소를 하나 갖는다. 곧 $\{1\}$에서 $\sigma - \tau$로의 전단사가 있으므로 $\sigma - \tau = \{x\}$인 $x$가 있다. $\tau \subseteq \sigma$이고 $x \notin \tau$이며 $\sigma$의 원소 가운데 $\tau$에 들지 않는 것은 $x$뿐이므로 $\tau = \sigma - \{x\}$이다. $x' \in \sigma$이고 $x' \ne x$이면 $x \in \sigma - \{x'\}$이고 $x \notin \tau$이므로 $\sigma - \{x'\} \ne \tau$이고, 그 항은 $0$이다. 따라서 같은 항목의 (4)의 (iv)에 의해 합은 $x$의 항 $(-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}(\tau) = (-1)^{\operatorname{pos}_\sigma(x)}$이다.

**(2)의 (iii)의 증명.** [[chain-group|사슬군]]의 (4)의 유일성에 의해 $\partial_p$는 모든 $c$에서 $\partial_p(c) = \sum_{\sigma \in K^{(p)}} c(\sigma)\,\partial_p(e_\sigma)$인 함수이다. 유한집합 위의 자유 가군의 (2)와 스칼라배의 정의에 의해
$$
\partial_p(c)(\tau) = \sum_{\sigma \in K^{(p)}} c(\sigma)\,\partial_p(e_\sigma)(\tau)
$$
이다. $S_\tau = \{\sigma \in K^{(p)} : \tau \subseteq \sigma\}$로 두면, (ii)에 의해 $\sigma \in K^{(p)} - S_\tau$의 항은 $0$이므로 아벨군 값의 유한집합 위의 합의 (7)의 (iii)에 의해 합은 $S_\tau$ 위의 합이다. $A_\tau$는 유한집합 $V(K)$([[abstract-simplicial-complex|단체 복합체]]의 (1))의 부분집합이므로 유한집합이다. $v \in A_\tau$이면 $v \notin \tau$이므로 원소 하나를 더하거나 빼기의 (a)에 의해 $\tau \cup \{v\}$는 원소를 $p + 1$개 갖고, $\tau \cup \{v\} \in K$이므로 $\tau \cup \{v\} \in S_\tau$이다. 이렇게 정한 함수 $\psi : A_\tau \to S_\tau$, $\psi(v) = \tau \cup \{v\}$를 보자. $(\tau \cup \{v\}) - \tau = \{v\}$이므로 $\psi$는 단사이다. $\sigma \in S_\tau$이면 (ii)에 의해 $\sigma - \tau = \{x\}$이고 $\sigma = \tau \cup \{x\}$이며, $x \in \sigma \subseteq V(K)$, $x \notin \tau$이므로 $x \in A_\tau$이고 $\psi(x) = \sigma$이다. 따라서 $\psi$는 전단사이고, (ii)에 의해 $\psi(v)$의 항은 $c(\tau \cup \{v\})(-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)}$이다. 아벨군 값의 유한집합 위의 합의 (3)으로 $\psi$를 따라 옮기면 진술의 식을 얻는다. 마지막 문장은 $\{y \in \tau \cup \{v\} : y < v\} = \{y \in \tau : y < v\}$이기 때문이다.

**(3)의 증명.** $[w_0, \dots, w_p] = \varepsilon e_\sigma$($\varepsilon \in \{1, -1\}$)라 하고, $i \in \{0, \dots, p\}$마다 $k_i = \rho_w(i)$로 두면 $w_i = u_{k_i}$이고 (1)에 의해 $\operatorname{pos}_\sigma(w_i) = k_i$이다. 꼭짓점 열과 방향 기호의 (4)에 의해
$$
\begin{aligned}
(-1)^i\,[w^{\setminus i}] &= (-1)^i (-1)^{i + k_i} \varepsilon\, e_{\sigma - \{w_i\}} \\
&= \varepsilon (-1)^{\operatorname{pos}_\sigma(w_i)} e_{\sigma - \{w_i\}}
\end{aligned}
$$
이다($(-1)^{2i + k_i} = (-1)^{k_i}$). $x \in \sigma$에서의 값이 $\varepsilon(-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$인 함수를 $h : \sigma \to C_{p-1}(K; R)$라 하면, 진술의 오른쪽은 $\sum_{i=0}^{p} h(w_i)$이고, 아벨군 값의 유한집합 위의 합의 (2)의 (i)과 (3)에 의해($w$가 전단사이다) $\sum_{x \in \sigma} h(x)$이다. 같은 항목의 (4)의 (i)에 의해($\varepsilon = -1$이면 합의 $-1$배가 $-1$배의 합이다) 이것은 $\varepsilon \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}} = \varepsilon\,\partial_p(e_\sigma)$이다((2)의 (i)). 한편 왼쪽은 $\partial_p(\varepsilon e_\sigma) = \varepsilon\,\partial_p(e_\sigma)$이다.

**(4)의 증명.** 원소를 $2$, $3$, $4$개 갖는 집합은 각각 $K^{(1)}$, $K^{(2)}$, $K^{(3)}$의 원소이다. (3)을 꼭짓점 열 $(a, b)$, $(a, b, c)$, $(a, b, c, d)$에 쓰면 된다. 예를 들어 $w = (a, b)$이면 $w^{\setminus 0} = (b)$, $w^{\setminus 1} = (a)$이므로 $\partial_1([a, b]) = [b] + (-1)[a] = [b] - [a]$이다.

**(5)의 증명.** $p \le 0$이면 정의이다. $K^{(p)} = \emptyset$이면 사슬군의 (1)에 의해 $C_p(K; R)$는 영가군이므로 그 유일한 원소 $0$에서 $\partial_p(0) = 0$이다(가군 준동형과 동형사상의 (1)).

**(6)의 증명.** 사슬군의 (5)에 의해 $L^{(p)} \subseteq K^{(p)}$이고 양쪽은 $C_p(L; R)$에서 $C_{p-1}(K; R)$로의 $R$-준동형이다(가군 준동형과 동형사상의 (3)). $p \le 0$이면 $\partial^K_p$와 $\partial^L_p$가 영 준동형이고 $j_{L^{(p-1)}, K^{(p-1)}}(0) = 0$이므로 양쪽은 영 준동형이다. $p \ge 1$이면 사슬군의 (4)의 마지막 문장에 의해 모든 $\sigma \in L^{(p)}$에서 $e_\sigma$에서의 값이 같음을 보이면 된다. 사슬군의 (5)에 의해 왼쪽의 값은 $\partial^K_p(e_\sigma)$이고, (2)의 (i)에 의해 이것은 $\sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$($C_{p-1}(K; R)$에서)이다. $x \in \sigma$이면 단체 복합체의 (3)을 $L$에 써서 $\sigma - \{x\} \in L^{(p-1)}$이다. 오른쪽의 값은 $j_{L^{(p-1)}, K^{(p-1)}}$을 $\sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$($C_{p-1}(L; R)$에서)에 쓴 것이고, 아벨군 값의 유한집합 위의 합의 (5)의 (i)과 사슬군의 (5)에 의해 그 합의 항마다 $e_{\sigma - \{x\}}$를 $C_{p-1}(K; R)$의 $e_{\sigma - \{x\}}$로 바꾼 것과 같다. 자리 $\operatorname{pos}_\sigma(x)$는 $\sigma$와 $x$로만 정해지므로 두 값은 같다.

마지막 문장: 사슬군의 (5)에 의해 그런 $c$는 어떤 $c' \in C_p(L; R)$에 대하여 $c = j_{L^{(p)}, K^{(p)}}(c')$이다. 그러면 $\partial^K_p(c) = j_{L^{(p-1)}, K^{(p-1)}}(\partial^L_p(c'))$이고, 다시 사슬군의 (5)에 의해 이것은 $K^{(p-1)} - L^{(p-1)}$의 모든 단체에서 값이 $0$이다.
:::

## 예시와 반례

:::example[삼각형의 경계]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$에서 (2)의 (i)에 의해
$$
\partial_2(e_{\{0, 1, 2\}}) = e_{\{1, 2\}} - e_{\{0, 2\}} + e_{\{0, 1\}}
$$
입니다. 같은 값을 꼭짓점 열 $(2, 0, 1)$로 계산해 봅니다. (3)에 의해 $\partial_2([2, 0, 1]) = [0, 1] - [2, 1] + [2, 0]$이고, $[2, 1] = -e_{\{1, 2\}}$, $[2, 0] = -e_{\{0, 2\}}$이므로 이것은 $e_{\{0, 1\}} + e_{\{1, 2\}} - e_{\{0, 2\}}$입니다. $(2, 0, 1)$은 $(0, 1, 2)$의 자리를 길이 $3$인 순환치환으로 바꾼 것이므로 $[2, 0, 1] = e_{\{0, 1, 2\}}$이고, 두 계산이 맞습니다.
:::

:::example[꼭짓점에서 읽은 1-사슬의 경계]
$p = 1$이고 $\tau = \{v\}$이면 $v' \in A_\tau$에서 $\operatorname{pos}_{\{v, v'\}}(v')$는 $v < v'$이면 $1$, $v' < v$이면 $0$입니다. 따라서 (2)의 (iii)은
$$
\begin{aligned}
\partial_1(c)(\{v\}) &= \sum_{v' \in A_\tau,\ v' < v} c(\{v', v\}) \\
&\quad - \sum_{v' \in A_\tau,\ v' > v} c(\{v, v'\})
\end{aligned}
$$
입니다. $\{0, 1, 2\}$ 위의 단체의 둘레에서 $c = 2e_{\{0, 1\}} + e_{\{1, 2\}} + e_{\{0, 2\}}$이면 $\{0\}$에서 $-2 - 1 = -3$, $\{1\}$에서 $2 - 1 = 1$, $\{2\}$에서 $1 + 1 = 2$이므로 $\partial_1(c) = -3e_{\{0\}} + e_{\{1\}} + 2e_{\{2\}}$입니다. (2)의 (i)로 항마다 계산한 $2(e_{\{1\}} - e_{\{0\}}) + (e_{\{2\}} - e_{\{1\}}) + (e_{\{2\}} - e_{\{0\}})$와 같습니다.
:::

:::counterexample[정사각형의 둘레를 한 바퀴 도는 1-사슬의 경계는 0이다]
[[simplicial-complex-examples|단체 복합체의 예]]의 (5)의 정사각형의 둘레 $P$에서 $c = [0, 1] + [1, 2] + [2, 3] + [3, 0]$이라 하면, (4)의 (i)에 의해
$$
\begin{aligned}
\partial_1(c) &= ([1] - [0]) + ([2] - [1]) \\
&\quad + ([3] - [2]) + ([0] - [3]) = 0
\end{aligned}
$$
입니다. $c = e_{\{0, 1\}} + e_{\{1, 2\}} + e_{\{2, 3\}} - e_{\{0, 3\}}$은 영 사슬이 아니므로, $P$의 $\partial_1$은 단사가 아닙니다.
:::

## 확인 질문

:::check[$\partial_1([5, -2])$를 $e$로 나타내면?]
(4)의 (i)에 의해 $[-2] - [5] = e_{\{-2\}} - e_{\{5\}}$입니다. $(5, -2)$는 크기순 열 $(-2, 5)$의 두 항을 맞바꾼 것이어서 $[5, -2] = -e_{\{-2, 5\}}$이고, (2)의 (i)의 $\partial_1(e_{\{-2, 5\}}) = e_{\{5\}} - e_{\{-2\}}$의 $-1$배와 같습니다.
:::

:::check[$\sigma = \{-3, 0, 4, 7\}$이면 $\partial_3(e_\sigma)$의 $\{-3, 0, 7\}$에서의 값은?]
$1$입니다. $\sigma - \{-3, 0, 7\} = \{4\}$이고 $\sigma$에서 $4$보다 작은 원소는 $-3$, $0$의 둘이므로 $\operatorname{pos}_\sigma(4) = 2$이고, (2)의 (ii)에 의해 값은 $(-1)^2 = 1$입니다.
:::

---
title: 꼭짓점 열과 방향 기호
title_en: Vertex Sequences and the Oriented Simplex Symbol
aliases: [꼭짓점 열, 크기순 꼭짓점 열, 방향 기호, 방향을 준 단체, 자리 치환, vertex sequence, oriented simplex, ordered simplex symbol]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 p-단체 σ 의 꼭짓점을 차례로 늘어놓은 꼭짓점 열 (w₀, …, w_p) 에 대하여, 정수의 크기순으로 늘어놓은 열과 비교한 치환의 부호로 R^{K^{(p)}} 의 원소 [w₀, …, w_p] = ±e_σ 를 정한다. 두 자리를 바꾸면 부호가 바뀌고, 일반적으로 자리를 치환 ρ 로 바꾸면 sgn ρ 가 곱해진다는 것, 꼭짓점 w_i 를 빼면 그 꼭짓점이 크기순으로 k 번째일 때 (−1)^{i+k} 가 곱해진다는 것을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, recursion-theorem, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, increasing-listing-of-finite-set, number-of-subsets-of-given-size, power-in-a-group, symmetric-group, cycle-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, parity-of-a-permutation, sign-of-a-permutation, module, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.9 와 Definition 4.1.10, p.55; Definition 4.1.11, p.56"
    checked: original
    note: "출처 Definition 4.1.9 는 단체의 꼭짓점 순서를 짝치환만큼 다른 것끼리 같다고 보아 순서를 두 동치류(방향)로 나누고, 그 하나를 골라 σ = [v_0, v_1, …, v_p] 로 쓴다. Definition 4.1.10 은 반대 방향에서 값의 부호가 바뀌는 함수로 사슬을 정의하고, Definition 4.1.11 은 기본 사슬을 정의한다. 이 항목은 방향을 동치류로 두지 않고, 꼭짓점 열마다 정수의 크기순 열과 비교한 치환의 부호로 R^{K^{(p)}} 의 원소 ±e_σ 를 정한다. (2)의 부호 규칙이 출처의 '짝치환이면 같은 방향'에 해당한다."
  - ref: mishra-simplicial-homology
    loc: "Oriented Simplex 절, Definition 'Orientation of Simplex', Example 'Orientation of a 2-Simplex', Definition 'Oriented Simplex', 5HomologyGroups.tex:300–334"
    checked: original
    note: "출처 Definition 'Orientation of Simplex' 는 꼭짓점 순서의 동치류(짝치환으로 옮겨지는 것끼리 같다)로 방향을 정의하고, p-단체에는 방향이 정확히 둘 있다고 적는다. 0-단체에서는 꼭짓점 순서가 하나뿐이므로 방향이 둘이라는 문장은 p ≥ 1 에서만 맞는다. 이 항목에서는 0-단체 {v} 에 대하여 [v] = e_{{v}} 하나만 정해진다((1)). Example 'Orientation of a 2-Simplex' 는 짝치환으로 얻는 순서의 목록(309)에 (a_0, a_2, a_1) 을 적는데, 같은 순서가 홀치환의 목록(316)에도 있다. 같은 예의 끝(322–323)의 E 에는 (a_0, a_1, a_2), (a_1, a_2, a_0), (a_2, a_0, a_1) 이 바르게 적혀 있다. (2)가 Definition 'Oriented Simplex' 의 '짝치환이면 같은 방향, 홀치환이면 반대 방향'에 해당한다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:34–45"
    checked: original
    note: "출처는 꼭짓점 집합을 [n] 으로 두고 k-단체를 v_i < v_{i+1} 인 순서로 하나뿐인 방법으로 적어 v_0v_1⋯v_k 로 쓰며, 경계를 그 순서로 정의한다. 이 항목의 크기순 꼭짓점 열과 (1)의 [u_0, …, u_p] = e_σ 가 그 약속이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, $K^{(p)}$, $p$-단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R^X$, $e_x$, $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것, 크기순 나열은 [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]의 것, $S_X$와 그 곱(합성)은 [[symmetric-group|대칭군]]의 것, $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. $R$-가군 $M$의 원소 $x$와 $\varepsilon \in \{1, -1\}$에 대하여 $\varepsilon x$는 $\varepsilon = 1$이면 $x$, $\varepsilon = -1$이면 $-x$이다.

$K$가 단체 복합체이고 $p \ge 0$이 정수이며 $\sigma \in K^{(p)}$라 하자.

**꼭짓점 열.** 전단사 $w : \{0, \dots, p\} \to \sigma$를 $\sigma$의 **꼭짓점 열**(vertex sequence)이라 하고, $w_i = w(i)$로 써서 $(w_0, \dots, w_p)$로도 쓴다. 곧 $w_0, \dots, w_p$는 서로 다른 정수이고 $\{w_0, \dots, w_p\} = \sigma$이다. $\sigma$의 크기순 나열을 $u' : \{1, \dots, p + 1\} \to \sigma$라 할 때 $u_i = u'(i + 1)$로 정한 꼭짓점 열 $u = (u_0, \dots, u_p)$를 $\sigma$의 **크기순 꼭짓점 열**이라 한다. 곧 $u_0 < u_1 < \dots < u_p$이다.

**방향 기호.** $w$가 $\sigma$의 꼭짓점 열이고 $u$가 $\sigma$의 크기순 꼭짓점 열일 때 $\rho_w = u^{-1} \circ w \in S_{\{0, \dots, p\}}$를 $w$의 **자리 치환**이라 하고,
$$
[w_0, \dots, w_p] = \operatorname{sgn}(\rho_w)\, e_\sigma \in R^{K^{(p)}}
$$
로 정한다. 곧 $\rho_w$는 모든 $i \in \{0, \dots, p\}$에서 $w_i = u_{\rho_w(i)}$인 치환이고, $[w_0, \dots, w_p]$는 $\rho_w$가 짝치환이면 $e_\sigma$, 홀치환이면 $-e_\sigma$이다. 어느 복합체에서 보는지 밝힐 때는 $[w_0, \dots, w_p]_K$로 쓴다. 이 기호는 $\sigma \in K$일 때만 쓴다.

**꼭짓점 하나 빼기.** $p \ge 1$이고 $i \in \{0, \dots, p\}$일 때, $j \in \{0, \dots, p - 1\}$에서 값이 $j < i$이면 $w_j$, $j \ge i$이면 $w_{j+1}$인 함수 $\{0, \dots, p - 1\} \to \mathbb{Z}$를 $w^{\setminus i}$로 쓴다. 곧 $w^{\setminus i} = (w_0, \dots, w_{i-1}, w_{i+1}, \dots, w_p)$이다.

다음이 성립한다. 아래에서 $w$는 $\sigma$의 꼭짓점 열, $u$는 $\sigma$의 크기순 꼭짓점 열이다.

1. (크기순 꼭짓점 열) $u$는 $\sigma$로 정해지고, $\sigma$의 꼭짓점 열 가운데 $i < j$이면 $u_i < u_j$인 것은 $u$ 하나뿐이다. $\rho_u$는 항등치환이고 $[u_0, \dots, u_p] = e_\sigma$이다. 특히 $p = 0$이고 $\sigma = \{v\}$이면 $\sigma$의 꼭짓점 열은 $(v)$ 하나뿐이고 $[v] = e_{\{v\}}$이다.
2. (자리 바꾸기) $\rho \in S_{\{0, \dots, p\}}$이면 $w \circ \rho$도 $\sigma$의 꼭짓점 열이고
   $$
   \begin{aligned}
   &[w_{\rho(0)}, \dots, w_{\rho(p)}] \\
   &\quad = \operatorname{sgn}(\rho)\,[w_0, \dots, w_p]
   \end{aligned}
   $$
   이다. 특히 서로 다른 두 자리 $a, b \in \{0, \dots, p\}$의 항을 맞바꾼 꼭짓점 열의 기호는 $-[w_0, \dots, w_p]$이다. $\sigma$의 꼭짓점 열 $w'$은 모두 $w' = w \circ (w^{-1} \circ w')$ 꼴이다.
3. (값) $[w_0, \dots, w_p]$는 $e_\sigma$이거나 $-e_\sigma$이다. $p \ge 1$이면 $\sigma$의 꼭짓점 열 가운데 기호가 $e_\sigma$인 것과 $-e_\sigma$인 것이 모두 있다.
4. (꼭짓점 하나 빼기) $p \ge 1$이고 $i \in \{0, \dots, p\}$이며 $k = \rho_w(i)$, 곧 $w_i = u_k$라 하자. 그러면 $\sigma - \{w_i\} \in K^{(p-1)}$이고, $w^{\setminus i}$는 $\sigma - \{w_i\}$의 꼭짓점 열이며, $u^{\setminus k}$는 $\sigma - \{w_i\}$의 크기순 꼭짓점 열이다. $[w_0, \dots, w_p] = \varepsilon e_\sigma$($\varepsilon \in \{1, -1\}$)이면
   $$
   [w^{\setminus i}] = (-1)^{i + k}\, \varepsilon\, e_{\sigma - \{w_i\}}
   $$
   이다. 여기서 $[w^{\setminus i}]$는 $w^{\setminus i}$의 방향 기호로서 $R^{K^{(p-1)}}$의 원소이고, $(-1)^{i+k}\varepsilon \in \{1, -1\}$은 정수의 곱이다.
5. (부분 복합체) $L$이 $K$의 부분 복합체이고 $\sigma \in L^{(p)}$이면 $j_{L^{(p)}, K^{(p)}}([w_0, \dots, w_p]_L) = [w_0, \dots, w_p]_K$이다.
:::

:::english
Simplicial complexes, $K^{(p)}$ and $p$-simplices are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with unity in the sense of the entry on modules, and $R^X$, $e_x$, $j_{Y,X}$ are as in the entry on the free module on a finite set. Integer intervals $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size, listings in increasing order as in the entry on listings of finite sets, $S_X$ and its product (composition) as in the entry on symmetric groups, and $\operatorname{sgn}$ as in the entry on the sign of a permutation. For an element $x$ of an $R$-module $M$ and $\varepsilon \in \{1, -1\}$, $\varepsilon x$ means $x$ if $\varepsilon = 1$ and $-x$ if $\varepsilon = -1$.

Let $K$ be a simplicial complex, $p \ge 0$ an integer and $\sigma \in K^{(p)}$.

**Vertex sequences.** A bijection $w : \{0, \dots, p\} \to \sigma$ is called a **vertex sequence** of $\sigma$; we write $w_i = w(i)$ and also $(w_0, \dots, w_p)$. Thus $w_0, \dots, w_p$ are distinct integers and $\{w_0, \dots, w_p\} = \sigma$. If $u' : \{1, \dots, p + 1\} \to \sigma$ is the listing of $\sigma$ in increasing order, the vertex sequence $u = (u_0, \dots, u_p)$ given by $u_i = u'(i + 1)$ is called the **increasing vertex sequence** of $\sigma$. Thus $u_0 < u_1 < \dots < u_p$.

**The orientation symbol.** For a vertex sequence $w$ of $\sigma$ and the increasing vertex sequence $u$ of $\sigma$, $\rho_w = u^{-1} \circ w \in S_{\{0, \dots, p\}}$ is called the **position permutation** of $w$, and we define
$$
[w_0, \dots, w_p] = \operatorname{sgn}(\rho_w)\, e_\sigma \in R^{K^{(p)}}.
$$
Thus $\rho_w$ is the permutation with $w_i = u_{\rho_w(i)}$ for all $i \in \{0, \dots, p\}$, and $[w_0, \dots, w_p]$ is $e_\sigma$ if $\rho_w$ is even and $-e_\sigma$ if it is odd. When we need to say in which complex we work we write $[w_0, \dots, w_p]_K$. The symbol is used only when $\sigma \in K$.

**Deleting one vertex.** For $p \ge 1$ and $i \in \{0, \dots, p\}$, we write $w^{\setminus i}$ for the function $\{0, \dots, p - 1\} \to \mathbb{Z}$ whose value at $j \in \{0, \dots, p - 1\}$ is $w_j$ if $j < i$ and $w_{j+1}$ if $j \ge i$. Thus $w^{\setminus i} = (w_0, \dots, w_{i-1}, w_{i+1}, \dots, w_p)$.

The following hold, where $w$ is a vertex sequence of $\sigma$ and $u$ is the increasing vertex sequence of $\sigma$.

1. (Increasing vertex sequence) $u$ is determined by $\sigma$, and it is the only vertex sequence of $\sigma$ with $u_i < u_j$ whenever $i < j$. $\rho_u$ is the identity permutation and $[u_0, \dots, u_p] = e_\sigma$. In particular, if $p = 0$ and $\sigma = \{v\}$, then $(v)$ is the only vertex sequence of $\sigma$ and $[v] = e_{\{v\}}$.
2. (Reordering) If $\rho \in S_{\{0, \dots, p\}}$, then $w \circ \rho$ is also a vertex sequence of $\sigma$ and
   $$
   \begin{aligned}
   &[w_{\rho(0)}, \dots, w_{\rho(p)}] \\
   &\quad = \operatorname{sgn}(\rho)\,[w_0, \dots, w_p].
   \end{aligned}
   $$
   In particular, interchanging the entries in two distinct positions $a, b \in \{0, \dots, p\}$ gives the symbol $-[w_0, \dots, w_p]$. Every vertex sequence $w'$ of $\sigma$ has the form $w' = w \circ (w^{-1} \circ w')$.
3. (Values) $[w_0, \dots, w_p]$ is $e_\sigma$ or $-e_\sigma$. If $p \ge 1$, then $\sigma$ has vertex sequences with symbol $e_\sigma$ and vertex sequences with symbol $-e_\sigma$.
4. (Deleting one vertex) Let $p \ge 1$, $i \in \{0, \dots, p\}$ and $k = \rho_w(i)$, i.e. $w_i = u_k$. Then $\sigma - \{w_i\} \in K^{(p-1)}$, $w^{\setminus i}$ is a vertex sequence of $\sigma - \{w_i\}$, and $u^{\setminus k}$ is the increasing vertex sequence of $\sigma - \{w_i\}$. If $[w_0, \dots, w_p] = \varepsilon e_\sigma$ with $\varepsilon \in \{1, -1\}$, then
   $$
   [w^{\setminus i}] = (-1)^{i + k}\, \varepsilon\, e_{\sigma - \{w_i\}}.
   $$
   Here $[w^{\setminus i}]$ is the orientation symbol of $w^{\setminus i}$, an element of $R^{K^{(p-1)}}$, and $(-1)^{i+k}\varepsilon \in \{1, -1\}$ is a product of integers.
5. (Subcomplexes) If $L$ is a subcomplex of $K$ and $\sigma \in L^{(p)}$, then $j_{L^{(p)}, K^{(p)}}([w_0, \dots, w_p]_L) = [w_0, \dots, w_p]_K$.
:::

## 직관

단체에 방향을 준다는 것은 꼭짓점을 어떤 차례로 읽을지 정하는 것입니다. 선분 $\{0, 1\}$은 $0$에서 $1$로 읽을 수도, $1$에서 $0$으로 읽을 수도 있고, 이 둘을 서로의 $-1$배로 봅니다. 삼각형 $\{0, 1, 2\}$에서는 $(0, 1, 2)$, $(1, 2, 0)$, $(2, 0, 1)$이 같은 방향(한 바퀴 도는 차례)이고, 나머지 셋이 반대 방향입니다.

이 사이트는 꼭짓점이 정수이므로 크기순 차례 $(u_0, \dots, u_p)$를 기준으로 삼습니다. 아무 차례 $(w_0, \dots, w_p)$는 크기순 차례의 자리를 치환 $\rho_w$로 바꾼 것이고, 그 치환이 짝치환이면 기준과 같은 방향, 홀치환이면 반대 방향입니다. 그래서 기호 $[w_0, \dots, w_p]$는 늘 기저 원소 $e_\sigma$ 아니면 $-e_\sigma$입니다.

(4)는 단체에서 꼭짓점 하나를 빼 경계를 셀 때 쓰는 셈입니다. 차례 $w$에서 $i$번째 자리를 빼면 남은 꼭짓점의 차례가 정해지는데, 그 부호는 원래 부호에 $(-1)^{i+k}$를 곱한 것입니다. 여기서 $k$는 뺀 꼭짓점이 크기순으로 몇 번째인지입니다. 빼는 꼭짓점을 맨 뒤로 옮기는 데 드는 맞바꿈의 수를 양쪽에서 세면 이 지수가 나옵니다.

## 증명

:::idea
(1)은 크기순 나열이 하나뿐이라는 것을 첨자를 하나 옮겨 쓴 것이다. (2)는 $\rho_{w \circ \rho} = \rho_w \rho$와 부호가 준동형이라는 것이다. (4)는 자리 $m$의 항을 맨 뒤로 옮기는 순환치환 $c_m$을 써서, $c_k^{-1} \rho_w c_i$가 $p$를 고정하고 나머지에서 $w^{\setminus i}$의 자리 치환과 같다는 것을 보이고, 부호를 궤도의 개수로 비교한다.
:::

:::hint
(4)에서 $c_m$은 $j < m$이면 $j$, $m \le j < p$이면 $j + 1$, $j = p$이면 $m$을 값으로 갖는 $\{0, \dots, p\}$의 치환입니다. $m < p$이면 이것은 길이 $p - m + 1$인 순환치환 $(m\ m{+}1\ \cdots\ p)$입니다.
:::

:::proof
**(1)의 증명.** $\sigma \subseteq \mathbb{Z}$는 원소를 $p + 1$개 가지므로 [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]의 (1)에 의해 크기순 나열 $u'$이 정확히 하나 있고, $u$는 $u'$으로 정해진다. $i$를 $i + 1$로 보내는 함수 $\varphi : \{0, \dots, p\} \to \{1, \dots, p + 1\}$는 $j$를 $j - 1$로 보내는 $\{1, \dots, p + 1\}$에서 $\{0, \dots, p\}$로의 함수를 역함수로 가지므로 전단사이고 $u = u' \circ \varphi$이므로 $u$는 전단사이다. $i < j$이면 $i + 1 < j + 1$이므로 $u_i = u'(i + 1) < u'(j + 1) = u_j$이다. 거꾸로 $v$가 $\sigma$의 꼭짓점 열이고 $i < j$이면 $v_i < v_j$라 하자. $v \circ \varphi^{-1} : \{1, \dots, p + 1\} \to \sigma$는 전단사이고 순증가이므로 크기순 나열이고, 유일성에 의해 $v \circ \varphi^{-1} = u'$, 곧 $v = u' \circ \varphi = u$이다. $\rho_u = u^{-1} \circ u$는 항등치환이고 [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 부호가 $1$이므로 $[u_0, \dots, u_p] = e_\sigma$이다. $p = 0$이면 $\{0\}$에서 $\{v\}$로의 함수는 $0$을 $v$로 보내는 것 하나뿐이다.

**(2)의 증명.** $w \circ \rho$는 두 전단사의 합성이므로 $\{0, \dots, p\}$에서 $\sigma$로의 전단사이다. $\rho_{w \circ \rho} = u^{-1} \circ w \circ \rho = \rho_w \rho$이므로 치환의 부호의 (1)에 의해 $\operatorname{sgn}(\rho_{w \circ \rho}) = \operatorname{sgn}(\rho_w)\operatorname{sgn}(\rho)$이다. $\operatorname{sgn}(\rho) = 1$이면 두 기호가 같고, $\operatorname{sgn}(\rho) = -1$이면 부호가 바뀌어 $[w \circ \rho] = -[w]$이다. 두 자리를 맞바꾼 꼭짓점 열은 $\rho$를 호환 $(a\ b)$로 둔 $w \circ \rho$이고, 치환의 부호의 (4)에 의해 호환의 부호는 $-1$이다. 마지막 문장은 $w^{-1} \circ w' \in S_{\{0, \dots, p\}}$이고 $w \circ w^{-1} = i_\sigma$이기 때문이다.

**(3)의 증명.** 첫 문장은 정의 그대로이다. $p \ge 1$이면 $0 \ne 1$이므로 $u$와, $u$의 $0$번째와 $1$번째 항을 맞바꾼 꼭짓점 열은 (1), (2)에 의해 기호가 $e_\sigma$, $-e_\sigma$이다.

**(4)의 증명.** [[abstract-simplicial-complex|단체 복합체]]의 (3)에 의해 $\sigma - \{w_i\} \in K^{(p-1)}$이다. $m \in \{0, \dots, p\}$에 대하여 $\{0, \dots, p - 1\}$에서 값이 $j < m$이면 $j$, $j \ge m$이면 $j + 1$인 함수를 $d_m$이라 하자. 그러면 $w^{\setminus i} = w \circ d_i$이다.

(가) $d_m$은 $\{0, \dots, p - 1\}$에서 $\{0, \dots, p\} - \{m\}$으로의 전단사이고, $j < j'$이면 $d_m(j) < d_m(j')$이다. 값이 $\{0, \dots, p\} - \{m\}$에 드는 것은 정의에서 바로 보이고, $j < j'$일 때 $d_m(j) < d_m(j')$는 $j' < m$, $j < m \le j'$, $m \le j$의 세 경우를 나눠 보면 된다. 따라서 $d_m$은 단사이다. $x \in \{0, \dots, p\} - \{m\}$이면 $x < m$일 때 $d_m(x) = x$이고, $x > m$일 때 $x - 1 \ge m$이어서 $d_m(x - 1) = x$이므로 전사이다.

(나) 따라서 $w^{\setminus i} = w \circ d_i$는 단사이고 그 상은 $w(\{0, \dots, p\} - \{i\}) = \sigma - \{w_i\}$이므로($w$가 전단사이다) $\sigma - \{w_i\}$의 꼭짓점 열이다. 같은 이유로 $u \circ d_k = u^{\setminus k}$는 $\sigma - \{u_k\} = \sigma - \{w_i\}$의 꼭짓점 열이고, (가)와 (1)의 크기순 성질에 의해 $j < j'$이면 $u_{d_k(j)} < u_{d_k(j')}$이다. (1)의 유일성에 의해 이것이 $\sigma - \{w_i\}$의 크기순 꼭짓점 열이다.

(다) $\rho = \rho_w$로 두면 $\rho(i) = k$이다. $w^{\setminus i}$의 자리 치환은 $\theta = (u \circ d_k)^{-1} \circ (w \circ d_i)$이고, $j \in \{0, \dots, p - 1\}$에서 $\theta(j) = d_k^{-1}(\rho(d_i(j)))$이다. 여기서 $d_i(j) \ne i$이고 $\rho$가 단사이므로 $\rho(d_i(j)) \ne k$이어서 $d_k^{-1}$를 쓸 수 있다($u^{-1}(w(x)) = \rho(x)$이다).

(라) $m \in \{0, \dots, p\}$에 대하여 $c_m : \{0, \dots, p\} \to \{0, \dots, p\}$를 $j < m$이면 $j$, $m \le j < p$이면 $j + 1$, $j = p$이면 $m$을 값으로 갖는 함수로 정한다. $m = p$이면 $c_p$는 항등치환이다. $m < p$이면 $c_m$은 [[cycle-permutation|순환치환]]의 길이 $p - m + 1 \ge 2$인 순환치환 $(m\ m{+}1\ \cdots\ p)$이다. 치환의 부호의 (4)에 의해 어느 경우든 $\operatorname{sgn}(c_m) = (-1)^{p - m}$이다(길이 $p - m + 1$이 홀수인 것은 정확히 $p - m$이 짝수일 때이다). 정의에서 $j \in \{0, \dots, p - 1\}$이면 $c_m(j) = d_m(j)$이다.

(마) $\rho' = c_k^{-1} \rho\, c_i \in S_{\{0, \dots, p\}}$로 두자. $\rho'(p) = c_k^{-1}(\rho(i)) = c_k^{-1}(k) = p$이다. $j \in \{0, \dots, p - 1\}$이면 $\rho(c_i(j)) = \rho(d_i(j)) \ne k$이고, $x \in \{0, \dots, p\} - \{k\}$에서 $c_k^{-1}(x) = d_k^{-1}(x)$이므로((가), (라)와 $c_k(p) = k$) $\rho'(j) = d_k^{-1}(\rho(d_i(j))) = \theta(j)$이다. 곧 $\rho'$은 $p$를 고정하고 $\{0, \dots, p - 1\}$ 위에서 $\theta$와 같다. 치환의 부호의 (1), (3)에 의해
$$
\begin{aligned}
\operatorname{sgn}(\rho') &= (-1)^{p-k}(-1)^{p-i}\operatorname{sgn}(\rho) \\
&= (-1)^{i+k}\operatorname{sgn}(\rho)
\end{aligned}
$$
이다($(-1)^{2p - i - k} = (-1)^{i+k}$이다).

(바) $\operatorname{sgn}(\theta) = \operatorname{sgn}(\rho')$를 보인다. $j \in \{0, \dots, p - 1\}$이면 정수 $n \ge 0$에 대한 귀납으로 $\rho'^n(j) = \theta^n(j)$이다([[power-in-a-group|군의 거듭제곱]]의 정의 $\rho'^{n+1} = \rho'\rho'^n$과 $\theta^n(j) \in \{0, \dots, p - 1\}$). 따라서 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)에 의해 $O_{\rho'}(j) = O_\theta(j)$이고, $O_{\rho'}(p) = \{p\}$이다. 곧 $\operatorname{Orb}(\rho') = \operatorname{Orb}(\theta) \cup \{\{p\}\}$이고 $\{p\} \notin \operatorname{Orb}(\theta)$($\operatorname{Orb}(\theta)$의 원소는 $\{0, \dots, p - 1\}$의 부분집합이다)이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $|\operatorname{Orb}(\rho')| = |\operatorname{Orb}(\theta)| + 1$이다. 그러면
$$
\begin{aligned}
&|\{0, \dots, p\}| - |\operatorname{Orb}(\rho')| \\
&\quad = (p + 1) - |\operatorname{Orb}(\theta)| - 1 \\
&\quad = |\{0, \dots, p - 1\}| - |\operatorname{Orb}(\theta)|
\end{aligned}
$$
이므로 치환의 부호의 (2)에 의해 $\operatorname{sgn}(\theta) = \operatorname{sgn}(\rho')$이다.

(사) $\varepsilon = \operatorname{sgn}(\rho)$이므로, (나)에 의해 $\sigma - \{w_i\}$의 크기순 꼭짓점 열로 정의한 기호는 $[w^{\setminus i}] = \operatorname{sgn}(\theta)\, e_{\sigma - \{w_i\}} = (-1)^{i+k}\varepsilon\, e_{\sigma - \{w_i\}}$이다.

**(5)의 증명.** $\sigma$의 크기순 꼭짓점 열은 $\sigma$만으로 정해지므로 $\rho_w$는 $L$에서 보든 $K$에서 보든 같다. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (i)에 의해 $j_{L^{(p)}, K^{(p)}}$는 $R$-준동형이고 $R^{L^{(p)}}$의 $e_\sigma$를 $R^{K^{(p)}}$의 $e_\sigma$로 보내며, 준동형은 $-x$를 $-$(상)으로 보낸다. 여기서 $L^{(p)} \subseteq K^{(p)}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[선분과 삼각형의 기호]
$\sigma = \{3, 7\}$이면 크기순 꼭짓점 열은 $(3, 7)$이고 $[3, 7] = e_\sigma$, $[7, 3] = -e_\sigma$입니다. $\tau = \{0, 1, 2\}$이면 $[0, 1, 2] = [1, 2, 0] = [2, 0, 1] = e_\tau$이고 $[1, 0, 2] = [0, 2, 1] = [2, 1, 0] = -e_\tau$입니다. 예컨대 $(1, 2, 0)$의 자리 치환 $\rho$는 $w_i = u_{\rho(i)}$에서 $\rho(0) = 1$, $\rho(1) = 2$, $\rho(2) = 0$인 길이 $3$인 순환치환이고, 부호는 $1$입니다.
:::

:::example[꼭짓점을 하나 뺄 때의 부호]
$w = (2, 0, 1)$이면 $[w] = e_{\{0, 1, 2\}}$이고 $\varepsilon = 1$입니다. $i = 0$이면 $w_0 = 2 = u_2$이므로 $k = 2$이고, (4)에 의해 $[0, 1] = (-1)^{0+2} e_{\{0, 1\}} = e_{\{0, 1\}}$입니다. $i = 1$이면 $w_1 = 0 = u_0$이므로 $[2, 1] = (-1)^{1+0} e_{\{1, 2\}} = -e_{\{1, 2\}}$이고, 이것은 (2)로 직접 본 $[2, 1] = -[1, 2]$와 같습니다. $i = 2$이면 $w_2 = 1 = u_1$이므로 $[2, 0] = (-1)^{3} e_{\{0, 2\}} = -e_{\{0, 2\}}$입니다.
:::

:::counterexample[$1 + 1 = 0$인 계수에서는 방향이 보이지 않는다]
(3)의 "$e_\sigma$인 것과 $-e_\sigma$인 것이 모두 있다"는 두 꼭짓점 열의 기호가 같은 원소라는 뜻이 아닙니다. $R$에서 $1 + 1 = 0$이면 $-e_\sigma = e_\sigma$이므로, 이때는 $\sigma$의 모든 꼭짓점 열의 기호가 같은 원소 $e_\sigma$입니다. 그래서 (2)를 "기호가 같으면 $\rho$는 짝치환이다"로 거꾸로 읽을 수는 없습니다. $R = \mathbb{Z}$이면 $e_\sigma \ne -e_\sigma$이므로 기호가 같은 것은 정확히 자리 치환의 부호가 같을 때입니다.
:::

## 확인 질문

:::check[$[4, 1, 9, 6]$은 $e_{\{1, 4, 6, 9\}}$와 $-e_{\{1, 4, 6, 9\}}$ 가운데 어느 것인가?]
$e_{\{1, 4, 6, 9\}}$입니다. 크기순 꼭짓점 열 $(1, 4, 6, 9)$에서 $0$번째와 $1$번째 항을 맞바꾸고, 이어서 $2$번째와 $3$번째 항을 맞바꾸면 $(4, 1, 9, 6)$이 됩니다. (2)에 의해 맞바꿀 때마다 부호가 바뀌므로 $(-1)(-1) = 1$입니다.
:::

:::check[$[w] = -e_\sigma$이고 $w_2 = u_0$일 때 $[w^{\setminus 2}]$는?]
(4)에 의해 $(-1)^{2+0}(-1)e_{\sigma - \{w_2\}} = -e_{\sigma - \{u_0\}}$입니다.
:::

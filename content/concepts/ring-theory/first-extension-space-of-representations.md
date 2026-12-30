---
title: 퀴버의 표현의 확대와 Ext¹
title_en: Extensions of Representations of a Quiver and Ext¹
aliases: [표현의 확대, 표현의 Ext¹, 퀴버의 표현의 확대, extension of representations, Ext space of quiver representations]
kind: theorem
field: ring-theory
msc: ["16G20", "16E30"]
level: undergrad
summary: 두 유한차원 표현 V, W의 꼭짓점마다의 선형사상 묶음을 화살표마다의 선형사상 묶음으로 보내는 사상 하나를 만들면, 핵은 사상의 공간이고 여핵이 Ext¹이다. V의 W에 의한 확대마다 Ext¹의 원소가 하나 정해지고, 두 확대가 동치인 것은 이 원소가 같을 때이며, 갈라지는 것은 이 원소가 0일 때이다. 꼭짓점의 단순표현 사이의 Ext¹의 차원은 화살표의 개수이다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, dual-quiver-representation, matrices-and-linear-maps-over-a-field, quotient-module, dual-space, direct-sum-of-left-modules, rank-nullity-over-a-field, dual-map, path-algebra-examples, extensions-of-modules, representations-as-modules-over-the-path-algebra]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "2.9 Problems, Problem 2.21, Problem 2.22 (a), Problem 2.23, p.30"
    checked: original
    note: "Problem 2.21 은 아무 대수의 표현 W 의 V 에 의한 확대를 블록 삼각행렬로 적고, 대수의 원소마다 선형사상을 정하는 1-코사이클의 공간을 코바운더리의 공간으로 나눈 것을 Ext¹ 로 정하며, 확대의 분류를 문제로 묻는다. 세 문제 모두 풀이는 없다. 이 항목은 대수의 원소마다가 아니라 화살표마다 선형사상을 정하므로 코사이클의 조건이 없고, 몫만 남는다. 출처의 Ext¹(W, V) 도 여기와 같이 첫째 자리가 몫, 둘째 자리가 부분이다. Problem 2.21 의 (d)는 W 와 V 가 유한차원 기약표현이면 두 확대의 가운데 표현이 동형인 것과 두 류가 비례하는 것이 같다는 것, Ext¹ 이 0 인 것과 모든 확대가 자명한 것이 같다는 것을 보이라고 한다. 뒤의 것이 (5)에 해당하고, 예시 '화살표 하나의 두 단순표현'과 반례 '가운데 표현이 같아도 동치가 아닐 수 있다'는 앞의 것이 나타나는 경우이다. Problem 2.22 의 (a)는 다항식환의 1차원 표현 사이의 Ext¹ 을 구하라는 문제이고, 변수가 하나이면 예시 '고리 퀴버'에서 두 표현이 1차원인 경우이다. Problem 2.23 은 비순환 퀴버의 기약표현 사이의 Ext¹ 을 구하라는 문제이고, 이 항목의 (7)은 비순환이 아닌 퀴버의 꼭짓점의 단순표현도 다룬다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.1 The Euler-Ringel form, p.2"
    checked: original
    note: "꼭짓점의 단순표현 사이의 Ext¹ 의 차원이 화살표의 개수라고 증명 없이 적는다."
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 9.2.3 (2), p.30; Appendix A. Exact sequences, p.41"
    checked: original
    note: "출처는 Ext 를 공간으로 정하지 않고, 모든 확대가 갈라진다는 것을 Ext(Z, X) = 0 이라는 글자로 적는다. 이 항목의 (5)에 의해 두 말은 유한차원 표현에서 같은 뜻이다. Lemma 9.2.3 (2)는 고윳값이 다른 두 조르당 블록이 주는 고리 퀴버의 표현 사이에서 이 말이 성립한다는 것이고, 예시 '고리 퀴버'의 끝은 두 블록의 크기가 1 인 경우이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리와 방향 있는 순환이 있어도 된다. 표현, 사상, $\operatorname{Hom}_Q$, 동형, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 짧은 완전열은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합과 갈라진다는 말은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것, 쌍대표현은 [[dual-quiver-representation|쌍대표현]]의 것이다. $L(V_i, W_i)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, 몫공간은 [[quotient-module|몫가군]]의 것이다. 아래에서 $V$, $V'$, $W$, $W'$은 $Q$의 유한차원 표현이다.

**두 공간과 그 사이의 사상.** $i \in Q_0$마다 $f_i \in L(V_i, W_i)$를 정한 묶음 $f = (f_i)$ 전체의 집합을 $L_{Q_0}(V, W)$로, $a \in Q_1$마다 $g_a \in L(V_{\mathsf{s}(a)}, W_{\mathsf{t}(a)})$를 정한 묶음 $g = (g_a)$ 전체의 집합을 $L_{Q_1}(V, W)$로 쓴다. 둘은 성분마다의 연산으로 $F$ 위의 벡터공간이다. 함수 $d_{V,W} : L_{Q_0}(V, W) \to L_{Q_1}(V, W)$를 모든 $a \in Q_1$에서
$$
d_{V,W}(f)_a = W_a \circ f_{\mathsf{s}(a)} - f_{\mathsf{t}(a)} \circ V_a
$$
로 정한다.

**Ext¹.** 아래 (1)에 의해 $d_{V,W}$는 선형사상이다. 몫공간
$$
\begin{aligned}
&\operatorname{Ext}^1_Q(V, W) \\
&\quad = L_{Q_1}(V, W)/\operatorname{Ran} d_{V,W}
\end{aligned}
$$
를 $V$, $W$의 **Ext¹**이라 하고, $g$의 류 $g + \operatorname{Ran} d_{V,W}$를 $[g]$로 쓴다.

**확대.** 유한차원 표현의 짧은 완전열
$$
\xi :\ 0 \to W \xrightarrow{\ \alpha\ } E \xrightarrow{\ \beta\ } V \to 0
$$
을 $V$의 $W$에 의한 **확대**(extension)라 한다. $\xi' : 0 \to W \xrightarrow{\alpha'} E' \xrightarrow{\beta'} V \to 0$도 $V$의 $W$에 의한 확대일 때, $\theta \circ \alpha = \alpha'$이고 $\beta' \circ \theta = \beta$인 사상 $\theta : E \to E'$이 있으면 $\xi$가 $\xi'$과 **동치**(equivalent)라 한다.

**묶음이 주는 확대.** $g \in L_{Q_1}(V, W)$일 때, $i$에서는 $W_i \oplus V_i$이고 $a \in Q_1$에서는
$$
(w, v) \text{를 } (W_a w + g_a v,\ V_a v) \text{로}
$$
보내는 선형사상인 표현을 $E_g$로 쓴다. $i$에서 $w$를 $(w, 0)$으로 보내는 묶음을 $\alpha_g : W \to E_g$로, $(w, v)$를 $v$로 보내는 묶음을 $\beta_g : E_g \to V$로 쓰고, $0 \to W \xrightarrow{\alpha_g} E_g \xrightarrow{\beta_g} V \to 0$을 $\xi_g$로 쓴다.

다음이 성립한다.

1. (계산) $d_{V,W}$는 선형사상이고 $\operatorname{Ker} d_{V,W} = \operatorname{Hom}_Q(V, W)$이다. $\operatorname{Ext}^1_Q(V, W)$는 유한차원이고, $Q_1 = \emptyset$이면 $\{0\}$이다.
2. (사상이 주는 사상) $u : V' \to V$와 $\psi : W \to W'$이 사상이라 하자.
   - (i) $[g]$를 $a$-성분이 $g_a \circ u_{\mathsf{s}(a)}$인 묶음의 류로 보내는 선형사상 $u^* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V', W)$와, $[g]$를 $a$-성분이 $\psi_{\mathsf{t}(a)} \circ g_a$인 묶음의 류로 보내는 선형사상 $\psi_* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V, W')$이 있다.
   - (ii) $(1_V)^*$와 $(1_W)_*$는 항등함수이다. $u' : V'' \to V'$과 $\psi' : W' \to W''$이 유한차원 표현 사이의 사상이면 $(u \circ u')^* = u'^* \circ u^*$, $(\psi' \circ \psi)_* = \psi'_* \circ \psi_*$이고, $u^* \circ \psi_* = \psi_* \circ u^*$이다. $u$에 $u^*$를, $\psi$에 $\psi_*$를 대응시키는 함수는 선형이다. $u$가 동형사상이면 $u^*$가, $\psi$가 동형사상이면 $\psi_*$가 동형사상이다.
3. (모든 확대) $g \in L_{Q_1}(V, W)$이면 $\xi_g$는 $V$의 $W$에 의한 확대이다. 거꾸로 $\xi$가 위와 같은 확대이고 $\sigma_i : V_i \to E_i$($i \in Q_0$)가 $\beta_i \circ \sigma_i$가 항등함수인 선형사상의 묶음이면, 모든 $a \in Q_1$에서
   $$
   \begin{aligned}
   &\alpha_{\mathsf{t}(a)} \circ g_a \\
   &\quad = E_a \circ \sigma_{\mathsf{s}(a)} - \sigma_{\mathsf{t}(a)} \circ V_a
   \end{aligned}
   $$
   인 $g \in L_{Q_1}(V, W)$가 정확히 하나 있고, $\xi_g$는 $\xi$와 동치이다. 이런 묶음 $(\sigma_i)$는 언제나 있다.
4. (확대의 류)
   - (i) 확대 사이의 동치를 주는 사상 $\theta$는 늘 동형사상이다. 모든 확대는 자신과 동치이고, $\xi$가 $\xi'$과 동치이면 $\xi'$은 $\xi$와 동치이며, $\xi$가 $\xi'$과, $\xi'$이 $\xi''$과 동치이면 $\xi$는 $\xi''$과 동치이다.
   - (ii) $g, g' \in L_{Q_1}(V, W)$일 때 $\xi_g$와 $\xi_{g'}$이 동치인 것은 정확히 $[g] = [g']$일 때이다. 따라서 $\xi$가 $V$의 $W$에 의한 확대이면, $\xi_g$가 $\xi$와 동치인 모든 $g$에서 $[g]$는 같은 원소이다. 이것을 $\xi$의 **류**라 하고 $[\xi]$로 쓴다. 두 확대가 동치인 것은 정확히 두 류가 같을 때이고, $\operatorname{Ext}^1_Q(V, W)$의 모든 원소는 어떤 확대의 류이다.
   - (iii) $\xi$가 위와 같은 확대이고 $\zeta : 0 \to W' \xrightarrow{\alpha'} E' \xrightarrow{\beta'} V' \to 0$이 $V'$의 $W'$에 의한 확대이며 $u : V \to V'$, $\psi : W \to W'$이 사상이라 하자. $\theta \circ \alpha = \alpha' \circ \psi$이고 $\beta' \circ \theta = u \circ \beta$인 사상 $\theta : E \to E'$이 있는 것은 정확히 $\operatorname{Ext}^1_Q(V, W')$에서 $\psi_*[\xi] = u^*[\zeta]$일 때이다.
5. (갈라지는 확대) $[\xi] = 0$인 것은 정확히 $\xi$가 갈라질 때이다. 따라서 $\operatorname{Ext}^1_Q(V, W) = \{0\}$인 것은 정확히 $V$의 $W$에 의한 모든 확대가 갈라질 때이다.
6. (직합) $n, m \ge 0$이고 $V = \bigoplus_{k=1}^{n} V^{(k)}$, $W = \bigoplus_{l=1}^{m} W^{(l)}$이 유한차원 표현의 직합이면, $z$를 $(l, k)$ 성분이 $(\operatorname{pr}_l)_*(\iota_k)^* z$인 모임으로 보내는 함수는 $\operatorname{Ext}^1_Q(V, W)$에서 $\operatorname{Ext}^1_Q(V^{(k)}, W^{(l)})$들의 원소를 하나씩 정한 모임 전체의 공간으로의 동형사상이다. 따라서
   $$
   \begin{aligned}
   &\dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \sum_{l=1}^{m} \sum_{k=1}^{n} \dim_F X_{l,k}
   \end{aligned}
   $$
   이다. 여기서 $X_{l,k} = \operatorname{Ext}^1_Q(V^{(k)}, W^{(l)})$이다.
7. (꼭짓점의 단순표현) $i, j \in Q_0$이면 $\dim_F \operatorname{Ext}^1_Q(\mathsf{S}_i, \mathsf{S}_j)$는 $i$에서 $j$로 가는 화살표의 개수이다.
8. (쌍대) $[g]$를 $a$-성분이 $(g_a)^\vee$인 묶음의 류로 보내는 함수는 동형사상 $\operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_{Q^{\mathrm{op}}}(W^\vee, V^\vee)$이다. 특히 두 공간의 차원이 같다.

$V$의 $W$에 의한 확대 전체나 그 동치류 전체를 집합으로 모으지는 않는다. (4)는 확대마다 $\operatorname{Ext}^1_Q(V, W)$의 원소가 하나 정해지고, 동치인 확대끼리만 같은 원소를 가지며, 모든 원소가 이렇게 나온다는 말이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver; loops and oriented cycles are allowed. Representations, morphisms, $\operatorname{Hom}_Q$, isomorphism and $\mathsf{S}_i$; short exact sequences; direct sums and splitting; dual representations; $L(V_i, W_i)$; and quotient spaces are as in the items on them. Below $V$, $V'$, $W$, $W'$ are finite-dimensional representations of $Q$.

**Two spaces and a map between them.** Write $L_{Q_0}(V, W)$ for the set of all families $f = (f_i)$ with $f_i \in L(V_i, W_i)$ for $i \in Q_0$, and $L_{Q_1}(V, W)$ for the set of all families $g = (g_a)$ with $g_a \in L(V_{\mathsf{s}(a)}, W_{\mathsf{t}(a)})$ for $a \in Q_1$. Both are vector spaces over $F$ under componentwise operations. Define $d_{V,W} : L_{Q_0}(V, W) \to L_{Q_1}(V, W)$ by
$$
d_{V,W}(f)_a = W_a \circ f_{\mathsf{s}(a)} - f_{\mathsf{t}(a)} \circ V_a
$$
for all $a \in Q_1$.

**Ext¹.** By (1) below $d_{V,W}$ is linear. The quotient space
$$
\begin{aligned}
&\operatorname{Ext}^1_Q(V, W) \\
&\quad = L_{Q_1}(V, W)/\operatorname{Ran} d_{V,W}
\end{aligned}
$$
is called the **Ext¹** of $V$, $W$, and the class $g + \operatorname{Ran} d_{V,W}$ of $g$ is written $[g]$.

**Extensions.** A short exact sequence of finite-dimensional representations
$$
\xi :\ 0 \to W \xrightarrow{\ \alpha\ } E \xrightarrow{\ \beta\ } V \to 0
$$
is called an **extension** of $V$ by $W$. If $\xi' : 0 \to W \xrightarrow{\alpha'} E' \xrightarrow{\beta'} V \to 0$ is also an extension of $V$ by $W$ and there is a morphism $\theta : E \to E'$ with $\theta \circ \alpha = \alpha'$ and $\beta' \circ \theta = \beta$, then $\xi$ is said to be **equivalent** to $\xi'$.

**The extension given by a family.** For $g \in L_{Q_1}(V, W)$ write $E_g$ for the representation that is $W_i \oplus V_i$ at $i$ and at $a \in Q_1$ is the linear map sending
$$
(w, v) \text{ to } (W_a w + g_a v,\ V_a v).
$$
Write $\alpha_g : W \to E_g$ for the family sending $w$ to $(w, 0)$ at $i$, $\beta_g : E_g \to V$ for the family sending $(w, v)$ to $v$, and $\xi_g$ for $0 \to W \xrightarrow{\alpha_g} E_g \xrightarrow{\beta_g} V \to 0$.

The following hold.

1. (Computation) $d_{V,W}$ is linear and $\operatorname{Ker} d_{V,W} = \operatorname{Hom}_Q(V, W)$. The space $\operatorname{Ext}^1_Q(V, W)$ is finite-dimensional, and it is $\{0\}$ if $Q_1 = \emptyset$.
2. (Maps given by morphisms) Let $u : V' \to V$ and $\psi : W \to W'$ be morphisms.
   - (i) There are a linear map $u^* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V', W)$ sending $[g]$ to the class of the family with $a$-component $g_a \circ u_{\mathsf{s}(a)}$, and a linear map $\psi_* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V, W')$ sending $[g]$ to the class of the family with $a$-component $\psi_{\mathsf{t}(a)} \circ g_a$.
   - (ii) $(1_V)^*$ and $(1_W)_*$ are identity functions. If $u' : V'' \to V'$ and $\psi' : W' \to W''$ are morphisms between finite-dimensional representations, then $(u \circ u')^* = u'^* \circ u^*$ and $(\psi' \circ \psi)_* = \psi'_* \circ \psi_*$, and $u^* \circ \psi_* = \psi_* \circ u^*$. The functions taking $u$ to $u^*$ and $\psi$ to $\psi_*$ are linear. If $u$ is an isomorphism, so is $u^*$; if $\psi$ is an isomorphism, so is $\psi_*$.
3. (All extensions) If $g \in L_{Q_1}(V, W)$, then $\xi_g$ is an extension of $V$ by $W$. Conversely, if $\xi$ is an extension as above and $\sigma_i : V_i \to E_i$ ($i \in Q_0$) is a family of linear maps with $\beta_i \circ \sigma_i$ the identity, then there is exactly one $g \in L_{Q_1}(V, W)$ with
   $$
   \begin{aligned}
   &\alpha_{\mathsf{t}(a)} \circ g_a \\
   &\quad = E_a \circ \sigma_{\mathsf{s}(a)} - \sigma_{\mathsf{t}(a)} \circ V_a
   \end{aligned}
   $$
   for all $a \in Q_1$, and $\xi_g$ is equivalent to $\xi$. Such a family $(\sigma_i)$ always exists.
4. (The class of an extension)
   - (i) A morphism $\theta$ giving an equivalence of extensions is always an isomorphism. Every extension is equivalent to itself; if $\xi$ is equivalent to $\xi'$, then $\xi'$ is equivalent to $\xi$; and if $\xi$ is equivalent to $\xi'$ and $\xi'$ to $\xi''$, then $\xi$ is equivalent to $\xi''$.
   - (ii) For $g, g' \in L_{Q_1}(V, W)$, $\xi_g$ and $\xi_{g'}$ are equivalent exactly when $[g] = [g']$. Hence if $\xi$ is an extension of $V$ by $W$, then $[g]$ is the same element for all $g$ such that $\xi_g$ is equivalent to $\xi$. It is called the **class** of $\xi$ and written $[\xi]$. Two extensions are equivalent exactly when their classes are equal, and every element of $\operatorname{Ext}^1_Q(V, W)$ is the class of some extension.
   - (iii) Let $\xi$ be an extension as above, $\zeta : 0 \to W' \xrightarrow{\alpha'} E' \xrightarrow{\beta'} V' \to 0$ an extension of $V'$ by $W'$, and $u : V \to V'$, $\psi : W \to W'$ morphisms. There is a morphism $\theta : E \to E'$ with $\theta \circ \alpha = \alpha' \circ \psi$ and $\beta' \circ \theta = u \circ \beta$ exactly when $\psi_*[\xi] = u^*[\zeta]$ in $\operatorname{Ext}^1_Q(V, W')$.
5. (Split extensions) $[\xi] = 0$ exactly when $\xi$ splits. Hence $\operatorname{Ext}^1_Q(V, W) = \{0\}$ exactly when every extension of $V$ by $W$ splits.
6. (Direct sums) If $n, m \ge 0$ and $V = \bigoplus_{k=1}^{n} V^{(k)}$, $W = \bigoplus_{l=1}^{m} W^{(l)}$ are direct sums of finite-dimensional representations, then sending $z$ to the family with $(l, k)$ component $(\operatorname{pr}_l)_*(\iota_k)^* z$ is an isomorphism from $\operatorname{Ext}^1_Q(V, W)$ to the space of all families choosing one element of each $\operatorname{Ext}^1_Q(V^{(k)}, W^{(l)})$. Hence
   $$
   \begin{aligned}
   &\dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \sum_{l=1}^{m} \sum_{k=1}^{n} \dim_F X_{l,k},
   \end{aligned}
   $$
   where $X_{l,k} = \operatorname{Ext}^1_Q(V^{(k)}, W^{(l)})$.
7. (Simple representations of vertices) For $i, j \in Q_0$, $\dim_F \operatorname{Ext}^1_Q(\mathsf{S}_i, \mathsf{S}_j)$ is the number of arrows from $i$ to $j$.
8. (Duality) Sending $[g]$ to the class of the family with $a$-component $(g_a)^\vee$ is an isomorphism $\operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_{Q^{\mathrm{op}}}(W^\vee, V^\vee)$. In particular the two spaces have the same dimension.

We do not collect all extensions of $V$ by $W$, or all their equivalence classes, into a set. Item (4) says that each extension determines one element of $\operatorname{Ext}^1_Q(V, W)$, that only equivalent extensions have the same element, and that every element arises in this way.
:::

## 직관

부분표현이 $W$이고 몫표현이 $V$인 표현 $E$는 몇 가지나 될까요? 꼭짓점마다의 공간은 정해져 있습니다. $W_i$의 여공간을 하나 잡으면 $E_i$는 $W_i \oplus V_i$입니다. 남은 것은 화살표의 사상이고, 블록으로 적으면 대각선 자리는 $W_a$와 $V_a$로 정해져 있습니다. 마음대로 정할 수 있는 것은 $V$ 쪽에서 $W$ 쪽으로 넘어가는 블록 $g_a$ 하나뿐입니다. 퀴버의 화살표 사이에는 지켜야 할 관계가 없으므로 $g_a$는 정말로 아무 선형사상이나 됩니다.

다만 여공간을 다르게 잡으면 같은 $E$가 다른 $g$로 적힙니다. 여공간을 $f$만큼 기울이면 $g$는 $d_{V,W}(f)$만큼 바뀝니다. 그러므로 확대를 동치만큼 세려면 $g$ 전체를 $\operatorname{Ran} d_{V,W}$로 나누어야 하고, 그 몫이 $\operatorname{Ext}^1_Q(V, W)$입니다. 같은 사상 $d_{V,W}$의 핵은 사상의 공간입니다. 두 공간이 한 사상의 양 끝에 놓여 있다는 것이 뒤에서 차원을 셈할 때 쓰입니다.

(7)은 화살표의 뜻을 새로 읽게 해 줍니다. $i$에서 $j$로 가는 화살표마다 $\mathsf{S}_i$ 아래에 $\mathsf{S}_j$를 붙이는 서로 독립인 방법이 하나씩 생깁니다. 그런 화살표가 없으면 $\mathsf{S}_i$ 아래에 $\mathsf{S}_j$를 붙이는 방법은 나란히 놓는 것뿐입니다.

확대와 동치라는 말은 가환환 위의 [[extensions-of-modules|가군의 확대와 Ext¹]]과 같은 꼴입니다. 거기에서는 첫째 자리의 가군의 유한 자유 표시마다 공간이 하나씩 있었고 "$\operatorname{Ext}^1_R(M, N)$"은 글자였습니다. 여기에서는 $V$와 $W$만으로 정해진 공간 하나이고, 경로 대수가 가환환이 아니어도 됩니다.

## 증명

:::idea
꼭짓점마다 $\beta_i$의 선형인 오른쪽 역 $\sigma_i$를 잡으면 $E_i$가 $W_i \oplus V_i$와 같아지고, 묶음 $(\sigma_i)$가 화살표와 맞물리지 못하는 만큼이 $g$이다. $E_g$에서 $E_{g'}$으로 가는, 양 끝을 지키는 선형사상은 $(w, v)$를 $(w + f_i v, v)$로 보내는 것뿐이다. 이것이 화살표와 맞물리는 조건이 $g - g' = d_{V,W}(f)$이다.
:::

:::hint
(3): $E_a \sigma_{\mathsf{s}(a)} v - \sigma_{\mathsf{t}(a)}V_a v$에 $\beta_{\mathsf{t}(a)}$를 적용하면 무엇이 되는가?
:::

:::hint
(4)의 (ii)는 (iii)의 식을 $u = 1_V$, $\psi = 1_W$에서 본 것이다. $E_g$와 $E_{g'}$ 사이의 $\theta$의 꼴부터 정한다.
:::

:::proof
$a \in Q_1$마다 $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$를 첨자로만 쓴다. 선형사상의 합과 합성의 계산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)과 (2)이다.

**(1)의 증명.** $f$에 대하여 $d_{V,W}(f)_a$는 선형이다. $d_{V,W}(f) = 0$인 것은 모든 $a$에서 $W_a \circ f_s = f_t \circ V_a$라는 것, 곧 $f$가 사상이라는 것이다. $L(V_s, W_t)$는 [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 유한차원이고 $L_{Q_1}(V, W)$는 이런 공간 유한 개의 직합이므로 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (6)에 의해 유한차원이다. 그 몫공간은 표준 준동형의 상이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1)에 의해 유한차원이다. $Q_1 = \emptyset$이면 $L_{Q_1}(V, W)$의 원소는 하나뿐이다.

**(2)의 증명.** (i) $f \in L_{Q_0}(V, W)$이면 $u$가 사상이므로
$$
\begin{aligned}
&d_{V,W}(f)_a \circ u_s \\
&\quad = W_a \circ f_s \circ u_s - f_t \circ V_a \circ u_s \\
&\quad = W_a \circ (f_s \circ u_s) - (f_t \circ u_t) \circ V'_a
\end{aligned}
$$
이고, 이것은 $i$-성분이 $f_i \circ u_i$인 묶음의 $d_{V',W}$의 $a$-성분이다. 따라서 $g$를 $(g_a \circ u_s)_a$로 보내는 선형사상은 $\operatorname{Ran} d_{V,W}$의 원소를 $\operatorname{Ran} d_{V',W}$의 원소로 보낸다. $[g] = [g']$이면 [[quotient-module|몫가군]]의 (2)에 의해 $g - g' \in \operatorname{Ran} d_{V,W}$이므로 두 값의 류가 같다. 곧 $u^*$가 정해지고, 류의 연산이 대표의 연산이므로 $u^*$는 선형이다. $\psi$가 사상이므로
$$
\begin{aligned}
&\psi_t \circ d_{V,W}(f)_a \\
&\quad = \psi_t \circ W_a \circ f_s - \psi_t \circ f_t \circ V_a \\
&\quad = W'_a \circ (\psi_s \circ f_s) - (\psi_t \circ f_t) \circ V_a
\end{aligned}
$$
이고, 이것은 $i$-성분이 $\psi_i \circ f_i$인 묶음의 $d_{V,W'}$의 $a$-성분이다. 같은 까닭으로 $\psi_*$가 정해진다.

(ii) 처음 네 등식은 묶음 $g$에서 바로 성립한다. $u^*\psi_*[g]$와 $\psi_*u^*[g]$는 모두 $a$-성분이 $\psi_t \circ g_a \circ u_s$인 묶음의 류이다. $g_a \circ u_s$는 $u$에 대하여, $\psi_t \circ g_a$는 $\psi$에 대하여 선형이다. $u$가 동형사상이면 $(u^{-1})^*$가 $u^*$의 역함수이고, $\psi$가 동형사상이면 $(\psi^{-1})_*$가 $\psi_*$의 역함수이다.

**(3)의 증명.** $(\alpha_g)_t(W_a w) = (W_a w, 0)$은 $(E_g)_a(w, 0)$과 같고 $(\beta_g)_t((E_g)_a(w, v)) = V_a v$이므로 $\alpha_g$와 $\beta_g$는 사상이다. $\alpha_g$는 단사, $\beta_g$는 전사이고 $\operatorname{Ran} \alpha_g = \operatorname{Ker} \beta_g$이다. $E_g$는 유한차원이므로 $\xi_g$는 확대이다.

$\xi$가 확대라 하자. $i$마다 $V_i$의 기저를 잡고, 기저의 각 벡터 $b$에 $\beta_i(e) = b$인 $e \in E_i$를 대응시키는 선형사상 $\sigma_i : V_i \to E_i$를 잡는다(쌍대공간과 쌍대기저의 (1)). 고르는 벡터는 모두 유한 개이다. $\beta_i \circ \sigma_i$는 기저에서 항등함수와 같으므로 항등함수이다.

이제 $(\sigma_i)$가 이런 묶음이라 하자. $v \in V_s$이면 $\beta$가 사상이므로
$$
\begin{aligned}
&\beta_t(E_a \sigma_s v - \sigma_t V_a v) \\
&\quad = V_a \beta_s \sigma_s v - \beta_t \sigma_t V_a v \\
&\quad = V_a v - V_a v = 0
\end{aligned}
$$
이다. $\operatorname{Ker} \beta_t = \operatorname{Ran} \alpha_t$이고 $\alpha_t$는 단사이므로 $\alpha_t(g_a v) = E_a \sigma_s v - \sigma_t V_a v$인 $g_a v \in W_t$가 정확히 하나 있다. 오른쪽이 $v$에 대하여 선형이고 $\alpha_t$가 단사인 선형사상이므로 $g_a$는 선형이다. $\theta_i(w, v) = \alpha_i w + \sigma_i v$로 정한 선형사상 $\theta_i : W_i \oplus V_i \to E_i$의 묶음 $\theta$를 보자.
$$
\begin{aligned}
&E_a\theta_s(w, v) \\
&\quad = \alpha_t W_a w + E_a \sigma_s v \\
&\quad = \alpha_t W_a w + \alpha_t g_a v + \sigma_t V_a v \\
&\quad = \theta_t(W_a w + g_a v,\ V_a v)
\end{aligned}
$$
이므로 $\theta : E_g \to E$는 사상이다. $\theta \circ \alpha_g = \alpha$이고, $\beta_i\theta_i(w, v) = \beta_i \sigma_i v = v$이므로 $\beta \circ \theta = \beta_g$이다. 따라서 $\xi_g$는 $\xi$와 동치이다.

**(4)의 증명.** (i) $\theta : E \to E'$이 동치를 준다고 하자. $\theta_i x = 0$이면 $\beta_i x = \beta'_i\theta_i x = 0$이므로 $x = \alpha_i w$이고 $\alpha'_i w = \theta_i\alpha_i w = 0$이므로 $w = 0$, $x = 0$이다. 곧 $\theta$는 단사이다. [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (5)의 (ii)에 의해 $\underline{\dim}\,E = \underline{\dim}\,W + \underline{\dim}\,V = \underline{\dim}\,E'$이므로 그 (5)의 (iii)에 의해 $\theta$는 동형사상이다. 항등사상, $\theta^{-1}$, 두 사상의 합성이 나머지 세 문장의 사상이다.

(iii) 먼저 $\xi = \xi_g$, $\zeta = \xi_h$인 경우를 보인다. 여기서 $g \in L_{Q_1}(V, W)$, $h \in L_{Q_1}(V', W')$이다. 선형사상의 묶음 $\theta_i : W_i \oplus V_i \to W'_i \oplus V'_i$가 $\theta \circ \alpha_g = \alpha_h \circ \psi$와 $\beta_h \circ \theta = u \circ \beta_g$를 만족하는 것은 정확히 어떤 $f_i \in L(V_i, W'_i)$에 대하여
$$
\theta_i(w, v) = (\psi_i w + f_i v,\ u_i v)
$$
일 때이다. 이때
$$
\begin{aligned}
&\theta_t\bigl((E_g)_a(w, v)\bigr) \\
&\quad = (\psi_t W_a w + \psi_t g_a v + f_t V_a v, \\
&\qquad\ u_t V_a v), \\
&(E_h)_a\bigl(\theta_s(w, v)\bigr) \\
&\quad = (W'_a \psi_s w + W'_a f_s v + h_a u_s v, \\
&\qquad\ V'_a u_s v)
\end{aligned}
$$
이다. $\psi$와 $u$가 사상이므로 두 값이 모든 $(w, v)$에서 같은 것은 정확히
$$
\psi_t \circ g_a - h_a \circ u_s = W'_a \circ f_s - f_t \circ V_a
$$
일 때이다. 따라서 조건을 만족하는 사상 $\theta$가 있는 것은 $(\psi_t \circ g_a)_a - (h_a \circ u_s)_a \in \operatorname{Ran} d_{V,W'}$인 것, 곧 $\psi_*[g] = u^*[h]$인 것과 같다.

(ii) 방금 보인 것을 $V' = V$, $W' = W$, $u = 1_V$, $\psi = 1_W$에 쓰면 첫째 문장이다. $\xi_g$와 $\xi_{g'}$이 모두 $\xi$와 동치이면 (i)에 의해 둘은 동치이므로 $[g] = [g']$이다. 이런 $g$는 (3)에 의해 있다. $\xi$, $\xi'$이 각각 $\xi_g$, $\xi_{g'}$과 동치이면, 둘이 동치인 것은 (i)에 의해 $\xi_g$와 $\xi_{g'}$이 동치인 것과 같고, 따라서 $[\xi] = [\xi']$인 것과 같다. $[g]$는 $\xi_g$의 류이다.

(iii)의 나머지. $\xi$가 $\xi_g$와 $\lambda : E_g \to E$로, $\zeta$가 $\xi_h$와 $\mu : E_h \to E'$으로 동치라 하자. $\theta$를 $\mu^{-1} \circ \theta \circ \lambda$로 보내는 함수는 $\xi$, $\zeta$에 관한 조건을 만족하는 사상 전체에서 $\xi_g$, $\xi_h$에 관한 조건을 만족하는 사상 전체로의 전단사이다. $[\xi] = [g]$이고 $[\zeta] = [h]$이므로 앞의 경우에서 나온다.

**(5)의 증명.** $\xi$가 갈라져서 $\beta \circ \sigma = 1_V$인 사상 $\sigma$가 있으면, 그 성분의 묶음에 (3)을 쓸 때 $E_a \circ \sigma_s - \sigma_t \circ V_a = 0$이므로 $g = 0$이고 $[\xi] = 0$이다. $[\xi] = 0$이면 $\xi$는 $\xi_0$과 동치이다. $v$를 $(0, v)$로 보내는 묶음 $\tau : V \to E_0$은 사상이고 $\beta_0 \circ \tau = 1_V$이다. 동치를 주는 $\theta : E_0 \to E$에 대하여 $\beta \circ (\theta \circ \tau) = 1_V$이므로 $\xi$는 갈라진다. 둘째 문장은 (4)의 (ii)에 의해 모든 원소가 확대의 류라는 것에서 나온다.

**(6)의 증명.** $(z_{l,k})$를 $\sum_{l=1}^{m} \sum_{k=1}^{n} (\iota_l)_*(\operatorname{pr}_k)^* z_{l,k}$로 보내는 선형사상이 역함수임을 보이면 된다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (1)의 (i)과 이 항목의 (2)의 (ii)에 의해 $\sum_l (\iota_l)_*(\operatorname{pr}_l)_* = (1_W)_*$이고 $\sum_k (\operatorname{pr}_k)^*(\iota_k)^* = (1_V)^*$이다. 위첨자와 아래첨자의 사상은 교환하므로 $z$에서 시작해 되돌아오면 $z$이다. 거꾸로 $(\operatorname{pr}_{l'})_*(\iota_l)_*$는 $l' = l$이면 항등함수, 아니면 $0$이고 $(\iota_{k'})^*(\operatorname{pr}_k)^*$는 $k' = k$이면 항등함수, 아니면 $0$이므로, 모임에서 시작해 되돌아와도 처음의 모임이다.

**(7)의 증명.** $L((\mathsf{S}_i)_{\mathsf{s}(a)}, (\mathsf{S}_j)_{\mathsf{t}(a)})$는 $\mathsf{s}(a) = i$이고 $\mathsf{t}(a) = j$이면 $1$차원, 아니면 $\{0\}$이다. 따라서 $L_{Q_1}(\mathsf{S}_i, \mathsf{S}_j)$의 차원은 $i$에서 $j$로 가는 화살표의 개수이다. 두 표현의 모든 화살표에서의 사상이 영사상이므로 $d_{\mathsf{S}_i,\mathsf{S}_j} = 0$이다.

**(8)의 증명.** [[dual-map|쌍대사상]]의 (1)과 (6)에 의해 $T$를 $T^\vee$로 보내는 함수 $L(V_s, W_t) \to L(W_t^\vee, V_s^\vee)$는 선형이고 단사이다. 쌍대공간과 쌍대기저의 (1)과 (3)에 의해 두 공간의 차원이 같으므로 이것은 동형사상이다. $Q^{\mathrm{op}}$에서 $a$의 시작점은 $t$, 끝점은 $s$이므로 $g$를 $((g_a)^\vee)_a$로 보내는 함수는 동형사상 $L_{Q_1}(V, W) \to L_{Q_1}(W^\vee, V^\vee)$이다. 여기서 오른쪽은 $Q^{\mathrm{op}}$의 표현에 대한 것이다. 꼭짓점에서도 $f$를 $f^\vee = ((f_i)^\vee)_i$로 보내는 함수는 동형사상 $L_{Q_0}(V, W) \to L_{Q_0}(W^\vee, V^\vee)$이다. $f \in L_{Q_0}(V, W)$이면 쌍대사상의 (2)에 의해
$$
\begin{aligned}
&\bigl(d_{V,W}(f)_a\bigr)^\vee \\
&\quad = f_s^\vee \circ W_a^\vee - V_a^\vee \circ f_t^\vee \\
&\quad = -\,d_{W^\vee,V^\vee}(f^\vee)_a
\end{aligned}
$$
이다. 따라서 위의 동형사상은 $\operatorname{Ran} d_{V,W}$를 $\operatorname{Ran} d_{W^\vee,V^\vee}$ 전체로 보내고, 몫공간의 동형사상을 준다.
:::

## 예시와 반례

:::example[화살표 하나의 두 단순표현]
$a : 1 \to 2$에서 $\operatorname{Ext}^1_Q(\mathsf{S}_1, \mathsf{S}_2)$는 $1$차원이고 원소는 $g_a = c$($c \in F$)의 류입니다. $E_g$는 두 꼭짓점에서 $F$이고 화살표에서 $c$를 곱하는 사상입니다. $c = 0$이면 $\mathsf{S}_2 \oplus \mathsf{S}_1$이고, $c \ne 0$이면 $c$에 상관없이 모두 화살표가 동형사상인 표현과 동형입니다. 순서를 바꾼 $\operatorname{Ext}^1_Q(\mathsf{S}_2, \mathsf{S}_1)$은 $\{0\}$입니다.
:::

:::example[고리 퀴버]
고리 $a$ 하나에서 $V_a = T$, $W_a = S$라 하면 $\operatorname{Ext}^1_Q(V, W)$는 $L(V_1, W_1)$을 $S \circ f - f \circ T$ 꼴의 사상 전체로 나눈 것입니다. $V = W = \mathsf{S}_1$이면 $T = S = 0$이므로 $1$차원이고, $g_a = 1$이 주는 $E_g$는 행렬 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$의 표현입니다. $V$와 $W$가 모두 $1$차원이고 $T$, $S$가 서로 다른 수를 곱하는 사상이면 $S \circ f - f \circ T$가 $f$의 $0$이 아닌 배수이므로 $\operatorname{Ext}^1_Q(V, W) = \{0\}$입니다.
:::

:::counterexample[가운데 표현이 같아도 동치가 아닐 수 있다]
첫째 예에서 $c = 1$과 $c = c' \notin \{0, 1\}$인 두 확대는 가운데 표현이 동형이지만 류가 다르므로 동치가 아닙니다. $F$의 원소가 셋 이상이면 이런 $c'$이 있습니다. $F$의 원소가 $0$, $1$뿐이면 이 예에서 확대의 류는 갈라지는 것과 갈라지지 않는 것 둘뿐입니다.
:::

:::remark[가환환 위의 Ext¹ 과의 관계]
고리 퀴버의 경로 대수는 [[path-algebra-examples|경로 대수의 예]]의 (2)에 의해 다항식환 $F[X]$이고, 유한차원 표현 $V$는 유한생성 $F[X]$-가군 $\mathsf{M}(V)$입니다. 이때 $\operatorname{Ext}^1_Q(V, W) = \{0\}$인 것은 [[extensions-of-modules|가군의 확대와 Ext¹]]의 뜻에서 $\operatorname{Ext}^1_{F[X]}(\mathsf{M}(V), \mathsf{M}(W))$가 영가군인 것과 같습니다. 양쪽 모두 모든 확대가 갈라진다는 말이고(이 항목의 (5)와 그 항목의 (5)), [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (3)–(6)에 의해 표현의 확대와 가군의 확대가 서로 옮겨지기 때문입니다. 가군 쪽의 확대의 가운데 가군도 $F$ 위에서 유한차원이므로 유한차원 표현에서 옵니다.
:::

## 확인 질문

:::check[크로네커 퀴버에서 Ext¹(𝖲_1, 𝖲_2)의 원소 (g_a, g_b) = (1, 0)이 주는 확대의 가운데 표현은 무엇일까요?]
두 꼭짓점에서 $F$이고 $a$에서 항등함수, $b$에서 영사상인 표현입니다. (7)에 의해 이 공간은 $2$차원이고, $(1, 0)$과 $(0, 1)$이 주는 가운데 표현은 서로 동형이 아닙니다. 한쪽에서는 $b$의 사상이, 다른 쪽에서는 $a$의 사상이 $0$이기 때문입니다.
:::

:::check[V 가 영표현이면 Ext¹(V, W) 는 무엇일까요?]
$L_{Q_1}(V, W)$가 $\{0\}$이므로 $\{0\}$입니다. 확대로 보면 $\alpha$가 동형사상이고, 이런 완전열은 언제나 갈라집니다.
:::

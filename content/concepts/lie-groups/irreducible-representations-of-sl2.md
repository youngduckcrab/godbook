---
title: sl₂(ℂ)의 기약 표현
title_en: Irreducible Representations of sl₂(ℂ)
aliases: [sl(2) 의 기약 표현의 분류, sl2 의 표준 모형, irreducible representations of sl(2), classification of irreducible representations of sl2]
kind: theorem
field: lie-groups
msc: ["17B10"]
level: undergrad
summary: 정수 m ≥ 0 마다 𝔰𝔩₂(ℂ) 의 m + 1 차원 표현 𝒱_m 을 식으로 만들고, 이것이 기약 표현이며 H 의 고윳값이 m, m − 2, …, −m 이고 고유공간이 모두 1차원임을 보인다. 모든 기약 표현은 이 가운데 정확히 하나와 동형이다.
requires: [set, function, injective-surjective-bijective, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, lie-algebra, representation-of-a-lie-algebra, sl2-weight-vectors]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 4절 The Irreducible Representations of su(2), Theorem 5.9, p.76, 그 증명 끝의 (5.10)과 뒤의 글, p.78–79; 3절 Examples of Representations, 3.4 Some Representations of SU(2), Proposition 5.7 과 그 증명, p.72–73; 10절 Exercises, 연습문제 6, p.96"
    checked: original
    note: "Theorem 5.9 는 정수 m ≥ 0 마다 차원 m + 1 의 기약 표현이 있고 차원이 같은 두 기약 표현은 동형이라고 진술한다. (1)의 식은 (5.10)이고, 출처는 그 식이 관계식을 만족한다는 확인과 기약이라는 것을 연습문제 6 으로 넘긴다. 이 항목은 두 가지를 모두 증명한다. 출처의 표현 π_m 은 두 변수의 동차다항식의 공간 위의 것이고, 이 항목은 ℂ^{m+1} 위에서 (5.10)으로 바로 정한다. 기약의 증명은 다르다. 출처는 Proposition 5.7 에서 불변 부분공간의 원소에 π_m(X) 를 되풀이해 기저의 한 원소의 배수를 얻고, 이 항목은 불변 부분공간도 표현이라는 것과 σ(X) 의 핵이 1차원이라는 것을 쓴다. p.79 의 글은 π_m 에서 기저를 골라 (5.10)을 얻고, 같은 (5.10)을 만족하는 두 표현은 기저를 기저로 보내는 사상으로 동형이라고 한다((4), (5))."
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.4 Representations of sl_2, V_0, V_1, V_2 에 관한 문장, Theorem 11.16 (i), (iii), p.63, (iii)의 증명, p.64; 16절 16.1 Semisimple and reductive Lie algebras, the radical, Example 16.5, p.82"
    checked: original
    note: "Theorem 11.16 의 (i), (iii)이 (2)와 (5)이다. 출처의 V_n 은 두 변수의 n 차 다항식의 공간이고, V_0 이 자명한 표현, V_1 이 2 × 2 행렬에 의한 표현, V_2 가 딸림 표현이라는 문장이 (6)이다. Example 16.5 는 표수가 2 가 아닌 체 k 에서 sl_2(k) 가 자명하지 않은 아이디얼을 갖지 않는다('simple')고 적고, (6)의 (iii)의 둘째 문장이 k = ℂ 인 경우이다. 같은 11.4 절의 Theorem 11.16 (iv)는 모든 유한차원 표현이 기약 표현의 직합으로 쪼개진다는 것이고 이 항목은 다루지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표현, 불변 부분공간, 기약 표현, 표현의 동형 $\cong$, $\mathfrak{sl}_2(\mathbb{C})$의 기저 $H, X, Y$는 [[representation-of-a-lie-algebra|리 대수의 표현]]의 것이고, 고윳값과 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $m$은 $0$ 이상인 정수이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**표준 모형.** $\mathbb{C}^{m+1}$의 표준기저 $e_1, \dots, e_{m+1}$에 대하여 $k \in \{0, 1, \dots, m\}$마다 $u_k = e_{k+1}$로 쓴다. $\mathbb{C}^{m+1}$에서 $\mathbb{C}^{m+1}$로의 선형사상 $\mathsf{h}_m$, $\mathsf{e}_m$, $\mathsf{f}_m$을 기저 $u_0, \dots, u_m$에서의 값
$$
\begin{aligned}
\mathsf{h}_m u_k &= (m - 2k)u_k \\
&\quad (0 \le k \le m), \\
\mathsf{e}_m u_0 &= 0, \\
\mathsf{e}_m u_k &= k(m - k + 1)u_{k-1} \\
&\quad (1 \le k \le m), \\
\mathsf{f}_m u_k &= u_{k+1} \\
&\quad (0 \le k \le m - 1), \\
\mathsf{f}_m u_m &= 0
\end{aligned}
$$
으로 정한다.

다음이 성립한다.

1. (표현) $\sigma_m(H) = \mathsf{h}_m$, $\sigma_m(X) = \mathsf{e}_m$, $\sigma_m(Y) = \mathsf{f}_m$인 $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^{m+1}$ 위의 표현 $\sigma_m$이 정확히 하나 있다. 이 표현 $(\mathbb{C}^{m+1}, \sigma_m)$을 $\mathcal{V}_m$으로 쓴다. 그 차원은 $m + 1$이다.
2. (기약) $\mathcal{V}_m$은 기약 표현이다.
3. (고윳값과 핵) $\mathsf{h}_m$의 고윳값은 정확히 $m + 1$개의 정수 $m, m - 2, \dots, -m$이고, $0 \le k \le m$이면 고윳값 $m - 2k$에 대한 고유공간은 $1$차원 부분공간 $\operatorname{span}_{\mathbb{C}}(u_k)$이다. 또 $\operatorname{Ker} \mathsf{e}_m = \operatorname{span}_{\mathbb{C}}(u_0)$이고 $\operatorname{Ker} \mathsf{f}_m = \operatorname{span}_{\mathbb{C}}(u_m)$이다.
4. (표현 안의 표준 모형) $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이고, $\lambda \in \mathbb{C}$와 $v \in V$가 $v \ne 0_V$, $\sigma(H)v = \lambda v$, $\sigma(X)v = 0_V$를 만족한다고 하자. 그러면 $\lambda$는 $0$ 이상인 정수이다. $m = \lambda$라 하고 $w_0 = v$, $w_{k+1} = \sigma(Y)w_k$로 두면 $U = \operatorname{span}_{\mathbb{C}}(w_0, \dots, w_m)$은 $V$의 $\sigma$-불변 부분공간이고, $0 \le k \le m$에서 $u_k$를 $w_k$로 보내는 선형사상 $\mathbb{C}^{m+1} \to U$는 $\mathcal{V}_m$에서 부분표현 $(U, \sigma_U)$로의 표현의 동형사상이다. 특히 $\dim_{\mathbb{C}} V = m + 1$이면 $(V, \sigma) \cong \mathcal{V}_m$이다.
5. (분류) $(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 기약 표현이면 $(V, \sigma) \cong \mathcal{V}_m$인 정수 $m \ge 0$이 정확히 하나 있고, 그것은 $m = \dim_{\mathbb{C}} V - 1$이다. 따라서 $\mathfrak{sl}_2(\mathbb{C})$의 두 기약 표현이 표현으로서 동형인 것은 정확히 차원이 같을 때이다.
6. (차원이 낮은 경우)
   - (i) $\mathcal{V}_0$은 $\mathbb{C}^1$ 위의 자명한 표현이다.
   - (ii) $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 표준 표현은 $\mathcal{V}_1$과 같다.
   - (iii) $\mathfrak{sl}_2(\mathbb{C})$의 딸림 표현은 $\mathcal{V}_2$와 표현으로서 동형이다. 따라서 리 대수 $\mathfrak{sl}_2(\mathbb{C})$의 아이디얼은 $\{O\}$와 $\mathfrak{sl}_2(\mathbb{C})$뿐이다.
:::

:::english
Representations, invariant subspaces, irreducible representations, isomorphism $\cong$ of representations and the basis $H, X, Y$ of $\mathfrak{sl}_2(\mathbb{C})$ are those of the entry on representations of a Lie algebra, and eigenvalues and eigenspaces are those of the entry on eigenvalues over a field. Let $m$ be an integer with $m \ge 0$. Integers and real numbers written in the place of a complex number are read by the convention of (3) of the entry on the field of complex numbers.

**The standard model.** For the standard basis $e_1, \dots, e_{m+1}$ of $\mathbb{C}^{m+1}$, write $u_k = e_{k+1}$ for each $k \in \{0, 1, \dots, m\}$. Define linear maps $\mathsf{h}_m$, $\mathsf{e}_m$, $\mathsf{f}_m$ from $\mathbb{C}^{m+1}$ to $\mathbb{C}^{m+1}$ by their values on the basis $u_0, \dots, u_m$:
$$
\begin{aligned}
\mathsf{h}_m u_k &= (m - 2k)u_k \\
&\quad (0 \le k \le m), \\
\mathsf{e}_m u_0 &= 0, \\
\mathsf{e}_m u_k &= k(m - k + 1)u_{k-1} \\
&\quad (1 \le k \le m), \\
\mathsf{f}_m u_k &= u_{k+1} \\
&\quad (0 \le k \le m - 1), \\
\mathsf{f}_m u_m &= 0.
\end{aligned}
$$

The following hold.

1. (Representation) There is exactly one representation $\sigma_m$ of $\mathfrak{sl}_2(\mathbb{C})$ on $\mathbb{C}^{m+1}$ with $\sigma_m(H) = \mathsf{h}_m$, $\sigma_m(X) = \mathsf{e}_m$, $\sigma_m(Y) = \mathsf{f}_m$. This representation $(\mathbb{C}^{m+1}, \sigma_m)$ is written $\mathcal{V}_m$. Its dimension is $m + 1$.
2. (Irreducibility) $\mathcal{V}_m$ is an irreducible representation.
3. (Eigenvalues and kernels) The eigenvalues of $\mathsf{h}_m$ are exactly the $m + 1$ integers $m, m - 2, \dots, -m$, and for $0 \le k \le m$ the eigenspace for the eigenvalue $m - 2k$ is the one-dimensional subspace $\operatorname{span}_{\mathbb{C}}(u_k)$. Moreover, $\operatorname{Ker} \mathsf{e}_m = \operatorname{span}_{\mathbb{C}}(u_0)$ and $\operatorname{Ker} \mathsf{f}_m = \operatorname{span}_{\mathbb{C}}(u_m)$.
4. (The standard model inside a representation) Let $(V, \sigma)$ be a representation of $\mathfrak{sl}_2(\mathbb{C})$, and suppose $\lambda \in \mathbb{C}$ and $v \in V$ satisfy $v \ne 0_V$, $\sigma(H)v = \lambda v$ and $\sigma(X)v = 0_V$. Then $\lambda$ is an integer with $\lambda \ge 0$. Let $m = \lambda$ and put $w_0 = v$, $w_{k+1} = \sigma(Y)w_k$. Then $U = \operatorname{span}_{\mathbb{C}}(w_0, \dots, w_m)$ is a $\sigma$-invariant subspace of $V$, and the linear map $\mathbb{C}^{m+1} \to U$ sending $u_k$ to $w_k$ for $0 \le k \le m$ is an isomorphism of representations from $\mathcal{V}_m$ to the subrepresentation $(U, \sigma_U)$. In particular, if $\dim_{\mathbb{C}} V = m + 1$, then $(V, \sigma) \cong \mathcal{V}_m$.
5. (Classification) If $(V, \sigma)$ is an irreducible representation of $\mathfrak{sl}_2(\mathbb{C})$, there is exactly one integer $m \ge 0$ with $(V, \sigma) \cong \mathcal{V}_m$, namely $m = \dim_{\mathbb{C}} V - 1$. Hence two irreducible representations of $\mathfrak{sl}_2(\mathbb{C})$ are isomorphic as representations exactly when their dimensions are equal.
6. (Low dimensions)
   - (i) $\mathcal{V}_0$ is the trivial representation on $\mathbb{C}^1$.
   - (ii) The standard representation of $\mathfrak{sl}_2(\mathbb{C})$ on $\mathbb{C}^2$ is equal to $\mathcal{V}_1$.
   - (iii) The adjoint representation of $\mathfrak{sl}_2(\mathbb{C})$ is isomorphic to $\mathcal{V}_2$ as a representation. Hence the only ideals of the Lie algebra $\mathfrak{sl}_2(\mathbb{C})$ are $\{O\}$ and $\mathfrak{sl}_2(\mathbb{C})$.
:::

## 직관

$\mathcal{V}_m$은 칸이 $m + 1$개인 한 줄짜리 사다리입니다. 칸마다 벡터 $u_k$가 하나씩 있고, 맨 위 칸의 $\mathsf{h}_m$의 고윳값은 $m$, 한 칸 내려갈 때마다 $2$씩 줄어 맨 아래 칸은 $-m$입니다. $\mathsf{f}_m$은 한 칸 내려보내고 $\mathsf{e}_m$은 한 칸 올려 보냅니다. 맨 아래에서 더 내려가거나 맨 위에서 더 올라가면 $0$이 됩니다.

$1 \le k \le m$에서 올릴 때 붙는 수 $k(m - k + 1)$은 $0$이 아닙니다. 그래서 중간에 끊긴 곳이 없고, 어느 칸에서 출발해도 배수를 무시하면 모든 칸에 갈 수 있습니다. 이것이 기약인 까닭입니다. 다만 불변 부분공간의 원소는 칸 하나에 놓인 벡터가 아니라 여러 칸의 벡터를 섞은 것일 수 있어서, 증명에서는 불변 부분공간 안에도 맨 위 칸의 벡터가 있다는 것을 먼저 보입니다.

분류가 말하는 것은 $\mathfrak{sl}_2(\mathbb{C})$의 기약 표현이 차원 하나로 완전히 정해진다는 것입니다. 기약이 아닌 표현에서는 그렇지 않습니다(아래 반례).

## 증명

:::idea
(1)은 기저마다 관계식을 확인한다. 나머지는 [[sl2-weight-vectors|H의 고유벡터]]의 보조정리에서 나온다. 영이 아닌 표현에는 $\sigma(X)$가 $0$으로 보내는 $\sigma(H)$의 고유벡터가 있고, 그것이 표준 모형 하나를 만든다.
:::

:::hint
(1)에서 $u_{-1} = 0$, $u_{m+1} = 0$이라는 약속을 두면 $k = 0$과 $k = m$을 따로 다루지 않고 확인할 수 있는가?
:::

:::hint
(2)에서 $\{0\}$이 아닌 불변 부분공간 $U$는 그 자체가 표현이다. 이 표현에서 $\sigma(X)$가 $0$으로 보내는 고유벡터는 $\operatorname{Ker} \mathsf{e}_m$의 원소이다.
:::

:::proof
**쓰는 사실.** [[sl2-weight-vectors|sl₂(ℂ)의 표현과 H의 고유벡터]]를 "고유벡터 항목", [[representation-of-a-lie-algebra|리 대수의 표현]]을 "표현 항목"으로 줄여 부른다. 기저 $e_1, \dots, e_{m+1}$에서의 값을 정하면 선형사상이 정확히 하나 정해진다. 그 값들을 열로 갖는 행렬의 $T_A$이다([[matrix-over-a-ring|환 위의 행렬]]의 (3), [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii), (4)).

**1의 증명.** $u_{-1} = 0$, $u_{m+1} = 0$으로 두자. 그러면 $-1 \le k \le m + 1$에서 $\mathsf{h}_m u_k = (m - 2k)u_k$이고, $0 \le k \le m + 1$에서 $\mathsf{e}_m u_k = k(m - k + 1)u_{k-1}$이며, $0 \le k \le m$에서 $\mathsf{f}_m u_k = u_{k+1}$이다. 끝을 확인하면, $\mathsf{e}_m u_0$의 식은 계수가 $0$이고, $\mathsf{e}_m u_{m+1} = \mathsf{e}_m 0 = 0$의 식은 계수가 $(m + 1) \cdot 0 = 0$이며, $\mathsf{f}_m u_m = u_{m+1} = 0$이다. $0 \le k \le m$이라 하자.
$$
\begin{aligned}
&\mathsf{h}_m(\mathsf{e}_m u_k) - \mathsf{e}_m(\mathsf{h}_m u_k) \\
&= (m - 2(k - 1))\mathsf{e}_m u_k \\
&\quad - (m - 2k)\mathsf{e}_m u_k \\
&= 2\mathsf{e}_m u_k
\end{aligned}
$$
이다. $\mathsf{e}_m u_k$가 $u_{k-1}$의 배수이기 때문이다. 마찬가지로
$$
\begin{aligned}
&\mathsf{h}_m(\mathsf{f}_m u_k) - \mathsf{f}_m(\mathsf{h}_m u_k) \\
&= (m - 2(k + 1))u_{k+1} \\
&\quad - (m - 2k)u_{k+1} \\
&= -2\mathsf{f}_m u_k
\end{aligned}
$$
이다. 또 $\mathsf{e}_m(\mathsf{f}_m u_k) = \mathsf{e}_m u_{k+1} = (k + 1)(m - k)u_k$이고, $\mathsf{f}_m(\mathsf{e}_m u_k) = k(m - k + 1)u_k$이다. 뒤의 식은 $k \ge 1$이면 $\mathsf{f}_m u_{k-1} = u_k$에서 나오고 $k = 0$이면 양쪽이 $0$이다. 따라서
$$
\begin{aligned}
&\mathsf{e}_m(\mathsf{f}_m u_k) - \mathsf{f}_m(\mathsf{e}_m u_k) \\
&= \bigl((k + 1)(m - k) \\
&\qquad - k(m - k + 1)\bigr)u_k \\
&= (m - 2k)u_k = \mathsf{h}_m u_k
\end{aligned}
$$
이다. 세 등식이 기저에서 성립하므로 선형사상의 등식으로 성립하고, 표현 항목의 (7)의 (i)에 의해 $\sigma_m$이 정확히 하나 있다. 차원은 $\dim_{\mathbb{C}} \mathbb{C}^{m+1} = m + 1$이다([[dimension-over-a-field|체 위의 차원]]의 (6)).

**3의 증명.** $w = \sum_{k=0}^{m} a_k u_k$이고 $c \in \mathbb{C}$라 하자. $\mathsf{h}_m w = cw$인 것은 기저에 관한 좌표를 비교하여 정확히 모든 $k$에서 $(m - 2k - c)a_k = 0$일 때이다. $m - 2k$는 $k$마다 다르다. $c$가 어느 $m - 2k$와도 다르면 $w = 0$이고, $c = m - 2k_0$이면 이 조건은 $k \ne k_0$에서 $a_k = 0$이라는 것, 곧 $w \in \operatorname{span}_{\mathbb{C}}(u_{k_0})$이다. $u_{k_0} \ne 0$이므로 이 생성은 $1$차원이다. 또 $\mathsf{e}_m w = \sum_{k=1}^{m} a_k k(m - k + 1)u_{k-1}$이고 $1 \le k \le m$이면 $k(m - k + 1) \ne 0$이므로, $\mathsf{e}_m w = 0$인 것은 정확히 $a_1 = \cdots = a_m = 0$일 때이다. $\mathsf{f}_m w = \sum_{k=0}^{m-1} a_k u_{k+1}$이므로 $\mathsf{f}_m w = 0$인 것은 정확히 $a_0 = \cdots = a_{m-1} = 0$일 때이다.

**2의 증명.** $\mathbb{C}^{m+1} \ne \{0\}$이다. $U \ne \{0\}$이 $\sigma_m$-불변 부분공간이라 하자. 표현 항목의 (3)에 의해 $U$는 $\sigma_m$을 제한한 것으로 $\mathfrak{sl}_2(\mathbb{C})$의 표현이다. 고유벡터 항목의 (3)을 이 표현에 쓰면 $w \ne 0$이고 $\mathsf{e}_m w = 0$인 $w \in U$가 있다. (3)에 의해 $w = au_0$인 $a \ne 0$이 있으므로 $u_0 = a^{-1}w \in U$이다. $u_{k+1} = \mathsf{f}_m u_k$이므로 $k$에 대한 귀납으로 $u_0, u_1, \dots, u_m$이 모두 $U$에 속하고, $U = \mathbb{C}^{m+1}$이다.

**4의 증명.** 고유벡터 항목의 (4)에 의해 $w_m \ne 0_V$, $w_{m+1} = 0_V$인 정수 $m \ge 0$이 있고 $\lambda = m$이며, $w_0, \dots, w_m$은 일차독립이고 $U$는 $\sigma$-불변이다. 따라서 $w_0, \dots, w_m$은 $U$의 기저이고, $u_k$를 $w_k$로 보내는 선형사상 $C : \mathbb{C}^{m+1} \to U$는 동형사상이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)). 고유벡터 항목의 (2)에서 $\lambda = m$으로 두면
$$
\begin{aligned}
\sigma(H)w_k &= (m - 2k)w_k, \\
\sigma(X)w_k &= k(m - k + 1)w_{k-1} \\
&\quad (k \ge 1)
\end{aligned}
$$
이고, $\sigma(X)w_0 = 0_V$, $\sigma(Y)w_k = w_{k+1}$, $w_{m+1} = 0_V$이다. 이것은 $\mathsf{h}_m$, $\mathsf{e}_m$, $\mathsf{f}_m$의 식에서 $u_k$를 $w_k$로 바꾼 것이므로, $x$가 $H$, $X$, $Y$일 때 $C \circ \sigma_m(x)$와 $\sigma_U(x) \circ C$는 기저 $u_0, \dots, u_m$에서 같은 값을 갖는다. 표현 항목의 (7)의 (ii)에 의해 $C$는 얽힘 사상이고, 전단사이므로 표현의 동형사상이다. $\dim_{\mathbb{C}} V = m + 1$이면 $\dim_{\mathbb{C}} U = \dim_{\mathbb{C}} V$이므로 $U = V$이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)).

**5의 증명.** $V \ne \{0_V\}$이므로 고유벡터 항목의 (3)에 의해 (4)의 가정을 만족하는 $\lambda$와 $v$가 있다. (4)의 $U$는 $v$를 원소로 가지므로 $\{0_V\}$가 아닌 $\sigma$-불변 부분공간이고, $(V, \sigma)$가 기약 표현이므로 $U = V$이다. 그래서 $(V, \sigma) \cong \mathcal{V}_m$이다(표현 항목의 (4)의 (ii)). 표현으로서 동형이면 차원이 같으므로(표현 항목의 (4)의 (iii)) $\dim_{\mathbb{C}} V = m + 1$이고, 이 등식이 $m$을 정한다. 두 기약 표현의 차원이 같으면 둘 다 같은 $\mathcal{V}_m$과 동형이므로 서로 동형이다. 거꾸로는 표현 항목의 (4)의 (iii)이다.

**6의 증명.** (i) $m = 0$이면 $\mathsf{h}_0 u_0 = 0$, $\mathsf{e}_0 u_0 = 0$, $\mathsf{f}_0 u_0 = 0$이므로 세 사상이 모두 $o$이고, $\sigma_0$의 모든 값이 $o$이다. (ii) $m = 1$이면 $u_0 = e_1$, $u_1 = e_2$이고, 식은 $\mathsf{h}_1 e_1 = e_1$, $\mathsf{h}_1 e_2 = -e_2$, $\mathsf{e}_1 e_1 = 0$, $\mathsf{e}_1 e_2 = e_1$, $\mathsf{f}_1 e_1 = e_2$, $\mathsf{f}_1 e_2 = 0$이다. 이것은 $T_H$, $T_X$, $T_Y$의 값이므로 (1)의 유일성에 의해 $\sigma_1$은 표준 표현이다. (iii) 딸림 표현에서 $v = X$는 $[H, X] = 2X$, $[X, X] = O$를 만족하고 $\dim_{\mathbb{C}} \mathfrak{sl}_2(\mathbb{C}) = 3$이므로(표현 항목의 (6)) (4)의 마지막 문장에 의해 $\mathcal{V}_2$와 동형이다. (2)와 표현 항목의 (5)의 (iii)에 의해 딸림 표현은 기약 표현이고, 표현 항목의 (2)의 (iv)에 의해 $\operatorname{ad}$-불변 부분공간은 아이디얼과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[4차원 표준 모형의 행렬]
$m = 3$이면 $k(m - k + 1)$은 $k = 1, 2, 3$에서 $3$, $4$, $3$입니다. $\mathcal{V}_3$의 세 사상의 행렬은 $[\mathsf{h}_3] = \operatorname{diag}(3, 1, -1, -3)$과
$$
\begin{aligned}
[\mathsf{e}_3] &= \begin{pmatrix} 0 & 3 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \\
[\mathsf{f}_3] &= \begin{pmatrix} 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $[\mathsf{e}_3][\mathsf{f}_3] = \operatorname{diag}(3, 4, 3, 0)$이고 $[\mathsf{f}_3][\mathsf{e}_3] = \operatorname{diag}(0, 3, 4, 3)$이므로 그 차는 $\operatorname{diag}(3, 1, -1, -3) = [\mathsf{h}_3]$입니다.
:::

:::counterexample[차원은 같지만 동형이 아닌 두 표현]
$\mathbb{C}^3$ 위의 자명한 표현과 $\mathcal{V}_2$는 둘 다 $3$차원입니다. $T : \mathbb{C}^3 \to \mathbb{C}^3$이 자명한 표현에서 $\mathcal{V}_2$로의 얽힘 사상이면 $\mathsf{h}_2 \circ T = T \circ o = o$이고 $\mathsf{e}_2 \circ T = o$입니다. 그래서 $T$의 값은 $\operatorname{Ker} \mathsf{h}_2 = \operatorname{span}_{\mathbb{C}}(u_1)$과 $\operatorname{Ker} \mathsf{e}_2 = \operatorname{span}_{\mathbb{C}}(u_0)$에 함께 속하고, $T = o$입니다. 따라서 두 표현은 동형이 아닙니다. 자명한 표현은 $3$차원이므로 기약 표현이 아니고, (5)에서 기약이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[고유공간이 모두 1차원이지만 기약이 아닌 표현]
$A \in \mathfrak{sl}_2(\mathbb{C})$에 대하여 $\sigma(A) \in L(\mathbb{C}^3, \mathbb{C}^3)$을, $(x_1, x_2, x_3)$에서의 값의 처음 두 성분이 $A(x_1, x_2)$이고 셋째 성분이 $0$인 사상이라 합시다. 표준 표현과 자명한 표현을 나란히 놓은 것이므로 $\sigma$는 표현입니다. $\sigma(H)$의 고윳값은 $1$, $-1$, $0$이고 고유공간은 $e_1$, $e_2$, $e_3$이 하나씩 생성하는 $1$차원 부분공간입니다. 그러나 $\operatorname{span}_{\mathbb{C}}(e_3)$이 $\sigma$-불변이므로 기약 표현이 아닙니다. (3)의 고윳값의 꼴과 견주면, 기약 표현의 고윳값은 서로 이웃한 것끼리 $2$씩 차이가 나는데 여기서는 $1$, $0$, $-1$입니다.
:::

## 확인 질문

:::check[$\mathfrak{sl}_2(\mathbb{C})$의 기약 표현 $(V, \sigma)$에서 $5$가 $\sigma(H)$의 고윳값이다. $V$의 차원에 대해 무엇을 말할 수 있는가?]
차원은 $6$ 이상인 짝수입니다. (5)에 의해 $(V, \sigma) \cong \mathcal{V}_m$이고, 동형사상은 고윳값을 옮기므로 (3)에 의해 $5 = m - 2k$인 $k \in \{0, \dots, m\}$이 있습니다. 그래서 $m = 5 + 2k$는 $5$ 이상인 홀수이고 차원은 $m + 1$입니다. 거꾸로 $m$이 $5$ 이상인 홀수이면 $5$는 $\mathsf{h}_m$의 고윳값입니다.
:::

:::check[$0$이 $\mathsf{h}_m$의 고윳값인 것은 언제인가?]
$m$이 짝수일 때, 곧 $\mathcal{V}_m$의 차원이 홀수일 때입니다. $m - 2k = 0$인 정수 $k$가 $0 \le k \le m$에 있는 것은 정확히 $m$이 짝수일 때이고, 그때 $k = m/2$입니다.
:::

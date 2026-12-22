---
title: 십자다면체 모양 복합체
title_en: Boundary Complex of the Cross-Polytope
aliases: [십자다면체, 정팔면체 모양 복합체, 십자다면체의 둘레, cross-polytope, octahedral sphere]
kind: definition
field: algebraic-topology
msc: ["55U10", "55N10", "52B11"]
level: undergrad
summary: 절댓값이 n + 1 이하인 0 이 아닌 정수를 꼭짓점으로 하고 서로 반수인 두 꼭짓점을 함께 갖지 않는 집합 전체로 이루어진 단체 복합체를 정의한다. 그 실현은 n차원 구면과 위상동형이고, 축약 호몰로지는 차원 n 에서만 영가군이 아니며 부호를 붙인 합 하나로 생성된다. 좌표를 섞고 부호를 바꾸는 사상이 이 생성원에 곱하는 부호를 구한다.
requires: [unit-sphere-in-rn, abstract-simplicial-complex, simplicial-complex-examples, suspension-of-a-complex, ordered-simplex-symbol, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, euler-characteristic-of-a-complex, simplicial-map, chain-map-of-a-simplicial-map, chain-map-and-induced-map, geometric-realization, realization-of-a-simplicial-map, realization-of-barycentric-subdivision, realization-is-compact-hausdorff, module, independence-and-basis-of-modules, quotient-module, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, finite-product-of-reals, number-of-functions, image-of-finite-set, symmetric-group, sign-of-a-permutation, parity-of-a-permutation, product-of-transpositions, linear-map, matrix-vector-product, norm-in-inner-product-space, determinant, determinant-of-transpose, continuity-of-maps-into-rn, composition-of-continuous-maps, subspace-and-continuity, metric-subspace-topology, metric-space-is-hausdorff, continuous-image-of-compact, homeomorphism, plane-and-complex-plane]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2절, Definition 4.2.2 와 그 뒤 문단, Theorem 4.2.4, p.72"
    checked: original
    note: "(2)와 (5)의 길의 근거이다. 출처는 두 뿔의 합집합으로 현수를 정의하고, 현수가 구면의 차원을 하나 올린다는 것과 구면의 현수의 p 차원 호몰로지가 처음 구면의 p − 1 차원 호몰로지와 같다는 것을 말로 적고, 이어서 현수의 축약 호몰로지가 차원 하나 아래의 축약 호몰로지와 동형이라는 것을 Theorem 4.2.4 로 진술한다. 이 항목은 원소가 둘인 복합체에서 시작해 현수를 되풀이한 복합체를 한 번에 적은 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.32 뒤 문단, p.69"
    checked: original
    note: "(6)의 (iv)와 같은 발상이다. 출처는 대척점을 주는 함수의 사상도가 (−1)^{n+1} 이라는 정리의 증명의 생각으로, 좌표 하나에 −1 을 곱하는 함수의 사상도가 −1 이고 그런 함수 n + 1 개를 합성한다고 적으며, 단체 근사를 고려한 완전한 증명은 다른 책으로 미룬다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.3.4 소절 Projective Spaces, Theorem 4.3.10 의 증명, pp.81–82"
    checked: original
    note: "출처는 대척점을 주는 함수가 단체 사상이 되게 S^n 을 삼각분할할 수 있다는 것을 다른 책의 정리로 인용하고, 반구의 기본 순환 c_n 으로 만든 γ_n = c_n + (−1)^{n−1} a_#(c_n) 이 순환이고 다른 순환의 배수가 아니라고 적는다. 이 항목의 (4)의 순환과 (6)의 (iv)의 사상이 그런 삼각분할의 하나를 준다."
status: reviewed
added: 2026-12-22
updated: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
$n \ge 0$은 정수이다. 단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, 차원, 극대 단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 현수 $\operatorname{Susp}$는 [[suspension-of-a-complex|현수]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. 꼭짓점 열과 방향 기호 $[w_0, \dots, w_n]$, 원소에 $1$이나 $-1$을 곱한 것은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]], $C_p(K; R)$는 [[chain-group|사슬군]], 순환은 [[cycles-and-boundaries|순환과 경계]], 첨가 사상 $\varepsilon$과 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]], $f_\#$와 $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$는 [[geometric-realization|기하적 실현]], $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]], 자리 좌표 $x[v]$는 [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 것이다. $\mathbb{S}^n$과 $\rho$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $S_{n+1}$은 $\{1, \dots, n + 1\}$의 [[symmetric-group|대칭군]]이고 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이다.

**십자다면체 모양 복합체.** 공집합이 아닌 $\sigma \subseteq \{1, -1, 2, -2, \dots, n + 1, -(n + 1)\}$ 가운데 모든 $i \in \sigma$에서 $-i \notin \sigma$인 것 전체의 집합을
$$
\operatorname{Oct}_n
$$
으로 쓰고 **십자다면체 모양 복합체**라 한다.

**부호열.** 모든 항이 $1$이거나 $-1$인 길이 $n + 1$인 열 $\delta = (\delta_1, \dots, \delta_{n+1})$을 **부호열**이라 하고, 그 전체의 집합을 $\mathcal{D}_n$으로 쓴다. $\delta \in \mathcal{D}_n$이면
$$
\begin{aligned}
\sigma_\delta &= \{\delta_1 1, \delta_2 2, \dots, \delta_{n+1}(n + 1)\}, \\
\pi(\delta) &= \delta_1 \delta_2 \cdots \delta_{n+1} \in \{1, -1\}
\end{aligned}
$$
로 둔다. $\pi(\delta)$는 [[finite-product-of-reals|실수의 유한 곱]]이다. $w^\delta$는 $j \in \{0, \dots, n\}$에서의 값이 $\delta_{j+1}(j + 1)$인 $\sigma_\delta$의 꼭짓점 열이다.

다음이 성립한다. $K = \operatorname{Oct}_n$으로 쓴다.

1. (단체) $K$는 차원이 $n$인 단체 복합체이고
   $$
   \begin{aligned}
   V(K) = \{&1, -1, 2, -2, \dots, \\
   &n + 1, -(n + 1)\}
   \end{aligned}
   $$
   이다. 극대 단체는 정확히 $n$-단체이고, $\delta$를 $\sigma_\delta$로 보내는 함수 $\mathcal{D}_n \to K^{(n)}$은 전단사이다. 그 개수는 $2^{n+1}$이다. $n \ge 1$이고 $\tau \in K^{(n-1)}$이면 $k \notin \tau$이고 $-k \notin \tau$인 $k \in \{1, \dots, n + 1\}$이 정확히 하나 있고, $\tau$를 포함하는 $n$-단체는 $\tau \cup \{k\}$와 $\tau \cup \{-k\}$ 둘뿐이다.
2. (현수) $n \ge 1$이면
   $$
   \begin{aligned}
   &\operatorname{Oct}_n \\
   &\quad = \operatorname{Susp}_{-(n+1), n+1}(\operatorname{Oct}_{n-1})
   \end{aligned}
   $$
   이다.
3. (구면) $m_K = -(n + 1)$이고 $n_K = 2n + 3$이다. $i$번째 좌표가
   $$
   T(x)_i = x[i] - x[-i]
   $$
   인 선형사상 $T : \mathbb{R}^{2n+3} \to \mathbb{R}^{n+1}$은 $X_K$의 점에서 영벡터를 값으로 갖지 않고,
   $$
   \eta_n(x) = \rho(T(x))
   $$
   로 정한 $\eta_n : X_K \to \mathbb{S}^n$은 위상동형사상이다.
   - (i) $y \in \mathbb{S}^n$이고 $s = |y_1| + \cdots + |y_{n+1}|$이면 $s > 0$이고, $\eta_n^{-1}(y)$는 모든 $i \in \{1, \dots, n + 1\}$에서
     $$
     \begin{aligned}
     x[i] &= s^{-1} \max\{y_i, 0\}, \\
     x[-i] &= s^{-1} \max\{-y_i, 0\}
     \end{aligned}
     $$
     이고 나머지 좌표가 $0$인 점 $x$이다.
   - (ii) $\eta_n(e_{K,i}) = e_i$이고 $\eta_n(e_{K,-i}) = -e_i$이다.
   - (iii) $\delta \in \mathcal{D}_n$이면 $\eta_n(\operatorname{conv}_K \sigma_\delta)$는 모든 $i$에서 $\delta_i y_i \ge 0$인 $y \in \mathbb{S}^n$ 전체이다.
4. (순환)
   $$
   \begin{aligned}
   z_n = \sum_{\delta \in \mathcal{D}_n} \pi(\delta)\,[&\delta_1 1, \delta_2 2, \\
   &\dots, \delta_{n+1}(n + 1)]
   \end{aligned}
   $$
   로 정한 $z_n \in C_n(K; R)$는 $n \ge 1$이면 $n$-순환이다. $n = 0$이면 $z_0 = e_{\{1\}} - e_{\{-1\}}$이고 $\varepsilon(z_0) = 0$이다. $z_n$의 $\{1, \dots, n + 1\}$에서의 값은 $1$이다.
5. (축약 호몰로지) $B_n(K; R) = \{0\}$이고, $z_n$의 호몰로지류를 $[z_n] = z_n + B_n(K; R)$로 쓰면 $r \in R$를 $r[z_n]$으로 보내는 함수 $R \to \tilde{H}_n(K; R)$는 동형사상이다. 곧 $[z_n]$ 하나로 이루어진 열은 $\tilde{H}_n(K; R)$의 기저이다. $p \ne n$인 모든 정수 $p$에서 $\tilde{H}_p(K; R)$는 영가군이다.
6. (부호 치환) $\tau \in S_{n+1}$이고 $\delta \in \mathcal{D}_n$이라 하자. $i \in \{1, \dots, n + 1\}$에서
   $$
   \begin{aligned}
   f(i) &= \delta_i \tau(i), \\
   f(-i) &= -\delta_i \tau(i)
   \end{aligned}
   $$
   로 정한 함수 $f : V(K) \to V(K)$에 대하여 다음이 성립한다.
   - (i) $f$는 단체 동형사상이고 $(f_\#)_n(z_n) = \operatorname{sgn}(\tau)\,\pi(\delta)\,z_n$이다. 따라서 $H_n(f_\#)$는 $\tilde{H}_n(K; R)$의 모든 원소에 $\operatorname{sgn}(\tau)\,\pi(\delta)$를 곱한다.
   - (ii) $A$가 모든 $i$에서 $i$번째 열이 $\delta_i e_{\tau(i)}$인 $(n + 1) \times (n + 1)$ 행렬이면, 모든 $u \in \mathbb{R}^{n+1}$에서 $\lVert Au \rVert = \lVert u \rVert$이고, 모든 $x \in X_K$에서 $\eta_n(X_f(x)) = A\,\eta_n(x)$이다.
   - (iii) $\det A = \operatorname{sgn}(\tau)\,\pi(\delta)$이다.
   - (iv) 특히 모든 꼭짓점 $v$를 $-v$로 보내는 $f$는 $(f_\#)_n(z_n) = (-1)^{n+1} z_n$이고 $\eta_n(X_f(x)) = -\eta_n(x)$이다. 한 $k$에서만 $k$와 $-k$를 맞바꾸고 나머지 꼭짓점을 그대로 두는 $f$는 $(f_\#)_n(z_n) = -z_n$이다. 서로 다른 $a, b$에 대하여 $a$와 $b$, $-a$와 $-b$를 맞바꾸고 나머지를 그대로 두는 $f$도 $(f_\#)_n(z_n) = -z_n$이다.

기호 $\eta_n$과 $z_n$은 이 뜻으로 쓸 때 이 항목의 것이라고 밝힌다. $\mathcal{D}_n$, $\pi(\delta)$, $w^\delta$, $T$는 이 항목 안에서만 쓰는 이름이다.
:::

:::english
For $n \ge 0$ let $\operatorname{Oct}_n$ be the set of nonempty $\sigma \subseteq \{\pm 1, \dots, \pm(n+1)\}$ containing no pair $i, -i$. Write $K = \operatorname{Oct}_n$; for a sign sequence $\delta \in \{1,-1\}^{n+1}$ let $\sigma_\delta = \{\delta_1 1, \dots, \delta_{n+1}(n+1)\}$ and $\pi(\delta) = \delta_1 \cdots \delta_{n+1}$. (1) $K$ is a simplicial complex of dimension $n$ with vertex set $\{\pm 1, \dots, \pm(n+1)\}$; its maximal simplices are its $n$-simplices, namely the $2^{n+1}$ sets $\sigma_\delta$, and for $n \ge 1$ every $(n-1)$-simplex lies in exactly two $n$-simplices. (2) For $n \ge 1$, $\operatorname{Oct}_n = \operatorname{Susp}_{-(n+1),n+1}(\operatorname{Oct}_{n-1})$. (3) With $T(x)_i = x[i] - x[-i]$, the map $\eta_n = \rho \circ T : X_K \to \mathbb{S}^n$ is a homeomorphism; its inverse is given by $x[\pm i] = s^{-1}\max\{\pm y_i, 0\}$, $s = |y_1| + \cdots + |y_{n+1}|$, the other coordinate being $0$; $\eta_n(e_{K,\pm i}) = \pm e_i$, and $\eta_n(\operatorname{conv}_K \sigma_\delta) = \{y \in \mathbb{S}^n : \delta_i y_i \ge 0 \text{ for all } i\}$. (4) $z_n = \sum_\delta \pi(\delta)[\delta_1 1, \dots, \delta_{n+1}(n+1)] \in C_n(K;R)$ is an $n$-cycle if $n \ge 1$; if $n = 0$, $z_0 = e_{\{1\}} - e_{\{-1\}}$ and $\varepsilon(z_0) = 0$. Its value at $\{1, \dots, n+1\}$ is $1$. (5) $B_n(K;R) = 0$, $r \mapsto r[z_n]$ is an isomorphism $R \to \tilde{H}_n(K;R)$, and $\tilde{H}_p(K;R) = 0$ for $p \ne n$. (6) For $\tau \in S_{n+1}$ and $\delta$, the map $f(\pm i) = \pm\delta_i\tau(i)$ is a simplicial isomorphism with $(f_\#)_n(z_n) = \operatorname{sgn}(\tau)\pi(\delta) z_n$; if $A$ is the matrix whose $i$-th column is $\delta_i e_{\tau(i)}$, then $A$ preserves the norm, $\eta_n \circ X_f = A\,\eta_n$ and $\det A = \operatorname{sgn}(\tau)\pi(\delta)$. In particular the vertex map $v \mapsto -v$ multiplies $z_n$ by $(-1)^{n+1}$ and corresponds to $y \mapsto -y$ on $\mathbb{S}^n$; exchanging $k$ and $-k$ for a single $k$, or exchanging $a$ with $b$ and $-a$ with $-b$ for some $a \ne b$, multiplies $z_n$ by $-1$.
:::

## 직관

좌표축마다 양쪽에 점 $e_i$와 $-e_i$를 찍고, 서로 반대쪽인 두 점을 함께 쓰지 않으면서 점들을 이어 만든 도형을 떠올립니다. $n = 1$이면 정사각형의 둘레이고 $n = 2$이면 정팔면체의 겉면입니다. 이 도형을 원점에서 바깥으로 밀어 노름을 $1$로 맞추면 구면이 됩니다. (3)의 $T$가 꼭짓점을 $\pm e_i$로 보내는 부분이고 $\rho$가 밀어내는 부분입니다. 실현의 점에서는 $x[i]$와 $x[-i]$ 가운데 적어도 하나가 $0$이므로, 둘의 차만 알면 둘을 모두 되찾을 수 있습니다.

극대 단체 하나는 좌표의 부호를 하나씩 정한 구면의 조각 하나입니다. 이웃한 두 조각은 부호가 한 자리에서만 다르므로 $\pi$의 값이 반대입니다. 이 부호를 붙여 모두 더하면 함께 갖는 면에서 경계가 지워집니다. 거꾸로 순환의 계수는 이웃한 조각으로 넘어갈 때마다 부호가 바뀌어야 하고, 부호를 한 자리씩 바꾸면 어느 조각에서 어느 조각으로든 갈 수 있으므로, 계수 하나를 정하면 나머지가 모두 정해집니다. 그래서 순환은 $z_n$의 배수뿐입니다.

## 증명

:::idea
(3)은 역함수를 식으로 적고 두 합성을 계산한다. (4)와 (5)는 $n$-사슬을 $[w^\delta]$들의 결합으로 적어 경계의 계수를 읽는다. $(n-1)$-단체마다 그것을 포함하는 $n$-단체가 정확히 둘이므로 조건은 "한 자리만 다른 두 부호열에서 계수가 반대"가 된다. $p \ne n$은 현수로 차원을 하나씩 내린다. (6)은 $f$가 $w^{\delta'}$을 자리만 섞인 $w^{\delta''}$으로 보낸다는 것을 보고 부호를 센다.
:::

:::hint
(5)에서 $a_\delta$를 $[w^\delta]$의 계수라 하고, 부호열이 $k$번째 자리에서만 다른 $\delta$, $\delta'$의 두 단체가 함께 갖는 $(n-1)$-단체에서 경계의 계수를 적어 본다. $k$번째 꼭짓점을 뺀 항의 부호는 두 쪽에서 모두 $(-1)^{k-1}$이다.
:::

:::proof
$v \in V(K)$에 대하여 $|v|$는 절댓값이고, $v$는 $|v|$이거나 $-|v|$이다.

**(1)** $V = \{1, -1, \dots, n + 1, -(n + 1)\}$은 $\mathbb{Z}$의 유한 부분집합이고, 정의의 조건은 공집합이 아닌 부분집합으로 물려진다. $v \in V$이면 $v \ne 0$이므로 $-v \ne v$이고 $\{v\} \in K$이다. 따라서 $K$는 단체 복합체이고, [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $V(K) = V$이다. $\sigma \in K$이면 $v$를 $|v|$로 보내는 함수 $\sigma \to \{1, \dots, n + 1\}$은 단사이다($|v| = |v'|$이고 $v \ne v'$이면 $v' = -v$이다). 그래서 $|\sigma| \le n + 1$이고, 등호가 성립하는 것은 정확히 모든 $i \in \{1, \dots, n + 1\}$에서 $i$와 $-i$ 가운데 정확히 하나가 $\sigma$에 들 때, 곧 $\sigma = \sigma_\delta$인 $\delta \in \mathcal{D}_n$이 있을 때이다. $\sigma_\delta$는 $K$에 들고, $\delta_i = 1$인 것은 정확히 $i \in \sigma_\delta$일 때이므로 $\delta$는 $\sigma_\delta$로 정해진다. 따라서 $K$의 차원은 $n$이고 $\delta$를 $\sigma_\delta$로 보내는 함수 $\mathcal{D}_n \to K^{(n)}$은 전단사이다. $|\mathcal{D}_n| = 2^{n+1}$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)이다. $\sigma \in K$이면 $-i \in \sigma$인 $i$에서 $\delta_i = -1$, 나머지 $i$에서 $\delta_i = 1$로 두어 $\sigma \subseteq \sigma_\delta$이다. 그러므로 극대 단체는 어떤 $\sigma_\delta$이고, 원소의 개수가 가장 큰 $\sigma_\delta$는 극대 단체이다.

$n \ge 1$이고 $\tau \in K^{(n-1)}$이면 $\{|v| : v \in \tau\}$는 원소를 $n$개 가지므로 여기에 들지 않는 $k \in \{1, \dots, n + 1\}$이 정확히 하나 있다. $\tau \cup \{k\}$와 $\tau \cup \{-k\}$는 $K$의 $n$-단체이다. $\tau$를 포함하는 $n$-단체는 $\tau \cup \{v\}$($v \notin \tau$) 꼴이고 $|v|$는 $\tau$의 원소의 절댓값과 다르므로 $|v| = k$이다.

**(2)** $V(\operatorname{Oct}_{n-1}) = \{1, -1, \dots, n, -n\}$은 $n + 1$과 $-(n + 1)$을 원소로 갖지 않으므로 오른쪽의 현수가 정해진다. $\sigma \in \operatorname{Oct}_n$은 $n + 1$과 $-(n + 1)$을 함께 갖지 않는다. 둘 다 갖지 않으면 $\sigma \in \operatorname{Oct}_{n-1}$이고, 그 가운데 하나 $w$를 가지면 $\sigma - \{w\}$는 공집합이거나 $\operatorname{Oct}_{n-1}$의 단체이다. 거꾸로 $\operatorname{Oct}_{n-1}$의 단체, $\{w\}$, $\sigma' \cup \{w\}$($\sigma' \in \operatorname{Oct}_{n-1}$)는 모두 $\operatorname{Oct}_n$의 단체이다. [[simplicial-complex-examples|단체 복합체의 예]]의 뿔의 정의에 의해 $\operatorname{Oct}_n$은 두 뿔의 합집합이다.

**(3)** $V(K)$의 최솟값과 최댓값은 $-(n + 1)$, $n + 1$이므로 $m_K = -(n + 1)$, $n_K = 2n + 3$이다. $v \in V(K)$의 자리는 $v + n + 2$이고, $n + 2$번째 자리만 꼭짓점의 자리가 아니다. $T$의 좌표는 $x$의 두 좌표의 차이므로 $T$는 [[linear-map|선형사상]]이다.

$x \in X_K$라 하자. [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $x$의 좌표는 $0$ 이상이고 합이 $1$이며 $\operatorname{car}_K(x) \in K$이다. $\operatorname{car}_K(x) \subseteq V(K)$이므로 $n + 2$번째 좌표는 $0$이고, $i$와 $-i$가 함께 $\operatorname{car}_K(x)$에 들지 않으므로 $x[i]$와 $x[-i]$ 가운데 적어도 하나는 $0$이다. 따라서 모든 $i$에서
$$
\begin{aligned}
x[i] &= \max\{T(x)_i, 0\}, \\
x[-i] &= \max\{-T(x)_i, 0\}, \\
|T(x)_i| &= x[i] + x[-i]
\end{aligned} \qquad (\ast)
$$
이고 $|T(x)_1| + \cdots + |T(x)_{n+1}| = 1$이다. 특히 $T(x)$는 영벡터가 아니고 $\eta_n(x)$가 정해진다. $T$는 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)) $X_K$로 제한하고 공역을 줄여도 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (2), (3)의 (i)), [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 $\rho$도 연속이므로 $\eta_n$은 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)).

$y \in \mathbb{S}^n$이라 하자. $y \ne 0$이므로 $s = |y_1| + \cdots + |y_{n+1}| > 0$이다. (i)의 식으로 정한 점을 $\theta(y) \in \mathbb{R}^{2n+3}$이라 하자. 그 좌표는 $0$ 이상이고, $\max\{y_i, 0\} + \max\{-y_i, 0\} = |y_i|$이므로 좌표의 합은 $s^{-1}s = 1$이다. $\operatorname{car}_K(\theta(y))$는 $y_i > 0$인 $i$와 $y_i < 0$인 $i$에 대한 $-i$ 전체의 집합이고, 서로 반수인 두 수를 함께 갖지 않으며, $y \ne 0$이므로 공집합이 아니다. 곧 $K$의 단체이고, 기하적 실현의 (2)의 (i)에 의해 $\theta(y) \in X_K$이다. $T(\theta(y))_i = s^{-1}(\max\{y_i, 0\} - \max\{-y_i, 0\}) = s^{-1}y_i$이므로 $\eta_n(\theta(y)) = \rho(s^{-1}y) = \rho(y) = y$이다.

거꾸로 $x \in X_K$이고 $u = T(x)$, $c = \lVert u \rVert^{-1} > 0$, $y = \eta_n(x) = cu$라 하자. $|u_1| + \cdots + |u_{n+1}| = 1$이므로 $y$의 $s$는 $c$이고, $(\ast)$에 의해 $\theta(y)$의 $i$의 자리의 좌표는 $c^{-1}\max\{cu_i, 0\} = \max\{u_i, 0\} = x[i]$, $-i$의 자리의 좌표는 같은 까닭으로 $x[-i]$이다. $n + 2$번째 좌표는 둘 다 $0$이다. 곧 $\theta(\eta_n(x)) = x$이다. [[homeomorphism|위상동형사상]]의 (5)에 의해 $\eta_n$은 전단사이고 $\theta$는 그 역함수이다. $X_K$는 콤팩트하고([[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (iii)), $\mathbb{S}^n$은 부분공간 거리의 위상을 가지므로([[metric-subspace-topology|거리 부분공간의 위상]]의 (1)) 하우스도르프 공간이다([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)). 따라서 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)에 의해 $\eta_n$은 위상동형사상이고 (i)이 성립한다.

(ii) $e_{K,v}$는 $v$의 자리의 좌표만 $1$이므로 $T(e_{K,i}) = e_i$, $T(e_{K,-i}) = -e_i$이고, 둘 다 노름이 $1$이다.

(iii) $x \in X_K$라 하자. 기하적 실현의 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \sigma_\delta$인 것은 정확히 모든 $i$에서 $x[-\delta_i i] = 0$일 때이다. $\delta_i T(x)_i = x[\delta_i i] - x[-\delta_i i]$이고 두 좌표는 $0$ 이상이며 적어도 하나가 $0$이므로, 이것은 정확히 모든 $i$에서 $\delta_i T(x)_i \ge 0$일 때이다. $\eta_n(x)$는 $T(x)$의 양수배이므로 정확히 모든 $i$에서 $\delta_i \eta_n(x)_i \ge 0$일 때이다. $\eta_n$이 전단사이므로 (iii)이 따른다.

**(4), (5)의 $p = n$.** $[w^\delta]$는 $e_{\sigma_\delta}$이거나 $-e_{\sigma_\delta}$이므로([[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (3)), (1)과 [[chain-group|사슬군]]의 (2)에 의해 모든 $n$-사슬은
$$
a = \sum_{\delta \in \mathcal{D}_n} a_\delta\,[w^\delta] \qquad (a_\delta \in R)
$$
꼴로 정확히 한 가지로 쓰인다. $w^{(1, \dots, 1)} = (1, 2, \dots, n + 1)$은 크기순 꼭짓점 열이므로 $a$의 $\{1, \dots, n + 1\}$에서의 값은 $a_{(1, \dots, 1)}$이다(같은 항목의 (1)). 특히 $z_n$의 그 값은 $\pi(1, \dots, 1) = 1$이다.

$n \ge 1$이라 하자. $\tau \in K^{(n-1)}$에 대하여 (1)의 $k$를 $k(\tau)$로 쓰고, $\sigma_\delta = \tau \cup \{k(\tau)\}$인 $\delta$를 $\tau^+$, $\sigma_\delta = \tau \cup \{-k(\tau)\}$인 $\delta$를 $\tau^-$라 하자. 두 부호열은 $k(\tau)$번째 항만 다르다. $\tau$의 원소를 절댓값이 커지는 차례로 늘어놓은 꼭짓점 열을 $w^\tau$라 하면, $w^{\tau^+}$와 $w^{\tau^-}$에서 자리 $k(\tau) - 1$의 항을 뺀 것이 모두 $w^\tau$이다. [[boundary-map|경계 사상]]의 (3)에 의해 $\partial_n[w^\delta]$는 $j = 0, \dots, n$에 걸친 $(-1)^j$과 $w^\delta$에서 자리 $j$의 항을 뺀 열의 기호의 곱의 합이고, $(\delta, j)$를 $\sigma_\delta - \{\delta_{j+1}(j + 1)\}$로 보내는 함수 $\mathcal{D}_n \times \{0, \dots, n\} \to K^{(n-1)}$에서 $\tau$로 가는 것은 (1)에 의해 $(\tau^+, k(\tau) - 1)$과 $(\tau^-, k(\tau) - 1)$ 둘뿐이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (9)에 의해
$$
\begin{aligned}
&\partial_n a \\
&\ = \sum_{\tau \in K^{(n-1)}} (-1)^{k(\tau) - 1} \\
&\qquad \cdot (a_{\tau^+} + a_{\tau^-})\,[w^\tau]
\end{aligned}
$$
이다. $[w^\tau]$는 $e_\tau$이거나 $-e_\tau$이므로 $\partial_n a = 0$인 것은 정확히 모든 $\tau$에서 $a_{\tau^+} + a_{\tau^-} = 0$일 때이다. $k$번째 항만 다른 두 부호열 $\delta$, $\delta'$은 $\tau = \sigma_\delta \cap \sigma_{\delta'}$에 대한 $\tau^+$, $\tau^-$이므로, 이 조건은 "한 항만 다른 모든 $\delta$, $\delta'$에서 $a_{\delta'} = -a_\delta$"와 같다.

한 항만 다른 $\delta$, $\delta'$에서는 $\pi(\delta') = -\pi(\delta)$이므로([[finite-product-of-reals|실수의 유한 곱]]의 (6)) $z_n$은 순환이다. 거꾸로 $a$가 순환이면 $\delta$의 $-1$인 항의 개수에 대한 귀납으로 $a_\delta = \pi(\delta)a_{(1, \dots, 1)}$이다. 개수가 $0$이면 $\delta = (1, \dots, 1)$이고, 개수가 $1$ 이상이면 $-1$인 항 하나를 $1$로 바꾼 $\delta'$에서 $a_\delta = -a_{\delta'} = -\pi(\delta')a_{(1, \dots, 1)} = \pi(\delta)a_{(1, \dots, 1)}$이다. 곧 $a = a_{(1, \dots, 1)}z_n$이고 $Z_n(K; R) = \{rz_n : r \in R\}$이다. $rz_n$의 $\{1, \dots, n + 1\}$에서의 값은 $r$이므로 $r$를 $rz_n$으로 보내는 함수 $R \to Z_n(K; R)$는 단사이고, 따라서 동형사상이다. $K^{(n+1)} = \emptyset$이므로 $B_n(K; R) = \{0\}$이고([[cycles-and-boundaries|순환과 경계]]의 (4)의 (iii)), [[simplicial-homology|단체 호몰로지]]의 (4)에 의해 $r$를 $r[z_n]$으로 보내는 함수 $R \to H_n(K; R) = \tilde{H}_n(K; R)$는 동형사상이다.

$n = 0$이면 $\mathcal{D}_0 = \{(1), (-1)\}$이고 $z_0 = [1] - [-1] = e_{\{1\}} - e_{\{-1\}}$이다. $0$-사슬은 $ae_{\{1\}} + be_{\{-1\}}$ 꼴이고 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)에 의해 $\varepsilon$의 값은 $a + b$이므로 $\operatorname{Ker} \varepsilon = \{rz_0 : r \in R\}$이다. $K^{(1)} = \emptyset$이므로 $B_0(K; R) = \{0\}$이고, $r$를 $r[z_0]$으로 보내는 함수 $R \to \tilde{H}_0(K; R) = \operatorname{Ker} \varepsilon / \{0\}$은 동형사상이다([[quotient-module|몫가군]]의 (5)).

두 경우 모두 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (ii)와 (6)의 (iv)에 의해 $[z_n]$ 하나로 이루어진 열은 기저이다.

**(5)의 $p \ne n$.** $n$에 대한 귀납으로 보인다. $n = 0$이고 $p \ne 0$이면 $K^{(p)} = \emptyset$이므로 $\tilde{H}_p(K; R) = H_p(K; R)$는 영가군이다([[simplicial-homology|단체 호몰로지]]의 (3)). $n \ge 1$이고 $p \ne n$이면 (2)와 [[suspension-of-a-complex|현수]]의 (2)의 (iv)에 의해 $\tilde{H}_p(\operatorname{Oct}_n; R) \cong \tilde{H}_{p-1}(\operatorname{Oct}_{n-1}; R)$이고, $p - 1 \ne n - 1$이므로 귀납 가정에 의해 오른쪽은 영가군이다.

**(6)의 (i).** 모든 $v \in V(K)$에서 $f(-v) = -f(v)$이고 $|f(v)| = \tau(|v|)$이다. $f(v) = f(v')$이면 $|v| = |v'|$이므로 $v' = v$이거나 $v' = -v$인데, 뒤의 경우에는 $f(v') = -f(v) \ne f(v)$이다. 따라서 $f$는 단사이고, 유한집합 $V(K)$에서 자신으로의 함수이므로 전단사이다([[image-of-finite-set|유한집합의 상]]). $\sigma \subseteq V(K)$에 대하여 $v$와 $-v$가 함께 $\sigma$에 드는 것은 정확히 $f(v)$와 $-f(v)$가 함께 $f(\sigma)$에 들 때이므로, 공집합이 아닌 $\sigma$에서 $\sigma \in K$인 것은 정확히 $f(\sigma) \in K$일 때이다. [[simplicial-map|단체 사상]]의 (5)에 의해 $f$는 단체 동형사상이다.

[[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)에 의해 $\tau$는 $S_{n+1}$의 호환의 열 $\tau_1, \dots, \tau_r$의 곱이고, [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\operatorname{sgn}(\tau) = (-1)^r$이다. $j \in \{0, \dots, n\}$에서의 값이 $\tau(j + 1) - 1$인 $\{0, \dots, n\}$의 치환을 $\hat{\tau}$라 하면, $\hat{\tau}$는 $\tau_1, \dots, \tau_r$에서 자리의 번호를 하나씩 줄인 호환 $r$개의 곱이므로 $\operatorname{sgn}(\hat{\tau}) = (-1)^r = \operatorname{sgn}(\tau)$이다.

$\delta' \in \mathcal{D}_n$이라 하고, 모든 $i$에서 $\delta''_{\tau(i)} = \delta'_i\delta_i$인 $\delta'' \in \mathcal{D}_n$을 두자. $j \in \{0, \dots, n\}$에서
$$
\begin{aligned}
f(w^{\delta'}_j) &= f\bigl(\delta'_{j+1}(j + 1)\bigr) \\
&= \delta'_{j+1}\delta_{j+1}\tau(j + 1) \\
&= w^{\delta''}_{\hat{\tau}(j)}
\end{aligned}
$$
이다. 곧 $f \circ w^{\delta'} = w^{\delta''} \circ \hat{\tau}$이고, [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (2)와 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (2)에 의해
$$
(f_\#)_n([w^{\delta'}]) = \operatorname{sgn}(\tau)\,[w^{\delta''}]
$$
이다. 부호열의 곱은 $-1$인 항의 개수가 짝수이면 $1$, 홀수이면 $-1$이다(길이에 대한 귀납과 [[finite-product-of-reals|실수의 유한 곱]]의 (1)). $\delta''$과, $i$번째 항이 $\delta'_i\delta_i$인 부호열은 $-1$인 항의 개수가 같으므로, 같은 항목의 (3)에 의해 $\pi(\delta'') = \pi(\delta')\pi(\delta)$이고, $\pi(\delta)\pi(\delta) = 1$이므로 $\pi(\delta') = \pi(\delta'')\pi(\delta)$이다. $\delta'$을 $\delta''$으로 보내는 함수 $\mathcal{D}_n \to \mathcal{D}_n$은 $\delta'_i = \delta''_{\tau(i)}\delta_i$로 되돌릴 수 있어 전단사이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해
$$
\begin{aligned}
&(f_\#)_n(z_n) \\
&\quad = \sum_{\delta' \in \mathcal{D}_n} \pi(\delta')\operatorname{sgn}(\tau)\,[w^{\delta''}] \\
&\quad = \operatorname{sgn}(\tau)\,\pi(\delta) \sum_{\delta'' \in \mathcal{D}_n} \pi(\delta'')\,[w^{\delta''}] \\
&\quad = \operatorname{sgn}(\tau)\,\pi(\delta)\,z_n
\end{aligned}
$$
이다. (5)에 의해 $\tilde{H}_n(K; R)$의 원소는 $r[z_n]$ 꼴이고, [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (2)에 의해 $H_n(f_\#)(r[z_n]) = r\operatorname{sgn}(\tau)\pi(\delta)[z_n]$이다($n = 0$이면 $\tilde{H}_0(K; R)$는 $H_0(K; R)$의 부분가군이다).

**(6)의 (ii).** $u \in \mathbb{R}^{n+1}$이면 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $Au$는 $i$번째 항이 $u_i\delta_i e_{\tau(i)}$인 열의 합이므로 $(Au)_{\tau(i)} = \delta_i u_i$이다. $\tau$가 전단사이므로 $Au$의 좌표의 제곱의 합은 $u$의 것과 같고([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)), [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해 $\lVert Au \rVert = \lVert u \rVert$이다. 따라서 $u \ne 0$이면
$$
\begin{aligned}
\rho(Au) &= \lVert u \rVert^{-1}Au \\
&= A\bigl(\lVert u \rVert^{-1}u\bigr) = A\rho(u)
\end{aligned}
$$
이다. (3)의 (ii)의 증명에서 $T(e_{K,i}) = e_i$, $T(e_{K,-i}) = -e_i$이므로, $c \in \{1, -1\}$에 대하여 $T(e_{K,c\tau(i)}) = c\,e_{\tau(i)}$이고
$$
\begin{aligned}
T(e_{K,f(i)}) &= \delta_i e_{\tau(i)} = A\,T(e_{K,i}), \\
T(e_{K,f(-i)}) &= -\delta_i e_{\tau(i)} = A\,T(e_{K,-i})
\end{aligned}
$$
이다. $x \in X_K$이면 $x$는 $v \in V(K)$에 걸친 $x[v]e_{K,v}$의 합이고, [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (1)에 의해 $X_f$는 $e_{K,v}$를 $e_{K,f(v)}$로 보내는 선형사상의 제한이므로 $X_f(x)$는 $x[v]e_{K,f(v)}$의 합이다. $T$와 $u$를 $Au$로 보내는 함수가 선형이므로 $T(X_f(x)) = A\,T(x)$이고, $\eta_n(X_f(x)) = \rho(A\,T(x)) = A\,\eta_n(x)$이다.

**(6)의 (iii).** $\kappa \in S_{n+1}$에 대하여 $i$번째 열이 $e_{\kappa(i)}$인 행렬을 $P_\kappa$라 하자. 항등치환이면 $P_\kappa = I_{n+1}$이고 행렬식은 $1$이다([[determinant|행렬식]]의 (1)의 (iii)). $(a\ b)$가 호환이면 $P_{\kappa(a\ b)}$는 $P_\kappa$의 $a$번째 열과 $b$번째 열을 맞바꾼 것이므로 [[determinant-of-transpose|전치행렬의 행렬식]]의 (6)에 의해 $\det P_{\kappa(a\ b)} = -\det P_\kappa$이다. $\tau = \tau_1 \cdots \tau_r$에 차례로 쓰면 $\det P_\tau = (-1)^r = \operatorname{sgn}(\tau)$이다. $A$는 $P_\tau$에서 $i = 1, \dots, n + 1$의 차례로 $i$번째 열에 $\delta_i$를 곱한 것이므로 같은 항목의 (5)의 (b)에 의해 $\det A = \pi(\delta)\operatorname{sgn}(\tau)$이다.

**(6)의 (iv).** 첫째 $f$는 $\tau$가 항등치환이고 $\delta$의 모든 항이 $-1$인 경우이다. 이때 $\pi(\delta) = (-1)^{n+1}$이고 $Au = -u$이다. 둘째는 $\tau$가 항등치환이고 $\delta$의 $k$번째 항만 $-1$인 경우, 셋째는 $\tau = (a\ b)$이고 $\delta$의 모든 항이 $1$인 경우이다. 호환의 부호는 $-1$이다([[sign-of-a-permutation|치환의 부호]]의 (4)).
:::

## 예시와 반례

:::example[$n = 0, 1, 2$인 경우]
$\operatorname{Oct}_0 = \{\{1\}, \{-1\}\}$이고 $X_{\operatorname{Oct}_0} \subseteq \mathbb{R}^3$은 두 점 $(1, 0, 0)$, $(0, 0, 1)$이다. $T(x) = x[1] - x[-1]$을 좌표로 갖는 $\mathbb{R}^1$의 원소를 주므로 $\eta_0$은 첫째 점을 $-e_1$로, 둘째 점을 $e_1$로 보낸다.

$\operatorname{Oct}_1$은 꼭짓점 $1, -1, 2, -2$와 변 $\{1, 2\}$, $\{-1, 2\}$, $\{1, -2\}$, $\{-1, -2\}$로 이루어진다. 네 부호열 $(1, 1)$, $(-1, 1)$, $(1, -1)$, $(-1, -1)$의 차례로
$$
\begin{aligned}
z_1 &= [1, 2] - [-1, 2] \\
&\quad - [1, -2] + [-1, -2] \\
&= e_{\{1, 2\}} - e_{\{-1, 2\}} \\
&\quad + e_{\{-2, 1\}} - e_{\{-2, -1\}}
\end{aligned}
$$
이다. $[1, -2] = -e_{\{-2, 1\}}$, $[-1, -2] = -e_{\{-2, -1\}}$을 썼다.

$\operatorname{Oct}_2$의 꼭짓점은 $6$개이다. 원소가 둘인 부분집합 $15$개에서 $\{i, -i\}$ 꼴 $3$개를 뺀 $12$개가 변이고, $2$-단체는 (1)에 의해 $8$개이다. 정팔면체의 꼭짓점, 모서리, 면의 개수와 같고, [[euler-characteristic-of-a-complex|오일러 지표]]는 $6 - 12 + 8 = 2$이다.
:::

:::counterexample[$n = 1$, $R = \mathbb{Z}$에서 부호를 붙이지 않은 합]
$c = [1, 2] + [-1, 2] + [1, -2] + [-1, -2]$라 하자. $\partial_1[v, w] = [w] - [v]$이므로
$$
\begin{aligned}
\partial_1 c = 2\bigl(&e_{\{2\}} + e_{\{-2\}} \\
&- e_{\{1\}} - e_{\{-1\}}\bigr)
\end{aligned}
$$
이고, $\mathbb{Z}$ 계수에서는 $0$이 아니어서 $c$는 순환이 아니다. 이 네 기호에 (4)의 부호 $\pi(\delta)$를 붙이면 순환 $z_1$이 된다. $R$에서 $2 = 0$이면 $-1 = 1$이므로 $c = z_1$이고 $c$도 순환이다.
:::

## 확인 질문

:::check[$n = 1$에서 $f(1) = 2$, $f(2) = -1$인 부호 치환은 $z_1$에 무엇을 곱하는가?]
$\tau = (1\ 2)$이고 $\delta_1 = 1$, $\delta_2 = -1$이다. $\operatorname{sgn}(\tau)\pi(\delta) = (-1)(-1) = 1$이므로 (6)의 (i)에 의해 $(f_\#)_1(z_1) = z_1$이다. 직접 셈해도 $f(-1) = -2$, $f(-2) = 1$이므로
$$
\begin{aligned}
(f_\#)_1(z_1) &= [2, -1] - [-2, -1] \\
&\quad - [2, 1] + [-2, 1] \\
&= -[-1, 2] + [-1, -2] \\
&\quad + [1, 2] - [1, -2]
\end{aligned}
$$
로 $z_1$이다. $A$는 $Ae_1 = e_2$, $Ae_2 = -e_1$인 행렬, 곧 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 직각 회전 $J$를 주는 행렬이고 $\det A = 1$이다.
:::

:::check[$x \in X_{\operatorname{Oct}_n}$에서 $x[1] = x[-1]$일 수 있는가?]
$n \ge 1$이면 있다. $x[1]$과 $x[-1]$ 가운데 적어도 하나가 $0$이므로 둘이 같으면 둘 다 $0$이고, 예컨대 $x = e_{K,2}$가 그렇다. (3)에 의해 이런 $x$는 정확히 $\eta_n(x)_1 = 0$인 점이다. $n = 0$이면 없다. 좌표의 합 $x[1] + x[-1]$이 $1$이어야 하기 때문이다.
:::

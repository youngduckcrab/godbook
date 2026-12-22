---
title: 유도하는 준동형의 호모토피 불변성
title_en: Homotopy Invariance of Induced Homomorphisms
aliases: [단체 호몰로지의 호모토피 불변성, 호모토픽한 연속함수와 호몰로지, homotopy invariance of simplicial homology]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N05", "55U10"]
level: undergrad
summary: 두 단체 복합체의 실현 사이의 호모토픽한 두 연속함수는 호몰로지에 같은 준동형을 유도한다. 시각을 잘게 나누면 이웃한 두 시각의 함수가 단체 근사를 함께 갖는다는 것으로 증명한다. 따라서 영호모토픽한 함수는 축약 호몰로지에 영 준동형을 유도한다.
requires: [subset, function, inverse-function, image-and-preimage, continuous-map, compact-space, product-topology, interval, finite-set, maximum-of-finite-set, real-number-arithmetic, module, module-homomorphism, free-module-on-a-finite-set, chain-group, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, chain-map-of-a-simplicial-map, contiguous-simplicial-maps, homology-of-simplex-and-its-boundary, geometric-realization, realization-of-a-simplicial-map, iterated-barycentric-subdivision, open-star-of-a-vertex, small-stars-after-subdivision, last-vertex-map, simplicial-approximation, homotopy-of-maps, contractible-space, realization-of-a-simplex-is-contractible, induced-homomorphism-of-a-continuous-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance, Definition 4.1.27, p. 65; Theorem 4.1.24, p. 66 (postol.txt:3319–3329); 4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.29 의 1, p. 68 (postol.txt:3446–3458)"
    checked: original
    note: "출처 Theorem 4.1.24 는 h 와 k 가 호모토픽하면 h∗ 와 k∗ 가 같고 축약 호몰로지에서도 같다는 것을 증명 없이 적는다. (2)가 이 정리이다. (1)은 (2)의 증명에 쓰는 보조 사실을 따로 적은 것이다. Theorem 4.1.29 의 1 은 호모토픽한 두 구면의 자기 사상의 degree 가 같다는 것이고, 출처는 같은 까닭으로 얻는다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Proposition 4.3, p. 6; Example 4.9, p. 8"
    checked: original
    note: "출처 Example 4.9 는 삼각형의 둘레 ∂∆[2] 에서 자기 자신으로 가는 단체 사상 가운데 꼭짓점의 짝치환은 차수 1 인 함수를, 홀치환은 차수 −1 인 함수를 주고, 차수가 같은 함수는 모두 호모토픽하지만 그 가운데 어느 둘도 인접하지 않는다고 적는다. 확인 질문 '인접하지 않는 두 단체 사상'의 두 단체 사상은 그 가운데 항등과 순환치환이고, 이 항목은 호모토픽하다는 부분을 쓰지 않는다. 예시 '꼭짓점 둘을 바꾸는 사상'은 홀치환의 경우이다. Proposition 4.3 은 연속함수와 그 단체 근사의 실현이 호모토픽하다는 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 실현 $X_K$와 운반 단체 $\operatorname{car}_K(x)$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것이며, 단체 사상은 [[simplicial-map|단체 사상]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $C_0(K; R)$는 [[chain-group|사슬군]]의 것, $e_{\{v\}}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것, $B_0(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $\varepsilon^K$와 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것, 단체 사상 $f$의 $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것, $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이다. 유도하는 준동형 $H_p^{K,L}(\varphi)$와 $\tilde{H}_p^{K,L}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다. 호모토피, 호모토픽, 영호모토픽과 $F_t$는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. 아래에서 $K$, $L$은 단체 복합체이고, $\varphi, \psi : X_K \to X_L$은 [[continuous-map|연속함수]]이다.

1. (이웃한 시각에 공통인 단체 근사) $F : X_K \times [0, 1] \to X_L$이 $\varphi$에서 $\psi$로의 호모토피라 하자. 정수 $N_0 \ge 0$과 자연수 $k$가 있어, $N \ge N_0$인 모든 정수 $N$과 $1 \le j \le k$인 모든 정수 $j$에 대하여 다음이 성립한다. 함수 $g_j : V(\operatorname{Sd}^N K) \to V(L)$로서
   $$
   \frac{j - 1}{k} \le t \le \frac{j}{k}
   $$
   인 모든 $t$에서 $F_t$의 $N$번 세분한 단체 근사인 것이 있다.
2. (호모토피 불변성) $\varphi$가 $\psi$와 호모토픽하면 모든 정수 $p$에서
   $$
   H_p^{K,L}(\varphi) = H_p^{K,L}(\psi)
   $$
   이다. $K \ne \emptyset$이면 모든 정수 $p$에서 $\tilde{H}_p^{K,L}(\varphi) = \tilde{H}_p^{K,L}(\psi)$이기도 하다.
3. (영호모토픽한 함수) $K \ne \emptyset$이고 $\varphi$가 영호모토픽하다고 하자.
   - (i) 모든 정수 $p$에서 $\tilde{H}_p^{K,L}(\varphi)$는 영 준동형이다. 따라서 $p \ne 0$이면 $H_p^{K,L}(\varphi)$는 영 준동형이다.
   - (ii) $\varphi$가 모든 값이 $y_0 \in X_L$인 상수함수와 호모토픽하고 $v \in \operatorname{car}_L(y_0)$이면, 모든 $c \in C_0(K; R)$에서
     $$
     \begin{aligned}
     &H_0^{K,L}(\varphi)\bigl(c + B_0(K; R)\bigr) \\
     &\quad = \varepsilon^K(c)\, e_{\{v\}} + B_0(L; R)
     \end{aligned}
     $$
     이다.
4. (축약가능한 실현) $K \ne \emptyset$이고 $X_K$나 $X_L$이 축약가능하면 모든 정수 $p$에서 $\tilde{H}_p^{K,L}(\varphi)$는 영 준동형이다.
5. (단체 사상) $f, g : K \to L$이 단체 사상이고 $X_f$가 $X_g$와 호모토픽하면, 모든 정수 $p$에서 $H_p(f_\#) = H_p(g_\#)$이다.
:::

:::english
Let $K$, $L$ be simplicial complexes, $\varphi, \psi : X_K \to X_L$ continuous maps, and $R$ a commutative ring with identity.

1. (A common approximation for neighboring times) Let $F : X_K \times [0, 1] \to X_L$ be a homotopy from $\varphi$ to $\psi$. There are an integer $N_0 \ge 0$ and a natural number $k$ such that for all integers $N \ge N_0$ and all integers $j$ with $1 \le j \le k$ the following holds: there is a function $g_j : V(\operatorname{Sd}^N K) \to V(L)$ that is a simplicial approximation of $F_t$ after $N$ subdivisions for every $t$ with
   $$
   \frac{j - 1}{k} \le t \le \frac{j}{k}.
   $$
2. (Homotopy invariance) If $\varphi$ is homotopic to $\psi$, then $H_p^{K,L}(\varphi) = H_p^{K,L}(\psi)$ for every integer $p$. If $K \ne \emptyset$, then also $\tilde{H}_p^{K,L}(\varphi) = \tilde{H}_p^{K,L}(\psi)$ for every integer $p$.
3. (Null-homotopic maps) Let $K \ne \emptyset$ and let $\varphi$ be null-homotopic. (i) $\tilde{H}_p^{K,L}(\varphi)$ is the zero homomorphism for every integer $p$; hence $H_p^{K,L}(\varphi)$ is zero if $p \ne 0$. (ii) If $\varphi$ is homotopic to the constant map with value $y_0 \in X_L$ and $v \in \operatorname{car}_L(y_0)$, then for every $c \in C_0(K; R)$
   $$
   \begin{aligned}
   &H_0^{K,L}(\varphi)\bigl(c + B_0(K; R)\bigr) \\
   &\quad = \varepsilon^K(c)\, e_{\{v\}} + B_0(L; R).
   \end{aligned}
   $$
4. (Contractible realizations) If $K \ne \emptyset$ and $X_K$ or $X_L$ is contractible, then $\tilde{H}_p^{K,L}(\varphi)$ is the zero homomorphism for every integer $p$.
5. (Simplicial maps) If $f, g : K \to L$ are simplicial maps and $X_f$ is homotopic to $X_g$, then $H_p(f_\#) = H_p(g_\#)$ for every integer $p$.
:::

## 직관

호모토피는 $\varphi$를 $\psi$로 바꾸어 가는 영화와 같습니다. 단체 근사는 꼭짓점마다 값 하나를 정한 유한한 표입니다. 열린 별은 열린집합이라 조금의 여유가 있어서, 영화의 아주 짧은 토막 동안에는 표 하나가 계속 맞습니다. 표가 같으면 유도하는 준동형도 같습니다. $X_K$와 구간 $[0, 1]$은 콤팩트하므로 이런 토막 유한 개로 영화 전체를 덮을 수 있고, 토막과 토막의 경계에 있는 장면에는 앞 토막의 표와 뒤 토막의 표가 모두 맞습니다. 그래서 첫 장면부터 마지막 장면까지 준동형이 한 번도 바뀌지 않습니다.

이 증명에서는 $X_K \times [0, 1]$을 단체로 나누지 않습니다. 필요한 것은 $X_K$의 세분과 구간의 등분뿐입니다.

정리는 두 함수가 호모토픽하지 **않다**는 것을 보이는 데 자주 쓰입니다. 유도하는 준동형을 계산해서 다르면 두 함수는 호모토픽하지 않습니다. 거꾸로 준동형이 같다고 해서 호모토픽하다고 말하지는 않습니다. 아래 반례는 계수환 하나만 보면 놓치는 경우입니다.

## 증명

:::idea
$L$의 꼭짓점의 열린 별을 $F$로 되돌린 집합들은 $X_K \times [0, 1]$의 열린 덮개이다. [[small-stars-after-subdivision|거듭 세분하면 열린 별이 덮개의 원소에 든다]]의 (3)을 쓰면, 세분한 열린 별과 시각의 짧은 구간의 곱이 이 덮개의 한 원소에 들게 할 수 있다. 그 구간 안의 모든 시각에서 같은 함수가 단체 근사이다.
:::

:::hint
$F(\beta_K^N(\operatorname{st}(w)) \times [\tfrac{j-1}{k}, \tfrac{j}{k}])$가 한 열린 별 $\operatorname{st}_L(v)$에 들면, $w$에서의 값을 $v$로 하는 함수는 어느 $F_t$의 단체 근사가 됩니까?
:::

:::hint
$F_{(j-1)/k}$와 $F_{j/k}$가 단체 근사를 함께 가지면 두 유도하는 준동형은 어떻습니까? 이것을 $j = 1, \dots, k$에서 이어 보십시오.
:::

:::proof
**(1)의 증명.** $K = \emptyset$이면 $N_0 = 0$, $k = 1$로 둔다. 모든 $N$에서 $V(\operatorname{Sd}^N K) = \emptyset$이고, 빈 함수가 $F_t$의 단체 근사이다([[simplicial-approximation|단체 근사]]의 정의).

$K \ne \emptyset$이라 하자. $\operatorname{st}_L(v)$를 $L$에서 $v$의 [[open-star-of-a-vertex|열린 별]]이라 하고
$$
\mathcal{W} = \{F^{-1}(\operatorname{st}_L(v)) : v \in V(L)\}
$$
로 둔다. 꼭짓점의 열린 별의 (1)의 (i)과 (2)에 의해 $\operatorname{st}_L(v)$는 $X_L$의 열린집합이고 이들 전체는 $X_L$을 덮는다. $F$가 연속이므로 $\mathcal{W}$는 $X_K \times [0, 1]$의 열린 덮개이다. 거듭 세분하면 열린 별이 덮개의 원소에 든다는 보조정리의 (3)을 $\mathcal{W}$에 써서 $N_0$과 $k$를 얻는다.

$N \ge N_0$이고 $1 \le j \le k$라 하자. $w \in V(\operatorname{Sd}^N K)$마다
$$
\begin{aligned}
S_w &= \beta_K^N\bigl(\operatorname{st}_{\operatorname{Sd}^N K}(w)\bigr), \\
I_j &= \Bigl[\frac{j - 1}{k}, \frac{j}{k}\Bigr]
\end{aligned}
$$
로 쓴다. $N_0$과 $k$의 성질에 의해 $S_w \times I_j \subseteq F^{-1}(\operatorname{st}_L(v))$인 $v \in V(L)$이 있으므로, 유한집합
$$
\begin{aligned}
D_j(w) = \{&v \in V(L) : \\
&F(S_w \times I_j) \subseteq \operatorname{st}_L(v)\}
\end{aligned}
$$
은 공집합이 아니다. $g_j(w) = \min D_j(w)$로 둔다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]). $t \in I_j$이면 [[homotopy-of-maps|연속사상의 호모토피]]의 (1)의 (i)에 의해 $F_t$는 연속이고, 모든 $w$에서
$$
\begin{aligned}
F_t(S_w) &= F(S_w \times \{t\}) \\
&\subseteq F(S_w \times I_j) \\
&\subseteq \operatorname{st}_L(g_j(w))
\end{aligned}
$$
이다. 곧 $g_j$는 $F_t$의 $N$번 세분한 단체 근사이다. $g_j$는 $t$에 따라 달라지지 않는다.

**(2)의 증명.** $F$를 $\varphi$에서 $\psi$로의 호모토피라 하고, (1)의 $N_0$, $k$를 잡아 $N = N_0$으로 둔다. $1 \le j \le k$이면 (1)의 $g_j$는 $F_{(j-1)/k}$와 $F_{j/k}$ 둘 다의 $N$번 세분한 단체 근사이다. [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (2)를 두 함수에 쓰면
$$
\begin{aligned}
&H_p^{K,L}(F_{(j-1)/k}) \\
&\quad = H_p((g_j)_\#) \circ H_p((\ell_K^N)_\#)^{-1} \\
&\quad = H_p^{K,L}(F_{j/k})
\end{aligned}
$$
이다. 여기서 $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것이다. $j$에 대한 귀납으로 $0 \le j \le k$인 모든 $j$에서 $H_p^{K,L}(F_0) = H_p^{K,L}(F_{j/k})$이고, $j = k$에서 $F_0 = \varphi$, $F_1 = \psi$이므로 첫 식을 얻는다. $K \ne \emptyset$이면 $\tilde{H}_p^{K,L}(\varphi)$와 $\tilde{H}_p^{K,L}(\psi)$는 같은 준동형을 $\tilde{H}_p(K; R)$로 제한한 것이므로 같다.

**(3)의 증명.** $\varphi$가 영호모토픽하면 모든 값이 한 점 $y_0 \in X_L$인 상수함수와 호모토픽하다. (2)에 의해 $\varphi$가 유도하는 준동형은 이 상수함수가 유도하는 준동형이다. (i)은 연속함수가 유도하는 준동형의 (6)의 (iii)과 (5)의 (i)이고, (ii)는 그 항목의 (5)의 (ii)이다.

**(4)의 증명.** [[contractible-space|축약가능한 공간]]의 (4)에 의해 $X_K$나 $X_L$이 축약가능하면 $\varphi$는 영호모토픽하다. (3)의 (i)을 쓴다.

**(5)의 증명.** 연속함수가 유도하는 준동형의 (3)의 (i)에 의해 $H_p(f_\#) = H_p^{K,L}(X_f)$이고 $H_p(g_\#) = H_p^{K,L}(X_g)$이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[꼭짓점 둘을 바꾸는 사상]
$P$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]], $f : P \to P$를 $f(0) = 0$, $f(1) = 2$, $f(2) = 1$인 단체 사상이라 합시다. $1$-순환 $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$에서 $(f_\#)_1(z) = -z$입니다. $z$의 호몰로지류는 $H_1(P; \mathbb{Z}) \cong \mathbb{Z}$의 생성원이므로([[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)) $H_1(f_\#)$는 $\mathbb{Z}$ 계수에서 항등함수가 아닙니다. (5)에 의해 $X_f$는 $X_P$의 항등함수와 호모토픽하지 않습니다. $H_1(f_\#)$는 영 준동형도 아니므로 (3)의 (i)에 의해 $X_f$는 영호모토픽하지도 않습니다.
:::

:::counterexample[계수를 ℤ₂로만 보면 놓치는 차이]
위의 $f$를 $R = \mathbb{Z}_2$로 보면 $-z = z$이므로 $H_1(f_\#)$는 항등함수이고, $H_0(f_\#)$도 항등함수입니다. 이 계수에서는 $X_f$와 항등함수가 유도하는 준동형이 모든 $p$에서 같습니다. 그래도 두 함수는 호모토픽하지 않습니다. 한 계수환에서 준동형이 같다는 것만으로 호모토픽하다고 할 수 없습니다. [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 첫 예시의 두 바퀴 도는 함수도 그렇습니다. $\mathbb{Z}_2$ 계수로는 모든 $\tilde{H}_p$에 영 준동형을 유도하지만, $\mathbb{Z}$ 계수로 $H_1$에 $2$배를 유도하므로 영호모토픽하지 않습니다.
:::

:::counterexample[도중에 끊어지는 변형]
$F$가 연속이라는 조건을 빼면 정리는 성립하지 않습니다. $F(x, t)$를 $t < 1$이면 $x$, $t = 1$이면 꼭짓점 $0$의 점으로 두면 $F_0$은 $X_P$의 항등함수, $F_1$은 상수함수이고, $t$마다 $F_t$는 연속입니다. 그러나 두 함수가 $H_1(P; \mathbb{Z})$에 유도하는 준동형은 항등함수와 영 준동형으로 다릅니다. 이 $F$는 $X_P \times [0, 1]$에서 연속이 아닙니다. $x$가 꼭짓점 $0$의 점이 아니면 $F(x, t)$는 $t < 1$인 동안 $x$에 머물다가 $t = 1$에서 다른 점으로 뜁니다.
:::

## 확인 질문

:::check[인접하지 않는 두 단체 사상]
$P$에서 $f(0) = 1$, $f(1) = 2$, $f(2) = 0$이라 합시다. 단체 사상 $f$와 항등 단체 사상은 인접합니까? $H_1$에 유도하는 준동형은 같습니까?

---

[[contiguous-simplicial-maps|인접한 단체 사상]]의 조건을 변 $\{0, 1\}$에서 보면 $\{1, 2\} \cup \{0, 1\} = \{0, 1, 2\}$가 $P$의 단체여야 하는데 그렇지 않으므로 인접하지 않습니다. 그래도 $(f_\#)_1(z) = e_{\{1,2\}} + e_{\{0,1\}} - e_{\{0,2\}} = z$이므로 $H_1$에 유도하는 준동형은 둘 다 항등함수입니다. 인접하지 않아도 같은 준동형을 유도할 수 있습니다.
:::

:::check[축약가능한 실현으로 가는 함수]
$L$이 꽉 찬 단체이면 $\varphi : X_K \to X_L$이 $H_p(K; R)$에 유도하는 준동형은 무엇입니까? $K \ne \emptyset$이고 $p \ne 0$이라 합시다.

---

영 준동형입니다. 꽉 찬 단체의 실현은 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)의 (iii)에 의해 축약가능하므로 (4)를 쓸 수 있습니다. 이 경우에는 $H_p(L; R)$가 영가군이라는 것에서 바로 알 수도 있습니다.
:::

:::check[공통인 단체 근사를 쓰는 자리]
(2)의 증명에서 $F_0$과 $F_1$의 단체 근사를 하나씩 잡아 바로 견주지 않고, 시각을 $k$등분한 까닭은 무엇입니까?

---

$F_0$과 $F_1$에 함께 맞는 단체 근사가 없을 수 있고, 두 함수의 단체 근사가 인접한다는 보장도 없기 때문입니다. 짧은 구간 안에서는 함께 맞는 단체 근사가 있으므로, 이웃한 두 시각끼리 같다는 것을 $k$번 이어서 $F_0$과 $F_1$이 유도하는 준동형이 같다는 것을 얻습니다.
:::

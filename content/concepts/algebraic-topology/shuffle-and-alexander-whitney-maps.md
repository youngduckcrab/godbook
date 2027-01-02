---
title: 섞기 사상과 알렉산더–휘트니 사상
title_en: Shuffle Map and Alexander–Whitney Map
aliases: [섞기 사상, 알렉산더–휘트니 사상, 에일렌베르크–질버 사상, 계단, 단체의 곱의 분할, shuffle map, Eilenberg–Zilber map, Alexander–Whitney map, staircase]
kind: definition
field: algebraic-topology
msc: ["55U15", "55N10"]
level: grad
summary: "두 공간의 특이 사슬 복합체의 텐서곱과 곱공간의 특이 사슬 복합체 사이를 오가는 두 사슬 사상을 식으로 정한다. 섞기 사상은 단체의 곱을 계단으로 나누고, 알렉산더–휘트니 사상은 단체의 앞쪽 면과 뒤쪽 면을 짝짓는다. 둘이 사슬 사상이라는 것, 자연성, 자리 바꿈과 결합, 각기둥 작용소와의 관계, 합성의 꼴을 증명한다."
requires: [module, free-module-on-a-set, tensor-product-and-direct-sums, chain-map-and-induced-map, maps-into-a-product, singular-simplex-and-chain-complex, homotopy-invariance-of-singular-homology, tensor-product-of-chain-complexes]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "7절, Theorem 7.2 뒤의 설명, p. 20; 28절, Construction 28.1, p. 81"
    checked: original
    note: "20쪽은 순서를 지키는 단사 [p+q] → [p] × [q] 를 계단으로 보고 부호를 계단 아래의 넓이로 정한 사슬을 적는다. 이 사슬이 조건을 만족하는지 확인하는 것은 번거롭다고 말하고 증명하지 않으며, 결합과 교환의 등식도 증명 없이 적는다. 이 항목의 (1)과 (5)는 그것을 증명한다. Construction 28.1 은 단체의 앞쪽 면과 뒤쪽 면을 짝짓는 사상을 정하고, 사슬 사상이라는 것은 숙제로 둔다. (2)가 그 증명이다. 이 항목의 정의와 부호는 출처의 것과 같다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "8.2절, Theorem 124 와 그 뒤의 설명, pp. 115–116"
    checked: original
    note: "출처는 단체집합의 정규화한 사슬 복합체에서 같은 두 사상을 쓰고, 섞기 사상의 값의 항의 개수가 이항계수라는 것을 적는다. 이 두 쪽에는 두 사상의 식과 증명을 적지 않고 다른 문헌을 가리킨다. 이 항목은 정규화하지 않은 특이 사슬 복합체에서 쓰므로 (7)에 꼭짓점이 겹친 항이 남는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Theorem 8.5.7, p.182; 11.10 절, Definition 11.10.4, pp.276–277"
    checked: original
    note: "Theorem 8.5.7 은 이 항목의 알렉산더–휘트니 사상과 같은 식을 적고 자연스러운 사슬 사상이라고 말하며 증명은 적지 않는다. Definition 11.10.4 는 정규화한 사슬 복합체에서 두 사상과 사슬 호모토피를 식으로 적는다. 섞기의 부호를 치환의 부호로 적는 것이 넓이로 적는 이 항목과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $X$, $X'$, $Y$, $Y'$, $Z$는 위상공간이다. 표준 단체 $\Delta^p$, 꼭짓점 $v_i$, 항등함수 $\iota_p$, 아핀 단체 $[w_0, \dots, w_p]$, 특이 사슬 복합체 $C(X; R)$와 $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이다. 음이 아닌 사슬 복합체의 텐서곱과 $f \otimes g$, 자리 바꿈 $c_{C,E}$는 [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 것이고, 사슬 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 이 항목에서는 $C(X; R)$를 $C(X)$로 줄여 쓰고 $\otimes$는 $\otimes_R$이다. 함수 $f : X \to X'$과 $g : Y \to Y'$에 대하여 $(x, y)$를 $(f(x), g(y))$로 보내는 함수를 $f \times g$로 쓴다.

**계단.** $p, q \ge 0$이고 $n = p + q$라 하자. 정수의 순서쌍의 열 $\omega = ((a_0, b_0), \dots, (a_n, b_n))$이 $(a_0, b_0) = (0, 0)$, $(a_n, b_n) = (p, q)$이고, $1 \le k \le n$마다 $(a_k, b_k)$가 $(a_{k-1} + 1, b_{k-1})$이거나 $(a_{k-1}, b_{k-1} + 1)$이면 $\omega$를 **$(p, q)$-계단**(staircase)이라 한다. 앞의 경우 $k$번째 걸음이 가로, 뒤의 경우 세로라 한다. 가로 걸음마다의 높이 $b_k$를 모두 더한 수를 $\omega$의 **넓이**라 하고 $A(\omega)$로 쓴다. 계단이 주는 아핀 단체를
$$
\begin{aligned}
&[\omega] = [(v_{a_0}, v_{b_0}), \dots, (v_{a_n}, v_{b_n})] \\
&\quad : \Delta^n \to \Delta^p \times \Delta^q
\end{aligned}
$$
로 쓴다.

**섞기 사상.** $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$에서
$$
\begin{aligned}
&\operatorname{EZ}_{X,Y}(\sigma \otimes \tau) \\
&\quad = \sum_{\omega} (-1)^{A(\omega)} (\sigma \times \tau) \circ [\omega]
\end{aligned}
$$
인 $R$-준동형 $\operatorname{EZ}_{X,Y} : (C(X) \otimes C(Y))_n \to C_n(X \times Y)$를 **섞기 사상**(shuffle map)이라 한다. 합은 모든 $(p, q)$-계단에 걸친다.

**알렉산더–휘트니 사상.** $X \times Y$의 특이 $n$-단체를 $\sigma(s) = (\sigma'(s), \sigma''(s))$로 쓸 때의 값이
$$
\begin{aligned}
&\operatorname{AW}_{X,Y}(\sigma) \\
&\quad = \sum_{p=0}^{n} \bigl(\sigma' \circ [v_0, \dots, v_p]\bigr) \\
&\qquad\qquad \otimes \bigl(\sigma'' \circ [v_p, \dots, v_n]\bigr)
\end{aligned}
$$
인 $R$-준동형 $\operatorname{AW}_{X,Y} : C_n(X \times Y) \to (C(X) \otimes C(Y))_n$을 **알렉산더–휘트니 사상**(Alexander–Whitney map)이라 한다. 여기서 $[v_0, \dots, v_p]$와 $[v_p, \dots, v_n]$은 $\Delta^n$의 아핀 단체이다. $n < 0$이면 두 사상은 영 준동형이다. 공간이 분명하면 $\operatorname{EZ}$, $\operatorname{AW}$로 쓴다.

다음이 성립한다.

1. (섞기 사상은 사슬 사상이다) $\operatorname{EZ}_{X,Y}$는 정확히 하나로 정해지고, 사슬 사상 $C(X) \otimes C(Y) \to C(X \times Y)$이다.
2. (알렉산더–휘트니 사상은 사슬 사상이다) $\operatorname{AW}_{X,Y}$는 정확히 하나로 정해지고, 사슬 사상 $C(X \times Y) \to C(X) \otimes C(Y)$이다.
3. (자연성) $f : X \to X'$과 $g : Y \to Y'$이 연속이면
   $$
   \begin{aligned}
   &(f \times g)_\sharp \circ \operatorname{EZ}_{X,Y} \\
   &\quad = \operatorname{EZ}_{X',Y'} \circ (f_\sharp \otimes g_\sharp), \\
   &(f_\sharp \otimes g_\sharp) \circ \operatorname{AW}_{X,Y} \\
   &\quad = \operatorname{AW}_{X',Y'} \circ (f \times g)_\sharp
   \end{aligned}
   $$
   이다.
4. (점과의 곱) $x \in X$, $y \in Y$이면 $\operatorname{EZ}(x \otimes y) = (x, y)$이고 $\operatorname{AW}((x, y)) = x \otimes y$이다. 따라서 $0$차에서 두 사상은 서로 역함수이다. $\sigma \in \operatorname{Sing}_n(X)$이면 $\operatorname{EZ}(\sigma \otimes y)$는 $s$를 $(\sigma(s), y)$로 보내는 단체이고, $\tau \in \operatorname{Sing}_n(Y)$이면 $\operatorname{EZ}(x \otimes \tau)$는 $s$를 $(x, \tau(s))$로 보내는 단체이다.
5. (섞기 사상의 자리 바꿈과 결합)
   - (i) $(x, y)$를 $(y, x)$로 보내는 함수를 $\operatorname{sw}_{X,Y} : X \times Y \to Y \times X$로 쓰면
     $$
     \begin{aligned}
     &(\operatorname{sw}_{X,Y})_\sharp \circ \operatorname{EZ}_{X,Y} \\
     &\quad = \operatorname{EZ}_{Y,X} \circ c_{C(X),C(Y)}
     \end{aligned}
     $$
     이다.
   - (ii) $((x, y), z)$를 $(x, (y, z))$로 보내는 함수를 $\ell : (X \times Y) \times Z \to X \times (Y \times Z)$로 쓰면, 모든 $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$, $\upsilon \in \operatorname{Sing}_r(Z)$에서
     $$
     \begin{aligned}
     &\ell_\sharp\bigl(\operatorname{EZ}(\operatorname{EZ}(\sigma \otimes \tau) \otimes \upsilon)\bigr) \\
     &\quad = \operatorname{EZ}\bigl(\sigma \otimes \operatorname{EZ}(\tau \otimes \upsilon)\bigr)
     \end{aligned}
     $$
     이다.
6. (각기둥 작용소) $e : \Delta^1 \to [0, 1]$을 $e(t) = t_1$인 위상동형사상, $P$를 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 각기둥 작용소라 하면, 모든 $\sigma \in \operatorname{Sing}_p(X)$에서
   $$
   (i_X \times e)_\sharp \operatorname{EZ}(\sigma \otimes \iota_1) = (-1)^p P(\sigma)
   $$
   이다.
7. (한쪽 합성의 꼴) $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$이고 $n = p + q$이면 $\operatorname{AW}(\operatorname{EZ}(\sigma \otimes \tau)) - \sigma \otimes \tau$는
   $$
   \begin{aligned}
   &\bigl(\sigma \circ [v_{a_0}, \dots, v_{a_r}]\bigr) \\
   &\quad \otimes \bigl(\tau \circ [v_{b_r}, \dots, v_{b_n}]\bigr)
   \end{aligned}
   $$
   꼴의 원소에 $1$이나 $-1$을 곱한 것의 유한 합이다. 여기서 $0 \le r \le n$이고 $((a_0, b_0), \dots, (a_n, b_n))$은 $(p, q)$-계단이며, $a_0, \dots, a_r$에 같은 수가 두 번 나오거나 $b_r, \dots, b_n$에 같은 수가 두 번 나온다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $X$, $X'$, $Y$, $Y'$, $Z$ be topological spaces. The standard simplex $\Delta^p$, its vertices $v_i$, the identity function $\iota_p$, affine simplices $[w_0, \dots, w_p]$, the singular chain complex $C(X; R)$ and $f_\sharp$ are those of singular simplices and the singular chain complex. The tensor product of nonnegative chain complexes, $f \otimes g$ and the swap $c_{C,E}$ are those of the tensor product of chain complexes, and chain maps are those of chain maps and induced maps. In this entry $C(X; R)$ is abbreviated to $C(X)$ and $\otimes$ is $\otimes_R$. For functions $f : X \to X'$ and $g : Y \to Y'$ we write $f \times g$ for the function sending $(x, y)$ to $(f(x), g(y))$.

**Staircases.** Let $p, q \ge 0$ and $n = p + q$. If a sequence $\omega = ((a_0, b_0), \dots, (a_n, b_n))$ of pairs of integers satisfies $(a_0, b_0) = (0, 0)$, $(a_n, b_n) = (p, q)$, and for each $1 \le k \le n$ the pair $(a_k, b_k)$ is $(a_{k-1} + 1, b_{k-1})$ or $(a_{k-1}, b_{k-1} + 1)$, we call $\omega$ a **$(p, q)$-staircase**. In the first case the $k$-th step is called horizontal, in the second vertical. The sum of the heights $b_k$ over the horizontal steps is called the **area** of $\omega$ and written $A(\omega)$. The affine simplex given by a staircase is written
$$
\begin{aligned}
&[\omega] = [(v_{a_0}, v_{b_0}), \dots, (v_{a_n}, v_{b_n})] \\
&\quad : \Delta^n \to \Delta^p \times \Delta^q.
\end{aligned}
$$

**Shuffle map.** The $R$-homomorphism $\operatorname{EZ}_{X,Y} : (C(X) \otimes C(Y))_n \to C_n(X \times Y)$ with
$$
\begin{aligned}
&\operatorname{EZ}_{X,Y}(\sigma \otimes \tau) \\
&\quad = \sum_{\omega} (-1)^{A(\omega)} (\sigma \times \tau) \circ [\omega]
\end{aligned}
$$
for $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$ is called the **shuffle map**. The sum runs over all $(p, q)$-staircases.

**Alexander–Whitney map.** The $R$-homomorphism $\operatorname{AW}_{X,Y} : C_n(X \times Y) \to (C(X) \otimes C(Y))_n$ whose value, when a singular $n$-simplex of $X \times Y$ is written $\sigma(s) = (\sigma'(s), \sigma''(s))$, is
$$
\begin{aligned}
&\operatorname{AW}_{X,Y}(\sigma) \\
&\quad = \sum_{p=0}^{n} \bigl(\sigma' \circ [v_0, \dots, v_p]\bigr) \\
&\qquad\qquad \otimes \bigl(\sigma'' \circ [v_p, \dots, v_n]\bigr)
\end{aligned}
$$
is called the **Alexander–Whitney map**. Here $[v_0, \dots, v_p]$ and $[v_p, \dots, v_n]$ are affine simplices of $\Delta^n$. For $n < 0$ both maps are zero homomorphisms. When the spaces are clear we write $\operatorname{EZ}$ and $\operatorname{AW}$.

The following hold.

1. (The shuffle map is a chain map) $\operatorname{EZ}_{X,Y}$ is determined uniquely and is a chain map $C(X) \otimes C(Y) \to C(X \times Y)$.
2. (The Alexander–Whitney map is a chain map) $\operatorname{AW}_{X,Y}$ is determined uniquely and is a chain map $C(X \times Y) \to C(X) \otimes C(Y)$.
3. (Naturality) If $f : X \to X'$ and $g : Y \to Y'$ are continuous, then
   $$
   \begin{aligned}
   &(f \times g)_\sharp \circ \operatorname{EZ}_{X,Y} \\
   &\quad = \operatorname{EZ}_{X',Y'} \circ (f_\sharp \otimes g_\sharp), \\
   &(f_\sharp \otimes g_\sharp) \circ \operatorname{AW}_{X,Y} \\
   &\quad = \operatorname{AW}_{X',Y'} \circ (f \times g)_\sharp.
   \end{aligned}
   $$
4. (Products with points) If $x \in X$ and $y \in Y$, then $\operatorname{EZ}(x \otimes y) = (x, y)$ and $\operatorname{AW}((x, y)) = x \otimes y$. Hence in degree $0$ the two maps are inverse to each other. If $\sigma \in \operatorname{Sing}_n(X)$, then $\operatorname{EZ}(\sigma \otimes y)$ is the simplex sending $s$ to $(\sigma(s), y)$, and if $\tau \in \operatorname{Sing}_n(Y)$, then $\operatorname{EZ}(x \otimes \tau)$ is the simplex sending $s$ to $(x, \tau(s))$.
5. (Swap and associativity of the shuffle map)
   - (i) Writing $\operatorname{sw}_{X,Y} : X \times Y \to Y \times X$ for the function sending $(x, y)$ to $(y, x)$, we have
     $$
     \begin{aligned}
     &(\operatorname{sw}_{X,Y})_\sharp \circ \operatorname{EZ}_{X,Y} \\
     &\quad = \operatorname{EZ}_{Y,X} \circ c_{C(X),C(Y)}.
     \end{aligned}
     $$
   - (ii) Writing $\ell : (X \times Y) \times Z \to X \times (Y \times Z)$ for the function sending $((x, y), z)$ to $(x, (y, z))$, for all $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$, $\upsilon \in \operatorname{Sing}_r(Z)$ we have
     $$
     \begin{aligned}
     &\ell_\sharp\bigl(\operatorname{EZ}(\operatorname{EZ}(\sigma \otimes \tau) \otimes \upsilon)\bigr) \\
     &\quad = \operatorname{EZ}\bigl(\sigma \otimes \operatorname{EZ}(\tau \otimes \upsilon)\bigr).
     \end{aligned}
     $$
6. (Prism operator) Let $e : \Delta^1 \to [0, 1]$ be the homeomorphism $e(t) = t_1$ and let $P$ be the prism operator of homotopy invariance of singular homology. Then for every $\sigma \in \operatorname{Sing}_p(X)$
   $$
   (i_X \times e)_\sharp \operatorname{EZ}(\sigma \otimes \iota_1) = (-1)^p P(\sigma).
   $$
7. (Shape of one composite) If $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$ and $n = p + q$, then $\operatorname{AW}(\operatorname{EZ}(\sigma \otimes \tau)) - \sigma \otimes \tau$ is a finite sum of $1$ or $-1$ times elements of the form
   $$
   \begin{aligned}
   &\bigl(\sigma \circ [v_{a_0}, \dots, v_{a_r}]\bigr) \\
   &\quad \otimes \bigl(\tau \circ [v_{b_r}, \dots, v_{b_n}]\bigr).
   \end{aligned}
   $$
   Here $0 \le r \le n$, $((a_0, b_0), \dots, (a_n, b_n))$ is a $(p, q)$-staircase, and some number occurs twice among $a_0, \dots, a_r$ or some number occurs twice among $b_r, \dots, b_n$.
:::

## 직관

선분과 선분의 곱은 정사각형이지 삼각형이 아닙니다. 특이 사슬은 단체만으로 만들어지므로, 단체의 곱 $\Delta^p \times \Delta^q$를 사슬로 적으려면 단체로 나누어야 합니다. 정사각형은 대각선으로 두 삼각형이 됩니다. 한 삼각형의 꼭짓점을 차례로 적으면 왼쪽 아래에서 오른쪽으로 갔다가 위로 가는 길이고, 다른 삼각형은 위로 갔다가 오른쪽으로 가는 길입니다. 일반적으로 $(0, 0)$에서 $(p, q)$로 가로나 세로로 한 칸씩 가는 길마다 $\Delta^p \times \Delta^q$ 안의 단체가 하나 나옵니다. 길은 $p + q$개의 걸음 가운데 가로 걸음을 고르는 방법만큼 있으므로, 개수는 [[binomial-coefficient|이항계수]] $\binom{p+q}{p}$입니다.

부호는 이웃한 두 조각의 공통 면이 지워지도록 정합니다. 길의 모퉁이 하나를 뒤집으면 이웃 조각이 되고, 두 조각은 그 모퉁이를 뺀 면을 함께 갖습니다. 모퉁이를 뒤집으면 길 아래의 넓이가 꼭 $1$ 달라집니다. 그래서 $(-1)^{A(\omega)}$를 붙이면 안쪽 면이 모두 지워지고 바깥 면만 남습니다.

거꾸로 가는 사상은 나누는 일이 아니라 고르는 일입니다. 곱공간의 단체 $\sigma$를 첫 성분 $\sigma'$과 둘째 성분 $\sigma''$으로 나누면 둘 다 $n$차원이어서 그대로 텐서곱하면 차수가 $2n$이 됩니다. 앞쪽 $p$차원 면에서는 $\sigma'$을, 뒤쪽 $n - p$차원 면에서는 $\sigma''$을 읽으면 차수가 맞습니다. 모든 $p$에서 더해야 경계와 맞습니다. $p$번째 항의 앞쪽 면에서 끝 꼭짓점을 뺀 것이 $p - 1$번째 항의 뒤쪽 면에서 첫 꼭짓점을 뺀 것과 지워지기 때문입니다.

섞기 사상은 자리 바꿈, 결합과 등식으로 맞습니다. 알렉산더–휘트니 사상은 첫 성분의 앞쪽과 둘째 성분의 뒤쪽을 쓰므로 두 성분을 다르게 다룹니다.

## 증명

:::idea
모든 등식은 자연스러우므로 표준 단체의 꼭짓점의 열에서만 확인하면 된다. (1)에서는 계단 $\omega$에서 점 하나를 뺀 것을 셋으로 나눈다. 모퉁이를 뺀 것은 둘씩 지워지고, 한 세로줄의 하나뿐인 점을 뺀 것은 $\partial\sigma \otimes \tau$, 한 가로줄의 하나뿐인 점을 뺀 것은 $(-1)^p \sigma \otimes \partial\tau$에서 나온다.
:::

:::hint
계단의 점 $(a_k, b_k)$의 번호는 늘 $k = a_k + b_k$이다. 세로줄 $a = i$에 점이 하나뿐이고 그 높이가 $b$이면, 그 점을 뺄 때 넓이는 얼마나 줄고 경계의 부호 $(-1)^k$는 무엇인가?
:::

:::hint
(5)에서는 넓이를 "세로 걸음이 가로 걸음보다 먼저 나오는 짝의 개수"로 센다.
:::

:::proof
$C_p(X) \otimes C_q(Y)$는 $C_p(X) = R^{(\operatorname{Sing}_p(X))}$, $C_q(Y) = R^{(\operatorname{Sing}_q(Y))}$이므로 [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (5)에 의해 $\sigma \otimes \tau$를 $e_{(\sigma, \tau)}$로 보내는 동형사상으로 집합 위의 자유 가군 $R^{(\operatorname{Sing}_p(X) \times \operatorname{Sing}_q(Y))}$와 동형이다. 그러므로 [[free-module-on-a-set|집합 위의 자유 가군]]의 (4)에 의해 $\operatorname{EZ}$와 $\operatorname{AW}$는 정확히 하나로 정해지고, 준동형의 등식은 $\sigma \otimes \tau$와 단체에서 확인하면 된다. $f \times g$의 연속은 [[maps-into-a-product|곱으로 가는 함수]]의 (2)이고, $\sigma'$과 $\sigma''$은 사영과의 합성이므로 연속이다.

아핀 단체의 값은 $t$에 대하여 일차식이므로, $L : \Delta^r \to \Delta^p$와 $L' : \Delta^{r'} \to \Delta^q$가 아핀 단체이면 $(L \times L') \circ [(w_0, w'_0), \dots]$은 꼭짓점이 $(L(w_0), L'(w'_0)), \dots$인 아핀 단체이다. 이것을 (가)라 하자.

**(3)** $(f \times g) \circ (\sigma \times \tau) = (f \circ \sigma) \times (g \circ \tau)$이고, $(f \times g) \circ \sigma$의 두 성분은 $f \circ \sigma'$과 $g \circ \sigma''$이므로 두 식이 성립한다.

**(1)** $n = p + q \le 0$이면 경계는 $0$이다. $n \ge 1$이라 하자. (3)에 의해, $X = \Delta^p$, $Y = \Delta^q$이고 $\sigma = \iota_p$, $\tau = \iota_q$일 때
$$
\begin{aligned}
&\partial \operatorname{EZ}(\iota_p \otimes \iota_q) = \operatorname{EZ}(\partial\iota_p \otimes \iota_q) \\
&\qquad + (-1)^p \operatorname{EZ}(\iota_p \otimes \partial\iota_q)
\end{aligned}
$$
임을 보이면 양쪽에 $(\sigma \times \tau)_\sharp$을 써서 일반의 경우를 얻는다. 특이 단체와 특이 사슬 복합체의 (4)에 의해 왼쪽은 모든 $(p, q)$-계단 $\omega$와 $0 \le k \le n$에 걸친 $(-1)^{k + A(\omega)}[\omega \smallsetminus k]$의 합이다. $[\omega \smallsetminus k]$는 $\omega$에서 $k$번째 점 $(a_k, b_k)$를 뺀 열의 아핀 단체이다. 걸음마다 $a + b$가 $1$씩 커지므로 $k = a_k + b_k$이다.

*모퉁이.* $0 < k < n$이고 $k$번째 걸음과 $k + 1$번째 걸음의 방향이 다르면 $k$를 $\omega$의 모퉁이라 하자. 두 걸음의 순서를 바꾼 계단을 $\omega'$이라 하면 $\omega'$은 $k$번째 점만 다르고 $k$는 $\omega'$의 모퉁이이며 $(\omega')' = \omega$, $[\omega \smallsetminus k] = [\omega' \smallsetminus k]$이다. 두 계단의 넓이는 가로 걸음 하나의 높이가 $1$ 다르므로 $1$ 다르다. 따라서 $(\omega, k)$와 $(\omega', k)$의 항은 지워지고, 모퉁이인 항의 합은 $0$이다.

*모퉁이가 아닌 점.* 모퉁이는 앞뒤의 점 가운데 하나와 $a$좌표가 같고 다른 하나와 $b$좌표가 같다. $k$가 모퉁이가 아니면, $k$의 앞뒤에 있는 걸음(하나이거나 둘이다)은 모두 가로이거나 모두 세로이다. 계단에서 좌표는 줄지 않으므로, 모두 가로이면 $a$좌표가 $a_k$인 점은 $k$번째뿐이고 $b$좌표가 $b_k$인 점은 둘 이상이다. 모두 세로이면 그 반대이다. 그러므로 모퉁이가 아닌 $(\omega, k)$는 (H) $a$좌표가 $a_k$인 점이 하나뿐인 것과 (V) $b$좌표가 $b_k$인 점이 하나뿐인 것으로 겹치지 않게 나뉜다.

*(H).* 이때 $p \ge 1$이다. $i = a_k$, $b = b_k$라 하자. $\omega$에서 $k$번째 점을 빼고 $i$보다 큰 $a$좌표를 $1$씩 줄이면 $(p - 1, q)$-계단 $\bar\omega$가 되고, (가)에 의해 $[\omega \smallsetminus k] = (\delta^p_i \times i_{\Delta^q}) \circ [\bar\omega]$이다. 거꾸로 $0 \le i \le p$와 $(p - 1, q)$-계단 $\bar\omega$가 주어지면 이런 $(\omega, k)$가 정확히 하나 있다. $i$ 이상의 $a$좌표를 $1$씩 키운 뒤, $0 < i < p$이면 $a$좌표가 $i - 1$에서 $i + 1$로 건너뛰는 자리의 높이 $b$에 $(i, b)$를 넣고, $i = 0$이면 맨 앞에 $(0, 0)$을, $i = p$이면 맨 뒤에 $(p, q)$를 넣는 것뿐이다. 늘어난 가로 걸음의 높이는 세 경우 모두 $b$이므로($i = 0$이면 $b = 0$, $i = p$이면 $b = q$이다) $A(\omega) = A(\bar\omega) + b$이다. $k = i + b$이므로 $(-1)^{k + A(\omega)} = (-1)^{i + A(\bar\omega)}$이다. 따라서 (H)인 항의 합은
$$
\begin{aligned}
&\sum_{i=0}^{p} (-1)^i \sum_{\bar\omega} (-1)^{A(\bar\omega)} \\
&\qquad (\delta^p_i \times i_{\Delta^q}) \circ [\bar\omega] \\
&\quad = \operatorname{EZ}(\partial\iota_p \otimes \iota_q)
\end{aligned}
$$
이다. $p = 0$이면 (H)인 항이 없고 오른쪽도 $0$이다.

*(V).* 이때 $q \ge 1$이다. $a = a_k$, $j = b_k$라 하자. 같은 방법으로 $(\omega, k)$는 $0 \le j \le q$와 $(p, q - 1)$-계단 $\bar\omega$의 짝과 일대일로 대응하고 $[\omega \smallsetminus k] = (i_{\Delta^p} \times \delta^q_j) \circ [\bar\omega]$이다. $k$번째 점의 앞뒤 걸음은 세로이므로, $k$번째 점보다 앞의 가로 걸음은 높이가 그대로이고 뒤의 가로 걸음 $p - a$개는 $\bar\omega$에서 높이가 $1$씩 낮다. 곧 $A(\omega) = A(\bar\omega) + p - a$이다. $k = a + j$이므로 $(-1)^{k + A(\omega)} = (-1)^{p + j + A(\bar\omega)}$이고, (V)인 항의 합은 $(-1)^p \operatorname{EZ}(\iota_p \otimes \partial\iota_q)$이다.

**(2)** $n \le 0$이면 경계는 $0$이다. $n \ge 1$이고 $\sigma \in \operatorname{Sing}_n(X \times Y)$라 하자. $v_0, \dots, v_n$의 부분열 $w_0, \dots, w_r$와 $u_0, \dots, u_{r'}$에 대하여 $(\sigma' \circ [w_0, \dots, w_r]) \otimes (\sigma'' \circ [u_0, \dots, u_{r'}])$을 $\langle w_0 \cdots w_r \mid u_0 \cdots u_{r'} \rangle$로 쓰자. 특이 단체와 특이 사슬 복합체의 (4)에 의해
$$
\begin{aligned}
&\partial \operatorname{AW}(\sigma) \\
&= \sum_{p=1}^{n} \sum_{i=0}^{p} (-1)^i \\
&\qquad \langle v_0 \cdots \widehat{v_i} \cdots v_p \mid v_p \cdots v_n \rangle \\
&\ + \sum_{p=0}^{n-1} \sum_{j=p}^{n} (-1)^j \\
&\qquad \langle v_0 \cdots v_p \mid v_p \cdots \widehat{v_j} \cdots v_n \rangle
\end{aligned}
$$
이다. 둘째 합의 부호는 $(-1)^p$와 $v_j$의 자리 번호 $j - p$의 $(-1)^{j-p}$의 곱이다. 첫째 합에서 $i = p$인 항은 $(-1)^p \langle v_0 \cdots v_{p-1} \mid v_p \cdots v_n \rangle$($1 \le p \le n$)이고, 둘째 합에서 $j = p$인 항은 $(-1)^p \langle v_0 \cdots v_p \mid v_{p+1} \cdots v_n \rangle$($0 \le p \le n - 1$)이다. 뒤의 것에서 $p$를 $p - 1$로 바꾸면 앞의 것과 부호만 반대이므로 둘은 지워진다.

한편 $\partial\sigma$의 항 $(-1)^i \sigma \circ \delta^n_i$에서 $\operatorname{AW}$의 $p$번째 항($0 \le p \le n - 1$)은 (가)에 의해, $i > p$이면 $\langle v_0 \cdots v_p \mid v_p \cdots \widehat{v_i} \cdots v_n \rangle$이고 $i \le p$이면 $\langle v_0 \cdots \widehat{v_i} \cdots v_{p+1} \mid v_{p+1} \cdots v_n \rangle$이다. 앞의 것은 위의 둘째 합에서 $j > p$인 항이고, 뒤의 것은 $p + 1$을 $p$로 고쳐 쓰면 첫째 합에서 $i < p$인 항이다. 따라서 $\operatorname{AW}(\partial\sigma) = \partial \operatorname{AW}(\sigma)$이다.

**(4)** $p = 0$이거나 $q = 0$이면 $(p, q)$-계단은 하나뿐이고 그 넓이는 $0$이다. $q = 0$이면 그 계단의 아핀 단체는 $s$를 $(s, v_0)$으로, $p = 0$이면 $s$를 $(v_0, s)$로 보낸다. $\operatorname{AW}$의 말은 $n = 0$인 식이다.

**(5)** 계단에서 가로 걸음의 높이는 그보다 앞에 있는 세로 걸음의 개수이므로, $A(\omega)$는 $k < l$이고 $k$번째 걸음이 세로, $l$번째 걸음이 가로인 $(k, l)$의 개수이다.

(i) $\omega$의 점마다 두 좌표를 바꾼 $(q, p)$-계단을 $\omega^*$라 하자. $\operatorname{sw}_{X,Y} \circ (\sigma \times \tau) \circ [\omega] = (\tau \times \sigma) \circ [\omega^*]$이다. 세로 걸음과 가로 걸음의 짝은 모두 $pq$개이고 짝마다 둘 가운데 하나가 먼저이므로 $A(\omega) + A(\omega^*) = pq$이다. 따라서 $(-1)^{A(\omega)} = (-1)^{pq}(-1)^{A(\omega^*)}$이고, $\omega$가 모든 $(p, q)$-계단을 지나면 $\omega^*$는 모든 $(q, p)$-계단을 지난다.

(ii) $(0, 0, 0)$에서 $(p, q, r)$로 가는 길로서 걸음마다 세 좌표 가운데 하나가 $1$ 커지는 것을 $\zeta = ((a_k, b_k, c_k))_k$라 하고, $m$째 좌표가 커지는 걸음을 종류 $m$이라 하자. 종류가 큰 걸음이 종류가 작은 걸음보다 먼저 나오는 짝의 개수를 $A(\zeta)$로 쓴다. $\zeta$에 대하여 $(a_k + b_k, c_k)$의 열은 $(p + q, r)$-계단 $\eta$이고, $(a_k, b_k)$의 열에서 겹친 것을 하나로 줄인 것은 $(p, q)$-계단 $\omega$이다. $(\omega, \eta)$는 $\zeta$를 정하고 모든 짝이 나온다. $A(\omega)$는 종류 $2$가 종류 $1$보다, $A(\eta)$는 종류 $3$이 종류 $1$이나 $2$보다 먼저인 짝의 개수이므로 $A(\omega) + A(\eta) = A(\zeta)$이다. (가)와 같은 까닭으로 $([\omega] \times i_{\Delta^r}) \circ [\eta]$는 $t$를 $\bigl((\sum_k t_kv_{a_k}, \sum_k t_kv_{b_k}), \sum_k t_kv_{c_k}\bigr)$로 보낸다. 따라서 진술의 왼쪽은 모든 $\zeta$에 걸친, $t$를
$$
\begin{aligned}
&\Bigl(\sigma\bigl(\textstyle\sum_k t_kv_{a_k}\bigr), \bigl(\tau\bigl(\textstyle\sum_k t_kv_{b_k}\bigr), \\
&\qquad \upsilon\bigl(\textstyle\sum_k t_kv_{c_k}\bigr)\bigr)\Bigr)
\end{aligned}
$$
로 보내는 단체의 $(-1)^{A(\zeta)}$배의 합이다. 오른쪽도 $(a_k, b_k + c_k)$의 열과 $(b_k, c_k)$의 열로 같은 방법으로 읽으면, 두 넓이의 합이 종류 $2$나 $3$이 종류 $1$보다, 종류 $3$이 종류 $2$보다 먼저인 짝의 개수여서 같은 합이다.

**(6)** $(p, 1)$-계단은 세로 걸음이 하나이고, 그 걸음이 $a = i$에서 일어나는 것을 $\omega_i$라 하면 $0 \le i \le p$이다. 세로 걸음 뒤의 가로 걸음이 $p - i$개이므로 $A(\omega_i) = p - i$이다. $e(v_0) = 0$, $e(v_1) = 1$이고 $e$는 일차식이므로 $(i_{\Delta^p} \times e) \circ [\omega_i]$는 꼭짓점이 $(v_0, 0), \dots, (v_i, 0), (v_i, 1), \dots, (v_p, 1)$인 아핀 단체이다. $(-1)^{p-i} = (-1)^p(-1)^i$이므로 $(\sigma \times i_{[0,1]})_\sharp$을 쓰면 진술의 식이다.

**(7)** 정의와 (가)에 의해 $\operatorname{AW}(\operatorname{EZ}(\sigma \otimes \tau))$는 모든 $(p, q)$-계단 $\omega$와 $0 \le r \le n$에 걸친 $(-1)^{A(\omega)}(\sigma \circ [v_{a_0}, \dots, v_{a_r}]) \otimes (\tau \circ [v_{b_r}, \dots, v_{b_n}])$의 합이다. $a_0, \dots, a_r$가 모두 다르고 $b_r, \dots, b_n$이 모두 다른 항을 찾자. 앞의 조건은 처음 $r$개의 걸음이 모두 가로라는 것이고 뒤의 조건은 나머지 걸음이 모두 세로라는 것이다. 그러면 $r = p$이고 $\omega$는 가로로 $p$번, 세로로 $q$번 가는 계단이며 넓이는 $0$이다. 이 항은 $(\sigma \circ [v_0, \dots, v_p]) \otimes (\tau \circ [v_0, \dots, v_q]) = \sigma \otimes \tau$이다.
:::

## 예시와 반례

:::example[정사각형을 두 삼각형으로 나누기]
$X = Y = \Delta^1$에서 $(1, 1)$-계단은 둘입니다. 꼭짓점 $(v_i, v_j)$를 $ij$로 줄여 쓰면
$$
\operatorname{EZ}(\iota_1 \otimes \iota_1) = [00, 10, 11] - [00, 01, 11]
$$
입니다. 경계를 취하면 대각선 $[00, 11]$은 두 번 나오고 부호가 반대여서 지워지며
$$
\begin{aligned}
&[10, 11] + [00, 10] \\
&\quad - [01, 11] - [00, 01]
\end{aligned}
$$
이 남습니다. 차례로 오른쪽, 아래, 위, 왼쪽 변입니다. 한편 $\partial(\iota_1 \otimes \iota_1) = v_1 \otimes \iota_1 - v_0 \otimes \iota_1 - \iota_1 \otimes v_1 + \iota_1 \otimes v_0$이고, (4)로 네 항을 옮기면 같은 네 변입니다.

$p = 2$, $q = 1$이면 계단이 셋이고 삼각기둥이 사면체 셋으로 나뉩니다. 넓이는 $0$, $1$, $2$이므로 부호는 차례로 $+$, $-$, $+$입니다.
:::

:::example[대각선의 알렉산더–휘트니 사상]
$\mu_1 : \Delta^1 \to \Delta^1 \times \Delta^1$이 $\mu_1(s) = (s, s)$이면
$$
\operatorname{AW}(\mu_1) = v_0 \otimes \iota_1 + \iota_1 \otimes v_1
$$
입니다. $\operatorname{EZ}$로 되돌리면 $[00, 01] + [01, 11]$입니다. 대각선으로 곧장 가는 길이 위로 갔다가 오른쪽으로 가는 길로 바뀌었습니다. 시작점과 끝점은 같습니다.
:::

:::counterexample[두 사상은 서로 역함수가 아닐 수 있다]
위의 예에서 $\operatorname{EZ}(\operatorname{AW}(\mu_1)) \ne \mu_1$입니다. 거꾸로 합성해도 항등이 아닙니다. $X$가 한 점 $x$이고 $Y = \Delta^1$이면 $\operatorname{EZ}(x \otimes \iota_1)$은 $s$를 $(x, s)$로 보내는 단체이고
$$
\begin{aligned}
&\operatorname{AW}(\operatorname{EZ}(x \otimes \iota_1)) \\
&\quad = x \otimes \iota_1 + \sigma_x \otimes v_1
\end{aligned}
$$
입니다. $\sigma_x$는 한 점 공간의 하나뿐인 특이 $1$-단체입니다. 둘째 항이 (7)에서 말한, 꼭짓점이 겹친 항입니다. 특이 사슬 복합체에서는 상수 단체도 $0$이 아니므로 이 항이 남습니다.
:::

:::counterexample[알렉산더–휘트니 사상은 자리 바꿈과 등식으로 맞지 않을 수 있다]
$\operatorname{sw}_{\Delta^1,\Delta^1} \circ \mu_1 = \mu_1$이므로 $\operatorname{AW}((\operatorname{sw})_\sharp\mu_1) = v_0 \otimes \iota_1 + \iota_1 \otimes v_1$입니다. 그러나 $c_{C(\Delta^1),C(\Delta^1)}(\operatorname{AW}(\mu_1)) = \iota_1 \otimes v_0 + v_1 \otimes \iota_1$입니다. 둘의 차는
$$
\begin{aligned}
&v_0 \otimes \iota_1 + \iota_1 \otimes v_1 \\
&\quad - \iota_1 \otimes v_0 - v_1 \otimes \iota_1 \\
&= -\partial(\iota_1 \otimes \iota_1)
\end{aligned}
$$
입니다. 두 값은 다르지만 그 차는 경계입니다.
:::

## 확인 질문

:::check[부호 $(-1)^{A(\omega)}$를 빼고 모든 계단을 그냥 더하면 $p = q = 1$에서 무엇이 잘못되는가?]
$[00, 10, 11] + [00, 01, 11]$의 경계에서 대각선 $[00, 11]$이 지워지지 않고 $-2[00, 11]$로 남습니다. $\operatorname{EZ}(\partial(\iota_1 \otimes \iota_1))$에는 대각선이 없으므로, $R$에서 $2 \ne 0$이면 사슬 사상이 아닙니다. 위쪽 변과 왼쪽 변의 부호도 맞지 않습니다.
:::

:::check[$X = \emptyset$이면 두 사상은 무엇인가?]
$X \times Y = \emptyset$이고 $C(\emptyset)$의 모든 가군은 영가군이므로, $C(X) \otimes C(Y)$와 $C(X \times Y)$의 모든 가군이 영가군입니다. 두 사상은 영 사슬 사상이고 서로 역입니다.
:::

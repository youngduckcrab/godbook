---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 4 (b) (p.166) — 문제 'ℤ₉₀의 조성열 세기'와 같은 종류의 계산(출처는 ℤ₄₈ 의 조성열을 모두 구하게 한다. 이 문제는 ℤ₉₀ 의 조성열을 세고, 정해진 부분군을 지나는 것을 센다)"
  - ref: kit-abstract-algebra
    loc: "Composition Series, 연습문제, book/part1/composition-series.tex:396–398 — 문제 '두 단순군의 직곱의 조성열'의 3과 관련된 물음(출처는 원소가 p² 개인 군의 조성열이 'up to isomorphism' 으로 하나뿐임을 보이게 한다. 이 문제는 ℤₚ × ℤₚ 의 조성열을 열로서 센다)"
added: 2026-12-29
---

:::exercise[ℤ₉₀의 조성열 세기]
1. $(\mathbb{Z}_{90}, +)$의 조성열은 모두 몇 개인가?
2. 그 가운데 원소가 $45$개인 부분군을 항으로 갖는 것은 몇 개인가?
3. 그 가운데 원소가 $6$개인 부분군을 항으로 갖는 것은 몇 개인가?
:::

:::solution
[[composition-series-examples|조성열의 예]]의 (1)에 의해, 조성열 $H_0, \dots, H_k$는 곱이 $90$인 소수의 열 $p_1, \dots, p_k$와 하나씩 대응하고 $p_j = |H_j/H_{j-1}|$이다. 이때 $|H_j| = p_1 \cdots p_j$이다. $90 = 2 \cdot 3 \cdot 3 \cdot 5$이므로 이 소수의 열은 $2$ 하나, $3$ 둘, $5$ 하나를 늘어놓은 길이 $4$인 열이다.

1. $2$의 자리를 고르는 방법이 $4$가지, 남은 자리에서 $5$의 자리를 고르는 방법이 $3$가지이고 나머지 두 자리에 $3$이 온다. 따라서 $4 \cdot 3 = 12$개이다.
2. $|H_j| = 45$이면 $p_1 \cdots p_j = 45 = 3 \cdot 3 \cdot 5$이므로 $j = 3$이고 $p_4 = 2$이다. 앞의 세 자리에 $3, 3, 5$를 늘어놓는 방법은 $5$의 자리를 고르는 $3$가지이다. 거꾸로 이런 열에서는 $|H_3| = 45$이다. 따라서 $3$개이다.
3. $|H_j| = 6$이면 $p_1 \cdots p_j = 2 \cdot 3$이므로 $j = 2$이고, $p_1, p_2$는 $2, 3$을, $p_3, p_4$는 $3, 5$를 늘어놓은 것이다. 거꾸로 이런 열에서는 $|H_2| = 6$이다. 따라서 $2 \cdot 2 = 4$개이다.
:::

:::exercise[D₆의 두 열의 슈라이어 세분]
[[dihedral-group|이면체군]] $D_6$에서 $M = \langle r^2 \rangle \cup \langle r^2 \rangle s$로 두고 두 부분정규열
$$
\begin{aligned}
&H_0 = \{e\},\ H_1 = \langle r \rangle,\ H_2 = D_6, \\
&K_0 = \{e\},\ K_1 = M,\ K_2 = D_6
\end{aligned}
$$
을 생각한다. [[schreier-refinement-theorem|슈라이어 세분 정리]]의 (1)의 열 $P$와 $Q$를 구하고, 그 정리의 인자의 짝을 확인하여라. $P^{\flat}$와 $Q^{\flat}$는 조성열인가?
:::

:::solution
$m = n = 2$이다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (1)과 (4)에 의해 $\langle r \rangle$과 $M$은 $D_6$의 정규부분군이므로 두 열은 부분정규열이다. $M$의 회전은 $\langle r^2 \rangle$의 원소이므로 $\langle r \rangle \cap M = \langle r^2 \rangle$이고, [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|\langle r \rangle M| = 6 \cdot 6/3 = 12$이므로 $\langle r \rangle M = M\langle r \rangle = D_6$이다.

$P_{2q + r'} = H_q(H_{q+1} \cap K_{r'})$에서
$$
\begin{aligned}
P_0 &= \{e\}, \\
P_1 &= \langle r \rangle \cap M = \langle r^2 \rangle, \\
P_2 &= \langle r \rangle, \\
P_3 &= \langle r \rangle(D_6 \cap M) = D_6, \\
P_4 &= D_6
\end{aligned}
$$
이고, $Q_{2r' + q} = K_{r'}(K_{r'+1} \cap H_q)$에서
$$
\begin{aligned}
Q_0 &= \{e\}, \\
Q_1 &= M \cap \langle r \rangle = \langle r^2 \rangle, \\
Q_2 &= M, \\
Q_3 &= M(D_6 \cap \langle r \rangle) = D_6, \\
Q_4 &= D_6
\end{aligned}
$$
이다. 정리의 짝은 $P_{2q + r' + 1}/P_{2q + r'} \cong Q_{2r' + q + 1}/Q_{2r' + q}$이다. 원소의 개수를 세면 다음과 같다.

| $(q, r')$ | $P$의 인자 | $Q$의 인자 | 원소 |
|---|---|---|---|
| $(0, 0)$ | $P_1/P_0$ | $Q_1/Q_0$ | $3$ |
| $(0, 1)$ | $P_2/P_1$ | $Q_3/Q_2$ | $2$ |
| $(1, 0)$ | $P_3/P_2$ | $Q_2/Q_1$ | $2$ |
| $(1, 1)$ | $P_4/P_3$ | $Q_4/Q_3$ | $1$ |

원소의 개수가 같은 두 인자는 그 개수가 $1$이거나 소수이므로 실제로 동형이다. 되풀이를 빼면
$$
\begin{aligned}
P^{\flat} &:\ \{e\},\ \langle r^2 \rangle,\ \langle r \rangle,\ D_6, \\
Q^{\flat} &:\ \{e\},\ \langle r^2 \rangle,\ M,\ D_6
\end{aligned}
$$
이다. 인자의 원소의 개수가 차례로 $3, 2, 2$로 모두 소수이므로 인자는 단순군이고([[simple-group|단순군]]의 (2)), 두 열은 모두 조성열이다.
:::

:::exercise[두 정규부분군의 곱과 교집합의 조성열의 길이]
$G$가 조성열이 있는 군이고 $M$과 $N$이 $G$의 정규부분군이라 하자. 조성열이 있는 군 $X$의 조성열의 길이를 $\ell(X)$로 쓴다.

1. $M$, $N$, $MN$, $M \cap N$에 조성열이 있고
   $$
   \begin{aligned}
   &\ell(MN) + \ell(M \cap N) \\
   &\quad = \ell(M) + \ell(N)
   \end{aligned}
   $$
   임을 보여라.
2. $M \ne N$이고 $\ell(M) = \ell(N) = \ell(G) - 1$이면 $MN = G$이고 $\ell(M \cap N) = \ell(G) - 2$임을 보여라.
:::

:::solution
1. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)과 [[normal-subgroup|정규부분군]]의 (5)에 의해 $MN$과 $M \cap N$은 $G$의 정규부분군이다. 따라서 [[jordan-holder-theorem|조르당–횔더 정리]]의 (3)에 의해 네 군에 모두 조성열이 있다. 같은 (3)을 군 $MN$과 그 정규부분군 $N$에, 또 군 $M$과 그 정규부분군 $M \cap N$에 쓰면
   $$
   \begin{aligned}
   \ell(MN) &= \ell(N) + \ell(MN/N), \\
   \ell(M) &= \ell(M \cap N) \\
   &\quad + \ell(M/(M \cap N))
   \end{aligned}
   $$
   이다. [[second-isomorphism-theorem|제2 동형 정리]]의 (2)에 의해 $MN/N \cong M/(M \cap N)$이고, 동형인 두 군의 조성열의 길이는 같다([[composition-series|조성열]]의 (1)). 두 등식에서 이 공통인 수를 없애면 구하는 등식을 얻는다.
2. $MN \ne M$이다. $MN = M$이라면 $N \subseteq M$이고, $N \ne M$이므로 조르당–횔더 정리의 (3)을 군 $M$에 써서 $\ell(N) < \ell(M)$을 얻는데, 이것은 가정과 어긋난다. 이제 $M$은 군 $MN$의 정규부분군이고 $M \ne MN$이므로 같은 (3)에 의해 $\ell(MN) > \ell(M) = \ell(G) - 1$이다. $MN \ne G$라면 같은 (3)에 의해 $\ell(MN) < \ell(G)$이어야 하므로 모순이다. 따라서 $MN = G$이고, 1에 의해 $\ell(M \cap N) = 2(\ell(G) - 1) - \ell(G) = \ell(G) - 2$이다.
:::

:::exercise[공통인 조성인자가 없는 두 몫군]
$G$가 조성열이 있는 군이고 $M$과 $N$이 $G$의 정규부분군이라 하자.

1. $G/M$과 $G/N$ 모두의 조성인자인 단순군이 없으면 $G = MN$임을 보여라.
2. $G$가 유한군이고 $\gcd([G : M], [G : N]) = 1$이면 $G = MN$임을 보여라.
3. 1의 가정을 빼면 $M \ne N$이어도 $G = MN$이 아닐 수 있음을 예로 보여라.
:::

:::solution
1. $MN$은 $M$과 $N$을 포함하는 $G$의 정규부분군이다. $MN \ne G$라 하자. $G/MN$의 원소는 둘 이상이고 [[jordan-holder-theorem|조르당–횔더 정리]]의 (3)에 의해 조성열이 있으므로 $G/MN$은 조성인자 $S$를 갖는다. [[third-isomorphism-theorem|제3 동형 정리]]의 (2)에 의해
   $$
   \begin{aligned}
   (G/M)/(MN/M) &\cong G/MN, \\
   (G/N)/(MN/N) &\cong G/MN
   \end{aligned}
   $$
   이다. 조르당–횔더 정리의 (4)의 (i)과 (ii)에 의해, $G/M$의 조성열에서 $S$와 동형인 인자의 개수는 $G/MN$에서의 개수 이상이므로 $1$ 이상이다. $G/N$에서도 그렇다. 따라서 $S$는 $G/M$과 $G/N$ 모두의 조성인자가 되어 가정과 어긋난다.
2. 단순군 $S$가 $G/M$과 $G/N$ 모두의 조성인자라 하자. [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (7)에 의해 유한군의 원소의 개수는 조성열의 인자들의 원소의 개수의 곱이므로, $|S|$는 $|G/M| = [G : M]$과 $|G/N| = [G : N]$을 모두 나눈다. 두 수는 서로소이므로 $|S| = 1$인데 단순군의 원소는 둘 이상이므로 모순이다. 따라서 공통인 조성인자가 없고 1에 의해 $G = MN$이다.
3. $G = (\mathbb{Z}_8, +)$, $M = \langle [2] \rangle$, $N = \langle [4] \rangle$로 둔다. $N \subseteq M$이므로 $M + N = M \ne G$이다. $G/M$과 $G/N$은 원소가 각각 $2$개, $4$개인 아벨군이고, 둘 다 $\mathbb{Z}_2$를 조성인자로 갖는다.
:::

:::exercise[부분군의 조성열이 더 긴 예]
$H = \{\sigma \in A_5 : \sigma(5) = 5\}$라 하자.

1. $H \cong A_4$임을 보여라.
2. $A_5$와 $H$의 조성열의 길이와 조성인자를 각각 구하여라.
3. $G$에 조성열이 있고 $H$가 $G$의 부분군일 때, $H$의 조성열이 $G$의 조성열보다 길 수 있고 $H$의 조성인자가 $G$의 조성인자가 아닐 수 있음을 설명하고, [[jordan-holder-theorem|조르당–횔더 정리]]의 (3)과 (4)의 어느 가정이 이 예에서 성립하지 않는지 말하여라.
:::

:::solution
1. $\sigma(5) = 5$인 $\sigma \in S_5$에 $\{1, 2, 3, 4\}$로의 제한 $\sigma'$을 대응시키는 함수는 $S_5$에서 $5$를 고정하는 부분군에서 $S_4$로의 전단사이고([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (1)의 (ii)), 합성을 지키므로 동형사상이다. $\sigma$의 궤도는 $\sigma'$의 궤도에 $\{5\}$를 더한 것이다. 따라서 원소의 개수에서 궤도의 개수를 뺀 수는 $\sigma$와 $\sigma'$에서 같고, [[sign-of-a-permutation|치환의 부호]]의 (2)에 의해 $\sigma$가 짝치환인 것은 정확히 $\sigma'$이 짝치환일 때이다. 그러므로 이 동형사상은 $H$를 $A_4$로 보낸다.
2. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$는 단순군이므로 조성열의 길이는 $1$이고([[composition-series|조성열]]의 (2)) 조성인자는 $A_5$ 자신이다.

   $H \cong A_4$이므로 $A_4$에서 구하면 된다. [[alternating-group|교대군]]의 (6)의 $V$에 대하여 $\{i\}, V, A_4$는 인자의 원소의 개수가 $4$와 $3$인 $A_4$의 부분정규열이다. $V$는 [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $S_4$의 정규부분군이므로 $A_4$에서도 정규부분군이다. 원소가 $4$개인 군과 $3$개인 군은 아벨군이므로 $A_4$는 가해군이다. $12 = 2 \cdot 2 \cdot 3$이므로 [[composition-factors-of-solvable-groups|가해군의 조성인자]]의 (3)에 의해 조성열의 길이는 $3$이고, 원소가 $2$개인 인자가 둘, $3$개인 인자가 하나이다. 곧 조성인자는 $\mathbb{Z}_2$와 $\mathbb{Z}_3$이다.
3. $G = A_5$에서 $H$의 조성열의 길이 $3$은 $G$의 것 $1$보다 크고, $H$의 조성인자 $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 원소가 $60$개인 $A_5$와 동형이 아니므로 $G$의 조성인자가 아니다. 조르당–횔더 정리의 (3)과 (4)의 (ii)는 정규부분군에 대한 진술이다. $A_5$는 단순군이고 $H \ne \{i\}$, $H \ne A_5$이므로 $H$는 $A_5$의 정규부분군이 아니다.
:::

:::exercise[두 단순군의 직곱의 조성열]
1. $S$와 $T$가 아벨군이 아닌 단순군이고 $e$, $e'$이 각각 그 항등원이라 하자. $G = S \times T$의 정규부분군은 $\{(e, e')\}$, $S \times \{e'\}$, $\{e\} \times T$, $G$의 넷뿐임을 보여라.
2. 1의 $G$의 조성열은 정확히 둘임을 보여라.
3. $p$가 소수일 때 $\mathbb{Z}_p \times \mathbb{Z}_p$의 조성열은 정확히 $p + 1$개임을 보여라.
:::

:::solution
1. 네 집합이 정규부분군이라는 것은 [[external-direct-product|두 군의 직곱]]의 (8)에서 나온다. $N$이 $G$의 정규부분군이라 하자.

   $N$에 $s \ne e$인 원소 $(s, t)$가 있다고 하자. $S$는 단순군이고 아벨군이 아니므로 정규부분군 $Z(S)$는 $\{e\}$이다. 따라서 $us \ne su$인 $u \in S$가 있다. $N$은 정규부분군이므로
   $$
   \begin{aligned}
   &(u, e')(s, t)(u, e')^{-1}(s, t)^{-1} \\
   &\quad = (usu^{-1}s^{-1}, e')
   \end{aligned}
   $$
   은 $N$의 원소이고, $usu^{-1}s^{-1} \ne e$이다. $N \cap (S \times \{e'\})$은 군 $S \times \{e'\}$의 정규부분군이고 항등원이 아닌 원소를 갖는다. $S \times \{e'\} \cong S$는 단순군이므로 이 교집합은 $S \times \{e'\}$이고, $S \times \{e'\} \subseteq N$이다. 같은 까닭으로 $N$에 $t \ne e'$인 원소 $(s, t)$가 있으면 $\{e\} \times T \subseteq N$이다.

   이제 네 경우로 나눈다. 두 가지 원소가 모두 없으면 $N = \{(e, e')\}$이다. 앞의 것만 있으면 $N$의 모든 원소의 둘째 성분이 $e'$이므로 $N = S \times \{e'\}$이고, 뒤의 것만 있으면 $N = \{e\} \times T$이다. 둘 다 있으면 $N$은 $S \times \{e'\}$과 $\{e\} \times T$를 포함하므로 $N = G$이다.
2. $L = S \times \{e'\}$이라 하자. $L \cong S$이고 $G/L \cong T$이므로 $\{(e, e')\}, L, G$는 조성열이다. 마찬가지로 $\{(e, e')\}, \{e\} \times T, G$도 조성열이고, $S$와 $T$가 원소를 둘 이상 가지므로 두 열은 다르다. [[jordan-holder-theorem|조르당–횔더 정리]]의 (1)에 의해 $G$의 모든 조성열의 길이는 $2$이다. $H_0, H_1, H_2$가 조성열이면 $H_1$은 $H_2 = G$의 정규부분군이고 되풀이가 없으므로 $\{(e, e')\}$도 $G$도 아니다. 1에 의해 $H_1$은 위의 두 부분군 가운데 하나이다. 따라서 조성열은 정확히 둘이다.
3. $A = \mathbb{Z}_p \times \mathbb{Z}_p$는 원소가 $p^2$개인 아벨군이다. [[composition-factors-of-solvable-groups|가해군의 조성인자]]의 (5)에 의해 조성열의 길이는 $2$이고, 조성열 $H_0, H_1, H_2$에서 $|H_1| = p$이다. 거꾸로 $|H_1| = p$인 부분군 $H_1$은 정규부분군이고 두 인자의 원소의 개수가 모두 $p$이므로 $\{0\}, H_1, A$는 조성열이다. 따라서 조성열의 개수는 원소가 $p$개인 부분군의 개수와 같다. $A$에서 $0$이 아닌 원소 $p^2 - 1$개의 위수는 모두 $p$이고, 그런 원소는 자신이 생성하는 부분군에만, 곧 원소가 $p$개인 부분군 정확히 하나에 속한다. 원소가 $p$개인 부분군마다 $0$이 아닌 원소가 $p - 1$개이므로 부분군은 $(p^2 - 1)/(p - 1) = p + 1$개이다.
:::

:::exercise[원소의 개수의 소인수의 개수와 조성열의 길이]
$G$가 $|G| \ge 2$인 유한군이고 $\ell$이 $G$의 조성열의 길이라 하자. $p_1, \dots, p_k$가 곱이 $|G|$인 소수의 열이라 하자.

1. $\ell \le k$이고, $\ell = k$인 것은 정확히 $G$가 가해군일 때임을 보여라.
2. $S_5$에서 $\ell$과 $k$를 구하여라.
:::

:::solution
1. $C_0, \dots, C_\ell$이 $G$의 조성열이라 하자. $1 \le j \le \ell$마다 $|C_j/C_{j-1}| \ge 2$이므로 [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 (1)에 의해 곱이 $|C_j/C_{j-1}|$인 소수의 열이 있다. 그 길이를 $t_j \ge 1$이라 하면, $t_j = 1$인 것은 정확히 $|C_j/C_{j-1}|$이 소수일 때이다. [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (7)에 의해 $|G|$는 $|C_1/C_0|, \dots, |C_\ell/C_{\ell-1}|$의 곱이므로, 이 소수의 열들을 이어 붙인 길이 $t_1 + \cdots + t_\ell$인 소수의 열의 곱은 $|G|$이다.

   이 길이가 $k$와 같음을 보인다. $(\mathbb{Z}_{|G|}, +)$는 유한 아벨군이므로 가해군이다. [[composition-factors-of-solvable-groups|가해군의 조성인자]]의 (3)의 (ii)를 이 군에 쓰면, 곱이 $|G|$인 소수의 열의 길이는 언제나 이 군의 조성열의 길이와 같다. 따라서
   $$k = t_1 + \cdots + t_\ell \ge \ell$$
   이고, 등호는 정확히 모든 $t_j$가 $1$일 때, 곧 $G$의 조성열의 모든 인자의 원소의 개수가 소수일 때 성립한다. 가해군의 조성인자의 (2)에 의해 이것은 $G$가 가해군이라는 것과 같다.
2. [[composition-series-examples|조성열의 예]]의 (3)에 의해 $S_5$의 조성열은 $\{i\}, A_5, S_5$ 하나뿐이므로 $\ell = 2$이다. $|S_5| = 120 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 5$이므로 $k = 5$이다. $\ell < k$이므로 1에 의해 $S_5$는 가해군이 아니다.
:::

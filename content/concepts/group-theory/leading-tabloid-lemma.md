---
title: 앞항 보조정리
title_en: Leading term lemma for polytabloids
aliases: [폴리타블로이드의 앞항, 폴리타블로이드의 삼각성, leading tabloid, triangularity of polytabloids, linear independence of standard polytabloids]
kind: lemma
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 준표준 타블로 T 마다 표준 타블로 하나를 식으로 정하고 그 폴리타블로이드를 영 부분군 위에서 더해 불변 벡터 하나를 만든다. 앞자리에 있는 작은 글자의 개수로 단어를 견주면 이 벡터마다 가장 앞선 항이 하나 있고, 그것으로 이 벡터들이 일차독립임을 증명한다. 따라서 슈페히트 표현 S^λ 의 불변 벡터의 공간의 차원은 코스트카 수 이상이다.
requires: [finite-set, injective-surjective-bijective, function-composition, integer-partition, young-diagram, standard-young-tableau, semistandard-young-tableau, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, symmetric-group, stabilizer-and-fixed-points, young-permutation-representation, column-sign-operator, specht-representation, representation-of-a-group, subrepresentation, function-space-on-a-finite-set, span-and-independence-over-a-field, dimension-over-a-field, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.7.1. Introduction and main result, Theorem 5.7.4 (p.335); 5.7.2. The Young last letter order, Definition 5.7.5 (pp.335–336), Proposition 5.7.7 (p.336), Lemma 5.7.9 (p.339); 5.7.3. Proof of the linear independence (pp.341–344)"
    checked: original
    note: "Theorem 5.7.4 는 표준 폴리타블로이드의 일차독립으로, (6)에서 α = (1ⁿ)인 경우이다. 출처는 임의의 칸 모양과 임의의 가환환 위에서 진술한다. Lemma 5.7.9 는 열이 표준인 타블로의 폴리타블로이드에서 자기 타블로이드가 가장 크다는 것으로 (5)의 (i)에 해당한다. 출처는 타블로이드를 전순서인 'Young last letter order'로 견주고, 이 항목은 앞자리에 있는 작은 글자의 개수로 견준다. 가장 큰 항의 계수를 보아 일차독립을 얻는 논법은 5.7.3 의 증명과 같다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "4. The dominance lemma for skew tableaux, Definition 4.1, Example 4.2 (p.11), Lemma 4.5 (p.12)"
    checked: original
    note: "행이 표준인 타블로를, y 마다 글자 y 이하가 각 행에 몇 개 있는지 적은 합성열의 지배 순서로 견준다. 이 항목의 𝗇_{k,i} 는 그 합성열의 첫 i 개의 항을 더한 것이고, y 가 내용 α 의 덩어리의 끝 자리일 때만 센다. Lemma 4.5 는 α = (1ⁿ)인 경우의 (5)의 (i)로, 열이 표준인 타블로의 폴리타블로이드에서 나머지 항이 자기 타블로이드보다 이 순서로 작다는 것이다. 다른 문헌의 증명을 따른다고 적는다. Example 4.2 는 기운 모양 (3, 2)/(1)의 행이 표준인 타블로를 이 순서로 늘어놓은 그림이고, 거기에도 서로 견줄 수 없는 두 타블로가 있다. '$\\mathsf{n}^\\alpha$로 견줄 수 없는 두 표준 타블로'는 모양 (3, 2)에서 같은 일을 본 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 분할, $\alpha = (\alpha_1, \dots, \alpha_r)$는 $n$의 합성열이다. 분할과 합성열은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$와 켤레 분할 $\lambda'$은 [[young-diagram|영 그림과 켤레 분할]], $\lambda$-타블로와 표준 타블로는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 준표준 타블로와 그 내용, 코스트카 수 $K_{\lambda, \alpha}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 단어의 집합 $X_\alpha$와 작용 $\sigma \cdot f = f \circ \sigma^{-1}$, 합 $s_k = \alpha_1 + \cdots + \alpha_k$, 단어 $b_\alpha$, 영 부분군 $S_\alpha$, 표현 $M^\lambda$와 그 기저 $e_f$, 기호 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], $\operatorname{row}_t$와 행 안정자 $R_t$, 열 안정자 $C_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 폴리타블로이드 $\mathbf{e}_t$와 슈페히트 표현 $S^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. $S_n$과 그 항등원 $e$는 [[symmetric-group|대칭군]], 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 합 $\sum_{\sigma \in S_\alpha}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다. $\rho$는 $M^\lambda$의 준동형이다. 곧 $\rho(\sigma)e_f = e_{\sigma \cdot f}$이다.

**준표준 타블로가 정하는 타블로.** $T$가 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로라 하자. $[\lambda]$의 두 칸 $c = (i, j)$, $c' = (i', j')$에 대하여, $T(c) < T(c')$이거나, $T(c) = T(c')$이고 $j < j'$일 때 $c$가 $c'$보다 **앞선다**고 하자. 칸 $c$마다
$$
\begin{aligned}
&t_T(c) \\
&\quad = |\{c' \in [\lambda] : c' \text{이 } c \text{보다 앞선다}\}| \\
&\qquad + 1
\end{aligned}
$$
로 정한다. 곧 $t_T$는 칸을 글자가 작은 것부터, 글자가 같으면 왼쪽 열부터 세어 차례를 적은 것이다.

**앞자리의 작은 글자의 개수.** $1 \le k \le r$, $1 \le i \le \ell(\lambda)$인 정수 $k$, $i$와 $f \in X_\lambda$에 대하여
$$
\begin{aligned}
\mathsf{n}^\alpha_{k,i}(f) = |\{&x \in \{1, \dots, n\} : \\
&x \le s_k,\ f(x) \le i\}|
\end{aligned}
$$
로 쓴다. 단어 $f$의 처음 $s_k$개의 글자 가운데 $i$ 이하인 것의 개수이다. $f, g \in X_\lambda$에 대하여 이 범위의 모든 $k$, $i$에서 $\mathsf{n}^\alpha_{k,i}(f) \le \mathsf{n}^\alpha_{k,i}(g)$이면 $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(g)$로, 모든 $k$, $i$에서 두 수가 같으면 $\mathsf{n}^\alpha(f) = \mathsf{n}^\alpha(g)$로 쓴다.

**준표준 타블로가 정하는 벡터.** $T$가 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로이면
$$
\mathbf{v}_T = \sum_{\sigma \in S_\alpha} \rho(\sigma)\,\mathbf{e}_{t_T} \in M^\lambda
$$
로 쓴다. (1)에 의해 $t_T$는 $\lambda$-타블로이다.

다음이 성립한다. $T$는 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로이다.

1. ($t_T$의 성질) $t_T$는 표준 $\lambda$-타블로이고 $b_\alpha \circ t_T = T$이다. 곧 칸 $c$의 글자 $T(c)$는 $t_T(c)$번째 자리에 있는 $b_\alpha$의 글자이다. 따라서 $T$는 $t_T$로 정해진다. $\alpha = (1^n)$이면 $t_T = T$이다.
2. ($S_\alpha$로 옮기기) $\sigma \in S_\alpha$이고 $f \in X_\lambda$이면 $\mathsf{n}^\alpha(\sigma \cdot f) = \mathsf{n}^\alpha(f)$이다.
3. (개수로 타블로를 되찾기) $1 \le k \le r$, $1 \le i \le \ell(\lambda)$이면 $\mathsf{n}^\alpha_{k,i}(\operatorname{row}_{t_T})$는 $T$의 처음 $i$개의 행에 있는 $k$ 이하인 글자의 개수이다. $T'$도 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로이고 $\mathsf{n}^\alpha(\operatorname{row}_{t_T}) = \mathsf{n}^\alpha(\operatorname{row}_{t_{T'}})$이면 $T = T'$이다.
4. (열 안에서 옮기면 커지지 않는다) $t = t_T$이고 $\pi \in C_t$이면 $\mathsf{n}^\alpha(\pi \cdot \operatorname{row}_t) \le \mathsf{n}^\alpha(\operatorname{row}_t)$이다. $\mathsf{n}^\alpha(\pi \cdot \operatorname{row}_t) = \mathsf{n}^\alpha(\operatorname{row}_t)$인 것은 정확히 $\pi = e$일 때이다.
5. (앞항) $t = t_T$라 하자.
   - (i) $\mathbf{e}_t$에서 $e_{\operatorname{row}_t}$의 계수는 $1$이다. $f \ne \operatorname{row}_t$이고 $\mathbf{e}_t$에서 $e_f$의 계수가 $0$이 아니면, $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(\operatorname{row}_t)$이고 $\mathsf{n}^\alpha(f) \ne \mathsf{n}^\alpha(\operatorname{row}_t)$이다.
   - (ii) $\mathbf{v}_T$에서 $e_{\operatorname{row}_t}$의 계수는 자연수 $|S_\alpha \cap R_t|$이다. $\mathbf{v}_T$에서 $e_f$의 계수가 $0$이 아니면 $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(\operatorname{row}_t)$이다.
6. (일차독립인 불변 벡터) $\mathbf{v}_T \in (S^\lambda)^{S_\alpha}$이다. $m = K_{\lambda, \alpha}$이고 $T_1, \dots, T_m$이 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로를 겹치지 않게 모두 늘어놓은 열이면, $\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$은 $\mathbb{C}$ 위에서 일차독립이다. 따라서
   $$
   \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} \ge K_{\lambda, \alpha}
   $$
   이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $\alpha = (\alpha_1, \dots, \alpha_r)$ a weak composition of $n$. Partitions, weak compositions, the Young diagram $[\lambda]$, the conjugate partition $\lambda'$, standard and semistandard tableaux, the content of a tableau and the Kostka number $K_{\lambda, \alpha}$ are as in their entries. The set of words $X_\alpha$, the action $\sigma \cdot f = f \circ \sigma^{-1}$, the sums $s_k = \alpha_1 + \cdots + \alpha_k$, the word $b_\alpha$, the Young subgroup $S_\alpha$, the representation $M^\lambda$ with its basis $e_f$, and the notation $V^H$ are as in the entry on Young subgroups; $\operatorname{row}_t$, the row stabilizer $R_t$ and the column stabilizer $C_t$ are as in the entry on column sign operators; the polytabloid $\mathbf{e}_t$ and the Specht representation $S^\lambda$ are as in the entry on Specht representations. The identity of $S_n$ is $e$, sums over $S_\alpha$ are sums over a finite set, and real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers. Let $\rho$ be the homomorphism of $M^\lambda$; that is, $\rho(\sigma)e_f = e_{\sigma \cdot f}$.

**The tableau determined by a semistandard tableau.** Let $T$ be a semistandard tableau of shape $\lambda$ and content $\alpha$. For two cells $c = (i, j)$ and $c' = (i', j')$ of $[\lambda]$, say that $c$ **precedes** $c'$ if $T(c) < T(c')$, or if $T(c) = T(c')$ and $j < j'$. For each cell $c$ put
$$
\begin{aligned}
&t_T(c) \\
&\quad = |\{c' \in [\lambda] : c' \text{ precedes } c\}| + 1.
\end{aligned}
$$
That is, $t_T$ numbers the cells starting from the smallest entries and, among equal entries, from the leftmost column.

**Numbers of small letters in the first places.** For integers $k$, $i$ with $1 \le k \le r$, $1 \le i \le \ell(\lambda)$ and for $f \in X_\lambda$ write
$$
\begin{aligned}
\mathsf{n}^\alpha_{k,i}(f) = |\{&x \in \{1, \dots, n\} : \\
&x \le s_k,\ f(x) \le i\}|.
\end{aligned}
$$
This is the number of letters at most $i$ among the first $s_k$ letters of the word $f$. For $f, g \in X_\lambda$ write $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(g)$ if $\mathsf{n}^\alpha_{k,i}(f) \le \mathsf{n}^\alpha_{k,i}(g)$ for all $k$, $i$ in this range, and $\mathsf{n}^\alpha(f) = \mathsf{n}^\alpha(g)$ if the two numbers are equal for all $k$, $i$.

**The vector determined by a semistandard tableau.** If $T$ is a semistandard tableau of shape $\lambda$ and content $\alpha$, write
$$
\mathbf{v}_T = \sum_{\sigma \in S_\alpha} \rho(\sigma)\,\mathbf{e}_{t_T} \in M^\lambda.
$$
By (1), $t_T$ is a $\lambda$-tableau.

The following hold. Let $T$ be a semistandard tableau of shape $\lambda$ and content $\alpha$.

1. (Properties of $t_T$) $t_T$ is a standard $\lambda$-tableau and $b_\alpha \circ t_T = T$. That is, the entry $T(c)$ of a cell $c$ is the letter of $b_\alpha$ in the $t_T(c)$-th place. Hence $T$ is determined by $t_T$. If $\alpha = (1^n)$, then $t_T = T$.
2. (Moving by $S_\alpha$) If $\sigma \in S_\alpha$ and $f \in X_\lambda$, then $\mathsf{n}^\alpha(\sigma \cdot f) = \mathsf{n}^\alpha(f)$.
3. (Recovering the tableau from the numbers) If $1 \le k \le r$ and $1 \le i \le \ell(\lambda)$, then $\mathsf{n}^\alpha_{k,i}(\operatorname{row}_{t_T})$ is the number of entries at most $k$ in the first $i$ rows of $T$. If $T'$ is also a semistandard tableau of shape $\lambda$ and content $\alpha$ and $\mathsf{n}^\alpha(\operatorname{row}_{t_T}) = \mathsf{n}^\alpha(\operatorname{row}_{t_{T'}})$, then $T = T'$.
4. (Moving inside columns does not increase the numbers) If $t = t_T$ and $\pi \in C_t$, then $\mathsf{n}^\alpha(\pi \cdot \operatorname{row}_t) \le \mathsf{n}^\alpha(\operatorname{row}_t)$. Equality $\mathsf{n}^\alpha(\pi \cdot \operatorname{row}_t) = \mathsf{n}^\alpha(\operatorname{row}_t)$ holds exactly when $\pi = e$.
5. (Leading term) Let $t = t_T$.
   - (i) The coefficient of $e_{\operatorname{row}_t}$ in $\mathbf{e}_t$ is $1$. If $f \ne \operatorname{row}_t$ and the coefficient of $e_f$ in $\mathbf{e}_t$ is not $0$, then $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(\operatorname{row}_t)$ and $\mathsf{n}^\alpha(f) \ne \mathsf{n}^\alpha(\operatorname{row}_t)$.
   - (ii) The coefficient of $e_{\operatorname{row}_t}$ in $\mathbf{v}_T$ is the natural number $|S_\alpha \cap R_t|$. If the coefficient of $e_f$ in $\mathbf{v}_T$ is not $0$, then $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(\operatorname{row}_t)$.
6. (Linearly independent invariant vectors) $\mathbf{v}_T \in (S^\lambda)^{S_\alpha}$. If $m = K_{\lambda, \alpha}$ and $T_1, \dots, T_m$ is a list, without repetition, of all semistandard tableaux of shape $\lambda$ and content $\alpha$, then $\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$ are linearly independent over $\mathbb{C}$. Hence
   $$
   \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} \ge K_{\lambda, \alpha}.
   $$

For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

벡터가 여럿일 때, 항들을 견주는 기준이 있어 벡터마다 "가장 앞선 항"을 하나씩 정할 수 있고 그 항들이 서로 다르면 벡터들은 일차독립입니다. 차수가 서로 다른 다항식들이 일차독립인 것과 같은 까닭입니다. 이 보조정리는 폴리타블로이드에서 그런 항을 찾습니다.

$\mathbf{e}_t$는 단어 $\operatorname{row}_t$에서 출발해 $t$의 열 안에서 자리를 바꾼 단어들을 부호를 붙여 더한 것입니다. 열에서 글자가 위에서 아래로 커지면, 작은 글자는 위쪽에, 곧 행 번호가 작은 곳에 있습니다. 열 안에서 자리를 바꾸면 작은 글자가 아래로 밀려나고, 단어의 앞자리에서 작은 행 번호가 줄어듭니다. 그 줄어드는 정도를 재는 수가 $\mathsf{n}^\alpha_{k,i}$이고, $\mathbf{e}_t$에 나타나는 단어 가운데 이 값이 가장 큰 것이 바로 $\operatorname{row}_t$입니다.

$S_\alpha$는 $b_\alpha$의 같은 글자가 있는 자리들만 서로 바꿉니다. $\mathsf{n}^\alpha_{k,i}$는 이 덩어리가 끝나는 자리 $s_k$까지만 세므로 $S_\alpha$로 옮겨도 변하지 않습니다. 그래서 $S_\alpha$ 위에서 더해도 앞항이 살아남습니다. 준표준 타블로에서 열을 따라 글자가 순증가한다는 조건은, 한 열의 글자들이 서로 다른 덩어리에 놓인다는 뜻입니다. (4)에서 등호가 $\pi = e$를 주는 것은 이 조건 덕분입니다.

## 증명

:::idea
(4)는 열마다 따로 센다. 한 열에서 작은 글자는 위쪽 몇 칸에 모여 있고, 그 칸들에 적힌 서로 다른 행 번호 가운데 $i$ 이하인 것은 $i$개를 넘을 수 없다. (6)은 개수의 합이 가장 큰 앞항의 계수를 본다.
:::

:::hint
$t = t_T$의 $j$열의 글자를 위에서부터 $x_1 < \cdots < x_h$라 하자. $\pi \in C_t$이면 $\pi \cdot \operatorname{row}_t$는 이 글자들에서 $1, \dots, h$를 한 번씩 값으로 갖는다. $x_a \le s_k$인 $a$만 볼 때 값이 $i$ 이하인 것은 몇 개까지 있을 수 있는가?
:::

:::hint
$\sum_q c_q \mathbf{v}_{T_q} = 0$이고 $0$이 아닌 $c_q$가 있다고 하자. 그런 $q$ 가운데 $\mathsf{n}^\alpha_{k,i}(\operatorname{row}_{t_{T_q}})$를 모두 더한 값이 가장 큰 것을 잡고, 그 앞항의 계수를 비교한다.
:::

:::proof
준표준 영 타블로와 코스트카 수의 항목을 "준표준 타블로 항목", 영 부분군과 순열 표현의 항목을 "영 부분군 항목"이라 줄여 쓴다. $s_0 = 0$이고 $s_r = n$이며, 영 부분군 항목의 정의에 의해 $b_\alpha(x) = k$인 것은 정확히 $s_{k-1} < x \le s_k$일 때이다. $s_0 \le s_1 \le \cdots \le s_r$이므로 $b_\alpha(x) \le k$인 것은 정확히 $x \le s_k$일 때이다.

**(1)의 증명.** 서로 다른 두 칸 $c$, $c'$ 가운데 정확히 하나가 다른 것보다 앞선다. $T(c) \ne T(c')$이면 분명하고, $T(c) = T(c')$이면 준표준 타블로 항목의 (2)의 (iii)에 의해 두 칸의 열이 다르기 때문이다. $c$가 $c'$보다 앞서고 $c'$이 $c''$보다 앞서면 $c$는 $c''$보다 앞선다. 어느 칸도 자신보다 앞서지 않는다. $c$가 $c'$보다 앞서면, $c$보다 앞선 칸은 모두 $c'$보다 앞서고 $c$ 자신도 그러하므로 $t_T(c) < t_T(c')$이다. 따라서 $t_T$는 단사이다. 칸이 $n$개이므로 $1 \le t_T(c) \le n$이고, $t_T$는 원소가 $n$개인 두 집합 사이의 단사이므로 $[\lambda]$에서 $\{1, \dots, n\}$으로 가는 전단사이다. $(i, j), (i, j+1) \in [\lambda]$이면 $T(i, j) \le T(i, j+1)$이고 $j < j + 1$이므로 $(i, j)$가 앞서고, $(i, j), (i+1, j) \in [\lambda]$이면 $T(i, j) < T(i+1, j)$이므로 $(i, j)$가 앞선다. 곧 $t_T$는 표준 타블로이다.

$T(c) = k$라 하자. 내용이 $\alpha$이므로 글자가 $k - 1$ 이하인 칸은 $s_{k-1}$개이고 모두 $c$보다 앞선다. $c$보다 앞선 칸은 글자가 $k$ 이하이고 $c$가 아니므로 많아야 $s_k - 1$개이다. 따라서 $s_{k-1} < t_T(c) \le s_k$이고 $b_\alpha(t_T(c)) = k = T(c)$이다. $\alpha = (1^n)$이면 $s_k = k$이므로 $b_\alpha(x) = x$이고 $T = t_T$이다.

**(2)의 증명.** $S_\alpha$의 정의에 의해 $b_\alpha \circ \sigma = b_\alpha$이므로, $x \le s_k$인 것은 정확히 $\sigma(x) \le s_k$일 때이다. $(\sigma \cdot f)(\sigma(x)) = f(x)$이므로 $x$를 $\sigma(x)$로 보내는 것은 $\{x : x \le s_k,\ f(x) \le i\}$에서 $\{y : y \le s_k,\ (\sigma \cdot f)(y) \le i\}$로 가는 전단사이다.

**(3)의 증명.** $x = t_T(c)$이고 $c$가 $p$행의 칸이면 $\operatorname{row}_{t_T}(x) = p$이다. (1)에 의해 $x \le s_k$인 것은 정확히 $T(c) = b_\alpha(x) \le k$일 때이다. $t_T$는 전단사이므로 첫 문장이 성립한다. $T$의 $i$행에 있는 글자 $k$의 개수를 $a_{i,k}$라 하고, $k = 0$이나 $i = 0$일 때 $\mathsf{n}^\alpha_{k,i} = 0$으로 읽으면, $1 \le i \le \ell(\lambda)$, $1 \le k \le r$에서
$$
\begin{aligned}
a_{i,k} = {}&\mathsf{n}^\alpha_{k,i}(\operatorname{row}_{t_T}) - \mathsf{n}^\alpha_{k-1,i}(\operatorname{row}_{t_T}) \\
&- \mathsf{n}^\alpha_{k,i-1}(\operatorname{row}_{t_T}) \\
&+ \mathsf{n}^\alpha_{k-1,i-1}(\operatorname{row}_{t_T})
\end{aligned}
$$
이다. 이 범위 밖의 자연수 $i$, $k$에서는 $a_{i,k} = 0$이다. 따라서 $\mathsf{n}^\alpha(\operatorname{row}_{t_T}) = \mathsf{n}^\alpha(\operatorname{row}_{t_{T'}})$이면 $T$와 $T'$의 $a_{i,k}$가 모두 같고, 준표준 타블로 항목의 (7)에 의해 $T = T'$이다.

**(4)의 증명.** $f = \pi \cdot \operatorname{row}_t$라 하자. 곧 $f(x) = \operatorname{row}_t(\pi^{-1}(x))$이다. $1 \le j \le \lambda_1$인 $j$를 잡고 $h = \lambda'_j$라 하며, $t$의 $j$열의 글자를 위에서부터 $x_1, \dots, x_h$라 하자. $\operatorname{row}_t(x_a) = a$이고, $t$가 표준 타블로이므로 $x_1 < \cdots < x_h$이다. $\pi \in C_t$이므로 $\pi$는 $\{x_1, \dots, x_h\}$를 자신으로 보내는 전단사이고, 따라서 $a$를 $f(x_a)$로 보내는 것은 $\{1, \dots, h\}$에서 자신으로 가는 전단사이다. $1 \le k \le r$에 대하여 $x_a \le s_k$인 $a$의 개수를 $m$이라 하면 그런 $a$는 $1, \dots, m$이다. $1 \le a \le m$에서 $f(x_a)$는 서로 다른 자연수이므로 이 가운데 $i$ 이하인 것은 많아야 $\min(i, m)$개이다. $f$ 대신 $\operatorname{row}_t$를 쓰면 값은 $1, \dots, m$이므로 $i$ 이하인 것은 정확히 $\min(i, m)$개이다. $\{1, \dots, n\}$의 글자는 저마다 정확히 한 열에 있으므로 이 부등식을 $j = 1, \dots, \lambda_1$에서 더하면 $\mathsf{n}^\alpha_{k,i}(f) \le \mathsf{n}^\alpha_{k,i}(\operatorname{row}_t)$이다.

모든 $k$, $i$에서 등호가 성립한다고 하자. 그러면 열마다의 부등식도 모두 등호이다. 하나라도 순부등식이면 더한 것도 순부등식이기 때문이다. $j$열과 $1 \le a \le h$를 잡고 $k = T(a, j)$라 하자. (1)에 의해 $k = b_\alpha(x_a)$이다. $T$는 열을 따라 순증가하므로 $j$열에서 $T(a', j) \le k$인 $a'$은 $1, \dots, a$이다. $T(a', j) = b_\alpha(x_{a'})$이므로 이것은 $x_{a'} \le s_k$인 $a'$과 같다. 곧 위의 $m$은 $a$이다. $i = a$로 두면($a \le h \le \ell(\lambda)$이다) $f(x_1), \dots, f(x_a)$ 가운데 $a$ 이하인 것이 $\min(a, a) = a$개이므로 $f(x_1), \dots, f(x_a)$는 모두 $a$ 이하이다. 이것이 $1 \le a \le h$인 모든 $a$에서 성립한다. 따라서 $a \ge 2$이면 $f(x_1), \dots, f(x_{a-1})$은 $a - 1$ 이하인 서로 다른 자연수 $a - 1$개, 곧 $1, \dots, a - 1$ 전부이고, $a$ 이하이면서 이들과 다른 $f(x_a)$는 $a$이다. $a = 1$이면 $f(x_1) = 1$이다. 모든 열에서 이러하므로 $f = \operatorname{row}_t$이다. 곧 $\pi \cdot \operatorname{row}_t = \operatorname{row}_t$이고, 행 안정자와 열 안정자, 열 부호 합의 (1)에 의해 $\pi \in R_t \cap C_t = \{e\}$이다. 거꾸로 $\pi = e$이면 등호가 성립한다.

**(5)의 증명.** (i) 폴리타블로이드와 슈페히트 표현의 (1)에 의해 $e_{\operatorname{row}_t}$의 계수는 $1$이고, $e_f$의 계수가 $0$이 아니면 $f = \pi \cdot \operatorname{row}_t$인 $\pi \in C_t$가 있다. $f \ne \operatorname{row}_t$이면 $\pi \ne e$이므로 (4)에서 나온다.

(ii) (i)에서 쓴 전개에 $\rho(\sigma)$를 적용해 더하면
$$
\mathbf{v}_T = \sum_{\sigma \in S_\alpha} \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, e_{\sigma \cdot (\pi \cdot \operatorname{row}_t)}
$$
이다. $e_f$의 계수가 $0$이 아니면 $f = \sigma \cdot (\pi \cdot \operatorname{row}_t)$인 $\sigma \in S_\alpha$, $\pi \in C_t$가 있고, (2)와 (4)에 의해 $\mathsf{n}^\alpha(f) = \mathsf{n}^\alpha(\pi \cdot \operatorname{row}_t) \le \mathsf{n}^\alpha(\operatorname{row}_t)$이다. $f = \operatorname{row}_t$이면 등호이므로 (4)에 의해 $\pi = e$이다. 따라서 $e_{\operatorname{row}_t}$의 계수는 $\sigma \cdot \operatorname{row}_t = \operatorname{row}_t$인 $\sigma \in S_\alpha$의 개수이고, $R_t$는 $\operatorname{row}_t$의 안정자이므로 이것은 $|S_\alpha \cap R_t|$이다. $e$가 여기에 속하므로 이 수는 자연수이다.

**(6)의 증명.** $S^\lambda$는 $S_n$-불변 부분공간이므로 $\mathbf{v}_T \in S^\lambda$이다. $\tau \in S_\alpha$이면 $\rho(\tau)\mathbf{v}_T = \sum_{\sigma \in S_\alpha} \rho(\tau\sigma)\mathbf{e}_{t_T}$이고, $\sigma$를 $\tau\sigma$로 보내는 것은 $S_\alpha$에서 자신으로 가는 전단사이므로 이것은 $\mathbf{v}_T$이다. 곧 $\mathbf{v}_T \in (S^\lambda)^{S_\alpha}$이다.

복소수 $c_1, \dots, c_m$에 대하여 $\sum_{q=1}^{m} c_q \mathbf{v}_{T_q} = 0$이고 $c_q \ne 0$인 $q$가 있다고 하자. $u_q = \operatorname{row}_{t_{T_q}}$로 쓰고, $1 \le k \le r$, $1 \le i \le \ell(\lambda)$에 걸쳐 $\mathsf{n}^\alpha_{k,i}(u_q)$를 모두 더한 정수를 $z_q$라 하자. $c_q \ne 0$인 $q$ 가운데 $z_q$가 가장 큰 것을 하나 잡아 $p$라 한다. $c_q \ne 0$이고 $\mathbf{v}_{T_q}$에서 $e_{u_p}$의 계수가 $0$이 아니라 하자. (5)의 (ii)에 의해 $\mathsf{n}^\alpha(u_p) \le \mathsf{n}^\alpha(u_q)$이다. 이 부등식 가운데 하나라도 등호가 아니면 $z_p < z_q$가 되어 $p$를 잡은 방법에 어긋나므로 $\mathsf{n}^\alpha(u_p) = \mathsf{n}^\alpha(u_q)$이고, (3)에 의해 $T_q = T_p$, 곧 $q = p$이다. 따라서 $\sum_q c_q \mathbf{v}_{T_q}$에서 $e_{u_p}$의 계수는 $c_p$에 자연수 $|S_\alpha \cap R_{t_{T_p}}|$를 곱한 것이고 $0$이 아니다. 단어의 벡터 $e_f$들은 $M^\lambda$의 기저([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4))이므로 이것은 합이 $0$이라는 것에 어긋난다. 그러므로 모든 $c_q$가 $0$이다.

$\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$은 $(S^\lambda)^{S_\alpha}$ 안의 길이가 $K_{\lambda, \alpha}$인 일차독립인 열이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 마지막 부등식이 성립한다.
:::

## 예시와 반례

:::example[모양이 $(2, 1)$이고 내용이 $(1, 2)$인 타블로]
$n = 3$, $\lambda = (2, 1)$, $\alpha = (1, 2)$라 합시다. 준표준 타블로는 하나이고, $t_T$와 함께 적으면
$$
T = \begin{array}{cc} 1 & 2 \\ 2 & \end{array}, \qquad
t_T = \begin{array}{cc} 1 & 3 \\ 2 & \end{array}
$$
입니다. 글자 $2$가 있는 두 칸 가운데 왼쪽 열의 $(2, 1)$이 앞섭니다. 단어를 글자를 이어 적어 나타내면 $\operatorname{row}_{t_T} = 121$이고 $\mathbf{e}_{t_T} = e_{121} - e_{211}$입니다. $S_\alpha = \{e, (2\ 3)\}$이므로
$$
\begin{aligned}
\mathbf{v}_T &= (e_{121} - e_{211}) + (e_{112} - e_{211}) \\
&= e_{121} + e_{112} - 2e_{211}
\end{aligned}
$$
입니다. $e_{121}$의 계수는 $1 = |S_\alpha \cap R_{t_T}|$입니다. $R_{t_T} = \{e, (1\ 3)\}$이기 때문입니다. $s_1 = 1$이므로 $\mathsf{n}^\alpha_{1,1}$은 첫 글자가 $1$이면 $1$, 아니면 $0$입니다. $121$과 $112$에서는 $1$이고 $211$에서는 $0$입니다. $e_{121}$과 $e_{112}$처럼 $S_\alpha$로 옮겨지는 단어들은 $\mathsf{n}^\alpha$가 같습니다.
:::

:::example[앞항의 계수가 $2$인 불변 벡터]
$n = 4$, $\lambda = (3, 1)$, $\alpha = (2, 2)$이면 준표준 타블로는
$$
T = \begin{array}{ccc} 1 & 1 & 2 \\ 2 & & \end{array}, \quad
t_T = \begin{array}{ccc} 1 & 2 & 4 \\ 3 & & \end{array}
$$
하나입니다. $\operatorname{row}_{t_T} = 1121$, $\mathbf{e}_{t_T} = e_{1121} - e_{2111}$이고, $S_\alpha$의 네 원소로 옮겨 더하면
$$
\begin{aligned}
\mathbf{v}_T = {}&2e_{1121} + 2e_{1112} \\
&- 2e_{2111} - 2e_{1211}
\end{aligned}
$$
입니다. $S_\alpha$에서 $\operatorname{row}_{t_T}$를 고정하는 것은 $e$와 $(1\ 2)$이므로 앞항의 계수는 $2$입니다.
:::

:::counterexample[열이 거꾸로 놓인 타블로 하나]
(4)는 $t$가 $t_T$ 꼴일 때의 말입니다. $n = 2$, $\lambda = \alpha = (1^2)$이고 $t$가 첫째 행에 $2$, 둘째 행에 $1$을 적은 타블로라 합시다. $\operatorname{row}_t = 21$이고 $\mathsf{n}^\alpha_{1,1}(21) = 0$입니다. $\pi = (1\ 2) \in C_t$이면 $\pi \cdot \operatorname{row}_t = 12$이고 $\mathsf{n}^\alpha_{1,1}(12) = 1$입니다. 열 안에서 옮겼는데 개수가 커졌습니다. 이 $t$에서는 $\mathbf{e}_t = e_{21} - e_{12}$의 앞항이 $\operatorname{row}_t$가 아니라 $12$입니다.
:::

:::counterexample[$\mathsf{n}^\alpha$로 견줄 수 없는 두 표준 타블로]
$\mathsf{n}^\alpha$의 부등식은 어느 두 단어나 견주어 주지는 않습니다. $n = 5$, $\lambda = (3, 2)$, $\alpha = (1^5)$이고
$$
\begin{array}{ccc} 1 & 2 & 5 \\ 3 & 4 & \end{array}, \qquad
\begin{array}{ccc} 1 & 3 & 4 \\ 2 & 5 & \end{array}
$$
이면 두 단어는 $11221$과 $12112$입니다. 처음 두 글자에 있는 $1$은 두 개와 한 개이지만, 처음 네 글자에 있는 $1$은 두 개와 세 개입니다. 그래서 (6)의 증명은 $\mathsf{n}^\alpha_{k,i}$를 모두 더한 수가 가장 큰 것을 잡습니다.
:::

## 확인 질문

:::check[$n = 4$, $\lambda = (2, 2)$, $\alpha = (1, 2, 1)$이면 $\mathbf{v}_T$는 몇 개이고 $\operatorname{row}_{t_T}$는 무엇인가?]
모양이 $(2, 2)$이고 $1$이 하나, $2$가 둘, $3$이 하나인 준표준 타블로는 첫째 행이 $1, 2$이고 둘째 행이 $2, 3$인 것 하나입니다. 글자 $2$가 있는 칸은 $(2, 1)$이 $(1, 2)$보다 앞서므로 $t_T$는 첫째 행이 $1, 3$이고 둘째 행이 $2, 4$입니다. 따라서 $\mathbf{v}_T$는 하나이고 $\operatorname{row}_{t_T} = 1212$입니다.
:::

:::check[$\lambda = (n)$이면 (6)의 부등식은 무엇을 말하는가?]
$K_{(n), \alpha} = 1$이고 준표준 타블로는 한 행에 글자를 작은 것부터 적은 것 하나입니다. $S^{(n)}$은 단어 $11 \cdots 1$ 하나의 $e_f$가 생성하는 $1$차원 공간이고 $S_n$이 이 벡터를 고정하므로, $\mathbf{v}_T = |S_\alpha|\,e_{11 \cdots 1}$입니다. 양쪽 모두 $1$이라 등호입니다.
:::

---
title: 테두리 띠
title_en: Rim Hooks
aliases: [영 그림의 테두리 띠, 테두리 띠와 훅 길이, rim hook, border strip, ribbon, skew hook]
kind: theorem
field: combinatorics
msc: ["05E10", "20C30"]
level: undergrad
summary: 영 그림의 칸 하나마다 그 칸의 오른쪽 아래에 있는 테두리 칸을 모아 테두리 띠를 정한다. 띠의 칸의 개수는 그 칸의 훅 길이이고, 띠를 떼면 다시 영 그림이 된다. 띠를 떼는 것은 번호 집합의 수 하나를 줄이는 것과 같아서, 무르나간–나카야마 규칙을 그림으로 읽을 수 있다.
requires: [injective-surjective-bijective, subset-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, symmetric-group, integer-partition, young-diagram, hook-lengths-in-a-row, bialternant-formula, sum-over-a-finite-set-in-an-abelian-group, specht-representation, specht-representation-examples, murnaghan-nakayama-rule]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.10. An outlook on the Murnaghan–Nakayama rule, Definition 5.17.36 과 그 뒤의 그림 (pp. 543–544), Exercise 5.17.5, Exercise 5.17.6, Exercise 5.17.7, Exercise 5.17.8, Exercise 5.17.9, Exercise 5.17.10 (p. 544), Definition 5.17.37 (p. 545)"
    checked: original
    note: "Definition 5.17.36 의 'rim hook' 은 칸을 한 줄로 늘어놓아 다음 칸이 언제나 바로 앞 칸의 위쪽이나 오른쪽 이웃이 되게 할 수 있는, 공집합이 아닌 그림이다. 어느 영 그림에서 떼어 내는지는 정의에 들어 있지 않다. 이 항목은 영 그림 하나를 정하고 그 안의 띠를 칸 하나에서 정하는 식으로 정의하고, 출처의 조건을 만족한다는 것을 (3)의 (iii)에서, 거꾸로 그 조건을 만족하는 기운 그림이 이 항목의 띠라는 것을 (4)에서 보인다. Exercise 5.17.5 는 두 좌표가 1 이상인 칸으로 된 띠가 기운 그림이라는 것이다. Exercise 5.17.8 은 (i, j) 에 j − i 를 대응시키는 함수로 띠를 판정하는 문제로 (3)의 (iii)과 이어지고, Exercise 5.17.9 는 이어져 있고 2 × 2 정사각형을 품지 않는다는 판정, Exercise 5.17.10 은 두 분할의 항 사이의 등식으로 하는 판정으로 (2)의 식에 해당한다. Exercise 5.17.6 은 영 그림 전체가 띠가 되는 경우로 '칸이 $n$개인 영 그림 전체가 테두리 띠가 되는 것은 언제인가요?'와 같다. Exercise 5.17.7 은 행과 열을 맞바꾸어도 'rim hook' 이라는 것으로 (7)의 첫 등식에 해당한다. p. 543 의 'rim hook' 이 아닌 그림에는 2 × 2 정사각형을 품은 것과 대각선으로만 닿은 칸이 있는 것이 있어 '두 영 그림의 차이가 띠가 아닌 경우'의 두 예와 같은 까닭을 보인다. Definition 5.17.37 의 'leg length' 는 칸이 있는 행의 개수에서 1 을 뺀 수로 정의되고, 이 항목의 다리 길이는 (1)에 의해 그것과 같다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "1. Introduction, Theorem 1.1 과 그 앞의 정의 (p. 1), Example 1.2 (p. 2)"
    checked: original
    note: "출처는 이어져 있고 분할 (2, 2) 를 이루는 네 칸을 품지 않는 기운 그림을 'border strip' 이라 하고, 띠가 놓인 행의 개수에서 1 을 뺀 수를 ht 로 쓴다. 이 항목의 다리 길이는 (1)에 의해 그 수이다. 이어져 있다는 것과 네 칸을 품지 않는다는 것은 이 항목에서 (3)의 (iii)과 (ii)로 나온다. Theorem 1.1 은 띠를 떼어 얻는 분할 전체에 걸친 합이고 (6)은 같은 합을 훅 길이가 r 인 칸 전체에 걸친 합으로 적은 것이다. Example 1.2 는 (4, 4, 4)에서 길이 5 인 띠 둘을 그림으로 떼며, 'λ = (4, 3, 1) 에서 길이가 4인 띠'와 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]]이다. 영 그림 $[\lambda]$, 행과 열, 켤레 분할 $\lambda'$, 칸 $c = (a, b)$의 행과 열을 맞바꾼 칸 $c^{T} = (b, a)$는 [[young-diagram|영 그림과 켤레 분할]]의 것이고, 훅 길이 $\operatorname{h}_\lambda(i, j)$는 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 것이다.

**테두리 띠.** $(i, j) \in [\lambda]$에 대하여
$$
\begin{aligned}
R_\lambda(i, j) = \{&(a, b) \in [\lambda] : \\
&a \ge i,\ b \ge j, \\
&(a + 1, b + 1) \notin [\lambda]\}
\end{aligned}
$$
로 둔다. 이런 꼴의 집합을 $\lambda$의 **테두리 띠**(rim hook, border strip)라 한다. 테두리 띠의 원소의 개수를 그 **길이**라 하고, 정수 $\lambda'_j - i$를 $R_\lambda(i, j)$의 **다리 길이**(leg length)라 한다.

다음이 성립한다. (1)–(3)에서 $(i, j) \in [\lambda]$, $R = R_\lambda(i, j)$, $k = \lambda'_j$이다. 그러면 $i \le k$이다.

1. (행마다의 모습) $R$의 칸은 모두 $i$행부터 $k$행까지에 있다. $i \le a < k$이면 $a$행에 있는 $R$의 칸은 $\lambda_{a+1} \le b \le \lambda_a$인 $(a, b)$이고, $k$행에 있는 $R$의 칸은 $j \le b \le \lambda_k$인 $(k, b)$이다. $i$행부터 $k$행까지의 행마다 $R$의 칸이 있으므로, 다리 길이는 $R$의 칸이 있는 행의 개수에서 $1$을 뺀 수이다. $R$의 길이는 $\operatorname{h}_\lambda(i, j)$이다.
2. (떼어 낸 분할) $[\lambda] - R$은 정확히 한 분할의 영 그림이다. 그 분할을 $\lambda - R$로 쓴다. $\lambda - R$는 $n - \operatorname{h}_\lambda(i, j)$의 분할이고, 그 $a$번째 항은 $i \le a < k$이면 $\lambda_{a+1} - 1$, $a = k$이면 $j - 1$, 그 밖의 $a$에서는 $\lambda_a$이다.
3. (띠의 모양) 다음이 성립한다.
   - (i) $i \le a < k$이면 $R$의 칸이 $a$행과 $a + 1$행에 모두 있는 열은 $\lambda_{a+1}$열 하나뿐이다.
   - (ii) $(a, b)$와 $(a + 1, b + 1)$이 모두 $R$에 속하는 일은 없다. 특히 $R$은 이웃한 두 행과 이웃한 두 열이 만나는 네 칸을 모두 품지 않는다.
   - (iii) $R$의 칸을 $c_1, \dots, c_h$($h = \operatorname{h}_\lambda(i, j)$)로 겹치지 않게 모두 늘어놓아, $c_1 = (k, j)$, $c_h = (i, \lambda_i)$이고 $1 \le s < h$인 모든 $s$에서 $c_{s+1}$이 $c_s$의 바로 오른쪽 칸이거나 바로 위 칸이게 할 수 있다.
4. (판정) $\nu$가 $[\nu] \subseteq [\lambda]$인 분할이고 $D = [\lambda] - [\nu]$가 공집합이 아니라 하자. $D$가 $\lambda$의 테두리 띠인 것은 정확히, $D$의 칸을 겹치지 않게 모두 늘어놓아 둘째부터의 모든 칸이 그 앞 칸의 바로 오른쪽 칸이거나 바로 위 칸이게 할 수 있을 때이다.
5. (번호 집합) $N \ge \ell(\lambda)$인 정수 $N$에 대하여 $l_a = \lambda_a + N - a$($1 \le a \le N$)이고 $M = M_N(\lambda)$는 [[bialternant-formula|번호 집합]]이라 하자. $r$는 $1 \le r \le n$인 정수이고, $E$, $t_m$, $\lambda^{\langle m \rangle}$은 이 $r$와 $N$으로 정한 [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]의 것이다. $(i, j)$에 $l_i$를 대응시키는 것은 훅 길이가 $r$인 $\lambda$의 칸 전체의 집합에서 $E$로 가는 [[injective-surjective-bijective|전단사]]이다. $m = l_i$가 $(i, j)$에 대응하면
   $$
   \begin{gathered}
   \lambda^{\langle m \rangle} = \lambda - R_\lambda(i, j), \\
   t_m = \lambda'_j - i
   \end{gathered}
   $$
   이다. 또 서로 다른 칸은 서로 다른 테두리 띠를 준다. 따라서 길이가 $r$인 $\lambda$의 테두리 띠의 개수는 훅 길이가 $r$인 칸의 개수와 같다.
6. (그림으로 적은 무르나간–나카야마 규칙) $1 \le r \le n$이고 $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$이 $\sigma \in S_n$의 궤도라 하자. $r < n$이면 $\pi \in S_{n-r}$는 $\sigma$를 $\{1, \dots, n - r\}$로 제한한 것이다. $H_r$를 훅 길이가 $r$인 $\lambda$의 칸 전체의 집합이라 하면
   $$
   \begin{aligned}
   &\chi^\lambda(\sigma) = \\
   &\quad \sum_{(i, j) \in H_r} (-1)^{\lambda'_j - i}\, \chi^{\lambda - R_\lambda(i, j)}(\pi)
   \end{aligned}
   $$
   이다. $r = n$이면 $\lambda - R_\lambda(i, j) = \emptyset$이고 $\chi^{\emptyset}(\pi)$는 $1$로 읽는다. 훅 길이가 $r$인 칸이 없으면 $\chi^\lambda(\sigma) = 0$이다.
7. (켤레) $(i, j) \in [\lambda]$이면 $R_{\lambda'}(j, i) = \{c^{T} : c \in R_\lambda(i, j)\}$이고 $\lambda' - R_{\lambda'}(j, i) = (\lambda - R_\lambda(i, j))'$이다. $R_\lambda(i, j)$와 $R_{\lambda'}(j, i)$의 다리 길이의 합은 $\operatorname{h}_\lambda(i, j) - 1$이다.

$\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]], $S_n$은 [[symmetric-group|대칭군]], $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number and $\lambda$ a partition of $n$. The Young diagram $[\lambda]$, rows and columns, the conjugate partition $\lambda'$ and the cell $c^{T} = (b, a)$ obtained from $c = (a, b)$ by exchanging row and column are those of the entry on Young diagrams, and the hook length $\operatorname{h}_\lambda(i, j)$ is that of the entry on hook lengths in a row.

**Rim hooks.** For $(i, j) \in [\lambda]$ put $R_\lambda(i, j) = \{(a, b) \in [\lambda] : a \ge i,\ b \ge j,\ (a + 1, b + 1) \notin [\lambda]\}$. A set of this form is called a rim hook (or border strip) of $\lambda$. The number of its elements is its length, and the integer $\lambda'_j - i$ is the leg length of $R_\lambda(i, j)$.

The following hold. In (1)–(3), $(i, j) \in [\lambda]$, $R = R_\lambda(i, j)$ and $k = \lambda'_j$. Then $i \le k$.

1. (Row by row) All cells of $R$ lie in rows $i$ to $k$. If $i \le a < k$, the cells of $R$ in row $a$ are the $(a, b)$ with $\lambda_{a+1} \le b \le \lambda_a$, and the cells of $R$ in row $k$ are the $(k, b)$ with $j \le b \le \lambda_k$. Each of the rows $i$ to $k$ contains a cell of $R$, so the leg length is one less than the number of rows containing a cell of $R$. The length of $R$ is $\operatorname{h}_\lambda(i, j)$.
2. (The partition left over) $[\lambda] - R$ is the Young diagram of exactly one partition. Write $\lambda - R$ for it. It is a partition of $n - \operatorname{h}_\lambda(i, j)$, and its $a$-th part is $\lambda_{a+1} - 1$ if $i \le a < k$, is $j - 1$ if $a = k$, and is $\lambda_a$ for all other $a$.
3. (Shape of the strip) The following hold.
   - (i) If $i \le a < k$, column $\lambda_{a+1}$ is the only column in which both row $a$ and row $a + 1$ have a cell of $R$.
   - (ii) $(a, b)$ and $(a + 1, b + 1)$ never both belong to $R$. In particular $R$ does not contain all four cells where two adjacent rows meet two adjacent columns.
   - (iii) The cells of $R$ can be listed without repetition as $c_1, \dots, c_h$ ($h = \operatorname{h}_\lambda(i, j)$) so that $c_1 = (k, j)$, $c_h = (i, \lambda_i)$ and, for every $s$ with $1 \le s < h$, $c_{s+1}$ is the cell immediately to the right of $c_s$ or the cell immediately above it.
4. (Criterion) Let $\nu$ be a partition with $[\nu] \subseteq [\lambda]$ and suppose $D = [\lambda] - [\nu]$ is not empty. Then $D$ is a rim hook of $\lambda$ if and only if the cells of $D$ can all be listed without repetition so that each cell from the second on is immediately to the right of, or immediately above, the preceding one.
5. (Sets of numbers) For an integer $N \ge \ell(\lambda)$ let $l_a = \lambda_a + N - a$ ($1 \le a \le N$) and let $M = M_N(\lambda)$ be the set of numbers. Let $r$ be an integer with $1 \le r \le n$, and let $E$, $t_m$, $\lambda^{\langle m \rangle}$ be those of the Murnaghan–Nakayama rule for this $r$ and $N$. Sending $(i, j)$ to $l_i$ is a bijection from the set of all cells of $\lambda$ with hook length $r$ onto $E$. If $m = l_i$ corresponds to $(i, j)$, then $\lambda^{\langle m \rangle} = \lambda - R_\lambda(i, j)$ and $t_m = \lambda'_j - i$. Moreover, different cells give different rim hooks. Hence the number of rim hooks of $\lambda$ of length $r$ equals the number of cells of hook length $r$.
6. (The Murnaghan–Nakayama rule in pictures) Let $1 \le r \le n$ and let $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$ be an orbit of $\sigma \in S_n$. If $r < n$, let $\pi \in S_{n-r}$ be the restriction of $\sigma$ to $\{1, \dots, n - r\}$. If $H_r$ is the set of all cells of $\lambda$ with hook length $r$, then $\chi^\lambda(\sigma) = \sum_{(i, j) \in H_r} (-1)^{\lambda'_j - i}\, \chi^{\lambda - R_\lambda(i, j)}(\pi)$. If $r = n$, then $\lambda - R_\lambda(i, j) = \emptyset$ and $\chi^{\emptyset}(\pi)$ is read as $1$. If no cell has hook length $r$, then $\chi^\lambda(\sigma) = 0$.
7. (Conjugation) If $(i, j) \in [\lambda]$, then $R_{\lambda'}(j, i) = \{c^{T} : c \in R_\lambda(i, j)\}$ and $\lambda' - R_{\lambda'}(j, i) = (\lambda - R_\lambda(i, j))'$. The leg lengths of $R_\lambda(i, j)$ and $R_{\lambda'}(j, i)$ add up to $\operatorname{h}_\lambda(i, j) - 1$.

$\chi^\lambda$ is that of the entry on Specht representations, $S_n$ is the symmetric group, and $(-1)^k$ is that of the entry on divisors of a prime power. For computations and inequalities of integers the proof uses (Z1) and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

영 그림의 칸 가운데 대각선 방향으로 바로 오른쪽 아래에 칸이 없는 것을 모으면, 그림의 오른쪽 아래 가장자리를 따라 이어지는 한 겹의 칸이 됩니다. 이것이 그림의 테두리입니다. 칸 $(i, j)$가 정하는 테두리 띠는 이 테두리에서 $i$행보다 위와 $j$열보다 왼쪽을 잘라 낸 부분입니다.

훅과 띠는 짝을 이룹니다. $(i, j)$에서 시작하는 훅은 오른쪽으로 $i$행의 끝까지, 아래로 $j$열의 끝까지 가는 꺾인 줄입니다. 띠는 같은 두 끝 $(i, \lambda_i)$와 $(k, j)$를 테두리를 따라 잇습니다. 두 길은 왼쪽 아래 끝에서 오른쪽 위 끝까지 오른쪽이나 위로만 한 칸씩 가므로 칸의 개수가 같습니다.

띠를 떼고 남은 그림에서 $i \le a < k$인 $a$행은, 원래의 바로 아래 행이 한 행 올라오면서 끝의 한 칸을 잃은 모습입니다. $a$행의 새 길이가 $\lambda_{a+1} - 1$이라는 식이 이것입니다. 번호 $l_a = \lambda_a + N - a$로 옮기면 $a$행의 새 번호가 바로 $l_{a+1}$입니다. 그래서 번호 집합에서는 $l_i$ 하나가 빠지고 새 수 하나가 들어온 것으로만 보입니다. 뛰어넘은 번호의 개수는 띠가 지나간 행의 개수에서 $1$을 뺀 수입니다.

## 증명

:::idea
$a$행의 칸 $(a, b)$에서 $(a + 1, b + 1) \notin [\lambda]$이라는 것은 $b \ge \lambda_{a+1}$이라는 뜻이다. 이것으로 띠를 행마다 구간으로 적으면 (1)–(3)은 구간의 끝을 보고 읽을 수 있다. 칸 $(a, b)$에 $b - a$를 대응시키면 띠의 칸들이 이어진 정수들과 하나씩 짝지어진다. (5)는 (2)의 식을 번호로 고쳐 쓰고 한 행의 훅 길이의 (4)와 맞춘 것이다.
:::

:::hint
$i \le a < k$이면 $\lambda_{a+1} \ge j$이고, $\lambda_{k+1} < j$이다. 왜 그런가?
:::

:::hint
(4)에서 늘어놓은 칸 $(a, b)$의 $b - a$는 한 걸음마다 어떻게 변하는가? $D$에 $b - a$가 같은 칸이 둘 있을 수 있는가?
:::

:::hint
(5)에서는 (2)의 항으로 $\nu_a + N - a$를 계산해 보아라.
:::

:::proof
**쓰는 사실.** 자연수 $a$, $b$에 대하여 $b \le \lambda_a$인 것과 $a \le \lambda'_b$인 것이 동치이다([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (i)). $(i, j) \in [\lambda]$이므로 $i \le \lambda'_j = k$이다. $a \le k$이면 $\lambda_a \ge j$이고, $a > k$이면 $\lambda_a \le j - 1$이다. 또 $(a, b) \in [\lambda]$일 때 $(a + 1, b + 1) \notin [\lambda]$인 것은 정확히 $\lambda_{a+1} \le b$일 때이다.

**(1)의 증명.** $(a, b) \in R$이면 $a \ge i$이고 $j \le b \le \lambda_a$이므로 $a \le k$이다. $i \le a < k$라 하자. $\lambda_{a+1} \ge j$이므로, $\lambda_{a+1} \le b \le \lambda_a$이면 $b \ge j$이고 $(a, b) \in R$이다. 거꾸로 $(a, b) \in R$이면 $\lambda_{a+1} \le b \le \lambda_a$이다. $a = k$일 때에는 $\lambda_{k+1} \le j - 1$이므로 $j \le b \le \lambda_k$인 모든 $(k, b)$가 $R$에 속하고, $k$행의 다른 칸은 속하지 않는다. $\lambda_{a+1} \le \lambda_a$이고 $j \le \lambda_k$이므로 행마다 $R$의 칸이 있다. 행의 개수는 $k - i + 1 = (\lambda'_j - i) + 1$이다. $R$의 원소의 개수는
$$
\begin{aligned}
&\sum_{a=i}^{k-1} (\lambda_a - \lambda_{a+1} + 1) \\
&\qquad + (\lambda_k - j + 1) \\
&\quad = (\lambda_i - \lambda_k) + (k - i) \\
&\qquad + (\lambda_k - j + 1) \\
&\quad = (\lambda_i - j) + (\lambda'_j - i) + 1
\end{aligned}
$$
이고, 이것은 $\operatorname{h}_\lambda(i, j)$이다.

**(2)의 증명.** $(a, b) \in [\lambda] - R$이고 $a' \le a$, $b' \le b$가 자연수라 하자. 영 그림과 켤레 분할의 (2)에 의해 $(a', b') \in [\lambda]$이다. $(a', b') \in R$이라 가정하면 $a \ge a' \ge i$이고 $b \ge b' \ge j$이다. $(a, b) \notin R$이므로 $(a + 1, b + 1) \in [\lambda]$이고, 따라서 $(a' + 1, b' + 1) \in [\lambda]$이다. 이것은 $(a', b') \in R$에 어긋난다. 그러므로 $(a', b') \in [\lambda] - R$이고, 같은 (2)에 의해 $[\lambda] - R$은 정확히 한 분할 $\nu$의 영 그림이다. 같은 항목의 (7)에 의해 $|\nu| = n - |R| = n - \operatorname{h}_\lambda(i, j)$이고, $\nu_a$는 $\lambda_a$에서 $R$의 $a$행의 칸의 개수를 뺀 것이다. (1)에 의해 $i \le a < k$이면 $\nu_a = \lambda_a - (\lambda_a - \lambda_{a+1} + 1) = \lambda_{a+1} - 1$이고, $\nu_k = \lambda_k - (\lambda_k - j + 1) = j - 1$이며, 그 밖의 행에서는 $\nu_a = \lambda_a$이다.

**(3)의 증명.** (i) $a$행에 있는 $R$의 칸의 열은 $\lambda_{a+1}$ 이상이다. $a + 1$행에 있는 $R$의 칸의 열은 $\lambda_{a+1}$ 이하이다. (1)에 의해 $(a, \lambda_{a+1})$과 $(a + 1, \lambda_{a+1})$은 모두 $R$에 속한다. 따라서 함께 나오는 열은 $\lambda_{a+1}$ 하나이다.

(ii) $(a, b) \in R$이면 $(a + 1, b + 1) \notin [\lambda]$이다.

(iii) 행을 $k$행부터 $i$행까지 거꾸로 읽고, 행마다 왼쪽에서 오른쪽으로 읽는다. 첫 칸은 $(k, j)$이고 마지막 칸은 $(i, \lambda_i)$이며 모두 $h = |R|$개이다. 같은 행 안에서는 다음 칸이 바로 오른쪽 칸이다. $a + 1$행의 마지막 칸은 $(a + 1, \lambda_{a+1})$이고 $a$행의 첫 칸은 $(a, \lambda_{a+1})$이므로($i \le a < k$), 행이 바뀔 때에는 다음 칸이 바로 위 칸이다.

**(4)의 증명.** $D$가 테두리 띠이면 (3)의 (iii)이 그런 나열을 준다. 거꾸로 $D$의 칸을 그렇게 늘어놓은 열을 $c_1, \dots, c_h$라 하자. $c = (a, b)$에 대하여 $\delta(c) = b - a$로 쓰면 $\delta(c_{s+1}) = \delta(c_s) + 1$이다. 그러므로 $D$의 서로 다른 칸에서 $\delta$의 값은 서로 다르고, 그 값 전체는 $\delta(c_1)$부터 $\delta(c_h)$까지의 정수이다. $c_1 = (k, j)$, $c_h = (i, j^{*})$로 쓴다. 열을 따라 행 번호는 커지지 않고 열 번호는 작아지지 않으므로, $D$의 모든 칸 $(a, b)$에서 $i \le a \le k$이고 $j \le b \le j^{*}$이다. 특히 $(i, j) \in [\lambda]$이다.

$(a, b) \in D$이고 $a' \ge a$, $b' \ge b$, $(a', b') \in [\lambda]$이면 $(a', b') \in D$이다. $(a', b') \in [\nu]$이면 영 그림의 판정에 의해 $(a, b) \in [\nu]$가 되기 때문이다. 이것을 세 번 쓴다.

- $(i, j^{*} + 1) \in [\lambda]$이면 이 칸은 $D$에 속하고 $\delta$의 값이 $\delta(c_h) + 1$이 되어 어긋난다. 따라서 $j^{*} = \lambda_i$이다.
- $(k + 1, j) \in [\lambda]$이면 이 칸은 $D$에 속하고 $\delta$의 값이 $\delta(c_1) - 1$이 되어 어긋난다. 따라서 $k = \lambda'_j$이다.
- $(a, b) \in D$이고 $(a + 1, b + 1) \in [\lambda]$이면 $(a + 1, b + 1) \in D$이고 두 칸에서 $\delta$의 값이 같아 어긋난다. 따라서 $D \subseteq R_\lambda(i, j)$이다.

$D$의 원소의 개수는 $\delta(c_h) - \delta(c_1) + 1 = (\lambda_i - i) - (j - \lambda'_j) + 1 = \operatorname{h}_\lambda(i, j)$이고, (1)에 의해 이것은 $R_\lambda(i, j)$의 원소의 개수이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $D = R_\lambda(i, j)$이다.

**(5)의 증명.** $n \ge 1$이므로 $N \ge \ell(\lambda) \ge 1$이고, [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (3), (4)를 그 항목의 $m$을 $N$으로 두고 쓸 수 있다. $(i, j)$가 훅 길이 $r$인 칸이면 그 항목의 (4)의 (ii)에 의해 $l_i - r \ge 0$이고 $l_i - r \notin M$이므로 $l_i \in E$이다. 거꾸로 $m \in E$이면 $m = l_i$인 $i$가 정확히 하나 있고($l_1 > \cdots > l_N$), $p = l_i - r$는 $0 \le p < l_i$이고 $p \notin M$이므로 같은 (ii)에 의해 $\operatorname{h}_\lambda(i, j) = r$인 $j$가 있다. 같은 (4)의 (i)에 의해 이 $j$는 하나뿐이다. 따라서 전단사이다.

$(i, j)$가 훅 길이 $r$인 칸이고 $m = l_i$, $k = \lambda'_j$, $\nu = \lambda - R_\lambda(i, j)$라 하자. $k \le \lambda'_1 = \ell(\lambda) \le N$이고 $\ell(\nu) \le \ell(\lambda) \le N$이다. (2)에 의해 $i \le a < k$이면
$$
\begin{aligned}
\nu_a + N - a &= \lambda_{a+1} + N - (a + 1) \\
&= l_{a+1}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\nu_k + N - k \\
&\quad = (j - 1) + N - \lambda'_j \\
&\quad = (\lambda_i + N - i) \\
&\qquad - \operatorname{h}_\lambda(i, j) \\
&\quad = m - r
\end{aligned}
$$
이다. 그 밖의 $a \le N$에서는 $\nu_a + N - a = l_a$이다. 따라서 $M_N(\nu) = (M - \{l_i\}) \cup \{m - r\}$이고 $\nu = \lambda^{\langle m \rangle}$이다. $l_i - r < l_a < l_i$인 $a$는 한 행의 훅 길이의 (4)의 (iii)에 의해 $\lambda'_j - i$개이므로 $t_m = \lambda'_j - i$이다.

(1)에 의해 $R_\lambda(i, j)$의 칸이 있는 가장 작은 행 번호는 $i$이고, $(k, j) \in R_\lambda(i, j)$이므로 가장 작은 열 번호는 $j$이다. 따라서 띠는 칸 $(i, j)$를 정하고, 서로 다른 칸은 서로 다른 띠를 준다. (1)에 의해 길이가 $r$인 띠는 훅 길이가 $r$인 칸의 띠이므로 두 개수는 같다.

**(6)의 증명.** $N = \ell(\lambda)$로 두고 무르나간–나카야마 규칙의 (1)의 합을 (5)의 전단사로 옮긴다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)). $r = n$이면 (2)에 의해 $\lambda - R_\lambda(i, j)$는 $0$의 분할이므로 $\emptyset$이다. $H_r = \emptyset$이면 빈 합이므로 $0$이다.

**(7)의 증명.** $(a, b) \in [\lambda]$인 것과 $(b, a) \in [\lambda']$인 것이 동치이므로, 정의의 조건에서 행과 열을 맞바꾸면 첫 등식을 얻는다. 그러면 $[\lambda'] - R_{\lambda'}(j, i)$는 $[\lambda] - R_\lambda(i, j)$의 칸의 행과 열을 맞바꾼 것이고, 영 그림과 켤레 분할의 (3)의 (i)에 의해 둘째 등식이 성립한다. $(\lambda')' = \lambda$이므로 $R_{\lambda'}(j, i)$의 다리 길이는 $\lambda_i - j$이고, $(\lambda'_j - i) + (\lambda_i - j) = \operatorname{h}_\lambda(i, j) - 1$이다.
:::

## 예시와 반례

:::example[λ = (4, 3, 1) 에서 길이가 4인 띠]
$\lambda = (4, 3, 1)$이면 $\lambda' = (3, 2, 2, 1)$이고, 칸마다 훅 길이를 적으면 다음과 같습니다.
$$
\begin{array}{|c|c|c|c|}
\hline
6 & 4 & 3 & 1 \\ \hline
4 & 2 & 1 & \\ \hline
1 & & & \\ \hline
\end{array}
$$
훅 길이가 $4$인 칸은 $(1, 2)$와 $(2, 1)$ 둘입니다. 두 칸이 정하는 띠의 칸을 $\bullet$로, 나머지 칸을 $\circ$로 적으면 왼쪽이 $R_\lambda(1, 2)$, 오른쪽이 $R_\lambda(2, 1)$입니다.
$$
\begin{array}{cccc}
\circ & \circ & \bullet & \bullet \\
\circ & \bullet & \bullet & \\
\circ & & &
\end{array}
\qquad
\begin{array}{cccc}
\circ & \circ & \circ & \circ \\
\bullet & \bullet & \bullet & \\
\bullet & & &
\end{array}
$$
떼고 남은 분할은 $(2, 1, 1)$과 $(4)$이고, 다리 길이는 $2 - 1 = 1$과 $3 - 2 = 1$입니다. 그러므로 $\sigma \in S_8$이 (6)의 조건을 $r = 4$로 만족하면
$$
\chi^{(4,3,1)}(\sigma) = -\chi^{(2,1,1)}(\pi) - \chi^{(4)}(\pi)
$$
입니다. $\pi$가 항등원이면 $-3 - 1 = -4$이고, $\pi$가 길이 $4$인 순환치환이면 $\chi^{(2,1,1)}(\pi) = 1$이므로 $-1 - 1 = -2$입니다. $S_4$의 값은 [[specht-representation-examples|슈페히트 표현의 예]]의 (5)에서 읽었습니다.
:::

:::example[띠가 하나의 행이나 열에 있을 때]
$\lambda = (n)$이면 $\lambda'_j = 1$이고 $R_\lambda(1, j)$는 $j$열부터 $n$열까지의 칸입니다. 다리 길이는 $0$입니다. $\lambda = (1^n)$이면 $R_\lambda(i, 1)$은 $i$행부터 $n$행까지의 칸이고 길이는 $n - i + 1$, 다리 길이는 $n - i$입니다. 길이가 $r$인 띠는 두 경우 모두 하나이고, (6)은 각각
$$
\begin{aligned}
\chi^{(n)}(\sigma) &= \chi^{(n-r)}(\pi), \\
\chi^{(1^n)}(\sigma) &= (-1)^{r-1} \chi^{(1^{n-r})}(\pi)
\end{aligned}
$$
이 됩니다($r < n$). 둘째 식의 $(-1)^{r-1}$은 길이 $r$인 순환치환의 부호입니다.
:::

:::counterexample[훅과 띠는 칸의 개수는 같아도 같은 집합이 아닐 수 있다]
$\lambda = (2, 2)$에서 $(1, 1)$의 훅은 $\{(1, 1), (1, 2), (2, 1)\}$이고, $R_\lambda(1, 1)$은 $\{(1, 2), (2, 1), (2, 2)\}$입니다. 둘 다 원소가 셋입니다. 훅을 떼면 $(2, 2)$ 하나가 남아 영 그림이 아니고, 띠를 떼면 $(1, 1)$이 남아 $[(1)]$이 됩니다.
:::

:::counterexample[두 영 그림의 차이가 띠가 아닌 경우]
$[(2, 2)] - [\emptyset]$은 네 칸이 정사각형을 이루므로 (3)의 (ii)에 의해 띠가 아닙니다. 실제로 $(2, 2)$의 훅 길이는 $3, 2, 2, 1$이고 $4$는 없습니다. $[(2, 1)] - [(1)] = \{(1, 2), (2, 1)\}$은 두 칸이 서로 오른쪽 이웃도 위 이웃도 아니므로 (4)에 의해 띠가 아닙니다. $(2, 1)$의 훅 길이는 $3, 1, 1$이고 $2$는 없습니다. 그러므로 (6)에서 $(2,1)$과 $r = 2$의 합은 빈 합입니다.
:::

## 확인 질문

:::check[길이가 1인 테두리 띠는 무엇인가요?]
떼어 낼 수 있는 칸 하나로 이루어진 집합입니다. 훅 길이가 $1$인 칸 $(i, j)$는 떼어 낼 수 있는 칸이고(한 행의 훅 길이의 (2)의 (ii)), 이때 $\lambda_i = j$, $\lambda'_j = i$이므로 $R_\lambda(i, j) = \{(i, j)\}$입니다. 다리 길이는 $0$입니다.
:::

:::check[칸이 $n$개인 영 그림 전체가 테두리 띠가 되는 것은 언제인가요?]
$\lambda$가 훅 모양 분할 $(n - k, 1^k)$일 때입니다. 전체가 띠이면 그 길이는 $n$이므로 훅 길이가 $n$인 칸이 있고, 한 행의 훅 길이의 (2)의 (iv)에 의해 $\lambda$는 훅 모양이며 그 칸은 $(1, 1)$입니다. 거꾸로 훅 모양이면 $R_\lambda(1, 1)$의 길이가 $n$이므로 전체입니다. 이 경우에는 $(1, 1)$의 훅과 띠가 같은 집합입니다.
:::

:::check[자기켤레 분할 $(3, 2, 1)$에서 $(1, 1)$이 정하는 띠와 다리 길이는 무엇인가요?]
$(a + 1, b + 1) \notin [\lambda]$인 칸은 $(1, 1)$을 뺀 다섯 칸이고, 이것이 $R_\lambda(1, 1)$입니다. 훅 길이 $3 + 3 - 1 = 5$와 맞습니다. 다리 길이는 $3 - 1 = 2$입니다. $\lambda' = \lambda$이므로 (7)에 의해 다리 길이의 두 배가 $5 - 1$이어야 하고, 실제로 그렇습니다. 떼고 남은 분할은 $(1)$입니다.
:::

:::check[$(3, 2, 1)$에서 길이가 2인 띠를 뗄 수 있나요?]
없습니다. 훅 길이가 $1$행에서 $5, 3, 1$, $2$행에서 $3, 1$, $3$행에서 $1$로 모두 홀수이기 때문입니다. 따라서 원소가 둘인 궤도를 갖는 $S_6$의 치환에서 $\chi^{(3,2,1)}$의 값은 $0$입니다.
:::

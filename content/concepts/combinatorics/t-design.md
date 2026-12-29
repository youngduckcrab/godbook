---
title: t-설계와 슈타이너계
title_en: t-Designs and Steiner Systems
aliases: [t-설계, "t-(v, k, λ) 설계", 슈타이너계, t-design, Steiner system, Steiner t-design]
kind: definition
field: combinatorics
msc: ["05B05", "05B07"]
level: undergrad
summary: 서로 다른 t개의 점을 고를 때마다 그 점을 모두 담은 블록의 개수가 언제나 λ인 구조가 t-(v, k, λ) 설계이다. t개보다 적은 점을 담은 블록의 개수도 일정하고, λ = 1인 것을 슈타이너계 S(t, k, v)라 한다.
proof: full
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, binomial-coefficient, number-of-subsets-of-given-size, double-counting, finite-projective-plane, block-design, fisher-inequality, complementary-design]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Definition 1.2, p.5; p.6; Lemma 1.1, p.10; Lemma 1.2, 1.3, Theorem 1.3, p.11; Example 1.7, p.9"
    checked: original
    note: "Definition 1.2 는 t ≤ k ≤ v 인 양의 정수에 대하여 정하고 되풀이되는 블록을 허용하지 않으며, t < k < v 이면 non-trivial 이라 한다. 이 항목은 k < v 를 정의에 넣고 t = k 는 허용한다. Lemma 1.1 이 (2)의 식이고 두 가지로 세기로 얻는다는 말만 있다. Lemma 1.3 은 (2)에서 나오는 나눗셈의 조건이다. p.6 은 한 점을 담은 블록에서 그 점을 뺀 (t − 1)-(v − 1, k − 1, λ) 설계를 그 점에서의 derived design 이라 하고, λ = 1 인 것을 Steiner t-design 또는 Steiner system 이라 한다. Theorem 1.3 은 (2)의 (iv)의 b ≥ v 이다. Lemma 1.2 의 (b)는 (2)의 (i)에서 s = 0 인 경우이다. p.9 의 Example 1.7 은 2-(9, 3, 1) 설계를 한 점씩 늘려 가는 첫 단계로 3-(10, 4, 1) 설계를 적는다. 슈타이너계 S(3, 4, 10)을 묻는 확인 질문은 같은 두 설계를 거꾸로 잇는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절, p.189–190; Proposition 18.5, 18.6, p.192; p.194; 18.3절, p.195; 18.5절 Problems, 151, p.200"
    checked: original
    note: "Proposition 18.5 가 (3)이다. Proposition 18.6 은 (2)의 수가 정수라는 것이고, 블록과 t-부분집합 사이의 이분그래프의 변을 세고 (3)을 되풀이하는 방법으로 증명한다. 이 항목은 s개의 점을 고정하고 한 번에 센다. p.190 은 λ = 1 인 설계를 S(t, k, n)으로 쓰고 t = k − 1 인 것을 Steiner system 이라 부르는데, p.194 는 S(2, k, n)도 Steiner system 이라 부른다. 이 항목은 모든 t 에 이 이름을 쓴다. 문제 151 은 t-설계가 더 작은 i 에서 i-설계라는 것을 지표의 식과 함께 묻고, (2)의 (i)과 (iii)에 해당한다. p.195 는 사영평면이 S(2, k + 1, k² + k + 1)이라고 적는다."
  - ref: afp-design-theory
    loc: "locale t_design, Block_Designs.thy:397; locale steiner_system, Block_Designs.thy:460; block_multiplicity, Block_Designs.thy:465. bibdI, BIBD.thy:124"
    checked: original
    note: "t_design 은 k < v 와 t ≤ k 를 가정하고 블록의 모임을 중복집합으로 둔다. 이 항목의 가정과 같다. bibdI 가 (1)의 t = 2 인 경우이고, block_multiplicity 가 (5)에서 블록이 서로 다르다는 부분이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, t-design 의 정의, p.30; Lemma 2.1.1, p.31; Lemma 2.1.2 와 Example 2.1.2, p.32"
    checked: original
    note: "Lemma 2.1.2 가 (2)의 (i)이고, 고른 i개의 점을 담은 t-부분집합과 블록의 쌍을 두 가지로 세는 증명도 이 항목과 같다. i = 0 이면 블록의 개수, i = 1 이면 한 점을 담은 블록의 개수라고 적는다. Example 2.1.2 는 이 수들이 정수라는 조건으로 3-(v, 6, 1) 설계의 v 를 좁히는데, 슈타이너계 S(4, 5, 13)을 묻는 확인 질문과 같은 방법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합 $T$로 첨수가 붙은 $X$의 부분집합의 족과 $2$-$(v, k, \lambda)$ 설계는 [[block-design|블록 설계]]의 것이고, $\mathscr{P}_s(X)$는 원소가 $s$개인 $X$의 부분집합 전체의 집합이며([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]), $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. 이 항목에서 글자 $t$는 정수로 쓰고, 첨수는 $j \in T$로 쓴다.

**$t$-설계.** $t$, $v$, $k$, $\lambda$가 $1 \le t \le k < v$이고 $\lambda \ge 1$인 정수라 하자. $X$와 $T$가 유한집합이고 $(B_j)_{j \in T}$가 $X$의 부분집합의 족이라 하자. $(X, (B_j)_{j \in T})$가 다음 세 조건을 만족할 때 **$t$-$(v, k, \lambda)$ 설계** 또는 **$t$-설계**($t$-design)라 한다.

- (i) $|X| = v$이다.
- (ii) 모든 $j \in T$에서 $|B_j| = k$이다.
- (iii) 모든 $S \in \mathscr{P}_t(X)$에 대하여, $S \subseteq B_j$인 $j \in T$가 정확히 $\lambda$개 있다.

점, 블록, 블록의 개수 $b = |T|$, "블록이 서로 다르다"는 블록 설계에서와 같은 뜻으로 쓴다. $\mathcal{L} \subseteq \mathscr{P}(X)$일 때 $(X, \mathcal{L})$이 $t$-$(v, k, \lambda)$ 설계라는 것은 $T = \mathcal{L}$이고 $L$에서의 값이 $L$인 족 $(L)_{L \in \mathcal{L}}$이 그렇다는 뜻이다.

**슈타이너계.** $t$-$(v, k, 1)$ 설계를 **슈타이너계**(Steiner system) $S(t, k, v)$라 한다.

$(X, (B_j)_{j \in T})$가 $t$-$(v, k, \lambda)$ 설계라 하자. 다음이 성립한다.

1. ($t = 2$인 경우) $1 \le 2 \le k < v$는 $v > k \ge 2$와 같은 조건이고, 이 항목에서 $t = 2$로 둔 $2$-$(v, k, \lambda)$ 설계는 블록 설계의 $2$-$(v, k, \lambda)$ 설계와 같은 것이다.
2. (더 적은 점을 담은 블록) $0 \le s \le t$인 정수 $s$마다 정수 $\lambda_s$가 있어, 모든 $S \in \mathscr{P}_s(X)$에 대하여 $S \subseteq B_j$인 $j \in T$가 정확히 $\lambda_s$개이다. 이 수들에 대하여 다음이 성립한다.
   - (i) $C(k - s, t - s)\,\lambda_s = \lambda\,C(v - s, t - s)$이다. 특히 $C(k - s, t - s)$는 $\lambda\,C(v - s, t - s)$를 나눈다.
   - (ii) $\lambda_t = \lambda$이고 $\lambda_0 = b$이며, $0 \le s < t$이면 $(k - s)\lambda_s = (v - s)\lambda_{s+1}$이다. 따라서 $b = \lambda_0 > \lambda_1 > \cdots > \lambda_t = \lambda \ge 1$이다.
   - (iii) $1 \le s \le t$이면 $(X, (B_j)_{j \in T})$는 $s$-$(v, k, \lambda_s)$ 설계이다.
   - (iv) $t \ge 2$이면 $2$-$(v, k, \lambda_2)$ 설계이고, 한 점을 담은 블록의 개수는 $r = \lambda_1$이며, $b \ge v$이다.
3. (한 점을 뺀 설계) $t \ge 2$이고 $x \in X$이면, $T_x = \{j \in T : x \in B_j\}$에 대하여 $(X - \{x\}, (B_j - \{x\})_{j \in T_x})$는 $(t - 1)$-$(v - 1, k - 1, \lambda)$ 설계이고 블록이 $\lambda_1$개이다.
4. (여집합) $v - k \ge t$이면 $(X, (X - B_j)_{j \in T})$는 $t$-$(v, v - k, \lambda')$ 설계이고, $\lambda'$은 $C(k, t)\,\lambda' = \lambda\,C(v - k, t)$로 정해진다. $t = 2$이면 이것은 [[complementary-design|여설계]]이고 $\lambda' = b - 2r + \lambda$이다.
5. (슈타이너계) $\lambda = 1$이고 $i, j \in T$, $i \ne j$이면 $|B_i \cap B_j| \le t - 1$이고, 특히 블록이 서로 다르다. $n \ge 2$가 정수이고 $\mathcal{L} \subseteq \mathscr{P}(X)$일 때, $(X, \mathcal{L})$이 [[finite-projective-plane|위수 n인 유한 사영평면]]인 것은 정확히 슈타이너계 $S(2, n + 1, n^2 + n + 1)$일 때이다.
:::

:::english
In this item the letter $t$ denotes an integer, and indices are written $j \in T$. $\mathscr{P}_s(X)$ is the set of all subsets of $X$ with $s$ elements, and $C(n, k)$ is the binomial coefficient.

**$t$-design.** Let $t$, $v$, $k$, $\lambda$ be integers with $1 \le t \le k < v$ and $\lambda \ge 1$. Let $X$ and $T$ be finite sets and let $(B_j)_{j \in T}$ be a family of subsets of $X$. The pair $(X, (B_j)_{j \in T})$ is called a **$t$-$(v, k, \lambda)$ design** or a **$t$-design** if the following three conditions hold.

- (i) $|X| = v$.
- (ii) $|B_j| = k$ for every $j \in T$.
- (iii) For every $S \in \mathscr{P}_t(X)$ there are exactly $\lambda$ indices $j \in T$ with $S \subseteq B_j$.

Points, blocks, the number of blocks $b = |T|$ and "the blocks are distinct" have the same meaning as for block designs. For $\mathcal{L} \subseteq \mathscr{P}(X)$, we say that $(X, \mathcal{L})$ is a $t$-$(v, k, \lambda)$ design if the family $(L)_{L \in \mathcal{L}}$ with $T = \mathcal{L}$ and value $L$ at $L$ gives one.

**Steiner system.** A $t$-$(v, k, 1)$ design is called a **Steiner system** $S(t, k, v)$.

Let $(X, (B_j)_{j \in T})$ be a $t$-$(v, k, \lambda)$ design. The following hold.

1. (The case $t = 2$) $1 \le 2 \le k < v$ is the same condition as $v > k \ge 2$, and a $2$-$(v, k, \lambda)$ design in the sense of this item with $t = 2$ is the same thing as a $2$-$(v, k, \lambda)$ design in the sense of block designs.
2. (Blocks containing fewer points) For each integer $s$ with $0 \le s \le t$ there is an integer $\lambda_s$ such that for every $S \in \mathscr{P}_s(X)$ there are exactly $\lambda_s$ indices $j \in T$ with $S \subseteq B_j$. These numbers satisfy the following.
   - (i) $C(k - s, t - s)\,\lambda_s = \lambda\,C(v - s, t - s)$. In particular $C(k - s, t - s)$ divides $\lambda\,C(v - s, t - s)$.
   - (ii) $\lambda_t = \lambda$, $\lambda_0 = b$, and $(k - s)\lambda_s = (v - s)\lambda_{s+1}$ for $0 \le s < t$. Hence $b = \lambda_0 > \lambda_1 > \cdots > \lambda_t = \lambda \ge 1$.
   - (iii) If $1 \le s \le t$, then $(X, (B_j)_{j \in T})$ is an $s$-$(v, k, \lambda_s)$ design.
   - (iv) If $t \ge 2$, then it is a $2$-$(v, k, \lambda_2)$ design, the number of blocks containing a point is $r = \lambda_1$, and $b \ge v$.
3. (Removing a point) If $t \ge 2$ and $x \in X$, then with $T_x = \{j \in T : x \in B_j\}$ the pair $(X - \{x\}, (B_j - \{x\})_{j \in T_x})$ is a $(t - 1)$-$(v - 1, k - 1, \lambda)$ design with $\lambda_1$ blocks.
4. (Complements) If $v - k \ge t$, then $(X, (X - B_j)_{j \in T})$ is a $t$-$(v, v - k, \lambda')$ design, where $\lambda'$ is determined by $C(k, t)\,\lambda' = \lambda\,C(v - k, t)$. For $t = 2$ this is the complementary design and $\lambda' = b - 2r + \lambda$.
5. (Steiner systems) If $\lambda = 1$ and $i, j \in T$, $i \ne j$, then $|B_i \cap B_j| \le t - 1$, and in particular the blocks are distinct. If $n \ge 2$ is an integer and $\mathcal{L} \subseteq \mathscr{P}(X)$, then $(X, \mathcal{L})$ is a finite projective plane of order $n$ if and only if it is a Steiner system $S(2, n + 1, n^2 + n + 1)$.
:::

## 직관

블록 설계에서는 두 점을 고를 때마다 함께 든 블록의 수가 같았습니다. 두 점 대신 $t$개의 점을 고르는 것이 $t$-설계입니다. 복권으로 생각해 보면, 번호가 $v$개 있고 복권 한 장에 번호가 $k$개 적혀 있습니다. 당첨 번호 $t$개가 무엇이든 그 번호를 모두 담은 복권이 정확히 한 장이 되게 복권을 사 두었다면, 그 복권들이 슈타이너계입니다. 번호가 점이고 복권이 블록입니다.

조건은 $t$가 클수록 강합니다. (2)는 $t$개의 점에 대해 고르면 더 적은 점에 대해서도 저절로 고르다는 것입니다. 점 $s$개를 고정하고, 거기에 점을 더해 $t$개로 만드는 방법과 블록의 짝을 두 가지로 셉니다. $s = 1$이면 한 점을 담은 블록의 개수이고, $s = 0$이면 아무것도 고정하지 않으므로 블록 전체의 개수입니다. 그래서 $r$와 $b$에 관한 등식이 모두 한 식의 특별한 경우가 됩니다.

(3)과 (4)는 있는 설계에서 새 설계를 얻는 방법입니다. 한 점을 고르고 그 점을 담은 블록만 남긴 뒤 그 점을 지우면 $t$가 하나 작은 설계가 되고, $\lambda$는 그대로입니다. 그래서 $t \ge 2$인 슈타이너계 $S(t, k, v)$가 있다면 $S(t - 1, k - 1, v - 1)$도 있어야 합니다.

## 증명

:::idea
$s$개의 점의 집합 $S$를 고정하고, $S \subseteq U \subseteq B_j$이고 $|U| = t$인 쌍 $(U, j)$를 두 가지로 센다. 여집합에 관한 (4)는 어떤 점들은 담고 어떤 점들은 피하는 블록의 개수를, 피하는 점의 수에 관한 귀납법으로 센다.
:::

:::hint
$S \subseteq B_j$일 때 $S \subseteq U \subseteq B_j$이고 $|U| = t$인 $U$는 $U - S$로 정해집니다. $U - S$는 $B_j - S$의 원소가 몇 개인 부분집합입니까?
:::

:::hint
(4)에서는 $P$를 담고 $Q$를 피하는 블록을 생각하세요. $Q$에 점 $y$를 더하면, 세던 블록 가운데 $y$를 담은 것이 빠집니다.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. $0 \le m \le n$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, m) \ge 1$이고, [[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (1)에 의해 원소가 $n$개인 집합의 원소가 $m$개인 부분집합은 $C(n, m)$개이다. 이것을 (가)라 하자.

**(1)의 증명.** $1 \le 2$는 언제나 성립하므로 두 조건은 모두 $2 \le k < v$라는 뜻이다. $\mathscr{P}_2(X)$의 원소는 서로 다른 $x, y \in X$로 $\{x, y\}$로 쓴 것이고, $\{x, y\} \subseteq B_j$는 $x \in B_j$이고 $y \in B_j$라는 것이므로 두 정의의 (iii)이 같다. (i)과 (ii)도 같다.

**(2)의 증명.** $S \in \mathscr{P}_s(X)$라 하자. $E = \{U \in \mathscr{P}_t(X) : S \subseteq U\}$, $T_S = \{j \in T : S \subseteq B_j\}$로 두고
$$
R = \{(U, j) \in E \times T_S : U \subseteq B_j\}
$$
라 하자. $U \in E$이면 $U \subseteq B_j$인 $j$는 모두 $T_S$에 들고, $t$-설계의 조건 (iii)에 의해 $\lambda$개이다. $j \in T_S$이면 $S \subseteq U \subseteq B_j$이고 $|U| = t$인 $U$에 $U - S$를 대응시키는 함수는, 원소가 $k - s$개인 집합 $B_j - S$의 원소가 $t - s$개인 부분집합 전체로의 전단사이다. 역은 $W$에 $S \cup W$를 대응시키는 함수이다. 따라서 (가)에 의해 그런 $U$는 $C(k - s, t - s)$개이다. $B_j$ 대신 $X$를 쓰면 같은 까닭으로 $|E| = C(v - s, t - s)$이다. [[double-counting|두 가지로 세기]]의 (5)에 의해
$$
\begin{aligned}
&C(v - s, t - s)\,\lambda \\
&\quad = |T_S|\,C(k - s, t - s)
\end{aligned}
$$
이다. $C(k - s, t - s) \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]의 2에 의해 $|T_S|$는 $S$에 따라 달라지지 않는다. $s \le v$이어서 $\mathscr{P}_s(X)$가 공집합이 아니므로 이 수를 $\lambda_s$라 하면 (i)을 얻는다.

(ii) $s = t$이면 $t$-설계의 조건 (iii)에 의해 $\lambda_t = \lambda$이고, $s = 0$이면 $S = \emptyset$이고 모든 $j$에서 $\emptyset \subseteq B_j$이므로 $\lambda_0 = b$이다. $0 \le s < t$라 하고 $S \in \mathscr{P}_s(X)$를 잡자. $\{(y, j) \in (X - S) \times T_S : y \in B_j\}$에서 $y$마다 $j$는 $S \cup \{y\} \subseteq B_j$인 것이므로 $\lambda_{s+1}$개이고, $j$마다 $y$는 $B_j - S$의 원소이므로 $k - s$개이다. 두 가지로 세기의 (5)에 의해 $(v - s)\lambda_{s+1} = \lambda_s(k - s)$이다. (i)의 오른쪽이 양수이므로 모든 $\lambda_s$는 $1$ 이상이다. $v - s > k - s > 0$이므로 $\lambda_s(k - s) > \lambda_{s+1}(k - s)$이고 $\lambda_s > \lambda_{s+1}$이다.

(iii) $1 \le s \le t \le k < v$이고 $\lambda_s \ge 1$이므로 $\lambda_s$를 정한 문장이 $s$-설계의 정의이다.

(iv) $s = 2$로 둔 (iii)과 (1)에 의해 블록 설계의 뜻에서 $2$-$(v, k, \lambda_2)$ 설계이다. 한 점을 담은 블록의 개수는 $\lambda_1$이고, [[fisher-inequality|피셔 부등식]]의 (2)에 의해 $b \ge v$이다.

**(3)의 증명.** $1 \le t - 1 \le k - 1 < v - 1$이고 $|X - \{x\}| = v - 1$이다. $j \in T_x$이면 $B_j - \{x\}$는 원소가 $k - 1$개이다. $S$가 원소가 $t - 1$개인 $X - \{x\}$의 부분집합이라 하자. $j \in T_x$이고 $S \subseteq B_j - \{x\}$인 것은 $S \cup \{x\} \subseteq B_j$라는 것과 같고, $S \cup \{x\}$는 원소가 $t$개이므로 그런 $j$는 $\lambda$개이다. $|T_x| = \lambda_1$이다.

**(4)의 증명.** $p, q \ge 0$이 $p + q \le t$인 정수이고 $P$, $Q$가 원소가 각각 $p$개, $q$개인 서로소인 $X$의 부분집합일 때, $P \subseteq B_j$이고 $Q \cap B_j = \emptyset$인 $j \in T$의 개수가 $p$와 $q$만으로 정해진다는 것을 $q$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이자. $q = 0$이면 (2)에 의해 $\lambda_p$이다. $q$에서 성립한다고 하고 $p + q + 1 \le t$이며 $|Q| = q + 1$이라 하자. $y \in Q$를 하나 잡고 $Q' = Q - \{y\}$로 두자. $P$를 담고 $Q$를 피하는 블록의 첨수는, $P$를 담고 $Q'$을 피하는 블록의 첨수에서 $P \cup \{y\}$를 담고 $Q'$을 피하는 것을 뺀 것이다. 뒤의 두 개수는 귀납 가정에 의해 $(p, q)$와 $(p + 1, q)$만으로 정해지므로 그 차도 $p$와 $q + 1$만으로 정해진다.

$p = 0$, $q = t$로 두면, $S \in \mathscr{P}_t(X)$에 대하여 $S \subseteq X - B_j$인 $j$의 개수는 $S$에 따라 달라지지 않는다. 이 수를 $\lambda'$이라 하자. $\{(S, j) \in \mathscr{P}_t(X) \times T : S \subseteq X - B_j\}$에서 $S$마다 $j$가 $\lambda'$개, $j$마다 $S$가 (가)에 의해 $C(v - k, t)$개이므로 두 가지로 세기의 (5)에 의해
$$
C(v, t)\,\lambda' = b\,C(v - k, t)
$$
이다. 양쪽에 $C(k, t)$를 곱하고 $s = 0$으로 둔 (2)의 (i), 곧 $C(k, t)\,b = \lambda\,C(v, t)$를 쓰면
$$
\begin{aligned}
&C(v, t)\,C(k, t)\,\lambda' \\
&\quad = \lambda\,C(v, t)\,C(v - k, t)
\end{aligned}
$$
이고, $C(v, t) \ne 0$이므로 $C(k, t)\,\lambda' = \lambda\,C(v - k, t)$이다. $t \le v - k$이므로 오른쪽은 양수이고 $\lambda' \ge 1$이다. $C(k, t) \ne 0$이므로 이 식이 $\lambda'$을 정한다. $1 \le t \le v - k < v$이고 $|X - B_j| = v - k$이므로 $t$-$(v, v - k, \lambda')$ 설계이다. $t = 2$이면 (1)에 의해 여설계의 (3)의 것과 같은 설계이고 $\lambda' = b - 2r + \lambda$이다.

**(5)의 증명.** $|B_i \cap B_j| \ge t$이면 (가)에 의해 $B_i \cap B_j$에 포함되는 $S \in \mathscr{P}_t(X)$가 있고, $S$를 담은 블록의 첨수가 $i$, $j$로 둘 이상이어서 $\lambda = 1$에 어긋난다. $B_i = B_j$이면 $|B_i \cap B_j| = k \ge t$이므로 $i \ne j$일 때 $B_i \ne B_j$이다. 둘째 문장은 (1)과 [[block-design|블록 설계]]의 (8)의 (i)이다.
:::

## 예시와 반례

:::example[다섯 점에서 네 점씩 고른 블록]
$X = \{1, 2, 3, 4, 5\}$이고 블록이 네 점짜리 부분집합 다섯 개라 합시다. 세 점을 담은 블록은 나머지 두 점 가운데 하나를 빼는 것이므로 두 개이고, $3$-$(5, 4, 2)$ 설계입니다. $\lambda_3 = 2$이고 (2)의 (ii)에서

$$
\begin{aligned}
2\lambda_2 &= 3\lambda_3, & \lambda_2 &= 3, \\
3\lambda_1 &= 4\lambda_2, & \lambda_1 &= 4, \\
4\lambda_0 &= 5\lambda_1, & \lambda_0 &= 5
\end{aligned}
$$

입니다. 두 점은 블록 세 개에, 한 점은 블록 네 개에 듭니다. 점 $5$에서 (3)을 쓰면 $5$를 담은 블록 네 개에서 $5$를 뺀 $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$가 남고, 이것은 $2$-$(4, 3, 2)$ 설계입니다. 한편 네 점을 담은 블록은 하나이므로 같은 족은 $4$-$(5, 4, 1)$ 설계, 곧 슈타이너계 $S(4, 4, 5)$이기도 합니다. $t$는 족만으로 정해지지 않습니다.
:::

:::counterexample[2-설계이지만 3-설계가 아닌 것]
$X = \{\infty, 0, 1, 2, 3, 4\}$이고 블록이 다음 열 개인 $2$-$(6, 3, 2)$ 설계를 봅시다.

$$
\begin{aligned}
&\{\infty, 0, 1\},\ \{\infty, 1, 2\},\ \{\infty, 2, 3\}, \\
&\{\infty, 3, 4\},\ \{\infty, 4, 0\}, \\
&\{0, 1, 3\},\ \{1, 2, 4\},\ \{2, 3, 0\}, \\
&\{3, 4, 1\},\ \{4, 0, 2\}
\end{aligned}
$$

세 점 $\infty$, $0$, $1$을 담은 블록은 하나이지만 $\infty$, $0$, $2$를 담은 블록은 없습니다. (2)의 (iii)은 $t$를 줄이는 쪽으로만 성립합니다.
:::

:::counterexample[t = 1이면 블록이 점보다 적을 수 있다]
$X = \{1, 2, 3, 4, 5, 6\}$이고 블록이 $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$이면 점마다 블록 하나에 들므로 $1$-$(6, 2, 1)$ 설계입니다. 블록이 $3$개이고 점이 $6$개여서 $b \ge v$가 성립하지 않습니다. (2)의 (iv)에서 $t \ge 2$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[슈타이너계 $S(4, 5, 13)$이 있습니까?]
없습니다. (2)의 (i)을 $s = 2$에 쓰면 $C(3, 2)\,\lambda_2 = C(11, 2)$, 곧 $3\lambda_2 = 55$인데 이런 정수는 없습니다. $s = 3$에서는 $2\lambda_3 = 10$이므로 $\lambda_3 = 5$로 문제가 없습니다. 나눗셈의 조건은 $s$마다 따로 보아야 합니다.
:::

:::check[슈타이너계 $S(3, 4, 10)$이 있다면 블록은 몇 개이고, 한 점에서 (3)을 쓰면 무엇이 됩니까?]
$\lambda_3 = 1$이고 (2)의 (ii)에서 $2\lambda_2 = 8$, $3\lambda_1 = 9\lambda_2$, $4b = 10\lambda_1$이므로 $\lambda_2 = 4$, $\lambda_1 = 12$, $b = 30$입니다. (3)에 의해 점 $9$개 위의 $2$-$(9, 3, 1)$ 설계, 곧 $S(2, 3, 9)$가 되고 그 블록은 $\lambda_1 = 12$개입니다.
:::

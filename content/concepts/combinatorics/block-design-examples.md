---
title: 블록 설계의 예
title_en: Examples of Block Designs
aliases: [파노 평면의 설계, 정육면체의 설계, "2-(16, 6, 2) 설계", examples of block designs, Fano plane as a design]
kind: theorem
field: combinatorics
msc: ["05B05", "05B07", "05B25"]
level: undergrad
summary: 원소가 k개인 부분집합 전부, 점이 일곱 개인 파노 평면과 그 여설계, 세 점의 합이 0인 묶음, 정육면체의 꼭짓점, 점이 11개와 16개인 대칭 설계를 만든다. r와 b가 정수이지만 피셔 부등식 때문에 없는 매개변수도 든다.
proof: full
requires: [set, subset, set-operations, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, integers-modulo-n, ring-examples, matrix-over-a-ring, number-of-functions, binomial-coefficient, number-of-subsets-of-given-size, finite-projective-plane, block-design, fisher-inequality, complementary-design, t-design, symmetric-design, residual-and-derived-design]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Example 1.1, 1.2, p.7; Example 1.4, p.8; Example 1.5, 1.6, p.9. 1.3.2절, Example 1.8, 1.9, 1.10, p.12. 1.7절 Exercises 의 (1)과 그 풀이, p.25"
    checked: original
    note: "(2)의 파노 평면이 Example 1.1 이고, 출처의 블록은 1부터 7까지의 점으로 적혀 있어 이 항목의 것에서 점의 번호를 1씩 늘린 것과 같다. 여설계 2-(7, 4, 2)는 p.12 의 Example 1.8 에 있다. (3)에서 d = 2 인 설계는 Example 1.2 와 매개변수가 같다. 출처는 3 × 3 배열의 직선으로 적고, 이 항목은 합이 0 인 세 점으로 적는다. Example 1.4 에서 원소가 셋인 체를 잡으면 (3)의 일반적인 d 의 매개변수이다. (4)에서 d = 3 인 설계의 매개변수는 정육면체의 꼭짓점으로 만든 Example 1.5 와 같고, 거기에는 면, 마주 보는 두 모서리, 정사면체라는 블록의 세 종류가 적혀 있다. 원소가 둘인 체 위의 아핀공간의 점과 평면으로 읽은 일반적인 꼴이 Example 1.6 이다. p.12 의 Example 1.9 는 같은 매개변수의 설계를 길이 8인 확장 해밍 부호에서 얻는다. 블록이 14개라는 것은 연습문제 (1)이 묻는다. (5)의 매개변수의 설계는 Example 1.10 에 이름만 나온다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절, Example 18.1, p.189; 18.3절, Example 18.2, p.195; Proposition 18.6 과 그 앞의 말, p.192. 20.1절, Corollary 20.1, p.211; 20.2절, p.214"
    checked: original
    note: "Example 18.1 의 2-(13, 4, 1) 설계는 블록 하나를 1씩 옮긴 열세 블록이고, (2), (5)와 같은 방법이다. p.214 는 어느 두 꼭짓점이든 공통 이웃의 수가 같은 강한 정칙 그래프의 인접행렬의 행이 대칭 설계를 준다고 적는데, (6)이 그 한 경우이다. Corollary 20.1 에서 n = 4 로 두면 (6)과 매개변수가 같다. Example 18.2 의 Fano plane 은 (2)의 파노 평면과 매개변수가 같고 점의 번호를 붙인 방법이 다르다. p.192 는 원소가 둘인 체 위의 0 이 아닌 세 벡터 x, y, x + y 로 슈타이너 삼중계를 만들고, 이것은 예시 '정육면체의 꼭짓점'에서 점 000 을 뺀 설계와 같은 발상이다. Proposition 18.6 의 정수 조건을 (7)의 매개변수는 모두 만족한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, Example 2.1.1, p.30–31"
    checked: original
    note: "원소가 둘인 체 위의 0 이 아닌 벡터 일곱 개와 세 벡터 x, y, x + y 로 파노 평면을 만든다. 매개변수는 (2)의 것이고, 만드는 방법은 예시 '정육면체의 꼭짓점'에서 점 000 을 뺀 설계의 것이다."
  - ref: nica-spectral-graph-theory
    loc: "Example 3.15, p. 19; Example 4.4, 4.5, p. 21"
    checked: original
    note: "Example 3.15 의 집합 {1, 2, 4}는 (2)의 블록 F_1 이고, 0 이 아닌 원소가 두 원소의 차로 한 번씩 나온다고 적는다. (6)의 B_x 는 Example 4.4 의 그래프에서 n = 4 로 둔 것의 이웃의 집합이고, Example 4.5 는 이 그래프의 두 공통 이웃 수가 모두 2 라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$2$-$(v, k, \lambda)$ 설계, 블록의 개수 $b$, 한 점을 담은 블록의 개수 $r$, 블록의 집합으로 준 설계의 뜻은 [[block-design|블록 설계]]의 것이고, $t$-$(v, k, \lambda)$ 설계와 슈타이너계 $S(t, k, v)$는 [[t-design|t-설계]]의 것, 대칭 설계는 [[symmetric-design|대칭 설계]]의 것이다. 자연수 $m \ge 2$, $d$에 대하여 $\mathbb{Z}_m$은 [[integers-modulo-n|법 m의 정수]]의 가환환이고($m \ge 2$이므로 [[ring-examples|환의 예]]의 (3)에 의해 단위원을 갖는다), $\mathbb{Z}_m^d$과 그 덧셈은 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. 원소 $[a]$를 $a$로 줄여 쓴다.

1. (원소가 $k$개인 부분집합 전부) $t$, $k$, $v$가 $1 \le t \le k < v$인 정수이고 $|X| = v$이면, 원소가 $k$개인 $X$의 부분집합 전체의 집합 $\mathscr{P}_k(X)$에 대하여 $(X, \mathscr{P}_k(X))$는 $t$-$(v, k, C(v - t, k - t))$ 설계이고 블록은 $C(v, k)$개이다.
2. (**파노 평면**과 그 여설계) $X = \mathbb{Z}_7$이라 하자. $i \in \mathbb{Z}_7$에 대하여 $F_i = \{i, i + 1, i + 3\}$으로 두면 $(X, (F_i)_{i \in \mathbb{Z}_7})$은 대칭 $2$-$(7, 3, 1)$ 설계이고, $(X, \{F_i : i \in \mathbb{Z}_7\})$은 위수 $2$인 [[finite-projective-plane|유한 사영평면]]이다. 그 여설계는 대칭 $2$-$(7, 4, 2)$ 설계이다. 블록은 다음과 같다.
   $$
   \begin{array}{c|c|c}
   i & F_i & X - F_i \\ \hline
   0 & \{0, 1, 3\} & \{2, 4, 5, 6\} \\
   1 & \{1, 2, 4\} & \{0, 3, 5, 6\} \\
   2 & \{2, 3, 5\} & \{0, 1, 4, 6\} \\
   3 & \{3, 4, 6\} & \{0, 1, 2, 5\} \\
   4 & \{4, 5, 0\} & \{1, 2, 3, 6\} \\
   5 & \{5, 6, 1\} & \{0, 2, 3, 4\} \\
   6 & \{6, 0, 2\} & \{1, 3, 4, 5\}
   \end{array}
   $$
3. (합이 $0$인 세 점) $d \ge 2$이고 $X = \mathbb{Z}_3^d$이라 하자. $x + y + z = 0$인 서로 다른 세 점 $x$, $y$, $z$의 집합 $\{x, y, z\}$ 전체를 $\mathcal{L}$이라 하면 $(X, \mathcal{L})$은 $2$-$(3^d, 3, 1)$ 설계이다. $d = 2$이면 $2$-$(9, 3, 1)$ 설계이고 $r = 4$, $b = 12$이다.
4. (합이 $0$인 네 점) $d \ge 3$이고 $X = \mathbb{Z}_2^d$이라 하자. $x + y + z + w = 0$인 서로 다른 네 점 $x$, $y$, $z$, $w$의 집합 $\{x, y, z, w\}$ 전체를 $\mathcal{L}$이라 하면 $(X, \mathcal{L})$은 $3$-$(2^d, 4, 1)$ 설계, 곧 슈타이너계 $S(3, 4, 2^d)$이다. $d = 3$이면 $3$-$(8, 4, 1)$ 설계이고, 두 점을 모두 담은 블록은 $3$개, 한 점을 담은 블록은 $7$개, 블록은 $14$개이다.
5. (점이 $11$개인 대칭 설계) $X = \mathbb{Z}_{11}$이고 $D = \{1, 3, 4, 5, 9\}$라 하자. $i \in \mathbb{Z}_{11}$에 대하여 $D_i = \{a + i : a \in D\}$로 두면 $(X, (D_i)_{i \in \mathbb{Z}_{11}})$은 대칭 $2$-$(11, 5, 2)$ 설계이다.
6. (점이 $16$개인 대칭 설계) $X = \{1, 2, 3, 4\} \times \{1, 2, 3, 4\}$라 하자. $x = (i, j) \in X$에 대하여, $x$와 첫째 성분이 같거나 둘째 성분이 같은 $X$의 원소 가운데 $x$가 아닌 것 전체의 집합을 $B_x$라 하면 $(X, (B_x)_{x \in X})$는 대칭 $2$-$(16, 6, 2)$ 설계이다.
7. (피셔 부등식이 막는 매개변수) 다음 네 $(v, k, \lambda)$에 대하여 $r(k - 1) = \lambda(v - 1)$과 $bk = vr$를 만족하는 정수 $r$, $b$는 있지만, $2$-$(v, k, \lambda)$ 설계는 없다.
   $$
   \begin{array}{c|c|c}
   (v, k, \lambda) & r & b \\ \hline
   (16, 6, 1) & 3 & 8 \\
   (21, 6, 1) & 4 & 14 \\
   (34, 12, 2) & 6 & 17 \\
   (36, 15, 2) & 5 & 12
   \end{array}
   $$
:::

:::english
For natural numbers $m \ge 2$ and $d$, $\mathbb{Z}_m$ is the ring of integers modulo $m$ and $\mathbb{Z}_m^d$ has the componentwise addition. We write $a$ for the element $[a]$.

1. (All subsets with $k$ elements) If $t$, $k$, $v$ are integers with $1 \le t \le k < v$ and $|X| = v$, then for the set $\mathscr{P}_k(X)$ of all subsets of $X$ with $k$ elements, $(X, \mathscr{P}_k(X))$ is a $t$-$(v, k, C(v - t, k - t))$ design with $C(v, k)$ blocks.
2. (The **Fano plane** and its complementary design) Let $X = \mathbb{Z}_7$. If $F_i = \{i, i + 1, i + 3\}$ for $i \in \mathbb{Z}_7$, then $(X, (F_i)_{i \in \mathbb{Z}_7})$ is a symmetric $2$-$(7, 3, 1)$ design, and $(X, \{F_i : i \in \mathbb{Z}_7\})$ is a finite projective plane of order $2$. Its complementary design is a symmetric $2$-$(7, 4, 2)$ design. The blocks are those in the table above.
3. (Three points with sum $0$) Let $d \ge 2$ and $X = \mathbb{Z}_3^d$. If $\mathcal{L}$ is the set of all $\{x, y, z\}$ with three distinct points $x$, $y$, $z$ such that $x + y + z = 0$, then $(X, \mathcal{L})$ is a $2$-$(3^d, 3, 1)$ design. For $d = 2$ it is a $2$-$(9, 3, 1)$ design with $r = 4$ and $b = 12$.
4. (Four points with sum $0$) Let $d \ge 3$ and $X = \mathbb{Z}_2^d$. If $\mathcal{L}$ is the set of all $\{x, y, z, w\}$ with four distinct points $x$, $y$, $z$, $w$ such that $x + y + z + w = 0$, then $(X, \mathcal{L})$ is a $3$-$(2^d, 4, 1)$ design, that is, a Steiner system $S(3, 4, 2^d)$. For $d = 3$ it is a $3$-$(8, 4, 1)$ design, with $3$ blocks containing two given points, $7$ blocks containing a given point, and $14$ blocks in all.
5. (A symmetric design with $11$ points) Let $X = \mathbb{Z}_{11}$ and $D = \{1, 3, 4, 5, 9\}$. If $D_i = \{a + i : a \in D\}$ for $i \in \mathbb{Z}_{11}$, then $(X, (D_i)_{i \in \mathbb{Z}_{11}})$ is a symmetric $2$-$(11, 5, 2)$ design.
6. (A symmetric design with $16$ points) Let $X = \{1, 2, 3, 4\} \times \{1, 2, 3, 4\}$. For $x = (i, j) \in X$ let $B_x$ be the set of all elements of $X$ other than $x$ whose first component or second component equals that of $x$. Then $(X, (B_x)_{x \in X})$ is a symmetric $2$-$(16, 6, 2)$ design.
7. (Parameters excluded by Fisher's inequality) For each of the four triples $(v, k, \lambda)$ in the table above, namely $(16, 6, 1)$, $(21, 6, 1)$, $(34, 12, 2)$ and $(36, 15, 2)$, there are integers $r$, $b$ with $r(k - 1) = \lambda(v - 1)$ and $bk = vr$, but there is no $2$-$(v, k, \lambda)$ design.
:::

## 직관

설계를 만드는 가장 쉬운 길은 크기가 같은 부분집합을 모두 모으는 것입니다. 어느 점도 특별하지 않으므로 고른 것은 당연합니다. 그 대신 블록이 많아지기 쉽습니다. 재미있는 물음은 훨씬 적은 블록으로도 고르게 할 수 있느냐는 것입니다.

(2)와 (5)는 둥근 식탁에 블록 하나를 놓고 한 자리씩 돌리는 방법입니다. 식탁의 자리가 점이고, 돌릴 때마다 블록이 하나씩 생깁니다. $a$만큼 돌린 블록과 처음 블록이 함께 담은 자리의 수는, 처음 블록 안에서 한 자리에서 돌리는 방향으로 $a$칸 가면 다른 자리가 되는 짝이 몇 개인지와 같습니다. 그래서 두 자리의 차를 모두 적은 표에서 $0$이 아닌 모든 차가 같은 횟수로 나오는지만 보면 됩니다.

(3)과 (4)는 식 하나로 블록을 정하는 방법입니다. 두 점(또는 세 점)을 고르면 합이 $0$이 되게 하는 마지막 점이 하나로 정해집니다. 그래서 함께 담은 블록이 꼭 하나입니다.

(6)은 $4 \times 4$ 판에서 칸 하나를 고르고 그 칸과 같은 줄에 있는 칸을 모두 칠하는 것입니다. 두 칸이 같은 줄에 있든 아니든 함께 칠해지는 칸이 두 개라는 우연이 $4 \times 4$에서 일어납니다. 한 줄이 $m$칸이면 같은 줄의 두 칸은 $m - 2$개를, 줄이 다른 두 칸은 $2$개를 함께 칠하므로 $m = 4$일 때만 같습니다.

(7)은 정수 조건이 충분하지 않다는 것을 보여 줍니다.

## 증명

:::idea
(2), (5), (6)은 블록의 개수와 점의 개수가 같으므로 두 블록이 함께 담은 점만 센다. (3), (4)에서는 블록의 마지막 점이 나머지 점에서 하나로 정해지고 나머지와 다르다는 것을 보인다. (7)은 $b < v$를 확인한다.
:::

:::hint
$D_i \cap D_j$의 원소는 $a + i = a' + j$인 $a, a' \in D$에서 나옵니다. $a - a'$은 얼마입니까?
:::

:::hint
$\mathbb{Z}_3^d$에서 $x \ne y$이고 $z = -x - y$이면 $z$가 $x$나 $y$와 같을 수 있습니까? $x + x + x = 0$을 쓰세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** $S \in \mathscr{P}_t(X)$라 하자. $S \subseteq U$이고 $|U| = k$인 $U$에 $U - S$를 대응시키면 원소가 $v - t$개인 집합 $X - S$의 원소가 $k - t$개인 부분집합 전체로의 전단사이다. 역은 $W$에 $S \cup W$를 대응시키는 함수이다. [[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (1)에 의해 그런 $U$는 $C(v - t, k - t)$개이고, $0 \le k - t \le v - t$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 이 수는 $1$ 이상이다. 같은 (1)에 의해 블록은 $C(v, k)$개이다.

**옮긴 블록의 교집합.** $m \ge 2$이고 $D \subseteq \mathbb{Z}_m$이라 하고, $i \in \mathbb{Z}_m$마다 $D_i = \{a + i : a \in D\}$로 두자. $i \ne j$이면 $|D_i \cap D_j|$는 $a - a' = j - i$인 $(a, a') \in D \times D$의 개수이다. $z \in D_i \cap D_j$에 $(z - i, z - j)$를 대응시키는 함수가 $D_i \cap D_j$에서 그런 순서쌍 전체로의 전단사이고, 역은 $(a, a')$에 $a + i = a' + j$를 대응시키는 함수이기 때문이다. 이것을 (가)라 하자. $a$에 $a + i$를 대응시키는 함수가 단사이므로 $|D_i| = |D|$이다.

**(2)의 증명.** $F_i$는 $D = \{0, 1, 3\}$에서 만든 $D_i$이다. $D$의 서로 다른 두 원소의 차 여섯 개는
$$
\begin{aligned}
&1 - 0 = 1,\quad 3 - 1 = 2,\quad 3 - 0 = 3, \\
&0 - 3 = 4,\quad 1 - 3 = 5,\quad 0 - 1 = 6
\end{aligned}
$$
이므로 $0$이 아닌 $\mathbb{Z}_7$의 원소가 한 번씩 나온다. (가)에 의해 $i \ne j$이면 $|F_i \cap F_j| = 1$이다. $7 > 3 > 1$이므로 [[symmetric-design|대칭 설계]]의 (6)의 (i)에 의해 대칭 $2$-$(7, 3, 1)$ 설계이고, (9)에 의해 위수 $2$인 유한 사영평면이다. $k - \lambda = 2$이므로 대칭 설계의 (8)에 의해 여설계는 대칭 $2$-$(7, 4, 7 - 6 + 1)$ 설계이다. 표는 정의대로 적은 것이다.

**(3)의 증명.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|X| = 3^d$이고, $d \ge 2$이므로 $3^d \ge 9 > 3$이다. $\mathbb{Z}_3$에서 $1 + 1 + 1 = 0$이므로 모든 $x \in X$에서 $x + x + x = 0$이다. $x$, $y$가 서로 다른 두 점이라 하자. $\{x, y, z\} \in \mathcal{L}$이면 $z = -x - y$이므로 $x$와 $y$를 모두 담은 블록은 많아야 하나이다. $z = -x - y$로 두자. $z = x$이면 $y = -x - x = x$가 되어 모순이고, 같은 까닭으로 $z \ne y$이다. 따라서 $\{x, y, z\}$는 $\mathcal{L}$에 속하고, $x$와 $y$를 모두 담은 블록은 정확히 하나이다. $d = 2$이면 블록 설계의 (1), (2)에서 $2r = 8$, $3b = 9r$이므로 $r = 4$, $b = 12$이다.

**(4)의 증명.** 같은 까닭으로 $|X| = 2^d \ge 8 > 4$이다. $\mathbb{Z}_2$에서 $1 + 1 = 0$이므로 모든 $x \in X$에서 $x + x = 0$, 곧 $-x = x$이다. $x$, $y$, $z$가 서로 다른 세 점이라 하자. $\{x, y, z, w\} \in \mathcal{L}$이면 $w = x + y + z$이므로 세 점을 모두 담은 블록은 많아야 하나이다. $w = x + y + z$로 두자. $w = x$이면 $y + z = 0$, 곧 $y = z$가 되어 모순이고, 같은 까닭으로 $w \ne y$, $w \ne z$이다. 따라서 $\{x, y, z, w\} \in \mathcal{L}$이고 세 점을 모두 담은 블록은 정확히 하나이다. $d = 3$이면 [[t-design|t-설계]]의 (2)의 (ii)에서 $2\lambda_2 = 6$, $3\lambda_1 = 7\lambda_2$, $4b = 8\lambda_1$이므로 $\lambda_2 = 3$, $\lambda_1 = 7$, $b = 14$이다.

**(5)의 증명.** $D$의 서로 다른 두 원소의 순서쌍은 $20$개이고, 차 $g$마다 $a - a' = g$인 $(a, a')$은 다음과 같다.
$$
\begin{array}{c|c}
g & (a, a') \\ \hline
1 & (4, 3),\ (5, 4) \\
2 & (3, 1),\ (5, 3) \\
3 & (4, 1),\ (1, 9) \\
4 & (5, 1),\ (9, 5) \\
5 & (9, 4),\ (3, 9)
\end{array}
$$
$1 - 9 = -8 = 3$, $3 - 9 = -6 = 5$이다. 순서쌍의 두 자리를 바꾸면 차가 $-g$가 되므로 $6$, $7$, $8$, $9$, $10$도 두 번씩 나온다. 이렇게 $20$개가 모두 나왔으므로 $0$이 아닌 $\mathbb{Z}_{11}$의 원소는 정확히 두 번씩 나온다. (가)에 의해 $i \ne j$이면 $|D_i \cap D_j| = 2$이고, $|D_i| = 5$이며 $11 > 5 > 2$이므로 대칭 설계의 (6)의 (i)에서 결론을 얻는다.

**(6)의 증명.** $|X| = 16$이다. $x = (i, j)$와 첫째 성분이 같은 다른 원소가 $3$개, 둘째 성분이 같은 다른 원소가 $3$개이고 둘 다 같은 것은 $x$뿐이므로 $|B_x| = 6$이다. $x = (i, j)$와 $y = (i', j')$이 서로 다르다고 하자. $i = i'$이면 $j \ne j'$이다. $B_x \cap B_y$의 원소 가운데 첫째 성분이 $i$인 것은 둘째 성분이 $j$, $j'$이 아닌 $2$개이고, 첫째 성분이 $i$가 아닌 원소는 둘째 성분이 $j$이면서 $j'$이어야 하므로 없다. $j = j'$이고 $i \ne i'$인 경우도 두 성분을 바꾸면 같다. $i \ne i'$이고 $j \ne j'$이면, $B_x \cap B_y$의 원소는 첫째 성분이 $i$이거나 둘째 성분이 $j$이고, 첫째 성분이 $i'$이거나 둘째 성분이 $j'$이다. 그런 $X$의 원소는 $(i, j')$과 $(i', j)$뿐이고 둘 다 $x$, $y$와 다르다. 어느 경우에나 $|B_x \cap B_y| = 2$이다. $16 > 6 > 2$이므로 대칭 설계의 (6)의 (i)에서 결론을 얻는다.

**(7)의 증명.** $r(k - 1) = \lambda(v - 1)$은 차례로 $3 \cdot 5 = 15$, $4 \cdot 5 = 20$, $6 \cdot 11 = 2 \cdot 33$, $5 \cdot 14 = 2 \cdot 35$이고, $bk = vr$는 $8 \cdot 6 = 16 \cdot 3$, $14 \cdot 6 = 21 \cdot 4$, $17 \cdot 12 = 34 \cdot 6$, $12 \cdot 15 = 36 \cdot 5$이다. 설계가 있으면 블록 설계의 (1), (2)에 의해 $r$와 $b$는 표의 수이어야 한다. 그런데 네 경우 모두 $b < v$이므로 [[fisher-inequality|피셔 부등식]]의 (2)에 어긋난다.
:::

## 예시와 반례

:::example[정육면체의 꼭짓점]
(4)에서 $d = 3$인 경우를 봅시다. 점 $(x_1, x_2, x_3)$의 성분을 $0$과 $1$로 적으면 여덟 점은 정육면체의 꼭짓점입니다. 합이 $0$이라는 것은 세 자리마다 $1$인 점이 짝수 개라는 뜻입니다. 블록 $14$개는 세 종류입니다. 아래에서 $001$은 $(0, 0, 1)$을 줄여 쓴 것입니다.

- 면 여섯 개. 예를 들어 $\{000, 001, 010, 011\}$입니다.
- 평행하고 한 면에 함께 놓이지 않은 두 모서리의 짝 여섯 개. 예를 들어 $\{000, 001, 110, 111\}$입니다.
- 정사면체 두 개. $1$이 짝수 개인 $\{000, 011, 101, 110\}$과 홀수 개인 $\{001, 010, 100, 111\}$입니다.

세 꼭짓점을 고르면 이 가운데 꼭 하나에 함께 들어 있습니다. $t$-설계의 (3)으로 점 $000$을 빼면 나머지 일곱 점 위의 $2$-$(7, 3, 1)$ 설계가 되고, [[block-design|블록 설계]]의 (8)에 의해 위수 $2$인 유한 사영평면입니다.
:::

:::example[대칭 설계를 자른 것]
[[residual-and-derived-design|유도 설계와 잔여 설계]]의 (1), (2)를 쓰면 다음 설계가 있다는 것을 알 수 있습니다.

$$
\begin{array}{c|c|c}
\text{대칭} & \text{유도} & \text{잔여} \\ \hline
(7, 4, 2) & (4, 2, 1) & (3, 2, 2) \\
(11, 5, 2) & (5, 2, 1) & (6, 3, 2) \\
(16, 6, 2) & (6, 2, 1) & (10, 4, 2)
\end{array}
$$

$\lambda = 2$이면 유도 설계의 $\lambda$는 $1$이고 블록의 크기는 $2$이므로, 유도 설계는 고른 블록의 두 점짜리 부분집합을 한 번씩 모은 것입니다.
:::

:::counterexample[돌려도 설계가 되지 않는 블록]
$\mathbb{Z}_7$에서 $D = \{0, 1, 2\}$를 돌리면 블록은 여전히 일곱 개이고 크기는 $3$입니다. 그러나 $D$의 서로 다른 두 원소의 차는 $1$, $1$, $2$와 $6$, $6$, $5$이어서 $1$과 $6$이 두 번 나오고 $3$과 $4$는 나오지 않습니다. $D$와 $D_1 = \{1, 2, 3\}$은 점 두 개를, $D$와 $D_3 = \{3, 4, 5\}$는 점을 하나도 함께 담지 않습니다. 대칭 설계의 (4)에 의해 이것은 설계가 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $d = 1$을 뺀 까닭은 무엇입니까?]
$d = 1$이면 $X = \mathbb{Z}_3 = \{0, 1, 2\}$이고 $0 + 1 + 2 = 0$이므로 블록은 $X$ 하나뿐입니다. 두 점을 모두 담은 블록이 하나라는 것은 성립하지만 $v = k = 3$이어서 블록 설계의 조건 $v > k$에 어긋납니다.
:::

:::check[(1)에서 $v = 5$, $k = 3$, $t = 2$로 두면 어떤 설계입니까?]
$C(3, 1) = 3$이므로 $2$-$(5, 3, 3)$ 설계이고 블록은 $C(5, 3) = 10$개입니다. $r$는 $2r = 3 \cdot 4$에서 $6$이고, $10 \cdot 3 = 5 \cdot 6$으로 맞습니다.
:::

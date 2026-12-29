---
title: 큰 비트 설계
title_en: Large Witt Design
aliases: ["S(5, 8, 24)", large Witt design, "Steiner system S(5, 8, 24)", 점이 스물네 개인 비트 설계]
kind: theorem
field: combinatorics
msc: ["05B05", "94B25"]
level: undergrad
summary: 확장 이진 골레이 부호에서 해밍 무게가 8인 부호어의 받침을 모으면 슈타이너계 S(5, 8, 24)가 된다. 점 스물네 개 가운데 어느 다섯 점을 골라도 그것을 담은 블록이 정확히 하나이고, 블록은 759개이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, divisibility, binomial-coefficient, number-of-subsets-of-given-size, hamming-distance, hamming-weight, block-code-and-minimum-distance, linear-code, perfect-code, finite-projective-plane, block-design, t-design, bruck-ryser-theorem, steiner-triple-system, designs-from-perfect-codes, extended-golay-code]
proof: full
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Theorem 1.6, p.13; Example 1.13, p.14. 1.3.4절 Example 1.15, p.17"
    checked: original
    note: "해밍 무게 8 인 부호어의 받침이 5-(24, 8, 1) 설계, 최소 거리 7 인 부호의 해밍 무게 7 인 부호어의 받침이 4-(23, 7, 1) 설계라는 것을 적는다. 출처는 앞의 것을 확장 부호와 설계에 관한 일반적인 정리에서 얻는다. 이 항목은 다섯 점 가운데 하나의 자리를 지우고 완전 부호에서 얻는 설계의 성질을 쓰는 증명을 적었다. Theorem 1.6 의 뒷부분은 영벡터를 품은 이진 완전 부호를 한 자리 늘린 부호의 최소 무게 부호어의 받침이 슈타이너 (e + 2)-(n + 1, 2e + 2, 1) 설계라는 것이고, e = 3, n = 23 이면 (1)이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Example 1.7의 뒷부분과 Lemma 1.1, p.10. 1.7절 Exercises (1), (5), (10)과 풀이, p.25–26"
    checked: original
    note: "p.10 은 위수 4 인 사영평면의 2-(21, 5, 1) 설계를 3-(22, 6, 1), 4-(23, 7, 1), 5-(24, 8, 1) 로 차례로 늘린다고 적는다. (4)의 세 설계를 거꾸로 따라간 것이다. Lemma 1.1 은 (2)의 λ_s 의 공식이고, 연습 (1)의 풀이는 759 를, 연습 (5)의 풀이는 길이 23 인 골레이 부호에 해밍 무게 7 인 부호어가 253 개라는 것을 적는다. 253 은 (4)의 (i)의 블록의 개수이다. 연습 (10)은 네 점에서 만나는 두 블록의 합도 블록이라는 토드의 보조정리로, 확인 질문의 첫째와 같다."
  - ref: havlicek-lenz-small-witt-design
    loc: "1절 Introduction, p.1–2"
    checked: original
    note: "이름 large Witt design 과 역사 문단의 근거이다. 출처는 같은 매개변수의 슈타이너계가 이름 바꾸기를 빼면 하나뿐이라고도 적는다. 이 항목은 그것을 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{G}$는 [[extended-golay-code|확장 이진 골레이 부호]]이고, 받침 $\operatorname{supp}$는 [[designs-from-perfect-codes|완전 부호에서 얻는 설계]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이다. 슈타이너계 $S(t, k, v)$는 [[t-design|t-설계]]의 것이다. $N = \{1, 2, \dots, 24\}$이고
$$
\begin{aligned}
\mathcal{W} = \{\operatorname{supp}(c) :{}& c \in \mathcal{G}, \\
&\operatorname{wt}(c) = 8\}
\end{aligned}
$$
이라 하자. 다음이 성립한다.

1. (슈타이너계) $(N, \mathcal{W})$는 $S(5, 8, 24)$이다. 이것을 **큰 비트 설계**(large Witt design)라 한다.
2. (개수) $|\mathcal{W}| = 759$이다. $0 \le s \le 5$일 때, 원소가 $s$개인 $N$의 부분집합을 포함하는 블록의 개수 $\lambda_s$는 어느 부분집합에서나 다음과 같다.
   $$
   \begin{array}{c|c}
   s & \lambda_s \\ \hline
   0 & 759 \\
   1 & 253 \\
   2 & 77 \\
   3 & 21 \\
   4 & 5 \\
   5 & 1
   \end{array}
   $$
3. (두 블록) 서로 다른 $L, M \in \mathcal{W}$에 대하여 $|L \cap M|$은 $0$, $2$, $4$ 가운데 하나이다.
4. (점을 빼서 얻는 설계) $x$, $y$, $z$가 $N$의 서로 다른 세 점이라 하자.
   - (i) $x$를 담은 블록에서 $x$를 뺀 것 전체는 $N - \{x\}$ 위의 $S(4, 7, 23)$이고 블록이 $253$개이다.
   - (ii) $x$, $y$를 담은 블록에서 두 점을 뺀 것 전체는 $N - \{x, y\}$ 위의 $S(3, 6, 22)$이고 블록이 $77$개이다.
   - (iii) $x$, $y$, $z$를 담은 블록에서 세 점을 뺀 것 전체는 $N - \{x, y, z\}$ 위의 $S(2, 5, 21)$, 곧 위수 $4$인 [[finite-projective-plane|유한 사영평면]]이고 직선이 $21$개이다.
5. (부호어의 해밍 무게) $\mathcal{G}$의 부호어 $4096$개를 해밍 무게로 나누면 다음과 같다.
   $$
   \begin{array}{c|c}
   \text{해밍 무게} & \text{개수} \\ \hline
   0 & 1 \\
   8 & 759 \\
   12 & 2576 \\
   16 & 759 \\
   24 & 1
   \end{array}
   $$
:::

:::english
Let $\mathcal{G}$ be the extended binary Golay code; the support $\operatorname{supp}$ is that of the item on designs from perfect codes, the Hamming weight $\operatorname{wt}$ that of the item on Hamming weight, and Steiner systems $S(t, k, v)$ are those of the item on $t$-designs. Let $N = \{1, 2, \dots, 24\}$ and
$$
\begin{aligned}
\mathcal{W} = \{\operatorname{supp}(c) :{}& c \in \mathcal{G}, \\
&\operatorname{wt}(c) = 8\}.
\end{aligned}
$$
The following hold.

1. (Steiner system) $(N, \mathcal{W})$ is an $S(5, 8, 24)$. It is called the **large Witt design**.
2. (Counts) $|\mathcal{W}| = 759$. For $0 \le s \le 5$, the number $\lambda_s$ of blocks containing a subset of $N$ with $s$ elements is the same for all such subsets, as follows.
   $$
   \begin{array}{c|c}
   s & \lambda_s \\ \hline
   0 & 759 \\
   1 & 253 \\
   2 & 77 \\
   3 & 21 \\
   4 & 5 \\
   5 & 1
   \end{array}
   $$
3. (Two blocks) For distinct $L, M \in \mathcal{W}$, $|L \cap M|$ is one of $0$, $2$, $4$.
4. (Designs obtained by removing points) Let $x$, $y$, $z$ be three distinct points of $N$.
   - (i) The blocks containing $x$, with $x$ removed, form an $S(4, 7, 23)$ on $N - \{x\}$ with $253$ blocks.
   - (ii) The blocks containing $x$ and $y$, with both points removed, form an $S(3, 6, 22)$ on $N - \{x, y\}$ with $77$ blocks.
   - (iii) The blocks containing $x$, $y$ and $z$, with the three points removed, form an $S(2, 5, 21)$ on $N - \{x, y, z\}$, that is, a finite projective plane of order $4$, with $21$ lines.
5. (Hamming weights of codewords) The $4096$ codewords of $\mathcal{G}$ are distributed by Hamming weight as follows.
   $$
   \begin{array}{c|c}
   \text{Hamming weight} & \text{number} \\ \hline
   0 & 1 \\
   8 & 759 \\
   12 & 2576 \\
   16 & 759 \\
   24 & 1
   \end{array}
   $$
:::

## 직관

스물네 명이 있는 모임에서 여덟 명씩 위원회를 꾸리는데, 아무 다섯 명을 지목해도 그 다섯이 함께 든 위원회가 꼭 하나 있게 하려고 합니다. 위원회는 몇 개 필요할까요? 다섯 명의 조합은 $42504$가지이고 위원회 하나가 $56$가지를 맡으므로 $759$개입니다. 수가 맞아떨어진다고 해서 그런 배치가 있다는 보장은 없습니다. [[extended-golay-code|확장 이진 골레이 부호]]가 그 배치를 줍니다.

[[designs-from-perfect-codes|완전 부호에서 얻는 설계]]에 따르면, 길이 $23$인 이진 골레이 부호에서는 네 점마다 그것을 담은 일곱 점짜리 블록이 꼭 하나 있습니다. 다섯 점이 주어지면 하나를 골라 그 자리를 지우고 남은 네 점에 이 사실을 씁니다. 찾은 일곱 자리 부호어는 원래 부호에서 한 자리를 지운 것인데, 원래 부호어의 해밍 무게는 $4$의 배수이므로 $7$이 아니라 $8$이었습니다. 지운 자리에 $1$이 있었다는 뜻이고, 그래서 지운 점까지 다섯 점이 모두 그 블록에 듭니다.

세 점을 빼면 위수 $4$인 사영평면이 나옵니다. 큰 비트 설계는 점 $21$개인 평면에 점을 하나씩 세 번 보태어 만든 것으로 볼 수도 있습니다.

## 증명

:::idea
다섯 점 가운데 하나를 골라 그 자리를 지운다. 길이 $23$인 완전 부호에서 남은 네 점을 담은 해밍 무게 $7$인 부호어를 찾고, 해밍 무게가 $4$의 배수라는 것으로 되돌린다.
:::

:::hint
$\mathcal{G}$의 부호어에서 한 자리를 지웠더니 해밍 무게가 $7$이 되었습니다. 지우기 전의 해밍 무게와 지운 좌표는 무엇입니까?
:::

:::proof
**(1).** $A \subseteq N$이고 $|A| = 5$라 하자. $A$는 공집합이 아니므로 $x \in A$를 하나 잡는다. $x$번째 좌표를 지우는 함수를 $\pi : \mathcal{G} \to \mathcal{G}^{(x)}$라 하자. 확장 이진 골레이 부호의 (5)에 의해 $\pi$는 전단사이고 $\mathcal{G}^{(x)}$는 길이가 $23$이며 $3$개 이하의 오류를 정정하는 완전 부호이다. 지운 뒤에도 남은 자리를 $N - \{x\}$의 원소로 부르자. $\mathcal{G}^{(x)}$는 선형 부호이므로 영벡터를 원소로 갖고, 원소가 둘 이상이다. $|A - \{x\}| = 4$이므로 완전 부호에서 얻는 설계의 (1)을 $e = 3$으로 쓰면, 받침이 $A - \{x\}$를 포함하고 해밍 무게가 $7$인 $c' \in \mathcal{G}^{(x)}$가 정확히 하나 있다.

$c' = \pi(c)$인 $c \in \mathcal{G}$를 잡자. $\operatorname{wt}(c)$는 $7$이거나 $8$이고, 확장 이진 골레이 부호의 (3)에 의해 $4$의 배수이므로 $8$이다. 따라서 $c$의 $x$번째 좌표는 $1$이고 $A \subseteq \operatorname{supp}(c) \in \mathcal{W}$이다.

거꾸로 $b \in \mathcal{G}$, $\operatorname{wt}(b) = 8$, $A \subseteq \operatorname{supp}(b)$라 하자. $x \in \operatorname{supp}(b)$이므로 $\pi(b)$는 해밍 무게가 $7$이고 받침이 $A - \{x\}$를 포함한다. 따라서 $\pi(b) = c' = \pi(c)$이고 $b = c$이다. 그러므로 $A$를 포함하는 $\mathcal{W}$의 원소는 정확히 하나이고, $1 \le 5 \le 8 < 24$이므로 $(N, \mathcal{W})$는 $S(5, 8, 24)$이다.

**(2).** t-설계의 (2)에 의해 $\lambda_s$가 정해지고 $\lambda_5 = 1$, $(8 - s)\lambda_s = (24 - s)\lambda_{s+1}$이다. 차례로
$$
\begin{aligned}
\lambda_4 &= \tfrac{20}{4} \cdot 1 = 5, \\
\lambda_3 &= \tfrac{21}{5} \cdot 5 = 21, \\
\lambda_2 &= \tfrac{22}{6} \cdot 21 = 77, \\
\lambda_1 &= \tfrac{23}{7} \cdot 77 = 253, \\
\lambda_0 &= \tfrac{24}{8} \cdot 253 = 759
\end{aligned}
$$
이고 $\lambda_0 = |\mathcal{W}|$이다.

**(3).** $L = \operatorname{supp}(c)$, $M = \operatorname{supp}(b)$이고 $s = |L \cap M|$이라 하자. $c + b \in \mathcal{G}$의 받침은 $L$과 $M$ 가운데 하나에만 속하는 점의 집합이므로 해밍 무게가 $16 - 2s$이다. 이것이 $4$의 배수이므로 $s$는 짝수이다. t-설계의 (5)에 의해 $s \le 4$이다.

**(4).** t-설계의 (3)을 차례로 세 번 쓴다. 블록의 개수는 (2)의 $\lambda_1$, $\lambda_2$, $\lambda_3$이다. 마지막 것은 $S(2, 5, 21)$이고, $21 = 4^2 + 4 + 1$이므로 t-설계의 (5)에 의해 위수 $4$인 유한 사영평면이다.

**(5).** 확장 이진 골레이 부호의 (4)에 의해 해밍 무게는 $0$, $8$, $12$, $16$, $24$뿐이다. 해밍 무게가 $0$인 것은 영벡터, $24$인 것은 모든 좌표가 $1$인 단어 $\mathbf{1}$이고, 같은 항목의 (3)에 의해 $\mathbf{1} \in \mathcal{G}$이다. $c$를 $c + \mathbf{1}$로 보내는 것은 해밍 무게가 $8$인 부호어와 $16$인 부호어 사이의 전단사이므로 둘 다 $759$개이다. 남은 것은 $4096 - 2 - 2 \cdot 759 = 2576$개이고 해밍 무게가 $12$이다.
:::

## 예시와 반례

:::example[다섯 점을 담은 블록 찾기]
$\mathcal{G}$의 부호어는 $(x \mid Px)$이고 자리 $1$부터 $12$까지가 $x$입니다. 다섯 점 $2, 3, 4, 13, 14$를 담은 블록을 찾아봅시다. $x = e_2 + e_3 + e_4$이면 $Px$는 $P$의 둘째, 셋째, 넷째 행의 합 $110100000110$이고, 부호어의 받침은
$$
\{2, 3, 4, 13, 14, 16, 22, 23\}
$$
입니다. 원소가 여덟 개이고 다섯 점을 모두 담았으므로 (1)에 의해 이것이 하나뿐인 답입니다.
:::

:::counterexample[수가 맞는 것과 설계가 있는 것]
$S(5, 8, 24)$의 블록 수를 구한 계산은 있는지를 말해 주지 않습니다. [[steiner-triple-system|슈타이너 삼중계]]에서는 필요조건을 만족하는 위수마다 삼중계가 있었지만, 위수 $6$인 [[finite-projective-plane|유한 사영평면]], 곧 $S(2, 7, 43)$은 한 점을 담은 블록 $7$개, 전체 블록 $43$개로 수가 맞는데도 없습니다([[bruck-ryser-theorem|브루크–라이저 정리]]). 큰 비트 설계가 있다는 것은 부호를 만들어 증명했습니다.
:::

:::counterexample[여섯 점]
어느 여섯 점을 골라도 담은 블록이 하나 있는 것은 아닙니다. 블록 하나에서 다섯 점을 고르고 블록 밖의 점을 하나 더하면, 다섯 점을 담은 블록이 하나뿐이므로 여섯 점을 모두 담은 블록은 없습니다.
:::

## 역사와 맥락

Havlicek 과 Lenz 의 논문은 큰 비트 설계와 점이 열두 개인 작은 비트 설계를 비트(E. Witt, 1938년)와 카마이클(R. D. Carmichael, 1937년)의 것으로 적습니다.

## 확인 질문

:::check[두 블록이 정확히 네 점에서 만나면 두 블록 가운데 하나에만 드는 점의 집합도 블록입니까?]
그렇습니다. 두 부호어의 합의 해밍 무게가 $16 - 8 = 8$이고 합도 $\mathcal{G}$에 속하므로 그 받침은 $\mathcal{W}$의 원소입니다.
:::

:::check[두 블록이 만나지 않으면 두 블록에 들지 않은 여덟 점은 블록입니까?]
그렇습니다. 두 부호어의 합의 해밍 무게는 $16$이고, 여기에 모든 좌표가 $1$인 부호어를 더하면 해밍 무게가 $8$인 부호어가 됩니다. 그 받침이 남은 여덟 점입니다.
:::
